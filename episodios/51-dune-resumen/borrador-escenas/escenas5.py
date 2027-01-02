# Borrador de las escenas del grupo S5 del ep51 (Dune, resumen): dr-muaddib y dr-azafran.
# Formato del 11: E[id] = (título, comentario de cabecera, cuerpo). Los instantes se escriben en segundos de la escena
# con la marca ⟨s⟩ y se pasan aquí a en('marca', fracción) con las marcas reales de la voz
# (atomo/plato/escenas/marcas-ep51.json). El último plano de dr-muaddib (M13) se congela en dr-azafran: allí sus ⟨s⟩
# quedan en segundos de dr-muaddib (literales), porque dr-azafran no tiene las marcas de dr-muaddib.
# COMUN y MIS son copia de los del grupo S4 (escenas4.py) para que el módulo no dependa de otro.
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
# LO PROPIO DEL GRUPO S5: arenas y rocas, NUESTRO gusano, garfios, Atom boca abajo, tumbado, cántaro, cuenco, corazón,
# flor de azafrán, tarro, fantasmas, cosechadora, ornitóptero
# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
MIO = r'''
const ARD = RAM('#6a4428', '#946238', '#bc844c', '#d8a666', '#eec488', '#fadcb0');   // la arena de día
const ROC = RAM('#2e1e1a', '#4a3028', '#6a4636', '#8a6048', '#ac7e5e', '#cc9e78');   // roca parda
const PIEL = RAM('#160e14', '#2a1e24', '#44363a', '#62504e', '#826c66', '#a48c80', '#c8b0a0');   // el gusano (el mismo de dr-gancho)
const AZUL = H('#5a8ae8'), AZULC = H('#b8dcff'), AZULR = RAM('#1a2a6a', '#2a4aa8', '#4a7ae0', '#8ab8ff');
const lum = (c) => (c & 255) * 0.3 + ((c >>> 8) & 255) * 0.59 + ((c >>> 16) & 255) * 0.11;
// los ojos azules de la especia sobre un actor ya pintado (a = lo que devuelve R.actor); solo tiñe los píxeles oscuros
const ojosAz = (a, dir) => { const x = a.cabeza[0] - 7, y0 = a.cabeza[1]; for (const ex of [8, 12]) { const X = x + (dir > 0 ? ex : 14 - ex); for (const y of [y0 + 4, y0 + 5, y0 + 6]) if (lum(R.pget(X, y)) < 60) R.pset(X, y, y === y0 + 6 ? AZUL : AZULC); } };
// ATOM BOCA ABAJO: se pinta derecho en una esquina (a escala s), se lee y se pega volteado con los pies en (X, Y)
const atomVolteado = (X, Y, t, o, s = 1) => { const W = 40 * s, P = 37 * s, c = capturar(() => AT.atom(R, W / 2, P, t, { ...o, s }), W, W);
  for (const [x, y, col] of c.px) { const X1 = ri(X - W / 2 + x), Y1 = ri(Y + P - y); if (X1 >= 0 && Y1 >= 0 && X1 < 320 && Y1 < 180) R.pset(X1, Y1, col); } };
// un actor tumbado boca arriba (la cabeza a la izquierda; la espalda en suelo)
const tumbado = (def, X, suelo, t, o = {}) => { const c = capturar(() => R.actor(def, 4, 34, t, { quieto: true, dir: 1, ...o }), 24, 36); pegar(c, X, suelo - 19, { rot: 'izq', w: 24 }); };
// una caravana lejana de Fremen (n figuritas de 6 px, la primera con estandarte) que camina por una cresta en y, hacia la
// izquierda desde x0; dejan su rastro de arena levantada
const caravanaLejos = (t, x0, y, n, c, k = 0) => { for (let i = 0; i < n; i++) { const x = ri(x0 + i * 9 + (i % 2)), b = Math.floor(t * 4 + i * 1.7) % 2; if (x < -4 || x > 323) continue;
  R.pset(x + 1, y - 6, c); R.rect(x, y - 5, x + 2, y - 2, c); R.pset(x + b * 2, y - 1, c); R.pset(x + 2 - b * 2, y - 1, c); R.pset(x + 3, y - 4, mez(c, H('#ffffff'), 0.25));
  if (i === 0) { R.linea(x - 1, y - 2, x - 1, y - 10, c); R.rect(x - 4, y - 10, x - 2, y - 8, H('#3a6a8a')); }
  if (i === n - 1) for (let q = 0; q < 4; q++) tin(x + 4 + q * 2, y - 1 - (q % 2), H('#f0c8a0'), 0.35 - q * 0.07); } };
// un cántaro de barro (boca en x, y)
const cantaro = (x, y, c = H('#a8643a')) => { x = ri(x); y = ri(y); R.rect(x - 2, y - 1, x + 2, y, K); R.disco(x, y + 4, 4, K); R.disco(x, y + 4, 3, c); R.rect(x - 1, y, x + 1, y + 1, c); R.pset(x - 1, y + 2, H('#e8a878')); R.pset(x - 2, y + 3, H('#d08a5a')); R.linea(x - 2, y + 5, x + 2, y + 5, H('#6a3a1e')); };
// un corazón de píxeles (símbolo), s escala
const CORA = ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'];
const corazon = (cx, cy, s = 1, c = H('#e83a5a')) => { const X0 = ri(cx - 3.5 * s), Y0 = ri(cy - 3 * s);
  CORA.forEach((f, j) => [...f].forEach((ch, i) => { if (ch === '#') R.rect(X0 + i * s - 1, Y0 + j * s - 1, X0 + i * s + s, Y0 + j * s + s, K); }));
  CORA.forEach((f, j) => [...f].forEach((ch, i) => { if (ch === '#') R.rect(X0 + i * s, Y0 + j * s, X0 + i * s + s - 1, Y0 + j * s + s - 1, j < 2 && i < 3 ? H('#ff8aa0') : c); })); R.pset(X0 + s, Y0 + s, H('#ffffff')); };
// el garfio Fremen: vara de madera con el gancho de acero (de la base clavada b a la punta p)
const garfio = (bx, by, px, py) => { R.linea(ri(bx), ri(by), ri(px), ri(py), K); R.linea(ri(bx) + 1, ri(by), ri(px) + 1, ri(py), H('#8a6a44')); R.pset(ri(px), ri(py) - 1, H('#c8a878'));
  R.linea(ri(bx), ri(by), ri(bx) - 2, ri(by) + 3, H('#d8d8e0')); R.pset(ri(bx) - 3, ri(by) + 2, H('#9a9aa8')); };
// la cuerda (de a a b, con su comba)
const cuerda = (ax, ay, bx, by, comba = 2, c = H('#c8a878')) => { for (let i = 0; i <= 12; i++) { const u = i / 12; R.pset(ri(lerp(ax, bx, u)), ri(lerp(ay, by, u) + Math.sin(u * Math.PI) * comba), c); } };
// la flor de azafrán (pie del tallo en x, y): seis pétalos morados, los TRES HILILLOS ROJOS y los estambres amarillos
const MOR = RAM('#2a1238', '#4a2268', '#6e3ea0', '#9468c8', '#bc9ae8');
const flor = (x, y, t, s = 1, o = {}) => { const m = Math.sin(t * 2 + x * 0.37) * 0.6 * s, hy = ri(y - 6 * s), cx = ri(x + m), cy = ri(hy - 2 * s);
  R.linea(ri(x), ri(y), cx, hy, H('#2e5a22')); if (s > 1.5) R.linea(ri(x) + 1, ri(y), cx + 1, hy, H('#5a8a3a'));
  R.linea(ri(x), ri(y), ri(x - 3 * s), ri(y - 5 * s), H('#4a7a32')); R.linea(ri(x), ri(y), ri(x + 2 * s), ri(y - 6 * s), H('#3e6a2a'));
  const P = [[-1.6, -0.6, 1], [1.6, -0.6, 1], [0, -2.2, 2], [-1, 0.6, 3], [1, 0.6, 3], [0, 0, 4]], r = Math.max(1, ri(1.3 * s));
  if (o.cerrada) { R.disco(cx, cy, r + 1, K); R.disco(cx, cy, r, MOR[2]); R.pset(cx - 1, cy - 1, MOR[4]); return; }
  for (const [dx, dy] of P) R.disco(ri(cx + dx * s), ri(cy + dy * s), r + 1, K);
  for (const [dx, dy, v] of P) { R.disco(ri(cx + dx * s), ri(cy + dy * s), r, MOR[v]); R.pset(ri(cx + dx * s) - 1, ri(cy + dy * s) - 1, MOR[Math.min(4, v + 1)]); }
  const hil = o.hilos ?? 3; for (let k = 0; k < hil; k++) { const a = [-0.7, 0, 0.7][k], L = 4.5 * s, ex = ri(cx + Math.sin(a) * L), ey = ri(cy - 1 - Math.cos(a) * L), luz = o.luz && o.luz[k];
    R.linea(cx, cy, ex, ey, luz ? H('#ff6a4a') : H('#d82a1e')); if (s > 1.5) R.linea(cx + 1, cy, ex + 1, ey, H('#a81a14')); R.pset(ex, ey, luz ? H('#fff0a0') : H('#ff5a3a')); if (luz) R.halo(ex, ey, 5 * s, RAM('#a83a2a', '#e86a3a'), 0.7); }
  R.pset(cx - 1, cy - 1, H('#f0d040')); R.pset(cx + 1, cy - 1, H('#f0d040')); };
// el tarrito de cristal con los hilillos (base en x, y); s escala; lleno 0–1; tapa
const tarro = (x, y, s = 1, lleno = 1, tapa = true) => { x = ri(x); y = ri(y); const w = ri(3 * s), h = ri(8 * s);
  R.rect(x - w - 1, y - h - 1, x + w + 1, y, K); R.rect(x - w, y - h, x + w, y - 1, H('#c8dce4'));
  const nivel = ri(lleno * (h - 2)); for (let yy = y - 1 - nivel; yy < y - 1; yy++) for (let xx = x - w; xx <= x + w; xx++) R.pset(xx, yy, hh(xx, yy, 7) < 0.55 ? H('#d82a1e') : H('#8a1a14'));
  R.linea(x - w, y - h, x - w, y - 2, H('#f4fbff')); R.pset(x + w, y - h + 1, H('#8aa0b0'));
  if (tapa) { R.rect(x - w - 1, y - h - ri(2 * s) - 1, x + w + 1, y - h, K); R.rect(x - w, y - h - ri(2 * s), x + w, y - h - 1, H('#c8a040')); R.linea(x - w, y - h - ri(2 * s), x + w, y - h - ri(2 * s), H('#f0d070')); } };
// un fantasma (silueta con manto) de alto h, de pie en (x, suelo), mezclado a con el color c
const fantasma = (x, suelo, h, a, c) => { if (a <= 0 || h < 3) return; const r = Math.max(1, h * 0.14), hy = suelo - h + r;
  for (let y = ri(hy - r); y <= ri(suelo); y++) { const u = (y - (hy + r)) / (suelo - hy - r); let w = y <= hy + r ? Math.sqrt(Math.max(0, r * r - (y - hy) ** 2)) : lerp(h * 0.16, h * 0.3, Math.max(0, u));
    for (let xx = ri(x - w); xx <= ri(x + w); xx++) tin(xx, y, c, a * (0.55 + 0.45 * (hh(xx, y, 3) > 0.25 ? 1 : 0))); } };
// la COSECHADORA (NUESTRA): casco de chapa remachada sobre dos orugas, la cabina con ventanas, la chimenea que echa la
// nube de especia y el tambor de proa que levanta arena; o.hunde (px), o.tilt (inclinación), o.para (se apaga)
const COSM = RAM('#1e1612', '#3a2a20', '#5e4430', '#86603e', '#ac8050', '#d0a468');
const cosech = (x, y, t, o = {}) => { const tb = o.tiembla ? ri(Math.sin(t * 41) * o.tiembla) : 0; x = ri(x + tb); y = ri(y + (o.hunde ?? 0)); const tl = o.tilt ?? 0, Y = (xx, yy) => ri(yy + (xx - x) * tl);
  const P = (pts) => pts.map(([u, v]) => [x + u, Y(x + u, y + v)]);
  if (!o.para) for (let k = 0; k < 24; k++) { const v = (t * 0.4 + k / 24) % 1, px = x + 26 - v * 34 + Math.sin(k + t) * 3, py = Y(x + 26, y - 60) - v * 28, r = ri(2 + v * 5); for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r && hh(ri(px + i), ri(py + j), 3) < 0.5 * (1 - v)) tin(px + i, py + j, j < 0 ? H('#f0a860') : H('#c87840'), 0.75); }
  // la chimenea
  R.poligono(P([[20, -62], [30, -62], [31, -38], [19, -38]]), K); R.poligono(P([[21, -61], [29, -61], [30, -39], [20, -39]]), (X, Yy) => rampa(COSM, X < x + 23 ? 4.4 : 2.4 + ((Yy - y) % 6 === 0 ? -1 : 0), X, Yy));
  // el casco
  const casco = [[-40, -16], [-36, -42], [28, -42], [42, -30], [44, -16]];
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) R.poligono(P(casco).map(([a, b]) => [a + dx, b + dy]), K);
  R.poligono(P(casco), (X, Yy) => { const v = 4.4 - ((Yy - Y(X, y - 42)) / 26) * 2.6 + (((X - x) % 14 === 0) ? -1 : 0) + ((Yy - Y(X, y - 42)) === 10 ? -0.9 : 0) + (hh(X, Yy, 3) - 0.5) * 0.5 + (hh(X >> 2, Yy >> 2, 8) < 0.08 ? -0.8 : 0); return rampa(COSM, v, X, Yy); });
  for (let u = -34; u < 40; u += 7) R.pset(x + u, Y(x + u, y - 39), COSM[1]);
  // la cabina con sus ventanas encendidas
  R.poligono(P([[-34, -52], [-10, -52], [-8, -42], [-36, -42]]), K); R.poligono(P([[-33, -51], [-11, -51], [-9, -43], [-35, -43]]), COSM[3]);
  for (let u = -31; u < -12; u += 5) { const yy = Y(x + u, y - 49); R.rect(x + u, yy, x + u + 2, yy + 3, o.para ? H('#3a2a20') : Math.sin(t * 3 + u) > -0.6 ? H('#ffe08a') : H('#c89a4a')); }
  // las dos orugas, con sus zapatas que corren
  for (const [a, b] of [[-42, -8], [6, 44]]) { R.poligono(P([[a, -16], [b, -16], [b + 4, -8], [b, 0], [a, 0], [a - 4, -8]]), K);
    for (let u = a; u <= b; u++) { const yy = Y(x + u, y - 15); for (let j = 0; j < 14; j++) R.pset(x + u, yy + j, j < 2 || j > 11 ? (((u + (o.para ? 0 : ri(t * 18))) % 4) < 2 ? COSM[1] : COSM[0]) : j === 7 ? COSM[3] : COSM[2]); }
    for (let u = a + 4; u < b; u += 9) { const yy = Y(x + u, y - 8); R.disco(x + u, yy, 3, K); R.disco(x + u, yy, 2, COSM[3]); R.pset(x + u, yy, COSM[5]); } }
  // el tambor de proa (gira) y la arena que levanta
  { const dx = x - 48, dy = Y(dx, y - 10); R.disco(dx, dy, 8, K); R.disco(dx, dy, 7, COSM[2]); for (let k = 0; k < 4; k++) { const a = (o.para ? 0 : t * 6) + k * 1.57; R.linea(dx, dy, ri(dx + Math.cos(a) * 7), ri(dy + Math.sin(a) * 7), COSM[4]); } R.disco(dx, dy, 2, COSM[5]);
    if (!o.para) for (let k = 0; k < 30; k++) { const u = (t * 1.4 + hh(k, 1, 6)) % 1, a = -2.2 - hh(k, 2, 6) * 1.4; tin(dx + Math.cos(a) * u * 22, dy + Math.sin(a) * u * 16 + u * u * 22, k % 3 ? H('#f0b060') : H('#e88a3a'), 0.85 * (1 - u)); } }
  // las luces de posición
  for (const u of [-36, 40]) R.pset(x + u, Y(x + u, y - 40), Math.floor(t * 3 + u) % 2 ? H('#ff5a2a') : H('#ffd060'));
};
// el ORNITÓPTERO (NUESTRO): cabina de cristal, cola, patines y cuatro alas de libélula que baten (o.bate 0–1)
const orniM = (x, y, t, dir = 1, o = {}) => { x = ri(x); y = ri(y); const X = (u) => x + u * dir, b = o.bate ?? 0;
  const ala = (u0, fase, atras) => { const a = b > 0 ? Math.sin(t * 34 + fase) * b : 0.15; const ex = X(u0 - 15), ey = ri(y - 4 - a * 9) - (atras ? 1 : 0); R.linea(X(u0), y - 4, ex, ey, atras ? H('#8a8478') : H('#d8d0bc')); R.linea(X(u0), y - 3, ex, ey + 1, H('#6a6458')); R.linea(X(u0) + dir, y - 4, ex + 2 * dir, ey - 1, H('#ece6d4')); };
  ala(-1, 1.7, true); ala(5, 0.6, true);
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) R.poligono([[-10, -2], [-6, -6], [8, -6], [13, -2], [13, 1], [8, 3], [-8, 3], [-10, 1]].map(([u, v]) => [X(u) + dx, y + v + dy]), K);
  R.poligono([[-10, -2], [-6, -6], [8, -6], [13, -2], [13, 1], [8, 3], [-8, 3], [-10, 1]].map(([u, v]) => [X(u), y + v]), (px, py) => (py < y - 4 ? H('#d8d0bc') : py > y + 1 ? H('#6a6458') : H('#a49a84')));
  R.linea(X(-10), y - 1, X(-22), y - 2, K); R.linea(X(-10), y, X(-22), y - 1, H('#a49a84')); R.poligono([[X(-23), y - 7], [X(-19), y - 1], [X(-23), y + 1]], H('#6a6458'));
  R.linea(X(6), y - 5, X(11), y - 2, H('#4a98d0')); R.linea(X(6), y - 4, X(11), y - 1, H('#2a5a8a')); R.pset(X(8), y - 4, H('#d4f0ff'));
  R.linea(X(-8), y + 6, X(9), y + 6, K); R.pset(X(-6), y + 4, K); R.pset(X(-6), y + 5, K); R.pset(X(7), y + 4, K); R.pset(X(7), y + 5, K);
  ala(1, 0, false); ala(7, 2.4, false);
  R.pset(X(-21), y - 6, Math.floor(t * 2.5) % 2 ? H('#ff3a2a') : H('#6a1a1a'));
};
'''

# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# DR-MUADDIB · frase «usul» (M1–M4)
# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
MUAD1 = r'''
// ── M1 · EL ROCÍO DEL AMANECER (fondo local): la meseta de roca junto al farallón del sietch, con las trampas de rocío;
// una fila de Fremen pasa con sus cántaros; Paul llena el suyo en la trampa y en «just another Fremen» se mete en la fila ──
const trampa = (x, y, s = 1) => { const w = 6 * s, h = 7 * s;
  for (let j = 0; j <= h; j++) { const hw = ri(w - j * 0.45 * s); for (let i = -hw; i <= hw; i++) { const fila = Math.floor(j / (2 * s)), v = 2.6 - i / hw * 0.9 - j / h * 0.3 + (hh(ri((i + fila * 3) / (2 * s)), fila, 7) - 0.5) * 1.2 + ((j % (2 * s)) === 0 ? -0.8 : 0); R.pset(ri(x + i), ri(y - j), Math.abs(i) >= hw - 0.5 ? K : rampa(ROC, v, x + i, y - j)); } }
  const dy = ri(y - h - 2 * s); R.disco(ri(x), dy, ri(3 * s) + 1, K); R.disco(ri(x), dy, ri(3 * s), H('#8ab0c0')); R.disco(ri(x - s), dy - ri(s), Math.max(1, ri(s)), H('#e8f8ff')); R.rect(ri(x - 3 * s), dy, ri(x + 3 * s), dy + ri(s), H('#4a6a7a'));
  R.linea(ri(x + w - s), ri(y - 2 * s), ri(x + w + 2 * s), ri(y - s), K); };
// una losa de roca que asoma de la arena: cara de arriba con luz, canto en sombra, grietas y su sombra en la arena
const losa = (x0, y0, w, h, alto) => { for (let i = -w - 2; i <= w + 8; i++) for (let j = 0; j < 3; j++) tin(x0 + i, y0 + ri(h * 0.6) + alto + j, K, 0.3 * (1 - j / 3));
  for (let i = -w; i <= w; i++) { const e = Math.sqrt(Math.max(0, 1 - (i / w) ** 2)) * (0.8 + hh(ri(i / 4), 1, x0) * 0.4), top = ri(y0 - h * e), bot = ri(y0 + h * e * 0.6);
    for (let y = top; y <= bot + alto; y++) { const cara = y > bot; let v = cara ? 1.7 - (y - bot) * 0.25 : 3.8 + (i < 0 ? 0.4 : -0.3) - (y - top) * 0.08; v += (hh(x0 + i, y, 3) - 0.5) * 0.6; if (!cara && hh(ri((x0 + i) / 2), y, 5) < 0.04) v -= 1.4;
      R.pset(x0 + i, y, y === top || y === bot + alto || Math.abs(i) >= w - 0.5 ? K : rampa(ROC, v, x0 + i, y)); } }
  for (let k = 0; k < 2; k++) { let x = x0 - w * 0.5 + k * w * 0.6, y = y0 - 1; for (let j = 0; j < 5; j++) { const nx = x + 2 + hh(k, j, x0) * 2, ny = y + (hh(j, k, x0) - 0.5) * 2; R.linea(ri(x), ri(y), ri(nx), ri(ny), ROC[1]); x = nx; y = ny; } } };
const TRAMPAS = [[22, 126, 1], [58, 122, 1], [92, 126, 1], [168, 121, 1], [200, 126, 1], [136, 154, 1.5], [24, 176, 2.2], [300, 178, 2.2]];
const m1fondo = () => {
  cieloT(0, 104, RAM('#2a2a5a', '#46386a', '#704872', '#a85e6c', '#d88466', '#f2ae76', '#fcd89c'), [44, 98, 80, 2.2]);
  dunasF([[98, 3, 0.03, 0.08, 1, RAM('#5e4a6e', '#7a5a72', '#946c76', '#ae8078'), 0], [106, 5, 0.022, 0.06, 4, RAM('#5a3a4a', '#7a4a50', '#9a6058', '#bc7a62', '#d8946a'), 1]], 1);
  // el farallón del sietch (derecha), encendido por el alba en su cara izquierda, con estratos, grietas y bocas de cueva
  for (let x = 190; x < 320; x++) { const top = ri(52 + Math.max(0, 232 - x) * 1.1 + Math.sin(x * 0.31) * 2 + hh(x >> 2, 1, 4) * 4); for (let y = top; y < 134; y++) { const prof = y - top;
    let v = 2.1 + (x < 232 ? 1.6 - (x - 190) / 30 : -0.3) + (hh(x >> 1, y >> 1, 5) - 0.5) * 0.6 - prof * 0.004; if (((y + ri(Math.sin(x * 0.07) * 3)) % 11) === 0) v -= 0.9; if (hh(x, y >> 2, 6) < 0.025) v -= 1.3; if (prof < 1) v = 4.7;
    R.pset(x, y, rampa(ROC, v, x, y)); } }
  for (const [cx, cy, r] of [[256, 78, 5], [294, 100, 4], [222, 114, 4]]) { R.disco(cx, cy, r + 1, K); R.rect(cx - r - 1, cy, cx + r + 1, cy + 7, K); R.disco(cx, cy, r, H('#4a2214')); R.rect(cx - r, cy, cx + r, cy + 7, H('#4a2214')); R.disco(cx, cy + 3, r - 2, H('#e89a48')); R.rect(cx - r + 2, cy + 3, cx + r - 2, cy + 7, H('#c87a38')); }
  for (let k = 0; k < 7; k++) { R.linea(234 + k * 8, 122 - k * 6, 241 + k * 8, 121 - k * 6, H('#e0ae7a')); R.linea(234 + k * 8, 123 - k * 6, 241 + k * 8, 122 - k * 6, ROC[1]); }
  // la meseta: arena de rizaduras con losas de roca y grietas
  arenaT(0, 108, 319, 179, ARD, (x, y) => 2.2 + (y - 108) * 0.018 + (x < 160 ? 0.4 : 0), 3, 0.9);
  for (const [x, y, w, h, al] of [[40, 142, 20, 4, 3], [160, 133, 16, 3, 2], [262, 150, 28, 5, 4], [96, 173, 30, 5, 5], [214, 170, 22, 4, 4], [302, 160, 14, 3, 3]]) losa(x, y, w, h, al);
  for (let k = 0; k < 9; k++) { const x0 = 20 + hh(k, 1, 8) * 280, y0 = 120 + hh(k, 2, 8) * 56; let x = x0, y = y0; for (let j = 0; j < 10; j++) { const nx = x + 2 + hh(k, j, 9) * 3, ny = y + (hh(j, k, 9) - 0.5) * 3; R.linea(ri(x), ri(y), ri(nx), ri(ny), ROC[1]); x = nx; y = ny; } }
  for (const [x, y, s] of TRAMPAS) trampa(x, y, s);
  // matas secas
  for (const [bx, by] of [[70, 160], [180, 140], [280, 132], [120, 118]]) for (let k = 0; k < 7; k++) { const a = -1.57 + (k - 3) * 0.32; R.linea(bx, by, ri(bx + Math.cos(a) * (4 + (k % 2) * 3)), ri(by + Math.sin(a) * (4 + (k % 2) * 3)), H('#6a4a2a')); }
};
const m1 = (t) => {
  capa('m1', m1fondo);
  R.halo(44, 98, 26 + Math.sin(t * 1.3) * 2, RAM('#f2ae76', '#fcd89c', '#fff0c8'), 0.7); R.disco(44, 100, 7, H('#fff4d0')); R.disco(44, 100, 5, H('#ffffff'));
  nubes(t, [0, 22, 319, 100], [H('#ffd8b0'), H('#e8a08a'), H('#a8687a')], [[20, 40, 46, 3.2], [170, 30, 34, 5], [250, 62, 54, 2.2], [90, 74, 30, 6]]);
  for (let k = 0; k < 3; k++) pajaro(ri(180 + Math.cos(t * 0.6 + k * 2.1) * 26), ri(58 + Math.sin(t * 0.6 + k * 2.1) * 8), t, H('#3a2a3a'), k);
  // los destellos del rocío en las cúpulas de las trampas
  TRAMPAS.forEach(([x, y, s], k) => { const b = Math.sin(t * 3 + k * 1.9); if (b > 0.6) { const cy = ri(y - 9 * s - 1); R.pset(ri(x - s), cy, H('#ffffff')); if (b > 0.85) { R.pset(ri(x - s) - 1, cy, H('#cfefff')); R.pset(ri(x - s) + 1, cy, H('#cfefff')); R.pset(ri(x - s), cy - 1, H('#cfefff')); R.pset(ri(x - s), cy + 1, H('#cfefff')); } } });
  // en la boca de la cueva alta, un Fremen baja un cesto con una cuerda
  { const by = ri(86 + (Math.sin(t * 0.9) * 0.5 + 0.5) * 18); R.linea(258, 82, 258, by, H('#c8a878')); R.rect(255, by, 261, by + 4, K); R.rect(256, by + 1, 260, by + 3, H('#b08850')); R.pset(257, by + 1, H('#e0c088')); R.rect(255, 79, 259, 84, H('#6a5034')); R.pset(257, 78, H('#d8a878')); }
  // la fila de Fremen con sus cántaros (por el sendero de detrás, y 138), con un hueco para Paul
  const x0 = 84 + 24 * t, sitio = x0 - 44;
  [[PA.fremen, 0], [PA.fremenMujer, 22], [PA.fremen, 66]].forEach(([d, off], k) => { const x = ri(x0 - off); if (x < -20 || x > 340) return; const a = R.actor(d, x, 138, t + k, { dir: 1, anda: true, sostiene: [x + 11, 117] }); cantaro(a.mano[0], a.mano[1] - 6); });
  // Paul llena su cántaro en la trampa (gota en «Paul») y en «just another Fremen» sube al hueco de la fila
  const w = ent(t, ⟨2.68⟩, ⟨3.5⟩), px = ri(lerp(112, sitio, w)), py = ri(lerp(152, 138, w)), llena = t < ⟨1.80⟩;
  const p = R.actor(PA.paul, px, py, t, { dir: 1, anda: w > 0 && w < 1 || t > ⟨3.5⟩, sostiene: llena ? [px + 18, 140] : [px + 11, py - 21], sonrisa: t > ⟨2.9⟩ });
  if (llena) { cantaro(p.mano[0] + 1, p.mano[1] - 1); const u = (t * 1.6) % 1; if (t > ⟨0.8⟩) R.pset(px + 19, ri(135 + u * 5), H('#cfefff')); }
  else cantaro(p.mano[0], p.mano[1] - 6);
  if (t > ⟨1.70⟩ && t < ⟨2.3⟩) AT.anillo(R, px + 7, py - 14, 14, 18, t, tramo(t, ⟨1.70⟩, ⟨2.1⟩));
  // una Fremen llena su cántaro en la trampa del fondo (sube y baja la mano)
  { const b = Math.sin(t * 2.2) > 0, f = R.actor(PA.fremenMujer, 184, 127, t, { dir: 1, sostiene: [199, b ? 116 : 110], pal: { C: H('#6a5a7a'), c: H('#4a3a5a') } }); cantaro(f.mano[0], f.mano[1] - 1); }
  // una lagartija que cruza la losa de delante
  { const lx = ri(260 - ((t * 9) % 60)), ly = 160; R.linea(lx, ly, lx + 6, ly, K); R.linea(lx + 6, ly, lx + 9, ly - 1 + ri(Math.sin(t * 9)), K); R.pset(lx + 1, ly - 1, H('#8a7a4a')); R.pset(lx + 2, ly + 1, K); R.pset(lx + 4, ly - 1, K); }
};

// ── M2 · A RAS DE SUELO (fondo local): Stilgar le da a Paul su nombre de la tribu en «Usul»; la tribu alza los brazos;
// en «Muad'Dib» el ratón canguro sale de su madriguera en primer término, da dos saltos y en «mouse» se planta: Paul y
// Chani se vuelven a mirarlo y sonríen ──
const m2fondo = () => {
  cieloT(0, 104, RAM('#3e3468', '#6a4670', '#a45a66', '#d4805c', '#eea866', '#f8cc8a'), [262, 92, 70, 1.9]);
  luna(64, 46, 9, RAM('#a08a8e', '#c4b0ac', '#e0d0c4', '#f8ece0')); for (const [dx, dy] of [[-3, -2], [-2, -3], [2, -1], [3, 1], [-1, 2], [1, 3], [0, 0], [-4, 0]]) tin(64 + dx, 46 + dy, H('#6a5a5e'), 0.6);
  // el farallón lejano (izquierda), violeta
  for (let x = 0; x < 140; x++) { const top = ri(56 + x * 0.32 + Math.sin(x * 0.2) * 3 + hh(x >> 2, 2, 4) * 3); for (let y = top; y < 108; y++) R.pset(x, y, rampa(RAM('#4a3450', '#5e4058', '#76505e', '#8e6266'), 1.6 + (hh(x >> 1, y >> 1, 4) - 0.5) * 0.6 + (((y + (x >> 3)) % 9) === 0 ? -0.8 : 0) + (x > 100 ? 0.6 : 0), x, y)); }
  dunasF([[100, 3, 0.028, 0.07, 2, RAM('#7a5262', '#946270', '#ae7676', '#c88a7c'), 0], [112, 5, 0.02, 0.055, 4, RAM('#7a4a42', '#9a5e48', '#bc7a52', '#d8985e', '#ecb676'), 1]], -1);
  // el afloramiento de roca donde está la tribu (suelo 118, x 56–206): lomo irregular, estratos, grietas y peñas al pie
  for (let x = 34; x < 236; x++) { const top = ri(118 + Math.max(0, 58 - x) * 0.55 + Math.max(0, x - 204) * 0.55 + (x > 58 && x < 204 ? Math.sin(x * 0.4) * 0.6 : Math.sin(x * 0.3) * 1.5)), bot = ri(134 + Math.sin(x * 0.13) * 3 + hh(x >> 3, 3, 4) * 4);
    for (let y = top; y < bot; y++) { const p = y - top; let v = (p < 1 ? 5 : p < 3 ? 4 : 2.8 - p * 0.07) + (x < 70 ? 0.5 : x > 190 ? -0.5 : 0) + (hh(x >> 1, y >> 1, 5) - 0.5) * 0.7; if (((y + ri(Math.sin(x * 0.08) * 2)) % 5) === 3 && p > 2) v -= 0.9; if (hh(x, y >> 2, 6) < 0.03) v -= 1.4;
      R.pset(x, y, y === bot - 1 ? K : rampa(ROC, v, x, y)); } }
  for (const [px, py, rx, ry] of [[40, 134, 9, 6], [226, 136, 10, 7], [132, 138, 6, 3], [190, 139, 5, 3]]) pena(px, py, rx, ry, ROC, px, 1);
  // la arena del primer término, con rizaduras grandes, granos y guijarros
  for (let x = 0; x < 320; x++) { const yt = ri(124 + Math.sin(x * 0.03 + 1) * 3 + (x > 222 || x < 44 ? -6 : 8)); for (let y = yt; y < 180; y++) { let v = 2.4 + (y - yt) * 0.03 + (hh(x >> 1, y, 6) - 0.5) * 0.5; const r = Math.sin(x * 0.18 + y * 0.9 + Math.sin(x * 0.02 + y * 0.05) * 6); if (r > 0.82) v -= 0.9; else if (r > 0.6) v += 0.5; if (hh(x, y, 7) < 0.012) v = 0.5; R.pset(x, y, rampa(ARD, v, x, y)); } }
  for (const [px, py, rx, ry] of [[24, 168, 14, 7], [296, 164, 12, 6], [266, 176, 8, 4], [118, 172, 6, 3], [70, 150, 5, 3]]) pena(px, py, rx, ry, ROC, px, 1);
  // la madriguera (x 232, y 156): el montoncito de arena y la boca oscura
  for (let i = -12; i <= 12; i++) for (let j = 0; j < 5; j++) if (Math.abs(i) / 12 + j / 5 < 1) R.pset(232 + i, 157 - j, rampa(ARD, 3.6 - j * 0.2 + (hh(i, j, 3) - 0.5) * 0.5, 232 + i, 157 - j));
  R.disco(232, 157, 4, K); R.rect(227, 157, 237, 159, K); R.disco(232, 157, 3, H('#2a1a12'));
  // una mata seca con sus ramitas
  for (let k = 0; k < 11; k++) { const a = -1.57 + (k - 5) * 0.26; R.linea(48, 146, ri(48 + Math.cos(a) * (7 + (k % 3) * 3)), ri(146 + Math.sin(a) * (7 + (k % 3) * 3)), k % 2 ? H('#5a3a22') : H('#7a5a34')); }
};
// EL RATÓN CANGURO (el muad'dib), grande: cuerpo de arena con la tripa blanca, orejas enormes, ojo brillante, patas largas
// y la cola larguísima con su pompón (pie en x, y; dir hacia donde mira; sal 0–1 el salto; erg: erguido)
const ratonG = (x, y, t, dir, sal, clip) => { if (clip) R.recorte(clip); y = ri(y - Math.sin(sal * Math.PI) * 10); x = ri(x); const X = (u) => ri(x + u * dir), cw = Math.sin(t * 5) * 2;
  const C = [[0, -7, 6, 5], [6, -13, 4, 4]]; for (const [u, v, rx, ry] of C) for (let j = -ry - 1; j <= ry + 1; j++) for (let i = -rx - 1; i <= rx + 1; i++) if ((i / (rx + 1)) ** 2 + (j / (ry + 1)) ** 2 <= 1) R.pset(X(u) + i, y + v + j, K);
  for (let k = 0; k <= 18; k++) { const q = k / 18, tx = X(-6 - q * 18), ty = ri(y - 6 - Math.sin(q * 2.6) * 8 + cw * q); R.pset(tx, ty, K); R.pset(tx, ty - 1, k > 14 ? K : H('#c89060')); }
  { const tx = X(-24), ty = ri(y - 6 - Math.sin(2.6) * 8 + cw); R.disco(tx, ty, 2, K); R.pset(tx, ty - 1, H('#f4ece0')); R.pset(tx - dir, ty, H('#f4ece0')); }
  for (const [u, v, rx, ry] of C) for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) if ((i / rx) ** 2 + (j / ry) ** 2 <= 1) R.pset(X(u) + i, y + v + j, j > ry * 0.3 && u === 0 ? H('#f4e4c8') : j < -ry * 0.4 ? H('#a87040') : H('#d8a060'));
  for (const eu of [3, 6]) { const ex = X(eu), ey = y - 19 + (eu === 3 ? 1 : 0) + ri(Math.max(0, Math.sin(t * 7 + eu)) * 1); R.rect(ex - 1, ey - 5, ex + 1, ey + 2, K); R.linea(ex, ey - 4, ex, ey + 1, H('#f0a8a0')); }
  R.rect(X(8) - (dir < 0 ? 1 : 0), y - 14, X(8) + (dir > 0 ? 1 : 0), y - 13, K); R.pset(X(8), y - 14, H('#ffffff')); R.pset(X(10), y - 12, H('#e86a6a'));
  for (const s of [-1, 1]) R.linea(X(10), y - 12, X(14), y - 12 + s, H('#f4ece0'));
  R.linea(X(-3), y - 3, X(-1), y, K); R.linea(X(-1), y, X(5), y, K); R.linea(X(0), y - 1, X(4), y - 1, H('#c89060')); R.linea(X(4), y - 6, X(6), y - 4, K); R.recorte(null); };

const m2 = (t) => {
  capa('m2', m2fondo);
  nubes(t, [0, 22, 319, 96], [H('#ffe0b8'), H('#e8a48a'), H('#a8687a')], [[30, 34, 44, 2.6], [190, 46, 58, 1.6], [120, 66, 30, 4.2]]);
  for (let k = 0; k < 2; k++) pajaro(ri(150 + k * 14 + t * 6), 54 + k * 4, t, H('#3a2a3a'), k);
  caravanaLejos(t, 304 - (t - ⟨4.0⟩) * 6, 108, 5, H('#4a2a30'), 2);
  // la tribu en la repisa (suelo 118): dos Fremen detrás, Stilgar, Paul, Chani y una Fremen
  const nombra = t > ⟨5.55⟩ && t < ⟨6.6⟩, vitorea = t > ⟨5.95⟩ && t < ⟨6.9⟩, raton1 = t > ⟨7.66⟩, mira = t > ⟨8.1⟩;
  R.actor(PA.fremen, 62, 119, t, { dir: 1, brazos: vitorea, sonrisa: vitorea });
  R.actor(PA.fremenMujer, 84, 142, t, { dir: 1, brazos: vitorea, sonrisa: vitorea || t > ⟨9.46⟩, sorpresa: t > ⟨7.7⟩ && t < ⟨8.6⟩ });
  // Stilgar se acerca a Paul en «he takes a tribe name» y en «Usul» le pone la mano en el hombro; en «Muad'Dib» señala el ratón
  const sw = ent(t, ⟨4.1⟩, ⟨5.2⟩), sx = ri(lerp(86, 110, sw));
  R.actor(DR.stilgarDR, sx, 118, t, { dir: 1, anda: sw > 0 && sw < 1, habla: t < ⟨7.6⟩ ? habla(t, ⟨4.0⟩) : 0, sostiene: nombra ? [sx + 15, 104] : undefined, dedo: t > ⟨7.66⟩ && t < ⟨8.4⟩, sonrisa: t > ⟨8.6⟩ || nombra });
  const p = R.actor(PA.paul, 132, 118, t, { dir: mira ? 1 : -1, sorpresa: t > ⟨7.7⟩ && t < ⟨8.3⟩, sonrisa: (t > ⟨6.0⟩ && t < ⟨7.7⟩) || t > ⟨9.3⟩ });
  R.actor(PA.chani, 154, 118, t, { dir: t > ⟨8.3⟩ ? 1 : -1, sonrisa: t > ⟨6.2⟩, habla: t > ⟨9.5⟩ && t < ⟨10.2⟩ ? habla(t) : 0 });
  R.actor(PA.fremen, 28, 147, t, { dir: 1, brazos: vitorea, pal: { C: H('#7a6a52'), c: H('#5a4a3a') }, sorpresa: t > ⟨7.7⟩ && t < ⟨8.6⟩ });

  if (nombra) { const u = tramo(t, ⟨5.55⟩, ⟨5.9⟩); AT.anillo(R, 139, 104, 12, 15, t, u); }
  // el ratón: asoma en «Muad'Dib», dos saltos hacia la tribu y se planta en «mouse» (las orejas y la cola se mueven)
  if (raton1) { const sube = ent(t, ⟨7.66⟩, ⟨7.95⟩), s1 = tramo(t, ⟨8.15⟩, ⟨8.55⟩), s2 = tramo(t, ⟨8.75⟩, ⟨9.15⟩), x = ri(232 - 18 * ease(s1) - 18 * ease(s2)), sal = s1 > 0 && s1 < 1 ? s1 : s2 > 0 && s2 < 1 ? s2 : 0;
    ratonG(x, ri(157 + (1 - sube) * 22), t * (t > ⟨9.46⟩ ? 3 : 1), -1, sal, sube < 1 ? [0, 0, 319, 157] : null);
    if (t > ⟨9.46⟩) icono('!', x - 4, 118, t, ⟨9.46⟩, H('#fff4c0'), 1); }
  // un escarabajo que cruza la arena
  { const bx = ri(20 + ((t * 7) % 120)), by = 176; R.rect(bx, by - 1, bx + 3, by, K); R.pset(bx + 1, by - 2, H('#4a3a5a')); R.pset(bx + 4, by - 1, K); R.pset(bx + ((ri(t * 10) % 2)), by + 1, K); }
  arenaVuela(t, [[124, 2, 0.03, 0.07, 1]], 30, H('#f8dcb0'), -1, 4);
};

// ── M3 · LA PRIMERA MONTA (planeta desierto general, día): el martilleador llama; la loma cruza el llano; en «worm» NUESTRO
// gusano sale de la arena (lomo anillado, sin boca); Paul corre, clava los dos garfios en «hooks», sube y en «folds» abre
// un pliegue del lomo y se pone de pie. GAG: Atom llega con sus dos garfios, salta, se le clavan y se queda colgado BOCA
// ABAJO, dando botes delante de la luna ──
const CW = 236;
const lomoM = (x, dy) => (x < CW ? 92 + 58 * Math.pow(Math.max(0, CW - x) / 136, 1.5) : 92 + 50 * Math.pow((x - CW) / 90, 1.7)) + dy;
const gusanoM = (t, dy) => { for (let x = 100; x < 320; x++) { const yt = lomoM(x, dy); if (yt > 150) continue; const sl = Math.max(-1.2, Math.min(1.2, (lomoM(x + 6, dy) - lomoM(x - 6, dy)) / 12));
  for (let y = Math.max(0, Math.floor(yt)); y < 152; y++) { const p = y - yt, s = x - Math.min(p, 22) * sl * 0.7 - t * 9, an = ((s % 17) + 17) % 17, u = an / 17;
    let v = 4.6 - u * 2.4 - p * 0.03 + (hh(x >> 1, y >> 1, 21) - 0.5) * 0.55 + (sl < 0 ? 0.3 : -0.2);
    if (an < 2) v = 0.4; else if (an < 3) v = 5.6 - p * 0.02; if (p < 1.5) v = 6; else if (p < 3) v += 1.1; if (hh(x, y, 26) < 0.05) v -= 0.9;
    R.pset(x, y, rampa(PIEL, v, x, y)); } } };
// la berma de arena que tapa la base del cuerpo y la ola de proa (a la derecha), por delante del gusano
const bermaM = (t, sal) => { for (let x = 90; x < 320; x++) { const yb = 147 + Math.sin(x * 0.17 + t * 4) * 1.2 + Math.sin(x * 0.05 - t * 2) * 1.5 - Math.max(0, x - 286) * 0.45;
  for (let y = ri(yb); y < 158; y++) R.pset(x, y, rampa(ARD, 3.6 - (y - yb) * 0.2 + (hh(x >> 1, y, 23) - 0.5) * 0.5 + (y - yb < 1.5 ? 1.3 : 0) + (Math.sin(x * 0.4 + y * 1.8) > 0.88 ? -0.8 : 0), x, y)); }
  for (let k = 0; k < 60 + ri(sal * 140); k++) { const x0 = 104 + hh(k, 1, 22) * 210, u = (t * (0.6 + hh(k, 2, 22)) + hh(k, 3, 22)) % 1, y = lomoM(x0, 0) + u * 40; if (y < 156) tin(x0 + u * 3, y, H('#f0d0a0'), 0.8 * (1 - u)); }
  for (let k = 0; k < 70; k++) { const u = (t * (0.8 + hh(k, 1, 24) * 0.8) + hh(k, 2, 24)) % 1, a = -1.7 + hh(k, 3, 24) * 1.6, r = u * (18 + hh(k, 4, 24) * 22); tin(306 + Math.cos(a) * r, 136 + Math.sin(a) * r + u * u * 26, H(u < 0.5 ? '#fae6c0' : '#d8aa70'), 0.9 * (1 - u)); } };
// la loma que se acerca por el llano antes de salir
const olaM = (cx, cy, len, alto, t) => { for (let x = ri(cx - len / 2); x <= ri(cx + len / 2); x++) { const u = (x - cx) / (len / 2), hg = alto * (1 - u * u) * (u < 0 ? 1 : 0.75); for (let y = ri(cy - hg); y <= cy; y++) R.pset(x, y, rampa(ARD, (u < 0 ? 4.2 : 2.6) + (hh(x, y, 9) - 0.5) * 0.5 + (y - (cy - hg) < 1 ? 1 : 0), x, y)); }
  for (let k = 0; k < 40; k++) { const u = (t * 1.2 + hh(k, 1, 12)) % 1; tin(cx - len / 2 - u * 10 + hh(k, 2, 12) * len, cy - alto - u * 10, H('#f8e0b8'), 0.7 * (1 - u)); } };
const m3 = (t) => {
  const g = T.planeta(R, t, { encuadre: 'desierto', hora: 'dia', brillo: 0.4 });
  const sale = ent(t, ⟨11.8⟩, ⟨12.9⟩), dy = ri((1 - sale) * 70 + Math.sin(t * 1.7) * 1.2);
  if (t < ⟨12.2⟩) olaM(lerp(330, 236, tramo(t, ⟨10.38⟩, ⟨11.8⟩)), 141, 70, 7 + 5 * tramo(t, ⟨10.38⟩, ⟨11.8⟩), t);
  gusanoM(t, dy);
  // Paul: espera con los garfios, corre en «rides», los clava en «hooks», sube y en «folds» se pone de pie en el lomo
  const corre = ent(t, ⟨12.4⟩, ⟨13.6⟩), sube = ent(t, ⟨14.42⟩, ⟨15.3⟩), clava = t > ⟨14.36⟩, arriba = t > ⟨15.32⟩;
  let px = ri(lerp(64, 116, corre)), py = 150; if (clava) { px = ri(lerp(116, 198, sube)); py = Math.min(150, ri(lomoM(px + 7, dy) + 1)); }
  // los garfios: en la mano, clavados en el flanco, o clavados arriba (el pliegue abierto)
  const G = arriba ? [[214, 0], [224, 0]] : [[128, 0], [138, 0]];
  if (clava) for (const [gx] of G) { const gy = ri(lomoM(gx, dy)); if (arriba) { R.linea(gx - 4, gy + 1, gx + 4, gy + 2, PIEL[6]); R.linea(gx - 4, gy + 2, gx + 4, gy + 3, H('#e8a8a0')); R.linea(gx - 4, gy + 3, gx + 4, gy + 4, PIEL[0]); } }
  const manoP = clava ? [px + 15, py - 22] : t > ⟨13.7⟩ ? [px + 15, py - 24] : [px + 13, py - 16];
  const p = R.actor(PA.paul, px, py, t, { dir: 1, anda: (corre > 0 && corre < 1) || (sube > 0 && sube < 1), sostiene: manoP, sorpresa: t > ⟨11.8⟩ && t < ⟨12.4⟩, sonrisa: arriba });
  if (clava) for (const [gx] of G) { const gy = ri(lomoM(gx, dy)); garfio(gx, gy, gx - 6, gy - 20); cuerda(p.mano[0], p.mano[1], gx - 6, gy - 20, 2); }
  else for (const dx of [0, 4]) garfio(p.mano[0] + dx + 3, p.mano[1] + 6, p.mano[0] + dx - 3, p.mano[1] - 14);
  // el gag de Atom, AL DOBLE para que se lea de un vistazo: llega por la arena con sus dos garfios en alto, salta, se le
  // clavan en el flanco y se queda colgado BOCA ABAJO, dando botes (al final, ya quieto, sonríe)
  const FX = 256, ax = ri(lerp(342, 290, ent(t, ⟨13.0⟩, ⟨14.2⟩))), salta = tramo(t, ⟨15.0⟩, ⟨15.35⟩), colgado = t > ⟨15.35⟩;
  if (t > ⟨13.0⟩) { if (!colgado) { const ay = ri(lerp(153, lomoM(FX, dy) + 44, salta) - Math.sin(salta * Math.PI) * 30), a = AT.atom(R, ri(lerp(ax, FX, salta)), ay, t, { s: 2, dir: -1, pose: t < ⟨14.2⟩ ? 'camina' : salta > 0 ? 'brazos' : 'sostiene', cara: salta > 0 ? 'sorpresa' : 'sonrisa' });
      for (const m of [a.mano, a.mano1]) if (m) garfio(m[0] + 2, m[1] + 5, m[0] - 3, m[1] - 13); }
    else { const u = t - ⟨15.35⟩, bote = Math.sin(u * 12) * 4 * Math.exp(-u * 0.7) + Math.sin(t * 1.7) * 1, fy = ri(lomoM(FX, dy) + 5 + Math.max(-2, bote)), sw = ri(Math.sin(u * 7) * 4 * Math.exp(-u * 0.5)), fx = FX + sw;
      for (const gx of [FX - 8, FX + 8]) { const gy = ri(lomoM(gx, dy)); garfio(gx, gy, gx - 3, gy + 5); cuerda(gx - 3, gy + 5, fx + (gx - FX) * 0.5, fy + 1, 1); }
      atomVolteado(fx, fy, t, { dir: -1, pose: 'brazos', cara: u > 2.4 ? 'sonrisa' : 'sorpresa' }, 2);
      // las rayitas del bote, a los dos lados
      if (Math.abs(bote) > 1.2) for (const s of [-1, 1]) { R.linea(fx + s * 24, fy + 18, fx + s * 28, fy + 14, H('#fff4e0')); R.linea(fx + s * 25, fy + 26, fx + s * 30, fy + 25, H('#fff4e0')); }
      if (u < 0.8) icono('!', fx + 26, fy + 2, t, ⟨15.35⟩, H('#fff4c0'), 1); } }
  bermaM(t, 1 - tramo(t, ⟨11.8⟩, ⟨13.4⟩));
  // Stilgar y Chani en la cresta, con el martilleador; vitorean cuando Paul se pone de pie
  const viva = t > ⟨15.6⟩;
  martilleador(86, 150, t, t < ⟨12.3⟩ ? 1 : 0);
  R.actor(DR.stilgarDR, 30, 150, t, { dir: 1, brazos: viva, salto: viva ? ri(Math.max(0, Math.sin(t * 9)) * 3) : 0, sorpresa: t > ⟨11.8⟩ && t < ⟨12.6⟩, sonrisa: viva });
  R.actor(PA.chani, 48, 150, t, { dir: 1, brazos: viva, salto: viva ? ri(Math.max(0, Math.sin(t * 9 + 1.5)) * 3) : 0, sorpresa: t > ⟨11.8⟩ && t < ⟨12.6⟩, sonrisa: viva });
  T.planetaDelante(R, t, { encuadre: 'desierto', hora: 'dia' });
  // la explosión de arena al salir
  if (t > ⟨11.8⟩ && t < ⟨13.4⟩) { const u = tramo(t, ⟨11.8⟩, ⟨13.4⟩); for (let k = 0; k < 90; k++) { const x0 = 120 + hh(k, 1, 30) * 190, a = -1.57 + (hh(k, 2, 30) - 0.5) * 1.6, r = u * (20 + hh(k, 3, 30) * 50); tin(x0 + Math.cos(a) * r, 140 + Math.sin(a) * r + u * u * 60, H(k % 3 ? '#f8dcb0' : '#d8a060'), 0.9 * (1 - u)); } }
};

// ── M4 · LA TRIBU EN LA CRESTA (fondo local): bajo un cielo grande, la tribu salta y grita en «cheers»; al fondo el gusano
// se hunde en las dunas; Paul sube por la duna, Chani va hacia él (un corazón en «love»); en «prophet» le sale a Paul un
// halo dorado que Chani pincha con el dedo («but») y en «one of her own» le coge la mano y se lo lleva con los suyos ──
const crestaY = (x) => (x < 176 ? 152 - (x / 176) * 34 + Math.sin(x * 0.06) * 2 : 118 + (x - 176) * 0.16 + Math.sin(x * 0.05) * 1.5);
const m4fondo = () => {
  cieloT(0, 132, RAM('#3a64b4', '#4e7cc4', '#6c98d2', '#92b6e0', '#bcd2ea', '#e4e4e0', '#f4dcb4'), [66, 56, 46, 1.3]);
  dunasF([[118, 3, 0.03, 0.08, 1, RAM('#b4907c', '#c4a088', '#d4b494', '#e2c6a2'), 0], [126, 5, 0.022, 0.06, 3, RAM('#a87850', '#c08e5a', '#d8a868', '#ecc27e'), 1]], 1);
  // la gran duna de delante: cara de luz a la izquierda, cara de sombra a la derecha, rizaduras y huellas en la cresta
  for (let x = 0; x < 320; x++) { const c = crestaY(x); for (let y = ri(c); y < 180; y++) { const prof = y - c; let v = (x < 176 ? 4.3 : 1.9 + Math.max(0, (x - 176) / 300)) - prof * 0.012 + (hh(x >> 1, y, 4) - 0.5) * 0.4;
    if (prof < 1.2) v = x < 176 ? 5.4 : 4.6; if (prof > 4 && Math.sin(x * 0.45 + y * 1.6 + Math.sin(x * 0.04) * 5) > 0.87) v -= 0.8; R.pset(x, y, rampa(ARD, v, x, y)); } }
  // las rizaduras grandes (dos familias), el grano, las vetas de arena oscura que deja el viento
  for (let x = 0; x < 320; x++) { const c = crestaY(x); for (let y = ri(c) + 5; y < 180; y++) { const r1 = Math.sin(x * 0.21 - y * 0.62 + Math.sin(y * 0.05 + x * 0.01) * 4), r2 = Math.sin(x * 0.5 + y * 1.3 + Math.sin(x * 0.03) * 3);
    if (r1 > 0.9) R.pset(x, y, x < 176 ? ARD[2] : ARD[0]); else if (r1 > 0.72) R.pset(x, y, x < 176 ? ARD[5] : ARD[2]); else if (r2 > 0.95 && y > 150) R.pset(x, y, x < 176 ? ARD[3] : ARD[1]); if (hh(x, y, 11) < 0.012) R.pset(x, y, ROC[1]); } }
  // las huellas que suben por la cresta desde la derecha (Paul) y las de la tribu
  for (let k = 0; k < 18; k++) { const x = 312 - k * 7, y = ri(crestaY(x) + 3 + (k % 2) * 2); R.pset(x, y, ARD[0]); R.pset(x + 1, y, ARD[1]); R.pset(x, y + 1, ARD[1]); }
  for (let k = 0; k < 20; k++) { const x = 4 + k * 8 + ri(hh(k, 1, 5) * 4), y = ri(crestaY(x) + 6 + hh(k, 2, 5) * 4); R.pset(x, y, ARD[1]); R.pset(x + 1, y, ARD[2]); }
  for (const [px, py, rx, ry] of [[30, 172, 12, 6], [292, 168, 16, 7], [222, 176, 8, 3], [120, 176, 6, 3], [262, 150, 5, 2]]) pena(px, py, rx, ry, ROC, px, 1);
  // matas secas y un hueso de animal medio enterrado
  for (const [bx, by] of [[70, 170], [190, 158], [250, 174], [140, 152]]) for (let k = 0; k < 9; k++) { const a = -1.57 + (k - 4) * 0.3; R.linea(bx, by, ri(bx + Math.cos(a) * (5 + (k % 3) * 2)), ri(by + Math.sin(a) * (5 + (k % 3) * 2)), k % 2 ? H('#6a4a2a') : H('#8a6a3a')); }
  R.linea(98, 166, 108, 163, K); R.linea(98, 165, 108, 162, H('#f0e4cc')); R.disco(97, 166, 1, H('#f0e4cc')); R.disco(109, 162, 1, H('#f0e4cc'));
};
const m4 = (t) => {
  capa('m4', m4fondo);
  R.disco(66, 56, 8, H('#fff8e0')); R.disco(66, 56, 6, H('#ffffff'));
  nubes(t, [0, 22, 319, 118], [H('#ffffff'), H('#e4eef8'), H('#b4c4dc')], [[10, 38, 50, 2.0], [150, 58, 38, 3.6], [240, 30, 46, 1.4], [70, 84, 30, 5.2], [200, 92, 56, 2.6]]);
  for (let k = 0; k < 4; k++) pajaro(ri(230 - t * 7 + k * 9 + Math.sin(t + k) * 3), 70 + (k % 2) * 5, t, H('#3a3a4a'), k);
  // al fondo, el gusano se hunde en las dunas (el lomo anillado baja) y queda la polvareda
  { const u = ent(t, ⟨16.84⟩, ⟨18.6⟩), ry = 20 * (1 - u), cx = 262, base = 128;
    if (ry > 1) for (let x = cx - 44; x <= cx + 44; x++) { const q = (x - cx) / 44, yt = base - ry * Math.sqrt(Math.max(0, 1 - q * q)); for (let y = ri(yt); y < base; y++) { const an = (((x + t * 6) % 9) + 9) % 9; R.pset(x, y, rampa(PIEL, an < 1.5 ? 0.6 : 4.4 - (y - yt) * 0.15 - an * 0.2, x, y)); } }
    for (let k = 0; k < 70; k++) { const v = (t * 0.25 + hh(k, 1, 31)) % 1, x = cx - 50 + hh(k, 2, 31) * 100 - v * 30, y = base - 2 - v * 34 * hh(k, 3, 31); tin(x, y, H('#f0d8b0'), 0.55 * (1 - v) * (1 - tramo(t, ⟨19⟩, ⟨23⟩) * 0.7)); } }
  // la tribu en la cresta: saltan y alzan los brazos en «cheers» y otra vez en «one of her own»
  const viva = (t > ⟨16.95⟩ && t < ⟨18.7⟩) || t > ⟨21.7⟩;
  const TRIBU = [[PA.fremen, 26, {}], [PA.fremenMujer, 44, {}], [DR.stilgarDR, 62, {}], [PA.fremen, 82, { C: H('#8a7458'), c: H('#6a563e') }], [PA.fremenMujer, 100, { C: H('#6a7a8a'), c: H('#4a5a6a') }], [PA.fremen, 120, { C: H('#a08a62'), c: H('#7a6646') }]];
  TRIBU.forEach(([d, x], k) => { for (let i = -6; i < 10; i++) tin(x + 7 + i, ri(crestaY(x + 7)) + 2, K, 0.25); });
  TRIBU.forEach(([d, x, pal], k) => { const s = viva
 ? ri(Math.max(0, Math.sin(t * 8.5 + k * 1.3)) * 5) : 0; const a = R.actor(d, x, ri(crestaY(x + 7)) + 1, t, { dir: 1, brazos: viva && k !== 3, salto: s, sonrisa: viva || t > ⟨19.5⟩, habla: viva ? 1 : 0, pal, sostiene: k === 3 ? [x + 13, ri(crestaY(x + 7)) - 24 - s] : undefined });
    if (k === 3) { const [mx, my] = a.mano; R.linea(mx, my + 6, mx, my - 18, K); R.linea(mx + 1, my + 6, mx + 1, my - 18, H('#8a6a44')); for (let j = 0; j < 8; j++) for (let i = 0; i < 12; i++) { const yy = my - 18 + j + ri(Math.sin(t * 9 - i * 0.6) * (i / 5)); R.pset(mx + 2 + i, yy, j === 0 || j === 7 ? K : (i + j) % 6 === 0 ? H('#2a4a8a') : H('#3a6ab0')); } } });
  // Paul sube por la duna; Chani va a su encuentro
  const pw = ent(t, ⟨16.84⟩, ⟨18.4⟩), vuelven = ent(t, ⟨21.8⟩, ⟨23.0⟩), pX = ri(lerp(332, 196, pw) - 16 * vuelven), cw = ent(t, ⟨18.46⟩, ⟨19.2⟩), cX = ri(lerp(146, 174, cw) - 16 * vuelven);
  const mano = t > ⟨21.58⟩, dirJ = vuelven > 0 ? -1 : 0;
  const ch = R.actor(PA.chani, cX, ri(crestaY(cX + 7)) + 1, t, { dir: dirJ || 1, anda: (cw > 0 && cw < 1) || (vuelven > 0 && vuelven < 1), sonrisa: t > ⟨19.44⟩, dedo: t > ⟨20.75⟩ && t < ⟨21.25⟩, sostiene: mano ? [ri((cX + pX) / 2) + 8, ri(crestaY(cX + 14)) - 10] : undefined });
  const pa = R.actor(PA.paul, pX, ri(crestaY(pX + 7)) + 1, t, { dir: dirJ || -1, anda: (pw > 0 && pw < 1) || (vuelven > 0 && vuelven < 1), sonrisa: t > ⟨19.6⟩ && !(t > ⟨20.36⟩ && t < ⟨21.2⟩), sorpresa: t > ⟨20.4⟩ && t < ⟨21.0⟩, sostiene: mano ? [ri((cX + pX) / 2) + 8, ri(crestaY(cX + 14)) - 10] : undefined });
  ojosAz(pa, dirJ || -1);
  if (t > ⟨19.44⟩ && t < ⟨20.5⟩) { const u = tramo(t, ⟨19.44⟩, ⟨20.5⟩); corazon(ri((cX + pX) / 2 + 7), ri(crestaY(186) - 34 - u * 10), u < 0.15 ? 1 : 2); }
  // el halo de profeta sobre Paul: aparece en «prophet» y Chani lo pincha («but»)
  if (t > ⟨20.36⟩ && t < ⟨21.2⟩) { const hx = pa.cabeza[0], hy = pa.cabeza[1] - 4; R.halo(hx, hy, 10, RAM('#c89a3a', '#f0d070'), 0.7); for (let a = 0; a < 6.28; a += 0.2) R.pset(ri(hx + Math.cos(a) * 7), ri(hy + Math.sin(a) * 2), Math.sin(a + t * 6) > 0 ? H('#fff0a0') : H('#e8b840')); }
  if (t > ⟨21.2⟩ && t < ⟨21.8⟩) { const u = tramo(t, ⟨21.2⟩, ⟨21.8⟩), hx = pa.cabeza[0], hy = pa.cabeza[1] - 4; for (let k = 0; k < 12; k++) { const a = k / 12 * 6.28; tin(hx + Math.cos(a) * (7 + u * 14), hy + Math.sin(a) * (2 + u * 8) + u * u * 10, H('#fff0a0'), 1 - u); } }
  arenaVuela(t, [[150, 6, 0.012, 0.03, 0]], 26, H('#fff0d0'), 1, 7);
};
'''

# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# DR-MUADDIB · frase «jessica» (M5–M9)
# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
MUAD2 = r'''
// ── M5 · EL AGUA DE VIDA (sietch cuarto general): la vieja Fremen vierte el líquido azul de su odre (con el gusanito
// pintado) en el cuenco de Jessica; en «drinks» bebe y el cuenco brilla; en «poison» se le cae el cuenco, se pone rígida y
// cae al suelo con un anillo de luz azul; Chani corre; la vieja alza los brazos ──
const ODRE_P = { H: H('#b8b4ac'), h: H('#8a8680'), C: H('#4a3a3a'), c: H('#2e2424') };
const odre = (x, y, incl) => { x = ri(x); y = ri(y); const d = ri(incl * 3); R.disco(x, y + 4, 5, K); R.disco(x, y + 4, 4, H('#7a4a2a')); R.rect(x - 1 - d, y - 2, x + 1 - d, y, K); R.pset(x - d, y - 1, H('#9a6a3a')); R.pset(x - 2, y + 2, H('#b07a4a'));
  R.linea(x - 2, y + 5, x - 1, y + 4, AZULC); R.linea(x - 1, y + 4, x + 1, y + 6, AZULC); R.linea(x + 1, y + 6, x + 2, y + 5, AZULC); };
const cuenco = (x, y, brillo, t) => { x = ri(x); y = ri(y); if (brillo > 0) R.halo(x, y - 1, 8 + brillo * 10 + Math.sin(t * 9) * brillo * 2, AZULR, 0.9);
  R.linea(x - 4, y - 2, x + 4, y - 2, K); R.linea(x - 4, y - 1, x + 4, y - 1, AZUL); R.linea(x - 3, y - 2, x + 3, y - 2, AZULC); R.rect(x - 3, y, x + 3, y + 1, K); R.linea(x - 2, y, x + 2, y, H('#8a5a34')); R.linea(x - 1, y + 1, x + 1, y + 1, H('#5a3a22')); };
const m5 = (t) => {
  const g = T.sietch(R, t, { encuadre: 'cuarto' });
  const vierte = t > ⟨23.15⟩ && t < ⟨24.1⟩, bebe = t > ⟨24.15⟩ && t < ⟨26.25⟩, cae = t > ⟨26.6⟩, brillo = t < ⟨23.2⟩ ? 0.3 : t < ⟨26.25⟩ ? 0.5 + tramo(t, ⟨24.15⟩, ⟨26.2⟩) : 0;
  // Chani (con su candil) y la Fremen de la cuna miran; Chani corre hacia Jessica cuando cae
  const cw = ent(t, ⟨26.75⟩, ⟨27.5⟩), chx = ri(lerp(48, 66, cw));
  const ch = R.actor(PA.chani, chx, 150, t, { dir: 1, anda: cw > 0 && cw < 1, sorpresa: t > ⟨26.3⟩, sostiene: [chx + 14, 134] }); { const [mx, my] = ch.mano; R.rect(mx - 2, my, mx + 2, my + 2, K); R.rect(mx - 1, my, mx + 1, my + 1, H('#a8643a')); llama(mx, my - 1, t, 14, 0.7, 1); }
  const fm = R.actor(PA.fremenMujer, 198, 150, t, { dir: -1, sorpresa: t > ⟨26.3⟩ && t < ⟨27.6⟩, sostiene: t > ⟨26.3⟩ && t < ⟨27.6⟩ ? undefined : [190, 132], brazos: t > ⟨26.3⟩ && t < ⟨27.6⟩, pal: { C: H('#6a5a7a'), c: H('#4a3a5a') } });
  // la vieja Fremen con el odre
  const vx = 128, v = R.actor(PA.fremenMujer, vx, 150, t, { dir: -1, pal: ODRE_P, habla: (t > ⟨22.9⟩ && t < ⟨23.6⟩) || (t > ⟨27.2⟩) ? habla(t) : 0, brazos: t > ⟨27.25⟩, sostiene: t > ⟨27.25⟩ ? undefined : vierte ? [vx - 4, 128] : [vx - 2, 134] });
  if (t < ⟨27.25⟩) odre(v.mano[0] - 2, v.mano[1] - 2, vierte ? 1 : 0);
  if (t > ⟨27.25⟩) odre(vx + 18, 144, 0);
  // Jessica: sostiene el cuenco; lo llena, bebe, se le cae y cae
  const jx = 90;
  if (!cae) { const mano = bebe ? [jx + 13, 132] : [jx + 17, 137]; const j = R.actor(PA.jessica, jx, 150, t, { dir: 1, sostiene: t < ⟨26.25⟩ ? mano : undefined, sorpresa: t > ⟨26.25⟩, quieto: t > ⟨26.25⟩, triste: bebe && t > ⟨25.3⟩ });
    if (t < ⟨26.25⟩) cuenco(j.mano[0] + 1, j.mano[1] + (bebe ? 0 : 1), brillo, t);
    if (t > ⟨25.3⟩ && t < ⟨26.6⟩) R.halo(jx + 7, 136, 18 + Math.sin(t * 14) * 4, AZULR, 0.6); }

  else { tumbado(PA.jessica, 82, 150, t, {}); const u = tramo(t, ⟨26.6⟩, ⟨27.6⟩); if (u < 1) for (let a = 0; a < 6.28; a += 0.08) tin(104 + Math.cos(a) * (6 + u * 46), 144 + Math.sin(a) * (3 + u * 14), AZULC, 0.9 * (1 - u)); }
  if (vierte) for (let k = 0; k < 7; k++) { const u = ((t * 3 + k / 7) % 1); R.pset(ri(lerp(v.mano[0] - 6, jx + 18, u)), ri(lerp(v.mano[1] + 2, 136, u) - Math.sin(u * Math.PI) * 3), k % 2 ? AZULC : AZUL); }
  // el cuenco que cae y rueda
  if (t > ⟨26.25⟩) { const u = tramo(t, ⟨26.25⟩, ⟨26.55⟩), r = tramo(t, ⟨26.55⟩, ⟨27.6⟩); const x = ri(lerp(jx + 18, 116, u) + 10 * ease(r)), y = ri(lerp(137, 150, u * u) - Math.abs(Math.sin(r * 9)) * 2 * (1 - r)); cuenco(x, y, 0.3 * (1 - r), t); if (r < 1) for (let k = 0; k < 4; k++) R.pset(x - 6 - k * 3, 150, AZUL); }
  T.sietchDelante(R, t, { encuadre: 'cuarto' });
};

// ── M6 · LA CUEVA DE LAS MADRES (fondo local): la pared de manos pintadas de las antepasadas, tres hornacinas con lámparas
// y el estrado bajo un haz de luna. Jessica, tumbada, se levanta en «survives» con los ojos azules; en «reverend mother»
// la vieja alza los brazos y las mujeres arrodilladas también; en «pregnant» se enciende una lucecita en su vientre y en
// «Alia» la rodea una órbita ──
const ROCC = RAM('#120a0e', '#22141a', '#382222', '#54342c', '#744836', '#9a6444');
const m6fondo = () => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const dc = Math.hypot((x - 160) / 150, (y - 80) / 90); let v = 3.2 - dc * 2 + (hh(x >> 1, y >> 1, 5) - 0.5) * 0.7 + (hh(x >> 3, y >> 3, 6) - 0.5) * 0.8; if (Math.sin(y * 0.55 + Math.sin(x * 0.04) * 3) > 0.92) v -= 0.7; R.pset(x, y, rampa(ROCC, v, x, y)); }
  // el techo bajo en arco (oscuro) y la grieta por donde baja la luna
  for (let x = 0; x < 320; x++) { const yt = ri(16 + Math.pow(Math.abs(x - 160) / 160, 2) * 26); for (let y = 0; y < yt; y++) R.pset(x, y, rampa(ROCC, 0.6 + (hh(x >> 1, y, 3) - 0.5) * 0.6, x, y)); R.pset(x, yt, ROCC[3]); }
  // LAS MANOS PINTADAS de las antepasadas (ocre, rojo y blanco), en la pared del fondo
  // (manos en negativo: la pintura soplada alrededor de la mano deja su silueta en la roca; algunas, en positivo)
  const MANO = ['..#.#.#.', '..#.#.#.', '#.#.#.#.', '#.#.#.#.', '#.#####.', '#######.', '.######.', '.######.', '..#####.', '..####..'];
  const enMano = (i, j) => j >= 0 && j < MANO.length && i >= 0 && i < 8 && MANO[j][i] === '#';
  for (let k = 0; k < 24; k++) { const x = ri(46 + (k % 8) * 28 + hh(k, 1, 9) * 14), y = ri(34 + Math.floor(k / 8) * 26 + hh(k, 2, 9) * 10); if (x > 262 && y < 52) continue; if (Math.abs(x + 4 - 160) < 15 && y < 84) continue;
    const c = [H('#c8642a'), H('#a83a2a'), H('#e8dcc8'), H('#d88a3a')][k % 4], a = 0.6 + hh(k, 3, 9) * 0.3, neg = k % 3 !== 0, fl = k % 2;
    for (let j = -5; j < 15; j++) for (let i = -5; i < 13; i++) { const mi = fl ? 7 - i : i, dentro = enMano(mi, j), d = Math.hypot(i - 3.5, (j - 5) * 0.8);
      if (neg) { if (!dentro && d < 9 && hh(x + i, y + j, 2) < (1 - d / 9) * 1.4) tin(x + i, y + j, c, a); } else if (dentro) tin(x + i, y + j, c, a); } }
  // tres hornacinas con su lámpara de barro
  for (const [nx, ny] of [[74, 74], [160, 66], [246, 74]]) { R.disco(nx, ny, 9, K); R.rect(nx - 9, ny, nx + 9, ny + 14, K); R.disco(nx, ny, 8, H('#2a1612')); R.rect(nx - 8, ny, nx + 8, ny + 13, H('#2a1612')); R.rect(nx - 10, ny + 14, nx + 10, ny + 16, ROCC[4]); R.linea(nx - 10, ny + 14, nx + 10, ny + 14, ROCC[5]);
    R.rect(nx - 4, ny + 10, nx + 4, ny + 13, K); R.rect(nx - 3, ny + 10, nx + 3, ny + 12, H('#a8643a')); R.pset(nx - 2, ny + 10, H('#d89a6a')); }
  // telas tejidas colgadas a los lados (a la derecha, por debajo de la zona de Atom)
  for (const [x0, y0, x1] of [[2, 26, 26], [294, 52, 318]]) for (let y = y0; y < 150; y++) for (let x = x0; x <= x1; x++) { const f = Math.floor((y - y0) / 6); let c = [H('#7a2a22'), H('#c8842a'), H('#2a4a6a'), H('#e0c8a0')][f % 4]; if ((y - y0) % 6 === 0) c = K; if (x === x0 || x === x1) c = K; if (((x + y) % 7) === 0 && f % 2) c = H('#f0d8a8'); R.pset(x, y, mez(c, K, (x - x0) / (x1 - x0) * 0.4)); }
  // el suelo con la alfombra de rombos
  for (let y = 142; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(ROCC, 2.4 + (y - 142) * 0.02 + (hh(x >> 1, y, 7) - 0.5) * 0.6, x, y));
  for (let y = 152; y < 176; y++) for (let x = 84; x < 236; x++) { const d = (Math.abs(((x - 84) % 16) - 8) + Math.abs(((y - 152) % 12) - 6)); R.pset(x, y, y === 152 || y === 175 || x === 84 || x === 235 ? K : d < 3 ? H('#e0b060') : d < 6 ? H('#8a2a22') : H('#5a1a1a')); }
  // el estrado de piedra (tapa x 116–204, y 130) con triángulos tallados y su escalón
  for (let y = 130; y < 148; y++) { const esc = y >= 142, x0 = esc ? 106 : 116, x1 = esc ? 214 : 204; for (let x = x0; x <= x1; x++) { let v = (y === 130 || y === 142) ? 4.8 : 3.2 - (y % 6 === 0 ? 0.8 : 0) + (hh(x >> 1, y, 8) - 0.5) * 0.5; if (!esc && y > 133 && y < 140 && ((x - 116) % 10) < 9 - Math.abs((y - 136) * 1.4) && ((x - 116) % 10) > Math.abs((y - 136) * 1.4)) v = 1.4; R.pset(x, y, x === x0 || x === x1 ? K : rampa(ROCC, v, x, y)); } }
};
const m6 = (t) => {
  capa('m6', m6fondo);
  // el haz de luna que baja por la grieta hasta el estrado, con polvo
  for (let y = 18; y < 132; y++) { const u = (y - 18) / 114, x0 = ri(156 - u * 14), x1 = ri(166 + u * 14); for (let x = x0; x <= x1; x++) if (di(x, y) < 0.32) tin(x, y, H('#c8d8f0'), 0.35); }
  motasLuz(t, 140, 180, 30, 130, 22, H('#e8f0ff'));
  for (const [nx, ny, f] of [[74, 74, 0], [160, 66, 2], [246, 74, 4]]) llama(nx, ny + 9, t, 18, 0.8, f);
  // el humo del pebetero
  for (let k = 0; k < 10; k++) { const u = (t * 0.3 + k / 10) % 1; tin(98 + Math.sin(u * 7 + k) * 3 + u * 6, 140 - u * 40, H('#8a7a8a'), 0.5 * (1 - u)); }
  R.rect(94, 140, 102, 146, K); R.rect(95, 141, 101, 145, H('#8a6a3a')); R.pset(96, 141, H('#c8a060'));
  const sube = t > ⟨28.55⟩, rm = t > ⟨30.27⟩, vientre = t > ⟨31.41⟩, alia = t > ⟨32.99⟩;
  // la vieja reverenda madre: alza los brazos y se aparta un paso
  const vw = ent(t, ⟨30.6⟩, ⟨31.3⟩), vx = ri(lerp(180, 192, vw));
  R.actor(PA.fremenMujer, vx, 130, t, { dir: -1, pal: ODRE_P, brazos: rm && t < ⟨31.4⟩, anda: vw > 0 && vw < 1, habla: t > ⟨29.0⟩ && t < ⟨30.2⟩ ? habla(t) : 0, sonrisa: t > ⟨31.4⟩ });
  // Jessica: tumbada → de pie con un destello y los ojos azules
  const jx = 146;
  if (!sube) tumbado(PA.jessica, 130, 130, t, {});
  else { const j = R.actor(PA.jessica, jx, 130, t, { dir: 1, sorpresa: t < ⟨29.3⟩, sonrisa: vientre, sostiene: vientre ? [jx + 9, 122] : undefined }); ojosAz(j, 1);
    if (t < ⟨29.4⟩) { const u = tramo(t, ⟨28.55⟩, ⟨29.4⟩); R.halo(jx + 7, 116, 30 * (1 - u) + 6, RAM('#4a7ae0', '#b8dcff', '#ffffff'), 1 - u); }
    if (vientre) { const bx = jx + 8, by = 121, f = 1 + Math.sin(t * 5) * 0.5 + (alia ? pop(t, ⟨32.99⟩, 0.5) * 3 : 0); R.halo(bx, by, 6 + f * 2, AZULR, 0.8); R.disco(bx, by, 1, H('#ffffff')); R.pset(bx - 1, by, AZULC); R.pset(bx + 1, by, AZULC);
      if (alia) { AT.anillo(R, bx, by, 9, 4, t, tramo(t, ⟨32.99⟩, ⟨33.5⟩)); for (let k = 0; k < 5; k++) { const a = t * 2 + k * 1.26; R.pset(ri(bx + Math.cos(a) * 14), ri(by - 6 + Math.sin(a) * 6), H('#e8f4ff')); } } } }
  // las mujeres arrodilladas detrás del borde de roca de delante (asoman cabeza y hombros); alzan los brazos
  [[30, 0], [58, 1], [262, 2], [290, 3]].forEach(([x, k]) => R.actor(k % 2 ? PA.fremenMujer : PA.chani, x, 176, t, { dir: x < 160 ? 1 : -1, brazos: rm && t < ⟨32.2⟩ + k * 0.1, sorpresa: sube && t < ⟨29.4⟩, sonrisa: t > ⟨31.4⟩, pal: k === 2 ? { C: H('#6a5a7a'), c: H('#4a3a5a') } : k === 3 ? ODRE_P : undefined }));
  for (let x = 0; x < 320; x++) { const yt = ri(162 + Math.sin(x * 0.05) * 2 + (x > 110 && x < 210 ? 18 : 0)); for (let y = yt; y < 180; y++) R.pset(x, y, rampa(ROCC, (y - yt < 1 ? 4.6 : 2.2) + (hh(x >> 1, y, 9) - 0.5) * 0.6 + ((y + x) % 9 === 0 ? -0.6 : 0), x, y)); }
};

// ── M7 · LA GALERÍA DE LAS ANTEPASADAS (fondo local, en perspectiva): Jessica, de frente en primer término con las manos
// en el vientre; en «born knowing» bajan luces por el suelo desde el fondo hasta su vientre; en «ancestors» se encienden
// las lámparas de las paredes una tras otra, del fondo hacia ella, y junto a cada una aparece una antepasada; en «knew»
// la luz del vientre late fuerte ──
const VPX = 160, VPY = 74, ANC = [[1, 4.4, 0], [-1, 3.4, 1], [1, 2.6, 2], [-1, 2.0, 3], [1, 1.6, 4], [-1, 1.3, 5]];
const m7fondo = () => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const dx = x - VPX, dy = y - VPY, ax = Math.abs(dx) / 160, ay = Math.abs(dy) / 106, d = Math.max(ax, ay, 0.06), u = 1 / d;
    let v; if (d <= 0.065) { v = 4.2 - Math.hypot(dx, dy) * 0.05; R.pset(x, y, rampa(RAM('#3a2a3a', '#6a5a7a', '#8a8ab0', '#b8c8e8', '#e8f0ff'), v, x, y)); continue; }
    const luzP = Math.min(1.8, 2.6 / u), fr = (q) => ((q % 1) + 1) % 1;
    if (ax >= ay) { // las paredes: sillares en perspectiva (hiladas por altura, juntas por profundidad), con un zócalo
      const h = dy / d, fila = Math.floor(h / 14), ju = fr(u * 1.25 + fila * 0.5); v = 1.6 + luzP + (hh(ri(u * 2.5 + fila * 7), fila, 4) - 0.5) * 0.9 + (hh(x >> 1, y >> 1, 5) - 0.5) * 0.5;
      if (fr(h / 14) < 0.1 || ju < 0.06) v -= 1.4; else if (fr(h / 14) < 0.2) v += 0.4; if (h > 70) v -= 0.5; if (Math.abs(h - 62) < 2) v += 1; }
    else if (dy > 0) { // el suelo: losas, y la alfombra roja con su cenefa dorada por el centro
      const w = dx / d; if (Math.abs(w) < 28) { const b = Math.abs(w) > 23, pat = (Math.floor(u * 3) + Math.floor(w / 8)) % 2; R.pset(x, y, rampa(b ? RAM('#5a3a14', '#a8742a', '#e0b050') : pat ? RAM('#3a0e0e', '#6a1a16', '#8a2a1e') : RAM('#3a0e0e', '#5a1612', '#7a2418'), luzP + 0.6 + (hh(x, y, 3) - 0.5) * 0.4, x, y)); continue; }
      v = 1.6 + luzP + (hh(ri(u * 2), ri(w / 18), 6) - 0.5) * 0.7; if (fr(u * 1.2) < 0.05 || fr(w / 22) < 0.04) v -= 1.1; }
    else { const w = dx / d; v = 0.5 + luzP * 0.5 + (hh(x >> 1, y >> 1, 7) - 0.5) * 0.4; if (fr(u * 0.8) < 0.08) v += 0.9; if (fr(u * 0.8) < 0.04) v -= 0.6; if (Math.abs(w) < 4 && fr(u * 0.8) > 0.1) v -= 0.4; }
    // el resplandor azul del fondo
    const g = Math.max(0, 1 - Math.hypot(dx, dy * 1.4) / 60); R.pset(x, y, mez(rampa(ROCC, v, x, y), H('#6a8ad8'), g * g * 0.6)); }
  // las hornacinas de las lámparas (apagadas) en las dos paredes
  for (const [s, u] of ANC) { const x = ri(VPX + s * 150 / u), y = ri(VPY - 22 / u), r = Math.max(1, ri(9 / u)); R.disco(x, y, r + 1, K); R.rect(x - r - 1, y, x + r + 1, y + ri(2 * r), K); R.disco(x, y, r, H('#1a0e10')); R.rect(x - r, y, x + r, y + ri(2 * r) - 1, H('#1a0e10')); }
};
const m7 = (t) => {
  capa('m7', m7fondo);
  // las antepasadas y sus lámparas, del fondo hacia delante (en «ancestors»)
  ANC.forEach(([s, u, k]) => { const ta = ⟨35.0⟩ + k * 0.3, a = tramo(t, ta, ta + 0.35); if (a <= 0) return; const lx = ri(VPX + s * 150 / u), ly = ri(VPY - 22 / u), r = Math.max(1, 9 / u);
    llama(lx, ly + ri(r * 1.4), t, ri(30 / u), Math.max(0.4, 1.6 / u), k); const gx = ri(VPX + s * 96 / u), gy = ri(VPY + 106 / u);

    R.halo(gx, ri(gy - 20 / u), ri(14 / u), AZULR, 0.45 * a); fantasma(gx, gy, 28 / u, 0.7 * a, k % 2 ? H('#9ab8f0') : H('#d8e4ff')); if (a < 1) AT.anillo(R, gx, gy - 14 / u, ri(10 / u) + 2, ri(12 / u) + 2, t, a); });
  // las luces que bajan por el suelo hasta el vientre (desde «born knowing»)
  const fl = tramo(t, ⟨34.5⟩, ⟨35.2⟩) * (1 - tramo(t, ⟨37.4⟩, ⟨38.0⟩));
  if (fl > 0) for (let k = 0; k < 16; k++) { const u = (t * 0.45 + k / 16) % 1, d = lerp(0.08, 0.86, u * u), x = VPX + Math.sin(k * 2.3) * 22 * d * (1 - u), y = VPY + 106 * d * 0.9 - u * 10; tin(x, y, k % 3 ? AZULC : H('#ffffff'), fl * (0.4 + u * 0.6)); if (u > 0.6) tin(x + 1, y, AZULC, fl * 0.5); }
  // Jessica, de cara, con las manos en el vientre
  const jx = 152, j = R.actor(PA.jessica, jx, 170, t, { dir: 1, sostiene: [jx + 9, 158], sonrisa: t > ⟨36.9⟩, habla: 0 }); ojosAz(j, 1);
  const f = 1 + Math.sin(t * 5) * 0.4 + tramo(t, ⟨34.0⟩, ⟨36.9⟩) * 1.2 + pop(t, ⟨36.89⟩, 0.6) * 4;
  R.halo(jx + 8, 159, 6 + f * 3, AZULR, 0.85); R.disco(jx + 8, 159, 1, H('#ffffff')); R.pset(jx + 7, 159, AZULC); R.pset(jx + 9, 159, AZULC);
  if (t > ⟨36.89⟩ && t < ⟨37.8⟩) AT.anillo(R, jx + 8, 159, 14, 6, t, tramo(t, ⟨36.89⟩, ⟨37.4⟩));
  motasLuz(t, 120, 200, 90, 170, 14, H('#c8d8ff'), 6);
};

// ── M8 · LA PROFECÍA VIAJA AL SUR (sietch sala entrada, ocaso): llega por la arena una caravana de Fremen del sur (ropas
// teñidas de azul); Jessica, en la repisa, les habla; en «prophecy» alza los brazos y sale en el cielo el sol de la
// profecía; en «among the tribes» se parte en chispas que vuelan a los campamentos lejanos, que se encienden uno a uno;
// en «south» los de abajo alzan los brazos ──
const CAMPOS = [[24, 120], [52, 116], [86, 121], [118, 117], [150, 122]];
const solProf = (x, y, t, s = 1) => { R.halo(x, y, 14 * s + Math.sin(t * 4) * 2, RAM('#c87a2a', '#f0c060', '#fff0b0'), 0.9); for (let k = 0; k < 8; k++) { const a = k * 0.785 + t * 0.5; R.linea(ri(x + Math.cos(a) * 6 * s), ri(y + Math.sin(a) * 6 * s), ri(x + Math.cos(a) * 10 * s), ri(y + Math.sin(a) * 10 * s), k % 2 ? H('#ffe08a') : H('#f0a040')); }
  R.disco(x, y, ri(4 * s) + 1, K); R.disco(x, y, ri(4 * s), H('#ffd060')); R.disco(x, y, ri(2 * s), H('#fff8e0')); R.pset(x, y, AZUL); };
const m8 = (t) => {
  T.sietch(R, t, { encuadre: 'sala', camara: 'entrada' });
  const profe = t > ⟨39.83⟩, chisp = tramo(t, ⟨40.35⟩, ⟨41.6⟩), sur = t > ⟨41.57⟩;
  // los campamentos lejanos que se encienden (una tienda y su fuego)
  CAMPOS.forEach(([cx, cy], k) => { const ta = ⟨40.75⟩ + k * 0.18; if (t < ta) return; R.poligono([[cx - 3, cy], [cx, cy - 4], [cx + 3, cy]], H('#4a3a3a')); R.pset(cx, cy - 3, H('#8a6a5a')); llama(cx + 5, cy, t, 7, 0.4, k); if (t < ta + 0.4) AT.anillo(R, cx + 3, cy - 2, 6, 3, t, tramo(t, ta, ta + 0.4)); });
  // Jessica en la repisa (x 220, y 70)
  const j = R.actor(PA.jessica, 213, 70, t, { dir: -1, habla: t < ⟨39.8⟩ || (t > ⟨40.6⟩ && t < ⟨42.3⟩) ? habla(t, ⟨38.1⟩) : 0, brazos: profe && t < ⟨40.9⟩, dedo: t > ⟨40.9⟩ && t < ⟨41.8⟩ }); ojosAz(j, -1);
  if (profe && chisp < 0.3) solProf(220, 34, t, 1 + pop(t, ⟨39.83⟩, 0.3) * 0.3);
  if (chisp > 0 && chisp < 1) CAMPOS.forEach(([cx, cy], k) => { const u = cl1((chisp - k * 0.1) / 0.6); if (u <= 0 || u >= 1) return; const x = lerp(220, cx + 5, u), y = lerp(34, cy - 2, u) - Math.sin(u * Math.PI) * 26; R.halo(ri(x), ri(y), 5, RAM('#c87a2a', '#ffe08a'), 0.9); R.pset(ri(x), ri(y), H('#ffffff')); for (let q = 1; q < 6; q++) tin(x - (cx + 5 - 220) * 0.012 * q * 3, y + q * 1.2, H('#ffd060'), 0.6 - q * 0.1); });
  // la caravana del sur: llegan andando y se paran mirando a la repisa
  [[PA.fremen, 66], [PA.fremenMujer, 86], [PA.fremen, 106], [PA.fremenMujer, 126], [PA.fremen, 150]].forEach(([d, x], k) => { const w = ent(t, ⟨38.0⟩ + k * 0.08, ⟨39.6⟩ + k * 0.08), X = ri(lerp(x - 120, x, w));
    if (X < -18) return; R.actor(d, X, 152, t, { dir: 1, anda: w < 1, brazos: sur && t < ⟨46.8⟩ && k !== 2, sorpresa: profe && t < ⟨40.4⟩, sonrisa: sur, pal: { C: [H('#3a5a8a'), H('#2e4e7a'), H('#4a6a9a')][k % 3], c: H('#24385a') }, sostiene: k === 2 ? [X + 12, 130] : undefined });
    if (k === 2) { const mx = X + 12; R.linea(mx, 150, mx, 124, K); R.linea(mx + 1, 150, mx + 1, 124, H('#8a6a44')); } });
  T.sietchDelante(R, t, { encuadre: 'sala', camara: 'entrada' });
};

// ── M9 · LA ATALAYA DEL SUR (fondo local): un vigía junto a su santuario de piedra mira el horizonte; en «waited» el cielo
// corre: días y noches pasan volando, las dunas cambian y el vigía es otro en cada vuelta (las generaciones); en
// «messiah» se para al alba, sale una estrella en el horizonte y el vigía se levanta con los brazos en alto ──
const DIA = RAM('#3a6ab8', '#5a86c8', '#86a8d8', '#b8c8e0', '#ecd8b8'), NOCHE = RAM('#06081a', '#0c1030', '#141c48', '#22305e', '#3a3a6a');
const m9fondo = () => {
  dunasF([[118, 3, 0.03, 0.07, 2, RAM('#b49478', '#c8a684', '#d8b890', '#e8cc9e'), 0], [132, 6, 0.02, 0.05, 5, RAM('#a87448', '#c08a52', '#d8a464', '#ecc07c'), 1], [150, 7, 0.014, 0.04, 1, RAM('#8a5a38', '#ac7444', '#c88e52', '#dca664', '#ecbe7c'), 1]], 1);
  // una meseta lejana a la derecha, azulada por la distancia
  for (let x = 222; x < 320; x++) { const yt = ri(98 + Math.abs(x - 270) * 0.1 + (x < 232 ? (232 - x) * 1.6 : 0) + Math.sin(x * 0.4) * 0.8); for (let y = yt; y < 122; y++) R.pset(x, y, rampa(RAM('#8a7c8a', '#a08e94', '#b8a49e'), 1.4 - (x - 222) / 98 * 0.8 + (((y + (x >> 2)) % 6) === 0 ? -0.6 : 0), x, y)); }
  // la aguja de roca (izquierda): bandas de estratos de dos colores, cornisas que sobresalen, grietas, luz por la izquierda
  const ESTR = [ROC, RAM('#3a2420', '#5a3a2e', '#7e5640', '#a07254', '#c4946c', '#dcb488')];
  for (let y = 34; y < 180; y++) { const banda = Math.floor((y - 34) / 9), cor = (y - 34) % 9 === 0, w = 13 + (y - 34) * 0.16 + Math.sin(banda * 2.1) * 3 + (cor ? 2 : 0), cx = 56 + Math.sin(y * 0.05) * 3;
    for (let x = ri(cx - w); x <= ri(cx + w); x++) { const u = (x - (cx - w)) / (2 * w); let v = 4.4 - u * 3 + (hh(x >> 1, y >> 1, 3) - 0.5) * 0.6 + (cor ? 1 : 0) + ((y - 34) % 9 === 8 ? -1 : 0); if (hh(ri(x / 3), banda, 9) < 0.18 && !cor) v -= 1.2; if (Math.abs(x - cx - 4 + Math.sin(y * 0.3) * 2) < 0.6 && banda % 3 === 1) v = 0.6;
      R.pset(x, y, x === ri(cx - w) || x === ri(cx + w) ? K : rampa(ESTR[banda % 2], v, x, y)); } }
  R.rect(50, 30, 62, 34, K); R.rect(51, 31, 61, 33, ROC[4]);
  // el suelo de roca de delante
  for (let x = 0; x < 320; x++) { const yt = ri(152 + Math.sin(x * 0.04) * 3 - (x < 140 ? 4 : 0)); for (let y = yt; y < 180; y++) R.pset(x, y, rampa(ROC, (y - yt < 1 ? 4.8 : 3) + (hh(x >> 1, y, 4) - 0.5) * 0.8 + (Math.sin(x * 0.3 + y) > 0.9 ? -0.9 : 0), x, y)); }
  // el santuario: un mojón de piedras con una losa encima, y rayas grabadas (las cuentas de los que esperaron)
  for (let j = 0; j < 5; j++) { const w = 10 - j * 1.5, y = 150 - j * 4; for (let i = -w; i <= w; i++) for (let q = 0; q < 4; q++) R.pset(ri(128 + i), y - q, q === 0 || Math.abs(i) > w - 1 ? K : rampa(ROC, 3.2 - i / w + (hh(ri(i / 3), j, 3) - 0.5), 128 + i, y - q)); }
  R.rect(118, 128, 138, 130, K); R.rect(119, 128, 137, 129, ROC[4]);
  for (let k = 0; k < 9; k++) R.linea(120 + k * 2, 140, 120 + k * 2, 144, ROC[0]);
  // en el suelo: guijarros, una mata, un cántaro, una alfombrilla enrollada y el bastón del vigía
  for (const [px, py, rx, ry] of [[24, 170, 9, 4], [200, 168, 7, 3], [286, 174, 14, 5], [160, 176, 5, 2]]) pena(px, py, rx, ry, ROC, px, 1);
  for (let k = 0; k < 9; k++) { const a = -1.57 + (k - 4) * 0.3; R.linea(236, 162, ri(236 + Math.cos(a) * (6 + (k % 3) * 2)), ri(162 + Math.sin(a) * (6 + (k % 3) * 2)), k % 2 ? H('#5a3a22') : H('#7a5a34')); }
  cantaro(146, 143); R.rect(70, 146, 86, 150, K); R.rect(71, 147, 85, 149, H('#8a2a22')); for (let x = 72; x < 85; x += 3) R.pset(x, 148, H('#e0b060'));
  R.linea(116, 150, 112, 120, K); R.linea(117, 150, 113, 120, H('#8a6a44'));
};
const m9 = (t) => {
  const fase = 0.32 + 2.93 * ent(t, ⟨43.0⟩, ⟨45.9⟩), f = ((fase % 1) + 1) % 1, e = Math.sin((f - 0.25) * 6.283), b = cl1(e * 1.6 + 0.45), gen = Math.min(3, Math.floor(fase + 0.25));
  // el cielo: mezcla de día y noche, el sol y la luna en sus arcos, estrellas
  for (let y = 0; y < 140; y++) for (let x = 0; x < 320; x++) { const v = y / 140 * 4 + (hh(x >> 3, y >> 2, 3) - 0.5) * 0.35; R.pset(x, y, mez(rampa(NOCHE, v, x, y), rampa(DIA, v, x, y), b)); }
  if (b < 0.6) estrellasF(120, 60, 5, [mez(H('#8a8ab0'), H('#2a3060'), b), mez(H('#ffffff'), H('#4a5a8a'), b * 1.5)]);
  const arco = (g) => { const q = ((g - 0.25) % 1 + 1) % 1; return [lerp(300, 20, q * 2 > 1 ? 1 : q * 2), 132 - Math.sin(q * Math.PI * 2 > Math.PI ? 0 : q * Math.PI * 2) * 100]; };
  { const [sx, sy] = arco(f); if (e > -0.1 && !(sx > 274 && sy < 48)) { R.halo(ri(sx), ri(sy), 14, RAM('#f0a860', '#fff0c0'), 0.8); R.disco(ri(sx), ri(sy), 5, H('#fff8e0')); } }
  { const [mx, my] = arco((f + 0.5) % 1); if (e < 0.1 && !(mx > 274 && my < 48)) luna(ri(mx), ri(my), 6); }
  nubes(t * (1 + 6 * (t > ⟨43.0⟩ && t < ⟨45.9⟩ ? 1 : 0)), [0, 22, 319, 110], [mez(H('#203050'), H('#ffffff'), b), mez(H('#182440'), H('#e0e8f0'), b), mez(H('#101830'), H('#a8b8d0'), b)], [[30, 50, 40, 6], [200, 70, 52, 4], [120, 90, 30, 9]]);
  // el resto del dibujo (dunas, aguja, santuario), oscurecido según la hora
  { const B = capaB('m9', m9fondo), P = R.buf, o = (1 - b) * 0.7; for (let i = 320 * 112; i < 320 * 180; i++) { const c = B[i]; if (c >>> 24) P[i] = o > 0.02 ? mez(c, 0xff3a1a10 >>> 0, o) : c; } for (let i = 0; i < 320 * 112; i++) { const c = B[i]; if (c >>> 24) P[i] = o > 0.02 ? mez(c, 0xff3a1a10 >>> 0, o) : c; } }
  // la lámpara del santuario
  llama(128, 127, t, b < 0.5 ? 26 : 12, 0.8, 2);
  // el vigía de cada generación (otro en cada vuelta) y, en «messiah», se levanta con los brazos en alto
  const VIG = [[PA.fremen, ODRE_P], [PA.fremenMujer, { C: H('#3a5a8a'), c: H('#24385a') }], [PA.fremen, { C: H('#7a6a52'), c: H('#5a4a3a') }], [DR.stilgarDR, {}]], mes = t > ⟨46.13⟩;
  const [d, pal] = VIG[gen]; R.actor(d, 96, 150, t, { dir: 1, pal, brazos: mes, sorpresa: mes && t < ⟨46.5⟩, sonrisa: mes && t > ⟨46.5⟩, quieto: t > ⟨43.0⟩ && t < ⟨45.9⟩ });
  if (t > ⟨43.0⟩ && t < ⟨45.9⟩) for (let k = 0; k < 6; k++) tin(102 + Math.sin(t * 40 + k) * 6, 130 + k * 3, H('#ffffff'), 0.25);
  if (mes) { const u = tramo(t, ⟨46.13⟩, ⟨46.8⟩); solProf(250, ri(124 - u * 10), t, 0.6 + u * 0.4); }
};
'''

# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# DR-MUADDIB · frase «feyd» (M10–M12); M13 va aparte porque dr-azafran lo congela
# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
MUAD3 = r'''
// ── M10 · LA PIEZA NUEVA (giedi arena general): el rastrillo de la puerta central sube; los dos guardias con sus
// estandartes; Feyd sale andando del túnel y en «Feyd-Rautha» se planta en el ruedo con los brazos en alto: el público
// se pone en pie ──
const estandarte = (mx, my, t, k = 0) => { R.linea(mx, my + 8, mx, my - 22, K); R.linea(mx + 1, my + 8, mx + 1, my - 22, H('#5a5a64')); R.pset(mx, my - 23, H('#c8a040'));
  for (let j = 0; j < 14; j++) for (let i = 0; i < 9; i++) { const yy = my - 21 + j + ri(Math.sin(t * 5 - i * 0.5 + k) * (i / 6)), xx = mx + 2 + i; R.pset(xx, yy, j === 0 || j === 13 || i === 8 ? K : H('#1a1620')); }
  R.poligono([[mx + 4, my - 10], [mx + 6, my - 15], [mx + 8, my - 10]], H('#c8a040')); };
const m10 = (t) => {
  const mult = (u) => ent(u, ⟨50.45⟩, ⟨50.95⟩) * 0.9 + 0.1;
  T.giedi(R, t, { encuadre: 'arena', multitud: mult });
  // la puerta central: el túnel oscuro con antorchas y el rastrillo que sube
  { const sube = ent(t, ⟨47.7⟩, ⟨48.9⟩), X0 = 148, X1 = 172, Y0 = 114, Y1 = 131; R.recorte([X0, Y0, X1, Y1]);
    for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const arco = y - Y0 < 4 - Math.sqrt(Math.max(0, 144 - (x - 160) ** 2)) / 3; if (arco) continue; R.pset(x, y, rampa(RAM('#06060a', '#14121a', '#2a2228', '#4a3428'), 0.6 + (y - Y0) * 0.06 + (hh(x, y, 4) - 0.5) * 0.4 + (sube > 0.3 ? Math.max(0, 1 - Math.abs(x - 160) / 10) * 0.8 : 0), x, y)); }
    const off = ri(sube * 18); for (let x = X0 + 1; x < X1; x += 4) R.linea(x, Y0 - off, x, Y1 - off, H('#3a3a44')); for (let y = Y0 + 3; y < Y1; y += 5) R.linea(X0, y - off, X1, y - off, H('#2a2a32')); for (let x = X0 + 1; x < X1; x += 4) R.pset(x, Y1 - off + 1, H('#8a8a94'));
    R.recorte(null); if (sube > 0.2) { llama(151, 121, t, 8, 0.5, 1); llama(169, 121, t, 8, 0.5, 2); } }
  // los dos guardias Harkonnen con sus estandartes, a los lados de la puerta
  // (en «Feyd-Rautha» alzan los estandartes de golpe y los vuelven a bajar)
  const alzan = ent(t, ⟨50.5⟩, ⟨50.7⟩) * (1 - ent(t, ⟨51.2⟩, ⟨51.5⟩));
  for (const [gx, d, k] of [[124, 1, 0], [182, -1, 1]]) { const a = R.actor(DR.harkonnenDR, gx, 142, t, { dir: d, sostiene: [gx + (d > 0 ? 13 : 2), ri(128 - alzan * 8)], enfado: alzan > 0.5 }); estandarte(a.mano[0], a.mano[1], t, k); }
  // el esclavo que rastrilla la arena del ruedo: avanza dejando surcos; cuando sale Feyd se asusta y se va corriendo
  { const huye = ent(t, ⟨50.0⟩, ⟨51.4⟩), rx = ri(lerp(34, 92, tramo(t, ⟨47.2⟩, ⟨49.9⟩)) - huye * 130), ry = 151;
    for (let x = 30; x < Math.min(rx - 6, 92); x++) for (const yy of [ry - 1, ry + 1]) tin(x, yy, H('#5a4a3a'), 0.35);
    if (huye > 0) { R.linea(70, 151, 90, 150, H('#6a4a2a')); R.linea(70, 148, 70, 153, K); }   // el rastrillo, tirado
    if (rx > -12) { const r = R.actor(EL.obrero, rx, ry, t, { dir: huye > 0 ? -1 : 1, anda: true, pal: { C: H('#5a5048'), c: H('#3a342e') }, sostiene: huye > 0 ? undefined : [rx + 12, ry - 12], sorpresa: huye > 0 });
      if (huye === 0) { const hx = rx - 8, hy = ry - 1; R.linea(r.mano[0], r.mano[1], hx, hy, H('#6a4a2a')); R.linea(hx, hy - 4, hx, hy + 2, K); for (let j = -4; j <= 2; j += 2) R.pset(hx - 1, hy + j, K); } } }
  // Feyd sale del túnel y se planta en «Feyd-Rautha»
  if (t > ⟨49.0⟩) { const w = ent(t, ⟨49.0⟩, ⟨50.4⟩), fy = ri(lerp(132, 152, w)), arriba = t > ⟨50.56⟩;
    R.actor(DR.feydDR, 153, fy, t, { dir: 1, anda: w > 0 && w < 1, brazos: arriba, sonrisa: arriba, enfado: !arriba }); }
  T.giediDelante(R, t, { encuadre: 'arena', multitud: mult });
};

// ── M11 · EL SOBRINO (giedi arena palco): el barón, en el palco, lo señala en «nephew»; Feyd sonríe torcido en «cruel» y en
// «theatrical» da una vuelta y abre los brazos (el público se levanta); en «raised to inherit» el barón alza el medallón del
// triángulo y se lo tira: Feyd lo atrapa en «everything» y lo levanta ──
const medallon = (x, y, t) => { x = ri(x); y = ri(y); R.halo(x, y, 6 + Math.sin(t * 8), RAM('#8a6a2a', '#f0d070'), 0.6); R.disco(x, y, 4, K); R.disco(x, y, 3, H('#c8a040')); R.poligono([[x - 2, y + 1], [x, y - 2], [x + 2, y + 1]], H('#fff0a0')); R.pset(x - 2, y - 2, H('#ffffff')); };
const m11 = (t) => {
  const mult = (u) => 0.15 + 0.85 * ent(u, ⟨54.0⟩, ⟨54.4⟩) * (1 - 0.5 * tramo(u, ⟨55.0⟩, ⟨56.0⟩));
  T.giedi(R, t, { encuadre: 'arena', camara: 'palco', multitud: mult });
  const alza = t > ⟨54.66⟩ && t < ⟨55.0⟩, tira = tramo(t, ⟨55.0⟩, ⟨55.48⟩);
  R.actor(DR.harkonnenDR, 122, 86, t, { dir: 1 }); R.actor(DR.harkonnenDR, 196, 86, t, { dir: -1 });
  const bar = R.actor(DR.baronDR, 158, 86, t, { dir: 1, habla: t > ⟨51.7⟩ && t < ⟨53.0⟩ ? habla(t) : 0, dedo: t > ⟨52.0⟩ && t < ⟨52.9⟩, sonrisa: t > ⟨53.0⟩, sostiene: alza ? [176, 60] : undefined });
  T.giediDelante(R, t, { encuadre: 'arena', camara: 'palco', multitud: mult });
  // Feyd en el ruedo: sonrisa torcida, la vuelta teatral, los brazos abiertos y la atrapada
  const fx = 150, gira = t > ⟨53.54⟩ && t < ⟨54.0⟩, coge = t > ⟨55.3⟩;
  const f = R.actor(DR.feydDR, fx, 162, t, { dir: gira ? (Math.floor(t * 14) % 2 ? 1 : -1) : 1, sonrisa: t > ⟨52.92⟩, enfado: t > ⟨52.92⟩ && t < ⟨53.5⟩, brazos: t > ⟨54.0⟩ && t < ⟨54.7⟩, salto: t > ⟨54.0⟩ && t < ⟨54.3⟩ ? 2 : 0, sostiene: coge ? (t < ⟨55.6⟩ ? [fx + 15, 140] : [fx + 13, 128]) : undefined });
  if (gira) for (let k = 0; k < 8; k++) { const a = t * 20 + k * 0.8; tin(fx + 7 + Math.cos(a) * 12, 150 + Math.sin(a) * 3, H('#e8e4dc'), 0.6); }
  if (alza) medallon(176, 58, t);
  if (tira > 0 && tira < 1) { const x = lerp(176, fx + 15, tira), y = lerp(58, 140, tira) - Math.sin(tira * Math.PI) * 30; medallon(x, y, t); for (let q = 1; q < 5; q++) tin(x - (fx - 161) * 0.02 * q, y - q * 3, H('#f0d070'), 0.5 - q * 0.1); }
  if (coge) { medallon(f.mano[0], f.mano[1] - 3, t); if (t < ⟨56.0⟩) AT.anillo(R, f.mano[0], f.mano[1] - 3, 9, 9, t, tramo(t, ⟨55.48⟩, ⟨55.9⟩)); }
};

// ── M12 · EL ASALTO (fondo local, mediodía): una cosechadora trabaja en el llano; en «raid» tres Fremen saltan desde la
// cresta a su techo; abren la escotilla y los operarios huyen; en «one after another» revientan de polvo las dos
// cosechadoras lejanas; en «until» se para y la arena empieza a tragársela; los Fremen saltan a la arena ──
const m12fondo = () => {
  cieloT(0, 112, RAM('#7a94b8', '#98aac4', '#b8c0c8', '#d8d0c0', '#eedcb8'), [150, 20, 90, 0.9]);
  dunasF([[104, 3, 0.03, 0.07, 3, RAM('#b49478', '#c8a684', '#d8b890', '#e8cc9e'), 0], [116, 5, 0.02, 0.05, 1, RAM('#a87448', '#c08a52', '#d8a464', '#ecc07c'), 1]], -1);
  for (let x = 0; x < 320; x++) { const yt = ri(130 + Math.sin(x * 0.02) * 3); for (let y = yt; y < 180; y++) { let v = 3 + (y - yt) * 0.012 + (hh(x >> 1, y, 4) - 0.5) * 0.4; if (Math.sin(x * 0.35 + y * 1.4 + Math.sin(x * 0.03) * 4) > 0.86) v -= 0.7; R.pset(x, y, rampa(ARD, v, x, y)); } }
  // la cresta de roca de la izquierda (desde donde saltan)
  for (let x = 0; x < 112; x++) { const yt = ri(120 + Math.pow(x / 112, 2.2) * 50 + Math.sin(x * 0.3) * 1.5); for (let y = yt; y < 180; y++) { const p = y - yt, banda = Math.floor((y + x * 0.3) / 7);
    let v = (p < 1.5 ? 4.8 : p < 4 ? 4 : 3.2 - (x / 112) * 1.2) + (hh(x >> 1, y >> 1, 6) - 0.5) * 0.7 + (banda % 2 ? 0.4 : -0.2); if (((y + x * 0.3) % 7) < 1) v -= 1; if (hh(ri(x / 3), banda, 7) < 0.12) v -= 1.1; if (hh(x, y, 8) < 0.01) v = 5;
    R.pset(x, y, rampa(ROC, v, x, y)); } }
  for (const [px, py, rx, ry] of [[20, 150, 9, 5], [60, 168, 11, 6], [96, 176, 8, 4]]) pena(px, py, rx, ry, ROC, px, 1);
  // huellas y rodadas viejas en la arena, y matas
  for (let k = 0; k < 30; k++) { const x = 116 + k * 7, y = 166 + ri(Math.sin(k * 0.5) * 3); R.pset(x, y, ARD[1]); R.pset(x + 3, y + 1, ARD[1]); }
  for (let x = 110; x < 320; x++) { const y = ri(150 + Math.sin(x * 0.02) * 4); if ((x >> 1) % 3) { R.pset(x, y, ARD[1]); R.pset(x, y + 4, ARD[1]); } }
  for (const [bx, by] of [[130, 140], [280, 150], [230, 176]]) for (let k = 0; k < 8; k++) { const a = -1.57 + (k - 3.5) * 0.32; R.linea(bx, by, ri(bx + Math.cos(a) * (5 + (k % 3) * 2)), ri(by + Math.sin(a) * (5 + (k % 3) * 2)), k % 2 ? H('#6a4a2a') : H('#8a6a3a')); }
  for (const [px, py, rx, ry] of [[150, 170, 8, 4], [300, 172, 12, 5], [240, 140, 5, 2]]) pena(px, py, rx, ry, ROC, px, 1);
  for (let k = 0; k < 6; k++) R.linea(120 + k * 30, 160 + (k % 2) * 4, 140 + k * 30, 158 + (k % 2) * 4, ARD[1]);
};
const lejana = (x, y, t, revienta) => { x = ri(x); y = ri(y); R.rect(x - 8, y - 2, x + 8, y, K); for (let i = -7; i <= 7; i++) R.pset(x + i, y - 1, (i + ri(t * 8)) % 3 ? COSM[1] : COSM[3]); R.poligono([[x - 7, y - 2], [x - 6, y - 8], [x + 5, y - 8], [x + 8, y - 2]], K); R.poligono([[x - 6, y - 3], [x - 5, y - 7], [x + 4, y - 7], [x + 7, y - 3]], COSM[3]); R.linea(x - 5, y - 7, x + 4, y - 7, COSM[5]); R.rect(x + 3, y - 11, x + 4, y - 8, COSM[2]); R.rect(x - 4, y - 10, x - 1, y - 8, COSM[4]);
  if (revienta <= 0) { for (let k = 0; k < 6; k++) { const v = (t * 0.5 + k / 6) % 1; tin(x + 4 - v * 8, y - 10 - v * 10, H('#e8a050'), 0.6 * (1 - v)); } return; }
  for (let k = 0; k < 40; k++) { const u = Math.min(1, revienta * (0.6 + hh(k, 1, 4) * 0.6)), a = -1.57 + (hh(k, 2, 4) - 0.5) * 2.4; tin(x + Math.cos(a) * u * 20, y - 4 + Math.sin(a) * u * 22, k % 3 ? H('#f0d8b0') : H('#c89a6a'), 0.85 * (1 - u * 0.6)); } if (revienta < 0.3) R.halo(x, y - 4, 10, RAM('#f0a050', '#fff0c0'), 1 - revienta * 3); };
const m12 = (t) => {
  capa('m12', m12fondo);
  R.halo(196, 30, 16, RAM('#f0e0c0', '#ffffff'), 0.6); R.disco(196, 30, 5, H('#ffffff'));
  nubes(t, [0, 22, 319, 100], [H('#ffffff'), H('#eae6e0'), H('#c4c0c8')], [[20, 44, 44, 2.2], [160, 66, 34, 3.8], [240, 52, 50, 1.6], [90, 84, 26, 5]]);
  velos(t, 60, 104, H('#f0e4d0'), 1.0, 5, 2);
  for (let k = 0; k < 3; k++) pajaro(ri(120 + Math.cos(t * 0.5 + k * 2.1) * 30), ri(56 + Math.sin(t * 0.5 + k * 2.1) * 6), t, H('#3a2a2a'), k);
  lejana(254, 108, t, tramo(t, ⟨58.3⟩, ⟨59.6⟩)); lejana(292, 112, t, tramo(t, ⟨58.78⟩, ⟨60.0⟩));
  const para = t > ⟨59.16⟩, hunde = ent(t, ⟨59.3⟩, ⟨60.5⟩) * 14, CX = 196, CB = 154;
  // el remolino de arena que se la traga
  if (para) { const u = tramo(t, ⟨59.16⟩, ⟨60.4⟩); for (let k = 0; k < 4; k++) { const r = 20 + k * 14 + ((t * 20) % 14); for (let a = 0; a < 6.28; a += 0.05) tin(CX + Math.cos(a + t * 2) * r * 1.4, CB + Math.sin(a + t * 2) * r * 0.25, ARD[1], 0.5 * u); } }
  R.recorte([0, 0, 319, CB + 1]); cosech(CX, CB, t, { para, hunde, tilt: para ? 0.06 * ent(t, ⟨59.3⟩, ⟨60.3⟩) : 0, tiembla: t > ⟨57.5⟩ && t < ⟨59.2⟩ ? 1 : 0 }); R.recorte(null);
  if (para) for (let k = 0; k < 50; k++) { const u = (t * 1.5 + hh(k, 1, 7)) % 1, x = CX - 50 + hh(k, 2, 7) * 100; tin(x, CB - 2 + u * 4 - Math.sin(u * Math.PI) * 6, H('#e8c090'), 0.8 * (1 - u)); }
  // los tres Fremen: saltan de la cresta al techo en «raid» y vuelven a la arena cuando se para
  [[44, 172, 0], [62, 190, 1], [80, 208, 2]].forEach(([x0, x1, k]) => { const ta = ⟨57.3⟩ + k * 0.3, tb = ⟨59.4⟩ + k * 0.2, ida = tramo(t, ta, ta + 0.5), vuelta = tramo(t, tb, tb + 0.55), y0 = ri(120 + Math.pow(x0 / 112, 2.2) * 50), techo = CB - 42 + ri(hunde);
    let x, y; if (vuelta > 0) { x = lerp(x1, x1 - 70 - k * 12, vuelta); y = lerp(techo, 168, vuelta) - Math.sin(vuelta * Math.PI) * 22; } else { x = lerp(x0, x1, ida); y = lerp(y0, techo, ida) - Math.sin(ida * Math.PI) * 26; }
    if (vuelta >= 1) x -= (t - tb - 0.55) * 30;
    R.actor(k === 1 ? PA.chani : PA.fremen, ri(x), ri(y), t, { dir: vuelta > 0 ? -1 : 1, anda: vuelta >= 1, brazos: (ida > 0 && ida < 1) || (vuelta > 0 && vuelta < 1), sostiene: ida >= 1 && vuelta === 0 ? [ri(x) + 12, ri(y) - 6 + ri(Math.max(0, Math.sin(t * 12 + k)) * 3)] : undefined, sonrisa: vuelta > 0 }); });
  // los operarios salen por la escotilla y huyen corriendo
  if (t > ⟨58.5⟩) for (let k = 0; k < 2; k++) { const u = t - ⟨58.5⟩ - k * 0.3; if (u < 0) continue; const x = ri(240 + u * 42), y = ri(Math.min(152, 128 + u * 40)); R.actor(DR.harkonnenDR, x, y, t, { dir: 1, anda: true, sorpresa: true, brazos: u < 0.4 }); }
};
'''

