// 7 · Día 19: La guardia
capitulo(7, m=>{ const {P,E,en,tras,ini,fin,S,R}=m;
  const CA={ropa:'camisa',sucio:.4}, tarde=(t,a,b,k=1)=>k*Math.round(8*sv(t+a,t+b))/8;           // la sonrisa llega tarde, a saltos chicos (los falsos se guardan pintados)
  const pie=(D,x,y,s,o={})=>fig(D,'capitan',x,y,s,{cad:[0,-98],tor:-3+sn(.8)*.9,cab:sn(1.1)*2,p1:[-14,0,0],p2:[22,0,0],m1:[26,-118],m2:[56,-120],lid:.25,mx:.8,...CA,...o});
  // la entrada por la mañana, con el del pozo en la silla
  const EP=(o={},per={})=>entrada({hora:'manana',quien:'pocero',hueco:1,...o,persona:{hueco:1,mx:0,my:0,...per}});
  // la noche: el cenital y tu colchón
  const N10=['nina','nino','madre',null,'falFermin','capitan','falCartero','falPocero',null,'falDama'], N11=['nina','nino','madre','falPadre','falFermin','capitan','falCartero','falPocero',null,'falDama'];
  const MIO=(o={})=>cuartoG({cam:'mio',hora:'noche',ropa:'camisa',detras:0,silla:'padre',hueco:1,...o});
  const VOTO=['fermin','falCartero','falDama','falPocero'];
  P(0,portadilla('Día 19','La guardia',0,D=>c07_portada(D),120),[0,0,1920],[60,34,1800]);

  // ── p0 · muy derecho
  { const t=en(0,'Por la mañana',-.05); P(t,()=>cuartoG({cam:'fila',hora:'manana',silla:'falPocero',camas:['nina','nino','madre','padre',null,null,null,null,null,null],ropa:'camisa',hueco:1,puerta:1}),[120,20,1700],[900,120,760]); S(t+.1,'pajaros',{dur:1.6,g:.5}); S(t+1.2,'crujido',{dur:.5,g:.5}); R(t+.35,en(0,'y la cara tiznada',.2),'LA ENTRADA',10,4) }
  { const t=en(0,'sentado en la entrada',-.05); P(t,()=>EP(),[60,40,1760],[240,150,1330]); S(t+.05,'boom',{g:.45}); S(t+.9,'tic',{g:.6}) }
  { const t=en(0,'con las manos en las rodillas',-.05); P(t,()=>EP(),[390,480,680],[430,570,600]); S(t+.3,'roce',{dur:.3,g:.5}); S(t+1.1,'tic',{g:.6}) }
  { const t=en(0,'y la cara tiznada',-.05); P(t,()=>EP(),[430,250,600],[500,285,440]); S(t+.05,'zumbido',{dur:1,g:.5}) }
  { const t=en(0,'Le das los buenos días',-.05), z=en(0,'y te los devuelve'); P(t,()=>EP({gente:D=>pie(D,240,968,2.5,{m2:[li(56,70,sv(t+.15,t+.5)),li(-120,-262,sv(t+.15,t+.5)*(1-sv(z,z+.4)))],cab:sn(1.1)*2+8*pul(t+.75,.5)})},{gira:0,my:.5*sv(z+.55,z+.75)*(1-sv(z+.95,z+1.15))}),[-60,60,1440],[0,90,1320]); S(t+.3,'roce',{dur:.3}); S(z+.6,'tic') }
  { const t=en(0,'Los niños le preguntan',-.05), z=en(0,'si había monstruos',-.05); P(t,()=>{ const g=sv(z,z+.3); EP({rendija:0,gente:D=>{ const b=sn(3)*3; verE(D,'nina',980,1180+b*.4,3.1,{sucio:.6,gira:-6+sn(.9)*3,br:[[104,26],[78,26]]}); verE(D,'nino',470,1190-g*8,3.1,{sucio:.6,gira:6+sn(1.4)*4,br:[[li(104,-140,g)+sn(9)*5*g,li(26,46,g)],[li(76,-40,g)-sn(9)*5*g,li(26,46,g)]]}) }}) },[90,190,1420],[170,270,1240]); S(t+.3,'golpecito',{g:.5}); S(z+.15,'whoosh',{g:.6}); S(z+.6,'risa',{g:.35}) }
  { const t=en(0,'y él les sonríe',-.05); P(t,()=>EP({},{sonrie:tarde(t,.5,.75),my:.7}),[400,240,680],[425,260,620]); S(t+.55,'crujido',{dur:.25,g:.7}) }
  { const t=en(0,'Le comentas, sin darle',-.05); P(t,()=>EP({hora:'manana',gente:D=>{ cap(D,1500,1010,2.62,{...CA,lid:.42,mx:sn(.8)>0?-.9:.5,my:-.3,gira:sn(1.3)*3-3,br:[[108,28],[70+sn(1.7)*3,34]]}) }}),[840,160,1160],[930,200,1030]); S(t+.5,'roce',{dur:.3}); S(t+1.3,'masca',{g:.3}) }
  { const t=en(0,'que habías pensado en hacer',-.05), z=en(0,'en tu jardín',-.05); P(t,hoja(D=>c07_pozo(D,t,z)),[60,30,1800],[190,90,1560]); S(t,'papel'); S(t+.4,'lapiz'); S(t+1.2,'lapiz'); S(z+.1,'raya',{dur:.4}) }
  { const t=tras(0,'pozo en tu jardín',-.02); P(t,()=>EP({gente:D=>pie(D,240,968,2.5,{lid:.1,mx:1,cab:-3})}),[-40,120,1260],[-10,130,1200]); S(t+.35,'tic') }
  { const t=en(0,'Ayer ese hombre',-.05); P(t,()=>c07_ayer(t),[380,190,1300],[470,230,1100]); S(t,'whoosh',{g:.5}); [.3,.75,1.2,1.7,2.2].forEach(x=>S(t+x,'masca',{g:.55})) }
  { const t=en(0,'Qué interesante',-.05), z=ini(1,-.05); P(t,()=>EP({},{gira:0,habla:tt<tras(0,'Qué interesante')-.1?.3+.25*Math.sign(Math.sin((tt-t)*17)):0,sonrie:tarde(z,-.6,-.4,.8)}),[486,262,466],[528,288,374]); S(t+.02,'boom',{g:.4}); S(z-.55,'crujido',{dur:.2,g:.5}) }

  // ── p1 · una cola
  { const t=ini(1,-.05); P(t,()=>EP({rendija:0,gente:D=>{ cap(D,1130,1330,3.7,{...CA,lid:.05+.35*(1-sv(t+.3,t+.8)),mx:-.9*(1-sv(t+1.3,t+1.6)),my:-.1,gira:-4+sn(.9)*1.6,sudor:1,br:[[104,28],[76,28]]}) }}),[300,120,1500],[470,190,1200]); S(t+.4,'latido',{n:2}); S(t+2.1,'gota') }
  { const t=en(1,'Los juntaste a todos',-.05), z=en(1,'para que nadie',-.05); P(t,hoja(D=>c07_juntos(D,t,z)),[60,30,1800],[150,70,1700]); S(t,'papel'); S(t+.5,'lapiz'); S(t+1,'lapiz'); S(z+.4,'raya',{dur:.8}) }
  { const t=en(1,'y Fermín consiguió',-.05), z=en(1,'hubiera uno',-.05); P(t,()=>mesaG({cam:'frente',hora:'tarde',turno:0,sonrie:.35,hueco:1,madre:0,nina:0,nino:0}),[540,330,860],[620,370,700]); S(t+.4,'tic'); S(z,'boom',{g:.35}) }
  { const t=en(1,'sentado en una silla',-.05); P(t,()=>cuartoG({cam:'fila',hora:'noche',silla:'padre',camas:N10,ropa:'camisa',hueco:1,capOjos:0}),[60,30,1800],[1010,120,620]); S(t+.1,'viento',{dur:1.8,g:.5}); S(t+1.5,'crujido',{dur:.4,g:.5}) }
  { const t=en(1,'lejos de los demás',-.05), z=en(1,'a oscuras',-.02); P(t,()=>entrada({hora:'noche',quien:'padre',persona:{hueco:0,respira:1,sonrie:0,lid:.45+.4*Math.max(0,sn(1.1)),gira:sn(.7)*6,sucio:.6},post:()=>capa(.62*sv(z,z+.12),()=>{ C.fillStyle='#070511'; C.fillRect(V[0]-20,V[1]-20,V[2]+40,V[3]+40) })}),[20,20,1840],[210,130,1460]); S(t+.2,'respira',{dur:1.1,g:.6}); S(z+.03,'interruptor',{g:.7}) }
  { const t=en(1,'La guardia se hace',-.05); P(t,()=>cuartoG({cam:'fila',hora:'noche',silla:null,camas:N10,ropa:'camisa',hueco:1,capOjos:0,puerta:1}),[1000,130,640],[1070,170,480]); S(t+.5,'crujido',{dur:.5,g:.5}) }
  { const t=en(1,'Era tu plan',-.05), z=en(1,'y lo ha convertido',-.05); P(t,hoja(D=>c07_cola(D,t,z)),[60,30,1800],[170,70,1600]); S(t,'papel'); S(t+.4,'lapiz'); S(z+.2,'lapiz'); S(z+.9,'raya',{dur:.6}) }

  // ── p2 · la votación
  { const t=ini(2,-.05), z=en(2,'vigilen dos',-.1); P(t,()=>{ const d=sv(z,z+.3); calleM({cam:'mesa',quien:['fermin','falCartero','falDama','falPocero','padre','madre','nino','nina'],hueco:.5,cap:0,p:{cartero:{br:[[103,28],[77,28]],habla:0,hueco:.5,mx:-.9},fermin:{hueco:.5},dama:{cuna:0,perro:0,hueco:.5},pocero:{hueco:.5}},gente:D=>cap(D,318,1000,2.06,{...CA,lid:.2,mx:.9,gira:sn(1.3)*2.4,br:[[li(108,236,d)+sn(5)*2*d,li(28,60,d)],[72,28]]})}) },[20,140,1500],[-60,220,1240]); S(t+.1,'pajaros',{dur:1.4,g:.4}); S(z+.15,'pop',{g:.7}) }
  { const t=en(2,'Lo propones bien',-.05), z=en(2,'con argumentos',-.05); P(t,()=>calleM({cam:'voto',quien:['falCartero'],en:{cartero:[950,925,1.72]},p:{cartero:{br:[[103,28],[77,28]],mx:-.8}},gente:D=>{ const a=sn(4.2),n=tt>z?1:0; cap(D,452,925,1.72,{...CA,lid:.12,mx:.8,my:.1,gira:a*4,br:[[150+a*14,46],[30-a*22-n*30,48+n*8]]}) }}),[170,330,980],[230,370,860]); S(t+.3,'golpecito'); S(z+.1,'golpecito'); S(z+.5,'golpecito') }
  { const t=en(2,'y Fermín contesta',-.05); P(t,()=>calleM({cam:'voto',quien:['nino','madre'],gente:D=>fal(D,'fermin',620,1010,2.4,{hueco:1,sonrie:0,habla:tt>t+.4?.25+.2*Math.sign(Math.sin((tt-t)*13)):0,mx:-.6,br:[[103,28],[77,28]]})}),[290,280,760],[335,300,660]); S(t+.4,'tic') }
  { const t=en(2,'que dos se ponen',-.05), z=en(2,'y no vigilan nada',-.05); P(t,hoja(D=>c07_charla(D,t,z)),[60,30,1800],[150,70,1640]); S(t,'papel'); S(t+.4,'lapiz'); S(t+.9,'masca'); S(t+1.3,'masca'); S(z+.2,'raya',{dur:.3}) }
  { const t=en(2,'y sugiere votar',-.05); P(t,()=>calleM({cam:'voto',quien:[],gente:D=>c07_grupo(D,{f:[0,0,0,0],habla:1,t})}),[40,80,1840],[-40,190,1500]); S(t+.5,'tic') }
  { const t=en(2,'Levantan la mano',-.05), H=[en(2,'mano Fermín',.12),en(2,'el cartero',.05),en(2,'la señora',.05),en(2,'y el hombre',.1)], sub=()=>H.map(h=>sv(h,h+.34));
    P(t,()=>calleM({cam:'voto',quien:[],gente:D=>c07_grupo(D,{f:sub()})}),[-90,230,880],[20,210,980]);
    const c=en(2,'la señora y el hombre',-.08); P(c,()=>calleM({cam:'voto',quien:[],gente:D=>c07_grupo(D,{f:sub()})}),[560,130,1180],[740,120,1240]); H.forEach(h=>S(h+.05,'whoosh',{g:.55})); H.forEach(h=>S(h+.32,'golpecito',{g:.6})) }
  { const t=en(2,'los cuatro a la misma',-.05); P(t,()=>c07_manos(t),[20,20,1880],[110,60,1700]); S(t+.1,'boom',{g:.5}); S(t+.3,'viento',{dur:1.3,g:.4}) }
  { const t=en(2,'Levantas la mano tú',-.05), z=en(2,'y la levanta la madre',-.05); P(t,()=>calleM({cam:'voto',quien:[],gente:D=>c07_grupo(D,{f:[1,1,1,1],c:sv(t+.15,t+.6),m:sv(z+.3,z+.7)})}),[150,250,960],[400,280,900]); S(t+.35,'roce',{dur:.3}); S(z+.5,'roce',{dur:.3}); S(z+.9,'golpecito',{g:.4}) }
  { const t=en(2,'El padre, que es',-.05); P(t,()=>calleM({cam:'voto',quien:['nina','nino'],en:{nina:[640,900,1.7],nino:[1290,900,1.7]},p:{nina:{mx:.9,my:-.8},nino:{mx:-.9,my:-.8}},gente:D=>c07_gen(D,'padre',960,1000,2.3,{sonrie:.7,rie:.3*sv(t+1,t+1.3),mx:sn(1.1)*.6,gira:sn(1.5)*3,br:[[120+sn(3)*3,40],[60-sn(3)*3,40]]})}),[430,180,1080],[480,230,960]); S(t+.7,'pop',{g:.5}); S(t+1.9,'risa',{g:.35}) }
  { const t=en(2,'y no quiere que nadie',-.05), z=en(2,'que tiene miedo',-.05); P(t,()=>calleM({cam:'voto',quien:['fermin','falPocero'],en:{fermin:[1330,900,1.6],falPocero:[600,890,1.6]},p:{pocero:{mx:.9},fermin:{mx:-.9}},gente:D=>{ const c=sv(z,z+.3); c07_gen(D,'padre',960,1090,2.9,{sonrie:.6-.5*c,mx:li(.9*Math.sign(sn(2.2)),.9,c),my:0,gira:c*4,sudor:1,br:[[103,28],[77,28]]}); if(c>.05)c07_gota(D,1008,420+50*c01((tt-z)/1),1.2) }}),[560,200,820],[620,250,700]); S(t+.4,'tic'); S(z+.2,'gota'); S(z+.4,'latido',{n:1}) }
  { const t=en(2,'dice que no hace falta',-.05); P(t,()=>calleM({cam:'voto',quien:[],gente:D=>c07_grupo(D,{f:[1,1,1,1],c:1-.25*sv(t+.6,t+1),m:1,padre:sv(t+.25,t+.6)})}),[330,120,1560],[420,170,1360]); S(t+.35,'roce',{dur:.4}); S(t+1.2,'pajaros',{dur:1,g:.3}) }
  { const t=en(2,'que esta noche se queda',-.05), z=fin(2,0); P(t,()=>calleM({cam:'voto',quien:[],gente:D=>c07_grupo(D,{f:[1,1,1,1],c:0,m:0,padre:.4,son:tarde(z,-.1,.12)})}),[-30,60,1900],[40,120,1760]); S(t+.4,'viento',{dur:1.5,g:.4}); S(z,'crujido',{dur:.25,g:.8}) }

  // ── p3 · por encima del hombro
  { const t=ini(3,-.05); P(t,()=>calleM({cam:'voto',quien:['fermin','falDama'],en:{fermin:[1720,640,.95],falDama:[1520,590,.86]},p:{fermin:{br:[[103,28],[77,28]],mx:-.6},dama:{br:[[103,28],[77,28]],mx:-.6}},gente:D=>{ const u=tt-t,x=1180-u*190,f=u*7; c07_som(D,x,962,150,22,.4); c07_som(D,x+250,962,110,18,.4);
      fig(D,'padre',x+250,960,2.05,{...POSE.andar(f+1.6),mira:-1,sucio:.6,m1:[78,-162],mx:.6}); fig(D,'capitan',x,960,2.05,{...POSE.andar(f),mira:-1,...CA,tor:12,cab:6,m2:[-86,-150],susto:1,mx:-.6}) }}),[420,250,1300],[180,290,1240]); S(t+.05,'pasos',{dur:1.9}); S(t+.3,'roce',{dur:.4}) }
  { const t=en(3,'muy deprisa',-.12); P(t,()=>calleM({cam:'voto',quien:[],gente:D=>c07_rapido(D,t)}),[360,190,840],[390,210,780]); [.05,.2,.35,.5].forEach(x=>S(t+x,'masca',{g:.5})) }
  { const t=en(3,'Le cuentas lo de los golpes',-.05), g=[.45,.77,1.09].map(x=>t+x); P(t,()=>nudillos({golpes:g,donde:'baldosa',ropa:'fermin',carbon:1,luz:'noche'}),[420,320,1200],[480,380,1080]); S(g[0],'golpes3',{n:3,paso:.32}) }
  { const t=en(3,'lo del nombre',-.05); P(t,()=>mangoC({k:1}),[1040,170,860],[1160,230,740]); S(t+.2,'brillo'); S(t+.8,'metal',{g:.5}) }
  { const t=en(3,'lo del perro',-.05); P(t,()=>perroF({k:.55+.1*sv(t,t+.8)}),[470,120,1100],[540,150,980]); S(t+.1,'respira',{dur:.5}) }
  { const t=en(3,'Él te pone una mano',-.05), z=en(3,'en el hombro'); P(t,()=>calleM({cam:'voto',quien:[],gente:D=>c07_mano(D,sv(t+.35,z+.25),t)}),[420,170,1150],[520,230,960]); S(z+.2,'golpecito',{g:1.1}) }
  { const t=en(3,'Te dice que han sido',-.05); P(t,()=>calleM({cam:'voto',quien:[],gente:D=>c07_mano(D,1,t,1)}),[850,230,700],[890,260,620]); S(t+.6,'respira',{dur:1}); S(t+2,'pajaros',{dur:1,g:.3}) }
  { const t=en(3,'y que duermas tranquilo',-.05); P(t,()=>calleM({cam:'voto',quien:[],gente:D=>c07_mano(D,1,t,2)}),[440,250,640],[470,270,580]); S(t+.4,'latido',{n:2}) }
  { const t=en(3,'Lo dice de buen corazón',-.05); P(t,()=>calleM({cam:'hombro',quien:[],hueco:1}),[260,110,1460],[330,170,1300]); S(t+.4,'viento',{dur:1,g:.4}) }
  { const t=en(3,'y mientras lo dice',-.05), z=en(3,'por encima de su hombro',-.05); P(t,()=>calleM({cam:'voto',quien:[],gente:D=>c07_sobre(D,t,z)}),[330,230,1260],[640,250,1020]); S(z,'zumbido',{dur:1.1,g:.6}); S(z+.05,'boom',{g:.5}) }
  // cuatro sitios, uno a uno
  { const t=en(3,'desde cuatro sitios',-.05), z=en(3,'los están mirando',-.05), p=(z-t)/3;
    c07_lado4.forEach(([q,cc,c1],i)=>{ if(i<3)P(t+i*p,()=>c07_vigia(q),cc,c1); if(i<3)S(t+i*p+.03,'tic') });
    P(z,()=>calleM({cam:'hombro',hueco:1}),[-60,20,1960],[20,70,1800]); S(z+.02,'boom',{g:.7}); S(z+.5,'viento',{dur:1,g:.5}) }

  // ── p4 · la silla vacía
  { const t=ini(4,-.05); P(t,()=>cuartoG({cam:'cenital',hora:'noche',camas:N10,capOjos:1,ropa:'camisa',hueco:1}),[40,20,1840],[640,190,880]); S(t+.2,'respira',{dur:1.4,g:.6}); S(t+1.1,'tic',{g:.5}) }
  { const t=en(4,'Ves la silla',-.05); P(t,()=>MIO({fermin:{ojos:0}}),[60,20,1840],[620,50,1160]); S(t+.3,'viento',{dur:2,g:.4}); S(t+2.2,'crujido',{dur:.4,g:.5}) }
  { const t=en(4,'y la luz de la luna',-.05); P(t,()=>MIO({fermin:{ojos:0}}),[950,330,780],[1000,410,620]); S(t+.3,'respira',{dur:1.2,g:.5}) }
  const G=en(4,'suenan los tres',.55), G3=[G,G+.42,G+.84], RE=tras(4,'contesta con uno',-.12);
  { const t=en(4,'A las tres y diez',-.05); P(t,()=>relojLata({hora:[3,10],luz:'noche',foco:[960,540,900]}),[300,130,1320],[420,200,1080]); S(t+.2,'tic'); S(t+.7,'tic') }
  { const t=en(4,'suenan los tres',-.1); P(t,()=>corte({...E.mundo,cielo:'luna',luz:'nada',hondo:0,cuarto:['fermin','nino','nina','madre',{q:'dama',falso:1},null,'bebe',{q:'cartero',falso:1},{q:'pocero',falso:1}],guardia:D=>fig(D,'padre',7470,B2.FS+44,2.33,{...POSE.sentado(78),mira:1,sucio:.6,cab:14*sv(G,G+.3),my:.6}),golpesH:[7480,-1300,G3.map(g=>g-1.15)],veladas:{cuarto:.1,entrada:.05}}),[6750,-3080,3500],[6800,-2760,3150]); S(G,'golpes3',{n:3,paso:.42}) }
  { const t=en(4,'El padre se agacha',-.05), z=en(4,'curioso',-.05); P(t,()=>MIO({fermin:{ojos:0},silla:{q:'padre',agacha:sv(t+.15,t+1.1),golpe:c01((tt-RE+.28)/.5),sucio:.6},responde:[RE]}),[800,120,980],[1010,270,640]); S(t+.3,'crujido',{dur:.7}); S(z+.1,'roce',{dur:.3}); S(RE,'golpes3',{n:1,lejos:.3}) }
  { const t=en(4,'Le vas a gritar',-.05); P(t,()=>cuartoG({cam:'cenital',hora:'noche',camas:N10.map(q=>q==='capitan'?{q,susto:1,boca:'o',manta:null}:q==='falFermin'?{q,ojos:1}:q),capOjos:1.1,ropa:'camisa',hueco:1}),[640,170,760],[700,195,640]); S(t+.1,'respira',{dur:.6,g:1.3}); S(t+.5,'latido',{n:1}) }
  { const t=en(4,'pero una mano',-.05), z=en(4,'Duerme',-.05); P(t,()=>manoBrazo({k:sv2(c01((tt-t-.1)/(z-t-1.1)))}),[230,90,1500],[430,340,960]); S(t+.3,'roce',{dur:1.6,g:.6}); S(z-1.05,'golpecito',{g:.8}); S(z-.9,'latido',{n:2}); S(t+1.2,'respira',{dur:1,g:.4}) }
  { const t=en(4,'Duerme, capitán',-.05), z=en(4,'dice Fermín'); P(t,()=>MIO({mano:1,brazo:1,silla:{q:'padre',agacha:1},fermin:{ojos:1,sonrie:tarde(z,.15,.4)},foco:[250,850,520,'#c4d0fa',.9]}),[-60,560,980],[-80,590,860]); S(t+.03,'boom',{g:.45}); S(z+.25,'crujido',{dur:.25,g:.7}) }
  { const t=en(4,'Cuando vuelves a mirar',-.05); P(t,()=>c07_almohada(t),[660,150,860],[720,170,740]); S(t+.4,'roce',{dur:.5}); S(t+.9,'latido',{n:1}) }
  { const t=en(4,'la silla está vacía',-.05); P(t,()=>MIO({silla:null,fermin:{ojos:0},mano:0}),[960,130,760],[1010,170,640]); S(t+.05,'boom',{g:.55}); S(t+.6,'crujido',{dur:.4,g:.4}) }
  { const t=en(4,'Un rato después',-.05); P(t,()=>relojLata({hora:[3,52],luz:'noche',foco:[960,540,900]}),[420,140,1160],[380,120,1240]); S(t+.15,'tic'); S(t+.55,'tic') }
  const PA=en(4,'se abre la puerta');
  { const t=PA-.08, z=en(4,'y entra el padre',-.05), f=en(4,'con la cara negra',-.05); P(t,()=>cuartoG({cam:'fila',hora:'noche',silla:null,camas:N10,ropa:'camisa',hueco:1,capOjos:.6,patio:sv(t+.2,t+1.3),...(tt>z?{padreEntra:li(.02,.6,c01((tt-z)/(f-z)))}:{})}),[980,60,1000],[760,140,1040]); S(t+.2,'crujido',{dur:1.1}); S(t+1,'viento',{dur:1.2,g:.5}); [.3,.95,1.6].forEach(x=>S(z+x,'golpecito',{g:.45,lejos:1})); S(z+.6,'crujido',{dur:.3,g:.5}) }
  { const t=en(4,'con la cara negra',-.05); P(t,()=>c07_negra(t),[330,130,1260],[450,190,1020]); S(t+.03,'boom',{g:.6}); S(t+.5,'tierra',{dur:.5,g:.4}); R(t+.05,t+6,'LA GUARDIA',10,5) }
  { const t=en(4,'Se mete debajo',-.05), z=en(4,'al lado de su mujer',-.05); P(t,()=>cuartoG({cam:'cenital',hora:'noche',camas:N11.map((q,i)=>i===3?{q,ojos:1,sonrie:0}:q),capOjos:.7,ropa:'camisa',hueco:1}),[210,120,1000],[250,150,860]); S(t+.2,'roce',{dur:.7}); S(z+.2,'crujido',{dur:.3,g:.5}) }
  { const t=en(4,'y se queda boca arriba',-.05); P(t,()=>cuartoG({cam:'cenital',hora:'noche',camas:N11.map(q=>/^fal/.test(q??'')?{q,ojos:1}:q),capOjos:1,ropa:'camisa',hueco:1}),[330,150,900],[60,20,1800]); S(t+.4,'respira',{dur:1.2,g:.5}); S(t+1.7,'tic',{g:.6}); S(t+2.3,'tic',{g:.6}) }
});

