// 18 · Noche 15: A oscuras · el depósito entero · un libro enorme que se cierra · un segundo de guirnaldas · Iris y el interruptor: la feria desaparece · una oscuridad tan buena · la aguja resbala y tintinea · un abrigo mojado y nadie · treinta y nueve, treinta y ocho… · alguien canta fatal · la cremallera · rascarse la nariz · los nombres · seis minutos, no cuatro · una voz de viejo, muy cerca
capitulo(18, m=>{ const {P,E,en,tras,ini,fin,S,R,FIN}=m;
  const Q=(t,f,c0,c1,...s)=>{ P(t,f,c0,c1); for(const [d,r,o] of s)S(t+d,r,o) }, H=(t,f,c1,...s)=>{ P(t,hoja(D=>f(D,t)),[60,34,1800],c1); S(t+.05,'lapiz'); for(const [d,r,o] of s)S(t+d,r,o) };
  const CA=(f,o)=>calle7({...E,cam:'fondo',...o,gente:f}), F={...E,punt:39};
  // a oscuras: el lugar en negro, la gente en contornos; foco [x,y,r] lo que se alcanza a ver
  const N=(t,f,c0,c1,foco,...s)=>{ P(t,(u,k)=>c18_neg(()=>f(u,k),foco),c0,c1); for(const [d,r,o] of s)S(t+d,r,o) }, NC=(f,o)=>calle7({...E,luz:'negro',cam:'fondo',...o,gente:D=>{ c18_velo(); f(D) }});
  P(0,portadilla('Noche 15','A oscuras',0,c18_portada,60),[0,0,1920],[60,34,1800]); S(.1,'papel'); S(.5,'lapiz'); S(1.5,'interruptor');

  // ── p0 · el depósito entero, de golpe
  { const t=ini(0,-.1); Q(t,(u,k)=>catarata7({...E,cam:'ancho',cae:.15+.85*sv2(u/1.3)}),[420,-80,1500],[60,60,1840],[.05,'retumbo',{dur:1.4,g:1}],[.2,'agua',{dur:1.6,g:1}]); R(t+.2,t+6,'LA CALLE',4,39) }
  { const t=en(0,'de golpe',-.3); Q(t,u=>calle7({...E,cam:'canal',cae:.12+.5*sv2(u/.8)}),[260,160,1500],[420,330,1080],[.05,'boom',{g:1}],[.1,'chof',{g:1}]) }
  { const t=en(0,'sobre cuatrocientas',-.05); Q(t,(u,k)=>CA(D=>filas7(D,{n:130,x0:-60,x1:1980,y0:640,y1:1040,s0:.46,s1:1.48,farol:1,luces:1-sv2(u*.8),mojado:1,animo:'susto',mira:[960,-300]}),{post:D=>c18_agua(D,c01(u/.5))}),[330,180,1260],[130,74,1660],[.1,'agua',{dur:1.6,g:1}],[.3,'chof',{g:.9}]) }
  { const t=en(0,'y suena como',-.05), z=en(0,'libro enorme',.35); H(t,D=>c18_libro(D,c01((tt-t-.5)/(z-t-.5))),[150,84,1620],[.5,'papel',{g:.7}],[z-t,'boom',{g:1}]) }
  { const t=en(0,'Se apagan los',-.05); Q(t,(u,k)=>velasC7({apaga:.12+.88*k}),[60,34,1800],[230,130,1460],[.3,'chof',{g:.6}],[.7,'respira',{dur:.4,g:.8}],[1.1,'respira',{dur:.3,g:.7}]) }
  { const t=en(0,'se apaga el farol',-.3); Q(t,u=>CA(D=>{ c18_som(D,960,960,1.9); cazador7(D,960,960,1.9,{pose:'quieto',sombrero:0,llama:1-sv2(u*2.4-.9),cab:-4}) },{luz:'luna',luces:1,velas:[[700,760,(1-sv2(u*2.4-.9))*.9,1.1]]}),[330,200,1260],[410,250,1100],[.5,'respira',{dur:.4,g:.9}],[.9,'gota',{g:.6}]) }
  { const t=en(0,'y durante un segundo',-.05), z=en(0,'y todo el mundo',-.05), y=en(0,'hacia arriba',-.15); const G=(D,o)=>filas7(D,{n:130,x0:-60,x1:1980,y0:640,y1:1040,s0:.46,s1:1.48,farol:1,luces:0,mojado:1,animo:'susto',mira:[960,-300],...o});
    Q(t,()=>CA(D=>G(D),{luz:'luna',luces:1}),[200,-40,1300],[330,20,1100],[.2,'viento',{dur:1.5,g:.5}],[.8,'crujido',{dur:.4,g:.3}]);
    Q(z,()=>CA(D=>G(D),{luz:'luna',luces:1}),[500,560,900],[280,420,1200],[.2,'gota',{g:.5}],[.6,'gota',{g:.5}],[1,'gota',{g:.4}]);
    Q(y,()=>calle7({...E,cam:'entrada',luz:'luna',luces:1,puerta:1,cartel:1,gente:D=>filas7(D,{n:80,sem:21,x0:-100,x1:2020,y0:820,y1:1130,s0:1.2,s1:2.1,farol:1,luces:0,mojado:1,mira:[960,-900],animo:'susto'})}),[640,440,900],[660,360,800],[.15,'roce',{dur:.3,g:.6}]) }
  { const t=en(0,'En lo alto',-.05); Q(t,()=>c18_iris(E,0),[560,470,1080],[720,20,900],[.2,'viento',{dur:1.6,g:.4}]) }
  { const t=en(0,'con la cabeza apoyada',-.05); Q(t,(u,k)=>palancaC7({k:.3+.12*k}),[300,130,1400],[420,210,1160],[.5,'crujido',{dur:.5,g:.6}]) }
  { const t=en(0,'y es Iris',-.05); Q(t,u=>bocaC7({quien:'iris',punt:17,ojos:{animo:['normal','risa',sv2(u*1.4-.5)],my:.4,habla:u>1?1:0}}),[330,190,1260],[440,260,1040],[.7,'risa',{g:.35}]) }
  { const t=en(0,'las buenas noches',-.05); Q(t,(u,k)=>palancaC7({k:.45+.5*sv2(u/.95)}),[420,210,1160],[520,280,960],[.5,'crujido',{dur:.3,g:.7}],[.86,'interruptor',{g:1}]) }
  { const t=en(0,'y la feria entera',-.05), z=en(0,'desaparece',.15); Q(t,u=>arriba7({...E,luz:'luna',luces:1,sinVelas:1,gente7:c18_GENTE,apaga:sv2((tt-t)/(z-t)),post:()=>c18_sombra(Math.floor(1+(tt-t)/.56)/8+.04*sv2(((tt-t)/.56%1)*6))}),[0,0,5000],[700,160,3700],[.1,'interruptor',{g:.9}],[.7,'interruptor',{g:.9}],[1.3,'interruptor',{g:.9}],[1.9,'interruptor',{g:.9}],[2.4,'interruptor',{g:.9}]);
    N(z,()=>calle7({...E,luz:'negro',cam:'fondo'}),[0,0,1920],[60,34,1800],[960,540,20],[0,'interruptor',{g:1}]) }

  // ── p1 · una oscuridad tan buena
  { const t=ini(1,-.1); N(t,u=>bocaC7({punt:39,luz:'negro',ojos:{animo:['susto','risa',sv2(u-.8)],mx:.6*Math.sin(u*1.3),my:-.3}}),[470,265,980],[600,345,720],[960,560,620],[.9,'respira',{dur:.8,g:.7}]); R(t+.3,en(1,'Entonces notas',0),'A OSCURAS',4,39) }
  { const t=en(1,'en la que no se',-.05); N(t,()=>calle7({...E,luz:'negro',cam:'canal',gotea:1}),[330,300,1260],[440,360,1040],[960,620,760],[.4,'gota',{g:.9}],[1,'gota',{g:.6}],[1.5,'gota',{g:.8}],[2.1,'gota',{g:.6}]) }
  { const t=en(1,'La punta de la',-.05), z=en(1,'y después resbala',-.05); N(t,()=>agujaC7({quien:'nico',luz:'negro',k:.33,ojos:{animo:'susto'}}),[330,190,1260],[500,290,900],[960,520,760],[.8,'latido',{n:1,g:.6}]);
    N(z,(u,k)=>agujaC7({quien:'nico',luz:'negro',resbala:1,k:.33+.6*sv2(k*1.1)}),[420,230,1080],[330,230,1260],[960,540,800],[.3,'roce',{dur:.4,g:.8}]) }
  { const t=en(1,'y la oyes caer',-.05); N(t,u=>c18_cae(u),[200,112,1520],[330,300,1260],[1000,800,900],[.5,'metal',{g:1}],[.95,'metal',{g:.7}],[1.25,'metal',{g:.5}],[1.45,'metal',{g:.4}],[1.6,'metal',{dur:.9,g:.3}]) }
  { const t=en(1,'Alargas la mano',-.05); N(t,u=>c18_mano(1-sv2(u/1.6)),[330,190,1260],[440,250,1040],[960,560,800],[.3,'roce',{dur:.9,g:.7}],[1.5,'crujido',{dur:.3,g:.4}]) }
  { const t=en(1,'y donde estaba',-.05), z=en(1,'y dentro del abrigo',-.05); N(t,(u,k)=>abrigoC7({luz:'negro',k:.06+.36*sv2(k*1.3)}),[260,150,1400],[420,230,1180],[1050,620,900],[.8,'blando',{g:.5}],[1.1,'gota',{g:.6}]);
    N(z,(u,k)=>abrigoC7({luz:'negro',k:.42+.58*c01(u/2.2)}),[460,160,1240],[330,190,1400],[1150,620,980],[.3,'roce',{dur:.4,g:.9}],[1.5,'blando',{g:1}],[1.9,'metal',{g:.3}]) }
  { const t=en(1,'Entonces notas',-.05), z=en(1,'y luego la',-.05), y=en(1,'y la siguiente',-.05), x=en(1,'como cuando te',-.05);
    N(t,(u,k)=>bocaC7({luz:'negro',punt:39,k:1-sv2((k-.45)*2),ojos:{animo:['susto','risa',sv2(k*2-1)],my:-.2}}),[560,320,800],[660,375,600],[960,560,560],[1.2,'pop',{g:.7}],[1.4,'roce',{dur:.3,g:.6}]);
    N(z,(u,k)=>bocaC7({luz:'negro',punt:38,k:1-sv2(u*1.6-.2),ojos:{animo:'risa'}}),[600,345,720],[560,320,800],[960,560,600],[.35,'pop',{g:.8}]);
    N(y,(u,k)=>{ NC(D=>filas7(D,{n:60,x0:-60,x1:1980,y0:640,y1:1040,s0:.46,s1:1.48,farol:1,luces:0,mojado:1,ralo:.3})); porBoca(()=>{},Math.max(14,Math.round(37-u*13)),{floja:.3}) },[200,112,1520],[330,190,1260],[960,560,900],...[.1,.24,.38,.5,.62,.74,.86,.98,1.1,1.22,1.34,1.46].map((d,i)=>[d,'pop',{g:.8-i*.03}]));
    N(x,(u,k)=>bocaC7({luz:'negro',punt:Math.max(0,Math.round(16-u*8)),floja:.5,ojos:{animo:u>2.1?'risa':'sueno',my:.1}}),[360,210,1200],[230,130,1460],[960,560,900],...[.1,.3,.5,.7,.9,1.1,1.3,1.5,1.7,1.9].map((d,i)=>[d,'pop',{g:.7-i*.03}]),[2.3,'respira',{dur:1.2,g:1}]); R(x+2.1,fin(1,.3),'A OSCURAS',4,0) }

  // ── p2 · alguien canta, y canta fatal
  { const t=ini(2,-.1); N(t,()=>NC(D=>filas7(D,{n:60,x0:-60,x1:1980,y0:660,y1:1040,s0:.5,s1:1.48,farol:1,luces:0,mojado:1,ralo:.3,animo:'duda',cuenta:1,mira:[960+700*Math.sin(tt*.9),800]})),[330,330,1260],[500,420,1000],[960,760,900],[.1,'pasos',{dur:1.6,lejos:.5,g:.7}],[1,'respira',{dur:.4,g:.4}]) }
  { const t=en(2,'preguntando qué hora',-.05); N(t,()=>NC(D=>{ pub7(D,3,760,1230,2.6,{animo:'duda',habla:1,mx:.8,farol:1,mojado:1}); pub7(D,8,1210,1230,2.6,{animo:'duda',mx:-.8,farol:1,mojado:1}) }),[400,330,1160],[500,390,960],[980,700,760],[.4,'tos',{g:.4}],[1.1,'roce',{dur:.3,g:.4}]) }
  { const t=en(2,'y alguien se echa',-.05); N(t,()=>NC(D=>pub7(D,'verde',960,1330,3.1,{animo:'llora',mojado:1,farol:1,my:.5})),[460,300,1000],[540,350,840],[960,620,620],[.3,'respira',{dur:.5,g:.8}],[.9,'respira',{dur:.5,g:.7}]) }
  { const t=en(2,'Más allá',-.05); N(t,()=>caseta7({...E,luz:'negro',cam:'frente',cuelgan:[],arriba:['foca','pinguino','cos8','cos9','cos10','cos4']}),[-100,-60,2120],[200,20,1620],[960,420,1900],[.5,'tararea',{dur:1.6,lejos:.6}]) }
  { const t=en(2,'y canta fatal',-.05); N(t,()=>NC(D=>gen(D,'marina',960,1420,3.4,{canta:1,animo:['risa','llora',.3],incl:6*sn(2)})),[440,260,1040],[540,330,840],[960,600,640],[.05,'tararea',{dur:1.5,lejos:.1,g:1}]) }
  { const t=en(2,'y piensas en la',-.05); N(t,(u,k)=>NC(D=>traje7(D,'foca',960,1240,2.9,{cosido:Math.round(40*(1-sv2(k*1.3-.15))),ojos:{animo:'risa'},tiembla:.15})),[460,300,1000],[560,420,800],[960,640,640],...[.3,.5,.7,.9,1.1,1.3].map(d=>[d,'pop',{g:.6}])) }
  { const t=en(2,'porque los cosidos',-.05); N(t,(u,k)=>NC(D=>['pinguino','cos3','cos4','cos6'].forEach((q,i)=>traje7(D,q,480+i*320,1010+(i%2)*40,1.75,{cosido:Math.round(40*(1-sv2(u*.9-i*.22))),ojos:{animo:['susto','risa',sv2(u-i*.2)]},tiembla:.2}))),[260,250,1400],[330,330,1260],[960,740,900],...[.2,.4,.55,.7,.85,1,1.2,1.4].map(d=>[d,'pop',{g:.55}])) }
  { const t=en(2,'Te llevas las',-.05), z=en(2,'y baja sin',-.05); N(t,(u,k)=>cremC7({luz:'negro',baja:1,k:.04*k}),[330,0,1260],[540,20,840],[960,260,800],[.4,'roce',{dur:.5,g:.7}],[1.5,'metal',{g:.5}]);
    N(z,(u,k)=>cremC7({luz:'negro',baja:1,k:.04+.96*c01(u/1.5)}),[330,0,1260],[330,330,1260],[960,600,900],[.1,'raya',{dur:1.4,g:1}]) }
  { const t=en(2,'Sales por detrás',-.05); N(t,(u,k)=>NC(D=>{ const q=sv2(u/1.9); traje7(D,'nico',1180,1040,2.1*(1-.05*q),{punt:0,vacia:1,pose:'espalda',crem:0,inclina:14*q,cab:10*q}); gen(D,'nico',li(1120,760,q),1050,2.33,{animo:['cansado','ternura',q],paso:u*6*(1-q)}) }),[500,330,1260],[330,250,1260],[900,660,840],[.3,'roce',{dur:1.2,g:.9}],[2,'respira',{dur:.9,g:1}]) }
  { const t=en(2,'y lo primero',-.05); N(t,u=>NC(D=>c18_rasca(D,u)),[420,120,1080],[560,160,800],[960,440,620],[.6,'roce',{dur:.2,g:.8}],[.9,'roce',{dur:.2,g:.8}],[1.2,'roce',{dur:.2,g:.8}],[1.5,'roce',{dur:.2,g:.8}],[2,'risa',{g:.3}]) }
  { const t=en(2,'y lo segundo',-.05); N(t,u=>NC(D=>{ c18_grita(D,960,u); c18_nombres(D,u) }),[500,200,920],[240,60,1440],[960,480,1500],[.3,'respira',{dur:.3,g:.7}],[.9,'whoosh',{g:.3}]) }

  // ── p3 · los nombres
  { const t=ini(3,-.1); N(t,()=>tiovivo7({...E,luz:'negro',cam:'poste',baja:1,gira:0,gente:D=>{ c18_velo(); gen(D,'iris',1040,1010,1.5,{sentado:'suelo',animo:'sonrie',habla:1,my:-.4,mx:-.6}) }}),[560,330,1200],[700,540,760],[1040,760,1000],[.3,'gota',{g:.5}],[.9,'risa',{g:.25}]) }
  { const t=en(3,'y contesta Nora',-.05); N(t,u=>calle7({...E,luz:'negro',cam:'fondo',gente:D=>{ c18_velo(); fig(D,'nora',560+u*130,1040,2.1,{...POSE.andar(u*5),m1:[150,-225+14*Math.sin(u*5)],mano1:'abierta',animo:'duda',habla:1}) }}),[130,200,1360],[300,240,1260],[820,660,800],[.2,'blando',{g:.5}],[.8,'blando',{g:.5}]) }
  { const t=en(3,'que te encuentra',-.05), z=en(3,'porque es la segunda',-.05); const G=(D,q)=>{ gen(D,'nico',1160,1180,2.7,{animo:'ternura',mx:-.8,lid:.2,...(q?{}:{})}); fig(D,'nora',820,1180,2.7,{...POSE.andar(.4),p1:[14,0],p2:[-14,0],m1:aMano('nora',820,1180,2.7,1082+8*sn(3),622+12*sn(2.3),1),mano1:'abierta',animo:'ternura'}) };
    N(t,()=>NC(D=>G(D)),[330,220,1260],[480,270,1000],[1000,540,720],[.4,'roce',{dur:.4,g:.5}],[1.2,'roce',{dur:.4,g:.5}]);
    N(z,()=>NC(D=>G(D,1)),[700,330,760],[760,350,640],[1080,520,560],[.5,'respira',{dur:.5,g:.5}],[1.6,'latido',{n:1,g:.5}]) }
  { const t=en(3,'Contesta Tim',-.05), z=en(3,'y después, un poco',-.05), y=en(3,'que dice que',-.05), x=en(3,'y se oye a los',-.05);
    const PU=(D,o)=>{ traje7(D,'pulpo',960,1010,2.3,{tim:o.a,beto:o.b,ojos:{animo:'risa',habla:o.h?0:1},ojosB:{animo:'cansado',habla:o.h?1:0},ten:'solos',tiembla:.1}) };
    N(t,(u,k)=>catarata7({...E,luz:'negro',cam:'valvula',hueco:0,gira:20,gente:D=>{ c18_velo(); PU(D,{a:Math.round(20*(1-k)),b:40}) }}),[500,200,980],[820,400,620],[1060,560,620],[.3,'pop',{g:.6}],[.6,'pop',{g:.6}]);
    N(z,(u,k)=>catarata7({...E,luz:'negro',cam:'valvula',hueco:0,gira:20,gente:D=>{ c18_velo(); PU(D,{a:0,b:Math.round(40*(1-sv2(k*1.6))),h:1}) }}),[620,420,620],[560,380,700],[870,560,560],[.2,'pop',{g:.7}],[.4,'pop',{g:.7}],[.6,'pop',{g:.7}],[1,'tos',{g:.6}]);
    N(y,()=>NC(D=>gen(D,'beto',960,1420,3.4,{animo:'cansado',habla:1,desp:1,mx:.4})),[460,280,1000],[560,340,800],[960,600,620],[.9,'tos',{g:.5}]);
    N(x,(u,k)=>NC(D=>c18_caen(D,u)),[330,260,1260],[420,420,1080],[960,800,760],[.7,'blando',{g:1}],[1,'blando',{g:1}],[1.5,'risa',{g:.35}]) }
  { const t=en(3,'Gritas el nombre',-.05), z=en(3,'esperas',-.12), y=en(3,'y lo vuelves',.14);
    N(t,u=>NC(D=>{ c18_grita(D,760,u); if(u>.5)D.t(1060,300,190*(.7+.3*sv2(u*3-1.5)),'¡Gael!',D.T,-5) }),[330,120,1300],[260,80,1400],[900,460,1400],[.5,'whoosh',{g:.3}]);
    N(z,()=>NC(D=>gen(D,'nico',960,930,1.1,{animo:'duda',mx:Math.sin(tt*1.1)})),[330,180,1260],[240,130,1440],[960,760,640],[.5,'gota',{g:.6}]);
    N(y,u=>NC(D=>{ c18_grita(D,760,u,3.2,1380); if(u>.4)D.t(1010,330,140,'¡Gael!',D.T,-5) }),[380,170,1100],[430,200,1020],[930,460,1100],[.4,'whoosh',{g:.3}]) }
  { const t=en(3,'A tu lado',-.05), z=en(3,'una voz de viejo',-.05), y=en(3,'y después dice',-.05), x=en(3,'que entonces se',-.05); const G=(o,q)=>NC(D=>{ gen(D,'nico',640,1180,2.7,{animo:'duda',...o}); c18_parpados(D,q) });
    N(t,u=>G({mx:.9*sv2(u-.6),animo:['cansado','duda',sv2(u-.5)]},0),[130,180,1360],[240,200,1240],[720,560,700],[.9,'latido',{n:1,g:.7}]);
    N(z,u=>G({mx:.95,animo:'susto'},sv2(u-.5)),[360,200,1260],[560,260,1040],[1000,540,800],[.4,'crujido',{dur:.5,g:.4}],[2,'latido',{n:1,g:.6}]);
    N(y,u=>G({mx:.95,animo:['susto','ternura',sv2(u*.8-.6)]},.0),[300,260,800],[360,300,660],[650,520,520],[.8,'respira',{dur:.7,g:.5}]);
    N(x,u=>G({mx:.9,animo:'ternura'},.9*(1-sv2(u/1.9-.2))),[560,260,1040],[460,200,1300],[1060,540,820],[1.7,'blando',{lejos:.5,g:.5}],[2.4,'gota',{g:.6}],[3.3,'gota',{g:.5}]) }
});
// ── lo de este capítulo ──
const c18_portada=D=>{ D.gros=.9; D.sec=null; D.p('M1180 250H1640V850H1180z','#2b2a33',10); D.l('M1230 300H1590V800H1230z',5,'#f0e6cc'); D.p('M1380 480H1440V700H1380z','#0f0e14',6); D.v('M1392 690L1376 820Q1410 842 1444 820L1428 690z','#b3261e',7,4,4); escribe(D,1120,940,84,'clac','#b3261e',-5,1.4,.15) };
// a oscuras, con los contornos subidos para que se lean en el móvil
// la feria, detrás, se va borrando: cada vez queda menos
const c18_velo=()=>{ C.save(); C.globalAlpha*=li(.5,.93,c01((tt-60)/62)); C.fillStyle='#07060c'; C.fillRect(V[0]-200,V[1]-200,V[2]+400,V[3]+400); C.restore() };
const c18_neg=(fn,foco)=>{ negro(fn,{foco}); C.save(); C.setTransform(1,0,0,1,0,0); C.globalCompositeOperation='lighter'; C.globalAlpha=.85; C.drawImage(C.canvas,0,0); C.restore() };
// el agua cayendo en medio de la gente
const c18_agua=(D,k)=>{ if(k<.02)return; const Y=li(200,1100,k*k); C.save(); C.globalAlpha*=.82; D.f(`M850 180H1070L${c18_n(1180+14*sn(7))} ${c18_n(Y)}H${c18_n(740+14*sn(6))}z`,'#4f8ea3'); C.restore(); for(const z of[-1,1])D.l(`M${960+z*110} 180L${c18_n(960+z*(220+14*sn(7)))} ${c18_n(Y)}`,9,'#dff2f6'); for(let i=0;i<14;i++){ const q=(tt*2.4+i*.173)%1,x=870+i*15,d=(x-960)*.8; D.l(`M${c18_n(x+d*q)} ${c18_n(190+q*q*(Y-260))}v${c18_n(50+90*q)}`,i%3?6:10,i%2?'#dff2f6':'#86bccb') } if(k>.9)for(let i=0;i<26;i++){ const q=(tt*1.7+i*.137)%1,a=-Math.PI*(.08+.84*((i*.618)%1)),r=q*620; D.v(el(c18_n(960+Math.cos(a)*r*1.3),c18_n(1000+Math.sin(a)*r*.9+q*q*420),c18_n(13*(1-q)+4),c18_n(17*(1-q)+4)),'#bfe2ec',4,3,3) } };
// un libro enorme que se cierra
const c18_libro=(D,k)=>{ const T=D.T,R='#b3261e'; D.gros=.9; D.sec=null; const a=sv2(k*k*1.02)*90,c=Math.cos(a*Math.PI/90); D.p('M960 820H1660L1700 870H960z','#7a4a3a',8); D.p('M960 800H1640V360H960z','#f3ead2',8); for(let i=0;i<8;i++)D.l(`M1010 ${410+i*46}H${1590-(i*67)%160}`,4,T); D.l('M960 812H1650M960 826H1660M960 840H1676',4,T); const X=960-680*c,Y=-150*Math.sin(a*Math.PI/90); D.p(`M960 800L${c18_n(X)} ${c18_n(800+Y*.6)}V${c18_n(360+Y)}L960 360z`,c>0?'#f3ead2':'#8a3a30',8); if(c>0)for(let i=0;i<8;i++){ const q=i/8; D.l(`M${c18_n(li(960,X,.08))} ${c18_n(410+i*46+Y*.05)}L${c18_n(li(960,X,.85))} ${c18_n(410+i*46+Y*(1-.4*q)*.85)}`,4,T) } else D.t((960+X)/2-170*-c,600+Y*.6,96*Math.max(.2,-c),'FERIA','#f0e6cc'); if(k>=1){ for(const [x,y,u,v] of[[880,900,-90,60],[1000,930,-20,80],[1300,940,0,84],[1600,930,40,76],[1740,860,90,40],[900,330,-80,-50],[1720,330,80,-50]])D.l(`M${x} ${y}l${u} ${v}`,9,R) } for(const [x,y,s] of[[520,960,1],[1400,960,.8],[300,900,.8]]){ D.p(`M${x-30*s} ${y}h${60*s}v${-84*s}h${-60*s}z`,'#f6e2a8',6); if(k<.98){ D.p(`M${x} ${y-130*s}Q${x+22*s} ${y-98*s} ${x} ${y-88*s}Q${x-22*s} ${y-98*s} ${x} ${y-130*s}z`,'#e8a53c',5) } else D.l(`M${x} ${y-92*s}q${14*s} ${-26*s} 0 ${-50*s}t0 ${-46*s}`,5,'#8a8078') } };
const c18_sombra=k=>{ const y=li(2700,500,c01(k)),g=C.createLinearGradient(0,y-160,0,y+220); g.addColorStop(0,'rgba(7,6,12,0)'); g.addColorStop(1,'rgba(7,6,12,.9)'); C.save(); C.fillStyle=g; C.fillRect(V[0]-200,V[1]-200,V[2]+400,V[3]+400); C.restore() };
const c18_iris=(E,b)=>tiovivo7({...E,cam:'poste',gira:0,luz:'luna',luces:1,baja:b,gente:D=>{ c18_som(D,1010,1010,1.3,90); traje7(D,'iris',1010,1010,1.3,{...E,alza:1,mira:1,ojos:{animo:'risa',my:.3}}) }});
const c18_GENTE=[...Array(60)].map((_,i)=>[2500+((i*97)%360)-180,1900+((i*53)%420),i]).sort((a,b)=>a[1]-b[1]);
// la aguja cae, rebota y rueda por las tablas
const c18_cae=u=>{ const D=c18_D(); for(let i=0;i<7;i++){ const y=640+i*i*9+i*34; D.l(`M-200 ${y}H2120`,5) ; for(let j=0;j<5;j++)D.l(`M${(j*433+i*197)%2100} ${y}v${34+i*18}`,3) } const B=[[0,.5,0,700],[.5,.95,190,0],[.95,1.25,90,0],[1.25,1.45,40,0],[1.45,1.6,16,0]]; let y=860,a=8; if(u<.5){ const q=u/.5; y=li(-160,860,q*q); a=-62+20*q } else for(const [p,q,h] of B.slice(1))if(u>=p&&u<q){ const z=(u-p)/(q-p); y=860-h*4*z*(1-z); a=8-h*.22*Math.sin(z*Math.PI) } const x=880+Math.min(u,2.2)*70; if(u>=1.6)a=8+2.5*Math.sin(u*30)*Math.exp(-(u-1.6)*2.4); D.g(`translate(${c18_n(x)} ${c18_n(y)}) rotate(${c18_n(a)})`,()=>{ D.v('M-330 0L300 -18Q338 -16 338 0Q338 16 300 18z','#ccc',8); D.v(el(300,0,17,7),'#111',5); D.l('M-250 -2L240 -10',3); D.l('M300 0Q400 60 470 -10T640 30',6) }); for(const [p,,h] of B.slice(1)){ const q=(u-p)/.4; if(q>0&&q<1)for(const s of[-1,1])D.l(`M${c18_n(x+s*(60+q*150))} ${c18_n(880)}q${s*30} ${-20-h*.1} ${s*60} 0`,6) } };
// su mano, que sale del guante
const c18_mano=k=>{ const D=c18_D(); dentro7(D,'mano',960,1080,4.6,{k,tiembla:.3*k}) };
const c18_rasca=(D,u)=>{ const k=sv2(u*1.8-.3),x=960,y=1180,s=2.7,X=li(1120,992,k)+9*Math.sin(u*22)*k,Y=li(900,578,k)+5*Math.cos(u*22)*k; gen(D,'nico',x,y,s,{animo:['ternura','risa',k],incl:5*k,mano2:k>.5?'senala':'abierta',br:[undefined,aBr('nico',x,y,s,X,Y,1,.6)]}) };
const c18_grita=(D,x,u,s=2.5,y=1140)=>gen(D,'nico',x,y,s,{animo:'susto',grita:sv2(u*3-.9)*(.85+.15*Math.sin(u*9)),my:-.5,br:[[118,64,.3],[62,64,.3]]});
const c18_nombres=(D,u)=>[['¡Iris!',400,360,-8,.5],['¡Nora!',1210,330,6,.8],['¡Tim!',400,620,-4,1.05],['¡Beto!',1230,620,5,1.3],['¡Gael!',800,210,-2,1.55]].forEach(([s,x,y,a,d])=>{ const k=sv2((u-d)*5); if(k>.02)D.t(x,y,150*(.6+.4*k),s,D.T,a) });
// los dos hermanos salen del traje y se caen al suelo
const c18_caen=(D,u)=>{ traje7(D,'pulpo',960,900,2,{tim:0,beto:0,vacia:1,ten:'solos'}); [['beto',700,-1,.0],['tim',1230,1,.3]].forEach(([q,x,s,d])=>{ const k=c01((u-d-.1)/.65),j=u-d-.75; if(k<1)gen(D,q,li(960+s*70,x,k),li(880,1030,k*k)-130*Math.sin(k*Math.PI),2,{animo:'susto',incl:s*16*k,br:[[-125,70,.3],[-55,70,.3]]}); else gen(D,q,x,1030+(j<.25?10*Math.sin(j*12.5):0),2,{sentado:'suelo',animo:['susto','risa',sv2(j*3)],mx:-s*.7}) }) };
// dos párpados cerrados, en lo negro: puede que no haya nadie
const c18_parpados=(D,q)=>{ if(q<.02)return; C.save(); C.globalAlpha*=q*.8; const y=500+4*sn(1.3); for(const x of[1290,1410]){ D.l(`M${x-34} ${c18_n(y)}Q${x} ${c18_n(y+22)} ${x+34} ${c18_n(y)}`,8); D.l(`M${x-40} ${c18_n(y-44)}Q${x} ${c18_n(y-62)} ${x+38} ${c18_n(y-46)}`,5); D.l(`M${x-24} ${c18_n(y+40)}q24 10 48 0`,3) } C.restore() };
const c18_D=()=>Pintor('color'), c18_n=v=>v.toFixed(1), c18_som=(D,x,y,s,w=70)=>D.brillo(el(x,y+2,w*s,9*s),'#120a20',.5);
// por la boca con treinta y ocho: el agujero que queda, a tamaño de móvil (z lo acerca)
const c18_boca=(fn,n,z=2.1,o)=>{ fn(); const v=V,[x,y,w,h]=v; V=[x+w/2-w*z/2,y+h/2-h*z/2,w*z,h*z]; try{porBoca(()=>{},n,o)}finally{V=v} };
// la rueda, otra vez, por delante de quien va detrás
const c18_rueda=(D,g)=>D.g(`translate(960 520) rotate(${c18_n(g)})`,()=>{ for(let i=0;i<8;i++)D.g(`rotate(${i*45})`,()=>{ D.v('M-13 -40L-10 -282Q-18 -296 0 -304Q18 -296 10 -282L13 -40z','#a8503a',7,6,0); D.l('M-3 -70V-180',3,'#d08a68'); D.f('M-10 -240l14 -6l4 20l-16 4z','#6a3a30') }); D.l(el(0,0,210,210),44); D.l(el(0,0,210,210),30,'#a8503a'); D.l('M-196 -40A200 200 0 0 1 -60 -192',6,'#d89a78'); for(let i=0;i<8;i++)D.g(`rotate(${i*45+22})`,()=>D.f('M-16 -222l22 -2l10 22l-28 4z','#7a3f30')); D.v(el(0,0,50,50),'#8a4030',7,9,8); D.v('M24 0L12 21L-12 21L-24 0L-12 -21L12 -21z','#5a5c6c',5,4,4) });
// los cuatro y sus ocho manos. g: grados de la rueda · f 0–1 fuerza
const c18_ocho=(D,E,g,f=0,o={})=>{ const R=(i,r=262)=>{ const [x,y]=RUEDA7(g,i,r); return [x,y] }, t=f*sn(23)*3, an=f>.3?'aprieta':'normal';
  if(o.pulpo!==0)traje7(D,'pulpo',960+t,600,1.7,{...E,ten:undefined,ojos:{animo:an,mx:.5,my:.5},t1:R(7),t2:[690,640],t3:[770,690],t4:R(1),t5:R(0),t6:R(4),abs:1,agarra:1,tiembla:f*.5,...o.p});
  c18_rueda(D,g);
  if(o.pulpo!==0)for(const i of[7,0,1,4])D.g(`translate(${R(i,258).map(c18_n).join(' ')}) rotate(${c18_n(g+45*i)})`,()=>{ for(let j=0;j<3;j++){ D.v(`M-25 ${j*17-20}Q0 ${j*17-32} 25 ${j*17-14}Q28 ${j*17+1} 18 ${j*17+3}Q0 ${j*17-10} -20 ${j*17+1}Q-30 ${j*17-6} -25 ${j*17-20}z`,i===7?'#6a3a78':'#5c2f6a',5,4,4) } });
  const hilo=r=>{ if(o.hilo!==0)for(const [x,y] of[r.mano1,r.mano2])for(let j=0;j<4;j++)D.l(`M${c18_n(x-4+j*9)} ${c18_n(y-26)}q${j%2?9:5} 26 -2 52`,4.5,'#bcd8d4') };
  if(o.nora!==0){ c18_som(D,520,1016,1.8); traje7(D,'nora',520-t,1016,1.8,{...E,mano:R(5,236),mano2:R(6,236),abs:1,delante1:0,delante2:0,agarra:1,inclina:-6*f,ojos:{animo:an,mx:.7},tiembla:f*.5,...o.n}) }
  if(o.nico!==0){ c18_som(D,1440,1040,1.9); hilo(traje7(D,'nico',1440+t,1040,1.9,{...E,mano:R(2,236),mano2:R(3,236),abs:1,delante1:1,delante2:1,agarra:1,inclina:6*f,ojos:{animo:an,mx:-.8},tiembla:f*.6,...o.m})) } o.post?.(D) };
