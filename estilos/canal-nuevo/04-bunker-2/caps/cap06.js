// 6 · Día 18: Todos juntos
capitulo(6, m=>{ const {P,E,en,tras,ini,fin,S,R}=m;
  const CA={ropa:'camisa',sucio:.4}, tarde=(a,b,k=1)=>k*Math.round(8*sv(a,b))/8;            // la sonrisa llega tarde, a saltos (los falsos no se mueven seguido)
  const CALLE=(g,o={})=>calleM({cam:'voto',quien:[],gente:g,...o});                          // la calle vacía, para planos medios y cortos
  const VAC=Array(10).fill(null), CASA=['nina','nino','madre','padre','falFermin','capitan','falCartero',null,null,'falDama'];
  const RON=(t,n,g=.6,o={})=>{ for(let i=0;i<n;i++){ S(t+i*1.25,'retumbo',{dur:.75,g,...o}); S(t+i*1.25+.7,'roce',{dur:.4,g:g*.7,...o}) } };
  // la entrada, con el de verdad roncando
  const ENT=(o={},per={})=>entrada({hora:'noche',quien:'pocero',vela:.5,...o,persona:c06_ronca(per)});
  // a ras de tu colchón: la puerta del cuarto al fondo
  const RAS=(g,o={})=>cuartoG({cam:'mio',hora:'noche',ropa:'camisa',silla:'pocero',detras:0,fermin:0,foco:[600,780,620,'#c4d0fa',.95],gente:g,...o});
  P(0,portadilla('Día 18','Todos juntos',0,D=>c06_portada(D),140),[0,0,1920],[60,34,1800]);

  // ── p0 · la voz de los vuelos
  { const t=ini(0,-.05); P(t,()=>cocinaN({cam:'mesa',hora:'noche',amanece:1,frijoles:1,vela:1,hueco:.6,ropa:'camisa',cap:{pose:'quieto',lid:.3,mx:.9,my:li(.4,-.05,sv(t+.6,t+.85))},fermin:{pose:'sirve'}}),[180,250,1360],[270,310,1200]); S(t+.3,'metal',{g:.4}); S(t+1,'pajaros',{dur:1,g:.4}) }
  { const t=en(0,'lo que hay que hacer',-.05), z=en(0,'no duerma solo',-.05); P(t,hoja(D=>c06_solo(D,t,z)),[60,30,1800],[140,70,1660]); S(t,'papel'); S(t+.4,'lapiz'); S(z+.1,'raya',{dur:.3}) }
  { const t=en(0,'Reúnes a la calle',-.05); P(t,()=>calleM({cam:'silla',cap:0,quien:['pocero','padre','madre','nino','nina'],gente:D=>c06_llegan(D,t)}),[60,60,1800],[10,90,1640]); S(t+.1,'pasos',{dur:1.4,g:.5}); R(t+.2,en(0,'No puedes contar',-.1),'LA CALLE',10,3) }
  { const t=en(0,'te subes a una silla',-.05); P(t,()=>calleM({cam:'silla',cap:0,quien:['fermin','pocero'],gente:D=>c06_sube(D,sv(t+.1,t+.8))}),[-80,230,1280],[-80,110,1410]); S(t+.35,'crujido',{dur:.4,g:.7}); }
  { const t=en(0,'usas la voz',-.05); P(t,()=>cabinaNoche({pasaje:1,luz:1,post:()=>{ const D=Pintor('color'); D.gros=.6; c06_globo(D,960,262,tt-t-.15,'señores pasajeros…',1.5) }}),[210,30,1500],[270,60,1380]); S(t+.05,'campana',{g:.4}); S(t+.3,'zumbido',{dur:1.2,g:.35}) }
  { const t=en(0,'No puedes contar',-.05); P(t,()=>CALLE(D=>c06_cerca(D,{lid:.12,mx:sn(2.6)>0?.9:-.7,my:.5,sudor:1,br:[[104,28],[c06_mic()[0],c06_mic()[1]]]})),[560,150,860],[600,180,760]); S(t+.9,'gota',{g:.6}) }
  { const t=en(0,'delante de ti tienes',-.05); P(t,()=>calleM({cam:'silla',cap:0,quien:['pocero','padre','madre','nino','nina'],en:{pocero:[1060,866,1.76],padre:[840,866,1.8],madre:[1290,862,1.76],nino:[1500,890,1.86],nina:[1690,890,1.9]}}),[590,300,1240],[640,340,1140]); S(t+.4,'risa',{g:.25}) }
  { const t=en(0,'y a tres que no',-.05); P(t,()=>calleM({cam:'silla',cap:0,en:{pocero:[1060,866,1.76],padre:[840,866,1.8],madre:[1290,862,1.76],nino:[1500,890,1.86],nina:[1690,890,1.9],fermin:[950,1000,2.1],falCartero:[1230,1000,2.1],falDama:[1510,1000,2.1]},hueco:.6,p:{fermin:{sonrie:0},cartero:{sonrie:0},dama:{sonrie:0}}}),[640,340,1140],[680,375,1050]); S(t+.05,'boom',{g:.4}); }
  { const t=en(0,'y las tres te están',-.05), z=en(0,'con muchísimo interés',-.05); P(t,()=>CALLE(D=>c06_tres(D)),[150,330,760],[1010,330,760],{lin:1}); S(t+.1,'zumbido',{dur:1.6,g:.45});
    P(z,()=>CALLE(D=>c06_piernas(D)),[100,40,1720],[180,90,1560]); }
  { const t=en(0,'Así que hablas',-.05); P(t,()=>CALLE(D=>{ const b=Math.sin(tt*31)*2.4; c06_cerca(D,{lid:.35,mx:.3,my:-.3,gira:b*.8,br:[[38+b,62],[142+b,62]]}) }),[440,110,1100],[500,140,980]); S(t+.3,'viento',{dur:1.3,g:.6}) }
  { const t=en(0,'Dices que faltan',-.05), z=en(0,'que falta leña',-.05); P(t,hoja(D=>c06_frio(D,t,z)),[60,30,1800],[130,70,1680]); S(t,'papel'); S(t+.9,'viento',{dur:1,g:.5}); S(z+.3,'lapiz') }
  { const t=en(0,'y que sería mucho',-.05); P(t,()=>CALLE(D=>c06_publico(D,t)),[60,40,1800],[190,100,1640]); S(t+1.8,'tos',{g:.4}) }

  // ── p1 · la idea estupenda
  { const t=ini(1,-.05); P(t,()=>CALLE(D=>{ const a=sn(3)*4; c06_gen(D,'nino',560,1040,2.2,{mx:.6,my:-.6,gira:sn(1.4)*4}); c06_gen(D,'nina',1330,1040,2.2,{mx:-.6,my:-.6,gira:sn(1.1,1)*4}); c06_gen(D,'madre',930,1040,2.5,{lid:.12,mx:.8,sonrie:.3,habla:.35+.35*sn(11),gira:sn(1.7)*3,bebe:0,br:[[70,44],[li(80,-24,sv(t+.5,t+.9))+a,56]]}) }),[420,230,1140],[490,270,1000]); S(t+.7,'roce',{dur:.3,g:.5}) }
  { const t=en(1,'que es la única',-.05); P(t,()=>corte({...E.mundo,cielo:'dia',luz:'dia',hondo:0}),[5900,-3500,4500],[6450,-4080,4100]); S(t+.3,'whoosh',{g:.4}); S(t+1,'pajaros',{dur:1.3,g:.5}) }
  { const t=en(1,'El hombre del pozo',-.05), z=en(1,'encantado',-.05); P(t,()=>CALLE(D=>{ const q=sv(z,z+.25); fal(D,'cartero',1370,900,1.7,{hueco:.6,sonrie:0,mx:-.9}); c06_gen(D,'pocero',880,1040,2.5,{lid:.05,mx:-.2,sonrie:.5+.4*q,habla:.3+.4*Math.abs(sn(10)),gira:sn(2)*4,br:[[li(100,205,q)+sn(5)*4*q,li(28,54,q)],[li(80,-25,q)-sn(5)*4*q,li(28,54,q)]]}) }),[430,240,1100],[480,270,980]); S(z+.15,'palmada',{g:.5}) }
  { const t=en(1,'y que si alguien',-.05); P(t,()=>CALLE(D=>c06_pared(D,t)),[140,160,1500],[250,220,1300]); S(t+2,'respira',{dur:1.1,g:.6}) }
  const BJ=en(1,'cuando ya te estabas',-.05), FQ=en(1,'Fermín se quita',-.05);
  { const t=en(1,'Y entonces',-.05); P(t,()=>calleM({cam:'silla',cap:0,quien:['fermin'],en:{fermin:[930,985,2.05]},p:{fermin:{sonrie:0,mx:-1,my:-.2}},gente:D=>c06_baja(D,sv(BJ+.4,FQ-.25))}),[-70,100,1500],[10,100,1500]); S(BJ+.5,'crujido',{dur:.5,g:.7}) }
  { const t=FQ; P(t,()=>CALLE(D=>c06_fermin(D,830,1130,2.9,{q:Math.round(9*c01((tt-t-.2)/.75))/9})),[340,220,1000],[385,285,900]); S(t+.35,'roce',{dur:.6,g:.8}) }
  { const t=en(1,'y dice que al capitán',-.05), z=tras(1,'una idea estupenda',0); P(t,()=>CALLE(D=>c06_fermin(D,830,1130,2.9,{q:1,habla:tt<z?.28+.22*Math.sign(Math.sin((tt-t)*14)):0,sonrie:tarde(z+.1,z+.4)})),[430,375,820],[470,410,720]); S(t+.3,'zumbido',{dur:1.2,g:.3}) }
  { const t=en(1,'Los otros dos',-.05), a=en(1,'que estupenda',.12), b=a+.22, z=en(1,'casi a la vez',.35), h=x=>tt>x&&tt<x+.62?.3+.25*Math.sign(Math.sin((tt-x)*15)):0; P(t,()=>CALLE(D=>{ fal(D,'cartero',650,1120,2.75,{hueco:.7,habla:h(a),sonrie:tarde(z,z+.3),br:[[103,28],[77,28]]}); fal(D,'dama',1230,1120,2.75,{hueco:.7,habla:h(b),sonrie:tarde(z+.22,z+.52),br:[[103,28],[77,28]]}) }),[370,150,1180],[430,180,1040]); S(a,'pop',{g:.4}); S(b,'pop',{g:.4}) }
  { const t=en(1,'Pero alguien tendría',-.05); P(t,()=>CALLE(D=>c06_media(D,t)),[230,60,1500],[330,130,1300]); S(t+2.1,'latido',{n:1}) }
  { const z=en(1,'vigilando',0);
    P(z,()=>CALLE(D=>c06_fermin(D,830,1130,2.9,{q:1,hueco:1,habla:tt<z+.6?.3+.22*Math.sign(Math.sin((tt-z)*14)):0,sonrie:tarde(z+.95,z+1.2,.7)})),[520,408,620],[530,418,600]); S(z+.02,'boom',{g:.5}); S(z+1,'crujido',{dur:.2,g:.5}) }

  // ── p2 · los turnos
  { const t=ini(2,-.05); P(t,()=>calleM({cam:'silla',cap:0,quien:['pocero','padre','madre','nino','nina','fermin','falCartero','falDama'],hueco:.7,p:Object.fromEntries(['pocero','padre','madre','nino','nina'].map((q,i)=>{ const b=Math.max(0,Math.sin((tt-t)*7+i*1.3)); return [q,{gira:b*7-2,my:.5*b,lid:.3+.3*b}] }))}),[560,330,1260],[610,370,1150]); S(t+.3,'masca',{g:.4}) }
  { const t=en(2,'Tú notas que hay',-.05); P(t,()=>CALLE(D=>{ c06_gen(D,'padre',420,860,1.7,{mx:-.6}); const k=sv(t+.5,t+.9); c06_cerca(D,{lid:.3-.2*k,mx:li(.7,-.5,k),my:-.5*k,gira:-6*k+sn(.9),br:[[104,28],[-122+sn(4)*3,58]]}) }),[520,130,960],[580,170,820]); S(t+1.5,'latido',{n:1}) }
  { const t=en(2,'le das vueltas',-.05); P(t,hoja(D=>c06_vueltas(D,t)),[60,30,1800],[210,110,1500]); S(t,'papel'); S(t+.3,'raya',{dur:1}) }
  { const t=en(2,'y para cuando te',-.05); P(t,()=>CALLE(D=>c06_reparto(D,t)),[60,130,1500],[380,150,1420]); S(t+.4,'papel',{g:.6}); S(t+1.4,'lapiz',{g:.6}) }
  { const t=en(2,'El primero le toca',-.05), z=en(2,'hombre del pozo',-.05); P(t,()=>c06_lista(t,z),[330,130,1280],[400,175,1130]); S(z-.1,'lapiz'); S(z+.4,'lapiz') }
  { const t=en(2,'que se ofrece voluntario',-.05); P(t,()=>CALLE(D=>{ const k=sv(t+.2,t+.55), a=hasta('pocero',0,0,1,1,86,-262); c06_gen(D,'madre',560,900,1.8,{bebe:1,cuna:1,mx:.7}); fal(D,'dama',1400,900,1.8,{hueco:.7,sonrie:0,mx:-.9}); c06_gen(D,'pocero',960,1060,2.5,{lid:.05,sonrie:.7,habla:tt>t+1?.3+.4*Math.abs(sn(10)):0,mx:.2,gira:sn(1.7)*3,salta:Math.abs(Math.sin((tt-t)*6))*5*(1-sv(t+.9,t+1.2)),br:[[103,28],[li(77,a[0],k)+sn(4)*3*k,li(28,a[1],k)]]}) }),[380,90,1300],[450,130,1140]); S(t+.35,'whoosh',{g:.4}) }
  { const t=en(2,'no molesta a nadie',-.05); P(t,()=>CALLE(D=>{ [['cartero',500],['fermin',960],['dama',1420]].forEach(([q,x])=>fal(D,q,x,840,1.62,{hueco:.8,sonrie:0,mx:x<700?.7:x>1200?-.7:0,my:.1})); const j=Math.sin((tt-t)*15); c06_gen(D,'pocero',1190,1260,3.1,{lid:.75,rie:.55+.35*Math.abs(j),gira:4+j*1.6,salta:Math.abs(j)*5,mx:0}) }),[360,250,1180],[430,300,1060]); S(t+.2,'risa',{g:.6}); S(t+1.5,'viento',{dur:.9,g:.35}) }

  // ── p3 · como las filas de un avión
  { const t=ini(3,-.05); P(t,()=>cuartoG({cam:'fila',hora:'tarde',silla:null,camas:VAC,gente:D=>c06_arrastra(D,t)}),[330,60,1560],[200,90,1500]); S(t+.1,'pasos',{dur:2.3,g:.7}) }
  { const t=en(3,'como las filas',-.05); P(t,hoja(D=>c06_avion(D,t)),[60,30,1800],[90,45,1740]); S(t,'papel'); S(t+.35,'lapiz') }
  { const t=en(3,'Los niños están',-.05); P(t,()=>cuartoG({cam:'fila',hora:'tarde',silla:null,camas:VAC,gente:D=>c06_saltan(D,t)}),[60,130,1500],[130,180,1360]); [.1,.75,1.4,2.05,2.7].forEach((x,i)=>S(t+x,i%2?'golpecito':'pop',{g:.55})); S(t+.9,'risa',{g:.5}) }
  { const t=en(3,'Tú te colocas',-.05), z=en(3,'con el perro',-.05); P(t,()=>RAS(D=>c06_sienta(D,t,z),{hora:'vela',silla:'pocero',foco:[980,640,1000,'#ffcf98',1],post:()=>luzC(1120,900)}),[120,130,1600],[210,165,1460]); S(t+.4,'roce',{dur:.4}); S(z+.3,'golpecito',{g:.5}) }
  { const t=en(3,'y desde ahí cuentas',-.05), z=en(3,'antes de que se apague',-.05), p=(z-t-.35)/9; P(t,()=>cuartoG({cam:'cenital',hora:'vela',camas:CASA,ojos:1,hueco:.7,capOjos:1,ropa:'camisa',velaR:1500,post:()=>c06_cuenta(t+.15,p)}),[-70,60,1180],[800,60,1180],{lin:1}); for(let i=0;i<9;i+=2)S(t+.15+i*p,'tic',{g:.8}) }
  { const t=en(3,'antes de que se apague',-.05), z=en(3,'apague la vela',.25); P(t,()=>cuartoG({cam:'cenital',hora:'vela',camas:CASA,ojos:1,hueco:.7,capOjos:1,ropa:'camisa',velaR:1300,vela:.8,llama:1-sv(z,z+.16),gente:D=>c06_humo(D,1500,890,tt-z-.15)}),[960,500,1040],[1070,570,900]); S(z,'respira',{dur:.5}); }
  // tres boca arriba: el mismo cuadro, tres veces
  { const t=en(3,'A tu derecha',-.05); P(t,()=>RAS(D=>c06_colchon(D,'fermin')),[200,360,1240],[250,400,1140]); S(t+.1,'boom',{g:.35}) }
  { const t=en(3,'A la izquierda',-.05); P(t,()=>RAS(D=>c06_colchon(D,'cartero')),[200,360,1240],[250,400,1140]); }
  { const t=en(3,'Al fondo, la señora',-.05), z=en(3,'con los brazos',-.05); P(t,()=>RAS(D=>c06_colchon(D,'dama')),[200,360,1240],[250,400,1140]); S(t+1.2,'viento',{dur:1.2,g:.4});
    P(z,()=>RAS(D=>c06_colchon(D,'dama')),[390,520,840],[430,540,760]); S(z+.4,'latido',{n:2}) }

  // ── p4 · los ronquidos
  { const t=ini(4,-.05); P(t,()=>RAS(D=>c06_tumbado(D,{ojos:.75})),[100,330,1500],[170,400,1300]); S(t+.4,'respira',{dur:1.8}) }
  { const t=en(4,'que lo tienes controlado',-.05); P(t,hoja(D=>c06_control(D,t)),[60,30,1800],[140,70,1640]); S(t,'papel',{g:.7}); [.35,.75,1.15].forEach(x=>S(t+x,'raya',{dur:.2})) }
  { const t=en(4,'Están todos en',-.05); P(t,()=>corte({...E.mundo,cielo:'luna',luz:'nada',hondo:0,cuarto:['nina','nino','madre',{q:'padre'},{q:'fermin',falso:1},'capitan',{q:'cartero',falso:1},null,{q:'dama',falso:1}],guardia:D=>fig(D,'pocero',7470,B2.FS+44,2.33,{...POSE.sentado(78),mira:1,tor:10,cab:24,lid:1}),veladas:{entrada:.3,cuarto:.16}}),[5300,-4100,6200],[6500,-3450,4300]); S(t+.3,'viento',{dur:1.3,g:.4}) }
  { const t=en(4,'nadie duerme solo',-.05); P(t,()=>cuartoG({cam:'cenital',hora:'noche',camas:CASA,ojos:0,hueco:.8,capOjos:.5,ropa:'camisa'}),[300,240,1240],[430,250,1240]); S(t+.3,'respira',{dur:1.2,g:.7}) }
  const RO=en(4,'y desde la entrada',.25);
  { const t=RO-.3; P(t,()=>cuartoG({cam:'fila',hora:'noche',silla:'pocero',camas:CASA,hueco:.8,capOjos:.3,ropa:'camisa',post:D=>ondas(D,1310,300,[RO,RO+1.25,RO+2.5],-1)}),[600,20,1320],[930,70,800]); RON(RO,3,.5,{lejos:1}) }
  { const t=en(4,'que a la media hora',-.05); P(t,()=>ENT({despertador:[2,30]}),[60,40,1700],[230,130,1300]); RON(t+.45,2,.8) }
  { const t=en(4,'y que suenan como',-.05); P(t,hoja(D=>c06_mueble(D,t)),[60,30,1800],[120,60,1690]); S(t,'papel',{g:.6}); [.5,1.3,2.1,2.9].forEach(x=>{ S(t+x,'roce',{dur:.5,g:1}); S(t+x+.42,'crujido',{dur:.25,g:.8}) }) }
  const DO=en(4,'Te vas quedando',-.05);
  { const t=DO; P(t,()=>RAS(D=>c06_tumbado(D,{ojos:.75*(1-sv(t+.3,t+2))*(1+.25*Math.max(0,Math.sin((tt-t)*5)))})),[180,500,880],[210,530,790]); RON(t+.2,2,.45,{lejos:1}) }
  { const t=en(4,'Es feísimo',-.05); P(t,()=>ENT({},{fuerte:1}),[400,220,740],[430,240,660]); RON(t+.1,1,1) }
  { const t=en(4,'y te tranquiliza',.12); P(t,()=>RAS(D=>c06_tumbado(D,{ojos:0,z:1})),[160,370,1500],[110,330,1620]); RON(t+.25,1,.4,{lejos:1}); S(t+1,'respira',{dur:1}) }
  // el silencio
  { const t=en(4,'Lo que te despierta',-.25); P(t,()=>RAS(D=>c06_tumbado(D,{ojos:tt>t+.85?1:0,susto:tt>t+.85?1:0,quieto:1})),[200,520,820],[230,545,720]) }
  { const t=en(4,'a las tres y cuarto',-.05); P(t,()=>c06_reloj({hora:[3,15],luz:'noche',foco:[960,540,900]}),[160,60,1600],[380,170,1160]); S(t+.12,'tic'); S(t+.62,'tic') }
  { const t=en(4,'es que ha parado',-.05); P(t,()=>c06_silencio(t),[60,20,1840],[200,20,1620]); S(t+1.3,'latido',{n:2,g:.7}) }
});