// ── lo propio del capítulo ──
const c07_som=(D,x,y,a,b=a*.2,k=.42)=>{ for(const q of[1,.72])D.brillo(el(x,y,a*q,b*q),'#170b2b',k*.6) };
const c07_gen=(D,q,x,y,s,o={})=>{ c07_som(D,x+10*s,y+2,62*s,10*s,.36); vecF(D,x,y,s,q,{sucio:.6,lid:.24+.08*Math.max(0,sn(1.2)),...o}) };
function c07_portada(D){ D.v('M1040 330H1420V940H1040z','#6e4b33',6,8,8); D.l('M1080 370H1380V600H1080zM1080 650H1380V900H1080z',4); D.k(1076,632,9,9); c07_silla(D,760,940,2.6,'#8f6843'); D.k(1640,330,74,74,'#e6dcc0'); D.l(el(1640,330,74,74),6); D.l('M1610 320q14 -14 30 0M1650 356q16 6 26 -8',3.4); D.l('M300 942H1760',6); D.l('M520 980H1000M560 1004H960',3); D.l('M1040 940L900 1030M1420 940L1330 1030',3) }
// una silla de cocina, de frente (asiento a 78 unidades)
function c07_silla(D,x,y,s){ const e=D.esc; D.esc=e*Math.pow(s,-.5); D.g(`translate(${x} ${y}) scale(${s})`,()=>{ for(const k of[-1,1])D.v(`M${k*34-5} -78V0h10V-78zM${k*34-5} -180V-78h10V-180z`,'#8f6843',4.5,3,2); for(const q of[-172,-140,-108])D.v(`M-36 ${q}H36v14H-36z`,'#a67c50',4,3,3); D.v('M-46 -86H46V-72H-46z','#a67c50',5,4,3); D.l('M-32 -34H32',4) }); D.esc=e }
// el pozo en tu jardín, a lápiz
function c07_pozo(D,t,z){ dibuja(D,t-.2,1.3,60,()=>{ D.l('M250 520H700M1000 520H1690',7); D.v('M700 520V410H1000V520z','#9aa0a4',6,8,6); D.l('M700 465H1000M775 410V465M905 410V465M835 465V520',3.4); D.l('M730 410V250M970 410V250',9); D.v('M670 262L850 150L1030 262z','#8c4438',6,6,6); D.l('M730 300H970M850 300V640',4); D.v('M820 640H880L872 700H828z','#8f6843',5,4,4); D.l('M700 520V960M1000 520V960',6); let d=''; for(let i=0;i<7;i++)d+=`M700 ${570+i*58}h36M964 ${590+i*56}h36`; D.l(d,3); D.f('M706 860Q780 840 850 862T994 856V956H706z','#9fbccb') });
  escribe(D,1110,330,104,'un pozo',D.T,-3,t+.7,.45); escribe(D,1090,760,92,'en mi jardín',R_,-3,z+.1,.5); trazo(D,'M1080 730Q1020 660 1010 560',7,R_,z+.45,.25) }
