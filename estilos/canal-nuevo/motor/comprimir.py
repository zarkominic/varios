#!/usr/bin/env python3
"""La copia para el chat (HEVC, menos de 400 MiB), por trozos y con calidad constante.

  python3 comprimir.py <build> <salida.mp4> muestra 28 30     # kb/s de uno de cada diez trozos con cada CRF
  python3 comprimir.py <build> <salida.mp4> subir 25           # la copia para YouTube (x264, ~1 GB): tres veces más rápida y con más datos; no cabe en el chat
  python3 comprimir.py <build> <salida.mp4> todo 29.3         # los trozos que falten, la unión y el audio del maestro

Un proceso por núcleo, cada uno con su trozo de <build>/clips-v: aprovecha la máquina mucho mejor que dos pasadas sobre
el maestro entero, y si se corta sigue por donde iba (<build>/clips-h/<crf>). Mismos ajustes de siempre: x265 medium,
hqdn3d=1.5:1.5:4:4, hvc1 y el audio del maestro tal cual (o audio-es.m4a, que es el mismo, si no hay sitio para el maestro)."""
import subprocess, sys, os
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
B, SAL, MODO, CRF = Path(sys.argv[1]).resolve(), Path(sys.argv[2]).resolve(), sys.argv[3], sys.argv[4:]
TODOS = sorted((B / 'clips-v').glob('*.mp4')); LIM = 419_430_400
if not TODOS: sys.exit(f'No hay trozos en {B}/clips-v: no se borran hasta tener la copia del chat')
fot = lambda p: int(p.stem.split('-')[1]) - int(p.stem.split('-')[0])
def uno(p, crf):
    d = B / 'clips-h' / (('x' if MODO == 'subir' else '') + crf); d.mkdir(parents=True, exist_ok=True); s = d / p.name
    if not s.exists() or s.stat().st_mtime < p.stat().st_mtime:      # si el trozo se rehízo después, su copia ya no vale
        t = d / f'_{p.name}'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', p, '-an', '-vf', 'hqdn3d=1.5:1.5:4:4', *(['-c:v', 'libx264', '-preset', 'veryfast', '-crf', crf, '-g', '48', '-threads', '1', '-pix_fmt', 'yuv420p'] if MODO == 'subir' else
            ['-c:v', 'libx265', '-preset', 'medium', '-crf', crf, '-x265-params', 'pools=1:frame-threads=1:log-level=error', '-pix_fmt', 'yuv420p', '-tag:v', 'hvc1']), t], check=True)
        os.replace(t, s)
    return s
def pase(lista, crf):
    with ThreadPoolExecutor(os.cpu_count()) as ex: r = list(ex.map(lambda p: uno(p, crf), lista))
    b = sum(x.stat().st_size for x in r); f = sum(map(fot, lista)); print(f'CRF {crf}: {len(r)} trozos, {b*8*24/f/1000:.0f} kb/s', flush=True); return r
if MODO == 'muestra':
    for c in CRF: pase(TODOS[4::10], c)
else:
    r = pase(TODOS, CRF[0]); l = B / 'clips-h' / 'lista.txt'; l.write_text(''.join(f"file '{x}'\n" for x in r))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', l, '-i', B / 'maestro.mp4' if (B / 'maestro.mp4').exists() else B / 'audio-es.m4a', '-map', '0:v', '-map', '1:a',
        '-c', 'copy', *(['-tag:v', 'hvc1'] if MODO != 'subir' else []), '-movflags', '+faststart', SAL], check=True)
    n = SAL.stat().st_size; print(f'{SAL.name}: {n/1e6:.1f} MB', 'cabe en el chat' if n < LIM else 'NO CABE: sube el CRF')
