// Las tres escenas del búnker (jardín en corte, mesa y pared), sus piezas y la luz
let TIN=false, X=null; const R='#b3261e'; let grano='';
{const c=document.createElement('canvas');c.width=c.height=360;const x=c.getContext('2d'),d=x.createImageData(360,360);let s=7;for(let i=0;i<d.data.length;i+=4){s=s*16807%2147483647;const v=s%256;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);grano=c.toDataURL()}
const G=(id,c,x,y,r,ex='')=>`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${x}" cy="${y}" r="${r}" ${ex}>${c.map(([o,k,a])=>`<stop offset="${o}" stop-color="${k}" stop-opacity="${a??1}"/>`).join('')}</radialGradient>`;
const cola=(D,luz)=>{ if(D.tinta) D.h+=`<g><rect width="1920" height="1080" fill="url(#gr)" opacity=".1" style="mix-blend-mode:multiply"/></g>`; else D.h+=`<rect width="1920" height="1080" fill="url(#${luz})" style="mix-blend-mode:multiply"/><rect width="1920" height="1080" fill="url(#gr)" opacity=".13" style="mix-blend-mode:overlay"/>`; return DEF+`<pattern id="gr" width="360" height="360" patternUnits="userSpaceOnUse"><image href="${grano}" width="360" height="360"/></pattern>`+D.h };
const espiral=()=>{let h='';for(let y=60;y<1080;y+=96)h+=`<circle cx="34" cy="${y}" r="12" fill="#4a3c2c"/><path d="M34 ${y}q-30 -26 -60 2" stroke="#77736c" stroke-width="8" fill="none"/>`;return h};
const lineas=()=>{let h='';for(let y=94;y<1080;y+=58)h+=`<path d="M0 ${y}H1920" stroke="#8a9aa3" stroke-width="1.5" opacity=".32"/>`;return h};

const CN={}, abre=(D,n,t0,dur)=>{ if(D.tinta&&X&&X.dibuja)D.sec={n:0,nom:n,t0,dur,N:CN[n]||1e9} }, fin=D=>{ if(D.sec){CN[D.sec.nom]=D.sec.n;D.sec=null} };
const golpe=()=>{ if(!X||!X.golpes)return 0; let g=0; for(const q of X.golpes){const d=tt-q;if(d>=0&&d<.5)g=Math.max(g,Math.exp(-d*9))} return g }, trasGolpe=()=>X&&X.golpes&&tt>=X.golpes[0]+.06;
const GR='#8f897b', GR2='#6f6a62', TI='#5b4032';
function tubo(D,x,y0,y1,m=1,f='#8d938f'){ const h=y0; D.v(`M${x-11} ${y1}V${h+52}a${41} ${41} 0 0 ${m>0?1:0} ${m*82} 0v24h${-m*22}v-22a19 19 0 0 0 ${-m*38} 0V${y1}z`.replace(`M${x-11}`,`M${x-m*11}`),f,5,5,3) }
function lata(D,x,y,c='#8c2f28',s=1){ D.v(rr(x-13*s,y-34*s,26*s,34*s,4*s),'#a8a398',3.6*s+.6,6*s,3*s); D.f(`M${x-12*s} ${y-26*s}h${24*s}v${17*s}h${-24*s}z`,c); D.l(`M${x-12*s} ${y-26*s}h${24*s}M${x-12*s} ${y-9*s}h${24*s}`,2*s+.4) }
function carta(D,x,y,a,p,s=1){ D.g(`translate(${x} ${y}) rotate(${a}) scale(${s})`,()=>{ D.p(rr(-13,-19,26,38,4),p?'#efe6cf':'#8c2f28',3); if(p)D.k(0,0,5,6,p); else D.l('M-7 -12L7 12M7 -12L-7 12',1.8,D.tinta?D.T:'#e6c9a0') }) }
function casa(D,x,f,te,luz){ // fachada con el tejado; ventanas rotas
  D.v(`M${x} 330V150H${x+330}V330z`,f,7,40,0,.7); D.v(`M${x-34} 158L${x+70} 48H${x+262}L${x+364} 158z`,te,8,30,12); D.l(`M${x+20} 128H${x+312}M${x+46} 98H${x+286}`,2.6); D.v(`M${x+232} 70V14h38v58z`,'#7b4a3c',5,10,4);
  for(const q of[30,238]){ D.p(`M${x+q} 186h62v64h-62z`,luz?'#e9bd6c':'#1c2733',5); D.l(`M${x+q+31} 186v64M${x+q} 218h62`,3); D.l(`M${x+q+4} 246l20 -26l8 12l14 -30M${x+q+52} 190l-8 18`,2.2,D.tinta?D.T:'#c7cdc8') } D.v(`M${x+132} 330V212h66V330z`,'#5d3a2c',5,10,4); D.k(x+186,276,4,4,'#c9a24a') }
