// La misma escena en tres estilos: plano (el de ellos), papel (recortado) y tinta (novela gráfica)
const P={
 plano:{cielo:['#12203f','#2c4a7a'],luna:'#f4f1dc',lejos:'#1d3156',medio:'#27406e',hielo:'#cfe3f2',hielo2:'#a9c8e0',cobre:'#6fb7a4',cobreO:'#4d9282',cobreL:'#93d3c0',oro:'#f3b53a',fuego:'#ffd65c',pared:'#c98a4b',pared2:'#a86d38',suelo:'#7a4a26',madera:'#8d5a2e',tela:'#d1483b',tela2:'#f0e3c0',azul:'#3a6ea5',verde:'#6d8f4e',metal:'#59616e',piel:'#f0c39a',pelo:'#4a2c1a',gorro:'#d1483b',abrigo:'#2f5d8a',bufanda:'#f3b53a',tinta:'#0d1220',nieve:'#ffffff',barco:'#7d3b32'},
 papel:{cielo:['#0f2338','#3d6b84'],luna:'#f6e9c8',lejos:'#1b3a52',medio:'#28526b',hielo:'#e6eef0',hielo2:'#b4d0d8',cobre:'#5aa595',cobreO:'#357367',cobreL:'#8cc9b6',oro:'#e9a93a',fuego:'#ffd27a',pared:'#d98f4e',pared2:'#b96f35',suelo:'#6b3b22',madera:'#8f5630',tela:'#c8432f',tela2:'#f3e2bd',azul:'#2f6480',verde:'#7f9550',metal:'#4a5563',piel:'#e8b48a',pelo:'#3b2118',gorro:'#c8432f',abrigo:'#24506b',bufanda:'#e9a93a',tinta:'#14202c',nieve:'#fbf8ee',barco:'#7c3a2e'},
 tinta:{cielo:['#0a1424','#16304a'],luna:'#efe6cf',lejos:'#0d1c30',medio:'#13293f',hielo:'#8fb3c4',hielo2:'#5b8499',cobre:'#3f8078',cobreO:'#1f4a4a',cobreL:'#76b3a4',oro:'#f09a2c',fuego:'#ffc65a',pared:'#e08a33',pared2:'#a9551f',suelo:'#2a1512',madera:'#6b3519',tela:'#b5301f',tela2:'#f2d9a0',azul:'#1f4a63',verde:'#7a7a34',metal:'#2a323d',piel:'#eab184',pelo:'#160d0c',gorro:'#b5301f',abrigo:'#17354a',bufanda:'#f09a2c',tinta:'#05080f',nieve:'#eef3f2',barco:'#4a1f1a'}};
