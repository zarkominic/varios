// EL MINUTO: 30 planos cortados en la palabra. T = segundos de cada momento (T1.json); cada plano: [desde, dibuja(u), cámara]

const rotulo=(dia,sitio,ag,la,t0,t1,o={})=>{ if(tt<t0||tt>t1)return ''; const q=sv2(c01((tt-t0)/.35))*(1-sv2(c01((tt-t1+.25)/.25))),D=Pintor('color'),s=V[2]/1920; D.h=`<g transform="translate(${V[0]} ${V[1]}) scale(${s})" opacity="${q}">`; D.gros=1;
  D.g(`translate(${-60*(1-q)} 0) rotate(-2.2 200 110)`,()=>{ D.h+='<path d="M62 58h330l6 132l-338 6z" fill="#120d14" opacity=".35"/>'; D.f('M54 48H388L394 178L50 186z','#ece1c8'); D.l('M54 48H388L394 178L50 186z',4); cinta(D,220,48,-3,150); D.t(82,116,64,dia,R); D.t(84,162,42,sitio,'#1f1b1d') });
  if(ag!=null)D.g(`translate(${60*(1-q)} 0)`,()=>{ const pin=(x,w,ic,n,m,bj)=>{ D.f(rr(x+5,55,w,74,16),'#120d14'); D.f(rr(x,48,w,74,16),'#ece1c8'); D.l(rr(x,48,w,74,16),4); ic(x+38,86); D.t(x+72,101,46,n,'#1f1b1d'); D.t(x+w-24,101,50,m,R,0,'text-anchor="end"') };
    pin(1316,280,(x,y)=>{D.v(`M${x} ${y-26}q20 24 14 36q-14 16 -28 0q-6 -12 14 -36z`,'#6f9fae',3.4,4,3)},'AGUA',ag); pin(1612,264,(x,y)=>D.g(`translate(${x} ${y+20}) scale(1.05)`,()=>lata(D,0,0,'#8c2f28',1)),'LATAS',la) });
  return D.h+'</g>' };
