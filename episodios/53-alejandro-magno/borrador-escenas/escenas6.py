import re

E = {}

# Las marcas de la voz inglesa real (marcas-ep53.json): [marca, inicio, fin] de cada frase. En el cuerpo, W(s) es un
# instante en segundos de la escena (sacado de los tiempos de cada palabra de linea.json) y se escribe como
# en('marca', fracción) de la frase que lo contiene (o de la siguiente, si cae en el hueco entre dos).
MARCAS = {
    'am-hifasis': [('bucefalo', 0.2, 19.258), ('hifasis', 19.658, 52.757), ('gedrosia', 53.157, 82.525)],
    'am-hefestion': [('ecbatana', 1.5, 28.86), ('babilonia', 29.26, 64.924)],
}


def _w(sid, s):
    L = MARCAS[sid]
    k, a, b = L[-1]
    for m in L:
        if s <= m[2]:
            k, a, b = m
            break
    return f"en('{k}', {(s - a) / (b - a):.4f})"


def _conv(sid, codigo):
    return re.sub(r'\bW\(([0-9.]+)\)', lambda m: _w(sid, float(m.group(1))), codigo)


# piezas comunes (copiadas de escenas5.py, las del grupo de am-luna y am-oriente: cielos tramados, nubes de tres tonos,
# sierras, palmeras, soldados pequeños, hogueras, humo, halos, estandartes, arrodillado)
COMUN5 = r'''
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

# piezas propias de am-hifasis y am-hefestion
MIS = r'''
// ── piezas de las dos escenas ──
const ROPA_AL = hex('#6a2a7a');
// tiñe toda la imagen (o una franja) hacia col con fuerza a (una pasada)
const tintar = (col, a, y0 = 0, y1 = 179) => { if (a <= 0.004) return; for (let y = y0; y <= y1; y++) for (let x = 0; x < 320; x++) R.pset(x, y, mez(R.pget(x, y), col, a)); };
// el recuerdo en sepia: la luminancia llevada a una rampa sepia, mezclada con a; y la viñeta de los bordes
const SEP0 = hex('#2a1a10'), SEP1 = hex('#f8e8c0');
const sepia = (a = 0.7) => { for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const c = R.pget(x, y), l = ((c & 255) + ((c >>> 8) & 255) + ((c >>> 16) & 255)) / 765; R.pset(x, y, mez(c, mez(SEP0, SEP1, Math.min(1, l * 1.12)), a)); } };
const vineta = (a = 1) => { for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const dx = (x - 160) / 160, dy = (y - 90) / 90, d = dx * dx + dy * dy; if (d > 0.62) R.pset(x, y, mez(R.pget(x, y), K, Math.min(0.55, (d - 0.62) * 0.9 * a))); } };
// cúmulo de tres tonos, alargado (sombra abajo, cuerpo, luz arriba a la izquierda)
const CUM = [[-0.42, 0.05, 0.15], [-0.22, -0.05, 0.22], [0.02, -0.1, 0.27], [0.27, -0.03, 0.21], [0.46, 0.06, 0.13]];
const cumulo = (cx, cy, w, cs, cb, cc) => { for (const [dx, dy, r] of CUM) R.disco(ri(cx + dx * w), ri(cy + dy * w + 2), Math.max(1, ri(r * w)), cs);
  for (const [dx, dy, r] of CUM) R.disco(ri(cx + dx * w), ri(cy + dy * w), Math.max(1, ri(r * w * 0.9)), cb);
  for (const [dx, dy, r] of CUM) if (r * w > 3) R.disco(ri(cx + dx * w - r * w * 0.25), ri(cy + dy * w - r * w * 0.3), Math.max(1, ri(r * w * 0.5)), cc); };
const nubesC = (t, L, cs, cb, cc) => { for (const [x, y, w, v] of L) cumulo(((x + t * v) % 440 + 440) % 440 - 60, y, w, cs, cb, cc); };
// cirros: hebras finas que pasan despacio (tramadas), fuera de la barra y de la zona de Atom
const cirros = (t, L, c, a = 0.5) => { for (const [x0, y0, len, v] of L) { const x = ((x0 + t * v) % 420 + 420) % 420 - 60; for (let i = 0; i < len; i++) { const px = ri(x + i), py = ri(y0 + Math.sin(i * 0.15 + x0) * 1.2); if (px < 0 || px > 319 || !libre(px, py) || !tr(px, py, 0.7 - Math.abs(i / len - 0.5))) continue; aclara(px, py, c, a); } } };
// destello de cuatro puntas
const estrella = (x, y, b, c = hex('#fff4c0')) => { const X = ri(x), Y = ri(y), L = 1 + ri(b * 2.5); ps(X, Y, BL); for (let k = 1; k <= L; k++) { const a = 1 - k / (L + 1); aclara(X + k, Y, c, a); aclara(X - k, Y, c, a); aclara(X, Y + k, c, a); aclara(X, Y - k, c, a); } };
// cordillera rellena hasta abajo: top(x) da la cumbre; ld = 1 si la luz viene de la derecha; vetas; nieve opcional
const cordillera = (top, cA, cB, cL, cS, sem, ld = 1, nieve = 0, cN = hex('#f4f6fa'), cNs = hex('#b8c4d8')) => { for (let x = 0; x < 320; x++) { const y0 = ri(top(x)), pd = (top(x + 1) - top(x - 1)) * ld; for (let y = Math.max(0, y0); y < 180; y++) { const d = y - y0; let c = mez(cA, cB, Math.min(1, d / 40) + (hh(x >> 2, y >> 1, sem) - 0.5) * 0.2); c = pd < 0 ? mez(c, cS, Math.min(0.5, -pd * 0.35)) : mez(c, cL, Math.min(0.3, pd * 0.25)); if ((y + ri(Math.sin(x * 0.05 + sem) * 4 + x * 0.12)) % 9 === 0 && hh(x >> 3, y, sem + 1) > 0.3) c = mez(c, cS, 0.3); if (nieve && d < nieve * (0.75 + 0.35 * Math.sin(x * 0.13 + sem) + 0.25 * hh(x >> 1, 0, sem + 2)) && hh(x >> 1, y, sem + 3) < 0.93) c = mez(cN, cNs, Math.min(1, Math.max(0, -pd * 0.6))); if (d === 0) c = mez(c, cL, 0.5); R.pset(x, y, c); } } };
// la lluvia: trazos inclinados que caen, fuera de la barra del año y de la zona de Atom
const lluvia = (t, n, c, y0 = 0, y1 = 179, sem = 0, L = 7, vel = 1.5, inc = 0.3, xa = 0, xb = 319, a = 0.5) => {
  for (let k = 0; k < n; k++) { const u = (t * vel * (0.8 + hh(k, 3, sem) * 0.4) + hh(k, 2, sem)) % 1, yy = y0 + u * (y1 - y0 + L), xx = xa + hh(k, 1, sem) * (xb - xa + 50) - (yy - y0) * inc;
    for (let j = 0; j < L; j++) { const px = ri(xx + j * inc), py = ri(yy - j); if (px < xa || px > xb || py < y0 || py > y1 || !libre(px, py)) continue; aclara(px, py, c, a); } } };
const salpica = (t, n, y0, y1, c, sem = 0, xa = 0, xb = 319) => { for (let k = 0; k < n; k++) { const f = t * 2.4 + hh(k, 5, sem), ci = Math.floor(f), u = f - ci; if (u > 0.3) continue;
  const x = ri(xa + hh(k, ci, sem + 1) * (xb - xa)), y = ri(y0 + hh(k, ci, sem + 2) * (y1 - y0)), r = u < 0.15 ? 1 : 2; aclara(x - r, y - 1, c, 0.6); aclara(x + r, y - 1, c, 0.6); if (r === 1) aclara(x, y - 2, c, 0.6); else { aclara(x - 1, y, c, 0.4); aclara(x + 1, y, c, 0.4); } } };
// pájaros que cruzan: [x0, y0, velocidad, k]
const pajaro = (x, y, t, c, k = 0) => { const a = Math.sin(t * 9 + k * 1.7) > 0 ? 1 : 0; ps(x, y, c); ps(x - 1, y - 1 + a, c); ps(x + 1, y - 1 + a, c); ps(x - 2, y - 1 - a + a, c); ps(x + 2, y - 1, c); if (a) { ps(x - 2, y, c); ps(x + 2, y, c); } };
const pajaros = (t, L, c) => { for (const [x0, y0, v, k] of L) { const x = ((x0 + t * v) % 380 + 380) % 380 - 30, y = y0 + Math.sin(t * 0.8 + k) * 2; if (libre(x, y) && libre(x + 3, y - 2) && libre(x - 3, y - 2)) pajaro(ri(x), ri(y), t, c, k); } };
// cañas y juncos que se mecen (delante, en las esquinas)
const canas = (xa, xb, base, alto, t, sem = 0, c1 = hex('#3a5a24'), c2 = hex('#5a7a30'), cE = hex('#6a4a2a')) => { const n = ri((xb - xa) / 2.5);
  for (let k = 0; k < n; k++) { const x0 = xa + hh(k, 1, sem) * (xb - xa), hgt = alto * (0.45 + hh(k, 2, sem) * 0.55), sw = Math.sin(t * 1.6 + k * 0.7 + sem) * 2.5;
    for (let j = 0; j < hgt; j++) { const u = j / hgt; ps(x0 + sw * u * u, base - j, u > 0.7 ? c2 : c1); if (j < hgt * 0.5 && k % 3 === 0) ps(x0 + sw * u * u + 1, base - j, c1); }
    if (hh(k, 3, sem) > 0.6) { const tx = x0 + sw, ty = base - hgt; for (let j = 0; j < 5; j++) { ps(tx, ty + j, cE); ps(tx + 1, ty + j, mez(cE, K, 0.3)); } } } };
// una pradera: degradado tramado con briznas y motas (en fijo)
const pasto = (x0, y0, x1, y1, c0, c1, c2, sem = 0) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const u = (y - y0) / Math.max(1, y1 - y0), n = hh(x >> 1, y, sem); let c = mez(c0, c1, u + (n - 0.5) * 0.3); if (hh(x, y >> 1, sem + 1) > 0.88) c = mez(c, c2, 0.6); R.pset(x, y, c); }
  const N = ri((x1 - x0) * (y1 - y0) / 34); for (let k = 0; k < N; k++) { const x = x0 + hh(k, 1, sem + 5) * (x1 - x0), y = y0 + 3 + hh(k, 2, sem + 5) * (y1 - y0 - 3), L = 2 + ri(hh(k, 3, sem + 5) * 3 * (0.5 + (y - y0) / (y1 - y0)));
    for (let j = 0; j < L; j++) ps(x + (j > 1 ? (k % 2 ? 1 : -1) : 0), y - j, j === L - 1 ? c2 : mez(c1, K, 0.12)); } };
// arena con ondas de viento (en fijo)
const arena = (x0, y0, x1, y1, cA, cB, cL, cS, sem = 0) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const u = (y - y0) / Math.max(1, y1 - y0); let c = mez(cA, cB, u + (hh(x >> 2, y >> 1, sem) - 0.5) * 0.15);
  const o = Math.sin(x * 0.16 + y * 1.1 + Math.sin(x * 0.03 + sem) * 3); if (o > 0.86) c = mez(c, cL, 0.6); else if (o < -0.9) c = mez(c, cS, 0.35); if (hh(x, y, sem + 3) > 0.97) c = cS; R.pset(x, y, c); } };
// el color de un sillar (juntas, luz arriba y a la izquierda, manchas)
const sillar = (x, y, c, cS, cL, w = 10, hgt = 6, sem = 0) => { const f = Math.floor(y / hgt), off = f % 2 ? w >> 1 : 0, bx = Math.floor((x + off) / w), jx = (x + off) % w, jy = y % hgt;
  return jx === 0 || jy === 0 ? cS : jy === 1 || jx === 1 ? cL : mez(c, hh(bx, f, sem) > 0.5 ? cL : cS, 0.12 + hh(x >> 1, y >> 1, sem) * 0.12); };
const muro = (x0, y0, x1, y1, c, cS, cL, w = 10, hgt = 6, sem = 0) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, sillar(x, y, c, cS, cL, w, hgt, sem)); };
// un escudo redondo de bronce (de frente) o tumbado en el suelo (plano)
const escudo = (x, y, plano = false) => { const B = hex('#c8963e'), BS = hex('#8a6024'), BL2 = hex('#f0d080'), X = ri(x), Y = ri(y);
  if (plano) { sombra(X, Y + 1, 6, 0.35); for (let j = -2; j <= 1; j++) for (let i = -6; i <= 6; i++) if ((i / 6.5) ** 2 + (j / 2.4) ** 2 <= 1) ps(X + i, Y + j, j < 0 ? (i < -2 ? BL2 : B) : BS); ps(X, Y - 1, hex('#a8302a')); ps(X + 1, Y - 1, hex('#a8302a')); return; }
  R.disco(X, Y, 5, K); R.disco(X, Y, 4, BS); R.disco(X - 1, Y - 1, 3, B); R.disco(X, Y, 1, hex('#a8302a')); ps(X - 2, Y - 3, BL2); ps(X - 3, Y - 2, BL2); };
// el casco de bronce: (x, y) el centro de la boca; o.agua 0–1; o.gira (radianes: negativo vuelca hacia la izquierda)
const casco = (x, y, o = {}) => { const B = hex('#c8963e'), BS = hex('#8a6024'), BL2 = hex('#f4d888'), a = o.gira ?? 0, ca = Math.cos(a), sa = Math.sin(a);
  const P = (i, j) => [x + i * ca - j * sa, y + i * sa + j * ca];
  for (let j = -0.5; j <= 5; j += 0.5) for (let i = -6; i <= 6; i += 0.5) { if (j > 0 && (i / 6) ** 2 + (j / 5) ** 2 > 1) continue; const [px, py] = P(i, j); ps(px, py, j <= 0 ? BL2 : j > 3 ? BS : i < -2.5 ? BL2 : B); }
  for (let i = -6.5; i <= 6.5; i += 0.5) { const [px, py] = P(i, -0.5); ps(px, py, K); }
  for (let j = 1; j <= 4; j++) { const [px, py] = P(-7, j * 0.5); ps(px, py, hex('#a8302a')); }
  if ((o.agua ?? 0) > 0.05 && Math.abs(a) < 0.9) for (let i = -5; i <= 5; i++) { const [px, py] = P(i, 0); ps(px, py, Math.abs(i) < 2 ? hex('#c8e8f8') : hex('#5a9ac8')); } };
// un número que sube y se desvanece en dorado (u 0–1 de entrada; s salida)
const numeroSube = (txt, x, y, u, s = 0, tam = 16) => { if (u <= 0 || s >= 1) return; if (s > 0 && (Math.floor(s * 12) % 2)) return; R.numero(txt, ri(x), ri(y - u * 6), { tam, centro: true }); };
// un actor arrodillado o sentado con la mano por delante de lo que tiene detrás (se repinta solo el trozo de la caja)
const manoEncima = (def, x, suelo, t, o, caja) => { R.recorte(caja); R.actor(def, x, suelo + 5, t, { quieto: true, ...o }); R.recorte(null); };
// BUCÉFALO VIEJO, TUMBADO, de perfil (x: el centro del cuerpo; suelo: el vientre en la hierba, con su sombra): pelo negro
// con canas, la estrella blanca en la frente y el hocico gris de viejo; o.alza 0 (la cabeza apoyada) – 1 (alzada);
// o.ojos false: cerrados; o.lento: respira más despacio. Devuelve { frente, crin }.
const bucefalo = (x, suelo, t, o = {}) => {
  const d = o.dir ?? 1, X = (i) => x + d * i, al = cl(o.alza ?? 0), rs = Math.sin(t * (o.lento ? 0.9 : 1.6));
  const N = hex('#2c2632'), NL = hex('#4a4458'), NB = hex('#6a6478'), NS = hex('#17131c'), GR = hex('#aaa6b2'), MU = hex('#8a8490'), ES = hex('#f4f0e4');
  sombra(ri(x), suelo + 1, 24, 0.45);
  for (let k = 0; k < 13; k++) { const xx = X(-16 - k * 0.9), yy = suelo - 5 + k * 0.4 + Math.sin(t * 1.1 + k * 0.6) * 0.5 * k / 13; ps(xx, yy, k % 3 === 2 ? GR : NS); ps(xx, yy + 1, NS); if (k > 3) ps(xx, yy - 1, N); }
  R.linea(ri(X(-8)), suelo - 2, ri(X(4)), suelo - 1, NS); R.linea(ri(X(-8)), suelo - 3, ri(X(3)), suelo - 2, N); ps(X(4), suelo - 1, MU); ps(X(5), suelo - 1, MU); ps(X(5), suelo - 2, hex('#5a5048'));
  const cy = suelo - 7, rx = 16, ry = 6.4 + rs * 0.35;
  for (let j = -8; j <= 7; j++) for (let i = -17; i <= 17; i++) { const u = i / rx, v = j / ry; if (u * u + v * v > 1) continue; let c = v < -0.6 ? NL : v > 0.45 ? NS : N; if (v < -0.82 && Math.abs(u) < 0.6) c = NB; if (hh(i, j, 3) > 0.88 && v < 0.4) c = mez(c, GR, 0.3); R.pset(ri(X(i)), ri(cy + j), c); }
  for (let j = -9; j <= 5; j++) for (let i = -6; i <= 6; i++) { if (i * i + j * j > 36) continue; R.pset(ri(X(-9 + i)), ri(cy - 1 + j * 0.9), j < -4 ? NL : j > 2 ? NS : N); }
  for (const k of [9, 14]) { R.linea(ri(X(k)), suelo - 3, ri(X(k + 4)), suelo - 1, NS); ps(X(k + 4), suelo, MU); ps(X(k + 5), suelo, MU); }
  const S = [X(11), suelo - 10], Hb = [lerp(X(20), X(17), al), lerp(suelo - 5, suelo - 21, al)];
  for (let k = 0; k <= 10; k++) { const u = k / 10, px = lerp(S[0], Hb[0], u), py = lerp(S[1], Hb[1], u), r = 3.8 - u; R.disco(ri(px), ri(py), Math.max(1, ri(r)), N); ps(px, py - r + 1, NL); }
  for (let k = 0; k <= 10; k++) { const u = k / 10, px = lerp(S[0], Hb[0], u) - d, py = lerp(S[1], Hb[1], u) - 3.4 + u * 0.6 + Math.sin(t * 1.3 + k) * 0.3; ps(px, py, k % 3 === 0 ? GR : NS); ps(px - d, py + 1, NS); ps(px, py - 1, k % 4 === 1 ? GR : NS); }
  const ax = d * lerp(0.98, 0.62, al), ay = lerp(0.2, 0.78, al), L = 11, n = [d * ay, -d * ax];
  const Q = (k, m) => [Hb[0] + ax * k + n[0] * m, Hb[1] + ay * k + n[1] * m];
  for (let k = 0; k <= L; k++) { const [px, py] = Q(k, 0), r = k < 3 ? 3 : 2.4 - k * 0.05; R.disco(ri(px), ri(py), Math.max(1, ri(r)), k > L - 4 ? MU : N); }
  for (let k = 1; k < L - 3; k++) ps(...Q(k, 2.2), NL);
  { const tw = Math.sin(t * 1.7) > 0.8 ? 0.6 : 0; ps(...Q(-0.5 + tw, 3.5), N); ps(...Q(-0.5 + tw, 4.5), NL); ps(...Q(0.6, 3.6), N); }
  const [ex, ey] = Q(2.6, 1.3); if (o.ojos !== false) { ps(ex, ey, hex('#0c0a10')); ps(ex + d * 0, ey - 1, NB); } else { ps(ex, ey, NB); ps(ex - d, ey, NB); }
  ps(...Q(4, 2.4), ES); ps(...Q(4.6, 2.2), ES); ps(...Q(1.4, 3.2), GR); ps(...Q(1, 2.6), GR);
  ps(...Q(L - 0.4, 0.4), NS); ps(...Q(L - 1.4, -1.6), hex('#5a5260'));
  return { frente: Q(4, 2), crin: [lerp(S[0], Hb[0], 0.75) - d, lerp(S[1], Hb[1], 0.75) - 3] };
};
// la garza blanca en el agua (pica de vez en cuando)
const garza = (x, y, t) => { const W2 = hex('#f4eee8'), S2 = hex('#c8bcc0'), A = hex('#e0a040'), pica = Math.sin(t * 0.7) > 0.8;
  R.linea(x, y, x, y - 6, hex('#5a4a3a')); R.linea(x + 2, y, x + 2, y - 6, hex('#5a4a3a'));
  for (let i = -3; i <= 4; i++) { ps(x + i, y - 7, S2); ps(x + i, y - 8, W2); if (i > -2) ps(x + i, y - 9, W2); }
  if (pica) { R.linea(x + 4, y - 8, x + 7, y - 3, W2); R.linea(x + 7, y - 3, x + 10, y, A); }
  else { R.linea(x + 4, y - 9, x + 4, y - 14, W2); ps(x + 5, y - 15, W2); ps(x + 4, y - 15, W2); R.linea(x + 6, y - 15, x + 9, y - 14, A); ps(x + 5, y - 15, K); }
  for (let i = -2; i <= 3; i++) if (Math.sin(t * 4 + i) > 0) aclara(x + i, y + 2, W2, 0.35); };
// la cabecita de caballo (el sello de Bucéfala), 6 × 6, mirando a la izquierda
const CABE = ['..#.#.', '.####.', '#####.', '##.###', '.#####', '...###'];
const cabecita = (x, y, c, cL) => { for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) if (CABE[j][i] === '#') ps(x + i - 3, y + j - 3, c); if (cL) ps(x - 1, y, cL); };
// la cabeza de caballo en relieve de piedra (12 × 10, mirando a la izquierda): s escala
const RELIEVE = ['.....#..#...', '.....##.##..', '....#######.', '...###.####.', '..#########.', '.##########.', '###.#######.', '###..#######', '.#....######', '.......#####'];
const relieve = (x0, y0, s, c, cL, cS) => { const at = (i, j) => j >= 0 && j < 10 && i >= 0 && i < 12 && RELIEVE[j][i] === '#';
  for (let j = 0; j < 10; j++) for (let i = 0; i < 12; i++) if (at(i, j)) { const col = !at(i - 1, j) || !at(i, j - 1) ? cL : !at(i + 1, j) || !at(i, j + 1) ? cS : c; for (let a = 0; a < s; a++) for (let b = 0; b < s; b++) ps(x0 + i * s + a, y0 + j * s + b, col); } };
'''

E['am-hifasis'] = ('Bucéfalo, el Hífasis y Gedrosia', '''// AM-HIFASIS (frases 26–28), 326 a. C. (barra en negativo; 325 desde el desierto). Sin cartela. Dieciséis planos:
// 1. fondo local: la orilla del Hidaspes al atardecer; Bucéfalo, viejo, tumbado en la hierba; Alejandro llega andando y
//    se arrodilla junto a su cabeza; en «dies» el caballo baja la cabeza despacio y cierra los ojos; un soldado espera;
// 2. fondo local: a contraluz, el sol grande sobre el río; Bucéfalo alza la cabeza HACIA EL SOL en «toward the sun»
//    (Alejandro, detrás del lomo, le acaricia la crin); «30» en «thirty»; la baja otra vez en «old»;
// 3. mapaRuta general, luz de día: «so many cities Alexandria»: las Alejandrías se encienden una a una; Atom lleva una
//    ficha con una cabecita de caballo y la pone en el Hidaspes en «Bucephala»;
// 4. fondo local: Bucéfala, las primeras piedras: la grúa sube el dintel con la cabeza de caballo en relieve y lo posa
//    sobre los pilares de la puerta en «won't forget»; Alejandro se acerca y lo señala en «carried him that far»;
// 5. fondo local: la columna bajo el monzón, por el barro, hacia el Hífasis; un relámpago; se paran en «his soldiers»;
// 6. fondo local: bajo el toldo, un soldado enseña su sandalia rota («8» en «eight years») y la tira al montón de
//    sandalias gastadas en «on foot»; otro escurre su capa;
// 7. india hifasis general: Alejandro les señala el río; en «refuse» los soldados tiran los escudos al barro y uno se
//    sienta; Alejandro baja el brazo y se va hacia su tienda;
// 8. fondo local: la cresta: Alejandro mira al este y, más allá de las montañas nevadas, se dibuja EL OCÉANO soñado
//    en «great ocean»; un camino de puntos dorados llega hasta él en «a few days away»;
// 9. fondo local, recuerdo en sepia: Aristóteles en su estudio escribe, se vuelve a su tablero del mundo (la tierra
//    rodeada por el océano) y señala las montañas del borde en «those mountains»; la línea de la vista llega al mar;
// 10. india hifasis cerca: las cortinas se cierran en «shuts himself»; la sombra en la lona; pasan tres días y tres
//    noches («1», «2», «3»); el guardia no deja pasar al soldado del cuenco; en «in the end» la puerta se entreabre;
// 11. mapaRuta cerca (centro en el Hífasis, ESTADO: el océano dibujado más allá): Atom coge la ficha de avance en
//    «gives in» y la lleva hacia atrás en «orders the return»; el océano se borra;
// 12. india gedrosia general: el sol blanco; Alejandro, tres soldados y una mula cruzan despacio el desierto;
// 13. fondo local: la sombra de la roca: un soldado sacude el odre vacío y cae una gota en «thirst»; Alejandro pasa;
// 14. india gedrosia cerca: dos soldados encuentran el charco («!» en «water») y uno llena el casco en «puddle»;
// 15. fondo local: el ejército en filas; los dos soldados le llevan el casco con agua al rey en «bring it to their king»
//    y él lo coge; las filas se vuelven a mirar en «in front of the whole army»;
// 16. fondo local: a contraluz del sol blanco, Alejandro les da las gracias y DERRAMA el agua en la arena en «pours»; el
//    ejército de la loma alza las lanzas en «his men couldn't».''', _conv('am-hifasis', COMUN5 + MIS + r'''
const P2 = W(5.08), P3 = W(9.08), P4 = W(15.2), P5 = W(19.66), P6 = W(24.3), P7 = W(28.44), P8 = W(33.56), P9 = W(38.58), P10 = W(43.5), P11 = W(48.88), P12 = W(53.16), P13 = W(59.0), P14 = W(64.1), P15 = W(70.78), P16 = W(76.68);

