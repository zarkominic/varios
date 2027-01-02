// 8 · Día 20: Tres
capitulo(8, m=>{ const {P,E,en,tras,ini,fin,S,R}=m;
  const UN={ropa:'uniforme',sucio:.3}, tarde=(a,b,k=1)=>k*Math.round(8*sv(a,b))/8;
  // la silla de la guardia, de noche
  const EN=(o={})=>entrada({hora:'noche',vela:.45,hueco:1,...o});
  const CAMAS=['nina','nino','madre','falPadre','falFermin',null,'falCartero','falPocero',null,'falDama'];
  const Q9=['nina','nino','madre',{q:'padre',falso:1},{q:'fermin',falso:1},'bebe',{q:'cartero',falso:1},{q:'pocero',falso:1},{q:'dama',falso:1}];
  const CO=(o={})=>corte({...E.mundo,cielo:'luna',luz:'nada',hondo:0,...o});
  const sube=(x,y,L)=>[x,y,L.map(g=>g-1.15)];                                         // la onda tarda 1,15 s en llegar: así revienta en el golpe
  const pega=G=>{ const g=G.find(g=>tt<g+.2); return g==null?1:c01((tt-g+.2)/.4) };     // .5 = toca el suelo
  // los búnkeres del primer vídeo, de noche
  const LB=(x,y,r)=>[[[[0,'#f2dcc0'],[.32,'#a98d9c'],[.68,'#4d4468'],[1,'#191630']],x,y,r]];
  const W6={...ESTADO[9],r3:'x5o1x9o7x4o6x3o2x8',r3k:99,vec:0,vent:41};
  const OIDO=(D,o={})=>fig(D,'capitan',1010,-8,2.33,{...POSE.rodillas(),ropa:'camiseta',tor:13,cab:-13+sn(.7)*.6,cierra:0,m1:[84,-96],m2:[86,-176],lid:.2,mx:.8,my:-.1,...o});
  P(0,portadilla('Día 20','Tres',0,D=>c08_portada(D),50),[0,0,1920],[60,34,1800]);

  // ── p0 · cinco y cinco
  const DES=(o={})=>mesaG({cam:'frente',hora:'manana',turno:0,hueco:1,enMesa:D=>c08_tazones(D),...o});
  const YO=(D,o={})=>cap(D,960,1340,3.3,{...UN,ropa:'camisa',lid:.25,mx:0,br:[[104,28],[76,28]],...o});
  { const t=en(0,'Son cinco y cinco',-.05); P(t,()=>DES({sillaCap:0}),[30,60,1860],[130,150,1660]); S(t+.2,'pajaros',{dur:1,g:.4}); R(t+.3,en(0,'y enfrente estás',.2),'EL DESAYUNO',10,5) }
  { const t=en(0,'Lo repites mientras',-.05); P(t,()=>DES({sillaCap:0,gente:D=>{ const b=Math.sin((tt-t)*8); YO(D,{br:[[104,28],null],gira:b*1.4,mx:sn(1.7)*.9,lid:.18,salto:0}); { const w=sv2(.5+.5*Math.cos((tt-t)*3.4)); c08_cuchara(D,li(1070,1000,w),li(900,712,w),b) } }}),[360,320,1200],[430,370,1060]); [.25,.7,1.15,1.55].forEach(x=>S(t+x,'masca',{g:.8})) }
  { const t=en(0,'para acostumbrarte',-.05); P(t,hoja(D=>c08_cuenta(D,t)),[60,30,1800],[140,70,1640]); S(t+.05,'lapiz'); S(t+.5,'lapiz') }
  { const t=en(0,'Cinco de ellos',-.05); P(t,()=>DES({sillaCap:0}),[60,330,1000],[860,330,1000],{lin:1}); S(t+.1,'zumbido',{dur:.8,g:.5}) }
  // los de verdad, uno a uno, con la mesa de ellos detrás
  const RE=(q,o,s=3.3,y=1360)=>()=>mesaG({cam:'rincon',hora:'manana',turno:0,hueco:1,madre:0,nino:0,nina:0,gente:D=>c08_uno(D,q,y,s,o)});
  { const t=en(0,'y enfrente estás tú',-.05); P(t,()=>mesaG({cam:'rincon',hora:'manana',turno:0,hueco:1,madre:0,nino:0,nina:0,gente:D=>cap(D,700,1480,3.9,{ropa:'camisa',sucio:.4,lid:.1,mx:.7,my:.1,gira:sn(1.1)*2-2,sudor:1,br:[[104,28],[76,28]]})}),[180,320,1100],[230,350,1000]); S(t+.3,'latido',{n:1}) }
  { const t=en(0,'la madre',-.22); P(t,RE('madre',{bebe:0,mx:.7,lid:.12}),[260,380,980],[290,400,920]); }
  { const t=en(0,'un niño de ocho',-.05), z=en(0,'una niña de cuatro',-.05); P(t,()=>{ const k=sv(z,z+.3); mesaG({cam:'rincon',hora:'manana',turno:0,hueco:1,madre:0,nino:0,nina:0,gente:D=>{ c08_uno(D,'nino',1330,3.9,{x:370,mx:li(.6,.9,k),my:-.4,lid:.05,sonrie:.2}); c08_uno(D,'nina',1330,4.2,{x:765,mx:li(.6,-.7,k),my:li(.5,-.4,k),lid:.05,gira:li(-3,4,k)+sn(1.4)*2}) }}) },[40,400,1060],[130,430,1010]); S(t+.1,'masca',{g:.5}); S(z+.1,'pop',{g:.4}) }
  { const t=en(0,'y un bebé que',-.05), z=en(0,'no sabe sentarse',.05); P(t,()=>mesaG({cam:'rincon',hora:'manana',turno:0,hueco:1,madre:0,nino:0,nina:0,gente:D=>c08_bebe(D,t,z)}),[250,510,920],[340,560,820]); S(z+.42,'chof',{g:.5}); S(z+.5,'pop',{g:.5}) }
  { const t=en(0,'Los cinco tuyos',-.05); P(t,()=>corte({...E.mundo,cielo:'dia',luz:'dia',hondo:0}),[5900,-3700,5200],[6300,-1500,4400]); S(t+.3,'whoosh',{g:.5}); S(t+.9,'tierra',{dur:1,g:.5}) }
  { const g0=en(0,'porque llaman',.35), g=[g0,g0+.42,g0+.84], t=en(0,'y siguen vivos',-.05); P(t,()=>CO({cuarto:Q9.map(q=>q),golpesH:sube(7480,-1300,g),veladas:{entrada:.15,cuarto:.08}}),[6300,-2000,4400],[6700,-2500,3600]); S(t+.1,'latido',{n:1}); S(g[0],'golpes3',{n:3,paso:.42,lejos:.4}) }
  { const t=en(0,'Y en la puerta',-.05); P(t,()=>cocinaM({lista:1,hoy:'',cinco:0,madre:0,cap:0}),[120,30,1780],[960,60,1040]); S(t+1.5,'papel',{g:.6}) }
  { const t=en(0,'con una letra',-.05); P(t,()=>listaG({hoy:'',k:.85}),[200,0,1440],[430,40,920]); S(t+.2,'papel') }
  { const t=en(0,'Hoy te toca a ti',-.05); P(t,()=>listaG({hoy:'capitán',k:.45+.55*c01((tt-t)/.7)}),[445,488,940],[500,505,880]); S(t+.05,'boom',{g:.6}); S(t+.7,'latido',{n:1}) }

  // ── p1 · el uniforme
  { const t=ini(1,-.05); P(t,()=>cuartoG({cam:'fila',hora:'tarde',camas:Array(10).fill(null),silla:null,gente:D=>{ const u=tt-t,L=440,v=(u*330)%(2*L),q=v<L?1:-1,x=q>0?930+v:930+2*L-v; c08_som(D,x,934,120,16); fig(D,'capitan',x,930,1.75,{...POSE.andar(u*7.4),mira:q,...UN,ropa:'camisa',tor:8,cab:14,m1:[-44,-124],m2:[-40,-120],codo:-1,codo2:-1,lid:.3,my:.6}) }}),[520,190,1400],[600,210,1300]); S(t,'pasos',{dur:1.8,g:.6}) }
  { const t=en(1,'y no se te ocurre',-.05), z=en(1,'que no sea sentarte',-.05); P(t,()=>cuartoG({cam:'fila',hora:'tarde',camas:Array(10).fill(null),silla:null,gente:D=>cap(D,1010,1010,2.7,{...UN,ropa:'camisa',lid:.2,mx:li(-.6,1,sv(z-.1,z+.25)),my:li(.5,-.1,sv(z-.1,z+.25)),gira:li(-4,6,sv(z-.1,z+.25))+sn(.9),sudor:1,br:[[104,28],[76,28]]})}),[640,100,1100],[760,130,940]); S(z+.2,'latido',{n:2}) }
  { const t=en(1,'Si te niegas',-.05), a=en(1,'sabrán que lo',-.05), b=en(1,'Si te sientas',-.05), c=en(1,'también',-.05); P(t,hoja(D=>c08_dos(D,t,a,b,c)),[60,30,1800],[150,70,1640]); S(t,'papel'); S(t+.3,'lapiz'); S(a+.2,'raya',{dur:.3}); S(b+.2,'lapiz'); S(c+.1,'raya',{dur:.3}) }
  { const t=en(1,'Al anochecer te',-.05), z=en(1,'hasta el cuello',-.05); P(t,()=>c08_cuello(t,z),[300,400,1300],[430,330,1060]); S(t+.5,'roce',{dur:.4}); S(z+.45,'golpecito',{g:.8}) }
  { const t=en(1,'dejas al perro',-.05); P(t,()=>cuartoG({cam:'fila',hora:'vela',camas:[null,null,'madre',null,null,null,null,null,null,null],perro:0,silla:null,gente:D=>c08_perro(D,t)}),[480,330,1180],[560,400,1020]); S(t+.4,'respira',{dur:.8,g:.6}) }
  { const t=en(1,'y te instalas',-.05); P(t,()=>EN({cap:{cucharon:0,lid:.2}}),[20,20,1840],[350,230,860]); S(t+.3,'crujido',{dur:.6}); S(t+.9,'viento',{dur:.9,g:.4}) }
  { const t=en(1,'y el cucharón encima',-.05); P(t,()=>cucharonR({ropa:'uniforme',k:.16*(1-sv(t,t+.5))}),[300,240,1360],[380,350,1140]); S(t+.45,'metal',{g:.7}) }
  { const t=en(1,'Detrás de la puerta',-.05); P(t,()=>cuartoG({cam:'cenital',hora:'noche',camas:CAMAS,hueco:1,perro:0}),[-40,40,1240],[720,40,1240]); S(t+.3,'respira',{dur:1.6,g:.7}) }
  { const t=en(1,'Se oye respirar',-.05); P(t,()=>cuartoG({cam:'cenital',hora:'noche',camas:CAMAS,hueco:1,perro:0,post:D=>c08_aliento(D,t)}),[-60,120,1180],[-20,150,1060]); S(t+.1,'respira',{dur:1.1}); S(t+1.3,'respira',{dur:1.1,g:.9}) }

  // ── p2 · tres golpes educados
  const G0=en(2,'justo debajo de tu',.12), G=[G0,G0+.55,G0+1.1];
  { const t=ini(2,-.4); P(t,()=>c08_reloj({hora:[3,10],luz:'noche',foco:[960,540,900]}),[260,110,1400],[340,160,1240]); S(t+.2,'tic'); S(t+.7,'tic') }
  { const t=en(2,'llaman justo',-.15); P(t,()=>EN({corteS:1,golpes:G,susto:tt>G[0]?1:0,cap:{cucharon:1,my:tt>G[0]?.9:.1}}),[160,-30,1810],[230,64,1640]); S(G[0],'golpes3',{n:3,paso:.55}) }
  { const t=en(2,'Son tres golpes',-.05); P(t,()=>EN({susto:1,cap:{my:li(.9,.6,sv(t+.6,t+1)),mx:0,lid:0,gira:3}}),[430,240,600],[460,262,520]); S(t+.3,'latido',{n:2}) }
  { const t=en(2,'con el mismo espacio',-.05); P(t,hoja(D=>c08_regla(D,t)),[60,30,1800],[130,70,1660]); S(t,'papel'); [.35,.75,1.15].forEach(x=>S(t+x,'golpecito')); S(t+1.5,'raya',{dur:.4}) }
  { const t=en(2,'y después un silencio',-.05); P(t,()=>EN({corteS:1,cap:{mx:0,my:.7,lid:.05}}),[180,270,1290],[420,560,980]); S(t+.4,'respira',{dur:1.3,g:.5}) }
  { const t=en(2,'Tienes el cucharón',-.05); P(t,()=>EN({susto:1,cap:{alza:.92+.03*sn(9),mx:sn(1.3)>0?.6:-.5,my:.3,sudor:1}}),[380,130,1100],[440,170,960]); S(t+.9,'latido',{n:1}) }
  { const t=en(2,'Anoche el padre',-.05), g=tras(2,'contestó con uno',-.18); P(t,()=>cuartoG({cam:'mio',hora:'noche',ropa:'camisa',detras:0,hueco:1,fermin:{ojos:0},silla:{q:'padre',agacha:1,golpe:c01((tt-g+.28)/.5),sucio:.6},responde:[g],post:()=>c08_recuerdo(.3)}),[860,170,900],[930,325,720]); S(t,'whoosh',{g:.4}); S(g,'golpes3',{n:1,lejos:.4}) }
  { const t=en(2,'Y de golpe te viene',-.05); P(t,()=>EN({cap:{alza:li(.92,.8,sv(t,t+2)),lid:.02,mx:li(.4,-.7,sv(t+.8,t+1.2)),my:li(.2,-.6,sv(t+.8,t+1.2)),gira:sn(.9)*1.5-3*sv(t+.8,t+1.2),sudor:1}}),[470,262,500],[500,290,430]); S(t+1.4,'latido',{n:1}) }
  { const t=en(2,'la del día seis',-.05); P(t,()=>mundo({...W6,luces:LB(1040,-380,1500),gente:D=>OIDO(D,{lid:.15})}),[-60,-1050,1900],[640,-765,1140]); S(t,'whoosh',{g:.5}); S(en(2,'de rodillas'),'respira',{dur:.8}) }
  { const t=en(2,'esperando los tres golpes',-.05); P(t,()=>cucharon({luz:'linterna',ropa:'camiseta',orejaC:1,gato:0,mx:.95,my:0,lid:.25,foco:[1000,480,820]}),[620,160,1160],[720,220,960]); S(t+.4,'latido',{n:3}) }
  { const t=en(2,'y llegó uno',-.05), g=tras(2,'y llegó uno',-.2); P(t,()=>mundo({...W6,luces:LB(1120,-420,1050),gente:D=>OIDO(D,{lid:tt>g?.02:.2}),post:D=>ondas(D,1590,-380,[g],-1)}),[800,-740,980],[840,-710,880]); S(g,'golpes3',{n:1,lejos:.5}) }
  { const t=en(2,'Creíste que era',-.05); P(t,()=>mundo({...W6,luces:LB(960,-420,900),gente:D=>cap(D,960,-8,2.33,{ropa:'camiseta',lid:.5,mx:.5,gira:4+sn(1.4)*2,br:[[118,30],[62,30]]})}),[620,-760,760],[660,-740,660]); S(t+.4,'pop',{g:.4}) }
  { const t=en(2,'Era tu vecino',-.05), z=en(2,'contestándoles a ellos',-.05), g=z+.1; P(t,()=>CO({latas:18,golpesH:[[3560,1300,[g],3560,60]],veladas:{anselmo:.45,capitan:.2},post:()=>{ C.save(); C.globalCompositeOperation='source-over'; C.restore() }}),[-200,-1500,4900],[1500,-900,4200]); S(g,'golpes3',{n:1}); S(z+1.1,'boom',{g:.5}) }

  // ── p3 · la pregunta
  { const t=ini(3,-.05); P(t,()=>EN({susto:1,cap:{alza:.8,mx:0,my:.1,lid:0,sudor:1}}),[380,180,900],[450,240,700]); S(t+.05,'boom',{g:.5}) }
  { const t=en(3,'Es una pregunta',-.05), z=en(3,'pared por pared',-.05), p=(z-t-.5)/4, H=[[-4170,-1290],[610,20],[3560,20],[7480,-1300]], g=i=>[0,.2,.4].map(x=>t+.35+i*p+x);
    P(t,()=>CO({cuarto:Q9,guardia:1,guardiaO:{...UN,lid:.02,my:.6},golpesH:H.map(([x,y],i)=>sube(x,y,g(i))),velo:0,post:()=>c08_fondo(),veladas:{cocina:.25,capitan:.3,anselmo:.3,entrada:.4,cuarto:.12}}),[-5400,-4750,15000],[-5000,-4500,14300]); H.forEach((_,i)=>S(g(i)[0],'golpes3',{n:3,paso:.2,lejos:.5,g:.8,pan:-.6+i*.4}));
    const q=en(3,'cuántos son',-.05), h=[0,.24,.48].map(x=>q+.12+x), h2=[0,.2,.4].map(x=>z+.1+x); P(z,()=>CO({cuarto:Q9,guardia:1,guardiaO:{...UN,lid:.02,my:.6,susto:1},golpesH:[sube(3560,20,h2),sube(7480,-1300,h)],veladas:{anselmo:.45,entrada:.5,cuarto:.12}}),[2500,-2700,4700],[6350,-3000,3300]); S(h2[0],'golpes3',{n:3,paso:.2,lejos:.4}); S(h[0],'golpes3',{n:3,paso:.24}) }
  { const t=en(3,'Tu vecino dijo',-.05), g=en(3,'que era uno',.22); P(t,()=>nudillos({golpes:[g],donde:'tierra',ropa:'ansel',sucio:.4,luz:'vela'}),[330,230,1360],[420,330,1160]); S(g,'golpes3',{n:1}) }
  { const t=en(3,'El padre dijo',-.05), g=tras(3,'El padre dijo la verdad',.32); P(t,()=>c08_tablas([g]),[400,300,1160],[300,210,1340]); S(g,'golpes3',{n:1}) }
  { const t=en(3,'Y tú, que en tu vida',-.05); P(t,()=>EN({cap:{alza:li(.8,.35,sv(t+.6,t+2)),mx:li(.5,-.4,sv(t+1,t+1.4)),my:-.1,lid:.5*sv(t+1.6,t+2.1),gira:-5*sv(t+1.4,t+2),sudor:1}}),[400,230,760],[430,250,680]); S(t+1.8,'respira',{dur:.8}) }
  { const t=en(3,'creíste que te daban',-.05); P(t,()=>mundo({...ESTADO[3],vec:0,luces:LB(1000,-420,1300),gente:D=>fig(D,'capitan',1010,-8,2.33,{ropa:'camiseta',cad:[0,-98],tor:3,cab:-4+sn(1.2)*2,m1:[74,-176+sn(5)*5],m2:[20,-120],lid:.55,mx:.6}),post:D=>c08_globo(D,760,-790,tt-t-.35,'buenas noches')}),[330,-1010,1300],[400,-970,1160]); S(t+.4,'pop',{g:.6}) }
  { const t=en(3,'y les contestaste',-.05), g0=en(3,'los mismos tres golpes',.35), g=[g0,g0+.4,g0+.8]; P(t,()=>cucharon({golpes:g,luz:'bombilla',ropa:'camiseta',gato:0}),[330,130,1420],[430,200,1200]); S(g[0],'cucharon',{n:3,paso:.4}) }
  { const t=en(3,'Eras un hombre solo',-.05); P(t,()=>mundo({...ESTADO[1],latas:0,mesaC:[],luces:LB(620,-420,1300),gente:D=>c08_pila(D,620,-8)}),[-60,-1040,1880],[190,-860,1180]); S(t+1.3,'metal',{g:.5}) }
  { const t=en(3,'y durante dos semanas',-.05), z=en(3,'vivían tres',-.05); P(t,()=>mundo({...ESTADO[1],latas:26,luces:LB(560,-420,1300),gente:D=>c08_tres(D,z)}),[-60,-1010,1700],[20,-900,1340]); S(z+.05,'pop'); S(z+.3,'pop'); S(z+.75,'boom',{g:.5}) }

  // ── p4 · mucha gente
  const K0=en(4,'das tres golpes',.3), K=[K0,K0+.38,K0+.76];
  { const t=ini(4,-.05); P(t,()=>EN({corteS:1,golpes:K,cap:tt<K[0]-.35?{alza:li(.5,0,sv(t,K[0]-.4)),my:.6}:{pega:pega(K),my:.7},susto:1}),[120,-10,1790],[200,28,1700]); S(t+.3,'roce',{dur:.5}); S(K[0],'cucharon',{n:3,paso:.38}) }
  { const t=en(4,'procurando que suenen',-.05); P(t,hoja(D=>c08_multitud(D,t)),[120,60,1680],[50,30,1820]); S(t,'papel'); [.3,.6,.9,1.2].forEach(x=>S(t+x,'lapiz')) }
  { const t=en(4,'Debajo de la silla',-.05); P(t,()=>EN({corteS:1,cap:{alza:.05,my:.9,mx:0,lid:.03,sudor:1}}),[330,440,1140],[180,50,1670]) }
  { const t=en(4,'durante un minuto',-.05); P(t,()=>c08_reloj({hora:[3,11+c01((tt-t)/1.6)],luz:'noche',foco:[960,540,900]}),[520,190,960],[570,220,860]); [.1,1].forEach(x=>S(t+x,'tic')) }
  { const t=en(4,'Luego oyes unos',-.05), z=en(4,'arrastrando los pies',-.05); P(t,()=>CO({cuarto:Q9,guardia:1,guardiaO:{...UN,lid:.02,my:.8},veladas:{entrada:.5,cuarto:.1},post:D=>c08_pasos(D,t)}),[6050,-2700,4000],[5150,-2150,4700]); for(let i=0;i<6;i++)S(t+.55+i*.56,'roce',{dur:.32,lejos:1,g:Math.max(.25,.8-i*.08),pan:.2-i*.1}) }
  { const t=en(4,'arrastrando los pies',-.05); P(t,()=>EN({cap:{alza:0,my:.75,mx:li(.7,-.95,c01((tt-t)/1.6)),gira:li(4,-6,c01((tt-t)/1.6)),lid:.03}}),[450,250,560],[430,240,600]); S(t+.2,'roce',{dur:.32,lejos:1,g:.35}); S(t+.8,'roce',{dur:.32,lejos:1,g:.25}) }
  { const t=en(4,'Te sudan las manos',-.05); P(t,()=>cucharonR({ropa:'uniforme',k:.02+.015*sn(17),post:D=>c08_sudor(D,t)}),[360,450,900],[410,490,780]); S(t+.6,'gota') }
  const Z=en(4,'Y entonces',-.05), ZA=()=>sv2(c01((tt-Z-.25)/1.1));
  { const t=Z; P(t,()=>EN({sombraP:ZA()}),[900,640,700],[930,665,600]); S(t+.4,'roce',{dur:.7,g:.7}); S(t+1.3,'crujido',{dur:.25,g:.6}) }
  { const t=en(4,'al otro lado de la puerta',-.05), z=en(4,'la voz de Fermín',0); P(t,()=>EN({sombraP:1,susto:tt>z?1:0,cap:{alza:0,mx:li(0,.95,sv(t+.5,t+.7)),my:.1*sv(z,z+.3),lid:.02*(1-sv(z,z+.2)),gira:3*sv(z,z+.3),sudor:1}}),[400,230,1300],[465,245,570]); S(t+.5,'latido',{n:2}); S(z+.2,'respira',{dur:.9,g:.6}) }
  { const t=en(4,'Tres no, capitán',-.05); P(t,()=>EN({sombraP:1}),[960,690,600],[985,705,540]); S(t+.03,'boom',{g:.5}) }
  { const t=en(4,'Ahí fuera eres uno',-.05); P(t,()=>EN({sombraP:1,susto:1,cap:{mx:li(.95,0,sv(t+1.3,t+1.6)),my:0,lid:0,gira:2,sudor:1}}),[400,190,1160],[90,40,1740]); S(t+1.4,'latido',{n:3}); S(t+.9,'viento',{dur:1.8,g:.4}) }
});

