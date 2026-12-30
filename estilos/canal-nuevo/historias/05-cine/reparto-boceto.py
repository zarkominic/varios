R='/home/user/varios/estilos/canal-nuevo/'
f=open(R+'03-hotel/figuras.js').read().rstrip(); assert f.endswith('}')
open(R+'historias/05-cine/_fig.js','w').write(f[:-1]+open(R+'historias/05-cine/reparto-boceto.js').read()+'\n}\n')
h=open(R+'03-hotel/pr-figuras.html').read().split('<script>\n')[0].replace('../motor/','../../motor/').replace('src="figuras.js"','src="_fig.js"')
h+=r'''<script>
escala(1); window.FIN=16;
const L_=(D,x,y,a,b)=>{ D.t(x,y,38,a,'#fbf1d6',0,'text-anchor="middle"'); D.t(x,y+42,25,b,'#c9bba6',0,'text-anchor="middle"') };
const vela=(D,k=1)=>D.g(`translate(0 -14) scale(${k})`,()=>{ D.v('M-5 -34H5V16H-5z','#f3eee1',3,1,1); D.l('M-5 -20L5 -28M-5 -6L5 -14M-5 8L5 0',3,'#d8482f'); D.l('M0 -34v-6',2.4); D.v('M0 -62Q11 -48 0 -39Q-11 -48 0 -62z','#ffc94a',2.4,0,0); D.f('M0 -54Q5 -47 0 -42Q-5 -47 0 -54z','#fff3c4') });
const halo=(x,y,r,c='255,196,96',a=.34)=>{ const g=C.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,`rgba(${c},${a})`); g.addColorStop(1,`rgba(${c},0)`); C.fillStyle=g; C.fillRect(0,0,1920,1080) };
const sala=(D)=>{ const g=C.createLinearGradient(0,0,0,850); g.addColorStop(0,'#1d1626'); g.addColorStop(1,'#4a2433'); C.fillStyle=g; C.fillRect(0,0,1920,1080); for(let x=0;x<1920;x+=96){ C.fillStyle='#00000030'; C.fillRect(x,0,40,850); C.fillStyle='#ffffff08'; C.fillRect(x+44,0,20,850) } C.fillStyle='#1b1420'; C.fillRect(0,850,1920,230); C.fillStyle='#6b2434'; C.fillRect(0,846,1920,12) };
const HO=[
 D=>{ sala(D); [420,960,1500].forEach(x=>halo(x,480,430)); const Y=858,s=2.55;
  gen(D,'dani',420,Y,s,{mx:.2,obj2:()=>vela(D,1),br:[[86,72,12],[62,64,-34]]}); gen(D,'alma',960,Y,s,{tel:1}); gen(D,'hugo',1500,Y,s,{lid:0});
  L_(D,420,930,'Tú, Dani, 20 años','proyeccionista, segunda semana'); L_(D,960,930,'Alma, 19 años','encerrada en la taquilla, al teléfono'); L_(D,1500,930,'Hugo, 19 años','el más amable de todos') },
 D=>{ sala(D); [270,730,1190,1650].forEach(x=>halo(x,480,380)); const Y=858,s=2.4;
  gen(D,'bruno',270,Y,s,{}); gen(D,'noa',730,Y,s,{}); gen(D,'marta',1190,Y,s,{animo:'susto'}); gen(D,'teo',1650,Y,s,{mx:-.3});
  L_(D,270,930,'Bruno, 22 años','repartidor, con tres pizzas'); L_(D,730,930,'Noa, 18 años','estudia enfermería, lee los labios'); L_(D,1190,930,'Marta, 18 años','su amiga desde la guardería'); L_(D,1650,930,'Teo, 21 años','estudia cine, lo apunta todo') },
 D=>{ // el vestíbulo, desde la taquilla
  const g=C.createLinearGradient(0,0,0,1080); g.addColorStop(0,'#0c0a12'); g.addColorStop(1,'#2b1722'); C.fillStyle=g; C.fillRect(0,0,1920,1080); halo(960,430,820,'190,60,60',.5);
  D.f('M0 860H1920V1080H0z','#160e16'); for(let i=0;i<9;i++)D.l(`M${960+(i-4)*120} 860L${960+(i-4)*330} 1080`,3,'#2a1620');
  D.v('M640 90H1280V862H640z','#3a1a22',9,8,8); for(const q of[0,1]){ const x=664+q*300; D.v(`M${x} 114H${x+292}V860H${x}z`,'#a32a34',7,10,10); for(let j=0;j<7;j++)for(let i=0;i<4;i++){ const a=x+36+i*73,b=170+j*100; D.l(`M${a-36} ${b}L${a} ${b-50}L${a+36} ${b}L${a} ${b+50}z`,2.4,'#6f1a26'); D.k(a,b,5,5,'#d8b45a') } } for(const q of[-1,1])D.v(el(960+q*22,520,10,42),'#d8b45a',5,3,3);
  D.v('M790 78H1130V150H790z','#1a1118',6,3,3); D.t(960,130,50,'SALA','#f0c84a',0,'text-anchor="middle"');
  const alto=(x,y,s,m,inc)=>D.g(`translate(${x} ${y}) scale(${s*m} ${s}) rotate(${inc})`,()=>{ const N='#07060a', P=[...[-1,1].map(q=>`M${q*34} -470Q${q*74} -430 ${q*60} -300Q${q*52} -200 ${q*62} -128l${q*8} 46l${q*-6} -20l${q*-2} 32l${q*-8} -30l${q*-6} 26l${q*-4} -40Q${q*28} -260 ${q*30} -420z`),'M-46 -470Q0 -500 46 -470Q40 -280 30 -210L34 0H6L0 -190L-6 0H-34L-30 -210Q-40 -280 -46 -470z','M-14 -470L-12 -520Q-34 -540 -30 -590Q-24 -632 2 -632Q30 -630 30 -588Q32 -540 13 -520L14 -470z']; for(const d of P)D.l(d,6,'#6e2630'); for(const d of P)D.f(d,N) });
  [[520,868,1.02,1,5],[1400,868,1.04,-1,5],[700,880,1.16,1,2],[1225,882,1.13,-1,2],[850,892,1.08,1,1],[1080,894,1.2,-1,1],[965,905,1.24,1,0],[350,874,.98,1,7],[1570,872,.97,-1,7]].forEach(([x,y,z,m,i])=>alto(x,y,z*.9,m,i));
  // ranura de la taquilla
  C.fillStyle='#050408'; C.beginPath(); C.rect(0,0,1920,1080); C.roundRect(110,60,1700,880,30); C.fill('evenodd'); D.l('M140 60H1780Q1810 60 1810 90V910Q1810 940 1780 940H140Q110 940 110 910V90Q110 60 140 60z',10,'#4a4a56');
  L_(D,960,995,'Lo que ve Alma por la ranura','no entran: esperan a que alguien les abra') },
 D=>{ const g=C.createLinearGradient(0,0,0,1080); g.addColorStop(0,'#15101c'); g.addColorStop(1,'#2a1a26'); C.fillStyle=g; C.fillRect(0,0,1920,1080); halo(960,440,900,'255,170,80',.3);
  D.v('M120 640Q960 560 1800 640L1870 930H50z','#7a2a38',9,14,10); D.v('M330 560Q960 470 1590 560Q1680 760 1580 880Q960 960 340 880Q240 760 330 560z','#cfc2aa',9,14,12);
  D.g('translate(960 500) rotate(-4)',()=>{ D.v('M-420 -440H420V400H-420z','#6b4a2a',9,12,10); const d='M-380 -400H380V360H-380z'; D.f(d,'#2b2430'); D.clip(d,()=>{ C.fillStyle='#241a28'; C.fillRect(-400,-420,800,800); for(let i=-3;i<4;i++)D.f(`M${i*120} -420L${i*190} 380h60L${i*120+50} -420z`,'#33222f'); gen(D,'hugo',0,1270,5.6,{busto:1,sonrie:.62,lid:0,pu:.62,my:.1,br:[null,null]}); D.f('M-380 -400H380V360H-380z','#10081855'); D.brillo('M-330 -120L-120 -380M-330 -20L-20 -390','#ffffff',.16,16) }); D.l(d,8) });
  D.v('M1610 640Q1700 600 1790 640Q1790 690 1700 694Q1610 690 1610 640z','#d8b45a',7,8,6); D.g('translate(1700 610) scale(2.6)',()=>vela(D,1)); halo(1700,490,280);
  L_(D,960,995,'Día 21: lo que se ve en el espejo','no parpadea nunca') } ];
window.pinta1=t=>{ const n=Math.floor(t); tt=1.1; _id=0; C.setTransform(1,0,0,1,0,0); C.scale(ESC,ESC); V=[0,0,1920,1080]; const D=Pintor('color'); HO[n](D); D.esc=1 };
document.fonts.load('700 60px Cav').then(()=>document.fonts.ready).then(()=>{document.title='listo'});</script>
'''
open(R+'historias/05-cine/_rep.html','w').write(h)
