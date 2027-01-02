// 20 · Día 51: Medianoche. El final. Azul de tele y nada más: la tele desenchufada, la nuca, la ciudad entera viendo lo mismo y la mano. La tele no suena.
capitulo(20, m=>{ const {P,E,en,tras,ini,fin,S,R,FIN}=m;
  const CA={hora:'farola',on:0};
  const nuca=(o={},mas=0)=>peli(()=>{ C.save(); C.translate(0,mas*Math.sin(tt*Math.PI/2)); try{piso5({cam:'nuca',...o})}finally{C.restore()} },{sube:.34}); // mas: cuánto más sube y baja la imagen
  // lo que vale la k de la película en cada momento: siempre se acerca, nunca salta entre planos
  const tA=en(3,'La imagen se va',-.05), tM=en(3,'aparece una mano',-.05), tQ=en(3,'Se queda un',-.05), tH=en(3,'se posa en el',-.05), tN=en(3,'Todavía no',-.05);
  const K=()=>.62*sv(tA,tH+1.5), MA=()=>tt<tQ?.5*sv2(c01((tt-tM-.15)/1.5)):tt<tH?li(.5,.66,c01((tt-tQ)/(tH-tQ))):li(.66,1,sv2(c01((tt-tH)/1.3)));
  P(0,portadilla('Día 51','Medianoche',0,c20_portada,58),[0,0,1920],[60,34,1800]); S(.15,'lapiz'); S(.6,'lapiz');

  // ── p0 · tres semanas
  { const t=ini(0,-.05); P(t,()=>acera5({cam:'fuera',hora:'farola',gente:c20_flores}),[60,34,1800],[330,400,1200]); S(t+.4,'viento',{dur:1.4,g:.3}) }
  { const t=en(0,'Bruno le llevó',-.05); P(t,()=>reparto5({cam:'pizzas',da:c01((tt-t-.35)/1.4)}),[130,130,1640],[330,160,1420]); S(t+.05,'toc',{g:.6}); S(t+1.3,'papel',{g:.6}) }
  { const t=en(0,'y ella le dijo',-.05), z=en(0,'frías',-.1); P(t,()=>reparto5({cam:'pizzas',da:1,senora:{habla:tt<z+.5?1:0,ceja:10,lid:.35},bruno:{lid:.1,mx:.6,animo:tt>z?'pena':'ternura',cab:tt>z?10:0}}),[620,330,1000],[760,370,880]); S(z+.15,'pop',{g:.5}) }
  { const t=en(0,'Noa ha vuelto a',-.05); P(t,()=>reparto5({cam:'clase',mira:sv(t+.7,t+1.2)}),[330,220,1360],[470,300,1140]); S(t+.15,'campana',{lejos:1,g:.35}); S(t+.6,'lapiz',{g:.6}) }
  { const t=en(0,'Tú tienes un',-.05); P(t,()=>piso5({cam:'frente',gente:c20_taza,...CA}),[60,34,1800],[260,160,1500]); R(t+.3,en(0,'Lo primero que hiciste',-.2),'TU CASA',1); S(t+.5,'crujido',{dur:.4,g:.4}) }
  { const t=en(0,'y el cuaderno de Teo',-.05); P(t,()=>piso5({cam:'frente',gente:c20_taza,...CA}),[60,640,760],[30,700,600]); S(t+.4,'tic'); S(t+1.4,'tic') }
  { const t=en(0,'abierto por la',-.05); P(t,()=>cuadernoC5({que:'abuela',mano:0,k:1,hora:'farola'}),[60,50,1780],[170,110,1560]); S(t+.05,'papel') }
  { const t=en(0,'y duermes con la',-.05); P(t,()=>c20_cama(en(0,'apagada',-.05)),[330,250,1260],[420,310,1080]); S(en(0,'apagada',-.05),'interruptor',{g:.7}); S(en(0,'apagada',.2),'respira',{dur:.9,g:.6}) }
  { const t=en(0,'que a la gente le',-.05); P(t,()=>c20_vecino(t),[150,60,1600],[280,130,1360]); S(t+.4,'cristal',{g:.12}) }
  { const t=en(0,'Lo primero que hiciste',-.05); P(t,()=>c20_llega(tt-t),[200,110,1600],[480,250,1300]); [.2,.6,1].forEach(x=>S(t+x,'golpecito',{g:.45})) }
  { const t=en(0,'desenchufar la',-.05); P(t,()=>c20_tira(sv2((tt-t-.25)/.35)),[260,150,1400],[380,210,1180]); S(t+.3,'pop'); S(t+.36,'interruptor',{g:.7}) }
  { const t=en(0,'Lo llamas una manía',-.05); P(t,()=>c20_mania(t),[400,90,1240],[460,120,1120]); S(t+.7,'golpecito',{g:.4}) }
  { const t=en(0,'El cable está ahí',-.05); P(t,()=>piso5({cam:'tele',...CA}),[860,420,1060],[960,700,640]); S(t+.3,'roce',{dur:.6,g:.4}); S(t+1.5,'tic'); S(t+2.5,'tic') }
  { const t=en(0,'cuando dan las doce',-.05); P(t,()=>c20_reloj(tt>t+.4),[330,200,1260],[430,250,1060]); S(t+.4,'tic') }
  { const t=en(0,'la televisión se',-.05), z=en(0,'se enciende',-.05); P(t,()=>piso5({cam:'tele',hora:tt<z?'farola':'tele',on:tt<z?0:1,k:0}),[170,86,1760],[210,98,1720]); S(z,'interruptor'); S(z+.3,'latido',{n:2}) }

  // ── p1 · es la tuya
  { const t=ini(1,-.05); P(t,()=>c20_cara(t,{boca:'o',lid:0}),[340,60,1240],[400,90,1120]); S(t+.5,'respira',{dur:1,g:.5}) }
  { const t=en(1,'Se ve una habitación',-.05); P(t,()=>nuca(),[0,0,1920],[60,34,1800]); S(t+.4,'respira',{dur:1.6,g:.3}) }
  { const t=en(1,'con una mesa',-.05); P(t,()=>nuca(),[40,520,1000],[60,610,760]) }
  { const t=en(1,'encima de la',-.1); P(t,()=>c20_cara(t,{lid:0,mx:.95*sv(t+.25,t+.6),my:li(.1,.5,sv(t+.25,t+.6))}),[560,170,860],[590,190,800]); S(t+.4,'latido',{n:1,g:.6}) }
  { const t=en(1,'Se ve el respaldo',-.05); P(t,()=>nuca(),[380,770,680],[620,740,700]); S(t+.4,'respira',{dur:1.4,g:.35}) }
  { const t=en(1,'asoma una cabeza',-.05); P(t,()=>c20_sube(t,()=>nuca()),[0,0,1920],[0,0,1920]); S(t+.7,'latido',{n:1}) }
  { const t=en(1,'con el pelo',-.05); P(t,()=>c20_cara(t,{pelo:sv2((tt-t-.1)/.5),lid:0,my:.05}),[340,20,1300],[390,40,1200]); S(t+.5,'roce',{dur:.4,g:.4}) }
  { const t=en(1,'Es la tuya',-.05); P(t,()=>piso5({cam:'frente',gente:c20_taza}),[430,60,1000],[60,34,1800]); S(t+.1,'boom',{g:.45}) }
  { const t=en(1,'y baja un poco',-.05); P(t,()=>nuca({},26),[60,34,1800],[60,34,1800]); S(t+.2,'respira',{dur:2.6,g:.8}) }
  { const t=en(1,'Suena el teléfono',-.05); P(t,()=>piso5({cam:'frente',tel:0,gente:D=>{c20_taza(D);c20_movil(D)}}),[120,680,740],[180,720,600]); S(t+.05,'ring',{g:.8}); S(t+.95,'ring',{g:.8}) }
  { const t=en(1,'lo descuelgas',.05); P(t,()=>c20_cara(t,{tel:sv2((tt-t-.1)/.45),lid:.02}),[340,80,1240],[400,110,1120]); S(t+.4,'pop',{g:.4}) }
  { const t=en(1,'Es Alma',-.05); P(t,()=>c20_alma(t,{lid:.02,boca:'tiembla'}),[340,110,1240],[420,150,1080]); S(t+1.2,'respira',{dur:1.4,g:.7}) }
  { const t=en(1,'porque la oyes',-.05); P(t,()=>c20_alma(t,{lid:.02,boca:'tiembla'}),[560,300,800],[600,345,680]); S(t+.35,'respira',{dur:1.3,g:1}) }
  { const t=en(1,'Dani, te dice',-.05); P(t,()=>c20_cara(t,{tel:1,lid:.02}),[480,150,960],[520,170,880]); S(t+.1,'radio',{dur:.8,g:.25}) }
  { const t=en(1,'¿A ti también',-.05); P(t,()=>c20_casa('alma',0),[420,180,1080],[60,34,1800]); S(t+.7,'latido',{n:2}) }

  // ── p2 · la ciudad entera
  { const t=ini(2,-.05); P(t,()=>piso5({cam:'frente',gente:c20_taza,luces:0}),[420,170,1160],[1120,70,860]); S(t+.4,'viento',{dur:1.4,g:.3}); S(t+1.6,'crujido',{dur:.4,g:.35}) }
  { const t=en(2,'que a estas horas',-.05); P(t,()=>edificio5({luces:0}),[-40,60,1760],[-60,120,1420]); S(t+.5,'viento',{dur:1.6,g:.35}) }
  { const t=en(2,'En el tercero se',-.05), z=en(2,'una luz azul',-.25); P(t,()=>edificio5({luces:.05*c01((tt-z)/.35)}),[-60,430,760],[-20,520,520]); S(z+.2,'interruptor') }
  { const t=en(2,'Se enciende otra',-.05), z=en(2,'en el quinto',-.1); P(t,()=>edificio5({luces:li(.05,.13,c01((tt-z)/.4))}),[140,190,760],[180,200,620]); S(z+.25,'interruptor',{pan:.2}) }
  { const t=en(2,'Se encienden dos',-.05); P(t,()=>edificio5({luces:li(.13,.22,c01((tt-t-.15)/.9))}),[-40,40,1240],[-40,110,1160]); S(t+.5,'interruptor',{pan:-.2}); S(t+.75,'interruptor',{pan:.25}) }
  { const t=en(2,'y luego la planta',-.05); P(t,()=>edificio5({luces:li(.22,.34,c01((tt-t-.05)/1.1))}),[-60,440,860],[-50,470,800]); [.35,.55,.75,.95].forEach((x,i)=>S(t+x,'interruptor',{g:.7,pan:-.3+.2*i})) }
  { const t=en(2,'y luego el edificio',-.05); P(t,()=>edificio5({luces:li(.34,.56,c01((tt-t)/1.2))}),[180,40,1240],[60,34,1560]); S(t+.3,'retumbo',{dur:3.4,g:.5}); S(t+.5,'interruptor',{g:.6}) }
  { const t=en(2,'y la calle, y',-.05), z=en(2,'En cada ventana',-.05); P(t,()=>edificio5({luces:li(.56,1,c01((tt-t)/(z-t-.7)))}),[640,220,1160],[60,34,1800]); [.3,.7,1.1].forEach((x,i)=>S(t+x,'interruptor',{g:.45-.1*i,pan:-.2+.3*i,lejos:1})); S(t+1.6,'latido',{n:2}) }
  { const t=en(2,'En cada ventana',-.05); P(t,()=>edificio5({luces:1}),[-60,180,560],[180,360,560]); S(t+.5,'zumbido',{dur:1.2,g:.25}) }
  { const t=en(2,'Y en cada televisión',-.05); P(t,()=>edificio5({cerca:1,fam:0}),[60,34,1800],[330,110,1260]); S(t+.4,'latido',{n:1,g:.8}) }
  { const t=en(2,'si te fijas bien',-.05); P(t,()=>edificio5({cerca:1,fam:0}),[560,90,800],[700,130,520]); S(t+.2,'whoosh',{g:.25}) }
  { const t=en(2,'esa misma casa',-.05); P(t,()=>edificio5({cerca:1,fam:4}),[300,90,1320],[400,130,1120]); S(t+.3,'latido',{n:1,g:.8}) }
  { const t=en(2,'con la gente de',-.05); P(t,()=>c20_casa('bruno',0),[60,34,1800],[330,120,1260]); S(t+.4,'latido',{n:2}) }

  // ── p3 · la mano
  { const t=ini(3,-.05); P(t,()=>c20_solo(),[60,34,1800],[230,130,1460]); S(t+.4,'crujido',{dur:.4,g:.35}) }
  { const t=en(3,'de todas formas',-.05), z=en(3,'te sale uno',-.1); P(t,()=>c20_cuenta(t,z),[360,80,1240],[430,120,1100]); R(t+.3,tM+.02,'TU CASA',1); S(t+.3,'roce',{dur:.4,g:.4}); S(z+.25,'golpecito',{g:.7}) }
  { const t=en(3,'En la pantalla, la',-.05); P(t,()=>piso5({cam:'tele'}),[300,60,1300],[460,110,1000]); S(t+.6,'respira',{dur:1.6,g:.35}) }
  { const t=en(3,'así que ya sabes',-.05); P(t,()=>c20_cara(t,{lid:0,mx:-.95*sv(t+.5,t+1)}),[560,190,800],[600,215,720]); S(t+.7,'latido',{n:2}) }
  { const t=tA; P(t,()=>nuca({k:K()},14),[60,34,1800],[230,130,1500]); S(t+.3,'respira',{dur:2.4,g:.6}) }
  { const t=en(3,'subiendo y bajando',-.05); P(t,()=>piso5({cam:'frente',gente:c20_taza,k:K()}),[330,60,1300],[460,80,1000]); S(t+.4,'latido',{n:1}) }
  { const t=en(3,'Y entonces, por el',-.05); P(t,()=>nuca({k:K()},14),[330,420,1160],[420,500,1000]); S(t+.4,'respira',{dur:1.8,g:.5}) }
  { const t=tM; P(t,()=>nuca({k:K(),mano:MA()},8),[330,190,1500],[430,260,1320]); R(t+.3,FIN-2.2,'TU CASA',2); S(t+.2,'retumbo',{dur:4,g:.6}); S(t+.9,'latido',{n:2}) }
  { const t=en(3,'Es una mano joven',-.05); P(t,()=>nuca({k:K(),mano:MA()}),[930,420,900],[1000,460,780]); S(t+1,'respira',{dur:1.6,g:.5}); S(t+.3,'brillo',{g:.25}) }
  { const t=tQ; P(t,()=>c20_cara(t,{lid:0,ceja:-9,mx:-1,boca:'o'}),[330,60,1240],[400,100,1100]); S(t+.4,'latido',{n:2}) }
  { const t=en(3,'y después, con',-.05); P(t,()=>nuca({k:K(),mano:MA()}),[620,330,1160],[700,470,1060]); S(tH+1.1,'roce',{dur:.4,g:.5}); S(tH+1.3,'boom',{g:.4}) }
  // EL ÚLTIMO: el cuarto de verdad, visto desde donde mira la película. El hombro está vacío; en la tele, ya no. Y la imagen empieza a subir y a bajar
  { const t=tN; P(t,()=>c20_fin(t,FIN),[0,0,1920],[0,0,1920],{}); S(t+.4,'latido',{n:2}); [2.6,6.6,10.6].forEach((x,i)=>S(t+x,'respira',{dur:3.2,g:.5+.2*i})); S(FIN-6.6,'latido',{n:3}); S(FIN-3.9,'roce',{dur:.8,g:.5}) }
});
// ── lo de este capítulo ──
// los dedos de verdad asoman por el borde de abajo en los últimos segundos. 0 = no asoma nada
const c20_DEDOS=0;
const c20_D=()=>{ const D=Pintor('color'); D.gros=.6; return D };
const c20_tv=()=>1+.05*sn(5.3)+.04*sn(11.7);
const c20_azul=(x,y,r=1200)=>{ const k=c20_tv(); luz([[0,'#dce8ff'],[.32,'#8aa4e0'],[.7,'#3a4a82'],[1,'#161c3c']],x,y,r*k); halo(x,y,r*.6,'120,170,255',.3*k) };
const c20_noche=(x,y,r=1200)=>luz([[0,'#c8bcc8'],[.45,'#7c789c'],[1,'#26284a']],x,y,r);
const c20_portada=D=>{ const T=D.T; D.l('M1120 380H1720V760H1120zM1160 420H1680V720H1160z',6); D.l('M1360 760L1330 830H1510L1480 760M1000 840H1840',5); D.l('M1300 720V640Q1300 600 1420 600T1540 640V720',6,'#3f6fb3'); D.l('M1420 600V588M1372 588a48 52 0 1 1 96 0a48 52 0 1 1 -96 0M1380 548q10 -30 40 -26t42 24',5,'#3f6fb3'); D.l('M1720 700Q1830 720 1810 860T1700 950',6); D.v('M1640 930h58v40h-58z',D.papel??'#f3eee1',5,0,0); D.l('M1640 940h-26M1640 960h-26',5,'#b3261e'); D.t(1130,1010,54,'desenchufada','#b3261e',-3) };
// flores y velas en la acera del Astoria
const c20_flores=D=>{ for(const [x,s,k] of[[760,1.5,.2],[860,1.2,.6],[1010,1.6,.4],[1130,1.3,.1],[1230,1.1,.7]])velaC5(D,x,1000+(x%7)*3,s,{k}); const ramo=(x,y,s,c,g)=>D.g(`translate(${x} ${y}) rotate(${g}) scale(${s})`,()=>{ D.l('M-20 -40L0 0L22 -42M0 -50V0',5,'#4f7a5a'); D.v('M-34 -44L-8 12H10L36 -44Q0 -26 -34 -44z','#efe4c9',4,4,3); for(const [a,b] of[[-26,-54],[0,-66],[26,-54],[-12,-44],[14,-42]])D.v(el(a,b,14,13),c,3.4,3,3) }); ramo(700,1010,1.5,'#d8707a',-62); ramo(940,1022,1.4,'#e8c04a',70); ramo(1320,1008,1.5,'#b07ac0',64); ramo(1060,1030,1.3,'#efe4c9',-70) };
// el sofá por delante, y él: k de teléfono 0–1. La puerta del pasillo, abierta, a su espalda
const c20_movilO=D=>D.g('rotate(62)',()=>{ D.v(rr(-15,-40,30,66,6),'#231e29',4,3,3); D.k(0,-31,2.4,2.4,'#6a6a80') });
const c20_fondo=(D,o={})=>{ C.fillStyle=grad(0,0,0,1080,[[0,'#5a6a8c'],[1,'#6c7a9c']]); C.fillRect(-300,-300,2600,1800); let l=''; for(let x=-280;x<2250;x+=84)l+=`M${x} -300V1200`; D.brillo(l,'#8a98bc',.2,10); const X=330; D.v(`M${X-26} 1200V96H${X+276}V1200z`,'#8a8fa8',6,7,7); D.f(`M${X} 1200V122H${X+250}V1200z`,'#04040a'); D.v(`M${X} 122L${X-78} 60V1300L${X} 1200z`,'#a8b0c8',6,6,0); D.k(X-56,640,9,9,'#d8b45a'); D.l(`M${X} 1200V122H${X+250}V1200`,6);
  D.g('translate(1500 300) rotate(4)',()=>{ D.v('M-120 -66H120V66H-120z','#ecd8a4',4,4,4); D.l('M-88 -22Q-20 -40 84 -26M-88 8Q0 -8 60 4',4,'#4a4458'); D.v('M-26 -80H30V-52H-26z','#e0a83a',3,0,0) }); D.v('M1300 520H1700V538H1300z','#7a5a44',5,0,4); for(const [x,h,c] of[[1330,90,'#a5483c'],[1362,110,'#3f6f8a'],[1398,84,'#d8a24a'],[1430,104,'#5f7a4f'],[1560,70,'#7a5a8a']])D.v(`M${x} ${520-h}h28V520h-28z`,c,3.6,3,3) };
