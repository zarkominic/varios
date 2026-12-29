// 15 · Día 24: Quince
capitulo(15, m=>{ const {P,E,en,tras,ini,fin,S,R}=m;
  const PA=(o={})=>patioA({cielo:'gris',...o}), LL=(o={})=>patioA({cielo:'lluvia',lluvia:1,...o});
  const U={ropa:'uniforme',sucio:.8}, B={sucio:.5,barro:.4}, HU={hueco:1,mx:0,my:0};
  const TODOS=['capitan','anselmo','dama','cartero','nino','pocero','madre','nina','padre'];
  const hab=(a,b,k=.8)=>tt<a||tt>b?0:k*Math.abs(Math.sin((tt-a)*10))*sv(a,a+.1)*(1-sv(b-.12,b)), tarde=(a,b,k=1)=>k*Math.round(8*sv(a,b))/8;
  // tu cara, con el patio detrás
  const YO=(o={},p={})=>()=>patioA({cam:'cara',lluvia:p.ll??0,gente:D=>{ cap(D,960,1740,5.2,{...U,lid:.1,br:[[104,34],[76,34]],...(typeof o==='function'?o():o)}); if(p.ll)c15_gorraMoja(D,960,1740,5.2) },post:D=>{ if(p.ll)c15_llueve(p.ll) }});
  // un falso, de frente, bajo la lluvia
  const CARA=(q,k,p={})=>()=>LL({cam:'cara',cara:q,...p,k:{...HU,sonrie:0,...k()}});
  // los dobles, de dos en dos, delante del patio
  const PAR=(fn,o={})=>()=>PA({trampa:1,...o,gente:fn});

  P(0,portadilla('Día 24','Quince',0,D=>c15_portada(D),60),[0,0,1920],[60,34,1800]); S(.15,'lapiz');

  // ── p0 · la salida
  { const t=en(0,'Abres porque',-.08); P(t,()=>zapatosR({n:5,mano:1,ab:li(.3,1,sv(t+.1,t+.9)),ropa:'uniforme',sucio:.8}),[60,60,1800],[240,130,1500]); S(t+.1,'crujido',{dur:.6}) }
  { const t=en(0,'lo que viene por detrás',-.05); P(t,()=>c15_abajo(t),[60,40,1800],[330,300,1240]) }
  { const t=en(0,'Salen a la luz',-.05); P(t,()=>PA({trampa:1,lados:1,sin:[...TODOS,'falFermin'],pasa:D=>fig(D,'capitan',960,870+330*(1-sv(t+.1,t+1.7)),1.35,{...POSE.escalera((tt-t)*5),...U,mira:1})}),[0,20,1920],[190,130,1600]); R(t+.2,en(0,'como si eso',.4),'EL PATIO',15,0) }
  { const t=en(0,'tú delante',-.05); P(t,()=>PA({trampa:1,pasa:D=>{ const k=sv(t+.3,t+.9); vecF(D,930,960+90*(1-k),1.25,'pocero',{...B,busto:1,mx:.6,lid:.1,gira:sn(2)*3}); vecF(D,1000,985+90*(1-k),1.2,'cartero',{...B,busto:1,mx:-.4,lid:.1,gira:sn(1.7)*3}) },gente:D=>{ const a=sv2((tt-t-.35)/.5); c15_som(D,960,1012,150,20); cap(D,960,1010,2.05,{...U,lid:.05,mx:sn(1.6)*.5,gira:sn(1.2)*2,br:[[li(104,186,a)+sn(2.3)*2,li(30,56,a)],[li(76,-6,a)-sn(2.3)*2,li(30,56,a)]]}) }}),[420,300,1080],[570,350,780]) }
  { const t=en(0,'y te encuentras',-.05); P(t,()=>PA({trampa:0,gente:D=>c15_fila(D,()=>({...HU,sonrie:.45}),{esp:t,sin:'fermin',X:[250,590,0,1330,1670]})}),[40,40,1840],[250,200,1420]); S(t+.5,'zumbido',{dur:1.6,g:.5}) }
  { const t=en(0,'Hay dos señoras',-.05), k=()=>Math.sin(c01((tt-t-.25)/.9)*3.14); P(t,PAR(D=>{ const g=k(); c15_som(D,760,1000,110); c15_som(D,1180,1000,110); vecF(D,760,1000+8*g,2.35,'dama',{...B,cuna:1,perro:1,mx:.8,lid:.2+.5*g,gira:9*g}); fal(D,'dama',1180,1000,2.35,{...HU,hueco:.9,sonrie:.5,gira:-9*tarde(t+.6,t+.9)}) }),[500,350,940],[560,380,840]) }
  { const t=en(0,'Hay dos carteros',-.05), a=sv2.bind(null); P(t,PAR(D=>{ const k=sv(t+.12,t+.4), h=sv2((tt-t-.35)/.25); c15_som(D,770,1010,100); c15_som(D,1150,1010,100); const X=770,s=2.3; vecF(D,X,1010,s,'cartero',{...B,mx:.8,lid:.25,gira:7*k,br:[li3([103,28],hasta('cartero',X,1010,s,-1,X-62,1010-270*s),k),[77,28]]}); fal(D,'cartero',1150,1010,s,{...HU,sonrie:.5,gira:-7*Math.round(h*6)/6,br:[[103,28],li3([77,28],hasta('cartero',1150,1010,s,1,1150+62,1010-270*s),Math.round(h*6)/6)]}) }),[430,270,1060],[490,300,940]) }
  { const t=en(0,'dos hombres del pozo',-.05); P(t,PAR(D=>{ const s=2.3,Y=1010,b=7*Math.sin((tt-t)*11)*(tt<t+1?1:0),H=[960,760+b]; c15_som(D,760,Y,100); c15_som(D,1165,Y,100); vecF(D,760,Y,s,'pocero',{...B,mx:.8,lid:.2,gira:5+2*sn(3),habla:.5*Math.abs(sn(9)),br:[[103,28],hasta('pocero',760,Y,s,1,...H)]}); fal(D,'pocero',1165,Y,s,{...HU,hueco:.95,sonrie:.5,gira:-4,br:[hasta('pocero',1165,Y,s,-1,...H),[77,28]]}) }),[450,340,1020],[540,390,860]); S(t+.3,'palmada',{g:.4}) }
  { const t=en(0,'dos padres',-.12); P(t,PAR(D=>{ const s=2.3,Y=1010,a=690,b=1245; c15_som(D,a,Y,100); c15_som(D,b,Y,100); const k=sv(t+.1,t+.4); vecF(D,a,Y,s,'padre',{...B,mx:.8,lid:.2,gira:6*k,br:[[103,28],li3([77,28],hasta('padre',a,Y,s,1,918,690),k)]}); fal(D,'padre',b,Y,s,{...HU,hueco:.95,sonrie:.5,gira:-6,br:[hasta('padre',b,Y,s,-1,1018,690),[77,28]]}) }),[400,280,1140],[450,300,1040]) }
  { const t=en(0,'Y debajo del limonero',.2); P(t,()=>PA({cam:'limonero',trampa:1,fermin:{sonrie:.4}}),[0,20,1900],[420,240,1240]) }
  { const t=en(0,'está Fermín',-.05); P(t,()=>PA({cam:'limonero',trampa:1,fermin:{sonrie:.4,mx:.9*tarde(t+.7,t+.95),gira:0}}),[700,330,760],[770,380,600]); S(t+.7,'latido',{n:2}) }
  { const t=en(0,'al hombre bajito',-.05); P(t,()=>PA({trampa:1,pasa:D=>{ const k=sv(t+.1,t+1.7); fig(D,'anselmo',952,874+250*(1-k),1.42,{...POSE.escalera((tt-t)*4),mira:1,manta:1,sucio:.6,lid:.35,cab:-4+sn(2)*2,m1:[50,-112-20*(1-k)],m2:[40,-96]}) },gente:D=>{ c15_som(D,640,980,120,16); esp(D,640,980,1.7,{...U,gira:8,br:[[106,28],[74,28]]}) }}),[520,470,900],[640,520,720]) }
  { const t=en(0,'con el mismo bigote',-.05), z=en(0,'y con la misma nariz',-.05); P(t,()=>PA({cam:'cara',gente:D=>c15_narices(D,sv(z-.15,z+.35))}),[240,100,1440],[420,240,1080]) }
  { const t=en(0,'Buenas tardes, vecino',-.08), z=tras(0,'tardes, vecino',.1); P(t,()=>PA({cam:'limonero',trampa:1,fermin:{habla:hab(t+.1,z-.05,.55),sonrie:tarde(z+.3,z+.6,.95),mx:-.6},gente:D=>verE(D,'anselmo',700,1420,3.7,{manta:1,sucio:.6,gira:8+sn(1.1)*2+(tt>z?sn(7)*1.2:0)})}),[480,290,1060],[560,310,920]) }

  // ── p1 · los dos maridos
  { const t=ini(1,-.05); P(t,()=>calleM({cam:'voto',quien:[],cap:0,gente:D=>c15_vienen(D,t),post:()=>c15_gris(.75)}),[120,180,1560],[300,240,1360]) }
  { const t=en(1,'y se para en seco',-.05); P(t,()=>PA({cam:'cara',gente:D=>vecF(D,960,1560+14*Math.exp(-(tt-t)*6),4.9,'madre',{sucio:.5,cuna:1,bebe:1,lid:0,susto:sv(t+.1,t+.25)>.5?1:0,mx:.6})}),[430,200,1060],[480,240,960]) }
  { const t=en(1,'Tiene delante a dos',-.05); P(t,()=>PA({trampa:1,gente:D=>{ c15_som(D,740,1000,110); c15_som(D,1180,1000,110); vecF(D,740,1000,2.4,'padre',{...B,lid:.15,gira:sn(1.7)*1.5}); fal(D,'padre',1180,1000,2.4,{...HU,hueco:.95,sonrie:.45}) }}),[380,280,1160],[480,320,960]) }
  { const t=en(1,'Los dos le tienden',-.05), F=o=>()=>PA({trampa:1,gente:D=>c15_familia(D,o())}); P(t,F(()=>({m:sv(t+.1,t+.5),f:tarde(t+.35,t+.75)})),[380,330,1080],[440,360,980]) }
  { const t=en(1,'y los dos dicen su',-.05), z=tras(1,'con la misma voz',-.02); P(t,()=>PA({cam:'cara',gente:D=>{ const h=hab(t+.15,z-.2,.9); vecF(D,520,1560,4.4,'padre',{...B,lid:.12,mx:.4,habla:h,gira:sn(2)*1.5}); fal(D,'padre',1400,1560,4.4,{...HU,hueco:.95,mx:-.4,habla:h,sonrie:0}); c15_voces(D,t+.2,z) }}),[60,60,1800],[200,130,1520]) }
  { const t=en(1,'y uno de los dos da',-.05), k=()=>Math.round(24*sv(t+.5,t+1.6))/24; P(t,()=>PA({trampa:1,gente:D=>c15_familia(D,{m:1,f:1,paso:k(),atras:sv(t+1.1,t+1.9)})}),[250,360,1140],[210,390,960]); S(t+.75,'pasos',{dur:.6,g:.8}) }
  { const t=en(1,'Ella mira al uno',-.05), z=en(1,'y mira al otro',-.02); P(t,()=>PA({cam:'cara',gente:D=>{ const k=sv(z,z+.2); vecF(D,960,1560,4.9,'madre',{sucio:.5,cuna:1,bebe:1,lid:0,susto:1,mx:li(-1,1,k)*sv(t+.1,t+.3),gira:li(-5,5,k)}) }}),[510,220,900],[555,250,810]) }
  { const t=en(1,'El perro ladra',-.05), g=[.1,.4,.62,.95,1.2]; P(t,()=>PA({trampa:1,gente:D=>c15_ladra(D,t,g)}),[480,360,1040],[560,390,900]); g.slice(0,2).forEach(x=>S(t+x,'toc',{g:.7})) }
  { const t=en(1,'Y en ese momento',-.05), z=en(1,'en la nuca',.1); P(t,()=>gotaV({donde:'nuca',llueve:0,k:.4*c01((tt-t)/(z-t))**1.6+(tt>z?.6*c01((tt-z)/1.5):0)}),[200,100,1500],[430,280,1060]); S(z,'gota') }
  { const t=en(1,'y oyes cómo empieza',-.05); P(t,()=>PA({cam:'limonero',fermin:0,lluvia:.2+.25*sv(t,t+3)}),[60,40,1300],[330,60,900]); S(t+1.1,'lluvia',{dur:2,g:.4}) }
  { const t=en(1,'y en la visera',-.05), z=en(1,'visera de tu gorra',.15); P(t,()=>gotaV({donde:'visera',llueve:.6,k:.4*c01((tt-t)/(z-t))+(tt>z?.6*c01((tt-z)/1.2):0)}),[420,140,1240],[560,220,960]) }
  { const t=en(1,'Está lloviendo',-.05); P(t,()=>LL({trampa:1,lados:1,lluvia:.35+.65*sv(t,t+1.8),cinco:{sonrie:.4}}),[0,10,1900],[110,70,1700]); S(t,'trueno',{g:.6}) }

  // ── p2 · se les va la cara
  { const t=ini(2,-.05), z=en(2,'el que ya estaba cerca',-.05); P(t,()=>LL({cam:'cara',gente:D=>{ const k=Math.round(20*sv(t+.5,t+1.6))/20, q=[960,1739,5.4]; fal(D,'padre',...q,{...HU,moja:1,sonrie:.4,grieta:.25*sv(z,z+1.2),br:[[103,28],li3([77,28],hasta('padre',...q,1,1068,560),k)]}) },post:()=>c15_llueve(1)}),[380,100,1160],[560,210,800]) }
  { const t=en(2,'Se mira los dedos',-.05); P(t,()=>dedosM({k:c01((tt-t)/2.6),ropa:'padre'}),[230,30,1500],[440,120,1060]) }
  { const t=en(2,'Le baja una raya',-.05), z=en(2,'luego otra',-.05), c=en(2,'y la ceja se le',-.05), f=en(2,'como la nieve',-.05); P(t,()=>LL({cam:'cara',cara:'falPadre',k:{...HU,sonrie:.4,grieta:.3,cae:.08*sv(t,c)+.155*sv(c,f)},gente:D=>{ c15_raya(D,884,296,430,sv2((tt-t-.1)/1.9),10); c15_raya(D,1052,300,330,sv2((tt-z)/1),8) },post:()=>c15_llueve(1)}),[500,130,920],[620,215,740]); S(t+.3,'raya',{dur:1.1,g:.4}) }
  { const t=en(2,'como la nieve',-.05); P(t,hoja(D=>c15_nieve(D,t)),[100,50,1720],[160,90,1600]); S(t+.75,'chof',{g:.6}) }
  { const t=en(2,'A la señora se le',-.05), z=en(2,'y se le sigue',-.05); P(t,CARA('falDama',()=>({abre:li(.5*sv(t+.3,z-.3),1,sv(z,z+1.1)),grieta:.5,sonrie:.3})),[480,150,960],[560,260,800]); S(z+.1,'crujido',{dur:.9,g:.7}) }
  { const t=en(2,'El cartero se sujeta',-.05); P(t,CARA('falCartero',()=>({sujeta:tt>t+.45?2:0,cae:.06+.13*sv(t+.3,t+2.8),grieta:.5,sonrie:.4})),[440,170,1040],[530,240,860]) }
  { const t=en(2,'La lluvia aprieta',-.05); P(t,()=>LL({trampa:0,gente:D=>c15_fila(D,(q,i)=>({...HU,moja:1,sonrie:.3,cae:c01(li(.12,.36,sv(t+.6,t+3.8))+.015*i)})),post:()=>c15_llueve(1)}),[70,120,1780],[150,190,1580]); S(t,'lluvia',{dur:3,g:1}) }
  { const t=en(2,'de una pieza',-.05); P(t,CARA('falPocero',()=>({cae:li(.3,.74,sv(t-.2,t+3)),grieta:.6})),[480,190,960],[500,230,900]); S(t+.3,'roce',{dur:1,g:.6}) }
  { const t=en(2,'donde tendría que estar',-.05); P(t,CARA('falCartero',()=>({cae:li(.5,.9,sv(t,t+4.2)),grieta:.6})),[500,170,940],[610,220,740]); S(t+2.2,'latido',{n:3}) }

  // ── p3 · ninguno notó la diferencia
  { const t=ini(3,-.05); P(t,CARA('falPocero',()=>({cae:1})),[700,240,560],[430,130,1100]); S(t+.05,'boom',{g:.5}) }
  { const t=en(3,'solo una cabeza lisa',-.05); P(t,()=>LL({cam:'cara',cara:'falPadre',k:{...HU,cae:1},gente:D=>c15_resbala(D,t),post:()=>c15_llueve(1)}),[590,220,740],[640,260,640]) }
  { const t=en(3,'Nadie grita',-.12); P(t,()=>LL({trampa:0,gente:D=>c15_nadie(D),post:()=>c15_llueve(.8)}),[160,250,1600],[260,290,1420]) }
  { const t=en(3,'Fermín es el único',.08); P(t,()=>LL({cam:'limonero',trampa:1,lluvia:1,fermin:{cae:li(.2,.72,sv(t,t+2.5)),grieta:.5,sonrie:.3}}),[560,250,1100],[640,320,900]); S(t+.3,'lluvia',{dur:2.4,g:.5}) }
  { const t=en(3,'Se quita lo que',-.05); P(t,()=>LL({cam:'cara',gente:D=>c15_arranca(D,t),post:()=>c15_llueve(1)}),[500,170,920],[560,230,800]); S(t+1,'raya',{dur:.4,g:.6}) }
  { const t=en(3,'y se lo guarda',-.05); P(t,()=>bigoteB({k:c01((tt-t)/4.1)}),[180,60,1560],[330,170,1200]) }
  { const t=en(3,'Tantos años viviendo',-.05), z=en(3,'dice',-.1); P(t,()=>LL({cam:'cara',cara:'fermin',k:{...HU,cae:1,habla:hab(t+.1,z-.1,.7),sombrero:0}}),[430,120,1080],[520,170,900]) }
  { const t=en(3,'y la voz le sale',-.05); P(t,()=>LL({cam:'cara',gente:D=>c15_vecinos(D,t),post:()=>c15_llueve(.8)}),[220,100,1540],[330,190,1300]) }
  { const t=en(3,'y ninguno de ustedes',-.05), z=tras(3,'notó la diferencia',0); P(t,()=>LL({trampa:0,gente:D=>c15_fila(D,(q,i)=>({...HU,moja:1,cae:1,...(q==='fermin'?{habla:hab(t+.1,z,.7),sombrero:0}:{})}),{centro:'fermin'}),post:()=>c15_llueve(1)}),[90,110,1760],[520,290,900]) }
  { const t=en(3,'Buscas algo que',-.05), z=en(3,'y no lo encuentras',-.05); P(t,YO(()=>({lid:.05,mx:li(.1,.7,sv(z-.2,z))-1.2*sv(z+.7,z+1),my:.5*sv(z,z+.4),grita:.32*(Math.max(pul(t+.4,.35),pul(t+1,.35),pul(z+.1,.4))),gira:sn(1.1)*2,susto:tt<z?1:0}),{ll:1}),[430,180,1060],[520,240,880]) }

  // ── p4 · quince
  const L1=(o={},p={})=>()=>LL({trampa:1,lados:1,cinco:{cae:1,sonrie:0,...o.cinco},...p});
  { const t=ini(4,-.05); P(t,YO(()=>({lid:.12,mx:-.9+1.8*c01((tt-t-.6)/2.2),my:-.1,gira:-5+10*c01((tt-t-.6)/2.2),br:[[104,34],[-58+7*Math.sin((tt-t)*12)*(tt>t+.9?1:0),38]]}),{ll:1}),[420,120,1240],[470,160,1130]) }
  { const t=en(4,'y no te salen diez',-.05), z=en(4,'Te salen quince',-.05); P(t,hoja(D=>c15_quince(D,t,z)),[60,30,1800],[140,80,1640]); S(z+.4,'boom',{g:.5}) }
  { const t=en(4,'Los diez que son',-.05); P(t,L1(),[40,230,1100],[230,390,700]); S(t+.1,'lluvia',{dur:3,g:.5}) }
  { const t=en(4,'y los otros cinco',-.05); P(t,L1(),[860,270,1160],[1360,440,660]) }
  const G0=en(4,'Da tres golpes',.55), G=[G0,G0+.85,G0+1.7];
  { const t=en(4,'Da tres golpes',-.05); P(t,()=>taconC({golpes:G}),[230,120,1400],[330,250,1100]); G.forEach(g=>S(g,'golpes3',{n:1})) }
  // los diez golpes: señora 1, cartero 1, pocero 1, padre 1, niños 2, madre 2, Anselmo 1, tú 1
  const PIE=(L,o)=>()=>LL({trampa:0,gente:D=>c15_pies(D,L,o),post:()=>c15_llueve(.9)}), pisa=L=>L.forEach(q=>q[3].forEach(g=>S(g,'golpes3',{n:1,g:q[4]??.8})));
  { const t=en(4,'Entonces la señora',-.05), L=[['dama',960,1,[en(4,'da uno con el pie',.3)]]]; P(t,PIE(L),[460,430,1040],[570,560,800]); pisa(L) }
  { const t=en(4,'Lo da el cartero',-.05), g=en(4,'Lo da el cartero',.35), L=[['cartero',560,1,[g]],['pocero',960,1,[g+.32]],['padre',1360,1,[g+.6]]]; P(t,PIE(L),[270,240,1400],[340,310,1270]); pisa(L) }
  { const t=en(4,'lo dan los niños',-.02), g=en(4,'lo dan los niños',.3), L=[['nino',820,1,[g],.6],['nina',1120,1,[g+.35],.5]]; P(t,PIE(L,{s:4.4}),[550,530,860],[600,590,760]); pisa(L) }
  { const t=en(4,'la madre da dos',-.02), g=en(4,'la madre da dos',.3), L=[['madre',960,1,[g,g+.42]]]; P(t,PIE(L),[520,480,940],[570,540,830]); pisa(L) }
  { const t=en(4,'porque el bebé',-.02); P(t,()=>LL({cam:'cara',gente:D=>c15_bebe(D,t),post:()=>c15_llueve(.7)}),[480,170,960],[560,250,800]) }
  { const t=en(4,'lo da Anselmo',-.05), g=en(4,'das el tuyo',.25), z=en(4,'y cuando te toca',.35), L=[['anselmo',620,1,[en(4,'lo da Anselmo',.32)]],['capitan',1250,1,[g],1.1,z]]; P(t,PIE(L),[340,330,1220],[760,480,960]); pisa(L) }
  { const t=en(4,'Han sido diez',-.02); P(t,hoja(D=>c15_diez(D,t)),[80,40,1760],[130,70,1660]) }
  { const t=en(4,'Fermín asiente',-.05), z=en(4,'se pone el sombrero',-.05); P(t,()=>LL({cam:'limonero',trampa:1,fermin:c15_asiente(t,z)}),[620,290,940],[700,340,780]) }
  { const t=en(4,'y uno detrás de otro',-.05), F=m.FIN-t; P(t,()=>c15_bajan(t,F),[330,80,1500],[60,30,1840]); for(let i=0;i<5;i++); S(t+F*.92,'golpecito',{g:.8}); R(t+F*.55,m.FIN+.6,'EL PATIO',10) }
});

