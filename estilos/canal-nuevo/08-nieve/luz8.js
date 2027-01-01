// 08 · NIEVE · LA LUZ DE TODA LA HISTORIA, y las herramientas que comparten cabana.js, hueco.js y fuera.js. Se carga detrás de disenos.js y delante de los sitios. Hoja de prueba: pr-luz8.html
//
// luz8(nombre,o)   la luz de un plano: multiplica TODO lo ya pintado. Siempre detrás de la gente y delante de post. (Los sitios la ponen solos con luz:'…'.)
//     nombre: 'brasa' (D1–D5: naranja que late; lo de lejos, azul oscuro que se lee) · 'gris' (D5–D8: luz fría por los agujeros) · 'hueco' (D8 →: azul nieve) · 'radio' (verde, pequeña) · 'faros' (17: blanco y azul) · 'negra' (18–20)
//             fuera: 'dia' 'tarde' 'noche' 'tormenta' · 'hospital' (blanco cálido) · 'hospitalN' (de noche, penumbra)
//     o: x,y de dónde sale (la boca de la estufa, la radio, lo importante en 'negra') · r hasta dónde llega (700) · k 0–1 cuánta (en 'brasa', la estufa: 1 viva, 0 apagada; en 'faros', encendiéndose; en 'hueco', la hora: 1 pleno día, 0 de noche)
//        lam:[{x,y,r,c:'r,g,b',k,en:'trazado',ap}…] más lámparas que suman · foco:[x,y,r,k] una claridad suave donde está lo importante (una cara) · base:'#…' otra oscuridad de fondo
//     Para subir o bajar un plano entero basta con base o foco. Luz media medida (0–255): en la hoja y en el informe; de 62 a 100 dentro, menos en 'negra'
// late8(t=tt,o)    EL LATIDO, 0–1: el de las brasas y el de la luz de emergencia, 1,4 s por vuelta, con el golpe a los 0,2 s (ahí va el ruidito de reloj). o: per:1.4 (más: se retrasa, cap. 9) · duro:1 intermitente de coche: 0 o 1, al mismo ritmo
// brasa8(D,x,y,w,h,k,t)  las brasas solas: un rectángulo de ascuas de w×h con (x,y) arriba a la izquierda; k cuánto viven (0 carbón y ceniza)
// haces8(D,agujeros,k,o) LOS HILOS que bajan por los agujeros: agujeros [[x,y,ySuelo]…]; k 0–1 fuerza. o: w:14 ancho abajo · da:0 cuánto se tuercen (px) · nieve:1 copitos dentro (0 no) · mancha:1 el redondel de luz en el suelo · c:'206,226,255' · soplo:1 el aire que baja, a rayitas (cap. 18–20). En post
// cae8(D,x,y,yb,o) nieve suelta que cae de x,y hasta yb sin parar: o {n:14,w:40 ancho,k:1,s:1 tamaño}. Un puñado que cae una vez: o.t0 = el segundo (tt) en que se suelta
// montoncito8(D,x,y,w) la nieve que se junta debajo de un agujero, de w de ancho · ramita8(D,x,y,largo,giro,k,o) ramita de pino que brota: k 0–1 (0 nada, .3 un brote, 1 con todas sus agujas); tiembla sola. o: seco:1, nieve:1
// motas8(D,{n,c,a}) el polvo helado del aire, en post · halo8(x,y,r,'r,g,b',a) está en disenos.js; brilla8(x,y,r,'r,g,b',a) es el mismo sumando luz
// CHAPA8 {c,f,o,g}  los colores de la furgoneta (crema, franja teja, óxido, goma): para que la de fuera y la del hueco sean la misma
// camara8(cx,cy,S,fn,X=960,Y=540) pinta fn con el punto (cx,cy) del sitio en el (X,Y) del cuadro, a escala S (fijos y recortes lo saben)
// TALLER8: ayudas de dibujo (fijo, mapaLuz, vetas, azar…), para los archivos de sitios
{
const n1=v=>+v.toFixed(1), NEG='#170b2b', TI='#15101a', MED='text-anchor="middle"';
const azar=n=>{ const r=rnd((Math.abs(Math.round(n))*7919+13)%2147483000+1); r(); r(); return r };
const poli=L=>'M'+L.map(p=>n1(p[0])+' '+n1(p[1])).join('L')+'z', lin=L=>'M'+L.map(p=>n1(p[0])+' '+n1(p[1])).join('L'), RC=(x0,y0,x1,y1)=>`M${n1(x0)} ${n1(y0)}H${n1(x1)}V${n1(y1)}H${n1(x0)}z`;
const mez=window.TALLER7.mez, osc=(c,k=.3)=>mez(c,NEG,k), cla=(c,k=.2)=>mez(c,'#fff4e0',k);
const vz=(x0,y0,x1,y1)=>x1>V[0]-60&&x0<V[0]+V[2]+60&&y1>V[1]-60&&y0<V[1]+V[3]+60;
const esca=()=>{ const m=C.getTransform(); return Math.hypot(m.a,m.b) };
const alfa=(a,fn)=>{ if(a<=.004)return; const g=C.globalAlpha; C.globalAlpha=g*Math.min(1,a); try{fn()}finally{C.globalAlpha=g} };
const D8=()=>{ const D=Pintor('color'); D.gros=.6; return D };
const Gs=(D,x,y,s,fn,a=0,m=1)=>{ const e=D.esc; D.esc=e*Math.pow(Math.abs(s),-.5); try{ D.g(`translate(${n1(x)} ${n1(y)})${a?` rotate(${n1(a)})`:''} scale(${s*m} ${s})`,()=>fn(D)) }finally{ D.esc=e } };
window.camara8=(cx,cy,S,fn,X=960,Y=540)=>{ const V0=V; C.save(); C.translate(X,Y); C.scale(S,S); C.translate(-cx,-cy); V=[(V0[0]-X)/S+cx,(V0[1]-Y)/S+cy,V0[2]/S,V0[3]/S]; try{fn()}finally{ C.restore(); V=V0 } };
// lo quieto se pinta una vez, al tamaño que pide la cámara, y se reutiliza
const FIJOS=new Map(), LV=[.17,.25,.35,.5,.7,1,1.42,2,2.8,4,5.6,8];
const fijo=(clave,fn,reg)=>{ if(!vz(reg[0],reg[1],reg[0]+reg[2],reg[1]+reg[3]))return; const k=esca(), lv=LV.find(v=>v>=k*.97)??8; let R=reg; if(reg[2]*reg[3]*lv*lv>9e6){ const g=300/lv,a=Math.max(reg[0],Math.floor((V[0]-60/k)/g)*g),b=Math.max(reg[1],Math.floor((V[1]-60/k)/g)*g),c=Math.min(reg[0]+reg[2],a+Math.ceil((V[2]+120/k)/g+1.1)*g),d=Math.min(reg[1]+reg[3],b+Math.ceil((V[3]+120/k)/g+1.1)*g); if(c<=a||d<=b)return; R=[a,b,c-a,d-b] }
  const id=clave+'@'+lv+'|'+R.map(Math.round).join(); let q=FIJOS.get(id); if(!q){ const x=nuevo(Math.max(1,Math.ceil(R[2]*lv)),Math.max(1,Math.ceil(R[3]*lv))),C0=C,V0=V,t0=tt; C=x; V=[...R]; tt=2.345; C.setTransform(lv,0,0,lv,-R[0]*lv,-R[1]*lv); try{ fn(D8()) }finally{ C=C0; V=V0; tt=t0 } q={c:x.canvas,n:x.canvas.width*x.canvas.height}; let T=q.n; for(const v of FIJOS.values())T+=v.n; for(const [i,v] of FIJOS){ if(T<7e7)break; T-=v.n; FIJOS.delete(i) } } else FIJOS.delete(id); FIJOS.set(id,q);
  const m=60/k,x0=Math.max(V[0]-m,R[0]),y0=Math.max(V[1]-m,R[1]),w=Math.min(V[0]+V[2]+m,R[0]+R[2])-x0,h=Math.min(V[1]+V[3]+m,R[1]+R[3])-y0; if(w>0&&h>0){ C.imageSmoothingEnabled=true; C.imageSmoothingQuality='medium'; C.drawImage(q.c,(x0-R[0])*lv,(y0-R[1])*lv,w*lv,h*lv,x0,y0,w,h) } };
// la luz: una base oscura y lámparas que suman; todo junto multiplica el cuadro (a un cuarto de tamaño)
let LM=null; const mapaLuz=(base,lam)=>{ const w=Math.ceil(C.canvas.width/4),h=Math.ceil(C.canvas.height/4); if(!LM||LM.canvas.width!==w||LM.canvas.height!==h)LM=nuevo(w,h); const c=LM,m=C.getTransform(); c.setTransform(1,0,0,1,0,0); c.globalCompositeOperation='source-over'; c.globalAlpha=1; c.fillStyle=typeof base==='string'?base:base[0][1]; c.fillRect(0,0,w,h); c.setTransform(m.a/4,m.b/4,m.c/4,m.d/4,m.e/4,m.f/4);
  if(typeof base!=='string'){ const g=c.createLinearGradient(0,V[1],0,V[1]+V[3]); for(const [s,q] of base)g.addColorStop(s,q); c.fillStyle=g; c.fillRect(V[0]-V[2],V[1]-V[3],V[2]*3,V[3]*3) } c.globalCompositeOperation='screen';
  for(const l of lam){ if(!l||(l.k??1)<=.01)continue; c.save(); if(l.en)c.clip(P2(l.en)); c.translate(l.x,l.y); if(l.ap)c.scale(1,l.ap); const g=c.createRadialGradient(0,0,0,0,0,l.r); for(const [s,a] of l.p??[[0,1],[.25,.86],[.5,.55],[.75,.2],[1,0]])g.addColorStop(s,`rgba(${l.c??'255,214,150'},${Math.min(1,a*(l.k??1))})`); c.fillStyle=g; c.fillRect(-l.r,-l.r,2*l.r,2*l.r); c.restore() }
  C.save(); C.setTransform(1,0,0,1,0,0); C.globalCompositeOperation='multiply'; C.imageSmoothingEnabled=true; C.drawImage(c.canvas,0,0,C.canvas.width,C.canvas.height); C.restore() };
const SPR=new Map(), brilla=window.brilla8=(x,y,r,c='255,206,130',a=.34)=>{ if(a<=.01||!vz(x-r,y-r,x+r,y+r))return; let q=SPR.get(c); if(!q){ const s=nuevo(128,128),g=s.createRadialGradient(64,64,0,64,64,64); for(const [o,k] of[[0,1],[.16,.7],[.36,.34],[.66,.1],[1,0]])g.addColorStop(o,`rgba(${c},${k})`); s.fillStyle=g; s.fillRect(0,0,128,128); SPR.set(c,q=s.canvas) } const g=C.globalAlpha,m=C.globalCompositeOperation; C.globalCompositeOperation='screen'; C.globalAlpha=g*Math.min(1,a); C.drawImage(q,x-r,y-r,2*r,2*r); C.globalCompositeOperation=m; C.globalAlpha=g };
const vetas=(D,x0,y0,x1,y1,c,n,w=2)=>{ const r=azar(x0+y0*3+n); let d=''; for(let i=0;i<n;i++){ const x=x0+r()*(x1-x0)*.8,y=y0+(y1-y0)*(.1+r()*.8),l=Math.min(x1-x-3,(x1-x0)*(.08+r()*.26)); if(l>5)d+=`M${n1(x)} ${n1(y)}q${n1(l*.3)} ${n1((r()-.5)*5)} ${n1(l*.5)} 0t${n1(l*.5)} 0` } if(d)D.l(d,w,osc(c,.42)) };
window.CHAPA8={c:'#d8cbae',f:'#b4542e',o:'#8a4a2c',g:'#2c2a33'};

// ── EL LATIDO ──
const sua=k=>{ k=c01(k); return k*k*(3-2*k) };
const late8=window.late8=(t=tt,o={})=>{ const per=o.per??1.4, f=((t/per)%1+1)%1*1.4; if(o.duro)return f>.14&&f<.78?1:0; return f<.3?sua(f/.3):f<.55?1:1-.94*sua((f-.55)/.8) };
window.brasa8=(D,x,y,w,h,k=1,t=tt)=>{ const L=late8(t)*k, r=azar(w*3+h), base=mez('#2a1a20','#c2481c',k*(.25+.75*L)); D.f(RC(x,y,x+w,y+h),mez('#1a1218','#5a1f18',k*(.4+.6*L))); D.clip(RC(x,y,x+w,y+h),()=>{ const n=Math.max(4,Math.round(w/Math.max(13,h*.34))); for(let f=2;f>=0;f--)for(let i=0;i<n;i++){ const a=w/n*(.5+r()*.28),b=h*(.13+r()*.08),X=x+(i+.5+(f%2?.3:-.2))*w/n,Y=y+h*(1-.15-f*.2)+r()*3,q=r(),v=c01(L*(1.25-.5*q)); D.v(`M${n1(X-a)} ${n1(Y+b*.4)}L${n1(X-a*.5)} ${n1(Y-b)}L${n1(X+a*.55)} ${n1(Y-b*.8)}L${n1(X+a)} ${n1(Y+b*.2)}L${n1(X+a*.3)} ${n1(Y+b)}L${n1(X-a*.6)} ${n1(Y+b)}z`,mez(k<.06?'#57525c':base,'#ffb648',v*.8),2,2,2); if(v>.25)D.brillo(`M${n1(X-a*.5)} ${n1(Y-b*.2)}L${n1(X)} ${n1(Y-b*.5)}L${n1(X+a*.5)} ${n1(Y)}`,'#fff0b4',v*.9,1.8) }
    if(k>.1)for(let i=0;i<5;i++){ const q=(tt*(.35+i*.07)+i*.21)%1; D.k(x+w*(.2+.15*i)+Math.sin(tt*3+i*2)*4,y+h*(.75-q*.8),1.3,1.3,`rgba(255,${190-q*90},90,${(1-q)*L})`) } }) };

// ── LAS LUCES ──
const LUCES={
  brasa:o=>{ const k=o.k??1,L=late8(tt,o)*k,x=o.x??1500,y=o.y??690,r=o.r??900; return {base:[[0,mez('#a8b1db','#a4aad3',k)],[1,mez('#a6aacf','#b4aeca',k)]],lam:[{x,y,r:r*(1.1+.08*L),c:'255,160,82',k:.36*k+.5*L},{x,y:y-20,r:r*.5,c:'255,214,140',k:.24*k+.62*L}]} },
  gris:o=>({base:[[0,'#98a9d6'],[.6,'#8fa1cf'],[1,'#a2b1d8']],lam:[{x:o.x??960,y:o.y??620,r:o.r??900,c:'226,234,246',k:.5*(o.k??1)}]}),
  hueco:o=>{ const k=o.k??1; return {base:[[0,mez('#a3b1de','#b6cbea',k)],[.5,mez('#9aa8d8','#93a7d2',k)],[1,mez('#a0aedc','#9aaed6',k)]],lam:[{x:o.x??960,y:o.y??160,r:o.r??900,ap:.8,c:'222,236,255',k:.22+.3*k}]} },
  radio:o=>{ const t=.9+.06*sn(13)+.05*sn(29), x=o.x??960,y=o.y??620; return {base:'#a0add9',lam:[{x,y,r:(o.r??560),c:'120,255,160',k:.78*(o.k??1)*t},{x,y,r:(o.r??560)*.34,c:'210,255,214',k:.7*(o.k??1)*t}]} },
  faros:o=>{ const k=o.k??1; return {base:[[0,mez('#6877b0','#d6e4fb',k)],[1,mez('#6f7db4','#bcd0f2',k)]],lam:[{x:o.x??300,y:o.y??700,r:o.r??1500,c:'255,255,255',k:.95*k}]} },
  negra:o=>({base:[[0,'#525e92'],[1,'#5b679a']],lam:[{x:o.x??960,y:o.y??620,r:o.r??620,c:'184,204,246',k:.72*(o.k??1)}]}),
  dia:o=>({base:[[0,'#dfe9f8'],[1,'#f2f5fb']],lam:[{x:o.x??960,y:o.y??300,r:o.r??1100,c:'255,250,238',k:.6}]}),
  tarde:o=>({base:[[0,'#9a86b4'],[.55,'#c79aa8'],[1,'#8a86b6']],lam:[{x:o.x??1500,y:o.y??420,r:o.r??1100,c:'255,190,120',k:.62*(o.k??1)}]}),
  noche:o=>({base:[[0,'#7c88c2'],[1,'#8390c6']],lam:[{x:o.x??960,y:o.y??560,r:o.r??900,c:'190,210,250',k:.34*(o.k??1)}]}),
  tormenta:o=>({base:[[0,'#7f8bb0'],[1,'#98a4c4']],lam:[{x:o.x??960,y:o.y??520,r:o.r??900,c:'214,224,240',k:.3*(o.k??1)}]}),
  hospital:o=>({base:[[0,'#efe3cf'],[1,'#e6d8c6']],lam:[{x:o.x??960,y:o.y??380,r:o.r??1100,c:'255,250,236',k:.8}]}),
  hospitalN:o=>({base:[[0,'#6a76ac'],[1,'#727db0']],lam:[{x:o.x??1500,y:o.y??420,r:o.r??760,c:'255,222,170',k:.5*(o.k??1)}]}) };
window.luz8=(nombre='brasa',o={})=>{ const q=(LUCES[nombre]??LUCES.brasa)(o), L=[...q.lam,...(o.lam??[])]; if(o.foco)L.push({x:o.foco[0],y:o.foco[1],r:o.foco[2]??420,c:o.fc??(nombre==='brasa'?'255,222,180':'206,222,250'),k:o.foco[3]??.4}); mapaLuz(o.base??q.base,L) };

// ── LOS HILOS DE LUZ Y DE NIEVE ──
window.haces8=(D,ag,k=1,o={})=>{ if(k<=.01)return; const col=o.c??'206,226,255',W=o.w??14; C.save(); C.globalCompositeOperation='screen'; ag.forEach(([x,y,yb=y+600],i)=>{ const da=o.da??0,X=x+da,T=k*(.9+.1*sn(.9,i*2)); for(const [w,a] of[[1,.34],[.45,.5]]){ const g=C.createLinearGradient(0,y,0,yb); g.addColorStop(0,`rgba(${col},${a*T})`); g.addColorStop(.55,`rgba(${col},${a*T*.5})`); g.addColorStop(1,`rgba(${col},${a*T*.16})`); C.fillStyle=g; C.beginPath(); C.moveTo(x-W*.2*w,y); C.lineTo(x+W*.2*w,y); C.lineTo(X+W*w,yb); C.lineTo(X-W*w,yb); C.closePath(); C.fill() }
    if(o.mancha!==0){ const g=C.createRadialGradient(0,0,0,0,0,1); g.addColorStop(0,`rgba(${col},${.5*T})`); g.addColorStop(1,`rgba(${col},0)`); C.save(); C.translate(X,yb); C.scale(W*2.6,W*.62); C.fillStyle=g; C.beginPath(); C.arc(0,0,1,0,7); C.fill(); C.restore() } }); C.restore();
  if(o.nieve!==0)ag.forEach(([x,y,yb=y+600],i)=>{ const r=azar(x+i*31+5),H=yb-y; for(let j=0;j<9;j++){ const v=.07+r()*.09,f=((tt*v+r())%1),q=r()*2-1,s=W/14; D.k(x+(o.da??0)*f+q*W*(.2+.8*f)+Math.sin(tt*1.3+j*2+i)*3*s,y+H*f,(1.1+r()*1.5)*s,(1+r()*1.3)*s,`rgba(240,246,255,${.85*Math.min(1,k*1.4)*Math.min(1,(1-f)*6)})`) } });
  if(o.soplo)ag.forEach(([x,y,yb=y+600],i)=>{ let d=''; for(let j=0;j<4;j++){ const f=((tt*.34+j*.25+i*.13)%1),Y=y+(yb-y)*f*.8,w=W*(.3+f); d+=`M${n1(x-w*.4+(j%2)*w*.6)} ${n1(Y)}q${n1(w*.3)} ${n1(W*.9)} 0 ${n1(W*1.8)}t0 ${n1(W*1.8)}` } D.brillo(d,'#e6f2ff',.5*k,1.8*W/14) }) };
window.cae8=(D,x,y,yb,o={})=>{ const n=o.n??14,w=o.w??40,s=o.s??1,k=o.k??1,r=azar(x*3+n),H=yb-y; if(k<=0)return; for(let i=0;i<n;i++){ const a=r(),b=r(),c=r(),v=.5+c*.5; let f; if(o.t0!=null){ const u=(tt-o.t0-a*.35)*v; if(u<0)continue; f=u*u*1.5; if(f>1)continue } else f=((tt*v*.55+a)%1)**1.5; D.k(x+(b-.5)*w*(1+f*.7),y+H*f,(1.6+c*4.4)*s,(1.4+c*3.4)*s,`rgba(238,244,252,${k})`) } };
window.montoncito8=(D,x,y,w=70)=>{ const h=w*.24; D.v(`M${n1(x-w*.52)} ${n1(y+h*.3)}Q${n1(x-w*.34)} ${n1(y-h*.5)} ${n1(x-w*.1)} ${n1(y-h*.8)}Q${n1(x+w*.06)} ${n1(y-h*1.25)} ${n1(x+w*.2)} ${n1(y-h*.6)}Q${n1(x+w*.42)} ${n1(y-h*.3)} ${n1(x+w*.52)} ${n1(y+h*.3)}Q${n1(x)} ${n1(y+h*.75)} ${n1(x-w*.52)} ${n1(y+h*.3)}z`,'#e6eef8',3.6,5,3); D.l(`M${n1(x-w*.22)} ${n1(y-h*.1)}l${n1(w*.08)} ${n1(h*.1)}M${n1(x+w*.12)} ${n1(y-h*.3)}l${n1(w*.07)} ${n1(h*.12)}`,1.8,'#9db0cc') };
window.ramita8=(D,x,y,L=50,a=90,k=1,o={})=>{ if(k<=.03)return; const s=azar(x*7+y*3+L),f=s()*6,g=a+sn(1.1,f)*2.2+sn(2.7,f*2)*1.1,l=L*(.35+.65*k); D.g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)})`,()=>{ const q=`M0 0Q${n1(l*.5)} ${n1(-l*.07)} ${n1(l)} ${n1(l*.05)}`; D.l(q,Math.min(6.4,2.6+L*.045)); D.l(q,Math.min(3.6,1.1+L*.026),'#7a5a40'); const n=Math.max(3,Math.round(l/7.5)),v=['#3f7a4a','#56935a','#33683f'],P=[[],[],[]]; for(let i=1;i<=n;i++){ const X=l*i/n,Y=-l*.07*2*(i/n)*(1-i/n)+l*.05*(i/n)**2,h=Math.min(20,L*.36)*(.5+.5*k)*(1-.45*i/n)*(.8+s()*.4); for(const m of[-1,1])P[(s()*3)|0].push(`M${n1(X)} ${n1(Y)}l${n1(h*.72)} ${n1(m*h*.78)}`) } P[1].push(`M${n1(l)} ${n1(l*.05)}l${n1(l*.16+3)} 1`); const T=P.flat().join(''); D.l(T,4.2); P.forEach((p,i)=>{ if(p.length)D.l(p.join(''),2.5,o.seco?'#7d6a48':v[i]) });
    if(o.nieve)for(const [u,v] of[[.22,1],[.46,1.25],[.7,.85]]){ const X=l*u,w=(4+L*.075)*v,Y=-l*.07*2*u*(1-u)+l*.05*u*u-2; D.v(`M${n1(X-w)} ${n1(Y+1)}Q${n1(X-w*.9)} ${n1(Y-w*.8)} ${n1(X-w*.1)} ${n1(Y-w*.75)}Q${n1(X+w*.9)} ${n1(Y-w*.9)} ${n1(X+w*1.1)} ${n1(Y+1)}Q${n1(X)} ${n1(Y+w*.4)} ${n1(X-w)} ${n1(Y+1)}z`,'#e6eef8',2.4,2,2) } }) };
window.motas8=(D,o={})=>{ const r=rnd(37),N=o.n??34,s=V[2]/1920; C.save(); C.globalAlpha=o.a??.5; for(let i=0;i<N;i++){ const vx=(r()-.5)*20*s,vy=(5+r()*13)*s,x=V[0]+(((r()*V[2]+tt*vx)%V[2])+V[2])%V[2],y=V[1]+(((r()*V[3]+tt*vy)%V[3])+V[3])%V[3]; D.k(x+Math.sin(tt*.8+i)*8*s,y,(1.3+r()*2)*s,(1.2+r()*1.8)*s,o.c??'#dce8f8') } C.restore() };
window.TALLER8={n1,azar,poli,lin,RC,mez,osc,cla,vz,esca,alfa,D8,Gs,fijo,mapaLuz,brilla,vetas,sua,NEG,TI,MED};
}
