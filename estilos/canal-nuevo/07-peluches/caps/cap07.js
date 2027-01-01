// 7 · Noche 6: Los espejos · el Guardia susurra un escondite · un niño con su farolillo, repetido · un paso atrás: nueve de una vez, veinticuatro · Beto delante, tres tentáculos abiertos · seis minutos · la aguja entra y sale una vez: quedan cuatro bocas
capitulo(7, m=>{ const {P,E,en,tras,ini,fin,S,R}=m;
  const Q=(t,f,c0,c1,...s)=>{ P(t,f,c0,c1); for(const [d,r,o] of s)S(t+d,r,o) }, B=(n,f,o)=>porBoca(f,n,o);
  const ES=(o={})=>espejos7({...E,...o}), PA=(o={})=>espejos7({...E,cam:'pasillo',...o}), N24={...E,punt:24}, FIN7={...N24,beto:40};
  P(0,portadilla('Noche 6','Los espejos',0,c07_portada,70),[0,0,1920],[60,34,1800]); S(.1,'papel'); S(.5,'lapiz'); S(1.5,'raya',{dur:.3,g:.5});

  // ── p0 · ahí se pierde hasta él
  { const t=ini(0,-.1); Q(t,u=>c07_cacao(E,u),[110,60,1700],[330,150,1300],[.3,'pasos',{dur:.9,g:.5}]); R(t+.15,t+5.8,'LA CASETA',5,15) }
  { const t=en(0,'muy preocupado',-.12); Q(t,()=>c07_preocupado(E),[560,110,800],[600,140,720],[.3,'respira',{dur:.4,g:.45}]) }
  { const t=en(0,'porque dice que',-.02); Q(t,u=>c07_busca(E,u),[1050,70,1500],[1620,90,1420],[.2,'tararea',{dur:2.8,lejos:.5,g:.6}],[1,'golpecito',{g:.5}],[2.3,'golpecito',{g:.5}]) }
  { const t=en(0,'y les susurra',-.05); Q(t,()=>c07_secreto(E),[30,110,1260],[80,140,1100],[.3,'respira',{dur:.5,g:.5}],[1.6,'respira',{dur:.5,g:.45}]) }
  { const t=en(0,'que ahí se pierde',-.05); Q(t,()=>PA({luz:'luna',quien:0}),[60,34,1800],[330,160,1260],[.1,'whoosh',{g:.45}],[.8,'cristal',{g:.2}]) }
  { const t=en(0,'Suena bien',-.05); Q(t,u=>c07_van(E,u),[260,60,1560],[420,100,1440],[.3,'blando',{g:.45}],[.7,'blando',{g:.45}],[1.1,'blando',{g:.45}]) }
  { const t=en(0,'porque entran a',-.05), z=en(0,'tanteando los',-.05); Q(t,u=>negro(()=>PA({luz:'negro',quien:'nico',n:6,solo:1,gente:D=>traje7(D,'nico',960,1060,1.75,{pose:'espalda',crem:'costura',cab:sn(2)*3,mano:[-120,-190+sn(3)*12],mano2:[118,-206+sn(2.6,1)*12]})}),{foco:[960,560,1100]}),[130,74,1660],[230,130,1460],[.3,'blando',{g:.45}],[.9,'blando',{g:.45}]);
    Q(z,u=>c07_tantea(E,u),[330,160,1260],[420,210,1080],[.25,'golpecito',{g:.6}],[.9,'roce',{dur:.5,g:.5}],[1.25,'golpecito',{g:.7}]) }
  { const t=en(0,'y se sientan en',-.05); Q(t,()=>c07_cinco(E),[0,0,1920],[170,110,1580],[.5,'blando',{g:.5}],[1.1,'blando',{g:.45}],[1.6,'crujido',{dur:.3,g:.45}]); R(t+.15,t+6.6,'LOS ESPEJOS',5,15) }
  { const t=en(0,'Tim dice que',-.05); Q(t,()=>c07_cinco(E,{tim:{habla:1,animo:'pena',mx:-.6},beto:{mx:.5}}),[790,650,620],[820,670,580],[.3,'roce',{dur:.3,g:.45}]) }
  { const t=en(0,'y Beto le contesta',-.05); Q(t,()=>c07_dentro('pulpo',{tim:14,beto:17,b:{habla:1,animo:'sonrie',mx:.4},t:{animo:'duda',mx:-.5}}),[420,120,1080],[490,160,940],[.9,'risa',{g:.45}]) }
  { const t=en(0,'y en eso están',-.05); Q(t,u=>c07_cinco(E,{mira:sv2(u*2-1)}),[330,330,1260],[420,380,1080],[.6,'pasos',{dur:.9,lejos:1,g:.5}]) }
  { const t=en(0,'en el pasillo de',-.05), z=en(0,'enciende',-.05); Q(t,()=>B(15,()=>PA({luz:'luna',quien:0,nino:tt>z?1:0,vela:sv(z,z+.25)})),[60,34,1800],[330,180,1260],[z-t,'brillo',{g:.5}],[z-t+.05,'interruptor',{g:.45}]) }

  // ── p1 · y tú también
  { const t=ini(1,-.1); Q(t,()=>PA({quien:0,vela:.8,gente:D=>{ c07_som(D,960,1000,2.3); pub7(D,'nino',960,1000,2.3,{farol:1,mx:0,my:-.15}) },velas:[[1060,830,.8,1.1]]}),[260,160,1400],[480,400,960],[.3,'pasos',{dur:.8,g:.5}],[1.6,'latido',{n:1,g:.5}]) }
  { const t=en(1,'Te mira de frente',-.05); Q(t,()=>B(15,()=>c07_nino(E)),[300,160,1320],[420,230,1080],[.3,'latido',{n:1,g:.6}]) }
  { const t=en(1,'y también te mira',-.05); Q(t,()=>c07_ninos(E),[1180,430,740],[1200,450,680],[.05,'cristal',{g:.2}]) }
  { const t=en(1,'y desde la izquierda',-.05); Q(t,()=>c07_ninos(E),[10,420,720],[30,440,670],[.05,'cristal',{g:.2}]) }
  { const t=en(1,'y desde el techo',-.05); Q(t,()=>ES({cam:'techo',nino:1,quien:0,refleja:D=>pub7(D,'nino',0,0,1.35,{farol:1}),gente:D=>D.clip(el(960,540,128),()=>pub7(D,'nino',960,800,1.35,{farol:1,my:-.2}))}),[130,74,1660],[260,146,1400],[.05,'cristal',{g:.25}]) }
  { const t=en(1,'porque ese niño',-.05), z=en(1,'espejos, y tú',-.05); Q(t,()=>c07_ninos(E),[330,260,1260],[60,34,1800],[.3,'whoosh',{g:.45}]);
    Q(z,()=>ES({nino:1,op:{ojos:{animo:'susto',mx:.2}}}),[400,290,700],[430,310,620],[.3,'latido',{n:1,g:.7}]) }
  { const t=en(1,'Aprietas los',-.05), z=en(1,'y no mueves',-.05); Q(t,()=>c07_dentro('nico',{punt:15,animo:'panico',tel:0,mx:0,my:-.05}),[620,180,680],[650,200,620],[.3,'crujido',{dur:.4,g:.6}]);
    Q(z,()=>bocaC7({luz:'vela',punt:15,ojos:{animo:'susto',mx:0,my:0,fijo:1}}),[430,240,1060],[490,275,940],[.4,'latido',{n:2,g:.7}],[.9,'tararea',{dur:2.6,lejos:.8,g:.6}]) }
  { const t=en(1,'pero detrás',-.05); Q(t,u=>PA({quien:0,caz:1,desde:5,vela:.8,velas:[[1060,830,.8,1.1]],detras:0,gente:D=>{ const k=sv2(u/1.6); capa(k,()=>{ cazador7(D,li(1150,1090,k),930,1.75,{pose:'quieto'}); halo(1000,690,300,'255,158,66',.4*k) }); c07_som(D,900,1040,2.3); pub7(D,'nino',900,1040,2.3,{farol:1,my:-.15}) }}),[330,150,1260],[400,190,1120],[.2,'tararea',{dur:2.4,lejos:.3,g:.7}],[.9,'boom',{g:.5}]) }
  { const t=en(1,'y detrás viene',-.05), z=en(1,'una fila de',-.05); Q(t,u=>B(15,()=>PA({quien:0,caz:1,desde:Math.max(1,4-Math.floor(u/.55))})),[130,74,1660],[260,146,1400],[.55,'toc',{g:.5}],[1.1,'toc',{g:.6}],[1.65,'toc',{g:.7}]);
    Q(z,()=>PA({quien:0,caz:1,desde:1,n:11}),[60,34,1800],[560,250,800],[.1,'tararea',{dur:2.4,lejos:.1,g:.6}]) }
  { const t=en(1,'Das un paso',-.05); Q(t,u=>c07_paso(E,u),[420,560,900],[440,570,860],[.75,'blando',{g:1}],[.85,'crujido',{dur:.3,g:.6}],[1.5,'latido',{n:1,g:.9}]) }
  { const t=en(1,'y el traje te da',-.05), d=(ini(2)-t)/9.2, n=u=>Math.min(8,Math.floor(u/d)), q=u=>c01((u-n(u)*d)/d*1.5); Q(t,u=>bocaC7({luz:'vela',punt:16+n(u),k:q(u),ojos:{animo:'aprieta'},tiembla:.9}),[330,190,1260],[380,215,1160]);
    Q(t+4*d,u=>{ const v=u+4*d; B(16+n(v),()=>PA({quien:0,caz:1,nino:1}),{ultima:q(v),tiembla:.8}) },[200,112,1520],[240,134,1440]); for(let i=0;i<9;i++)S(t+i*d+.03,'puntada',{g:1}) }

  // ── p2 · mejor no contarlo
  { const t=ini(2,-.03), z=en(2,'así que mejor',-.05); Q(t,()=>c07_llama(E),[620,420,680],[640,440,640],[.02,'boom',{g:.7}],[.5,'blando',{g:.6}]);
    Q(z,u=>ES({cam:'techo',op:{punt:24,pose:'tumbado',ojos:{animo:'duerme'}},vela:.3,gira:u*2}),[130,74,1660],[260,146,1400],[.3,'viento',{dur:1,g:.45}]) }
  { const t=en(2,'Cuando vuelves a',-.05); Q(t,u=>c07_suelo(E,u),[130,74,1660],[200,112,1520],[.2,'respira',{dur:.6,g:.7}],[1.2,'pasos',{dur:.6,g:.45}]) }
  { const t=en(2,'tienes veinticuatro',-.05); Q(t,()=>c07_dentro('nico',{punt:24,aprieta:.6,animo:'llora',tel:0,mx:-.3,my:.3}),[520,140,860],[570,170,760],[.5,'latido',{n:1,g:.6}]); R(t+.1,t+6.4,'LOS ESPEJOS',5,24) }
  { const t=en(2,'y la boca del',-.05); P(t,hoja(D=>c07_manzana(D,t,en(2,'no entra una',-.05))),[60,30,1800],[120,64,1680]); S(t+.1,'lapiz'); S(t+1,'lapiz'); S(en(2,'manzana'),'golpecito',{g:.6}) }
  { const t=en(2,'El que peor',-.05), z=en(2,'con sus tres',-.05); Q(t,()=>c07_delante(N24,0),[60,34,1800],[200,120,1540],[.5,'blando',{g:.6}],[1.5,'pasos',{dur:.6,g:.45}]);
    Q(z,u=>c07_delante(N24,sv2(u*1.1)),[240,110,1480],[90,50,1720],[.15,'whoosh',{g:.5}],[.7,'roce',{dur:.5,g:.6}],[1.2,'latido',{n:1,g:.6}]) }
  { const t=en(2,'para que los demás',-.05); Q(t,u=>c07_arrastran(N24,u),[60,180,1560],[200,230,1500],[.3,'roce',{dur:.6,g:.6}],[1.3,'roce',{dur:.6,g:.6}],[2.1,'roce',{dur:.5,g:.5}]) }
  { const t=en(2,'y por eso lo',-.05); Q(t,()=>c07_beto(N24,{beto:22,b:{animo:'susto',mx:0}}),[500,300,760],[560,330,640],[.3,'latido',{n:1,g:.7}]) }
  { const t=en(2,'En los espejos',-.05), z=en(2,'treinta',-.05), y=en(2,'y está diciendo',-.05), d=Math.max(.5,y-t); Q(t,()=>ES({publico:1,quien:0,n:3}),[460,150,1000],[60,34,1800],[.3,'pasos',{dur:.6,g:.5}],[1.3,'respira',{dur:.6,g:.5}]);
    Q(y,()=>c07_cuentan(),[330,250,1260],[420,310,1100],[.4,'respira',{dur:.5,g:.5}]); const f=ini(3)-z, c=.14; Q(z,u=>bocaC7({quien:'beto',luz:'vela',punt:Math.min(39,24+u/c*1.6),ojos:{animo:['susto','pena',sv2(u)]},tiembla:.6}),[380,215,1160],[480,270,960],...[.05,.3,.55,.8].map(x=>[x,'puntada',{g:.9}])) }

  // ── p3 · seis minutos
  { const t=ini(3,-.1); Q(t,u=>c07_rodillas(N24,sv2(u/1.3),{}),[90,50,1740],[260,160,1420],[.3,'tararea',{dur:1.4,lejos:.05,g:.6}],[1.2,'crujido',{dur:.5,g:.7}]) }
  { const t=en(3,'y busca con el',-.05); Q(t,u=>c07_dedo(u),[520,250,980],[620,320,800],[.5,'roce',{dur:.5,g:.5}],[1.5,'roce',{dur:.4,g:.5}]) }
  { const t=en(3,'Tim le grita',-.05); Q(t,()=>c07_dentro('pulpo',{tim:16,beto:39,aprieta:.4,t:{grita:.8,animo:'panico',mx:-.7},b:{animo:'cansado',mx:.5,habla:0}}),[500,230,920],[540,270,820],[.15,'golpecito',{g:.6}],[.6,'golpecito',{g:.6}]) }
  { const t=en(3,'que Beto no cierra',-.05); P(t,hoja(D=>c07_bano(D,t)),[60,30,1800],[140,74,1640]); S(t+.1,'lapiz'); S(t+1.1,'puerta',{dur:.4,g:.5}) }
  { const t=en(3,'que Beto es el',-.05); Q(t,()=>c07_dentro('pulpo',{tim:16,beto:39,aprieta:.4,t:{grita:.35,animo:'llora',mx:-.5},b:{animo:'ternura',mx:.6}}),[860,420,600],[890,440,540],[.8,'respira',{dur:.4,g:.6}]) }
  { const t=en(3,'y lo que se oye',-.05); Q(t,()=>c07_rodillas(N24,1,{tim:{animo:'llora',habla:1},esc:1}),[330,210,1260],[420,270,1080],[.4,'pop',{g:.45}],[1.4,'crujido',{dur:.3,g:.45}]) }
  { const t=en(3,'Beto se ríe',-.05); Q(t,u=>c07_dentro('pulpo',{tim:16,beto:39,t:{animo:'llora',mx:-.7},b:{animo:['risa','ternura',sv2(u-1.5)],habla:u>1.1?1:0,mx:.7}}),[380,170,1100],[540,310,800],[.3,'risa',{g:.6}],[1.9,'respira',{dur:.4,g:.45}]) }
  { const t=en(3,'y eso es lo',-.05); Q(t,()=>bocaC7({quien:'beto',luz:'vela',punt:39,ojos:{animo:'risa',mx:.6}}),[560,320,800],[610,350,700],[.5,'latido',{n:1,g:.7}]) }
  { const t=en(3,'porque la aguja',-.05), z=tras(3,'una vez'); Q(t,u=>agujaC7({quien:'beto',luz:'vela',k:c01(u/(z-t)),ojos:{animo:'pena',mx:.4}}),[130,74,1660],[330,190,1260],[.5,'puntada',{g:1}],[1.2,'roce',{dur:.5,g:.7}],[z-t-.1,'puntada',{g:1}]); R(z,z+5.6,'LOS ESPEJOS',4,24) }
  { const t=en(3,'La gente aplaude',-.05), z=en(3,'pero se queda',-.05); Q(t,()=>c07_aplauden(1),[260,190,1400],[330,230,1260],[.05,'palmada',{g:.6}],[.3,'palmada',{g:.7}],[.52,'palmada',{g:.6}],[.78,'palmada',{g:.6}]);
    Q(z,()=>c07_aplauden(0),[500,330,900],[530,350,840],[.2,'palmada',{g:.45}],[.9,'tos',{g:.45}]) }
  { const t=en(3,'porque el pulpo',-.05); Q(t,()=>c07_beto(FIN7,{b:{},t:{animo:'llora',mx:-.9,my:.1},k:1}),[440,240,1000],[480,270,900],[.5,'respira',{dur:.5,g:.5}]) }
  { const t=en(3,'y a la feria',-.05), z=en(3,'entregar',-.05); Q(t,u=>c07_sevan(FIN7,u),[130,90,1640],[200,110,1560],[.2,'pasos',{dur:1,g:.5}],[.6,'tararea',{dur:3.4,lejos:.5,g:.55}]);
    Q(z,()=>ES({...FIN7,quien:'pulpo',x:960,op:{pose:'encogido',t1:[-170,-6],t2:[-128,-3],t3:[-84,-3],ojos:{animo:'llora',mx:-.9,my:.2}}}),[260,150,1400],[60,34,1800],[.6,'respira',{dur:.7,g:.5}],[1.9,'latido',{n:1,g:.5}]) }
});
// ── lo de este capítulo ──
const c07_D=()=>Pintor('color'), c07_n=v=>v.toFixed(1), c07_som=(D,x,y,s,w=70)=>D.brillo(el(x,y+2,w*s,9*s),'#120a20',.5);
const c07_forro=D=>fondo('c07forro',()=>{ D.f('M-200 -200H2200V1300H-200z','#3a2c44'); const r=rnd(41); for(let i=0;i<150;i++){ const x=-160+r()*2240,y=-160+r()*1400; D.l(`M${c07_n(x)} ${c07_n(y)}q${c07_n(r()*40-20)} ${c07_n(20+r()*20)} ${c07_n(r()*30-15)} ${c07_n(44+r()*30)}`,3+r()*4,r()<.5?'#2a1e34':'#4a3a56') } });
const c07_dentro=(q,o,x=960,y=1030,s=2.55)=>{ const D=c07_D(); c07_forro(D); dentro7(D,q,x,y,s,o); luz([[0,'#f0dce0'],[.5,'#a890b4'],[1,'#3a3058']],960,480,1050); motas(D,{}) };
// la sala de los espejos vacía, para poner gente dentro
const c07_sala=(E,gente,o={})=>espejos7({...E,quien:0,n:3,vela:1,velas:[[960,700,.6,1.6]],...o,gente});
const c07_portada=D=>{ const R='#b3261e'; for(let i=0;i<5;i++){ const k=Math.pow(.72,i),x=1400,y=560,w=330*k,h=400*k; D.l(`M${x-w} ${y-h}H${x+w}V${y+h}H${x-w}z`,10*k+2); const s=(z,X)=>{ D.p(`M${X-70*k} ${y+h*.25}Q${X} ${y+h*.17} ${X+70*k} ${y+h*.25}Q${X} ${y+h*.33} ${X-70*k} ${y+h*.25}zM${X-36*k} ${y+h*.24}V${y+h*.06}Q${X} ${y-h*.02} ${X+36*k} ${y+h*.06}V${y+h*.24}`,'#57505a',5*k+1); D.l(`M${X-36*k} ${y+h*.19}H${X+36*k}`,8*k+1,R) }; if(i)s(1,x+(i%2?-1:1)*w*.5); } D.l('M520 860V700M520 700q-44 -60 0 -130q44 70 0 130zM470 860H570',7) };
const c07_cacao=(E,u)=>caseta7({...E,luz:'tarde',cam:'gancho',op:{nico:{ojos:{mx:.9}},gael:{ojos:{mx:-.9}}},gente:D=>{ const x=li(820,960,sv2(u/1.2)); c07_som(D,x,1050,2.33); gen(D,'guardia',x,1050,2.33,{taza:1,pajita:1,habla:u>1.2?1:0,...(u<1.2?{paso:u*6}:{})}) }});
const c07_preocupado=E=>caseta7({...E,luz:'tarde',cam:'gancho',gente:D=>{ gen(D,'guardia',960,1160,3.3,{habla:1,sudor:1,ceja:8,gira:sn(1.6)*3}); for(const [x,y] of[[846,300],[1076,330]]){ const q=(tt*.7+x)%1; D.p(`M${x} ${y+q*50}q-13 20 0 28q13 -8 0 -28z`,'#a9d0e0',4) } }});
// el Cazador mirando en los puestos, uno por uno
const c07_busca=(E,u)=>calle7({...E,luz:'media',cam:'lado',gente:D=>{ const k=c01(u/2.9),a=sv2(k*3),b=sv2(k*3-1.9),x=1420+a*240+b*560,mv=(k*3<1||(k*3>1.9&&k*3<2.9)); c07_som(D,x,985,1.75,90); cazador7(D,x,985,1.75,mv?{pose:'anda',mira:1,f:u*6}:{pose:'farol',mira:k>.8?1:-1}) },velas:[[1540+c01(u/2.9)*700,720,1,1.7]]});
const c07_secreto=E=>caseta7({...E,luz:'tarde',cam:'gancho',cuelgan:['nico','gael'],op:{nico:{ojos:{mx:-.9,animo:'duda'}},gael:{ojos:{mx:-.9}}},gente:D=>{ const s=2.33,x=600-118*s-70; c07_som(D,x,1050,s); fig(D,'guardia',x+60,1050,s,{...POSE.secreto(),habla:1}) }});
// los cinco, de puntillas hacia la barraca
const c07_van=(E,u)=>calle7({...E,luz:'media',cam:'lado',gente:D=>{ ['gael','pulpo','iris','nico'].forEach((q,i)=>{ const x=560+i*310+u*120,s=q==='iris'?1.35:1.5; c07_som(D,x,985,s); traje7(D,q,x,985,s,{punt:q==='gael'?38:15,tim:14,beto:17,pose:'anda',mira:1,f:u*7+i*1.3,ojos:{mx:.7},ojosB:{mx:.7}}) }) },velas:[[960,720,.8,1.8]]});
// tantea… y se topa consigo mismo
const c07_tantea=(E,u)=>espejos7({...E,luz:'luna',x:li(690,760,sv2(u)),op:{ojos:{animo:u>1.25&&u<1.9?'aprieta':'duda',mx:.4},mano:[-96,-226+Math.sin(u*5)*14],mano2:[96,-236+Math.cos(u*4)*14],delante1:1,delante2:1,cab:u>1.25?-5*Math.exp(-(u-1.25)*4)*Math.cos((u-1.25)*20):0}});
// los cinco sentados en el centro. o.tim, o.beto ojos · o.mira 0–1 todos hacia la luz
const c07_cinco=(E,o={})=>c07_sala(E,D=>{ const m=o.mira??0,oj=(x,z={})=>({mx:li(z.mx??x,.9,m),my:0,animo:m>.5?'susto':z.animo??'normal',habla:m>.1?0:z.habla}); for(const [q,x,y,s] of[['iris',560,1010,1.5],['gael',1370,1010,1.55],['pulpo',1060,1030,1.6],['nico',790,1040,1.6]]){ c07_som(D,x,y,s,100); traje7(D,q,x,y,s,{pose:'sentado',alt:0,punt:q==='gael'?38:15,tim:14,beto:17,iris:12,ojos:oj(q==='gael'?-.5:.4,q==='pulpo'?o.tim:{}),ojosB:oj(.3,o.beto)}) } },{luz:'luna',vela:0,velas:[[940,800,.55,1.7]],refleja:D=>{ traje7(D,'iris',-150,0,.7,{pose:'sentado',alt:0}); traje7(D,'gael',150,0,.75,{pose:'sentado',alt:0,punt:38}); traje7(D,'pulpo',60,4,.78,{pose:'sentado',alt:0,tim:14,beto:17}); traje7(D,'nico',-60,8,.78,{pose:'sentado',alt:0,punt:15}) },caja:[-330,-420,660,460]});
const c07_ninos=E=>espejos7({...E,quien:0,vela:1,refleja:D=>pub7(D,'nino',0,0,1.55,{farol:1,my:-.1}),velas:[[300,900,.5,1],[960,860,.6,1.1],[1620,900,.5,1]]});
const c07_nino=E=>espejos7({...E,cam:'pasillo',quien:0,vela:.8,gente:D=>{ c07_som(D,960,1330,4.4); pub7(D,'nino',960,1330,4.4,{farol:1,mx:0,my:-.05,lid:.05}) },velas:[[1150,1000,.7,1.3]]});
// el paso atrás, a ras de suelo
const c07_paso=(E,u)=>espejos7({...E,caz:1,nino:1,delante:0,gente:D=>{ const k=sv2((u-.35)/.42),s=2.5,x=900; c07_som(D,x,1030,s,90); traje7(D,'nico',x+46*k,1036-44*k,s*(1-.07*k),{punt:15,ojos:{animo:'susto'},pose:k>.02&&k<.98?'anda':'quieto',mira:0,f:k*Math.PI}); if(k>.9){ const q=c01((u-.77)/.6); D.brillo(el(1000,1030,80+220*q,12+20*q),'#e8dcc4',.35*(1-q),5) } },velas:[[1050,800,.5,1.3]]});
// la llama del niño, quieta
const c07_llama=E=>espejos7({...E,cam:'pasillo',quien:0,caz:1,vela:.9,gente:D=>{ pub7(D,'nino',960-44*3.1,1180,3.1,{farol:1,my:.5}) },velas:[[980,800,.9,1.4]]});
// desde el suelo, el mundo torcido
const c07_suelo=(E,u)=>porBoca(()=>{ C.save(); C.translate(960,540); C.rotate((-24+sn(.8)*1.5)*Math.PI/180); C.scale(1.32,1.32); C.translate(-960,-600); const v0=V; V=[v0[0]-400,v0[1]-400,v0[2]+800,v0[3]+800]; espejos7({...E,quien:0,caz:1,nino:0,n:3,gente:D=>{ filas7(D,{n:16,x0:300,x1:1650,y0:900,y1:980,s0:1.5,s1:1.9,farol:.6,luces:1,mira:[960,1200]}) }}); V=v0; C.restore() },24,{abre:sv2(u*1.3-.3)*(u>1&&u<1.16?.15:1)});
const c07_manzana=(D,t,z)=>{ const R='#b3261e',k=sv(t+.9,z+.25),b=Math.max(0,Math.sin(c01((tt-z-.25)/.5)*Math.PI)); escribe(D,210,190,84,'por aquí ya no cabe:',D.T,-2,t+.1,.5); D.clip('M200 240H1120V1000H200z',()=>traje7(D,'nico',640,1750,4.6,{punt:24,cab:4,ojos:{mx:li(.9,.5,k),my:0,animo:['normal','duda',b]}})); 
  D.g(`translate(${c07_n(li(1640,930,k)+b*150)} ${c07_n(690-b*60)}) rotate(${c07_n(li(20,-8,k)+b*40)}) scale(.9)`,()=>{ D.v('M0 -92Q-60 -140 -124 -96Q-170 -20 -116 74Q-70 140 0 112Q70 140 116 74Q170 -20 124 -96Q60 -140 0 -92z','#c98a7a',8,16,10); D.l('M0 -92Q0 -140 24 -172M8 -128q50 -44 84 -6q-44 28 -84 6',7); D.l('M0 112V250',12); }); escribe(D,1240,940,76,'ni de lado',R,-2,z+.5,.35) };
