"""Todo lo de un vídeo ya bajado al Mac (/tmp/qne_sh con manifiesto.json y estos .py), en dos pasos.

    python3 todo.py <video> privado     sube el largo y los dos Shorts en PRIVADO, con inglés, miniaturas verticales y, si la pantalla está abierta, subtítulos
    python3 todo.py <video> sigue       como «privado», con la subida del largo ya en marcha en mi ventana (subida lenta: el primer programa se cortó esperando)
    python3 todo.py <video> publico     los publica y enlaza los Shorts con el largo
    python3 todo.py <video> subtitulos | audio     lo que falte, también con el vídeo ya publicado"""
import sube as U
from extra import *
V,paso=sys.argv[1:3]; M=U.M; m=M['video']; S=M['m']
def bloqueada(): return '<true/>' in subprocess.run('ioreg -n Root -d1 -a | grep -A1 CGSSessionScreenIsLocked',shell=True,capture_output=True,text=True).stdout
def subtitulos():
    if bloqueada(): return print('PANTALLA CERRADA: faltan los subtítulos',flush=True)
    I=ids(); subs(I[V],V+'-subtitulos-es.srt',V+'-subtitulos-en.srt')
    for s in S: subs(I[s['k']],s['k']+'-es.srt',s['k']+'-en.srt')
if paso!='sigue': print(nueva(CAN+'upload')); time.sleep(12)
if paso in ('privado','sigue'):
    U.sube(V,m['t'],m['d'],m['mini'],m['tags'],tope=6900,sigue=paso=='sigue')
    for s in S: U.sube(s['k'],s['t'],s['d'])
    I=ids(); print(I,flush=True); ingles(I[V],m['te'],m['de'],mini=m['mini_en'])
    for s in S: ingles(I[s['k']],s['te'],s['de'],s['k']+'-en.m4a','audio/mp4'); vertical(I[s['k']],s['k']+'-miniatura.jpg')
    subtitulos()
elif paso=='publico':
    I=ids(); publica(I[V])
    for s in S: rel(I[s['k']],m['t'],I[V]); publica(I[s['k']])
elif paso=='subtitulos': subtitulos()
elif paso=='audio': ingles(ids()[V],m['te'],m['de'],V+'-audio-en.mp3','audio/mpeg')
print('FIN',paso,ids(),flush=True)
