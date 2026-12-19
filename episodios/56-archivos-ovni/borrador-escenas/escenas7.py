E = {}
E['uf-cierre'] = ('Cierre', '''// UF-CIERRE (frases 26–28), sin cartela; la barra dice 2023 en el desierto, 1952 en la oficina de la CIA y 2026 en el
// resto. Nueve planos:
// 1. (E3) el desierto de noche: un agente sale de detrás de la camioneta, los tres miran la luz naranja; en «orange»
//    uno la señala y en «release» suelta sus lucecitas rojas (sorpresa);
// 2. (E2 de noche) los tres delante de la roca: él con los prismáticos, ella apunta en su libreta en «witnesses», el
//    del bigote habla por la radio en «experienced»; en «agents» él baja los prismáticos y se vuelve a hablar con ella;
// 3. (inserto, cielo pintado aquí) el brazo de un agente sube y pone el pulgar junto a la luz en «measure»; duda (el
//    pulgar sube y baja), en «far» sale el «?» y en «was» baja el brazo sin saber;
// 4. (A1, luz apagada) Atom salta a la mesa del archivo en «ask», mete la mano en la caja en «publishes» y van saliendo
//    carpetas con su tarjeta de «resuelto» (globo, dron, pájaro, satélite…); en «tell us» salen las últimas, en blanco;
// 5. (A2, luz apagada) la caja de cerca: aún salen carpetas resueltas; en «cases» sube despacio una carpeta en blanco y
//    en «doesn't know» Atom se encoge de hombros y sale el «?»;
// 6. (inserto, mesa pintada aquí) las carpetas resueltas en fila y la carpeta abierta: a la izquierda la foto de la luz,
//    a la derecha el HUECO en blanco; Atom llega en «hiding» y en «size of the gap» abre los brazos y las esquinas del
//    hueco se marcan y crecen;
// 7. (C1, 1952) el mapa de la CIA: en «seen» se clavan las chinchetas, en «explained» el oficinista las va tocando con
//    el puntero y se vuelven verdes; en «still can't» quedan tres rojas que laten; la secretaria lleva una carpeta al
//    archivador;
// 8. (J2) la mesa del estudio: Atom llega, salta en «ask you» y se sienta sobre la caja; en «cases» sale de la caja la
//    lucecita naranja y en «boxes» la señala; mira a cámara;
// 9. (J1) el estudio: Atom sentado en la caja con la lucecita encima, la lámpara se apaga despacio; en «investigate»
//    la luz da una vuelta a su alrededor y en «read you» saluda a cámara.''', r'''
const a = (f) => en('acuerdas', f), b = (f) => en('respuesta', f), c = (f) => en('pregunta', f);
const watching = a(0.1164), orange = a(0.1916), release = a(0.2427), smaller = a(0.2782), They = a(0.4144), witnesses = a(0.4669);
const experienced = a(0.5549), agents2 = a(0.5918), no = a(0.7309), measure = a(0.7819), sure = a(0.8288), far = a(0.8770), was = a(0.9636);
const So = b(0), ask = b(0.018), publishes = b(0.08), tell = b(0.1879), answer = b(0.2734), cases = b(0.361), doesnt = b(0.4443), know = b(0.47);
const files = b(0.5362), hiding = b(0.579), They2 = b(0.6644), size = b(0.6965), gap = b(0.7286), what = b(0.7692), seen = b(0.7862);
const explained = b(0.86), still = b(0.939), cant = b(0.9604);
const And = c(0), ask2 = c(0.0663), cases2 = c(0.2656), boxes = c(0.362), which = c(0.4819), investigate = c(0.6298), read = c(0.8376), comments = c(0.9212);
const P2 = They, P3 = no, P4 = So, P5 = answer, P6 = files, P7 = what, P8 = And, P9 = which;
const AT = T.AT, U = T.UF, C = T.C;
const ease = (u) => u * u * (3 - 2 * u);
const K = hex('#14101c'), PAPEL = hex('#f4f0e4'), PAPS = hex('#c8c2b0'), MANILA = hex('#d8b878'), MANS = hex('#a8884e'), VERDE = hex('#3ab85a'), VERDES = hex('#1e6a30');
const hh = (a1, b1 = 0) => { const s = Math.sin(a1 * 127.1 + b1 * 311.7) * 43758.5453; return s - Math.floor(s); };
const TIPOS = ['globo', 'dron', 'pajaro', 'satelite', 'reflejo', 'bengala'];

// ── piezas pequeñas ──
const prismaticos = (x, y, dir) => { x = Math.round(x); y = Math.round(y);
  R.rect(x - 3, y - 2, x + 3, y + 1, K); R.rect(x - 2, y - 1, x - 1, y, hex('#3a4050')); R.rect(x + 1, y - 1, x + 2, y, hex('#3a4050'));
  R.pset(dir > 0 ? x + 2 : x - 2, y - 1, hex('#9ab8d8')); R.pset(x, y - 1, hex('#5a6070')); };
const walkie = (x, y, t) => { x = Math.round(x); y = Math.round(y);
  R.rect(x - 2, y - 3, x + 1, y + 3, K); R.rect(x - 1, y - 2, x, y + 2, hex('#3a3a44')); R.linea(x, y - 8, x, y - 4, K);
  R.pset(x - 1, y - 2, Math.floor(t * 4) % 2 ? hex('#ff4a3a') : hex('#6a1a14')); R.pset(x, y + 1, hex('#6a6a74')); };
const libreta = (x, y, t, escribe) => { x = Math.round(x); y = Math.round(y);
  R.rect(x - 4, y - 4, x + 3, y + 3, K); R.rect(x - 3, y - 3, x + 2, y + 2, PAPEL); for (let yy = y - 2; yy <= y + 1; yy += 2) R.rect(x - 2, yy, x + 1, yy, hex('#8a8a96'));
  R.rect(x - 3, y - 3, x + 2, y - 3, hex('#b83a2a'));
  if (escribe) { const px = x - 2 + Math.round((Math.sin(t * 9) + 1) * 1.6), py = y - 1 + (Math.floor(t * 3) % 2); R.linea(px, py, px + 3, py - 5, K); R.pset(px + 1, py - 1, hex('#e0b040')); R.pset(px + 2, py - 3, hex('#e0b040')); } };
const linterna = (x, y, t, dir, haz) => { x = Math.round(x); y = Math.round(y);
  if (haz) { const ex = x + dir * 34 + Math.round(Math.sin(t * 0.9) * 6), ey = 158;
    for (let k = 0; k < 90; k++) { const u = hh(k, 3), v = hh(k, 4) - 0.5, px = Math.round(x + (ex - x) * u + v * u * 16 * dir * 0), py = Math.round(y + (ey - y) * u + v * u * 10); if ((px + py + Math.floor(t * 6)) % 3) R.pset(px, py, hex(u > 0.7 ? '#9a9a7a' : '#c8c49a')); }
    for (let i = -7; i <= 7; i++) for (let j = -2; j <= 2; j++) if (i * i / 49 + j * j / 4 <= 1 && (i + j) % 2 === 0) R.pset(ex + i, ey + j, hex('#b8b48a')); }
  R.rect(x - 3, y - 1, x + 2, y + 1, K); R.rect(x - 2, y, x + 1, y, hex('#5a5a66')); R.pset(x + (dir > 0 ? 2 : -3), y, hex('#fff6c0')); };
const tic = (x, y, s = 1) => { const P = [[0, 2], [1, 3], [2, 4], [3, 3], [4, 2], [5, 1], [6, 0]];
  for (const [i, j] of P) R.rect(x + i * s, y + j * s + s, x + i * s + s, y + j * s + 2 * s, K);
  for (const [i, j] of P) R.rect(x + i * s, y + j * s, x + i * s + s - 1 + (s > 1 ? 1 : 0), y + j * s + s - 1, VERDE); };
// una carpeta resuelta (cerrada, con su tarjeta de icono) o EN BLANCO (con el recuadro vacío de rayitas), x el centro, y la base
const carpetaR = (x, y, tipo, e = 1, conTic = true) => { x = Math.round(x); y = Math.round(y);
  const w = 7 * e + 4, h2 = 6 * e + 4;
  R.rect(x - w, y - h2, x + w, y, K); R.rect(x - w + 1, y - h2 + 1, x + w - 1, y - 1, MANILA); R.rect(x - w + 1, y - 1, x + w - 1, y - 1, MANS); R.rect(x - w + 1, y - h2 + 1, x + w - 1, y - h2 + 1, hex('#ecd4a0'));
  R.rect(x - w + 2, y - h2 - 1, x - w + 2 + 3 * e, y - h2, MANILA);
  if (tipo === 'blanco') { const W = 7 * e + 3, x0 = x - (W >> 1), y0 = y - h2 + 2;
    R.rect(x0, y0, x0 + W, y0 + W - 2 > y - 2 ? y - 2 : y0 + W - 2, PAPEL);
    for (let i = x0; i <= x0 + W; i++) { if (i % 2 === 0) { R.pset(i, y0, hex('#8a8a96')); R.pset(i, Math.min(y - 2, y0 + W - 2), hex('#8a8a96')); } }
    for (let j = y0; j <= Math.min(y - 2, y0 + W - 2); j++) if (j % 2 === 0) { R.pset(x0, j, hex('#8a8a96')); R.pset(x0 + W, j, hex('#8a8a96')); }
    return; }
  T.h_tarjeta(R, x - ((7 * e + 3) >> 1), y - h2 + 1, tipo, 1, e);
  if (conTic) tic(x + w - 4 * e, y - h2 - 2 * e, e > 1 ? 1 : 1); };
// el arco de una carpeta que vuela de (x0, y0) a (x1, y1) con u 0–1
const vuelo = (x0, y0, x1, y1, u, alto = 22) => [lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * Math.PI) * alto];

// ── 1 · el desierto de noche: los agentes miran la luz; en «release» suelta las rojas ──
const p1 = (t) => {
  const o = { hora: 'noche', orbe: 1, rojas: tramo(t, release - 0.15, P2 + 0.8), tanda: 3 };
  T.desierto(R, t, o);
  const w = ease(tramo(t, 0.2, 1.9)), x2 = Math.round(lerp(50, 112, w));
  R.actor(U.agente2UF, x2, 156, t, { dir: 1, anda: w > 0 && w < 1, dedo: t > orange - 0.1 && t < smaller + 1.2, sorpresa: t > release + 0.1 && t < release + 1.6 });
  const prism = t > watching && t < release + 0.4;
  const r1 = R.actor(U.agente1UF, 144, 154, t, { dir: 1, sostiene: prism ? [158, 133] : false, sorpresa: t > release + 0.4 && t < P2 - 0.3 });
  if (prism && r1.mano) prismaticos(r1.mano[0], r1.mano[1] - 1, 1);
  const r3 = R.actor(U.agente3UF, 174, 155, t, { dir: 1, sostiene: [189, 145], sorpresa: t > release + 0.2 && t < release + 1.8 });
  if (r3.mano) linterna(r3.mano[0], r3.mano[1], t, 1, true);
  T.desiertoDelante(R, t, o);
};

// ── 2 · los tres delante de la roca: prismáticos, libreta y radio ──
const p2 = (t) => {
  const o = { hora: 'noche', camara: 'cerca', orbe: 1 };
  T.desierto(R, t, o);
  const baja = t > agents2 - 0.05;
  const r1 = R.actor(U.agente1UF, 122, 160, t, { dir: baja ? 1 : -1, sostiene: baja ? false : [121, 139], habla: baja && t < P3 - 0.2 && Math.sin(t * 8) > -0.2, dedo: baja && t > agents2 + 0.5 && t < agents2 + 1.3 });
  if (!baja && r1.mano) prismaticos(r1.mano[0], r1.mano[1] - 1, -1);
  const escribe = t > witnesses - 0.1 && t < agents2 - 0.1;
  const r3 = R.actor(U.agente3UF, 160, 161, t, { dir: -1, sostiene: [157, 147], sonrisa: t > agents2 + 0.6, salto: t > agents2 + 0.9 && t < agents2 + 1.1 ? 1 : 0 });
  if (r3.mano) libreta(r3.mano[0], r3.mano[1], t, escribe);
  const radio = t > experienced - 0.3;
  const r2 = R.actor(U.agente2UF, 214, 160, t, { dir: -1, sostiene: radio ? [212, 140] : false, habla: radio && t < agents2 + 0.8 && Math.sin(t * 9) > -0.3 });
  if (radio && r2.mano) walkie(r2.mano[0], r2.mano[1], t);
  T.desiertoDelante(R, t, o);
};

// ── 3 · el pulgar ante la luz (cielo y desierto pintados aquí: fondo local) ──
let F3 = null;
const fondo3 = () => {
  if (F3) return F3;
  F3 = R.nuevo(); const prev = R.usar(F3);
  const CIE = ['#060818', '#0a0e22', '#0e132c', '#121838', '#161c42', '#1c2050', '#24265a', '#2e2a5e', '#3a2e60', '#48325e'].map(hex);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const f = Math.min(CIE.length - 1.001, y / 14), i = Math.floor(f), d = f - i;
    const um = ((x & 1) * 2 + (y & 1)) / 4 + ((x >> 1 & 1) + (y >> 1 & 1) * 2) / 16; R.pset(x, y, CIE[Math.min(CIE.length - 1, i + (d > um ? 1 : 0))]); }
  // la Vía Láctea en diagonal (lejos del año y de la zona de Atom)
  for (let k = 0; k < 2600; k++) { const u = hh(k, 11), v = (hh(k, 12) + hh(k, 13) - 1) * 14, x = Math.round(u * 270), y = Math.round(105 - u * 0.4 * 270 + v);
    if (y < 0 || y > 118 || (x < 175 && y < 22)) continue; const c = hh(k, 14); R.pset(x, y, hex(c < 0.5 ? '#2a2e5e' : c < 0.85 ? '#3c3e72' : '#6a6aa0')); }
  // las mesas lejanas (techo plano, cara iluminada por la luna), la loma media y el primer término
  const mesa = [[0, 136], [18, 134], [30, 128], [70, 128], [78, 134], [120, 136], [132, 131], [150, 131], [158, 135], [200, 136], [214, 126], [262, 126], [270, 133], [320, 135]];
  for (let x = 0; x < 320; x++) { let yy = 136; for (let i = 0; i < mesa.length - 1; i++) if (x >= mesa[i][0] && x <= mesa[i + 1][0]) yy = lerp(mesa[i][1], mesa[i + 1][1], (x - mesa[i][0]) / (mesa[i + 1][0] - mesa[i][0]));
    for (let y = Math.round(yy); y < 180; y++) R.pset(x, y, hh(x, y) < 0.06 ? hex('#3a3460') : hex('#2c2852'));
    R.pset(x, Math.round(yy), hex('#4a4478')); if ((x % 9) < 2) for (let y = Math.round(yy) + 2; y < Math.round(yy) + 7; y++) R.pset(x, y, hex('#25224a')); }
  for (let x = 0; x < 320; x++) { const yy = Math.round(146 + Math.sin(x * 0.03) * 3 + Math.sin(x * 0.11 + 1) * 1.5);
    for (let y = yy; y < 180; y++) R.pset(x, y, hh(x * 3, y) < 0.08 ? hex('#22203e') : hex('#1a1832')); R.pset(x, yy, hex('#34305a')); }
  for (let x = 0; x < 320; x++) { const yy = Math.round(160 + Math.sin(x * 0.02 + 2) * 4 + Math.sin(x * 0.09) * 1.5);
    for (let y = yy; y < 180; y++) R.pset(x, y, hh(x, y * 7) < 0.1 ? hex('#16142a') : hex('#0e0c1c')); R.pset(x, yy, hex('#2a2846')); }
  // matas de salvia, piedras y hierbas a contraluz en el primer término
  for (let y = 162; y < 180; y += 2) for (let x = (y * 7) % 5; x < 320; x += 5 + (x % 3)) if (hh(x, y) < 0.35) R.pset(x, y, hex('#24223a'));
  for (let k = 0; k < 40; k++) { const x = Math.round(hh(k, 71) * 320), y = Math.round(156 + hh(k, 72) * 22); R.linea(x, y, x - 1, y - 3 - Math.round(hh(k, 73) * 3), hex('#3a3a50')); R.linea(x + 1, y, x + 2, y - 4, hex('#2a2a40')); }
  for (let k = 0; k < 34; k++) { const x = Math.round(hh(k, 21) * 320), y = Math.round(164 + hh(k, 22) * 14), r = 2 + Math.round(hh(k, 23) * 4);
    for (let i = -r - 2; i <= r + 2; i++) for (let j = -r; j <= 0; j++) if (i * i / ((r + 2) * (r + 2)) + j * j / (r * r) <= 1 && hh(i + x, j + y) < 0.8) R.pset(x + i, y + j, j < -r + 2 && hh(i, k) < 0.6 ? hex('#5a6a70') : hh(i, j + k) < 0.3 ? hex('#3a4a50') : hex('#1e2a2e'));
    if (k % 3 === 0) { R.rect(x + r + 4, y - 2, x + r + 8, y, hex('#24222e')); R.rect(x + r + 5, y - 2, x + r + 7, y - 2, hex('#4a4660')); } }
  // el árbol de Josué a la izquierda (silueta con borde de luna)
  const ar = (x0, y0, x1, y1, w) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)); for (let i = 0; i <= n; i++) { const x = Math.round(lerp(x0, x1, i / n)), y = Math.round(lerp(y0, y1, i / n)); R.rect(x - w, y, x + w, y, hex('#0c0a16')); R.pset(x - w, y, hex('#2e2c4a')); } };
  ar(44, 166, 44, 118, 2); ar(44, 132, 30, 112, 1); ar(44, 126, 60, 104, 1); ar(30, 112, 28, 98, 1); ar(60, 104, 64, 92, 1);
  for (const [x, y] of [[28, 96], [64, 90], [44, 116]]) for (let i = -4; i <= 4; i++) { R.linea(x, y, x + i, y - 5 + Math.abs(i) / 2, hex('#141228')); R.pset(x + i, y - 5 + Math.abs(i) / 2, hex('#3a3858')); }
  R.usar(prev); return F3;
};
const LX = 176, LY = 126;
const p3 = (t) => {
  R.copiar(fondo3());
  // estrellas que titilan, nubes de tres tonos a tres velocidades, murciélagos, un satélite y una fugaz
  for (let k = 0; k < 90; k++) { const x = Math.round(hh(k, 31) * 319), y = Math.round(hh(k, 32) * 118); if ((x > 274 && y < 48) || (x < 175 && y < 22)) continue;
    const tw = Math.sin(t * (2 + hh(k, 33) * 3) + k) > 0.2; R.pset(x, y, tw ? hex('#f4f0ff') : hex('#8a8ab8')); if (hh(k, 34) < 0.15 && tw) { R.pset(x - 1, y, hex('#6a6aa0')); R.pset(x + 1, y, hex('#6a6aa0')); } }
  [[0.6, 50, ['#3a3a72', '#2c2e60', '#565a94'], 4], [1.4, 76, ['#463e7a', '#34306a', '#6a5a96'], 4], [2.4, 98, ['#5a4478', '#42345e', '#8a6a8a'], 3]].forEach(([v, y0, col, n], L) => {
    for (let i = 0; i < n; i++) { const w = 46 + hh(i, L + 40) * 44, x = ((hh(i, L + 41) * 440 + t * v) % 440) - 70, y = y0 + Math.round(hh(i, L + 42) * 12);
      for (let j = 0; j < 5; j++) { const a0 = Math.round(x + j * 4 + (j === 0 ? 8 : 0)), a1 = Math.round(x + w * (1 - j * 0.16) - (j === 0 ? 8 : 0));
        for (let xx = a0; xx <= a1; xx++) { if (xx < 0 || xx > 319 || (xx > 274 && y < 48) || (xx < 175 && y < 22)) continue; const cc = j === 0 ? col[2] : j === 4 ? col[1] : col[0]; if (j === 3 && (xx + y) % 2) continue; R.pset(xx, y + j, hex(cc)); } } } });
  for (let k = 0; k < 2; k++) { const u = ((t * 0.09 + k * 0.5) % 1), x = Math.round(lerp(-10, 330, u)), y = Math.round(70 + k * 22 + Math.sin(t * 2 + k) * 6), f = Math.floor(t * 10 + k) % 2;
    R.pset(x, y, K); R.pset(x - 1, y - f, K); R.pset(x + 1, y - f, K); R.pset(x - 2, y - 1 + f, K); R.pset(x + 2, y - 1 + f, K); }
  { const u = (t * 0.035) % 1, x = Math.round(lerp(190, 260, u)), y = Math.round(lerp(60, 30, u)); if (Math.sin(t * 3) > -0.6) R.pset(x, y, hex('#e8e8ff')); }
  // la otra pareja en la loma: su camioneta con los faros y una linterna que barre
  { const x = 236, y = 146; R.rect(x, y - 4, x + 9, y - 1, K); R.rect(x + 2, y - 6, x + 6, y - 4, K); R.pset(x + 9, y - 2, hex('#fff0a0')); R.pset(x + 10, y - 2, hex('#a8a070'));
    const lx = 222 + Math.round(Math.sin(t * 1.3) * 3); R.pset(lx, 144, Math.sin(t * 5) > -0.5 ? hex('#fff6c0') : hex('#7a7458')); R.pset(lx, 145, K); }
  // la luz naranja, que late (no se sabe si es pequeña y cerca o enorme y lejos)
  const late = 1 + Math.sin((t - P3) * 2.4) * 0.12 + (t > sure && t < far + 0.6 ? Math.sin(t * 7) * 0.12 : 0);
  T.c_orbe(R, LX, LY, t, { r: 3, halo: 1.15 * late });
  // el brazo sube, el pulgar se pone junto a la luz, duda y baja
  const sube = ease(tramo(t, P3 + 0.05, measure)), baja = ease(tramo(t, was - 0.1, was + 0.75));
  const duda = t > sure && t < was ? Math.round(Math.sin((t - sure) * 5) * 2) : 0;
  const wx = Math.round(lerp(200, 173, sube) - baja * 10), wy = Math.round(lerp(210, 141, sube) + baja * 70) + duda;
  if (sube > 0 && wy < 200) {
    const sx = wx - 26, sy = 196;
    T.brazo(R, sx, sy, wx, wy, '#3e4660', 1, { sombra: false });
    // el pulgar levantado (sobre la mano canónica)
    const px = wx + 2, py = wy - 4;
    R.rect(px - 1, py - 7, px + 3, py, K); R.rect(px, py - 6, px + 2, py, hex('#f6c290')); R.rect(px + 2, py - 5, px + 2, py, hex('#d48a5a')); R.rect(px, py - 6, px + 1, py - 6, hex('#ffe0c0'));
    // el borde de la mano que mira a la luz toma su naranja
    R.pset(px + 3, py - 4, hex('#ffb060')); R.pset(px + 3, py - 3, hex('#ffb060'));
    // la línea de puntos que «mide» del pulgar a la luz
    if (t > measure && t < was) { const n = Math.floor(((t - measure) * 10) % 3); for (let k = 0; k < 6; k++) if ((k + n) % 3) R.pset(px + 1 + Math.round((LX - px - 1) * k / 6), py - 8 + Math.round((LY + 4 - py + 8) * k / 6), hex('#ffe0a0')); }
  }
  const q = tramo(t, far, far + 0.3); if (q > 0) R.icono('?', LX + 9, Math.round(LY - 18 - q * 4), hex('#ffe070'), hex('#1a1020'), 2);
};

// ── 4 · el archivo a oscuras: Atom sube a la mesa y vacía la caja ──
const SALE4 = [];
for (let i = 0; i < 11; i++) { const izq = i % 2 === 0, col = Math.floor(i / 2);
  SALE4.push({ t0: publishes + 0.15 + i * (tell - publishes - 0.4) / 9 + (i >= 9 ? 0.35 : 0), tipo: i >= 9 ? 'blanco' : TIPOS[i % 6],
    x: izq ? 106 + (col % 3) * 13 : 180 + (col % 3) * 14 + (col > 2 ? 6 : 0), y: izq ? (col < 3 ? 133 : 137) : (col < 3 ? 133 : 137) }); }
SALE4[9].x = 118; SALE4[9].y = 139; SALE4[10].x = 194; SALE4[10].y = 139;
const p4 = (t) => {
  const o = { encuadre: 'sala', luz: 'apagada', caja: 1 };
  T.archivo(R, t, o);
  // Atom: llega por el suelo, salta a la mesa en «ask», camina hasta la caja y mete la mano en «publishes»
  const w = ease(tramo(t, P4 + 0.05, ask + 0.35)), sj = tramo(t, ask + 0.35, ask + 0.85), w2 = ease(tramo(t, ask + 0.85, publishes + 0.05));
  let ax, ay;
  if (sj <= 0) { ax = lerp(60, 88, w); ay = 166; } else if (sj < 1) { ax = lerp(88, 118, sj); ay = lerp(166, 133, sj) - Math.sin(sj * Math.PI) * 14; } else { ax = lerp(118, 136, w2); ay = 133; }
  const saca = t > publishes - 0.05 && t < tell + 0.2, mira = t > tell + 0.3;
  // las carpetas que ya han caído (detrás del vuelo)
  for (const s of SALE4) { const u = tramo(t, s.t0, s.t0 + 0.55); if (u <= 0) continue;
    if (u >= 1) carpetaR(s.x, s.y, s.tipo, 1, s.tipo !== 'blanco'); }
  AT.atom(R, Math.round(ax), Math.round(ay), t, { dir: mira ? -1 : 1, pose: (w > 0 && w < 1) || (w2 > 0 && w2 < 1) ? 'camina' : saca ? 'sostiene' : mira ? 'senala' : 'quieto',
    cara: t > tell + 0.1 && t < tell + 1.2 ? 'sorpresa' : saca ? 'sonrisa' : 'normal' });
  for (const s of SALE4) { const u = tramo(t, s.t0, s.t0 + 0.55); if (u <= 0 || u >= 1) continue;
    const [x, y] = vuelo(158, 117, s.x, s.y, ease(u), 20); carpetaR(x, y, s.tipo, 1, false); }
  T.archivoDelante(R, t, o);
};

// ── 5 · la caja de cerca: las últimas carpetas y la carpeta en blanco; Atom se encoge de hombros ──
const SALE5 = [[P5 + 0.05, 'dron', 104, 118], [P5 + 0.55, 'pajaro', 118, 126], [P5 + 1.05, 'satelite', 96, 132]];
const p5 = (t) => {
  const o = { encuadre: 'sala', camara: 'cerca', luz: 'apagada', caja: 1 };
  const r = T.archivo(R, t, o);
  for (const [t0, tipo, x1, y1] of SALE5) { const u = tramo(t, t0, t0 + 0.6); if (u <= 0) continue;
    const [x, y] = u >= 1 ? [x1, y1] : vuelo(160, 80, x1, y1, ease(u), 26); carpetaR(x, y, tipo, 2, u >= 1); }
  // la carpeta en blanco sube despacio de la caja y se queda flotando encima
  const sb = ease(tramo(t, cases - 0.1, doesnt - 0.2)); if (sb > 0) { const y = Math.round(lerp(84, 58, sb) + Math.sin(t * 2.2) * (sb >= 1 ? 1.5 : 0)); carpetaR(160, y, 'blanco', 2);
    if (sb >= 1 && Math.sin(t * 3) > 0) for (const [dx, dy] of [[-22, -16], [22, -14], [-20, 2], [21, 3]]) R.pset(160 + dx, y + dy, hex('#fff6d0')); }
  const [axr, ayr] = r.atom ?? [214, 160];
  const encoge = t > doesnt - 0.1;
  AT.atom(R, axr + 6, ayr, t, { s: 2, dir: -1, pose: encoge ? 'brazos' : t > P5 + 0.1 && t < cases - 0.3 ? 'senala' : 'quieto', cara: encoge ? 'triste' : t > cases && t < doesnt ? 'sorpresa' : 'normal', habla: 0 });
  const q = tramo(t, know, know + 0.3); if (q > 0) R.icono('?', 192, Math.round(98 - q * 6), hex('#ffe070'), hex('#1a1020'), 2);
  T.archivoDelante(R, t, o);
};

// ── 6 · la mesa de cerca (pintada aquí: fondo local): las resueltas en fila y la carpeta con el hueco ──
let F6 = null;
const fondo6 = () => {
  if (F6) return F6;
  F6 = R.nuevo(); const prev = R.usar(F6);
  // el tablero de nogal: tablas, juntas, vetas, nudos y la luz cálida de la lámpara
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const tabla = Math.floor((y + 4) / 22), off = hh(tabla, 5) * 40, veta = Math.sin((x + off) * 0.06 + Math.sin(x * 0.013 + tabla) * 3 + y * 0.5) ;
    const d = Math.hypot((x - 150) / 1.6, y - 92) / 170, luz = Math.max(0, 1 - d);
    const base = [0x4a, 0x2e, 0x1c], cl = [0x9a, 0x64, 0x3a];
    let r = lerp(base[0], cl[0], luz), g = lerp(base[1], cl[1], luz), bb = lerp(base[2], cl[2], luz);
    const calma = x > 268 && y < 50;   // la zona de Atom: madera tranquila, sin vetas
    if (calma) { /* nada */ } else if (veta > 0.82) { r *= 0.8; g *= 0.8; bb *= 0.8; } else if (veta < -0.9) { r *= 1.08; g *= 1.06; bb *= 1.04; }
    if (hh(x, y) < 0.05) { r *= 0.88; g *= 0.88; bb *= 0.88; }
    if ((y + 4) % 22 === 0) { const q = calma ? 0.8 : 0.45; r *= q; g *= q; bb *= q; } else if ((y + 4) % 22 === 1 && !calma) { r *= 1.15; g *= 1.12; bb *= 1.1; }
    R.pset(x, y, (0xff000000 | (Math.min(255, bb | 0) << 16) | (Math.min(255, g | 0) << 8) | Math.min(255, r | 0)) >>> 0); }
  for (const [x, y] of [[40, 120], [250, 40], [96, 170], [300, 128]]) { R.disco(x, y, 3, hex('#3a2010')); R.disco(x, y, 1.6, hex('#5a3418')); }
  // el vade de cuero verde bajo las carpetas
  R.rect(84, 58, 300, 168, hex('#14281c'));
  for (let y = 60; y <= 166; y++) for (let x = 86; x <= 298; x++) { const d = Math.hypot((x - 160) / 1.5, y - 96) / 140, l = Math.max(0, 1 - d), m = hh(x >> 1, y >> 1);
    R.pset(x, y, m < 0.12 ? hex('#1a3424') : l > 0.55 && m > 0.9 ? hex('#4a7a5a') : l > 0.4 ? hex('#2e5a40') : l > 0.2 ? hex('#26503a') : hex('#1e3a2a')); }
  for (let x = 88; x < 297; x += 3) { R.pset(x, 62, hex('#6a9a7a')); R.pset(x, 164, hex('#6a9a7a')); } for (let y = 64; y < 163; y += 3) { R.pset(88, y, hex('#6a9a7a')); R.pset(296, y, hex('#6a9a7a')); }
  // el tampón y su sello de visto, un taco de notas, una foto suelta, la goma y un clip sobre el vade
  R.rect(232, 74, 262, 92, K); R.rect(233, 75, 261, 91, hex('#3a3a44')); R.rect(235, 77, 259, 89, hex('#1e6a30')); for (let x = 236; x < 259; x += 2) R.pset(x, 80 + (x % 3), hex('#2e8a46'));
  R.rect(268, 66, 276, 86, K); R.rect(269, 67, 275, 78, hex('#8a3a2a')); R.rect(268, 79, 276, 86, hex('#5a5a62')); R.rect(269, 85, 275, 85, hex('#2e8a46'));
  R.rect(240, 100, 270, 124, K); R.rect(241, 101, 269, 123, hex('#f0d860')); for (let y = 105; y < 121; y += 3) R.rect(244, y, 262 - (y % 5), y, hex('#b8a040'));
  R.rect(226, 132, 256, 156, K); R.rect(227, 133, 255, 155, hex('#f4f0e4')); R.rect(229, 135, 253, 149, hex('#3a4a6a')); R.rect(229, 145, 253, 149, hex('#5a5a48')); R.disco(240, 140, 2, hex('#ffb050'));
  R.rect(96, 140, 106, 146, K); R.rect(97, 141, 105, 145, hex('#e8a0a8')); R.rect(97, 141, 100, 145, hex('#4a6ab0'));
  R.rect(92, 128, 99, 131, hex('#c0c4cc')); R.rect(93, 129, 98, 130, hex('#1e3a2a'));
  // la caja volcada arriba a la izquierda, con la boca hacia las carpetas
  T.c_caja(R, 40, 74, 0, { escala: 2.6, abre: 1, contenido: true, tono: 1 });
  // cosas de la mesa: lápices, clips, la regla, la lupa y un posavasos
  R.linea(20, 150, 60, 140, K); R.linea(20, 149, 60, 139, hex('#e0b040')); R.pset(60, 139, hex('#3a3a3a')); R.pset(20, 149, hex('#e88a9a'));
  R.linea(26, 160, 70, 158, K); R.linea(26, 159, 70, 157, hex('#3a6ab8')); R.pset(70, 157, hex('#3a3a3a'));
  for (const [x, y] of [[14, 120], [24, 126], [64, 124]]) { R.rect(x, y, x + 5, y + 2, hex('#9aa0aa')); R.rect(x + 1, y + 1, x + 4, y + 1, hex('#4a2e1c')); }
  R.rect(8, 168, 78, 173, K); R.rect(9, 169, 77, 172, hex('#d8c890')); for (let x = 11; x < 77; x += 3) R.rect(x, 169, x, x % 15 === 2 ? 171 : 170, hex('#5a4a2a'));
  R.usar(prev); return F6;
};
const FILA6 = [[110, 84, 'globo'], [140, 84, 'dron'], [170, 84, 'pajaro'], [200, 84, 'satelite'], [110, 110, 'reflejo'], [140, 110, 'bengala'], [170, 110, 'globo'], [200, 110, 'dron']];
const p6 = (t) => {
  R.copiar(fondo6());
  // las resueltas se colocan en fila, una tras otra
  FILA6.forEach(([x, y, tipo], i) => { const u = ease(tramo(t, P6 + i * 0.12, P6 + 0.4 + i * 0.12)); if (u <= 0) return;
    const [xx, yy] = u >= 1 ? [x, y] : vuelo(56, 70, x, y, u, 10); carpetaR(xx, yy, tipo, 2, u >= 1); });
  // la carpeta abierta: la foto de la luz a la izquierda y el hueco a la derecha
  const X0 = 112, Y0 = 122, X1 = 226, Y1 = 164;
  R.rect(X0 - 1, Y0 - 1, X1 + 3, Y1 + 3, hex('#1a1008')); R.rect(X0, Y0, X1, Y1, MANILA); R.rect(X0, Y1, X1, Y1, MANS);
  R.rect(X0 + 3, Y0 + 3, 167, Y1 - 3, PAPEL); R.rect(171, Y0 + 3, X1 - 3, Y1 - 3, PAPEL); R.rect(169, Y0, 169, Y1, MANS);
  R.rect(X0 + 7, Y0 + 7, 150, Y0 + 30, K); R.rect(X0 + 8, Y0 + 8, 149, Y0 + 29, hex('#141a34'));
  for (let k = 0; k < 14; k++) R.pset(X0 + 9 + Math.round(hh(k, 61) * 38), Y0 + 9 + Math.round(hh(k, 62) * 18), hex('#6a6aa0'));
  R.rect(X0 + 8, Y0 + 25, 149, Y0 + 29, hex('#1e1a2e')); T.c_orbe(R, 136, Y0 + 15, t, { r: 1.5, halo: 0.7 });
  R.rect(147, Y0 + 5, 151, Y0 + 9, hex('#c0c4cc')); R.rect(148, Y0 + 6, 150, Y0 + 8, hex('#8a8e96'));
  for (let yy = Y0 + 33; yy < Y1 - 4; yy += 3) R.rect(X0 + 7, yy, 160 - (yy % 7), yy, hex('#9a9aa2'));
  // el hueco: un recuadro vacío de rayitas; en «size of the gap» sus esquinas se marcan y crecen
  const hx0 = 178, hy0 = Y0 + 8, hx1 = X1 - 10, hy1 = Y1 - 8;
  for (let x = hx0; x <= hx1; x++) if (((x + Math.floor(t * 4)) >> 1) % 2) { R.pset(x, hy0, hex('#8a8a96')); R.pset(x, hy1, hex('#8a8a96')); }
  for (let y = hy0; y <= hy1; y++) if (((y + Math.floor(t * 4)) >> 1) % 2) { R.pset(hx0, y, hex('#8a8a96')); R.pset(hx1, y, hex('#8a8a96')); }
  const mk = ease(tramo(t, size - 0.1, gap + 0.2)), cr = Math.round(mk * 4) + (t > gap && Math.sin(t * 8) > 0 ? 1 : 0);
  if (mk > 0) { const col = hex('#ff9a3a'), L2 = 6;
    for (const [cx, cy, sx, sy] of [[hx0 - cr, hy0 - cr, 1, 1], [hx1 + cr, hy0 - cr, -1, 1], [hx0 - cr, hy1 + cr, 1, -1], [hx1 + cr, hy1 + cr, -1, -1]]) {
      R.rect(Math.min(cx, cx + sx * L2), cy, Math.max(cx, cx + sx * L2), cy + (sy > 0 ? 1 : -1) * 0, col); R.rect(cx, Math.min(cy, cy + sy * L2), cx, Math.max(cy, cy + sy * L2), col);
      R.rect(Math.min(cx, cx + sx * L2), cy + sy, Math.max(cx, cx + sx * L2), cy + sy, hex('#7a3a10')); } }
  // la taza que humea abajo a la derecha
  R.disco(290, 150, 11, K); R.disco(290, 150, 10, hex('#e8e2d4')); R.disco(290, 150, 7, hex('#3a2010')); R.disco(288, 148, 2, hex('#6a4024'));
  R.rect(300, 147, 306, 153, K); R.rect(301, 148, 305, 152, hex('#e8e2d4')); R.rect(302, 149, 304, 151, hex('#4a2e1c'));
  for (let k = 0; k < 3; k++) { const ph = (t * 0.6 + k / 3) % 1, y = Math.round(138 - ph * 26); for (let j = 0; j < 4; j++) R.pset(Math.round(288 + k * 3 + Math.sin(ph * 6 + j + k) * 3), y - j, (y + j) % 2 ? hex('#cfc8bc') : hex('#a8a29a')); }
  // Atom llega en «hiding» y en «size of the gap» abre los brazos junto al hueco
  const w = ease(tramo(t, hiding - 0.3, They2 + 0.1)), ax = Math.round(lerp(338, 258, w));
  AT.atom(R, ax, 160, t, { s: 2, dir: -1, pose: w > 0 && w < 1 ? 'camina' : t > size - 0.1 ? 'brazos' : t > They2 ? 'senala' : 'quieto', cara: t > size ? 'sonrisa' : 'normal', habla: t > They2 && t < size && Math.sin(t * 8) > 0 ? 0.6 : 0 });
};

// ── 7 · la oficina de la CIA (1952): lo que se vio, lo que se explicó y lo que todavía no ──
const PINES = [[40, 56], [50, 67], [46, 77], [60, 52], [64, 70], [72, 59], [78, 77], [85, 53], [90, 67], [97, 59], [101, 75], [108, 57], [111, 67], [70, 85]];
const ROJAS7 = [4, 9, 12];
const p7 = (t) => {
  const o = { encuadre: 'cia', chinchetas: 0 };
  T.oficina52(R, t, o);
  // las chinchetas: se clavan en «seen», se vuelven verdes en «explained» y quedan tres rojas en «still»
  let pin = null;
  PINES.forEach(([x, y], i) => { const ap = tramo(t, seen - 0.15 + i * 0.07, seen + i * 0.07); if (ap <= 0) return;
    const roja = ROJAS7.includes(i), orden = PINES.length - ROJAS7.length, k = i - ROJAS7.filter((r) => r < i).length;
    const tv = explained + (roja ? 99 : k * (still - explained - 0.2) / orden), verde = t > tv;
    if (!roja && t > tv - 0.25 && t < tv + 0.1) pin = [x, y];
    const col = roja && t > still ? (Math.sin(t * 6) > 0 ? hex('#ff3a2a') : hex('#b81e14')) : verde ? VERDE : hex('#f0e8d0'), dy = ap < 1 ? -2 : 0;
    R.linea(x + 1, y + 1, x + 3, y + 3, hex('#5a5040')); R.rect(x - 2, y - 2 + dy, x + 2, y + 2 + dy, K); R.rect(x - 1, y - 1 + dy, x + 1, y + 1 + dy, col); R.pset(x - 1, y - 1 + dy, hex('#ffffff'));
    if (roja && t > still) { const rr = 4 + ((t * 2) % 1) * 3; R.anillo(x, y, rr, hex('#ff5a3a')); } });
  if (!pin) pin = t < explained ? PINES[Math.min(PINES.length - 1, Math.floor(tramo(t, seen, explained) * PINES.length))] : t > still ? PINES[ROJAS7[Math.floor(t * 1.5) % 3]] : [88, 70];
  // el oficinista con el puntero
  const shrug = t > cant;
  const r1 = R.actor(U.oficinistaCiaUF, 128, 152, t, { dir: -1, sostiene: shrug ? false : [126, 126], brazos: shrug, habla: t > seen && t < still && Math.sin(t * 7) > 0.2, sorpresa: t > still && t < cant });
  if (!shrug && r1.mano) { R.linea(r1.mano[0], r1.mano[1], pin[0] + 2, pin[1] + 2, K); R.linea(r1.mano[0], r1.mano[1] - 1, pin[0] + 2, pin[1] + 1, hex('#8a5a2a')); R.pset(pin[0] + 2, pin[1] + 1, hex('#e8e0d0')); }
  // la secretaria lleva una carpeta al archivador
  const w = ease(tramo(t, P7 + 0.3, explained + 0.9)), sx = Math.round(lerp(184, 254, w));
  const r2 = R.actor(U.secretariaCiaUF, sx, 154, t, { dir: 1, anda: w > 0 && w < 1, sostiene: true, sonrisa: w >= 1 });
  if (r2.mano) { R.rect(r2.mano[0] - 3, r2.mano[1] - 5, r2.mano[0] + 4, r2.mano[1] + 1, K); R.rect(r2.mano[0] - 2, r2.mano[1] - 4, r2.mano[0] + 3, r2.mano[1], MANILA); R.rect(r2.mano[0] - 2, r2.mano[1] - 5, r2.mano[0], r2.mano[1] - 5, hex('#c84a3a')); }
  T.oficina52Delante(R, t, o);
};

// ── 8 · la mesa del estudio: Atom se sube a la caja y se sienta; sale la lucecita ──
const p8 = (t) => {
  const o = { camara: 'mesa' };
  T.estudio(R, t, o);
  const BX = 160, BY = 146, ES = 2.4, tapa = Math.round(BY - 10 * ES - 3 * ES);
  T.c_caja(R, BX, BY, t, { escala: ES, tono: 0 });
  // la lucecita sale de la caja en «cases» y flota encima
  const sl = ease(tramo(t, cases2 - 0.2, boxes - 0.1));
  // Atom llega, salta en «ask you» y se sienta en la tapa (las piernas cuelgan por delante)
  const w = ease(tramo(t, P8 + 0.05, ask2 + 0.05)), sj = tramo(t, ask2 + 0.05, ask2 + 0.6);
  let ax, as;
  if (sj <= 0) { ax = lerp(236, 196, w); as = 150; } else if (sj < 1) { ax = lerp(196, BX, sj); as = lerp(150, tapa + 14, sj) - Math.sin(sj * Math.PI) * 18; } else { ax = BX; as = tapa + 14; }
  if (sl > 0 && sl < 1) { const ly = Math.round(lerp(tapa + 4, tapa - 36, sl)); T.c_orbe(R, BX + 4, ly, t, { r: 3, halo: 1.4 }); }
  AT.atom(R, Math.round(ax), Math.round(as), t, { s: 2, dir: t > cases2 && t < boxes + 0.5 ? 1 : -1, pose: w > 0 && w < 1 ? 'camina' : t > boxes - 0.05 && t < P9 - 0.6 ? 'senala' : 'quieto',
    cara: sl > 0 && sl < 1 ? 'sorpresa' : t > boxes + 0.5 ? 'sonrisa' : 'normal', habla: t > ask2 + 0.6 && t < cases2 && Math.sin(t * 8) > 0 ? 0.6 : 0 });
  if (sl >= 1) T.c_orbe(R, BX + 4 + Math.round(Math.sin(t * 1.4) * 3), tapa - 36 + Math.round(Math.sin(t * 2.1) * 2), t, { r: 3, halo: 1.5 });
  T.estudioDelante(R, t, o);
};

// ── 9 · el estudio: Atom sentado en la caja, la lucecita encima; la lámpara se apaga despacio y queda su luz ──
const p9 = (t) => {
  const apaga = ease(tramo(t, P9 + 0.4, comments - 0.2));
  const o = { lampara: lerp(1, 0.1, apaga) };
  T.estudio(R, t, o);
  const BX = 150, BY = 172, ES = 2.4, tapa = Math.round(BY - 10 * ES - 3 * ES);
  T.c_caja(R, BX, BY, t, { escala: ES, tono: 2 });
  const vuelta = tramo(t, investigate - 0.1, read - 0.15), ang = vuelta * Math.PI * 2, gira = vuelta > 0 && vuelta < 1;
  const lx = BX + 18 + Math.round(gira ? Math.sin(ang) * 30 - 18 * Math.sin(ang * 0.5) * 0 : Math.sin(t * 1.2) * 3) - (gira ? 18 * (1 - Math.cos(ang)) / 2 * 0 : 0);
  const ly = tapa - 34 + Math.round(gira ? (1 - Math.cos(ang)) * 6 : Math.sin(t * 2) * 2);
  const detras = gira && Math.sin(ang) < -0.2 && Math.cos(ang) < 0;
  if (detras) T.c_orbe(R, lx, ly, t, { r: 3, halo: 1.6 });
  const saluda = t > read - 0.1;
  AT.atom(R, BX, tapa + 14, t, { s: 2, dir: gira ? (Math.sin(ang) > 0 ? 1 : -1) : 1, pose: saluda ? 'saluda' : t < investigate - 0.2 ? 'piensa' : 'quieto',
    cara: t > comments ? 'guino' : saluda ? 'sonrisa' : gira ? 'sorpresa' : 'normal', habla: t < investigate && Math.sin(t * 8) > 0.3 ? 0.6 : 0 });
  T.estudioDelante(R, t, o);
  // la habitación se apaga y queda la luz naranja (un pase por toda la pantalla)
  if (apaga > 0) { const B = R.buf, k = 1 - 0.55 * apaga;
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, cc = B[i], d = Math.hypot(x - lx, (y - ly) * 1.2), lu = Math.max(0, 1 - d / 70) * apaga;
      const f = k + (1 - k) * Math.min(1, lu * 1.6), r = Math.min(255, (cc & 255) * f + lu * 90), g = Math.min(255, ((cc >> 8) & 255) * f + lu * 40), bb = ((cc >> 16) & 255) * f;
      B[i] = (0xff000000 | (Math.round(bb) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0; } }
  if (!detras) T.c_orbe(R, lx, ly, t, { r: 3, halo: 1.6 });
};

const efectos = [[0.4, 'pasos'], [release, 'brillo'], [witnesses, 'lapiz'], [experienced, 'bip'], [P3 + 0.1, 'whoosh'], [far, 'pop'],
  [ask + 0.35, 'boing'], [publishes + 0.15, 'papel'], [publishes + 1.4, 'papel'], [tell + 0.1, 'pop'],
  [answer + 0.05, 'papel'], [cases, 'whoosh'], [know, 'pop'], [files, 'papel'], [size, 'brillo'],
  [seen, 'golpecito'], [explained + 0.1, 'tic'], [still, 'aviso'], [P8 + 0.1, 'pasos'], [ask2 + 0.05, 'boing'], [cases2, 'brillo'], [investigate, 'brillo'], [read, 'pop']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9]],
  { efectos, año: (t) => t < P4 ? 2023 : t >= P7 && t < P8 ? 1952 : 2026 });
''')