M13 = r'''
// ── M13 · SIN ESPECIA NO VUELA NADA (fondo local, el campo de aterrizaje de Arrakeen al anochecer): el indicador del silo
// de especia baja de 100 a 0; en «wobble» se tambalea la pila de cajas y la de arriba cae; en «nothing flies» el
// ornitóptero bate las alas, se levanta un palmo, tose humo y vuelve a caer; el oficial y el piloto se miran ──
const m13fondo = () => {
  cieloT(0, 100, RAM('#1e1638', '#3a2450', '#62305a', '#94405a', '#c4604e', '#e8904a', '#f6be6a'), [226, 96, 60, 1.6]);
  // Arrakeen a lo lejos: cúpulas, torres y la Muralla Escudo
  for (let x = 0; x < 320; x++) { const yt = ri(70 + Math.sin(x * 0.04) * 6 + Math.sin(x * 0.13) * 2); for (let y = yt; y < 92; y++) R.pset(x, y, rampa(RAM('#3a2440', '#4a2e48', '#5e3a50'), 1 + (hh(x >> 1, y, 3) - 0.5) * 0.5 + (y - yt) * 0.03, x, y)); }
  for (let k = 0; k < 16; k++) { const x = ri(10 + k * 19 + hh(k, 1, 3) * 8), w = 4 + ri(hh(k, 2, 3) * 6), h = 8 + ri(hh(k, 3, 3) * 14); if (k % 3 === 0) { R.disco(x, 92 - h + w, w, H('#2a1a30')); R.rect(x - w, 92 - h + w, x + w, 96, H('#2a1a30')); } else R.rect(x - w, 96 - h, x + w, 96, H('#2a1a30'));
    for (let j = 0; j < 3; j++) if (hh(k, j, 5) > 0.4) R.pset(x - 1 + j, 96 - h + 4 + j * 2, H('#f0b060')); }
  // el campo: losas en perspectiva, círculos de aterrizaje, manchas y arena
  for (let y = 96; y < 180; y++) for (let x = 0; x < 320; x++) { const d = (y - 92) / 88, u = (x - 160) / Math.max(0.1, d); let v = 2.4 + d * 0.8 + (hh(x >> 1, y, 4) - 0.5) * 0.4; if (Math.abs(((u / 40) % 1 + 1) % 1) < 0.03 * (1 + 1 / d) || ((1 / d) * 6 % 1) < 0.06) v -= 0.8; if (hh(x >> 2, y >> 1, 6) < 0.05) v -= 0.7;
    const rc = Math.hypot((x - 176) / 1.6, (y - 150) * 1.6); if (Math.abs(rc - 34) < 1.5) v = 4.6; R.pset(x, y, rampa(RAM('#2e2630', '#4a3e44', '#6a5a58', '#8a7666', '#b49876', '#d8b484'), v, x, y)); }
  // el silo de especia (izquierda) con su escalera y el tubo del indicador
  for (let y = 40; y < 150; y++) for (let x = 12; x <= 56; x++) { const u = (x - 12) / 44; let v = 3.6 - Math.abs(u - 0.35) * 3 + (hh(x, y >> 1, 3) - 0.5) * 0.3; if ((y - 40) % 18 === 0) v -= 1.2; if ((y - 40) % 18 === 1) v += 0.6; R.pset(x, y, x === 12 || x === 56 ? K : rampa(RAM('#3a2a2a', '#5a4038', '#7e5a44', '#a47a54', '#c89a66'), v, x, y)); }
  for (let y = 24; y < 41; y++) for (let x = 12; x <= 56; x++) { const dd = Math.hypot((x - 34) / 22, (y - 41) / 17); if (dd > 1) continue; R.pset(x, y, dd > 0.93 ? K : rampa(RAM('#3a2a2a', '#5a4038', '#7e5a44', '#a47a54', '#c89a66'), 3.8 - (x - 22) / 30 * 2.4 - (y - 24) * 0.02 + ((y - 24) % 6 === 0 ? -0.8 : 0), x, y)); }
  R.rect(31, 21, 37, 24, K); R.rect(32, 22, 36, 24, H('#5a4038'));

  for (let y = 46; y < 150; y += 4) R.linea(50, y, 54, y, H('#2a1a1a')); R.linea(50, 46, 50, 150, K); R.linea(54, 46, 54, 150, K);
  R.rect(60, 52, 70, 146, K); R.rect(61, 53, 69, 145, H('#1a1418'));
  for (let y = 56; y < 146; y += 9) R.linea(70, y, 73, y, H('#c8a060'));
  // la fragata posada (derecha), con la rampa bajada y sus patas
  R.poligono([[190, 132], [206, 90], [300, 84], [318, 104], [318, 134]], K); R.poligono([[192, 131], [207, 91], [299, 85], [317, 105], [317, 133]], (x, y) => rampa(RAM('#2a2a36', '#44445a', '#626478', '#8a8ca0', '#b8bac8'), 3.4 - (y - 86) / 48 * 2.6 + ((x - 190) % 16 === 0 ? -0.8 : 0) + (hh(x, y, 5) - 0.5) * 0.3, x, y));
  for (let x = 212; x < 300; x += 10) R.rect(x, 96, x + 4, 99, H('#f0c070'));
  R.poligono([[236, 133], [262, 133], [272, 152], [228, 152]], H('#5a5a6a')); for (let y = 136; y < 152; y += 3) R.linea(232, y, 268, y, H('#3a3a46'));
  for (const lx of [200, 300]) { R.linea(lx, 132, lx - 6, 152, K); R.linea(lx + 1, 132, lx - 5, 152, H('#8a8ca0')); R.rect(lx - 9, 151, lx - 2, 153, K); }
};
const m13 = (t) => {
  capa('m13', m13fondo);
  nubes(t, [0, 22, 319, 70], [H('#f6be8a'), H('#c4706a'), H('#62305a')], [[40, 30, 50, 2], [200, 44, 40, 3.4], [120, 58, 30, 5]]);
  for (let k = 0; k < 3; k++) pajaro(ri(90 + k * 10 + t * 5), 48 + (k % 2) * 4, t, H('#1e1630'), k);
  // el nivel de especia del indicador, que baja, y su cifra
  const nivel = 1 - ent(t, ⟨60.5⟩, ⟨63.2⟩), top = ri(145 - nivel * 92);
  for (let y = top; y <= 145; y++) for (let x = 61; x <= 69; x++) R.pset(x, y, x < 63 ? H('#ffc070') : rampa(RAM('#a8481a', '#d86a2a', '#f09a3a'), 1.2 + Math.sin(y * 0.7 + t * 6) * 0.4, x, y));
  if (nivel > 0.05) R.linea(61, top, 69, top, H('#fff0b0'));
  R.numero(String(ri(nivel * 100)), 92, 52, { tam: 16, centro: true }); if (nivel < 0.2) R.pset(63, 144, Math.floor(t * 6) % 2 ? H('#ff3a2a') : H('#6a1a1a'));
  // la pila de cajas de especia que se tambalea en «wobble»; la de arriba cae
  const tamb = t > ⟨61.3⟩ ? Math.sin((t - ⟨61.3⟩) * 18) * Math.max(0, 1 - (t - ⟨61.3⟩) * 0.6) : 0, cae = tramo(t, ⟨61.9⟩, ⟨62.3⟩);
  const caja = (x, y, dx = 0) => { x = ri(x + dx); R.rect(x, y, x + 16, y + 12, K); R.rect(x + 1, y + 1, x + 15, y + 11, H('#8a6a44')); R.linea(x + 1, y + 1, x + 15, y + 1, H('#b8946a')); R.linea(x + 1, y + 6, x + 15, y + 6, H('#6a4a2e')); R.disco(x + 8, y + 7, 2, H('#e88a3a')); R.pset(x + 8, y + 4, H('#e88a3a')); };
  caja(92, 140); caja(110, 140); caja(101, 128, ri(tamb * 1.5));
  if (cae <= 0) caja(101, 116, ri(tamb * 3)); else { const x = lerp(101 + tamb * 3, 128, cae), y = lerp(116, 140, cae * cae); caja(x, ri(y)); if (cae >= 1) for (let k = 0; k < 6; k++) tin(130 + k * 3, 152, H('#e8a050'), 0.6); }
  // el ornitóptero: en «nothing flies» bate, sube un palmo, tose humo y vuelve a caer
  const ar = tramo(t, ⟨63.32⟩, ⟨64.4⟩), lift = ar > 0 && ar < 1 ? Math.sin(Math.min(1, ar * 1.6) * Math.PI) * 7 : 0;
  orniM(170, ri(146 - lift), t, -1, { bate: ar > 0 && ar < 0.85 ? 1 : 0 });
  if (ar > 0.3) for (let k = 0; k < 10; k++) { const u = ((t - ⟨63.6⟩) * 0.8 + k / 10) % 1; if (u < 0) continue; tin(186 + u * 18 + Math.sin(k) * 3, 140 - u * 22, H('#3a3034'), 0.7 * (1 - u)); }
  // el mozo del puerto llega empujando su carretilla vacía (no queda especia que cargar); se para a mirar las cajas que se
  // tambalean y en «nothing flies» se encoge de hombros
  { const w = ent(t, ⟨60.45⟩, ⟨61.7⟩), cx = ri(lerp(-30, 24, w)), cy = 152, enc = t > ⟨63.75⟩ && t < ⟨64.6⟩;
    R.actor(EL.obrero, cx, cy, t, { dir: 1, anda: w > 0 && w < 1, sostiene: enc ? undefined : [cx + 15, cy - 10], brazos: enc, sorpresa: t > ⟨61.9⟩ && t < ⟨62.8⟩, triste: t > ⟨62.8⟩ && !enc, pal: { C: H('#6a5a4a'), c: H('#4a3e34') } });
    const bx = cx + 16, rd = Math.floor(t * 8) % 2 && w > 0 && w < 1;
    R.rect(bx, cy - 12, bx + 18, cy - 4, K); R.rect(bx + 1, cy - 11, bx + 17, cy - 5, H('#5a6270')); R.linea(bx + 1, cy - 11, bx + 17, cy - 11, H('#9aa4b0')); R.rect(bx + 3, cy - 9, bx + 15, cy - 6, H('#2a2e36'));
    if (!enc) R.linea(bx - 1, cy - 10, bx + 1, cy - 12, K);
    for (const wx of [bx + 4, bx + 14]) { R.disco(wx, cy - 2, 2, K); R.pset(wx + (rd ? 1 : -1), cy - 2, H('#8a8a94')); } }
  // el piloto y el oficial
  R.actor(DR.harkonnenDR, 136, 152, t, { dir: 1, sorpresa: t > ⟨63.9⟩, habla: t > ⟨60.6⟩ && t < ⟨61.6⟩ ? habla(t) : 0, dedo: t > ⟨60.8⟩ && t < ⟨61.5⟩ });
  R.actor(DR.sardaukarDR, 262, 152, t, { dir: -1, enfado: t > ⟨62.6⟩, brazos: t > ⟨64.1⟩ && t < ⟨64.98⟩ });
};
'''

