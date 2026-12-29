// 0 · Una habitación libre: el gancho (el hotel lleno y tú tieso · los cinco de la quinta, los dos sellos y la última llave · el timbre)
capitulo(0, m=>{ const {P,E,en,tras,ini,fin,S,R}=m; const OJ=.75;
  // los cinco, arriba, callados; tú abajo, en tu puesto
  const cinco=D=>{ fig(D,'carmen',985,-6602,2.33,{...POSE.sentado(),teje:1,ropa:null,m1:undefined,m2:undefined}); fig(D,'leo',1250,-6514,2.33,{gorra:1,animo:'susto',cab:-6}); fig(D,'robles',1990,-6514,2.33,{mira:-1,animo:'enfado',m1:[34,-150],m2:[20,-140]}); fig(D,'nuria',2330,-6602,2.33,{...POSE.sentado(),mira:-1,animo:'susto'}); fig(D,'ivan',2640,-6514,2.33,{mira:-1,animo:'susto'}) };
  const H=(o={})=>hotel({...E,...o,gente:D=>{ cinco(D); o.gente?.(D) }});
  // 1 · el hotel entero, y las cabezas que se encienden planta por planta
  P(0,()=>H({bus:1,busG:7,corte:1,hab:HOTEL.todos((n,i)=>({luz:.45+.55*sv(.05+(i*7%11)*.09,.45+(i*7%11)*.09),m:1}),[106]),pre:D=>gen(D,'recep',2250,-30,2.33,{sonrie:1,ojeras:OJ})}),[330,-2520,2060],[-5000,-9500,17400]);
  R(.35,en(0,'A ti no te')+.9,'HOTEL MIRAMAR',1,2); S(.1,'zumbido',{dur:1.6}); [.1,.35,.6,.85].forEach((x,i)=>S(x,'interruptor'));
  // 2 · encantados: de paseo con sus animales de toalla
  { const t=en(0,'y están encantados'); P(t,()=>jardin({hora:'noche',clientes:3,t0:t+.6,jefe:0,farola:1}),[260,40,1640],[420,90,1460]); S(t,'pajaros'); S(t+.4,'brillo') }
  // 3 · la sonrisa, tiesa, mientras uno te mira de arriba abajo
  { const t=en(0,'A ti no te'); P(t,()=>{ const k=sv(t,t+1.1); recepcion({...E,cam:'cerca',dia:21,cliente:'medusa',cliX:li(1980,1560,k),cliO:{anda:k<1?(tt-t)*4:undefined},yo:{manos:1,sonrie:1,susto:.5,sudor:.6,ojeras:OJ,mx:li(.2,.75,k),my:-.25}}) },[60,60,1780],[200,120,1560]); S(t,'roce',{dur:.8}) }
  { const t=en(0,'porque llevas'); P(t,()=>placaC({}),[440,300,1300],[620,350,1080]); S(t+.35,'brillo') }
  // 4 · vienes con el edificio: te pasan el guante por el hombro, a ver si hay polvo
  { const t=en(0,'y creen que'); P(t,()=>c00_hombro(E,t,OJ),[330,40,1460],[430,60,1320]); S(t+.35,'roce',{dur:.6}); S(t+1.3,'tic') }
  // 5 · la quinta: la cámara sube por el edificio lleno
  { const t=en(0,'Pero tienes'); P(t,()=>H({corte:1,hab:HOTEL.todos({luz:1,m:1},[106])}),[300,-5650,3400],[700,-7560,2500]); S(t,'whoosh'); S(t+.7,'crujido',{dur:.4}) }
  { const t=en(0,'escondidas en'); P(t,()=>quinta({cinco:['robles','carmen','leo','nuria','ivan'],piedra:1,bombilla:.3+.05*sn(9),animo:'susto',labor:0,cosas:0,cada:{nuria:{ropa:null},ivan:{ropa:null},leo:{gorra:1}}}),[210,250,1500],[330,330,1260]); S(t+.3,'respira',{dur:1}) }
  // 6 · dos sellos, una llave
  { const t=en(0,'dos quejas'); P(t,()=>libroC({n:2}),[330,130,1300],[380,200,1080]); S(t+.05,'sello'); S(t+.45,'sello') }
  { const t=en(0,'y una sola'); P(t,()=>llavesC({n:1,baila:1-.7*sv(t,t+1.4)}),[60,0,1800],[760,-10,960]); S(t+.2,'metal',{g:.6}) }
  // 7 · el timbre, y tu cara
  { const t=en(0,'Y acaban de'), z=en(0,'tocar'); P(t,()=>timbreC({quien:'largo',k:li(0,.42,c01((tt-t)/(z-t)))+(tt>z?.58*c01((tt-z)/1.1):0),fondo:'tablero',llaves:1}),[250,130,1420],[380,215,1120]); S(z,'timbre') }
  { const t=en(0,'timbre',.18); P(t,()=>recepcion({...E,cam:'cerca',dia:21,son:c01((tt-t)/1.2),yo:{manos:1,sonrie:1,susto:1,sudor:1,fijo:1,ojeras:OJ,mx:li(.55,0,sv(t+.55,t+.75)),my:li(.6,-.05,sv(t+.55,t+.75))},luces:[brillaCli(1500,1500,'largo',.55*sv(t,t+.8),4)]}),[330,150,1000],[420,200,820]); S(t+.5,'latido',{n:2}) }
});
// el jefe te pasa el guante por el hombro, como a un mueble, y se mira la yema
function c00_hombro(E,t,OJ){ const u=tt-t,p=sv2(c01((u-.1)/.75)),q=sv2(c01((u-1)/.4)),X=1560,Y=1950,s=4, a=[li(1050,1165,p),li(485,560,p*p)], M=[li(a[0],1225,q),li(a[1],500,q)];
  recepcion({...E,cam:'cerca',dia:21,yo:{sonrie:1,susto:.7,ojeras:OJ,sudor:q,fijo:1,mx:li(.35,.85,q),my:li(.35,-.05,q),gira:-3*p*(1-q),manos:1},gente:D=>cliP(D,'jefe',X,Y,s,{mira:-1,br:'reposo',cara:'sospecha',m1:[(M[0]-X)/s*-1,(M[1]-Y)/s],r1:li(-48,-172,q),mano1:'indice',z1:2,polvo:q>.2?1:0})}) }