// Beto delante de todos. k: abre los tres tentáculos
const c07_delante=(E,k)=>c07_sala(E,D=>{ for(const [q,x,y,s] of[['iris',1500,960,1.25],['gael',1260,970,1.3]]){ c07_som(D,x,y,s); traje7(D,q,x,y,s,{pose:'encogido',punt:q==='gael'?38:0,iris:12,ojos:{animo:'susto',mx:-.8}}) } const x=880,y=1035,s=2.15,w=(a,b,i)=>[a+sn(1.4,i)*7,b+sn(1.9,i)*7]; c07_som(D,x,y,s,130); traje7(D,'pulpo',x,y,s,{tim:16,beto:Math.round(17+5*k),t1:w(li(-110,-236,k),li(-20,-262,k),1),t2:w(li(-90,-268,k),li(-4,-150,k),2),t3:w(li(-60,-240,k),0,3),ojos:{animo:'susto',mx:-.7},ojosB:{animo:'enfado',mx:0}}) },{publico:1,velas:[[880,760,.9,1.7]]});
// los demás, a rastras hacia la puerta; a Gael se lo llevan puesto
const c07_arrastran=(E,u)=>c07_sala(E,D=>{ const d=u*60; traje7(D,'iris',1230+d,985,1.2,{pose:'suelo',mira:1,f:u*4,cuelloA:-30,ojos:{mx:.8,animo:'susto'}}); traje7(D,'gael',890+d,1000,1.4,{pose:'tumbado',mira:-1,punt:38,ojos:{animo:'pena'}}); traje7(D,'nico',380+d,1020,1.7,{pose:'suelo',mira:1,f:u*4+2,punt:24,ojos:{animo:'aprieta'}}) },{velas:[[1100,820,.8,1.8]]});
// las dos bocas, de cerca
const c07_beto=(E,o)=>c07_sala(E,D=>{ const s=3.3; traje7(D,'pulpo',960,1180,s,{tim:16,beto:o.beto??40,t1:[-150,-5],t2:[-110,-3],t3:[-70,-3],ojos:{animo:'susto',mx:-.5,...o.t},ojosB:{...o.b}}) },{publico:1,velas:[[960,640,.8,1.5]]});
const c07_cuentan=()=>{ const D=c07_D(); C.fillStyle=grad(0,0,0,1080,[[0,'#232848'],[1,'#3a3054']]); C.fillRect(-200,-200,2320,1480); for(const x of[150,640,1290,1780]){ D.l(`M${x} -200V1300`,40); D.l(`M${x} -200V1300`,26,'#a8863a') } filas7(D,{n:70,x0:-60,x1:1980,y0:700,y1:1120,s0:1,s1:2.1,cuenta:1,farol:.6,luces:1,mira:[960,900]}); luz([[0,'#f6dcc8'],[.5,'#a88ea8'],[1,'#3c3564']],960,700,1150); for(const [x,y] of[[500,900],[980,940],[1450,900]])halo(x,y,380,'255,170,80',.2); motas(D,{}) };
// el Cazador, de rodillas ante la boca de la izquierda. k: baja · o.esc: ladea la cabeza
const c07_rodillas=(E,k,o)=>c07_sala(E,D=>{ const r=traje7(D,'pulpo',1120,1035,2.1,{tim:16,beto:39,ojos:{animo:'panico',mx:-.8,...o.tim},ojosB:{animo:'pena',mx:-.5},t1:[-120,-6],t2:[-90,-4],t3:[-60,-4]}); c07_som(D,660,1040,2.1,120); cazador7(D,660,1040,2.1,k<.5?{pose:'quieto',mira:1}:{pose:'rodillas',mira:1,cab:o.esc?-8:0,punta:[r.boca2[0]-60,r.boca2[1]+10],abs:1}) },{publico:1,velas:[[760,780,.9,1.7]]});
// el dedo que busca la boca
const c07_dedo=u=>bocaC7({quien:'beto',luz:'vela',punt:39,ojos:{animo:'susto',mx:-.5,my:.2},tiembla:.2,post:D=>{ const k=sv2(u/.9),q=sv2((u-.9)/1.3),x=li(-260,640,k)+q*250,y=li(980,620,k)-Math.sin(q*Math.PI)*36; D.g(`translate(${c07_n(x)} ${c07_n(y)}) rotate(${c07_n(-20+q*10)}) scale(1.25)`,()=>{ D.v('M-900 -130Q-520 -150 -360 -110L-330 150Q-560 190 -900 210z','#4a3a34',9,10,14); D.v('M-370 -120Q-300 -150 -180 -120Q-120 -96 -120 10Q-130 130 -220 150Q-320 160 -370 130z','#2c2430',9,16,14); D.v('M-190 -92Q-60 -84 10 -40Q34 -20 24 6Q8 26 -30 16Q-100 -6 -190 2z','#2c2430',9,8,8); for(let i=0;i<3;i++)D.v(`M${-180+i*6} ${8+i*42}Q${-90+i*4} ${4+i*40} ${-76-i*6} ${34+i*38}Q${-92-i*4} ${58+i*34} ${-190+i*4} ${46+i*36}z`,'#2c2430',8,6,6); D.l('M-130 -70q30 8 50 22M-340 -60Q-330 20 -344 90',4,'#6a5a78') }) }});
// la puerta del baño, abierta de par en par
const c07_bano=(D,t)=>{ const R='#b3261e',k=sv2(c01((tt-t-.9)/.5)); escribe(D,200,180,80,'nuestra casa, 7:40',D.T,-2,t+.1,.5); D.l('M260 900H1760M760 900V270H1240V900',9); D.f('M768 278H1232V892H768z','#d8ccb2'); D.l('M768 560H1232M820 560v330M900 560v330M980 560v330M1060 560v330M1140 560v330M768 640H1232M768 720H1232M768 800H1232',3); D.v('M1040 560V700Q1030 760 1090 770H1190Q1230 760 1220 690L1210 560z','#ece1c8',7,8,8); D.v('M1050 690H1226V716H1050z','#ece1c8',6,4,4); D.v('M1076 430H1210V560H1076z','#ece1c8',6,6,6);
  gen(D,'beto',930,886,1.5,{animo:'sonrie',mx:-.7,br:[[150,60,30],[80,50]]}); D.l('M870 606l40 -12',9); gen(D,'tim',470,892,1.62,{animo:'enfado',mx:.8,br:[[104,56],[40,56]]}); D.v(`M1240 270L${c07_n(li(790,1560,k))} ${c07_n(li(276,210,k))}V${c07_n(li(894,960,k))}L1240 900z`,'#b9ac96',9,8,8); D.k(li(830,1510,k),600,13); escribe(D,1330,800,70,'¡la puerta!',R,-4,t+1.2,.35) };
