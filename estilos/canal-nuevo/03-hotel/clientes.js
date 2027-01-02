// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
// LOS CLIENTES DEL HOTEL · de frente cli · de perfil cliP (miran a la derecha) · de espaldas cliE
// La lámina aprobada es ../historias/03-hotel/clientes-grupo.jpg. Hoja de prueba: pr-clientes.html (todas las posturas y caras, con su nombre).
// ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
//
//   cliP(D, 'largo'|'nudo'|'medusa'|'jefe', x, y, s, o)      x = centro del cuerpo · y = el SUELO · s = 2.33 en el edificio
//   Se mueven solos con `tt` (tentáculos, ojos, pestañeo). Dos iguales juntos: dales otro reloj con f:número, o usa cliN(i).
//
// ── POSTURAS ── br:
//   (nada)      la de la lámina: largo con librito y maleta, nudo con maleta, jefe con su lista
//   'reposo'    manos vacías colgando              'caja'     manos en la cámara, a la altura del pecho
//   'foto'      cámara levantada ante la cara      'libro'    librito abierto (dedo:1 = señala el renglón con la otra mano)
//   'maleta'    su maleta en la mano (colorMaleta) 'escribe'  pluma y mano sobre el mostrador (mesa:-184 es la tapa; dibuja el mostrador DESPUÉS si lo tapa)
//   'senala'    brazo e índice al frente (ang:grados)      'cinco' · 'cuatro'   la mano abierta (pulgar:0–1 pasa de cuatro a cinco)
//   'polvo'     índice arriba con la pelusa gris   'espalda'  manos a la espalda
//   'abraza'    la maleta marrón contra el pecho   'marron'   la mano en el asa de la marrón, de pie en el suelo (dx: a qué distancia va, de perfil)
//   'brazo'     la marrón bajo el brazo            'jabon'    se lo come (en la otra mano, el papel)
//   'animal'    animal de toalla en brazos, que:'elefante'|'perro'|'conejo'|'cisne'
//   k:0–1       va de la postura de:'reposo' (de:'caja' si es 'foto') a la de br. Un gesto = una k que sube.
//   marron:{…}  opciones de maletaM para la marrón que llevan (pesa, moja, respira, ab, dentro).
//   A mano:     m1:[x,y] m2:[x,y] muñecas en unidades del dibujo (y negativa = arriba) · r1 r2 giro en grados · mano1 mano2 'caida'|'abierta'|'puno'|'indice'|'plana'|'pinza'
//               z1:0 detrás del abrigo, 1 delante, 2 delante de la cabeza. m1 es la mano de la acción (de frente, la de la DERECHA de la pantalla).
//   polvo:0–1 la punta del guante sucia en cualquier postura · flash:0–1 el destello en su cámara (el blanco de la pantalla lo pone la escena) · cam:0 sin cámara, cam:1 el jefe con cámara
//
// ── CUERPO ──
//   luz:0–1     la cabeza. 1 encendida · por debajo de .45 se le cierran los ojos · 0 apagado, dormido de pie. br:'reposo' para dormir en la bañera.
//   anda:fase   se deslizan. Sin patinar: anda = recorrido/(13*s), o sea recorrido/30 a 2.33. Quieto: no lo pases.
//   inclina:0–1 la reverencia; de perfil, en 1 la cabeza toca una maleta marrón puesta delante (distancias abajo) · dobla:0–1 doblado del todo (ascensor, escalera estrecha)
//   mojado:0–1 goteo y charco · burbujas:0–1 le salen de la cabeza · gira:-1 al revés · mira:[x,y] cada uno −1…1, hacia dónde miran los ojos (mira:-1 = gira:-1)
//   lid:0–1 párpados · fijo:1 sin pestañear · habla:1 la cabeza parpadea de luz al hablar · cabeza:grados (solo perfil) ladea la cabeza · atras:1 (cliE) los ojos de tallo miran hacia ti
//   techo:alto  (jefe) altura del techo en unidades: el farol se dobla para no chocar · cosa:D=>{…} algo más, en las unidades del dibujo, encima de todo
//
// ── QUIÉN ES ──  tinte:0–5 (0 = la lámina; el jefe solo tiene sentido en 0) · extra:'gorro'|'gafas'|'bufanda'|'mochila'|'sombrilla' o una lista · alto, ancho (1 = normal) · f reloj propio · sombrero:0
//   El sombrero ROJO es solo de la medusa tinte 0: es la de la 205. Las otras medusas llevan los suyos.
//
// ── EL JEFE ── boca:0–1 (0 dientes juntos, 1 abierta) · cara:'sonrie'|'escucha'|'disfruta'|'sospecha'|'piensa'|'conmueve' (boca cerrada, dos colmillos, la pupila crece)
//   cara0:'…', caraK:0–1 pasa de cara0 a cara · pupila:1 multiplica · colorLuz:'#…' el farol de otro color
//
// ── MUCHOS ──
//   cliN(i)     los 41, siempre los mismos: {quien,tinte,extra,alto,ancho,f}. 0 y 1 = los dos primeros de la fila · 6 = el jefe (101) · 7 = la medusa del sombrero rojo (205).
//               const c=cliN(i); cliP(D,c.quien,x,y,2.33,{...c,br:'caja'})
//   fila(D,x,y,n,o)  cola de n que empieza en x y sigue hacia la izquierda (mira:-1: miran a la izquierda y sigue hacia la derecha)
//               s:2.33 · paso:150 (unidades entre uno y otro; 100 apretados) · vista:'P'|'F'|'E' · desde:0 (el primer cliN) · anda:fase · lejos:1 · luz · br (la misma para todos)
//               animales:1 llevan animales de toalla · marron:1 uno sí y uno no con maleta marrón, pesa:0–1 · fondo:5 cuánto se escalonan · cada:(i,c)=>({…}) opciones de cada uno
//               Se salta al jefe y a la 205 (todos:1 los mete). No dibuja a los que caen fuera del cuadro.
//   lejos:1     menos piezas (sin ventosas sueltas ni sombras): para los que midan menos de ~350 px en pantalla. Con 25–50 a la vez, siempre.
//
// ── MALETAS Y TOALLAS ──
//   maletaM(D,x,y,s,o)  la MARRÓN: 122 de ancho × 174 de alto más el asa (hasta −196); a 2.33, 285 × 405 (1 m; con el asa, 457). x centro, y suelo.
//               ab:0–1 se abre como un libro hacia la IZQUIERDA (abierta ocupa de −180 a +61) · dentro:'vacia'|'toallas'|'cisne'|D=>{…} (centro del hueco en x 0, de y −164 a −10)
//               pesa:0–1 panzuda · moja:0–1 mancha y charco · respira:0–1 se hincha · vista:'canto' · gira:-1 · rot:grados · sinSombra:1 · lejos:1
//   maletaCli(D,x,y,s,tinte) la pequeña de viaje · animalToalla(D,x,y,s,'elefante'|'perro'|'conejo'|'cisne') unos 130 × 90, x y = centro del cuerpo (la base cae 31 más abajo) · la pequeña: 99 × 79, y = suelo
//
// ── MEDIDAS ── en unidades, desde el suelo (a 2.33 multiplica: mostrador −184 = 430 px)
//                      largo          nudo           medusa         jefe
//   alto total          −551           −462 (el ojo)  −514 (sombr.)  −539 (el farol)   Las puntas de los pies bajan hasta +25 del suelo.
//   cara, de frente     −436           −272           −418           −426
//   cara, de perfil     [24,−434]      [50,−272]      [66,−412]      [79,−408]
//   cámara colgada  F   −222           −130           −192           −196 (cam:1)
//                   P   [53,−209]      [85,−146]      [64,−203]      [84,−207]
//   cámara 'foto'   P   [46,−436]      [72,−274]      [88,−414]      [106,−410]
//   mano 'reposo'   F   [92,−212]      [100,−108]     [60,−152]      [72,−155]
//   mano 'cinco'    P   [89,−347]      [99,−235]      [89,−333]      [119,−340]     (los dedos llegan 50 más arriba)
//   índice 'senala' P   [122,−326]     [122,−215]     [122,−313]     [147,−319]     (la punta, 55 más allá)
//   farol               —              —              —              F [31,−518] · P [89,−504]
//   inclina:1, cara P   [252,−222]     [149,−179]     [247,−201]     [284,−186]
//   maleta a oírla en   x +200         x +150         x +190         x +240         (centro de la maleta; y el suelo)
//   inclina:1, alto P   −305           −380 (ojos)    −361           −319           hasta x +347 · +265 · +312 · +418
//   dobla:1, alto F · P −314 · −240    −336 · −272    −285 · −262    −305 · −255    hasta x +359 · +302 · +327 · +414
//   ancho, F            ±111           ±149 (ojos)    ±120           ±143
//   TECHO: en una planta del hotel hay 1200 libres = 515 unidades. De pie NO caben el largo (551) ni el jefe (539). Largo: alto:.92, o encorvado con inclina:.35 (de frente) o .5 (de perfil).
//          Jefe: techo:500 dobla solo el farol. Dentro de la bañera, o con sombrilla o mochila alta, resta lo que levante el suelo.
//   puntoCli('P'|'F'|'E',quien,x,y,s,'cabeza'|'cara'|'mano'|'mano2'|'camara'|'farol',o) → [X,Y] en el mundo, con las mismas opciones o. Para tocar, encuadrar o alumbrar.
//
// ── LUZ ──  brillaCli(x,y,quien,k,s,tinte) → una entrada de `luces` que tiñe pared y suelo: luces:[brillaCli(900,0,'medusa',.8)] · colorCli(quien,tinte) → el color de su luz
//   El halo pegado a la cabeza ya va dentro del dibujo. En tinta (Pintor('tinta')) son rayitas alrededor.
//
// ── OJO ──  De espaldas, al agacharse (dobla > .4 o inclina > .5) la cabeza pasa detrás del abrigo de un fotograma a otro: haz el gesto deprisa o de perfil.
//            El nudo es bajo: el mostrador le llega al pecho y para escribir levanta los codos. La marrón le llega al hombro.
{ const F2=n=>n.toFixed(1), GR=Math.PI/180, CERO=[0,0];
let T=0, LJ=0;                                  // reloj del cliente que se está pintando · 1 = versión con menos piezas
const M2=new Map(), mz=(a,b,k)=>{ k=Math.round(c01(k)*40)/40; if(!k)return a; const q=a+b+k; let r=M2.get(q); if(!r){ r='#'+[1,3,5].map(i=>Math.round(li(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),k)).toString(16).padStart(2,'0')).join(''); M2.set(q,r) } return r };
const osc=(c,k)=>mz(c,'#1a1030',k), cla=(c,k)=>mz(c,'#fff6ea',k);
const v2=(D,d,c,w,sx,sy)=>LJ?D.p(d,c,w):D.v(d,c,w,sx,sy);

// tubo de grosor fijo (mangas, dedos): w = ancho total que tenía en la lámina, b = borde a los dos lados
const E0=.74, gor=(D,d,w,c,b=6)=>{ if(D.tinta){ const g=(w-b)*E0; C.save(); C.strokeStyle=D.T; C.lineWidth=g+b*E0*.62; C.stroke(P2(d)); C.strokeStyle=D.papel; C.lineWidth=g; C.stroke(P2(d)); C.globalAlpha*=D.lav; C.strokeStyle=c; C.stroke(P2(d)); C.restore(); return } const g=(w-b)*E0/D.esc; D.l(d,g+b); D.l(d,g,c) };

// ── COLORES ── tinte 0 = la lámina aprobada; 1–5, los demás huéspedes. a abrigo, b solapas, f manga de atrás, g guante, h halo, d dibujo de la tela
const base=(a,g,h,d)=>({a,b:osc(a,.3),f:osc(a,.22),g,h,d});
const piel=p=>mz(p,'#33304e',.13);
const deLargo=(a,p0,g,d,p=piel(p0))=>({...base(a,g,cla(p,.25),d),p,q:osc(p,.14),r:osc(p,.26),v:cla(p,.62),vp:cla(p,.55),w:osc(p,.38),i:['#f4d95a','#f4d95a']});
const deNudo=(a,p0,g,i,d,p=piel(p0))=>({...base(a,g,cla(p,.25),d),p,q:cla(p,.14),r:osc(p,.24),t:osc(p,.12),v:cla(p,.6),vq:cla(p,.72),vp:cla(p,.52),i,b2:'#7a2440'});
const deMed=(a,p0,n,q,i,g,d,p=piel(p0))=>({...base(a,g,p,d),p,n,q,r:osc(q,.16),v:cla(n,.2),vp:cla(q,.45),w:osc(q,.12),e:'#ffe9a0',i,vn:mz(p,q,.3)});
const PAL={
 largo:[{a:'#2c3560',b:'#1f2748',f:'#232a4a',g:'#d9b43a',h:'#b79af0',p:'#a58ad0',q:'#8f74bd',r:'#7d62a8',v:'#e6d4f8',vp:'#dcc6f2',w:'#6d5296',i:['#f4d95a','#f4d95a']},
  deLargo('#a8885a','#d58ba0','#4c5a6a'), deLargo('#5c6470','#7fb08c','#b5653a','cuadros'), deLargo('#4a5a3c','#d9a45e','#e0d6bc'), deLargo('#6a4d72','#62b0b4','#c9a24a','rayas'), deLargo('#a5562f','#8c9ac0','#37414f')],
 nudo:[{a:'#d29a34',b:'#a87422',f:'#b8832a',g:'#8c2f36',h:'#6fb4ff',p:'#3f7ecb',q:'#4f8fdc',r:'#2f62a8',t:'#3570b8',v:'#a8dcf0',vq:'#c8ecf8',vp:'#a8dcf0',i:['#f4d95a','#f08a4a'],b2:'#7a2440'},
  deNudo('#5b6b78','#c96a86','#d9b43a',['#9ad8c8','#f4d95a']), deNudo('#6b4a34','#5fa56a','#e0d6bc',['#f08a4a','#f4d95a'],'cuadros'), deNudo('#38586a','#d08a3e','#5b3a2c',['#a8dcf0','#f4e8a0']), deNudo('#8a8468','#8b62b8','#3f6a5c',['#f4d95a','#ff9a8a'],'rayas'), deNudo('#3c3a58','#3fa39a','#c8743a',['#f4d95a','#f0a0d0'])],
 medusa:[{a:'#33405c',b:'#26304a',f:'#283350',g:'#5b3a2c',h:'#ff9a5a',p:'#f07a56',n:'#ffc27a',q:'#c4506a',r:'#a8405a',v:'#ffb48a',vp:'#f0a07e',w:'#b5443f',e:'#ffe9a0',i:'#c8362e',vn:'#d8573f'},
  deMed('#7a6a4a','#5fb3c4','#b8f0e4','#3c7f9c','#d98a2a','#d9b43a'), deMed('#6d7480','#cf6f98','#f6b8c4','#8c4480','#5a3a9a','#37414f','cuadros'), deMed('#3f5a48','#b088dc','#e6c8ff','#7452a8','#2f8a7a','#a5562f'), deMed('#a35a34','#8cc468','#e4f4a0','#4f8a52','#b03a5a','#e0d6bc','rayas'), deMed('#4d3f62','#f0b84a','#fff0a8','#c4743a','#2f5aa8','#5b6b78')],
 jefe:[{a:'#2f4a44',b:'#213630',f:'#263d38',g:'#8a5a34',h:'#ffcf6a',p:'#6b478c',q:'#6b478c',r:'#5a3a78',cu:'#452a60',an:'#8a64ac',v:'#f0a0d0',vp:'#e08ac0',i:['#f4e27a']}] };
PAL.jefe.push(...[['#5a4a3a','#4a7a6a','#37414f'],['#4a4a5c','#8c4a5c','#d9b43a'],['#6a6248','#4a5f94','#5b3a2c'],['#5a3f58','#7a7a3e','#b5653a'],['#3a4a5e','#9a5a3a','#e0d6bc']].map(([a,p,g])=>({...base(a,g,'#ffcf6a'),p,q:p,r:osc(p,.18),cu:osc(p,.4),an:cla(p,.2),v:cla(p,.55),vp:cla(p,.45),i:['#f4e27a']})));
const TELA=['#c8443a','#3f7ecb','#e0a93a','#5fa56a','#e58ab0','#4fa8a0'], MALETAS=['#8a5a34','#4f6a5a','#7a3f4a','#3f5878','#a8884a','#5a4a6a'];

