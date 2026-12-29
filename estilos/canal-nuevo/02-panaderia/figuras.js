// REPARTO de la panadería. Se carga detrás de los scripts del motor. 300 unidades = 1,72 m; en la casa, escala 2.33. Pies en y 0.
// PERFIL   fig(D,'nombre',x,y,2.33,{…POSE.andar(f), m1,m2,p1,p2,obj1,obj2,mira:-1,cab,tor…}) como en el motor.  POSE.noche(f): andar sonámbulo, brazos colgando.
//   aMano('nombre',x,y,s,X,Y,mira=1) → [mx,my] para que m1/m2 toque el punto (X,Y) del mundo (cuenta la altura de cada uno).
// FRENTE   panF(D,x,y,s,o)  veraF(D,x,y,s,o)  vecF(D,'nombre',x,y,s,o)        ESPALDA   panE  veraE  vecE(D,'nombre',x,y,s,o)
//   br:[[ángulo,largo,dobla],[…]] izquierdo y derecho DE LA PANTALLA (90 cuelga, 0 derecha, 180 izquierda, negativo arriba; largo hasta la muñeca, 20–86; dobla = codo hacia fuera; null = sin brazo)
//   gira, lid, mx, my, susto, grita:0–1, sudor, busto:1 (sin piernas), paso:f (anda en el sitio), obj1/obj2 (en cada mano), palma1/palma2:1 mano abierta
// CARA (todos): lid 0–1 párpado, mx, my mirada, susto, grita:0–1, sudor, boca:'risa'|'seria'|'triste'|'o', ceja:n grados (+ enfado, − pena)
// panadero  ropa:'faena'|'capas'|'camisa'|'trineo' · delantal:0|1 (faena lo lleva; en capas y camisa se puede poner) · mordida:0–1 (se ve) + raya:0–1 (0 muñeca, .45 codo, 1 hombro y cuello)
//           remanga:1 (con capas o trineo, sube la manga del brazo de la raya) · rayaEn:2 (perfil: en el brazo de detrás, para mira:-1) · frio:0–1 · hollin:0–1 · descalzo:0|1 · harina:0–1 · sinGorra · guantes:0
//           noche:1 «el otro» (sin gorra, descalzo, ojos abiertos; brazos colgando si no se da m1/br)
// vera      sinAbrigo:1 · quieta:1 (brazos pegados, cabeza caída, escarcha) · manos:1 (se remanga y se le ven las manos; con obj1 sale sola) · bufanda:0|1 · sinGorro:1 · dedos:0–1 (0 sanos, 1 blancos de frío)
// LA FILA   helado:0–1 · gotea:0–1 · despierto:1 · quietos por defecto al estar helados · tinte:n (0 = su color; 1, 2, 3… cambian ropa, piel y pelo: los del autobús)
//   tomas (palma:1 la mano en el cristal: el cristal queda a +44 unidades de x, o sea x −200 con el cristal en −98) · elvira (caram:1, monedero:1|0|'abre') · cartero2 (bolsa:0) · farma · merce1 · merce2 · alcalde (sinSom:1)
//   v1 leñador · v2 señora con bolsa (bolsa:0) · v3 abuelo con bastón (baston:0) · v4 joven con auriculares · v5 carnicera
// soldado (sinCasco:1) · doctora (lapiz:0)
{ const HIELO='#93a7b8', NIEVE='#f2f7f8', NO=new Set(['#15101a','#1f1b1d','#ece1c8','#efe4c9','#f2f7f8','#dcedf3']);
const MZ=new Map(), mez=(a,b,k)=>{ k=Math.round(c01(k)*50)/50; if(!k)return a; const q=a+b+k; let r=MZ.get(q); if(!r){ r='#'+[1,3,5].map(i=>Math.round(li(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),k)).toString(16).padStart(2,'0')).join(''); MZ.set(q,r) } return r };
// cambia el tono de un color (para los del autobús)
const TT=new Map(), tono=(c,n)=>{ if(!n)return c; const q=c+n; let r=TT.get(q); if(r)return r; let [R,G,B]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255), M=Math.max(R,G,B),m=Math.min(R,G,B),l=(M+m)/2,d=M-m,s=d?d/(1-Math.abs(2*l-1)):0,h=!d?0:M===R?((G-B)/d+6)%6:M===G?(B-R)/d+2:(R-G)/d+4; h=(h+n*1.37)%6; s=c01(s*(n%2?.85:1.05)); l=c01(l+[0,.05,-.05,.08,-.03][n%5]); const C2=(1-Math.abs(2*l-1))*s,X2=C2*(1-Math.abs(h%2-1)),o=l-C2/2,[a,b,e]=[[C2,X2,0],[X2,C2,0],[0,C2,X2],[0,X2,C2],[X2,0,C2],[C2,0,X2]][Math.floor(h)%6]; r='#'+[a,b,e].map(v=>Math.round((v+o)*255).toString(16).padStart(2,'0')).join(''); TT.set(q,r); return r };
const PIELES=['#d9ab88','#b98460','#8a5a40','#e0b698','#c08c68'], PELOS=['#2a2226','#8b8375','#6b4228','#cfcac0','#b98a4a'];

// el mismo Pintor, con todo enfriado (k) y nieve en los bordes de arriba (fr)
const enfria=(D,k,fr,to=HIELO)=>{ if(k<=0&&fr<=.02)return D; const q=Object.create(D), m=c=>typeof c==='string'&&c.length===7&&!NO.has(c)?mez(c,to,k):c;
  for(const p of['esc','gros','rug','lav','trama','sec'])Object.defineProperty(q,p,{get:()=>D[p],set:v=>{D[p]=v}});
  q.f=(d,f)=>D.f(d,m(f)); q.l=(d,w,s)=>D.l(d,w,s&&m(s)); q.p=(d,f,w,s)=>D.p(d,f&&m(f),w,s&&m(s)); q.k=(x,y,a,b=a,f=D.T)=>D.k(x,y,a,b,m(f)); q.brillo=(d,f,a,w)=>D.brillo(d,m(f),a,w);
  q.v=(d,f,w=7,sx=13,sy=8,kk=1)=>{ if(fr<=.02||w<4)return D.v(d,m(f),w,sx,sy,kk); D.v(d,m(f),0,sx,sy,kk); const h=Math.max(2,Math.round((2.5+Math.min(9,Math.abs(sy)))*(.45+.55*fr)*(w>=6?1.15:.8))); C.save(); C.clip(P2(d)); const a0=C.globalAlpha; C.fillStyle=NIEVE; for(const [e,a] of[[h*2,.28],[h,.75]]){ const id=d+'^'+e; let s=TRAZOS.get(id); if(!s){s=new Path2D(TODO);s.addPath(P2(d),new DOMMatrix([1,0,0,1,1.5,e]));TRAZOS.set(id,s)} C.globalAlpha=a0*a*Math.min(1,fr*1.25); C.fill(s,'evenodd') } C.restore(); D.l(d,w) };
  return q };

