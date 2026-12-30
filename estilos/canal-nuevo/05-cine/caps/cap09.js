// 9 · Día 13: Cruces de tiza. Se calcula desde dónde mira, se pinta una cruz, se va a verle la cara… y las cruces bajan por el pasillo hasta tu cama.
// De fondo, para quien vuelva: Hugo es el único que no guiña el ojo, y el que se queda despierto.
capitulo(9, m=>{ const {P,E,en,tras,ini,fin,S,R}=m;
  const DA=c09_DA, BR=c09_BR, NO=c09_NO, MA=c09_MA, ZZ=[0,0,1920];
  const PA=(n,o={})=>sala5({...E,cam:'pasillo',hora5:[4,10],raya:0,cruces:n,...o});
  const SA=(g,velas,o={})=>sala5({...E,cam:'publico',hora5:[11,30],quien:[],velas:velas??[[960,620,1,1.6]],gente:g,...o});
  const TI=(g,velas,o={})=>tienda5({...E,cam:'ancho',quien:[],velas:velas??[[960,820,1,1.7]],gente:g,...o});
  const PC=(n,u)=>peli(()=>PELI.cruces(0,{plano:n,u:c01(u)}),{sube:PELI.sube.cruces[1]});
  const PS=(n,u,o={})=>sala5({...E,cam:'pantalla',quien:[['marta',12,-3,MA],['noa',12,-2,NO],['dani',12,-1,DA],['hugo',12,1],['bruno',12,2,BR]],peli:()=>PELI.cruces(0,{plano:n,u:c01(u)}),peliO:{sube:PELI.sube.cruces[0]},...o});
  const VC=(n,u)=>VERDAD.cruces(0,{plano:n,u:c01(u)});

  P(0,portadilla('Día 13','Cruces de tiza',0,D=>c09_portada(D),44),ZZ,[60,34,1800]); S(.1,'papel'); S(.5,'lapiz'); S(1.2,'tiza',{dur:.4,g:.6}); S(1.8,'tiza',{dur:.3,g:.5});

  // ── p0 · desde dónde lo mira
  { const t=ini(0,-.1); P(t,()=>tienda5({...E,cam:'ancho',quien:[['marta',0,{...MA,mx:-.2,my:.3}],['bruno',1,{...BR,mx:-.4,my:.3}],['noa',2,{...NO,mx:.7,my:.1}],['hugo',3,{mx:-.6,my:.1}],['dani',4,{...DA,br:[[120+10*Math.sin((tt-t)*5),62],[64-12*Math.sin((tt-t)*5+1),66]]}]]}),[130,70,1700],[230,120,1500]); S(t+.3,'roce',{dur:.4,g:.4}); R(t+.2,t+6.2,'LA TIENDA',5,150) }
  { const t=en(0,'y por una vez',-.05); P(t,()=>TI(D=>{ const k=sv(t+.25,t+.55)*(1-sv(t+1.05,t+1.45)), x=960,y=1420,s=3.9; gen(D,'bruno',x,y,s,{...BR,sentado:'suelo',my:-.2*k,mx:-.2,ceja:-6*k,boca:k>.5?'o':'seria',gira:2*k,br:[[96,64],[li(70,-66,k),li(60,50,k)]],mano2:k>.4?'senala':'puno',muneca2:0}) },[[960,760,1,1.6]]),[430,330,1060],[480,365,960]); S(t+.35,'pop',{g:.3}); S(t+1.25,'respira',{dur:.5,g:.5}) }
  { const t=en(0,'Si lo que ven',-.05); P(t,()=>PC(0,(tt-t)/3.2),[90,50,1740],[190,120,1540]); S(t,'zumbido',{dur:2.6,g:.6}) }
  { const t=en(0,'se puede calcular',-.1); P(t,hoja(D=>c09_plano(D,t)),[60,34,1800],[230,60,1500]); S(t,'papel'); S(t+.45,'lapiz'); S(t+1.05,'raya',{dur:.4,g:.6}); S(t+1.6,'lapiz',{g:.8}) }
  { const t=en(0,'Teo lo habría',-.05); P(t,()=>PA(0,{velas:[[650,740,1,.9]],gente:D=>{ gorroTeo(D) }}),[330,470,760],[395,560,560]); S(t+.4,'crujido',{dur:.4,g:.4}); S(t+1.3,'gota',{lejos:1,g:.3}) }
  { const t=en(0,'Ustedes tardan más',-.05); P(t,()=>c09_guinan(E,t),[250,190,1500],[330,250,1340]); S(t+.4,'toc',{g:.3}); S(t+1.2,'pop',{g:.3}) }
  { const t=en(0,'y la vela en alto',-.05); P(t,()=>PA(0,{velas:[[1010,480,1,1.1],[960,600,.7,.7]],gente:D=>{ const [x,y,s]=SALA5.pasillo(0,12); gen(D,'marta',x+92,y+34,s*1.08,{...MA,mx:-.7,my:.5}); gen(D,'dani',x-26,y+8,s*1.1,{...DA,br:[[94,66],[-78,70]],mano2:'puno',obj2:D=>D.g('translate(2 14) scale(.8)',()=>velaC5(D,0,0,1,{k:.3})),recto2:1,my:.6*sv(t+.7,t+1),mx:.1}); genE(D,'noa',x-128,y+76,s*1.14,{...NO,br:[[96,60],aBr('noa',x-128,y+76,s*1.14,x-50,y-10,1)],mano2:'senala'}) }}),[620,290,680],[700,340,520]); S(t+.7,'golpecito',{g:.4}) }
  { const t=en(0,'y pintan en el',-.05), z=en(0,'Aquí va a estar',-.05); P(t,()=>tizaC5({que:'cruz',k:c01((tt-t)/(z-t-.25))}),[260,130,1400],[330,190,1260]); S(t+.05,'tiza',{dur:.7}); S(t+.95,'tiza',{dur:.7}) }
  { const t=en(0,'Aquí va a estar',-.05); P(t,()=>PA(1,{velas:[[966,470,1,1.15]],gente:D=>c09_silueta(D,sv(t+.15,t+1.2))}),[600,260,760],[700,330,540]); S(t+.2,'tiza',{dur:.9,g:.5}); S(t+1.3,'boom',{g:.4}) }
  { const t=en(0,'a las cuatro y diez',-.05); P(t,()=>reloj5C({h:4,m:10,s0:t}),[210,90,1500],[290,130,1340]); [.1,1.1].forEach(x=>S(t+x,'tic')) }
  { const t=en(0,'No hay más que',-.05), z=en(0,'y verle la cara',-.05); P(t,()=>SA(D=>{ gen(D,'dani',960,1700,4.7,{...DA,lid:.1,mx:li(.5,0,sv(z-.2,z+.1)),my:li(.3,0,sv(z-.2,z+.1)),ceja:-4,boca:'seria',gira:sn(1.1)}) },[[960,960,1,1.7]]),[380,130,1180],[520,210,880]); S(t+.4,'respira',{dur:.8,g:.4}); S(z+.1,'latido',{n:2}) }

  // ── p1 · por turnos
  { const t=ini(1,-.15); P(t,hoja(D=>c09_turnos(D,t)),[60,34,1800],[200,90,1540]); S(t,'papel'); [.35,.8,1.25,1.65].forEach(x=>S(t+x,'lapiz',{g:.7})) }
  { const t=en(1,'y los demás esperan',-.05), z=en(1,'apagadas',-.05); P(t,()=>PA(1,{velas:[[330,700,.6*(1-sv(z,z+.12)),.9],[973,540,.6,1.05]],tiendaLuz:1-sv(z,z+.12)}),[130,290,1160],[200,310,1040]); S(t+.4,'roce',{dur:.4,g:.4}); S(z,'vapor',{g:.6}) }
  { const t=en(1,'apagadas',.5); P(t,()=>paquetesC5({n:7,sueltas:10}),[360,150,1260],[460,240,1060]); S(t+.3,'roce',{dur:.3,g:.5}) }
  { const t=en(1,'A las cuatro y diez',-.05); P(t,()=>{ const f=5.4+(tt-t)*1.75,[x,y,s]=SALA5.pasillo(.05*Math.sin(tt*2),f),o={...BR,vela:1,velaM:2,paso:(tt-t)*6.4,mano1:'puno',obj1:D=>_PAN.martillo(D,100)}; PA(1,{velas:[[x+36*s,y-150*s,1,1.15]],gente:D=>genE(D,'bruno',x,y,s*1.08,o)}) },[470,270,980],[620,320,680]); for(let i=0;i<5;i++)S(t+.2+i*.49,'golpecito',{g:.45-.06*i}) }
  { const t=en(1,'con el martillo',-.05); P(t,()=>SA(D=>{ const x=960,y=1560,s=4.2,q=Math.sin((tt-t)*8)*3; gen(D,'bruno',x,y,s,{...BR,mx:.75*Math.sin((tt-t)*4),my:0,lid:.03,ceja:-8,boca:'tiembla',br:[[100,60],aBr('bruno',x,y,s,x+60*s,y-(176+q)*s,1,30)],mano2:'puno',recto2:1,obj2:D=>_PAN.martillo(D,-78)}) },[[880,900,1,1.8]],{hora5:[4,10]}),[410,130,1120],[470,170,1000]); S(t+.3,'latido',{n:2,g:.8}) }
  { const t=en(1,'Vuelve a las',-.05); P(t,()=>TI(D=>{ const k=sv(t+.1,t+.55); gen(D,'bruno',960,880,1.78,{...BR,vela:1,velaM:2,mx:-.3,lid:.05,ceja:-5,boca:'seria',gira:-3,busto:0}); for(const [q,x,y,s,o] of[['noa',560,1240,2.7,NO],['marta',900,1290,2.7,MA],['hugo',1290,1250,2.7,{}],['dani',1600,1290,2.7,DA]])genE(D,q,x,y,s,{sentado:'suelo',...o}) },[[1010,650,1,1.15]]),[330,190,1260],[420,260,1080]); S(t+.05,'roce',{dur:.4,g:.6}); S(t+.7,'respira',{dur:.6,g:.6}) }
  { const t=en(1,'Dice que ha',-.05); P(t,()=>VC(0,(tt-t)/3.4),[160,60,1600],[320,120,1280]); S(t+.4,'golpecito',{g:.4}); S(t+1,'viento',{dur:.8,g:.3}) }
  { const t=en(1,'encima mismo',-.05); P(t,()=>c09_botas(t),[340,390,1240],[400,430,1120]); S(t+.35,'golpecito',{g:.8}); S(t+.8,'golpecito',{g:.9}) }
  { const t=en(1,'no hay nadie',-.05); P(t,()=>PA(1,{velas:[[960,560,.85,1.05]]}),[330,60,1260],[480,150,960]); S(t+.1,'viento',{dur:1.2,g:.4}) }
  { const t=en(1,'y mucho frío',-.05); P(t,()=>c09_nuca(E,t),[330,190,1360],[400,240,1200]); S(t+.25,'respira',{dur:1.1,g:.9}) }
  { const t=en(1,'A la noche siguiente',-.05); P(t,()=>VC(1,.42*c01((tt-t)/1.8)),[260,40,1420],[380,90,1180]); S(t+.3,'golpecito',{g:.4}); S(t+.9,'golpecito',{g:.35}) }
  { const t=en(1,'y vuelve moviendo',-.05), z=en(1,'Nadie',-.03); P(t,()=>TI(D=>{ const q=Math.sin((tt-t)*6.4)*(1-sv(z,z+.3)); gen(D,'hugo',960,1330,3.4,{vela:1,velaM:1,mx:-.05+.35*q,my:.1,gira:q*8,habla:tt>z+.05&&tt<z+.6?.7:0}) },[[860,820,1,1.7]]),[440,170,1040],[500,210,920]); S(t+.3,'roce',{dur:.4,g:.4}) }
  { const t=en(1,'Y a la siguiente',-.05); P(t,()=>{ const [x,y,s]=SALA5.pasillo(-.35,6.6),X=x-40; PA(3,{velas:[[X+30,y-150*s,1,1.1],[830,786,.8,.75]],gente:D=>gen(D,'dani',X,y,s*1.1,{...DA,vela:1,mx:-.5,my:.7,lid:.2,gira:-4+sn(1.1)*1.5}) }) },[430,350,900],[480,385,790]); S(t+.3,'golpecito',{g:.4}); S(t+.9,'golpecito',{g:.3}) }
  { const t=en(1,'y te quedas mirando',-.05), z=en(1,'hasta que se te',-.05), f=ini(2,-.1); P(t,()=>VC(2,tt<z?.62*(tt-t)/(z-t):.62+.38*c01((tt-z)/(f-z-.45))),[200,60,1520],[520,190,1060]); S(t+1,'gota',{lejos:1,g:.4}); S(f-1,'vapor',{g:.6}) }

  // ── p2 · las cruces se mueven
  { const t=ini(2,-.1); P(t,()=>PS(1,(tt-t)/4),[60,34,1800],[230,40,1460]); S(t,'zumbido',{dur:2.4,g:.5}); S(t+.05,'interruptor',{g:.6}) }
  { const t=en(2,'y las cruces se mueven',-.05); P(t,()=>PC(2,(tt-t)/3),[120,66,1680],[230,120,1460]); S(t,'zumbido',{dur:1.6,g:.6}); S(t+.5,'boom',{g:.6}) }
  const CR=(t,i)=>PA(i+1,{velas:[[SALA5.cruz(i)[0]+70,SALA5.cruz(i)[1]-60,.6+.4*sv(t,t+.3),.72]],gente:D=>velaC5(D,SALA5.cruz(i)[0]+104*SALA5.cruz(i)[2],SALA5.cruz(i)[1]+6,1.1*SALA5.cruz(i)[2],{k:.3+.2*i})});
  { const t=en(2,'La primera estaba',-.05); P(t,()=>CR(t,0),[720,410,560],[760,450,460]); S(t+.05,'toc',{g:.5}) }
  { const t=en(2,'La segunda',-.05); P(t,()=>CR(t,1),[690,470,580],[720,520,480]); S(t+.05,'toc',{g:.6}) }
  { const t=en(2,'La tercera ya',-.05); P(t,()=>CR(t,2),[330,500,820],[420,560,660]); S(t+.05,'toc',{g:.8}); S(t+1.1,'boom',{g:.5}) }
  { const t=en(2,'donde duermen',-.4); P(t,()=>tienda5({...E,cam:'cama',cruz:0,quien:'noa',hugo:{apoya:0,manta:'#4a5a7a',...NO,lid:.02,fijo:1,mx:-.8,my:.3},dani:0,velas:[[1000,760,.9,1.3]]}),[640,300,860],[700,340,740]); S(t+.2,'latido',{n:2}) }
  { const t=en(2,'Marta las une',-.05); P(t,()=>tizaC5({que:'raya',quien:'marta',k:.16+.52*c01((tt-t)/1.55)}),[130,150,1560],[250,200,1400]); S(t+.05,'raya',{dur:1.3}) }
  { const t=en(2,'y Bruno le dice',-.05); P(t,()=>PA(3,{raya:1,velas:[[900,640,1,1.7]],gente:D=>{ const x=1240,y=1150,s=2.7,u=tt-t; fig(D,'marta',730,1060,2.6,{...MA,...POSE.rodillas(),tor:16,m1:[78,-6],m2:[40,-30],mano1:'puno',cab:-26,mx:.6,my:-.8}); gen(D,'bruno',x,y,s,{...BR,mx:-.8,my:.4,ceja:9,lid:.1,habla:Math.sin(u*10)>-.2?.7:0,br:[aBr('bruno',x,y,s,x-(86+8*Math.sin(u*9))*s,y-(104+8*Math.sin(u*9))*s,0,20),[84,64]],mano1:'plana'}) }}),[290,240,1420],[350,280,1300]); S(t+.4,'roce',{dur:.3,g:.4}) }
  { const t=en(2,'y ella no la borra',-.05); P(t,()=>PA(3,{raya:1,velas:[[880,760,1,1.8]],gente:D=>gen(D,'marta',960,1640,4.6,{...MA,mx:.1,my:-.2,lid:.12,ceja:-3,boca:'seria',gira:5*Math.sin((tt-t)*5)*(1-sv(t+.9,t+1.2)),br:[[96,60],aBr('marta',960,1640,4.6,960+40*4.6,1640-130*4.6,1,40)],mano2:'puno'})}),[420,200,1100],[480,240,980]); S(t+.4,'tiza',{dur:.2,g:.3}) }
  { const t=en(2,'porque todos la',-.05); P(t,()=>SA(D=>{ [['noa',400,NO],['bruno',690,BR],['dani',985,DA],['marta',1250,MA],['hugo',1530,{}]].forEach(([q,x,o])=>gen(D,q,x,1290,2.75,{...o,mx:(960-x)/700,my:.75,...(q==='hugo'?{}:{lid:.24,boca:'seria'}),gira:sn(1.1,x)})) },[[960,1060,1,2.4]]),[140,200,1660],[200,240,1540]); S(t+.4,'gota',{lejos:1,g:.4}) }
  { const t=en(2,'Es una línea',-.05), z=en(2,'a razón de',-.05); P(t,()=>PA(3,{raya:c01((tt-t-.1)/(z-t-.4)),velas:[[960,600+190*sv(t,z),1,1.35],[840,740,.6,.9]]}),[690,360,540],[330,300,1240]); S(t+.1,'raya',{dur:1.5,g:.6}); S(z-1,'boom',{g:.35}) }
  { const t=en(2,'a razón de',-.05); P(t,hoja(D=>c09_metros(D,t)),[60,34,1800],[260,120,1500]); S(t,'papel'); S(t+.3,'lapiz'); S(t+.75,'lapiz'); S(t+1.2,'lapiz') }
  { const t=en(2,'Termina en',-.05); P(t,()=>tienda5({...E,cam:'cama',cruz:c01((tt-t)/.7),dani:0,hugo:0,velas:[[1500,840,1,1.7],[900,900,.8,1.2]]}),[690,640,760],[380,325,1360]); S(t+.05,'tiza',{dur:.6}); S(t+1.1,'boom',{g:.8}); }

  // ── p3 · «que ya miro yo»
  const CAMA=(o={},g,velas)=>tienda5({...E,cam:'cama',cruz:1,dani:0,hugo:0,velas:velas??[[620,760,1,1.35],[1010,960,.75,.9]],gente:g,...o});
  const SENT=(t,o={},x=640,y=952,s=2.5)=>D=>gen(D,'dani',x,y,s,{...DA,sentado:'suelo',vela:'dos',gasta:.5,...o});
  { const t=ini(3,-.1); P(t,()=>CAMA({hugo:{lid:0}},SENT(t,{mx:.3,my:.4})),[60,40,1800],[190,215,1520]); S(t+.3,'roce',{dur:.6,g:.5}) }
  { const t=en(3,'con la espalda',-.05); P(t,()=>c09_ovillo(E,t),[210,190,1480],[290,250,1300]); S(t+.4,'roce',{dur:.5,g:.5}); S(t+1.5,'respira',{dur:.8,g:.5}) }
  { const t=en(3,'y una vela en',-.05); P(t,()=>TI(D=>gen(D,'dani',960,1400,3.7,{...DA,ojeras:.5,vela:'dos',gasta:.5,lid:.08,fijo:1,mx:0,my:.55,ceja:-5,boca:'seria',gira:sn(1)}),[[740,860,1,1.3],[1180,860,1,1.3]]),[340,330,1260],[400,355,1140]); S(t+.3,'pop',{g:.3}) }
  { const t=en(3,'mirando la cruz',-.05); P(t,()=>CAMA({},null,[[880,900,1,1.1],[1240,1000,.6,.8]]),[600,560,900],[750,740,520]); S(t+.6,'crujido',{dur:.4,g:.4}) }
  { const t=en(3,'y ahí no hay nada',-.05); P(t,()=>tizaC5({que:'cruz',k:1,mano:0}),[330,170,1240],[420,230,1080]); S(t+.5,'gota',{lejos:1,g:.4}) }
  { const t=en(3,'Las miras hasta',-.05); P(t,()=>TI(D=>gen(D,'dani',960,2060,7,{...DA,ojeras:.6,fijo:1,lid:.03,mx:.05*sn(7),my:.35,agua:sv(t+.6,t+1.8),brilla:1,ceja:4,boca:'seria'}),[[620,1000,1,1.6],[1300,1000,1,1.6]]),[500,150,920],[560,200,800]); S(t+.6,'respira',{dur:1,g:.4}) }
  { const t=en(3,'Los demás se han',-.05); P(t,()=>c09_duermen(E,t),[90,300,1560],[190,360,1400]); S(t+.5,'respira',{dur:.8,g:.5}); S(t+1.3,'respira',{dur:.8,g:.5}) }
  { const t=en(3,'y a tu lado',-.05); P(t,()=>CAMA({hugo:{lid:0}},SENT(t,{lid:.42,my:.5,mx:.2,gira:sn(.9)*3})),[250,170,1440],[400,220,1220]); S(t+.5,'roce',{dur:.4,g:.3}) }
  { const t=en(3,'tumbado de costado',-.05); P(t,()=>CAMA({hugo:{lid:0,mx:-.3,my:.2}},null,[[760,640,1,1.5]]),[760,240,860],[790,270,760]); S(t+.4,'roce',{dur:.3,g:.3}) }
  { const t=en(3,'Ha debido de',-.05); P(t,()=>TI(D=>{ const u=tt-t, k=sv2((u-.1)/.9)*(1-sv2((u-1.05)/.16)); gen(D,'dani',960,1420+26*k,3.7,{...DA,ojeras:.6,vela:'dos',gasta:.62,fijo:1,lid:li(.3,1,k),my:.4,mx:.1,cab:20*k,gira:12*k,ceja:u>1.1&&u<1.6?-8:2,boca:'seria'}) },[[740,880,1,1.2],[1180,880,1,1.2]]),[360,340,1220],[400,360,1140]); S(t+.3,'respira',{dur:.7,g:.5}); S(t+1.1,'golpecito',{g:.5}) }
  { const t=en(3,'Duerme tú',-.05), z=en(3,'te dice',0); P(t,()=>c09_miro(E,t,tt<z||(tt>en(3,'que ya miro',0)&&tt<tras(3,'miro yo',0))),[430,130,1080],[560,190,840]); S(t+.05,'respira',{dur:.5,g:.3}) }
  { const t=en(3,'Y le das las gracias',-.05), z=en(3,'y te duermes',-.05); P(t,()=>tienda5({...E,cam:'cama',cruz:1,hugo:{lid:0,mx:-.35,my:.35},dani:{...DA,ojeras:.6,lid:li(.35,1,sv(z-.5,z+.2)),fijo:1,...(tt<z?{despierto:1}:{})},velas:[[1480,840,1-.35*sv(z,z+2),1.9],[640,760,.7,1.35]]}),[250,130,1440],[60,60,1760]); S(t+.4,'roce',{dur:.5,g:.4}); S(z+.4,'respira',{dur:1,g:.5}); }
});
// ── lo de este capítulo ──
const c09_DA={cicatriz:1,desp:.35,ojeras:.35}, c09_BR={casco:1,desp:.3,ojeras:.25}, c09_NO={desp:.3,ojeras:.25}, c09_MA={desp:.3,ojeras:.25};
const c09_D=()=>{ const D=Pintor('color'); D.gros=.6; return D };
function c09_portada(D){ const R='#b3261e'; D.l('M1150 300H1500M1130 380H1520M1108 470H1545M1084 570H1570M1058 680H1598M1030 800H1628',3); D.l('M1230 250L1010 900M1420 250L1650 900',7); for(const [x,y,z] of[[1326,350,.55],[1318,520,.8],[1290,740,1.25]])D.l(`M${x-70*z} ${y-34*z}L${x+70*z} ${y+34*z}M${x+70*z} ${y-34*z}L${x-70*z} ${y+34*z}`,13*z+3,R); D.l('M1326 372L1319 492M1314 556L1296 690',4,R); D.l('M1210 940q80 -60 190 0',5) }
// el gorro de Teo, en el respaldo de su butaca (la 37, la única que sigue en su sitio)
function gorroTeo(D){ const [x,y,s]=SALA5.pasillo(-281,3); D.g(`translate(${x+4} ${y-180*s}) rotate(-7) scale(${s*1.15})`,()=>{ D.brillo(el(3,3,27,6),'#170b2b',.4); D.v('M-24 0Q-27 -27 0 -29Q27 -27 24 0Q0 6 -24 0z','#8a2f3c',4.4,5,4); D.v('M-27 -8Q0 0 27 -8V4Q0 11 -27 4z','#6e2636',4,2,2); D.l('M-14 -3v8M-5 -1v9M5 -1v9M14 -3v8',2,'#4a1622') }) }
// guiñando el ojo: cada uno, lo mejor que sabe
function c09_guinan(E,t){ sala5({...E,cam:'publico',hora5:[11,30],quien:[],velas:[[700,900,1,1.6],[1290,900,1,1.6]],gente:D=>{ const s=2.95,y=1370, pul=D=>{ D.v('M-8 10V-20Q-8 -30 0 -30Q8 -30 8 -20V10z','#c98d66',3,2,1) };
  const L=[['noa',440,c09_NO,1],['dani',775,c09_DA,1],['bruno',1190,c09_BR,0],['hugo',1530,{},0]];
  L.forEach(([q,x,o,g],i)=>{ const b=sn(2,i)*2; gen(D,q,x,y,s,{...o,mx:0,my:-.05,boca:q==='bruno'?'tiembla':undefined,...(q==='bruno'?{lid:1,ceja:-10,fijo:1}:q==='hugo'?{}:{lid:.05,fijo:1}),gira:q==='dani'?-5:q==='bruno'?4:0,br:[[(q==='bruno'?-100:-112)+b,q==='bruno'?56:50],[84,62]],mano1:'senala',encima:g?D=>c09_parpado(D,q):undefined}) }) }}) }