// ── CUERPOS ── w medio ancho, T hombros, B bajo del abrigo, h medio bajo; s hombro, g grosor de manga, l hueso, gs tamaño del guante, cu cuello (punto de giro de la cabeza),
//   cy cámara en el pecho, fy cara, by por donde come, pf/pt de perfil: vuelo por delante y por detrás a lo largo del abrigo (de abajo arriba)
const TIPO={
 largo:{w:44,T:-352,B:-58,h:54,s:[38,-330],g:26,l:66,gs:.86,cu:-362,cy:-222,fy:-436,by:-372,pd:[.86,7],in:92,cp:[24,-436],bp:[16,-374],pt:[47,42,39,37,35,33,27,12],pf:[45,41,38,36,34,31,25,12]},
 nudo:{w:72,T:-226,B:-58,h:86,s:[64,-204],g:32,l:58,gs:1,cu:-234,cy:-130,fy:-272,by:-272,pd:[1,8],in:66,cp:[50,-272],bp:[48,-270],pt:[78,74,71,69,67,63,50,22],pf:[74,71,69,68,66,61,48,22]},
 medusa:{w:56,T:-336,B:-62,h:66,s:[48,-302],g:30,l:74,gs:1,cu:-348,cy:-192,fy:-418,by:-372,pd:[1,7],in:84,cp:[66,-416],bp:[34,-372],pt:[60,54,51,49,47,45,36,15],pf:[57,52,49,47,45,42,33,15]} };
TIPO.jefe={...TIPO.medusa,ex:1.2,ey:1.02,cp:[66,-404],bp:[72,-392],in:88,pt:[60,55,53,52,51,49,39,16],pf:[58,55,54,53,51,46,35,16]};

// ── TENTÁCULO ── a grados (90 = abajo), c lo que se enrosca, L largo, w0→w1 grosor; su = lado de las ventosas. Devuelve [x,y,ángulo] de la punta
const suave=P=>{ let d=''; for(let i=0;i<P.length-1;i++)d+=(i?`Q${P[i]} ${F2((P[i][0]+P[i+1][0])/2)},${F2((P[i][1]+P[i+1][1])/2)}`:`${P[0]}`); return d+`L${P.at(-1)}` };
const te=(D,x,y,a,c,L,w0,w1,col,{su=0,ph=0,am=7,cs='#f0c9a8',lw=4.6,cap=0}={})=>{ const fino=LJ||D.tinta,N=fino?7:16,P=[]; let px=x,py=y; for(let i=0;i<=N;i++){ const s=i/N,g=(a+c*s*s+Math.sin(T*1.6+ph-s*4)*am*s)*GR; P.push([px,py,g,(w0+(w1-w0)*s)/2]); px+=Math.cos(g)*L/N; py+=Math.sin(g)*L/N }
  const lado=k=>P.map(([x,y,g,w])=>[+F2(x-Math.sin(g)*w*k),+F2(y+Math.cos(g)*w*k)]), A=lado(1), B=lado(-1).reverse(), e=P[N], fi=cap?`Q${F2(x-Math.cos(a*GR)*w0*.9)} ${F2(y-Math.sin(a*GR)*w0*.9)} ${A[0]}z`:'z', pu=`Q${F2(e[0]+Math.cos(e[2])*w1)} ${F2(e[1]+Math.sin(e[2])*w1)} `;
  v2(D,fino?`M${suave(A)}${pu}${suave(B)}${fi}`:`M${A.join('L')}${pu}${B.join('L')}${fi}`,col,lw,3,2);
  if(su){ if(LJ){ C.setLineDash([0,w0*.42]); D.l('M'+suave(lado(.5*su).slice(1)),w0*.3,cs); C.setLineDash([]) }
    else for(let i=fino?1:2;i<N;i++){ const [x,y,g,w]=P[i]; if(w<2.4)break; D.k(x-Math.sin(g)*w*.5*su,y+Math.cos(g)*w*.5*su,w*.36,w*.36,cs) } } return e };

// ── LUZ ──
const halo=(D,c,x,y,r,a)=>{ if(a<=.01)return; if(D.tinta){ let s=''; for(let i=0;i<13;i++){ const q=(i*27.7+6)*GR; s+=`M${F2(x+Math.cos(q)*r*.62)} ${F2(y+Math.sin(q)*r*.62)}L${F2(x+Math.cos(q)*r*.74)} ${F2(y+Math.sin(q)*r*.74)}` } D.l(s,3); return }
  r*=.96+.04*Math.sin(T*2.3); const g=C.createRadialGradient(x,y,r*.2,x,y,r); for(const [o,k] of[[0,1],[.25,.72],[.5,.42],[.75,.16],[1,0]])g.addColorStop(o,HEX(c,Math.min(.99,a*k))); C.save(); C.fillStyle=g; C.fillRect(x-r,y-r,r*2,r*2); C.restore() };
// el mismo Pintor con la cabeza apagada (k 0–1)
const apaga=(D,k)=>{ if(k<=.02)return D; const q=Object.create(D), m=c=>typeof c==='string'&&c.length===7&&c!==D.T&&c!==D.papel?mz(c,'#241c3c',k*.5):c; for(const p of['esc','gros','rug','lav','trama','sec'])Object.defineProperty(q,p,{get:()=>D[p],set:v=>{D[p]=v}});
  q.f=(d,f)=>D.f(d,m(f)); q.l=(d,w,s)=>D.l(d,w,s&&m(s)); q.p=(d,f,w,s)=>D.p(d,f&&m(f),w,s&&m(s)); q.k=(x,y,a,b=a,f=D.T)=>D.k(x,y,a,b,m(f)); q.v=(d,f,...r)=>D.v(d,m(f),...r); q.brillo=(d,f,a,w)=>D.brillo(d,m(f),a*(1-k*.75),w); return q };

// ── OJOS ── cz 0 abierto … 1 cerrado; an inclina el párpado; det: visto por detrás
const parpado=(D,x,y,r,cz,c,an=0,bajo=0)=>{ if(cz>=.93){ D.v(el(x,y,r,r),c,LJ?3:4,3,2); D.l(`M${F2(x-r*.8)} ${F2(y+r*.12)}Q${x} ${F2(y+r*.75)} ${F2(x+r*.8)} ${F2(y+r*.12)}`,3); if(r>9)D.l(`M${F2(x-r*.45)} ${F2(y+r*.45)}l${F2(-r*.2)} ${F2(r*.38)}M${x} ${F2(y+r*.52)}v${F2(r*.42)}M${F2(x+r*.45)} ${F2(y+r*.45)}l${F2(r*.2)} ${F2(r*.38)}`,2); return }
  D.clip(el(x,y,r,r),()=>D.g(`translate(${x} ${y}) rotate(${an})`,()=>{ if(cz>.02){ const h=-r+2*r*cz; D.f(`M${-r*1.6} ${-r*1.6}H${r*1.6}V${F2(h)}Q0 ${F2(h+r*.3)} ${-r*1.6} ${F2(h)}z`,c); D.l(`M${-r*1.6} ${F2(h)}Q0 ${F2(h+r*.3)} ${r*1.6} ${F2(h)}`,Math.max(2,r*.2)) } if(bajo>.02){ const h=r-2*r*bajo; D.f(`M${-r*1.6} ${r*1.6}H${r*1.6}V${F2(h)}Q0 ${F2(h-r*.3)} ${-r*1.6} ${F2(h)}z`,c); D.l(`M${-r*1.6} ${F2(h)}Q0 ${F2(h-r*.3)} ${r*1.6} ${F2(h)}`,Math.max(2,r*.17)) } })); D.l(el(x,y,r,r),4) };
const ojoT=(D,x,y,r,iris,c,S)=>{ if(S.det&&!S.atras){ D.v(el(x,y,r,r),'#f6f0dc',4.4,3,2); D.clip(el(x,y,r,r),()=>D.f(el(x,y,r*.74,r*.74),c)); D.l(el(x,y,r*.74,r*.74),2.4); if(!LJ)D.brillo(el(x-r*.24,y-r*.3,r*.2,r*.16),'#ffffff',.6); return } if(S.cz>=.93)return parpado(D,x,y,r,1,c);
  v2(D,el(x,y,r,r),'#f6f0dc',4.4,3,2); const px=x+(S.m?S.m[0]*r*.3:Math.sin(T*.9)*r*.16)+(S.p?r*.3:0), py=y+(S.m?S.m[1]*r*.3:0); D.k(px,py,r*(S.p?.6:.68),r*.68,iris); D.f(el(px+(S.p?r*.06:0),py,r*.2,r*.56),'#15101a'); if(!LJ)D.brillo(el(px-r*.34,py-r*.4,r*.2,r*.2),'#ffffff',.95); if(S.cz>.02)parpado(D,x,y,r,S.cz,c,S.p?8:0) };

// ── MANOS ── (x,y) muñeca, r grados (0 = dedos hacia abajo, 180 = hacia arriba), q ±1 lado del pulgar; f forma; pu pulgar 0–1
const DEDOS={ caida:[[-10,14,25],[-3.5,5,31],[3.5,-4,31],[10,-13,26]], abierta:[[-12,26,29],[-4.5,9,36],[4.5,-8,37],[12,-25,31]], puno:[[-11,2,10],[-3.8,0,12],[3.8,0,12],[11,-2,10]], indice:[[-11,2,9],[-3.8,0,11],[3.8,0,11],[10.5,-3,36]], plana:[[-10,4,25],[-3.5,2,30],[3.5,-1,30],[10,-4,26]], pinza:[[-11,2,10],[-3.8,-2,13],[4,-8,17],[10.5,2,27]] };
const mano=(D,x,y,r,q,c,f='caida',s=1,h={})=>D.g(`translate(${F2(x)} ${F2(y)}) scale(${q*s} ${s}) rotate(${F2(r)})`,()=>{ const dd=(d,w=13.5)=>gor(D,d,w,c), L=DEDOS[f];
  if(LJ&&!'abierta,indice'.includes(f)){ D.p(f==='caida'||f==='plana'?'M-17 -6H17L18 26Q12 46 0 46Q-14 46 -18 26z':'M-17 -6H17Q22 18 14 29Q0 35 -14 29Q-22 18 -17 -6z',c,5); D.l('M-6 26V38M5 26V38',2.4); D.p('M-19 -13H19V-3H-19z','#e2d4b4',3.4); return }
  for(const [dx,a,l] of L)dd(`M${dx} 10L${F2(dx-Math.sin(a*GR)*l)} ${16+l}`);
  const pu=h.pu??1, dentro=f==='puno'?'M14 3Q22 16 6 21':f==='indice'?'M14 3Q22 14 5 19':f==='abierta'&&pu<.45?`M14 3Q${F2(20+pu*10)} 14 ${F2(-5+pu*40)} ${F2(17+pu*8)}`:0;
  if(!dentro)dd(f==='abierta'?`M11 4Q24 ${F2(12-pu*8)} ${F2(20+17*pu)} ${F2(26-13*pu)}`:f==='plana'?'M13 2Q24 8 27 20':f==='pinza'?'M13 2Q24 18 12 38':'M13 2Q25 12 22 26',13);
  D.v('M-16 -9H16Q19 10 12 19Q0 25 -12 19Q-19 10 -16 -9z',c,5,4,3); if(dentro)dd(dentro,12.5); if(f==='puno'||f==='indice')D.l(f==='puno'?'M-7.5 20v7M0 21v7M7.5 20v7':'M-7.5 20v6M0 21v6',2);
  D.v('M-19 -13H19V-3H-19z','#e2d4b4',4,3,2);
  if(h.polvo){ const [X,Y]=[12.4,54]; if(h.polvo==='agua'){ D.brillo(el(X,Y-3,8,9),'#bfe6f4',.75); D.p(`M${X-1} ${Y+2}q-9 13 0 17q9 -4 0 -17z`,'#a9d8ea',2.6) } else { for(const [a,b,k] of[[-3,-2,3.6],[3.6,-1,3.3],[0,3,3.8],[-5.5,3,2],[5.6,4,2]])D.k(X+a,Y+b,k+1.6,k+1.4); for(const [a,b,k] of[[-3,-2,3.6],[3.6,-1,3.3],[0,3,3.8],[-5.5,3,2],[5.6,4,2]])D.k(X+a,Y+b,k,k*.9,'#b9b2a4'); for(let i=0;i<5;i++){ const u=(T*.35+i*.2)%1; D.brillo(el(X+Math.sin(i*2.4+T)*12,Y-u*34+6,2,2),'#d8d0c0',.9*(1-u)) } } } });

