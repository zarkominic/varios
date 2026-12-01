# Borrador de las escenas del grupo S4 del ep51 (Dune, resumen): dr-lombrices, dr-kynes, dr-verde.
# Formato del 11: E[id] = (título, comentario de cabecera, cuerpo). Los instantes se escriben en segundos de la escena
# con la marca ⟨s⟩ y se pasan aquí a en('marca', fracción) con las marcas reales de la voz
# (atomo/plato/escenas/marcas-ep51.json). El último plano de dr-kynes se congela en dr-verde: allí sus ⟨s⟩ quedan en
# segundos de dr-kynes (literales), porque dr-verde no tiene las marcas de dr-kynes.
import json
import os
import re

_RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
_MARCAS = json.load(open(os.path.join(_RAIZ, 'atomo/plato/escenas/marcas-ep51.json')))


def _en(sid, s, fn='en'):
    m = _MARCAS[sid]['marcas']
    ks = sorted([k for k in m if not k.endswith('_fin')], key=lambda k: m[k])
    k = ks[0]
    for kk in ks:
        if m[kk] <= s + 1e-6:
            k = kk
    a, b = m[k], m[k + '_fin']
    return "%s('%s', %.4f)" % (fn, k, (s - a) / (b - a))


def _hornea(sid, cuerpo):
    return re.sub(r'⟨(-?[0-9.]+)⟩', lambda mm: _en(sid, float(mm.group(1))), cuerpo)


def _literal(cuerpo):
    return re.sub(r'⟨(-?[0-9.]+)⟩', lambda mm: '(%s)' % mm.group(1), cuerpo)


E = {}

# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# LO COMÚN (paleta, tramas, cielos, nubes, velos, dunas, capas en búfer, viñeta, cifras e iconos)
# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
COMUN = r'''
const K = T.C.k, H = (s) => hex(s), ri = Math.round, AT = T.AT, PA = T.PA, DR = T.DR;
const hh = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], di = (x, y) => (BY[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
const mez = (c1, c2, a) => { const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0; };
const rampa = (ram, v, x, y) => { const n = ram.length - 1; v = Math.max(0, Math.min(n, v)); const i = Math.floor(v); return ram[Math.min(n, (v - i) > di(x, y) ? i + 1 : i)]; };
const RAM = (...a) => a.map(H);
const ease = (u) => u * u * (3 - 2 * u), cl1 = (u) => Math.max(0, Math.min(1, u));
const pop = (t, a, d = 0.2) => (t > a && t < a + d ? Math.sin((t - a) / d * Math.PI) : 0);
const parp = (t, f = 7) => Math.sin(t * f) > -0.3;
const tin = (x, y, c, a) => { x = ri(x); y = ri(y); if (x < 0 || y < 0 || x > 319 || y > 179) return; R.pset(x, y, mez(R.pget(x, y), c, a)); };
// lo fijo de cada plano va en su búfer (se pinta una vez); prev = R.usar(b) … R.usar(prev), nunca R.usar() a secas
const CAPAS = new Map();
const capaB = (clave, fn) => { let b = CAPAS.get(clave); if (!b) { b = R.nuevo(); const prev = R.usar(b); R.recorte(null); fn(); R.recorte(null); R.usar(prev); CAPAS.set(clave, b); } return b; };
const capa = (clave, fn) => R.copiar(capaB(clave, fn));
// un cielo tramado por bandas (ram de arriba abajo) entre y0 e y1, con un brillo opcional [x, y, r, fuerza]
const cieloT = (y0, y1, ram, luz) => { for (let y = y0; y < y1; y++) for (let x = 0; x < 320; x++) {
  let v = ((y - y0) / (y1 - y0)) * (ram.length - 1) + (hh(x >> 3, y >> 2, 3) - 0.5) * 0.35;
  if (luz) { const d = Math.hypot(x - luz[0], (y - luz[1]) * 1.3); if (d < luz[2]) v += (1 - d / luz[2]) * (luz[3] ?? 1.5); }
  R.pset(x, y, rampa(ram, v, x, y)); } };
// una nube de tres tonos (sombra abajo, cuerpo y luz arriba)
const nube3 = (x, y, w, c3) => {
  const [cl, cm, cs] = c3, n = Math.max(2, Math.round(w / 8));
  for (let k = 0; k < n; k++) { const u = k / (n - 1), cx = ri(x + (k + 0.5) * w / n), r = ri(2 + (1 - Math.abs(u - 0.5) * 1.6) * w / 7 + hh(k, w) * 2); R.disco(cx, ri(y + 1), r, cs); }
  for (let k = 0; k < n; k++) { const u = k / (n - 1), cx = ri(x + (k + 0.5) * w / n), r = ri(1 + (1 - Math.abs(u - 0.5) * 1.6) * w / 7 + hh(k, w) * 2); R.disco(cx, ri(y - 1), r, cm); R.disco(cx - 1, ri(y - 3), Math.max(1, r - 2), cl); }
  for (let xx = ri(x); xx < ri(x + w); xx++) { R.pset(xx, ri(y + 3), cs); R.pset(xx, ri(y + 4), cs); }
};
// nubes que cruzan a su velocidad ([x0, y, ancho, v px/s]) recortadas a la caja
const nubes = (t, caja, c3, lista) => { R.recorte(caja); for (const [x0, y, w, v] of lista) nube3(((x0 + t * v) % (380 + w) + 380 + w) % (380 + w) - w - 30, y, w, c3); R.recorte(null); };
// velos de polvo alto (franjas tramadas que se desplazan) entre y0 e y1
const velos = (t, y0, y1, c, a, v = 4, sem = 1) => { for (let y = y0; y < y1; y++) { const fy = Math.sin((y - y0) / (y1 - y0) * Math.PI); for (let x = 0; x < 320; x++) {
  const n = Math.sin((x + t * v) * 0.035 + y * 0.21 + sem) + Math.sin((x - t * v * 0.6) * 0.07 + sem * 3) * 0.6; const g = (n - 0.4) * fy * a; if (g > di(x, y)) R.pset(x, y, mez(R.pget(x, y), c, 0.35)); } } };
// estrellas fijas y estrellas que titilan; evitan la zona de Atom y la barra del año
const fueraZonas = (x, y) => (x > 274 && y < 48) || (y < 22 && x < 176);
const estrellasF = (y1, n, sem, col) => { for (let k = 0; k < n; k++) { const x = ri(hh(k, 1, sem) * 319), y = ri(hh(k, 2, sem) * y1); if (fueraZonas(x, y)) continue; R.pset(x, y, hh(k, 3, sem) > 0.7 ? col[1] : col[0]); } };
const titilan = (t, y1, n, sem, c, x0 = 0, x1 = 319) => { for (let k = 0; k < n; k++) { const x = ri(x0 + hh(k, 1, sem) * (x1 - x0)), y = ri(16 + hh(k, 2, sem) * (y1 - 16)); if (fueraZonas(x, y)) continue;
  const b = Math.sin(t * (1.5 + hh(k, 4, sem) * 3) + k); if (b > 0.2) { R.pset(x, y, c); if (b > 0.85) { tin(x - 1, y, c, 0.5); tin(x + 1, y, c, 0.5); tin(x, y - 1, c, 0.5); tin(x, y + 1, c, 0.5); } } } };
// un pájaro (dos alas en V que baten)
const pajaro = (x, y, t, c = K, k = 0) => { const a = Math.sin(t * 10 + k * 1.7) > 0 ? -1 : 1; x = ri(x); y = ri(y); R.pset(x, y, c); R.pset(x - 1, y + a, c); R.pset(x + 1, y + a, c); R.pset(x - 2, y + a * 2 - (a > 0 ? 1 : 0), c); R.pset(x + 2, y + a * 2 - (a > 0 ? 1 : 0), c); };
// la llama de una vela o una antorcha con su halo tramado (r: radio del halo; s: tamaño de la llama)
const LLAMA = RAM('#5a3418', '#8a5222', '#c07a2a', '#e8a040');
const llama = (x, y, t, r = 22, s = 1, fase = 0, temblor = 1) => { const f = (Math.sin(t * 13 + fase) + Math.sin(t * 7.3 + fase * 2) * 0.6) * temblor; if (r > 0) R.halo(x, y, r + f, LLAMA, 0.9);
  const hgt = ri((5 + f * 0.8) * s); for (let j = 0; j < hgt; j++) { const w = ri((j < hgt * 0.4 ? 1.4 : j < hgt - 2 ? 1 : 0) * s), sx = ri(Math.sin(t * 9 + j + fase) * (j / hgt) * temblor * s); for (let i = -w; i <= w; i++) R.pset(x + i + sx, y - j, j < hgt * 0.3 ? H('#fff4c0') : j < hgt - 2 ? H('#ffc040') : H('#e87020')); } };
// una llama grande (velas de primer término): gota con núcleo blanco, cuerpo amarillo, filo naranja y base azul; tem: temblor
const llamaG = (x, y, t, s = 2, tem = 1) => { const hgt = ri((8 + Math.sin(t * 11) * 0.8 * tem) * s);
  for (let j = 0; j < hgt; j++) { const v = j / hgt, w = s * 2.1 * Math.sin(Math.PI * Math.min(1, (v + 0.08) * 0.95)) * (1 - v * 0.55), sx = Math.sin(t * 9 + j * 0.3) * v * v * 1.3 * s * Math.min(tem, 1.6);
    for (let i = -Math.ceil(w); i <= Math.ceil(w); i++) { const e = Math.abs(i) / Math.max(0.5, w); if (e > 1) continue; R.pset(ri(x + i + sx), y - j, j < 2 * s * 0.6 && e > 0.4 ? H('#6a8ae8') : e < 0.42 && v < 0.62 ? H('#fffbe8') : e < 0.75 && v < 0.85 ? H('#ffd860') : H('#f08a28')); } } };
// motas de polvo en la luz
const motasLuz = (t, x0, x1, y0, y1, n, c, sem = 4) => { for (let k = 0; k < n; k++) { const u = (t * (0.03 + hh(k, 5, sem) * 0.05) + hh(k, 1, sem)) % 1, x = ri(x0 + hh(k, 2, sem) * (x1 - x0) + Math.sin(t * 0.7 + k) * 4), y = ri(y1 - u * (y1 - y0)); if (Math.sin(t * 2 + k * 1.3) > -0.2) tin(x, y, c, 0.7); } };
// la viñeta (u 0–1); col el color del borde
const vin = (u, col = H('#0a0c18'), fuerza = 0.55) => { if (u <= 0) return; const B = R.buf; for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = ((x - 160) / 168) ** 2 + ((y - 92) / 104) ** 2; if (d < 0.5) continue;
  const a = Math.min(fuerza, (d - 0.5) * 0.7) * u; if (a > di(x, y) * 0.25) { const i = y * 320 + x; B[i] = mez(B[i], col, a); } } };
// un número que aparece con un salto, y un icono que salta al aparecer
const cifra = (txt, x, y, t, a, o = {}) => { if (t < a) return; const s = pop(t, a, 0.25); R.numero(String(txt), x, ri(y - 3 * s), { centro: true, ...o }); };
const icono = (ic, x, y, t, a, c = H('#fff4c0'), e = 2) => { if (t < a) return; R.icono(ic, ri(x), ri(y - 3 * pop(t, a, 0.2)), c, K, e); };
// muro de sillares: hiladas de alto ha y piezas de ancho wa (desfasadas), con su tono, su grano y sus juntas; luz(x, y) suma
const sillares = (x0, y0, x1, y1, ram, ha, wa, luz, sem = 1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
  const fila = Math.floor((y - y0) / ha), ly = (y - y0) % ha, off = (fila % 2) * (wa >> 1), bx = (x - x0 + off) % wa, pieza = Math.floor((x - x0 + off) / wa), junta = ly === 0 || bx === 0;
  let v = (luz ? luz(x, y) : 2) + (hh(x >> 1, y >> 1, sem) - 0.5) * 0.7 + (hh(pieza, fila, sem + 6) - 0.5) * 0.7;
  if (junta) v -= 1.4; else if (ly === 1 || bx === 1) v += 0.45; else if (ly === ha - 1 || bx === wa - 1) v -= 0.45;
  if (hh(x, y, sem + 7) < 0.02) v -= 1; R.pset(x, y, rampa(ram, v, x, y)); } };
// tablas de madera (horizontales, con vetas y juntas) entre y0 e y1
const tablas = (x0, y0, x1, y1, ram, luz, alto = 6, sem = 2) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const f = Math.floor((y - y0) / alto), ly = (y - y0) % alto, L = 40 + hh(f, 1, sem) * 50, bx = (x + hh(f, 2, sem) * 90) % L;
  const vet = Math.sin(x * 0.11 + f * 3 + Math.sin(x * 0.03 + f) * 3) > 0.86; let v = (luz ? luz(x, y) : 2) + (vet ? -0.7 : 0) + (hh(x >> 2, y, sem) - 0.5) * 0.4;
  if (ly === 0 || bx < 1) v -= 1.3; else if (ly === 1) v += 0.4; R.pset(x, y, rampa(ram, v, x, y)); } };
// lluvia en diagonal dentro de una caja; n gotas, c color
const lluvia = (t, caja, n, c, v = 160, ang = 0.3, sem = 9) => { R.recorte(caja); const [x0, y0, x1, y1] = caja, W = x1 - x0 + 40, Hh = y1 - y0 + 20;
  for (let k = 0; k < n; k++) { const u = (t * v / Hh + hh(k, 1, sem)) % 1, y = y0 - 10 + u * Hh, x = x0 - 20 + ((hh(k, 2, sem) * W + (y - y0) * ang) % W); R.linea(ri(x), ri(y), ri(x + 1), ri(y + 3), c); } R.recorte(null); };
// CAPTURA: dibuja fn a escala 1 en la esquina de arriba (w×h) y devuelve sus píxeles; el lienzo queda como estaba
const MARCA = 0xff00ff01 >>> 0;
const capturar = (fn, w, h) => { const B = R.buf, copia = B.slice(); R.recorte(null); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) B[y * 320 + x] = MARCA;
  const r = fn(); const px = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = B[y * 320 + x]; if (c !== MARCA) px.push([x, y, c]); } B.set(copia); return { px, r }; };
// pega lo capturado: o.s escala, o.rot 'izq' (gira 90° a la izquierda: la cabeza queda a la izquierda), o.sil [color, alfa] (silueta)
const pegar = (cap, X, Y, o = {}) => { const s = o.s ?? 1, w = o.w ?? 16; for (const [x, y, c] of cap.px) { let px = x, py = y; if (o.rot === 'izq') { px = y; py = w - 1 - x; }
  for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) { const X1 = ri(X + px * s + i), Y1 = ri(Y + py * s + j); if (X1 < 0 || Y1 < 0 || X1 > 319 || Y1 > 179) continue; if (o.sil) tin(X1, Y1, o.sil[0], o.sil[1]); else R.pset(X1, Y1, c); } } };
// MINIATURA: pinta fn (un plano entero, 320×180) en su búfer y lo reduce a W×H en (X, Y), con la media de cada celda
const BMINI = new Map();
const mini = (clave, fn, X, Y, W, Hh, o = {}) => { let b = BMINI.get(clave); if (!b) { b = R.nuevo(); BMINI.set(clave, b); } const prev = R.usar(b); R.recorte(null); fn(); R.recorte(null); R.usar(prev);
  const sx = 320 / W, sy = 180 / Hh, cl = o.recorte;
  for (let j = 0; j < Hh; j++) { const ya = Math.floor(j * sy), yb = Math.max(ya + 1, Math.floor((j + 1) * sy)); for (let i = 0; i < W; i++) { const xa = Math.floor(i * sx), xb = Math.max(xa + 1, Math.floor((i + 1) * sx));
    let r = 0, g = 0, bl = 0, n = 0; for (let y = ya; y < yb; y++) for (let x = xa; x < xb; x++) { const c = b[y * 320 + x]; r += c & 255; g += (c >>> 8) & 255; bl += (c >>> 16) & 255; n++; }
    const X1 = X + i, Y1 = Y + j; if (cl && (X1 < cl[0] || X1 > cl[2] || Y1 < cl[1] || Y1 > cl[3])) continue; if (X1 < 0 || Y1 < 0 || X1 > 319 || Y1 > 179) continue;
    let c = (0xff000000 | (ri(bl / n) << 16) | (ri(g / n) << 8) | ri(r / n)) >>> 0; if (o.tinte) c = mez(c, o.tinte[0], o.tinte[1]); R.pset(X1, Y1, c); } } };
// ── el desierto local de los planos de la cinta: cielo tramado, sol o lunas, cuatro términos de dunas con cara de luz y
// cara de sombra, crestas, rizaduras; o.lado 1: el sol a la izquierda (las caras que miran a la izquierda, iluminadas) ──
const duna = (x, base, amp, f1, f2, ph) => base + amp * (0.62 * Math.sin(x * f1 + ph) + 0.38 * Math.sin(x * f2 + ph * 1.7));
const dunasF = (capas, lado = 1) => { for (const c of capas) { const [base, amp, f1, f2, ph, ram, riz] = c, mid = (ram.length - 1) * 0.5;
  for (let x = 0; x < 320; x++) { const yr = duna(x, base, amp, f1, f2, ph);
    for (let y = Math.max(0, Math.floor(yr)); y < 180; y++) { const prof = y - yr, xs = x + lado * prof * 0.6, d = duna(xs + 1.5, base, amp, f1, f2, ph) - duna(xs - 1.5, base, amp, f1, f2, ph), sn = Math.max(-1, Math.min(1, -d * lado * 1.2));
      const fade = Math.max(0.15, 1 - prof / (16 + amp * 2.5)); let v = mid + 0.2 + sn * 1.6 * fade - prof * 0.01 + (hh(x >> 1, y, 11) - 0.5) * 0.45;
      if (prof < 1) v = sn > 0 ? ram.length - 0.5 : mid + 0.8; if (riz && prof > 3 && Math.sin(x * 0.5 + y * 1.9 + Math.sin(x * 0.07) * 4) > 0.86) v -= 0.8;
      R.pset(x, y, rampa(ram, v, x, y)); } } } };
// arena que vuela de las crestas (lado: hacia dónde sopla)
const arenaVuela = (t, capas, n, c, lado = -1, sem = 5) => { for (let k = 0; k < n; k++) { const cp = capas[k % capas.length], x0 = hh(k, 1, sem) * 320, u = (t * (0.5 + hh(k, 2, sem) * 0.6) + hh(k, 3, sem)) % 1;
  const x = x0 + lado * u * 40, y = duna(x0, cp[0], cp[1], cp[2], cp[3], cp[4]) - Math.sin(u * Math.PI) * 4 - u * 2; if (u < 0.85) tin(x, y, c, 0.75 * (1 - u)); } };
// un torbellino de polvo lejano
const torbellino = (t, x, y, hgt, c) => { for (let j = 0; j < hgt; j++) { const w = 1 + j * 0.22, cx = x + Math.sin(t * 3 + j * 0.4) * (1 + j * 0.1); for (let i = -w; i <= w; i++) if (hh(ri(cx + i), j, ri(t * 8)) > 0.45) tin(cx + i, y - j, c, 0.45); } };
'''

