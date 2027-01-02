// EL ESTADO AL EMPEZAR cada capítulo (m.E), los días y las etiquetas ARRIBA · ABAJO.
// m.E: hora y cielo del capítulo, la ropa del capitán (ropa, sucio), si Fermín enseña los huecos (hueco) y el mundo de fuera para corte({...E.mundo, …}).
{ const T={pala:null,pala2:0,regla:1,ceniza:0,gar:3,rama:1,agua2:.35,acostado:1,rota:1,partidas:1,cielo:'limpio',luz:'dia',valla:1,tierraC:1,bloque:1,apart:180,cama:'rota',rayas:14,latas:0,tun:4,punt:4,vec:1,hueco:1,vela:0,mesaC:['radio','termo'],hondo:0,tubo:0,tablasA:0,sellado:0};
  const b={ropa:'camisa',sucio:.4,hueco:1}, f=(o,m={})=>({...b,...o,mundo:{...T,...m}}), U={ropa:'uniforme',sucio:.3};
  window.HIST={ dias:[15,14,15,15,16,17,18,19,20,21,22,23,24,24,24,24,25,30],
    estado:{ 0:f({hora:'noche',hueco:1},{cielo:'noche',luz:'nada'}), 1:f({hora:'tarde',ropa:'camiseta',sucio:1,hueco:0},{cielo:'tarde'}), 2:f({hora:'dia',hueco:0}), 3:f({hora:'noche',hueco:0},{cielo:'luna',luz:'nada'}), 4:f({hora:'manana',hueco:.6}), 5:f({hora:'noche',hueco:.8},{cielo:'luna',luz:'nada'}),
      6:f({hora:'dia'}), 7:f({hora:'manana'}), 8:f({...U,hora:'manana'}), 9:f({...U,hora:'dia'}), 10:f({...U,hora:'dia'},{hondo:0}), 11:f({...U,hora:'dia'},{hondo:.5,tablasA:0}), 12:f({...U,hora:'dia',sucio:.5},{hondo:.5,tubo:1,tablasA:1}), 13:f({...U,hora:'nada',sucio:.7},{hondo:1,tubo:1,tablasA:1}),
      14:f({...U,hora:'dia',sucio:.8},{hondo:1,tubo:1,tablasA:1}), 15:f({...U,hora:'gris',sucio:.8},{cielo:'lluvia',hondo:1,tubo:1,tablasA:1}), 16:f({hora:'dia',sucio:.2},{hondo:1,tablasA:1}), 17:f({...U,hora:'dia',sucio:0},{hondo:1,sellado:1}) },
    // R(t0,t1,'SITIO',arriba,abajo): la que no se pasa, no sale. ABAJO no se estrena hasta el 3.
    etiquetas(D,r,pin){ let x=1900; const p=(w,ic,n,v)=>{ if(v==null)return; x-=w+14; pin(x,w,ic,n,v) }, gente=(x,y,c)=>{ D.v(`M${x-15} ${y+22}q0 -28 15 -28t15 28z`,c,3.6,4,3); D.v(el(x,y-15,9.5,10),'#cf9d7a',3.6,2.5,2) };
      p(272,(x,y)=>{ gente(x,y-3,'#4a3f52'); D.l(`M${x-20} ${y+26}h40`,5,'#7a4a2c'); D.l(`M${x-9} ${y-19}q4 3 8 0M${x+2} ${y-19}q4 3 8 0`,2.4) },'ABAJO',r.la);
      p(290,(x,y)=>{ gente(x,y,'#5d6543'); D.k(x-3.5,y-15,1.6,1.8); D.k(x+4,y-15,1.6,1.8) },'ARRIBA',r.ag) } } }