// ── COSAS QUE LLEVAN ──
const correa=(D,p)=>{ D.l(p,6); D.l(p,2.6,'#8a5a3a') };
const camF=(D,x,y,fl=0)=>D.g(`translate(${F2(x)} ${F2(y)})`,()=>{ v2(D,'M-34 -22h68v44h-68z','#3a3640',5,5,5); v2(D,'M-12 -31h24v10h-24z','#5a5562',4,2,2); v2(D,el(0,0,18,18),'#1c1922',4.4,3,3); D.k(0,0,10,10,'#c8443a'); if(!LJ)D.brillo(el(-3,-4,3.6,3),'#ffffff',.9); v2(D,'M17 -19h12v8h-12z',fl?'#ffffff':'#ffe9a8',2.8,1,1); if(fl)destello(D,23,-15,fl) });
const camP=(D,x,y,fl=0,r=0)=>D.g(`translate(${F2(x)} ${F2(y)}) rotate(${r})`,()=>{ v2(D,'M-15 -22h28v44h-28z','#3a3640',5,4,5); v2(D,'M-8 -31h17v10h-17z','#5a5562',4,2,2); v2(D,'M13 -15h12v30h-12z','#2a2731',4.2,2,4); v2(D,'M25 -18h9v36h-9z','#1c1922',4.2,2,4); D.f(el(35,0,3.4,12),'#c8443a'); D.l('M-9 -10h12M-9 -3h12',2.2,'#5a5562'); if(fl)destello(D,20,-24,fl) });
const destello=(D,x,y,k)=>{ if(D.tinta){ let s=''; for(let i=0;i<10;i++){const a=i*36*GR;s+=`M${F2(x+Math.cos(a)*22)} ${F2(y+Math.sin(a)*22)}L${F2(x+Math.cos(a)*(40+(i%2)*22))} ${F2(y+Math.sin(a)*(40+(i%2)*22))}`} return D.l(s,4) } const r=210*k; C.save(); const g=C.createRadialGradient(x,y,0,x,y,r+1); g.addColorStop(0,`rgba(255,255,255,${k})`); g.addColorStop(.3,`rgba(255,255,255,${.6*k})`); g.addColorStop(1,'rgba(255,255,255,0)'); C.fillStyle=g; C.fillRect(x-r,y-r,2*r,2*r); C.restore(); let d=''; for(let i=0;i<16;i++){ const a=i*Math.PI/8+.2, q=i%2?16:(i%4?62:96)*k; d+=(i?'L':'M')+F2(x+Math.cos(a)*q)+' '+F2(y+Math.sin(a)*q) } D.f(d+'z','#ffffff') };
const libro=(D,x,y,r=6,k=1)=>D.g(`translate(${F2(x)} ${F2(y)}) rotate(${r}) scale(${k} 1)`,()=>{ v2(D,'M-32 -24L0 -17L32 -24V24L0 31L-32 24z','#f3eee1',4.8,3,3); D.l(LJ?'M0 -17V31':'M0 -17V31M-25 -11l18 4M-25 -1l18 4M-25 9l18 4M25 -11l-18 4M25 -1l-18 4M25 9l-18 4',2) });
const maleta=(D,x,y,c='#8a5a34')=>D.g(`translate(${F2(x)} ${F2(y)})`,()=>{ D.v('M-15 2Q-15 -16 0 -16Q15 -16 15 2H8Q8 -9 0 -9Q-8 -9 -8 2z','#3d2a22',3.6,0,0); v2(D,'M-48 0H48V62H-48z',c,6,8,6); D.p('M-32 0h11v62h-11zM21 0h11v62h-11z',osc(c,.42),3.2); v2(D,'M-14 18l22 -4l3 16l-22 4z','#e8dcc0',2.6,1,1); D.p(el(4,46,7,7),'#c8443a',2.4) });
const lista=(D,x,y,r=-4)=>D.g(`translate(${F2(x)} ${F2(y)}) rotate(${r})`,()=>{ v2(D,'M-24 -34H24V38H-24z','#f3eee1',4.6,4,3); v2(D,'M-9 -41h18v11h-18z','#8a8f9c',3,1,1); D.l('M-15 -20h30M-15 -9h30M-15 2h22M-15 13h30M-15 24h18',2.4) });
const jabon=(D,x,y,r=0)=>D.g(`translate(${F2(x)} ${F2(y)}) rotate(${r})`,()=>{ v2(D,'M-19 -11Q-19 -15 -14 -15H9Q9 -7 15 -6Q14 1 20 2V10Q19 14 14 14H-14Q-19 14 -19 10z','#cdb8e6',4.2,4,3); D.l('M-10 -1h12M-7 5h9',2,'#8f74bd'); D.brillo('M-13 -10h12','#ffffff',.9,2.6) });
const papelJ=(D,x,y)=>D.g(`translate(${F2(x)} ${F2(y)})`,()=>{ v2(D,'M-24 -8L-12 -13L0 -8L12 -13L24 -7L20 9L6 6L-6 11L-20 7z','#e8e0f2',3.8,2,2); D.l('M-12 -13l2 20M12 -13l-3 20',1.8) });
const TOA='#efe9da', TOB='#c9bfa8';
const animalT=(D,x,y,s,que='elefante')=>D.g(`translate(${F2(x)} ${F2(y)}) scale(${s})`,()=>{ const v=(d,w=4.6,a=4,b=4)=>D.v(d,TOA,w,a,b), r='M'; const CEN='#a4424c', pasa=(X,Y)=>{ D.k(X,Y,4,4); D.k(X-1.2,Y-1.4,1.2,1.2,'#ffffff') };
  if(que==='elefante'){ v('M-50 -4Q-52 -38 -14 -40Q20 -42 24 -10L24 30H6L4 10H-24L-26 30H-46z'); D.l('M-50 -6q-10 4 -8 16',2.6); D.l('M-45 17h17M-45 22h17M6 17h17M6 22h17',2.4,CEN); D.l('M-36 -30q10 14 6 34M-14 -34q8 14 4 34',2,TOB); v('M14 -44Q46 -52 54 -26Q60 -2 66 4Q74 6 74 -6L82 -6Q84 16 66 16Q50 14 44 -2Q20 2 14 -14z'); D.l('M47 -14l8 -3M51 -4l7 -4M59 7l3 -6',2.2,TOB); v('M12 -48Q-16 -54 -18 -24Q-14 2 12 -6Q24 -26 12 -48z',4.6,3,3); D.l('M4 -40q-14 4 -12 22M12 -36q-10 8 -8 24',2,TOB); pasa(38,-30) }
  else if(que==='perro'){ v('M-46 0Q-46 -28 -14 -28H12Q26 -20 24 6V30H8V12H-24V30H-42z'); D.l('M-46 -10Q-62 -20 -58 -36',9); D.l('M-46 -10Q-62 -20 -58 -36',4.4,TOA); D.l('M-32 -24q8 12 4 28M-8 -26q8 12 4 28',2,TOB); D.l('M-41 18h16M-41 23h16M9 18h14M9 23h14',2.4,CEN); v('M6 -52Q34 -62 44 -42L64 -34Q68 -22 54 -18Q26 -8 8 -22z'); v('M12 -54Q-8 -46 -4 -16Q8 -10 14 -26z',4,2,2); D.k(63,-32,4.4,3.8); pasa(34,-40) }
  else if(que==='conejo'){ v('M-34 30Q-46 -10 -6 -14Q32 -12 28 30z'); v('M-10 -40Q-30 -78 -14 -84Q2 -80 2 -44z'); v('M6 -42Q10 -82 26 -80Q36 -70 18 -36z'); v('M-20 -26Q-18 -48 4 -48Q28 -48 28 -26Q26 -6 4 -6Q-18 -6 -20 -26z'); D.l('M-14 -76q4 14 8 28M24 -72q-8 14 -12 28M-22 6q20 10 40 0',2,TOB); D.l('M-36 18Q-4 24 28 18M-36 23Q-4 29 28 23',2.4,CEN); D.l('M8 -20l5 0M10 -20v5',2.6); pasa(-3,-28); pasa(18,-28); v(el(-34,20,9,9),4) }
  else { v('M-52 8Q-54 -22 -20 -16Q10 -12 34 6Q40 26 14 30H-34Q-50 28 -52 8z'); D.l('M-44 6q24 -12 44 6M-36 16q18 -10 34 4M-20 24q12 -8 24 0',2,TOB); D.l('M-49 -2Q-36 -9 -22 -9M-49 3Q-36 -4 -20 -4',2.4,CEN); v('M14 8Q40 0 28 -26Q18 -50 40 -58Q58 -60 60 -44L74 -38L58 -34Q48 -44 44 -36Q56 -8 42 18Q28 30 14 8z',4.6,-3,3); pasa(50,-46) } });

// ── LA MALETA MARRÓN GRANDE ── 1 m de alto (174), 118 de ancho, 50 de canto; base en (0,0). MM(…) en unidades de figura
const cantos=(D,x0,x1,y0,y1,s=22)=>{ for(const [x,y,a,b] of[[x0,y0,1,1],[x1,y0,-1,1],[x0,y1,1,-1],[x1,y1,-1,-1]]){ v2(D,`M${x} ${y+b*s}V${y+b*7}Q${x} ${y} ${x+a*7} ${y}H${x+a*s}L${x+a*(s-6)} ${y+b*9}Q${x+a*10} ${y+b*10} ${x+a*9} ${y+b*(s-6)}z`,'#b7bac4',3.8,2,2); if(!LJ){ D.k(x+a*7,y+b*7,2,2); D.brillo(`M${x+a*4} ${y+b*(s-8)}V${y+b*8}`,'#ffffff',.6,2) } } };
const CUERO='#7c4a2b';
const MM=(D,o={})=>{ const pe=o.pesa??0, ro=(o.respira??0)*Math.sin(T*1.7)*2.2, b=pe*5+ro, mo=o.moja??0, ab=c01(o.ab??0);
  if(!D.tinta&&!o.sinSombra){ D.brillo(el(6,0,(o.canto?36:70)+pe*8,7+pe*3),'#170b2b',.32+pe*.12);  }
  if(mo>.02&&!o.sinSombra){ D.p(`M${-40-mo*70} 4Q${-60-mo*70} -5 ${-20-mo*40} -6H${30+mo*50}Q${70+mo*70} -4 ${44+mo*66} 6Q${20+mo*20} 16 -10 ${9+mo*4}Q${-30-mo*30} 14 ${-40-mo*70} 4z`,'#7fa6b8',3); D.brillo(`M${-20-mo*40} 1H${10+mo*20}`,'#ffffff',.7,3) }
  if(o.canto){ D.v('M-10 -172Q-10 -190 0 -190Q10 -190 10 -172H4Q4 -182 0 -182Q-4 -182 -4 -172z','#33231c',3.4,0,0); D.v(`M-25 -164Q-25 -172 -17 -172H17Q25 -172 25 -164Q${F2(25+b)} -86 25 -8Q25 -2 19 -2H-19Q-25 -2 -25 -8Q${F2(-25-b)} -86 -25 -164z`,CUERO,6,9,6); D.v('M-5 -172h10V-2h-10z','#5a5562',3,2,0); D.l('M0 -170V-4',2.2); for(const y of[-140,-44])v2(D,`M-9 ${y}h18v16h-18z`,'#c9ccd4',3.4,2,2); D.l('M-17 -150V-24M17 -150V-24',2,'#4f2d1b'); if(mo)D.clip('M-25 -172H25V-2H-25z',()=>D.brillo(`M-30 0V${-12-mo*52}Q-14 ${-24-mo*60} -2 ${-13-mo*50}Q12 ${-6-mo*46} 30 ${-18-mo*54}V0z`,'#1c1530',.5)); cantos(D,-25,25,-172,-2,17); gotM(D,mo,25); return }
  D.v('M-24 -172Q-24 -194 0 -194Q24 -194 24 -172H15Q15 -184 0 -184Q-15 -184 -15 -172z','#33231c',4,0,0); v2(D,'M-27 -177h9v7h-9zM18 -177h9v7h-9z','#b7bac4',2.8,1,1);
  const caja=`M-59 -162Q-59 -172 -49 -172H49Q59 -172 59 -162Q${F2(59+b)} -86 59 -12Q59 -2 49 -2H-49Q-59 -2 -59 -12Q${F2(-59-b)} -86 -59 -162z`;
  const tapa=()=>{ D.v(caja,CUERO,6.4,13,8); if(!LJ){ D.l('M-48 -148V-26M48 -148V-26M-34 -161H34M-34 -13H34',2,'#4f2d1b'); D.brillo('M-44 -128q3 40 0 74M-20 -150q14 -5 30 -3M20 -60q12 -4 18 -14M-30 -96l14 -6M4 -34l16 4','#c08a5c',.55,2.4) }
    v2(D,'M-59 -128H59V-114H-59zM-59 -60H59V-46H-59z','#573420',3.8,0,4); for(const y of[-121,-53]){ v2(D,`M35 ${y-13}h25v26h-25z`,'#c9ccd4',4,3,3); D.p(`M42 ${y-6}h11v12h-11z`,'#8a8f9c',2.6); D.p(`M-14 ${y-10}h17v20h-17z`,null,3.4,'#c9a24a') }
    if(mo)D.clip(caja,()=>{ D.brillo(`M-64 0V${-14-mo*56}Q-44 ${-26-mo*62} -24 ${-15-mo*52}Q-8 ${-6-mo*46} 8 ${-18-mo*58}Q24 ${-30-mo*66} 38 ${-16-mo*50}Q50 ${-8-mo*42} 64 ${-14-mo*48}V0z`,'#1c1530',.5); D.brillo(`M-50 -8V${-20-mo*30}M-8 -8V${-12-mo*24}M30 -8V${-18-mo*36}`,'#a9d8ea',.6,2.6) }); cantos(D,-59,59,-172,-2) };
  if(ab<=.01){ tapa(); D.g('translate(-21 -176) rotate('+F2(8+Math.sin(T*1.1)*3)+')',()=>{ D.l('M0 0q-8 10 -6 18',2.4); v2(D,'M-14 18h17v24h-17z','#e8dcc0',3,2,2); D.l('M-10 26q3 -4 5 0t5 0M-10 33q4 -3 9 0',1.8) }); gotM(D,mo,59); return }
  // abierta: la caja de frente y la tapa hacia la izquierda
  D.v(caja,CUERO,6.4,0,0); const hueco='M-49 -162H49V-12H-49z'; D.f(hueco,'#b59a6c'); D.clip(hueco,()=>{ D.f('M-49 -162H49V-150H-38V-12H-49z','#6f5a3c'); if(!LJ)for(let i=0;i<7;i++)D.l(`M${-30+i*14} -150V-12`,1.8,'#a0865a');
    const d=o.dentro??'vacia'; if(typeof d==='function')D.g('translate(5 -81)',()=>d(D)); else if(d==='toallas'||d==='cisne'){ const n=d==='cisne'?5:6; for(let i=0;i<n;i++)for(const q of[0,1])D.v(rr(-35+q*42,-34-i*(d==='cisne'?17:20),40,d==='cisne'?17:20,7),i%3===1&&q?'#dfe6e2':'#efe9da',3.4,3,4); D.v(rr(-32,d==='cisne'?-112:-106,34,44,10),'#b8443c',4,4,4); D.v('M-21 -114h12v9h-12z','#e8dcc0',3,1,1); D.v(el(24,-92,16,16),'#d9b45a',4,3,3); D.k(24,-92,11,11,'#f6f0dc'); const a=o.parado?.6:T*1.2; D.l(`M24 -92L24 -100M24 -92L${F2(24+Math.cos(a)*7)} ${F2(-92+Math.sin(a)*7)}`,2.4); D.l('M14 -106l-4 -5M34 -106l4 -5',3.4); if(d==='cisne')animalT(D,-2,-122,.55,'cisne') } }); D.l(hueco,4.4); v2(D,'M50 -134h9v22h-9zM50 -66h9v22h-9z','#c9ccd4',3.4,1,1); cantos(D,-59,59,-172,-2,18);
  const f=Math.cos(ab*Math.PI); if(f>.03)D.g(`translate(-59 0) scale(${F2(f*100)/100} 1) translate(59 0)`,tapa); else if(f<-.03)D.g(`translate(-59 0) scale(${F2(f*100)/100} 1) translate(59 0)`,()=>{ D.v(caja,CUERO,6.4,0,0); D.v('M-49 -162H49V-12H-49z','#c4aa7c',4.4,-8,6); if(!LJ)for(let i=0;i<7;i++)D.l(`M${-40+i*14} -160V-14`,1.8,'#b0966a'); D.v('M-41 -76H41V-20H-41z','#d8c49a',4,0,0); D.clip('M-41 -76H41V-20H-41z',()=>{ let s=''; for(let i=-3;i<14;i++)s+=`M${-48+i*10} -78l58 60M${-48+i*10} -18l58 -60`; if(!LJ)D.l(s,1.5,'#7a6242') }); D.l('M-41 -76H41',5,'#7a6242'); cantos(D,-59,59,-172,-2,18) }); else D.v('M-64 -172h9V-2h-9z',CUERO,5,2,2); gotM(D,mo,59) };
const gotM=(D,k,w)=>{ if(k<.15)return; for(let i=0;i<4;i++){ const u=(T*.8+i*.27)%1; D.p(`M${F2(-w+8+i*(w*.6))} ${F2(-10+u*8)}q-3 5 0 7q3 -2 0 -7z`,'#a9d8ea',1.8) } };

// ── SOMBREROS Y COSAS DE TURISTA ──
const sombreroC=(D,t,c)=>{ if(t==='bombin'){ D.v('M-66 4Q-62 -12 0 -10Q62 -12 66 4Q40 16 0 14Q-40 16 -66 4z',c,6.4,5,4); D.v('M-42 -2Q-46 -56 0 -58Q46 -56 42 -2Q0 -10 -42 -2z',cla(c,.12),6.4,10,4); D.v('M-42 -2Q0 -11 42 -2L42 -15Q0 -24 -42 -15z',osc(c,.45),3.4,0,0) }
  else if(t==='paja'){ D.v('M-88 4Q0 -14 88 4Q60 18 0 17Q-60 18 -88 4z','#e0bd72',6.4,6,4); D.v('M-46 0V-36Q0 -46 46 -36V0Q0 -10 -46 0z','#ecd08c',6.4,10,3); D.v('M-46 0Q0 -11 46 0V-15Q0 -25 -46 -15z','#3f5878',3.4,0,0); if(!LJ)D.l('M-70 3q30 -8 52 -8M20 -5q30 1 50 8M-34 -28q30 -7 66 -1',2,'#b08c48') }
  else if(t==='boina'){ D.v('M-66 -2Q-78 -34 -8 -40Q66 -42 62 -8Q40 8 0 6Q-50 8 -66 -2z',c,6.4,8,6); D.l('M-8 -40q-2 -10 5 -14',5); D.brillo('M-46 -22q14 -10 34 -10',"#ffffff",.4,4) }
  else if(t==='gorro'){ D.v('M-40 2Q-44 -52 0 -56Q44 -52 40 2z',c,6,8,4); if(!LJ)D.l('M-22 -8Q-24 -40 -8 -52M0 -8V-54M22 -8Q24 -40 8 -52',2.2,osc(c,.3)); D.v('M-46 -6Q0 -18 46 -6V10Q0 -2 -46 10z','#efe6d0',5,3,3); D.v(el(0,-62,13,12),'#efe6d0',5,3,3) }
  else { D.v('M-92 6Q0 -20 92 6Q60 22 0 20Q-60 22 -92 6z',osc(c,0),6.4,6,4); D.v('M-44 0Q-46 -48 0 -50Q46 -48 44 0Q0 -12 -44 0z',c==='#c8323a'?'#dc444a':cla(c,.12),6.4,10,4); D.v('M-44 0Q0 -13 44 0L43 -14Q0 -26 -43 -14z','#f3e6c8',3.4,2,2) } };
