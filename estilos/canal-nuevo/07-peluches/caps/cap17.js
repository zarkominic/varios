// 17 · Noche 15: Treinta y nueve · el agua tarda un minuto · la idea tan sencilla · los brazos en alto a plena luz · un hilo de aire · saltar, el molinete, la lengua: nada · cuatrocientas velas corriendo detrás · la musiquilla se para: el Cazador corre, sin sombrero · el cuello que se dobla y se vuelve a levantar · el mapache se da la vuelta él solo · dos dedos en la barbilla · la gota
capitulo(17, m=>{ const {P,E,en,tras,ini,fin,S,R,FIN}=m;
  const Q=(t,f,c0,c1,...s)=>{ P(t,f,c0,c1); for(const [d,r,o] of s)S(t+d,r,o) }, L=(t,f,c0,c1,...s)=>{ P(t,f,c0,c1,{lin:1}); for(const [d,r,o] of s)S(t+d,r,o) }, B=(f,n,z,o)=>c17_boca(f,n,z,o), H=(t,f,c1,...s)=>{ P(t,hoja(D=>f(D,t)),[60,34,1800],c1); S(t+.05,'lapiz'); for(const [d,r,o] of s)S(t+d,r,o) };
  const CA=(f,o)=>calle7({...E,cam:'fondo',...o,gente:f}), LA=(f,o)=>calle7({...E,cam:'lado',...o,gente:f}), EN=(f,o)=>calle7({...E,cam:'entrada',cartel:1,puerta:1,...o,gente:f}), F={...E,punt:39};
  P(0,portadilla('Noche 15','Treinta y nueve',0,c17_portada,60),[0,0,1920],[60,34,1800]); S(.1,'papel'); S(.5,'lapiz'); S(1.5,'raya',{dur:.3,g:.5});

  // ── p0 · una cosa muy sencilla
  { const t=ini(0,-.1); Q(t,u=>c17_valvula(E,4+u*9,.35,{c:{chorro:.5},n:{ojos:{animo:'susto',habla:1,mx:.8}}}),[170,90,1500],[260,180,1100],[.1,'agua',{dur:2.2,g:.5}],[.5,'rueda',{g:.6}]); R(t+.2,t+6,'LA VÁLVULA',4,38) }
  { const t=en(0,'tarda un minuto',-.05); Q(t,(u,k)=>catarata7({...E,cam:'corte',k:.02+.4*k}),[1120,-60,900],[560,160,1320],[.2,'agua',{dur:2,g:.7}]) }
  { const t=en(0,'y debajo no',-.05); Q(t,()=>B(()=>c17_hueco(E,()=>{}),38,2.5),[130,74,1660],[260,146,1400],[.3,'viento',{dur:1,g:.5}],[.9,'gota',{g:.5}]) }
  { const t=en(0,'porque están todos',-.05); Q(t,()=>arriba7({...E,puerta:1,gente7:c17_PUERTA()}),[1700,1780,1600],[1150,1120,2700],[.3,'pasos',{dur:1.6,lejos:.6,g:.5}]) }
  { const t=en(0,'Hay que traerlos',-.05); Q(t,u=>bocaC7({punt:38,ojos:{animo:'duda',mx:.9*Math.sin(u*3),my:.3}}),[330,190,1260],[500,285,920],[.6,'latido',{n:1,g:.6}]) }
  { const t=en(0,'y ya no hay',-.05); H(t,c17_quien,[130,74,1660],[.35,'raya',{dur:.2,g:.5}],[.65,'raya',{dur:.2,g:.5}],[.95,'raya',{dur:.2,g:.5}]) }
  { const t=en(0,'porque ni Tim',-.05); Q(t,u=>c17_valvula(E,8+u*9,.6,{c:{chorro:.5},p:{ojos:{animo:'aprieta',mx:.8,my:.5}},n:{ojos:{animo:'aprieta',mx:.9}}}),[60,-20,1300],[380,-50,1060],[.3,'rueda',{g:.6}],[1.1,'crujido',{dur:.6,g:.6}]) }
  { const t=en(0,'Y de repente',-.05); Q(t,u=>c17_forro(E,{animo:['duda','susto',sv2(u*2-1)],mx:.5*(1-sv2(u*2-1)),my:-.3}),[470,100,980],[610,180,700],[.75,'tic',{g:.5}],[1.5,'brillo',{g:.5}]) }
  { const t=en(0,'tan sencilla que',-.05); Q(t,u=>bocaC7({punt:38,ojos:{animo:['duda','risa',sv2(u*1.6-.6)],mx:.2,my:.1}}),[500,285,920],[620,355,680],[1,'risa',{g:.25}]) }
  { const t=en(0,'Tienes treinta',-.05); L(t,u=>bocaC7({punt:38,ojos:{animo:'risa',mx:-.3}}),[330,330,760],[800,330,760],[.2,'tic',{g:.5}],[.6,'tic',{g:.5}],[1,'tic',{g:.5}]) }
  { const t=en(0,'y las treinta y nueve',-.05), z=en(0,'y la última',-.05); P(t,hoja(D=>c17_cuenta(D,t,z)),[60,34,1800],[140,80,1640]); S(t+.05,'lapiz'); S(t+.6,'lapiz',{g:.6}); S(t+1.2,'lapiz',{g:.6}); S(z+.15,'raya',{dur:.4,g:.7}) }
  { const t=en(0,'así que cuando',-.05), z=en(0,'mirarte ya',-.05); Q(t,()=>c17_valvula(E,20,.1,{c:{chorro:.5},m:{gira:0,mira:0,ojos:{animo:'risa',mx:0,my:0}},n:{ojos:{animo:'susto',mx:1}},p:{ojos:{animo:'susto',mx:1,my:.6}}}),[300,60,1560],[900,190,980],[.4,'roce',{dur:.4,g:.5}]);
    Q(z,()=>EN(D=>filas7(D,{n:90,sem:11,x0:100,x1:1820,y0:800,y1:1120,s0:1,s1:1.9,farol:1,luces:1,mira:[960,300]})),[330,330,1260],[480,400,960],[.3,'viento',{dur:1.1,g:.4}],[1,'latido',{n:1,g:.6}]) }

  // ── p1 · lo más libre que hay en la feria
  { const t=ini(1,-.16); Q(t,(u,k)=>c17_desata(E,c01(u/1.05)),[330,190,1260],[420,250,1080],[.15,'roce',{dur:.5,g:.7}],[.8,'tic',{g:.6}]) }
  { const t=en(1,'bajas la',-.05); Q(t,u=>c17_escalera(E,u),[860,330,900],[820,440,860],[.2,'golpecito',{g:.5}],[.55,'golpecito',{g:.5}],[.9,'golpecito',{g:.5}]) }
  { const t=en(1,'sales al medio',-.05); Q(t,u=>c17_sale(E,u),[60,34,1800],[330,200,1300],[.3,'blando',{g:.6}],[.85,'blando',{g:.6}]); R(t+.1,t+5.6,'LA CALLE',4,38) }
  { const t=en(1,'a plena luz',-.05); Q(t,u=>CA(D=>{ c17_som(D,960,1040,1.9); traje7(D,'nico',960,1040,1.9,{punt:38,pose:['quieto','brazos',sv2(u*1.3-1)],ojos:{animo:['aprieta','risa',sv2(u-1.1)]}}); }),[540,330,860],[330,120,1260],[.9,'roce',{dur:.4,g:.6}],[1.5,'brillo',{g:.5}]) }
  { const t=en(1,'Cuatrocientas personas',-.05); Q(t,u=>EN(D=>{ const k=sv2(u*2.2-.6); filas7(D,{n:150,sem:11,x0:-60,x1:1980,y0:770,y1:1090,s0:.75,s1:1.7,farol:1,luces:1,mira:[li(-1600,960,k),800],cuenta:u>1.5?1:0}) }),[130,110,1660],[400,300,1120],[.35,'roce',{dur:.5,g:.8}],[.5,'pasos',{dur:.4,g:.5}]) }
  { const t=en(1,'treinta y nueve',-.3); Q(t,u=>bocaC7({punt:39,k:c01((u-.25)/1),ojos:{animo:['risa','aprieta',sv2(u*4-1)]}}),[420,240,1080],[600,340,720],[.4,'puntada',{g:1}],[1.2,'tic',{g:.8}]); R(t+.7,t+7,'LA CALLE',4,39) }
  { const t=en(1,'y la rendija',-.05); Q(t,u=>B(()=>EN(D=>filas7(D,{n:110,sem:11,x0:-60,x1:1980,y0:770,y1:1090,s0:.75,s1:1.7,farol:1,luces:1,mira:[960,700]})),39,3.1,{ultima:sv2(u/2.2),tiembla:.4*(1-c01(u/2))}),[200,110,1520],[420,236,1080],[.3,'crujido',{dur:.9,g:.7}],[2.4,'respira',{dur:.8,g:.8}]) }
  { const t=en(1,'y después se',-.05); Q(t,()=>c17_espaldas(F,{pose:'brazos'}),[60,34,1800],[200,112,1520],[.1,'viento',{dur:1.9,g:.4}]) }
  { const t=en(1,'Das un salto',-.05), z=en(1,'así que das',-.05); Q(t,u=>c17_libre(F,{pose:'salta',k:c01(u/.85)}),[200,80,1520],[260,130,1400],[.1,'whoosh',{g:.5}],[.85,'blando',{g:1}],[1.6,'tic',{g:.3}]);
    Q(z,u=>{ const a=-u*9,k=c01(u/.8); c17_libre(F,u<.8?{pose:'salta',k}:{pose:'brazos',mano:[-78+96*Math.cos(a),-226+96*Math.sin(a)],mano2:[78+96*Math.cos(a+1),-226+96*Math.sin(a+1)],cab:8*Math.sin(u*9)}) },[420,110,1080],[460,140,1000],[.05,'whoosh',{g:.5}],[.8,'blando',{g:.9}],[1.2,'whoosh',{g:.4}],[1.8,'whoosh',{g:.4}]) }
  { const t=en(1,'y les sacas',-.05); Q(t,u=>c17_lengua(F,u),[590,130,760],[690,190,560],[.5,'pop',{g:.5}],[1.2,'risa',{g:.3}]) }
  { const t=en(1,'Llevas quince',-.05); Q(t,u=>c17_rasca(F,u),[490,250,940],[570,300,780],[.8,'roce',{dur:.25,g:.7}],[1.1,'roce',{dur:.25,g:.7}],[1.4,'roce',{dur:.25,g:.7}],[1.7,'roce',{dur:.25,g:.7}],[2.2,'brillo',{g:.4}]); }
  { const t=en(1,'y ahora mismo',-.05); Q(t,u=>c17_espaldas(F,{pose:'baila',f:u*6.5}),[330,160,1260],[130,74,1660],[.2,'organillo',{dur:2.3,lejos:.3,g:.8}],[.5,'blando',{g:.7}],[1,'blando',{g:.7}],[1.5,'blando',{g:.7}]) }
  { const t=en(1,'Echas a correr',-.05), z=en(1,'y las cuatrocientas',-.05), y=en(1,'echan a correr',-.05); L(t,()=>c17_corre(F,960,{}),[60,120,1500],[1300,120,1500],[.05,'tararea',{dur:4,lejos:.5}],[.1,'blando',{g:.9}],[.4,'blando',{g:.9}],[.7,'blando',{g:.9}],[1,'blando',{g:.9}],[1.3,'blando',{g:.9}]);
    L(z,()=>c17_corre(F,960,{gente:1}),[200,20,1700],[1450,20,1700],[.05,'pasos',{dur:1.4,g:1}],[.1,'retumbo',{dur:1.6,g:.35}]);
    Q(y,(u,k)=>arriba7({...E,puerta:1,gente7:c17_RIO(u),nico:[2500,1900-u*60]}),[1500,1420,2000],[1680,1330,1640],[.1,'pasos',{dur:1.3,lejos:.5,g:.8}]) }

  // ── p2 · el que no corre jamás
  { const t=ini(2,-.1), z=en(2,'musiquilla',.25); Q(t,u=>bocaC7({punt:39,ojos:{animo:['risa','susto',sv2((tt-z)*2)],mx:tt>z?-.9*sv2((tt-z)*2):.3}}),[470,265,980],[620,350,680],[.1,'tararea',{dur:Math.max(.6,z-t-.1),lejos:.35}],[.2,'blando',{g:.6}],[.6,'blando',{g:.6}],[1,'blando',{g:.6}],[z-t+.5,'latido',{n:1,g:1}]) }
  { const t=en(2,'y eso no',-.05); Q(t,()=>c17_parado(E),[460,230,1000],[620,330,680],[.5,'viento',{dur:1.3,g:.5}],[1.2,'latido',{n:1,g:.7}]) }
  { const t=en(2,'Vuelves la',-.05); L(t,()=>c17_corre(F,960,{n:{gira:-1,ojos:{animo:'susto',mx:-1}}}),[900,300,960],[1500,300,960],[.1,'blando',{g:.8}],[.4,'blando',{g:.8}],[.7,'blando',{g:.8}]) }
  { const t=en(2,'al Cazador',-.05); Q(t,u=>B(()=>c17_viene(E,700+u*42),39,3.3),[200,112,1520],[460,258,1000],[.2,'pasos',{dur:1.4,lejos:.6,g:.6}],[1.2,'latido',{n:1,g:.9}]) }
  { const t=en(2,'que no corre',-.05); L(t,()=>c17_botas(E),[300,640,760],[1400,640,760],[.1,'toc',{g:.8}],[.42,'toc',{g:.8}],[.74,'toc',{g:.8}],[1.06,'toc',{g:.8}],[1.38,'toc',{g:.8}]) }
  { const t=en(2,'está corriendo',-.05); Q(t,u=>c17_viene(E,760+120*Math.min(u,2.8)),[330,110,1260],[420,240,1080],[.05,'boom',{g:.7}],[.3,'toc',{g:.9}],[.62,'toc',{g:.9}],[.94,'toc',{g:.9}],[1.26,'toc',{g:1}],[1.6,'toc',{g:1}],[1.9,'toc',{g:1}]) }
  { const t=en(2,'Se le ha',-.05); Q(t,u=>c17_vuela(E,u),[900,160,1400],[760,350,1240],[.1,'whoosh',{g:.7}],[1.5,'blando',{g:.5}]) }
  { const t=en(2,'y debajo no',-.05), z=en(2,'ancha, sin',-.05); Q(t,u=>c17_viene(E,940+u*20),[560,310,800],[660,380,600],[.3,'crujido',{dur:.5,g:.8}],[1.1,'latido',{n:1,g:1}]);
    Q(z,u=>c17_cara(E),[330,190,1260],[520,300,880],[.2,'crujido',{dur:.7,g:.9}],[1.2,'respira',{dur:.5,g:.7}]) }
  { const t=en(2,'y la aguja por',-.05); L(t,()=>c17_corre(F,1120,{caz:1}),[1000,120,1500],[2100,120,1500],[.1,'metal',{g:.5}],[.3,'pasos',{dur:1.8,g:.8}],[1.5,'metal',{g:.5}]) }
  { const t=en(2,'A tu izquierda',-.05); L(t,()=>B(()=>calle7({...E,cam:'lado'}),39,4.2),[1700,60,1560],[2450,60,1560],[.1,'organillo',{dur:2,lejos:.1,g:.9}],[.3,'blando',{g:.6}],[.7,'blando',{g:.6}],[1.1,'blando',{g:.6}]) }
  { const t=en(2,'y un cuello',-.05), z=en(2,'tiembla',-.05), y=en(2,'y se vuelve',-.05); const k=()=>tt<z?.25+.6*sv(t+.2,z):tt<y?li(.85,.5,sv(z+.9,z+1.7)):li(.5,1,sv(y+.1,y+1.5)), d=()=>tt<z?0:tt<y?.9*sv(z+.8,z+1.6):.9*(1-sv(y+.1,y+1.1));
    Q(t,()=>c17_iris(E,k(),d()),[120,40,1700],[480,20,1300],[.4,'roce',{dur:1.2,g:.6}],[2,'crujido',{dur:.5,g:.5}]);
    Q(z,()=>c17_iris(E,k(),d(),.8),[520,200,1120],[600,330,960],[.1,'crujido',{dur:.5,g:.8}],[1,'crujido',{dur:.5,g:1}],[1.5,'blando',{g:.6}]);
    Q(y,()=>c17_iris(E,k(),d()),[640,300,1000],[700,20,860],[.1,'roce',{dur:.9,g:.7}],[.9,'brillo',{g:.5}]) }

  // ── p3 · debajo del canal
  { const t=ini(3,-.1); Q(t,u=>c17_llega(F,u),[2960,130,1660],[3340,120,1460],[.1,'blando',{g:.9}],[.4,'blando',{g:.9}],[.75,'blando',{g:.9}],[1.1,'roce',{dur:.4,g:.8}]) }
  { const t=en(3,'porque la calle',-.05); Q(t,(u,k)=>c17_corro(F,{w:1500-380*sv2(k),n:{vuelta:0,cab:5*sn(3),gira:.8*Math.sin(u*3),ojos:{animo:'panico',mx:Math.sin(u*3)}}}),[60,34,1800],[260,146,1400],[.2,'pasos',{dur:1.6,g:1}],[1.6,'respira',{dur:.5,g:.5}]) }
  { const t=en(3,'El mapache se',-.05); Q(t,u=>c17_corro(F,{w:1120,n:{vuelta:180*(1-sv2((u-.9)/2.1)),ojos:{animo:'panico'}}}),[400,230,1120],[520,320,880],[.9,'roce',{dur:1.6,g:.7}],[2,'crujido',{dur:.5,g:.5}]) }
  { const t=en(3,'y se queda de',-.05); Q(t,u=>c17_corro(F,{w:1120,n:{gy:-.7*sv2(u),ojos:{animo:'panico',my:.6}}}),[580,410,640],[640,480,520],[.5,'crujido',{dur:.5,g:.6}],[1.5,'latido',{n:1,g:.9}]) }
  { const t=en(3,'y tú tiras',-.05); Q(t,u=>c17_forro2(F,{animo:'aprieta',aprieta:.9,mx:.5*Math.sin(u*7),cab:6*Math.sin(u*8),grita:.3}),[470,70,980],[560,110,800],[.2,'crujido',{dur:.5,g:.8}],[.9,'crujido',{dur:.5,g:.8}],[1.7,'crujido',{dur:.5,g:.9}],[2.4,'latido',{n:1,g:.9}]) }
  { const t=en(3,'El Cazador llega',-.05); Q(t,u=>c17_corro(F,{w:1180,n:{gy:-.4},caz:{pose:['anda','cose',sv2(u*1.1-1)],f:Math.min(u,1.1)*5,x:1560-250*c01(u/1.1)}}),[420,160,1240],[480,240,1040],[.1,'toc',{g:.8}],[.5,'toc',{g:.8}],[.9,'toc',{g:.8}],[1.3,'crujido',{dur:.5,g:.8}]) }
  { const t=en(3,'y te sujeta',-.05); Q(t,u=>c17_barbilla(F,sv2(u*1.4)),[330,190,1260],[420,300,1080],[.6,'roce',{dur:.3,g:.8}],[1.5,'latido',{n:1,g:1}]) }
  { const t=en(3,'en un silencio',-.05); Q(t,()=>c17_hueco(E,D=>{ const o={ry:330,n:44,s:.9,farol:1,luces:1}; corro7(D,960,540,1000,{...o,parte:'atras'}); const r=traje7(D,'nico',880,735,1.05,{punt:39,gy:-.4}); cazador7(D,1120,735,1.05,{pose:'cose',mira:-1,sombrero:0,punta:r.boca,abs:1,cose:0}); corro7(D,960,560,1000,{...o,ry:420,parte:'delante'}) }),[60,34,1800],[200,112,1520],[.3,'gota',{g:.35}]) }
  { const t=en(3,'y notas la',-.05), z=en(3,'helada',-.1); Q(t,(u,k)=>agujaC7({quien:'nico',k:.02+.26*sv2(k*1.2),ojos:{animo:'panico'}}),[130,74,1660],[620,350,680],[1.1,'metal',{g:.35}],[z-t,'latido',{n:1,g:1}]); }
  { const t=en(3,'Y encima de',-.05); Q(t,()=>calle7({...E,cam:'canal',gotea:1}),[330,420,1260],[420,170,1080],[.5,'crujido',{dur:.9,g:.7}],[1.6,'gota',{g:.6}]) }
  { const t=en(3,'algo empieza',-.15); Q(t,(u,k)=>goteaC7({k:.06+.94*k,punt:39,ojos:{animo:['panico','risa',sv2(k*3-1.9)],my:-.8}}),[60,0,1800],[330,120,1260],[.95,'gota',{g:.9}],[1.6,'gota',{g:.5}],[2.3,'brillo',{g:.4}]) }
});
// ── lo de este capítulo ──
const c17_R='#b3261e';
const c17_portada=D=>{ D.gros=.85; D.sec=null; traje7(D,'nico',1410,1010,2.1,{punt:39,pose:'brazos'}); D.l('M1030 1014H1800',9); for(const [x,y,a,b] of[[1090,420,-60,-34],[1060,600,-74,0],[1730,420,60,-34],[1760,600,74,0],[1410,150,0,-70]])D.l(`M${x} ${y}l${a} ${b}`,9,c17_R); escribe(D,330,720,88,'¡eh!',c17_R,-6,1.1,.25); escribe(D,300,850,76,'aquí, aquí',D.T,-3,1.35,.3) };
// quién queda para bailar
const c17_quien=(D,t)=>{ const T=D.T; D.gros=.85; D.t(330,300,110,'¿quién baila?',c17_R,-3); [['Gael',0],['Iris, en el poste',.3],['Tim y Beto, en la rueda',.6],['Nora, en la rueda',.9]].forEach(([s,d],i)=>{ const y=450+i*130,q=t+.15+d; D.t(360,y,88,s,T,-1.5); if(tt>q){ const k=c01((tt-q)/.16); D.l(`M340 ${y-22}L${340+s.length*40*k} ${y-36}`,9,c17_R) } }); D.sec=null; traje7(D,'gael',1460,930,1.6,{punt:40,vacia:1,pose:'quieto',lazo:1}) };
// treinta y nueve ojos, y una aguja
const c17_cuenta=(D,t,z)=>{ const T=D.T; D.gros=.7; for(let i=0;i<39;i++)if(tt>t+.02+i*.045){ const x=270+(i%10)*142,y=290+Math.floor(i/10)*165; D.p(`M${x-52} ${y}Q${x} ${y-46} ${x+52} ${y}Q${x} ${y+44} ${x-52} ${y}z`,'#f6efd9',6); D.k(x+4*sn(2,i),y,16,18,T) } if(tt>z){ const k=c01((tt-z)/.35); D.gros=.9; D.l(el(270+9*142,785,74,68),9,c17_R); D.g(`translate(${1548+120*(1-k)} ${785-90*(1-k)}) rotate(-64) scale(.9)`,()=>{ D.p('M0 0L300 -16Q330 -14 330 0Q330 14 300 16z','#d9dbe2',7); D.p(el(296,0,14,6),T,3); D.l('M296 0Q380 90 470 20T600 60',8,c17_R) }) } if(tt>z+.45)D.t(1360,950,84,'la aguja',c17_R,-4) };
const c17_PUERTA=()=>[...Array(70)].map((_,i)=>[2500+((i*97)%420)-210+8*Math.sin(tt*.9+i),2440+((i*53)%170)+5*Math.cos(tt+i),i]).sort((a,b)=>a[1]-b[1]);
// el río de velas, calle abajo, y delante uno solo
const c17_RIO=u=>[...Array(80)].map((_,i)=>[2500+((i*71)%190)-95+10*Math.sin(tt*6+i),1960+((i*37)%330)-u*60+5*Math.abs(Math.sin(tt*9+i)),i]).sort((a,b)=>a[1]-b[1]);
const c17_desata=(E,k)=>c17_valvula(E,20,0,{hilo:0,m:{punt:38,tiembla:0,mano:[li(1196,1230,k),li(560,640,k)],mano2:[li(1180,1290,k),li(660,790,k)],abs:1,ojos:{animo:'aprieta',mx:-.5,my:.5}},post:D=>{ for(let i=0;i<7;i++){ const q=c01(k*2.2-i*.17),x=1208+(i%2)*14,y=520+i*26; D.l(`M${x-36-q*20} ${y+q*q*420}q${30+q*20} ${24+q*36} 74 ${-6+q*30}`,5,'#bcd8d4') } } });
// por la escalera de la Catarata, de espaldas
const c17_escalera=(E,u)=>catarata7({...E,cam:'corte',k:.42+u*.05,gente:D=>{ const q=u*1.9,i=Math.floor(q),p=sv2((q-i)*1.6),y=680+150*(i+p)/1.1*.9,a=i%2?1-p:p; traje7(D,'nico',1260,Math.min(y,985),.84,{punt:38,pose:'espalda',crem:'costura',mano:[-38,-262+40*a],mano2:[38,-222-40*a],cab:6*Math.sin(q*3)}) }});
const c17_mult=(D,o={})=>filas7(D,{n:130,sem:11,x0:-60,x1:1980,y0:770,y1:900,s0:.75,s1:1.15,farol:1,luces:1,mira:[960,900],...o});
const c17_sale=(E,u)=>calle7({...E,cam:'entrada',cartel:1,puerta:1,gente:D=>{ c17_mult(D,{mira:[-900,900]}); const x=li(1500,960,sv2(u/1.3)); c17_som(D,x,1050,1.8); traje7(D,'nico',x,1050,1.8,{punt:38,pose:['anda','quieto',sv2(u*3-3.6)],mira:u<1.3?-1:0,vuelta:180*sv2(u*3-3.6),f:u*7}) }});
// él de espaldas, y los cuatrocientos de cara
const c17_espaldas=(E,o)=>calle7({...E,cam:'entrada',cartel:1,puerta:1,gente:D=>{ c17_mult(D); c17_som(D,960,1050,1.9); traje7(D,'nico',960,1050,1.9,{punt:39,vuelta:180,...o}) }});
const c17_libre=(E,o)=>calle7({...E,cam:'fondo',gente:D=>{ c17_som(D,960,1040,1.9); traje7(D,'nico',960,1040,1.9,{punt:39,ojos:{animo:'risa'},...o}) }});
// la lengua, por dentro
const c17_lengua=(E,u)=>calle7({...E,cam:'fondo',gente:D=>{ dentro7(D,'nico',960,1010,2.4,{punt:39,tel:0,animo:'risa',grita:0,mx:.3*Math.sin(u*6),cab:0}); const k=sv2(u*3-1)*(1+.12*Math.sin(u*14)); if(k>.05){ D.v(`M938 462Q936 ${c17_n(462+46*k)} 956 ${c17_n(464+50*k)}Q976 ${c17_n(462+46*k)} 974 462z`,'#e0606a',5,4,4); D.l(`M956 466V${c17_n(464+30*k)}`,3,'#a83444') } }});
const c17_rasca=(E,u)=>calle7({...E,cam:'fondo',gente:D=>{ const k=sv2(u*1.8-.3); c17_som(D,960,1040,1.9); traje7(D,'nico',960,1040,1.9,{punt:39,ojos:{animo:['risa','ternura',k],lid:.5*k},cab:7*k+2*Math.sin(u*20)*k,mano2:[li(68,-20,k)+7*Math.sin(u*20)*k,li(-60,-246,k)+4*Math.cos(u*20)*k],delante2:1}) }});
// corriendo de perfil; la cámara lo sigue. gente: las velas detrás · caz: el Cazador detrás
const c17_corre=(E,y,o)=>calle7({...E,cam:'lado',gente:D=>{ const s=1.5,x=V[0]+V[2]*(o.caz?.68:o.gente?.74:.52),xc=x-470*1.0; if(o.gente)filas7(D,{n:60,x0:V[0]-260,x1:V[0]+V[2]*.6,y0:860,y1:1010,s0:1.05,s1:1.6,corre:1,dir:1,farol:1,luces:1}); if(o.caz){ c17_som(D,xc-120,985,1.55); cazador7(D,xc-120,985,1.55,{pose:'corre',mira:1,f:(xc)/(paso7('cazador','corre')*1.55)}) } c17_som(D,x,985,s); traje7(D,'nico',x,985,s,{punt:39,pose:'corre',mira:1,f:x/(paso7('nico','corre')*s),ojos:{animo:o.caz?'panico':'risa',mx:.7},...o.n}) }});
const c17_halo=(x,y,s)=>halo(x-90*s,y-120*s,330*s,'255,158,66',.5);
// parado en medio de la calle: ya no canta
const c17_parado=E=>calle7({...E,luz:'media',cam:'fondo',gente:D=>{ c17_som(D,960,800,.95); cazador7(D,960,800,.95,{pose:'escucha'}) },velas:[[900,720,1,1.3],[300,760,.6,1.2],[1620,760,.6,1.2]]});
const c17_viene=(E,y)=>calle7({...E,cam:'fondo',gente:D=>{ const s=1.59*(y-470)/610; c17_som(D,960,y,s); cazador7(D,960,y,s,{pose:'corre',mira:0,f:tt*9.5}); c17_halo(960,y,s) }});
const c17_botas=E=>calle7({...E,cam:'lado',gente:D=>{ const x=V[0]+V[2]*.5,s=2; c17_som(D,x,985,s,90); cazador7(D,x,985,s,{pose:'corre',mira:1,f:x/(paso7('cazador','corre')*s)}) }});
const c17_som7=(D,x,y,s,a)=>D.g(`translate(${c17_n(x)} ${c17_n(y)}) rotate(${c17_n(a)}) scale(${s})`,()=>{ D.v('M-44 0Q-52 -58 -26 -66Q0 -54 26 -66Q52 -58 44 0z','#2c1f1a',7,8,6); D.v('M-49 -30Q0 -16 49 -30L46 -6Q0 4 -46 -6z','#c8202c',5,3,3); D.v('M-92 -2Q0 -22 92 -2Q96 14 60 16Q0 24 -60 16Q-96 14 -92 -2z','#2c1f1a',7,8,5) });
// el sombrero se queda atrás, dando vueltas
const c17_vuela=(E,u)=>calle7({...E,cam:'lado',gente:D=>{ const x=1500+u*430,k=c01(u/1.5),b=u>1.5?Math.abs(Math.sin((u-1.5)*9))*26*Math.exp(-(u-1.5)*4):0; c17_som(D,x,985,1.6); cazador7(D,x,985,1.6,{pose:'corre',mira:1,f:u*9}); c17_som(D,1390,1000,1.5*k+.2); c17_som7(D,1560-190*k,520-240*Math.sin(k*Math.PI*.62)+li(0,668,k*k)-b,1.7,-720*k) }});
// la sonrisa, sola
const c17_cara=E=>calle7({...E,cam:'fondo',gente:D=>{ const s=3.4,y=540+325*s,q=14*Math.sin(tt*9.5); cazador7(D,960+q,y+Math.abs(q),s,{pose:'corre',mira:0,f:tt*9.5}) }});
const c17_iris=(E,k,d,tr=.25)=>tiovivo7({...E,cam:'poste',gira:1,gente:D=>{ c17_som(D,990,1010,1.3,90); traje7(D,'iris',990,1010,1.3,{...E,alza:k,mira:1,dobla:d,tiembla:tr,ojos:{animo:'aprieta',my:-.8}}) }});
const c17_llega=(E,u)=>calle7({...E,cam:'lado',gente:D=>{ const k=sv2(u/1.25),x=li(3050,4230,k),p=u>1.1; filas7(D,{n:40,x0:x-1500,x1:x-190,y0:870,y1:1010,s0:1.05,s1:1.6,corre:1,dir:1,farol:1,luces:1}); c17_som(D,x,985,1.5); traje7(D,'nico',x,985,1.5,{punt:39,pose:['corre','quieto',sv2(u*4-4.4)],mira:p?0:1,f:x/(paso7('nico','corre')*1.5),ojos:{animo:'panico',mx:p?-.8:.6,my:0}}) }});
// el último corro: él en medio. caz: las opciones del Cazador, sin sombrero
const c17_corro=(E,o)=>calle7({...E,cam:'fondo',gotea:1,gente:D=>{ const c={ry:150,n:60,s:1.05,farol:1,luces:1}; corro7(D,960,870,o.w,{...c,filas:3,parte:'atras'}); c17_som(D,900,985,1.4,90); const r=traje7(D,'nico',900,985,1.4,{punt:39,pose:'quieto',...o.n}); if(o.caz){ const {x,...q}=o.caz; c17_som(D,x-20,985,1.42); cazador7(D,x,985,1.42,{mira:-1,sombrero:0,farol:0,...q}) } corro7(D,960,960,o.w+260,{...c,parte:'delante',ry:170,abre:90,abierto:42,s:1.15}) }});
const c17_forro2=(E,o)=>calle7({...E,cam:'fondo',gente:D=>{ corro7(D,960,870,1500,{ry:150,n:60,s:1.05,filas:3,farol:1,luces:1,parte:'atras'}); dentro7(D,'nico',960,1010,2.4,{punt:39,tel:0,...o}) }});
// dos dedos en la barbilla
const c17_barbilla=(E,k)=>calle7({...E,cam:'fondo',gente:D=>{ corro7(D,960,760,1500,{ry:110,n:50,s:1.05,filas:2,farol:1,luces:1,parte:'atras'}); traje7(D,'nico',930,1440,3.6,{punt:39,gy:-.25*k,cab:3*k,ojos:{animo:'panico',mx:.5}}); const M='#5d4338',T='#120a08',x=li(470,-64,k),y=li(170,-16,k); D.g(`translate(${c17_n(x)} ${c17_n(y)})`,()=>{ D.v('M2100 1330L1470 1010Q1400 950 1420 870L1520 800L2100 940z','#3c2a22',11,20,24); D.v('M1500 800Q1400 730 1290 712Q1180 690 1096 690Q1062 694 1066 722Q1074 746 1110 748Q1210 760 1290 800Q1330 830 1340 880Q1210 872 1112 838Q1050 812 1020 822Q998 838 1016 860Q1090 930 1230 964Q1370 1000 1470 1010Q1560 920 1500 800z',M,10,10,16); for(const [a,b,c,d] of[[1160,716,-4,32],[1232,722,-6,36],[1130,862,10,-28],[1206,888,10,-30]])D.l(`M${a} ${b}l${c} ${d}`,5,T); D.v('M1068 724Q1040 706 1010 712Q1032 738 1070 738z',T,5,2,2); D.v('M1020 846Q990 824 962 824Q980 856 1016 862z',T,5,2,2) }) },velas:[]});
const c17_D=()=>Pintor('color'), c17_n=v=>v.toFixed(1), c17_som=(D,x,y,s,w=70)=>D.brillo(el(x,y+2,w*s,9*s),'#120a20',.5);
// por la boca con treinta y ocho: el agujero que queda, a tamaño de móvil (z lo acerca)
const c17_boca=(fn,n,z=2.1,o)=>{ fn(); const v=V,[x,y,w,h]=v; V=[x+w/2-w*z/2,y+h/2-h*z/2,w*z,h*z]; try{porBoca(()=>{},n,o)}finally{V=v} };
// la rueda, otra vez, por delante de quien va detrás
const c17_rueda=(D,g)=>D.g(`translate(960 520) rotate(${c17_n(g)})`,()=>{ for(let i=0;i<8;i++)D.g(`rotate(${i*45})`,()=>{ D.v('M-13 -40L-10 -282Q-18 -296 0 -304Q18 -296 10 -282L13 -40z','#a8503a',7,6,0); D.l('M-3 -70V-180',3,'#d08a68'); D.f('M-10 -240l14 -6l4 20l-16 4z','#6a3a30') }); D.l(el(0,0,210,210),44); D.l(el(0,0,210,210),30,'#a8503a'); D.l('M-196 -40A200 200 0 0 1 -60 -192',6,'#d89a78'); for(let i=0;i<8;i++)D.g(`rotate(${i*45+22})`,()=>D.f('M-16 -222l22 -2l10 22l-28 4z','#7a3f30')); D.v(el(0,0,50,50),'#8a4030',7,9,8); D.v('M24 0L12 21L-12 21L-24 0L-12 -21L12 -21z','#5a5c6c',5,4,4) });
// los cuatro y sus ocho manos. g: grados de la rueda · f 0–1 fuerza
const c17_ocho=(D,E,g,f=0,o={})=>{ const R=(i,r=262)=>{ const [x,y]=RUEDA7(g,i,r); return [x,y] }, t=f*sn(23)*3, an=f>.3?'aprieta':'normal';
  if(o.pulpo!==0)traje7(D,'pulpo',960+t,600,1.7,{...E,ten:undefined,ojos:{animo:an,mx:.5,my:.5},t1:R(7),t2:[690,640],t3:[770,690],t4:R(1),t5:R(0),t6:R(4),abs:1,agarra:1,tiembla:f*.5,...o.p});
  c17_rueda(D,g);
  if(o.pulpo!==0)for(const i of[7,0,1,4])D.g(`translate(${R(i,258).map(c17_n).join(' ')}) rotate(${c17_n(g+45*i)})`,()=>{ for(let j=0;j<3;j++){ D.v(`M-25 ${j*17-20}Q0 ${j*17-32} 25 ${j*17-14}Q28 ${j*17+1} 18 ${j*17+3}Q0 ${j*17-10} -20 ${j*17+1}Q-30 ${j*17-6} -25 ${j*17-20}z`,i===7?'#6a3a78':'#5c2f6a',5,4,4) } });
  const hilo=r=>{ if(o.hilo!==0)for(const [x,y] of[r.mano1,r.mano2])for(let j=0;j<4;j++)D.l(`M${c17_n(x-4+j*9)} ${c17_n(y-26)}q${j%2?9:5} 26 -2 52`,4.5,'#bcd8d4') };
  if(o.nora!==0){ c17_som(D,520,1016,1.8); traje7(D,'nora',520-t,1016,1.8,{...E,mano:R(5,236),mano2:R(6,236),abs:1,delante1:0,delante2:0,agarra:1,inclina:-6*f,ojos:{animo:an,mx:.7},tiembla:f*.5,...o.n}) }
  if(o.nico!==0){ c17_som(D,1440,1040,1.9); hilo(traje7(D,'nico',1440+t,1040,1.9,{...E,mano:R(2,236),mano2:R(3,236),abs:1,delante1:1,delante2:1,agarra:1,inclina:6*f,ojos:{animo:an,mx:-.8},tiembla:f*.6,...o.m})) } o.post?.(D) };