# ── lo propio del grupo: voz, lombrices, mazo, martilleador, luna, peñas, suelos, plantita, ratón canguro ──
MIS = r'''
const DUN1 = RAM('#8a6a72', '#a27a76', '#ba8c7c', '#cc9e86'), DUN2 = RAM('#9a6a48', '#b8804e', '#d09a5e', '#e0b070', '#ecc488'), DUN3 = RAM('#8a5a38', '#ac7444', '#c88e52', '#dca664', '#ecbe7c');
const habla = (t, a = 0.2, b = 99) => (t > a && t < b && Math.sin(t * 17) > -0.2 && Math.sin(t * 2.1) > -0.8 ? 1 : 0);
const ent = (t, a, b) => ease(tramo(t, a, b));
// una lombriz que repta tumbada (cabeza en x, y; dir hacia donde va), con contorno, luz y su anillo (clitelo)
const LOMB = RAM('#a84a5e', '#d8707e', '#f0a0aa', '#ffd0d4');
const lombriz = (x, y, t, len = 9, fase = 0, dir = 1, vel = 8) => { const P = []; for (let i = 0; i < len; i++) P.push([ri(x - dir * i), ri(y + Math.sin(t * vel + fase - i * 0.9) * 1.3)]);
  for (const [px, py] of P) { R.pset(px, py - 2, K); R.pset(px, py + 2, K); } R.pset(P[0][0] + dir, P[0][1], K); R.pset(P[len - 1][0] - dir, P[len - 1][1], K);
  P.forEach(([px, py], i) => { const an = i > len * 0.22 && i < len * 0.36; R.pset(px, py - 1, an ? LOMB[2] : LOMB[3]); R.pset(px, py, an ? LOMB[1] : LOMB[2]); R.pset(px, py + 1, LOMB[0]); }); };
// una lombriz que asoma de pie (base en x, y; alto h, que se mece)
const lombrizV = (x, y, t, h = 8, fase = 0) => { if (h < 1) return; for (let j = 0; j <= h; j++) { const px = ri(x + Math.sin(t * 6 + fase + j * 0.55) * 1.4 * (j / h)), py = y - j;
  R.pset(px - 2, py, K); R.pset(px + 2, py, K); R.pset(px - 1, py, LOMB[3]); R.pset(px, py, j > h * 0.6 && j < h * 0.75 ? LOMB[1] : LOMB[2]); R.pset(px + 1, py, LOMB[0]); }
  const tx = ri(x + Math.sin(t * 6 + fase + h * 0.55) * 1.4); R.pset(tx - 1, y - h - 1, K); R.pset(tx, y - h - 1, K); R.pset(tx + 1, y - h - 1, K); R.pset(tx, y - h, LOMB[3]); };
// el mazo de madera en la mano (hx, hy), con el mango hacia el ángulo a (radianes)
const MAD = RAM('#4a2c18', '#6e4426', '#946038', '#b88050', '#d8a874');
const mazo = (hx, hy, a, L = 11, sc = 1) => { const ex = hx + Math.cos(a) * L, ey = hy + Math.sin(a) * L; R.linea(ri(hx), ri(hy), ri(ex), ri(ey), MAD[1]); R.linea(ri(hx + 1), ri(hy), ri(ex + 1), ri(ey), MAD[3]); if (sc > 1) R.linea(ri(hx), ri(hy + 1), ri(ex), ri(ey + 1), MAD[0]);
  const nx = -Math.sin(a), ny = Math.cos(a); const pts = [[-4 * sc, -3 * sc], [4 * sc, -3 * sc], [4 * sc, 3 * sc], [-4 * sc, 3 * sc]].map(([u, v]) => [ri(ex + nx * u + Math.cos(a) * v), ri(ey + ny * u + Math.sin(a) * v)]);
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) R.poligono(pts.map(([px, py]) => [px + dx, py + dy]), K);
  R.poligono(pts, (px, py) => rampa(MAD, 2.4 + (hh(px, py, 3) - 0.5) + ((px - ex) * nx + (py - ey) * ny > 1 ? 0.9 : 0), px, py)); };
// la barra de hierro plana (de (x0, y0) a (x1, y1)), con su filo de luz
const barra = (x0, y0, x1, y1) => { R.linea(ri(x0), ri(y0) - 1, ri(x1), ri(y1) - 1, K); R.linea(ri(x0), ri(y0) + 3, ri(x1), ri(y1) + 3, K); R.linea(ri(x0), ri(y0) + 2, ri(x1), ri(y1) + 2, H('#2e3238')); R.linea(ri(x0), ri(y0), ri(x1), ri(y1), H('#9aa0a8')); R.linea(ri(x0), ri(y0) + 1, ri(x1), ri(y1) + 1, H('#4a4e56')); R.pset(ri((x0 + x1) / 2), ri((y0 + y1) / 2), H('#e8eef4')); };
// el MARTILLEADOR (nuestro): una estaca de metal clavada (pie en x, y) con su pistón que sube y baja; on 0–1; devuelve si golpea
const martilleador = (x, y, t, on = 1, ritmo = 1.7, s = 1) => { const f = on > 0 ? Math.max(0, Math.sin(t * Math.PI * 2 * ritmo)) : 0, up = ri(f * 4 * s), golpe = on > 0 && Math.sin(t * Math.PI * 2 * ritmo) < -0.85;
  const g = (v) => ri(v * s); R.rect(x - g(1) - 1, y - g(20), x + g(1) + 1, y, K); R.rect(x - g(1), y - g(20), x + g(1), y, H('#7a7680')); R.linea(x - g(1), y - g(20), x - g(1), y, H('#b8b4c0'));
  R.rect(x - g(5), y - g(3), x + g(5), y, K); R.rect(x - g(4), y - g(2), x + g(4), y, H('#5a5662'));
  const y0 = y - g(32) - up, y1 = y - g(18) - up; R.rect(x - g(4) - 1, y0 - 1, x + g(4) + 1, y1 + 1, K);
  for (let yy = y0; yy <= y1; yy++) for (let xx = x - g(4); xx <= x + g(4); xx++) { const u = (xx - x + g(4)) / (g(8) || 1); R.pset(xx, yy, (yy - y0) % g(5) === 0 ? H('#3a3640') : u < 0.3 ? H('#c8c0b0') : u > 0.75 ? H('#5a5248') : H('#8a8070')); }
  R.rect(x - g(2), y0 - g(2), x + g(2), y0 - 1, K); R.pset(x, y0 - g(2) + 1, Math.sin(t * 9) > 0 ? H('#ff5a3a') : H('#8a2a1a'));
  if (on > 0) for (let k = 0; k < 3; k++) { const u = (t * ritmo + k / 3) % 1, r = 4 + u * 34 * s; for (let a = 0; a < 6.28; a += 0.09) { const px = x + Math.cos(a) * r, py = y + 1 + Math.sin(a) * r * 0.3; if (Math.sin(a) > -0.15) tin(px, py, H('#fff0c8'), 0.55 * (1 - u) * on); } }
  if (golpe) for (let k = 0; k < 8; k++) { const a = Math.PI + hh(k, ri(t * 3), 5) * Math.PI; tin(x + Math.cos(a) * (6 + k), y - 1 + Math.sin(a) * 3, H('#f0d8a8'), 0.8); }
  return golpe; };
// una luna (cx, cy, r) con cráteres, sombreada desde la izquierda y un filo de luz
const luna = (cx, cy, r, ram = RAM('#8a8088', '#b8aeb0', '#dcd2cc', '#f4ece2')) => { R.disco(cx, cy, r + 1, K); for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { if (x * x + y * y > r * r) continue;
  let v = 2.4 - (x + y * 0.4) / r * 1.1 + (hh(x + cx, y + cy, 8) - 0.5) * 0.4; for (const [a, b, q] of [[-0.3, -0.2, 0.28], [0.35, 0.3, 0.2], [0.1, -0.5, 0.15], [-0.4, 0.45, 0.18]]) { const d = Math.hypot(x / r - a, y / r - b); if (d < q) v -= d > q * 0.7 ? -0.6 : 0.9; }
  R.pset(cx + x, cy + y, rampa(ram, v, cx + x, cy + y)); } };
// una peña (cx, cy, rx, ry) con luz por la izquierda, estratos, grietas y su sombra en el suelo (dir de la sombra)
const pena = (cx, cy, rx, ry, ram, sem = 1, sombra = 1) => { if (sombra) for (let x = -rx - 2; x <= rx + 10; x++) for (let y = 0; y < 4; y++) tin(cx + x + 4, cy + ry - 1 + y, K, 0.35 * (1 - y / 4));
  for (let y = -ry - 1; y <= ry + 1; y++) for (let x = -rx - 1; x <= rx + 1; x++) { const w = (x / (rx + 1)) ** 2 + (y / (ry + 1)) ** 2 + (hh(ri(x / 3), ri(y / 3), sem) - 0.5) * 0.3; if (w > 1 || y > ry) continue;
    const borde = w > 0.82; let v = 2.6 - x / rx * 1.2 - y / ry * 0.5 + (hh(x + cx, y + cy, sem) - 0.5) * 0.6; if (Math.sin((y + cy) * 0.9 + x * 0.12 + sem) > 0.88) v -= 0.8; if (hh(cx + x, ri(y / 2), sem + 3) < 0.03) v -= 1.2;
    R.pset(cx + x, cy + y, borde ? K : rampa(ram, v, cx + x, cy + y)); } };
// arena (y0–y1) con rizaduras y granos; luz(x, y) suma
const arenaT = (x0, y0, x1, y1, ram, luz, sem = 2, riz = 0.86) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { let v = (luz ? luz(x, y) : 2) + (hh(x >> 1, y, sem) - 0.5) * 0.5;
  if (Math.sin(x * 0.42 + y * 1.7 + Math.sin(x * 0.05 + y * 0.1) * 5) > riz) v -= 0.7; else if (Math.sin(x * 0.42 + y * 1.7 + Math.sin(x * 0.05 + y * 0.1) * 5 + 0.7) > riz + 0.04) v += 0.4; if (hh(x, y, sem + 4) < 0.012) v -= 1.3; R.pset(x, y, rampa(ram, v, x, y)); } };
// una plantita (pie en x, y): tallo y hojas que se mecen; s escala
const plantita = (x, y, t, s = 1, verde = RAM('#2a4a1e', '#3e6e2a', '#5a9a3a', '#8ac85a')) => { const m = Math.sin(t * 2.2 + x) * 0.8; R.linea(x, y, ri(x + m), ri(y - 6 * s), verde[0]);
  for (const [dx, dy, l] of [[-1, -2, -1], [1, -3, 1], [-1, -5, -1], [1, -6, 1]]) { const px = ri(x + m * (-dy / 6) + dx), py = ri(y + dy * s); for (let i = 0; i < 3 * s; i++) { R.pset(px + l * i, py - (i > 1 ? 1 : 0), K); R.pset(px + l * i, py - 1 - (i > 1 ? 1 : 0), i < 2 ? verde[2] : verde[3]); } }
  R.pset(ri(x + m), ri(y - 6 * s) - 1, verde[3]); };
// el ratón canguro del desierto (pie en x, y), que salta; dir; sal 0–1 la fase del salto
const raton = (x, y, t, dir = 1, sal = 0) => { const hy = ri(y - Math.sin(sal * Math.PI) * 5); x = ri(x); const X = (u) => x + u * dir;
  R.linea(X(-3), hy - 2, X(-10), hy - 4 + ri(Math.sin(t * 4)), K); R.pset(X(-11), hy - 5 + ri(Math.sin(t * 4)), H('#f0e0c0')); R.pset(X(-10), hy - 5 + ri(Math.sin(t * 4)), H('#f0e0c0'));
  R.disco(x, hy - 3, 3, K); R.disco(x, hy - 3, 2, H('#c89a68')); R.pset(X(-1), hy - 4, H('#e8c898')); R.disco(X(3), hy - 5, 2, K); R.disco(X(3), hy - 5, 1, H('#d8aa78')); R.pset(X(4), hy - 5, K);
  R.linea(X(2), hy - 7, X(1), hy - 10, K); R.linea(X(3), hy - 7, X(3), hy - 10, H('#e8b8a0')); R.pset(X(5), hy - 4, H('#5a3a2a')); R.linea(X(1), hy, X(3), hy, K); };
'''

# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# DR-KYNES (un recuerdo, con el borde sepia de una foto vieja; el último plano se congela en dr-verde)
# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
KYN_BASE = r'''
// el borde sepia del recuerdo (alfa por píxel, fijo) y el tinte cálido; motas y rayas de película vieja que saltan
const MEMB = new Float32Array(57600);
for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const dx = Math.min(x, 319 - x), dy = Math.min(y, 179 - y);
  const d = Math.min(dx, dy * 1.2) + (hh(x >> 1, y >> 1, 21) - 0.5) * 3 + Math.sin(x * 0.13 + y * 0.07) * 1.0 + Math.sin(x * 0.041 - y * 0.09) * 1.2;
  MEMB[y * 320 + x] = d < 9 ? Math.min(0.95, Math.pow(1 - Math.max(0, d) / 9, 1.7) * 1.15) : 0; }
const SEPIA = H('#5a3818'), SEPC = H('#e8c08c'), SEPO = H('#2a160a');
const memoria = (t, u = 1) => { if (u <= 0) return; const B = R.buf; for (let i = 0; i < 57600; i++) { let c = mez(B[i], SEPC, 0.08 * u); const a = MEMB[i]; if (a > 0) c = mez(c, a > 0.86 ? SEPO : SEPIA, a * u); B[i] = c; }
  const f = Math.floor(t * 12); for (let k = 0; k < 7; k++) { const x = ri(hh(k, f, 31) * 296 + 12), y = ri(hh(k, f, 32) * 150 + 22); if (!fueraZonas(x, y)) { tin(x, y, hh(k, f, 34) > 0.5 ? SEPO : H('#fff0d0'), 0.55 * u); if (hh(k, f, 36) > 0.7) tin(x + 1, y, SEPO, 0.4 * u); } }
  if (hh(f, 1, 35) > 0.72) { const x = ri(30 + hh(f, 2, 35) * 260); for (let y = 22; y < 168; y++) if (hh(x, y >> 3, f) > 0.3) tin(x, y, H('#f8e4b8'), 0.22 * u); } };
// el desierto de día de los recuerdos: cielo, sol, luna pálida y tres términos de dunas (lado 1: luz por la izquierda)
const desiertoDia = (yh, sol, lun) => { cieloT(0, yh + 8, RAM('#9a8098', '#c0908a', '#daaa8c', '#ecc49c', '#f6dab4'), [sol[0], sol[1], 64, 1.3]);
  R.halo(sol[0], sol[1], 16, RAM('#f0c890', '#f8dcaa', '#fff0cc'), 0.8); R.disco(sol[0], sol[1], 7, H('#fff4d4')); R.disco(sol[0], sol[1], 5, H('#fffcf0'));
  if (lun) luna(lun[0], lun[1], lun[2]);
  for (let x = 0; x < 320; x++) { const h = ri(5 + 6 * Math.abs(Math.sin(x * 0.03 + 1.2)) + (Math.sin(x * 0.31) > 0.7 ? 3 : 0)); if (Math.sin(x * 0.011 + 0.6) > 0.15) for (let y = yh - h; y < yh; y++) R.pset(x, y, rampa(DUN1, y - (yh - h) < 1 ? 3 : 1.1 + ((x + 7) % 23 < 4 ? 1.1 : 0) + ((y % 3) === 0 ? -0.5 : 0) + (hh(x >> 1, y, 4) - 0.5) * 0.6, x, y)); }
  dunasF([[yh + 2, 3, 0.031, 0.083, 1.1, DUN1, false], [yh + 12, 5, 0.022, 0.061, 2.3, DUN2, true], [yh + 28, 7, 0.017, 0.049, 4.1, DUN3, true]], 1); };
// el cielo vivo de los recuerdos: velos de polvo de tres tonos a tres velocidades y un ave que planea
const NPOL = [H('#fbe8d0'), H('#e4c0a4'), H('#b8907e')];
const vidaCielo = (t, y1, sem = 1) => { nubes(t, [0, 16, 319, y1], NPOL, [[20 + sem * 40, y1 - 22, 46, 2.2], [150 + sem * 20, y1 - 12, 34, 4.1], [250, y1 - 26, 26, 6.3], [-60, y1 - 6, 60, 1.3]]); velos(t, 18, y1, H('#f8e0c0'), 1.1, 5, sem); velos(t, 26, y1 + 6, H('#c89a88'), 0.9, -3, sem + 2); velos(t, 40, y1 + 14, H('#ffe8c8'), 0.8, 9, sem + 4);
  const ax = 90 + Math.sin(t * 0.4 + sem) * 60, ay = 52 + Math.cos(t * 0.4 + sem) * 10; pajaro(ax, ay, t, H('#3a2a2a'), sem); pajaro(ax + 26, ay + 8, t, H('#5a4040'), sem + 2); };
// una ola de ARENA que se alza (el gusano, que no se ve: solo la arena que sube, se derrama y se posa)
const ARO = RAM('#6a3e22', '#94582e', '#b8763c', '#d8984e', '#f0b868', '#ffd894');
'''

KYN1 = r'''
// ═══ K1 · LA HONDONADA DE LA PLANTITA (fondo local, día): el borde sepia se cierra (el recuerdo empieza); Kynes cruza la
// roca con su cuaderno hasta la plantita que protege una losa; en «Liet Kynes» se para, sonríe y se pone a anotar; un
// ratón canguro salta hasta la plantita; polvo alto, un torbellino y un ave ──
const PIEDRA = RAM('#3a2a28', '#5a3e34', '#7a5644', '#9a7258', '#ba9070');
const k1 = (t) => {
  capa('k1', () => { desiertoDia(86, [58, 42], [236, 56, 14]);
    // el suelo: arena con rizaduras y, encima, losas de roca planas con su canto en sombra, grietas y guijarros
    arenaT(0, 124, 319, 179, DUN3, (x, y) => 2.5 + (y - 124) * 0.01 + Math.sin(x * 0.025 + y * 0.05) * 0.4, 9);
    const losa = (pts, sem) => { const P2 = pts.map(([x, y]) => [x, y + 4]); R.poligono(P2.map(([x, y]) => [x, y + 1]), K); R.poligono(P2, (x, y) => rampa(PIEDRA, 1 + (hh(x, y >> 1, sem) - 0.5) * 0.6 + (Math.sin(y * 1.3) > 0.6 ? -0.5 : 0), x, y));
      for (const [dx, dy] of [[0, -1], [1, 0], [-1, 0]]) R.poligono(pts.map(([x, y]) => [x + dx, y + dy]), K);
      R.poligono(pts, (x, y) => rampa(PIEDRA, 3.1 + (hh(x >> 1, y >> 1, sem) - 0.5) * 0.8 - (y - pts[0][1]) * 0.02 + (Math.sin(x * 0.31 + y * 0.9 + sem) > 0.93 ? -1.3 : 0) + (hh(x, y, sem + 2) < 0.02 ? -1.2 : 0), x, y)); };
    losa([[70, 140], [150, 134], [178, 146], [96, 154]], 2); losa([[0, 160], [60, 152], [96, 164], [20, 176]], 3); losa([[150, 160], [250, 152], [286, 166], [176, 174]], 4); losa([[236, 132], [300, 128], [320, 140], [262, 144]], 5);
    // el farallón de la izquierda, en estratos, con su sombra sobre la arena
    for (let x = 0; x < 92; x++) { const yt = ri(34 + Math.pow(x / 92, 2.2) * 100 + Math.sin(x * 0.4) * 2 + (hh(x >> 2, 1, 4) - 0.5) * 4); for (let y = yt; y < 152; y++) {
      let v = 2.4 - (y - yt < 2 ? -1.6 : 0) + (x > 80 ? -0.6 : 0) + (hh(x >> 1, y >> 1, 3) - 0.5) * 0.7 + (Math.sin(y * 0.55 + Math.sin(x * 0.05) * 2) > 0.7 ? -0.8 : Math.sin(y * 0.55 + Math.sin(x * 0.05) * 2) < -0.85 ? 0.6 : 0);
      if (hh(x, y >> 2, 6) < 0.03) v -= 1.2; R.pset(x, y, y - yt < 1 ? K : rampa(PIEDRA, v, x, y)); } }
    for (let y = 120; y < 160; y++) for (let x = 90; x < 90 + (y - 120) * 0.9; x++) tin(x, y, K, 0.25);
    pena(300, 134, 26, 20, PIEDRA, 5); pena(270, 150, 12, 8, PIEDRA, 6); pena(126, 170, 9, 5, PIEDRA, 8); pena(40, 162, 14, 8, PIEDRA, 11);
    // un arbusto seco y un tronquito muerto
    for (const [bx, by] of [[118, 136], [284, 160]]) for (let k = 0; k < 7; k++) { const a = -1.57 + (k - 3) * 0.35; R.linea(bx, by, ri(bx + Math.cos(a) * (6 + k % 3 * 2)), ri(by + Math.sin(a) * (6 + k % 3 * 2)), H('#5a3a24')); }
    // la losa que da sombra a la plantita, y su piedrecita de calce
    R.poligono([[188, 154], [224, 134], [232, 139], [197, 159]], K); R.poligono([[190, 153], [223, 135], [230, 139], [197, 157]], (x, y) => rampa(PIEDRA, 3.3 - (y - 135) * 0.08 + (hh(x, y, 2) - 0.5) * 0.6, x, y));
    pena(227, 152, 5, 4, PIEDRA, 12, 0); for (let x = 192; x < 228; x++) { tin(x, 158, K, 0.4); tin(x, 159, K, 0.25); }
    // un mojón de piedras y huellas en la arena
    for (const [px, py, r] of [[160, 132, 5], [161, 126, 4], [160, 121, 3]]) pena(px, py, r, r - 1, PIEDRA, px + py, 0);
    for (let k = 0; k < 9; k++) { const x = 100 + k * 9, y = 168 - (k % 2) * 3; R.pset(x, y, H('#8a5a38')); R.pset(x + 1, y, H('#8a5a38')); } });
  vidaCielo(t, 70, 2); torbellino(t, 98, 112, 16, H('#f0c890')); torbellino(t + 3, 270, 106, 12, H('#f0c890'));
  arenaVuela(t, [[98, 5, 0.022, 0.061, 2.3], [114, 7, 0.017, 0.049, 4.1]], 18, H('#fff0c8'), -1);
  plantita(210, 156, t, 2.4); plantita(203, 157, t + 1, 1.4);
  // una lagartija que se asoma a la losa y se esconde
  { const lu = Math.sin(t * 1.3) > 0 ? 1 : 0, lx = 250 + lu * 6; R.linea(lx, 150, lx + 6, 150, K); R.linea(lx + 1, 149, lx + 5, 149, H('#8a7a4a')); R.pset(lx + 6, 149, K); R.linea(lx - 5, 151, lx, 150, H('#6a5a3a')); }
  // el ratón canguro: sale de detrás de la peña, salta hasta la plantita y se sienta
  const ru = tramo(t, ⟨1.4⟩, ⟨3.2⟩), rx = lerp(292, 240, ru); raton(rx, 160, t, -1, ru > 0 && ru < 1 ? (ru * 5) % 1 : 0);
  // Kynes cruza y se para junto a la plantita
  const w = ent(t, 0.15, ⟨3.2⟩), kx = ri(lerp(50, 170, w)), anota = t > ⟨3.9⟩;
  const a = R.actor(T.DR.kynesDR, kx, 160, t, { dir: 1, anda: w > 0 && w < 1, sonrisa: t > ⟨3.36⟩, sostiene: anota ? [kx + 16, 146] : t > ⟨3.36⟩ ? true : undefined, habla: 0 });
  if (t > ⟨3.36⟩) { const [mx, my] = a.mano; R.rect(mx - 1, my - 6, mx + 6, my + 1, K); R.rect(mx, my - 5, mx + 5, my, H('#f4e8cc')); R.linea(mx + 1, my - 3, mx + 4, my - 3, H('#a89070')); R.pset(mx + 1, my - 5, H('#6a8a3a'));
    if (anota) { const px = mx + 2 + ri(Math.sin(t * 9) * 2); R.linea(px, my - 2, px + 3, my - 7, H('#3a5a2a')); } }
  if (t > ⟨3.36⟩ && t < ⟨4.2⟩) icono('!', kx + 7, 120, t, ⟨3.36⟩, H('#fff4c0'), 1);
  memoria(t, ent(t, 0, 0.7));
};
'''

