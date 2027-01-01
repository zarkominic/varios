// 2 · Noche 1: La caseta de los premios · te enganchan y apagan la luz · una voz normal en la oscuridad · Iris, Tim, Beto y Gael, por fuera y por dentro · cuarenta agujeritos, a tinta · la aleta que señala · once bocas cosidas
capitulo(2, m=>{ const {P,E,en,tras,ini,fin,S,R,FIN}=m;
  const N={...E,luz:'luna'}, F={...E,luz:'feria'}, CU=['iris',null,'gael','pulpo'], SO=c02_sombra, DORM={iris:{ojos:{lid:1}},gael:{ojos:{lid:1}},pulpo:{ojos:{lid:1},ojosB:{lid:1}}};
  P(0,portadilla('Noche 1','La caseta de los premios',0,c02_portada,60),[0,0,1920],[60,34,1800]); S(.1,'papel'); S(.5,'lapiz'); S(1.1,'lapiz',{g:.6}); S(1.7,'raya',{dur:.3,g:.4});

  // ── p0 · el gancho
  { const t=ini(0,-.1); P(t,()=>c02_calma(N,t),[330,150,1260],[430,230,1060]); S(t+.3,'blando',{g:.5}); S(t+.9,'blando',{g:.45}) }
  { const t=en(0,'y eso es lo',-.05); P(t,()=>bocaC7({luz:'luna',punt:5,ojos:{animo:'susto',mx:.5*Math.sin(tt*3)}}),[200,110,1520],[420,240,1080]); S(t+.9,'latido',{n:1,g:.8}) }
  { const t=en(0,'Te dice que mañana',-.05); P(t,()=>c02_codo(N,t,2250),[1960,350,1200],[2240,380,1120]); for(let i=0;i<4;i++)S(t+.25+i*.62,i%2?'blando':'pasos',{dur:.2,g:.5}) }
  { const t=en(0,'a la caseta de',-.05); P(t,()=>c02_llega({...N,post:SO},t,CU,DORM),[-330,-260,2300],[-120,-60,1960]); S(t+.3,'pasos',{dur:.8,g:.4}); R(t+.15,t+5.4,'LA CASETA',5,5) }
  { const t=en(0,'donde cuelgan los',-.05); P(t,()=>caseta7({...N,cuelgan:CU,op:DORM}),[980,420,880],[1120,400,820]); S(t+.5,'crujido',{dur:.6,g:.45}) }
  { const t=en(0,'y te engancha',-.05); P(t,()=>ganchoC7({luz:'luna',quien:'nico',sinT:1,k:.55*(1-sv(t+.2,t+1.3)),post:D=>{ const k=sv(t+1.35,t+1.9),q=sv(t+.2,t+1.3); manoC(D,1135+k*500,li(540,760,q)+k*180,-158,1.5,{ropa:'guardia7',agarra:'pinza',esp:-1}) }}),[330,120,1260],[420,160,1080]); S(t+.35,'roce',{dur:.4,g:.6}); S(t+1.2,'gancho',{g:.9}) }
  { const t=en(0,'a un palmo',-.05); P(t,()=>c02_hilera(N,{bal:1.6}),[200,520,960],[300,620,760]); S(t+.4,'crujido',{dur:.5,g:.5}) }
  { const t=en(0,'con mucho cuidado',-.05); P(t,()=>c02_alisa(N,t),[330,150,1260],[400,190,1080]); S(t+.3,'roce',{dur:.5,g:.5}); S(t+1.1,'roce',{dur:.5,g:.5}) }
  { const t=en(0,'y luego apaga',-.05), z=en(0,'y se va',-.05); P(t,()=>c02_apaga({...E,luz:tt<z?'media':'luna'},t,z),[330,120,1560],[440,164,1385]); S(t+.4,'pasos',{dur:.3,g:.4}); S(z-.02,'interruptor'); S(z+.45,'pasos',{dur:.5,lejos:.6,g:.4}) }
  { const t=en(0,'Te quedas ahí',-.05); P(t,()=>c02_hilera(N,{bal:2.6,ojos:{animo:'susto',mx:.8*Math.sin(tt*1.5)}}),[0,0,1920],[130,60,1660]); S(t+.3,'crujido',{dur:.5,g:.6}); S(t+1.3,'crujido',{dur:.5,g:.5}) }
  { const t=en(0,'gritando con esa',-.05); P(t,()=>c02_dentro(N,'nico',960,1000,2.5,{tel:0,animo:'panico',grita:.55+.45*Math.sin((tt-t)*9),gira:4*Math.sin((tt-t)*6)}),[500,130,920],[590,180,740]); S(t+.3,'blando',{g:.6}); S(t+.9,'latido',{n:2,g:.7}) }
  { const t=en(0,'que quieres un abrazo',-.05); P(t,()=>c02_hilera(N,{bal:2.2,mano:[-120+14*sn(2),-330],mano2:[120-14*sn(2.3),-330],ojos:{animo:'panico'}}),[130,110,960],[180,130,860]); S(t+.5,'viento',{dur:1,g:.3}) }
  { const t=en(0,'hasta que alguien',-.05); P(t,()=>porBoca(()=>c02_negrura(N,t),5),[60,34,1800],[230,130,1460]); S(t+.3,'crujido',{dur:.5,g:.35}); S(t+1.3,'latido',{n:1,g:.7}) }
  { const t=en(0,'con una voz normal',-.05); P(t,()=>c02_hilera(N,{bal:1.2*(1-.6*sv(t+1.6,t+2.6)),ojos:{animo:['susto','duda',sv(t+.5,t+1)],mx:.9}},{ojos:{animo:'normal',mx:-.8,habla:1}}),[960,170,860],[420,120,1260]); S(t+.5,'crujido',{dur:.3,g:.35}) }

  { const t=en(0,'porque fuera',-.05); P(t,()=>calle7({...N,cam:'fondo'}),[330,190,1260],[60,34,1800]); S(t+.2,'viento',{dur:1.6,g:.5}) }

  // ── p1 · quiénes son
  { const t=ini(1,-.1); P(t,()=>caseta7({...N,bal:1,post:SO,velas:[[750,720,.5*sv(t,t+1),1.44],[1400,720,.5*sv(t,t+1),1.56]]}),[30,20,1850],[130,130,1650]); S(t+.4,'crujido',{dur:.4,g:.4}); S(t+1.6,'pop',{g:.3}) }
  { const t=en(1,'Iris tiene veinte',-.05); P(t,()=>caseta7({...N,cam:'gancho',cuelgan:['iris'],post:c02_sombraI,op:{iris:{ojos:{animo:'sonrie',mx:.4}}},velas:[[960,100,.56,1.5]]}),[440,-330,1100],[560,-230,860]); S(t+.4,'pop',{g:.35}) }
  { const t=en(1,'y va dentro',-.05); P(t,()=>c02_dentro(N,'iris',960,1010,1.84,{punt:E.iris,mx:.3,my:-.4}),[60,34,1800],[430,290,1060]); S(t+.4,'whoosh',{g:.3}); S(t+1.1,'roce',{dur:.3,g:.4}) }
  { const t=en(1,'porque a ella',-.05); P(t,hoja(D=>c02_fotos(D,t)),[60,34,1800],[170,96,1600]); S(t+.1,'papel',{g:.6}); S(t+.9,'toc',{g:.5}); S(t+1.5,'lapiz',{g:.6}) }
  { const t=en(1,'Tim y Beto',-.05); P(t,()=>c02_dentro(N,'pulpo',960,1000,2.3,{tim:E.tim,beto:E.beto===40?17:E.beto}),[60,40,1800],[430,210,1060]); S(t+.3,'pop',{g:.35}); S(t+.8,'pop',{g:.35}); S(t+1.8,'roce',{dur:.3,g:.35}) }
  { const t=en(1,'y comparten un',-.05); P(t,()=>caseta7({...N,cam:'gancho',cuelgan:['pulpo'],op:{pulpo:{beto:17,ojos:{animo:'normal',mx:.6},ojosB:{animo:'enfado',mx:-.6}}},velas:[[960,420,.56,1.56]]}),[420,110,1080],[560,190,800]); S(t+1,'pop',{g:.3}); S(t+1.7,'pop',{g:.3}) }
  { const t=en(1,'que era lo único',-.05); P(t,()=>c02_talla({...E,luz:'tarde'},t),[1750,330,1260],[1830,360,1120]); S(t+.5,'crujido',{dur:.4,g:.4}); S(t+1.3,'roce',{dur:.3,g:.4}) }
  { const t=en(1,'y en el que llevan',-.05); P(t,()=>c02_tira({...E,luz:'tarde'},t),[2700,300,1320],[2920,410,940]); S(t+.3,'blando',{g:.5}); S(t+.9,'roce',{dur:.3,g:.6}); S(t+1.6,'blando',{g:.5}); S(t+2.1,'roce',{dur:.3,g:.5}); S(t+3,'roce',{dur:.3,g:.5}) }
  { const t=en(1,'El que te ha',-.05); P(t,()=>c02_hilera(N,{ojos:{animo:'normal',mx:.9}},{ojos:{animo:'normal',mx:-.6}}),[620,60,1280],[760,110,1110]); S(t+.6,'crujido',{dur:.4,g:.35}) }
  { const t=en(1,'que va en una morsa',-.05); P(t,()=>c02_gael(N,{ojos:{animo:'normal',mx:-.5}}),[1000,360,640],[1020,130,600]); S(t+1,'pop',{g:.35}) }
  { const t=en(1,'y que habla poco',-.05); P(t,()=>c02_dentro(N,'gael',960,1000,2.5,{punt:38,habla:0}),[520,160,880],[600,200,720]); S(t+.5,'roce',{dur:.3,g:.3}); S(t+1.8,'latido',{n:1,g:.4}) }
  { const t=en(1,'y cuando se te',-.05); P(t,()=>porBoca(()=>caseta7({...N,cam:'gancho',cuelgan:['gael'],op:{gael:{ojos:{animo:'normal'}}},velas:[[960,440,.56*sv(t+.2,t+1.6),1.68]]}),5),[130,70,1660],[330,180,1260]); S(t+1.2,'respira',{dur:.8,g:.5}) }
  { const t=en(1,'por qué',-.05); P(t,()=>bocaC7({luz:'luna',quien:'gael',punt:38,ojos:{animo:'normal',mx:.2*sn(1)}}),[60,34,1800],[560,290,800]); S(t+.7,'latido',{n:1,g:.8}); S(t+2.2,'latido',{n:1,g:.7}) }

  // ── p2 · las reglas
  { const t=ini(2,-.1); P(t,()=>c02_hilera(N,{ojos:{animo:'duda',mx:.9}},{ojos:{animo:'normal',mx:-.8,habla:1}}),[130,40,1660],[600,90,1180]); S(t+.9,'crujido',{dur:.4,g:.4}) }

  { const t=en(2,'Los agujeritos de',-.05); P(t,hoja(D=>c02_cuarenta(D,t)),[60,34,1800],[150,84,1620]); S(t+.05,'lapiz'); S(t+.6,'raya',{dur:.9,g:.5}); S(t+1.7,'lapiz') }
  { const t=en(2,'y cada vez que',-.05); P(t,()=>porBoca(()=>c02_ven(F),4),[130,70,1660],[330,220,1260]); S(t+.4,'retumbo',{dur:1,g:.3}); S(t+1.3,'latido',{n:1,g:.6}) }
  { const t=en(2,'el traje da',-.05); P(t,()=>bocaC7({punt:5,k:c01((tt-t-.15)/1.2),ojos:{animo:['risa','aprieta',sv(t+.2,t+.5)]}}),[20,190,1000],[30,250,800]); S(t+.35,'puntada'); S(t+1.3,'tic',{g:.7}) }
  { const t=en(2,'y tú ya llevas',-.05); P(t,()=>calle7({...F,cam:'fondo',gente:D=>traje7(D,'nico',960,1120,2.1,{pose:'baila',f:(tt-t)*6.2,punt:5,ojos:{animo:'risa'}})}),[330,190,1260],[400,230,1120]); S(t+.2,'blando',{g:.6}); S(t+.8,'blando',{g:.5}); S(t+1.4,'blando',{g:.6}) }
  { const t=en(2,'Entre ustedes no',-.05); P(t,()=>caseta7({...N,op:{iris:{ojos:{animo:'sonrie',mx:.8}},nico:{ojos:{animo:'normal',mx:.6*Math.sin(tt*2)},mano:[-130,-300-14*Math.sin(tt*6)]},gael:{ojos:{mx:-.5}},pulpo:{beto:17,ojos:{animo:'sonrie',mx:-.5},ojosB:{mx:-.8}}},post:SO,velas:[[750,720,.75,1.44],[1300,720,.75,1.56]]}),[60,40,1800],[160,130,1620]); S(t+.5,'roce',{dur:.3,g:.4}) }
  { const t=en(2,'porque solo cuentan',-.05); P(t,()=>carteles7({que:'taquilla',k:.1+.72*c01((tt-t)/2)}),[0,0,1920],[40,40,1840]); S(t+.75,'metal',{g:.45}); S(t+1.6,'papel',{g:.6}) }
  { const t=en(2,'y los que cobran',-.05); P(t,()=>c02_cobran(F),[300,220,1260],[420,290,1060]); S(t+.4,'toc',{g:.45}) }
  { const t=en(2,'y a él le quedan',-.05); P(t,()=>bocaC7({luz:'luna',quien:'gael',punt:38,ojos:{animo:'normal',my:.2}}),[480,230,960],[670,410,580]); S(t+.5,'tic',{g:.6}); S(t+1,'tic',{g:.6}) }
  // ya están todos en la calle, a oscuras y callados; a la hora, las luces
  { const t=en(2,'Cada noche, de',-.05), z=en(2,'abre La',-.02); P(t,()=>c02_abre(E,tt<z),[60,34,1800],[260,150,1400]); S(t+.3,'roce',{dur:1,g:.7}); S(z,'interruptor',{g:.9}); S(z+.05,'boom',{g:.35}) }
  { const t=en(2,'y el público paga',-.05); P(t,()=>arriba7({...F,gente7:c02_GENTE(t),caz:[2500+30*Math.sin(tt*.3),2000-(tt-t)*24]}),[900,620,3000],[1400,1000,2100]); S(t+.2,'pasos',{dur:2.4,lejos:.8,g:.5}); S(t+1.2,'organillo',{dur:2.2,lejos:1,g:.4}) }
  { const t=en(2,'La feria se queda',-.05); P(t,hoja(D=>c02_quince(D,t)),[60,34,1800],[130,74,1660]); S(t+.05,'lapiz'); S(t+.5,'raya',{dur:1.2,g:.5}) }
  { const t=en(2,'y no piensa irse',-.05); P(t,()=>prado7({...F,de:'noche'}),[330,190,1260],[620,330,820]); S(t+.3,'viento',{dur:1.5,g:.4}); S(t+1.8,'tararea',{dur:1.6,lejos:1,nota:3,g:.5}) }

  // ── p3 · la fila de arriba
  { const t=ini(3,-.1); P(t,()=>bocaC7({luz:'luna',punt:5,ojos:{animo:'duda',mx:.9,my:.1}}),[330,190,1260],[440,250,1040]); S(t+1.2,'respira',{dur:.8,g:.5}) }
  { const t=en(3,'y Gael tarda',-.05); const a=en(3,'Levanta una aleta',-.05), z=en(3,'y señala la',.35); P(t,()=>c02_aleta(N,sv2(c01((tt-a-.1)/(z-a)))),[900,170,900],[900,40,1040]); S(t+.5,'latido',{n:1,g:.7}); S(a+.3,'roce',{dur:.8,g:.55}); S(a+1.5,'crujido',{dur:.5,g:.5}) }
  { const t=en(3,'barra de arriba',-.15); P(t,()=>c02_aleta(N,1,1),[0,0,1920],[0,-440,2000]); S(t+.3,'crujido',{dur:.8,g:.5}); S(t+1.6,'boom',{g:.45}); R(t+1.9,t+9.5,'LA CASETA',5,5) }
  { const t=en(3,'que no te habías',-.05); S(t+.5,'latido',{n:1,g:.9}) }
  // los once, enteros y de frente: las caras, encendidas; los de abajo, a oscuras
  { const t=en(3,'Son once',-.1); P(t,()=>caseta7({...N,velas:[[420,290,.8,1.2],[960,290,.8,1.3],[1500,290,.8,1.2]]}),[150,-10,1620],[230,30,1480]); S(t+.3,'crujido',{dur:.6,g:.5}) }
  { const t=en(3,'un burro',-.4), a=en(3,'una foca',-.02), z=en(3,'y un pingüino',.16); P(t,()=>caseta7({...N,cam:'barra',velas:[[1860,420,.56,1.44]]}),[1480,190,760],[1520,210,680]); S(t+.1,'boom',{g:.35});
    P(a,()=>caseta7({...N,cam:'barra',velas:[[660,420,.56,1.44]]}),[290,190,740],[330,215,660]); S(a+.1,'boom',{g:.35});
    P(z,()=>caseta7({...N,cam:'barra',velas:[[2660,480,.56,1.44]]}),[2280,190,760],[2300,330,760]); S(z+.1,'boom',{g:.35}); S(z+1.2,'roce',{dur:.3,g:.4}) }
  { const t=en(3,'y todos tienen',-.05); P(t,()=>caseta7({...N,cam:'barra',velas:[[660,450,.6,1.5],[1260,450,.6,1.5],[1860,450,.6,1.5],[2460,450,.6,1.5]]}),[780,230,1020],[1700,230,1020],{lin:1}); S(t+.9,'latido',{n:1,g:.8}) }
  { const t=en(3,'bien apretado',-.05); P(t,()=>bocaC7({luz:'luna',quien:'foca',punt:40,ojos:0}),[130,280,860],[930,280,860]); S(t+.1,'roce',{dur:1.3,g:.7}) }
  { const t=en(3,'Gael dice que',-.05); P(t,()=>porBoca(()=>c02_gael(N,{gy:-.7,ojos:{animo:'pena',mx:.1,my:-.9}}),5),[700,40,1240],[790,90,1060]); S(t+1.2,'crujido',{dur:.4,g:.35}) }
  { const t=en(3,'que se llamaba',-.05); P(t,hoja(D=>c02_marina(D,t)),[60,34,1800],[170,90,1600]); S(t+.05,'lapiz'); S(t+.8,'lapiz',{g:.7}); S(t+1.9,'raya',{dur:.5,g:.5}) }
  { const t=en(3,'En tu bolsillo',-.05); P(t,()=>c02_dentro(N,'nico',960,1000,2.5,{punt:5,vibra:1,animo:'susto',my:.9,mx:-.3}),[520,120,900],[620,400,700]); S(t+.9,'zumbido',{dur:.9,g:.6}) }
  { const t=en(3,'y esta vez',-.05), z=en(3,'se cansa',.1); P(t,()=>telC7({vibra:1-sv(z-.1,z+.1),perdidas:tt>z+.5?2:0}),[330,150,1260],[480,240,960]); S(t+.1,'zumbido',{dur:1.3,g:.7}); S(z+.55,'toc',{g:.5}); S(FIN-.6,'latido',{n:1,g:.8}) }
});
// ── lo de este capítulo ──
const c02_R='#b3261e';
// la fila de arriba, en sombra hasta que Gael la señala (la silueta rodea la cabeza de Iris)
const c02_sombra=D=>{ for(let i=0;i<14;i++)capa(.11,()=>{ const y=488-i*8,r=74+i*5,T=216-i*3.5; D.f(`M150 110H1770V${y}H${330+r}V330Q${330+r} ${T} 330 ${T}Q${330-r} ${T} ${330-r} 330V${y}H150z`,'#0b0a24') }) };
// lo mismo, con Iris sola y de cerca
const c02_sombraI=D=>{ for(let i=0;i<16;i++)capa(.1,()=>{ const y=36-i*7,r=150+i*3.6,T=-200-i*4; D.f(`M-300 -800H2300V${y}H${955+r}V-40Q${955+r} ${T} 955 ${T}Q${955-r} ${T} ${955-r} -40V${y}H-300z`,'#0b0a24') }) };
const c02_portada=D=>{ D.gros=.85; D.l('M1060 200H1760',12); for(const [x,i] of[[1150,0],[1330,1],[1510,2],[1680,3]]){ D.l(`M${x} 200V262q0 26 18 26q18 0 18 -20`,7); if(i!==1)D.g(`translate(${x+6} 300)`,()=>{ D.p('M-40 30Q-52 -14 0 -18Q52 -14 40 30Q56 74 44 190H14V210H-14V190H-44Q-56 74 -40 30z',['#d9a05a','','#9aa0aa','#9a7ab0'][i],7); D.l('M-26 44Q0 60 26 44M-16 40v16M0 44v18M16 40v16',5,c02_R); D.k(-14,14,5); D.k(14,14,5) }) } D.sec=null; escribe(D,1268,420,84,'¿tú?',c02_R,-4,1,.25); D.l('M1000 640H1800M1010 640V900M1790 640V900',9); escribe(D,1180,800,130,'PREMIOS',c02_R,-1,1.2,.4) };
// el Guardia, tranquilo, y tú agitándote a su lado
const c02_calma=(E,t)=>calle7({...E,cam:'fondo',gente:D=>{ const u=tt-t; traje7(D,'nico',690,1130,1.95,{pose:['brazos','quieto',.5+.5*Math.sin(u*7)],punt:5,ojos:{animo:'panico',mx:.9},cab:6*Math.sin(u*6)}); gen(D,'guardia',1080,1170,2.15,{carrete:1,mx:-.4,gira:1.5*Math.sin(tt)}) },velas:[[900,800,.56,1.80]]});
const c02_codo=(E,t,x0)=>calle7({...E,cam:'lado',gente:D=>{ const u=tt-t,f=u*3.1,x=x0+u*112,s=1.7; traje7(D,'nico',x+118*s,985,s,{pose:'anda',f:f+.5,mira:1,punt:5,ojos:{animo:'pena',mx:-.5},cab:5}); fig(D,'guardia',x,985,s,{...POSE.delCodo(f),carrete:1}) },velas:[[x0+260,760,.56,1.80]]});
const c02_llega=(E,t,cu,op)=>caseta7({...E,cuelgan:cu,op,gente:D=>{ const x=300+(tt-t)*120,f=(tt-t)*3.3; traje7(D,'nico',x+180,1144,1.5,{pose:'anda',f:f+.5,mira:1,punt:5,ojos:{animo:'pena'}}); fig(D,'guardia',x,1146,1.5,{...POSE.delCodo(f),carrete:1}) }});
// Nico y Gael, colgados, de cuerpo entero
const c02_hilera=(E,n={},g={})=>caseta7({...E,cam:'gancho',op:{nico:{punt:5,...n},gael:{ojos:{lid:1},...g}},velas:[[600,400,.5,1.50],[1320,400,.5,1.50]]});
const c02_gael=(E,g)=>caseta7({...E,cam:'gancho',op:{nico:{punt:5,ojos:{mx:.9}},gael:g},velas:[[1320,380,.56,1.56]]});
const c02_alisa=(E,t)=>caseta7({...E,cam:'gancho',cuelgan:[{q:'nico',bal:.3,ojos:{animo:'susto',mx:.9}},null],gente:D=>{ const k=Math.sin((tt-t)*4); fig(D,'guardia',905,1050,2.33,{mira:-1,carrete:1,m1:aMano('guardia',905,1050,2.33,712,640+50*k,-1),m2:aMano('guardia',905,1050,2.33,700,560,-1)}) },velas:[[720,440,.56,1.68]]});
// el interruptor: el Guardia al otro lado del mostrador. Después, a oscuras, se va
const c02_apaga=(E,t,z)=>caseta7({...E,cam:'detras',cuelgan:[{q:'iris',x:800},{q:'gael',x:1720}],N:{punt:5,ojos:{animo:'susto',mx:.8}},gente:D=>{ if(tt<z)gen(D,'guardia',1290,960,1.6,{carrete:1,br:[[96,62],[li(90,170,sv(t+.1,t+.6)),li(40,172,sv(t+.1,t+.6)),8]]}); else { const u=tt-z; genE(D,'guardia',1290+u*60,960-u*30,1.6-u*.1,{paso:u*6}) } }});
const c02_dentro=(E,q,x,y,s,o)=>caseta7({...E,cam:'gancho',cuelgan:[null],gente:D=>dentro7(D,q,x,y,s,{punt:5,...o}),velas:[[960,480,.56,1.80]]});
// la oscuridad: primero nada, después dos ojos donde no había nadie
const c02_negrura=(E,t)=>{ const k=sv(t+.9,t+1.5); return caseta7({...E,cam:'gancho',cuelgan:['gael'],op:{gael:{ojos:{animo:'normal',lid:1-k}}},post:D=>capa(.82-.5*k,()=>D.f('M-200 -200H2200V1300H-200z','#05030c'))}) };
const c02_fotos=(D,t)=>{ const T=D.T; D.gros=.85; foto(D,610,560,660,760,-3,t,C=>{ C.f('M-500 -500H500V500H-500z','#9fc4d8'); C.f('M-500 200H500V500H-500z','#a9b46a'); traje7(C,'iris',20,300,1.12,{pose:'saluda',punt:0,ojos:{animo:'risa'}}); pub7(C,2,-190,330,1.05,{}); pub7(C,'nino',210,336,1.2,{}) }); escribe(D,1120,380,116,'¡foto con',c02_R,-3,t+.7,.25); escribe(D,1130,500,116,'la jirafa!',c02_R,-3,t+.95,.25); escribe(D,1120,650,76,'(agachando la cabeza',T,-2,t+1.3,.35); escribe(D,1140,730,76,'sale entera)',T,-2,t+1.6,.25) };
// el perchero del pueblo anterior: un solo traje, y ellos son dos
const c02_talla=(E,t)=>calle7({...E,cam:'lado',gente:D=>{ D.brillo(el(2380,985,330,16),'#170b2b',.45); D.l('M2080 985V470H2680V985M2040 985H2120M2640 985H2720',20); D.l('M2080 985V470H2680V985M2040 985H2120M2640 985H2720',10,'#8b93a4'); D.l('M2160 470V530M2580 470V530',8); traje7(D,'pulpo',2380,930,1.5,{pose:'cuelga',vacia:1,tim:0,beto:0,varilla:60,bal:.4}); const k=sv(t+.9,t+1.3); genE(D,'tim',2130,1010,1.62,{cab:-8*k}); genE(D,'beto',2630,1012,1.62,{cab:8*k}) }});
// cada uno tira para su lado
const c02_tira=(E,t)=>calle7({...E,cam:'lado',gente:D=>{ const u=tt-t,k=Math.sin(u*3.4),x=3390+40*k; traje7(D,'pulpo',x,990,1.95,{pose:'anda',f:u*3.4,mira:0,tim:0,beto:0,inclina:7*k,ojos:{animo:'enfado',mx:.9},ojosB:{animo:'enfado',mx:-.9},t1:[-220,-150-30*k],t2:[-230,-70],t5:[230,-70],t6:[220,-150+30*k]}) }});
const c02_cuarenta=(D,t)=>{ const T=D.T; D.gros=.85; const B=(u,a)=>[430+1060*u,600-4*a*u*(1-u)]; dibuja(D,t-.05,.5,10,()=>{ D.l('M430 600Q960 300 1490 600Q960 900 430 600z',9) }); for(let i=0;i<40;i++){ if(tt<t+.45+i*.028)break; const a=i<20?190:-190,u=((i%20)+.5)/20,[x,y]=B(u,a); D.p(el(x,y+(i<20?-10:10),11),'#3a2f3a',5) } if(tt>t+1.2)for(let i=0;i<5;i++){ const s=i%2?-1:1,u=(Math.floor(i/2)+.5)/20,[x]=B(s>0?u:1-u,190),h=(190*4*u*(1-u)+14); D.l(`M${x-4} ${600-h}L${x+4} ${600+h}`,10,c02_R) } escribe(D,800,300,190,'40',c02_R,-4,t+.6,.25); escribe(D,640,930,84,'20 arriba y 20 abajo',T,-2,t+.85,.45) };
const c02_ven=E=>calle7({...E,cam:'entrada',puerta:1,gente:D=>{ filas7(D,{n:190,x0:-80,x1:2000,y0:690,y1:1080,s0:.56,s1:1.6,farol:.8,luces:1,mira:[960,1000],cuenta:1}) }});
const c02_abre=(E,osc)=>calle7({...E,luz:osc?'luna':'feria',cam:'fondo',gente:D=>filas7(D,{n:150,x0:-60,x1:1980,y0:690,y1:1090,s0:.72,s1:1.75,mira:[960,760],farol:osc?0:.8,luces:osc?0:1})});
const c02_cobran=E=>calle7({...E,cam:'fondo',gente:D=>{ gen(D,'guardia',730,1180,2.15,{carrete:1}); cazador7(D,1200,1190,1.95,{pose:'quieto'}) }});
const c02_GENTE=(t,n=130)=>{ const G=[], az=(i,j=0)=>{ const v=Math.sin(i*91.7+j*211.3+3.1)*43758.5453; return v-Math.floor(v) }, Q=[[2500,2450,160,90],[2500,2200,170,160],[2500,1950,150,160],[2500,1700,140,120],[1560,2440,330,40],[3160,2430,260,40],[4150,2210,360,40],[900,2170,330,40],[1560,1870,320,40],[3280,1860,300,40],[2460,1440,420,50],[3900,1600,420,40]]; for(let i=0;i<n;i++){ const [x,y,a,b]=Q[i%Q.length],v=.16+az(i,3)*.2; G.push([x+(az(i)*2-1)*a+Math.sin(tt*v+i)*a*.5,y+(az(i,1)*2-1)*b+Math.cos(tt*v*.8+i*2)*b*.3,i]) } return G.sort((p,q)=>p[1]-q[1]) };
const c02_quince=(D,t)=>{ const T=D.T; D.gros=.85; escribe(D,300,300,110,'15 noches por prado',T,-2,t-.1,.45); for(let i=0;i<15;i++){ if(tt<t+.45+i*.085)break; const x=360+(i%5)*120+Math.floor(i/5)*0,y=440+Math.floor(i/5)*170; D.l(`M${x} ${y}l${6-i%3*5} 110`,10,i===0?c02_R:T) } dibuja(D,t+.7,1,16,()=>{ D.p('M1180 760Q1300 640 1420 700Q1560 620 1720 760z','#a9b46a',7); D.v('M1310 700L1390 590L1470 700z','#b3261e',7,8,6); D.v('M1330 700H1450V750H1330z','#e6dcc2',6,6,5); D.l(el(1580,590,80),7); D.l('M1580 510V670M1500 590H1660M1580 670L1540 730M1580 670L1620 730',5) }); escribe(D,1210,880,76,'noche 1, aquí',c02_R,-3,t+1.5,.4) };
// la aleta: sube muy despacio y se queda señalando. arr:1 la fila de arriba encendida
const c02_aleta=(E,k,arr)=>caseta7({...E,cam:'gancho',op:{nico:{punt:5,ojos:{animo:'duda',mx:li(.9,.1,k),my:li(0,-.9,k)}},gael:{mano2:[li(104,128,k)+46*Math.sin(k*3.14),-li(50,352,k)],delante2:1,gy:-.55*k,ojos:{animo:'normal',my:-.8*k}}},velas:[[1320,360,.56,1.68],...(arr?[[400,-250,.8,1.7],[1000,-250,.8,1.7],[1600,-250,.8,1.7]]:[])]});
const c02_marina=(D,t)=>{ const T=D.T; D.gros=.85; dibuja(D,t-.05,1,16,()=>{ D.p('M600 900Q560 700 640 600Q600 420 760 400Q920 420 880 600Q960 700 920 900z','#9aa0aa',9); D.l('M620 720Q520 760 500 860M900 720Q1010 700 1040 590',9); D.p(el(700,520,24),'#2a2230',5); D.p(el(820,520,24),'#2a2230',5); D.p('M730 560h60l-30 26z','#3a2f3a',5); D.p(el(760,640,58,46),'#7a2a3a',8); D.l('M690 580l-90 -14M690 596l-90 10M830 580l90 -14M830 596l90 10',5) }); for(const [x,y,q] of[[1130,520,.9],[1270,410,1.15],[1420,500,1.4]])if(tt>t+q){ const b=8*Math.sin(tt*5+x); D.l(`M${x} ${y+b}v-110q40 10 50 50`,8,c02_R); D.p(el(x-20,y+b+4,26,20),c02_R,5) } escribe(D,300,280,130,'Marina',T,-3,t+.2,.35); escribe(D,1120,760,96,'(cantaba fatal)',c02_R,-3,t+1.9,.5) };