// aplauden… y se les va pasando
const c07_aplauden=k=>{ const D=c07_D(); C.fillStyle=grad(0,0,0,1080,[[0,'#232848'],[1,'#3a3054']]); C.fillRect(-200,-200,2320,1480); for(const x of[40,560,1390,1880]){ D.l(`M${x} -200V1300`,40); D.l(`M${x} -200V1300`,26,'#a8863a') } filas7(D,{n:64,x0:-60,x1:1980,y0:690,y1:1110,s0:1,s1:2,...(k?{aplaude:1}:{farol:.6,luces:1,mira:[960,1400]})}); luz([[0,'#f6dcc8'],[.5,'#a88ea8'],[1,'#3c3564']],960,700,1150); for(const [x,y] of[[420,900],[960,940],[1500,900]])halo(x,y,380,'255,170,80',.2); motas(D,{}) };
// él se levanta y se va con su farol; la gente, detrás
const c07_sevan=(E,u)=>c07_sala(E,D=>{ filas7(D,{n:26,x0:200+u*120,x1:1560+u*150,y0:840,y1:930,s0:1.05,s1:1.35,anda:1,dir:1,farol:.5,luces:1}); const x=1180+u*170; c07_som(D,x,985,1.75,90); cazador7(D,x,985,1.75,{pose:'anda',mira:1,f:u*5}); c07_som(D,420,1040,1.8,120); traje7(D,'pulpo',420,1040,1.8,{tim:16,beto:40,pose:'encogido',t1:[-170,-6],t2:[-128,-3],t3:[-84,-3],ojos:{animo:'llora',mx:.8}}) },{velas:[[1280+u*170,760,1,1.6]]});
