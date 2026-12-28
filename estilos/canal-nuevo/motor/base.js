// EL MONTAJE: planos cortados en la palabra. Cada capítulo es un archivo caps/capNN.js con cap(N, m => { … })
// m.P(t, dibuja(u,k), c0, c1, o)   u = segundos desde el corte · k = 0…1 del plano · cámara [x, y, ancho] que va de c0 a c1
//     o.iris [x,y,dur]  el plano se abre en círculo sobre el anterior (de la página del diario a la escena) · o.fundido dur · o.sube dur (la página se levanta)
// m.en(p,'palabras',d=0) segundo en que se empiezan a decir esas palabras del párrafo p (desde 0), más d · m.tras(…) en que se acaban
// m.ini(p) / m.fin(p) principio y final del párrafo · m.S(t,'receta',{…}) un sonido · m.R(t0,t1,'EL BÚNKER',agua,latas) los rótulos
const R_='#b3261e'; let CAPS={}, PL=null, SON=[], ROT=[], AVISOS=[], FIN=0; const cap_=(n,f)=>{CAPS[n]=f}; window.capitulo=cap_;
const llano=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9ñ]+/g,' ').trim();
function montar(n){ const Z=window.VOZ[n]; FIN=window.FIN=Z.dur; PL=[]; SON=[]; ROT=[]; AVISOS=[]; const pal=Z.p.map(p=>p.w.map(w=>[llano(w[0]),w[1],w[2]]).filter(w=>w[0]));
  const busca=(p,f,fin,v=0)=>{ const q=llano(f).split(' '),L=pal[p]; let hay=0; if(!L){AVISOS.push(`no hay párrafo ${p}`);return 0} for(let i=0;i+q.length<=L.length;i++)if(q.every((x,j)=>L[i+j][0]===x)&&hay++===v)return fin?L[i+q.length-1][2]:L[i][1]; AVISOS.push(`párrafo ${p}: no encuentro «${f}»`); return Z.p[p].i };
  const m={ en:(p,f,d=0,v=0)=>busca(p,f,0,v)+d, tras:(p,f,d=0,v=0)=>busca(p,f,1,v)+d, ini:(p,d=0)=>Z.p[p].i+d, fin:(p,d=0)=>Z.p[p].f+d, FIN:Z.dur, S:(t,r,o={})=>SON.push([+t.toFixed(3),r,o]), R:(t0,t1,sitio,ag,la)=>ROT.push({t0,t1,dia:n===16?'DÍA 14':n?`DÍA ${[0,1,1,1,2,2,3,4,5,6,7,8,9,10,11,12,14][n]}`:'DÍA 1',sitio,ag,la}),
    P:(t,f,c0,c1,o={})=>PL.push({t,f,c0:c0??[0,0,1920],c1:c1??c0??[0,0,1920],...o}) };
  CAPS[n](m); PL.sort((a,b)=>a.t-b.t); PL.forEach((p,i)=>{p.fin=PL[i+1]?.t??FIN;p.n=i}); if(PL[0]&&PL[0].t>.001)AVISOS.push(`el primer plano empieza en ${PL[0].t}`); return PL }
const lienzoEn=()=>{ const k=LIENZO.width/V[2]; C.setTransform(k,0,0,k,-V[0]*k,-V[1]*k) };
function plano(p,t){ tt=t; _id=0; X=null; TIN=false; const k=c01((t-p.t)/(p.fin-p.t)); camara(p.c0,p.c1,p.lin?.5-Math.asin(1-2*k)/Math.PI:k); if(p.temblor){const q=p.temblor*V[2]/1920;V[0]+=Math.sin(t*61)*q;V[1]+=Math.sin(t*47)*q*.7} C.save(); lienzoEn(); C.fillStyle='#000'; C.fillRect(V[0],V[1],V[2],V[3]); const h=p.f(t-p.t,k); if(typeof h==='string')pinta(h); C.restore(); C.save(); lienzoEn(); grano(.12); C.restore() }
window.pinta1=t=>{ C.setTransform(1,0,0,1,0,0); let i=PL.length-1; while(i&&PL[i].t>t+1e-6)i--; const p=PL[i],q=PL[i-1],u=t-p.t; NP=i;
  if(q&&p.iris&&u<p.iris[2]){ plano(q,Math.max(q.t,p.t-.001)); const W=LIENZO.width,k=sv2(u/p.iris[2]),r=k*W*1.2,[x,y]=[p.iris[0]/1920*W,p.iris[1]/1920*W]; C.save(); C.beginPath(); C.arc(x,y,r,0,7); C.clip(); plano(p,t); C.restore(); C.save(); C.globalAlpha=.8*(1-k); C.strokeStyle='#ffe2a0'; C.lineWidth=W*(.004+.012*(1-k)); C.beginPath(); C.arc(x,y,r,0,7); C.stroke(); C.restore() }
  else if(q&&p.fundido&&u<p.fundido){ plano(q,Math.max(q.t,p.t-.001)); C.setTransform(1,0,0,1,0,0); abreCapa(); plano(p,t); cierraCapa(sv2(u/p.fundido)) }
  else if(q&&p.sube&&u<p.sube){ plano(p,t); const k=sv2(u/p.sube),H=LIENZO.height; C.setTransform(1,0,0,1,0,0); abreCapa(); plano(q,Math.max(q.t,p.t-.001)); C.restore(); const x=C; C=CAPAS.pop(); C.save(); C.setTransform(1,0,0,1,0,0); C.translate(0,-H*1.06*k); C.shadowColor='rgba(0,0,0,.5)'; C.shadowBlur=H*.03; C.drawImage(x.canvas,0,0); C.restore(); LIBRES.push(x) }
  else plano(p,t);
  tt=t; V=[0,0,1920,1080]; C.save(); lienzoEn(); if(!p.f.hoja)for(const r of ROT)if(t>=r.t0&&t<=r.t1)rotulo_(r,t); C.restore() };
