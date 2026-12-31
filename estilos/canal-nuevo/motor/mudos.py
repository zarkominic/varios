"""El sonido de los Shorts cuando un corte cae en silencio en un idioma y a mitad de frase en el otro: la misma mezcla del
vídeo, con la voz (y solo la voz) callada en los segundos «mudo» de shorts/tramos.json: {"es": [[ini, fin]…], "en": […]}.

    <venv de la voz>/bin/python estilos/canal-nuevo/motor/mudos.py <video> <build>     (después del paso «audio»)

Escribe atomo/build/salida/<video>-corto-es.m4a y -corto-en.mp3, que corto.py usa si existen."""
import json, os, shutil, subprocess, sys
import soundfile as sf
V, B = sys.argv[1], os.path.abspath(sys.argv[2]); S = os.path.abspath('atomo/build/salida'); T = B + '/cortos'
M = [q['mudo'] for q in json.load(open('estilos/canal-nuevo/shorts/tramos.json'))[V] if q.get('mudo')]
if not M: sys.exit('no hace falta: ningún Short de este vídeo tiene «mudo»')
shutil.rmtree(T, ignore_errors=True); os.makedirs(T)
H = max(b for q in json.load(open('estilos/canal-nuevo/shorts/tramos.json'))[V] for t in ('tramos',) for a, b in q[t]) + 5      # hasta donde llega el último corte: lo de después no hace falta
for f in ('linea.json', 'musica-banda.json', 'subtitulos-es.srt', 'subtitulos-en.srt'): os.symlink(f'{B}/{f}', f'{T}/{f}')
for f in ('musica', 'efectos'): n = sf.info(f'{B}/{f}.wav').samplerate; y, _ = sf.read(f'{B}/{f}.wav', stop=int(H * n)); sf.write(f'{T}/{f}.wav', y, n, subtype='PCM_24')
for l in ('es', 'en'):
    sr = sf.info(f'{B}/voz-{l}.wav').samplerate; y, _ = sf.read(f'{B}/voz-{l}.wav', stop=int(H * sr))
    for m in M:
        for a, b in m.get(l, []): y[int(a * sr):int(b * sr)] = 0
    sf.write(f'{T}/voz-{l}.wav', y, sr, subtype='FLOAT')
subprocess.run(['bash', 'atomo/herramientas/montar-largo.sh', T, f'{S}/{V}-corto'], check=True, env={**os.environ, 'PRINCIPAL': 'es', 'SOLO_AUDIO': '1', 'SONIDO': 'G', 'PYTHON': sys.executable})
for l in ('es', 'en'): os.remove(f'{S}/{V}-corto-{l}.srt')
shutil.rmtree(T)
