// MINI-GRANDE · la composición de las portadas nuevas (23/12/2026, el usuario pidió rehacerlas todas). El modelo son la
// del 58 y la del 59: un personaje enorme (×4–5), UNA cosa enorme que cuenta el título, el fondo del episodio ampliado y
// apagado para que no compita, y ni cifras ni palabras. Se tiene que entender a 320 × 180 y en el móvil (168 × 94).
//   fondoZoom(R, pinta, { cx, cy, s, tinte, f, oscuro }): pinta el decorado, lo amplía s veces alrededor de (cx, cy) y lo
//     apaga (f = tinte, oscuro = negro).
//   grande(R, def, x, ySuelo, t, op, s, { canto, luz, dirLuz, f }): figura() con un canto claro de 1 px por fuera (la
//     separa del fondo en miniatura) y una luz de color que le entra por un lado.
//   rayos(R, cx, cy, color, f, n, giro): el resplandor en abanico de detrás de lo que manda.
//   chispas(R, cx, cy, rx, ry, color, n, semilla)
import { figura, grado, halo } from '/atomo/plato/escenas/mini-chibi.js';
export { grado, halo };
export { ELENCO_CHIBI as EL } from '/atomo/plato/kits/pixel-chibi.js';
const VACIO = 0x01020304;
export const hx = (s) => (0xff000000 | (parseInt(s.slice(5, 7), 16) << 16) | (parseInt(s.slice(3, 5), 16) << 8) | parseInt(s.slice(1, 3), 16)) >>> 0;
export const mez = (a, b, f) => { let r = 0; for (const sh of [0, 8, 16]) r |= (Math.round(((a >>> sh) & 255) * (1 - f) + ((b >>> sh) & 255) * f) & 255) << sh; return (0xff000000 | r) >>> 0; };
const azar = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
let A = null, F = null;

export function fondoZoom(R, pinta, { cx = 160, cy = 90, s = 1.6, tinte = '#0a0c1c', f = 0.2, oscuro = 0.25 } = {}) {
  if (!A) A = R.nuevo();
  const prev = R.usar(A); pinta(); R.usar(prev);
  const B = R.buf, T = hx(tinte), K = hx('#05060a'), w = 320 / s, al = 180 / s;
  const x0 = Math.max(0, Math.min(320 - w, cx - w / 2)), y0 = Math.max(0, Math.min(180 - al, cy - al / 2));
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = mez(mez(A[Math.floor(y0 + y / s) * 320 + Math.floor(x0 + x / s)], T, f), K, oscuro);
}

// pinta algo en un búfer aparte y lo pega con canto y luz
export function conCanto(R, pinta, { canto = '#fff2d0', grosor = 1, luz = null, dirLuz = 1, f = 0.35, x0 = 0, x1 = 319, alfa = 1 } = {}) {
  if (!F) F = R.nuevo();
  F.fill(VACIO); const prev = R.usar(F); const g = pinta(); R.usar(prev);
  const B = R.buf, C = canto ? hx(canto) : 0, L = luz ? hx(luz) : 0;
  let a = 320, b = -1;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) if (F[y * 320 + x] !== VACIO) { a = Math.min(a, x); b = Math.max(b, x); }
  if (canto) for (let y = 0; y < 180; y++) for (let x = x0; x <= x1; x++) {
    if (F[y * 320 + x] !== VACIO) continue;
    let v = false;
    for (let j = -grosor; j <= grosor && !v; j++) for (let i = -grosor; i <= grosor; i++) { const X = x + i, Y = y + j; if (X >= 0 && X < 320 && Y >= 0 && Y < 180 && F[Y * 320 + X] !== VACIO) { v = true; break; } }
    if (v) B[y * 320 + x] = alfa < 1 ? mez(B[y * 320 + x], C, alfa) : C;
  }
  for (let y = 0; y < 180; y++) for (let x = x0; x <= x1; x++) { let c = F[y * 320 + x]; if (c === VACIO) continue;
    if (luz) { const u = (x - a) / Math.max(1, b - a), q = dirLuz > 0 ? u : 1 - u, br = ((c & 255) + ((c >>> 8) & 255) + ((c >>> 16) & 255)) / 765; if (br > 0.12) c = mez(c, L, f * q * q); }
    B[y * 320 + x] = alfa < 1 ? mez(B[y * 320 + x], c, alfa) : c; }
  return g;
}
export const grande = (R, def, x, ySuelo, t, op = {}, s = 4, o = {}) => conCanto(R, () => figura(R, def, x, ySuelo, t, op, s), o);