KYN2 = r'''
// ═══ K2 · LA ESTACIÓN DEL EMPERADOR (fondo local, mediodía): la cúpula de ecología medio enterrada, la antena, el
// anemómetro que gira y el estandarte imperial (disco de oro sobre granate) al viento; un Sardaukar de guardia en la
// puerta. «the emperor's ecologist»: Kynes le habla; en «secretly» un ornitóptero cruza el cielo y el guardia se vuelve a
// mirarlo; Kynes se escurre tras las rocas y en «Fremen's side» le pasa un mapa enrollado a un Fremen escondido; en
// «dreamed» los dos miran al cielo y Kynes vuelve como si nada ──
const DOMO = RAM('#5a5048', '#7a7064', '#9a9080', '#bab09e', '#dcd4c0', '#f4eee0');
const k2 = (t) => {
  capa('k2', () => { desiertoDia(96, [252, 30], null);
    arenaT(0, 118, 319, 179, DUN3, (x, y) => 2.4 + (y - 118) * 0.012 + Math.sin(x * 0.02 + y * 0.03) * 0.4, 5);
    // la cúpula: media esfera con paneles, ventanas redondas y su sombra
    for (let x = 4; x < 180; x++) for (let k = 0; k < 6; k++) tin(x + 8, 141 + k, K, 0.32 * (1 - k / 6));
    const cx = 80, cy = 142, rx = 56, ry = 50;
    for (let y = cy - ry - 1; y <= cy; y++) for (let x = cx - rx - 1; x <= cx + rx + 1; x++) { const u = (x - cx) / rx, v = (cy - y) / ry, w = u * u + v * v; if (w > 1.04) continue;
      if (w > 0.94) { R.pset(x, y, K); continue; } const lat = Math.floor(Math.asin(Math.min(1, v)) / 0.26), lon = Math.floor((Math.asin(Math.max(-1, Math.min(1, u / Math.sqrt(Math.max(0.01, 1 - v * v))))) + 1.6) / 0.32);
      let val = 3.3 - u * 1.4 + v * 0.6 + (hh(lat, lon, 4) - 0.5) * 0.5; const fu = (Math.asin(Math.min(1, v)) / 0.26) % 1, fl = ((Math.asin(Math.max(-1, Math.min(1, u / Math.sqrt(Math.max(0.01, 1 - v * v))))) + 1.6) / 0.32) % 1;
      if (fu < 0.08 || fl < 0.06) val -= 1.1; else if (fu < 0.16) val += 0.4; if (hh(x, y, 13) < 0.02) val -= 0.8; R.pset(x, y, rampa(DOMO, val, x, y)); }
    // arena acumulada contra la cúpula
    for (let x = 18; x < 150; x++) { const hgt = ri(6 + Math.sin(x * 0.07) * 4 + Math.sin(x * 0.21) * 1.5); for (let y = 142 - hgt; y < 142; y++) R.pset(x, y, rampa(DUN3, 3.2 - (y - 142 + hgt) * 0.12 + (hh(x, y, 2) - 0.5) * 0.5, x, y)); }
    for (const [wx, wy] of [[44, 112], [116, 112], [80, 104]]) { R.disco(wx, wy, 6, K); R.disco(wx, wy, 5, H('#4a5a6a')); R.disco(wx - 1, wy - 1, 3, H('#7a9ab0')); R.pset(wx - 2, wy - 2, H('#e0f0f8')); }
    // la puerta (marco y hoja)
    R.rect(66, 112, 92, 142, K); R.rect(68, 114, 90, 142, H('#4a4440')); R.rect(70, 116, 88, 142, H('#2a2624')); R.rect(71, 117, 78, 141, H('#3a3430')); R.rect(80, 117, 87, 141, H('#3a3430')); R.pset(78, 130, H('#e8c060')); R.pset(80, 130, H('#e8c060'));
    // la antena con su plato
    R.rect(119, 60, 121, 100, K); R.linea(120, 60, 120, 100, H('#9a96a0')); R.poligono([[110, 58], [130, 52], [132, 60], [114, 64]], K); R.poligono([[112, 58], [129, 53], [130, 59], [114, 62]], H('#c8c4cc')); R.pset(126, 55, H('#ff5a3a'));
    // paneles solares inclinados sobre su caballete y cajas apiladas
    for (let p = 0; p < 2; p++) { const x0 = 150 + p * 24; R.poligono([[x0, 140], [x0 + 20, 128], [x0 + 22, 131], [x0 + 3, 143]], K); R.poligono([[x0 + 1, 140], [x0 + 20, 129], [x0 + 21, 131], [x0 + 3, 142]], (x, y) => ((x + y * 2) % 4 === 0 ? H('#6a8ab8') : H('#2a3a6a'))); R.linea(x0 + 12, 136, x0 + 12, 146, K); }
    for (const [bx, by, bw, bh] of [[198, 130, 16, 12], [214, 134, 12, 8], [202, 120, 10, 10]]) { R.rect(bx, by, bx + bw, by + bh, K); R.rect(bx + 1, by + 1, bx + bw - 1, by + bh - 1, H('#8a6a44')); R.linea(bx + 1, by + 1, bx + bw - 1, by + 1, H('#b88e5a')); R.linea(bx + 1, by + ri(bh / 2), bx + bw - 1, by + ri(bh / 2), H('#5a4028')); }
    // las peñas de la derecha (el escondite) y su sombra
    pena(272, 128, 38, 26, PIEDRA, 9); pena(236, 140, 14, 10, PIEDRA, 10);
    // el mástil del estandarte
    R.rect(17, 56, 19, 142, K); R.linea(18, 56, 18, 142, H('#c8a040')); R.disco(18, 55, 2, H('#e8c060')); });
  vidaCielo(t, 78, 4); torbellino(t, 214, 100, 14, H('#f0c890'));
  // el estandarte imperial que ondea (granate con el disco de oro)
  for (let i = 0; i < 26; i++) { const ond = Math.sin(t * 5 - i * 0.35) * (i / 26) * 3; for (let j = 0; j < 18; j++) { const x = 20 + i, y = ri(60 + j + ond), dc = Math.hypot(i - 12, j - 9);
    R.pset(x, y, j === 0 || j === 17 || i === 25 ? K : dc < 5 ? (dc < 3.6 ? H('#e8c060') : H('#a87a28')) : (Math.sin(t * 5 - i * 0.35) > 0.4 ? H('#8a3a3a') : H('#6a2a2a'))); } }
  // el anemómetro que gira en lo alto de la cúpula
  R.linea(98, 92, 98, 76, K); const ga = t * 9; for (let k = 0; k < 3; k++) { const an = ga + k * 2.09, x = 98 + Math.cos(an) * 6, y = 76 + Math.sin(an) * 2; R.linea(98, 76, ri(x), ri(y), H('#5a5662')); R.disco(ri(x), ri(y), 1, Math.cos(an) > 0 ? H('#e8e4dc') : H('#9a96a0')); }
  // el ornitóptero que cruza el cielo
  const ou = tramo(t, ⟨5.9⟩, ⟨8.6⟩); if (ou > 0 && ou < 1) { const ox = lerp(300, -30, ou), oy = 60 - Math.sin(ou * 3.14) * 8; R.linea(ri(ox) - 7, ri(oy), ri(ox) + 7, ri(oy), K); R.disco(ri(ox) - 3, ri(oy), 2, K); R.pset(ri(ox) - 3, ri(oy), H('#e8c060'));
    const al = Math.sin(t * 40) > 0 ? -3 : 1; R.linea(ri(ox) - 6, ri(oy) - 1, ri(ox) + 4, ri(oy) + al, H('#4a4048')); R.linea(ri(ox) - 2, ri(oy) - 1, ri(ox) + 8, ri(oy) - al, H('#4a4048')); }
  // el guardia: mira a Kynes y luego al ornitóptero
  const mira = t > ⟨6.1⟩ && t < ⟨8.9⟩;
  R.actor(T.DR.sardaukarDR, 92, 150, t, { dir: mira ? -1 : 1, sorpresa: t > ⟨6.1⟩ && t < ⟨6.8⟩, dedo: t > ⟨6.5⟩ && t < ⟨8.2⟩ });
  // el Fremen escondido tras la peña (asoma)
  const fr = ent(t, ⟨6.6⟩, ⟨7.2⟩), coge = t > ⟨7.9⟩;
  const f = R.actor(T.DR.stilgarDR, 246, ri(lerp(162, 150, fr)), t, { dir: -1, sostiene: coge ? [246 + 2, 134] : undefined, sonrisa: t > ⟨8.5⟩ });
  // Kynes: habla con el guardia, se escurre a la peña, entrega el mapa y vuelve
  const ida = ent(t, ⟨6.48⟩, ⟨7.4⟩), vuelta = ent(t, ⟨8.6⟩, ⟨9.4⟩), kx = ri(lerp(lerp(140, 222, ida), 150, vuelta)), anda = (ida > 0 && ida < 1) || (vuelta > 0 && vuelta < 1);
  const da = t > ⟨7.3⟩ && t < ⟨7.95⟩, kdir = vuelta > 0 ? -1 : ida > 0 ? 1 : -1;
  const k = R.actor(T.DR.kynesDR, kx, 150, t, { dir: kdir, anda, habla: t < ⟨6.3⟩ ? habla(t, ⟨4.68⟩) : 0, sostiene: da ? [kx + 20, 134] : t < ⟨7.3⟩ ? true : undefined, sonrisa: t > ⟨8.5⟩ });
  const mapa = (mx, my) => { R.rect(mx - 4, my - 3, mx + 4, my + 1, K); R.rect(mx - 3, my - 2, mx + 3, my, H('#f0e0b8')); R.pset(mx - 3, my - 1, H('#c8a878')); R.pset(mx + 3, my - 1, H('#c8a878')); R.pset(mx, my - 1, H('#5aa03a')); };
  if (t < ⟨7.95⟩) mapa(k.mano[0], k.mano[1]); else if (coge) mapa(f.mano[0], f.mano[1]);
  // la peña de delante tapa al Fremen de cintura para abajo
  pena(256, 160, 26, 13, PIEDRA, 14);
  memoria(t);
};
'''

KYN3 = r'''
// ═══ K3 · EL CUADERNO SOBRE LA LOSA (inserto, fondo local): el cuaderno abierto de Kynes sobre una losa de roca con su
// cantimplora, la brújula, los tubos de muestras, la lupa y la plantita bajo su piedra; «as the book tells it»: su mano
// (el brazo canónico) traza el planeta a lápiz; en «green Arrakis» lo colorea de verde y azul hasta que brilla ──
const LOSA = RAM('#5a3e2c', '#7a5638', '#9a7048', '#b88a5a', '#d4a874', '#ecc898');
const k3 = (t) => {
  capa('k3', () => { desiertoDia(70, [44, 30], [206, 40, 11]);
    // la losa (la mesa): arenisca en estratos, granos, grietas y arena en los huecos
    for (let y = 92; y < 180; y++) for (let x = 0; x < 320; x++) { const yr = 92 + Math.sin(x * 0.03) * 3; if (y < yr) continue; let v = 3.2 - (y - 92) * 0.008 + (hh(x >> 1, y >> 1, 6) - 0.5) * 0.7 + Math.sin(y * 0.6 + x * 0.04) * 0.25;
      if (y - yr < 1.5) v = 5; if (Math.sin(x * 0.09 + y * 0.31 + Math.sin(x * 0.02) * 3) > 0.95) v -= 1.4; if (hh(x, y, 11) < 0.015) v -= 1; R.pset(x, y, rampa(LOSA, v, x, y)); }
    // la cantimplora con su tapón y su correa
    R.disco(30, 128, 14, K); R.disco(30, 128, 13, H('#5a6a5a')); R.disco(27, 125, 8, H('#7a8a78')); R.disco(25, 122, 3, H('#b8c8b0')); R.rect(27, 110, 33, 116, K); R.rect(28, 111, 32, 115, H('#3a3a3a'));
    R.linea(44, 120, 70, 172, K); R.linea(45, 120, 71, 172, H('#6a4a2a'));
    // la lupa
    R.disco(54, 160, 8, K); R.disco(54, 160, 6, H('#9ab8c0')); R.pset(51, 157, H('#f0f8ff')); R.linea(60, 166, 72, 176, K); R.linea(61, 166, 73, 176, H('#6a3a1a'));
    // los tubos de muestras con arena de tres colores
    for (let k = 0; k < 3; k++) { const y = 108 + k * 7; R.rect(250, y, 296, y + 4, K); R.rect(251, y + 1, 295, y + 3, H('#d8e8ec')); R.rect(262, y + 1, 295, y + 3, [H('#e0a050'), H('#b86a3a'), H('#8a5a7a')][k]); R.rect(292, y, 296, y + 4, H('#8a3a2a')); }
    // la brújula
    R.disco(268, 156, 10, K); R.disco(268, 156, 9, H('#b8903a')); R.disco(268, 156, 7, H('#f4ecd8')); R.linea(268, 150, 268, 162, H('#c8b8a0')); R.linea(262, 156, 274, 156, H('#c8b8a0'));
    // la plantita al fondo, con su losita
    R.poligono([[300, 100], [318, 92], [320, 96], [304, 103]], K); R.poligono([[301, 99], [317, 93], [319, 96], [304, 101]], H('#9a7058'));
    // el cuaderno abierto: tapas, lomo, páginas con renglones, el boceto de la plantita y números
    const NY = 18;
    for (let y = 84 + NY; y < 178; y++) for (let x = 78; x < 244; x++) tin(x + 4, y, K, 0.3);
    R.rect(84, 66 + NY, 236, 154 + NY, K); R.rect(85, 67 + NY, 235, 153 + NY, H('#4a3a5a')); R.rect(88, 68 + NY, 158, 150 + NY, K); R.rect(162, 68 + NY, 232, 150 + NY, K);
    for (let y = 69 + NY; y < 150 + NY; y++) for (let x = 89; x < 232; x++) { if (x > 157 && x < 163) continue; const dl = x < 160 ? (157 - x) : (x - 163); let c = (y - 72 - NY) % 7 === 0 ? H('#c8d0d8') : H('#f6eedc'); if (dl < 4) c = mez(c, H('#a89878'), (4 - dl) / 5); R.pset(x, y, c); }
    R.linea(160, 67 + NY, 160, 152 + NY, H('#2a1e30')); for (let y = 70 + NY; y < 150 + NY; y += 6) R.pset(160, y, H('#c8b090'));
    // el boceto de la plantita (página izquierda) y unas cifras
    R.linea(116, 132 + NY, 116, 98 + NY, H('#4a6a3a')); for (const [dx, dy, l] of [[-1, 104, -1], [1, 110, 1], [-1, 116, -1], [1, 122, 1]]) for (let i = 0; i < 10; i++) R.pset(116 + dx + l * i, dy + NY - ri(Math.sin(i / 10 * 3) * 3), H('#5a8a3a'));
    R.linea(102, 134 + NY, 130, 134 + NY, H('#6a5a48')); R.linea(98, 140 + NY, 136, 140 + NY, H('#9a8a70')); R.numero('7', 140, 96 + NY, { color: H('#5a4a3a'), sombra: false }); R.numero('12', 96, 86 + NY, { color: H('#5a4a3a'), sombra: false });
    R.disco(140, 116 + NY, 3, H('#5a8ae8')); R.pset(140, 112 + NY, H('#5a8ae8')); });
  // el planeta de la página derecha: el contorno a lápiz se traza en «as the book»; en «green Arrakis» se llena de verde
  const PX = 197, PY = 126, PR = 24, tr = tramo(t, ⟨9.6⟩, ⟨10.9⟩), verde = ent(t, ⟨11.2⟩, ⟨12.6⟩);
  for (let y = -PR; y <= PR; y++) for (let x = -PR; x <= PR; x++) { const d = Math.hypot(x, y); if (d > PR - 1) continue; const an = (Math.atan2(y, x) + Math.PI) / 6.283;
    const base = Math.sin(x * 0.35 + y * 0.12) > 0.6 ? H('#c89a68') : H('#e8c49a'); let c = d < PR * tr * 1.1 && tr > 0 ? base : null;
    const g = hh(ri(x / 3), ri(y / 3), 17), alcance = verde * 1.25 - g * 0.25; if (verde > 0 && d / PR < alcance) c = Math.sin(x * 0.3 - y * 0.25) + Math.sin(y * 0.4) > 1.1 ? H('#3a7ad8') : (hh(x, y, 2) > 0.5 ? H('#4aa03a') : H('#6ac04a'));
    if (c !== null) R.pset(PX + x, PY + y, c); }
  for (let a = 0; a < tr * 6.283; a += 0.03) { R.pset(ri(PX + Math.cos(a - 1.57) * PR), ri(PY + Math.sin(a - 1.57) * PR), H('#3a2e28')); }
  if (verde >= 1) AT.anillo(R, PX, PY, PR + 8, PR + 5, t, tramo(t, ⟨12.6⟩, ⟨13.1⟩));
  // la mano de Kynes con el lápiz verde: traza el contorno y luego colorea a garabatos
  let hx = 224, hy = 150; if (tr > 0 && tr < 1) { const a = tr * 6.283 - 1.57; hx = PX + Math.cos(a) * PR + 6; hy = PY + Math.sin(a) * PR + 12; } else if (verde > 0 && verde < 1) { hx = PX + Math.cos(t * 11) * PR * 0.5 * verde + 6; hy = PY + Math.sin(t * 13) * PR * 0.4 + 12; } else if (tr >= 1) { hx = 228; hy = 148 + Math.sin(t * 3) * 1; }
  hx = ri(hx); hy = ri(hy); R.linea(hx - 6, hy - 12, hx - 1, hy - 2, K); R.linea(hx - 5, hy - 12, hx, hy - 2, H('#3a8a3a')); R.linea(hx - 4, hy - 12, hx + 1, hy - 2, H('#6ac04a')); R.pset(hx - 6, hy - 13, H('#2a4a2a'));
  T.brazo(R, hx + 34, 200, hx + 4, hy + 4, '#b89a6a', -1);
  // la esquina de la página que se levanta con el viento, granos que corren y un escarabajo que cruza la losa
  const lev = Math.max(0, Math.sin(t * 1.7)) * 4; R.poligono([[89, 168], [89, ri(168 - lev - 6)], [ri(95 + lev), 168]], H('#e8dcc4')); R.linea(89, ri(168 - lev - 6), ri(95 + lev), 168, H('#a89878'));
  motasLuz(t, 0, 320, 94, 180, 30, H('#fff0c8'), 3);
  const bx = ri(lerp(-6, 80, tramo(t, ⟨9.6⟩, ⟨13.2⟩))), by = 174 - ri(tramo(t, ⟨9.6⟩, ⟨13.2⟩) * 6); R.disco(bx, by, 2, K); R.pset(bx, by - 1, H('#4a5a8a')); R.pset(bx + 1, by - 1, H('#7a8ab8')); if (Math.sin(t * 20) > 0) { R.pset(bx - 2, by + 2, K); R.pset(bx + 2, by - 2, K); } else { R.pset(bx - 2, by - 2, K); R.pset(bx + 2, by + 2, K); }
  plantita(309, 104, t, 1.2);
  memoria(t);
};
'''

