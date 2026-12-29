// 17 · Día 30: Cuarenta
capitulo(17, m=>{ const {P,E,en,tras,ini,fin,S,R}=m;
  const U={ropa:'uniforme',sucio:0}, LEJOS={capX:-3000,jefeX:-3000};
  const hab=(a,b,k=.8)=>tt<a||tt>b?0:k*Math.abs(Math.sin((tt-a)*10))*sv(a,a+.1)*(1-sv(b-.12,b)), tarde=(a,b,k=1)=>k*Math.round(8*sv(a,b))/8;
  // tu calle detrás · los cuarenta y los camiones detrás · la carretera
  const CALLE=(fn,o={})=>()=>carretera({cam:'grupo',quien:[],cap:0,gente:fn,...o});
  const ELLOS=(fn,o={})=>()=>carretera({cam:'jefe',jefe:0,cap:0,anselmo:0,...LEJOS,gente:fn,...o});
  const YO=(D,o={},s=5,y=1690)=>{ cap(D,960,y,s,{...U,lid:.12,br:[[104,34],[76,34]],...o}) };

  P(0,portadilla('Día 30','Cuarenta',0,D=>c17_portada(D),70),[0,0,1920],[60,34,1800]); S(.15,'lapiz'); S(.7,'lapiz'); S(1.4,'papel',{g:.5});

  // ── p0 · una calle
  { const t=en(0,'Durante cinco noches',-.08); P(t,()=>patioA({obra:1,saco:0,anselmo:0,cap:0,cielo:'gris',post:D=>c17_noche(D,t)}),[260,170,1400],[420,270,1080]); S(t+.2,'viento',{dur:1.8,g:.5}) }
  { const t=en(0,'La calle ha empezado',-.05); P(t,()=>carretera({cam:'grupo',quien:['madre','nino','nina','cartero'],p:{cartero:{gira:4*sn(1.5)}},en:{nino:[1180+40*sn(2),985,1.98],nina:[1010+40*sn(2.3),990,1.98],cartero:[640,930,1.75]}}),[0,20,1900],[170,110,1580]); S(t+.2,'pajaros',{dur:1.6,g:.7}); S(t+1.2,'risa',{g:.4}); R(t+.2,en(0,'han levantado',-.1),'LA CALLE',10) }
  { const t=en(0,'Han puesto plásticos',-.05); P(t,()=>c17_ventana(t,0),[230,60,1460],[420,150,1100]); S(t+.35,'papel',{g:.7}); S(t+1.2,'roce',{dur:.5}) }
  { const t=en(0,'han levantado la valla',-.05), g=[t+.35,t+.75,t+1.15]; P(t,CALLE(D=>c17_valla(D,t,g)),[1010,360,990],[1100,400,880]); g.forEach(x=>S(x,'toc',{g:.8})) }
  { const t=en(0,'y tú y Anselmo',-.05), z=en(0,'hacerle una puerta',-.05); P(t,CALLE(D=>c17_puerta(D,t,z)),[440,330,1080],[510,360,940]); S(t+.4,'crujido',{dur:.5}); S(z+.5,'tierra',{dur:.3,g:.6}) }
  { const t=en(0,'El perro duerme',-.05); P(t,CALLE(D=>c17_perro(D,t)),[500,330,1040],[600,440,800]); S(t+.4,'respira',{dur:1.2,g:.5}); S(t+1.6,'pajaros',{dur:.8,g:.4}) }
  { const t=en(0,'Y a media mañana',-.05); P(t,hoja(D=>c17_dias(D,t)),[60,30,1800],[180,100,1560]); S(t+.05,'papel'); S(t+1,'lapiz'); S(t+1.3,'raya',{dur:.3}) }
  { const t=en(0,'la radio',-.05), z=en(0,'carraspea',-.05); P(t,()=>radioC({on:1,dial:.3+.22*Math.sin((tt-t)*2.1)+.03*sn(17),mano:0}),[300,90,1400],[460,180,1100]); S(t+.1,'radio',{dur:z-t}); }
  { const t=en(0,'carraspea',-.05); P(t,()=>c17_cocina(D=>{ const k=sv(t+.2,t+.45); cap(D,1180,1330,3.9,{...U,lid:.25-.2*k,mx:-.8*k,my:.5,gira:-5*k+sn(1)*1.2,busto:1,br:[[104,30],[76,30]]}); ansel(D,560,1330,3.9,{busto:1,pelea:.4,lid:.2-.15*k,mx:.7*k,my:.5,gira:5*k,br:[[104,30],[76,30]]}) },t),[240,140,1340],[320,170,1180]); S(t+.05,'tos',{g:.5}); S(t+.7,'radio',{dur:.9,g:.6}) }
  { const t=en(0,'Dice que todo ha',-.05); P(t,()=>radioC({on:1,dial:.62+.004*sn(20)}),[560,200,900],[620,240,780]); S(t+.05,'interruptor',{g:.6}); S(t+.15,'radio',{dur:1.3,g:.4}) }
  { const t=en(0,'Dice que ya van',-.05); P(t,()=>c17_cocina(D=>c17_oyen(D,t),t),[80,130,1700],[240,210,1400]); S(t+.5,'brillo',{g:.4}); S(t+1.1,'risa',{g:.4}) }

  // ── p1 · los camiones
  { const t=ini(1,-.05); P(t,CALLE(D=>c17_salen(D,t)),[200,220,1500],[270,260,1360]); S(t+.05,'pasos',{dur:1.2,g:.6}) }
  { const t=en(1,'Por la carretera',-.05); P(t,()=>carretera({cam:'lejos',cap:{gira:6},llega:.02+.12*c01((tt-t)/2)}),[0,40,1900],[190,130,1560]); S(t+.3,'viento',{dur:1.3,g:.4}); S(t+.9,'carro',{dur:1,g:.3,lejos:1}) }
  { const t=en(1,'vienen dos camiones',-.05); P(t,()=>carretera({cam:'lejos',llega:.3+.34*c01((tt-t)/2.1)}),[620,170,900],[720,250,700]); S(t+.05,'carro',{dur:1.8,g:.5}) }
  { const t=en(1,'y se detienen',-.05); P(t,()=>carretera({cam:'lejos',llega:.74+.26*sv(t-.2,t+1.2)}),[330,90,1400],[470,170,1180]); S(t+.05,'carro',{dur:1.1,g:.8}); S(t+1.15,'metal',{g:.6}); S(t+1.5,'respira',{dur:.5,g:.5}) }
  { const t=en(1,'Es la ayuda',-.05); P(t,CALLE(D=>{ ansel(D,590,1400,4.1,{pelea:.8,lid:.25,mx:.3,gira:4+sn(1.1)*2,br:[[104,30],[76,30]]}); cap(D,1170,1440,4.1,{...U,lid:.1,mx:sn(.9)*.3,gira:-2+sn(.8)*1.5,br:[[104,30],[76,30]]}) }),[240,190,1320],[310,220,1180]); S(t+.5,'pajaros',{dur:.9,g:.4}) }
  { const t=en(1,'Empiezan a bajar',-.05); P(t,()=>carretera({cam:'fila',n:5+(tt-t)*1.5}),[60,40,1840],[330,200,1480]); S(t+.1,'pasos',{dur:2,g:.6}) }
  { const t=en(1,'y traen mantas',-.05); P(t,ELLOS(D=>c17_traen(D)),[0,700,680],[1240,700,680],{lin:1}); S(t+.35,'papel',{g:.4}); S(t+1.4,'burbujas',{dur:.5,g:.4}) }
  { const t=en(1,'Los niños corren',-.05); P(t,CALLE(D=>c17_corren(D,t)),[230,370,1240],[470,420,1120]); S(t+.05,'pasos',{dur:1.5,g:.8}); S(t+.3,'risa',{g:.6}) }
  { const t=en(1,'La señora se ha',-.05); P(t,CALLE(D=>c17_llora(D,t)),[490,260,1000],[570,310,840]); S(t+.5,'respira',{dur:.8,g:.6}); S(t+1.2,'gota',{g:.4}) }
  { const t=en(1,'Tú te pones derecho',-.05), z=en(1,'te ajustas la gorra',-.05); P(t,CALLE(D=>c17_gorra(D,t,z)),[430,200,1080],[500,240,940]); S(t+.35,'roce',{dur:.3}); S(z+.45,'golpecito',{g:.6}) }
  { const t=en(1,'y vas contando',-.05); P(t,()=>carretera({cam:'fila',n:20+(tt-t)*1.6,cap:0,gente:D=>{ c17_nuca(D,t) }}),[20,90,1780],[120,150,1560]); [.4,.85,1.3].forEach(x=>S(t+x,'tic',{g:.6})) }
  { const t=en(1,'a medida que bajan',-.05); P(t,CALLE(D=>{ const u=tt-t; YO(D,{mx:-.8+1.6*((u*1.7)%1),lid:.15,gira:-3+6*((u*1.7)%1)}) }),[520,240,900],[560,270,820]); [.15,.6,1.05].forEach(x=>S(t+x,'tic',{g:.6})) }
  { const t=en(1,'Son cuarenta',-.05); P(t,()=>carretera({cam:'tras',jefe:0}),[0,20,1900],[110,80,1700]); S(t+.05,'boom',{g:.4}); R(t+.1,en(2,'y dicen que qué',-.1),'LA CALLE',50) }

  // ── p2 · amabilísimos
  { const t=ini(2,-.05); P(t,CALLE(D=>c17_manos(D,t)),[60,220,1800],[150,270,1620]); [.5,1.2,1.9].forEach(x=>S(t+x,'palmada',{g:.35})) }
  { const t=en(2,'sonríen a todo',-.05); P(t,()=>carretera({cam:'tras',jefe:0,quien:[],cap:0}),[180,190,1260],[500,190,1260],{lin:1}); S(t+.3,'zumbido',{dur:1,g:.35}) }
  { const t=en(2,'y dicen que qué',-.05); P(t,CALLE(D=>c17_mejilla(D,t)),[430,310,1060],[500,340,920]); S(t+.45,'golpecito',{g:.5}); S(t+.9,'roce',{dur:.3,g:.5}) }
  { const t=en(2,'y que qué calle',-.05); P(t,CALLE(D=>c17_miran(D,t)),[180,90,1560],[280,150,1360]); S(t+.4,'pajaros',{dur:.9,g:.5}) }
  { const t=en(2,'Hace un día',-.05); P(t,()=>carretera({cam:'lejos',llega:0}),[1080,-40,900],[1060,-56,960]); S(t+.2,'pajaros',{dur:1.5,g:.8}) }
  { const t=en(2,'y traen agua para',-.05); P(t,()=>aguaC({k:c01((tt-t)/2)}),[20,30,1860],[180,120,1560]); S(t+.4,'burbujas',{dur:.8,g:.5}); S(t+1,'brillo',{g:.5}) }
  { const t=en(2,'Y tú sigues con',-.05); P(t,CALLE(D=>c17_saludo(D,t)),[380,170,1160],[440,210,1020]); S(t+.4,'viento',{dur:1.8,g:.4}) }
  { const t=en(2,'porque acabas de',-.05); P(t,CALLE(D=>{ const k=sv(t+.3,t+.6); YO(D,{lid:.12-.12*k,mx:li(0,.75,k)-1.4*sv(t+1.1,t+1.35),my:li(-.1,.15,k),gira:sn(.9),br:[[104,34],[-62,40]]}) }),[590,300,760],[640,330,640]); S(t+.4,'latido',{n:2}) }
  { const t=en(2,'En esos camiones',-.05); P(t,()=>aguaC({k:.1+.6*c01((tt-t)/3),mano:0}),[60,280,1000],[860,300,1000],{lin:1}); S(t+1,'burbujas',{dur:1,g:.4}) }
  { const t=en(2,'y ninguno de los',-.05); P(t,ELLOS(null),[60,130,1860],[180,190,1640]); S(t+.05,'zumbido',{dur:.9,g:.5}) }
  { const t=en(2,'se ha lavado la cara',-.45); P(t,ELLOS(D=>c17_sin_lavar(D),{cuarenta:0}),[110,170,1700],[250,230,1420]); S(t+.4,'boom',{g:.5}); S(t+1.2,'latido',{n:2}) }

  // ── p3 · el jefe
  { const t=ini(3,-.05); P(t,ELLOS(D=>{ const u=tt-t,k=sv2(u/2.8),p=Math.abs(Math.sin(u*5))*(1-sv(t+2.3,t+2.8)); c17_som(D,960,li(900,1230,k),li(90,190,k)); jefeP(D,960,li(900,1230,k)-p*8,li(1.5,2.75,k),{lid:.05,mx:0,gira:0}) }),[160,60,1600],[330,200,1260]); S(t+.1,'pasos',{dur:2.3,g:.6}) }
  const JE=(D,o={},s=4.6,y=1700)=>jefeP(D,960,y,s,{lid:.05,mx:0,my:0,br:[[104,30],[76,30]],...o});
  { const t=en(3,'Es un hombre alto',-.05); P(t,ELLOS(D=>JE(D)),[560,650,800],[540,480,840]); S(t+1.1,'roce',{dur:.5,g:.5}) }
  { const t=en(3,'tiznado de carbón',-.05); P(t,ELLOS(D=>JE(D,{},5.4,1880)),[650,160,620],[640,400,640]); S(t+.4,'zumbido',{dur:1.8,g:.5}) }
  { const t=en(3,'Te estrecha la mano',-.05), z=en(3,'y no te la suelta',-.05); P(t,()=>apretonJ({k:tt<z?.74*c01((tt-t)/(z-t)):.74+.26*c01((tt-z)/.7)}),[200,60,1560],[360,190,1220]); S(t+.5,'palmada',{g:.6}); S(z+.25,'crujido',{dur:.4,g:.7}) }
  { const t=en(3,'Mira hacia la calle',-.05); P(t,()=>carretera({cam:'jefe',jefe:{cab:-7*tarde(t+.3,t+.6),my:-.6*tarde(t+.3,t+.6),mx:.6},cap:{lid:.05,cab:-10+sn(.8)}}),[330,330,1100],[430,390,900]); S(t+.4,'viento',{dur:1.4,g:.4}); S(t+1,'latido',{n:1}) }
  { const t=en(3,'casa por casa',-.05); P(t,CALLE(null),[380,-50,760],[880,-50,760],{lin:1}); S(t+.1,'tic',{g:.5}); S(t+.5,'tic',{g:.5}) }
  { const t=en(3,'ventana por ventana',-.05); P(t,()=>c17_ventana(t,1),[440,150,1060],[500,190,940]); S(t+.3,'latido',{n:1}) }
  { const t=en(3,'con muchísimo interés',-.05); P(t,ELLOS(D=>JE(D,{mx:-.7+1.4*tarde(t+.35,t+.6),my:-.2,sonrie:.9},5.8,1980)),[610,220,700],[650,260,600]); S(t+.4,'tic',{g:.5}) }
  { const t=en(3,'Qué alegría encontrarlos',-.05), z=tras(3,'alegría encontrarlos',0); P(t,()=>carretera({cam:'jefe',capX:-3000,jefeX:-3000,jefe:0,cap:0,anselmo:0,gente:D=>{ JE(D,{habla:hab(t+.1,z,.8),sonrie:tarde(z+.3,z+.6)},3.3,1330); esp(D,470,1560,4.6,{...U,gira:6+sn(.9),br:[[104,30],[76,30]]}) }}),[260,190,1300],[380,240,1120]); S(z+.45,'brillo',{g:.4}) }
  { const t=en(3,'¿Y cuántos son',-.05), z=tras(3,'cuántos son ustedes',0); P(t,ELLOS(D=>JE(D,{habla:hab(t+.15,z,.8),sonrie:tarde(z+.4,z+.7)},4.6,1640)),[340,140,1240],[560,250,800]); S(z+.55,'boom',{g:.5}); S(z+1,'latido',{n:1}) }

  // ── p4 · trescientos
  { const t=ini(4,-.05), q=['madre','padre','nino','nina','cartero','pocero','dama','anselmo']; P(t,()=>carretera({cam:'grupo',quien:q,cap:0,mx:-.2,gente:D=>c17_marca(D,1392,980,1.98),p:Object.fromEntries(q.map(x=>[x,{lid:0,...(x==='dama'?{cuna:1,perro:1}:{})}]))}),[150,180,1660],[300,270,1380]); S(t+.3,'viento',{dur:1.7,g:.5}) }
  { const t=en(4,'porque los diez',-.05); P(t,CALLE(D=>c17_saben(D,t)),[150,280,900],[830,280,900],{lin:1}); S(t+.5,'latido',{n:2}) }
  { const t=en(4,'Notas que Anselmo',-.05); P(t,CALLE(D=>c17_codo(D,t,[])),[150,130,1580],[270,190,1360]); S(t+.4,'pasos',{dur:.8,g:.5}); S(t+1.7,'roce',{dur:.3,g:.5}) }
  { const t=en(4,'y que te da un',-.05), g=[en(4,'golpecito con el',.15),en(4,'y luego otro',.2)]; P(t,CALLE(D=>c17_codo(D,-9,g)),[420,280,1180],[480,320,1040]); g.forEach(x=>S(x,'golpecito',{g:1})) }
  { const t=en(4,'Tú llevas treinta',-.05); P(t,hoja(D=>c17_avion(D,t)),[60,30,1800],[140,70,1640]); S(t+.05,'papel'); S(t+.4,'lapiz'); S(t+1.6,'raya',{dur:.4}); S(t+2.6,'lapiz') }
  { const t=en(4,'Te aclaras la garganta',-.05); P(t,CALLE(D=>c17_garganta(D,t)),[470,210,1000],[530,250,880]); S(t+.4,'tos',{g:.7}); S(t+.85,'tos',{g:.5}) }
  { const t=en(4,'y le aprietas la mano',-.05); P(t,()=>c17_aprieta(t),[330,170,1260],[480,270,960]); S(t+.4,'crujido',{dur:.5,g:.8}); S(t+1.3,'crujido',{dur:.4,g:.6}) }
  { const t=en(4,'de lo que él te la',-.05); P(t,ELLOS(D=>JE(D,{sonrie:.95-.6*tarde(t+.7,t+1.1),my:.7*tarde(t+.5,t+.7),mx:-.3*tarde(t+.5,t+.7)},5,1760)),[560,200,820],[600,240,720]); S(t+.7,'latido',{n:2}) }
  { const t=en(4,'Trescientos',-.1), W=m.FIN-t; P(t,()=>carretera({cam:'jefe',frente:1,sonrisa:sv(t+.05,t+.7),sacude:3,anselmo:1,cap:{lid:.08},jefe:{sonrie:.9*tarde(t+1.2,t+1.6),lid:0},post:D=>{ const k=c01((tt-(m.FIN-2))/1.8); if(k>0){ C.save(); C.globalAlpha=k; C.fillStyle='#000'; C.fillRect(V[0]-40,V[1]-40,V[2]+80,V[3]+80); C.restore() } }}),[230,280,1380],[330,360,1000],{lin:1}); S(t+1.4,'latido',{n:2}); S(tras(4,'Y dormimos todos juntos',.8),'viento',{dur:6,g:.5}); S(tras(4,'Y dormimos todos juntos',2.4),'pajaros',{dur:1.6,g:.5}); S(tras(4,'Y dormimos todos juntos',6),'pajaros',{dur:1.4,g:.35}); S(m.FIN-4.2,'latido',{n:3}) }
});