export function rayos(R, cx, cy, color, f = 0.35, n = 14, giro = 0.1, r = 230) {
  const B = R.buf, C = hx(color);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const a = Math.atan2(y - cy, x - cx) / (Math.PI * 2) + giro, d = Math.hypot(x - cx, y - cy);
    if (d > r) continue; const u = (a * n) % 1, v = (u + 1) % 1;
    const p = v < 0.5 ? 1 : 0.25;
    B[y * 320 + x] = mez(B[y * 320 + x], C, f * p * (1 - d / r));
  }
}
export function chispas(R, cx, cy, rx, ry, color, n = 30, semilla = 1) {
  const C = hx(color), W = hx('#ffffff');
  for (let i = 0; i < n; i++) { const a = azar(i, semilla) * 6.28, q = Math.sqrt(azar(i, semilla + 1)), x = Math.round(cx + Math.cos(a) * rx * q), y = Math.round(cy + Math.sin(a) * ry * q);
    R.pset(x, y, W); if (azar(i, semilla + 2) > 0.6) for (const [i2, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R.pset(x + i2, y + j, C); }
}

// un cofre enorme y abierto, de frente: (cx, suelo) el centro de abajo, w el ancho. o.dentro(R, x0, x1, y): lo que asoma,
// entre la tapa y el oro
export function cofreGrande(R, cx, suelo, w = 120, o = {}) {
  const h = Math.round(w * 0.42), x0 = Math.round(cx - w / 2), x1 = x0 + w, y0 = suelo - h, k = hx('#160a12');
  const M = ['#3a1c12', '#5c2e18', '#7c4422', '#9c5c2e', '#b87a40'].map(hx), F = ['#4a3a1c', '#8a6420', '#d09a30', '#f6cf5c', '#fff2b0'].map(hx);
  const tabla = (x, y, base) => { const v = Math.sin(x * 0.21 + Math.floor(y / 8) * 2.3) + Math.sin(x * 0.07 + y * 0.9); return M[Math.max(0, Math.min(4, base + (v > 1.1 ? 1 : v < -1.2 ? -1 : 0)))]; };
  // la tapa levantada: por dentro, oscura, con el arco de hierro
  const yT = y0 - Math.round(h * 0.95), rec = Math.round(w * 0.05);
  for (let y = yT; y <= y0 + 2; y++) { const u = (y - yT) / (y0 - yT), a = Math.round(x0 + rec * (1 - u) + (u < 0.25 ? (1 - Math.sqrt(1 - (1 - u / 0.25) ** 2)) * 12 : 0)), b = x0 + x1 - a;
    for (let x = a; x <= b; x++) { const borde = x < a + 5 || x > b - 5 || y < yT + 5; R.pset(x, y, x === a || x === b || y === yT ? k : borde ? F[y < yT + 2 || x < a + 2 ? 3 : 2] : (y - yT) % 9 === 0 ? k : tabla(x, y, 1)); } }
  // el oro que rebosa
  for (let y = y0 - 13; y <= y0 + 3; y++) for (let x = x0 + 5; x <= x1 - 5; x++) { const top = y0 - 8 - Math.sin((x - x0) / w * Math.PI) * 5 + Math.sin(x * 0.9) * 1.3; if (y < top) continue; const q = (x * 3 + y * 5) % 9; R.pset(x, y, F[q < 2 ? 4 : q < 5 ? 3 : q < 8 ? 2 : 1]); }
  if (o.dentro) o.dentro(R, x0, x1, y0);
  for (let i = 0; i < 26; i++) { const x = x0 + 9 + ((i * 37) % (w - 18)), y = y0 - 4 + ((i * 5) % 6); R.disco(x, y, 3.4, k); R.disco(x, y, 2.6, F[i % 3 ? 3 : 2]); R.pset(x - 1, y - 1, F[4]); }
  // el frente: tablas, cantos y herrajes
  for (let y = y0; y <= suelo; y++) for (let x = x0; x <= x1; x++) { const j = (y - y0) % 11 === 0; R.pset(x, y, x === x0 || x === x1 || y === suelo || j ? k : tabla(x, y, (y - y0) % 11 === 1 ? 4 : y > suelo - 6 ? 2 : 3)); }
  for (const f of [0, 0.24, 0.72, 0.94]) { const a = x0 + Math.round(w * f), b = a + Math.round(w * 0.06); for (let y = y0; y <= suelo; y++) for (let x = a; x <= b; x++) R.pset(x, y, x === a || x === b ? k : F[x === a + 1 ? 3 : 2]); for (let y = y0 + 6; y < suelo; y += 14) { R.rect(a + 2, y, b - 2, y + 2, F[4]); R.rect(a + 2, y + 3, b - 2, y + 3, F[0]); } }
  R.rect(x0, y0, x1, y0 + 5, k); R.rect(x0 + 1, y0 + 1, x1 - 1, y0 + 4, F[2]); R.rect(x0 + 1, y0 + 1, x1 - 1, y0 + 1, F[4]);
  const c = Math.round(cx), r = Math.round(w * 0.075); R.rect(c - r - 1, y0 + 1, c + r + 1, y0 + r * 2 + 5, k); R.rect(c - r, y0 + 2, c + r, y0 + r * 2 + 4, F[3]); R.rect(c - r, y0 + 2, c + r, y0 + 3, F[4]); R.disco(c, y0 + r + 1, 2.6, k); R.rect(c - 1, y0 + r + 1, c + 1, y0 + r + 8, k);
}

// un teléfono enorme con el mapa y la chincheta: (cx, cy) el centro, h el alto
export function telefonoMapa(R, cx, cy, h = 100) {
  const w = Math.round(h * 0.54), x0 = Math.round(cx - w / 2), y0 = Math.round(cy - h / 2), x1 = x0 + w, y1 = y0 + h, rr = 7;
  const den = (x, y, m) => { const a = x0 + m, b = x1 - m, c = y0 + m, d = y1 - m, r = rr - m * 0.6, X = Math.max(a + r, Math.min(b - r, x)), Y = Math.max(c + r, Math.min(d - r, y)); return x >= a && x <= b && y >= c && y <= d && Math.hypot(x - X, y - Y) <= r + 0.2; };
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (!den(x, y, 0)) continue;
    let c = hx('#10131c'); if (den(x, y, 1) && !den(x, y, 2)) c = hx(x < cx ? '#8a96a8' : '#4a5464');
    if (den(x, y, 4)) { const costa = Math.sin(y * 0.09 + 0.6) * 8 + Math.sin(y * 0.23) * 3 + cx - w * 0.12, isla = Math.hypot((x - cx - w * 0.22) / 9, (y - cy - h * 0.24) / 12) < 1;
      const tierra = x < costa || isla, orilla = Math.abs(x - costa) < 1.6;
      c = hx(orilla ? '#fff0b8' : tierra ? ((x + y) % 17 === 0 ? '#5cb85a' : '#7ed672') : ((y + Math.round(Math.sin(x * 0.4) * 2)) % 12 === 0 ? '#8ae0ff' : '#48b8f4')); if (tierra && !orilla && (y - Math.round(x * 0.4)) % 26 < 2) c = hx('#fff6d8'); }
    R.pset(x, y, c); }
  R.rect(cx - 6, y0 + 3, cx + 6, y0 + 5, hx('#10131c'));
  // la ruta de puntos y la chincheta roja
  const px = Math.round(cx + 2), py = Math.round(cy - h * 0.04);
  for (let i = 0; i < 6; i++) { const x = Math.round(cx - w * 0.28 + i * (w * 0.05)), y = Math.round(cy + h * 0.3 - i * h * 0.052); R.rect(x - 1, y - 1, x + 1, y + 1, hx('#1c3a8a')); }
  const s = h / 100; const r = Math.round(12 * s);
  for (let j = -r - 1; j <= r * 2.2; j++) for (let i = -r - 1; i <= r + 1; i++) { const d = j <= r * 0.35 ? Math.hypot(i, j) : Math.abs(i) + (j - r * 0.35) * 0.55 + r * 0.05; const m = j <= r * 0.35 ? r : r * 0.95; if (d <= m + 1.4) R.pset(px + i, py - r + j, d <= m ? hx(i < -r * 0.25 && j < 0 ? '#ff7a68' : i > r * 0.4 ? '#b81c28' : '#ee3040') : hx('#3a0610')); }
  R.disco(px, py - r, Math.round(4.6 * s), hx('#ffffff'));
}

// una pieza de siempre, ampliada: la pinta en un búfer aparte (en su sitio), toma la caja [x0, y0, x1, y1] y la pega
// s veces más grande con la esquina de arriba en (X, Y); lleva canto y luz como un personaje
let Q = null;
export function pieza(R, pinta, [x0, y0, x1, y1], X, Y, s, o = {}) {
  if (!Q) Q = R.nuevo();
  Q.fill(VACIO); const prev = R.usar(Q); pinta(); R.usar(prev);
  conCanto(R, () => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (x < 0 || x > 319 || y < 0 || y > 179) continue; const c = Q[y * 320 + x]; if (c !== VACIO) { const xx = o.volteo ? x1 - x : x - x0; R.rect(X + xx * s, Y + (y - y0) * s, X + xx * s + s - 1, Y + (y - y0) * s + s - 1, c); } } }, { canto: '#fff2d0', ...o });
}

