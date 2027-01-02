// ═══════════════ LAS PELÍCULAS DE CADA NOCHE Y SU COPIA DEL DÍA SIGUIENTE · «El cine» (Que No Entren, historia 5) ═══════════════
// Se carga la última: figuras · cine · casa · lugares-a · lugares-b · insertos · pantalla. Saca a window PELI, VERDAD y cam5. Hoja de prueba: pr-pantalla.html
//
// USO
//   A cuadro completo     peli(()=>PELI.tabla(u),{sube:PELI.sube.tabla[1],...PELI.op.tabla?.(u,{},1)})
//   Dentro de la sala     sala5({cam:'pantalla',…,peli:()=>PELI.tabla(u),peliO:{sube:PELI.sube.tabla[0],...PELI.op.tabla?.(u,{},0)}})
//   Al día siguiente      VERDAD.tabla(u)            (sin peli: se pinta sola, a cuadro completo y a todo color)
//   u = 0–1, el avance. Película y verdad llevan los mismos u: en un corte se sigue con el mismo número. La duración natural, en segundos, es PELI.x.dur.
//   Con varios planos, u los pasa con corte seco. Para montar uno suelto: PELI.x(0,{plano:2,u:.4}) y lo mismo en VERDAD (en las que tienen varios).
//   PELI.op.x(u,o,s) da lo que cambia dentro de la película (tiembla, ladea, sube, quieta); s: 0 en la sala, 1 a cuadro completo. Solo la tienen
//   farero, ascensor, abuela, espejo y manos: ahí manda sobre PELI.sube, así que se pone DETRÁS en el objeto, como arriba.
//   cam5([x,y,ancho],fn): pinta fn con otro encuadre moviendo la cámara de verdad (los fondos guardados no se cortan). Sirve para cualquier lugar.
//   Los relojes de pared y los días salen ya puestos. La cámara está siempre a la altura de unos ojos; lo negro de un lado es el borde del que se asoma.
//
// SUBE (lo que aclara la película): PELI.sube.x = [en la sala, a cuadro completo]
//   primera .5 .2 · tabla .3 .12 · ultima .26 .12 · durazno .35 .12 · teo .5 .2 · farero .4 .12 · ascensor .3 .06 · abuela .25 .04 · peinado .45 .18 · cruces .5 .2
//   marta .32 .14 · dormido .45 .15 · techo .35 .1 · tela .5 .22 · patas .5 .22 · cara .06 .03 · bruno .28 .12 · nuca .3 .1
//   por momentos (PELI.op): espejo  la cama .45 .18 → el cristal .22 .08 → la cara de ocho metros .08 .03 · manos  las puertas .5 .2 → las manos de cerca .16 .1
//
// PELÍCULA    seg   cap.→se cumple   PLANOS Y TRAMOS DE u
// primera     21    2 → 3 (día 2)    0 general (u 0–.29): Teo sujeta, Bruno clava, a Marta se le cae un clavo · 1 el martillo (–.48) · 2 Marta con los clavos en la boca y el que
//                                    se cae hasta el suelo (–.67) · 3 tú traes una butaca con la mano vendada y la subes (–1). VERDAD, plano por plano: 0 el general con los seis; 1–3 desde
//                                    las puertas, viéndoles la cara. El clavo cae en plano.u .34–.62
// tabla        9    4 → 5            la tabla se comba .06–.28 · cruje .32–.56 · salta .56–.72 · la puerta se abre a lo negro .70–.94. VERDAD: lo mismo con el altavoz detrás, que la para en .9;
//                                    o.marco:1 dibuja encima el encuadre de la película (acaba justo donde empieza el altavoz)
// ultima       6    5 → 5            Marta enseña la caja vacía .04–.4 · pregunta quién se ha comido la última .4–.86 · se cruza .86–1. VERDAD: Bruno y Teo delante
// durazno      7    6 → 6            Bruno mete los dedos 0–.12 · saca medio .12–.34 · mastica .36–.54 · se ríe con la boca llena .54–1. VERDAD: los demás también, uno no come
// teo         19    6 → 7            0 descalzo por el pasillo con la vela (0–.21) · 1 aparta las butacas, abre y sale (–.74; el {teo:k} de emergencia5) · 2 el pasillo vacío, quieto (–1).
//                                    VERDAD, 2 planos: 0 los pies · 1 el pasillo cerrado, los clavos que brillan y el cuaderno
// farero       6    7, las cuenta    el farero enciende .24–.34 · la luz da vueltas · el barco contesta desde .5       ┐ no son los ojos de nadie: derechas y quietas (PELI.op).
// ascensor     6    7, las cuenta    la aguja baja 0–.52, se para en el 1 y medio, y vuelve a subir .62–1              │ Sin VERDAD: no se cumplen
// abuela       7    7, las cuenta    cucharón a la olla 0–.2 · al plato .26–.44 · la mano en la cabeza .62–1           ┘
// peinado      8    8 → 8 (día 11)   tres pasadas de peine; de pie en la fila doce. VERDAD: del otro lado, en espejo
// cruces     10,4   9 → 9            0 desde la fila doce (0–.33) · 1 desde la nueve (–.65) · 2 pegado a la cortina (–1). Las cuatro y diez.
//                                    VERDAD: 0 Bruno sobre la primera cruz · 1 Hugo en la segunda · 2 la tercera, la tuya: no hay nadie y la vela se apaga en plano.u .86–.97
// marta        9    10 → 10          en lo alto de la torre, dormida · habla .3–.52 · empuja la trampilla con la cabeza .56–.84 · sube .8–1. VERDAD: la torre y la trampilla cerrada
//   VERDAD.corro  9 no es una película, es esa noche: el corro de las manos · se apagan en .3 · negro · prende la de en medio .6–.66 · falta Marta. o.corro pasa opciones a corro5
// dormido      9    12 → 12          0, 1, 2: tú, dormido, cada noche más cerca (un tercio cada uno). VERDAD: la cruz de tiza en la almohada, .05–.7
// espejo      24    13 → 14          0 la tienda por dentro (0–.125) · 1 tu cama y el espejo en la almohada; se para (–.29) · 2 se ladea y baja: techo, hombro, barbilla, boca (–.75) ·
//                                    3 la cara, ocho metros, sin parpadear (–1). VERDAD: 0 tus manos dejan el espejo · 1 los tres fuera, alguien respira dentro
// techo        4    14 → 14          los tres atados por la cintura, cinco velas. VERDAD: abajo, tú de guardia, y miras arriba .2–.45
// tela         4    14 → 14          a través de la tela, por detrás. VERDAD: la sala desde las butacas, con el bulto detrás de la pantalla
// patas        4    14 → 14          entre las patas, los tobillos de Noa. VERDAD: Noa entera, que se frota el tobillo .4–.66
// manos       14    15 → 17 (0: tráiler)  0 las puertas con las butacas, las 11:50, entran tus manos (0–.23) · 1, 2, 3 quitan una butaca cada uno (–.41, –.56, –.71; la cicatriz en la palma) ·
//                                    4 empujas y las hojas se abren a negro (–1). VERDAD (u seguido, sin planos): una butaca cada .24, abre .8–.97; él, detrás. o.hugo:0 sin él; o.dia:30 la mañana del 30
// cara         5    15 y 0           tus dos manos delante de la cara; suben 0–.22, los dedos se cierran y se abren .34–.98. VERDAD: lo mismo, en color
// bruno       24    18 → 18          0 los sacos, las cajas y el rincón (0–.17) · 1 habla, mira la vela, hincha los cachetes (.7–.8), sopla (.84–.93) (–.79) · 2 negro, pero encendido: el polvo (–1).
//                                    VERDAD: el mismo plano 1 por el ojo de la cerradura (VERDAD.bruno(k) = PELI.bruno(0,{plano:1,u:k}))
// nuca         8    20               tu nuca en la tele, y la mano que se acerca .5–.95 (piso5 de casa.js; o.mano la mueve a mano). Sin VERDAD
{ // todo va en un bloque: fuera solo salen PELI, VERDAD y cam5
const RC=insRect, NEG='#170b2b', CRE='#efe4c9', ROJ='#a32a34', ROM='#6f1a26', DOR='#d8b45a', MAD='#6b4632', TI='#15101a', G2=Math.PI/180, n1=v=>v.toFixed(1);
const tr=(u,a,b)=>c01((u-a)/(b-a)), me=(u,a,b)=>sv2(tr(u,a,b)), D0=()=>{ const D=Pintor('color'); D.gros=.6; return D };
// LA CÁMARA: pinta fn con el encuadre [x,y,ancho]. Mueve la cámara de verdad (V y el lienzo), así que los fondos guardados no se cortan
const cam5=([x,y,w],fn)=>{ const V0=V,k=1920/w; C.save(); C.scale(k,k); C.translate(-x,-y); V=[V0[0]/k+x,V0[1]/k+y,V0[2]/k,V0[3]/k]; try{fn()}finally{V=V0;C.restore()} };
const va=(a,b,k)=>a.map((v,i)=>li(v,b[i],k));
// reparte u entre los planos (con corte seco): L = [[segundos, fn(k, segundos)],…]. o.plano y o.u pintan uno solo
const corta=(u,o,L)=>{ const T=L.reduce((a,q)=>a+q[0],0); if(o.plano!=null){ const q=L[Math.min(L.length-1,o.plano)]; return q[1](c01(o.u??u),q[0]) } let t=c01(u)*T; for(let i=0;i<L.length;i++){ if(t<L[i][0]||i===L.length-1)return L[i][1](c01(t/L[i][0]),L[i][0]); t-=L[i][0] } };
// el borde detrás del que se asoma: d en unidades del cuadro (0 0 1920 1080 del encuadre c)
const borde=(c,L)=>{ if(window.NEGRO)return; const [x,y,w]=c,k=w/1920; C.save(); C.translate(x,y); C.scale(k,k); for(const [g,a] of[[46,.3],[26,.4],[0,1]]){ C.globalAlpha=a; C.fillStyle='#0a0510'; C.strokeStyle='#0a0510'; C.lineWidth=g; C.lineJoin='round'; for(const d of L){ C.fill(P2(d)); if(g)C.stroke(P2(d)) } } C.restore() };
// ── COSAS EN LA MANO ──
const martillo=(D,a)=>D.g(`rotate(${n1(a)})`,()=>{ D.v('M-14 -4.5H60V4.5H-14z','#b07a48',4,3,2); D.v('M52 -13H74V15L70 24H56L52 15z','#8d93a0',4.4,3,3); D.l('M54 14h18',2.4) });
const clavo=(D,x,y,a,s=1)=>D.g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})`,()=>{ D.p('M-1.8 0H1.8L.6 22L0 25L-.6 22z','#c9ced8',1.8); D.p('M-5 -3H5V.6H-5z','#e4e8ee',1.8) });
const golpe=T=>{ const p=(T/.78)%1; return p<.62?1-sv2(p/.62):p<.78?((p-.62)/.16)**2:1 };
const lataD=(D,s=1)=>D.g(`scale(${s})`,()=>{ D.v('M-21 -52V8Q0 16 21 8V-52z','#e8a23a',4.4,5,3); D.p('M-21 -40Q0 -33 21 -40V-6Q0 2 -21 -6z','#f6ecd0',2.6); D.t(0,-17,12.5,'DURAZNOS','#b8413a',0,'text-anchor="middle" textLength="37"'); D.v(el(0,-52,21,6),'#d5dde2',3.6,0,0); D.f(el(0,-51.4,17,4),'#e8973a') });
const durazno=(D,x,y,s,g=0,mor=0)=>D.g(`translate(${n1(x)} ${n1(y)}) rotate(${g}) scale(${s})`,()=>{ D.v('M-17 -4Q-18 -17 0 -17Q18 -17 17 -4Q16 11 0 12Q-16 11 -17 -4z','#f0a040',4,5,4); D.brillo('M-10 -9Q-4 -14 4 -13','#fff0c0',.8,3); D.k(3,1,5,4,'#c86a2c'); if(mor)D.f('M8 -20Q22 -14 20 2Q14 -2 13 -7Q7 -8 8 -20z','#7a2f2a') });
const peine=(D,g=0)=>D.g(`rotate(${n1(g)})`,()=>{ D.v('M-8 -5H40V4H-8z','#e8c85a',3.2,2,2); let d=''; for(let i=0;i<11;i++)d+=`M${-4+i*4} 4v11`; D.l(d,2.2,'#a8842c') });
const cajaV=(D,g=0)=>D.g(`rotate(${n1(g)})`,()=>{ D.v('M-34 -20H34V20H-34z','#5a2f22',4.4,5,4); D.p('M-28 -14H28V14H-28z','#d8b45a',2.4); D.t(0,6,17,'CHOCOLATE','#5a1c22',0,'text-anchor="middle" textLength="50"'); D.v('M34 -20L52 -30V8L34 20z','#3a1c14',4,3,3) });
// los carrillos llenos o hinchados, encima de la cara de frente (k 0–1): b separación, y la boca
const carrillos=(D,q,k,o={})=>{ if(k<.03)return; const P=PERFIL[q],cy=P.cuello[1]-98+(o.dy??-15); for(const m of[-1,1]){ const x=m*(o.x??25),r=(o.r??13)*(.55+.45*k); D.v(el(x,cy,r*1.02,r*.92),P.piel,0,3*m,3); D.l(`M${n1(x+m*r*.2)} ${n1(cy-r*.92)}Q${n1(x+m*r*1.25)} ${n1(cy-r*.5)} ${n1(x+m*r*.95)} ${n1(cy+r*.5)}Q${n1(x+m*r*.5)} ${n1(cy+r*1.05)} ${n1(x-m*r*.3)} ${n1(cy+r*.8)}`,4.4); D.brillo(el(x,cy,r*.55,r*.42),'#d2543f',.3*k) } };
const clavosBoca=(D,q,n=4)=>{ const cy=PERFIL[q].cuello[1]-98-5; for(let i=0;i<n;i++){ const a=[-62,58,-18,20][i]; D.g(`translate(${[-7,7,-3,3][i]} ${cy}) rotate(${-a})`,()=>{ D.l('M0 0V20',4.6); D.l('M0 0V20',2.2,'#dfe4ea'); D.p(el(0,21,4.2,2),'#f2f5f8',1.8) }) } };
const P={sube:{}, op:{}}, R={}; // PELI y VERDAD

// ═══ LA PRIMERA ═══ día 2, luz verde. Los papeles son los mismos en la película y en la verdad; m −1 los mira desde el otro lado
const teoB=(D,x,y,s,m,T,o={})=>{ const te=Math.sin(T*7)*1.6; butaca5(D,x+m*(96+te*.3)*s,y-(58+te)*s,s*.98,{v:'espalda',arr:1,num:45,g:m*(-3+te)}); fig(D,'teo',x,y,s,{...POSE.sujeta(),mira:m,gafasT:1,lid:.1,ceja:-10,boca:'tiembla',m1:[80,-214+te],m2:[122,-222+te],mano1:'plana',mano2:'plana',...o}) };
const brunoM=(D,x,y,s,m,T,o={})=>{ const k=golpe(T); fig(D,'bruno',x,y,s,{...POSE.martillea(k),mira:m,recto1:1,obj1:D=>martillo(D,li(-128,-46,k)),lid:.3,ceja:12,boca:'seria',m2:[74,-116],mano2:'puno',...o}); if(k>.96&&!window.NEGRO){ const X=x+m*112*s,Y=y-148*s; D.l(`M${n1(X)} ${n1(Y-24*s)}v${n1(-14*s)}M${n1(X-m*14*s)} ${n1(Y-20*s)}l${n1(-m*9*s)} ${n1(-11*s)}`,4,'#ffe9b0') } };
const daniB=(D,x,y,s,m,u,T,o={})=>{ const lle=me(u,.0,.55),po=me(u,.58,.86),X=x-m*(1-lle)*720*s/1.8,and=lle<1&&lle>0,p=and?POSE.andar(T*7.5,.7):{cad:[0,-97],p1:[-16,0,0],p2:[28,0,0]},cx=li(76,o.tx??112,po),cy=li(-150,o.ty??-190,po)-Math.sin(po*3.14)*16; const {tx,ty,fija,...r}=o;
  fig(D,'dani',X,y,s,{...p,tor:li(-9,6,po),cab:-2,mira:m,venda:1,codo:1,m1:[cx-44,cy+34],m2:[cx+20,cy+52],mano1:'puno',mano2:'puno',antes1:fija?undefined:D=>D.g(`translate(${n1(cx)} ${n1(cy+92)}) rotate(${n1(li(-7,0,po)+(and?Math.sin(T*7.5)*2:0))})`,()=>butaca5(D,0,0,.98,{v:'frente',arr:1,num:m>0?112:null})),lid:.2,...r}) };
const martaC=(D,x,y,s,u,o={})=>{ const cae=tr(u,.34,.62),b=me(u,.12,.3)*(1-me(u,.62,.8)); gen(D,'marta',x,y,s,{br:[aBr('marta',x,y,s,x-34*s,y-118*s,0,30),b>.02?aBr('marta',x,y,s,x+li(52,20,b)*s,y+li(-120,-196,b)*s,1,34):aBr('marta',x,y,s,x+52*s,y-120*s,1,24)],mano1:'puno',mano2:'puno',lid:.12,mx:cae>0?.3:-.4,my:cae>0?.9*Math.min(1,cae*2):.1,ceja:cae>0&&cae<1?-12:-3,boca:'seria',gira:cae>0?li(0,7,me(u,.34,.6)):0,obj1:D=>D.g('translate(6 4)',()=>{ for(let i=0;i<4;i++)clavo(D,i*4-6,-4+i%2*4,40+i*20,.9) }),encima:D=>clavosBoca(D,'marta',cae>0?3:4),...o});
  if(cae>0){ const h=PERFIL.marta.esc??1, y0=y-(98+PERFIL.marta.cuello[1]*-1)*s*h+20*s, yy=li(y0,y-4,cae*cae), bo=tr(u,.62,.7); clavo(D,x+(14+22*cae+bo*16)*s,cae<1?yy:y-6-Math.sin(bo*3.14)*26*s,cae*560+bo*80,s*1.15) } };
const T2={hora:'verde'};
// el verde de la sala de esa primera noche, para que la película no salga sepia
const verdea=()=>{ if(window.NEGRO)return; C.save(); C.globalCompositeOperation='multiply'; C.fillStyle='#a9e6bd'; C.fillRect(V[0]-60,V[1]-60,V[2]+120,V[3]+120); C.globalCompositeOperation='screen'; C.fillStyle='rgba(20,66,42,.34)'; C.fillRect(V[0]-60,V[1]-60,V[2]+120,V[3]+120); C.restore() };
const puP=(c,u,T,o={})=>cam5(c,()=>sala5({cam:'puertas',...T2,E:{barric:o.n??6,hora5:o.h??[4,20]},velas:o.velas??[[900,600,1,1.05]],gente:o.gente,post:o.post}));
P.primera=(u,o={})=>{ corta(u,o,[
  [6,(k,d)=>{ const T=k*d,c=va([330,268,1270],[350,276,1240],k); puP(c,k,T,{gente:D=>{ martaC(D,452,1052,1.8,c01(k*1.15-.1)); teoB(D,602,992,1.72,1,T); brunoM(D,846,1016,1.74,1,T) },post:()=>borde(c,['M1760 -200H2200V1300H1830Q1800 700 1760 -200z'])}) }],
  [4,(k,d)=>{ const T=k*d+.3,c=va([640,470,640],[660,486,610],k); puP(c,k,T,{velas:[[960,640,1,1]],gente:D=>brunoM(D,846,1016,1.74,1,T)}) }],
  [4,(k,d)=>{ const T=k*d,c=va([190,420,1120],[206,432,1090],k); puP(c,k,T,{velas:[[600,700,1,1]],gente:D=>{ teoB(D,690,992,1.72,1,T); martaC(D,470,1010,1.72,k) },post:()=>borde(c,['M-200 -200H150Q120 500 190 1300H-200z'])}) }],
  [7,(k,d)=>{ const T=k*d,c=va([640,300,1180],[650,310,1150],k),n=k>.86?7:6; puP(c,k,T,{n,velas:[[1000,600,1,1.1]],gente:D=>{ brunoM(D,846,1016,1.74,1,T+.2); daniB(D,1330,1010,1.74,-1,k,T,{tx:115,ty:-196,fija:k>.86}) }}) }]]); verdea() };
P.primera.dur=21; P.sube.primera=[.5,.2];
// al día siguiente: 0 el general, derecho, con los seis; 1–3 desde las puertas, viéndoles la cara
const salaV=(c,gente,o={})=>cam5(c,()=>sala5({cam:'pantalla',...T2,E:{filas:1},quien:[],peli:0,velas:o.velas??[[900,620,1,1.2]],gente:D=>{ const [x,y,w]=SALA5.pantalla; D.brillo(RC(x,y,x+w,y+630),'#07150f',.62); gente(D) },post:o.post}));
R.primera=(u,o={})=>corta(u,o,[
  [6,(k,d)=>{ const T=k*d,c=[150,176,1610]; puP(c,k,T,{velas:[[940,640,1,1.45]],gente:D=>{ gen(D,'hugo',1310,1000,1.7,{br:[aBr('hugo',1310,1000,1.7,1262,806,0,26),aBr('hugo',1310,1000,1.7,1358,806,1,26)],mano1:'puno',mano2:'puno',sonrie:1,mx:-.6,encima:D=>D.g('translate(0 -112)',()=>{ D.v('M-40 -22H40V22H-40z','#c8432f',4.6,6,5); D.l('M-14 -22V-34H14V-22',5); D.k(0,0,5,5,DOR) })}); teoB(D,602,992,1.72,1,T); brunoM(D,846,1016,1.74,1,T); gen(D,'noa',1500,1030,1.78,{mira:-1,mx:.4,lid:.2,boca:'seria',br:[aBr('noa',1500,1030,1.78,1470,840,0,30),aBr('noa',1500,1030,1.78,1530,848,1,30)]}); martaC(D,420,1052,1.8,c01(k*1.15-.1)) }}) }],
  [4,(k,d)=>{ const T=k*d+.3,c=[860,480,760]; salaV(c,D=>{ butaca5(D,1040,1040,2.3,{v:'espalda',arr:1,num:44}); brunoM(D,1330,1060,2.3,-1,T) },{velas:[[1200,760,1,1.1]]}) }],
  [4,(k,d)=>{ const T=k*d,c=[560,300,1330]; salaV(c,D=>{ teoB(D,1390,1020,2.1,-1,T); martaC(D,1000,1050,2.2,k) },{velas:[[1080,640,1,1.2]]}) }],
  [7,(k,d)=>{ const T=k*d,c=[300,250,1300]; salaV(c,D=>{ butaca5(D,1220,1060,2,{v:'espalda',arr:1,num:44}); butaca5(D,1470,1062,2,{v:'frente',arr:1,num:38}); if(k>.86)butaca5(D,1190,1060-196*1.05,2,{v:'espalda',arr:1,num:112}); daniB(D,960,1050,2.1,1,k,T,{tx:115,ty:-196,fija:k>.86}) },{velas:[[1000,600,1,1.25]]}) }]]);

// ═══ LA TABLA ═══ la puerta lateral. Cierra cuando ya se ve lo negro
const tablaU=u=>({tabla:u<.28?li(0,.3,me(u,.06,.28)):u<.56?li(.3,.69,me(u,.32,.56)):li(.7,1,tr(u,.56,.72)),abre:me(u,.7,.94)});
const MARCO=[135,78,690]; // termina en x 796: el altavoz, contra la puerta, empieza en 800
P.tabla=(u,o={})=>{ const q=tablaU(c01(o.u??u)); cam5(va(MARCO,[143,82,674],c01(u)),()=>lateral5({...q,hora:'vela',reloj:[6,0],velaS:0,velas:[[620,420,1,1.1]]})) };
P.tabla.dur=9; P.sube.tabla=[.3,.12];
R.tabla=(u,o={})=>{ const k=c01(o.u??u),q=tablaU(k),c=o.marco?[60,20,1500]:[250,40,1480],ch=k>.9&&k<.97; cam5(c,()=>lateral5({...q,altavoz:1,hora:'vela',reloj:[6,0],vibra:k>.88?.5+.5*(1-tr(k,.9,1)):0,velas:[[1300,760,1,1.5],[640,520,.8,1]],velaS:0,post:D=>{ if(ch)D.l('M812 420l26 -18M818 560h34M812 700l26 18',5,'#ffe9b0'); if(o.marco)D.g(`rotate(-2.2 ${MARCO[0]+345} ${MARCO[1]+194})`,()=>{ const w=MARCO[2]/1.09,h=w*.5625,x=MARCO[0]+(MARCO[2]-w)/2,y=MARCO[1]+(MARCO[2]*.5625-h)/2; D.l(RC(x,y,x+w,y+h),12,'#15101a'); D.l(RC(x,y,x+w,y+h),6,'#f3eee1') }) }})) };

// ═══ «QUIÉN SE HA COMIDO LA ÚLTIMA» ═══ Marta, muy digna, con la caja vacía
const ultima=(D,x,y,s,u,m=1,o={})=>{ const sac=me(u,.04,.2)*(1-me(u,.34,.44)),hab=u>.4&&u<.86,g=sac>.4?Math.sin(u*70)*7:0,ja=me(u,.86,.97); const X1=x-li(30,8,sac)*s,Y1=y-li(128,172,sac)*s; gen(D,'marta',x,y,s,{mira:1,br:[aBr('marta',x,y,s,X1-18*s,Y1,0,30),aBr('marta',x,y,s,li(x+30*s,x+60*s,ja),li(Y1+4*s,y-108*s,ja),1,li(30,44,ja))],mano1:'puno',mano2:'puno',habla:hab?1:0,mx:hab?Math.sin(u*22)*.8:0,my:sac>.3?.7:0,ceja:hab?-6:6,lid:.16,boca:hab?undefined:'seria',gira:hab?Math.sin(u*22)*6:sac*5,encima:D=>{ const h=PERFIL.marta.esc??1; D.g(`translate(${n1((X1-x)/s/h+4)} ${n1((Y1-y)/s/h-4)})`,()=>cajaV(D,li(0,152,sac)+g)) },...o}); if(sac>.6){ const f=(u*9)%1; D.k(x+16*s,Y1+(30+f*120)*s,2.6*s,2*s,'#5a2f22') } };
P.ultima=(u,o={})=>{ const k=c01(o.u??u),c=va([480,330,1000],[496,342,966],k); cam5(c,()=>sala5({cam:'pasillo',hora:'vela',E:{barric:12,filas:1,altavoz:1,letras:1},velas:[[900,640,1,1.3]],gente:D=>ultima(D,960,1130,2.5,k),post:()=>borde(c,['M-200 860Q160 760 420 830Q520 860 520 1300H-200z'])})) };
P.ultima.dur=6; P.sube.ultima=[.26,.12];
R.ultima=(u,o={})=>{ const k=c01(o.u??u); cam5([300,330,1330],()=>sala5({cam:'pantalla',hora:'vela',E:{barric:12,filas:1,altavoz:1},quien:[],peli:0,velas:[[960,660,1,1.6]],gente:D=>{ fig(D,'bruno',1390,1070,2.2,{mira:-1,...(k<.5?{}:{cab:-14}),m1:[34,-196],m2:[10,-120],mano1:'puno',lid:.1,mx:k>.45?-.9:.4,boca:'seria',...(k>.45?{susto:.5}:{habla:1})}); fig(D,'teo',560,1060,2.15,{lid:.3,cuaderno:1,m1:null,m2:null}); ultima(D,980,1080,2.2,k) }})) };

// ═══ EL DURAZNO ═══ Bruno, de cerca: saca medio, se lo come y se ríe con la boca llena
const brunoD=(D,x,y,s,u,o={})=>{ const sube=me(u,.12,.34),baj=me(u,.46,.58),ap=sube*(1-baj),lleno=me(u,.36,.46),ri=u>.54, me_=!ri&&u>.38; const lx=x-54*s,ly=y-92*s, X2=x+li(-40,16,ap)*s, Y2=y+li(-128,-170,ap)*s; const {r,...e}=o;
  gen(D,'bruno',x,y,s,{sentado:'suelo',br:[aBr('bruno',x,y,s,lx,ly,0,34),u<.6?aBr('bruno',x,y,s,X2,Y2,1,li(40,34,ap)):aBr('bruno',x,y,s,x+li(16,74,me(u,.6,.72))*s,y-li(150,84,me(u,.6,.72))*s,1,30)],mano1:'puno',mano2:u<.6?'puno':'plana',recto1:1,recto2:1,obj1:D=>D.g('translate(32 22) rotate(-3)',()=>lataD(D,1.1)),obj2:u<.42&&u>.05?D=>durazno(D,2,-10,1,10,u>.36?1:0):undefined,animo:ri?'risa':'normal',lid:ri?undefined:.2,boca:ri?undefined:ap>.75&&u<.42?'o':'seria',my:u<.2?.8:0,gira:ri?Math.sin(u*50)*4-3:me_?Math.sin(u*60)*2:0,encima:D=>{ carrillos(D,'bruno',lleno*(ri?1:.85+.15*Math.sin(u*70)),{x:25,r:12,dy:-18}); if(lleno>.5){ const yy=PERFIL.bruno.cuello[1]-98; D.l(`M9 ${yy-6}q5 8 3 17`,7); D.l(`M9 ${yy-6}q5 8 3 17`,3.6,'#f0a23c') } },...e}) };
P.durazno=(u,o={})=>{ const k=c01(o.u??u),c=va([540,462,980],[558,474,944],k); cam5(c,()=>tienda5({cam:'ancho',quien:[],velas:[[1100,860,1,1.5],[760,900,.6,1]],gente:D=>brunoD(D,1010,1000,2.1,k),post:()=>borde(c,['M-200 -200H210Q120 500 250 1300H-200z'])})) };
P.durazno.dur=7; P.sube.durazno=[.35,.12];
R.durazno=(u,o={})=>{ const k=c01(o.u??u),pic=(i,l)=>c01(Math.sin((k*3.1+i*.37)*6.283)*.8+.5)*l; cam5([230,330,1330],()=>tienda5({cam:'ancho',quien:[],velas:[[920,1000,1,2]],gente:D=>{ const s=2.1; gen(D,'hugo',1430,985,2,{sentado:'suelo',gira:-3,sonrie:1,mx:-.6}); brunoD(D,860,1010,s,k); gen(D,'noa',600,1000,2,{sentado:'suelo',gira:4,animo:k>.5?'risa':'sonrie',br:[aBr('noa',600,1000,2,520,900,0,26),aBr('noa',600,1000,2,li(786,600,pic(0,1)),li(742,676,pic(0,1)),1,30)],mano2:'puno',recto2:1,obj2:D=>durazno(D,2,-6,.75,20)}); gen(D,'marta',1160,1000,2,{sentado:'suelo',gira:-4,animo:k>.56?'risa':'sonrie',br:[aBr('marta',1160,1000,2,li(1040,1140,pic(1.3,1)),li(850,700,pic(1.3,1)),0,30),aBr('marta',1160,1000,2,1220,900,1,26)],mano1:'puno',recto1:1,obj1:D=>durazno(D,-2,-6,.75,-20)}) }})) };

// ═══ TEO, DESCALZO ═══ y el pasillo que se queda vacío (el último tercio, sin nadie)
const teoAnda=(D,x,y,s,T,o={})=>fig(D,'teo',x,y,s,{...POSE.andar(T*3.6,.62),cad:[0,-97],tor:1,cab:-2,descalzo:1,sonambulo:1,vela:1,m2:[-4,-122],...o});
const luzLat=(c,x,y,fn,o={})=>cam5(c,()=>lateral5({altavozNo:1,reloj:0,velaS:0,hora:'vela',velas:[[x,y,1,1.15]],gente:fn,...o}));
P.teo=(u,o={})=>corta(u,o,[[4,(k,d)=>{ const c=[770,270,1200],x=li(910,1560,k),q=llama5('fig','teo',0,0,2,{...POSE.andar(0,.62),cad:[0,-97],tor:1,descalzo:1,sonambulo:1,vela:1}); luzLat(c,x+q[0],985+q[1],D=>teoAnda(D,x,985,2,k*d),{post:()=>borde(c,['M-200 -200H120Q90 600 70 1300H-200z'])}) }],
  [10,k=>{ const c=va([200,30,1540],[270,58,1410],k); cam5(c,()=>emergencia5({teo:k,post:()=>borde(c,['M-200 -200H140Q110 600 90 1300H-200z'])})) }],[5,k=>{ const c=va([270,58,1410],[274,60,1402],k); cam5(c,()=>emergencia5({teo:1,post:()=>borde(c,['M-200 -200H140Q110 600 90 1300H-200z'])})) }]]);
P.teo.dur=19; P.sube.teo=[.5,.2];
// la verdad: los pies, que nadie oyó, y luego lo que tú te encuentras
R.teo=(u,o={})=>corta(u,o,[[4,(k,d)=>{ const c=[1010,560,900],x=li(1230,1610,k); luzLat(c,x+150,820,D=>{ D.brillo(el(x+30,1052,190,20),NEG,.5); teoAnda(D,x,1046,3.5,k*d) }) }],[6,k=>{ const c=va([330,120,1260],[430,318,1060],sv2(k)); cam5(c,()=>emergencia5({clavada:1,brillan:o.brillan,cuaderno:1,velas:[[1010,740,1,1.25]]})) }]]);

// ═══ LAS QUE TEO VA A HACER ═══ no son los ojos de nadie: sin respirar y sin torcer (PELI.op las pone derechas)
const mar=(D,y0,o={})=>{ C.fillStyle=grad(0,y0,0,1200,[[0,'#24455a'],[1,'#0f2233']]); C.fillRect(-300,y0,2600,1100); for(let j=0;j<7;j++){ const y=y0+14+j*j*12+j*18,a=5+j*4,p=90+j*26,v=tt*(18+j*12)*(j%2?1:-1); let d=''; for(let x=-300-((v%p)+p)%p;x<2200;x+=p)d+=`M${n1(x)} ${n1(y)}q${p/4} ${-a} ${p/2} 0t${p/2} 0`; D.l(d,3+j*.8,j%2?'#5f8ea0':'#15101a') } };
P.farero=(u,o={})=>{ const k=c01(o.u??u),D=D0(),on=me(k,.24,.34),g=(k-.34)*2.1*6.283,cx=Math.cos(g),bar=me(k,.5,.62); C.fillStyle=grad(-100,-100,0,820,[[0,'#101a30'],[1,'#3c5570']]); C.fillRect(-300,-300,2600,1700);
  const r=rnd(77); for(let i=0;i<46;i++){ const x=r()*2100-100,y=r()*600-60; D.k(x,y,2.4+r()*2,2.4,'#d8e2ec') } D.k(1560,170,64,64,'#e8e2c8'); D.k(1586,152,54,54,'#1a2740');
  const [X,Y]=[610,250]; if(on>0&&!window.NEGRO){ C.save(); C.globalCompositeOperation='screen'; const L=1500*Math.max(.12,Math.abs(cx)),m=cx<0?-1:1,w=60+170*Math.abs(cx); const G=C.createRadialGradient(X,Y,10,X,Y,L); G.addColorStop(0,`rgba(255,236,170,${.95*on})`); G.addColorStop(1,'rgba(255,230,150,0)'); C.fillStyle=G; C.beginPath(); C.moveTo(X,Y-16); C.lineTo(X+m*L,Y-w); C.lineTo(X+m*L,Y+w*1.3); C.lineTo(X,Y+16); C.fill(); C.restore(); halo(X,Y,260,'255,230,150',.7*on) }
  mar(D,720); // el barco, que contesta
  { const bx=1450+Math.sin(tt*.7)*10,by=812+Math.sin(tt*1.6)*8; D.g(`translate(${n1(bx)} ${n1(by)}) rotate(${n1(Math.sin(tt*1.3)*3)})`,()=>{ D.v('M-130 -20H140L104 44H-100z','#a5563c',7,8,8); D.v('M-70 -76H10V-20H-70z','#efe4c9',6,5,5); D.p('M-54 -62H-28V-38H-54zM-16 -62H-4V-38H-16z',bar?'#ffd36a':'#2a3a4a',3.4); D.l('M60 -20V-150M60 -146L118 -24M60 -146L10 -74',5); D.k(60,-154,10,10,bar&&Math.sin(k*90)>0?'#ffe27a':'#5a4030') }); if(bar&&Math.sin(k*90)>0)halo(bx+58,by-154,120,'255,220,130',.8) }
  D.v('M250 1300L330 900Q380 800 470 812L560 760L700 770Q820 800 880 900L980 1300z','#2f3444',8,16,12); D.l('M430 900l70 60M720 860l50 90M560 960l90 30',4,'#171a26');
  D.v('M530 800L556 340H664L690 800z','#efe6d2',8,18,8); D.clip('M530 800L556 340H664L690 800z',()=>{ for(const y of[420,600])D.v(`M500 ${y}H720V${y+90}H500z`,'#b8413a',5,16,0) }); D.l('M530 800L556 340H664L690 800z',8); D.v('M588 720h44v80h-44z','#3a2a34',5,4,4); D.v('M594 540h30v40h-30z','#ffd36a',5,3,3);
  D.v('M520 326H700V344H520z','#2f3a46',6,4,4); D.p(RC(566,190,654,326),on?'#ffeeb0':'#2a3a4a',6); D.v('M548 192Q610 110 672 192z','#b8413a',6,8,6); D.l('M610 132V106M580 192V326M640 192V326',4.4); D.k(610,250,24*(1+.1*on),30,on?'#fffbe6':'#7a8290');
  fig(D,'vec7',li(716,684,me(k,0,.18)),330,.36,{...(k<.18?POSE.andar(tt*8,.7):{cad:[0,-97]}),mira:k>.5?1:-1,m1:k<.2?[20,-150]:k<.5?[62,-206]:[70,-250+Math.sin(tt*9)*18],m2:[26,-130]}); D.l('M500 326V292H720V326M560 326V292M660 326V292',4,'#15101a') };
P.farero.dur=6; P.sube.farero=[.4,.12];
P.ascensor=(u,o={})=>{ const k=c01(o.u??u); cam5([-70,-120,2060],()=>{ const D=D0(); C.fillStyle=grad(0,0,0,900,[[0,'#5a6a58'],[1,'#8a9a7c']]); C.fillRect(-300,-300,2600,1300); D.f('M-300 640H2200V900H-300z','#3f5a50'); D.l('M-300 640H2200',7); D.l('M-300 656H2200',4,DOR); for(let x=-280;x<2200;x+=96)D.l(`M${x} 664V880`,3,'#2c4038'); D.v('M-300 900H2200V1400H-300z','#b9a98c',6,0,0); for(let i=-12;i<26;i++)D.l(`M${960+(i*150-1050)*.62} 900L${960+(i*150-1050)*1.5} 1300`,3.4,'#7d6f58'); D.l('M-300 980H2200M-300 1100H2200',3.4,'#7d6f58');
  D.v('M690 210H1230V900H690z','#c9b37a',8,14,10); D.v('M740 270H1180V900H740z','#8d97a0',7,0,0); D.l('M960 270V900',7); D.l('M770 310H930V860H770zM990 310H1150V860H990z',4,'#5c666f'); D.brillo('M790 330L900 330L800 840H780z','#ffffff',.18);
  // la aguja: baja, baja, se para en el 1½… y vuelve a subir
  const f=k<.52?li(6,1.35,sv2(k/.52)):k<.62?1.35:li(1.35,5.2,sv2((k-.62)/.38)), P0=[960,196],a=n=>li(-176,-4,(n-1)/6)*G2; D.v('M784 200A176 176 0 0 1 1136 200z','#efe4c9',7,8,6); for(let n=1;n<=7;n++)D.t(960+Math.cos(a(n))*142,206+Math.sin(a(n))*142,46,''+n,TI,0,'text-anchor="middle"'); D.l(`M960 196L${n1(960+Math.cos(a(f))*112)} ${n1(196+Math.sin(a(f))*112)}`,9,'#b8413a'); D.k(960,196,13,13,'#b8413a'); D.v(rr(1262,520,64,110,10),'#c9b37a',5,5,5); D.k(1294,576,17,17,k%.12<.06&&k<.6?'#ffd36a':'#7a3a2a'); D.v('M300 900l14 -130h90l14 130z','#a5563c',6,8,6); for(const [q,h] of[[-40,150],[-10,210],[26,190],[56,130]])D.v(`M360 772Q${360+q} ${772-h*.6} ${360+q*2.2} ${772-h}Q${372+q} ${772-h*.5} 372 772z`,'#4f8a5a',5,4,4);
  const no=me(k,.66,.8),s=2.05; fig(D,'noa',1470,1010,s,{mira:-1,m1:k<.6?aMano('noa',1470,1010,s,1306+Math.abs(Math.sin(k*56))*16,580,-1):[18,-118],mano1:k<.6?'senala':'puno',cab:no?li(-10,16,no):-8,lid:.2+.3*no,ceja:-8*no,boca:no?'triste':'seria'}); fig(D,'bruno',520,1030,s,{pizzas:1,m1:null,m2:null,cab:no?li(-12,18,no):-12,casco:1,boca:no?'triste':'seria',ceja:-10*no}); luz([[0,'#fff6de'],[.5,'#cdbfa8'],[1,'#6a6474']],960,480,1250) }) };
P.ascensor.dur=6; P.sube.ascensor=[.3,.06];
P.abuela=(u,o={})=>{ const k=c01(o.u??u); cam5([150,60,1660],()=>{ const D=D0(); C.fillStyle=grad(0,0,0,900,[[0,'#d8b988'],[1,'#b98f68']]); C.fillRect(-300,-300,2600,1300); for(let x=-280;x<2200;x+=120)for(let y=-60;y<620;y+=120)D.k(x+(y/120%2?60:0),y,6,6,'#a87a58'); D.f('M-300 640H2200V960H-300z','#7fa39a'); for(let x=-300;x<2200;x+=80)D.l(`M${x} 640V960`,3,'#5f8078'); D.l('M-300 640H2200',7); D.l('M-300 720H2200M-300 800H2200',3,'#5f8078'); D.v('M-300 940H2200V1400H-300z','#9a6a48',6,0,0);
  D.v('M1180 130H1640V560H1180z','#f3ead6',8,12,10); D.p('M1210 160H1610V530H1210z','#ffd89a',5); D.k(1480,330,56,56,'#ffb24a'); D.f('M1210 440Q1320 390 1420 430T1610 410V530H1210z','#7a9a6a'); D.l('M1410 160V530M1210 345H1610',6,'#f3ead6'); for(const m of[-1,1])D.v(`M${1410+m*200} 120Q${1410+m*120} 300 ${1410+m*216} 540H${1410+m*280}V120z`,'#c8564a',5,6*m,6); D.g('translate(300 330)',()=>{ D.v('M-130 -130H130V130H-130z','#6b4632',6,8,8); D.p('M-108 -108H108V108H-108z','#efe4c9',4); D.f('M-108 60L-40 -30L10 34L50 -10L108 70V108H-108z','#7a9a8a'); D.k(52,-60,18,18,'#e0a04a'); D.l('M-108 60L-40 -30L10 34L50 -10L108 70',4) });
  // reparte la sopa: cucharón a la olla, al plato, y le pone la mano en la cabeza
  const c1=me(k,.04,.2),c2=me(k,.26,.44),c3=me(k,.5,.6),mim=me(k,.62,.74), s=2.35, X=1110,Y=1130, hx=li(li(1010,985,c1),li(880,960,c3),c2), hy=li(li(650,716,c1),li(730,690,c3),c2)-Math.sin(c2*3.14)*(c2<1?90:0);
  gen(D,'senora',X,Y,s,{tinte:0,animo:'ternura',habla:k>.1&&k<.9&&k%.3<.2?1:0,mx:-.5,gira:-4,br:[aBr('senora',X,Y,s,mim?li(hx,792,mim):hx,mim?li(hy,566,mim)+Math.abs(Math.sin(k*40))*8*mim:hy,0,20),aBr('senora',X,Y,s,1290,850,1,30)],mano1:mim?'plana':'puno',mano2:'puno',recto1:1,obj1:mim?undefined:D=>D.g(`rotate(${n1(li(6,38,c2*(1-c3)))})`,()=>{ D.v('M-4 -10H4V56H-4z','#9aa4ae',3.6,2,2); D.v('M-17 52H17Q16 74 0 74Q-16 74 -17 52z','#9aa4ae',3.6,3,3); if(c1>.6&&c2<.95)D.f('M-14 52H14V57H-14z','#e07a34') }) });
  gen(D,'vec9',740,1120,2.6,{ojos:c2>.9?'rie':undefined,boca:c2>.9?'risa':'o',mx:.6,my:-.3,gira:mim?Math.sin(k*40)*4:5});
  D.v('M-300 890H2200V1400H-300z','#c8564a',8,0,0); { let d=''; for(let x=-300;x<2200;x+=110)d+=`M${x} 890L${960+(x-960)*1.3} 1300`; D.brillo(d,'#f3ead6',.5,20); D.brillo('M-300 930H2200M-300 1010H2200','#f3ead6',.5,18) } D.l('M-300 890H2200',8);
  D.g('translate(130 70)',()=>{ D.v('M760 760H960V880Q950 930 860 930Q770 930 760 880z','#5b8fae',7,12,9); D.v(el(860,760,102,24),'#3f6c88',6,2,2); D.f(el(860,762,86,16),'#e07a34') }); for(const q of[-1,0,1]){ const v=(tt*.4+q*.33+1)%1; D.brillo(`M${990+q*40} ${n1(810-120*v)}q18 -24 0 -50t4 -46`,'#fff6e6',.6*Math.sin(v*3.14),9) } D.v(el(740,950,120,30),'#f6f1e4',6,5,6); D.f(el(740,946,86,17),c2>.8?'#e07a34':'#e2d8c4'); luz([[0,'#fff6de'],[.5,'#d8bfa0'],[1,'#7a6070']],900,560,1300) }) };
P.abuela.dur=7; P.sube.abuela=[.25,.04]; for(const n of['farero','ascensor','abuela'])P.op[n]=()=>({gira:0,quieta:1});

// ═══ NOA PEINA A MARTA ═══ a la luz de una vela, vista desde el pasillo de la fila doce
const peina=(D,x,y,s,m,u,o={})=>{ const T=u*3.1+.2,p=T%1,ba=p<.62?sv2(p/.62):1-sv2((p-.62)/.38),lev=p<.62?0:Math.sin((p-.62)/.38*3.14)*18, nx=x-m*88*s; cojin5(D,x,y+2,s,{num:52}); butaca5(D,nx,y-4,s*.98,{v:'perfil',mira:m,pliega:0,arr:1,som:1});
  fig(D,'marta',x,y,s,{...POSE.suelo(),tor:-4,cab:-3-ba*5,mira:m,lid:1,fijo:1,boca:'risa',m1:[56,-52],m2:[64,-50],mano1:'plana',...(o.marta??{})});
  const h=PERFIL.noa.esc, X=x+m*li(-37,-42,ba)*s-m*lev*s, Y=y-li(204,104,ba)*s; fig(D,'noa',nx,y-4,s,{...POSE.silla(66),mira:m,tor:9,cab:16,lid:.3,my:.7,mx:.3,boca:'risa',m2:aMano('noa',nx,y-4,s,x+m*2*s,y-112*s,m),mano2:'plana',m1:aMano('noa',nx,y-4,s,X,Y,m),mano1:'puno',recto1:1,obj1:D=>D.g('translate(4 -4)',()=>peine(D,14)),...(o.noa??{})}) };
P.peinado=(u,o={})=>{ const k=c01(o.u??u),[X,Y]=SALA5.suelo(-10,7.4),c=va([500,560,900],[516,570,868],k); cam5(c,()=>sala5({cam:'pantalla',hora:'vela',E:{filas:10,tienda:1,altavoz:1},quien:[],peli:0,velas:[[X+150,Y-90,1,.95]],gente:D=>{ peina(D,X-10,Y+40,1.5,1,k); velaC5(D,X+190,Y+46,1.1,{k:.2}) },post:()=>borde(c,['M-200 780Q80 700 330 760Q470 800 480 1300H-200z','M2120 800Q1900 730 1700 770Q1560 800 1550 1300H2120z'])})) };
P.peinado.dur=8; P.sube.peinado=[.45,.18];
R.peinado=(u,o={})=>{ const k=c01(o.u??u); cam5([470,330,1180],()=>sala5({cam:'pasillo',hora:'vela',E:{barric:12,filas:10,letras:1,altavoz:1,tienda:1},velas:[[830,760,1,1.6]],gente:D=>{ peina(D,1120,1010,2.05,-1,k); velaC5(D,760,1016,1.5,{k:.2}) }})) };

// ═══ DORMIDOS ═══ cada noche desde más cerca: la fila doce, la nueve, la cortina de la tienda. Las cuatro y diez
const desper=(D,x,y,r)=>{ D.v(RC(x-r*1.5,y+r*1.1,x+r*1.5,y+r*2.4),'#8a5a3a',4.6,5,5); for(const m of[-1,1]){ D.v(el(x+m*r*.72,y-r*.95,r*.42,r*.36),DOR,4,3,3); D.l(`M${x+m*r*.6} ${y+r*.8}l${m*r*.3} ${r*.34}`,6) } relojR5(D,x,y,r,4,10) };
const duermen=(D,x,y,s,n=3)=>{ tumba5(D,'noa',x-150*s,y-34*s,s*.9,{dormido:1,manta:'#4a5a7a'}); if(n>1)tumba5(D,'marta',x+170*s,y-26*s,s*.92,{dormido:1,manta:1}); if(n>2)tumba5(D,'bruno',x+10*s,y+26*s,s,{dormido:1,manta:'#5a6a4a'}) };
const filaE=(D,y,g,X,n)=>X.forEach((x,i)=>butaca5(D,x,y,g,{v:'espalda',num:n+i,arr:0,som:0}));
const espiaT=(c0,c1,k,s,y,filas)=>cam5(va(c0,c1,k),()=>tienda5({cam:'ancho',quien:[],velas:[[1010+230*s,y-70*s,1,1.45],[600,y-60*s,.7,1.1]],gente:D=>{ duermen(D,930,y,s); velaC5(D,1010+250*s,y+26*s,.85*s,{k:.4}); desper(D,1010+300*s,y-30*s,24*s); filas(D) },post:()=>luz([[0,'#ffffff'],[.62,'#e8dcd8'],[1,'#4a3a48']],960,600,1250)}));
P.cruces=(u,o={})=>corta(u,o,[
  [3.4,k=>espiaT([0,0,1920],[24,14,1870],k,1.12,830,D=>{ filaE(D,1050,1.3,[80,320,560,1400,1640,1880],143); filaE(D,1330,2.1,[60,430,1530,1900],159) })],
  [3.4,k=>espiaT([90,70,1700],[116,86,1650],k,1.42,880,D=>filaE(D,1290,2,[150,510,1480,1840],120))],
  [3.6,k=>{ const c=va([330,300,1290],[350,316,1250],k); cam5(c,()=>tienda5({cam:'ancho',quien:[],velas:[[1290,850,1,1.35]],gente:D=>{ duermen(D,930,960,1.72); velaC5(D,1420,1010,1.4,{k:.75}); desper(D,1500,890,38) },post:()=>borde(c,['M-200 -200H470Q330 300 360 700Q380 1000 330 1300H-200z'])})) }]]);
P.cruces.dur=10.4; P.sube.cruces=[.5,.2];
// la verdad: la misma hora, el mismo sitio, la cruz de tiza y quien está encima. No hay nadie más
R.cruces=(u,o={})=>corta(u,o,[0,1,2].map(i=>[3.4,k=>{ const [x,y,s]=SALA5.cruz(i),W=i===2?760:940,z=[2.05,2.05,0][i], ap=i===2?1-me(k,.86,.97):1, c=[x-W/2+[0,0,-20][i],y-W*[.42,.42,.36][i],W]; cam5(c,()=>sala5({cam:'pasillo',hora:'vela',E:{barric:12,filas:10,letras:1,altavoz:1,tienda:1,cruces:i+1},raya:0,neg:.95,velas:i===2?[[x-150,y-60,ap,1]]:[[x+40,y-170*s,1,1.05]],
    gente:D=>{ if(i===0)gen(D,'bruno',x,y+16,s*1.12,{vela:1,velaM:2,casco:1,lid:.05,mx:Math.sin(k*9)*.9,gira:Math.sin(k*9)*9,ceja:-8,boca:'tiembla',br:[aBr('bruno',x,y+16,s*1.12,x-70*s,y-206*s,0,30),undefined],mano1:'puno',recto1:1,obj1:D=>martillo(D,-82)}); if(i===1)gen(D,'hugo',x,y+16,s*1.12,{vela:1,sonrie:1,gira:k>.45?Math.sin((k-.45)*24)*8:0}); if(i===2)velaC5(D,x-150,y+14,1.9*s/1.2,{k:li(.62,.96,k),llama:ap,humo:ap<.1?1:0}) }})) }]));

const TE5=110; // el techo de la cabina
// ═══ MARTA, EN LA CABINA ═══ habla (.3–.52), empuja la trampilla con la cabeza (.56–.78) y sale (.82–1)
const martaT=(D,k,o={})=>{ const sube=me(k,.56,.76)*26+me(k,.8,1)*330; const hab=k>.3&&k<.52; return {y:732-sube,habla:hab?1:0,boca:hab?undefined:'seria',cab:0,...o} };
P.marta=(u,o={})=>{ const k=c01(o.u??u),c=va([20,-16,1720],[130,-8,1330],me(k,.1,.7)); cam5(c,()=>cabina5({cam:'ancho',hora:'vela',torre:1,trampa:li(.05,1,me(k,.58,.84)),marta:martaT(0,k),dani:0,reloj:[3,0],velaS:0,velas:[[700,610-me(k,.8,1)*330,1-.55*me(k,.86,1),1.1]],post:()=>{ const a=me(k,.78,.86); if(a>0&&!window.NEGRO){ C.save(); const g=C.createLinearGradient(0,14,0,TE5+6); g.addColorStop(0,`rgba(7,5,12,${a})`); g.addColorStop(.45,`rgba(7,5,12,${.8*a})`); g.addColorStop(1,'rgba(7,5,12,0)'); C.fillStyle=g; C.fillRect(498,-300,194,TE5+306); C.restore() } borde(c,['M2120 -200H1810Q1850 500 1790 1300H2120z']) }})) };
P.marta.dur=9; P.sube.marta=[.32,.14];
// lo que hay al subir: la torre, perfecta, y la trampilla cerrada
R.marta=(u,o={})=>{ const k=c01(o.u??u),c=va([70,20,1740],[90,20,1560],sv2(k)); cam5(c,()=>cabina5({cam:'ancho',hora:'vela',torre:1,trampa:0,marta:0,reloj:[3,2],dani:0,velas:[[li(1100,780,sv2(k)),620,1,1.7]]})) };
// la verdad de esa noche: el corro. Encendidas · se apagan (.3) · negro · la del medio prende (.62) y falta una
R.corro=(u,o={})=>{ const k=c01(o.u??u),ap=1-me(k,.28,.31),en=me(k,.6,.66); if(k<.6)corro5({que:'manos',llama:ap,humo:ap<.5?1:0,...o.corro}); else corro5({que:'manos',falta:1,llama:en,o:k>.74?{noa:{animo:'susto',mx:.8}}:{},...o.corro}) };
R.corro.dur=9;

// ═══ TÚ, DORMIDO ═══ cada noche un poco más cerca
P.dormido=(u,o={})=>corta(u,o,[[[180,260,1500],[196,274,1466]],[[230,420,1120],[244,432,1090]],[[300,600,700],[312,608,676]]].map((q,i)=>[3,k=>{ const c=va(q[0],q[1],k); cam5(c,()=>tienda5({cam:'cama',hugo:0,cruz:0,velas:[[1480,840,1,1.7],[560,720,.75,1.15]],dani:{dormido:1},post:()=>borde(c,i===0?['M-200 -200H260Q150 500 200 1300H-200z','M2120 -200H1840Q1890 500 1800 1300H2120z']:i===1?['M2120 -200H1890Q1920 500 1880 1300H2120z']:[])})) }]));
P.dormido.dur=9; P.sube.dormido=[.45,.15];
R.dormido=(u,o={})=>{ const k=c01(o.u??u); cam5(va([330,120,1300],[360,140,1240],k),()=>tienda5({cam:'almohada',que:'cruz',k:me(k,.05,.7),velas:[[1500,330,1,1.4],[900,440,.8,1.4]]})) };

// ═══ EL ESPEJO ═══ una vela, una manta, la tienda por dentro; tu cama; se para y se ladea; baja al cristal; y Hugo
const chico5=(D,x,y,s,g=0)=>D.g(`translate(${x} ${y}) rotate(${g}) scale(${s})`,()=>{ D.brillo(rr(-50,-30,110,74,8),NEG,.45); D.v(rr(-54,-37,108,74,7),'#8a5a3a',5,5,5); D.p(rr(-45,-28,90,56,4),'#4a3040',3.4); D.f('M-45 -28H45V-8Q0 6 -45 -8z','#8a3040'); D.brillo('M-40 22L-4 -28H12L-24 28z','#dfe8ff',.35) });
P.espejo=(u,o={})=>corta(u,o,[
  [3,k=>cam5(va([500,300,1120],[250,330,900],sv2(k)),()=>tienda5({cam:'ancho',quien:[],velas:[[960,900,1,1.6]],gasta:.4}))],
  [4,k=>cam5(va([240,250,1400],[330,560,560],sv2(k)),()=>tienda5({cam:'cama',dani:0,hugo:0,cruz:0,velas:[[1480,840,1,1.9],[560,720,.9,1.2]],gente:D=>{ D.v('M330 868Q330 800 420 796H560Q640 802 640 868Q480 890 330 868z',ROJ,6,8,8); D.l('M350 850Q480 868 622 850',3,ROM); chico5(D,488,776,1.15,-5) }})) ],
  [11,k=>{ const q=c01(k/.8),z=me(k,.8,1); cam5(va(va([0,0,1920],[190,30,1540],me(q,0,.3)),[560,215,800],z),()=>espejoC5({k:q,dientes:1,sonrie:1,sonrisa:me(q,.55,.8)})) }],
  [6,k=>{ const D=D0(); C.fillStyle=grad(0,-200,0,1280,[[0,'#3a1826'],[1,'#1e1322']]); C.fillRect(-300,-300,2600,1700); caraHugo5(D,960,560,li(11.2,12.4,k),{sonrie:1,dientes:1,mira:[0,.05]}); if(!window.NEGRO){ const g=C.createRadialGradient(1060,460,300,960,540,1250); g.addColorStop(0,'rgba(20,6,18,0)'); g.addColorStop(1,'rgba(20,6,18,.85)'); C.fillStyle=g; C.fillRect(-300,-300,2600,1700) } }]]);
P.espejo.dur=24; P.sube.espejo=[.3,.1];
P.op.espejo=(u,o={},s)=>{ const T=u*24,p=o.plano??(T<3?0:T<7?1:T<18?2:3),k=o.plano!=null?(o.u??u):p===2?(T-7)/11:p===1?(T-3)/4:0; return {ladea:p===2?me(k,.02,.12)*(1-me(k,.5,.75)):p===1?me(k,.9,1)*.0:0,sube:[[.45,.18],[.45,.18],[.22,.08],[.08,.03]][p][s?1:0]} };
// la verdad, a las tres: tú lo dejas en la almohada (0) · los tres, fuera de la tienda, oyen respirar (1)
R.espejo=(u,o={})=>corta(u,o,[[5,k=>{ const y=(1-sv2(c01(k/.62)))*620,su=me(k,.72,1); cam5([150,30,1620],()=>tienda5({cam:'almohada',que:'espejo',k:c01(k/.62),gente:D=>{ if(su<1&&window.manoQ5)for(const m of[-1,1])manoQ5(D,950+m*(330+su*160),440-y-su*420,m<0?66:114,.95,{q:'dani',agarra:'lata',esp:m<0?-1:1,cicatriz:0}) }})) }],
  [6,k=>{ const c=[80,200,1500],[X,Y]=SALA5.suelo(-610,6); cam5(c,()=>sala5({cam:'pantalla',hora:'vela',E:{filas:10,tienda:1,altavoz:1},quien:[],peli:0,tiendaLuz:1,velas:[[980,850,1,1]],gente:D=>{ const q=Math.sin(tt*2.1)*3; for(const [a,w] of[[.25,30],[.72,0]]){ D.brillo(`M160 1010Q150 830 ${222+q} ${778-q}Q${286+q} ${752-q} 318 826Q350 920 366 1010z`,'#1c0208',a,w||undefined); D.brillo(el(300+q*1.4,722-q,42,50),'#1c0208',a,w||undefined) } fig(D,'dani',900,1060,1.75,{mira:-1,vela:1,susto:.6,llave:1}); fig(D,'noa',1050,1050,1.7,{mira:-1,susto:.7,m1:aMano('noa',1050,1050,1.7,930,820,-1)}); fig(D,'bruno',1230,1066,1.75,{mira:-1,susto:.6,m1:[60,-170],recto1:1,obj1:D=>martillo(D,-70)}) }})) }]]);

// ═══ DESDE SITIOS NUEVOS ═══ 0 el techo · 1 detrás de la tela · 2 entre las patas
const cenital=(D,q,x,y,s,g,o={})=>D.g(`translate(${x} ${y}) rotate(${g})`,()=>{ D.brillo('M-120 -330H130V30H-120z',NEG,.0); gen(D,q,0,150*s,s,{dormido:1,gira:3,br:[[100,62,20],[52,58,-46]],mano2:'plana',...o}) });
const soga=(D,L)=>{ const d='M'+L.map(p=>p.join(' ')).join('Q'); };
P.techo=(u,o={})=>{ const k=c01(o.u??u); cam5(va([0,0,1920],[60,30,1800],k),()=>{ const D=D0(); C.fillStyle='#75503a'; C.fillRect(-300,-300,2600,1700); for(let y=-290;y<1400;y+=92){ D.l(`M-300 ${y}H2300`,3.6,'#3f261c'); for(let i=0;i<4;i++)D.l(`M${(i*611+y*7)%2500-250} ${y}v92`,3.4,'#3f261c') } D.f('M640 -300H1280V1400H640z','#7a2030'); let d=''; for(let y=-300;y<1400;y+=170)d+=`M960 ${y}L1130 ${y+85}L960 ${y+170}L790 ${y+85}zM960 ${y+42}L1046 ${y+85}L960 ${y+128}L874 ${y+85}z`; D.l(d,5,'#c79a4a'); D.l('M664 -300V1400M1256 -300V1400',7,'#c79a4a');
  for(const [x,y,w,h,g] of[[560,560,300,560,-14],[960,520,300,560,3],[1370,560,310,570,15]])D.g(`translate(${x} ${y}) rotate(${g})`,()=>{ D.brillo(rr(-w/2+16,-h/2+16,w,h,40),NEG,.4); D.v(rr(-w/2,-h/2,w,h,40),ROJ,7,12,12); D.l(`M${-w/2+8} -20H${w/2-8}M${-w/2+8} 170H${w/2-8}`,5,ROM) });
  const r=Math.sin(tt*1.57)*4; cenital(D,'bruno',545,560,1.55,-14,{casco:1}); cenital(D,'dani',960,520,1.6,3,{cicatriz:1,llave:1,gira:4+r}); cenital(D,'noa',1390,560,1.6,15,{chaqMarta:0});
  for(const [w,c] of[[17,TI],[10,'#c9ac78']])D.l('M430 560Q540 610 660 566Q780 510 850 560Q960 612 1070 558Q1160 500 1260 552Q1380 610 1500 566',w,c); for(const [x,y] of[[760,545],[1165,528]]){ D.v(el(x,y,17,14),'#c9ac78',5,3,3); D.l(`M${x-8} ${y+6}l-18 34M${x+8} ${y+6}l16 32`,7,'#c9ac78') }
  const VS=[[210,300],[330,1000],[960,1010],[1600,1000],[1710,300]]; for(const [x,y] of VS){ D.v(el(x,y,38,38),'#cfcad6',5,5,5); D.v(el(x,y,11,11),'#f3eee1',3.4,2,2); { const f=sn(9,x)*3,a=x<960?-14:14; D.v(`M${x+a} ${y-46+f}Q${x+22} ${y-12} ${x} ${y+8}Q${x-22} ${y-12} ${x+a} ${y-46+f}z`,'#ffb53a',4,2,2); D.f(`M${x+a*.5} ${y-26+f}Q${x+10} ${y-6} ${x} ${y+4}Q${x-10} ${y-6} ${x+a*.5} ${y-26+f}z`,'#fff0b0') } halo(x,y-10,150,'255,190,90',.5) } luzVela([...VS.map(([x,y])=>[x,y,1,1]),[960,430,.85,.8]],{r:640,neg:.84}); motas(D,{}) }) };
P.techo.dur=4; P.sube.techo=[.35,.1];
const juntos=(D,x,y,s,o={})=>{ const V5=[[-300,18],[-160,46],[0,56],[160,46],[300,18]]; tumba5(D,'bruno',x-170*s,y-30*s,s,{dormido:1,manta:'#5a6a4a'}); tumba5(D,'noa',x+190*s,y-26*s,s,{dormido:1,manta:'#4a5a7a',mira:-1}); gen(D,'dani',x+20*s,y+4*s,s,{sentado:'suelo',manta:1,mantaBr:1,cicatriz:1,llave:1,ojeras:.8,lid:.12,...(o.dani??{})}); for(const [w,c] of[[7*s,TI],[4*s,'#c9ac78']])D.l(`M${x-120*s} ${y-30*s}Q${x-60*s} ${y+4*s} ${x-14*s} ${y-40*s}M${x+52*s} ${y-40*s}Q${x+110*s} ${y+6*s} ${x+150*s} ${y-30*s}`,w,c); V5.forEach(([a,b],i)=>velaC5(D,x+a*s,y+b*s,s*.52,{k:.2+i*.1})) };
P.tela=(u,o={})=>{ const k=c01(o.u??u),c=va([420,390,1080],[440,400,1040],k); cam5(c,()=>sala5({cam:'publico',hora:'vela',E:{filas:10,barric:12},quien:[],velas:[[960,960,1,1.25]],gente:D=>juntos(D,960,1010,1.15,{dani:{mx:Math.sin(k*8)*.8}}),post:D=>{ if(window.NEGRO)return; const [x,y,w,h]=V; C.save(); C.globalAlpha=.3; C.fillStyle='#b8b2a8'; C.fillRect(x-60,y-60,w+120,h+120); C.globalAlpha=.42; C.strokeStyle='#1a1216'; C.lineWidth=1.5; C.beginPath(); for(let a=Math.floor((x-60)/9)*9;a<x+w+60;a+=9){ C.moveTo(a,y-60); C.lineTo(a,y+h+60) } for(let b=Math.floor((y-60)/9)*9;b<y+h+60;b+=9){ C.moveTo(x-60,b); C.lineTo(x+w+60,b) } C.stroke(); C.restore(); const q=(d,w,a)=>D.brillo(d,'#120a10',a,w); q(`M${c[0]+c[2]*.17} -300Q${c[0]+c[2]*.2} 600 ${c[0]+c[2]*.16} 1500`,54,.75); q(`M${c[0]+c[2]*.86} -300V1500`,40,.6); q(`M-300 ${c[1]+c[2]*.09}H2300`,30,.6); D.l(`M${c[0]+c[2]*.5} -300V1500`,3,'#3a2c30') }})) };
P.tela.dur=4; P.sube.tela=[.5,.22];
P.patas=(u,o={})=>{ const k=c01(o.u??u); cam5(va([0,0,1920],[70,40,1780],k),()=>{ const D=D0(); C.fillStyle=grad(0,-200,0,700,[[0,'#2a0f1a'],[1,'#5a2434']]); C.fillRect(-300,-300,2600,1100); D.v('M-300 640H2200V1400H-300z','#7a5038',6,0,0); for(const y of[676,730,812,930,1100])D.l(`M-300 ${y}H2300`,3.4,'#3a221b'); for(let i=0;i<5;i++)butaca5(D,120+i*430,690,3,{v:'espalda',num:null,som:1});
  const ax=li(1010,900,sv2(c01(k*1.4))),T=k*4; fig(D,'noa',ax,950,4.6,{...(k<.7?POSE.andar(T*4.2,.45):{cad:[0,-97]}),mira:-1,m1:null,m2:null}); 
  D.f('M-300 -300H2300V-20H-300z','#1a0a12'); for(const x of[300,1610]){ butaca5(D,x,1130,6.4,{v:'espalda',num:null,arr:0}); } luzVela([[960,820,1,1.25]],{r:640,neg:.93}); motas(D,{}); borde([0,0,1920],['M-200 -200H2120V70Q1500 150 960 120Q400 150 -200 70z','M-200 -200H120Q90 500 130 1300H-200z','M2120 -200H1830Q1850 500 1800 1300H2120z']) }) };
P.patas.dur=4; P.sube.patas=[.5,.22];
// la verdad de cada uno, desde donde están ellos
R.techo=(u,o={})=>{ const k=c01(o.u??u); cam5([250,330,1330],()=>sala5({cam:'pantalla',hora:'vela',E:{filas:10,tienda:1,altavoz:1},quien:[],peli:0,velas:[[940,860,1,1.5]],gente:D=>juntos(D,940,1020,1.75,{dani:{my:-1*me(k,.2,.45),gira:me(k,.2,.45)*-7,ceja:-10*me(k,.3,.5)}})})) };
R.tela=(u,o={})=>{ const k=c01(o.u??u); sala5({cam:'pantalla',hora:'vela',E:{filas:10,tienda:1,altavoz:1},quien:[],peli:0,velas:[[960,900,1,1.2]],gente:D=>juntos(D,960,1000,1.1),post:D=>{ if(!window.NEGRO){ const [x,y,w]=SALA5.pantalla,a=.32+.08*sn(1.57); D.clip(RC(x,y,x+w,y+630),()=>{ C.fillStyle=`rgba(4,2,8,${a})`; C.beginPath(); const X=x+w*.66+Math.sin(k*3)*16; C.ellipse(X,y+300,62,78,0,0,7); C.fill(); C.beginPath(); C.moveTo(X-140,y+660); C.quadraticCurveTo(X-150,y+400,X,y+380); C.quadraticCurveTo(X+150,y+400,X+140,y+660); C.fill() }) } }}) };
R.patas=(u,o={})=>{ const k=c01(o.u??u),ag=me(k,.4,.66); cam5([330,340,1290],()=>sala5({cam:'pasillo',hora:'vela',E:{filas:10,barric:12,cruces:3},velas:[[900,860,1,1.6]],gente:D=>{ fig(D,'noa',980,1010,2.05,{...(k<.35?POSE.andar(k*18,.6):ag>0?POSE.agachado(ag):{cad:[0,-97]}),mira:-1,vela:0,lid:.05,ceja:-10*ag,boca:ag>.5?'tiembla':'seria',...(ag>.02?{m1:[li(9,34,ag),li(-124,-22,ag)],m2:[li(20,60,ag),li(-124,-80,ag)],mano1:'plana'}:{})}); velaC5(D,790,1016,1.6,{k:.3}) }})) };

// ═══ LAS MANOS ═══ la portada
const manoAbajo=(D,m,k,o={})=>{ if(!window.manoQ5)return; manoQ5(D,960+m*li(620,330,k),li(1400,800,k),m<0?-58:-122,.92,{q:'dani',agarra:'palma',esp:m<0?-1:1,abre:112,...o}) };
P.manos=(u,o={})=>corta(u,o,[
  [3.2,k=>cam5(va([90,-10,1740],[200,60,1520],sv2(k)),()=>sala5({cam:'puertas',hora:'vela',E:{barric:12,hora5:[11,50]},sinVelas:1,velas:[[960,900,1,1.5],[960,330,.8,1.2]],gente:D=>{ for(const m of[-1,1])manoAbajo(D,m,me(k,.12,.7)) }}))],
  [2.6,k=>manosPuerta5({k,quedan:2})],[2.1,k=>manosPuerta5({k:li(.12,1,k),quedan:1})],[2.1,k=>manosPuerta5({k:li(.12,1,k),quedan:0})],
  [4,k=>manosPuerta5({empuja:k})]]);
P.manos.dur=14; P.sube.manos=[.16,.1];
P.op.manos=(u,o={},s)=>{ const p=o.plano??(u<3.2/14?0:u<10/14?1:4); return {tiembla:p===4?1:p?.6:.35,sube:s?(p?.1:.2):(p?.16:.5)} };
// la verdad del 28, desde un lado: tú trabajas, la vela en el suelo, y él te mira por encima del hombro. o.hugo:0 sin él · o.dia:30 la mañana de la calle
R.manos=(u,o={})=>{ const k=c01(o.u??u),t30=o.dia===30,fin=k>=.72,f=fin?2.999:k/.72*3,i=Math.floor(f),q=f-i,ab=me(k,.8,.97),re=Math.sin(tt*3.2)*3; const c=va([250,170,1420],[330,190,1260],k);
  const BX=j=>960+[56,-54,-160][j]*1.52, col=me(q,.04,.22),suel=me(q,.34,.48),dej=me(q,.56,.84),vue=me(q,.86,1), n=fin?0:3-i-(suel>0?1:0), px=j=>BX(j)+236; // se acerca a cada una
  const an=i<2?vue:me(k,.72,.78), X=fin?li(px(2),1218+ab*150,me(k,.72,.8)):li(px(i),i<2?px(i+1):px(2),vue), Y=1015,S=1.78, bx=BX(i)+suel*44, by=759-Math.sin(suel*3.14)*18-suel*24+dej*360, asx=fin?0:Math.sin(col*(1-suel)*20)*3*(q>.2&&suel<.05?1:0);
  const hx=fin?li(X-150,972+ab*158,me(k,.76,.8)):li(X-96,bx+34,col*(1-me(q,.74,.86))), hy=fin?li(860,690,me(k,.74,.8)):li(850,by-8,col*(1-me(q,.72,.82)));
  cam5(c,()=>trastienda5({cam:'puertas',disfraz:1,hora:t30?'farola':'vela',...(t30?{E:{barric:n,abre:ab,detras:'vestibulo',hora5:[10,30]}}:{}),barric:n,quitadas:fin?12:9+i+(dej>=1?1:0),hora5:[11,50],reloj:[11,50],abre:ab,detras:t30?'vestibulo':'negro',sinVelas:1,...(t30?{}:{velas:[[960,960,1,1.35],[1060,620,.8,1.1]]}),
    gente:D=>{ if(!t30&&ab<.02)velaC5(D,880,1050,1.15,{k:.35});
      if(!t30&&o.hugo!==0)fig(D,'hugo',X+118+Math.sin(k*5)*6,1028,1.86,{mira:-1,...(an>0&&an<1?POSE.andar(tt*6,.35):{}),tor:9+me(k,.05,.3)*5,cab:8,sonrie:1,cad:[0,-97+Math.abs(re)*.3],m1:[14,-120],m2:[26,-122]});
      const cuerpo={mira:-1,cicatriz:1,llave:1,ojeras:.8,lid:.18,boca:'seria',tor:fin?10:8+6*col+10*dej*(1-vue),cab:4+6*dej*(1-vue),...(an>0&&an<1?POSE.andar(tt*6,.4):{cad:[-6,-95],p1:[-24,0,0],p2:[22,0,0]})};
      if(!fin&&suel>0&&dej<1)D.g(`translate(${n1(bx+asx)} ${n1(by+147)}) rotate(${n1(-5*suel+Math.sin(suel*6)*3)})`,()=>butaca5(D,0,0,1.52,{v:i===1?'espalda':'frente',arr:1,num:[124,117,112][i]}));
      fig(D,'dani',X,Y,S,{...cuerpo,m1:aMano('dani',X,Y,S,hx+(fin?26:22),hy+(fin?34:18),-1),m2:aMano('dani',X,Y,S,hx-(fin?0:46),hy,-1),mano1:fin?'plana':'puno',mano2:fin?'plana':'puno'}) }})) };
R.manos.dur=14;
// tus dos manos delante de tu cara: la cicatriz de la izquierda; los dedos se cierran y se abren
const cara2=(u,o={})=>{ const k=c01(o.u??u),D=D0(),en=me(k,0,.22),ce=i=>i?c01(Math.sin(c01((k-.34-(4-i)*.05)/.44)*3.14)*1.5):0; const f=o.fondo??(()=>sala5({cam:'puertas',hora:'vela',E:{barric:2,hora5:[11,50]},quitadas:10,sinVelas:1,velas:[[960,980,1,1.1]]})); f(); if(!window.NEGRO){ C.save(); C.globalAlpha=.42; C.fillStyle='#0a0510'; C.fillRect(V[0]-60,V[1]-60,V[2]+120,V[3]+120); C.restore() } for(const m of[-1,1])manoAb5?.(D,960+m*380,li(1500,600,en)+sn(1.4,m)*6,1.75,{q:'dani',izq:m<0?1:0,pal:1,dobla:[0,1,2,3,4].map(ce),cicatriz:m<0?1:0,g:m*7}); if(!window.NEGRO)halo(960,1080,760,'255,176,84',.3) };
P.cara=cara2; P.cara.dur=5; P.sube.cara=[.06,.03]; R.cara=(u,o={})=>cam5([0,0,1920],()=>cara2(u,{fondo:()=>trastienda5({cam:'puertas',disfraz:1,barric:2,quitadas:10,reloj:[11,50],sinVelas:1,velas:[[960,980,1,1.2]]}),...o}));

// ═══ BRUNO ═══ 0 los sacos, las cajas y el rincón · 1 habla, mira la vela, hincha los cachetes, sopla · 2 negro, pero encendido
const brunoS=(k,o={})=>{ const hab=(k>.06&&k<.34)||(k>.46&&k<.56),mira=k>.36&&k<.45,su=me(k,.6,.72),inf=me(k,.7,.8)*(1-me(k,.84,.9)),so=k<.6?0:k<.84?li(0,.41,me(k,.6,.74)):li(.42,1,tr(k,.84,.93)); return almacen5({cam:'rincon',pecho:mira||k>.36?li(0,.35,me(k,.34,.4)):0,gasta:.55,sopla:so,reloj:0,...o,bruno:{habla:hab&&!mira?1:0,lid:mira?.3:.1,my:mira||k>.62?.9:0,mx:mira||k>.62?.45:0,boca:hab?undefined:k>.6?(k>.84?'o':'seria'):'risa',ceja:inf>.3?-8:0,encima:D=>carrillos(D,'bruno',inf,{x:26,r:15,dy:-16}),...(o.bruno??{})}}) };
P.bruno=(u,o={})=>corta(u,o,[[4,k=>cam5(va([120,190,1560],[620,330,1130],sv2(k)),()=>almacen5({cam:'ancho',bruno:{lid:.1,boca:'seria'},gasta:.55,velas:[[1500,740,1,1.45],[760,640,.75,1.6]]}))],[15,k=>k<.93?brunoS(k):oscuro5(1)],[5,k=>oscuro5(k)]]);
// la pantalla negra y encendida: el chorro de luz lleno de polvo enseñando la nada
const oscuro5=k=>{ const D=D0(); C.fillStyle='#0b090d'; C.fillRect(V[0]-200,V[1]-200,V[2]+400,V[3]+400); const r=rnd(9); for(let i=0;i<60;i++){ const x=r()*2100-90+Math.sin(tt*.5+i)*30,y=((r()*1200+tt*(8+r()*14))%1200)-60; D.k(x,y,1.6+r()*2.4,1.4+r()*2,`rgba(214,204,190,${n1(.25+r()*.5)})`) } };
P.bruno.dur=24; P.sube.bruno=[.28,.12];
R.bruno=(u,o={})=>{ const k=c01(o.u??u); brunoS(k,{cam:'cerradura',cerca:1}) };

// ═══ LA NUCA ═══ la tele, tres semanas después (casa.js)
P.nuca=(u,o={})=>{ const k=c01(o.u??u); if(window.piso5)piso5({cam:'nuca',mano:o.mano??me(k,.5,.95),...o.piso}); else oscuro5(k) };
P.nuca.dur=8; P.sube.nuca=[.3,.1];

window.cam5=cam5; window.PELI=P; window.VERDAD=R; window._PAN={corta,borde,me,tr,va,D0,carrillos,martillo,clavo,lataD,durazno,peine};
}