const c20_sofa=(D,y=640)=>{ D.v(`M250 1400V${y+60}Q250 ${y} 320 ${y}H1600Q1670 ${y} 1670 ${y+60}V1400z`,'#4f6f74',8,16,14); D.l(`M700 ${y+4}V1400M1220 ${y+4}V1400`,4,'#33494f'); D.brillo(`M320 ${y+14}H1600`,'#a9c8cc',.6,5) };
const c20_cara=(t,o={})=>{ const D=c20_D(), {tel=0,pelo=0,...q}=o, x=960,y=1620,s=4.5; c20_fondo(D); c20_sofa(D,760); gen(D,'dani',x,y,s,{cicatriz:1,desp:.8,mx:0,my:.1,boca:'seria',...q,...(tel?{mano1:'puno',obj1:c20_movilO,br:[aBr('dani',x,y,s,x-li(300,222,tel),y-li(60,214,tel)*s,0,30),[96,30]]}:pelo?{mano2:'abierta',br:[[96,30],aBr('dani',x,y,s,x+li(320,150,pelo),y-li(60,290,pelo)*s+sn(9)*6,1,40)]}:{br:[[96,30],[96,30]]})}); c20_azul(960,820,1250); halo(960,1240,900,'150,190,255',.3) };
const c20_mania=t=>{ const D=c20_D(), k=.8+.2*sv2((tt-t-.05)/.4), x=960,y=1600,s=4.3; c20_fondo(D); gen(D,'dani',x,y,s,{cicatriz:1,desp:.8,lid:.32,mx:.05,my:0,ceja:3,boca:'seria',gira:sn(.7)*1.2,mano2:'puno',obj2:D=>D.g('translate(24 -4) rotate(-8) scale(.74)',()=>{ D.l('M-34 0Q-90 20 -150 -20T-420 10',8); D.l('M-34 0Q-90 20 -150 -20T-420 10',4.6,'#efe9da'); c20_clavija(D) }),br:[[100,30],aBr('dani',x,y,s,x+li(330,300,k),y-li(60,214,k)*s,1,20)]}); c20_noche(1100,420,1300) };
const c20_clavija=D=>{ D.v('M-34 -18H8Q22 -16 22 0Q22 16 8 18H-34Q-44 0 -34 -18z','#efe9da',5,5,5); D.v('M20 -10h26v6h-26zM20 5h26v6h-26z','#c0c4cc',3,0,2); D.l('M-22 -8v16M-12 -9v18',2.4,'#b9b09c') };
// la mano saca el enchufe de la pared
const c20_tira=k=>{ const D=c20_D(); C.fillStyle='#6c7a9c'; C.fillRect(-300,-300,2600,1800); let l=''; for(let x=-280;x<2250;x+=150)l+=`M${x} -300V900`; D.brillo(l,'#8a98bc',.22,18); D.v('M-300 850H2220V950H-300z','#8a8fa8',7,0,8); D.v('M-300 950H2220V1500H-300z','#7a5a48',7,0,0); D.v(rr(640,360,300,300,34),'#efe9da',8,10,10); D.v(el(790,510,104),'#dcd4c0',6,-6,-6); D.k(790,476,13,13); D.k(790,544,13,13);
  const x=li(890,1130,k), y=510+k*26; D.l(`M${x+130} ${y}Q${x+420} ${y+40} ${x+430} 800T1900 1010`,34); D.l(`M${x+130} ${y}Q${x+420} ${y+40} ${x+430} 800T1900 1010`,23,'#efe9da'); D.g(`translate(${x} ${y}) rotate(${k*7}) scale(-3.4 3.4)`,()=>c20_clavija(D)); if(k>.2&&k<1){ let d=''; for(let i=0;i<7;i++){ const a=-1.2+i*.4; d+=`M${900+Math.cos(a)*40} ${510+Math.sin(a)*60}L${900+Math.cos(a)*90} ${510+Math.sin(a)*120}` } D.brillo(d,'#cfe4ff',.95,6) } manoQ5(D,x+120,y-6,156,1.5,{q:'dani',agarra:'palma',esp:1}); c20_noche(900,460,1250) };
