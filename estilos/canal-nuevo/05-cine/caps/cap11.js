// 11 · Día 19: Veintiocho. El cierre de caja de Alma: 28 entre 7 son cuatro entradas, y dentro eran cinco (y tú, que trabajas allí y no pagas). Noa, Marta y Teo pagaron.
// Quedan Bruno y Hugo, y una sola entrada. La cuenta se ve entera: la hoja, el precio, los dedos (7, 14, 21, 28) y las cabezas del cuaderno con su entrada debajo.
capitulo(11, m=>{ const {P,E,en,tras,ini,fin,S,R}=m;
  const DA=c11_DA, BR=c11_BR, NO=c11_NO, ZZ=[0,0,1920];
  const TI=(g,velas,o={})=>tienda5({...E,cam:'ancho',quien:[],velas:velas??[[960,820,1,1.7]],gente:g,...o});
  const TE=(dani,o={})=>cabina5({...E,cam:'telefono',reloj:[11,20],anda:0,hora:'vela',dani:{...DA,...dani},...o});
  const AL=(alma,o={})=>taquilla5({...E,cam:'mascando',hora:'negro',alma:{cansada:.65,...alma},...o});
  const ALTO=(b,h,k=1)=>sala5({...E,cam:'alto',marco:0,quien:[],velas:[[960,628,k,.82]],gente:D=>c11_cartas(D,b,h)});

  P(0,portadilla('Día 19','Veintiocho',0,D=>c11_portada(D),44),ZZ,[60,34,1800]); S(.1,'papel'); S(.5,'lapiz'); S(1.3,'lapiz',{g:.7});

  // ── p0 · son cuatro
  { const t=ini(0,-.1); P(t,()=>tienda5({...E,cam:'ancho',quien:[['bruno',1,{...BR,my:.5}],['noa',2,{...NO,my:.6}],['hugo',3,{mx:-.4}],['dani',4,DA]]}),[60,34,1800],[190,100,1560]); S(t+.3,'gota',{lejos:1,g:.35}); R(t+.2,t+6,'LA TIENDA',4,95) }
  { const t=en(0,'Noa ya no lee',.32); P(t,()=>c11_noa(E,t),[230,180,1480],[310,235,1360]); S(t+.5,'crujido',{dur:.4,g:.35}) }
  { const t=en(0,'con la chaqueta',-.05); P(t,()=>c11_noa(E,t),[560,640,800],[600,680,720]); S(t+.4,'roce',{dur:.6,g:.45}) }
  { const t=en(0,'Bruno arregla',-.05); P(t,()=>martilloC5({golpes:[t+.45,t+.95]}),[260,120,1400],[330,170,1260]); S(t+.45,'chof'); S(t+.95,'chof') }
  { const t=en(0,'que no están rotas',-.05); P(t,()=>TI(D=>{ const k=sv(t+.35,t+.5); gen(D,'bruno',960,1450,3.7,{...BR,mx:.6,my:.35,lid:.08,ceja:4-8*k,boca:k>.5?'o':'seria',gira:3,br:[[100,62],[li(20,-58,sv(t,t+.25)),66]],mano2:'puno',recto2:1,obj2:D=>c11_brazo(D)}) },[[840,860,1,1.7]]),[330,200,1260],[400,240,1120]); S(t+.4,'crujido',{dur:.25,g:.8}); S(t+.6,'toc',{g:.5}) }
  { const t=en(0,'Hugo va de uno',-.05), z=en(0,'preguntando si',.1); P(t,()=>TI(D=>{ const k=sv(z,z+.45); gen(D,'noa',470,1230,2.7,{...NO,sentado:'suelo',my:.8,lid:.35,boca:'seria'}); gen(D,'bruno',1480,1240,2.7,{...BR,sentado:'suelo',my:.6,mx:-.2,lid:.25}); gen(D,'hugo',li(860,1090,k),1130,2.5,{mx:li(-.75,.75,k),my:.35,sonrie:1,gira:li(-5,5,k),habla:tt>z+.4&&tt<z+1.4?.5:0,br:[k<.5?[132,72]:[96,62],k<.5?[84,62]:[48,72]],[k<.5?'mano1':'mano2']:'abierta'}) },[[960,1010,1,2]]),[220,190,1480],[330,250,1280]); S(t+.4,'golpecito',{g:.35}); S(z+.2,'golpecito',{g:.35}) }
  { const t=en(0,'Y tú subes',-.05); P(t,()=>TE({lid:.3,mx:-.3,my:.2,boca:'seria'}),[120,40,1740],[430,130,1360]); S(t+.4,'crujido',{dur:.5,g:.35}) }
  { const t=en(0,'aunque no hablen',-.05); P(t,()=>c11_hilo(E),[230,-1370,2230],[170,-1390,2330]); S(t+.4,'viento',{dur:1.2,g:.3}) }
  { const t=en(0,'porque Alma lleva',.85); P(t,()=>taquilla5({...E,cam:'ancho',hora:'negro',persiana:1,gasta:.6,alma:{cansada:.65,lid:.3,tel:1,boca:'seria'},tel:0}),[330,160,1300],[60,40,1800]); S(t+.5,'metal',{g:.25}) }
  { const t=en(0,'y tú no soportas',-.05); P(t,()=>sala5({...E,cam:'alto',marco:0,quien:[],velas:[[900,600,1,1.35]],gente:D=>velaC5(D,900,664,.5,{k:.5})}),[200,120,1500],[420,260,1080]); S(t+.5,'viento',{dur:1.6,g:.4}) }
  { const t=en(0,'Te cuenta que ya',-.05); P(t,()=>taquilla5({...E,cam:'ojo',hora:'negro',alma:{cansada:.65}}),[330,120,1500],[520,170,1300]); S(t+.4,'metal',{g:.3}); S(t+1.2,'respira',{dur:.6,g:.5}) }
  { const t=en(0,'Te cuenta que están',-.05); P(t,()=>vestibulo5({...E,cam:'ranura',hora:'rojo',n:9+3*c01((tt-t-.3)/1.6),fila:0}),[60,20,1800],[330,160,1260]); S(t+.3,'latido',{n:2}); S(t+1.4,'boom',{g:.5}) }

  // ── p1 · el cierre de caja
  { const t=ini(1,-.1); P(t,()=>TE({lid:.15,mx:-.2,my:0,boca:'seria'}),[600,40,1160],[660,70,1040]); S(t+.3,'respira',{dur:.5,g:.3}) }
  { const t=en(1,'ha hecho el cierre',-.05), z=en(1,'Como si fuera',-.05); P(t,()=>c11_caja({k:.02,mano:0}),[130,40,1740],[880,20,820]); S(t,'papel'); S(t+.7,'metal',{g:.4}); S(z+.5,'lapiz',{g:.6}) }
  { const t=en(1,'Ha contado las',-.05); P(t,()=>c11_caja({k:.02,mano:0}),[-40,130,1000],[-20,170,860]); [.3,.55,.8].forEach(x=>S(t+x,'metal',{g:.35})) }
  { const t=en(1,'ha rellenado la hoja',-.05), z=en(1,'Veintiocho',-.05); P(t,()=>c11_caja({k:li(.04,.3,c01((tt-t)/(z-t)))}),[560,280,1240],[760,380,1000]); S(t+.4,'lapiz'); S(t+1.2,'lapiz') }
  { const t=en(1,'Veintiocho',-.05); P(t,()=>c11_caja({k:li(.36,1,c01((tt-t)/2))}),[840,400,1000],[1040,510,680]); S(t+.1,'lapiz'); S(t+.5,'lapiz'); S(t+1.6,'raya',{dur:.35}) }
  { const t=en(1,'Don Julián estaría',-.05); P(t,()=>TE({lid:.15,mx:-.35,my:-.1,habla:tt<en(1,'dices',0)?.7:0,boca:tt<en(1,'dices',0)?undefined:'risa'}),[430,60,1340],[520,100,1200]); S(t+1.1,'risa',{g:.25}) }
  { const t=en(1,'Ella suelta una',-.05), z=en(1,'y después se queda',-.05); P(t,()=>AL(tt<z?{animo:'risa',habla:0}:{lid:.28,mx:.7*sv(z,z+.4),my:-.5*sv(z,z+.4),boca:'seria',gira:5*sv(z,z+.5)}),[250,110,1420],[350,150,1240]); S(t+.15,'risa',{g:.4}); S(z+.4,'gota',{lejos:1,g:.35}) }
  { const t=en(1,'Oye te pregunta',-.05); P(t,()=>AL({masca:0,habla:tt>tras(1,'te pregunta',0)||tt<t+.5?.7:0,mx:-.2,lid:.08,ceja:-5,gira:3}),[470,110,1000],[520,140,880]); }
  { const t=en(1,'Le dices que cinco',-.05); P(t,hoja(D=>c11_cinco(D,t,en(1,'Cinco y tú',.12))),[60,34,1800],[100,60,1720]); S(t,'papel'); for(let i=0;i<5;i++)S(t+.2+i*.2,'lapiz',{g:.55}); S(en(1,'Cinco y tú',.17),'lapiz') }
  { const t=en(1,'Al otro lado ya no',-.05); P(t,()=>taquilla5({...E,cam:'ancho',hora:'negro',persiana:1,gasta:.6,tel:0,alma:{cansada:.65,tel:1,fijo:1,lid:.02,mx:0,my:0,boca:tt<t+.7?'risa':'seria',ceja:tt<t+.7?0:-6}}),[480,180,1060],[540,220,900]); S(t+.7,'boom',{g:.35}) }
  { const t=en(1,'Dani dice Alma',-.05); P(t,()=>TE({fijo:1,lid:.05,mx:-.2,my:0,boca:'seria',ceja:-5}),[740,150,860],[770,170,780]); S(t+.3,'latido',{n:2}) }
  { const t=en(1,'La entrada vale',-.1); P(t,()=>entradaC5({quien:'noa',cara:'delante'}),[60,34,1800],[1190,360,640]); S(t,'papel'); S(tras(1,'vale siete',-.35),'boom') }

  // ── p2 · con los dedos
  { const t=ini(2,-.1), z=en(2,'y a oscuras menos',-.05); P(t,()=>c11_oscuras(E,z),[250,110,1540],[430,230,1160]); S(t+.6,'tic',{g:.5}); S(t+1.6,'tic',{g:.5}); S(z+.35,'vapor',{g:.35}) }
  { const t=en(2,'Veintiocho entre',-.1); P(t,hoja(D=>c11_div(D,t)),[60,34,1800],[330,150,1260]); S(t,'papel'); S(t+.15,'lapiz'); S(t+.75,'lapiz') }
  { const t=en(2,'Lo haces con',-.08), z=en(2,'Dices que',.3); P(t,()=>c11_dedos(t,z),[60,20,1800],[180,40,1560]); for(let i=0;i<4;i++)S(t+.15+i*(z-t-.55)/4,'toc',{g:.5+.12*i}) }
  { const t=en(2,'Dices que',.62); P(t,()=>TE({lid:.08,mx:-.3,my:.05,habla:.7,ceja:-6,desc:1}),[470,70,1300],[540,100,1160]); S(t+.2,'pop',{g:.25}) }
  { const t=en(2,'que habría entrado',-.05); P(t,hoja(D=>c11_bano(D,t)),[60,34,1800],[330,150,1240]); S(t,'papel'); S(t+.4,'lapiz'); S(t+1,'lapiz') }
  { const t=en(2,'Por aquí no pasa',-.05); P(t,()=>ranuraC5({ojo:1,mx:.5*Math.sin((tt-t)*2.2),my:0,lid:.05,fijo:1}),[200,120,1500],[440,280,1040]); S(t+.05,'metal',{g:.5}) }
  { const t=en(2,'Vendí cuatro',-.25); P(t,()=>c11_mostrador(t),[330,240,1260],[400,290,1120]); for(let i=0;i<4;i++)S(t+.2+i*.17,'sello',{g:.35+.1*i}) }
  { const t=en(2,'A las dos chicas',.04); P(t,()=>c11_taq(t,'chicas'),[150,60,1620],[230,110,1460]); S(t+.35,'pop',{g:.35}); S(t+.6,'pop',{g:.35}) }
  { const t=en(2,'Al de las gafas',-.12); P(t,()=>c11_taq(t,'teo'),[290,105,1490],[340,165,1390]); S(t+.4,'pop',{g:.4}) }
  { const t=en(2,'Y la cuarta',.1); P(t,()=>c11_taq(t,'telefono'),[60,40,1800],[220,120,1540]); S(t+.5,'roce',{dur:.4,g:.4}); S(t+1.2,'metal',{g:.4}) }
  { const t=en(2,'Vi una mano',-.05); P(t,()=>c11_taq(t,'mano'),[610,430,920],[720,520,720]); S(t+.4,'metal',{g:.5}); S(t+1.2,'roce',{dur:.6,g:.5}); S(t+1.7,'boom',{g:.4}) }
  { const t=en(2,'Le preguntas cómo',-.05); P(t,()=>TE({fijo:1,lid:.04,mx:-.35,my:0,habla:tt<t+1?.6:0,ceja:-9}),[660,100,1040],[710,130,920]); S(t+.4,'latido',{n:2}) }
  { const t=en(2,'Y Alma a punto',-.05), z=en(2,'una mano normal',-.1); P(t,()=>AL({masca:0,fijo:1,lid:.12,agua:sv(t+.3,t+1.2),brilla:1,mx:.1,my:li(.4,0,sv(z-.2,z)),ceja:-14,habla:tt>z&&tt<tras(2,'mano normal',0)?.6:0,boca:tt>z?undefined:'tiembla'}),[430,110,1080],[530,150,860]); S(t+.4,'respira',{dur:.7,g:.6}) }
  { const t=tras(2,'mano normal',.12); P(t,()=>c11_taq(t+.55,'mano'),[760,520,800],[850,560,640]); S(t,'boom',{g:.6}); S(t+1.9,'roce',{dur:.6,g:.5}) }

  // ── p3 · quedan dos
  { const t=ini(3,-.35); P(t,hoja(D=>c11_golpe(D,t,[en(3,'Las dos chicas',0),en(3,'y el de las gafas',0),en(3,'Quedan dos',0),en(3,'y solo uno',0)])),[60,34,1800],[130,70,1690]); S(t,'papel'); S(en(3,'Las dos chicas',.15),'sello',{g:.5}); S(en(3,'Las dos chicas',.45),'sello',{g:.5}); S(en(3,'y el de las gafas',.3),'sello',{g:.6}); S(en(3,'Quedan dos',.1),'raya',{dur:.4}); S(en(3,'y solo uno',.25),'boom',{g:1}) }
  { const t=en(3,'Te levantas',.2); P(t,()=>c11_pecho(E,t),[330,320,1260],[400,375,1120]); S(t+.4,'crujido',{dur:.6,g:.5}); S(t+1.4,'latido',{n:3}) }
  { const t=en(3,'y te asomas',-.05); P(t,()=>cabina5({...E,cam:'ventana',reloj:[11,20],anda:0,hora:'vela',velas:[[620,900,1,1.7]],dani:{...DA,lid:.03,fijo:1,boca:'seria',ceja:-6}}),[200,60,1500],[480,110,1160]); S(t+.4,'golpecito',{g:.3}); S(t+1,'respira',{dur:.4,g:.5}) }
  { const t=en(3,'Abajo en medio',-.05); P(t,()=>ALTO({my:.6},{my:.6}),[60,34,1800],[330,220,1240]); S(t+.4,'viento',{dur:2,g:.4}) }
  { const t=en(3,'y a los dos lados',-.05); P(t,()=>ALTO({my:.7,mx:.4},{my:.7,mx:-.4}),[620,440,680],[690,480,540]); S(t+.4,'roce',{dur:.3,g:.3}); S(t+1.2,'golpecito',{g:.35}) }
  { const t=en(3,'jugando a las',-.05); P(t,()=>cartasC5({quien:'bruno',k:c01((tt-t)/1.8)}),[200,90,1500],[330,150,1260]); S(t+.5,'papel',{g:.6}); S(t+1.5,'papel',{g:.6}) }
  { const t=en(3,'Llevan diecinueve',-.05); P(t,()=>c11_clavan(E,t),[230,130,1460],[320,180,1280]); [.5,1.1,1.7].forEach(x=>S(t+x,'chof',{g:.8})) }
  { const t=en(3,'riéndose contigo',-.05); P(t,()=>TI(D=>{ const j=q=>Math.abs(Math.sin((tt-t)*7+q))*10; gen(D,'bruno',500,1300-j(0),2.9,{...BR,animo:'risa',mx:.5}); gen(D,'dani',960,1310-j(1),3,{...DA,desp:.3,ojeras:.2,animo:'risa',gira:-4}); gen(D,'hugo',1430,1300-j(2),2.9,{animo:'risa',mx:-.4}) },[[960,960,1,2.1]]),[190,190,1540],[270,240,1380]); S(t+.05,'risa',{g:.7}) }
  { const t=en(3,'acostándose a tu lado',-.05); P(t,()=>TI(D=>{ tumba5(D,'bruno',560,880,1.95,{...BR,manta:'#5a6a4a',dormido:1}); tumba5(D,'hugo',1230,880,1.95,{apoya:1,lid:0,mx:-.6,my:.3}); tumba5(D,'dani',900,1080,2.25,{...DA,manta:1,dormido:1}) },[[1010,760,1,1.9]]),[200,320,1440],[300,370,1240]); S(t+.3,'respira',{dur:.8,g:.45}) }
  { const t=en(3,'No has hecho ningún',-.05); P(t,()=>c11_cristal(E,t,0),[600,300,720],[640,330,640]); S(t+.3,'latido',{n:3}) }
  { const t=en(3,'Y los dos al mismo',-.05), z=en(3,'levantan la cabeza',-.05); P(t,()=>{ const k=sv(z,z+.22); ALTO({my:li(.85,-.85,k),mx:li(.3,.1,k),fijo:1,lid:li(.4,0,k)},{my:li(.8,-.85,k),mx:li(-.3,-.1,k)}) },[690,470,570],[745,505,430]); S(z+.12,'boom',{g:1}) }
  { const t=en(3,'y te saludan',-.45); P(t,()=>c11_saludan(E,t),[250,240,1400],[320,290,1270]); S(t+.35,'pop',{g:.35}); S(t+1.2,'latido',{n:2}) }
  { const t=en(3,'con la mano',.32); P(t,()=>c11_cristal(E,t,1),[330,130,1280],[420,180,1080]); S(t+.5,'respira',{dur:.7,g:.7}) }
});
// ── lo de este capítulo ──
const c11_DA={cicatriz:1,desp:.55,ojeras:.5,llave:1}, c11_BR={casco:1,desp:.45,ojeras:.4}, c11_NO={desp:.5,ojeras:.5}, c11_ROJ='#b3261e';
function c11_portada(D){ const R=c11_ROJ; D.v('M1130 330L1600 300L1614 500L1144 530z','#efe6cf',7); D.l('M1490 308L1502 508',5); D.l('M1180 380L1430 364M1184 424L1380 412',5); D.l('M1520 372H1572L1540 462',10,R); for(let i=0;i<5;i++)D.v(el(1240+i*16,820-i*30,70,24),'#e8c860',5); for(let i=0;i<3;i++)D.v(el(1440+i*10,820-i*30,70,24),'#e8c860',5) }
// la hoja, sin la raya suelta que el dibujo común deja en la casilla de Entradas
function c11_caja(o){ const P0=window.Pintor; window.Pintor=m=>{ const D=P0(m),l=D.l; D.l=(d,...r)=>d==='M296 16Q320 -6 352 14'?undefined:l.call(D,d,...r); return D }; try{ cajaC5(o) }finally{ window.Pintor=P0 } }
// Noa con la chaqueta de Marta en las rodillas
function c11_noa(E,t){ tienda5({...E,cam:'ancho',quien:[],velas:[[1240,860,1,1.6]],gente:D=>{ gen(D,'noa',960,1080,3.2,{...c11_NO,sentado:'suelo',chaqMarta:1,lid:.4+.05*sn(.8),my:.85,mx:.1,boca:'seria',ceja:-4,gira:4+sn(.7)}); velaC5(D,1390,1040,2.2,{k:.4}) }}) }
// el brazo de una butaca que estaba perfectamente
function c11_brazo(D){ D.g('rotate(-96) translate(-26 10)',()=>{ D.v('M-16 -8Q-20 -26 0 -26H86Q104 -26 104 -10Q104 4 88 4H0Q-14 4 -16 -8z','#a8693c',5,5,4); D.v('M58 4H78V52H58z','#3d3845',4.4,4,3); D.l('M64 52l4 9 5 -7 5 8',3) }) }
// un hilo entre las dos únicas luces del cine
function c11_hilo(E){ corteA({E,hora:'vela',amb:.8,velas:[[1130,-1010,1,1],[770,-260,1,1]],quien:[['dani','cabina',{vela:0}]],alma:{tel:1,lid:.3,cansada:.65}}) }
// de lejos, al teléfono, con la vela que se queda corta
function c11_oscuras(E,t){ const k=.85+.15*Math.sin((tt-t)*11)-.45*sv(t+.3,t+.8); cabina5({...E,cam:'ancho',reloj:[11,20],anda:0,dani:0,torre:1,hora:'vela',velas:[[860,800,k,1.5]],gente:D=>{ gen(D,'dani',930,1090,2.2,{...c11_DA,tel:1,lid:.05,mx:-.5,my:-.4,boca:'seria',ceja:3,gira:4}); velaC5(D,740,1040,1.7,{k:.6,llama:k}) }}) }
// los dos, con la vela en medio
function c11_cartas(D,b={},h={}){ gen(D,'bruno',878,672,.56,{...c11_BR,sentado:'suelo',...b}); gen(D,'hugo',1042,672,.55,{sentado:'suelo',...h}); for(let i=0;i<5;i++)D.g(`translate(${938+i*9} ${680+(i%2)*5}) rotate(${-24+i*14})`,()=>D.v('M-8 -5H8V5H-8z',['#e8c8b0','#d8cce8','#efe4c9'][i%3],1.6,0,0)); velaC5(D,960,668,.62,{k:.3}) }
// ── las entradas ── de lejos, solo se lee el siete
function c11_ent(D,x,y,a,s,k=1){ if(k<=0)return; D.g(`translate(${x} ${y}) rotate(${a}) scale(${s*k})`,()=>{ D.v('M-90 -48H90V-20A10 10 0 0 0 90 0A10 10 0 0 0 90 20V48H-90V20A10 10 0 0 0 -90 0A10 10 0 0 0 -90 -20z','#f0e4c4',5,6,5); D.l('M34 -44V44',3,'#c9a27a'); D.l('M-72 -18H18M-72 4H4M-72 24H12',4,'#b98a72'); D.t(59,17,52,'7',c11_ROJ,0,'text-anchor="middle"') }) }
// las cabezas del cuaderno, a lápiz: moños, diadema, gafas, casco, raya al lado
function c11_cab(D,q,x,y,z=1){ D.g(`translate(${x} ${y}) scale(${z})`,()=>{ if(q==='noa'){ D.l(el(-46,-66,26,26)+el(46,-66,26,26),6) } if(q==='marta')D.l('M-56 -20Q-74 50 -62 96M56 -20Q74 50 62 96',6); if(q==='bruno')D.l('M-70 40Q-86 -92 0 -94Q86 -92 70 40',7); D.v('M-50 -10Q-52 -62 0 -62Q52 -62 50 -10Q48 58 0 62Q-48 58 -50 -10z','#f4ecd8',6); if(q==='marta')D.l('M-51 -30Q0 -58 51 -30',9,'#d97a9a'); if(q==='bruno')D.l('M-62 -28Q0 -52 62 -28',7); if(q==='hugo')D.l('M-50 -14Q-46 -44 -18 -58Q18 -34 50 -20',6); if(q==='dani')for(let i=0;i<6;i++)D.l(el(-46+i*18.4,-54-10*Math.sin(i*.63),15,15),5); if(q==='teo'){ D.l(el(-20,-4,16,16)+el(20,-4,16,16),5); D.l('M-4 -5h8',4) } D.k(-19,-4,4.6,5.4,'#1f1b1d'); D.k(19,-4,4.6,5.4,'#1f1b1d'); D.l(q==='hugo'?'M-18 28Q0 42 18 28':'M-14 32h28',5) }) }
const c11_G=[['noa',330],['marta',620],['teo',910],['bruno',1290],['hugo',1580]], c11_N={noa:'Noa',marta:'Marta',teo:'Teo',bruno:'Bruno',hugo:'Hugo'};
function c11_cinco(D,t,z){ c11_G.forEach(([q,x],i)=>{ const X=250+i*260,k=sv2(c01((tt-t-.1-i*.18)/.2)); if(k>0)c11_cab(D,q,X,430,1.12*k); escribe(D,X-54,640,64,c11_N[q],D.T,-2,t+.2+i*.18,.2) }); trazo(D,'M170 720Q760 760 1370 720',6,c11_ROJ,t+1.05,.2); escribe(D,730,850,110,'5',c11_ROJ,-3,t+1.15,.15); const k=sv2(c01((tt-z)/.2)); if(k>0)c11_cab(D,'dani',1640,430,1.12*k); escribe(D,1580,640,64,'y yo',D.T,-2,z+.1,.2) }
function c11_div(D,t){ const T=D.T,R=c11_ROJ; escribe(D,500,560,250,'28',T,-2,t+.05,.35); escribe(D,900,545,180,'entre',T,-2,t+.45,.3); escribe(D,1390,550,250,'7',R,-2,t+.75,.2); escribe(D,560,760,64,'(lo que hay en la caja)',T,-2,t+.5,.4); trazo(D,'M1330 600Q1420 630 1520 594',8,R,t+.95,.2) }
// el que se coló y se quedó en el baño
function c11_bano(D,t){ const T=D.T,R=c11_ROJ; dibuja(D,t+.05,.9,22,()=>{ D.l('M620 230H1300V890H620z',8); D.v('M860 190h200v70h-200z','#efe6cf',5); D.v('M880 620H1100V700Q1090 780 1040 790L1060 870H920L940 790Q890 780 880 700z','#f4ecd8',6); D.l('M900 610V420H1080V610',6); D.l('M1290 560H1190V640H1290M1210 640V720',5); D.v(el(990,400,58,62),'#f4ecd8',6); D.l('M960 462L930 600H1050L1020 462M930 600L900 760M1050 600L1080 760',6); D.l('M968 392h.1M1012 392h.1',11); D.l('M970 428Q990 418 1010 428',5) }); D.t(960,244,50,'ASEOS',T,0,'text-anchor="middle"'); escribe(D,1370,480,170,'?',R,6,t+.95,.15); escribe(D,1360,620,66,'¿otro?',R,-4,t+1.1,.25) }
// el golpe: cinco cabezas y cuatro entradas
function c11_golpe(D,t,z){ const T=D.T,R=c11_ROJ,pop=a=>{ const u=c01((tt-a)/.22); return u<=0?0:sv2(u)*(1+.18*Math.sin(u*3.14)) }; c11_G.forEach(([q,x],i)=>{ c11_cab(D,q,x,330,1.12); D.t(x,520,62,c11_N[q],T,-2,'text-anchor="middle"') });
  c11_ent(D,330,650,-4,1.12,pop(z[0]+.1)); c11_ent(D,620,646,3,1.12,pop(z[0]+.4)); c11_ent(D,910,652,-2,1.12,pop(z[1]+.25)); trazo(D,'M1180 224Q1140 400 1186 566',8,R,z[2]+.05,.22); trazo(D,'M1692 224Q1732 400 1686 566',8,R,z[2]+.25,.22); const k=pop(z[3]+.2); c11_ent(D,1435,760,-3,1.35,k); trazo(D,'M1340 680L1300 580M1300 580l-10 34M1300 580l28 22',7,T,z[3]+.45,.2); trazo(D,'M1530 680L1570 580M1570 580l-28 22M1570 580l10 34',7,T,z[3]+.6,.2); escribe(D,1405,640,150,'?',R,0,z[3]+.8,.15) }