// ── lo propio del capítulo ──
// el despertador en su lata, pero en casa de la familia: papel de flores en vez de la pared del búnker
const c08_papel=(D,y)=>{ D.f(`M-200 -200H2120V${y+4}H-200z`,'#bfa884'); for(let i=-2;i<13;i++){ const X=i*168; if(i&1)D.brillo(`M${X} -200H${X+168}V${y}H${X}z`,'#a8906c',.5); D.l(`M${X} -200V${y}`,4,'#a08763'); for(let j=-1;j<5;j++)D.g(`translate(${X+84} ${j*200+(i&1)*100+40}) scale(1.5)`,()=>{ D.l('M0 14Q2 34 -4 50',2.4,'#7e8a66'); D.f('M-2 34Q-18 34 -22 22Q-8 20 -2 34zM0 42Q16 40 20 28Q6 28 0 42z','#7e8a66'); D.p('M0 -26a11 11 0 0 1 14 14a11 11 0 0 1 -4 20a11 11 0 0 1 -20 0a11 11 0 0 1 -4 -20a11 11 0 0 1 14 -14z','#8a6a4a',2.6); D.f(el(0,-6,5,5),'#d8b48c') }) } };
const c08_reloj=o=>{ const p=window.insPared, q=window.insMesa; window.insPared=()=>{}; window.insMesa=(D,y,...r)=>{ c08_papel(D,y); q(D,y,...r) }; try{ relojLata(o) }finally{ window.insPared=p; window.insMesa=q } };
// el puño del padre en el suelo de tablas de la entrada, donde contestó anoche
function c08_tablas(ts){ const D=Pintor('color'); D.gros=.6; C.save(); const q=(a,b,c,d)=>`M${a} ${b}H${c}V${d}H${a}z`, r=rnd(8), w=214; D.f(q(-200,-200,2120,1280),'#7d5a3e');
  for(let i=0;i<11;i++){ const x=-190+i*w; D.brillo(q(x,-200,x+w,1280),i%3===1?'#2b1c2a':'#ffe0a8',i%3===1?.13:i%3?.03:.09); for(let j=0;j<7;j++){ const X=x+22+r()*(w-44),y=-180+r()*1200,l=130+r()*360; D.l(`M${X} ${y}q${-8+r()*16} ${l*.3} 0 ${l*.5}t0 ${l*.5}`,3.4,'#5f422e') } if(i%4===2){ const y=100+r()*700; D.l(el(x+w/2,y,17,40)+el(x+w/2,y,7,18),3.6,'#5f422e') } const c=-60+((i*431)%1100); for(const y of[c,c+760]){ D.l(`M${x} ${y}H${x+w}`,8,'#3d291d'); for(const k of[-26,26])for(const z of[30,w-30])D.k(x+z,y+k,6,6,'#3b3a42') } D.l(`M${x} -200V1280`,10,'#3d291d'); D.l(`M${x+8} -200V1280`,3,'#a67c58') }
  D.brillo('M1180 -200L2000 -200L1560 1280L760 1280z','#dfe9ff',.16);
  let m=9,g=0; for(const t of ts){ m=Math.min(m,tt<t?t-tt:(tt-t)*.55); if(tt>=t&&tt<t+.5)g=Math.exp(-(tt-t)*9) } const al=c01(m/.2)*.9, X=980, Y=620;
  for(const t of ts){ const d=tt-t; if(d<0||d>1.1)continue; for(let k=0;k<3;k++){ const R=110+k*70+d*430; C.save(); C.globalAlpha*=(1-d/1.1)*.85/(1+k*.35); D.l(el(X+20,Y+20,R,R*.8),12-k*3,'#ffe6b0'); C.restore() } }
  if(g>.05)for(let i=0;i<16;i++){ const a=i*.41; D.k(X+Math.cos(a)*(140+(1-g)*230),Y+20+Math.sin(a)*(110+(1-g)*170),6,5,'#c9b89a') }
  D.brillo(el(X+30+al*50,Y+40+al*20,190-al*30,120-al*20),'#170b2b',.42); manoC(D,X+80-al*70,Y+44-al*130,22-al*8,1.75*(1+al*.08),{ropa:'b2_padre',sucio:.6,guante:0,agarra:'puno',esp:1});
  C.restore(); luz([[0,'#dfe6ff'],[.45,'#8f97cc'],[1,'#2a2648']],980,600,1250) }