// ── 1 · la orilla al atardecer: Bucéfalo tumbado; Alejandro llega y se arrodilla ──
const p1 = (t) => {
  fijo('orilla', () => {
    degradado(0, 319, [[0, hex('#2e2450')], [26, hex('#5e3064')], [54, hex('#b85a5e')], [78, hex('#ec9a5e')], [100, hex('#ffd890')]]);
    halo(214, 90, 30, hex('#ffe0a0'), 0.7, 0.4); R.disco(214, 91, 10, hex('#ffd890')); R.disco(214, 91, 8, hex('#fff2c8'));
    sierra(0, 319, 99, 24, 0.022, 4, hex('#8a4e6a'), hex('#74405e'));
    sierra(0, 319, 101, 12, 0.05, 11, hex('#5e3a54'), hex('#4c2e46'));
    for (let y = 100; y <= 105; y++) for (let x = 0; x < 320; x++) R.pset(x, y, hh(x >> 1, y, 3) > 0.6 ? hex('#3e2a34') : hex('#4a3238'));
    for (const [tx, w] of [[34, 9], [52, 7], [238, 8], [256, 10]]) { R.poligono([[tx - w, 103], [tx, 93], [tx + w, 103]], hex('#a8806a')); R.poligono([[tx, 93], [tx + w, 103], [tx + 1, 103]], hex('#7a5a4e')); ps(tx, 92, hex('#5a3a2a')); ps(tx, 101, hex('#2a1a1a')); ps(tx, 102, hex('#2a1a1a')); }
    for (let y = 105; y <= 133; y++) { const u = (y - 105) / 28; for (let x = 0; x < 320; x++) { let c = mez(hex('#e89a6a'), hex('#5a3a52'), u * 0.9 + (hh(x >> 3, y, 4) - 0.5) * 0.12); if (Math.abs(x - 214) < 10 - u * 3 && hh(x, y, 5) > 0.4) c = mez(c, hex('#ffe8b0'), 0.55 - u * 0.3); if ((y + (x >> 4)) % 5 === 0 && hh(x >> 2, y, 6) > 0.55) c = mez(c, hex('#f8c890'), 0.35); R.pset(x, y, c); } }
    for (let x = 0; x < 320; x++) { const yb = 133 + ri(Math.sin(x * 0.07) * 2 + hh(x >> 2, 1, 7) * 2); for (let y = yb - 2; y <= yb + 1; y++) R.pset(x, y, y === yb - 2 ? hex('#a86a48') : hex('#5a3a2a')); }
    pasto(0, 136, 319, 179, hex('#8a8238'), hex('#3a4a1e'), hex('#b8a850'), 8);
    for (let k = 0; k < 46; k++) { const x = ri(hh(k, 1, 9) * 319), y = ri(140 + hh(k, 2, 9) * 38); ps(x, y, k % 3 ? hex('#f0a040') : hex('#f4ece0')); ps(x + 1, y, k % 3 ? hex('#e0802a') : hex('#d8d0c0')); ps(x, y + 1, hex('#3a5a1e')); }
    for (const [x, y, w] of [[60, 162, 5], [246, 170, 6], [196, 142, 3], [104, 140, 2]]) { sombra(x, y + w - 1, w + 1, 0.4); R.disco(x, y, w, hex('#6a6058')); R.disco(x - 1, y - 1, w - 2, hex('#9a8a74')); }
    // la manta de montar, doblada sobre la hierba, y el bocado con sus riendas
    sombra(222, 167, 14, 0.4); rr(208, 158, 236, 166, hex('#5a2a6a')); rr(208, 158, 236, 159, hex('#7a4a8a')); for (let x = 209; x < 236; x += 2) { ps(x, 167, hex('#e0b440')); ps(x + 1, 168, hex('#a8802a')); } R.linea(210, 162, 234, 162, hex('#e0b440')); R.disco(222, 162, 2, hex('#e0b440')); ps(222, 162, hex('#fff0a0'));
    for (let k = 0; k <= 30; k++) { const x = 160 + k, y = 172 + ri(Math.sin(k * 0.35) * 2); ps(x, y, hex('#5a3a24')); if (k % 5 === 0) ps(x, y - 1, hex('#8a6a44')); } R.anillo(158.5, 171.5, 2.5, hex('#c8c8d0'), 1); R.anillo(192.5, 173.5, 2.5, hex('#c8c8d0'), 1);
    for (let k = 0; k < 6; k++) ps(30 + k * 2, 150 - k, hex('#d8c8a0'));
  });
  cirros(t, [[20, 30, 70, 1.6], [180, 24, 90, 1.1], [120, 40, 50, 2]], hex('#f8b0a0'), 0.4);
  R.recorte([0, 46, 319, 98]);
  nubesC(t, [[10, 58, 28, 1.4], [150, 52, 20, 0.9], [240, 68, 34, 1.7], [330, 60, 22, 1.1]], hex('#7a3a5e'), hex('#c8686a'), hex('#f8b88a'));
  R.recorte(null);
  for (let k = 0; k < 22; k++) { const y = 107 + k * 1.2, w = 6 - k * 0.15, s = Math.sin(t * 3.4 + k * 1.7); if (s > 0.1) R.linea(ri(214 - w * s), ri(y), ri(214 + w * (1 - s * 0.5)), ri(y), hex('#fff2c0')); }
  for (let k = 0; k < 10; k++) { const x = ((hh(k, 1, 10) * 340 + t * (8 + k)) % 340) - 10, y = 110 + hh(k, 2, 10) * 20; R.linea(ri(x), ri(y), ri(x + 4 + (k % 3)), ri(y), hex('#f0b890')); }
  const PT = hex('#2a1e2a'), PH = hex('#3a2c38'), PL = hex('#4a3a44');
  palmera(14, 104, 22, t, 1, PT, PH, PL); palmera(74, 104, 16, t, 2, PT, PH, PL); palmera(290, 104, 18, t, 3, PT, PH, PL); palmera(306, 104, 13, t, 4, PT, PH, PL);
  fuego(44, 104, t, 0.35); humo(44, 96, t, hex('#8a6a7a'), 4, 26); fuego(248, 104, t, 0.3); humo(248, 97, t, hex('#8a6a7a'), 3, 20);
  pajaros(t, [[0, 62, 14, 1], [12, 66, 14, 2], [24, 60, 14, 3], [190, 76, -10, 4], [204, 80, -10, 5]], hex('#3a2434'));
  garza(282, 131, t);
  for (let k = 0; k < 16; k++) { const b = Math.sin(t * (1.5 + hh(k, 3, 11)) + k * 2); if (b < 0.3) continue; aclara(20 + hh(k, 1, 11) * 280 + Math.sin(t * 0.7 + k) * 6, 138 + hh(k, 2, 11) * 30 + Math.cos(t * 0.9 + k) * 4, hex('#f8f080'), b); }
  // el soldado que cuida al caballo espera a un lado
  R.actor(EL.soldadoAM, 252, 146, t, { dir: -1, triste: t > W(2.5) }); sombra(259, 147, 6);
  const baja = ease(tramo(t, W(2.1), W(3.5)));
  const hb = bucefalo(174, 150, t, { dir: -1, alza: 0.55 * (1 - baja), ojos: t < W(3.1), lento: t > W(2.8) });
  const va = tramo(t, 0.25, W(1.95)), xa = lerp(-18, 126, va);
  if (va < 1) { R.actor(EL.alejandroAM, ri(xa), 151, t, { dir: 1, anda: va > 0 }); sombra(ri(xa) + 7, 152, 6); }
  else { const ac = Math.sin(t * 2.2) * 2; arrodillado(EL.alejandroAM, 126, 151, t, ROPA_AL, { dir: 1, quieto: false, sostiene: [hb.frente[0] + 3 + ac, hb.frente[1] - 1], triste: t > W(2.6) }); }
  canas(0, 36, 180, 30, t, 1); canas(290, 320, 180, 26, t, 2);
};

// ── 2 · a contraluz: alza la cabeza hacia el sol; «30» ──
const p2 = (t) => {
  fijo('contraluz', () => {
    degradado(0, 319, [[0, hex('#3a2252')], [36, hex('#8a3e68')], [72, hex('#e47a58')], [106, hex('#ffd078')]]);
    halo(174, 96, 48, hex('#ffe4a0'), 0.8, 0.35); halo(174, 96, 26, hex('#fff4d0'), 0.9, 0.45);
    R.disco(174, 97, 18, hex('#ffe2a0')); R.disco(174, 97, 16, hex('#fff6dc'));
    sierra(0, 319, 107, 14, 0.03, 21, hex('#6a3456'), hex('#5a2c4c'));
    for (let y = 108; y <= 120; y++) for (let x = 0; x < 320; x++) { let c = mez(hex('#f0a060'), hex('#8a4a5a'), (y - 108) / 14 + (hh(x >> 2, y, 22) - 0.5) * 0.2); if (Math.abs(x - 174) < 16 && hh(x, y, 23) > 0.45) c = mez(c, hex('#fff0c0'), 0.6); R.pset(x, y, c); }
    for (let y = 120; y < 180; y++) for (let x = 0; x < 320; x++) { const u = (y - 120) / 60; R.pset(x, y, mez(hex('#5a2c3a'), hex('#24141e'), u + (hh(x >> 1, y >> 1, 24) - 0.5) * 0.15)); }
    for (let x = 0; x < 320; x++) { ps(x, 120, hex('#c86a4a')); if (hh(x, 1, 27) > 0.5) ps(x, 121, hex('#8a3e3a')); }
    for (let k = 0; k < 560; k++) { const x = ri(hh(k, 1, 25) * 319), y = ri(122 + hh(k, 2, 25) * 57), L = 2 + ri(hh(k, 3, 25) * (3 + (y - 120) / 12)); for (let j = 0; j < L; j++) ps(x + (j > 2 ? (k % 2 ? 1 : -1) : 0), y - j, j === L - 1 ? (x > 170 ? hex('#f8a860') : hex('#c86a48')) : hex('#2e1a26')); }
    for (const [x, y, w] of [[96, 170, 7], [276, 164, 5]]) { R.disco(x, y, w, hex('#1e1018')); for (let i = -w + 2; i < w; i++) ps(x + i, y - w + 1 + Math.abs(i) * 0.2, hex('#d8784a')); }
    // la loma donde yace, recortada contra el sol, con el borde encendido
    const LO = (x) => 141 - 24 * Math.exp(-(((x - 156) / 58) ** 2));
    for (let x = 0; x < 320; x++) { const top = ri(LO(x)); if (top > 139) continue; for (let y = top; y < 141; y++) R.pset(x, y, y === top ? hex('#ffd08a') : y === top + 1 ? hex('#c8603a') : mez(hex('#3a1e2a'), hex('#24141e'), (y - top) / 14)); }
    for (let k = 0; k < 60; k++) { const x = 100 + ri(hh(k, 1, 28) * 112), top = ri(LO(x)), L = 2 + ri(hh(k, 2, 28) * 4); for (let j = 1; j <= L; j++) ps(x + (j > 2 ? 1 : 0), top - j, j === L ? hex('#ffc070') : hex('#2e1a26')); }
  });
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2 + t * 0.06; for (let r = 24; r < 66; r++) { const x = ri(174 + Math.cos(a) * r), y = ri(96 + Math.sin(a) * r * 0.8); if (y > 104 || !libre(x, y) || !tr(x, y, 0.55 - r / 130)) continue; aclara(x, y, hex('#fff0c0'), 0.32); } }
  R.recorte([0, 46, 319, 104]); nubesC(t, [[30, 62, 30, 1.0], [180, 54, 22, 0.7], [310, 80, 26, 1.3]], hex('#6a2e56'), hex('#b45a66'), hex('#f8a878')); R.recorte(null);
  for (let k = 0; k < 12; k++) { const y = 109 + k, s = Math.sin(t * 4 + k * 1.3); if (s > 0) R.linea(ri(166 - 10 * s), y, ri(182 + 6 * s), y, hex('#fff6d8')); }
  pajaros(t, [[40, 70, 16, 1], [52, 75, 16, 2], [64, 69, 16, 3], [28, 77, 16, 4], [78, 73, 16, 5]], hex('#2a1424'));
  for (let k = 0; k < 26; k++) { const x = (hh(k, 1, 26) * 330 + t * (4 + hh(k, 2, 26) * 6)) % 330 - 5, y = 112 + hh(k, 3, 26) * 50 + Math.sin(t + k) * 4; aclara(x, y, hex('#ffe8a0'), 0.4 + 0.4 * Math.sin(t * 3 + k)); }
  // Alejandro, detrás del lomo (asoman cabeza y hombros), y Bucéfalo que alza la cabeza hacia el sol
  const al = 0.12 + 0.88 * ease(tramo(t, W(5.3), W(6.3))) * (1 - 0.75 * ease(tramo(t, W(8.3), W(9.0))));
  const ac = Math.sin(t * 2) * 1.5, oA = { dir: 1, quieto: false, sostiene: [164 + ac, 101], sonrisa: t > W(6.3) && t < W(8.3), triste: t > W(8.4) };
  arrodillado(EL.alejandroAM, 144, 114, t, ROPA_AL, oA);
  bucefalo(150, 120, t, { dir: 1, alza: al, ojos: true, lento: true });
  tintar(hex('#f0a060'), 0.1, 122, 179);
  const n30 = tramo(t, W(7.5), W(7.85)); numeroSube('30', 244, 78, n30, tramo(t, W(8.7), W(9.05)));
  canas(0, 44, 180, 46, t, 3, hex('#1e1018'), hex('#2e1a24'), hex('#1a0e14')); canas(288, 320, 180, 38, t, 4, hex('#1e1018'), hex('#2e1a24'), hex('#1a0e14'));
};

// ── 3 · el mapa: las Alejandrías se encienden; Atom pone la ficha de Bucéfala en el Hidaspes ──
let PASO = null;
const pasos = () => { if (!PASO) PASO = T.mapaRuta(R, 0, { camara: 'general', luz: 'dia' }).paso; return PASO; };
const ALEJ = [['alejandria', W(10.3)], ['iso', W(10.65)], ['samarcanda', W(11.0)], ['bactra', W(11.3)]];
const p3 = (t) => {
  const pa = pasos(), enc = ALEJ.filter(([k, s]) => t > s).map(([k]) => k), pon = W(14.68);
  if (t > pon) enc.push('hidaspes');
  const g = T.mapaRuta(R, t, { camara: 'general', luz: 'dia', ruta: pa.hidaspes ?? 0.9, encendidas: enc });
  const L = g.lugares, [hx, hy] = L.hidaspes;
  const extra = [[lerp(L.persepolis[0], L.bactra[0], 0.62), lerp(L.persepolis[1], L.bactra[1], 0.5), W(11.55)], [lerp(L.gedrosia[0], L.bactra[0], 0.42), lerp(L.gedrosia[1], L.bactra[1], 0.45), W(11.8)]];
  R.recorte(g.mapa); for (const [x, y, s] of extra) if (t > s) halo(x, y, ri(6 + Math.sin(t * 4 + x) * 1.2), hex('#f8c860'), 0.55, 0.45); R.recorte(null);
  // el destello de cada Alejandría al encenderse
  for (const [x, y, s] of [...ALEJ.map(([k, s]) => [...L[k], s]), ...extra]) { const u = (t - s) / 0.5; if (u > 0 && u < 1) R.anillo(ri(x) + 0.5, ri(y) + 0.5, 3 + u * 9, u < 0.5 ? hex('#fff0a0') : hex('#e0b440'), 2); if (u > 0) ps(ri(x), ri(y), hex('#fff4c0')); }
  R.recorte(g.mapa); for (const [x, y, s0] of [...ALEJ.map(([k, s]) => [...L[k], s]), ...extra]) if (t > s0) { halo(x, y, 9, hex('#ffd860'), 0.5, 0.35); estrella(x, y, 0.45 + 0.4 * Math.sin(t * 5 + x * 0.7)); } R.recorte(null);
  // Atom: señala las ciudades; luego coge la ficha y la lleva al Hidaspes
  const ca = tramo(t, W(12.7), W(13.9)), baja = ease(tramo(t, W(14.1), pon));
  const ax = lerp(293, hx + 16, ease(ca)), ay = lerp(142, hy + 17, ease(ca));
  const pose = ca > 0 && ca < 1 ? 'camina' : ca >= 1 && t < pon + 0.3 ? 'sostiene' : t > pon + 0.6 ? 'brazos' : ca === 0 && t > W(10.2) ? 'senala' : 'quieto';
  const ra = T.AT.atom(R, ri(ax), ri(ay), t, { s: 1, dir: -1, pose, cara: t > pon ? 'sonrisa' : t > W(10.3) ? 'sorpresa' : 'normal', habla: E.energia(t) });
  let fx = hx, fy = hy; if (t < pon) { const [mx, my] = ra.mano; fx = lerp(mx - 3, hx, baja); fy = lerp(my - 2, hy, baja); }
  if (t > W(12.6)) { T.c_ficha(R, ri(fx), ri(fy), t, { tipo: 'lisa', grande: true }); cabecita(ri(fx), ri(fy) - 1, hex('#1c1820'), hex('#f4f0e4')); }
  { const u = (t - pon) / 0.6; if (u > 0 && u < 1) R.anillo(hx + 0.5, hy + 0.5, 4 + u * 12, u < 0.5 ? hex('#fff0a0') : hex('#e0b440'), 2); }
};

// ── 4 · Bucéfala: las primeras piedras; el dintel con la cabeza de caballo ──
const p4 = (t) => {
  const PI = hex('#dccaa0'), PS = hex('#a8946a'), PL = hex('#f4e8c8');
  fijo('bucefala', () => {
    degradado(0, 319, [[0, hex('#4a7ac8')], [50, hex('#86b2e0')], [92, hex('#d0e4ec')]]);
    sierra(0, 319, 96, 26, 0.018, 31, hex('#7a9ab0'), hex('#6a889e'), 0.15, hex('#e8f0f4'), (x) => x > 270 ? 50 : 0);
    sierra(0, 319, 101, 14, 0.04, 33, hex('#5a7a5a'), hex('#4a6a4c'));
    for (let y = 101; y <= 110; y++) for (let x = 0; x < 320; x++) R.pset(x, y, (y + (x >> 3)) % 4 === 0 && hh(x >> 2, y, 34) > 0.5 ? hex('#a8c4d0') : mez(hex('#6a8aa0'), hex('#5a7488'), (y - 101) / 9));
    for (let y = 111; y < 180; y++) for (let x = 0; x < 320; x++) { const u = (y - 111) / 69; let c = mez(hex('#c8aa7a'), hex('#a8845a'), u + (hh(x >> 1, y >> 1, 35) - 0.5) * 0.2); if (hh(x, y, 36) > 0.95) c = hex('#8a6a48'); if (hh(x >> 2, y >> 2, 37) > 0.8 && y < 132) c = mez(c, hex('#6a8a3a'), 0.55); R.pset(x, y, c); }
    // la zanja de los cimientos y los muros a medio hacer
    for (const [x0, x1, alto, lado] of [[14, 138, 30, -1], [202, 306, 24, 1]]) for (let x = x0; x <= x1; x++) { const u = lado < 0 ? (x - x0) / (x1 - x0) : 1 - (x - x0) / (x1 - x0), top = ri(150 - 6 - alto * u + (hh(x >> 3, 2, 38) > 0.6 ? 4 : 0));
      for (let y = top; y <= 150; y++) R.pset(x, y, y === top ? PL : sillar(x, y, PI, PS, PL, 9, 5, 39)); for (let y = 151; y <= 153; y++) osc(x, y, 0.35); }
    // los dos pilares de la puerta con su capitel
    for (const x0 of [140, 186]) { muro(x0, 86, x0 + 14, 150, PI, PS, PL, 7, 6, 40); rr(x0 - 2, 83, x0 + 16, 86, PL); rr(x0 - 2, 86, x0 + 16, 86, PS); for (let y = 87; y <= 150; y++) osc(x0 + 14, y, 0.25); for (let y = 151; y <= 153; y++) for (let x = x0; x <= x0 + 16; x++) osc(x, y, 0.4); }
    // el montón de piedras, cestos y herramientas
    for (let k = 0; k < 14; k++) { const x = 254 + (k % 5) * 8 + (k > 9 ? 6 : k > 4 ? 3 : 0), y = 166 - Math.floor(k / 5) * 5; rr(x, y - 4, x + 7, y, PI); rr(x, y - 4, x + 7, y - 4, PL); rr(x + 7, y - 4, x + 7, y, PS); }
    for (let x = 250; x <= 300; x++) osc(x, 167, 0.35);
    for (const [x, y] of [[30, 166], [116, 172]]) { R.disco(x, y - 4, 5, hex('#8a6a3a')); for (let i = -4; i <= 4; i += 2) R.linea(x + i, y - 8, x + i, y, hex('#6a4a2a')); rr(x - 5, y - 9, x + 5, y - 9, hex('#a8844a')); sombra(x, y + 1, 6); }
  });
  R.recorte([0, 24, 319, 90]); nubesC(t, [[40, 40, 24, 2], [200, 30, 30, 1.4], [330, 56, 18, 2.4]], hex('#b8c8d8'), hex('#eef2f6'), hex('#ffffff')); R.recorte(null);
  pajaros(t, [[0, 44, 16, 1], [14, 48, 16, 2], [230, 60, -12, 3]], hex('#3a4a5a'));
  { const bx = ((t * 10) % 380) - 40; rr(bx, 104, bx + 14, 106, hex('#6a4a2a')); R.linea(ri(bx + 7), 104, ri(bx + 7), 92, hex('#4a3020')); R.poligono([[bx + 8, 93], [bx + 15, 102], [bx + 8, 102]], hex('#f0e8d8')); }
  for (let k = 0; k < 2; k++) { const x = ((t * (6 + k * 3) + k * 150) % 360) - 20; paisano(x, 117, t, k + 1, { anda: true, dir: 1 }); }
  estandarte(124, 147, t, { largo: 44, ancho: 12 });
  // la grúa (dos postes) sube el dintel, lo lleva y lo posa sobre los pilares
  const up = ease(tramo(t, W(15.35), W(16.5))), sw = ease(tramo(t, W(16.5), W(17.2))), dn = ease(tramo(t, W(17.2), W(17.44)));
  const apx = lerp(234, 184, sw), apy = 50, lx = lerp(234, 170, sw), ly = lerp(145, 69, up) + dn * 8.5;
  R.linea(210, 152, ri(apx), apy, hex('#6a4a2a')); R.linea(211, 152, ri(apx) + 1, apy, hex('#8a6a3a')); R.linea(258, 152, ri(apx), apy, hex('#6a4a2a')); R.linea(257, 152, ri(apx) - 1, apy, hex('#8a6a3a'));
  R.disco(ri(apx), apy + 2, 2, hex('#4a3020'));
  const tir = R.actor(EL.artesanoAM, 268, 162, t, { dir: -1, sostiene: [262, 140 + (up > 0 && up < 1 ? ri(Math.sin(t * 9) * 2) : 0)], habla: up > 0 && up < 1 && parla(t) }); sombra(275, 163, 6);
  R.linea(ri(apx) + 1, apy + 3, tir.mano[0], tir.mano[1], hex('#a8844a'));
  R.linea(ri(apx), apy + 3, ri(lx), ri(ly) - 7, hex('#a8844a')); R.linea(ri(lx) - 14, ri(ly) - 6, ri(lx), ri(ly) - 7, hex('#a8844a')); R.linea(ri(lx) + 14, ri(ly) - 6, ri(lx), ri(ly) - 7, hex('#a8844a'));
  { const X0 = ri(lx) - 32, Y0 = ri(ly) - 6; if (up < 1) sombra(ri(lx), 152, ri(30 - up * 14), 0.3 * (1 - up)); muro(X0, Y0, X0 + 64, Y0 + 11, PI, PS, PL, 16, 12, 41); rr(X0, Y0, X0 + 64, Y0, PL); rr(X0, Y0 + 11, X0 + 64, Y0 + 11, PS);
    relieve(X0 + 26, Y0 + 1, 1, hex('#8a7a5a'), hex('#fff4d8'), hex('#5a4a30')); }
  if (dn > 0 && t < W(17.44) + 0.8) for (let k = 0; k < 10; k++) { const u = cl((t - W(17.44)) / 0.8), x = 170 + (k - 4.5) * 7 * (0.5 + u), y = 84 - u * 6 - (k % 3); aclara(x, y, hex('#f4ecd8'), 0.7 * (1 - u)); }
  // el cantero que labra una piedra del muro
  const gol = Math.abs(Math.sin(t * 5)), cant = R.actor(EL.artesanoAM, 56, 158, t, { dir: 1, sostiene: [76, 136 - ri(gol * 4)] }); sombra(63, 159, 6);
  { const [mx, my] = cant.mano; R.linea(mx, my, mx + 1, my - 6, hex('#6a4a2a')); rr(mx - 1, my - 9, mx + 4, my - 6, hex('#8a7a6a')); if (gol < 0.25) for (let k = 0; k < 4; k++) ps(mx + 5 + k, my - 4 - (k % 2) * 2, hex('#f4ecd8')); }
  // Alejandro mira subir la piedra, se acerca y señala la cabeza de caballo
  const v = tramo(t, W(17.55), W(18.25)), xa = lerp(96, 148, ease(v));
  R.actor(EL.alejandroAM, ri(xa), 168, t, { dir: 1, anda: v > 0 && v < 1, sorpresa: t > W(17.44) && t < W(17.8), dedo: t > W(18.0), sonrisa: t > W(17.8) }); sombra(ri(xa) + 7, 169, 6);
  // las estacas con el cordel de las calles, delante
  for (const x of [18, 96, 214, 300]) { R.linea(x, 176, x, 168, hex('#6a4a2a')); ps(x, 167, hex('#8a6a3a')); sombra(x, 177, 2); }
  for (let x = 18; x <= 300; x++) { const y = 169 + Math.sin((x - 18) / 282 * Math.PI * 3) * 0.6; ps(x, y + (x % 78 > 39 ? 1 : 0), hex('#e8e0c8')); }
};

// ── 5 · la columna bajo el monzón, hacia el Hífasis ──
const RUTA5 = (u) => [lerp(40, 246, u) + Math.sin(u * 5) * 18 * (1 - u), lerp(176, 110, Math.pow(u, 0.8))];
const p5 = (t) => {
  fijo('marcha', () => {
    degradado(0, 319, [[0, hex('#262c3a')], [46, hex('#454d5e')], [88, hex('#6a7282')]]);
    sierra(0, 319, 90, 30, 0.02, 51, hex('#8a90a0'), hex('#767c8c'), 0.45, hex('#e4e8f0'), (x) => x > 270 ? 50 : 0);
    for (let y = 60; y < 92; y++) for (let x = 0; x < 320; x++) if (tr(x, y, (y - 60) / 60)) aclara(x, y, hex('#9aa2b0'), 0.35);
    for (let y = 92; y <= 104; y++) for (let x = 0; x < 320; x++) R.pset(x, y, (y + (x >> 3)) % 4 === 0 && hh(x >> 2, y, 52) > 0.5 ? hex('#8a8a80') : mez(hex('#6a6050'), hex('#584e42'), (y - 92) / 12));
    pasto(0, 104, 319, 179, hex('#3e5a30'), hex('#22341c'), hex('#5a7a3a'), 53);
    // el camino de barro, con roderas y charcos que reflejan el cielo
    for (let k = 0; k <= 400; k++) { const u = k / 400, [x, y] = RUTA5(u), w = lerp(34, 6, u); for (let i = -w; i <= w; i++) { const xx = ri(x + i), yy = ri(y); let c = mez(hex('#6a5040'), hex('#4a3828'), hh(xx >> 1, yy, 54)); if (Math.abs(Math.abs(i) - w * 0.45) < 0.8) c = hex('#3a2a20'); R.pset(xx, yy, c); R.pset(xx, yy + 1, c); } }
    for (const [x, y, rx] of [[70, 168, 9], [126, 146, 6], [204, 122, 4], [30, 160, 5]]) for (let j = -2; j <= 2; j++) for (let i = -rx; i <= rx; i++) if ((i / rx) ** 2 + (j / 2.4) ** 2 <= 1) R.pset(x + i, y + j, j < 0 ? hex('#9aa2b0') : hex('#7a8292'));
  });
  R.recorte([0, 22, 319, 64]); nubesC(t, [[0, 36, 34, 3], [120, 30, 28, 2.4], [240, 46, 36, 3.4], [360, 40, 24, 2.8]], hex('#20242e'), hex('#363c4a'), hex('#4e5666')); R.recorte(null);
  const ray = tramo(t, W(20.15), W(20.35)); if (ray > 0 && ray < 1) { tintar(hex('#e8ecff'), 0.3 * (1 - ray)); let x = 186, y = 26; for (let k = 0; k < 9; k++) { const nx = x + (hh(k, 1, 55) - 0.5) * 12, ny = y + 7; R.linea(ri(x), y, ri(nx), ny, hex('#f8f8ff')); x = nx; y = ny; } }
  for (const [x, y, rx] of [[70, 168, 9], [126, 146, 6], [204, 122, 4], [30, 160, 5]]) { const u = (t * 1.3 + x * 0.1) % 1; for (let a = 0; a < 6.3; a += 0.3) ps(x + Math.cos(a) * rx * u, y + Math.sin(a) * 2 * u, hex('#c8ccd8')); }
  const PT = hex('#2a3a22'), PH = hex('#2e4a24'), PL = hex('#4a6a32');
  palmera(16, 110, 34, t, 1, PT, PH, PL); palmera(286, 106, 30, t, 2, PT, PH, PL); palmera(262, 112, 22, t, 3, PT, PH, PL);
  // la columna: soldados pequeños por el camino (se paran en «his soldiers»)
  const para = W(23.26), tc = Math.min(t, para) - P5;
  const fila = []; for (let k = 0; k < 9; k++) { const u = 0.38 + ((k / 9 * 0.55 + tc * 0.022) % 0.62); fila.push([u, k]); }
  fila.sort((a, b) => b[0] - a[0]);
  for (const [u, k] of fila) { const [x, y] = RUTA5(u); soldadito(x + (k % 2 ? 3 : -3), y, t, { anda: t < para, dir: 1, sarisa: k % 3 === 0, inclina: 4 }); }
  // dos soldados de cerca, empapados, que se detienen
  const v = tramo(t, P5, para), x1 = lerp(-24, 74, v), x2 = lerp(-56, 44, v);
  R.actor(EL.soldadoAM, ri(x2), 166, t, { dir: 1, anda: v > 0 && v < 1, triste: t > para }); sombra(ri(x2) + 7, 167, 6);
  R.actor(EL.soldadoAM, ri(x1), 174, t, { dir: 1, anda: v > 0 && v < 1, triste: t > para, sorpresa: t > para - 0.2 && t < para + 0.4 }); sombra(ri(x1) + 7, 175, 6);
  lluvia(t, 150, hex('#c8d0e0'), 22, 179, 56, 8, 1.6, 0.32); salpica(t, 30, 106, 178, hex('#d8e0ea'), 57);
  // hojas de plátano por delante, en la esquina
  for (let k = 0; k < 4; k++) { const a = -1.2 - k * 0.35 + Math.sin(t * 1.4 + k) * 0.06, L = 34 - k * 4; for (let d = 0; d < L; d++) { const x = 318 + Math.cos(a) * d, y = 182 + Math.sin(a) * d; for (let w = -3; w <= 3; w++) ps(x + w * 0.5, y + w, Math.abs(w) === 3 ? hex('#1a2a14') : w < 0 ? hex('#3a5a2a') : hex('#2a4420')); } }
};

