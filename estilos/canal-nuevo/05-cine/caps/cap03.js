// 3 · Día 2: Gesto por gesto · las puertas que respiran · trescientas butacas y una llave · la película de anoche se repite, gesto por gesto · la norma
capitulo(3, m=>{ const {P,E,en,tras,ini,fin,S,R}=m;
  const VE={...E,hora:'verde',filas:0}, A={...VE,filas:1};                       // A: desde que quitan la primera fila
  const FD=[6,4,4,7];                                                            // lo que dura cada plano de la película
  const PF=(p,u)=>peli(()=>PELI.primera(0,{plano:p,u:c01(u)}),{sube:PELI.sube.primera[1]}), PV=(p,u)=>VERDAD.primera(0,{plano:p,u:c01(u)});
  const PU=(o={})=>sala5({...VE,cam:'puertas',barric:0,hora5:[8,2],...o}), SOLO=['bruno','noa','marta','teo','hugo'], SIT={bruno:[11,3],noa:[8,-2],marta:[8,-3],teo:[3,2],hugo:[12,-6]};
  const CARA=(q,o,x=960,y=1240,s=3.3,L,W=A)=>sala5({...W,cam:'publico',quien:[],velas:L??[[x,y-215*s,1,1.3],[960,420,.6,1.3]],gente:D=>{ D.brillo(el(x,y,58*s,9*s),'#170b2b',.45); gen(D,q,x,y,s,{gira:sn(1.1)*1.5,...o}) }});
  P(0,portadilla('Día 2','Gesto por gesto',0,D=>c03_portada(D),60),[0,0,1920],[60,34,1800]); S(.1,'papel'); S(.5,'lapiz'); S(1.2,'lapiz'); S(1.7,'golpecito',{g:.5});

  // ── p0 · las puertas respiran
  { const t=ini(0,-.1); P(t,()=>reloj5C({h:8,m:0,s0:0,cuerda:1,hora:'verde'}),[430,120,1060],[520,170,880]); [.2,.9,1.6,2.3].forEach(x=>S(t+x,'tic')) }
  { const t=en(0,'dice que son las ocho',-.05); P(t,()=>sala5({...VE,cam:'publico',hora5:[8,0],velas:[[960,620,1,1.9]],quien:[['dani',3,-1,{dormido:1}],['noa',3,-2,{dormido:1,gira:7}],['marta',3,-3,{dormido:1,gira:-9}],['bruno',3,2,{dormido:1,gira:9}],['teo',3,3,{dormido:1,gira:-8}],['hugo',5,1,{}]]}),[60,120,1700],[150,130,1560]); S(t+.3,'respira',{dur:1.1,g:.6}); S(t+1.7,'respira',{dur:1.1,g:.5}); R(t+.2,en(0,'Lo que ha cambiado')-.1,'LA SALA',6) }
  { const t=en(0,'Por las rendijas',-.05); P(t,()=>c03_rendija(VE,t),[330,330,980],[420,370,840]); S(t+.3,'viento',{dur:1.6,lejos:1,g:.4}) }
  { const t=en(0,'Lo que ha cambiado',-.05); P(t,()=>PU({comba:.55*c03_pecho(t+.4,2.9),velas:[[960,600,1,1.5]]}),[60,20,1800],[330,140,1260]); S(t+.5,'crujido',{dur:.9,g:.4}) }
  { const t=en(0,'Se comban hacia dentro',-.05), z=en(0,'se quedan así',-.05); P(t,()=>PU({comba:sv(t+.1,z-.3),dobla:.1*sv(t+.1,z-.3),velas:[[960,640,1,1.05]]}),[600,340,720],[630,360,660]); S(t+.15,'crujido',{dur:1.6,g:.7}); S(t+.3,'roce',{dur:1.2,g:.4}) }
  { const t=en(0,'se quedan así',-.05), z=en(0,'y vuelven a su sitio',.1); P(t,()=>PU({comba:1-sv(z,z+1.1),dobla:.1,velas:[[960,700,1,1.6]],gente:D=>c03_seis(D,{vista:'E'})}),[230,130,1460],[300,170,1320]); S(z,'respira',{dur:1.1,g:.7}); S(z+.9,'golpecito',{g:.4}) }
  { const t=en(0,'igual que un pecho',-.05); P(t,()=>c03_tapiza(t),[430,220,1060],[470,250,980]); S(t+.05,'respira',{dur:1.2,g:.8}) }
  { const t=en(0,'Ya no arañan',-.05); P(t,()=>vestibulo5({...VE,cam:'ranura',hora:'rojo',n:12,comba:sv(t+1.9,t+3.4)}),[60,20,1800],[330,130,1260]); S(t+.1,'retumbo',{dur:1.6,g:.4}); S(t+1.9,'crujido',{dur:1.2,g:.6}) }
  { const t=en(0,'la barra ha empezado',-.05); P(t,()=>barraC5({dobla:.12+.5*c01((tt-t)/2),hora:'verde'}),[330,190,1260],[450,250,1020]); S(t+.3,'crujido',{dur:.8,g:.8}); S(t+1.3,'metal',{g:.5}) }

  // ── p1 · trescientas butacas y una llave
  { const t=ini(1,-.1); P(t,()=>PU({comba:.5*c03_pecho(t,2.8),dobla:.45,velas:[[960,600,1,1.35]],gente:D=>{ const k=sv(t+.7,t+1.1)-sv(t+1.6,t+2); D.brillo(el(960,1150,170,20),'#170b2b',.45); gen(D,'dani',960,1290,3.1,{lid:.06,desp:.2,mx:-.9*k+.7*sv(t+2.1,t+2.4),my:.1,gira:-8*k+6*sv(t+2.1,t+2.4),br:[[118,40,-60],[62,40,60]],mano1:'puno',mano2:'puno',ceja:-5}) }}),[430,280,1060],[480,310,960]); S(t+.7,'pop',{g:.3}); S(t+2.1,'pop',{g:.3}) }
  { const t=en(1,'son trescientas butacas',-.05); P(t,()=>sala5({...VE,cam:'pasillo',velas:[[960,640,1,2.1]]}),[560,330,800],[60,40,1800]); S(t+.2,'whoosh',{g:.5}); S(t+1.6,'metal',{g:.4}) }
  { const t=en(1,'Hugo encuentra la caja',-.05); P(t,()=>c03_escalera(VE,t),[1800,-500,880],[1850,-430,760]); S(t+.7,'roce',{dur:.4,g:.6}); S(t+1.3,'metal',{g:.5}); S(t+2.6,'pasos',{dur:.8,g:.4}) }
  { const t=en(1,'y se ponen a desatornillar',-.05); P(t,()=>c03_tornillos(VE,t),[230,300,1380],[130,250,1580]); for(let i=0;i<5;i++)S(t+.2+i*.46,'rueda',{g:.45}) }
  { const t=en(1,'A la cuarta butaca',-.05), z=en(1,'se te escapa',.35); P(t,()=>llaveC5({k:tt<z?.02+.4*c01((tt-t)/(z-t)):.42+.2*c01((tt-z)/.55),hora:'verde'}),[330,230,1260],[380,200,1180]); S(t+.3,'rueda',{g:.6}); S(t+.8,'crujido',{dur:.3,g:.5}); S(z+.2,'metal'); S(z+.75,'golpecito') }
  { const t=en(1,'y te abres la palma',-.05); P(t,()=>c03_ay(VE,t),[430,230,1060],[470,260,960],{temblor:1}); S(t+.02,'boom',{g:.5}); S(t+.5,'respira',{dur:.6,g:.8}) }
  { const t=en(1,'No es grave',-.05); P(t,()=>c03_entusiasmo(VE,t),[290,170,1360],[350,210,1220]); S(t+.4,'gota',{g:.5}); S(t+1.1,'gota',{g:.6}); S(t+1.5,'golpecito',{g:.4}) }
  { const t=en(1,'Noa, que está',-.05); P(t,()=>CARA('noa',{lid:.16,ceja:5,boca:'seria',mx:.1,my:.25,habla:tt<t+1.6?.4:0,br:[[122,44,-88],[58,44,88]]}),[480,260,960],[530,290,860]); S(t+.2,'palmada',{g:.4}) }
  { const t=en(1,'te la venda con',-.05); P(t,()=>vendaC5({k:.04+.96*c01((tt-t)/(en(1,'y te dice que')-t-.15)),hora:'verde'}),[260,60,1400],[330,110,1240]); [.3,.9,1.5].forEach(x=>S(t+x,'roce',{dur:.35,g:.5})); S(t+2.3,'papel',{g:.4}) }
  { const t=en(1,'y te dice que',-.05); P(t,()=>c03_regana(A,t),[380,190,1160],[430,220,1060]); S(t+.4,'pop',{g:.4}); S(t+.9,'pop',{g:.4}) }

  // ── p2 · esto ya lo hemos visto
  { const t=ini(2,-.1); P(t,()=>c03_vuelve(A,t),[330,170,1260],[390,230,1130]); [.1,.5,.9,1.3].forEach(x=>S(t+x,'pasos',{dur:.3,g:.5})) }
  { const t=en(2,'y es Teo el que',-.05); P(t,()=>PV(2,.03),[620,30,1100],[700,50,980]); S(t+.7,'latido',{n:1,g:.6}) }
  { const t=en(2,'Está sujetando otra',-.05); P(t,()=>cam5(c03_IG,()=>PV(0,.02+(tt-t)/16)),[60,30,1700],[90,60,1560]); S(t+.5,'crujido',{dur:.4,g:.5}) }
  { const t=en(2,'y las gafas torcidas',-.05); P(t,()=>c03_teo(A,t),[400,170,1120],[470,230,980]); S(t+.4,'latido',{n:2,g:.7}) }
  // la película: el mismo encuadre que hace un momento, sin color
  { const t=en(2,'Esto ya lo hemos',-.08); P(t,()=>PF(0,.1+(tt-t)/6),[60,34,1800],[90,50,1740]); S(t,'zumbido',{dur:1.7,g:.7}); S(t+.02,'whoosh',{g:.5}) }
  { const t=en(2,'Miras a Bruno',-.08), z=en(2,'con el martillo',-.12), k=.1; P(t,()=>PF(1,k+(tt-t)/4),[60,34,1800],[100,56,1720]); S(t,'zumbido',{dur:z-t,g:.6}); P(z,()=>PV(1,k+(tt-t)/4),[0,0,1920],[90,40,1760]);
    const G=c03_golpes(t,k); for(const g of G)if(g>z)S(g,'golpecito',{g:1}) }
  { const t=en(2,'Miras a Marta',-.08), z=en(2,'la boca llena',-.1); P(t,()=>PF(2,.02+(tt-t)/14),[230,140,1200],[260,160,1100]); S(t,'zumbido',{dur:z-t,g:.6}); P(z,()=>PV(2,.02+(tt-t)/14),[430,60,1200],[500,90,1060]); S(z+.1,'metal',{g:.4}) }
  { const t=en(2,'Y te miras',-.08), z=en(2,'la mano izquierda',.15); P(t,()=>PF(3,.4+(tt-t)/9),[860,570,660],[770,580,620]); S(t,'zumbido',{dur:z-t,g:.6}); P(z,()=>manoC5({venda:1,dedos:.1+.08*sn(2),hora:'verde'}),[260,60,1400],[330,110,1260]); S(z+.1,'latido',{n:2}) }
  { const t=en(2,'Decides hacer',-.05); P(t,()=>CARA('dani',{venda:1,lid:.02,ceja:-7,boca:'seria',sudor:1,mx:.9*Math.sin((tt-t)*5),my:.1},960,1300,3.6),[510,250,900],[560,290,800]); S(t+.3,'pop',{g:.3}); S(t+1,'pop',{g:.3}) }
  { const t=en(2,'rascarte la nariz',-.08), b=en(2,'soltar la butaca',-.05), c=en(2,'dar un paso atrás',-.05); P(t,hoja(D=>c03_otras(D,t,b,c)),[60,30,1800],[110,60,1700]); S(t+.05,'lapiz'); S(b,'lapiz'); S(c,'lapiz'); S(c+.4,'raya',{dur:.4,g:.5}) }
  { const t=en(2,'Lo estás decidiendo',-.05), z=en(2,'te das cuenta',-.05), v=.42/(z-t); P(t,()=>PF(3,.14+(tt-t)*v),[60,34,1800],[120,66,1680]); S(t,'zumbido',{dur:z-t,g:.6}); S(t+.3,'pasos',{dur:1,g:.4});
    const y=en(2,'exactamente donde iba',-.1), q=(y-z)/.3; P(z,()=>PV(3,.56+.3*c01((tt-z)/(y-z-.25))),[60,20,1800],[330,60,1380]); S(y-.3,'golpecito'); S(y-.27,'boom',{g:.4});
    P(y,()=>PV(3,.9),[880,300,900],[930,330,800]); S(y+.6,'latido',{n:2,g:.7}) }

  // ── p3 · gesto por gesto
  { const t=ini(3,-.1), z=en(3,'gesto por gesto',-.05), y=en(3,'durante cuatro',-.05);
    P(t,()=>c03_dos(()=>PF(0,.1+(tt-t)/6),()=>cam5(c03_IG,()=>PV(0,.1+(tt-t)/6)),[30,60,1130],[30,60,1130]),[0,0,1920],[40,22,1840]); S(t,'zumbido',{dur:y-t,g:.6}); for(const g of c03_golpes0(t,.1))if(g>t&&g<z)S(g,'golpecito',{g:.9});
    P(z,()=>c03_dos(()=>PF(3,.62+(tt-z)/7),()=>PV(3,.62+(tt-z)/7),[500,70,1130],[500,70,1130]),[0,0,1920],[40,22,1840]); S(z+.02,'whoosh',{g:.4}); S(z+1.1,'golpecito',{g:.8}) }
  { const t=en(3,'durante cuatro',-.05); P(t,()=>reloj5C({h:4,m:20+3.99*c01((tt-t-.1)/1.2),s0:0,hora:'verde'}),[460,150,1000],[530,200,860]); for(let i=0;i<4;i++)S(t+.15+i*.32,'tic') }
  { const t=en(3,'y no hay manera',-.05); P(t,()=>c03_solas(A,t),[420,210,1080],[460,240,980]); S(t+.4,'crujido',{dur:.3,g:.5}); S(t+1.2,'golpecito',{g:.7}) }
  { const t=en(3,'A Marta se le cae',-.08), u=x=>.22+(x-t)/4; P(t,()=>PV(2,u(tt)),[430,50,1240],[500,170,1100]); S(t+.5,'pop',{g:.4}); S(t+1.6,'metal',{g:.8}); S(t+1.85,'lata',{g:.4}) }
  { const t=en(3,'en la pantalla también',-.08); P(t,()=>PF(2,.22+(tt-t)/4),[150,90,1500],[210,240,1200]); S(t,'zumbido',{dur:2,g:.7}); S(t+1.6,'metal',{g:.35,lejos:1}) }
  { const t=en(3,'Es como ir cantando',-.05); P(t,hoja(D=>c03_cancion(D,t)),[60,30,1800],[160,90,1600]); S(t+.05,'lapiz'); [.5,.95,1.4,1.62,1.85,2.3,2.75].forEach((x,i)=>S(t+x,i%3===2?'metal':'golpecito',{g:.6})) }
  { const t=en(3,'Cuando termina',-.05); P(t,()=>PU({barric:8,hora5:[4,24],velas:[[960,700,1,1.9]],gente:D=>c03_seis(D,{vista:'E',venda:1})}),[330,170,1260],[60,30,1800]); S(t+.3,'respira',{dur:1,g:.6}); S(t+1.6,'gota',{g:.3,lejos:1}) }
  { const t=en(3,'y las puertas aguantan',-.05); P(t,()=>PU({barric:8,hora5:[4,24],comba:.5*c03_pecho(t,2.4),velas:[[960,660,1,1.15]]}),[560,330,800],[590,350,740]); S(t+.3,'crujido',{dur:.8,g:.7}); S(t+1.3,'respira',{dur:.8,g:.5}) }
  { const t=en(3,'Teo escribe una frase',-.05); P(t,()=>c03_escribe(A,t,en(3,'la mira un rato')),[380,310,1180],[470,215,980]); [.2,.55,.9,1.25].forEach(x=>S(t+x,'lapiz')) }
  { const t=en(3,'y se la lee',-.05); P(t,()=>c03_oyen(A,t),[230,140,1460],[330,200,1260]); S(t+.3,'papel',{g:.6}) }
  { const t=en(3,'Lo que sale en la',-.15); P(t,()=>cuadernoC5({que:'norma',k:.42+.58*c01((tt-t)/1.55),hora:'verde'}),[330,270,1330],[360,285,1270]); for(let i=0;i<4;i++)S(t+.1+i*.32,'lapiz'); S(t+1.5,'raya',{dur:.3,g:.6}); S(t+1.65,'boom',{g:.4}) }

  // ── p4 · el público más puntual
  { const t=ini(4,-.02); P(t,()=>cabina5({...A,cam:'telefono',desc:1,venda:1,verdeEn:[1000,420,1.1],dani:{habla:1,mx:-.5,lid:.15,ceja:-3}}),[560,180,1200],[640,220,1060]); S(t+.05,'cerrojo',{g:.4}); S(t+.5,'radio',{dur:.8,g:.3}); R(t+.2,en(4,'dentro de una caja')-.1,'LA CABINA',6) }
  { const t=en(4,'y como lleva doce',-.05); P(t,()=>taquilla5({cam:'ancho',gasta:.08,alma:{mx:-.1,my:-.2,lid:.3}}),[330,160,1200],[440,230,960]); S(t+.4,'respira',{dur:1,g:.5}) }
  { const t=en(4,'dentro de una caja',-.05); P(t,()=>corteA({E:{...A,barric:8},hora:'verde',negra:1,fuera:12,alma:{tel:1,desp:0}}),[560,-440,560],[380,-640,1300]); S(t+.4,'retumbo',{dur:.8,g:.4}) }
  { const t=en(4,'Pues a ver si esta',-.05), z=en(4,'una hamburguesa',-.2); P(t,()=>taquilla5({cam:'ancho',gasta:.08,alma:{habla:1,mx:.5*sv(z,z+.3),my:-.7*sv(z,z+.3),lid:.1,gira:3},post:D=>c03_globo(D,c01((tt-z)/.35))}),[500,310,900],[540,290,860]); S(z,'pop'); S(z+.8,'brillo',{g:.3}) }
  { const t=en(4,'Pasan el resto',-.05); P(t,()=>{ const u=c01((tt-t)/2.4), h=4.6+6.4*u; PU({barric:8+4*u,hora5:[Math.floor(h),(h%1)*60],velas:[[960,700,1,1.7]],gente:D=>{ fig(D,'bruno',560,1030,1.75,{...POSE.martillea(c03_g(tt)),recto1:1,obj1:D=>c03_martillo(D,li(-128,-46,c03_g(tt))),lid:.3}); fig(D,'dani',1390,1024,1.75,{mira:-1,...POSE.martillea(c03_g(tt+.4)),recto1:1,obj1:D=>c03_martillo(D,li(-128,-46,c03_g(tt+.4))),venda:1,lid:.3}) }}) },[330,130,1260],[260,90,1400]); for(let i=0;i<6;i++)S(t+.2+i*.39,'golpecito',{g:.9}) }
  { const t=en(4,'A las doce menos',-.05); P(t,()=>reloj5C({h:11,m:55,s0:0,hora:'verde'}),[480,150,960],[540,190,840]); S(t+.2,'tic'); S(t+1.1,'tic') }
  { const t=en(4,'sin que nadie lo',-.05); P(t,()=>sala5({...A,barric:12,cam:'pasillo',velas:[[960,640,1,1.7]],gente:D=>c03_llegan(D,t)}),[330,230,1260],[380,260,1160]); S(t+.1,'pasos',{dur:1.3,g:.5}) }
  { const t=en(4,'los cinco están',-.05); P(t,()=>sala5({...A,barric:12,cam:'pantalla',peli:0,quien:SOLO.map(q=>[q,...SIT[q]]),velas:[[960,700,1,1.3]]}),[60,30,1800],[190,60,1560]); S(t+.4,'crujido',{dur:.3,g:.4}) }
  { const t=en(4,'mirando la pantalla',-.05); P(t,()=>sala5({...A,barric:12,cam:'publico',velas:[[960,560,1,2]],quien:SOLO.map(q=>[q,...SIT[q],q==='hugo'?{my:-.2}:{lid:.14,boca:'seria',mx:0,my:-.25,gira:0}])}),[60,40,1800],[950,250,900]); S(t+.7,'crujido',{dur:.25,g:.4}); S(t+1.9,'tos',{g:.5}); S(t+2.9,'crujido',{dur:.25,g:.3}) }
  { const t=en(4,'Y a ti se te ocurre',-.05); P(t,()=>cabina5({...A,cam:'ventana',anda:0,venda:1,verdeEn:[960,560,1.2],dani:{susto:0,lid:.3,mx:.8,my:.35,ceja:4}}),[480,190,1200],[530,220,1080]); S(t+.4,'respira',{dur:.8,g:.4}) }
  { const t=en(4,'que en este cine',-.05); P(t,()=>sala5({...A,barric:12,cam:'alto',peli:0,quien:SOLO.map(q=>[q,...SIT[q]]),velas:[[960,620,1,1]]}),[430,300,1060],[60,30,1800]); S(t+1.2,'crujido',{dur:.25,g:.3}); S(t+2.4,'tic',{g:.6}); S(t+3.2,'tic',{g:.6}) }
});
// ── lo de este capítulo ──
const c03_n=v=>v.toFixed(1), c03_IG=[215,110,1515];                              // la verdad con el mismo encuadre que la película
const c03_g=T=>{ const p=(T/.78)%1; return p<.62?1-sv2(p/.62):p<.78?((p-.62)/.16)**2:1 };
const c03_golpes=(t,k)=>{ const L=[]; for(let i=1;i<9;i++)L.push(t+(.78*(i-.22)-.3)-k*4); return L }, c03_golpes0=(t,k)=>{ const L=[]; for(let i=1;i<9;i++)L.push(t+.78*(i-.22)-k*6); return L };
const c03_pecho=(t,d)=>{ const u=(tt-t)/d; return u<0||u>1?0:u<.45?sv2(u/.45):u<.6?1:1-sv2((u-.6)/.4) };
const c03_som=(D,x,y,s)=>D.brillo(el(x,y,58*s,9*s),'#170b2b',.45);
const c03_martillo=(D,a)=>D.g(`rotate(${c03_n(a)})`,()=>{ D.v('M-14 -4.5H60V4.5H-14z','#b07a48',4,3,2); D.v('M52 -13H74V15L70 24H56L52 15z','#8d93a0',4.4,3,3); D.l('M54 14h18',2.4) });
const c03_clavos=D=>{ const cy=PERFIL.marta.cuello[1]-103; for(let i=0;i<3;i++){ const a=[-62,58,-14][i]; D.g(`translate(${[-7,7,-2][i]} ${cy}) rotate(${-a})`,()=>{ D.l('M0 0V20',4.6); D.l('M0 0V20',2.2,'#dfe4ea'); D.p(el(0,21,4.2,2),'#f2f5f8',1.8) }) } };
const c03_cajaH=D=>D.g('translate(0 -112)',()=>{ D.v('M-40 -22H40V22H-40z','#c8432f',4.6,6,5); D.l('M-14 -22V-34H14V-22',5); D.k(0,0,5,5,'#d8b45a') });
// un muñeco a tinta: x,y los pies, h la altura
const c03_mono=(D,x,y,h,o={})=>{ const s=h/200; D.g(`translate(${x} ${y}) scale(${s*(o.m??1)} ${s})`,()=>{ D.l('M0 -128V-66L-18 0M0 -66L20 0',7); D.l(el(0,-158,25,28),6); if(o.rizo)D.l('M-26 -164q-14 -18 4 -26q0 -18 18 -14q12 -14 24 0q18 -2 14 16q12 10 0 24',7); if(o.gafas)D.l('M-14 -158a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M2 -158a7 7 0 1 0 14 0a7 7 0 1 0 -14 0',4); else D.l('M-9 -160v5M9 -160v5',5); D.l(o.boca??'M-7 -143h14',4); D.l(o.br??'M0 -118L-28 -78M0 -118L28 -78',6) }) };
const c03_silla=(D,x,y,s,g=0)=>D.g(`translate(${x} ${y}) rotate(${g}) scale(${s})`,()=>{ D.l('M-44 -150Q0 -172 44 -150L48 -60H-48zM-56 -92V-34H56V-92M-48 -60H48M-46 -34V0M46 -34V0',6); D.l('M-14 -136h28v18h-28z',3) });
const c03_portada=D=>{ const T=D.T,R='#b3261e'; D.l('M1090 960V250H1770V960M1430 250V960',8); D.l('M1060 220H1800V250H1060z',6); D.l('M1420 300Q1360 600 1420 900M1440 300Q1500 600 1440 900',4,R); for(let j=0;j<4;j++)for(let i=0;i<2;i++){ const x=1190+i*330,y=360+j*120; D.l(`M${x} ${y-40}l36 40l-36 40l-36 -40z`,3) } D.l('M1130 560H1730V596H1130z',6);
  c03_silla(D,1210,950,1.5,-5); c03_silla(D,1420,965,1.6,3); c03_silla(D,1640,950,1.5,7); c03_silla(D,1320,760,1.25,-9); c03_silla(D,1540,770,1.25,8);
  D.l('M300 610L440 750M430 590l70 70l-34 34l-70 -70z',8); D.l('M620 640l60 90M600 652l40 -26M740 620l20 110M722 624l38 -8',6); escribe(D,250,900,62,'ocho butacas, cuatro minutos',T,-2,1.5,.6) };