const c08_som=(D,x,y,a,b=a*.2,k=.42)=>{ for(const q of[1,.72])D.brillo(el(x,y,a*q,b*q),'#170b2b',k*.6) };
const c08_recuerdo=(a=.4)=>{ C.save(); C.globalCompositeOperation='color'; C.globalAlpha=a; C.fillStyle='#6f7fc4'; C.fillRect(V[0]-20,V[1]-20,V[2]+40,V[3]+40); C.restore() };
function c08_portada(D){ const K=(x)=>{ D.v(el(x,740,120,44),'#d9c48c',6,6,6); D.l(el(x,740,190,72),4); D.l(el(x,740,262,102),3) }; K(560); K(1000); K(1440); D.l('M240 900H1760',5);  }
// los tazones del desayuno, uno delante de cada uno: los de ellos, llenos y sin tocar
function c08_tazones(D){ [330,645,960,1275,1590].forEach((x,i)=>{ const y=800; c08_som(D,x+6,y+6,66,9); D.v(`M${x-58} ${y-52}H${x+58}Q${x+52} ${y+2} ${x+24} ${y+4}H${x-24}Q${x-52} ${y+2} ${x-58} ${y-52}z`,['#c9d3d0','#d8c49a','#b9c6d2','#d8c49a','#c9d3d0'][i],5.5,7,6); D.v(el(x,y-52,58,13),'#8c4a34',4.5,0,0); for(const k of[-28,-8,14,32])D.k(x+k,y-53+(k%3),8,5,'#a8604a') }) }
function c08_cuchara(D,x,y,b){ D.g(`translate(${x} ${y+b*6}) rotate(38) scale(.8)`,()=>{ D.v('M0 -9H210V9H0z','#b9c0bd',6,0,5); D.v(el(-34,0,52,34),'#b9c0bd',7,6,6); D.f(el(-36,-6,36,18),'#8c4a34') }); manoC(D,x+126,y+100+b*6,232,.82,{agarra:'puno',ropa:'camisa',guante:0,sucio:.4}) }
// cinco y cinco
const c08_cab=(D,q,x,y,s,o={})=>q==='capitan'?cap(D,x,y+20,s*1.02,{busto:1,sinBr:1,ropa:'camisa',lid:.3,...o}):vecF(D,x,y,s,q,{busto:1,br:[null,null],lid:.25,...o});
function c08_cuenta(D,t){ dibuja(D,t-.9,1.1,130,()=>{ ['cartero','dama','fermin','pocero','padre'].forEach((q,i)=>{ const x=300+(i%3)*190+(i>2?95:0),y=i>2?930:640; fal(D,q,x,y,1.2,{busto:1,br:[null,null],hueco:.5,tizne:.8,sombrero:1}) }); ['capitan','madre','nino','nina','bebe'].forEach((q,i)=>{ const x=1180+(i%3)*190+(i>2?95:0),y=i>2?930:640; c08_cab(D,q,x,y,q==='nino'||q==='nina'?1.45:q==='bebe'?1.7:1.2) }) }); trazo(D,'M960 180V980',9,D.T,t,.2); escribe(D,440,270,170,'5',R_,-3,t+.35,.2); escribe(D,1320,270,170,'5',D.T,-3,t+.6,.2) }
// uno de los tuyos, de cerca
function c08_uno(D,q,y,s,o){ vecF(D,o.x??770,y,s,q,{sucio:.5,gira:sn(1.1)*2.4,br:[[103,28],[77,28]],...o}) }
// el bebé, que se va de lado
function c08_bebe(D,t,z){ const k=sv2(c01((tt-z)/.45)), a=sn(3)*3*(1-k)+72*k; D.v('M-100 1010H1500V1200H-100z','#8a6243',7,0,10); c08_som(D,690,1016,210,26,.6); D.v('M420 1012Q690 960 960 1012Q690 1050 420 1012z','#8fb0b8',6,8,8); D.g(`rotate(${a.toFixed(2)} 730 1004)`,()=>vecF(D,690,1010,4.6,'bebe',{sentado:'suelo',sucio:.3,mx:.4,lid:k>.6?0:.1,boca:k>.6?'o':undefined,susto:k>.6?1:0})) }
// las dos salidas, y las dos dan a lo mismo
function c08_dos(D,t,a,b,c){ const F=(x,t0,m,q)=>{ escribe(D,x,300,96,m,D.T,-2,t0+.1,.4); if(q)dibuja(D,t0-.1,.7,50,()=>q(x)); }; F(280,t,'decir que no',x=>{ cap(D,x+230,820,1.7,{ropa:'camisa',lid:.4,gira:-6,br:[[60,40],[120,40]]}) }); F(1090,b,'ir con alguien',x=>{ cap(D,x+150,820,1.6,{ropa:'camisa',lid:.3,br:[[104,28],[76,28]]}); vecF(D,x+400,820,1.6,'madre',{br:[[103,28],[77,28]]}) });
  escribe(D,330,960,104,'lo saben',R_,-3,a+.15,.4); escribe(D,1180,960,104,'lo saben',R_,-3,c-.1,.2); trazo(D,'M250 330L820 850',13,R_,a+.1,.2); trazo(D,'M820 340L260 850',13,R_,a+.28,.2); trazo(D,'M1060 330L1690 850',13,R_,c,.18); trazo(D,'M1690 340L1070 850',13,R_,c+.14,.18); trazo(D,'M960 200V1000',6,D.T,t,.25) }