// ── 6 · bajo el toldo: la sandalia rota («8») y el montón de sandalias gastadas ──
const sandalia = (x, y, rota = true) => { const X = ri(x), Y = ri(y); rr(X - 4, Y, X + 4, Y + 2, hex('#6a4024')); rr(X - 3, Y, X + 3, Y, hex('#9a6a3a')); ps(X - 2, Y - 1, hex('#4a2a14')); ps(X + 2, Y - 1, hex('#4a2a14')); ps(X, Y - 2, hex('#4a2a14')); if (rota) { ps(X, Y + 1, hex('#dcd8c8')); ps(X + 1, Y + 1, hex('#dcd8c8')); } };
const p6 = (t) => {
  fijo('toldo', () => {
    degradado(0, 319, [[0, hex('#3a404e')], [60, hex('#5a6270')], [100, hex('#7a828e')]]);
    sierra(0, 319, 96, 26, 0.025, 61, hex('#6a7484'), hex('#5c6676'), 0.25, hex('#c8d0dc'), (x) => x > 270 ? 50 : 0);
    for (let y = 96; y < 132; y++) for (let x = 0; x < 320; x++) R.pset(x, y, mez(hex('#4a5a3a'), hex('#3a3a2e'), (y - 96) / 36 + (hh(x >> 1, y, 62) - 0.5) * 0.2));
    // el camino de las pisadas que sube a los montes (por donde vinieron)
    for (let k = 0; k < 300; k++) { const u = k / 300, x = 236 + Math.sin(u * 9) * 30 * (1 - u) - u * 20, y = lerp(130, 94, u), w = lerp(8, 1, u); for (let i = -w; i <= w; i++) R.pset(ri(x + i), ri(y), mez(hex('#6a5442'), hex('#5a4636'), hh(ri(x + i), ri(y), 63))); if (k % 7 === 0) ps(x - w * 0.3, y, hex('#3a2a1e')); if (k % 7 === 3) ps(x + w * 0.3, y, hex('#3a2a1e')); }
    // tiendas del campamento, empapadas
    for (const [x, w, c] of [[30, 12, hex('#8a6a4a')], [62, 10, hex('#7a5a3e')], [96, 13, hex('#8a6a4a')], [150, 9, hex('#6a5038')], [290, 12, hex('#7a5a3e')]]) { R.poligono([[x - w, 116], [x, 102], [x + w, 116]], c); R.poligono([[x, 102], [x + w, 116], [x + 1, 116]], mez(c, K, 0.3)); rr(x - 1, 110, x + 1, 116, hex('#2a1e18')); }
    // el suelo bajo el toldo: paja pisada y barro seco
    for (let y = 132; y < 180; y++) for (let x = 0; x < 320; x++) { let c = mez(hex('#8a7048'), hex('#6a5434'), (y - 132) / 48 + (hh(x >> 1, y, 64) - 0.5) * 0.2); if (hh(x, y >> 1, 65) > 0.82) c = mez(c, hex('#c8a860'), 0.5); R.pset(x, y, c); }
    // el toldo de cuero: el canto que cuelga, con sus costuras
    for (let x = 0; x < 320; x++) { const yb = 30 + ri(Math.sin(x / 320 * Math.PI) * 6 + Math.sin(x * 0.12) * 1.2); for (let y = 0; y <= yb; y++) { if (x > 270 && y < 46) continue; let c = mez(hex('#5a3e28'), hex('#7a5638'), y / 40 + (hh(x >> 2, y >> 1, 66) - 0.5) * 0.15); if (x % 46 === 0 && y > 16) c = hex('#3a2818'); if (y === yb) c = hex('#2e1e12'); R.pset(x, y, c); } }
    for (let x = 271; x < 320; x++) for (let y = 0; y < 46; y++) R.pset(x, y, mez(hex('#3a404e'), hex('#4a5260'), y / 46));
    for (const x of [26, 296]) { rr(x - 2, 30, x + 2, 168, hex('#5a3e24')); rr(x - 2, 30, x - 1, 168, hex('#7a5a36')); sombra(x, 169, 4); }
    // el tronco del banco, la hoguera de piedras y la marmita
    for (let x = 140; x <= 214; x++) for (let y = 150; y <= 158; y++) R.pset(x, y, y === 150 ? hex('#a87a4a') : (x + (y >> 1)) % 9 === 0 ? hex('#4a3020') : y > 156 ? hex('#4a3020') : hex('#7a5232')); R.disco(140, 154, 4, hex('#c89a6a')); R.disco(140, 154, 2, hex('#8a6038'));
    for (let x = 140; x <= 214; x++) osc(x, 159, 0.4);
    for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2; R.disco(ri(250 + Math.cos(a) * 9), ri(166 + Math.sin(a) * 3), 2, hex('#7a7068')); }
    // la estera, los charcos que gotean del toldo, los escudos apilados, las lanzas apoyadas y los cestos
    for (let y = 172; y < 180; y++) for (let x = 226; x < 316; x++) R.pset(x, y, ((x >> 1) + (y >> 1)) % 2 ? hex('#a88a50') : hex('#8a6a3a'));
    for (const [x, y, rx] of [[44, 176, 12], [206, 172, 9], [108, 140, 7]]) for (let j = -2; j <= 2; j++) for (let i = -rx; i <= rx; i++) if ((i / rx) ** 2 + (j / 2.5) ** 2 <= 1) ps(x + i, y + j, j === -2 ? hex('#8a98a8') : mez(hex('#4a5060'), hex('#6a7484'), (i + rx) / (2 * rx)));
    for (const [x, y] of [[36, 156], [44, 158], [52, 160]]) { sombra(x, y + 7, 6, 0.35); R.disco(x, y, 7, hex('#6a4a1a')); R.disco(x, y, 6, hex('#c89a3a')); R.disco(x - 1, y - 1, 3, hex('#e8c060')); ps(x, y, hex('#8a6020')); }
    for (let k = 0; k < 5; k++) { const x = 300 + k * 3; R.linea(x, 168, x - 6, 36 + k * 3, hex('#6a4a2a')); ps(x - 6, 35 + k * 3, hex('#c8c8d0')); ps(x - 6, 34 + k * 3, hex('#e8e8f0')); }
    for (const [x, y] of [[96, 172], [222, 152]]) { sombra(x, y + 1, 7, 0.4); for (let j = 0; j < 8; j++) for (let i = -6 + (j < 2 ? 1 : 0); i <= 6 - (j < 2 ? 1 : 0); i++) ps(x + i, y - j, (i + j) % 2 ? hex('#a87a3a') : hex('#c89a50')); R.linea(x - 6, y - 8, x + 6, y - 8, hex('#6a4a20')); for (let i = -4; i <= 4; i += 2) ps(x + i, y - 9, hex('#c8c060')); }
    // lo que cuelga del toldo: cascos en sus cuerdas, una capa que gotea, una lámpara
    for (const [x, L] of [[58, 10], [112, 8], [196, 12]]) { const yb = 30 + ri(Math.sin(x / 320 * Math.PI) * 6); R.linea(x, yb, x, yb + L, hex('#3a2a1a')); for (let i = -3; i <= 3; i++) for (let j = -3; j <= 0; j++) if ((i / 3.5) ** 2 + (j / 3.5) ** 2 <= 1) ps(x + i, yb + L + 3 + j, j < -2 ? hex('#f0d080') : hex('#b8863a')); ps(x, yb + L - 1, hex('#c83a2a')); ps(x, yb + L - 2, hex('#a82a1a')); }
    { const yb = 36; R.linea(226, yb, 254, yb, hex('#3a2a1a')); for (let y = yb + 1; y < yb + 20; y++) for (let x = 228 + (y - yb) * 0.1; x < 252 - (y - yb) * 0.1; x++) ps(x, y, (x + y) % 6 === 0 ? hex('#7a1a1a') : y > yb + 17 ? hex('#6a1616') : hex('#9a2a24')); }
  });
  lluvia(t, 120, hex('#c8d0e0'), 36, 132, 67, 7, 1.5, 0.3, 0, 319);
  for (let k = 0; k < 14; k++) { const x = 8 + k * 23, yb = 30 + ri(Math.sin(x / 320 * Math.PI) * 6 + Math.sin(x * 0.12) * 1.2), u = (t * 1.2 + hh(k, 1, 68)) % 1; if (x > 266) continue; ps(x, yb + 1 + u * 40, hex('#a8c0d8')); if (u < 0.1) ps(x, yb + 1, hex('#c8d8e8')); }
  for (let k = 0; k < 3; k++) { const x = ((t * (5 + k * 2) + k * 90) % 300); soldadito(x, 124, t, { anda: true, dir: 1, escudo: k !== 1 }); }
  fuego(250, 164, t, 1); humo(250, 150, t, hex('#8a8a90'), 5, 40);
  // el montón de sandalias gastadas, grande, delante
  for (let k = 0; k < 16; k++) { const f = Math.floor(k / 5); sandalia(262 + (k % 5) * 9 + f * 4, 176 - f * 3, k % 2 === 0); }
  for (let k = 0; k < 4; k++) { const u = (t * 1.5 + k / 4) % 1, x = 238 + k * 6; ps(x, 40 + 18 + u * 30, hex('#a8c0d8')); }
  // el soldado que escurre la capa (cae el agua)
  const es = R.actor(EL.soldadoAM, 72, 164, t, { dir: 1, sostiene: [92, 146 + ri(Math.sin(t * 6))], triste: true }); sombra(79, 165, 6);
  { const [mx, my] = es.mano; for (let j = 0; j < 9; j++) { const w = j < 3 ? 2 : 1; for (let i = -w; i <= w; i++) ps(mx + i + Math.sin(t * 8 + j) * 0.6, my + 1 + j, j % 2 ? hex('#7a2020') : hex('#a8302a')); } for (let k = 0; k < 3; k++) { const u = (t * 2.2 + k / 3) % 1; ps(mx, my + 11 + u * 6, hex('#a8c8e0')); } }
  // el soldado sentado tras el tronco, junto al fuego (asoman cabeza y hombros)
  R.actor(EL.soldadoAM, 184, 160, t, { dir: 1, habla: t > W(26.2) && t < W(27.5) && parla(t, 1) });
  for (let x = 176; x <= 206; x++) for (let y = 150; y <= 158; y++) R.pset(x, y, y === 150 ? hex('#a87a4a') : (x + (y >> 1)) % 9 === 0 ? hex('#4a3020') : y > 156 ? hex('#4a3020') : hex('#7a5232'));
  // el que enseña la sandalia rota y la tira al montón
  const tira = tramo(t, W(27.1), W(27.6)), ens = t < W(27.1);
  const so = R.actor(EL.soldadoAM, 118, 168, t, { dir: 1, sostiene: ens ? [132, 132] : tira < 1 ? [134, 140] : false, sorpresa: t > W(24.3) && t < W(25.0), habla: t > W(25.0) && t < W(26.8) && parla(t) }); sombra(125, 169, 6);
  if (ens) sandalia(so.mano[0] + 1, so.mano[1] - 3);
  else if (tira < 1) sandalia(lerp(so.mano[0], 284, tira), lerp(so.mano[1], 166, tira) - Math.sin(tira * Math.PI) * 26);
  else sandalia(284, 166);
  numeroSube('8', 150, 84, tramo(t, W(24.3), W(24.6)), tramo(t, W(26.0), W(26.3)));
};

// ── 7 · el Hífasis: se niegan; los escudos al barro ──
const p7 = (t) => {
  const o = { encuadre: 'hifasis', camara: 'general' }, g = T.india(R, t, o), NIEGA = W(28.44);
  const SOL = [[44, 172, 0], [80, 166, 1], [112, 176, 2]];
  for (const [x, s, k] of SOL) {
    const cae = tramo(t, NIEGA + k * 0.15, NIEGA + k * 0.15 + 0.3), sienta = k === 1 && t > W(29.5);
    const op = { dir: 1, enfado: t > NIEGA, sostiene: cae === 0 ? [x + 17, s - 13] : false, habla: t > NIEGA + 0.4 && t < W(30.0) && parla(t, k) };
    let r; if (sienta) r = arrodillado(EL.soldadoAM, x, s, t, hex('#a8302a'), { ...op, quieto: false }); else { r = R.actor(EL.soldadoAM, x, s, t, op); sombra(x + 7, s + 1, 6); }
    if (cae === 0) escudo(r.mano[0] + 2, r.mano[1]); else if (cae < 1) escudo(lerp(x + 19, x + 20, cae), lerp(s - 13, s - 2, cae * cae)); else escudo(x + 20, s - 1, true);
  }
  const va = tramo(t, W(31.6), W(33.3)), xa = lerp(164, 196, ease(va));
  R.actor(EL.alejandroAM, ri(xa), 164, t, { dir: va > 0 ? 1 : -1, anda: va > 0 && va < 1, dedo: t < NIEGA + 0.5, habla: t < NIEGA && parla(t), sorpresa: t > NIEGA && t < W(29.4), triste: t > W(29.4) }); sombra(ri(xa) + 7, 165, 6);
  T.indiaDelante(R, t, o);
};

// ── 8 · la cresta: el océano soñado más allá de los montes ──
const ond = (x, a, b, c) => 0.55 * Math.sin(x * a + 2) + 0.3 * Math.sin(x * b + 5) + 0.15 * Math.sin(x * c + 1);
const TOP8 = (x) => 92 - 26 * (0.5 + 0.5 * ond(x, 0.03, 0.07, 0.17)) + Math.sin(x * 0.31) * 0.8;
const TOPm = (x) => 116 - 16 * (0.5 + 0.5 * ond(x + 90, 0.024, 0.061, 0.13));
const TOPc = (x) => 136 - 10 * (0.5 + 0.5 * ond(x + 200, 0.04, 0.09, 0.21));
const p8 = (t) => {
  fijo('cresta', () => {
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const u = x / 320, v = Math.min(1, y / 96); let c = mez(mez(hex('#2e3650'), hex('#5e6a84'), v), mez(hex('#6a8ab8'), hex('#f4d8a0'), v), u * u); if (!tr(x, y, (u * 7 + v * 5) % 1)) c = mez(c, K, 0.04); R.pset(x, y, c); }
    halo(296, 92, 26, hex('#ffe8b0'), 0.6, 0.3);
    cordillera(TOP8, hex('#8494ae'), hex('#5a6a86'), hex('#c8d4e8'), hex('#4a5672'), 81, 1, 8);
    for (let y = 92; y < 124; y++) for (let x = 0; x < 320; x++) if (tr(x, y, 0.42 - Math.abs(y - 106) / 36)) aclara(x, y, hex('#dce4ee'), 0.45);
    cordillera(TOPm, hex('#5a7298'), hex('#3e5478'), hex('#8aa4c8'), hex('#33466a'), 84, 1, 0);
    for (let y = 112; y < 140; y++) for (let x = 0; x < 320; x++) if (tr(x, y, 0.34 - Math.abs(y - 124) / 40)) aclara(x, y, hex('#c8d4e0'), 0.4);
    cordillera(TOPc, hex('#3e5a52'), hex('#2a4040'), hex('#6a8a6a'), hex('#22343a'), 87, 1, 0);
    for (let k = 0; k < 70; k++) { const x = ri(hh(k, 1, 88) * 319), y = ri(TOPc(x)) + 1 + ri(hh(k, 2, 88) * 18); ps(x, y, hex('#2a3a30')); ps(x, y - 1, hex('#4a6a4a')); ps(x + 1, y, hex('#22303a')); }
    // la roca de la cresta donde está Alejandro, con matas y líquenes
    const TR = (x) => x < 128 ? 136 + Math.sin(x * 0.2) * 1.5 : 136 + (x - 128) * 0.62 + Math.sin(x * 0.1) * 3;
    for (let x = 0; x < 320; x++) { const top = ri(TR(x)); for (let y = top; y < 180; y++) { const e = (y + ri(x * 0.3)) % 7, d = y - top; let c = y === top ? hex('#b8ae9a') : e === 0 ? hex('#4a4440') : hh(x >> 1, y >> 1, 73) > 0.55 ? hex('#6a645c') : hex('#7a746a'); if (d > 0 && d < 3) c = mez(c, hex('#a89e8a'), 0.4); if (hh(x >> 2, y >> 2, 77) > 0.86) c = mez(c, hex('#8a9a5a'), 0.45); R.pset(x, y, c); } }
    for (let k = 0; k < 9; k++) { const x = 14 + k * 33 + ri(hh(k, 1, 78) * 12), y = ri(TR(x)) + 8 + ri(hh(k, 2, 78) * 24); if (y > 176) continue; R.linea(x, y, x + 5 + (k % 3), y + 2, hex('#3a3430')); ps(x + 1, y - 1, hex('#a8a090')); }
    for (let k = 0; k < 34; k++) { const x = ri(hh(k, 1, 74) * 310), top = ri(TR(x)); for (let j = 0; j < 4; j++) ps(x + (j % 2), top - j, j > 2 ? hex('#8aa84a') : hex('#5a7a3a')); ps(x - 1, top - 1, hex('#4a6a32')); }
    sombra(20, 160, 10, 0.35); R.disco(20, 155, 7, hex('#5a544c')); R.disco(18, 153, 5, hex('#8a8274')); ps(16, 151, hex('#b8ae9a'));
  });
  // EL OCÉANO que imagina: aparece detrás de los montes nevados, con bordes suaves, olas y brillos
  const oc = ease(tramo(t, W(33.66), W(34.8)));
  if (oc > 0) for (let x = 0; x < 320; x++) { const ys = TOP8(x); for (let y = 54; y < ys; y++) { const a = oc * Math.min(1, (y - 53) / 4, x / 50, (319 - x) / 50); if (!tr(x, y, a)) continue; const w = (y % 3 === 0) && hh((x + ri(t * 7 * (y % 2 ? 1 : -1))) >> 3, y, 75) > 0.62; R.pset(x, y, y <= 55 ? hex('#c8e0f4') : w ? hex('#a8d8f4') : mez(hex('#4a8ac4'), hex('#2a5a98'), Math.min(1, (y - 56) / 24))); } }
  if (oc > 0.6) for (let k = 0; k < 12; k++) { const x = 40 + hh(k, 1, 75) * 240, y = 58 + hh(k, 2, 75) * 12; if (y < TOP8(x) - 1 && Math.sin(t * 5 + k * 2) > 0.6) estrella(x, y, 0.5, BL); }
  R.recorte([0, 22, 170, 52]); nubesC(t, [[0, 36, 34, 2], [100, 44, 26, 1.6], [210, 32, 22, 2.2]], hex('#2a3044'), hex('#454c60'), hex('#68708a')); R.recorte(null);
  cirros(t, [[150, 30, 60, 1.2], [240, 40, 44, 0.9]], hex('#f8e0c0'), 0.4);
  lluvia(t, 40, hex('#c8d0e0'), 22, 179, 76, 6, 1.4, 0.3, 0, 110, 0.35);
  { const a = t * 0.5; pajaro(ri(200 + Math.cos(a) * 30), ri(84 + Math.sin(a) * 6), t, hex('#2a2a36'), 1); }
  if (oc > 0.5) pajaros(t, [[120, 62, 6, 1], [130, 64, 6, 2]], hex('#f4f6fa'));
  // el camino de puntos dorados hasta el mar («a few days away»)
  const cam = tramo(t, W(35.6), W(36.7));
  for (let k = 0; k < 28; k++) { const u = k / 27; if (u > cam) break; const x = lerp(112, 236, u), y = lerp(132, 68, u) - Math.sin(u * Math.PI) * 18; if (k % 2 === 0) { ps(x, y, hex('#f8d860')); ps(x + 1, y, hex('#c89a30')); ps(x, y + 1, hex('#8a6a20')); } }
  if (cam >= 1) { const b = 0.5 + 0.5 * Math.sin(t * 6); halo(236, 66, 6, hex('#fff0a0'), b, 0.6); estrella(236, 66, b); }
  const va = tramo(t, P8, W(34.4)), xa = lerp(40, 94, ease(va));
  R.actor(EL.alejandroAM, ri(xa), 137, t, { dir: 1, anda: va > 0 && va < 1, dedo: t > W(34.1) && t < W(37.9), sonrisa: t > W(34.6), sorpresa: t > W(33.7) && t < W(34.6) }); sombra(ri(xa) + 7, 138, 6);
  { const sw = Math.sin(t * 1.4) * 1.5; estandarte(66, 137, t, { largo: 26, ancho: 10, tipo: 1 }); }
  for (let k = 0; k < 8; k++) { const x = 4 + k * 7, sw = Math.sin(t * 2 + k) * 1.5; for (let j = 0; j < 12; j++) ps(x + sw * j / 12, 179 - j, j > 8 ? hex('#8aa84a') : hex('#4a6a32')); }
};

