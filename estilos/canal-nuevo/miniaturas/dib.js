// Las cinco miniaturas. 1920×1080. Abajo a la derecha (x>1650, y>940) YouTube pone la duración: nada importante ahí.
{ escala(1); window.FIN=9;
const ROJO='#d3202a', NAR='#ef6a10', NEG='#0d0a12';
const halo=(x,y,r,c,a,m)=>{ C.save(); if(m)C.globalCompositeOperation=m; const g=C.createRadialGradient(x,y,10,x,y,r); g.addColorStop(0,`rgba(${c},${a})`); g.addColorStop(1,`rgba(${c},0)`); C.fillStyle=g; C.fillRect(0,0,1920,1080); C.restore() };
const vin=(x,y,c='#5a4a78',r0=640,r1=1300)=>{ C.save(); C.globalCompositeOperation='multiply'; const h=C.createRadialGradient(x,y,r0,x,y,r1); h.addColorStop(0,'#fff'); h.addColorStop(1,c); C.fillStyle=h; C.fillRect(0,0,1920,1080); C.restore() };
const caja=(x0,y0,x1,y1,f)=>{ C.save(); C.beginPath(); C.rect(x0,y0,x1-x0,y1-y0); C.clip(); f(); C.restore() };
// el plazo, en blanco, y debajo la banda con el sitio; (x,y) = esquina de arriba, w = ancho de los dos, g = giro
const titulo=(x,y,w,a,b,col,g=-2.5)=>{ C.save(); C.translate(x,y); C.rotate(g*Math.PI/180); C.lineJoin='round'; C.textBaseline='alphabetic';
  const mide=(t,an)=>{ C.font='100px Ant'; return an/C.measureText(t).width*100 }, s=Math.min(330,mide(a,w)), h1=s*.93; C.font=`${s}px Ant`; C.shadowColor='rgba(0,0,0,.55)'; C.shadowBlur=40; C.shadowOffsetY=10; C.strokeStyle=NEG; C.lineWidth=s*.17; C.strokeText(a,0,h1); C.shadowColor='transparent'; C.fillStyle='#fff'; C.fillText(a,0,h1);
  const an=C.measureText(a).width, s2=Math.min(165,mide(b,an-44)), h2=s2*1.2, yb=h1+30; C.fillStyle=NEG; C.fillRect(-22,yb-12,an+44,h2+24); C.fillStyle=col; C.fillRect(-10,yb,an+20,h2); C.font=`${s2}px Ant`; C.fillStyle='#fff'; const q=C.measureText(b); C.fillText(b,(an-q.width)/2,yb+h2/2+(q.actualBoundingBoxAscent-q.actualBoundingBoxDescent)/2); C.restore() };
const ojo0=window.ojo; const ojosGrandes=(k=1.42)=>{ window.ojo=(D,x,y,r,o)=>ojo0(D,x+(x<0?-2:2),y+2.5,r*k,o) };
const golpe=(D,x,y,L,c='#ffe45e')=>{ for(const [a,r0,r1,w] of L){ const q=a*Math.PI/180,p=(a+90)*Math.PI/180; const P=(r,d)=>`${(x+Math.cos(q)*r+Math.cos(p)*d).toFixed(1)} ${(y+Math.sin(q)*r+Math.sin(p)*d).toFixed(1)}`; D.v(`M${P(r0,-w)}L${P(r1,0)}L${P(r0,w)}z`,c,9,0,0) } };
const base=()=>{ _id=0; tt=3.3; V=[0,0,1920,1080]; const k=LIENZO.width/1920; C.setTransform(k,0,0,k,0,0); return Pintor('color') };
const Q={
bunker:ver=>{ ojosGrandes(1.5); let k=LIENZO.width/1500; V=[300,-905,1500,844]; C.setTransform(k,0,0,k,-V[0]*k,-V[1]*k); C.save(); mundo({luz:'linterna',foco:[900,-520,1100],latas:26,regla:0,rayas:5,lin:14,tun:0,man:null,cosas:0,mesa:0,cama:null,agua1:0,agua2:0,bidX:'fuera'}); C.restore();
  const D=base(); halo(620,380,1000,'255,150,40',.75,'overlay'); halo(760,300,900,'255,170,70',.42,'screen');
  C.fillStyle=grad(1180,0,1920,0,[[0,'#24407a'],[1,'#0e1638']]); C.fillRect(1180,0,740,1080); const r=rnd(5); for(let i=0;i<70;i++){const x=1250+r()*680,y=r()*1080,a=5+r()*13;D.k(x,y,a,a*.7,r()>.5?'#2f5296':'#0f1a40')} D.gros=1.5; for(const [x,y,a,b] of[[1860,600,64,44],[1420,1010,60,36],[1700,1030,70,40]])D.v(el(x,y,a,b),'#48689e',8,10,8);
  for(let i=0;i<4;i++){const y=-40+i*290;D.v(rr(1130,y,170,276,6),'#aab0c0',10,14,10);D.l(`M1155 ${y+60}h60M1200 ${y+200}h70`,4,'#7d8496')}
  // el boquete en el muro, y el puño que entra
  D.v('M1118 470L1190 430L1170 500L1330 440L1330 960L1200 930L1180 1000L1130 900L1090 860L1130 780L1080 690L1130 600z','#141f4c',12,0,0); D.l('M1180 440l-30 -110l44 -80l-30 -100M1160 990l30 60M1200 430l70 -90',9,'#1a141c');
  halo(1420,720,620,'120,200,255',.5,'screen'); manoC(D,1335,705,180,2.45,{ropa:'fermin',agarra:'puno',sucio:.6,carbon:.6});
  D.gros=1.3; golpe(D,1190,700,[[188,130,330,26],[212,140,330,26],[236,170,380,26],[164,130,300,24]]); for(const [x,y,s] of[[1010,420,34],[900,520,22],[1040,930,34],[1060,330,20]])D.v(`M${x-s} ${y}l${s*.7} ${-s}l${s*1.1} ${s*.6}l${-s*.4} ${s}z`,'#aab0c0',7,4,4);
  D.gros=1.15; cap(D,440,2225,7.1,{susto:1,grita:.9,lid:0,mx:1,my:.2,gira:-6,sudor:1,ropa:'camiseta',br:[[104,28],null]});
  vin(820,560); if(ver<2)titulo(1140,36,700,ver?'14 DAYS':'14 DÍAS',ver?'IN A BUNKER':'EN UN BÚNKER',NAR,2) },
zombis:ver=>{ const D=base(), X=1010, q=rnd(4); C.fillStyle=grad(0,0,0,1080,[[0,'#8a3018'],[1,'#f08030']]); C.fillRect(0,0,X,1080); D.gros=1.5; for(let j=0;j<10;j++)for(let i=-1;i<6;i++)D.v(rr(i*220+(j%2?110:0)+4,j*112+4,210,102,8),['#c2552c','#d26234','#b54a26'][Math.floor(q()*3)],5,8,7);
  halo(200,760,1100,'255,190,70',.6,'screen'); C.fillStyle=grad(0,0,0,1080,[[0,'#14307a'],[1,'#58a0e0']]); C.fillRect(X,0,1920-X,1080);
  caja(X,0,1920,1080,()=>{ D.gros=1.25; for(let i=0;i<70;i++)D.k(X+q()*(1920-X),q()*1080,3+q()*8,3+q()*8,'#eef7ff'); vecF(D,'farma',1420,1290,4.1,{helado:.8,lid:0,mx:-1,grita:.6}); vecF(D,'elvira',1880,1600,5,{helado:.8,lid:0,mx:-1,grita:.7}); vecF(D,'cartero2',1660,1800,5.4,{helado:.8,lid:0,mx:-1,grita:1,br:[[-110,62,8],[80,60]],palma1:1}); halo(1600,300,900,'90,190,255',.12,'screen') });
  D.gros=1.15; const Y=2120,S=6.2,b={gira:0,mx:0,my:0,harina:0,boca:'seria'}; ojosGrandes(1.3);
  caja(0,0,X,1080,()=>panF(D,X,Y,S,{...b,ropa:'faena',susto:1,grita:.8,lid:0,sudor:1,br:[[-128,74,-14],[80,60]],palma1:1})); caja(X,0,1920,1080,()=>panF(D,X,Y,S,{...b,ropa:'faena',noche:1,frio:1,grita:.8,lid:0,br:[[100,60],[64,74]]}));
  { const g=C.createLinearGradient(X-30,0,X+30,0); g.addColorStop(0,'rgba(255,214,130,0)'); g.addColorStop(.5,'rgba(235,245,255,1)'); g.addColorStop(1,'rgba(150,200,255,0)'); C.fillStyle=g; C.fillRect(X-30,0,60,1080) }
  MORD(D,342,520); vin(X,480,'#6a5a88'); if(ver<2)titulo(56,660,560,ver?'30 DAYS':'30 DÍAS',ver?'BITTEN':'MORDIDO',ROJO) },
hotel:ver=>{ const D=base(); C.fillStyle=grad(0,0,0,1080,[[0,'#0f5a52'],[1,'#1f8a70']]); C.fillRect(0,0,1920,1080); D.gros=1.4; for(let i=0;i<14;i++)D.f(`M${i*150-20} 0h64v1080h-64z`,'#157063'); halo(1560,190,1000,'255,226,110',.6,'screen'); halo(170,330,600,'255,120,80',.45,'screen');
  D.v('M560 -40H1120V300H560z','#8a5230',10,10,14); for(let i=0;i<10;i++){ const x=612+i%5*113,y=50+Math.floor(i/5)*150; D.f(`M${x-40} ${y-46}h80v128h-80z`,'#5f351f'); D.k(x,y-30,7,7,'#ffd060'); D.l(`M${x} ${y-26}v30`,5,'#f0dca0'); D.v(`M${x-17} ${y+2}h34l5 58h-44z`,'#e0483a',6,4,4) }
  D.gros=1.1; cli(D,'medusa',285,1560,3.5,{br:'cinco',fijo:1,mira:[.9,.1],f:2}); cli(D,'jefe',1530,2380,5.1,{br:'reposo',boca:.6,fijo:1,mira:[-.9,.35],techo:478});
  D.gros=1.15; gen(D,'recep',905,2230,6.6,{sonrie:1,sudor:1,susto:.6,fijo:1,mx:.95,my:-.12,br:[[98,60],[82,60]]});
  D.v('M-60 970H1980V1160H-60z','#a85a34',12,0,22); D.v('M-60 945H1980V1008H-60z','#d87c44',12,0,10); D.l('M-20 966H1940',7,'#ffb878');
  vin(1000,480,'#4e4678',680,1350); if(ver<2)titulo(50,700,590,ver?'30 DAYS':'30 DÍAS',ver?'ALIEN HOTEL':'HOTEL DE ALIENS',ROJO) },
bunker2:ver=>{ ojosGrandes(1.5); const D=base(), S=650; C.fillStyle=grad(0,0,0,S,[[0,'#e08a34'],[1,'#ffc060']]); C.fillRect(0,0,1920,S); D.gros=1.4; for(let i=0;i<13;i++)D.f(`M${i*160} 0h74v${S}h-74z`,'#e89a40');
  D.v('M-40 330H1960V700H-40z','#b9622c',10,8,12); for(let i=0;i<8;i++)D.v(rr(20+i*250,370,215,330,10),'#cf7434',7,8,8); halo(560,260,1000,'255,235,150',.55,'screen');
  D.gros=1.15; caja(0,0,1920,S+20,()=>cap(D,520,1955,6.7,{susto:1,grita:.7,lid:0,mx:.75,my:1,gira:8,sudor:1,ropa:'camisa',sucio:.4,br:[[104,28],null]}));
  // el suelo en corte y la tierra azul
  C.fillStyle=grad(0,S,0,1080,[[0,'#26488e'],[1,'#0c1438']]); C.fillRect(0,S,1920,440); const r=rnd(9); for(let i=0;i<90;i++){const x=r()*1920,y=S+90+r()*360,a=5+r()*13;D.k(x,y,a,a*.7,r()>.5?'#3560ae':'#101c48')} D.gros=1.5; for(const [x,y,a,b] of[[1780,860,70,46],[930,980,60,38]])D.v(el(x,y,a,b),'#48689e',8,10,8);
  for(let i=0;i<8;i++)D.v(rr(-30+i*250,S,244,84,6),'#b9bfcc',10,10,10);
  const FX=1330; D.v(`M${FX-250} ${S-6}L${FX-150} ${S+36}L${FX-200} ${S+100}L${FX+200} ${S+100}L${FX+160} ${S+40}L${FX+260} ${S-6}L${FX+90} ${S-46}L${FX} ${S-14}L${FX-110} ${S-54}z`,'#16275c',11,0,0); halo(FX,S+130,520,'120,200,255',.6,'screen');
  C.save(); C.filter='hue-rotate(188deg) saturate(.75) brightness(.95)'; manoC(D,FX,S+75,-90,2.35,{ropa:'fermin',agarra:'puno',sucio:.6,carbon:.6}); C.filter='none'; C.restore();
  D.gros=1.3; golpe(D,FX,S+60,[[-168,250,450,30],[-12,250,450,30],[-146,250,430,28],[-34,250,430,28]]); for(const [x,y,s] of[[FX-300,S-90,24],[FX+300,S-70,28],[FX+210,S-150,16]])D.v(`M${x-s} ${y}l${s*.7} ${-s}l${s*1.1} ${s*.6}l${-s*.4} ${s}z`,'#b9bfcc',7,4,4);
  vin(900,520); if(ver<2){ titulo(1060,30,640,ver?'16 DAYS':'16 DÍAS',ver?"WHO'S THERE?":'¿QUIÉN LLAMA?',ROJO,2); C.save(); C.translate(60,860); C.rotate(-.045); C.font='130px Ant'; const t=ver?'PART 2':'PARTE 2',w=C.measureText(t).width; C.fillStyle=NEG; C.fillRect(-12,-12,w+84,184); C.fillStyle='#ffd028'; C.fillRect(0,0,w+60,160); C.fillStyle=NEG; C.fillText(t,30,130); C.restore() } },
cine:ver=>{ const D=base(); C.fillStyle=grad(0,0,0,1080,[[0,'#7a1424'],[1,'#c02a3a']]); C.fillRect(0,0,1920,1080); D.gros=1.4; for(const x of[-30,50,1700,1790,1880])D.v(`M${x} -20h84q-16 500 6 1120h-90z`,'#b0202e',8,12,8);
  // la pantalla: tú, y los de fuera detrás
  const P=rr(150,50,1500,900,10); D.v('M120 20H1680V980H120z','#20131c',12,0,0); C.save(); C.clip(P2(P)); C.fillStyle=grad(0,50,0,950,[[0,'#dfe9f2'],[1,'#8fa6bd']]); C.fillRect(0,0,1920,1080); halo(560,300,800,'255,255,255',.8);
  D.gros=1.1; for(const [i,x,y,s] of[[0,230,1290,3.05],[7,850,1290,3.05]])alto5(D,x,y,s,{i});
  C.filter='grayscale(1) contrast(1.1) brightness(1.08)'; gen(D,'dani',540,1500,4.5,{susto:1,animo:'panico',grita:1,lid:0,mx:0}); C.filter='none'; C.restore(); D.l(P,12);
  halo(1500,520,520,'255,190,90',.3,'screen');
  D.v('M880 1120V760Q890 640 1010 640H1720Q1830 640 1840 760V1120z','#a8222e',13,14,20); 
  D.gros=1.15; const o={animo:'panico',grita:1,susto:1,sudor:1,lid:0,mx:-1,my:-.05,vela:1,velaM:1}; gen(D,'dani',1370,2010,6.6,o); { const p=llama5('gen','dani',1370,2010,6.6,o); window.LL=p; halo(p[0],p[1],330,'255,200,90',.5,'screen') }
  vin(1000,500,'#4e3a68',700,1350); if(ver<2)titulo(50,680,600,ver?'30 DAYS':'30 DÍAS',ver?'IN A THEATER':'EN UN CINE',ROJO) },
// NIEVE · A: tu cara a un palmo, los ojos de par en par, y una mano helada, de no se sabe quién, que te tapa la boca; detrás, el techo que cede bajo la nieve
nieve:ver=>{ const D=base(); C.save(); C.translate(-700,-260); C.scale(1.9,1.9); cabana8({pasos:5,luz:'gris',estufa:0,cam:'techo',agujeros:9,brote:0}); C.restore(); const D2=base(); D2.gros=1; C.save(); C.globalCompositeOperation='multiply'; C.fillStyle='#a9bdf0'; C.fillRect(0,0,1920,1080); C.restore(); halo(1180,420,980,'120,175,255',.75,'screen'); { const r=rnd(11); for(let i=0;i<70;i++){ const q=4+r()*10; D2.brillo(el(r()*1900,r()*1000,q,q),'#ffffff',.85) } }
  D2.gros=1.15; gen(D2,'lucas',1230,2790,9.6,{gorroIrene:1,bufanda:0,animo:'panico',susto:1,lid:0,sudor:1,mx:.75,my:.35,fijo:1,tirita:0,br:[[96,66,6],[84,66,6]],boca:'seria'});
  halo(1190,470,560,'255,205,160',.5,'overlay');
  C.save(); C.filter='hue-rotate(178deg) saturate(.42) brightness(1.1)'; manoC(D2,1405,868,188,3.3,{agarra:'lata',ropa:'n8_lucas',guante:0,la:1900,sinPulgar:1}); C.filter='none'; C.restore();
  { const r=rnd(5); D2.gros=1; for(let i=0;i<46;i++){ const x=1260+r()*640,y=640+r()*420,q=4+r()*9; D2.brillo(el(x,y,q*1.4,q),'#ffffff',.6) } }
  vin(1120,480,'#3a4a90',760,1450); if(ver<2)titulo(50,680,620,ver?'12 DAYS':'12 DÍAS',ver?'UNDER THE SNOW':'BAJO LA NIEVE',ROJO) },
// A · el mapache entero de cabeza, tus ojos en la boca cosida, y el Cazador detrás con la aguja
peluches:ver=>{ const D=base(), S=7.4, X=1230, Y=2290; C.fillStyle=grad(0,0,1920,0,[[0,'#1c3a9a'],[.5,'#3a3a9c'],[1,'#8a3f8e']]); C.fillRect(0,0,1920,1080); D.gros=1.3;
  for(let i=0;i<9;i++)D.f(`M${i*240-60} -20h120v1120h-120z`,i%2?'#3a48a8':'#3040a0'); for(const [x,y] of[[70,90],[1800,80],[1690,40]]){ halo(x,y,170,'255,190,90',.6,'screen'); D.k(x,y,19,19,'#ffd98a') }
  halo(400,420,900,'130,190,255',.45,'screen'); D.gros=1.2; cazador7(D,400,2010,4.5,{pose:'quieto',mira:0,farol:0,aguja:0,cab:9});
  D.gros=1; traje7(D,'nico',X,Y,S,{pose:'quieto',punt:9,ojos:{animo:'panico',mx:-.7,my:0,lid:0,fijo:1},br:0}); 
  halo(1265,680,300,'255,190,130',.2,'screen'); halo(1265,680,330,'255,200,150',.85,'overlay'); HIL(D,[[1905,770],[1800,520],[1700,690],[1560,610]]); AGU(D,1560,610,112,2.1); vin(1050,520,'#54488a',700,1400); if(ver<2)titulo(50,710,620,ver?'15 NIGHTS':'15 NOCHES',ver?'TRAPPED':'ATRAPADO',ROJO) },
// B · la boca cosida, enorme, tus ojos dentro y la aguja que viene
peluches2:ver=>{ window.SIN_FONDO=1; C.save(); const k=LIENZO.width/1920; C.setTransform(k*1.22,0,0,k*1.22,-k*190,-k*315); tt=3.3; bocaC7({punt:13,ojos:{animo:'panico',mx:.95,my:-.1,lid:0},luz:'feria'}); C.restore(); const D=base(); halo(960,420,620,'255,190,130',.14,'screen'); halo(960,420,620,'255,200,150',.5,'overlay'); D.gros=1.5; AGU(D,1610,355,100,2.5); vin(960,430,'#54488a',700,1400); if(ver<2)titulo(50,705,620,ver?'15 NIGHTS':'15 NOCHES',ver?'TRAPPED':'ATRAPADO',ROJO) },
// C · tu cara, grande y gritando, detrás de los hilos rojos, agarrado a ellos como a unos barrotes
peluches3:ver=>{ const D=base(), r=rnd(8); C.fillStyle='#08060c'; C.fillRect(0,0,1920,1080); halo(1150,520,760,'150,60,40',.55,'screen');
  D.gros=1.2; gen(D,'nico',1150,2230,7.3,{animo:'panico',grita:1,susto:1,lid:0,sudor:1,mx:-.25,my:-.05,fijo:1,gira:-4,br:[aBr('nico',1150,2230,7.3,735,660,0),aBr('nico',1150,2230,7.3,1605,680,1)]}); C.save(); C.globalCompositeOperation='multiply'; { const g=C.createRadialGradient(1120,470,200,1120,470,780); g.addColorStop(0,'#ffe9d2'); g.addColorStop(.55,'#a87a78'); g.addColorStop(1,'#1c1020'); C.fillStyle=g; C.fillRect(0,0,1920,1080) } C.restore();
  const DIE=()=>{D.gros=1.25; for(const [x,y,w,h,g] of[[520,170,160,250,-24],[760,20,160,230,-7],[985,-25,160,190,-2],[1320,-25,160,190,3],[1560,20,160,230,8],[1800,170,160,250,24],[760,1060,140,-170,6],[1000,1120,140,-150,2],[1310,1120,140,-150,-2],[1560,1070,140,-170,-7]]){ C.save(); C.translate(x,y); C.rotate(g*Math.PI/180); D.v(`M${-w/2} ${-h*.3}Q${-w*.3} ${h*.5} 0 ${h}Q${w*.3} ${h*.5} ${w/2} ${-h*.3}z`,'#cdbb92',8,12,6); C.restore() } };
  // la tela: un agujero de borde desgarrado, con dientes de fieltro
  const bor=(rx,ry,n,a,sem)=>{ const q=rnd(sem); let d=''; for(let i=0;i<n;i++){ const t=i/n*Math.PI*2,k=1+(i%2?a:-a)*(.5+q()*.8); d+=`${i?'L':'M'}${(1140+Math.cos(t)*rx*k).toFixed(0)} ${(515+Math.sin(t)*ry*k*(1-.16*Math.cos(2*t))).toFixed(0)}` } return d+'z' };
  const M='M-60 -60H1980V1140H-60z', h1=bor(790,520,74,.03,3); DIE(); C.save(); C.fillStyle=grad(0,0,0,1080,[[0,'#575064'],[1,'#2c2636']]); C.fill(new Path2D(M+h1),'evenodd'); C.restore(); D.l(h1,16,'#0a070d'); D.l(bor(822,552,74,.03,3),7,'#5a5266');
  for(let i=0;i<1500;i++){ const x=r()*1920,y=r()*1080,dx=(x-1140)/850,dy=(y-515)/590; if(dx*dx+dy*dy<1)continue; const a=Math.atan2(dy,dx)+r()*.5,L=18+r()*26; D.l(`M${x.toFixed(0)} ${y.toFixed(0)}l${(Math.cos(a)*L).toFixed(0)} ${(Math.sin(a)*L).toFixed(0)}`,4,r()>.5?'#7d748c':'#1b1622') }
  for(let i=0;i<64;i++){ const t=i/64*Math.PI*2; D.k(1140+Math.cos(t)*868,515+Math.sin(t)*600*(1-.16*Math.cos(2*t)),11,10,'#0a070d') }
  // los hilos, tensos de arriba abajo
  const H=[[590,90,560,930],[790,30,770,1010],[1540,30,1575,1010],[1745,110,1775,930]];
  for(const [x,y,X,Y] of H){ const d=`M${x} ${y}Q${(x+X)/2+8} ${(y+Y)/2} ${X} ${Y}`; D.l(d,54,'#0a070d'); D.l(d,38,'#c4121e'); D.l(d,10,'#ff5a50'); let k=''; for(let i=1;i<24;i++){ const q=i/24; k+=`M${(x+(X-x)*q-15).toFixed(0)} ${(y+(Y-y)*q+8).toFixed(0)}l30 -16` } D.l(k,5,'#7d0a14'); for(const [a,b] of[[x,y],[X,Y]])D.k(a,b,32,28,'#0a070d') }
  // los dedos, por delante del hilo
  for(const [x,y,z] of[[778,620,1],[1562,640,-1]])for(let i=3;i>=0;i--){ const Y=y-96+i*62,L=[78,88,84,70][i]; C.save(); C.translate(x,Y); C.scale(z,1); C.rotate((i-1.5)*.05); D.v(`M${-L} -30Q0 -40 ${L*.8} -30Q${L*1.1} -24 ${L*1.1} 2Q${L*1.08} 30 ${L*.8} 31Q0 38 ${-L} 31Q${-L-24} 24 ${-L-24} 0Q${-L-24} -25 ${-L} -30z`,'#dca27e',7,8,6); D.v(`M${L*.66} -16Q${L*1.0} -18 ${L*1.0} 1Q${L*1.0} 17 ${L*.66} 15Q${L*.56} 0 ${L*.66} -16z`,'#f4cdb2',4,2,2); D.l(`M${-L*.35} -22q-8 20 0 42`,4,'#a86c4c'); C.restore() }
  vin(1120,500,'#2a2038',640,1250); if(ver<2)titulo(50,690,600,ver?'15 NIGHTS':'15 NOCHES',ver?'TRAPPED':'ATRAPADO',ROJO) },
// D · a oscuras: el traje en sombra, casi cosido, tus ojos dentro, y detrás la sonrisa del Cazador
peluches4:ver=>{ const D=base(); C.fillStyle=grad(0,0,1920,0,[[0,'#1a0a10'],[1,'#07060c']]); C.fillRect(0,0,1920,1080); halo(560,330,800,'190,30,30',.5,'screen'); D.gros=1.3; cazador7(D,560,3080,7.6,{pose:'quieto',mira:0,farol:0,aguja:0,cab:8});
  C.save(); C.beginPath(); C.rect(0,0,1920,1080); C.clip(); D.gros=1; const k=LIENZO.width/1920; C.filter='brightness(.5) saturate(.55) contrast(1.15)'; traje7(D,'nico',1390,2610,8.2,{pose:'quieto',punt:22,ojos:{animo:'panico',mx:-.6,my:-.05,lid:0,fijo:1},br:0}); C.filter='none'; C.restore();
  halo(1390,760,300,'255,150,80',.6,'overlay'); halo(1390,760,240,'255,160,90',.25,'screen'); vin(1060,560,'#2a2038',640,1300); if(ver<2)titulo(50,690,600,ver?'15 NIGHTS':'15 NOCHES',ver?'TRAPPED':'ATRAPADO',ROJO) } };
// la aguja del Cazador: la punta en (x,y); g 0 = punta hacia abajo
const AGU=(D,x,y,g,e)=>{ C.save(); C.translate(x,y); C.rotate(g*Math.PI/180); C.scale(e,e); C.translate(0,-300); D.v('M-15 -400Q0 -440 15 -400L12 200L0 300L-12 200z','#e4e6ee',6,6,3); D.f(el(0,-385,5,24),NEG); C.restore(); };
const HIL=(D,p)=>{ const d=`M${p[0]}C${p[1]} ${p[2]} ${p[3]}`; D.l(d,26,NEG); D.l(d,14,'#e0222e') };
const MORD=(D,x,y)=>{ C.save(); C.translate(x,y); C.rotate(.62); D.brillo(el(0,0,125,92),'#c040ff',.5); for(const q of[-1,1])for(let i=0;i<6;i++){ const a=(-62+i*24.8)*Math.PI/180,x=q*Math.cos(a)*84,y=Math.sin(a)*70; C.save(); C.translate(x,y); C.rotate(q*a); D.p(el(0,0,20,13),'#8a20c0',6); C.restore() } C.restore() };
window.pinta1=t=>{ C.setTransform(1,0,0,1,0,0); window.ojo=ojo0; Q[new URLSearchParams(location.search).get('historia')](Math.floor(t)); grano(.05) };
Promise.all([document.fonts.load('60px Ant'),document.fonts.load('700 60px Cav')]).then(()=>document.fonts.ready).then(()=>{document.title='listo'}) }