// ── lo propio del capítulo ──
// el despertador en su lata, pero en casa de la familia: papel de flores en vez de la pared del búnker
const c06_papel=(D,y)=>{ D.f(`M-200 -200H2120V${y+4}H-200z`,'#bfa884'); for(let i=-2;i<13;i++){ const X=i*168; if(i&1)D.brillo(`M${X} -200H${X+168}V${y}H${X}z`,'#a8906c',.5); D.l(`M${X} -200V${y}`,4,'#a08763'); for(let j=-1;j<5;j++)D.g(`translate(${X+84} ${j*200+(i&1)*100+40}) scale(1.5)`,()=>{ D.l('M0 14Q2 34 -4 50',2.4,'#7e8a66'); D.f('M-2 34Q-18 34 -22 22Q-8 20 -2 34zM0 42Q16 40 20 28Q6 28 0 42z','#7e8a66'); D.p('M0 -26a11 11 0 0 1 14 14a11 11 0 0 1 -4 20a11 11 0 0 1 -20 0a11 11 0 0 1 -4 -20a11 11 0 0 1 14 -14z','#8a6a4a',2.6); D.f(el(0,-6,5,5),'#d8b48c') }) } };
const c06_reloj=o=>{ const p=window.insPared, q=window.insMesa; window.insPared=()=>{}; window.insMesa=(D,y,...r)=>{ c06_papel(D,y); q(D,y,...r) }; try{ relojLata(o) }finally{ window.insPared=p; window.insMesa=q } };
const c06_som=(D,x,y,a,b=a*.2,k=.42)=>{ for(const q of[1,.72])D.brillo(el(x,y,a*q,b*q),'#170b2b',k*.6) };
const c06_gen=(D,q,x,y,s,o={})=>{ c06_som(D,x+10*s,y+2,62*s,10*s,.36); vecF(D,x,y,s,q,{sucio:.6,lid:.24+.08*Math.max(0,sn(1.2)),...o}) };
const luzC=(x,y)=>{ C.save(); C.globalCompositeOperation='screen'; const g=C.createRadialGradient(x,y,0,x,y,700); g.addColorStop(0,'rgba(255,176,90,.34)'); g.addColorStop(1,'rgba(255,176,90,0)'); C.fillStyle=g; C.fillRect(-200,-200,2320,1500); C.restore() };
// una silla de cocina de frente (asiento a 78 unidades)
function c06_silla(D,x,y,s){ const e=D.esc; D.esc=e*Math.pow(s,-.5); D.g(`translate(${x} ${y}) scale(${s})`,()=>{ for(const k of[-1,1])D.v(`M${k*34-5} -78V0h10V-78zM${k*34-5} -180V-78h10V-180z`,'#8f6843',4.5,3,2); for(const q of[-172,-140,-108])D.v(`M-36 ${q}H36v14H-36z`,'#a67c50',4,3,3); D.v('M-46 -86H46V-72H-46z','#a67c50',5,4,3); D.l('M-32 -34H32',4) }); D.esc=e }
// un colchón de rayas visto de lado, con su almohada; y = donde se apoya el cuerpo
function c06_col(D,x0,x1,y,c,z=1,alm=1){ D.brillo(rr(x0+20,y+6,x1-x0,100*z,30),'#170b2b',.42); D.v(rr(x0,y-6,x1-x0,92*z,28),c,7*Math.sqrt(z),12,12); let d=''; for(let x=x0+46;x<x1-20;x+=92*z)d+=`M${x} ${y+6}v${68*z}`; D.l(d,6*z,'#8f6f8c'); if(alm)D.v(`M${x0+36} ${y}Q${x0+16} ${y-80*z} ${x0+96*z} ${y-88*z}H${x0+330*z}Q${x0+410*z} ${y-78*z} ${x0+396*z} ${y}z`,'#ece2c8',7*Math.sqrt(z),12,10) }
function c06_portada(D){ // un avión de colchones: el fuselaje por arriba y diez camas dentro
  D.v('M330 620Q360 520 560 512H1460Q1660 520 1760 440L1800 460L1752 620L1800 780L1760 800Q1660 720 1460 728H560Q360 720 330 620z','#e6dcc0',8,10,10); D.v('M860 512L1040 330H1130L1090 512zM860 728L1040 910H1130L1090 728z','#c9b48c',7,8,8); D.l('M392 560Q372 620 392 680M440 548V692',5); for(let i=0;i<10;i++){ const x=520+i*96; D.v(rr(x,548,74,144,10),['#8c4438','#4f6d8a','#3c7a6a'][i%3],4.5,5,5); D.v(rr(x+10,556,54,34,8),'#f4eedf',3,3,3); D.k(x+37,574,11,12,D.T) } }
