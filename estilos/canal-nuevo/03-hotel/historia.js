// EL ESTADO DEL HOTEL al EMPEZAR cada capítulo (m.E), los días y las etiquetas HABITACIONES · QUEJAS.
// Se usa hotel({...E, …}) y se cambia solo lo que cambia la historia; lo que cambia, se queda hasta el final del capítulo.
{ const b={hora:'noche',luz:'vestibulo',neon:1,llaves:40,quejas:0,percha:1,gorra:1,piedra:0,bus:0,buses:0,sabanas:0,arm:0}, f=o=>({...b,...o});
  window.HIST={ dias:[21,1,1,2,3,5,6,8,10,12,13,15,17,18,20,21,29,30,30],
    estado:{ 0:f({llaves:1,quejas:2,percha:0,gorra:0,piedra:1,sabanas:26,buses:4}), 1:f({percha:0}), 2:f({llaves:33,percha:0}), 3:f({hora:'dia',luz:'dia',llaves:31}), 4:f({hora:'dia',luz:'dia',llaves:29}), 5:f({llaves:26,quejas:1}), 6:f({llaves:25,quejas:1}), 7:f({hora:'dia',luz:'dia',llaves:20,quejas:1}), 8:f({hora:'tarde',llaves:16,quejas:1}),
      9:f({llaves:14,quejas:1,gorra:0,piedra:1}), 10:f({llaves:12,quejas:1,gorra:0,piedra:1}), 11:f({llaves:10,quejas:1,gorra:0,piedra:1,sabanas:4}), 12:f({llaves:7,quejas:1,gorra:0,piedra:1,sabanas:12}), 13:f({llaves:6,quejas:2,percha:0,gorra:0,piedra:1,arm:1,sabanas:14}), 14:f({llaves:4,quejas:2,percha:0,gorra:0,piedra:1,sabanas:20}), 15:f({hora:'tarde',llaves:4,quejas:2,percha:0,gorra:0,piedra:1,sabanas:24,buses:5}),
      16:f({llaves:0,quejas:2,percha:0,gorra:0,sabanas:40,buses:6}), 17:f({hora:'dia',luz:'dia',llaves:0,quejas:2,percha:0,gorra:0,sabanas:40,buses:6}), 18:f({hora:'dia',luz:'dia',llaves:40,quejas:2,percha:0,gorra:0,sabanas:40,buses:6}) },
    // R(t0,t1,'SITIO',habitaciones,quejas): las que no se pasan, no salen
    etiquetas(D,r,pin){ let x=1900; const p=(w,ic,n,v)=>{ if(v==null)return; x-=w+14; pin(x,w,ic,n,v) };
      p(272,(x,y)=>{ D.p(el(x,y,17,17),'#efe4c9',0); D.l(el(x,y,17,17),5,'#b3261e'); D.l(`M${x-7} ${y+7}L${x+8} ${y-8}M${x-3} ${y-9}q12 2 11 14`,3.4,'#b3261e') },'QUEJAS',r.la);
      p(r.ag>9?414:388,(x,y)=>{ D.l(`M${x} ${y-4}V${y+22}M${x} ${y+12}h9M${x} ${y+20}h11`,6); D.l(`M${x} ${y-2}V${y+21}`,3,'#c79a3e'); D.v(el(x,y-11,11,11),'#c79a3e',3.6,3,3); D.k(x,y-11,3.6,3.6) },'HABITACIONES',r.ag) } } }