// ── las rendijas: la junta de las hojas, y por ella nada ──
const c03_rendija=(VE,t)=>sala5({...VE,cam:'puertas',barric:0,hora5:[8,1],velas:[[900,600,1,1.1]],gente:D=>{ const a=5+sn(1.4)*1.5; D.f(`M${960-a} 236Q${960-a*1.7} 560 ${960-a} 900H${960+a}Q${960+a*1.7} 560 ${960+a} 236z`,'#010103'); D.v('M760 612H1160V640H760z','#7d858f',5,0,6);
  const x=770,y=1110,s=2.5; D.brillo(el(x,y,120,14),'#170b2b',.4); fig(D,'dani',x,y,s,{cad:[-6,-94],tor:16,cab:4,lid:.35,mx:1,desp:.2,m1:aMano('dani',x,y,s,905,690),mano1:'plana',m2:[-10,-116],mano2:'puno',boca:'seria'}) }});
// ── los seis, delante de la puerta ──
const c03_seis=(D,o)=>{ const G=o.vista==='E'?genE:gen; [['teo',330,1040,1.72],['bruno',520,1058,1.72],['marta',700,1070,1.7],['noa',1230,1070,1.7],['hugo',1420,1056,1.72],['dani',1010,1092,1.8]].forEach(([q,x,y,s],i)=>{ if(q==='dani')x=985; c03_som(D,x,y,s); G(D,q,x,y,s,{gira:sn(.8+i*.1,i)*1.4,venda:o.venda,...(o[q]??{})}) }) };
// ── la tapicería de cerca, que se hincha y se deshincha ──
const c03_tapiza=t=>{ const D=Pintor('color'); D.gros=.6; const k=c03_pecho(t-.1,2.6), cx=960,cy=540; D.f('M-300 -300H2300V1400H-300z','#8f2832'); const p=(i,j)=>{ const x=(i-(j&1)*.5)*170-820,y=j*118-650,r=Math.hypot(x,y*1.2)/1000,b=1+k*.2*Math.max(0,1-r); return [cx+x*b,cy+y*b] }; for(let j=0;j<12;j++)for(let i=0;i<11;i++){ const a=p(i,j),b=p(i+(j&1?0:1),j+1),c=p(i,j+2>12?j+1:j+2),d=p(i-(j&1?1:0),j+1); const q=(a[0]+c[0])/2,w=(a[1]+c[1])/2; D.brillo(`M${c03_n(a[0])} ${c03_n(a[1])}L${c03_n(b[0])} ${c03_n(b[1])}L${c03_n(q)} ${c03_n(w)}z`,'#ff9a86',.16+.14*k); D.brillo(`M${c03_n(c[0])} ${c03_n(c[1])}L${c03_n(d[0])} ${c03_n(d[1])}L${c03_n(q)} ${c03_n(w)}z`,'#170b2b',.28); D.l(`M${c03_n(a[0])} ${c03_n(a[1])}L${c03_n(b[0])} ${c03_n(b[1])}M${c03_n(a[0])} ${c03_n(a[1])}L${c03_n(d[0])} ${c03_n(d[1])}`,8,'#5a1520') }
  for(let j=0;j<13;j++)for(let i=0;i<12;i++){ const [x,y]=p(i,j); D.v(el(x,y,13,13),'#d8b45a',4.6,4,4); D.k(x-4,y-5,3.4,3,'#fff3c8') } luz([[0,'#bff0cc'],[.55,'#4d8a66'],[1,'#0c1a1a']],960-60,500,820+60*k) };
