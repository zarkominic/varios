// 08 · NIEVE · DISEÑOS DEL REPARTO (v1, para aprobar). Se carga detrás de ../07-peluches/figuras.js (usa sus piezas: window.TALLER7)
//   gen(D,quien,x,y,s,o): lucas mateo olga santi irene ada (todos con sus opciones de siempre: animo, mx my, br, cab…)
//   vaho8(D,x,y,s,mira) el aliento: SOLO lo tiene lucas (pista) · los de fuera NO se dibujan: son solo voces (el usuario, 01/01/2027)
{
const {vz7,cz7,PEL,GOR,cuF,mez,bufF,bufP,pestF,pestP,barba,cuelloFr,cuelloP,TPJ,CAJ,mechas,n1}=window.TALLER7;
const clara=(c,k=.2)=>mez(c,'#ffffff',k), osc=(c,k=.3)=>mez(c,'#120a1c',k);
const NIEVE='#e9eff5';
// el plumífero, de frente: tronco acolchado. w ancho, y0 el borde de abajo
const plumF=(D,c,o,E,x)=>{ const w=x.an??50, y=o.sentado?-76:o.busto?-90:(x.bajo??-78), d=`M${-w-2} ${y}Q${-w-7} -140 ${-w+3} -196Q${-w+7} -220 -24 -226H24Q${w-7} -220 ${w-3} -196Q${w+7} -140 ${w+2} ${y}Q0 ${y+14} ${-w-2} ${y}z`; D.v(d,c,6.4,13,8);
  D.clip(d,()=>{ for(let a=-196;a<y-6;a+=x.paso??27){ D.l(`M${-w-10} ${a}Q0 ${a+13} ${w+10} ${a}`,3.2,osc(c,.45)); D.brillo(`M${-w+6} ${a+8}Q${-w*.4} ${a+15} -6 ${a+17}`,'#ffffff',.3,3) } }); D.l(d,6.4);
  if(E)return; D.l(`M0 -204V${y+10}`,7.4); D.l(`M0 -202V${y+8}`,3,x.cre??'#e8e2d4'); D.v(rr(-4,-186,8,13,3),x.cre??'#e8e2d4',2.4,1,1) };
// cuello alto
const altoF=(D,c,y=-226)=>{ D.v(`M-30 ${y-14}Q0 ${y-2} 30 ${y-14}Q36 ${y+4} 30 ${y+18}Q0 ${y+32} -30 ${y+18}Q-36 ${y+4} -30 ${y-14}z`,c,5.2,6,4); D.l(`M-28 ${y+4}Q0 ${y+17} 28 ${y+4}`,2.6,osc(c,.4)) };
// capucha caída con pelo, por detrás de la cabeza
const capucha=(D,c,pelo)=>{ D.v('M-52 6Q-60 -34 -36 -52Q0 -66 36 -52Q60 -34 52 6Q0 30 -52 6z',c,5.6,6,5); if(pelo){ let s='',n=15; for(let i=0;i<=n;i++){ const a=Math.PI*(1.06-1.12*i/n)+Math.PI, x=Math.cos(a)*53,y=-16+Math.sin(a)*41; s+=`${i?'Q':'M'}${i?`${n1(Math.cos(a-.19)*70)} ${n1(-16+Math.sin(a-.19)*56)} `:''}${n1(x)} ${n1(y)}` } D.v(s+'Q0 -40 -53 -10z',pelo,4.6,4,4) } };
const frio=(D,v)=>{ if(v)return; for(const q of[-1,1])D.brillo(el(q*19,-17,7,5),'#d2543f',.42); D.brillo(el(0,-21,7,6),'#d2543f',.6) };
// peinados propios: revuelto (lucas) y rizos cortos (santi)
PEL.revuelto={ f(D,W){ D.v('M-34 -33Q-45 -54 -38 -72L-46 -80L-31 -82Q-26 -97 -12 -95L-12 -106Q2 -103 8 -96L22 -103Q24 -92 31 -88L45 -89Q39 -78 40 -70Q44 -52 34 -33Q33 -46 29 -54Q22 -50 20 -60Q8 -46 -10 -47Q-2 -54 -3 -62Q-16 -48 -28 -47Q-32 -42 -34 -33z',W.pl,5.4,6,4); D.l('M-27 -58Q-26 -76 -12 -84M-8 -66Q-2 -82 10 -87M18 -66Q26 -74 27 -84M-34 -50Q-37 -60 -33 -68M34 -52Q37 -62 34 -72',2.3,W.cl) }, p:PEL.greña.p, e:PEL.greña.e };
PEL.rizoc={ f(D,W){ D.f('M-34 -46Q-38 -82 0 -84Q38 -82 34 -46Q20 -62 0 -60Q-20 -62 -34 -46z',W.pl); const L=[[-35,-44,8],[35,-44,8],[-36,-58,10],[36,-58,10],[-29,-74,12],[29,-74,12],[-14,-86,13],[15,-85,13],[1,-90,13],[-20,-64,9],[20,-64,9],[-7,-68,10],[8,-68,10]]; for(const [x,y,r] of L)D.v(el(x,y,r,r*.94),W.pl,4,2,2); let d=''; for(const [x,y,r] of L)d+=`M${n1(x-r*.45)} ${n1(y+r*.1)}q${n1(r*.1)} ${n1(-r*.6)} ${n1(r*.6)} ${n1(-r*.45)}`; D.l(d,2,W.cl) }, p:PEL.rizado.p, e:PEL.rizado.e };
// el reparto
const nieve=(nom,x)=>{ (window.REP8??={})[nom]=x; /* la ficha de cada uno: gente8.js le añade lo que falta */ const H=PEL[x.pe], go=(D,v,o)=>{ if(x.gor&&o.gorro!==0)GOR[x.gor[0]](D,v,x.gor[1],x.gor[2]) }, lar=x.pe==='melena'||x.pe==='rizado'||x.pe==='liso';
  const cz=cz7({w:x.w??29.5,h:x.h??72,j:x.j??1.5,r:x.r??9.4,oy:-35,ox:13.5,or:lar?[0,0]:[6.5,10],boca:-5,ba:9.2,nariz:x.nariz??'chica',nc:x.nc??mez(x.piel,'#b0503a',.34),oo:{lid:x.lid??.03,bolsa:x.bolsa??0},ceja:x.ceja,cejaW:x.cejaW??(x.m?3.8:5),cejaC:x.cejaC,rubor:x.rubor??.3,gafas:x.gafas,
    pielF:(D,W,o)=>{ if(x.m)pestF(D); if(x.ba)barba(D,W,o,x.ba,0); x.pielF?.(D,W,o) }, pielP:(D,W,o)=>{ if(x.m)pestP(D); if(x.ba)barba(D,W,o,x.ba,1) },
    pelo:{ d:(D,W,o,E)=>{ x.atras?.(D,W,o,E); if(!E)H.d?.(D,W,o) }, dp:(D,W,o)=>H.dp?.(D,W,o), f:(D,W,o)=>{ mechas(D,W.pl,x.mech??[[-4,-82,-16,11],[7,-83,14,14]],lar?0:o.desp??x.desp??0); H.f(D,W,o); go(D,'f',o); x.encimaCab?.(D,W,o) }, p:(D,W,o)=>{ H.p(D,W,o); go(D,'p',o) }, e:(D,W,o)=>{ H.e(D,W,o); go(D,'e',o) } } });
  vz7(nom,{r:x.c,pant:x.pant},{esc:x.esc,piel:x.piel,pelo:x.pelo,fase:x.fase,lomo:[44,48],tp:TPJ,cadera:CAJ,
    viste:(K,o,P)=>({pant:K.pant,cl:clara(x.pelo,x.pcl??.26),zap:x.zap??{bota:'#5a4338',cordon:'#e0cfa8'},rp:x.rp??[22,20,18],b:{r:[13,12,11],rm:x.rm??[22,20.5,18],mr:x.mr??14,...(x.q?{q:x.q}:{}),...(x.guante?{guante:x.guante,gCana:1}:{})},...(x.viste?.(K,o,P)??{})}),cab:cz.cab,
    pechoP(D,o,W){ D.l('M-38 -84Q4 -70 42 -86M-42 -56Q4 -42 44 -58M-42 -28Q4 -14 44 -30',2.8,osc(x.c,.45)) }, cuelloF(D,o,W,P){ cuelloP(D,P,12); D.v('M-18 -4Q0 10 20 -6L26 14Q4 28 -20 16z',x.cu??x.c,4.6,-3,3); if(x.buf)bufP(D,x.buf) },
    fr:{hom:x.hom??[46,-196],cad:x.cad??19,pie:x.pie??21,rp:x.rpF??[23,20,17],sil:[46,44,47,-78,-224],cab:cz.cabF,br:x.br??(()=>[[97,70,9],[83,70,9]]),
      cuerpo(D,o,W,P,E){ (x.cuerpo??plumF)(D,x.c,o,E,x,P) }, cuello(D,o,W,P,E){ cuelloFr(D,P,x.cuw??12.5); D.g('translate(0 226)',()=>{ if(x.alto!==0)altoF(D,x.cu??x.c); if(x.buf)bufF(D,x.buf,E) }); x.encimaCue?.(D,o,W,P,E) },
      encimaP(D,o,W,P,b){ x.encima?.(D,o,W,P,b) } }}) };

// ═══ LUCAS ═══ 20, TÚ. Plumífero rojo con un desgarrón que suelta relleno, capucha de pelo, tirita en la ceja, la pierna entablillada con dos palos y una bufanda rota. Es el único que echa vaho, tirita y tiene la nariz roja
nieve('lucas',{c:'#c8432f',cu:'#b0372a',pant:'#3d4a63',esc:.965,piel:'#e3b08c',pelo:'#5b3a26',pe:'revuelto',r:9.8,cejaW:4.6,fase:.3,an:49,mr:14,
  atras:(D,W,o,E)=>{ if(!E)capucha(D,'#a83527','#d9c3a0') }, pielF:(D)=>{ frio(D); D.g('translate(-15 -55) rotate(-24)',()=>{ D.v(rr(-11,-4,22,8,3.4),'#f0dcc0',2.6,1,1); D.k(-2,0,1.2,1.2,'#b98e6a'); D.k(2.4,0,1.2,1.2,'#b98e6a') }); D.l('M15 -11l7 3M17 -14l6 1',2,'#b3402f') },
  encimaCue:(D)=>{ /* el desgarrón */ D.g('translate(22 60)',()=>{ D.f('M-15 -16L14 -7L17 9L-9 15z','#7d241b'); for(const [a,b,r] of[[-8,-7,8],[2,-4,9],[11,1,7],[-4,6,8],[7,9,6.4],[14,15,4.6],[4,19,4]])D.v(el(a,b,r,r*.86),'#f4f1e8',2.6,1.5,1.5); D.l('M-16 -17L-21 -24M15 -8L22 -14M17 10L24 15',3.2) }) },
  encima:(D,o)=>{ if(o.sentado||o.busto||o.tablilla===0)return; const x=21; for(const q of[-1,1])D.v(`M${x+q*19-5} -78L${x+q*19+4} -80L${x+q*17+5} -14L${x+q*17-5} -13z`,'#a97d4d',4,2,2); for(const y of[-70,-45,-24]){ D.v(`M${x-25} ${y}Q${x} ${y+9} ${x+25} ${y-2}V${y+10}Q${x} ${y+20} ${x-25} ${y+12}z`,'#e0cfa8',4,3,3) } D.v(`M${x+20} -62l17 8l-12 7z`,'#e0cfa8',3.6,1,1); D.brillo(el(x-3,-34,10,7),'#a02a20',.75) }});

// ═══ MATEO ═══ 21, el que conducía. El más grande: barba, gorro de lana, parka verde larga
nieve('mateo',{c:'#4c6b4a',cu:'#3c573c',pant:'#3a342f',esc:1.07,piel:'#c98f68',pelo:'#33231c',pe:'corto',ba:1,pcl:.16,r:9.8,nariz:'chica',cejaW:5.6,lid:.02,rubor:.12,fase:1.4,an:59,bajo:-58,hom:[55,-196],cad:23,pie:25,rpF:[27,24,20],rm:[26,24,20],cuw:16,paso:33,gor:['lana','#d08a2e','#8f5a1e'],guante:'#6b4a32',cre:'#d8b45a',
  encimaCue:(D)=>{ for(const q of[-1,1])D.v(`M${q*16-(q<0?22:0)} 98h22v26q-11 6 -22 0z`,'#3f5a3e',3.8,3,3) }});

// ═══ OLGA ═══ 20. Alta y derecha: abrigo azul largo con capucha de pelo blanco, trenza rubia por delante, orejeras
nieve('olga',{m:1,c:'#3f6fa8',cu:'#33598a',pant:'#2f3550',esc:1.0,piel:'#f0c8ac',pelo:'#dcb05c',pe:'recogido',pcl:.45,r:9.8,nariz:'fina',cejaC:'#a87a34',fase:1.1,an:44,bajo:-36,hom:[42,-196],cad:17,pie:18,rpF:[19,17,15],rm:[20,18.5,16],cuw:11.5,paso:26,guante:'#f0eadc',zap:{bota:'#e8e0d0',cordon:'#8a7a6a'},
  encimaCab:(D)=>{ D.l('M-34 -42Q-36 -88 0 -90Q36 -88 34 -42',8.4); D.l('M-34 -42Q-36 -88 0 -90Q36 -88 34 -42',4.4,'#e6e0d4'); for(const q of[-1,1])D.v(el(q*35,-33,11,14),'#f4f0e6',4.6,3,3) },
  encimaCue:(D,o,W,P,E)=>{ if(E)return; for(const [x,y,r] of[[25,-14,9],[30,2,10.5],[32,19,11],[31,36,10.5],[29,52,9.5]]){ D.v(el(x,y,r,r*.92),'#dcb05c',4,3,2); D.l(`M${x-r*.6} ${y-r*.2}Q${x} ${y+r*.5} ${x+r*.6} ${y-r*.3}`,2,'#f4d898') } D.v(rr(23,58,11,8,3),'#c8432f',3,1,1); D.v('M21 66Q19 82 28 88Q38 82 36 66z','#dcb05c',3.8,2,2) }});

// ═══ SANTI ═══ 19. Flaco, gafas empañadas, pelo rizado y una bufanda a rayas el doble de larga que él
nieve('santi',{c:'#d9a638',cu:'#b98826',pant:'#5a4a3c',esc:.99,piel:'#b97d56',pelo:'#2a1e1c',pe:'rizoc',pcl:.26,r:8.6,nariz:'larga',gafas:[11,'#2a2228'],fase:2.8,an:40,hom:[38,-195],cad:16,pie:18,rpF:[16,14,12],rm:[17.5,16.5,14.5],cuw:10.5,w:27.5,paso:24,alto:0,guante:'#3a3440',
  encimaCue:(D,o,W,P,E)=>{ const c='#eadfc6',r='#7a3f6a', ray=(d,L)=>{ D.v(d,c,5,5,4); D.clip(d,()=>{ for(const q of L)D.l(q,8,r) }); D.l(d,5) }; if(!E){ ray('M-24 10L-4 12L-10 150L-32 148z',[28,58,88,118,146].map(y=>`M-50 ${y}H20`)); D.l('M-29 148v12M-22 149v12M-15 150v12',3,c) ; ray('M8 12L26 8L36 112L14 115z',[26,54,82,110].map(y=>`M0 ${y}H60`)); D.l('M18 115v11M25 114v11M32 113v11',3,c) } ray('M-30 -18Q0 0 30 -18Q40 2 30 20Q0 36 -30 20Q-40 2 -30 -18z',['M-22 -20L-30 26','M0 -12L-4 34','M20 -18L22 28']) }});

// ═══ IRENE ═══ 20. La más baja: mono de esquí morado con franja, gorro con dos borlas, siempre con la radio de la furgoneta
nieve('irene',{m:1,c:'#8a5aa8',cu:'#6f4590',pant:'#8a5aa8',esc:.865,piel:'#7d5038',pelo:'#1d1518',pe:'melena',pcl:.16,r:10.2,nariz:'redonda',cejaC:'#1d1518',fase:.9,an:45,hom:[42,-194],cad:19,pie:20,rpF:[23,21,19],rm:[20,19,17],cuw:11.5,paso:200,guante:'#e8d9b0',zap:{bota:'#3a3446',cordon:'#e8d9b0'},
  br:()=>[[97,70,9],[-64,54,56]],
  encimaCab:(D)=>{ D.v('M-36 -50Q-41 -93 0 -94Q41 -93 36 -50z','#e07a5f',5.2,7,4); D.clip('M-36 -50Q-41 -93 0 -94Q41 -93 36 -50z',()=>{ D.l('M-44 -72L-33 -80L-22 -72L-11 -80L0 -72L11 -80L22 -72L33 -80L44 -72',4.4,'#f6ead0') }); D.v('M-38 -60Q0 -50 38 -60L41 -24Q38 -14 31 -24L30 -45Q0 -36 -30 -45L-31 -24Q-38 -14 -41 -24z','#f6ead0',4.8,4,3); for(const q of[-1,1]){ D.v(el(q*30,-95,11,10.4),'#f6ead0',4.2,3,2); D.l(`M${q*36} -18Q${q*40} 0 ${q*36} 16`,5); D.l(`M${q*36} -18Q${q*40} 0 ${q*36} 16`,2.4,'#e07a5f') } },
  encimaCue:(D,o,W,P,E)=>{ D.clip('M-52 150Q-56 86 -44 28Q0 40 44 28Q56 86 52 150z',()=>{ D.f('M-60 50Q0 64 60 50V72Q0 86 -60 72z','#f0c66a'); D.l('M-60 50Q0 64 60 50M-60 72Q0 86 60 72',3.2) }) }});
const radio8=D=>D.g('rotate(-6) translate(0 -10)',()=>{ D.l('M20 -26L36 -74',3.8); D.v(rr(-30,-27,60,42,6),'#4a4f58',5,6,5); D.v(el(-13,-6,11.5,11.5),'#1e2026',3,1,1); D.l('M-20 -10h14M-21 -5h16M-20 0h14',1.8,'#78808c'); D.v(rr(5,-20,19,11,2),'#e8b04a',2.6,1,1); D.k(10,2,4,4,'#c8ccd0'); D.k(20,2,4,4,'#c8ccd0'); D.l('M-30 15l-14 9l5 9M-26 16l-10 14',2.6,'#b5622a') }); window.radio8=radio8;

// ═══ ADA ═══ La que ve a los muertos. Pelo negro, liso y mojado; rebeca gris demasiado fina para esa nieve; pálida; los ojos muy quietos. Ni vaho, ni nariz roja, ni nieve encima
PEL.liso={ d(D,W){ D.v('M-38 -46Q-46 -88 0 -88Q46 -88 38 -46Q48 10 42 62L34 54L30 78L22 58L16 70V0H-16V66L-24 56L-29 80L-35 54L-43 64Q-48 10 -38 -46z',W.pl,5.4,7,5) }, f(D,W){ D.v('M-36 2Q-46 -86 0 -88Q46 -86 36 2Q30 -14 30 -40Q22 -58 4 -72Q-4 -56 -24 -46Q-30 -30 -36 2z',W.pl,5.2,5,4); D.l('M-30 -30Q-26 -56 -2 -74M31 -28Q26 -56 10 -72M-36 -20Q-37 -50 -22 -70M36 -20Q36 -50 24 -68',2.2,W.cl) }, p:PEL.melena.p, e:PEL.melena.e };
nieve('ada',{m:1,c:'#5d7f83',cu:'#4c6a6e',pant:'#b9bcc4',esc:.93,piel:'#e8d8cf',nc:'#cbb0aa',pelo:'#15131c',pe:'liso',pcl:.2,r:10.4,nariz:'fina',lid:0,cejaW:3,cejaC:'#2a2630',ceja:'M-8 -51q8 -3 16 1',rubor:.08,fase:0,alto:0,hom:[38,-194],cad:13,pie:14,rpF:[13,11.5,10],rm:[16,15,14],cuw:10.5,w:28,zap:{c:'#2a2832'},
  viste:(K,o,P)=>({pant:P}), br:()=>[[95,66,6],[85,66,6]],
  cuerpo:(D,c,o,E,x,P)=>{ const y=o.sentado?-76:o.busto?-90:-52, f=`M-37 -130Q-44 -90 -52 ${y}Q-26 ${y+12} 0 ${y+6}Q26 ${y+14} 52 ${y}Q44 -90 37 -130z`; D.v(f,'#4d4560',5.8,10,7); D.l(`M-22 -112Q-28 -80 -30 ${y+4}M2 -108V${y+2}M24 -112Q30 -80 30 ${y+4}`,2.6,'#2f2a40'); const d='M-41 -98Q-45 -150 -40 -198Q-38 -220 -20 -224H20Q38 -220 40 -198Q45 -150 41 -98Q0 -86 -41 -98z'; D.v(d,c,6,11,7); D.f('M-13 -227L0 -176L13 -227z',P); D.l('M-18 -224L0 -172L18 -224',6.6); D.l('M-18 -224L0 -172L18 -224',3.2,clara(c)); D.l('M0 -172V-94',2.8); for(const b of[-158,-138,-118])D.k(5,b,2.8,2.8,'#3a3a48'); D.l('M-40 -106Q0 -94 40 -106',2.4,osc(c,.35)) },
  pielF:(D)=>{ for(const q of[-1,1])D.brillo(`M${q*6} -25Q${q*13} -19 ${q*21} -25`,'#6b6486',.7,3.4) }, encimaCue:(D)=>{ /* gotas del pelo */ for(const [x,y] of[[-34,92],[28,88]])D.v(`M${x} ${y}q-4 7 0 9q4 -2 0 -9z`,'#a9c4dc',2,0,0) }});

// ── LO QUE SE PINTA APARTE ──
window.vaho8=(D,x,y,s=1,mira=1)=>{ for(const [a,b,r,q] of[[0,0,9,.5],[17,-5,14,.42],[38,-13,19,.32],[63,-24,24,.2]]){ const X=x+mira*a*s,Y=y+b*s,R=r*s*1.5,g=C.createRadialGradient(X,Y,0,X,Y,R); g.addColorStop(0,`rgba(235,244,255,${q})`); g.addColorStop(1,'rgba(235,244,255,0)'); C.fillStyle=g; C.fillRect(X-R,Y-R,2*R,2*R) } };
const halo8=window.halo8=(x,y,r,c,a)=>{ const g=C.createRadialGradient(x,y,r*.05,x,y,r); g.addColorStop(0,`rgba(${c},${a})`); g.addColorStop(.4,`rgba(${c},${a*.35})`); g.addColorStop(1,`rgba(${c},0)`); C.fillStyle=g; C.fillRect(x-r,y-r,2*r,2*r) };
// el haz del ojo: sale de (x,y) hacia a grados, con largo L y media apertura ab
const haz8=window.haz8=(x,y,a,L,ab=12,k=.5)=>{ C.save(); C.globalCompositeOperation='screen'; const g=C.createRadialGradient(x,y,4,x,y,L); g.addColorStop(0,`rgba(226,240,255,${k})`); g.addColorStop(.5,`rgba(200,224,255,${k*.4})`); g.addColorStop(1,'rgba(190,216,255,0)'); C.fillStyle=g; const r=Math.PI/180; for(const q of[1,.62]){ C.beginPath(); C.moveTo(x,y); C.lineTo(x+Math.cos((a-ab*q)*r)*L,y+Math.sin((a-ab*q)*r)*L); C.lineTo(x+Math.cos((a+ab*q)*r)*L,y+Math.sin((a+ab*q)*r)*L); C.closePath(); C.fill() } C.restore() };
window.PIEZAS8={nieve,plumF,altoF,capucha,frio,clara,osc}; // las piezas, para gente8.js
}