// el que duerme solo, y los demás en fila
const c06_catre=(D,x,y,w,c)=>{ D.v(rr(x-w/2,y,w,46,12),c,6,7,7); D.l(`M${x-w/2+24} ${y+46}v40M${x+w/2-24} ${y+46}v40`,7) };
function c06_solo(D,t,z){ dibuja(D,t-.2,1,30,()=>{ c06_catre(D,560,440,460,'#d8c49a'); tumba(D,'cartero',560,440,1.28,{pose:'lado',manta:'#b9c6d2'}) }); escribe(D,860,420,104,'el que duerme solo',D.T,-3,t+.35,.6);
  trazo(D,'M330 270L800 560',14,R_,z+.05,.16); trazo(D,'M800 270L330 560',14,R_,z+.2,.16);
  dibuja(D,z-.2,.3,3,()=>c06_catre(D,960,850,1560,'#d8c49a')); [['madre',380],['nino',710],['capitan',1060],['pocero',1450]].forEach(([q,x],i)=>dibuja(D,z-.3+i*.1,.55,60,()=>tumba(D,q,x,850,1.3,{pose:'lado',ropa:'camisa',manta:['#a9c4b8','#b9c6d2','#d9b0a4','#c9c4cc'][i]}))); }
// los que faltan por llegar
function c06_llegan(D,t){ const u=tt-t, k=Math.min(1,u/1.5); [['falFermin',1500,900,985],['falCartero',1880,1260,985],['falDama',2180,1600,985]].forEach(([q,a,b,y],i)=>{ const x=li(a,b,k), f=u*7.5+i; c06_som(D,x+10,y+3,120,18,.4); fig(D,q,x,y,2.0,{...(k<1?POSE.andar(f,.8):{cad:[0,-98]}),mira:-1,hueco:.6,lid:.1}) }) }
// subirse: un pie en el asiento y el otro que llega después. k 0 suelo … 1 de pie arriba
function c06_sube(D,k){ const y=li(975,803,sv2(k)), x=li(236,330,sv2(k)), k2=sv2(c01((k-.45)/.55)), s=2.05, W=(X,Y,r=0)=>[(X-x)/s,(Y-y)/s,r]; fig(D,'capitan',x,y,s,{cad:[li(-6,0,k),-97+10*Math.sin(k*Math.PI)],tor:li(22,-2,k),cab:li(10,0,k),p1:W(344,803),p2:W(li(214,296,k2),li(975,803,k2)-60*Math.sin(k2*Math.PI),0),rod2:-1,m1:[li(78,60,k),li(-120,-176,k)],m2:[li(-40,70,k),li(-150,-150,k)],ropa:'camisa',sucio:.4,lid:.3,mx:.6,my:li(.7,.2,k)}) }
// bajarse: un pie se queda en el aire
function c06_baja(D,k){ const s=2.05,x=330,y=803, p=k*.62; c06_som(D,430,978,70,12,.4); fig(D,'capitan',x,y,s,{cad:[-4-8*p,-98+16*p],tor:-6*p,cab:10*p+sn(1.1)*1.5,p1:[li(20,64,p),li(0,62,p)+(k>.98?sn(7)*1.6:0),li(0,14,p)],p2:[-18,0,0],rod2:-1,m1:[li(50,-54,p),li(-120,-150,p)],m2:[li(56,70,p),-150-20*p],codo:-1,ropa:'camisa',sucio:.4,lid:.24,mx:.9,my:li(.9,.1,sv2(c01((k-.85)/.15)))}) }
// el capitán en alto, de cerca, y el puño de micrófono
const c06_cerca=(D,o={})=>cap(D,960,1190,3.3,{ropa:'camisa',sucio:.4,lid:.25,gira:sn(1.1)*1.6,br:[[104,28],[76,28]],...o});
const c06_mic=()=>hasta('capitan',960,1190,3.3,1,1062,1190-204*3.3+sn(3)*5);
function c06_globo(D,x,y,u,m,s=1){ const k=sv2(c01(u/.25)); if(k<=0)return; D.g(`translate(${x} ${y}) scale(${k*s})`,()=>{ D.v('M-250 -58Q-256 -104 -150 -106H150Q256 -104 250 -40Q248 14 140 16H40L0 70L-34 16H-150Q-254 12 -250 -58z','#efe6d0',6,6,6); D.t(0,-24,62,m,'#1f1b1d',0,'anchor="middle"') }) }
// las tres caras, muy atentas, sin pestañear
function c06_tres(D){ [['fermin',530],['cartero',960],['dama',1390]].forEach(([q,x])=>fal(D,q,x,1160,2.9,{hueco:.6,sonrie:.25,mx:0,my:-.45,gira:-4})) }
// desde detrás de tus piernas
function c06_piernas(D){ c06_gen(D,'pocero',1210,820,1.55,{mx:-.7,lid:.55}); c06_gen(D,'madre',1500,820,1.55,{bebe:1,cuna:1,mx:-.2,my:.6}); c06_gen(D,'nino',1700,846,1.7,{mx:.8,gira:8+sn(1.3)*5}); [['fermin',960],['cartero',1290],['dama',1610]].forEach(([q,x])=>fal(D,q,x,1010,2.1,{hueco:.6,sonrie:.4,mx:-1,my:-.6,gira:-6}));
  c06_silla(D,430,1500,4.2); esp(D,430,1172,4.2,{ropa:'camisa',sucio:.4,gira:sn(1.1)*2,br:[[116+sn(2)*3,40],[83,30]]}) }
