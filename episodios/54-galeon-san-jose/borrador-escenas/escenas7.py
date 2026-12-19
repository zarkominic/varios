E = {}

# lo común a las dos escenas: la voz de Atom, los búferes, el mundo congelado en gris azulado (la pausa), las motas
# doradas, Atom tiznado y el fundido en trama entre dos dibujos
COMUN = r'''
const voz = (t) => Math.min(1, (E.energia ? E.energia(t) : 0) * 1.4);
const ease = (u) => u * u * (3 - 2 * u);
const hh = (a, b, c) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); };
const CACHE = new Map();
const horno = (k, f) => { if (!CACHE.has(k)) { const b = R.nuevo(), prev = R.usar(b); f(); R.usar(prev); CACHE.set(k, b); } return CACHE.get(k); };
// LA PAUSA: el decorado congelado en un instante y pasado a gris azulado con el ⏸, en búfer
const gris = (k, f) => horno(k, () => { f(); T.AT.pausa(R, 1, true); });
// lo que el decorado pone delante de los actores, ya en gris: los píxeles en que «full» se distingue de «base»
const delanteDe = (base, full) => { const B = R.buf; for (let i = 0; i < 57600; i++) if (full[i] !== base[i]) B[i] = full[i]; };
// las motas doradas de la pausa: el mundo está quieto, pero el polvo de Atom flota y parpadea (fuera de su zona y del año)
const motas = (t, k0, n = 16, zona = [24, 270, 28, 168]) => { const [ax, bx, ay, by] = zona;
  for (let k = 0; k < n; k++) { const v = 2.5 + hh(k, k0, 9) * 4, x = Math.round(ax + hh(k, k0, 3) * (bx - ax) + Math.sin(t * 0.8 + k * 1.3) * 5),
    y = Math.round(ay + ((hh(k, k0, 5) * (by - ay) - t * v) % (by - ay) + (by - ay)) % (by - ay)), tw = Math.sin(t * 2.6 + k * 1.9);
    if (tw > -0.2) { R.pset(x, y, tw > 0.7 ? hex('#fff8d0') : hex('#e0c070')); if (tw > 0.92) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R.pset(x + dx, y + dy, hex('#e0c070')); } } };
// Atom tiznado (el gag de la moneda negra): se pinta Atom y lo que ha cambiado se ennegrece con hollín a manchas, salvo
// lo casi blanco (los ojos y los guantes), en la proporción u
const atomHollin = (x, s, t, o, u) => {
  if (u <= 0) return T.AT.atom(R, x, s, t, o);
  const B = R.buf, sc = o.s ?? 1, x0 = Math.max(0, Math.round(x - 28 * sc)), x1 = Math.min(319, Math.round(x + 28 * sc)), y0 = Math.max(0, Math.round(s - 46 * sc)), y1 = Math.min(179, Math.round(s + 3 * sc)), w = x1 - x0 + 1;
  const antes = new Uint32Array(w * (y1 - y0 + 1));
  for (let y = y0; y <= y1; y++) for (let xx = x0; xx <= x1; xx++) antes[(y - y0) * w + xx - x0] = B[y * 320 + xx];
  const r = T.AT.atom(R, x, s, t, o), [cx, cy] = r.centro;
  for (let y = y0; y <= y1; y++) for (let xx = x0; xx <= x1; xx++) { const i = y * 320 + xx, c = B[i]; if (c === antes[(y - y0) * w + xx - x0]) continue;
    if (Math.hypot(xx - cx, (y - cy) * 1.1) > 9.5 * sc && !(y > cy + 3 * sc && Math.abs(xx - cx) < 6 * sc)) continue;
    const rr = c & 255, g = (c >> 8) & 255, b = (c >> 16) & 255, l = 0.3 * rr + 0.59 * g + 0.11 * b; if (l > 228) continue;
    const n = hh(xx >> 1, y >> 1, 7), m = Math.min(1, u * (1.25 - n * 0.5)), d = l * 0.16 + 16 + n * 20;
    B[i] = (0xff000000 | (Math.round(b + (d + 6 - b) * m) << 16) | (Math.round(g + (d - g) * m) << 8) | Math.round(rr + (d - rr) * m)) >>> 0; }
  return r;
};
// dos dibujos en el mismo sitio: se ve fB en la fracción u, en trama ordenada (de la plata limpia a la negra)
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const funde = (x0, y0, x1, y1, u, fA, fB) => {
  if (u <= 0) return fA(); if (u >= 1) return fB();
  const B = R.buf, w = x1 - x0 + 1, n = w * (y1 - y0 + 1), base = new Uint32Array(n), a = new Uint32Array(n);
  const lee = (dst) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) dst[(y - y0) * w + x - x0] = B[y * 320 + x]; };
  lee(base); fA(); lee(a); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) B[y * 320 + x] = base[(y - y0) * w + x - x0];
  const r = fB(); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if ((BAYER[((y & 3) << 2) | (x & 3)] + 0.5) / 16 > u) B[y * 320 + x] = a[(y - y0) * w + x - x0];
  return r;
};
'''

