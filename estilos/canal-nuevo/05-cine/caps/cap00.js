// 0 · Medianoche: la apertura. El proyector que se enciende solo, tú en la pantalla, las puertas rojas que se comban… y las manos que las abren.
// No cuenta nada de más: solo el proyector, tú, las puertas y tus manos. Sin portadilla ni etiquetas.
capitulo(0, m=>{ const {P,E,en,ini,fin,S,FIN}=m;
  const DA=c00_DA, ZZ=[0,0,1920], MA=(p,u)=>PELI.manos(0,{plano:p,u}), OP=p=>({sube:p===0?.2:.12,tiembla:p===4?1:.3});

  // ── p0 · el proyector
  { const t=0, a=en(0,'a las doce',0), z=en(0,'en punto',-.05); P(t,()=>c00_cabina(E,t,z),[190,152,400],[700,170,1040]); S(.05,'tic',{g:.9}); S(a-.35>0?a-.35:.6,'tic',{g:.9}); S(z,'campana',{g:.55}) }
  { const t=en(0,'se enciende',-.06); P(t,()=>c00_prende(E,t),[300,30,1340],[390,90,1130]); S(t+.12,'interruptor',{g:1}); S(t+.22,'boom',{g:.5}); S(t+.3,'zumbido',{dur:3.2,g:.7}) }
  { const t=en(0,'que no está',-.06); P(t,()=>c00_enchufe(t),[150,190,1620],[120,250,1460]); S(t+.35,'toc',{g:.4}) }
  { const t=en(0,'No tiene película',-.06); P(t,()=>proyC5({anda:1,sin:1,hora:'vela',velas:[[840,520,1,1.6],[1450,600,.8,1]]}),[430,10,760],[330,40,1160]); S(t+.1,'rueda',{g:.5}); S(t+.75,'rueda',{g:.4}) }
  { const t=en(0,'y no la necesita',-.06); P(t,()=>sala5({...E,cam:'publico',f0:12,hora5:[12,0],quien:[],haz:sv(t,t+.18),velas:[]}),[640,-40,640],[330,20,1260]); S(t+.05,'whoosh',{g:.7}) }
  { const t=en(0,'porque lo que',-.06), z=en(0,'eres tú',-.06); P(t,()=>sala5({...E,cam:'pantalla',quien:[['dani',12,-1,{...DA,gira:-1+sn(.9)}]],velas:[[640,900,.6,.8]],peli:()=>c00_tu(E,(tt-t)*.75),peliO:{sube:.3}}),[60,40,1800],[210,50,1500]); S(t+.2,'zumbido',{dur:2.4,g:.45}); S(z-.1,'latido',{n:1}) }
  { const t=en(0,'eres tú',-.06); P(t,()=>c00_cara(E,t),[430,150,1080],[520,190,920]); S(t+.35,'respira',{dur:.6,g:.7}) }
  { const t=en(0,'Llevas veintiocho',-.06); P(t,()=>c00_corte(E),[4120,-420,1000],[-560,-2780,8250]); S(t+.15,'viento',{dur:2.4,g:.5}); S(t+1.1,'latido',{n:2,g:.7}) }
  { const t=en(0,'hay algo al',-.06), z=en(0,'que quiere entrar',-.06); P(t,()=>c00_puertas(E,t,{sombra:sv2(c01((tt-t-.15)/(z-t))),comba:.12*sv(t+.9,z)+.03*sn(5),huye:sv(t+.7,z)}),[545,672,830],[590,706,740]); S(t+.35,'roce',{dur:1.3,g:.8}); S(t+1.2,'crujido',{dur:.6,g:.5}) }
  { const t=en(0,'que quiere entrar',-.06), g=[t+.12,t+.68]; P(t,()=>{ const q=Math.max(...g.map(x=>c00_golpe(tt-x))); c00_puertas(E,t,{sombra:1,comba:.5+Math.max(sv(g[0]-.06,g[0]+.05)*1.25,sv(g[1]-.06,g[1]+.06)*2.1)*(.8+.2*q),sacude:q,huye:1}) },[430,40,1060],[545,130,830],{temblor:5}); g.forEach((x,i)=>{ S(x,'boom',{g:1+.2*i}); S(x+.04,'metal',{g:.55}) }); S(t+.2,'crujido',{dur:.9,g:.9}) }
  { const t=en(0,'y aquí dentro',-.06); P(t,()=>c00_vela(E,t),[330,130,1280],[430,190,1090]); S(t+.4,'respira',{dur:.8,g:.7}); S(t+1.1,'latido',{n:1}) }
  // la norma, sin decirla: cae en la pantalla y cae de verdad
  { const t=en(0,'lo que sale en',-.06); P(t,()=>peli(()=>c00_puertas(E,t,{cae:tt-t-.12}),{sube:.2}),[440,370,1200],[460,380,1160]); S(t+.05,'zumbido',{dur:1.5,g:.6}); S(t+.3,'crujido',{dur:.4,g:.3}) }
  { const t=en(0,'pasa',-.04); P(t,()=>c00_puertas(E,t,{cae:tt-t+.86}),[440,370,1200],[560,440,1060]); S(t+.34,'boom',{g:1.1}); S(t+.36,'metal',{g:1}); S(t+.62,'toc',{g:.7}); S(t+1.05,'crujido',{dur:.5,g:.35}) }

  // ── p1 · las manos
  { const t=ini(1,-.08); P(t,()=>sala5({...E,cam:'pantalla',quien:[['dani',12,-1,{...DA}]],velas:[[640,900,.55,.8]],peli:()=>MA(0,li(.2,.95,c01((tt-t)/1.25))),peliO:{sube:.45,tiembla:.3}}),[60,20,1800],[230,40,1460]); S(t+.05,'zumbido',{dur:3,g:.7}); S(t+.5,'roce',{dur:.5,g:.4}) }
  { const t=en(1,'unas manos que',-.06), z=en(1,'de la puerta',-.06); P(t,()=>peli(()=>MA(1,li(.06,.8,c01((tt-t)/(z-t)))),OP(1)),[60,20,1800],[230,120,1460]); S(t+.35,'crujido',{dur:.6,g:.7}); S(t+1.1,'metal',{g:.5}) }
  { const t=en(1,'de la puerta',-.06), z=en(1,'hasta que',-.06); P(t,()=>peli(()=>MA(3,li(.12,.93,c01((tt-t)/(z-t)))),OP(3)),[190,60,1540],[120,40,1660]); S(t+.3,'crujido',{dur:.4,g:.8}); S(t+1,'toc',{g:.8}); S(t+1.25,'latido',{n:1}) }
  { const t=en(1,'hasta que',-.06), z=en(1,'Y las manos',-.06); P(t,()=>peli(()=>MA(4,li(.12,1,c01((tt-t)/(z-t-.1)))),OP(4)),[330,160,1260],[60,30,1800]); S(t+.15,'crujido',{dur:.9,g:1}); S(z-.45,'viento',{dur:1.2,g:.6}) }
  { const t=en(1,'Y las manos',-.06); P(t,()=>c00_sube(E,t),[360,90,1240],[430,130,1100]); S(t+.05,'interruptor',{g:.3}); S(t+.35,'respira',{dur:.6,g:.8}) }
  { const t=en(1,'tuyas',-.08); P(t,(u,k)=>c00_tuyas(E,k),[110,40,1700],[220,96,1500]); S(t,'boom',{g:.9}); S(t+.7,'latido',{n:2,g:1.1}); S(t+1.7,'interruptor',{g:.4}) }
});

