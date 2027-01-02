// 1 · Día 14: Diez arriba
capitulo(1, m=>{ const {P,E,en,tras,ini,fin,S,R}=m, RO={ropa:'camiseta',sucio:1};
  const TA=(o={})=>cocinaC({estado:'tarde',pan:'plato',...o,fermin:{carbon:1.5,...o.fermin}});                                                    // la cocina del final del primer vídeo
  const ME=(o={})=>cocinaN({cam:'mesa',hora:'tarde',hueco:0,platos:1,tazas:0,vela:1,humo:0,...RO,cap:{},fermin:{},...o});
  const K=(o={})=>cocinaN({cam:'suelo',hora:'noche',hueco:0,...RO,cap:{ojos:1},fermin:{pose:'arriba',ojos:0},...o});
  // tu cara de cerca, de tarde y de noche · la suya, de frente
  const cara=(c={},o={})=>ME({cap:0,fermin:0,platos:0,gente:D=>cap(D,960,1500,4,{busto:1,...RO,br:[[104,28],[76,28]],...c}),...o});
  const noche=(c={},o={})=>K({cap:0,fermin:0,velaX:-300,llama:0,foco:[700,600,900,'#ffc182',.95],gente:D=>cap(D,700,1530,4.2,{busto:1,...RO,br:[[104,28],[76,28]],...c}),...o});
  const EL=(f={},o={})=>cocinaN({cam:'puerta',hora:'tarde',hueco:0,vela:1,fermin:0,silla:0,...o,post:D=>c01_el(D,f)});
  const CA=(o={})=>calle({todos:1,mira:[.4*Math.sin(tt*1.1),.15],solX:300,...o,post:D=>{ c01_tarde(.55); o.post?.(D) }});
  const CO=(o={})=>corte({...E.mundo,cielo:'luna',luz:'nada',hondo:0,cocina:1,veladas:{cocina:1},...o}), sube=ts=>ts.map(t=>t-1.15);
  const BU=(o={})=>mundo({...ESTADO[8],...o});
  P(0,portadilla('Día 14','Diez arriba',0,D=>c01_portada(D),60),[0,0,1920],[60,34,1800]); S(.1,'lapiz',{dur:1.2});
  // ── p0 · como acabó la otra vez
  { const t=en(0,'en que salieron',-.05); P(t,()=>CA(),[60,120,1700],[180,170,1500],{iris:[960,520,.45]}); S(t+.2,'pajaros',{dur:1.3}); R(t+.3,en(0,'estás sentado',-.1),'TU CALLE',10) }
  { const t=en(0,'Después de dos',-.05); P(t,()=>mundo({...ESTADO[14],luz:'linterna',foco:[760,-400,1100],gente:D=>c01_yace(D)}),[-60,-960,1500],[-260,-1500,2600]); S(t+.5,'gota'); S(t+1.4,'gota',{g:.6}) }
  { const t=en(0,'estás sentado',-.05); P(t,()=>TA({pan:'mano'}),[40,20,1840],[270,50,1580]); S(t+1.5,'viento',{dur:.9,g:.4}); S(t+.4,'crujido',{dur:.3,g:.5}) }
  { const t=en(0,'con la gorra',-.05); P(t,()=>cara({lid:.45,mx:0,my:.35,sonrie:.4}),[510,230,900],[540,260,840]); S(t+.35,'respira',{dur:.7,g:.5}) }
  { const t=en(0,'delante de una',-.05); P(t,()=>tostadas({plato:1,luz:'dia',post:()=>c01_tarde(.6)}),[120,330,1300],[240,420,1060]); S(t+.3,'tic',{g:.5}) }
  { const t=en(0,'que lleva catorce',-.05); P(t,hoja(D=>c01_catorce(D,t)),[50,30,1820],[130,70,1660]); S(t,'papel'); S(t+.2,'lapiz',{dur:1.3}) }
  { const t=en(0,'Enfrente tienes',-.05); P(t,()=>TA({fermin:{lid:.4}}),[860,280,1080],[1040,350,620]); S(t+.4,'crujido',{dur:.3,g:.4}) }
  { const t=en(0,'Lo sacaste tú',-.05); P(t,()=>c01_palada(tt-t),[200,170,1500],[330,250,1240]); S(t+.12,'pala'); S(t+.75,'pala',{g:.8}); S(t+1.38,'pala',{g:.8}); S(t+.9,'tierra',{dur:.4}) }
  { const t=en(0,'cuando ya no',-.05), g=[0,1,2].map(i=>t+.15+i*.3); P(t,()=>nudillos({golpes:g,donde:'pared',...RO,luz:'linterna'}),[420,120,1300],[560,200,1080]); S(g[0],'golpes3',{n:3,paso:.3}) }
  { const t=en(0,'y es la primera',-.05); P(t,()=>TA({cap:{lid:.4,mx:.7,my:-.1},fermin:{lid:.4,mx:.5,my:0}}),[240,250,1400],[310,300,1240]); S(t+1,'tic',{g:.5}); S(t+2.2,'pajaros',{dur:1,g:.4}) }
  { const t=en(0,'Entonces suenan',-.05), z=en(0,'golpes',-.05), g=[0,1,2].map(i=>z+i*.3); P(t,()=>suelaTiembla({golpe:g,polvo:1,post:()=>c01_tarde(.6)}),[300,300,1280],[360,350,1160]); S(g[0],'golpes3',{n:3,paso:.3,lejos:.35}); g.forEach(x=>S(x,'retumbo',{dur:.3,g:.5})) }
  { const t=en(0,'iguales y muy',-.05), g=[0,1,2].map(i=>t+.2+i*.3); P(t,()=>TA({golpe:g,cap:{lid:.03,susto:1,mx:.4,my:.8},fermin:{lid:.3}}),[180,300,1000],[210,320,920]); S(g[0],'golpes3',{n:3,paso:.3,lejos:.4}); S(t+1.2,'latido',{n:1}) }
  { const t=en(0,'y vienen de',-.05); P(t,()=>corte({...E.mundo,hondo:0,cocina:0,gente:D=>c01_dosCorte(D)}),[-5350,-3050,2900],[-5350,-420,2900]); S(t+.5,'retumbo',{dur:2.2,g:.5}) }
  // ── p1 · el recuento
  { const t=ini(1,-.05); P(t,()=>cara({lid:.12,mx:li(-.8,.8,sv(t+.5,t+1.6)),my:-.05,gira:li(-6,6,sv(t+.5,t+1.6))}),[330,60,1260],[400,100,1120]); S(t+.5,'roce',{dur:.4}); R(t+.2,t+5,'TU COCINA',10) }
  { const t=en(1,'porque un capitán',-.05); P(t,hoja(D=>c01_reglas(D,t)),[50,30,1820],[130,70,1660]); S(t,'papel'); S(t+.2,'lapiz',{dur:1.6}) }
  { const t=en(1,'En el jardín',-.05); P(t,()=>CA({post:D=>c01_num(D,1,450,610,t+1.6)}),[-60,330,1060],[0,420,860]); S(t+.3,'pajaros',{dur:1.2,g:.6}); S(t+1.6,'tiza',{dur:.2}) }
  { const t=en(1,'Está el hombre',-.05), z=en(1,'sentado',.1); P(t,()=>c01_calle({post:D=>c01_num(D,2,1000,560,z)},{lid:.3}),[780,320,900],[830,350,800]); S(z,'tiza',{dur:.2}); S(t+.6,'crujido',{dur:.3,g:.4}) }
  { const t=en(1,'y le explica',-.05); P(t,()=>c01_calle({post:D=>c01_pozoGlobo(D,t)},{habla:.5+.5*Math.sin(tt*9),br:[[104,28],[-88+14*Math.sin(tt*4),40]]}),[840,300,760],[860,310,720]); S(t+.4,'pop',{g:.5}); S(t+1.4,'tiza',{dur:.4,g:.5}) }
  { const t=en(1,'Está el cartero',-.05), z=en(1,'familia',-.05); P(t,()=>CA({post:D=>{ c01_num(D,3,1450,640,t+.3); [[702,500],[944,500],[770,612],[880,604]].forEach(([x,y],i)=>c01_num(D,4+i,x,y,z+i*.2,.62)) }}),[840,320,960],[420,320,760]); S(t+.3,'tiza',{dur:.2}); [0,1,2,3].forEach(i=>S(z+i*.2,'tiza',{dur:.12})) }
  { const t=en(1,'con el bebé',-.05); P(t,()=>c01_bebe(t),[430,400,1060],[480,460,940]); S(t+.35,'respira',{dur:.8,g:.5}) }
  { const t=en(1,'Con Fermín',-.05), z=en(1,'contigo',0); P(t,()=>TA({mano:1,fermin:{lid:.2},post:D=>{ c01_num(D,9,1440,420,t+.2); c01_num(D,10,585,400,z) }}),[220,230,1440],[270,260,1340]); S(t+.2,'tiza',{dur:.2}); S(z,'tiza',{dur:.2}) }
  { const t=en(1,'son diez',-.05), z=en(1,'Diez vivían',0); P(t,hoja(D=>c01_diez(D,t-.1,z)),[40,30,1840],[110,70,1700]); S(t+.1,'lapiz',{dur:1.2}); S(z+.1,'raya') }
  { const t=en(1,'así que ahí abajo',-.05); P(t,()=>mundo({...ESTADO[14],luz:'linterna',vec:1,somS:0,hueco:0,foco:[3560,-380,1000]}),[1500,-1050,2500],[2650,-960,1700]); S(t+.4,'gota',{lejos:.4}); S(t+1.9,'gota',{lejos:.6}) }
  // ── p2 · no mira hacia el suelo
  { const t=ini(2,-.05), z=en(2,'y Fermín no',0); P(t,()=>TA({mano:1,cap:{lid:.25,mx:.7,my:tt>z?.9:0,habla:tt<z,grita:tt<z?.35*Math.abs(Math.sin(tt*9)):0,m2:[92,li(-150,-90,sv(z,z+.3))+6*Math.sin(tt*5)]},fermin:{lid:.05,mx:-.2,my:-.1}}),[130,220,1240],[420,300,1160]); S(t+.3,'crujido',{dur:.3,g:.4}); S(z+.8,'viento',{dur:1.2,g:.3}) }
  { const t=en(2,'Te está mirando',-.05), z=en(2,'y la cabeza',0); P(t,()=>EL({br:[[64,24],[-58,34]],gira:li(0,13,sv(z,z+.9)),mx:0,my:.05}),[430,220,1040],[640,330,640]); S(t+.4,'latido',{n:1,g:.7}); S(z+.1,'crujido',{dur:.5,g:.5}); S(t+2,'tic',{g:.5}) }
  { const t=en(2,'como mira el que',-.05); P(t,()=>TA({mano:1,cap:{lid:.2,mx:.7,my:0},fermin:{lid:.05,mx:-.2,my:-.1,cab:6}}),[850,250,900],[890,275,810]); S(t+.5,'tic',{g:.6}); S(t+1.5,'tic',{g:.6}) }
  { const t=en(2,'y espera a ver',-.05); P(t,()=>cara({lid:.22,mx:.25,my:0,gira:5*Math.sin((tt-t)*2)}),[430,190,1060],[480,220,960]); S(t+.7,'pop',{g:.3}) }
  { const t=en(2,'Será la tierra',-.05); P(t,()=>{ const k=sv(t+.9,t+1.5); EL({br:[[64,24],[li(-58,64,k),li(34,24,k)]],habla:tt<t+.95?.35+.35*Math.sin(tt*13):0,mx:0,my:.05,gira:5}) },[540,290,840],[600,320,720]); S(t+1,'roce',{dur:.4}) }
  { const t=en(2,'que se acomoda',-.05); P(t,()=>c01_acomoda(CO,t),[-4900,-1500,2200],[-4900,-1180,2200]); S(t+.25,'tierra',{dur:.9}); S(t+.7,'crujido',{dur:.3,g:.5}) }
  { const t=en(2,'Es lo mismo',-.05); P(t,()=>mundo({...ESTADO[1],vec:0,gente:D=>fig(D,'capitan',640,-8,2.33,{ropa:'uniforme',cad:[0,-98],cab:-8+sn(1)*2,lid:.3,mx:.4,my:-.6,m1:[40,-90],m2:[-20,-90],grita:.3*Math.abs(Math.sin(tt*8))*(tt<t+2)}),post:D=>c01_globo(D,900,-650,tt-t-.4,['«Será la tierra,','que se acomoda»'])}),[180,-900,1240],[-300,-1230,2400]); S(t+.4,'pop',{g:.5}); S(t+2.6,'gota',{lejos:.3}); S(t+4,'gota',{lejos:.6}) }
  { const t=en(2,'Te parece una',-.05); P(t,()=>cara({lid:.42,mx:.4,my:.1,sonrie:sv(t+.4,t+.9),gira:3}),[550,270,820],[580,300,760]); S(t+.5,'pop',{g:.3}) }
  { const t=en(2,'y se la dejas',-.05); P(t,()=>cocinaN({cam:'puerta',hora:'tarde',hueco:0,vela:1,fermin:0,silla:0,cap:0,post:D=>c01_hombro(D,t,RO)}),[250,130,1300],[330,170,1180]); S(t+1,'latido',{n:1,g:.6}) }
  // ── p3 · la manta y el trapo
  { const t=ini(3,-.05); P(t,()=>patioA({cam:'ancho',cielo:'tarde',trampa:1,cap:0}),[560,-50,1480],[680,-40,1280]); S(t+.4,'crujido',{dur:.6}); S(t+1.4,'tierra',{dur:.4,g:.5}) }
  { const t=en(3,'de manera que',-.05), z=en(3,'una manta',0); P(t,()=>c01_mantas(K,z),[20,60,1880],[250,170,1650]); S(z,'roce',{dur:.5}); S(z+.45,'toc',{g:.4}); R(t+.2,t+3,'TU COCINA',10) }
  { const t=en(3,'También le ofreces',-.05); P(t,()=>trapoC({k:.3*sv(t+.2,t+1.3),...RO}),[100,170,1250],[150,200,1130]); S(t+.4,'agua',{dur:.6,g:.6}); S(t+1.3,'gota') }
  { const t=en(3,'porque sigue con',-.05); P(t,()=>EL({mx:0,my:.1}),[660,350,600],[700,375,520]); S(t+.5,'tic',{g:.5}) }
  { const t=en(3,'Lo mira como',-.05), z=en(3,'una avispa',-.1); P(t,()=>trapoC({k:li(.3,1,sv(t+.3,t+.8)),...RO,post:D=>c01_avispa(D,z-.7)}),[260,170,1480],[360,220,1300]); S(t+.35,'whoosh',{g:.5}); S(z-.7,'zumbido',{dur:1.7,g:.35}) }
  { const t=en(3,'Dice que el agua',-.05); P(t,()=>c01_jarra(t),[340,180,1280],[420,230,1100]); S(t+.2,'agua',{dur:.6,g:.5}); S(t+1.1,'gota') }
  { const t=en(3,'que ya habrá',-.05); P(t,hoja(D=>c01_guapos(D,t)),[50,30,1820],[140,80,1640]); S(t,'papel'); S(t+.3,'lapiz',{dur:1.2}) }
  { const t=en(3,'y la verdad',-.05); P(t,()=>cara({lid:.3,mx:-.2,my:li(0,.9,sv(t+.6,t+.9)),gira:li(0,-6,sv(t+.6,t+.9))}),[400,130,1140],[440,170,1060]); S(t+.7,'roce',{dur:.3}) }
  { const t=en(3,'y que en esta',-.05); P(t,()=>CA(),[400,320,1200],[500,350,1000]); S(t+.4,'pajaros',{dur:1.4,g:.5}); S(t+1.6,'risa',{lejos:.6,g:.7}) }
  // ── p4 · las tres y diez
  { const t=ini(4,-.4), z=en(4,'diez',-.05); P(t,()=>relojCasa({fondo:'azulejo',hora:[3,tt<z?9:9+sv(z,z+.12)],luz:'nada',foco:[960,470,900]}),[330,100,1260],[470,180,980],{fundido:.35}); S(t+.3,'tic'); S(t+.8,'tic'); S(z,'toc'); S(z+.7,'tic'); R(t+.5,t+4.2,'TU COCINA',10) }
  { const t=en(4,'te despiertas solo',-.05); P(t,()=>K({cap:{ojos:sv(t+.35,t+.5)},reloj:[3,10]}),[40,430,1200],[60,480,1080]); S(t+.4,'respira',{dur:.6}) }
  { const t=en(4,'y te quedas',-.05); P(t,()=>K({reloj:[3,10]}),[30,40,1880],[90,110,1720]); S(t+.3,'tic',{g:.6}); S(t+1.3,'tic',{g:.6}); S(t+2.3,'tic',{g:.6}) }
  { const t=en(4,'Llegan tres',-.05), g=[0,1,2].map(i=>t+.25+i*.42); P(t,()=>K({reloj:[3,10],golpes:g,golpesX:1290,golpesY:1005,golpesE:1.1}),[620,430,1200],[620,430,1200]); S(g[0],'golpes3',{n:3,paso:.42,lejos:.6}); g.forEach(x=>S(x,'retumbo',{dur:.3,g:.4})) }
  { const t=en(4,'Vienen del lado',-.05), g=[0,1,2].map(i=>t+.45+i*.35); P(t,()=>CO({golpesH:[-3050,SUELO-10,sube(g),-2300,-300],post:D=>c01_ondas(D,tt-t-1.1,-2450,900)}),[-5500,-3000,4300],[-4100,-700,3300]); S(t+1.4,'retumbo',{dur:1.1,g:.5}); S(g[0],'golpes3',{n:3,paso:.35,lejos:.65}) }
  { const t=en(4,'Pones los nudillos',-.05); P(t,()=>K({cap:{pose:'nudillos'},duda:1-.7*sv(t+.4,t+1.2),reloj:[3,11]}),[30,520,1000],[60,560,880]); S(t+.4,'roce',{dur:.5}) }
  { const t=en(4,'por pura costumbre',-.05), g=[0,1,2].map(i=>t+.25+i*.28); P(t,()=>cucharon({luz:'linterna',...RO,golpes:g}),[260,90,1500],[340,140,1360]); S(g[0],'golpes3',{n:3,paso:.28,g:.7}) }
  { const t=en(4,'y antes de hacerlo',-.05), z=en(4,'miras',0); P(t,()=>noche({lid:.1,mx:li(-.3,.9,sv(z,z+.25)),my:li(.7,.15,sv(z,z+.25)),gira:li(-4,7,sv(z,z+.35))},{fermin:{pose:'arriba',ojos:0}}),[170,110,1360],[240,150,1230]); S(z+.1,'roce',{dur:.3}) }
  { const t=en(4,'Fermín duerme',-.05); P(t,()=>K({primer:0,cap:0}),[980,440,940],[1020,470,860]); S(t+.7,'viento',{dur:1.5,g:.3}) }
  { const t=en(4,'con las manos',-.05); P(t,()=>c01_cenital(),[340,190,1240],[430,235,1060]); S(t+.6,'tic',{g:.5}) }
  { const t=en(4,'Llevas un rato',-.05), z=en(4,'lo que te',0); P(t,()=>noche({lid:li(.32,.03,sv(z,z+.3)),mx:.75,my:.15}),[290,140,1060],[400,220,740]); S(z+.1,'latido',{n:3}) }
  { const t=en(4,'No ronca',-.05); P(t,()=>K({primer:0,cap:0}),[1490,650,400],[1500,655,380]) }
  { const t=en(4,'y no se oye',-.05); P(t,()=>c01_quieto(K,t),[1050,480,960],[1190,560,800]); S(t+1.6,'viento',{dur:1.6,g:.25}); S(m.FIN-1.1,'latido',{n:2}) }
});
// ═══ LO SUYO ═══
const c01_tarde=(k=1)=>{ C.save(); C.globalCompositeOperation='multiply'; C.globalAlpha=.4*k; C.fillStyle='#ffc98a'; C.fillRect(V[0]-90,V[1]-90,V[2]+180,V[3]+180); C.restore() };
// un número de tiza que se apunta encima de cada uno
function c01_num(D,n,x,y,t,s=1){ const u=tt-t; if(u<0)return; const k=u<.14?1.6-.6*sv2(u/.14):1; D.g(`translate(${x} ${y}) rotate(-4) scale(${s*k})`,()=>{ D.v(el(0,0,n>9?46:38,36),'#fff6e2',5,4,4); D.t(0,21,62,String(n),R_,0,'anchor="middle"') }) }
// diez monigotes: cada uno con lo suyo. (x,y) los pies, h la altura
const c01_GEN=[['capitán',1],['Fermín',1],['señora',1],['pocero',1],['cartero',1],['padre',1],['madre',.98],['niño',.66],['niña',.58],['bebé',.3]];
function c01_mono(D,i,x,y,h){ const r=h*.13,Y=y-h; if(i===9){ D.l(`M${x-34} ${y-16}q34 34 68 0q-6 -40 -34 -40t-34 40z`,7); D.l(el(x,y-54,20,20),7); return } D.l(el(x,Y+r,r,r),8); D.l(`M${x} ${Y+2*r}V${y-h*.36}M${x} ${y-h*.36}L${x-h*.14} ${y}M${x} ${y-h*.36}L${x+h*.14} ${y}M${x-h*.2} ${Y+h*.42}L${x} ${Y+h*.36}L${x+h*.2} ${Y+h*.42}`,8);
  if(i===0)D.l(`M${x-r*1.2} ${Y+r*.6}h${r*2.6}M${x-r} ${Y+r*.5}q0 -${r*1.3} ${r} -${r*1.2}t${r} ${r*1.2}`,8); if(i===1)D.l(`M${x-r*2} ${Y+r*.5}h${r*4}M${x-r} ${Y+r*.5}l${r*.3} -${r*1.5}h${r*1.4}l${r*.3} ${r*1.5}`,8); if(i===2)D.l(`M${x+h*.2} ${Y+h*.42}h40v24h-44M${x+h*.2+40} ${Y+h*.42}l14 -14v24`,7); if(i===3)D.l(`M${x+h*.28} ${y}V${Y+h*.2}m-16 0h32v-34h-32z`,7); if(i===4)D.l(`M${x-h*.08} ${Y+h*.3}l${h*.26} ${h*.3}h34v34h-44z`,7); if(i===6)D.l(`M${x-h*.13} ${y-h*.18}h${h*.26}l-${h*.13} -${h*.2}z`,7) }