KYN4 = r'''
// ═══ K4 · LA HUIDA AL ATARDECER (fondo local): el humo de lejos (la noche en que cayó Duncan); el ornitóptero posado
// (la libélula de metal, con las alas abiertas en reposo);
// Kynes señala y Paul y Jessica corren hasta la escotilla; en «escape» las alas baten y despega; Kynes se despide y en
// «cost her her life» se vuelve: en la cresta asoman los soldados ──
const ORG = RAM('#2a2630', '#4a4648', '#6e6a68', '#9a948c', '#c4beb2', '#e8e2d4');
// el ORNITÓPTERO como una libélula de metal (no un helicóptero): cuerpo de insecto (cabina-ojo de cristal delante,
// tórax con la escotilla y el abdomen largo y anillado que se afila hacia atrás), DOS PARES de alas largas y estrechas,
// traslúcidas y con venas, que salen del lomo una hacia delante y otra hacia atrás y baten en V (con estela cuando baten
// rápido), y seis patas articuladas de insecto en vez de patines. o.bate 0–1, o.quieto (alas en reposo, abiertas)
const orniG = (x, y, t, o = {}) => { x = ri(x); y = ri(y); const bate = o.bate ?? 0;
  // un ala: de la raíz (hx, hy) hacia el ángulo a (radianes), largo L; ancho máximo w; a: alfa del velo
  const ala = (hx, hy, ang, L, w, alfa) => { const ex = hx + Math.cos(ang) * L, ey = hy + Math.sin(ang) * L, nx = -Math.sin(ang), ny = Math.cos(ang);
    for (let i = 2; i <= L; i++) { const u = i / L, cx = hx + (ex - hx) * u, cy = hy + (ey - hy) * u, ww = Math.sin(Math.min(1, u * 1.1) * Math.PI) * w * (u < 0.2 ? 0.6 : 1);
      for (let s2 = -ww; s2 <= ww; s2 += 0.5) tin(cx + nx * s2, cy + ny * s2, (i % 6 === 0 || Math.abs(s2) < 0.4) ? H('#6a5e5a') : H('#f8f0e4'), alfa);
      tin(cx + nx * ww, cy + ny * ww, K, 0.85); tin(cx - nx * ww, cy - ny * ww, H('#3a3438'), 0.6); }
    R.linea(ri(hx), ri(hy), ri(hx + (ex - hx) * 0.85), ri(hy + (ey - hy) * 0.85), H('#3a3438')); R.pset(ri(ex - nx), ri(ey - ny), H('#c83a2a')); };
  // el batido: en V, rápido; en reposo, abiertas casi planas
  const fl = o.quieto ? 0 : Math.sin(t * 34) * bate, fl2 = o.quieto ? 0 : Math.sin(t * 34 + 1.3) * bate;
  const pares = (alfa, q) => { ala(x - 6, y - 17, -0.32 - fl * 0.55 - q, 46, 4, alfa); ala(x - 12, y - 17, Math.PI + 0.26 + fl2 * 0.55 + q, 44, 4, alfa); };
  // el par de atrás (el lejano) va detrás del cuerpo
  pares(0.32, 0.12); if (bate > 0.5 && !o.quieto) { const f0 = fl; ala(x - 6, y - 17, -0.32 + f0 * 0.55, 46, 4, 0.12); ala(x - 12, y - 17, Math.PI + 0.26 - f0 * 0.55, 44, 4, 0.12); }
  // las seis patas articuladas (muslo hacia fuera, tibia abajo) con su pie
  for (const [px, d] of [[-20, -1], [-10, 0], [2, 1]]) { const kx = x + px + d * 4, ky = y - 2; R.linea(x + px, y - 6, kx, ky, K); R.linea(kx, ky, kx + d * 2, y + 4, K); R.linea(kx + 1, ky, kx + d * 2 + 1, y + 4, H('#6a6260')); R.linea(kx + d * 2 - 1, y + 4, kx + d * 2 + 2, y + 4, K); }
  // el abdomen: largo, anillado, que se afila y se curva un poco hacia arriba al final
  for (let i = 0; i < 40; i++) { const u = i / 40, ax = x - 26 - i, ay = ri(y - 11 - u * u * 6), w = ri(4 - u * 2.4); for (let j = -w - 1; j <= w + 1; j++) R.pset(ax, ay + j, Math.abs(j) > w ? K : rampa(ORG, 3.4 - (j + w) / (2 * w + 1) * 2 + (i % 5 === 0 ? -1.1 : 0), ax, ay + j)); }
  R.disco(x - 66, ri(y - 17), 2, K); R.pset(x - 66, ri(y - 17), ORG[3]); R.linea(x - 67, ri(y - 18), x - 72, ri(y - 22), K); R.linea(x - 67, ri(y - 16), x - 72, ri(y - 14), K);
  // el tórax: un huso con paneles, luz arriba y sombra abajo
  for (let yy = y - 20; yy <= y - 2; yy++) for (let xx = x - 28; xx <= x + 10; xx++) { const u = (xx - x + 9) / 19, v = (yy - y + 11) / 9, w = u * u + v * v; if (w > 1) continue;
    if (w > 0.84) { R.pset(xx, yy, K); continue; } let val = 3.6 - v * 1.5 + (hh(xx >> 2, yy >> 2, 3) - 0.5) * 0.3; if ((xx - x + 40) % 9 === 0) val -= 0.8; if (yy === y - 9) val -= 0.6; R.pset(xx, yy, rampa(ORG, val, xx, yy)); }
  // la cabina: un gran ojo de cristal redondo, como el de una libélula, con su reflejo
  for (let yy = y - 22; yy <= y - 2; yy++) for (let xx = x + 4; xx <= x + 26; xx++) { const u = (xx - x - 15) / 11, v = (yy - y + 12) / 10, w = u * u + v * v; if (w > 1) continue;
    R.pset(xx, yy, w > 0.82 ? K : (u < -0.2 && v < -0.2 && (xx + yy) % 3 === 0) ? H('#e8f4ff') : ((xx >> 1) + (yy >> 1)) % 4 === 0 ? H('#5a8aaa') : v < -0.1 ? H('#8ab8d8') : H('#2e4e6a')); }
  R.pset(x + 10, y - 17, H('#ffffff')); R.pset(x + 11, y - 18, H('#ffffff'));
  // la escotilla (abierta: oscura con luz dentro)
  R.rect(x - 16, y - 15, x - 6, y - 4, K); R.rect(x - 15, y - 14, x - 7, y - 5, o.puerta ? H('#1a1210') : ORG[2]); if (o.puerta) { R.pset(x - 11, y - 9, H('#ffd080')); R.pset(x - 10, y - 9, H('#ffb050')); } else R.linea(x - 15, y - 9, x - 7, y - 9, ORG[1]);
  // el buje de las alas y el par de delante (el cercano), por encima del cuerpo
  R.disco(x - 9, y - 18, 3, K); R.disco(x - 9, y - 18, 2, ORG[4]); pares(0.62, 0);
  if (o.polvo) for (let k = 0; k < 28; k++) { const a = hh(k, 1, 5) * 6.28 + t * 3, r = 8 + ((t * 30 + k * 5) % 30); tin(x - 10 + Math.cos(a) * r * 2, o.polvo + Math.sin(a) * 3 - r * 0.15, H('#f0c890'), 0.55 * o.polvoA); } };
const OCA = RAM('#2a1e3a', '#4a2a4a', '#7a3a52', '#b04e50', '#e07a4a', '#f8aa5a', '#ffd88a');
const k4 = (t) => {
  capa('k4', () => { cieloT(0, 112, OCA, [256, 104, 90, 2.2]);
    R.halo(256, 104, 26, RAM('#f08a4a', '#f8b060', '#ffd890'), 0.8); R.disco(256, 104, 12, H('#ffe8b0')); R.disco(256, 104, 10, H('#fff6d8'));
    luna(70, 44, 9, RAM('#6a5070', '#9a7a8a', '#c8a8a8', '#e8d0c0'));
    dunasF([[106, 3, 0.03, 0.08, 0.6, RAM('#3a2838', '#5a3444', '#7a4448', '#a05a4a'), false], [118, 5, 0.022, 0.061, 1.9, RAM('#4a2a30', '#6e3a36', '#94503a', '#c06c44', '#e89050'), true], [134, 8, 0.016, 0.05, 3.7, RAM('#3a2228', '#5e3030', '#844438', '#b05c40', '#d8804a'), true]], -1);
    arenaT(0, 150, 319, 179, RAM('#4a2a2e', '#6e3a36', '#94503a', '#b8683e', '#d88448'), (x, y) => 2.6 - (y - 150) * 0.02 + Math.sin(x * 0.03) * 0.3, 7);
    for (let k = 0; k < 11; k++) { const x = 6 + k * 14, y = 168 + (k % 2) * 3; R.pset(x, y, H('#3a2026')); R.pset(x + 1, y, H('#3a2026')); } });
  titilan(t, 40, 26, 7, H('#fff0d8')); nubes(t, [0, 16, 319, 96], [H('#ffc890'), H('#d8705a'), H('#7a3a52')], [[10, 64, 52, 1.6], [170, 48, 40, 3.2], [260, 74, 30, 5.1], [-80, 84, 70, 0.9]]);
  vidaCielo(t, 86, 6);
  // el humo lejano a la izquierda (la estación donde cayó Duncan), que se dobla con el viento
  for (let j = 0; j < 70; j++) { const y = 106 - j, x = 40 + Math.pow(j / 70, 1.6) * 60 + Math.sin(t * 1.3 + j * 0.15) * 2, w = 2 + j * 0.12; for (let i = -w; i <= w; i++) if (hh(ri(x + i), j, ri(t * 6)) > 0.35) tin(x + i, y, j < 6 ? H('#ff9a4a') : H('#3a2a34'), 0.5 * (1 - j / 80)); }
  // los soldados en la cresta, a lo lejos (siluetas pequeñas con casco), desde «cost her»
  const so = tramo(t, ⟨17.4⟩, ⟨19.4⟩); if (so > 0) for (let k = 0; k < 3; k++) { const x = ri(-6 + so * 40 + k * 9), y = 120 - (k % 2), p = Math.floor(t * 5 + k) % 2; R.rect(x, y - 7, x + 2, y - 2, H('#1a1218')); R.rect(x - 1, y - 9, x + 3, y - 7, H('#1a1218')); R.pset(x + p * 2, y - 1, H('#1a1218')); R.pset(x + 2 - p * 2, y - 1, H('#1a1218')); R.pset(x + 1, y - 10, H('#6a2a2a')); }
  // Paul y Jessica corren hasta la escotilla y suben
  const OX = 234, sube = ent(t, ⟨16.85⟩, ⟨19.4⟩), ox = OX + sube * sube * 150, oy = 148 - sube * 78, dentro = (k) => t > ⟨16.35⟩ + k * 0.3;
  orniG(ox, oy, t, { bate: tramo(t, ⟨16.3⟩, ⟨16.8⟩), quieto: t < ⟨16.3⟩, puerta: t < ⟨16.75⟩, polvo: sube < 0.5 && t > ⟨16.4⟩ ? 152 : 0, polvoA: 1 - sube * 2 });
  for (const [def, k, x0] of [[T.PA.jessica, 1, 30], [T.PA.paul, 0, 52]]) { if (dentro(k)) continue; const u = ent(t, ⟨13.25⟩ + k * 0.15, ⟨16.3⟩ + k * 0.3), x = ri(lerp(x0, 214 - k * 16, u)); R.actor(def, x, 152, t, { dir: 1, anda: u > 0 && u < 1, sorpresa: u > 0.85 }); }
  // Kynes en primer término: señala, se despide y se vuelve hacia los soldados
  const vuelve = t > ⟨18.04⟩, k = R.actor(T.DR.kynesDR, 150, 166, t, { dir: vuelve ? -1 : 1, dedo: t > ⟨13.4⟩ && t < ⟨16.4⟩, brazos: t > ⟨16.9⟩ && t < ⟨17.9⟩ && Math.sin(t * 9) > -0.5, triste: vuelve, habla: t < ⟨15.8⟩ ? habla(t, ⟨13.4⟩) : 0 });
  // la arena que el viento arrastra por delante
  arenaVuela(t, [[118, 5, 0.022, 0.061, 1.9], [134, 8, 0.016, 0.05, 3.7]], 16, H('#ffc890'), -1, 8);
  memoria(t);
};
'''

KYN5 = r'''
// ═══ K5 · DESDE LA ROCA (planeta desierto roca, día): Kynes sola en la repisa; en «soldiers caught up» llegan tres
// soldados por la izquierda; en «called a worm» clava el martilleador, que golpea; a lo lejos la arena se abomba y corre
// hacia la roca; en «swallowed them all» una OLA DE ARENA se alza por delante y lo cubre todo de polvo (nada se ve); en
// «them and her» el polvo se posa: la repisa vacía, el martilleador medio enterrado que aún golpea ──
const k5 = (t) => {
  const lomaU = tramo(t, ⟨21.9⟩, ⟨22.9⟩), sil = lomaU > 0 && lomaU < 1 ? Math.sin(lomaU * Math.PI) * 1.2 : 0;
  const g = T.planeta(R, t, { encuadre: 'desierto', camara: 'roca', hora: 'dia', silueta: Math.min(1, sil), lomaX: ri(lerp(300, 190, lomaU)), lomaEscala: 1.2 });
  const S0 = 131, sube = tramo(t, ⟨22.84⟩, ⟨23.5⟩), cae = tramo(t, ⟨23.4⟩, ⟨24.3⟩), posa = tramo(t, ⟨24.0⟩, ⟨25.2⟩), tapado = t > ⟨23.95⟩;
  const clava = t > ⟨21.86⟩, MX = 132;
  if (!tapado) {
    // los soldados llegan por la izquierda
    for (let k = 0; k < 3; k++) { const u = ent(t, ⟨19.5⟩ + k * 0.25, ⟨20.9⟩ + k * 0.25), x = ri(lerp(-22 - k * 16, [52, 30, 8][k], u)); R.actor(T.DR.sardaukarDR, x, S0 + (k === 2 ? 0 : 0), t, { dir: 1, anda: u > 0 && u < 1, sorpresa: t > ⟨22.4⟩, dedo: k === 0 && t > ⟨20.9⟩ && t < ⟨21.8⟩ }); }
    // Kynes: mira a los soldados; en «called a worm» se vuelve y clava el martilleador
    const kd = t < ⟨21.3⟩ ? -1 : 1, k = R.actor(T.DR.kynesDR, 104, S0, t, { dir: kd, sostiene: !clava ? [kd > 0 ? 122 : 100, 118] : undefined, enfado: t > ⟨20.2⟩ && t < ⟨21.3⟩, sonrisa: t > ⟨22.3⟩ });
    if (!clava) { const [mx, my] = k.mano; R.rect(mx - 1, my - 8, mx + 1, my + 6, K); R.linea(mx, my - 8, mx, my + 6, H('#9a96a0')); R.rect(mx - 2, my - 12, mx + 2, my - 7, K); R.rect(mx - 1, my - 11, mx + 1, my - 8, H('#8a8070')); }
  }
  // el martilleador (después del polvo, medio enterrado y más lento)
  if (clava) martilleador(MX, S0 + (posa > 0 ? ri(posa * 6) : 0), t, 1, posa > 0 ? 1.1 : 1.7);
  T.planetaDelante(R, t, { encuadre: 'desierto', camara: 'roca', hora: 'dia' });
  // la ola de arena: se alza a la derecha, se vuelca sobre la repisa y se deshace en polvo
  if (sube > 0 && posa < 1) { const alto = 150 * ease(sube) * (1 - cae * 0.75) * (1 - ease(posa)), cx = 214 - ease(cae) * 100, ancho = 80 + cae * 80;
    const perfil = (x) => { const d = (x - cx) / ancho; const p = Math.max(0, 1 - d * d); return Math.pow(p, 0.55) * (1 + (d < 0 ? cae * 0.3 : 0)) + (Math.sin(x * 0.11 + t * 5) + Math.sin(x * 0.27 - t * 7) * 0.5) * 0.035 * (p > 0 ? 1 : 0); };
    for (let x = 0; x < 320; x++) { const pf = perfil(x); if (pf <= 0.01) continue; const top = 180 - alto * pf, pend = (perfil(x + 2) - perfil(x - 2)) * alto;
      for (let y = Math.max(0, ri(top)); y < 180; y++) { const prof = y - top; let v = 3.0 + pend * 0.06 - prof * 0.01 + (hh(x >> 1, (y + ri(t * 80)) >> 1, 4) - 0.5) * 0.8; const bd = Math.sin(prof * 0.32 - t * 14 + Math.sin(x * 0.06) * 2); if (bd > 0.75) v += 0.9; else if (bd < -0.8) v -= 0.9; if (prof < 2) v = 5.2;
        R.pset(x, y, rampa(ARO, v, x, y)); } }
    // la arena que se derrama del labio en chorros y la nube que sale por arriba
    for (let k = 0; k < 26; k++) { const x0 = cx + (hh(k, 3, 9) - 0.5) * ancho * 1.6, pf = perfil(x0); if (pf < 0.15) continue; const top = 180 - alto * pf; for (let j = 0; j < 24; j++) { const yy = top + ((t * 120 + k * 13 + j * 4) % 60); tin(x0 + Math.sin(j + k) * 1.5, yy, H('#ffe4a8'), 0.5); } }
    for (let k = 0; k < 18; k++) { const u = (t * 0.9 + hh(k, 1, 9)) % 1, x0 = cx + (hh(k, 2, 9) - 0.5) * ancho * 1.4, pf = perfil(x0), y0 = 180 - alto * pf - u * 26; if (pf < 0.2) continue; const r = 4 + u * 10;
      for (let yy = -r; yy <= r; yy++) for (let xx = -r; xx <= r; xx++) if (xx * xx + yy * yy < r * r && hh(ri(x0 + xx), ri(y0 + yy), 2) > 0.35) tin(x0 + xx, y0 + yy, yy < 0 ? H('#fff0d0') : H('#e0b880'), 0.35 * (1 - u)); } }
  // las nubes de arena que revientan por arriba y por los lados (tres tonos)
  if (sube > 0.2 && posa < 0.5) { const alto = 150 * ease(sube) * (1 - cae * 0.75) * (1 - ease(posa)), cx = 214 - ease(cae) * 100, ancho = 80 + cae * 80, NA = [H('#fff0d0'), H('#e8c088'), H('#b88850')];
    for (let k = 0; k < 9; k++) { const d = (k - 4) / 4.5, x = cx + d * ancho * 0.9 - 12, top = 180 - alto * Math.pow(Math.max(0, 1 - d * d), 0.55), sub = ((t * 0.8 + k * 0.13) % 1); nube3(x + Math.sin(t + k) * 3, top - 4 - sub * 14, 18 + (k % 3) * 8 + sub * 10, NA); } }
  // el polvo que lo cubre todo y se posa
  const pol = Math.max(0, Math.min(1, cae * 2.1)) * (1 - ease(posa));
  if (pol > 0) { const B = R.buf; for (let y = 16; y < 180; y++) for (let x = 0; x < 320; x++) { const n = 0.75 + 0.25 * Math.sin(x * 0.05 + y * 0.08 + t * 2) + (hh(x >> 3, y >> 3, ri(t * 4)) - 0.5) * 0.2, a = Math.min(0.96, pol * n); if (a > di(x, y) * 0.3) { const i = y * 320 + x; B[i] = mez(B[i], y < 90 ? H('#e8c08a') : H('#d4a46c'), a); } } }
  // la arena nueva sobre la repisa vacía
  if (posa > 0) for (let x = 0; x < 160; x++) { const hgt = ri((3 + Math.sin(x * 0.15) * 1.5 + Math.sin(x * 0.05) * 2) * ease(posa)); for (let y = S0 - hgt; y < S0 + 1; y++) if (!(x > MX - 6 && x < MX + 6 && y < S0 - 1)) R.pset(x, y, rampa(ARO, 3.8 - (y - S0 + hgt) * 0.3 + (hh(x, y, 3) - 0.5) * 0.6, x, y)); }
  memoria(t);
};
'''

KYN_RODAR = r'''
// densidad (control-sonido): el viento y los motores, cortos (el motor por omisión dura 10 s y tapaba la escena entera)
const efectos = [[⟨0.3⟩, 'viento', { dur: 1.6 }], [⟨3.9⟩, 'papel'], [⟨6.0⟩, 'motor', { dur: 2.0 }], [⟨7.5⟩, 'papel'], [⟨9.7⟩, 'lapiz'], [⟨11.3⟩, 'lapiz'], [⟨12.6⟩, 'brillo'], [⟨13.4⟩, 'pasos'],
  [⟨16.3⟩, 'motor', { dur: 2.8 }], [⟨16.72⟩, 'puerta'], [⟨19.6⟩, 'pasos'], [⟨21.95⟩, 'toc'], [⟨22.55⟩, 'toc'], [⟨22.9⟩, 'avalancha']];
T.rodar(E, R, [[0, k1], [⟨4.54⟩, k2], [⟨9.46⟩, k3], [⟨13.20⟩, k4], [⟨19.40⟩, k5]], { efectos, año: 0 });
'''

E['dr-kynes'] = ('Liet-Kynes', '''// DR-KYNES (frase 17), sin cartela. UN RECUERDO: los cinco planos llevan el borde sepia de una foto vieja (se cierra en
// el primer medio segundo), con motas y rayas de película. Cortan en la palabra de la voz inglesa:
// 1 · «And we can't forget the one…» (fondo local: la hondonada de roca de la plantita, de día): Kynes cruza con su
//   cuaderno hasta la plantita que protege una losa; en «Liet Kynes» se para, sonríe y anota; un ratón canguro salta.
// 2 · «the emperor's ecologist» (fondo local: la estación imperial, la cúpula, el estandarte y el anemómetro): Kynes
//   habla con el guardia; en «secretly» pasa un ornitóptero, el guardia mira arriba y ella le da un mapa a un Fremen
//   escondido tras la peña; en «dreamed» vuelve como si nada.
// 3 · «as the book tells it» (inserto: el cuaderno sobre la losa, con la cantimplora, la lupa, los tubos y la brújula): su
//   mano traza a lápiz el planeta y en «green Arrakis» lo colorea de verde y azul.
// 4 · «on the same day Duncan fell» (fondo local: el desierto al atardecer, humo lejano): Kynes señala el ornitóptero
//   (una libélula de metal: cabina-ojo, abdomen anillado, dos pares de alas y seis patas) y Paul y Jessica corren a su
//   escotilla; en «escape» las alas baten en V y despega; Kynes se despide y en «cost her her life» se vuelve: en la
//   cresta, soldados.
// 5 · «because the soldiers caught up» (planeta desierto roca, día): llegan los soldados; en «called a worm» clava el
//   martilleador; la arena se abomba a lo lejos; en «swallowed them all» una ola de arena se alza y el polvo lo cubre
//   todo (no se ve nada más); en «them and her» se posa: la repisa vacía y el martilleador que aún golpea.''',
                   _hornea('dr-kynes', COMUN + MIS + KYN_BASE + KYN1 + KYN2 + KYN3 + KYN4 + KYN5 + KYN_RODAR))

# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# DR-LOMBRICES (PAUSA «fíjate»: los cazadores de lombrices de Florida)
# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# el último plano de dr-fremen (lo pinta el grupo de dr-fremen; si su módulo deja FREMEN_ULTIMO, se usa ese)
FREMEN_PROV = r'''
const TFR = 41.2;   // el último fotograma de dr-fremen
const fremenUltimo = (t) => { T.planeta(R, t, { encuadre: 'desierto', hora: 'ocaso' }); T.planetaDelante(R, t, { encuadre: 'desierto', hora: 'ocaso' }); };
'''