const c00_DA={descalzo:1,cicatriz:1,ojeras:1,desp:1,llave:1,sucio:.6};
const c00_golpe=u=>u<0?0:Math.exp(-u*6)*(.55+.45*Math.cos(u*55));
// la cabina a oscuras: las doce en el reloj de pared, y al lado, el viejo, apagado
function c00_cabina(E,t,z){ const on=tt>=z; cabina5({...E,cam:'ancho',dani:0,anda:0,reloj:on?[12,0]:[11,59],velas:[[358,320,1,.72],[1010,430,.62*sv(t+1,t+2.3),.75]]}) }
function c00_prende(E,t){ const u=tt-t, a=u<.12?0:u<.2?.7:u<.27?.15:c01(.4+(u-.27)*3); cabina5({...E,cam:'proyector',anda:a,velas:[[660,360,.3+.7*a,1.35],[1290,270,.9*a,1.5]],post:()=>{ const q=c01(1-(u-.27)/.35)*(u>.27?1:0); if(a>0){ halo(660,360,330,'255,226,150',.5*a); halo(1290,256,460,'255,244,214',.4*a) } if(q>0){ C.fillStyle=`rgba(255,246,220,${.55*q})`; C.fillRect(V[0]-60,V[1]-60,V[2]+120,V[3]+120) } }}) }
// la clavija, lejos de su sitio, y la luz del proyector que late encima
function c00_enchufe(t){ const f=.82+.12*sn(17)+.06*sn(29); enchufeC5({donde:'cine',velas:[[700,760,f,1.15],[1330,420,.7*f,.8]],post:()=>{ C.save(); C.globalCompositeOperation='screen'; C.fillStyle=grad(0,0,1920,900,[[0,'rgba(200,206,255,0)'],[.5,`rgba(214,214,255,${.16*f})`],[1,'rgba(200,206,255,0)']]); C.fillRect(-100,-100,2200,1300); C.restore() }}) }
// tú en la pantalla, con la vela: levanta la vista y mira de frente
const c00_gesto=u=>{ const k=sv(.15,1), q=sv2(c01((u-.25)/.6)); return {lid:li(.5,.06,q),my:li(.7,0,q),mx:li(-.5,0,q),gira:li(-5,1,q),ceja:li(0,-6,q),boca:'seria'} };
function c00_tu(E,u){ sala5({...E,cam:'publico',f0:12,quien:[],velas:[[1180,700,1,1.9]],gente:D=>gen(D,'dani',940,1490,4.1,{...c00_DA,vela:1,...c00_gesto(u)})}) }
const c00_fondo=(E,velas,gente,o={})=>sala5({...E,cam:'publico',f0:12,hora5:[12,0],quien:[],neg:.96,velas,gente,...o});
function c00_cara(E,t){ c00_fondo(E,[[960,600,1,1.35]],D=>gen(D,'dani',960,1700,5,{...c00_DA,...c00_gesto(tt-t+.1),fijo:1}),{post:()=>c00_luzP()}) }
// la luz de la pantalla en la cara: pálida, viva
function c00_luzP(k=1){ C.save(); C.globalCompositeOperation='screen'; const f=(.13+.03*sn(11)+.02*sn(19))*k, g=C.createRadialGradient(960,640,60,960,640,900); g.addColorStop(0,`rgba(196,206,255,${f})`); g.addColorStop(1,'rgba(196,206,255,0)'); C.fillStyle=g; C.fillRect(V[0]-60,V[1]-60,V[2]+120,V[3]+120); C.restore() }
// el Astoria entero, solo, en mitad de nada; y dentro, tú
function c00_corte(E){ const x=4640,y=CORTE5.suelo(4640); corteA({E:{...E,hora5:[12,0]},alma:0,hora:'vela',amb:3,filo:2,velas:[[x+30,y-190,1,1.6],[4300,-160,.55,1.8],[5300,-620,.8,2.6],[1500,-1100,.8,1.3]],huecoP:()=>PELI.manos(0,{plano:0,u:.05}),haz:1,gente:D=>fig(D,'dani',x,y,1.2,{...c00_DA,vela:1,lid:.1,cab:-8})}) }
// ── las puertas rojas, con la barricada pieza a pieza (se sacude) ──
// comba 0–1 · sacude 0–1 el golpe · sombra 0–1 lo que entra por debajo · huye 0–1 la llama se aparta · cae: segundos desde que la última butaca empieza a soltarse
function c00_puertas(E,t,o={}){ const cb=Math.max(0,o.comba??0), sc=o.sacude??0, so=o.sombra??0, hu=o.huye??0, u=o.cae, X0=960,Y0=906,S0=1.52;
  sala5({...E,barric:0,cam:'puertas',hora5:[12,0],comba:cb,sinVelas:1,velas:[[960,1000,1-.22*hu,1.25],[960,560,.95,1.15],[960,905,.7*so,.5]],gente:D=>{
    if(so>.01)c00_sombra(D,so);
    for(let i=0;i<12;i++){ if(i===11&&u!=null)continue; const b=SALA5.puertas.butaca(i), r=Math.sin(i*2.7+tt*63)*sc, em=cb*(i>8?9:i>3?5:2); c00_butaca(D,b.x+r*5+(b.x-X0)*.03*cb,b.y+em*.5-Math.abs(r)*7,S0*(1+.025*cb),i,b.g+r*2.6+(i%2?1:-1)*cb*1.5) }
    if(u!=null)c00_cae(D,u);
    // las dos velas del suelo: la llama se aparta de la puerta
    for(const x of[735,1192]){ const T=1-.35*hu; D.brillo(el(x+8,1036,34,7),'#170b2b',.4); velaC5(D,x,1034,1.05,{k:.45,llama:T,azul:.45*hu,g:0}) } },
  post:D=>{ if(sc>.25||o.polvo){ const r=rnd(33); for(let i=0;i<26;i++){ const x=700+r()*520,v=60+r()*160,y=160+((r()*600+tt*v)%700); D.k(x+sn(1.2,i)*8,y,1.5+r()*2.6,1.5+r()*2.4,'rgba(236,214,190,.6)') } } }}) }