let E,C,out; let sem=7; const rnd=()=>{sem=(sem*16807)%2147483647;return sem/2147483647};
const r1=n=>Math.round(n*10)/10;
function s(d,c,o={}){ // una pieza
  const f=C[c]||c, w=o.w??1; let a=`d="${d}" fill="${o.sinF?'none':f}"`;
  if(o.op) a+=` opacity="${o.op}"`; if(o.tr) a+=` transform="${o.tr}"`;
  if(E==='plano') out.push(`<path ${a} ${o.nada?'':`stroke="${C.tinta}" stroke-width="${5*w}" stroke-linejoin="round"`}/>`);
  else if(E==='papel') out.push(`<path ${a} ${o.nada?'':`filter="url(#${o.fino?'papelF':o.gordo?'papelG':'papel'})"`}/>`);
  else out.push(`<path ${a} ${o.nada?'':`stroke="${C.tinta}" stroke-width="${7*w}" stroke-linejoin="round" filter="url(#mano)"`}/>`);
}
function l(d,c,w,o={}){ out.push(`<path d="${d}" fill="none" stroke="${C[c]||c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o.op?`opacity="${o.op}"`:''} ${E==='papel'&&!o.nada?`filter="url(#papelF)"`:E==='tinta'?'filter="url(#mano)"':''}/>`); }
const R=(x,y,w,h,r=0)=>r?`M${x+r} ${y}h${w-2*r}q${r} 0 ${r} ${r}v${h-2*r}q0 ${r} ${-r} ${r}h${-(w-2*r)}q${-r} 0 ${-r} ${-r}v${-(h-2*r)}q0 ${-r} ${r} ${-r}z`:`M${x} ${y}h${w}v${h}h${-w}z`;
const O=(x,y,a,b=a)=>`M${x-a} ${y}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 ${-2*a} 0z`;
const sombra=(d,o=.5)=>{ // mancha de sombra propia de cada estilo
  if(E==='tinta') out.push(`<path d="${d}" fill="${C.tinta}" filter="url(#mano)"/>`);
  else if(E==='papel') out.push(`<path d="${d}" fill="#0b1a24" opacity="${o*.55}" filter="url(#borr)"/>`);
};
const trama=(d,o=.55)=>{ if(E==='tinta') out.push(`<path d="${d}" fill="url(#rayas)" opacity="${o}"/>`); };
const brillo=(x,y,r,c,o)=>out.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#g${c})" opacity="${o}" style="mix-blend-mode:screen"/>`);
function defs(){ return `<defs>
<linearGradient id="cie" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.cielo[0]}"/><stop offset="1" stop-color="${C.cielo[1]}"/></linearGradient>
<radialGradient id="gcal"><stop offset="0" stop-color="#ffb84d" stop-opacity=".95"/><stop offset=".4" stop-color="#ff8a2a" stop-opacity=".4"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient>
<radialGradient id="gluna"><stop offset="0" stop-color="#dfeaf2" stop-opacity=".6"/><stop offset="1" stop-color="#8fb3d0" stop-opacity="0"/></radialGradient>
<radialGradient id="vin" cx=".55" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#02060d" stop-opacity=".72"/></radialGradient>
<pattern id="rayas" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(52)"><rect width="4.4" height="11" fill="${C.tinta}"/></pattern>
<pattern id="puntos" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="4" cy="4" r="1.7" fill="${C.tinta}"/></pattern>
${['papel:9:5:.5:4','papelF:4:2.5:.42:2.4','papelG:16:11:.6:6'].map(q=>{const [id,dy,sd,op,di]=q.split(':');return `<filter id="${id}" x="-20%" y="-20%" width="140%" height="150%" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${di}" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency=".55 .4" numOctaves="3" seed="9" result="g"/><feDiffuseLighting in="g" surfaceScale=".7" lighting-color="#fff" result="lu"><feDistantLight azimuth="225" elevation="62"/></feDiffuseLighting>
<feComposite in="lu" in2="d" operator="in" result="g0"/><feComponentTransfer in="g0" result="gr"><feFuncR type="linear" slope="1.2" intercept=".02"/><feFuncG type="linear" slope="1.2" intercept=".02"/><feFuncB type="linear" slope="1.2" intercept=".02"/></feComponentTransfer><feBlend in="gr" in2="d" mode="multiply" result="p"/>
<feOffset in="d" dx="1.6" dy="2" result="de"/><feComposite in="d" in2="de" operator="out" result="can"/><feFlood flood-color="#fff" flood-opacity=".38"/><feComposite in2="can" operator="in" result="bl"/>
<feGaussianBlur in="d" stdDeviation="${sd}" result="b"/><feOffset in="b" dx="${dy*.45}" dy="${dy}" result="bo"/><feColorMatrix in="bo" values="0 0 0 0 .02 0 0 0 0 .05 0 0 0 0 .09 0 0 0 ${op} 0" result="so"/>
<feMerge><feMergeNode in="so"/><feMergeNode in="p"/><feMergeNode in="bl"/></feMerge></filter>`}).join('')}
<filter id="mano" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5"/></filter>
<filter id="borr" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter>
<filter id="grano"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 .5 .5 0 0 -.42"/></filter></defs>`}
const nieve=(n,a,b)=>{ for(let i=0;i<n;i++){const x=rnd()*1920,y=rnd()*1080,q=a+rnd()*rnd()*b;
  if(E==='tinta') l(`M${r1(x)} ${r1(y)}l${r1(-q*5)} ${r1(q*2.4)}`,'nieve',q*.9,{op:.5+rnd()*.4}); else s(O(r1(x),r1(y),r1(q)),'nieve',{nada:E==='plano'||q<4,fino:1,op:E==='plano'?.9:.55+rnd()*.45}); } };