E['sj-oro'] = ('Lo que sigue brillando', '''// SJ-ORO (frases 21–22), 2020 → 2022, cartela «2020». Ocho planos y la cartela; del 5 al 8, LA PAUSA «fíjate»:
// 1. «For Colombia, the answer is clear: in 2020» — la sala de la Corte en Bogotá, de día, sin magistrados: la abogada de
//    Colombia entra por la alfombra roja con la declaración y en «clear» la levanta (el pliego con su lacre); el
//    fotógrafo dispara el flash; el alguacil, junto al público, se cuadra.
// 2. «it declares the whole wreck cultural heritage that can never be sold» — la carta general: el SELLO de lacre con el
//    escudo y el cóndor cae sobre la ficha del galeón junto a Cartagena («declares»), se aplasta en «wreck» y se queda;
//    en «never be sold» la etiqueta del precio ($) que colgaba de la ficha recibe su X roja y se cae.
// 3. «And in 2022 it shows videos of gold coins,» — el laboratorio de Cartagena (el tanque, todavía VACÍO: el cañón no
//    subió hasta 2025): el oficial de la Armada entra, se pone bajo la pantalla y en «shows videos» la señala; el vídeo
//    del ROV pasa las monedas de oro; en «gold coins» flash del fotógrafo y la reportera tiende el micrófono.
// 4. «cannons and Chinese cups that look almost new.» — el pecio a 600 m con el ROV y su cable: su foco se detiene en el
//    cañón («cannons») y luego en la taza china («cups»), que destella en «almost new»; al final, el mundo se congela en
//    gris azulado con el ⏸ (empieza la pausa).
// 5. «And notice this, because after three centuries the gold still shines, and the silver doesn't.» — el estudio, la
//    mesa: Atom al doble con la moneda de oro y el terrón de plata negra; en «three centuries» la tiza escribe «300» en la
//    pizarra; en «shines» la de oro destella sola; GAG DE LA MONEDA NEGRA: frota el terrón con el trapo y en «doesn't» el
//    que acaba negro es él (el terrón sigue igual y el oro brilla).
// 6. «Gold is a noble metal that barely reacts with anything,» — ⏸ el vade de la Corte (gris): Atom echa gotas de agua de
//    mar de su frasco sobre la moneda de oro (a color); en «noble» le sale una coronita; las gotas resbalan y no pasa
//    nada; en «anything» Atom se encoge de hombros.
// 7. «while silver reacts with the salt and sulfur in seawater and turns black,» — ⏸ bajo el agua, junto a la proa del
//    San José (gris): una moneda de plata y una de oro (a color) caen al fondo; la sal (cristalitos blancos) y el azufre
//    (motas amarillas) rodean a la de plata, que en «turns black» se ennegrece y rueda a pegarse al terrón; el oro sigue
//    igual. Atom, en la arena, lo señala.
// 8. «and porcelain, fired until it's almost glass, gives the sea no way in.» — ⏸ la casa de Cádiz (gris): Atom pasa la
//    taza china por las ascuas del brasero, que se encienden a color en «fired»; en «almost glass» la levanta al trasluz
//    del balcón y en «gives the sea no way in» las gotas le resbalan sin entrar.''', COMUN + r'''
const c = (f) => en('colombia', f), F = (f) => en('fijate', f);
const P2 = c(0.22), P3 = c(0.506), P4 = c(0.765), P5 = F(-0.012), P6 = F(0.299), P7 = F(0.489), P8 = F(0.732);

// 1 · la sala de la Corte, de día y sin magistrados: la declaración
const p1 = (t) => {
  const o = { encuadre: 'corte', camara: 'general', luz: 'dia' };
  T.tribunal(R, t, o);
  const alza = c(0.122) - 0.15, flash = c(0.13);
  // el alguacil, junto al público, se cuadra cuando entra
  R.actor(EL.alguacil, 50, 160, t, { dir: 1, sonrisa: t > alza + 0.6 });
  // la abogada de Colombia entra por la alfombra con la declaración y la levanta en «clear»
  const u = tramo(t, 1.45, alza - 0.15), x = Math.round(lerp(86, 144, ease(u)));
  const sube = tramo(t, alza, alza + 0.35);
  const ra = R.actor(EL.abogadaSJ, x, 160, t, { dir: 1, anda: u > 0 && u < 1, sostiene: [x + 15, Math.round(lerp(147, 127, ease(sube)))], sonrisa: t > flash + 0.3, habla: t > alza && t < alza + 1.2 && voz(t) > 0.3 });
  if (ra?.mano) { const [mx, my] = ra.mano.map(Math.round);
    // el pliego de la declaración: papel con renglones y el lacre rojo con el escudo (más grande cuando lo enseña)
    const W = sube > 0.5 ? 13 : 9, H = sube > 0.5 ? 16 : 11, X0 = mx - 2, Y0 = my - H + 2;
    R.rect(X0 - 1, Y0 - 1, X0 + W + 1, Y0 + H + 1, T.C.k); R.rect(X0, Y0, X0 + W, Y0 + H, hex('#f8f4e8')); R.rect(X0 + W - 1, Y0, X0 + W, Y0 + H, hex('#d8d0bc'));
    for (let k = 0; k < Math.floor(H / 2) - 3; k++) R.linea(X0 + 2, Y0 + 2 + k * 2, X0 + W - 3 - (k % 2) * 2, Y0 + 2 + k * 2, hex('#8a8478'));
    const sx = X0 + Math.round(W / 2), sy = Y0 + H - 4; R.disco(sx, sy, sube > 0.5 ? 3 : 2, hex('#b0201c')); R.pset(sx - 1, sy - 1, hex('#e0483a')); R.pset(sx, sy, hex('#f4c81a')); R.pset(sx, sy - 1, hex('#1a3a8a'));
    if (sube > 0.5 && t < alza + 1.0) { const k = Math.sin(t * 9) > 0; R.pset(X0 - 3, Y0 - 2, k ? hex('#fff8c0') : hex('#e0c070')); R.pset(X0 + W + 3, Y0 + 1, k ? hex('#e0c070') : hex('#fff8c0')); } }
  // el fotógrafo, a la derecha, dispara el flash en «clear»
  R.actor(EL.fotografoSJ, 214, 160, t, { dir: -1, sostiene: [205, 140], sorpresa: false, sonrisa: t > flash + 0.5 });
  if (t > flash && t < flash + 0.22) { const k = (t - flash) / 0.22; R.disco(204, 139, Math.round(6 - k * 4), hex('#ffffff')); for (let a = 0; a < 8; a++) { const p = a * 0.785, d = 8 + k * 6; R.pset(Math.round(204 + Math.cos(p) * d), Math.round(139 + Math.sin(p) * d), hex('#fff8c0')); } }
  T.tribunalDelante(R, t, o);
};

// 2 · la carta general: el sello de Colombia cae sobre la ficha del galeón y la etiqueta del precio se queda con su X
const p2 = (t) => {
  const se = tramo(t, c(0.254), c(0.359));
  const o = { encuadre: 'carta', camara: 'general', sello: se };
  const g = T.carta(R, t, o);
  const [px, py] = g.lugares?.pecio ?? [78, 115];
  // la ficha del galeón, en el pecio, hasta que el sello la cubre
  if (se < 0.56) T.c_ficha(R, px, py + 1, t, { tipo: 'galeon', escala: 0.7 });
  // la etiqueta del precio, atada con su hilo: en «never» le cae la X roja; en «sold» se desprende y se va al suelo
  const nunca = c(0.416), cae = tramo(t, c(0.446), c(0.446) + 0.7);
  const ex = px + 14 + Math.round(cae * 6), ey = py + 6 + Math.round(cae * cae * 30), sw = Math.round(Math.sin(t * 3) * 1);
  if (cae < 1) { if (cae <= 0) R.linea(px + 3, py - 2, ex, ey - 1 + sw, hex('#6a5a40'));
    R.rect(ex - 1, ey - 1 + sw, ex + 11, ey + 8 + sw, T.C.k); R.rect(ex, ey + sw, ex + 10, ey + 7 + sw, hex('#f4ead0')); R.pset(ex + 1, ey + 1 + sw, hex('#6a5a40'));
    R.numero('$', ex + 6, ey + 7 + sw, { centro: true });
    if (t > nunca) { const k = Math.min(1, (t - nunca) / 0.12); R.icono('X', ex + 2, ey + sw, hex('#d8202a'), T.C.k, 1); } }
  T.cartaDelante(R, t, o);
};

// 3 · el laboratorio de Cartagena (2022): el vídeo del ROV en la pantalla; el tanque todavía vacío
const mez = (a, b, k) => { const r0 = a & 255, g0 = (a >> 8) & 255, b0 = (a >> 16) & 255, r1 = b & 255, g1 = (b >> 8) & 255, b1 = (b >> 16) & 255;
  return (0xff000000 | (Math.round(b0 + (b1 - b0) * k) << 16) | (Math.round(g0 + (g1 - g0) * k) << 8) | Math.round(r0 + (r1 - r0) * k)) >>> 0; };
const tanqueVacio = (t) => {
  // el cañón no subió hasta 2025 (FALLO DECORADO: cartagenaHoy 'lab' lo pinta siempre): el tanque se queda con agua sola.
  // Cada fila se rellena con el agua más oscura de su tramo limpio (x 128–137) y se le vuelven a poner, con las mismas
  // cuentas del decorado, las cáusticas, las burbujas del difusor y los dos rayos de luz
  const B = R.buf;
  for (let y = 121; y < 149; y++) { let best = B[y * 320 + 132], bl = 1e9;
    for (let x = 128; x <= 137; x++) { const c = B[y * 320 + x], l = (c & 255) * 0.3 + ((c >> 8) & 255) * 0.59 + ((c >> 16) & 255) * 0.11; if (l < bl) { bl = l; best = c; } }
    for (let x = 36; x < 128; x++) B[y * 320 + x] = best; }
  const esp = hex('#d8fbff');
  for (let y = 121; y < 149; y++) for (let x = 36; x < 128; x++) { const v = Math.sin(x * 0.42 + Math.sin(y * 0.6 + t * 1.6) * 1.6 + t) * Math.sin(y * 0.55 - x * 0.12 + t * 1.3);
    if (v > (y > 141 ? 0.55 : 0.8)) B[y * 320 + x] = mez(B[y * 320 + x], esp, y > 141 ? 0.35 : 0.22); }
  for (const [a, b] of [[44, 7], [112, 4]]) for (let y = 121; y < 149; y++) for (let w = 0; w < b; w++) { const x = a + w + Math.round((y - 117) * 0.35); if (x < 128 && (x + y) % 2 === 0) B[y * 320 + x] = mez(B[y * 320 + x], hex('#ffffff'), 0.22); }
  for (let k = 0; k < 16; k++) { const u = (t * (0.32 + (k % 4) * 0.06) + hh(k, 1, 810)) % 1, sx = k < 10 ? 42 : 60 + (k % 6) * 12, x = Math.round(sx + Math.sin(u * 9 + k) * 1.5 + (k < 10 ? (k % 3) - 1 : 0)), y = Math.round(146 - u * 27);
    if (y < 121 || x >= 128) continue; if (k % 3 === 0 && k < 10) { R.pset(x, y, hex('#e8fcff')); R.pset(x + 1, y, hex('#a8e0e8')); R.pset(x, y + 1, hex('#a8e0e8')); } else R.pset(x, y, hex('#d8f6fa')); }
};
// el oro que aparece en el vídeo del ROV en «gold coins» (recortado a la pantalla)
const oroEnPantalla = (t, u) => {
  if (u <= 0) return; R.recorte([172, 48, 260, 98]);
  const M = [[200, 88], [205, 90], [210, 87], [215, 90], [208, 92], [220, 88], [197, 91], [213, 93], [224, 91], [203, 93]];
  for (let k = 0; k < M.length; k++) { if (k / M.length > u) break; const [x, y] = M[k]; R.disco(x, y, 2, hex('#a8822a')); R.disco(x, y - 1, 1, hex('#e0b440')); R.pset(x - 1, y - 2, hex('#f8e08a')); }
  for (let k = 0; k < 4; k++) { const a = (t * 1.3 + k * 0.25) % 1, x = 198 + k * 8, y = 86 + (k % 2) * 4; if (a < 0.3) { const d = a < 0.15 ? 2 : 1; R.linea(x - d, y, x + d, y, hex('#fff8d0')); R.linea(x, y - d, x, y + d, hex('#fff8d0')); } }
  // el foco del ROV que las alumbra
  for (let y = 60; y < 98; y++) for (let x = 180; x < 240; x++) { const d = Math.hypot((x - 210) / 28, (y - 89) / 10); if (d < 1 && (x + y) % 2 === 0) { const i = y * 320 + x; R.buf[i] = mez(R.buf[i], hex('#cfe6ff'), 0.25 * (1 - d) * u); } }
  R.recorte(null);
};
const p3 = (t) => {
  const o = { encuadre: 'lab', camara: 'general', mesa: false, pantalla: 'pecio' };
  T.cartagenaHoy(R, t, o);
  tanqueVacio(t);
  const senala = c(0.618), oro = c(0.683);
  oroEnPantalla(t, tramo(t, oro - 0.3, oro + 0.3));
  // la reportera, a la izquierda, mira la pantalla y tiende el micrófono en «gold coins»
  R.actor(EL.reporteraSJ, 153, 158, t, { dir: 1, sorpresa: t > oro && t < oro + 0.8, sostiene: t > oro ? [172, 140] : undefined });
  // el oficial de la Armada entra y se pone bajo la pantalla; en «shows videos» la señala
  const u = tramo(t, P3 + 0.15, senala - 0.25), xo = Math.round(lerp(250, 200, ease(u)));
  R.actor(EL.oficialArmadaSJ, xo, 158, t, { dir: u < 1 ? -1 : 1, anda: u > 0 && u < 1, dedo: t > senala, habla: t > senala && voz(t) > 0.3 });
  // la arqueóloga se vuelve con sorpresa al ver el oro
  R.actor(EL.arqueologaSJ, 232, 158, t, { dir: t > oro ? 1 : -1, sorpresa: t > oro && t < oro + 1, sonrisa: t > oro + 1 });
  // el fotógrafo, a la derecha, dispara en «gold coins»
  R.actor(EL.fotografoSJ, 274, 158, t, { dir: -1, sostiene: [266, 139] });
  if (t > oro && t < oro + 0.22) { const k = (t - oro) / 0.22; R.disco(265, 138, Math.round(6 - k * 4), hex('#ffffff')); }
  T.cartagenaHoyDelante(R, t, o);
};

// 4 · el pecio a 600 m: el ROV y sus focos; el foco se para en el cañón y luego en la taza; al final, la pausa
const p4 = (t) => {
  const fin = P5 - 0.34, tt = Math.min(t, fin);
  const can = c(0.778), taza = c(0.856), nueva = c(0.94);
  const lc = tramo(tt, can - 0.2, can + 0.3) * (1 - tramo(tt, taza - 0.4, taza)), lt = tramo(tt, taza - 0.3, taza + 0.2);
  const luces = []; if (lc > 0) luces.push([90, 154, 30, 1.8 * lc]); if (lt > 0) luces.push([160, 171, 22, 2 * lt]);
  const o = { encuadre: 'pecio', camara: 'general', luz: 'focos', robot: 'rov', luces };
  const gp = T.pecio(R, tt, o);
  // el haz del ROV que se para en el cañón y luego en la taza
  { const [rx, ry] = gp?.robot ?? [66, 58], lx = rx + 12, ly = ry + 8, v = ease(tramo(tt, taza - 0.6, taza)), on = Math.max(lc, lt);
    const tx = lerp(90, 160, v), ty = lerp(154, 171, v), rr = lerp(24, 16, v);
    if (on > 0) { const B = R.buf, dx = tx - lx, dy = ty - ly, L = Math.hypot(dx, dy);
      for (let y = Math.max(0, ly); y < 180; y++) for (let x = 0; x < 320; x++) { const px = x - lx, py = y - ly, a = (px * dx + py * dy) / L; if (a < 0 || a > L + rr) continue;
        const d = Math.abs(px * dy - py * dx) / L, w = 1.5 + (rr - 1.5) * Math.min(1, a / L); if (d > w) continue;
        const f = (1 - d / w) * 0.45 * on * (a > L ? 1 - (a - L) / rr : 0.55 + 0.45 * a / L); if (BAYER[((y & 3) << 2) | (x & 3)] / 16 < f * 1.6) B[y * 320 + x] = mez(B[y * 320 + x], hex('#dcecff'), Math.min(0.6, f + 0.12)); } } }
  T.pecioDelante(R, tt, o);
  // la taza «casi nueva»: destella
  if (tt > nueva && tt < nueva + 0.6) { const k = Math.sin(Math.PI * (tt - nueva) / 0.6), d = Math.round(2 + k * 4), x = 160, y = 168;
    for (let i = -d; i <= d; i++) { R.pset(x + i, y, hex('#ffffff')); R.pset(x, y + i, hex('#ffffff')); } R.pset(x - 1, y - 1, hex('#fff8d0')); R.pset(x + 1, y + 1, hex('#fff8d0')); }
  if (t > fin) T.AT.pausa(R, tramo(t, fin, fin + 0.25), true);
};

// 5 · el estudio, la mesa: la moneda de oro y el terrón; el gag de la moneda negra
const p5 = (t) => {
  const tres = F(0.075), oro = F(0.149), frota = F(0.205), negro = F(0.262);
  const pizarra = (R, t, [x0, y0, x1, y1]) => {
    const n = Math.floor(tramo(t, tres, tres + 0.6) * 3 + 0.001);
    if (n > 0) R.numero('300', Math.round((x0 + x1) / 2) - 2, y1 - 6, { n: n * 8, centro: true });
  };
  const o = { camara: 'mesa', pizarra };
  const g = T.estudio(R, t, o);
  const gx = 118, gy = 147, tx = 214, ty = 148;
  // la moneda de oro, tumbada, brilla sola
  T.c_moneda(R, gx, gy, t, { tipo: 'oro', escala: 3.8, inclina: 0.55, sombra: true, brillo: tramo(t, oro, oro + 0.7) });
  // el terrón de plata negra
  T.c_moneda(R, tx, ty, t, { tipo: 'terron', escala: 1.7, sombra: true });
  // Atom: habla, señala la pizarra en «three centuries», el oro en «shines», y frota el terrón
  const enTrapo = t > frota - 0.3, sucio = tramo(t, negro, negro + 0.25);
  const pose = enTrapo ? 'sostiene' : (t > oro - 0.1 && t < oro + 0.9) ? 'senala' : (t > tres - 0.1 && t < tres + 0.9) ? 'senala' : 'quieto';
  const dir = enTrapo ? 1 : -1;
  const va = tramo(t, frota - 0.75, frota - 0.3), ax = Math.round(lerp(168, 180, ease(va)));
  const r = atomHollin(ax, 150, t, { s: 2, dir, pose: va > 0 && va < 1 ? 'camina' : pose, cara: sucio > 0 ? 'sorpresa' : t > oro && t < frota ? 'sonrisa' : 'normal', habla: sucio > 0 ? 0 : voz(t) }, sucio);
  if (enTrapo && r?.mano) { const [mx, my] = r.mano.map(Math.round), fr = t > frota && t < negro;
    T.c_gag(R, mx + (fr ? Math.round(Math.sin(t * 22) * 3) : 0), my + 2, t, { que: 'trapo', escala: 2, dir: 1, frota: fr, negro: tramo(t, frota, negro) }); }
  // la nube de hollín en «doesn't»
  if (t > negro && t < negro + 0.6) { const k = (t - negro) / 0.6; for (let i = 0; i < 14; i++) { const a = i * 0.45, d = 6 + k * 18 + (i % 3) * 3; R.pset(Math.round(ax + Math.cos(a) * d), Math.round(128 + Math.sin(a) * d * 0.7), i % 2 ? hex('#2a2a30') : hex('#4a4a52')); } }
};

// 6 · ⏸ el vade de la Corte, en gris: agua de mar sobre el oro, y no pasa nada
const p6 = (t) => {
  const o = { encuadre: 'corte', camara: 'cerca', mano: false };
  R.copiar(gris('p6', () => T.tribunal(R, 3, o)));
  const noble = F(0.344), echa = F(0.36), nada = F(0.444);
  const cx = 160, cy = 122;
  T.c_moneda(R, cx, cy, t, { tipo: 'oro', escala: 3.4, inclina: 0.6, sombra: true, brillo: tramo(t, nada, nada + 0.6) });
  // la coronita de «noble»
  const cr = tramo(t, noble, noble + 0.3) * (1 - tramo(t, noble + 1.4, noble + 1.7));
  if (cr > 0) { const y = Math.round(cy - 22 - cr * 6); R.icono('corona', cx - 7, y, hex('#f4c81a'), T.C.k, 2); if (Math.sin(t * 8) > 0.3) R.pset(cx + 8, y + 1, hex('#fff8d0')); }
  // los charquitos de agua de mar que dejan las gotas al resbalar (el oro sigue igual)
  for (let k = 0; k < 6; k++) { const t0 = echa + 0.15 + k * 0.3 + 0.9; if (t < t0) continue; const px = cx + 6 - k * 3 - 18 * (k % 2 ? 1 : -1), py = cy + 7 + (k % 3);
    R.rect(px - 2, py, px + 2, py, hex('#3aa0b0')); R.pset(px - 1, py - 1, hex('#8ad8e0')); R.pset(px + 1, py - 1, hex('#bfeaf2')); }
  // Atom entra con el frasco de agua de mar; al final lo deja en el vade y se encoge de hombros
  const pour = t > echa && t < nada + 0.2, encoge = t > nada + 0.2, entra = tramo(t, P6 + 0.1, P6 + 0.8);
  if (encoge) { const bx = 230, by = 126; R.rect(bx - 4, by - 14, bx + 4, by, T.C.k); R.rect(bx - 3, by - 13, bx + 3, by - 1, hex('#d8eef4')); R.rect(bx - 3, by - 5, bx + 3, by - 1, hex('#3aa0b0')); R.rect(bx - 2, by - 17, bx + 2, by - 14, T.C.k); R.rect(bx - 1, by - 16, bx + 1, by - 14, hex('#a87a40')); R.linea(bx + 5, by + 1, bx - 3, by + 1, hex('#2a3038')); }
  const r = T.AT.atom(R, Math.round(lerp(250, 206, ease(entra))), 126, t, { s: 2, dir: -1, pose: entra < 1 ? 'camina' : encoge ? 'brazos' : 'sostiene', cara: encoge ? 'sonrisa' : pour ? 'normal' : 'sonrisa', habla: voz(t) });
  if (!encoge && r?.mano) { const [mx, my] = r.mano.map(Math.round), inc = pour ? 1 : 0;
    // el frasco de cristal con el agua de mar (tumbado al verter)
    const bx = mx - 2, by = my - 4;
    if (inc) { R.rect(bx - 13, by - 4, bx + 1, by + 5, T.C.k); R.rect(bx - 12, by - 3, bx, by + 4, hex('#d8eef4')); R.rect(bx - 11, by, bx, by + 4, hex('#3aa0b0')); R.rect(bx - 11, by, bx - 1, by, hex('#8ad8e0')); R.linea(bx - 11, by - 2, bx - 3, by - 2, hex('#ffffff'));
      R.rect(bx - 16, by - 2, bx - 14, by + 2, T.C.k); R.rect(bx - 15, by - 1, bx - 14, by + 1, hex('#3aa0b0')); }
    else { R.rect(bx - 3, by - 14, bx + 5, by + 1, T.C.k); R.rect(bx - 2, by - 13, bx + 4, by, hex('#d8eef4')); R.rect(bx - 2, by - 7, bx + 4, by, hex('#3aa0b0')); R.rect(bx - 2, by - 7, bx + 4, by - 7, hex('#8ad8e0')); R.linea(bx - 1, by - 12, bx - 1, by - 2, hex('#ffffff'));
      R.rect(bx - 1, by - 17, bx + 3, by - 14, T.C.k); R.rect(bx, by - 16, bx + 2, by - 14, hex('#a87a40')); }
    // las gotas: caen, tocan el oro, ruedan por el canto y se van
    if (pour) for (let k = 0; k < 6; k++) { const t0 = echa + 0.15 + k * 0.3, u = (t - t0) / 0.9; if (u < 0 || u > 1) continue;
      const fx = bx - 16, fy = by + 1, gxk = cx + 6 - k * 3, gy = cy - 4;
      let x, y; if (u < 0.45) { const v = u / 0.45; x = lerp(fx, gxk, v); y = lerp(fy, gy, v * v); } else { const v = (u - 0.45) / 0.55; x = gxk - v * 18 * (k % 2 ? 1 : -1); y = gy + v * v * 10; }
      const X = Math.round(x), Y = Math.round(y); R.rect(X - 1, Y - 1, X + 1, Y + 1, hex('#3aa0b0')); R.pset(X, Y - 2, hex('#3aa0b0')); R.pset(X - 1, Y - 1, hex('#ffffff')); R.pset(X + 1, Y + 1, hex('#1a6a8a')); } }
  motas(t, 6);
};

// 7 · ⏸ bajo el agua, junto a la proa del San José: la plata se ennegrece y se pega al terrón; el oro sigue igual
const p7 = (t) => {
  const o = { encuadre: 'bahia', camara: 'cerca' };
  R.copiar(gris('p7', () => { T.cartagena(R, 2, o); T.cartagenaDelante(R, 2, o); }));
  const cae = F(0.505), sal = F(0.569), azufre = F(0.597), negra = F(0.676), pega = F(0.72);
  const suelo = 148, xp = 158, xo = 192;
  // la plata y el oro caen desde la superficie
  const u1 = tramo(t, cae - 0.1, cae + 0.9), u2 = tramo(t, cae + 0.1, cae + 1.1);
  const yp = Math.round(lerp(94, suelo, ease(u1))), yo = Math.round(lerp(94, suelo, ease(u2)));
  // el terrón de las otras monedas, en la arena
  T.c_moneda(R, 116, suelo, t, { tipo: 'terron', escala: 1.6, sombra: true });
  const rueda = tramo(t, pega - 0.2, pega + 0.4), xpp = Math.round(lerp(xp, 137, ease(rueda)));
  funde(xpp - 18, yp - 16, xpp + 18, yp + 16, tramo(t, negra - 0.9, negra + 0.2),
    () => T.c_moneda(R, xpp, yp, t, { tipo: 'plata', escala: 3, inclina: u1 >= 1 ? 0.5 : 0.1, sombra: u1 >= 1 }),
    () => T.c_moneda(R, xpp, yp, t, { tipo: 'negra', escala: 3, inclina: u1 >= 1 ? 0.5 : 0.1, sombra: u1 >= 1 }));
  T.c_moneda(R, xo, yo, t, { tipo: 'oro', escala: 3, inclina: u2 >= 1 ? 0.5 : 0.1, sombra: u2 >= 1 });
  // la sal (cristalitos blancos) y el azufre (motas amarillas) rodean a la plata
  const ss = tramo(t, sal, sal + 0.5) * (1 - tramo(t, negra, negra + 0.6)), sa = tramo(t, azufre, azufre + 0.5) * (1 - tramo(t, negra, negra + 0.6));
  for (let k = 0; k < 10; k++) { const a = k * 0.63 + t * 1.6, d = 16 - Math.sin(t * 3 + k) * 3;
    if (ss > hh(k, 1, 7)) { const x = Math.round(xp + Math.cos(a) * d), y = Math.round(suelo - 4 + Math.sin(a) * d * 0.6); R.rect(x, y, x + 1, y + 1, hex('#ffffff')); R.pset(x + 1, y + 1, hex('#a8c8d0')); }
    if (sa > hh(k, 2, 7)) { const x = Math.round(xp + Math.cos(-a * 1.2 + 1) * (d - 5)), y = Math.round(suelo - 4 + Math.sin(-a * 1.2 + 1) * (d - 5) * 0.6); R.pset(x, y, hex('#f4e040')); R.pset(x + 1, y, hex('#c8b020')); } }
  // los anillos en la superficie al caer
  for (const t0 of [cae - 0.1, cae + 0.1]) { const k = tramo(t, t0, t0 + 0.8); if (k > 0 && k < 1) for (let i = -Math.round(4 + k * 10); i <= 4 + k * 10; i += 2) R.pset((t0 < cae ? xp : xo) + i, 92, hex('#e8f8ff')); }
  // Atom en la arena, a la derecha, lo señala
  T.AT.atom(R, 224, 153, t, { s: 2, dir: -1, pose: t > sal && t < pega ? 'senala' : 'quieto', cara: t > negra ? 'sorpresa' : 'normal', habla: voz(t) });
  motas(t, 7);
};

// 8 · ⏸ la casa de Cádiz, en gris: la porcelana al trasluz, y el agua resbala
const p8 = (t) => {
  const o = { encuadre: 'casa', camara: 'general' };
  const base = gris('p8', () => T.cadiz(R, 2, o)), full = gris('p8d', () => { T.cadiz(R, 2, o); T.cadizDelante(R, 2, o); });
  R.copiar(base);
  const fuego = F(0.8), alza = F(0.85), gotas = F(0.92);
  // las ascuas del brasero se encienden a color en «fired»
  const fu = tramo(t, fuego - 0.1, fuego + 0.3) * (1 - tramo(t, alza + 0.4, alza + 1.2));
  if (fu > 0) for (let k = 0; k < 18; k++) { const x = 238 + Math.round(hh(k, 3, 8) * 16), y = 150 - Math.round(hh(k, 4, 8) * 6 * fu) - Math.round(((t * 9 + k * 3) % 6) * fu);
    R.pset(x, y, Math.sin(t * 11 + k) > 0 ? hex('#ffd070') : hex('#ff8a2a')); if (k % 3 === 0) R.pset(x, y + 1, hex('#e0402a')); }
  const alto = tramo(t, alza, alza + 0.6);
  const ax = 214, r = T.AT.atom(R, ax, 156, t, { s: 2, dir: 1, pose: alto > 0 ? 'brazos' : 'sostiene', cara: t > gotas ? 'sonrisa' : 'normal', habla: voz(t) });
  if (r?.mano) { const [mx, my] = r.mano.map(Math.round), x = mx + 2, y = Math.round(my - 1 - alto * 4);
    const tz = T.c_taza(R, x, y, t, { escala: 2.6, trasluz: tramo(t, alza, alza + 0.5), gotas: t > gotas, sombra: false });
    // el frasco de agua de mar (el del vade) en la otra mano: vierte sobre la taza, y el agua resbala por fuera y gotea por el pie
    if (t > gotas - 0.3 && r.mano1) { const [bx, by0] = r.mano1.map(Math.round), by = by0 - 6, vierte = t > gotas;
      if (vierte) { R.rect(bx - 2, by - 4, bx + 12, by + 5, T.C.k); R.rect(bx - 1, by - 3, bx + 11, by + 4, hex('#d8eef4')); R.rect(bx - 1, by, bx + 10, by + 4, hex('#3aa0b0')); R.linea(bx, by - 2, bx + 8, by - 2, hex('#ffffff')); R.rect(bx + 13, by - 2, bx + 15, by + 2, T.C.k); R.rect(bx + 13, by - 1, bx + 14, by + 1, hex('#3aa0b0')); }
      else { R.rect(bx - 3, by - 14, bx + 5, by + 1, T.C.k); R.rect(bx - 2, by - 13, bx + 4, by, hex('#d8eef4')); R.rect(bx - 2, by - 7, bx + 4, by, hex('#3aa0b0')); R.rect(bx - 1, by - 17, bx + 3, by - 14, T.C.k); R.rect(bx, by - 16, bx + 2, by - 14, hex('#a87a40')); }
      const bw = (tz?.ancho ?? 13), by2 = tz?.borde ?? y - 18;
      if (vierte) for (let k = 0; k < 7; k++) { const t0 = gotas + 0.1 + k * 0.2, u = (t - t0) / 1.0; if (u < 0 || u > 1) continue;
        const sx = bx + 15, sy = by + 1, ex = x + bw + 1, ey = by2 + 2; let gx, gy;
        if (u < 0.35) { const v = u / 0.35; gx = lerp(sx, ex, v); gy = sy + (ey - sy) * v * v; } else if (u < 0.75) { const v = (u - 0.35) / 0.4; gx = ex + Math.sin(v * 3) * 1; gy = lerp(ey, y + 1, v); } else { const v = (u - 0.75) / 0.25; gx = ex - 1; gy = y + 2 + v * v * 40; }
        const X = Math.round(gx), Y = Math.round(gy); R.rect(X - 1, Y - 1, X + 1, Y + 1, hex('#3aa0b0')); R.pset(X - 1, Y - 1, hex('#ffffff')); R.pset(X + 1, Y + 1, hex('#1a6a8a')); } } }
  delanteDe(base, full);
  motas(t, 8);
};

const año = (t) => (t < P3 ? 2020 : 2022);
const efectos = [[c(0.122), 'papel'], [c(0.13), 'flash'], [c(0.254) + 0.89, 'sello'], [c(0.416), 'pop'], [c(0.618) - 0.1, 'pasos'], [c(0.683), 'flash'], [c(0.778), 'zumbido'], [c(0.94), 'brillo'],
  [P5 - 0.32, 'tapestop'], [F(0.075), 'lapiz'], [F(0.149), 'brillo'], [F(0.205), 'papel'], [F(0.262), 'chof'],
  [F(0.344), 'pop'], [F(0.38), 'burbujas'], [F(0.444) + 0.2, 'golpecito'], [F(0.505), 'chof'], [F(0.569), 'burbujas'], [F(0.72) + 0.2, 'toc'],
  [F(0.8), 'vapor'], [F(0.85) + 0.2, 'brillo'], [F(0.92), 'burbujas']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8]], { cartela: '2020', efectos, año });
''')

