// 0 · La cara prestada (el gancho)
capitulo(0, m=>{ const {P,E,en,tras,ini,fin,S,R}=m, RO={ropa:E.ropa,sucio:E.sucio};
  const F1={pose:'arriba',ojos:1};
  const K=(o={})=>cocinaN({cam:'suelo',hora:'noche',hueco:0,...RO,fermin:F1,...o});
  const CO=(o={})=>corte({...E.mundo,cielo:'luna',luz:'nada',hondo:0,...o});
  // ── p0 · lo que hay en tu cocina
  // la primera imagen: tú, aliviado, y detrás de tu hombro, a oscuras, la cara de la portada. Tú no la has visto; el que mira, sí
  P(0,()=>c00_tunel(tt),[255,60,1330],[345,105,1185]); S(.02,'boom',{g:.45}); S(.22,'pala'); S(.9,'respira',{dur:.7,g:.5});
  { const t=en(0,'sacar a tu',-.05); P(t,()=>c00_saca(tt-t),[250,150,1460],[330,130,1380]); S(t+.1,'roce',{dur:.9}) }
  { const t=en(0,'y en doce',-.05); P(t,()=>patio({est:0,som:1500-(tt-t)*90}),[620,40,1300],[720,70,1100]); S(t+.2,'pasos',{g:.5}) }
  { const t=en(0,'Ahora duerme',-.05); P(t,()=>K({cap:{ojos:1},llama:.8}),[70,130,1800],[230,230,1560]) }
  { const t=en(0,'y desde debajo',-.05); P(t,()=>CO({cocina:c00_dos,veladas:{cocina:1},post:D=>c00_ondas(D,tt-t)}),[-5350,-3080,3100],[-5350,-760,3100]); S(t+.2,'retumbo',{dur:1.7,g:.5}) }
  // él tieso, con los ojos abiertos, y tú detrás, que en «no es él» te acabas de enterar
  { const t=en(0,'te está avisando',-.05), z=en(0,'ese no es él',0); P(t,()=>c00_velatorio(tt-z),[690,165,1230],[720,200,1150]); S(z+.05,'latido',{n:2}) }
  // ── el silencio: tres golpes por debajo, y nada más se mueve
  { const t=fin(0,.03), g=[0,1,2].map(i=>t+.3+i*.34); P(t,()=>c00_golpes(g),[790,480,1040],[790,480,1040]); S(g[0],'golpes3',{n:3,paso:.34,lejos:.12}); g.forEach(x=>S(x,'retumbo',{dur:.35,g:.6})) }
  // ── p1 · cada noche
  { const t=en(1,'En tu calle',-.04); P(t,()=>CO({cocina:1,cuarto:1,veladas:{cocina:1,cuarto:1}}),[-6500,-7150,17000],[-6100,-6300,14800]); S(t+.2,'viento',{dur:1.3,g:.5}); R(t+.15,en(1,'con su cara',-.2),'TU CALLE',10) }
  { const t=en(1,'se llevan abajo',-.05), z=en(1,'y otro sube',-.05); P(t,()=>c00_cambio(CO,t,z,m.FIN),[7790,-2050,1360],[7790,-1480,1360]); S(t+.1,'roce',{dur:1}); S(t+.6,'tierra',{dur:.9,g:.7}) }
  { const t=en(1,'y otro sube',-.05); P(t,()=>c00_sube(CO,tt-t),[7840,-1380,1300],[7840,-1950,1300]); S(t+.1,'tierra',{dur:.7,g:.6}) }
  { const t=en(1,'con su cara',-.08), z=en(1,'puesta',0); P(t,()=>c00_puesta(tt-t,tt-z),[250,150,1420],[560,400,800]); S(t,'boom',{g:.6}); S(z+.45,'latido',{n:2}) }
});
// ═══ LO SUYO ═══
// su cara tiesa, con los ojos abiertos, llenando el cuadro; tú, detrás, que te acabas de enterar (t: segundos desde «ese no es él»)
function c00_velatorio(t){ const k=sv2(c01((t-.02)/.2)); cocinaN({cam:'suelo',hora:'noche',hueco:0,cap:0,fermin:0,llama:0,primer:0,foco:[1080,640,760,'#c3d2ff',1],gente:D=>{
    cap(D,li(1100,1090,k),1270,3.7,{busto:1,ropa:'camisa',sucio:.4,lid:li(.14,0,k),susto:k>.5,mx:li(.45,.6,k),my:li(.6,.78,k),cab:0,br:[[104,28],[76,28]]});
    D.brillo(el(1000,1060,1200,80),'#170b2b',.55); D.v('M900 905Q990 800 1300 826Q1690 806 1790 900Q1830 1010 1740 1050Q1360 1080 1010 1050Q880 1010 900 905z','#8d8494',8,14,12);
    D.g('translate(300 800) rotate(86)',()=>fal(D,'fermin',0,0,5,{busto:1,sombrero:1,somA:-3,hueco:.45,lid:0,mx:0,my:0,sonrie:0,br:[null,null]}));
    D.g('translate(195 60)',()=>{ D.v('M-300 330Q200 270 520 310Q740 350 840 480Q900 700 870 1000Q840 1120 -300 1120z','#3f7a6c',9,20,14); D.v('M716 330Q840 400 870 520Q925 740 890 1010L820 1030Q855 740 800 545Q764 430 666 368z','#a9c4b0',7,8,6); D.l('M300 340Q420 600 360 1040M560 345Q690 580 640 1040',4.5,'#2b5a50') }) } }) }
