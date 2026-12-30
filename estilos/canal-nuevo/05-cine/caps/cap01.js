// 1 · Día 1: La última sesión · trescientas butacas y cinco cabezas · se va la luz · la acera que no está · la barra · los de fuera miran la puerta
capitulo(1, m=>{ const {P,E,en,tras,ini,fin,S,R}=m;
  const VE={...E,hora:'verde'}, CO=(o={})=>corteA({E,hora:'verde',negra:1,...o});
  // Dani al teléfono de la cabina, a la luz verde · Alma en su caja
  const TEL=(dani={},o={})=>()=>cabina5({...VE,cam:'telefono',desc:1,verdeEn:[1000,420,1.1],dani,...o});
  const TAQ=(alma={},o={})=>()=>taquilla5({cam:'ancho',hora:'negro',persiana:0,alma,...o});
  P(0,portadilla('Día 1','La última sesión',0,D=>c01_portada(D),62),[0,0,1920],[60,34,1800]); S(.1,'papel'); S(.5,'lapiz'); S(1.1,'lluvia',{dur:2,lejos:1,g:.6}); S(1.6,'lapiz');

  // ── p0 · el Astoria
  { const t=en(0,'y llevas dos semanas',-.05); P(t,()=>cabina5({...E,cam:'ventana',dani:{mx:.75,lid:.16,animo:'normal'}}),[560,230,1120],[500,200,1240]); S(t+.1,'zumbido',{dur:1.6,g:.4}) }
  { const t=en(0,'en el cine Astoria',-.05); P(t,()=>acera5({...E,cam:'fuera'}),[330,60,1300],[60,30,1800]); S(t,'lluvia',{dur:3,g:.8}); S(t+.9,'carro',{g:.3}); R(t+.7,t+7.2,'EL ASTORIA',6) }
  { const t=en(0,'una alfombra gastada',-.05); P(t,()=>sala5({...E,cam:'pasillo',gente:D=>c01_barre(D)}),[330,210,1300],[420,320,1080]); S(t+.1,'roce',{dur:.5,g:.5}); S(t+.8,'roce',{dur:.5,g:.5}) }
  { const t=en(0,'y un dueño',-.05); P(t,()=>c01_hall(E,D=>gen(D,'julian',1010,1500,4.1,{...c01_abraza(1010,1500,4.1),sonrie:.8,mx:.15,gira:sn(1.1)*2})),[430,70,1240],[520,130,1060]); S(t+.3,'roce',{dur:.4,g:.4}); S(t+.9,'golpecito',{g:.6}) }
  { const t=en(0,'cobrando siete',-.05); P(t,()=>entradaC5({quien:'alma',cara:'delante',hora:'funcion'}),[380,120,1260],[640,260,980]); S(t+.05,'papel'); S(t+.6,'sello') }
  { const t=en(0,'porque le da pena',-.05); P(t,()=>c01_hall(E,D=>gen(D,'julian',900,1620,4.9,{...c01_abraza(900,1620,4.9),animo:'pena',mx:-.5,my:.35,gira:-5+sn(1.3)*1.5})),[380,150,1020],[430,190,900]); S(t+.4,'respira',{dur:.7,g:.5}) }
  { const t=en(0,'Te contrató porque',-.05); P(t,()=>c01_contrata(E,t),[60,130,1600],[210,190,1400]); S(t+.35,'whoosh',{g:.4}); S(t+1,'metal',{g:.5}) }
  { const t=en(0,'lo que era una bobina',-.05); P(t,()=>c01_bobinaC(t),[330,150,1280],[480,230,960]); S(t+.05,'metal',{g:.4}); S(t+.6,'raya',{dur:.4,g:.4}) }
  { const t=en(0,'Es jueves',-.05); P(t,()=>cabina5({...E,cam:'ancho',reloj:[10,30],dani:{mx:-.6,my:-.5,gira:-4}}),[90,130,1080],[170,150,860]); for(let i=0;i<3;i++)S(t+.2+i*.55,'tic') }
  { const t=en(0,'llueve',-.05); P(t,()=>acera5({...E,cam:'dentro',negra:0}),[180,60,1560],[60,20,1800]); S(t+.05,'lluvia',{dur:2.4}); S(t+1,'carro',{g:.4}) }
  { const t=en(0,'una comedia romántica',-.05); P(t,()=>sala5({...E,cam:'pantalla'}),[360,60,1200],[430,90,1060]); S(t+.4,'campana',{g:.3}); S(t+1.1,'risa',{lejos:1,g:.4}) }
  { const t=en(0,'Desde la ventanita',-.05); P(t,()=>cabina5({...E,cam:'ventana',dani:{mx:.9,my:.35,lid:.2}}),[620,250,760],[700,300,620]); S(t+.2,'zumbido',{dur:1,g:.35}) }
  { const t=en(0,'ves trescientas butacas',-.05); P(t,()=>sala5({...E,cam:'alto'}),[230,90,1460],[60,30,1800]); S(t+.3,'whoosh',{g:.4}); S(t+1.3,'risa',{lejos:1,g:.4}) }
  { const t=en(0,'como si se hubieran',-.05); P(t,()=>sala5({...E,cam:'publico',luzP:.9}),[60,120,1780],[300,210,1420]); S(t+.4,'masca',{g:.5}); S(t+1,'papel',{g:.4}) }
  { const t=en(0,'cinco cabezas',-.3); P(t,hoja(D=>c01_cinco(D,t)),[60,30,1800],[170,90,1600]); for(let i=0;i<5;i++)S(t+.25+i*.22,i%2?'toc':'lapiz',{g:.6}) }

  // ── p1 · se va la luz
  { const t=ini(1,-.12); P(t,()=>reloj5C({h:10,m:50,s0:0,hora:'funcion'}),[500,160,920],[570,200,780]); S(t+.2,'tic'); S(t+.7,'tic'); S(t+1.2,'tic') }
  { const t=en(1,'se apaga la película',-.05), z=en(1,'se apaga la sala',.35); P(t,()=>{ const a=tt<t+.42, b=tt<z; sala5({...E,cam:'alto',hora:b?'funcion':'negro',...(a?{}:{peli:0}),lum:a?undefined:0,...(b?{}:{velas:[]})}) },[60,30,1800],[110,58,1700]); S(t+.42,'interruptor'); S(t+.5,'retumbo',{dur:.6,g:.4}); S(z,'boom',{g:.8}) }
  { const t=en(1,'y suena el teléfono',-.05); P(t,()=>telC5({quien:'dani',suena:1,hora:'verde'}),[330,170,1260],[430,230,1060]); S(t+.05,'ring'); S(t+1.05,'ring') }
  { const t=en(1,'que es un aparato',-.05); P(t,()=>cabina5({...VE,cam:'telefono',suena:1,verdeEn:[1000,420,1.1],dani:{animo:'susto',mx:-.8,my:.2}}),[60,40,1700],[180,90,1420]); S(t+.35,'ring',{g:.7}); S(t+1.3,'ring',{g:.7}) }
  { const t=en(1,'y sirve para una',-.05); P(t,()=>telC5({quien:'dani',suena:tt<t+.95?1:0,mano:c01((tt-t)/1.7),hora:'verde'}),[430,90,1060],[360,40,1200]); S(t+.05,'ring',{g:.7}); S(t+.95,'cerrojo',{g:.5}) }
  { const t=en(1,'Allí está Alma',-.05); P(t,TAQ({mx:-.2,habla:0,lapiz:1}),[90,50,1700],[250,100,1420]); S(t+.3,'crujido',{dur:.3,g:.4}); S(t+1.2,'roce',{dur:.4,g:.3}); R(t+.2,en(1,'y se aburre')-.1,'LA TAQUILLA',6) }
  { const t=en(1,'vende las entradas',-.05); P(t,()=>c01_aburre(E,t),[430,250,960],[470,280,860]); S(t+.3,'sello',{g:.6}); S(t+1.2,'golpecito',{g:.5}); S(t+1.6,'golpecito',{g:.5}); S(t+2,'golpecito',{g:.5}) }
  { const t=en(1,'Dani, te dice',-.05)??0; P(t,TAQ({mx:-.55,my:-.1,lid:.12,habla:1}),[470,300,820],[500,320,740]); S(t+.1,'radio',{dur:.5,g:.3}) }
  { const t=en(1,'Le contestas que será',-.05); P(t,TEL({habla:1,mx:-.3,my:-.2,lid:.25,ceja:-4}),[620,240,1080],[680,280,960]); S(t+.3,'gota',{g:.4}) }
  { const t=en(1,'Tarda un poco',-.05); P(t,TAQ({mx:.85,my:-.35,lid:.02,gira:5}),[420,60,1240],[520,90,1020]); S(t+.5,'latido',{n:2,g:.7}) }
  { const t=en(1,'No, dice',-.05); P(t,TAQ({mx:-.35,my:0,lid:.02,habla:1,animo:'susto'}),[560,340,620],[580,352,570]); }
  { const t=en(1,'En un apagón se ve',-.05); P(t,()=>acera5({...E,hora:'vela',cam:'dentro',negra:1}),[60,20,1800],[150,56,1620]); S(t+.05,'boom',{g:.7}); S(t+1.3,'viento',{dur:1.3,g:.3}) }

  // ── p2 · tres pasos
  { const t=ini(2,-.1); P(t,()=>c01_cruza(E,t),[60,60,1780],[330,120,1500]); S(t+.1,'interruptor',{g:.7}); S(t+.35,'pasos',{dur:1.4}) }
  { const t=en(2,'porque es su cine',-.05); P(t,()=>c01_linternaJ(E,t),[420,90,1120],[480,130,980]); S(t+.6,'roce',{dur:.5,g:.4}); S(t+1.6,'crujido',{dur:.3,g:.3}) }
  { const t=en(2,'Por el teléfono',-.05); P(t,TEL({mx:-.6,my:.15,lid:.04,ceja:-6,gira:-3}),[660,260,940],[720,300,800]); S(t+.3,'radio',{dur:.8,g:.3}) }
  { const t=en(2,'Ha abierto la puerta',-.05); P(t,()=>c01_abre(E,t),[330,120,1260],[430,170,1060]); S(t+.35,'puerta'); S(t+.9,'viento',{dur:1,g:.4}) }
  { const t=en(2,'Ha dicho buenas noches',-.05); P(t,()=>acera5({...E,hora:'vela',cam:'lado',julian:.06,quienJ:{habla:tt<t+1?1:0,paso:0}}),[60,60,1780],[160,130,1600]); S(t+1.2,'gota',{lejos:1,g:.5}) }
  { const t=en(2,'por si había alguien',-.05); P(t,()=>acera5({...E,hora:'vela',cam:'lado',julian:.06}),[640,330,960],[760,360,860]); S(t+.3,'latido',{n:1,g:.6}) }
  { const t=en(2,'Ha dado un paso',-.1), b=en(2,'ha dado otro',.05), c=en(2,'y al tercero',.1); P(t,()=>acera5({...E,hora:'vela',cam:'dentro',negra:1,julian:.08+.3*sv(t+.1,t+.6)+.3*sv(b,b+.5)+.33*sv(c,c+.75)}),[180,130,1560],[330,240,1260]); S(t+.4,'pasos',{dur:.35}); S(b+.3,'pasos',{dur:.35}); S(c+.3,'pasos',{dur:.35,g:.6}) }
  { const t=en(2,'y eso que lleva',-.05); P(t,()=>acera5({...E,hora:'vela',cam:'dentro',negra:1}),[600,380,720],[640,400,640]); S(t+.7,'latido',{n:2,g:.8}) }
  { const t=en(2,'Entonces lo oyes',-.05); P(t,()=>cabina5({...VE,cam:'ancho',desc:1,verdeEn:[620,420,1.25],dani:{x:640,y:1500,tel:1,cable:c01_cable(640,1500,4),animo:'susto',mx:.95*sv(t+.35,t+.55),my:.1,gira:6*sv(t+.35,t+.6),lid:0},...{dx:640}}),[260,300,1240],[330,330,1080]); S(t+.4,'crujido',{dur:.3,g:.4}) }
  { const t=en(2,'Grita una sola vez',-.05); P(t,()=>sala5({...VE,cam:'publico',velas:[[960,560,1,1.7]],quien:[['bruno',4,2,{animo:'susto',lid:0}],['noa',5,-3,{animo:'susto',mx:.6}],['marta',5,-4,{animo:'susto',mx:-.6}],['teo',3,2,{animo:'susto',lid:0}],['hugo',7,-1,{}]].map(q=>[q[0],...c01_sitio[q[0]],q[3]])}),[160,140,1600],[230,180,1460],{temblor:2}); S(t+.05,'boom'); S(t+.12,'raya',{dur:.4,g:.6}) }
  { const t=en(2,'Y después la linterna',-.12); P(t,()=>acera5({...E,hora:'vela',cam:'lado',linterna:.02+.93*c01((tt-t)/3)}),[640,330,1160],[260,300,1180]); S(t+.05,'metal',{g:.4}); S(t+.35,'rueda',{g:.6}); S(t+1.3,'rueda',{g:.45}) }
  { const t=en(2,'muy despacio',-.05); P(t,()=>acera5({...E,hora:'vela',cam:'dentro',linterna:.12+.88*sv2(c01((tt-t)/1.45))}),[460,330,1140],[560,420,960]); S(t+.4,'rueda',{g:.3}) }
  { const t=en(2,'y se para contra',-.05); P(t,()=>linternaC5({rueda:.72+.28*sv2(c01((tt-t)/.8)),velas:[[960,700,1]],hora:'vela'}),[330,200,1260],[440,280,1040]); S(t+.7,'golpecito'); S(t+1.6,'gota',{g:.4,lejos:1}) }

  // ── p3 · lo que viene detrás
  { const t=ini(3,-.1); P(t,()=>c01_orilla(E,t),[360,200,1200],[420,240,1080]); S(t+.4,'viento',{dur:1.2,g:.4}); S(t+1,'latido',{n:2,g:.6}) }
  { const t=en(3,'Se oyen uñas',-.05); P(t,()=>vestibulo5({...E,cam:'ancho',hora:'vela',negra:1,velas:[[700,620,1,1.2]],cristal:.05+.2*c01((tt-t)/1.7),persiana:0}),[430,170,760],[470,200,660]); S(t+.3,'raya',{dur:.5,g:.5}); S(t+1.1,'raya',{dur:.5,g:.5}) }
  { const t=en(3,'luego en todos a la vez',-.05); P(t,()=>vestibulo5({...E,cam:'ancho',hora:'vela',negra:1,velas:[[960,560,1,1.9]],cristal:.25+.75*c01((tt-t)/1.1),persiana:0}),[330,90,1260],[120,40,1680]); S(t+.1,'roce',{dur:1,ritmo:9,g:.9}); S(t+.5,'raya',{dur:.6,g:.8}) }
  { const t=en(3,'y tú bajas la escalera',-.05); P(t,()=>c01_escalera(t),[60,40,1780],[110,70,1660]); for(let i=0;i<5;i++)S(t+.2+i*.42,'palmada',{g:.5}) }
  { const t=en(3,'cruzas la sala',-.05); P(t,()=>c01_corre(VE,t),[230,120,1460],[330,170,1260]); S(t,'pasos',{dur:1.2}) }
  { const t=en(3,'y empujas las puertas',-.05); P(t,()=>c01_empuja(VE,t),[330,150,1260],[400,190,1120]); S(t+.3,'puerta'); S(t+.9,'crujido',{dur:.6}) }
  { const t=en(3,'altas, tapizadas',-.25); P(t,()=>c01_empuja(VE,t-1.4,1),[620,560,680],[600,130,720]); S(t+.3,'crujido',{dur:.7,g:.6}) }
  { const t=en(3,'y pesan como un',-.05); P(t,()=>c01_piano(VE,t),[430,250,1080],[500,290,960],{temblor:1.5}); S(t+.1,'crujido',{dur:.8,g:.8}) }
  { const t=en(3,'Cuando dejas caer',-.05), z=en(3,'dejas caer',.45); P(t,()=>sala5({...VE,cam:'puertas',hora5:[11,2],barra:sv2(c01((tt-z+.25)/.25)),velas:[[960,620,1,1.1]]}),[560,430,800],[600,460,720]); S(z,'cerrojo'); S(z+.05,'boom',{g:.6}) }
  { const t=en(3,'al otro lado se rompe',-.05), z=en(3,'se rompe',.1); P(t,()=>vestibulo5({...E,cam:'ancho',hora:'vela',negra:1,velas:[[960,560,1,1.9]],cristal:1,roto:sv(z,z+.35),persiana:0}),[230,90,1460],[300,130,1320],{temblor:3}); S(z,'cristal',{dur:.9}); S(z+.6,'roce',{dur:.6,ritmo:9,g:.7}) }
  { const t=en(3,'Dentro se han quedado',-.05); P(t,()=>CO({fuera:9,quien:[['teo','f3'],['bruno','f11'],['marta','f8'],['noa','f9'],['hugo','f17'],['dani','puertas',{mira:-1,...POSE.empujaPuerta(0,40)}]]}),[1500,-1560,4600],[-300,-2150,7200]); S(t+.2,'whoosh',{g:.5}); S(t+1.2,'retumbo',{dur:1,g:.4}); R(t+.1,en(3,'Alma no cuenta')-.1,'DENTRO DEL ASTORIA',6) }
  { const t=en(3,'los cinco de las butacas',-.05); P(t,()=>c01_seis(VE,t),[230,120,1460],[320,170,1280]); S(t+.4,'respira',{dur:.8,g:.6}) }
  { const t=en(3,'Alma no cuenta',-.05); P(t,()=>CO({alma:{tel:1,desp:0,mx:.6}}),[500,-560,760],[540,-540,680]); S(t+.4,'golpecito',{g:.5}) }
  { const t=en(3,'y la taquilla está',-.05); P(t,()=>CO({fuera:12,alma:{tel:1,desp:0,mx:.6}}),[470,-580,900],[-60,-860,1900]); S(t+.2,'latido',{n:2}); S(t+1.4,'pasos',{dur:.6,g:.4}) }

  // ── p4 · la ranura
  { const t=ini(4,-.1); P(t,()=>c01_sube(VE,t),[60,60,1700],[120,110,1500]); S(t+.05,'pasos',{dur:.9}); S(t+1.3,'cerrojo',{g:.4}) }
  { const t=en(4,'de que no va a',-.05); P(t,TEL({mx:-.2,my:.5,lid:.3,animo:'pena'}),[640,250,1020],[700,290,880]); S(t+.4,'bip',{g:.4}) }
  { const t=en(4,'Contesta al primer',-.05); P(t,TAQ({},{persiana:1,suena:tt<t+.6?1:0}),[260,150,1200],[330,190,1040]); S(t+.05,'ring',{g:.7}); S(t+.6,'cerrojo',{g:.5}) }
  { const t=en(4,'en voz bajísima',-.05); P(t,TAQ({mx:.5,my:-.1,lid:.05,habla:.5,gira:4,desp:.3},{persiana:1}),[500,310,760],[530,330,680]); S(t+.3,'respira',{dur:.8,g:.6}) }
  { const t=en(4,'que esto es una caja',-.05); P(t,TAQ({habla:.5,mx:-.3,desp:.3},{persiana:1}),[330,130,1300],[60,30,1800]); S(t+.2,'metal',{g:.5}); S(t+.75,'metal',{g:.35}) }
  { const t=en(4,'con una silla dentro',-.05); P(t,TAQ({habla:.5,mx:-.3,my:.4,desp:.3},{persiana:1}),[470,590,760],[500,610,680]); S(t+.2,'crujido',{dur:.4,g:.7}) }
  { const t=en(4,'y que en su día',-.05); P(t,()=>c01_atraco(E,t),[250,150,1500],[360,210,1300]); S(t+.2,'whoosh',{g:.4}); S(t+1,'tic'); S(t+1.6,'golpecito',{g:.5}) }
  { const t=en(4,'Ha echado la persiana',-.05); P(t,TAQ({mx:.9,my:-.3,lid:.02,desp:.3},{persiana:.12+.88*sv(t+.15,t+.6),fuera:3}),[560,110,900],[620,130,780]); S(t+.2,'raya',{dur:.3,g:.6}); S(t+.6,'metal',{g:.7}) }
  { const t=en(4,'y está mirando por',-.05); P(t,()=>ranuraC5({ojo:c01((tt-t)/.8),mx:.7*sn(1.3),my:.1,fijo:tt<t+1.4?1:0}),[330,190,1260],[480,280,960]); S(t+.3,'roce',{dur:.3,g:.4}); S(t+1.3,'latido',{n:1,g:.6}) }
  { const t=en(4,'En la caja hay',-.05); P(t,TAQ({habla:.6,mx:.8,my:.35,desp:.3},{persiana:1}),[960,280,720],[1010,320,600]); S(t+.4,'campana',{g:.4}); S(t+1,'metal',{g:.3}) }
  { const t=en(4,'y no se los va a',-.05); P(t,TAQ({habla:.6,mx:-.2,my:0,lid:.3,ceja:8,desp:.3},{persiana:1}),[530,320,680],[545,330,640]); S(t+.5,'golpecito',{g:.4}) }
  { const t=en(4,'Intentas reírte',-.05); P(t,TEL({sonrie:tt<t+.9?.8:.15,lid:.1,ceja:-8,mx:.2,my:.3}),[700,300,860],[730,320,780]); S(t+.3,'respira',{dur:.5,g:.5}) }
  { const t=en(4,'Le preguntas qué',-.05); P(t,()=>taquilla5({cam:'ojo',alma:{habla:0,lid:.02,desp:.3}}),[330,130,1100],[560,180,1240]); S(t+.3,'latido',{n:2,g:.7}) }
  { const t=en(4,'Nada, dice Alma',-.05); P(t,()=>ranuraC5({ojo:1,mx:-.1,my:.05,lid:.05,fijo:1}),[560,310,800],[600,340,720]); S(t+.5,'gota',{g:.4,lejos:1}) }
  { const t=en(4,'Están de pie',-.05); P(t,()=>vestibulo5({cam:'ranura',n:12}),[330,430,700],[620,430,700],{lin:1}); S(t+.3,'retumbo',{dur:1,g:.4}) }
  { const t=en(4,'Están todos mirando',-.05); P(t,()=>vestibulo5({cam:'ranura',n:12}),[330,130,1260],[60,20,1800]); S(t+.1,'boom',{g:.6}); S(t+1.6,'latido',{n:2,g:.8}) }
});
// ── lo de este capítulo ──
const c01_LAT='#b98f3a';
const c01_cable=(x,y,s)=>[(738-x)/s/.94,(446-y)/s/.94];
const c01_sitio={bruno:[5,2],noa:[4,-3],marta:[4,-4],teo:[3,2],hugo:[7,-2]};
// una bobina de 35 mm: radio 40 en unidades de figura (46 cm de diámetro)
const c01_bob=(D,x,y,s,g=0,cola=1)=>D.g(`translate(${x} ${y}) scale(${s}) rotate(${g})`,()=>{ D.v(el(0,0,40,40),'#8d95a0',4.6,5,4); D.v(el(0,0,34,34),'#2b2430',3,2,2); for(let i=0;i<4;i++)D.l(el(0,0,31-i*4,31-i*4),1,'#5a4a5e'); for(let i=0;i<5;i++){ const a=i*1.2566; D.v(`M${(Math.cos(a-.22)*9).toFixed(1)} ${(Math.sin(a-.22)*9).toFixed(1)}L${(Math.cos(a-.16)*37).toFixed(1)} ${(Math.sin(a-.16)*37).toFixed(1)}L${(Math.cos(a+.16)*37).toFixed(1)} ${(Math.sin(a+.16)*37).toFixed(1)}L${(Math.cos(a+.22)*9).toFixed(1)} ${(Math.sin(a+.22)*9).toFixed(1)}z`,'#b9c0c9',2.6,3,2) } D.v(el(0,0,12,12),'#a9b1bb',3.4,3,2); D.k(0,0,4.4,4.4,'#15101a'); D.brillo('M-30 -18Q-18 -34 4 -35','#ffffff',.6,3); });
const c01_abraza=(x,y,s)=>({ br:[aBr('julian',x,y,s,x+16*s,y-128*s,0,34),aBr('julian',x,y,s,x+30*s,y-168*s,1,30)], mano1:'abierta', mano2:'abierta', antes2:undefined, encima:D=>{} });
// el vestíbulo encendido, de fondo, con alguien delante
const c01_hall=(E,fn)=>vestibulo5({...E,cam:'ancho',gente:fn});
const c01_barre=D=>{};
const c01_contrata=(E,t)=>{}; const c01_bobinaC=t=>{}; const c01_portada=D=>{}; const c01_cinco=(D,t)=>{}; const c01_aburre=(E,t)=>{}; const c01_cruza=(E,t)=>{}; const c01_linternaJ=(E,t)=>{}; const c01_abre=(E,t)=>{}; const c01_orilla=(E,t)=>{}; const c01_escalera=t=>{}; const c01_corre=(VE,t)=>{}; const c01_empuja=(VE,t)=>{}; const c01_piano=(VE,t)=>{}; const c01_seis=(VE,t)=>{}; const c01_sube=(VE,t)=>{}; const c01_atraco=(E,t)=>{};