// ── lo propio del capítulo ──
const c17_som=(D,x,y,a,b=a*.16,k=.4)=>{ for(const q of[1,.72])D.brillo(el(x,y,a*q,b*q),'#170b2b',k*.6) };
const c17_z=(D,x,y,a,k)=>{ for(let i=0;i<3;i++){ const u=(tt*.4+i/3)%1; C.save(); C.globalAlpha=Math.sin(u*3.14); D.t(x+u*50+Math.sin(u*6)*14,y-u*150,a*(.6+u*.7),'z','#2a2430',-8); C.restore() } };
// portadilla: dos camiones que vienen con su girasol
function c17_portada(D){ const cam=(x,y,s)=>D.g(`translate(${x} ${y}) scale(${s})`,()=>{ D.v('M-150 0V-230Q-146 -270 -110 -270H110Q146 -270 150 -230V0z','#e2d3a6',9,12,8); D.v('M-120 -10V-150Q-116 -190 -84 -190H84Q116 -190 120 -150V-10z','#5f9aa8',7,8,6); D.p('M-92 -90V-150Q-88 -170 -70 -170H70Q88 -170 92 -150V-90z','#3a4a56',5); D.k(-86,-48,20,20,'#fff3cf'); D.k(86,-48,20,20,'#fff3cf'); D.l('M-60 -30Q0 6 60 -30',7); D.v('M-130 0h50v40h-50zM80 0h50v40h-50z','#2c2a33',6,0,0) }); cam(1520,560,.8); cam(1230,720,1.25); D.l('M960 790H1780',6); D.k(1690,250,52,52,'#f3c93a'); for(let i=0;i<10;i++){ const a=i*.628; D.l(`M${1690+Math.cos(a)*70} ${250+Math.sin(a)*70}l${Math.cos(a)*30} ${Math.sin(a)*30}`,6,'#c79a34') } }
// cinco noches sin que llame nadie
function c17_noche(D,t){ C.save(); C.globalCompositeOperation='multiply'; C.fillStyle='#4a5aa0'; C.fillRect(V[0]-20,V[1]-20,V[2]+40,V[3]+40); C.globalCompositeOperation='screen'; const g=C.createRadialGradient(960,760,40,960,760,620); g.addColorStop(0,'rgba(150,176,240,.34)'); g.addColorStop(1,'rgba(150,176,240,0)'); C.fillStyle=g; C.fillRect(200,0,1500,1200); C.restore(); const q=((tt-t)/2.2), x=640+q*420, y=300-60*Math.sin(q*3.14); D.k(x,y,34,34,'#f4efd8'); D.brillo(el(x,y,60,60),'#dfe6ff',.18); for(let i=0;i<16;i++)D.k(300+(i*97%1280),190+(i*53%180),2+Math.max(0,sn(3,i))*2.4,2+Math.max(0,sn(3,i))*2.4,'#f4efd8') }
// el plástico en la ventana. modo 0: lo pegan · modo 1: alguien que mira desde dentro
function c17_ventana(t,modo){ const D=Pintor('color'); D.gros=.6; C.save(); D.f('M-200 -200H2120V1300H-200z',modo?'#c9a06c':'#a7b0a6'); for(let y=-120;y<1240;y+=86)D.l(`M-200 ${y}H2120`,5,modo?'#a37d4d':'#838d83'); D.v('M560 170H1360V860H560z','#efe6d0',11,14,12); D.f('M610 220H1310V810H610z','#3a3444'); D.f('M610 640H1310V810H610z','#4a4152'); if(modo){ D.brillo(el(960,420,380,300),'#ffd9a0',.22); D.v('M680 700H1240V732H680z','#8a6243',5,0,5); for(const [x,c] of[[760,'#c9d3d0'],[850,'#d8c49a'],[1130,'#b9c6d2']])D.v(`M${x-34} 660H${x+34}L${x+20} 700H${x-20}z`,c,5,4,4); vecF(D,980,1010+4*sn(1.4),4.3,'nina',{busto:1,mx:-.2,my:0,lid:.05,gira:sn(1)*2,br:[[103,28],[77,28]]}) } D.l('M960 220V810M610 500H1310',22,'#170f16'); D.l('M960 220V810M610 500H1310',13,'#efe6d0');
  const u=tt-t, on=modo?1:sv2((u+.1)/1.1), w=i=>Math.sin(tt*3+i)*10, X=li(700,1322,on); D.brillo(`M600 210H${X}Q${X+w(1)} 420 ${X+w(2)} 520T${X} 820H600Q${606+w(0)*.4} 520 600 210z`,'#e3eef0',modo?.34:.5); for(let i=0;i<5;i++)if(660+i*140<X)D.brillo(`M${660+i*140+w(i)} 236Q${700+i*140-w(i+2)} 500 ${650+i*140+w(i+1)} 796`,'#ffffff',.55,7+i%2*5); const cinta=(d,k)=>{ if(k>0)trazo(D,d,34,'#d8c49a',0,.01) }; for(const [d,z] of[['M584 206H1336',.3],['M590 190V836',.0],['M584 826H1336',.8],['M1330 190V836',1.0]]){ if(modo||u>z)D.l(d,30,'#6e5a3a'),D.l(d,22,'#dcc98f') } if(!modo){ manoC(D,X+36,350+w(1)*.4,176,1.25,{guante:0,ropa:'b2_padre',agarra:'pinza',esp:-1}); manoC(D,X+40,720+w(3)*.4,188,1.25,{guante:0,ropa:'b2_padre',agarra:'pinza',esp:-1}) } C.restore(); luz([[0,'#ffffff'],[.6,'#fff0d4'],[1,'#b59aa8']],820,300,1500) }