// ── 9 · el recuerdo: Aristóteles y su tablero del mundo ──
const p9 = (t) => {
  fijo('liceo', () => {
    for (let y = 0; y < 140; y++) for (let x = 0; x < 320; x++) { let c = mez(hex('#d8b890'), hex('#c8a47a'), y / 140 + (hh(x >> 2, y >> 2, 81) - 0.5) * 0.1); if (y >= 112) c = (x + y) % 23 === 0 ? hex('#6a2a1a') : hex('#8a3424'); if (y === 112 || y === 113) c = hex('#3a1a12'); R.pset(x, y, c); }
    for (let x = 0; x < 320; x++) for (let y = 30; y <= 35; y++) { const m = ((x >> 2) + (y - 30)) % 4; R.pset(x, y, y === 30 || y === 35 ? hex('#5a2a1a') : (m === 0 || ((x >> 1) % 4 === 0)) ? hex('#2a3a6a') : hex('#e8d4a8')); }
    // los nichos de los rollos
    rr(8, 40, 96, 120, hex('#5a3a22')); for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) { const x = 11 + i * 14, y = 43 + j * 15; rr(x, y, x + 11, y + 12, hex('#2a1a10')); for (let k = 0; k < 3; k++) { R.disco(x + 3 + k * 3, y + 9 - (k % 2) * 3, 2, k % 2 ? hex('#e8d8b0') : hex('#d0bc90')); ps(x + 3 + k * 3, y + 9 - (k % 2) * 3, hex('#8a6a3a')); } if ((i + j) % 3 === 0) ps(x + 6, y + 12, hex('#a8302a')); }
    // la ventana con el olivo
    rr(118, 42, 160, 92, hex('#5a3a22')); for (let y = 45; y <= 89; y++) for (let x = 121; x <= 157; x++) R.pset(x, y, mez(hex('#8ab8e0'), hex('#d8e8f0'), (y - 45) / 44)); sierra(121, 157, 89, 10, 0.2, 82, hex('#8aa070'), hex('#7a9060'));
    rr(138, 45, 139, 89, hex('#5a3a22'));
    // el TABLERO DEL MUNDO: la tierra en óvalo, el mar de dentro, los ríos, las montañas del este, y el OCÉANO alrededor
    rr(194, 50, 304, 128, hex('#4a2a14')); rr(196, 52, 302, 126, hex('#e8d8b0'));
    for (let y = 54; y <= 124; y++) for (let x = 198; x <= 300; x++) { const dx = (x - 249) / 49, dy = (y - 89) / 33, d = dx * dx + dy * dy; if (d <= 1 && d > 0.62) R.pset(x, y, (x + y * 2) % 7 === 0 ? hex('#8ac0e8') : hex('#3a7ab8')); else if (d <= 0.62) R.pset(x, y, hh(x >> 1, y >> 1, 83) > 0.7 ? hex('#c8a86a') : hex('#d8bc80')); }
    R.disco(232, 92, 7, hex('#3a7ab8')); R.disco(238, 88, 5, hex('#3a7ab8')); R.disco(226, 96, 4, hex('#3a7ab8'));
    R.linea(252, 86, 262, 100, hex('#3a7ab8')); R.linea(256, 84, 266, 98, hex('#3a7ab8'));
    for (const [x, y] of [[274, 78], [280, 84], [276, 92], [282, 98], [270, 86]]) { R.poligono([[x - 4, y + 3], [x, y - 4], [x + 4, y + 3]], hex('#6a4a2a')); ps(x, y - 3, BL); ps(x - 1, y - 2, BL); }
    // el atril y la mesa del alumno; el suelo de losas
    for (let y = 140; y < 180; y++) for (let x = 0; x < 320; x++) { const bx = Math.floor((x - 160) * 40 / (y - 100) / 14), by = Math.floor((y - 140) / 9); R.pset(x, y, ((x - 160) * 40 / (y - 100)) % 14 < 0.9 || (y - 140) % 9 === 0 ? hex('#8a7a62') : (bx + by) % 2 ? hex('#c8b898') : hex('#b8a888')); }
    rr(146, 126, 160, 128, hex('#6a4024')); R.linea(153, 128, 153, 158, hex('#5a3a22')); R.linea(152, 128, 152, 158, hex('#7a5232')); rr(146, 158, 160, 159, hex('#5a3a22')); rr(147, 124, 159, 125, hex('#e8dcb8')); sombra(153, 160, 7);
    for (let k = 0; k < 6; k++) R.disco(30 + k * 5, 176, 2, hex('#d8c8a0'));
    rr(0, 0, 319, 9, hex('#4a2a14')); rr(0, 8, 319, 9, hex('#2a160a')); for (let x = 0; x < 320; x++) if (hh(x >> 3, 1, 85) > 0.6) ps(x, 3 + (x >> 3) % 4, hex('#6a4024'));
    for (const x of [20, 110, 180, 300]) { rr(x - 4, 10, x + 4, 15, hex('#5a3418')); rr(x - 4, 10, x + 4, 10, hex('#7a4a24')); }
    for (let k = 0; k < 40; k++) { const x = ri(hh(k, 1, 86) * 319), y = 12 + ri(hh(k, 2, 86) * 96); if ((x > 6 && x < 98) || (x > 116 && x < 162) || (x > 192 && x < 306)) continue; R.linea(x, y, x + 2 + (k % 3), y + 1 + (k % 2), hex('#b89870')); }
    rr(172, 60, 174, 66, hex('#3a2a1a')); R.linea(173, 66, 180, 66, hex('#3a2a1a')); R.disco(181, 68, 2, hex('#b8863a')); rr(179, 69, 183, 70, hex('#8a6020'));
    for (const [x, y] of [[166, 44], [176, 48], [186, 42]]) { R.disco(x, y, 3, hex('#f0e0c8')); ps(x, y - 2, hex('#c8a888')); R.linea(x - 2, y, x + 2, y, hex('#c8a888')); ps(x, y + 3, hex('#8a6a4a')); }
    rr(166, 84, 186, 86, hex('#6a4024')); R.disco(176, 80, 4, hex('#6a5a4a')); R.disco(173, 78, 2, hex('#6a5a4a')); ps(172, 77, hex('#e8c040')); R.linea(170, 78, 167, 79, hex('#c89a3a')); R.linea(178, 82, 182, 77, hex('#4a3a2a')); R.linea(176, 84, 176, 86, hex('#3a2a1a'));
    for (const [x, h] of [[104, 22], [114, 18], [312, 20]]) { sombra(x, 141, 6, 0.4); for (let j = 0; j < h; j++) { const w = ri(Math.sin(j / h * Math.PI) * 5) + 1; for (let i = -w; i <= w; i++) ps(x + i, 140 - j, i < -w + 2 ? hex('#d88a5a') : hex('#b8663a')); } rr(x - 2, 140 - h - 2, x + 2, 140 - h, hex('#8a4a2a')); R.linea(x - 4, 140 - ri(h * 0.5), x + 4, 140 - ri(h * 0.5), hex('#8a3a1a')); }
  });
  // la luz de la ventana con motas, el gato y su cola, el olivo que se mueve
  for (let k = 0; k < 16; k++) { const x = 124 + ((hh(k, 1, 84) * 60 + t * 3) % 60), y = 92 + hh(k, 2, 84) * 50; aclara(x + (y - 92) * 0.3, y, hex('#fff4d8'), 0.5); }
  for (let k = 0; k < 6; k++) { const sw = Math.sin(t * 1.2 + k) * 1.5; R.disco(ri(126 + k * 6 + sw), ri(50 + (k % 3) * 4), 3, k % 2 ? hex('#6a8a4a') : hex('#8aa860')); }
  { rr(70, 34, 84, 39, hex('#6a5a4a')); R.disco(84, 34, 3, hex('#6a5a4a')); ps(85, 31, hex('#6a5a4a')); ps(83, 31, hex('#6a5a4a')); ps(84, 34, hex('#f0d060')); const c = Math.sin(t * 2.4) * 3; for (let j = 0; j < 7; j++) ps(70 - j * 0.6, 38 + j + (j > 4 ? c * 0.4 : 0), hex('#6a5a4a')); }
  // el alumno, detrás de su mesa
  R.actor(EL.alejandroJovenAM, 34, 160, t, { dir: 1, sonrisa: t > W(41.6), sorpresa: t > W(41.3) && t < W(41.6), habla: t > W(39.5) && t < W(40.3) && parla(t, 2) });
  rr(20, 146, 70, 150, hex('#7a5232')); rr(20, 146, 70, 146, hex('#a87a4a')); rr(22, 151, 25, 166, hex('#5a3a22')); rr(65, 151, 68, 166, hex('#5a3a22')); rr(36, 143, 50, 145, hex('#e8dcb8')); for (let x = 20; x <= 70; x++) osc(x, 167, 0.35);
  // Aristóteles: escribe en el atril, se vuelve al tablero y señala las montañas del borde
  const vu = t > W(39.4), va = tramo(t, W(39.5), W(40.4)), xa = lerp(162, 186, ease(va));
  const ar = R.actor(EL.aristotelesAM, ri(xa), 164, t, { dir: vu ? 1 : -1, anda: va > 0 && va < 1, sostiene: !vu ? [154, 126] : t > W(40.5) && t < W(41.25) ? true : false, dedo: t > W(41.25), habla: t > W(40.6) && t < W(42.5) && parla(t) }); sombra(ri(xa) + 7, 165, 6);
  if (!vu) { const [mx, my] = ar.mano; R.linea(mx, my, mx - 2, my - 4, hex('#3a2a1a')); }
  if (t > W(40.5) && t < W(41.25)) { const [mx, my] = ar.mano; rr(mx - 1, my - 6, mx + 1, my, hex('#e8dcb8')); ps(mx, my - 7, hex('#8a6a3a')); }
  // la línea de la vista: de la cumbre del borde al océano
  const vi = tramo(t, W(41.6), W(42.4)); if (vi > 0) { for (let k = 0; k < 14; k++) { const u = k / 13; if (u > vi) break; const x = ri(lerp(276, 300, u)), y = ri(lerp(74, 66, u)); if (k % 2 === 0) { ps(x, y, hex('#e83a2a')); ps(x + 1, y, hex('#e83a2a')); ps(x, y - 1, hex('#ff8060')); } } if (vi >= 1) { estrella(300, 66, 0.6 + 0.4 * Math.sin(t * 6), hex('#ffe080')); } ps(276, 72, hex('#1a1a1a')); ps(275, 72, BL); ps(277, 72, BL); }
  sepia(0.55); vineta(1);
};

// ── 10 · la tienda: se encierra; tres días y tres noches ──
const p10 = (t) => {
  const cierra = ease(tramo(t, W(43.85), W(44.6))), abre = ease(tramo(t, W(48.35), W(48.88)));
  const ab = Math.max(1 - cierra, abre * 0.4), so = ease(tramo(t, W(44.7), W(45.1))) * (1 - abre);
  const o = { encuadre: 'hifasis', camara: 'cerca', abierta: ab, sombra: so }, g = T.india(R, t, o);
  if (g.hueco && ab > 0.05) { const [x0, y0, x1, y1] = g.hueco, wc = ri((1 - ab) * 17 + 2) * 1.4; R.recorte([ri(x0 + wc), y0, ri(x1 - wc), y1]); R.actor(EL.alejandroAM, 189, g.sueloDentro, t, { dir: -1, triste: true }); R.recorte(null); }
  // el guardia de la puerta, con su sarisa
  const NO = W(47.55), gu = R.actor(EL.soldadoAM, 226, 162, t, { dir: -1, sostiene: t > NO && t < NO + 0.9 ? false : true, dedo: t > NO && t < NO + 0.9 }); sombra(233, 163, 6);
  if (!(t > NO && t < NO + 0.9)) { const [mx, my] = gu.mano; R.linea(mx, my + 6, mx, my - 46, hex('#6a4a2a')); ps(mx, my - 47, hex('#e0e0e8')); ps(mx, my - 48, hex('#e0e0e8')); }
  // un soldado se acerca con un cuenco; el guardia no le deja pasar
  const ve = tramo(t, W(46.3), W(47.4)), vu = tramo(t, NO + 0.5, NO + 1.4), xs = lerp(20, 150, ease(ve)) - lerp(0, 150, ease(vu));
  if (ve > 0 && vu < 1) { const sd = R.actor(EL.soldadoAM, ri(xs), 166, t, { dir: vu > 0 ? -1 : 1, anda: (ve > 0 && ve < 1) || (vu > 0 && vu < 1), sostiene: true, triste: t > NO }); sombra(ri(xs) + 7, 167, 6); const [mx, my] = sd.mano; R.disco(mx, my, 2, hex('#8a5a2a')); rr(mx - 2, my - 1, mx + 2, my - 1, hex('#e8dcb8')); }
  T.indiaDelante(R, t, o);
  // tres días y tres noches
  const d0 = W(45.0), d1 = W(48.25), ph = cl((t - d0) / (d1 - d0)) * 3, noche = t > d0 && t < d1 ? Math.pow(Math.sin(ph * Math.PI), 2) : 0;
  if (noche > 0.02) { tintar(hex('#101838'), 0.55 * noche); if (noche > 0.4) halo(196, 128, 22, hex('#ffd890'), noche * 0.8, 0.35); }
  if (t > d0 + 0.2) { const n = Math.min(3, Math.floor(ph + 0.5) + 1), u = (ph + 0.5) % 1; R.numero(String(n), 56, 80, { tam: 16, centro: true }); if (u < 0.15 && t < d1) halo(56, 72, 12, hex('#fff0a0'), 1 - u / 0.15, 0.5); }
};

// ── 11 · el mapa de cerca: Atom da la vuelta a la ficha de avance; el océano se borra ──
const p11 = (t) => {
  const pa = pasos(), CEDE = W(50.72), VUELVE = W(51.54), BAJA = W(52.6);
  const oc = 1 - ease(tramo(t, W(51.6), W(53.0)));
  const g = T.mapaRuta(R, t, { camara: 'cerca', centro: 'hifasis', luz: 'lampara', ruta: pa.hifasis ?? 1, oceano: oc });
  const [hx, hy] = g.lugares.hifasis, dest = [hx - 60, hy + 12];
  // la flecha dorada de la vuelta, punteada, hacia el oeste
  const fl = tramo(t, VUELVE, BAJA); R.recorte(g.mapa);
  for (let k = 0; k < 30; k++) { const u = k / 29; if (u > fl) break; const x = lerp(hx - 6, dest[0] - 6, u), y = lerp(hy + 2, dest[1] + 2, u) - Math.sin(u * Math.PI) * 6; if (k % 3 !== 2) { R.disco(ri(x), ri(y), 1, hex('#f0c040')); ps(ri(x), ri(y) - 1, hex('#fff0a0')); } }
  if (fl >= 1) { const x = dest[0] - 8, y = dest[1] + 2; for (let i = 0; i < 6; i++) { ps(x + i, y - i * 0.8, hex('#f0c040')); ps(x + i, y + i * 0.8, hex('#f0c040')); ps(x + i, y - i * 0.8 + 1, hex('#a8822a')); } }
  R.recorte(null);
  // Atom: piensa junto a la ficha; la coge al ceder; la lleva hacia atrás y la deja
  const lev = ease(tramo(t, CEDE, CEDE + 0.3)), lleva = ease(tramo(t, VUELVE, BAJA - 0.15));
  const ax = lerp(hx - 34, dest[0] - 34, lleva);
  const pose = lleva > 0 && lleva < 1 ? 'camina' : t > CEDE && t < BAJA + 0.1 ? 'sostiene' : t > BAJA + 0.3 ? 'senala' : 'piensa';
  const ra = T.AT.atom(R, ri(ax), 150, t, { s: 2, dir: lleva > 0 && lleva < 1 ? -1 : 1, pose, cara: t > BAJA ? 'sonrisa' : t > CEDE ? 'triste' : 'normal', habla: E.energia(t) });
  let fx = hx, fy = hy; if (t > CEDE && t < BAJA) { const [mx, my] = ra.mano; fx = lerp(hx, mx + 2, lev); fy = lerp(hy, my - 4, lev); } else if (t >= BAJA) { const u = ease(tramo(t, BAJA, BAJA + 0.15)); fx = dest[0]; fy = dest[1] - 4 * (1 - u); }
  T.c_ficha(R, ri(fx), ri(fy), t, { s: 2, tipo: 'macedonia' });
  { const u = (t - BAJA - 0.1) / 0.5; if (u > 0 && u < 1) R.anillo(dest[0] + 0.5, dest[1] + 0.5, 8 + u * 12, u < 0.5 ? hex('#fff0a0') : hex('#e0b440'), 2); }
};

// ── 12 · Gedrosia: la columna cruza el desierto ──
const p12 = (t) => {
  const o = { encuadre: 'gedrosia', camara: 'general' }; T.india(R, t, o);
  const dx = (t - P12) * 22;
  const M = [[-12, 172, 'sol', 0], [28, 164, 'al', 1], [62, 176, 'mula', 2], [96, 168, 'sol', 3], [130, 162, 'sol', 4]].sort((a, b) => a[1] - b[1]);
  for (const [x0, s, q, k] of M) { const x = ri(x0 + dx);
    if (q === 'mula') { sombra(x + 13, s + 1, 12, 0.38); R.caballo(x, s, t, { dir: 1, color: hex('#7a6a5a') }); for (let i = 4; i <= 20; i++) ps(x + i, s - 14, hex('#a8302a')); rr(x + 6, s - 18, x + 16, s - 14, hex('#c8b080')); continue; }
    R.actor(q === 'al' ? EL.alejandroAM : EL.soldadoAM, x, s, t, { dir: 1, anda: true, triste: q !== 'al', dedo: k === 3 && Math.sin(t * 1.3) > 0.6 }); sombra(x + 7, s + 1, 6); }
  T.indiaDelante(R, t, o);
};

// ── 13 · la sombra de la roca: el odre vacío ──
const p13 = (t) => {
  fijo('roca', () => {
    degradado(0, 319, [[0, hex('#7a9ac0')], [54, hex('#d8dcd8')], [104, hex('#fff6e0')]]);
    halo(236, 36, 26, BL, 0.8, 0.5); R.disco(236, 36, 9, hex('#fffcf0')); R.disco(236, 36, 7, BL);
    sierra(150, 319, 100, 22, 0.03, 91, hex('#d8b088'), hex('#c49a74'));
    for (let y = 100; y < 180; y++) for (let x = 0; x < 320; x++) { const u = (y - 100) / 80, o2 = Math.sin(x * 0.12 + y * 0.9 + Math.sin(x * 0.02) * 4); let c = mez(hex('#f0d49c'), hex('#d8b47a'), u + (hh(x >> 2, y >> 1, 92) - 0.5) * 0.12); if (o2 > 0.88) c = mez(c, hex('#fff0c8'), 0.6); else if (o2 < -0.9) c = mez(c, hex('#b8945e'), 0.35); R.pset(x, y, c); }
    // la gran roca de arenisca, con su visera, los estratos y la sombra al pie
    const borde = (y) => y < 40 ? 0 : y < 60 ? 30 + (y - 40) * 4 : y < 100 ? 110 + (y - 60) * 0.9 : y < 128 ? 146 - (y - 100) * 0.8 : 124 + (y - 128) * 0.4;
    for (let y = 30; y < 150; y++) { const xb = borde(y); for (let x = 0; x <= xb; x++) { const e = (y + ri(Math.sin(x * 0.05) * 3)) % 9, lado = x > xb - 4; let c = e < 1 ? hex('#8a5a3a') : e < 4 ? hex('#c88a5a') : hex('#b87a4a'); if (lado) c = hex('#d8a070'); if (y > 118 && x > xb - 30) c = mez(c, K, 0.25); if (hh(x >> 1, y, 93) > 0.94) c = hex('#6a4028'); R.pset(x, y, c); } }
    for (let y = 30; y < 36; y++) for (let x = 0; x < 120 - (y - 30) * 6; x++) R.pset(x, y, hex('#d8a070'));
    for (let y = 30; y < 150; y++) { const xb = borde(y); for (let k = 0; k < 26; k++) { const x = ri(hh(k, 1, 95) * xb), y0 = 40 + ri(hh(k, 2, 95) * 50), L = 8 + ri(hh(k, 3, 95) * 26); if (y > y0 && y < y0 + L && x < xb - 2 && tr(x, y, 0.8 - (y - y0) / L)) osc(x, y, 0.22); } }
    for (let y = 136; y < 166; y++) { const xe = 170 - (y - 136) * 0.8 + Math.sin(y * 0.7) * 2; for (let x = 0; x < xe + 8; x++) { const a = x < xe - 4 ? 1 : (xe + 8 - x) / 12; if (tr(x, y, a)) osc(x, y, 0.3); } }
    for (const [x, y] of [[262, 172], [178, 142], [312, 166], [120, 176]]) { sombra(x, y + 1, 6, 0.35); for (let k = 0; k < 8; k++) R.linea(x, y, x - 6 + k * 1.7, y - 3 - (k % 3) * 2, k % 2 ? hex('#8a6a3a') : hex('#6a4a2a')); ps(x - 3, y - 5, hex('#a8a050')); ps(x + 3, y - 6, hex('#a8a050')); }
    // cascos y una sarisa abandonados en la arena; una rueda medio enterrada
    for (const [x, y] of [[226, 150], [262, 158], [292, 146]]) { for (let i = -4; i <= 4; i++) for (let j = -3; j <= 0; j++) if ((i / 4.5) ** 2 + (j / 3.5) ** 2 <= 1) ps(x + i, y + j, j < -2 ? hex('#f0d080') : hex('#b8863a')); for (let i = -4; i <= 4; i++) ps(x + i, y + 1, hex('#d8b47a')); }
    R.linea(240, 160, 300, 128, hex('#6a4a2a')); R.linea(240, 161, 300, 129, hex('#8a6a3a'));
    for (let a = Math.PI; a < Math.PI * 2; a += 0.1) { ps(200 + Math.cos(a) * 9, 168 + Math.sin(a) * 9, hex('#6a4a2a')); ps(200 + Math.cos(a) * 8, 168 + Math.sin(a) * 8, hex('#8a6a3a')); } for (let k = 0; k < 4; k++) { const a = Math.PI + k * 0.8 + 0.3; R.linea(200, 168, ri(200 + Math.cos(a) * 8), ri(168 + Math.sin(a) * 8), hex('#6a4a2a')); }
  });
  cirros(t, [[120, 20, 80, 1], [220, 30, 60, 1.4]], BL, 0.5);
  // la reverberación del calor en el horizonte
  for (let y = 96; y < 112; y++) { const d = ri(Math.sin(t * 6 + y * 0.9) * 1.2); if (d) for (let x = 170; x < 319; x++) R.pset(x, y, R.pget(Math.min(319, Math.max(0, x + d)), y)); }
  { const a = t * 0.6; for (const [cx, cy, r] of [[190, 64, 30], [150, 52, 18]]) { const x = ri(cx + Math.cos(a + r) * r), y = ri(cy + Math.sin(a + r) * r * 0.3); for (let i = -4; i <= 4; i++) ps(x + i, y + Math.abs(i) * (Math.sin(t * 2) > 0 ? -0.4 : 0.3), hex('#3a2a2a')); ps(x, y + 1, hex('#3a2a2a')); } }
  for (let k = 0; k < 18; k++) { const x = (hh(k, 1, 94) * 340 + t * 40) % 340 - 10, y = 160 + hh(k, 2, 94) * 18; ps(x, y, hex('#fff4d8')); ps(x - 1, y, hex('#f0dcb0')); }
  // la mula en la sombra
  sombra(130, 159, 12, 0.3); R.caballo(116, 158, t, { dir: -1, color: hex('#7a6a5a') });
  // los dos soldados sentados contra la roca
  const SED = W(63.76);
  const s1 = arrodillado(EL.soldadoAM, 36, 156, t, hex('#a8302a'), { dir: 1, quieto: false, sostiene: [52, 128 + ri(Math.sin(t * 14) * (t < SED + 0.3 ? 1.5 : 0))], triste: t > SED + 0.2 });
  { const [mx, my] = s1.mano; R.disco(mx, my - 4, 3, hex('#8a5a2a')); R.disco(mx - 1, my - 5, 2, hex('#a87a4a')); rr(mx - 1, my, mx + 1, my + 1, hex('#6a4020')); const u = tramo(t, SED, SED + 0.6); if (u > 0 && u < 1) { ps(mx, my + 2 + u * 22, hex('#7ab8e8')); ps(mx, my + 3 + u * 22, hex('#c8e4f8')); } if (u >= 1 && u < 2) ps(mx, my + 25, hex('#a88a5a')); }
  arrodillado(EL.soldadoAM, 76, 160, t, hex('#a8302a'), { dir: 1, quieto: false, dedo: Math.sin(t * 5) > 0, triste: true });
  // Alejandro pasa a pie con su gente, y los mira
  const va = tramo(t, P13, W(63.6)), xa = lerp(330, 182, va);
  R.actor(EL.alejandroAM, ri(xa), 170, t, { dir: -1, anda: va > 0 && va < 1, triste: t > W(62.0) }); sombra(ri(xa) + 7, 171, 6);
  R.actor(EL.soldadoAM, ri(xa) + 24, 166, t, { dir: -1, anda: va > 0 && va < 1, triste: true }); sombra(ri(xa) + 31, 167, 6);
};

// ── 14 · el charco: «!» y el casco que se llena ──
const p14 = (t) => {
  const o = { encuadre: 'gedrosia', camara: 'cerca' }; T.india(R, t, o);
  const AGUA = W(69.58), LLENA = W(70.34);
  const va = tramo(t, W(64.4), W(69.2)), xa = lerp(-20, 110, va), xb = lerp(-50, 70, tramo(t, W(64.8), W(69.4)));
  R.actor(EL.soldadoAM, ri(xb), 172, t, { dir: 1, anda: xb < 70, dedo: t > AGUA + 0.1, sonrisa: t > AGUA + 0.2, triste: t < AGUA }); sombra(ri(xb) + 7, 173, 6);
  let ra;
  if (t < AGUA + 0.25) { ra = R.actor(EL.soldadoAM, ri(xa), 166, t, { dir: 1, anda: va < 1, sorpresa: t > AGUA - 0.1, sostiene: true, triste: t < AGUA - 0.1 }); sombra(ri(xa) + 7, 167, 6); casco(ra.mano[0] + 2, ra.mano[1] - 1, { gira: 0 }); }
  else { const mete = ease(tramo(t, AGUA + 0.3, LLENA)); ra = arrodillado(EL.soldadoAM, 112, 164, t, hex('#a8302a'), { dir: 1, quieto: false, sostiene: [lerp(128, 134, mete), lerp(146, 154, mete)], sonrisa: true }); casco(ra.mano[0] + 2, ra.mano[1] + 1, { gira: mete * 0.4, agua: tramo(t, LLENA, LLENA + 0.3) }); }
  if (t > AGUA - 0.05 && t < AGUA + 0.9) R.bocadillo(ri(xa) + 8, 130, { icono: '!' });
  { const u = (t - LLENA) / 0.8; if (u > 0 && u < 1) for (let a = 0; a < 6.3; a += 0.25) aclara(146 + Math.cos(a) * (4 + u * 12), 152 + Math.sin(a) * (1 + u * 3), BL, 0.6 * (1 - u)); }
  T.indiaDelante(R, t, o);
};

// ── 15 · el ejército: le llevan el agua al rey en un casco ──
const p15 = (t) => {
  fijo('ejercito', () => {
    degradado(0, 319, [[0, hex('#9ab0c8')], [50, hex('#e0e2dc')], [98, hex('#f8f0d8')]]);
    halo(64, 42, 22, BL, 0.8, 0.5); R.disco(64, 42, 8, hex('#fffcf0')); R.disco(64, 42, 6, BL);
    sierra(0, 319, 92, 16, 0.025, 101, hex('#d8b088'), hex('#c49a74'), 0, BL, (x) => x > 270 ? 50 : 0);
    arena(0, 92, 319, 179, hex('#ecd09a'), hex('#d8b07a'), hex('#fff0c8'), hex('#b8945e'), 102);
    for (let x = 136; x <= 168; x++) { const top = 150 + ri(Math.abs(x - 152) * 0.18 + hh(x, 1, 103) * 1.5); for (let y = top; y <= 158; y++) R.pset(x, y, y === top ? hex('#d8a070') : (y + x) % 5 === 0 ? hex('#8a5a3a') : hex('#b87a4a')); } for (let x = 134; x <= 170; x++) osc(x, 159, 0.35);
  });
  for (let y = 86; y < 96; y++) { const d = ri(Math.sin(t * 6 + y * 0.9) * 1.2); if (d) for (let x = 0; x < 319; x++) R.pset(x, y, R.pget(Math.min(319, Math.max(0, x + d)), y)); }
  { const a = t * 0.55, x = ri(200 + Math.cos(a) * 34), y = ri(60 + Math.sin(a) * 8); for (let i = -4; i <= 4; i++) ps(x + i, y + Math.abs(i) * (Math.sin(t * 2) > 0 ? -0.4 : 0.3), hex('#3a2a2a')); }
  // las filas del ejército (se vuelven a mirar al rey)
  const MIRA = W(74.6);
  for (let f = 0; f < 5; f++) { const y = 104 + f * 8; for (let k = 0; k < 19; k++) { const x = 8 + k * 16 + (f % 2) * 8; if (x > 312) continue; const vuelve = t > MIRA + (Math.abs(x - 160) / 160) * 0.6; soldadito(x, y, t, { dir: vuelve ? (x < 160 ? 1 : -1) : 1, sarisa: (k + f) % 3 === 0, inclina: 2 + (k % 2), sombra: true }); } }
  estandarte(20, 132, t, { largo: 30, ancho: 12 }); estandarte(298, 132, t, { largo: 30, ancho: 12 });
  // los dos soldados que traen el casco; Alejandro lo coge
  const LLEGA = W(71.98), DA = W(73.3);
  const va = tramo(t, P15 + 0.1, LLEGA), x1 = lerp(330, 178, ease(va)), x2 = lerp(354, 204, ease(va));
  R.actor(EL.soldadoAM, ri(x2), 162, t, { dir: -1, anda: va > 0 && va < 1, sonrisa: t > DA }); sombra(ri(x2) + 7, 163, 6);
  const r1 = R.actor(EL.soldadoAM, ri(x1), 168, t, { dir: -1, anda: va > 0 && va < 1, sostiene: t < DA ? (t > LLEGA + 0.3 ? [ri(x1) - 6, 150] : true) : false, sonrisa: t > LLEGA }); sombra(ri(x1) + 7, 169, 6);
  const al = R.actor(EL.alejandroAM, 146, 152, t, { dir: 1, sostiene: t > DA ? true : t > LLEGA + 0.4 ? [166, 142] : false, sorpresa: t > LLEGA && t < DA, sonrisa: t > DA + 0.5 }); sombra(153, 153, 6);
  const [cx, cy] = t < DA ? r1.mano : al.mano; casco(cx + (t < DA ? -1 : 2), cy - 1, { agua: 1 });
  { const u = (t - W(72.54)) / 0.6; if (u > 0 && u < 1) for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28 + u; ps(cx + Math.cos(a) * (3 + u * 6), cy - 2 + Math.sin(a) * (2 + u * 4), hex('#fff6c0')); } }
};