function general(){
  out.push(`<rect width="1920" height="1080" fill="url(#cie)"/>`);
  brillo(660,170,400,'luna',.9); s(O(660,170,72),'luna',{w:.8,nada:E==='tinta'});
  // rascacielos helados
  const ed=(x,w,y,c,tec)=>{ const t=tec==='aguja'?`M${x} 900V${y}h${w*.3}V${y-60}h${w*.12}L${x+w/2} ${y-190}L${x+w*.58} ${y-60}h${w*.12}V${y}h${w*.3}V900z`:tec==='pico'?`M${x} 900V${y}L${x+w/2} ${y-120}L${x+w} ${y}V900z`:`M${x} 900V${y}h${w}V900z`; s(t,c,{w:.7,nada:E==='tinta'});
    if(tec!=='pico') s(`M${x-5} ${y+4}q${w/4} -26 ${w/2+5} -14q${w/4} -16 ${w/2+5} 14v12q${-w/3} -10 ${-w/2} 2q${-w/3} 10 ${-w/2-10} 0z`,'hielo2',{w:.5,fino:1,nada:E==='tinta'}); };
  [[-20,130,520],[120,90,420,'aguja'],[230,120,560],[520,110,500],[640,95,430,'pico'],[1480,100,470],[1590,130,540],[1730,90,400,'aguja'],[1830,130,520]].forEach(e=>ed(e[0],e[1],e[2],'lejos',e[3]));
  [[40,120,640],[390,120,620],[560,100,660],[1540,110,640],[1680,130,600],[1830,120,670]].forEach(e=>ed(e[0],e[1],e[2],'medio',e[3]));
  // barco preso en el hielo
  s('M1500 830L1540 700L1900 740L1890 860z','barco'); s('M1660 725V640h120v104z','tela2',{w:.8}); s('M1690 640v-60h44v60z','tela',{w:.8}); trama('M1540 760L1895 790L1890 860L1505 850z');
  // hielo de atrás
  s('M-40 850Q200 790 420 830T860 820T1300 830T1700 815T1960 840V1120H-40z','hielo2',{gordo:1});
  // brazo y antorcha
  s('M352 760L374 560H438L460 760z','cobre'); sombra('M420 560h18L460 760h-34z'); 
  s('M286 910L306 742Q330 700 372 716Q400 690 440 714Q486 700 506 748L528 910z','cobreO'); for(const [a,b] of [[338,322],[380,372],[424,430],[468,484]]) l(`M${a} 736Q${(a+b)/2+8} 810 ${b} 896`,'cobre',8); sombra('M470 730Q500 720 506 748L528 910h-44z'); trama('M306 742L286 900L350 900L346 730z',.45);
  s(R(384,452,42,60),'cobreO'); s(R(350,488,112,84,30),'cobre'); for(let i=0;i<3;i++) l(`M352 ${508+i*20}h62`,'cobreO',5,{nada:1}); sombra('M436 492q26 4 26 34v20q-2 26 -26 26z');
  s('M330 470L312 420h186l-18 50z','cobreO'); s(R(296,392,218,34,8),'cobre'); s('M352 392V350h106v42z','cobreL');
  for(let i=0;i<6;i++) s(`M${302+i*36} 426l10 ${44+((i*37)%40)}l12 ${-(44+((i*37)%40))}z`,'hielo',{fino:1,w:.5});
  brillo(405,260,230,'cal',.55); s('M405 150Q470 230 452 290Q470 280 474 262Q490 340 440 352h-72Q318 330 338 262Q346 290 362 290Q344 220 405 150z','oro'); s('M405 230Q436 280 424 340h-40Q366 300 405 230z','fuego',{fino:1,w:.6});
  // púas
  for(let i=0;i<7;i++){ const a=(-90+(i-3)*25)*Math.PI/180,q=.055,x=1130,y=560; const p=(r,b)=>`${r1(x+r*Math.cos(b))} ${r1(y+r*Math.sin(b))}`; s(`M${p(300,a-q*1.6)}L${p(515-Math.abs(i-3)*8,a)}L${p(300,a+q*1.6)}z`,'cobre'); sombra(`M${p(300,a+q*.3)}L${p(505-Math.abs(i-3)*8,a)}L${p(300,a+q*1.6)}z`); }
  // pelo y cabeza
  s('M790 480Q730 560 770 650Q720 720 770 800Q750 870 800 930H1460Q1520 870 1486 800Q1540 720 1490 650Q1530 560 1470 480z','cobreO');
  for(const [x,y,d] of [[800,560,1],[790,680,1],[812,800,1],[1462,560,-1],[1472,680,-1],[1450,800,-1]]) l(`M${x} ${y-50}q${-34*d} 40 0 72q${32*d} 28 4 58`,'cobre',9);
  const cab='M826 430Q826 330 1130 318Q1434 330 1434 430V640Q1430 780 1330 880Q1240 960 1130 962Q1020 960 930 880Q830 780 826 640z'; s(cab,'cobre',{gordo:1});
  // cara (tercio izquierdo)
  sombra('M826 640Q830 780 930 880Q980 930 1040 950Q930 850 905 700Q880 560 826 520z'); trama('M905 560Q900 760 1010 900L960 890Q860 780 840 600z',.45);
  s('M868 590Q915 548 978 580Q930 566 868 590z','cobreO',{fino:1,w:.7}); s('M876 632Q925 594 982 632Q926 660 876 632z','cobreL',{fino:1,w:.8}); s(O(930,630,17),'cobreO',{fino:1,w:.6});
  s('M1034 560L1000 740Q1004 768 1046 766V560z','cobreL',{fino:1,w:.8}); sombra('M1006 742Q1010 768 1046 766V752Q1020 756 1006 742z');
  s('M968 832Q1005 806 1046 818V868Q1000 866 968 832z','cobreO',{fino:1,w:.8}); l('M962 832Q1000 836 1046 834','tinta',4,{nada:1});
  // corte: las tres plantas
  out.push(`<clipPath id="cor"><path d="M1046 372Q1240 366 1398 420V640Q1394 762 1306 852Q1230 922 1130 928L1046 922z"/></clipPath>`);
  s('M1036 360Q1244 354 1410 412V642Q1404 770 1314 862Q1234 934 1130 940L1036 934z','cobreO',{w:1.2});
  out.push(`<g clip-path="url(#cor)">`); out.push(`<rect x="1036" y="350" width="390" height="600" fill="${C.pared}"/>`);
  if(E!=='tinta') out.push(`<g opacity=".35">${[...Array(13)].map((_,i)=>`<rect x="${1046+i*30}" y="350" width="3" height="600" fill="${C.pared2}"/>`).join('')}</g>`); else out.push(`<path d="M1300 350h130v600h-130z" fill="url(#rayas)" opacity=".5"/>`);
  const piso=y=>{ s(R(1030,y,400,20),'suelo',{w:.8}); }; 
  // planta alta: ventanas de la corona, catre y catalejo
  for(let i=0;i<4;i++){const x=1070+i*82; s(`M${x} 470v-44q26 -34 52 0v44z`,'azul',{fino:1,w:.8}); l(`M${x+26} 412v56`,'suelo',5,{nada:1}); s(`M${x-4} 474h60v8h-60z`,'madera',{fino:1,w:.5}); }
  s(R(1262,520,136,18,6),'tela2',{fino:1,w:.7}); s(R(1250,534,160,16,4),'madera',{fino:1,w:.7}); s('M1290 520q40 -20 110 0v14h-110z','tela',{fino:1,w:.7});
  piso(552);
  // planta media: estufa, estantes, ropa y lámpara
  s(R(1350,560,14,60),'metal',{fino:1,w:.6}); s(R(1318,618,74,96,10),'metal',{w:.8}); s(R(1332,650,46,36,6),'fuego',{fino:1,w:.7}); l('M1326 716v14M1384 716v14','metal',8);
  s(R(1062,600,120,9),'madera',{fino:1,w:.6}); s(R(1062,646,120,9),'madera',{fino:1,w:.6});
  [[1068,'tela'],[1090,'verde'],[1112,'oro'],[1134,'azul'],[1156,'tela']].forEach(([x,c],i)=>{ s(R(x,572+(i%2)*4,18,28-(i%2)*4,3),c,{fino:1,w:.5}); s(R(x,618+((i+1)%2)*4,18,28-((i+1)%2)*4,3),['verde','tela2','tela','oro','azul'][i],{fino:1,w:.5}); });
  l('M1186 580Q1250 604 1312 580','tinta',3,{nada:1}); s('M1206 588h34l-4 38h-26z','tela',{fino:1,w:.6}); s('M1256 594l28 -2l4 34l-14 0l-2 -14l-4 14h-12z','azul',{fino:1,w:.6});
  s(R(1070,690,92,10),'madera',{fino:1,w:.6}); l('M1080 700v32M1152 700v32','madera',7); s(R(1092,664,42,26,4),'metal',{fino:1,w:.6}); l('M1128 664l18 -30','metal',3,{nada:1}); 
  piso(730);
  // planta baja: escalera de caracol, leña y mantas
  for(let i=0;i<7;i++) s(R(1066+i*13,898-i*24,54,9),'madera',{fino:1,w:.5}); l('M1160 740V930','metal',8);
  for(let i=0;i<5;i++) for(let j=0;j<=4-i;j++) s(O(1250+j*28+i*14,888-i*25,13),j%2?'madera':'pared2',{fino:1,w:.6});
  out.push('</g>');
  brillo(1200,630,330,'cal',.75); brillo(1355,665,120,'cal',.9);
  persona(1216,730,1); // la protagonista, junto a la mesa
  // corona
  s('M800 452Q820 300 1130 288Q1440 300 1460 452L1424 474Q1400 372 1130 362Q860 372 836 474z','cobreL'); sombra('M836 474Q860 372 1130 362Q1400 372 1424 474L1432 468Q1406 356 1130 346Q854 356 828 468z',.7);
  for(let i=0;i<9;i++){ const a=(-90+(i-4)*15.5)*Math.PI/180, x=1130+322*Math.cos(a)*.98, y=520+205*Math.sin(a)*.98; s(R(r1(x-13),r1(y-16),26,34,8),i>2?'fuego':'azul',{fino:1,w:.8,tr:`rotate(${(i-4)*9} ${r1(x)} ${r1(y)})`}); if(i>2) brillo(x,y,46,'cal',.6); }
  // nieve posada y carámbanos
  s('M806 452Q830 316 1130 292Q1000 290 900 330Q800 380 792 460z','nieve',{fino:1,w:.6});
  for(let i=0;i<7;i++) s(`M${838+i*27} ${470-i*13}l8 ${34+((i*53)%36)}l11 ${-(36+((i*53)%36))}z`,'hielo',{fino:1,w:.5});
  // hielo de delante, con su rastro
  s('M-40 940Q160 880 380 918Q560 950 760 900Q900 868 1040 912Q1190 950 1360 902Q1560 862 1960 930V1120H-40z','hielo',{gordo:1});
  s('M-40 1010Q300 960 640 1002T1300 1000T1960 990V1120H-40z','nieve',{gordo:1});
  trama('M-40 1030Q300 985 640 1024T1300 1022T1960 1015V1080H-40z',.35);
  for(let i=0;i<9;i++) s(O(700+i*46,972-Math.sin(i/3)*18-(i%2)*9,11,5),'hielo2',{fino:1,w:.4,nada:E==='tinta'});
  brillo(1190,900,260,'cal',.35); nieve(E==='tinta'?90:120,2,6);
}
function persona(x,y){ // pequeña, de cuerpo entero (unos 118 px)
  if(E==='plano'){ l(`M${x-10} ${y-42}l-4 40M${x+10} ${y-42}l6 40`,'tinta',7); l(`M${x-14} ${y-74}l-26 22M${x+14} ${y-74}l24 -20`,'tinta',7); s(R(x-18,y-84,36,46,10),'abrigo',{w:.8}); s(O(x,y-104,23),'piel',{w:.8}); s(`M${x-24} ${y-108}q24 -44 48 0z`,'gorro',{w:.8}); s(O(x-8,y-101,3),'tinta',{nada:1}); s(O(x+8,y-101,3),'tinta',{nada:1}); return; }
  const f={fino:1,w:.6}; s(`M${x-14} ${y-44}l-6 44h17l5 -40l7 40h17l-8 -44z`,'metal',f); s(`M${x-20} ${y-84}q20 -10 40 0l10 46q-30 10 -60 0z`,'abrigo',f); s(`M${x-18} ${y-80}l-24 28l10 8l22 -22z`,'abrigo',f); s(`M${x+16} ${y-82}l26 -22l9 9l-28 30z`,'abrigo',f); s(O(x+48,y-104,7),'piel',f); s(O(x-38,y-48,7),'piel',f);
  s(O(x,y-103,17,19),'piel',f); s(`M${x-19} ${y-106}q2 -28 20 -28t19 28q-20 -8 -39 0z`,'gorro',f); s(R(x-20,y-111,40,9,4),'tela2',f); s(`M${x-20} ${y-88}q20 12 40 0v12q-20 10 -40 0z`,'bufanda',f); if(E==='tinta') s(`M${x} ${y-120}q17 2 16 18t-14 18z`,'tinta',{nada:1,op:.85}); s(O(x-6,y-102,2.4),'tinta',{nada:1}); s(O(x+5,y-102,2.4),'tinta',{nada:1}); }

