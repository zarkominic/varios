// MOTOR del canal nuevo: el mismo dibujo de la muestra (SVG a mano + roughjs), pero sobre un lienzo 2D. ~15 veces más rápido.
// D.h += '<svg…>' sigue valiendo: se interpreta y se pinta al momento (g, path, rect, circle, ellipse, text, defs, clipPath).
const LIENZO=document.getElementById('c'); let ESC=1, C=null, BASE=[1,0,0,1,0,0]; const TRAZOS=new Map(), DEFS=new Map(), CAPAS=[]; let LIBRES=[];
const P2=d=>{let p=TRAZOS.get(d);if(!p){if(TRAZOS.size>40000)TRAZOS.clear();TRAZOS.set(d,p=new Path2D(d))}return p};
const nuevo=(w,h,a=true)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{alpha:a,willReadFrequently:true});x.lineCap=x.lineJoin='round';return x};
function escala(k){ ESC=k; LIENZO.width=Math.round(1920*k); LIENZO.height=Math.round(1080*k); C=LIENZO.getContext('2d',{alpha:false,willReadFrequently:true}); C.lineCap=C.lineJoin='round'; LIBRES=[] }
const medidor=document.createElementNS('http://www.w3.org/2000/svg','path'), LARGOS=new Map(); const largo=d=>{let l=LARGOS.get(d);if(l==null){if(LARGOS.size>20000)LARGOS.clear();medidor.setAttribute('d',d);LARGOS.set(d,l=medidor.getTotalLength())}return l};
const TR=new Map(); function mover(s){ let m=TR.get(s); if(!m){ m=[]; for(const [,n,a] of s.matchAll(/(\w+)\(([^)]*)\)/g)){const v=a.trim().split(/[\s,]+/).map(Number);m.push([n,v])} if(TR.size>20000)TR.clear(); TR.set(s,m) }
  for(const [n,v] of m){ if(n==='translate')C.translate(v[0],v[1]??0); else if(n==='scale')C.scale(v[0]||1e-6,(v[1]??v[0])||1e-6); else if(n==='rotate'){const r=v[0]*Math.PI/180;if(v.length>2){C.translate(v[1],v[2]);C.rotate(r);C.translate(-v[1],-v[2])}else C.rotate(r)} else if(n==='matrix')C.transform(...v); else if(n==='skewX')C.transform(1,0,Math.tan(v[0]*Math.PI/180),1,0,0) } }
// tramas de tinta y grano de papel
const TRAMA={}; { const hace=(p,w)=>{const x=nuevo(Math.round(p*16),Math.round(p*16));x.scale(16,16);x.strokeStyle='#1f1b1d';x.lineWidth=w;x.beginPath();x.moveTo(p*.18,-1);x.lineTo(p*.18,p+1);x.stroke();return x.canvas}; TRAMA.trama=hace(6,1.5); TRAMA.trama2=hace(3.2,.72); const g=nuevo(360,360),d=g.createImageData(360,360);let s=7;for(let i=0;i<d.data.length;i+=4){s=s*16807%2147483647;const v=s%256;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0);TRAMA.gr=g.canvas }
function tinta(f){ if(typeof f!=='string'||!f.startsWith('url('))return f; const id=f.slice(5,-1); if(TRAMA[id]){const p=C.createPattern(TRAMA[id],'repeat');if(id!=='gr')p.setTransform(new DOMMatrix().rotate(38).scale(1/16));return p}
  const q=DEFS.get(id); if(!q)return '#f0f'; const g=q.r?C.createRadialGradient(q.v[0],q.v[1],0,q.v[0],q.v[1],q.v[2]):C.createLinearGradient(...q.v); for(const [o,c] of q.p)g.addColorStop(o,c); return g }
