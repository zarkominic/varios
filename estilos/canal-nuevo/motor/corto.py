"""Un Short vertical (1080×1920) cortado de un vídeo terminado del canal nuevo. No dibuja nada.

    python3 estilos/canal-nuevo/motor/corto.py <video: bunker|zombis|hotel|bunker2|cine> <ini-fin[,ini-fin]> <salida sin extensión> [--x k=x,k=x] [--sin k,k] [--solo-hoja]

Lee atomo/build/salida/<video>.mp4 (voz española), <video>-audio-en.mp3 y los dos .srt. Escribe <salida>.mp4,
<salida>-en.m4a, <salida>-es.srt, <salida>-en.srt y <salida>-hoja.jpg (un fotograma por plano, con su número y su x).
La imagen: el plano, recortado en cuadrado (el 56 % del ancho) donde está lo que cuenta, sobre el mismo plano ampliado y
difuminado, como los de ASK Atom (elegido por el usuario el 12/11/2026). x va de 0 a 1120, en píxeles del vídeo.
"""
import os, re, shutil, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw
V, TR, SAL = sys.argv[1:4]; S = 'atomo/build/salida/'
MU = True; CA = {}; AJ = []   # con «1» o «2» en vez de tramos, los de shorts/tramos.json, con su recorte (x, sin) y sus subtítulos corregidos
if '-' not in TR:
    import json
    q = next(z for z in json.load(open('estilos/canal-nuevo/shorts/tramos.json'))[V] if z['n'] == int(TR)); TR = ','.join(f'{a}-{b}' for a, b in q['tramos']); AJ = q.get('srt_ajustes') or []; CA = q.get('callar') or {}; MU = bool(q.get('mudo'))
    for k in ('x', 'sin', 'ancho', 'congela'):
        if q.get(k) and '--' + k not in sys.argv: sys.argv += ['--' + k, str(q[k])]
tr = [tuple(map(float, t.split('-'))) for t in TR.split(',')]; dur = sum(b - a for a, b in tr)
fijas = dict((int(a), int(b)) for a, b in (p.split('=') for p in sys.argv[sys.argv.index('--x') + 1].split(','))) if '--x' in sys.argv else {}
# --sin k,k: planos con las etiquetas de arriba (DÍA, cuentas) a la vista: el cuadrado empieza por debajo de ellas
sin = set(map(int, sys.argv[sys.argv.index('--sin') + 1].split(','))) if '--sin' in sys.argv else set()
# --ancho k,k: planos que se enseñan enteros, a lo ancho (hojas del cuaderno, cuentas: recortados se pierde un dato)
ancho = set(map(int, sys.argv[sys.argv.index('--ancho') + 1].split(','))) if '--ancho' in sys.argv else set()
vid = f'{S}{V}.mp4'; W, H, L = 320, 180, 1440

def corre(c): r = subprocess.run(c, capture_output=True, text=True); assert r.returncode == 0, r.stderr[-1500:]; return r.stderr
entra = [x for a, b in tr for x in ('-ss', f'{a:.3f}', '-t', f'{b-a:.3f}', '-i', vid)]
n = len(tr); une = ''.join(f'[{i}:v]' for i in range(n)) + f'concat=n={n}:v=1:a=0'

