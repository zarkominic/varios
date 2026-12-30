// 0 · Tres golpes (el gancho). No cuenta el giro, ni con la voz ni con la imagen (el usuario, 30/12/2026): Fermín es aquí un vecino dormido y nada más
capitulo(0, m=>{ const {P,E,en,tras,ini,fin,S,R}=m, RO={ropa:E.ropa,sucio:E.sucio};
  const F1={pose:'arriba',ojos:0};
  const K=(o={})=>cocinaN({cam:'suelo',hora:'noche',hueco:0,...RO,fermin:F1,...o});
  const CO=(o={})=>corte({...E.mundo,cielo:'luna',luz:'nada',hondo:0,...o});
  const CA=(o={})=>calle({todos:1,mira:[.4*Math.sin(tt*1.1),.15],solX:300,...o});
  // ── p0 · lo sacaste, y alguien sigue llamando
  P(0,()=>c00_tunel(tt),[255,60,1330],[345,105,1185]); S(.02,'boom',{g:.45}); S(.22,'pala'); S(.9,'respira',{dur:.7,g:.5});
  { const t=en(0,'sacar a tu',-.05); P(t,()=>c00_saca(tt-t),[250,150,1460],[330,130,1380]); S(t+.1,'roce',{dur:.9}) }
  { const t=en(0,'y ahora duerme',-.05); P(t,()=>K({cap:{ojos:0},llama:.8}),[70,130,1800],[230,230,1560]); S(t+.7,'respira',{dur:.8,g:.5}) }
  { const t=en(0,'En tu calle',-.05); P(t,()=>CA(),[-60,120,1900],[60,170,1700]); S(t+.2,'pajaros',{dur:1.3}); R(t+.15,en(0,'Pero a las',-.1),'TU CALLE',10) }
  { const t=en(0,'y los diez',-.05); P(t,()=>CA(),[840,320,960],[420,320,760]); S(t+.6,'pajaros',{dur:.9,g:.5}) }
  { const t=en(0,'Pero a las',-.05); P(t,()=>K({cap:{ojos:0},reloj:[3,10],llama:.8}),[760,720,640],[850,790,480]); [.25,.85,1.45].forEach(q=>S(t+q,'tic',{g:.6})) }
  { const t=en(0,'alguien llama',-.05); P(t,()=>c00_oye(tt-t),[290,140,1060],[400,220,740]); S(t+.25,'latido',{n:1}) }
  { const t=en(0,'desde debajo',-.05); P(t,()=>CO({cocina:c00_dos,veladas:{cocina:1},post:D=>c00_ondas(D,tt-t)}),[-5350,-2700,3100],[-5350,-760,3100]); S(t+.2,'retumbo',{dur:1.4,g:.5}) }
  // ── el silencio: tres golpes por debajo; Fermín duerme y tú no
  { const t=fin(0,.03), g=[0,1,2].map(i=>t+.3+i*.34); P(t,()=>c00_golpes(g),[790,480,1040],[790,480,1040]); S(g[0],'golpes3',{n:3,paso:.34,lejos:.12}); g.forEach(x=>S(x,'retumbo',{dur:.35,g:.6})) }
  // ── p1 · la norma, sin decir por qué
  { const t=ini(1,-.04); P(t,()=>CO({cocina:1,cuarto:1,veladas:{cocina:1,cuarto:1}}),[-6500,-7150,17000],[-6100,-6300,14800]); S(t+.2,'viento',{dur:1.3,g:.5}) }
  { const t=en(1,'y la vas',-.05), z=en(1,'tarde',0); P(t,()=>K({cap:{ojos:1},llama:li(.8,0,sv(z,z+.25))}),[40,60,1840],[110,120,1680]); S(z,'respira',{dur:.3,g:.6}) }
  { const t=en(1,'de noche',-.05); P(t,()=>c00_solo(CO,tt-t,0),[7700,-2150,1560],[7790,-2050,1360]); S(t+.4,'respira',{dur:.9,g:.6}) }
  { const t=en(1,'solo',.12); P(t,()=>c00_solo(CO,tt-t,1),[7800,-1080,1340],[7800,-1760,1340]); S(t+.05,'boom',{g:.5}); S(t+.5,'tierra',{dur:.8,g:.6}); S(t+.7,'latido',{n:2}) }
});
// ═══ LO SUYO ═══
// ya está, ya lo tienes: los dos en el túnel, llenos de tierra; tú, con los ojos cerrados de puro alivio
function c00_tunel(u){ const k=sv2(c01((u-.6)/.35)), p=sv2(c01((u-.02)/.2)), X=1235, Y=1425, s=4.8; boca({cap:0,marcos:3,cerca:.2,f:0,lx:640,ly:640,lr:1750,gente:D=>{ D.brillo('M-200 -200H2120V1280H-200z','#0b0812',.62);
    fal(D,'fermin',X,Y,s,{busto:1,hueco:0,lid:li(.35,.15,k),mx:-.5,my:.1,gira:3+2*sn(1.7),sonrie:.5,carbon:1,br:[[104,28],[76,28]]}); 
    luz([[0,'#ffb060',.34],[1,'#ffb060',0]],X-40,Y-170*s,330,'screen');
    D.g(`translate(${400-8*p} ${640+90*p}) rotate(${-95+3*p})`,()=>{ D.l('M-520 0H330',40); D.l('M-520 0H330',26,'#a8743f'); D.v('M320 -66H470L566 0L470 66H320z','#8d938f',10,14,14); D.l('M344 0H470',6,'#6b7270') })
    cap(D,650,1465+6*sn(2.2),4.2,{busto:1,ropa:'camiseta',sucio:1,lid:li(.2,1,k),mx:-.1,my:.1,gira:-4-3*k,br:[[104,28],[76,28]]}); }}) }