// ── Hugo, debajo de la escalera ──
const c03_escalera=(VE,t)=>corteA({E:VE,hora:'verde',negra:1,amb:1.8,lam:[{x:2190,y:-230,r:760,c:'120,240,160',k:1.5}],gente:D=>{ const k=sv(t+.5,t+1.4), y=8; D.brillo(el(2260,y,90,8),'#170b2b',.5); fig(D,'hugo',2250,y,1.2,{...POSE.agachado(1-.9*k),mira:-1,...(k>.1?{m1:[52,li(-60,-112,k)],m2:[60,li(-56,-108,k)]}:{m1:[70,-40],m2:[76,-36]}),mano1:'puno',mano2:'puno',antes1:D=>D.g(`translate(66 ${c03_n(li(48,0,k))}) scale(.95)`,()=>c03_cajaH(D))}) }});
// ── la primera fila: uno destornilla, otra se la lleva, otra ilumina ──
const c03_tornillos=(VE,t)=>sala5({...VE,cam:'pantalla',quien:[],peli:0,velas:[[960,700,1,1.6]],gente:D=>{ D.f('M-200 900H2120V1300H-200z','#4a2430'); D.l('M-200 900H2120',6); for(let i=0;i<15;i++)D.l(`M${-160+i*160} 1012l40 -40l40 40l-40 40z`,3,'#8a6a3a'); const u=tt-t, w=Math.sin(u*6.8);
  for(const [x,n] of[[690,3],[900,4]])butaca5(D,x,1040,2.15,{v:'frente',num:n,som:1}); butaca5(D,1112,1040,2.15,{v:'frente',num:5,som:1,g:1.2*w*.6});
  // tú, con la llave, en la cuarta
  const x=560,y=1062,s=2.1; c03_som(D,x+20,y,s); fig(D,'bruno',x-20,y,s,{...POSE.rodillas(),tor:20,cab:12,lid:.35,my:.6,m1:[84+w*9,-26+w*7],m2:[70,-60],mano1:'puno',recto1:1,obj1:D=>D.g(`rotate(${c03_n(20+w*16)})`,()=>{ D.v('M-8 -4H46V4H-8z','#9aa4ae',3.6,2,2); D.v('M42 -11Q58 -14 64 -5L52 0L64 6Q56 14 42 11z','#9aa4ae',3.6,2,2) })});
  fig(D,'dani',1330,1062,2.1,{mira:-1,...POSE.rodillas(),tor:20,cab:12,lid:.35,my:.6,m1:[86-w*9,-26-w*7],m2:[72,-58],mano1:'puno',recto1:1,obj1:D=>D.g(`rotate(${c03_n(20-w*16)})`,()=>{ D.v('M-8 -4H46V4H-8z','#9aa4ae',3.6,2,2); D.v('M42 -11Q58 -14 64 -5L52 0L64 6Q56 14 42 11z','#9aa4ae',3.6,2,2) })});
  const X=1560+u*46; c03_som(D,X,1050,2.1); fig(D,'noa',X,1050,2.1,{...POSE.cargaButaca(u*4.6),lid:.3,antes1:D=>butaca5(D,78,-58,.98,{v:'perfil',arr:1,num:1})}); fig(D,'hugo',230+u*10,1030,2,{...POSE.andar(u*3),mira:1,m1:[70,-130],m2:[80,-124],antes1:D=>D.g('translate(76 14) scale(.95)',()=>c03_cajaH(D))}) }});
