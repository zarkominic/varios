import json,re,sys,numpy as np,soundfile as sf
sys.path.insert(0,'/home/user/varios/atomo/herramientas'); from nivelar_voz import nivelar_idioma
B='/home/user/varios/atomo/build/bunker/'; x,SR=sf.read('antes/voz-es.wav'); L=json.load(open('antes/linea.json')); W=L['palabras']['es']; y=x.copy(); MAPA=[]
def onda(a,h=441): return np.sqrt(np.mean(a[:len(a)//h*h].reshape(-1,h)**2,1))
def borde(a,t0,t1,ultimo=False):   # inicio (o final) de la voz entre t0 y t1, por energía
    e=onda(a[int(t0*SR):int(t1*SR)])>.006; i=np.where(e)[0]; return t0+(i[-1]+1 if ultimo else i[0])*.01
def callada(a,t):   # punto más callado antes del arranque de la oración
    return max(0,t-.09)
for n,cap,m,pr,desp in (('11-3','c02','p1','«Señores',0),('55-3','c09','p2','O',.2),('63-5','c10','p4','«Señores',0)):
    e=[e for e in L['escenas'] if e['id']==cap][0]; a,b=e['inicio']+e['marcas'][m],e['inicio']+e['marcas'][m+'_fin']; idx=[i for i,q in enumerate(W) if a-.05<=q['i']<b]; k=max(i for i in idx if W[i]['p']==pr); cola=W[k:idx[-1]+1]
    s,_=sf.read(f'tomas/{n}.wav'); P=json.load(open(f'tomas/{n}.json'))[-len(cola):]; assert len(P)==len(cola)
    o0=borde(x,W[k-1]['f']+.25,cola[0]['i']+.6); n0=borde(s,json.load(open(f'tomas/{n}.json'))[-len(cola)-1][2]+.2,P[0][1]+.6); n1=borde(s,P[-1][1],len(s)/SR,True); fin_v=borde(x,cola[-1]['i'],b+.3,True); sig=W[idx[-1]+1]['i']
    t=s[int((n0-.08)*SR):int(min(len(s)/SR,n1+.12)*SR)].copy()
    # al nivel de la pista: se nivela con la pista (sus 60 s de antes) y se comprueba con la oración anterior
    c=x[int(max(0,a-60)*SR):int((o0-.1)*SR)]; g=np.sqrt(np.mean(c[np.abs(c)>.01]**2)/np.mean(t[np.abs(t)>.01]**2)); t=nivelar_idioma(np.concatenate([c,t*g]),SR,'es')[len(c):]
    r=int(.015*SR); t[:r]*=np.linspace(0,1,r); t[-r:]*=np.linspace(1,0,r); d=o0+desp; z0=int((d-.08)*SR); c0=int((o0-.09)*SR); c1=int(min(b+.32,sig-.05)*SR); f=int(.012*SR)
    y[c0:c0+f]*=np.linspace(1,0,f); y[c0+f:c1]=0; y[z0:z0+len(t)]+=t; fin=d+n1-n0
    viejo=[]; nuevo=[]
    for q,w in zip(cola,P): viejo+= [q['i'],q['f']]; nuevo+=[max(d,d+w[1]-n0),min(fin,d+w[2]-n0)]
    nuevo[0]=d; nuevo[-1]=fin; nuevo=list(np.maximum.accumulate(nuevo)); MAPA.append((viejo,nuevo,o0-.1,b+.35))
    print(f"{n}: empieza {d//60:.0f}:{d%60:05.2f}, acaba {fin//60:.0f}:{fin%60:05.2f} (antes {fin_v%60:05.2f}); siguiente párrafo {sig%60:05.2f}; palabras movidas {min(q-v for v,q in zip(viejo,nuevo)):+.2f}…{max(q-v for v,q in zip(viejo,nuevo)):+.2f} s; ganancia {20*np.log10(g):.1f} dB; pico {np.abs(t).max():.2f}")
    for j,q in enumerate(cola): q['i'],q['f']=round(float(nuevo[2*j]),3),round(float(nuevo[2*j+1]),3)
    e['marcas'][m+'_fin']=round(fin-e['inicio'],3)
sf.write(B+'voz-es.wav',y,SR,subtype=sf.info('antes/voz-es.wav').subtype); json.dump(L,open(B+'linea.json','w'),ensure_ascii=False)
S=open('antes/subtitulos-es.srt').read(); seg=lambda h:sum(float(v)*k for v,k in zip(h.replace(',','.').split(':'),(3600,60,1))); hms=lambda t:'%02d:%02d:%02d,%03d'%(t//3600,t//60%60,t%60,round(t%1*1000)%1000); cam=[]
def f(m):
    a,b=seg(m[1]),seg(m[2])
    for v,q,lo,hi in MAPA:
        if lo-.05<=a<hi:
            # dentro de la cola: cada subtítulo sigue a sus palabras; el último conserva su margen de salida
            na=float(np.interp(a,v,q)); nb=float(np.interp(b,v,q)) if b<=v[-1] else q[-1]+(b-v[-1]); cam.append((hms(a),hms(na),round(nb-na,2))); a,b=na,nb
    return hms(a)+' --> '+hms(b)
S=re.sub(r'(\S+) --> (\S+)',f,S); open(B+'subtitulos-es.srt','w').write(S); print(len(cam),'subtítulos movidos:',cam)
c=[(seg(a),seg(b)) for a,b in re.findall(r'(\S+) --> (\S+)',S)]; print('solapes',sum(c[i][1]>c[i+1][0]+.001 for i in range(len(c)-1)),'; más corto',round(min(b-a for a,b in c),2)); print('muestras cambiadas fuera de las tres colas:',int(sum(np.any(x[int(p*SR):int(q*SR)]!=y[int(p*SR):int(q*SR)]) for p,q in zip([0]+[m[3] for m in MAPA],[m[2]-.02 for m in MAPA]+[len(x)/SR]))),'; largo igual',len(x)==len(y))