// ayer: el de verdad, una hora de pie con lo de los pozos
const c07_sepia=(a=.5)=>{ C.save(); C.globalCompositeOperation='color'; C.globalAlpha=a; C.fillStyle='#a8763f'; C.fillRect(V[0]-20,V[1]-20,V[2]+40,V[3]+40); C.globalCompositeOperation='screen'; C.globalAlpha=.14; C.fillStyle='#ffe6b0'; C.fillRect(V[0]-20,V[1]-20,V[2]+40,V[3]+40); C.restore() };
function c07_ayer(t){ const u=tt-t,a=Math.sin(u*7),b=Math.sin(u*5.1+1),h=c01(u/2.6); calleM({cam:'voto',quien:[],gente:D=>{ c07_gen(D,'pocero',1210,960,2.05,{habla:.3+.6*Math.abs(Math.sin(u*11)),mx:-.8,gira:b*6,lid:.05,sonrie:.3,br:[[170+a*30,50],[20-b*40,52]]}); c07_som(D,740,962,180,26,.36); cap(D,740,960,2.05,{ropa:'camisa',sucio:.4,lid:li(.4,.94,h),my:.3,mx:.7*(1-h),gira:li(-2,11,h)+sn(1.3)*2,br:[[100,28],[80,28]]}) },post:()=>c07_sepia(.55)}) }
// diez cabezas juntas
const c07_cab=(D,q,x,y,s,o={})=>q==='capitan'?cap(D,x,y,s,{busto:1,sinBr:1,ropa:'camisa',lid:.3,...o}):vecF(D,x,y,s,q,{busto:1,br:[null,null],lid:.25,...o});
function c07_juntos(D,t,z){ const L=[['padre',620,560,1.5],['pocero',800,540,1.5],['capitan',985,560,1.6],['cartero',1165,545,1.5],['dama',1330,570,1.5],['madre',560,760,1.55],['nino',745,800,1.7],['nina',900,810,1.7],['fermin',1080,770,1.55],['bebe',1240,790,1.8]];
  dibuja(D,t-.25,1.3,150,()=>{ for(const [q,x,y0,s] of L){ const y=y0+(q==='capitan'?190:165); q==='fermin'?fal(D,'fermin',x,y,s,{busto:1,br:[null,null],tizne:.5,hueco:0}):c07_cab(D,q,x,y,s) } }); trazo(D,'M400 560C380 60 1530 30 1550 560C1565 910 1380 965 950 965C480 965 400 860 400 560',12,R_,z+.35,.8); escribe(D,1290,1000,100,'nadie solo',D.T,-2,z+.7,.5) }