const SOM=[['fedora','#c8323a'],null,['bombin','#33303c'],null,['paja'],['boina','#4a5f94']];
const gafa=(D,x,y,a,b,c='#1c1922')=>{ D.v(el(x,y,a,b),c,5,3,3); D.brillo(`M${x-a*.5} ${y+b*.1}L${x-a*.05} ${y-b*.6}`,'#ffffff',.7,3.4) };
const bufanda=(D,y,w,c,v)=>{ const c2=cla(c,.6); const d=`M${-w} ${y-9}Q0 ${y-1} ${w} ${y-9}Q${w+7} ${y+6} ${w-3} ${y+14}Q0 ${y+24} ${-w+3} ${y+14}Q${-w-7} ${y+6} ${-w} ${y-9}z`, x=v==='P'?-w*.5:v==='E'?w*.2:-w*.62, k=Math.sin(T*1.3)*3, L=74, t=`M${x-11} ${y+10}L${F2(x-14+k)} ${y+L}H${F2(x+12+k)}L${x+11} ${y+12}z`; D.v(t,c,5,4,3); D.clip(t,()=>D.l(`M${x-20} ${y+32}h40M${x-20} ${y+54}h40`,8,c2)); let s=''; for(let i=0;i<4;i++)s+=`M${F2(x-11+k+i*7)} ${y+L}v9`; D.l(s,3); D.v(d,c,5.4,5,5); D.clip(d,()=>D.l(`M${-w*.55} ${y-12}l6 34M${w*.1} ${y-12}l2 38M${w*.7} ${y-12}l-4 32`,7,c2)); D.l(d,5) };
const sombrilla=(D,x,y,r,c)=>D.g(`translate(${F2(x)} ${F2(y)}) rotate(${r})`,()=>{ D.l('M0 96V-128',9); D.l('M0 96V-128',3.6,'#cfc4a4'); D.v('M-7 -118Q-20 -40 -14 40Q0 52 14 40Q20 -40 7 -118Q0 -126 -7 -118z',c,5.4,6,3); D.p('M-3 -120Q-7 -40 -5 45Q0 47 5 45Q7 -40 3 -120z','#f3eee1',2.6); D.l('M-17 4q17 8 34 0',5,'#573420') });
const mochilaE=(D,y,c,k=1)=>D.g(`translate(0 ${y}) scale(${k})`,()=>{ D.v('M-42 -40Q-42 -56 0 -56Q42 -56 42 -40Q48 20 42 48Q0 58 -42 48Q-48 20 -42 -40z',c,6,10,7); D.v('M-46 -62Q-46 -72 -36 -72H36Q46 -72 46 -62Q46 -50 36 -50H-36Q-46 -50 -46 -62z','#d9c9a0',5,3,5); D.l('M-20 -71v20M20 -71v20',4,'#573420'); D.v('M-30 0H30V38Q0 44 -30 38z',osc(c,.16),4.4,5,4); D.v('M-42 -40Q0 -22 42 -40L40 -14Q0 0 -40 -14z',osc(c,.08),4.4,0,4); v2(D,'M-6 -12h12v16h-12z','#c9ccd4',3,1,1); D.l('M-22 10h44',2.2) });
const mochilaP=(D,c,k=1)=>D.g(`scale(${k})`,()=>{ D.v('M4 -52Q-34 -54 -40 -26Q-48 14 -36 44Q-12 52 6 46z',c,6,-6,7); D.v(el(-16,-62,13,12),'#d9c9a0',5,3,4); D.l('M-16 -69a7 7 0 1 0 6 8',2.4,'#8a7a54'); D.v('M-40 0Q-58 4 -54 34Q-46 42 -36 38z',osc(c,.16),4.4,-3,4); D.l('M-34 -20Q-14 -12 5 -18',3) });
const burb=(D,x,y,k)=>{ const n=Math.round((LJ?6:12)*k); for(let i=0;i<n;i++){ const u=(T*.23+i*.381)%1, r=(3+((i*7)%5)*1.9)*Math.min(1,u*6), X=x+Math.sin(i*2.1)*46+Math.sin(T*1.5+i*1.9)*12, Y=y-u*210; const a=u>.9?(1-u)*10:1; if(D.tinta){D.l(el(X,Y,r,r),2.6);continue} D.brillo(el(X,Y,r,r),'#e6f4ff',.28*a); D.brillo(el(X,Y,r,r),'#ffffff',.85*a,2.2); if(!LJ)D.brillo(el(X-r*.35,Y-r*.35,r*.22,r*.22),'#ffffff',a) } };
const goteo=(D,k,w,y0)=>{ for(let i=0;i<Math.round(9*k);i++){ const u=(T*.7+i*.37)%1, x=Math.sin(i*2.6)*w; D.p(`M${F2(x)} ${F2(y0+u*(-y0-6))}q-4 7 0 10q4 -3 0 -10z`,'#a9d8ea',2) } };

