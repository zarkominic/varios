// CABECERA
(()=>{ // ═══ AYUDAS ═══
const RC=insRect, M=insMez, NEG='#170b2b', TI='#15101a', CRE='#efe4c9', ROJ='#a32a34', ROM='#6f1a26', ORO='#d8b45a', LAT='#c79a4a', MAD='#6b4632', HIE='#454b57', COR='#4b3f58', MED='text-anchor="middle"';
const n1=v=>+v.toFixed(1), azar=n=>{ const r=rnd((Math.abs(Math.round(n))*7919+13)%2147483000+1); r(); r(); return r }, poli=L=>'M'+L.map(p=>n1(p[0])+' '+n1(p[1])).join('L')+'z', linea=L=>'M'+L.map(p=>n1(p[0])+' '+n1(p[1])).join('L'), tr=(t,a,b)=>c01((t-a)/(b-a));
const vz=(x0,y0,x1,y1)=>x1>V[0]-60&&x0<V[0]+V[2]+60&&y1>V[1]-60&&y0<V[1]+V[3]+60;
const alfa=(a,fn)=>{ if(a<=.004)return; const g=C.globalAlpha; C.globalAlpha=g*Math.min(1,a); try{fn()}finally{C.globalAlpha=g} };
const ESC=()=>Math.abs(C.getTransform().a);
// lo quieto se pinta una vez, al tamaño que pide la cámara, y se reutiliza
const FIJOS=new Map(), LV=[.09,.12,.16,.22,.3,.42,.6,.85,1.2,1.7,2.4,3.4], grosor=w=>Math.max(.62,Math.min(2.5,.5+w/1920*.4));
function fijo(clave,fn,reg,esc){ if(!vz(reg[0],reg[1],reg[0]+reg[2],reg[1]+reg[3]))return; const k=ESC(), lv=LV.find(v=>v>=k*.97)??3.4; let R=reg; if(reg[2]*reg[3]*lv*lv>5.2e6){ const g=300/lv, a=Math.max(reg[0],Math.floor((V[0]-8/lv)/g)*g), b=Math.max(reg[1],Math.floor((V[1]-8/lv)/g)*g), c=Math.min(reg[0]+reg[2],a+Math.ceil(V[2]/g+1.1)*g), d=Math.min(reg[1]+reg[3],b+Math.ceil(V[3]/g+1.1)*g); if(c<=a||d<=b)return; R=[a,b,c-a,d-b] }
  const id=(window.NEGRO?'n:':'')+clave+'@'+lv+'|'+R.map(Math.round).join(); let q=FIJOS.get(id); if(!q){ const x=nuevo(Math.max(1,Math.ceil(R[2]*lv)),Math.max(1,Math.ceil(R[3]*lv))), C0=C,V0=V,t0=tt; C=x; V=[...R]; tt=2.345; C.setTransform(lv,0,0,lv,-R[0]*lv,-R[1]*lv); try{ const D=Pintor('color'); D.gros=.6; D.esc=esc??grosor(1920/lv); fn(D) }finally{ C=C0; V=V0; tt=t0 } q={c:x.canvas,n:x.canvas.width*x.canvas.height}; let T=q.n; for(const v of FIJOS.values())T+=v.n; for(const [i,v] of FIJOS){ if(T<6e7)break; T-=v.n; FIJOS.delete(i) } } else FIJOS.delete(id); FIJOS.set(id,q);
  const x0=Math.max(V[0]-60,R[0]), y0=Math.max(V[1]-60,R[1]), w=Math.min(V[0]+V[2]+60,R[0]+R[2])-x0, h=Math.min(V[1]+V[3]+60,R[1]+R[3])-y0; if(w>0&&h>0){ C.imageSmoothingEnabled=true; C.imageSmoothingQuality='medium'; C.drawImage(q.c,(x0-R[0])*lv,(y0-R[1])*lv,w*lv,h*lv,x0,y0,w,h) } }
// la luz: base oscura + lámparas que suman, recortadas a su cuarto, y todo multiplica el cuadro. Lámpara: {x,y,r,c:'r,g,b',k,en:trazado,ap}
let LM=null; const mapaLuz=(base,lam)=>{ if(window.NEGRO)return; const w=Math.ceil(C.canvas.width/2), h=Math.ceil(C.canvas.height/2); if(!LM||LM.canvas.width!==w||LM.canvas.height!==h)LM=nuevo(w,h); const c=LM, m=C.getTransform(), T=()=>c.setTransform(m.a/2,m.b/2,m.c/2,m.d/2,m.e/2,m.f/2); c.setTransform(1,0,0,1,0,0); c.globalCompositeOperation='source-over'; c.globalAlpha=1; c.fillStyle='#000'; c.fillRect(0,0,w,h); T(); base(c); c.globalCompositeOperation='screen';
  for(const l of lam){ if(!l||(l.k??1)<=.01||!vz(l.x-l.r,l.y-l.r,l.x+l.r,l.y+l.r))continue; c.save(); if(l.en){ c.beginPath(); c.clip(P2(l.en)) } c.translate(l.x,l.y); if(l.ap)c.scale(1,l.ap); const g=c.createRadialGradient(0,0,0,0,0,l.r); for(const [s,a] of l.p??[[0,1],[.3,.8],[.6,.38],[.82,.1],[1,0]])g.addColorStop(s,`rgba(${l.c??'255,206,140'},${Math.min(1,a*(l.k??1))})`); c.fillStyle=g; c.fillRect(-l.r,-l.r,2*l.r,2*l.r); c.restore() }
  C.save(); C.clip(P2(RC(V[0]-300,V[1]-300,V[0]+V[2]+300,V[1]+V[3]+300))); C.setTransform(1,0,0,1,0,0); C.globalCompositeOperation='multiply'; C.imageSmoothingEnabled=true; C.drawImage(c.canvas,0,0,C.canvas.width,C.canvas.height); C.restore() };
const brilla=(x,y,r,c,a)=>{ if(a>.01&&vz(x-r,y-r,x+r,y+r))halo(x,y,r,c,a) };
const temb=x=>1+.035*sn(9.3,x)+.025*sn(14.1,x*2);
// un sitio de los otros archivos, entero, encajado en una caja del corte (sin su luz: la pone el corte). El punto (0,0) del sitio cae en (X,Y), a escala k
const cuarto=(fn,[x0,y0,x1,y1],k,X,Y)=>{ const a=X+x0*k,b=Y+y0*k,c=X+x1*k,d=Y+y1*k; if(!vz(a,b,c,d))return; const V0=V, P=window.Pintor, G=[window.luzVela,window.luzVerde,window.halo], z=ESC()*k, mu=z<.5?Math.min(2.6,Math.pow(.5/z,.75)):1; C.save(); C.clip(P2(RC(a,b,c,d))); C.translate(X,Y); C.scale(k,k); const u=Math.max(x0,(V0[0]-X)/k-60), v=Math.max(y0,(V0[1]-Y)/k-60); V=[u,v,Math.min(x1,(V0[0]+V0[2]-X)/k+60)-u,Math.min(y1,(V0[1]+V0[3]-Y)/k+60)-v];
  window.luzVela=window.luzVerde=window.halo=()=>{}; if(mu>1.02)window.Pintor=m=>{ const D=P(m); D.esc*=mu; return D }; try{ fn() }finally{ window.Pintor=P; [window.luzVela,window.luzVerde,window.halo]=G; V=V0; C.restore() } };
const Gs=(D,x,y,s,fn,a=0,m=1)=>D.g(`translate(${n1(x)} ${n1(y)})${a?` rotate(${n1(a)})`:''} scale(${s*m} ${s})`,()=>fn(D));
const D0=()=>{ const D=Pintor('color'); D.gros=.6; D.esc=grosor(V[2]); return D };

// ═══ EL ASTORIA EN CORTE ═══
const S=1.2, FX=f=>5068-132*(f-1), YS=x=>150*sv2(tr(x,2150,5150)), PANT=[[5330,-1130],[5800,-1235],[5800,-215],[5330,-330]], TUB=[[1215,-1046],[1215,-789],[668,-789],[668,-190]];
const VEST='M0 -748H1678V6H0z', CAB='M704 -1309H1730V-806H704z', SALA='M1730 -1380H5860V-34H5200V156L5150 156L3650 78L2150 6H1730z', TRAS='M5860 -1500H6480V-34H5860z', ALMA='M6540 -534H7440V-34H6540z', TAQ='M582 -520H958V-10H582z', ATI='M1730 -1420L2300 -1640H5300L5860 -1500V-1420z';
const EDI='M-12 -1520H64V-800H690V-1360H1700V-1440L2300 -1690H5310L5830 -1560H6530V-590H7490V8H6540V-14H5860V196H5150L2150 46H-12z';
const CO={ S, suelo:x=>x<2150?0:x<5150?YS(x):x<5200?150:-40, fila:f=>[FX(f),YS(FX(f))-18], pantalla:PANT, tubo:TUB,
  sitios:{ acera:[-250,-6], felpudo:[-100,-10], vestibulo:[1240,-6], taquilla:[770,-30], cabina:[1090,-836], proyector:[1040,-836], ventanita:[1610,-836], puertas:[2075,-14], pasillo:[2900,20], tienda:[4330,96], escenario:[5480,-52], trastienda:[6060,-50], otras:[6260,-50], almacen:[7110,-54], letras:[3760,66], emergencia:[5110,132] },
  camas:[0,1,2,3,4].map(i=>[4060+i*150,(i%2?112:84)]), cruces:[[3330,58],[3560,70],[3790,80]] };
const sit=n=>typeof n!=='string'?n:/^f\d/.test(n)?CO.fila(+n.slice(1)):/^cama\d/.test(n)?CO.camas[+n.slice(4)-1]:/^cruz\d/.test(n)?CO.cruces[+n.slice(4)-1]:CO.sitios[n]??CO.sitios.pasillo;

// una caja de casa de muñecas: fondo, dos paredes en escorzo, suelo y techo. y0,y1 = suelo a izquierda y derecha
const caja=(D,x0,x1,yt,y0,y1,o)=>{ const a=o.a??70,b=o.b??70,dy=o.dy??66,dt=o.dt??36, A=[x0+a,yt+dt],B=[x1-b,yt+dt],F=[x1-b,y1-dy],G=[x0+a,y0-dy];
  D.p(poli([A,B,F,G]),o.fondo,4); D.p(poli([[x0,yt],[x1,yt],B,A]),o.techo??M(o.fondo,NEG,.55),4); D.p(poli([[x0,yt],A,G,[x0,y0]]),o.izq??M(o.fondo,NEG,.34),4); D.p(poli([[x1,yt],B,F,[x1,y1]]),o.der??M(o.fondo,NEG,.2),4); D.p(poli([G,F,[x1,y1],[x0,y0]]),o.suelo,4) };
const cort=(D,d)=>{ D.p(d,COR,7); D.clip(d,()=>{ if(!window.NEGRO)D.brillo(RAYAS,'#241a33',.5,5) }); D.l(d,7) }, RAYAS=(()=>{ let s=''; for(let x=-3200;x<8000;x+=46)s+=`M${x} 300L${x+2200} -1900`; return s })();
const flor=(D,x0,y0,x1,y1,s,c='#e58a7c',a=.15)=>{ if(window.NEGRO)return; let d=''; for(let j=0,y=y0;y<y1;y+=84*s,j++)for(let x=x0+(j%2)*32*s;x<x1;x+=64*s)d+=`M${n1(x)} ${n1(y-16*s)}q${7*s} ${10*s} 0 ${22*s}q${-7*s} ${-12*s} 0 ${-22*s}M${n1(x-13*s)} ${n1(y+2*s)}q${13*s} ${14*s} ${26*s} 0`; D.brillo(d,c,a,3.4*s) };
const apl=(D,x,y,on)=>{ D.v(`M${x-9} ${y}h18l-4 38q-5 8 -10 0z`,'#8a6a34',3,2,2); D.v(`M${x-36} ${y-32}Q${x-32} ${y+6} ${x} ${y+8}Q${x+32} ${y+6} ${x+36} ${y-32}z`,on?'#ffe2a0':'#9a857c',4,5,4); D.v(RC(x-40,y-40,x+40,y-29),'#b08a3c',3.4,2,2) };

// las puertas rojas de lado, en una pared en escorzo. P(u,h): u 0 cerca (corte) … 1 lejos, h en px de altura cerca
const puertaL=(D,P,o)=>{ const u0=.1,u1=.9,H=o.H??540, ab=c01(o.abre??0), cb=o.comba??0, sg=o.sg??1, Q=(u,h)=>{ const [x,y]=P(u,h); return [x+sg*cb*46*Math.sin(Math.PI*c01((u-u0)/(u1-u0)))*Math.sin(Math.PI*c01(h/H)),y] }, tz=(a,b,c,d,n=8)=>[...Array(n+1)].map((_,i)=>Q(li(a,c,i/n),li(b,d,i/n)));
  D.v(poli([P(u0-.07,0),P(u0-.07,H+34),P(u1+.07,H+34),P(u1+.07,0),P(u1,0),P(u1,H),P(u0,H),P(u0,0)]),'#4a2028',5,3,3); D.l(linea([P(u0-.035,0),P(u0-.035,H+18),P(u1+.035,H+18),P(u1+.035,0)]),2.8,ORO);
  if(ab>.01||cb>.02)D.f(poli([P(u0,0),P(u0,H),P(u1,H),P(u1,0)]),o.dentro??'#040207');
  if(ab<.98){ const um=(u0+u1)/2; for(const [a,b] of[[u0,um],[um,u1]]){ const k=ab*.9, [A,B]=a===u0?[a,li(b,a,k)]:[li(a,b,k),b], d=poli([...tz(A,0,A,H),...tz(A,H,B,H,3),...tz(B,H,B,0),...tz(B,0,A,0,3)]); D.v(d,ROJ,5,3,3); D.clip(d,()=>{ let l=''; const n=9; for(let i=-n;i<n+3;i++){ l+=linea(tz(A,i*H/n,B,(i+2)*H/n))+linea(tz(A,(i+2)*H/n,B,i*H/n)) } D.l(l,2.4,ROM); for(let i=0;i<=n;i++){ const [x,y]=Q((A+B)/2,(i+.5)*H/n); D.k(x,y,3,4.6,ORO); const [x2,y2]=Q(li(A,B,.06),i*H/n); D.k(x2,y2,2.4,4,ORO) } D.f(poli([...tz(A,0,A,34,1),...tz(B,34,B,0,1)]),'#a8843e') }); D.l(d,5); const c=li(A,B,a===u0?.82:.18); D.l(linea([Q(c,H*.38),Q(c,H*.56)]),6.4,ORO) } }
  if(ab>.05){ const [x,y]=P(u1,0),[x2,y2]=P(u1,H),w=sg*150*ab,d=poli([[x,y],[x2,y2],[x2+w,y2-6],[x+w,y+12]]); D.v(d,ROJ,5,5,4); D.clip(d,()=>{ let l=''; for(let i=-3;i<10;i++)for(const q of[-1,1])l+=`M${x+(q>0?0:w)} ${y-i*70}l${q*w} -140`; D.l(l,2.4,ROM) }); D.l(d,5) }
  if(o.barra&&ab<.02)D.l(linea([Q(u0+.02,H*.4),Q((u0+u1)/2,H*.4),Q(u1-.02,H*.4)]),13), D.l(linea([Q(u0+.02,H*.4),Q((u0+u1)/2,H*.4),Q(u1-.02,H*.4)]),7,'#8d8697');
  if(o.letrero){ const p=[P(.24,H+48),P(.24,H+98),P(.76,H+98),P(.76,H+48)]; D.v(poli(p),'#1c1118',4,3,3); const m=P(.5,H+58),a=Math.atan2(p[3][1]-p[0][1],p[3][0]-p[0][0]); C.save(); C.transform(Math.abs(p[3][0]-p[0][0])/104,(p[3][1]-p[0][1])/104*Math.sign(p[3][0]-p[0][0]),0,1,m[0],m[1]); D.t(0,0,40,'SALA','#f0c84a',0,MED); C.restore() }
  if(o.reloj){ const [x,y]=P(.5,H+100); D.g(`translate(${n1(x)} ${n1(y)}) scale(.5 1)`,()=>relojR5(D,0,0,46,o.reloj[0],o.reloj[1],{seg:0})) } };
// la pared izquierda de la sala, y la derecha del vestíbulo y de la trastienda
const PI=(u,h)=>[li(1730,1930,u),li(0,-66,u)-h*li(1,.93,u)], PV=(u,h)=>[li(1678,1500,u),li(0,-66,u)-h*li(1,.93,u)], PT=(u,h)=>[li(6480,6310,u),li(-40,-106,u)-h*li(1,.93,u)];
// las doce butacas clavadas contra unas puertas (x hacia dentro del cuarto)
const BAR=[[58,-4,-3],[128,2,6],[40,-128,-8],[112,-122,10],[190,4,-6],[60,-252,8],[126,-244,-14],[178,-120,18],[250,2,10],[44,-360,-20],[112,-352,24],[196,-236,40]];
const barriL=(D,x0,y0,n,m=1)=>{ for(let i=0;i<Math.min(12,Math.ceil(n-1e-6));i++){ const [x,y,g]=BAR[i],k=sv2(Math.min(1,n-i)); butaca5(D,x0+m*(x+(1-k)*170),y0+y*k,S*.92,{v:i%3===1?'frente':'perfil',mira:(i%2?1:-1)*m,g:g*k,arr:1,num:112+i*((i*7)%5+3),pliega:1}) } };

// ── la calle y lo de fuera ──
const ciudad=D=>{ const [x,y,w,h]=[V[0]-60,V[1]-60,V[2]+120,V[3]+120]; C.fillStyle=grad(0,-3200,0,0,[[0,'#0f1430'],[.6,'#24305a'],[1,'#4a4a70']]); C.fillRect(x,y,w,h); const r=azar(12); for(let c=0;c<2;c++)for(let i=0;i<26;i++){ const X=-5200+i*620+c*260+r()*180,W=420+r()*240,H=(c?700:1500)+r()*(c?900:1300),sem=r()*999; if(!vz(X,-H,X+W,0))continue; D.v(RC(X,-H,X+W,40),c?'#262b48':'#1b2140',6,14,0); const q=azar(sem); let on='',off=''; for(let a=X+44;a<X+W-60;a+=88)for(let b=-H+60;b<-60;b+=116){ const d=RC(a,b,a+44,b+62); if(q()<.3)on+=d; else off+=d } D.f(off,c?'#1b2038':'#141930'); D.brillo(on,'#ffcf86',c?.85:.5) }
  C.fillStyle=grad(0,0,0,900,[[0,'#2c2a3c'],[1,'#12101c']]); C.fillRect(x,-4,w,y+h+4) };
const farolaC=(D,x,on)=>{ D.v(`M${x-7} 0V-520h14V0z`,HIE,5,4,0); D.v(`M${x-20} 0v-46h40v46z`,HIE,5,4,3); D.l(`M${x} -516q0 -60 60 -60`,14); D.l(`M${x} -516q0 -60 60 -60`,7,HIE); D.v(`M${x+34} -582h54l12 30h-78z`,HIE,5,4,3); D.f(el(x+61,-548,30,9),on?'#fff0b8':'#7d8090') };
const aceraF=(D,o)=>{ D.p(RC(-3000,-40,-12,0),'#7d8090',5); D.p(RC(-3000,0,-12,46),'#5b5d6e',6); let l=''; for(let x=-2960;x<-20;x+=150)l+=`M${x} -40l-34 40v46`; D.l(l,3,'#494b5c'); D.brillo('M-420 -30H-150L-190 -12H-470z','#ffd9a0',.14);
  farolaC(D,-640,1); D.v(RC(-1010,-96,-770,-82),'#8a5a3a',5,3,3); D.v(RC(-1010,-150,-770,-120),'#8a5a3a',5,3,3); D.l('M-990 -84V-10M-790 -84V-10M-990 -150V-90M-790 -150V-90',8,HIE); D.v('M-920 -96L-926 -150Q-896 -160 -866 -150L-872 -96z','#c9a26a',4,5,4); D.t(-896,-112,26,'PAN','#5a3a22',0,MED);
  // felpudo
  D.v('M-176 -30H-34L-24 -10H-190z','#8a5a3a',4,0,3); D.l('M-166 -20H-40',2.4,'#c79a6a') };
const marquesina=(D,on)=>{ D.l('M-520 -760L-20 -1000M-300 -760L-20 -900',8); D.l('M-520 -760L-20 -1000M-300 -760L-20 -900',4,'#8d8697'); D.v('M-560 -770H-12V-640H-560z','#efe4c9',7,0,10); D.v('M-572 -786H-12V-764H-572z',ROJ,5,0,4); D.v('M-572 -648H-12V-624H-572z',ROJ,5,0,4); D.t(-286,-722,50,'HOY',ROJ,0,MED); D.t(-286,-668,60,'VIERNES EN PARÍS','#2a1c26',0,MED); for(let x=-550;x<-20;x+=36)D.k(x,-612,8,8,on?'#fff0b8':'#8a7a70');
  // el letrero vertical
  D.v('M-160 -1560H-40V-810H-160z','#7a2030',7,10,6); D.l('M-148 -1548H-52V-822H-148z',4,ORO); [...'ASTORIA'].forEach((c,i)=>D.t(-100,-1456+i*100,106,c,on?'#ffe9a8':'#c9b48a',0,MED)); D.l('M-40 -1480H-6M-40 -1180H-6M-40 -880H-6',9); };
// ── cimientos: la tierra que sostiene el cine y se deshace en lo negro ──
const tierraA=(D,ng)=>{ const d='M-60 40H2150L5150 190H7520V1100H-60z'; if(!ng){ C.fillStyle=grad(0,0,0,1100,[[0,'#4a3a3a'],[1,'#1c1620']]); C.fillRect(-3000,46,13000,1100) } C.save(); C.clip(P2(d)); C.fillStyle=grad(0,0,0,760,[[0,'#5a4540'],[.5,'#33272c'],[1,'#000000']]); C.fillRect(-60,0,7600,1100); const r=azar(8); let s=''; for(let i=0;i<120;i++){ const x=r()*7500,y=90+r()*430,a=14+r()*34; s+=`M${n1(x-a)} ${n1(y)}q${n1(a*.2)} ${n1(-a*.8)} ${n1(a)} ${n1(-a*.7)}q${n1(a)} 0 ${n1(a)} ${n1(a*.7)}q${n1(-a)} ${n1(a*.6)} ${n1(-2*a)} 0z` } D.brillo(s,'#8a7468',.3); C.restore();
  for(const x of[20,1700,2700,3700,4700,5830,6510,7440]){ const y=CO.suelo(x)+44; D.v(`M${x-34} ${y}H${x+34}V${y+170}H${x+60}V${y+220}H${x-60}V${y+170}H${x-34}z`,'#6d6478',5,8,0) } if(ng&&!window.NEGRO){ C.fillStyle=grad(0,150,0,640,[[0,'#000000',0],[1,'#000000',1]]); C.fillRect(-400,150,8300,960) } };

// ── el vestíbulo ──
const vestF=(D,on,cal)=>{ caja(D,0,1678,-748,0,0,{a:60,b:178,fondo:'#8a3a48',suelo:'#7a2030',techo:'#4a2a34',izq:'#5a2434'}); flor(D,80,-660,1490,-170,1); D.v(RC(60,-160,1500,-66),'#4d2a24',4,0,0); for(let x=74;x<1480;x+=118)D.v(RC(x,-146,x+100,-80),MAD,3,4,4); D.v(RC(60,-172,1500,-160),'#8a5a3a',3.4,0,0); D.v(RC(60,-712,1500,-684),'#6b2c36',4,0,4); D.l('M60 -696H1500',3,ORO);
  // alfombra con estrellas
  for(let i=0;i<13;i++){ const x=90+i*120,y=i%2?-22:-42; D.brillo(`M${x} ${y-11}l8 8l20 3l-20 3l-8 8l-8 -8l-20 -3l20 -3z`,ORO,.6) }
  // la calle por los cristales
  if(cal)D.f('M0 -560L60 -540V-66L0 0z','#0a0a14'); else D.f('M0 -560L60 -540V-66L0 0z','#5a6a8a'); D.l('M0 -560L60 -540V-66L0 0M20 -553V-22M40 -546V-44M0 -250L60 -270',5,'#b08a3c'); D.l('M0 -560L60 -540V-66',4);
  // palomitas
  D.v(RC(120,-250,430,-62),'#a32a34',5,8,6); for(let x=140;x<430;x+=58)D.f(RC(x,-240,x+28,-70),'#efe4c9'); D.v(RC(108,-266,442,-246),'#b08a3c',4,0,3); D.v(RC(150,-450,400,-266),'#c9dbe0',5,6,6); D.f('M156 -272V-350Q200 -396 270 -366Q340 -400 394 -346V-272z','#f3e3a8'); D.k(210,-352,13,11,'#fff6d8'); D.k(262,-346,14,11,'#fff6d8'); D.k(320,-356,14,11,'#fff6d8'); D.k(290,-318,14,11,'#e8cf7a'); D.k(236,-312,14,11,'#e8cf7a'); D.v('M130 -520H420L440 -450H110z',ROJ,5,8,6); D.t(275,-468,46,'PALOMITAS','#ffe9a8',0,MED);
  // carteles
  for(const [x,c,t] of[[1010,'#3f5f7a','PARÍS'],[1230,'#7a5a9a','LUNA']]){ D.v(RC(x-8,-618,x+158,-392),'#b08a3c',4,4,4); D.v(RC(x,-610,x+150,-400),c,3,0,0); D.k(x+75,-520,38,38,'#ffe0a0'); D.f(`M${x} -400V-450Q${x+50} -490 ${x+150} -440V-400z`,M(c,NEG,.5)); D.t(x+75,-580,34,t,'#fff0c8',0,MED) }
  apl(D,500,-440,on); apl(D,1200,-300,on); apl(D,1440,-460,on);
  for(const x of[330,840,1240]){ D.v(`M${x-60} -712Q${x} -664 ${x+60} -712z`,'#b08a3c',4,4,3); D.f(el(x,-690,28,8),on?'#fff0b8':'#7d6a5a') }
  // catenaria
  for(const x of[1060,1230,1400])D.v(`M${x-5} -66V-170h10V-66z`,'#d8b45a',3,2,0); D.l('M1060 -160Q1145 -100 1230 -160Q1315 -100 1400 -160',10); D.l('M1060 -160Q1145 -100 1230 -160Q1315 -100 1400 -160',6,ROJ) };
const taqF=(D,o)=>{ D.v(RC(560,-540,980,0),'#8a93a0',7,0,0); D.f(RC(582,-520,958,-10),'#5d6878'); caja(D,582,958,-520,-10,-10,{a:26,b:26,dy:36,dt:20,fondo:'#6f7a8a',suelo:'#4b4a5a',techo:'#454d5a',izq:'#566070',der:'#7d8898'}); let r=''; for(let y=-480;y<-60;y+=90)for(const x of[624,770,916])r+=el(x,y,4,4); D.f(r,'#3a4250'); D.l('M608 -300H932',2.4,'#566070');
  D.v('M520 -540H1020L980 -610H560z',ROJ,6,8,6); D.v(rr(660,-676,220,58,8),'#1c1118',5,4,4); D.l(rr(668,-668,204,42,5),2.6,ORO); D.t(770,-632,46,'TAQUILLA','#f0c84a',0,MED); 
  // bolsas de cumpleaños en la balda
  D.v(RC(700,-420,930,-408),MAD,4,0,3); D.v('M716 -420L710 -482H782L776 -420z','#e58aa0',4,5,4); D.t(746,-440,24,'FIESTAS','#5a1c3a',0,MED); D.v('M800 -420L794 -476H868L862 -420z','#5f9ac0',4,5,4); D.t(831,-438,25,'VELAS','#1c2a4a',0,MED); D.v(el(900,-442,18),'#d8b45a',3.4,4,3);
  // mostrador, caja y teléfono
  D.v(RC(862,-150,958,-136),'#8a5a3a',5,0,3); D.v(RC(874,-136,950,-10),MAD,4,5,0); D.v(RC(886,-196,954,-150),'#8a6a34',4,4,4); D.v(RC(896,-218,944,-196),'#efe4c9',3,2,2);
  D.v('M640 -150h90v12h-90z','#8a5a3a',4,0,3); D.l('M650 -138V-10M720 -138V-10',7,MAD); D.v('M700 -150q-26 -30 0 -34h22q26 4 2 34z','#231e29',4,4,3); D.v('M690 -188q20 -12 42 0v8h-42z','#231e29',3.4,0,0); };
const fachF=(D,o)=>{ // los forjados, muros y tejados en corte
  cort(D,'M-12 -1520H64V-800H0V-560H-12z'); cort(D,'M0 -806H1730V-748H0z'); cort(D,'M690 -1360H1730V-1309H704V-806H690z'); cort(D,'M0 0H1678V-748H1730V0H2150L5150 150H5200V-40H6480V-1500H5860V-1380H5790V-1500L5830 -1560H6530V-590H7490V8H6540V-14H5920V196H5150L2150 46H-12V0z'); cort(D,'M6480 -590H7440V-534H6540V-34H6480z');
  D.f(RC(5842,-1380,5862,-1240),COR); D.l('M5842 -1380V-1240H5862V-1380',5) };
const azotea=D=>{ // encima del vestíbulo: el depósito, un respiradero y la antena
  D.v('M180 -806V-900M180 -900',HIE,0); D.l('M200 -806L220 -960M440 -806L420 -960M200 -880H440M210 -806L430 -960M430 -806L210 -960',9); D.l('M200 -806L220 -960M440 -806L420 -960M200 -880H440M210 -806L430 -960M430 -806L210 -960',4.4,'#7d7688'); D.v('M190 -960V-1180H450V-960z','#7d5a44',6,16,0); D.l('M232 -1176V-964M276 -1176V-964M320 -1176V-964M364 -1176V-964M408 -1176V-964',3,'#4c3022'); D.l('M188 -1110H452M188 -1020H452',5,HIE); D.v('M176 -1176L320 -1270L464 -1176z','#6d6478',6,10,5);
  D.v(RC(540,-880,610,-806),'#7d7688',5,6,4); D.v('M526 -896h98v18h-98z','#8d8697',4,3,3);
  D.l('M1000 -1360V-1560M960 -1530H1040M970 -1500H1030',7); D.v(RC(1300,-1430,1420,-1360),'#7d7688',5,8,4); for(let i=0;i<4;i++)D.l(`M1312 ${-1418+i*15}H1408`,3,'#3a3448') };
const aticoF=D=>{ D.f('M1730 -1420L2300 -1650H5310L5860 -1510V-1420z','#33283a'); D.l('M1730 -1400H5860',14); let l=''; for(let x=1830;x<5800;x+=330){ const t=x<2300?li(-1440,-1650,(x-1730)/570):x>5310?li(-1650,-1510,(x-5310)/550):-1650; l+=`M${x} -1410V${t}M${x} -1410L${x+165} ${t}L${x+330} -1410` } D.clip('M1730 -1400V-1430L2300 -1650H5310L5860 -1510V-1400z',()=>{ D.l(l,15); D.l(l,9,MAD) }); cort(D,'M1700 -1440L2300 -1690H5310L5830 -1560V-1510L5310 -1645H2300L1730 -1420H1700z'); cort(D,'M1730 -1420H5800V-1380H1730z');
  // un respiradero redondo y tejas
  let t=''; for(let x=2320;x<5300;x+=60)t+=`M${x} -1690v-10h34v10`; D.p(t,'#6a3a44',3.4) };

// ── la sala ──
const salaF=(D,E,on)=>{ const F=E.filas??0, T=E.tienda??0; D.p('M1730 -1380H5860L5560 -1344H1930z','#4a3038',4); D.p('M1930 -1344H5560V-20L5150 84L3650 12L2150 -66H1930z','#7a3140',4); flor(D,1960,-1250,5330,-60,1.35); D.f('M1930 -1344H5560V-1290H1930z','#6b2c36'); D.l('M1930 -1290H5560M1930 -1316H5560',3.4,ORO); D.p('M1730 -1380L1930 -1344V-66L1730 0z','#5a2232',4);
  // plafones y apliques
  for(let x=1960;x<5300;x+=430){ const y=x<2150?-66:YS(x)-66; D.l(RC(x,-1250,x+390,y-150),7); D.l(RC(x,-1250,x+390,y-150),3.4,ORO); D.l(RC(x+16,-1234,x+374,y-166),2,'#8a6a44'); }
  for(let x=1945;x<5300;x+=430)if(x>2000)apl(D,x+5,-700,on);
  // friso y suelo
  const by=x=>x<2150?-66:YS(x)-66, NX=[1930,2150,2700,3200,3650,4200,4700,5150]; D.p(poli([...NX.map(x=>[x,by(x)-110]),...[...NX].reverse().map(x=>[x,by(x)])]),'#4d2a24',4); for(let x=1950;x<5000;x+=150){ const a=by(x),b=by(x+130); D.v(poli([[x,a-92],[x+130,b-92],[x+130,b-16],[x,a-16]]),MAD,3,4,4) } D.l(linea(NX.map(x=>[x,by(x)-112])),8); D.l(linea(NX.map(x=>[x,by(x)-112])),4,'#a5744f');
  const NF=[1730,2150,2700,3200,3650,4200,4700,5150,5200], fy=x=>x<2150?0:YS(x); D.p(poli([[1930,-66],...NX.map(x=>[x,by(x)]),[5200,84],...[...NF].reverse().map(x=>[x,fy(x)])]),'#6b4632',4); D.p(poli([[1770,-14],...[1930,...NX.slice(1)].map(x=>[x,fy(x)-46]),...[...NX].reverse().map(x=>[x,fy(x)-14])]),'#8a2636',3); for(let x=1960;x<5150;x+=170){ const y=fy(x)-30; D.brillo(`M${x-46} ${y}L${x} ${y-12}L${x+46} ${y}L${x} ${y+12}z`,ORO,.5) }
  // pasillo de emergencia, en la pared del fondo
  D.v('M5000 -300H5160V84L5000 78z','#1c1420',6,0,0); D.f('M5030 -240H5130V30H5030z','#4b3a3a'); D.v('M5050 -200H5110V26H5050z','#8a5a3a',4,3,0); D.l('M5054 -90H5106',5,'#8d8697'); D.l('M5000 -300L5030 -240M5160 -300L5130 -240M5000 78L5030 30M5160 84L5130 30',3); if((E.barric??0)>6){ butaca5(D,5062,74,S*.62,{v:'espalda',arr:1,g:-6}); butaca5(D,5118,78,S*.62,{v:'frente',arr:1,g:9}); butaca5(D,5092,20,S*.6,{v:'frente',arr:1,g:20}) }
  D.v(rr(5018,-362,124,46,5),'#2f7a56',4,3,3); D.t(5080,-326,38,'SALIDA','#eafff0',0,MED);
  // la tarima, la embocadura y lo que cuelga
  D.p('M5200 -106H5560L5860 -40H5200z','#8a5a3a',5); D.v('M5200 -106V84L5210 150H5200V-40z','#4d2a24',4,0,0); D.v(RC(5200,-40,5860,150),'#4d2a24',6,0,0); for(let x=5216;x<5850;x+=108)D.v(RC(x,-20,x+92,132),MAD,3.4,5,5); D.l('M5200 -30H5860',3,ORO);
  D.p('M5560 -1344L5860 -1380V-40L5560 -106z','#3b2a2c',4); D.p('M5280 -1344H5560V-106H5280z',T>.5?'#4a3436':'#1b0d16',4); if(T>.5){ let l=''; for(let y=-1320;y<-110;y+=36)l+=`M5280 ${y}H5560`; D.l(l,2,'#2a1a1e') }
  const [a,b,c,d]=PANT; D.v(poli([[a[0]-26,a[1]-26],[b[0]+26,b[1]-32],[c[0]+26,c[1]+32],[d[0]-26,d[1]+26]]),'#120a12',6,0,0); D.f(poli(PANT),'#cfc9c6'); D.brillo(poli([a,[5560,-1180],[5400,-318],d]),'#ffffff',.14);
  if(T<=.5)for(const [x0,x1,y0,y1] of[[5226,5322,-1330,-104],[5806,5858,-1370,-50]]){ const q=`M${x0} ${y0}H${x1}Q${x1-14} ${(y0+y1)/2} ${x1-4} ${y1}H${x0}z`; D.v(q,'#8f2430',5,10,4); D.clip(q,()=>{ let l=''; for(let x=x0+14;x<x1;x+=18)l+=`M${x} ${y0}V${y1}`; D.l(l,3,ROM); D.f(RC(x0,y1-24,x1,y1-10),'#b08a3c') }) } else { D.l('M5230 -1290L5850 -1330',8); D.l('M5230 -1290L5850 -1330',4,'#b08a3c'); D.v('M5236 -1288h30q-6 90 4 150l-14 -12l-10 16z','#8f2430',4,3,3) }
  // las filas: butacas de perfil, dos en fondo
  for(let f=20;f>=1;f--){ if(f<=F&&!(f===3&&E.teoB!==0)){ const [x,y]=CO.fila(f); D.k(x-14,y-20,4,2.4,'#160c10'); D.k(x+14,y-20,4,2.4,'#160c10'); continue } const [x,y]=CO.fila(f); if(f!==3||F<3)butaca5(D,x+10,y-40,S*.92,{v:'perfil',pliega:1,c:'#7d2230'}) } };
const carpaC=(D,k,luz)=>{ const s=.62+.38*sv2(k); Gs(D,4340,104,s,D=>{ // abierta por delante: se ve el corro
    D.l('M-330 -420Q-420 -900 -470 -1390M330 -420Q420 -900 470 -1390',7); D.l('M-330 -420Q-420 -900 -470 -1390M330 -420Q420 -900 470 -1390',3.4,'#b49a6a');
    const d='M-450 -34Q-420 -260 -330 -430Q-160 -392 0 -410Q170 -390 332 -432Q420 -260 452 -34L400 8H-400z'; D.v(d,'#5c1a26',7,0,0); D.clip(d,()=>{ let f=''; for(let i=-9;i<=9;i++)f+=`M${i*36} -420Q${i*42} -200 ${i*48} -30`; D.l(f,3,'#3f101a'); D.f('M-460 -36H460V20H-460z','#6b4632'); D.l('M-460 -36H460',4) });
    for(const q of[-1,1]){ const a=`M${q*332} -432Q${q*180} -396 ${q*60} -404Q${q*250} -330 ${q*330} 8Q${q*400} 16 ${q*470} -6Q${q*430} -260 ${q*332} -432z`; D.v(a,'#a82c38',7,q*10,6); D.clip(a,()=>{ let f=''; for(let i=1;i<8;i++)f+=`M${q*(120+i*30)} -420Q${q*(260+i*20)} -240 ${q*(320+i*19)} 10`; D.l(f,3,ROM); D.l(`M${q*320} 2L${q*470} -14`,10,'#b08a3c') }); D.l(a,7) }
    D.l('M-332 -432Q-160 -392 0 -410Q170 -390 332 -432',12); D.l('M-332 -432Q-160 -392 0 -410Q170 -390 332 -432',6,'#b08a3c'); D.l('M-200 -372Q0 -340 190 -372',3,'#cfc6b2'); D.v('M-120 -354h34v44h-24z','#4a6a9a',3,3,3); D.v('M60 -352h50v40h-50z','#efe4c9',3,3,3);
    for(let i=0;i<5;i++)for(const j of[0,1])cojin5(D,-280+i*150-20+j*66,(i%2?8:-16),S*.62,{num:67+i*7+j}) }) };
const altaL=(D,x,y)=>{ D.v(RC(x-88,y-392,x+88,y),'#2b2530',6,12,8); for(const [q,r] of[[-292,54],[-150,68]]){ D.v(el(x,y+q,r),'#4a4254',5,7,7); D.k(x,y+q,r*.3,r*.3,'#6a6078') } D.t(x,y-32,34,'ASTORIA',ORO,0,MED) };
const tizaC=(D,k)=>{ if(k<=0)return; const L=['LO QUE SALE, PASA.','LO QUE NO SALE,','ES NUESTRO.'],n=L.join('').length*c01(k); let q=0; L.forEach((t,i)=>{ const m=Math.round(Math.min(t.length,Math.max(0,n-q))); q+=t.length; if(m)D.t(3330,-900+i*150,148,t.slice(0,m),'#f1ecdf') }) };
const diasC=(D,n)=>{ let l=''; for(let i=0;i<Math.min(30,Math.ceil(n));i++){ const x=4390+(i%6)*62,y=-960+Math.floor(i/6)*96,k=Math.min(1,n-i); l+=RC(x,y,x+46,y+70); if(k>.5)l+=`M${x+12} ${y+16}l22 36M${x+34} ${y+16}l-22 36` } if(l)D.l(l,4,'#d9d2c4') };

// ── detrás de la pantalla ──
const trasF=(D,z)=>{ const d=c01(z); D.p('M5862 -1500H6480L6310 -1450H5930V-106L5862 -40z','#2a2028',4); D.p('M5930 -1450H6310V-106H5930z','#5f4448',4); let l=''; for(let y=-1430;y<-110;y+=36){ l+=`M5930 ${y}H6310`; for(let x=5930+((y/36)&1)*40;x<6310;x+=80)l+=`M${x} ${y}v36` } D.l(l,2,'#3f2a30'); D.p('M6480 -1500L6310 -1450V-106L6480 -40z',M('#6b4a4a','#6a2836',d),4); D.p('M5930 -106H6310L6480 -40H5862z',M(MAD,'#7a2030',d*.8),4);
  D.l('M5862 -1300H6420M5862 -1240H6400',10); D.l('M5862 -1300H6420M5862 -1240H6400',5,MAD); for(const [x,y] of[[5990,-820],[6060,-900],[6250,-760]]){ D.l(`M${x} -1270V${y}`,5,'#b49a6a'); D.v(rr(x-20,y,40,54,8),'#8a6a48',4,4,4) }
  // decorados: el bosque y la luna
  D.v('M5960 -106V-420H6110V-106z','#2f5a4a',5,6,5); D.v('M5974 -120L6010 -300L6034 -210L6060 -340L6098 -120z','#4f8a5e',4,5,4); D.t(6036,-384,30,'BOSQUE','#efe4c9',0,MED); D.v(el(6190,-330,62),'#ead9a0',5,10,8); D.k(6172,-346,13,12,'#c9b478'); D.k(6206,-306,9,8,'#c9b478'); D.l('M6190 -268V-106',6,MAD);
  D.v(RC(5900,-196,6020,-60),'#8a6a48',5,6,5); D.t(5960,-116,34,'ATREZO','#3a2418',0,MED); D.v(RC(5868,-560,5914,-60),'#2b2530',5,6,4) };

// quién en qué sitio: [nombre,'sitio'|[x,y],{opciones de fig; pose:'silla'|'suelo'|'cama', v:'gen'|'genE'}]
const persona=(D,[q,en,o={}],luces)=>{ const [x0,y0]=sit(en), x=x0+(o.dx??0),y=y0+(o.dy??0), f=typeof en==='string'&&/^f\d/.test(en), cama=o.pose==='cama'||(typeof en==='string'&&/^cama/.test(en)&&o.pose!=='sienta'), {pose,v,dx,dy,...r}=o, e=.74*Math.max(1,Math.min(1.75,Math.pow(V[2]/2600,.5))), c=(cual,op)=>{ if(op.vela){ const L=llama5(cual,q,x,y,S,op); luces.push([L[0],L[1],op.llama??1,1]); if(op.vela==='dos')luces.push([...L[2],op.llama??1,1]) } };
  if(!vz(x-260,y-480,x+260,y+60))return; if(!cama)D.brillo(el(x+6,y,64,10),NEG,.45);
  if(cama){ tumba5(D,q,x+30,y,S*.62,{dormido:1,manta:1,...r}); return }
  if(v==='gen'||v==='genE'){ c(v,r); (v==='gen'?gen:genE)(D,q,x,y,S,r); return }
  const op={...(f||pose==='silla'?POSE.silla(66):pose==='rodillas'?POSE.rodillas():typeof pose==='object'?pose:{}),...r}; if(f)butaca5(D,x,y,S,{v:'perfil',pliega:0,parte:'sinBrazos'}); c('fig',op); fig(D,q,x,y,S,op,e); if(f)butaca5(D,x,y,S,{v:'perfil',parte:'brazos'}) };
const ALTOS=[[1590,-4,1],[1474,-34,1],[1382,-2,0],[1540,-52,1],[1288,-40,0],[1192,-6,0],[1100,-44,0],[1338,-58,0],[1440,-10,0],[1150,-58,0],[1044,-12,0],[1240,-22,0]];

window.corteA=(o={})=>{ const E={...(o.E??{})}; for(const k of['barric','filas','tienda','altavoz','letras','dias','cruces','comba','abre','hora5','teoB'])if(o[k]!=null)E[k]=o[k]; const D=D0(), h=o.hora??'vela', N=!!window.NEGRO, ng=c01((o.negra??1)*(1-(o.vuelve??0))), fun=h==='funcion', on=fun||o.luces, peliOn=!!o.huecoP||(fun&&o.huecoP!==0), haz=o.haz??(peliOn?1:0), luces=[], T=E.tienda??0, F=E.filas??0, any=o.velas||o.quien;
  if(!N){ C.fillStyle='#000'; C.fillRect(V[0]-60,V[1]-60,V[2]+120,V[3]+120) }
  if(ng<1)ciudad(D);
  fijo('tierra'+(ng>=1),D=>tierraA(D,ng>=1),[-3000,-20,13000,1100]); fijo('acera',D=>aceraF(D,o),[-3010,-640,3010,700]); fijo('marq'+on,D=>marquesina(D,on),[-600,-1600,620,1020]);
  // un cuarto detrás de otro
  fijo('atico',aticoF,[1690,-1720,4200,360]); fijo('azotea',azotea,[150,-1580,1300,800]);
  if(vz(0,-748,1700,60))fijo(`vest|${on}|${ng>.5}`,D=>vestF(D,on,ng>.5),[-20,-770,1730,800]);
  if(vz(1730,-1400,5870,200)){ fijo(`sala|${F}|${T>.5}|${on}|${(E.barric??0)>6}|${E.teoB??1}`,D=>salaF(D,E,on),[1720,-1400,4160,1600]); tizaC(D,E.letras??0); diasC(D,E.dias??0) }
  if(vz(5860,-1510,6490,0))fijo('tras'+n1(o.disfraz??0),D=>trasF(D,o.disfraz??0),[5850,-1520,650,1500]);
  cuarto(()=>cabina5({hora:fun?'funcion':'vela',velas:[],dani:0,anda:o.anda??haz,...(o.cabina??{}),capsula:null}),[-150,110,1840,1086],.515,1730-1840*.515,-830-1040*.515);
  cuarto(()=>almacen5({hora:'vela',velas:[],llama:0,bruno:0,...(o.almacen??{})}),[130,100,1877,1062],.515,6540-130*.515,-34-1062*.515);
  // la pantalla, y la película metida en ella
  const pel=o.huecoP??(fun?(()=>sala5({cam:'publico',hora:'funcion',haz:0})):null); if(peliOn&&pel&&vz(5300,-1260,5820,-190)){ const n=26,W=480,H=270,x=nuevo(W*2,H*2),C0=C,V0=V; C=x; C.setTransform(2,0,0,2,0,0); V=[0,0,W,H]; try{ enPantalla(Pintor('color'),[0,0,W,H],pel,o.peliC??[0,0,1920],o.peliO??{gira:0,quieta:1}) }finally{ C=C0; V=V0 } C.save(); C.clip(P2(poli(PANT))); for(let i=0;i<n;i++){ const a=i/n,X=li(5330,5800,a),yt=li(-1130,-1235,a+.5/n),yb=li(-330,-215,a+.5/n); C.drawImage(x.canvas,a*W*2,0,W*2/n,H*2,X-1,yt,470/n+2,yb-yt) } C.restore() } else if(o.blanca)D.brillo(poli(PANT),'#ffffff',o.blanca);
  if(!N&&!peliOn&&!o.blanca)D.brillo(poli(PANT),'#1a1226',.5);
  // las puertas rojas por las dos caras, y las otras
  if(vz(1480,-760,2300,20)){ const p={comba:E.comba??0,abre:E.abre??0,H:540}; puertaL(D,PV,{...p,sg:1,comba:-(E.comba??0)*.6,letrero:1,dentro:'#1a0c14'}); if(vz(1730,-1300,1940,0)){ D.v(poli([PI(.34,1140),PI(.34,1220),PI(.66,1220),PI(.66,1140)]),haz>.02?M('#1a1420','#f2f5ff',haz):'#120c16',5,3,3) } puertaL(D,PI,{...p,barra:1,reloj:E.hora5??[3,0],dentro:h==='farola'?'#c98a5a':'#040207'}); barriL(D,1800,-20,E.barric??0) }
  if(vz(6200,-800,6500,0)){ puertaL(D,PT,{H:500,sg:-1,abre:o.abre2??0,reloj:(o.disfraz??0)>.6?[11,50]:null,barra:1,dentro:'#1a120e'}); barriL(D,6420,-58,(o.disfraz??0)*(o.barric2??12),-1) }
  fijo('cortes',D=>fachF(D),[-40,-1580,7560,1800]);
  // cruces y raya en la alfombra
  { const n=E.cruces??0; for(let i=0;i<Math.min(3,Math.ceil(n));i++){ const [x,y]=CO.cruces[i],k=Math.min(1,n-i); D.l(`M${x-40} ${y-13}L${n1(x-40+80*c01(k*2))} ${n1(y-13+26*c01(k*2))}`+(k>.5?`M${x+40} ${y-13}L${n1(x+40-80*c01(k*2-1))} ${n1(y-13+26*c01(k*2-1))}`:''),12,'#f1ecdf') } if(o.raya)D.l(`M3330 58L${n1(li(3330,3990,o.raya))} ${n1(li(58,90,o.raya))}`,7,'#f1ecdf') }
  if(T>.02)alfa(T*3,()=>carpaC(D,T)); if(E.altavoz>0&&E.altavoz<1||(E.altavoz??0)===0)altaL(D,5130+0*(E.altavoz??0),(E.altavoz??0)===0?-60:120); 
  o.antes?.(D);
  // el tubo dentro de la pared, y la cápsula
  { const d='M1215 -1046V-815Q1215 -789 1189 -789H694Q668 -789 668 -763V-200', ab=o.capsula!=null; D.clip('M560 -806H1240V-520H560zM582 -520H760V-190H582zM1180 -1100H1240V-800H1180z',()=>{ D.l(d,34); D.l(d,26,'#a8803a'); D.l(d,ab?17:0.01,'#1c1420'); if(!ab)D.brillo('M1208 -1046V-820M700 -796H1190M661 -760V-200','#ffe9b0',.7,4) }); D.v('M640 -206h56l-8 36h-40z',LAT,4,4,3);
    if(ab){ const L=[[1215,-1046],[1215,-789],[668,-789],[668,-200]],l=[257,547,589],to=1393; let u=c01(o.capsula)*to,i=0; while(i<2&&u>l[i])u-=l[i++]; const a=L[i],b=L[i+1],x=li(a[0],b[0],u/l[i]),y=li(a[1],b[1],u/l[i]); Gs(D,x,y,1,D=>{ D.v(rr(-30,-11,60,22,10),'#f0c84a',4,4,4); D.f(rr(-14,-8,28,16,3),'#e58aa0') },i===1?0:90); o._cap=[x,y] } }
  // la taquilla y Alma
  if(vz(500,-700,1040,20)){ fijo('taq',D=>taqF(D,o),[500,-690,540,710]); if(o.alma!==0){ const a={...POSE.silla(82),mira:1,busto:0,desp:.3,...(o.alma??{})}; D.v('M735 -106h76v16h-76z',ROJ,4,3,3); D.l('M746 -90V-12M800 -90V-12',7,HIE); fig(D,'alma',a.x??768,a.y??-14,S,a,.74*Math.max(1,Math.min(1.75,Math.pow(V[2]/2600,.5)))) } D.f(RC(954,-262,984,-238),'#120c16'); D.v('M930 -270h26v40h-26z',LAT,3,2,2); D.f(RC(934,-258,986,-242),'#ffd890') }
  // los altos
  { const n=o.fuera??0; const L=ALTOS.slice(0,n).map((q,i)=>[...q,i]).sort((a,b)=>a[1]-b[1]); if(vz(1000,-700,1700,20))for(const [x,y,f,i] of L)alto5(D,x,y,S*1.02,{i,fila:1,frente:f,gira:o.giran??0,borde:'#d05a66'}) }
  for(const q of o.quien??[])persona(D,q,luces); o.gente?.(D);
  // ── la luz ──
  const VL=[...(o.velas??(o.quien?[]:h==='vela'&&!any?[[4330,20,1,1.15],[2080,-60,.9],[1040,-900,.8]]:[])),...luces], r=o.r??560, k5=o.amb??1;
  const mu=(c,a=1)=>M('#000000',c,Math.min(1,a*k5)), AM={ funcion:['#c9b6a6','#d8c0a0','#8f8096','#9a8a8a'], verde:['#2c3a48','#3a4a4c','#2a4440','#2c3a44'], vela:['#35304f','#3a3348','#39345a','#322c4a'], negro:['#1b1a30','#1f1c2c','#1d1b34','#1a182c'], farola:['#6a5a62','#7a6860','#5a5270','#4a4460'], tele:['#2c3450','#2c3450','#2c3450','#2c3450'] }[h]??['#35304f','#3a3348','#39345a','#322c4a'];
  mapaLuz(c=>{ const R=(d,f)=>{ c.fillStyle=f; c.fill(P2(d)) }; const fu=ng<1?M('#2a2844',fun||h==='farola'?'#a8a4c0':'#5a5a80',1-ng):'#2a2844'; c.fillStyle=fu; c.fillRect(V[0]-300,V[1]-300,V[2]+600,V[3]+600); R(EDI,mu('#4a4468')); R(VEST,mu(AM[0])); R(CAB,mu(AM[1])); R(SALA,mu(AM[2])); R(TRAS,mu(AM[3])); R(ALMA,mu(AM[3])) },
    [ ...VL.map(([x,y,k=1,q=1])=>({x,y:y-30,r:r*q*temb(x)*(.6+.4*k),k:k,c:'255,204,132',en:cuartoDe(x,y)})),
      (o.fuera||h==='vela'||h==='negro')&&!fun&&{x:1240,y:-330,r:980,c:'168,64,70',k:(h==='negro'?.5:.8)*(o.fuera?1:.45),en:VEST},
      h!=='funcion'&&o.alma!==0&&{x:980,y:-250,r:420,c:'255,206,130',k:.95,en:TAQ}, fun&&{x:770,y:-300,r:420,c:'255,220,170',k:1,en:TAQ},
      h==='verde'&&{x:5080,y:-300,r:1500,c:'90,235,150',k:.95,en:SALA}, h==='verde'&&{x:1000,y:-1000,r:700,c:'90,235,150',k:.8,en:CAB},
      on&&{x:1240,y:-1100,r:800,c:'255,214,150',k:.8,en:CAB}, ...(on?[330,840,1240].map(x=>({x,y:-600,r:700,c:'255,214,150',k:.7,en:VEST})):[]), ...(on?[0,1,2,3,4,5,6,7].map(i=>({x:2380+i*430,y:-700,r:420,c:'255,190,120',k:.6,en:SALA})):[]),
      haz>.02&&{x:5560,y:-640,r:2900,c:'186,204,255',k:.72*haz,en:SALA}, haz>.02&&{x:1500,y:-1160,r:420,c:'255,220,160',k:.9*haz,en:CAB},
      (h==='farola'||ng<1)&&{x:-579,y:-500,r:980,c:'255,196,110',k:h==='farola'?1:(1-ng)*.9}, h==='farola'&&{x:120,y:-300,r:1500,c:'255,196,110',k:.95,en:VEST}, h==='farola'&&{x:1760,y:-200,r:1300,c:'255,186,100',k:.95*c01(E.abre??1),en:SALA},
      on&&{x:-290,y:-560,r:900,c:'255,214,150',k:.9}, o.bengala&&{x:o.bengala[0],y:o.bengala[1],r:2600,c:'236,242,255',k:o.bengala[2]??1}, o.bengala&&{x:o.bengala[0],y:o.bengala[1],r:900,c:'255,255,255',k:o.bengala[2]??1}, ...(o.lam??[]) ]);
  // ── lo negro que lo rodea, el filo de los muros y los brillos ──
  if(!N){ if(ng>.01)alfa(ng,()=>{ C.fillStyle=grad(-560,0,-230,0,[[0,'#000000',1],[1,'#000000',0]]); C.fillRect(-560,V[1]-60,330,V[3]+120); if(V[0]<-540){ C.fillStyle='#000'; C.fillRect(V[0]-60,V[1]-60,-558-(V[0]-60),V[3]+120) } });
    D.brillo(EDI,'#8a90c8',(fun?.25:.5)*(o.filo??1),5); D.brillo(VEST+CAB+TRAS+ALMA+SALA,'#6a6aa8',(fun?.1:.3)*(o.filo??1),4);
    if(haz>.02&&vz(1800,-1260,5800,-200)){ C.save(); C.globalCompositeOperation='screen'; C.fillStyle=grad(1830,0,5800,0,[[0,'#dfe8ff',.7*haz],[.3,'#c3d4ff',.3*haz],[1,'#c3d4ff',.12*haz]]); C.fill(P2('M1830 -1140L5330 -1130L5800 -1235V-215L5330 -330L1830 -1110z')); C.restore(); brilla(1830,-1125,130,'235,240,255',.9*haz); brilla(5560,-690,900,'190,208,255',.22*haz) }
    if(h!=='funcion'&&o.alma!==0&&vz(560,-500,1000,0)){ C.save(); C.globalCompositeOperation='screen'; C.fillStyle=grad(960,0,600,0,[[0,'#ffd890',.6],[1,'#ffd890',0]]); C.fill(P2('M956 -258L600 -330V-190L956 -242z')); C.restore(); brilla(958,-250,90,'255,214,130',.7) }
    if(h==='verde')brilla(5080,-340,420,'90,235,150',.5); if(ng<1||h==='farola')brilla(-579,-545,520,'255,206,130',.55*Math.max(1-ng,0)); if(on){ for(const x of[500,1200,1440])brilla(x,-470,150,'255,210,140',.4); for(let i=0;i<8;i++)brilla(2380+i*430,-730,170,'255,200,130',.36) }
    for(const [x,y,k=1] of VL){ brilla(x,y-16,r*.5,'255,170,76',.34*k*temb(x)); brilla(x,y-14,46,'255,226,150',.9*k) } if(o._cap){ brilla(...o._cap,150,'255,214,120',.8) }
    if(o.bengala){ const [x,y,k=1]=o.bengala; brilla(x,y,1100,'235,240,255',.6*k); brilla(x,y,150,'255,255,255',k); for(let i=0;i<22;i++){ const a=i*2.4+Math.floor(tt*12)*.7,l=(60+(i*37)%90)*(.6+.4*Math.abs(sn(11,i)));  D.brillo(`M${n1(x+Math.cos(a)*18)} ${n1(y+Math.sin(a)*18)}L${n1(x+Math.cos(a)*l)} ${n1(y+Math.sin(a)*l)}`,'#fff6d8',.9*k,4) } }
    if(ng<1&&o.lluvia!==0){ let d=''; const r=azar(3),s=V[2]/1920; for(let i=0;i<90;i++){ const x=V[0]+((r()*V[2]*1.2-tt*260*s)%V[2]+V[2])%V[2],y=V[1]+((r()*V[3]+tt*(1500+r()*500)*s)%V[3]); if(x>-10&&x<7490&&y>(x<690?-810:-1690))continue; d+=`M${n1(x)} ${n1(y)}l${n1(-7*s)} ${n1(46*s)}` } D.brillo(d,'#b8c4e8',.4*(1-ng),2.4) } }
  o._cap=null; o.post?.(D) };
const cuartoDe=(x,y)=>x<0?null:x<1690?(y<-800?CAB:x>582&&x<958&&y>-520?TAQ:VEST):x<5860?SALA:x<6500?TRAS:ALMA;
window.CORTE5=CO;
//@RESTO
})();