// ── piezas ──
const n1=v=>v.toFixed(1), G2=Math.PI/180;
const crv=(a,b,c)=>{ const q=[b[0]*1.5-(a[0]+c[0])/4,b[1]*1.5-(a[1]+c[1])/4]; return u=>{ const k=1-u,dx=2*k*(q[0]-a[0])+2*u*(c[0]-q[0]),dy=2*k*(q[1]-a[1])+2*u*(c[1]-q[1]),h=Math.hypot(dx,dy)||1; return [k*k*a[0]+2*k*u*q[0]+u*u*c[0],k*k*a[1]+2*k*u*q[1]+u*u*c[1],-dy/h,dx/h] } };
const rad=r=>u=>{ const n=r.length-1,i=Math.min(n-1,Math.floor(u*n)); return li(r[i],r[i+1],u*n-i) };
// tubo entre u0 y u1 de la curva; el final puede ser redondo (1) o cortado (0)
const tubo=(P,r,u0=0,u1=1,fin=1,ini=1)=>{ const N=Math.max(4,Math.ceil(14*(u1-u0))),A=[],B=[]; for(let i=0;i<=N;i++){const u=li(u0,u1,i/N),[x,y,a,b]=P(u),q=r(u);A.push([x+a*q,y+b*q]);B.push([x-a*q,y-b*q])} const s=p=>n1(p[0])+' '+n1(p[1]),r1=n1(r(u1)),r0=n1(r(u0)); return `M${s(A[0])}`+A.slice(1).map(p=>'L'+s(p)).join('')+(fin?`A${r1} ${r1} 0 0 0 ${s(B[N])}`:`L${s(B[N])}`)+B.slice(0,N).reverse().map(p=>'L'+s(p)).join('')+(ini?`A${r0} ${r0} 0 0 0 ${s(A[0])}z`:'z') };
const cruz=(P,u,r)=>{ const [x,y,a,b]=P(u); return `M${n1(x+a*r)} ${n1(y+b*r)}L${n1(x-a*r)} ${n1(y-b*r)}` };
const largoL=(P,q,u0=0,u1=1)=>{ let d=''; for(let i=0;i<=8;i++){const [x,y,a,b]=P(li(u0,u1,i/8));d+=(i?'L':'M')+n1(x+a*q)+' '+n1(y+b*q)} return d };
// contorno de tela tensada alrededor de puntos [x,y,r]
const casco=L=>{ const p=[]; for(const [x,y,r=0] of L){ if(r<1)p.push([x,y]); else for(let i=0;i<22;i++)p.push([x+Math.cos(i*.2856)*r,y+Math.sin(i*.2856)*r]) } p.sort((a,b)=>a[0]-b[0]||a[1]-b[1]); const X=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]), m=q=>{const h=[];for(const v of q){while(h.length>1&&X(h.at(-2),h.at(-1),v)<=0)h.pop();h.push(v)}h.pop();return h}; return m(p).concat(m(p.slice().reverse())) };
const poli=p=>'M'+p.map(v=>n1(v[0])+' '+n1(v[1])).join('L')+'z';
const rejilla=(D,d,c,x0,x1,y0,y1,p=13,w=2.2)=>D.clip(d,()=>{ let s=''; for(let x=x0;x<=x1;x+=p)s+=`M${x} ${y0}V${y1}`; for(let y=y0;y<=y1;y+=p)s+=`M${x0} ${y}H${x1}`; D.l(s,w,c) });
const caram=(D,x,y,l,w=3.6)=>{ D.p(`M${x-w} ${y}Q${x-w*.4} ${y+l*.5} ${x} ${y+l}Q${x+w*.4} ${y+l*.5} ${x+w} ${y}z`,'#dcedf3',2.2) };
const gotita=(D,x,y,r=3)=>D.p(`M${n1(x)} ${n1(y-r*1.9)}q${r*1.5} ${r*2} 0 ${r*2.9}q${-r*1.5} ${-r*.9} 0 ${-r*2.9}z`,'#a9cfdd',2);