// ── LAS CABEZAS ── en las coordenadas de la lámina (el cuello en y ≈ −350; el nudo, −234). S: v vista F|P|E, L luz, cz párpado, m mirada, gi giro del cuello (los tentáculos siguen colgando), o opciones
const cuelga=(D,S,x,y,a,c,L,w,w1,col,k)=>te(apaga(D,(1-S.L)*.65),x,y,a-S.gi*.86,c*(1-Math.abs(S.gi)/220),L,w,w1,col,k);
const CAB={
 medusa(D,S,K){ const {v,o}=S; D.g(`translate(0 ${-S.kk*40})`,()=>D.v('M-14 -368H14V-336H-14z',mz(K.r,'#4a1a3a',.4),4.6,4,2)); if(S.bufanda)S.bufanda(D);
  const TT=[[-52,100,-60,88,15,0],[52,80,60,88,15,1],[-34,98,40,108,17,2],[34,82,-40,108,17,3],[-14,94,-34,92,16,4],[14,86,34,98,16,5],[0,90,20,74,14,6]]; for(const [x,a,c,L,w,p] of LJ?TT.slice(0,6):TT)cuelga(D,S,v==='P'?x*.94:x,-384,a+(v==='P'?6:0)+S.an*8,c,L*(v==='E'?.94:1),w,7.5,K.q,{su:x<0?1:-1,ph:p*1.3,cs:K.v});
  const b=Math.sin(T*1.4)*3, D1=apaga(D,1-S.L); const cam=`M${F2(-70-b)} -378Q-78 -470 0 -474Q78 -470 ${F2(70+b)} -378Q58 -366 46 -378Q34 -364 22 -377Q10 -363 0 -377Q-10 -363 -22 -377Q-34 -364 -46 -378Q-58 -366 ${F2(-70-b)} -378z`;
  D1.v(cam,K.p,7,14,6); if(S.L>.05){ D1.brillo('M-52 -390Q-54 -456 0 -459Q54 -456 52 -390Q0 -374 -52 -390z',K.n,.55*S.L); if(v==='E')for(const q of[46,36,26])D1.brillo(el(0,-420,q,q*.8),'#fff0b8',.2*S.L); else D1.brillo(el(v==='P'?16:0,-418,28,26),'#fff0b8',(v==='P'?.5:.75)*S.L) } if(!LJ)D1.l(v==='P'?'M-44 -384Q-48 -440 -14 -465M-14 -384Q-16 -436 0 -468M16 -384Q24 -440 8 -468':'M-30 -384Q-34 -440 -8 -464M30 -384Q34 -440 8 -464M-46 -384Q-50 -430 -30 -456M46 -384Q50 -430 30 -456',2.4,K.w);
  const vivo=Math.max(.12,Math.min(1,1.6+Math.sin(T*.8)*1.2)), ab=Math.min(o.fijo||S.cz>0?1:v==='P'?Math.max(.68,vivo):vivo,1-S.cz), h=25*ab, mx=S.m?S.m[0]*17:Math.sin(T*.7)*7-6, my=S.m?S.m[1]*7:0;
  if(v==='F'){ if(S.cz>.9){ D1.v('M-41 -418Q0 -452 41 -418Q0 -386 -41 -418z',mz(K.p,K.w,.28),5.4,4,3); D1.l('M-41 -418Q0 -388 41 -418',5); D1.l('M-25 -405l-6 9M-9 -399l-2 11M9 -399l2 11M25 -405l6 9',3); D1.l('M-26 -430Q0 -440 26 -430',2.2,K.w) } else {
    const g=`M-40 -416Q0 ${F2(-416-h*1.7)} 40 -416Q0 ${F2(-416+h*1.5)} -40 -416z`; D1.v(g,K.e,5.4,4,3); if(ab>.25)D1.clip(g,()=>{ D1.f(el(mx,-417+my,16,18),K.i); D1.f(`M${F2(mx)} ${F2(-435+my)}Q${F2(mx+6.5)} ${-416+my} ${F2(mx)} ${F2(-399.5+my)}Q${F2(mx-6.5)} ${-416+my} ${F2(mx)} ${F2(-435+my)}z`,'#15101a'); if(!LJ)D1.l('M-32 -416q8 -1 12 -5M31 -417q-7 0 -10 5M-26 -411q5 1 8 4',1.8,K.vn) }); if(ab>.25)D1.l(g,5.4); if(ab<.8&&S.cz>0)D1.l(`M-38 -424Q0 ${F2(-432-h*.9)} 38 -424`,2.6,K.w) } }
  if(v==='P'){ if(S.cz>.9){ D1.v('M18 -420Q44 -446 72 -432Q80 -414 70 -398Q42 -392 18 -420z',mz(K.p,K.w,.28),5.4,4,3); D1.l('M18 -420Q42 -394 72 -402',5); D1.l('M38 -403l-1 11M52 -398l4 10M65 -400l8 7',3) } else { const up=-420-26*ab, lo=-416+23*ab, g=`M16 -418Q42 ${F2(up-8)} 72 ${F2(up+10)}Q${F2(78+7*ab)} -418 72 ${F2(lo-4)}Q42 ${F2(lo+2)} 16 -418z`; D1.v(g,K.e,5.4,3,3); D1.clip(g,()=>{ const X=67+(S.m?S.m[0]*4:Math.sin(T*.7)*2), Y=-417+my; D1.f(el(X,Y,11,18),K.i); D1.f(el(X+4,Y,3.4,16),'#15101a'); D1.l('M22 -417q9 -1 14 -6M28 -411q8 0 12 4',1.8,K.vn) }); D1.l(g,5.4) } }
  if(!LJ)D1.brillo('M-56 -430Q-48 -456 -26 -464','#ffffff',.8,5);
  const t=o.sombrero===0?null:SOM[S.t]; if(S.x.gafas&&v!=='E'){ if(v==='F'){ D.l('M-70 -424H70',5); gafa(D,0,-416,37,25,'#2a2440') } else { D.l('M-66 -424L52 -420',5); D.v('M46 -444Q84 -446 82 -418Q80 -390 52 -392Q40 -418 46 -444z','#2a2440',5,3,3); D.brillo('M58 -416L66 -434','#ffffff',.7,3.4) } } else if(S.x.gafas)D.l('M-72 -424H72',5);
  if(t)D.g('translate(-4 -462) rotate(-7)',()=>sombreroC(D,t[0],t[1])); else if(S.x.gorro)D.g('translate(-2 -462) rotate(-5) scale(1.12 1)',()=>sombreroC(D,'gorro',TELA[(S.t+1)%6])) },
 largo(D,S,K){ const {v,o}=S, P=v==='P', dn=S.cz>.9?1:0, D1=apaga(D,1-S.L); if(S.bufanda)S.bufanda(D);
  for(const [x,a,c,L,p] of[[-20,108,-62,96,0],[20,72,62,96,1],[-9,96,40,116,2],[9,84,-40,116,3],[0,90,18,88,4]])cuelga(D,S,x,-384,a+(P?5:0)+S.an*7,c,L,14,7,K.q,{su:x<0?1:-1,ph:p*1.3,cs:K.v});
  const tallo=([x,y,a,c,L],cap)=>{ const q=Math.cos(a*GR)<0?-1:1; if(dn)a=(q<0?118:62)-S.gi*.8,c*=-.4; const e=te(D1,x,y,a,c,L,13,10,K.q,{ph:x+y,am:9,cap}); ojoT(D1,e[0],e[1],14,K.i[0],K.p,S) };
  const cuerpo=()=>D1.g(P?'rotate(-5 0 -390)':'',()=>{ D1.v('M-32 -378Q-40 -420 -28 -458Q-38 -520 0 -548Q38 -520 28 -458Q40 -420 32 -378Q0 -364 -32 -378z',K.p,7,12,6); if(S.L>.05)D1.brillo('M-20 -388Q-26 -424 -17 -458Q-24 -508 0 -530Q24 -508 17 -458Q26 -424 20 -388Q0 -380 -20 -388z',cla(K.p,.5),.3*S.L); if(!LJ)D1.brillo('M-20 -470Q-24 -512 -4 -530','#ffffff',.65,5); if(v!=='E')D1.l(P?'M8 -440q12 5 24 -3M7 -424q14 5 27 -3M8 -408q12 4 24 -3':'M-12 -440q12 6 24 0M-14 -424q14 6 28 0M-11 -408q11 5 22 0',2.6,K.w); else if(!LJ)D1.l('M0 -520Q-3 -460 0 -392M-13 -500Q-18 -470 -14 -446M13 -500Q18 -470 14 -446',2.4,K.w);
    if(S.x.gafas){ if(v==='F'){ D.l('M-31 -482H31',5); gafa(D,-14,-479,13,11); gafa(D,14,-479,13,11) } else if(P){ D.l('M-30 -486L22 -480',5); gafa(D,22,-479,9,12) } else D.l('M-31 -482H31',5) }
    if(S.x.gorro)D.g('translate(0 -508) scale(.74 .84)',()=>sombreroC(D,'gorro',TELA[(S.t+1)%6])) });
  if(P){ tallo([14,-458,-58,20,50]); tallo([14,-420,-4,-46,46]); cuerpo(); tallo([2,-448,-6,-20,46],1); tallo([0,-402,18,-10,38],1) } else { for(const q of[[-24,-452,196,-40,40],[24,-452,-26,30,34],[-26,-410,172,-24,30],[26,-410,8,24,30]])tallo(q); cuerpo() } },
 nudo(D,S,K){ const {v,o}=S, P=v==='P', dn=S.cz>.9, D1=apaga(D,1-S.L); if(S.bufanda)S.bufanda(D);
  const TJ=P?[[212,-24,104],[180,-14,92],[244,-16,122],[-6,14,96],[272,-10,146],[-34,14,112],[-62,10,130]]:[[184,-14,100],[-4,14,100],[212,-16,116],[-32,16,116],[240,-12,134],[-60,12,134],[270,8,150]]; let alto;
  const tj=(q,i,cap)=>{ let [a,c,L]=q; const X=Math.cos(a*GR)*30,Y=-272+Math.sin(a*GR)*22; if(dn){ const l=Math.cos(a*GR)<-.02||(i===6&&!P)?-1:1; a=(l<0?200+i*5:-20-i*5); c=(l<0?-1:1)*(100+i*4); L*=.82 } a-=S.gi*.5; const e=te(D1,X,Y,a,c,L,24,12,i%2?K.p:K.t,{su:i%2?1:-1,ph:i*1.7,am:dn?3:10,cs:K.v,cap}); ojoT(D1,e[0],e[1],i%3?14:17,K.i[i%2],K.p,S); if(i===(P?4:6))alto=e };
  TJ.forEach((q,i)=>{ if(!P||i<5)tj(q,i) }); const barba=()=>{ for(const [x,a,c,L] of[[-34,106,-60,64],[34,74,60,64],[-16,96,50,78],[16,84,-50,78],[0,90,24,60]])cuelga(D,S,P?x*.9+8:x,-252,a+S.an*8,c,L,19,8,K.q,{su:x<0?1:-1,ph:x,cs:K.vq}) }; if(v==='E')barba();
  D1.v('M-52 -262Q-60 -314 0 -318Q60 -314 52 -262Q44 -222 0 -220Q-44 -222 -52 -262z',K.p,7,13,6); if(S.L>.05)D1.brillo('M-40 -262Q-46 -304 0 -307Q46 -304 40 -262Q32 -234 0 -232Q-32 -234 -40 -262z',cla(K.p,.5),.28*S.L); if(v!=='E')barba(); else if(!LJ)D1.l('M-30 -300Q-20 -270 -28 -244M0 -306V-240M30 -300Q20 -270 28 -244',2.6,K.r);
  const o0=S.cz>.9?.36:(1+Math.sin(T*1.8)*.08)*(o.boca!=null?.45+o.boca*.75:1); if(v!=='E')D1.g(P?'translate(43 0) scale(.5 1)':'',()=>{ const o=o0; D1.v(el(0,-272,31*o,26*o),K.b2,5,0,0); if(S.cz>.9)D1.l('M-7 -278L7 -266M7 -278L-7 -266M0 -281V-263',3); else { D1.k(0,-272,15*o,12*o,'#1c0a14'); for(let i=0;i<12;i++){ const a=i*Math.PI/6,c=Math.cos(a),n=Math.sin(a),R=28*o,q=15*o; D1.f(`M${F2(c*R-n*5.5)} ${F2(-272+n*R*.84+c*5.5)}L${F2(c*q)} ${F2(-272+n*q*.84)}L${F2(c*R+n*5.5)} ${F2(-272+n*R*.84-c*5.5)}z`,'#f3ead0') } } }); if(!LJ)D1.brillo('M-38 -284Q-32 -304 -12 -308','#ffffff',.7,5);
  if(P)[5,6].forEach(i=>tj(TJ[i],i,1));
  if(S.x.gafas){ if(v==='F'){ D.l('M-50 -300Q0 -306 50 -300',5); gafa(D,-15,-300,14,11); gafa(D,15,-300,14,11) } else if(P){ D.l('M-48 -302L30 -302',5); gafa(D,32,-299,10,12) } else D.l('M-50 -300Q0 -306 50 -300',5) } if(S.x.gorro&&alto&&!dn)D.g(`translate(${F2(alto[0])} ${F2(alto[1]-9)}) scale(.5)`,()=>sombreroC(D,'gorro',TELA[(S.t+1)%6])) },
 jefe(D,S,K){ const {v,o}=S, P=v==='P', F=S.F, D1=apaga(D,(1-S.L)*.8); D.g(`translate(0 ${-S.kk*44})`,()=>D.v('M-16 -370H16V-334H-16z',K.cu,4.6,4,2)); if(S.bufanda)S.bufanda(D);
  for(const [x,a,c,L,w,p] of P?[[-46,112,-60,84,16,0],[-20,104,-40,92,15,2],[8,92,30,80,15,3],[-36,100,40,96,16,1]]:[[-58,120,-90,84,16,0],[58,60,90,84,16,1],[-46,108,50,92,15,2],[46,72,-50,92,15,3]])cuelga(D,S,x,-386,a+S.an*7,c,L,w,7.5,K.q,{su:x<0?1:-1,ph:p*1.5,cs:K.v});
  const um=-394+F.um, co=-404+F.co, lm=um+(o.boca==null?li(F.g,9,c01(S.cz)):F.g), chin=Math.max(-358,lm+9), W=F.w;
  const farol=()=>{ const s=Math.sin(T*1.3)*5; let fx=P?74+s:26+s, fy=P?-500:-508; if(S.L<.35){ fx=li(P?84:62,fx,S.L/.35); fy=li(P?-452:-440,fy,S.L/.35) } let ya=-530; if(S.techo){ const y=-S.techo+20; if(fy<y){ fx+=(y-fy)*.55*(P?.7:1); fy=y; ya=y-12 } } const L=S.L*(F.fa??1); if(L>.02){ if(D.tinta)halo(D,'#ffcf6a',fx,fy,60,1); else halo(D,o.colorLuz??K.h,fx,fy,165,.38*L) } const d=P?`M8 -474Q10 ${ya-12} ${F2(fx-14)} ${F2(fy-18)}`:`M0 -474Q-14 ${ya} ${F2(fx-4)} ${F2(fy-16)}`; D.l(d,9); D.l(d,4,K.an); D1.v(el(fx,fy,17,18),L>.1?(o.colorLuz??'#ffd77a'):'#8a7a5c',5.4,4,3); if(L>.1)D1.brillo(el(fx-3,fy-2,9,10),'#fffbe0',.8*L); S.farol=[fx,fy] };
  if(!P){ D1.v(`M-66 -396Q-72 -470 0 -478Q72 -470 66 -396Q58 ${F2(chin-4)} 0 ${F2(chin)}Q-58 ${F2(chin-4)} -66 -396z`,K.p,7,15,7); D1.brillo('M-52 -432Q-42 -460 -18 -467','#ffe0ff',.65,5);
    if(v==='E'){ if(!LJ)D1.l('M-28 -380Q-40 -430 -14 -466M0 -368V-470M28 -380Q40 -430 14 -466',2.6,K.cu); farol(); return }
    [[-24,-436,11],[24,-436,11],[-44,-420,6.5],[44,-420,6.5],[-8,-452,6],[10,-453,6]].forEach(([x,y,r],i)=>{ if(LJ&&i>3&&S.cz>.9)return; if(S.cz>.93)return parpado(D1,x,y,r,1,K.p); v2(D1,el(x,y,r,r),K.i[0],3.8,2,2); const m=S.m??F.m, q=x<0?-1:1, k=F.loco&&i%2?-1:1; D1.k(x+m[0]*r*.42*k,y+1+m[1]*r*.4,r*.42*F.pu,r*.5*F.pu,'#15101a'); if(F.pu>1.2&&r>8)D1.k(x+m[0]*r*.42-2,y-2,2.4,2.4,'#ffffff'); const l=Math.max(S.cz,F.lid*(F.loco&&i===0?.4:1)); if(l>.02||F.bj)parpado(D1,x,y,r,l,mz(K.p,K.cu,.35),F.an*q,F.bj) });
    const U=x=>co+(um-co)*(1-(x/W)**2), Lw=x=>co+(lm-co)*Math.pow(Math.max(0,1-(x/W)**2),.62), uc=2*um-co, bocaD=`M${-W} ${co}Q0 ${F2(uc)} ${W} ${co}Q${W-4} ${F2(lm-2)} 0 ${F2(lm)}Q${-W+4} ${F2(lm-2)} ${-W} ${co}z`;
    if(F.labio){ D1.l(`M${-W} ${co}Q0 ${F2(uc+4)} ${W} ${co}`,5.4); D1.l(`M-14 ${F2(um+10)}q14 5 28 0`,2.4,K.cu); for(const q of[-1,1]){ const x=q*W*.42,y=co+(um-co)*(1-.42**2); D1.p(`M${F2(x-4)} ${F2(y+1)}l4 8l4 ${q>0?-9:-8}z`,'#f3ead0',2.2) } D1.l(`M${-W} ${co}Q0 ${F2(uc+4)} ${W} ${co}`,5.4) }
    else if(lm-um<15){ D1.v(bocaD,'#f3ead0',4.6,0,0); let s=`M${-W+6} ${F2(U(W-6)+2)}`; for(let i=-8;i<=8;i++){ const x=i*(W-8)/9; s+=`L${F2(x)} ${F2(i%2?Lw(x)-1:U(x)+1.5)}` } D1.l(s,2.6) }
    else { D1.v(bocaD,'#2a1420',4.6,0,0); const kt=Math.max(.55,Math.min(1.25,(lm-um)/28)); D1.clip(bocaD,()=>{ for(let i=-4;i<=4;i++){ const x=i*11*W/54, y=U(x)+2-Math.abs(i)**1.6*.35; D1.f(`M${F2(x-5)} ${F2(y-4)}L${F2(x)} ${F2(y+14*kt)}L${F2(x+5)} ${F2(y-4)}z`,'#f3ead0'); if(i%2){ const b=Lw(x)-1; D1.f(`M${F2(x-4)} ${F2(b+2)}L${F2(x)} ${F2(b-14*kt)}L${F2(x+4)} ${F2(b+2)}z`,'#e6d9b8') } } }); D1.l(bocaD,4.6) } }
  else { const h2=Math.max(-354,lm+12); D1.v(`M-60 -392Q-70 -468 0 -478Q56 -478 68 -436Q74 -422 82 ${F2(um-10)}Q84 ${F2(um+2)} 78 ${F2(um+2)}L${F2(80+F.g*.12)} ${F2(lm-2)}Q86 ${F2(h2-4)} 58 ${F2(h2+2)}Q20 ${F2(h2+6)} -14 -360Q-52 -364 -60 -392z`,K.p,7,-12,7); D1.brillo('M-46 -426Q-40 -456 -14 -466','#ffe0ff',.65,5);
    [[62,-446,6],[24,-458,6],[44,-434,11.5],[14,-424,6.5]].forEach(([x,y,r])=>{ if(S.cz>.93)return parpado(D1,x,y,r,1,K.p); v2(D1,el(x,y,r,r),K.i[0],3.8,2,2); const m=S.m??F.m; D1.k(x+r*.3+m[0]*r*.2,y+1+m[1]*r*.4,r*.4*F.pu,r*.5*F.pu,'#15101a'); if(F.pu>1.2&&r>8)D1.k(x+1,y-3,2.4,2.4,'#ffffff'); const l=Math.max(S.cz,F.lid); if(l>.02||F.bj)parpado(D1,x,y,r,l,mz(K.p,K.cu,.35),F.an,F.bj) });
    const cx=64-W*1.16, cy=co-2, X=u=>li(cx,80,u), U=u=>li(li(cy,um+8,u),li(um+8,um+1,u),u), Lw=u=>li(li(cy,lm+4,u),li(lm+4,lm-1,u),Math.pow(u,.8)); const bc=`M${F2(cx)} ${F2(cy)}Q${F2((cx+80)/2)} ${F2(um+8)} 80 ${F2(um+1)}L${F2(80+F.g*.12)} ${F2(lm-1)}Q${F2((cx+80)/2)} ${F2(lm+7)} ${F2(cx)} ${F2(cy)}z`;
    if(F.labio){ D1.l(`M${F2(cx)} ${F2(cy)}Q${F2((cx+80)/2)} ${F2(um+12)} 82 ${F2(um+3)}`,5.4); D1.f(`M52 ${F2(um+5)}l4 10l5 -10z`,'#f3ead0') }
    else if(lm-um<15){ D1.v(bc,'#f3ead0',4.6,0,0); let s=`M${F2(cx+6)} ${F2(cy+1)}`; for(let i=1;i<=10;i++)s+=`L${F2(X(i/10))} ${F2(i%2?Lw(i/10)-1:U(i/10)+1)}`; D1.l(s,2.6) }
    else { D1.v(bc,'#2a1420',4.6,0,0); const kt=Math.max(.55,Math.min(1.25,(lm-um)/28)); D1.clip(bc,()=>{ for(let i=1;i<=6;i++){ const u=i/6-.03,x=X(u),y=U(u); D1.f(`M${F2(x-5)} ${F2(y-4)}L${F2(x)} ${F2(y+15*kt*(.5+u*.5))}L${F2(x+5)} ${F2(y-4)}z`,'#f3ead0'); if(i>2&&i%2===0){ const b=Lw(u); D1.f(`M${F2(x-9)} ${F2(b+3)}L${F2(x-4)} ${F2(b-14*kt)}L${F2(x)} ${F2(b+3)}z`,'#e6d9b8') } } }); D1.l(bc,4.6) } }
  farol() } };
// las caras del jefe: um centro del labio de arriba, co comisuras, g abertura, w ancho, lid párpado, bj párpado de abajo, an inclinación (+ enfado), pu pupila, m mirada
const CARAS={ sonrie:{um:0,co:0,g:28,w:54,lid:0,bj:0,an:0,pu:1,m:[0,0]}, escucha:{um:2,co:0,g:10,w:50,lid:.16,bj:0,an:0,pu:.95,m:[0,.1]}, disfruta:{um:4,co:-9,g:36,w:57,lid:.3,bj:.24,an:-6,pu:1.05,m:[0,.1],fa:1.35}, sospecha:{um:-1,co:7,g:8,w:46,lid:.42,bj:.15,an:15,pu:.78,m:[.5,0],fa:.8}, piensa:{um:-2,co:3,g:7,w:33,lid:.24,bj:0,an:-4,pu:.85,m:[.75,-.85],fa:.6}, conmueve:{um:0,co:0,g:4,w:36,lid:.26,bj:.06,an:-17,pu:1.24,m:[0,.3],labio:1,fa:1.15} };
const caraDe=o=>{ const a=CARAS[o.cara??'sonrie']??CARAS.sonrie; let F={...a}; if(o.cara0){ const b=CARAS[o.cara0],k=sv2(o.caraK??1); for(const q of['um','co','g','w','lid','bj','an','pu'])F[q]=li(b[q],a[q],k); F.fa=li(b.fa??1,a.fa??1,k); F.m=[li(b.m[0],a.m[0],k),li(b.m[1],a.m[1],k)]; F.labio=k>.7&&a.labio } if(o.boca!=null){ F.g=8+o.boca*36; F.labio=0 } if(o.pupila)F.pu*=o.pupila; F.loco=o.cara==='sospecha'&&!o.mira; return F };

// ── ABRIGO DE FRENTE Y DE ESPALDAS ──
const tela=(D,d,K,x0,x1,y0,y1)=>{ if(!K.d||D.tinta&&LJ)return; D.clip(d,()=>{ let s=''; if(K.d==='rayas')for(let x=x0;x<=x1;x+=13)s+=`M${x} ${y0}V${y1}`; else { for(let x=x0;x<=x1;x+=22)s+=`M${x} ${y0}V${y1}`; for(let y=y0;y<=y1;y+=22)s+=`M${x0} ${y}H${x1}` } D.brillo(s,K.d==='rayas'?'#fff0d0':osc(K.a,.75),K.d==='rayas'?.3:.45,K.d==='rayas'?2.2:5) }); D.l(d,7) };
const solapa=(D,G,K,med,det,q)=>{ const {w,T:t}=G; if(det)v2(D,`M${-w*.82} ${t+20}Q${-w*.66} ${t-10} 0 ${t-14}Q${w*.66} ${t-10} ${w*.82} ${t+20}Q${w*.4} ${t+44} 0 ${t+40}Q${-w*.4} ${t+44} ${-w*.82} ${t+20}z`,K.b,5,4,4); else if(med)v2(D,`M${q*8} -350Q${q*48} -346 ${q*50} -322L${q*30} -256L${q*2} -314z`,K.b,5,3,3); else v2(D,`M${q*6} ${t-12}Q${q*w*.85} ${t-8} ${q*w*.88} ${t+16}L${q*w*.52} ${t+84}L${q*2} ${t+30}z`,K.b,5,3,3); };
const dAbr=(G,med)=>{ const {w,T:t,h,B}=G; return med?'M-66 -62Q-52 -190 -56 -300Q-52 -336 -16 -344H16Q52 -336 56 -300Q52 -190 66 -62Q34 -48 0 -52Q-34 -48 -66 -62z':`M${-h} ${B}Q${-w*1.02} ${(B+t)/2} ${-w} ${t+34}Q${-w*.9} ${t} ${-w*.3} ${t-8}H${w*.3}Q${w*.9} ${t} ${w} ${t+34}Q${w*1.02} ${(B+t)/2} ${h} ${B}Q${h*.5} ${B+13} 0 ${B+9}Q${-h*.5} ${B+13} ${-h} ${B}z` };
const abrF=(D,G,K,q,det)=>{ const {w,T:t,h,B}=G, med=q===2, d=dAbr(G,med); D.v(d,K.a,7,Math.min(17,med?15:w*.28),8); tela(D,d,K,-h-4,h+4,t-10,B+14);
  if(det){ const c=(B+t)/2+12; if(!LJ)D.l(`M${-h*.62} ${B-6}q6 -44 3 -86M${h*.62} ${B-6}q-6 -44 -3 -86M${-w*.6} ${t+62}q10 12 8 40M${w*.6} ${t+62}q-10 12 -8 40`,2.4); D.l(`M0 ${t+30}V${c-14}M0 ${c+14}V${B-46}`,2.8); D.l(`M0 ${B-46}Q-3 ${B-20} -9 ${B+8}M0 ${B-46}L5 ${B+8}`,3.2); v2(D,`M${-w*.74} ${c-9}Q0 ${c-1} ${w*.74} ${c-9}V${c+7}Q0 ${c+15} ${-w*.74} ${c+7}z`,K.b,4.6,2,3); for(const x of[-1,1])v2(D,el(x*w*.56,c+1,5,5),cla(K.b,.16),2.8,1,1); solapa(D,G,K,med,1); return }
  if(med){ D.l('M3 -318V-54',3); D.l('M-40 -90q8 -50 4 -100M44 -86q-10 -60 -6 -110',2.4); for(const y of[-286,-240,-194,-148,-102])v2(D,el(16,y,6,6),K.b,2.8,1,1); for(const q of[-1,1]){ solapa(D,G,K,1,0,q); v2(D,`M${q*36-15} -150h30v11h-30z`,K.b,3.6,2,2) } return }
  D.l(`M3 ${t+34}V${B+8}`,3); const n=Math.max(3,Math.round((B-t-50)/50)); for(let i=0;i<n;i++)v2(D,el(16,t+66+i*50,6,6),K.b,2.8,1,1); for(const q of[-1,1]){ solapa(D,G,K,0,0,q); v2(D,`M${q*h*.56-15} ${B-86}h30v11h-30z`,K.b,3.6,2,2) } };