// ── los dedos ── cuatro dedos, cuatro sietes
function c11_dedos(t,z){ const D=Pintor('color'); D.gros=.6; C.fillStyle=grad(0,-200,0,1300,[[0,'#2b1c26'],[1,'#4a2f2c']]); C.fillRect(-300,-300,2600,1800); const d=(z-t-.55)/4, op=[0,1,2,3].map(i=>sv2(c01((tt-t-.05-i*d)/.2))); manoAb5(D,960,810,1.95,{q:'dani',izq:1,pal:1,cicatriz:1,g:-3+sn(.9)*1.2,dobla:[1,...op.map(k=>1-k)]}); luzVela([[1380,760,1,2.4]],{r:700,neg:.86}); [[770,300],[905,205],[1045,215],[1165,330]].forEach(([x,y],i)=>{ if(op[i]>0){ C.save(); C.globalAlpha=op[i]; D.t(x,y-(1-op[i])*-30,i===3?150:112,String(7*(i+1)),i===3?'#ff6a4a':'#f3e6c4',-3+i*2,'text-anchor="middle"'); C.restore() } }); motas(D,{}) }
// ── LA TAQUILLA, LA PRIMERA NOCHE ── vista desde dentro, con las luces del vestíbulo encendidas y color de recuerdo
function c11_hall(D){ C.fillStyle=grad(0,0,0,900,[[0,'#8a3a3c'],[1,'#c07a56']]); C.fillRect(-300,-300,2600,1700); for(let i=-1;i<12;i++)D.brillo(`M${i*180} -100V900`,'#f3d9a0',.12,40); D.v('M760 120H1160V900H760z','#d9b06a',6,8,6); D.v('M790 150H1130V900H790z','#a32a34',6,0,0); D.l('M960 150V900',6); halo(960,40,760,'255,226,150',.4) }
function c11_marcoV(D,per){ const c='#46586a'; if(per>0){ const Y=130+per*430; D.v(`M360 100H1560V${Y}H360z`,'#8b97a3',6,0,8); for(let y=Y-34;y>100;y-=34)D.l(`M360 ${y}H1560`,4,'#5c6873'); D.v(`M352 ${Y-10}H1568V${Y+16}H352z`,'#6a7682',6,4,4) } for(const d of['M-300 -300H2300V120H-300z','M-300 -300H370V1300H-300z','M1550 -300H2300V1300H1550z'])D.f(d,c); D.l('M370 120H1550V760M370 120V760',9); for(const [x,y] of[[320,80],[320,300],[320,520],[1600,80],[1600,300],[1600,520],[960,80]])D.k(x,y,9,9,'#2f3d4b') }
function c11_tabla(D){ D.v('M-300 700H2300V1300H-300z','#7d5638',8,0,0); D.brillo('M-300 700H2300V742H-300z','#f0c890',.35); D.l('M-300 742H2300',5,'#4a2f1c'); D.l('M-300 860H2300M-300 990H2300',3,'#5f3f28') }
function c11_sepia(){ C.save(); C.globalCompositeOperation='multiply'; C.fillStyle='#f2cf9a'; C.fillRect(-300,-300,2600,1800); C.restore(); const D=Pintor('color'); for(const [o,k] of[[1,.22]]){ C.save(); const g=C.createRadialGradient(960,540,420,960,540,1250); g.addColorStop(0,'rgba(40,16,8,0)'); g.addColorStop(1,'rgba(40,16,8,.72)'); C.fillStyle=g; C.fillRect(-300,-300,2600,1800); C.restore() } }
function c11_monedas(D,x,y,n){ for(let i=0;i<n;i++)D.v(el(x+(i%2)*4,y-i*13,40,15),'#e0b545',4.4,3,3) }
function c11_taq(t,que){ const D=Pintor('color'),u=tt-t; D.gros=.6; c11_hall(D);
  if(que==='chicas'){ gen(D,'noa',700,1150,3.1,{animo:'contento',mx:.35,boca:'risa'}); gen(D,'marta',1210,1140,3.05,{animo:'contento',mx:-.4,boca:'risa'}); c11_marcoV(D,0); c11_tabla(D); c11_monedas(D,560,830,2); c11_monedas(D,1390,830,2); c11_ent(D,780,850,-6,1.25,sv2(c01((u-.3)/.2))); c11_ent(D,1130,856,5,1.25,sv2(c01((u-.55)/.2))) }
  if(que==='teo'){ gen(D,'teo',960,1160,3.2,{mx:0,my:.4,boca:'seria',lid:.15}); c11_marcoV(D,0); c11_tabla(D); c11_monedas(D,690,830,2); c11_ent(D,980,855,-3,1.35,sv2(c01((u-.35)/.2))) }
  if(que==='telefono'||que==='mano'){ const solo=que==='mano', X=1160, k=solo?1-sv(t+1.35,t+2):sv(t+.45,t+.95), toma=solo&&u>1.25; c11_marcoV(D,0); C.fillStyle=grad(0,540,0,720,[[0,'#2a1420'],[1,'#7a4436']]); C.fillRect(374,560,1172,150); c11_tabla(D); const Y=li(300,solo?640+42*sv(t+1,t+1.24):640,k); if(!toma)c11_ent(D,X,852,-3,1.3); D.clip('M374 576H1546V1300H374z',()=>{ manoQ5(D,X+4,Y+70,92,1.35,{q:'sombra',agarra:'pinza'}); C.save(); C.globalCompositeOperation='multiply'; C.fillStyle=grad(0,570,0,860,[[0,'#8a6a66'],[.6,'#c0a090'],[1,'#ffffff']]); C.fillRect(374,570,1172,290); C.restore(); if(toma)c11_ent(D,X+4,Y+170,-3,1.3) }); c11_monedas(D,X-230,840,solo||u>1.15?2:0); c11_marcoV(D,1);
    if(!solo){ const q=.5*Math.sin(u*1.3); gen(D,'alma',560,1560,4.3,{tel:1,lid:.12,mx:-.8,my:-.2,habla:.6,sonrie:.6,gira:-6+q}) } }
  c11_sepia(); motas(D,{}) }