// ya está, ya lo tienes: tú delante, con los ojos cerrados de puro alivio, y por encima de tu hombro lo que has sacado, que no los cierra
function c00_tunel(u){ const k=sv2(c01((u-.6)/.35)), p=sv2(c01((u-.02)/.2)), X=1235, Y=1425, s=4.8; boca({cap:0,marcos:3,cerca:.2,f:0,lx:640,ly:640,lr:1750,gente:D=>{ D.brillo('M-200 -200H2120V1280H-200z','#0b0812',.62);
    fal(D,'fermin',X,Y,s,{busto:1,hueco:1,respira:0,lid:0,mx:0,my:0,gira:3,sonrie:0,carbon:1,br:[[104,28],[76,28]]}); D.brillo('M-200 -200H2120V1280H-200z','#120c20',.24);
    luz([[0,'#ffb060',.34],[1,'#ffb060',0]],X-40,Y-170*s,330,'screen');
    D.g(`translate(${400-8*p} ${640+90*p}) rotate(${-95+3*p})`,()=>{ D.l('M-520 0H330',40); D.l('M-520 0H330',26,'#a8743f'); D.v('M320 -66H470L566 0L470 66H320z','#8d938f',10,14,14); D.l('M344 0H470',6,'#6b7270') })
    cap(D,650,1465+6*sn(2.2),4.2,{busto:1,ropa:'camiseta',sucio:1,lid:li(.2,1,k),mx:-.1,my:.1,gira:-4-3*k,br:[[104,28],[76,28]]}); }}) }
// tiras de él, tierra arriba
function c00_saca(u){ boca({cap:0,marcos:2,cerca:.2,f:0,gente:D=>{ gateaV(D,'fermin',1410-80*u,868,2.33,{f:u*80/28.7+1,mira:-1,carbon:1,lid:.6}); gateaC(D,850-90*u,872,2.33,{f:u*90/33,mira:-1,ropa:'camiseta',sucio:1,lid:.2}) }}) }
// los dos acostados, en el corte: tú a la izquierda, como en el plano de antes
const c00_dos=D=>{ tumba(D,'capitan',-4700,-1424,2.33,{pose:'arriba',ojos:1,ropa:'camisa',sucio:.4}); D.g('translate(-7520 0) scale(-1 1)',()=>tumba(D,'fermin',-3760,-1424,2.33,{pose:'arriba',ojos:1,sombrero:1,respira:0,hueco:0})) };
// tres golpes desde abajo: la imagen quieta; solo saltan el polvo, el reloj y la luz
function c00_golpes(g){ let h=0,q=0; for(const t of g){ const d=tt-t; if(d>=0&&d<.3){ h=Math.max(h,Math.sin(c01(d/.16)*3.14)); q=Math.max(q,Math.exp(-d*11)) } }
  cocinaN({cam:'suelo',hora:'noche',hueco:0,ropa:'camisa',sucio:.4,llama:.8,cap:{ojos:1},fermin:{pose:'arriba',ojos:1},reloj:[3,10],relojX:1150,relojY:1050-26*h,golpes:g,golpesX:985,golpesY:1010,golpesE:1.6,post:D=>{ D.brillo(el(985,1010,560,120),'#ffd98a',.34*q); D.brillo(el(985,1010,240,52),'#fff0c4',.5*q); const r=rnd(8); for(const t of g){ const d=tt-t; if(d>0&&d<.5)for(let i=0;i<34;i++){ const x=985+(r()-.5)*1300,v=70+r()*190; D.k(x,1000+r()*60-v*d*3.2+640*d*d,3+r()*3,3+r()*3,'#f0dcb4') } } }}) }
