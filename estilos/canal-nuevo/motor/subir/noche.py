"""Termina solo, sin nadie delante, una subida lenta que ya está en marcha en mi ventana de Chrome (el usuario, 02/01/2027: «me voy a dormir»).
    nohup caffeinate -dims python3 /tmp/qne_sh/noche.py <video> > /tmp/qne_sh/noche.log 2>&1 &
Espera a que acabe «todo.py <video> privado», repite «sigue» mientras diga «AÚN SUBE» (como mucho 6 veces) y después «publico» y «audio».
Si un paso falla por otra cosa, se para ahí: no publica nada a medias."""
import subprocess, sys, time, os
V=sys.argv[1]; D=os.path.dirname(os.path.abspath(__file__))+'/'; T=int(os.environ.get('PASO_ESPERA','20'))
def di(*a): print(time.strftime('%H:%M:%S'),*a,flush=True)
def paso(p):
    di('empieza',p); r=subprocess.run([sys.executable,D+'todo.py',V,p],capture_output=True,text=True,cwd=D); s=r.stdout+r.stderr
    open(f'{D}{V}-{p}.log','a').write(s); di(p,'acaba',r.returncode,'|',s[-300:].replace('\n',' ')); return s
a=time.time()
while subprocess.run(['pgrep','-f',f'todo.py {V} privado'],capture_output=True).returncode==0 and time.time()-a<9000: time.sleep(T)
l=f'{D}{V}-privado.log'; s=open(l).read() if os.path.exists(l) else ''
di('el primero acabó con:',s[-160:].replace('\n',' '))
if 'FIN privado' not in s:
    for _ in range(6):
        s=paso('sigue')
        if 'AÚN SUBE' not in s: break
    if 'FIN sigue' not in s: di('PARADO en sigue: no se publica nada'); sys.exit(1)
if 'FIN publico' not in paso('publico'): di('PARADO en publico'); sys.exit(1)
paso('audio'); di('TODO HECHO')