LOMB = r'''
const gris = (u) => { AT.pausa(R, u); vin(u); };
// ── L1 · EL ÚLTIMO PLANO DE DR-FREMEN, CONGELADO (gris azulado y viñeta en 0,35 s): Atom entra al doble, señala en
// «notice this»; en «real worms» una lombriz rosa (a color) asoma junto a su zapato y Atom se sorprende ──
const l1 = (t) => {
  fremenUltimo(TFR); const u = ent(t, 0, 0.35); gris(u);
  const w = ent(t, 0.25, ⟨1.6⟩), ax = ri(lerp(-30, 192, w)), sen = t > ⟨1.6⟩ && t < ⟨3.6⟩, sor = t > ⟨4.6⟩;
  const a = AT.atom(R, ax, 172, t, { s: 2, dir: 1, pose: w < 1 ? 'camina' : sen ? 'senala' : sor ? 'brazos' : 'quieto', cara: sor ? 'sorpresa' : 'sonrisa', habla: t < ⟨4.5⟩ ? habla(t) : 0 });
  if (t > ⟨0.4⟩) icono('!', ax, 112, t, ⟨0.4⟩, H('#ffe890'), 3);
  const lu = ent(t, ⟨4.56⟩, ⟨5.1⟩); if (lu > 0) { lombrizV(ax + 24, 173, t, ri(lu * 11), 0.5); for (let k = 0; k < 6; k++) tin(ax + 21 + k, 174, H('#5a3a2a'), 0.9); }
};
// un personaje AL DOBLE (en la pausa, lo que nombra la voz sale a color y al doble): el chibi se pinta a escala 1 en la
// esquina, se captura y se pega a escala 2 con los pies en (x, suelo) (x: el borde izquierdo del sprite, como R.actor);
// o.sostiene va en coordenadas de pantalla; devuelve la mano en pantalla
const doble = (def, x, suelo, t, o = {}) => { const AX = 10, X0 = ri(x) - 2 * AX, Y0 = suelo - 70, oo = { ...o };
  if (Array.isArray(o.sostiene)) oo.sostiene = [(o.sostiene[0] - X0) / 2, (o.sostiene[1] - Y0) / 2];
  const cap = capturar(() => R.actor(def, AX, 35, t, oo), 40, 36); pegar(cap, X0, Y0, { s: 2 });
  const m = cap.r && cap.r.mano; return { mano: m ? [X0 + m[0] * 2 + 1, Y0 + m[1] * 2 + 1] : null }; };
// ── L2 · EL PINAR DE SOPCHOPPY (pausas pinos general, a color): en «woods» entra el cazador (AL DOBLE: es lo que nombra
// la voz) con el mazo al hombro; en «drive a wooden stake» la hinca a tres mazazos (la estaca baja, salta la tierra);
// en «ground» deja el mazo en el suelo y coge la barra de hierro. Atom, al doble a la derecha, señala el pinar y se
// sobresalta con cada golpe. Detrás, el otro cazador frota su estaca, el pájaro carpintero y la ardilla (decorado) ──
const GOLPES = [⟨8.55⟩, ⟨9.0⟩, ⟨9.45⟩];
const l2 = (t) => {
  const g = T.pausas(R, t, { encuadre: 'pinos', lombrices: 0, vibra: 0 });
  // lo que asoma de la estaca antes de hincarla (copiado de su propia madera)
  const hechos = GOLPES.filter((h) => t >= h).length, sig = GOLPES.find((h) => t < h), baja = sig ? ent(t, sig - 0.06, sig) : 0, ext = ri(12 - (hechos + baja) * 4), top = 131 - ext;
  if (ext > 0) { const col = [149, 150, 151, 152].map((x) => [x, R.pget(x, 136), R.pget(x, 140)]); for (let y = top; y < 131; y++) for (const [x, c1, c2] of col) R.pset(x, y, (y + x) % 5 === 0 ? c2 : c1); R.linea(148, top, 148, 131, K); R.linea(153, top, 153, 131, K); R.linea(149, top, 152, top, H('#d8b080')); R.linea(149, top - 1, 152, top - 1, K); }
  // el cazador: entra, hinca la estaca a mazazos, deja el mazo y coge la barra
  const w = ent(t, ⟨5.8⟩, ⟨7.5⟩), cx = ri(lerp(-44, 106, w)), coge = t > ⟨9.96⟩, deja = t > ⟨9.7⟩;
  let fase = 0; if (!deja && t > ⟨8.1⟩) { const prox = GOLPES.find((h) => t < h + 0.22); if (prox !== undefined) { const d = t - prox; fase = d < 0 ? Math.max(0, 1 + d / 0.3) : Math.max(0, 1 - d / 0.22); } }
  // de pie junto a la estaca: el mazo arriba (fase 0) y abajo en el golpe (fase 1); al dejarlo, la mano baja al suelo
  const agacha = deja && !coge, obj = coge ? [cx + 40, 118] : w < 1 ? [cx + 34, 112] : agacha ? [cx + 38, 136] : [ri(lerp(140, 150, fase)), ri(lerp(100, 116, fase))];
  const c = doble(T.DR.lombricesDR, cx, 150, t, { dir: 1, anda: w > 0 && w < 1, sostiene: obj, sonrisa: coge, sorpresa: fase > 0.9 });
  const [mx, my] = c.mano;
  if (coge) barra(mx - 6, my, mx + 26, my - 3);
  else if (!deja) { const AI = Math.atan2(top - 3 - my, 150 - mx), ML = Math.max(10, Math.hypot(top - 3 - my, 150 - mx)); mazo(mx, my, w < 1 ? -1.1 : lerp(-2.3, AI, fase), w < 1 ? 13 : ML, 1.5); }
  else mazo(mx, my, 0.9, 13, 1.5);
  if (coge) mazo(90, 149, 0.12, 13, 1.5);
  for (const h of GOLPES) if (t > h && t < h + 0.3) { const k = (t - h) / 0.3; for (let i = 0; i < 8; i++) tin(150 + Math.cos(i * 0.8) * (3 + k * 12), top - 2 - Math.abs(Math.sin(i * 1.7)) * k * 7, H('#e8d0a0'), 0.85 * (1 - k)); for (let i = 0; i < 5; i++) R.pset(ri(146 + i * 2 + Math.cos(i) * k * 9), ri(149 - Math.sin(i + 1) * k * 6 + k * k * 8), H('#7a6248')); }
  // Atom: entra, señala el pinar y se sobresalta con los golpes
  const aw = ent(t, ⟨5.75⟩, ⟨6.5⟩), ax = ri(lerp(340, 238, aw)), sus = GOLPES.some((h) => t > h && t < h + 0.3);
  AT.atom(R, ax, 166, t, { s: 2, dir: -1, pose: aw < 1 ? 'camina' : t > ⟨6.5⟩ && t < ⟨7.8⟩ ? 'senala' : t > ⟨9.9⟩ ? 'piensa' : 'quieto', cara: sus ? 'sorpresa' : 'sonrisa', habla: habla(t) });
  T.pausasDelante(R, t, { encuadre: 'pinos', lombrices: 0 });
};
// ── L3 · A RAS DE SUELO (pausas pinos suelo): el cazador AL DOBLE, de pie un paso detrás de la estaca grande, apoya la
// barra de hierro en la punta (a la altura de su cintura) y en «rub it» la frota de lado a lado (la barra resbala sobre la madera, saltan chispas de polvo) y
// la tierra tiembla; en «hundreds of earthworms» suben por las galerías, él se sorprende y en «surface» sonríe: la arena
// se llena de lombrices ──
const l3 = (t) => {
  const vib = ent(t, ⟨10.45⟩, ⟨10.9⟩), lom = ent(t, ⟨12.24⟩, ⟨14.98⟩);
  T.pausas(R, t, { encuadre: 'pinos', camara: 'suelo', lombrices: lom, vibra: vib });
  // el cazador detrás de la estaca, a la derecha (pies en y 130, en el suelo de agujas de atrás), mirándola; la mano va y
  // viene (frota) desde que llega la barra
  const llega = ent(t, ⟨10.28⟩, ⟨10.5⟩), dx = t > ⟨10.48⟩ ? Math.sin((t - ⟨10.48⟩) * Math.PI * 2 * 2.2) * 5 : 0, mira = t > ⟨12.3⟩;
  // su sombra en el suelo y la lata para las lombrices junto a sus pies
  for (let x = -17; x <= 17; x++) { const h = Math.sqrt(1 - (x / 18) ** 2); tin(194 + x, 131, K, 0.38 * h); tin(194 + x, 132, K, 0.22 * h); }
  R.rect(212, 121, 222, 131, K); for (let y = 122; y < 131; y++) for (let x = 213; x < 222; x++) R.pset(x, y, rampa(RAM('#5a5a62', '#8a8a94', '#b8b8c2', '#e0e0e8'), 2.6 - (x - 213) * 0.25 + (y === 122 ? 1 : 0) + ((y - 122) % 3 === 0 ? -0.5 : 0), x, y));
  R.linea(212, 119, 217, 116, K); R.linea(217, 116, 222, 119, K);
  const c = doble(T.DR.lombricesDR, 178, 131, t, { dir: -1, sostiene: [ri(168 + dx + (1 - llega) * 6), ri(lerp(118, 104, llega))], sorpresa: mira && t < ⟨12.9⟩, sonrisa: t > ⟨12.9⟩, habla: t > ⟨13.2⟩ && t < ⟨14.2⟩ ? habla(t) : 0 });
  // la barra: sale del puño y pasa por la punta de la estaca (160, 112) hasta 16 px más allá; con la mano, resbala
  const [mx, my] = c.mano, ang = Math.atan2(112 - my, 160 - (mx - 4)), bx1 = 160 + Math.cos(ang) * 18, by1 = 112 + Math.sin(ang) * 18;
  barra(mx - 4, my - 1, ri(bx1), ri(by1) - 1);
  if (vib > 0) for (let k = 0; k < 6; k++) { const a = (t * 30 + k * 1.3) % 6.28; tin(160 + Math.cos(a) * 7, 110 - Math.abs(Math.sin(a)) * 5, H('#fff4d0'), 0.8 * vib); }
  if (vib > 0 && Math.abs(dx) > 5) for (let k = 0; k < 4; k++) R.pset(ri(158 + k * 2 + dx * 0.4), ri(108 - k % 2 * 2), H('#f0d8a8'));
  T.pausasDelante(R, t, { encuadre: 'pinos', camara: 'suelo', lombrices: lom });
};
'''

LOMB2 = r'''
// ── L4 · EL LABORATORIO DE CAMPO DE 2008 (fondo local): pared de tablas de pino, la ventana al pinar, estantes con tarros
// de lombrices, la lámina del topo y el calendario. En «2008» la hoja del calendario cae y deja el «2008»; el biólogo
// llega con el geófono y lo clava en el terrario, la pantalla dibuja la onda y él va al portátil; su ayudante llega y
// mira por el microscopio; en «found out why» salta el «!», él levanta el dedo, en la pantalla aparece el topo junto a la
// onda y la ayudante se vuelve sorprendida ──
const PINO = RAM('#4a3020', '#6a4a2e', '#8a643c', '#a8804e', '#c49c64', '#dcb880');
const BANCO = RAM('#2a1a12', '#4a2e1c', '#6a4228', '#8a5a36', '#a87448');
const topoDib = (x, y, s = 1, dir = 1, col = H('#5a4a44')) => { const X = (u) => ri(x + u * s * dir), Y = (v) => ri(y + v * s);
  R.disco(x, y, ri(6 * s) + 1, K); R.disco(X(3), Y(1), ri(4 * s) + 1, K); R.disco(x, y, ri(6 * s), col); R.disco(X(3), Y(1), ri(4 * s), col); R.disco(X(-2), Y(-2), ri(3 * s), H('#7a6a62'));
  for (const [u, v] of [[7, 0], [8, 1], [7, 2], [8, -1], [9, 1]]) R.pset(X(u), Y(v), H('#f08aa0')); R.pset(X(5), Y(-1), K);
  for (const xx of [-3, 2]) { R.linea(X(xx), Y(5), X(xx + 3), Y(7), H('#f0c0b0')); R.linea(X(xx + 1), Y(5), X(xx + 4), Y(6), H('#f0c0b0')); } };
const l4 = (t) => {
  capa('l4', () => {
    // la pared de tablas con la luz de la ventana
    tablas(0, 0, 319, 128, PINO, (x, y) => 2.6 + (x > 160 && x < 290 ? 0.5 : 0) - y * 0.004, 8, 3);
    for (let y = 0; y < 48; y++) for (let x = 279; x < 320; x++) R.pset(x, y, rampa(PINO, 3.0 + (y - 48) * -0.004 + (hh(x >> 3, y >> 3, 3) - 0.5) * 0.15, x, y));
    // la ventana (marco, cristales y el pinar de fuera)
    R.rect(208, 24, 276, 96, K); R.rect(210, 26, 274, 94, H('#6a4428'));
    for (let y = 30; y < 91; y++) for (let x = 214; x < 271; x++) { if (x === 241 || x === 242 || y === 60) continue; let c = rampa(RAM('#8ac0e8', '#a8d4f0', '#d0ecf8'), 2.2 - (y - 30) * 0.03 + (hh(x >> 2, y >> 2, 5) - 0.5) * 0.4, x, y);
      const tr = [222, 236, 256, 266].some((tx) => Math.abs(x - tx - Math.sin(y * 0.05) * 0.5) < 1.6); if (tr && y > 44) c = H('#5a3a2a'); if (y < 50 && Math.sin(x * 0.4) + Math.sin(y * 0.7 + x * 0.1) > 0.6) c = H('#3a6a3a'); if (y > 80) c = rampa(RAM('#5a7a3a', '#7a9a4a', '#9ab85a'), 1.6 + (hh(x, y, 2) - 0.5), x, y); R.pset(x, y, c); }
    R.rect(206, 96, 278, 100, K); R.rect(207, 96, 277, 98, H('#8a5a34'));
    // la luz que entra en diagonal por la pared
    for (let y = 100; y < 128; y++) for (let x = 0; x < 320; x++) { const u = x + (y - 100) * 1.2; if (u > 150 && u < 210 && (x + y) % 2) tin(x, y, H('#fff0c8'), 0.18); }
    // los estantes con tarros de lombrices y tierra, libros y una maceta
    for (const ys of [50, 82]) { R.rect(14, ys, 96, ys + 3, K); R.rect(15, ys, 95, ys + 2, H('#9a6a3a')); R.linea(15, ys, 95, ys, H('#c8945a')); R.linea(22, ys + 4, 26, ys + 9, K); R.linea(88, ys + 4, 84, ys + 9, K); }
    for (let k = 0; k < 4; k++) { const x = 18 + k * 13, y = 49; R.rect(x, y - 12, x + 9, y, K); R.rect(x + 1, y - 11, x + 8, y - 1, H('#c8dce0')); R.rect(x + 1, y - 7, x + 8, y - 1, H('#5a3a24')); R.pset(x + 3, y - 5, H('#f0a0aa')); R.pset(x + 4, y - 5, H('#f0a0aa')); R.pset(x + 6, y - 3, H('#f0a0aa')); R.rect(x, y - 14, x + 9, y - 12, H('#8a8a92')); }
    for (let k = 0; k < 9; k++) { const x = 18 + k * 5, hgt = 12 + (k % 3) * 2; R.rect(x, 81 - hgt, x + 4, 81, K); R.rect(x + 1, 82 - hgt, x + 3, 80, [H('#a83a2a'), H('#3a5a8a'), H('#c8a040'), H('#3a7a4a'), H('#6a3a6a')][k % 5]); R.pset(x + 2, 84 - hgt, H('#f4ecd8')); }
    R.rect(70, 72, 82, 81, K); R.rect(71, 73, 81, 80, H('#b85a3a')); for (let k = 0; k < 6; k++) R.linea(76, 72, 72 + k * 2, 62 + (k % 2) * 3, H('#4a8a3a'));
    // la lámina del topo (sin letras: el topo, sus túneles y una flecha) y el calendario
    R.rect(108, 22, 152, 70, K); R.rect(109, 23, 151, 69, H('#f4ecd8')); R.disco(110, 23, 1, H('#c83a2a')); topoDib(126, 40, 1.4, 1);
    R.linea(114, 58, 146, 58, H('#8a6a48')); R.linea(130, 58, 130, 66, H('#8a6a48')); R.linea(130, 66, 144, 66, H('#8a6a48')); for (let k = 0; k < 3; k++) R.linea(140 + k * 3, 50 - k, 143 + k * 3, 47 - k, H('#c83a2a'));
    // la lámpara de techo
    R.linea(190, 0, 190, 16, K); R.poligono([[182, 24], [198, 24], [194, 16], [186, 16]], K); R.poligono([[183, 23], [197, 23], [193, 17], [187, 17]], H('#3a6a5a')); R.disco(190, 25, 2, H('#fff4c0'));
    // el suelo de tablas en perspectiva
    for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const u = (x - 160) / (y - 110), f = Math.floor(u * 6 + 50), lx = (u * 6 + 50) % 1; let v = 2.2 + (y - 150) * 0.03 + (hh(f, y >> 2, 4) - 0.5) * 0.5; if (lx < 0.06) v -= 1; R.pset(x, y, rampa(PINO, v, x, y)); }
    for (let y = 128; y < 150; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(PINO, 1.4 + (hh(x >> 1, y, 8) - 0.5) * 0.4 + (y < 130 ? -0.8 : 0), x, y));
  });
  // el calendario: la hoja de 2007 se arranca y deja la de 2008
  const cy0 = 30; R.rect(160, cy0, 194, cy0 + 34, K); R.rect(161, cy0 + 1, 193, cy0 + 33, H('#f8f4ea')); R.rect(161, cy0 + 1, 193, cy0 + 9, H('#c83a2a'));
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) R.rect(164 + i * 5, cy0 + 13 + j * 5, 166 + i * 5, cy0 + 14 + j * 5, (i + j * 6) === 9 && t > ⟨15.28⟩ ? H('#c83a2a') : H('#a8a8b0'));
  const caida = tramo(t, ⟨15.28⟩, ⟨15.9⟩);
  R.numero(t > ⟨15.28⟩ ? '2008' : '2007', 177, cy0 + 8, { centro: true, color: H('#fff4e8'), sombra: false });
  if (caida < 1) { const yy = ri(cy0 + caida * 120), xx = ri(160 + Math.sin(caida * 9) * 10 * caida); R.rect(xx, yy, xx + 34, yy + 34, K); R.rect(xx + 1, yy + 1, xx + 33, yy + 33, H('#efe8d8')); R.rect(xx + 1, yy + 1, xx + 33, yy + 9, H('#a83a2a')); R.numero('2007', xx + 17, yy + 8, { centro: true, color: H('#fff4e8'), sombra: false }); }
  R.disco(177, cy0 - 1, 2, K); R.pset(177, cy0 - 1, H('#c8c8d0'));
  // un pájaro carpintero que cruza la ventana y las ramas que se mecen fuera
  R.recorte([214, 30, 270, 90]); const pu = ((t - 15) * 0.25) % 1; pajaro(214 + pu * 70, 44 + Math.sin(t * 3) * 3, t, H('#2a2a2a')); for (let k = 0; k < 4; k++) R.disco(220 + k * 15 + ri(Math.sin(t * 1.3 + k) * 1.5), 34 + (k % 2) * 4, 4, H('#2a5a2a')); R.recorte(null);
  // la ayudante, detrás del banco a la izquierda: llega, mira por el microscopio (gira el mando) y en «found out why» se
  // vuelve hacia el biólogo, sorprendida
  const yw = ent(t, ⟨15.3⟩, ⟨16.4⟩), yx = ri(lerp(-18, 36, yw)), yv = t > ⟨18.3⟩;
  R.actor(EL.cientifico, yx, 134, t, { dir: yv ? 1 : -1, anda: yw > 0 && yw < 1, sostiene: yw >= 1 && !yv ? [32, ri(113 + Math.sin(t * 3) * 1)] : undefined, sorpresa: yv && t < ⟨18.9⟩, sonrisa: t > ⟨18.9⟩, pal: { H: H('#5a3420'), h: H('#3a2014') } });
  // el biólogo, detrás del banco (asoman cabeza y hombros): llega con el geófono, lo clava en el terrario, va al portátil
  // y en «found out why» levanta el dedo
  const lw = ent(t, ⟨15.2⟩, ⟨15.6⟩), clava = ent(t, ⟨15.6⟩, ⟨16.2⟩), vw = ent(t, ⟨16.5⟩, ⟨17.2⟩), eureka = t > ⟨18.18⟩;
  const bx = ri(lerp(lerp(156, 128, lw), 180, vw)), bdir = vw > 0 ? 1 : -1;
  const b = R.actor(EL.cientifico, bx, 134, t, { dir: bdir, anda: (lw > 0 && lw < 1) || (vw > 0 && vw < 1), sostiene: t < ⟨16.2⟩ ? [ri(lerp(130, 124, clava)), ri(lerp(108, 104, clava))] : undefined, dedo: eureka, sonrisa: eureka, habla: t > ⟨17.3⟩ && t < ⟨18.1⟩ ? habla(t) : 0 });
  if (t < ⟨16.2⟩) { const [mx, my] = b.mano; R.linea(mx, my, mx - 1, my + 8, K); R.linea(mx + 1, my, mx, my + 8, H('#c8c8d0')); R.disco(mx, my - 1, 2, H('#3a3a44')); }
  // el banco (por delante del biólogo): tablero, frente con cajones y tiradores
  R.rect(14, 128, 306, 131, K); for (let x = 15; x < 306; x++) { R.pset(x, 129, BANCO[4]); R.pset(x, 130, BANCO[3]); }
  for (let y = 132; y < 160; y++) for (let x = 18; x < 302; x++) { const cj = Math.floor((x - 18) / 71), lx = (x - 18) % 71; let v = 2.2 + (hh(x >> 2, y, 6) - 0.5) * 0.5 + (Math.sin(x * 0.2 + y * 0.05) > 0.9 ? -0.6 : 0); if (lx < 2 || y === 132) v = 0.4; if (y > 157) v = 0.8; R.pset(x, y, rampa(BANCO, v, x, y)); if (lx === 35 && y > 142 && y < 146) R.pset(x, y, H('#e8c060')); }
  for (let y = 160; y < 166; y++) for (let x = 20; x < 300; x++) tin(x, y, K, 0.3 * (1 - (y - 160) / 6));
  // sobre el banco: el microscopio, el terrario con sus galerías y lombrices, el amplificador, el portátil y la taza
  R.rect(24, 112, 30, 128, K); R.rect(25, 113, 29, 127, H('#d8d8e0')); R.linea(26, 104, 34, 118, K); R.linea(27, 104, 35, 118, H('#3a3a44')); R.rect(20, 124, 38, 128, K); R.rect(21, 125, 37, 127, H('#2a2a34'));
  const TX0 = 52, TX1 = 128, TY0 = 98, TY1 = 128; R.rect(TX0 - 1, TY0 - 1, TX1 + 1, TY1, K);
  for (let y = TY0; y < TY1; y++) for (let x = TX0; x <= TX1; x++) { const sup = 108 + Math.sin(x * 0.2) * 1.5; let c; if (y < sup) c = H('#d8e8ec'); else { const gal = Math.abs(Math.sin(x * 0.08 + 1) * 6 + 116 - y) < 1.4 || Math.abs(x - 90 - Math.sin(y * 0.3) * 2) < 1.2 && y > 112; c = gal ? H('#8a6040') : rampa(RAM('#2a1a10', '#4a3020', '#6a4a30', '#8a6440'), 2 - (y - sup) * 0.05 + (hh(x, y, 4) - 0.5) * 0.9, x, y); } R.pset(x, y, c); }
  for (let k = 0; k < 4; k++) { const x = 60 + k * 18 + Math.sin(t * 0.8 + k) * 4, y = 116 + Math.sin(x * 0.08 + 1) * 6 - 116 + 116; lombriz(ri(x), ri(Math.sin(ri(x) * 0.08 + 1) * 6 + 116), t, 6, k, k % 2 ? 1 : -1, 5); }
  for (let y = TY0; y < TY1; y += 1) { tin(TX0 + 4 + (y - TY0) * 0.3, y, H('#ffffff'), 0.35); tin(TX0 + 7 + (y - TY0) * 0.3, y, H('#ffffff'), 0.2); }
  if (t > ⟨16.2⟩) { R.linea(124, 104, 124, 112, K); R.disco(124, 103, 2, H('#3a3a44')); R.linea(125, 102, 146, 94, H('#1a1a1a')); R.linea(146, 94, 206, 104, H('#1a1a1a')); }
  R.rect(196, 112, 212, 128, K); R.rect(197, 113, 211, 127, H('#3a3a44')); for (let k = 0; k < 3; k++) { R.disco(201 + k * 4, 118, 1, H('#c8c8d0')); } R.pset(201, 124, Math.sin(t * 6) > 0 ? H('#5aff5a') : H('#1a6a1a'));
  // el portátil: la pantalla con la onda (desde que clava el geófono) y el topo en «found out why»
  R.poligono([[220, 128], [262, 128], [266, 131], [216, 131]], K); R.poligono([[221, 128], [261, 128], [264, 130], [218, 130]], H('#9a9aa4'));
  R.rect(222, 102, 260, 127, K); R.rect(224, 104, 258, 125, H('#0a1a14'));
  if (t > ⟨16.2⟩) { let py = 114; for (let x = 225; x < 257; x++) { const f = x + t * 40, y = 114 + ri(Math.sin(f * 0.5) * 3 * (0.4 + 0.6 * Math.abs(Math.sin(f * 0.07))) + (hh(ri(f), 1, 3) - 0.5) * 2); R.linea(x - 1, py, x, y, H('#5aff8a')); py = y; } }
  if (eureka) { R.rect(244, 105, 257, 113, H('#1a3a2a')); topoDib(250, 109, 0.6, 1, H('#c8c0b8')); }
  R.rect(276, 116, 286, 128, K); R.rect(277, 117, 285, 127, H('#e8e4dc')); R.rect(286, 119, 289, 124, K); for (let k = 0; k < 3; k++) tin(280 + Math.sin(t * 2 + k) * 2, 112 - k * 3 - ((t * 6) % 3), H('#ffffff'), 0.4);
  if (eureka) icono('!', bx + 7, 98, t, ⟨18.18⟩, H('#ffe890'), 2);
  motasLuz(t, 150, 290, 30, 128, 14, H('#fff4d0'), 6);
};
// ── L5 · LA MESA DE ATOM (estudio mesa, a color): un terrario de cristal con las galerías y las lombrices, y un topo de
// juguete de cuerda encima. Atom le da cuerda; en «mole digging» el topo tiembla y escarba (tierra que salta, ondas en
// la tierra); en «main enemies» las lombrices se asustan («!») y huyen hacia arriba ──
const l5 = (t) => {
  const g = T.estudio(R, t, { encuadre: 'estudio', camara: 'mesa' });
  const X0 = 112, X1 = 200, Y0 = 96, Y1 = 146, SUP = 112, cava = ent(t, ⟨21.46⟩, ⟨22.4⟩), huye = ent(t, ⟨22.62⟩, ⟨23.8⟩);
  // el terrario: la base de madera, el cristal, la tierra en capas con raíces y piedras
  R.rect(X0 - 3, Y1 - 2, X1 + 3, Y1 + 2, K); R.rect(X0 - 2, Y1 - 1, X1 + 2, Y1 + 1, H('#8a5a34'));
  R.rect(X0 - 1, Y0 - 1, X1 + 1, Y1 - 2, K);
  for (let y = Y0; y < Y1 - 2; y++) for (let x = X0; x <= X1; x++) { const sup = SUP + Math.sin(x * 0.15) * 1.5 + (Math.abs(x - 176) < 10 ? -cava * 4 * Math.cos((x - 176) / 10 * 1.57) : 0); let c;
    if (y < sup) c = mez(H('#d0e4ec'), H('#ffffff'), (x + y) % 9 === 0 ? 0.6 : 0.1); else { const capa2 = (y - SUP) < 10 ? 3 : (y - SUP) < 22 ? 2 : 1, gal = Math.abs(Math.sin(x * 0.07) * 7 + 128 - y) < 1.5 || (Math.abs(x - 140 - Math.sin(y * 0.3) * 2) < 1.3 && y > 116);
      c = gal ? H('#9a7050') : rampa(RAM('#2a1a10', '#4a3020', '#6a4a30', '#8a6440'), capa2 - 0.6 + (hh(x, y, 4) - 0.5) * 0.9, x, y); if (!gal && hh(x >> 1, y >> 1, 9) < 0.04) c = H('#a89a8a'); if (!gal && Math.abs(Math.sin(x * 0.5 + y * 0.2)) < 0.04 && y > 124) c = H('#c8a878'); }
    // las ondas de la vibración en la tierra (desde el topo)
    if (cava > 0 && y >= sup) { const d = Math.hypot(x - 176, (y - SUP) * 1.6), on = (d - t * 40) % 14; if (on < 1.2 && on > -1.2 && d < 70) c = mez(c, H('#ffe8b0'), 0.45 * (1 - d / 70)); }
    R.pset(x, y, c); }
  // las lombrices: en las galerías y, cuando huyen, arriba, asomando
  for (let k = 0; k < 6; k++) { const bx = X0 + 10 + k * 14, by0 = Math.sin((bx) * 0.07) * 7 + 128, yy = lerp(by0, SUP + 2, huye * (0.6 + 0.4 * hh(k, 1, 3))), vel = 5 + huye * 14;
    if (huye > 0.7 && k % 2 === 0) lombrizV(bx, ri(SUP + Math.sin(bx * 0.15) * 1.5), t, ri((huye - 0.7) / 0.3 * 9), k); else lombriz(bx + ri(Math.sin(t * 0.7 + k) * 3), ri(yy), t, 7, k, k % 2 ? 1 : -1, vel); }
  // el cristal: brillos en diagonal y su marco
  for (let y = Y0; y < Y1 - 2; y++) { tin(X0 + 6 + (y - Y0) * 0.35, y, H('#ffffff'), 0.4); tin(X0 + 9 + (y - Y0) * 0.35, y, H('#ffffff'), 0.25); tin(X1 - 14 + (y - Y0) * 0.2, y, H('#ffffff'), 0.2); }
  R.linea(X0 - 1, Y0 - 1, X1 + 1, Y0 - 1, H('#e8f4f8'));
  // el topo de juguete encima de la tierra, con su llave que gira; escarba en «mole digging»
  const tb = cava > 0 && cava < 1 ? ri(Math.sin(t * 60)) : 0, ty = ri(SUP - 6 + cava * 5);
  R.recorte([0, 0, 319, ri(SUP + 2 + cava * 2)]); topoDib(176 + tb, ty, 1.2, -1, H('#6a5a52')); R.recorte(null);
  const llave = t * (t > ⟨19.5⟩ && t < ⟨20.5⟩ ? 14 : cava > 0 && cava < 1 ? 9 : 1.5); { const kx = 178, ky = ty - 8; R.linea(kx, ky + 2, kx, ky - 1, K); const w = ri(Math.cos(llave) * 4); R.rect(kx - Math.abs(w), ky - 4, kx + Math.abs(w), ky - 2, K); if (Math.abs(w) > 0) R.rect(kx - Math.abs(w) + 1, ky - 3, kx + Math.abs(w) - 1, ky - 3, H('#e8c060')); }
  if (cava > 0 && cava < 1) for (let k = 0; k < 10; k++) { const u = (t * 2.5 + k * 0.1) % 1, a = -1.57 + (hh(k, 2, 4) - 0.5) * 2.4; R.pset(ri(176 + Math.cos(a) * u * 18), ri(SUP - 2 + Math.sin(a) * u * 14 + u * u * 16), H('#5a3a24')); }
  if (huye > 0) icono('!', 150, 92, t, ⟨22.62⟩, H('#ff8aa0'), 2);
  // Atom: le da cuerda, se aparta, señala y se asusta
  const ap = ent(t, ⟨20.4⟩, ⟨21.0⟩), ax = ri(lerp(214, 236, ap));
  AT.atom(R, ax, 152, t, { s: 2, dir: -1, pose: t < ⟨20.4⟩ ? 'sostiene' : ap < 1 ? 'camina' : t > ⟨22.62⟩ ? 'brazos' : 'senala', cara: t > ⟨22.62⟩ ? 'sorpresa' : 'sonrisa', habla: habla(t) });
};
'''

