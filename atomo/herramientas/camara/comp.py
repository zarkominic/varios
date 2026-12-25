"""Mueve la cámara sobre los dibujos de cap.mjs: cada plano con la suya, la barra del año quieta, a 1440p y en BT.709.
  python3 comp.py <capas> <camara.py> <salida.mp4>                      el vídeo mudo a 2560×1440
  python3 comp.py <capas> <camara.py> <carpeta> --fotos aa-gancho      esas escenas en JPG de 1920×1080 (para short.py)
  python3 comp.py <capas> <camara.py> <carpeta> --hoja                 principio, medio y final de cada plano, para mirarlos
                                                                        (y avisa del negro sin pintar
                                                                        y de algo claro detrás del año)
El píxel se amplía con bordes nítidos (solo se mezcla el píxel de salida que cae sobre un borde): se mueve sin temblar."""
import json, os, runpy, shutil, subprocess, sys, tempfile
import numpy as np
from concurrent.futures import ProcessPoolExecutor
S, plan, SAL = sys.argv[1:4]; MODO = sys.argv[4] if len(sys.argv) > 4 else ''
C = runpy.run_path(plan)['CAMARA']; P = json.load(open(S + '/planos.json')); ORDEN = sorted(P, key=lambda k: P[k]['f0'])
W, H = (1920, 1080) if MODO == '--fotos' else (640, 360) if MODO == '--hoja' else (2560, 1440); F = W // 320
for e in ORDEN: assert len(C[e]) == len(P[e]['t']), f"{e}: {len(C[e])} cámaras y {len(P[e]['t'])} planos"

def fija(c):
    z, x, y = c; w, h = 160 / z, 90 / z
    return z, min(max(w, x), 320 - w), min(max(h, y), 180 - h)
def cam(e, i, t):
    T = P[e]['t'] + [P[e]['n'] / 30]; u = min(1, max(0, (t - T[i]) / (T[i + 1] - T[i]))); u = u * u * (3 - 2 * u)
    a, b = map(fija, C[e][i]); return [p + (q - p) * u for p, q in zip(a, b)]
def eje(c, z, n, m):
    esc = n / m * z; s = c - m / 2 / z + (np.arange(n) + .5) / esc
    r = np.floor(s + .5).astype(int); al = np.clip((s - r) * esc + .5, 0, 1).astype(np.float32)
    return np.clip(r - 1, 0, m - 1), np.clip(r, 0, m - 1), al
def pinta(tex, c):
    z, x, y = c; a, b, al = eje(x, z, W, 320); al = al[None, :, None]
    fila = (tex[:, a] * (1 - al) + tex[:, b] * al + .5).astype(np.uint8)
    a, b, al = eje(y, z, H, 180); im = fila[np.where(al >= .5, b, a)]; k = np.nonzero((al > 0) & (al < 1))[0]
    g = al[k][:, None, None]; im[k] = (fila[a[k]] * (1 - g) + fila[b[k]] * g + .5).astype(np.uint8); return im
def amplia(x): return x.repeat(F, 0).repeat(F, 1)