// abrocharse hasta el cuello
function c08_cuello(t,z){ const u=tt-t, D=Pintor('color'); D.gros=.6; C.save(); C.fillStyle=grad(0,-100,0,1180,[[0,'#8a6f86'],[1,'#5a4560']]); C.fillRect(-200,-200,2320,1500); for(let x=-140;x<2100;x+=120)D.brillo(`M${x} -160V1240`,'#6e5670',.5,34);
  const k=sv(z+.1,z+.5), s=5.6, Y=1500, yb=[960,860,730,640], v=c01(u/(z-t+.4))*3, i=Math.min(2,Math.floor(v)), y=li(yb[i],yb[i+1],sv2(c01((v-i)/.55)));
  cap(D,960,Y,s,{ropa:'uniforme',sucio:.3,lid:.5,my:.9*(1-k),gira:li(5,0,k)+sn(1)*.6,sinBr:1}); const by=y;
  manoC(D,900,by+70,-28,1.05,{agarra:'pinza',ropa:'uniforme',guante:0}); manoC(D,1044,by+74,-152,1.05,{agarra:'pinza',ropa:'uniforme',guante:0,esp:-1}); D.k(972,by+6,17,17,'#c9a24a'); D.l(el(972,by+6,17,17),5); C.restore(); luz([[0,'#ffe0b0'],[.5,'#e0a888'],[1,'#4a3560']],760,420,1400) }