// la cola delante de la silla
function c07_cola(D,t,z){ const L=['padre','capitan','madre','nino','nina']; dibuja(D,t-.2,1,70,()=>{ c07_silla(D,360,720,2.3); D.l('M160 724H1780',6); L.forEach((q,i)=>{ const x=700+i*215; q==='capitan'?cap(D,x,720,1.32,{ropa:'camisa',lid:.3,mx:-.9}):vecF(D,x,720,1.34,q,{mx:-.9,br:[[103,28],[77,28]],lid:.25}) }) });
  trazo(D,'M1700 800H500M500 800l60 -36M500 800l60 38',11,R_,z+.15,.6); escribe(D,820,930,120,'una cola',R_,-2,z+.7,.45); escribe(D,250,270,92,'la guardia, uno a uno',D.T,-2,t+.3,.6) }
// dos que se ponen a hablar
function c07_charla(D,t,z){ dibuja(D,t-.2,1.1,70,()=>{ for(const [x,q,g] of[[560,'cartero',8],[1240,'madre',-8]]){ c07_silla(D,x,880,2.1,'#8f6843'); vecF(D,x,880,2.1,q,{sentado:1,gira:g+sn(4,x)*3,mx:g>0?.9:-.9,lid:.2,habla:.5,br:[[118,40],[62,40]]}) } D.l('M220 884H1660',6) });
  const B=(x,y,k,m,t0)=>{ if(tt<t0)return; D.g(`translate(${x} ${y}) rotate(${k})`,()=>{ D.v('M-150 -62Q-160 -104 -60 -106H70Q166 -100 156 -30Q150 34 40 32L-20 80L-26 32Q-156 30 -150 -62z',D.papel,6,0,0); D.t(-104,-14,74,m,D.T) }) }; B(700,205,-4,'bla, bla',t+.6); B(1010,300,5,'bla, bla',t+1); B(860,480,-2,'bla, bla',t+1.4);
  trazo(D,'M1420 300Q1530 210 1640 300Q1530 390 1420 300zM1530 262v76',8,D.T,z-.3,.3); trazo(D,'M1410 400L1650 200',14,R_,z+.15,.2) }
