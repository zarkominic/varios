E = {}

# lo que comparten las dos escenas: apoyo (sombra pegada), ruido suave, Atom y LA PALA más grande que él (sale al final de lb-formas y vuelve al
# principio de lb-hoy)
COMUN = r'''
import { PIEZAS_GZ } from '/atomo/plato/kits/pixel-chibi.js';
const C = T.C, K = hex('#141020'), BL = hex('#ffffff'), ri = Math.round, clamp = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v)), suave = (u) => { u = clamp(u); return u * u * (3 - 2 * u); }, lin = (t, p, q) => clamp((t - p) / Math.max(1e-6, q - p));
const mz = (p, q, u) => { u = clamp(u); const f = (d) => Math.round(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const lum = (c) => (c & 255) * 0.3 + ((c >> 8) & 255) * 0.59 + ((c >> 16) & 255) * 0.11;
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y, k = 0) => { const p = Math.floor(x), q = Math.floor(y), u = x - p, v = y - q, f = u * u * (3 - 2 * u), g = v * v * (3 - 2 * v), A = hs(p, q, k), B = hs(p + 1, q, k), D = hs(p, q + 1, k), F = hs(p + 1, q + 1, k); return (A + (B - A) * f) * (1 - g) + (D + (F - D) * f) * g; };
const H = (...v) => v.map((q) => hex(q)), ton = (r, v, x, y) => r[clamp(Math.floor(v + by(x, y)), 0, r.length - 1)];
const px = (x, y, c, a = 1) => { x = ri(x); y = ri(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, a >= 1 ? c : mz(R.pget(x, y), c, a)); };
// la sombra de contacto: (x, y) el centro y el suelo; w, medio ancho; al, lo que ha saltado
const sombra = (x, y, w = 8, al = 0) => { x = ri(x); y = ri(y); const n = w * (1 - Math.min(0.5, al * 0.02)); for (let j = -1; j <= 1; j++) for (let i = -Math.ceil(n); i <= n; i++) if ((i / n) ** 2 + j * j * 0.45 < 1 && y + j < 180) px(x + i, y + j, K, 0.42 / (1 + al * 0.05)); };
const act = (def, x, y, t, o = {}) => { x = ri(x); y = ri(y); if (o.sombra !== false) sombra(x + 7, y, 8, o.salto ?? 0); return R.actor(def, x, y, t, o); };
const atom = (x, y, t, o = {}) => { x = ri(x); y = ri(y); const al = ri(o.salto ?? 0); if (o.sombra !== false) sombra(x, y, 7, al); return T.AT.atom(R, x, y - al, t, o); };
// pinta con f y luego retoca solo los píxeles que ha cambiado: g(color nuevo, color de antes, x, y)
const retoca = (f, g) => { const B = R.buf, a = B.slice(), r = f(); for (let i = 0; i < 57600; i++) if (B[i] !== a[i]) B[i] = g(B[i], a[i], i % 320, Math.floor(i / 320)); return r; };
const chispa = (x, y, r = 3, c = BL) => { for (let i = -r; i <= r; i++) { px(x + i, y, c, 1 - Math.abs(i) / (r + 1)); px(x, y + i, c, 1 - Math.abs(i) / (r + 1)); } px(x, y, BL); };
// granos que saltan de (x, y) en t0 y caen
const salta = (x, y, t, t0, n, C2, k = 0, o = {}) => { const d = o.dura ?? 0.8, u = (t - t0) / d; if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const vx = (hs(i, k, 3) - 0.5) * (o.ancho ?? 40) + (o.va ?? 0), vy = (o.alto ?? 14) * (0.5 + hs(i, k, 4) * 0.7), X = ri(x + vx * u), Y = ri(y - vy * 4 * u * (1 - u)); px(X, Y, C2[i % C2.length]); if (i % 3 === 0) px(X + 1, Y, C2[i % C2.length]); } };
// una nubecita de polvo que crece y se deshace, tramada
const polvo = (x, y, t, t0, c, o = {}) => { const u = (t - t0) / (o.dura ?? 0.9), rr = o.r ?? 12; if (u <= 0 || u >= 1) return; for (let k = 0; k < (o.n ?? 5); k++) { const a = (k / ((o.n ?? 5) - 1) - 0.5) * 2, X = x + a * rr * (0.5 + u * 1.3), Y = y - 2 - u * 6 * (1 - Math.abs(a) * 0.5), r = (2.5 + hs(k, 7) * 3) * (0.6 + u); for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) if (Math.hypot(i, j) < r && (1 - u) * 0.9 > by(ri(X + i), ri(Y + j))) px(X + i, Y + j, c, 0.75); } };
// levanta (m = 1) o baja (m = −1) la mirada de un personaje de borde x: la cara sube o baja un píxel y el pelo se va hacia atrás o hacia delante
const BF = {}, cabeceo = (g, x, suelo, dir, m) => { if (!m) return g(); x = ri(x); suelo = ri(suelo); const bf = BF.cabe ?? (BF.cabe = R.nuevo()); bf.fill(0); const prev = R.usar(bf), r = g(); R.usar(prev); const cy = suelo - 13, q = (X, Y) => (X < 0 || X > 319 || Y < 0 ? 0 : bf[Y * 320 + X]); for (let y = Math.max(0, suelo - 34); y < Math.min(180, suelo + 3); y++) for (let X = Math.max(0, x - 24); X < Math.min(320, x + 40); X++) { let v = 0; const i = dir > 0 ? X - x : x + 14 - X; if (y > cy || i < -3 || i > 17) v = q(X, y); else { const Y = Math.min(cy, i >= 5 ? y + m : y), X2 = Y < suelo - 20 ? X + m * dir : X; v = q(X2, Y); } if (v) R.pset(X, y, v); } if (m < 0) for (let i = 5; i <= 15; i++) { const X = dir > 0 ? x + i : x + 14 - i, v = q(X, cy); if (v) R.pset(X, cy + 1, v); } return r; };
// LA PALA de Atom, de 46 px (él mide 20): (gx, gy), la mano; gd, de la mano a la punta; a, hacia dónde mira la hoja (0, a la derecha; π/2, abajo)
const PALA = { M: H('#5a3820', '#8a5a34', '#c08a54', '#e4b87c'), A: H('#2e3a52', '#4e6482', '#8aa4bc', '#d4e6ee'), G: H('#8a2030', '#d8402c', '#ff8a6a') };
const pala = (gx, gy, a, gd = 28) => { const L = 46, ca = Math.cos(a), sa = Math.sin(a), tx = gx + ca * gd, ty = gy + sa * gd, m = new Map();
  const mat = (d, w) => { const q = Math.abs(w); if (d < 0 || d > L) return 0; if (d < 16) { const an = d < 6 ? 1.6 + d * 0.95 : 7; return q > an ? 0 : q < 0.7 && d > 5 ? PALA.A[1] : d > 14.4 ? PALA.A[3] : w > an - 1.6 ? PALA.A[3] : w < -an + 2 ? PALA.A[0] : d < 3 ? PALA.A[3] : PALA.A[2]; } if (d < 21) return q > 1.9 ? 0 : w > 0 ? PALA.A[2] : PALA.A[1]; if (d < L - 7) return q > 1.5 ? 0 : w > 0.5 ? PALA.M[3] : w > -0.6 ? PALA.M[2] : PALA.M[0]; const e = d - (L - 7); return e < 2 ? (q < 1 + e ? PALA.G[1] : 0) : e > 5 ? (q < 4.6 ? (w > 0 ? PALA.G[2] : PALA.G[1]) : 0) : q > 2.6 && q < 4.6 ? (w > 0 ? PALA.G[2] : PALA.G[0]) : 0; };
  for (let y = Math.floor(Math.min(ty, ty - sa * L) - 9); y <= Math.max(ty, ty - sa * L) + 9; y++) for (let x = Math.floor(Math.min(tx, tx - ca * L) - 9); x <= Math.max(tx, tx - ca * L) + 9; x++) { const dx = x - tx, dy = y - ty, c = mat(-(dx * ca + dy * sa), dx * sa - dy * ca); if (c) m.set(y * 1000 + x, c); }
  for (const k of m.keys()) for (const q of [1, -1, 1000, -1000]) if (!m.has(k + q)) px((k + q + 1e6) % 1000, Math.floor((k + q + 1e6) / 1000) - 1000, K);
  for (const [k, c] of m) px((k + 1e6) % 1000, Math.floor((k + 1e6) / 1000) - 1000, c); return [tx, ty]; };
const ondaSuelo = (x, y, r, c, a = 0.8, f = 0.3) => { const n = Math.ceil(r * 5); for (let i = 0; i < n; i++) { const g = i / n * 6.283; if ((i >> 2) % 3 === 2) continue; px(x + Math.cos(g) * r, y + Math.sin(g) * r * f, c, a); } };
'''

