// 13 · Día 21: El espejo · la película se acerca a tu cama, el espejo en la almohada, el techo, el hombro, la barbilla, la boca… y ocho metros de cara. Después nadie dice nada, y un asiento que todavía está subiendo
capitulo(13, m=>{ const {P,E,en,tras,ini,fin,S,R}=m;
  const DA=c13_DA, BR=c13_BR, NO=c13_NO, ZZ=[0,0,1920], VV=[[960,930,.55,1.5]];
  const F=(plano,u,s)=>[()=>PELI.espejo(0,{plano,u}),{sube:PELI.sube.espejo[s],...(PELI.op.espejo(u,{plano,u},s)??{})}];
  const PE=(plano,u)=>peli(...F(plano,c01(u),1));                                               // la película a pantalla completa
  const VA=(plano,u,o={})=>{ const [f,p]=F(plano,c01(u),0); sala5({...E,cam:'pantalla',hora5:[0,5],velas:VV,quien:c13_DETRAS(),peli:f,peliO:p,...o}) };  // la misma, en la pantalla de la sala
  const ES=(k,cam,o={})=>[()=>cam5(cam,()=>espejoC5({k,dientes:0,sonrie:0,...o})),{sube:.09,ladea:o.lad??1}], EP=(k,cam,o)=>peli(...ES(k,cam,o));      // el espejo de la película: k, lo que asoma
  const EV=(k,cam,o,s={})=>{ const [f,p]=ES(k,cam,o); sala5({...E,cam:'pantalla',hora5:[0,5],velas:VV,quien:c13_DETRAS(),peli:f,peliO:{...p,sube:.22},...s}) };
  const PU=(c={},o={})=>sala5({...E,cam:'publico',hora5:[0,5],haz:.6,luzP:.95,velas:[[330,900,.6,1.2],[1380,900,.62,1.6]],quien:c13_Q(c),...o});
  const CA=(q,o,h={})=>sala5({...E,cam:'publico',f0:12,hora5:[0,5],haz:.45,luzP:1,quien:[],velas:[[960,690,.6,1.45]],gente:D=>c13_sentado(D,q,960,1270,3.3,o),...h});
  P(0,portadilla('Día 21','El espejo',0,D=>c13_portada(D),60),ZZ,[60,34,1800]); S(.1,'papel'); S(.5,'lapiz'); S(1.2,'lapiz');

  // ── p0 · se sientan los cuatro
  { const t=ini(0,-.1); P(t,()=>PU({},{haz:0,luzP:0,velas:[[620,960,1,1.4],[1330,960,1,1.4]]}),[60,60,1800],[110,90,1700]); S(t+.4,'crujido',{dur:.3,g:.5}); S(t+.9,'crujido',{dur:.25,g:.35}); R(t+.2,en(0,'y te vas diciendo')-.2,'LA SALA',4,77) }
  { const t=en(0,'Bruno, en una',-.05); P(t,()=>PU({bruno:{mx:.5,my:.5,lid:.3,boca:'triste'}},{haz:0,luzP:0,velas:[[c13_x('bruno')+150,900,1,1.3]]}),c13_en('bruno',900),c13_en('bruno',820)); S(t+.5,'crujido',{dur:.3,g:.4}) }
  { const t=en(0,'Noa a tu izquierda',-.05); P(t,()=>PU({dani:{mx:.6*(1-sv(t+1.2,t+1.6))},noa:{lid:.3,mx:-.2}},{haz:0,luzP:0,velas:[[1130,960,1,1.4],[1500,960,.7,1.2]]}),[900,300,1060],[1040,330,960]); S(t+1,'roce',{dur:.3,g:.3}) }
  { const t=en(0,'Notas el espejo',-.05); P(t,()=>c13_nota(E,t),[430,350,1080],[490,480,920]); S(t+.35,'toc',{g:.5}); S(t+1,'respira',{dur:.6,g:.4}) }
  { const t=en(0,'y te vas diciendo',-.05); P(t,()=>sala5({...E,cam:'pantalla',hora5:[0,2],peli:0,velas:[[960,930,1,1.8]],quien:c13_DETRAS()}),[230,230,1460],[330,300,1260]); S(t+.7,'crujido',{dur:.25,g:.3}) }
  { const t=en(0,'que solo lo has',-.05); P(t,()=>CA('dani',{...DA,lid:.15,boca:'aprieta',ceja:-2,mx:.85*sv(t+.15,t+.4)*(1-sv(t+1,t+1.25)),my:.05},{haz:0,luzP:0,velas:[[960,700,1,1.3]]}),[480,330,960],[530,360,860]); S(t+.7,'latido',{n:1,g:.5}) }
  { const t=en(0,'Arranca el',-.05); P(t,()=>cabina5({...E,cam:'ancho',dani:0,desc:0,reloj:[0,0],anda:sv(t+.15,t+.5),velas:[]}),[640,180,1180],[560,150,1320]); S(t+.12,'interruptor'); S(t+.3,'zumbido',{dur:en(1,'Se para',0)-t-.3,g:.7}) }
  { const t=en(0,'En la pantalla hay',-.05), z=en(0,'la tienda por dentro',-.35); P(t,()=>VA(0,.02+(tt-t)/9),[130,40,1660],[200,60,1520]); P(z,()=>PE(0,.3+(tt-z)/6),[60,34,1800],[110,62,1700]) }
  { const t=en(0,'Todo sube',-.05); P(t,()=>PU({dani:{lid:.08},noa:{lid:.12},bruno:{lid:.12}}),[720,250,1240],[790,290,1130]); S(t+.3,'respira',{dur:.8,g:.45}) }
  { const t=en(0,'Tu cama está cada',-.05), y=en(0,'está el espejo',-.05); P(t,()=>PE(1,.45*c01((tt-t)/(y-t))),[60,34,1800],[110,60,1700]); S(t+.3,'respira',{dur:1,g:.4});
    const w=en(0,'donde todavía',-.05); P(w,()=>tienda5({...E,cam:'almohada',que:'cruz',velas:[[1500,330,1,1.4],[760,420,.85,1.4]]}),[200,110,1540],[260,140,1420]); S(w+.3,'gota',{lejos:1,g:.3});
    P(y-.4,()=>PE(1,.45+.42*c01((tt-y+.4)/2)),[60,34,1800],[90,50,1740]); S(y+.1,'boom',{g:.45}) }
  { const t=ini(1,-1.15); P(t,()=>c13_mano(E,t),[450,420,1040],[480,440,980]); S(t+.2,'latido',{n:2,g:.7}) }

  // ── p1 · se para, se ladea, baja
  { const t=en(1,'Se para',-.05); P(t,()=>PE(1,.94),[90,50,1740],[60,170,1500]); S(t+.05,'crujido',{dur:.2,g:.25}) }
  { const t=en(1,'La imagen se',-.05); P(t,()=>EP(.05*c01((tt-t)/2),[0,0,1920],{lad:sv2(c01((tt-t-.15)/1.1))}),[60,34,1800],[60,34,1800]); S(t+.3,'zumbido',{dur:en(1,'Tú has dejado',0)-t-.3,g:.45,lejos:1}) }
  { const t=en(1,'igual que ladea',-.05); P(t,()=>PU({dani:{gira:9*sv(t+.25,t+1.2),lid:.06},noa:{gira:9*sv(t+.35,t+1.3),lid:.06}}),[930,330,860],[950,345,820]); S(t+.5,'roce',{dur:.3,g:.2}) }
  { const t=en(1,'y después empieza',-.05), z=en(1,'con muchísima',-.05); P(t,()=>EP(.06,c13_va([0,0,1920],[170,20,1580],sv2(c01((tt-t)/2.6)))),[60,34,1800],[60,34,1800]); P(z,()=>EV(.075,c13_va([170,20,1580],[230,20,1460],c01((tt-z)/1.6))),[260,50,1400],[330,70,1260]); S(t+.4,'respira',{dur:1,g:.4}) }
  { const t=en(1,'Primero se ve',-.05), z=en(1,'Luego un hombro',-.05), y=en(1,'Tú has dejado',-.05); P(t,()=>EP(tt<z?.09:li(.1,.2,sv2(c01((tt-z)/(y-z-.1)))),c13_va([230,20,1460],[330,10,1260],c01((tt-t)/(y-t)))),[60,34,1800],[60,34,1800]); S(z+.15,'latido',{n:1,g:.5}) }
  { const t=en(1,'Tú has dejado',-.05); P(t,()=>CA('dani',{...DA,fijo:1,lid:.01,boca:'seria',ceja:-9,mx:0,my:-.35,gira:0}),[470,320,980],[490,332,940]) }
  { const t=en(1,'Oyes crujir',-.05); P(t,()=>c13_enpie(E,t),c13_en('bruno',1240,-60),c13_en('bruno',1100,-60)); S(t+.15,'crujido',{dur:.7,g:1}); S(t+1.05,'golpecito',{g:.6}) }
  { const t=en(1,'y piensas que ya',-.05), z=en(1,'que se va a escapar',-.1); P(t,()=>EV(.215,[330,10,1260],{},{quien:c13_DETRAS().filter(q=>q[0]!=='bruno'),gente:D=>c13_brunoE(D,t)}),[560,130,1400],[830,210,1120]); P(z,()=>PU({},{quien:c13_Q().filter(q=>q[0]!=='bruno'),gente:D=>c13_pie(D,1,{animo:'susto',mx:0,my:-.35})}),c13_en('bruno',760,-190),c13_en('bruno',700,-190)); S(t+.3,'latido',{n:2,g:.8}); S(z+.4,'respira',{dur:.5,g:.5}) }
  { const t=en(1,'En el espejo',-.05), a=en(1,'por abajo',-.1), z=en(1,'Aparece una boca',-.05), y=en(1,'Está sonriendo',-.1), x=en(2,'Es Hugo',-.05);
    P(t,()=>EP(li(.215,.246,sv2(c01((tt-a)/1.1))),c13_va([360,0,1200],[420,-20,1100],c01((tt-t)/(z-t)))),[60,34,1800],[60,34,1800]); S(a+.5,'boom',{g:.35});
    P(z,()=>EP(li(.25,.48,sv2(c01((tt-z)/.8))),[540,-30,860],{dientes:sv2(c01((tt-y-.15)/1.1)),sonrie:sv2(c01((tt-y)/.9)),sonrisa:1}),[60,34,1800],[60,34,1800]); S(z+.1,'latido',{n:3,g:.9});
    const w=x-.95; P(w,()=>EP(li(.48,.68,sv2(c01((tt-w)/1.05))),c13_va([420,-20,1080],[380,-10,1160],c01((tt-w)/1.4)),{dientes:1,sonrie:1,sonrisa:1,lad:1-.8*c01((tt-w)/1.05)}),[60,34,1800],[60,34,1800]); S(x+.1,'boom',{g:.9}) }

  // ── p2 · es Hugo
  { const z=en(2,'Llena la pantalla',-.05);
    const y=en(2,'con su cara de',-.05); P(z,()=>VA(3,(tt-z)/9),[0,0,1920],[220,40,1480]); S(z,'zumbido',{dur:tras(2,'buena educación')-z+.3,g:.45,lejos:1});
    P(y,()=>PE(3,.3+(tt-y)/12),[60,34,1800],[150,90,1620]) }
  { const t=en(2,'Te mira desde',-.05); P(t,()=>VA(3,.6+(tt-t)/12,{quien:[],velas:[],gente:D=>c13_nuca(D)}),[230,60,1460],[300,70,1320]); S(t+.6,'respira',{dur:.8,g:.35}) }
  { const t=en(2,'con que te preguntó',-.05); P(t,()=>c13_dano(t,en(2,'si te habías',-.05)),[330,250,1260],[420,290,1100]); S(t+.2,'gota',{lejos:1,g:.5}) }
  { const t=en(2,'Y no parpadea',-.05); P(t,()=>PE(3,.8+(tt-t)/40),[520,190,880],[540,205,840]) }
  { const t=en(2,'La imagen no',-.05), z=en(2,'no lo ha hecho',-.05); P(t,()=>PU({dani:{lid:c13_par(t+.45,.02),ceja:-7},noa:{lid:c13_par(t+.95,.02),boca:'tiembla',ceja:-8}}),[880,320,960],[905,335,910]); P(z,()=>sala5({...E,cam:'alto',hora5:[0,6],velas:[[960,930,.4,1.4]],quien:c13_DETRAS(),peli:F(3,.5,0)[0],peliO:F(3,.5,0)[1]}),[0,0,1920],[110,40,1700]); S(z+.6,'respira',{dur:1,g:.35}) }
  { const t=en(2,'y ahora te das',-.05), z=en(2,'de que él tampoco',-.1); P(t,()=>CA('dani',{...DA,lid:.02,boca:tt<z?'seria':'o',ceja:li(-5,-12,sv(z,z+.3)),mx:.6*sv(z,z+.6),my:li(-.4,-.1,sv(z,z+.6)),gira:4*sv(z,z+.8)}),[470,320,980],[530,352,860]); S(z+.1,'latido',{n:2,g:.9}) }
  { const t=en(2,'Lo habías visto',-.05), z=en(2,'Lo habían visto',-.05), y=en(2,'Lo tomaron',-.05); P(t,()=>c13_miro(E),[490,260,970],[530,285,890]); P(z,()=>c13_seis(),[500,245,920],[530,262,860]); P(y,()=>c13_corro(),[130,220,1660],[420,330,1160]); S(y+.3,'masca',{g:.5}); S(y+1,'masca',{g:.4}) }

  // ── p3 · nadie dice nada
  { const t=ini(3,-1.05); P(t,()=>PU({dani:{lid:.02},noa:{lid:.03,boca:'seria'}}),[950,350,820],[970,361,780]) }
  { const t=en(3,'Bruno, Noa y tú',-.05), z=en(3,'los tres a la vez',-.1), y=en(3,'hacia la butaca',-.05), g=()=>sv2(c01((tt-t-.4)/(z-t))); P(t,()=>{ const k=g(); PU({dani:{lid:.02,mx:.95*k,my:-.35*(1-k),gira:7*k},noa:{lid:.03,mx:.95*k,my:-.35*(1-k),gira:7*k,boca:'seria'}},{quien:c13_Q({dani:{lid:.02,mx:.95*k,my:-.35*(1-k),gira:7*k},noa:{lid:.03,mx:.95*k,my:-.35*(1-k),gira:7*k,boca:'seria'}}).filter(q=>q[0]!=='hugo'&&q[0]!=='bruno'),gente:D=>c13_pie(D,1,{lid:.02,mx:.95*k,my:-.35*(1-k),gira:6*k,boca:'seria'})}) },[40,170,1590],[70,190,1540]);
    P(z,()=>c13_perfiles(E,z),[260,150,1400],[330,190,1260]) }
  const a0=en(3,'el asiento sube',.05), g0=en(3,'Hace un golpecito',.05), K=()=>c13_sube(tt,a0,g0);                      // el asiento: cuánto ha subido en cada instante, el mismo en los tres planos
  { const t=en(3,'Son butacas antiguas',-.05), z=en(3,'y tarda un',-.05); P(t,()=>c13_vacia(E,K()),[250,320,1400],[430,370,1120]); S(t+.9,'latido',{n:1,g:.4}); S(a0-.35,'latido',{n:1,g:.5});
    P(z,()=>PU({},{luzP:.8,quien:[...c13_Q({dani:{lid:.02,mx:.95,my:.15,gira:7},noa:{lid:.02,mx:.95,my:.3,gira:8,boca:'tiembla'}}).filter(q=>q[0]!=='hugo'&&q[0]!=='bruno'),{q:'hugo',f:12,b:-3,sube:K()}],gente:D=>c13_pie(D,1,{lid:.02,mx:.95,my:.1,gira:6,boca:'seria'})}),[850,370,1080],[1010,470,900]); S(z+.4,'respira',{dur:.8,g:.3}) }
  { const t=en(3,'Este está',-.05), y=en(3,'Y se apagan',-.05); P(t,()=>c13_vacia(E,K(),tt-g0),[400,330,1210],[450,350,1060]); S(t+.5,'latido',{n:2,g:.6}); S(g0,'golpecito',{g:1});
    const a=en(3,'se apagan',.02), M=c13_ojos(a); P(y,()=>{ const v=1-sv(a,a+.16); if(v>0)sala5({...E,cam:'publico',hora5:[0,7],quien:[...c13_Q({dani:{lid:.02,mx:.95,my:.15,gira:7},noa:{lid:.02,mx:.95,my:.3,gira:8,boca:'tiembla'}}).filter(q=>q[0]!=='hugo'&&q[0]!=='bruno'),{q:'hugo',f:12,b:-3,sube:1}],gente:D=>c13_pie(D,1,{lid:.02,mx:.95,my:.1,gira:6,boca:'seria'}),velas:[[620,960,v,1.4],[1330,960,v,1.4]],neg:1}); if(v<1){ C.fillStyle=`rgba(4,2,8,${1-v})`; C.fillRect(-300,-300,2600,1800) } M() },[60,60,1800],[110,130,1700]); S(a,'whoosh',{g:.35}); S(a+1.3,'respira',{dur:.6,g:.4}); S(a+2.5,'latido',{n:1,g:.6}) }
});
// ── lo de este capítulo ──
const c13_DA={cicatriz:1,llave:1,desp:.45,ojeras:.5}, c13_BR={casco:1,desp:.4,ojeras:.4}, c13_NO={desp:.45,ojeras:.5,chaqMarta:1};
const c13_va=(a,b,k)=>a.map((q,i)=>q+(b[i]-q)*k);
const c13_n=v=>v.toFixed(1), c13_som=(D,x,y,s)=>D.brillo(el(x,y,58*s,9*s),'#170b2b',.45);
// quién se sienta dónde. Desde la pantalla (izquierda y derecha cambiadas) y desde atrás
const c13_S={bruno:3,dani:-1,noa:-2,hugo:-3}, c13_x=q=>SALA5.publico(12,c13_S[q])[0];
const c13_en=(q,w,dy=0)=>{ const x=c13_x(q); return [Math.max(-90,Math.round(x-w/2)),Math.round(660-w*.24+dy),w] };
const c13_Q=(c={})=>[['bruno',12,3,{...c13_BR,lid:.14,boca:'seria',mx:0,my:-.35,...(c.bruno??{})}],['dani',12,-1,{...c13_DA,lid:.12,boca:'seria',mx:0,my:-.35,...(c.dani??{})}],['noa',12,-2,{...c13_NO,lid:.14,boca:'seria',mx:0,my:-.35,...(c.noa??{})}],['hugo',12,-3,{mx:0,my:-.25}]];
const c13_DETRAS=()=>[['bruno',12,3,{...c13_BR}],['dani',12,-1,{...c13_DA}],['noa',12,-2,{...c13_NO}],['hugo',12,-3,{}]];
// un parpadeo en el instante a
const c13_par=(a,l)=>{ const k=c01(1-Math.abs(tt-a)/.09); return li(l,1,k) };
// sentado en su butaca, de cerca
const c13_sentado=(D,q,x,y,s,o)=>{ butaca5(D,x,y,s,{num:12,pliega:0,parte:'sinBrazos'}); gen(D,q,x,y,s,{sentado:66,gira:sn(1.1)*1.2,...o}); butaca5(D,x,y,s,{parte:'brazos'}) };
const c13_marca=(D,x,y,w,h,g=0)=>D.g(`translate(${x} ${c13_n(y)}) rotate(${c13_n(g)})`,()=>{ D.brillo(rr(-w+10,-h+12,2*w,2*h,14),'#5a2a10',.22); D.brillo(`M${-w} ${h}V${-h}H${w}`,'#ffe0a0',.5,7); D.brillo(`M${w} ${-h}V${h}H${-w}`,'#5a2a10',.75,8); D.brillo(`M${-w-16} ${-h-26}Q${-w-2} ${-h-12} ${-w} ${-h}M${w+16} ${-h-26}Q${w+2} ${-h-12} ${w} ${-h}`,'#5a2a10',.6,5) });
const c13_tapada=(D,k,y,f)=>k>.6?D.clip(`M700 500H1100V${y+13}H972V1000H700z`,f):f();                                   // la mano tapa una esquina del bulto
// el espejo contra las costillas: la forma se nota debajo, y te lo tocas
const c13_nota=(E,t)=>sala5({...E,cam:'publico',hora5:[0,1],quien:[],velas:[[960,700,1,1.6]],gente:D=>{ const x=960,y=1230,s=3.3,k=sv(t+.15,t+.5),q=sn(1.6)*4; butaca5(D,x,y,s,{num:12,pliega:0,parte:'sinBrazos'}); gen(D,'dani',x,y,s,{...c13_DA,sentado:66,lid:.25,mx:.1,my:.7*(1-sv(t+1.3,t+1.6)),boca:'aprieta',ceja:-2,gira:0,br:[[98,64],aBr('dani',x,y+20*s,s,li(1130,1036,k),y-li(74,118,k)*s-q,1,24)],mano2:k>.4?'abierta':'puno',cicatriz:0}); butaca5(D,x,y,s,{parte:'brazos'}); c13_tapada(D,k,840,()=>c13_marca(D,x-24,y-128*s-q,96,74,2)) }});
// la mano, al pecho: sigue ahí
const c13_mano=(E,t)=>sala5({...E,cam:'publico',f0:12,hora5:[0,5],haz:.45,luzP:1,quien:[],velas:[[960,690,.6,1.45]],gente:D=>{ const x=960,y=1230,s=3.3,k=sv(t+.2,t+.42); c13_sentado(D,'dani',x,y,s,{...c13_DA,lid:.02,boca:'o',ceja:-11,mx:0,my:li(-.35,.5,sv(t+.45,t+.6)*(1-sv(t+.85,t+1))),gira:0,br:[[98,64],aBr('dani',x,y+20*s,s,li(1120,1034,k),y-li(80,116,k)*s,1,24)],mano2:k>.4?'abierta':'puno',cicatriz:0}); c13_tapada(D,k,848,()=>c13_marca(D,x-20,y-122*s,96,72,2)) }});
// Bruno de pie delante de su butaca; k 0–1 se levanta
const c13_pie=(D,k,o={})=>{ const [x,y,s]=SALA5.publico(12,3); gen(D,'bruno',x,y+14+(1-k)*74*s,s,{...c13_BR,lid:.05,boca:'o',ceja:-9,mx:0,my:-.35,br:[[104,62,10],[76,62,-10]],mano1:'abierta',mano2:'abierta',...o}) };
const c13_enpie=(E,t)=>{ const k=sv(t+.12,t+.95); sala5({...E,cam:'publico',hora5:[0,5],haz:.6,luzP:.95,velas:[[330,800,.65,1.4]],quien:[...c13_Q().filter(q=>q[0]!=='bruno'),{q:'bruno',f:12,b:3,sube:sv(t+.7,t+1.5)}],gente:D=>c13_pie(D,k) }) };
// lo mismo desde atrás: Bruno de pie contra la pantalla
const c13_brunoE=(D,t)=>{ const [x,y,s]=SALA5.asiento(12,3); genE(D,'bruno',x,y+30,s*1.02,{...c13_BR,gira:sn(1.2)*1.5,br:[[104,62,10],[76,62,-10]]}) };
// tu nuca, y la cara encima
const c13_nuca=D=>{ genE(D,'dani',960,1330,2.35,{...c13_DA,sentado:66,gira:-2+sn(.7)}) };
// ── lo que ya habías visto ──
const c13_dano=(t,z)=>sala5({hora:'verde',tienda:0,barric:0,filas:0,cruces:0,hora5:[22,6],cam:'publico',quien:[],velas:[[960,560,1,1.6]],gente:D=>{ const y=1290,s=3.3,X=1190; c13_som(D,770,y,s); gen(D,'dani',770,y,s,{mx:.85,my:-.05,lid:.1,gira:4,ceja:-5,boca:'seria'}); c13_som(D,X,y,s); gen(D,'hugo',X,y,s,{mx:-.85,my:.05,gira:-6,habla:.6,br:[aBr('hugo',X,y,s,X-66*s,y-112*s,0,26),[80,66,8]],mano1:'abierta'}) }});
const c13_miro=E=>tienda5({...E,cam:'ancho',quien:[],velas:[[900,860,1,1.8]],gente:D=>tumba5(D,'hugo',1470,1010,4.1,{apoya:1,fijo:1,lid:0,mx:-.45,my:.1})});
const c13_seis=()=>sala5({hora:'vela',barric:12,filas:0,cam:'publico',quien:[],hora5:[21,0],velas:[[960,700,1,1.35]],gente:D=>gen(D,'hugo',960,1330,3,{gorro:1,sonrie:1,mx:0,my:.05,gira:0})});
const c13_come=(q,x,y,s,f)=>{ const k=.5+.5*Math.sin(tt*3+f); return {br:[aBr(q,x,y,s,x-34*s,y-62*s,0,26),aBr(q,x,y,s,x+li(40,16,k)*s,y-li(74,122,k)*s,1,24)],mano2:'puno',recto2:1,obj2:D=>{ D.v('M-13 -4L13 -8L4 -36z','#e8b84a',3,2,3); D.v(el(1,-14,4,3.4),'#b83a2a',1.8,1,1) },my:.4*(1-k),boca:Math.sin(tt*12+f)>0?'o':'seria',lid:.2} };
const c13_corro=()=>sala5({hora:'verde',tienda:0,barric:0,filas:0,cruces:0,hora5:[22,20],cam:'publico',quien:[],velas:[[960,900,1,1.7]],gente:D=>{ [['teo',470,1030,2],['noa',705,985,2],['bruno',955,965,2.02],['dani',1190,975,2],['hugo',1405,995,2],['marta',1625,1040,2]].forEach(([q,x,y,s],i)=>{ D.brillo(el(x,y+4,130,18),'#170b2b',.45); const Y=y-74*s*0; gen(D,q,x,Y,s,{sentado:'suelo',gira:q==='hugo'?0:sn(1,i)*2,...(q==='hugo'?{br:[aBr(q,x,y,s,x-34*s,y-62*s,0,26),aBr(q,x,y,s,x+34*s,y-62*s,1,26)],my:.1,sonrie:1}:c13_come(q,x,y,s,i*1.9))}) }) }});
// ── los tres, de perfil, uno detrás de otro ──
const c13_perfiles=(E,t)=>sala5({...E,cam:'publico',f0:12,hora5:[0,7],haz:.5,luzP:.9,quien:[],velas:[[960,760,.6,1.8]],gente:D=>{ const k=sv2(c01((tt-t)/2.2)); [['bruno',480,1330,3.05,{...c13_BR,lid:.03}],['dani',900,1370,3.2,{...c13_DA,lid:.03}],['noa',1300,1330,3.25,{...c13_NO,lid:.03}]].forEach(([q,x,y,s,o])=>fig(D,q,x,y,s,{boca:'seria',ceja:-6,mx:.6,my:li(-.3,.25,k),cab:li(-7,7,k),...o})) }});
// ── el asiento que sube solo: la butaca de Hugo (la 159), al lado de Noa ──
const c13_sube=(t,a,g)=>t<a?0:t<g?.82*Math.pow((t-a)/(g-a),1.1):Math.min(1,.82+(t-g)*2.6);
const c13_vacia=(E,k,u=-1)=>sala5({...E,cam:'publico',f0:12,hora5:[0,7],haz:.4,luzP:.8,quien:[],velas:[[1010,760,.9,1.5]],gente:D=>{ const s=4.6,y=1190,w=124*s,b=u>0&&u<.25?Math.sin(u*60)*5*(1-u/.25):0; for(const m of[-1,1])butaca5(D,960+m*w,y,s,{num:159-m,pliega:m<0?0:1,parte:'sinBrazos'}); gen(D,'noa',960-w,y,s,{...c13_NO,sentado:66,fijo:1,gira:0}); butaca5(D,960,y+b,s,{num:159,pliega:k,parte:'sinBrazos'}); for(const m of[-1,0,1])butaca5(D,960+m*w,y,s,{parte:'brazos'});
  if(u>0&&u<.3)for(const m of[-1,1])for(let i=0;i<3;i++)D.l(`M${960+m*(236+u*60)} ${c13_n(730+i*46)}l${m*40} ${-16+i*14}`,8,'#fff0d0') }});