LOMB3 = r'''
// ── L6 · GAG: ARRAKIS Y FLORIDA EN UNA FOTO PARTIDA (fondo local): a la izquierda las dunas con las dos lunas, a la derecha
// el pinar; Atom en la costura con su mazo y su estaca. «So they flee upward»: asoman lombrices en el pinar; en
// «Arrakis» la arena se abomba a lo lejos; en «Florida» reptan lombrices; en «a beat in the ground» da el mazazo grande
// y en «brings out» le sale una AVALANCHA de lombrices alrededor de los zapatos; da un salto; en «hiding» asoman un ratón
// canguro en la arena y un topo en el pinar ──
const costura = (y) => 160 + Math.sin(y * 0.21) * 3 + (hh(1, y >> 1, 7) - 0.5) * 3;
const l6 = (t) => {
  capa('l6', () => {
    // ARRAKIS (todo el cuadro; luego el pinar pinta su mitad)
    cieloT(0, 120, RAM('#7a5a8a', '#b07a8a', '#d89a88', '#ecbc94', '#f8d8a8'), [70, 60, 60, 1]);
    luna(64, 52, 15); luna(124, 40, 5, RAM('#8a5a4a', '#b07a62', '#d09a7a', '#e8b890'));
    dunasF([[110, 4, 0.03, 0.08, 0.6, DUN1, false], [124, 6, 0.022, 0.061, 1.9, DUN2, true], [146, 8, 0.016, 0.05, 3.7, DUN3, true]], 1);
    // FLORIDA (la mitad derecha): cielo, pinar lejano, troncos con su corteza, copas, palmitos y el suelo de agujas
    for (let y = 0; y < 180; y++) { const xs = ri(costura(y)); for (let x = xs; x < 320; x++) {
      let c; if (y < 124) { c = rampa(RAM('#5a9ad8', '#7ab4e8', '#a0ccf0', '#cce4f8'), (y / 124) * 3 + (hh(x >> 3, y >> 2, 3) - 0.5) * 0.35, x, y); if (y > 104 + Math.sin(x * 0.07) * 3) c = rampa(RAM('#6a8a8a', '#7a9a98', '#8aaaa8'), 1 + (hh(x >> 1, y, 3) - 0.5) + (y - 104) * 0.05, x, y); }
      else c = rampa(RAM('#5a4a3a', '#7a644c', '#9a8060', '#b89c78', '#d4b894'), 2.4 + (hh(x >> 1, y, 5) - 0.5) * 0.8 + (Math.sin(x * 0.9 + y * 1.7) > 0.85 ? -1 : 0) + (Math.sin(x * 1.3 - y * 2.1) > 0.9 ? 1 : 0), x, y);
      R.pset(x, y, c); } }
    for (let k = 0; k < 16; k++) { const px = 168 + k * 10 + ri(hh(k, 1, 8) * 6), py = 104 + ri(hh(k, 2, 8) * 4); R.linea(px, py, px, py - 16, H('#5a6a66')); for (const [dx, dy, r] of [[0, -19, 3], [-2, -16, 2], [2, -15, 2]]) { R.disco(px + dx, py + dy, r, H('#4a6a60')); R.pset(px + dx - 1, py + dy - 1, H('#6a8a7a')); } }
    for (const [tx, w, y0] of [[196, 2, 20], [228, 4, 0], [266, 3, 40], [306, 5, 50], [182, 2, 30], [250, 2, 26]]) { for (let y = y0 + 12; y < 136 + w * 2; y++) for (let x = tx - w; x <= tx + w; x++) { if (x < costura(y)) continue; const u = (x - tx + w) / (2 * w + 1); R.pset(x, y, x === tx - w || x === tx + w ? K : rampa(RAM('#3a2418', '#5a3a26', '#7a5034', '#9a6a44'), 2.6 - u * 1.6 + ((y + x * 3) % 7 === 0 ? -0.8 : 0), x, y)); } }
    for (const [cx, cy, r] of [[196, 26, 9], [228, 14, 13], [266, 50, 10], [306, 60, 12], [182, 36, 7], [250, 30, 8]]) for (let k = 0; k < 7; k++) { const x = cx + Math.cos(k * 0.9) * r * 0.8, y = cy + Math.sin(k * 1.7) * r * 0.35; if (x > costura(ri(y))) { R.disco(ri(x), ri(y), ri(r * 0.45) + 1, K); } }
    for (const [cx, cy, r] of [[196, 26, 9], [228, 14, 13], [266, 50, 10], [306, 60, 12], [182, 36, 7], [250, 30, 8]]) for (let k = 0; k < 7; k++) { const x = cx + Math.cos(k * 0.9) * r * 0.8, y = cy + Math.sin(k * 1.7) * r * 0.35; if (x > costura(ri(y))) { R.disco(ri(x), ri(y), ri(r * 0.45), H('#2e5a2e')); R.disco(ri(x) - 1, ri(y) - 1, ri(r * 0.3), H('#4a7e3a')); R.pset(ri(x) - 2, ri(y) - 2, H('#7aae5a')); } }
    for (const [cx, cy, r] of [[196, 26, 9], [228, 14, 13], [266, 50, 10], [306, 60, 12], [182, 36, 7], [250, 30, 8]]) for (let k = 0; k < 16; k++) { const a = k * 2.4, x = cx + Math.cos(a) * r * 1.1, y = cy + Math.sin(a) * r * 0.45; if (x > costura(ri(y)) + 2) for (let q = 0; q < 4; q++) R.pset(ri(x + Math.cos(a + q) * 3), ri(y + Math.sin(a + q) * 2), q < 2 ? H('#6aa04a') : H('#1e3e1e')); }
    R.poligono([[214, 158], [268, 152], [270, 158], [216, 163]], K); R.poligono([[215, 158], [267, 153], [268, 157], [216, 161]], (x, y) => rampa(RAM('#3a2418', '#5a3a26', '#7a5034', '#9a6a44'), 2 + (y - 153) * -0.3 + ((x * 3) % 11 === 0 ? -0.8 : 0), x, y)); R.disco(268, 155, 3, H('#c89a68')); R.disco(268, 155, 1, H('#8a5a34'));
    for (let k = 0; k < 22; k++) { const gx = 176 + ri(hh(k, 4, 2) * 140), gy = 140 + ri(hh(k, 5, 2) * 36); if (gx < costura(gy) + 3) continue; for (let q = -2; q <= 2; q++) R.linea(gx, gy, gx + q * 2, gy - 4 - (q === 0 ? 2 : 0), q % 2 ? H('#6a8a3a') : H('#8aa84a')); }
    for (const [px, py] of [[204, 150], [292, 146], [258, 160], [312, 166], [236, 176]]) for (let k = 0; k < 7; k++) { const a = -2.9 + k * 0.42; R.linea(px, py, ri(px + Math.cos(a) * 11), ri(py + Math.sin(a) * 8), k % 2 ? H('#4a7a3a') : H('#6a9a4a')); }
    for (const [px, py] of [[222, 170], [300, 172], [244, 140]]) { R.disco(px, py, 2, K); R.pset(px, py, H('#8a5a30')); R.pset(px - 1, py - 1, H('#b07a40')); }
    pena(30, 152, 18, 9, RAM('#3a2a28', '#5a3e34', '#7a5644', '#9a7258', '#ba9070'), 3); pena(112, 140, 10, 6, RAM('#3a2a28', '#5a3e34', '#7a5644', '#9a7258', '#ba9070'), 5); pena(96, 172, 8, 4, RAM('#3a2a28', '#5a3e34', '#7a5644', '#9a7258', '#ba9070'), 7);
    for (let k = 0; k < 7; k++) { const x = 20 + k * 16, y = 162 + (k % 2) * 4; R.pset(x, y, H('#a8704a')); R.pset(x + 1, y, H('#a8704a')); }
    // la costura: un borde de papel rasgado con su sombra
    for (let y = 0; y < 180; y++) { const xs = ri(costura(y)); R.pset(xs, y, H('#fff8e8')); R.pset(xs + 1, y, H('#e8dcc8')); tin(xs + 2, y, K, 0.35); tin(xs + 3, y, K, 0.15); } });
  // la vida: nubes y pájaros en el pinar; velos y arena que vuela en las dunas
  nubes(t, [170, 48, 319, 96], [H('#ffffff'), H('#e4eef8'), H('#b8c8dc')], [[200, 62, 34, 3.1], [60, 76, 26, 5.2], [280, 86, 40, 1.8]]);
  pajaro(240 + ((t * 9) % 80), 60 + Math.sin(t) * 4, t, H('#2a2a3a')); pajaro(262 + ((t * 9) % 80), 66, t, H('#2a2a3a'), 2);
  R.recorte([0, 16, 156, 179]); velos(t, 60, 104, H('#ffe8c8'), 0.9, 6, 3); arenaVuela(t, [[124, 6, 0.022, 0.061, 1.9], [146, 8, 0.016, 0.05, 3.7]], 14, H('#fff0c8'), -1, 4); R.recorte(null);
  // en «Arrakis», la arena se abomba lejos y corre
  const lo = tramo(t, ⟨26.1⟩, ⟨28.6⟩); if (lo > 0 && lo < 1) { const lx = ri(lerp(10, 120, lo)), al = Math.sin(lo * Math.PI) * 5; for (let x = -18; x <= 18; x++) { const hgt = ri(al * Math.cos(x / 18 * 1.57)); for (let y = 0; y < hgt; y++) R.pset(lx + x, 120 - y, x < 0 ? H('#f0c080') : H('#b88050')); }
    for (let k = 0; k < 8; k++) tin(lx - 20 - k * 3 + Math.sin(t * 5 + k) * 2, 119 - (k % 3), H('#ffe0b0'), 0.6); }
  // Atom con su mazo y su estaca
  const GL = [⟨24.45⟩, ⟨25.0⟩, ⟨25.55⟩, ⟨27.72⟩], fuera = t > ⟨28.68⟩, salta = t > ⟨29.3⟩ && t < ⟨30.0⟩ ? Math.sin((t - ⟨29.3⟩) / 0.7 * Math.PI) * 10 : 0;
  let fase = 0; if (!fuera) { const prox = GL.find((h) => t < h + 0.22); if (prox !== undefined) { const d = t - prox, sub = prox === GL[3] ? 0.5 : 0.25; fase = d < 0 ? Math.max(0, 1 + d / sub) : Math.max(0, 1 - d / 0.22); } }
  const a = AT.atom(R, 150, 172 - ri(salta), t, { s: 2, dir: 1, pose: fuera ? (t > ⟨29.3⟩ ? 'brazos' : 'quieto') : 'sostiene', cara: fuera && t < ⟨30.3⟩ ? 'sorpresa' : t > ⟨30.3⟩ ? 'sonrisa' : 'normal', habla: t < ⟨28.6⟩ ? habla(t) : 0 });
  const hundida = Math.min(4, GL.filter((h) => t > h).length) * 1.5, SX = 188, ST = ri(150 + hundida), AI = Math.atan2(ST - 4 - a.mano[1], SX - a.mano[0]), ML = Math.hypot(ST - 4 - a.mano[1], SX - a.mano[0]);
  R.rect(SX - 4, ST - 1, SX + 4, 173, K); for (let y = ST; y < 173; y++) for (let x = SX - 3; x <= SX + 3; x++) R.pset(x, y, rampa(MAD, 2.8 - (x - SX + 3) * 0.35 + ((y * 3 + x) % 7 === 0 ? -0.8 : 0) + (y - ST < 2 ? 1 : 0), x, y)); R.linea(SX - 3, ST, SX + 3, ST, MAD[4]);
  for (let x = SX - 9; x <= SX + 9; x++) { tin(x, 173, K, 0.45); if (Math.abs(x - SX) > 4 && Math.abs(x - SX) < 9) R.pset(x, 172 - (Math.abs(x - SX) < 7 ? 1 : 0), H('#8a6a44')); }
  if (!fuera) { const [mx, my] = a.mano; mazo(mx, my, lerp(-2.2, AI, fase), ML, 1.5); }
  else mazo(212, 170, 0.1, 14, 1.5);
  for (const h of GL) if (t > h && t < h + 0.35) { const k = (t - h) / 0.35, big = h === GL[3] ? 2 : 1; for (let i = 0; i < 3; i++) { const r = (6 + k * 26 * big) + i * 4; for (let an = 0; an < 6.28; an += 0.12) if (Math.sin(an) > 0) tin(SX + Math.cos(an) * r, 172 + Math.sin(an) * r * 0.22, H('#fff0c8'), 0.6 * (1 - k)); } if (k < 0.5) for (let q = 0; q < 6; q++) R.pset(ri(SX - 8 + q * 3 + Math.cos(q) * k * 10), ri(ST - 3 - Math.sin(q * 1.7) * k * 8), H('#fff4c0')); }
  // «flee upward» y «Florida»: lombrices que asoman en el pinar
  for (let k = 0; k < 4; k++) { const e = ent(t, ⟨24.3⟩ + k * 0.35 + (k > 1 ? 2.4 : 0), ⟨24.9⟩ + k * 0.35 + (k > 1 ? 2.4 : 0)); if (e > 0) lombrizV(232 + k * 22, 170 - (k % 2) * 6, t, ri(e * 9), k); }
  // la AVALANCHA alrededor de los zapatos
  const av = tramo(t, ⟨28.68⟩, ⟨29.6⟩); if (av > 0) for (let k = 0; k < 40; k++) { const s0 = hh(k, 1, 12) * 0.6, e = cl1((av - s0 * 0.5) / 0.4); if (e <= 0) continue; const an = hh(k, 2, 12) * 6.283, r = 10 + hh(k, 3, 12) * 34, x = 160 + Math.cos(an) * r, y = 172 + Math.sin(an) * r * 0.2;
    if (e < 1 || k % 3 === 0) lombrizV(ri(x), ri(y), t, ri(4 + e * 8), k); else lombriz(ri(x + Math.cos(an) * (t - ⟨29.4⟩) * 6), ri(y), t, 8, k, Math.cos(an) > 0 ? 1 : -1, 9); }
  // «hiding»: el ratón canguro sale de la arena y un topo asoma en el pinar
  const sa = ent(t, ⟨29.6⟩, ⟨30.1⟩); if (sa > 0) { raton(70, 168 + ri((1 - sa) * 8), t, 1, 0); R.recorte([0, 0, 319, 168]); topoDib(286, 172 - ri(sa * 7), 1.2, -1); R.recorte(null); icono('?', 286, 150, t, ⟨29.82⟩, H('#fff4c0'), 1); }
};
'''

LOMB_RODAR = r'''
const efectos = [[⟨0.5⟩, 'pop'], [⟨4.6⟩, 'pop'], [⟨5.9⟩, 'pasos'], [⟨8.55⟩, 'toc'], [⟨9.0⟩, 'toc'], [⟨9.45⟩, 'toc'], [⟨10.5⟩, 'zumbido'], [⟨13.5⟩, 'pop'], [⟨15.3⟩, 'papel'],
  [⟨16.25⟩, 'bip'], [⟨18.2⟩, 'brillo'], [⟨19.6⟩, 'tic'], [⟨21.5⟩, 'maquina'], [⟨22.65⟩, 'pop'], [⟨24.45⟩, 'toc'], [⟨25.55⟩, 'toc'], [⟨27.72⟩, 'golpecito'], [⟨28.7⟩, 'avalancha'], [⟨29.35⟩, 'boing'], [⟨29.85⟩, 'pop']];
T.rodar(E, R, [[0, l1], [⟨5.72⟩, l2], [⟨10.28⟩, l3], [⟨15.18⟩, l4], [⟨19.34⟩, l5], [⟨24.10⟩, l6]], { efectos, año: 0 });
'''


def _fremen():
    """El último plano de dr-fremen (f8, del módulo del grupo de dr-fremen, escenas3.py): su COMUN y su FREMEN se meten
    en una función aparte (sus nombres no chocan con los nuestros), con sus instantes en segundos de dr-fremen, y se
    pinta en su último fotograma. Si su módulo aún no lo tiene, el provisional."""
    import importlib.util
    ruta = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'escenas3.py')
    try:
        spec = importlib.util.spec_from_file_location('_escenas3_s4', ruta)
        m3 = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(m3)
        comun, fremen = m3.COMUN, m3.FREMEN
        corte = fremen.rfind('const efectos')
        if 'const f8 = ' not in fremen or corte < 0:
            return FREMEN_PROV
        cuerpo = _literal(comun + fremen[:corte])
        dur = _MARCAS['dr-fremen']['duracion']
        return ('const TFR = %.3f;   // el último fotograma de dr-fremen\n' % (dur - 0.03)
                + 'const fremenUltimo = (() => {\n' + cuerpo + '\nreturn f8;\n})();\n')
    except Exception as e:   # noqa: BLE001 (el módulo de otro grupo puede estar a medias)
        print('dr-lombrices: el último plano de dr-fremen, provisional (%s)' % e)
        return FREMEN_PROV


