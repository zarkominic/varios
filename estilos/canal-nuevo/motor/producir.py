#!/usr/bin/env python3
"""Produce un vídeo del canal nuevo a partir de su historia y de la voz ya locutada.
Uso: python3 producir.py <historia> <carpeta build> <paso>…   (con el Python del entorno de voz)
Pasos: datos (tiempos de la voz) · comprobar (avisos de todos los capítulos) · montaje · efectos · musica · audio · render [--escala 1.3333] [--procesos 4] · unir"""
import json, os, subprocess, sys, time, glob
from concurrent.futures import ThreadPoolExecutor
A = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.abspath(A + '/../../..'); R = 24
def op(n, d):
    if n in sys.argv: i = sys.argv.index(n); v = sys.argv[i + 1]; del sys.argv[i:i + 2]; return v
    return d
ESC, PRO = op('--escala', '1.3333333'), int(op('--procesos', '4')); H, B, *PASOS = sys.argv[1:]; B = os.path.abspath(B); D = f'{A}/../{H}'; os.environ['HISTORIA'] = H
def sh(*c, **k):
    r = subprocess.run(c, capture_output=True, text=True, cwd=k.pop('cwd', A), **k); s = (r.stdout + r.stderr).strip()
    if r.returncode: sys.exit(f'FALLA {" ".join(map(str, c))[:200]}\n{s[-1500:]}')
    return s
L = json.load(open(B + '/linea.json')); E = L['escenas']; NC = len(E); V = ['node', 'vista.mjs']
def datos(): print(sh(sys.executable, 'datos.py', D + '/guion.json', D + '/datos.js', B + '/linea.json'))
def comprobar():
    def f(n): return n, sh(*V, '--planos', 'x', str(n))
    with ThreadPoolExecutor(4) as ex:
        for n, s in ex.map(f, range(NC)):
            l = s.split('\n'); mal = [x for x in l if 'AVISO' in x or 'corto' in x or 'largo' in x or 'no encuentro' in x or ('[' in x and x.split()[0].isdigit() and not .9 <= float(x.split()[2]) <= 5.2)]
            print(f'cap {n}: {l[-1]}' + ''.join('\n   ' + x[:110] for x in mal))
    import re, unicodedata      # los silencios de la música van por frases del guion: si una frase cambió, se sabe aquí y no a mitad del montaje (01/01/2027)
    nor = lambda s: ' '.join(re.sub(r'[^a-z0-9ñ ]', '', ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if not unicodedata.combining(c))).split()); G = json.load(open(D + '/guion.json'))['escenas']
    for n, p, x, _, y, _ in json.load(open(D + '/musica.json')).get('callar', []):
        for q in (x, y):
            if f' {nor(q)} ' not in f" {nor(G[n]['frases'][p]['es'])} ": print(f'FALTA en musica.json: «{q}» ya no está en el capítulo {n}, párrafo {p}')
def montaje():
    def f(n): sh(*V, '--montaje', f'{B}/m{n}.json', str(n)); return {**json.load(open(f'{B}/m{n}.json')), 'inicio': E[n]['inicio']}
    with ThreadPoolExecutor(4) as ex: M = list(ex.map(f, range(NC)))
    json.dump(M, open(B + '/montaje.json', 'w')); print(sum(len(m['son']) for m in M), 'sonidos,', sum(len(m['planos']) for m in M), 'planos', [a for m in M for a in m['avisos']])