// a oscuras y tan a gusto
const c20_cama=t=>{ const D=c20_D(), re=sn(1.6)*6; C.fillStyle='#4a5478'; C.fillRect(-300,-300,2600,1800); let l=''; for(let x=-280;x<2250;x+=84)l+=`M${x} -300V1200`; D.brillo(l,'#7a88b0',.16,10); D.v('M430 1300V430Q430 350 520 350H1400Q1490 350 1490 430V1300z','#7a5236',8,14,12); D.v('M470 1300V470Q470 396 540 396H1380Q1450 396 1450 470V1300z','#8f6442',5,0,0); D.v('M600 820Q560 560 700 540Q960 500 1220 540Q1360 560 1320 820Q960 900 600 820z','#efe9da',8,16,12); gen(D,'dani',960,1500,4,{cicatriz:1,desp:1,lid:li(.3,.99,sv2((tt-t-.05)/.3)),animo:'ternura',gira:5+sn(.8),br:[[98,30],[98,30]]}); D.v(`M330 1500V${850+re}Q640 ${790+re} 960 ${808+re}T1590 ${850+re}V1400z`,'#4a6a9a',8,18,0); D.v(`M330 ${908+re}V${850+re}Q640 ${790+re} 960 ${808+re}T1590 ${850+re}V${908+re}Q1280 ${850+re} 960 ${868+re}T330 ${908+re}z`,'#efe9da',6,0,6); 
  const on=tt<t; D.v('M1560 860V640M1500 640L1530 520H1640L1670 640z','#d8b48a',7,6,5); if(on){ luz([[0,'#ffe8c0'],[.5,'#b08a7a'],[1,'#3a3050']],1560,600,1250); halo(1585,600,480,'255,206,130',.5) } else luz([[0,'#a8b4dc'],[.5,'#5a6698'],[1,'#1c2144']],900,520,1200) };