const c09_OJ={dani:[13.5,-261,9.2,'#d8a07c'],noa:[13.5,-261,8.8,'#8f5f43']};
function c09_parpado(D,q){ const [ox,y,r,p]=c09_OJ[q],x=q==='dani'?ox:-ox; D.f(el(x,y,r+2.2,r+1),p); D.l(`M${x-r} ${y+1}Q${x} ${y+r} ${x+r} ${y+1}`,3.8); for(const t of[-.6,0,.6])D.l(`M${x+t*r} ${y+6.5-Math.abs(t)*3}l${t*4} 4.4`,2.2); D.l(`M${x-r} ${y-5}Q${x} ${y-1} ${x+r} ${y-5}`,2) }
// ── páginas del cuaderno (antes de Teo, ahora tuyo) ──
// la sala desde arriba: lo que se ve en la película, y de dónde salen las dos rayas
function c09_plano(D,t){ const T=D.T,R='#b3261e'; dibuja(D,t+.05,.8,26,()=>{ D.l('M420 160H1500V930H420z',7); D.v('M660 176H1260V198H660z','#efe6cf',5); for(let f=0;f<5;f++)for(const q of[-1,1])D.l(`M${960+q*70} ${560+f*72}h${q*380}`,13,'#c9a0a0'); D.l('M905 505V920M1015 505V920',3); D.l('M560 300L700 262L840 300V420H560z',6); D.l('M700 262V420',3) }); escribe(D,1290,250,46,'pantalla',T,-2,t+.3,.3); escribe(D,610,478,46,'tienda',T,-2,t+.5,.3);
  trazo(D,'M965 625L560 316',6,R,t+.95,.35); trazo(D,'M965 625L842 322',6,R,t+1.15,.3); trazo(D,'M928 590L1000 660',15,R,t+1.5,.15); trazo(D,'M1000 590L928 660',15,R,t+1.65,.15); escribe(D,1070,610,74,'desde aquí',R,-4,t+1.7,.4) }