const c17_valvula=(E,g,f,o={})=>catarata7({...E,cam:'valvula',hueco:1,velas7:0,gira:g,...o.c,gente:D=>c17_ocho(D,E,g,f,o)});
// por el hueco de la compuerta: la calle muy abajo, entre las tablas
const c17_hueco=(E,fn,o={})=>{ const D=c17_D(); D.f('M-300 -300H2220V1400H-300z','#5c4650'); for(let i=0;i<13;i++){ const y=-60+i*100,q=(y-540)*1.1+540; D.f(`M-300 ${y}H2220V${y+94}H-300z`,i%2?'#6b5058':'#62495a'); D.l(`M-300 ${y+97}H2220`,6,'#2b1c2c'); for(let j=0;j<6;j++){ const x=(j*397+i*211)%2300-150; D.l(`M${x} ${y}v94`,5,'#2b1c2c'); D.l(`M${x+40} ${y+30}q90 ${i%3*8-8} 190 4`,3,'#4a3542'); D.k(x+14,y+24,4,4,'#2b1c2c') } } D.brillo(el(1210,760,210,52),'#7f8fc0',.35); fn(D);
  luz([[0,'#fff0cf'],[.45,'#c79a86'],[.8,'#5b4470'],[1,'#2c2148']],960,o.ly??560,980);
  const W='#5b4050'; D.v('M-400 -400H2320V1500H-400z M300 70L170 1010H1750L1620 70z',W,10,0,0); D.clip('M-400 -400H2320V1500H-400z M300 70L170 1010H1750L1620 70z',()=>{ for(let i=0;i<12;i++){ D.l(`M-400 ${-60+i*110}H${300-i*13}M${1620+i*13} ${-60+i*110}H2320`,6,'#2b1c2c'); D.l(`M-300 ${-10+i*110}q200 ${i%3*8-8} 420 4M${1760} ${-20+i*110}q160 ${8-i%3*8} 420 0`,3,'#3c2838') } D.l('M120 -400L0 1500M1800 -400L1920 1500',60); D.l('M120 -400L0 1500M1800 -400L1920 1500',46,'#6f5160') }); D.l('M300 70L170 1010H1750L1620 70z',30,'#1c1220'); D.l('M290 58L156 1024H1764L1630 58z',12,'#8a6658'); for(let i=0;i<5;i++){ const k=(tt*.9+i*.37)%1,x=430+i*265; D.l(`M${x} ${80+k*k*700}v${10+k*26}`,6,'#bfe0ee') } };

// él, encogido dentro del forro, con la rueda detrás
const c17_forro=(E,o)=>catarata7({...E,cam:'valvula',hueco:0,gira:15,gente:D=>dentro7(D,'nico',960,1010,2.4,{punt:E.punt,tel:0,...o})});
