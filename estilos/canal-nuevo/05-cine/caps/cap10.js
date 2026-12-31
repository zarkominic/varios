// 10 · Día 16: La cabina. La película de Marta; se le quita el sitio con una llave; el corro de manos a oscuras… y la vela: Noa tiene agarrada la mano de Hugo.
// Lo que tiene que quedar clavado antes de la oscuridad: Noa – MARTA – Hugo. Y la manga amarilla en la mano de Noa, con el mismo encuadre que luego la blanca.
capitulo(10, m=>{ const {P,E,en,tras,ini,fin,S,R}=m;
  const DA=c10_DA, BR=c10_BR, NO=c10_NO, MA=c10_MA, ZZ=[0,0,1920];
  const EA={...E}, MO={noa:NO,marta:{...MA},bruno:BR,dani:DA};
  const PM=(a,b,t,d)=>peli(()=>PELI.marta(li(a,b,c01((tt-t)/d))),{sube:PELI.sube.marta[1]});
  const CO=(o={},velas)=>corro5({...EA,que:'manos',hora5:[2,58],o:MO,...(velas?{velas}:{}),...o});
  const NE=(g,foco)=>negro(()=>sala5({...EA,cam:'publico',quien:[],hora:'negro',gente:g}),{foco});
  const SA=(g,velas,o={})=>sala5({...EA,cam:'publico',quien:[],velas:velas??[[960,960,1,1.7]],gente:g,...o});
  const CA=(o={},g)=>cabina5({...EA,cam:'ancho',reloj:[3,6],anda:0,dani:0,hora:'vela',gente:g,...o});

  P(0,portadilla('Día 16','La cabina',0,D=>c10_portada(D),40),ZZ,[60,34,1800]); S(.1,'papel'); S(.5,'lapiz'); S(1.3,'lapiz',{g:.7});

  // ── p0 · la siguiente es Marta
  { const t=ini(0,-.1); P(t,()=>sala5({...EA,cam:'pantalla',quien:[['noa',12,-2,NO],['marta',12,-1,{...MA}],['dani',12,1,DA],['hugo',12,2],['bruno',12,3,BR]],peli:()=>PELI.marta(.02+.05*c01((tt-t)/2)),peliO:{sube:PELI.sube.marta[0]}}),[60,34,1800],[260,60,1400]); S(t,'zumbido',{dur:1.8,g:.5}); R(t+.2,t+3.54,'LA SALA',5,122) }
  { const t=en(0,'En la pantalla está',-.05); P(t,()=>SA(D=>gen(D,'marta',960,1680,4.7,{...MA,fijo:1,lid:.02,mx:0,my:-.35,boca:sv(t+.7,t+1)>.5?'o':'seria',ceja:-9,gira:sn(1)*1.2}),[[960,420,1,2.2]]),[380,130,1180],[450,180,1040]); S(t+.1,'zumbido',{dur:1.2,g:.35}); S(t+.7,'respira',{dur:.5,g:.8}) }
  { const t=en(0,'de pie encima',-.05); P(t,()=>PM(.05,.2,t,3),[90,66,1700],[330,100,1300]); S(t,'zumbido',{dur:2.6,g:.6}); S(t+1.2,'metal',{g:.25}) }
  { const t=en(0,'con una vela',-.05); P(t,()=>PM(.2,.27,t,2),[470,120,760],[500,140,640]); S(t,'zumbido',{dur:1.6,g:.5}); S(t+1.1,'respira',{dur:.8,g:.4}) }
  { const t=en(0,'y empuja con',-.05); P(t,()=>PM(.56,.84,t,2.6),[210,-30,1240],[330,-50,960]); S(t+.3,'crujido',{dur:.7}); S(t+1.4,'crujido',{dur:.6,g:.8}) }
  { const t=en(0,'El reloj de pared',-.05); P(t,()=>peli(()=>reloj5C({h:3,m:0,s0:t}),{sube:.3}),[330,130,1260],[430,190,1060]); [.2,1.2].forEach(x=>S(t+x,'tic')) }
  { const t=en(0,'Llevas un mes',-.05), z=en(0,'y no sabías',-.05); P(t,()=>CA({reloj:[11,20],torre:0,trampa:0,velas:[[li(760,650,sv(z,z+.9)),li(720,360,sv(z,z+.9)),1,1.6]]},D=>{ const k=sv(z-.2,z+.4); gen(D,'dani',840,1080,2.15,{...DA,vela:1,velaM:2,mx:li(.3,-.7,k),my:li(.1,-1,k),gira:-9*k,boca:k>.6?'o':'seria',ceja:-7*k}) }),[60,34,1800],[385,-50,560]); S(t+.4,'golpecito',{g:.4}); S(z+.4,'pop',{g:.4}); S(z+1.1,'crujido',{dur:.5,g:.5}) }
  { const t=en(0,'Antes de salir',-.05); P(t,()=>PM(.3,.52,t,2.9),[440,110,620],[490,150,460]); S(t,'zumbido',{dur:2.4,g:.5}); S(t+.8,'roce',{dur:.8,g:.3}) }
  { const t=en(0,'Noa los lee',-.05), z=en(0,'y no lo traduce',-.05); P(t,()=>SA(D=>gen(D,'noa',960,1680,4.7,{...NO,fijo:1,lid:li(.02,.3,sv(z,z+.3)),mx:-.5*sv(z,z+.3),my:li(-.3,.6,sv(z,z+.4)),boca:tt<z?(Math.sin((tt-t)*9)>.2?'o':'seria'):'seria',ceja:li(-2,-9,sv(z,z+.3))}),[[960,440,1,2.2]]),[400,170,1100],[470,230,960]); S(t+.3,'zumbido',{dur:1,g:.3}); S(z+.5,'latido',{n:2}) }
  { const t=en(0,'Hay que pedírselo',-.05); P(t,()=>SA(D=>{ const k=Math.max(0,Math.sin((tt-t)*5)); gen(D,'noa',1270,1310,3,{...NO,mx:.4,my:.75,lid:.3,boca:'seria',ceja:-8,gira:4}); fig(D,'dani',680,1330,3,{...DA,habla:tt<t+1.7?.7:0,m1:[86+6*k,-88-6*k],m2:[46,-20],mano1:'plana',mx:.5,ceja:-6,tor:5}) },[[960,900,1,1.9]]),[290,290,1360],[360,340,1200]); S(t+.3,'pop',{g:.3}); S(t+1.1,'pop',{g:.35}) }
  { const t=en(0,'Dice me ha dicho',-.05); P(t,()=>SA(D=>{ gen(D,'marta',640,1290,2.95,{...MA,mx:.75,my:-.05,lid:.02,fijo:1,boca:'seria',ceja:-9,gira:3}); gen(D,'noa',1230,1310,3.05,{...NO,mx:-.35,my:.25,lid:.12,habla:tt<fin(0)?.7:0,ceja:-9,gira:-2}) },[[950,900,1,1.9]]),[300,270,1320],[400,340,1140]); S(t+.5,'respira',{dur:.5,g:.4}); S(tras(0,'se puede salir',-.2),'boom',{g:.6}) }

  // ── p1 · quitarle el sitio
  { const t=ini(1,-.1); P(t,()=>corro5({...EA,que:'butaca',vacia:1,quien:[],hora5:[11,10],velas:[[960,700,1,1.4]]}),[360,330,1200],[520,440,880]); S(t+.4,'crujido',{dur:.5,g:.5}); S(t+1.4,'gota',{lejos:1,g:.35}) }
  { const t=en(1,'Esta vez lo',-.05); P(t,hoja(D=>c10_sitio(D,t,en(1,'quitarle el sitio',-.1))),[60,34,1800],[260,90,1460]); S(t,'papel'); S(t+.35,'lapiz'); S(t+1,'lapiz'); S(en(1,'quitarle el sitio'),'raya',{dur:.4}) }
  { const t=en(1,'Cierras la cabina',-.05); P(t,()=>llaveCu5({donde:'cerradura',k:c01((tt-t)/1.5)}),[390,110,1140],[500,150,900]); S(t+.4,'metal',{g:.5}); S(t+1.25,'cerrojo') }
  { const t=en(1,'y te cuelgas',-.05), z=en(1,'por dentro de',-.1); P(t,()=>llaveCu5({k:tt<z?.5*c01((tt-t)/(z-t)):.5+.5*c01((tt-z)/1.1)}),[230,60,1460],[330,130,1260]); S(t+.4,'metal',{g:.35}); S(z+.5,'roce',{dur:.4}) }
  { const t=en(1,'donde la notas',-.05); P(t,()=>SA(D=>gen(D,'dani',960,1480,4,{...DA,llave:0,lid:.35,my:.6,mx:.1,boca:'seria',ceja:-3,br:[[96,62],aBr('dani',960,1480,4,960+10*4,1480-138*4,1,20)],mano2:'puno'}),[[1080,900,1,1.7]]),[330,340,1260],[420,400,1080]); S(t+.4,'latido',{n:3}) }
  { const t=en(1,'Después se sientan',-.05); P(t,()=>CO({},[[792,800,1,1.2],[960,790,1,1.3],[1128,800,1,1.2]]),[60,34,1800],[210,170,1560]); S(t+.3,'roce',{dur:.6,g:.5}); S(t+1.4,'roce',{dur:.4,g:.4}) }
  { const t=en(1,'y se dan la mano',-.05); P(t,()=>manosC5({quien:'bruno',a:'dani'}),[260,150,1400],[360,210,1200]); S(t+.15,'golpecito',{g:.6}) }
  { const t=en(1,'Marta se pone en',-.05), z=en(1,'entre Noa y',.1); P(t,()=>{ const k=sv2(c01((tt-z)/.9)); camara10(k,()=>CO()) },[60,34,1800],[100,56,1720]); S(t+1.1,'toc',{g:.45}); S(z+1.1,'toc',{g:.45}) }
  { const t=en(1,'Noa le dice',-.05); P(t,()=>c10_dos(EA,t,tt<en(1,'aunque se hunda')+1.2?1:0,0),[320,290,1300],[390,340,1150]); S(t+.4,'respira',{dur:.5,g:.4}) }
  { const t=en(1,'aunque se hunda',-.05); P(t,()=>manosC5({quien:'marta'}),[460,250,1000],[500,275,920]); S(t+.3,'crujido',{dur:.5,g:.7}); S(t+1.1,'latido',{n:2,g:.7}) }
  { const t=en(1,'Marta dice que ya',-.05); P(t,()=>SA(D=>gen(D,'marta',960,1650,4.6,{...MA,mx:-.45,my:.05,lid:.1,habla:tt<fin(1)-.2?.55:0,boca:tt<fin(1)-.2?undefined:'risa',ceja:4,gira:-3+sn(1.1)}),[[900,930,1,1.9]],{hora5:[2,59]}),[390,180,1140],[470,240,980]); S(t+1.2,'risa',{g:.25}); S(t+2.1,'respira',{dur:.5,g:.3}) }

  // ── p2 · a las tres
  { const t=ini(2,-.7); P(t,()=>reloj5C({h:3,m:0,s0:t}),[170,75,1580],[260,120,1400]); S(t+.65,'campana',{g:.5}); S(t+.15,'tic') }
  { const t=en(2,'se apagan las velas',-.05); P(t,()=>velaB5({n:3,soplo:c01((tt-t)/1.1)}),[160,200,1560],[230,240,1420]); S(t+.35,'vapor') }
  { const t=en(2,'y nadie se mueve',-.05); P(t,()=>negro(()=>CO({hora:'negro',llama:0}),{foco:[960,820,1500]}),[160,120,1600],[250,190,1420]); S(t+.4,'viento',{dur:1,g:.3}) }
  { const t=en(2,'En la oscuridad notas',-.05); P(t,()=>negro(()=>manosC5({quien:'bruno',a:'dani',hora:'negro',g:-3+1.4*Math.sin((tt-t)*9)}),{foco:[960,600,900]}),[260,130,1400],[340,190,1240]); S(t+.5,'respira',{dur:.8,g:.5}); S(t+1.6,'latido',{n:2}) }
  { const t=en(2,'y a tu izquierda',-.05); P(t,()=>negro(()=>manosC5({quien:'dani',a:'noa',hora:'negro',g:-3+Math.sin((tt-t)*14)}),{foco:[960,600,800]}),[380,230,1100],[440,270,980]); S(t+.4,'roce',{dur:.4,g:.6}); S(t+1.4,'crujido',{dur:.3,g:.5}) }
  { const t=en(2,'Están todos',-.1); P(t,()=>NE(D=>gen(D,'dani',960,1690,4.7,{...DA,fijo:1,lid:.02,mx:.7*Math.sin((tt-t)*3),my:0,habla:tt<t+1?.8:0,ceja:-7}),[960,640,760]),[380,140,1180],[440,190,1060]); S(t+.1,'latido',{n:2,g:.6}) }
  { const t=en(2,'Y van contestando',-.05); P(t,()=>negro(()=>CO({hora:'negro',llama:0}),{foco:[960,820,1400]}),[330,360,1260],[410,410,1120]); S(t+.3,'respira',{dur:.5,g:.4}) }
  { const t=en(2,'primero Noa',-.05); P(t,()=>NE(D=>gen(D,'noa',960,1690,4.8,{...NO,fijo:1,lid:.03,mx:.3,habla:tt<t+.7?.8:0,ceja:-6}),[960,640,700]),[400,150,1120],[430,175,1060]); S(t+.05,'pop',{g:.25}) }
  { const t=en(2,'luego Bruno',-.05); P(t,()=>NE(D=>gen(D,'bruno',960,1640,4.2,{...BR,fijo:1,lid:.03,mx:-.3,habla:tt<t+.7?.8:0,ceja:-6}),[960,640,740]),[430,170,1080],[460,195,1020]); S(t+.05,'pop',{g:.25}) }
  { const t=en(2,'luego Hugo',-.05); P(t,()=>NE(D=>gen(D,'hugo',960,1690,4.7,{mx:0,my:0,habla:tt<t+.7?.8:0}),[960,640,700]),[400,150,1120],[430,175,1060]); S(t+.05,'pop',{g:.25}) }
  { const t=en(2,'y Marta dice que',-.05); P(t,()=>c10_hueco(EA,t),[60,60,1780],[140,105,1620]); S(t+.4,'viento',{dur:1.2,g:.35}); S(t+1.7,'gota',{lejos:1,g:.4}) }
  { const t=en(2,'El mechero falla',-.1), z=en(2,'y por fin se enciende',-.05), c=[t+.12,t+.55,t+.98,z]; P(t,()=>c10_clic(c,z),[330,60,1300],[420,130,1060]); c.forEach(x=>S(x,'interruptor')); S(z+.1,'vapor',{g:.6}) }
  { const t=en(2,'El corro sigue',-.05); P(t,()=>corro5({...EA,que:'manos',falta:1,sinGorro:1,hora5:[3,1],o:{...MO,noa:{...NO,mx:.4,lid:.02},hugo:{mx:0}},llama:sv(t-.2,t+.3),gente:D=>chaqueta5(D,800,912,1.5)}),[60,60,1780],[230,250,1460]); S(t+.4,'boom',{g:.35}) }
  { const t=en(2,'Noa está agarrada',-.05), z=en(2,'a la mano de Hugo',-.1); P(t,()=>manosC5({quien:'hugo'}),[110,250,980],[830,250,980]); S(t+.3,'latido',{n:2}); S(z+.35,'boom',{g:.9}) }
  { const t=en(2,'Y los dos miran',-.05); P(t,()=>c10_miran(EA,t),[180,240,1560],[300,385,1300]); R(t+.5,t+6.2,'LA SALA',4,122); S(t+.5,'viento',{dur:1.4,g:.35}); S(t+1.3,'gota',{lejos:1,g:.4}) }

  // ── p3 · la torre de latas
  { const t=ini(3,-.1); P(t,()=>llaveCu5({k:1-.5*sv(t+.35,t+1.2)}),[300,100,1320],[230,40,1460]); S(t+.5,'roce',{dur:.4}); S(t+1.1,'metal',{g:.5}) }
  { const t=en(3,'Subes a la cabina',-.05), z=en(3,'abres',-.05); P(t,()=>llaveCu5({donde:'cerradura',k:c01((tt-z+.45)/1.1)}),[500,150,900],[570,190,760]); S(t+.15,'golpecito',{g:.4}); S(t+.5,'golpecito',{g:.45}); S(z+.3,'cerrojo') }
  { const t=en(3,'y arriba está',-.05); P(t,()=>CA({torre:1,velas:[[640,330,1,1.2]]}),[330,-70,700],[395,-45,520]); S(t+.4,'crujido',{dur:.5,g:.5}) }
  { const t=en(3,'y debajo una torre',-.05); P(t,()=>CA({torre:1,velas:[[640,880,1,1.25]]}),[330,480,980],[385,598,780]); S(t+.5,'metal',{g:.4}); S(t+1.4,'boom',{g:.4}) }
  { const t=en(3,'Has cerrado con llave',-.05); P(t,()=>CA({torre:1,velas:[[960,900,1,1.8]]},D=>gen(D,'dani',1040,1480,3.7,{...DA,llave:1,fijo:1,lid:.12,mx:-.75*(1-sv(t+1.3,t+1.8)),my:li(.1,.8,sv(t+1.3,t+1.8)),ceja:-9,boca:'seria',br:[[92,60],aBr('dani',1040,1480,3.7,1040+10*3.7,1480-138*3.7,1,20)],mano2:'puno'})),[360,310,1300],[480,370,1120]); S(t+.4,'latido',{n:2}); S(t+1.8,'respira',{dur:.8,g:.5}) }
  { const t=en(3,'y la has dejado sola',-.05); P(t,()=>c10_sola(EA,t),[660,-1350,1120],[330,-1500,1760]); S(t+.3,'viento',{dur:1.8,g:.45}) }
  { const t=en(3,'Bajas',-.05); P(t,()=>sala5({...EA,cam:'alto',marco:1,quien:[],velas:[[960,600,1,.7]],gente:D=>{ gen(D,'hugo',1060,664,.52,{sentado:'suelo',mx:-.5}); gen(D,'bruno',870,664,.52,{sentado:'suelo',...BR,mx:.3,my:.4}); gen(D,'noa',968,700,.56,{sentado:'suelo',...NO,my:.9,lid:.3}); velaC5(D,965,640,.5,{k:.3}) }}),[430,330,1060],[590,420,740]); S(t+.1,'golpecito',{g:.4}); S(t+.5,'golpecito',{g:.35}) }
  { const t=en(3,'mirándose la palma',-.05); P(t,()=>c10_mira(EA,t),[230,150,1500],[430,270,1130]); S(t+.6,'crujido',{dur:.4,g:.35}); S(t+1.9,'respira',{dur:.8,g:.5}) }
  { const t=en(3,'Yo no la solté',-.05); P(t,()=>c10_palma(EA,t),[290,170,1340],[370,205,1180]); S(t+.4,'latido',{n:2}) }
  { const t=en(3,'En ningún momento',-.05); P(t,()=>SA(D=>gen(D,'noa',960,1960,6.2,{...NO,fijo:1,lid:.2,mx:.1,my:.7,agua:.8,brilla:1,habla:tt<tras(3,'tener una mano',0)?.7:0,ceja:-9}),[[1120,1000,1,1.8]]),[470,170,980],[530,215,860]); S(t+.3,'respira',{dur:.5,g:.4}); S(tras(3,'tener una mano',-.1),'boom',{g:.5}) }
  { const t=en(3,'Luego levanta',-.05); P(t,()=>SA(D=>{ const k=sv(t+.15,t+.7); chaqueta5(D,1290,1010,2.2); gen(D,'noa',960,1330,3.1,{...NO,fijo:1,mx:0,my:li(.9,0,k),lid:li(.4,.02,k),ceja:-10,boca:'seria',gira:li(6,0,k)}) },[[700,900,1,1.8]]),[330,250,1260],[420,290,1080]); S(t+.35,'pop',{g:.3}) }
  { const t=en(3,'y pregunta la única',-.05); P(t,()=>SA(D=>{ [['bruno',470,BR,.6],['dani',960,DA,.1],['hugo',1440,{},-.6]].forEach(([q,x,o,mx])=>gen(D,q,x,1330,2.95,{...o,mx,my:.35,...(q==='hugo'?{}:{lid:.06,boca:'seria',ceja:-6}),llave:q==='dani'?1:undefined})) },[[960,980,1,2.1]]),[190,250,1540],[270,300,1380]); S(t+.4,'gota',{lejos:1,g:.4}) }
  { const t=en(3,'Me ha dicho',-.08); P(t,()=>SA(D=>gen(D,'noa',960,2050,6.8,{...NO,fijo:1,lid:0,mx:0,my:0,habla:tt<t+.8?.8:0,ceja:-11}),[[960,1010,1,1.9]]),[500,190,920],[530,210,860]); S(t+.9,'latido',{n:1}) }
  { const t=en(3,'Quién se lo',-.05); P(t,()=>c10_fin(EA,t),[400,390,1100],[60,34,1800]); S(t+1,'boom',{g:.7}); S(t+1.8,'viento',{dur:1.6,g:.4}) }
});
// ── lo de este capítulo ──
// la cámara que pasa de Noa y Marta a Marta y Hugo
function camara10(k,f){ const [x,y,w]=[li(290,690,k),li(480,462,k),760], z=1800/w, V0=V; C.save(); C.translate(60,34); C.scale(z,z); C.translate(-x,-y); V=[x,y,w,w*9/16]; try{ f() }finally{ V=V0; C.restore() } }
const c10_DA={cicatriz:1,desp:.45,ojeras:.4}, c10_BR={casco:1,desp:.4,ojeras:.35}, c10_NO={desp:.4,ojeras:.35}, c10_MA={desp:.35,ojeras:.3,chaq:1};
function c10_portada(D){ const R='#b3261e'; D.l('M1130 300H1620',8); D.v('M1300 292h170v18h-170z','#efe6cf',5); for(let i=0;i<9;i++)D.l(`M${1290+(i%3)*7} ${852-i*46}h190v-40h-190z`,5); D.l('M1385 440V400M1385 400l-26 30M1385 400l26 30',7,R); D.l('M1080 860H1660',7) }
// quitarle el sitio: la cabina, la trampilla… y tachado
function c10_sitio(D,t,z){ const T=D.T,R='#b3261e'; dibuja(D,t+.05,.9,20,()=>{ D.l('M620 300H1300V860H620z',8); D.v('M880 288h180v24h-180z','#efe6cf',5); for(let i=0;i<7;i++)D.l(`M885 ${852-i*46}h170v-40h-170z`,5); D.l('M1230 860V600h70',6) }); escribe(D,640,240,92,'la cabina',T,-2,t+.25,.35); escribe(D,680,600,72,'aquí',R,-4,t+.9,.2); trazo(D,'M810 560Q880 520 896 400',6,R,t+1.05,.15); trazo(D,'M896 400l-26 24M896 400l22 28',6,R,t+1.18,.1); trazo(D,'M560 250L1360 910',16,R,z,.28); trazo(D,'M1360 250L560 910',16,R,z+.25,.28) }
// Noa y Marta, de la mano
function c10_dos(E,t,h){ sala5({...E,cam:'publico',quien:[],velas:[[960,980,1,2]],hora5:[2,59],gente:D=>{ gen(D,'noa',690,1300,3,{...c10_NO,mx:.75,my:.05,habla:h?.75:0,ceja:-8,gira:3,br:[[96,62],aBr('noa',690,1300,3,945,925,1,18)],mano2:'puno'}); gen(D,'marta',1210,1290,2.95,{...c10_MA,mx:-.7,my:.05,lid:.1,ceja:2,boca:'seria',gira:-3,br:[aBr('marta',1210,1290,2.95,960,925,0,18),[84,62]],mano1:'puno'}) }}) }
// «y Marta dice que sí, que aquí está»: se ve a Noa, que respira. A su lado, donde suena la voz, nada
function c10_hueco(E,t){ negro(()=>sala5({...E,cam:'publico',quien:[],hora:'negro',gente:D=>gen(D,'noa',560,1370,3.5,{...c10_NO,mx:.95,my:0,lid:li(.03,.3,sv(t+1.2,t+1.7)),fijo:1,ceja:li(-8,2,sv(t+1,t+1.5)),boca:tt>t+1.3?'risa':'seria',br:[[98,62],[24,96]],mano2:'puno',gira:3})}),{foco:[600,680,560]}) }
// clic, clic, clic… y la llama
function c10_clic(c,z){ const k=tt>z?c01((tt-z)/.25):0, ap=Math.sin(tt*2.1)*5, X=768,Y=418+ap, dib=D=>D.g('rotate(-3 960 540)',()=>c10_mechero(D,ap,c,k)); if(!k){ negro(()=>manosC5({quien:'bruno',a:'dani',hora:'negro',gente:dib}),{foco:[860,520,900]}); for(const x of c){ const d=tt-x; if(d>0&&d<.14){ const q=1-d/.14; halo(X,Y,330,'255,214,140',.6*q); const D=Pintor('color'); for(let i=0;i<11;i++){ const a=-2.9+i*.26,r=60+(i*37)%90; D.l(`M${X+Math.cos(a)*r*.35} ${Y+Math.sin(a)*r*.35}L${X+Math.cos(a)*r} ${Y+Math.sin(a)*r}`,5,'#ffe9a8') } } } }
  else manosC5({quien:'bruno',a:'dani',gente:dib,velas:[[X,Y-60,k,1]],post:D=>llamaG5(D,X,Y+16,4.4,{f:.35+.75*k,azul:1-c01(k*1.4)})}) }