MUAD_RODAR = r'''
const efectos = [[⟨1.75⟩, 'tic'], [⟨2.8⟩, 'pasos'], [⟨5.75⟩, 'palmada'], [⟨7.7⟩, 'pop'], [⟨8.2⟩, 'tic'], [⟨9.5⟩, 'brillo'],
  [⟨10.6⟩, 'golpecito'], [⟨11.8⟩, 'avalancha'], [⟨14.36⟩, 'toc'], [⟨15.0⟩, 'boing'], [⟨15.32⟩, 'toc'], [⟨15.8⟩, 'boing'],
  [⟨17.48⟩, 'publico'], [⟨19.44⟩, 'brillo'], [⟨21.2⟩, 'pop'],
  [⟨23.2⟩, 'burbujas'], [⟨25.3⟩, 'zumbido'], [⟨26.3⟩, 'toc'], [⟨26.6⟩, 'chof'],
  [⟨28.6⟩, 'brillo'], [⟨30.3⟩, 'campana'], [⟨32.99⟩, 'brillo'],
  [⟨35.0⟩, 'aldea', { k: 0 }], [⟨35.9⟩, 'aldea', { k: 2 }], [⟨36.89⟩, 'aldea', { k: 4 }],
  [⟨39.83⟩, 'brillo'], [⟨40.8⟩, 'aldea', { k: 0 }], [⟨41.2⟩, 'aldea', { k: 2 }], [⟨41.57⟩, 'palmada'],
  [⟨43.0⟩, 'whoosh'], [⟨46.13⟩, 'campana'],
  [⟨47.8⟩, 'cerrojo'], [⟨49.3⟩, 'pasos'], [⟨50.56⟩, 'publico'],
  [⟨53.6⟩, 'whoosh'], [⟨54.1⟩, 'publico'], [⟨55.48⟩, 'brillo'],
  [⟨56.6⟩, 'maquina'], [⟨57.4⟩, 'whoosh'], [⟨58.4⟩, 'boom'], [⟨59.3⟩, 'avalancha'],
  [⟨60.6⟩, 'carro'], [⟨61.95⟩, 'toc'], [⟨63.32⟩, 'arranque'], [⟨63.95⟩, 'tapestop']];
T.rodar(E, R, [[0, m1], [⟨4.00⟩, m2], [⟨10.38⟩, m3], [⟨16.84⟩, m4], [⟨23.01⟩, m5], [⟨28.41⟩, m6], [⟨33.79⟩, m7], [⟨38.01⟩, m8], [⟨42.49⟩, m9],
  [⟨47.20⟩, m10], [⟨51.56⟩, m11], [⟨56.40⟩, m12], [⟨60.38⟩, m13]], { efectos, año: 0 });
'''

# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# DR-AZAFRAN (PAUSA «fíjate»): Atom al doble y a color
# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
AZA = r'''
const TK = 64.95;   // el último fotograma de dr-muaddib (M13)
const gris = (u) => { AT.pausa(R, u); vin(u); };
// ── A1 · EL ÚLTIMO PLANO DE DR-MUADDIB, CONGELADO (gris azulado): Atom entra y señala el indicador vacío; en «here on
// Earth» sale la Tierra; en «a spice» saca su tarrito de azafrán (a color) y en «treasure» brilla como un tesoro ──
const a1 = (t) => {
  m13(TK); gris(ent(t, 0, 0.35));
  const w = ent(t, 0.15, ⟨1.4⟩), ax = ri(lerp(352, 246, w)), tarroV = t > ⟨3.22⟩;
  const a = AT.atom(R, ax, 172, t, { s: 2, dir: -1, pose: w < 1 ? 'camina' : t < ⟨2.0⟩ ? 'senala' : tarroV ? 'sostiene' : 'quieto', cara: t > ⟨5.16⟩ ? 'sonrisa' : t > ⟨2.1⟩ && t < ⟨3.0⟩ ? 'guino' : 'normal', habla: habla(t) });
  if (w >= 1 && t < ⟨2.0⟩) AT.anillo(R, 65, 98, 12, 50, t, tramo(t, ⟨1.4⟩, ⟨1.9⟩));
  if (t > ⟨2.12⟩ && t < ⟨3.3⟩) { const y = ri(a.centro[1] - 46 - pop(t, ⟨2.12⟩, 0.25) * 4); R.disco(a.centro[0], y, 9, K); R.disco(a.centro[0], y, 8, H('#2a5ac8')); for (const [dx, dy, r] of [[-3, -2, 3], [3, 2, 3], [1, -4, 2]]) R.disco(a.centro[0] + dx, y + dy, r, H('#3aa04a')); R.pset(a.centro[0] - 4, y - 4, H('#c8e0ff')); }
  if (tarroV) { const [mx, my] = a.mano, s = pop(t, ⟨3.22⟩, 0.3); tarro(mx, ri(my + 2 - s * 3), 2, 1); if (t > ⟨5.16⟩) { R.halo(mx, my - 8, 16 + Math.sin(t * 6) * 2, RAM('#8a6a2a', '#f0c860', '#fff0b0'), 0.75); for (let k = 0; k < 6; k++) { const an = t * 2 + k * 1.05, r = 14 + Math.sin(t * 5 + k) * 3; R.pset(ri(mx + Math.cos(an) * r), ri(my - 8 + Math.sin(an) * r), H('#fff4b0')); } cifra('$', mx, my - 30, t, ⟨5.16⟩, { tam: 16 }); } }
};
// ── A2 · EL CAMPO DE AZAFRÁN (pausas azafran general): Atom sostiene una flor grande; en «three little red threads» se
// encienden sus tres hilillos (1, 2, 3); dos recolectoras cogen flores agachadas y en «picked by hand, one by one»
// arrancan una, otra y otra y las echan a la cesta ──
const a2 = (t) => {
  const cos = 0.05 + 0.25 * tramo(t, ⟨6.16⟩, ⟨12.32⟩), g = T.pausas(R, t, { encuadre: 'azafran', cosecha: cos });
  // las dos recolectoras, con sus cestas; arrancan flores en «picked by hand» y «one by one»
  const PICK = [⟨10.22⟩, ⟨11.14⟩, ⟨11.68⟩];
  [[82, 1, 0], [146, -1, 1]].forEach(([x, d, k]) => { const ce = x + d * 14; R.rect(ce - 5, 143, ce + 5, 150, K); R.rect(ce - 4, 144, ce + 4, 149, H('#a87a4a')); for (let i = -4; i <= 4; i += 2) R.linea(ce + i, 144, ce + i, 149, H('#7a5430'));
    const n = 2 + k * 2 + PICK.filter((p) => t > p + 0.5).length; for (let q = 0; q < Math.min(6, n); q++) R.disco(ce - 3 + (q % 4) * 2, 143 - (q > 3 ? 1 : 0), 1, MOR[3]);
    const ciclo = (t * 1.3 + k * 0.5) % 1, abajo = ciclo < 0.5; let mano = [x + d * 12 + (d < 0 ? 2 : 0), abajo ? 147 : 138];
    let lleva = false; for (const p of PICK) if (k === 1 && t > p && t < p + 0.5) { const u = tramo(t, p, p + 0.5); mano = [ri(lerp(x - 12, ce, u)), ri(lerp(148, 140, u) - Math.sin(u * Math.PI) * 8)]; lleva = true; }
    const r = R.actor(DR.recolectoraDR, x, 150, t, { dir: d, sostiene: mano, sonrisa: lleva }); if (lleva) flor(r.mano[0], r.mano[1] + 7, t, 1); });
  // Atom con la flor grande
  const luz = [t > ⟨7.44⟩, t > ⟨7.72⟩, t > ⟨8.0⟩], a = AT.atom(R, 236, 162, t, { s: 2, dir: -1, pose: 'sostiene', cara: t > ⟨8.3⟩ ? 'sonrisa' : 'normal', habla: habla(t) });
  const [mx, my] = a.mano; flor(mx, my + 4, t, 4, { luz: t < ⟨9.6⟩ ? luz : null });
  ['1', '2', '3'].forEach((c, k) => { const ta = [⟨7.44⟩, ⟨7.72⟩, ⟨8.0⟩][k]; if (t > ta && t < ⟨9.6⟩) cifra(c, mx - 20 + k * 20, my - 44, t, ta); });
  T.pausasDelante(R, t, { encuadre: 'azafran', cosecha: cos });
};
// ── A3 · LA BALANZA DE UN GRAMO (pausas azafran mesa): la recolectora separa los hilillos y los echa al platillo, uno tras
// otro; el contador de flores sube hasta 150 en «fifty flowers»; en «gram» la balanza se nivela; Atom, junto a la ventana,
// se asombra y la señala ──
const a3 = (t) => {
  const gr = ent(t, ⟨12.5⟩, ⟨15.7⟩), g = T.pausas(R, t, { encuadre: 'azafran', camara: 'mesa', gramo: gr });
  const n = Math.min(150, ri(150 * ent(t, ⟨12.6⟩, ⟨14.12⟩))), [hx, hy] = g.platilloHilos || [294, 118];
  // la recolectora detrás de la mesa: coge una flor, la abre y tira los hilillos al platillo
  const ciclo = (t * 2.2) % 1, x = 186, r = R.actor(DR.recolectoraDR, x, 120, t, { dir: 1, sostiene: [x + 14, ri(104 + Math.sin(ciclo * 6.28) * 2)], sonrisa: t > ⟨15.7⟩ });
  flor(r.mano[0], r.mano[1] + 6, t, 1, { hilos: ciclo < 0.5 ? 3 : 0 });
  if (t < ⟨15.6⟩ && ciclo > 0.5) { const u = (ciclo - 0.5) * 2; for (let q = 0; q < 3; q++) { const px = lerp(r.mano[0], hx - 2 + q * 2, u), py = lerp(r.mano[1] - 2, hy - 2, u) - Math.sin(u * Math.PI) * 14; R.pset(ri(px), ri(py), H('#e83a2a')); R.pset(ri(px), ri(py) + 1, H('#a81a14')); } }
  // Atom junto a la ventana
  AT.atom(R, 62, 120, t, { s: 2, dir: 1, pose: t > ⟨15.7⟩ ? 'senala' : t > ⟨14.12⟩ ? 'brazos' : 'piensa', cara: t > ⟨14.12⟩ && t < ⟨15.7⟩ ? 'sorpresa' : t > ⟨15.7⟩ ? 'sonrisa' : 'normal', habla: habla(t) });
  T.pausasDelante(R, t, { encuadre: 'azafran', camara: 'mesa', gramo: gr });
  // el contador de flores (con su flor al lado) y, en «gram», el «1» de la balanza que brilla
  flor(196, 46, t, 2); R.numero(String(n), 234, 44, { tam: 16, centro: true });
  if (n >= 150 && t < ⟨14.8⟩) AT.anillo(R, 224, 36, 38, 13, t, tramo(t, ⟨14.12⟩, ⟨14.6⟩));
  if (t > ⟨15.7⟩) { R.halo(hx, hy - 4, 14, RAM('#a83a2a', '#f0c860'), 0.6); cifra('1', 246, 96, t, ⟨15.7⟩, { tam: 16 }); }
};
// ── A4 · CUARENTA HORAS (fondo local, a ras de las flores): flores grandes en primer término; una recolectora coge flores
// sin parar mientras el sol cruza el cielo una y otra vez; el reloj cuenta hasta 40; Atom espera, cansado; en «kilo» la
// cesta llena levanta un «1» ──
const a4fondo = () => {
  for (let x = 0; x < 320; x++) { const yt = ri(84 + Math.sin(x * 0.03) * 6 + Math.sin(x * 0.11) * 2); for (let y = yt; y < 100; y++) R.pset(x, y, rampa(RAM('#4a3a6a', '#5e4a7a', '#76608a'), 1 + (hh(x >> 1, y, 3) - 0.5) * 0.6 + (y - yt) * 0.05, x, y)); }
  R.rect(222, 84, 252, 98, K); R.rect(223, 85, 251, 97, H('#c8b090')); R.poligono([[218, 85], [237, 74], [256, 85]], H('#a84a3a')); R.rect(244, 72, 247, 80, H('#8a7a6a')); R.rect(230, 89, 234, 93, H('#2a2030')); R.rect(240, 89, 244, 93, H('#2a2030'));
  // las hileras que se van al fondo, con flores pequeñitas, y los surcos de tierra
  for (let y = 98; y < 180; y++) for (let x = 0; x < 320; x++) { const d = (y - 94) / 86, u = (x - 160) / Math.max(0.05, d), fila = Math.abs((((u / 22) % 1) + 1) % 1 - 0.5); let c;
    if (fila < 0.22) { const fl = hh(ri(u / 3), ri(y / (1 + d * 2)), 4) < 0.35 + d * 0.2; c = fl ? (hh(x, y, 5) < 0.2 ? H('#d83a2a') : MOR[ri(2 + hh(x >> 1, y, 6) * 2)]) : rampa(RAM('#2a4a22', '#3e6a2a', '#5a8a3a'), 1 + (hh(x, y, 7) - 0.5), x, y); }
    else c = rampa(RAM('#3a2418', '#5a3a26', '#7a5434', '#9a7046'), 1.6 + d * 0.8 + (hh(x >> 1, y, 8) - 0.5) * 0.6 + (fila > 0.45 ? -0.7 : 0), x, y);
    R.pset(x, y, c); }
};
const a4 = (t) => {
  const fase = 0.3 + 3.7 * ent(t, ⟨16.3⟩, ⟨19.4⟩), f = ((fase % 1) + 1) % 1, e = Math.sin((f - 0.25) * 6.283), b = cl1(e * 1.6 + 0.5);
  const DIA2 = RAM('#5a7ac8', '#7a96d4', '#a4b8e0', '#d8d0d8', '#f4d4b4'), NOCHE2 = RAM('#06081a', '#0e1234', '#181e4a', '#283060', '#3a3a6a');
  for (let y = 0; y < 100; y++) for (let x = 0; x < 320; x++) { const v = y / 100 * 4 + (hh(x >> 3, y >> 2, 3) - 0.5) * 0.35; R.pset(x, y, mez(rampa(NOCHE2, v, x, y), rampa(DIA2, v, x, y), b)); }
  if (b < 0.6) estrellasF(90, 50, 8, [H('#8a8ab0'), H('#ffffff')]);
  { const q = ((f - 0.25) % 1 + 1) % 1; if (q < 0.5) { const sx = ri(lerp(300, 20, q * 2)), sy = ri(98 - Math.sin(q * 6.283) * 70); if (!(sx > 274 && sy < 48) && !(sy < 22 && sx < 176)) { R.halo(sx, sy, 12, RAM('#f0a860', '#fff0c0'), 0.8); R.disco(sx, sy, 4, H('#fff8e0')); } } }
  nubes(t * (t > ⟨16.3⟩ && t < ⟨19.4⟩ ? 6 : 1), [0, 22, 319, 84], [mez(H('#203050'), H('#ffffff'), b), mez(H('#182440'), H('#e8e0e8'), b), mez(H('#101830'), H('#b0a8c8'), b)], [[30, 40, 40, 5], [180, 56, 50, 3], [120, 70, 28, 8]]);
  { const B = capaB('a4', a4fondo), P = R.buf, o = (1 - b) * 0.65; for (let i = 0; i < 320 * 180; i++) { const c = B[i]; if (c >>> 24) P[i] = o > 0.02 ? mez(c, 0xff3a1a10 >>> 0, o) : c; } }
  if (b < 0.5) R.rect(231, 90, 233, 92, H('#ffd070'));
  // la recolectora: coge y echa a la cesta sin parar; la cesta se llena; en «kilo» la levanta
  const kilo = t > ⟨19.54⟩, lleno = ent(t, ⟨16.2⟩, ⟨19.4⟩), ciclo = (t * 2.4) % 1, cx = 150;
  const r = R.actor(DR.recolectoraDR, 128, 142, t, { dir: 1, sostiene: kilo ? [146, 112] : [cx - 4 + (ciclo < 0.5 ? -8 : 0), ciclo < 0.5 ? 140 : 132], sonrisa: kilo });
  const bx = kilo ? r.mano[0] + 4 : cx, by = kilo ? r.mano[1] + 8 : 142; R.rect(bx - 8, by - 8, bx + 8, by, K); R.rect(bx - 7, by - 7, bx + 7, by - 1, H('#a87a4a')); for (let i = -6; i <= 6; i += 3) R.linea(bx + i, by - 7, bx + i, by - 1, H('#7a5430'));
  for (let q = 0; q < ri(lleno * 14); q++) R.disco(bx - 6 + (q % 7) * 2, by - 8 - Math.floor(q / 7) * 2, 1, MOR[2 + (q % 3)]);
  if (!kilo && ciclo < 0.5) flor(r.mano[0], r.mano[1] + 6, t, 1);
  if (kilo) { cifra('1', bx, by - 18, t, ⟨19.54⟩, { tam: 16 }); R.icono('balanza', bx + 12, by - 34, H('#f0d070'), K, 1); }
  // Atom espera junto a las flores grandes, con el reloj y la cuenta de las horas
  const horas = Math.min(40, ri(40 * ent(t, ⟨16.6⟩, ⟨19.3⟩)));
  const a = AT.atom(R, 246, 174, t, { s: 2, dir: -1, pose: kilo ? 'brazos' : 'piensa', cara: kilo ? 'sorpresa' : t > ⟨17.6⟩ ? 'triste' : 'normal', habla: habla(t) });
  R.icono('reloj', 196, 62, H('#fff4c0'), K, 2); R.numero(String(horas), 236, 74, { tam: 16, centro: true });
  // las flores grandes del primer término (se mecen)
  for (const [fx, fy, s] of [[18, 180, 3], [52, 182, 2], [92, 184, 2], [196, 182, 2], [300, 180, 3]]) flor(fx, fy, t, s);
};
// ── A5 · LA ESPECIA MÁS CARA (fondo local, un puesto del mercado): estantes de especias; en el mostrador, un podio de tres
// escalones con sus tarros (pimienta, vainilla); en «most expensive» el tarro de azafrán sube al primer puesto y en
// «world» Atom le pone la corona ──
const a5fondo = () => {
  // la pared del fondo, tranquila arriba (barra del año y zona de Atom), con estantes abajo
  for (let y = 0; y < 120; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#4a3428', '#5e4232', '#72523e', '#86644c'), 1.8 + (hh(x >> 2, y >> 2, 3) - 0.5) * 0.4 + (y > 40 ? 0.3 : 0), x, y));
  // el toldo a rayas con su borde festoneado (y 24–40, x 0–266)
  for (let y = 24; y < 40; y++) for (let x = 0; x < 266; x++) { const st = Math.floor(x / 14) % 2; R.pset(x, y, y === 24 ? K : st ? H('#e8dcc0') : H('#b83a2a')); }
  for (let x = 0; x < 266; x++) { const yb = 40 + ri(Math.abs(Math.sin(x / 14 * Math.PI)) * 4); for (let y = 40; y <= yb; y++) R.pset(x, y, y === yb ? K : Math.floor(x / 14) % 2 ? H('#c8bca0') : H('#8a2a1e')); }
  // dos baldas con sacos de especias en cono y tarros
  for (const by of [74, 108]) { R.rect(20, by, 300, by + 3, K); R.rect(21, by, 299, by + 2, H('#8a5a34')); R.linea(21, by, 299, by, H('#b88a5a')); }
  const ESP = [H('#c83a1a'), H('#e8b020'), H('#a85a2a'), H('#2a2420'), H('#6a8a3a'), H('#d86a2a'), H('#e8d8a8')];
  for (let k = 0; k < 11; k++) { const x = 32 + k * 25, y = 74, c = ESP[k % ESP.length]; R.rect(x - 8, y - 12, x + 8, y - 1, K); R.rect(x - 7, y - 11, x + 7, y - 1, H('#c8a878')); R.linea(x - 7, y - 11, x + 7, y - 11, H('#e8d0a0'));
    for (let j = 0; j < 7; j++) for (let i = -6 + j; i <= 6 - j; i++) R.pset(x + i, y - 12 - j, j === 6 - Math.abs(i) ? mez(c, H('#ffffff'), 0.3) : c); }
  for (let k = 0; k < 13; k++) { const x = 30 + k * 21, y = 108, c = ESP[(k + 3) % ESP.length]; R.rect(x - 5, y - 14, x + 5, y - 1, K); R.rect(x - 4, y - 13, x + 4, y - 1, H('#c8dce4')); R.rect(x - 4, y - 9, x + 4, y - 1, c); R.linea(x - 4, y - 13, x - 4, y - 2, H('#f4fbff')); R.rect(x - 5, y - 16, x + 5, y - 14, H('#8a5a34')); }
  // ristras de guindillas y ajos colgadas del toldo
  for (const [rx, c] of [[14, H('#c83a1a')], [250, H('#e8e0c8')]]) for (let j = 0; j < 9; j++) { R.disco(rx + (j % 2), 46 + j * 3, 2, K); R.disco(rx + (j % 2), 46 + j * 3, 1, c); }
  // el mostrador de madera (y 120–180)
  tablas(0, 120, 319, 179, RAM('#3a2214', '#5a3a22', '#7a5230', '#9a6c40', '#b88a54'), (x, y) => (y < 124 ? 3.4 : 2.2), 7, 4);
  R.rect(0, 120, 319, 121, H('#c89a64'));
};
const a5 = (t) => {
  capa('a5', a5fondo);
  // la gente que pasa por la calle del fondo (por la abertura de la izquierda)
  for (let k = 0; k < 3; k++) { const x = ri(((t * 14 + k * 60) % 120) - 20); if (x > -10 && x < 16) { R.rect(x, 48, x + 3, 58, H('#3a3040')); R.disco(x + 1, 46, 2, H('#c8a080')); } }
  // las moscas y el vapor del té
  { const mx = ri(200 + Math.sin(t * 7) * 30), my = ri(60 + Math.cos(t * 9) * 10); R.pset(mx, my, K); R.pset(mx + (Math.floor(t * 30) % 2), my - 1, H('#c8c8d8')); }
  R.rect(282, 112, 288, 119, K); R.rect(283, 113, 287, 118, H('#c86a2a')); for (let k = 0; k < 5; k++) { const u = (t * 0.6 + k / 5) % 1; tin(285 + Math.sin(u * 8 + k) * 2, 110 - u * 18, H('#f0e8e0'), 0.5 * (1 - u)); }
  // el tendero, detrás del mostrador (asoma de cintura para arriba): echa especia con la cuchara en un cucurucho; en «most
  // expensive» se vuelve, asombrado, a mirar el tarro que sube; en «world» aplaude con los brazos en alto
  { const vuelve = t > ⟨21.5⟩, ap = t > ⟨22.95⟩, ech = !vuelve && Math.sin(t * 5) > 0;
    R.recorte([0, 0, 319, 123]);
    const v = R.actor(EL.comerciante, 72, 130, t, { dir: vuelve ? 1 : -1, sostiene: !vuelve ? [62, ech ? 113 : 117] : undefined, brazos: ap, sorpresa: vuelve && !ap, sonrisa: ap });
    if (!vuelve && v.mano) { R.linea(v.mano[0], v.mano[1], v.mano[0] - 6, v.mano[1] + 2, H('#c89a5a')); R.disco(v.mano[0] - 7, v.mano[1] + 2, 1, H('#e8b020')); if (ech) R.pset(v.mano[0] - 8, v.mano[1] + 5, H('#e8b020')); }
    R.recorte(null);
    // el cucurucho de papel sobre el mostrador, donde cae la especia
    R.poligono([[48, 124], [52, 112], [58, 112], [56, 124]], K); R.poligono([[49, 123], [52, 113], [57, 113], [55, 123]], H('#e8dcc0')); R.linea(52, 113, 57, 113, H('#e8b020')); }
  // el podio (tres escalones con su número) y los tarros
  const pod = [[146, 176, 92, '1'], [118, 146, 104, '2'], [176, 204, 110, '3']];
  for (const [x0, x1, y0, n] of pod) { R.rect(x0, y0, x1, 124, K); R.rect(x0 + 1, y0 + 1, x1 - 1, 124, H('#e8dcc8')); R.linea(x0 + 1, y0 + 1, x1 - 1, y0 + 1, H('#ffffff')); R.linea(x1 - 1, y0 + 1, x1 - 1, 124, H('#b8a890')); R.numero(n, ri((x0 + x1) / 2), y0 + 14, { centro: true }); }
  // la pimienta en el 3.º, la vainilla en el 2.º
  { const x = 190, y = 110; R.rect(x - 6, y - 14, x + 6, y - 1, K); R.rect(x - 5, y - 13, x + 5, y - 1, H('#c8dce4')); for (let j = 0; j < 8; j++) for (let i = -5; i <= 5; i++) if (hh(i, j, 3) < 0.7) R.pset(x + i, y - 1 - j, hh(i, j, 4) < 0.5 ? H('#2a2420') : H('#4a3a30')); R.rect(x - 6, y - 17, x + 6, y - 14, H('#8a5a34')); }
  { const x = 132, y = 104; R.rect(x - 6, y - 16, x + 6, y - 1, K); R.rect(x - 5, y - 15, x + 5, y - 1, H('#c8dce4')); for (let i = -3; i <= 3; i += 2) R.linea(x + i, y - 2, x + i + 1, y - 14, H('#3a2414')); R.rect(x - 6, y - 19, x + 6, y - 16, H('#8a5a34')); }
  // el azafrán sube al primer puesto en «most expensive»
  const sube = ent(t, ⟨21.32⟩, ⟨21.9⟩), tx = ri(lerp(236, 161, sube)), ty = ri(lerp(150, 92, sube) - Math.sin(sube * Math.PI) * 18);
  if (sube > 0.95) R.halo(161, 76, 22 + Math.sin(t * 5) * 2, RAM('#8a6a2a', '#f0c860', '#fff0b0'), 0.7);
  tarro(tx, ty, 2, 1); if (sube > 0.95) for (let k = 0; k < 6; k++) { const an = t * 1.8 + k * 1.05; R.pset(ri(161 + Math.cos(an) * 20), ri(78 + Math.sin(an) * 12), H('#fff4b0')); }
  // Atom (detrás del mostrador) lo sube y en «world» le pone la corona
  const corona = tramo(t, ⟨22.5⟩, ⟨22.82⟩), a = AT.atom(R, 252, 140, t, { s: 2, dir: -1, pose: sube > 0 && sube < 1 ? 'sostiene' : corona > 0 && corona < 1 ? 'sostiene' : t > ⟨22.9⟩ ? 'brazos' : 'senala', cara: t > ⟨22.9⟩ ? 'sonrisa' : 'normal', habla: habla(t) });
  if (corona > 0) R.icono('corona', ri(lerp(a.mano[0], 155, corona)), ri(lerp(a.mano[1] - 6, 64, corona) - Math.sin(corona * Math.PI) * 10), H('#f0c040'), K, 2);
  else if (t > ⟨22.0⟩) R.icono('corona', a.mano[0] - 6, a.mano[1] - 8, H('#f0c040'), K, 2);
  for (let x = 0; x < 320; x++) for (let y = 124; y < 128; y++) R.pset(x, y, y === 124 ? H('#d8a870') : rampa(RAM('#5a3a22', '#7a5230', '#9a6c40'), 1.4 + (hh(x >> 2, y, 6) - 0.5) * 0.8, x, y));
  // lo que hay en el mostrador, delante: sacos abiertos de especias, la balanza de platillos, monedas y la cuchara
  for (const [sx, c, k] of [[26, H('#c83a1a'), 0], [60, H('#e8b020'), 1], [292, H('#a85a2a'), 2]]) { R.poligono([[sx - 14, 179], [sx - 12, 146], [sx + 12, 146], [sx + 14, 179]], K); R.poligono([[sx - 13, 179], [sx - 11, 147], [sx + 11, 147], [sx + 13, 179]], (x, y) => rampa(RAM('#6a4a2a', '#8a6a3e', '#b08a56', '#cca86e'), 2.2 + (hh(x, y, 4) - 0.5) * 0.6 + ((x + y) % 4 === 0 ? -0.6 : 0) - (x - sx) * 0.05, x, y));
    for (let j = 0; j < 9; j++) for (let i = -11 + j; i <= 11 - j; i++) R.pset(sx + i, 146 - j, mez(c, j > 6 ? H('#ffffff') : K, j > 6 ? 0.25 : (hh(i, j, k) - 0.5) * 0.3 + 0.05)); R.linea(sx - 12, 147, sx + 12, 147, H('#4a3018')); }
  { const bx = 212, by = 150, inc = Math.sin(t * 1.4) * 2; R.linea(bx, by, bx, by - 22, K); R.linea(bx + 1, by, bx + 1, by - 22, H('#c8a040')); R.rect(bx - 8, by, bx + 9, by + 3, K); R.rect(bx - 7, by + 1, bx + 8, by + 2, H('#c8a040'));
    R.linea(bx - 14, ri(by - 21 + inc), bx + 15, ri(by - 21 - inc), H('#e8c860')); for (const s of [-1, 1]) { const px = bx + s * 14, py = ri(by - 21 + s * -inc); R.linea(px, py, px - 4, py + 10, H('#8a7a4a')); R.linea(px, py, px + 4, py + 10, H('#8a7a4a')); R.rect(px - 6, py + 10, px + 6, py + 12, K); R.rect(px - 5, py + 10, px + 5, py + 11, H('#e8c860')); } R.disco(bx - 14, ri(by - 13 + inc), 2, H('#c83a1a')); }
  for (const [cx, cy] of [[100, 150], [106, 152], [96, 156], [250, 160]]) { R.disco(cx, cy, 3, K); R.disco(cx, cy, 2, H('#e8c040')); R.pset(cx - 1, cy - 1, H('#fff0a0')); }
  R.linea(130, 166, 150, 158, K); R.linea(130, 165, 150, 157, H('#c89a5a')); R.disco(152, 157, 3, K); R.disco(152, 157, 2, H('#d8aa6a')); R.pset(152, 156, H('#e8b020'));
};

// ── A6 · LA PIZCA (fondo local, GAG: la cocina de Atom): Atom va a echar una pizca de azafrán a su olla, que hierve; en
// «gathered» se le da la vuelta la etiqueta del tarro y ve el precio; en «slowly» se le caen los ojos al suelo y botan; luego
// devuelve los hilillos al tarro uno a uno, con cuidado, y en «sets the price» lo cierra y lo abraza ──
const a6fondo = () => {
  // la pared: yeso liso arriba (tranquilo: barra del año y zona de Atom), listón de madera y azulejos blancos y azules
  for (let y = 0; y < 146; y++) for (let x = 0; x < 320; x++) { let c; if (y < 27) c = rampa(RAM('#c8b8a0', '#d8c8b0', '#e4d6be'), 1.4 + (hh(x >> 2, y >> 2, 3) - 0.5) * 0.4 + (y > 20 ? -0.4 : 0), x, y);
    else { const tx = (x % 14), ty = ((y - 30) % 14), jun = tx === 0 || ty === 0, dib = (Math.floor(x / 14) + Math.floor((y - 30) / 14)) % 3 === 0 && Math.abs(tx - 7) + Math.abs(ty - 7) < 4; c = jun ? H('#9a9aa4') : dib ? H('#3a6ab0') : rampa(RAM('#c0c8d0', '#d8e0e8', '#eef2f6'), 1.5 + (tx < 3 && ty < 3 ? 0.6 : 0) + (hh(x >> 1, y >> 1, 4) - 0.5) * 0.3, x, y); } R.pset(x, y, c); }
  // el techo: vigas de madera vistas (cabezas cada 40 px) y una moldura con dentellones sobre el listón
  for (let x = 0; x < 320; x++) { const vb = x % 40; if (vb < 7) for (let y = 0; y < 21; y++) R.pset(x, y, vb === 0 || vb === 6 ? H('#6a4a30') : rampa(RAM('#7a5636', '#9a6c44', '#b8885a'), 1.6 + (vb < 3 ? 0.6 : -0.2) + (Math.sin(y * 0.9 + x) > 0.8 ? -0.6 : 0), x, y)); }
  for (let x = 0; x < 320; x++) { R.pset(x, 21, H('#b8a68c')); R.pset(x, 22, H('#f0e4d0')); for (let y = 23; y < 27; y++) R.pset(x, y, (x % 6) < 3 ? (y === 26 ? H('#a8967c') : H('#e4d6be')) : H('#b8a68c')); }
  R.rect(0, 27, 319, 30, K); R.rect(0, 27, 319, 29, H('#9a6a44')); R.linea(0, 27, 319, 27, H('#c89a6a'));
  // la ventana (izquierda) con el campo de azafrán al fondo, cortinas y una maceta en el alféizar
  R.rect(12, 44, 66, 114, K); for (let y = 45; y < 113; y++) for (let x = 13; x < 66; x++) R.pset(x, y, y < 92 ? rampa(RAM('#e8b0a0', '#f0c8a8', '#f8e0c0'), (y - 45) / 16, x, y) : y < 96 ? H('#6a5a8a') : (hh(x, y, 4) < 0.4 ? MOR[2 + ((x + y) % 2)] : H('#4a6a2a')));
  R.rect(38, 44, 40, 114, K); R.rect(12, 78, 66, 80, K); R.rect(8, 114, 70, 118, K); R.rect(9, 114, 69, 117, H('#e8e0d0'));
  for (const [cx, d] of [[14, 1], [64, -1]]) for (let y = 40; y < 112; y++) for (let i = 0; i < 9; i++) R.pset(cx + d * i, y, i === 8 ? K : (i + (y >> 2)) % 4 === 0 ? H('#b83a2a') : H('#e85a3a'));
  R.rect(46, 106, 56, 114, K); R.rect(47, 107, 55, 113, H('#b8643a')); for (let k = 0; k < 7; k++) R.disco(46 + k * 2, 103 - (k % 3) * 2, 2, k % 2 ? H('#3e7a2e') : H('#5aa03a'));
  // cacharros colgados y una ristra de ajos
  for (const [hx, L, r] of [[82, 14, 4], [96, 20, 5], [110, 12, 3]]) { R.linea(hx, 34, hx, 40 + L, K); R.disco(hx, 42 + L + r, r + 1, K); R.disco(hx, 42 + L + r, r, H('#a8b0b8')); R.pset(hx - 1, 41 + L + r - 1, H('#eef2f6')); }
  for (let j = 0; j < 7; j++) { R.disco(128 + (j % 2), 44 + j * 4, 3, K); R.disco(128 + (j % 2), 44 + j * 4, 2, H('#f0e8d8')); R.pset(127 + (j % 2), 43 + j * 4, H('#ffffff')); }
  // la balda con botes de especias (a la derecha)
  R.rect(196, 76, 304, 79, K); R.rect(197, 76, 303, 78, H('#8a5a34')); R.linea(197, 76, 303, 76, H('#b88a5a')); R.rect(214, 100, 304, 103, K); R.rect(215, 100, 303, 102, H('#8a5a34'));
  for (let k = 0; k < 5; k++) { const x = 222 + k * 18; R.disco(x, 92, 7, K); R.disco(x, 92, 6, [H('#e8e0d0'), H('#3a6ab0'), H('#e8e0d0'), H('#c83a2a'), H('#e8e0d0')][k]); R.disco(x, 92, 3, H('#ffffff')); }
  R.disco(160, 60, 10, K); R.disco(160, 60, 9, H('#f4ecd8')); R.disco(160, 60, 1, K); R.linea(160, 60, 160, 53, K); R.linea(160, 60, 165, 62, K); for (let k = 0; k < 12; k++) R.pset(ri(160 + Math.cos(k * 0.52) * 7), ri(60 + Math.sin(k * 0.52) * 7), H('#6a5a4a'));
  for (let k = 0; k < 6; k++) { const x = 206 + k * 18, c = [H('#c83a1a'), H('#e8b020'), H('#6a8a3a'), H('#a85a2a'), H('#2a2420'), H('#d86a2a')][k]; R.rect(x - 5, 62, x + 5, 75, K); R.rect(x - 4, 63, x + 4, 75, H('#d8e4ec')); R.rect(x - 4, 68, x + 4, 75, c); R.linea(x - 4, 63, x - 4, 74, H('#f4fbff')); R.rect(x - 5, 60, x + 5, 62, H('#5a3a22')); }
  // la encimera de madera (y 132) y los muebles de abajo con sus puertas, tiradores y un trapo colgado
  tablas(0, 146, 319, 151, RAM('#5a3a22', '#7a5230', '#9a6c40', '#b88a54', '#d8aa74'), (x, y) => (y === 146 ? 4 : 2.8), 3, 5);
  R.linea(0, 151, 319, 151, K);
  for (let y = 152; y < 180; y++) for (let x = 0; x < 320; x++) { const px = x % 64, puerta = px > 3 && px < 61 && y > 155 && y < 180; let v = 2 + (hh(x >> 1, y, 6) - 0.5) * 0.3; if (!puerta) v -= 0.6; else if (px < 6 || px > 58 || y < 158) v += 0.5; R.pset(x, y, px === 0 ? K : rampa(RAM('#3a5a6a', '#4a6e80', '#5e8496', '#7aa0b0'), v, x, y)); }
  for (let x = 32; x < 320; x += 64) { R.rect(x - 2, 164, x + 2, 166, K); R.rect(x - 1, 164, x + 1, 165, H('#c8c8d0')); }
  for (let y = 166; y < 180; y++) for (let x = 156; x < 166; x++) R.pset(x, y, ((x + y) % 4 < 2) ? H('#e8e0d0') : H('#c83a2a'));
  // los fogones con la olla grande encima (x 92–150), y lo de la derecha: tabla, cebolla, tomate y el molinillo
  R.rect(86, 142, 156, 146, K); R.rect(87, 143, 155, 145, H('#3a3a44'));
  R.rect(92, 112, 150, 142, K); for (let y = 113; y < 142; y++) for (let x = 93; x < 150; x++) R.pset(x, y, rampa(RAM('#3a3a44', '#5a6270', '#7e8a98', '#a8b4c0', '#d8e0e8'), 3.6 - (x - 93) / 57 * 2.6 + (y < 115 ? 1 : 0) + (y === 126 ? -1 : 0), x, y));
  R.rect(84, 118, 92, 122, K); R.rect(150, 118, 158, 122, K); R.rect(93, 113, 149, 115, H('#5a3a1e'));
  R.rect(232, 140, 280, 146, K); R.rect(233, 141, 279, 145, H('#d8b080')); R.disco(246, 138, 4, K); R.disco(246, 138, 3, H('#d83a2a')); R.pset(245, 135, H('#3a8a2a')); R.disco(262, 139, 4, K); R.disco(262, 139, 3, H('#e8d8b0')); R.pset(262, 135, H('#8a6a3a'));
  R.rect(292, 126, 300, 145, K); R.rect(293, 127, 299, 145, H('#6a4a2a')); R.disco(296, 124, 3, H('#c8c8d0'));
};
const a6 = (t) => {
  capa('a6', a6fondo);
  // la olla hierve: el caldo amarillo con burbujas, el vapor y la llama azul debajo
  for (let x = 94; x < 149; x++) R.pset(x, 114, Math.sin(x * 0.7 + t * 9) > 0.5 ? H('#ffe8a0') : H('#e8b040'));
  for (let k = 0; k < 7; k++) { const u = (t * 1.6 + k / 7) % 1; if (u < 0.7) { R.disco(ri(98 + k * 8), ri(114 - Math.sin(u * Math.PI) * 2), 1, H('#fff0c0')); } }
  for (let k = 0; k < 12; k++) { const u = (t * 0.45 + k / 12) % 1; tin(96 + k * 4.5 + Math.sin(u * 6 + k) * 4, 110 - u * 44, H('#ffffff'), 0.55 * (1 - u)); }
  for (let x = 96; x < 148; x += 5) { const f = Math.sin(t * 15 + x); R.pset(x, 146, f > 0 ? H('#4a7ae8') : H('#8ab0ff')); R.pset(x + 1, 146, H('#2a4ab8')); }
  // por la ventana: un pájaro cruza el cielo del atardecer (recortado al cristal)
  R.recorte([13, 45, 65, 91]); { const u = ((t - ⟨23.62⟩) * 0.22) % 1, px = ri(lerp(70, 8, u)), py = ri(58 + Math.sin(u * 9) * 3); pajaro(px, py, t, H('#4a3a4a'), 1); } R.recorte(null);
  // el segundero rojo del reloj, que avanza a saltos
  { const a = -Math.PI / 2 + Math.floor(t) * Math.PI / 30; R.linea(160, 60, ri(160 + Math.cos(a) * 8), ri(60 + Math.sin(a) * 8), H('#c83a2a')); R.pset(160, 60, K); }
  // la lámpara del techo, que se mece un poco con el vapor (x 232, lejos de la barra del año y de la zona de Atom)
  { const sw = Math.sin(t * 1.3) * 0.07, lx = ri(232 + Math.sin(sw) * 24), ly = 24;
    R.linea(232, 0, lx, ly - 6, K); R.poligono([[lx - 9, ly + 2], [lx - 4, ly - 6], [lx + 4, ly - 6], [lx + 9, ly + 2]], K); R.poligono([[lx - 8, ly + 1], [lx - 3, ly - 5], [lx + 3, ly - 5], [lx + 8, ly + 1]], H('#3a7a5a')); R.linea(lx - 3, ly - 5, lx - 7, ly + 1, H('#6aaa84'));
    R.disco(lx, ly + 3, 2, H('#fff4c8')); R.halo(lx, ly + 4, 14, RAM('#c8b8a0', '#f0e0b8', '#fff8e0'), 0.35); }
  // el gato de la ventana duerme y mueve la cola
  { const gx = 24, gy = 112; R.disco(gx, gy, 4, K); R.disco(gx, gy, 3, H('#8a7a6a')); R.disco(gx + 4, gy - 2, 3, K); R.disco(gx + 4, gy - 2, 2, H('#8a7a6a')); R.pset(gx + 3, gy - 5, K); R.pset(gx + 6, gy - 5, K); R.linea(gx - 4, gy + 1, gx - 8, ri(gy + 2 + Math.sin(t * 3) * 2), K); }
  // Atom, de pie en la encimera junto a la olla: lleva el tarro, ve la etiqueta, se le caen los ojos, devuelve los hilillos
  const va = ent(t, ⟨23.7⟩, ⟨24.5⟩), ve = t > ⟨25.4⟩, ojos = tramo(t, ⟨25.92⟩, ⟨26.9⟩), devuelve = t > ⟨26.5⟩ && t < ⟨28.8⟩, cierra = t > ⟨28.9⟩;
  const ax = ri(lerp(196, 176, va)), a = AT.atom(R, ax, 146, t, { s: 2, dir: -1, pose: 'sostiene', cara: cierra ? 'sonrisa' : ve && ojos < 0.6 ? 'sorpresa' : devuelve ? 'triste' : 'normal', habla: t > ⟨27.9⟩ ? habla(t) : 0 });
  const [mx, my] = a.mano, tx = cierra ? ax - 2 : mx, ty = cierra ? 138 : my + 6;
  tarro(tx, ty, 2, 0.6, !devuelve || t > ⟨28.6⟩);
  // la etiqueta del precio: cuelga del tarro y se da la vuelta en «gathered»
  { const gx = tx + 9, gy = ty - 16, giro = ve ? ent(t, ⟨25.4⟩, ⟨25.7⟩) : 0, w = ri(lerp(3, 26, giro)); R.linea(tx + 6, ty - 17, gx, gy, K); R.rect(gx, gy, gx + w, gy + 11, K); R.rect(gx + 1, gy + 1, gx + w - 1, gy + 10, H('#f4ecd8'));
    if (giro >= 1) { R.numero('$$$', gx + 14, gy + 9, { centro: true, color: H('#c83a2a') }); if (t < ⟨26.3⟩) AT.anillo(R, gx + 13, gy + 5, 18, 11, t, tramo(t, ⟨25.7⟩, ⟨26.2⟩)); } }
  // la pizca en la otra mano, sobre la olla (antes de ver el precio): un hilillo cae
  if (va > 0.5 && !ve) { const px = 150, py = 106; R.pset(px, py, H('#d82a1e')); R.pset(px + 1, py + 1, H('#d82a1e')); R.pset(px - 1, py + 1, H('#a81a14')); if (t > ⟨24.8⟩) R.pset(px - 2, ri(py + 2 + ((t * 18) % 8)), H('#d82a1e')); R.linea(px + 2, py + 1, ax - 6, my, H('#c8c8d0')); }
  // los ojos que se caen, botan en la encimera y vuelven a su sitio
  if (ojos > 0 && ojos < 1) for (let k = 0; k < 2; k++) { const ox = a.centro[0] - 5 + k * 10 + ojos * 16 * (k ? 1 : -1), base = 145, y0 = a.centro[1] - 3, u = ojos;
    const y = u < 0.35 ? lerp(y0, base - 3, (u / 0.35) ** 2) : u < 0.75 ? base - 3 - Math.sin((u - 0.35) / 0.4 * Math.PI) * 12 : lerp(base - 3, y0, ((u - 0.75) / 0.25)); R.disco(ri(ox), ri(y), 4, K); R.disco(ri(ox), ri(y), 3, H('#ffffff')); R.disco(ri(ox) + (k ? -1 : 1), ri(y), 1, K); }
  // los hilillos vuelven de la olla al tarro, uno a uno
  if (devuelve) for (let k = 0; k < 3; k++) { const ta = ⟨26.6⟩ + k * 0.6, u = tramo(t, ta, ta + 0.45); if (u <= 0) { R.linea(132 + k * 5, 113, 133 + k * 5, 111, H('#d82a1e')); continue; } if (u >= 1) continue; const x = lerp(132 + k * 5, tx, u), y = lerp(112, ty - 20, u) - Math.sin(u * Math.PI) * 18; R.linea(ri(x), ri(y), ri(x) + 1, ri(y) - 2, H('#d82a1e')); R.pset(ri(x) + 2, ri(y) - 3, H('#ff6a4a')); }
  if (cierra) { corazon(ax + 4, 96 - ri(tramo(t, ⟨28.9⟩, ⟨29.9⟩) * 6), 2); cifra('$', ax + 30, 106, t, ⟨28.9⟩, { tam: 16 }); }
};
'''