// lo que falta: ventanas y leña
function c06_frio(D,t,z){ dibuja(D,t-.2,1,34,()=>{ D.v('M270 330H760V840H270z','#e6dcc0',9,10,10); D.p('M306 366H498V566H306zM532 366H724V566H532zM306 602H498V804H306zM532 602H724V804H532z','#5b6f86',5); D.p('M306 366H420L372 440L430 476L306 566zM724 366L640 420L690 500L724 520zM498 804H400L452 730L498 700z','#d9e4e2',4); D.l('M236 858H794',10) });
  for(let i=0;i<4;i++){ const u=((tt-t)*.7+i*.25)%1; trazo(D,`M${790+u*70} ${400+i*110}q70 -34 130 0t130 0`,5,'#7f93a6',t+.7,.4) } escribe(D,300,250,96,'faltan ventanas',D.T,-3,t+.4,.55);
  dibuja(D,z,.7,30,()=>{ D.l('M1100 840H1760',7); D.v('M1180 840V640M1680 840V640','#000',0,0,0); D.l('M1180 840V600M1680 840V600',12); D.v('M1330 818L1560 786L1566 822L1336 852z','#a67c50',6,5,6); D.v(el(1332,835,14,18),'#d9b98a',4,2,2); D.l('M1400 822L1500 808',3) }); escribe(D,1210,540,96,'falta leña',D.T,-3,z+.2,.4) }