function c01_portada(D){ D.l('M200 900Q900 880 1740 900',9); for(let i=0;i<10;i++){ const [q,k]=c01_GEN[i]; c01_mono(D,i,560+i*122,892,250*k) } D.l('M1500 960v60M1560 960v60M1620 960v60',14,R_) }
// catorce días de tostada
function c01_catorce(D,t){ dibuja(D,t-.1,.5,8,()=>{ D.v('M300 760V520Q230 480 280 420Q330 380 480 390Q630 380 680 420Q730 480 660 520V760z','#c98d4c',10,16,14); D.l('M340 720V540M620 720V540',5,'#8a5a2c'); D.l(el(480,790,320,40),8) }); for(let i=0;i<14;i++){ const x=960+(i%7)*104,y=360+Math.floor(i/7)*220; trazo(D,`M${x} ${y}q8 70 -4 150`,13,i===13?R_:D.T,t+.3+i*.085,.07) } escribe(D,960,850,120,'catorce días',D.T,-3,t+.9,.4); escribe(D,250,290,96,'mi tostada',D.T,-3,t+.15,.3) }
// tumbado en la litera, dos semanas
function c01_yace(D){ fig(D,'capitan',760,-264,2.33,{...POSE.bocaArriba(),mira:-1,...{ropa:'camiseta',sucio:1},zap:'calcetin',lid:.5,m1:[-20,-60+2*sn(1.6)],m2:[-40,-52+2*sn(1.6)],p1:[56,-4,-60],p2:[46,-10,-60]}) }
// la pala que entra en la tierra
function c01_palada(u){ const k=.5-.5*Math.cos(u*10),x=1180-170*k; insE({luz:'linterna',foco:[1100,520,1100]},D=>{ insTierra(D,{d:'M-160 -160H2080V1240H-160z',sem:21,n:40,s:1.2}); D.brillo('M-160 -160H900Q1040 540 860 1240H-160z','#120a10',.62); D.g(`translate(${x} 560) rotate(-8)`,()=>{ D.v('M-1100 -26H-180V26H-1100z','#a8743f',10,0,14); D.v('M-200 -40H-90V40H-200z','#59636f',9,6,10); D.v('M-100 -130H170Q290 -60 320 0Q290 60 170 130H-100Q-130 0 -100 -130z','#8d938f',12,18,22); D.l('M-60 0H220',7,'#5d6866'); manoC(D,-560,0,0,1.5,{ropa:'camiseta',sucio:1,agarra:'puno',esp:1}) }); const r=rnd(5); for(let i=0;i<26;i++){ const z=(tt*1.4+r())%1,a=r(); D.v(el(1260-z*260-a*120,430+a*260+z*z*560,10+r()*20,8+r()*16),i%2?'#6d4934':'#8a6146',4,4,4) } }) }
// los dos a la mesa, en el corte
function c01_dosCorte(D){ fig(D,'capitan',-4560,-1424,2.1,{...POSE.sentado(),ropa:'camiseta',sucio:1,lid:.05,my:.8}); fig(D,'fermin',-3790,-1424,2.1,{...POSE.sentado(82),mira:-1,lid:.2,m2:[94,-230]}) }
// las reglas del capitán
function c01_reglas(D,t){ escribe(D,240,290,130,'Reglas del capitán',D.T,-3,t-.1,.5); trazo(D,'M240 330Q640 306 1080 322',8,R_,t+.35,.2); escribe(D,280,500,130,'1.  contar a la gente',R_,-2,t+.55,.6); escribe(D,280,660,110,'2.  la gorra',D.T,-2,t+1.4,.35); escribe(D,280,810,110,'3.  todo lo demás',D.T,-2,t+1.8,.45); trazo(D,el(740,462,540,92),9,R_,t+1.1,.35); dibuja(D,t+.4,.7,20,()=>cap(D,1540,960,2,{ropa:'camiseta',sucio:1,lid:.3,br:[[-112,44],[76,28]]})) }
// la calle, con el del pozo sentado en su borde
function c01_calle(o,v){ calleM({cam:'voto',cap:0,quien:['madre','padre','cartero'],en:{madre:[640,700,1.2],padre:[500,690,1.2],cartero:[1560,760,1.42]},p:{madre:{sucio:1},padre:{sucio:1},cartero:{sucio:1}},gente:D=>vecF(D,1130,706,1.32,'pocero',{sucio:1,sentado:1,mx:.4*Math.sin(tt*1.3),my:.1,...v}),post:D=>{ c01_tarde(.55); o.post?.(D) }}) }
// lo que cuenta: un pozo muy hondo, y él abajo del todo
function c01_pozoGlobo(D,t){ const k=sv2(c01((tt-t-.35)/.22)); if(!k)return; D.g(`translate(1370 440) scale(${k*.62})`,()=>{ D.v('M-190 -150Q0 -176 190 -150Q214 0 190 150Q0 176 -120 152L-250 190L-176 96Q-210 0 -190 -150z','#fff6e2',6,8,8); const h=210*sv2(c01((tt-t-.6)/1.3)); D.v(`M-50 -104H50V${-104+h}H-50z`,'#4a3226',5,6,0); D.l('M-120 -104H-50M50 -104H120',7); if(h>60){ D.l(el(0,-104+h-46,12,12),5,'#ffe2a0'); D.l(`M0 ${-104+h-34}v20m0 0l-9 14m9 -14l9 14M-14 ${-104+h-26}h28`,5,'#ffe2a0') } D.l(`M84 -96v${h}m-10 -12l10 12l10 -12`,5,R_) }) }
// el bebé dormido en brazos de su madre
function c01_bebe(t){ calleM({cam:'voto',cap:0,quien:[],gente:D=>{ vecF(D,960,1330,3.3,'madre',{sucio:1,cuna:1,bebe:1,lid:.5,my:.8,gira:-5+sn(1.2)*2,sonrie:.6}) },post:D=>{ c01_tarde(.55); for(let i=0;i<3;i++){ const u=(tt*.5+i/3)%1; C.save(); C.globalAlpha=Math.sin(u*3.14); D.t(1190+u*70+i*14,700-u*210,50+u*50,'z','#fff6e2',-8); C.restore() } c01_num(D,8,1190,800,t+.55,1.2) }}) }
// el recuento de la calle, a tinta
function c01_diez(D,t,z){ escribe(D,200,230,120,'La calle, hoy',D.T,-3,t-.2,.35); for(let i=0;i<10;i++){ const [q,k]=c01_GEN[i],x=230+i*158; dibuja(D,t+.05+i*.06,.18,6,()=>c01_mono(D,i,x,690,300*k)); if(tt>t+.1+i*.06)D.t(x,770,52,q,D.T,-3,'anchor="middle"') } trazo(D,'M170 700Q900 684 1740 700',7,D.T,t+.1,.4); escribe(D,430,930,140,'vivían 10',D.T,-3,z-.05,.4); escribe(D,1040,930,140,'arriba 10',R_,-3,z+.6,.4) }
// piedrecitas que se asientan
function c01_acomoda(CO,t){ const u=tt-t; CO({luz:'nada',post:D=>{ const r=rnd(12); for(let i=0;i<44;i++){ const x=-4900+r()*2200,y=-1150+r()*900,d=r()*.7,k=c01((u-.15-d)/.3),q=20+r()*44; D.v(el(x+Math.sin(k*9)*5*(1-k),y+38*k*k,q,q*.72),['#5f4a40','#54423a','#6b5546'][i%3],7,6,6); if(k>0&&k<1)D.brillo(el(x,y-20,q*1.4,8),'#a98a76',.35) } }}) }
function c01_globo(D,x,y,u,L){ const k=sv2(c01(u/.25)); if(k<=0)return; D.g(`translate(${x} ${y}) scale(${k})`,()=>{ D.v('M-40 -190Q-46 -232 60 -236H470Q566 -230 560 -120Q556 -36 450 -34H90L-30 30L10 -40Q-46 -50 -40 -190z','#efe6d0',6,6,6); L.forEach((s,i)=>D.t(6,-156+i*80,72,s,'#1f1b1d')) }) }
// la manta que le pones al lado de la tuya
function c01_mantas(K,z){ const k=sv(z-.5,z),g=tt>z?Math.sin((tt-z)*6)*Math.exp(-(tt-z)*.5):0; cocinaN({cam:'suelo',hora:'tarde',hueco:0,cap:0,fermin:0,llama:0,velaX:-300,primer:0,foco:[1200,620,1100,'#ffdfae',.8],gente:D=>{ fig(D,'falFermin',1740,1010,2.33,{mira:-1,carbon:1,hueco:0,respira:0,lid:.05,mx:.5,my:.4,m1:[14,-128],m2:[-8,-126]}); D.brillo(el(1020,1000,170,14),'#170b2b',.4);
    fig(D,'capitan',980,1002,2.33,{ropa:'camiseta',sucio:1,tor:li(4,44,k),cab:li(0,-10,k),lid:.35,mx:.6,my:.7,m1:[li(60,118,k)+10*g,li(-120,-62,k)],m2:[li(50,100,k)-10*g,li(-124,-56,k)]}) },post:D=>{ const d=tt-z; if(d>0&&d<.8){ const r=rnd(4); for(let i=0;i<22;i++){ const x=1130+r()*560,v=30+r()*60; D.brillo(el(x+(r()-.5)*60*d,900-v*d,10+40*d,7+20*d),'#e6d3ae',.4*(1-d/.8)) } } }}) }
