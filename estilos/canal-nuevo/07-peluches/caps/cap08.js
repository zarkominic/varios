// 8 · Noche 7: Medio pulpo · tres tentáculos que se prueban los dedos · tres golpecitos desde dentro del forro · Tim ata a su hermano · la escena del gancho, entera · tres ganchos que se sueltan · veinticinco · 24 → 25
// Los encuadres de p2 son los del capítulo 0 (c00_* ↔ c08_*): si se toca uno, se toca el otro.
capitulo(8, m=>{ const {P,E,en,tras,ini,fin,S,R,FIN}=m;
  const F={...E,luz:'feria',atado:1};
  P(0,portadilla('Noche 7','Medio pulpo',0,c08_portada,60),[0,0,1920],[60,34,1800]); S(.1,'papel'); S(.5,'lapiz'); S(1.1,'lapiz',{g:.6});

  // ── p0 · los golpecitos
  { const t=ini(0,-.1); P(t,()=>caseta7({...E,op:{nico:{ojos:{mx:.8}},gael:{ojos:{mx:.7}}}}),[60,34,1800],[460,200,1380]); S(t+.3,'pajaros',{g:.4}); R(t+.2,t+5.6,'LA CASETA',4,24) }
  { const t=en(0,'tres de los',-.05), z=en(0,'despacio, abriéndose',-.05); P(t,()=>c08_pulpo(E,{}),[330,300,1260],[400,420,1000]); S(t+.5,'roce',{dur:.5,g:.5}); S(t+1.6,'roce',{dur:.5,g:.5});
    P(z,()=>c08_pulpo(E,{ojos:{animo:'normal',mx:-1,my:.9}}),[560,560,640],[600,590,560]); S(z+.4,'chof',{g:.25}); }
  { const t=en(0,'como quien se',-.05); P(t,hoja(D=>c08_guantes(D,t)),[60,34,1800],[150,84,1620]); S(t+.05,'lapiz'); S(t+.9,'lapiz',{g:.6}) }
  { const t=en(0,'Tim no para',-.05); P(t,()=>c08_pulpo(E,{ojos:{animo:'pena',mx:-1,habla:1}}),[480,160,960],[610,240,700]); S(t+.9,'pop',{g:.3}); }
  { const t=en(0,'y le dice que no',-.05); P(t,()=>c08_dentro(E,'pulpo',2.3,{solos:1,t:{animo:'pena',habla:1}}),[400,160,1120],[620,280,720]); S(t+.7,'roce',{dur:.3,g:.35}); }
  { const t=en(0,'que le deja la cama',-.05); P(t,hoja(D=>c08_litera(D,t)),[60,34,1800],[130,74,1660]); S(t+.05,'lapiz'); S(t+.9,'raya',{dur:.3,g:.5}) }
  { const t=en(0,'hasta que a media',-.05), z=en(0,'se calla',-.05); P(t,()=>bocaC7({luz:'dia',quien:'tim',punt:E.tim,ojos:{animo:['pena','susto',sv(z,z+.25)],habla:tt<z?1:0,mx:-.9*(1-sv(z+.3,z+.6))}}),[200,110,1520],[420,240,1080]); S(t+.5,'pop',{g:.3}); S(z+.35,'latido',{n:1,g:.8}) }
  { const t=en(0,'porque alguien',-.05), g=en(0,'golpecitos',-.1), G=[g,g+.3,g+.6,g+1.3,g+1.6,g+1.9]; P(t,()=>golpesC7({luz:'dia',quien:'beto',punt:40,t:G,resp:[],ojos:0,post:D=>c08_toque(D,1445,570,G)}),[340,185,1340],[740,240,1020]); G.forEach(x=>S(x,'golpecito',{g:.9})) }
  { const t=en(0,'Son tres',-.1); P(t,()=>c08_dentro(E,'pulpo',2.3,{golpe:'beto',t:{animo:'susto',mx:-.8}}),[330,120,1260],[440,220,960]); c08_tocs(t,en(0,'que es como',-.05)).forEach(x=>S(x,'golpecito',{g:.75})) }
  { const t=en(0,'que es como',-.05); P(t,hoja(D=>c08_pared(D,t)),[60,34,1800],[170,96,1600]); S(t+.05,'lapiz'); S(t+.8,'lapiz',{g:.6}); S(t+1.6,'golpecito',{g:.35}); }
  { const t=en(0,'y quería decir',-.05); P(t,()=>c08_dentro(E,'pulpo',2.3,{golpe:'tim',b:{lid:.25*(1-sv(t+1,t+1.5)),animo:'normal'},t:{animo:'pena'}}),[540,260,760],[620,310,560]); c08_tocs(t,ini(1,-.25)).forEach(x=>S(x,'golpecito',{g:.6,lejos:.2})) }

  // ── p1 · los de arriba
  { const t=ini(1,-.25); P(t,()=>bocaC7({luz:'dia',punt:24,ojos:{animo:['duda','susto',sv(t+.5,t+.8)],my:-.9*sv(t+.5,t+.9)}}),[330,190,1260],[480,270,960]); S(t+.5,'latido',{n:1,g:.8}) }
  { const t=en(1,'y los cosidos',-.05); P(t,()=>caseta7({...E,cam:'barra'}),[2600,20,1800],[1300,30,1760],{lin:1}); S(t+.3,'crujido',{dur:.6,g:.5}); }
  { const t=en(1,'viendo por un',-.05); P(t,()=>c08_boton(()=>calle7({...E,luz:'feria',cam:'fondo',gente:D=>c08_propio(D,t)})),[60,34,1800],[230,130,1460]); S(t+.3,'respira',{dur:.8,g:.6}); S(t+1.3,'roce',{dur:.4,g:.5}) }
  { const t=en(1,'Miras a la fila',-.05), a=en(1,'a la foca',-.2), z=en(1,'al pingüino',0); P(t,()=>porBoca(()=>caseta7({...E,cam:'barra'}),24),[2560,60,1700],[2160,30,1800]); S(t+.5,'crujido',{dur:.4,g:.4});
    P(a,()=>caseta7({...E,cam:'barra'}),[260,180,800],[330,215,660]); S(a+.2,'latido',{n:1,g:.6});
    P(z,()=>caseta7({...E,cam:'barra'}),[2280,190,760],[2360,250,640]); S(z+.4,'latido',{n:1,g:.5}); }
  { const t=en(1,'dando golpecitos',-.25), g=en(1,'dando golpecitos',.25), q=en(1,'nadie les',-.1); P(t,()=>c08_panza(E,[g,g+.3,g+.6,q,q+.3,q+.6]),[290,360,760],[370,450,580]); [g,g+.3,g+.6].forEach(x=>S(x,'golpecito',{g:.7})); [q,q+.3,q+.6].forEach(x=>S(x,'golpecito',{g:.45,lejos:.3})) }
  { const t=en(1,'Al que le toca',-.05); P(t,()=>c08_gael(E,{ojos:{animo:'pena',my:.6}}),[900,130,920],[1010,210,700]); S(t+.9,'crujido',{dur:.4,g:.4}) }
  { const t=en(1,'que dice que faltan',-.05); P(t,hoja(D=>c08_ocho(D,t)),[60,34,1800],[130,74,1660]); S(t+.05,'lapiz'); S(t+.6,'raya',{dur:.6,g:.5}) }
  { const t=en(1,'y dice también',-.05); P(t,()=>caseta7({...E,cam:'gancho',cuelgan:['gael','pulpo'],op:{gael:{gira:-.8,ojos:{mx:-1}},pulpo:{ojos:{animo:'susto',mx:-.9}}}}),[130,60,1660],[260,110,1400]); S(t+1,'roce',{dur:.4,g:.35}) }
  { const t=en(1,'que habría que',.15), z=en(1,'por si acaso',-.1); P(t,()=>c08_pulpo(E,{ojos:{animo:['susto','pena',sv(z,z+.4)],mx:-1,my:.5}}),[400,160,1120],[560,360,800]); S(t+1,'roce',{dur:.5,g:.5}); S(z+.2,'latido',{n:1,g:.8}) }
  { const t=en(1,'Y es el propio',-.05), z=en(1,'uno por uno',-.05), y=en(1,'pidiéndole',-.05); P(t,()=>c08_ata(E,t,y-.15),[400,250,1120],[520,440,800]); S(t+.6,'roce',{dur:.5,g:.6}); S(t+1.5,'roce',{dur:.5,g:.6}); S(z+.75,'tic',{g:.6});
    P(y,()=>bocaC7({luz:'dia',quien:'tim',punt:E.tim,ojos:{animo:'llora',habla:1,mx:-.8,my:.4}}),[420,230,1080],[560,300,800]); S(y+1,'raya',{dur:.4,g:.5}); S(y+1.5,'tic',{g:.6}) }

  // ── p2 · la escena del gancho
  { const t=ini(2,-.1); P(t,hoja(D=>c08_sitios(D,t)),[60,34,1800],[170,96,1600]); S(t+.05,'lapiz'); S(t+.7,'raya',{dur:.25,g:.5}); S(t+1.3,'raya',{dur:.25,g:.5}) }
  { const t=en(2,'y se te ocurre',-.05); P(t,()=>bocaC7({punt:24,ojos:{animo:['duda','risa',sv(t+.7,t+1)],mx:.6*Math.sin(tt*2.4)}}),[330,190,1260],[480,280,960]); S(t+.75,'brillo',{g:.45}) }
  { const t=en(2,'en la caseta',-.05), z=en(2,'colgado entre',-.05); P(t,()=>c08_caseta({...F,op:{nico:{ojos:{animo:'susto',mx:.8*sv(z+.9,z+1.2),my:0}}}},t),[-360,-300,2400],[430,350,920]); S(t+.2,'organillo',{dur:12,lejos:.8,g:.45}); S(z+.2,'crujido',{dur:.4,g:.5}); R(t+.15,t+4,'LA CASETA',4,24) }
  { const t=en(2,'que es tan tonto',-.05); S(t+1.5,'latido',{n:1,g:.6}) }
  { const t=en(2,'Doscientas personas',-.05), z=en(2,'te están buscando',-.05); P(t,()=>c08_arriba(F,t),[700,500,3500],[1100,930,2600]); S(t+.2,'pasos',{dur:1.6,lejos:1,g:.45});
    P(z,()=>c08_busca(F),[60,90,1800],[230,200,1460]); S(z+.1,'pasos',{dur:1.6,g:.5}) }
  { const t=en(2,'y el Cazador pasa',-.05), z=en(2,'delante cantando',.3), y=en(2,'levanta la luz',-.05), x=en(2,'va mirando',-.05), w=en(2,'y pasa de largo',-.05); P(t,()=>c08_pasa(F,t-.5),[60,34,1800],[130,90,1640]); S(t+.05,'tararea',{dur:7,lejos:.35,nota:5}); S(t+.6,'pasos',{dur:.4,g:.45});
    P(z,()=>c08_pasa(F,t-.5,{boca:24}),[500,40,1700],[660,130,1480]); S(z+.5,'latido',{n:1,g:.6});
    P(y,()=>c08_pasa(F,t-.5,{farol:y}),[930,250,960],[1000,290,820]); S(y+.35,'metal',{g:.3});
    // el encuadre que no estaba en el capítulo 0: desde la calle, la luz pasa por cada uno
    P(x,()=>c08_uno(F,x,w),[-160,-60,2200],[-20,10,2000]); S(x+.3,'pasos',{dur:.3,g:.4});
    P(w,()=>c08_dentroF(F,w),[560,170,800],[625,205,670]); S(w+.3,'respira',{dur:.8,g:.9}) }
  { const t=en(2,'Y es entonces',-.05); P(t,()=>c08_pasa(F,t-4.6,{farol:-1,N:{ojos:{animo:'susto',mx:li(1,-1,sv(t+1.3,t+1.65)),my:-.5*sv(t+1.3,t+1.65)}}}),[40,440,780],[90,500,680]); S(t+1.5,'crujido',{dur:.5,g:.8}) }
  { const t=en(2,'cuando oyes',-.05), z=en(2,'dame un',-.35); P(t,()=>caseta7({...F,cam:'barra'}),[2150,60,1500],[640,180,1180]); S(t+.1,'roce',{dur:.7,lejos:1,g:.35});
    P(z,()=>caseta7({...F,cam:'barra'}),[330,280,660],[400,330,520]); S(z+.1,'latido',{n:1,g:.9}) }
  { const t=en(2,'y no ha sido',-.05), a=en(2,'ni Iris',-.25), z=en(2,'ni Gael',-.07), y=en(2,'porque la voz',.15); P(t,()=>c08_pulpo(F,{beto:40,atado:1,ten:undefined,t1:undefined,t2:undefined,t3:undefined,ojos:{animo:'susto',mx:.3}}),[560,180,800],[640,230,640]); S(t+.3,'roce',{dur:.3,g:.3});
P(a,()=>caseta7({...F,op:{iris:{cab:-5*sv(a+.15,a+.4),ojos:{animo:['normal','susto',sv(a+.1,a+.3)],mx:.7}},nico:{ojos:{animo:'susto',mx:tt<z?-.9:.9}},gael:{ojos:{animo:'normal',my:-.9*sv(z+.15,z+.4),mx:tt<z?-.7:0}}}}),[140,230,1320],[200,262,1210]); S(a+.2,'roce',{dur:.3,g:.3}); S(z+.25,'crujido',{dur:.3,g:.4});
    P(y,()=>caseta7({...F,cam:'gancho',op:{nico:{ojos:{animo:'panico',my:-.9}},gael:{gy:-.5,ojos:{my:-.9}}}}),[0,0,1920],[0,-440,2000]); S(y+.3,'crujido',{dur:.8,g:.6}); S(y+1.4,'boom',{g:.5}) }

  // ── p3 · los que se bajan
  { const t=ini(3,-.1), g=en(3,'al soltarse',-.05); P(t,()=>ganchoC7({quien:'foca',sinT:1,k:tt<g?.5*sv2(c01((tt-t-.6)/(g-t-.6))):li(.5,1,c01((tt-g)/.55))}),[330,120,1260],[440,180,1040]); S(t+.8,'crujido',{dur:.7,g:.6}); S(g,'gancho',{g:1}) }
  { const t=en(3,'y después el',-.05), g=en(3,'blando',0); P(t,()=>c08_cae(F,g),[440,440,1040],[470,190,1020]); S(g,'blando',{g:1}); S(g+1,'tic',{g:.5}) }
  { const t=en(3,'y luego otro',-.05), a=en(3,'otro, y otro',0), z=en(3,'otro más',0); P(t,()=>caseta7({...F,sueltan:{foca:1,pinguino:.15+.85*c01((tt-a+.25)/.5)*(tt>a-.25),cos8:.1*sv(a,z-.3)+.9*c01((tt-z+.25)/.5)}}),[-60,0,1900],[200,70,1560]); S(a,'gancho',{g:.8,cae:1}); S(z,'gancho',{g:.8,cae:1}) }
  { const t=en(3,'No te das',-.45); P(t,()=>bocaC7({punt:24,ojos:{animo:'panico',mx:.15*Math.sin(tt*9)}}),[420,240,1080],[560,330,800]); S(t+.35,'latido',{n:1,g:.9}) }
  { const t=en(3,'porque el Cazador',-.05), z=en(3,'con la cabeza',-.05); P(t,()=>c08_escucha(F,t),[60,40,1800],[1010,190,860]); S(t+1,'crujido',{dur:.3,g:.35}) }
  { const t=en(3,'pero en el',-.05), z=en(3,'que se han',-.05); P(t,()=>c08_sombras(F,t,640,1290),[60,34,1800],[200,110,1520]);
    P(z,()=>porBoca(()=>c08_sombras(F,t,770,1160),24),[200,110,1520],[330,190,1260]); S(t+.5,'blando',{g:.5}); S(t+1.6,'blando',{g:.5}); S(t+2.6,'latido',{n:1,g:.7});
    S(z+.2,'crujido',{dur:.6,g:.5}) }
  { const t=en(3,'Pasan rozándote',-.05), z=en(3,'con los brazos',-.05); P(t,()=>c08_rozan(F,t),[60,34,1800],[150,190,1560]); S(t+.3,'blando',{g:.6}); S(t+1,'blando',{g:.6}); S(t+1.6,'roce',{dur:.5,g:.8}); S(z+.4,'blando',{g:.5}) }
  { const t=en(3,'y salen a la',-.05); P(t,()=>porBoca(()=>c08_salen(F,t),24),[60,90,1660],[200,160,1400]); S(t+.2,'pasos',{dur:1.6,g:.5}); S(t+.8,'blando',{g:.45}) }
  { const t=en(3,'La foca se vuelve',-.05), z=en(3,'y te mira con',-.05); P(t,()=>c08_vuelve(F,t),[460,250,1000],[600,300,720]); S(t+.5,'roce',{dur:.6,g:.6});
    P(z,()=>botonesC7({quien:'foca',k:c01((tt-z)/1.4)}),[330,120,1260],[430,160,1060]); S(z+.95,'brillo',{g:.5}) }
  { const t=en(3,'y tú parpadeas',-.05); P(t,()=>bocaC7({punt:24,ojos:{animo:'susto',fijo:1,lid:pul(t+.35,.34)}}),[480,280,960],[600,350,720]); S(t+.5,'tic',{g:.7}) }
  { const t=en(3,'y el Cazador, que',-.05); P(t,()=>c08_habla(F,t),[700,120,1260],[1010,210,760]); S(t+.4,'crujido',{dur:.5,g:.4}); S(t+2.1,'latido',{n:1,g:.9}) }
  { const t=en(3,'dice que veinticinco',-.05); P(t,()=>bocaC7({punt:25,k:c01((tt-t-.35)/1.1),ojos:{animo:['susto','aprieta',sv(t+.45,t+.7)]}}),[60,40,1800],[480,260,960]); S(t+.55,'puntada'); S(t+1.4,'tic',{g:.8}); R(t+.6,FIN,'LA CASETA',4,25) }
});
// ── lo de este capítulo ──
const c08_R='#b3261e';
// los golpecitos de dentro7 van con el reloj: tres, pausa y tres cada 2,6 s. Aquí, a qué segundos caen
const c08_tocs=(a,b)=>{ const L=[]; for(let c=Math.floor(a/2.6)*2.6;c<b;c+=2.6)for(const d of[.14,.42,.7,1.34,1.62,1.9])if(c+d>a+.05&&c+d<b-.05)L.push(c+d); return L };
const c08_portada=D=>{ D.gros=.85; D.p('M1440 300Q1230 300 1230 520Q1230 640 1270 680H1440z','#b8a2c4',8); D.l('M1440 300Q1650 300 1650 520Q1650 640 1610 680H1440',8); D.l('M1440 300V690',6,c08_R); D.l('M1270 680Q1210 760 1230 860M1340 684Q1310 780 1340 880M1410 686Q1400 790 1430 880',13); D.l('M1470 686Q1480 790 1460 880M1540 684Q1570 780 1550 880M1610 680Q1670 760 1660 860',7); D.l(el(1530,440,34),7); D.l('M1470 560Q1540 620 1600 560',7); D.l('M1290 570H1400M1300 550v40M1325 550v40M1350 550v40M1375 550v40',7,c08_R); D.l('M1320 410l50 50M1370 410l-50 50',7); D.sec=null; escribe(D,1060,500,80,'Beto',D.T,-4,1,.2); escribe(D,1690,500,80,'Tim',D.T,3,1.2,.2); escribe(D,860,960,76,'¿quién los mueve?',c08_R,-4,1.4,.4) };
// el pulpo en el gancho: los tres de Beto se abren y se cierran, uno detrás de otro
const c08_pulpo=(E,o)=>caseta7({...E,cam:'gancho',cuelgan:['pulpo'],op:{pulpo:{beto:40,t1:[-150+34*Math.sin(tt*1.5),-60-46*Math.sin(tt*1.5)],t2:[-104+30*Math.sin(tt*1.5-1),-30-50*Math.sin(tt*1.5-1)],t3:[-50+26*Math.sin(tt*1.5-2),-20-52*Math.max(0,Math.sin(tt*1.5-2))],...o}}});
const c08_dentro=(E,q,s,o)=>caseta7({...E,cam:'gancho',cuelgan:[null],gente:D=>dentro7(D,q,960,1000,s,{tim:E.tim,beto:40,...o})});
const c08_gael=(E,g)=>caseta7({...E,cam:'gancho',op:{gael:g}});
const c08_guantes=(D,t)=>{ const T=D.T; D.gros=.85; dibuja(D,t-.05,.8,14,()=>{ D.p('M520 820V560Q500 420 520 380Q550 360 570 400L590 540L600 330Q620 290 650 330L654 540L690 320Q716 290 740 326L720 560L770 430Q800 400 824 436L790 660Q770 760 740 820z','#d9a05a',9); D.l('M512 760H752',6) }); dibuja(D,t+.5,.7,10,()=>{ D.p('M1180 880Q1160 640 1250 520Q1330 420 1440 470Q1510 520 1460 590Q1410 620 1390 570Q1360 540 1330 600Q1270 690 1330 880z','#b8a2c4',9); for(const [x,y] of[[1236,800],[1232,710],[1262,620],[1320,540]])D.l(el(x,y,18,14),5) }); trazo(D,'M880 600Q960 560 1060 600M1030 570L1066 602L1020 624',8,c08_R,t+.8,.25); escribe(D,500,960,84,'¿me valen?',c08_R,-3,t+.9,.35) };
const c08_litera=(D,t)=>{ const T=D.T; D.gros=.85; dibuja(D,t-.05,.9,16,()=>{ D.l('M620 260V900M1300 260V900',12); D.p('M620 430H1300V490H620z','#d9b98a',8); D.p('M620 740H1300V800H620z','#d9b98a',8); D.p('M640 380H1290V430H640z','#7fa0c0',7); D.p('M640 690H1290V740H640z','#8fae7a',7); D.p('M640 340H800V392H640z','#efe6cf',6); D.p('M640 650H800V702H640z','#efe6cf',6); D.l('M1180 490V740M1250 490V740M1180 550H1250M1180 610H1250M1180 670H1250',6) }); escribe(D,880,350,96,'Beto',c08_R,-2,t+.7,.25); escribe(D,880,666,84,'yo',T,-2,t+.95,.15) };
// el cuarto de cuando eran pequeños: una pared en medio y tres golpes
const c08_pared=(D,t)=>{ const T=D.T; D.gros=.85; dibuja(D,t-.05,1,20,()=>{ D.p('M930 220H990V900H930z','#c9b79a',8); D.l('M260 900H1660',9); for(const q of[1,-1]){ const X=x=>960+q*x; D.p(`M${X(140)} 740H${X(640)}V820H${X(140)}z`,q>0?'#8fae7a':'#7fa0c0',8); D.l(`M${X(160)} 820V900M${X(620)} 820V900M${X(140)} 740V640`,9); D.p(el(X(230),700,50),'#e8c39a',7); D.p(`M${X(180)} 690Q${X(190)} 636 ${X(236)} 640Q${X(290)} 650 ${X(282)} 700Q${X(240)} 660 ${X(180)} 690z`,'#c8683a',6); D.l(`M${X(270)} 760Q${X(160)} 760 ${X(60)} 640`,9) } }); for(let i=0;i<3;i++)if(tt>t+1.6+i*.28){ const y=560-i*74; D.l(`M1030 ${y}q34 24 0 48M1060 ${y-10}q48 34 0 68`,8,c08_R) } escribe(D,380,420,96,'toc toc toc',c08_R,-4,t+1.7,.5); escribe(D,1160,420,96,'¿estás?',T,-3,t+2.5,.35) };
// lo que se ve desde dentro de un cosido: los cuatro agujeritos del botón, y su propio traje andando solo
const c08_boton=fn=>{ fn(); const D=Pintor('color'),H=[[722,352],[1198,352],[722,752],[1198,752]],X=960,Y=552,RX=212,RY=178; C.save(); C.beginPath(); C.rect(-300,-300,2520,1700); for(const [x,y] of H){ C.moveTo(x+RX,y); C.ellipse(x,y,RX,RY,0,0,Math.PI*2,true) } C.clip('evenodd');
  C.fillStyle='#160d1a'; C.fillRect(-300,-300,2520,1700); const r=rnd(17); for(let i=0;i<150;i++){ const x=-200+r()*2320,y=-200+r()*1500; D.l(`M${x.toFixed(1)} ${y.toFixed(1)}q${(r()*30-15).toFixed(1)} 24 ${(r()*24-12).toFixed(1)} 52`,4+r()*4,r()<.5?'#241628':'#0e0812') }
  D.f(el(X,Y,640,640),'#05030a'); D.f(el(X,Y,612,612),'#3b2618'); D.l(el(X,Y,612,612),9,'#8a5a34'); D.l(el(X,Y,548,548),7,'#25160e'); D.l(el(X,Y,536,536),4,'#6a4428'); D.brillo(`M${X-470} ${Y-330}Q${X-250} ${Y-560} ${X+40} ${Y-580}Q${X-240} ${Y-500} ${X-420} ${Y-280}z`,'#ffdca0',.18); C.restore();
  for(const [x,y] of H){ D.l(el(x,y,RX,RY),22,'#1a0f0a'); D.l(el(x,y,RX-10,RY-10),6,'#7a4e2c') }
  for(const [a,b] of[[0,3],[1,2]])for(const d of[-13,0,13]){ const [x0,y0]=H[a],[x1,y1]=H[b],q=(k)=>[x0+(x1-x0)*k+d,y0+(y1-y0)*k+Math.abs(d)*.3]; const p=q(.24),z=q(.76); D.l(`M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${z[0].toFixed(1)} ${z[1].toFixed(1)}`,15,'#54110e'); D.l(`M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${z[0].toFixed(1)} ${z[1].toFixed(1)}`,8,c08_R) } };
