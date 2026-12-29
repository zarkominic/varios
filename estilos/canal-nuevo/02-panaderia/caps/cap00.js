// 0 · La moneda: el gancho, en tres golpes (la mordida y él vivo · la casa cerrada con la fila helada fuera · cinco panes y una moneda)
capitulo(0, m=>{ const {P,E,en,tras,ini,fin,S,R}=m; const F={ropa:'capas',mordida:1,raya:.48,remanga:1};
  const boca=(x,y,s,m=1)=>D=>c00_vaho(D,x,y,s,m);
  // 1 · la mordida y él, vivo; detrás, Tomás con la palma en el cristal
  P(0,()=>tienda({cam:'cerca',hora:'alba',siluetas:0,fila:E.fila,escarcha:.8,delante:D=>panF(D,1360,1330,3.5,{...F,lid:.16,mx:-.55,my:-.15,gira:-4+sn(2)*1.5,br:[[-112+sn(3)*1.5,66,14],[84,70]],obj1:c00_muerde}),post:boca(1290,492,1.9,-1)}),[560,60,1240],[640,90,1080]);
  { const t=en(0,'hace dos días',-.05); P(t,()=>brazoC({ropa:'capas',luz:'dia',raya:.48,marcas:2,manga:.66}),[420,230,1160],[520,300,860]) }
  // 2 · a un palmo: el que echa vaho y el que no
  { const t=en(0,'y todavía eres'); P(t,()=>casa({...E,escarcha:.8,fila:[],gente:D=>fig(D,'panadero',150,-8,2.33,{...F,remanga:0,mira:-1,lid:.12,mx:.3,cab:2+sn(1.6)*2}),post:boca(62,-556,1.5,-1)}),[-560,-900,1060],[-430,-840,860]) }
  { const t=en(0,'y lo único'); P(t,()=>plaza({hora:'alba',cam:'cerca',fila:10,nieve:1.2,viento:.5}),[60,40,1700],[180,70,1560]) }
  { const t=en(0,'es el frío',-.15); P(t,()=>termoC({donde:'fachada',grados:-24,de:-16,k:sv2((tt-t)/.8),luz:'alba'}),[430,150,1100],[560,330,820]); S(t,'viento',{dur:1.6}) }
  { const t=en(0,'Por eso vives'); P(t,()=>casa({...E,luz:'nada',brasas:.35,hornoP:1,escarcha:.9,vaho:[[560,-470,-1]],gente:D=>fig(D,'panadero',690,-8,2.33,{ropa:'capas',mira:-1,lid:.3,tor:6,cab:8,...((a,b)=>({m1:a,m2:b}))(aMano('panadero',690,-8,2.33,540,-395+sn(9)*5,-1),aMano('panadero',690,-8,2.33,520,-372+sn(9,1)*5,-1))})}),[40,-900,1300],[130,-820,1080]) }
  { const t=en(0,'en una panadería cerrada'); P(t,()=>casa({...E,hora:'noche',luz:'vela',foco:[1300,-440,620],escarcha:.9,panes:0,monedas:0,pre:D=>fig(D,'panadero',1180,-30,2.33,{ropa:'capas',lid:.3})}),[-3300,-2550,6900],[-2700,-2330,6300]); R(t+.1,en(0,'Anoche',-.02),'LA PANADERÍA',43,11); S(t,'rafaga',{dur:1.6}) }
  { const t=en(0,'con dos vueltas'); P(t,()=>c00_llave(t+.1,t+.62),[230,300,1330],[300,350,1190]); S(t+.12,'cerrojo'); S(t+.65,'cerrojo') }
  // 3 · seis panes anoche; por la mañana, cinco, las migas y la moneda
  { const t=en(0,'Anoche dejaste'); P(t,()=>mostradorC({panes:6,monedas:0,migas:0,luz:'vela'}),[60,120,1800],[90,150,1760]); S(t+.3,'golpecito') }
  { const t=en(0,'y esta mañana'); P(t,()=>mostradorC({panes:5,monedas:1,vela:0,luz:'alba',ropa:'capas'}),[90,150,1760],[150,200,1680]); S(t,'tic') }
  { const t=en(0,'y una moneda',-.05); P(t,()=>mostradorC({panes:5,monedas:1,vela:0,luz:'alba'}),[1100,560,760],[1260,640,520]); S(t+.15,'brillo') }
  S(.1,'latido',{n:2}); S(.3,'respira',{dur:1.4}) });
// las dos medias lunas, encima del antebrazo que levanta
const c00_muerde=D=>{ D.f(el(-33,1,17,15),'#e6b595'); D.brillo(el(-33,1,17,15),'#a4559a',.35); for(const q of[-1,1])D.g(`translate(-33 1) scale(1 ${q})`,()=>{ D.p('M-14 3Q-13 15 0 15Q13 15 14 3Q9 9 0 9Q-9 9 -14 3z','#8a2f92',2.6); D.l('M-7 9.5l-1.5 4M0 10v4.6M7 9.5l1.5 4',1.5,'#4a1550') }) };
// el vaho que sale de la boca, en primer término
function c00_vaho(D,x,y,s,m){ for(let j=0;j<2;j++){ const u=((tt+.25+j*.95)%1.9)/1.6; if(u>=1)continue; for(let k=0;k<5;k++)D.brillo(el(x+m*s*(8+u*(50+k*18)),y-s*u*(8+k*9)+s*k*3,s*(8+u*(18+k*4)),s*(6+u*(14+k*3))),'#eef5fd',.42*(1-u)*Math.min(1,u*7)) } }
// la cerradura por dentro: dos vueltas de llave
function c00_llave(a,b){ const D=Pintor('color'),k=sv(a,a+.42)+sv(b,b+.42); C.fillStyle='#7a4a30'; C.fillRect(-100,-100,2120,1280); for(let i=0;i<8;i++){ D.v(`M${-90+i*270} -90h262v1260h-262z`,i%2?'#8a5638':'#7d4c31',7,10,0); D.l(`M${-20+i*270} -60Q${20+i*270} 400 ${-30+i*270} 1100M${90+i*270} -60Q${60+i*270} 500 ${110+i*270} 1100`,3,'#5a3424') }
  D.v(rr(560,150,560,800,60),'#4a4d55',9,18,14); for(const [x,y] of[[620,215],[1060,215],[620,885],[1060,885]]){D.v(el(x,y,24,24),'#8b8f97',5,5,5);D.l(`M${x-13} ${y-9}l26 18`,5)} D.v(rr(1120,330,420,130,14),'#8b8f97',7,8,10); D.v(rr(1120+k*90,360,300,70,10),'#b9bec4',6,6,8); D.v('M1480 250h190v290h-190z','#4a4d55',8,14,12);
  D.v(el(840,600,120,120),'#c9a24a',8,14,14); D.v(el(840,600,40,40),'#2a2024',5,4,4); const an=k*180; D.g(`translate(840 600) rotate(${an})`,()=>{ D.v(rr(-24,-20,48,230,10),'#b08a3e',7,8,6); D.v(`${el(0,280,96,84)}`,'#c9a24a',8,14,12); D.v(el(0,284,46,38),'#4a4d55',6,6,5) }); const q=(an+90)*Math.PI/180,x=840+Math.cos(q)*285,y=600+Math.sin(q)*285; manoP(D,x+10,y+20,-140+Math.sin(k*Math.PI)*24,1.15,{agarra:'pinza',ropa:'capas'});
  luz([[0,'#f2e2cc'],[.55,'#a68fa2'],[1,'#4a4672']],860,520,1150); motas(D,{}) }