function rotulo_(r,t){ const q=sv2(c01((t-r.t0)/.35))*(1-sv2(c01((t-r.t1+.25)/.25))); if(q<.01)return; const D=Pintor('color'); D.gros=1; capa(q,()=>{ D.g(`translate(${-60*(1-q)} 0) rotate(-2.2 200 110)`,()=>{ D.brillo('M62 58h330l6 132l-338 6z','#120d14',.35); D.f('M54 48H388L394 178L50 186z','#ece1c8'); D.l('M54 48H388L394 178L50 186z',4); cinta(D,220,48,-3,150); D.t(82,116,64,r.dia,R); D.t(84,162,r.sitio.length>13?36:42,r.sitio,'#1f1b1d') });
  if(r.ag!=null)D.g(`translate(${60*(1-q)} 0)`,()=>{ const pin=(x,w,ic,n,m)=>{ D.f(rr(x+5,55,w,74,16),'#120d14'); D.f(rr(x,48,w,74,16),'#ece1c8'); D.l(rr(x,48,w,74,16),4); ic(x+38,86); D.t(x+72,101,46,n,'#1f1b1d'); D.t(x+w-24,101,50,''+m,R,0,'text-anchor="end"') };
    pin(1316,280,(x,y)=>{D.v(`M${x} ${y-26}q20 24 14 36q-14 16 -28 0q-6 -12 14 -36z`,'#6f9fae',3.4,4,3)},'AGUA',typeof r.ag==='number'?r.ag+' L':r.ag); pin(1612,264,(x,y)=>D.g(`translate(${x} ${y+20}) scale(1.05)`,()=>lata(D,0,0,'#8c2f28',1)),'LATAS',r.la) }) }) }
// ── páginas del diario ── hoja(f): f(D,u) dibuja en tinta sobre el papel; dentro: escribe, trazo, foto, cinta, dibuja
const hoja=f=>{ const g=(u,k)=>{ X=null; const D=pagina(); f(D,u,k); cierra(D) }; g.hoja=1; return g };
// dibujo que se va trazando solo: dibuja(D, t0, dur, trazos aprox., fn). t0 y tt son segundos del capítulo
const dibuja=(D,t0,dur,N,fn)=>{ D.sec={n:0,nom:'x',t0,dur,N}; fn(); D.sec=null };
// la portadilla de cada día: «Día 4» grande, el título del capítulo y un dibujo que cuenta de qué va
const portadilla=(dia,titulo,t0,fn,N=60)=>hoja(D=>{ escribe(D,230,300,220,dia,D.T,-3,t0+.1,.45); trazo(D,'M236 344Q420 318 640 326',9,R,t0+.5,.25); escribe(D,240,470,titulo.length>16?92:112,titulo,D.T,-2.5,t0+.65,.55); if(fn)dibuja(D,t0+.3,1.2,N,()=>fn(D)) });
document.fonts.load('700 60px Cav').then(()=>document.fonts.ready).then(()=>{ const n=+new URLSearchParams(location.search).get('cap'); try{escala(1);montar(n)}catch(e){console.log('ERROR AL MONTAR',e.message,(e.stack??'').split('\n')[1])} for(const a of AVISOS)console.log('AVISO',a); document.title='listo' });