// el vecino, en su ventana con luz, mira la de al lado: a oscuras
const c20_vecino=t=>{ const D=c20_D(); C.fillStyle='#6a4e60'; C.fillRect(-300,-300,2600,1800); let l=''; for(let y=-280,j=0;y<1400;y+=52,j++){ l+=`M-300 ${y}H2220`; for(let x=-300+(j%2)*62;x<2220;x+=124)l+=`M${x} ${y}v52` } D.l(l,2.6,'#54394c'); 
  const v=(x,c,fn)=>{ D.v(`M${x-250} 160H${x+250}V900H${x-250}z`,'#d8cfc0',8,9,9); const d=`M${x-215} 196H${x+215}V870H${x-215}z`; D.f(d,c); D.clip(d,fn); D.l(d,6); D.v(`M${x-280} 880H${x+280}V930H${x-280}z`,'#d8cfc0',7,0,9) }; v(560,'#0b0d1c',()=>{ D.brillo('M380 196h110l-150 420h-60z','#8fa4d8',.16) }); v(1330,'#e8b468',()=>{ D.f('M1110 196H1240V870H1110z','#c98a4a'); D.v('M1400 196V300M1340 300H1460L1490 380H1310z','#efe4c9',5,5,4); vecino5(D,3,1350+li(60,-40,sv2((tt-t)/.6)),1270,3.2,{mx:-.95,lid:.1,ceja:9,gira:-9*sv2((tt-t-.2)/.5),boca:'o'}) }); luz([[0,'#e8ccb0'],[.4,'#a08898'],[1,'#2a2a50']],1330,520,1250); halo(1350,480,560,'255,206,120',.34) };
