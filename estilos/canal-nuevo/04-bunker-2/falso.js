// EL FALSO FERMÍN, busto de frente, en tres versiones (A sin terminar · B la cara prestada · C la boca). o.lav 0–1: cuánto carbón se ha llevado la lluvia
const HOL='#1c1715';
const hollin=(D,a)=>{ if(a<.02)return; D.clip('M-30 -214Q-36 -258 0 -260Q36 -258 30 -214Q30 -188 0 -186Q-30 -188 -30 -214z',()=>{ D.brillo('M-40 -266H40V-180H-40z','#2a211d',.66*a); const r=rnd(29); for(let i=0;i<26;i++)D.brillo(el(-32+r()*64,-258+r()*70,3+r()*10,2+r()*6),HOL,.34*a) }) };
const chorros=(D,k)=>{ if(k<.02)return; const r=rnd(61); D.clip('M-30 -214Q-36 -258 0 -260Q36 -258 30 -214Q30 -188 0 -186Q-30 -188 -30 -214z',()=>{ for(let i=0;i<8;i++){ const x=-29+r()*58,y=-262+r()*24,h=14+r()*r()*62; D.brillo(`M${x} ${y}q${r()*5-2.5} ${h*.5} ${r()*4-2} ${h}`,HOL,.3*k+.3*r(),.8+r()*2.4) } for(const q of[-1,1])D.brillo(el(q*30,-196,9,12),HOL,.45*k); D.brillo(el(0,-184,30,5),HOL,.5*k) }) };
const cuerpoF=D=>{ D.v('M-46 -90Q-62 -130 -44 -186Q-20 -204 0 -204Q20 -204 44 -186Q62 -130 46 -90Q20 -80 0 -80Q-20 -80 -46 -90z','#b7ae98',6.5,14,8); D.v('M-46 -88Q-62 -130 -44 -188L-20 -200Q-6 -150 -10 -82Q-30 -80 -46 -88zM46 -88Q62 -130 44 -188L20 -200Q6 -150 10 -82Q30 -80 46 -88z','#5d6543',5.5,9,6); for(const y of[-178,-152,-126])D.k(0,y,2.8,2.8); const r=rnd(29); for(let i=0;i<14;i++)D.brillo(el(-46+r()*92,-188+r()*90,5+r()*10,3+r()*7),HOL,.4) };
const cabeza=(D,c)=>D.v('M-30 -214Q-36 -258 0 -260Q36 -258 30 -214Q30 -188 0 -186Q-30 -188 -30 -214z',c,6.2,8,3);
const orejas=(D,c)=>{ for(const q of[-1,1])D.v(el(q*33,-220,6,9),c,4.2,2,2) };
const patillas=D=>{ for(const q of[-1,1])D.v(`M${q*28} -240Q${q*40} -224 ${q*32} -204Q${q*24} -208 ${q*24} -226z`,'#e6e0d2',4,3,3) };
const bigote=(D,a=0,dy=0)=>D.g(`translate(0 ${dy}) rotate(${a} 0 -196)`,()=>{ D.v('M-2 -202Q-18 -212 -36 -200Q-50 -194 -58 -182Q-40 -186 -32 -180Q-16 -188 0 -190Q16 -188 32 -180Q40 -186 58 -182Q50 -194 36 -200Q18 -212 2 -202z','#efe9da',5,5,4); D.l('M-14 -204q-10 6 -18 15M14 -204q10 6 18 15M-36 -196q-6 4 -10 9M36 -196q6 4 10 9',2,'#b9b09a') });
const nariz=(D,c)=>D.v('M0 -232Q10 -226 14 -212Q14 -200 0 -199Q-14 -200 -14 -212Q-10 -226 0 -232z',c,4.5,5,3);
const cejas=D=>{ for(const q of[-1,1])D.l(`M${q*4} -241q${q*8} -5 ${q*18} 1`,7,'#e6e0d2') };
// ojo que no parpadea nunca
const fijo=(D,x,y,r,mx=0,my=0)=>{ D.k(x,y,r,r*.92,'#efe4c9'); D.k(x+mx*r*.5,y+my*r*.4,r*.2,r*.22); D.l(el(x,y,r,r*.92),2.4) };
const FALSO={
  A(D,l){ const P=l>.5?'#d8c9b4':'#cf9d7a'; cabeza(D,P); patillas(D);
    if(l<.5){ orejas(D,P); for(const q of[-1,1])fijo(D,q*13,-229,7.4,0,.1); cejas(D); hollin(D,1); for(const q of[-1,1])fijo(D,q*13,-229,7.4,0,.1); bigote(D); nariz(D,'#7a4a36'); return }
    // barro liso: los huecos de los ojos marcados con el pulgar, un bulto por nariz y ni rastro de boca
    for(const q of[-1,1]){ D.brillo(el(q*13,-228,11,8.5),'#5a4032',.34); D.brillo(el(q*13,-226.5,8,5.5),'#3a2820',.32); D.l(`M${q*13-9} ${-231}q9 -7 18 0`,2.2,'#7d6552'); D.l(`M${q*13-7} -222q7 3 14 0`,1.4,'#a08a74') }
    D.brillo(el(2,-211,9,12),'#5a4032',.2); D.brillo('M-8 -205q9 6 18 0q-9 3 -18 0z','#5a4032',.4); D.l('M-26 -246q8 -7 18 -8M-24 -240q6 -4 12 -5M12 -252q8 2 13 8M20 -204q5 -5 7 -12M-26 -206q2 6 7 10M-3 -250q5 -2 9 0',1.6,'#a08a74'); chorros(D,.8); D.g('translate(20 9) rotate(38 0 -196) scale(.86)',()=>bigote(D)) },
  B(D,l){ const P='#cf9d7a';
    if(l<.5){ cabeza(D,P); orejas(D,P); patillas(D); for(const q of[-1,1]){ D.k(q*13,-229,8.6,7.4,'#120c10'); D.k(q*13+3,-227,2.6,2.6,'#e9dcae') } cejas(D); hollin(D,.92); for(const q of[-1,1]){ D.k(q*13+3,-227,3,3,'#f0e2ae'); D.k(q*13+3,-227,1.2,1.2) } bigote(D); nariz(D,'#8a5440'); return }
    cabeza(D,'#1d151b'); D.brillo('M-20 -252q14 -8 30 -4',"#6b5a66",.5,2.4); const mira=(x,y,r)=>{ D.k(x,y,r*1.5,r*1.4,'#4a3a22'); D.k(x,y,r,r,'#f0e2ae'); D.k(x+r*.15,y,r*.32,r*.5,'#0d090c') }; mira(-13,-243,4.4); mira(9,-246,3.8);   // lo que mira desde detrás
    D.g('translate(8 25) rotate(12 0 -220)',()=>{ C.save(); const p=new Path2D(TODO); for(const q of[-1,1])p.addPath(P2(el(q*13,-229,8.6,7.2))); C.clip(p,'evenodd'); D.v('M-30 -214Q-37 -246 -24 -250Q-12 -240 -2 -249Q12 -238 22 -248Q36 -242 30 -214Q29 -190 6 -184Q2 -190 -4 -185Q-29 -190 -30 -214z',P,5.4,8,3); D.l('M-24 -240q4 5 3 10M22 -240q-4 5 -2 10M-28 -206q8 2 10 9M27 -208q-8 3 -9 10',2,'#8f6248'); chorros(D,.6); nariz(D,'#b8704f'); C.restore(); for(const q of[-1,1])D.l(el(q*13,-229,8.6,7.2),2.8); bigote(D,-3) }) },
  C(D,l){ const P=l>.5?'#d9b79c':'#cf9d7a'; cabeza(D,P); orejas(D,P); patillas(D); const oj=()=>{ for(const q of[-1,1]){ D.k(q*13,-230,l>.5?6.6:5.6,l>.5?6.6:5,'#0d090c'); D.k(q*13-2,-232,1.5,1.5,'#efe4c9') } }; oj(); cejas(D);
    if(l<.5){ hollin(D,1); oj(); bigote(D); nariz(D,'#7a4a36'); return }
    D.v('M-32 -214Q0 -196 32 -214Q30 -184 0 -180Q-30 -184 -32 -214z','#2a1016',4.6,4,4); D.clip('M-32 -214Q0 -196 32 -214Q30 -184 0 -180Q-30 -184 -32 -214z',()=>{ for(let i=0;i<13;i++){ const x=-30+i*5,y=-214+18*Math.sqrt(Math.max(0,1-((x+2.4)/33)**2))*.94; D.p(rr(x-.2,y-10,4.7,15,1.6),'#e9dfc2',1.3); D.p(rr(x+1.6,-189+Math.abs(x)*-.22,4.4,16,1.6),'#dccfae',1.3) } }); chorros(D,.8); bigote(D,0,-11); D.g('translate(0 -9)',()=>nariz(D,'#b8704f')) } };
function falso(D,v,l,o={}){ cuerpoF(D); D.g(`rotate(${o.gira??0} 0 -200)`,()=>{ FALSO[v](D,l); if(!o.sinSom)sombrero(D,0,-257,.62,{a:o.somA??0}) }) }