// la valla
function c17_valla(D,t,G){ const n=G.find(g=>tt<g+.18)??G[2]+9, d=tt-n, a=d<-.22?1:d<0?sv2(-d/.22):sv2(d/.18)*(tt>G[2]?0:1); c17_som(D,1460,1010,100); c17_som(D,1700,1010,100); const s=2.1; fig(D,'padre',1440,1006,s,{mira:1,cad:[0,-97],tor:6,cab:4,p1:[-20,0,0],p2:[24,0,0],lid:.15,mx:.6,my:.2,m1:[86,-150],m2:[84,-96]}); D.g('translate(1660 700) rotate(3)',()=>D.v('M-30 280V-150l30 -30l30 30V280z','#a07c52',7,8,4)); fig(D,'pocero',1890,1010,s,{mira:-1,cad:[0,-97],tor:8+8*(1-a),cab:6,p1:[-20,0,0],p2:[24,0,0],lid:.2,mx:.6,my:.2,m2:[60,-130],m1:[li(76,40,a),li(-150,-236,a)],obj1:D=>D.g(`rotate(${li(20,-70,a)})`,()=>{ D.v('M-6 10H66V-4H-6z','#8a5a34',4.4,3,3); D.v('M58 -24H86V26H58z','#59636f',5,4,3) })}); for(const g of G){ const u=(tt-g)/.25; if(u>0&&u<1)for(let i=0;i<5;i++){ const q=-2.4+i*.5; D.brillo(`M${1712+Math.cos(q)*(30+u*40)} ${690+Math.sin(q)*(30+u*40)}l${Math.cos(q)*26} ${Math.sin(q)*26}`,'#fff6dc',1-u,8) } } }
// la puerta que hacen entre los dos: ninguno la ve derecha
function c17_puerta(D,t,z){ const a=5*Math.sin((tt-t)*2.2)*(1-.6*sv(z+.3,z+.8)), Y=990; c17_som(D,960,Y+4,330,28); D.g(`rotate(${a.toFixed(2)} 960 ${Y})`,()=>{ for(let i=0;i<5;i++)D.v(`M${806+i*62} ${Y}V${Y-430+(i%2)*10}l31 -26l31 26V${Y}z`,['#a07c52','#8a6a48','#b08a5c'][i%3],6.5,8,4); D.l(`M800 ${Y-90}H1120M800 ${Y-340}H1120M812 ${Y-92}L1108 ${Y-338}`,26); D.l(`M800 ${Y-90}H1120M800 ${Y-340}H1120M812 ${Y-92}L1108 ${Y-338}`,16,'#7d5e3c'); D.v(el(1084,Y-216,14,14),'#c9a24a',5,3,3) }); const s=2.05, dx=Math.sin(a/57)*230; c17_som(D,660,Y+16,130); c17_som(D,1290,Y+16,90); fig(D,'capitan',650,Y+14,s,{ropa:'uniforme',mira:1,cad:[0,-97],tor:5,cab:-4+sn(1.4)*3,p1:[-22,0,0],p2:[24,0,0],lid:.2,mx:.6,m1:[70+dx/s,-190],m2:[72+dx/s*.5,-120]}); fig(D,'anselmo',1290,Y+16,s,{mira:-1,cad:[0,-97],tor:4,cab:4+sn(1.7)*5,p1:[-20,0,0],p2:[22,0,0],lid:.3,mx:.4,pelea:.7,habla:Math.abs(sn(8))*.6*(tt>t+.6?1:0),m1:[76-dx/s,-170-20*Math.max(0,sn(3))],m2:[30,-100]}) }
// el perro, por fin, donde siempre
function c17_perro(D,t){ vecF(D,960,1430,4,'dama',{cuna:1,perro:1,sonrie:.6,lid:.62+.05*sn(1),my:.8,gira:-7+sn(.9)*1.5,mx:.4}); c17_ojito(D,960,1430,4); c17_z(D,1270,690,80) }
const c17_ojito=(D,x,y,s)=>{ D.f(el(x+43*s,y-166*s,5.4*s,5.2*s),'#a8763f'); D.l(`M${x+39*s} ${y-167*s}q${4.4*s} ${4.4*s} ${9*s} 0`,6) };
// el día treinta en la libreta
function c17_dias(D,t){ for(let i=0;i<6;i++){ const x=300+(i%3)*430,y=360+Math.floor(i/3)*330,a=t-.2+i*.14; escribe(D,x,y,150,String(25+i),i===5?R_:D.T,-2,a,.18); if(i<5){ trazo(D,`M${x+10} ${y+66}q90 -20 180 4`,8,D.T,a+.2,.12); escribe(D,x+200,y-10,62,'nada',D.T,-4,a+.15,.15) } } trazo(D,el(1262,640,150,120),11,R_,t+1.15,.4); dibuja(D,t+.9,.4,20,()=>{ D.k(1560,640,50,50,'#f3c93a'); D.l(el(1560,640,50,50),6); for(let i=0;i<9;i++){ const a=i*.698; D.l(`M${1560+Math.cos(a)*68} ${640+Math.sin(a)*68}l${Math.cos(a)*30} ${Math.sin(a)*30}`,6) } }) }
// en tu cocina, de día, oyendo la radio
function c17_cocina(fn,t){ cocinaN({cam:'mesa',hora:'dia',cap:0,fermin:0,post:null,gente:D=>{ fn(D) }}); }
function c17_oyen(D,t){ const k=sv(t+.9,t+1.3); vecF(D,250,1270,3.3,'pocero',{busto:1,lid:.1,mx:.5,sonrie:.7*k,gira:sn(1.1)*2,br:[[103,28],[77,28]]}); vecF(D,1690,1270,3.3,'cartero',{busto:1,lid:.1,mx:-.5,sonrie:.7*k,gira:sn(1.3)*2,br:[[103,28],[77,28]]}); vecF(D,1330,1290,3.4,'padre',{busto:1,lid:.1,mx:-.6,sonrie:.8*k,gira:-5*k+sn(1.2),br:[[103,28],[77,28]]}); vecF(D,1010,1300,3.4,'madre',{busto:1,cuna:1,bebe:1,lid:.1,mx:.5*k,sonrie:.8*k,gira:5*k+sn(.9)}); vecF(D,620,1310,3.4,'dama',{busto:1,cuna:1,perro:1,lid:.1,mx:.3,sonrie:.8*k,gira:sn(1)*2}); vecF(D,1170,1240-24*Math.abs(sn(7))*k,4.2,'nino',{busto:1,rie:k,lid:.05,my:-.3,br:[[li(103,-120,k),li(28,44,k)],[li(77,-60,k),li(28,44,k)]]}) }
// salen todos a la puerta
function c17_salen(D,t){ const u=tt-t, L=[['madre',700,1.7,1],['padre',1240,1.72,1.1],['cartero',1420,1.75,.9],['pocero',520,1.75,1.05],['dama',1080,1.8,.95],['nina',840,1.95,1.3],['nino',940,2.0,1.4]], k=sv2(u/1.6); for(const [q,x,s,f] of L){ const X=960+(x-960)*li(.62,1.15,k), y=li(740,965,k), z=s*li(.62,1.02,k), b=Math.abs(Math.sin(u*8*f))*8*(1-k*.6); c17_som(D,X,y+3,62*z); vecF(D,X,y-b,z,q,{lid:.05,mx:-.4,gira:3*Math.sin(u*8*f),...(q==='madre'?{cuna:1,bebe:1}:q==='dama'?{cuna:1,perro:1}:{br:[[103+8*Math.sin(u*8*f),28],[77+8*Math.sin(u*8*f),28]]})}) } }
// mantas, pan y agua: solo las manos y lo que traen
function c17_traen(D){ [[340,0,'manta'],[960,2,'pan'],[1580,3,'agua']].forEach(([x,i,l])=>cuarenta(D,x,1390+3*sn(1.5,i),4.4,i,{lleva:l})) }
// los niños salen corriendo
function c17_corren(D,t){ const u=tt-t; c17_som(D,470,1000,100); vecF(D,470,996,2.0,'madre',{cuna:1,bebe:1,sonrie:.6,mx:.8,lid:.15,gira:5}); for(const [q,x,v,f,y] of[['nino',640,430,13,1015],['nina',500,400,15,1040]]){ const X=x+u*v; c17_som(D,X,y+4,70); fig(D,q,X,y,2.35,{...POSE.correr(u*f),sonrie:1,lid:.05,mx:.6}) } }
// a la señora se le saltan las lágrimas
function c17_llora(D,t){ const s=4.2,Y=1480,g=sn(6)*1.3; vecF(D,960,Y,s,'dama',{cuna:1,perro:1,lid:.55,my:.3,sonrie:.6,gira:g}); const hy=Y-226*.95*s; for(const [x,f] of[[-13,0],[13,.45],[-15,.7],[14,.9]]){ const u=((tt-t)*.75+f)%1; const X=960+x*s*1.05+x*u*1.4, y=hy-8*s+u*36*s, r=7; D.v(`M${X} ${y-r*2}q${r*1.1} ${r*1.6} ${r} ${r*2.3}q${-r} ${r*1.2} ${-r*2} 0q0 ${-r*.8} ${r} ${-r*2.3}z`,'#bfe0f0',3.4,2,2) } }
// derecho y con la gorra en su sitio
function c17_gorra(D,t,z){ const k=sv(t+.2,t+.55), h=sv2((tt-z-.05)/.35)*(1-sv(z+.95,z+1.2)), s=4, Y=1540-34*k, X=960, H=hasta('capitan',X,Y,s,1,li(1300,1150,h),li(1200,Y-256*s,h)); cap(D,X,Y,s,{ropa:'uniforme',sucio:0,lid:.18-.08*k,my:-.1*k,gira:li(5,0,k)+sn(.8)*.6,gx:li(5,0,sv(z+.4,z+.55)),br:[[104,32],null]}); const e=D.esc; D.g(`translate(${X} ${Y}) scale(${s})`,()=>{ D.esc=.72; D.g('translate(0 -36)',()=>brazo(D,79,-140,li(76,H[0],h),li(32,H[1],h),18,'#2b3a55','#c08c68',{puno:1,galon:1})); D.esc=e }) }
// tú, de espaldas, contándolos con el dedo
function c17_nuca(D,t){ const u=tt-t, q=Math.abs(Math.sin(u*7)); esp(D,1500,1290,3.6,{ropa:'uniforme',gira:-10+8*Math.sin(u*1.4),br:[[-168+8*q,44],[74,30]]}) }
// dan la mano a todo el mundo
function c17_manos(D,t){ const Y=1000,s=2.05, par=(q,a,b,i,f)=>{ const H=[(a+b)/2,Y-150*s+9*Math.sin(tt*11+f)], e=PERFIL['c'+i].esc??1, v=PERFIL[q].esc??1; c17_som(D,a,Y+4,100); c17_som(D,b,Y+4,100); fig(D,q,a,Y,s,{mira:1,cad:[0,-98],tor:2,cab:sn(2,f)*2,p1:[-14,0,0],p2:[18,0,0],lid:.12,mx:.6,sonrie:.6,m1:[(H[0]-a)/s/v,(H[1]-Y)/s/v],m2:[6,-100]}); fig(D,'c'+i,b,Y,s,{mira:-1,cad:[0,-98],tor:6,cab:2,p1:[-14,0,0],p2:[18,0,0],lid:.05,mx:.2,sonrie:1,m1:[(b-H[0])/s/e,(H[1]-Y)/s/e],m2:[6,-100]}) }; par('pocero',240,560,6,0); par('cartero',800,1105,1,2); par('padre',1370,1690,27,4) }
// «qué valientes»: y le deja la marca en la mejilla
function c17_mejilla(D,t){ const s=2.6,xn=1090,Y=1010,yn=Y+10,hx=xn-38,hy=yn-396, k=Math.round(12*sv(t+.15,t+.45))/12*(1-Math.round(12*sv(t+1.05,t+1.3))/12); c17_som(D,740,Y+3,120); c17_som(D,xn,yn+3,80); vecF(D,xn,yn,2.9,'nino',{lid:.1,mx:-.7,my:-.4,gira:k>.5?5+2*sn(9):sn(1)*2,br:[[103,28],[77,28]]}); if(tt>t+.75)c17_marca(D,xn,yn,2.9); const H=hasta('dama',740,Y,s,1,li(860,hx-20,k),li(860,hy,k)); cuarenta(D,740,Y,s,9,{lleva:null,gira:6,mx:.7,my:.4,sonrie:1,lid:.05,br:[[104,30],li2_(H,[76,30],1-k)]}) }
const li2_=(a,b,k)=>[li(a[0],b[0],k),li(a[1],b[1],k)];
// los tres dedos de hollín en la mejilla del niño
const c17_marca=(D,x,y,s)=>D.g(`translate(${x-11.7*s} ${y-135*s}) rotate(-12) scale(${s/2.9})`,()=>{ for(const [a,b] of[[-8,-16],[2,-6],[8,6]])D.brillo(`M${a-20} ${b}q18 -6 34 2`,'#282a31',.85,8) });
// «qué calle tan bonita»
function c17_miran(D,t){ const k=Math.round(12*sv(t+.25,t+.55))/12, s=3.0, Y=1290; verE(D,CUARENTA[1],1230,Y,s,{br:[[103,28],[77,28]],tizne:1,gira:-4}); verE(D,CUARENTA[16],730,Y+10,s,{tizne:1,gira:5,br:[[103,28],[li(77,-38,k),li(28,46,k)]]}) }
// a medio saludo
function c17_saludo(D,t){ const s=3.9,Y=1470,X=960,k=1-sv(t+.6,t+1); cap(D,X,Y,s,{ropa:'uniforme',sucio:0,lid:.12-.1*sv(t+1.4,t+1.7),mx:.6*sv(t+1.4,t+1.65),gira:sn(.8)*.8+2*k*Math.sin((tt-t)*9),br:[[104,32],[-66+k*10*Math.sin((tt-t)*9),46]]}) }
// siete a medio cuerpo, con agua y sin lavar
function c17_sin_lavar(D){ const A=[[17,480,1.0],[9,800,1.05],[4,1120,1.0],[39,1440,1.02]], B=[[3,320,1.06],[16,640,1.0],[12,965,1.06],[1,1285,1.02],[29,1605,.95]]; for(const [i,x,z] of A)cuarenta(D,x,1010,2.5*z,i,{lleva:'agua',sonrie:.95,lid:0,mx:0,my:0}); for(const [i,x,z] of B)cuarenta(D,x,1200,3.0*z,i,{lleva:'agua',sonrie:.95,lid:0,mx:0,my:0}) }
// los tuyos, que ya se saben la pregunta
function c17_saben(D,t){ const L=[['pocero',330,1320,3.5],['madre',640,1330,3.6],['cartero',950,1330,3.5],['padre',1260,1330,3.5],['dama',1570,1320,3.6]], k=sv(t+.5,t+.8); L.forEach(([q,x,y,s],i)=>vecF(D,x,y,s,q,{lid:.02,mx:(i%2?-.8:.8)*k,susto:i===1||i===4?1:0,gira:(i%2?-4:4)*k+sn(1.1,i),...(q==='madre'?{cuna:1,bebe:1}:q==='dama'?{cuna:1,perro:1}:{br:[[103,28],[77,28]]})})) }
// hombro con hombro, y el codo
function c17_codo(D,t,G){ const k=t<0?1:sv2((tt-t-.2)/1.3), x=li(330,700,k), s=3.7, g=G.find(q=>tt>q-.16&&tt<q+.4), d=g==null?0:tt<g?sv2((tt-g+.16)/.16):1-sv2((tt-g)/.4), b=g!=null&&tt>=g?Math.exp(-(tt-g)*8)*Math.cos((tt-g)*18):0; cap(D,1140+12*b,1420,s*1.03,{ropa:'uniforme',sucio:0,lid:.1,mx:(k>.8?-.6:0)*(G.length?(tt>(G[0]??0)+.3?0:1):1),gira:sn(.8)-2*b,br:[[104,30],[76,30]]}); const w=(1-k)*Math.abs(Math.sin(tt*8))*14; ansel(D,x+18*d,1400-w,s*1.04,{pelea:.6,lid:.2,mx:G.length?.15:.1,my:0,gira:3*(1-k)*Math.sin(tt*8)-3*d,br:[[104,30],[li(76,8,d),li(30,22,d)]]}); if(g!=null&&tt>=g&&tt<g+.3){ const u=(tt-g)/.3; for(let i=0;i<4;i++){ const q=-2.1+i*.42; D.brillo(`M${930+Math.cos(q)*(30+u*46)} ${810+Math.sin(q)*(30+u*46)}l${Math.cos(q)*34} ${Math.sin(q)*34}`,'#fff6dc',1-u,10) } } }
// treinta años por el altavoz
function c17_avion(D,t){ dibuja(D,t+.02,.9,40,()=>{ D.v('M420 560Q300 540 270 480Q320 400 520 390H1180L1330 260H1400L1370 420Q1400 470 1330 510Q1200 560 420 560z','#e9e4d4',9,12,10); D.v('M700 500L900 500L760 720H680z','#b9c4c8',8,8,8); for(let i=0;i<9;i++){ D.v(rr(520+i*72,424,42,42,12),'#fff3cf',5,3,3); D.k(541+i*72,446,9,11) } D.p('M300 470Q330 430 390 428V474z','#5f7f92',5) }); trazo(D,'M236 610Q212 550 244 494M200 650Q166 550 212 452',8,R_,t+.9,.3); for(let i=0;i<7;i++)trazo(D,`M${1420+i*20} ${250+i*8}q30 -30 60 0`,.01,D.T,0,.01); escribe(D,330,860,100,'«aquí les habla el capitán»',D.T,-2,t+1.1,.9); trazo(D,'M340 910Q800 884 1420 906',9,R_,t+2.4,.35); escribe(D,1470,330,86,'¡ay!',D.T,8,t+.8,.2); escribe(D,1560,470,64,'¡ay!',D.T,-6,t+1.0,.2) }
// ejem
function c17_garganta(D,t){ const X=960,Y=1600,s=4.6,k=sv2((tt-t-.1)/.3)*(1-sv(t+1.15,t+1.45)), j=pul(t+.42,.22)+pul(t+.85,.2), H=hasta('capitan',X,Y,s,-1,li(700,925,k),li(1200,Y-206*s+70,k)); cap(D,X,Y+10*j,s,{ropa:'uniforme',sucio:0,lid:li(.12,.75,Math.min(1,k+j*.4)),my:.3*k,gira:-3*k+4*j,br:[null,[76,32]]}); const e=D.esc; D.g(`translate(${X} ${Y+10*j}) scale(${s})`,()=>{ D.esc=.72; D.g('translate(0 -36)',()=>brazo(D,-79,-140,li(104,H[0],k),li(32,H[1],k),18,'#2b3a55','#c08c68',{puno:1,galon:1})); D.esc=e }) }
// ahora aprieta él
function c17_aprieta(t){ apretonJ({k:.745,post:null}); const D=Pintor('color'); D.gros=.6; const u=tt-t; for(let i=0;i<8;i++){ const a=-2.6+i*.31, q=(u*1.6+i*.13)%1; if(u<.35)continue; D.brillo(`M${960+Math.cos(a)*(330+q*50)} ${560+Math.sin(a)*(300+q*40)}l${Math.cos(a)*60} ${Math.sin(a)*54}`,'#fff6dc',.9*Math.sin(q*3.14),12) } }