const papel=(f)=>()=>{ X=null; const D=pagina(); f(D); return cierra(D) };
window.planos=T=>{ const g=T.golpes, A=T.a, B=T.b, a=x=>A+x, b=x=>B+x, L=[]; const P=(t,f,c0,c1)=>L.push({t,f,c0:c0??[0,0,1920],c1:c1??c0??[0,0,1920]});
  // ── el gancho, la noche del día 2
  P(0,()=>{TIN=true;X={dibuja:1,latas:24,notas:D=>{ escribe(D,600,140,112,'Día 2',D.T,-2,-.15,.4); if(tt>.3)trazo(D,'M602 162Q700 150 840 154',6,R,.3,.3); escribe(D,900,112,58,'Búnker para 1.',D.T,-1.5,1.5,.6); }};const h=jardin();TIN=false;return h},[0,0,1920],[60,40,1800]);
  P(T.luz,()=>{ const k=(tt-T.luz)/.7; X={dibuja:1,latas:24}; let h=''; if(k<1){TIN=true;h=jardin()} TIN=false; X={latas:24}; const c=jardin(),r=1500*sv2(c01(k)); return k<1?h+`<clipPath id="fl"><circle cx="880" cy="620" r="${r}"/></clipPath><g clip-path="url(#fl)">${c}</g><circle cx="880" cy="620" r="${r}" fill="none" stroke="#ffe2a0" stroke-width="${30*(1-k)+4}" opacity="${.7*(1-k)}"/>`:c },[60,40,1800],[600,470,620]);
  P(T.mesa,()=>{X={reparte:T.mesa};return mesa()},[0,0,1920],[60,30,1800]);
  P(T.latas,()=>{X={reparte:T.mesa};return mesa()},[60,600,840],[90,650,760]);
  P(T.pila,()=>{X={reparte:T.mesa};return mesa()},[1010,500,900],[1060,520,860]);
  P(g[0]-.32,()=>{X={golpes:g,reparte:T.mesa};return mesa()},[330,230,860],[350,240,820]);
  P(g[1]-.02,()=>{X={golpes:g,reparte:T.mesa};return mesa()},[900,0,900],[880,0,900]);
  P(g[2]-.02,()=>{X={golpes:g,reparte:T.mesa};return mesa()},[100,30,1760],[40,20,1860]);
  P(T.pared,()=>{X={golpes:[]};return pared()},[0,120,1500],[180,60,1700]);
  P(T.tierra,()=>{X={golpes:T.golpes2};return pared()},[820,200,1050],[900,240,960]);
  // ── «Pero volvamos al martes»
  P(T.martes,papel(D=>{ const q=T.martes; escribe(D,230,300,220,'Día 1',D.T,-3,q+.1,.45); trazo(D,'M236 344Q420 318 640 326',9,R,q+.5,.25); escribe(D,240,470,120,'Martes',D.T,-2.5,q+.7,.5); D.sec={n:0,nom:'x',t0:q+.35,dur:1.1,N:60}; D.g('translate(1330 960) scale(3)',()=>{D.esc=.5;capitan(D,{lid:.36,mx:-.4,my:.1,gira:3,br:[[104,28],[62,30]]});D.esc=1}); D.sec=null }),[0,0,1920],[60,30,1800]);
  P(a(2.2),()=>cocina({x:1010,sombra:1180+(tt-a(2.2))*70,cap:{}}),[90,10,1800],[330,110,1500]);
  P(a(3.36),()=>cocina({sombra:1300,x:1500}),[330,330,680],[380,370,600]);
  P(a(4.72),papel(D=>{ const q=a(4.72); foto(D,790,520,840,540,-3,q,cabina); escribe(D,1300,430,96,'Ni un retraso.',R,-5,q+1.0,.55) }),[40,10,1860],[170,80,1640]);
  P(a(7.38),papel(D=>{ const q=a(7.38); D.h+='<g opacity=".9">'; foto(D,520,420,660,500,4,q-2,cabina); D.h+='</g>'; foto(D,1230,560,660,500,-4,q,fiesta); escribe(D,250,930,86,'¿Y ahora qué?',R,-3,q+.55,.5) }),[60,40,1800],[190,110,1640]);
  P(a(8.8),()=>{ const u=tt-a(8.8),f=sv2(c01((u-.12)/.4))*(1-sv2(c01((u-2.2)/.35))); return cocina({sombra:1420-u*40,taza:0,quita:f,cap:{mx:u<2.3?0:.5,my:u<2.3?.9:0,lid:.42,gira:sn(2)*3}}) },[390,170,1130],[430,180,1060]);
  P(a(11.7),()=>poste(tt-a(11.9)),[0,0,1920],[190,60,1540]);
  P(a(13.0),()=>cocina({alarma:1,salto:a(13.05),sombra:null,cap:{susto:1,salto:26*Math.max(0,Math.sin((tt-a(13.0))*7))*(tt<a(13.45)?1:0),lid:.02,mx:.7,my:-.4}}),[380,130,1240],[420,150,1160]);
  P(a(13.62),papel(D=>{ const q=a(13.62); D.sec={n:0,nom:'b',t0:q-.35,dur:.7,N:40}; bomberos(D,900,560,2.1); D.sec=null; escribe(D,1330,470,110,'bomberos',D.T,-3,q+.35,.4); trazo(D,'M330 300L1370 820',18,R,q+1.15,.22); trazo(D,'M1370 280L330 830',18,R,q+1.4,.22) }),[60,30,1800],[120,60,1680]);
  P(a(15.72),papel(D=>{ const q=a(15.72); bocina(D,960,370,1.6); escribe(D,770,890,130,'La otra.',R,-3,q+.1,.4) }),[120,40,1680],[240,90,1500]);
  P(a(16.68),()=>cocina({radio:1,x:1000,sombra:1200+(tt-a(16.68))*60,cap:{mx:.9,my:.2}}),[1330,330,590],[1390,360,520]);
  P(a(18.96),()=>cocina({radio:1,x:1330,sombra:1500,cap:{mx:.95,my:.3,lid:.5,gira:5,br:[[104,28],[40+sn(1)*3,28]]}}),[900,190,1020],[960,200,960]);
  P(a(21.2),()=>cocina({alarma:1,minuto:48,sector:sv2(c01((tt-a(21.5))/.75)),vacia:1}),[400,90,600],[470,130,420]);
  // ── el jardín
  P(T.jardin,()=>{ const u=tt-T.jardin,x=-420+u*430,l=x<250; return patio({alarma:1,som:null,trampa:0,antes:D=>cap(D,Math.min(x,240),960,2,l?{corre:u*11,lid:.1,mx:.8,my:.1,gira:7,susto:1,br:[[150+Math.sin(u*11)*40,24],[30-Math.sin(u*11)*40,24]]}:{lid:.1,mx:.7,my:.8,susto:1})}) },[-600,170,1500],[-360,170,1480]);
  [0,1,2,3].forEach(i=>P(b(2.04+i*.71),()=>{ const t0=b(2.04+i*.71),u=tt-t0,x=-90+u*(380+i*40); return patio({est:i,som:760+i*60+u*40,antes:D=>{cap(D,x,960,2,{corre:u*(11+i)+i,lid:.2,mx:.8,sudor:i===1,gira:7,sinGorra:0,br:[[150+Math.sin(u*12)*40,24],[30-Math.sin(u*12)*40,24]]})}}) },[-330+i*30,110,1600],[-300+i*30,115,1580]));
  P(b(5.6),()=>{ const u=tt-b(5.6); return patio({alarma:1,trampa:sv2(c01(u/.5)),antes:D=>cap(D,700,975,2,{lid:.05,susto:1,mx:u<1.15?-.9:.9,my:u<1.15?.4:-.5,gira:u<1.15?-7:8,br:[[u<1.15?140:100,26],[u<1.15?70:30,26]]})}) },[60,130,1240],[180,150,1160]);
  P(b(7.55),()=>{ const u=tt-b(7.55),gr=c01(u*5)*(.55+.45*Math.sin(u*9)); return patio({alarma:1,reves:1,asoma:590+60*(1-sv2(c01(u/.3)))-Math.abs(Math.sin(u*5))*12,cap:{grita:gr,susto:1,lid:.05,mx:-.2+sn(2.4)*.7,my:.5,gira:sn(9)*3}}) },[330,-90,1260],[400,-30,1130]);
  P(b(9.55),()=>patio({som:1160+(tt-b(9.55))*120,somV:6}),[700,-200,1240],[800,-150,1160]);
  P(b(11.7),()=>patio({est:3,som:1650-(tt-b(11.7))*150,somV:5}),[1010,20,900],[950,30,900]);
  P(b(13.3),()=>patio({est:2,som:940+(tt-b(13.3))*260,somV:7}),[560,-60,1240],[700,-40,1180]);
  P(b(14.75),()=>patio({est:0,som:1640-(tt-b(14.75))*250,somV:7}),[900,-120,1240],[820,-100,1180]);
  P(b(16.4),()=>patio({est:1,som:1260,somV:2,somA:8+sn(3)*5,hoyo:1}),[330,100,1700],[420,140,1600]);
  P(b(18.0),()=>patio({est:1,som:1260,somV:2.4,somA:sn(8)*9,hoyo:1}),[960,60,620],[980,70,580]);
  P(b(19.55),()=>{ const u=tt-b(19.55),gr=.6+.4*Math.sin(u*10); return patio({alarma:1,reves:1,asoma:584-Math.abs(Math.sin(u*6))*12,cap:{grita:gr,susto:1,lid:.02,mx:sn(3)*.8,my:.4,sudor:1,gira:sn(11)*4}}) },[560,-20,580],[590,0,520]);
  P(b(20.7),()=>patio({alarma:1,trampa:1,antes:D=>cap(D,846,812,2,{lid:.08,mx:.8,my:-.5,gira:4,br:[[104,28],[74,28]]})}),[640,-90,1300],[-60,-190,1960]);
  return L };