// ── cosas enormes, dibujadas para las portadas ──
// letras de 3 × 5 para lo que en la historia está escrito de verdad (CROATOAN, SWAN…): (x, y) arriba a la izquierda, s el píxel
const LETRAS = { 5: '111100110001110', 2: '110001010100111', 3: '110001010001110', 4: '101101111001001', 7: '111001010010010', 8: '111101111101111', A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111', F: '111100110100100', G: '011100101101011', H: '101101111101101', I: '111010010010111', J: '001001001101010', K: '101101110101101', L: '100100100100111', M: '101111111101101', N: '110101101101101', O: '010101101101010', P: '110101110100100', Q: '010101101111011', R: '110101110101101', S: '011100010001110', T: '111010010010010', U: '101101101101111', V: '101101101101010', W: '101101111111101', X: '101101010101101', Y: '101101010010010', Z: '111001010100111', '!': '010010010000010', 6: '011100111101111', 0: '111101101101111', 1: '010110010010111', 9: '111101111001110' };
export function letras(R, txt, x, y, s, c, sombra = null, paso = 4) {
  [...txt].forEach((l, k) => { const g = LETRAS[l]; if (!g) return; for (let i = 0; i < 15; i++) if (g[i] === '1') { const X = x + (k * paso + i % 3) * s, Y = y + Math.floor(i / 3) * s; if (sombra) R.rect(X + 1, Y + 1, X + s, Y + s, hx(sombra)); R.rect(X, Y, X + s - 1, Y + s - 1, hx(c)); } });
}
// un disco con volumen: rampa de claro a oscuro, luz de arriba a la izquierda
export function bola(R, cx, cy, r, rampa, k = '#120c14') {
  const P = rampa.map(hx), K = hx(k);
  for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = Math.hypot(x, y); if (d > r + 1) continue; if (d > r) { R.pset(cx + x, cy + y, K); continue; }
    const l = Math.hypot(x + r * 0.35, y + r * 0.4) / (r * 1.45); R.pset(cx + x, cy + y, P[Math.min(P.length - 1, Math.floor(l * P.length))]); }
}
// un bloque con bisel (los tetrominós, ladrillos, piedras)
export function bloque(R, x, y, s, [luz, cuerpo, sombra], k = '#120c14') {
  R.rect(x, y, x + s - 1, y + s - 1, hx(k)); R.rect(x + 1, y + 1, x + s - 2, y + s - 2, hx(cuerpo)); const b = Math.max(1, Math.round(s / 7));
  R.rect(x + 1, y + 1, x + s - 2, y + b, hx(luz)); R.rect(x + 1, y + 1, x + b, y + s - 2, hx(luz)); R.rect(x + 1, y + s - 1 - b, x + s - 2, y + s - 2, hx(sombra)); R.rect(x + s - 1 - b, y + 2, x + s - 2, y + s - 2, hx(sombra));
}
// apaga o tiñe una zona elíptica o una columna
export function tinta(R, f) { const B = R.buf; for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const r = f(x, y); if (r) B[y * 320 + x] = mez(B[y * 320 + x], hx(r[0]), r[1]); } }
