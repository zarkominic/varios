// PELUCHES: las ayudas de luz de esta historia. Se carga detrás de figuras.js y trajes.js y delante de los lugares.
// halo(x,y,r,'255,196,96',.34)     resplandor (suma luz)
// farol7(D,x,y,s,{i:0–4 color, llama:0–1, ab:0 sin hilo})   el FAROLILLO DE PAPEL del público, con vela dentro; (x,y) = de donde se agarra, cuelga hacia abajo. A s=1 mide 64 de alto (escala de las personas, 300 u = 1,72 m)
// farolCaz7(D,x,y,s,{llama})       el farol de hierro del CAZADOR (el único naranja fuerte); (x,y) = el asa
// noche7([[x,y,k,q]…],o)           el cuadro a oscuras menos los charcos de luz (k 0–1 fuerza, q multiplica el radio). o: {r:520 radio, neg:.9 lo oscuro del resto, c:'255,158,66'}. SIEMPRE detrás de la gente
// luzFeria(k,o)                    la luz general de una noche con las guirnaldas encendidas: k 1 todas, .5 media feria, 0 solo luna. o: {x,y,r} el centro
// luna7()                          la feria cerrada, de madrugada: azul, legible
// negro(fn,{foco:[x,y,r]})         A OSCURAS DE VERDAD (cap. 18, y dentro del túnel): la escena en líneas azul pálido sobre negro. Dentro, luz(), grad() y los halos no hacen nada
// porBoca(fn,n,o)                  LO QUE VE NICO: fn() pinta la escena y encima va la boca del mapache por dentro: negro alrededor, dientes de fieltro arriba y abajo y n puntadas (0–40) de hilo rojo que la van cerrando desde las comisuras. Llenar el cuadro entero con fn. o: {abre:0–1 parpadeo (1 abierta), resp:0 sin respirar, tiembla:0–1, ultima:0–1 la última puntada se está cosiendo (k), floja:0–1 las puntadas se aflojan}
// dientes y puntadas de porBoca se ven siempre a contraluz; n<13 molesta poco, 24 deja una ranura, 33 una rendija, 39 un hilo de aire
{
window.halo=(x,y,r,c='255,196,96',a=.34)=>{ if(window.NEGRO)return; const g=C.createRadialGradient(x,y,0,x,y,r); for(const [o,k] of[[0,1],[.35,.52],[.7,.14],[1,0]])g.addColorStop(o,`rgba(${c},${a*k})`); C.save(); C.globalCompositeOperation='screen'; C.fillStyle=g; C.fillRect(x-r,y-r,2*r,2*r); C.restore() };
const temblor=(x=0)=>1+.035*sn(9.3,x)+.025*sn(14.1,x*2)+.02*sn(23,x);
// oscuridad con agujeros de luz: se pinta la sombra en una capa y se le restan los charcos de luz
const charcos=(L,r,neg,som,tibio,a)=>{ if(window.NEGRO)return; const [X,Y,W,H]=[V[0]-120,V[1]-120,V[2]+240,V[3]+240]; abreCapa(); C.fillStyle=som; C.fillRect(X,Y,W,H); C.globalCompositeOperation='destination-out'; for(const [x,y,k=1,q=1] of L){ if(k<.01)continue; const R=r*q*temblor(x)*(.55+.45*k), g=C.createRadialGradient(x,y,0,x,y,R); for(const [o,v] of[[0,1],[.3,.97],[.52,.8],[.72,.46],[.88,.15],[1,0]])g.addColorStop(o,`rgba(0,0,0,${v*Math.min(1,k*1.15)})`); C.fillStyle=g; C.fillRect(x-R,y-R,2*R,2*R) } cierraCapa(neg); for(const [x,y,k=1,q=1] of L){ halo(x,y,r*q*.95,tibio,a*k) } };
window.noche7=(L,o={})=>charcos(L,o.r??520,o.neg??.9,o.som??'#07050f',o.tibio??'255,158,66',o.a??.26);
// ── a oscuras ── el Pintor pasa a pintar solo contornos
const P0=window.Pintor, N='#07060c', L1='#9db4ec';
window.Pintor=m=>{ const o=P0(m); if(!window.NEGRO||m==='tinta')return o; const l0=o.l; o.T=L1; o.l=(d,w=7)=>{ C.save(); C.globalAlpha*=w>=6?.95:w>=4?.62:w>=2.6?.34:.2; C.strokeStyle=L1; C.lineWidth=Math.max(1.5,w*.5)*o.esc; C.stroke(P2(d)); C.restore() }; o.f=d=>{ C.fillStyle=N; C.fill(P2(d)) }; o.p=(d,f,w=7)=>{ if(f)o.f(d); if(w)o.l(d,w) }; o.v=(d,f,w=7)=>{ o.f(d); if(w)o.l(d,w) }; o.brillo=()=>{};
  o.k=(x,y,a,b=a)=>{ C.save(); C.globalAlpha*=.5; C.strokeStyle=L1; C.lineWidth=1.5; C.beginPath(); C.ellipse(x,y,Math.max(0,a),Math.max(0,b),0,0,7); C.stroke(); C.restore() }; const t0=o.t; o.t=(x,y,s,m,f,a,ex)=>{ C.save(); C.globalAlpha*=.6; t0(x,y,s,m,L1,a,ex); C.restore() }; return o };
window.negro=(fn,o={})=>{ window.NEGRO=1; C.fillStyle=N; C.fillRect(V[0]-200,V[1]-200,V[2]+400,V[3]+400); try{fn()}finally{window.NEGRO=0} const f=o.foco??[V[0]+V[2]/2,V[1]+V[3]/2,V[2]*.62]; const g=C.createRadialGradient(f[0],f[1],f[2]*.25,f[0],f[1],f[2]); g.addColorStop(0,'rgba(7,6,12,0)'); g.addColorStop(1,'rgba(7,6,12,.95)'); C.fillStyle=g; C.fillRect(V[0]-200,V[1]-200,V[2]+400,V[3]+400) };

window.farol7=(D,x,y,s=1,o={})=>D.g(`translate(${x} ${y}) rotate(${(o.g??0)+sn(1.7,x)*3}) scale(${s})`,()=>{ const c=['#f2d9a0','#f0b48a','#e8c6b4','#d9c08a','#f4e6c8'][(o.i??0)%5],f=o.llama??1,a=f>.05; if(!o.ab)D.l('M0 0V14',2.2,'#2a2026'); if(a)halo(0,40,92,'255,186,96',.3*f); D.v('M-13 14H13Q27 38 15 62H-15Q-27 38 -13 14z',a?c:'#8d8478',3,4,3); for(const q of [26,38,50])D.l(`M${-20+Math.abs(q-38)*.35} ${q}Q0 ${q+4} ${20-Math.abs(q-38)*.35} ${q}`,1.5,a?'#c9965a':'#5f574e'); if(a)D.brillo(el(0,44,9,13),'#fff3c4',.75*f); D.v('M-14 10H14V16H-14z','#3a2a2a',2,1,1); D.v('M-15 60H15V65H-15z','#3a2a2a',2,1,1) });
window.farolCaz7=(D,x,y,s=1,o={})=>D.g(`translate(${x} ${y}) rotate(${sn(1.1)*3}) scale(${s})`,()=>{ const f=o.llama??1,T=1+.06*sn(9)+.04*sn(15); if(f>.05)halo(0,46,230,'255,158,66',.5*f*T); D.l('M-13 18Q0 -14 13 18',3.2,'#1a1216'); D.v('M-19 26L0 12L19 26z','#33241f',3.4,3,2); D.v('M-16 26H16V66H-16z',f>.05?'#ffb04a':'#4a3c34',3.4,3,3); if(f>.05)D.f(`M0 ${62}Q-9 ${52} 0 ${34-4*T}Q9 ${52} 0 62z`,'#fff0bd'); D.l('M-16 26V66M16 26V66M-5 26V66M6 26V66',2.2,'#1a1216'); D.v('M-20 66H20V74H-20z','#33241f',3.4,2,2) });
const tinte=(c,a)=>{ if(window.NEGRO)return; C.save(); C.globalCompositeOperation='multiply'; C.globalAlpha=a; C.fillStyle=c; C.fillRect(V[0]-120,V[1]-120,V[2]+240,V[3]+240); C.restore() };
window.luzFeria=(k=1,o={})=>{ const x=o.x??V[0]+V[2]/2,y=o.y??V[1]+V[3]*.5,r=o.r??V[2]*.72; luz(k>.6?[[0,'#fff0d2'],[.55,'#d9b8b4'],[1,'#6a5f96']]:k>.2?[[0,'#e6d3c8'],[.5,'#9a86a0'],[1,'#39345f']]:[[0,'#a9b0dc'],[.6,'#6068a0'],[1,'#262a52']],x,y,r) };
window.luna7=()=>{ tinte('#7f8cc8',.86) };
// la boca del mapache por dentro
window.porBoca=(fn,n=0,o={})=>{ fn(); const [x,y,w,h]=V,s=w/1920,cx=x+w/2,cy=y+h/2; C.save(); C.translate(cx+(o.tiembla?(Math.sin(tt*41)+Math.sin(tt*57))*4*o.tiembla*s:0),cy+(o.resp===0?0:Math.sin(tt*1.9)*6*s)); C.scale(s,s);
  const A=o.abre??1,W=890, N=n+(o.ultima!=null&&o.ultima<1?-1+o.ultima:0), fl=o.floja??0, D=Pintor('color');
  // abierta por el centro; donde ya está cosida, la tela se junta. e = hasta dónde queda abierto
  const e=Math.max(.02,.97-N*.0242), E=e+.07, base=Math.max(0,1-N/40), f=u=>{ const au=Math.abs(u), cos=Math.pow(Math.max(0,1-u*u),.6)*(62+260*fl)*A, ab=au<E?Math.pow(1-(au/E)**2,.62)*478*(.3+.7*Math.pow(base,.55))*A:0; return Math.hypot(cos,ab)*(1-.09*(N>0?1:0))+(au>.995?0:5) };
  const ySup=u=>-f(u), yInf=u=>f(u); let b=''; for(let i=0;i<=80;i++){ const u=-1+i/40; b+=(i?'L':'M')+(u*W).toFixed(1)+' '+ySup(u).toFixed(1) } for(let i=80;i>=0;i--){ const u=-1+i/40; b+='L'+(u*W).toFixed(1)+' '+yInf(u).toFixed(1) } b+='z';
  const marco=new Path2D(`M-1300 -900H1300V900H-1300z`); marco.addPath(new Path2D(b)); C.fillStyle='#08050a'; C.fill(marco,'evenodd'); C.strokeStyle='#241a22'; C.lineWidth=26; C.stroke(new Path2D(b)); C.strokeStyle='#08050a'; C.lineWidth=9; C.stroke(new Path2D(b));
  const fib=rnd(3); C.strokeStyle='#33262f'; C.lineWidth=3; C.beginPath(); for(let i=0;i<90;i++){ const u=fib()*1.9-.95,z=fib()>.5,yy=z?ySup(u):yInf(u); C.moveTo(u*W,yy+(z?-8:8)); C.lineTo(u*W+fib()*18-9,yy+(z?14:-14)) } C.stroke();
  if(A>.3)for(const z of [1,-1])for(let i=0;i<8;i++){ const u=-.7+i*.2-(z<0?.1:0), t=84*(1-.5*u*u)*c01((e+.02-Math.abs(u))/.12); if(t<12||Math.abs(u)>.72)continue; const q=u=>z>0?ySup(u):yInf(u), x0=(u-.052)*W,x1=(u+.052)*W; D.v(`M${x0} ${q(u-.052)-z*12}L${u*W+5} ${q(u)+z*t}L${x1} ${q(u+.052)-z*12}z`,'#51454b',6,6,5) }
  // las puntadas: 40 agujeros, veinte por lado, de la comisura al centro
  for(let i=0;i<Math.ceil(N);i++){ const k=Math.min(1,N-i),z=i%2?1:-1,u=z*(.965-Math.floor(i/2)*.0483),X=u*W,a=ySup(u)-26,c=yInf(u)+26; D.k(X-5,a-4,7,7,'#000'); D.k(X+7,c+4,7,7,'#000'); const m=fl*(24+((i*37)%19)); D.l(`M${X-5} ${a-4}Q${X+z*m} ${(a+c)/2+m} ${X-5+12*k} ${a-4+(c-a+8)*k}`,13,'#3d0a10'); D.l(`M${X-5} ${a-4}Q${X+z*m} ${(a+c)/2+m} ${X-5+12*k} ${a-4+(c-a+8)*k}`,8,'#c8202c') }
  C.restore() };
}