// el público de espaldas, y tú enfrente subido a la silla
function c06_publico(D,t){ c06_som(D,960,872,110,16,.45); c06_silla(D,960,868,1.62); const b=sn(2.4), y=868-126; cap(D,960,y,1.62,{ropa:'camisa',sucio:.4,lid:.35,mx:sn(.6)*.8,my:.3,gira:sn(1.3)*3,br:[[128+b*16,52],[52-b*16,52]]});
  const L=[['nino',250,1190,2.9,0],['padre',470,1290,3.1,0],['fermin',760,1300,3.2,1],['cartero',1110,1320,3.1,1],['madre',1400,1290,3.1,0],['dama',1660,1310,3.2,1]]; L.forEach(([q,x,Y,s,f],i)=>f?falE(D,q,x,Y,s,{}):verE(D,q,x,Y,s,{sucio:.6,gira:sn(.9,i)*6})) }
// el del pozo explica, y los demás se van apagando; uno de ellos, no
function c06_pared(D,t){ const u=tt-t, a=Math.floor(u/.7), w=c01((u%.7)/.18), h=i=>[-34,-8,18,40][i%4], A=li(h(a+3),h(a),w); c06_gen(D,'padre',520,1010,2.25,{lid:li(.4,1,sv(t+.8,t+2)),my:.4,gira:li(0,15,sv(t+1,t+2.4))+sn(1.2)*2}); fal(D,'cartero',1400,985,2.2,{hueco:.7,sonrie:0,mx:-1,my:0});
  c06_gen(D,'pocero',950,1020,2.35,{lid:.03,sonrie:.4,habla:.3+.5*Math.abs(Math.sin(u*10)),mx:-.5,gira:sn(2.3)*5,br:[[180-A,54],[A,54]]}); c06_gen(D,'nina',1180,1060,2.3,{lid:.5,mx:.9,my:-.7,gira:9+sn(1.5)*5}) }
