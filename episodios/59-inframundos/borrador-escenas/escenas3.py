E = {}
E['in-colina'] = ('La colina', '''// IN-COLINA (frases 9–11), cartela «1974». Doce planos:
//  1. (1974) el campo de Lintong: tres campesinos cavan y Atom espera el agua con un vaso; el cubo sube con tierra seca;
//  2. el pozo en corte: salen los trozos del hombre de barro; GAG 3: Atom baja en el cubo y le pone un brazo en el cuello;
//  3. la fosa enterrada: Atom cae con su farol por el hueco y el ejército se enciende fila a fila;
//  4. (fondo local) la crónica desplegada: Atom la recorre con la lupa y no hay soldados; los de barro esperan debajo;
//  5. el estudio: Atom clava varitas en la colina de la maqueta y las de encima de la sala se tiñen de plata;
//  6. (2020) la noche del láser: el haz cruza la colina, el vapor chisporrotea; el río de la nube no está demostrado;
//  7. la colina en corte: el vapor sube por las grietas y Atom lo olfatea y se tapa la nariz;
//  8. el museo: Atom viene con una pala a abrir la tumba, le paran y la decisión es suya;
//  9. (1999) el taller: el guerrero con sus colores, el aire seco que lo toca y la pintura que empieza a caer;
// 10. la armadura de cerca: la pintura se riza y cae; GAG 4: el copo se le queda pegado a Atom en la mano;
// 11. (2020) la tierra de la colina: una lucecita baja hacia la oscuridad y se apaga;
// 12. la verja: el guardia cierra el candado y Atom deja la pala.''', r'''
const a = (f) => en('pozo', f), b = (f) => en('fijate', f), c = (f) => en('abrir', f);
// los cortes, en la palabra: «about a mile», «Below», «and the chronicler», «measured», «they reported», «but mercury»,
// «So why», «the soldiers were painted», «the lacquer», «Think of», «so China»
const P2 = a(0.217), P3 = a(0.553), P4 = a(0.832), P5 = b(0.088), P6 = b(0.405), P7 = b(0.717), P8 = c(-0.004), P9 = c(0.258), P10 = c(0.5), P11 = c(0.71), P12 = c(0.829);
const K = T.C.k, clamp = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v)), suave = (u) => u * u * (3 - 2 * u), pul = (t, p, q) => tramo(t, p, p + 0.2) - tramo(t, q - 0.2, q);
const mz = (p, q, u) => { u = clamp(u); const f = (d) => Math.round(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const H = (...v) => v.map((q) => hex(q)), ton = (r, v, x, y) => r[clamp(Math.floor(v + by(x, y)), 0, r.length - 1)];
const luz = (cx, cy, rx, ry, col, f) => { for (let y = Math.max(0, Math.ceil(cy - ry)); y <= Math.min(179, cy + ry); y++) for (let x = Math.max(0, Math.ceil(cx - rx)); x <= Math.min(319, cx + rx); x++) { const d = 1 - Math.hypot((x - cx) / rx, (y - cy) / ry); if (d > 0) R.pset(x, y, mz(R.pget(x, y), col, f * d * (0.75 + by(x, y) * 0.5))); } };
const chispa = (x, y, r, f = 1) => { if (f <= 0) return; const n = Math.round(r * f), W = hex('#ffffff'); x = Math.round(x); y = Math.round(y); for (let i = -n; i <= n; i++) { R.pset(x + i, y, Math.abs(i) > n * 0.6 ? hex('#c8dcf0') : W); R.pset(x, y + i, Math.abs(i) > n * 0.6 ? hex('#c8dcf0') : W); } };
const atom = (x, y, t, o = {}) => { const s = o.s ?? 1, al = o.salto ?? 0; if (o.sombra !== false) for (let i = -8 * s; i <= 8 * s; i++) for (let j = -1; j <= 1; j++) if ((i / (8 * s)) ** 2 + j * j * 0.45 < 1) { const X = Math.round(x + i), Y = Math.round(y + j); if (Y < 180) R.pset(X, Y, mz(R.pget(X, Y), K, 0.42 / (1 + al * 0.06))); } return T.AT.atom(R, x, y - al, t, o); };
const farolillo = (m, t, o = {}) => T.c_gagIN(R, m[0], m[1] - 1, t, { tipo: 'farol', cuelga: true, escala: 0.62, ...o });
// una pala pequeña: el puño en (x, y) y la hoja a l px en la dirección ang
const pala = (x, y, ang, l = 17) => { const dx = Math.cos(ang), dy = Math.sin(ang), M = H('#7a5230', '#c89a5e'), F = H('#5a6472', '#9aa8b4', '#e0e8ee'); for (const bo of [1, 0]) { for (let i = -5; i <= l; i++) for (let w = -bo; w <= 1 + bo; w++) R.pset(Math.round(x + dx * i - dy * w), Math.round(y + dy * i + dx * w), bo ? K : M[w ? 0 : 1]); for (let i = l; i <= l + 8 + bo; i++) { const an = (i > l + 5 ? 4.2 - (i - l - 5) * 1.1 : 3.8) + bo; for (let w = -an; w <= an; w += 0.5) R.pset(Math.round(x + dx * i - dy * (w + 0.5)), Math.round(y + dy * i + dx * (w + 0.5)), bo ? K : F[w < -1.5 ? 2 : w > 1.5 ? 0 : 1]); } } };
// un brazo suelto de barro: del hombro (x, y) hacia ang, con las rayas de la manga y la mano abierta
const BAR = H('#4a281c', '#8a5440', '#b87a5c', '#d89c78', '#f2c8a4');
const brazoBarro = (x, y, ang) => { const dx = Math.cos(ang), dy = Math.sin(ang), P = (u, v, q) => R.pset(Math.round(x + dx * u - dy * v), Math.round(y + dy * u + dx * v), q);
  for (const bo of [1, 0]) { for (let u = -bo; u <= 17 + bo; u += 0.5) { const w = 4.6 - u * 0.07 + bo; for (let v = -w; v <= w; v += 0.5) P(u, v, bo ? K : Math.floor(u) % 4 === 3 ? BAR[1] : v < -1.6 ? BAR[4] : v > 2 ? BAR[1] : BAR[3 - (u % 4 > 2 ? 1 : 0)]); }
    for (let u = 16; u <= 22 + bo; u += 0.5) { const w = 4.4 + bo; for (let v = -w; v <= w; v += 0.5) P(u, v, bo ? K : v < -2 ? BAR[4] : v > 3 ? BAR[2] : BAR[3]); } } 
  // los dedos separados, como quien saluda, y el pulgar
  for (const bo of [1, 0]) for (const [u0, v0, u1, v1] of [[21, -3.6, 28, -7.4], [22, -1.4, 30.5, -2.4], [22, 1.2, 30, 2.6], [21, 3.4, 27.5, 7.2], [17.5, -4, 21, -9.5]]) for (let q = 0; q <= 1; q += 0.05) for (let e = -0.6 - bo; e <= 0.6 + bo; e += 0.4) for (let d = -bo; d <= bo; d++) { const U = lerp(u0, u1, q) + d; if (bo && U < 22 && Math.abs(lerp(v0, v1, q) + e) < 4) continue; P(U, lerp(v0, v1, q) + e, bo ? K : BAR[e < 0 ? 4 : 3]); }
  for (let v = -3; v <= 3; v += 0.5) P(16, v, BAR[1]); };
const cesta = (x, y, llena) => { const M = H('#5a3a1c', '#9a6c34', '#cc9c54', '#ecc884'); for (let j = 0; j < 7; j++) { const w = 6 - j * 0.35; for (let i = -7; i <= 7; i++) if (Math.abs(i) <= w + 1) R.pset(x + i, y - 6 + j, Math.abs(i) > w || j === 6 ? K : M[((i + j * 2) & 3) === 0 ? 1 : j === 0 ? 3 : 2]); } if (llena) for (let j = 0; j < 4; j++) for (let i = -5 + j; i <= 5 - j; i++) R.pset(x + i, y - 7 - j, H('#8a6434', '#b88c50', '#e2c084')[j === 3 || i < -2 ? 2 : i > 2 ? 0 : 1]); };
const tierraVuela = (x, y, t, t0, dir, k = 0) => { const u = (t - t0) / 0.6; if (u <= 0 || u >= 1) return; for (let i = 0; i < 9; i++) { const vx = (12 + hs(i, k, 3) * 26) * dir, vy = 20 + hs(i, k, 4) * 20; const X = Math.round(x + vx * u), Y = Math.round(y - vy * u + 34 * u * u); R.rect(X, Y, X + (i & 1), Y + (i % 3 === 0 ? 1 : 0), H('#7a5630', '#b88c50', '#e2c084')[i % 3]); } };

// ── 1 ── el campo: cavan, suben la tierra, la vuelcan; Atom espera con su vaso
const agua = a(0.175);
const p1 = (t) => {
  const O = { encuadre: 'campo', camara: 'general', gira: t < 3.2 ? 0.25 : t < agua + 0.3 ? 1.5 : 0, cubo: suave(tramo(t, 3.2, agua + 0.2)) }, g = T.colina(R, t, O), m = g.manivela ?? [196, 118];
  // la campesina da vueltas a la manivela; el del sombrero lleva la cesta al montón, la vuelca y vuelve
  R.actor(EL.campesina3IN, 192, 158, t, { dir: -1, sostiene: t < agua + 0.3 ? m : false, sorpresa: t > agua + 0.4, quieto: false });
  const pic = (t * 1.15) % 1, golpe = pic > 0.55; // la pala del que está dentro: sube y cae
  const h1 = R.actor(EL.campesino2IN, 145, 176 - (golpe ? 0 : 2), t, { dir: 1, sostiene: [163, golpe ? 158 : 152], enfado: golpe && t < agua, sorpresa: t > agua + 0.4 });
  if (h1?.mano) pala(h1.mano[0], h1.mano[1], golpe ? 0.05 : -0.8, golpe ? 3 : 9);
  T.colinaDelante(R, t, O);
  tierraVuela(166, 158, t, Math.floor(t * 1.15) / 1.15 + 0.5, 1, Math.floor(t * 1.15));
  const v = tramo(t, 1.4, 2.6), v2 = tramo(t, 3.3, 4.6), x1 = lerp(214, 238, v) - lerp(0, 18, v2), va = (v > 0 && v < 1) || (v2 > 0 && v2 < 1);
  const h2 = R.actor(EL.campesino1IN, Math.round(x1), 170, t, { dir: v2 > 0 ? -1 : 1, anda: va, sostiene: true, habla: v2 >= 1 && t < agua && Math.sin(t * 9) > 0, sonrisa: v2 > 0.9, sorpresa: t > agua + 0.5 });
  if (h2?.mano) cesta(Math.round(h2.mano[0] + (v2 > 0 ? -3 : 3)), Math.round(h2.mano[1] + 4), v2 === 0 && t < 2.9);
  if (t > 2.7 && t < 3.4) for (let k = 0; k < 2; k++) tierraVuela(258, 156, t, 2.7 + k * 0.12, 0.6, k);
  if (t > agua + 0.2) for (let k = 0; k < 12; k++) { const e = (t * 0.9 + hs(k, 40)) % 1; R.rect(Math.round(148 + hs(k, 41) * 10), Math.round(143 + e * e * 18), Math.round(148 + hs(k, 41) * 10) + (k & 1), Math.round(143 + e * e * 18), hex(k % 2 ? '#e2c084' : '#8a6434')); }
  // Atom, con el vaso en alto, da un salto cuando la voz dice «water»… y el cubo trae tierra seca
  const u = tramo(t, 1.5, 2.9), sa = t > 4.3 && t < agua ? Math.abs(Math.sin((t - 4.3) * 7)) * 7 : 0, seco = t > agua + 0.35;
  const A = atom(lerp(76, 122, u), 170, t, { dir: 1, pose: u > 0 && u < 1 ? 'camina' : seco ? 'sostiene' : 'saluda', cara: seco ? 'triste' : 'sonrisa', salto: sa });
  T.c_gagIN(R, A.mano[0] + 1, A.mano[1] + 1, t, { tipo: 'vaso', escala: 0.75 });
};

// ── 2 ── el pozo en corte y el GAG 3
const saca = a(0.374), hombre = a(0.468), encaja = a(0.49);
const p2 = (t) => {
  const cu = 1 - suave(tramo(t, 9.6, 11.2)), O = { encuadre: 'campo', camara: 'cerca', trozos: tramo(t, saca, hombre), cubo: cu, gira: t > 9.6 && t < 11.2 ? 1.5 : 0 }, g = T.colina(R, t, O);
  // arriba: la campesina señala la colina en «from the hill» y luego baja el cubo con la manivela
  R.actor(EL.campesina3IN, 194, 64, t, { dir: t < 8.6 ? 1 : -1, dedo: t > 6.9 && t < 8.4, habla: t > 6.6 && t < 8.2 && Math.sin(t * 9) > 0, sostiene: t >= 8.9 && t < 11.4 ? [196, 42] : false, sorpresa: t > encaja + 0.5 });
  // abajo: cavan, tiran de los trozos y se quedan de piedra
  const tira = t > saca && t < hombre, cava = t < saca - 0.2, gol = (t * 1.5) % 1 > 0.5;
  const c1 = R.actor(EL.campesino1IN, 121, 150, t, { dir: 1, sostiene: cava ? [140, gol ? 144 : 132] : tira ? [138, 138 + Math.round(Math.sin(t * 14))] : false, enfado: tira, sorpresa: t > hombre && t < encaja + 0.9, dedo: t > encaja + 0.9 });
  if (cava && c1?.mano) pala(c1.mano[0], c1.mano[1], gol ? 0.75 : -0.4, 9);
  const c2 = R.actor(EL.campesino2IN, 206, 150, t, { dir: -1, sostiene: cava ? [196, gol ? 132 : 144] : tira ? [204, 138 - Math.round(Math.sin(t * 14))] : false, enfado: tira, sorpresa: t > hombre && t < encaja + 0.6, sonrisa: t > encaja + 0.8 });
  if (cava && c2?.mano) pala(c2.mano[0], c2.mano[1], gol ? Math.PI + 0.4 : Math.PI - 0.75, 9);
  if (cava) { const n = Math.floor(t * 1.5); tierraVuela(152, 148, t, n / 1.5 + 0.33, 1, n); tierraVuela(192, 148, t, n / 1.5, -1, n + 5); }
  T.colinaDelante(R, t, O);
  // Atom baja de pie en el cubo con el brazo de barro y se lo pone… en el cuello
  const cx = 160 + Math.round(Math.sin(t * 1.7) * 1.4), cy = Math.round(lerp(104, 74, cu)), tapa = []; for (let y = cy + 1; y <= cy + 9; y++) for (let x = cx - 6; x <= cx + 6; x++) tapa.push([x, y, R.pget(x, y)]);
  if (t > 9.3) {
    const pone = suave(tramo(t, encaja - 0.45, encaja)), ya = t >= encaja, err = t > encaja + 0.85;
    if (ya) brazoBarro(176, 113, -Math.PI / 2 + Math.sin((t - encaja) * 18) * 0.25 * Math.max(0, 1 - (t - encaja) * 1.3));
    const A = T.AT.atom(R, cx, cy + 5, t, { dir: 1, pose: ya ? (err ? 'piensa' : 'brazos') : 'sostiene', cara: err ? 'sorpresa' : 'sonrisa' });
    for (const [x, y, q] of tapa) R.pset(x, y, q);
    if (!ya) brazoBarro(lerp(A.mano[0] + 1, 176, pone), lerp(A.mano[1] + 1, 113, pone), lerp(-0.2, -Math.PI / 2, pone));
    if (ya && t < encaja + 0.35) tierraVuela(176, 110, t, encaja, 1, 3);
    if (err) R.bocadillo(cx - 14, cy - 13, { icono: '?' });
  }
};

// ── 3 ── la fosa enterrada: fila a fila
let CLARO = null;
const claro = () => { if (CLARO) return CLARO; const mx = R.nuevo().fill(0xff000000), tmp = R.nuevo(), su = (q) => (q & 255) + ((q >> 8) & 255) + ((q >> 16) & 255);
  for (const y of [70, 112, 154]) for (const x of [10, 85, 160, 235, 310]) { const prev = R.usar(tmp); try { T.colina(R, 0, { encuadre: 'fosa', camara: 'general', epoca: 'enterrada', haz: 0, farol: [x, y] }); } finally { R.usar(prev); } for (let i = 0; i < 57600; i++) if (su(tmp[i]) > su(mx[i])) mx[i] = tmp[i]; } return (CLARO = mx); };
const ejercito = a(0.62), soldados = a(0.68), protege = a(0.768), FILAS = [150, 122, 102, 89, 79, 70, 60, 46];
const p3 = (t) => {
  const cae = tramo(t, P3 + 0.05, P3 + 0.75), x = lerp(178, 134, tramo(t, P3 + 1.1, soldados - 0.3)), an = t > P3 + 1.1 && t < soldados - 0.3, L = [x + 7, 146];
  const O = { encuadre: 'fosa', camara: 'general', epoca: 'enterrada', haz: 1, farol: cae >= 1 ? L : [170, lerp(20, 146, cae)] }; const M = claro(); T.colina(R, t, O);
  // la luz corre de la primera fila al fondo, un escalón por fila, de «whole army» a «soldiers»
  const u = tramo(t, ejercito - 0.5, soldados + 0.7) * (FILAS.length - 1), n = Math.floor(u), f = clamp((u - n) * 2.2), lim = n >= FILAS.length - 1 ? FILAS.at(-1) : lerp(FILAS[n], FILAS[n + 1], suave(f)), B = R.buf;
  if (u > 0) for (let y = Math.max(0, Math.floor(lim) - 8); y < 180; y++) { const k = clamp((y - lim + 8) / 12) * (y < lim + 12 ? 1 : 0.86); for (let q = 0; q < 320; q++) { const i = y * 320 + q; B[i] = mz(B[i], M[i], k * (0.92 + Math.sin(t * 6 + q * 0.03) * 0.05)); } }
  T.colinaDelante(R, t, O);
  // Atom cae por el hueco del pozo, aterriza entre polvo, se acerca a la primera fila y acaba firme como un soldado más
  const y = lerp(-6, 158, cae * cae), firme = t > protege - 0.1, asombro = t > ejercito && t < protege - 0.4;
  const A = atom(cae < 1 ? 178 : x, cae < 1 ? y : 158, t, { sombra: cae >= 1, dir: an ? -1 : 1, pose: cae < 1 ? 'brazos' : an ? 'camina' : firme ? 'saluda' : 'sostiene', cara: cae < 1 || asombro ? 'sorpresa' : 'sonrisa' });
  farolillo(firme ? A.mano1 : A.mano, t); if (cae >= 1) for (let k = 0; k < 10; k++) { const e = (t - P3 - 0.75) / 0.8; if (e < 1) { const X = 178 + (k - 4.5) * (2 + e * 5), Y = 157 - Math.sin(e * 3.1) * (3 + hs(k, 1) * 5); R.rect(Math.round(X), Math.round(Y), Math.round(X) + 1, Math.round(Y), hex(k % 2 ? '#e0c09a' : '#a08468')); } }
};

// ── 4 ── (fondo local) la crónica desplegada en su vitrina, los guerreros y la puerta que da a la colina
let SALA = null;
const BAMBU = H('#6a4a24', '#94702f', '#bc9448', '#dcb868', '#f2d890'), TELA = H('#241a34', '#30223f', '#3c2c4c', '#4a385a', '#5a486a'), PIEDRA = H('#3a3440', '#4c4450', '#625862', '#7c7078', '#988c90', '#b8acac'), NOG = H('#2a1610', '#4a2a1a', '#6e4226', '#925c34', '#b87c48'), TX = 18, TW = 6, TN = 40;
const sala = () => { if (SALA) return SALA; SALA = R.nuevo(); const prev = R.usar(SALA), P = R.pset; try {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    if (y < 16) { P(x, y, ton(H('#120e1c', '#1c1628', '#282036'), 0.4 + (y > 12 ? 1.2 : 0) + (x % 40 < 2 ? -0.6 : 0.2) + (hs(x >> 1, y >> 1, 1) - 0.5) * 0.5, x, y)); continue; }
    if (y < 106) { const g = x % 52, l = 1.7 + (g < 1 ? -1.7 : g < 2 ? 1 : 0) + Math.sin(g / 52 * 3.14) * 0.5 + (hs(x, y >> 1, 2) - 0.5) * 0.6 + (((x + y) % 6 === 0 && (x - y) % 6 === 0) ? 1 : 0) - (y < 24 ? 0.8 : 0); P(x, y, ton(TELA, l, x, y)); continue; }
    if (y < 124) { const g = x % 40, m = y - 106; P(x, y, m < 2 ? NOG[4] : m === 2 || m > 15 ? NOG[0] : g < 2 || g > 37 ? NOG[1] : m < 5 || m > 12 ? NOG[3] : ton(NOG, 1.8 + Math.sin(x * 0.23 + Math.sin(y * 0.8) * 1.6) * 0.8, x, y)); continue; }
    // el suelo de piedra pulida, en perspectiva, con los reflejos
    const f = (y - 118) / 62, X = (x - 160) / f, j = Math.floor(Math.log(f + 0.06) * 6), jf = Math.log(f + 0.06) * 6 - j, i = Math.floor(X / 46 + (j & 1) * 0.5), fx = X / 46 + (j & 1) * 0.5 - i; P(x, y, ton(PIEDRA, 1.7 + f * 1.1 + (hs(i, j, 3) - 0.5) * 1.1 + (jf < 0.09 || fx < 0.03 ? -1.5 : fx < 0.06 ? 0.7 : 0) + (hs(x, y, 4) - 0.5) * 0.4 + (Math.sin(X * 0.09 + y * 0.6) > 0.93 ? 0.8 : 0), x, y)); }
  // el carril de los focos
  R.rect(10, 11, 272, 13, K); R.rect(10, 11, 272, 11, hex('#6a6478')); for (let k = 0; k < 6; k++) { const x = 30 + k * 44; R.rect(x - 4, 13, x + 4, 21, K); R.rect(x - 3, 14, x + 3, 19, hex('#4a4458')); R.rect(x - 3, 14, x - 2, 19, hex('#8a849a')); R.rect(x - 2, 20, x + 2, 21, hex('#fff0c0')); }
  // la vitrina: marco de nogal con filo de latón, el fondo de seda y las tiras
  R.rect(10, 28, 266, 100, K); R.rect(11, 29, 265, 99, NOG[3]); R.rect(11, 29, 265, 30, NOG[4]); R.rect(11, 97, 265, 99, NOG[1]); R.rect(14, 32, 262, 95, K); for (let y = 33; y < 95; y++) for (let x = 15; x < 262; x++) P(x, y, ton(H('#14202c', '#1c2c3a', '#26394a', '#324a5c'), 1.1 + (y < 38 ? 1 : 0) + ((x + y) % 5 === 0 ? 0.6 : 0), x, y)); for (const x of [12, 264]) R.rect(x, 33, x, 94, hex('#d8a848'));
  for (let k = 0; k < TN; k++) { const x0 = TX + k * TW, d = Math.round(hs(k, 5) * 2 - 1), y0 = 38 + d, y1 = 89 + d; for (let y = y0; y <= y1; y++) for (let i = 0; i < 5; i++) { const n = Math.abs(y - (52 + hs(k, 6) * 22)) < 0.8; P(x0 + i, y, y === y0 || y === y1 ? BAMBU[0] : n ? BAMBU[1] : ton(BAMBU, 3.1 - i * 0.42 + (i === 0 ? 0.5 : 0) + (hs(k, 7) - 0.5) * 0.9 + (hs(x0 + i, y >> 2, 8) - 0.5) * 0.7, x0 + i, y)); } R.rect(x0 + 5, y0 + 1, x0 + 5, y1 + 2, hex('#0c1218'));
    // los trazos: puntos y rayitas, nunca caracteres; las últimas tiras, en blanco
    if (k < 34) for (let y = 43 + d; y < 86; y += 3) { if ((y > 45 && y < 49) || (y > 77 && y < 81)) continue; const q = hs(k, y, 9); if (q < 0.18) continue; const T0 = hex('#2a1a14'); if (q < 0.55) R.rect(x0 + 1, y, x0 + 3, y, T0); else if (q < 0.8) { P(x0 + 1, y, T0); P(x0 + 3, y + 1, T0); } else { P(x0 + 2, y - 1, T0); R.rect(x0 + 1, y, x0 + 3, y, T0); } } }
  for (const y of [47, 79]) for (let x = TX - 1; x < TX + TN * TW; x++) { const o = Math.round(Math.sin(x * 1.05) * 0.8); P(x, y + o, hex('#c23a34')); P(x, y + o + 1, hex('#6a1a20')); }
  // lo que la crónica sí cuenta, pintado sobre las tiras: el cielo de estrellas, el río de plata con su barca y el palacio
  const tinta = (x0, x1, col, f) => { for (let y = 51; y <= 76; y++) for (let x = x0; x <= x1; x++) if ((x - TX) % TW !== 5) P(x, y, mz(R.pget(x, y), col, f)); };
  tinta(TX + 24, TX + 58, hex('#1e2a5a'), 0.9); for (let k = 0; k < 15; k++) { const x = TX + 26 + Math.floor(hs(k, 11) * 30), y = 53 + Math.floor(hs(k, 12) * 21); P(x, y, hex('#ffe890')); if (k % 4 === 0) { for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) P(x + i, y + j, hex('#e8b848')); P(x, y, hex('#ffffff')); } }
  tinta(TX + 84, TX + 124, hex('#6a4a3a'), 0.55); for (let x = TX + 84; x <= TX + 124; x++) { const y = 64 + Math.sin(x * 0.16) * 6; for (let j = -4; j <= 4; j++) P(x, Math.round(y + j), Math.abs(j) === 4 ? hex('#2a3444') : ton(H('#6a7c92', '#9ab0c4', '#d4e2ee', '#ffffff'), 1.6 - j * 0.35 + Math.sin(x * 0.7 + j) * 0.7, x, Math.round(y + j))); } R.poligono([[TX + 98, 59], [TX + 112, 59], [TX + 109, 63], [TX + 101, 63]], hex('#8a2a20')); R.linea(TX + 105, 52, TX + 105, 59, K); R.poligono([[TX + 106, 52], [TX + 112, 57], [TX + 106, 57]], hex('#f4ead0'));
  tinta(TX + 150, TX + 184, hex('#d89a4a'), 0.5); for (const [y, w] of [[56, 9], [63, 13]]) { R.poligono([[TX + 167 - w - 3, y + 1], [TX + 167 - w + 3, y - 3], [TX + 167 + w - 3, y - 3], [TX + 167 + w + 3, y + 1]], hex('#2a4a44')); R.rect(TX + 167 - w + 3, y + 2, TX + 167 + w - 3, y + 5, hex('#b0302a')); for (let i = -w + 5; i < w - 2; i += 4) R.rect(TX + 167 + i, y + 2, TX + 167 + i, y + 5, hex('#5a1418')); } R.rect(TX + 151, 71, TX + 183, 75, hex('#c8b090')); for (let i = 0; i < 32; i += 6) R.rect(TX + 151 + i, 71, TX + 151 + i, 75, hex('#8a745a'));
  // el rodapié donde camina Atom
  R.rect(10, 100, 266, 103, K); R.rect(10, 100, 266, 101, hex('#e8bc5c')); R.rect(10, 102, 266, 102, hex('#a87830'));
  // la puerta abierta, con la colina al sol
  R.rect(277, 74, 319, 150, K); R.rect(279, 76, 319, 150, NOG[3]); R.rect(279, 76, 319, 77, NOG[4]); R.rect(284, 81, 319, 150, K); for (let y = 82; y <= 150; y++) for (let x = 285; x < 320; x++) { const s = 112 - clamp((x - 288) / 14) * 16 + Math.sin(x * 0.9) * 1.2; P(x, y, y > 132 ? ton(H('#8a7450', '#b89c6c', '#dcc490'), 1 + (y - 132) * 0.06 + (hs(x, y, 14) - 0.5), x, y) : y > s ? ton(H('#1e3c24', '#2c5430', '#3e6e38', '#5a8a44', '#80aa54'), 2 + Math.sin(x * 1.1) * Math.sin(y * 0.9) * 1.3 - (y - s) * 0.02, x, y) : ton(H('#5a9ed8', '#78b4e2', '#98c8ea', '#d8ecf4'), (y - 82) / 11, x, y)); }
  for (let y = 124; y < 176; y++) { const w = (y - 124) * 0.9; for (let x = Math.round(284 - w); x < 320; x++) P(x, y, y < 151 && x > 284 ? R.pget(x, y) : mz(R.pget(x, y), hex('#fff0c0'), by(x, y) < 0.42 ? 0.35 : 0.08)); }
  // la peana larga de los guerreros
  for (let x = 24; x <= 252; x++) for (let y = 148; y <= 158; y++) P(x, y, y === 148 || y === 158 || x === 24 || x === 252 ? K : y < 152 ? ton(PIEDRA, 4.4 + (hs(x >> 2, y, 15) - 0.5), x, y) : ton(PIEDRA, 2 + (x % 38 < 1 ? -1.4 : 0) + (hs(x, y, 16) - 0.5) * 0.5, x, y)); for (let x = 22; x <= 258; x++) for (let y = 159; y < 163; y++) P(x, y, mz(R.pget(x, y), K, 0.45 - (y - 159) * 0.1));
  } finally { R.usar(prev); } return SALA; };
const palabra = a(0.95), ellos = a(0.965), mirad = b(0.0);
const p4 = (t) => {
  R.copiar(sala()); const W = hex('#fff0c0');
  // el polvo en la luz de los focos; en la puerta, un pájaro y la sombra de una nube
  for (let k = 0; k < 26; k++) { const x = 20 + hs(k, 1, 21) * 240 + Math.sin(t * 0.7 + k) * 4, y = 22 + ((hs(k, 2, 21) * 120 + t * (2 + k % 3)) % 120); if (Math.sin(t * 1.8 + k * 2.1) > 0) R.pset(Math.round(x), Math.round(y), mz(R.pget(Math.round(x), Math.round(y)), W, 0.6)); }
  R.recorte([285, 82, 319, 131]); for (let k = 0; k < 2; k++) { const x = 285 + ((t * 9 + k * 17) % 44), y = 88 + k * 5 + Math.sin(t * 2 + k); const al = Math.sin(t * 11 + k) > 0 ? 1 : 0; R.pset(x, y, K); R.pset(x - 1, y - al, K); R.pset(x + 1, y - al, K); } R.recorte(null);
  // Atom recorre la crónica con la lupa: estrellas, río, palacio… y tiras en blanco
  const u = tramo(t, P4 - 0.2, palabra - 0.15), x = lerp(44, 220, u), fin = u >= 1, avisa = t > mirad - 0.1, dir = fin && !avisa ? (Math.sin(t * 9) > 0 ? 1 : -1) : 1;
  // cada parte que pasa bajo la lupa se enciende un momento
  if (!fin) luz(x + 20, 62, 26, 34, W, 0.4);
  // los guerreros: penumbra, y en «them» se les enciende la luz uno tras otro
  for (let k = 0; k < 8; k++) { const X = 40 + k * 28, e = tramo(t, ellos - 0.35 + (7 - k) * 0.09, ellos + (7 - k) * 0.09); if (e > 0) { luz(X, 128, 17, 40, hex('#ffd890'), 0.55 * e); }
    const an = []; for (let y = 104; y < 153; y++) for (let q = X - 13; q <= X + 13; q++) an.push(R.buf[y * 320 + q]);
    T.c_guerrero(R, X, 152, t, { escala: 1.5, cara: k % 6, dir: k > 3 ? 1 : -1 }); if (e < 1) { let z = 0; for (let y = 104; y < 153; y++) for (let q = X - 13; q <= X + 13; q++) { const i = y * 320 + q; if (R.buf[i] !== an[z++]) R.buf[i] = mz(R.buf[i], hex('#1c1428'), 0.5 * (1 - e)); } } }
  // el cordón de los postes de latón, por delante
  for (let k = 0; k < 6; k++) { const x0 = 26 + k * 45; R.rect(x0 - 1, 150, x0 + 1, 166, K); R.rect(x0, 150, x0, 165, hex('#e8bc5c')); R.rect(x0 - 3, 166, x0 + 3, 167, K); R.rect(x0 - 2, 149, x0 + 2, 151, hex('#ffe08a')); if (k < 5) for (let i = 1; i < 44; i++) { const y = 153 + Math.round(Math.sin(i / 44 * Math.PI) * 5); R.rect(x0 + i, y, x0 + i, y + 1, hex(i % 4 < 2 ? '#c23a4a' : '#7a1c30')); } }
  // los visitantes que pasan y los científicos que salen hacia la colina con sus varitas
  const v = tramo(t, P4 - 0.3, P5 + 0.6); R.actor(EL.paseanteIN, Math.round(lerp(104, 30, v)), 172, t, { dir: -1, anda: v > 0 && v < 1 });
  const w = tramo(t, mirad - 1.5, P5 + 0.1), X1 = Math.round(lerp(150, 262, w)); for (const [q, d] of [[EL.cientificaIN, 0], [EL.cientificoIN, 24]]) { const h = R.actor(q, X1 - d, 174, t, { dir: 1, anda: w > 0 && w < 1, sostiene: true, sonrisa: d === 0, habla: d > 0 && Math.sin(t * 8) > 0 }); if (h?.mano) { if (d) { R.rect(h.mano[0] - 3, h.mano[1] + 1, h.mano[0] + 7, h.mano[1] + 9, K); R.rect(h.mano[0] - 2, h.mano[1] + 2, h.mano[0] + 6, h.mano[1] + 8, hex('#d8dce4')); R.rect(h.mano[0] - 2, h.mano[1] + 4, h.mano[0] + 6, h.mano[1] + 5, hex('#2a8a7a')); } else for (let i = 0; i < 4; i++) { const xx = h.mano[0] - 2 + i * 2; R.linea(xx, h.mano[1] + 8, xx + 3 + i, h.mano[1] - 18, K); R.linea(xx + 1, h.mano[1] + 8, xx + 4 + i, h.mano[1] - 18, hex(i % 2 ? '#e05a40' : '#f0e8d8')); R.rect(xx + 4 + i, h.mano[1] - 19, xx + 8 + i, h.mano[1] - 16, hex('#ffc83a')); } } }
  const A = T.AT.atom(R, x, 100, t, { dir, pose: !fin ? 'camina' : avisa ? 'senala' : t > palabra + 0.2 ? 'brazos' : 'sostiene', cara: fin && !avisa ? 'sorpresa' : 'sonrisa', habla: avisa ? 1 : 0 });
  if (!fin || t < palabra + 0.2) { const q = !fin ? [x + 7, 90] : A.mano; T.AT.lupa(R, q[0], q[1], 2, 1); }
  if (fin && !avisa) { const Y = 60 + Math.round(Math.sin(t * 7)); for (let j = -11; j <= 11; j++) for (let i = -10; i <= 10; i++) { const d = Math.hypot(i / 10, j / 11); if (d <= 1) R.pset(247 + i, Y + j, d > 0.87 ? K : hex('#fff8e4')); } R.icono('?', 242, Y - 7, hex('#c8203a'), hex('#f0c8b0'), 2); }
};

// ── 5 ── el estudio: la maqueta y las varitas
const clava = b(0.095), mas = b(0.2), dosmil = b(0.355);
const p5 = (t) => {
  const va = 0.46 * tramo(t, clava, mas - 0.2) + 0.54 * tramo(t, mas + 0.1, b(0.262)), O = { sin: ['cerebro', 'reloj', 'cesta', 'lupa'], pizarra: (R2) => { const G = hex('#dfeee2'), G2 = hex('#8ab09a'), G3 = hex('#5a806c'); for (let x = 117; x <= 143; x++) { const al = 15 * clamp((13 - Math.abs(x - 130)) / 7); for (let y = 0; y < al; y++) if (y > al - 1.5 || (x + y) % 4 === 0) R2.pset(x, 84 - y, y > al - 1.5 ? G : G3); } R2.linea(115, 85, 146, 85, G); for (const x of [121, 127, 133, 139]) { R2.linea(x, 57, x, 68, G2); R2.disco(x, 56, 1.4, hex('#f0a8a0')); } for (const [x, y] of [[122, 41], [138, 39], [131, 46]]) { R2.disco(x, y, 1.6, G); R2.linea(x, y - 4, x, y - 2, G2); } } };
  T.estudio(R, t, O);
  const g = T.c_tierra(R, 207, 134, t, { escala: 1.3, pisos: 1, varitas: va });
  // Atom, encima de la maqueta, salta hacia atrás clavando una varita en cada salto
  const n = 7, k = clamp(tramo(t, clava, mas - 0.5) * n, 0, n - 0.001), i = Math.floor(k), f = k - i, V = g.varitas, pie = (j) => [V[Math.min(j, 6)][0] + (j > 6 ? 21 : 11), j > 6 ? 68 : V[Math.min(j, 6)][1] + 8], q0 = pie(i), q1 = pie(i + 1), s = suave(clamp(f * 1.6 - 0.6));
  const listo = t > mas - 0.5, plata = t > mas + 1.2 && t < b(0.33), laser = t > dosmil; const sal = listo ? (plata ? Math.abs(Math.sin((t - mas) * 6)) * 5 : 0) : Math.sin(s * Math.PI) * 8;
  const A = atom(lerp(q0[0], q1[0], s), lerp(q0[1], q1[1], s), t, { dir: -1, salto: sal, pose: laser ? 'senala' : plata ? 'brazos' : listo ? 'piensa' : 'senala', cara: plata ? 'sorpresa' : 'sonrisa', habla: laser ? 1 : 0 });
  if (!listo) { const [mx, my] = A.mano1; for (let j = 0; j < 3; j++) { R.rect(mx + j * 2, my - 5, mx + j * 2, my + 4, hex('#c4924e')); R.rect(mx + j * 2, my - 7, mx + 1 + j * 2, my - 6, hex('#d84a3a')); } }
  // «in 2020»: saca un puntero y el haz verde cruza por encima de la colina hasta la pizarra
  if (laser) { const [mx, my] = A.mano, l = suave(tramo(t, dosmil, dosmil + 0.45)), X = lerp(mx - 3, 116, l), Y = lerp(my, 49, l); R.linea(mx - 3, my - 1, X, Y - 1, hex('#1e7a4a')); R.linea(mx - 3, my + 1, X, Y + 1, hex('#1e7a4a')); R.linea(mx - 3, my, X, Y, hex('#a8ffc8')); R.rect(mx - 4, my - 1, mx + 1, my + 1, K); R.rect(mx - 3, my, mx, my, hex('#c8d0d8')); if (l >= 1) chispa(X, Y, 4, 0.7 + Math.sin(t * 20) * 0.3); luz(X, Y, 14, 14, hex('#6affa0'), 0.5); for (const [vx, vy] of g.varitas.slice(1, 6)) if (Math.sin(t * 9 + vx) > 0.2) chispa(vx, vy - 3, 2); }
  T.estudioDelante(R, t, O);
};

// ── 6 ── la noche del láser
const haz = b(0.45), aire = b(0.5), prueba = b(0.635), rios = b(0.682);
const nube = (x, y, u, t) => { if (u <= 0) return; const s = suave(clamp(u)), N = H('#8aa0c8', '#c8d8ee', '#f4f8ff'); const L = [[0, 0, 25, 13], [-19, 4, 13, 9], [19, 3, 14, 10], [-9, -8, 13, 9], [10, -9, 14, 9]]; for (const bo of [2, 0]) for (const [cx, cy, rx, ry] of L) for (let j = -ry - 2; j <= ry + 2; j++) for (let i = -rx - 2; i <= rx + 2; i++) if ((i / (rx + bo)) ** 2 + (j / (ry + bo)) ** 2 <= 1) R.pset(Math.round(x + (cx + i) * s), Math.round(y + (cy + j) * s), bo ? K : ton(N, 1.9 - (cy + j) * 0.07, Math.round(x + i), Math.round(y + j)));
  if (s > 0.9) { for (let j = -12; j <= 14; j++) for (let i = -31; i <= 9; i++) if (((i + 11) / 20) ** 2 + ((j - 1) / 13) ** 2 <= 1) R.pset(x + i, y + j, j < -3 ? ton(H('#1a2244', '#28345e', '#3a4a7a'), 1.4 + j * 0.08, x + i, y + j) : ton(H('#4a3a44', '#66505a', '#846a6c'), 0.8 + (j + 4) * 0.1, x + i, y + j)); for (const [i, j] of [[-20, -8], [-12, -10], [-4, -7], [2, -9 + 2]]) R.pset(x + i, y + j, hex('#fff0a0'));
    for (const [mx, w] of [[-24, 4], [-1, 5], [-19, 6]]) for (let i = -w; i <= w; i++) for (let j = 0; j < (w - Math.abs(i)) * 1.1; j++) R.pset(x + mx + i, y - 4 - j, hex(j > (w - Math.abs(i)) * 1.1 - 1.2 ? '#3a4a66' : i < 0 ? '#9aa8c4' : '#7a88a8'));
    for (let j = -4; j <= 12; j += 1) { const cx = -11 + Math.sin(j * 0.42 + 0.6) * (5 + j * 0.25), w = 1.6 + (j + 5) * 0.24; for (let i = -Math.ceil(w) - 1; i <= Math.ceil(w) + 1; i++) R.pset(Math.round(x + cx + i), y + j, Math.abs(i) > w ? hex('#3a4a66') : ton(H('#7a8eac', '#a4bace', '#e4eef8', '#ffffff'), 1.5 + Math.sin(i * 0.8 + j * 0.9 - t * 7) * 1.3, x + i, y + j)); }
    R.icono('?', x + 14, y - 6, hex('#c82a3a'), hex('#e8d0d8'), 2); }
  for (const [i, j, r] of [[-24, 20, 3], [-30, 27, 2]]) { R.disco(x + i, y + j, r + 1, K); R.disco(x + i, y + j, r, N[2]); } };
const p6 = (t) => {
  const O = { encuadre: 'laser', camara: 'general', laser: tramo(t, haz, haz + 0.35), vapor: 0.85 * tramo(t, aire, aire + 1.6) }; T.colina(R, t, O);
  // él en la consola aprieta el botón; ella sigue el haz con el dedo; Atom llega corriendo con su farol
  const ve = t > aire + 0.5 && t < prueba - 0.3, no = t > prueba && t < rios + 0.9;
  R.actor(EL.cientificoIN, 106, 164, t, { dir: t < prueba - 0.2 ? (ve ? 1 : -1) : 1, sostiene: t < haz + 0.5 ? [101, t > haz - 0.25 ? 146 : 142] : false, sorpresa: ve, habla: no && Math.sin(t * 9) > 0, dedo: no && Math.sin(t * 7) > -0.2 });
  R.actor(EL.cientificaIN, 130, 167, t, { dir: 1, dedo: t > haz + 0.2 && t < prueba, sorpresa: t > haz + 0.2 && t < aire + 0.4, sonrisa: ve, habla: t > prueba - 0.6 && t < prueba });
  const u = tramo(t, P6 + 0.2, haz + 0.6), x = lerp(292, 184, u), A = atom(x, 168, t, { dir: -1, pose: u < 1 ? 'camina' : ve ? 'brazos' : no ? 'sostiene' : 'sostiene', cara: ve || t > rios + 0.55 ? 'sorpresa' : 'sonrisa', salto: ve ? Math.abs(Math.sin(t * 6)) * 6 : 0 });
  farolillo(ve ? A.mano1 : A.mano, t);
  T.colinaDelante(R, t, O);
  // Atom ya se imagina los ríos… y la nube revienta en «rivers»
  const pop = rios + 0.55; if (t < pop) nube(216, 122, tramo(t, prueba - 0.25, prueba + 0.1), t); else { const e = (t - pop) / 0.5; if (e < 1) for (let k = 0; k < 16; k++) { const an = k / 16 * 6.283, r = 14 + e * 26; const X = 216 + Math.cos(an) * r * 1.2, Y = 122 + Math.sin(an) * r * 0.7; R.disco(Math.round(X), Math.round(Y), 2.4 * (1 - e) + 0.6, hex(k % 3 ? '#f4f8ff' : '#a4bace')); } }
};

// ── 7 ── la colina en corte: las grietas
const evapora = b(0.77), cuela = b(0.84), quiza = b(0.912);
const p7 = (t) => {
  const va = 0.12 + 0.5 * tramo(t, evapora - 0.3, cuela) + 0.38 * tramo(t, cuela, b(0.9)), O = { encuadre: 'laser', camara: 'cerca', vapor: va }, g = T.colina(R, t, O), G = g.grietas, gx = Math.max(...G.map((q) => q[0]));
  // la científica acerca el medidor a una grieta; Atom olfatea la otra, estornuda y se tapa la nariz
  const h = R.actor(EL.cientificaIN, 121, 76, t, { dir: 1, sostiene: true, sorpresa: t > cuela && t < quiza - 0.2, sonrisa: t > quiza, habla: t > quiza && Math.sin(t * 8) > 0 }); if (h?.mano) { const [mx, my] = h.mano; R.rect(mx - 1, my - 5, mx + 6, my + 4, K); R.rect(mx, my - 4, mx + 5, my + 3, hex('#e8c040')); R.rect(mx + 1, my - 3, mx + 4, my - 1, hex(t > cuela && Math.sin(t * 12) > 0 ? '#ff5a4a' : '#5affa0')); R.linea(mx + 6, my + 2, mx + 10, my + 7, K); }
  const u = tramo(t, P7 + 0.1, evapora), x = lerp(266, gx + 13, u), hue = u >= 1 && t < cuela, tapa = t >= cuela && t < quiza + 0.1, fin = t >= quiza + 0.1, sal = tapa ? Math.max(0, Math.sin((t - cuela) * 5)) * (t < cuela + 0.62 ? 9 : 0) : 0;
  const A = atom(x + (tapa || fin ? 7 * tramo(t, cuela, cuela + 0.5) : 0), 76, t, { dir: -1, pose: u < 1 ? 'camina' : hue ? 'sostiene' : tapa ? 'quieto' : 'saluda', cara: hue ? 'normal' : tapa ? 'sorpresa' : 'sonrisa', salto: sal });
  if (tapa) { const [cx, cy] = A.centro.map(Math.round); R.linea(cx + 3, cy + 5, cx - 2, cy + 3, K); R.linea(cx + 3, cy + 4, cx - 2, cy + 2, hex('#f4e6c8')); R.rect(cx - 6, cy, cx - 1, cy + 4, K); R.rect(cx - 5, cy + 1, cx - 2, cy + 3, hex('#ffffff')); R.pset(cx - 4, cy + 3, hex('#c8d0dc')); R.pset(cx - 3, cy + 1, hex('#c8d0dc'));
    for (let k = 0; k < 22; k++) { const an = k * 0.42 + t * 3, r0 = 10 + (k % 5) * 0.8; if (Math.sin(an) < 0.3) R.pset(Math.round(cx - 3 + Math.cos(an) * r0), Math.round(cy - 3 + Math.sin(an) * r0 * 0.7), hex(k % 3 ? '#c8d8ea' : '#ffffff')); } if (t < cuela + 0.7) R.bocadillo(cx + 3, cy - 14); }
  if (hue) for (let k = 0; k < 3; k++) { const e = (t * 1.6 + k / 3) % 1; R.pset(Math.round(lerp(gx, A.centro[0] - 5, e)), Math.round(74 - e * 9 + Math.sin(e * 9 + k)), hex('#e8f2fc')); }
  if (tapa) T.c_gagIN(R, x + 17, 77, t, { tipo: 'farol', escala: 0.6 }); else farolillo(A.mano, t, { escala: 0.55 }); if (fin) chispa(A.centro[0] + 3, A.centro[1] - 14, 3, 0.6 + Math.sin(t * 9) * 0.4);
  T.colinaDelante(R, t, O);
};

// ── 8 ── el museo: Atom con la pala
const abrir = c(0.05), tuya = c(0.18);
const p8 = (t) => {
  const O = { encuadre: 'fosa', camara: 'cerca', epoca: 'museo' }; T.colina(R, t, O);
  const vv = 0.8 * tramo(t, P8, c(0.085)) + 0.2 * tramo(t, c(0.16), P9); R.actor(EL.paseante2IN, Math.round(lerp(206, 166, vv)), 140, t, { dir: -1, anda: t < c(0.085) || t > c(0.16), sostiene: t > c(0.085) && t < c(0.16) }); if (t > c(0.12) && t < c(0.12) + 0.14) { const X = Math.round(lerp(206, 166, vv)) - 7; luz(X, 126, 16, 14, hex('#ffffff'), 0.9); chispa(X, 126, 6); }
  // Atom entra decidido con la pala al hombro y empieza a cavar; el arqueólogo lo para con el dedo y le deja la decisión
  const u = tramo(t, P8, P8 + 1.2), cava = t > P8 + 1.2 && t < c(0.105), para = t >= c(0.105), m = tramo(t, c(0.045), c(0.1)), x = lerp(116, 150, u), suya = t > tuya;
  const A = atom(x, 172, t, { dir: 1, s: 1, pose: u < 1 ? 'camina' : suya ? 'piensa' : 'sostiene', cara: suya || para ? 'sorpresa' : 'sonrisa', salto: para && t < c(0.105) + 0.3 ? Math.sin((t - c(0.105)) / 0.3 * 3.14) * 7 : 0 });
  const go = (t * 2.2) % 1 > 0.5; if (!suya) pala(A.mano[0], A.mano[1], u < 1 ? -2.3 : cava ? (go ? 0.9 : 0.1) : 0.5, 12); else { const e = tramo(t, tuya, tuya + 0.3); pala(lerp(A.mano[0], x + 10, e), lerp(A.mano[1], 173, e), lerp(0.5, 0.02, e), 12); }
  if (cava) tierraVuela(x + 20, 170, t, Math.floor(t * 2.2) / 2.2 + 0.23, -1, Math.floor(t * 2.2));
  R.actor(EL.arqueologoIN, Math.round(lerp(216, 190, m)), 170, t, { dir: -1, anda: m > 0 && m < 1, dedo: para && !suya, enfado: false, habla: t > c(0.105) && t < P9 - 0.6 && Math.sin(t * 9) > 0, sonrisa: suya });
  if (suya) { luz(x, 160, 26, 30, hex('#ffe8a0'), 0.45 * tramo(t, tuya, tuya + 0.4)); R.bocadillo(Math.round(x), 146, { icono: '?' }); }
  T.colinaDelante(R, t, O);
};

// ── 9 ── el taller: los colores y el aire seco
const color = c(0.312), seco = c(0.42), toca = c(0.455);
const p9 = (t) => {
  const co = 1 - 0.48 * tramo(t, seco + 0.3, P10), O = { encuadre: 'colores', camara: 'general', color: co }; T.colina(R, t, O);
  const susto = t > toca, br = Math.sin(t * 6) * 3;
  // los dos lo limpian con el pincel
  if (t > color - 0.3 && t < seco) { const f = tramo(t, color - 0.3, color + 0.2) * (1 - tramo(t, seco - 0.4, seco)); luz(160, 122, 34, 46, hex('#fff6d0'), 0.3 * f); for (let k = 0; k < 5; k++) chispa(144 + hs(k, 31) * 32, 98 + hs(k, 32) * 46, 4, f * Math.max(0, Math.sin(t * 6 + k * 1.9))); }
  for (const [q, x, d, k] of [[EL.arqueologaIN, 115, 1, 0], [EL.arqueologoIN, 191, -1, 2]]) { const h = R.actor(q, x - (susto ? d * 3 : 0), 162, t, { dir: d, sostiene: [d > 0 ? x + 24 : x - 8, 143 + (susto ? 4 : Math.round(k ? -br : br))], sorpresa: susto, sonrisa: !susto && t > color }); if (h?.mano) { const [mx, my] = h.mano; R.linea(mx, my - 1, mx + d * 8, my - 5, K); R.linea(mx, my, mx + d * 8, my - 4, hex('#e0b060')); R.rect(Math.min(mx + d * 8, mx + d * 11), my - 6, Math.max(mx + d * 8, mx + d * 11), my - 4, hex('#f4ead0')); } }
  // el aire seco: rachas claras que entran por la ventana y rozan al guerrero
  const a0 = tramo(t, seco - 0.35, toca + 0.7); if (a0 > 0 && t < P10 + 0.3) for (let k = 0; k < 7; k++) { const p = a0 * 1.5 - k * 0.07, y0 = 66 + k * 11; for (let i = 0; i < 46; i++) { const w = p - i * 0.006; if (w <= 0 || w >= 1.25) continue; const X = Math.round(96 + w * 190), Y = Math.round(y0 + (1 - Math.min(1, w * 2)) * -16 + Math.sin(w * 9 + k) * 5); R.pset(X, Y, mz(R.pget(X, Y), hex('#ffffff'), 0.95 - i * 0.016)); R.pset(X, Y + 1, mz(R.pget(X, Y + 1), hex('#a87838'), 0.75 - i * 0.014)); if (i < 5) R.pset(X, Y - 1, hex('#fff4d0')); } }
  // Atom admira los colores y, al caer los copos, intenta pararlos
  const u = tramo(t, P9 + 0.2, color), x = lerp(282, 238, u); atom(x + (susto ? -6 * tramo(t, toca + 0.3, toca + 0.7) : 0), 167, t, { dir: -1, pose: u < 1 ? 'camina' : susto ? 'brazos' : 'senala', cara: susto ? 'sorpresa' : 'sonrisa', salto: susto ? Math.abs(Math.sin(t * 8)) * 4 : 0 });
  T.colinaDelante(R, t, O);
};

// ── 10 ── la armadura de cerca y el GAG 4
const riza = c(0.535), cae = c(0.585), pega = c(0.628), sacude = c(0.655);
const p10 = (t) => {
  const co = 0.82 - 0.82 * (0.35 * tramo(t, riza - 0.5, cae) + 0.65 * tramo(t, cae, c(0.69))), O = { encuadre: 'colores', camara: 'cerca', color: co }; T.colina(R, t, O);
  // la mano del taller, con el pincel, intenta sujetar la pintura y se retira
  const v = suave(tramo(t, riza + 0.2, cae + 0.2)); if (v < 1) { const dx = v * 60, y = 74 + Math.sin(t * 5) * 3; for (let i = 0; i < 24; i++) { const X = Math.round(254 + i + dx), Y = Math.round(y + 8 - i * 0.35); R.rect(X, Y - 1, X, Y + 2, K); R.rect(X, Y, X, Y + 1, i < 7 ? hex(i < 3 ? '#fff6e0' : '#d8c8a0') : i < 10 ? hex('#c0c8d0') : hex('#c87a34')); } T.brazo(R, 326 + dx, y - 22, 288 + dx, y, '#eef0ee', -1); }
  // el copo rojo cae meciéndose hasta la mano de Atom; quiere pegarlo y se le queda pegado a él
  const f = tramo(t, cae - 0.35, pega - 0.1), X0 = 48, av = suave(tramo(t, pega, pega + 0.4)) - suave(tramo(t, sacude, sacude + 0.3)), mueve = t > sacude, x = X0 + av * 10 + (mueve ? Math.sin(t * 22) * 1.5 : 0);
  const A = atom(x, 177, t, { s: 2, dir: 1, pose: f < 1 ? 'brazos' : mueve ? 'saluda' : 'senala', cara: f < 1 ? 'sonrisa' : mueve ? (t > sacude + 0.9 ? 'triste' : 'sorpresa') : 'normal' }), M = [A.mano[0] + 2, A.mano[1] - 3];
  if (f > 0 && f < 1) T.c_gagIN(R, lerp(116, M[0], f) + Math.sin(f * 9) * 9, lerp(84, M[1], f), t, { tipo: 'copo', escala: 1.7 }); else if (f >= 1) T.c_gagIN(R, 0, 0, t, { tipo: 'copo', escala: 1.7, pegado: M });
  if (mueve) for (let k = 0; k < 3; k++) { const X = M[0] + 13 + k * 3, yy = M[1] - 6 + k * 5; if (Math.sin(t * 22) > 0) R.linea(X, yy, X + 3, yy - 1, hex('#fff6d0')); }
  T.colinaDelante(R, t, O);
};

// ── 11 ── hacia abajo, solo tierra y oscuridad
const p11 = (t) => {
  const v = suave(tramo(t, P11 + 0.55, P12 - 0.15)), O = { encuadre: 'hoy', camara: 'cerca', baja: 0.5 * v }, g = T.colina(R, t, O), y = 160 - g.cam;
  const A = y > -4 ? atom(160, y, t, { dir: 1, pose: 'sostiene', cara: 'normal' }) : null; if (A) farolillo(A.mano, t);
  // la oscuridad crece con la hondura y una lucecita baja delante de la cámara hasta que se apaga
  if (v > 0) for (let yy = 0; yy < 180; yy++) { const k = clamp((yy + g.cam - 190) / 190) * 0.8; if (k > 0) for (let x = 0; x < 320; x++) R.pset(x, yy, mz(R.pget(x, yy), hex('#0a0810'), k)); }
  const L = tramo(t, P11 + 0.35, P11 + 0.7) * (1 - tramo(t, P12 - 0.75, P12 - 0.2)); if (L > 0) { const X = 172 + Math.sin(t * 3) * 7, Y = lerp(150, 112, v); luz(X, Y, 46 * L, 42 * L, hex('#ffb850'), 0.65); R.disco(Math.round(X), Math.round(Y), 2, hex('#fff6c8')); chispa(X, Y, 4, L); for (let k = 1; k < 7; k++) R.pset(Math.round(172 + Math.sin((t - k * 0.09) * 3) * 7), Math.round(Y - k * 5), hex(k < 3 ? '#ffd070' : '#c87a34')); }
};

// ── 12 ── la verja, el guardia y el candado
const cierra = c(0.905), hasta = c(0.925);
const p12 = (t) => {
  const O = { encuadre: 'hoy', camara: 'general' }; T.colina(R, t, O);
  const v = tramo(t, P12 - 0.3, E.duracion); R.actor(EL.paseanteIN, Math.round(lerp(20, 92, v)), 164, t, { dir: 1, anda: true }); R.actor(EL.paseante2IN, Math.round(lerp(160, 126, v)), 166, t, { dir: -1, anda: true });
  T.colinaDelante(R, t, O);
  // el guardia llega al candado, lo cierra (destello) y saluda
  const u = tramo(t, P12 - 0.2, cierra - 0.35), cerr = t >= cierra - 0.35 && t < cierra + 0.5; R.actor(EL.guardiaIN, Math.round(lerp(186, 226, u)), 174, t, { dir: 1, anda: u < 1, sostiene: cerr ? [246, 163] : false, sonrisa: t > cierra + 0.5, dedo: t > hasta + 0.8 && t < E.duracion - 0.6 });
  if (t > cierra) { chispa(256, 158, 7, 1 - tramo(t, cierra, cierra + 0.7)); luz(250, 162, 16, 14, hex('#fff0a0'), 0.6 * (1 - tramo(t, cierra, cierra + 0.8))); }
  // Atom, que venía con la pala, la clava en la hierba y se queda con su farol
  const w = tramo(t, P12, cierra - 0.5), x = lerp(312, 280, w), deja = t > hasta, A = atom(x, 176, t, { dir: -1, pose: w < 1 ? 'camina' : t > hasta + 0.9 ? 'saluda' : 'sostiene', cara: cerr ? 'sorpresa' : deja ? 'sonrisa' : 'normal' });
  if (!deja) pala(A.mano[0], A.mano[1], w < 1 ? -0.9 : 1.2, 11); else pala(298, 158, Math.PI / 2, 11);
};
const efectos = [[1.95, 'golpecito'], [2.75, 'chof'], [3.6, 'maquina'], [agua + 0.4, 'boing'],
  [7.0, 'golpecito'], [saca + 0.1, 'avalancha'], [encaja, 'toc'], [encaja + 0.9, 'boing'],
  [P3 + 0.75, 'chof'], [ejercito, 'boom'],
  [P4 + 0.3, 'pasos'], [ellos - 0.1, 'interruptor'], [clava + 0.2, 'toc'], [clava + 0.9, 'toc'], [mas + 0.9, 'brillo'], [dosmil, 'bip'],
  [haz, 'zumbido'], [aire + 0.3, 'vapor'], [rios + 0.55, 'pop'], [cuela, 'vapor'], [cuela + 0.55, 'boing'],
  [P8 + 1.45, 'golpecito'], [c(0.105), 'boing'], [c(0.12), 'flash'], [tuya + 0.3, 'toc'],
  [color, 'brillo'], [seco, 'rafaga'], [riza, 'papel'], [cae + 0.1, 'papel'], [sacude, 'boing'], [P11 + 0.6, 'viento'], [P12 + 0.1, 'pajaros'], [cierra, 'cerrojo'], [hasta + 0.1, 'golpecito']];
const año = (t) => t < P4 ? 1974 : t < P6 ? null : t < P9 ? 2020 : t < P11 ? 1999 : 2020;
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12]], { cartela: '1974', efectos, año });
''')