const c03_ay=(VE,t)=>sala5({...VE,cam:'publico',quien:[],velas:[[960,560,1,1.5]],gente:D=>{ const k=sv(t,t+.14),x=960,y=1300,s=3.5,j=sn(31)*3*(1-sv(t+.5,t+1.4)); c03_som(D,x,y,s); gen(D,'dani',x+j,y,s,{animo:'susto',lid:.62*k,ceja:9,desp:.2,boca:'dientes',sudor:1,gira:-7*k,mx:.3,my:.7,br:[aBr('dani',x,y,s,x+8*s,y-162*s,0,40),aBr('dani',x,y,s,x+34*s,y-160*s,1,40)],mano2:'puno',mano1:'plana'}) }});
// el pañuelo apretado en el puño, y Bruno, que mira a otro lado
const c03_panuelo=D=>{ D.v('M-13 -10Q-34 2 -30 24Q-34 44 -26 58Q-12 50 -4 60Q6 48 18 54Q30 40 25 22Q30 2 13 -10z','#e9b9b4',4,5,4); for(let i=0;i<3;i++)D.l(`M${-27+i*3} ${8+i*16}Q0 ${14+i*16} ${25-i*2} ${8+i*16}M${-14+i*14} -6Q${-18+i*16} 24 ${-14+i*13} 52`,2.4,'#c46a72'); D.v('M-16 -22Q0 -34 16 -22L13 -8H-13z','#e9b9b4',4,4,3) };
const c03_entusiasmo=(VE,t)=>sala5({...VE,cam:'publico',quien:[],velas:[[960,560,1,1.8]],gente:D=>{ const y=1250,s=3.1,z=t+1.2; c03_som(D,620,y,s); gen(D,'dani',620,y,s,{lid:.3,desp:.2,ceja:2,boca:'seria',mx:.5,my:.5,br:[[112,34,30],aBr('dani',620,y,s,620+62*s,y-196*s+sn(2)*4,1,30)],mano2:'puno',recto2:1,obj2:D=>c03_panuelo(D)}); const k=sv(z,z+.3), g=li(2,17,k)+sn(2.2)*3*k; c03_som(D,1260,y,s); gen(D,'bruno',1260,y,s,{lid:li(.02,.75,k),mx:li(-.8,.7,k),my:li(.1,-.4,k),gira:g,boca:k>.5?'tiembla':'o',ceja:9,sudor:k,br:[k>.3?aBr('bruno',1260,y,s,1260-30*s,y-(196+10*k)*s,0,30):[110,34,30],[70,40,20]],mano1:'plana'}) }});
const c03_regana=(A,t)=>sala5({...A,cam:'publico',quien:[],velas:[[960,560,1,1.7]],gente:D=>{ const y=1240,s=3.1,d=Math.max(0,Math.sin((tt-t)*8)); c03_som(D,700,y,s); fig(D,'noa',700,y,s,{lid:.2,ceja:8,habla:tt<fin_(3,1)?1:0,mx:.8,tor:4,cab:3,m1:[62,-206-d*9],mano1:'senala',m2:[-6,-112],mano2:'puno'}); c03_som(D,1220,y,s); gen(D,'dani',1220,y,s,{venda:1,desp:.2,lid:.2,ceja:-7,boca:'seria',mx:-.7,my:.05,gira:3,br:[[112,34,30],aBr('dani',1220,y,s,1220+52*s,y-190*s,1,30)],mano2:'abierta'}) }});
const fin_=(n,p)=>window.VOZ[n].p[p].f;
// ── vuelves con una butaca ──
const c03_vuelve=(A,t)=>sala5({...A,cam:'publico',barric:6,quien:[],velas:[[960,560,1,1.7]],gente:D=>{ const u=tt-t,f=u*7,x=960+Math.sin(f*.5)*10,s=2.7+.24*c01(u/2),y=1190+70*c01(u/2)-Math.abs(Math.sin(f*.5))*9; c03_som(D,x,y+6,s); gen(D,'dani',x,y,s,{venda:1,desp:.2,paso:f,lid:.24,ceja:-4,boca:'aprieta',mx:-.2,my:.1,gira:Math.sin(f*.5)*2,br:[[100,30,20],[80,30,-20]]}); butaca5(D,x,y-52*s,s*.93,{v:'frente',arr:1,num:112,g:Math.sin(f*.5)*1.6});
  manoQ5(D,x-58*s,y-92*s,-20,.62,{q:'dani',agarra:'puno',la:200}); }});