function c00_butaca(D,x,y,s,i,g){ const v=['frente','espalda','frente','espalda','espalda','frente','frente','espalda','frente','frente','espalda','frente'][i]; D.g(`translate(${x} ${y}) rotate(${g})`,()=>{ butaca5(D,0,0,s,{v,arr:1,num:112+i*((i*7)%5+3),pliega:v==='frente'&&i%3===2?.55:1,cinta:i===5?1:i===7?2:0}); if(i!==11)for(const [a,b] of[[-44,-146],[44,-146],[-42,-64],[42,-64]]){ D.k(a*s+1,b*s+1.4,6.6,6.6,'#0d0a10'); D.k(a*s,b*s,5.2,5.2,'#a7a0b2'); D.k(a*s-1.4,b*s-1.6,1.9,1.8,'#ffffff') } }) }
// la última butaca: se suelta, cae al frente y rebota
function c00_cae(D,u){ const b=SALA5.puertas.butaca(11), T0=.38,T1=1.2; const suelo=[1140,1010], k=c01((u-T0)/(T1-T0)), y=li(b.y,suelo[1],k*k*k*.55+k*k*.45), re=u>T1?Math.max(0,Math.sin(Math.min(1,(u-T1)/.26)*3.14))*46+Math.max(0,Math.sin(c01((u-T1-.26)/.16)*3.14))*13:0, te=u<T0?Math.sin(u*70)*3*c01(u/T0):0, x=li(b.x,suelo[0]-34,k)+34*c01((u-T1)/.4), g=b.g+te+c01(u/T0)*7+k*k*168+(u>T1?Math.sin(c01((u-T1)/.42)*3.14)*-9:0), s=li(1.52,1.98,k);
  if(u>T0)D.brillo(el(x-6,suelo[1]+52,li(30,150,k),li(8,22,k)),'#170b2b',.45*k); c00_butaca(D,x,y-re,s,11,g);
  // los clavos que saltan
  const r=rnd(5); for(let i=0;i<5;i++){ const q=u-T0+.05; if(q<0)break; const vx=(r()-.4)*420,vy=-160-r()*260,xx=b.x+vx*q,yy=Math.min(1040+r()*30,b.y+20+vy*q+900*q*q); D.g(`translate(${xx} ${yy}) rotate(${q*900*(r()-.5)})`,()=>{ D.l('M0 0V20',6); D.l('M0 0V20',3,'#c9ced8'); D.p(el(0,0,6,3),'#e4e8ee',2.4) }) }
  // el polvo del golpe
  const p=u-T1; if(p>0&&p<1.3){ const r=rnd(12); for(let i=0;i<14;i++){ const a=r()*3.14,d=(60+r()*170)*(1-Math.exp(-p*4)),z=(16+r()*26)*(.5+p); D.brillo(el(x+Math.cos(a)*d*1.35,suelo[1]+48-Math.sin(a)*d*.42,z,z*.62),'#caa58e',.6*(1-p/1.3)) } for(let i=0;i<9;i++){ const vx=(r()-.5)*520,yy=1052-Math.max(0,(260+r()*200)*p-980*p*p); D.v(el(x+vx*Math.min(p,.5),yy,9,8),'#fff3cf',3,2,2) } } }
