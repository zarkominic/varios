// 0 · Tres golpes: el gancho
capitulo(0, m=>{ const {P,en,tras,ini,fin,S,R}=m; const g=[fin(0)+.12,fin(0)+.47,fin(0)+.82], N={luz:'linterna',cielo:'luna',ceniza:1,gar:1,pala:null,latas:26,regla:1,rayas:1,mesaC:['radio','relojlata','cuaderno'],agua2:.85};
  const noche=(x,y,r)=>[[[[0,'#fff3d4'],[.3,'#e9c592'],[.62,'#6d5872'],[1,'#262343']],x,y,r]];
  const cuenta=(D,o={})=>{ const u=tt*1.6; esp(D,742,-8,2.33,{gira:Math.sin(u)*4,br:[[112,28],[-52+Math.sin(u)*9,32]],...o}) };
  P(0,()=>mundo({...N,luces:noche(760,-420,2700),gente:D=>cuenta(D)}),[-2150,-2560,5150],[-420,-1560,3000]);
  P(en(0,'y llevas un día entero'),()=>mundo({...N,foco:[700,-480,900],gente:D=>cuenta(D)}),[-130,-1010,1960],[60,-960,1680]);
  P(en(0,'Esta noche'),()=>mundo({...N,foco:[800,-640,560],gente:D=>cuenta(D)}),[470,-960,860],[560,-930,740]);
  P(g[0]-.3,u=>{ const q=tt>g[0]?1:0; return mundo({...N,foco:[960,-520,760],ruidoG:tt>g[0]&&(tt-g[0])%.35<.12?.7:0,tiembla:0,gente:D=>cap(D,820,-8,2.33,{susto:q,lid:q?.02:.4,mx:q?.95:-.5,my:q?0:-.4,gira:q?5:-3,br:[[104,28],[q?96:-40,28]]}),post:D=>ondas(D,1190,-440,g,-1)}) },[420,-960,1180],[560,-900,1040]);
  P(en(1,'Y detrás',-.12),()=>mundo({...N,foco:[1130,-460,900],gente:D=>cap(D,930,-8,2.33,{lid:.05,mx:.95,susto:1,gira:4,br:[[104,28],[8,34]]})}),[640,-900,1240],[1010,-880,1240]);
  P(en(1,'solo hay tierra'),()=>mundo({...N,foco:[1230,-440,1500],vec:0}),[1080,-880,1240],[1420,-1010,1500]);
  S(.05,'viento',{dur:3}); S(en(0,'contando las latas'),'golpecito'); S(en(0,'contando las latas',.55),'golpecito'); S(g[0],'golpes3',{n:3,lejos:.1,paso:.35}); S(en(1,'solo hay tierra'),'retumbo',{dur:1.4}); R(en(0,'y llevas'),en(0,'cuando sonaron'),'EL BÚNKER',56,26) });