const c03_teo=(A,t)=>sala5({...A,cam:'publico',barric:6,quien:[],velas:[[960,540,1,1.4]],gente:D=>{ const x=960,y=1330,s=2.75,z=t+.5; c03_som(D,x,y,s); gen(D,'teo',x,y,s,{gafasT:1,lid:0,ceja:-8,boca:'o',mx:li(-.7,0,sv(z,z+.25)),my:li(-.4,0,sv(z,z+.25)),gira:2,br:[aBr('teo',x,y,s,x-62*s,y-292*s,0,16),aBr('teo',x,y,s,x+62*s,y-292*s,1,16)],mano1:'plana',mano2:'plana'}); butaca5(D,x,y-272*s,s*.9,{v:'espalda',arr:1,num:45}) }});
// ── lo mismo dos veces: la película y la verdad, a la vez ──
const c03_dos=(a,b,A,B)=>{ const D=Pintor('color'); D.gros=.6; D.f('M-300 -300H2300V1500H-300z','#0b070f'); const w=896,h=800,y=210; [[42,a,'anoche',-2,A],[982,b,'hoy',2,B]].forEach(([x,f,s,g,[X,Y,W]])=>{ const V0=V,k=w/W; C.save(); C.beginPath(); C.rect(x,y,w,h); C.clip(); C.translate(x,y); C.scale(k,k); C.translate(-X,-Y); V=[0,0,1920,1080]; window.SIN_FONDO=(window.SIN_FONDO??0)+1; try{f()}finally{ window.SIN_FONDO--; V=V0; C.restore() }
  D.l(`M${x} ${y}H${x+w}V${y+h}H${x}z`,16,'#efe4c9'); D.l(`M${x-8} ${y-8}H${x+w+8}V${y+h+8}H${x-8}z`,4); D.g(`translate(${x+w/2} ${y-86}) rotate(${g})`,()=>{ const q=s.length*23+50; D.v(`M${-q} -52H${q}V50H${-q}z`,'#efe4c9',5,5,5); D.t(0,28,92,s,'#1f1b1d',0,'text-anchor="middle"') }) }) };
