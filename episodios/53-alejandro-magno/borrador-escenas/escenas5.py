E = {}

# piezas comunes de las dos escenas (fondos locales: cielos tramados, nubes de tres tonos, sierras, palmeras, soldados
# pequeños de la columna, jinetes, hogueras, elefante grande); se pegan al principio de cada cuerpo
COMUN = r'''
const K = hex('#1a1424'), ease = (u) => u * u * (3 - 2 * u), ri = Math.round, BL = 0xffffffff;
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const hh = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const tr = (x, y, u) => u * 16 > BY[((y & 3) << 2) | (x & 3)] + 0.5;
const mez = (a, b, u) => { u = cl(u); const f = (s) => Math.round(((a >>> s) & 255) * (1 - u) + ((b >>> s) & 255) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const ps = (x, y, c) => R.pset(ri(x), ri(y), c);
const pg = (x, y) => R.pget(ri(x), ri(y));
const rr = (x0, y0, x1, y1, c) => { for (let y = ri(y0); y <= ri(y1); y++) for (let x = ri(x0); x <= ri(x1); x++) R.pset(x, y, c); };
const osc = (x, y, a) => ps(x, y, mez(pg(x, y), K, a));
const aclara = (x, y, c, a) => ps(x, y, mez(pg(x, y), c, a));
const parla = (t, k = 0) => Math.sin(t * 13 + k) > 0;
const FIJ = new Map();
// lo fijo de un fondo local, una vez, en su búfer (R.usar(prev), nunca R.usar() a secas)
const fijo = (k, f) => { let b = FIJ.get(k); if (!b) { b = R.nuevo(); const prev = R.usar(b); R.recorte(null); f(); R.usar(prev); FIJ.set(k, b); } R.copiar(b); };
// degradado tramado (paradas [[y, color], …]), con cuatro pasos intermedios por tramo
const degradado = (x0, x1, P) => { for (let k = 0; k < P.length - 1; k++) { const [ya, ca] = P[k], [yb, cb] = P[k + 1]; for (let y = ya; y < yb; y++) { const q = (y - ya) / (yb - ya) * 4, i = Math.floor(q), c0 = mez(ca, cb, i / 4), c1 = mez(ca, cb, (i + 1) / 4); for (let x = x0; x <= x1; x++) R.pset(x, y, tr(x, y, q - i) ? c1 : c0); } } };
// fuera de la zona de Atom y de la barra del año
const libre = (x, y) => !((x >= 272 && y <= 48) || (x >= 14 && x <= 176 && y <= 23));
const estrellas = (t, y1, n, sem = 0, a = 1) => { for (let k = 0; k < n; k++) { const x = ri(hh(k, 1, sem) * 319), y = ri(hh(k, 2, sem) * y1); if (!libre(x, y)) continue; const b = Math.sin(t * (0.8 + hh(k, 3, sem) * 3) + k * 1.7), c = b > 0.6 ? BL : b > -0.2 ? hex('#c8d0f0') : hex('#6870a8'); aclara(x, y, c, a); if (hh(k, 4, sem) > 0.9 && b > 0.2) for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) aclara(x + i, y + j, c, a * 0.45); } };
const nube = (cx, cy, w, cs, cb, cc) => { const B = [[0, 0, 0.3], [-0.3, 0.06, 0.22], [0.3, 0.05, 0.24], [-0.1, -0.12, 0.24], [0.14, -0.08, 0.2]];
  for (const [dx, dy, r] of B) R.disco(ri(cx + dx * w), ri(cy + dy * w + 1), Math.max(1, ri(r * w)), cs);
  for (const [dx, dy, r] of B) R.disco(ri(cx + dx * w), ri(cy + dy * w), Math.max(1, ri(r * w * 0.9)), cb);
  for (const [dx, dy, r] of B) if (dy < 0.02) R.disco(ri(cx + dx * w - 1), ri(cy + dy * w - 1), Math.max(1, ri(r * w * 0.55)), cc); };
const nubes = (t, L, cs, cb, cc) => { for (const [x, y, w, v] of L) nube(((x + t * v) % 440 + 440) % 440 - 60, y, w, cs, cb, cc); };
// una sierra por ruido (las caras de sombra a la derecha) con nieve en lo alto; tope: y mínima por x (la zona de Atom)
const sierra = (x0, x1, base, alto, f, sem, c, cs, nieve = 0, cn = BL, tope = () => 0) => { const n = (k) => 0.55 * Math.sin(k * f + sem) + 0.3 * Math.sin(k * f * 2.3 + sem * 1.7) + 0.15 * Math.sin(k * f * 5.3 + sem * 2.9);
  for (let x = x0; x <= x1; x++) { const top = Math.max(tope(x), ri(base - alto * (0.5 + 0.5 * n(x)))), sig = Math.max(tope(x + 1), base - alto * (0.5 + 0.5 * n(x + 1))), lado = sig > top ? cs : c, alt = base - top, ns = nieve ? Math.max(0, ri((alt - alto * (1 - nieve)) * 0.7)) : 0;
    for (let y = top; y <= base; y++) { let col = y - top < ns ? (lado === cs ? mez(cn, cs, 0.4) : cn) : lado; if (y === top && lado === c) col = mez(col, BL, 0.2); if (hh(x, y, sem) > 0.94) col = mez(col, K, 0.18); R.pset(x, y, col); } } };
const palmera = (x, b, h, t, k = 0, cT = hex('#6a4a2a'), cH = hex('#3a6a2a'), cL = hex('#6a9a3a')) => { const sw = Math.sin(t * 1.3 + k) * 1.4;
  for (let j = 0; j < h; j++) { const xx = x + Math.sin(j / h * 1.3) * 3 + sw * j / h; ps(xx, b - j, j % 3 ? cT : mez(cT, K, 0.4)); ps(xx + 1, b - j, mez(cT, hex('#d8b080'), 0.3)); }
  const tx = x + Math.sin(1.3) * 3 + sw, ty = b - h;
  for (let f = 0; f < 8; f++) { const a = -Math.PI + f / 7 * Math.PI + Math.sin(t * 1.7 + f + k) * 0.08, L = 8 + (f % 3) * 2; for (let d = 1; d <= L; d++) { const px = tx + Math.cos(a) * d, py = ty + Math.sin(a) * d * 0.55 + d * d / L * 0.45; ps(px, py, d > L * 0.55 ? cL : cH); ps(px, py + 1, mez(cH, K, 0.35)); } }
  R.disco(ri(tx), ri(ty + 2), 1, hex('#a8602a')); ps(tx - 1, ty + 3, hex('#8a4a1a')); };
// soldado pequeño de la columna (13 px): casco con penacho, coraza, faldón y capa, escudo y sarisa
const soldadito = (x, y, t, o = {}) => { const d = o.dir ?? 1, X = ri(x), Y = ri(y), s = o.anda ? Math.floor(t * 6 + x * 0.3) % 2 : 0;
  const capa = o.capa ?? hex('#a8302a'), bron = o.bronce ?? hex('#c89a4a'), bronS = mez(bron, K, 0.4), piel = o.piel ?? hex('#d89a68');
  const P = (i, j, c) => ps(X + d * i, Y + j, c);
  if (o.sombra !== false) for (let i = -3; i <= 3; i++) osc(X + i, Y + 1, 0.3);
  P(-1 - s, 0, K); P(-1 - s, -1, piel); P(-1, -2, piel); P(1 + s, 0, K); P(1 + s, -1, piel); P(1, -2, piel);
  for (let i = -2; i <= 2; i++) { P(i, -3, i === 2 ? mez(capa, K, 0.3) : capa); P(i, -4, capa); }
  for (let j = -9; j <= -3; j++) P(-3, j, j > -5 ? mez(capa, K, 0.35) : capa);
  for (let j = -8; j <= -5; j++) for (let i = -2; i <= 2; i++) P(i, j, i === 2 ? bronS : j === -8 ? mez(bron, BL, 0.3) : bron);
  for (let j = -11; j <= -9; j++) for (let i = -1; i <= 1; i++) P(i, j, piel); P(1, -10, K);
  if (o.casco !== false) { for (let i = -2; i <= 2; i++) P(i, -12, bron); P(-2, -11, bron); P(-2, -10, bronS); P(0, -13, capa); P(-1, -13, capa); P(-2, -13 + (Math.sin(t * 3 + x) > 0 ? 0 : 1), capa); }
  else { const pe = o.pelo ?? hex('#3a2a1a'); for (let i = -2; i <= 1; i++) P(i, -12, pe); P(-2, -11, pe); P(-2, -10, pe); }
  if (o.escudo !== false) { const cx = X + d * 3, cy = Y - 6; R.disco(cx, cy, 2.6, bronS); R.disco(cx, cy, 1.7, bron); ps(cx, cy, mez(bron, BL, 0.5)); }
  if (o.sarisa) { const inc = o.inclina ?? 3; R.linea(X + d * 2, Y - 2, X + d * (2 + inc), Y - 27, hex('#6a4a2a')); ps(X + d * (2 + inc), Y - 28, hex('#e0e0e8')); ps(X + d * (2 + inc), Y - 29, hex('#e0e0e8')); }
  if (o.palma) { const k = Math.sin(t * 7 + x) * 2; R.linea(X + d * 3, Y - 7, X + d * (4 + k), Y - 18, hex('#3a7a2a')); for (let j = 0; j < 4; j++) { ps(X + d * (3 + k * j / 4) - 1, Y - 11 - j * 2, hex('#5aa83a')); ps(X + d * (3 + k * j / 4) + 1, Y - 12 - j * 2, hex('#5aa83a')); } } };
// gente pequeña sin casco (paisanos): túnicas de colores
const paisano = (x, y, t, k, o = {}) => soldadito(x, y, t, { casco: false, escudo: false, capa: [hex('#c8a060'), hex('#3a6aa8'), hex('#e8dcc0'), hex('#a8402a'), hex('#6a8a3a')][k % 5], bronce: [hex('#e8dcc0'), hex('#d8c8a0'), hex('#a8502a'), hex('#c8b080'), hex('#e0d0b0')][k % 5], pelo: k % 3 ? hex('#1c1424') : hex('#4a3020'), piel: k % 2 ? hex('#c88a58') : hex('#a86a40'), ...o });
// jinete diminuto (silueta a contraluz, 10 px): o.polvo, el color del polvo
const jinetito = (x, y, t, o = {}) => { const d = o.dir ?? 1, X = ri(x), Y = ri(y), c = o.color ?? hex('#2a1e2a'), f = Math.floor(t * 9 + x) % 2;
  if (o.polvo) for (let k = 0; k < 4; k++) { const u = (t * 1.6 + k / 4) % 1; R.disco(ri(X - d * (6 + u * 12)), ri(Y - 2 - u * 3), ri(1 + u * 1.5), mez(o.polvo, pg(X - d * (6 + u * 12), Y - 4), u)); }
  for (let i = -4; i <= 4; i++) { ps(X + i, Y - 4, c); ps(X + i, Y - 5, c); } ps(X + d * 5, Y - 6, c); ps(X + d * 6, Y - 7, c); ps(X + d * 6, Y - 6, c); ps(X + d * 5, Y - 7, c); ps(X + d * 7, Y - 6, c);
  ps(X - d * 5, Y - 5 + f, c); ps(X - d * 6, Y - 4 + f, c);
  for (const i of f ? [-3, -2, 3, 4] : [-4, -1, 2, 5]) { ps(X + i, Y - 3, c); ps(X + i + (f ? d : 0), Y - 2, c); ps(X + i, Y - 1, c); }
  ps(X, Y - 6, c); ps(X, Y - 7, c); ps(X - d, Y - 7, o.capa ?? c); ps(X - d, Y - 6, o.capa ?? c); ps(X, Y - 8, c); ps(X, Y - 9, o.cabeza ?? c); ps(X + d, Y - 8, c); };
// sombra de contacto en el suelo
const sombra = (x, y, w, a = 0.4) => { for (let i = -w; i <= w; i++) { const k = 1 - (i / (w + 1)) ** 2; osc(x + i, y, a * k); if (Math.abs(i) < w * 0.7) osc(x + i, y + 1, a * 0.45 * k); } };
// un personaje del reparto a caballo (R.caballo a la escala de los chibis): el caballo, el jinete recortado por el lomo y su pierna
const jinete = (def, x, suelo, t, o = {}) => { const d = o.dir ?? 1, X = ri(x), S = ri(suelo), g = o.galopa ? Math.floor(t * 8) % 2 : 0;
  sombra(X + 13, S + 1, 12, 0.38);
  R.caballo(X, S - (o.alza ?? 0), t, { dir: d, galopa: o.galopa, color: o.color ?? hex('#2a2228') });
  const ax = X + (d > 0 ? 3 : 8), lomo = S - 9 - g - (o.alza ?? 0);
  R.recorte([0, 0, 319, lomo]); const r = R.actor(def, ax, lomo + 6, t, { dir: d, quieto: true, ...(o.a ?? {}) }); R.recorte(null);
  const lx = ax + 7; for (let j = 1; j <= 5; j++) { ps(lx, lomo + j, j > 4 ? K : o.pierna ?? hex('#d8a070')); ps(lx - d, lomo + j, K); }
  return r; };
const fuego = (x, y, t, s = 1) => { R.linea(ri(x - 5 * s), ri(y), ri(x + 5 * s), ri(y - 2), hex('#3a2414')); R.linea(ri(x - 5 * s), ri(y - 2), ri(x + 5 * s), ri(y), hex('#5a3a22'));
  for (let k = 0; k < 10 * s; k++) { const u = (t * 2.3 + k * 0.37) % 1, xx = x + Math.sin(k * 2.1 + t * 7) * 3 * s * (1 - u), yy = y - 2 - u * 9 * s; ps(xx, yy, u < 0.3 ? hex('#fff2b0') : u < 0.6 ? hex('#f8a830') : hex('#c8401a')); if (u < 0.5) ps(xx + 1, yy, hex('#f8c048')); }
  R.disco(ri(x), ri(y - 2), Math.max(1, ri(2 * s)), hex('#f8b030')); ps(x, y - 2, hex('#fff4c8'));
  for (let k = 0; k < 3; k++) { const u = (t * 0.7 + k / 3) % 1; ps(x + Math.sin(k * 5 + t * 2) * 4, y - 10 * s - u * 16, u < 0.5 ? hex('#ffd060') : hex('#a84018')); } };
const humo = (x, y, t, c = hex('#8a8a98'), n = 4, alto = 22) => { for (let k = 0; k < n; k++) { const u = (t * 0.35 + k / n) % 1, xx = x + Math.sin(u * 5 + k) * 2 + u * 6, yy = y - u * alto; R.disco(ri(xx), ri(yy), ri(1 + u * 2.5), mez(c, pg(xx, yy), 0.2 + u * 0.7)); } };
// luz cálida que se derrama alrededor (tramada)
const halo = (x, y, r, col, a = 0.5, m = 0.32) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const dd = Math.hypot(i, j) / r; if (dd < 1 && tr(ri(x + i), ri(y + j), (1 - dd) * a * 2)) aclara(x + i, y + j, col, m); } };
// un estandarte en un asta (mano en mx, my): o.tipo 'macedonia' (rojo con el sol) o 'india' (verde con el elefante)
const estandarte = (mx, my, t, o = {}) => { const x = ri(mx), y = ri(my), L = o.largo ?? 24, ind = o.tipo === 'india';
  R.linea(x, y + 5, x, y - L, hex('#6a4a2a')); ps(x, y - L - 1, hex('#e0b440')); ps(x, y - L - 2, hex('#f8e08a'));
  const c = ind ? hex('#2a7a4a') : hex('#a8302a'), cs = mez(c, K, 0.35), w = o.ancho ?? 12;
  for (let i = 1; i <= w; i++) { const dy = ri(Math.sin(t * 6 - i * 0.6) * 1.2 * i / w); for (let j = 0; j < 8; j++) ps(x + i, y - L + 1 + j + dy, j === 7 || i === w ? cs : j === 0 ? mez(c, hex('#e0b440'), 0.6) : c); }
  const cx = x + ri(w / 2), cy = y - L + 5 + ri(Math.sin(t * 6 - w * 0.3) * 0.6);
  if (ind) { for (const [a, b] of [[-2, 0], [-1, 0], [0, 0], [1, 0], [-2, -1], [-1, -1], [0, -1], [1, -1], [2, -1], [2, 0], [3, 1], [3, 2], [-2, 1], [1, 1]]) ps(cx + a, cy + b, hex('#f0ece0')); }
  else { ps(cx, cy, hex('#f8d050')); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, 2], [0, -2], [1, 1], [-1, -1], [1, -1], [-1, 1]]) ps(cx + a, cy + b, Math.abs(a) + Math.abs(b) > 1 && a * b === 0 ? hex('#c89a30') : hex('#f0c040')); } };
// un personaje arrodillado: se recorta por los muslos y se baja; las rodillas con su ropa
const arrodillado = (def, x, suelo, t, ropa, o = {}) => { sombra(x + 7, suelo + 1, 8); R.recorte([0, 0, 319, suelo - 4]); const r = R.actor(def, x, suelo + 5, t, { quieto: true, ...o }); R.recorte(null);
  const d = o.dir ?? 1; for (let i = 1; i <= 13; i++) { ps(x + i, suelo - 3, ropa); ps(x + i, suelo - 2, ropa); ps(x + i, suelo - 1, mez(ropa, K, 0.3)); ps(x + i, suelo, K); } ps(x + 1, suelo - 3, K); ps(x + 13, suelo - 3, K); ps(x + (d > 0 ? 14 : 0), suelo - 1, K); return r; };
// EL ELEFANTE DE GUERRA (a 1,0: 46 px de alto; a 1,3 casi 60, más del doble de un chibi): o.dir, o.s, o.manta (gualdrapa), o.bebe (la trompa al agua), o.alza (levanta la trompa 0–1)
const elefante = (x, suelo, t, o = {}) => { const d = o.dir ?? -1, s = o.s ?? 1, X = (i) => ri(x + d * i * s), Y = (j) => ri(suelo - j * s);
  const G = hex('#8a8290'), GS = hex('#625a6a'), GL = hex('#aaa2b0'), GD = hex('#46404e');
  sombra(ri(x), ri(suelo) + 1, ri(25 * s), 0.42);
  const ell = (cx, cy, rx, ry, f) => { for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) if ((i / rx) ** 2 + (j / ry) ** 2 <= 1) f(cx + i, cy + j, i / rx, j / ry); };
  const piel = (xx, yy, u, v) => { let c = v < -0.5 ? GL : v > 0.45 ? GS : G; if (u * d < -0.8) c = GS; if (hh(xx, yy, 7) > 0.86) c = mez(c, GD, 0.35); if ((xx * 3 + yy * 5) % 11 === 0 && v > -0.3) c = mez(c, GS, 0.45); R.pset(xx, yy, c); };
  const borde = (cx, cy, rx, ry) => { for (let a = 0; a < 6.3; a += 0.04) ps(cx + Math.cos(a) * (rx + 0.6), cy + Math.sin(a) * (ry + 0.6), GD); };
  const paso = o.anda ? Math.sin(t * 4) : 0;
  const pata = (i, c, lev) => { const x0 = X(i), top = Y(22), bot = ri(suelo - lev), w = ri(6 * s); for (let yy = top; yy <= bot; yy++) for (let k = 0; k < w; k++) R.pset(x0 + k - ri(w / 2), yy, k === 0 || k === w - 1 ? GD : yy > bot - 2 ? (k % 2 ? hex('#e0d8cc') : GS) : (yy + k) % 6 === 0 ? mez(c, GD, 0.3) : c); };
  pata(-15, GS, Math.max(0, paso) * 2); pata(9, GS, Math.max(0, -paso) * 2);
  const ct = Math.sin(t * 2.2) * 2; for (let j = 0; j < 12 * s; j++) ps(X(-21) - d * ri(ct * j / 12), Y(30) + j, GD); R.disco(X(-21) - d * ri(ct), Y(30) + ri(12 * s), 1, K);
  borde(X(0), Y(30), ri(22 * s), ri(14 * s)); ell(X(0), Y(30), ri(22 * s), ri(14 * s), piel);
  if (o.manta) { const m = o.manta, mS = mez(m, K, 0.35), oro = hex('#e0b440'); for (let i = -12; i <= 12; i++) for (let j = -2; j <= 12; j++) { const xx = X(i * 1), yy = Y(43 - j * 1) ; const c = j > 10 ? (i + j) % 2 ? oro : hex('#a8822a') : j === 10 || Math.abs(i) === 12 ? oro : (i + 2 * j) % 9 === 0 ? mez(m, oro, 0.6) : j > 6 ? mS : m; ps(xx, yy, c); } }
  pata(-9, G, Math.max(0, -paso) * 2); pata(15, G, Math.max(0, paso) * 2);
  borde(X(21), Y(35), ri(10 * s), ri(10 * s)); ell(X(21), Y(35), ri(10 * s), ri(10 * s), piel);
  const al = o.alza ?? 0, sw = o.bebe ? 0.25 : Math.sin(t * 1.3) * 0.35 - al * 2.2, n = 16; let px = x + d * 27 * s, py = suelo - 34 * s;
  for (let k = 0; k <= n; k++) { const u = k / n, a = sw * u * u * 2.2, w = (3.4 - 1.9 * u) * s; R.disco(ri(px), ri(py), Math.max(1, ri(w)), k % 2 ? G : GS); ps(px - d * w * 0.6, py, GL); px += d * Math.sin(a) * 2 * s; py += Math.cos(a) * 2 * s * (o.bebe ? 1.15 : 1); }
  const fl = Math.sin(t * 2.1) * 1.6; borde(X(14), Y(33), ri((6 + fl) * s), ri(9 * s)); ell(X(14), Y(33), ri((6 + fl) * s), ri(9 * s), (xx, yy, u, v) => R.pset(xx, yy, u * d > 0.5 ? GS : (xx + yy) % 5 === 0 ? GS : G));
  R.linea(X(26), Y(26), X(31), Y(22), hex('#f4ecd8')); R.linea(X(26), Y(27), X(31), Y(23), hex('#c8bca8'));
  ps(X(25), Y(38), K); ps(X(26), Y(38), K); ps(X(25), Y(39), GD); if ((t + x) % 4 < 0.12) { ps(X(25), Y(38), G); ps(X(26), Y(38), GS); } };
'''