def efectos(): os.makedirs(B + '/ef', exist_ok=True); print(sh(sys.executable, 'sonido.py', B + '/montaje.json', B + '/ef', B + '/efectos.wav')[-900:])
def musica(): os.makedirs(B + '/mus', exist_ok=True); print(sh(sys.executable, 'musica.py', D + '/musica.json', D + '/guion.json', B + '/linea.json', B + '/mus', B + '/musica.wav', B + '/montaje.json'))
def audio():
    # Con «tono_parejo», como en Atom: el párrafo entero se eligió bueno al locutar y aquí no se toca (nivelar el tono y pegar frases de otras tomas fue lo que
    # metió el «ando» y los saltos en el cine, 31/12/2026). Los guiones de antes siguen con su nivelado y sus frases vueltas a grabar.
    if not json.load(open(D + '/guion.json')).get('tono_parejo'):
        for x in (['nivelar-tono.sh', B], ['rehacer-frases.sh', B, D + '/guion.json'], ['nivelar-tono.sh', B, '--mide']): print(sh('bash', 'herramientas/' + x[0], *x[1:], cwd=RAIZ + '/atomo'))
    print(sh('bash', 'herramientas/montar-largo.sh', B, B + '/audio', cwd=RAIZ + '/atomo', env={**os.environ, 'PRINCIPAL': 'es', 'SOLO_AUDIO': '1', 'SONIDO': 'G', 'PYTHON': sys.executable}))
def trozos():
    T = []
    for n, e in enumerate(E):
        a, z = round(e['inicio'] * R), round((E[n + 1]['inicio'] if n + 1 < NC else L['duracion']) * R); k = max(1, round((z - a) / (R * 20)))
        T += [(n, a + (z - a) * i // k, a + (z - a) * (i + 1) // k) for i in range(k)]
    return T
def render():
    os.nice(19)      # cede el paso a la voz: juntos y con la misma prioridad, cada toma de ZONOS3 pasa de 40 s a 12 min
    C = B + '/clips-v'; os.makedirs(C, exist_ok=True); T = trozos(); t0 = time.time(); motor = max(os.path.getmtime(f) for f in glob.glob(A + '/*.js') + glob.glob(D + '/*.js')); hechos = [0]
    def f(x):
        n, a, z = x; s = f'{C}/{a:06d}-{z:06d}.mp4'
        if not (os.path.exists(s) and os.path.getmtime(s) > max(motor, os.path.getmtime(f'{D}/caps/cap{n:02d}.js'))):
            r = sh(*V, '--clip', s + '.tmp.mp4', str(n), f'{a}-{z}', ESC, env={**os.environ, 'INI': str(E[n]['inicio']), 'CRF': '20'}); assert 'ERR' not in r, r[-600:]; os.replace(s + '.tmp.mp4', s)
        hechos[0] += 1
        if hechos[0] % 10 == 0: print(f'{hechos[0]}/{len(T)} trozos, {(time.time() - t0) / 60:.1f} min', flush=True)
    with ThreadPoolExecutor(PRO) as ex: list(ex.map(f, T))
    open(B + '/clips.txt', 'w').write(''.join(f"file 'clips-v/{a:06d}-{z:06d}.mp4'\n" for n, a, z in T)); print('render', len(T), 'trozos,', T[-1][2], 'fotogramas,', f'{(time.time() - t0) / 60:.1f} min')
def unir():
    sh('ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', B + '/clips.txt', '-i', B + '/audio-es.m4a', '-map', '0:v', '-map', '1:a', '-c', 'copy', '-movflags', '+faststart', B + '/maestro.mp4')
    print(sh('ffprobe', '-v', 'error', '-show_entries', 'stream=codec_name,width,height,nb_frames,duration:format=duration,size', '-of', 'compact', B + '/maestro.mp4'))
# La puerta de la voz (PROTOCOLO.md, paso 3), desde los guiones con «tono_parejo»: todo lo de después cuelga de la voz, así que se cierra antes.
if set(PASOS) - {'datos', 'comprobar'} and json.load(open(D + '/guion.json')).get('tono_parejo'):
    r = subprocess.run([sys.executable, RAIZ + '/atomo/herramientas/cerrar-voz.py', B, '--mira'], capture_output=True, text=True)
    if r.returncode: sys.exit(r.stdout + r.stderr)
for p in PASOS: t = time.time(); globals()[p](); print(f'— {p}: {time.time() - t:.0f} s', flush=True)