const HEX=(c,a)=>a>=1?c:`rgba(${parseInt(c.slice(1,3),16)},${parseInt(c.slice(3,5),16)},${parseInt(c.slice(5,7),16)},${a})`;
// grupo con opacidad de verdad: se pinta aparte y se funde
function capa(op,fn,modo){ if(op<=.003)return; if(op>=.997&&!modo){fn();return} abreCapa(); fn(); cierraCapa(op,modo) }
function abreCapa(){ const m=C.getTransform(), x=LIBRES.pop()??nuevo(C.canvas.width,C.canvas.height); if(x.canvas.width!==C.canvas.width||x.canvas.height!==C.canvas.height){x.canvas.width=C.canvas.width;x.canvas.height=C.canvas.height;x.lineCap=x.lineJoin='round'} x.setTransform(1,0,0,1,0,0); x.clearRect(0,0,x.canvas.width,x.canvas.height); x.setTransform(m); CAPAS.push(C); C=x; C.save() }
function cierraCapa(op,modo){ C.restore(); const x=C; C=CAPAS.pop(); C.save(); C.setTransform(1,0,0,1,0,0); C.globalAlpha*=op; if(modo)C.globalCompositeOperation=modo; C.drawImage(x.canvas,0,0); C.restore(); LIBRES.push(x) }
// luz: multiplica todo el cuadro por un degradado radial [[parada,color]…]
const luz=(p,x,y,r,modo='multiply',a=1)=>{ if(window.NEGRO)return; const g=C.createRadialGradient(x,y,0,x,y,r); for(const [o,c,q] of p)g.addColorStop(o,q==null?c:HEX(c,q)); C.save(); C.globalCompositeOperation=modo; C.globalAlpha=a; C.fillStyle=g; C.fillRect(V[0]-60,V[1]-60,V[2]+120,V[3]+120); C.restore() };
const grad=(x0,y0,x1,y1,p)=>{ if(window.NEGRO)return '#07060c'; const g=C.createLinearGradient(x0,y0,x1,y1); for(const [o,c,q] of p)g.addColorStop(o,q==null?c:HEX(c,q)); return g };
const grano=(a=.12)=>{ C.save(); C.globalCompositeOperation='overlay'; C.globalAlpha=a; C.fillStyle=C.createPattern(TRAMA.gr,'repeat'); C.fillRect(V[0]-60,V[1]-60,V[2]+120,V[3]+120); C.restore() };
// ── el intérprete de los trozos de SVG ──
const ATR=/([\w:-]+)="([^"]*)"/g, PARTES=new Map(), PILA=[]; let CLIP=null, EN_CLIP=0, EN_DEF=0, GRAD=null, TEXTO=null;
function trocea(s){ let r=PARTES.get(s); if(r)return r; r=[]; for(const m of s.matchAll(/<(\/?)([\w]+)([^>]*?)(\/?)>|([^<]+)/g)){ if(m[5]!=null){r.push({txt:m[5]});continue} const a={}; for(const [,k,v] of m[3].matchAll(ATR))a[k]=v; r.push({n:m[2],fin:!!m[1],solo:!!m[4],a}) } if(PARTES.size>8000)PARTES.clear(); PARTES.set(s,r); return r }
const forma=(n,a)=>{ const v=k=>+(a[k]??0); if(n==='path')return P2(a.d); const p=new Path2D(); if(n==='rect')(a.rx?p.roundRect(v('x'),v('y'),v('width'),v('height'),+a.rx):p.rect(v('x'),v('y'),Math.max(0,v('width')),Math.max(0,v('height')))); else if(n==='circle')p.arc(v('cx'),v('cy'),Math.max(0,v('r')),0,7); else p.ellipse(v('cx'),v('cy'),Math.max(0,v('rx')),Math.max(0,v('ry')),0,0,7); return p };
function pinta(s){ if(!s)return; for(const e of trocea(s)){ if(e.txt!=null){ if(TEXTO)TEXTO.t+=e.txt; continue } const {n,a}=e;
    if(n==='defs'||n==='svg')continue;
    if(n==='clipPath'){ if(e.fin)EN_CLIP=0; else {EN_CLIP=1;CLIP=a.id} continue }
    if(n==='linearGradient'||n==='radialGradient'){ if(e.fin){DEFS.set(GRAD.id,GRAD);GRAD=null}else GRAD={id:a.id,r:n[0]==='r',v:n[0]==='r'?[+a.cx,+a.cy,+a.r]:[+a.x1,+a.y1,+a.x2,+a.y2],p:[],caja:n[0]!=='r'&&a.gradientUnits!=='userSpaceOnUse'}; continue }
    if(n==='stop'){ GRAD.p.push([+a.offset,HEX(a['stop-color'],+(a['stop-opacity']??1))]); continue }
    if(n==='pattern'||n==='image')continue;
    if(EN_CLIP&&/path|rect|circle|ellipse/.test(n)){ DEFS.set('clip:'+CLIP,forma(n,a)); continue }
    if(n==='g'){ if(e.fin){ const q=PILA.pop(); if(q==='c')cierraCapa(PILA.pop()); C.restore() } else { C.save(); if(a.transform)mover(a.transform); if(a['clip-path']){const p=DEFS.get('clip:'+a['clip-path'].slice(5,-1));if(p)C.clip(p)} const o=+(a.opacity??1); if(o<.997){PILA.push(o);abreCapa();PILA.push('c')}else PILA.push('g') } continue }
    if(n==='text'){ if(e.fin){ const q=TEXTO,b=q.a;TEXTO=null; C.save(); if(b.transform)mover(b.transform); C.font=`700 ${b['font-size']}px Cav`; C.fillStyle=b.fill; C.textAlign={middle:'center',end:'right'}[b['text-anchor']]??'left'; if(b.textLength){const w=C.measureText(q.t).width;C.translate(+b.x,+b.y);C.scale(+b.textLength/w,1);C.fillText(q.t,0,0)}else C.fillText(q.t,+b.x,+b.y); C.restore() } else TEXTO={a,t:''}; continue }
    if(!/^(path|rect|circle|ellipse)$/.test(n))continue;
    const p=forma(n,a); C.save(); if(a.transform)mover(a.transform); if(a.opacity)C.globalAlpha*=Math.max(0,Math.min(1,+a.opacity)); const mm=a.style?.match(/mix-blend-mode:(\w+)/); if(mm)C.globalCompositeOperation=mm[1];
    if(a.fill!=='none'){ const f=a.fill??'#000'; if(f.startsWith('url(')&&DEFS.get(f.slice(5,-1))?.caja){ const q=DEFS.get(f.slice(5,-1)),x=+(a.x??0),y=+(a.y??0),w=+(a.width??0),h=+(a.height??0); let bx=[x,y,w,h]; if(n==='path'){const u=a.d.match(/-?[\d.]+/g).map(Number);bx=[u[0],u[1],u[2]-u[0],u[3]-u[1]]} C.fillStyle=grad(bx[0]+q.v[0]*bx[2],bx[1]+q.v[1]*bx[3],bx[0]+q.v[2]*bx[2],bx[1]+q.v[3]*bx[3],q.p) } else C.fillStyle=tinta(f); C.fill(p) }
    if(a.stroke&&a.stroke!=='none'){ C.strokeStyle=tinta(a.stroke); C.lineWidth=+(a['stroke-width']??1); if(a['stroke-dasharray']){let q=a['stroke-dasharray'].split(/[\s,]+/).map(Number); if(a.pathLength){const L=largo(a.d);q=q.map(v=>v*L)} C.setLineDash(q)} C.stroke(p) } C.restore() } }