const c18_valvula=(E,g,f,o={})=>catarata7({...E,cam:'valvula',hueco:1,velas7:0,gira:g,...o.c,gente:D=>c18_ocho(D,E,g,f,o)});
// por el hueco de la compuerta: la calle muy abajo, entre las tablas
const c18_hueco=(E,fn,o={})=>{ const D=c18_D(); D.f('M-300 -300H2220V1400H-300z','#5c4650'); for(let i=0;i<13;i++){ const y=-60+i*100,q=(y-540)*1.1+540; D.f(`M-300 ${y}H2220V${y+94}H-300z`,i%2?'#6b5058':'#62495a'); D.l(`M-300 ${y+97}H2220`,6,'#2b1c2c'); for(let j=0;j<6;j++){ const x=(j*397+i*211)%2300-150; D.l(`M${x} ${y}v94`,5,'#2b1c2c'); D.l(`M${x+40} ${y+30}q90 ${i%3*8-8} 190 4`,3,'#4a3542'); D.k(x+14,y+24,4,4,'#2b1c2c') } } D.brillo(el(1210,760,210,52),'#7f8fc0',.35); fn(D);
  luz([[0,'#fff0cf'],[.45,'#c79a86'],[.8,'#5b4470'],[1,'#2c2148']],960,o.ly??560,980);
  const W='#5b4050'; D.v('M-400 -400H2320V1500H-400z M300 70L170 1010H1750L1620 70z',W,10,0,0); D.clip('M-400 -400H2320V1500H-400z M300 70L170 1010H1750L1620 70z',()=>{ for(let i=0;i<12;i++){ D.l(`M-400 ${-60+i*110}H${300-i*13}M${1620+i*13} ${-60+i*110}H2320`,6,'#2b1c2c'); D.l(`M-300 ${-10+i*110}q200 ${i%3*8-8} 420 4M${1760} ${-20+i*110}q160 ${8-i%3*8} 420 0`,3,'#3c2838') } D.l('M120 -400L0 1500M1800 -400L1920 1500',60); D.l('M120 -400L0 1500M1800 -400L1920 1500',46,'#6f5160') }); D.l('M300 70L170 1010H1750L1620 70z',30,'#1c1220'); D.l('M290 58L156 1024H1764L1630 58z',12,'#8a6658'); for(let i=0;i<5;i++){ const k=(tt*.9+i*.37)%1,x=430+i*265; D.l(`M${x} ${80+k*k*700}v${10+k*26}`,6,'#bfe0ee') } };

// él, encogido dentro del forro, con la rueda detrás
const c18_forro=(E,o)=>catarata7({...E,cam:'valvula',hueco:0,gira:15,gente:D=>dentro7(D,'nico',960,1010,2.4,{punt:E.punt,tel:0,...o})});