function jardin(){ const D=Pintor(TIN?'tinta':'color'),t=D.tinta,g=golpe(); D.rug=.8; D.gros=.56;
  if(t){ D.h+=`<rect width="1920" height="1080" fill="${D.papel}"/>`+lineas() } else { D.h+=`<defs><linearGradient id="cj" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101c2a"/><stop offset=".2" stop-color="#2a4650"/><stop offset=".32" stop-color="#a06c47"/></linearGradient>${G('lj',[[0,'#f2e3b8',.5],[.4,'#f2e3b8',.12],[1,'#f2e3b8',0]],1020,96,330)}${G('lg',[[0,'#ffffff'],[.5,'#f3e6da'],[.85,'#8d7f9e'],[1,'#5f5580']],880,640,1150)}${G('cu1',[[0,'#ffd891'],[.4,'#c08a52'],[1,'#3b2c30']],930,610,430)}</defs><rect width="1920" height="1080" fill="url(#cj)"/><rect width="1920" height="600" fill="url(#lj)"/>`; D.k(1020,96,50,50,'#efe2bd'); D.k(1006,84,10,8,'#d8c89d'); D.k(1036,112,12,9,'#d8c89d'); let s=11; for(let i=0;i<70;i++){s=s*16807%2147483647;const x=s%1920;s=s*16807%2147483647;D.k(x,s%230,1.1+(s%3)*.5,1.1+(s%3)*.5,'#e6dcc0')} D.f('M0 400Q300 320 700 366T1320 344T1920 366V440H0z','#3d3a3c') }
  // todo a escala: 104 px = 1 m. La calle queda en y 400; el búnker se dibuja a 149 px = 1 m dentro de un grupo al 70 %
  abre(D,'suelo',-.75,.8); D.v('M-30 400H1950V1110H-30z',t?'#cfa67c':TI,7,0,-20,.6); if(!t){D.f('M-30 500Q500 480 1000 504T1950 490V1110H-30z','#4a3329');D.f('M-30 820Q500 790 1000 822T1950 800V1110H-30z','#38272a')} D.l('M-30 500Q500 480 1000 504T1950 490M-30 820Q500 790 1000 822T1950 800',3);
  {let s=5;for(let i=0;i<46;i++){s=s*16807%2147483647;const x=s%1920;s=s*16807%2147483647;const y=440+s%620,a=6+s%13;if((x>390&&x<1180&&y<800)||(x>1160&&x<1600&&y>540&&y<760))continue;D.p(el(x,y,a,a*.66),t?'#b9a58c':'#7a6353',3)}}
  // casas de verdad: puerta de 2 m, se salen del cuadro; valla de 1,8 m
  D.esc=.62; D.g('translate(-285 -180.8) scale(1.76)',()=>casa(D,40,'#b09a78','#5a3540')); D.g('translate(-1130 -180.8) scale(1.76)',()=>casa(D,1540,'#8fa09a','#3f4a5c')); D.esc=1;
  for(let i=0;i<4;i++)D.v(`M${1312+i*37} 400V${232+(i%2)*7}l16 -20l16 20V400z`,'#8a6a48',4.5,6,3); for(const x of[640,682,1232]){D.l(`M${x} 400Q${x-6} 360 ${x+2} 336M${x} 376q-14 0 -16 -12M${x+1} 364q12 -2 14 -14`,4,'#4c6238');D.v(el(x+14,346,7,6),R,3,3,2)}
  D.f('M-30 392Q300 384 620 391T1300 388T1950 391V409H-30z',t?'#e6dcc0':'#d6cba6'); D.l('M-30 392Q300 384 620 391T1300 388T1950 391',4); if(!t){let s=3;for(let i=0;i<60;i++){s=s*16807%2147483647;const x=s%1920;s=s*16807%2147483647;const y=(s%370+tt*22)%380;D.k(x+8*Math.sin(tt+i),y,1.8,1.8,'#d6cba6')}}
  D.h+='<g transform="translate(231 122.8) scale(.7)">'; D.esc=1.2;
  // hormigón de 24 cm, 90 cm de tierra encima; pozo de 85 cm con escalera, codo y puerta de acero
  abre(D,'caja',-.15,1.25); D.v('M263 396H462V700H560V530H1300V930H263z',GR,8,18,8); D.f('M299 390H426V740H596V566H1264V894H299z',t?'#d8c39c':'#2f2830'); if(!t){D.f('M596 566H1264V894H596z','url(#cu1)');D.f('M426 740H596V894H426z','#4c3b38')} D.l('M299 396V894H1264V566H596V740H426V396',7); {let e='M332 402V884M393 402V884';for(let y=424;y<884;y+=45)e+=`M332 ${y}h61`;D.l(e,5,t?D.T:'#8d938f')} D.v(rr(246,366,232,30,7),'#59636f',7,8,8); D.k(362,381,8,8,'#c9a24a');
  tubo(D,1230,244,566,-1); tubo(D,1816,244,396,1,'#a08d78');
  // 28 latas de 12 cm en dos baldas, bidones, lámpara
  D.l('M616 640H852M616 712H852',6); for(let r=0;r<2;r++)for(let i=0;i<(X&&X.latas?X.latas/2:14);i++)lata(D,632+i*15.8,637+r*72,['#8c2f28','#3c5f5e','#b8762f','#5d6543'][(i*3+r)%4],.56); D.l('M912 566v20',3.4); D.k(912,598,11,14,'#ffefbf'); D.l(el(912,598,11,14),3);
  D.v(rr(1132,574,124,74,8),'#59636f',6,12,8); D.v(el(1218,611,26,26),'#3a3740',4.5,4,3); D.g(`rotate(${tt*140} 1218 611)`,()=>D.p('M1218 611q-16 -8 -8 -22q14 2 8 22q16 -8 22 4q-8 12 -22 -4q0 18 -14 18q-6 -14 14 -18z','#c9a24a',2.4)); D.l('M1146 592v38M1158 592v38M1170 592v38',4,t?D.T:'#cfc4a4'); D.l('M1150 648v26h-26v18',6);
  for(const x of[614,672])D.v(rr(x,820,50,72,8),'#4f7480',5.5,12,6); D.l('M624 842h30M682 842h30',3,t?D.T:'#cfd8d4');
  abre(D,'gente',1.0,1.3); // catre de 2 m, mesa de 72 cm con la radio, y el capitán, de 1,72 m
  D.v(rr(946,836,308,24,8),'#8b8375',6,6,6); D.v('M942 856H1258V872H942z','#6e4c33',5,6,4); D.l('M958 872V892M1242 872V892',8); D.v('M1170 836q0 -28 34 -28h26q18 0 18 28z','#cfc4a4',5,8,5); D.v('M1050 836h112v28q-56 10 -112 0z','#7a4a45',5,8,5);
  D.v('M744 787H872V799H744z','#6e4c33',5,5,4); D.l('M756 799V892M860 799V892',7); D.v(rr(756,752,40,34,4),'#9a9a94',4.5,8,3); D.l('M762 761h26M762 770h26',2.4); D.l('M762 752l-8 -26',2.6); lata(D,818,787,'#8c2f28',.56); lata(D,836,787,'#b8762f',.56);
  const q=trasGolpe()?{mx:.95,my:0,lid:.05,susto:1}:null,re=sn(1.6)*1.4; D.f('M880 892q70 -10 140 0q-70 10 -140 0z',t?'#b79f78':'#241a22');
  D.g(`translate(950 890) scale(.853)`,()=>capitan(D,{mx:-.35,my:.75,lid:.42,gira:sn(1.1)*2,br:[[57+re,26],[123-re,26]],...q})); D.g(`translate(950 ${793+re}) rotate(${sn(5)*1.5}) scale(.86)`,()=>{D.v('M-32 -20h64v40h-64z','#e6dcc0',4,6,3);D.l('M0 -20v40M-22 -8h14M-22 2h14M8 -8h14M8 2h10',2)});
  D.h+='</g>'; D.esc=1;
  fin(D); if(t&&X&&X.notas)X.notas(D); if(t)D.h+=espiral(); return cola(D,'lg') }