E['am-luna'] = ('La luna roja', '''// AM-LUNA (frases 21–23), 331 a. C. (cartela «331», barra en negativo); 330 a. C. desde el 15. Diecisiete planos:
// 1. fondo local: la llanura de Mesopotamia al atardecer, el sol bajo, el zigurat lejano y los palmerales; la columna
//    con sus sarisas por el camino y Alejandro a caballo que llega por la izquierda y SEÑALA adelante en «heart of
//    Persia»; el abanderado con el sol; cabras, golondrinas y nubes encendidas (corta en «one night»);
// 2. fondo local: el VADO DEL TIGRIS de noche: los soldados cruzan con el agua por los muslos y el escudo en alto, uno
//    lleva un caballo de la brida, otro sale chorreando a la orilla; en «Darius's army waiting» el centinela de la
//    roca SEÑALA los fuegos persas del horizonte (luna, su reflejo, juncos, luciérnagas);
// 3. mesopotamia campamento general: «the moon darkens» la sombra entra en la luna y en «RED» se vuelve roja (golpe);
//    el aguador que llega suelta el cántaro, el de la derecha señala al cielo y todos se asombran;
// 4. fondo local: tres soldados detrás de un tronco bajo la luna roja: uno mira su caballito de madera («far from
//    home»), otro deja de tocar la lira; en «staring» miran arriba y en «without knowing» sale el «?»;
// 5. mesopotamia campamento cerca: los adivinos en su altar: el humo sube, el viejo alza los brazos («announce»),
//    señala la luna («sign») y en «about to fall» los soldados lo celebran y cae una estrella fugaz;
// 6. PAUSA estudio general: Atom entra con la TABLILLA DE BARRO en las manos y la levanta; en la pizarra el Sol, la
//    Tierra y la Luna que se vuelve roja («that moon») y el calendario con el día rodeado («exact date»);
// 7. babilonia terraza general: la luna se tiñe; un astrónomo la señala y el otro escribe en su tablilla; un mozo
//    cruza con un cesto de tablillas frescas;
// 8. fondo local: la sala del museo de hoy (2026): la tablilla en su vitrina bajo el foco, el relieve del toro alado,
//    la vitrina de tablillas; la niña llega y señala, el turista saca una foto (flash) y el vigilante bosteza;
// 9. babilonia terraza cerca: LA TABLILLA de cerca se llena de cuñas; en «eclipse» se ilumina su renglón y en «battle»
//    el de la batalla; el astrónomo escribe y en «fled» alza la vista;
// 10. estudio mesa: Atom da vueltas a la manivela del planetario HACIA ATRÁS («backward») y los años bajan de 2026 a
//    331; la Luna entra en la sombra de la Tierra;
// 11. fondo local: Babilonia de noche desde el Éufrates (zigurat, murallas, palmeras, la barca con su farol); en «went
//    dark» la luna se apaga y enrojece; salen el «20» y el «331»;
// 12. mapaRuta general (lámpara): los días se cuentan hasta 11, la ruta roja llega a Gaugamela con la ficha que empuja
//    Atom, y en «flees again» la ficha grande de Darío huye hacia Ecbatana; Atom se encoge de hombros;
// 13. fondo local: LA PUERTA DE ISHTAR: el estandarte persa baja («loses everything») y en «open their gates» se abren
//    las puertas de cedro; la gente con palmas y pétalos; Alejandro a caballo llega;
// 14. mapaRuta cerca (día): las fichas persas de Babilonia, Susa, Ecbatana y Persépolis se dan la vuelta y se
//    encienden «one after another»; el «25»; GAG de las fichas: Atom empuja la del rey y la grande de Darío rueda y se
//    cae de la mesa;
// 15. mesopotamia camino general (alba, 330): Alejandro y Hefestión llegan al galope y paran ante el carro volcado;
//    Hefestión lo señala;
// 16. fondo local: la estepa al alba: los nobles huyen a lo lejos por la loma con su polvo y dejan atrás el estandarte
//    del águila; el soldado los señala en «his own nobles»;
// 17. mesopotamia camino cerca: Alejandro DE ESPALDAS se quita el manto («took off his cloak»), lo lleva y lo deja en el
//    suelo junto al carro («covered him»: no se ve a nadie debajo); llegan dos soldados y él da la orden.''', COMUN + r'''
const P2 = en('luna', .205), P3 = en('luna', .411), P4 = en('luna', .593), P5 = en('luna', .789), P6 = en('fijate', 0), P7 = en('fijate', .14), P8 = en('fijate', .318), P9 = en('fijate', .446), P10 = en('fijate', .634), P11 = en('fijate', .768), P12 = en('fijate', .915), P13 = en('gaugamela', .087), P14 = en('gaugamela', .271), P15 = en('gaugamela', .489), P16 = en('gaugamela', .665), P17 = en('gaugamela', .809);
const ROJO = en('luna', .507);

// ── 1 · la marcha por la llanura al atardecer ──
const camino1 = (x) => 140 - x * 0.03;
const p1 = (t) => {
  fijo('marcha', () => {
    degradado(0, 319, [[0, hex('#2c2a58')], [24, hex('#553a6c')], [50, hex('#ae566a')], [74, hex('#ea985a')], [94, hex('#f8d68a')]]);
    for (let j = -30; j <= 22; j++) for (let i = -46; i <= 46; i++) { const dd = Math.hypot(i, j * 1.4) / 46; if (dd < 1 && tr(196 + i, 76 + j, (1 - dd) * 0.9)) aclara(196 + i, 76 + j, hex('#fff0c0'), 0.35); }
    R.disco(196, 78, 9, hex('#ffe4a0')); R.disco(196, 78, 7, hex('#fff6d8'));
    for (let k = 0; k < 12; k++) { const y = 30 + k * 4 + ri(hh(k, 1) * 3), x0 = ri(hh(k, 2) * 280), L = 26 + ri(hh(k, 3) * 50); for (let i = 0; i < L; i++) if (libre(x0 + i, y) && hh(x0 + i, y, 5) > 0.25) aclara(x0 + i, y, hex('#f8b0a0'), 0.5); }
    const lej = hex('#7a4a6a'), lejS = hex('#5e3a58'), lejL = hex('#9a5e78');
    for (let k = 0; k < 5; k++) { rr(64 - 6 - k * 5, 72 + k * 4, 64 + 6 + k * 5, 75 + k * 4, k % 2 ? lej : lejS); rr(64 - 6 - k * 5, 72 + k * 4, 64 + 6 + k * 5, 72 + k * 4, lejL); }
    rr(61, 66, 67, 71, lejS); rr(62, 66, 66, 66, lejL); R.linea(64, 72, 64, 92, lejL);
    for (let x = 0; x < 140; x++) { const top = x % 6 < 3 ? 87 : 88; for (let y = top; y <= 93; y++) R.pset(x, y, y === top ? lejL : lej); }
    for (let k = 0; k < 16; k++) { const x = 140 + k * 12 + ri(hh(k, 9) * 6), h = 6 + ri(hh(k, 8) * 7); if (x > 318) break; R.linea(x, 93, x, 93 - h, lejS); for (const [a, b] of [[-3, 1], [-2, 0], [-1, -1], [1, -1], [2, 0], [3, 1], [0, -1]]) ps(x + a, 93 - h + b, lejS); }
    for (let y = 94; y < 180; y++) { const u = (y - 94) / 86; for (let x = 0; x < 320; x++) { let c = mez(hex('#d09058'), hex('#7a5030'), u + (hh(x >> 1, y >> 1) - 0.5) * 0.12); if (y < 120 && x < 130 && ((y - 94) % 4 < 2)) c = mez(c, hex('#6a7a3a'), 0.55 - u); R.pset(x, y, c); } }
    for (let x = 140; x < 262; x++) for (let y = 95; y <= 97; y++) R.pset(x, y, mez(hex('#f8d090'), hex('#c87858'), Math.abs(x - 196) / 70));
    for (let y = 95; y < 110; y++) for (let x = 188; x <= 204; x++) if (tr(x, y, 0.6 - (y - 95) / 28 - Math.abs(x - 196) / 20)) aclara(x, y, hex('#fff0c0'), 0.6);
    for (let x = 0; x < 320; x++) { const yc = camino1(x); for (let j = -7; j <= 7; j++) { const y = ri(yc + j), c = mez(hex('#e0b47a'), hex('#b8885a'), (j + 7) / 14 + (hh(x, y) - 0.5) * 0.2); R.pset(x, y, Math.abs(j) === 3 ? mez(c, hex('#8a5a3a'), 0.4) : c); } if (hh(x, 3) > 0.8) ps(x, yc + 1, hex('#7a5232')); }
    for (let k = 0; k < 260; k++) { const x = ri(hh(k, 1, 3) * 319), y = 100 + ri(hh(k, 2, 3) * 79), h = 2 + ri(hh(k, 4, 3) * ((y - 90) / 18)); if (Math.abs(y - camino1(x)) < 9) continue; for (let j = 0; j < h; j++) ps(x + (j > 1 ? (k % 2 ? 1 : -1) : 0), y - j, j === h - 1 ? hex('#e8c070') : hex('#6a5a2a')); }
    for (let k = 0; k < 40; k++) { const x = ri(hh(k, 5) * 319), y = 150 + ri(hh(k, 6) * 28); R.disco(x, y, 1, hex('#9a8a7a')); ps(x - 1, y - 1, hex('#c8b8a0')); ps(x, y + 1, hex('#5a4a3a')); }
  });
  nubes(t, [[10, 60, 26, 3], [170, 66, 20, 4.5], [330, 57, 22, 2.5]], hex('#9a4a66'), hex('#d87a78'), hex('#f8c4a4'));
  T.bandada(R, t, { tipo: 'golondrina', n: 5, y: 70, cada: 7, v: 38 });
  for (let k = 0; k < 6; k++) { const x = 22 + k * 7 + Math.sin(t * 0.5 + k) * 2, y = 108 + (k % 2) * 2; ps(x, y, hex('#e8dcc8')); ps(x + 1, y, hex('#e8dcc8')); ps(x + 2, y - 1 + (Math.sin(t * 2 + k) > 0 ? 1 : 0), hex('#c8b8a0')); ps(x, y + 1, K); ps(x + 1, y + 1, K); }
  soldadito(66, 112, t, { casco: false, escudo: false, capa: hex('#8a6a3a'), bronce: hex('#c8a070'), sombra: false });
  for (let k = 0; k < 15; k++) { const x = ((k * 22 + (t - 1.3) * 7) % 350) - 20, y = camino1(x) + (k % 3 === 1 ? -3 : k % 3 === 2 ? 2 : 0);
    for (let q = 0; q < 2; q++) { const u = (t * 0.9 + k * 0.3 + q / 2) % 1; R.disco(ri(x - 5 - u * 8), ri(y - 1 - u * 4), ri(1 + u * 2), mez(hex('#e8c08a'), pg(x - 5 - u * 8, y - 3), 0.3 + u * 0.7)); }
    soldadito(x, y, t, { dir: 1, anda: true, sarisa: k % 2 === 0, inclina: 2 });
    if (k === 6) estandarte(x + 4, y - 9, t, { largo: 20, ancho: 9 }); }
  const ua = ease(tramo(t, 1.3, en('luna', .13))), ax = lerp(-36, 140, ua), mueve = ua > 0 && ua < 1;
  const ub = tramo(t, 1.3, en('luna', .17)), bx = lerp(-66, 98, ease(ub));
  for (let q = 0; q < 4 && mueve; q++) { const u = (t * 1.5 + q / 4) % 1; R.disco(ri(ax - 2 - u * 14), ri(158 - u * 5), ri(1 + u * 2.5), mez(hex('#e8c08a'), pg(ax - 2 - u * 14, 156), 0.2 + u * 0.8)); }
  const rb = R.actor(EL.soldadoAM, ri(bx), 170, t, { dir: 1, anda: ub > 0 && ub < 1, sostiene: true }); sombra(ri(bx) + 7, 171, 6); estandarte(rb.mano[0], rb.mano[1], t, { largo: 26, ancho: 13 });
  jinete(EL.alejandroAM, ax, 160, t, { dir: 1, galopa: mueve && ua < 0.75, a: { dedo: t > en('luna', .165) && t < P2 - 0.2, sonrisa: t > en('luna', .17) } });
  for (const [x, k] of [[8, 1], [52, 2], [196, 3], [262, 4], [306, 5]]) for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.24, L = 7 + (i % 3) * 3; for (let dd = 0; dd < L; dd++) { const sw = Math.sin(t * 2 + k + i) * dd / L * 1.6; ps(x + Math.cos(a) * dd * 0.7 + sw, 179 + Math.sin(a) * dd, dd > L - 3 ? hex('#e8c070') : hex('#7a6a2a')); } }
};

// ── 2 · el vado del Tigris de noche ──
const orilla2 = (y) => 160 + (y - 106) * 0.85;
const FUEGOS = Array.from({ length: 34 }, (_, k) => [196 + ri(hh(k, 1, 9) * 120), 95 + ri(hh(k, 2, 9) * 2)]);
const p2 = (t) => {
  fijo('vado', () => {
    degradado(0, 319, [[0, hex('#0c1030')], [50, hex('#182050')], [98, hex('#30356a')]]);
    for (let x = 0; x < 260; x++) for (let j = -9; j <= 9; j++) { const y = ri(18 + x * 0.27 + j); if (y > 96 || !libre(x, y)) continue; if (tr(x, y, (1 - Math.abs(j) / 10) * 0.55 * (0.6 + hh(x >> 2, y >> 2) * 0.6))) aclara(x, y, hex('#5a6aa8'), 0.5); }
    for (let k = 0; k < 90; k++) { const x = ri(hh(k, 7) * 260), y = ri(18 + x * 0.27 + (hh(k, 8) - 0.5) * 14); if (y < 96 && libre(x, y)) ps(x, y, hex('#d8e0ff')); }
    for (let j = -22; j <= 22; j++) for (let i = -22; i <= 22; i++) { const dd = Math.hypot(i, j) / 22; if (dd < 1 && dd > 0.4 && tr(120 + i, 34 + j, (1 - dd) * 0.7)) aclara(120 + i, 34 + j, hex('#8a94c8'), 0.4); }
    R.disco(120, 34, 9, hex('#e8e4d0')); R.disco(119, 33, 8, hex('#f8f4e4')); for (const [a, b, r] of [[-3, -2, 2], [2, 3, 1.5], [3, -3, 1], [-2, 4, 1]]) R.disco(120 + a, 34 + b, r, hex('#d8d0b8'));
    sierra(0, 319, 98, 14, 0.035, 2, hex('#1c1c3c'), hex('#16162e'));
    for (let y = 98; y < 106; y++) for (let x = 0; x < 320; x++) R.pset(x, y, mez(hex('#1a1a26'), hex('#24222e'), hh(x, y)));
    for (let k = 0; k < 14; k++) { const x = 6 + k * 12 + ri(hh(k, 3) * 5), h = 10 + ri(hh(k, 4) * 10); R.linea(x, 104, x + 1, 104 - h, hex('#12121c')); for (let f = 0; f < 6; f++) { const a = -Math.PI + f / 5 * Math.PI; for (let d = 1; d < 7; d++) ps(x + 1 + Math.cos(a) * d, 104 - h + Math.sin(a) * d * 0.5 + d * d / 14, hex('#12121c')); } }
    for (let y = 106; y < 180; y++) { const xb = orilla2(y); for (let x = 0; x < 320; x++) { if (x < xb) { let c = mez(hex('#18264a'), hex('#22385c'), (y - 106) / 74); if (hh(x >> 2, y, 4) > 0.86) c = mez(c, hex('#3a5a84'), 0.5); R.pset(x, y, c); } else if (x < xb + 3) R.pset(x, y, x < xb + 1 ? hex('#2a2a22') : hex('#3a3426')); else { let c = mez(hex('#3a3024'), hex('#4c3e2c'), (y - 106) / 74 + (hh(x >> 1, y >> 1) - 0.5) * 0.15); if (hh(x, y, 2) > 0.96) c = hex('#7a6e5a'); R.pset(x, y, c); } } }
    for (let y = 120; y <= 146; y++) for (let x = 244; x <= 310; x++) { const u = (x - 277) / 33, v = (y - 146) / 24; if (u * u + v * v * 1.2 > 1 || y < 126 - (x > 270 && x < 290 ? 2 : 0)) continue; R.pset(x, y, x < 266 || y < 129 ? hex('#6a6676') : hh(x, y) > 0.8 ? hex('#3a3644') : hex('#4e4a5a')); }
    for (let x = 252; x <= 302; x++) ps(x, 126 + (x > 270 && x < 290 ? -1 : 0), hex('#8a8698'));
  });
  estrellas(t, 96, 70, 2);
  T.bandada(R, t, { tipo: 'golondrina', n: 3, y: 64, cada: 9, v: 30, semilla: 3 });
  for (const [x, y] of FUEGOS) { const f = Math.sin(t * 7 + x); ps(x, y, f > 0.3 ? hex('#ffd070') : hex('#e07a2a')); if (f > 0.6) ps(x, y - 1, hex('#f8a040')); }
  for (let x = 192; x < 320; x++) for (let y = 88; y < 95; y++) if (tr(x, y, (y - 88) / 7 * 0.35 * (0.8 + 0.2 * Math.sin(t * 2 + x * 0.1)))) aclara(x, y, hex('#c86a3a'), 0.35);
  for (let y = 108; y < 172; y += 2) { const w = 2 + ri((y - 108) / 20), xo = 120 + ri(Math.sin(t * 3 + y * 0.7) * 2); if (y + 0 > 170 || hh(y, ri(t * 6)) < 0.3) continue; for (let i = -w; i <= w; i++) if (xo + i < orilla2(y)) ps(xo + i, y, i === 0 ? hex('#f8f0d8') : hex('#c8c4b0')); }
  for (let k = 0; k < 16; k++) { const y = 110 + (k * 7) % 66, x = ((k * 37 + t * 6) % 200); if (x < orilla2(y) - 2) { ps(x, y, hex('#4a6a94')); ps(x + 1, y, hex('#4a6a94')); ps(x + 2, y, hex('#3a5a84')); } }
  const vadea = (def, x, suelo, o, k) => { const xb = orilla2(suelo), hondo = cl((xb - (x + 7)) / 14), wl = ri(suelo - 8 * hondo);
    if (hondo > 0) { R.recorte([0, 0, 319, wl]); } const r = R.actor(def, ri(x), suelo, t, { dir: 1, anda: true, ...o }); R.recorte(null);
    if (hondo > 0) for (let i = -3; i <= 17; i++) { const yy = wl + ri(Math.sin(t * 5 + i * 0.8 + k)), xx = ri(x + i); if (xx < orilla2(yy)) ps(xx, yy, Math.abs(i - 7) > 8 ? hex('#5a7aa4') : hex('#a8c0dc')); }
    else for (let q = 0; q < 3; q++) { const u = (t * 2 + q / 3 + k) % 1; ps(x + 4 + q * 3, suelo - 8 + u * 8, hex('#7ab0e0')); }
    return r; };
  const u = t - P2;
  { const x = 30 + u * 3.4, s = 130; const r = vadea(EL.soldadoAM, x, s, { sostiene: [ri(x) + 9, s - 31] }, 0); R.disco(r.mano[0], r.mano[1] - 2, 5, hex('#9a7232')); R.disco(r.mano[0], r.mano[1] - 2, 4, hex('#c89a4a')); R.disco(r.mano[0], r.mano[1] - 2, 1, hex('#f0d890')); }
  { const x = 78 + u * 3, s = 142; R.recorte([0, 0, 319, s - 6]); R.caballo(ri(x) + 18, s + 2, t, { dir: 1, color: hex('#6a4a34') }); R.recorte(null); for (let i = -2; i <= 26; i++) { const xx = ri(x + 18 + i), yy = s - 6 + ri(Math.sin(t * 4 + i)); ps(xx, yy, hex('#a8c0dc')); }
    const r = vadea(EL.soldadoAM, x, s, { sostiene: [ri(x) + 18, s - 14] }, 1); R.linea(r.mano[0], r.mano[1], ri(x) + 38, s - 12, hex('#4a3020')); }
  { const x = 124 + u * 3.2, s = 154; const r = vadea(EL.soldadoAM, x, s, { sostiene: [ri(x) + 9, s - 31] }, 2); R.disco(r.mano[0], r.mano[1] - 2, 5, hex('#9a7232')); R.disco(r.mano[0], r.mano[1] - 2, 4, hex('#c89a4a')); ps(r.mano[0], r.mano[1] - 2, hex('#a8302a')); }
  { const v = tramo(t, P2 + 0.3, P2 + 3.6), x = lerp(186, 222, ease(v)); vadea(EL.soldadoAM, x, 162, { anda: v > 0 && v < 1, sorpresa: t > en('luna', .35) && t < en('luna', .39), dir: t > en('luna', .34) ? 1 : 1 }, 3); }
  { const apunta = t > en('luna', .318); const r = R.actor(EL.soldadoAM, 236, 150, t, { dir: apunta ? 1 : -1, sostiene: true }); sombra(243, 151, 6);
    const [mx, my] = r.mano; R.linea(mx, my + 4, mx, my - 5, hex('#5a3a22')); fuego(mx, my - 5, t, 0.6); halo(mx, my - 4, 26, hex('#f8a040'), 0.5, 0.22); }
  R.actor(EL.soldadoAM, 268, 126, t, { dir: t > en('luna', .30) ? 1 : -1, dedo: t > en('luna', .318) && t < P3 - 0.2, habla: t > en('luna', .33) && t < en('luna', .38) && parla(t) });
  for (let k = 0; k < 7; k++) { const x = 30 + k * 23 + Math.sin(t * 0.7 + k) * 6, y = 100 + Math.sin(t * 1.3 + k * 2) * 4; if (Math.sin(t * 3 + k) > 0.2) ps(x, y + 4, hex('#d8f870')); }
  for (let k = 0; k < 9; k++) { const x0 = ri(orilla2(110 + k * 7)) + 1, y0 = 110 + k * 7; for (let j = 0; j < 7 + (k % 3) * 2; j++) ps(x0 + Math.sin(t * 1.5 + k) * j / 6, y0 - j, j > 5 ? hex('#8a7a4a') : hex('#3a4a2a')); }
  for (const [x, k] of [[300, 1], [314, 2], [288, 3]]) for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.2, L = 9 + (i % 3) * 3; for (let dd = 0; dd < L; dd++) ps(x + Math.cos(a) * dd * 0.6 + Math.sin(t * 1.8 + k + i) * dd / L * 2, 179 + Math.sin(a) * dd, dd > L - 2 ? hex('#8a7a4a') : hex('#2e3a24')); }
};

// ── 3 · el campamento general: el eclipse ──
const p3 = (t) => {
  const ecl = ease(tramo(t, en('luna', .45), ROJO));
  const o = { encuadre: 'campamento', camara: 'general', eclipse: ecl };
  T.mesopotamia(R, t, o);
  const asombro = t > ROJO;
  { const v = tramo(t, P3 + 0.1, en('luna', .47)), x = lerp(10, 120, ease(v)), suelta = t > ROJO + 0.05;
    const r = R.actor(EL.soldadoAM, ri(x), 162, t, { dir: 1, anda: v > 0 && v < 1, sostiene: !suelta, sorpresa: asombro });
    sombra(ri(x) + 7, 163, 6);
    const cantaro = (cx, cy) => { R.disco(ri(cx), ri(cy), 3, hex('#a8603a')); R.disco(ri(cx) - 1, ri(cy) - 1, 1, hex('#d08a5a')); rr(cx - 1, cy - 5, cx + 1, cy - 3, hex('#8a4a2a')); };
    if (!suelta) cantaro(r.mano[0], r.mano[1] - 2);
    else { const c = cl((t - ROJO - 0.05) / 0.35); if (c < 1) cantaro(x + 16, lerp(150, 160, c * c)); else { for (const [a, b] of [[-3, 0], [2, 1], [5, -1], [-1, 2]]) { ps(x + 16 + a, 162 + b, hex('#a8603a')); ps(x + 17 + a, 162 + b, hex('#8a4a2a')); } for (let i = -6; i <= 8; i++) ps(x + 16 + i, 163, hex('#3a4a6a')); } } }
  R.actor(EL.soldadoAM, 72, 152, t, { dir: 1, sorpresa: asombro, habla: t > en('luna', .46) && t < ROJO && parla(t) });
  R.actor(EL.soldadoAM, 198, 156, t, { dir: 1, dedo: t > en('luna', .455) && t < P4 - 0.3, sorpresa: asombro });
  R.actor(EL.soldadoAM, 236, 150, t, { dir: -1, brazos: asombro && t < ROJO + 1.6, sorpresa: asombro });
  if (asombro && t < ROJO + 1.8) R.bocadillo(205, 120, { icono: '!' });
  T.mesopotamiaDelante(R, t, o);
};

// ── 4 · tres soldados detrás del tronco, bajo la luna roja ──
const p4 = (t) => {
  fijo('tronco', () => {
    degradado(0, 319, [[0, hex('#140a1a')], [44, hex('#2a1224')], [100, hex('#4c1e26')]]);
    for (let j = -34; j <= 34; j++) for (let i = -34; i <= 34; i++) { const dd = Math.hypot(i, j) / 34; if (dd < 1 && dd > 0.36 && tr(96 + i, 40 + j, (1 - dd) * 0.8)) aclara(96 + i, 40 + j, hex('#8a2a24'), 0.4); }
    R.disco(96, 40, 13, hex('#6e2018')); for (let j = -13; j <= 13; j++) for (let i = -13; i <= 13; i++) { const dd = Math.hypot(i, j); if (dd <= 13) { const u = (i + 13) / 26; R.pset(96 + i, 40 + j, mez(hex('#5a1a16'), hex('#c8502e'), u * u * (dd > 11 ? 1.1 : 0.9))); } }
    for (const [a, b, r] of [[-4, -3, 2.5], [3, 4, 2], [5, -5, 1.5], [-2, 6, 1.5]]) R.disco(96 + a, 40 + b, r, hex('#7a2a1e'));
    sierra(0, 319, 100, 14, 0.03, 4, hex('#2a1418'), hex('#200e14'));
    for (let y = 100; y < 180; y++) for (let x = 0; x < 320; x++) { let c = mez(hex('#38221e'), hex('#4c3026'), (y - 100) / 80 + (hh(x >> 1, y >> 1) - 0.5) * 0.14); if (hh(x, y, 3) > 0.97) c = hex('#a8884a'); R.pset(x, y, c); }
    for (let k = 0; k < 12; k++) { const x = 116 + k * 17 + ri(hh(k, 2) * 6), b = 108 + (k % 2) * 4, w = 7; for (let j = 0; j < 9; j++) for (let i = -w + ri(j * 0.8); i <= w - ri(j * 0.8); i++) R.pset(x + i, b - j, i > 0 ? hex('#4a2a26') : hex('#5e3a2e')); ps(x, b - 9, hex('#3a2020')); }
    for (let y = 72; y <= 142; y++) { const w = ri((y - 72) * 0.55); for (let x = 36 - w; x <= 36 + w; x++) { if (x < 0) continue; const seam = (x - 36 + 200) % 9 === 0 || (y - 72) % 14 === 0; R.pset(x, y, seam ? hex('#4a2e22') : x > 36 ? hex('#6a4430') : hex('#7e5238')); } }
    R.linea(36, 70, 36, 142, hex('#3a2418')); for (let y = 106; y <= 142; y++) for (let x = 28; x <= 44; x++) if (Math.abs(x - 36) < (y - 104) * 0.4) R.pset(x, y, hex('#2a1610'));
    R.linea(70, 142, 90, 150, hex('#8a7a5a')); rr(90, 149, 92, 151, hex('#5a3a22'));
    for (let x = 98; x <= 226; x++) { const off = ri(Math.sin(x * 0.07) * 1.2); }
    for (let k = 0; k < 8; k++) { const x = 244 + (k % 4) * 7, y = 160 + (k > 3 ? 4 : 0); R.disco(x, y, 2, hex('#5a5060')); ps(x - 1, y - 1, hex('#8a8090')); }
    R.linea(240, 140, 252, 158, hex('#3a2418')); R.linea(264, 140, 252, 158, hex('#3a2418')); R.linea(252, 140, 252, 146, hex('#3a2418'));
    R.disco(252, 147, 5, hex('#2a2a30')); rr(247, 142, 257, 143, hex('#4a4a54'));
    rr(298, 112, 300, 150, hex('#4a2e1e')); ps(299, 111, hex('#6a4a2e'));
    for (let k = 0; k < 30; k++) { const x = ri(hh(k, 11) * 319), y = 168 + ri(hh(k, 12) * 11); R.disco(x, y, 1, hex('#5a4a40')); ps(x, y - 1, hex('#8a7464')); }
  });
  estrellas(t, 96, 30, 5, 0.6);
  for (let k = 0; k < 12; k += 2) { const px = 116 + k * 17 + ri(hh(k, 2) * 6) + 9, py = 108 + (k % 2) * 4, bob = Math.sin(t * 1.3 + k) > 0.6 ? 1 : 0, sc = hex('#1c0e14');
    rr(px, py - 4 + bob, px + 1, py - 1, sc); ps(px, py - 5 + bob, sc); ps(px - 1, py - 3 + bob, hex('#c8603a')); if (k % 4 === 0) { rr(px + 4, py - 3, px + 5, py - 1, sc); ps(px + 4, py - 4, sc); } }
  for (let k = 0; k < 12; k++) { const x = 116 + k * 17 + ri(hh(k, 2) * 6), b = 108 + (k % 2) * 4; if (Math.sin(t * 3 + k * 1.7) > -0.4) { ps(x, b - 1, hex('#f8a040')); ps(x, b - 2, hex('#e08030')); } }
  { const f = 0.75 + Math.sin(t * 9) * 0.15; for (let y = 110; y <= 142; y++) for (let x = 30; x <= 42; x++) if (Math.abs(x - 36) < (y - 106) * 0.35 && tr(x, y, f * 0.6)) aclara(x, y, hex('#f8a848'), 0.6); halo(36, 140, 22, hex('#e88a3a'), 0.4, 0.2); }
  halo(252, 158, 34, hex('#e8803a'), 0.5, 0.22); fuego(252, 162, t, 1.1); humo(252, 140, t, hex('#7a5a5a'), 4, 26);
  R.caballo(266, 150, t, { dir: 1, color: hex('#7a7078') }); R.linea(292, 136, 299, 128, hex('#c8b890'));
  if (t > en('luna', .70) && t < en('luna', .76)) { ps(290, 132, hex('#7a7078')); ps(291, 131, hex('#7a7078')); }
  sombra(279, 151, 12, 0.3);
  const mira = t > en('luna', .70), Q = t > en('luna', .724) && t < P5 - 0.2;
  { const r = R.actor(EL.soldadoAM, 110, 158, t, { dir: mira ? -1 : 1, sostiene: true, triste: !mira && t > en('luna', .653), sorpresa: mira });
    const [mx, my] = r.mano; const c = hex('#a8784a'); rr(mx - 2, my - 4, mx + 3, my - 2, c); ps(mx + (mira ? -3 : 4), my - 5, c); ps(mx + (mira ? -4 : 5), my - 6, c); ps(mx - 2, my - 1, K); ps(mx + 3, my - 1, K); ps(mx - 1, my - 5, hex('#5a3a1a')); }
  { const toca = !mira; const r = R.actor(EL.perseguidorAM, 146, 158, t, { dir: -1, sostiene: true, sorpresa: mira, sonrisa: toca }); const [mx, my] = r.mano;
    const g = hex('#e0b440'); R.linea(mx - 3, my - 9, mx - 3, my, g); R.linea(mx + 3, my - 9, mx + 3, my, g); R.linea(mx - 3, my, mx + 3, my, g); R.linea(mx - 4, my - 9, mx + 4, my - 9, hex('#a8822a'));
    for (let i = -2; i <= 2; i++) R.linea(mx + i, my - 8, mx + i, my - 1, toca && Math.sin(t * 20 + i) > 0.5 ? hex('#ffffff') : hex('#d8d0c0'));
    if (toca) for (let k = 0; k < 2; k++) { const u = (t * 0.8 + k / 2) % 1; ps(mx + 4 + u * 8, my - 12 - u * 10, hex('#e8d8b0')); ps(mx + 5 + u * 8, my - 13 - u * 10, hex('#e8d8b0')); } }
  { const r = R.actor(EL.soldadoAM, 182, 158, t, { dir: -1, sostiene: !mira, sorpresa: mira, barba: true }); if (!mira) { const [mx, my] = r.mano; R.disco(mx, my - 2, 2, hex('#8a5a3a')); ps(mx, my - 3, hex('#5a1a1a')); } }
  if (Q) R.bocadillo(190, 120, { icono: '?' });
  for (let x = 96; x <= 230; x++) { const top = 150 + ri(Math.sin(x * 0.09) * 0.8); for (let y = top; y <= 161; y++) { const v = (y - top) / 11; R.pset(x, y, y === top ? hex('#8a6a4a') : (x * 7 + y * 3) % 13 === 0 ? hex('#3a2416') : v < 0.35 ? hex('#6e4a30') : v < 0.8 ? hex('#5a3a24') : hex('#3e2818')); } }
  for (const xe of [96, 230]) { R.disco(xe, 156, 5, hex('#8a6a46')); R.anillo(xe, 156, 3, hex('#6a4a2e')); R.anillo(xe, 156, 5, hex('#3a2416')); ps(xe, 156, hex('#5a3a22')); }
  for (let x = 102; x <= 224; x += 9) { ps(x, 151, hex('#4a6a2a')); ps(x + 1, 151, hex('#5a7a3a')); }
  sombra(163, 163, 70, 0.3);
  { const r = arrodillado(EL.soldadoAM, 266, 172, t, hex('#a8302a'), { dir: -1, sostiene: true, sorpresa: mira }); const [mx, my] = r.mano; for (let k = 0; k < 2; k++) if (Math.sin(t * 5 + k) > 0) ps(mx - 2 - k, my - 1 + k, hex('#f8c070')); }
  for (const [cx, cy, g] of [[128, 165, 0], [204, 166, 1]]) { R.disco(cx, cy, 8, hex('#5a3a1a')); R.disco(cx, cy, 7, hex('#b8863a')); R.disco(cx, cy, 5, g ? hex('#8a2a24') : hex('#c89a4a'));
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; R.linea(cx, cy, ri(cx + Math.cos(a) * 4), ri(cy + Math.sin(a) * 4), hex('#f0c848')); } ps(cx, cy, hex('#fff0a0'));
    for (let i = -6; i <= 6; i++) aclara(cx + i, cy - 7 + Math.abs(i) * 0.2, hex('#e8603a'), 0.25 * (1 - Math.abs(i) / 7)); sombra(cx + 2, cy + 8, 7, 0.35); }
  { const hx = 64, hy = 170; R.disco(hx, hy - 3, 5, hex('#8a6a2a')); for (let j = -5; j <= 0; j++) for (let i = -5; i <= 5; i++) if (Math.hypot(i, j) <= 5) R.pset(hx + i, hy - 3 + j, i < -1 ? hex('#d8a84a') : hex('#a8803a')); rr(hx - 6, hy - 2, hx + 6, hy, hex('#6a4a1e'));
    for (let i = 0; i < 7; i++) ps(hx - 3 + i, hy - 9 - ri(Math.sin(i * 0.5) * 2), i % 2 ? hex('#c83a2a') : hex('#e8503a')); sombra(hx, hy + 1, 7, 0.35); }
  { const dx = 234, dy = 177, br = Math.sin(t * 2.2) > 0 ? 1 : 0; for (let j = 0; j < 5 + br; j++) for (let i = -9; i <= 9; i++) if ((i / 9) ** 2 + (j / (5 + br)) ** 2 < 1) R.pset(dx + i, dy - j, j > 3 ? hex('#a87a4a') : hex('#8a5e36'));
    rr(dx + 7, dy - 4, dx + 11, dy - 1, hex('#8a5e36')); ps(dx + 11, dy - 5, hex('#5a3a20')); ps(dx + 9, dy - 3, K); ps(dx + 12, dy - 2, K); sombra(dx, dy + 1, 10, 0.35);
    if (Math.sin(t * 2.2) > 0.9) { ps(dx + 14, dy - 8, hex('#d8d0c0')); } }
  for (let k = 0; k < 16; k++) { const x = 8 + k * 20 + ri(hh(k, 9) * 8); if (x > 300 && x < 320 && k > 14) continue; for (let i = 0; i < 4; i++) { const L = 4 + (i % 2) * 2; for (let dd = 0; dd < L; dd++) ps(x + i * 2 - 3 + Math.sin(t * 2 + k + i) * dd / L * 1.5, 179 - dd, dd > L - 2 ? hex('#7a5a3a') : hex('#3a2a1c')); } }
};

// ── 5 · los adivinos anuncian la caída de Persia ──
const p5 = (t) => {
  const o = { encuadre: 'campamento', camara: 'cerca', eclipse: 1 };
  T.mesopotamia(R, t, o);
  const anuncia = t > en('luna', .846), senal = t > en('luna', .902), cae = t > en('luna', .955);
  for (let k = 0; k < (anuncia ? 8 : 4); k++) { const u = (t * 0.45 + k / 8) % 1; R.disco(ri(48 + Math.sin(u * 6 + k) * 3 + u * 6), ri(128 - u * 46), ri(1 + u * 3), mez(hex('#b8a8b8'), pg(48, 128 - u * 46), 0.25 + u * 0.7)); }
  R.actor(EL.adivinoAM, 20, 154, t, { dir: 1, habla: t > P5 + 0.4 && t < en('luna', .84) && parla(t, 1), sonrisa: cae });
  R.actor(EL.adivinoAM, 66, 152, t, { dir: 1, brazos: anuncia && !senal, dedo: senal && !cae, sonrisa: cae, habla: anuncia && t < en('luna', .98) && parla(t) });
  R.actor(EL.soldadoAM, 104, 158, t, { dir: -1, sorpresa: anuncia && !cae, brazos: cae, sonrisa: cae });
  R.actor(EL.soldadoAM, 178, 156, t, { dir: -1, habla: t < en('luna', .84) && parla(t, 2), brazos: cae && Math.sin(t * 6) > -0.5, sonrisa: cae });
  R.actor(EL.soldadoAM, 216, 154, t, { dir: -1, dedo: senal && !cae, brazos: cae, sonrisa: cae });
  if (cae) { const u = cl((t - en('luna', .955)) / 0.9); if (u < 1) { const x = lerp(250, 168, u), y = lerp(12, 70, u); for (let k = 0; k < 10; k++) aclara(x + k * 0.9, y - k * 0.62, hex('#fff4c0'), 1 - k / 10); ps(x, y, BL); } }
  T.mesopotamiaDelante(R, t, o);
};

// ── 6 · PAUSA: Atom en el estudio con la tablilla; la pizarra con el eclipse y el calendario ──
const p6 = (t) => {
  const roja = tramo(t, en('fijate', .05), en('fijate', .065)), cal = tramo(t, en('fijate', .09), en('fijate', .11));
  const pizarra = (R, t, [x0, y0, x1, y1]) => { const tiza = hex('#e8f0e0'), am = hex('#f8d870'), cy = ri((y0 + y1) / 2) - 4, sx = x0 + 14;
    R.disco(sx, cy, 6, am); for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2 + t * 0.4; R.linea(ri(sx + Math.cos(a) * 8), ri(cy + Math.sin(a) * 8), ri(sx + Math.cos(a) * 10), ri(cy + Math.sin(a) * 10), am); }
    const ex = x0 + 44; R.linea(sx + 6, cy - 6, ex, cy - 4, tiza); R.linea(sx + 6, cy + 6, ex, cy + 4, tiza);
    for (let i = 0; i < 30; i++) for (let j = -4 + ri(i * 0.08); j <= 4 - ri(i * 0.08); j++) if (tr(ex + 4 + i, cy + j, 0.4)) R.pset(ex + 4 + i, cy + j, hex('#2a3a2e'));
    R.disco(ex, cy, 4, hex('#5a8ad8')); ps(ex - 1, cy - 1, hex('#8ab05a')); ps(ex + 1, cy + 1, hex('#8ab05a'));
    const mx = ex + 22; R.disco(mx, cy, 3, mez(tiza, hex('#c8402a'), roja)); if (roja > 0.5) R.anillo(mx, cy, 5 + ri(Math.sin(t * 6)), hex('#e87a5a'));
    if (cal > 0) { const gx = x1 - 46, gy = y0 + 8; for (let i = 0; i <= 7 * cal; i++) R.linea(gx + i * 6, gy, gx + i * 6, gy + 30, tiza); for (let j = 0; j <= 5; j++) R.linea(gx, gy + j * 6, gx + ri(42 * cal), gy + j * 6, tiza);
      if (cal >= 1) { const cx = gx + 3 + 5 * 6, cyy = gy + 3 + 2 * 6; R.anillo(cx, cyy, 4 + (Math.sin(t * 5) > 0 ? 1 : 0), am); R.numero('20', cx, gy + 40, { centro: true }); } } };
  const o = { pizarra };
  T.estudio(R, t, o);
  const v = tramo(t, P6 + 0.1, en('fijate', .035)), x = lerp(262, 196, ease(v)), alza = tramo(t, en('fijate', .0), en('fijate', .025));
  const r = T.AT.atom(R, ri(x), 164, t, { s: 2, dir: -1, pose: v > 0 && v < 1 ? 'camina' : 'sostiene', cara: t > en('fijate', .09) ? 'guino' : t > en('fijate', .05) ? 'sorpresa' : 'sonrisa', habla: E.energia(t) });
  const [mx, my] = v > 0 && v < 1 ? [x - 14, 132] : r.mano; T.c_tablilla(R, ri(mx) - 4, ri(my) - 6 - ri(ease(alza) * 6), t, { llena: 1, sombra: false, brillo: [1, cl((t - en('fijate', .05)) / 0.8)] });
  T.estudioDelante(R, t, o);
};

// ── 7 · la terraza de Babilonia: los astrónomos apuntan el eclipse ──
const p7 = (t) => {
  const o = { encuadre: 'terraza', camara: 'general', eclipse: 0.1 + 0.9 * ease(tramo(t, P7 + 0.3, en('fijate', .26))) };
  T.babilonia(R, t, o);
  R.actor(EL.astronomoAM, 100, 150, t, { dir: 1, dedo: (t > en('fijate', .181) && t < en('fijate', .215)) || t > en('fijate', .264), habla: t > en('fijate', .19) && t < en('fijate', .24) && parla(t), sorpresa: t > en('fijate', .27) });
  { const escribe = t > en('fijate', .225); const r = R.actor(EL.astronomoAM, 206, 150, t, { dir: -1, sostiene: true, pal: { D: hex('#a83a3a'), G: hex('#a83a3a') } }); const [mx, my] = r.mano;
    rr(mx - 5, my - 6, mx + 2, my - 1, hex('#a8784a')); rr(mx - 5, my - 6, mx + 2, my - 6, hex('#c89a68')); rr(mx - 5, my - 1, mx + 2, my - 1, hex('#6a4a2a'));
    const n = escribe ? Math.min(12, ri((t - en('fijate', .225)) * 4)) : 3; for (let k = 0; k < n; k++) ps(mx - 4 + (k % 6), my - 5 + Math.floor(k / 6) * 2, hex('#4a2e1a'));
    if (escribe) R.linea(mx - 3 + ri(Math.sin(t * 14)), my - 4, mx + 3, my - 11, hex('#d8c090')); }
  { const v = tramo(t, P7 + 0.6, en('fijate', .30)), x = lerp(290, 52, v); const r = R.actor(EL.artesanoAM, ri(x), 164, t, { dir: -1, anda: v > 0 && v < 1, sostiene: true }); sombra(ri(x) + 7, 165, 6);
    const [mx, my] = r.mano; rr(mx - 7, my - 4, mx + 1, my + 1, hex('#8a6a3a')); for (let i = -6; i <= 0; i += 2) rr(mx + i, my - 6, mx + i + 1, my - 4, hex('#b08458')); R.linea(mx - 7, my - 2, mx + 1, my - 2, hex('#6a4a2a')); }
  T.babiloniaDelante(R, t, o);
};

// ── 8 · el museo de hoy: la tablilla en su vitrina ──
const p8 = (t) => {
  fijo('museo', () => {
    degradado(0, 319, [[0, hex('#e4dcc8')], [22, hex('#d8ceb8')]]);
    for (let x = 30; x < 270; x += 40) R.linea(x, 0, x + 4, 21, hex('#d2c8b2'));
    rr(0, 22, 319, 29, hex('#d4c8ae')); rr(0, 22, 319, 22, hex('#ece4d2')); rr(0, 29, 319, 29, hex('#a89c84')); for (let x = 2; x < 268; x += 5) rr(x, 25, x + 2, 27, hex('#b4a88e'));
    for (let y = 30; y < 142; y++) for (let x = 0; x < 320; x++) { const dm = ((x + y * 2) % 16 < 2 || (x - y * 2 + 640) % 16 < 2) && y > 46; R.pset(x, y, dm ? hex('#86343a') : tr(x, y, 0.15) ? hex('#7e2e32') : hex('#7a2a2e')); }
    rr(0, 34, 319, 35, hex('#5a1e22')); rr(0, 138, 319, 141, hex('#3a2a22'));
    for (let y = 142; y < 180; y++) for (let x = 0; x < 320; x++) { const k = ((x + (y % 8 < 4 ? 0 : 4)) >> 3) + y; R.pset(x, y, ((x >> 3) + (y >> 2)) % 2 ? hex('#8a5a32') : hex('#7a4c2a')); if ((x + y) % 8 === 0) R.pset(x, y, hex('#6a4024')); }
    for (let y = 30; y <= 150; y++) for (let x = 6; x <= 24; x++) R.pset(x, y, (x - 6) % 4 === 0 ? hex('#b8ac94') : x > 20 ? hex('#c0b49c') : hex('#e0d6c0')); rr(3, 30, 27, 36, hex('#e8e0cc')); rr(3, 36, 27, 37, hex('#a89c84')); rr(3, 146, 27, 150, hex('#c8bca4'));
    rr(34, 44, 112, 136, hex('#a89878')); rr(36, 46, 110, 134, hex('#c8b898'));
    for (let k = 0; k < 160; k++) ps(36 + hh(k, 1) * 74, 46 + hh(k, 2) * 88, hex('#b8a888'));
    const ca = hex('#7a6a50'), cL = hex('#e0d4b8');
    rr(48, 84, 96, 106, hex('#b4a484')); for (let x = 48; x <= 96; x++) { ps(x, 84, ca); ps(x, 106, ca); }
    for (const lx of [52, 60, 84, 92]) { rr(lx, 106, lx + 4, 126, hex('#b4a484')); R.linea(lx, 106, lx, 126, ca); R.linea(lx + 4, 106, lx + 4, 126, ca); rr(lx, 124, lx + 5, 126, ca); }
    for (let k = 0; k < 6; k++) R.linea(56 + k * 6, 82 - k, 78 + k * 3, 52 + k * 2, ca); for (let k = 0; k < 6; k++) R.linea(57 + k * 6, 82 - k, 79 + k * 3, 53 + k * 2, cL);
    rr(92, 64, 106, 86, hex('#b4a484')); for (let y = 64; y <= 86; y++) { ps(92, y, ca); ps(106, y, ca); } rr(93, 56, 105, 64, hex('#9a8a6a')); for (let i = 0; i < 3; i++) R.linea(93, 58 + i * 2, 105, 58 + i * 2, ca);
    ps(101, 70, K); ps(98, 70, K); for (let j = 0; j < 6; j++) R.linea(94, 78 + j, 104, 78 + j, j % 2 ? ca : hex('#8a7a5a')); R.linea(44, 96, 48, 92, ca); ps(44, 97, ca);
    rr(216, 50, 278, 138, hex('#3a2418')); rr(219, 53, 275, 135, hex('#a8c0c4'));
    for (let y = 53; y <= 135; y++) for (let x = 219; x <= 275; x++) if (tr(x, y, 0.5)) R.pset(x, y, hex('#90aab0'));
    for (const sy of [78, 104, 130]) { rr(219, sy, 275, sy + 1, hex('#5a4030')); for (let k = 0; k < 5; k++) { const bx = 222 + k * 11, w = 6 + (k % 2) * 2; rr(bx, sy - 7 + (k % 2), bx + w, sy - 1, hex('#9a7a52')); rr(bx, sy - 7 + (k % 2), bx + w, sy - 7 + (k % 2), hex('#b89870')); for (let q = 0; q < 3; q++) ps(bx + 1 + q * 2, sy - 4, hex('#6a4a2a')); } }
    for (let k = 0; k < 4; k++) R.linea(224 + k * 16, 132, 238 + k * 16, 56, hex('#c8dce0'));
    rr(130, 110, 198, 150, hex('#2e2a30')); rr(130, 110, 198, 111, hex('#5a5460')); rr(198, 112, 199, 150, hex('#1e1a20'));
    rr(150, 122, 178, 128, hex('#c8bca0')); for (let i = 0; i < 3; i++) R.linea(153, 124 + i * 2 - 1, 170 - i * 4, 124 + i * 2 - 1, hex('#8a7e66'));
    rr(134, 64, 194, 110, hex('#b8ccd0')); rr(134, 64, 194, 64, hex('#c8a860')); rr(134, 64, 134, 110, hex('#c8a860')); rr(194, 64, 194, 110, hex('#a8883a'));
    for (let y = 65; y < 110; y++) for (let x = 135; x < 194; x++) R.pset(x, y, tr(x, y, 0.35) ? hex('#2a2430') : hex('#3a3440'));
    rr(150, 102, 178, 106, hex('#4a4450')); rr(150, 102, 178, 102, hex('#6a6470'));
    rr(286, 60, 319, 142, hex('#5a1a1e')); rr(289, 63, 319, 139, hex('#c8b898')); for (let y = 63; y < 139; y++) for (let x = 289; x < 320; x++) if (y > 120 || tr(x, y, 0.2)) R.pset(x, y, y > 120 ? hex('#a88a62') : hex('#d8c8a8'));
    rr(300, 92, 314, 118, hex('#8a7a6a')); rr(302, 94, 312, 110, hex('#b8ccd0'));
    for (let x = 212; x <= 274; x++) { rr(x, 160, x, 165, x % 12 < 1 ? hex('#3a2418') : hex('#4a3a3e')); } rr(212, 160, 274, 160, hex('#6a5a5e')); for (const lx of [216, 270]) rr(lx, 166, lx + 1, 176, hex('#8a8a92')); sombra(243, 177, 30, 0.3);
  });
  const foco = 0.5 + 0.5 * ease(tramo(t, en('fijate', .37), en('fijate', .40)));
  for (let y = 22; y < 112; y++) { const w = (y - 22) * 0.34; for (let x = ri(164 - w); x <= ri(164 + w); x++) if (tr(x, y, 0.22 * foco)) aclara(x, y, hex('#fff4d0'), 0.3); }
  rr(160, 20, 168, 22, hex('#4a4450')); ps(164, 23, hex('#fff8e0'));
  for (let k = 0; k < 8; k++) { const u = (t * 0.07 + k / 8) % 1, y = 26 + u * 80, x = 164 + Math.sin(t * 0.6 + k * 2) * (y - 22) * 0.25; aclara(x, y, hex('#fff8e0'), 0.6 * foco); }
  T.c_tablilla(R, 164, 88, t, { llena: 1, sombra: true, brillo: foco > 0.9 ? [2, 1] : undefined });
  { const g = ((t * 0.25) % 1.6) * 70 - 10; for (let y = 65; y < 110; y++) { const x = ri(135 + g + (110 - y) * 0.4); for (let i = 0; i < 3; i++) if (x + i > 134 && x + i < 194) aclara(x + i, y, hex('#e8f4f8'), 0.3); } }
  const v = tramo(t, P8 + 0.2, en('fijate', .37)), nx = lerp(20, 114, ease(v)), llega = v >= 1;
  R.actor(EL.nina, ri(nx), 158, t, { dir: 1, anda: v > 0 && v < 1, dedo: llega && t < en('fijate', .43), sorpresa: llega && t > en('fijate', .384) && t < en('fijate', .41), sonrisa: t > en('fijate', .41) }); sombra(ri(nx) + 7, 159, 6);
  const fl = en('fijate', .40), fo = t > fl - 0.6;
  { const r = R.actor(EL.turista, 198, 168, t, { dir: -1, sostiene: fo, sonrisa: t > fl + 0.3 }); sombra(205, 169, 6); if (fo) { const [mx, my] = r.mano; rr(mx - 4, my - 5, mx + 2, my - 1, hex('#2a2a30')); rr(mx - 3, my - 4, mx - 1, my - 2, hex('#5a6a8a')); ps(mx + 1, my - 5, hex('#c8c8d0')); } }
  R.actor(EL.abuela, 236, 168, t, { dir: -1, sonrisa: t > en('fijate', .39), habla: t > en('fijate', .42) && parla(t) });
  rr(212, 160, 274, 162, hex('#4a3a3e')); rr(212, 160, 274, 160, hex('#6a5a5e'));
  R.actor(EL.guardia, 296, 146, t, { dir: -1, habla: t < en('fijate', .36) && Math.sin(t * 2) > 0.3, sonrisa: t > en('fijate', .41) }); sombra(303, 147, 6);
  if (t > fl && t < fl + 0.18) { for (let y = 0; y < 180; y += 1) for (let x = 0; x < 320; x += 1) if (tr(x, y, 0.5)) aclara(x, y, BL, 0.6); }
};

// ── 9 · la tablilla de cerca: el eclipse y la batalla ──
const p9 = (t) => {
  const o = { encuadre: 'terraza', camara: 'cerca', eclipse: 1 };
  T.babilonia(R, t, o);
  const alza = t > en('fijate', .585);
  R.actor(EL.astronomoAM, 70, 146, t, { dir: 1, sostiene: true, sorpresa: alza, pal: { D: hex('#a83a3a'), G: hex('#a83a3a') } });
  const r = R.actor(EL.astronomoAM, 196, 146, t, { dir: alza ? 1 : -1, sostiene: alza ? undefined : [178, 124], sorpresa: alza, habla: t > en('fijate', .5) && t < en('fijate', .58) && parla(t) });
  T.babiloniaDelante(R, t, o);
  const ll = 0.3 + 0.7 * tramo(t, P9 + 0.2, en('fijate', .62));
  const fila = t > en('fijate', .537) ? [4, cl((t - en('fijate', .537)) / 0.9)] : t > en('fijate', .468) ? [1, cl((t - en('fijate', .468)) / 0.9)] : undefined;
  T.c_tablilla(R, 160, 120, t, { grande: true, llena: ll, brillo: fila });
  if (!alza) { const [mx, my] = r.mano; R.linea(mx, my, mx - 6 + ri(Math.sin(t * 12) * 2), my + 6, hex('#d8c090')); ps(mx - 6, my + 7, hex('#8a6a3a')); }
};

// ── 10 · estudio mesa: el planetario que gira hacia atrás ──
const p10 = (t) => {
  const o = { camara: 'mesa' };
  T.estudio(R, t, o);
  const atras = tramo(t, en('fijate', .691), en('fijate', .73)), para = t > en('fijate', .74);
  const ang = (t - P10) * 0.9 - (atras > 0 ? (t - en('fijate', .691)) * 7 : 0);
  const angP = para ? Math.PI * 0.05 : ang;
  const bx = 150, by = 146, ex = 150, ey = 104;
  for (let j = -5; j <= 5; j++) for (let i = -22; i <= 22; i++) if ((i / 22) ** 2 + (j / 5) ** 2 <= 1) R.pset(bx + i, by - 3 + j, j < 0 ? hex('#8a5a32') : hex('#5a3a22'));
  rr(bx - 22, by - 3, bx + 22, by - 2, hex('#a87a4a')); sombra(bx, by + 3, 22, 0.35);
  for (let y = ey + 6; y <= by - 4; y++) { ps(bx, y, hex('#c8a040')); ps(bx + 1, y, hex('#8a6a2a')); }
  R.disco(120, 128, 5, hex('#f8e8a0')); rr(118, 133, 122, 146, hex('#e8dcc0')); halo(120, 126, 20, hex('#fff0b0'), 0.6, 0.3); R.disco(120, 126, 2, BL);
  for (let i = 1; i < 50; i++) for (let j = -5 + ri(i * 0.06); j <= 5 - ri(i * 0.06); j++) if (tr(ex + 6 + i, ey + j, 0.45)) osc(ex + 6 + i, ey + j, 0.4);
  for (let a = 0; a < 6.3; a += 0.05) if (Math.sin(a * 10) > 0) ps(ex + Math.cos(a) * 24, ey + Math.sin(a) * 7, hex('#c8a040'));
  const mx = ex + Math.cos(angP) * 24, my = ey + Math.sin(angP) * 7, enSombra = Math.cos(angP) > 0.9 && para;
  if (Math.sin(angP) < 0) R.disco(ri(mx), ri(my), 3, enSombra ? hex('#a83a2a') : hex('#e8e4d4'));
  R.linea(ex, ey, ri(mx), ri(my), hex('#a8883a'));
  R.disco(ex, ey, 6, hex('#3a6ac8')); R.disco(ex - 2, ey - 2, 2, hex('#6aa85a')); ps(ex + 2, ey + 1, hex('#6aa85a')); ps(ex - 3, ey - 3, hex('#a8c8f0'));
  if (Math.sin(angP) >= 0) R.disco(ri(mx), ri(my), 3, enSombra ? hex('#a83a2a') : hex('#e8e4d4'));
  const crank = [bx + 24, by - 6]; R.disco(crank[0], crank[1], 2, hex('#c8a040'));
  const r = T.AT.atom(R, 206, 150, t, { s: 2, dir: -1, pose: 'sostiene', cara: para ? 'sonrisa' : atras > 0 ? 'sorpresa' : 'normal', habla: E.energia(t) });
  const [hx, hy] = r.mano; const ca = ang * 2; R.linea(crank[0], crank[1], ri(crank[0] + Math.cos(ca) * 5), ri(crank[1] + Math.sin(ca) * 5), hex('#8a6a2a')); R.linea(ri(crank[0] + Math.cos(ca) * 5), ri(crank[1] + Math.sin(ca) * 5), ri(hx), ri(hy), hex('#e8d090'));
  const yr = atras <= 0 ? 2026 : para ? 331 : ri(lerp(2026, 331, ease(tramo(t, en('fijate', .691), en('fijate', .74)))));
  R.numero(String(yr), 164, 86, { tam: 16, centro: true });
  T.estudioDelante(R, t, o);
};

// ── 11 · Babilonia de noche: la luna se apaga el 20 de septiembre del 331 ──
const p11 = (t) => {
  fijo('babil', () => {
    degradado(0, 319, [[0, hex('#0a0e28')], [60, hex('#18204a')], [112, hex('#2a2e5c')]]);
    for (let k = 0; k < 7; k++) { const w = 54 - k * 7, top = 112 - k * 10; for (let y = top - 10; y < top; y++) for (let x = 80 - w; x <= 80 + w; x++) R.pset(x, y, y === top - 10 ? hex('#6a5e7a') : x > 80 + w - 4 ? hex('#3a3048') : hh(x >> 1, y) > 0.9 ? hex('#3e3450') : hex('#4a3e5c')); }
    rr(72, 34, 88, 42, hex('#2a4a8a')); rr(72, 34, 88, 34, hex('#4a6ab0')); rr(76, 30, 84, 34, hex('#2a4a8a')); for (let y = 42; y < 112; y++) { ps(79, y, hex('#5a4e6a')); ps(81, y, hex('#5a4e6a')); }
    for (let k = 0; k < 4; k++) rr(76, 46 + k * 16, 84, 48 + k * 16, hex('#f0c060'));
    for (let x = 0; x < 320; x++) { const tw = [150, 200, 250, 302].some((c) => Math.abs(x - c) < 8), top = tw ? 92 : 104; for (let y = top - 3; y < 126; y++) { if (y < top && (x % 6) >= 3) continue; let c = y < top + 1 ? hex('#4a4060') : hex('#3a3048'); if (y >= 112 && y <= 116) c = (x + (y % 2) * 3) % 7 === 0 ? hex('#d8b040') : hex('#22386a'); if (hh(x, y, 6) > 0.95) c = hex('#2a2238'); R.pset(x, y, c); } }
    for (let k = 0; k < 10; k++) { const x = 130 + k * 18 + ri(hh(k, 3) * 8), h = 10 + ri(hh(k, 4) * 8), b = 104; R.linea(x, b, x + 1, b - h, hex('#14141e')); for (let f = 0; f < 7; f++) { const a = -Math.PI + f / 6 * Math.PI; for (let d = 1; d < 8; d++) ps(x + 1 + Math.cos(a) * d, b - h + Math.sin(a) * d * 0.5 + d * d / 16, hex('#14141e')); } }
    for (let y = 126; y < 180; y++) for (let x = 0; x < 320; x++) { let c = mez(hex('#121a38'), hex('#1c2850'), (y - 126) / 54); const ry = 126 - (y - 126); if (y < 144 && ry > 104) { const s = R.pget(x, ry); c = mez(c, s, 0.35); } if (hh(x >> 3, y, 2) > 0.9) c = mez(c, hex('#3a4a7a'), 0.5); R.pset(x, y, c); }
    for (const [x0, x1, y] of [[0, 46, 170], [268, 319, 168]]) for (let x = x0; x <= x1; x++) for (let yy = y + ri(Math.sin(x * 0.2) * 2); yy < 180; yy++) R.pset(x, yy, hex('#1e2418'));
    rr(290, 142, 291, 168, hex('#3a2a1a'));
  });
  estrellas(t, 100, 60, 7);
  const e = ease(tramo(t, en('fijate', .78), en('fijate', .815)));
  const MX = 210, MY = 54, MR = 16;
  for (let j = -30; j <= 30; j++) for (let i = -30; i <= 30; i++) { const dd = Math.hypot(i, j) / 30; if (dd < 1 && dd > 0.5 && tr(MX + i, MY + j, (1 - dd) * 0.8)) aclara(MX + i, MY + j, mez(hex('#8a94c8'), hex('#a83a2a'), e), 0.4); }
  const sx = MX - 2 * MR - 4 + (2 * MR + 4) * e;
  for (let j = -MR; j <= MR; j++) for (let i = -MR; i <= MR; i++) { const dd = Math.hypot(i, j); if (dd > MR) continue; const ds = Math.hypot(MX + i - sx, j); let c = hh(i + 40, j + 40, 3) > 0.82 ? hex('#d8d0b8') : hex('#f4f0e0'); if (ds < MR + 4) c = mez(c, hex('#7a7a80'), cl((MR + 4 - ds) / 6) * 0.6); if (ds < MR + 1) c = mez(hex('#5a1a16'), hex('#c8502e'), cl((i + MR) / (2 * MR)) * 0.9 + (hh(i, j) - 0.5) * 0.1); R.pset(MX + i, MY + j, c); }
  for (let y = 130; y < 172; y += 2) { if (hh(y, ri(t * 6)) < 0.35) continue; const w = 2 + ri((y - 130) / 16), xo = MX + ri(Math.sin(t * 3 + y * 0.7) * 2); for (let i = -w; i <= w; i++) ps(xo + i, y, mez(hex('#e8e0c8'), hex('#c8502e'), e)); }
  const n20 = tramo(t, en('fijate', .824), en('fijate', .834)), n331 = tramo(t, en('fijate', .852), en('fijate', .862));
  if (n20 > 0) R.numero('20', 168, 92 - ri((1 - n20) * 4), { tam: 16, centro: true });
  if (n331 > 0) R.numero('331', 254, 92 - ri((1 - n331) * 4), { tam: 16, centro: true });
  { const u = (t - P11) / 6, x = 40 + u * 60, y = 152 + Math.sin(t * 1.5) * 1; R.disco(ri(x), ri(y), 6, hex('#5a4026')); for (let i = -6; i <= 6; i++) ps(x + i, y - 3, hex('#8a6a3a')); rr(x - 6, y - 3, x + 6, y - 2, hex('#2a1a10'));
    soldadito(x - 1, y - 2, t, { casco: false, escudo: false, capa: hex('#c8b080'), bronce: hex('#e8dcc0'), sombra: false }); R.linea(ri(x + 4), ri(y - 3), ri(x + 4), ri(y - 12), hex('#3a2a1a')); fuego(x + 4, y - 12, t, 0.4); halo(x + 4, y - 12, 14, hex('#f8a040'), 0.4, 0.25);
    for (let k = 0; k < 6; k++) ps(x + 4 + Math.sin(t * 4 + k) * 1, y + 6 + k * 2, hex('#f8a040')); }
  { const v = ((t - P11) * 8) % 90, x = 158 + v; R.linea(ri(x), 100, ri(x), 103, hex('#e8a040')); ps(x, 99, hex('#fff0a0')); ps(ri(x) - 1, 101, hex('#2a2238')); ps(ri(x) - 1, 102, hex('#2a2238')); }
  { const pica = Math.sin(t * 0.8) > 0.7 ? 2 : 0; for (const [a, b] of [[0, 0], [1, -1], [2, -2], [2, -3], [3, -4], [1, 1], [-1, 1], [-2, 1], [-1, 0], [0, 2], [0, 3]]) ps(292 + a, 140 + b + (a > 1 ? pica : 0), hex('#c8ccd8')); ps(295, 136 + pica, hex('#e8b040')); }
  for (let k = 0; k < 3; k++) { const x = (k * 107 + t * 22) % 340 - 10, y = 66 + k * 9 + Math.sin(t * 6 + k) * 2, a = Math.floor(t * 10 + k) % 2; if (!libre(x, y)) continue; ps(x, y, K); ps(x - 1, y - a, K); ps(x + 1, y - a, K); ps(x - 2, y - 1 + a, K); ps(x + 2, y - 1 + a, K); }
  for (let k = 0; k < 12; k++) { const y = 128 + (k * 5) % 50, x = (k * 41 + t * 5) % 320; ps(x, y, hex('#3a5a8a')); ps(x + 1, y, hex('#3a5a8a')); }
  for (const [x, k] of [[8, 1], [24, 2], [40, 3], [280, 4], [300, 5], [316, 6]]) for (let i = 0; i < 4; i++) { const L = 14 + i * 3; for (let dd = 0; dd < L; dd++) ps(x + i * 2 + Math.sin(t * 1.4 + k + i) * dd / L * 2, 179 - dd, dd > L - 4 ? hex('#6a5a3a') : hex('#2a3a22')); }
};

// ── 12 · el mapa: Gaugamela, once días después; la ficha de Darío huye ──
let PASO = null;
const paso = () => { if (!PASO) { const b = R.nuevo(), prev = R.usar(b); PASO = T.mapaRuta(R, 0, { camara: 'general' }).paso; R.usar(prev); } return PASO; };
const p12 = (t) => {
  const PASO = paso();
  const llega = en('gaugamela', .004), huye = en('gaugamela', .046);
  const ur = lerp(PASO.gaugamela - 0.035, PASO.gaugamela, ease(tramo(t, P12 + 0.3, llega)));
  const o = { camara: 'general', ruta: ur };
  const g = T.mapaRuta(R, t, o), L = g.lugares, [gx, gy] = L.gaugamela;
  const n = ri(lerp(0, 11, tramo(t, en('fijate', .94), en('fijate', .975))));
  if (n > 0 && t < llega + 0.6) R.numero(String(n), gx, gy - 9, { centro: true });
  const fx = g.ruta ? g.ruta[0] : gx, fy = g.ruta ? g.ruta[1] : gy;
  const uh = ease(tramo(t, huye, huye + 1.1)), d1 = L.ecbatana, d2 = L.bactra ?? [d1[0] + 50, d1[1] - 10];
  const dx = uh < 0.5 ? lerp(gx + 3, d1[0], uh * 2) : lerp(d1[0], d2[0], (uh - 0.5) * 2), dy = uh < 0.5 ? lerp(gy - 1, d1[1], uh * 2) : lerp(d1[1], d2[1], (uh - 0.5) * 2);
  if (uh > 0 && uh < 1) for (let k = 1; k < 6; k++) aclara(dx - (d2[0] - gx) * 0.02 * k, dy + k * 0.3, hex('#d8c090'), 0.5 - k * 0.08);
  T.c_ficha(R, ri(dx), ri(dy), t, { tipo: 'persia', grande: true, gira: tramo(t, huye - 0.2, huye + 0.05) });
  T.c_ficha(R, ri(fx), ri(fy), t, { tipo: 'macedonia' });
  const camina = tramo(t, P12 + 0.1, P12 + 1.2), ax = lerp(232, 120, ease(camina));
  const pose = camina > 0 && camina < 1 ? 'camina' : t < en('fijate', .94) ? 'quieto' : t < llega ? 'piensa' : t < huye ? 'senala' : t < huye + 1.2 ? 'senala' : 'brazos';
  T.AT.atom(R, ri(ax), 128, t, { s: 1, dir: t > huye ? 1 : -1, pose, cara: t > huye + 1.2 ? 'triste' : t > huye ? 'sorpresa' : 'sonrisa', habla: E.energia(t) });
};

// ── 13 · la puerta de Ishtar se abre ──
const p13 = (t) => {
  fijo('ishtar', () => {
    degradado(0, 319, [[0, hex('#4a7ac8')], [50, hex('#7aa8e0')], [96, hex('#e8dab0')]]);
    for (let k = 0; k < 8; k++) { const x = 150 + k * 22, h = 6 + (k % 3) * 3; R.linea(x, 64, x, 64 - h, hex('#5a6a4a')); for (let f = 0; f < 5; f++) { const a = -Math.PI + f / 4 * Math.PI; for (let d = 1; d < 5; d++) ps(x + Math.cos(a) * d, 64 - h + Math.sin(a) * d * 0.5 + d * d / 10, hex('#4a6a3a')); } }
    const vid = hex('#2a5aa8'), vidS = hex('#1e4a90'), vidL = hex('#4a7ac8'), vidD = hex('#22488a');
    const muro = (x0, y0, x1, y1, c, cS) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const fila = Math.floor((y - y0) / 4), jx = (x + (fila % 2) * 3) % 6; R.pset(x, y, (y - y0) % 4 === 3 || jx === 0 ? cS : hh(x, y, 2) > 0.92 ? vidL : c); } for (let x = x0; x <= x1; x++) { if ((x - x0) % 8 < 5) { for (let j = 1; j <= 5; j++) R.pset(x, y0 - j, j === 5 ? vidL : c); } } };
    const leon = (x, y, d, c) => { const cS = mez(c, K, 0.3); for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) ps(x + d * i, y + j, j === 0 ? mez(c, BL, 0.3) : c); for (const i of [1, 2, 6, 7]) { ps(x + d * i, y + 4, cS); ps(x + d * i, y + 5, cS); } for (let j = -3; j < 2; j++) for (let i = 8; i < 11; i++) ps(x + d * i, y + j, hex('#c8802a')); ps(x + d * 10, y - 1, K); ps(x - d, y, c); ps(x - d * 2, y - 1, c); };
    muro(0, 66, 94, 140, vidD, vidS); muro(226, 66, 319, 140, vidD, vidS);
    muro(92, 34, 130, 140, vid, vidS); muro(190, 34, 228, 140, vid, vidS); muro(130, 52, 190, 140, vid, vidS);
    for (const [x0, x1, d] of [[0, 94, 1], [226, 319, -1]]) for (let x = x0 + 6; x < x1 - 10; x += 22) leon(x, 104, d, hex('#e8c050'));
    for (const y of [56, 80, 104, 124]) { leon(98, y, 1, y % 48 === 8 ? hex('#e8e0d0') : hex('#e8c050')); leon(220, y, -1, y % 48 === 8 ? hex('#e8e0d0') : hex('#e8c050')); }
    for (const y of [60, 74]) for (let x = 134; x < 186; x += 4) { ps(x, y, hex('#f0e0a0')); ps(x + 1, y, hex('#c8a040')); }
    for (let y = 84; y <= 140; y++) for (let x = 140; x <= 180; x++) { const dy = y - 102, dx = x - 160; if (y < 102 && dx * dx + dy * dy > 20 * 20) continue; R.pset(x, y, x === 140 || x === 180 || (y < 102 && dx * dx + dy * dy > 18 * 18) ? hex('#e8c050') : hex('#2a1a10')); }
    for (let y = 141; y < 180; y++) for (let x = 0; x < 320; x++) { const u = (x - 160) / (y - 128), fila = Math.floor(Math.log(y - 132) * 6); let c = (Math.abs(u * 4 - Math.round(u * 4)) < 0.06 || (Math.log(y - 132) * 6) % 1 < 0.15) ? hex('#a8906a') : (fila % 2 ? hex('#d8c098') : hex('#cfb88e')); if (Math.abs(u) > 2.6) c = hex('#b89a6a'); if (hh(x, y) > 0.95) c = hex('#e8d8b0'); R.pset(x, y, c); }
    for (let x = 0; x < 320; x++) { ps(x, 140, hex('#8a7050')); ps(x, 141, hex('#6a5434')); }
  });
  nubes(t, [[20, 60, 24, 3], [230, 58, 18, 4], [380, 72, 20, 2.4]], hex('#b8c8e0'), hex('#e8f0f8'), BL);
  T.bandada(R, t, { tipo: 'golondrina', n: 4, y: 52, cada: 6, v: 44 });
  const ab = ease(tramo(t, en('gaugamela', .228), en('gaugamela', .262)));
  if (ab > 0) { R.recorte([141, 85, 179, 140]); degradado(141, 179, [[85, hex('#f0dca8')], [118, hex('#f8e8c0')], [141, hex('#d8b88a')]]);
    for (let k = 0; k < 4; k++) rr(142 + k * 10, 112 - (k % 2) * 6, 148 + k * 10, 128, hex('#c8a070')); for (let k = 0; k < 4; k++) rr(152 - k * 2, 100 + k * 3, 168 + k * 2, 103 + k * 3, hex('#b89070'));
    for (let k = 0; k < 5; k++) paisano(146 + k * 7, 136, t, k, { sombra: false, palma: k % 2 === 0 }); R.recorte(null); }
  const hoja = (lado) => { const w = ri(lerp(20, 3, ab)), x0 = lado < 0 ? 141 : 180 - w; for (let y = 85; y <= 140; y++) for (let i = 0; i < w; i++) { const x = x0 + i, dy = y - 102, dx = x - 160; if (y < 102 && dx * dx + dy * dy > 18 * 18) continue; let c = (i + (lado < 0 ? 0 : 1)) % 6 === 0 ? hex('#4a2a16') : hex('#7a4a26'); if ((y - 88) % 9 === 0 && i % 4 === 2) c = hex('#e8c050'); if (i === (lado < 0 ? w - 1 : 0)) c = hex('#3a2010'); R.pset(x, y, c); } };
  hoja(-1); hoja(1);
  const baja = tramo(t, en('gaugamela', .117), en('gaugamela', .16)); R.linea(214, 2 + 0, 214, 32, hex('#5a4a3a'));
  if (baja < 1) { const by = ri(4 + baja * 24); for (let i = 1; i <= 12; i++) for (let j = 0; j < 7; j++) { const yy = by + j + ri(Math.sin(t * 5 - i * 0.6)), xx = 214 + i; if (yy < 30) ps(xx, yy, j === 0 || j === 6 ? hex('#e0b440') : hex('#7a1a2a')); } ps(220, by + 3, hex('#e0b440')); ps(221, by + 3, hex('#e0b440')); }
  for (let k = 0; k < 14; k++) { const x = 8 + k * 22 + (k > 6 ? 70 : 0); if (x > 312 || (x > 86 && x < 230)) continue; const y = 61 + (Math.sin(t * 5 + k) > 0.3 ? -1 : 0); paisano(x, y, t, k, { sombra: false, palma: k % 3 === 0 }); }
  if (ab > 0.3) for (let k = 0; k < 26; k++) { const u = ((t - en('gaugamela', .24)) * 0.4 + k / 26) % 1, x = (k < 13 ? 10 + k * 6 : 230 + (k - 13) * 6) + Math.sin(t * 3 + k) * 4, y = 60 + u * 110; ps(x, y, k % 2 ? hex('#f8c0d0') : BL); }
  palmera(66, 152, 34, t, 1); palmera(256, 152, 36, t, 2);
  for (let k = 0; k < 9; k++) paisano(6 + k * 7, 158 + (k % 3) * 6, t, k, { palma: k % 2 === 0, dir: 1 });
  for (let k = 0; k < 9; k++) paisano(262 + k * 7, 158 + (k % 3) * 6, t, k + 2, { palma: k % 2 === 1, dir: -1 });
  const v = tramo(t, en('gaugamela', .19), P14), x = lerp(-34, 104, v);
  if (v > 0) { const r = R.actor(EL.soldadoAM, ri(x) - 26, 176, t, { dir: 1, anda: true, sostiene: true }); estandarte(r.mano[0], r.mano[1], t, { largo: 26, ancho: 13 });
    jinete(EL.alejandroAM, x, 170, t, { dir: 1, galopa: false, a: { sonrisa: true } }); }
};

// ── 14 · el mapa de cerca: las capitales una tras otra; el gag de la ficha que se cae ──
const CAP = [['babilonia', .287], ['susa', .30], ['ecbatana', .31], ['persepolis', .325]];
const p14 = (t) => {
  const enc = CAP.filter(([k, f]) => t > en('gaugamela', f)).map(([k]) => k);
  const o = { camara: 'cerca', centro: 'susa', luz: 'dia', ruta: paso().persepolis ?? 0.55, encendidas: enc };
  const g = T.mapaRuta(R, t, o), L = g.lugares;
  for (const [k, f] of CAP) { const [x, y] = L[k], a = en('gaugamela', f), gi = tramo(t, a - 0.05, a + 0.3);
    if (gi <= 0) T.c_ficha(R, x, y, t, { s: 2, tipo: 'persia' }); else if (gi < 0.5) T.c_ficha(R, x, y, t, { s: 2, tipo: 'persia', gira: gi }); else if (gi < 1) T.c_ficha(R, x, y, t, { s: 2, tipo: 'macedonia', boca: 'abajo', gira: gi }); else T.c_ficha(R, x, y, t, { s: 2, tipo: 'macedonia' }); }
  const [bx, by] = L.babilonia, [sx, sy] = L.susa;
  const empuja = en('gaugamela', .41), choca = empuja + 0.45;
  const ur = ease(tramo(t, empuja, choca)), rx = lerp(bx - 2, sx - 26, ur), ry = lerp(by + 22, sy + 16, ur);
  const dar = [sx - 8, sy + 18], cae = tramo(t, choca, choca + 1.1);
  T.c_ficha(R, ri(dar[0]), ri(dar[1]), t, { s: 2, tipo: 'persia', grande: true, cae, dx: 70, caida: 90 });
  T.c_ficha(R, ri(rx), ri(ry), t, { s: 2, tipo: 'rey' });
  const n25 = tramo(t, en('gaugamela', .346), en('gaugamela', .36));
  if (n25 > 0 && t < choca + 1.4) R.numero('25', ri(rx), ri(ry) - 14 - ri((1 - n25) * 4), { tam: 16, centro: true });
  const ca = tramo(t, en('gaugamela', .38), empuja), ax = lerp(262, rx + 20, ease(ca));
  const pose = ca > 0 && ca < 1 ? 'camina' : t > choca + 0.7 ? 'brazos' : t > empuja - 0.1 && t < choca + 0.2 ? 'sostiene' : t > en('gaugamela', .287) && t < en('gaugamela', .35) ? 'senala' : 'quieto';
  T.AT.atom(R, ri(ax), 150, t, { s: 2, dir: -1, pose, cara: t > choca + 0.2 ? 'sorpresa' : 'sonrisa', habla: E.energia(t) });
};

// ── 15 · el camino del alba: Alejandro y Hefestión llegan al carro volcado ──
const p15 = (t) => {
  const o = { encuadre: 'camino', camara: 'general' };
  T.mesopotamia(R, t, o);
  const va = tramo(t, P15, en('gaugamela', .557)), xa = lerp(-40, 120, 1 - (1 - va) * (1 - va)), vh = tramo(t, P15 + 0.4, en('gaugamela', .59)), xh = lerp(-70, 56, 1 - (1 - vh) * (1 - vh));
  for (const [x, v, s] of [[xa, va, 156], [xh, vh, 166]]) if (v > 0 && v < 1) for (let q = 0; q < 4; q++) { const u = (t * 1.5 + q / 4) % 1; R.disco(ri(x - 2 - u * 14), ri(s - 2 - u * 5), ri(1 + u * 2.5), mez(hex('#e8c8a0'), pg(x - 2 - u * 14, s - 4), 0.2 + u * 0.8)); }
  jinete(EL.hefestionAM, xh, 166, t, { dir: 1, galopa: vh > 0 && vh < 0.85, color: hex('#8a5a34'), a: { dedo: t > en('gaugamela', .60) && t < en('gaugamela', .66), sorpresa: t > en('gaugamela', .59) && t < en('gaugamela', .60) } });
  jinete(EL.alejandroAM, xa, 156, t, { dir: 1, galopa: va > 0 && va < 0.85, a: { sorpresa: t > en('gaugamela', .56) && t < en('gaugamela', .61), triste: t > en('gaugamela', .61) } });
  T.mesopotamiaDelante(R, t, o);
};

// ── 16 · la estepa al alba: los nobles huyen y dejan el estandarte ──
const loma16 = (x) => 116 - x * 0.04 + 3 * Math.sin(x * 0.03);
const p16 = (t) => {
  fijo('estepa', () => {
    degradado(0, 319, [[0, hex('#2a2c5c')], [40, hex('#6a4a7a')], [78, hex('#d8786a')], [104, hex('#f8c27a')]]);
    for (let j = -40; j <= 6; j++) for (let i = -60; i <= 60; i++) { const dd = Math.hypot(i, j * 1.5) / 60; if (dd < 1 && tr(62 + i, 100 + j, (1 - dd) * 0.9)) aclara(62 + i, 100 + j, hex('#fff0c0'), 0.35); }
    R.disco(62, 102, 11, hex('#ffe8a8')); R.disco(62, 102, 9, hex('#fff8e0'));
    sierra(0, 319, 106, 20, 0.025, 7, hex('#7a4a6a'), hex('#5e3a58'), 0, BL, (x) => x > 272 ? 50 : 0);
    for (let x = 0; x < 320; x++) for (let y = 104; y < ri(loma16(x)) + 1; y++) { const v = (y - 104) / 14; if (R.pget(x, y) === K || y > 106 + ri(hh(x >> 2, 1) * 3)) R.pset(x, y, mez(hex('#9a5a6a'), hex('#c8845a'), v + (hh(x >> 1, y) - 0.5) * 0.2)); }
    for (let x = 0; x < 320; x += 3) if (hh(x, 7) > 0.6) { const y = 110 + ri(hh(x, 8) * 4); ps(x, y, hex('#7a4a52')); ps(x + 1, y, hex('#7a4a52')); ps(x, y - 1, hex('#8a5a5a')); }
    for (let x = 0; x < 320; x++) { const top = ri(loma16(x)); for (let y = top; y < 180; y++) { const u = (y - top) / (180 - top); let c = y < top + 2 ? hex('#e8a070') : mez(hex('#b07a4a'), hex('#7a5434'), u + (hh(x >> 1, y >> 1) - 0.5) * 0.14); if (hh(x, y, 4) > 0.965) c = hex('#e0b070'); R.pset(x, y, c); } }
    for (let k = 0; k < 320; k++) { const x = ri(hh(k, 1, 8) * 319), y = 124 + ri(hh(k, 2, 8) * 55), h = 2 + ri(hh(k, 3, 8) * (y - 110) / 18); for (let j = 0; j < h; j++) ps(x + (j > 1 ? (k % 2 ? 1 : -1) : 0), y - j, j === h - 1 ? hex('#e8c070') : hex('#6a5228')); }
    for (let k = 0; k < 22; k++) { const u = k / 22, x = lerp(30, 232, u), y = lerp(178, loma16(232) + 4, Math.pow(u, 0.7)); ps(x, y, hex('#5a3e24')); ps(x + 3, y + 1, hex('#5a3e24')); }
    for (let x = 0; x < 320; x++) { const y = ri(164 + Math.sin(x * 0.02) * 3); ps(x, y, hex('#8a6440')); ps(x, y + 4, hex('#8a6440')); }
    R.disco(146, 172, 3, hex('#c89a30')); R.disco(146, 171, 2, hex('#f0c848')); ps(145, 170, BL); rr(143, 174, 149, 175, hex('#a87a2a'));
    for (let j = 0; j < 5; j++) for (let i = 0; i < 12; i++) ps(100 + i, 170 + j, (i + j) % 4 === 0 ? hex('#e0b440') : hex('#6a2a7a')); sombra(106, 175, 7);
  });
  nubes(t, [[20, 58, 24, 2.5], [200, 66, 20, 3.5], [360, 74, 26, 2]], hex('#8a4a66'), hex('#e08a7a'), hex('#ffd0a8'));
  for (let k = 0; k < 5; k++) { const x = 104 + k * 14 + (t - P16) * 26; if (x > 304) continue; const y = loma16(x) + 1; jinetito(x, y, t, { dir: 1, polvo: hex('#e8b080'), color: hex('#3a2236'), capa: k === 0 ? hex('#6a2a7a') : hex('#3a2236') }); }
  { const bx = 206, by = 168, tx = 230, ty = 122; R.linea(bx, by, tx, ty, hex('#5a3a22')); R.linea(bx + 1, by, tx + 1, ty, hex('#7a5232')); sombra(bx, by + 1, 4);
    for (let i = 0; i < 14; i++) for (let j = 0; j < 9; j++) { const xx = tx - 1 - i, yy = ty + 6 + j + ri(Math.sin(t * 6 + i * 0.6) * 1.4 * i / 14) + ri(i * 0.5); ps(xx, yy, j === 0 || j === 8 ? hex('#e0b440') : hex('#8a1e2a')); }
    for (const [a, b] of [[0, 0], [-1, -1], [1, -1], [-2, -2], [2, -2], [-3, -2], [3, -2], [0, -2], [0, -3], [0, 1]]) ps(tx + a, ty - 2 + b, hex('#f0c848')); ps(tx, ty - 6, hex('#c89a30')); }
  T.bandada(R, t, { tipo: 'golondrina', n: 3, y: 84, cada: 6, v: 34 });
  R.caballo(150, 146, t, { dir: -1, color: hex('#5a3a2a') }); sombra(163, 147, 12, 0.3); if (Math.sin(t * 0.9) > 0.3) { ps(150, 140, hex('#3a2418')); }
  { const cx = 262, cy = 172; sombra(cx + 22, cy + 2, 30, 0.4);
    for (let j = 0; j < 16; j++) for (let i = 0; i < 40; i++) { const x = cx + i, y = cy - j - ri(i * 0.15); R.pset(x, y, j === 15 || i === 0 || i === 39 ? hex('#4a2010') : (i + j) % 7 === 0 ? hex('#e0b440') : j > 10 ? hex('#8a2a24') : hex('#6a2018')); }
    for (let i = 0; i < 40; i += 6) ps(cx + i, cy - 13 - ri(i * 0.15), hex('#f0c848'));
    R.linea(cx - 18, cy - 2, cx, cy - 6, hex('#5a3a22')); R.linea(cx - 18, cy - 1, cx, cy - 5, hex('#7a5232'));
    const wx = cx + 30, wy = cy - 4; R.anillo(wx, wy, 11, hex('#5a3a1e')); R.anillo(wx, wy, 10, hex('#8a6a3a'));
    for (let i = 0; i < 6; i++) { if (i === 4) continue; const a = i * Math.PI / 3 + 0.3; R.linea(wx, wy, ri(wx + Math.cos(a) * 9), ri(wy + Math.sin(a) * 9), hex('#7a5a32')); } R.disco(wx, wy, 2, hex('#c89a30'));
    for (let k = 0; k < 3; k++) { const u = (t * 0.25 + k / 3) % 1; if (tr(cx + 10 + k * 8, cy - 18, 1 - u)) ps(cx + 10 + k * 8 + ri(Math.sin(t * 2 + k) * 2), cy - 18 - ri(u * 12), hex('#b09080')); } }
  { const px = 176, py = 172; R.linea(px - 16, py + 2, px + 14, py - 4, hex('#c89a30')); for (let i = 0; i < 9; i++) { R.linea(px + 14, py - 4, px + 22 + ri(Math.sin(i) * 2), py - 12 + i * 2, i % 2 ? hex('#e0b440') : hex('#8a1e2a')); } sombra(px + 4, py + 3, 14, 0.3); }
  for (let k = 0; k < 7; k++) { const x = 96 + k * 9 + ri(hh(k, 5) * 5), y = 162 + ri(hh(k, 6) * 12); R.linea(x, y, x + 5, y - 2 + (k % 3), hex('#5a4024')); ps(x + 5, y - 2 + (k % 3), hex('#d8d0c0')); ps(x, y, hex('#c83a2a')); }
  const vv = tramo(t, P16 + 0.2, en('gaugamela', .73)), x2 = lerp(-20, 68, ease(vv));
  R.actor(EL.soldadoAM, ri(x2), 164, t, { dir: 1, anda: vv > 0 && vv < 1, sorpresa: t > en('gaugamela', .74) }); sombra(ri(x2) + 7, 165, 6);
  R.actor(EL.soldadoAM, 30, 174, t, { dir: 1, dedo: t > en('gaugamela', .75), enfado: t > en('gaugamela', .75), habla: t > en('gaugamela', .70) && t < en('gaugamela', .74) && parla(t) }); sombra(37, 175, 6);
  for (const [x, k] of [[6, 1], [118, 2], [300, 3], [316, 4]]) for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.24, L = 8 + (i % 3) * 3; for (let dd = 0; dd < L; dd++) ps(x + Math.cos(a) * dd * 0.7 + Math.sin(t * 2.4 + k + i) * dd / L * 2, 179 + Math.sin(a) * dd, dd > L - 3 ? hex('#e8c070') : hex('#6a5a2a')); }
};

// ── 17 · el camino de cerca: Alejandro, de espaldas, cubre a Darío con su manto ──
const p17 = (t) => {
  const o = { encuadre: 'camino', camara: 'cerca' };
  T.mesopotamia(R, t, o);
  const quita = tramo(t, en('gaugamela', .841), en('gaugamela', .87)), lleva = tramo(t, en('gaugamela', .885), en('gaugamela', .905)), deja = tramo(t, en('gaugamela', .9), en('gaugamela', .925));
  const ax = lerp(104, 148, ease(lleva)) - lerp(0, 22, ease(tramo(t, en('gaugamela', .93), en('gaugamela', .95))));
  const M = hex('#6a2a7a'), MS = hex('#4e1e5a'), ORO = hex('#e0b440');
  if (deja > 0) { const w = ri(lerp(26, 40, deja)), x0 = ri(lerp(ax - 6, 168, ease(deja))), y0 = ri(lerp(150, 158, ease(deja))), hgt = ri(lerp(9, 6, deja));
    for (let j = 0; j < hgt; j++) for (let i = 0; i < w; i++) { const ond = deja >= 1 ? ri(Math.sin(i * 0.4) * 0.6 - (i > 10 && i < 28 ? 1.2 : 0)) : ri(Math.sin(i * 0.5 + t * 4) * 1); ps(x0 + i, y0 + j + ond, j === hgt - 1 ? ORO : (i + j) % 6 === 0 ? MS : M); }
    if (deja >= 1) sombra(x0 + ri(w / 2), y0 + hgt, ri(w / 2), 0.3); }
  const P0 = EL.alejandroAM.pal, def = { ...EL.alejandroAM, sinCara: true, pal: { ...P0, S: P0.H ?? hex('#b8843a'), s: P0.h ?? hex('#d8a650') } };
  sombra(ri(ax) + 7, 159, 7);
  const anda = (lleva > 0 && lleva < 1) || (t > en('gaugamela', .93) && t < en('gaugamela', .95));
  const ord = t > en('gaugamela', .95);
  const r = R.actor(def, ri(ax), 158, t, { dir: ord ? -1 : 1, anda, dedo: ord, quieto: !anda && !ord });
  const [cx, cy] = r.cabeza, yC = cy + 12;
  if (quita < 1) { const caida = ri(quita * 10); for (let j = 0; j < 11 - caida; j++) for (let i = -5; i <= 5; i++) { if (j < 1 && Math.abs(i) > 3) continue; ps(cx + i, yC + caida + j, (i + j) % 5 === 0 ? MS : i > 2 ? hex('#561f62') : M); } for (let i = -5; i <= 5; i++) ps(cx + i, yC + 10 + caida * 0.2, ORO); }
  if (quita >= 1 && deja <= 0) { const y = yC + 6; for (let j = 0; j < 9; j++) for (let i = -13; i <= 13; i++) { const ond = ri(Math.sin(i * 0.5 + t * 5) * (anda ? 1 : 0.5)); if (Math.abs(i) < 6 && j < 4) continue; ps(cx + i, y + j + ond, j === 8 ? ORO : (i + j) % 6 === 0 ? MS : M); } ps(cx - 13, y - 1, hex('#d8a070')); ps(cx + 13, y - 1, hex('#d8a070')); }
  const vs = tramo(t, en('gaugamela', .93), en('gaugamela', .97));
  if (vs > 0) { for (const [k, x0, s] of [[0, -24, 168], [1, -44, 172]]) { const x = lerp(x0, 32 - k * 4 + k * 26, ease(vs)); R.actor(EL.soldadoAM, ri(x), s, t, { dir: 1, anda: vs < 1, triste: vs >= 1 }); sombra(ri(x) + 7, s + 1, 6); } }
  T.mesopotamiaDelante(R, t, o);
};

const efectos = [
  [1.5, 'pasos', { dur: 3 }], [en('luna', .165), 'whoosh'],
  [P2 + 0.3, 'ola', { dur: 3 }], [en('luna', .318), 'chof'],
  [en('luna', .459), 'viento', { dur: 1.5 }], [ROJO + 0.35, 'toc'], [ROJO + 0.1, 'publico', { dur: 2 }],
  [P4 + 0.3, 'viento', { dur: 2.5 }], [en('luna', .724), 'pop'],
  [en('luna', .846), 'campana'], [en('luna', .955), 'publico', { dur: 1.6 }], [en('luna', .965), 'brillo'],
  [P6 + 0.2, 'pasos', { dur: 1 }], [en('fijate', .05), 'tic'], [en('fijate', .09), 'lapiz'],
  [P7 + 0.7, 'pasos', { dur: 2 }], [en('fijate', .225), 'lapiz'],
  [P8 + 0.3, 'pasos', { dur: 1.5 }], [en('fijate', .40), 'flash'],
  [P9 + 0.3, 'lapiz'], [en('fijate', .468), 'brillo'], [en('fijate', .537), 'brillo'],
  [P10 + 0.3, 'tic'], [en('fijate', .691), 'tapestop'], [en('fijate', .74), 'brillo'],
  [en('fijate', .80), 'rafaga'], [en('fijate', .824), 'pop'], [en('fijate', .852), 'pop'],
  [en('fijate', .95), 'tic'], [en('gaugamela', .004), 'toc'], [en('gaugamela', .046), 'whoosh'],
  [en('gaugamela', .117), 'viento', { dur: 1.5 }], [en('gaugamela', .228), 'puerta'], [en('gaugamela', .25), 'publico', { dur: 1.8 }],
  [en('gaugamela', .287), 'pop'], [en('gaugamela', .31), 'pop'], [en('gaugamela', .346), 'brillo'], [en('gaugamela', .45), 'boing'],
  [P15 + 0.1, 'pasos', { dur: 2.2 }],
  [P16 + 0.2, 'viento', { dur: 3 }], [en('gaugamela', .70), 'pasos', { dur: 1.2 }],
  [en('gaugamela', .85), 'whoosh'], [en('gaugamela', .91), 'whoosh'], [en('gaugamela', .935), 'pasos', { dur: 1.2 }],
];
const año = (t) => (t >= P6 && t < P7) || (t >= P10 && t < P11) ? null : t >= P8 && t < P9 ? 2026 : t >= P15 ? -330 : -331;
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13], [P14, p14], [P15, p15], [P16, p16], [P17, p17]], { efectos, cartela: '331', año });
''')