// ── lo que habrías podido hacer ──
const c03_otras=(D,t,b,c)=>{ const T=D.T,R='#b3261e'; escribe(D,180,180,84,'otras cosas que puedo hacer:',T,-2,t-.2,.4);
  dibuja(D,t,.5,9,()=>{ c03_mono(D,430,860,470,{rizo:1,br:'M0 -118L-32 -84M0 -118L36 -112L10 -148'}); D.l('M452 480l22 -14M458 500l26 0M452 518l22 12',4) }); escribe(D,300,960,58,'rascarme la nariz',T,-2,t+.25,.3);
  if(tt>b)dibuja(D,b,.5,10,()=>{ c03_mono(D,930,790,420,{rizo:1,br:'M0 -118L-44 -104M0 -118L44 -104'}); c03_silla(D,1000,900,1.05,24); D.l('M900 900l-30 16M1096 886l34 10M1070 846l26 -20',5) }); if(tt>b)escribe(D,830,990,58,'soltarla',T,-2,b+.2,.25);
  if(tt>c)dibuja(D,c,.45,9,()=>{ c03_mono(D,1540,860,470,{rizo:1,br:'M0 -118L-30 -90M0 -118L30 -90'}); D.l('M1440 880H1290M1290 880l34 -24M1290 880l34 24',8,R) }); if(tt>c)escribe(D,1370,960,58,'un paso atrás',T,-2,c+.15,.25);
  trazo(D,'M170 740Q900 560 1760 700M200 640Q960 800 1740 560',12,R,c+.4,.4) };