// lo que entra por debajo: la luz roja del otro lado, y las sombras de los pies que la tapan y se alargan por la alfombra
function c00_sombra(D,k){ const Y=906, W=250; C.save(); C.beginPath(); C.moveTo(960-W,Y+2); C.lineTo(960+W,Y+2); C.lineTo(960+W*1.5,1160); C.lineTo(960-W*1.5,1160); C.closePath(); C.fillStyle=grad(0,Y,0,1150,[[0,`rgba(255,104,60,${.62*c01(k*3)})`],[.45,`rgba(255,84,52,${.26*c01(k*3)})`],[1,'rgba(255,84,52,0)']]); C.fill(); C.restore();
  C.save(); C.globalAlpha=c01(k*4); D.f(`M${960-W} ${Y-9}H${960+W}V${Y+4}H${960-W}z`,'#ff8a56'); C.restore();
  // tres figuras: los pies en la rendija y el cuerpo tendido hacia aquí, con los brazos hasta las rodillas
  [[-158,.86,.0],[8,1.08,.16],[166,.94,.08]].forEach(([x,l,d],i)=>{ const q=sv2(c01((k-d)/(1-d))); if(q<=0)return; const L=q*l*205, X=v=>960+(x+sn(.7,i)*3)*(1+v*.42), p=(u,v)=>`${n0(X(v)+u*(1+v*.55))} ${n0(Y+2+v*L)}`, a=Math.sin(i*2+tt*.9)*3; for(const f of[-15,15])D.f(`M${960+x+f-11} ${Y-10}h22v14h-22z`,'#0a0409');
    let s=`M${p(-25,0)}L${p(-6,0)}L${p(-3,.42)}L${p(3,.42)}L${p(6,0)}L${p(25,0)}L${p(22,.5)}L${p(24,.78)}Q${p(20,.84)} ${p(7,.84)}L${p(8,.87)}Q${p(20+a,.9)} ${p(15+a,.96)}Q${p(a,1.04)} ${p(-15+a,.96)}Q${p(-20+a,.9)} ${p(-8,.87)}L${p(-7,.84)}Q${p(-20,.84)} ${p(-24,.78)}L${p(-22,.5)}z`;
    for(const m of[-1,1]){ s+=`M${p(m*22,.8)}L${p(m*37,.62)}L${p(m*36,.34)}`; for(let j=0;j<4;j++)s+=`L${p(m*(38-j*4),.13+.03*Math.sin(j*2+i))}L${p(m*(34-j*4),.32)}`; s+=`L${p(m*24,.6)}z` } D.brillo(s,'#0a0409',.9) }); D.l(`M${960-W} ${Y-9}H${960+W}`,3) }