const c08_propio=(D,t)=>{ const u=tt-t; filas7(D,{n:60,x0:200,x1:1720,y0:640,y1:880,s0:.46,s1:1,farol:.8,luces:1,ralo:.4}); const q=Math.sin(u*3.2); D.v(`M-100 1200Q300 ${900+30*q} 640 ${760+50*q}Q720 ${750+50*q} 730 ${800+50*q}Q700 ${860+40*q} 520 960L200 1300z`,'#8a93a6',10,14,10); D.v(`M2020 1200Q1620 ${900-30*q} 1280 ${760-50*q}Q1200 ${750-50*q} 1190 ${800-50*q}Q1220 ${860-40*q} 1400 960L1720 1300z`,'#8a93a6',10,14,10); D.l(`M560 ${880+40*q}l30 30M500 ${920+40*q}l30 30M1360 ${880-40*q}l-30 30M1420 ${920-40*q}l-30 30`,6,c08_R) };
// rayitas y aros alrededor de cada golpe
const c08_toque=(D,X,Y,G)=>{ for(const x of G){ const u=tt-x; if(u<0||u>.42)continue; const k=u/.42,a=1-k; capa(a,()=>{ for(let i=0;i<16;i++){ const g=i/16*6.283+.1,c=Math.cos(g),q=Math.sin(g)*.72,r0=150+46*k,r1=r0+34*a+8; D.l(`M${(X+c*r0).toFixed(1)} ${(Y+q*r0).toFixed(1)}L${(X+c*r1).toFixed(1)} ${(Y+q*r1).toFixed(1)}`,9,'#f3dca8') } }) } };
// los golpecitos en la barriga de la foca: la tela se abomba desde dentro, en los nudillos, y nadie los contesta
const c08_panza=(E,G)=>caseta7({...E,cam:'barra',gente:D=>{ let k=0; for(const x of G){ const u=tt-x; if(u>0&&u<.26)k=Math.max(k,Math.sin(u/.26*Math.PI)) } if(k<.02)return; D.g(`translate(672 668) scale(${(.7+.3*k).toFixed(3)})`,()=>{ for(const r of[76,64,52,40,28])D.f(el(-r*.06,-r*.08,r,r*.8),`rgba(214,224,236,${(.13*k).toFixed(3)})`); [[-36,8],[-13,-6],[12,-7],[35,6]].forEach(([x,y])=>{ D.f(el(x,y,13,14),'#c3cfdc'); D.l(`M${x-13} ${y+5}q13 14 26 0`,4.5,'#3a4658'); D.f(el(x-4,y-5,4,3.4),'#eef4fa') }); for(let i=0;i<14;i++){ const a=i/14*6.283+.2,r=78,c=Math.cos(a),q=Math.sin(a)*.82; D.l(`M${(c*r).toFixed(1)} ${(q*r).toFixed(1)}L${(c*(r+20*k)).toFixed(1)} ${(q*(r+20*k)).toFixed(1)}`,4,'#3a4658') } }) }});
const c08_ocho=(D,t)=>{ const T=D.T; D.gros=.85; for(let i=0;i<15;i++){ const x=420+(i%5)*130,y=330+Math.floor(i/5)*190; D.l(`M${x} ${y}l${6-i%3*5} 120`,10); if(i<7&&tt>t+.15+i*.07)D.l(`M${x-44} ${y+104}L${x+50} ${y+16}`,9,c08_R) } escribe(D,1130,560,230,'8',c08_R,-4,t+.6,.25); escribe(D,1290,560,100,'noches',T,-3,t+.8,.3) };
// Tim, atando: los suyos van y vienen alrededor de los tres de Beto
const c08_ata=(E,t,z)=>caseta7({...E,cam:'gancho',cuelgan:['pulpo'],op:{pulpo:{beto:40,delante:0,ojos:{animo:'pena',mx:-1,my:.7},t1:[-130,-66+10*Math.sin(tt*2)],t2:[-96,-52],t3:[-62,-60-10*Math.sin(tt*2.3)],t5:[-96+46*Math.cos(tt*4),-88+20*Math.sin(tt*4)],t4:[-20,-96],t6:[150,-60]}},post:D=>{ const k=c01((tt-t)/(z-t)),n=Math.floor(k*6); for(let i=0;i<n;i++)D.l(`M${660+i*3} ${818+i*9}q84 ${26-i} 190 -4`,5,'#bcd8d4') }});
const c08_sitios=(D,t)=>{ const T=D.T; D.gros=.85; const L=[['el tiovivo',360,360],['las tazas',360,520],['la noria',360,680],['los coches',360,840],['el túnel',1040,360],['los espejos',1040,520],['los camiones',1040,680]]; L.forEach(([s,x,y],i)=>{ D.t(x,y,92,s,T,-1.5); const q=t+.1+i*.2; if(tt>q){ const k=c01((tt-q)/.16),w=s.length*42; D.l(`M${x-20} ${y-24}L${x-20+w*k} ${y-36}`,9,c08_R) } }); escribe(D,1040,850,120,'¿y ahora?',c08_R,-4,t+1.7,.35) };
// ── la escena del gancho: lo mismo que en el capítulo 0 ──
const c08_az=(i,j=0)=>{ const v=Math.sin(i*127.1+j*311.7+7.7)*43758.5453; return v-Math.floor(v) };
const c08_GENTE=(t,n=130)=>{ const G=[], Q=[[2500,2450,160,90],[2500,2200,170,160],[2500,1950,150,160],[2500,1700,140,120],[1560,2440,330,40],[3160,2430,260,40],[4150,2210,360,40],[900,2170,330,40],[1560,1870,320,40],[3280,1860,300,40],[2460,1440,420,50],[3900,1600,420,40]]; for(let i=0;i<n;i++){ const [x,y,a,b]=Q[i%Q.length], v=.16+c08_az(i,3)*.2; G.push([x+(c08_az(i)*2-1)*a+Math.sin(tt*v+i)*a*.5,y+(c08_az(i,1)*2-1)*b+Math.cos(tt*v*.8+i*2)*b*.3,i]) } return G.sort((p,q)=>p[1]-q[1]) };
const c08_arriba=(E,t)=>arriba7({...E,gente7:c08_GENTE(t),caz:[2500+40*Math.sin(tt*.3),2330-(tt-t)*26]});
const c08_busca=E=>calle7({...E,cam:'fondo',gente:D=>filas7(D,{n:110,x0:120,x1:1800,y0:640,y1:1060,s0:.46,s1:1.5,anda:1,farol:.9,luces:1,ralo:.35,mira:[960+900*Math.sin(tt*.9),800]})});
const c08_caseta=(E,t)=>caseta7({...E,gente:D=>{ [[3,-210,150],[8,2210,-150],[12,-420,160]].forEach(([i,x,v],j)=>pub7(D,i,x+(tt-t)*v,1146+j*6,1.55,{vista:'fig',farol:1,...POSE.andar((tt-t)*3.4+j),mira:v>0?1:-1})) }});
const c08_dentroF=(E,t)=>caseta7({...E,cam:'gancho',cuelgan:['gael',null,'pulpo'],gente:D=>dentro7(D,'nico',960,1000,2.5,{punt:24,tel:0,animo:['panico','normal',sv(t+.3,t+.8)],mx:.6*Math.sin(tt*2.2),my:-.2})});
const c08_pasa=(E,T,o={})=>{ const u=tt-T, f=Math.min(u,3.3)*2.9, x=1690-f*paso7('cazador','anda')*1.6, q=o.farol==null?0:o.farol<0?1:sv(o.farol+.1,o.farol+.6), ve=()=>caseta7({...E,cam:'detras',...(o.boca!=null?{nico:0,cuelgan:[{q:'iris',x:800},{q:'pulpo',x:1085},{q:'gael',x:1720}]}:{}),N:o.N,gente:D=>{ cazador7(D,x,960,1.6,q>0?{pose:['anda','farol',q],f,mira:-1}:{pose:'anda',f,mira:-1}) },velas:[[x-110,560,1]],...o.c}); o.boca!=null?porBoca(ve,o.boca):ve() };
// desde la calle: el farol pasa por delante de cada peluche
const c08_uno=(E,a,b)=>{ const k=c01((tt-a)/(b-a)), x=li(620,1180,k), f=(tt-a)*2.6; return caseta7({...E,luz:'media',op:{nico:{punt:24,ojos:{animo:'aprieta'}}},gente:D=>cazador7(D,x,1146,1.62,{pose:['anda','farol',.999],f,mira:1}),velas:[[x+150,560,1,2.1],[x-260,620,.5,1.4],[960,620,.6,3]]}) };
// ── los que se bajan ──
const c08_cae=(E,g)=>caseta7({...E,cam:'gancho',gente:D=>{ const u=tt-g, y=u<0?1040-5200*u*u-0*u:1040, a=u>0?Math.exp(-u*7)*Math.sin(u*16):0; if(u>-.5){ D.brillo(el(960,1044,150*c01(1+u*2),20),'#170b2b',.45); traje7(D,'foca',960,Math.min(1040,y),2.33,{pose:u>0?['quieto','encogido',Math.max(0,.45*Math.exp(-u*3.2))]:'cuelga',cab:-7*a,botones:sv(g+.9,g+1.3)}) } }});
const c08_escucha=(E,t)=>caseta7({...E,cam:'detras',N:{punt:24,ojos:{animo:'panico',mx:.9}},gente:D=>cazador7(D,1400,960,1.6,{pose:['farol','escucha',sv(t+.5,t+1.3)],mira:-1}),velas:[[1290,620,1]]});
const c08_sombras=(E,t,a,b)=>caseta7({...E,cam:'mostrador',sombras:[['foca',a,sv2(c01((tt-t-.3)/2))],['pinguino',b,sv2(c01((tt-t-1)/2))]]});
// uno a cada lado, hacia nosotros, con los brazos colgando
const c08_rozan=(E,t)=>caseta7({...E,cam:'gancho',cuelgan:[{q:'nico',ojos:{animo:'panico',mx:.8*Math.sin(tt*2)},bal:1.2}],gente:D=>{ const u=tt-t; for(const [q,X,d] of[['foca',470,0],['pinguino',1450,.5]]){ const k=c01((u-d)/4.2),s=2+1*k; traje7(D,q,960+(X-960)*(1+.28*k),1010+150*k,s,{pose:'anda',f:(u-d)*3.1,mira:0}) } }});
const c08_salen=(E,t)=>calle7({...E,cam:'fondo',gente:D=>{ const u=tt-t; filas7(D,{n:60,x0:260,x1:1660,y0:640,y1:850,s0:.46,s1:.98,anda:1,farol:.9,luces:1,ralo:.3}); for(const [q,x,d] of[['cos8',1180,-40],['pinguino',1010,10],['foca',780,60]]){ const y=1000+d-u*46; traje7(D,q,x,y,1.59*(y-470)/610,{pose:'anda',f:u*3+d,mira:0,vuelta:180}) } }});
const c08_vuelve=(E,t)=>calle7({...E,cam:'fondo',gente:D=>{ filas7(D,{n:60,x0:260,x1:1660,y0:640,y1:850,s0:.46,s1:.98,anda:1,farol:.9,luces:1,ralo:.3}); traje7(D,'foca',960,1010,1.6,{pose:'quieto',vuelta:180*(1-sv(t+.45,t+1.2))}) }});
const c08_habla=(E,t)=>caseta7({...E,cam:'detras',N:{punt:24,ojos:{animo:'panico',mx:.9}},gente:D=>cazador7(D,1400,960,1.6,{pose:['escucha','farol',sv(t+.3,t+1.1)],mira:tt>t+1?0:-1}),velas:[[1300,540,1]]});