function cerca(){
  out.push(`<rect width="1920" height="1080" fill="${C.suelo}"/>`);
  // fuera, por la ventana
  out.push(`<clipPath id="ven"><path d="M150 900V420Q150 150 480 150T810 420V900z"/></clipPath><g clip-path="url(#ven)"><rect width="1000" height="1000" fill="url(#cie)"/>`);
  brillo(300,300,260,'luna',.8); s(O(290,290,52),'luna',{w:.7,nada:E==='tinta'});
  [[120,110,560],[260,80,470],[370,110,600],[600,90,520],[700,120,610]].forEach(e=>s(R(e[0],e[2],e[1],400),'lejos',{w:.6,nada:E==='tinta'}));
  s('M100 760Q300 700 480 740T860 730V960H100z','hielo2'); s('M100 830Q340 780 520 820T860 800V960H100z','hielo');
  brillo(566,706,110,'cal',1); s(O(566,706,9),'fuego',{fino:1,w:.5}); // una luz ahí fuera
  nieve(70,2,6); out.push('</g>');
  // pared y marco de cobre
  s('M-30 -30H1950V1110H-30zM150 900V420Q150 150 480 150T810 420V900z','cobreO',{gordo:1,tr:''}); out[out.length-1]=out[out.length-1].replace('<path ','<path fill-rule="evenodd" ');
  for(let i=0;i<7;i++) s(R(930+i*150,-30,16,1140),'cobre',{fino:1,w:.6}); for(let i=0;i<4;i++) for(let j=0;j<7;j++) s(O(1010+j*150,110+i*250,9),'cobreL',{fino:1,w:.5});
  if(E==='tinta') out.push(`<path d="M860 -20H1950V1100H1500Q1100 700 860 -20z" fill="url(#rayas)" opacity=".55"/>`);
  s('M112 920V420Q112 112 480 112T848 420V920H800V420Q800 162 480 162T160 420V920z','cobre',{gordo:1}); s(R(464,150,32,760),'cobre'); s(R(150,560,660,28),'cobre'); s(R(80,900,800,52,10),'madera');
  // escarcha en los cristales
  for(const [x,y,a,b] of [[162,588,1,1],[462,588,-1,1],[498,588,1,1],[798,588,-1,1],[162,898,1,-1],[798,898,-1,-1]]) s(`M${x} ${y}h${120*a}q${-30*a} ${22*b} ${-60*a} ${26*b}q${-10*a} ${46*b} ${-36*a} ${50*b}q${-4*a} ${34*b} ${-24*a} ${44*b}z`,'nieve',{fino:1,w:.5,op:.86});
  // estante con cosas y farol
  s(R(1500,330,440,26),'madera'); [[1530,'tela',70],[1600,'verde',92],[1672,'oro',64],[1742,'azul',86],[1814,'tela2',74]].forEach(([x,c,h])=>{ s(R(x,330-h,58,h,6),c,{w:.8}); s(R(x+6,330-h+22,46,22,2),'tela2',{fino:1,w:.4}); });
  s(R(1500,620,440,26),'madera'); s('M1560 620v-120h70v120zM1640 620v-96h60v96z','azul',{w:.8}); s('M1716 620v-134h50v134z','tela',{w:.8}); s('M1776 620l34 -128l50 12l-34 116z','oro',{w:.8});
  brillo(1500,860,640,'cal',.9);
  ({plano:caraPlano,papel:caraPapel,tinta:caraTinta})[E]();
  // farol en la mano
  const fx=1450,fy=860; s(`M${fx-52} ${fy-120}q52 -96 104 0`,'metal',{sinF:1,w:0,nada:1}); l(`M${fx-46} ${fy-112}q46 -92 92 0`,'metal',11); s(R(fx-60,fy-116,120,30,8),'metal'); s(R(fx-50,fy-88,100,150,12),'fuego',{w:1}); s(`M${fx} ${fy-60}q34 48 16 92h-32q-22 -40 16 -92z`,'oro',{fino:1,w:.7}); l(`M${fx-26} ${fy-84}v142M${fx+26} ${fy-84}v142`,'metal',7); s(R(fx-66,fy+60,132,34,8),'metal'); brillo(fx,fy-10,330,'cal',1);
  mano(fx,fy-168);
}
function mano(x,y){ s(`M${x-40} ${y+10}q0 -34 34 -34h20q34 0 34 34v22q-44 22 -88 0z`,'piel',{w:.9}); if(E!=='plano') for(let i=0;i<3;i++) l(`M${x-18+i*20} ${y-18}v44`,E==='tinta'?'tinta':'#b57f58',4,{nada:1}); }
function caraPlano(){ const x=1130,y=520; l(`M${x+90} ${y+430}L1440 690`,'tinta',26); s(R(x-150,y+230,300,420,70),'abrigo'); s(O(x,y,250),'piel',{w:1.4}); s(`M${x-258} ${y-60}Q${x-230} ${y-330} ${x} ${y-330}T${x+258} ${y-60}Q${x} ${y-150} ${x-258} ${y-60}z`,'gorro',{w:1.4}); s(O(x,y-350,46),'tela2',{w:1.2}); s(O(x-95,y+10,17,24),'tinta',{nada:1}); s(O(x+75,y+10,17,24),'tinta',{nada:1}); l(`M${x-140} ${y-50}l70 -24M${x+110} ${y-50}l-64 -24`,'tinta',12); s(O(x-10,y+130,34,24),'tinta',{nada:1}); s(`M${x+190} ${y-20}q24 40 0 52q-24 -12 0 -52z`,'#8fd0f5',{w:.7}); }
function caraPapel(){ const x=1130,y=500; // tres cuartos mirando a la ventana, piezas con remaches de latón
  s(`M${x-250} 1110Q${x-230} 830 ${x-60} 800H${x+140}Q${x+330} 840 ${x+350} 1110z`,'abrigo',{gordo:1}); s(`M${x+170} 850Q${x+330} 900 1470 760L1510 850Q${x+330} 1040 ${x+130} 1000z`,'abrigo',{gordo:1}); s(O(x+205,905,17),'oro',{fino:1}); s(O(x+205,905,6),'pared2',{fino:1});
  s(`M${x-60} 700h170v130h-170z`,'piel'); sombra(`M${x-60} 730h170v60h-170z`,.8);
  s(`M${x+150} ${y-160}Q${x+300} ${y} ${x+230} ${y+190}Q${x+150} ${y+250} ${x+110} ${y+150}z`,'pelo');
  s(`M${x-196} ${y-120}Q${x-226} ${y-10} ${x-212} ${y+50}Q${x-262} ${y+92} ${x-206} ${y+112}Q${x-206} ${y+236} ${x-70} ${y+262}Q${x+110} ${y+270} ${x+182} ${y+80}Q${x+214} ${y-60} ${x+170} ${y-170}z`,'piel',{gordo:1});
  out.push(`<path d="M${x-196} ${y-120}Q${x-226} ${y-10} ${x-212} ${y+50}Q${x-262} ${y+92} ${x-206} ${y+112}Q${x-206} ${y+236} ${x-70} ${y+262}Q${x-96} ${y+170} ${x-128} ${y+96}Q${x-190} ${y+40} ${x-150} ${y-130}z" fill="#2f6f9a" opacity=".26" style="mix-blend-mode:multiply"/>`);
  s(O(x+196,y+40,34,46),'piel'); s(O(x+198,y+42,16,24),'#c78660',{fino:1});
  s(O(x-70,y+118,46,26),'#dd8a66',{fino:1,op:.75}); s(O(x+90,y+120,50,28),'#dd8a66',{fino:1,op:.85});
  for(const [a,w] of [[-118,44],[40,52]]){ s(O(x+a,y+20,w,w*.92),'nieve',{fino:1}); s(O(x+a-12,y+22,w*.52),'azul',{fino:1}); s(O(x+a-14,y+22,w*.28),'tinta',{nada:1}); s(O(x+a-24,y+8,w*.17),'nieve',{nada:1}); s(`M${x+a-w-6} ${y+4}q${w+6} ${-w*1.35} ${2*w+12} 0q${-w} ${-w*.62} ${-2*w-12} 0z`,'pelo',{fino:1}); }
  s(`M${x-176} ${y-52}q40 -44 98 -28l-4 20q-50 -8 -88 22z`,'pelo',{fino:1}); s(`M${x-4} ${y-82}q60 -14 104 30l-10 16q-44 -32 -96 -26z`,'pelo',{fino:1});
  s(`M${x-66} ${y+186}q36 -34 76 0q-4 44 -40 44t-36 -44z`,'#6e2a22',{fino:1}); s(`M${x-48} ${y+184}q20 -14 44 0v10h-44z`,'nieve',{fino:1});
  s(`M${x-226} ${y-96}Q${x-230} ${y-360} ${x+20} ${y-366}Q${x+240} ${y-350} ${x+214} ${y-110}Q${x} ${y-190} ${x-226} ${y-96}z`,'gorro',{gordo:1}); for(let i=0;i<6;i++) l(`M${x-150+i*62} ${y-170-Math.sin((i+.6)/2)*30}Q${x-120+i*52} ${y-290} ${x-60+i*30} ${y-346}`,'#a5301f',9);
  s(`M${x-246} ${y-70}Q${x} ${y-176} ${x+236} ${y-86}L${x+226} ${y-158}Q${x} ${y-250} ${x-240} ${y-146}z`,'tela2',{gordo:1}); s(O(x+10,y-384,50),'tela2');
  s(`M${x-190} 742Q${x-20} 830 ${x+190} 730L${x+210} 830Q${x} 930 ${x-216} 836z`,'bufanda',{gordo:1}); s(`M${x+60} 840l110 -20l40 210l-46 -14l-26 30l-34 -26z`,'bufanda'); for(let i=0;i<5;i++) l(`M${x-150+i*76} ${784+Math.sin(i/1.3)*16}l-6 62`,'tela',12);
  s(O(x-300,y+200,38,26),'nieve',{fino:1,op:.5}); s(O(x-360,y+170,54,34),'nieve',{fino:1,op:.38}); }
