// 0 · El gancho: la noche 7, desde dentro del mapache. Nadie explica nada: la boca medio cosida, la mano que no encuentra la cremallera, los farolillos, el Cazador que pasa… y una voz detrás.
// Sin portadilla ni etiquetas. El capítulo 8 repite estos encuadres (c00_* ↔ c08_*): si se toca uno, se toca el otro.
capitulo(0, m=>{ const {P,E,en,tras,ini,fin,S,FIN}=m;
  { const t=0; P(t,()=>bocaC7({punt:24,ojos:{animo:'susto',mx:.9*Math.sin(tt*1.7),my:-.1}}),[330,190,1260],[560,330,800]); S(.1,'respira',{dur:1.6,g:.8}); S(.25,'tararea',{dur:7,lejos:1,nota:0,g:.5}); S(1.4,'latido',{n:1,g:.5}) }
  { const t=en(0,'dentro de un mapache',-.05); P(t,()=>caseta7({...E,cam:'gancho',cuelgan:['gael',{q:'nico',bal:.7,ojos:{animo:'normal',mx:.7*Math.sin(tt*1.3+1)}},'pulpo']}),[610,220,700],[330,60,1260]); S(t+.3,'crujido',{dur:.5,g:.4}); }
  { const t=en(0,'y la cremallera',-.05); P(t,()=>cremC7({costura:1,quien:'nico',k:.12+.3*c01((tt-t)/1.5)}),[330,150,1260],[400,230,1120]); S(t+.15,'roce',{dur:.5,g:.8}); S(t+.8,'roce',{dur:.4,g:.7}) }
  { const t=en(0,'Cada vez que alguien',-.05); P(t,()=>c00_miran(E),[250,300,1420],[430,420,1060]); S(t+.3,'whoosh',{g:.25}); S(t+1.3,'latido',{n:1,g:.6}) }
  { const t=en(0,'el traje te da',-.05); P(t,()=>bocaC7({punt:24,k:c01((tt-t-.2)/1.35),ojos:{animo:'aprieta'}}),[400,170,1320],[760,300,820]); S(t+.55,'puntada'); S(t+1.3,'tic',{g:.7}) }
  { const t=en(0,'y ahora mismo hay',-.05); P(t,()=>c00_arriba(E,t),[700,500,3500],[1100,930,2600]); S(t+.2,'pasos',{dur:1.6,lejos:1,g:.35}); S(t+.3,'organillo',{dur:9,lejos:.8,g:.45}) }
  { const t=en(0,'con farolillos',-.05); P(t,()=>c00_busca(E),[60,90,1800],[230,200,1460]); S(t+.1,'pasos',{dur:2.2,g:.5}) }
  // de la caseta entera hasta la boca, sin corte: primero dónde, luego cuál de todos eres
  { const t=en(0,'Te has escondido',-.05), z=en(0,'colgado de un gancho',-.05); P(t,()=>c00_caseta({...E,op:{nico:{ojos:{animo:'susto',mx:.8*sv(z+.9,z+1.2),my:0}}}},t),[-360,-300,2400],[430,350,920]); S(t+.3,'pasos',{dur:1.4,lejos:.5,g:.4}); S(z+.2,'crujido',{dur:.4,g:.5}) }
  { const t=en(0,'y ni respiras',-.2); P(t,()=>c00_dentro(E,t),[560,170,800],[625,205,670]); S(t+.05,'respira',{dur:.6,g:.9}); S(t+.75,'latido',{n:1}) }
  { const t=en(0,'porque por delante',.05), z=en(0,'el Cazador',-.05), y=en(0,'y parece que no',-.05); P(t,()=>c00_pasa(E,t),[60,34,1800],[130,90,1640]); S(t+.05,'tararea',{dur:7,lejos:.35,nota:5}); S(t+.5,'pasos',{dur:.4,g:.4}); S(t+1.4,'pasos',{dur:.4,g:.45});
    P(z,()=>c00_pasa(E,t,{boca:24}),[500,40,1700],[660,130,1480]);
    P(y,()=>c00_pasa(E,t,{farol:y}),[930,250,960],[1000,290,820]); S(y+.35,'metal',{g:.25}); S(y+.9,'latido',{n:1,g:.8}) }
  { const t=en(0,'Y es entonces',-.05); P(t,()=>c00_pasa(E,t-4.6,{farol:-1,N:{ojos:{animo:'susto',mx:li(1,-1,sv(t+.9,t+1.25)),my:-.5*sv(t+.9,t+1.25)}}}),[40,440,780],[90,500,680]); S(t+1.2,'crujido',{dur:.5,g:.8}) }
  // la fila de arriba: el recorrido termina en una boca cosida que no se mueve mientras suena la voz
  { const t=en(0,'cuando uno',-.05), z=en(0,'dame un',-.1); P(t,()=>caseta7({...E,cam:'barra'}),[2150,60,1500],[640,180,1180]); S(t+.1,'roce',{dur:.7,lejos:1,g:.35});
    P(z,()=>caseta7({...E,cam:'barra'}),[330,280,660],[400,330,520]); S(FIN-.75,'latido',{n:1,g:.9}) }
});
// ── lo de este capítulo (y del 8) ──
const c00_az=(i,j=0)=>{ const v=Math.sin(i*127.1+j*311.7+7.7)*43758.5453; return v-Math.floor(v) };
// la gente, en la calle, todos mirándote
const c00_miran=E=>calle7({...E,cam:'fondo',gente:D=>filas7(D,{n:150,x0:-60,x1:1980,y0:690,y1:1090,s0:.72,s1:1.75,mira:[960,760],farol:.8,luces:1,cuenta:1})});
// los doscientos desde arriba: cada uno con su vela, yendo de un sitio a otro
const c00_GENTE=(t,n=130)=>{ const G=[], Q=[[2500,2450,160,90],[2500,2200,170,160],[2500,1950,150,160],[2500,1700,140,120],[1560,2440,330,40],[3160,2430,260,40],[4150,2210,360,40],[900,2170,330,40],[1560,1870,320,40],[3280,1860,300,40],[2460,1440,420,50],[3900,1600,420,40]]; for(let i=0;i<n;i++){ const [x,y,a,b]=Q[i%Q.length], v=.16+c00_az(i,3)*.2; G.push([x+(c00_az(i)*2-1)*a+Math.sin(tt*v+i)*a*.5,y+(c00_az(i,1)*2-1)*b+Math.cos(tt*v*.8+i*2)*b*.3,i]) } return G.sort((p,q)=>p[1]-q[1]) };
const c00_arriba=(E,t)=>arriba7({...E,gente7:c00_GENTE(t),caz:[2500+40*Math.sin(tt*.3),2330-(tt-t)*26]});
// la calle: vienen despacio, mirando a los lados
const c00_busca=E=>calle7({...E,cam:'fondo',gente:D=>filas7(D,{n:110,x0:120,x1:1800,y0:640,y1:1060,s0:.46,s1:1.5,anda:1,farol:.9,luces:1,ralo:.35,mira:[960+900*Math.sin(tt*.9),800]})});
// la caseta desde la calle, con gente que pasa por delante y no mira
const c00_caseta=(E,t)=>caseta7({...E,gente:D=>{ [[3,-210,150],[8,2210,-150],[12,-420,160]].forEach(([i,x,v],j)=>pub7(D,i,x+(tt-t)*v,1146+j*6,1.55,{vista:'fig',farol:1,...POSE.andar((tt-t)*3.4+j),mira:v>0?1:-1})) }});
const c00_dentro=(E,t)=>caseta7({...E,cam:'gancho',cuelgan:['gael',null,'pulpo'],gente:D=>dentro7(D,'nico',960,1000,2.5,{punt:24,tel:0,animo:'panico',mx:.6*Math.sin(tt*2.2),my:-.2})});
// el Cazador pasa por delante. T: cuándo entra · farol: segundo en que levanta la luz (−1, ya levantada) · boca: visto por la boca
const c00_pasa=(E,T,o={})=>{ const u=tt-T, f=Math.min(u,3.3)*2.9, x=1690-f*paso7('cazador','anda')*1.6, q=o.farol==null?0:o.farol<0?1:sv(o.farol+.1,o.farol+.8), ve=()=>caseta7({...E,cam:'detras',...(o.boca!=null?{nico:0,cuelgan:[{q:'iris',x:800},{q:'pulpo',x:1085},{q:'gael',x:1720}]}:{}),N:o.N,gente:D=>{ cazador7(D,x,960,1.6,q>0?{pose:['anda','farol',q],f,mira:-1}:{pose:'anda',f,mira:-1}) },velas:[[x-110,560,1]],...o.c}); o.boca!=null?porBoca(ve,o.boca):ve() };