const n0=v=>Math.round(v*10)/10;
// tú, con la vela: lo que se oye está detrás
function c00_vela(E,t){ c00_fondo(E,[[1150,840,1,1.75],[960,330,.35,.6]],D=>{ const k=sv(t+.3,t+.6); gen(D,'dani',930,1480,4.1,{...c00_DA,vela:1,fijo:1,lid:.05,mx:-.92*k,my:-.05,ceja:-7,boca:'seria',gira:li(1,-5,k)}) }) }
// te miras las manos (se ven por el dorso: la palma, para ti)
function c00_sube(E,t){ const k=sv2((tt-t-.02)/.55), q=sn(23)*3; c00_fondo(E,[[960,680,1,1.6]],D=>{ gen(D,'dani',960,1610,4.5,{...c00_DA,fijo:1,lid:li(.02,.12,k),my:li(-.1,.6,k),mx:.42*Math.sin((tt-t)*7)*k,ceja:-8,boca:'o',gira:-2*k,br:[null,null]}); for(const m of[-1,1])manoAb5(D,960+m*330,li(1500,770,k)+q*m,1.12,{q:'dani',izq:m>0?1:0,pal:0,dobla:[.1,.06,.04,.06,.1].map(v=>v+.08*Math.abs(sn(5,m))),g:m*5}) },{post:()=>c00_luzP()}) }
// tus dos manos, a color, delante de la pantalla donde esas mismas manos acaban de abrir
function c00_tuyas(E,k){ PELI.cara(li(.1,.985,k),{fondo:()=>sala5({...E,cam:'pantalla',quien:[],velas:[],peli:()=>PELI.manos(0,{plano:4,u:1}),peliO:{sube:.3,tiembla:1}})}) }