class Escena:
    def __init__(s, e):
        ab = lambda n, c: np.memmap(f'{S}/{e}-{n}.raw', np.uint8, 'r').reshape(-1, *c, 180, 320, 4)
        s.e = e; s.m = ab('mundo', ()); s.t = ab('todo', ()); s.fu = {k: (j, i) for j, (k, i) in enumerate(P[e]['fundidos'])}
        s.f = ab('fundidos', (3,)) if s.fu else None; s.k = -1
    def cuadro(s, n):
        e = s.e; k = min(n // 2, len(s.m) - 1); t = n / 30
        if k != s.k:
            s.k = k; s.tex = np.array(s.m[k, :, :, :3]); td = np.array(s.t[k, :, :, :3]); d = (td != s.tex).any(2); s.hud = None
            if d.any():
                y, x = np.nonzero(d); s.b = (y.min(), y.max() + 1, x.min(), x.max() + 1); q = np.s_[s.b[0]:s.b[1], s.b[2]:s.b[3]]
                s.hud = amplia(td[q]); s.mas = amplia(d[q])
        if k in s.fu:
            j, i = s.fu[k]; A = pinta(s.f[j, 0, :, :, :3], cam(e, i - 1, t)); im = pinta(s.f[j, 1, :, :, :3], cam(e, i, t))
            q = amplia(s.f[j, 2, :, :, 0] == 0); im[q] = A[q]
        else:
            i = max(q for q, x in enumerate(P[e]['t']) if (k * 2 // 2) / 15 + 1e-6 >= x or q == 0); im = pinta(s.tex, cam(e, i, t))
        if s.hud is not None:
            y0, y1, x0, x1 = (v * F for v in s.b); r = im[y0:y1, x0:x1]
            c = s.mas[max(0, 15 * F - y0):].any(0).nonzero()[0]      # las cifras del año, bajo la barra
            if MODO == '--hoja' and len(c): s.claro = float((r[max(0, 15 * F - y0):, c[0]:c[-1] + 1] @ np.float32([.3, .59, .11]) > 200).mean())
            r[s.mas] = s.hud[s.mas]
        return im

def tramo(a):
    e, n0, n1, out = a; X = Escena(e); ent = ['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', '30', '-i', '-']
    sal = ['-start_number', str(P[e]['f0'] + n0), '-q:v', '1', '-qmin', '1', out + '/%05d.jpg'] if MODO == '--fotos' else ['-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-threads', '1', '-preset', 'medium', '-crf', '17', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', out]
    ff = subprocess.Popen(ent + sal, stdin=subprocess.PIPE)
    for n in range(n0, n1): ff.stdin.write(X.cuadro(n).tobytes())
    ff.stdin.close(); assert ff.wait() == 0, out; return n1 - n0
def negro(im):
    """Píxeles en bloques de 5×5 de negro puro: lo que ningún decorado pintó (los contornos no llegan a 5 de grueso)."""
    z = (im[..., :3] == 0).all(2); v = np.lib.stride_tricks.sliding_window_view(z, (5, 5)).all((2, 3)); return int(v.sum())
def hoja(e):
    from PIL import Image, ImageDraw
    X = Escena(e); T = P[e]['t'] + [P[e]['n'] / 30]; L = [i for i in range(len(T) - 1) if not (P[e]['cartela'] and i == 0)]
    im = Image.new('RGB', (6 * 324, (len(L) + 1) // 2 * 182)); d = ImageDraw.Draw(im)
    for q, i in enumerate(L):
        n = min(negro(X.m[min(int(t * 15), len(X.m) - 1)]) for t in ((T[i] + T[i + 1]) / 2, T[i + 1] - .1))
        if n > 60: print(f'NEGRO sin pintar? {e} plano {i} (t {(T[i] + T[i + 1]) / 2:.1f}): {n}', flush=True)
        for c, t in enumerate((T[i] + .45, (T[i] + T[i + 1]) / 2, T[i + 1] - .1)):
            x, y = ((q % 2) * 3 + c) * 324, q // 2 * 182; X.claro = 0.; im.paste(Image.fromarray(X.cuadro(int(t * 30))).resize((320, 180), 1), (x, y))
            if X.claro > .3: print(f'CLARO detrás del año? {e} plano {i} (t {t:.1f}): {X.claro:.0%}', flush=True)
            d.text((x + 4, y + 166), f'{e[3:]} {i}', fill='white', stroke_width=2, stroke_fill='black')
    im.save(f'{SAL}/{e}.png')
if __name__ == '__main__':
    with ProcessPoolExecutor(4) as ex:
        if MODO == '--hoja': list(ex.map(hoja, ORDEN)); sys.exit()
        if MODO == '--fotos': print(sum(ex.map(tramo, [(e, a, min(a + 390, P[e]['n']), SAL) for e in sys.argv[5].split(',') for a in range(0, P[e]['n'], 390)]))); sys.exit()
        d = tempfile.mkdtemp(dir=S); J = [(e, a, min(a + 450, P[e]['n']), f"{d}/{P[e]['f0'] + a:05d}.mp4") for e in ORDEN for a in range(0, P[e]['n'], 450)]
        hechos = 0
        for n in ex.map(tramo, J): hechos += n; print(hechos, flush=True)
    open(d + '/l.txt', 'w').write(''.join(f"file '{j[3]}'\n" for j in J))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', d + '/l.txt', '-c', 'copy', SAL], check=True); shutil.rmtree(d)