// ── 16 · derrama el agua en la arena ──
const p16 = (t) => {
  fijo('derrama', () => {
    degradado(0, 319, [[0, hex('#4a6a9a')], [40, hex('#8aa0b8')], [84, hex('#e8d8b8')], [118, hex('#fff0c8')]]);
    halo(250, 50, 46, hex('#ffe8a0'), 0.8, 0.4); halo(250, 50, 24, hex('#fff6d0'), 0.9, 0.5); R.disco(250, 50, 12, hex('#ffe890')); R.disco(250, 50, 10, hex('#fffbe8'));
    // dunas lejanas en dos capas, luego la loma y el llano de arena con ondas
    cordillera((x) => 104 - 8 * (0.5 + 0.5 * Math.sin(x * 0.018 + 0.4)) - 3 * Math.sin(x * 0.07), hex('#e0b888'), hex('#d0a070'), hex('#f8dcb0'), hex('#b88a60'), 113, 1, 0);
    for (let x = 0; x < 320; x++) { const top = 112 + ri(Math.sin(x * 0.02 + 1) * 5 + Math.sin(x * 0.07) * 2); for (let y = top; y < 180; y++) { const u = (y - top) / 60, o2 = Math.sin(x * 0.14 + y * 1.0 + Math.sin(x * 0.03) * 3); let c = mez(hex('#e8c48a'), hex('#c89a62'), u + (hh(x >> 2, y >> 1, 111) - 0.5) * 0.12); if (y === top) c = hex('#fff0c8'); else if (o2 > 0.85) c = mez(c, hex('#fff0c8'), 0.5); else if (o2 < -0.88) c = mez(c, hex('#a87a4a'), 0.45); R.pset(x, y, c); } }
    // huellas del ejército, matas secas, piedras, un odre vacío y una lanza clavada
    for (let k = 0; k < 40; k++) { const x = 10 + k * 7.6 + (k % 2) * 3, y = 168 + (k % 2) * 3 + ri(Math.sin(k) * 1.5); ps(x, y, hex('#a87a4a')); ps(x + 1, y, hex('#a87a4a')); ps(x, y + 1, hex('#f8e0b0')); }
    for (const [x, y] of [[24, 158], [84, 174], [262, 170], [300, 152]]) { sombra(x, y + 1, 6, 0.35); for (let k = 0; k < 7; k++) R.linea(x, y, x - 5 + k * 1.6, y - 4 - (k % 3) * 2, k % 2 ? hex('#8a6a3a') : hex('#6a4a2a')); }
    for (const [x, y, w] of [[50, 166, 4], [236, 176, 5], [118, 172, 2], [286, 162, 3]]) { sombra(x, y + w - 1, w + 1, 0.4); R.disco(x, y, w, hex('#9a7a5a')); R.disco(x - 1, y - 1, Math.max(1, w - 2), hex('#c8a87a')); }
    sombra(272, 176, 9, 0.4); R.disco(270, 172, 6, hex('#7a5232')); R.disco(274, 174, 4, hex('#6a4426')); R.disco(268, 170, 3, hex('#9a6a42')); R.linea(264, 169, 260, 166, hex('#5a3a22'));
    R.linea(30, 172, 36, 132, hex('#6a4a30')); ps(36, 131, hex('#c8c8d0')); ps(36, 130, hex('#e8e8f0')); ps(37, 132, hex('#a8a8b0')); sombra(31, 173, 4, 0.35);
  });
  for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2 + t * 0.05; for (let r = 14; r < 56; r++) { const x = ri(250 + Math.cos(a) * r), y = ri(50 + Math.sin(a) * r * 0.85); if (y > 100 || !libre(x, y) || !tr(x, y, 0.5 - r / 120)) continue; aclara(x, y, BL, 0.35); } }
  cirros(t, [[10, 30, 80, 1.4], [140, 20, 60, 1]], BL, 0.45);
  for (let y = 100; y < 112; y++) { const d = ri(Math.sin(t * 6 + y * 0.9) * 1.2); if (d) for (let x = 0; x < 319; x++) R.pset(x, y, R.pget(Math.min(319, Math.max(0, x + d)), y)); }
  pajaros(t, [[60, 64, 10, 1], [74, 68, 10, 2]], hex('#3a3040'));
  // la fila del ejército en la loma, a contraluz; alzan las lanzas al final
  const VIVA = W(80.9);
  for (let k = 0; k < 40; k++) { const x = 4 + k * 8, top = 112 + ri(Math.sin(x * 0.02 + 1) * 5 + Math.sin(x * 0.07) * 2), alza = t > VIVA + (k % 5) * 0.08 ? 4 + ri(Math.abs(Math.sin(t * 6 + k)) * 2) : 0, c = hex('#6a5a5a');
    rr(x - 1, top - 6 - (alza ? 1 : 0), x + 1, top - 1, c); ps(x, top - 7 - (alza ? 1 : 0), c); if (k % 2 === 0) { R.linea(x + 2, top - 4, x + 3, top - 18 - alza, hex('#7a6a64')); ps(x + 3, top - 19 - alza, hex('#c8c8d0')); } }
  // Alejandro les da las gracias y derrama el agua
  const GRACIAS = W(76.68), VIERTE = W(77.4), FIN = W(78.7), DEVUELVE = W(80.7);
  const giro = t > VIERTE - 0.2 && t < DEVUELVE, inc = ease(tramo(t, VIERTE, VIERTE + 0.4)) * (1 - ease(tramo(t, FIN, FIN + 0.4)));
  const s1 = R.actor(EL.soldadoAM, 190, 166, t, { dir: -1, sorpresa: t > VIERTE + 0.1 && t < W(79.5), sonrisa: t > W(79.5), sostiene: t > DEVUELVE + 0.3 ? true : false }); sombra(197, 167, 6);
  R.actor(EL.soldadoAM, 212, 160, t, { dir: -1, sorpresa: t > VIERTE + 0.2 && t < W(79.6), sonrisa: t > W(79.6), dedo: t > VIERTE + 0.2 && t < VIERTE + 1.2 }); sombra(219, 161, 6);
  const al = R.actor(EL.alejandroAM, 146, 164, t, { dir: giro ? -1 : 1, sostiene: t < DEVUELVE + 0.3 ? (giro ? [136, 148] : t > DEVUELVE ? [178, 148] : true) : false, habla: t > GRACIAS && t < GRACIAS + 0.6 && parla(t), sonrisa: t > W(79.0) }); sombra(153, 165, 6);
  const enAl = t < DEVUELVE + 0.3, [hxm, hym] = enAl ? al.mano : s1.mano;
  casco(hxm + (giro ? -2 : 2), hym - 1, { gira: -inc * 1.6, agua: t < VIERTE + 0.2 ? 1 : 0 });
  // el chorro, la salpicadura y la mancha oscura que se extiende y humea
  const ch = tramo(t, VIERTE + 0.25, FIN + 0.2); if (ch > 0 && ch < 1) { const x0 = hxm - 8, y0 = hym + 1; for (let y = y0; y < 168; y++) { const w = Math.sin(t * 30 + y) > 0 ? 1 : 0; ps(x0 + w, y, hex('#3a8ad8')); ps(x0 + w + 1, y, hex('#7ab8e8')); if (y % 3 === 0) ps(x0 - 1 + w, y, BL); } for (let k = 0; k < 6; k++) { const u = (t * 3 + k / 6) % 1; ps(x0 + (k - 2.5) * u * 4, 167 - Math.sin(u * Math.PI) * 4, hex('#c8e4f8')); } }
  const mo = ease(tramo(t, VIERTE + 0.4, FIN + 0.6)); if (mo > 0) { const rx = 3 + mo * 9; for (let j = -2; j <= 2; j++) for (let i = -rx; i <= rx; i++) if ((i / rx) ** 2 + (j / 2.6) ** 2 <= 1) { const X = ri(hxm - 8 + i), Y = 168 + j; R.pset(X, Y, mez(R.pget(X, Y), hex('#6a4224'), 0.6 * (1 - tramo(t, W(81), W(82.7)) * 0.4))); } for (let k = 0; k < 4; k++) { const u = (t * 0.8 + k / 4) % 1; aclara(hxm - 12 + k * 3 + Math.sin(u * 6 + k) * 2, 165 - u * 16, BL, 0.4 * (1 - u) * mo); } }
};

const efectos = [
  [0.4, 'pajaros', { dur: 2 }], [W(0.9), 'pasos', { dur: 1.2 }],
  [W(7.6), 'brillo'],
  [W(10.35), 'brillo'], [W(14.7), 'toc'],
  [W(15.5), 'golpecito'], [W(17.45), 'toc'],
  [P5 + 0.1, 'lluvia', { dur: 4.5 }], [W(20.2), 'trueno'],
  [W(24.35), 'pop'], [W(27.6), 'chof'],
  [W(28.5), 'toc'], [W(28.7), 'publico', { dur: 1.2 }],
  [W(33.9), 'ola'],
  [W(40.56), 'papel'],
  [W(43.9), 'whoosh'], [W(45.6), 'tic'], [W(46.65), 'tic'], [W(47.7), 'tic'],
  [W(50.75), 'toc'], [W(51.6), 'whoosh'], [W(52.62), 'toc'],
  [P12 + 0.2, 'viento', { dur: 4 }],
  [W(63.8), 'golpecito'],
  [W(69.6), 'pop'], [W(70.35), 'burbujas'],
  [P15 + 0.2, 'pasos', { dur: 1.6 }], [W(72.55), 'brillo'], [W(74.7), 'publico', { dur: 1.2 }],
  [W(77.7), 'chof'], [W(81.0), 'publico', { dur: 1.6 }],
];
const año = (t) => t >= P12 ? -325 : -326;
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13], [P14, p14], [P15, p15], [P16, p16]], { efectos, año });
'''))

E['am-hefestion'] = ('Hefestión y Babilonia', '''// AM-HEFESTION (frases 29–31), 324 a. C. (cartela «324», barra en negativo); 323 desde Babilonia. Catorce planos:
// 1. fondo local: Ecbatana en su colina, las siete murallas de colores bajo el monte nevado, otoño; una caravana sube
//    por el camino de los álamos y un mensajero a caballo la adelanta hasta la puerta; destello del oro en «Ecbatana»;
// 2. fondo local: la antecámara de noche: el médico sale por la cortina de la alcoba y en «dies» niega con la cabeza;
//    Alejandro, que esperaba en el banco, se levanta; el criado deja la jarra en el suelo;
// 3. fondo local, recuerdo en sepia: el ninfeo de Mieza: los dos chicos llegan corriendo, se sientan en la roca de la
//    fuente en «grown up» y uno tira una piedrecita al estanque en «Mieza» (los anillos);
// 4. fondo local, recuerdo en sepia: la tienda de Darío: Sisigambis arrodillada ante Hefestión; Alejandro entra, la
//    levanta en «Sisygambis», señala a Hefestión y entre sus cabezas aparece «=» en «Alexander too»;
// 5. fondo local: la alcoba de Ecbatana: la cama vacía con el manto doblado; Alejandro arrodillado junto a ella; el
//    criado de la bandeja se para con la mano alzada del rey en «anyone near»; el vapor del cuenco se apaga;
// 6. fondo local: el templo del fuego: un mensajero trae la orden en «orders»; el mago cubre la llama del altar en «put
//    out»; por el arco, las hogueras de los montes se apagan una a una («across the whole empire»), la última en «dies»;
// 7. fondo local: Babilonia desde el jardín del palacio, el zigurat al fondo: ocho lunas cruzan el cielo («eight
//    months»), «323» en «323 BC»;
// 8. fondo local: el banquete: brindis en «Babylon»; en «fever» Alejandro se lleva la mano a la frente y se le cae la
//    copa; Ptolomeo se levanta en «after a banquet»;
// 9. fondo local: el patio ante la alcoba: los días y las noches pasan («day by day»); los soldados que esperan fuera
//    son cada vez más; la ventana encendida;
// 10. fondo local: los generales ante la cama de cortinas cerradas (no se ve a nadie dentro): Ptolomeo se inclina y
//    pregunta («?» en «asked him»); Pérdicas se acerca en «empire to»;
// 11. fondo local, inserto: la mesa con el mapa y la diadema en su cojín: cuatro manos se alargan hacia ella en «to the
//    strongest» y se quedan quietas; la lámpara se apaga en «no longer could»;
// 12. babilonia palacio general, noche, cola: los soldados entran por la puerta encendida, desfilan por la alfombra
//    hasta la cama (cortinas corridas), se inclinan y salen por la otra puerta («filed past his bed one by one»);
// 13. babilonia palacio cerca: un soldado ante la cama; el resplandor tras la cortina late dos veces («with his eyes»);
//    saluda y deja sitio al siguiente; «32» en «thirty-two»;
// 14. fondo local: otra azotea, bajo la Vía Láctea: el astrónomo graba su tablilla en «simply wrote»; una estrella
//    fugaz cruza en «had died».''', _conv('am-hefestion', COMUN5 + MIS + r'''
const H2 = W(5.82), H3 = W(10.34), H4 = W(14.8), H5 = W(19.54), H6 = W(23.48), H7 = W(29.26), H8 = W(33.16), H9 = W(37.46), H10 = W(41.84), H11 = W(46.12), H12 = W(50.26), H13 = W(54.94), H14 = W(59.92);
const ond2 = (x, a, b, c, s = 0) => 0.55 * Math.sin(x * a + 2 + s) + 0.3 * Math.sin(x * b + 5 + s) + 0.15 * Math.sin(x * c + 1 + s);
const enRuta = (L, u) => { const n = L.length - 1, f = Math.min(n - 1e-6, Math.max(0, u * n)), i = Math.floor(f), q = f - i; return [lerp(L[i][0], L[i + 1][0], q), lerp(L[i][1], L[i + 1][1], q)]; };
// lámpara de aceite: la llama tiembla; o.apaga 0–1 la baja hasta un hilo de humo
const lampara = (x, y, t, o = {}) => { const ap = cl(o.apaga ?? 0), k = o.k ?? 0;
  R.disco(x, y + 1, 3, hex('#6a4818')); rr(x - 4, y - 1, x + 3, y + 1, hex('#b8863a')); rr(x - 3, y - 1, x + 1, y - 1, hex('#e8c060')); ps(x + 4, y - 1, hex('#b8863a')); ps(x - 5, y, hex('#8a6020'));
  if (ap < 0.98) { const f = 1 - ap, fl = Math.sin(t * 17 + k) * 0.7 + Math.sin(t * 29 + k) * 0.4; halo(x + 3, y - 4, Math.max(2, ri(13 * f)), hex('#ffd890'), 0.5 * f, 0.3); const n = Math.max(1, ri(5 * f)); for (let j = 0; j < n; j++) { ps(ri(x + 3 + fl * j / 4), y - 2 - j, j < 2 ? hex('#fff4c0') : hex('#f8a040')); if (j < n - 2) ps(ri(x + 4 + fl * j / 4), y - 2 - j, hex('#f8c060')); } }
  if (ap > 0.4) { for (let k2 = 0; k2 < 4; k2++) { const u = (t * 0.5 + k2 / 4) % 1; aclara(x + 3 + Math.sin(u * 6 + k2) * 2, y - 3 - u * 16, hex('#a8a4b0'), 0.5 * (1 - u) * cl((ap - 0.4) * 2)); } } };
// brasero de trípode con su fuego
const brasero = (x, y, t, s = 1) => { R.linea(x - 5, y + 14, x - 2, y + 2, hex('#3a2a1a')); R.linea(x + 5, y + 14, x + 2, y + 2, hex('#3a2a1a')); R.linea(x, y + 14, x, y + 2, hex('#2a1a10'));
  for (let i = -7; i <= 7; i++) { const d = ri(Math.sqrt(49 - i * i) * 0.4); for (let j = 0; j <= d; j++) ps(x + i, y + j, j === 0 ? hex('#e8b050') : hex('#8a5a20')); } fuego(x, y - 1, t, 0.7 * s); halo(x, y - 6, ri(22 * s), hex('#ffb060'), 0.4, 0.25); };
// suelo de losas en perspectiva
const losas = (y0, y1, c1, c2, cl2, fx = 160, tam = 14) => { for (let y = y0; y <= y1; y++) for (let x = 0; x < 320; x++) { const px = (x - fx) * 40 / (y - y0 + 30), bx = Math.floor(px / tam), by = Math.floor((y - y0) / 8); R.pset(x, y, ((px % tam) + tam) % tam < 1 || (y - y0) % 8 === 0 ? cl2 : (bx + by) % 2 ? c1 : c2); } };
// la cama vacía: patas de cedro, colchón, almohada y el manto doblado a los pies (nunca hay nadie)
const camaVacia = (x0, x1, y, t, o = {}) => { const cM = o.manto ?? hex('#2a4a8a'), C = hex('#6a3a1a'), CL = hex('#9a6028'), O = hex('#e0b440');
  sombra(ri((x0 + x1) / 2), y + 14, ri((x1 - x0) / 2) + 2, 0.45);
  for (const x of [x0 + 2, x1 - 2]) { rr(x - 2, y + 2, x + 2, y + 13, C); rr(x - 2, y + 2, x - 1, y + 13, CL); ps(x, y + 12, O); }
  rr(x0, y + 1, x1, y + 5, C); rr(x0, y + 1, x1, y + 1, CL); for (let x = x0 + 4; x < x1 - 2; x += 8) ps(x, y + 3, O);
  rr(x0 + 1, y - 5, x1 - 1, y, hex('#e8e4dc')); rr(x0 + 1, y - 5, x1 - 1, y - 5, BL); for (let x = x0 + 3; x < x1 - 3; x += 5) ps(x, y - 2 + (x % 3 === 0 ? 1 : 0), hex('#c8c4bc')); rr(x0 + 1, y, x1 - 1, y, hex('#b8b4ac'));
  rr(x1 - 14, y - 8, x1 - 2, y - 5, hex('#f4f0e8')); rr(x1 - 14, y - 8, x1 - 2, y - 8, BL); ps(x1 - 8, y - 6, hex('#d8d4cc'));
  rr(x0 + 3, y - 9, x0 + 18, y - 5, cM); rr(x0 + 3, y - 9, x0 + 18, y - 9, mez(cM, BL, 0.35)); rr(x0 + 3, y - 7, x0 + 18, y - 7, mez(cM, K, 0.35)); for (let x = x0 + 4; x < x0 + 18; x += 2) ps(x, y - 4, O);
  if (o.cabecero !== false) { rr(x1 - 1, y - 22, x1 + 3, y + 13, C); rr(x1 - 1, y - 22, x1, y + 13, CL); R.disco(x1 + 1, y - 23, 3, O); ps(x1, y - 24, hex('#fff0a0')); } };
// el mulo pequeño de la caravana, con su carga
const mulito = (x, y, t, d = 1, k = 0) => { const X = ri(x), Y = ri(y), s = Math.floor(t * 6 + k) % 2, c = hex('#6a5040'), cs = hex('#4a3428');
  sombra(X, Y + 1, 7, 0.35); for (const i of [-4, -2, 3, 5]) R.linea(X + d * i, Y, X + d * i + (s && i % 2 ? d : 0), Y - 4, cs); rr(X - 5, Y - 8, X + 5, Y - 4, c); rr(X - 5, Y - 8, X + 5, Y - 8, hex('#8a6a54'));
  R.linea(X + d * 5, Y - 7, X + d * 8, Y - 10, c); rr(Math.min(X + d * 8, X + d * 10), Y - 11, Math.max(X + d * 8, X + d * 10), Y - 9, c); ps(X + d * 8, Y - 13, cs); ps(X + d * 9, Y - 13, cs); ps(X - d * 6, Y - 6, cs);
  rr(X - 4, Y - 12, X + 2, Y - 8, hex('#c8a870')); rr(X - 4, Y - 12, X + 2, Y - 12, hex('#e8d0a0')); R.linea(X - 4, Y - 10, X + 2, Y - 10, hex('#8a3a2a')); };
// álamo de otoño, estrecho, con la luz por la izquierda
const alamo = (x, base, h, t, k, c1, c2, c3) => { const sw = Math.sin(t * 1.1 + k) * 1.2; R.linea(x, base, x, base - ri(h * 0.3), hex('#4a3020')); sombra(x, base + 1, 4, 0.35);
  for (let j = 0; j < h; j++) { const w = Math.sin((j / h) * Math.PI) * h * 0.15 + 0.6; for (let i = -w; i <= w; i++) { const X = ri(x + i + sw * j / h), Y = base - 3 - j, n = hh(X, Y >> 1, 300 + k); ps(X, Y, i < -w * 0.3 ? (n > 0.45 ? c3 : c2) : i > w * 0.35 ? (n > 0.65 ? c2 : c1) : (n > 0.72 ? c3 : n < 0.2 ? c1 : c2)); } } };
// hojas que caen
const hojas = (t, n, sem, cs) => { for (let k = 0; k < n; k++) { const u = (t * (0.12 + hh(k, 1, sem) * 0.1) + hh(k, 2, sem)) % 1, x = (hh(k, 3, sem) * 340 + Math.sin(t * 2 + k) * 8 + u * 40) % 340 - 10, y = 30 + u * 150; if (!libre(x, y)) continue; ps(x, y, cs[k % cs.length]); if (Math.sin(t * 6 + k) > 0) ps(x + 1, y, cs[(k + 1) % cs.length]); } };
// el signo «=» grande, con borde
const igual = (x, y, u) => { if (u <= 0) return; const w = ri(7 * Math.min(1, u * 1.5)); for (const dy of [-3, 2]) { rr(x - w - 1, y + dy - 1, x + w + 1, y + dy + 2, hex('#2a1a10')); rr(x - w, y + dy, x + w, y + dy + 1, hex('#f8d860')); rr(x - w, y + dy, x + w, y + dy, hex('#fff4c0')); } };

// ── 1 · Ecbatana: las siete murallas de colores; la caravana y el mensajero ──
const COL7 = ['#f0ece0', '#3a3440', '#7a2a6a', '#3a6ab8', '#e08a2a', '#c8ccd4', '#f0c040'].map(hex);
const RUTA1 = [[-16, 178], [60, 170], [118, 160], [160, 150], [190, 143], [206, 139]];
const CX1 = 206, TIER = (k) => [138 - k * 10, 80 - k * 10];
const h1 = (t) => {
  fijo('ecbatana', () => {
    degradado(0, 319, [[0, hex('#4a6aa8')], [60, hex('#9ab4d0')], [116, hex('#f0dcb8')]]);
    cordillera((x) => 74 - 34 * (0.5 + 0.5 * ond2(x, 0.016, 0.047, 0.12)), hex('#8a8aa8'), hex('#5a5a7a'), hex('#d0d0e8'), hex('#4a4a6a'), 201, -1, 16, hex('#f8f8ff'), hex('#b0b8d0'));
    for (let y = 84; y < 118; y++) for (let x = 0; x < 320; x++) if (tr(x, y, 0.42 - Math.abs(y - 100) / 40)) aclara(x, y, hex('#f0e4d0'), 0.45);
    cordillera((x) => 116 - 12 * (0.5 + 0.5 * ond2(x, 0.03, 0.08, 0.2, 3)), hex('#b08a4a'), hex('#7a5a30'), hex('#e0b870'), hex('#5a4024'), 204, -1, 0);
    // la colina de la ciudad
    const CO = (x) => 146 - 66 * Math.exp(-(((x - CX1) / 74) ** 2));
    for (let x = 0; x < 320; x++) { const top = ri(CO(x)); for (let y = top; y < 150; y++) { const n = hh(x >> 1, y >> 1, 205); R.pset(x, y, y === top ? hex('#d8b878') : mez(hex('#a8844a'), hex('#6a5030'), (y - top) / 40 + (n - 0.5) * 0.3)); } }
    // las siete murallas, de la más alta (oro) a la de abajo (blanca); dentro, casas y tejados
    for (let k = 6; k >= 0; k--) { const [yb, hw] = TIER(k), c = COL7[k];
      for (let x = CX1 - hw + 3; x <= CX1 + hw - 3; x++) for (let y = yb - 9; y <= yb - 6; y++) { const b = Math.floor((x + k * 3) / 5), n = hh(b, y, 206 + k); let cc = n > 0.5 ? hex('#d8c098') : hex('#c0a070'); if (y === yb - 9 + ((b % 3) === 0 ? 1 : 0)) cc = hex('#e8d8b0'); if ((x + k) % 5 === 2 && y === yb - 7) cc = hex('#3a2a1a'); if (x > CX1 + hw * 0.35) cc = mez(cc, K, 0.25); R.pset(x, y, cc); }
      for (let x = CX1 - hw; x <= CX1 + hw; x++) { const sh = x > CX1 + hw * 0.4 ? 0.32 : x < CX1 - hw * 0.6 ? -0.15 : 0; for (let y = yb - 5; y <= yb; y++) { let cc = y === yb - 5 ? mez(c, BL, 0.4) : y === yb ? mez(c, K, 0.45) : c; cc = sh > 0 ? mez(cc, K, sh) : mez(cc, BL, -sh); R.pset(x, y, cc); } if ((x - CX1 + hw) % 4 < 2) { ps(x, yb - 6, mez(c, BL, 0.25)); ps(x, yb - 7, mez(c, BL, 0.2)); } }
      for (const dx of [-hw, hw]) { rr(CX1 + dx - 2, yb - 8, CX1 + dx + 2, yb, mez(c, K, dx > 0 ? 0.4 : 0.1)); rr(CX1 + dx - 2, yb - 8, CX1 + dx + 2, yb - 8, mez(c, BL, 0.4)); } }
    // el palacio de arriba con su tejado de oro
    rr(CX1 - 14, 58, CX1 + 14, 70, hex('#f0e8d8')); for (let x = CX1 - 12; x <= CX1 + 12; x += 4) rr(x, 60, x + 1, 70, hex('#c8bca8')); R.poligono([[CX1 - 17, 58], [CX1, 48], [CX1 + 17, 58]], hex('#e8b030')); R.poligono([[CX1, 48], [CX1 + 17, 58], [CX1 + 1, 58]], hex('#b8801a')); ps(CX1, 47, BL);
    // la puerta de abajo
    rr(CX1 - 5, 133, CX1 + 5, 138, hex('#2a1e18')); R.disco(CX1, 133, 5, hex('#2a1e18')); rr(CX1 - 6, 132, CX1 - 5, 138, hex('#c8b8a0')); rr(CX1 + 5, 132, CX1 + 6, 138, hex('#a89880'));
    // el valle de otoño: campos en franjas, el camino, matas
    for (let y = 146; y < 180; y++) for (let x = 0; x < 320; x++) { const u = (y - 146) / 34, f = Math.floor((x * 0.6 + y * 1.8) / 22) % 3; let c = mez([hex('#c8a048'), hex('#a8782e'), hex('#b8903a')][f], hex('#6a4a20'), u * 0.5 + (hh(x >> 1, y, 207) - 0.5) * 0.18); if ((x + y * 2) % 9 === 0) c = mez(c, hex('#5a3a18'), 0.4); R.pset(x, y, c); }
    for (let k = 0; k < 400; k++) { const u = k / 399, [x, y] = enRuta(RUTA1, u), w = lerp(10, 2, u); for (let i = -w; i <= w; i++) { const X = ri(x + i), Y = ri(y); R.pset(X, Y, Math.abs(i) > w - 1 ? hex('#8a6a3a') : hh(X, Y, 208) > 0.85 ? hex('#a88a5a') : hex('#d8bc88')); } }
    for (let k = 0; k < 40; k++) { const x = ri(hh(k, 1, 209) * 319), y = 150 + ri(hh(k, 2, 209) * 28); ps(x, y, hex('#e8b040')); ps(x + 1, y - 1, hex('#c86a20')); ps(x, y + 1, hex('#5a3a18')); }
    for (const [x, y, w] of [[96, 172, 4], [284, 168, 5], [140, 148, 2]]) { sombra(x, y + w - 1, w + 1, 0.4); R.disco(x, y, w, hex('#7a6a58')); R.disco(x - 1, y - 1, Math.max(1, w - 2), hex('#a89878')); }
  });
  nubesC(t, [[20, 34, 40, 1.2], [170, 26, 30, 0.8], [300, 40, 36, 1.5]], hex('#a8b4c8'), hex('#e8ecf0'), BL);
  cirros(t, [[60, 52, 70, 1.8], [240, 56, 60, 1.3]], BL, 0.4);
  pajaros(t, [[20, 60, 12, 1], [30, 64, 12, 2], [10, 66, 12, 3]], hex('#3a3040'));
  // el humo de las casas y los estandartes del palacio
  for (const [x, y, k] of [[180, 108, 0], [232, 98, 1], [196, 86, 2]]) humo(x, y, t + k, hex('#e8e4e0'), 3, 18);
  estandarte(CX1 - 12, 58, t, { largo: 12, ancho: 6 }); estandarte(CX1 + 12, 58, t, { largo: 12, ancho: 6 });
  // el destello que recorre la muralla de oro en «Ecbatana»
  { const u = tramo(t, W(4.74), W(5.5)); if (u > 0 && u < 1) { const x = CX1 - 20 + u * 40; for (let y = 74; y <= 79; y++) aclara(x, y, BL, 0.8); estrella(CX1, 47, 1 - Math.abs(u - 0.5) * 2); } }
  // la caravana sube despacio; el mensajero galopa y la adelanta hasta la puerta
  for (let k = 0; k < 4; k++) { const u = 0.28 + k * 0.07 + t * 0.012, [x, y] = enRuta(RUTA1, u); if (k % 2) mulito(x, y, t, 1, k); else paisano(x, y, t, k, { anda: true, dir: 1 }); }
  const um = ease(tramo(t, 0.3, W(5.3))) * 0.97, [mx, my] = enRuta(RUTA1, um);
  if (um < 0.96) jinetito(mx, my, t, { dir: 1, color: hex('#3a2a2a'), polvo: hex('#d8bc88') });
  alamo(14, 176, 44, t, 1, hex('#8a4a14'), hex('#d8801e'), hex('#f8c048')); alamo(40, 170, 36, t, 2, hex('#8a4a14'), hex('#e0a028'), hex('#f8d870'));
  alamo(66, 166, 28, t, 3, hex('#7a4014'), hex('#c87020'), hex('#f0b040')); alamo(292, 178, 42, t, 4, hex('#8a4a14'), hex('#e0a028'), hex('#f8d870')); alamo(314, 172, 34, t, 5, hex('#7a4014'), hex('#d8801e'), hex('#f8c048'));
  hojas(t, 18, 210, [hex('#f8c048'), hex('#d8801e'), hex('#e0a028')]);
};

