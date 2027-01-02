E = {}
E['aa-nazca'] = ('Las líneas de Nazca', '''// AA-NAZCA (frases 13–15), sin cartela. Once planos:
// 1. 1968, dentro de la avioneta: von Däniken, pasajero, hace una foto (flash) y en «straight lines» señala el parabrisas;
// 2. la ventanilla y el ala: el colibrí enorme abajo; él saca la foto y en «hummingbird» lo señala con el dedo;
// 3. corte en «a spider»: la pampa desde el aire con la araña; él sube a la loma, pasa la avioneta en «from the air»,
//    apunta en su libreta y en «airfield» señala la recta larga: sale su idea en un bocadillo de sueño (una pista);
// 4. «The German Maria Reiche»: su casita-estudio al atardecer; levanta la vista del plano y en «measuring» tira de la
//    cinta métrica del carrete y la estira hacia la derecha;
// 5. corte en «tape»: a ras de suelo; Reiche con la cinta, en «sweeping» coge la escoba y barre la línea; Atom entra con
//    su escobita a ayudar y su raya acaba en una espiral alrededor de sus pies (GAG 4); ella se ríe;
// 6. corte en «The ground»: la mesa de Reiche desde arriba, con el libro de von Däniken al lado: su mano dibuja a lápiz
//    la respuesta: el suelo blando y una nave hundida y torcida, atascada en «stuck»;
// 7. corte en «And notice»: el estudio (pausa); la maqueta pasa del arbolito a la esfera; Atom, tras una bandeja de arena
//    clara con piedras oscuras, aletea en «fly» (no hace falta volar) y con un rastrillo aparta las piedras: raya pálida;
// 8. corte en «with lighter ground»: las piedras de cerca al atardecer; Atom levanta una piedra (debajo, tierra clara),
//    la echa al caballón y en «move the stones aside» rastrilla: la franja pálida avanza hasta sus pies;
// 9. corte en «and with stakes»: cenital: la gente nazca con estacas y cuerda traza el mono; en «seeing it whole» la
//    cámara sube hasta que se ve el mono entero;
// 10. corte en «The Nazca people»: la aldea, hace unos dos mil años: vuelven dos con las estacas y la cuerda; una sale
//    de la ramada a saludarlos;
// 11. corte en «where it almost never rains»: bajo la ramada del telar, la tejedora teje y mira el cielo seco; en «the
//    lines are still there» brilla la raya del cerro y el colibrí de la vasija.''', r'''
const a = (f) => en('nazca', f), b = (f) => en('reiche', f), c = (f) => en('fijate', f);
const P2 = a(0.3383), P3 = a(0.6192), P4 = b(0), P5 = b(0.2732), P6 = b(0.6294), P7 = c(0), P8 = c(0.2191), P9 = c(0.4632), P10 = c(0.7047), P11 = c(0.8640);
const ease = (u) => u * u * (3 - 2 * u);
const K = hex('#1a1418');
// ── 1 · en la avioneta ──
const foto1 = a(0.1300), rectas = a(0.2265);
const p1 = (t) => {
  const o = { encuadre: 'avioneta', figura: 'colibri' }; T.nazca(R, t, o);
  const camara = t < rectas - 0.2, dedo = t >= rectas;
  const r = R.actor(EL.daniken70AA, 229, 176, t, { dir: 1, sostiene: camara ? [242, 152] : false, dedo, sorpresa: t > rectas && t < rectas + 1.2, sonrisa: t > rectas + 1.2, habla: t > rectas + 1.4 && Math.sin(t * 7) > 0 });
  T.nazcaDelante(R, t, o);
  if (camara) { const [mx, my] = r.mano; R.rect(mx - 3, my - 5, mx + 4, my, K); R.rect(mx - 2, my - 4, mx + 3, my - 1, hex('#3a3a44')); R.rect(mx - 1, my - 7, mx + 1, my - 5, K); R.pset(mx + 2, my - 3, hex('#9ab8d8'));
    if (t > foto1 && t < foto1 + 0.12) { R.disco(mx, my - 6, 6, hex('#fff6d0')); R.disco(mx, my - 6, 3, hex('#ffffff')); } }
};
// ── 2 · la ventanilla y el colibrí ──
const foto2 = a(0.4300), colibri = a(0.5126), mono = a(0.5756);
const p2 = (t) => {
  const o = { encuadre: 'avioneta', camara: 'cerca', figura: 'colibri' }; T.nazca(R, t, o);
  const camara = t < colibri - 0.15;
  const r = R.actor(EL.daniken70AA, 32, 178, t, { dir: 1, sostiene: camara ? [52, 150] : false, dedo: !camara, sorpresa: t > colibri && t < mono, sonrisa: t >= mono, habla: t > mono && Math.sin(t * 8) > 0 });
  T.nazcaDelante(R, t, o);
  if (camara) { const [mx, my] = r.mano; R.rect(mx - 3, my - 5, mx + 4, my, K); R.rect(mx - 2, my - 4, mx + 3, my - 1, hex('#3a3a44')); R.rect(mx - 1, my - 7, mx + 1, my - 5, K);
    if (t > foto2 && t < foto2 + 0.12) { R.disco(mx + 2, my - 6, 7, hex('#fff6d0')); R.disco(mx + 2, my - 6, 3, hex('#ffffff')); } }
};
// ── 3 · la pampa desde el aire, la araña y la «pista» ──
const aire = a(0.7419), escribe = a(0.8141), pista = a(0.9598);
const p3 = (t) => {
  const o = { encuadre: 'aire', figura: 'arana', loma: true }; T.nazca(R, t, o);
  const u = ease(tramo(t, P3 + 0.1, P3 + 1.9)), x = Math.round(lerp(-16, 96, u));
  const libreta = t > escribe - 0.2 && t < pista - 0.6, sueno = tramo(t, pista - 0.3, pista + 0.3);
  const r = R.actor(EL.daniken70AA, x, 172, t, { dir: 1, anda: u > 0 && u < 1, sostiene: libreta ? [x + 18, 152] : false, dedo: t >= pista - 0.6, sorpresa: t > aire && t < aire + 0.8, sonrisa: t > pista, habla: t > pista + 0.3 && Math.sin(t * 7) > 0 });
  if (libreta) { const [mx, my] = r.mano; R.rect(mx - 2, my - 6, mx + 5, my + 1, K); R.rect(mx - 1, my - 5, mx + 4, my, hex('#f2ead0')); for (let k = 0; k < 3; k++) if (Math.sin(t * 9 + k) > -0.5) R.rect(mx, my - 4 + k * 2, mx + 2 + (k % 2), my - 4 + k * 2, hex('#5a6a8a')); }
  T.nazcaDelante(R, t, o);
  // la idea de von Däniken, en un bocadillo de sueño: una pista con una navecita encima (es su sueño, no lo que pasó)
  if (sueno > 0) {
    const bx = 150, by = 112, w = Math.round(28 * sueno), hh = Math.round(16 * sueno);
    for (const [px, py, rr] of [[x + 16, 142, 1.5], [x + 22, 134, 2.2], [x + 30, 126, 3]]) { R.disco(px, py, rr + 1, hex('#5a8aff')); R.disco(px, py, rr, hex('#eef4ff')); }
    R.disco(bx, by, 0, hex('#eef4ff'));
    for (let yy = by - hh - 2; yy <= by + hh + 2; yy++) for (let xx = bx - w - 2; xx <= bx + w + 2; xx++) { const q = ((xx - bx) / (w + 2)) ** 2 + ((yy - by) / (hh + 2)) ** 2 + Math.sin(xx * 0.7 + yy * 0.5) * 0.04; if (q < 1) R.pset(xx, yy, q > 0.8 ? hex('#5a8aff') : hex('#24305a')); }
    if (sueno > 0.95) {
      // la pista: una banda pálida en perspectiva con sus luces que parpadean, y una navecita que baja sobre ella
      R.poligono([[bx - 22, by + 12], [bx + 22, by + 12], [bx + 6, by - 4], [bx - 6, by - 4]], hex('#c8b48a'));
      for (let k = 0; k < 4; k++) { const v = k / 3, yy = Math.round(by - 4 + v * 16), xl = Math.round(bx - 6 - v * 16), xr = Math.round(bx + 6 + v * 16); const on = Math.sin(t * 8 - k) > 0; R.pset(xl - 1, yy, on ? hex('#ffe070') : hex('#8a7a40')); R.pset(xr + 1, yy, on ? hex('#ffe070') : hex('#8a7a40')); }
      const ny = Math.round(by - 9 + Math.sin(t * 3) * 1.5); R.rect(bx - 6, ny, bx + 6, ny + 1, hex('#c8d0dc')); R.rect(bx - 3, ny - 2, bx + 3, ny - 1, hex('#8ae0ff')); R.rect(bx - 7, ny + 1, bx + 7, ny + 1, hex('#6a7484'));
      for (let k = 0; k < 3; k++) R.pset(bx - 4 + k * 4, ny + 2, Math.sin(t * 10 + k) > 0 ? hex('#ffd040') : hex('#ff6a40'));
      for (let k = 0; k < 6; k++) { const an = t * 1.3 + k, rr = 20 + (k % 3) * 3; R.pset(Math.round(bx + Math.cos(an) * rr), Math.round(by + Math.sin(an) * rr * 0.5), hex('#9ab8ff')); }
    }
  }
};
// ── 4 · la casa de Reiche: la cinta ──
const maria = b(0.0224), mide = b(0.1774);
const p4 = (t) => {
  const o = { encuadre: 'casa' }; T.nazca(R, t, o);
  const u = ease(tramo(t, mide, P5 - 0.2)), x = Math.round(lerp(128, 176, u)), tira = t > mide - 0.3;
  const r = R.actor(EL.reicheAA, x, 150, t, { dir: 1, anda: u > 0 && u < 1, sostiene: tira ? [x + 18, 134] : false, dedo: !tira && t > maria + 0.4 && t < mide - 0.6, sonrisa: t > maria, habla: t < mide && Math.sin(t * 6) > 0.3 });
  T.nazcaDelante(R, t, o);
  // la cinta que sale del carrete de la mesa hasta su mano, tensa, con sus marcas
  if (tira) { const [mx, my] = r.mano, x0 = 136, y0 = 141; R.linea(x0, y0, mx, my, hex('#f0d860')); R.linea(x0, y0 + 1, mx, my + 1, hex('#b89a30'));
    const n = Math.max(1, Math.round(Math.hypot(mx - x0, my - y0) / 4)); for (let k = 1; k < n; k++) R.pset(Math.round(lerp(x0, mx, k / n)), Math.round(lerp(y0, my, k / n)), K);
    R.rect(mx - 1, my - 1, mx + 1, my + 1, hex('#8a8a94')); }
};
// ── 5 · a ras de suelo: la cinta, la escoba y la espiral (GAG 4) ──
const barre = b(0.3253), escobaA = b(0.4000), gira0 = b(0.4500), gira1 = b(0.5900);
const p5 = (t) => {
  const ue = tramo(t, gira0, gira1);
  const o = { encuadre: 'suelo', escoba: false, raya: lerp(0.55, 0.85, ease(tramo(t, barre, P6 - 0.6))), espiral: ue > 0 ? [268, 158, ease(ue)] : undefined };
  const g = T.nazca(R, t, o);
  // Reiche: primero mira la cinta (dedo), luego barre la línea con la escoba
  const conEscoba = t > barre - 0.1, bx = 162 + Math.round(Math.sin(t * 6) * 2 * (conEscoba ? 1 : 0));
  const rr = R.actor(EL.reicheAA, 174, 158, t, { dir: -1, dedo: !conEscoba, sostiene: conEscoba ? [bx + 9, 140] : false, sonrisa: t > gira1 - 0.4, habla: t < barre && Math.sin(t * 6) > 0.3 });
  if (conEscoba) T.c_gagAA(R, bx, 158, t, { tipo: 'escoba', dir: 1, barre: 1 });
  else T.c_gagAA(R, 236, 157, t, { tipo: 'escoba', dir: -1, barre: 0 });
  // Atom entra con su escobita, barre, y la raya le da vueltas hasta encerrarlo
  const ua = ease(tramo(t, escobaA - 0.9, gira0)), ax = Math.round(lerp(336, 268, ua)), gira = ue > 0 && ue < 1;
  const d = gira ? (Math.sin(ue * 14) > 0 ? 1 : -1) : -1;
  const at = T.AT.atom(R, ax, 158, t, { pose: ua < 1 ? 'camina' : gira ? 'sostiene' : 'brazos', dir: d, cara: ue >= 1 ? 'sorpresa' : 'sonrisa', habla: 0 });
  if (ue < 1) T.c_gagAA(R, ax + d * 9, 158, t, { tipo: 'escoba', dir: -d, barre: gira ? 1 : 0.3, s: 0.7 });
  T.nazcaDelante(R, t, o);
  if (ue >= 1) { const q = tramo(t, gira1, gira1 + 0.5); for (let k = 0; k < 3; k++) { const an = t * 5 + k * 2.1; R.pset(Math.round(ax + Math.cos(an) * 7), Math.round(130 + Math.sin(an) * 2), hex('#ffe070')); } if (q < 1) R.icono('!', ax - 2, 118, hex('#ffe070'), K); }
};
// ── 6 · la mesa de Reiche: la nave atascada, a lápiz ──
const suelo6 = b(0.6885), nave6 = b(0.8045), hunde = b(0.8885), atasca = b(0.9642);
const p6 = (t) => {
  const o = { encuadre: 'casa', camara: 'cerca', lapiz: 'mesa' }; T.nazca(R, t, o);
  T.c_libro(R, 38, 98, t, { vista: 'tapa', escala: 2.4 });
  // la tarjeta encima de la hoja
  const cx0 = 166, cy0 = 100, cx1 = 252, cy1 = 168;
  R.rect(cx0 + 2, cy0 + 2, cx1 + 2, cy1 + 2, hex('#5a3a22')); R.rect(cx0, cy0, cx1, cy1, hex('#f4ecd8')); R.rect(cx0, cy0, cx1, cy0, hex('#fffaf0'));
  for (let y = cy0 + 6; y < cy1; y += 6) for (let x = cx0 + 2; x < cx1 - 1; x += 2) R.pset(x, y, hex('#d8d0e0'));
  const GR = hex('#4a4a56'), GL = hex('#8a8a96');
  // el suelo blando: una línea ondulada con granos
  const us = tramo(t, P6 + 0.3, suelo6 + 0.9), sx1 = Math.round(lerp(172, 246, us)); let tip = [sx1, 150];
  for (let x = 172; x <= sx1; x++) { const y = Math.round(150 + Math.sin(x * 0.35) * 1.2); R.pset(x, y, GR); if ((x * 7) % 5 === 0) R.pset(x, y + 3 + (x % 3), GL); if ((x * 3) % 7 === 0) R.pset(x + 1, y + 6, GL); }
  // la nave: se dibuja (nave6) y se hunde torcida (hunde → atasca)
  const un = tramo(t, nave6, hunde - 0.1), hz = ease(tramo(t, hunde, atasca)), tilt = 0.28 * hz, cxn = 214, cyn = Math.round(lerp(130, 148, hz));
  if (un > 0) {
    const pts = []; for (let k = 0; k <= 40; k++) { const an = k / 40 * Math.PI * 2; pts.push([cxn + Math.cos(an) * 22, cyn + Math.sin(an) * 5]); }
    for (let k = 0; k <= 20; k++) { const an = Math.PI + k / 20 * Math.PI; pts.push([cxn + Math.cos(an) * 10, cyn - 4 + Math.sin(an) * 9]); }
    const nmax = Math.floor(pts.length * un);
    for (let k = 1; k < nmax; k++) { const r0 = (p) => { const dx = p[0] - cxn, dy = p[1] - cyn; return [Math.round(cxn + dx * Math.cos(tilt) - dy * Math.sin(tilt)), Math.round(cyn + dx * Math.sin(tilt) + dy * Math.cos(tilt))]; };
      const [x0, y0] = r0(pts[k - 1]), [x1, y1] = r0(pts[k]); if (y0 < 150 && y1 < 150) R.linea(x0, y0, x1, y1, GR); if (k === nmax - 1) tip = [x1, y1]; }
    if (hz > 0) { for (let k = 0; k < 9; k++) { const x = 182 + k * 7, y = 147 - (k % 2); R.pset(x, y, GL); R.pset(x + 1, y - 1, GL); } tip = [Math.round(lerp(214, 236, hz)), 138]; }
  }
  if (t > atasca) { const q = tramo(t, atasca, atasca + 0.3); for (const [dx, dy] of [[-28, -6], [-24, -13], [26, -8], [30, -15]]) R.linea(214 + dx, 148 + dy, Math.round(214 + dx * (1 + q * 0.3)), Math.round(148 + dy * (1 + q * 0.4)), GR); R.icono('!', 240, 108, hex('#c83a3a'), K); }
  // la mano de Reiche con el lápiz (el brazo entra en diagonal desde abajo a la derecha)
  const [px, py] = tip, wx = px + 15, wy = py + 9 + Math.round(Math.sin(t * 14) * 0.6);
  R.linea(px, py, wx - 6, wy - 3, hex('#e8b830')); R.linea(px + 1, py, wx - 5, wy - 3, hex('#b88a20')); R.pset(px, py, hex('#2a2a2a'));
  T.brazo(R, wx + 40, wy + 34, wx, wy, '#c8d4dc', -1, { codo: [wx + 28, wy + 12] });
};
// ── 7 · el estudio: la bandeja de arena ──
const fijate = c(0.0053), vuela = c(0.1068), oscuras = c(0.1922), rastrilla = c(0.1250);
const BX0 = 92, BX1 = 214, BY0 = 148, BY1 = 166, LY = 157;
const bandeja = (t, cl) => {
  // la caja de madera en el suelo, con la arena clara y las piedras oscuras; la raya despejada hasta cl
  R.rect(BX0 - 4, BY1 + 1, BX1 + 4, BY1 + 3, hex('#2a1a10'));
  R.poligono([[BX0, BY0], [BX1, BY0], [BX1 + 4, BY1], [BX0 - 4, BY1]], hex('#6a4022'));
  R.poligono([[BX0 + 2, BY0 + 2], [BX1 - 2, BY0 + 2], [BX1 + 1, BY1 - 3], [BX0 - 1, BY1 - 3]], hex('#e8d4a8'));
  for (let y = BY0 + 2; y < BY1 - 3; y++) for (let x = BX0; x < BX1; x++) if (((x * 13 + y * 7) % 11) === 0) R.pset(x, y, hex('#d4bc8a'));
  for (let k = 0; k < 520; k++) { const sx = BX0 + 1 + ((k * 73) % 119), sy0 = BY0 + 3 + ((k * 37 + (k >> 4)) % 11); let sy = sy0;
    if (Math.abs(sy0 - LY) < 3 && sx < cl) sy = sy0 < LY ? LY - 4 : LY + 4;
    R.rect(sx, sy, sx + 1, sy, hex('#5a3428')); R.pset(sx, sy - 1, hex('#8a5a44')); }
  if (cl > BX0) for (let x = BX0 + 2; x < cl; x++) { R.pset(x, LY - 1, hex('#f8ead0')); R.pset(x, LY, hex('#fff4e0')); R.pset(x, LY + 1, hex('#f8ead0')); }
  R.rect(BX0 - 4, BY1 - 2, BX1 + 4, BY1, hex('#8a5a30')); R.rect(BX0 - 4, BY1 - 2, BX1 + 4, BY1 - 2, hex('#b07a40'));
};
const p7 = (t) => {
  const o = { mesaDelante: false }; T.estudio(R, t, o);
  T.c_maqueta(R, 245, 10, t, { escala: 1.5, largo: 72, sombra: 134, forma: 'arbol', forma2: 'esfera', cambio: tramo(t, fijate + 0.4, fijate + 1.4) });
  const ur = ease(tramo(t, rastrilla + 0.4, P8 - 0.4)), ax = Math.round(lerp(98, 196, ur)), cl = ax - 10;
  const pose = t < vuela - 0.5 ? 'senala' : t < vuela + 0.6 ? 'brazos' : 'sostiene';
  const at = T.AT.atom(R, ax, 151, t, { pose, dir: 1, cara: t < vuela + 0.6 ? 'sonrisa' : 'normal', habla: t < oscuras + 0.4 && Math.sin(t * 9) > 0 ? 0.7 : 0 });
  bandeja(t, t > rastrilla + 0.4 ? cl : 0);
  if (pose === 'sostiene') { const [mx, my] = at.mano; const hx = cl + 2, hy = LY; R.linea(mx, my, hx, hy, hex('#8a5a30')); R.linea(hx, hy - 3, hx, hy + 3, hex('#3a3a44')); for (let k = -3; k <= 3; k += 2) R.pset(hx - 1, hy + k, hex('#3a3a44')); }
  T.estudioDelante(R, t, o);
};
// ── 8 · las piedras de cerca ──
const levanta = c(0.2290), echa = c(0.2700), mueve = c(0.3508), palida = c(0.4225);
const p8 = (t) => {
  const ur = ease(tramo(t, mueve, palida)); const o = { encuadre: 'suelo', camara: 'cerca', raya: lerp(0.5, 1, ur) }; const g = T.nazca(R, t, o);
  // la piedra que levanta: debajo, la tierra clara
  const sx = 186, sy = 170, cogida = t > levanta, tirada = tramo(t, echa, echa + 0.6);
  if (cogida) { for (let i = -4; i <= 4; i++) for (let j = -1; j <= 1; j++) if (i * i / 20 + j * j / 2 < 1) R.pset(sx + i, sy + j, j < 0 ? hex('#d8bc90') : hex('#f2e0bc')); R.linea(sx - 4, sy + 2, sx + 4, sy + 2, hex('#5a3428')); }
  const ax = Math.round(lerp(178, 160, ease(tramo(t, echa + 0.6, mueve)))), rastrillo = t > mueve - 0.5;
  const at = T.AT.atom(R, ax, 172, t, { pose: cogida && tirada < 1 ? 'sostiene' : rastrillo ? 'sostiene' : 'senala', dir: -1, cara: t > palida ? 'sonrisa' : 'normal', habla: 0 });
  const piedra = (x, y) => { R.disco(x, y, 3, hex('#5a3428')); R.disco(x - 1, y - 1, 2, hex('#7a4a3a')); R.pset(x - 1, y - 2, hex('#a8705a')); };
  if (!cogida) piedra(sx, sy - 2);
  else if (tirada < 1) { const [mx, my] = at.mano; if (tirada <= 0) piedra(mx, my); else piedra(Math.round(lerp(mx, 138, tirada)), Math.round(lerp(my, 164, tirada) - Math.sin(tirada * Math.PI) * 18)); }
  else piedra(138, 164);
  if (rastrillo && g.raya) { const [mx, my] = at.mano, [fx, fy] = g.raya, hx = Math.max(fx, 112), hy = Math.min(fy, 176); R.linea(mx, my, hx + 6, hy, hex('#8a5a30')); R.linea(mx, my + 1, hx + 6, hy + 1, hex('#5a3a1e')); R.linea(hx, hy - 1, hx + 10, hy + 1, hex('#3a3a44')); for (let k = 0; k <= 10; k += 2) R.pset(hx + k, hy + 2, hex('#3a3a44')); }
  T.nazcaDelante(R, t, o);
};
// ── 9 · cenital: la gente nazca traza el mono ──
const estacas = c(0.4759), entera = c(0.6298);
const PU = new Map();
const puntaFig = (tr) => {
  const k = Math.round(tr * 100); if (PU.has(k)) return PU.get(k);
  const bf = R.nuevo(), pr = R.usar(bf); const g = T.nazca(R, 0, { encuadre: 'aire', camara: 'cerca', trazado: k / 100, altura: 0 }); R.usar(pr);
  let res = null;
  if (g.punta) { const [x0, y0] = g.aPantalla(0, 0), [x1, y1] = g.aPantalla(1, 0), [x2, y2] = g.aPantalla(0, 1); const a11 = x1 - x0, a21 = y1 - y0, a12 = x2 - x0, a22 = y2 - y0, det = a11 * a22 - a12 * a21, dx = g.punta[0] - x0, dy = g.punta[1] - y0; res = [(dx * a22 - a12 * dy) / det, (a11 * dy - a21 * dx) / det]; }
  PU.set(k, res); return res;
};
const p9 = (t) => {
  const tr = lerp(0.34, 0.6, tramo(t, P9, P10)), alt = ease(tramo(t, entera - 0.3, P10 - 0.5));
  const f = puntaFig(tr) ?? [50, 52];
  T.nazca(R, t, { encuadre: 'aire', camara: 'cerca', trazado: tr, altura: lerp(0, 1, alt), foco: f });
};
// ── 10 · la aldea: vuelven con las estacas ──
const hicieron = c(0.7327);
const p10 = (t) => {
  const o = { encuadre: 'aldea' }; T.nazca(R, t, o);
  const u = tramo(t, P10, hicieron + 1.6), x1 = Math.round(lerp(-30, 118, u)), x2 = x1 - 22;
  const sale = ease(tramo(t, hicieron - 0.6, hicieron + 0.6)), xm = Math.round(lerp(176, 152, sale));
  R.actor(EL.nazca2AA, xm, 158, t, { dir: -1, anda: sale > 0 && sale < 1, brazos: t > hicieron + 0.6 && t < hicieron + 1.6, sonrisa: t > hicieron });
  for (const [def, x, d] of [[EL.nazcaAA, x1, 0], [EL.nazcaAA, x2, 1]]) {
    const r = R.actor(def, x, 164, t, { dir: 1, anda: u > 0 && u < 1, sostiene: [x + 16, 148], sonrisa: u >= 1, habla: u >= 1 && d === 0 && Math.sin(t * 7) > 0 });
    const [mx, my] = r.mano;
    if (d === 0) { for (let k = -1; k <= 1; k++) R.linea(mx + k * 2, my - 9, mx + k * 2 + 1, my + 8, hex('#a8784a')); R.rect(mx - 3, my - 1, mx + 3, my, hex('#e8d8b0')); }
    else { R.disco(mx, my + 2, 4, hex('#c8b080')); R.disco(mx, my + 2, 2, hex('#8a7040')); R.pset(mx - 3, my, hex('#e8d8b0')); }
  }
  T.nazcaDelante(R, t, o);
};
// ── 11 · bajo la ramada del telar: no llueve, las rayas siguen ahí ──
const llueve = c(0.9153), siguen = c(0.9542);
const p11 = (t) => {
  const o = { encuadre: 'aldea', camara: 'cerca', tejido: lerp(0.5, 0.62, tramo(t, P11, E.duracion)) }; T.nazca(R, t, o);
  // en el cerro de la izquierda, una raya pálida que sube la ladera; brilla en «still there»
  const br = tramo(t, siguen, siguen + 0.5) * (1 - tramo(t, siguen + 1.4, siguen + 2));
  const nube = (x, y) => { const v = R.pget(x, y), s3 = (v & 255) + ((v >> 8) & 255) + ((v >> 16) & 255); return s3 > 560; };   // las nubes pasan por delante
  for (let k = 0; k <= 40; k++) { const x = Math.round(lerp(44, 96, k / 40)), y = Math.round(lerp(74, 54, k / 40)); if (nube(x, y)) continue;
    R.pset(x, y, br > 0.3 && Math.abs(k / 40 - br) < 0.2 ? hex('#fff8e0') : hex('#e8d0a8')); if (!nube(x + 1, y)) R.pset(x + 1, y, hex('#d8c098')); if (!nube(x, y + 1)) R.pset(x, y + 1, hex('#b89a80')); }
  const mira = t > llueve - 0.3 && t < siguen;
  R.actor(EL.nazca2AA, 106, 164, t, { dir: -1, sostiene: mira ? false : [96, 148], dedo: mira, sonrisa: t > siguen });
  const u = ease(tramo(t, P11 + 0.4, llueve + 0.4)), x = Math.round(lerp(214, 166, u));
  R.actor(EL.nazcaAA, x, 166, t, { dir: -1, anda: u > 0 && u < 1, sonrisa: t > siguen, habla: u >= 1 && t < siguen && Math.sin(t * 7) > 0 });
  T.nazcaDelante(R, t, o);
  if (br > 0) { const q = br; for (let k = 0; k < 4; k++) { const an = k * Math.PI / 2 + t; R.linea(250, 140, Math.round(250 + Math.cos(an) * 6 * q), Math.round(140 + Math.sin(an) * 6 * q), hex('#fff8e0')); } R.pset(250, 140, hex('#ffffff')); }
};
const efectos = [[0.6, 'motor'], [foto1, 'flash'], [foto2, 'flash'], [colibri, 'pop'], [aire - 0.4, 'motor'], [pista, 'brillo'],
  [mide, 'papel'], [barre, 'viento'], [gira0 + 0.2, 'whoosh'], [gira1, 'boing'], [P6 + 0.4, 'lapiz'], [hunde, 'chof'],
  [fijate + 0.9, 'brillo'], [rastrilla + 0.5, 'papel'], [echa + 0.4, 'toc'], [mueve, 'viento'], [estacas, 'golpecito'], [hicieron, 'pasos'], [siguen, 'brillo']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11]], {
  efectos, año: (t) => t < P4 ? 1968 : t < P7 ? 1970 : t < P9 ? 2026 : 1 });
''')