// Fermín se quita el sombrero: q 0 puesto … 1 contra el pecho (a saltos, para que no se note vivo)
function c06_fermin(D,x,y,s,o={}){ const {q=0,...r}=o, k=sv2(q), hx=li(0,30,k), hy=li(-262,-112,k)-46*Math.sin(k*Math.PI)*(k<1?1:0), z=.86, X=x+hx*s, Y=y+hy*s, ag=hasta('fermin',x,y,s,1,X+li(52,40,k)*s,Y+4*s); c06_som(D,x+10*s,y+2,62*s,10*s,.36);
  fal(D,'fermin',x,y,s,{hueco:.7,sonrie:0,sombrero:0,mx:0,my:0,br:[[103,28],ag],...r,obj2:undefined}); D.g(`translate(${X} ${Y}) rotate(${li(0,-10,k)})`,()=>{ const e=D.esc; D.esc=e*.8; sombrero(D,0,0,z*s*.72,{}); D.esc=e }); const e=D.esc; D.esc=e*.72; D.g(`translate(${X+li(52,40,k)*s} ${Y+4*s}) scale(${s}) rotate(${li(-30,-70,k)})`,()=>{ D.v(rr(-13,-12,26,22,8),'#9a7a66',4.5,3,3); D.l('M-6 -11v11M1 -11v11M8 -10v10',2.4) }); D.esc=e }
// tú, a medio bajar; en primer término, él de espaldas con el sombrero en la mano
function c06_media(D,t){ const k=sv(t+.9,t+1.3); c06_gen(D,'madre',1190,850,1.68,{bebe:1,cuna:1,mx:-.4}); c06_gen(D,'padre',1400,850,1.7,{mx:-.8,sonrie:.2}); c06_som(D,860,952,150,22,.45); c06_silla(D,860,950,1.98); cap(D,860,950-154,1.98,{ropa:'camisa',sucio:.4,lid:li(.35,.05,k),mx:li(-.2,.75,k),my:.35,gira:li(-3,5,k)+sn(.9),br:[[128,40],[52,40]],susto:0,sudor:k>.5?1:0});
  falE(D,'fermin',1500,1330,3.4,{sombrero:0,br:[[104,28],[78,30]]}) }
// la frase que da vueltas
function c06_vueltas(D,t){ const u=tt-t, W=['alguien','despierto','en la','entrada']; escribe(D,770,570,120,'¿qué?',R_,-3,t+.5,.3); let d=''; for(let i=0;i<=90;i++){ const a=-2.2+i*.14, r=330+i*2.4; d+=(i?'L':'M')+(960+Math.cos(a)*r*1.25).toFixed(1)+' '+(540+Math.sin(a)*r*.72).toFixed(1) } trazo(D,d,6,D.T,t+.05,1.5);
  W.forEach((w,i)=>{ const a=-2.5+i*1.57+u*.85, x=960+Math.cos(a)*520, y=540+Math.sin(a)*330; if(u>i*.1)D.g(`translate(${x} ${y}) rotate(${Math.sin(a*2)*7})`,()=>{ D.f(rr(-190,-66,380,112,40),D.papel); D.t(0,20,92,w,D.T,0,'anchor="middle"') }) }) }
// tú, pensando en primer término; detrás, ya lo están repartiendo
function c06_reparto(D,t){ const u=tt-t, k=sv(t+1.6,t+2); 
  [['padre',1010,850,1.66,{mx:.9}],['madre',1560,850,1.66,{bebe:1,cuna:1,mx:-.8}],['pocero',1180,846,1.68,{mx:.6,sonrie:.4}]].forEach(([q,x,y,s,o],i)=>c06_gen(D,q,x,y,s,{gira:sn(1.4,i)*4+Math.max(0,Math.sin(u*4+i))*4,my:.4,...o})); fal(D,'dama',1690,900,1.8,{hueco:.7,sonrie:0,mx:-.8,my:.2}); fal(D,'cartero',1090,930,1.86,{hueco:.7,sonrie:0,mx:.8,my:.2});
  { const s=1.95,x=1400,y=960; c06_som(D,x+14,y+2,120,18,.36); fal(D,'fermin',x,y,s,{hueco:.7,sonrie:0,mx:0,my:.6,br:[hasta('fermin',x,y,s,-1,x-66,y-122*s),hasta('fermin',x,y,s,1,x+44,y-126*s+Math.round(Math.sin(u*9))*3)]}); D.g(`translate(${x-10} ${y-122*s}) rotate(-5)`,()=>{ D.v('M-74 -54H74V56H-74z','#f4eedf',5,6,6); D.l('M-54 -28H40M-54 -4H50M-54 20H20',4,'#6a6258') }) }
  c06_gen(D,'nino',1250,1000,1.9,{mx:.6,my:-.5,gira:sn(1.2)*4}); c06_silla(D,250,960,1.98);
  cap(D,560,1230,2.9,{ropa:'camisa',sucio:.4,lid:li(.45,.1,k),mx:li(-.5,.95,k),my:li(-.6,0,k),gira:li(-5,8,k)+sn(.9),br:[[104,28],[li(-120,76,k),li(56,28,k)]]}) }