// a oscuras: los ojos de los tres, que parpadean. Y otros dos, que no
const c13_ojos=a=>()=>{ const u=tt-a; if(u<.7)return; const D=Pintor('color'), par=(x,y,r,k,l,mx)=>{ if(k<=0)return; for(const m of[-1,1]){ const X=x+m*r*1.42; if(l>.8){ D.brillo(`M${X-r} ${y}q${r} ${r*.6} ${2*r} 0`,'#cfc4d8',.7*k,4); continue } D.brillo(el(X,y,r,r*.9),'#e6dfec',.9*k); D.brillo(el(X+mx*r*.5,y+r*.1,r*.36,r*.38),'#07040c',k) } };
  const pe=t0=>c01(1-Math.abs(u-t0)/.09); par(196,626,27,sv(a+.7,a+.95),pe(1.9),.9); par(1255,695,25,sv(a+.9,a+1.15),pe(2.3),.9); par(1486,707,25,sv(a+1.05,a+1.3),pe(2.05),.9); par(1690,520,27,.9*sv2(c01((u-1.8)/.7)),0,0) };
// ── el diario ──
const c13_portada=D=>{ const R='#b3261e'; D.g('translate(1420 560) rotate(3)',()=>{ D.l('M-270 -210H270V210H-270zM-236 -176H236V176H-236z',8); D.l('M-190 120L-60 -150M-150 130L-10 -160',4); if(tt>1.2)D.t(60,80,220,'?',R,0,'text-anchor="middle"') }); D.l('M1130 880H1710',6); for(let i=0;i<4;i++){ const x=360+i*120+(i===3?70:0); D.l(`M${x-40} 860V770Q${x} 746 ${x+40} 770V860M${x-52} 900V830M${x+52} 900V830M${x-46} 862H${x+46}`,6) } D.l('M320 920H880',5) };
