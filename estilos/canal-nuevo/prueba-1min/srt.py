import json,sys; sys.path.insert(0,'/home/user/varios/atomo/herramientas'); from subtitulos import trozos
T=json.load(open('T1.json')); W=[]
for f,o in(('V',.25),('A2',T['a']),('B2',T['b'])):
    for w,a,b in json.load(open(f+'.json')): d=o+(.75 if f=='V' and a>10.33 else 0); W.append((w,a+d,min(b+d,10.25) if f=='V' and a<10.33 else b+d))
W=[(w,11.72,b) if w=='y' and 10<a<10.5 else (w,a,min(b,10.2) if a<10.2 else b) for w,a,b in W]
ES='''Construiste un búnker para una sola persona,/ y llevas dos días ahí abajo sin hablar con nadie.|You built a bunker for one person,/ and you've been down there two days without talking to anyone.
Esta noche estabas contando las latas,/ cuando sonaron tres golpes en la pared.|Tonight you were counting the cans/ when three knocks came from the wall.
Y detrás de esa pared solo hay tierra.|And behind that wall there's nothing but dirt.
Pero volvamos al martes.|But let's go back to Tuesday.
Tienes la gorra puesta y el pan en la tostadora,/ porque te has pasado treinta años pilotando aviones/ y, desde que te jubilaste,/ sin la gorra no sabes muy bien qué hacer con la mañana.|You've got your cap on and bread in the toaster,/ because you flew planes for thirty years/ and, ever since you retired,/ without that cap you're a bit lost in the mornings.
Entonces suena la sirena.|Then the siren goes off.
No es la de los bomberos, que esa la conoces,/ sino la otra, la que la radio llevaba semanas explicando/ con una voz demasiado tranquila,/ y que te da doce minutos.|It's not the fire station's, you know that one,/ but the other one, the one the radio kept explaining/ in a voice that was far too calm,/ and it gives you twelve minutes.
Llegas a la escotilla en dos,/ porque esto lo has ensayado más veces/ de las que le contarías a nadie.|You make it to the hatch in two,/ because you've rehearsed it more/ than you'd ever admit.
Pero en vez de bajar te das la vuelta/ y gritas por encima de la valla.|But instead of going down you turn around/ and shout over the fence.
Ahí vive un vecino del que en doce años/ solo has visto el sombrero,/ uno de paja que va y viene por encima de las tablas,/ y con el que has hablado sobre todo de lo mal que cavas.|A neighbor lives there. In twelve years/ all you've seen of him is his hat,/ a straw one that comes and goes above the boards,/ and what you two mostly talk about is how badly you dig.
Gritas otra vez, y el sombrero no aparece.|You shout again, and the hat doesn't show up.'''.split('\n')
n=sum(len(l.split('|')[0].replace('/','').split()) for l in ES); print('palabras',n,'oídas',len(W)); assert n==len(W)
hms=lambda t:'%02d:%02d:%02d,%03d'%(t//3600,t//60%60,t%60,round(t%1*1000)%1000)
def saca(cs,f):
    cs=[list(c) for c in cs]
    for i,c in enumerate(cs):
        lim=cs[i+1][0]-.04 if i+1<len(cs) else T['fin']-.2; c[1]=min(max(c[1]+.12,c[0]+len(c[2])/17),lim)
    open(f,'w').write('\n'.join(f'{i+1}\n{hms(a)} --> {hms(b)}\n{x}\n' for i,(a,b,x) in enumerate(cs)))
    print(*[f'{len(x)/(b-a):.0f} c/s {x}' for a,b,x in cs if len(x)/(b-a)>20],sep='\n'); print(f,len(cs),'más rápido',round(max(len(x)/(b-a) for a,b,x in cs),1),'car/s; más largo',max(len(x) for *_,x in cs),'; más corto',round(min(b-a for a,b,_ in cs),2),'s')
es,en,i=[],[],0
for l in ES:
    e,g=[[q.strip() for q in x.split('/')] for x in l.split('|')]; assert len(e)==len(g),l
    for q,r in zip(e,g): m=len(q.split()); es.append((W[i][1],W[i+m-1][2],q)); en.append((W[i][1],W[i+m-1][2],r)); i+=m
saca(es,'bunker-minuto-es.srt'); saca(en,'bunker-minuto-en.srt')
