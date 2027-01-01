// 13 · Noche 12: El búho · colgada a un metro, mirando · las horas de la tarde · los ojos dentro del pico · el saludo que no pincha: cinco bocas · doscientas personas sentadas delante de un escaparate · el farolillo que se coge y se devuelve · el estornudo: treinta y tres
capitulo(13, m=>{ const {P,E,en,tras,ini,fin,S,R,FIN}=m;
  const Q=(t,f,c0,c1,...s)=>{ P(t,f,c0,c1); for(const [d,r,o] of s)S(t+d,r,o) }, B=(n,f,o)=>porBoca(f,n,o), H=(t,f,c1,...s)=>{ P(t,hoja(D=>f(D,t)),[60,34,1800],c1); S(t+.05,'lapiz'); for(const [d,r,o] of s)S(t+d,r,o) };
  const T={...E,luz:'tarde'}, N={...E,luz:'feria'}, N33={...N,punt:33};
  P(0,portadilla('Noche 12','El búho',0,c13_portada,40),[0,0,1920],[60,34,1800]); S(.1,'papel'); S(.5,'lapiz'); S(1.5,'raya',{dur:.3,g:.5});

  // ── p0 · un peluche nuevo
  { const t=ini(0,-.1); Q(t,()=>c13_frente(E,{}),[-380,-330,2440],[-40,-10,1960],[.3,'pajaros',{g:.4}],[1.6,'crujido',{dur:.4,g:.4}]); R(t+.2,t+6,'LA CASETA',4,32) }
  { const t=en(0,'hay un peluche',-.05); Q(t,()=>caseta7({...E,cam:'gancho',cuelgan:[{q:'nora',atadas:1,bal:1.3,ojos:0,nora:0}]}),[330,420,1180],[420,90,1080],[.3,'crujido',{dur:.5,g:.6}],[1.7,'crujido',{dur:.4,g:.5}]) }
  { const t=en(0,'con las alas',-.05); Q(t,()=>caseta7({...E,cam:'gancho',cuelgan:[{q:'nora',atadas:1,vuelta:180,bal:1}]}),[520,330,900],[620,400,700],[.3,'raya',{dur:.4,g:.4}]) }
  { const t=en(0,'y dos botones',-.05); Q(t,(u,k)=>botonesC7({quien:'nora',luz:'dia',k:.25+.75*sv2(k*1.5),punt:0,ojos:0}),[330,110,1260],[470,200,980],[.5,'tic',{g:.5}],[1.5,'brillo',{g:.45}]) }
  { const t=en(0,'Lo han colgado',-.05); Q(t,()=>c13_cara(E,{nico:{ojos:{animo:'susto',mx:.8}}}),[60,60,1800],[300,150,1320],[.4,'crujido',{dur:.4,g:.5}],[2,'latido',{n:1,g:.6}]) }
  { const t=en(0,'así que aprietas',-.05); Q(t,u=>bocaC7({luz:'dia',punt:32,ojos:{animo:['susto','aprieta',sv2(u*2.2-.5)],mx:.2}}),[420,235,1080],[490,275,940],[.35,'crujido',{dur:.3,g:.6}]) }
  { const t=en(0,'y no te mueves',-.05); Q(t,(u,k)=>c13_horas(E,k),[0,0,1920],[60,34,1800],[.1,'viento',{dur:1.2,g:.4}],[.5,'pajaros',{g:.3}]) }
  { const t=en(0,'y Gael tampoco',-.05); Q(t,u=>c13_mosca(E,u),[560,110,800],[620,150,680],[.1,'zumbido',{dur:1,g:.35}]) }
  { const t=en(0,'De la fila',-.05); Q(t,()=>caseta7({...E,luz:'dia',cam:'barra',arriba:4}),[120,20,1760],[700,30,1760],[.3,'crujido',{dur:.5,g:.5}],[1.1,'metal',{g:.25}]) }
  { const t=en(0,'han bajado a la calle',-.05); Q(t,()=>c13_plantados(E),[200,140,1520],[330,220,1260],[.4,'viento',{dur:1,g:.5}]) }
  { const t=en(0,'y de los que',-.05); Q(t,()=>B(32,()=>caseta7({...E,cam:'gancho',arriba:4,miran:1}),{}),[140,-470,1700],[280,-430,1460],[.5,'crujido',{dur:.5,g:.5}],[1.3,'latido',{n:1,g:.6}]) }
  { const t=en(0,'Así que el búho',-.05); Q(t,()=>B(32,()=>c13_enfrente(E,{ojos:0})),[400,110,1120],[490,160,940],[.5,'crujido',{dur:.4,g:.5}]) }
  { const t=en(0,'y tú aguantas',-.05); Q(t,u=>c13_dentro(E,'nico',{punt:32,tel:0,animo:'aprieta',aprieta:.5}),[520,130,880],[560,160,800],[.3,'respira',{dur:.6,g:.6}]) }
  { const t=en(0,'y así llegan',-.05); Q(t,()=>c13_frente(T,{}),[150,120,1620],[330,200,1300],[.5,'crujido',{dur:.3,g:.35}]) }

  // ── p1 · es ella
  { const t=ini(1,-.1); Q(t,()=>c13_cara(T,{nico:{ojos:{lid:.8,animo:'sueno'}},nora:{ojos:{habla:1,animo:'pena',mx:-.3}}}),[380,90,1240],[700,170,900],[.5,'pop',{g:.3}]) }
  { const t=en(1,'bajito, que',-.05); Q(t,u=>bocaC7({luz:'tarde',punt:32,ojos:{animo:['duerme','susto',sv2(u*4-4)],mx:.5*sv2(u*2-3)}}),[430,240,1060],[510,290,900],[1,'latido',{n:1,g:.8}]) }
  { const t=en(1,'Tiene la boca',-.05); Q(t,()=>caseta7({...T,cam:'gancho',cuelgan:[{q:'nora',atadas:1,bal:.4,ojos:{animo:'pena',habla:0}}]}),[560,150,800],[700,330,520],[.5,'crujido',{dur:.3,g:.4}]) }
  { const t=en(1,'y dentro, a',-.05); Q(t,u=>bocaC7({quien:'nora',luz:'tarde',punt:0,ojos:{animo:['normal','pena',sv2(u-1)],mx:.2*Math.sin(u*2),my:0}}),[330,180,1260],[500,290,920],[.4,'respira',{dur:.5,g:.5}]) }
  { const t=en(1,'y tardas un',-.05); Q(t,()=>c13_dentro(T,'nico',{punt:32,tel:0,animo:'duda',mx:.6,my:-.1,cab:5}),[420,60,1080],[540,150,840],[.9,'tic',{g:.4}]) }
  { const t=en(1,'de que oyes',-.05); H(t,c13_voz,[120,64,1680],[.5,'radio',{dur:.5,g:.4}],[1.3,'raya',{dur:.5,g:.5}]) }
  { const t=en(1,'y otro segundo',-.05); Q(t,u=>c13_cara(T,{nico:{ojos:{animo:['susto','pena',sv2(u-1)],mx:.9}},nora:{ojos:{animo:'pena',mx:-.6}}}),[210,110,1060],[300,160,880],[1.6,'latido',{n:1,g:.7}]) }
  { const t=en(1,'porque está',-.05); Q(t,()=>c13_dentro(T,'nora',{animo:'pena',mx:-.3}),[360,60,1200],[500,150,900],[.3,'roce',{dur:.4,g:.5}]); R(t+.5,t+6.2,'LA CASETA',5,32) }
  { const t=en(1,'Levantas una',-.05); Q(t,(u,k)=>c13_cara(T,{nico:{mano2:[88+10*k,-60-118*sv2(k*1.1)],ojos:{animo:'susto',mx:.5}},nora:{ojos:{mx:-.6}}}),[180,120,1300],[270,190,1100],[.4,'roce',{dur:.9,g:.5}],[1.5,'latido',{n:1,g:.7}]) }
  { const t=en(1,'preparado para',-.05); Q(t,()=>caseta7({...T,cam:'gancho',cuelgan:['nico'],op:{nico:{mano2:[92,-178],delante2:1,tiembla:.5,ojos:{animo:'aprieta'}}}}),[640,210,760],[700,250,640],[.3,'crujido',{dur:.4,g:.6}],[1,'latido',{n:1,g:.8}]) }
  { const t=en(1,'la saludas',-.05); Q(t,u=>B(32,()=>c13_enfrente(T,{ojos:{animo:'susto',my:-.1}},D=>c13_pata(D,1240,1010+li(160,0,sv2(u*3)),1.5,8+13*Math.sin(u*9)))),[330,90,1260],[400,130,1120],[.3,'roce',{dur:.3,g:.5}],[.7,'roce',{dur:.2,g:.4}]) }
  { const t=en(1,'y no pasa',-.05); Q(t,u=>bocaC7({luz:'tarde',punt:32,ojos:{animo:['aprieta','risa',sv2(u*3-1.2)],mx:.4*Math.sin(u*5)*sv2(u-.7)}}),[460,255,1000],[490,280,920],[.6,'brillo',{g:.4}]) }
  { const t=en(1,'Ella te saluda',-.05); Q(t,u=>c13_espalda(T,u),[330,170,1240],[440,250,1040],[.4,'roce',{dur:.3,g:.5}],[.9,'roce',{dur:.3,g:.5}]) }
  { const t=en(1,'y con la voz',-.05); Q(t,()=>bocaC7({quien:'nora',luz:'tarde',punt:0,ojos:{animo:'llora',habla:1,mx:-.2}}),[460,270,1000],[560,320,800],[.7,'respira',{dur:.4,g:.6}]) }
  { const t=en(1,'que llevaba ocho',-.05); H(t,c13_creia,[130,70,1660],[.5,'lapiz',{g:.6}],[1.1,'brillo',{g:.35}]) }
  { const t=en(1,'y no sabía',-.05); Q(t,u=>caseta7({...T,cam:'gancho',cuelgan:['nico'],op:{nico:{mano2:[104,-176+6*Math.sin(u*8)*(u<.7?1:0)],ojos:{animo:'pena',mx:0}}}}),[300,130,1320],[330,150,1260],[.9,'tic',{g:.4}]) }

  // ── p2 · el cebo
  { const t=ini(2,-.1); H(t,c13_cepo,[120,64,1680],[.6,'raya',{dur:.3,g:.5}],[1.1,'golpecito',{g:.5}]) }
  { const t=en(2,'y ella es la',-.05); Q(t,()=>c13_cara(T,{nora:{ojos:{habla:1,animo:'pena',mx:-.4}},nico:{ojos:{mx:.8}}}),[800,140,940],[880,200,780],[.6,'crujido',{dur:.3,g:.4}]) }
  { const t=en(2,'porque la han',-.05); Q(t,()=>B(32,()=>c13_guardia(T)),[200,60,1500],[420,130,1060],[.4,'respira',{dur:.5,g:.4}],[1.1,'latido',{n:1,g:.7}]) }
  { const t=en(2,'que ustedes van',-.05); Q(t,(u,k)=>c13_tienta(T,sv2(k*1.2)),[250,170,1420],[420,250,1180],[.3,'roce',{dur:.8,g:.6}]) }
  { const t=en(2,'A las doce se',-.05); Q(t,(u,k)=>c13_abre(N,u),[330,180,1260],[130,80,1660],[.15,'puerta',{dur:.6,g:.7}],[.9,'pasos',{dur:.8,g:.5}]) }
  { const t=en(2,'y nadie va a',-.05); Q(t,()=>tiovivo7({...N,cam:'ancho',gira:1}),[100,40,1700],[300,120,1360],[.1,'organillo',{dur:2.2,lejos:.5,g:.6}]) }
  { const t=en(2,'El público entero',-.05); Q(t,u=>calle7({...N,cam:'fondo',gente:D=>filas7(D,{n:130,x0:140,x1:1780,y0:640+u*14,y1:960+u*40,s0:.46,s1:1.34+u*.1,anda:1,farol:1,luces:1})}),[420,330,1080],[160,110,1600],[.1,'pasos',{dur:1,g:.6}],[1.2,'pasos',{dur:1,g:.8}]) }
  { const t=en(2,'se coloca',-.05); Q(t,()=>c13_frente(N,{delante:D=>filas7(D,{n:60,x0:-500,x1:2400,y0:1180,y1:1330,s0:1.35,s1:1.7,vista:'genE',farol:.9,luces:1,mira:[960,500]})}),[-440,-400,2640],[-340,-330,2480],[.3,'pasos',{dur:.9,g:.7}]) }
  { const t=en(2,'y se sienta',-.05); Q(t,()=>c13_desde(N,{publico:1}),[40,20,1860],[100,60,1740],[.25,'blando',{g:.9}],[.6,'roce',{dur:.5,g:.6}]); R(t+.2,t+5.8,'LA CASETA',5,32) }
  { const t=en(2,'con doscientas velas',-.05); Q(t,()=>B(32,()=>c13_desde(N,{publico:1,nico:0,cuelgan:[{q:'nora',x:1010,atadas:1}]})),[60,34,1800],[240,130,1440],[.4,'respira',{dur:.8,g:.5}]) }
  { const t=en(2,'mirando un',-.05); Q(t,()=>c13_frente(N,{publico:1,pub:{}}),[-200,60,2320],[-60,90,2040],[.5,'viento',{dur:1,g:.3}]) }
  { const t=en(2,'El Cazador se',-.05); Q(t,()=>c13_desde(N,{publico:1,gente:D=>cazador7(D,1400,960,1.6,{pose:'apoyado',mira:-1}),velas:[[1290,520,1]]}),[300,60,1560],[760,150,1080],[.5,'crujido',{dur:.5,g:.8}],[1.1,'metal',{g:.4}]) }
  { const t=en(2,'y esta vez no',-.05); Q(t,()=>B(32,()=>c13_desde(N,{nico:0,cuelgan:[],gente:D=>cazador7(D,1400,960,1.6,{pose:'apoyado',mira:0}),velas:[[1290,520,1]]})),[960,160,860],[1040,210,700],[.8,'latido',{n:2,g:.8}]) }
  { const t=en(2,'y ustedes tienen',-.05); Q(t,()=>c13_frente(N,{nora:0}),[60,560,1060],[900,560,1000],[.3,'crujido',{dur:.5,g:.5}],[1.6,'crujido',{dur:.5,g:.5}]) }
  { const t=en(2,'sin mover un',-.05); Q(t,u=>caseta7({...N,cam:'gancho',cuelgan:['nico'],op:{nico:{mano2:[74+Math.max(0,sn(5))*2*(u<1.1?0:1),-58],giroM2:u>1.1&&u<1.3?8:0}}}),[1000,700,560],[1020,720,500],[1.1,'tic',{g:.5}]) }

  // ── p3 · tres horas
  { const t=ini(3,-.1); Q(t,()=>c13_publico(N,{}),[130,74,1660],[260,150,1400],[.3,'viento',{dur:1,g:.35}]) }
  { const t=en(3,'Se te duermen',-.05); Q(t,()=>c13_dentro(N,'nico',{punt:32,tel:0,animo:'cansado',mx:-.2,my:.5,aprieta:.3}),[380,90,1160],[520,160,880],[.5,'respira',{dur:.5,g:.5}]) }
  { const t=en(3,'te pica todo',-.05); H(t,c13_pica,[120,64,1680],[.35,'raya',{dur:.2,g:.5}],[.7,'raya',{dur:.2,g:.5}],[1.05,'raya',{dur:.2,g:.5}]) }
  { const t=en(3,'y a Tim se',-.05), z=en(3,'uno por uno',-.05); Q(t,u=>nudoC7({luz:'feria',k:1,suelta:.62*sv2(u/(z-t)*.95)}),[330,190,1260],[450,260,1020],[.5,'roce',{dur:.5,g:.6}],[1.7,'tic',{g:.6}]);
    Q(z,u=>c13_desde(N,{publico:1,nico:0,cuelgan:[{q:'pulpo',x:960,atado:0,ten:undefined,t1:[-120+6*sn(1.3),-24],t2:[-88,-20+8*sn(1.7,1)],t3:[-58,-26],ojos:{animo:'panico',mx:-.9,my:.7}}]}),[500,210,920],[560,250,800],[.2,'roce',{dur:.4,g:.6}],[1.1,'tic',{g:.5}]) }
  { const t=en(3,'En la segunda',-.05), z=en(3,'te baja por',-.05); Q(t,u=>c13_sudor(N,.3*c01(u/(z-t))),[560,150,800],[640,230,640],[.9,'gota',{g:.35}]);
    Q(z,(u,k)=>c13_sudor(N,.3+.7*sv2(k)),[760,290,400],[780,330,360],[.3,'gota',{g:.5}],[1.1,'latido',{n:1,g:.5}]) }
  { const t=en(3,'y en la tercera',-.05), z=en(3,'le quita',-.05), y=en(3,'y se lo',-.05); const f=u=>c13_farol(N,sv2((u-.5)/(z-t-.4)),sv2((u+t-z-.2)/1),sv2((u+t-y-.15)/.8)); Q(t,f,[200,80,1560],[330,150,1280],[.8,'roce',{dur:.8,g:.5}],[2.2,'roce',{dur:.6,g:.5}]);
    Q(z,u=>f(u+z-t),[400,240,1000],[460,260,900],[.25,'papel',{g:.5}],[.6,'pop',{g:.35}]); Q(y,u=>f(u+y-t),[470,270,820],[490,290,760],[.9,'papel',{g:.5}]) }
  { const t=en(3,'La gente murmura',-.05); Q(t,()=>c13_publico(N,{murmura:1}),[420,420,1080],[330,380,1240],[.15,'respira',{dur:.6,g:.7}],[.6,'pasos',{dur:.4,g:.3}]) }
  { const t=en(3,'pero ese no',-.05); Q(t,()=>bocaC7({quien:'beto',luz:'feria',punt:40,ojos:0}),[200,110,1520],[360,200,1200],[.9,'crujido',{dur:.4,g:.5}]) }
  { const t=en(3,'Quedan cuatro',-.05); Q(t,u=>caseta7({...N,cam:'gancho',cuelgan:['nico'],op:{nico:{cab:sn(9)*1.2*sv2(u-.5),ojos:{animo:['aprieta','susto',.5+.5*sn(3)]},tiembla:.5*sv2(u-.4)}}}),[600,150,780],[700,200,560],[.5,'respira',{dur:.3,g:.6}],[.9,'respira',{dur:.3,g:.8}]) }
  { const t=en(3,'cuando se oye',-.05), a=en(3,'estornudo',.05); Q(t,()=>c13_achis(N,tt-a),[240,90,1400],[240,90,1400],[.1,'respira',{dur:.5,g:1}],[a-t,'tos',{g:1}],[a-t+.04,'whoosh',{g:.7}],[a-t+.5,'crujido',{dur:.5,g:.7}]) }
  { const t=en(3,'que resulta',-.05); Q(t,u=>bocaC7({luz:'feria',punt:32,ojos:{animo:'susto',mx:u<.7?-.9:u<1.15?.9:0,my:0}}),[440,245,1040],[500,280,920],[.9,'latido',{n:1,g:.9}]) }
  { const t=en(3,'y todos dicen',-.05), d=.55; Q(t,u=>B(33,()=>c13_desde(N33,{publico:1,pub:{cuenta:1},nico:0,cuelgan:[{q:'nora',x:1560,atadas:1,ojos:{animo:'susto'}}]}),{ultima:c01((u-d)/.8)}),[60,34,1800],[230,130,1460],[.65,'puntada',{g:1}],[1.3,'tic',{g:.6}]); R(t+d,t+7,'LA CASETA',5,33) }
  { const t=en(3,'y casi parece',-.05); Q(t,u=>c13_salud(N,u),[330,200,1240],[470,280,960],[.9,'respira',{dur:.5,g:.4}],[2,'latido',{n:1,g:.5}]) }
});
// ── lo de este capítulo ──
const c13_R='#b3261e', c13_D=()=>Pintor('color'), c13_n=v=>v.toFixed(1), c13_som=(D,x,y,s,w=70)=>D.brillo(el(x,y+2,w*s,9*s),'#120a20',.5);
const c13_portada=D=>{ D.clip('M980 130H1840V1030H980z',()=>{ D.l('M1000 190H1830',14); D.l('M1400 190V300',8); traje7(D,'nora',1400,1130,2.5,{atadas:1,ojos:0,nora:0}) }); D.l('M1180 720Q1400 790 1620 720M1180 750Q1400 820 1620 750',6,c13_R); D.g('translate(620 690)',()=>{ for(const z of[-1,1]){ D.p(el(z*130,0,104,104),'#f1ead8',9); D.l(el(z*130,0,78,78),5); for(const a of[-1,1])for(const b of[-1,1])D.k(z*130+a*20,b*20,8,8); D.l(`M${z*130-20} -20L${z*130+20} 20M${z*130+20} -20L${z*130-20} 20`,6,c13_R) } }) };
// la caseta desde la calle, con el búho colgado por fuera, de espaldas a nosotros y de cara a Nico
const c13_frente=(E,o={})=>caseta7({...E,cuelgan:['iris','nico','gael','pulpo'],op:{iris:{ojos:{mx:.4}},nico:{ojos:{mx:.8}},gael:{ojos:{mx:-.6}},pulpo:{ojos:{mx:-.8}}},...o,delante:D=>{ if(o.nora!==0){ D.l('M960 60V640',9); D.l('M960 60V640',4.5,'#a9adbd'); c13_som(D,960,1150,1.5); traje7(D,'nora',960,1110,1.62,{pose:'cuelga',atadas:1,vuelta:180,nora:0,bal:.7}) } o.delante?.(D) }});
// cara a cara, a un metro
const c13_cara=(E,o)=>caseta7({...E,cam:'gancho',cuelgan:[null,{q:'nico',mira:1},{q:'nora',mira:-1,atadas:1,ojos:0,nora:0},null],op:o});
// lo que tiene delante: el búho, grande, y la calle detrás
const c13_enfrente=(E,o,post)=>caseta7({...E,cam:'detras',nico:0,cuelgan:[],dentro:D=>{ traje7(D,'nora',960,1060,2.05,{pose:'cuelga',varilla:400,atadas:1,nora:0,bal:.5,...o}); post?.(D) }});
const c13_desde=(E,o)=>caseta7({...E,cam:'detras',cuelgan:[{q:'nora',x:960,atadas:1,ojos:{animo:'pena'}},{q:'gael',x:1720}],N:{punt:E.punt,ojos:{animo:'normal',mx:.7}},...o});
const c13_dentro=(E,q,o,x=960,y=1030,s=2.5)=>caseta7({...E,cam:'gancho',cuelgan:[null],gente:D=>dentro7(D,q,x,y,s,o)});
// el día entero sin moverse: la luz que cruza el mostrador y se pone naranja
const c13_horas=(E,k)=>caseta7({...E,cam:'detras',luz:'dia',cuelgan:[{q:'nora',x:960,atadas:1,ojos:0},{q:'gael',x:1720}],N:{punt:32,ojos:{animo:'aprieta'}},post:D=>{ D.brillo('M-200 -200H2120V1300H-200z','#ff8a3a',.3*k); const x=li(-500,1700,k); D.brillo(`M${x} 90L${x+420} 90L${c13_n(x+200-500*k)} 1200L${c13_n(x-420-500*k)} 1200z`,'#ffe6a8',.3); D.brillo(`M${x+180} 90L${x+300} 90L${c13_n(x+60-500*k)} 1200L${c13_n(x-120-500*k)} 1200z`,'#fff3cf',.28); D.brillo(`M${li(2100,300,k)} 806L${li(2500,1000,k)} 806L${li(2200,600,k)} 900L${li(1700,-200,k)} 900z`,'#1a0f2a',.35) }});
// la mosca se pasea por la nariz de Gael, y él nada
const c13_mosca=(E,u)=>caseta7({...E,luz:'dia',cam:'gancho',cuelgan:['gael'],op:{gael:{ojos:{animo:'aprieta',my:-.4}}},gente:D=>{ const x=880+Math.min(u,1.6)*95+sn(17)*3,y=438-Math.abs(Math.sin(u*9))*9-u*18; D.g(`translate(${c13_n(x)} ${c13_n(y)}) rotate(${c13_n(70+sn(6)*14)}) scale(1.5)`,()=>{ for(const z of[-1,1]){ D.l(`M${z*5} -4l${z*9} -7M${z*6} 2l${z*11} 1M${z*5} 8l${z*9} 8`,2.6,'#120a14'); D.brillo(`M0 0Q${z*17} ${4+sn(40)*3} ${z*13} 22Q${z*4} 20 0 4z`,'#e6eefa',.8) } D.v(el(0,3,7.5,12),'#1c1422',3,2,2); D.k(0,-9,6,5,'#3a1420') }) }});
// ya han bajado casi todos: plantados en la calle, de día
const c13_plantados=E=>calle7({...E,luz:'dia',cam:'fondo',gente:D=>{ for(const [q,x,y] of[['cos8',820,690],['cos3',1120,700],['cos5',640,760],['cos9',1330,780],['pinguino',960,850],['burro',560,940],['foca',1330,990]]){ if(q==='burro')continue; const s=1.59*(y-470)/610*1.15; c13_som(D,x,y,s); traje7(D,q,x,y,s,{botones:.6}) } }});
// la mano de Nico, por delante de su propia boca
const c13_pata=(D,x,y,s,a)=>D.g(`translate(${c13_n(x)} ${c13_n(y)}) rotate(${c13_n(a)}) scale(${s})`,()=>{ D.v('M-58 330Q-66 120 -50 20L54 20Q72 130 66 330z','#6d6c7a',9,18,10); for(let i=0;i<9;i++)D.l(`M${-46+i*12} ${60+(i*47)%150}l${4-i%3*4} 26`,4,i%2?'#8a8998':'#4a4956'); for(const [X,Y,r] of[[-50,-96,-20],[-18,-124,-6],[20,-122,8],[54,-92,24]])D.g(`translate(${X} ${Y}) rotate(${r})`,()=>{ D.v('M-19 74V4Q-18 -24 0 -24Q18 -24 19 4V74z','#39333f',7,8,6); D.v('M-9 -18Q0 -54 9 -18z','#d8cbb0',4,3,2) }); D.v('M58 10Q104 -30 108 -64Q96 -84 76 -66L44 -24z','#39333f',7,8,6); D.v('M-66 -6Q-74 -58 -34 -62H40Q72 -56 66 0Q60 58 0 60Q-58 58 -66 -6z','#39333f',8,16,12); D.brillo('M-46 -10Q-48 -40 -24 -46','#8a8296',.6,6) });
// por encima de las alas atadas: las puntas dicen hola, que es lo único que les queda suelto
const c13_espalda=(E,u)=>caseta7({...E,cam:'gancho',cuelgan:[{q:'nico',x:960,mano2:[104,-178+6*Math.sin(u*8)],ojos:{animo:'risa',mx:.4}}],gente:D=>{ const X=1290,Y=1290,s=3,w=Math.sin(u*10)*(u>.25?1:0); D.l(`M${X} -60V${Y-200*s}`,11); D.l(`M${X} -60V${Y-200*s}`,5,'#a9adbd'); traje7(D,'nora',X,Y,s,{pose:'cuelga',vuelta:180,atadas:1,nora:0,bal:.3}); for(const z of[-1,1])D.g(`translate(${X+z*46} ${Y-112*s}) rotate(${c13_n(z*(150+18*w))})`,()=>{ for(let i=0;i<3;i++)D.g(`rotate(${(i-1)*20})`,()=>{ D.v('M-17 0Q-24 -62 0 -96Q24 -62 17 0z',['#5a3e2a','#6a4a32','#5a3e2a'][i],6,7,5); D.l('M0 -12V-74',3,'#3a2618') }) }); for(let i=0;i<4;i++){ const y=Y-130*s+i*14; D.l(`M${X-96} ${y}Q${X} ${y+22} ${X+96} ${y-3}`,7,'#1b2a30'); D.l(`M${X-96} ${y}Q${X} ${y+22} ${X+96} ${y-3}`,3.6,'#bcd8d4') } }});
// la voz de la radio sale de un pico
const c13_voz=(D,t)=>{ const R=c13_R; D.p('M330 470H720V780H330z','#b98a6a',9); D.l('M360 470L300 250',9); D.k(300,246,12); D.p(el(450,625,92,92),'#57505a',7); D.l('M390 590H510M378 625H522M390 660H510',5); D.p(el(630,560,34,34),'#efe6cf',6); D.p(el(630,690,34,34),'#efe6cf',6); for(let i=0;i<3;i++)trazo(D,`M${770+i*46} ${590-i*24}q${26+i*10} ${36+i*24} 0 ${72+i*48}`,9,R,t+.3+i*.15,.14); trazo(D,'M960 640C1010 610 1040 660 1100 630M1066 596L1104 628L1072 668',10,R,t+.85,.3); D.clip('M1130 180H1830V1000H1130z',()=>traje7(D,'nora',1480,1250,2.5,{atadas:1,nora:0,ojos:{animo:'normal',habla:1}})); escribe(D,330,900,80,'¿la misma voz?',R,-3,t+1.2,.4) };
// cómo se lo imaginaba ella
const c13_creia=(D,t)=>{ escribe(D,210,180,74,'el chico de los clics, según ella',D.T,-2,t+.05,.5); D.clip('M520 230H1400V1010H520z',()=>gen(D,'nico',960,1420,3.4,{animo:'sonrie',mx:.2,radio:1,busto:1})); for(const [x,y,r] of[[470,420,0],[1450,380,20],[1500,700,-12],[420,760,14]])D.g(`translate(${x} ${y}) rotate(${r}) scale(${c13_n(.9+.1*sn(4,x))})`,()=>capa(sv(t+.7,t+1),()=>D.l('M0 -46L10 -12L46 0L10 12L0 46L-10 12L-46 0L-10 -12z',7,c13_R))) };
// el queso de la ratonera
const c13_cepo=(D,t)=>{ const R=c13_R; D.p('M330 800L520 560H1660L1560 800z','#c9a884',10); D.p('M330 800H1560V880H330z','#a9845e',9); D.l('M560 800L720 560M1300 800L1420 560',5); D.l('M1180 720Q1420 420 1560 300H1180Q1060 420 900 690',12); D.l('M980 700q24 -34 48 0t48 0t48 0t48 0t48 0',9); D.l('M1180 300L690 660',7); D.clip('M420 120H980V776H420z',()=>traje7(D,'nora',700,768,1.5,{atadas:1,nora:0,ojos:{animo:'pena',mx:.5}})); trazo(D,'M480 300C360 360 380 720 470 760',9,R,t+.5,.3); escribe(D,250,250,110,'cebo',R,-5,t+.55,.3); for(const [x,q] of[[1690,0],[1780,1]])D.l(`M${x} 960q-20 -34 10 -44q34 4 24 40z`,5); D.l('M200 980H1740',6) };
// el que la ha puesto
const c13_guardia=E=>caseta7({...E,cam:'gancho',cuelgan:[null],gente:D=>{ c13_som(D,660,1050,2.33); gen(D,'guardia',660,1050,2.33,{botones:1,mx:0,br:[[100,96],[-14+sn(2)*3,98,12]],mano2:'abierta',cab:5}); D.l('M1120 40V640',12); D.l('M1120 40V640',6,'#a9adbd'); traje7(D,'nora',1120,1020,2.2,{pose:'cuelga',atadas:1,nora:0,bal:1.6,ojos:{animo:'aprieta',mx:.4}}) }});
// Tim, a ver si llega
const c13_tienta=(E,k)=>caseta7({...E,cam:'gancho',cuelgan:[null,{q:'pulpo',t4:[120+78*k+4*sn(5),-60-88*k],ojos:{mx:.9,animo:'normal'}},{q:'nora',mira:0,vuelta:180,atadas:1,nora:0},null]});
const c13_abre=(E,u)=>calle7({...E,cam:'entrada',puerta:sv2(u/.9),gente:D=>{ for(let i=0;i<13;i++){ const y=650+((i*41)%110)+Math.max(0,u-.5)*92, x=960+(((i*61)%100)/100-.5)*330*(y-470)/240,s=1.59*(y-470)/610; pub7(D,(i*7)%20,x,y,s,{paso:u*6+i,farol:1}) } }});
// la platea. murmura: se vuelven unos a otros
const c13_publico=(E,o)=>calle7({...E,cam:'lado',gente:D=>{ filas7(D,{n:150,x0:-120,x1:2100,y0:640,y1:930,s0:.9,s1:1.7,sentado:1,farol:.7,luces:1,mira:[960,1300]}); if(o.murmura){ for(const [i,x,z] of[[6,620,1],[11,830,-1],[16,1080,1],[17,1290,-1]])pub7(D,i,x,1120,2.2,{sentado:'suelo',gira:z*.75,mx:z*.9,habla:1,cab:z*5+sn(2,x)*2}) } else for(const [i,x] of[[3,420],[8,760],[15,1120],[0,1480]]){ pub7(D,i,x,1130,2.2,{sentado:'suelo',farol:1,mx:0,my:-.35}) } },velas:[]});
// una gota, por dentro, del entrecejo a la punta de la nariz
const c13_sudor=(E,k)=>caseta7({...E,cam:'gancho',cuelgan:[null],gente:D=>{ const s=4.4,x=960,y=1560; dentro7(D,'nico',x,y,s,{punt:32,tel:0,animo:'cansado',mx:0,my:.9*c01(k*1.4),sudor:1})},post:D=>{ const q=c13_GOTA(k); D.g(`translate(${c13_n(q[0])} ${c13_n(q[1])}) scale(${c13_n(q[2])})`,()=>{ D.v('M0 -17Q13 0 12 9Q10 20 0 20Q-10 20 -12 9Q-13 0 0 -17z','#bfe6f4',3.4,4,3); D.k(-4,7,3,4,'#fff') }) }});
const c13_GOTA=k=>[960+sn(3)*1.5,li(360,470,k),1];
// el tentáculo de Beto coge un farolillo y lo devuelve. a: llega · b: se lo lleva · c: lo devuelve
const c13_farol=(E,a,b,c)=>caseta7({...E,cam:'detras',nico:0,publico:1,cuelgan:[],gente:D=>{ const x=760,y=960,s=1.6,M=[880,640]; pub7(D,3,x,y,s,{br:[null,aBr('pub3',x,y,s,M[0],M[1]+6,1,20)],gira:.35,mx:.7,my:b>.2&&c<.8?-.5:.1,animo:b>.3&&c<.7?'susto':c>.8?'duda':'normal',ceja:b>.3?-4:0}); if(b<=0||c>=1)farol7(D,M[0],M[1],1.9,{i:1}) },dentro:D=>{ const M=[880,640],L=[1010,470],q=b*(1-c), r0=[1060,930], tx=b>0?li(M[0],L[0],q):li(r0[0],M[0],a), ty=b>0?li(M[1],L[1],q)-Math.sin(q*Math.PI)*20:li(r0[1],M[1],a)-Math.sin(a*Math.PI)*70; traje7(D,'pulpo',1180,1000,1.75,{pose:'cuelga',varilla:400,tim:20,beto:40,abs:1,t1:[tx,ty],t2:[1085,960],t3:[1135,968],t4:[1230,968],t5:[1275,965],t6:[1320,950],ojos:{animo:'panico',mx:-.95,my:.1}}); if(b>0&&c<1)farol7(D,tx,ty+4,1.9,{i:1}) }});
// el estornudo. u=0, el instante
const c13_achis=(E,u)=>{ const q=u<0?0:Math.exp(-u*2.2), w=u<0?c01((u+.9)/.9):0; return caseta7({...E,cam:'gancho',cuelgan:[null,{q:'nico',mira:1},{q:'nora',mira:-1,atadas:1,nora:0},null],op:{nico:{punt:32,cab:u<0?-13*w:24*q*Math.cos(u*9),ang:u<0?-3*w:10*q*Math.sin(u*9+1),ojos:{animo:u<0?'aprieta':u<.35?'aprieta':'susto',mx:u>.6?-.2:0}},nora:{ang:u>0?-9*q*Math.sin(u*9+.6):0,ojos:{animo:u>0?'susto':'normal',mx:-.6}}},post:D=>{ if(u>0&&u<1.3)for(let i=0;i<22;i++){ const a=(i/21-.5)*1.1,v=(1-Math.exp(-u*5))*(190+(i*67)%240); D.brillo(el(c13_n(930+Math.cos(a)*v),c13_n(520+Math.sin(a)*v+u*u*60),7-(i%4),5-(i%3)),'#e8dcc4',.9*(1-u/1.3)) } }}) };
// y uno, muy serio, se quita la gorra
const c13_salud=(E,u)=>calle7({...E,cam:'lado',gente:D=>{ filas7(D,{n:90,x0:-120,x1:2100,y0:680,y1:930,s0:1,s1:1.7,sentado:1,farol:.7,luces:1,mira:[960,1300]}); const k=sv2((u-.5)/.7)*(1-.6*sv2((u-1.9)/.6)); pub7(D,3,560,1130,2.3,{sentado:'suelo',farol:1,mx:.2,my:-.35}); pub7(D,11,1380,1130,2.3,{sentado:'suelo',farol:1,mx:-.2,my:-.35}); pub7(D,8,970,1120,2.5,{sentado:'suelo',farol:1,mx:0,my:li(-.35,.5,k),incl:12*k,cab:0,gy:k,lid:.5*k}) }});
// dónde pica
const c13_pica=(D,t)=>{ const R=c13_R; D.l('M420 150H1500',14); traje7(D,'nico',960,1010,2.15,{pose:'cuelga',varilla:70,punt:32,ojos:{animo:'aprieta'}}); const L=[[560,330,835,440,'aquí'],[1400,300,1060,300,'aquí'],[1480,620,1120,690,'aquí'],[470,760,835,760,'y aquí'],[1400,900,1030,900,'aquí también']]; L.forEach(([x,y,X,Y,s],i)=>{ const z=t+.25+i*.33,a=Math.atan2(Y-y,X-x),q=v=>c13_n(v); trazo(D,`M${x} ${y}L${X} ${Y}M${q(X-40*Math.cos(a-.5))} ${q(Y-40*Math.sin(a-.5))}L${X} ${Y}L${q(X-40*Math.cos(a+.5))} ${q(Y-40*Math.sin(a+.5))}`,10,R,z,.22); escribe(D,x<960?x-250:x+20,y+14,76,s,R,-3,z+.05,.2) }) };