function caraTinta(){ const x=1130,y=500;
  s(`M${x-270} 1110Q${x-240} 830 ${x-60} 790H${x+150}Q${x+350} 830 ${x+370} 1110z`,'abrigo',{w:1.3}); s(`M${x+170} 850Q${x+330} 900 1470 760L1510 850Q${x+330} 1050 ${x+130} 1000z`,'abrigo',{w:1.3}); sombra(`M${x-270} 1110Q${x-240} 860 ${x-90} 800L${x-40} 1110z`);
  s(`M${x-60} 690h170v130h-170z`,'piel'); trama(`M${x-60} 700h170v100h-170z`,.9);
  s(`M${x+140} ${y-160}Q${x+320} ${y} ${x+240} ${y+210}Q${x+150} ${y+250} ${x+110} ${y+150}z`,'pelo');
  s(`M${x-180} ${y-130}Q${x-206} ${y-20} ${x-196} ${y+36}L${x-228} ${y+96}Q${x-226} ${y+114} ${x-196} ${y+118}L${x-204} ${y+156}L${x-190} ${y+180}Q${x-190} ${y+246} ${x-110} ${y+262}Q${x+80} ${y+250} ${x+176} ${y+70}Q${x+200} ${y-60} ${x+170} ${y-170}z`,'piel',{w:1.3});
  sombra(`M${x-182} ${y-130}Q${x-208} ${y-20} ${x-198} ${y+36}L${x-226} ${y+90}Q${x-200} ${y+70} ${x-186} ${y+60}Q${x-196} ${y-20} ${x-166} ${y-60}Q${x-150} ${y-100} ${x-130} ${y-140}z`); trama(`M${x-130} ${y-140}Q${x-196} ${y-20} ${x-186} ${y+60}Q${x-200} ${y+110} ${x-196} ${y+140}Q${x-196} ${y+240} ${x-110} ${y+260}Q${x-60} ${y+256} ${x-20} ${y+246}Q${x-150} ${y+190} ${x-140} ${y+110}Q${x-160} ${y+20} ${x-60} ${y-140}z`,.75);
  sombra(`M${x-110} ${y+262}Q${x+60} ${y+252} ${x+150} ${y+110}L${x+168} ${y+88}Q${x+120} ${y+276} ${x-60} ${y+290}z`);
  s(`M${x-10} ${y+18}Q${x+50} ${y-34} ${x+118} ${y+22}Q${x+50} ${y+56} ${x-10} ${y+18}z`,'nieve',{w:.9}); s(O(x+44,y+12,25),'azul',{w:.6}); s(O(x+42,y+12,12),'tinta',{nada:1}); s(O(x+34,y+2,6),'nieve',{nada:1}); s(`M${x-150} ${y+26}Q${x-118} ${y-14} ${x-76} ${y+22}Q${x-112} ${y+46} ${x-150} ${y+26}z`,'nieve',{w:.9}); s(O(x-118,y+16,17),'tinta',{nada:1}); s(O(x-124,y+8,4),'nieve',{nada:1});
  s(`M${x-20} ${y-50}Q${x+60} ${y-84} ${x+140} ${y-22}L${x+128} ${y-8}Q${x+60} ${y-52} ${x-18} ${y-28}z`,'tinta',{nada:1}); s(`M${x-164} ${y-20}Q${x-120} ${y-56} ${x-74} ${y-36}L${x-78} ${y-18}Q${x-120} ${y-30} ${x-160} ${y-4}z`,'tinta',{nada:1});
  l(`M${x+6} ${y+58}q50 22 104 -6`,'tinta',5); l(`M${x+20} ${y+146}q30 40 10 82`,'tinta',5); s(`M${x-150} ${y+192}q6 -34 36 -34t32 34q-2 40 -34 40t-34 -40z`,'#3a0d0b',{w:.8}); s(`M${x-140} ${y+180}q22 -20 44 0l-4 7h-36z`,'nieve',{nada:1});
  s(`M${x-214} ${y-96}Q${x-220} ${y-360} ${x+20} ${y-366}Q${x+240} ${y-350} ${x+214} ${y-110}Q${x} ${y-190} ${x-214} ${y-96}z`,'gorro',{w:1.3}); sombra(`M${x-214} ${y-96}Q${x-220} ${y-360} ${x+20} ${y-366}Q${x-130} ${y-300} ${x-110} ${y-142}z`); trama(`M${x-110} ${y-142}Q${x-130} ${y-300} ${x+20} ${y-366}Q${x-40} ${y-290} ${x-30} ${y-160}z`,.8);
  s(`M${x-232} ${y-74}Q${x} ${y-176} ${x+236} ${y-86}L${x+226} ${y-158}Q${x} ${y-250} ${x-228} ${y-146}z`,'tela2',{w:1.3}); for(let i=0;i<13;i++) l(`M${x-210+i*35} ${y-100-Math.sin((i+.5)/4.2)*76}l4 -50`,'tinta',4);
  s(`M${x-190} 742Q${x-20} 830 ${x+190} 730L${x+210} 830Q${x} 930 ${x-216} 836z`,'bufanda',{w:1.3}); sombra(`M${x-190} 742Q${x-120} 780 ${x-70} 788L${x-90} 884Q${x-150} 870 ${x-216} 836z`); s(`M${x+60} 840l110 -20l40 210l-46 -14l-26 30l-34 -26z`,'bufanda',{w:1.1}); for(let i=0;i<9;i++) l(`M${x-50+i*28} ${804-i*3}l-8 60`,'tinta',4);
  for(const [a,b,q] of [[-300,170,40],[-368,130,56]]) out.push(`<ellipse cx="${x+a}" cy="${y+b}" rx="${q}" ry="${q*.6}" fill="${C.nieve}" opacity=".3" filter="url(#mano)"/>`); }

export function dibujar(estilo,plano){ E=estilo; C=P[estilo]; out=[]; sem=estilo.length*31+(plano==='cerca'?5:1);
  (plano==='cerca'?cerca:general)();
  if(E==='papel') out.push(`<rect width="1920" height="1080" fill="url(#vin)"/>`); if(E==='tinta') out.push(`<rect width="1920" height="1080" fill="url(#vin)"/><rect width="1920" height="1080" fill="url(#puntos)" opacity=".10"/>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">${defs()}${out.join('\n')}</svg>`; }