const polvo=(D,y0,x0,w)=>{ if(!X||!X.golpes)return; for(const [j,q] of X.golpes.entries())for(let i=0;i<16;i++){const d=tt-q-(i%4)*.05;if(d<0||d>1.4)continue;const x=x0+((i*.618+j*.37)%1)*w;D.k(x+3*Math.sin(d*9+i),y0+260*d+420*d*d,2.6+i%3,2.2+i%3,D.tinta?D.T:'#cfc4ae')} };
function mesa(){ const D=Pintor(TIN?'tinta':'color'),t=D.tinta,g=golpe(),S=trasGolpe(); D.trama='trama2'; D.gros=.36; D.rug=.42;
  const lx=1236+(X&&X.golpes&&tt>X.golpes[0]?46*Math.sin((tt-X.golpes[0])*6)*Math.exp(-(tt-X.golpes[0])*.7):8*sn(1.1)),mir=(mx,my,r={})=>S?{mx:.95,my:-.1,lid:.02,boca:'o',...r}:{mx,my};
  if(t)D.h+=`<rect width="1920" height="1080" fill="${D.papel}"/>`; else D.h+=`<defs>${G('pm',[[0,'#c39a62'],[.45,'#7b6550'],[1,'#30293a']],lx,300,1150)}${G('lc',[[0,'#fff8e6'],[.4,'#f6dfc2'],[.8,'#a08cab'],[1,'#544878']],lx,560,1150)}</defs><rect width="1920" height="1080" fill="url(#pm)"/>`;
  D.h+=`<g transform="translate(${g*9*sn(90)} ${g*7*sn(70)})">`; const K=D.gros; D.gros=.6;
  D.v('M-40 -40H1960V70H-40z','#8b8474',9,0,26); D.l('M-40 330H1610M-40 620H1610M420 70V900M860 70V900M1280 70V900',3); for(const [x,y] of[[380,130],[460,130],[820,130],[900,130],[1240,130],[1320,130],[1320,390],[1240,390]])D.k(x,y,6,6,t?D.T:'#4a4038');
  D.v('M1610 60L1960 -30V1110H1610z','#7a7468',9,-30,0); D.l('M1610 340L1960 330M1610 640L1960 680M1784 20V1100',3); if(S||g){D.l('M1700 470l26 34l-18 30l34 44M1726 504l40 -22M1708 534l-30 18',4)}
  D.v('M60 286H470v22H60z','#6e4c33',7,6,6); D.l('M100 308v34M430 308v34',7); for(let i=0;i<7;i++)lata(D,92+i*57,284,['#8c2f28','#3c5f5e','#b8762f','#5d6543'][i%4],2);
  D.l(`M1236 60Q${(1236+lx)/2} 130 ${lx} 176`,5); D.p(`M${lx-20} 172h40v26h-40z`,'#3a3740',5); D.k(lx,222,26,32,'#ffefbf'); D.l(el(lx,222,26,32),4); if(!t)D.h+=`<circle cx="${lx}" cy="222" r="120" fill="#ffe9a8" opacity=".22"/>`; D.gros=K;
  const ci=X?Math.max(0,tt-X.reparte):tt,cae=X&&X.golpes?Math.max(0,tt-X.golpes[0]-.12):0;
  let hop=0; if(X&&X.golpes)for(const q of X.golpes){const d=tt-q;if(d>=0&&d<.26)hop=Math.max(hop,13*Math.sin(d/.26*3.14))} D.esc=.6;
  D.g(`translate(720 1222) scale(4.2)`,()=>capitan(D,{busto:1,pier:0,susto:S,salto:hop,gira:S?5:sn(1.3)*2-2,lid:.38,...mir(ci%1.3<.65?.45:.75,.8),br:[null,null]})); D.gros=.6; D.esc=1;
  D.v('M-40 900Q960 866 1960 900V1110H-40z','#6e4c33',9,0,-18); D.l('M100 1010h380M640 1056h520M1400 1000h300',3.4);
  // pila de latas ya contadas y la que lleva en la mano
  const CO=['#8c2f28','#3c5f5e','#b8762f','#5d6543']; for(let i=0;i<4;i++)lata(D,1310+i*98,944,CO[i],3.4); for(let i=0;i<3;i++)lata(D,1359+i*98,829,CO[(i+2)%4],3.4);
  {const a=Math.min(1,cae/.5),x=1408+a*330,yy=714+(a<1?-90*Math.sin(a*3.14)+a*a*236:236); D.g(`translate(${x} ${yy-58}) rotate(${a*450})`,()=>lata(D,0,58,CO[0],3.4))}
  // diario abierto con las rayitas de la cuenta
  D.g('translate(330 972) rotate(-5) scale(.84)',()=>{ D.v('M-250 -58Q-120 -84 0 -58Q120 -84 250 -58V62Q120 38 0 62Q-120 38 -250 62z','#e6dcc0',7,0,-8); D.l('M0 -56V60',4); const n=Math.min(14,Math.floor(ci*3.2)+5); for(let i=0;i<n;i++){const k=i%5,g5=Math.floor(i/5); if(k<4)D.l(`M${-216+g5*76+k*13} -30l-3 34`,4.5,t?D.T:'#3a2f3a'); else D.l(`M${-226+g5*76} 0l62 -26`,4.5,t?D.T:'#3a2f3a')} D.t(96,2,46,'Día 2',R,-4); D.l('M40 26h130M40 42h96',3,t?D.T:'#8d8371') });
  D.gros=.36; D.esc=.6; { const m=S?0:Math.max(0,Math.sin(ci*5.2)),A=S?96:101-m*4; D.g(`translate(720 1222) scale(4.2)`,()=>{ D.g(`translate(-79 -140) rotate(${A})`,()=>{D.l('M56 7L82 -8',11);D.l('M56 7L77 -5',6.5,'#d6a83e')}); brazo(D,-79,-140,A,24,18,'#cfc4a4','#c08c68',{puno:1}); brazo(D,79,-140,S?-20:47-m*7,S?20:33,18,'#cfc4a4','#c08c68',{puno:1}) }) } D.gros=.6; D.esc=1;
  polvo(D,70,200,1500); D.h+='</g>'; return cola(D,'lc') }