// el perro se queda con los niños
function c08_perro(D,t){ const u=tt-t; D.v('M650 964Q1050 900 1460 964Q1060 1040 650 964z','#4f6d8a',6,8,10); vecF(D,830,960,1.9,'nino',{sentado:'suelo',sucio:.5,mx:.7,my:.3,gira:4+sn(1.3)*2,br:[[103,28],[20+sn(6)*8,46]]}); vecF(D,1260,960,1.95,'nina',{sentado:'suelo',sucio:.5,mx:-.7,my:.3,gira:-5+sn(1.5)*2,br:[[160-sn(6)*8,46],[77,28]]}); c08_som(D,1050,966,120,16); perro(D,1050,960,2.1,{f:0}) }
// el vaho de los cuatro que respiran
function c08_aliento(D,t){ C.save(); C.globalCompositeOperation='screen'; [[105,300,0],[295,300,.35],[485,296,.7],[545,420,.5]].forEach(([x,y,f])=>{ for(let i=0;i<2;i++){ const u=((tt-t)*.55+f+i*.5)%1, a=Math.sin(u*Math.PI)*.75; C.globalAlpha=a; C.strokeStyle='#dfeaff'; C.lineWidth=5; C.lineCap='round'; for(const q of[-1,0,1]){ const X=x+q*20,Y=y-20-u*110; C.beginPath(); C.moveTo(X,Y+44); C.bezierCurveTo(X+14*Math.sin(tt*2+q),Y+26,X-14,Y+12,X+q*8,Y); C.stroke() } } }); C.restore() }
// tres golpes con el mismo espacio
function c08_regla(D,t){ const X=[420,960,1500]; X.forEach((x,i)=>{ const q=t+.35+i*.4; dibuja(D,q,.12,3,()=>D.k(x,470,46,46,D.T)); for(const r of[86,130])trazo(D,el(x,470,r,r),6,D.T,q+.05,.16) }); trazo(D,'M200 720H1720',7,D.T,t+.1,.3); let d=''; for(let x=240;x<1720;x+=60)d+=`M${x} 720v${(x-240)%180?20:40}`; trazo(D,d,4,D.T,t+.2,.4); trazo(D,'M440 640H940M440 640l30 -22M440 640l30 22M940 640l-30 -22M940 640l-30 22',8,R_,t+1.4,.3); trazo(D,'M980 640H1480M980 640l30 -22M980 640l30 22M1480 640l-30 -22M1480 640l-30 22',8,R_,t+1.55,.3); escribe(D,600,900,104,'igual',R_,-2,t+1.6,.2); escribe(D,1140,900,104,'igual',R_,-2,t+1.75,.2) }
function c08_globo(D,x,y,u,m){ const k=sv2(c01(u/.25)); if(k<=0)return; D.g(`translate(${x} ${y}) scale(${k})`,()=>{ D.v('M-190 -70Q-196 -112 -90 -116H110Q206 -110 200 -40Q196 24 90 26L120 84L40 28H-90Q-194 24 -190 -70z','#efe6d0',6,6,6); D.t(-160,-22,68,m,'#1f1b1d') }) }
// veintiocho latas, y encima él
function c08_pila(D,x,y){ const C_=['#8c2f28','#3c7a6a','#c9a24a','#4f6d8a','#b8762f'], s=2.6, w=26*s+4, h=34*s; let n=0; for(const [f,q] of[[0,10],[1,8],[2,6],[3,4]])for(let i=0;i<q;i++)lata(D,x+(i-(q-1)/2)*w,y-f*h,C_[(n++*7)%5],s); const Y=y-4*h; cap(D,x,Y+216,2.33,{ropa:'camiseta',lid:.42,mx:sn(.6)*.7,my:.1,gira:sn(.9)*3,busto:1,br:[[100,28],[80,28]]}); for(const k of[-1,1]){ const a=sn(1.6,k)*5; D.g(`rotate(${a.toFixed(2)} ${x+k*52} ${Y})`,()=>{ D.v(`M${x+k*52-30} ${Y}L${x+k*56-25} ${Y+122}H${x+k*56+25}L${x+k*52+30} ${Y}z`,'#7f93a6',6,6,5); D.v(`M${x+k*62-40} ${Y+146}q-2 -34 40 -34t42 34z`,'#241d22',5,4,4) }); D.v(`M${x+k*52-44} ${Y-20}Q${x+k*52-46} ${Y-66} ${x+k*52} ${Y-66}T${x+k*52+44} ${Y-20}Q${x+k*52+38} ${Y+30} ${x+k*52} ${Y+30}T${x+k*52-44} ${Y-20}z`,'#8b9fb2',6,7,6); D.l(`M${x+k*52-20} ${Y+8}q20 12 40 0`,3.5) } }
// los tres que ellos creyeron oír
function c08_tres(D,z){ [[560,0],[250,1],[870,2]].forEach(([x,i])=>{ const k=i?sv(z+(i-1)*.25,z+(i-1)*.25+.18):1; if(k<=.01)return; C.save(); C.globalAlpha=k; cap(D,x,-8,2.33,{ropa:'camiseta',lid:.35,mx:i===1?.6:i===2?-.6:0,gira:sn(.9)*2,br:[[104,28],[li(76,-40,Math.max(0,sn(5)))*0+76,28]]}); C.restore() }) }
// mucha gente: todos eres tú
function c08_multitud(D,t){ for(let f=0;f<3;f++)for(let i=0;i<7-f%2;i++){ const q=t-.15+(f*7+i)*.05, x=250+i*236+(f%2)*118, y=590+f*230; if(tt>q)dibuja(D,q,.12,12,()=>cap(D,x,y,1.15,{ropa:['uniforme','camisa','camiseta'][(f+i)%3],sinGorra:(i*3+f)%4===2?1:0,lid:.2+.1*((i+f)%4),mx:((i*5+f)%3)-1,gira:sn(3,i+f)*4,br:[[104,28],[-60+18*Math.sin(tt*9+i*2+f),44]]})) } escribe(D,560,220,130,'¡somos muchos!',R_,-3,t+.7,.5) }
// la tierra de abajo, oscura pero tierra: solo aclara lo que se iba a negro (las ondas y las luces quedan por encima)
function c08_fondo(){ const r=rnd(47), x0=V[0]-60, x1=V[0]+V[2]+60, y0=-150, y1=V[1]+V[3]+60, f=y=>c01((y-y0)/900); C.save(); C.globalCompositeOperation='lighten';
  C.fillStyle=grad(0,y0,0,3700,[[0,'rgba(50,33,31,0)'],[.2,'#32211f'],[1,'#2b1d1c']]); C.fillRect(x0,y0,x1-x0,y1-y0); C.lineCap='round'; C.lineWidth=16; C.strokeStyle='#432d29';
  for(const [y,a,q] of[[1500,60,1],[2250,52,4],[3000,58,7]]){ C.globalAlpha=f(y)*.8; C.beginPath(); for(let x=-6200;x<=10400;x+=200){ const Y=y+Math.sin(x/900+q)*a+Math.sin(x/340+q*2)*a*.4; x===-6200?C.moveTo(x,Y):C.lineTo(x,Y) } C.stroke() }
  for(let i=0;i<150;i++){ const x=-6200+r()*16600,y=500+r()*3200,s=20+r()*r()*58; C.globalAlpha=f(y)*.85; C.fillStyle=['#4d3833','#44302c','#574039'][i%3]; C.beginPath(); C.ellipse(x,y,s,s*(.5+r()*.25),r()*.8-.4,0,7); C.fill() } C.restore() }