// ── lo propio del capítulo ──
const li3=(a,b,k)=>[li(a[0],b[0],k),li(a[1],b[1],k)];
const c15_som=(D,x,y,a,b=a*.16,k=.4)=>{ for(const q of[1,.72])D.brillo(el(x,y,a*q,b*q),'#170b2b',k*.6) };
const c15_LISTA=['pocero','dama','fermin','cartero','padre'];
// la lluvia que pasa por delante
function c15_llueve(k=1){ if(k<=.01)return; const r=rnd(71); C.save(); C.strokeStyle='#e9f1f0'; C.lineCap='round'; for(let i=0;i<44;i++){ const v=1700+r()*900,L=90+r()*150,x=V[0]-60+r()*(V[2]+120),y=V[1]-200+((r()*2000+tt*v)%(V[3]+400)); C.globalAlpha=(.2+r()*.35)*k; C.lineWidth=2.6+r()*3; C.beginPath(); C.moveTo(x,y); C.lineTo(x-L*.12,y+L); C.stroke() } C.restore() }
// el agua que cae de tu visera
function c15_gorraMoja(D,x,y,s){ const Y=y-36*s-216*s; for(let i=0;i<5;i++){ const u=(tt*1.1+i*.37)%1, X=x+(-30+i*15)*s, q=Math.max(0,u-.45)/.55, r=4+Math.min(1,u*2.2)*7; D.v(`M${X} ${Y+q*q*420-r*1.6}q${r} ${r*1.4} 0 ${r*2.3}q${-r} ${-r*.9} 0 ${-r*2.3}z`,'#d2e6f0',3,1,1) } for(const [a,b,f] of[[-22,-196,0],[25,-200,.5]]){ const u=(tt*.6+f)%1; D.brillo(`M${x+a*s} ${y-36*s+b*s+u*30*s}q4 12 0 26`,'#e9f1f0',.8*Math.sin(u*3.14),6) } }
// una raya negra que baja por la cara
function c15_raya(D,x,y,l,k,w){ if(k<=.01)return; const L=l*k; D.brillo(`M${x} ${y}q${8} ${L*.3} ${-2} ${L*.55}t${3} ${L*.45}`,'#16171c',.92,w); D.k(x+1,y+L,w*.8,w*1.05,'#16171c') }
// portadilla: quince palotes, y sobran cinco
function c15_portada(D){ for(let g=0;g<3;g++){ const y=330+g*180; for(let i=0;i<4;i++)D.l(`M${1130+i*62} ${y}l${-8+i*3} 116`,12,g===2?R_:D.T); D.l(`M1092 ${y+92}L1356 ${y+20}`,12,g===2?R_:D.T) } D.v('M1520 300Q1566 380 1566 430Q1566 484 1520 484Q1474 484 1474 430Q1474 380 1520 300z','#8fb6c4',8,10,8) }
// lo que viene detrás: el agujero, visto desde arriba
function c15_abajo(t){ const D=Pintor('color'); D.gros=.6; C.save(); C.fillStyle='#120c12'; C.fillRect(-300,-300,2520,1700); const r=rnd(5), an=[['#5a4038',930,640],['#46302e',760,520],['#33222a',590,400],['#231720',420,284],['#140d16',250,170]]; for(const [c,a,b] of an){ let d=''; for(let i=0;i<=26;i++){ const q=i/26*6.2832,w=1+.05*Math.sin(i*2.3+a)+.03*(r()-.5); d+=`${i?'L':'M'}${960+Math.cos(q)*a*w*1.12} ${560+Math.sin(q)*b*w*1.1}` } D.v(d+'z',c,8,10,8) } for(let i=0;i<5;i++){ const s=1-i*.17,y=1010-i*92; D.v(`M${960-190*s} ${y}H${960+190*s}V${y+34*s}H${960-190*s}z`,['#8a6a4c','#77593f','#5d4433','#432f29','#2c1f20'][i],6*s+1,6*s,4*s) } const u=tt-t, k=sv2((u-.25)/.4), x=960+Math.sin(u*1.3)*16, y=470-u*8; C.globalCompositeOperation='screen'; const g=C.createRadialGradient(x,y,0,x,y,260); g.addColorStop(0,`rgba(214,170,60,${.3*k})`); g.addColorStop(1,'rgba(214,170,60,0)'); C.fillStyle=g; C.fillRect(x-260,y-260,520,520); C.globalCompositeOperation='source-over'; for(const q of[-1,1]){ const ab=k*(1-pul(t+1.15,.22)); D.f(el(x+q*92,y,30,Math.max(.5,24*ab)),'#f0dc8a'); if(ab>.2)D.k(x+q*92+Math.sin(u*2)*5,y+3,8,11,'#120c12') } if(u>.7)for(let i=0;i<6;i++){ const a=((u*.9+i*.31)%1); D.k(620+i*140+Math.sin(i*7)*40,-40+a*a*900,7+i%3*3,6+i%3*3,'#7a5a48') } C.restore(); luz([[0,'#e6e4f0'],[.4,'#9a90b4'],[1,'#3a3050']],960,1050,1200) }
// los cinco, de frente y muy derechos
function c15_fila(D,fn,o={}){ const L=c15_LISTA.filter(q=>q!==o.sin), s=2.2, X=o.X??[300,630,960,1290,1620], x=q=>X[c15_LISTA.indexOf(q)], y=q=>o.centro&&q==='fermin'?1050:1006, k=q=>({...fn(q,L.indexOf(q)),...(q==='fermin'?{sombrero:0,br:[[104,28],[116,46]],obj2:D=>sombrero(D,-4,30,.72,{a:-3})}:{})}); for(const q of L)c15_som(D,x(q),y(q)+3,120,18); for(const q of L)if(q!=='fermin')fal(D,q,x(q),1006,s,k(q)); if(o.sin!=='fermin')fal(D,'fermin',x('fermin'),y('fermin'),o.centro?s*1.12:s,k('fermin')); if(o.esp){ const a=1-.35*sv(o.esp+1.6,o.esp+3); esp(D,960,1560,4.2,{ropa:'uniforme',sucio:.8,gira:sn(1.1)*2,br:[[li(104,182,a),li(30,54,a)],[li(76,-2,a),li(30,54,a)]]}) } }
// nariz con nariz
function c15_narices(D,k){ const s=6.2, Y=1900, d=li(430,342,k); fig(D,'falFermin',960+d,Y,s,{mira:-1,cad:[0,-98],tor:0,cab:0,hueco:1,sonrie:.4,mx:.2,my:0,sombrero:0,p1:[-14,0,0],p2:[14,0,0],m1:[-10,-110],m2:[20,-110]}); fig(D,'anselmo',960-d,Y-92,s,{mira:1,cad:[0,-98],tor:2,cab:-2+sn(1.6)*1.4,lid:.1,sucio:.6,manta:1,mx:.4,p1:[-14,0,0],p2:[14,0,0],m1:[10,-110],m2:[30,-110]}) }
// la calle, sin sol
function c15_gris(k){ C.save(); C.globalCompositeOperation='saturation'; C.globalAlpha=k*.7; C.fillStyle='#8a9290'; C.fillRect(V[0]-20,V[1]-20,V[2]+40,V[3]+40); C.globalCompositeOperation='multiply'; C.globalAlpha=k; C.fillStyle='#b4bfc2'; C.fillRect(V[0]-20,V[1]-20,V[2]+40,V[3]+40); C.restore() }
const c15_BEBE=D=>D.g('translate(40 -146) rotate(-12)',()=>{ D.v('M-34 6Q-40 -22 -10 -26Q34 -30 46 -4Q44 16 6 18Q-28 18 -34 6z','#8fb0b8',5,6,5); D.v(el(-20,-12,17,16),'#c89070',4.4,4,3); D.l('M-27 -12q4 3 7 0M-16 -12q4 3 7 0',2.2) });
const c15_madre=(D,x,y,s,o={})=>{ c15_som(D,x,y+3,70*s/1.1,9*s); fig(D,'madre',x,y,s,{cad:[0,-98],tor:2,cab:0,p1:[-14,0,0],p2:[18,0,0],sucio:.5,lid:.1,mx:.7,m1:[44,-134],m2:[60,-130],antes1:c15_BEBE,...o}) };
// la madre llega por la calle con los niños
function c15_vienen(D,t){ const u=tt-t, x=420+u*170, f=u*6.6, s=1.9, Y=900, pose=(f,k)=>{ const a=POSE.andar(f); return {cad:a.cad,p1:a.p1,p2:a.p2,tor:4,cab:-2,...k} }; for(const [q,dx,g,z] of[['nino',-210,1.3,1.05],['nina',-370,1.6,1.05]]){ c15_som(D,x+dx,Y+14,60,9); fig(D,q,x+dx,Y+12,s*z,{...POSE.andar(f*g),sucio:.5,mx:.5,lid:.1}) } c15_som(D,x,Y+3,110,15); const a=pose(f,{}); fig(D,'madre',x,Y,s,{...a,sucio:.5,lid:.12,mx:.7,m1:[44,-134],m2:[60,-130],antes1:c15_BEBE}) }
// ella y los niños delante de los dos
function c15_familia(D,o){ const s=1.95,Y=1000, at=o.atras??0, pa=o.paso??0, M=(k)=>[li(16,92,k),li(-98,-142,k)];
  const xf=li(1130,950,pa), pie=Math.sin(pa*Math.PI); for(const [q,x,z] of[['nina',330,1.06],['nino',470,1.06]]){ c15_som(D,x-46*at,Y+8,60,9); fig(D,q,x-46*at,Y+6,s*z,{cad:[0,-98],tor:-9*at,cab:-6-8*at,mira:1,p1:[-14-10*at,0,0],p2:[18,0,0],m1:[li(20,46,at),-110-20*at],m2:[li(24,54,at),-104-18*at],sucio:.5,lid:0,mx:.8,my:-.4,susto:at>.4?1:0}) }
  c15_som(D,1330,Y-60,110,14); fig(D,'padre',1330,Y-62,s*.96,{mira:-1,cad:[0,-98],tor:3+sn(1.6),cab:2+sn(1.2)*2,p1:[-14,0,0],p2:[18,0,0],sucio:.5,barro:.4,lid:.15,mx:.4,m1:M(o.m),m2:[-10,-98]});
  c15_madre(D,640-60*at,Y,s,{tor:2-6*at,mx:.8,lid:0});
  c15_som(D,xf,Y+10,110,15); fig(D,'falPadre',xf,Y+8,s,{mira:-1,cad:[0,-98],tor:5*pa,cab:0,hueco:1,sonrie:.4,mx:.1,my:.3*pa,p1:[-14-34*pie,-6*pie,18*pie],p2:[18+38*pie,-16*pie,-14*pie],m1:[li(M(o.f)[0],98,pa),li(M(o.f)[1],-112,pa)],m2:[-10,-98]}) }