// él, de frente, al sol de la ventana. No parpadea
function c01_el(D,f){ fal(D,'fermin',960,1100,2.4,{busto:1,hueco:0,respira:0,lid:0,carbon:1,mx:0,my:.05,br:[[64,24],[64,24]],...f}); luz([[0,'#fff6e2'],[.5,'#f2d4a6'],[1,'#9a6f72']],960,560,900) }
// por encima de tu hombro: tú de espaldas y él, al fondo, sin quitarte ojo
function c01_hombro(D,t,RO){ fal(D,'fermin',960,1100,2.4,{busto:1,hueco:0,respira:0,lid:0,carbon:1,mx:0,my:.05,gira:5,sonrie:sv(t+.6,t+1),br:[[64,24],[64,24]]}); verE(D,'capitan',470,1390,4,{...RO,busto:1,gira:sn(1)*2}); luz([[0,'#fff6e2'],[.5,'#f2d4a6'],[1,'#9a6f72']],960,560,900) }
// desde el techo: él, boca arriba, tieso como en un cajón
function c01_cenital(){ insE({luz:'nada',foco:[960,560,1500]},D=>{ D.f('M-200 -200H2120V1300H-200z','#6f5a52'); const r=rnd(17); for(let j=0;j<8;j++)for(let i=-1;i<8;i++)D.v(`M${i*290+(j%2)*145-40} ${j*190-190}h284v184h-284z`,['#7d665a','#75604f','#846c5e'][Math.floor(r()*3)],5,5,5); insSomb(D,985,700,420,640,.4); D.v('M560 -260L1350 -250Q1372 500 1352 1300H566Q548 500 560 -260z','#3f7a6c',10,22,10); D.l('M640 -250Q628 500 646 1300M1276 -250Q1290 500 1270 1300',9,'#a9c4b0'); D.l('M760 860q60 60 40 200M1180 820q-50 90 -30 220M700 300q40 60 20 130',5,'#2b5a50');
    const X=960,Y=1250,S=3.5; fal(D,'fermin',X,Y,S,{hueco:0,respira:0,lid:1,carbon:1,mx:0,my:0,br:[hasta('fermin',X,Y,S,-1,1000,768),hasta('fermin',X,Y,S,1,925,745)]}) },960,430,1150) }