// ── 2 · la antecámara de noche: el médico niega con la cabeza ──
const h2 = (t) => {
  fijo('antecamara', () => {
    for (let y = 0; y < 146; y++) for (let x = 0; x < 320; x++) { let c = mez(hex('#5a3a2a'), hex('#3a2418'), y / 146 + (hh(x >> 2, y >> 2, 221) - 0.5) * 0.1); R.pset(x, y, c); }
    rr(0, 0, 319, 8, hex('#2a1810')); for (const x of [30, 100, 170, 240, 310]) { rr(x - 5, 8, x + 5, 13, hex('#4a2a18')); rr(x - 5, 8, x + 5, 8, hex('#6a4024')); }
    // el friso de rosetas y la cenefa
    for (let x = 0; x < 320; x++) { for (let y = 22; y <= 30; y++) R.pset(x, y, y === 22 || y === 30 ? hex('#c89a3a') : hex('#2a4a6a')); } for (let x = 6; x < 320; x += 12) { R.disco(x, 26, 3, hex('#e8d8b0')); ps(x, 26, hex('#c83a2a')); }
    for (let x = 0; x < 320; x++) for (let y = 112; y <= 146; y++) R.pset(x, y, y === 112 ? hex('#c89a3a') : mez(hex('#6a2a1a'), hex('#4a1a10'), (y - 112) / 34 + (hh(x >> 1, y, 222) - 0.5) * 0.1));
    // la ventana con la luna y las estrellas
    rr(88, 44, 124, 96, hex('#2a1a10')); for (let y = 47; y <= 93; y++) for (let x = 91; x <= 121; x++) R.pset(x, y, mez(hex('#1a2448'), hex('#3a3a6a'), (y - 47) / 46)); for (let k = 0; k < 10; k++) ps(92 + ri(hh(k, 1, 223) * 28), 49 + ri(hh(k, 2, 223) * 40), hex('#c8d0f0')); R.disco(112, 58, 5, hex('#f0ecd8')); R.disco(114, 57, 5, mez(hex('#1a2448'), hex('#3a3a6a'), 0.2)); rr(105, 47, 106, 93, hex('#2a1a10')); rr(91, 70, 121, 71, hex('#2a1a10'));
    // los nichos con vasijas
    for (const x of [24, 146]) { rr(x, 52, x + 20, 80, hex('#2a1810')); R.disco(x + 10, 52, 10, hex('#2a1810')); R.disco(x + 10, 72, 6, hex('#b8663a')); rr(x + 8, 62, x + 12, 66, hex('#8a4a2a')); ps(x + 7, 70, hex('#e8a070')); }
    // la puerta de la alcoba: luz cálida dentro, el marco de cedro
    rr(196, 60, 252, 146, hex('#4a2a14')); for (let y = 64; y <= 146; y++) for (let x = 200; x <= 248; x++) R.pset(x, y, mez(hex('#f8c878'), hex('#c87838'), (y - 64) / 82 + Math.abs(x - 224) / 60));
    rr(196, 60, 252, 64, hex('#6a3a1a')); for (let x = 198; x < 252; x += 6) ps(x, 62, hex('#e0b440'));
    // columnas de madera con capitel de toros
    for (const x of [56, 280]) { rr(x - 5, 40, x + 5, 146, hex('#6a3a1a')); rr(x - 5, 40, x - 3, 146, hex('#9a6028')); rr(x + 3, 40, x + 5, 146, hex('#4a2410')); rr(x - 12, 32, x + 12, 40, hex('#8a5a28')); R.disco(x - 11, 36, 4, hex('#8a5a28')); R.disco(x + 11, 36, 4, hex('#8a5a28')); ps(x - 13, 35, hex('#2a1a10')); ps(x + 13, 35, hex('#2a1a10')); }
    losas(146, 179, hex('#8a7058'), hex('#7a6048'), hex('#4a3828'));
    for (let y = 146; y < 179; y++) for (let x = 190; x < 260; x++) if (tr(x, y, 0.6 - Math.abs(x - 224) / 70 - (y - 146) / 60)) aclara(x, y, hex('#f8c878'), 0.35);
    // el gato dormido junto a la columna
    R.disco(300, 172, 4, hex('#4a3a30')); R.disco(296, 170, 3, hex('#4a3a30')); ps(294, 167, hex('#4a3a30')); ps(297, 167, hex('#4a3a30')); R.linea(303, 174, 309, 173, hex('#4a3a30')); sombra(300, 176, 6, 0.4);
  });
  // la cortina de la puerta (se aparta al salir el médico)
  const sale = tramo(t, H2 + 0.15, H2 + 1.1), ab = Math.sin(Math.min(1, sale * 1.4) * Math.PI) * 14;
  for (let x = 200; x <= 248; x++) { const iz = x < 224, d = iz ? x - 200 : 248 - x; if (d > 18 - (iz ? 0 : ab)) continue; for (let y = 64; y <= 146; y++) { const pl = Math.sin(x * 0.9 + Math.sin(t * 1.4 + y * 0.05) * 0.6) > 0.3; R.pset(x, y, pl ? hex('#9a2a2a') : hex('#7a1a1a')); } }
  for (let k = 0; k < 6; k++) { const sx = 208 + k * 7 + Math.sin(t * 2 + k) * 3; for (let y = 70; y < 140; y += 1) if (hh(k, y >> 3, 224) > 0.6) aclara(sx, y, hex('#fff0c0'), 0.15); }
  lampara(36, 110, t, { k: 1 }); lampara(156, 110, t, { k: 2 }); lampara(274, 110, t, { k: 3 });
  brasero(150, 158, t, 0.8);
  // el guardia de la puerta
  R.actor(EL.soldadoAM, 258, 160, t, { dir: -1, triste: t > W(8.2) }); sombra(265, 161, 6); R.linea(270, 160, 272, 118, hex('#6a4a2a')); ps(272, 117, hex('#d0d0d8'));
  // el criado con la jarra: la deja en el suelo
  const deja = W(8.7), r = R.actor(EL.artesanoAM, 116, 166, t, { dir: 1, sostiene: t < deja, sorpresa: t > W(8.0) && t < deja, triste: t > deja }); sombra(123, 167, 6);
  { const [jx, jy] = t < deja ? r.mano : [134, 166]; const X = ri(jx) + 1, Y = ri(jy); R.disco(X, Y - 3, 3, hex('#a85a30')); rr(X - 1, Y - 8, X + 1, Y - 6, hex('#a85a30')); ps(X - 2, Y - 4, hex('#d88a5a')); }
  // el médico sale, se acerca y niega con la cabeza en «dies»
  const vm = tramo(t, H2 + 0.3, W(7.6)), xm = lerp(216, 176, ease(vm)), niega = t > W(7.96) && t < W(8.7);
  R.actor(EL.adivinoAM, ri(xm), 162, t, { dir: niega ? (Math.floor(t * 6) % 2 ? -1 : 1) : -1, anda: vm > 0 && vm < 1, triste: t > W(7.7) }); sombra(ri(xm) + 7, 163, 6);
  // Alejandro esperaba en el banco; se levanta
  const lev = tramo(t, W(8.1), W(8.6));
  if (lev <= 0) R.actor(EL.alejandroAM, 64, 156, t, { dir: 1, habla: t > H2 + 0.6 && t < W(7.2) && parla(t, 2) });
  else { const x = lerp(64, 70, ease(lev)); R.actor(EL.alejandroAM, ri(x), ri(lerp(156, 168, ease(lev))), t, { dir: 1, anda: lev < 1, sorpresa: t < W(8.9), triste: t > W(8.9) }); sombra(ri(x) + 7, 169, 6); }
  { const y0 = 148; rr(38, y0, 100, y0 + 4, hex('#7a5232')); rr(38, y0, 100, y0, hex('#a87a4a')); rr(40, y0 + 5, 43, y0 + 14, hex('#5a3a22')); rr(95, y0 + 5, 98, y0 + 14, hex('#5a3a22')); for (let x = 38; x <= 100; x++) osc(x, y0 + 15, 0.35); rr(46, y0 - 2, 60, y0 - 1, hex('#5a2a6a')); }
};

// ── 3 · Mieza, en sepia: los dos chicos junto a la fuente de las Ninfas ──
const h3 = (t) => {
  fijo('ninfeo', () => {
    degradado(0, 319, [[0, hex('#8ab0d0')], [60, hex('#d8e4e8')]]);
    for (let y = 60; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, hex('#d8e4e8'));
    cordillera((x) => 70 - 14 * (0.5 + 0.5 * ond2(x, 0.02, 0.06, 0.15, 7)), hex('#8aa08a'), hex('#6a8a6a'), hex('#b8c8a8'), hex('#5a7a5a'), 231, 1, 0);
    // la pared de roca caliza con las cuevas
    const RO = (x) => 44 + 10 * ond2(x, 0.04, 0.11, 0.3, 2) + (x > 220 ? (x - 220) * 0.5 : 0);
    for (let x = 0; x < 320; x++) { const top = ri(RO(x)); for (let y = top; y < 132; y++) { const e = (y + ri(Math.sin(x * 0.07) * 4)) % 11; let c = mez(hex('#e8dcc0'), hex('#b8a888'), (y - top) / 90 + (hh(x >> 1, y >> 1, 232) - 0.5) * 0.25); if (e === 0) c = mez(c, hex('#7a6a50'), 0.45); if (y === top) c = hex('#f8f0dc'); R.pset(x, y, c); } }
    for (const [cx, cy, w, h] of [[60, 96, 18, 22], [124, 88, 12, 16], [250, 100, 22, 26]]) { for (let j = -h; j <= 0; j++) for (let i = -w; i <= w; i++) if ((i / w) ** 2 + (j / h) ** 2 <= 1) ps(cx + i, cy + j, mez(hex('#3a2e24'), hex('#5a4a3a'), (-j) / h * 0.5 + (i > 0 ? 0.2 : 0))); for (let i = -w; i <= w; i++) ps(cx + i, cy + 1, hex('#8a7a60')); }
    // la hiedra que cuelga
    for (let k = 0; k < 26; k++) { const x = ri(hh(k, 1, 233) * 319), y0 = ri(RO(x)), L = 10 + ri(hh(k, 2, 233) * 30); for (let j = 0; j < L; j++) { const X = x + ri(Math.sin(j * 0.4 + k) * 1.5); ps(X, y0 + j, j % 3 ? hex('#4a7a3a') : hex('#6a9a4a')); if (j % 4 === 0) ps(X + 1, y0 + j, hex('#8ab85a')); } }
    // el pórtico de columnas delante de la roca (izquierda)
    rr(2, 100, 44, 104, hex('#f0e8d8')); for (const x of [6, 18, 30, 42]) { rr(x - 2, 104, x + 1, 132, hex('#f4ecdc')); rr(x + 1, 104, x + 1, 132, hex('#c8bca8')); } R.poligono([[0, 100], [23, 90], [46, 100]], hex('#e8dcc8'));
    // el suelo de hierba y el estanque de la fuente
    pasto(0, 132, 319, 179, hex('#8aa860'), hex('#4a6a32'), hex('#b8d080'), 234);
    for (let j = -7; j <= 7; j++) for (let i = -40; i <= 40; i++) if ((i / 40) ** 2 + (j / 7) ** 2 <= 1) ps(196 + i, 158 + j, j < -5 ? hex('#b8a888') : mez(hex('#6a9ab8'), hex('#3a6a98'), (j + 7) / 14));
    for (let i = -42; i <= 42; i += 3) { const j = Math.sqrt(Math.max(0, 1 - (i / 42) ** 2)) * 8; R.disco(196 + i, ri(158 + j), 2, hex('#a89878')); }
    // la roca de la orilla donde se sientan
    for (let j = 0; j < 8; j++) for (let i = -22 + j; i <= 22 - j; i++) ps(140 + i, 152 - j, j === 7 ? hex('#e8dcc8') : mez(hex('#b8a888'), hex('#8a7a60'), j / 8));
    // árboles (plátanos) a los lados
    for (let k = 0; k < 14; k++) { const x = ri(hh(k, 1, 236) * 300) + 10, y = ri(RO(x)) + 12 + ri(hh(k, 2, 236) * 60); if (y > 128) continue; R.linea(x, y, x + 3 + (k % 4), y + 6 + (k % 3), hex('#8a7a60')); ps(x + 1, y, hex('#f8f0dc')); }
    for (let k = 0; k < 10; k++) { const x = ri(hh(k, 1, 237) * 310), y = 126 + ri(hh(k, 2, 237) * 6); R.disco(x, y, 4, hex('#5a7a3a')); R.disco(x - 1, y - 2, 2, hex('#8aa860')); }
    for (const [x, b] of [[292, 142], [14, 150]]) { rr(x - 3, b - 40, x + 3, b, hex('#7a6a54')); rr(x - 3, b - 40, x - 2, b, hex('#b8a88a')); for (let y = b - 40; y < b; y += 5) ps(x + 1, y, hex('#a89878')); R.linea(x, b - 30, x - 10, b - 44, hex('#6a5a44')); R.linea(x, b - 34, x + 9, b - 46, hex('#6a5a44'));
      for (let k = 0; k < 40; k++) { const a = hh(k, 1, 238 + x) * Math.PI * 2, r = Math.sqrt(hh(k, 2, 238 + x)), X = ri(x + Math.cos(a) * r * 20), Y = ri(b - 50 + Math.sin(a) * r * 13); R.disco(X, Y, 4, Y > b - 48 ? hex('#3a6a2a') : hex('#4a7a32')); }
      for (let k = 0; k < 22; k++) { const a = hh(k, 3, 238 + x) * Math.PI * 2, r = Math.sqrt(hh(k, 4, 238 + x)), X = ri(x - 3 + Math.cos(a) * r * 16), Y = ri(b - 54 + Math.sin(a) * r * 9); R.disco(X, Y, 2, hex('#8ab85a')); ps(X - 1, Y - 1, hex('#b8d880')); } sombra(x, b + 1, 14, 0.35); }
  });
  // el chorro de la fuente que cae de la roca al estanque, con los anillos
  for (let y = 108; y < 156; y++) { const w = Math.sin(t * 20 + y * 0.8) > 0 ? 1 : 0; ps(206 + w, y, hex('#e8f4f8')); ps(207 - w, y, hex('#a8d0e8')); }
  for (let k = 0; k < 3; k++) { const u = (t * 0.8 + k / 3) % 1; R.anillo(206.5, 156.5, 2 + u * 10, hex('#c8e4f0'), 1); }
  for (let k = 0; k < 4; k++) { const x = (hh(k, 1, 235) * 320 + t * 12) % 320, y = 120 + Math.sin(t * 3 + k * 2) * 10 + k * 8; ps(x, y, k % 2 ? hex('#f8f0a0') : BL); ps(x + 1, y - (Math.sin(t * 14 + k) > 0 ? 1 : 0), k % 2 ? hex('#f8f0a0') : BL); }
  pajaros(t, [[40, 40, 14, 1], [52, 44, 14, 2]], hex('#3a3a3a'));
  // los dos chicos llegan corriendo y se sientan; uno tira una piedrecita en «Mieza»
  const SIENTA = W(12.74), TIRA = W(13.5), CAE = W(13.86);
  const v = tramo(t, H3 + 0.1, SIENTA - 0.2);
  if (t < SIENTA) { const xa = lerp(-20, 124, ease(v)), xh = lerp(-40, 142, ease(v));
    R.actor(EL.hefestionJovenAM, ri(xh), 156, t, { dir: 1, anda: v < 1, sonrisa: true }); sombra(ri(xh) + 7, 157, 6);
    R.actor(EL.alejandroJovenAM, ri(xa), 160, t, { dir: 1, anda: v < 1, sonrisa: true, habla: parla(t, 1) && v > 0.5 }); sombra(ri(xa) + 7, 161, 6); }
  else { arrodillado(EL.hefestionJovenAM, 144, 152, t, hex('#2a4a8a'), { dir: 1, sonrisa: true, habla: t > W(13.9) && parla(t, 3) });
    const r = arrodillado(EL.alejandroJovenAM, 126, 154, t, hex('#6a2a7a'), { dir: 1, sonrisa: true, sostiene: t < TIRA ? true : false });
    const u = tramo(t, TIRA, CAE); if (u > 0 && u < 1) ps(ri(lerp(r.mano ? r.mano[0] : 140, 186, u)), ri(lerp(r.mano ? r.mano[1] : 140, 158, u) - Math.sin(u * Math.PI) * 14), hex('#5a4a3a'));
    const q = (t - CAE) / 1.2; if (q > 0 && q < 1) { R.anillo(186.5, 158.5, 1 + q * 10, hex('#e8f4f8'), 1); if (q > 0.3) R.anillo(186.5, 158.5, (q - 0.3) * 10, hex('#c8e4f0'), 1); } }
  sepia(0.55); vineta(1);
};

// ── 4 · en sepia: la tienda de Darío; «Hefestión también es Alejandro» ──
const h4 = (t) => {
  fijo('tienda', () => {
    for (let y = 0; y < 150; y++) for (let x = 0; x < 320; x++) { const f = Math.floor((x + Math.abs(y - 10) * 0.6) / 14) % 2; let c = f ? hex('#8a3a6a') : hex('#e8c070'); c = mez(c, K, y / 300 + (hh(x >> 2, y >> 2, 241) - 0.5) * 0.08); if (y < 12) c = mez(c, K, 0.25); R.pset(x, y, c); }
    for (let x = 0; x < 320; x++) { const yb = 30 + ri(Math.sin(x / 40) * 3); for (let y = 26; y <= yb; y++) R.pset(x, y, y === yb ? hex('#e0b440') : hex('#5a2a4a')); if (x % 10 === 0) for (let y = yb; y < yb + 6; y++) ps(x, y, hex('#e0b440')); }
    for (const x of [60, 260]) { rr(x - 3, 20, x + 3, 150, hex('#6a3a1a')); rr(x - 3, 20, x - 2, 150, hex('#9a6028')); R.disco(x, 20, 4, hex('#e0b440')); }
    // la alfombra con sus cenefas
    for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const px = (x - 160) * 30 / (y - 120), bd = Math.abs(px) > 120 || y > 174; let c = bd ? hex('#2a3a6a') : ((Math.floor(px / 10) + Math.floor(y / 4)) % 2 ? hex('#8a2a2a') : hex('#a83a30')); if (!bd && (Math.floor(px / 10) + Math.floor(y / 4)) % 5 === 0) c = hex('#e0b440'); R.pset(x, y, c); }
    // cofres, la mesa con vasos de oro, el candelero
    for (const [x, w] of [[16, 16], [308, 14]]) { rr(x - w / 2, 134, x + w / 2, 150, hex('#6a3a1a')); rr(x - w / 2, 134, x + w / 2, 136, hex('#9a6028')); rr(x - 1, 140, x + 1, 143, hex('#e0b440')); sombra(x, 151, w / 2 + 2, 0.4); }
    rr(212, 132, 250, 135, hex('#7a4a1a')); rr(214, 136, 216, 150, hex('#5a3a12')); rr(246, 136, 248, 150, hex('#5a3a12')); for (const [x, h] of [[220, 6], [228, 9], [236, 5], [243, 7]]) { rr(x - 2, 132 - h, x + 2, 131, hex('#e0b440')); ps(x - 1, 132 - h, hex('#fff0a0')); } sombra(231, 151, 18, 0.35);
    R.linea(90, 150, 90, 96, hex('#b8863a')); rr(86, 150, 94, 151, hex('#8a6020'));
  });
  lampara(87, 96, t, { k: 4 }); lampara(184, 52, t, { k: 5 }); R.linea(187, 31, 187, 50, hex('#3a2a1a'));
  // dos sirvientes persas al fondo, arrodillados
  arrodillado(EL.persaAM, 262, 148, t, hex('#5a2a4a'), { dir: -1, triste: true }); arrodillado(EL.persaAM, 282, 150, t, hex('#5a2a4a'), { dir: -1, triste: true });
  // Hefestión de pie; Sisigambis arrodillada ante él; Alejandro entra y la levanta
  const LEVANTA = W(16.12), DE_PIE = W(16.6), SENALA = W(17.14), IG = W(17.92);
  R.actor(EL.hefestionAM, 186, 162, t, { dir: -1, sorpresa: t > H4 + 0.2 && t < LEVANTA, sonrisa: t > W(18.3), habla: t > H4 + 0.4 && t < W(15.6) && parla(t, 2) }); sombra(193, 163, 6);
  if (t < DE_PIE) arrodillado(EL.sisigambisAM, 164, 160, t, hex('#3a2a4a'), { dir: 1, triste: t < LEVANTA });
  else { R.actor(EL.sisigambisAM, 162, 164, t, { dir: -1, sorpresa: t < W(17.9), sonrisa: t > W(18.2) }); sombra(169, 165, 6); }
  const va = tramo(t, H4 + 0.2, W(15.9)), xa = lerp(-18, 136, ease(va));
  const al = R.actor(EL.alejandroAM, ri(xa), 166, t, { dir: 1, anda: va > 0 && va < 1, sostiene: t > W(15.9) && t < DE_PIE + 0.2 ? [166, 150] : false, dedo: t > SENALA && t < W(18.6), sonrisa: t > W(17.9), habla: t > W(15.7) && t < W(18.6) && parla(t) }); sombra(ri(xa) + 7, 167, 6);
  igual(168, 112, tramo(t, IG, IG + 0.3));
  sepia(0.5); vineta(1);
};

// ── 5 · la alcoba de Ecbatana: la cama vacía con el manto doblado; no deja que nadie se acerque ──
const h5 = (t) => {
  fijo('alcoba', () => {
    for (let y = 0; y < 136; y++) for (let x = 0; x < 320; x++) R.pset(x, y, mez(hex('#3a2a3a'), hex('#24182a'), y / 136 + (hh(x >> 2, y >> 2, 251) - 0.5) * 0.12));
    for (let x = 0; x < 320; x++) for (let y = 100; y <= 136; y++) R.pset(x, y, y === 100 ? hex('#a87a3a') : mez(hex('#4a2a2a'), hex('#2a1a1a'), (y - 100) / 36 + (hh(x >> 1, y >> 1, 252) - 0.5) * 0.15));
    for (let x = 4; x < 320; x += 16) { for (let y = 104; y < 132; y++) if ((y - 104) % 8 < 1) ps(x, y, hex('#6a4a3a')); }
    // la ventana alta con la luna y las nubes de la noche
    rr(232, 30, 290, 84, hex('#1a1018')); for (let y = 33; y <= 81; y++) for (let x = 235; x <= 287; x++) R.pset(x, y, mez(hex('#1a2448'), hex('#2a3a6a'), (y - 33) / 48)); for (let k = 0; k < 14; k++) ps(236 + ri(hh(k, 1, 253) * 50), 34 + ri(hh(k, 2, 253) * 44), hex('#c8d0f0'));
    for (let y = 33; y <= 81; y++) { ps(261, y, hex('#1a1018')); ps(262, y, hex('#1a1018')); } for (let x = 235; x <= 287; x++) ps(x, 57, hex('#1a1018'));
    for (let y = 84; y < 136; y++) for (let x = 226; x < 296; x++) if (tr(x, y, 0.4 - (y - 84) / 90 - Math.abs(x - 262) / 120)) aclara(x, y, hex('#8a9ac8'), 0.3);
    // el tapiz con el león, los ganchos con el escudo y la espada envainada (de Hefestión)
    rr(24, 30, 84, 90, hex('#6a2a2a')); rr(26, 32, 82, 88, hex('#8a3a2a')); for (let x = 26; x < 83; x += 3) ps(x, 89, hex('#e0b440')); R.disco(54, 60, 12, hex('#c89a3a')); R.disco(54, 60, 9, hex('#8a3a2a')); R.disco(54, 58, 5, hex('#e0b440')); ps(54, 57, hex('#8a3a2a'));
    for (let x = 0; x < 320; x++) for (let y = 14; y <= 20; y++) R.pset(x, y, y === 14 || y === 20 ? hex('#a87a3a') : ((x >> 2) + y) % 3 === 0 ? hex('#6a2a2a') : hex('#3a2430'));
    for (let x = 8; x < 320; x += 24) { R.disco(x, 17, 2, hex('#e0b440')); }
    for (let x = 0; x < 320; x++) for (let y = 104; y < 134; y++) if (((x + 4) % 16) < 1 || ((y - 104) % 10) === 0) ps(x, y, hex('#6a4a3a')); else if (((x >> 3) + ((y - 104) / 10 | 0)) % 2 === 0 && (x % 16 === 8) && ((y - 104) % 10 === 5)) R.disco(x, y, 2, hex('#8a5a3a'));
    for (const [x0, d] of [[0, 1], [319, -1]]) for (let y = 22; y < 100; y++) { const w = 12 + Math.max(0, y - 70) * 0.25; for (let i = 0; i < w; i++) ps(x0 + d * i, y, (i + (y >> 3)) % 5 ? hex('#5a1a3a') : hex('#3a0e26')); }
    rr(168, 40, 216, 42, hex('#6a4024')); rr(168, 40, 216, 40, hex('#9a6a3a')); for (const [x, h, c] of [[174, 10, '#b8663a'], [186, 7, '#c8963e'], [198, 12, '#6a8aa8'], [208, 6, '#b8663a']]) { rr(x - 2, 40 - h, x + 2, 39, hex(c)); ps(x - 1, 40 - h, mez(hex(c), BL, 0.4)); }
    escudo(118, 64); R.linea(136, 50, 150, 82, hex('#4a3a2a')); R.linea(137, 50, 151, 82, hex('#6a5a3a')); rr(134, 48, 139, 50, hex('#e0b440'));
    losas(136, 179, hex('#7a5a48'), hex('#6a4a3a'), hex('#3a2a20'), 200);
    // la alfombra al pie de la cama
    for (let y = 160; y < 176; y++) for (let x = 150; x < 270; x++) { const b = y === 160 || y === 175 || x === 150 || x === 269; R.pset(x, y, b ? hex('#e0b440') : (x + y) % 6 === 0 ? hex('#c8a050') : hex('#3a4a7a')); }
  });
  { const mx = ri(lerp(246, 280, tramo(t, H5, H6))); R.recorte([235, 33, 287, 81]); halo(mx, 50, 10, hex('#f0ecd8'), 0.4, 0.25); R.disco(mx, 50, 7, hex('#f0ecd8')); R.disco(mx - 2, 48, 2, hex('#d8d4c0')); nubesC(t * 4, [[0, 70, 30, 3], [150, 60, 24, 2.5]], hex('#1a2040'), hex('#2a3460'), hex('#4a5a88')); R.recorte(null); for (let y = 33; y <= 81; y++) { ps(261, y, hex('#1a1018')); ps(262, y, hex('#1a1018')); } for (let x = 235; x <= 287; x++) ps(x, 57, hex('#1a1018')); }
  camaVacia(156, 262, 140, t, { manto: hex('#2a4a8a') });
  lampara(292, 128, t, { k: 6, apaga: 0.45 * tramo(t, H5, H6) }); R.linea(296, 130, 296, 170, hex('#8a6020')); rr(290, 170, 302, 172, hex('#6a4818')); sombra(296, 173, 7, 0.4);
  // la mesita con la bandeja intacta: el vapor se apaga en «stops eating»
  rr(92, 146, 120, 149, hex('#7a4a1a')); rr(94, 150, 96, 166, hex('#5a3a12')); rr(116, 150, 118, 166, hex('#5a3a12')); sombra(106, 167, 14, 0.35);
  R.disco(100, 144, 3, hex('#e8d8b0')); R.disco(100, 143, 2, hex('#c89a50')); R.disco(110, 144, 3, hex('#8a4a2a')); ps(108, 142, hex('#c83a2a')); ps(111, 141, hex('#6a8a3a')); ps(113, 143, hex('#c83a2a'));
  { const va = 1 - tramo(t, W(22.56), W(22.88)); if (va > 0) for (let k = 0; k < 4; k++) { const u = (t * 0.6 + k / 4) % 1; aclara(110 + Math.sin(u * 6 + k) * 2, 140 - u * 14, BL, 0.5 * (1 - u) * va); } }
  // Alejandro, arrodillado junto a la cama; alza la mano sin volverse
  const PARA = W(21.0);
  arrodillado(EL.alejandroAM, 136, 156, t, ROPA_AL, { dir: 1, triste: true, sostiene: t > PARA && t < W(22.4) ? [130, 136] : false });
  // el criado que trae otra bandeja: se para, la deja en la mesita y se va
  const ve = tramo(t, W(20.0), PARA), DEJA = W(21.9), vuelve = tramo(t, W(22.3), H6 - 0.1);
  const xc = vuelve > 0 ? lerp(70, -20, ease(vuelve)) : lerp(-20, 70, ease(ve));
  const rc = R.actor(EL.artesanoAM, ri(xc), 168, t, { dir: vuelve > 0 ? -1 : 1, anda: (ve > 0 && ve < 1) || (vuelve > 0 && vuelve < 1), sostiene: t < DEJA ? true : false, sorpresa: t > PARA && t < DEJA, triste: t > DEJA }); sombra(ri(xc) + 7, 169, 6);
  tintar(hex('#0c0a20'), 0.22 * tramo(t, W(22.6), H6), 0, 179);
  { const [bx, by] = t < DEJA ? rc.mano : [104, 146]; if (t < DEJA || true) { rr(bx - 5, by - 1, bx + 5, by, hex('#c8963e')); R.disco(bx - 2, by - 2, 2, hex('#e8d8b0')); R.disco(bx + 2, by - 2, 2, hex('#a8402a')); } }
};