// tus brazos lo hacen solos
const c03_solas=(A,t)=>sala5({...A,cam:'publico',barric:7,quien:[],velas:[[960,560,1,1.6]],gente:D=>{ const u=tt-t,x=960,y=1270,s=3.2,k=sv(t+.2,t+1.1),h=li(150,212,k); c03_som(D,x,y,s); gen(D,'dani',x,y,s,{venda:1,desp:.2,lid:.02,ceja:-9,boca:'seria',sudor:1,mx:.55*Math.sin(u*4),my:.75,gira:sn(1.3)*2,br:[null,null]}); butaca5(D,x,y+(150-h-60)*s+190,s*.86,{v:'espalda',arr:1,num:38,g:li(-3,0,k)});
  }});
// ── la canción que no sabías que te sabías: clavos y martillos en un pentagrama ──
const c03_cancion=(D,t)=>{ const T=D.T,R='#b3261e'; dibuja(D,t+.02,.35,7,()=>{ for(let i=0;i<5;i++)D.l(`M170 ${430+i*62}H1770`,4); D.l('M1750 430V678M1770 430V678',8); D.l('M250 740Q190 700 250 660Q340 620 330 560Q300 500 250 550Q190 620 270 650Q350 660 340 590Q300 420 290 360Q300 310 330 350Q330 430 230 520',7) });
  const N=[[480,616,0],[650,554,0],[820,492,1],[905,554,0],[1080,616,0],[1240,430,2],[1430,554,0],[1590,678,1]], z=[.5,.95,1.4,1.62,1.85,2.3,2.75,3.1];
  N.forEach(([x,y,q],i)=>{ const u=t+z[i]; if(tt<u)return; const e=1+.35*(1-sv2(c01((tt-u)/.18))); D.g(`translate(${x} ${y}) scale(${e})`,()=>{ if(q===0){ D.l('M0 40V-120',7); D.f('M-46 -120H40V-168H-34L-58 -140z',T); D.l('M-46 -120H40V-168H-34L-58 -140z',5) } else if(q===1){ D.l('M0 30V-110M-24 -112H24',9); D.l('M-5 30L0 52L5 30',5); D.l('M30 -120q34 14 20 48',5) } else c03_silla(D,0,60,1.05,4) }) });
  escribe(D,210,890,70,'clavo,  clavo,  ¡que se cae!,  clavo,  butaca…',R,-1.5,t+.6,2.3); escribe(D,210,250,76,'cuatro minutos, de memoria',T,-2,t+.1,.5) };
