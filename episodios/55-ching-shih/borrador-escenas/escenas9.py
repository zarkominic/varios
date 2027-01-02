E = {}
E['cs-cierre'] = ('Cierre', '''// CS-CIERRE (frases 28–29), sin cartela; barra del año 1809 / 1801 / 1809 / 1810 / 1840. Seis planos:
// 1. la popa al atardecer (vuelve la miniatura): ella con el brazo extendido; Zhang Bao señala el horizonte en «navies»,
//    el grumete corre a avisar, en «Portugal's» asoma un bergantín por la derecha y en «closed in» ella BAJA EL BRAZO
//    DESPACIO y se queda mirando el horizonte;  2. (corte en el silencio tras «her.») el río de Cantón al atardecer: la
//    joven sale del salón del barco de flores con una vela, cruza la cubierta mientras el mercader sube por la pasarela
//    y el músico toca, y en «when to fight» enciende el farol;  3. la maqueta en corte: Atom entra, señala el casco en
//    «coast» y la bodega se llena de sacos y barriles que llegan de la costa; en «when to stop» la vela se pliega listón a
//    listón; «?» en «empire»;  4. el salón del virrey de cerca: Bai Ling lee el documento sellado, en «offered» ella
//    señala y en «deal» él le pasa el rollo por encima de la mesa; el escribiente levanta la vista;  5. la calle de
//    Cantón de noche: ella, mayor, sale de la casa de juego con un cofrecito, baja el escalón en «walked» y se aleja
//    por el empedrado mojado; en «ask you» se vuelve un instante;  6. la carta de cerca: Atom llega con la moneda que le
//    gira alrededor; la ficha imperial y la roja juntas en Cantón; en «surrendered» señala la imperial (se ilumina), en
//    «sailing» la roja salta; en «read you» la moneda se le guarda en la órbita y en «comments» mira a cámara y saluda.''', r'''
const a = (f) => en('acuerdas', f), b = (f) => en('pregunta', f);
const P2 = a(0.4236), P3 = a(0.8043), P4 = b(0.1515), P5 = b(0.4338), P6 = b(0.6476);
const orders = a(0.1416), navies = a(0.2099), empire = a(0.2592), portugal = a(0.3237), closed = a(0.3490), her = a(0.4059);
const she = a(0.4818), sinking = a(0.5412), anyone = a(0.6196), when1 = a(0.7183), fight = a(0.7524);
const coast = a(0.8472), work = a(0.8650), when2 = a(0.9459), stop = a(0.9649);
const so = b(0.0002), pirate = b(0.0622), empire2 = b(0.1078);
const defeat = b(0.2307), she2 = b(0.2927), deal = b(0.3384), refuse = b(0.3851);
const walked = b(0.4531), fortune = b(0.4988), askYou = b(0.5933);
const place = b(0.6886), surrendered = b(0.7619), kept = b(0.8299), sailing = b(0.8583), read = b(0.9067), comments = b(0.9484);
const ease = (u) => u * u * (3 - 2 * u);
const AT = T.AT;

// un cofrecito lacado (8 × 6) con su cantonera de latón, centrado en (x, y)
const cofre = (x, y) => { x = Math.round(x); y = Math.round(y);
  R.rect(x - 5, y - 4, x + 5, y + 3, hex('#140a06')); R.rect(x - 4, y - 3, x + 4, y + 2, hex('#7a1e16')); R.rect(x - 4, y - 3, x + 4, y - 3, hex('#b0402a'));
  R.rect(x - 4, y - 1, x + 4, y - 1, hex('#3a0c08')); R.pset(x, y, hex('#f0c860')); R.pset(x - 4, y + 2, hex('#c8963a')); R.pset(x + 4, y + 2, hex('#c8963a')); R.pset(x + 1, y - 3, hex('#ffd8b0')); };
// un rollo de papel atado con cinta roja, horizontal, centrado en (x, y)
const rollo = (x, y) => { x = Math.round(x); y = Math.round(y);
  R.rect(x - 10, y - 3, x + 10, y + 3, hex('#2a1c10')); R.rect(x - 9, y - 2, x + 9, y + 2, hex('#f0e6c8')); R.rect(x - 9, y - 2, x + 9, y - 2, hex('#fffaf0'));
  R.rect(x - 9, y + 2, x + 9, y + 2, hex('#c8b890')); R.rect(x - 1, y - 3, x + 1, y + 3, hex('#c02a2a')); R.pset(x + 2, y + 4, hex('#c02a2a')); R.pset(x - 2, y + 4, hex('#8a1a1a'));
  R.rect(x - 12, y - 2, x - 10, y + 2, hex('#6a4020')); R.rect(x + 10, y - 2, x + 12, y + 2, hex('#6a4020')); R.pset(x - 11, y - 1, hex('#c8963a')); R.pset(x + 11, y - 1, hex('#c8963a')); };

// 1 · la popa al atardecer: vuelve la miniatura y esta vez ella baja el brazo despacio
const p1 = (t) => {
  const o = { encuadre: 'popa', camara: 'general', hora: 'atardecer', bandera: 'roja', imperiales: true };
  T.junco(R, t, o);
  // el bergantín portugués asoma por el horizonte en «Portugal's» y se acerca despacio
  const vp = ease(tramo(t, portugal - 0.5, P2));
  if (vp > 0) T.c_barcoPortugues(R, Math.round(lerp(334, 232, vp)), 71, t, { escala: 0.2, dir: -1, lejos: true, luz: 'atardecer' });
  // el timonel en la caña
  R.actor(EL.pirata3CS, 93, 132, t, { dir: 1, sostiene: [110, 121 + (Math.sin(t * 0.9) > 0.7 ? 1 : 0)] });
  // ella: el brazo extendido hacia la flota; habla en «giving orders»; en «closed in» lo baja despacio y mira el horizonte
  const baja = ease(tramo(t, closed - 0.1, P2));
  const manoY = Math.round(lerp(104, 126, baja)), manoX = Math.round(lerp(170, 160, baja));
  R.actor(EL.chingCS, 140, 132, t, { dir: 1, sostiene: baja < 1 ? [manoX, manoY] : false, habla: t > orders - 0.2 && t < navies && Math.sin(t * 9) > 0 });
  // Zhang Bao a su lado: señala el horizonte en «navies», y en «closed in» se vuelve a mirarla
  R.actor(EL.zhangbaoCS, 166, 132, t, { dir: t > closed + 0.2 ? -1 : 1, dedo: t > navies && t < closed, sorpresa: t > navies && t < navies + 0.7 });
  // en la cubierta baja: un marinero adujando cabo; el grumete llega corriendo y señala en «Portugal's»
  const tira = Math.sin(t * 3.2) > 0;
  const rr = R.actor(EL.pirata2CS, 226, 150, t, { dir: t > portugal && t < closed + 0.4 ? 1 : -1, sostiene: t > portugal && t < closed + 0.4 ? false : [222, tira ? 140 : 143], sorpresa: t > portugal && t < portugal + 0.8 });
  for (let q = 0; q < 4; q++) R.disco(214, 149, 5 - q, hex(q % 2 ? '#a08050' : '#d8c090'));
  R.pset(214, 149, hex('#5a4028'));
  const g = tramo(t, navies - 0.3, empire + 0.5);
  R.actor(EL.ninoPirataCS, Math.round(lerp(330, 262, ease(g))), 150, t, { dir: -1, anda: g > 0 && g < 1, dedo: t > portugal - 0.1 && t < closed + 0.6, sorpresa: t > portugal - 0.1 && t < portugal + 0.6 });
  T.juncoDelante(R, t, o);
};

// 2 · el río de Cantón al atardecer: la joven enciende el farol en «when to fight»
const p2 = (t) => {
  const o = { encuadre: 'rio', camara: 'general', hora: 'atardecer' };
  T.canton(R, t, o);
  // el farol de pie que se encenderá (poste en x 184, brazo en y 108, farol colgado en x 190)
  const enc = tramo(t, fight - 0.1, fight + 0.3), lx = 190;
  R.rect(183, 108, 185, 150, hex('#2a140c')); R.linea(184, 108, 184, 150, hex('#6a3a20')); R.rect(180, 148, 188, 150, hex('#2a140c'));
  R.rect(183, 106, 194, 108, hex('#2a140c')); R.linea(184, 107, 193, 107, hex('#7a4a28')); R.linea(lx, 108, lx, 110, hex('#1a0e08'));
  if (enc > 0) for (let y = 98; y < 136; y++) for (let x = 172; x < 210; x++) { const d = Math.hypot(x - lx, (y - 117) * 1.2); if (d < 18 * enc && ((x + y) & 1) && d > 6) R.pset(x, y, hex(d < 11 ? '#f0b060' : '#c07040')); }
  R.rect(lx - 5, 110, lx + 5, 124, hex('#1a0e08')); R.rect(lx - 4, 111, lx + 4, 123, hex(enc > 0.5 ? '#ff7a3a' : '#a0302a'));
  R.rect(lx - 4, 114, lx + 4, 114, hex('#5a1410')); R.rect(lx - 4, 119, lx + 4, 119, hex('#5a1410'));
  if (enc > 0.5) { R.rect(lx - 2, 115, lx + 1, 118, hex('#ffe090')); R.pset(lx - 1, 116, hex('#ffffff')); }
  R.rect(lx - 3, 109, lx + 3, 110, hex('#c8963a')); R.rect(lx - 3, 124, lx + 3, 125, hex('#c8963a')); R.linea(lx, 126, lx, 129, hex('#c02a2a')); R.pset(lx - 1, 129, hex('#e04a3a'));
  // el mercader sube por la pasarela y saluda al músico
  const m = tramo(t, P2 + 0.3, anyone);
  const mx = lerp(10, 82, m), my = mx < 74 ? 164 - (mx - 14) * 14 / 60 : 150;
  R.actor(EL.mercaderCantonCS, Math.round(mx) - 7, Math.round(my), t, { dir: 1, anda: m > 0 && m < 1, sonrisa: m >= 1 });
  // el músico toca la pipa
  R.actor(EL.musicoCS, 104, 150, t, { dir: -1, habla: t > anyone && t < anyone + 1.2, sonrisa: t > fight });
  // la joven sale del salón con una vela, cruza la cubierta y enciende el farol
  const w = tramo(t, she, when1 - 0.2), sube = tramo(t, when1 - 0.1, fight - 0.1);
  const jx = Math.round(lerp(290, 194, ease(w))), fuera = t > she - 0.1;
  if (fuera) { const r = R.actor(EL.chingJovenCS, jx, 150, t, { dir: -1, anda: w > 0 && w < 1, sostiene: w >= 1 ? [Math.round(lerp(190, 191, sube)), Math.round(lerp(134, 126, sube))] : true, sonrisa: t > fight + 0.3 });
    if (r && r.mano) { const [vx, vy] = r.mano; R.rect(vx - 1, vy - 5, vx, vy, hex('#f0e6c8')); R.pset(vx, vy - 5, hex('#3a2a20'));
      const fl = Math.sin(t * 13) > 0 ? 1 : 0; R.pset(vx, vy - 6 - fl, hex('#ffd060')); R.pset(vx, vy - 7 - fl, hex('#fff4c0')); R.pset(vx - 1, vy - 6, hex('#ff9a30')); } }
  T.cantonDelante(R, t, o);
};

// 3 · la maqueta del junco en corte: la bodega se llena desde la costa y la vela se pliega en «when to stop»
const p3 = (t) => {
  const o = { encuadre: 'corte', camara: 'general', pliega: ease(tramo(t, when2 - 0.2, stop + 0.6)) };
  const r = T.junco(R, t, o);
  // sacos de arroz, barriles y fardos que caen en los compartimentos de la bodega en «work for her»
  const comp = [[126, 0], [154, 1], [182, 2], [210, 0], [238, 1]];
  comp.forEach(([cx, k], i) => { const u = tramo(t, work - 0.1 + i * 0.16, work + 0.25 + i * 0.16); if (u <= 0) return;
    const y = Math.round(lerp(104, 141, u * u)) - (u >= 1 && t < work + 0.45 + i * 0.16 ? 1 : 0);
    if (k === 0) { R.poligono([[cx - 6, y], [cx - 5, y - 8], [cx - 2, y - 10], [cx + 2, y - 10], [cx + 5, y - 8], [cx + 6, y]], hex('#3a2a18'));
      R.poligono([[cx - 5, y - 1], [cx - 4, y - 8], [cx - 1, y - 9], [cx + 2, y - 9], [cx + 4, y - 8], [cx + 5, y - 1]], hex('#d8c08a'));
      R.linea(cx - 4, y - 6, cx + 4, y - 6, hex('#8a6a3a')); R.pset(cx - 2, y - 8, hex('#f4e6c0')); R.pset(cx + 3, y - 3, hex('#a88a58')); R.pset(cx, y - 10, hex('#8a1a1a')); }
    else if (k === 1) { R.rect(cx - 5, y - 10, cx + 5, y, hex('#2a1408')); R.rect(cx - 4, y - 9, cx + 4, y - 1, hex('#9a5a2a'));
      R.rect(cx - 4, y - 8, cx + 4, y - 8, hex('#3a2010')); R.rect(cx - 4, y - 2, cx + 4, y - 2, hex('#3a2010')); R.linea(cx - 2, y - 7, cx - 2, y - 3, hex('#c88a4a')); }
    else { R.rect(cx - 6, y - 7, cx + 6, y, hex('#1a1a2a')); R.rect(cx - 5, y - 6, cx + 5, y - 1, hex('#4a6a9a')); R.linea(cx - 5, y - 4, cx + 5, y - 4, hex('#c8a040')); R.linea(cx, y - 6, cx, y - 1, hex('#c8a040')); R.pset(cx - 3, y - 6, hex('#8aaad0')); }
  });
  // Atom entra, señala el casco en «coast», mira cómo se pliega la vela y se pregunta en «empire»
  const e = ease(tramo(t, P3 + 0.1, coast - 0.1));
  const ax = Math.round(lerp(-24, 44, e));
  const ra = AT.atom(R, ax, 160, t, { s: 2, dir: 1, pose: e > 0 && e < 1 ? 'camina' : t > coast - 0.1 && t < when2 - 0.2 ? 'senala' : t > when2 && t < so ? 'brazos' : t > pirate ? 'piensa' : 'quieto',
    cara: t > empire2 ? 'sorpresa' : t > work + 0.5 && t < so ? 'sonrisa' : 'normal', habla: t > so && t < empire2 + 0.4 ? 0.6 : 0 });
  const q = tramo(t, empire2, empire2 + 0.3);
  if (q > 0) R.icono('?', Math.round(ra.centro[0] + 16), Math.round(ra.centro[1] - 22 - q * 6), hex('#ffe070'), hex('#1a1020'), 2);
  T.juncoDelante(R, t, o);
};

// 4 · el salón del virrey de cerca: el documento ya sellado; en «deal» Bai Ling le pasa el rollo
const p4 = (t) => {
  const o = { encuadre: 'salon', camara: 'cerca', sellos: 1 };
  const r = T.residencia(R, t, o);
  const sd = r.detrasMesa ?? 142;
  // el rollo va de la mano de él a la de ella entre «deal» y «refuse»
  const pasa = ease(tramo(t, deal, refuse));
  const rb = R.actor(EL.bailingCS, 180, sd, t, { dir: -1, habla: t < she2 && Math.sin(t * 8) > 0, sostiene: t > deal - 0.4 && pasa < 1 ? [174 - Math.round(pasa * 2), 132] : false, sonrisa: t > refuse + 0.2 });
  const rc = R.actor(EL.chingCS, 140, sd, t, { dir: 1, dedo: t > she2 && t < deal - 0.1, sostiene: t > deal + 0.3 ? (pasa < 1 ? [160, 132] : [158, 128]) : false, sonrisa: t > defeat && t < she2 || t > refuse });
  if (t > deal - 0.4) { const h0 = rb && rb.mano ? rb.mano : [172, 132], h1 = rc && rc.mano ? rc.mano : [160, 132];
    const x = pasa >= 1 && rc && rc.mano ? rc.mano[0] : lerp(h0[0] - 3, h1[0] + 3, pasa), y = pasa >= 1 && rc && rc.mano ? rc.mano[1] : lerp(h0[1], h1[1], pasa) - Math.sin(pasa * Math.PI) * 4;
    rollo(x, y); }
  // el escribiente, a un lado, escribe y levanta la vista en «deal»
  R.actor(EL.escribienteCS, 276, 164, t, { dir: -1, sostiene: t > deal && t < deal + 1.2 ? false : [272, 150 + (Math.sin(t * 6) > 0 ? 1 : 0)], sorpresa: t > deal && t < deal + 0.9 });
  T.residenciaDelante(R, t, o);
};

// 5 · la calle de Cantón de noche: ella, mayor, sale de la casa de juego con su cofrecito y se aleja
const p5 = (t) => {
  const o = { encuadre: 'calle', camara: 'general' };
  T.despues(R, t, o);
  // el portero de la casa de juego se inclina al verla salir
  R.actor(EL.guardiaCS, 104, 146, t, { dir: 1, sonrisa: t > walked, habla: t > walked && t < walked + 0.6 });
  // ella: baja el escalón en «walked», se aleja por el empedrado; en «ask you» se vuelve un instante
  const bj = tramo(t, walked, walked + 0.45), vuelve = t > askYou - 0.1 && t < askYou + 0.75;
  const w1 = tramo(t, walked + 0.45, askYou - 0.1), w2 = tramo(t, askYou + 0.75, P6 + 1);
  const cx = Math.round(bj < 1 ? lerp(134, 146, bj) : w1 < 1 ? lerp(146, 214, w1) : lerp(214, 236, w2));
  const cy = Math.round(lerp(140, 152, bj));
  const rc = R.actor(EL.chingMayorCS, cx, cy, t, { dir: vuelve ? -1 : 1, anda: (bj > 0 && bj < 1) || (w1 > 0 && w1 < 1) || (w2 > 0 && w2 < 1), sostiene: true, sonrisa: vuelve });
  if (rc && rc.mano) { cofre(rc.mano[0], rc.mano[1]); if (t > fortune && t < fortune + 0.5) { const g = hex('#fff4c0'); R.pset(rc.mano[0] + 1, rc.mano[1] - 7, g); R.pset(rc.mano[0], rc.mano[1] - 6, g); R.pset(rc.mano[0] + 2, rc.mano[1] - 6, g); R.pset(rc.mano[0] + 1, rc.mano[1] - 5, g); } }
  // un porteador con su pértiga y dos cestas cruza por delante, de derecha a izquierda
  const pw = tramo(t, P5, P6 + 0.6), px = Math.round(lerp(330, -24, pw));
  const rp = R.actor(EL.pescadorCS, px, 172, t, { dir: -1, anda: pw > 0 && pw < 1, sostiene: true });
  if (rp && rp.mano) { const [hx, hy] = rp.mano; const yb = Math.round(Math.sin(t * 10) > 0 ? 1 : 0);
    R.linea(hx - 14, hy - 4 + yb, hx + 14, hy - 4 - yb, hex('#2a1808')); R.linea(hx - 14, hy - 5 + yb, hx + 14, hy - 5 - yb, hex('#a07840'));
    for (const s of [-1, 1]) { const bx = hx + s * 13, by = hy - 4 - s * yb; R.linea(bx - 3, by, bx - 4, by + 7, hex('#5a4020')); R.linea(bx + 3, by, bx + 4, by + 7, hex('#5a4020'));
      R.rect(bx - 5, by + 7, bx + 5, by + 12, hex('#2a1a0a')); R.rect(bx - 4, by + 8, bx + 4, by + 11, hex('#b08a50')); R.linea(bx - 4, by + 9, bx + 4, by + 9, hex('#7a5a30')); R.pset(bx - 1, by + 7, hex('#8ac0d0')); R.pset(bx + 2, by + 7, hex('#c0d8e0')); } }
  T.despuesDelante(R, t, o);
};

// 6 · la carta de cerca: Atom con la moneda; la ficha imperial y la roja juntas en Cantón; mira a cámara y saluda
const p6 = (t) => {
  const o = { camara: 'cerca' };
  const r = T.carta(R, t, o);
  const sc = r.escala ? r.escala(58) * 2.3 : 1.4;
  const hi = t > surrendered && t < surrendered + 1.1, sa = tramo(t, sailing - 0.15, sailing + 0.7);
  T.c_ficha(R, 156, 60, t, { color: 'imperial', escala: sc, dir: 1, brillo: hi ? 1 : 0, salto: hi ? tramo(t, surrendered, surrendered + 0.6) : 0 });
  T.c_ficha(R, 186, 60, t, { color: 'roja', escala: sc, dir: -1, brillo: sa > 0 && sa < 1 ? 1 : 0, salto: sa > 0 && sa < 1 ? sa : 0 });
  // Atom llega, piensa, señala una y otra, se guarda la moneda en «read you» y en «comments» saluda a cámara
  const e = ease(tramo(t, P6 + 0.1, place - 0.1)), ax = Math.round(lerp(330, 232, e));
  const guarda = ease(tramo(t, read - 0.2, comments - 0.1));
  const ang = (t - P6) * 3.2, rx = lerp(32, 13, guarda), ry = lerp(11, 4, guarda), cy = lerp(127, 135, guarda);
  const pos = (aa) => [ax + Math.cos(aa) * rx, cy + Math.sin(aa) * ry - Math.cos(aa) * rx * 0.25];
  const [mx, my] = pos(ang), detras = Math.sin(ang) < 0, dentro = guarda >= 1;
  if (!dentro) for (let q = 1; q < 9; q++) { const [px, py] = pos(ang - q * 0.12); R.pset(Math.round(px), Math.round(py), q < 4 ? hex('#fff0c0') : hex('#a08860')); }
  if (!dentro && detras) T.c_gagCS(R, mx, my, t, { tipo: 'moneda', gira: true, escala: lerp(1.7, 0.8, guarda) });
  const pose = e > 0 && e < 1 ? 'camina' : t > comments - 0.1 ? 'saluda' : (t > surrendered - 0.1 && t < surrendered + 1.1) || (t > kept && t < sailing + 0.8) ? 'senala' : t > place ? 'piensa' : 'quieto';
  AT.atom(R, ax, 150, t, { s: 1.5, dir: t > comments - 0.1 ? 1 : -1, pose, cara: t > comments - 0.1 ? 'sonrisa' : t > read ? 'guino' : hi ? 'sorpresa' : 'normal', extra: dentro, habla: t > place - 0.4 && t < read && Math.sin(t * 7) > 0 ? 0.6 : 0 });
  if (!dentro && !detras) T.c_gagCS(R, mx, my, t, { tipo: 'moneda', gira: true, escala: lerp(1.7, 0.8, guarda) });
  T.cartaDelante(R, t, o);
};

const efectos = [[0.3, 'ola'], [navies - 0.2, 'pasos'], [closed, 'viento'], [she, 'pasos'], [fight, 'flash'], [work, 'golpecito'], [work + 0.5, 'golpecito'],
  [when2, 'papel'], [empire2, 'pop'], [deal, 'papel'], [walked, 'pasos'], [askYou, 'toc'], [surrendered, 'toc'], [sailing, 'toc'], [comments, 'brillo']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6]], { efectos, año: (t) => t < P2 ? 1809 : t < P3 ? 1801 : t < P4 ? 1809 : t < P5 ? 1810 : 1840 });
''')