AZA_RODAR = r'''
const efectos = [[0.3, 'pop'], [⟨2.12⟩, 'pop'], [⟨3.3⟩, 'papel'], [⟨5.16⟩, 'brillo'],
  [⟨7.44⟩, 'tic'], [⟨8.0⟩, 'tic'], [⟨10.3⟩, 'pop'], [⟨11.2⟩, 'pop'],
  [⟨13.0⟩, 'tic'], [⟨14.12⟩, 'campana'], [⟨15.7⟩, 'brillo'],
  [⟨16.4⟩, 'whoosh'], [⟨18.0⟩, 'tic'], [⟨19.54⟩, 'pop'],
  [⟨21.4⟩, 'whoosh'], [⟨21.9⟩, 'campana'], [⟨22.82⟩, 'brillo'],
  [⟨24.0⟩, 'burbujas'], [⟨25.45⟩, 'papel'], [⟨26.05⟩, 'boing'], [⟨26.6⟩, 'tic'], [⟨27.8⟩, 'tic'], [⟨28.9⟩, 'toc']];
T.rodar(E, R, [[0, a1], [⟨6.16⟩, a2], [⟨12.32⟩, a3], [⟨16.10⟩, a4], [⟨20.10⟩, a5], [⟨23.62⟩, a6]], { efectos, año: 0 });
'''

E['dr-muaddib'] = ("Muad'Dib", '''// DR-MUADDIB (frases 19–21), sin cartela, año 0. Trece planos; cortan en la palabra de la voz inglesa:
// 1 · «In the second movie» (fondo local: la meseta de las trampas de rocío al alba): Paul llena su cántaro en la trampa
//   y en «just another Fremen» se mete en el hueco de la fila de Fremen que pasa con sus cántaros.
// 2 · «He takes a tribe name» (fondo local a ras de suelo): Stilgar se acerca a Paul y en «Usul» le pone la mano en el
//   hombro; la tribu alza los brazos; una caravana lejana cruza la duna del fondo;
//   en «Muad'Dib» el ratón canguro sale de la madriguera en primer término, salta y en «mouse» se planta; Paul sonríe.
// 3 · «And the day he rides» (planeta desierto general, día): la loma, NUESTRO gusano sale en «worm»; Paul corre, clava
//   los garfios en «hooks», sube y en «folds» abre un pliegue y se pone de pie. GAG (Atom al doble, para que se lea): llega
//   con sus garfios, salta y se queda colgado boca abajo del flanco, botando; al final sonríe.
// 4 · «the whole tribe cheers» (fondo local: la gran duna bajo el cielo): la tribu salta; el gusano se hunde al fondo;
//   Chani va hacia Paul (corazón en «love»), le pincha el halo de profeta («but») y en «one of her own» se lo lleva.
// 5 · «Meanwhile, his mother drinks» (sietch cuarto general): el odre, el cuenco que brilla, «poison»: cae.
// 6 · «and survives it» (fondo local: la cueva de las manos pintadas): se levanta con los ojos azules; la vieja alza los
//   brazos en «reverend mother»; la lucecita del vientre en «pregnant» y su órbita en «Alia».
// 7 · «who will be born knowing» (fondo local: la galería en perspectiva): las antepasadas aparecen junto a sus lámparas,
//   del fondo hacia Jessica, en «ancestors»; la luz del vientre late en «knew».
// 8 · «and Jessica begins to spread» (sietch sala entrada, ocaso): la caravana del sur; el sol de la profecía en
//   «prophecy» se parte en chispas que encienden los campamentos lejanos; en «south» alzan los brazos.
// 9 · «where the most devout Fremen» (fondo local: la atalaya del sur): días y noches vuelan y el vigía cambia en cada
//   vuelta; en «messiah» sale una estrella al alba y el vigía alza los brazos.
// 10 · «On the other side» (giedi arena general): un esclavo rastrilla el ruedo; sube el rastrillo; Feyd sale y en
//   «Feyd-Rautha» alza los brazos, los guardias alzan los estandartes y el esclavo suelta el rastrillo y huye.
// 11 · «the Baron's nephew» (giedi arena palco): el barón lo señala; la vuelta teatral; el medallón que Feyd atrapa en
//   «everything».
// 12 · «while Paul's Fremen raid» (fondo local: el asalto): saltan al techo de la cosechadora; revientan las lejanas en
//   «one after another»; en «until» se para y la arena se la traga.
// 13 · «business» (fondo local: el campo de aterrizaje de Arrakeen): el indicador baja a 0; el mozo llega con su
//   carretilla vacía; las cajas se tambalean en «wobble»; en «nothing flies» el ornitóptero sube un palmo y vuelve a caer
//   y el mozo se encoge de hombros.''',
                    _hornea('dr-muaddib', COMUN + MIS + MIO + MUAD1 + MUAD2 + MUAD3 + M13 + MUAD_RODAR))

E['dr-azafran'] = ('Fíjate: el azafrán', '''// DR-AZAFRAN (frase 22, PAUSA «fíjate»), sin cartela, año 0. Seis planos; cortan en la palabra de la voz inglesa:
// 1 · «And notice this» (el último plano de dr-muaddib, congelado en gris azulado): Atom entra, señala el indicador
//   vacío; la Tierra en «here on Earth»; saca el tarrito de azafrán en «a spice» y en «treasure» brilla como un tesoro.
// 2 · «saffron» (pausas azafran general): Atom con la flor grande; sus tres hilillos se encienden en «three little red
//   threads»; las recolectoras arrancan flores en «picked by hand, one by one».
// 3 · «So it takes about a hundred and fifty flowers» (pausas azafran mesa): el contador sube a 150; la balanza de un gramo
//   se nivela en «gram».
// 4 · «and about forty hours» (fondo local a ras de las flores): el sol cruza el cielo una y otra vez; el reloj cuenta 40;
//   en «kilo» la recolectora levanta la cesta llena («1»).
// 5 · «which is why it's the most expensive spice» (fondo local: el puesto del mercado): el tendero echa especia en un
//   cucurucho; el azafrán sube al primer puesto del podio (el tendero se vuelve, asombrado) y en «world» Atom le pone la
//   corona y el tendero alza los brazos.
// 6 · «So when something can only be gathered slowly» (fondo local, GAG: la cocina de Atom): la etiqueta «$$$», los ojos
//   que se caen, los hilillos que vuelven al tarro uno a uno, y en «sets the price» Atom lo cierra y lo abraza (de fondo:
//   la olla hierve, la lámpara se mece, el segundero salta, un pájaro pasa por la ventana y el gato mueve la cola).''',
                    _hornea('dr-azafran', COMUN + MIS + MIO + _literal(M13)
 + AZA + AZA_RODAR))