// una avispa de nada, donde el trapo
function c01_avispa(D,t){ const u=tt-t; if(u<0)return; const k=sv2(c01(u/.2)),x=760+Math.sin(u*7)*90,y=330+Math.sin(u*11)*60; C.save(); C.globalAlpha=k; C.setLineDash([6,18]); D.l(`M${x-300} ${y+90}q90 -150 170 -40t120 -50`,6,'#3a2a26'); C.restore(); D.g(`translate(${x} ${y}) rotate(${Math.sin(u*9)*14}) scale(${k*1.3})`,()=>{ const a=Math.sin(tt*90)*14; for(const s of[-1,1])D.g(`rotate(${s*28+a*s} 0 -20)`,()=>{ D.brillo(el(s*6,-62,20,46),'#eef6f6',.8); D.l(el(s*6,-62,20,46),4) }); D.v(el(-26,4,48,26),'#e8b54a',6,6,6); D.l('M-44 -18v44M-24 -21v50M-4 -18v44',9); D.v(el(34,0,20,20),'#2a2024',5,3,3); D.k(40,-6,5,5,'#fff6e2'); D.l('M-74 4l-22 4',6); D.l('M46 -16l16 -18M38 -20l6 -22',4) }) }
// la última jarra
function c01_jarra(t){ const w=sn(2.2)*4; insE({luz:'dia',foco:[960,520,1250],post:()=>c01_tarde(.6)},D=>{ C.fillStyle='#c39a66'; C.fillRect(-160,-160,2240,1400); for(let x=-140;x<2090;x+=74)D.brillo(`M${x} -160V860`,'#d0a672',.6,24); insMesa(D,860); insSomb(D,980,900,280,34,.45); D.brillo('M760 250H1160L1200 880H720z','#e6f2f2',.5); D.v(`M742 640Q850 ${626+w} 960 ${640-w}T1178 640L1198 880H722z`,'#6f9fae',0,0,0); D.brillo(`M742 640Q850 ${626+w} 960 ${640-w}T1178 640`,'#eafafa',.9,9); D.l('M760 250H1160L1200 880H720z',13); D.l('M1168 350q170 20 150 190t-136 160',26); D.l('M1168 350q170 20 150 190t-136 160',12,'#d6e6e4'); D.l('M800 300L782 800',9,'#ffffff'); for(let i=0;i<4;i++)D.l(`M1130 ${420+i*110}h-50`,6,'#5d6866');
    trazoJ(D,t) }) }
