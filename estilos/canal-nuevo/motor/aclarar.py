#!/usr/bin/env python3
"""Aclara los planos que salen demasiado oscuros para un móvil (01/01/2027: las noches del disfraz salían a la mitad de luz que las del cine).
Uso: python3 aclarar.py <historia> <cap> [<cap>…] [--a-oscuras <cap>…]
Mide cada plano con «vista.mjs --brillo», sin aclarar, y escribe <historia>/brillo.js: LUZ_PL[cap]=[[segundo, aumento]…]. Hay que volver a pasarlo si se
mueven los planos. Un plano se aclara si su luz media (0–255) baja de 62; la parte más clara (percentil 90) no pasa de 165 y el aumento no pasa de 1,75.
En los capítulos --a-oscuras la oscuridad es la historia: un plano que baja de 44 (líneas sobre negro) solo sube un 20 %."""
import sys, json, subprocess, os, re, tempfile
from concurrent.futures import ThreadPoolExecutor
A=os.path.dirname(os.path.abspath(__file__)); h=sys.argv[1]; r=sys.argv[2:]; k=r.index('--a-oscuras') if '--a-oscuras' in r else len(r)
osc={int(c) for c in r[k+1:]}; caps=sorted({int(c) for c in r[:k]}|osc); J=f'{A}/../{h}/brillo.js'
T=json.loads(re.search(r'=(\{.*\});',open(J).read(),re.S).group(1)) if os.path.exists(J) else {}
def mide(c):
    f=tempfile.mktemp('.json'); subprocess.run(['node','vista.mjs','--brillo',f,f'{c:02d}'],cwd=A,env={**os.environ,'HISTORIA':h,'SIN_LUZ':'1'},check=True,timeout=170); return c,json.load(open(f))
with ThreadPoolExecutor(2) as P:
    for c,L in P.map(mide,caps):
        M=[]
        for n,t,d,m,p in L:
            g=min(1.2 if c in osc and m<44 else 1.75,62/max(m,1),165/max(p,1))
            if g>1.06: M.append([t,round(g,2)])
        T[str(c)]=M; print(f'{c:2d}: {len(M)} de {len(L)} planos, aumento medio {sum(q[1] for q in M)/max(1,len(M)):.2f}',flush=True)
open(J,'w').write('// lo escribe motor/aclarar.py: los planos que salían demasiado oscuros, [segundo, aumento]\nwindow.LUZ_PL='+json.dumps(T,separators=(',',':'))+';\n')