// los turnos
function c09_turnos(D,t){ const T=D.T,R='#b3261e'; escribe(D,360,300,120,'Las cuatro y diez',T,-3,t+.05,.4); trazo(D,'M362 338Q640 316 1130 326',8,R,t+.4,.2); [['Bruno',.6,1],['Hugo',1.0,0],['yo',1.4,0]].forEach(([n,d,x],i)=>{ escribe(D,480,490+i*150,104,n,T,-2,t+d,.25); trazo(D,`M380 ${430+i*150}h56v56h-56z`,6,T,t+d-.05,.15) }); 
  dibuja(D,t+.7,1,14,()=>{ D.l('M1160 860H1500',5); D.l('M1290 860V700Q1290 684 1310 684Q1330 684 1330 700V860',6); D.l('M1290 730L1330 716M1290 772L1330 758M1290 814L1330 800',4,R); D.l('M1310 684V664M1310 660Q1282 630 1310 590Q1338 630 1310 660z',6); D.l('M1310 560V530M1370 590L1396 570M1250 590L1224 570',5,'#d9a521') }) }
// los metros por noche
function c09_metros(D,t){ const T=D.T,R='#b3261e'; dibuja(D,t+.02,.5,14,()=>{ D.l('M330 640H1660',6); D.l('M330 760H1660',6); D.l('M1290 640L1430 400L1570 640',7); D.l('M1430 400V640',4); for(let i=0;i<4;i++)D.l(`M${322+i*38} 566v62M${322+i*38} 772v62`,10,'#c9a0a0') }); const X=[560,840,1130]; X.forEach((x,i)=>{ const a=t+.35+i*.42; trazo(D,`M${x-40} 664L${x+40} 736`,15,R,a,.13); trazo(D,`M${x+40} 664L${x-40} 736`,15,R,a+.13,.13); escribe(D,x-72,560,62,['fila 12','fila 9','cortina'][i],T,-3,a+.1,.25); if(i<2)trazo(D,`M${x+60} 700L${X[i+1]-60} 700`,5,R,a+.24,.2) }); trazo(D,'M1190 700L1400 700M1400 700l-34 -24M1400 700l-34 24',6,R,t+1.6,.3); escribe(D,1410,740,110,'?',R,4,t+1.8,.15) }
// ── escenas ──
// alguien de pie encima de la cruz: solo su contorno, a tiza
function c09_silueta(D,k){ const [x,y,s]=SALA5.cruz(0), S=s*1.1, d='M-20 0V-96Q-46 -110 -44 -196Q-42 -224 -22 -228Q-32 -300 0 -304Q32 -300 22 -228Q42 -224 44 -196Q46 -110 20 -96V0'; if(k<=0)return; D.g(`translate(${x} ${y+6}) scale(${S})`,()=>{ C.save(); C.strokeStyle='#f3efe4'; C.globalAlpha=.92; C.lineWidth=6; C.lineCap='round'; C.beginPath(); C.setLineDash([13,11]); C.rect(-90,-330*k,180,330*k+10); C.clip(); C.beginPath(); C.stroke(P2(d)); C.restore() }) }
// las botas de Bruno, encima mismo
function c09_botas(t){ const D=c09_D(),u=tt-t; C.fillStyle=grad(0,-200,0,1200,[[0,'#3a221b'],[.5,'#6b4632'],[1,'#8a5c40']]); C.fillRect(-300,-300,2600,1800); for(let i=-9;i<=9;i++)D.l(`M${960+i*120} 200L${960+i*330} 1300`,4,'#3f261c'); D.v('M610 200H1310L1720 1300H200z','#8f2c38',7,0,0); D.l('M650 200L262 1300M1270 200L1658 1300',5,'#d8b45a'); for(let i=0;i<5;i++){ const y=330+i*i*30+i*90,z=.5+i*.24; D.l(`M960 ${y-60*z}L${960+190*z} ${y}L960 ${y+60*z}L${960-190*z} ${y}z`,4,'#d8b45a') }
  for(const q of[-1,1]){ const a=`M${960-300*q} 760L${960+300*q} 960`; D.l(a,56,'#4a1420'); D.l(a,44,'#f3efe4') } for(let i=0;i<22;i++)D.brillo(el(650+(i*97)%640,740+(i*53)%240,10,5),'#f3efe4',.35);
  const g=a=>Math.max(0,Math.sin(c01((u-a)/.36)*Math.PI)); D.brillo(el(960,884,250,38),'#170b2b',.5); [[-1,g(.05)],[1,g(.5)]].forEach(([q,h])=>D.g(`translate(${960+q*112} ${880-90*h}) scale(${q} 1) rotate(${-4*h})`,()=>{ D.v('M-74 -640L-66 -150H70L88 -640z','#2f3340',10,14,6); D.l('M-20 -430Q-6 -330 -24 -240M44 -500Q30 -400 40 -300',5); D.v('M-72 -200Q0 -178 76 -200L74 -96Q112 -70 108 -22Q104 8 20 10Q-70 10 -76 -20Q-80 -66 -66 -100z','#5a3f30',10,14,10); D.v('M-78 -14Q20 26 110 -14V8Q20 42 -78 12z','#1f1b20',7,0,0); D.v('M-72 -206Q0 -184 78 -206V-172Q0 -150 -72 -172z','#6e4d3a',7,0,6); for(let i=0;i<3;i++)D.l(`M-26 ${-140+i*24}L40 ${-128+i*24}M40 ${-140+i*24}L-26 ${-128+i*24}`,6,'#e8d8b0'); D.l('M-44 -58Q16 -84 84 -54',5,'#3a261c') })); for(const [a,x] of[[.41,850],[.86,1070]]){ const k=c01((u-a)/.5); if(u>a&&k<1)for(let i=0;i<6;i++)D.k(x+(i-2.5)*46*(1+k),900-50*Math.sin(k*3.14)*(1+(i%3)*.4),9*(1-k),7*(1-k),'#efe6d8') } luzVela([[1240,700,1,1.7]],{r:640,neg:.92}); motas(D,{}) }