// ── Teo y la frase ──
const c03_escribe=(A,t,z)=>{ const mira=tt>z?1:0; t=mira?z:t; return sala5({...A,cam:'pantalla',peli:0,barric:8,quien:[],velas:[[960,560,1,1.5]],gente:D=>{ const x=900,y=1330,s=3.6,g=mira?0:Math.sin(tt*13)*2.4; fig(D,'teo',x,y,s,{cuaderno:1,gafasT:0,lid:mira?.3-.28*sv(t+.6,t+.9):.45,my:mira?li(.6,.2,sv(t+.7,t+1)):.7,ceja:mira?-6:2,cab:mira?8:12,tor:3,boca:'seria',m1:[66+g,-134+g*.6],m2:[58,-120],mano1:'pinza'}) }}) };
const c03_oyen=(A,t)=>sala5({...A,cam:'publico',barric:8,quien:[],velas:[[960,560,1,1.9]],gente:D=>{ const f=(q,x,y,s,o)=>{ c03_som(D,x,y,s); gen(D,q,x,y,s,{gira:sn(.9,x)*1.5,...o}) }; f('hugo',1540,1130,2.5,{mx:-.8}); f('noa',520,1140,2.5,{lid:.1,mx:.7,boca:'seria'}); f('marta',760,1170,2.55,{lid:.06,mx:.5,boca:'o'}); f('bruno',1300,1170,2.6,{lid:.12,mx:-.6,boca:'seria'}); f('dani',1010,1200,2.7,{venda:1,desp:.2,lid:.08,mx:-.9,boca:'seria',br:[[108,40,20],aBr('dani',1010,1200,2.7,1010+30*2.7,1200-122*2.7,1,30)],mano2:'abierta'}) ; c03_som(D,260,1230,2.9); fig(D,'teo',250,1230,2.9,{cuaderno:1,lid:.3,my:.5,habla:1,cab:8}) }});
// ── lo que Alma pediría ──
const c03_globo=(D,k)=>{ if(k<=0)return; const e=sv2(k),x=1140,y=480; for(const [a,b,r] of[[892,560,10],[930,540,16]])D.v(el(a,b,r*e,r*e),'#f6efdc',4,3,3); D.g(`translate(${x} ${y+sn(1.6)*4}) scale(${.72*e})`,()=>{ D.v('M-190 40Q-250 -10 -200 -60Q-210 -130 -120 -130Q-70 -190 10 -150Q90 -190 140 -130Q230 -130 210 -50Q250 10 180 50Q150 120 60 96Q0 140 -70 100Q-160 120 -190 40z','#f6efdc',7,12,10);
  D.v('M-110 -30Q-104 -112 0 -112Q104 -112 110 -30z','#d99a4e',6,12,8); for(const [a,b] of[[-50,-80],[-10,-92],[32,-82],[62,-60],[-76,-54]])D.f(el(a,b,7,4),'#f6e3b4'); D.v('M-122 -30Q-90 -4 -60 -26Q-28 0 0 -26Q30 0 62 -26Q92 -2 122 -30L118 -14H-118z','#6faa58',5,0,5); D.v('M-112 -14H112V14H-112z','#6b3a28',6,10,8); D.v('M-104 -16H104L70 8L40 -14z','#f0c24a',4.4,3,3); D.v('M-112 14H112Q108 58 70 58H-70Q-108 58 -112 14z','#d99a4e',6,12,8) }) };
// ── las doce menos cinco: cada uno a su butaca ──
const c03_llegan=(D,t)=>{ const u=tt-t; [['teo',-14,8.6,0],['marta',26,7.2,.4],['noa',-22,5.8,.8],['bruno',18,4.4,1.3]].forEach(([q,X,f,d])=>{ const [x,y,s]=SALA5.pasillo(X,f-u*.75); c03_som(D,x,y,s); gen(D,q,x,y-Math.abs(Math.sin((u+d)*6))*5*s,s,{paso:(u+d)*6,lid:.25,boca:'seria',gira:Math.sin((u+d)*6)*1.5}) }) };