const sv2=k=>k*k*(3-2*k);
function pared(){ const D=Pintor(TIN?'tinta':'color'),t=D.tinta,g=golpe(); D.trama='trama2'; D.gros=.4; D.rug=.42; const br=X&&X.golpes?X.golpes:[];
  if(t)D.h+=`<rect width="1920" height="1080" fill="${D.papel}"/>`; else D.h+=`<defs>${G('pp',[[0,'#d3a566'],[.5,'#7d6249'],[1,'#33293a']],300,420,1000)}${G('lp',[[0,'#fff6e2'],[.45,'#f1d8bd'],[.75,'#8a7a9c'],[1,'#3f3660']],520,560,1350)}<linearGradient id="hz" x1="0" x2="1"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".62"/><stop offset="1" stop-color="#ffe9a8" stop-opacity=".12"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#pp)"/>`;
  D.h+=`<g transform="translate(${g*6*sn(90)} ${g*5*sn(70)})">`; D.gros=.6; D.l('M-40 300H900M-40 640H900M330 -20V1100',3); for(const [x,y] of[[290,110],[370,110],[290,470],[370,470]])D.k(x,y,6,6,t?D.T:'#4a4038');
  // tierra al otro lado: capas, piedras y raíces
  D.v('M1060 -30H1960V1110H1060z',t?'#cfa67c':'#553b2f',9,0,0); if(!t){D.f('M1060 420Q1400 380 1960 430V1110H1060z','#46302a');D.f('M1060 780Q1500 730 1960 790V1110H1060z','#362528')} D.l('M1060 420Q1400 380 1960 430M1060 780Q1500 730 1960 790',4); {let s=9;for(let i=0;i<26;i++){s=s*16807%2147483647;const x=1110+s%800;s=s*16807%2147483647;const y=30+s%1020,a=16+s%34;D.v(el(x,y,a,a*.68),t?'#b9a58c':'#7f6857',4.5,a*.35,a*.25)}} D.l('M1500 -20Q1470 120 1530 210T1500 380M1512 150q50 20 70 70M1500 260q-50 20 -60 70',9,t?D.T:'#8a6a4c'); D.l('M1780 -20Q1800 90 1760 160T1790 260',7,t?D.T:'#8a6a4c');
  // muro en corte con sus hierros
  D.v('M880 -30H1060V1110H880z',GR,10,30,0); for(let i=0;i<7;i++){D.k(922,90+i*160,9,9,'#6b4632');D.k(1018,90+i*160,9,9,'#6b4632')} {let s=21;for(let i=0;i<40;i++){s=s*16807%2147483647;const x=900+s%140;s=s*16807%2147483647;D.k(x,s%1080,3+s%4,2.4+s%3,t?D.T:'#5f5a52')}}
  for(const q of br){const d=tt-q;if(d<0||d>1.1)continue;for(let k=0;k<3;k++){const r=60+k*46+d*560;D.l(`M${1060+r*.34} ${520-r*.8}Q${1060+r} 520 ${1060+r*.34} ${520+r*.8}`,9-k*2,D.tinta?R:'#ffdca0');D.h=D.h.replace(/(<path[^>]*?)\/>$/,`$1 opacity="${Math.max(0,.85-d*.9-k*.18)}"/>`)}}
  if(!t)D.h+=`<ellipse cx="880" cy="530" rx="26" ry="360" fill="#ffe9a8" opacity=".25"/>`;
  let hop=0; for(const q of br){const d=tt-q;if(d>=0&&d<.26)hop=Math.max(hop,9*Math.sin(d/.26*3.14))} D.gros=.38; D.esc=.6; D.g(`translate(${424-g*7} 1196) scale(4.3)`,()=>capitan(D,{pier:0,susto:1,salto:hop,gira:6,mx:.95,my:-.1,lid:.02,br:[[104,30],null]})); D.g(`translate(424 1196) scale(4.3)`,()=>brazo(D,79,-140,-52,6,18,'#cfc4a4','#c08c68',{puno:1})); D.gros=.6; D.esc=1;
  for(const [j,q] of br.entries())for(let i=0;i<14;i++){const d=tt-q-(i%3)*.04;if(d<0||d>1.3)continue;const x=868-((i*.618+j*.3)%1)*70*(.3+d),y=300+((i*.37+j*.2)%1)*420+90*d+760*d*d;D.k(x,y,4+i%4,3+i%4,D.tinta?D.T:'#cfc4ae')}
  D.h+='</g>'; return cola(D,'lp') }