E['dr-lombrices'] = ('Fíjate: las lombrices de Florida', '''// DR-LOMBRICES (frase 16, PAUSA «fíjate»), sin cartela, año 0. Seis planos; cortan en la palabra de la voz inglesa:
// 1 · «And notice this» (el último plano de dr-fremen, congelado en gris azulado): Atom entra al doble y señala; en
//   «real worms» una lombriz rosa (a color) asoma junto a su zapato.
// 2 · «In the woods around Sopchoppy» (pausas pinos general): entra el cazador (al doble, como lo que nombra la pausa)
//   con el mazo al hombro; en «drive a wooden stake» la hinca a tres mazazos; en «ground» deja el mazo y coge la barra
//   de hierro; Atom señala el pinar y se sobresalta con los golpes; al fondo otro cazador frota su estaca.
// 3 · «and rub it with an iron bar» (pausas pinos suelo): el cazador, al doble y un paso detrás de la estaca, apoya la
//   barra en la punta a la altura de la cintura y la frota de lado a lado; el suelo tiembla; en «hundreds of
//   earthworms» suben por las galerías, él se sorprende y en «surface» sonríe mientras salen a la arena.
// 4 · «and in 2008 a biologist» (fondo local: el laboratorio de campo): cae la hoja del calendario y queda «2008»; el
//   biólogo llega con el geófono, lo clava en el terrario y va al portátil; la ayudante mira por el microscopio; la
//   pantalla dibuja la onda y en «found out why» salta el «!», sale el topo y la ayudante se vuelve sorprendida.
// 5 · «since that vibration» (estudio mesa, a color): Atom da cuerda al topo de juguete; en «mole digging» escarba y la
//   tierra tiembla; en «main enemies» las lombrices se asustan y huyen hacia arriba.
// 6 · «So they flee upward» (fondo local: GAG, Arrakis y Florida en una foto partida): Atom golpea su estaca; la arena se
//   abomba en «Arrakis»; asoman lombrices en «Florida»; en «a beat in the ground» el mazazo y en «brings out» la
//   avalancha de lombrices alrededor de sus zapatos; salta; en «hiding» asoman un ratón canguro y un topo.''',
                       _hornea('dr-lombrices', COMUN + MIS + _fremen() + LOMB + LOMB2 + LOMB3 + LOMB_RODAR))

# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# DR-VERDE (PAUSA «fíjate»: la meseta de Loess)
# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
VERDE = r'''
const TK = 25.49;   // el último fotograma de dr-kynes
const gris = (u) => { AT.pausa(R, u); vin(u); };
const LIBRO = (mx, my, abre = 0) => { R.rect(mx - 6, my - 8, mx + 6, my + 1, K); R.rect(mx - 5, my - 7, mx + 5, my, H('#2a4a8a')); R.linea(mx, my - 7, mx, my, H('#1a2a5a')); R.disco(mx + 3, my - 4, 2, H('#e8a040')); R.pset(mx + 2, my - 5, H('#ffd890'));
  if (abre > 0) { R.rect(mx - 7, my - 9, mx + 7, my - 7, K); R.rect(mx - 6, my - 9, mx + 6, my - 8, H('#f4ecd8')); } };
// ── V1 · EL ÚLTIMO PLANO DE DR-KYNES, CONGELADO (gris azulado): Atom entra por la repisa y señala el martilleador; en
// «green» saca un brote (a color) y lo planta junto a él; en «a dream from a novel» enseña el libro ──
const v1 = (t) => {
  k5(TK); const u = ent(t, 0, 0.35); gris(u);
  const w = ent(t, 0.2, ⟨1.5⟩), ax = ri(lerp(-30, 82, w)), planta = t > ⟨3.3⟩, libro = t > ⟨4.6⟩;
  const a = AT.atom(R, ax, 131, t, { s: 2, dir: 1, pose: w < 1 ? 'camina' : t < ⟨2.6⟩ ? 'senala' : t < ⟨3.3⟩ ? 'sostiene' : libro ? 'sostiene' : 'quieto', cara: planta ? 'sonrisa' : 'normal', habla: habla(t) });
  if (t > ⟨2.6⟩ && t < ⟨3.3⟩) plantita(a.mano[0], a.mano[1] + 2, t, 1.2);
  if (planta) { const cr = ent(t, ⟨3.3⟩, ⟨4.4⟩); plantita(116, 131, t, 1 + cr * 1.2); for (let k = 0; k < 6; k++) tin(113 + k, 132, H('#8a5a34'), 0.9); if (t < ⟨4.2⟩) AT.anillo(R, 116, 124, 12, 8, t, tramo(t, ⟨3.3⟩, ⟨3.8⟩)); }
  if (libro) LIBRO(a.mano[0], a.mano[1], ent(t, ⟨4.9⟩, ⟨5.3⟩));
};
// ── V2 · LA MESETA PELADA (pausas loess general, verde 0): Atom llega por el camino; en «region» señala las laderas
// peladas y los barrancos; una campesina pasa con su azada; en «stripped bare» una ráfaga de polvo cruza el valle ──
const v2 = (t) => {
  const g = T.pausas(R, t, { encuadre: 'loess', verde: 0 });
  const cw = ent(t, ⟨6.1⟩, ⟨10.8⟩), cx = ri(lerp(290, 176, cw)), c = R.actor(T.DR.campesinaDR, cx, 146, t, { dir: -1, anda: cw > 0 && cw < 1, sostiene: true });
  { const [mx, my] = c.mano; R.linea(mx, my, mx + 6, my - 12, K); R.linea(mx + 1, my, mx + 7, my - 12, H('#8a5a34')); R.rect(mx + 5, my - 15, mx + 9, my - 12, K); R.rect(mx + 6, my - 14, mx + 8, my - 13, H('#9aa0a8')); }
  const w = ent(t, ⟨6.0⟩, ⟨7.4⟩), ax = ri(lerp(-30, 96, w)), rafaga = ent(t, ⟨9.7⟩, ⟨11.0⟩);
  AT.atom(R, ax, 160, t, { s: 2, dir: 1, pose: w < 1 ? 'camina' : t > ⟨8.08⟩ && t < ⟨9.7⟩ ? 'senala' : rafaga > 0 ? 'brazos' : 'quieto', cara: rafaga > 0 ? 'sorpresa' : 'normal', habla: habla(t) });
  T.pausasDelante(R, t, { encuadre: 'loess', verde: 0 });
  if (rafaga > 0) { const f = Math.sin(rafaga * Math.PI); velos(t * 3, 70, 170, H('#e8c890'), 2.6 * f, 40, 5); velos(t * 2, 90, 160, H('#f8e0b0'), 2.2 * f, 60, 8); for (let k = 0; k < 90; k++) { const u = (t * 1.5 + hh(k, 1, 6)) % 1; tin(-20 + u * 360, 90 + hh(k, 2, 6) * 80 + Math.sin(u * 9 + k) * 4, H('#f0d8a8'), 0.7 * f); } }
};
// ── V3 · LAS TERRAZAS (pausas loess terraza): en «nineties» sale el «1990» y corre hasta el «2005»; dos campesinas
// cavan y plantan; en «building terraces» las terrazas verdean de abajo arriba y en «replanting hills» Atom planta su
// plantón y los plantones crecen ──
const v3 = (t) => {
  const vd = ent(t, ⟨13.4⟩, ⟨15.8⟩), g = T.pausas(R, t, { encuadre: 'loess', camara: 'terraza', verde: vd });
  // la que cava con la azada (sube y baja) y la que planta
  const gol = Math.max(0, Math.sin(t * 6)), c1 = R.actor(T.DR.campesinaDR, 70, 150, t, { dir: 1, sostiene: [84, ri(132 - gol * 6)] });
  { const [mx, my] = c1.mano, ex = mx + 6, ey = my + 12 - ri(gol * 4); R.linea(mx, my, ex, ey, K); R.linea(mx + 1, my, ex + 1, ey, H('#8a5a34')); R.rect(ex - 1, ey, ex + 4, ey + 2, K); R.rect(ex, ey, ex + 3, ey + 1, H('#9aa0a8')); if (gol > 0.95) for (let k = 0; k < 4; k++) tin(ex + k - 1, ey + 3 - k % 2, H('#a87a4a'), 0.9); }
  const pw = ent(t, ⟨11.2⟩, ⟨12.6⟩), px = ri(lerp(150, 122, pw)), agacha = t > ⟨12.6⟩ && Math.sin(t * 3) > 0;
  const c2 = R.actor(T.DR.campesinaDR, px, 150, t, { dir: -1, anda: pw > 0 && pw < 1, sostiene: [px - 2, agacha ? 144 : 136], pal: { C: H('#8a4a3a'), c: H('#6a3a2a') } }); plantita(c2.mano[0], c2.mano[1] + 1, t, 0.9);
  // los años que corren
  if (t > ⟨12.10⟩) { const an = t < ⟨12.96⟩ ? 1990 : Math.min(2005, 1990 + Math.floor(tramo(t, ⟨12.96⟩, ⟨13.9⟩) * 15)); cifra(an, 196, 44, t, ⟨12.10⟩, { tam: 16 }); }
  // Atom planta su plantón en «replanting hills»
  const pl = t > ⟨14.8⟩, a = AT.atom(R, 236, 162, t, { s: 2, dir: -1, pose: pl ? 'brazos' : 'sostiene', cara: pl ? 'sonrisa' : 'normal', habla: habla(t) });
  if (!pl) plantita(a.mano[0], a.mano[1] + 2, t, 1.1); else { plantita(212, 162, t, 1 + ent(t, ⟨14.8⟩, ⟨15.6⟩) * 1.4); for (let k = 0; k < 7; k++) tin(209 + k, 163, H('#6a4a2a'), 0.9); }
  T.pausasDelante(R, t, { encuadre: 'loess', camara: 'terraza', verde: vd });
};
'''

VERDE2 = r'''
// ── V4 · EL RÍO AMARILLO (fondo local): el río ancho cruza en diagonal entre cortados de loess; un pescador en su barca
// echa la red; río arriba baja una barquita con su remero; una garza pesca entre los juncos y otras cruzan el cielo; en «muddy» el agua lleva remolinos de barro; en «became green again» una ola de color baja por el
// río: el agua se vuelve azul verdosa y las laderas de enfrente verdean con sus terrazas ──
const LOE = RAM('#7a5a34', '#9a7442', '#b88e54', '#d4aa6c', '#e8c888');
const LOEV = RAM('#2e4a24', '#3e6a2e', '#5a8a3a', '#7aa84a', '#a0c868');
// los barrancos de la tierra pelada: surcos irregulares que bajan y se ensanchan, más los estratos (devuelve cuánto oscurecer)
const barr = (x, y, yt, sem = 1) => { const n = Math.sin(x * 0.12 + Math.sin(y * 0.05 + sem) * 2.2 + Math.sin(x * 0.023 + sem) * 4), w = 0.05 + Math.max(0, y - yt) * 0.003;
  let d = Math.abs(n) < w ? (Math.abs(n) < w * 0.45 ? 1.5 : 0.8) : (n > w && n < w * 2.2 ? -0.5 : 0); if (((y + ri(Math.sin(x * 0.05 + sem) * 3)) % 9) === 0) d += 0.5; if (hh(x >> 1, y >> 1, sem + 9) < 0.03) d += 0.7; return d; };
const orilla = (x) => 92 + x * 0.14 + Math.sin(x * 0.05) * 3, orillaC = (x) => 132 + x * 0.12 + Math.sin(x * 0.04 + 1) * 3;
const v4pinta = (verde) => {
  cieloT(0, 70, verde ? RAM('#6aa0d8', '#8ab8e4', '#b0d0ec', '#d8e8f0') : RAM('#9aa0a8', '#b8b4ac', '#d0c4ac', '#e4d4b4'), [250, 30, 50, 0.8]);
  // los montes lejanos y el cortado de enfrente, con barrancos (o con terrazas y árboles, si verde)
  for (let x = 0; x < 320; x++) { const yt = ri(46 + Math.sin(x * 0.03) * 6 + Math.sin(x * 0.11) * 2); for (let y = yt; y < 180; y++) {
    if (y >= orilla(x)) break; const prof = y - yt; let v = 2.9 - prof * 0.012 + (hh(x >> 1, y >> 1, 3) - 0.5) * 0.6;
    if (verde) { const ter = (prof % 7) < 1.2; v = ter ? 1 : 3 + (hh(x >> 1, y, 4) - 0.5) * 0.8; if (hh(x >> 2, y >> 2, 6) < 0.12 && !ter) v = 1.6; R.pset(x, y, rampa(LOEV, v, x, y)); }
    else { v -= barr(x, y, yt, 2); R.pset(x, y, rampa(LOE, v, x, y)); } } }
  // un sendero en zigzag que baja por el cortado, unas cuevas-casa y matas secas (o árboles, si verde)
  for (let k = 0; k < 5; k++) { const y0 = 58 + k * 7, xa = 240 + (k % 2 ? 0 : 36), xb = 240 + (k % 2 ? 36 : 0); R.linea(xa, y0, xb, y0 + 7, verde ? H('#c8b078') : H('#e8cc98')); R.linea(xa, y0 + 1, xb, y0 + 8, verde ? H('#7a6a44') : H('#9a7a4a')); }
  for (const [cx, cy] of [[30, 70], [46, 72], [62, 74]]) { R.disco(cx, cy, 4, H('#f0dcb0')); R.rect(cx - 4, cy, cx + 4, cy + 5, H('#f0dcb0')); R.disco(cx, cy + 1, 2, H('#4a2a1a')); R.rect(cx - 2, cy + 1, cx + 2, cy + 5, H('#4a2a1a')); }
  for (let k = 0; k < 14; k++) { const x = 20 + ri(hh(k, 1, 3) * 280), y = 60 + ri(hh(k, 2, 3) * 26); if (verde) { R.disco(x, y, 2, H('#2e5a24')); R.pset(x - 1, y - 1, H('#7aa84a')); } else for (let q = -1; q <= 1; q++) R.linea(x, y, x + q * 2, y - 3, H('#7a5a34')); }
  // la orilla de acá (abajo), con juncos
  for (let x = 0; x < 320; x++) for (let y = ri(orillaC(x)); y < 180; y++) { let v = 2.4 + (hh(x >> 1, y, 7) - 0.5) * 0.8 - (y - orillaC(x) < 2 ? 1 : 0); R.pset(x, y, verde ? rampa(LOEV, v + 0.3, x, y) : rampa(LOE, v, x, y)); }
  for (const [px, py, r] of [[30, 170, 6], [120, 174, 4], [214, 166, 5], [290, 176, 7], [70, 160, 3]]) pena(px, py, r, ri(r * 0.6), verde ? RAM('#4a4a42', '#6a6a5e', '#8a8a7a', '#aaa898') : LOE, px, 0);
};
const v4 = (t) => {
  const ola = tramo(t, ⟨19.4⟩, ⟨20.5⟩), A = capaB('v4a', () => v4pinta(false)), Bv = capaB('v4b', () => v4pinta(true));
  const B = R.buf; for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, fr = ola * 420 - 40 - (x * 0.8 + y * 0.4) + hh(x >> 2, y >> 2, 9) * 30; B[i] = fr > 0 ? Bv[i] : A[i]; }
  // el agua: entre las dos orillas, con corriente, remolinos de barro y brillos; se aclara con la ola
  for (let x = 0; x < 320; x++) for (let y = ri(orilla(x)); y < ri(orillaC(x)); y++) { const fr = ola * 420 - 40 - (x * 0.8 + y * 0.4) + hh(x >> 2, y >> 2, 9) * 30, limpia = fr > 0;
    const fl = Math.sin((x - t * 18) * 0.12 + y * 0.6) + Math.sin((x - t * 11) * 0.05 - y * 0.3) * 0.8, rem = Math.sin(Math.hypot(x - 120 + t * 6 % 200, (y - 112) * 2) * 0.4 - t * 3) > 0.9 && !limpia && t > ⟨18.9⟩;
    let c = limpia ? rampa(RAM('#1e5a6a', '#2a7a88', '#4aa0a8', '#8ad0d0'), 1.6 + fl * 0.5 + (y - orilla(x)) * 0.02, x, y) : rampa(RAM('#6a4a24', '#8a6430', '#a88040', '#c8a060'), 1.6 + fl * 0.5, x, y);
    if (rem) c = H('#5a3a1a'); if (fl > 1.5) c = limpia ? H('#d8f4f4') : H('#e0c890'); R.pset(x, y, c); }
  // los juncos de la orilla que se mecen
  for (let k = 0; k < 26; k++) { const x = 6 + k * 12 + ri(hh(k, 1, 2) * 6), y0 = ri(orillaC(x)) + 6 + (k % 3) * 8, m = Math.sin(t * 2 + k) * 2; R.linea(x, y0, ri(x + m), y0 - 12, ola > 0.5 ? H('#4a7a3a') : H('#8a7a4a')); R.linea(x + 2, y0, ri(x + 2 + m * 1.2), y0 - 9, ola > 0.5 ? H('#6a9a4a') : H('#a8945a')); }
  // la barca del pescador, que deriva, y su red
  const bx = ri(120 + (t - ⟨16.2⟩) * 4), by = ri(orilla(bx) + 18 + Math.sin(t * 2) * 1);
  const p = R.actor(T.DR.campesinaDR, bx - 6, by - 2, t, { dir: 1, sostiene: t > ⟨17.4⟩ && t < ⟨17.9⟩ ? [bx + 12, by - 18] : true, sonrisa: ola > 0.8, tocado: 'sombreroPaja' });
  R.poligono([[bx - 18, by - 3], [bx + 22, by - 3], [bx + 16, by + 3], [bx - 14, by + 3]], K); R.poligono([[bx - 17, by - 2], [bx + 21, by - 2], [bx + 15, by + 2], [bx - 13, by + 2]], (x, y) => y < by ? H('#a8744a') : H('#6a4428')); R.linea(bx - 14, by - 2, bx + 18, by - 2, H('#d8a46a'));
  if (t > ⟨17.6⟩) { const nu = ent(t, ⟨17.6⟩, ⟨18.4⟩), nx = bx + 20 + nu * 20, ny = by + 4; for (let a = 0; a < 3.14; a += 0.25) R.linea(ri(p.mano[0]), ri(p.mano[1]), ri(nx + Math.cos(a) * 10 * nu), ri(ny - Math.sin(a) * 4 * nu), H('#e8e0c8')); for (let k = 0; k < 8; k++) tin(nx + (k - 4) * 2.5 * nu, ny + 1, H('#ffffff'), 0.6); }
  // una barquita lejana río arriba, con su remero, que baja despacio
  { const bx2 = ri(18 + (t - ⟨16.2⟩) * 2.5), by2 = ri(orilla(bx2) + 6 + Math.sin(t * 1.7) * 0.6), r = Math.sin(t * 2.4);
    R.linea(bx2 - 6, by2, bx2 + 6, by2, K); R.linea(bx2 - 5, by2 + 1, bx2 + 5, by2 + 1, H('#5a3a22')); R.rect(bx2 - 1, by2 - 5, bx2, by2 - 1, H('#3a4a6a')); R.pset(bx2, by2 - 6, H('#e8c8a0')); R.linea(bx2 - 2, by2 - 7, bx2 + 2, by2 - 7, H('#d8b870'));
    R.linea(bx2 + 1, by2 - 3, ri(bx2 + 5 + r * 2), by2 + 2, H('#8a6a44')); tin(bx2 + 7 + r * 2, by2 + 2, H('#ffffff'), 0.6); }
  // la garza que pesca entre los juncos de esta orilla: patas en el agua, el cuello que baja de golpe y vuelve
  { const gx = 262, gy = ri(orillaC(gx)) - 1, pica = (t % 2.6) > 2.1, cuello = pica ? 3 : 0, GR = H('#e8e8ec'), GS = H('#a8aab4');
    R.linea(gx, gy, gx - 1, gy - 7, K); R.linea(gx + 2, gy, gx + 3, gy - 7, K);
    R.disco(gx + 1, gy - 10, 4, K); R.disco(gx + 1, gy - 10, 3, GR); R.linea(gx - 2, gy - 9, gx - 5, gy - 7, GS); R.linea(gx - 1, gy - 8, gx + 3, gy - 8, GS);
    const nx = gx + 4, ny = gy - 13; R.linea(nx, ny, nx + 1, ny - 5 + cuello, K); R.linea(nx + 1, ny - 5 + cuello, nx + 3 + cuello, ny - 8 + cuello * 2, K);
    R.pset(nx + 3 + cuello, ny - 8 + cuello * 2, GR); R.linea(nx + 4 + cuello, ny - 8 + cuello * 2, nx + 8 + cuello, ny - 7 + cuello * 3, H('#e8b040'));
    for (let k = 0; k < 7; k++) tin(gx - 3 + k, gy + 1, H('#ffffff'), 0.35); if (pica && (t % 2.6) < 2.3) for (let k = 0; k < 4; k++) tin(nx + 8 + k - 2, gy - 2 + (k % 2), H('#ffffff'), 0.8); }
  // las garzas que cruzan
  for (let k = 0; k < 3; k++) { const gx = ((t * 14 + k * 70) % 380) - 30, gy = 40 + k * 8 + Math.sin(t * 2 + k) * 2; pajaro(gx, gy, t, H('#f4f4f0'), k); }
  if (ola > 0 && ola < 1) AT.anillo(R, 160, 112, 140, 30, t, ola);
};
// ── V5 · EL PUEBLO DE LAS CUEVAS (fondo local): las casas-cueva excavadas en el cortado, con sus arcos, celosías, faroles
// rojos y mazorcas; en «two and a half million people» la cuenta sube hasta 2,500,000; en «climbed out of poverty» una
// familia sube la escalera hasta su casa nueva y se encienden las luces; niños que corren y un triciclo con manzanas ──
const v5 = (t) => {
  capa('v5', () => {
    cieloT(0, 60, RAM('#6aa0d8', '#8ab8e4', '#b0d0ec', '#dce8f0'), [60, 24, 50, 0.8]);
    for (let x = 0; x < 320; x++) { const yt = ri(40 + Math.sin(x * 0.02 + 1) * 6 + Math.sin(x * 0.09) * 2); for (let y = yt; y < 72; y++) R.pset(x, y, rampa(LOEV, 2.6 - (y - yt) * 0.05 + ((y - yt) % 5 === 0 ? -1 : 0) + (hh(x >> 2, y >> 1, 2) - 0.5) * 0.6, x, y)); }
    // el cortado de loess en dos pisos: la fila de arriba (y 64–104) y la de abajo (y 112–150)
    for (let y = 58; y < 152; y++) for (let x = 0; x < 320; x++) { if (y < 64 + Math.sin(x * 0.07) * 4) continue; const piso = y < 106 ? 0 : 1; let v = 2.8 + (hh(x >> 1, y >> 1, 5) - 0.5) * 0.6 + (Math.sin(y * 0.9 + x * 0.02) > 0.9 ? -0.7 : 0) + (y > 104 && y < 112 ? -0.6 : 0);
      v -= barr(x, y, 64, 7) * 0.6; if (y >= 104 && y < 112) v = 3.6 - (y - 104) * 0.3 + (hh(x, y, 4) - 0.5) * 0.4; R.pset(x, y, rampa(LOE, v, x, y)); }
    const cueva = (cx, base, w, hgt) => { for (let y = base - hgt; y <= base; y++) for (let x = cx - w; x <= cx + w; x++) { const u = (x - cx) / w, v = (base - y) / hgt; if (v > 0.65 && u * u + ((v - 0.65) / 0.35) ** 2 > 1) continue;
        const borde = Math.abs(u) > 0.86 || (v > 0.65 && u * u + ((v - 0.65) / 0.35) ** 2 > 0.75); R.pset(x, y, borde ? H('#f0dcb0') : (Math.abs(u) < 0.35 && v < 0.6) ? H('#5a2a1a') : ((x + y) % 4 === 0 || (x - y) % 4 === 0 ? H('#c84a3a') : H('#f4ecd8'))); }
      R.rect(cx - 3, base - ri(hgt * 0.58), cx + 3, base, K); R.rect(cx - 2, base - ri(hgt * 0.58) + 1, cx + 2, base, H('#7a3a22')); R.pset(cx + 1, base - ri(hgt * 0.3), H('#e8c060')); };
    for (const [cx, base] of [[40, 104], [96, 104], [152, 104], [208, 104], [64, 150], [128, 150], [192, 150], [262, 150]]) cueva(cx, base, 16, 30);
    // la escalera que sube de abajo arriba (a la derecha) con su barandilla
    for (let k = 0; k < 12; k++) { const x = 230 + k * 5, y = 150 - k * 4; R.rect(x, y - 1, x + 6, y + 2, K); R.rect(x + 1, y, x + 5, y + 1, H('#d8c098')); }
    R.linea(234, 140, 292, 94, H('#6a4428')); R.linea(234, 139, 292, 93, H('#9a6a3a'));
    // el patio: maíz secándose, una mesa de piedra y el suelo de tierra apisonada
    for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(LOE, 2.4 + (y - 150) * 0.02 + (hh(x >> 1, y, 8) - 0.5) * 0.6 + (Math.sin(x * 0.3 + y) > 0.9 ? -0.6 : 0), x, y));
    for (let k = 0; k < 40; k++) { const x = 20 + (k % 20) * 4, y = 166 + Math.floor(k / 20) * 4; R.rect(x, y, x + 2, y + 2, K); R.pset(x + 1, y + 1, H('#f0b830')); }
    R.rect(250, 160, 290, 166, K); R.rect(251, 161, 289, 165, H('#9a9a94')); R.rect(256, 166, 260, 174, K); R.rect(280, 166, 284, 174, K);
    // mazorcas colgadas y un árbol de caqui en primer término a la izquierda
    for (const cx of [70, 182]) for (let k = 0; k < 4; k++) { R.rect(cx + k * 3, 112 + (k % 2) * 2, cx + k * 3 + 2, 122 + (k % 2) * 2, K); R.rect(cx + k * 3, 113 + (k % 2) * 2, cx + k * 3 + 1, 121 + (k % 2) * 2, H('#f0b830')); }
  });
  // los faroles rojos que se mecen y se encienden en «climbed out»
  const luz = t > ⟨23.0⟩; for (const [lx, ly] of [[68, 68], [124, 68], [180, 68], [96, 116], [160, 116], [226, 116]]) { const m = ri(Math.sin(t * 1.6 + lx) * 1.5); R.linea(lx, ly - 6, lx + m, ly - 1, K); R.disco(lx + m, ly + 3, 4, K); R.disco(lx + m, ly + 3, 3, luz ? H('#ff5a3a') : H('#a8322a')); R.pset(lx + m - 1, ly + 2, luz ? H('#ffd0a0') : H('#d85a4a')); R.linea(lx + m, ly + 7, lx + m, ly + 10, H('#e8c060')); if (luz) R.halo(lx + m, ly + 3, 8, RAM('#d85a3a', '#ff8a5a'), 0.35); }
  // las ventanas que se encienden en la casa de arriba a la derecha (la de la familia)
  if (luz) { const v = ent(t, ⟨23.0⟩, ⟨23.4⟩); R.halo(208, 90, ri(10 * v) + 1, RAM('#e8b060', '#ffe0a0'), 0.4); }
  // la familia que sube la escalera
  const su = ent(t, ⟨22.6⟩, ⟨24.6⟩);
  for (const [def, k] of [[T.DR.campesinaDR, 0], [T.PA.paulNino, 1], [T.DR.lombricesDR, 2]]) { const u = cl1(su * 1.25 - k * 0.12), x = ri(lerp(176 + k * 18, 284, u)), y = ri(lerp(150, 104, cl1((x - 222) / 58))); R.actor(def, x - 7, y, t, { dir: 1, anda: u > 0 && u < 1, sonrisa: true, pal: k === 2 ? { C: H('#3a5a8a'), c: H('#2a4470') } : undefined }); }
  // dos niños que corren por el patio y el triciclo con manzanas que entra
  for (let k = 0; k < 2; k++) { const x = ri(40 + ((t * 30 + k * 60) % 140)); R.actor(T.PA.paulNino, x, 176, t, { dir: 1, anda: true, sonrisa: true, pal: { C: k ? H('#c83a3a') : H('#3a8ac8'), c: k ? H('#a02a2a') : H('#2a6aa0') } }); }
  const tri = ri(lerp(-50, 150, ent(t, ⟨21.0⟩, ⟨23.5⟩)));
  R.rect(tri, 160, tri + 26, 168, K); R.rect(tri + 1, 161, tri + 25, 167, H('#3a6aa8')); for (let k = 0; k < 9; k++) R.disco(tri + 4 + (k % 5) * 5, 158 - Math.floor(k / 5) * 3, 2, H('#d83a2a'));
  R.disco(tri + 4, 172, 4, K); R.disco(tri + 4, 172, 2, H('#5a5a5a')); R.disco(tri + 24, 172, 4, K); R.disco(tri + 24, 172, 2, H('#5a5a5a')); R.disco(tri + 34, 172, 4, K); R.disco(tri + 34, 172, 2, H('#5a5a5a'));
  R.actor(T.DR.campesinaDR, tri + 28, 172, t, { dir: 1, anda: false, sonrisa: true, tocado: 'beisbol' });
  for (let k = 0; k < 3; k++) { const gx = ri(120 + k * 22 + Math.sin(t * 0.7 + k) * 8), gy = 168 + (k % 2) * 4, pic = Math.sin(t * 6 + k * 2) > 0.5; R.disco(gx, gy - 3, 3, K); R.disco(gx, gy - 3, 2, H('#f4ece0')); R.pset(gx + 2, gy - 6 + (pic ? 3 : 0), K); R.pset(gx + 3, gy - 6 + (pic ? 3 : 0), H('#e8a040')); R.pset(gx + 2, gy - 7 + (pic ? 3 : 0), H('#d83a2a')); R.pset(gx - 1, gy, H('#e8a040')); R.pset(gx + 1, gy, H('#e8a040')); }
  // la cuenta: 2,500,000
  if (t > ⟨21.52⟩) { const n = Math.round(Math.min(1, tramo(t, ⟨21.52⟩, ⟨22.36⟩)) * 2500000), txt = n.toLocaleString('en-US'); cifra(txt, 160, 40, t, ⟨21.52⟩, { tam: 16 }); }
  for (let k = 0; k < 3; k++) pajaro(((t * 12 + k * 90) % 360) - 20, 24 + k * 6, t, H('#3a3a4a'), k);
};
'''