E['lb-formas'] = ('Las formas', '''// LB-FORMAS (frase 20), sin cartela. Cómo se busca sin excavar: lo que se midió en 2010 y lo que no se puede saber. Cinco planos:
//  1. (2010) «What did get published»: el instituto: la hoja sale de la impresora, pasa de mano en mano, cae en el montón y le
//     ponen la tapa: el estudio («study») se pone de pie; el del bigote le da una palmada al carrito del radar («the radar»), que pita;
//  2. (2010) «which measured a patch of the field»: uno cierra el cuadro corriendo con la cuerda; la científica pasa el carrito
//     por dentro y, por donde pasa, la arena enseña las manchas («found, not very deep»); Atom salta en su esquina;
//  3. (2010) «a whole group of long and square shapes»: la imagen se dibuja por líneas; las líneas de luz la unen con el papiro
//     («a good match») y de él se levanta un Heródoto de papel («Herodotus»); dos formas no encajan y Atom se encoge;
//  4. (sin año) «these devices don't see walls»: en corte: las ondas bajan; Atom se apoya en la pared que cree que hay, y no hay
//     ninguna («walls»): solo cambia la tierra, un puñado claro y otro oscuro («the ground changes»);
//  5. (sin año, sueño) «if it's a room or a pocket of salty water»: la misma mancha, dos cosas; delante, Atom llega corriendo con una
//     pala más grande que él y la clava («dig»).''', COMUN + r'''
// los instantes, en segundos de la escena con la voz de hoy, pasados a fracciones de su frase
const s = (x) => en('formas', (x - 0.2) / 28.356);
const P2 = s(7.0), P3 = s(11.72), P4 = s(18.1), P5 = s(23.9);

// ── 1 · el instituto ──
const CAL = H('#1c3a8a', '#2a7ab0', '#3ab08a', '#a0d060', '#f0c838', '#e0482c');
const hojita = (x, y) => { x = ri(x); y = ri(y); R.rect(x - 7, y - 5, x + 7, y + 5, K); R.rect(x - 6, y - 4, x + 6, y + 4, hex('#fbf8ec')); for (let j = -3; j <= 3; j++) for (let i = -5; i <= 5; i++) { const d = Math.min(Math.hypot((i + 2) / 2.4, (j + 1) / 1.4), Math.hypot((i - 3) / 1.6, (j - 1) / 2)); R.pset(x + i, y + j, CAL[clamp(Math.floor(6 - d * 2.4), 0, 5)]); } };
const coge = s(1.2), da = s(1.75), posa = s(2.45), tapa = s(3.36), pie = s(4.05), ole = s(4.86), va1 = s(5.35), toca1 = s(6.3);
const p1 = (t) => {
  const sale = t < coge ? lin(t, -0.5, coge - 0.15) : lin(t, s(3), s(8)), est = 0.3 * suave(lin(t, posa, posa + 0.4)) + 0.3 * lin(t, tapa - 0.32, tapa) + 0.4 * suave(lin(t, pie, pie + 0.55));
  const O = { encuadre: 'instituto', sale, estudio: est }; T.gabinete(R, t, O);
  for (let y = 14; y < 23; y++) for (let x = 0; x < 320; x++) { const c = R.pget(x, y); if (lum(c) > 112) px(x, y, hex('#5c5344'), 0.72); }   // la cornisa, en sombra: detrás de ella va el año
  // el tercero coge la hoja y se la da a ella, que la deja en el montón; el del bigote cuadra las hojas, y luego va a darle una palmada al radar
  const g3 = t > coge + 0.2, e3 = t > ole && t < ole + 1, pasa = suave(lin(t, da, da + 0.35)), deja = suave(lin(t, posa - 0.4, posa));
  const c3 = act(EL.cientifico3LB, 200, 146, t, { dir: g3 ? -1 : 1, sostiene: e3 || t > posa + 0.3 ? false : g3 ? [192, 134] : [216, 134], brazos: e3, sonrisa: t > tapa, habla: t > s(5.9) && Math.sin(t * 9) > 0 });
  const e2 = t > ole + 0.12 && t < ole + 1.1, c2 = act(EL.cientifica2LB, 162, 146, t, { dir: t > da + 0.38 && t < va1 + 0.3 ? -1 : t < da + 0.4 ? 1 : -1, sostiene: e2 || t > tapa + 0.4 ? false : t > da + 0.38 ? [156, lerp(134, 140, deja)] : t > coge + 0.25 ? [182, 134] : false, brazos: e2, sonrisa: t > tapa });
  if (t > coge - 0.05 && t < posa) { const a = t < da ? [c3.mano[0] + (g3 ? -4 : 3), c3.mano[1] - 2] : [lerp(c3.mano[0] - 4, t > da + 0.38 ? c2.mano[0] - 3 : c2.mano[0] + 4, pasa), c2.mano[1] - 2]; hojita(lerp(a[0], 136, deja), lerp(a[1], 140, deja)); }
  const w = suave(lin(t, va1, va1 + 0.75)), pal = t > toca1 - 0.25, golpe = pal ? Math.abs(Math.sin((t - toca1) * 8)) * 4 * (t < toca1 + 0.5 ? 1 : 0) : 0, c1x = lerp(88, 70, w);
  T.gabineteDelante(R, t, O);
  act(EL.cientifico1LB, c1x, 150, t, { dir: t > va1 ? -1 : 1, anda: w > 0 && w < 1, sostiene: pal ? [58, 134 - golpe] : t > posa - 0.2 && t < tapa + 0.35 ? [112, 138 + (Math.sin(t * 22) > 0 ? 1 : 0)] : false, sonrisa: t > tapa, habla: t > s(0.4) && t < s(2) && Math.sin(t * 10) > 0 });
  // el radar contesta: tres ondas por el suelo y su pantallita
  for (let k = 0; k < 4; k++) { const u = (t - toca1 - k * 0.2) / 0.9; if (u > 0 && u < 1) ondaSuelo(40, 147, 8 + u * 44, C.luz, 0.95 * (1 - u)); }
  if (t > toca1 && Math.floor(t * 8) % 2) chispa(47, 116, 4, C.luz);
  if (t > pie + 0.4 && t < pie + 1.1) { const u = (t - pie - 0.4) / 0.7; for (let k = 0; k < 7; k++) { const a = -2.9 + k * 0.45; chispa(136 + Math.cos(a) * (24 + u * 14), 132 + Math.sin(a) * (18 + u * 12), 2, C.oroL); } }
};

// ── 2 · el cuadro del campo ──
const CU = (u, v) => [110 - 24 * v + (110 + 48 * v) * u, 120 + 38 * v];
const FORMAS = [[0.05, 0.1, 0.56, 0.27], [0.68, 0.08, 0.9, 0.44], [0.07, 0.42, 0.28, 0.72], [0.38, 0.36, 0.49, 0.94], [0.57, 0.58, 0.95, 0.78], [0.13, 0.82, 0.27, 0.95]];
const gira2 = s(9.25), fin2 = s(11.5), cierra2 = s(9.3), halla = s(9.42);
const p2 = (t) => {
  const f2 = lin(t, P2 + 0.1, s(8.5)), f3 = lin(t, s(8.72), cierra2), cu = t < s(8.6) ? 0.5 + 0.25 * f2 : 0.75 + 0.25 * f3, O = { encuadre: 'estacas', cuerda: cu };
  T.hoy(R, t, O);
  // por donde va el carrito: de ida, por el fondo; de vuelta, por delante
  const ida = lin(t, P2 - 0.2, gira2), vira = suave(lin(t, gira2, gira2 + 0.35)), vue = lin(t, gira2 + 0.35, fin2), cx = t < gira2 ? lerp(122, 212, ida) : lerp(212, 124, vue), cy = lerp(134, 151, vira), dir = t < gira2 + 0.17 ? 1 : -1;
  // lo que hay debajo sale en la arena por donde ha pasado
  const uc = (x, y) => { const v = (y - 120) / 38; return (x - 110 + 24 * v) / (110 + 48 * v); }, brilla = 0.62 + 0.14 * Math.sin(t * 5) + (t > halla ? 0.14 : 0);
  for (let y = 122; y < 157; y++) for (let x = 88; x < 243; x++) { const v = (y - 120) / 38, u = uc(x, y); if (u < 0.01 || u > 0.99) continue; const lejos = v < 0.5 ? (t < gira2 ? (cx - x) / 10 : 9) : t < gira2 + 0.35 ? -1 : (x - cx) / 10; if (lejos < by(x, y)) continue;
    let d = 9; for (const [a, b, c, e] of FORMAS) d = Math.min(d, Math.max((a - u) * 11, (u - c) * 11, (b - v) * 7, (v - e) * 7)); if (d > 0.62) continue; const c = d < -0.5 ? CAL[5] : d < -0.1 ? hex('#ff8a3a') : d < 0.2 ? CAL[4] : CAL[3]; if (brilla * (d > 0.3 ? 0.7 : 1.15) > by(x, y)) px(x, y, c, 0.82); }
  // el del bigote mira por el aparato y levanta el dedo cuando sale
  act(EL.cientifico1LB, 24, 156, t, { dir: 1, sostiene: t < halla ? [40, 134] : false, dedo: t > halla && t < s(10.9), sonrisa: t > halla, habla: t > halla && Math.sin(t * 9) > 0 });
  // el que cierra el cuadro: la cuerda va en su mano
  const sube = t > s(8.72), hx = sube ? lerp(86, 110, f3) : lerp(244, 86, f2), hy = sube ? lerp(158, 120, f3) : 158, da2 = suave(lin(t, s(8.48), s(8.74)));
  const corre = () => { const x = sube ? hx - 21 : hx + lerp(5, -21, da2), y = sube ? hy + 2 : 162 - da2 * 2, r = act(EL.cientifico3LB, x, y, t, { dir: sube || da2 > 0.6 ? 1 : -1, anda: f2 > 0 && f3 < 1, sostiene: f3 < 1 ? [hx, hy - 10] : false, brazos: t > halla + 0.25 && t < halla + 1.2, sonrisa: t > halla }); if (f3 < 1) { const [a, b] = r.mano; R.rect(a - 3, b - 3, a + 3, b + 3, K); R.rect(a - 2, b - 2, a + 2, b + 2, hex('#e8e4dc')); R.rect(a - 2, b - 1, a + 2, b, hex('#d8402c')); } };
  if (sube && f3 > 0.05) corre();
  // la científica con el carrito
  const tr = Math.sin(t * 20) > 0.6 ? 1 : 0, lleva = () => { const x = cx - dir * 21 - 7; const r = act(EL.cientifica2LB, x, cy, t, { dir, anda: vue < 1, sostiene: [cx - dir * 15, cy - 20], sonrisa: t > halla, sorpresa: t > halla && t < halla + 0.5 }); sombra(cx + dir * 4, cy, 15); PIEZAS_GZ.carritoRadar(R, ri(cx), cy - tr, { t, dir }); return r; };
  lleva();
  for (let k = 0; k < 3; k++) { const u = (t * 1.5 + k / 3) % 1; ondaSuelo(cx + dir * 4, cy + 1, 5 + u * 26, C.luz, 0.85 * (1 - u), 0.26); }
  T.hoyDelante(R, t, O);
  if (!(sube && f3 > 0.05)) corre();
  // Atom sujeta la estaca de la esquina, y salta cuando sale algo
  const sa = t > halla + 0.1 && t < halla + 1.3 ? Math.abs(Math.sin((t - halla - 0.1) * 5.2)) * 8 : 0;
  atom(258, 164, t, { dir: -1, pose: t < halla ? 'sostiene' : sa > 0 ? 'brazos' : 'senala', cara: t < halla ? 'normal' : sa > 0 ? 'sorpresa' : 'sonrisa', salto: sa });
};

// ── 3 · la mesa: la imagen y el papiro ──
const casa = s(14.5), nombre = s(15.94), noEnc = s(17.2);
// un Heródoto de papel, recortado del papiro, que se despliega hacia arriba (u) con los pies en (x, y)
const dePapel = (x, y, t, u, o = {}) => { if (u <= 0) return; const bf = BF.papel ?? (BF.papel = R.nuevo()); bf.fill(0); const prev = R.usar(bf); R.actor(EL.herodotoRolloLB, 150, 100, t, { dir: -1, ...o }); R.usar(prev);
  const q = (i, j) => bf[j * 320 + i], T0 = H('#4a2e1a', '#8a6438', '#c8a468', '#ecdcac', '#fff6dc'), ver = (i, j) => { const c = q(i, j); return c ? (lum(c) < 40 ? T0[0] : mz(c, T0[clamp(Math.floor(lum(c) / 52), 0, 4)], 0.3)) : 0; };
  sombra(x, y, 10); for (let j = 70; j <= 101; j++) { const Y = y - ri((100 - j) * u), sg = 0; for (let i = 132; i <= 176; i++) { let c = ver(i, j); if (!c) { for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1], [2, 0], [-2, 0], [0, -2]]) if (j + b >= 70 && ver(i + a, j + b)) { c = hex('#fffaf0'); break; } } if (c) px(x + i - 157 + ri((1 - u) * (100 - j) * 0.3), Y, c); } } };
const p3 = (t) => {
  const O = { encuadre: 'mancha', traza: lin(t, P3, s(13.9)), une: lin(t, casa, s(17.5)) }; T.debajo(R, t, O);
  // Atom recorre la imagen con la lupa mientras se dibuja; luego señala el papiro, y al final se encoge de hombros
  const an = lin(t, P3 - 0.3, s(13.7)), x = lerp(44, 168, an), en1 = t > casa, no = t > noEnc;
  const r = atom(x, 171, t, { dir: no ? 1 : an < 1 ? 1 : en1 ? 1 : -1, pose: an < 1 ? 'camina' : no ? 'brazos' : en1 ? 'senala' : 'sostiene', cara: no ? 'triste' : t > nombre ? 'sonrisa' : en1 ? 'sorpresa' : 'normal' }); if (!en1) T.AT.lupa(R, r.mano[0], r.mano[1] - 1, 1);
  // Heródoto, de papel
  const u = suave(lin(t, nombre - 0.12, nombre + 0.3)), bota = t > nombre + 0.3 && t < nombre + 0.55 ? 1 + 0.1 * Math.sin((t - nombre - 0.3) * 25) : 1;
  dePapel(222, 172, t, u * bota, { habla: t > nombre + 0.5 && t < noEnc && Math.sin(t * 9) > 0, sonrisa: t < noEnc, sorpresa: no && t < noEnc + 0.6, enfado: t > noEnc + 0.6 });
};

// ── 4 · bajo tierra: la pared que no está ──
const FR = (y) => 186 + Math.sin(y * 0.045) * 7 + Math.sin(y * 0.13 + 1) * 3;
const cree = s(19.0), apoya = s(20.35), noHay = s(20.76), solo = s(21.72), cambia = s(22.6);
const SECA = H('#7c5836', '#b08a54', '#dcbc84', '#fff2c4'), MOJ = H('#1c2028', '#36424c', '#5e7278', '#9ab4b8');
const punado = (x, y, P2, k) => { for (let j = -7; j <= 6; j++) for (let i = -9; i <= 9; i++) { const d = Math.hypot(i / 7.6, j / 5.6) + (hs(i, j, k) - 0.5) * 0.16; if (d < 1.2) px(x + i, y + j, d > 1.03 ? BL : d > 0.86 ? K : P2[clamp(Math.floor(2.7 - (i * 0.25 + j * 0.5) * 0.5 + hs(i, j, k + 1) * 1.1 - 0.5), 0, 3)]); } };
const p4 = (t) => {
  const O = { encuadre: 'mancha', camara: 'cerca', ondas: 1 }; T.debajo(R, t, O);
  // la pared que él se imagina: sillares de luz punteada que se deshacen al tocarlos
  const ve = suave(lin(t, cree, cree + 0.7)), rompe = lin(t, noHay, noHay + 0.75);
  if (ve > 0 && rompe < 1) for (let j = 0; j < 6; j++) for (let i = 0; i < 3; i++) { const x0 = 179 + i * 15 - (j % 2) * 7 * (i ? 1 : 0), y0 = 138 - j * 10, k = j * 3 + i, sale = clamp(ve * 7 - j), dx = rompe * (18 + hs(k, 3) * 40) * (hs(k, 5) > 0.3 ? 1 : 0.4), dy = rompe * rompe * 44 * hs(k, 4) - rompe * 10 * hs(k, 6); if (sale <= 0) continue;
    for (let b = 0; b < 9; b++) for (let a = 0; a < 14; a++) { const borde = a === 0 || b === 0 || a === 13 || b === 8, X = ri(x0 + a + dx), Y = ri(y0 + b + dy); if ((1 - rompe) * sale < by(X, Y)) continue; if (borde) px(X, Y, (a + b + Math.floor(t * 6)) % 5 < 4 ? C.luz : BL, 1); else px(X, Y, hex('#c8fff4'), 0.34 + 0.1 * Math.sin(t * 4 + k)); } }
  // Atom: escucha, va hacia ella con las manos por delante, se apoya… y pasa de largo
  const an = suave(lin(t, s(19.35), apoya)), cae = suave(lin(t, noHay, noHay + 0.35)), vuelve = suave(lin(t, solo + 0.1, solo + 0.6)), x = lerp(lerp(lerp(146, 169, an), 190, cae), 180, vuelve), tropieza = Math.sin(cae * Math.PI) * 5, coge4 = t > cambia - 0.2;
  const r = atom(x, 146, t, { dir: t > solo && !coge4 ? -1 : 1, pose: coge4 ? 'brazos' : t < s(19.35) ? 'piensa' : an < 1 ? 'camina' : t < noHay + 0.4 ? 'senala' : vuelve > 0 && vuelve < 1 ? 'camina' : 'quieto', cara: t > noHay && t < solo + 0.2 ? 'sorpresa' : coge4 ? 'sonrisa' : 'normal', salto: tropieza });
  if (rompe > 0) salta(188, 140, t, noHay, 18, [C.luz, BL, C.oroL], 4, { alto: 10, ancho: 44, dura: 0.8 });
  // un puñado de cada tierra: el claro y el oscuro
  if (coge4) { const u = suave(lin(t, cambia - 0.2, cambia + 0.15)), sube = Math.sin(t * 3) > 0 ? 1 : 0; punado(r.mano1[0] - 7, r.mano1[1] - 7 + (1 - u) * 14 - sube, SECA, 31); punado(r.mano[0] + 7, r.mano[1] - 7 + (1 - u) * 14 + sube - 1, MOJ, 37); }
  // y donde cambia, la raya se enciende de arriba abajo
  const ray = lin(t, cambia - 0.1, cambia + 0.6); if (ray > 0) for (let y = 34; y < 34 + 146 * ray; y++) { const f = FR(y); if (y > 118 && y < 147 && Math.abs(f - x) < 16) continue; if ((y + Math.floor(t * 14)) % 6 < 4) { px(f, y, hex('#fff6c8')); px(f + 1, y, C.oroL); px(f - 1, y, C.oro, 0.8); px(f + 2, y, C.oro, 0.7); px(f - 2, y, C.oro, 0.35); px(f + 3, y, C.oro, 0.3); } }
  T.debajoDelante(R, t, O); T.sueno_(R, t, 0.55);
};

// ── 5 · la misma mancha, dos cosas ──
const cuarto5 = s(24.9), agua5 = s(25.66), quien5 = s(26.75), clava5 = s(28.04);
const LOMA = (x) => 167 + Math.sin(x * 0.021 + 1) * 2.4 + Math.sin(x * 0.07) * 1.1;
const RA5 = H('#4a3018', '#805c34', '#bc8e50', '#e4bc78', '#f6dca0');
const loma = () => { const b = BF.loma ?? (BF.loma = (() => { const q = R.nuevo(), prev = R.usar(q); for (let x = 0; x < 320; x++) { const a = ri(LOMA(x)); for (let y = a - 1; y < 180; y++) { const n = vn(x / 9, y / 3, 71) * 1.6 + vn(x / 3, y / 2, 72) * 0.9, v = y === a - 1 ? -1 : y === a ? 4 : 3.1 - (y - a) * 0.16 + n - 1.1 - (Math.sin((y + Math.sin(x * 0.05) * 3) * 1.1) > 0.7 ? 0.7 : 0); R.pset(x, y, v < 0 ? K : ton(RA5, v - 0.5, x, y)); } }
    for (let k = 0; k < 26; k++) { const x = ri(hs(k, 1, 73) * 316), y = ri(LOMA(x) + 3 + hs(k, 2, 73) * 9), w = 1 + ri(hs(k, 3, 73) * 3); R.rect(x, y - 1, x + w, y, C.astillaS); R.rect(x, y - 1, x + w - 1, y - 1, C.astilla); R.rect(x, y + 1, x + w, y + 1, RA5[0]); }
    R.usar(prev); return q; })()); for (let i = 160 * 320; i < 57600; i++) if (b[i]) R.buf[i] = b[i]; };
const p5 = (t) => {
  const el = -suave(lin(t, cuarto5 - 0.15, cuarto5 + 0.15)) + 2 * suave(lin(t, agua5 - 0.1, agua5 + 0.25)) - suave(lin(t, quien5, quien5 + 0.5)); T.debajo(R, t, { encuadre: 'dosCosas', elige: el });
  // de la mancha baja una chispa: primero al cuarto, luego al agua
  for (const [t0, X, Y] of [[cuarto5 - 0.5, 88, 122], [agua5 - 0.42, 232, 116]]) { const u = lin(t, t0, t0 + 0.5); if (u > 0 && u < 1) for (let k = 0; k < 9; k++) { const q = clamp(u - k * 0.045), e = suave(q); if (q > 0) chispa(lerp(160, X, e), lerp(56, Y, e * e), k ? 2 : 5, k ? C.oro : C.oroL); } const v = (t - t0 - 0.5) / 0.7; if (v > 0 && v < 1) for (let k = 0; k < 14; k++) { const a = k * 0.449; chispa(X + Math.cos(a) * v * 34, Y + Math.sin(a) * v * 20, 1, C.oroL); } }
  T.sueno_(R, t, 1);
  // delante, la arena de verdad: Atom llega corriendo con la pala al hombro, la voltea y la clava
  loma();
  const duda = t > s(26.7) && t < clava5, ella = t > cuarto5 - 0.1 && t < agua5 + 0.1, el2 = t > agua5 && t < s(26.7);
  act(EL.cientifica2LB, 5, ri(LOMA(12)) + 5, t, { dir: 1, sostiene: ella ? [24, 150] : false, habla: ella && Math.sin(t * 11) > 0, sonrisa: ella, enfado: el2, sorpresa: t > clava5, brazos: duda && t > s(26.85) && t < s(27.6) });
  act(EL.cientifico1LB, 300, ri(LOMA(307)) + 5, t, { dir: -1, sostiene: el2 ? [292, 146] : false, habla: el2 && Math.sin(t * 11) > 0, sonrisa: el2, enfado: ella, sorpresa: t > clava5, brazos: duda && t > s(26.95) && t < s(27.7) });
  const an = lin(t, quien5, clava5 - 0.34), x = lerp(-34, 146, an), y = ri(LOMA(clamp(x, 0, 319))) + 3, gi = suave(lin(t, clava5 - 0.36, clava5)), hinca = t > clava5, tb = hinca ? Math.sin((t - clava5) * 40) * 0.09 * Math.exp(-(t - clava5) * 6) : 0;
  if (an > 0) { const bota = an < 1 ? Math.abs(Math.sin(t * 15)) * 2 : Math.sin(gi * Math.PI) * 6, a = lerp(-2.55, 1.5, gi) + tb + (an < 1 ? Math.sin(t * 15) * 0.05 : 0), gx = x + lerp(3, 14, gi), gy = y - bota - lerp(7, 12, gi);
    sombra(x + 14, y, 6 * gi); pala(gx, gy, a, lerp(26, 16, gi));
    const r = atom(x, y, t, { dir: 1, pose: hinca ? 'senala' : an < 1 ? 'camina' : 'brazos', cara: hinca ? (t > clava5 + 0.35 ? 'guino' : 'sonrisa') : 'normal', salto: bota });
    if (an < 1) for (let k = 0; k < 4; k++) polvo(x - 12, y, t, t - ((t * 4 + k) % 4) * 0.12, RA5[3], { r: 5, n: 2, dura: 0.5 });
    salta(x + 15, y, t, clava5, 26, [RA5[4], RA5[3], RA5[2], C.astilla], 5, { alto: 16, ancho: 46, dura: 0.7 }); polvo(x + 15, y + 1, t, clava5, RA5[3], { r: 14, n: 7 }); }
};

T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5]], {
  año: (t) => (t < P4 ? 2010 : null),
  efectos: [[0.1, 'maquina', { dur: 1.1 }], [da, 'papel'], [tapa, 'golpecito'], [ole, 'palmada'], [toca1, 'bip'],
    [s(8.6), 'pasos'], [halla, 'brillo'], [s(10.6), 'bip'],
    [P3 + 0.3, 'lapiz'], [nombre, 'papel'], [noEnc, 'boing'],
    [cree, 'zumbido'], [noHay, 'chof'], [cambia, 'golpecito'],
    [agua5, 'burbujas', { dur: 1.2 }], [clava5, 'toc']] });
''')