// tiras de él, tierra arriba
function c00_saca(u){ boca({cap:0,marcos:2,cerca:.2,f:0,gente:D=>{ gateaV(D,'fermin',1410-80*u,868,2.33,{f:u*80/28.7+1,mira:-1,carbon:1,lid:.6}); gateaC(D,850-90*u,872,2.33,{f:u*90/33,mira:-1,ropa:'camiseta',sucio:1,lid:.2}) }}) }
// los dos acostados, en el corte: tú a la izquierda, como en el plano de antes
const c00_dos=D=>{ tumba(D,'capitan',-4700,-1424,2.33,{pose:'arriba',ojos:1,ropa:'camisa',sucio:.4}); D.g('translate(-7520 0) scale(-1 1)',()=>tumba(D,'fermin',-3760,-1424,2.33,{pose:'arriba',ojos:0,sombrero:1,hueco:0})) };
// tres golpes desde abajo: la imagen quieta; solo saltan el polvo, el reloj y la luz
function c00_golpes(g){ let h=0,q=0; for(const t of g){ const d=tt-t; if(d>=0&&d<.3){ h=Math.max(h,Math.sin(c01(d/.16)*3.14)); q=Math.max(q,Math.exp(-d*11)) } }
  cocinaN({cam:'suelo',hora:'noche',hueco:0,ropa:'camisa',sucio:.4,llama:.8,cap:{ojos:1},fermin:{pose:'arriba',ojos:0},reloj:[3,10],relojX:1150,relojY:1050-26*h,golpes:g,golpesX:985,golpesY:1010,golpesE:1.6,post:D=>{ D.brillo(el(985,1010,560,120),'#ffd98a',.34*q); D.brillo(el(985,1010,240,52),'#fff0c4',.5*q); const r=rnd(8); for(const t of g){ const d=tt-t; if(d>0&&d<.5)for(let i=0;i<34;i++){ const x=985+(r()-.5)*1300,v=70+r()*190; D.k(x,1000+r()*60-v*d*3.2+640*d*d,3+r()*3,3+r()*3,'#f0dcb4') } } }}) }
// lo que sube desde muy abajo: solo el golpe, dibujado en la tierra
function c00_ondas(D,u){ for(let i=0;i<6;i++){ const q=(u-.1-i*.26)/1.5; if(q<=0||q>=1)continue; const r=260+q*1500; C.save(); C.globalAlpha=Math.sin(Math.PI*q)*.55; D.l(`M${-3800-r} ${900-r*.1}Q-3800 ${900-r*1.25} ${-3800+r} ${900-r*.1}`,22-q*10,'#e8b36a'); C.restore() } }
// los oyes tú: tu cara en la almohada de la noche, que se abre de golpe
function c00_oye(u){ const k=sv2(c01((u-.12)/.22)); cocinaN({cam:'suelo',hora:'noche',hueco:0,ropa:'camisa',sucio:.4,cap:0,fermin:0,velaX:-300,llama:0,foco:[700,600,900,'#ffc182',.95],gente:D=>cap(D,700,1530,4.2,{busto:1,ropa:'camisa',sucio:.4,lid:li(1,.03,k),susto:k>.6,mx:li(0,.35,k),my:li(.2,.7,k),gira:-4+7*k,br:[[104,28],[76,28]]})}) }
// el hombre del pozo, dormido, solo en su cuarto (b=0); y el mismo cuarto visto desde la tierra, subiendo (b=1). No pasa nada: solo cae polvo
function c00_solo(CO,u,b){ const X=8430,Y=-1436; CO({cosas:0,colchones:0,veladas:{cuarto:1},linternas:[[8900,-1560,1500,'255,196,128',b?.6:.75]],post:D=>{ D.brillo(el(X,Y+6,330,20),'#170b2b',.6);
    D.g(`translate(${X} ${Y})`,()=>tumba(D,'pocero',0,0,2.33,{pose:'lado',ojos:0,manta:'#8c4438',almohada:'#d9d2bd'}));
    if(b){ D.brillo('M-9000 -1330H20000V600H-9000z','#0b0812',.3); const r=rnd(5); for(let i=0;i<26;i++){ const x=X+(r()-.5)*760,t0=r()*.9,v=u-t0; if(v>0&&v<1.1)D.k(x,-1320+90*v+620*v*v,5+r()*6,5+r()*6,'#8a6a52') } } }}) }