function trazoJ(D,t){ const k=c01((tt-t-.6)/.4); if(!k)return; D.g(`translate(965 450) rotate(-4) scale(${.95*sv2(k)})`,()=>{ D.v('M-190 -90H190V90H-190z','#efe6cf',7,8,8); D.t(0,-10,72,'PARA',D.T??'#1f1b1d',0,'anchor="middle"'); D.t(0,66,72,'BEBER',R_,0,'anchor="middle"') }) }
// ya habrá tiempo de estar guapos
function c01_guapos(D,t){ dibuja(D,t-.1,.8,26,()=>{ D.v('M250 250H790V900H250z','#dfe8e6',12,14,14); D.l('M290 290H750V860H290z',6); D.g('translate(0 0)',()=>D.clip('M290 290H750V860H290z',()=>cap(D,520,1130,2.5,{busto:1,ropa:'uniforme',lid:.4,br:[[104,28],[76,28]]}))) }); D.sec=null; escribe(D,900,420,130,'guapos:',D.T,-3,t+.2,.3); escribe(D,900,590,130,'otro día',R_,-3,t+.6,.4); trazo(D,'M900 640Q1160 620 1400 636',9,R_,t+1,.2); dibuja(D,t+.6,.5,8,()=>{ D.v('M1420 700H1620V820H1420z','#e6b8a8',8,8,8); D.l(el(1460,670,20,20)+el(1520,650,30,30)+el(1590,676,16,16),6) }) }
// él, quieto. Lo que se mueve es la llama
function c01_quieto(K,t){ K({primer:0,cap:0,velaX:1330,velaY:975,velaR:420,llama:1}) }
// los golpes, desde muy hondo, en la tierra
function c01_ondas(D,u,x,y){ for(let i=0;i<8;i++){ const q=(u-i*.27)/1.6; if(q<=0||q>=1)continue; const r=220+q*1500; C.save(); C.globalAlpha=Math.sin(Math.PI*q)*.5; D.l(`M${x-r} ${y-r*.1}Q${x} ${y-r*1.25} ${x+r} ${y-r*.1}`,20-q*9,'#e8b36a'); C.restore() } }