E['lb-hoy'] = ('Hoy', '''// LB-HOY (frase 21), 2026, cartela «2026». Quién está excavando ahora. Siete planos, todos en 2026:
//  1. «nobody had officially dug»: el campo con la pala de 1911, clavada y con un nido: Atom llega con la suya, la clava, tira de la
//     vieja («since 1911»), no se mueve, el pájaro protesta y él se cae sentado;
//  2. «there was a team of Egyptian archaeologists»: la cuadrícula: la arqueóloga cepilla y sale un trozo de columna; otro trae un
//     capazo; ella levanta una astilla («what's left of it») y todos se alegran;
//  3. «photos went around»: la zanja: los del borde sacan fotos, que salen volando; abajo Atom salta y no llega a lo alto de un
//     bloque («huge blocks»);
//  4. «nobody has explained yet»: un teléfono le saca la foto midiendo el bloque; Atom se encoge de hombros;
//  5. «the problem of the water»: la bomba echa agua al canal y el hoyo no baja; en el agua asoma el recuerdo de Petrie, en sepia, con
//     el agua por la cintura;
//  6. «now covers even the entrance»: Atom baja los escalones y se queda igual que él;
//  7. «any stairs going down»: la arqueóloga levanta la tabla con mucha ilusión: arena. Se miran, y la tabla cae («a word»).''', COMUN + r'''
const s = (x) => en('hoy', (x - 1.5) / 33.909);
const P2 = s(7.1), P3 = s(14.22), P4 = s(19.12), P5 = s(22.66), P6 = s(27.1), P7 = s(30.92);
const ARE = H('#805c34', '#bc8e50', '#e4bc78', '#f6dca0');

// ── 1 · la pala de 1911 ──
const llega1 = s(3.45), clava1 = s(3.85), agarra1 = s(4.55), suelta1 = s(5.95), tirones = [s(4.75), s(5.15), s(5.55)];
const p1 = (t) => {
  const O = { encuadre: 'campo', camara: 'cerca', lata: 0.15 + 0.75 * lin(t, 1.3, P2) }; T.hoy(R, t, O);
  // llega con la pala al hombro, la clava y va a por la vieja
  const an = lin(t, 1.2, llega1), va = suave(lin(t, clava1 + 0.2, agarra1)), gi = suave(lin(t, llega1, clava1)), cae = lin(t, suelta1, suelta1 + 0.4);
  const xp = lerp(-8, 84, an), x = va > 0 ? lerp(84, 140, va) : xp, yS = 160, tb = t > clava1 ? Math.sin((t - clava1) * 40) * 0.09 * Math.exp(-(t - clava1) * 6) : 0;
  const bota = an > 0 && an < 1 ? Math.abs(Math.sin(t * 13)) : 0, a = lerp(-2.55, 1.62, gi) + tb + (an < 1 ? Math.sin(t * 13) * 0.05 : 0);
  if (gi > 0.5) sombra(98, yS, 6); pala(xp + lerp(3, 13, gi), yS - bota - lerp(7, 11, gi), a, lerp(26, 15, gi)); salta(97, yS, t, clava1, 16, ARE, 2, { alto: 9, ancho: 30, dura: 0.6 });
  // los tirones: se echa atrás, y nada; al tercero se le escapan las manos y se cae sentado
  let tira = 0; for (const q of tirones) { const u = (t - q) / 0.34; if (u > 0 && u < 1) tira = Math.sin(u * Math.PI); }
  const xa = x - tira * 2 - suave(cae) * 22, salto = cae > 0 && cae < 1 ? Math.sin(cae * Math.PI) * 10 : 0, sentado = cae >= 1;
  atom(xa, yS + (sentado ? 4 : 0), t, { dir: 1, pose: an > 0 && an < 1 || (va > 0 && va < 1) ? 'camina' : cae > 0 ? 'brazos' : t > agarra1 ? 'senala' : gi > 0 && gi < 1 ? 'brazos' : 'senala', cara: cae > 0 ? 'sorpresa' : tira > 0 ? 'triste' : 'normal', salto, sombra: true });
  tirones.forEach((q, k) => { salta(150 + k * 5, 60, t, q, 10, H('#c06030', '#8a3a18', '#e0a060', '#d8c8a0'), k, { alto: 3, ancho: 30, dura: 0.9 }); salta(166, 122, t, q, 10, H('#c06030', '#e08a48', '#8a3a18'), k + 9, { alto: 5, ancho: 34, dura: 0.7 }); });
  if (sentado) { for (let i = -13; i <= 13; i++) { const h2 = ri(5 * Math.sqrt(1 - (i / 13.5) ** 2) + hs(i, 4) * 1.2); for (let j = 0; j < h2; j++) px(xa + i, yS + 6 - j, j === h2 - 1 ? ARE[3] : ton(ARE, 2.3 - i * 0.05 - j * 0.03 + (vn(i / 3, j / 2, 12) - 0.5), ri(xa) + i, j)); } polvo(xa, yS + 4, t, suelta1 + 0.4, ARE[3], { r: 13, dura: 0.45 }); }
  // el pájaro protesta: su raya de pío y una pluma que baja
  for (const q of [tirones[1] + 0.1, tirones[2] + 0.1, suelta1 + 0.3]) if (t > q && t < q + 0.3) { for (const [i, j] of [[0, 0], [5, 5], [5, -5]]) R.linea(186 + i * 0.4, 30 + j, 192 + i * 0.6, 28 + j * 1.6, K); }
  const pl = (t - tirones[2]) / 2; if (pl > 0 && pl < 1) { const X = 190 + Math.sin(pl * 9) * 9, Y = 40 + pl * 74; R.linea(X - 3, Y, X + 3, Y - 2, BL); px(X - 4, Y + 1, C.grisS ?? K); px(X, Y, hex('#a8b0c0')); }
  T.hoyDelante(R, t, O);
};

// ── 2 · el equipo ──
const saca2 = s(12.55), queda2 = s(12.94), CZ = H('#7e6c56', '#b8a688', '#ece2cc', '#fbf5e4');
const astilla = (x, y) => { x = ri(x); y = ri(y); const A = ['....kkkkkk.', '..kkLLLLLSk', '.kLLLLLLSSk', 'kLTTTTTTSk.', 'kLLOLLOLSk.', 'kLLLLLLSk..', '.kSSSSSk...', '..kkkkk....'], q = { k: K, L: CZ[3], S: CZ[1], T: C.turquesa, O: C.rojoE }; A.forEach((f, j) => { for (let i = 0; i < 11; i++) if (q[f[i]]) R.pset(x - 5 + i, y - 6 + j, q[f[i]]); }); };
// el trozo de columna de papiro que va saliendo de la arena (u)
const trozo = (x, y, u, t) => { const w = 11; sombra(x, y, 14); for (let j = 0; j < 17; j++) { const Y = y - j, m = w - (j > 12 ? (j - 12) * 1.4 : 0) + (j < 3 ? 1 : 0); for (let i = -Math.ceil(m); i <= m; i++) { const b = Math.abs(i) > m - 1 || j === 0 || j > 15 || (j > 11 && hs(i >> 1, 3, 8) > 0.6 && j > 14); let v = 2.6 - Math.abs(i + 4) * 0.2 + (Math.abs((i + 40) % 4) < 1 ? -1 : 0); const c = b ? K : j === 8 || j === 9 ? C.turquesa : j === 7 || j === 10 ? C.ocre : ton(CZ, v - 0.4, x + i, Y); R.pset(x + i, Y, c); } }
  const al = ri(17 * (1 - u)) + 3; for (let i = -18; i <= 18; i++) { const h2 = ri(al * Math.sqrt(Math.max(0, 1 - (i / 18.5) ** 2)) + hs(i, 5) * 1.2); for (let j = -1; j < h2; j++) R.pset(x + i, y - j, j === h2 - 1 ? ARE[3] : ton(ARE, 2.2 - i * 0.05 - (h2 - j) * 0.06 + (vn((x + i) / 3, (y - j) / 2, 9) - 0.5) * 1.2, x + i, y - j)); } };
const p2 = (t) => {
  const O = { encuadre: 'cuadricula' }; T.excavacion(R, t, O);
  const cep = t < s(11.7), sacada = t > saca2 - 0.35, quita = lin(t, P2, s(11.7)), fiesta = t > queda2;
  trozo(116, 163, quita, t);
  // ella cepilla; la arena salta; luego levanta una astilla
  const r = cabeceo(() => act(EL.arqueologa2LB, 84, 163, t, { dir: 1, sostiene: cep ? [104, 152 + Math.sin(t * 11) * 3] : sacada ? [112, lerp(152, 143, suave(lin(t, saca2 - 0.35, saca2)))] : [104, 152], sonrisa: t > s(11.7) }), 84, 163, 1, cep ? -1 : sacada ? 1 : 0);
  if (!sacada) { const [a, b] = r.mano, q = Math.sin(t * 11) > 0 && cep ? 1 : 0; for (let i = 0; i < 5; i++) { R.pset(a + 2 + i, b + 1, K); R.pset(a + 2 + i, b, C.maderaL); R.pset(a + 2 + i, b - 1, K); } for (let i = 0; i < 4; i++) for (let j = -2; j <= 2; j++) R.pset(a + 7 + i, b + j + (i > 1 ? q : 0), Math.abs(j) === 2 ? K : i < 1 ? C.oroS : hex('#f0e0b8')); }
  else { astilla(r.mano[0] + 3, r.mano[1] - 4); if (t > saca2) { const v = lin(t, saca2, saca2 + 0.5); for (let k = 0; k < 8; k++) { const a = k * 0.785 + 0.3; chispa(r.mano[0] + 3 + Math.cos(a) * (6 + v * 9), r.mano[1] - 6 + Math.sin(a) * (6 + v * 9), v < 1 ? 2 : Math.sin(t * 6 + k) > 0.4 ? 1 : 0, C.oroL); } } }
  if (cep) for (let k = 0; k < 16; k++) salta(110, 156, t, P2 - 0.4 + k * 0.29, 11, ARE, k, { alto: 7, ancho: 30, va: 10, dura: 0.7 });
  // el del casco blanco habla con el del azul, que trae el capazo; los dos se acercan a mirar
  const tr = lin(t, P2 + 0.1, s(10)), x3 = lerp(326, 226, tr), y3 = lerp(175, 162, suave(lin(-x3, -258, -230))), deja = suave(lin(t, s(10), s(10.4)));
  const c3 = act(EL.arqueologo3LB, x3, y3, t, { dir: -1, anda: tr < 1, sostiene: deja < 1 ? [x3 - 6, y3 - 12 + deja * 5] : false, brazos: fiesta, sonrisa: fiesta, sorpresa: t > saca2 && !fiesta });
  if (deja < 1) PIEZAS_GZ.cestaArena(R, c3.mano[0] - 3, ri(lerp(c3.mano[1] + 7, 164, deja)), {}); else { sombra(217, 164, 9); PIEZAS_GZ.cestaArena(R, 217, 164, {}); }
  const v1 = suave(lin(t, s(11.3), s(12.3))), x1 = lerp(176, 152, v1);
  act(EL.arqueologo1LB, x1, 163, t, { dir: t < s(9.4) ? 1 : -1, anda: v1 > 0 && v1 < 1, dedo: t > s(9.4) && t < s(11.2), habla: t > s(8.5) && t < s(11.2) && Math.sin(t * 9) > 0, brazos: fiesta && t < queda2 + 0.9, sonrisa: t > saca2 });
  // Atom, con la lupa, busca por el suelo y acaba mirando la astilla
  const b2 = lin(t, P2, s(11.9)), xa = 62 - Math.sin(b2 * Math.PI * 3) * 6, g = atom(xa, 170, t, { dir: b2 < 1 && Math.cos(b2 * Math.PI * 3) > 0 ? -1 : 1, pose: b2 < 1 ? 'camina' : fiesta ? 'brazos' : 'sostiene', cara: fiesta ? 'sonrisa' : t > saca2 ? 'sorpresa' : 'normal', salto: fiesta ? Math.abs(Math.sin((t - queda2) * 6)) * 5 : 0 }); if (!fiesta) T.AT.lupa(R, g.mano[0], g.mano[1], 1, b2 < 1 && Math.cos(b2 * Math.PI * 3) > 0 ? -1 : 1);
  T.excavacionDelante(R, t, O);
};

// ── 3 · la zanja: las fotos vuelan ──
const flash3 = [s(15.6), s(15.95), s(16.35), s(16.8)], mano3 = [[84, 64], [234, 64], [177, 64], [84, 64]], grande3 = s(17.64);
const destello = (x, y, u) => { if (u < 0 || u > 1) return; const r = 5 + (1 - u) * 13; for (let k = 0; k < 8; k++) { const a = k * 0.785, l = k % 2 ? r * 0.55 : r; for (let i = 0; i < l; i++) px(x + Math.cos(a) * i, y + Math.sin(a) * i, BL, 1 - i / l * 0.5); } R.disco(ri(x), ri(y), ri(3 * (1 - u) + 1), BL); };
const tele = (x, y, dir) => { x = ri(x); y = ri(y); R.rect(x - 2, y - 5, x + 2, y + 2, K); R.rect(x - 1, y - 4, x + 1, y + 1, hex('#5ab8d8')); };
const foto = (x, y, k, t) => { x = ri(x); y = ri(y); const in2 = ri(Math.sin(t * 5 + k * 2) * 2); for (let j = -9; j <= 9; j++) for (let i = -11; i <= 11; i++) { const X = x + i, Y = y + j + ri(i * in2 / 11), b = Math.abs(i) === 11 || Math.abs(j) === 9; if (b) { px(X, Y, K); continue; } if (Math.abs(i) > 8 || j < -7 || j > 5) { px(X, Y, i < 0 || j < 0 ? BL : hex('#dcdce8')); continue; } let c = j < -2 ? hex('#6ab8e8') : ARE[2]; const w = [6, 5, 4][k % 3], al = [6, 7, 5][k % 3]; if (Math.abs(i) <= w && j > 3 - al * 1.4 && j <= 4) c = i > w - 2 ? CZ[1] : Math.abs(i) === w || j === 4 ? CZ[0] : j === -1 && Math.abs(i) < 3 && k % 2 === 0 ? C.turquesa : CZ[3]; px(X, Y, c); } };
const p3 = (t) => {
  const O = { encuadre: 'bloques' }; T.excavacion(R, t, O);
  // llegan al borde y se asoman
  const q = (x0, x1, a, b) => { const u = lin(t, a, b); return [lerp(x0, x1, u), u < 1]; };
  const [xa, wa] = q(22, 66, P3 - 0.3, s(15.2)), [xb, wb] = q(290, 236, P3 - 0.3, s(15.3)), [xc, wc] = q(116, 158, P3 - 0.2, s(15.1)), ay = t > grande3 - 0.1;
  const A = cabeceo(() => act(EL.arqueologo1LB, xa, 78, t, { dir: 1, anda: wa, sostiene: wa ? false : [xa + 20, 66], sonrisa: t > flash3[0] }), xa, 78, 1, wa ? 0 : -1), B = cabeceo(() => act(EL.turistaHoyLB, xb, 78, t, { dir: -1, anda: wb, sostiene: wb ? false : [xb - 4, 66], sorpresa: ay }), xb, 78, -1, wb ? 0 : -1), D = cabeceo(() => act(EL.arqueologa2LB, xc, 78, t, { dir: 1, anda: wc, sostiene: wc ? false : [xc + 20, 66], sorpresa: ay }), xc, 78, 1, wc ? 0 : -1);
  const M3 = [A.mano, B.mano, D.mano, A.mano]; if (!wa) tele(A.mano[0] + 1, A.mano[1] - 1); if (!wb) tele(B.mano[0] - 1, B.mano[1] - 1); if (!wc) tele(D.mano[0] + 1, D.mano[1] - 1);
  flash3.forEach((f, k) => destello(M3[k][0], M3[k][1] - 4, (t - f) / 0.35));
  // Atom salta al lado del bloque de pie y no llega ni a la mitad
  const w = lin(t, P3 + 0.2, s(16.7)), x = lerp(120, 170, w), sa = t > grande3 - 0.15 ? Math.abs(Math.sin((t - grande3 + 0.15) * 4.6)) * 20 : 0;
  atom(x, 156, t, { dir: 1, pose: w < 1 ? 'camina' : sa > 2 ? 'brazos' : 'senala', cara: sa > 0 || w >= 1 ? 'sorpresa' : 'normal', salto: sa });
  T.excavacionDelante(R, t, O);
  // las fotos salen de los teléfonos y se van volando por los dos lados
  flash3.forEach((f, k) => { const u = (t - f - 0.1) / 2.1; if (u <= 0 || u >= 1) return; const d = k === 0 || k === 3 ? -1 : 1, x0 = M3[k][0] + (k === 1 ? -10 : 9), v = clamp((u - 0.16) / 0.84), X = x0 + d * v * v * (d > 0 ? 332 - x0 : x0 + 14), Y = lerp(M3[k][1] - 12, 34 + (k % 3) * 3, suave(u / 0.26)) + Math.sin(v * 9 + k) * 3 * clamp(v * 4); foto(X, Y, k, t); });
};

// ── 4 · el teléfono ──
const disp4 = s(20.1), dice4 = s(20.75), que4 = s(21.12);
const p4 = (t) => {
  const f = t < disp4 ? 0 : t < disp4 + 0.4 ? (t - disp4) : Math.min(1, 0.4 + (t - disp4 - 0.4) * 1.5), O = { encuadre: 'bloques', camara: 'cerca', foto: f, atomX: 90 }; T.excavacion(R, t, O);
  // mide el bloque a brazadas, posa, y luego se rasca y se encoge
  const an = lin(t, P4 - 0.2, disp4 - 0.25), x = lerp(44, 90, an), paso = Math.abs(Math.sin(an * Math.PI * 3)) * (an < 1 ? 5 : 0), mira = t > dice4 - 0.2 && t < que4, enc = t >= que4;
  atom(x, 158, t, { dir: mira ? -1 : 1, pose: mira ? 'piensa' : 'brazos', cara: enc ? 'triste' : mira ? 'normal' : 'sonrisa', salto: enc ? (t < que4 + 0.3 ? Math.sin((t - que4) / 0.3 * Math.PI) * 4 : 0) : paso });
  if (enc) { const u = suave(lin(t, que4, que4 + 0.25)), y = ri(134 - 12 * u + Math.sin(t * 3) * 1.4); for (const [dx, dy, e] of [[-6, 0, 3]]) { for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [-1, 1]]) R.icono('?', 90 + dx + a, y - 14 + b, K, K, e); R.icono('?', 90 + dx, y - 14, C.oroL, C.oroS, e); } }
  T.excavacionDelante(R, t, O);
  // el destello del decorado se corta en x 200: aquí sigue hasta el borde, por fuera del teléfono
  const des = f <= 0 || f >= 0.4 ? 0 : f < 0.14 ? f / 0.14 : 1 - (f - 0.14) / 0.26; if (des > 0) for (let y = 0; y < 180; y++) for (let x2 = 200; x2 < 320; x2++) { if (x2 < 294 && y > 60 && y < 119 && Math.hypot(Math.max(194 - x2, x2 - 285, 0), Math.max(69 - y, y - 110, 0)) < 7.5) continue; const e = des * (1 - Math.hypot(x2 - 90, y - 100) / 190) * 0.62; if (e > 0.02) px(x2, y, BL, e); }
  // la mano que sujeta el teléfono y aprieta
  const ap = t > disp4 - 0.18 && t < disp4 + 0.12 ? -2 : 0; T.brazo(R, 336, 146, 281 + ap, 113 + ap, '#5a9a8a', -1, { codo: [319, 131] });
};

// ── 5 · la bomba ──
const pega5 = s(23.56), sale5 = s(25.45), P = {};
const p5 = (t) => {
  const O = { encuadre: 'bomba', late: 1, pato: true }, g = T.excavacion(R, t, O);
  // el recuerdo de Petrie, en sepia, sale del agua del hoyo hasta la cintura
  const u = suave(lin(t, sale5, sale5 + 0.5)); if (u > 0) { const X = 164, W = 152, SE = H('#3a2414', '#7a5028', '#bc8a50', '#ecc68c', '#fff6d8'); const baja = ri((1 - u) * 20);
    retoca(() => { const m = R.actor(EL.petrieLB, X, W + 6 + baja, t, { dir: -1, sostiene: [X - 8, W - 12 + baja], sorpresa: t < sale5 + 0.9, triste: t >= sale5 + 0.9 }).mano; T.i_lampara(R, m[0] - 2, m[1] - 1, t); }, (n, v, x, y) => (y >= W ? v : lum(n) < 40 ? SE[0] : mz(n, SE[clamp(Math.floor(lum(n) / 50), 0, 4)], 0.5)));
    for (let k = 0; k < 3; k++) { const r = 9 + ((t * 0.8 + k / 3) % 1) * 12; ondaSuelo(X + 7, W, r, hex('#c4ecdc'), 0.8 * (1 - (r - 9) / 12), 0.25); } for (let i = -9; i <= 9; i++) if ((i + Math.floor(t * 5)) % 4) px(X + 7 + i, W, hex('#e4f8ec')); }
  // el arqueólogo mira la mira, señala el agua, que no baja, y se lleva las manos a la cabeza
  const w = lin(t, P5 - 0.2, s(23.4)), x = lerp(240, 216, w), har = t > s(24.36) && t < sale5;
  const a = act(EL.arqueologo3LB, x, 156, t, { dir: -1, anda: w < 1, sostiene: t > pega5 && !har && t < sale5 ? [x - 6, 148] : false, brazos: har, enfado: t > pega5 && t < sale5, sorpresa: t > sale5 + 0.2 });
  T.excavacionDelante(R, t, O);
  // Atom va a caballo de la manguera: cada empujón de agua lo levanta
  const sa = Math.abs(Math.sin(t * 4.2)) * (t < sale5 ? 6 : 1.5); atom(P.x ?? 140, 171, t, { dir: 1, pose: t < sale5 ? 'brazos' : 'senala', cara: t < sale5 ? 'sonrisa' : 'sorpresa', salto: sa, sombra: false });
};

// ── 6 · la entrada ──
const baja6 = s(27.25), agua6 = s(28.72);
const p6 = (t) => {
  const O = { encuadre: 'entrada' }, g0 = P.E, u = lin(t, baja6, agua6) * 4, dentro = t >= agua6 - 0.35; if (dentro) O.moja = [g0 ? g0[4][0] : 119];
  const g = T.excavacion(R, t, O); P.E = g.escalones; const k = Math.min(3, Math.floor(u)), f = u >= 4 ? 1 : suave(u - k), [x0, y0] = P.E[k], [x1, y1] = P.E[k + 1], x = lerp(x0, x1, f), y = lerp(y0, y1, f), al = u < 4 && u > 0 ? Math.sin(f * Math.PI) * 5 : 0;
  // la arqueóloga le avisa desde la orilla
  act(EL.arqueologa2LB, 34, 118, t, { dir: 1, dedo: t < agua6, habla: t < agua6 && Math.sin(t * 10) > 0, sorpresa: t > agua6 && t < agua6 + 0.8, triste: t > agua6 + 0.8 });
  atom(x, y, t, { dir: t > s(30.1) ? -1 : 1, pose: u > 0 && u < 4 ? 'camina' : u < 4 ? 'quieto' : t < s(29.4) ? 'brazos' : t < s(30.1) ? 'senala' : 'saluda', cara: u >= 4 ? (t > s(30.1) ? 'triste' : 'sorpresa') : 'sonrisa', salto: al, sombra: false });
  T.excavacionDelante(R, t, O);
  salta(P.E[4][0], 146, t, agua6 - 0.05, 26, H('#c4ecdc', '#7cc4c0', '#ffffff', '#4a9a7a'), 6, { alto: 17, ancho: 54, dura: 0.8 });
  for (let k = 0; k < 4; k++) { const r = (t - agua6 - k * 0.28) * 34; if (r > 3 && r < 60) ondaSuelo(P.E[4][0], 148, r, hex('#c4ecdc'), 0.75 * (1 - r / 60), 0.24); }
};

// ── 7 · la tabla ──
const tira7 = s(31.6), abre7 = s(32.06), abierta7 = s(32.8), ve7 = s(33.45), nadie7 = s(34.2), cae7 = s(34.85), toca7 = s(35.08);
const p7 = (t) => {
  const tb = 0.14 * suave(lin(t, tira7, tira7 + 0.25)) + 0.86 * suave(lin(t, abre7, abierta7)), u = 0.84 * tb * (1 - lin(t, cae7, toca7) ** 2), O = { encuadre: 'cuadricula', camara: 'cerca', tabla: u }, g = T.excavacion(R, t, O), suelta = t > cae7;
  act(EL.arqueologo1LB, 240, 152, t, { dir: -1, sorpresa: t > tira7 && t < ve7, triste: t > nadie7, habla: false, dedo: t > ve7 && t < nadie7 });
  const asa = g.tabla?.asa ?? [118, 140];
  // Atom llega corriendo y se asoma por delante de ella
  const v = lin(t, P7 - 0.2, s(31.9)), xa = lerp(8, 78, v), A = act(EL.arqueologa2LB, 105, 150, t, { dir: t > toca7 + 0.12 ? -1 : 1, sostiene: suelta ? false : asa, sonrisa: t < ve7, sorpresa: t > ve7 && t < nadie7, triste: t >= nadie7 });
  { const [a, b] = suelta ? [asa[0] - 2, asa[1] + 7] : A.mano, n = Math.max(2, Math.ceil(Math.hypot(asa[0] - a, asa[1] - b))); for (let i = 0; i <= n; i++) { const X = lerp(a, asa[0], i / n), Y = lerp(b, asa[1], i / n); px(X - 1, Y, K); px(X + 1, Y, K); px(X, Y + 1, K); } for (let i = 0; i <= n; i++) px(lerp(a, asa[0], i / n), lerp(b, asa[1], i / n), i % 3 ? C.papiro : C.papiroS); }
  atom(xa, 156, t, { dir: 1, pose: v < 1 ? 'camina' : t > cae7 ? 'brazos' : t < ve7 ? 'senala' : 'quieto', cara: t < abierta7 ? 'sonrisa' : t < nadie7 ? 'sorpresa' : 'triste', salto: v >= 1 && t < abierta7 ? Math.abs(Math.sin(t * 6)) * 3 : t > toca7 && t < toca7 + 0.3 ? Math.sin((t - toca7) / 0.3 * Math.PI) * 5 : 0 });
  T.excavacionDelante(R, t, O);
  polvo(126, 153, t, toca7, ARE[3], { r: 16, n: 7, dura: 0.7 }); salta(130, 152, t, toca7, 22, ARE, 8, { alto: 8, ancho: 60, dura: 0.6 });
};

T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7]], { cartela: '2026', año: 2026,
  efectos: [[1.6, 'viento', { dur: 4 }], [clava1, 'toc'], [tirones[1] + 0.1, 'pajaros'], [suelta1 + 0.4, 'golpecito'],
    [P2 + 0.4, 'lapiz'], [s(10.4), 'golpecito'], [saca2, 'brillo'],
    [flash3[0], 'flash'], [flash3[1], 'flash'], [flash3[2], 'flash'], [grande3, 'boing'],
    [disp4, 'flash'], [que4, 'pop'],
    [P5 + 0.1, 'motor', { dur: 4 }], [sale5, 'burbujas', { dur: 1.2 }],
    [baja6 + 0.1, 'pasos'], [agua6, 'chof'],
    [abre7, 'puerta'], [toca7, 'golpecito']] });
''')