// ── 6 · el templo del fuego: la orden; el mago cubre la llama; las hogueras de los montes se apagan ──
const FAROS = [[238, 70, W(25.7)], [262, 64, W(25.95)], [282, 74, W(26.2)], [222, 82, W(26.46)], [300, 60, W(27.2)], [252, 52, W(28.16)]];
const h6 = (t) => {
  fijo('templo', () => {
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { let c = mez(hex('#5a4a40'), hex('#3a2e28'), y / 180 + (hh(x >> 2, y >> 2, 261) - 0.5) * 0.1); R.pset(x, y, c); }
    // muro de sillares
    for (let y = 10; y < 146; y++) for (let x = 0; x < 320; x++) { const f = Math.floor(y / 8), off = f % 2 ? 8 : 0; if ((y % 8) === 0 || ((x + off) % 16) === 0) osc(x, y, 0.3); else if ((y % 8) === 1) aclara(x, y, hex('#a89070'), 0.15); }
    // el arco abierto a la noche: los montes con sus hogueras
    for (let y = 30; y <= 140; y++) for (let x = 206; x <= 312; x++) { const dx = x - 259, top = 30 + 53 - Math.sqrt(Math.max(0, 53 * 53 - dx * dx)); if (y < top) continue; R.pset(x, y, mez(hex('#141a38'), hex('#3a3a68'), (y - 30) / 110)); }
    for (let k = 0; k < 30; k++) { const x = 208 + ri(hh(k, 1, 262) * 102), y = 32 + ri(hh(k, 2, 262) * 50); const dx = x - 259; if (y > 30 + 53 - Math.sqrt(Math.max(0, 53 * 53 - dx * dx))) ps(x, y, k % 4 ? hex('#8a90c0') : BL); }
    R.recorte([206, 30, 312, 140]);
    cordillera((x) => 86 - 24 * (0.5 + 0.5 * ond2(x, 0.05, 0.13, 0.31, 4)), hex('#2a2a48'), hex('#1e1e38'), hex('#3a3a5a'), hex('#16162a'), 263, -1, 0);
    cordillera((x) => 110 - 14 * (0.5 + 0.5 * ond2(x, 0.04, 0.1, 0.27, 9)), hex('#1e1a2e'), hex('#141020'), hex('#2a2640'), hex('#100c1a'), 264, -1, 0);
    R.recorte(null);
    for (let y = 30; y <= 140; y++) for (let x = 202; x <= 316; x++) { const dx = x - 259, top = 30 + 53 - Math.sqrt(Math.max(0, 53 * 53 - dx * dx)), r = Math.hypot(dx, Math.max(0, 83 - y)); if ((x < 206 || x > 312 || (y >= top - 4 && y < top)) && y >= top - 4) R.pset(x, y, (y + x) % 9 === 0 ? hex('#5a4838') : hex('#8a7058')); }
    // las columnas y el techo con el agujero del humo
    rr(0, 0, 319, 10, hex('#2a2018')); rr(120, 0, 160, 6, hex('#0c0a10'));
    for (const x of [20, 186]) { rr(x - 6, 10, x + 6, 146, hex('#8a7a64')); rr(x - 6, 10, x - 4, 146, hex('#b8a888')); rr(x + 4, 10, x + 6, 146, hex('#5a4a3a')); rr(x - 9, 10, x + 9, 16, hex('#a89878')); rr(x - 9, 140, x + 9, 146, hex('#a89878')); }
    // el suelo y el altar escalonado del fuego
    losas(146, 179, hex('#6a5a4a'), hex('#5a4a3c'), hex('#3a2e24'), 110);
    for (const [w, y0, y1, c] of [[30, 138, 150, hex('#c8b898')], [22, 124, 138, hex('#d8c8a8')], [12, 104, 124, hex('#e0d0b0')], [18, 98, 104, hex('#d0c0a0')]]) { rr(110 - w, y0, 110 + w, y1, c); rr(110 - w, y0, 110 + w, y0, mez(c, BL, 0.4)); rr(110 + w - 3, y0, 110 + w, y1, mez(c, K, 0.3)); }
    for (let x = 80; x <= 140; x++) osc(x, 151, 0.4);
    { const cx = 110, cy = 40; R.disco(cx, cy, 7, hex('#b8a888')); R.disco(cx, cy, 5, hex('#8a7a64')); R.disco(cx - 1, cy - 1, 3, hex('#c8b898')); for (const d of [-1, 1]) for (let k = 0; k < 5; k++) { R.linea(cx + d * 8, cy - 2 + k * 2, cx + d * (36 - k * 5), cy - 6 + k * 3, k % 2 ? hex('#a89878') : hex('#c8b898')); } for (let k = 0; k < 4; k++) R.linea(cx - 3 + k * 2, cy + 8, cx - 5 + k * 3, cy + 18, hex('#a89878')); }
    for (const x of [44, 176]) { R.linea(x, 10, x, 50, hex('#3a2a1a')); R.disco(x, 54, 4, hex('#8a6020')); rr(x - 4, 51, x + 4, 52, hex('#c89a3a')); } for (let k = 0; k < 6; k++) { rr(88 + k * 8, 128, 89 + k * 8, 133, hex('#8a6a3a')); }
  });
  // la llama sagrada: grande hasta «put out», luego brasas y humo
  const CUBRE = W(25.12), ap = tramo(t, CUBRE, CUBRE + 0.5);
  if (ap < 1) { const s = 1.6 * (1 - ap); for (let j = 0; j < ri(24 * (1 - ap)); j++) { const w = (1 - j / 24) * 7 * (1 - ap) + Math.sin(t * 13 + j * 0.7) * 1.2, cx = 110 + Math.sin(t * 9 + j * 0.3) * j * 0.12; for (let i = -w; i <= w; i++) ps(ri(cx + i), 97 - j, Math.abs(i) < w * 0.35 && j < 14 ? hex('#fff4c0') : Math.abs(i) < w * 0.7 ? hex('#f8b040') : hex('#d85a20')); } fuego(110, 98, t, s); for (let k = 0; k < 10; k++) { const u = (t * 2.2 + k / 10) % 1; const x = 110 + Math.sin(t * 7 + k * 2) * 5 * s * (1 - u), y = 96 - u * 26 * s; ps(x, y, u < 0.4 ? hex('#fff0a0') : u < 0.7 ? hex('#f8a040') : hex('#c84020')); } halo(110, 86, ri(36 * (1 - ap)) + 2, hex('#ffb060'), 0.55, 0.3); }
  else { for (let k = 0; k < 5; k++) ps(104 + k * 3, 97, Math.sin(t * 5 + k) > 0 ? hex('#c84020') : hex('#6a2a14')); }
  humo(112, 92, t, hex('#8a8088'), 5, 70); for (const x of [44, 176]) humo(x, 50, t + x, hex('#a8a0a8'), 3, 20);
  // las hogueras de los montes: se apagan una a una
  R.recorte([206, 30, 312, 140]);
  for (const [x, y, s0] of FAROS) { const ap2 = tramo(t, s0, s0 + 0.4); if (ap2 < 1) { fuego(x, y, t + x, 0.35 * (1 - ap2) + 0.05); halo(x, y - 2, ri(8 * (1 - ap2)) + 1, hex('#ffb060'), 0.6, 0.35); } else humo(x, y - 1, t + x, hex('#5a5a70'), 2, 10); }
  R.recorte(null);
  // la sala se oscurece cuando se apaga el fuego
  tintar(hex('#14102a'), 0.32 * ease(tramo(t, CUBRE, CUBRE + 1.2)), 0, 179);
  // el mensajero que trae la orden; el mago que cubre la llama; el otro baja la cabeza
  const vm = tramo(t, H6 + 0.05, W(23.9)), xm = lerp(-18, 30, ease(vm));
  R.actor(EL.soldadoAM, ri(xm), 166, t, { dir: 1, anda: vm > 0 && vm < 1, dedo: t > W(24.0) && t < W(24.8), habla: t > W(24.0) && t < W(24.9) && parla(t) }); sombra(ri(xm) + 7, 167, 6);
  const va = tramo(t, W(24.2), W(24.9)), xg = lerp(160, 128, ease(va));
  const mg = R.actor(EL.persaAM, ri(xg), 162, t, { dir: -1, anda: va > 0 && va < 1, sostiene: t > W(24.7) && t < CUBRE + 0.9 ? [116, ri(lerp(86, 96, tramo(t, CUBRE - 0.3, CUBRE)))] : false, triste: t > CUBRE + 0.4 }); sombra(ri(xg) + 7, 163, 6);
  if (t > W(24.7) && t < CUBRE + 0.9) { const [mx, my] = mg.mano; R.linea(mx, my, mx - 4, my + 2, hex('#8a6a3a')); for (let i = -3; i <= 3; i++) ps(mx - 6 + i, my + 3 + Math.abs(i) * 0.4, hex('#c89a3a')); rr(mx - 9, my + 4, mx - 3, my + 4, hex('#8a6020')); }
  R.actor(EL.persaAM, 60, 160, t, { dir: 1, triste: t > CUBRE + 0.3, quieto: t < CUBRE }); sombra(67, 161, 6);
};
// ── 7 · Babilonia desde el jardín del palacio: ocho lunas; «323» ──
const h7 = (t) => {
  fijo('jardin', () => {
    degradado(0, 319, [[0, hex('#141c3a')], [70, hex('#2a2c58')], [118, hex('#6a4a6a')]]);
    for (let k = 0; k < 90; k++) { const x = ri(hh(k, 1, 271) * 319), y = ri(hh(k, 2, 271) * 100); if (libre(x, y)) ps(x, y, k % 5 ? hex('#8a90c0') : BL); }
    // el zigurat lejano, las murallas, los tejados con lámparas
    const ZX = 210; for (let k = 0; k < 6; k++) { const w = 36 - k * 5, y1 = 116 - k * 7, y0 = y1 - 7; rr(ZX - w, y0, ZX + w, y1, mez(hex('#3a2e40'), hex('#2a2030'), k / 8)); rr(ZX - w, y0, ZX + w, y0, hex('#5a4858')); rr(ZX + w - 4, y0, ZX + w, y1, hex('#22182a')); }
    rr(ZX - 4, 66, ZX + 4, 74, hex('#3a6ab8')); R.linea(ZX - 30, 116, ZX - 4, 74, hex('#4a3a4a'));
    for (let x = 0; x < 320; x++) { const top = 112 + ((x >> 3) % 3 === 0 ? -4 : 0) + (x > 140 && x < 160 ? -6 : 0); for (let y = top; y < 124; y++) R.pset(x, y, y === top ? hex('#5a4a5a') : hex('#2e2436')); if ((x >> 1) % 3 === 0) ps(x, top - 1, hex('#2e2436')); }
    for (let k = 0; k < 24; k++) { const x = ri(hh(k, 1, 272) * 319), y = 116 + ri(hh(k, 2, 272) * 6); ps(x, y, hex('#f8c060')); }
    // el canal del jardín que refleja, la hierba, los macizos
    for (let y = 124; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, mez(hex('#1e2a24'), hex('#14201a'), (y - 124) / 56 + (hh(x >> 1, y, 273) - 0.5) * 0.2));
    for (let y = 140; y < 152; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y === 140 ? hex('#8a7a6a') : y === 151 ? hex('#5a4a40') : mez(hex('#2a3460'), hex('#1a2040'), (y - 140) / 12));
    for (let k = 0; k < 60; k++) { const x = ri(hh(k, 1, 274) * 319), y = 156 + ri(hh(k, 2, 274) * 22); ps(x, y, k % 3 ? hex('#c83a5a') : hex('#e8d8f0')); ps(x, y + 1, hex('#2a4a2a')); }
    for (const x of [16, 76, 244, 304]) { sombra(x, 176, 8, 0.4); rr(x - 6, 166, x + 6, 175, hex('#8a4a2a')); rr(x - 7, 165, x + 7, 166, hex('#a85a30')); for (let k = 0; k < 14; k++) { const a = hh(k, 1, 277 + x) * Math.PI, r = 4 + hh(k, 2, 277 + x) * 6; R.disco(ri(x + Math.cos(a) * r * 1.2), ri(162 - Math.sin(a) * r), 3, k % 3 ? hex('#1e3a24') : hex('#2e5a30')); } ps(x - 2, 156, hex('#e8d8f0')); ps(x + 3, 158, hex('#c83a5a')); }
    for (let y = 152; y < 180; y++) for (let x = 128; x < 192; x++) if (Math.abs(x - 160) < 10 + (y - 152) * 0.9) R.pset(x, y, ((x + y) % 7 === 0) ? hex('#4a4058') : hex('#5a5068'));
    rr(130, 160, 190, 164, hex('#8a7a6a')); rr(130, 160, 190, 160, hex('#b8a890')); for (const x of [134, 186]) { rr(x - 2, 164, x + 2, 172, hex('#6a5a4a')); } sombra(160, 173, 30, 0.35);
  });
  // las ocho lunas cruzan el cielo, una por mes («eight months»), y se quedan en la llena de junio
  const L8 = tramo(t, H7 + 0.15, W(30.74));
  for (let k = 0; k < 8; k++) { const u = (k + 1) / 8; if (L8 < u - 0.125) break; const x = lerp(36, 286, k / 7), y = 72 - Math.sin(k / 7 * Math.PI) * 40, f = k === 7 ? 1 : cl((L8 - (u - 0.125)) * 8) * (L8 > u + 0.06 ? 0.35 : 1);
    if (!libre(x, y)) continue; R.disco(ri(x), ri(y), 5, mez(hex('#2a2c58'), hex('#f0ecd8'), f)); const fase = (k + 1) / 8; R.disco(ri(x + (fase < 1 ? (1 - fase) * 10 - 5 : 99)), ri(y), 5, mez(hex('#2a2c58'), hex('#2a2c58'), 1)); if (k === 7) halo(x, y, 16, hex('#f0ecd8'), 0.5, 0.25); }
  if (L8 > 0.9) for (let k = 0; k < 8; k++) { const y = 142 + k, w = 5 - k * 0.5 + Math.sin(t * 3 + k) * 1.5; if (w > 0) R.linea(ri(286 - w), y, ri(286 + w), y, hex('#c8c8d8')); }
  numeroSube('323', 160, 56, tramo(t, W(30.96), W(31.3)), tramo(t, W(32.6), W(33.0)));
  // los reflejos en el canal, las palmeras, las luciérnagas, un murciélago
  for (let k = 0; k < 14; k++) { const y = 142 + (k % 5) * 2, x = (hh(k, 1, 275) * 320 + t * 6) % 320; if (Math.sin(t * 3 + k) > 0) R.linea(ri(x), y, ri(x + 4), y, hex('#6a7ab0')); }
  for (const [x, b, h, k] of [[20, 140, 46, 1], [44, 138, 38, 2], [282, 140, 50, 3], [306, 138, 40, 4]]) palmera(x, b, h, t, k, hex('#1a1414'), hex('#14201a'), hex('#24301e'));
  for (let k = 0; k < 14; k++) { const b = Math.sin(t * (2 + hh(k, 1, 276)) + k * 2); if (b > 0.2) aclara(20 + hh(k, 2, 276) * 280 + Math.sin(t * 0.6 + k) * 8, 128 + hh(k, 3, 276) * 40, hex('#e8f080'), b); }
  { const a = t * 1.3, x = ri(150 + Math.cos(a) * 60), y = ri(90 + Math.sin(a * 2) * 10), w = Math.sin(t * 16) > 0 ? 1 : 0; ps(x, y, K); ps(x - 1, y - w, K); ps(x + 1, y - w, K); ps(x - 2, y - 1 + w, K); ps(x + 2, y - 1 + w, K); }
  // un guardia con su antorcha recorre el muro
  const xg = 60 + ((t * 8) % 180); soldadito(xg, 110, t, { anda: true, dir: 1 }); fuego(xg + 4, 98, t, 0.2); halo(xg + 4, 96, 6, hex('#ffb060'), 0.5, 0.3);
};

// ── 8 · el banquete: brindis; en «fever» se le cae la copa ──
const h8 = (t) => {
  fijo('banquete', () => {
    for (let y = 0; y < 140; y++) for (let x = 0; x < 320; x++) R.pset(x, y, mez(hex('#4a2a3a'), hex('#2a1824'), y / 140 + (hh(x >> 2, y >> 2, 281) - 0.5) * 0.1));
    // el pabellón: columnas de palmera, cortinas recogidas y el jardín de noche al fondo
    for (const [x0, x1] of [[40, 120], [200, 280]]) { for (let y = 20; y < 120; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, mez(hex('#1a2438'), hex('#2a2a48'), (y - 20) / 100)); for (let k = 0; k < 12; k++) ps(x0 + ri(hh(k, x0, 282) * (x1 - x0)), 22 + ri(hh(k, 2, 282) * 40), hex('#8a90c0')); for (let x = x0; x <= x1; x++) { const top = 100 + ri(ond2(x, 0.1, 0.25, 0.5, x0) * 4); for (let y = top; y < 120; y++) R.pset(x, y, hex('#141c18')); } }
    for (const x of [30, 130, 190, 290]) { rr(x - 6, 14, x + 6, 140, hex('#8a6a4a')); for (let y = 14; y < 140; y += 4) R.linea(x - 6, y, x + 6, y + 2, hex('#6a4a2a')); rr(x - 6, 14, x - 5, 140, hex('#b8946a')); for (let k = 0; k < 7; k++) { const a = -Math.PI + k / 6 * Math.PI; R.linea(x, 14, ri(x + Math.cos(a) * 12), ri(14 + Math.sin(a) * 5 + 6), hex('#c89a3a')); } }
    for (const [x, d] of [[40, 1], [120, -1], [200, 1], [280, -1]]) for (let y = 14; y < 110; y++) { const w = 6 + Math.max(0, y - 80) * 0.1; for (let i = 0; i < w; i++) ps(x + d * i, y, (i + (y >> 2)) % 4 ? hex('#8a2a4a') : hex('#6a1a3a')); }
    rr(0, 0, 319, 14, hex('#3a1a2a')); for (let x = 0; x < 320; x += 8) R.disco(x, 12, 3, hex('#5a2a3a'));
    losas(140, 179, hex('#8a6a5a'), hex('#7a5a4a'), hex('#4a3428'), 160, 18);
  });
  for (const x of [70, 160, 250]) { R.linea(x, 14, x, 40, hex('#3a2a1a')); lampara(x - 3, 42, t, { k: x }); }
  for (const [x0, x1] of [[30, 130], [130, 190], [190, 290]]) for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0), y = ri(20 + Math.sin(u * Math.PI) * 10 + Math.sin(t * 1.2 + x0) * Math.sin(u * Math.PI)); ps(x, y, hex('#3a6a2a')); if (x % 4 === 0) { ps(x, y + 1, (x >> 2) % 3 ? hex('#e8d8f0') : hex('#c83a5a')); ps(x, y - 1, hex('#5a8a3a')); } }
  { const rs = R.actor(EL.artesanoAM, 276, 166, t, { dir: -1, sostiene: true, sorpresa: t > W(35.6) }); sombra(283, 167, 6); const [jx, jy] = rs.mano; R.disco(jx - 1, jy - 3, 3, hex('#a85a30')); rr(jx - 2, jy - 8, jx, jy - 6, hex('#a85a30')); }
  brasero(16, 150, t, 0.7); brasero(306, 150, t, 0.7);
  // los comensales detrás de la mesa baja: brindan en «Babylon»
  const BRINDA = W(33.4), FIEBRE = W(34.92), CAE = W(35.35), LEVANTA = W(36.04);
  const cup = (x, y) => { R.disco(x, y, 2, hex('#e0b440')); ps(x, y + 3, hex('#b8863a')); ps(x, y + 2, hex('#b8863a')); ps(x - 1, y - 1, hex('#fff0a0')); };
  const xp = t > LEVANTA ? lerp(70, 112, ease(tramo(t, LEVANTA, LEVANTA + 0.6))) : 70;
  for (const [def, x, k] of [[EL.perseguidorAM, 196, 1], [EL.soldadoAM, 236, 2]]) { const r = R.actor(def, x, 150, t, { dir: -1, sostiene: t > BRINDA + 0.1 && t < FIEBRE + 0.3 ? true : false, sonrisa: t < FIEBRE, sorpresa: t > FIEBRE + 0.4, habla: t < FIEBRE && parla(t, k) }); if (t > BRINDA + 0.1 && t < FIEBRE + 0.3) cup(r.mano[0] - 2, r.mano[1] - 2); }
  const al = R.actor(EL.alejandroAM, 146, 150, t, { dir: 1, sostiene: t < BRINDA ? true : t < FIEBRE ? [158, 118] : t < CAE ? [150, 120] : t < W(37.0) ? [152, 112] : false, sonrisa: t < FIEBRE, triste: t > FIEBRE + 0.2, habla: t > H8 + 0.2 && t < BRINDA + 0.8 && parla(t) });
  if (t < CAE) cup(al.mano[0] + 1, al.mano[1] - 2);
  else { const u = tramo(t, CAE, CAE + 0.35); if (u < 1) cup(ri(lerp(al.mano[0], 168, u)), ri(lerp(al.mano[1], 140, u * u))); else { R.disco(170, 141, 2, hex('#e0b440')); ps(172, 141, hex('#b8863a')); for (let i = 0; i < 6; i++) ps(173 + i, 141, hex('#6a1a3a')); } }
  const rp = R.actor(EL.ptolomeoAM, ri(xp), t > LEVANTA ? 160 : 150, t, { dir: 1, anda: t > LEVANTA && t < LEVANTA + 0.6, sostiene: t > BRINDA + 0.1 && t < FIEBRE + 0.3 ? true : false, sonrisa: t < FIEBRE, sorpresa: t > FIEBRE + 0.3, habla: t < FIEBRE && parla(t, 3) }); if (t > LEVANTA) sombra(ri(xp) + 7, 161, 6);
  if (t > BRINDA + 0.1 && t < FIEBRE + 0.3) cup(rp.mano[0] - 2, rp.mano[1] - 2);
  // la mesa baja con su mantel, fruta, panes y jarras (tapa las piernas)
  rr(52, 140, 268, 146, hex('#e8dcc0')); rr(52, 140, 268, 140, BL); for (let x = 54; x < 268; x += 6) ps(x, 146, hex('#c8a050')); rr(56, 147, 60, 160, hex('#5a3a22')); rr(260, 147, 264, 160, hex('#5a3a22')); for (let x = 52; x <= 268; x++) osc(x, 161, 0.35);
  for (const [x, c] of [[80, '#c83a2a'], [86, '#6a8a3a'], [92, '#e0a030'], [118, '#c83a2a'], [214, '#6a2a5a'], [220, '#6a2a5a'], [226, '#8a3a6a']]) { R.disco(x, 138, 2, hex(c)); ps(x - 1, 137, BL); }
  for (const x of [104, 248]) { R.disco(x, 136, 3, hex('#b8663a')); rr(x - 1, 130, x + 1, 133, hex('#b8663a')); ps(x - 2, 135, hex('#e8a070')); }
  R.disco(186, 138, 3, hex('#d8b070')); R.disco(192, 138, 3, hex('#c8a060'));
};