// ojo: como el del motor, con pupila, blanco y parpadeo a elegir · incl inclina el párpado
const oj=(D,x,y,r,o)=>{ const b=r*(o.ab??.88), c=!o.fijo&&((tt+(o.fase??0))%3.4)<.12?1:o.lid??.38, k=o.pu??1; D.k(x,y,r,b,'#efe4c9'); D.k(x+(o.mx??0)*r*.5,y+b*.12+(o.my??0)*r*.35,r*.34*k,r*.38*k); const y1=y-b+2*b*c, i=Math.tan((o.incl??0)*G2)*r; D.clip(el(x,y,r+.4,b+.4),()=>D.f(`M${x-r-2} ${y-b-6}h${2*r+4}V${n1(y1+i)}L${x-r-2} ${n1(y1-i)}z`,o.piel)); D.l(el(x,y,r,b),2.2); if(c>.02)D.l(`M${x-r-1.2} ${n1(y1-i)}L${x+r+1.2} ${n1(y1+i)}`,3.8); if(o.bolsa!==0){ D.l(`M${x-r*.9} ${y+b+3.5}q${r*.9} 4.5 ${r*1.8} 0`,1.9); if(o.bolsa>1)D.l(`M${x-r*.6} ${y+b+8}q${r*.6} 3 ${r*1.2} 0`,1.5) } };
// mano cerrada: x a lo largo del antebrazo; lado −1 pone el pulgar al otro lado
const mano=(D,x,y,an,r,P,lado=1,g)=>D.g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(an)}) scale(1 ${lado})`,()=>{ const p=g??P; D.v(`M${-r*.4} ${-r*.72}Q${r*.95} ${-r*1.02} ${r*1.3} ${-r*.16}Q${r*1.18} ${r*.94} ${-r*.4} ${r*.72}z`,p,5,3*lado,4); D.l(`M${r*.66} ${-r*.12}h${r*.54}M${r*.6} ${r*.3}h${r*.5}`,2.2); D.v(`M${-r*.05} ${-r*.66}Q${r*.42} ${-r*1.22} ${r*.92} ${-r*.86}Q${r*1.02} ${-r*.5} ${r*.42} ${-r*.42}z`,p,4,2,2) });
// palma abierta, de frente (dedos hacia arriba)
const palmaAb=(D,x,y,r,P,lado=1,an=0)=>D.g(`translate(${n1(x)} ${n1(y)}) rotate(${an}) scale(${lado} 1)`,()=>{ D.v(`M${-r*.62} ${r*.95}Q${-r*.95} ${r*.2} ${-r*.8} ${-r*.35}L${-r*.98} ${-r*1.15}Q${-r*.8} ${-r*1.45} ${-r*.58} ${-r*1.15}L${-r*.42} ${-r*.62}L${-r*.4} ${-r*1.5}Q${-r*.18} ${-r*1.78} ${r*.02} ${-r*1.5}L${r*.04} ${-r*.66}L${r*.16} ${-r*1.42}Q${r*.4} ${-r*1.66} ${r*.54} ${-r*1.36}L${r*.46} ${-r*.52}L${r*.72} ${-r*1.0}Q${r*.98} ${-r*1.1} ${r*1.0} ${-r*.82}L${r*.82} ${-r*.1}L${r*1.3} ${-r*.3}Q${r*1.6} ${-r*.2} ${r*1.36} ${r*.08}L${r*.78} ${r*.62}L${r*.55} ${r*.95}z`,P,5,3*lado,4); D.l(`M${-r*.45} ${-r*.1}Q0 ${r*.12} ${r*.5} ${-r*.16}M${r*.3} ${r*.62}Q${r*.1} ${r*.2} ${r*.55} ${r*.02}`,2) });
// palma apoyada en un cristal que está a la derecha, vista de canto (el cristal, en x)
const palmaCanto=(D,x,y,P)=>D.g(`translate(${n1(x)} ${n1(y)})`,()=>{ D.v('M-13 16Q-19 -2 -12 -12L-10 -34Q-9 -43 -4 -43Q0 -43 0 -36V14Q-4 20 -13 16z',P,5,3,4); D.l('M-6 -38V-14M-10 -12h8',2); D.v('M-12 2Q-22 -8 -18 -16Q-12 -18 -7 -4z',P,4,2,2) });

// ── brazos ── B:{l,r,rm,manga,q,mr,guante,puno,cuelga,sinMano,palma}
const LARGO=B=>B.l[0]+B.l[1];
function brzCurva(D,h,c,e,B,o,cual,obj,lado=1){ const P0=o._P, an=Math.atan2(e[1]-c[1],e[0]-c[0])/G2, ca=Math.cos(an*G2),sa=Math.sin(an*G2), w=[e[0]-ca*8,e[1]-sa*8], P=crv(h,c,w), g=B.guante, r=rad(B.r), rm=rad(B.rm??B.r.map(v=>v+2.5)), q=B.manga?B.q??1:0, piel=B.piel??P0;
  if(o.objAtras&&cual===1)D.g(`translate(${e[0]} ${e[1]}) rotate(${an})`,()=>o.objAtras(o._D)); const M=()=>{ if(B.sinMano)return; if(B.palma==='canto')palmaCanto(D,B.px,e[1],g??piel); else if(B.palma)palmaAb(D,e[0]+ca*4,e[1]+sa*4-4,B.mr,g??piel,lado,B.palmaA??0); else mano(D,e[0]-ca*4,e[1]-sa*4,an,B.mr,piel,lado,g) };
  const punos=()=>{ if(B.puno==='papel'){ const L=[],R0=rm(1)-1.5; for(let i=0;i<=6;i++)L.push([li(-R0,R0,i/6),i%2?12:6]); D.g(`translate(${n1(w[0])} ${n1(w[1])}) rotate(${n1(an)})`,()=>{ D.v(`M-8 ${n1(-R0)}`+L.map(v=>`L${v[1]} ${n1(v[0])}`).join('')+`L-8 ${n1(R0)}z`,'#e4dcc6',4,2,2); D.l(`M2 ${n1(-R0+5)}v7M4 -2v8M2 9v4`,1.5,'#6d675c') }) } };
  const flap=B.cuelga?()=>{ const F=crv([e[0]-ca*4,e[1]-sa*4],[e[0]+ca*7,e[1]+sa*4+11],[e[0]+ca*7+1,e[1]+sa*5+29]); D.v(tubo(F,rad([18.5,18,17]),0,1,0),B.manga,5.5,4,4); D.l(cruz(F,.86,17),2) }:null;
  if(flap)flap(); else { if(B.palma!=='canto')M(); }
  if(q<.98){ const d=tubo(P,r,0,1,q>0||1); D.v(d,piel,6,3,6); if(!B.sinMano&&!B.palma&&!g){ const k=r(1)-3.4,s=(a,b)=>n1(w[0]+ca*a-sa*b)+' '+n1(w[1]+sa*a+ca*b); D.f(`M${s(-3,-k)}L${s(r(1)+3,-k*.84)}L${s(r(1)+3,k*.84)}L${s(-3,k)}z`,piel) }
    if(B.vello)for(let i=0;i<9;i++){const u=.55+(i*.618%1)*.36,[x,y,a,b]=P(u),z=(((i*.37)%1)-.5)*17;D.l(`M${n1(x+a*z)} ${n1(y+b*z)}l${n1(ca*4)} ${n1(sa*4)}`,1.3,'#6b5148')}
    if(B.harina>0)D.clip(d,()=>{ for(const [u,z,a,b] of[[.93,5,12,7],[.72,-7,9,6],[.84,-3,6,9]]){const [x,y,p1,p2]=P(u);D.brillo(el(x+p1*z,y+p2*z,a,b),'#f6f1e6',.62*B.harina)} }) }
  if(B.raya)rayaBrazo(D,P,r,B.raya,B.rk??1,q);
  if(B.palma==='canto')M();
  if(q){ punos(); const d=tubo(P,rm,0,q,q>=.98&&!B.puno); D.v(d,B.manga,6,3,6); if(B.tela)B.tela(D,P,rm,d,q);
    if(q>.98){ if(B.puno==='piel')D.v(tubo(P,u=>rm(u)+3.5,.84,1,1,1),B.cPuno??'#d9c7a0',5,3,4); else if(!B.cuelga){ D.l(cruz(P,.9,rm(.9)-1),3.2); if(B.galon)D.l(cruz(P,.84,rm(.84)-1.5),3.2,B.galon) } D.l(`M${n1(li(c[0],h[0],.12))} ${n1(li(c[1],h[1],.12))}l${n1(ca*9+sa*7)} ${n1(sa*9-ca*7)}`,2) }
    else if(B.vuelta!==0){ const v=tubo(P,u=>rm(u)+2.4,Math.max(.02,q-.13),q,0,0); D.v(v,B.cVuelta??B.manga,4.6,2,3) } }
  if(obj){ D.g(`translate(${n1(e[0])} ${n1(e[1])}) rotate(${o.objGira?0:n1(an)})`,()=>obj(o._D)); if(!B.palma&&!B.sinMano)mano(D,e[0]-ca*4,e[1]-sa*4,an,B.mr,piel,lado,g) }
  return {e,an,w,P} }
const brz=(D,h,m,s,B,o,cual,obj)=>{ const T=LARGO(B),lj=Math.hypot(m[0]-h[0],m[1]-h[1]); if(lj>T*.9){const q=Math.min(20,lj-T*.9)/lj;h=[h[0]+(m[0]-h[0])*q,h[1]+(m[1]-h[1])*q]} const [c,e]=dosHuesos(h,m,B.l[0],B.l[1],s); return brzCurva(D,h,c,e,B,o,cual,obj) };
// la raya oscura: sube de la muñeca (u=1) hacia el hombro (u=0). tapa: hasta dónde llega la manga
function rayaBrazo(D,P,r,raya,k,tapa=0){ const u1=.95,u0=Math.max(tapa,u1*(1-raya)); if(u1-u0>.015||tapa<.9){ const N=16; let d='',h=''; for(let i=0;i<=N;i++){const u=li(u1,u0,i/N),[x,y,a,b]=P(u),z=Math.sin(i*1.9)*2.6+Math.sin(i*.8)*2;d+=(i?'L':'M')+n1(x+a*z)+' '+n1(y+b*z)} D.brillo(d,'#5a4a6a',.42*k,11); D.brillo(d,'#2a1f33',.92*k,4.6);
    for(let i=2;i<N-1;i+=3){ const u=li(u1,u0,i/N),[x,y,a,b]=P(u),z=Math.sin(i*1.9)*2.6+Math.sin(i*.8)*2,s=i%2?1:-1,[x2,y2,a2,b2]=P(Math.max(0,u-.05)); h+=`M${n1(x+a*z)} ${n1(y+b*z)}L${n1(x2+a2*(z+s*6))} ${n1(y2+b2*(z+s*6))}` } if(raya>.08)D.brillo(h,'#2a1f33',.8*k,2.4) }
  if(tapa<.9){ const [x,y,a,b]=P(.95),g=Math.atan2(b,a)/G2; D.g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)})`,()=>{ for(const s of[-1,1])D.brillo(`M-8 ${s*3}Q0 ${s*9} 8 ${s*3}`,'#2a1f33',.9*k,2.8) }) } }