// se llevan al que duerme solo: baja él, con su manta, por la tierra
const c00_X=8430, c00_Y=-1436;
function c00_ent(D,y,k,fn){ C.save(); C.beginPath(); C.rect(-9000,-4000,20000,9000); C.clip(); D.g(`translate(${c00_X} ${y})`,fn); C.restore() }
function c00_cambio(CO,t,z){ const u=tt-t,k=sv2(c01((u-.45)/1.4)),y=c00_Y+760*k; CO({cosas:0,colchones:0,veladas:{cuarto:1},linternas:[[8900,-1560,1500,'255,196,128',.75]],post:D=>{ D.brillo(el(c00_X,c00_Y+6,330,20),'#170b2b',.6);
    const L=9; for(let i=1;i<=L;i++){ const q=y-i*62; if(q>c00_Y+20)D.brillo(`M${c00_X-250+i*8} ${q}q250 ${26} ${500-i*16} 0`,'#a98a86',.34*(1-i/(L+1)),9) }
    c00_ent(D,y,k,()=>D.g(`rotate(${3*Math.sin(u*2.4)*k})`,()=>tumba(D,'pocero',0,0,2.33,{pose:'lado',ojos:0,manta:'#8c4438',almohada:'#d9d2bd'}))); D.brillo('M-9000 -1330H20000V600H-9000z','#0b0812',.34*k) }}) }
function c00_sube(CO,u){ const k=sv2(c01(u/.95)),y=li(c00_Y+620,c00_Y,k); CO({cosas:0,colchones:0,veladas:{cuarto:1},linternas:[[8900,-1560,1500,'255,196,128',.75]],post:D=>{ for(let i=1;i<=9;i++){ const q=y+20+i*62; if(q<c00_Y+760)D.brillo(`M${c00_X-240+i*8} ${q}q240 -24 ${480-i*16} 0`,'#a98a86',.3*(1-i/10),9) } c00_ent(D,y,k,()=>tumba(D,'pocero',0,0,2.33,{falso:1,pose:'arriba',ojos:sv2(c01((u-.9)/.12)),respira:0,hueco:0,manta:'#8c4438'})) }}) }
// con su cara puesta: él, de frente, llenando el cuadro; dos agujeros y algo que mira desde dentro
function c00_puesta(u,z){ cocinaN({cam:'puerta',hora:'oscuro',hueco:1,ropa:'camisa',sucio:.4,llama:0,fermin:0,silla:0,post:D=>{ D.brillo('M-200 -200H2120V1300H-200z','#0b0812',.4);
    fal(D,'fermin',960,1900,6.4,{busto:1,hueco:1,respira:0,lid:0,mx:li(-.6,0,sv2(c01((u-.55)/.1))),my:.1,gira:0,sonrie:sv2(c01((z-.5)/.35)),carbon:1,br:[[64,24],[104,28]]});
    const f=1+.03*sn(7.3)+.02*sn(13.1,1); luz([[0,'#fff0d2'],[.3,'#d9a684'],[.62,'#5e4c72'],[1,'#15122a']],960,760,980*f) }}) }
// lo que sube desde muy abajo: solo el golpe, dibujado en la tierra
function c00_ondas(D,u){ for(let i=0;i<6;i++){ const q=(u-.1-i*.26)/1.5; if(q<=0||q>=1)continue; const r=260+q*1500; C.save(); C.globalAlpha=Math.sin(Math.PI*q)*.55; D.l(`M${-3800-r} ${900-r*.1}Q-3800 ${900-r*1.25} ${-3800+r} ${900-r*.1}`,22-q*10,'#e8b36a'); C.restore() } }