// los pasos que se alejan por debajo: solo la vibración, nada que ver
function c08_pasos(D,t){ const u=tt-t; C.save(); C.globalCompositeOperation='screen'; C.lineCap='round'; for(let i=0;i<7;i++){ const q=u-.55-i*.56; if(q<0||q>1.9)continue; const x=7260-i*300,y=-560+i*46,a=Math.max(0,1-q/1.9)*(1-.07*i); C.strokeStyle='#ffd98a'; for(let j=0;j<2;j++){ const r=60+q*70+j*64; C.globalAlpha=a*(.9-j*.45); C.lineWidth=20-j*8; C.beginPath(); C.ellipse(x,y,r,r*.3,0,0,7); C.stroke() } C.globalAlpha=a; C.lineWidth=34; C.beginPath(); C.moveTo(x+110*(1-sv2(c01(q/.35))),y); C.lineTo(x-8,y); C.stroke() } C.restore() }
function c08_sudor(D,t){ [[600,730,0],[742,770,.45],[668,800,.8]].forEach(([x,y,f],i)=>{ const u=((tt-t)*.55+f)%1.2; if(u>1)return; const Y=y+Math.pow(Math.max(0,u-.35)/.65,2)*150,r=8+Math.min(1,u*3)*7; D.v(`M${x} ${Y-r*1.9}q${r*1.1} ${r*1.5} ${r*.9} ${r*2.2}q${-r*.9} ${r*1.1} ${-r*1.8} 0q0 ${-r*.8} ${r*.9} ${-r*2.2}z`,'#d2e6f6',4,2,2) }) }