// los nueve de la votación, con cada mano por separado: f = las cuatro de ellos (0–1), c la tuya, m la de la madre
const C07H=296;
const c07_br=(q,k,al,l=1)=>{ const a=q==='capitan'?hasta('capitan',0,0,1,l,l*104,-al):alzaMano(q,l,al); return [li(77,a[0],k),li(28,a[1],k)] };
function c07_grupo(D,o={}){ const F=[['fermin',196],['cartero',720],['dama',1168],['pocero',1640]], s=1.72, Y=925, d=o.f??[0,0,0,0], b=[[103,28],[77,28]];
  F.forEach(([q,x],i)=>{ c07_som(D,x+10,Y+2,62*s,10*s,.36); fal(D,q,x,Y,s,{hueco:.7,sonrie:o.son??0,mx:0,my:0,habla:o.habla&&q==='fermin'&&tt>o.t+.2?.25+.2*Math.sign(Math.sin((tt-o.t)*13)):0,br:[b[0],d[i]>.01?c07_br(q,d[i],C07H):b[1]]}) });
  c07_gen(D,'madre',944,Y,s,{bebe:0,mx:-.6,gira:sn(.8)*2.4,br:[b[0],o.m?c07_br('madre',o.m,226+sn(.9)*3):b[1]]});
  { const k=o.padre??0,a=sn(4)*5*k; c07_gen(D,'padre',1402,Y,s,{mx:-.6,sonrie:.5*k,gira:sn(.8,2)*2.4,br:k?[[li(103,138,k)+a,li(28,42,k)],[li(77,42,k)-a,li(28,42,k)]]:[[78,44],[102,44]]}) }
  c07_som(D,452,Y+2,150,20,.36); cap(D,452,Y,s,{ropa:'camisa',sucio:.4,lid:.2,mx:sn(.5)>.2?.8:-.8,gira:sn(.9)*2,sudor:o.c?1:0,br:[[104,28],o.c?c07_br('capitan',o.c,250+sn(1.7)*7):[76,28]]},.74);
  c07_gen(D,'nino',1052,985,1.84,{mx:-.4,my:-.6,gira:sn(1.2)*3}); c07_gen(D,'nina',1290,985,1.86,{mx:.4,my:-.6,gira:sn(1,2)*3}) }