// ── ABRIGO DE PERFIL ── la columna se dobla; S(u,off) = punto a la altura u (0 bajo, 1 cuello) y a off por delante del eje
const columna=(G,fi,le)=>{ const N=28,L=G.B-(G.T-8),P=[[0,G.B,le*GR]]; let x=0,y=G.B; for(let i=1;i<=N;i++){ const f=(le+fi*sv2((i/N-.2)/.62))*GR; x+=Math.sin(f)*L/N; y-=Math.cos(f)*L/N; P.push([x,y,f]) } return (u,o=0)=>{ const q=Math.max(0,Math.min(1,u))*N,i=Math.min(N-1,Math.floor(q)),k=q-i,a=P[i],b=P[i+1],f=li(a[2],b[2],k),e=u>1?(u-1)*L:u<0?u*L:0; return [li(a[0],b[0],k)+Math.cos(f)*o+Math.sin(f)*e,li(a[1],b[1],k)+Math.sin(f)*o-Math.cos(f)*e,f] } };
const rd=(L,u)=>{ const q=c01(u)*(L.length-1),i=Math.min(L.length-2,Math.floor(q)); return li(L[i],L[i+1],q-i) };
const abrP=(D,G,K,S,vu)=>{ const p=([x,y])=>F2(x)+','+F2(y), n=LJ?8:14, f=(u,k=1)=>S(u,rd(G.pf,u)*k+vu*(1-u)**2*6), b=(u,k=1)=>S(u,-rd(G.pt,u)*k+vu*(1-u)**2*9), A=[],Z=[]; for(let i=0;i<=n;i++){ A.push(p(b(i/n)).split(',').map(Number)); Z.push(p(f(1-i/n)).split(',').map(Number)) }
  const m=S(-.055,vu*7), d=`M${suave(A)}L${suave(Z)}Q${p(m)} ${A[0]}z`; D.v(d,K.a,7,12,8); tela(D,d,K,-150,300,-370,20);
  const lin=(u0,u1,g)=>{ let s='M'; for(let i=0;i<=8;i++)s+=(i?'L':'')+p(g(li(u0,u1,i/8))); return s };
  D.l(lin(.0,.84,u=>{const q=f(u);return S(u,rd(G.pf,u)-9+vu*(1-u)**2*6)}),3); if(!LJ){ D.l(lin(.03,.3,u=>S(u,-rd(G.pt,u)*.45)),2.4); D.l(lin(.05,.24,u=>S(u,rd(G.pf,u)*.3)),2.4); D.l(lin(-.03,.2,u=>S(u,-rd(G.pt,u)+13)),3) }
  const nb=G.w>60?3:5; for(let i=0;i<nb;i++){ const u=.1+i*(.66/nb), q=S(u,rd(G.pf,u)-20); v2(D,el(+F2(q[0]),+F2(q[1]),5.2,6),K.b,2.8,1,1) }
  { const q=S(.3,-2); D.g(`translate(${p(q)}) rotate(${F2(q[2]/GR)})`,()=>v2(D,'M-17 -6h34v12h-34z',K.b,3.6,2,2)) }
  { const c=.5, a=[S(c+.03,-rd(G.pt,c)-1),S(c+.03,-rd(G.pt,c)+30),S(c-.03,-rd(G.pt,c)+30),S(c-.03,-rd(G.pt,c)-1)]; v2(D,'M'+a.map(p).join('L')+'z',K.b,3.8,2,2); const q=S(c,-rd(G.pt,c)+22); D.k(q[0],q[1],3,3) }
  const c=[S(.985,-rd(G.pt,1)-7),S(1.045,-6),S(1.04,10),S(.97,rd(G.pf,.97)+5),S(.8,rd(G.pf,.8)+3),S(.72,rd(G.pf,.74)-16),S(.86,10),S(.9,-rd(G.pt,.9)*.72)]; v2(D,`M${p(c[0])}Q${p(c[1])} ${p(c[2])}Q${p(S(1.02,18))} ${p(c[3])}L${p(c[4])}L${p(c[5])}L${p(c[6])}Q${p(S(.88,-10))} ${p(c[7])}z`,K.b,5,3,3) };

// ── PIES ──
const pies=(D,G,K,v,f)=>{ const [ex,n0]=G.pd, n=LJ?Math.min(n0,6):n0, P=v==='P', x0=G.w>60?56:48, PX=ex<1?.74:.82; for(let i=0;i<n;i++){ const j=P?(i%2?n-1-(i>>1):i>>1):i, u=n>1?j/(n-1)*2-1:0, cen=Math.abs(u)<.05; let a=90-u*20,c=-u*62-(cen?30:0),L=86+Math.abs(u)*22,x=u*x0;
    if(f!=null){ const q=j*.95-f, s=Math.cos(q), l=Math.max(0,Math.sin(q)); if(P){ a=88-u*19-7*s; c=-u*54-19*s-l*12*(u<0?-1:1); L=87+Math.abs(u)*21-l*15; x=u*x0*PX } else { a-=5*s*(u<0?1:-1); L+=9*s-l*8; c+=l*16*(u<0?1:-1) } } else if(P){ a+=3; x*=PX }
    te(D,x*ex,G.B-(P?10:16),a,c,L,27*(ex<1?.9:1),9,K.r,{su:u<0?1:-1,ph:i*1.7,am:f!=null?3:5,cs:K.vp}) } };

// ── LAS POSTURAS ── devuelven {R,L manos {m muñeca, r giro, f forma, z 0 detrás del abrigo·1 delante·2 delante de la cabeza, c codo}, cam [x,y], cosa(D) entre el cuerpo y las manos, antes(D)}. R = la mano principal
const seno=(a)=>Math.sin(T*a);
const posF=(q,G,o,A)=>{ const [sx,sy]=A.s, g=n=>({m:[n*(q==='nudo'?100:q==='largo'?92:60),sy+(q==='nudo'?96:q==='largo'?118:150)],r:0,f:'caida',z:1,col:1,c:[n*(q==='nudo'?122:q==='largo'?104:84),sy+(q==='nudo'?34:q==='largo'?38:76)]}), R=g(1),L=g(-1), me=o.mesa??-184, br=o.br, J={R,L,cam:[0,A.cy],camVe:/abraza|animal|escribe/.test(br??'')?0:q!=='jefe'||o.cam};
  const colgada=(h,n)=>{ h.f='puno'; J.cosa=D=>maleta(D,h.m[0]+n*2,h.m[1]+30,o.colorMaleta??MALETAS[o.tinte??0]) };
  switch(br){
   case undefined: case 'lamina': if(q==='nudo'){ J.cosa=D=>maleta(D,102,R.m[1]+30,'#7a4a34') } if(q==='jefe')J.tras=D=>lista(D,60,R.m[1]+47,-4); if(q==='largo'){ J.R={m:[106,sy-54],r:180,f:'caida',z:1,c:[112,sy+14]}; J.antes=D=>libro(D,112,sy-106,8,.94); J.mal=1 } break;
   case 'maleta': if(q==='largo')J.mal=1; else colgada(R,1); break;
   case 'caja': J.R={m:[57,A.cy+7],r:82,f:'puno',z:1}; J.L={m:[-57,A.cy+7],r:82,f:'puno',z:1}; J.camVe=1; break;
   case 'foto': J.cam=[0,A.fy]; J.R={m:[57,A.fy+12],r:98,f:'puno',z:2}; J.L={m:[-57,A.fy+12],r:98,f:'puno',z:2}; J.camVe=2; break;
   case 'libro': { const x=q==='largo'?106:sx+56,y=q==='largo'?sy-54:sy+4; J.R={m:[x,y],r:180,f:'caida',z:1}; J.antes=D=>libro(D,x+4,y-54,6); if(o.dedo)J.L={m:[x-60,y-38+seno(1.7)*2],r:92,f:'indice',z:2}; break }
   case 'escribe': const nu=q==='nudo'; J.R={m:[(nu?46:24)+seno(7)*5,me-(nu?22:34)+seno(9)*1.5],r:nu?58:38,f:'pinza',z:1,c:nu?[sx+66,me+26]:0}; J.L={m:[nu?-70:-56,me-(nu?6:16)],r:62,f:'plana',z:1,c:nu?[-sx-58,me+20]:0}; J.antes=D=>{ const h=J.R.m; D.l(`M${F2(h[0]-24)} ${me}L${F2(h[0]+12)} ${F2(me-62)}`,9); D.l(`M${F2(h[0]-20)} ${me-7}L${F2(h[0]+12)} ${F2(me-62)}`,4,'#c9a24a') }; break;
   case 'senala': { const a=(o.ang??-8)*GR; J.R={m:[sx+122*Math.cos(a),sy+10+122*Math.sin(a)],r:-90+(o.ang??-8),f:'indice',z:1}; break }
   case 'cinco': case 'cuatro': J.R={m:[sx+52,sy-34+seno(1.2)*2],r:180-seno(1.1)*3,f:'abierta',z:2,pu:o.pulgar??(br==='cinco'?1:0)}; break;
   case 'polvo': J.R={m:[sx+36,sy-14+seno(1.2)*2],r:176,f:'indice',z:2,polvo:o.moja?'agua':1}; break;
   case 'espalda': J.R={m:[18,sy+122],r:60,f:'puno',z:0,c:[sx+76,sy+72]}; J.L={m:[-18,sy+122],r:60,f:'puno',z:0,c:[-sx-76,sy+72]}; break;
   case 'abraza': { const y=sy+196; J.cosa=D=>D.g(`translate(0 ${F2(y+20)}) rotate(-3)`,()=>MM(D,{sinSombra:1,...o.marron})); J.R={m:[62,sy+128],r:86,f:'plana',z:1}; J.L={m:[-60,sy+84],r:86,f:'plana',z:1}; break }
   case 'marron': J.cosa=D=>D.g(`translate(${sx+88} 0)`,()=>MM(D,o.marron)); J.R={m:[sx+84,-214],r:0,f:'puno',z:1,c:q==='nudo'?[sx+88,sy-78]:0}; break;
   case 'brazo': J.cosa=D=>D.g(`translate(${sx+48} ${sy+190}) rotate(4)`,()=>D.g('scale(1 .72)',()=>MM(D,{canto:1,sinSombra:1,...o.marron}))); J.R={m:[sx+52,sy+176],r:70,f:'plana',z:1,c:[sx+124,sy+90]}; break;
   case 'jabon': { const y=A.by+3+Math.abs(seno(2.4))*5; J.R={m:[42,y+44],r:158,f:'pinza',z:2}; J.L={m:[-44,sy+92],r:78,f:'plana',z:1}; J.antesL=D=>papelJ(D,-4,sy+82); J.antes=D=>jabon(D,22,y,-12); break }
   case 'animal': { const b=q==='largo'?30:0; J.cosa=D=>animalT(D,-4,sy+84+b,1.12,o.que); J.R={m:[60,sy+130+b],r:88,f:'plana',z:1}; J.L={m:[-60,sy+124+b],r:88,f:'plana',z:1}; break }
   default: break }
  return J };
const posP=(q,G,o,A)=>{ const [sx,sy]=A.s, S=A.S, le=q==='largo'?118:q==='nudo'?94:148, sw=o.anda!=null?Math.sin(o.anda*.5)*13:0, fr=u=>S(u,rd(G.pf,u)), dn=q==='largo'?[16,4]:[8,12], R={m:[sx+dn[0]+sw,sy+le],r:0,f:'caida',z:1,auto:1}, L={m:[sx+dn[1]-sw,sy+le-4],r:0,f:'caida',z:0,auto:1}, me=o.mesa??-184, cx=fr(.55)[0], cw=c01(A.fi/55), ck=S(.92,rd(G.pf,.92)-4), [kx,ky]=A.cara, br=o.br, J={R,L,cam:[li(fr(.5)[0]+18,ck[0]+4,cw),li(Math.max(fr(.5)[1],A.cy),Math.min(-60,ck[1]+92),cw)],camVe:/abraza|animal|escribe/.test(br??'')?0:q!=='jefe'||o.cam}, col=o.colorMaleta??MALETAS[o.tinte??0];
  switch(br){
   case undefined: case 'lamina': if(q==='nudo'){ R.f='puno'; J.cosa=D=>maleta(D,R.m[0],R.m[1]+30,'#7a4a34') } if(q==='jefe'){ R.f='plana'; J.cosa=D=>lista(D,R.m[0]+4,R.m[1]+50,4) } if(q==='largo'){ J.R={m:[sx+76,sy-16],r:176,f:'caida',z:2}; J.antes=D=>libro(D,sx+82,sy-68,8,.62); J.mal=1 } break;
   case 'maleta': if(q==='largo')J.mal=1; else { R.f='puno'; J.cosa=D=>maleta(D,R.m[0],R.m[1]+30,col) } break;
   case 'caja': J.R={m:[J.cam[0]-26,J.cam[1]+18],r:-108,f:'puno',z:1}; J.L={m:[J.cam[0]-22,J.cam[1]+4],r:-100,f:'puno',z:0}; J.camVe=1; break;
   case 'foto': J.cam=[kx+22,ky-2]; J.R={m:[kx+14,ky+38],r:-172,f:'puno',z:2}; J.L={m:[kx+36,ky+36],r:176,f:'puno',z:0}; J.camVe=2; break;
   case 'libro': { const x=sx+74,y=sy+6; J.R={m:[x,y],r:178,f:'caida',z:2}; J.antes=D=>libro(D,x+8,y-52,8,.66); if(o.dedo){ J.L={m:[x+46,y-22+seno(1.7)*3],r:128,f:'indice',z:0,q:-1}; J.dedo=1 } break }
   case 'escribe': J.R={m:[cx+46+seno(7)*4,me-36],r:-30,f:'pinza',z:1}; J.L={m:[cx+64,me-20],r:-66,f:'plana',z:0}; J.antes=D=>{ const h=J.R.m; D.l(`M${F2(h[0]+22)} ${me}L${F2(h[0]-14)} ${F2(me-62)}`,9); D.l(`M${F2(h[0]+18)} ${me-7}L${F2(h[0]-14)} ${F2(me-62)}`,4,'#c9a24a') }; break;
   case 'senala': { const a=(o.ang??-6)*GR; J.R={m:[sx+126*Math.cos(a),sy+8+126*Math.sin(a)],r:-90+(o.ang??-6),f:'indice',z:1}; break }
   case 'cinco': case 'cuatro': J.R={m:[sx+(q==='nudo'||q==='jefe'?102:92),sy-26+seno(1.2)*2],r:180+seno(1.1)*3,f:'abierta',z:2,pu:o.pulgar??(br==='cinco'?1:0)}; break;
   case 'polvo': J.R={m:[sx+92,sy-2+seno(1.2)*2],r:-176,f:'indice',z:2,polvo:o.moja?'agua':1}; break;
   case 'espalda': { const b=S(.36,-rd(G.pt,.36)); J.R={m:[b[0]+10,b[1]-6],r:74,f:'puno',z:1,k:-1}; J.L={m:[b[0]+16,b[1]+4],r:70,f:'puno',z:0}; break }
   case 'abraza': { const x=cx+27,y=sy+196; J.cosa=D=>D.g(`translate(${F2(x)} ${F2(Math.min(-14,y+14))}) rotate(5)`,()=>MM(D,{canto:1,sinSombra:1,...o.marron})); J.R={m:[x-14,sy+100],r:-88,f:'plana',z:2}; J.L={m:[x+8,sy+134],r:-88,f:'plana',z:0}; break }
   case 'marron': { const x=cx+(o.dx??76); J.cosa=D=>D.g(`translate(${F2(x)} 0)`,()=>MM(D,o.marron)); J.R={m:[x-6,-212],r:-10,f:'puno',z:1,c:q==='nudo'?[x-4,sy-74]:0}; break }
   case 'brazo': J.cosa=D=>D.g(`translate(${F2(sx-74)} ${F2(sy+112)}) rotate(86)`,()=>D.g('translate(0 0) scale(.82 .94)',()=>MM(D,{sinSombra:1,...o.marron}))); J.R={m:[sx+22,sy+136],r:-60,f:'plana',z:1}; break;
   case 'jabon': { const [bx,by]=A.boca, y=by+4+Math.abs(seno(2.4))*5; J.R={m:[bx+12,y+46],r:-172,f:'pinza',z:2}; J.L={m:[sx+58,sy+84],r:-80,f:'plana',z:0}; J.antesL=D=>papelJ(D,sx+92,sy+74); J.antes=D=>jabon(D,bx+18,y,-8); break }
   case 'animal': J.cosa=D=>animalT(D,cx+34,sy+82,1.05,o.que); J.R={m:[cx+16,sy+124],r:-84,f:'plana',z:1}; J.L={m:[cx+34,sy+116],r:-90,f:'plana',z:0}; break;
   default: break }
  return J };