// ── EL PINTOR: mismas órdenes de siempre ── l línea · f relleno · p relleno+línea · v relleno+sombra+línea · k punto · g grupo · t texto
let tt=0,_id=0, V=[0,0,1920,1080], X=null, TIN=false, Tm=null; const R='#b3261e';
const G=(id,c,x,y,r)=>`<radialGradient id="${id}" cx="${x}" cy="${y}" r="${r}">${c.map(([o,k,a])=>`<stop offset="${o}" stop-color="${k}" stop-opacity="${a??1}"/>`).join('')}</radialGradient>`, DEF='';
const sn=(v,f=0)=>Math.sin(tt*v+f), sv=(a,b)=>{const q=Math.min(1,Math.max(0,(tt-a)/(b-a)));return q*q*(3-2*q)}, li=(a,b,k)=>a+(b-a)*k, c01=v=>Math.max(0,Math.min(1,v)), su=sv, sv2=k=>{k=c01(k);return k*k*(3-2*k)}, pul=(t0,d)=>{const q=(tt-t0)/d;return q>0&&q<1?Math.sin(q*Math.PI):0}, rnd=s=>()=>{s=s*16807%2147483647;return s/2147483647};
const el=(x,y,a,b=a)=>`M${x-a} ${y}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 ${-2*a} 0z`, rr=(x,y,w,h,q=8)=>`M${x+q} ${y}h${w-2*q}q${q} 0 ${q} ${q}v${h-2*q}q0 ${q} ${-q} ${q}h${2*q-w}q${-q} 0 ${-q} ${-q}v${2*q-h}q0 ${-q} ${q} ${-q}z`;
const RUGOSO=new Map(), GEN=rough.generator(); const TODO=new Path2D('M-9000 -9000H9000V9000H-9000z');
function Pintor(modo){ const tin=modo==='tinta'; let n=0; const o={T:tin?'#1f1b1d':'#15101a',papel:'#ece1c8',tinta:tin,gros:.5,rug:.75,lav:.6,trama:'trama',sec:null,esc:1,
  get h(){return ''}, set h(s){pinta(s)},
  u(){const s=o.sec;if(!s)return 1;const k=Math.min(1,(s.n=(s.n??0)+1)/s.N);return Math.min(1,Math.max(0,(tt-s.t0-s.dur*k)/.4))},
  l(d,w=7,s){ w*=o.esc; const u=o.u(); if(!u)return; if(!tin){C.strokeStyle=s??o.T;C.lineWidth=w;C.stroke(P2(d));return}
    const sd=1+(++n)*7+(Math.floor(tt*8+.01)%3)*911, W=Math.max(1.2,w*o.gros), key=d+'|'+sd+'|'+o.rug; let q=RUGOSO.get(key); if(!q){ if(RUGOSO.size>12000)RUGOSO.clear(); RUGOSO.set(key,q=GEN.toPaths(GEN.path(d,{seed:sd,roughness:o.rug,bowing:.5,preserveVertices:true,stroke:'#000',strokeWidth:1})).map(p=>p.d)) }
    C.strokeStyle=s??o.T; C.lineWidth=W; for(const p of q){ if(u<1){const L=largo(p);C.setLineDash([u*L,2*L])} C.stroke(P2(p)) } if(u<1)C.setLineDash([]) },
  f(d,f){ const s=o.sec,u=s?Math.min(1,Math.max(0,(tt-s.t0-s.dur*Math.min(1,(s.n??0)/s.N)-.25)/.5)):1; if(!u)return; const p=P2(d), a0=C.globalAlpha; if(!tin||f===o.T||f===o.papel){C.globalAlpha=a0*u;C.fillStyle=tinta(f);C.fill(p);C.globalAlpha=a0;return}
    C.globalAlpha=a0*u;C.fillStyle=o.papel;C.fill(p); C.globalAlpha=a0*o.lav*u; C.fillStyle=f; if(u<1)C.fill(p); else {C.translate(1.6,1.2);C.fill(p);C.translate(-1.6,-1.2)} C.globalAlpha=a0 },
  p(d,f,w=7,s){ if(f)o.f(d,f); if(w)o.l(d,w,s) },
  // volumen: la sombra es la parte del dibujo que no alcanza la luz de arriba a la izquierda
  v(d,f,w=7,sx=13,sy=8,k=1){ o.f(d,f); if(!(o.sec&&tt<o.sec.t0+o.sec.dur*Math.min(1,(o.sec.n??0)/o.sec.N)+.8)){ let s=TRAZOS.get(d+'~'+sx+'~'+sy); if(!s){s=new Path2D(TODO);s.addPath(P2(d),new DOMMatrix([1,0,0,1,-sx,-sy]));TRAZOS.set(d+'~'+sx+'~'+sy,s)} C.save(); C.clip(P2(d)); C.globalAlpha*=(tin?.85:.42)*k; C.fillStyle=tin?tinta(`url(#${o.trama})`):'#170b2b'; C.fill(s,'evenodd'); C.restore() } if(w)o.l(d,w) },
  k(x,y,a,b=a,f=o.T){if(o.sec&&tt<o.sec.t0+o.sec.dur*Math.min(1,(o.sec.n??0)/o.sec.N)+.3)return;C.fillStyle=f;C.beginPath();C.ellipse(x,y,Math.max(0,a),Math.max(0,b),0,0,7);C.fill()},
  g(tr,fn,ex=''){ const m=typeof ex==='string'&&ex.match(/opacity="([\d.]+)"/); C.save(); if(tr)mover(tr); if(m)capa(+m[1],fn); else fn(); C.restore() },
  t(x,y,s,m,f=o.T,a=0,ex=''){ C.save(); if(a){C.translate(x,y);C.rotate(a*Math.PI/180);C.translate(-x,-y)} C.font=`700 ${s}px Cav`; C.fillStyle=f; C.textAlign=/anchor="end"/.test(ex)?'right':/anchor="middle"/.test(ex)?'center':'left'; const L=ex.match(/textLength="([\d.]+)"/); if(L){const w=C.measureText(m).width;C.translate(x,y);C.scale(L[1]/w,1);C.fillText(m,0,0)}else C.fillText(m,x,y); C.restore() },
  clip(d,fn){ C.save(); C.clip(P2(d)); fn(); C.restore() }, op(a,fn){ capa(a,fn) },
  brillo(d,f,a,w){ C.save(); C.globalAlpha*=a; if(w){C.strokeStyle=f;C.lineWidth=w;C.stroke(P2(d))}else{C.fillStyle=f;C.fill(P2(d))} C.restore() } }; return o }
// fondo quieto de un plano: se pinta una vez al tamaño máximo que pide la cámara y se reutiliza
const FONDOS=new Map(); let REGION=null, NP=-1; const limpiaFondos=()=>{FONDOS.clear()};
function fondo(clave,fn){ if(window.NEGRO)clave='negro:'+clave; if(!REGION||window.SIN_FONDO){fn();return} let q=FONDOS.get(clave); if(!q){ const [x,y,w,h,k]=REGION, x2=nuevo(Math.ceil(w*k),Math.ceil(h*k)); const C0=C,V0=V; C=x2; V=[x,y,w,h]; C.setTransform(k,0,0,k,-x*k,-y*k); fn(); C=C0; V=V0; FONDOS.set(clave,q={c:x2.canvas,x,y,w,h}) } C.imageSmoothingEnabled=true; C.imageSmoothingQuality='high'; C.drawImage(q.c,q.x,q.y,q.c.width/REGION[4],q.c.height/REGION[4]) }
const camara=(a,b,k)=>{const q=sv2(k);V=[li(a[0],b[0],q),li(a[1],b[1],q),li(a[2],b[2],q),li(a[2],b[2],q)*.5625]};