// ── 9 · el patio ante la alcoba: los días pasan; fuera esperan cada vez más soldados ──
const h9 = (t) => {
  fijo('patio9', () => {
    degradado(0, 319, [[0, hex('#7aa0c8')], [60, hex('#c8d8e0')]]);
    for (let y = 60; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, hex('#c8d8e0'));
    // la fachada de ladrillo con la ventana de la alcoba y la puerta
    muro(40, 30, 280, 140, hex('#c89a6a'), hex('#9a7048'), hex('#e0b888'), 12, 6, 291);
    for (let x = 40; x <= 280; x++) for (let y = 24; y < 30; y++) R.pset(x, y, (x >> 2) % 2 ? hex('#a8784a') : hex('#c89a6a'));
    for (let x = 44; x < 280; x += 20) { rr(x, 56, x + 3, 62, hex('#3a6ab8')); ps(x + 1, 57, hex('#8ab8e8')); }
    rr(144, 46, 176, 80, hex('#3a2418')); R.disco(160, 46, 16, hex('#3a2418')); rr(146, 48, 174, 80, hex('#2a1810'));
    rr(140, 96, 180, 140, hex('#5a3a22')); R.disco(160, 96, 20, hex('#5a3a22')); rr(144, 100, 176, 140, hex('#3a2418')); for (let y = 100; y < 140; y += 6) R.linea(144, y, 176, y, hex('#4a2e1e')); R.disco(172, 120, 1, hex('#e0b440'));
    for (const x of [44, 276]) { rr(x - 5, 30, x + 5, 140, hex('#e0c8a0')); rr(x - 5, 30, x - 4, 140, hex('#f8e8c8')); rr(x + 4, 30, x + 5, 140, hex('#a8906a')); }
    // los muros laterales del patio y las palmeras
    for (let x = 0; x < 40; x++) for (let y = 40 + ri((40 - x) * 0.4); y < 150; y++) R.pset(x, y, mez(hex('#a87a4a'), hex('#8a6038'), (y - 40) / 110));
    for (let x = 280; x < 320; x++) for (let y = 40 + ri((x - 280) * 0.4); y < 150; y++) R.pset(x, y, mez(hex('#a87a4a'), hex('#8a6038'), (y - 40) / 110));
    losas(140, 179, hex('#d8c098'), hex('#c8b088'), hex('#8a7a5a'), 160, 16);
  });
  // el ciclo: día, noche, día, noche («day by day»)
  const ph = tramo(t, H9 + 0.1, H10 - 0.3) * 2, dia = 0.5 + 0.5 * Math.cos(ph * Math.PI * 2), noche = 1 - dia;
  { const sa = (ph % 1); if (dia > 0.3) { const x = lerp(-10, 330, sa), y = 30 - Math.sin(sa * Math.PI) * 14 + 20; if (y < 40 && libre(x, y)) { halo(x, y, 10, hex('#fff4c0'), 0.7 * dia, 0.4); R.disco(ri(x), ri(y), 4, hex('#fff8e0')); } } }
  palmera(16, 150, 52, t, 1); palmera(304, 150, 48, t, 2);
  tintar(hex('#141a3a'), 0.62 * noche, 0, 179);
  if (noche > 0.2) { for (let k = 0; k < 20; k++) { const x = ri(hh(k, 1, 292) * 319), y = ri(hh(k, 2, 292) * 22); if (libre(x, y) && (x < 40 || x > 280)) aclara(x, y, BL, noche * 0.8); } }
  // la ventana siempre encendida
  for (let y = 48; y <= 80; y++) for (let x = 146; x <= 174; x++) { const dx = x - 160, dy = y - 48; if (y < 48 + 16 - Math.sqrt(Math.max(0, 256 - dx * dx)) + 0) continue; R.pset(x, y, mez(hex('#f8c070'), hex('#c87838'), dy / 32 + Math.sin(t * 9) * 0.05)); }
  halo(160, 66, 26, hex('#ffc070'), 0.25 + 0.35 * noche, 0.25);
  // los soldados que esperan: aparecen más cada día
  const n = 3 + ri(ph * 4);
  const SIT = [[60, 160, 1], [238, 158, -1], [96, 170, 1], [206, 172, -1], [120, 156, 1], [266, 168, -1], [30, 172, 1], [186, 158, -1], [78, 150, 1], [290, 174, -1], [140, 176, 1]];
  for (let k = 0; k < Math.min(n, SIT.length); k++) { const [x, y, d] = SIT[k]; if (k % 3 === 2) arrodillado(EL.soldadoAM, x, y, t, hex('#a8302a'), { dir: d, triste: true }); else { R.actor(EL.soldadoAM, x, y, t, { dir: d, triste: true, quieto: k % 2 === 0 }); sombra(x + 7, y + 1, 6); } }
  // el médico entra y sale por la puerta
  { const u = (ph * 1.0) % 1, x = u < 0.5 ? lerp(150, 110, u * 2) : lerp(110, 150, (u - 0.5) * 2); R.actor(EL.adivinoAM, ri(x), 146, t, { dir: u < 0.5 ? -1 : 1, anda: true, triste: true }); sombra(ri(x) + 7, 147, 6); }
};

// ── 10 · los generales ante la cama de cortinas cerradas: «¿a quién?» ──
const h10 = (t) => {
  fijo('alcoba10', () => {
    for (let y = 0; y < 132; y++) for (let x = 0; x < 320; x++) R.pset(x, y, mez(hex('#2a3a5a'), hex('#1a2440'), y / 132 + (hh(x >> 2, y >> 2, 301) - 0.5) * 0.1));
    for (let y = 0; y < 132; y++) for (let x = 0; x < 320; x++) { if ((y % 10) === 0 || ((x + (Math.floor(y / 10) % 2) * 10) % 20) === 0) R.pset(x, y, hex('#142038')); else if (hh(x >> 1, y >> 1, 302) > 0.93) R.pset(x, y, hex('#3a5a8a')); }
    for (let x = 0; x < 320; x++) for (let y = 92; y < 104; y++) R.pset(x, y, y === 92 || y === 103 ? hex('#e0b440') : hex('#c8963e')); for (let x = 8; x < 320; x += 18) { R.disco(x, 97, 3, hex('#f0e8d8')); ps(x, 97, hex('#c83a2a')); }
    rr(0, 0, 319, 8, hex('#3a2418')); for (let x = 0; x < 320; x += 24) rr(x, 8, x + 6, 12, hex('#4a2e1e'));
    losas(132, 179, hex('#8a6a50'), hex('#7a5a42'), hex('#3a2a1e'), 200, 16);
    // el mapa del imperio colgado en la pared (izquierda)
    rr(20, 30, 90, 76, hex('#5a3a22')); rr(22, 32, 88, 74, hex('#e8d8b0')); for (let y = 34; y < 73; y++) for (let x = 24; x < 87; x++) if (hh(x >> 2, y >> 2, 303) > 0.55) R.pset(x, y, hex('#c8b080')); R.linea(28, 60, 50, 50, hex('#a8302a')); R.linea(50, 50, 84, 44, hex('#a8302a')); R.disco(30, 64, 4, hex('#6a9ac8'));
  });
  // la cama grande con su dosel: las cortinas CERRADAS (detrás, solo una luz que late)
  const CX = 230, cx0 = 170, cx1 = 296;
  sombra(CX, 165, 62, 0.45); rr(cx0, 60, cx1, 66, hex('#5a1a4a')); for (let x = cx0; x <= cx1; x += 4) ps(x, 67, hex('#e0b440')); R.linea(cx0, 60, cx1, 60, hex('#e0b440'));
  for (let x = cx0 + 2; x < cx1 - 2; x++) for (let y = 67; y < 160; y++) { const pl = Math.sin(x * 0.55 + Math.sin(t * 0.9 + y * 0.04) * 0.8); R.pset(x, y, pl > 0.5 ? hex('#8a3a7a') : pl < -0.6 ? hex('#4a1a3e') : hex('#6a2a5e')); }
  { const g = 0.18 + 0.1 * Math.sin(t * 2.2); for (let y = 90; y < 150; y++) for (let x = 200; x < 270; x++) if (tr(x, y, g * 2 - Math.hypot(x - 236, y - 118) / 60)) aclara(x, y, hex('#ffc890'), 0.25); }
  for (const x of [cx0, cx1]) { rr(x - 2, 58, x + 2, 162, hex('#6a3a1a')); rr(x - 2, 58, x - 1, 162, hex('#9a6028')); R.disco(x, 57, 3, hex('#e0b440')); }
  lampara(144, 120, t, { k: 7 }); R.linea(148, 122, 148, 164, hex('#8a6020')); rr(142, 164, 154, 166, hex('#6a4818')); sombra(148, 167, 7, 0.4);
  // el guardia en la puerta; Pérdicas y Ptolomeo; Ptolomeo se inclina y pregunta
  R.actor(EL.soldadoAM, 30, 164, t, { dir: 1, triste: true }); sombra(37, 165, 6); R.linea(42, 164, 44, 120, hex('#6a4a2a')); ps(44, 119, hex('#d0d0d8'));
  const PREG = W(43.1), IMP = W(44.56);
  const vp = tramo(t, PREG - 0.4, PREG), xp = lerp(110, 126, ease(vp));
  const rp = R.actor(EL.ptolomeoAM, ri(xp), 164, t, { dir: 1, anda: vp > 0 && vp < 1, habla: t > PREG && t < IMP + 0.4 && parla(t), triste: t < PREG, sorpresa: t > W(45.6) }); sombra(ri(xp) + 7, 165, 6);
  if (t > PREG && t < W(45.4)) R.bocadillo(ri(xp) + 4, 126, { icono: '?' });
  const vd = tramo(t, IMP, IMP + 0.6), xd = lerp(70, 92, ease(vd));
  R.actor(EL.perseguidorAM, ri(xd), 170, t, { dir: 1, anda: vd > 0 && vd < 1, triste: t < IMP, sorpresa: t > IMP + 0.2 }); sombra(ri(xd) + 7, 171, 6);
  for (let k = 0; k < 6; k++) { const u = (t * 0.15 + k / 6) % 1; aclara(40 + k * 50 + Math.sin(t + k) * 6, 130 - u * 90, hex('#c8c0b0'), 0.2 * (1 - u)); }
};

// ── 11 · inserto: la diadema en su cojín; cuatro manos se alargan «al más fuerte»; la lámpara se apaga ──
const h11 = (t) => {
  fijo('mesa11', () => {
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const f = Math.sin(y * 0.5 + Math.sin(x * 0.02) * 3 + x * 0.01); let c = mez(hex('#7a4a24'), hex('#5a3418'), 0.5 + 0.3 * f + (hh(x >> 2, y, 311) - 0.5) * 0.2); if ((y % 30) === 0) c = hex('#3a2010'); R.pset(x, y, c); }
    // el mapa extendido con piedras en las esquinas
    for (let y = 30; y < 160; y++) for (let x = 30; x < 290; x++) { let c = mez(hex('#e8d8b0'), hex('#d0bc90'), (hh(x >> 1, y >> 1, 312) - 0.5) * 0.25 + 0.4 + 0.15 * Math.sin(x * 0.05 + y * 0.03)); const mar = 0.5 * Math.sin(x * 0.045 + 1) + 0.3 * Math.sin(y * 0.07 + x * 0.02) + 0.2 * Math.sin(x * 0.13 + y * 0.11) - (x - 30) / 120 + (y - 90) / 200; if (mar > 0.15) c = mar > 0.22 ? mez(hex('#8ab0c8'), hex('#6a98b8'), (mar - 0.22) * 2) : hex('#5a7a8a'); else if (0.4 * Math.sin(x * 0.08 + y * 0.05) + 0.3 * Math.sin(y * 0.12) > 0.5) c = mez(c, hex('#a8c0a0'), 0.35); R.pset(x, y, c); }
    for (const [x, y] of [[200, 60], [210, 66], [222, 58], [236, 64], [250, 56], [264, 62]]) { R.poligono([[x - 4, y + 3], [x, y - 4], [x + 4, y + 3]], hex('#8a6a4a')); ps(x, y - 3, hex('#f8f0e0')); }
    for (let k = 0; k < 60; k++) { const u = k / 59; ps(ri(lerp(150, 250, u) + Math.sin(u * 12) * 4), ri(lerp(150, 70, u)), hex('#6a9ac0')); ps(ri(lerp(130, 210, u) + Math.sin(u * 9) * 3), ri(lerp(150, 80, u)), hex('#6a9ac0')); }
    for (let x = 30; x < 290; x++) { ps(x, 30, hex('#a8906a')); ps(x, 159, hex('#8a7050')); } for (let y = 30; y < 160; y++) { ps(30, y, hex('#a8906a')); ps(289, y, hex('#8a7050')); }
    for (let k = 0; k < 40; k++) { const u = k / 39, x = lerp(60, 270, u), y = 120 - Math.sin(u * 3) * 30 + Math.sin(u * 9) * 5; if (k % 2 === 0) { ps(x, y, hex('#a8302a')); ps(x + 1, y, hex('#a8302a')); } }
    for (const [x, y] of [[34, 34], [286, 34], [34, 156], [286, 156]]) { R.disco(x, y, 5, hex('#6a6460')); R.disco(x - 1, y - 1, 3, hex('#9a948a')); }
    // el anillo y el sello, la copa
    R.anillo(252.5, 150.5, 3, hex('#e0b440'), 1); R.disco(255, 147, 2, hex('#a83a5a'));
  });
  // el cojín púrpura y la diadema
  const DX = 160, DY = 104;
  sombra(DX, DY + 13, 26, 0.5); for (let j = -10; j <= 10; j++) for (let i = -24; i <= 24; i++) if ((i / 24) ** 4 + (j / 10) ** 4 <= 1) R.pset(DX + i, DY + j, j < -6 ? hex('#9a4a8a') : j > 6 ? hex('#4a1a42') : hex('#7a2a6a'));
  for (const [i, j] of [[-24, -10], [24, -10], [-24, 10], [24, 10]]) { R.disco(DX + i, DY + j, 2, hex('#e0b440')); }
  for (let i = -18; i <= 18; i++) { const y = DY - 3 + ri(Math.abs(i) * 0.12); ps(DX + i, y, hex('#e0b440')); ps(DX + i, y - 1, hex('#fff0a0')); ps(DX + i, y + 1, hex('#b8863a')); ps(DX + i, y + 2, hex('#8a6020')); }
  for (let j = 0; j < 12; j++) { ps(DX + 18 + j * 0.3, DY - 2 + j, hex('#f4f0e4')); ps(DX + 20 + j * 0.4, DY - 1 + j, hex('#d8d4c8')); }
  { const b = 0.5 + 0.5 * Math.sin(t * 4); estrella(DX - 8, DY - 4, b * 0.8); }
  // la lámpara de la mesa: se apaga en «when he no longer could»
  const ap = tramo(t, W(48.72), W(49.56));
  lampara(270, 60, t, { k: 8, apaga: ap });
  // las cuatro manos (brazos canónicos) que se alargan hacia la diadema y se quedan quietas
  const ALARGA = W(46.4), LLEGA = W(47.08);
  const u = ease(tramo(t, ALARGA, LLEGA)) - 0.12 * ease(tramo(t, W(47.8), W(48.6))), tb = Math.sin(t * 9) * 0.6;
  if (u > 0) {
    T.brazo(R, -10, 70, ri(lerp(-6, 126, u)), ri(lerp(78, 98 + tb, u)), '#a8302a', 1, { codo: [ri(lerp(-8, 60, u)), ri(lerp(80, 70, u))] });
    T.brazo(R, 330, 60, ri(lerp(326, 196, u)), ri(lerp(68, 96 - tb, u)), '#3a5a8a', -1, { codo: [ri(lerp(328, 256, u)), ri(lerp(70, 64, u))] });
    T.brazo(R, 60, 196, ri(lerp(62, 140, u)), ri(lerp(190, 124 + tb, u)), '#6a5a3a', 1, { codo: [ri(lerp(60, 100, u)), ri(lerp(194, 150, u))] });
    T.brazo(R, 262, 196, ri(lerp(260, 182, u)), ri(lerp(190, 126 - tb, u)), '#2a6a4a', -1, { codo: [ri(lerp(262, 224, u)), ri(lerp(194, 152, u))] });
  }
  tintar(hex('#140c18'), 0.45 * ease(ap), 0, 179);
};

// ── 12 · babilonia palacio general, de noche: el desfile de los soldados ante la cama ──
const DESF = 0.95, PASO = 3.6;
const h12 = (t) => {
  const g = T.babilonia(R, t, { encuadre: 'palacio', camara: 'general', luz: 'noche', cola: 4 });
  const t0 = H12 - 0.8;
  for (let k = 7; k >= 0; k--) { const u = (t - t0 - k * DESF) / PASO; if (u < 0 || u > 1) continue;
    let x, y = 152, d = 1, anda = true, triste = false, fade = 0;
    if (u < 0.12) { const q = u / 0.12; x = lerp(24, 40, q); y = lerp(141, 152, q); }
    else if (u < 0.55) { x = lerp(40, 196, (u - 0.12) / 0.43); }
    else if (u < 0.72) { x = 196; anda = false; triste = true; }
    else { const q = (u - 0.72) / 0.28; x = lerp(196, 172, q); y = lerp(152, 141, q); d = -1; fade = cl((q - 0.6) / 0.4); }
    const X = ri(x), Y = ri(y); R.actor(EL.soldadoAM, X, Y, t, { dir: d, anda, triste, quieto: !anda }); sombra(X + 7, Y + 1, 6, 0.4 * (1 - fade));
    if (fade > 0) for (let j = Y - 30; j <= Y + 1; j++) for (let i = X - 2; i <= X + 17; i++) if (tr(i, j, fade)) R.pset(i, j, hex('#1a1014')); }
  T.babiloniaDelante(R, t, { encuadre: 'palacio', camara: 'general', luz: 'noche', cola: 4 });
};

// ── 13 · babilonia palacio cerca: «los saludaba con los ojos»; «32» ──
const h13 = (t) => {
  T.babilonia(R, t, { encuadre: 'palacio', camara: 'cerca', luz: 'noche' });
  // el resplandor tras la cortina que late dos veces
  const p1 = tramo(t, W(55.58), W(55.92)), p2 = tramo(t, W(56.38), W(56.54)), b = Math.sin(p1 * Math.PI) + Math.sin(p2 * Math.PI);
  if (b > 0.02) halo(262, 116, ri(16 + b * 10), hex('#ffe0a0'), 0.6 * Math.min(1, b), 0.4);
  const SALUDA = W(56.7), VA = W(57.2);
  const v1 = tramo(t, VA, VA + 0.9), x1 = lerp(66, -20, ease(v1));
  if (v1 < 1) { R.actor(EL.soldadoAM, ri(x1), 156, t, { dir: v1 > 0 ? -1 : 1, anda: v1 > 0, sorpresa: t > W(55.6) && t < SALUDA, triste: t > SALUDA, sostiene: t > SALUDA && t < VA ? [ri(x1) + 12, 128] : false }); sombra(ri(x1) + 7, 157, 6); }
  const v2 = tramo(t, VA + 0.3, VA + 1.2), x2 = lerp(30, 66, ease(v2));
  R.actor(EL.soldadoAM, ri(x2), 158, t, { dir: 1, anda: v2 > 0 && v2 < 1, triste: true }); sombra(ri(x2) + 7, 159, 6);
  T.babiloniaDelante(R, t, { encuadre: 'palacio', camara: 'cerca', luz: 'noche' });
  numeroSube('32', 200, 40, tramo(t, W(58.6), W(58.95)), tramo(t, H14 - 0.4, H14 - 0.05));
};

// ── 14 · otra azotea bajo la Vía Láctea: el astrónomo graba la tablilla; la estrella fugaz ──
const h14 = (t) => {
  fijo('azotea14', () => {
    degradado(0, 319, [[0, hex('#0c1028')], [80, hex('#1e2448')], [130, hex('#3a3058')]]);
    for (let y = 0; y < 120; y++) for (let x = 0; x < 320; x++) { const d = Math.abs(y - (110 - x * 0.32)); if (d < 22 && libre(x, y) && tr(x, y, (1 - d / 22) * 0.5 * hh(x >> 2, y >> 2, 321))) aclara(x, y, hex('#c8c0e0'), 0.35); }
    for (let k = 0; k < 160; k++) { const x = ri(hh(k, 1, 322) * 319), y = ri(hh(k, 2, 322) * 116); if (libre(x, y)) ps(x, y, k % 6 ? hex('#8a90c0') : BL); }
    // la ciudad de abajo: tejados planos con lámparas, el río y el zigurat a la izquierda
    for (let k = 0; k < 6; k++) { const w = 26 - k * 4, y1 = 128 - k * 6; rr(60 - w, y1 - 6, 60 + w, y1, mez(hex('#2a2238'), hex('#1e1830'), k / 6)); rr(60 - w, y1 - 6, 60 + w, y1 - 6, hex('#3e3450')); }
    for (let x = 0; x < 320; x++) { const top = 120 + ri(hh(x >> 3, 1, 323) * 8); for (let y = top; y < 140; y++) R.pset(x, y, y === top ? hex('#4a3e58') : hex('#241c30')); }
    for (let k = 0; k < 30; k++) { const x = ri(hh(k, 1, 324) * 319), y = 124 + ri(hh(k, 2, 324) * 14); ps(x, y, hex('#f8c060')); }
    for (let y = 134; y < 140; y++) for (let x = 180; x < 320; x++) if (hh(x >> 2, y, 325) > 0.4) R.pset(x, y, mez(hex('#2a3460'), hex('#4a5a8a'), (y - 134) / 6));
    // la azotea: el pretil, las losas de barro, la estera con tablillas secándose, el cántaro
    for (let y = 140; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, mez(hex('#8a6a4a'), hex('#5a4030'), (y - 140) / 40 + (hh(x >> 2, y >> 1, 326) - 0.5) * 0.15));
    for (let x = 0; x < 320; x++) { const yb = 144; ps(x, yb, hex('#b8946a')); ps(x, yb + 1, hex('#6a4a30')); }
    for (let y = 164; y < 172; y++) for (let x = 230; x < 300; x++) R.pset(x, y, ((x >> 1) + (y >> 1)) % 2 ? hex('#a88a50') : hex('#8a6a3a'));
    for (let k = 0; k < 5; k++) { const x = 236 + k * 12; rr(x, 162, x + 8, 168, hex('#c8a070')); rr(x, 162, x + 8, 162, hex('#e0c090')); for (let j = 0; j < 3; j++) ps(x + 2 + j * 2, 165, hex('#8a6a40')); }
    for (let x = 0; x < 320; x += 22) { rr(x, 140, x + 3, 144, hex('#a88460')); rr(x, 140, x + 3, 140, hex('#c8a47a')); }
    for (let y = 150; y < 180; y += 9) for (let x = 0; x < 320; x++) if ((x + y) % 23 !== 0) ps(x, y, mez(hex('#6a4e38'), hex('#8a6a4a'), 0.3)); 
    for (const [x, y] of [[140, 168], [20, 176], [300, 178]]) { sombra(x, y + 1, 7, 0.4); for (let j = 0; j < 8; j++) for (let i = -6; i <= 6; i++) ps(x + i, y - j, (i + j) % 2 ? hex('#a87a3a') : hex('#c89a50')); R.linea(x - 6, y - 8, x + 6, y - 8, hex('#6a4a20')); for (let i = -4; i <= 4; i += 2) rr(x + i, y - 11, x + i + 1, y - 9, hex('#c8a070')); }
    R.linea(160, 144, 160, 112, hex('#6a5a4a')); R.linea(160, 112, 176, 112, hex('#6a5a4a')); R.linea(176, 112, 176, 124, hex('#a8a0a0')); R.disco(176, 125, 1, hex('#c8c8d0')); rr(156, 143, 164, 144, hex('#4a3a2a'));
    R.disco(306, 160, 6, hex('#a85a30')); rr(304, 150, 308, 154, hex('#a85a30')); ps(303, 157, hex('#d88a5a')); sombra(306, 167, 7, 0.4);
  });
  // la luna, el humo del incienso, los murciélagos
  { const my = ri(lerp(38, 70, tramo(t, H14, H14 + 5.3))); halo(240, my, 18, hex('#f0ecd8'), 0.5, 0.25); R.disco(240, my, 7, hex('#f0ecd8')); R.disco(242, my - 2, 2, hex('#d0ccb8')); }
  R.recorte([0, 50, 319, 118]); nubesC(t * 3, [[0, 96, 60, 2], [150, 84, 44, 1.5], [280, 100, 50, 2.4]], hex('#1a1a38'), hex('#2a2a4e'), hex('#3e3e66')); R.recorte(null);
  lampara(110, 140, t, { k: 9 }); humo(30, 150, t, hex('#a8a0b8'), 4, 40); R.disco(30, 156, 3, hex('#8a6020')); rr(28, 158, 32, 166, hex('#6a4818')); sombra(30, 167, 4, 0.35);
  // el compañero con la lámpara señala el cielo en «those same astronomers»
  R.actor(EL.astronomoAM, 82, 166, t, { dir: 1, dedo: t > W(60.0) && t < W(61.4), sonrisa: false, habla: t > W(60.1) && t < W(61.0) && parla(t, 2) }); sombra(89, 167, 6);
  // el astrónomo graba la tablilla: las marcas aparecen en «simply wrote» (cuñas, no letras)
  const TX = 192, TY = 118;
  rr(TX - 2, TY + 22, TX + 30, TY + 24, hex('#5a3a22')); R.linea(TX + 2, TY + 24, TX - 2, 166, hex('#4a2e1a')); R.linea(TX + 26, TY + 24, TX + 30, 166, hex('#4a2e1a')); sombra(TX + 14, 167, 16, 0.4);
  rr(TX, TY - 6, TX + 28, TY + 22, hex('#8a6a48')); rr(TX + 1, TY - 5, TX + 27, TY + 21, hex('#c8a070')); rr(TX + 1, TY - 5, TX + 27, TY - 5, hex('#e0c090'));
  const gr = tramo(t, W(61.62), W(63.06)), N = 36;
  for (let k = 0; k < N; k++) { if (k / N > gr) break; const f = Math.floor(k / 6), c = k % 6, x = TX + 4 + c * 4, y = TY - 2 + f * 4; ps(x, y, hex('#6a4a2a')); ps(x + 1, y, hex('#6a4a2a')); ps(x, y + 1, hex('#5a3a1a')); }
  const ag = R.actor(EL.astronomoAM, 220, 164, t, { dir: -1, sostiene: t > W(61.4) && t < W(63.4) ? [TX + 4 + (Math.floor(gr * N) % 6) * 4, TY - 2 + Math.floor(gr * N / 6) * 4] : false, sorpresa: t > W(64.0), triste: t > W(63.4) && t < W(64.0) }); sombra(227, 165, 6);
  if (t > W(61.4) && t < W(63.4)) { const [mx, my] = ag.mano; R.linea(mx, my, mx - 3, my - 3, hex('#3a2a1a')); }
  // la estrella fugaz en «the king had died»
  { const u = tramo(t, W(63.95), W(64.9)); if (u > 0 && u < 1) { const x = lerp(300, 150, u), y = lerp(52, 96, u); for (let k = 0; k < 18; k++) { const X = x + k * 2.6, Y = y - k * 0.78; if (libre(X, Y)) aclara(X, Y, BL, 1 - k / 18); } if (libre(x, y)) estrella(x, y, 0.8, BL); } }
};

const efectos = [
  [0.3, 'pajaros', { dur: 2 }], [W(1.7), 'pasos', { dur: 2.4 }], [W(4.8), 'brillo'],
  [H2 + 0.2, 'puerta'], [W(6.5), 'pasos', { dur: 1 }], [W(8.2), 'pasos', { dur: 0.6 }], [W(8.72), 'toc'],
  [H3 + 0.15, 'pasos', { dur: 2 }], [W(13.9), 'chof'],
  [W(15.0), 'pasos', { dur: 1 }], [W(16.2), 'papel'], [W(17.95), 'brillo'],
  [W(20.1), 'pasos', { dur: 1 }], [W(21.95), 'toc'], [W(22.4), 'pasos', { dur: 1 }],
  [H6 + 0.1, 'pasos', { dur: 0.8 }], [W(25.15), 'vapor'], [W(25.75), 'viento', { dur: 2.5 }], [W(28.2), 'campana'],
  [W(29.5), 'tic'], [W(31.0), 'brillo'],
  [W(33.45), 'publico', { dur: 1.2 }], [W(35.38), 'toc'], [W(36.1), 'pasos', { dur: 0.6 }],
  [W(38.2), 'tic'], [W(39.8), 'tic'],
  [W(43.15), 'pop'], [W(44.6), 'pasos', { dur: 0.6 }],
  [W(46.45), 'whoosh'], [W(49.5), 'vapor'],
  [H12 + 0.1, 'pasos', { dur: 4.2 }],
  [W(55.6), 'brillo'], [W(57.3), 'pasos', { dur: 1 }], [W(58.62), 'pop'],
  [W(60.0), 'viento', { dur: 3 }], [W(61.7), 'lapiz', { dur: 1.3 }], [W(64.0), 'whoosh'],
];
const año = (t) => t >= H7 ? -323 : -324;
T.rodar(E, R, [[0, h1], [H2, h2], [H3, h3], [H4, h4], [H5, h5], [H6, h6], [H7, h7], [H8, h8], [H9, h9], [H10, h10], [H11, h11], [H12, h12], [H13, h13], [H14, h14]], { efectos, cartela: '324', año });
'''))