const lerpM=(a,b,k)=>({...(k>.45?b:a),z:k>.3?b.z:a.z,auto:0,col:li(a.col??0,b.col??0,k),m:[li(a.m[0],b.m[0],k),li(a.m[1],b.m[1],k)-Math.sin(k*Math.PI)*0],r:li(a.r,b.r,k),c:a.c&&b.c?[li(a.c[0],b.c[0],k),li(a.c[1],b.c[1],k)]:k>.98?b.c:undefined});

// un brazo: manga, el tentáculo que asoma por el puño, y el guante
const brazoC=(D,G,K,a,h,q,o={})=>{ if(h.auto){ const g=Math.atan2(h.m[0]-a[0],h.m[1]-a[1])/GR; h={...h,auto:0,r:-g*1.1-20} } const s=o.gs??G.gs, r=h.r*GR, dx=-Math.sin(r)*q, dy=Math.cos(r), e=[h.m[0]-dx*14*s,h.m[1]-dy*14*s], g=o.g??G.g; let c=h.c; if(!c){ const dis=Math.hypot(a[0]-e[0],a[1]-e[1]), l=o.P&&a[1]<e[1]-60&&!h.k?Math.min(o.l??G.l,dis*.53):o.l??G.l; let A=dosHuesos(a,e,l,l,1),B=dosHuesos(a,e,l,l,-1); const pr=o.P?p=>h.k?p[0]*.6-p[1]:-p[0]*.4+p[1]:p=>p[0]*q+p[1]*((e[0]-a[0])*q<-l*.7?1.6:.35); const E=pr(A[0])>pr(B[0])?A[0]:B[0]; c=[2*E[0]-(a[0]+e[0])/2,2*E[1]-(a[1]+e[1])/2]; const w=o.P?0:sv2((1.25*l-dis)/(.5*l)); if(w)c=[li(c[0],a[0]+q*l*1.05,w),li(c[1],Math.max(a[1],e[1])+l*1.15,w)] }
  const d=`M${F2(a[0])} ${F2(a[1])}Q${F2(c[0])} ${F2(c[1])} ${F2(e[0])} ${F2(e[1])}`; const co=o.ab?h.col??0:1; if(o.solo==='codo'&&(c[0]-a[0])*q>0)antebrazo(D,K,a,c,e,g,o.ab.corte); if(!o.solo||o.solo==='manga'){ if(co<1)mangaH(D,K,a,c,e,g,o.ab); if(co>0){ if(co<1){ C.save(); C.globalAlpha*=co } gor(D,d,g+11,o.fondo?K.f:K.a,11); if(co<1)C.restore() } } if(o.solo!=='mano'&&!(o.solo==='codo'&&(c[0]-a[0])*q<0)){ if(!LJ){ const x=(a[0]+2*c[0]+e[0])/4,y=(a[1]+2*c[1]+e[1])/4; D.l(`M${F2(x-7*q)} ${F2(y+2)}l${9*q} 7`,2.4) } }
  if(!o.solo||o.solo==='mano'||o.solo==='codo'){ if(o.ten)te(D,h.m[0]+(o.P?-8*q*dy-6*dx:10*q),h.m[1]-(o.P?6:16)*(dy<0?-1:1),(o.P?90+38*q:90-q*30)-(dy<-.3?q*(o.P?-20:60)*-1:0),(o.P?80:-120)*q*(dy<-.3?-1:1),74,15,8,K.r,{su:q,ph:q*2,cs:K.vp}); if(o.cosa)o.cosa(D); mano(D,h.m[0],h.m[1],h.r,q,K.g,h.f,s,h) } };

// La manga que se levanta (de frente y de espaldas): nace DEL hombro. Fuera del abrigo lleva su contorno; dentro no se cierra, solo quedan sus dos bordes y el pliegue de la axila
const mangaH=(D,K,a,c,e,g,ab)=>{ if(ab.baja&&(c[0]-a[0])*a[0]<0)a=[a[0],a[1]+ab.baja]; const L=Math.hypot(c[0]-a[0],c[1]-a[1])||1, u=[(c[0]-a[0])/L,(c[1]-a[1])/L], q=Math.sign(a[0]), cruza=u[0]*q<-.15, d=`${cruza?`M${F2(a[0]-u[0]*16)} ${F2(a[1]-u[1]*16)}L`:'M'}${F2(a[0])} ${F2(a[1])}Q${F2(c[0])} ${F2(c[1])} ${F2(e[0])} ${F2(e[1])}`, P=P2(d), w=g*E0, W=w+(D.tinta?11*E0*.62:11*D.esc), tr=(col,l,cap)=>{ C.strokeStyle=col; C.lineWidth=l; C.lineCap=cap; C.stroke(P) };
  if(cruza){ const z=q*-400; for(const f of[1,0]){ C.save(); if(f){ C.clip(ab.c); C.clip(P2(`M${F2(a[0]-q*.5)} -900h${-z}V200h${z}z`)) } else C.clip(P2(`M${F2(a[0])} -900h${z}V200h${-z}z`)); tr(D.T,W,'butt'); if(D.tinta){ tr(D.papel,w,'butt'); C.globalAlpha*=D.lav } tr(K.a,w,'butt'); C.restore() } if(!D.tinta){ C.save(); C.clip(ab.c); C.clip(P2(`M${F2(a[0]-3)} -900h6V200h-6z`)); tr(K.a,w,'butt'); C.restore() } D.clip(`M${F2(a[0]+q*2)} ${F2(a[1]-W)}h${q*60}v${F2(W*2)}h${-q*60}z`,ab.lin); return }
  const s=u[0]+u[1]*q*.9>=0?1:-1, n=[-u[1]*s,u[0]*s];
  C.save(); C.save(); C.clip(ab.f,'evenodd'); tr(D.T,W,'round'); C.restore(); tr(D.T,W,'butt'); if(D.tinta){ C.save(); tr(D.papel,w,'butt'); C.clip(ab.d,'evenodd'); tr(D.papel,w,'round'); C.restore(); C.globalAlpha*=D.lav } if(D.tinta){ C.save(); C.clip(ab.di); tr(K.a,w,'butt'); C.restore() } else tr(K.a,w,'butt'); C.clip(ab.d,'evenodd'); tr(K.a,w,'round'); C.restore();
  const m=(w+W)/4, x=a[0]+n[0]*m, y=a[1]+n[1]*m; C.save(); C.lineCap='butt'; D.l(`M${F2(x)} ${F2(y)}q${F2(-u[0]*6)} ${F2(-u[1]*6)} ${F2(-u[0]*9+n[0]*4)} ${F2(-u[1]*9+n[1]*4)}`,4.6); C.restore(); D.clip(el(a[0],a[1],W/2+5),()=>ab.sol(q)) };
const antebrazo=(D,K,a,c,e,g,t=.5)=>{ const m=[0,1].map(i=>li(c[i],e[i],t)), p=[0,1].map(i=>li(li(a[i],c[i],t),m[i],t)), le=Math.hypot(e[0]-m[0],e[1]-m[1])||1, ex=[0,1].map(i=>e[i]+(e[i]-m[i])/le*6), fin=`${F2(e[0])} ${F2(e[1])}L${F2(ex[0])} ${F2(ex[1])}`, lp=Math.hypot(m[0]-p[0],m[1]-p[1])||1, fun=c=>{ if(t>=.5)return c; const G=C.createLinearGradient(p[0],p[1],p[0]+(m[0]-p[0])/lp*26,p[1]+(m[1]-p[1])/lp*26); G.addColorStop(0,c+'00'); G.addColorStop(1,c); return G }, P=P2(`M${F2(p[0])} ${F2(p[1])}Q${F2(m[0])} ${F2(m[1])} ${fin}`), T2=P2(`M${F2(a[0])} ${F2(a[1])}Q${F2(c[0])} ${F2(c[1])} ${fin}`), w=g*E0, W=w+(D.tinta?11*E0*.62:11*D.esc);
  C.save(); C.lineCap='butt'; C.strokeStyle=fun(D.T); C.lineWidth=W; C.stroke(P); C.lineWidth=w; const col=()=>{ C.stroke(P); if(t<.5)return; C.save(); C.clip(P2(el(p[0],p[1],W*1.2))); C.stroke(T2); C.restore() }; if(D.tinta){ C.strokeStyle=fun(D.papel); col(); C.globalAlpha*=D.lav } C.strokeStyle=fun(K.a); col(); C.restore() };

// ── EL CLIENTE ENTERO ──
const listaX=x=>{ const r={}; for(const k of[].concat(x??[]))if(k)r[k]=1; return r };
const esq=(v,q,o)=>{ const G=TIPO[q], inc=sv2(o.inclina??0), dob=sv2(o.dobla??0); if(v==='P'){ const fi=Math.max(inc*G.in,dob*118), S=columna(G,fi,o.anda!=null?4:0), n=S(1), gi=Math.min(84,fi*(q==='nudo'?.7:.78))+(o.cabeza??0), en=([x,y])=>{ const X=x,Y=y-G.cu,c=Math.cos(gi*GR),s=Math.sin(gi*GR); return [n[0]+X*c-Y*s,n[1]+X*s+Y*c] }; const s=S(q==='nudo'?.86:.87,-3); const A={S,n,gi,fi,s,s2:S(q==='nudo'?.84:.85,12),si:S(.64,-2),cara:en(G.cp),boca:en(G.bp),coron:en([0,G.fy]),cy:S(.5)[1]}; return {G,A,q:0} }
  const k=Math.max(inc*.7,dob), Y=y=>G.B+(y-G.B)*(1-.4*k), dy=Y(G.T)-G.T+125*k*(q==='nudo'?.55:1); return {G,q:k,A:{Y,dy,s:[G.s[0]*(1+.08*k),Y(G.s[1])],cy:Y(G.cy),fy:G.fy+dy,by:G.by+dy,gi:0}} };