VERDE3 = r'''
// ── V6 · GAG: EL ARBOLITO (fondo local): Atom en lo alto de una loma pelada de loess, con la ladera grande detrás. En
// «the book imagined» abre el libro y sale un planetita verde; en «several generations» pone en el suelo un reloj de
// arena que se vacía, se le da la vuelta y se vuelve a vaciar, y Atom espera aburrido; en «real people did» planta un arbolito y en «twenty years» la colina entera de detrás se vuelve verde de
// golpe (terrazas, árboles, pájaros); Atom se queda pasmado y luego sonríe ──
const v6pinta = (verde) => {
  cieloT(0, 150, RAM('#5a90d0', '#7aacdc', '#a0c8e8', '#cce0f0', '#e4ecf0'), [250, 40, 60, 0.9]);
  for (let x = 0; x < 320; x++) { const yt = ri(78 + Math.sin(x * 0.025 + 2) * 8 + Math.sin(x * 0.1) * 2); for (let y = yt; y < 150; y++) R.pset(x, y, verde ? rampa(RAM('#6a9a8a', '#80aa94', '#98bca0'), 1.2 + (hh(x >> 2, y >> 1, 5) - 0.5) * 0.5 - (y - yt) * 0.01, x, y) : rampa(RAM('#a8988a', '#bcaa94', '#ccbca0'), 1.2 + (hh(x >> 2, y >> 1, 5) - 0.5) * 0.5 - (y - yt) * 0.01, x, y)); }
  // la ladera grande del fondo (un cono ancho con barrancos o con terrazas)
  for (let x = 0; x < 320; x++) { const yt = ri(54 + Math.pow(Math.abs(x - 170) / 170, 1.4) * 70 + Math.sin(x * 0.09) * 3); for (let y = yt; y < 180; y++) { const prof = y - yt;
    if (verde) { const ter = ((y + Math.sin(x * 0.05) * 3) % 8) < 1.3; let v = ter ? 0.8 : 3 + (hh(x >> 1, y >> 1, 4) - 0.5) * 0.9; if (!ter && hh(x >> 2, y >> 2, 6) < 0.18) v = 1.4; if (!ter && hh(x >> 2, y >> 2, 6) > 0.94) v = 4.4; R.pset(x, y, rampa(LOEV, v, x, y)); }
    else { let v = 2.9 - prof * 0.004 + (hh(x >> 1, y >> 1, 3) - 0.5) * 0.5 - (x > 170 ? 0.35 : 0) - barr(x, y, yt, 5); R.pset(x, y, rampa(LOE, v, x, y)); } } }
  if (verde) for (let k = 0; k < 30; k++) { const x = 30 + hh(k, 1, 7) * 260, yt = 54 + Math.pow(Math.abs(x - 170) / 170, 1.4) * 70, y = yt + 8 + hh(k, 2, 7) * (140 - yt - 8); R.disco(ri(x), ri(y) - 2, 3, K); R.disco(ri(x), ri(y) - 2, 2, H('#3e7a2e')); R.pset(ri(x) - 1, ri(y) - 3, H('#8ac85a')); R.linea(ri(x), ri(y), ri(x), ri(y) + 2, H('#5a3a24')); }
  // la loma de delante donde está Atom (pelada siempre: el arbolito es lo único verde)
  for (let x = 0; x < 320; x++) { const yt = ri(150 + Math.pow((x - 110) / 220, 2) * 30 - 4); for (let y = yt; y < 180; y++) R.pset(x, y, rampa(LOE, (y - yt < 2 ? 4.2 : 3) + (hh(x >> 1, y, 9) - 0.5) * 0.8 + (Math.sin(x * 0.4 + y * 1.3) > 0.88 ? -1 : 0), x, y)); }
  for (const [px, py] of [[40, 168], [250, 172], [290, 168]]) pena(px, py, 6, 3, LOE, px, 0);
  for (const [bx, by] of [[60, 160], [226, 164], [300, 158]]) for (let k = 0; k < 6; k++) { const a = -1.57 + (k - 2.5) * 0.4; R.linea(bx, by, ri(bx + Math.cos(a) * (5 + k % 2 * 3)), ri(by + Math.sin(a) * (5 + k % 2 * 3)), H('#6a4a2a')); }
  for (let k = 0; k < 8; k++) { const x = 20 + k * 38, y = 172 + (k % 2) * 3; R.pset(x, y, H('#8a6a40')); R.pset(x + 1, y, H('#8a6a40')); }
};
const v6 = (t) => {
  const golpe = ⟨29.74⟩, A = capaB('v6a', () => v6pinta(false)), Bv = capaB('v6b', () => v6pinta(true)), rv = tramo(t, golpe, golpe + 0.45) * 380;
  const B = R.buf; for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x; B[i] = Math.hypot(x - 150, (y - 150) * 1.4) + hh(x >> 2, y >> 2, 3) * 18 < rv ? Bv[i] : A[i]; }
  const verde = t > golpe;
  nubes(t, [0, 16, 319, 100], [H('#ffffff'), H('#e4eef8'), H('#b8c8dc')], [[40, 52, 40, 2.4], [180, 68, 30, 4.4], [260, 84, 48, 1.4]]);
  if (verde) for (let k = 0; k < 6; k++) pajaro(80 + k * 30 + Math.sin(t * 2 + k) * 6 - (t - golpe) * 20, 60 + (k % 3) * 8, t, H('#2a2a3a'), k);
  else { const mx = ri(lerp(-10, 330, ((t - 24.5) * 0.08) % 1)); for (let k = 0; k < 12; k++) tin(mx - k * 4 + Math.sin(t * 3 + k) * 2, 120 + Math.sin(k) * 6, H('#f0d8a8'), 0.5); }
  { const u = ((t - 24.88) * 0.05) % 1, x = ri(220 + u * 30), y = ri(96 + u * 12); R.rect(x, y - 4, x + 1, y, H('#3a4a6a')); R.pset(x, y - 5, H('#e8c8a0')); R.pset(x + (Math.floor(t * 4) % 2), y + 1, H('#3a3a3a')); }
  // Atom: el libro, la espera y el arbolito
  const abre = t > ⟨25.4⟩ && t < ⟨26.3⟩, espera = t > ⟨26.36⟩ && t < ⟨28.4⟩, planta = t > ⟨28.5⟩, AX = 132;
  const a = AT.atom(R, AX, 160, t, { s: 2, dir: 1, pose: t < ⟨26.36⟩ ? 'sostiene' : espera ? (Math.sin(t * 2) > 0 ? 'piensa' : 'quieto') : planta && t < ⟨29.6⟩ ? 'sostiene' : verde && t < golpe + 0.8 ? 'brazos' : 'quieto', cara: verde && t < golpe + 0.9 ? 'sorpresa' : verde ? 'sonrisa' : espera ? 'triste' : 'normal', habla: habla(t) });
  if (t < ⟨26.36⟩) { LIBRO(a.mano[0], a.mano[1], abre ? 1 : 0); if (abre) { const u = ent(t, ⟨25.4⟩, ⟨25.9⟩); const gx = a.mano[0], gy = ri(a.mano[1] - 12 - u * 14); R.disco(gx, gy, 7, K); R.disco(gx, gy, 6, H('#4aa03a')); R.disco(gx - 2, gy - 1, 2, H('#3a7ad8')); R.disco(gx + 2, gy + 2, 2, H('#3a7ad8')); R.pset(gx - 3, gy - 3, H('#c8f0a8')); AT.anillo(R, gx, gy, 10, 5, t, u); } }
  // el reloj de arena en el suelo, junto a Atom (en «several generations»): la arena cae, se vacía, se le da la vuelta
  // (otra generación) y vuelve a caer; luego se queda en la loma
  if (t > ⟨26.36⟩) { const RX = 196, RB = 151, ap = ent(t, ⟨26.36⟩, ⟨26.6⟩), gira = tramo(t, ⟨27.36⟩, ⟨27.56⟩), vuelta = gira >= 1;
    const u = vuelta ? tramo(t, ⟨27.56⟩, ⟨28.6⟩) : tramo(t, ⟨26.6⟩, ⟨27.36⟩), dy = ri((1 - ap) * 8);
    for (let x = -9; x <= 9; x++) tin(RX + x + 2, RB, K, 0.3 * (1 - Math.abs(x) / 10));
    if (gira > 0 && gira < 1) { const a = gira * Math.PI; for (let j = -8; j <= 8; j++) { const px = RX + Math.sin(a) * j, py = RB - 8 + Math.cos(a) * j - dy; R.disco(ri(px), ri(py), Math.abs(j) > 6 ? 3 : 1, Math.abs(j) > 6 ? H('#8a5a34') : H('#d8eef4')); } }
    else { const yt = RB - 16 - dy, ARE = H('#e8c070');
      R.rect(RX - 5, yt, RX + 5, yt + 1, K); R.rect(RX - 4, yt, RX + 4, yt, H('#b07a44')); R.rect(RX - 5, RB - 2 - dy, RX + 5, RB - 1 - dy, K); R.rect(RX - 4, RB - 2 - dy, RX + 4, RB - 2 - dy, H('#b07a44'));
      for (let j = 0; j < 12; j++) { const w = ri(Math.abs(j - 5.5) * 0.7 + 0.6), y = yt + 2 + j; R.pset(RX - w - 1, y, K); R.pset(RX + w + 1, y, K); for (let i = -w; i <= w; i++) R.pset(RX + i, y, i === -w ? H('#f4fbff') : H('#cfe6ee'));
        // la arena: arriba baja (u), abajo sube
        if (j < 6 && j >= ri(u * 5.5) + 0.5 && j > 0) for (let i = -w; i <= w; i++) R.pset(RX + i, y, ARE);
        if (j >= 6 && 11 - j < ri(u * 5.5) + 1) for (let i = -w; i <= w; i++) R.pset(RX + i, y, (i + j) % 3 ? ARE : H('#c89a50')); }
      if (u > 0 && u < 1) for (let j = 6; j < 11; j++) if ((j + ri(t * 20)) % 2) R.pset(RX, yt + 2 + j, ARE);
      R.linea(RX - 6, yt, RX - 6, RB - 1 - dy, H('#6a4428')); R.linea(RX + 6, yt, RX + 6, RB - 1 - dy, H('#6a4428')); } }
  // el arbolito: en la mano y luego plantado; crece un poco
  const ax = 164, ay = 158;
  if (planta && t < ⟨29.0⟩) { const [mx, my] = a.mano; plantita(mx, my + 2, t, 1.3); }
  if (t > ⟨29.0⟩) { const cr = ent(t, ⟨29.0⟩, ⟨29.7⟩) + (verde ? ent(t, golpe, golpe + 0.6) * 0.6 : 0); R.linea(ax, ay, ax, ay - ri(6 + cr * 8), H('#5a3a24')); R.linea(ax + 1, ay, ax + 1, ay - ri(6 + cr * 8), H('#7a5034')); const cy = ay - ri(8 + cr * 9), r = ri(3 + cr * 3);
    R.disco(ax, cy, r + 1, K); R.disco(ax, cy, r, H('#3e7a2e')); R.disco(ax - 1, cy - 1, Math.max(1, r - 2), H('#6aa84a')); R.pset(ax - 2, cy - 2, H('#a8d870')); for (let k = 0; k < 7; k++) tin(ax - 3 + k, ay + 1, H('#6a4a2a'), 0.9);
    if (t < ⟨29.6⟩) for (let k = 0; k < 6; k++) { const u = ((t - ⟨29.0⟩) * 2 + k / 6) % 1; R.pset(ri(ax - 6 + k * 2 + Math.cos(k) * u * 4), ri(ay - u * 6), H('#8a6a44')); } }
  if (verde && t < golpe + 0.6) for (let k = 0; k < 24; k++) { const an = k / 24 * 6.283, r = (t - golpe) * 260; tin(150 + Math.cos(an) * r, 150 + Math.sin(an) * r * 0.6, H('#e8ffd0'), 0.8); }
};
'''

VERDE_RODAR = r'''
const efectos = [[⟨0.5⟩, 'pop'], [⟨3.3⟩, 'brillo'], [⟨4.9⟩, 'papel'], [⟨6.2⟩, 'pasos'], [⟨9.75⟩, 'rafaga'], [⟨12.1⟩, 'pop'], [⟨12.96⟩, 'tic'], [⟨13.6⟩, 'golpecito'], [⟨14.85⟩, 'brillo'],
  [⟨16.3⟩, 'ola'], [⟨17.6⟩, 'chof'], [⟨19.45⟩, 'whoosh'], [⟨21.55⟩, 'pop'], [⟨23.0⟩, 'campana'], [⟨25.4⟩, 'papel'], [⟨26.5⟩, 'tic'], [⟨28.9⟩, 'golpecito'], [⟨29.74⟩, 'brillo'], [⟨30.1⟩, 'pajaros']];
T.rodar(E, R, [[0, v1], [⟨6.00⟩, v2], [⟨11.04⟩, v3], [⟨16.20⟩, v4], [⟨20.96⟩, v5], [⟨24.88⟩, v6]], { efectos, año: 0 });
'''

E['dr-verde'] = ('Fíjate: la meseta que volvió a ser verde', '''// DR-VERDE (frase 18, PAUSA «fíjate»), sin cartela, año 0. Seis planos; cortan en la palabra de la voz inglesa:
// 1 · «And notice this» (el último plano de dr-kynes, congelado en gris azulado, con su borde sepia): Atom entra por la
//   repisa y señala el martilleador; en «green» planta un brote a color; en «a dream from a novel» enseña el libro.
// 2 · «On China's Loess Plateau» (pausas loess general, pelada): Atom llega por el camino y señala los barrancos; pasa
//   una campesina con su azada; en «stripped bare» una ráfaga de polvo.
// 3 · «its farmers spent the nineties» (pausas loess terraza): «1990» que corre hasta «2005»; dos campesinas cavan y
//   plantan; las terrazas verdean en «building terraces»; Atom planta en «replanting hills».
// 4 · «And the land that used to turn the Yellow River muddy» (fondo local: el río entre cortados): el pescador echa la
//   red; remolinos de barro en «muddy»; en «became green again» una ola de color aclara el río y verdea las laderas.
// 5 · «and more than two and a half million people» (fondo local: el pueblo de casas-cueva): la cuenta hasta 2,500,000;
//   en «climbed out of poverty» una familia sube la escalera y se encienden los faroles.
// 6 · «the Kynes of the book imagined» (fondo local: GAG del arbolito): Atom abre el libro (un planetita verde), espera
//   junto a un reloj de arena que se vacía y se gira en «several generations», planta un arbolito y en «twenty years» la colina de detrás se vuelve verde de
//   golpe.''', _hornea('dr-verde', COMUN + MIS + KYN_BASE + _literal(KYN5) + VERDE + VERDE2 + VERDE3 + VERDE_RODAR))