// cuatro manos contra el cielo, y una cuerda de tender que les pasa justo por la punta de los dedos
function c07_manos(t){ const D=Pintor('color'); D.gros=.6; C.save(); C.fillStyle=grad(0,-100,0,1180,[[0,'#6fb0bf'],[1,'#dfe6c4']]); C.fillRect(-200,-200,2320,1500); for(const [x,y,w] of[[200,170,420],[1180,90,520],[760,760,460]])nube(D,x+(tt-t)*9,y,w,'#f2ead4');
  const yc=300; const M=[['b2_pocero',1650],['b2_dama',1190],['b2_cartero',730],['fermin',270]];
  D.l(`M-200 ${yc-6}H2120`,11); D.l(`M-200 ${yc-6}H2120`,5,'#e6dcc0'); for(const [q,x] of M)manoC(D,x,yc+212,-90,1.62,{agarra:'palma',ropa:q,guante:0,carbon:.7});
  { const x=960+sn(1.1)*3; D.g(`rotate(${sn(1.6)*5} 960 ${yc-6})`,()=>{ D.v(`M926 ${yc-6}h66l-4 96q26 16 22 40h-62q-14 -40 -22 -136z`,'#e0d6c0',5.5,6,5) }) } C.restore(); luz([[0,'#fffaf0'],[.6,'#f4e6d0'],[1,'#9a8fae']],960,420,1500) }