// el frío en la nuca
function c09_nuca(E,t){ sala5({...E,cam:'pasillo',hora5:[4,12],raya:0,cruces:1,velas:[[1330,1000,1,1.75],[700,780,.75,1]],gente:D=>{ const u=tt-t; fig(D,'bruno',1060,1760,4.9,{...c09_BR,busto:1,fijo:1,lid:.02,mx:-.85*sv(t+.9,t+1.2),ceja:-12,boca:'tiembla',tor:4,cab:3-5*sv(t+.6,t+.8)}); for(let j=0;j<4;j++){ const q=((u*.55+j*.19)%1), x=520+q*240, y=700+j*40+Math.sin(j*2)*10, a=Math.sin(q*3.14)*sv(t+.3,t+.7); D.brillo(`M${x} ${y}q22 -13 44 0t44 0t40 -4`,'#dfe8f6',.85*a,8-j) } }}) }
// sentado en la cama, con la espalda en la tela y las rodillas en el pecho
function c09_ovillo(E,t){ tienda5({...E,cam:'cama',cruz:1,dani:0,hugo:0,velas:[[1010,560,1,1.6]],gente:D=>{ fig(D,'dani',780,985,2.7,{...c09_DA,...POSE.abrazaRodillas(),ojeras:.5,vela:1,gasta:.45,fijo:1,lid:.06,mx:.6,my:.35,ceja:-5}) }}) }
// se van durmiendo, uno detrás de otro
function c09_duermen(E,t){ const a=sv(t+.35,t+.7), b=sv(t+1.1,t+1.5); tienda5({...E,cam:'ancho',quien:[],velas:[[1270,880,1,1.5],[620,820,.7,1.2]],gente:D=>{ tumba5(D,'noa',600,880,1.95,{...c09_NO,manta:'#4a5a7a',fijo:1,lid:li(.35,1,a),...(a>=1?{dormido:1}:{})}); tumba5(D,'marta',1200,900,1.95,{...c09_MA,manta:1,dormido:1}); tumba5(D,'bruno',900,1060,2.2,{...c09_BR,manta:'#5a6a4a',fijo:1,lid:li(.3,1,b),...(b>=1?{dormido:1}:{})}); velaC5(D,1500,1040,1.7,{k:.6}) }}) }
// «que ya miro yo»: se le ve amable, nada más
function c09_miro(E,t,h){ tienda5({...E,cam:'ancho',quien:[],velas:[[900,860,1,1.8]],gente:D=>{ tumba5(D,'hugo',1470,1010,4.1,{apoya:1,fijo:1,lid:0,mx:-.45,my:.1,habla:h?.6:0}) }}) }