E['am-oriente'] = ('Samarcanda y el Hidaspes', '''// AM-ORIENTE (frases 24–25), 328 a. C. (cartela «328», barra en negativo); 334 en el recuerdo del Gránico; 326 desde
// el 7. Once planos:
// 1. fondo local: los veteranos junto a su hoguera, de noche, y al fondo el palacio de Maracanda con todas las ventanas
//    encendidas (en la puerta grande, figuritas que se postran); en «watching your king» se vuelven y uno lo SEÑALA;
// 2. banquete samarcanda cerca: Alejandro con la coraza en el trono; el criado persa llega con la túnica y en
//    «dressing» la tela vuela hasta él y queda VESTIDO DE PERSA (brillo); en «kneel» el criado y otro persa se
//    arrodillan y él señala al suelo; Clito y un veterano, de pie, se enfadan;
// 3. fondo local: INSERTO de la mesa: el brazo vierte vino de la jarra en la copa, que rebosa en «wine flowing» y
//    mancha el mantel; otra mano coge el ritón y se lo lleva;
// 4. fondo local: EL RECUERDO (334, en sepia): el Gránico; un jinete persa carga contra Alejandro y en «saved his
//    life» CLITO se pone delante con el escudo y el jinete da media vuelta (sin golpes);
// 5. banquete samarcanda general: en «throws it» Clito se levanta de su diván, sale al pasillo y le habla con el
//    brazo extendido; los invitados se asombran («in front of everyone»); Alejandro se pone de pie, fuera de sí, y una
//    copa cae rodando. Corta antes de «kills»;
// 6. banquete samarcanda puerta: LA PUERTA CERRADA, los tres días: Hefestión llama dos veces y se queda; por la ventana
//    pasan tres días y tres noches; la luz del suelo cambia; en «not eating» un criado deja otra bandeja junto a la
//    primera, sin tocar;
// 7. fondo local: el paso nevado del Hindu Kush; la columna baja con sus mulas; Alejandro, con el bastón, SEÑALA el
//    valle verde de la India en «India»;
// 8. india hidaspes general (lluvia): los soldados pequeños en la orilla de acá y la muralla de elefantes enfrente (más
//    del triple de un soldado); en «elephants» sale el «!»;
// 9. fondo local: después de la batalla: el arcoíris, el estandarte del sol que se alza en «wins», un elefante que
//    bebe (a 1,3: el doble de un chibi) con las patas en la orilla, y en «brought» traen a Poro, herido y altísimo;
// 10. india hidaspes cerca: Alejandro pregunta («?») y Poro responde con la corona en el bocadillo («like a king»);
//    Alejandro sonríe y le tiende la mano;
// 11. fondo local: la puerta de piedra de la capital de Poro: el pavo real abre la cola, un mono en el dintel;
//    Alejandro le devuelve la corona en «gives him back his kingdom», sube el estandarte indio y en «ally» se dan la
//    mano; la gente lo celebra.''', COMUN + r'''
const Q2 = en('samarcanda', .193), Q3 = en('samarcanda', .383), Q4 = en('samarcanda', .513), Q5 = en('samarcanda', .652), Q6 = en('samarcanda', .80), Q7 = en('poro', 0), Q8 = en('poro', .203), Q9 = en('poro', .395), Q10 = en('poro', .595), Q11 = en('poro', .792);
const VISTE = en('samarcanda', .244), ARRO = en('samarcanda', .31), REBOSA = en('samarcanda', .462), SALVA = en('samarcanda', .564), DELANTE = en('samarcanda', .699), SEPONE = en('samarcanda', .752);
const corona = (x, y) => { const X = ri(x), Y = ri(y), O = hex('#f0c040'), OS = hex('#b8862a'); rr(X - 4, Y - 1, X + 4, Y + 1, O); for (let i = X - 4; i <= X + 4; i++) ps(i, Y + 1, OS); for (const i of [-4, 0, 4]) { ps(X + i, Y - 2, O); ps(X + i, Y - 3, O); } for (const i of [-2, 2]) ps(X + i, Y - 2, O); ps(X, Y - 4, hex('#fff0a0')); ps(X - 2, Y, hex('#c83a3a')); ps(X + 2, Y, hex('#3a8ac8')); for (let i = X - 5; i <= X + 5; i++) { if (pg(i, Y - 5) === 0) continue; } ps(X - 5, Y, K); ps(X + 5, Y, K); };
const venda = (r, d) => { const [cx, cy] = r.cabeza; for (let i = -6; i <= 6; i++) { ps(cx + i, cy + 2, hex('#f0ece0')); if (Math.abs(i) < 5) ps(cx + i, cy + 3, hex('#d8d0c0')); } ps(cx - d * 7, cy + 3, hex('#f0ece0')); ps(cx - d * 8, cy + 4, hex('#d8d0c0')); };

// ── 1 · los veteranos junto a la hoguera y el palacio encendido de Maracanda ──
const q1 = (t) => {
  fijo('maracanda', () => {
    degradado(0, 319, [[0, hex('#0c0e2a')], [50, hex('#1c2050')], [104, hex('#3a3464')], [128, hex('#5a3e5e')]]);
    sierra(0, 319, 116, 34, 0.018, 3, hex('#2a2a4e'), hex('#20203e'), 0.25, hex('#8a8ab0'), (x) => x > 266 ? 52 : 0);
    sierra(0, 319, 124, 16, 0.04, 9, hex('#221e3a'), hex('#1a1830'));
    R.poligono([[120, 128], [150, 104], [190, 94], [290, 92], [320, 104], [320, 128]], hex('#2a2238'));
    for (let x = 120; x < 320; x++) for (let y = 92; y < 128; y++) if (pg(x, y) === hex('#2a2238') && hh(x, y, 2) > 0.9) ps(x, y, hex('#3a3048'));
    rr(170, 62, 270, 96, hex('#4a3a52')); for (let x = 170; x <= 270; x += 4) rr(x, 58, x + 1, 61, hex('#4a3a52'));
    rr(160, 48, 176, 96, hex('#54445c')); rr(264, 48, 280, 96, hex('#54445c')); for (const tx of [160, 264]) for (let x = tx; x <= tx + 16; x += 4) rr(x, 44, x + 1, 47, hex('#54445c'));
    for (let y = 62; y <= 96; y++) for (let x = 170; x <= 270; x++) if ((y - 62) % 5 === 0 || ((x + ((y - 62) / 5 | 0) * 3) % 9 === 0)) ps(x, y, hex('#3e3048'));
    rr(190, 66, 250, 68, hex('#6a5470')); for (let x = 192; x <= 248; x += 8) { rr(x, 69, x + 2, 94, hex('#7a6478')); ps(x, 69, hex('#a8908a')); ps(x + 2, 69, hex('#a8908a')); }
    rr(168, 96, 272, 99, hex('#3a2e40'));
    for (let y = 128; y < 180; y++) for (let x = 0; x < 320; x++) { let c = mez(hex('#2e2430'), hex('#3e2e2a'), (y - 128) / 52 + (hh(x >> 1, y >> 1, 5) - 0.5) * 0.16); if (hh(x, y, 6) > 0.97) c = hex('#5a4a40'); R.pset(x, y, c); }
    for (let y = 70; y <= 150; y++) { const w = ri((y - 70) * 0.5); for (let x = 20 - w; x <= 20 + w; x++) if (x >= 0) R.pset(x, y, (x - 20 + 99) % 8 === 0 ? hex('#3a2a24') : x > 20 ? hex('#5a4434') : hex('#6a503a')); }
    for (let y = 120; y <= 150; y++) for (let x = 14; x <= 26; x++) if (Math.abs(x - 20) < (y - 118) * 0.38) R.pset(x, y, hex('#1a1018'));
    for (const [x, a] of [[44, -0.2], [48, 0], [52, 0.18]]) R.linea(x, 152, ri(x + a * 60), 92, hex('#6a5038')); rr(40, 140, 56, 141, hex('#4a3828'));
    for (let k = 0; k < 40; k++) { const x = ri(hh(k, 11) * 319), y = 150 + ri(hh(k, 12) * 29); R.disco(x, y, 1, hex('#4a3a38')); ps(x, y - 1, hex('#6a5a50')); }
    for (let k = 0; k < 8; k++) { const x = 104 + ri(Math.cos(k * 0.8) * 10), y = 166 + ri(Math.sin(k * 0.8) * 3); R.disco(x + 10, y, 2, hex('#5a5058')); ps(x + 9, y - 1, hex('#8a8090')); }
  });
  estrellas(t, 100, 50, 7, 0.8);
  { R.disco(112, 34, 7, hex('#f4ecd0')); R.disco(115, 32, 6, hex('#1c2050')); halo(112, 34, 16, hex('#c8c8f0'), 0.3, 0.15); }
  for (let r = 0; r < 2; r++) for (let k = 0; k < 6; k++) { const x = 194 + k * 8 + 2, y = 74 + r * 10, on = Math.sin(t * 2 + k * 1.3 + r) > -0.8; rr(x, y, x + 3, y + 5, on ? hex('#f8c060') : hex('#c88a40')); ps(x + 1, y, hex('#fff0b0')); }
  for (const [x, y] of [[164, 56], [168, 70], [268, 56], [272, 70], [174, 84], [262, 84]]) { rr(x, y, x + 2, y + 4, hex('#f0b050')); }
  { rr(214, 80, 226, 95, hex('#ffd080')); halo(220, 90, 14, hex('#ffb050'), 0.5, 0.25); const k = hex('#2a1820'); rr(219, 85, 221, 94, k); rr(219, 82, 221, 84, k); ps(220, 81, k);
    for (const [x, f] of [[215, 0], [225, 1.7]]) { const b = Math.sin(t * 3 + f) > 0 ? 3 : 0; rr(x, 89 + b, x + 1, 94, k); ps(x, 88 + b, k); } }
  nubes(t, [[40, 60, 22, 1.2], [240, 40, 18, 1.6]], hex('#24244a'), hex('#34345c'), hex('#4a4a74'));
  halo(124, 160, 40, hex('#f08a3a'), 0.5, 0.25); fuego(124, 166, t, 1.2); humo(124, 146, t, hex('#5a5068'), 5, 34);
  for (let k = 0; k < 4; k++) { const u = (t * 0.9 + k / 4) % 1; ps(124 + Math.sin(t * 3 + k * 2) * 6, 156 - u * 34, u < 0.5 ? hex('#ffd060') : hex('#c85a20')); }
  R.caballo(240, 160, t, { dir: -1, color: hex('#5a4a40') }); sombra(253, 161, 12, 0.35); R.linea(244, 146, 232, 152, hex('#8a7a5a'));
  const MIRA = en('samarcanda', .116), mira = t > MIRA;
  R.actor(EL.soldadoAM, 74, 166, t, { dir: 1, barba: true, triste: !mira, enfado: mira && t > MIRA + 0.8 }); sombra(81, 167, 7);
  R.actor(EL.perseguidorAM, 150, 166, t, { dir: mira ? 1 : -1, sostiene: !mira, sorpresa: mira && t < MIRA + 0.8, triste: mira && t > MIRA + 0.8 }); sombra(157, 167, 7);
  if (!mira) { R.disco(150 + 2, 152, 2, hex('#8a6a4a')); }
  R.actor(EL.soldadoAM, 190, 168, t, { dir: mira ? 1 : -1, barba: true, dedo: t > MIRA + 0.3, habla: t > MIRA + 0.3 && t < MIRA + 1.6 && parla(t), enfado: t > MIRA + 0.3 }); sombra(197, 169, 7);
  { const hx = 212, hy = 172; R.disco(hx, hy - 3, 4, hex('#a8803a')); rr(hx - 5, hy - 2, hx + 5, hy - 1, hex('#6a4a1e')); for (let i = 0; i < 5; i++) ps(hx - 2 + i, hy - 8 + Math.abs(i - 2) * 0.5, hex('#c83a2a')); sombra(hx, hy, 6, 0.3); }
  { const bx = 36, by = 174, br = Math.sin(t * 1.8) > 0 ? 1 : 0; for (let j = 0; j < 6 + br; j++) for (let i = -14; i <= 10; i++) if ((i / 14) ** 2 + (j / (6 + br)) ** 2 < 1) ps(bx + i, by - j, j > 4 ? hex('#6a5a4a') : (i + j) % 5 === 0 ? hex('#5a2a2a') : hex('#8a3a30')); R.disco(bx + 13, by - 3, 3, hex('#d8a070')); rr(bx + 11, by - 6, bx + 16, by - 5, hex('#3a2418')); sombra(bx, by + 1, 16, 0.4);
    if (Math.sin(t * 1.8) > 0.6) { const u = (t * 0.9) % 1; ps(bx + 18 + u * 4, by - 8 - u * 6, hex('#c8c8e0')); } }
  for (const [cx, cy] of [[276, 166], [288, 168], [300, 166]]) { R.disco(cx, cy, 7, hex('#3a2418')); R.disco(cx, cy, 6, hex('#8a6a2a')); R.disco(cx, cy, 3, hex('#6a2a24')); ps(cx - 2, cy - 4, hex('#c8a060')); sombra(cx + 1, cy + 7, 7, 0.35); }
  for (const [x, a] of [[262, -0.15], [266, 0.1], [312, -0.08]]) { R.linea(x, 176, ri(x + a * 50), 120, hex('#5a4028')); ps(ri(x + a * 50), 119, hex('#c8c8d0')); }
  { const ax = 232, ay = 176; for (let j = 0; j < 12; j++) { const w = ri(j < 3 ? 2 : j < 9 ? 4 : 3); rr(ax - w, ay - j, ax + w, ay - j, j % 4 === 1 ? hex('#6a3a1e') : hex('#a8602a')); } ps(ax - 5, ay - 9, hex('#a8602a')); ps(ax + 5, ay - 9, hex('#a8602a')); sombra(ax, ay + 1, 5, 0.4); }
  for (let k = 0; k < 18; k++) { const x = 6 + k * 18 + ri(hh(k, 9) * 8); for (let i = 0; i < 4; i++) { const L = 3 + (i % 2) * 2; for (let dd = 0; dd < L; dd++) ps(x + i * 2 - 3 + Math.sin(t * 1.8 + k + i) * dd / L * 1.5, 179 - dd, dd > L - 2 ? hex('#5a5a3a') : hex('#2a2a22')); } }
};

// ── 2 · el trono de cerca: la túnica persa y los que se arrodillan ──
const q2 = (t) => {
  const o = { lugar: 'samarcanda', camara: 'cerca' };
  T.banquete(R, t, o);
  const vestido = t >= VISTE, A = vestido ? EL.alejandroPersaAM : EL.alejandroAM;
  const manda = t > ARRO - 0.3 && t < ARRO + 0.6;
  R.actor(A, 153, 146, t, { dir: 1, quieto: true, sorpresa: t > VISTE - 0.3 && t < VISTE + 0.2, sonrisa: vestido && !manda, dedo: manda, habla: manda && parla(t) });
  if (t > VISTE && t < VISTE + 0.7) { const u = (t - VISTE) / 0.7; for (let k = 0; k < 8; k++) { const a = k * 0.785 + t * 3, r = 6 + u * 14; if (tr(ri(160 + Math.cos(a) * r), ri(132 + Math.sin(a) * r * 0.8), 1 - u)) ps(160 + Math.cos(a) * r, 132 + Math.sin(a) * r * 0.8, k % 2 ? hex('#fff0a0') : hex('#f0c040')); } }
  const va = tramo(t, Q2, Q2 + 1.5), xc = ri(lerp(330, 238, ease(va))), arro = t > ARRO;
  let mano;
  if (arro) mano = arrodillado(EL.persaAM, xc, 166, t, hex('#c8a050'), { dir: -1, triste: false }).mano;
  else { const r = R.actor(EL.persaAM, xc, 166, t, { dir: -1, anda: va > 0 && va < 1, sostiene: !vestido }); sombra(xc + 7, 167, 7); mano = r.mano; }
  const vuela = tramo(t, VISTE - 0.35, VISTE);
  if (!vestido) { const [mx, my] = mano, x = lerp(mx - 4, 156, ease(vuela)), y = lerp(my - 2, 128, ease(vuela)) - Math.sin(vuela * Math.PI) * 18; const w = ri(6 - vuela * 2);
    for (let j = 0; j < 4; j++) for (let i = -w; i <= w; i++) ps(x + i, y + j + ri(Math.sin(t * 20 + i) * vuela), j === 0 ? hex('#e0b440') : (i + j) % 3 === 0 ? hex('#e0b440') : hex('#6a2a7a')); }
  const arro2 = t > ARRO + 0.35;
  if (arro2) arrodillado(EL.persaAM, 276, 166, t, hex('#3a6aa8'), { dir: -1 }); else { R.actor(EL.persaAM, 276, 166, t, { dir: -1, sorpresa: t > ARRO }); sombra(283, 167, 7); }
  const enf = t > ARRO + 0.2;
  R.actor(EL.soldadoAM, 30, 166, t, { dir: 1, barba: true, sorpresa: enf && t < ARRO + 0.7, enfado: enf && t >= ARRO + 0.7 }); sombra(37, 167, 7);
  R.actor(EL.clitoAM, 62, 166, t, { dir: 1, enfado: enf, habla: t > ARRO + 0.8 && t < ARRO + 2 && parla(t, 1) }); sombra(69, 167, 7);
  T.banqueteDelante(R, t, o);
};

// ── 3 · inserto: el vino en la mesa ──
const q3 = (t) => {
  fijo('mesaVino', () => {
    degradado(0, 319, [[0, hex('#2a1420')], [60, hex('#4a2230')], [100, hex('#5a2a2a')]]);
    for (let x = 0; x < 320; x++) for (let y = 0; y < 100; y++) { const b = ((x >> 3) + (y >> 3)) % 2; if (b && hh(x >> 3, y >> 3) > 0.5) aclara(x, y, hex('#8a3a3a'), 0.18); const ga = x % 16, gb = y % 16; if (ga === gb || ga + gb === 16) aclara(x, y, hex('#c89a4a'), 0.22); if (ga === 8 && gb === 8) aclara(x, y, hex('#f0c060'), 0.5); }
    for (const [x, y, r] of [[40, 30, 10], [150, 22, 8], [260, 40, 12], [210, 70, 6], [90, 70, 7]]) halo(x, y, r, hex('#ffb060'), 0.6, 0.35);
    for (let y = 100; y < 180; y++) for (let x = 0; x < 320; x++) { const u = (y - 100) / 80; let c = mez(hex('#5a1e24'), hex('#7a2a2a'), u + (hh(x >> 1, y >> 1) - 0.5) * 0.1); if ((y - 100) % 12 < 2) c = mez(c, hex('#c89a4a'), 0.5); if ((y - 100) % 12 === 6 && (x + y) % 8 < 2) c = hex('#e0b440'); R.pset(x, y, c); }
    for (let x = 0; x < 320; x++) ps(x, 100, hex('#e0b440'));
    for (let y = 56; y <= 134; y++) { const v = (y - 56) / 78, w = y < 64 ? 26 : y < 70 ? 18 : y < 116 ? ri(18 + Math.sin((y - 70) / 46 * Math.PI) * 14) : ri(10 - (y - 116) * 0.2) + 6; for (let x = 80 - w; x <= 80 + w; x++) { const u = (x - 80 + w) / (2 * w + 1); R.pset(x, y, x === 80 - w || x === 80 + w ? hex('#3a2010') : u < 0.25 ? hex('#e8b850') : u < 0.6 ? hex('#c8902e') : hex('#8a5a1e')); } }
    for (let x = 58; x <= 102; x++) { ps(x, 86, hex('#1a1010')); if ((x % 6) < 3) { ps(x, 84, hex('#1a1010')); ps(x, 88, hex('#1a1010')); } }
    rr(62, 134, 98, 138, hex('#6a4018')); sombra(80, 139, 22, 0.45);
    for (const [a, b, r, c] of [[196, 130, 5, '#8a2a4a'], [206, 128, 5, '#6a1e3a'], [216, 131, 5, '#8a2a4a'], [222, 124, 6, '#c83a2a'], [200, 122, 4, '#5a8a2a'], [212, 120, 4, '#7aa83a']]) { R.disco(a, b, r, hex(c)); ps(a - 1, b - 2, hex('#f0d0c0')); }
    R.poligono([[186, 134], [234, 134], [228, 140], [192, 140]], hex('#c8902e')); rr(194, 140, 226, 141, hex('#6a4018')); sombra(210, 142, 22, 0.4);
    for (const [x, y] of [[198, 116], [202, 118], [206, 115], [210, 118], [214, 116], [204, 112], [208, 112]]) { R.disco(x, y, 2, hex('#4a2a6a')); ps(x - 1, y - 1, hex('#8a6ab0')); }
    { const lx = 274, ly = 132; R.poligono([[lx - 12, ly], [lx + 10, ly], [lx + 14, ly - 5], [lx - 6, ly - 7]], hex('#a8682a')); rr(lx - 10, ly, lx + 8, ly + 2, hex('#6a3a18')); sombra(lx, ly + 3, 14, 0.4); }
    for (let k = 0; k < 20; k++) { const x = 20 + k * 15, y = 160 + ri(hh(k, 4) * 14); ps(x, y, hex('#3a1018')); }
  });
  { const lx = 284, ly = 125, f = Math.sin(t * 11) * 1; R.disco(lx, ly - 2, 3, hex('#f8a030')); R.disco(lx + ri(f), ly - 4, 2, hex('#ffe08a')); ps(lx + ri(f), ly - 7, hex('#fff4c8')); halo(lx, ly - 4, 26, hex('#ffb050'), 0.45, 0.3); }
  const KX = 160, KY = 128;
  const llena = cl((t - Q3 - 0.6) / (REBOSA - Q3 - 0.6)), rebosa = cl((t - REBOSA) / 1.4);
  if (rebosa > 0) { const w = ri(8 + rebosa * 26), h = ri(2 + rebosa * 6); for (let j = 0; j <= h; j++) for (let i = -w; i <= w; i++) if ((i / w) ** 2 + (j / (h + 0.5)) ** 2 < 1 && hh(i, j, 3) > 0.12) ps(KX + i + 2, KY + 6 + j, j < 1 ? hex('#a8203a') : hex('#6a0e24')); }
  R.poligono([[KX - 16, KY - 4], [KX + 16, KY - 4], [KX + 10, KY + 2], [KX - 10, KY + 2]], hex('#1a1010'));
  R.poligono([[KX - 15, KY - 3], [KX + 15, KY - 3], [KX + 9, KY + 1], [KX - 9, KY + 1]], hex('#c86a2a'));
  for (let i = -14; i <= 14; i += 3) ps(KX + i, KY - 1, hex('#1a1010')); rr(KX - 2, KY + 2, KX + 2, KY + 5, hex('#a85420')); rr(KX - 6, KY + 6, KX + 6, KY + 7, hex('#6a3418')); sombra(KX, KY + 8, 12, 0.45);
  rr(KX - 18, KY - 3, KX - 16, KY - 2, hex('#a85420')); rr(KX + 16, KY - 3, KX + 18, KY - 2, hex('#a85420'));
  if (llena > 0) { const w = ri(4 + llena * 10); rr(KX - w, KY - 4, KX + w, KY - 3, hex('#8a1a30')); ps(KX - 2, KY - 4, hex('#e04a6a')); }
  if (rebosa > 0) for (const s of [-1, 1]) { for (let j = 0; j < 4; j++) ps(KX + s * (16 - j * 0.3), KY - 3 + j + (rebosa * 2 % 1 > 0.5 ? 1 : 0), hex('#a8203a')); }
  const vierte = t > Q3 + 0.4 && t < REBOSA + 1.2, sube = tramo(t, REBOSA + 1.2, REBOSA + 1.8), baja = tramo(t, Q3, Q3 + 0.5);
  { const wx = ri(lerp(120, 138, ease(baja)) - sube * 10), wy = ri(lerp(20, 100, ease(baja)) - sube * 50);
    T.brazo(R, 104, -14, wx, wy, '#6a2a7a', 1, { sombra: false, puno: '#e0b440' });
    const ix = wx + 10, iy = wy - 6, inc = vierte ? 1 : 0;
    R.disco(ix, iy + 3, 8, hex('#1a1010')); R.disco(ix, iy + 3, 7, hex('#c8682a')); for (let i = -6; i <= 6; i++) ps(ix + i, iy + 3, hex('#1a1010')); for (let i = -5; i <= 5; i += 2) ps(ix + i, iy + 5, hex('#1a1010')); ps(ix - 3, iy - 1, hex('#f0a060')); ps(ix - 2, iy - 2, hex('#f0a060'));
    const nx = ix + 3 + inc * 2, ny = iy - 4; for (let j = 0; j < 5; j++) { rr(nx - 2 + ri(j * inc * 0.5), ny - j, nx + 2 + ri(j * inc * 0.5), ny - j, j === 4 ? hex('#1a1010') : hex('#c8682a')); ps(nx - 3 + ri(j * inc * 0.5), ny - j, hex('#1a1010')); }
    R.linea(wx + 2, wy - 2, ix - 4, iy - 6, hex('#1a1010')); R.linea(wx + 3, wy - 3, ix - 3, iy - 7, hex('#8a4018'));
    const sx = nx + 3 + ri(4 * inc * 0.5), sy = ny - 4 + inc * 2; rr(sx - 2, sy - 1, sx + 1, sy + 1, hex('#c8682a')); ps(sx + 2, sy, hex('#1a1010')); ps(sx + 2, sy - 1, hex('#1a1010'));
    if (vierte) for (let y = sy + 1; y < KY - 4; y++) { const xx = sx + 3 + ri((y - sy) * 0.05 + Math.sin(t * 25 + y) * 0.4); ps(xx, y, hex('#8a1a30')); if (hh(y, Math.floor(t * 12)) > 0.6) ps(xx + 1, y, hex('#c8304a')); } }
  if (vierte && t > Q3 + 0.8) for (let k = 0; k < 3; k++) { const u = (t * 2 + k / 3) % 1; ps(KX + Math.sin(k * 4 + t * 5) * 6, KY - 5 - u * 5, hex('#e8a0b0')); }
  { const coge = tramo(t, en('samarcanda', .47), en('samarcanda', .49)), lleva = tramo(t, en('samarcanda', .495), Q4 - 0.1);
    const hx = ri(lerp(338, 252, ease(coge)) + lleva * 70), hy = ri(lerp(70, 110, ease(coge)) - lleva * 60);
    const rx = coge >= 1 ? hx - 6 : 246, ry = coge >= 1 ? hy + 4 : 118;
    for (let j = 0; j < 14; j++) { const w = ri(4 - j * 0.25); for (let i = -w; i <= w; i++) ps(rx + i + ri(j * 0.35), ry - j, i === -w || i === w ? hex('#5a3010') : j < 3 ? hex('#e8b850') : hex('#c8902e')); } ps(rx + 5, ry - 14, hex('#6a3a18')); ps(rx + 6, ry - 15, hex('#8a5a28'));
    if (coge < 1) sombra(rx, ry + 1, 6, 0.4);
    if (coge > 0) T.brazo(R, 340, 40, hx, hy, '#3a6aa8', -1, { codo: [300, 70 - lleva * 30], sombra: false }); }
};

// ── 4 · el recuerdo: el Gránico (334) ──
const q4 = (t) => {
  fijo('granico', () => {
    degradado(0, 319, [[0, hex('#c8a070')], [50, hex('#e0c090')], [96, hex('#f0d8a8')]]);
    sierra(0, 319, 96, 18, 0.03, 5, hex('#b08a64'), hex('#9a7856'), 0, BL, (x) => x > 266 ? 52 : 0);
    for (let x = 0; x < 320; x++) for (let y = 96; y < 112; y++) R.pset(x, y, mez(hex('#a88a5a'), hex('#8a7048'), (y - 96) / 16 + (hh(x >> 1, y) - 0.5) * 0.2));
    for (let x = 0; x < 320; x++) for (let y = 112; y < 132; y++) { let c = mez(hex('#8a9a8a'), hex('#6a7a72'), (y - 112) / 20); if ((x + y * 7) % 23 === 0) c = hex('#c8d0b8'); R.pset(x, y, c); }
    for (let x = 0; x < 320; x++) { const top = 132 + ri(Math.sin(x * 0.05) * 2); for (let y = top; y < 180; y++) { let c = mez(hex('#a07a4a'), hex('#7a5a38'), (y - top) / 48 + (hh(x >> 1, y >> 1, 2) - 0.5) * 0.15); if (hh(x, y, 9) > 0.96) c = hex('#c8a070'); R.pset(x, y, c); } }
    for (let k = 0; k < 16; k++) { const x = 8 + k * 20 + ri(hh(k, 3) * 6); for (let i = 0; i < 5; i++) for (let dd = 0; dd < 6; dd++) ps(x + i * 2 - 4 + dd * (i - 2) * 0.2, 132 - dd, hex('#6a6a3a')); }
  });
  for (let k = 0; k < 7; k++) { const x = (k * 46 + t * 14) % 340 - 10; jinetito(x, 108, t, { dir: 1, color: hex('#6a4a34'), polvo: hex('#d8b888') }); }
  for (let k = 0; k < 6; k++) { const u = (t * 0.5 + k / 6) % 1; R.disco(ri(30 + k * 52 + u * 8), ri(128 - u * 6), 1, hex('#e8f0e0')); }
  for (let k = 0; k < 5; k++) { const u = (t * 0.4 + k / 5) % 1; R.disco(ri(40 + k * 60 + u * 20), ri(150 - u * 10), ri(2 + u * 4), mez(hex('#d8b888'), pg(40 + k * 60 + u * 20, 150 - u * 10), 0.3 + u * 0.7)); }
  for (const [x, y] of [[250, 120], [210, 124], [60, 122]]) for (let k = 0; k < 3; k++) { const u = (t * 1.4 + k / 3 + x) % 1; ps(x + k * 3, y - u * 6, hex('#f0f8f0')); }
  { const v = tramo(t, Q4, Q4 + 1.2); jinete(EL.soldadoAM, ri(lerp(-30, 26, ease(v))), 156, t, { dir: 1, galopa: v < 1, color: hex('#5a3a2a'), a: { sostiene: true } }); }
  estandarte(286, 140, t, { largo: 26 }); rr(284, 140, 288, 141, hex('#5a3a22'));
  for (let k = 0; k < 4; k++) { const x = 170 + k * 34, y = 172 + (k % 2) * 4; R.linea(x, y, x + 14, y - 3, hex('#6a4a2a')); ps(x + 14, y - 3, hex('#d8d8e0')); }
  const carga = tramo(t, Q4, SALVA - 0.1), vuelve = tramo(t, SALVA + 0.6, Q5);
  const xp = vuelve > 0 ? lerp(178, 330, ease(vuelve)) : lerp(330, 178, ease(carga)), dirp = vuelve > 0 ? 1 : -1, alza = t > SALVA && t < SALVA + 0.6 ? 4 : 0;
  jinete(EL.alejandroAM, 92, 166, t, { dir: 1, color: hex('#2a2228'), a: { sorpresa: t > SALVA - 0.8 && t < SALVA + 0.4, sostiene: t <= SALVA - 0.8, sonrisa: t > SALVA + 0.8 } });
  { const r = jinete(EL.persaAM, xp, 168, t, { dir: dirp, galopa: (carga > 0 && carga < 1) || (vuelve > 0 && vuelve < 1), alza, color: hex('#6a4a3a'), pierna: hex('#3a6aa8'), a: { sostiene: dirp < 0 && t < SALVA, sorpresa: t > SALVA } });
    if (dirp < 0 && t < SALVA) { const [mx, my] = r.mano; R.linea(mx + 12, my + 2, mx - 10, my - 2, hex('#6a4a2a')); ps(mx - 11, my - 2, hex('#d8d8e0')); ps(mx - 12, my - 2, hex('#d8d8e0')); } }
  const vc = tramo(t, SALVA - 0.7, SALVA - 0.05), xcl = ri(lerp(-24, 144, ease(vc)));
  { R.actor(EL.clitoAM, xcl, 172, t, { dir: 1, anda: vc > 0 && vc < 1, enfado: vc >= 1, sorpresa: vc > 0 && vc < 1 }); sombra(xcl + 7, 173, 7);
    const sx = xcl + 17, sy = 160; R.disco(sx, sy, 8, hex('#5a3a1a')); R.disco(sx, sy, 7, hex('#c8963a')); R.disco(sx, sy, 4, hex('#e0b440')); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ps(sx + Math.cos(a) * 3, sy + Math.sin(a) * 3, hex('#fff0a0')); } ps(sx - 3, sy - 4, hex('#fff8d0')); }
  if (t > SALVA && t < SALVA + 0.3) for (let k = 0; k < 6; k++) { const a = k * 1.05; ps(ri(xcl + 26 + Math.cos(a) * 6), ri(160 + Math.sin(a) * 6), hex('#fff0a0')); }
  for (let k = 0; k < 22; k++) { const x = k * 15 + ri(hh(k, 2) * 6); for (let i = 0; i < 5; i++) { const L = 6 + (i % 3) * 3; for (let dd = 0; dd < L; dd++) ps(x + i * 2 - 4 + Math.sin(t * 2 + k + i) * dd / L * 2, 179 - dd, dd > L - 2 ? hex('#c8a870') : hex('#6a5a32')); } }
  for (let k = 0; k < 4; k++) { const u = (t * 0.15 + k / 4) % 1; const x = 40 + k * 70 + u * 30, y = 40 + k * 8 + Math.sin(t + k) * 3; if (libre(x, y)) { ps(x, y, hex('#6a5040')); ps(x - 1, y - 1, hex('#6a5040')); ps(x + 1, y - 1, hex('#6a5040')); } }
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const dx = (x - 160) / 170, dy = (y - 90) / 100, dd = dx * dx + dy * dy; if (dd > 0.55) osc(x, y, Math.min(0.4, (dd - 0.55) * 0.5)); }
};

// ── 5 · el banquete: Clito se levanta y le habla ──
const q5 = (t) => {
  const o = { lugar: 'samarcanda', camara: 'general' };
  T.banquete(R, t, o);
  const asombro = t > DELANTE, de = t > SEPONE;
  const G = [[27, EL.soldadoAM, 1, { barba: true }], [45, EL.hefestionAM, 1, {}], [74, EL.ptolomeoAM, 1, {}], [214, EL.persaAM, -1, {}], [232, EL.persaAM, -1, {}], [262, EL.soldadoAM, -1, {}], [280, EL.persaAM, -1, {}]];
  for (const [x, def, d, extra] of G) R.actor(def, x, 136, t, { dir: d, quieto: true, ...extra, sorpresa: asombro, sostiene: !asombro && x % 2 === 0 });
  const sube = tramo(t, Q5, Q5 + 0.7), xcl = ri(lerp(92, 126, ease(sube))), ycl = ri(lerp(136, 160, ease(sube)));
  if (sube <= 0) R.actor(EL.clitoAM, 92, 136, t, { dir: 1, quieto: true, enfado: true });
  R.actor(de ? EL.alejandroPersaAM : EL.alejandroPersaAM, 153, 122 - (de ? 2 : 0), t, { dir: -1, quieto: true, sorpresa: t > Q5 + 0.4 && !de, enfado: de, salto: de && t < SEPONE + 0.3 });
  T.banqueteDelante(R, t, o);
  if (sube > 0) { R.actor(EL.clitoAM, xcl, ycl, t, { dir: 1, anda: sube < 1, dedo: sube >= 1, habla: sube >= 1 && parla(t), enfado: true }); sombra(xcl + 7, ycl + 1, 7); }
  { const cae = tramo(t, SEPONE + 0.15, SEPONE + 0.7), x = lerp(170, 188, cae), y = lerp(126, 152, cae * cae); if (cae > 0) { R.disco(ri(x), ri(y), 2, hex('#e0b440')); ps(x, y - 2, hex('#8a1a30')); if (cae >= 1) { for (let i = 0; i < 6; i++) ps(190 + i, 153, hex('#8a1a30')); } } }
};

// ── 6 · la puerta cerrada: tres días ──
const q6 = (t) => {
  const o = { lugar: 'samarcanda', camara: 'puerta', bandeja: false };
  T.banquete(R, t, o);
  const u = 0.5 + cl((t - Q6) / (Q7 - Q6)) * 2.75, f = u % 1, dia = Math.sin(f * Math.PI * 2 - Math.PI / 2) * 0.5 + 0.5;
  R.recorte([37, 40, 65, 95]);
  for (let y = 40; y <= 95; y++) for (let x = 37; x <= 65; x++) { const c = mez(mez(hex('#0c1030'), hex('#2a3a7a'), (y - 40) / 55), mez(hex('#6aa8e8'), hex('#c8e0f0'), (y - 40) / 55), dia); R.pset(x, y, c); }
  { const a = f * Math.PI * 2, sx = 51 + Math.cos(a - Math.PI / 2) * 10, sy = 70 + Math.sin(a - Math.PI / 2) * 22; if (dia > 0.5) R.disco(ri(sx), ri(sy), 4, hex('#fff0a0')); else { R.disco(ri(51 - (sx - 51)), ri(140 - sy), 3, hex('#f0ecd8')); for (let k = 0; k < 6; k++) ps(38 + hh(k, 1) * 26, 42 + hh(k, 2) * 50, hex('#f0f0ff')); } }
  R.recorte(null);
  for (const xx of [44, 51, 58]) R.linea(xx, 40, xx, 95, K);
  if (dia > 0.3) for (let y = 100; y < 152; y++) { const x0 = 37 + (y - 100) * 0.7 + f * 20, x1 = x0 + 28; for (let x = ri(x0); x <= x1; x++) if (tr(x, y, (dia - 0.3) * 0.7)) aclara(x, y, hex('#f8e0a0'), 0.3); }
  else halo(51, 140, 26, hex('#3a4a8a'), 0.3, 0.15);
  const T1 = Q6 + 0.5, T2 = Q6 + 1.0, T3 = Q6 + 4.6;
  const llama = (t > T1 && t < T1 + 0.2) || (t > T2 && t < T2 + 0.2) || (t > T3 && t < T3 + 0.2);
  if (t > T3 + 0.7) arrodillado(EL.hefestionAM, 186, 152, t, hex('#a8302a'), { dir: -1, triste: true });
  else { R.actor(EL.hefestionAM, 184, 152, t, { dir: -1, sostiene: llama ? [180, 132] : false, triste: t > T2 + 0.4, habla: t > T2 + 0.4 && t < T2 + 1.2 && parla(t) }); sombra(191, 153, 7); }
  const bandeja = (x, y, comida) => { sombra(x, y + 2, 11, 0.45); rr(x - 11, y - 1, x + 11, y + 1, K); rr(x - 10, y - 1, x + 10, y, hex('#c8963a')); rr(x - 10, y - 1, x + 10, y - 1, hex('#e8c060'));
    if (comida) { R.disco(x - 5, y - 3, 3, hex('#c88a40')); ps(x - 6, y - 5, hex('#e8b060')); rr(x + 1, y - 5, x + 3, y - 2, hex('#a8682a')); ps(x + 2, y - 6, hex('#8a1a30')); rr(x + 6, y - 7, x + 8, y - 2, hex('#c86a2a')); ps(x + 7, y - 8, K); } };
  bandeja(30, 151, true);
  const TR = en('samarcanda', .919), vc = tramo(t, TR - 1.6, TR - 0.1), sale = tramo(t, TR + 0.5, Q7);
  const deja = t >= TR - 0.1, xs = ri(sale > 0 ? lerp(52, -24, ease(sale)) : lerp(-24, 52, ease(vc)));
  if (deja) bandeja(78, 151, true);
  if (vc > 0) { const r = R.actor(EL.artesanoAM, xs, 152, t, { dir: sale > 0 ? -1 : 1, anda: (vc > 0 && vc < 1) || (sale > 0 && sale < 1), sostiene: !deja, triste: deja }); sombra(xs + 7, 153, 7);
    if (!deja) { const [mx, my] = r.mano; bandeja(mx + 4, my + 1, true); } }
};

// ── 7 · el paso nevado del Hindu Kush ──
const senda7 = (x) => 104 + x * 0.16;
const q7 = (t) => {
  fijo('hindukush', () => {
    degradado(0, 319, [[0, hex('#5a7ab0')], [50, hex('#8aa8d0')], [100, hex('#c8d8e8')], [180, hex('#e0e8f0')]]);
    for (let x = 0; x < 320; x++) for (let y = 92; y < 134; y++) R.pset(x, y, mez(hex('#9aa8c0'), hex('#b8c4d8'), (y - 92) / 42 + (hh(x >> 1, y >> 1, 8) - 0.5) * 0.12));
    sierra(0, 319, 96, 60, 0.012, 2, hex('#7a88a8'), hex('#5e6a8a'), 0.55, hex('#f4f8ff'), (x) => x > 266 ? 52 : 0);
    for (let x = 196; x < 320; x++) for (let y = 104; y < 140; y++) { const v = (y - 104) / 36; R.pset(x, y, mez(hex('#c8d8a8'), hex('#5a8a3a'), v + (hh(x >> 1, y >> 1) - 0.5) * 0.2)); }
    for (let x = 196; x < 320; x++) { const y = 126 + ri(Math.sin(x * 0.06) * 3); ps(x, y, hex('#a8d8f0')); ps(x, y + 1, hex('#6aa8d0')); }
    for (let k = 0; k < 10; k++) { const x = 206 + k * 12, b = 118 + (k % 3) * 4; palmera(x, b, 7 + (k % 2) * 2, 0, k, hex('#5a4a2a'), hex('#2a5a2a'), hex('#4a8a3a')); }
    sierra(0, 210, 132, 34, 0.022, 6, hex('#8a90a8'), hex('#6a7090'), 0.5, hex('#ffffff'));
    for (let x = 0; x < 320; x++) { const top = ri(x < 200 ? 132 : 132 + (x - 200) * 0.1); for (let y = top; y < 180; y++) { let c = mez(hex('#eef4fc'), hex('#b8c8e0'), (y - top) / 50 + (hh(x >> 1, y >> 1, 3) - 0.5) * 0.12); if (hh(x, y, 4) > 0.97) c = hex('#ffffff'); R.pset(x, y, c); } }
    for (let x = 0; x < 320; x++) { const y = ri(senda7(x)); if (y < 180 && y > 100) for (let j = -1; j <= 1; j++) ps(x, y + j + 30, j ? hex('#a8b0c0') : hex('#8a90a0')); }
    for (const [x, y, w] of [[38, 172, 26], [10, 168, 14], [300, 174, 22]]) { for (let j = 0; j < 12; j++) for (let i = -w + j; i <= w - j; i++) ps(x + i, y - j, j > 9 ? hex('#ffffff') : i > 0 ? hex('#5a5a6a') : hex('#7a7a8a')); }
  });
  nubes(t, [[30, 40, 22, 1.4], [200, 30, 26, 2], [120, 64, 16, 1]], hex('#9aaac8'), hex('#dfe8f4'), hex('#ffffff'));
  for (let k = 0; k < 9; k++) { const x = ((k * 38 + (t - Q7) * 9) % 330) - 10, y = senda7(x) + 30, mula = k % 3 === 1;
    if (y > 178) continue;
    if (mula) { const X = ri(x), Y = ri(y); rr(X - 5, Y - 6, X + 4, Y - 3, hex('#6a5038')); rr(X - 4, Y - 9, X + 3, Y - 6, hex('#a8402a')); rr(X + 4, Y - 8, X + 6, Y - 5, hex('#6a5038')); ps(X + 6, Y - 9, hex('#4a3828')); for (const i of [-4, -2, 2, 3]) rr(X + i, Y - 2, X + i, Y, hex('#4a3828')); }
    else soldadito(x, y, t, { dir: 1, anda: true, capa: hex('#a8302a') });
    if (Math.sin(t * 2 + k) > 0.7) ps(x + 4, y - 14, hex('#ffffff')); }
  for (let k = 0; k < 60; k++) { const sx = (hh(k, 1) * 340 + t * 6 + Math.sin(t + k) * 4) % 340 - 10, sy = (hh(k, 2) * 200 + t * (14 + hh(k, 3) * 10)) % 190 - 10; if (libre(sx, sy)) ps(sx, sy, hex('#ffffff')); }
  const IN = en('poro', .101), sen = t > IN - 0.2;
  { const r = R.actor(EL.alejandroAM, 52, 160, t, { dir: 1, dedo: sen, habla: t > IN - 0.2 && t < IN + 1.2 && parla(t), sonrisa: t > IN + 1.2 }); sombra(59, 161, 7);
    R.linea(46, 161, 50, 132, hex('#6a4a2a')); R.linea(47, 161, 51, 132, hex('#8a6a3a')); }
  R.actor(EL.soldadoAM, 18, 166, t, { dir: 1, sostiene: true, sorpresa: t > IN + 0.4 }); sombra(25, 167, 7);
  if (Math.sin(t * 1.5) > 0.5) { ps(68, 136, hex('#ffffff')); ps(70, 135, hex('#e8f0ff')); }
  if (t > IN) { const u = (t - IN) % 2 / 2; ps(280 - u * 40, 74 + Math.sin(u * 9) * 2, K); ps(281 - u * 40, 73, K); ps(279 - u * 40, 73, K); }
};

// ── 8 · el Hidaspes: la muralla de elefantes ──
const q8 = (t) => {
  const o = { encuadre: 'hidaspes', camara: 'general' };
  T.india(R, t, o);
  const EX = en('poro', .367);
  for (let k = 0; k < 9; k++) { const x = 64 + k * 22 + (k % 2) * 4, y = 166 + (k % 2) * 8, ve = t > EX + k * 0.05; soldadito(x, y, t, { dir: 1, sarisa: true }); if (ve && k % 3 === 0 && t < EX + 1.2) ps(x + 2, y - 14, hex('#ffffff')); }
  { const v = tramo(t, Q8, EX - 0.2), x = lerp(-10, 54, ease(v)); jinetito(x, 160, t, { dir: 1, color: hex('#2a2228'), capa: hex('#a8302a'), cabeza: hex('#e0b440') }); }
  if (t > EX && t < EX + 1.4) R.bocadillo(150, 140, { icono: '!' });
  T.indiaDelante(R, t, o);
};

// ── 9 · después de la batalla: el arcoíris, el estandarte y Poro ──
const q9 = (t) => {
  fijo('trasbatalla', () => {
    degradado(0, 319, [[0, hex('#4a6a9a')], [40, hex('#8aa8c8')], [100, hex('#f0d8b0')]]);
    for (let x = 0; x < 320; x++) for (let y = 98; y < 110; y++) R.pset(x, y, mez(hex('#6a8a6a'), hex('#4a6a4a'), (y - 98) / 12 + (hh(x >> 1, y) - 0.5) * 0.2));
    for (let k = 0; k < 14; k++) { const x = 10 + k * 23, b = 102; palmera(x, b, 8 + (k % 3) * 2, 0, k, hex('#3a4a3a'), hex('#2a4a3a'), hex('#3a5a4a')); }
    for (let x = 0; x < 320; x++) for (let y = 110; y < 134; y++) { let c = mez(hex('#9ab0b8'), hex('#6a8a98'), (y - 110) / 24); if ((x * 3 + y * 11) % 29 === 0) c = hex('#e8f0f0'); R.pset(x, y, c); }
    for (let x = 0; x < 320; x++) { const top = 134 + ri(Math.sin(x * 0.04) * 2); for (let y = top; y < 180; y++) { let c = mez(hex('#7a8a4a'), hex('#5a6a34'), (y - top) / 46 + (hh(x >> 1, y >> 1, 4) - 0.5) * 0.16); if (hh(x, y, 5) > 0.965) c = hex('#a8b86a'); R.pset(x, y, c); } }
    for (const [x, y, w] of [[110, 150, 12], [230, 170, 16], [40, 172, 10]]) for (let j = 0; j < 3; j++) for (let i = -w + j * 2; i <= w - j * 2; i++) ps(x + i, y + j, j ? hex('#8aa8c0') : hex('#b8d0e0'));
  });
  { const cx = 210, cy = 150; const C = ['#e84a4a', '#f8a040', '#f8e060', '#6ac86a', '#4a8ae8', '#8a5ac8']; for (let k = 0; k < 6; k++) { const r = 120 - k * 2; for (let a = Math.PI * 1.04; a < Math.PI * 1.96; a += 0.004) { const x = cx + Math.cos(a) * r * 1.2, y = cy + Math.sin(a) * r; if (y < 98 && libre(x, y) && tr(ri(x), ri(y), 0.6)) aclara(x, y, hex(C[k]), 0.55); } } }
  nubes(t, [[20, 30, 26, 2], [170, 46, 18, 3]], hex('#8a9ab8'), hex('#d8e0f0'), hex('#ffffff'));
  for (let k = 0; k < 8; k++) { const u = (t * 0.6 + k / 8) % 1; ps(ri(20 + k * 38 + u * 10), 120 + ri(Math.sin(k) * 6), tr(k, 3, 1 - u) ? hex('#ffffff') : hex('#c8d8e0')); }
  elefante(62, 140, t, { dir: 1, s: 1.3, bebe: true, manta: hex('#2a7a4a') });
  for (let k = 0; k < 3; k++) { const u = (t * 1.2 + k / 3) % 1; R.anillo(ri(104 + k * 2), 141, ri(1 + u * 4), hex('#c8d8e0')); }
  const alza = tramo(t, Q9, Q9 + 0.8);
  { const r = R.actor(EL.soldadoAM, 128, 160, t, { dir: 1, sostiene: [146, ri(150 - alza * 14)], sonrisa: alza > 0.5 }); sombra(135, 161, 7); const [mx, my] = r.mano; estandarte(mx, my, t, { largo: ri(12 + alza * 14) }); }
  R.actor(EL.soldadoAM, 166, 170, t, { dir: 1, brazos: t > Q9 + 0.5 && t < Q9 + 2.2, sonrisa: true, salto: t > Q9 + 0.5 && t < Q9 + 2.2 }); sombra(173, 171, 7);
  const BR = en('poro', .481), vp = tramo(t, BR - 1.2, BR + 1.4), xp = ri(lerp(338, 236, ease(vp)));
  if (vp > 0) { R.actor(EL.soldadoAM, xp - 26, 168, t, { dir: -1, anda: vp < 1 }); sombra(xp - 19, 169, 7);
    const r = R.actor(EL.poroAM, xp, 168, t, { dir: -1, anda: vp < 1, triste: true }); sombra(xp + 7, 169, 8); venda(r, -1);
    R.actor(EL.soldadoAM, xp + 26, 168, t, { dir: -1, anda: vp < 1 }); sombra(xp + 33, 169, 7); }
};

// ── 10 · Alejandro y Poro: «como un rey» ──
const q10 = (t) => {
  const o = { encuadre: 'hidaspes', camara: 'cerca' };
  T.india(R, t, o);
  const PR = en('poro', .62), RES = en('poro', .696), REY = en('poro', .722), MANO = en('poro', .762);
  R.actor(EL.hefestionAM, 92, 154, t, { dir: 1, quieto: true, sorpresa: t > REY && t < REY + 0.6, sonrisa: t > MANO }); sombra(99, 155, 7);
  R.actor(EL.alejandroAM, 146, 154, t, { dir: 1, habla: t > Q10 + 0.2 && t < PR + 0.6 && parla(t), sorpresa: t > REY && t < REY + 0.5, sonrisa: t > REY + 0.5, sostiene: t > MANO ? [174, 140] : false }); sombra(153, 155, 7);
  const r = R.actor(EL.poroAM, 198, 154, t, { dir: -1, quieto: t < RES, habla: t > RES && t < REY + 0.8 && parla(t, 2), enfado: t > RES - 0.2 && t < REY + 0.8, sonrisa: t > MANO + 0.5 }); sombra(205, 155, 8); venda(r, -1);
  if (t > PR && t < RES) R.bocadillo(150, 112, { icono: '?' });
  if (t > REY && t < REY + 1.3) R.bocadillo(206, 108, { icono: 'corona' });
  T.indiaDelante(R, t, o);
};

// ── 11 · la puerta de la ciudad de Poro: la corona y la alianza ──
const q11 = (t) => {
  fijo('torana', () => {
    degradado(0, 319, [[0, hex('#3a6ab0')], [60, hex('#8ab0d8')], [100, hex('#f0d0a0')]]);
    for (let x = 0; x < 320; x++) for (let y = 86; y < 132; y++) { let c = (y - 86) % 6 === 0 || (x + ((y - 86) / 6 | 0) * 5) % 12 === 0 ? hex('#a86a40') : y < 90 ? hex('#e0a868') : hex('#c8885a'); if (hh(x, y, 7) > 0.94) c = mez(c, K, 0.2); R.pset(x, y, c); }
    for (let x = 0; x < 320; x += 8) rr(x, 80, x + 4, 85, hex('#c8885a'));
    for (const [x, w, h] of [[30, 16, 14], [240, 20, 18], [280, 14, 12]]) { R.disco(x, 80 - h, ri(w / 2), hex('#f0e0c0')); rr(x - ri(w / 2), 80 - h, x + ri(w / 2), 80, hex('#e8d0a8')); ps(x, 80 - h - ri(w / 2) - 1, hex('#e0b440')); }
    for (let x = 0; x < 320; x++) for (let y = 132; y < 180; y++) { let c = mez(hex('#d8b080'), hex('#b88a5a'), (y - 132) / 48 + (hh(x >> 1, y >> 1, 2) - 0.5) * 0.14); if ((x >> 4) + (y >> 3) & 1 && y > 150) c = mez(c, hex('#c89a6a'), 0.4); R.pset(x, y, c); }
    for (const px of [118, 194]) { rr(px, 60, px + 9, 150, hex('#c87a4a')); rr(px, 60, px + 2, 150, hex('#e09a68')); rr(px + 8, 60, px + 9, 150, hex('#8a5030')); for (let y = 66; y < 146; y += 10) { rr(px + 2, y, px + 7, y + 6, hex('#a8603a')); ps(px + 4, y + 3, hex('#f0c090')); } rr(px - 2, 148, px + 11, 152, hex('#8a5030')); }
    for (const [y, x0, x1] of [[50, 100, 222], [62, 106, 216], [74, 110, 212]]) { for (let x = x0; x <= x1; x++) { const cy = y + ri(Math.sin((x - x0) / (x1 - x0) * Math.PI) * -2); rr(x, cy, x, cy + 5, (x + y) % 7 === 0 ? hex('#a8603a') : hex('#d88a58')); ps(x, cy, hex('#f0b080')); ps(x, cy + 5, hex('#8a5030')); } for (const xe of [x0, x1]) R.anillo(xe, y + 2, 3, hex('#8a5030')); }
    for (const [x, y] of [[130, 56], [150, 56], [170, 56], [190, 56], [140, 68], [160, 68], [180, 68]]) { rr(x, y - 1, x + 6, y + 2, hex('#8a8090')); ps(x + 6, y + 3, hex('#8a8090')); ps(x + 1, y - 2, K); }
    for (let y = 30; y < 150; y++) { const w = y < 100 ? 0 : 3; rr(18 - w, y, 24 + w, y, y > 100 ? hex('#6a4a2e') : BL); }
    for (let j = -30; j <= 30; j++) for (let i = -40; i <= 40; i++) if ((i / 40) ** 2 + (j / 30) ** 2 < 1 && hh(i >> 1, j >> 1, 3) > 0.12) ps(22 + i, 70 + j, (i + j) % 5 === 0 ? hex('#6aa84a') : j > 10 ? hex('#2a5a2a') : hex('#3a7a3a'));
    for (let k = 0; k < 6; k++) { const x = 4 + k * 7; R.linea(x, 90, x + 1, 150, hex('#5a4024')); }
    for (let x = 0; x < 320; x++) for (let y = 30; y < 150; y++) if (pg(x, y) === BL) R.pset(x, y, hex('#8ab0d8'));
  });
  nubes(t, [[60, 30, 22, 1.5], [220, 50, 18, 2]], hex('#a8b8d0'), hex('#f0f0f8'), hex('#ffffff'));
  for (let k = 0; k < 14; k++) { const x = 40 + k * 18 + (k % 2) * 3, y = 86, cele = t > en('poro', .963); paisano(x, y, t, k, { dir: k % 2 ? -1 : 1 }); if (cele && Math.sin(t * 9 + k) > 0) ps(x + 2, y - 15, hex('#f0d8b0')); }
  { const mx = 206 + ri(Math.sin(t * 0.7) * 3), my = 49; rr(mx, my - 6, mx + 4, my - 1, hex('#8a5a34')); R.disco(mx + 5, my - 7, 2, hex('#8a5a34')); ps(mx + 6, my - 7, hex('#e8c8a0')); ps(mx + 6, my - 8, K);
    for (let i = 0; i < 8; i++) ps(mx - 1 - ri(Math.sin(t * 3 + i * 0.4) * i * 0.4), my + i, hex('#6a4024')); if (Math.sin(t * 4) > 0.3) ps(mx + 7, my - 9, hex('#8a5a34')); }
  { const px = 44, py = 168, ab = ease(tramo(t, Q11 + 0.3, Q11 + 1.6)); if (ab > 0) for (let k = 0; k < 13; k++) { const a = Math.PI * (1.05 + k / 12 * 0.9), L = 22 * ab; for (let dd = 4; dd < L; dd++) ps(px + Math.cos(a) * dd, py - 8 + Math.sin(a) * dd, dd > L - 3 ? hex('#2a8a7a') : hex('#3a7a3a')); const ex = px + Math.cos(a) * (L - 2), ey = py - 8 + Math.sin(a) * (L - 2); if (ab > 0.9) { ps(ex, ey, hex('#e0b440')); ps(ex + 1, ey, hex('#2a4aa8')); } }
    else for (let k = 0; k < 14; k++) ps(px - 4 - k, py - 6 + k * 0.2, hex('#2a7a5a'));
    R.disco(px, py - 6, 5, hex('#2a5ab0')); R.disco(px + 4, py - 13, 2, hex('#2a5ab0')); rr(px + 3, py - 12, px + 4, py - 7, hex('#2a5ab0')); ps(px + 6, py - 13, hex('#e0b440')); ps(px + 4, py - 14, K); ps(px + 4, py - 16, hex('#2a5ab0')); ps(px + 3, py - 17, hex('#2a5ab0'));
    R.linea(px - 1, py - 1, px - 1, py + 1, hex('#8a6a3a')); R.linea(px + 2, py - 1, px + 2, py + 1, hex('#8a6a3a')); sombra(px, py + 2, 8, 0.35); }
  const DA = en('poro', .876), ALI = en('poro', .963), arco = tramo(t, DA, DA + 0.7), junta = tramo(t, ALI - 0.5, ALI);
  const xa = ri(126 + junta * 12), xp = ri(178 - junta * 6);
  const ra = R.actor(EL.alejandroAM, xa, 168, t, { dir: 1, sostiene: arco < 0.05 ? true : junta > 0 ? [xa + 24, 152] : false, sonrisa: true, habla: t > DA - 0.3 && t < DA + 0.6 && parla(t) }); sombra(xa + 7, 169, 7);
  const rp = R.actor(EL.poroAM, xp, 168, t, { dir: -1, sorpresa: arco > 0 && arco < 1, sonrisa: arco >= 1, sostiene: junta > 0 ? [xp - 10, 152] : false }); sombra(xp + 7, 169, 8); venda(rp, -1);
  { const [ax, ay] = ra.mano, [hx, hy] = rp.cabeza, x = lerp(ax, hx, ease(arco)), y = lerp(ay - 3, hy - 2, ease(arco)) - Math.sin(arco * Math.PI) * 16; corona(x, y); if (arco > 0.9 && arco < 1) for (let k = 0; k < 6; k++) ps(hx + Math.cos(k + t * 6) * 8, hy - 4 + Math.sin(k + t * 6) * 5, hex('#fff0a0')); }
  { const su = tramo(t, DA + 0.6, DA + 1.6); estandarte(160, ri(44 - su * 0), t, { tipo: 'india', largo: ri(4 + su * 18), ancho: 12 }); }
  if (t > ALI) for (let k = 0; k < 14; k++) { const u = ((t - ALI) * 0.5 + hh(k, 1)) % 1; ps(100 + hh(k, 2) * 140 + Math.sin(t * 2 + k) * 4, 30 + u * 140, k % 2 ? hex('#f86a8a') : hex('#f8c040')); }
};

const efectos = [
  [1.6, 'viento', { dur: 3 }], [en('samarcanda', .11), 'publico', { dur: 2 }],
  [Q2 + 0.2, 'pasos', { dur: 1.3 }], [VISTE - 0.3, 'whoosh'], [VISTE + 0.05, 'brillo'], [ARRO, 'papel'],
  [Q3 + 0.5, 'gluglu', { dur: 1.8 }], [REBOSA + 0.1, 'chof'],
  [Q4 + 0.1, 'pasos', { dur: 1.4 }], [SALVA, 'toc'], [SALVA + 0.7, 'whoosh'],
  [Q5 + 0.1, 'whoosh'], [DELANTE, 'publico', { dur: 1.4 }], [SEPONE + 0.6, 'golpecito'],
  [Q6 + 0.5, 'toc'], [Q6 + 1.0, 'toc'], [Q6 + 2.4, 'viento', { dur: 2 }], [en('samarcanda', .919) - 0.1, 'golpecito'], [Q6 + 4.6, 'toc'],
  [Q7 + 0.1, 'viento', { dur: 4 }], [en('poro', .101), 'whoosh'],
  [Q8, 'lluvia', { dur: 5 }], [en('poro', .367), 'trueno'],
  [Q9 + 0.3, 'rafaga'], [Q9 + 0.8, 'publico', { dur: 1.6 }], [en('poro', .47), 'pasos', { dur: 2 }],
  [en('poro', .62), 'pop'], [en('poro', .722), 'pop'], [en('poro', .762), 'brillo'],
  [Q11 + 0.3, 'pajaros', { dur: 2 }], [en('poro', .876) + 0.6, 'brillo'], [en('poro', .963), 'palmada'], [en('poro', .963) + 0.2, 'publico', { dur: 1.6 }],
];
const año = (t) => t >= Q4 && t < Q5 ? -334 : t >= Q7 ? -326 : -328;
T.rodar(E, R, [[0, q1], [Q2, q2], [Q3, q3], [Q4, q4], [Q5, q5], [Q6, q6], [Q7, q7], [Q8, q8], [Q9, q9], [Q10, q10], [Q11, q11]], { efectos, cartela: '328', año });
''')