# 1. planos y recorte: el movimiento y el dibujo (bordes y color) dicen dónde mirar
raw = subprocess.run(['ffmpeg', '-v', 'error', *entra, '-filter_complex', f'{une},scale={W}:{H}[v]', '-map', '[v]', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
F = np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3).astype(np.float32); N = len(F); G = F.mean(3)
h = np.array([np.concatenate([np.histogram(F[i, :, :, c], 24, (0, 256))[0] for c in range(3)]) for i in range(N)]) / (H * W * 3)
d = np.r_[0, np.abs(np.diff(G, axis=0)).mean((1, 2))]; dh = np.r_[0, np.abs(np.diff(h, axis=0)).sum(1)]
juntas = set(np.cumsum([round((b - a) * 24) for a, b in tr])[:-1].tolist())
# un corte pegado al borde de un tramo deja unos fotogramas de otro plano: se tapan con el vecino quieto (ini: por delante; fin: por detrás)
bordes = [0] + sorted(juntas) + [N]; ini, fin = {}, {}
for a, b in zip(bordes, bordes[1:]):
    salto = lambda i: d[i] > 20 and d[i] > 3 * max(d[min(i + 1, N - 1)], d[min(i + 2, N - 1)], 2)
    ini[a] = max([i - a for i in range(a + 1, a + 9) if salto(i)] or [0]); fin[b] = max([b - i for i in range(b - 8, b) if salto(i)] or [0])
if '--congela' in sys.argv: fin[N] = int(sys.argv[sys.argv.index('--congela') + 1])      # los últimos n fotogramas, quietos: el plano siguiente no asoma mientras acaba la voz
print('tapados', ini, fin)
cortes = [0]
for i in range(1, N):
    if any(a < i <= a + g for a, g in ini.items()) or any(b - g <= i < b for b, g in fin.items()): continue
    v = np.median(d[max(1, i - 6):i + 7])
    if (i in juntas or (d[i] > 11 and d[i] > 3.2 * v + 2) or (dh[i] > .32 and d[i] > 5)) and i - cortes[-1] >= 8: cortes.append(i)
planos = list(zip(cortes, cortes[1:] + [N])); xs = []
for k, (a, b) in enumerate(planos):
    g = G[a:b]; m = np.abs(np.diff(g, axis=0)).mean(0) if b - a > 2 else np.zeros((H, W)); q = g[len(g) // 2]
    e = np.abs(np.diff(q, axis=1, prepend=q[:, :1])) + np.abs(np.diff(q, axis=0, prepend=q[:1])); sat = np.ptp(F[(a + b) // 2], axis=2)
    col = lambda z: z.sum(0) / (z.sum() + 1e-6)
    p = .4 * col(np.minimum(m, 40)) + .35 * col(e * (q + 20)) + .25 * col(sat * (q + 20)); w = 180
    s = np.convolve(p, np.ones(w), 'valid'); c = np.arange(len(s)); s = s * (1 - .16 * ((c - 70) / 70) ** 2)
    xs.append(fijas.get(k, int(round(float(s.argmax()) * 8))))
print(len(planos), 'planos', round(dur, 2), 's', ' '.join(f'{k}:{x}' for k, x in enumerate(xs)))

# 2. la hoja: el plano entero con el cuadrado marcado
cel = []
for k, (a, b) in enumerate(planos):
    im = Image.fromarray(F[(a + b) // 2].astype(np.uint8)).resize((480, 270)); D = ImageDraw.Draw(im); x = xs[k] * 480 / 2560
    D.rectangle((1, 1, 478, 268) if k in ancho else (x, 1, x + 269, 268) if k not in sin else (x + 20, 39, x + 250, 269), outline=(255, 220, 0), width=4); D.rectangle((0, 0, 150, 18), fill=0); D.text((4, 3), f'{k} x{xs[k]} {a/24:.1f}s {(b-a)/24:.1f}', fill='white'); cel.append(im)
ho = Image.new('RGB', (480 * 5, 270 * ((len(cel) + 4) // 5)))
for i, im in enumerate(cel): ho.paste(im, (480 * (i % 5), 270 * (i // 5)))
ho.save(SAL + '-hoja.jpg', quality=88)
if '--solo-hoja' in sys.argv: sys.exit()

# 3. el sonido: cada idioma a −14 LUFS y −2 dBTP
def pista(f, sal, vol=0., lim=False):
    ent = [x for a, b in tr for x in ('-ss', f'{a:.3f}', '-t', f'{b-a:.3f}', '-i', f)] if isinstance(f, str) else [x for z in f for x in ('-i', z)]
    fc = ''.join(f'[{i}:a]aresample=48000,afade=t=in:d=0.1,afade=t=out:st={b-a-(.35 if i==n-1 else .12):.3f}:d={0.35 if i==n-1 else 0.12}[a{i}];' for i, (a, b) in enumerate(tr))
    fc += ''.join(f'[a{i}]' for i in range(n)) + f'concat=n={n}:v=0:a=1,volume={vol:.2f}dB' + (',aresample=192000,alimiter=limit=0.72:level=0,aresample=48000' if lim else '') + '[o]'
    corre(['ffmpeg', '-y', '-v', 'error', *ent, '-filter_complex', fc, '-map', '[o]', '-c:a', 'pcm_s24le', sal])
def mide(f):
    e = corre(['ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-']).split('Summary:')[1]
    return float(re.search(r'I:\s+(-?[\d.]+)', e)[1]), float(re.search(r'Peak:\s+(-?[\d.]+)', e)[1])
def callada(f, idi):
    # «callar» de tramos.json: la cola (o el principio) de otra frase que entra en el corte. Se resta del sonido acabado la voz suelta
    # (voz-<idi>.wav del build), con el filtro que mejor la explica ahí: la música y los efectos siguen sonando.
    B = {'zombis': 'panaderia', 'peluches': 'peluches-v', 'nieve': 'nieve-v'}.get(V, V); sr = 48000; r = []
    lee = lambda g, i, t, c: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{i:.4f}', '-t', f'{t:.4f}', '-i', g, '-vn', '-ac', str(c), '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).reshape(-1, c).astype(float)
    for k, (a, b) in enumerate(tr):
        y = lee(f, a, b - a, 2).copy()
        for i, z in CA[idi]:
            if not (a - .01 <= i and z <= b + .01): continue
            p, q = i - 1.5, z + 1.5; Y = lee(f, p, q - p, 2); X = lee(f'atomo/build/{B}/voz-{idi}.wav', p, q - p, 1)[:, 0]; n = min(len(X), len(Y)); Y = Y[:n]; X = X[:n]
            c = np.fft.irfft(np.fft.rfft(Y.mean(1), 2 * n) * np.conj(np.fft.rfft(X, 2 * n))); m = 4800; c = np.r_[c[-m:], c[:m]]; d0 = int(np.abs(c).argmax()) - m
            T_ = 256; XX = np.pad(X, (T_ + 4800, T_ + 4800)); M = np.stack([XX[T_ + 4800 - d0 - j:][:n] for j in range(-T_ // 2, T_ // 2)], 1)
            H_ = np.linalg.lstsq(M.T @ M + 1e-6 * np.eye(T_) * (X @ X), M.T @ Y, rcond=None)[0]; R = Y - M @ H_
            u, v = round((i - p) * sr), round((z - p) * sr); w = np.ones(v - u); g = round(.03 * sr)
            if i > a + .05: w[:g] = np.linspace(0, 1, g)
            if z < b - .05: w[-g:] = np.linspace(1, 0, g)
            o = round((i - a) * sr); w = w[:len(y) - o, None]; db = lambda e: 20 * np.log10(np.sqrt((e ** 2).mean()) + 1e-9); print('callar', idi, i, z, 'desfase', d0, '·', round(db(Y[u:v]), 1), '→', round(db(R[u:v]), 1), 'dB')
            y[o:o + len(w)] = y[o:o + len(w)] * (1 - w) + R[u:u + len(w)] * w
        r.append(f'{SAL}-{idi}-{k}.wav'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(sr), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le', r[-1]], input=y.astype(np.float32).tobytes(), check=True)
    return r
for idi, f in (('es', vid), ('en', f'{S}{V}-audio-en.mp3')):
    c = f"{S}{V}-corto-{idi}.{'m4a' if idi == 'es' else 'mp3'}"; f = c if MU and os.path.exists(c) else f      # con la voz callada donde el corte la pisa (mudos.py)
    if CA.get(idi): f = callada(f, idi)
    w = f'{SAL}-{idi}.wav'; pista(f, w); vol = -14 - mide(w)[0]
    for _ in range(3): pista(f, w, vol, True); i, p = mide(w); vol += -14 - i
    print(idi, i, 'LUFS', p, 'dBTP', '' if abs(i + 14) <= .5 and p <= -2 else 'MAL')
    if not isinstance(f, str): [os.remove(z) for z in f]

# 4. la imagen
def tramo_de(f):
    for a, b in tr:
        q = round((b - a) * 24)
        if f < q: return a + f / 24
        f -= q
tmp = SAL + '-t'; os.makedirs(tmp, exist_ok=True)
def plano(k):
    (a, b), x = planos[k], xs[k]; g, z = ini.get(a, 0), fin.get(b, 0); l, y = (1230, 210) if k in sin else (L, 0); x = min(x + (105 if k in sin else 0), 2560 - l)
    fc = (f"[0:v]split[p][q];[p]crop={l}:{l}:{x}:{y},scale=1080:1080:flags=lanczos[c];[q]crop={l*9//16//2*2}:{l}:{x+l*7//32}:{y},scale=108:192,gblur=sigma=5,"
          "scale=1080:1920:flags=bicubic,eq=brightness=-.10:saturation=.9[f];[f][c]overlay=0:300,format=yuv420p[v]")
    if k in ancho:
        fc = ("[0:v]split[p][q];[p]scale=1080:608:flags=lanczos[c];[q]crop=810:1440:875:0,scale=108:192,gblur=sigma=5,scale=1080:1920:flags=bicubic,"
              "eq=brightness=-.14:saturation=.9[f];[f][c]overlay=0:536,format=yuv420p[v]")
    corre(['ffmpeg', '-y', '-v', 'error', '-ss', f'{tramo_de(a+g)+.004:.4f}', '-i', vid, '-filter_complex', fc.replace('[0:v]', f'[0:v]trim=end_frame={b-a-g-z},tpad=start={g}:stop={z}:start_mode=clone:stop_mode=clone,'), '-map', '[v]', '-frames:v', str(b - a), '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-r', '24', '-threads', '2', f'{tmp}/{k:03d}.mp4'])
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(2) as ex: list(ex.map(plano, range(len(planos))))
open(tmp + '/l.txt', 'w').write(''.join(f"file '{k:03d}.mp4'\n" for k in range(len(planos))))
corre(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', tmp + '/l.txt', '-i', f'{SAL}-es.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', SAL + '.mp4'])
r = subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', SAL + '.mp4'], capture_output=True, text=True).stdout.strip(' ,\n')
print('fotogramas', r, 'de', N, '' if int(r) == N else 'MAL'); shutil.rmtree(tmp)
# el Short del disfraz acababa en un papel en blanco, el principio de la cartela siguiente (01/01/2027)
for que, donde in (('primer', ['-ss', '0']), ('último', ['-sseof', '-0.09'])):
    g = subprocess.run(['ffmpeg', '-v', 'error', *donde, '-i', SAL + '.mp4', '-frames:v', '1', '-vf', 'crop=1080:600:0:540,scale=90:50,format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
    m = sum(g) / len(g); dt = (sum((x - m) ** 2 for x in g) / len(g)) ** .5; print(que, 'fotograma: contraste', round(dt, 1), 'MAL: está vacío' if dt < 9 else '')
corre(['ffmpeg', '-y', '-v', 'error', '-i', f'{SAL}-en.wav', '-c:a', 'aac', '-b:a', '256k', SAL + '-en.m4a'])
print('mp4', mide(SAL + '.mp4'), 'm4a', mide(SAL + '-en.m4a')); os.remove(f'{SAL}-es.wav'); os.remove(f'{SAL}-en.wav')

# 5. subtítulos con los tiempos del Short
sg = lambda t: sum(float(x.replace(',', '.')) * k for x, k in zip(t.split(':'), (3600, 60, 1)))
ts = lambda s: '%02d:%02d:%02d,%03d' % (s // 3600, s // 60 % 60, s % 60, round(s % 1 * 1000) % 1000)
for idi in ('es', 'en'):
    o = []; base = 0
    B = [b.split('\n') for b in open(f'{S}{V}-subtitulos-{idi}.srt').read().strip().split('\n\n')]
    for z in AJ:
        if z['idioma'] == idi:
            B = [x for x in B if min(sg(x[1].split(' --> ')[1]), z['fin']) - max(sg(x[1].split(' --> ')[0]), z['ini']) < .15] + [['', ts(z['ini']) + ' --> ' + ts(z['fin']), z['texto']]]
    B.sort(key=lambda x: x[1])
    for a, b in tr:
        for x in B:
            if x[2:] == ['']: continue
            t0, t1 = map(sg, x[1].split(' --> ')); m = (t0 + t1) / 2
            if a <= m <= b: o.append((max(t0, a) - a + base, min(t1, b) - a + base, '\n'.join(x[2:])))
            elif t0 < b and t1 > a and min(t1, b) - max(t0, a) > .15: print('MAL', idi, 'subtítulo cortado:', x[2:])
        base += b - a
    open(f'{SAL}-{idi}.srt', 'w').write('\n\n'.join(f'{i+1}\n{ts(p)} --> {ts(q)}\n{t}' for i, (p, q, t) in enumerate(o)) + '\n'); print(idi, len(o), 'subtítulos ·', o[0][2].replace('\n', ' ')[:60], '…', o[-1][2].replace('\n', ' ')[-60:])