const pinta3=(D,v,q,x,y,s,o,e)=>{ const T0=T,LJ0=LJ,g0=[D.esc,D.gros], ti=(o.tinte??0)%6, K=PAL[q][ti], tint=D.tinta, ph=o.f??(q.length*1.7+ti*2.3); LJ=o.lejos?1:0; T=tt+ph; if(tint)T=Math.floor(T*8)/8;
  D.esc=e; D.gros=.5; const {G,A,q:k}=esq(v,q,o), X=listaX(o.extra), sx=(o.gira===-1||o.mira===-1?-1:1)*s*(G.ex??1)*(o.ancho??1), sy=s*(G.ey??1)*(o.alto??1), xc=TELA[(ti+(q.length%3))%6];
  let L=c01(o.luz??1); const cz=Math.max(o.lid??0,L<.45?sv2((.45-L)/.3):0, o.luz==null||o.fijo?0:0); if(o.habla&&L>.3)L*=.78+.22*Math.sin(tt*23)*Math.sin(tt*13.7);
  const SS={v,L,cz,kk:k,m:Array.isArray(o.mira)?o.mira:null,gi:A.gi,an:o.anda!=null?Math.sin(o.anda)*.5+(v==='P'?1:0):0,o,x:X,t:ti,det:v==='E',atras:o.atras,p:v==='P',F:q==='jefe'?caraDe(o):null,techo:o.techo?o.techo/(G.ey??1)+(v==='P'?0:A.dy):0};
  const de=o.de??(o.br==='foto'?'caja':'reposo'), pos=v==='P'?posP:posF; let J=pos(q,G,o,A); const kp=o.k==null?1:sv2(o.k); if(kp<1){ const J0=pos(q,G,{...o,br:de},A); J={...J,R:lerpM(J0.R,J.R,kp),L:lerpM(J0.L,J.L,kp),cam:[li(J0.cam[0],J.cam[0],kp),li(J0.cam[1],J.cam[1],kp)]}; if(kp<.35){ J.antes=J0.antes; J.antesL=J0.antesL } if(kp<.02&&!/marron|abraza|brazo|animal|maleta/.test(o.br))J.cosa=J0.cosa }
  if(o.cam===0)J.camVe=0; if(o.m1)J.R={z:1,f:'plana',r:v==='P'?-90:0,...(o.br==null||o.br==='reposo'?{}:J.R),m:o.m1,c:undefined,col:0}; if(o.m2)J.L={...J.L,m:o.m2,c:undefined,col:0}; if(o.r1!=null)J.R.r=o.r1; if(o.r2!=null)J.L.r=o.r2; if(o.mano1)J.R.f=o.mano1; if(o.mano2)J.L.f=o.mano2; if(o.z1!=null)J.R.z=o.z1; if(o.polvo)J.R.polvo=o.polvo;
  const ten=q==='medusa'||q==='jefe', bal=o.anda!=null?Math.sin(o.anda*.5):0;
  D.g(`translate(${F2(x)} ${F2(y)}) scale(${sx} ${sy})`,()=>{
    if(o.puddle||o.mojado)if(!tint&&o.mojado>.3)D.brillo(el(0,2,110,9),'#7fa6b8',.45*o.mojado);
    if(v==='P'){ const {S,n,gi}=A, cab=(fn,D1=D)=>D1.g(`translate(${F2(n[0])} ${F2(n[1])}) rotate(${F2(gi)}) translate(0 ${-G.cu})`,fn);
      if(q!=='jefe')halo(D,K.h,A.coron[0],A.coron[1],q==='medusa'?172:150,(q==='medusa'?.34:.2)*L);
      const br=(h,a,m,x={})=>brazoC(D,G,K,a,h.q?{...h,r:-h.r}:h,h.q??1,{P:1,...m,...x});
      if(q==='largo'){ const h={m:[A.si[0]+24-bal*8,A.si[1]+92],r:-6,f:'caida'}; brazoC(D,G,{...K,f:osc(K.f,.2)},S(.64,10),h,1,{P:1,fondo:1,g:24,l:48}) }
      if(J.L.z===0)br(J.L,A.s2,{fondo:1,ten:ten&&!/abraza|animal/.test(o.br??''),cosa:J.antesL});
      if(X.sombrilla){ const p=S(.62,-rd(G.pt,.6)+4); sombrilla(D,p[0]-6,p[1],-24+gi*.8,xc) }
      if(X.mochila){ const p=S(.66,-rd(G.pt,.66)+8); D.g(`translate(${F2(p[0])} ${F2(p[1])}) rotate(${F2(p[2]/GR)})`,()=>mochilaP(D,xc,G.w<50?.9:1)) }
      pies(D,G,K,v,o.anda); abrP(D,G,K,S,-bal*.8-(o.anda!=null?.6:0));
      if(X.mochila){ const a=S(.93,-20),b=S(.78,rd(G.pf,.78)-6),c=S(.56,-6),z=S(.5,-rd(G.pt,.5)+4); const d=`M${F2(a[0])} ${F2(a[1])}Q${F2(b[0]+6)} ${F2(b[1])} ${F2(c[0])} ${F2(c[1])}T${F2(z[0])} ${F2(z[1])}`; D.l(d,14); D.l(d,8,osc(xc,.2)) }
      if(J.camVe){ const a=S(.95,rd(G.pf,.95)+2), c=J.cam; correa(D,`M${F2(a[0])} ${F2(a[1])}Q${F2(li(a[0],c[0],.8)+(J.camVe>1?14:4))} ${F2(li(a[1],c[1],.4)+(J.camVe>1?46:0))} ${F2(c[0]-6)} ${F2(c[1]-(J.camVe>1?-16:20))}`); if(J.camVe<2||kp<.5)camP(D,c[0],c[1],0) }
      if(X.bufanda)SS.bufanda=D=>bufanda(D,G.cu+16,G.w*.44+9,xc,'P');
      const RR=(x)=>{ if(J.cosa&&x!=='mano')J.cosa(D); br(J.R,A.s,{ten:ten&&!/abraza|animal|brazo/.test(o.br??''),cosa:J.antes}) };
      const bajo=()=>{ if(q==='largo'){ const m=J.mal, h={m:[A.si[0]+4+bal*8,A.si[1]+98],r:-2,f:m?'puno':'caida'}; brazoC(D,G,K,A.si,h,1,{P:1,fondo:1,g:24,l:50,cosa:m?D=>maleta(D,h.m[0],h.m[1]+28,o.colorMaleta??MALETAS[ti]):0}) } };
      bajo(); if(J.R.z<2)RR(); if(J.L.z===1)br(J.L,A.s2,{cosa:J.antesL,ten}); cab(()=>CAB[q](D,SS,K)); if(J.camVe>1&&kp>=.5)camP(D,J.cam[0],J.cam[1],o.flash??0,gi*.6); if(J.L.z===2)br(J.L,A.s2,{fondo:1,cosa:J.antesL}); if(J.R.z>1)RR(); if(J.dedo&&kp>.6)br(J.L,A.s2,{solo:'mano'});
      if(o.burbujas)burb(D,A.coron[0],A.coron[1]-30,o.burbujas) }
    else { const E=v==='E', w=n=>E?-n:n, dy=A.dy, YY=`translate(0 ${F2(G.B)}) scale(${F2((1+.08*k)*1000)/1000} ${F2((1-.4*k)*1000)/1000}) translate(0 ${F2(-G.B)})`, cb=fn=>D.g(k?`translate(0 ${F2(dy)}) translate(0 ${G.fy}) scale(${1+.05*k}) translate(0 ${-G.fy})`:'',fn);
      if(q!=='jefe')halo(D,K.h,0,G.fy+dy+(q==='medusa'?8:0),q==='medusa'?172:150,(q==='medusa'?.34:.2)*L);
      const bajo1=/caja|foto|libro|escribe|abraza|jabon|animal|polvo/.test(o.br??'')&&E, zz=h=>E?(o.br==='espalda'?1:(h.z===2&&!/cinco|cuatro/.test(o.br))||bajo1?0:Math.min(1,h.z)):h.z;
      const fuera=(mx,my,b=TODO)=>{ const p=new Path2D(b); p.addPath(P2(dAbr(G,ten)),new DOMMatrix([(1+.08*k)*mx,0,0,(1-.4*k)*my,0,G.B-G.B*(1-.4*k)*my])); return p }, ab={c:fuera(1,1,''),baja:q==='nudo'?15:0,corte:q==='jefe'&&o.br==='foto'?.38:.5,lin:()=>D.g(k?YY:'',()=>D.l(dAbr(G,ten),7)),f:fuera(1,1),d:fuera(.87,.97),di:D.tinta?fuera(.87,.97,''):0,sol:n=>D.g(k?YY:'',()=>solapa(D,G,K,ten,E,n))};
      const brz=(h,n,m={})=>{ const H=E?{...h,m:[-h.m[0],h.m[1]],c:h.c&&[-h.c[0],h.c[1]]}:h, q2=E?-n:n; brazoC(D,G,K,[A.s[0]*q2,A.s[1]],H,q2,{ten:ten&&!/abraza|animal|espalda/.test(o.br??''),ab:zz(h)?ab:0,...m}) };
      const conE=f=>f&&(D=>E?D.g('scale(-1 1)',()=>f(D)):f(D));
      if(X.sombrilla&&!E)sombrilla(D,-G.w*.7,A.s[1]+30,-22,xc);
      pies(D,G,K,v,o.anda);
      if(E&&J.cosa&&/abraza|animal/.test(o.br))conE(J.cosa)(D);
      if(J.tras&&E)J.antes=J.tras; const inf=(solo)=>{ if(q==='largo')for(const n of[-1,1]){ const h={m:[n*74,A.Y(-268)+112],r:0,c:[n*92,A.Y(-268)+42],f:J.mal&&n===w(-1)?'puno':'caida'}; brazoC(D,G,K,[n*34,A.Y(-268)],h,n,{solo,fondo:1,g:24,cosa:J.mal&&n===w(-1)?D=>maleta(D,n*76,h.m[1]+28,o.colorMaleta??MALETAS[ti]):0}) } };
      inf('manga'); for(const [h,n] of[[J.L,-1],[J.R,1]])if(zz(h)===0)brz(h,n,{cosa:conE(n>0?J.antes:J.antesL)});
      if(E&&k>.35)cb(()=>CAB[q](D,SS,K));
      D.g(k||bal?`${YY}${bal?` rotate(${F2(bal*1.1)} 0 ${G.T})`:''}`:'',()=>{ if(k>.1){ const W=G.w; D.v(`M${-W} ${G.T+60}Q${-W*1.02} ${G.T-4-k*34} 0 ${F2(G.T-8-k*46)}Q${W*1.02} ${G.T-4-k*34} ${W} ${G.T+60}z`,K.a,7,14,6) } abrF(D,G,K,q==='medusa'||q==='jefe'?2:1,E); if(E&&k>.35)D.f(`M${-G.w*.5} ${G.T+8}h${G.w}v10h${-G.w}z`,K.b) });
      if(X.mochila){ if(E)mochilaE(D,A.Y((G.T+G.B)/2-(G.w>60?6:26)),xc,G.w<50?.92:1.06); else for(const n of[-1,1]){ const d=`M${n*G.w*.56} ${F2(A.Y(G.T+2))}Q${n*G.w*.5} ${F2(A.Y(G.T+70))} ${n*G.w*.86} ${F2(A.Y(G.T+(G.w>60?96:130)))}`; D.l(d,15); D.l(d,9,osc(xc,.12)); v2(D,rr(n*G.w*.56-7,+F2(A.Y(G.T+44)),14,10,2),'#c9ccd4',2.8,1,1) } } if(X.sombrilla&&E)sombrilla(D,4,A.s[1]+84,28,xc);
      if(J.camVe&&!E){ const c=J.cam, a=G.w>60?22:24, y0=A.Y(G.T+(q==='nudo'?0:16)); if(J.camVe>1&&kp>=.5)correa(D,`M-15 ${F2(y0-14)}Q-30 ${F2(y0+44)} -38 ${F2(li(y0,c[1],.5))}M15 ${F2(y0-14)}Q30 ${F2(y0+44)} 38 ${F2(li(y0,c[1],.5))}`); else correa(D,`M${-a} ${F2(y0)}Q${F2(-a-4+(J.camVe>1?-10:2))} ${F2((y0+c[1])/2+(J.camVe>1?46:0))} ${F2(c[0]-26)} ${F2(c[1]-14)}M${a} ${F2(y0)}Q${F2(a+4+(J.camVe>1?10:-2))} ${F2((y0+c[1])/2+(J.camVe>1?46:0))} ${F2(c[0]+26)} ${F2(c[1]-14)}`); if(J.camVe<2||kp<.5)D.g(q==='nudo'?`translate(${F2(c[0])} ${F2(c[1])}) scale(.88) translate(${F2(-c[0])} ${F2(-c[1])})`:'',()=>camF(D,c[0],c[1])) }
      const mitades=()=>{ if(J.cosa&&!(E&&/abraza|animal/.test(o.br)))conE(J.cosa)(D); for(const [h,n] of o.dedo?[[J.R,1],[J.L,-1]]:[[J.L,-1],[J.R,1]])if(zz(h)===1)brz(h,n,{cosa:conE(n>0?J.antes:J.antesL)}); else if(zz(h)===2)brz(h,n,{solo:'manga'}) };
      if(X.bufanda)SS.bufanda=D=>bufanda(D,G.cu+16,G.w*.44+9,xc,v);
      mitades(); inf('mano'); if(!(E&&k>.35))cb(()=>CAB[q](D,SS,K));
      if(!E&&J.camVe>1&&kp>=.5)camF(D,J.cam[0],J.cam[1],o.flash??0); for(const [h,n] of[[J.L,-1],[J.R,1]])if(zz(h)===2)brz(h,n,{solo:'codo',cosa:conE(n>0?J.antes:J.antesL)});
      if(J.tras&&!E)J.tras(D); if(o.burbujas)burb(D,0,G.fy+dy-30,o.burbujas) }
    if(o.mojado)goteo(D,o.mojado,G.w*1.1,G.T+120);
    if(o.cosa)o.cosa(D) });
  [D.esc,D.gros]=g0; T=T0; LJ=LJ0 };
window.cli=(D,q,x,y,s,o={},e=.74)=>pinta3(D,'F',q,x,y,s,o,e); window.cliP=(D,q,x,y,s,o={},e=.74)=>pinta3(D,'P',q,x,y,s,o,e); window.cliE=(D,q,x,y,s,o={},e=.74)=>pinta3(D,'E',q,x,y,s,o,e);

// ── DÓNDE ESTÁ CADA COSA ── (para tocar, alumbrar o encuadrar)
window.puntoCli=(v,q,x,y,s,que='cabeza',o={})=>{ const T0=T; T=tt; const {G,A}=esq(v,q,o), J=(v==='P'?posP:posF)(q,G,o,A); T=T0; const f=que==='farol'?(v==='P'?[A.n[0]+74,A.n[1]-150]:[26,-508+A.dy]):que==='mano'?(o.m1??J.R.m):que==='mano2'?(o.m2??J.L.m):que==='camara'?J.cam:que==='cara'?(v==='P'?A.cara:[0,A.fy]):v==='P'?A.coron:[0,A.fy]; const g=(o.gira===-1||o.mira===-1||v==='E'?-1:1); return [x+f[0]*s*g*(G.ex??1)*(o.ancho??1),y+f[1]*s*(G.ey??1)*(o.alto??1)] };
window.brillaCli=(x,y,quien,k=1,s=2.33,tinte=0)=>{ const K=PAL[quien][tinte%6], c=K.h, Y=y+(quien==='nudo'?-272:quien==='jefe'?-500:-420)*s; return [[[0,cla(c,.3),.62],[.22,c,.4],[.6,c,.14],[1,c,0]],x,Y,330*s,'screen',k] };
window.colorCli=(quien,tinte=0)=>PAL[quien][tinte%6].h;

// ── LOS 41 ── cliN(i): quien, tinte, extra, alto, ancho, f. 0 y 1, los dos primeros de la fila; 6, el de la 101; 7, la de la 205
const QS=['medusa','largo','nudo'], EX=[null,'gafas','mochila','gorro','sombrilla','bufanda'];
const LISTA41=[{quien:'largo',tinte:0},{quien:'nudo',tinte:0},{quien:'medusa',tinte:1,extra:'mochila'},{quien:'largo',tinte:3,extra:'gafas'},{quien:'nudo',tinte:2,extra:'gorro'},{quien:'medusa',tinte:4},{quien:'jefe',tinte:0},{quien:'medusa',tinte:0}]; for(let k=0;k<33;k++){ const j=Math.floor(k/3), n=k%3; LISTA41.push({quien:QS[(k+1)%3],tinte:1+(j*2+n)%5,extra:EX[(j+n*2+1)%6]}) }
LISTA41.forEach((c,i)=>{ c.f=i*2.37; if(i>1&&i!==6&&i!==7){ c.alto=1+((i*7)%11-5)*.014; c.ancho=1+((i*5)%9-4)*.016 } });
window.cliN=i=>({...LISTA41[((i%41)+41)%41]});
window.fila=(D,x,y,n,o={})=>{ const s=o.s??2.33, d=o.mira===-1?-1:1, paso=(o.paso??150)*s, v=o.vista??'P', fn={P:cliP,F:cli,E:cliE}[v], L=[]; for(let i=0,j=o.desde??0;i<n;j++){ const c=cliN(j); if((c.quien==='jefe'||(j%41===7))&&!o.todos)continue; L.push([c,i]); i++ }
  const uno=([c,i])=>{ const r=(i*37%17)/17-.5, X=x-d*i*paso+(i?r*paso*.16:0), Y=y-(i%2?1:0)*(o.fondo??5)*s, q=o.cada?.(i,c)??{}; if(X<V[0]-230*s||X>V[0]+V[2]+230*s)return; const br=o.br??(o.animales&&i%3!==1?'animal':o.marron&&i%2===0?'marron':i===0&&!o.anda?'libro':i%5===3?'caja':i%4===2&&!o.marron?'reposo':'maleta'); fn(D,c.quien,X,Y,s,{...c,lejos:o.lejos,mira:o.mira===-1?-1:undefined,anda:o.anda!=null?o.anda+i*1.9:undefined,br,que:['elefante','perro','conejo'][i%3],marron:{pesa:o.pesa??0},dx:v==='P'?70:0,luz:o.luz,...q},o.esc??.74) };
  L.filter(q=>q[1]%2).reverse().forEach(uno); L.filter(q=>!(q[1]%2)).reverse().forEach(uno) };
window.maletaM=(D,x,y,s,o={},e=.74)=>{ const g0=[D.esc,D.gros],T0=T,LJ0=LJ; T=tt+(o.f??0); if(D.tinta)T=Math.floor(T*8)/8; LJ=o.lejos?1:0; D.esc=e; D.gros=.5; D.g(`translate(${F2(x)} ${F2(y)}) scale(${s*(o.gira===-1?-1:1)} ${s})${o.rot?` rotate(${o.rot})`:''}`,()=>MM(D,{...o,canto:o.vista==='canto'})); [D.esc,D.gros]=g0; T=T0; LJ=LJ0 };
window.animalToalla=(D,x,y,s,que,e=.74)=>{ const g0=D.esc; D.esc=e; animalT(D,x,y,s,que); D.esc=g0 };
window.maletaCli=(D,x,y,s,tinte=0,e=.74)=>{ const g0=D.esc; D.esc=e; D.g(`translate(${x} ${y}) scale(${s})`,()=>maleta(D,0,-62,MALETAS[tinte%6])); D.esc=g0 };
}