// la lista, y quien la escribe
function c06_lista(t,z){ const D=Pintor('color'), k=c01((tt-z+.1)/.95); D.gros=.6; C.save(); C.fillStyle='#8a5a44'; C.fillRect(-200,-200,2320,1500); D.l('M-200 180H2120M-200 520H2120M-200 860H2120',6,'#5e3a2c'); D.brillo('M-200 60Q700 90 2120 40M-200 380Q900 340 2120 400M-200 700Q700 730 2120 690M-200 1000Q800 960 2120 1010','#5e3a2c',.5,5);
  D.brillo('M520 170H1440V1200H520z','#170b2b',.35); D.g('rotate(-2 960 600)',()=>{ D.v('M500 130H1410V1240H500z','#f4eedf',7,10,10); D.t(960,270,120,'Guardias',D.T??'#1f1b1d',0,'anchor="middle"'); D.l('M740 306H1180',5,'#b3261e'); D.t(590,470,104,'1.','#1f1b1d'); D.t(590,640,104,'2.','#1f1b1d'); D.t(590,810,104,'3.','#1f1b1d'); D.clip(`M680 340H${680+610*k}V520H680z`,()=>D.t(690,470,104,'el del pozo','#1f1b1d')) });
  const x=694+470*k, y=462-14*k+(k>0&&k<1?Math.round(Math.sin(tt*26))*9:0); manoC(D,x+176,y+206,226,1.35,{agarra:'pinza',ropa:'fermin',guante:0,carbon:.9}); D.g(`translate(${x} ${y}) rotate(52)`,()=>{ D.v('M0 -2L34 -15H232V15H34L0 2z','#c9a24a',6,0,5); D.f('M0 -3L16 -8V8L0 3z','#1f1b1d') }); manoC(D,x+176,y+206,226,1.35,{agarra:'pinza',ropa:'fermin',guante:0,carbon:.9,soloDedos:1}); C.restore(); luz([[0,'#fffaf0'],[.55,'#f6e4cc'],[1,'#86749a']],960,460,1350) }
// el padre y tú, con el último colchón en vilo
function c06_arrastra(D,t){ const u=tt-t, p=c01(u/2.6), x=li(1420,1040,p), y=846, f=u*5, b=Math.abs(Math.sin(f))*7*(p<1?1:0), Y=y-250-b; c06_som(D,x,y+8,260,24,.4);
  const lleva=(q,X,s,mira,o)=>fig(D,q,X,y+6,s,{...(p<1?POSE.andar(f*mira,.7):{}),mira,m1:[(x-mira*196-X)/s*mira,(Y+52-y-6)/s],m2:[(x-mira*214-X)/s*mira,(Y+44-y-6)/s],...o});
  D.g(`rotate(${Math.sin(f)*.8*(p<1?1:0)} ${x} ${Y})`,()=>{ D.v(rr(x-230,Y-20,460,64,20),'#c9b48c',6.5,8,10); let d=''; for(let i=-190;i<220;i+=52)d+=`M${x+i} ${Y-12}v48`; D.l(d,5,'#8f6f8c') });
  lleva('padre',x-330,1.9,1,{tor:3,cab:3,lid:.25,mx:.6,my:.3,sucio:.6}); lleva('capitan',x+346,1.86,-1,{tor:6,cab:3,ropa:'camisa',sucio:.4,lid:.35,mx:.6,my:.4}) }
// el cuarto como un avión, visto por arriba
function c06_avion(D,t){ dibuja(D,t-.3,1,60,()=>{ D.v('M300 540Q340 330 620 316H1500Q1700 330 1810 250V830Q1700 750 1500 764H620Q340 750 300 540z','#e6dcc0',9,10,10); D.l('M388 440Q352 540 388 640M470 400V680',6); const L=['nina','nino','madre','padre','fermin','capitan','cartero','pocero','','dama']; L.forEach((q,i)=>{ const x=540+i*112; D.v(rr(x,390,90,300,12),['#d9b0a4','#b9c6d2','#a9c4b8'][i%3],5,6,6); D.v(rr(x+10,402,70,60,10),'#f4eedf',3.6,3,3); if(q)D.v(el(x+45,436,22,24),i===5?'#c08c68':'#cfa07c',4.5,3,3); if(i===5)D.v(`M${x+20} 430Q${x+22} 404 ${x+45} 404T${x+70} 430Q${x+45} 422 ${x+20} 430z`,'#3b4a6b',4,2,2) }) }); escribe(D,640,890,110,'filas 1 a 10',D.T,-2,t+.3,.5); trazo(D,'M640 920H1130',7,R_,t+.8,.25) }
// una excursión
function c06_saltan(D,t){ const u=tt-t, h=(f,H)=>Math.abs(Math.sin(u*4.8+f))*H, a=h(0,150), b=h(1.3,130), c=h(2.2,30), br=k=>[[-140-k*20,46],[-40+k*20,46]]; for(const [x,y,w,k] of[[420,960,150,a],[860,820,120,b]])c06_som(D,x,y,w*(1-k/400),18,.5); 
  vecF(D,860,812-b,2.0,'nina',{sucio:.5,rie:.8,lid:.1,my:-.2,gira:sn(3)*6,br:br(sn(6))}); vecF(D,420,952-a,2.3,'nino',{sucio:.5,rie:.9,lid:.08,my:-.2,gira:-sn(2.7)*6,br:br(-sn(6))}); perro(D,1180,870-c,2.2,{f:u*16,mira:-1}) }