// el despertador: 23:59, 00:00
const c20_reloj=doce=>{ const D=c20_D(); C.fillStyle='#3a4468'; C.fillRect(-300,-300,2600,1800); D.v('M-300 760H2220V1500H-300z','#6b4a38',8,0,0); D.l('M-200 860H1500M300 960H2100',4,'#4a3026'); D.v('M480 780V400Q480 330 550 330H1370Q1440 330 1440 400V780z','#2c2a36',10,16,14); D.v('M560 720V430Q560 404 586 404H1334Q1360 404 1360 430V720z','#10121e',6,0,0); D.v('M600 780h110v30h-110zM1210 780h110v30h-110z','#1c1a24',5,0,0);
  const G=['1110111','0010010','1011101','1011011','0111010','1101011','1101111','1010010','1111111','1111011'], dig=(n,x)=>{ const w=112,h=112,y=452,S=[`M${x+14} ${y}H${x+w-14}`,`M${x} ${y+14}V${y+h-14}`,`M${x+w} ${y+14}V${y+h-14}`,`M${x+14} ${y+h}H${x+w-14}`,`M${x} ${y+h+14}V${y+2*h-14}`,`M${x+w} ${y+h+14}V${y+2*h-14}`,`M${x+14} ${y+2*h}H${x+w-14}`]; S.forEach((d,i)=>D.l(d,24,G[n][i]==='1'?'#ff5a4a':'#1e1620')) }; const N=doce?[0,0,0,0]:[2,3,5,9]; [630,800,1010,1180].forEach((x,i)=>dig(N[i],x)); if(tt%1<.6||doce){ D.k(961,520,13,13,'#ff5a4a'); D.k(961,610,13,13,'#ff5a4a') } c20_noche(960,520,1150); halo(960,560,620,'255,80,60',.34); for(const x of[0])halo(960,560,300,'255,90,70',.2) };
