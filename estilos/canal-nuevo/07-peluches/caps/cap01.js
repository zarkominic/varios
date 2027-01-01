// 1 · Noche 1: Ochenta la noche · el papel de la panadería · la feria que apareció sola · el Guardia y el cubo · el mapache en la percha · doscientos que no hablan y dicen uno · donde había cremallera hay una costura · 0 → 5
capitulo(1, m=>{ const {P,E,en,tras,ini,fin,S,R,FIN}=m;
  const T={...E,luz:'tarde'}, F={...E,luz:'feria'}, N={...E,luz:'luna'}, PAN=(o={})=>panaderia7({...E,...o});
  P(0,portadilla('Noche 1','Ochenta la noche',0,c01_portada,64),[0,0,1920],[60,34,1800]); S(.1,'papel'); S(.5,'lapiz'); S(1.1,'lapiz',{g:.6});

  // ── p0 · el papel
  { const t=ini(0,-.1); P(t,()=>PAN({panadera:{},gente:D=>genE(D,'nico',800+5*sn(1.1),960,2.2,{zapas:1})}),[60,30,1800],[190,130,1500]); S(t+.1,'pajaros',{g:.5}); }
  { const t=en(0,'debes dos meses',-.05); P(t,hoja(D=>c01_deudas(D,t,0)),[60,34,1800],[150,84,1620]); S(t+.05,'lapiz'); S(t+.6,'lapiz') }
  { const t=en(0,'y en la puerta',-.05); P(t,()=>PAN({panadera:{},gente:D=>genE(D,'nico',800,960,2.2,{zapas:1})}),[260,120,1200],[300,210,760]); S(t+.3,'campana',{g:.35}); }
  { const t=en(0,'un papel que dice',-.05); P(t,()=>carteles7({que:'trabajo',k:0}),[0,0,1920],[150,40,1600]); S(t+.2,'papel',{g:.5}); }
  { const t=en(0,'a alguien simpático',-.05); P(t,()=>c01_simpatico(E,t),[400,110,1120],[500,160,920]); S(t+.5,'pop',{g:.35}); }
  { const t=en(0,'Pagan ochenta',-.05), z=en(0,'en efectivo',-.05); P(t,()=>carteles7({que:'trabajo',k:0}),[500,552,940],[555,590,810]); S(t+.3,'campana',{g:.4});
    P(z,()=>carteles7({que:'trabajo',k:.35+.65*c01((tt-z-.2)/1.3)}),[200,60,1500],[170,40,1580]); S(z+.55,'papel'); S(z+1,'roce',{dur:.3,g:.6}) }
  { const t=en(0,'La feria ha aparecido',-.05), z=en(0,'esta semana',-.05); P(t,()=>prado7({...E,feria:0}),[60,30,1800],[60,30,1800]); S(t+.1,'viento',{dur:1.2,g:.35});
    P(z,()=>prado7({...E}),[60,30,1800],[170,110,1580]); S(z,'boom',{g:.45}); S(z+.5,'organillo',{dur:4.4,lejos:1,g:.5}) }
  { const t=en(0,'con su noria',-.05), a=en(0,'su tiovivo',-.05); P(t,()=>noria7({...E,cam:'ancho',gira:.6}),[260,60,1400],[330,60,1260]); S(t+.1,'crujido',{dur:.5,g:.4});
    P(a,()=>calle7({...E,cam:'fondo'}),[0,20,1700],[330,60,1500]); S(a+.1,'crujido',{dur:.3,g:.3}); }
  { const t=en(0,'y nadie recuerda',-.05); P(t,()=>camiones7({...N,faros:1,motor:1}),[60,30,1800],[330,150,1480]); S(t+.1,'retumbo',{dur:2.4,g:.3}); }
  { const t=en(0,'Tú tampoco lo',-.05); P(t,()=>prado7({...E,gente:D=>c01_anda(D,'nico',520+(tt-t)*116,965,1.9,t,{zapas:1,animo:'sonrie'})}),[60,160,1400],[300,210,1400]); for(let i=0;i<2;i++)S(t+.2+i*.7,'pasos',{dur:.2,g:.35}) }
  { const t=en(0,'porque con ochenta',-.05); P(t,hoja(D=>c01_platos(D,t)),[60,34,1800],[130,74,1660]); S(t+.05,'lapiz'); S(t+1.7,'lapiz') }

  // ── p1 · el Guardia
  { const t=ini(1,-.1); P(t,()=>c01_recibe(T,t),[330,250,1260],[470,350,980]); S(t+.3,'pasos',{dur:.6,g:.4}); S(t+.5,'organillo',{dur:6,lejos:.9,g:.4}); R(t+.25,t+5.9,'LA ENTRADA',undefined,0) }
  { const t=en(1,'un señor mayor',-.05), z=en(1,'y una sonrisa',-.05); P(t,()=>c01_guardia(T,{habla:.35}),[330,90,1260],[400,130,1120]); S(t+.5,'pop',{g:.3}); P(z,()=>c01_guardia(T,{}),[620,250,680],[690,315,540]); }
  { const t=en(1,'que te trae un cacao',-.05); P(t,()=>cacaoC7({luz:'tarde',k:.5*c01((tt-t)/.8)}),[100,50,1720],[330,150,1400]); S(t+.5,'roce',{dur:.3,g:.4}); }
  { const t=en(1,'y te lleva del codo',-.05); P(t,()=>c01_codo(T,t,1560),[1240,350,1160],[1590,400,1060]); for(let i=0;i<3;i++)S(t+.3+i*.95,'pasos',{dur:.2,g:.45}) }
  { const t=en(1,'con los ojos cerrados',-.05); P(t,()=>c01_codo(T,t-3,1560),[1700,430,620],[1800,436,600]); S(t+.4,'pop',{g:.3}); }
  { const t=en(1,'Te explica que los',-.05); P(t,()=>c01_fondo(T,t),[330,190,1260],[420,250,1080]); for(let i=0;i<2;i++)S(t+.3+i*.8,'pasos',{dur:.2,g:.3}) }
  { const t=en(1,'pero que la feria',-.05); P(t,hoja(D=>c01_mapa(D,t)),[60,34,1800],[170,96,1620]); S(t+.12,'lapiz'); S(t+1.3,'raya',{dur:.7,g:.5}); S(t+2.2,'lapiz',{g:.6}) }
  { const t=en(1,'porque esquiva un cubo',-.35); P(t,()=>c01_cubo(T,t),[1980,424,1060],[2130,434,1040]); S(t+.4,'pasos',{dur:.2,g:.5}); S(t+1.05,'metal',{g:.55}); }
  { const t=en(1,'En el vestuario',-.05); P(t,()=>vestuario7({...T,gente:D=>c01_anda(D,'nico',Math.max(1060,1400-(tt-t)*150),1035,2.33,t,{zapas:1,mira:-1,...(tt-t>2.25?{animo:'duda'}:{})},tt-t>2.25)}),[60,34,1800],[180,90,1560]); S(t+.1,'puerta',{dur:.4,g:.5}); R(t+.2,t+5.4,'EL VESTUARIO',undefined,0) }
  { const t=en(1,'más alto que',-.05); S(t+.3,'crujido',{dur:.5,g:.4}) }
  { const t=en(1,'con un botón amarillo',-.05), z=en(1,'y en el otro',-.05); P(t,()=>c01_maca(T),[330,80,1260],[330,120,900]); S(t+.5,'tic',{g:.5});
    P(z,()=>c01_maca(T),[860,150,760],[900,210,640]); S(z+.7,'roce',{dur:.5,g:.4}); S(z+2,'latido',{n:1,g:.5}) }

  // ── p2 · por dentro
  { const t=ini(2,-.1); P(t,()=>c01_huele(T,t),[420,330,820],[440,350,760]); S(t+.5,'respira',{dur:.8,g:.9}); S(t+1.6,'respira',{dur:.7,g:.7}) }
  { const t=en(2,'Metes las piernas',-.05), z=en(2,'y el Guardia te sube',-.05), y=en(2,'la cremallera',.35); P(t,()=>vestuario7({...T,mete:li(.22,.62,sv(t+.1,z))}),[130,60,1660],[230,130,1380]); S(t+.3,'roce',{dur:.5,g:.8}); S(t+1.2,'roce',{dur:.5,g:.8});
    P(z,()=>c01_sube(T,z,y),[360,230,980],[390,260,900]); S(z+.4,'roce',{dur:.4,g:.5}); P(y,()=>cremC7({luz:'tarde',k:li(.2,1,c01((tt-y)/2.1))}),[300,120,1320],[400,140,1120]); S(y+.05,'raya',{dur:1.9,g:.8}); S(y+2.1,'tic') }
  { const t=en(2,'Ves la feria por',-.05); P(t,()=>porBoca(()=>calle7({...F,cam:'fondo'}),0,{abre:sv(t+.1,t+.8)}),[60,34,1800],[200,100,1560]); S(t+.3,'organillo',{dur:6,lejos:.6,g:.7}); S(t+.1,'respira',{dur:1.8,g:.5}) }
  { const t=en(2,'con unos dientes',-.05); P(t,()=>bocaC7({punt:0,ojos:{animo:'risa',my:-.5+sv(t+1,t+1.5),mx:.3*Math.sin(tt*2)}}),[60,40,1800],[240,130,1440]); S(t+.5,'pop',{g:.35}); }
  { const t=en(2,'Alrededor de esa',-.05); P(t,()=>agujerosC7({k:.96*c01((tt-t-.3)/3.6)}),[40,60,1500],[420,90,1500]); for(let i=0;i<4;i++)S(t+.55+i*.85,'tic',{g:.45}) }
  { const t=en(2,'muy bien hechos',-.05); P(t,()=>bocaC7({punt:0,ojos:{animo:'duda',my:-.9,mx:li(-.6,.6,sv(t+.4,t+1.4))}}),[420,90,900],[620,90,900]); S(t+.4,'roce',{dur:.3,g:.3}) }
  { const t=en(2,'que ahí iría',-.05); P(t,hoja(D=>c01_agujeros(D,t)),[60,34,1800],[150,84,1620]); S(t+.05,'lapiz'); S(t+.8,'lapiz',{g:.7}); S(t+1.6,'raya',{dur:.3,g:.5}) }
  { const t=en(2,'El Guardia te dice',-.05); P(t,()=>c01_saluda(F,t),[280,110,1340],[380,170,1140]); S(t+1.9,'roce',{dur:.3,g:.4}); }
  { const t=en(2,'y que cuando se',-.05); P(t,()=>tiovivo7({...F,cam:'ancho',gira:1}),[60,34,1800],[330,190,1260]); S(t+.05,'organillo',{dur:3.2,lejos:.2}); }

  // ── p3 · doscientas personas
  { const t=ini(3,-.1); P(t,()=>calle7({...F,cam:'entrada',puerta:sv(t+.4,t+2)}),[330,170,1260],[480,290,960]); S(t+.35,'puerta',{dur:1.2,g:.8}); S(t+.1,'campana',{lejos:1,g:.5}); S(t+1.1,'crujido',{dur:.6,g:.5}) }
  { const t=en(3,'y entra el público',-.05); P(t,()=>c01_entran(F,sv2(c01((tt-t)/2.8))),[300,160,1320],[160,90,1600]); S(t+.1,'pasos',{dur:2.4,g:.7}); R(t+.2,t+5.8,'LA CACERÍA',undefined,0) }
  { const t=en(3,'cada una con su',-.05); P(t,()=>c01_tres(F,t,[[7,560,1120],[14,960,1150],[1,1380,1120]],{farol:1}),[330,420,1000],[600,420,940]); S(t+.3,'roce',{dur:.3,g:.35}); }
  { const t=en(3,'y lo primero que',-.05); P(t,()=>porBoca(()=>c01_publico(F),0),[60,60,1800],[190,140,1540]); S(t+.3,'respira',{dur:1.8,g:.5}); }
  { const t=en(3,'y que ningún niño',-.05); P(t,()=>c01_algodon(F),[3000,370,1200],[3080,440,1040]); S(t+.4,'pasos',{dur:.3,g:.25}); S(t+1.4,'latido',{n:1,g:.5}) }
  { const t=en(3,'Se colocan en silencio',-.05); P(t,()=>c01_detras(F),[60,34,1800],[200,130,1520]); S(t+.1,'pasos',{dur:1,g:.45}); }
  { const t=en(3,'te miran',-.05); S(t+.1,'latido',{n:1,g:.8}) }
  { const t=en(3,'levantas la mano',-.05), t0=en(3,'y como para eso',-.05); P(t0,()=>calle7({...F,cam:'fondo',gente:D=>traje7(D,'nico',960,1180,1.9,{pose:['quieto','saluda',sv(t,t+.45)],punt:0,ojos:{animo:'risa'}})}),[460,330,1060],[540,390,900]); S(t+.3,'roce',{dur:.3,g:.5}); }
  { const t=en(3,'Algo te pincha',-.05), z=en(3,'de los labios',-.05); P(t,()=>bocaC7({punt:1,k:.5*c01((tt-t-.2)/(z-t)),ojos:{animo:['risa','susto',sv(t+.3,t+.7)],mx:-.9*sv(t+.7,t+1)}}),[60,70,1500],[140,150,1180]); S(t+.3,'puntada');
    P(z,()=>bocaC7({punt:1,k:li(.5,1,c01((tt-z-.1)/1.2)),ojos:{animo:'susto',mx:-.9}}),[60,240,800],[0,290,640]); S(z+.3,'roce',{dur:.5,g:.5}); S(z+1.15,'tic',{g:.8}); R(z+.3,z+6.5,'LA CACERÍA',undefined,1) }
  { const t=en(3,'como cuando te',-.05); P(t,hoja(D=>c01_dedal(D,t)),[120,66,1680],[230,130,1460]); S(t+.05,'lapiz'); }
  { const t=en(3,'y las doscientas',-.05), z=en(3,'y sin levantar',-.05), y=en(3,'dicen el número',-.05), u=en(3,'uno',0); P(t,()=>c01_publico(F),[250,200,1420],[410,300,1100]); S(t+.5,'viento',{dur:1.2,g:.2}); S(t+1.3,'latido',{n:1,g:.5});
    P(z,()=>c01_tres(F,z,[[11,470,1380],[16,960,1400],[6,1450,1380]],{s:3.1,cuenta:.25*sv(z+.9,z+1.3)}),[400,260,1120],[1000,290,760]); S(z+.9,'respira',{dur:.5,g:.5});
    P(y,()=>porBoca(()=>c01_publico(F,{cuenta:pul(u-.05,.75)}),1),[180,120,1560],[330,220,1260]); S(u,'retumbo',{dur:.9,g:.35}) }

  // ── p4 · el actor buenísimo
  { const t=ini(4,-.1); P(t,()=>bocaC7({punt:1,ojos:{animo:'risa',mx:.5*Math.sin(tt*2)}}),[200,110,1520],[330,190,1260]); S(t+.3,'risa',{g:.2}); }
  { const t=en(4,'y haces un bailecito',-.05); P(t,()=>c01_baila(F,t),[200,120,1520],[330,200,1260]); S(t+.1,'blando',{g:.6}); S(t+.6,'blando',{g:.5}); S(t+1.1,'blando',{g:.6}); S(t+1.6,'blando',{g:.5}) }
  { const t=en(4,'mientras ellos',-.05), z=en(4,'dos',-.25); P(t,()=>c01_tres(F,t,[[2,470,1380],[13,960,1400],[8,1450,1380]],{s:3.1,cuenta:pul(z-.5,.5)}),[700,290,800],[940,290,760]); S(t+.5,'latido',{n:1,g:.6});
    P(z,()=>bocaC7({punt:3,k:undefined,...c01_k(1,[en(4,'dos',-.15),en(4,'tres',0)],.42),ojos:{animo:['risa','duda',sv(z+.3,z+.9)],mx:.6*Math.sin(tt*6)}}),[60,40,1800],[200,120,1520]); S(en(4,'dos',-.12),'puntada'); S(en(4,'tres',.02),'puntada'); R(z+.7,z+6.6,'LA CACERÍA',undefined,3) }
  { const t=en(4,'Entonces la gente',.1), z=en(4,'viene el Cazador',-.05); S(t+.2,'tararea',{dur:6.4,lejos:.85,nota:0}); P(t,()=>c01_publico(F,{pasillo:{x:960,w:430,k:sv(t+.3,t+1.9)}}),[200,130,1520],[330,230,1260]); S(t+.3,'pasos',{dur:1.3,g:.5});
    P(z,()=>c01_viene(F,z,770,46),[520,330,880],[570,400,780]); S(z+.4,'pasos',{dur:.25,g:.5}); S(z+1.2,'pasos',{dur:.25,g:.55}) }
  { const t=en(4,'que mide más de',-.05); P(t,hoja(D=>c01_altura(D,t)),[60,34,1800],[150,84,1620]); S(t+.05,'lapiz'); S(t+.45,'raya',{dur:.4,g:.5}) }
  { const t=en(4,'lleva un farol',-.05); P(t,()=>c01_caz(F,1160,1010,3.2),[620,440,760],[680,490,640]); S(t+.2,'metal',{g:.25}); S(t+.25,'tararea',{dur:5.2,lejos:.45,nota:4}) }
  { const t=en(4,'y en la otra una',-.05), z=en(4,'enhebrada con',-.05); P(t,()=>c01_caz(F,720,1560,3.2),[640,700,800],[740,130,800]); S(t+1.5,'brillo',{g:.5}); P(z,()=>c01_caz(F,720,1560,3.2),[880,120,540],[930,140,430]); }
  { const t=en(4,'Debajo del sombrero',-.05); P(t,()=>c01_caz(F,960,1960,4.2,{cab:6*sv(t+1,t+2)}),[330,190,1260],[620,330,700]); S(t+.9,'latido',{n:1,g:.8}); }
  { const t=en(4,'y va cantando',-.05); S(t,'tararea',{dur:3.8,lejos:.15,nota:0}); P(t,()=>porBoca(()=>c01_viene(F,t,830,46),3),[330,210,1260],[420,300,1080]); S(t+.5,'pasos',{dur:.25,g:.5}); S(t+1.6,'pasos',{dur:.25,g:.55}) }
  { const t=en(4,'sin ninguna prisa',-.05); S(t+.3,'pasos',{dur:.25,g:.8}); S(t+1,'pasos',{dur:.25,g:.8}) }
  { const t=en(4,'Piensas que es',-.05); P(t,()=>c01_aplaude(F,t),[480,330,1000],[540,360,880]); for(let i=0;i<3;i++)S(t+.3+i*.6,'blando',{g:.4}) }
  { const t=en(4,'y sales corriendo',-.05), z=en(4,'y oyes que detrás',-.05), y=en(4,'ya va por cinco',-.05), c=en(4,'cinco',0); P(t,()=>c01_corre(F,t),[1550,330,1160],[2080,330,1160],{lin:1}); S(t,'whoosh',{g:.5}); for(let i=0;i<2;i++)S(t+.25+i*.45,'blando',{g:.6});
    P(z,()=>c01_huye(F,z),[420,260,1100],[240,200,1400]); for(let i=0;i<2;i++)S(z+.3+i*.8,'blando',{g:.55}); S(z+.6,'respira',{dur:.8,g:.8});
    P(y,()=>bocaC7({...c01_k(3,[y+.05,c],.5),tiembla:.6,ojos:{animo:'susto',mx:.4*Math.sin(tt*7)}}),[60,40,1800],[330,190,1260]); S(y+.08,'puntada'); S(c+.03,'puntada'); R(c+.2,ini(5,4.2),'LA CACERÍA',undefined,5) }

  // ── p5 · la costura
  { const t=ini(5,-.1); P(t,()=>tiovivo7({...N,cam:'ancho',gira:1,para:sv(t,t+1.7),luces:1-sv(t+.9,t+1.5)}),[200,110,1520],[330,190,1260]); S(t,'organillo',{dur:1.5,lejos:.3}); S(t+1.15,'interruptor'); S(t+1.5,'crujido',{dur:.5,g:.5}) }
  { const t=en(5,'buscas al Guardia',-.05), z=en(5,'das la vuelta',-.05); P(t,()=>c01_vuelta(N,t,z),[300,150,1320],[420,250,1080]); S(t+.3,'blando',{g:.5}); S(t+.8,'blando',{g:.45}); S(z+.3,'roce',{dur:.5,g:.5}) }
  { const t=en(5,'Le oyes pasar',-.05), a=en(5,'y luego otra vez',-.05), z=en(5,'hasta que te dice',-.05), y=en(5,'que aquí no hay',-.05); P(t,()=>cremC7({luz:'luna',costura:1,k:.38*(tt<a+.1?sv2((tt-t-.3)/(a-t-.5)):sv2((tt-a-.2)/.9))}),[260,60,1400],[330,120,1260]); S(t+.35,'roce',{dur:1.1,g:.8}); S(t+1.6,'roce',{dur:1,g:.8});
    S(a+.2,'roce',{dur:.9,g:.6});
    P(z,()=>c01_guardia(N,{habla:.3}),[520,150,900],[600,210,740]); S(z+.9,'latido',{n:1,g:.7});
    P(y,()=>c01_espalda(N),[330,240,1260],[610,590,700]); S(y+.3,'boom',{g:.45}); S(y+1.2,'latido',{n:1,g:.8}) }
  { const t=en(5,'Te tocas tú',-.05), z=en(5,'y lo que encuentras',-.05); P(t,()=>c01_manazas(N,t),[440,300,1040],[520,350,880]); S(t+.3,'roce',{dur:.3,g:.6}); S(t+1.1,'roce',{dur:.3,g:.6});
    P(z,()=>cremC7({luz:'luna',costura:1,quien:'nico',k:.12+.15*c01((tt-z)/1.9)}),[420,120,1080],[520,200,880]); S(z+.2,'roce',{dur:.5,g:.9}); S(z+1,'roce',{dur:.5,g:.9}) }
  { const t=en(5,'Le pides a gritos',-.05); P(t,()=>c01_dentro(N,t,0),[460,110,1000],[560,160,800]); S(t+.3,'latido',{n:3}); S(t+.7,'blando',{g:.6}); S(t+1.3,'blando',{g:.7}) }
  { const t=en(5,'y lo que sale por',-.05), z=en(5,'con una voz',-.05); P(t,()=>bocaC7({luz:'luna',punt:5,ojos:{animo:'panico',mx:.8}}),[200,120,1520],[330,190,1260]); S(t+.4,'tic',{g:.4});
    P(z,()=>c01_juguete(N,z),[330,210,1260],[420,270,1080]); S(z+.3,'blando',{g:.5}); S(z+.9,'blando',{g:.5}); S(z+1.5,'blando',{g:.5}) }
  { const t=en(5,'es dame un abrazo',-.15); P(t,()=>c01_solos(N,t),[500,330,1000],[60,34,1800]); S(t+.9,'viento',{dur:1.1,g:.4}) }
  { const t=en(5,'En el bolsillo',.1); P(t,()=>c01_dentro(N,t,1),[480,60,1000],[600,490,760]); S(t+.9,'zumbido',{dur:.6,g:.45}); S(t+1.9,'zumbido',{dur:.6,g:.5}) }
  { const t=en(5,'te está vibrando',-.05); P(t,()=>telC7({luz:'dentro',vibra:1}),[260,110,1400],[440,210,1060]); for(let i=0;i<2;i++)S(Math.ceil((t+.1)/2.4)*2.4-2.4+2.4*i+.02>t?Math.ceil((t+.1)/2.4)*2.4-2.4+2.4*i+.02:t+.05,'zumbido',{dur:1.3,g:.7}) }
  { const t=en(5,'y no puedes llegar',-.05); P(t,()=>c01_barriga(N,t),[500,400,920],[610,470,700]); S(t+.3,'roce',{dur:.3,g:.7}); S(t+.8,'roce',{dur:.3,g:.7}); S(t+1.9,'latido',{n:1,g:.7}) }
});
// ── lo de este capítulo ──
const c01_R='#b3261e', c01_n=v=>v.toFixed(1);
// las puntadas que entran a su hora: n0 ya puestas, una por cada segundo de ts, d lo que tarda
const c01_k=(n0,ts,d)=>{ let i=ts.filter(t=>tt>=t).length; return i?{punt:n0+i,k:c01((tt-ts[i-1])/d)}:{punt:n0,k:1} };
// la cara del mapache a tinta
const c01_cara=(D,x,y,s=1,o={})=>D.g(`translate(${x} ${y}) scale(${s})`,()=>{ D.l('M-150 -90L-170 -210L-90 -165Q0 -195 90 -165L170 -210L150 -90L176 -20L150 60L164 120L96 150L60 190L0 176L-60 190L-96 150L-164 120L-150 60L-176 -20z',8); D.f('M-134 -60Q-80 -96 -26 -50Q-30 4 -84 8Q-130 0 -134 -60zM134 -60Q80 -96 26 -50Q30 4 84 8Q130 0 134 -60z','#55505c'); D.l('M-134 -60Q-80 -96 -26 -50Q-30 4 -84 8Q-130 0 -134 -60zM134 -60Q80 -96 26 -50Q30 4 84 8Q130 0 134 -60z',5); D.p(el(-80,-30,26),'#e0a52e',7); D.l(el(-88,-34,3),6); D.l(el(-72,-26,3),6); D.l('M62 -46L98 -16M98 -46L62 -16',7); D.l('M80 -30Q104 10 84 50',6,c01_R); D.l('M-18 14H18L0 38z',7); D.l('M-104 74Q0 40 104 74Q60 150 0 150Q-60 150 -104 74z',7); D.l('M-60 62l14 22l14 -28M-8 54l12 24l14 -24M40 56l12 24l14 -20',5); if(o.ojos!==0){ D.k(-22,104,8); D.k(22,104,8) } });
const c01_portada=D=>{ D.gros=.85; D.f('M1190 300L1700 280L1710 880L1200 900z','#e2c98e'); D.l('M1180 290L1690 270L1700 870L1190 890z',8); D.p('M1390 250l90 -6l4 46l-90 6z','#c9a46a',5); c01_cara(D,1440,570,.86); D.l('M1236 412L1640 396',4); D.sec=null; escribe(D,1262,386,76,'SE BUSCA',D.T,-2,.75,.25); escribe(D,1296,852,104,'80 / noche',c01_R,-2,1.05,.3); escribe(D,440,640,72,'(en efectivo, sin preguntar)',D.T,-2.5,1.15,.4) };
const c01_deudas=(D,t)=>{ const T=D.T; D.gros=.85; escribe(D,420,300,110,'Alquiler',T,-2,t-.1,.2); trazo(D,'M420 336Q620 318 860 326',7,T,t+.1,.15); escribe(D,460,480,92,'septiembre …… sin pagar',T,-1,t+.15,.4); escribe(D,460,620,92,'octubre ………… sin pagar',T,-1,t+.55,.4); trazo(D,'M1010 500Q1200 480 1390 492M1010 640Q1200 620 1390 632',8,c01_R,t+1,.25); dibuja(D,t+.7,.5,10,()=>{ D.v('M1480 960V780L1590 690L1700 780V960z','#d9a05a',7,9,7); D.v('M1560 960V860H1624V960z','#8a5a3a',5,4,3); D.l('M1446 806L1590 674L1734 806',9); D.l('M1660 720V676H1690V752',6) }); escribe(D,1010,880,110,'¡2 meses!',c01_R,-4,t+1.05,.3) };
// «a alguien simpático»: se prueba la sonrisa en el cristal
const c01_simpatico=(E,t)=>panaderia7({...E,panadera:0,gente:D=>{ const u=tt-t,k=u<.55?0:u<1.15?1:u<1.45?0:1; gen(D,'nico',960,1300,3.2,{zapas:1,animo:k?'sonrie':'cansado',mx:.15,gira:k*3*Math.sin(tt*3),ceja:k?6:0}) }});
const c01_anda=(D,q,x,y,s,t,o={},para=0)=>{ const f=(tt-t)*4.2; fig(D,q,x,y,s,{...(para?{}:POSE.andar(f)),...o}) };
const c01_platos=(D,t)=>{ const T=D.T; D.gros=.85; escribe(D,300,330,170,'80',c01_R,-4,t-.1,.25); escribe(D,560,320,84,'= comer 10 días',T,-2,t+.2,.4); for(let i=0;i<10;i++){ const x=400+(i%5)*270,y=540+Math.floor(i/5)*250,q=t+.45+i*.13; if(tt<q)continue; D.v(el(x,y,92,84),'#e8dcc0',7,10,8); D.l(el(x,y,58,52),4); D.l(`M${x-22} ${y-10}q22 -26 44 0q-8 24 -44 0`,4); if(i>7)D.l(`M${x-30} ${y+8}h60`,4) } };
// ── el Guardia ──
const c01_recibe=(E,t)=>calle7({...E,cam:'entrada',fuera:1,puerta:1,gente:D=>{ const k=sv(t+.9,t+1.5); gen(D,'guardia',900,880,1.16,{carrete:1,habla:.4*k,br:[[96,62],[li(90,-28,k),74,10]],mano2:'abierta',gira:2*Math.sin(tt*1.1)}); genE(D,'nico',1110,1010,1.42,{zapas:1}) }});
const c01_guardia=(E,o)=>calle7({...E,cam:'fondo',gente:D=>gen(D,'guardia',960,1330,3.5,{carrete:1,gira:2.5*Math.sin(tt*.9),...o})});
// los dos, del codo, por las tablas: x0 el Guardia al empezar. Nico mira al frente; él lleva los ojos cerrados
const c01_V=105, c01_par=(D,t,x0,dy=()=>0,o={})=>{ const u=tt-t,f=u*3.2,x=x0+u*c01_V*1.06,s=1.7,X=x+92*s; fig(D,'nico',X,978+dy(X),s,{zapas:1,...POSE.andar(f+.6),...o.n}); fig(D,'guardia',x,978+dy(x),s,{...POSE.delCodo(f),carrete:1,...o.g}) };
const c01_codo=(E,t,x0)=>calle7({...E,cam:'lado',gente:D=>c01_par(D,t,x0,undefined,{n:{mx:-.3,animo:'duda'}})});
// por la calle principal, hacia el fondo: la feria entera delante y el canal por encima
const c01_fondo=(E,t)=>calle7({...E,cam:'fondo',gente:D=>{ const y=1010-(tt-t)*34,s=1.59*(y-470)/610,f=(tt-t)*3.4; genE(D,'guardia',960-46*s,y,s,{paso:f}); genE(D,'nico',960+46*s,y+4,s,{paso:f+1,zapas:1}) }});
const c01_mapa=(D,t)=>{ const T=D.T; D.gros=.85; escribe(D,240,240,100,'La feria,',T,-2,t-.1,.2); escribe(D,250,340,100,'de memoria',T,-2,t+.1,.25); dibuja(D,t+.2,1.5,30,()=>{ D.l('M880 930V560Q880 430 960 330M1040 930V560Q1040 430 970 330',7); D.l('M860 930h200M860 930v-90h40v90M1020 930v-90h40v90',6); D.l('M480 800L610 690L740 800H480V880H740V800',7); D.l('M530 800v80M610 800v80M690 800v80',4); D.l('M1200 720H1420V860H1200zM1180 720L1220 660H1400L1440 720z',7); D.l('M1500 640L1640 480L1780 640L1760 760H1520z',7); D.l('M470 560H720V660H470zM520 560l40 -60l40 60M600 560l40 -60l40 60',6); D.l(el(960,250,112),7); D.l('M960 138V362M848 250H1072M882 172L1038 328M1038 172L882 328',4); D.l('M1180 560L1300 420H1430L1460 560z',7) }); trazo(D,'M960 920Q930 820 800 760Q760 700 880 640Q1010 600 1100 690Q1160 740 1150 640Q1120 520 980 470',8,c01_R,t+1.2,.9); escribe(D,1180,960,64,'(con los ojos cerrados)',c01_R,-3,t+2,.4); for(const [x,y,s,q] of[[1100,230,'noria',.9],[470,950,'tiovivo',1],[1236,640,'premios',1.3],[480,530-70,'túnel',1.15],[1480,800,'espejos',1.5]])escribe(D,x,y,48,s,T,-2,t+q,.15) };
const c01_cubD=(D,x,y,s,g=0)=>D.g(`translate(${x} ${y}) rotate(${c01_n(g)}) scale(${s})`,()=>{ D.brillo(el(0,2,70,10),'#170b2b',.45); D.l('M-58 -112Q-20 -40 54 -108',8); D.l('M-58 -112Q-20 -40 54 -108',4,'#8b8fa0'); D.v('M-66 -116H66L50 2H-50z','#8b93a4',6,16,8); D.l('M-60 -84H60M-54 -30H54',4,'#5a6070'); D.p(el(0,-116,66,15),'#4a5060',5); D.f('M-20 -60q16 -18 30 0q6 18 -14 22q-22 -4 -16 -22z','#9a6a4a') });
// el cubo: Nico, que ve, le da con el pie; el Guardia, que no ve, lo rodea
const c01_cubo=(E,t)=>calle7({...E,cam:'lado',gente:D=>{ const X=2560,q=tt-(t+1.05),g=q>0?15*Math.exp(-q*1.9)*Math.sin(q*13):0, x0=2230, rodea=x=>46*Math.exp(-Math.pow((x-X)/105,2)); const u=tt-t,f=u*3.6,s=1.7,x=x0+u*132,XN=x+92*s+20; fig(D,'nico',XN,962,s,{zapas:1,...POSE.andar(f+.6),...(q>0&&q<1.3?{mira:1,animo:'susto',my:.8,mx:-.9}:{animo:'duda',my:.2})}); c01_cubD(D,X,972,1.15,g); fig(D,'guardia',x,968+rodea(x),s,{...POSE.delCodo(f),carrete:1}) }});
// ── el vestuario ──
const c01_maca=E=>vestuario7({...E,gente:D=>{ D.brillo('M-200 -200H2200V1300H-200z','#170b2b',.45); traje7(D,'nico',900,1930,5,{pose:'cuelga',vacia:1,punt:0,bal:.35}) }});
const c01_huele=(E,t)=>vestuario7({...E,gente:D=>{ const k=sv(t+.2,t+.7),h=.5+.5*Math.sin((tt-t)*5); fig(D,'nico',880,1030,2.33,{zapas:1,mira:-1,tor:10*k,cab:8*k,animo:'duda',lid:.55*k*h,m1:aMano('nico',880,1030,2.33,690,560,-1)}) }});
const c01_sube=(E,t,z)=>vestuario7({...E,mete:li(.62,.8,sv(t,z)),gente:D=>fig(D,'guardia',620+106*2.33,1030,2.33,{...POSE.cremallera(.1+.4*sv(t,z)),mira:-1,carrete:1})});
const c01_agujeros=(D,t)=>{ const T=D.T; D.gros=.85; dibuja(D,t-.05,.8,18,()=>{ D.l('M420 560Q960 380 1500 560',9); D.l('M420 560Q960 940 1500 560',9); D.l('M560 522l40 70l44 -96M760 474l40 76l44 -84M960 466l38 78l44 -76M1160 480l36 74l44 -60M1330 514l26 60l36 -48',6) }); for(let i=0;i<13;i++){ const u=i/12,x=420+1080*u,y=560-4*90*u*(1-u)*1-44; if(tt>t+.5+i*.06)D.l(el(x,y,13),6) } escribe(D,700,300,96,'¿y aquí qué iba?',c01_R,-3,t+1.2,.4); trazo(D,'M940 330Q900 380 920 426M896 402L921 432L948 404',7,c01_R,t+1.6,.25) };
const c01_saluda=(E,t)=>vestuario7({...E,mete:1,espejo:{ojos:{animo:'normal',mx:-.5}},gente:D=>{ const k=sv(t+1.5,t+2),w=k*14*Math.sin((tt-t)*9); gen(D,'guardia',1010,1040,2.33,{carrete:1,habla:.5,br:[[98,100],[li(88,-62,k)+w,li(100,96,k),0]],mano2:k>.5?'abierta':undefined}) }});
// ── el público ──
const c01_publico=(E,o={})=>calle7({...E,cam:'entrada',puerta:1,gente:D=>filas7(D,{n:190,x0:-80,x1:2000,y0:690,y1:1080,s0:.56,s1:1.6,farol:.75,luces:1,mira:[960,1000],...o})});
const c01_entran=(E,k)=>calle7({...E,cam:'entrada',puerta:1,gente:D=>filas7(D,{n:170,x0:li(800,-60,k),x1:li(1120,1980,k),y0:738,y1:li(790,1060,k),s0:.68,s1:li(.82,1.54,k),farol:.9,luces:1})});
const c01_tres=(E,t,L,o)=>{ const {s=2.5,...q}=o; return calle7({...E,cam:'entrada',puerta:1,gente:D=>{ filas7(D,{n:120,x0:-80,x1:2000,y0:690,y1:960,s0:.56,s1:1.25,farol:.7,luces:1,mira:[960,1000]}); D.brillo('M-200 -200H2200V1300H-200z','#170b2b',.25); for(const [i,x,y] of L)pub7(D,i,x,y,s,{mx:(960-x)*.0006,...q}) }}) };
// el puesto del algodón, entero, y la niña que no lo mira
const c01_nube=(D,x,y,s)=>{ D.v(`M${x-9*s} ${y+4*s}L${x} ${y+74*s}L${x+9*s} ${y+4*s}z`,'#e6dcc2',4,3,2); D.v(`M${x-34*s} ${y}q${-22*s} ${-20*s} ${4*s} ${-36*s}q${4*s} ${-34*s} ${34*s} ${-26*s}q${34*s} ${-8*s} ${34*s} ${26*s}q${22*s} ${16*s} ${-4*s} ${36*s}q${-32*s} ${18*s} ${-68*s} 0z`,'#e39ab4',5,9,8); D.l(`M${x-18*s} ${y-20*s}q${14*s} ${-16*s} ${30*s} ${-2*s}q${6*s} ${14*s} ${-12*s} ${14*s}`,3,'#b86a88') };
const c01_algodon=E=>calle7({...E,cam:'lado',gente:D=>{ D.brillo(el(3600,985,210,14),'#170b2b',.45); D.v('M3420 760H3780L3760 975H3440z','#8c2028',7,20,12); D.l('M3480 760L3492 975M3560 760L3564 975M3640 760L3636 975M3720 760L3708 975',5,'#54131b'); D.v('M3400 736H3800V766H3400z','#d9c8a8',6,8,6); D.l('M3424 736V430M3776 736V430',13); D.l('M3424 736V430M3776 736V430',7,'#7a5648'); D.v('M3390 440L3430 370H3770L3810 440z','#d9c8a8',6,14,8); D.t(3600,425,54,'ALGODÓN',c01_R,0,'text-anchor="middle"'); for(const x of[3490,3600,3710])c01_nube(D,x,654+5*Math.sin(tt*1.4+x),1.15); pub7(D,'nino',3300,985,1.75,{farol:1,mx:0}); pub7(D,16,3180,995,1.72,{farol:1}) }});
const c01_detras=E=>calle7({...E,cam:'entrada',puerta:1,gente:D=>{ filas7(D,{n:190,x0:-80,x1:2000,y0:690,y1:1020,s0:.56,s1:1.45,farol:.75,luces:1,mira:[960,1000]}); traje7(D,'nico',960,1330,2.35,{pose:'espalda',crem:'cremallera',gancho:0}) }});
const c01_dedal=(D,t)=>{ const T=D.T; D.gros=.85; dibuja(D,t-.05,.7,16,()=>{ D.v(el(760,560,210),'#e0a52e',9,12,10); D.l(el(760,560,160),5); for(const [x,y] of[[700,500],[820,500],[700,620],[820,620]])D.l(el(x,y,22),7); D.l('M1230 330Q1130 400 1060 470Q1010 530 1050 570Q1100 600 1160 540L1250 470M1160 540Q1120 610 1160 640Q1210 660 1260 590L1340 520M1230 330L1480 250M1340 520L1560 520',8) }); trazo(D,'M1080 540L760 640L700 620',7,T,t+.5,.2); trazo(D,'M700 500L820 620M820 500L700 620',9,c01_R,t+.6,.25); D.g('',()=>{ if(tt>t+.85){ D.l('M1000 470l-46 -40M1030 440l-20 -60M980 520l-66 -6',8,c01_R); D.t(930,360,90,'¡ay!',c01_R,-6) } }) };
const c01_baila=(E,t)=>calle7({...E,cam:'fondo',gente:D=>{ traje7(D,'nico',960,1010,1.95,{pose:'baila',f:(tt-t)*6.2,punt:1,ojos:{animo:'risa'}}); filas7(D,{n:12,filas:1,x0:120,x1:1800,y0:1250,y1:1250,s0:2.1,s1:2.1,vista:'genE',tono:0,pasillo:{x:960,w:560,k:1}}) }});
// ── el Cazador ── y0 dónde pisa al empezar, v píxeles por segundo hacia nosotros
const c01_viene=(E,t,y0,v)=>calle7({...E,cam:'entrada',puerta:1,gente:D=>{ const y=y0+(tt-t)*v,s=1.59*(y-470)/610; filas7(D,{n:190,x0:-80,x1:2000,y0:690,y1:1080,s0:.56,s1:1.6,farol:.75,luces:1,mira:[960,1000],pasillo:{x:960,w:520,k:1}}); cazador7(D,960,y,s,{pose:'anda',f:(tt-t)*3,mira:0}) }});
const c01_caz=(E,x,y,s,o={})=>calle7({...E,cam:'entrada',puerta:1,gente:D=>{ filas7(D,{n:90,x0:-80,x1:2000,y0:690,y1:900,s0:.56,s1:1.1,farol:.8,luces:1,mira:[960,1000],pasillo:{x:960,w:420,k:1}}); D.brillo('M-200 -200H2200V1300H-200z','#170b2b',.3); cazador7(D,x,y,s,{pose:'quieto',mira:0,...o}) }});
const c01_altura=(D,t)=>{ const T=D.T; D.gros=.85; trazo(D,'M300 900H1640',7,T,t-.05,.15); dibuja(D,t,.5,14,()=>{ D.l('M620 900V720M680 900V720M600 720V560H700V720zM650 560V530M612 480a38 42 0 1 0 76 0a38 42 0 1 0 -76 0',7); D.l('M600 580L560 690M700 580L740 690',7) }); dibuja(D,t+.3,.6,18,()=>{ D.f('M1060 800Q1070 480 1110 440H1210Q1250 480 1260 800L1220 770L1180 810L1140 770L1100 810z','#6a5636'); D.f('M1116 440V370H1204V440zM1010 372Q1160 330 1310 372Q1160 396 1010 372zM1090 350Q1080 240 1120 226H1200Q1240 240 1230 350z','#2a2230'); D.l('M1120 900V640M1200 900V640M1060 800Q1070 480 1110 440H1210Q1250 480 1260 800L1220 770L1180 810L1140 770L1100 810z',8); D.l('M1116 440V370H1204V440M1010 372Q1160 330 1310 372Q1160 396 1010 372zM1090 350Q1080 240 1120 226H1200Q1240 240 1230 350',8); D.l('M1400 900V190L1412 160L1424 190V900',7) }); trazo(D,'M1230 320H1092',9,c01_R,t+.9,.1); escribe(D,560,990,76,'tú',T,-2,t+.35,.15); escribe(D,1080,990,76,'el actor',c01_R,-2,t+.8,.25); trazo(D,'M880 900V226M850 226H910M850 436H910',6,c01_R,t+.75,.25) };
const c01_aplaude=(E,t)=>calle7({...E,cam:'fondo',gente:D=>{ const a=18*Math.abs(Math.sin((tt-t-.25)/.3*Math.PI/1)); traje7(D,'nico',960,1200,2.1,{pose:'quieto',punt:3,mano:[-14-a,-168],mano2:[14+a,-168],delante1:1,delante2:1,ojos:{animo:'risa',my:-.2},cab:4*Math.sin(tt*3)}) }});
const c01_corre=(E,t)=>calle7({...E,cam:'lado',gente:D=>{ const f=(tt-t)*9.5; [[3,2500],[9,2640],[14,2790],[2,2950]].forEach(([i,x])=>pub7(D,i,x,905,1.3,{farol:1,mx:-.6})); traje7(D,'nico',1960+f*paso7('nico','corre')*1.75,985,1.75,{pose:'corre',f,mira:1,punt:3,ojos:{animo:'risa'}}) }});
const c01_huye=(E,t)=>calle7({...E,cam:'entrada',puerta:1,gente:D=>{ const y=930+(tt-t)*105,s=1.59*(y-470)/610; filas7(D,{n:190,x0:-80,x1:2000,y0:690,y1:900,s0:.56,s1:1.12,farol:.75,luces:1,mira:[960,1000],cuenta:pul(t+.9,.6)}); traje7(D,'nico',960+26*Math.sin(tt*4),y,s*1.05,{pose:'corre',f:(tt-t)*9,mira:0,punt:3,ojos:{animo:['risa','susto',sv(t+.5,t+.9)]}}) }});
// ── la costura ──
const c01_vuelta=(E,t,z)=>calle7({...E,cam:'fondo',gente:D=>{ gen(D,'guardia',1210,1110,1.9,{carrete:1,linterna:1,haz:170,gira:-2}); const v=180*sv(z+.1,z+.9); traje7(D,'nico',800,1120,1.9,{pose:'quieto',vuelta:v,punt:5,ojos:{animo:'normal',mx:.9},crem:'costura',cab:2*sn(3)}) },velas:[[1010,760,.9,1.3]]});
const c01_espalda=E=>calle7({...E,cam:'fondo',gente:D=>traje7(D,'nico',960,1260,3,{pose:'espalda',crem:'costura',gancho:0,tiembla:.3}),velas:[[960,640,.9,1.5]]});
const c01_manazas=(E,t)=>calle7({...E,cam:'fondo',gente:D=>{ const u=tt-t; traje7(D,'nico',960,1250,2.5,{pose:'quieto',punt:5,mano:[-62+8*Math.sin(u*7),-236+14*Math.sin(u*5)],mano2:[62+8*Math.sin(u*6),-236-14*Math.sin(u*5+1)],cab:6*Math.sin(u*2.4),ojos:{animo:'susto',mx:.8*Math.sin(u*3)}}) },velas:[[960,700,.8,1.4]]});
const c01_dentro=(E,t,tel)=>calle7({...E,cam:'fondo',gente:D=>dentro7(D,'nico',960,1180,3.1,{punt:5,...(tel?{animo:'susto',my:.9,mx:-.3}:{tel:0,animo:'panico',grita:.55+.45*Math.sin((tt-t)*9),gira:4*Math.sin((tt-t)*6)})}),velas:[[960,620,.9,1.7]]});
const c01_juguete=(E,t)=>calle7({...E,cam:'fondo',gente:D=>{ const u=tt-t; traje7(D,'nico',800,1120,1.95,{pose:['quieto','brazos',.5+.5*Math.sin(u*6)],punt:5,ojos:{animo:'panico',mx:.9},cab:6*Math.sin(u*5)}); gen(D,'guardia',1230,1120,1.9,{carrete:1,mx:-.5,gira:1.5*Math.sin(tt)}) },velas:[[1000,760,.9,1.5]]});
const c01_solos=(E,t)=>calle7({...E,cam:'fondo',gente:D=>{ traje7(D,'nico',930,880,1.07,{pose:['brazos','quieto',sv(t+1,t+1.7)],punt:5}); gen(D,'guardia',1060,880,1.05,{carrete:1,linterna:1,haz:180}) },velas:[[990,780,1,.9]]});
const c01_barriga=(E,t)=>calle7({...E,cam:'fondo',gente:D=>{ const u=tt-t; traje7(D,'nico',960,1290,2.9,{pose:'quieto',punt:5,mano:[-20+20*Math.sin(u*6),-120+14*Math.cos(u*5)],mano2:[26+18*Math.sin(u*5+1),-104],delante1:1,delante2:1,ojos:{animo:'pena',my:.9},gy:.3}) },velas:[[960,720,.9,1.6]]});