// ── pies y piernas ──
const pieP=(D,x,y,a,z,P)=>D.g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)})`,()=>{ if(z==='pie'){ D.v('M-15 1Q-20 -22 -2 -23Q11 -21 17 -12Q31 -10 37 -5Q40 2 33 2H-11z',P,5,4,4); D.l('M27 -8q3 3 1 8M33 -6q2 3 1 6',2) } else if(z?.bota){ D.v('M-19 2L-18 -34H15L17 -17Q37 -16 38 2z',z.bota,5,5,5); D.l('M-19 -4H37',2.6); D.l('M4 -28l11 2M5 -21l11 2',2.2,z.cordon??'#d9c7a0') } else if(z==='calcetin')zapato(D,0,0,0,z); else { const c=z?.c??z??'#2e2529'; D.v('M-17 2q-4 -22 14 -22q12 0 18 9q20 0 22 13z',c,5,4,4); if(z?.suela)D.l('M-17 -1H36',3,z.suela) } });
const pieF=(D,x,y,z,P,q,E)=>{ if(z==='pie'){ D.v(`M${x-15} ${y+1}Q${x-14} ${y-22} ${x} ${y-23}Q${x+14} ${y-22} ${x+16} ${y+1}Q${x} ${y+5} ${x-15} ${y+1}z`,P,5,4,3); if(!E)D.l(`M${x-7} ${y+2}v-7M${x-1} ${y+3}v-7M${x+5} ${y+3}v-7M${x+11} ${y+2}v-6`,1.9) } else if(z?.bota){ D.v(`M${x-19} ${y+2}L${x-17} ${y-34}H${x+17}L${x+19} ${y+2}z`,z.bota,5,4,4); D.l(`M${x-19} ${y-4}h38`,2.4); if(!E)D.l(`M${x-7} ${y-28}l14 5M${x-7} ${y-20}l14 5`,2.2,z.cordon??'#d9c7a0') } else { D.v(`M${x-17} ${y+2}q-3 -20 17 -20t17 20z`,z?.c??z??'#2e2529',5,4,4); if(z?.suela)D.l(`M${x-17} ${y-1}h34`,3,z.suela) } };
const pierna=(D,c,p,s,W,z,P)=>{ const [r,e]=dosHuesos(c,[p[0],p[1]-14],W.lp?.[0]??40,W.lp?.[1]??39,s),Q=crv(c,r,e),R0=rad(W.rp??[25,21,17]),d=tubo(Q,R0); D.v(d,W.pant,6,4,7); if(W.cuadros)D.clip(d,()=>{ for(const q of[-15,-5,5,15])D.l(largoL(Q,q),2.2,W.cuadros); for(let u=.06;u<1;u+=.13)D.l(cruz(Q,u,26),2.2,W.cuadros) }),D.l(d,6); if(W.raya)D.l(largoL(Q,0,.05,.97),3,W.raya); if(W.media)D.v(tubo(Q,u=>R0(u)+.5,.62,1),W.media,5,3,4); pieP(D,e[0]-Math.sin((p[2]??0)*G2)*10,e[1]+14,p[2]??0,z,P); return {c,r,e} };

// ── cómo está cada uno: helado, goteando, despierto… ──
const estado=(o,Q)=>{ const des=o.despierto?1:0, hel=des?0:c01(o.helado??(o.quieta?.5:0)), got=c01(o.gotea??0), n=Q.pan&&o.noche?1:0, fz=Q.pan?c01(o.frio??0):0; let S;
  if(n)S={ks:.56,ts:'#7f94aa',kc:.3,tc:'#6d84a6',fr:0}; else if(Q.pan)S={ks:fz*.74,ts:'#8d9cab',kc:fz*.14,tc:HIELO,fr:fz>.5?(fz-.5)*.9:0}; else if(o.quieta)S={ks:.3,ts:'#aab6c0',kc:.16,tc:HIELO,fr:.75*(1-got*.8)}; else S={ks:des?.62:hel*.82*(1-got*.12),ts:des?'#94a3a4':'#94a4b2',kc:des?.24:hel*.5*(1-got*.35),tc:HIELO,fr:hel*(1-got*.85)};
  return {...S,des,hel,got,n,fz,quieto:hel>.4} };
const cara=(o,S,Q,P)=>({...o,_P:P,piel:P,fase:Q.fase??.7,...(S.n?{fijo:1,lid:o.lid??0,ab:1.06,pu:.62,mx:o.mx??.25,my:o.my??-.3,bolsa:2}:S.des?{fijo:0,lid:o.lid??.14,pu:.66,mx:o.mx??.45,my:o.my??-.35,ab:1}:S.quieto?{fijo:1,lid:o.lid??(o.quieta?.66:.64),mx:o.mx??0,my:o.my??.3}:{lid:o.susto?Math.min(o.lid??.05,.12):o.lid}) });
const pielDe=(o,S,Q)=>{ let P=Q.piel; if(o.tinte)P=PIELES[(Q.np??0+o.tinte)%5]; if(Q.pan&&o.hollin)P=mez(P,'#2a2326',.7*(+o.hollin)); return mez(P,S.ts,S.ks) };

// ── DE PERFIL ──
function pintaP(D0,quien,o={}){ const Q=PERFIL[quien],S=estado(o,Q),e0=[D0.esc,D0.gros],D=enfria(D0,S.kc,S.fr,S.tc),P=pielDe(o,S,Q),W=Q.viste(o,S,P); o=cara(o,S,Q,P); o._D=D0; o._S=S; o._W=W;
  const va=S.des?Math.sin(tt*1.15+(Q.fase??0)):0, mt=Math.abs(o.tor??0)<40, cad=o.cad??(W.cad??[0,-98]), tor=(o.tor??0)+(mt?(Q.tor??0)+(o.quieta?4:0)+va*2:0), r=tor*G2, gir=p=>[cad[0]+p[0]*Math.cos(r)-p[1]*Math.sin(r),cad[1]+p[0]*Math.sin(r)+p[1]*Math.cos(r)];
  const h=gir(Q.hombro),h2=gir([Q.hombro[0]+18,Q.hombro[1]+4]),cs=o.codo??1,ks=o.rod??-1,B1=W.b1??W.b,B2=W.b2??W.b,T=LARGO(B1); const cu=S.n?[2,T*.98]:Q.m1?null:[13,T*.9], d1=Q.m1&&!S.n?Q.m1(h,o):[h[0]+cu?.[0],h[1]+cu?.[1]], d2=Q.m2&&!S.n?Q.m2(h2,o):[h2[0]+(S.n?4:12),h2[1]+T*(S.n?.98:.86)];
  const vm=va*4, m1=o.m1===null?null:o.m1??[d1[0]+vm,d1[1]-Math.abs(vm)], m2=o.m2===null?null:o.m2??[d2[0]-vm,d2[1]-Math.abs(vm)], ph=o.m1===undefined;
  D0.g(o.mira===-1?'scale(-1 1)':'',()=>{ if(S.got&&!o.busto){ D0.brillo(el(6+(cad[0]),3,64*S.got+8,7*S.got+2),'#9cc3d6',.6); D0.brillo(el(-6+cad[0],2,22*S.got,2.4),'#ffffff',.5) }
    const c1=gir([Q.caderaDx-6,12]),c2=gir([Q.caderaDx+8,10]); let A1,A2,L1,L2,hull=null;
    if(Q.tras)D.g(`translate(${cad[0]} ${cad[1]}) rotate(${tor})`,()=>Q.tras(D,o,W));
    if(m2)A2=brz(D,h2,m2,o.codo2??cs,B2,o,2,o.obj2);
    if(!o.busto){ const z=W.zap,z1=o.zap??z,z2=o.zap2??z1; L2=pierna(D,c2,o.p2??(W.p2??[26,0,0]),o.rod2??ks,W,z2,P); L1=pierna(D,c1,o.p1??(W.p1??[-6,0,0]),ks,W,z1,P); if(!W.falda||W.falda.cad)D.g(`translate(${cad[0]} ${cad[1]}) rotate(${tor})`,()=>{ D.v(Q.cadera,W.pant,6,-8,6); if(W.cuadros){rejilla(D,Q.cadera,W.cuadros,-60,70,-10,46,11);D.l(Q.cadera,6)} });
      const F=W.falda; if(F){ const H=[]; const hc=gir([F.x??4,F.y??4]); H.push([hc[0],hc[1],F.r]); for(const L of[L1,L2]){ const S2=F.h>1?[L.r,L.e]:[L.c,L.r],k=F.h>1?F.h-1:F.h,p=[li(S2[0][0],S2[1][0],k),li(S2[0][1],S2[1][1],k)],dx=S2[1][0]-S2[0][0],dy=S2[1][1]-S2[0][1],n=Math.hypot(dx,dy)||1,w=F.b,ad=F.ad??0,ex=F.ex??0; if(F.h>1)H.push([L.r[0],L.r[1],w-3]); p[0]+=dx/n*ex;p[1]+=dy/n*ex; H.push([p[0]-dy/n*(w+ad),p[1]+dx/n*(w+ad)*1]); H.push([p[0]+dy/n*(w+ad*0),p[1]-dx/n*(w+ad*0)]); if(F.h>1.7)p[1]=Math.min(p[1],-2) }
        hull=casco(H.map(([x,y,q])=>[x,Math.min(y,-(q??0)-1),q])); const d=poli(hull); D.v(d,F.c,6.4,F.sx??-10,6); if(F.det)D.clip(d,()=>F.det(D,{hull,cad,gir,L1,L2,hc})); if(F.det)D.l(d,6.4) } }
    D.g(`translate(${cad[0]} ${cad[1]}) rotate(${tor})`,()=>Q.torso(D,o,W,P));
    const n=gir(Q.cuello),ca=(o.cab??tor*.35)+(mt?(Q.cabA??0):0)+(o.quieta&&o.cab==null?15:0)+(S.des?Math.sin(tt*.8+(Q.fase??0))*3-4:0);
    D.g(`translate(${n1(n[0])} ${n1(n[1])}) rotate(${n1(tor*.6)})`,()=>Q.cuelloF(D,o,W,P));
    D.g(`translate(${n1(n[0])} ${n1(n[1])}) rotate(${n1(ca)})`,()=>{ Q.cab(D,o,W,P); if(S.got)for(const [x,y,i] of[[Q.nz?.[0]??48,Q.nz?.[1]??-20,0]]){const u=(tt*.6+i*.4+(Q.fase??0))%1;if(u<.45)gotita(D0,x-3,y+5+u*7,1.2+u*4)} if(S.hel>.4&&S.got<.5)estrellas(D0,[[-18,-66],[20,-60]],Q.fase) });
    if(Q.frente1)D.g(`translate(${cad[0]} ${cad[1]}) rotate(${tor})`,()=>Q.frente1(D,o,W,P));
    if(o.medio)o.medio(D0); if(o.antes1)o.antes1(D0);
    if(Q.antesB)Q.antesB(D,o,W,P,{gir,m1,m2,ph});
    if(m1){ const B=ph&&W.bh?W.bh:B1; A1=brz(D,h,m1,cs,B,o,1,o.obj1??W.obj1) } if(Q.trasB)Q.trasB(D,o,W,P,{A1,A2,gir,ph});
    // carámbanos en el bajo y en los puños; gotas que caen
    if(S.fr>.3){ if(hull)for(const [i,q] of[.18,.42,.66,.86].entries()){ const xs=hull.map(p=>p[0]),a=Math.min(...xs),b=Math.max(...xs),x=li(a,b,q); let y=-999; for(let j=0;j<hull.length;j++){const p=hull[j],t=hull[(j+1)%hull.length];if((p[0]-x)*(t[0]-x)<=0&&p[0]!==t[0])y=Math.max(y,li(p[1],t[1],(x-p[0])/(t[0]-p[0])))} const l=Math.min((8+((i*7)%5)*2.4)*S.fr,-y-1); if(l>4)caram(D0,x,y+1,l,3.2) } if(A1&&!B1.cuelga){ caram(D0,A1.w[0]-5,A1.w[1]+B1.r[2]*.55,9*S.fr,2.8); caram(D0,A1.w[0]+3,A1.w[1]+B1.r[2]*.6,6*S.fr,2.4) } }
    if(S.got){ const L=[]; if(A1)L.push([A1.e[0]+Math.cos(A1.an*G2)*12,A1.e[1]+Math.sin(A1.an*G2)*12+6]); L.push([n[0]+(Q.nz?.[0]??48)-3,n[1]-14]); if(hull)L.push([hull.reduce((a,b)=>b[0]>a[0]?b:a)[0]-10,-34]); else L.push([cad[0]+30,cad[1]+24]); L.forEach(([x,y],i)=>{ for(const j of[0,.5]){ const u=(tt*(.55+.1*i)+i*.31+j+(Q.fase??0))%1; if(j>S.got*.9)continue; if(y<-6)gotita(D0,x,li(y,-3,u*u),2.9); if(u>.93)D0.brillo(el(x,0,9,2.6),'#dcedf3',.8,1.6) } }) }
  }); [D0.esc,D0.gros]=e0 }
const estrellas=(D,L,f=0)=>L.forEach(([x,y],i)=>{ const k=Math.max(0,Math.sin(tt*1.7+f*2+i*2.4)); if(k<.15)return; const r=6.5*k; D.f(`M${x} ${n1(y-r)}Q${x} ${y} ${n1(x+r)} ${y}Q${x} ${y} ${x} ${n1(y+r)}Q${x} ${y} ${n1(x-r)} ${y}Q${x} ${y} ${x} ${n1(y-r)}z`,NIEVE) });
const perfilMotor=perfil; perfil=(D,q,o={})=>PERFIL[q].viste?pintaP(D,q,o):perfilMotor(D,q,o);

// ── DE FRENTE Y DE ESPALDAS (E=1) ──
function pintaF(D0,quien,o={},E=0){ const Q=PERFIL[quien],F=Q.fr,S=estado(o,Q),D=enfria(D0,S.kc,S.fr,S.tc),P=pielDe(o,S,Q),W=Q.viste(o,S,P); o=cara(o,S,Q,P); if(S.n){o.mx=o.mx&&o.mx!==.25?o.mx:0} if(S.des)o.mx=0; o._D=D0;o._S=S;o._W=W; const va=S.des?Math.sin(tt*1.15+(Q.fase??0)):0;
  if(S.got&&!o.busto){ D0.brillo(el(0,3,74*S.got+8,8*S.got+2),'#9cc3d6',.6); D0.brillo(el(-14,2,24*S.got,2.4),'#ffffff',.5) }
  if(!o.busto){ const lz=q=>o.paso==null?0:Math.max(0,q*Math.sin(o.paso))*20; for(const q of[-1,1]){ const s=lz(q),c=[q*F.cad,-96],e=[q*(F.pie??F.cad),-14-s],k=[q*(F.cad+2+s*.3),-54-s*.6],p=crv(c,k,e),R0=rad(F.rp??[29,25,20]),d=tubo(p,R0,0,1,0); if(!F.sinPiernas){ D.v(d,W.pant,6,6,5); if(W.cuadros){rejilla(D,d,W.cuadros,-86,86,-126,0,12);D.l(d,6)} if(W.raya)D.l(largoL(p,q*-17,.1,.96),3,W.raya); if(W.media)D.v(tubo(p,u=>R0(u)+.5,.6,1,0),W.media,5,3,4) } pieF(D,q*(F.pie??F.cad),-s,(q<0?o.zap2:0)??o.zap??W.zap,P,q,E) } }
  D.g(`rotate(${n1(va*1.6)})`,()=>{ F.cuerpo(D,o,W,P,E); const cy=Q.cuello[1]-98, b=o.br??(S.n?[[93,LARGO(W.b)-10,3],[87,LARGO(W.b)-10,3]]:o.quieta?[[92,68,2],[88,68,2]]:F.br?.(o,E)??[[98,LARGO(W.b)-14,7],[82,LARGO(W.b)-14,7]]), giro=(o.gira??0)+(o.quieta?5:0)+(S.des?Math.sin(tt*.8+(Q.fase??0))*3:0);
    const cab=()=>D.g(`translate(0 ${cy}) rotate(${n1(giro)})`,()=>{ D.g(o.quieta&&!E?'translate(0 7)':'',()=>F.cab(D,o,W,P,E)); if(!E){ if(S.got){const u=(tt*.6+(Q.fase??0))%1;if(u<.45)gotita(D0,0,(F.nz??-16)+3+u*7,1.2+u*4)} } if(S.hel>.4&&S.got<.5)estrellas(D0,[[-24,-64],[24,-56]],Q.fase) }); const cue=()=>D.g(`translate(0 ${cy})`,()=>F.cuello?.(D,o,W,P,E)), brs=[];
    if(E){cue();cab();F.nuca?.(D,o,W,P,E,cy)} else {cue();cab()}
    if(!o.sinBr)b.forEach((q,i)=>{ if(!q)return; const s=i?1:-1,h=[s*F.hom[0],F.hom[1]],la=Math.min(q[1]+(i?-va:va)*2,LARGO(W.b)+2)+8,a=(q[0]+va*2*s)*G2,e=[h[0]+Math.cos(a)*la,h[1]+Math.sin(a)*la],z=q[2]??Math.sqrt(Math.max(0,44*44-la*la/4))*.55; // codo hacia fuera del cuerpo
      const px=-Math.sin(a),py=Math.cos(a),sg=Math.sign(px*s+py*.4)||1,c=[(h[0]+e[0])/2+px*sg*z,(h[1]+e[1])/2+py*sg*z], der=E?i===1:i===0, B0=der?W.b1??W.b:W.b2??(W.b1?{...W.b,raya:0}:W.b), B={...B0,palma:o['palma'+(i+1)]??(F.palma?.(o,E,i)?1:0)}; brs.push(brzCurva(D,h,c,e,B,o,i+1,o['obj'+(i+1)],s)) });
    F.encima?.(D,o,W,P,E,brs);
    if(S.fr>.3&&!W.b.cuelga)for(const A of brs)if(Math.sin(A.an*G2)>.3){caram(D0,A.w[0]-6,A.w[1]+4,9*S.fr,2.8);caram(D0,A.w[0]+4,A.w[1]+5,6*S.fr,2.4)}
    if(S.fr>.3&&F.bajo)for(const [i,x] of F.bajo[0].entries())caram(D0,x,F.bajo[1]+F.bajo[2]*(1-(x/F.bajo[3])**2),(8+((i*7)%5)*2.6)*S.fr,3.2);
    if(S.got){ const L=brs.map(A=>[A.e[0],A.e[1]+14]); L.push([0,cy-10]); L.forEach(([x,y],i)=>{ for(const j of[0,.5]){ const u=(tt*(.55+.1*i)+i*.31+j)%1; if(j>S.got*.9||o.busto)continue; if(y<-6)gotita(D0,x,li(y,-3,u*u),2.9); if(u>.93)D0.brillo(el(x,1,9,2.6),'#dcedf3',.8,1.6) } }) } }) }
const pone=(q,E)=>(D,x,y,s,o={},e=.74)=>{ const a=[D.esc,D.gros]; D.esc=e; D.gros=.5; D.g(`translate(${x} ${y}) scale(${(o.mira??1)*s*PERFIL[q].esc} ${s*PERFIL[q].esc})`,()=>pintaF(D,q,o,E)); [D.esc,D.gros]=a };
window.panF=pone('panadero',0); window.panE=pone('panadero',1); window.veraF=pone('vera',0); window.veraE=pone('vera',1);
{ const antes=vecF; vecF=(D,q,...a)=>typeof q==='number'?antes(D,q,...a):pone(q,0)(D,...a) } window.vecE=(D,q,...a)=>pone(q,1)(D,...a);
window.aMano=(q,x,y,s,X,Y,mira=1)=>{ const k=s*(PERFIL[q].esc??1); return [(X-x)/k*mira,(Y-y)/k] };
POSE.noche=f=>{ const s=Math.sin(f),c=Math.cos(f); return {cad:[0,-97+Math.abs(c)],tor:1,cab:-3,p1:[-6+s*24,-Math.max(0,c)*7,-s*5],p2:[8-s*24,-Math.max(0,-c)*7,s*5],m1:[-2+Math.sin(f-.6)*5,-122],m2:[18-Math.sin(f-.6)*5,-122]} };

// ── cabezas: partes que se repiten ──
const bocaP=(D,o,x,y,a)=>{ if(o.grita){const g=o.grita;D.k(x+a*.4,y+g*4,a*.42+g*2,3+g*8,'#3a1418');D.k(x+a*.4-1,y+3+g*7,a*.3,1+g*3,'#a34a44')} else D.l(o.boca==='o'?el(x+a*.55,y,4,3.6):o.boca==='risa'?`M${x} ${y-3}Q${x+a*.6} ${y+7} ${x+a} ${y-5}`:o.boca==='triste'?`M${x} ${y+3}Q${x+a*.5} ${y-5} ${x+a} ${y+2}`:o.boca==='seria'?`M${x} ${y}L${x+a} ${y-1}`:`M${x} ${y-1}Q${x+a*.5} ${y+3} ${x+a} ${y-3}`,4) };
const bocaF=(D,o,y,a)=>{ if(o.grita){const g=o.grita;D.k(0,y+g*4,a*.55+g*2,3+g*8,'#3a1418');D.k(0,y+3+g*7,a*.36,1+g*3,'#a34a44')} else D.l(o.boca==='o'?el(0,y,4.4,3.8):o.boca==='risa'?`M${-a} ${y-4}Q0 ${y+9} ${a} ${y-4}`:o.boca==='triste'?`M${-a*.8} ${y+3}Q0 ${y-5} ${a*.8} ${y+3}`:o.boca==='seria'?`M${-a*.8} ${y}H${a*.8}`:`M${-a*.85} ${y+1}Q0 ${y+2} ${a*.9} ${y-3}`,4) };
const sudorP=(D,o,L)=>{ if(o.sudor)for(const [x,y] of L)D.v(`M${x} ${y-6}q6 8 0 11q-7 -2 0 -11z`,'#a9c4c4',2.4,1,1) };
// H de perfil: cara, or, ojo, ceja, nariz, boca, ganchos · H de frente igual
const cabP=(D,o,P,H)=>{ H.detras?.(); D.v(H.cara,P,6.2,-6,3); H.piel?.(); H.pelo?.(); if(H.or){const [x,y,a,b]=H.or;D.v(el(x,y,a,b),P,4.5,2,2);D.l(`M${x-a*.3} ${y-b*.45}q${a*.75} ${b*.2} ${a*.4} ${b*.9}`,2)} oj(D,...H.ojo,{...o,...H.oo}); const s=o.susto?-7:0,[cx]=H.ojo; D.g(`translate(0 ${s}) rotate(${(o.ceja??0)-(o.susto?6:0)} ${cx} ${H.ojo[1]-14})`,()=>H.cejaF?H.cejaF():D.l(H.ceja[0],H.ceja[1],H.ceja[2])); H.media?.(); bocaP(D,o,...H.boca); D.v(H.nariz[0],H.nariz[1],4.5,-4,3); if(H.aleta)D.l(H.aleta,2); H.gafas?.(); H.bigote?.(); H.gorro?.(); sudorP(D,o,[[0,-58],[30,-58],[-20,-14]]) };
const cabF=(D,o,P,H,E)=>{ H.detras?.(); const [ox,oy,a,b]=H.or; for(const q of[-1,1])D.v(el(q*ox,oy,a,b),P,4.5,2,2); if(!E)for(const q of[-1,1])D.l(`M${q*(ox+a*.35)} ${oy-b*.4}q${-q*a*.8} ${b*.2} ${-q*a*.4} ${b*.9}`,1.8); D.v(H.cara,P,6.2,8,3); if(!E){ H.piel?.(); H.pelo?.(); const [x,y,r]=H.ojo,s=o.susto?-7:0; for(const q of[-1,1]){ oj(D,q*x,y,r,{...o,...H.oo,incl:(H.oo?.incl??0)*-q}); D.g(`translate(0 ${s}) rotate(${-q*((o.ceja??0)-(o.susto?6:0))} ${q*x} ${y-14})`,()=>D.g(`scale(${q} 1)`,()=>H.cejaF?H.cejaF():D.l(H.ceja[0],H.ceja[1],H.ceja[2]))) } H.media?.(); bocaF(D,o,...H.boca); D.v(H.nariz[0],H.nariz[1],4.5,4,3); H.gafas?.(); H.bigote?.(); } else H.nuca?.(); H.gorro?.(E); if(!E)sudorP(D,o,[[-30,-60],[29,-26],[-34,-22]]) };
const cuelloP=(D,P,a=17,y=-22)=>D.v(`M${-a-4} ${y}L${-a-3} 12Q0 20 ${a} 12L${a-1} ${y}z`,P,5.5,-5,3), cuelloFr=(D,P,a=20,y=-20)=>D.v(`M${-a} ${y}V12Q0 24 ${a} 12V${y}z`,P,5.5,5,3);
const gafP=(D,x,y,r,c='#2a2226',or=-10)=>{ D.brillo(el(x,y,r),'#dff0f2',.28); D.l(el(x,y,r),3.6,c); D.l(`M${x-r} ${y-1}L${or} ${y-3}`,3.2,c); D.brillo(`M${x-r*.4} ${y-r*.1}l${r*.6} ${-r*.6}`,'#ffffff',.8,2) }, gafF=(D,x,y,r,c='#2a2226',or=32)=>{ for(const q of[-1,1]){D.brillo(el(q*x,y,r),'#dff0f2',.28);D.l(el(q*x,y,r),3.6,c);D.l(`M${q*(x+r)} ${y-1}L${q*or} ${y-3}`,3,c);D.brillo(`M${q*x-r*.4} ${y-r*.1}l${r*.6} ${-r*.6}`,'#ffffff',.8,2)} D.l(`M${-x+r} ${y-1}Q0 ${y-5} ${x-r} ${y-1}`,3.2,c) };
// tronco de frente: hombros a, cintura b, bajo c en yb
const cuF=(a,b,c,yb,ys=-226)=>`M${-c} ${yb}Q${-b-3} ${(yb+ys)/2+12} ${-a} ${ys+30}Q${-a} ${ys+5} ${-a*.52} ${ys}H${n1(a*.52)}Q${a} ${ys+5} ${a} ${ys+30}Q${b+3} ${(yb+ys)/2+12} ${c} ${yb}Q0 ${yb+11} ${-c} ${yb}z`;
const bufP=(D,c,cola=1,at=-1)=>{ if(cola)D.g(`translate(${at<0?-20:16} 8) rotate(${at<0?12+sn(1.3)*2:-4+sn(1.3)*1.5})`,()=>{ D.v('M-12 0H13L15 58H-13z',c,5.5,4,4); D.l('M-13 47H15',2.6); D.l('M-9 58v9M-2 58v10M5 58v9M12 58v9',3.4) }); D.v('M-33 -10Q2 6 36 -8Q46 4 37 17Q4 32 -30 18Q-43 4 -33 -10z',c,6,-6,5); D.l('M-30 4Q2 18 36 6M-14 -2q6 10 4 22M16 1q5 8 2 21',2.2) };
const bufF=(D,c,E)=>{ if(!E){ D.g(`translate(16 10) rotate(${-3+sn(1.3)*1.4})`,()=>{ D.v('M-14 0H13L15 66H-15z',c,5.5,5,4); D.l('M-15 54H15',2.6); D.l('M-11 66v9M-4 66v10M4 66v9M11 66v9',3.4) }) } D.v('M-38 -8Q0 10 38 -8Q50 4 40 19Q0 36 -40 19Q-50 4 -38 -8z',c,6,6,5); D.l('M-38 6Q0 22 40 5M-16 2q6 10 2 25M14 3q4 10 0 24',2.2); if(!E)D.v('M4 2Q18 -4 28 6Q30 20 18 26Q4 24 4 2z',c,5,4,4) };

window.PIEZASP={mez,tono,crv,rad,tubo,cruz,largoL,casco,poli,rejilla,caram,oj,mano,palmaAb,cabP,cabF,cuelloP,cuelloFr,gafP,gafF,cuF,bufP,bufF,PELOS};