// «Vendí cuatro»: cuatro entradas en el mostrador
function c11_mostrador(t){ const D=Pintor('color'); D.gros=.6; c11_hall(D); D.v('M-300 100H2300V1300H-300z','#7d5638',8,0,0); D.l('M-300 420H2300M-300 640H2300M-300 880H2300',3,'#5f3f28'); [[600,470,-7],[960,440,3],[1290,490,-4],[960,720,5]].forEach(([x,y,a],i)=>c11_ent(D,x,y,a,1.6,sv2(c01((tt-t-.17-i*.17)/.16)))); c11_sepia(); motas(D,{}) }
// de pie, con el teléfono apretado contra el pecho
function c11_pecho(E,t){ const k=sv2(c01((tt-t-.1)/1.1)),x=960,y=1520-120*k,s=3.3; cabina5({...E,cam:'ancho',reloj:[11,20],anda:0,dani:0,torre:1,hora:'vela',velas:[[1130,860,1,1.8]],gente:D=>gen(D,'dani',x,y,s,{...c11_DA,fijo:1,lid:.03,mx:.7*sv(t+1.3,t+1.8),my:0,boca:'seria',ceja:-11,br:[aBr('dani',x,y,s,x-16*s,y-134*s,0,20),aBr('dani',x,y,s,x+18*s,y-128*s,1,20)],mano1:'puno',mano2:'puno',encima:D=>D.g('translate(0 -150) rotate(64) scale(.95)',()=>auricular(D))})}) }
// detrás del cristal: se le ve de frente, con la luz de abajo
function c11_cristal(E,t,sal){ const s=4.5,x=960,y=1640,u=tt-t; cabina5({...E,cam:'ancho',reloj:[11,21],anda:0,dani:0,torre:1,hora:'vela',velas:[[960,1010,1,1.9]],gente:D=>{ const q=sal?Math.sin(u*6)*7*sv(t+.4,t+.7)*(1-sv(t+1.5,t+2)):0; gen(D,'dani',x,y,s,{...c11_DA,fijo:1,lid:0,mx:0,my:.45,boca:sal?'tiembla':'seria',ceja:-13,gira:sn(.9),br:[[98,62],sal?[li(70,-62,sv(t+.05,t+.5))+q,64]:[84,62]],mano2:sal?'abierta':'puno'}) }}) }
// ── diecinueve días con los dos ──
function c11_clavan(E,t){ const u=tt-t,g=a=>Math.max(0,Math.cos((u-.5-a)*10.47))**2, po=k=>({...POSE.rodillas(),tor:8+6*k,m2:[60,-96],m1:[li(86,96,k),li(-262,-128,k)],codo:1,obj1:D=>_PAN.martillo(D,li(-70,8,k))}); sala5({...E,cam:'puertas',quien:[],velas:[[960,900,1,2.1]],gente:D=>{ fig(D,'bruno',500,1075,2.3,{...c11_BR,...po(g(0))}); fig(D,'hugo',1430,1075,2.3,{...po(g(.3)),mira:-1}); genE(D,'dani',960,1090,2.35,{...c11_DA,br:[[96,62],[-60,66]],mano2:'puno'}) }}) }
// los dos, abajo, mirándote y saludando a la vez
function c11_saludan(E,t){ const w=Math.sin((tt-t)*5.2)*11, k=sv(t,t+.3); sala5({...E,cam:'publico',quien:[],velas:[[960,930,1,1.75]],gente:D=>{ for(const [q,x,o] of[['bruno',620,c11_BR],['hugo',1280,{}]])gen(D,q,x,1230,2.8,{...o,sentado:'suelo',fijo:1,mx:q==='hugo'?-.1:.1,my:-.75,lid:q==='hugo'?0:.05,sonrie:q==='hugo'?1:undefined,boca:q==='hugo'?undefined:'risa',gira:0,br:[[98,62],[li(-30,-66,k)+w*k,66]],mano2:'abierta'}); velaC5(D,955,985,2,{k:.35}) }}) }
