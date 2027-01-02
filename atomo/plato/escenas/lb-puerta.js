// LB-PUERTA · las piezas de las portadas del 62: la puerta egipcia enorme, de frente, con la escalera que baja a lo oscuro (y al
// fondo un hilo de luz de oro), y las lanzas enormes de los guardias. piezas(R) → { puerta(o), lanza(xa, ya, xb, yb, [claro, oscuro]) }.
//   puerta: X0–X1 el vano (desde Y0), IZ–DE el marco entero, FX0–FX1 × FY0–FY1 la puerta de oro del fondo, signos: los centros de los signos.
//   lanza: del pie (xa, ya) a la punta (xb, yb), solo pinta de x 100 en adelante; la cinta, de dos tonos.
import { hx, mez, azar2 } from '/atomo/plato/escenas/mini-grande.js';
export const piezas = (R) => {
const P = (x, y, c) => { x |= 0; y |= 0; if (x >= 0 && x < 320 && y >= 0 && y < 180) R.buf[y * 320 + x] = c; };
const K = hx('#140c14'), clamp = (v) => Math.max(0, Math.min(1, v)), trama = (x, y) => [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]][y & 3][x & 3] / 16;
const tono = (ramp, v, x, y) => { const u = clamp(v) * (ramp.length - 1), i = Math.floor(u); return ramp[Math.min(ramp.length - 1, i + (u - i > trama(x, y) ? 1 : 0))]; };
const PIEDRA = ['#4a3226', '#74502e', '#a87c44', '#d8ac68', '#f4d898', '#fff0c4'].map(hx), FRIA = ['#0a0c22', '#101838', '#1a2a5c', '#2c4684', '#4a70ac'].map(hx), ORO = ['#7a4a10', '#c88a20', '#f8c840', '#fff0a0'].map(hx);
// la puerta: el vano x 176–292 desde y 34; dentro, la escalera que baja hacia (234, 90)
const puerta = ({ X0 = 174, X1 = 294, IZ = 148, DE = 319, Y0 = 34, FX0 = 219, FX1 = 249, FY0 = 72, FY1 = 108, signos = [161, 306] } = {}) => {
  const M = (X0 + X1) >> 1;
  // el marco: jambas de sillares con su filo de luz y una columna de signos pintados
  for (let y = 0; y < 180; y++) for (let x = IZ; x <= DE; x++) { const jamba = x < X0 || x > X1; if (!jamba && y >= Y0) continue;
    const izq = x < M, u = izq ? (x - IZ) / (X0 - IZ) : (DE - x) / (DE - X1), hil = y % 22 === 0 || (((y / 22) | 0) % 2 ? x % 27 === 9 : x % 27 === 20);
    P(x, y, hil ? PIEDRA[1] : tono(PIEDRA, (izq ? 0.78 : 0.5) - (1 - u) * 0.2 + azar2(x >> 1, y >> 1) * 0.12 - y / 900, x, y)); }
  // la gola de rayas de colores y el toro, con el sol alado
  const RAY = ['#2c7a8c', '#f4e4b8', '#c0482c', '#f4e4b8', '#2c5aa8', '#f4e4b8'].map(hx);
  for (let y = 0; y < 22; y++) { const v = Math.round((1 - y / 22) ** 2 * 7); for (let x = IZ + 8 - v; x < DE - 7 + v; x++) { const c = RAY[Math.floor((x - 156) / 5 + 60) % 6]; P(x, y, y > 19 ? K : mez(c, K, 0.1 + y / 60 + (x > M + 28 ? 0.14 : 0))); } }
  for (let y = 22; y < Y0; y++) for (let x = IZ + 4; x < DE - 3; x++) P(x, y, y === 22 || y === Y0 - 1 ? K : tono(ORO, 0.9 - (y - 22) / 13 - (x > M + 28 ? 0.12 : 0), x, y));
  for (const s of [-1, 1]) for (let k = 0; k < 36; k++) { const h = Math.round(8 - k / 6), x = M + s * (9 + k); for (let j = 0; j < h; j++) P(x, 8 + (k >> 4) + j, k % 6 === 0 ? K : [hx('#2c5aa8'), hx('#f8c840'), hx('#c0482c')][(j / 3) | 0] ?? K); }
  for (let y = -9; y <= 9; y++) for (let x = -9; x <= 9; x++) { const r = Math.hypot(x, y); if (r < 9.4) P(M + x, 12 + y, r > 8.2 ? K : hx(x + y < -4 ? '#ffb860' : '#e85a28')); }
  // los signos de las jambas: figuras sueltas, no letras
  const FIG = [['.oo.', 'o..o', '.oo.', '.oo.', 'oooo', '.oo.', '.oo.', '.oo.'], ['..oo..', '.oooo.', 'oo..oo', '......', 'oooooo'], ['o....', 'oo..o', 'ooooo', '.ooo.', '.o.o.'], ['.o.o.o', '.o.o.o', 'oooooo', '.oooo.', '..oo..']];
  for (const [cx, izq] of [[signos[0], 1], [signos[1], 0]]) [44, 70, 92, 114, 140, 162].forEach((y, k) => { const f = FIG[(k + (izq ? 0 : 2)) % 4], c = hx(['#2c7a8c', '#c0482c', '#2c5aa8'][k % 3]); f.forEach((l, j) => [...l].forEach((q, i) => { if (q === 'o') { P(cx - 4 + i * 2 - (l.length > 5 ? 1 : 0), y + j * 2, c); P(cx - 3 + i * 2 - (l.length > 5 ? 1 : 0), y + j * 2, c); P(cx - 4 + i * 2 - (l.length > 5 ? 1 : 0), y + 1 + j * 2, c); P(cx - 3 + i * 2 - (l.length > 5 ? 1 : 0), y + 1 + j * 2, c); } })); });
  // dentro: las paredes y el techo que se hunden, y los peldaños que bajan, cada vez más pequeños y más oscuros
  const N = 9, pel = []; for (let k = 0; k <= N; k++) pel.push(FY1 + (180 + 14 - FY1) * (1 - k / N) ** 1.6);   // y del canto de cada peldaño, de cerca a lejos
  for (let y = Y0; y < 180; y++) for (let x = X0; x <= X1; x++) {
    const fi = clamp((x - X0) / (FX0 - X0)), fd = clamp((X1 - x) / (X1 - FX1)), dp = Math.min(fi, fd), dt = clamp((y - Y0) / (FY0 - Y0)), db = clamp((180 - y) / (180 - FY1));
    const h = Math.min(dp, dt, y > FY1 ? db : 1); let c;
    if (h >= 1) c = hx('#04050f');                                                  // el fondo
    else if (h === dt && dt <= dp) {   // el techo baja a golpes, viga a viga
      const q = 1 - (1 - dt) ** 1.5, b = q * 6, f = b % 1, k = Math.floor(b); c = f > 0.8 ? tono(FRIA, 0.85 - k * 0.13, x, y) : f < 0.16 ? hx('#05060f') : tono(FRIA, 0.42 - k * 0.06, x, y); if (f > 0.3 && f < 0.72 && azar2(x >> 1, y >> 1) > 0.94) c = ORO[1]; }
    else if (y > FY1 && db <= dp) {   // peldaños vistos desde arriba: el canto encendido al fondo de cada huella y, detrás, la sombra del siguiente, que está más abajo
      let k = 0; while (k < N && pel[k + 1] > y) k++; const f = k / N, y1 = pel[k], y0 = pel[k + 1], u = (y - y0) / (y1 - y0), cal = clamp(1.1 - f * 1.45 - (x - X0) / 420), RA = cal > 0.32 ? PIEDRA : FRIA;
      c = u < 1.7 / (y1 - y0) ? (cal > 0.32 ? PIEDRA[5] : FRIA[4]) : u > 0.66 ? (cal > 0.32 ? tono(PIEDRA, 0.16, x, y) : FRIA[0]) : tono(RA, cal > 0.32 ? cal * 0.86 : 0.56 - f * 0.42, x, y); }
    else {   // las paredes, con sus hiladas que bajan con la escalera y una franja pintada
      const izq = fi < fd, z = dp, yt = Y0 + (FY0 - Y0) * z, yb = 180 + (FY1 - 180) * z, v = (y - yt) / (yb - yt), hil = Math.abs(v * 7 % 1 - 0.5) > 0.5 - 0.09 / (1.15 - z) || Math.abs((1 / (1.12 - z)) % 1.3 - 0.2) < 0.035, cal = izq ? 0 : clamp(0.66 - z * 0.95);
      c = v > 0.3 && v < 0.42 ? (v < 0.33 || v > 0.39 ? K : mez(ORO[2], hx('#0a0c22'), clamp(z * 1.05 + (izq ? 0.35 : 0)))) : hil ? hx('#0a0a1a') : cal > 0.1 ? tono(PIEDRA, cal * 0.9, x, y) : tono(FRIA, 0.62 - z * 0.62, x, y); }
    P(x, y, c); }
  // al fondo, la puerta de oro cerrada: un hilo de luz por la junta y por debajo
  for (let y = FY0 + 2; y <= FY1; y++) for (let x = FX0 + 1; x < FX1; x++) { const d = Math.abs(x - M), e = FY1 - y; const v = Math.max(1 - d / 5, 1 - e / 4); if (v > trama(x, y)) P(x, y, tono(ORO, v, x, y)); else if (d < 12 && (d > 10 || y < FY0 + 4)) P(x, y, hx('#3a2410')); }
  for (let y = Y0; y < 180; y++) { P(X0 - 1, y, K); P(X1 + 1, y, K); P(X0 - 2, y, PIEDRA[5]); }
};
// una lanza enorme del pie (xa, ya) a la punta (xb, yb): el asta con su luz, los aros de oro, la hoja y la cinta
const lanza = (xa, ya, xb, yb, cinta) => { const L = Math.hypot(xb - xa, yb - ya), ux = (xb - xa) / L, uy = (yb - ya) / L, s = Math.sign(ux) || 1;
  const MAD = ['#5a3018', '#8a5228', '#b87a40', '#e0a868'].map(hx), CI = cinta.map(hx);
  for (let k = 0; k < 2; k++) for (let i = 0; i < 26; i++) { const x = xb - ux * 24 - s * i * 0.95, y = yb - uy * 24 + 2 + k * 6 + Math.sin(i * 0.42 + k) * 3 + i * 0.35; for (let j = 0; j < 5; j++) P(x, y + j, j === 0 || j === 4 || i === 25 ? K : CI[j === 1 ? 0 : 1]); }
  for (let y = 0; y < 180; y++) for (let x = 100; x < 320; x++) { const dx = x - xa, dy = y - ya, u = dx * ux + dy * uy, v = dx * -uy + dy * ux; if (u < -6 || u > L) continue; const q = L - u; let c = 0;
    if (q < 30) { const w = q < 20 ? q * 0.46 : 9.2 - (q - 20) * 0.62; if (Math.abs(v) < w + 1.4) c = Math.abs(v) > w ? K : Math.abs(v) < 0.8 ? ORO[3] : (v * s < 0 ? ORO[2] : ORO[1]); }
    if (q >= 24 && Math.abs(v) < 4.4) { const aro = (q > 26 && q < 34) || Math.abs(q % 62 - 50) < 2.6; c = Math.abs(v) > 3.2 ? K : aro ? (v * s < 0 ? ORO[2] : ORO[1]) : MAD[v * s < -1.4 ? 3 : v * s < 0.4 ? 2 : v * s < 2 ? 1 : 0]; }
    if (c) P(x, y, c); } };
return { puerta, lanza };
};