// la misma voz dos veces: la misma onda
function c15_voces(D,a,z){ if(tt<a||tt>z+.1)return; for(const [x,m] of[[520,1],[1400,-1]])for(let i=0;i<3;i++){ const u=((tt-a)*1.4+i/3)%1,r=60+u*190; D.brillo(`M${x+m*(110+r)} ${640-r*.55}Q${x+m*(150+r*1.35)} 640 ${x+m*(110+r)} ${640+r*.55}`,'#fff3d8',.85*Math.sin(u*3.14),9) } }
// el perro, en brazos, ladrándole a la señora que no es
function c15_ladra(D,t,G){ const s=2.5, Y=1010, g=G.find(x=>tt<t+x+.16&&tt>=t+x), b=g==null?0:Math.sin((tt-t-g)/.16*3.14), x=740+8*b, y=Y-10*b; c15_som(D,740,Y,120); c15_som(D,1230,Y,120); fal(D,'dama',1230,Y,s,{hueco:1,sonrie:.45,mx:0}); vecF(D,x,y,s,'dama',{sucio:.5,barro:.4,cuna:1,perro:1,mx:.7,lid:.05,gira:-6-4*b,susto:1}); if(b>.05){ const X=x+58*s,Z=y-158*s; D.v(`M${X-10} ${Z-4}L${X+22} ${Z-14-10*b}L${X+18} ${Z+16+14*b}z`,'#3a1418',4,2,2); for(const [a,l] of[[-26,60],[-4,74],[18,60]]){ const q=a/57.3; D.brillo(`M${X+40+Math.cos(q)*26} ${Z+Math.sin(q)*26}l${Math.cos(q)*l*b} ${Math.sin(q)*l*b}`,'#fff3d8',.95,11) } } }
// la nieve de un tejado
function c15_nieve(D,t){ const k=sv2((tt-t-.45)/.75); D.v('M560 820V560H1360V820z','#b98a6a',9,10,10); D.p('M640 640h110v110h-110zM1170 640h110v110h-110z','#5a6470',7); D.v('M470 580L960 260L1450 580z','#7a3a34',10,14,10); D.g(`translate(${k*250} ${k*166})`,()=>D.v('M700 416L940 262Q964 246 990 262L1010 276Q1040 316 1000 342L770 494Q690 520 676 470Q670 434 700 416z','#fbf9f2',9,10,8)); D.v('M1010 278L1200 402Q1210 440 1170 446L1020 346z','#fbf9f2',8,6,6); if(k>.3)trazo(D,'M720 330q-60 40 -110 90M770 260q-90 60 -160 130',7,D.T,t+.6,.3) }
// el agua resbala en la cabeza lisa
function c15_resbala(D,t){ for(let i=0;i<9;i++){ const u=((tt-t)*.62+i*.137)%1, x0=-20+((i*47)%40), side=x0<0?-1:1, y=li(-62,2,u*u*.6+u*.4), w=Math.sqrt(Math.max(0,1-((y+30)/38)**2))*31, x=side*Math.min(w*.97,Math.abs(x0)*(1+u*.8)); const s=5.6,X=960+x*s,Y=470+(y+28)*s; D.brillo(`M${X} ${Y-26}q${side*7} 14 0 30`,'#cfe0e6',.9*Math.sin(u*3.14),8); D.k(X,Y+6,5.5,8,'#dfeef2') } }
// los de verdad, callados
function c15_nadie(D){ const Y=1010,L=[['pocero',330,2.0],['cartero',560,2.05],['madre',830,2.15],['padre',1090,2.1],['dama',1370,2.1]]; for(const [q,x,s] of L)c15_som(D,x,Y,96); for(const [q,x,s] of L)vecF(D,x,Y,s,q,{sucio:.5,barro:q==='madre'?0:.3,moja:1,lid:0,susto:1,mx:0,gira:sn(1.3,x)*1.6,...(q==='madre'?{cuna:1,bebe:1}:q==='dama'?{cuna:1,perro:1}:{br:[[103,28],[77,28]]})}); for(const [q,x] of[['nino',700],['nina',980]])vecF(D,x,Y+40,2.5,q,{sucio:.5,moja:1,lid:0,susto:1,my:-.2,gira:sn(1.7,x)*2,br:[hasta(q,x,Y+40,2.5,-1,x-14,Y+40-196*2.5*(q==='nino'?.62:.55)),[77,28]]}) }
// se quita el bigote, que es lo último que le queda
function c15_arranca(D,t){ const x=960,s=5.4,y=470+226*.92*s, a=sv(t+.2,t+.85), b=sv(t+1.05,t+1.75), X=li(1280,1010,a)+b*250, Y=li(980,548,a)+b*260, k=tt>t+1.02; fal(D,'fermin',x,y,s,{hueco:1,moja:1,cae:1,bigote:k?0:1,sombrero:0,mx:0,my:.3,br:[[104,28],hasta('fermin',x,y,s,1,X,Y)]}); if(k)D.g(`translate(${X-6} ${Y-16}) rotate(${b*40}) scale(3.6)`,()=>D.v('M-2 -8Q-18 -18 -36 -6Q-50 0 -58 12Q-40 8 -32 14Q-16 6 0 4Q16 6 32 14Q40 8 58 12Q50 0 36 -6Q18 -18 2 -8z','#efe9da',3.4,4,3)) }
// tu vecino oyéndose a sí mismo
function c15_vecinos(D,t){ ansel(D,1330,1500,5,{manta:1,moja:1,sucio:.6,lid:.05,pelea:.3,mx:-.8,my:-.1,gira:-5+sn(1.1)*2,br:[[104,30],[76,30]]}); fal(D,'fermin',560,1620,5.4,{hueco:1,moja:1,cae:1,sombrero:0,mx:0}) }
// quince monigotes: diez en su sitio y cinco de más
function c15_quince(D,t,z){ const mu=(x,y,c,r)=>{ D.v(el(x,y-84,34,36),r?'#2a2430':'#d9b48c',6,6,6); if(r){ D.k(x-20,y-86,6,6,'#e8c23a'); D.k(x+20,y-86,6,6,'#e8c23a') } D.v(`M${x-46} ${y+64}Q${x-48} ${y-40} ${x} ${y-44}Q${x+48} ${y-40} ${x+46} ${y+64}z`,c,6,6,6) }; const Q=['#2b3a55','#8b9096','#8c5a74','#3c5f7a','#59636f','#a8682c','#3c7a6a','#b3563a','#c9a24a','#8fb0b8'], F=['#b7ae98','#3c5f7a','#8c5a74','#59636f','#a8682c']; for(let i=0;i<10;i++){ const a=t+.1+i*.09; if(tt>a)dibuja(D,a,.14,8,()=>mu(250+(i%5)*150,390+Math.floor(i/5)*230,Q[i])) } for(let i=0;i<5;i++){ const a=t+1.05+i*.12; if(tt>a)dibuja(D,a,.14,10,()=>mu(1110+i*135,505,F[i],1)) } trazo(D,'M1010 260V760',7,D.T,t+.95,.2); escribe(D,470,900,150,'10',D.T,-2,t+1.0,.2); if(tt>z){ escribe(D,1300,900,150,'+ 5',R_,-2,z,.25); trazo(D,'M1050 320Q1380 250 1700 330Q1750 500 1690 640Q1380 690 1050 630Q1010 450 1070 310',10,R_,z+.25,.45) } }
// hombro con hombro
function c15_juntos(D){ const Y=1060,s=2.5; vecF(D,1210,Y-20,s*.96,'cartero',{sucio:.5,barro:.3,moja:1,lid:.1,mx:.7,gira:sn(1.2)*2,br:[[103,28],[77,28]]}); vecF(D,730,Y-20,s*.96,'pocero',{sucio:.5,barro:.3,moja:1,lid:.1,mx:.7,gira:sn(1.4)*2,br:[[103,28],[77,28]]}); ansel(D,860,Y,s*1.02,{manta:1,moja:1,sucio:.6,pelea:.7,lid:.12,mx:.7,gira:3+sn(1.1)*2}); cap(D,1055,Y+30,s,{ropa:'uniforme',sucio:.8,lid:.1,mx:.7,gira:2+sn(.9)*1.5,br:[[104,28],[76,28]]}); c15_gorraMoja(D,1055,Y+30,s) }
// los pies: [quién, x, hacia dónde, [golpes]]
function c15_pies(D,L,o={}){ const s=o.s??4.6, Y=960; for(const [q,x,m,G,,duda] of L){ let up=duda&&tt<G[0]-.3?.42*pul(duda,.75):0,pz=0; for(const g of G){ const d=tt-g; if(d>-.3&&d<0)up=Math.max(up,Math.sin(sv2((d+.3)/.3)*3.14*.999)**.7*(d>-.06?-d/.06:1)); if(d>=0&&d<.14)pz=1-d/.14 } const e=PERFIL[q].esc??1; c15_som(D,x+10,Y+6,110*e*s/4.6,17); for(const g of G)c15_onda(D,x+24*s*e*m,Y,g); fig(D,q,x,Y+pz*3,s,{mira:m,cad:[0,-98+pz*2],tor:0,p1:[-12,0,0],p2:[20,-20*up,-16*up],m1:[4,-104],m2:[14,-100],...(q==='capitan'?{ropa:'uniforme'}:{}),sucio:.7}); for(const g of G)c15_salpica(D,x+30*s*e*m,Y,g) } }
function c15_onda(D,x,y,g){ for(const q of[0,.14]){ const u=(tt-g-q)/.7; if(u<0||u>1)continue; D.brillo(el(x,y+4,40+u*260,(40+u*260)*.2),'#eef6f6',.85*(1-u),9*(1-u)+2) } }
function c15_salpica(D,x,y,g){ const u=(tt-g)/.45; if(u<0||u>1)return; const r=rnd(Math.round(g*100)+3); for(let i=0;i<14;i++){ const v=(r()-.5)*2,h=70+r()*130; D.k(x+v*(60+190*u),y-h*Math.sin(u*3.14)*(1-.4*Math.abs(v)),5+r()*5,6+r()*6,'#dcebef') } }
// el bebé no llega
function c15_bebe(D,t){ const u=tt-t, p=Math.sin(u*9); vecF(D,960,1640,5.2,'madre',{sucio:.5,moja:1,lid:.3,my:.8,gira:-5+sn(1)*1.5,br:[[60,1],null]}); D.g('translate(960 760)',()=>{ D.v('M-190 40Q-220 -90 -80 -120Q120 -150 210 -30Q220 90 60 110Q-150 120 -190 40z','#8fb0b8',8,14,10); D.v(el(-96,-62,82,78),'#c89070',8,12,8); D.k(-122,-66,7,9); D.k(-72,-66,7,9); D.l('M-112 -30q15 10 30 0',5); D.l('M-104 -138q6 -22 22 -12',6,'#6a4030'); for(const [x,a] of[[96,p*22],[158,-p*22]])D.g(`translate(${x} 72) rotate(${a})`,()=>{ D.v('M-26 -20H26L20 84H-20z','#8fb0b8',7,6,5); D.v('M-24 82Q-28 122 4 124Q44 126 44 104Q36 84 22 80z','#e6dcc0',7,6,5) }) }); vecF(D,960,1640,5.2,'madre',{sucio:.5,moja:1,sinBr:1,solo:1,lid:.3,my:.8,gira:-5+sn(1)*1.5}) }
// diez golpes contados
function c15_diez(D,t){ for(let i=0;i<10;i++){ const x=250+i*158, y=480+(i%2)*16; D.k(x,y,26,26,D.T); D.l(el(x,y,50,50),6,D.T) } if(tt>t)escribe(D,820,860,230,'10',R_,-3,t+.12,.2); trazo(D,'M780 900Q960 870 1140 896',11,R_,t+.32,.2) }
// Fermín asiente y se pone el sombrero
function c15_asiente(t,z){ const x=1060,y=1016,s=2.33, n=Math.max(pul(t+.35,.6),.0), k=Math.round(16*sv(z+.05,z+.75))/16, H=hasta('fermin',x,y,s,1,li(1180,1126,k),li(790,430,k)); return {cae:1,sonrie:0,my:.9*n,gira:5*n,sombrero:k>=1?1:0,br:[[104,28],k<=0?[116-38,30]:H],obj2:k>=1?()=>{}:D=>sombrero(D,-4-22*k,li(30,-6,k),.72,{a:li(-3,0,k)})} }
// bajan uno detrás de otro, y quedan los diez
function c15_bajan(t,F){ const Q=[['falPadre'],['falPocero'],['falDama'],['falCartero'],['falFermin']], u=(tt-t)/F, sin=[], en1={}; let dentro=null; const XY={falFermin:[1800,1000],falCartero:[1640,944],falDama:[1494,890],falPocero:[1362,844],falPadre:[1244,806]}, W=[]; Q.forEach(([q],i)=>{ const a=.02+i*.16, w=(u-a)/.1, b=(u-a-.1)/.1; if(w>0){ sin.push(q); if(w<1)W.push([q,w]); else if(b<1)dentro=[q,b] } }); const tr=u<.9?1:1-sv2((u-.9)/.05);
  patioA({cielo:'lluvia',lluvia:1,trampa:tr,lados:1,sin,cinco:{cae:1,sonrie:0},p:{falFermin:{sombrero:1,obj2:null}},pasa:dentro?D=>fig(D,dentro[0],960,880+330*sv2(dentro[1]),1.38,{...POSE.escalera(dentro[1]*7),mira:-1,hueco:1,cae:1,moja:1}):null,gente:D=>{ for(const [q,w] of W){ const [x,y]=XY[q],X=li(x,980,w),Yy=li(y,866,w),s=(Yy-203)/455; c15_som(D,X,Yy+3,60*s,9*s); fig(D,q,X,Yy,s,{...POSE.andar(w*Math.abs(x-980)/62),mira:-1,hueco:1,cae:1,moja:1}) } }}) }