// te sientas en medio, y el perro a los pies
function c06_sienta(D,t,z){ const k=sv(t+.1,t+.6), p=sv(z+.05,z+.4); c06_col(D,250,1560,930,'#c9b48c'); fig(D,'capitan',760,930-60*(1-k),2.75,{cad:[-60,-20],tor:-8,cab:6+sn(.9)*2,p1:[66,-2,-14],p2:[78,0,-10],rod:-1,m1:[-20,-70],m2:[40,-70],ropa:'camisa',sucio:.4,zap:'calcetin',lid:.35,mx:.7,my:li(0,.5,p)}); perro(D,li(1560,1210,p),926-70*Math.sin(p*Math.PI),2.5,{f:0,mira:-1}); D.v('M880 930Q900 850 1000 862T1180 880L1190 934z','#8c4438',7,10,10) }
const c06_humo=(D,x,y,u)=>{ if(u<0)return; for(let i=0;i<3;i++){ const q=c01(u*.8-i*.12); if(q<=0)continue; C.save(); C.globalAlpha=.55*(1-q*.7); D.l(`M${x+Math.sin(tt*2+i)*6} ${y-q*150}q${18*Math.sin(tt*1.5+i)} -30 0 -${50+q*40}`,8+q*10,'#d9d4e6'); C.restore() } };
// uno, dos, tres… nueve
function c06_cuenta(t,p){ const L=[[105,300,1],[295,300,1],[485,292,1.1],[545,432,.62],[675,284,1.15],[865,300,1.1],[1055,278,1.25],[1245,284,1.15],[1815,290,1.1]]; L.forEach(([x,y,s],i)=>{ const a=t+i*p, k=sv(a,a+.07)*(1-sv(a+Math.max(.2,p*.9),a+Math.max(.2,p*.9)+.3)); if(k<=.01)return; C.save(); for(const [op,r,al] of[['overlay',150,1],['screen',200,.3]]){ C.globalCompositeOperation=op; const g=C.createRadialGradient(x,y,0,x,y,r*s); g.addColorStop(0,`rgba(255,214,150,${al*k})`); g.addColorStop(.6,`rgba(255,196,120,${al*.7*k})`); g.addColorStop(1,'rgba(255,170,80,0)'); C.fillStyle=g; C.fillRect(x-r*s,y-r*s,2*r*s,2*r*s) } C.restore() }) }
// un falso boca arriba en su colchón
function c06_colchon(D,q){ const Q={fermin:['#4f6a5e','#c9b48c'],cartero:['#5f6f8c','#b9a6a0'],dama:['#8c5a74','#c9b48c']}[q]; c06_col(D,-120,1500,944,Q[1]); tumba(D,q,870,944,3.4,{falso:1,pose:'arriba',ojos:1,respira:0,hueco:.9,sombrero:0,manta:Q[0],...(q==='dama'?{cuna:1}:{})}); const u=(tt*.05)%1; for(let i=0;i<5;i++)D.k(500+i*210+sn(.5,i)*20,420+((u+i*.21)%1)*380,3.4,3.4,'#c4d0fa') }
// tú, tumbado, con el perro en los pies. ojos 0–1
function c06_tumbado(D,o={}){ const b=o.quieto?0:Math.sin(tt*1.7); c06_col(D,-120,1760,944,'#c9b48c'); tumba(D,'capitan',860,944,3.2,{pose:'arriba',ojos:o.ojos??0,ropa:'camisa',sucio:.4,manta:'#8c4438',susto:o.susto??0,sombrero:1}); perro(D,1530,942+b*1.6,2.4,{f:0,mira:-1}); if(o.z)for(let i=0;i<3;i++){ const u=(tt*.4+i/3)%1; C.save(); C.globalAlpha=Math.sin(u*Math.PI)*.8; D.t(250+u*60,560-u*170,50+u*30,'z','#c4d0fa',-8); C.restore() } }
// lo tienes controlado
function c06_control(D,t){ const F=(y,m,i)=>{ escribe(D,520,y,120,m,D.T,-2,t+.02+i*.36,.3); trazo(D,`M330 ${y-50}l44 46l84 -112`,16,R_,t+.34+i*.4,.16) }; trazo(D,'M250 200H1670V940H250z',7,D.T,t-.2,.4); F(400,'un tejado',0); F(620,'diez cabezas',1); F(840,'uno en la puerta',2) }
// el de la guardia, dormido de verdad: la cabeza se cae y vuelve
const c06_ronca=(p={})=>{ const a=Math.sin(tt*5.03), g=Math.max(0,a); return {lid:1,my:.6,gira:16+a*3,boca:g>.25?'o':undefined,habla:g>.25?0:.15,salta:g*(p.fuerte?5:3),sucio:.6,hueco:0} };
// un mueble por la escalera
function c06_mueble(D,t){ const u=Math.max(0,tt-t-.45), n=Math.min(4,Math.floor(u/.8)), w=sv2(c01((u%.8)/.5)), i=n+(n<4?w:0), st=(j)=>[420+j*250,400+j*130], [x0,y0]=st(Math.floor(i)), f=i%1, x=x0+250*c01(f*1.6), y=y0+130*c01((f-.55)/.45), a=f>.55?9*(1-c01((f-.55)/.45)):7*f; let d='M170 400'; for(let j=0;j<6;j++){ const [X,Y]=st(j); d+=`H${X+125}V${Y+130}` } D.l(d+'H1900',9);
  D.g(`translate(${x-30} ${y}) rotate(${a})`,()=>{ D.v('M-110 -290H110V-14H-110z','#a67c50',8,12,8); D.v('M-126 -314H126V-286H-126z','#8f6843',7,6,6); D.l('M0 -280V-20M-90 -262H-18V-44H-90zM18 -262H90V-44H18z',5); D.k(-12,-150,7,7); D.k(12,-150,7,7); D.l('M-92 -14V0M92 -14V0',12) }); for(let j=0;j<3;j++)D.l(`M${x-190-j*26} ${y-230+j*70}q-26 14 -14 42`,5);
  dibuja(D,t-.2,.6,30,()=>vecF(D,310,880,1.5,'pocero',{busto:1,br:[null,null],lid:1,boca:'o',gira:-12+sn(5)*3})); escribe(D,470,900,96,'rrrrrrr',R_,-4,t+.4,.5); escribe(D,1130,300,100,'(así suena)',D.T,-3,t+1.5,.5) }
// ha parado: tú, incorporado, y la puerta a oscuras
function c06_silencio(t){ cuartoG({cam:'mio',hora:'noche',ropa:'camisa',silla:0,detras:0,fermin:0,foco:[430,600,560,'#c4d0fa',.9],post:()=>{ C.save(); C.fillStyle=grad(0,86,0,704,[[0,'#05040c'],[1,'#0b0918']]); C.fillRect(1072,88,440,614); C.restore() },gente:D=>{ c06_col(D,-120,1160,980,'#c9b48c',1,0); const k=sv(t+.1,t+.6); fig(D,'capitan',470,980,3.1,{cad:[-40,-20],tor:li(-46,4,k),cab:li(-30,-4,k),p1:[86,-2,-14],p2:[98,0,-10],rod:-1,m1:[-40,li(-10,-26,k)],m2:[60,-30],ropa:'camisa',sucio:.4,zap:'calcetin',lid:.02,susto:1,mx:.9,my:-.1}); D.v('M560 980Q560 880 700 892T1000 930L1010 986z','#8c4438',7,10,10); perro(D,930,930,2.2,{f:0,mira:1}) }}) }