const c07_gota=(D,x,y,s=1)=>D.v(`M${x} ${y-16*s}q${12*s} ${14*s} ${8*s} ${22*s}q${-8*s} ${9*s} ${-16*s} 0q${-4*s} ${-8*s} ${8*s} ${-22*s}z`,'#bfe0ea',3.4,2,2);
// se lo cuentas todo, muy deprisa
function c07_rapido(D,t){ const u=tt-t,a=Math.sin(u*23),b=Math.sin(u*17+1); c07_som(D,780,1092,230,30,.36); cap(D,780,1090,2.7,{ropa:'camisa',sucio:.4,lid:.02,susto:1,sudor:1,mx:.9,my:-.2,gira:a*5,salto:Math.abs(b)*3,br:[[-112+a*18,64],[-68+b*18,64]]}) }
// la mano en el hombro. q: 0 los dos · 1 él de cerca · 2 tú de cerca
function c07_mano(D,k,t,q=0){ const s=2.45,Y=1040,x=720,X=1120,a=hasta('padre',X,Y,s,-1,x+168,Y-196*s+8), u=tt-t;
  fal(D,'pocero',1660,690,1.1,{hueco:1,sonrie:0}); fal(D,'dama',330,640,.98,{hueco:1,sonrie:0});
  c07_som(D,x,Y+4,220,28,.36); cap(D,x,Y,s,{ropa:'camisa',sucio:.4,lid:q===2?.06:.12,mx:.9,my:-.2,susto:q===2?1:0,sudor:1,gira:3+sn(.9)*1.6,br:[[104,28],[78,28]]}); c07_gen(D,'padre',X,Y,s,{mx:-.8,lid:.3,sonrie:q===1?.75:.5,habla:q===1&&u<2.9?.2+.25*Math.abs(Math.sin(u*9)):0,gira:-3+sn(.8)*2,br:[[li(103,a[0],k),li(28,a[1],k)],[77,28]]}) }