// pillado debajo del pulgar de Bruno: asoma por donde los dedos lo dejan
function c10_mechero(D,ap,c,k){ let u=k; for(const x of c){ const d=tt-x; if(d>-.1&&d<.2)u=Math.max(u,1-Math.abs(d)/.2) } D.g(`translate(0 ${ap})`,()=>D.clip('M560 100H905V330Q822 398 805 452Q800 505 848 514L900 500V590H862Q850 603 813 603Q778 606 774 640Q766 634 745 636Q712 640 704 690H560z',()=>{ D.v('M742 474H820V700H742z','#2f8f94',7,10,5); D.brillo('M752 490V680','#fff',.5,6); D.v('M740 424H822V478H740z','#b9c0c6',6,7,4); for(const x of[757,775])D.k(x,452,4.5,4.5,'#2a2e34'); D.v('M740 426V394H753V426z','#8d959c',4.5,2,2); D.g(`translate(806 408) rotate(${-u*150})`,()=>{ D.v(el(0,0,24,24),'#6a7078',5.5,5,4); for(let i=0;i<12;i++)D.l(`M${Math.cos(i*.524)*16} ${Math.sin(i*.524)*16}L${Math.cos(i*.524)*24} ${Math.sin(i*.524)*24}`,3) }) })) }
// los dos miran el hueco que ya no hay
function c10_miran(E,t){ const k=sv(t+.15,t+.6); sala5({...E,cam:'publico',quien:[],velas:[[960,1000,1,2.1]],hora5:[3,1],gente:D=>{ gen(D,'noa',610,1290,3,{...c10_NO,fijo:1,lid:.05,mx:li(.7,.45,k),my:li(0,.95,k),ceja:-11,boca:'o',gira:5*k,br:[[96,62],aBr('noa',610,1290,3,945,940,1,10)],mano2:'puno'}); gen(D,'hugo',1310,1290,2.95,{mx:li(-.7,-.45,k),my:li(0,.95,k),gira:-5*k,br:[aBr('hugo',1310,1290,2.95,960,940,0,10),[84,62]],mano1:'puno'}); chaqueta5(D,955,1075,2.3) }}) }
// la cabina encendida, ella sola, y negro todo alrededor
function c10_sola(E,t){ corteA({E,hora:'vela',amb:.35,filo:1,velas:[[CORTE5.sitios?.cabina?.[0]??1200,-1010,1,1]],cabina:{torre:1},alma:0}) }
// la palma de Noa
function c10_palma(E,t){ sala5({...E,cam:'publico',quien:[],velas:[[1180,560,1,1.7]],gente:D=>D.g(`translate(960 640) rotate(${-4+1.2*sn(1.3)})`,()=>manoAb5(D,0,0,1.45,{q:'noa',pal:1,dobla:[.12+.06*Math.sin((tt-t)*2),0,0,0,0]})) }) }
// Noa, mirándose la palma; los otros dos, detrás, sin saber qué decir
function c10_mira(E,t){ sala5({...E,cam:'publico',quien:[],velas:[[1080,900,1,2.2]],gente:D=>{ gen(D,'bruno',560,905,1.75,{...c10_BR,sentado:'suelo',mx:.7,my:.1,lid:.12,boca:'seria',ceja:-6}); gen(D,'hugo',1420,905,1.7,{sentado:'suelo',mx:-.7,my:.1}); const x=930,y=1215,s=3.1,k=sv(t,t+.4); gen(D,'noa',x,y,s,{...c10_NO,sentado:'suelo',fijo:1,mx:.75,my:.45,lid:.3,ceja:-7,boca:'seria',gira:6+sn(1),br:[[98,62],[li(50,-4,k),54]],mano2:'cinco'}); velaC5(D,1330,1040,1.9,{k:.35}) }}) }
// cuatro, en un metro de luz
function c10_fin(E,t){ sala5({...E,cam:'publico',quien:[],hora5:[3,9],velas:[[960,900,1,1.25]],gente:D=>{ gen(D,'bruno',640,1010,1.75,{...c10_BR,sentado:'suelo',mx:.6,my:.05,lid:.04}); gen(D,'hugo',1290,1010,1.7,{sentado:'suelo',mx:-.6,my:.05}); gen(D,'noa',860,985,1.65,{...c10_NO,sentado:'suelo',fijo:1,lid:0,mx:0,my:0,habla:tt<t+1?.8:0,ceja:-9}); gen(D,'dani',1080,985,1.7,{...c10_DA,llave:1,sentado:'suelo',mx:-.6,my:.05,lid:.04}); velaC5(D,965,1010,1.4,{k:.45}) }}) }