// la taza de la película, también en la mesa de verdad
const c20_taza=D=>D.g('translate(414 868) scale(.8)',()=>{ D.v('M-27 0v-44h54v44q-27 12 -54 0z','#c9564a',4,5,4); D.l('M27 -36q22 0 18 18q-4 12 -20 10',5) });
// el móvil en la mesa, sonando
const c20_movil=D=>{ const v=Math.sin(tt*70)*(((tt*1)%1)<.7?3:0); D.g(`translate(${435+v} 880) rotate(${v})`,()=>{ D.v(rr(-34,-15,68,30,7),'#231e29',4,3,3); D.f(rr(-27,-10,54,20,4),'#bfe0ff') }); if(v){ D.brillo('M378 858q-12 22 0 44M364 850q-18 30 0 60M492 858q12 22 0 44M506 850q18 30 0 60','#cfe4ff',.9,4) } };
const c20_alma=(t,o={})=>{ const D=c20_D(), x=960,y=1530,s=4.7; C.fillStyle='#8a6a6e'; C.fillRect(-300,-300,2600,1800); let l=''; for(let j=0;j<9;j++)for(let i=0;i<14;i++)l+=el(-160+i*170+(j%2)*85,-60+j*130,14,14); D.brillo(l,'#b89a94',.3); D.v('M250 130H560V560H250z','#efe4c9',6,6,6); D.f('M276 156H534V534H276z','#c0506a'); D.l('M405 210L350 470H460zM378 340H432M364 410H446',7,'#231e29'); D.v('M1400 1200V210H1700V1200z','#7a5a68',6,8,8); D.k(1430,680,10,10,'#d8b45a'); D.v('M250 1400V840Q250 780 320 780H1600Q1670 780 1670 840V1400z','#8a7a5a',8,16,14); D.l('M700 784V1400M1220 784V1400',4,'#5a4e3a');
  gen(D,'alma',x,y,s,{pajarita:0,mx:0,my:.1,ceja:-8,...o,mano1:'puno',obj1:c20_movilO,br:[aBr('alma',x,y,s,x-236,y-196*s,0,30),[96,30]]}); c20_azul(960,820,1250); halo(960,1240,900,'150,190,255',.3) };