E['sj-ley'] = ('Lo que dice la ley', '''// SJ-LEY (frase 26): LA PAUSA «fíjate» entera, en gris azulado con Atom al doble. Cuatro planos:
// 1. «And notice this, because Spain has its reasons. For many countries,» — el puerto de Cádiz de 1706 se congela en
//    gris en «notice»; Atom entra con la maqueta de un buque de guerra en brazos y en «Spain» señala la bandera de la
//    Cruz de Borgoña del San José, que recobra el color y ondea; en «many countries» alza la maqueta.
// 2. «a sunken warship is still a piece of the state it served, wherever it lies,» — el estudio, la mesa: Atom, subido
//    al canto de la pecera, suelta la maqueta en «sunken»: rompe el agua, se hunde y levanta la arena; su banderita SIGUE
//    ONDEANDO bajo el agua; en «piece of the state» Atom la rodea con su órbita; en «wherever it lies» la tiza de la
//    pizarra pone el barquito en tres sitios del mundo.
// 3. «and a UNESCO convention from 2001 also bans trading in underwater heritage.» — ⏸ el escritorio de 1982 (gris): el
//    libro grueso (a color) con el templo de la UNESCO en la tapa; Atom lo abre en «convention», sale «2001»; en «bans»
//    una mano va a coger la moneda de oro de la página y la tapa se cierra suavemente sobre ella; la mano sale vacía.
// 4. «But Colombia isn't part of that convention, and the wreck lies in its waters.» — ⏸ la carta, el Caribe rasante
//    (gris): en «Colombia» brota la banderita de Colombia en la costa de Cartagena; en «isn't part» Atom enseña el libro
//    y sale una X entre los dos; en «wreck» la ficha del galeón se vuelca en el pecio y la línea de las aguas de
//    Colombia (a color) lo rodea.''', COMUN + r'''
const L = (f) => en('fijate', f);
const P2 = L(0.215), P3 = L(0.464), P4 = L(0.765);

// 1 · el puerto de Cádiz se congela; Atom con la maqueta señala la bandera del San José
const p1 = (t) => {
  const o = { encuadre: 'puerto', camara: 'general', luz: 'dia', zarpa: 0 };
  const T0 = 0.3, gu = tramo(t, 0.15, 0.45);
  if (gu < 1) { T.cadiz(R, Math.min(t, T0), o); T.AT.pausa(R, gu, gu > 0.5); }
  else R.copiar(gris('l1', () => T.cadiz(R, T0, o)));
  const spain = L(0.066), muchos = L(0.163);
  // la bandera de la Cruz de Borgoña en el asta de popa del San José (x 250–266, y 64–80) recobra el color y ondea en
  // «Spain»: sus píxeles salen del puerto vivo, pintado aparte, y lo demás sigue congelado en gris
  const bc = tramo(t, spain, spain + 0.3), fx = 258, fy = 72;
  if (bc > 0 && gu >= 1) { const vivo = horno('vivo', () => {}), prev = R.usar(vivo); T.cadiz(R, t, o); R.usar(prev);
    const B = R.buf; for (let y = 60; y <= 84; y++) for (let x = 246; x <= 270; x++) { const i = y * 320 + x, c = vivo[i], r0 = c & 255, g0 = (c >> 8) & 255, b0 = (c >> 16) & 255;
      if ((r0 > 140 && g0 < 120 && b0 < 120) || (r0 > 205 && g0 > 196 && b0 > 170 && Math.abs(r0 - b0) < 60)) B[i] = bc >= 1 ? c : (BAYER[((y & 3) << 2) | (x & 3)] / 16 < bc ? c : B[i]); } }
  // Atom entra con la maqueta en brazos
  const ent = tramo(t, 0.5, spain - 0.1), ax = Math.round(lerp(-10, 126, ease(ent)));
  const alza = tramo(t, muchos - 0.2, muchos + 0.3);
  const pose = t > spain && t < muchos - 0.3 ? 'senala' : alza > 0 ? 'brazos' : ent > 0 && ent < 1 ? 'camina' : 'sostiene';
  const r = T.AT.atom(R, ax, 156, t, { s: 2, dir: 1, pose: pose === 'senala' ? 'senala' : pose, cara: t > spain + 0.5 ? 'sonrisa' : 'normal', habla: voz(t) });
  if (r?.mano && pose !== 'senala') { const [mx, my] = (pose === 'brazos' ? r.mano : r.mano1).map(Math.round);
    T.c_maqueta(R, pose === 'brazos' ? mx - 6 : mx + 2, my + 3 - Math.round(alza * 6), t, { escala: 0.36, dir: 1 }); }
  if (t > spain + 0.1 && t < spain + 1.6) T.AT.anillo(R, fx, fy, 14, 11, t, tramo(t, spain + 0.1, spain + 0.6));
  if (gu >= 1) motas(t, 11);
};

// 2 · el estudio: la maqueta cae en la pecera y su banderita sigue ondeando bajo el agua
const p2 = (t) => {
  const suelta = L(0.229), pieza = L(0.324), donde = L(0.407);
  const pizarra = (R, t, [x0, y0, x1, y1]) => {
    // un mundo de tiza y el barquito que aparece en tres sitios en «wherever it lies»
    const cx = Math.round((x0 + x1) / 2), cy = Math.round(y1 - 14), tiza = hex('#e8f0e0');
    const u = tramo(t, donde - 0.6, donde);
    if (u > 0) { for (let a = 0; a < 60 * u; a++) { const p = a / 60 * Math.PI * 2; R.pset(Math.round(cx + Math.cos(p) * 11), Math.round(cy + Math.sin(p) * 9), tiza); }
      for (let k = 0; k < 3; k++) { const tk = donde + k * 0.25; if (t < tk) break; const [bx, by] = [[cx - 6, cy - 3], [cx + 5, cy + 2], [cx - 1, cy + 6]][k];
        R.linea(bx - 2, by, bx + 2, by, tiza); R.pset(bx - 1, by + 1, tiza); R.pset(bx + 1, by + 1, tiza); R.linea(bx, by - 1, bx, by - 3, tiza); R.pset(bx + 1, by - 3, hex('#f8d870')); } }
  };
  const o = { camara: 'mesa', pizarra };
  T.estudio(R, t, o);
  const ent = t < suelta ? 0.18 : 0.18 + 0.82 * tramo(t, suelta, L(0.305));
  const rp = T.c_pecera(R, 165, 146, t, { escala: 1.5, barco: true, bandera: 'borgona', entra: ent });
  // Atom, subido al canto de la pecera, la suelta; luego baja a la mesa y señala la banderita
  const baja = tramo(t, L(0.29), L(0.305) + 0.2);
  const ax = Math.round(lerp(205, 228, ease(baja))), as = Math.round(lerp(rp?.borde?.[1] ?? 76, 150, baja) - Math.sin(Math.PI * baja) * 16);
  const r = T.AT.atom(R, ax, as, t, { s: 2, dir: -1, pose: t < suelta ? 'sostiene' : t > pieza - 0.1 && t < pieza + 1.1 ? 'senala' : 'quieto', cara: t > suelta && t < suelta + 0.6 ? 'sorpresa' : 'sonrisa', habla: voz(t) });
  if (t > pieza && t < pieza + 1.6 && rp?.bandera) T.AT.anillo(R, rp.bandera[0] + 3, rp.bandera[1] + 2, 10, 8, t, tramo(t, pieza, pieza + 0.5));
};

// 3 · ⏸ el escritorio de 1982 en gris: el libro de la UNESCO se cierra sobre la mano que iba a por la moneda
const p3 = (t) => {
  const o = { encuadre: 'oficina', camara: 'cerca' };
  R.copiar(gris('l3', () => { T.partes(R, 2, o); T.partesDelante(R, 2, o); }));
  const abre = L(0.5), dosmil = L(0.544), mano = L(0.62), bans = L(0.636), sale = L(0.705);
  const lx = 150, es = 1.6, cae = tramo(t, P3 + 0.15, L(0.485));
  const ly = Math.round(170 - (1 - cae * cae) * 70);
  const ci = t < abre ? 1 : t < bans ? 1 - tramo(t, abre, abre + 0.7) : tramo(t, bans, bans + 1.0);
  // la sombra del libro que cae y el polvo al tocar la mesa
  if (cae < 1) { const w = Math.round(14 + cae * 26); R.linea(lx + 21 - w, 171, lx + 21 + w, 171, hex('#1a1e26')); }
  { const k = tramo(t, L(0.485), L(0.485) + 0.5); if (k > 0 && k < 1) for (let i = 0; i < 10; i++) { const a = i * 0.7, d = 30 + k * 16; R.pset(Math.round(lx + 21 + Math.cos(a) * d), Math.round(168 - Math.abs(Math.sin(a)) * k * 8), hex('#d8d0c0')); } }
  const rb = T.c_libro(R, lx, ly, t, { escala: es, cierra: ci, capa: 'fondo' });
  const [qx, qy] = rb?.pagina ?? [lx + 21, ly - 29];
  // la moneda de oro en la página
  T.c_moneda(R, qx, qy + 2, t, { tipo: 'oro', escala: 1.8, inclina: 0.55, sombra: true });
  // la mano que va a cogerla (entra por abajo) y sale vacía
  const va = tramo(t, mano - 0.4, bans + 0.1), vuelve = tramo(t, sale, sale + 0.6);
  const hy = Math.round(lerp(196, qy + 6, ease(va)) + (vuelve > 0 ? ease(vuelve) * 50 : 0)), hx = Math.round(qx + 8 - va * 4);
  if (va > 0 && vuelve < 1) T.brazo(R, hx + 10, 196, hx, hy, '#2a3a5a', -1, {});
  T.c_libro(R, lx, ly, t, { escala: es, cierra: ci, capa: 'tapa' });
  // 2001
  const n = tramo(t, dosmil, dosmil + 0.4) * (1 - tramo(t, sale + 0.6, sale + 0.9));
  if (n > 0) R.numero('2001', lx, ly - 66 - Math.round((1 - n) * 6), { centro: true, tam: 16 });
  // Atom, a la derecha, sobre el tablero
  const en3 = tramo(t, P3 + 0.1, P3 + 0.9);
  T.AT.atom(R, Math.round(lerp(300, 246, ease(en3))), 150, t, { s: 2, dir: -1, pose: en3 < 1 ? 'camina' : t > abre - 0.2 && t < abre + 0.7 ? 'senala' : t > sale ? 'saluda' : 'quieto', cara: t > bans && t < sale ? 'sorpresa' : t > sale ? 'guino' : 'normal', habla: voz(t) });
  motas(t, 13);
};

// 4 · ⏸ la carta, el Caribe rasante (gris): la banderita de Colombia y la línea de sus aguas alrededor del pecio
const p4 = (t) => {
  const col = L(0.814), nopart = L(0.833), pecio = L(0.92), aguas = L(0.933);
  const T0 = 2, o0 = { encuadre: 'carta', camara: 'cerca' };
  const base = horno('l4c', () => T.carta(R, T0, o0)), gb = gris('l4', () => T.carta(R, T0, o0));
  const ag = tramo(t, aguas, aguas + 1.0);
  if (ag > 0) { T.carta(R, T0, { ...o0, aguas: ag }); const B = R.buf; for (let i = 0; i < 57600; i++) if (B[i] === base[i]) B[i] = gb[i]; }
  else R.copiar(gb);
  // la ficha del galeón en el pecio; en «wreck» se vuelca
  T.c_ficha(R, 172, 99, t, { tipo: 'galeon', escala: 1.4, cae: 0.5 * tramo(t, pecio, pecio + 0.5) });
  // la banderita de Colombia brota en la costa de Cartagena
  const bu = tramo(t, col, col + 0.4);
  if (bu > 0) T.c_banderita(R, 230, 90 + Math.round((1 - ease(bu)) * 6), t, { parte: 'colombia', escala: 1.4 * ease(bu) + 0.01 });
  // Atom con el librito de la UNESCO: en «isn't part», la X entre el libro y la bandera
  const con = t > nopart - 0.3 && t < pecio;
  const r = T.AT.atom(R, 270, 150, t, { s: 2, dir: -1, pose: con ? 'sostiene' : t > aguas + 0.3 ? 'senala' : 'quieto', cara: t > nopart && t < pecio ? 'triste' : t > aguas ? 'sonrisa' : 'normal', habla: voz(t) });
  if (con && r?.mano) { const [mx, my] = r.mano.map(Math.round), lb = T.c_libro(R, mx - 6, my + 6, t, { escala: 0.55, cierra: 1 });
    if (t > nopart) { const k = tramo(t, nopart, nopart + 0.15), X0 = (lb?.tapa?.[0] ?? mx - 6) - 1, Y0 = (lb?.tapa?.[1] ?? my - 12) + 2; R.icono('X', X0, Y0, hex('#e8202a'), T.C.k, k < 1 ? 1 : 2); } }
  T.cartaDelante(R, T0, o0);
  motas(t, 14);
};

const efectos = [[0.3, 'tapestop'], [L(0.066), 'whoosh'], [L(0.163), 'pop'], [L(0.229) + 0.6, 'chof'], [L(0.305), 'burbujas'], [L(0.407), 'lapiz'],
  [L(0.485), 'toc'], [L(0.5) + 0.1, 'papel'], [L(0.544), 'pop'], [L(0.636) + 0.9, 'golpecito'], [L(0.814), 'pop'], [L(0.833) + 0.1, 'boing'], [L(0.92), 'toc'], [L(0.933), 'lapiz']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4]], { efectos, año: 2026 });
''')