// lo que se ve por encima de su hombro: él de espaldas, tú de cara, y al fondo ellos
function c07_sobre(D,t,z){ const k=sv(z-.3,z+.3); fal(D,'fermin',1420,700,1.24,{hueco:1,sonrie:0,mx:-.4}); fal(D,'pocero',1690,620,.98,{hueco:1,sonrie:0,mx:-.6}); cap(D,640,1330,3.1,{ropa:'camisa',sucio:.4,lid:.24-.22*k,susto:k>.5?1:0,mx:li(.3,1,k),my:-.1-.15*k,gira:sn(.9)*1.5+3*k,sudor:1,br:[[104,28],[78,28]]}); verE(D,'padre',1080,1420,3.3,{sucio:.6,gira:-8+sn(.8)*2,br:[[150,60],[78,30]]}) }
// cada uno en su sitio de la calle, solo
const c07_lado4=[['fermin',[-60,250,760],[-20,270,700]],['falDama',[250,250,680],[290,270,620]],['falCartero',[1090,260,680],[1130,280,620]],['falPocero',[1300,290,720],[1340,310,660]]];
const c07_vigia=q=>calleM({cam:'hombro',cap:0,x:-2600,quien:[q],hueco:1,p:{[q]:{hueco:1,sonrie:0}}});
// tú en la almohada: giras los ojos hacia la puerta
function c07_almohada(t){ const k=sv(t+.35,t+.75); cuartoG({cam:'cenital',hora:'noche',camas:['nina','nino','madre',null,{q:'falFermin',ojos:1},{q:'capitan',mx:li(-.9,.95,k),my:-.35,susto:1},'falCartero','falPocero',null,'falDama'],ropa:'camisa',hueco:1}) }
// el padre, ya con la cara negra, pasando junto a tu colchón
function c07_negra(t){ const u=tt-t; cuartoG({cam:'mio',hora:'noche',silla:null,detras:0,ropa:'camisa',hueco:1,fermin:{ojos:0},foco:[910,400,520,'#c4d0fa',1],gente:D=>{ fal(D,'padre',li(990,850,c01(u/1.3)),1010-4*Math.abs(Math.sin(u*5)),2.7,{hueco:1,sonrie:0,mx:-.4,my:.6,br:[[103,28],[77,28]]}) }}) }