// la casa de otro, de espaldas, con su tele; y en su tele, lo mismo
const c20_casa=(q,n)=>{ const D=c20_D(), al=q==='alma', c=al?'#8a6a6e':'#5f7a70'; C.fillStyle=c; C.fillRect(-300,-300,2600,1100); if(al){ let l=''; for(let j=0;j<6;j++)for(let i=0;i<14;i++)l+=el(-160+i*170+(j%2)*85,-60+j*130,12,12); D.brillo(l,'#b89a94',.3) } else D.brillo([...Array(14)].map((_,i)=>`M${-220+i*180} -200V700`).join(''),'#8aa89c',.22,14); D.v('M-300 690H2220V720H-300z','#a89a98',5,0,5); D.v('M-300 720H2220V1500H-300z','#6a5148',6,0,0); D.l('M-300 800H2220M-300 920H2220',3,'#4a3630');
  if(al){ D.v('M170 140H440V520H170z','#efe4c9',6,6,6); D.f('M192 162H418V498H192z','#c0506a'); D.l('M305 206L256 440H354zM280 320H330M268 384H342',6,'#231e29'); D.v('M1500 700V330H1760V700z','#7a5236',6,7,6); D.l('M1500 450H1760M1500 570H1760',5); for(const [x,y,h,k] of[[1520,450,80,'#d8a24a'],[1552,450,96,'#a5483c'],[1600,570,70,'#3f6f8a'],[1640,570,88,'#cfc4a8'],[1700,450,60,'#5f7a4f']])D.v(`M${x} ${y-h}h28V${y}h-28z`,k,3.4,3,3) } 
  else { D.v('M150 150H500V420H150z','#efe4c9',6,6,6); D.f('M170 170H480V400H170z','#d8a24a'); D.l('M236 340a40 40 0 1 0 .1 0M414 340a40 40 0 1 0 .1 0M236 340L290 280H380L414 340M290 280L320 340H380',7,'#231e29'); for(let i=0;i<5;i++)D.g(`translate(${1620+(i%2)*10} ${840-i*46}) rotate(${(i%3-1)*3})`,()=>{ D.v('M-150 -22H150V22H-150z','#d8c0a0',5,0,5); D.t(-60,12,30,'PIZZA','#b3463a') }) }
  D.v('M570 560H1350V740H570z','#7a5a44',6,8,6); const T=[650,110,620,349]; D.v(rr(T[0]-34,T[1]-32,T[2]+68,T[3]+80,22),'#2c2a36',7,12,9); D.v('M880 540H1040L1060 566H860z','#2c2a36',5,4,4); const d=`M${T[0]} ${T[1]}h${T[2]}v${T[3]}h${-T[2]}z`; D.f(d,'#5a78b8');
  D.clip(d,()=>{ if(n<2){ const s=T[2]/1920; C.save(); C.translate(T[0],T[1]); C.scale(s,s); c20_casa(q,n+1); C.restore() } }); D.brillo(d,'#8fb8ff',.34); D.l(d,5);
  const o=al?{pajarita:0,tel:0}:{casco:1}; genE(D,q,960,al?1400:1480,3.7,{sentado:66,busto:1,gira:sn(.5,n)*1.2,...o}); const h=al?'#b8a274':'#8a626c'; D.v('M330 1500V1010Q330 950 400 950H1520Q1590 950 1590 1010V1500z',h,8,16,12); D.l('M750 954V1500M1170 954V1500',4,'#3a2e34'); D.brillo('M400 966H1520','#cfe0ff',.5,5); if(n===0){ luz([[0,'#eaf2ff'],[.3,'#8aa4e0'],[.65,'#3a4a82'],[1,'#161c3c']],960,300,1250*c20_tv()); halo(960,290,760,'120,170,255',.36) } };
// un sofá para tres, y uno
const c20_solo=()=>{ const D=c20_D(); c20_fondo(D); D.v('M-300 940H2220V1500H-300z','#7a5a48',7,0,0); D.v('M330 1010V600Q330 540 400 540H1520Q1590 540 1590 600V1010z','#4f6f74',8,14,12); D.l('M740 546V860M1180 546V860',4,'#33494f'); D.v('M400 850H1520V960H400z','#5f8288',7,0,10); D.l('M740 850V960M1180 850V960',4,'#33494f'); for(const x of[290,1530])D.v(`M${x} 1010V720Q${x} 680 ${x+50} 680T${x+100} 720V1010z`,'#5a7a80',7,8,8); D.brillo(el(960,1030,700,26),'#0a0c18',.4); gen(D,'dani',960,1030,2.5,{cicatriz:1,desp:.8,sentado:66,lid:.05,my:.05,mx:0,boca:'seria'}); D.l('M1480 1060Q1300 1090 1180 1050',9); D.l('M1480 1060Q1300 1090 1180 1050',5,'#efe9da'); D.g('translate(1160 1046) rotate(190) scale(1)',()=>c20_clavija(D)); c20_azul(960,900,1150) };
// contar: el dedo, y uno
const c20_cuenta=(t,z)=>{ const D=c20_D(), x=960,y=1610,s=4.3,k=sv2((tt-t-.1)/.45),b=tt>z?Math.max(0,1-(tt-z-.1)/.3)*Math.sin(c01((tt-z)/.3)*Math.PI):0; c20_fondo(D); c20_sofa(D,760); gen(D,'dani',x,y,s,{cicatriz:1,desp:.8,lid:.05,mx:tt<z?.7*sn(4):0,my:.05,boca:tt>z&&tt<z+.45?'o':'seria',br:[[98,30],[98,30]]}); manoAb5(D,1370,li(1500,760,k)-b*50,.95,{q:'dani',izq:1,pal:1,g:6,cicatriz:1,dobla:[.9,0,1,1,1]}); c20_azul(960,820,1250); halo(960,1240,900,'150,190,255',.26) };
// el último plano
// c: del hombro vacío a la tele y el hombro juntos, pronto, y ahí se queda. En la tele, el encuadre con el que se posó la mano
const c20_fin=(t,F)=>{ const u=tt-t, a=sv2((u-3.4)/2.6), f=Math.sin(tt*Math.PI/2), d=c20_DEDOS*sv2((tt-(F-4.6))/2.4), z=sv2((u-1.3)/3.6), q=c01((u-4.9)/9), c=[li(740,190,z)-30*q,li(470,56,z)-14*q,li(900,1540,z)+60*q]; C.save(); C.translate(960,540); C.scale(1+.02*a,1+.02*a); C.translate(-960,-540+a*f*20);
  cam5(c,()=>piso5({cam:'nuca',k:0,mano:d,teleC:[430,230,1420],tele:()=>piso5({cam:'nuca',mano:1,k:.62})})); C.restore(); const k=c01((tt-(F-2))/1.8); if(k>0){ C.save(); C.globalAlpha=k; C.fillStyle='#000'; C.fillRect(V[0]-60,V[1]-60,V[2]+120,V[3]+120); C.restore() } };
// sube por detrás del respaldo hasta que sale la cabeza
const c20_sube=(t,fn)=>{ const k=sv2((tt-t+.1)/1.2); cam5([li(700,620,k),li(760,400,k),li(600,800,k)],fn) };
// el día que llegó: la tele enchufada, y él que va derecho a la pared
const c20_llega=u=>{ const D=c20_D(), k=sv2(u/1.1), a=u<1.1; C.fillStyle='#6c7a9c'; C.fillRect(-300,-300,2600,1800); let l=''; for(let x=-280;x<2250;x+=84)l+=`M${x} -300V800`; D.brillo(l,'#8a98bc',.2,10); D.v('M-300 800H2220V834H-300z','#8a8fa8',6,0,5); D.v('M-300 834H2220V1500H-300z','#7a5a48',7,0,0); D.l('M-300 930H2220M-300 1050H2220',3.4,'#5a4034'); D.v('M150 690H1010V880H150z','#7a5a44',7,8,7); D.l('M436 704V866M724 704V866',4,'#4c3022'); D.v('M480 640H680L700 692H460z','#2c2a36',5,5,4); D.v(rr(210,210,740,450,22),'#2c2a36',8,12,9); D.f('M240 238H920V616H240z','#0c0b14'); D.brillo('M270 238H470L360 616H270z','#cfe0ff',.07);
  D.l('M950 560Q1080 640 1120 760T1300 700Q1400 660 1420 640',15); D.l('M950 560Q1080 640 1120 760T1300 700Q1400 660 1420 640',9,'#efe9da'); D.v(rr(1400,570,110,110,14),'#efe9da',5,5,5); D.v(el(1455,625,38),'#dcd4c0',4,-3,-3); D.v(rr(1426,608,58,34,8),'#efe9da',4,4,4);
  for(const [x,y,w,h,t] of[[1650,1010,230,190,'LIBROS'],[1700,824,190,160,'TEO']]){ D.v(`M${x} ${y}h${w}v${-h}h${-w}z`,'#c79a6a',6,9,7); D.l(`M${x+w/2} ${y-h}v30`,16,'#e0c08a'); D.t(x+28,y-50,44,t,'#5a3a2c',-3) }
  D.brillo(el(li(620,1180,k),1050,110,16),'#120c18',.4); fig(D,'dani',li(620,1180,k),1050,2.75,{cicatriz:1,desp:.8,mira:1,lid:.1,...(a?POSE.andar(u*5.6,.7):{tor:26*sv2((u-1.1)/.4),cab:6,m1:[li(30,62,sv2((u-1.2)/.4)),li(-96,-128,sv2((u-1.2)/.4))],m2:[22,-92]})}); c20_noche(1200,420,1400) };
