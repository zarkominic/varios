# Borrador de las escenas del grupo S7 del ep51 (Dune, resumen): dr-cierre.
# Formato del 11: E[id] = (título, comentario de cabecera, cuerpo). Los instantes se escriben en segundos de la escena
# con la marca ⟨s⟩ y se pasan aquí a en('marca', fracción) con las marcas reales de la voz (marcas-ep51.json).
# Las ayudas comunes (COMUN y MIS) vienen del módulo del grupo S6 (escenas6.py), copiadas tal cual.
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
# ═══ LO COMÚN (copiado de escenas6.py) ═══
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

# ═══ ayudas de S6 (copiadas de escenas6.py) ═══
MIS = r'''
const habla = (t, a = 0.2, b = 999) => (t > a && t < b && Math.sin(t * 17) > -0.2 && Math.sin(t * 2.1) > -0.8 ? 1 : 0);
const ent = (t, a, b) => ease(tramo(t, a, b));
// lo que dibuja f, convertido en silueta de color col (con un filo rim en los bordes de arriba y los lados)
const silueta = (f, x0, y0, x1, y1, col, rim) => { const B = R.buf, cp = B.slice(), r = f(), S = new Set();
  for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const i = y * 320 + x; if (B[i] !== cp[i]) { B[i] = col; S.add(i); } }
  if (rim) for (const i of S) if (!S.has(i - 320) || !S.has(i - 1) || !S.has(i + 1)) B[i] = rim;
  return r; };
// un personaje tumbado (la cabeza a la izquierda; arriba en y): el sprite capturado y girado
const tumbado = (def, x, y, t, o = {}, sil) => { const cap = capturar(() => R.actor(def, 2, 33, t, { quieto: true, ...o }), 22, 34); pegar(cap, x, y, { rot: 'izq', w: 22, sil }); };
// la cabeza de un actor (dónde: aprox.) para colocar lágrimas, bocas y halos
const cabeza = (x, s, dir = 1) => [x + 7 + dir * 2, s - 19];
// una multitud de siluetas (cabeza y hombros) en una fila: base y, n personas; brazos 0–1: cuántos alzan los puños
const multitud = (t, x0, x1, y, n, sem, col, rim, brazos = 0, esc = 1, ojos = null, va = 0) => {
  for (let k = 0; k < n; k++) { const x = ri(x0 + (k + hh(k, 1, sem) * 0.8) * (x1 - x0) / n + va * (0.7 + hh(k, 6, sem) * 0.6)), alto = ri((10 + hh(k, 2, sem) * 4) * esc), bob = Math.sin(t * 3 + k * 1.7) > 0.7 ? 1 : 0, by = y - bob - ri(hh(k, 5, sem) * 2);
    const w = Math.max(2, ri(3 * esc)), hr = Math.max(2, ri(2.6 * esc)), hy = by - alto + hr;
    R.poligono([[x - w - 1, by + 1], [x + w + 1, by + 1], [x + w, hy + hr], [x - w, hy + hr]], col); R.disco(x, hy, hr, col);
    if (rim) { R.pset(x - 1, hy - hr, rim); R.pset(x, hy - hr, rim); R.pset(x - w, hy + hr + 1, rim); }
    if (brazos > hh(k, 3, sem)) { const ar = Math.sin(t * 7 + k * 2.1) > 0 ? 1 : 0, a2 = Math.sin(t * 7 + k * 2.1 + 1.6) > 0 ? 1 : 0;
      R.linea(x - w, hy + hr + 1, x - w - 2, hy - hr - 1 - ar, col); R.linea(x + w, hy + hr + 1, x + w + 2, hy - hr - 1 - a2, col); R.disco(x - w - 2, hy - hr - 2 - ar, 1, col); R.disco(x + w + 2, hy - hr - 2 - a2, 1, col);
      if (rim) { R.pset(x - w - 2, hy - hr - 3 - ar, rim); R.pset(x + w + 2, hy - hr - 3 - a2, rim); } }
    if (ojos && hh(k, 4, sem) > 0.35 && Math.sin(t * 1.3 + k) > -0.8) { R.pset(x - 1, hy, ojos); R.pset(x + 1, hy, ojos); } } };
// roca tramada (estratos, grano y grietas) dentro de una región (dentro(x, y) true); luz(x, y) suma
const rocaT = (x0, y0, x1, y1, ram, luz, sem = 1, dentro = null, estrato = 0.45) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (dentro && !dentro(x, y)) continue;
  let v = (luz ? luz(x, y) : 2) + (hh(x >> 2, y >> 1, sem) - 0.5) * 0.8 + (hh(x, y, sem + 1) - 0.5) * 0.35; const es = Math.sin(y * estrato + Math.sin(x * 0.05 + sem) * 2.4 + hh(x >> 4, 0, sem) * 2);
  if (es > 0.93) v -= 1.1; else if (es > 0.78) v += 0.45; if (hh(x >> 1, y >> 3, sem + 5) < 0.025) v -= 1.2; R.pset(x, y, rampa(ram, v, x, y)); } };
// grietas: un paseo al azar que baja desde (x, y)
const grieta = (x, y, n, c, sem = 1) => { let cx = x, cy = y; for (let k = 0; k < n; k++) { R.pset(ri(cx), ri(cy), c); cx += (hh(k, 1, sem) - 0.5) * 2.2; cy += 1; if (hh(k, 2, sem) < 0.12) R.pset(ri(cx) + 1, ri(cy), c); } };
// una nave de las Grandes Casas (proa a la izquierda con dir 1): casco con planchas, torre, ventanillas y motor
const NAVE = RAM('#14141e', '#262634', '#3a3a4e', '#56566e', '#7a7a92');
const nave = (x, y, s, luz, t, k = 0, roja = 0, motor = 0, dir = 1) => { const L = 44 * s, Hh = 8 * s, X = (i) => ri(x + dir * i);
  R.poligono([[X(-L / 2), ri(y)], [X(-L / 2 + 8 * s), ri(y - Hh / 2)], [X(L / 2 - 4 * s), ri(y - Hh / 2 - 2 * s)], [X(L / 2), ri(y - Hh / 2)], [X(L / 2), ri(y + Hh / 2 + s)], [X(-L / 2 + 8 * s), ri(y + Hh / 2)]],
    (px, py) => rampa(NAVE, 3.2 - (py - (y - Hh / 2 - 2 * s)) / (Hh + 3 * s) * 3 + (hh(px >> 2, py >> 1, 40 + k) - 0.5) * 0.4 - (((px - x) * dir + 999) % (9 * s) < 1 ? 0.9 : 0), px, py));
  R.poligono([[X(L / 8), ri(y - Hh / 2 - s)], [X(L / 8 + 4 * s), ri(y - Hh / 2 - 5 * s)], [X(L / 4 + 4 * s), ri(y - Hh / 2 - 5 * s)], [X(L / 4 + 6 * s), ri(y - Hh / 2 - 2 * s)]], NAVE[2]);
  R.linea(X(L / 8 + 4 * s), ri(y - Hh / 2 - 5 * s), X(L / 4 + 4 * s), ri(y - Hh / 2 - 5 * s), NAVE[4]); R.linea(X(-L / 2 + 8 * s), ri(y - Hh / 2), X(L / 2 - 4 * s), ri(y - Hh / 2 - 2 * s), NAVE[4]);
  const cl = roja > 0 ? mez(luz, H('#ff3a2a'), roja) : luz;
  for (let i = -L / 2 + 10 * s; i < L / 2 - 6 * s; i += 3 * s) if (hh(ri(i), k, 41) > 0.3 && Math.sin(t * 0.7 + i * 0.3 + k) > -0.6) R.pset(X(i), ri(y), cl);
  if (Math.sin(t * 3 + k) > 0) R.pset(X(-L / 2 + 2), ri(y), H('#ff5a4a'));
  if (motor > 0) { const m = motor * (0.8 + Math.sin(t * 20 + k) * 0.2); R.halo(X(L / 2 + 3 * s), ri(y), 6 * s * m + 2, RAM('#3a2a5a', '#8a5ad8', '#c8a0ff', '#ffffff'), 1.3); for (let j = 0; j < ri(14 * s * m); j++) tin(X(L / 2 + 2 + j), ri(y + Math.sin(j + t * 30) * 0.6), H('#e8d8ff'), 0.8 * (1 - j / (14 * s * m + 1))); } };
// un cuenco de barro con el Agua de Vida que brilla azul (b 0–1: cuánto)
const AZ = RAM('#1a3a8a', '#2a6ad8', '#5aa0ff', '#bfe4ff'), AZH = RAM('#141c3a', '#1e3270', '#2e5ab8', '#5a8ae8');
const cuenco = (x, y, t, b = 1, lleno = 1) => { x = ri(x); y = ri(y); if (b > 0.05) R.halo(x, y - 2, 10 + b * 8 + Math.sin(t * 6) * 1.5, AZH, 0.6 + b * 0.6);
  R.poligono([[x - 5, y - 3], [x + 5, y - 3], [x + 3, y + 1], [x - 3, y + 1]], H('#6a3a22')); R.linea(x - 4, y - 2, x + 3, y - 2, H('#8a5232')); R.linea(x - 2, y + 1, x + 2, y + 1, H('#3a1e12'));
  if (lleno > 0) { R.linea(x - 4, y - 3, x + 4, y - 3, AZ[2]); R.pset(x - 1 + ri(Math.sin(t * 4) * 2), y - 3, AZ[3]); if (b > 0.3) for (let k = 0; k < 3; k++) { const u = (t * 0.8 + k * 0.33) % 1; tin(x - 2 + k * 2 + Math.sin(t * 3 + k) , y - 4 - u * 7, AZ[3], 0.8 * (1 - u)); } } };
// el martilleador: una estaca con su martillo que sube y baja (golpe 0–1 cuando cae)
const martilleador = (x, y, t, activo) => { x = ri(x); y = ri(y); const g = activo ? Math.max(0, Math.sin(t * 7)) : 0; R.rect(x - 1, y - 10, x + 1, y, H('#3a2a1e')); R.pset(x - 1, y - 9, H('#6a5038')); R.rect(x - 2, y - 13 - ri(g * 3), x + 2, y - 11 - ri(g * 3), H('#8a7a62')); R.pset(x - 2, y - 13 - ri(g * 3), H('#c8b898'));
  for (let k = 0; k < 3; k++) R.pset(x - 3 + k * 3, y + 1, H('#7a5a3a')); };
// anillos de arena que se abren desde un golpe
const ondasArena = (t, x, y, a, c) => { for (let k = 0; k < 3; k++) { const u = ((t - a) * 0.9 + k * 0.33) % 1; if (t < a + k * 0.3) continue; const rx = 4 + u * 40, ry = rx * 0.22; for (let q = 0; q < 6.28; q += 0.12) if (Math.sin(q) > -0.2) tin(x + Math.cos(q) * rx, y + Math.sin(q) * ry, c, 0.6 * (1 - u)); } };
// una ola de arena (el lomo anillado de lo que va debajo): proa en (x, y), largo len, alto a; dir hacia donde va
const ARL = RAM('#6a4426', '#8a5a32', '#b07a44', '#d09a5a', '#ecc080');
const olaArena = (t, x, y, len, a, dir = 1, sem = 1) => { for (let i = 0; i < len; i++) { const u = i / len, hgt = a * Math.sin(Math.min(1, u * 3.2 + 0.06) * Math.PI / 2) * (1 - u * 0.75), px = ri(x - dir * i);
    for (let j = 0; j <= hgt; j++) { const py = ri(y - j), anillo = ((i + ri(t * 6)) % 7) < 1, v = 1.4 + (j / Math.max(1, hgt)) * 2.4 - (anillo ? 1.1 : 0) + (hh(px, py, sem) - 0.5) * 0.5; R.pset(px, py, rampa(ARL, v, px, py)); }
    if (hgt > 2 && hh(i, ri(t * 9), sem) > 0.86) tin(px, ri(y - hgt - 1 - hh(i, 3, sem) * 3), H('#f4d8a0'), 0.7); }
  for (let k = 0; k < 14; k++) { const u = (t * 1.6 + hh(k, 1, sem)) % 1; tin(x + dir * (2 + u * 10), y - a * 0.9 * (1 - u) - hh(k, 2, sem) * 4, H('#f0d098'), 0.8 * (1 - u)); }
  for (let i = 0; i < len * 1.4; i++) { const px = x - dir * (len + i * 0.6); if (hh(ri(px), 7, sem) > 0.4) tin(px, y + 1, H('#5a3a22'), 0.35); } };
// un marco dorado flotante con una escena dentro (fn dibuja recortado al hueco); u 0–1 lo abre
const marco = (x, y, w, h, u, fn, t) => { if (u <= 0.02) return; const cx = x + w / 2, cy = y + h / 2, W = ri(w * u), Hh = ri(h * (0.4 + 0.6 * u)), x0 = ri(cx - W / 2), y0 = ri(cy - Hh / 2), x1 = x0 + W, y1 = y0 + Hh;
  R.halo(ri(cx), ri(cy), Math.max(W, Hh) * 0.7, RAM('#0e1630', '#1e2a58', '#3a4a8a'), 0.9);
  R.recorte([x0 + 1, y0 + 1, x1 - 1, y1 - 1]); fn(x0, y0, x1, y1); R.recorte(null);
  R.linea(x0, y0, x1, y0, H('#ffe08a')); R.linea(x0, y1, x1, y1, H('#a8782a')); R.linea(x0, y0, x0, y1, H('#e8c060')); R.linea(x1, y0, x1, y1, H('#a8782a'));
  R.pset(x0, y0, H('#fffbe0')); R.pset(x1, y0, H('#fffbe0')); if (Math.sin(t * 3 + x) > 0.6) R.pset(x0 + ri((t * 20) % W), y0, H('#ffffff')); };
// un relleno (llenar el hueco del marco) de pixel en pixel con una función de color
const llenaF = (x0, y0, x1, y1, f) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, f(x, y)); };
// la manta de las estrellas que titilan con un tono
const ESTN = [H('#6a6a8a'), H('#d8d8f0')];
'''

# ═══ lo propio de S7: capas con transparencia, el aviso, el libro de las dos lunas, la tiza, el perfil que cambia ═══
MIO = r'''
const HAB = (t, a = -1, b = 999) => (t > a && t < b && parp(t, 16) ? 1 : 0);
// una capa con huecos (lo que no pinta fn deja ver lo de debajo): se guarda la lista de píxeles pintados
const CAPT = new Map();
const capaT = (clave, fn) => { let c = CAPT.get(clave); if (!c) { const b = R.nuevo(); const prev = R.usar(b); R.recorte(null); b.fill(MARCA); fn(); R.recorte(null); R.usar(prev);
    const idx = [], col = []; for (let i = 0; i < 57600; i++) if (b[i] !== MARCA) { idx.push(i); col.push(b[i]); } c = { idx: Int32Array.from(idx), col: Uint32Array.from(col) }; CAPT.set(clave, c); }
  const B = R.buf, I = c.idx, Cc = c.col; for (let k = 0; k < I.length; k++) B[I[k]] = Cc[k]; };
// el triángulo de aviso (amarillo, filo negro y «!»): vértice de arriba en (x, y), lado s; br: brillo extra
const AVI = RAM('#b87808', '#e0a418', '#f8c830', '#ffe070', '#fff4b8');
const aviso = (x, y, s, br = 0) => { x = ri(x); y = ri(y); const hgt = ri(s * 0.87), w = s / 2;
  R.poligono([[x, y - 2], [ri(x + w + 2), y + hgt + 1], [ri(x - w - 2), y + hgt + 1]], K);
  R.poligono([[x, y + 1], [ri(x + w - 0.5), y + hgt - 1], [ri(x - w + 0.5), y + hgt - 1]], (px, py) => rampa(AVI, 3 - (py - y) / hgt * 1.6 + (px < x ? 0.5 : -0.2) + br, px, py));
  const b = Math.max(1, ri(s / 16)), e0 = y + ri(hgt * 0.32), e1 = y + ri(hgt * 0.66);
  R.rect(x - b, e0, x + b - (b > 1 ? 0 : 0), e1, K); R.rect(x - b, e1 + 2 + (s > 20 ? 1 : 0), x + b, e1 + 2 + (s > 20 ? 1 : 0) + b * 2 - 1, K);
  if (s > 16) R.linea(x - 1, y + 3, ri(x - w + 3), y + hgt - 3, H('#fff8d8')); };
// el libro de las dos lunas (de pie, de cara): x0, y0 esquina de arriba, w × h; br: brillo de las lunas 0–1
const LIBN = RAM('#0e0e26', '#181838', '#24244c', '#343462', '#4a3a6a');
const libro = (x0, y0, w, hgt, t, br = 0) => { R.rect(x0 - 1, y0 - 1, x0 + w + 1, y0 + hgt + 1, K);
  for (let j = 0; j <= hgt; j++) for (let i = 0; i <= w; i++) { const x = x0 + i, y = y0 + j; let v = 2.6 - j / hgt * 1.6 + (hh(i, j, 701) - 0.5) * 0.4; if (i < 3) v = 0.6 + (i === 1 ? 0.8 : 0); R.pset(x, y, rampa(LIBN, v, x, y)); }
  // la duna de la tapa y las dos lunas
  for (let i = 3; i <= w; i++) { const dy = ri(hgt * 0.72 + Math.sin(i * 0.25) * 2 + (i / w) * 3); for (let j = dy; j <= hgt; j++) R.pset(x0 + i, y0 + j, rampa(RAM('#6a3a26', '#9a5a32', '#c88044', '#e8a858'), 2.6 - (j - dy) * 0.25 + (hh(i, j, 702) - 0.5) * 0.5, x0 + i, y0 + j)); }
  const m1 = [x0 + ri(w * 0.58), y0 + ri(hgt * 0.34), Math.max(3, ri(w * 0.2))], m2 = [x0 + ri(w * 0.3), y0 + ri(hgt * 0.2), Math.max(2, ri(w * 0.1))];
  if (br > 0) R.halo(m1[0], m1[1], m1[2] * 3 * br + 2, RAM('#24244c', '#5a5a8a', '#c8c8e8'), 0.8 * br);
  R.disco(m1[0], m1[1], m1[2], H('#e8e4d4')); R.disco(m1[0] - 1, m1[1] - 1, m1[2] - 1, H('#fbf8ec')); R.pset(m1[0] + 1, m1[1] + 1, H('#c8c4b4'));
  R.disco(m2[0], m2[1], m2[2], H('#d89a7a')); R.pset(m2[0] - 1, m2[1] - 1, H('#f0c0a0'));
  for (let i = 4; i < w; i += 3) R.pset(x0 + i, y0 + 2, H('#c8a040')); for (let i = 4; i < w; i += 3) R.pset(x0 + i, y0 + hgt - 2, H('#c8a040'));
  if (Math.sin(t * 2.2) > 0.85) R.pset(x0 + w - 2, y0 + 3, H('#ffffff')); };
// tiza: un trazo (linea) con huecos de tiza; u 0–1 cuánto se ha escrito
const TIZA = H('#e8eee0'), TIZAS = H('#9aaa9a');
const tiza = (x0, y0, x1, y1, u = 1, sem = 0) => { const n = Math.max(1, ri(Math.hypot(x1 - x0, y1 - y0))), m = ri(n * u); for (let i = 0; i <= m; i++) { const x = ri(x0 + (x1 - x0) * i / n), y = ri(y0 + (y1 - y0) * i / n); R.pset(x, y, hh(x, y, 703 + sem) > 0.18 ? TIZA : TIZAS); } };
// un bocadillo de tiza (rectángulo redondeado con la cola abajo a la izquierda); u 0–1 se va dibujando
const bocTiza = (x0, y0, x1, y1, u, sem) => { const segs = [[x0 + 2, y0, x1 - 2, y0], [x1, y0 + 2, x1, y1 - 2], [x1 - 2, y1, x0 + 10, y1], [x0 + 10, y1, x0 + 5, y1 + 5], [x0 + 5, y1 + 5, x0 + 6, y1], [x0 + 6, y1, x0 + 2, y1], [x0, y1 - 2, x0, y0 + 2]];
  const L = segs.map(([a, b, c, d]) => Math.hypot(c - a, d - b)), tot = L.reduce((p, q) => p + q, 0); let resto = u * tot;
  segs.forEach(([a, b, c, d], k) => { if (resto <= 0) return; const f = Math.min(1, resto / L[k]); tiza(a, b, c, d, f, sem + k); resto -= L[k]; });
  if (u >= 1) for (const [a, b] of [[x0 + 1, y0 + 1], [x1 - 1, y0 + 1], [x1 - 1, y1 - 1], [x0 + 1, y1 - 1]]) R.pset(a, b, TIZA); };
// el perfil de una cabeza y unos hombros (en coordenadas locales: base en (55, 118)) para la sombra que cambia de cara;
// tipo 0 capucha, 1 melena, 2 calvo con nariz grande, 3 corona de picos, 4 moño y barba; dedo: el dedo en los labios
const perfil = (s, tipo, dedo, ax = 1) => { const cx = 55, b = 118, c = K, X = (u) => ri(cx + u * s * ax), Y = (v) => ri(b - v * s);
  R.poligono([[X(-17), Y(0)], [X(17), Y(0)], [X(12), Y(13)], [X(-12), Y(13)]], c); R.poligono([[X(-4), Y(13)], [X(4), Y(13)], [X(3.5), Y(20)], [X(-3.5), Y(20)]], c);
  R.disco(X(0.5), Y(27), ri(8.5 * s), c);
  if (tipo === 0) R.poligono([[X(-13), Y(12)], [X(-14), Y(30)], [X(-9), Y(47)], [X(2), Y(38)], [X(10), Y(30)], [X(10), Y(20)], [X(13), Y(12)]], c);
  if (tipo === 1) { R.poligono([[X(-2), Y(37)], [X(-12), Y(34)], [X(-17), Y(20)], [X(-19), Y(4)], [X(-8), Y(8)], [X(-3), Y(20)]], c); R.poligono([[X(2), Y(36)], [X(10), Y(33)], [X(9), Y(29)]], c); }
  if (tipo === 2) { R.poligono([[X(7), Y(32)], [X(19), Y(24)], [X(7), Y(21)]], c); R.poligono([[X(5), Y(20)], [X(12), Y(16)], [X(1), Y(14)]], c); R.disco(X(-8), Y(27), ri(3 * s), c); }
  if (tipo === 3) { R.rect(Math.min(X(-8), X(8)), Y(37), Math.max(X(-8), X(8)), Y(33), c); for (let k = -1; k <= 1; k++) R.poligono([[X(k * 6 - 3), Y(36)], [X(k * 6), Y(49 - Math.abs(k) * 3)], [X(k * 6 + 3), Y(36)]], c); }
  if (tipo === 4) { R.disco(X(-3), Y(41), ri(5 * s), c); R.poligono([[X(1), Y(22)], [X(10), Y(21)], [X(5), Y(2)]], c); }
  if (dedo) { R.poligono([[X(15), Y(0)], [X(21), Y(3)], [X(14), Y(20)], [X(10), Y(18)]], c); R.disco(X(12), Y(19), ri(3.5 * s), c); R.rect(Math.min(X(11), X(13)), Y(31), Math.max(X(11), X(13)), Y(19), c); }
};
// un coche de los de ahora visto de lado (x: el morro; dir −1 va a la izquierda), con ruedas que giran y faros
const coche = (x, y, t, col, dir = -1) => { const X = (i) => ri(x - dir * i), cl = [H('#1a1a22'), col[0], col[1], col[2]];
  R.poligono([[X(0), y - 3], [X(2), y - 9], [X(16), y - 11], [X(24), y - 19], [X(44), y - 19], [X(52), y - 11], [X(58), y - 10], [X(60), y - 3]], (px, py) => rampa(cl, 3 - (py - (y - 19)) * 0.12 + (hh(px >> 2, py, 77) - 0.5) * 0.2, px, py));
  R.poligono([[X(18), y - 11], [X(25), y - 17], [X(33), y - 17], [X(33), y - 11]], H('#3a5068')); R.poligono([[X(35), y - 11], [X(35), y - 17], [X(43), y - 17], [X(49), y - 11]], H('#3a5068'));
  R.linea(X(26), y - 16, X(29), y - 13, H('#9ab0c8')); R.linea(X(1), y - 5, X(59), y - 5, K); R.pset(X(1), y - 8, H('#fff4c0')); R.pset(X(2), y - 8, H('#fff4c0')); R.pset(X(59), y - 8, H('#e83a2a'));
  for (const wx of [12, 48]) { R.disco(X(wx), y - 2, 4, K); R.disco(X(wx), y - 2, 2, H('#8a8a94')); const a = t * 14; R.pset(ri(X(wx) + Math.cos(a) * 2), ri(y - 2 + Math.sin(a) * 2), H('#2a2a30')); } };
// pegar un sprite capturado a escala s, solo dentro de una elipse (cx, cy, rx, ry); u (0–1) lo funde por tramado
const pegarOval = (cap, X, Y, s, cx, cy, rx, ry, u = 1, tinte = null) => { for (const [x, y, c] of cap.px) for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) { const X1 = ri(X + x * s + i), Y1 = ri(Y + y * s + j);
  if (((X1 - cx) / rx) ** 2 + ((Y1 - cy) / ry) ** 2 > 1) continue; if (u < 1 && di(X1, Y1) > u) continue; R.pset(X1, Y1, tinte ? mez(c, tinte[0], tinte[1]) : c); } };
'''

# ═══ C1–C3 ═══
C1A3 = r'''
// ── C1 · EL AMANECER DESPUÉS DE LA PARTE DOS (fondo local): el desierto al alba, la ciudadela de Arrakeen en el
// horizonte y Atom en la peña de primer término con la claqueta del «3»; en «3» la cierra; en «picks up» señala la
// ciudad, que enciende sus ventanas e iza sus banderas; sale el sol detrás de ella; una caravana va hacia la ciudad ──
const C1S = RAM('#141436', '#24244c', '#3a2e5c', '#5a3668', '#86426c', '#b4586c', '#da786a', '#f0a474', '#fcd096');
const rocaTop1 = (x) => 124 + 52 * Math.pow(Math.max(0, x - 44) / 86, 2) + Math.sin(x * 0.37) * 1.3 + (x < 14 ? (14 - x) * 0.4 : 0);
const C1M = [126, 5, 0.025, 0.06, 1.4], C1N = [152, 6, 0.016, 0.04, 2.6];
const c1cielo = () => { cieloT(0, 118, C1S, [240, 112, 120, 1.5]);
  estrellasF(46, 40, 511, [H('#4a4a7a'), H('#9a9ac8')]);
  dunasF([[112, 2, 0.04, 0.09, 0.5, RAM('#5a3454', '#6a3c5c', '#7c4864', '#90546a'), false]], -1); };
const c1medio = () => dunasF([[...C1M, RAM('#4e2a44', '#6a3650', '#8a4858', '#ae5e60', '#d07c68'), true]], -1);
const c1delante = () => { dunasF([[...C1N, RAM('#3e2234', '#5a2e40', '#7a3e4a', '#9c5454', '#c0705e', '#e0946c'), true]], -1);
  rocaT(0, 110, 136, 179, RAM('#1a0e1a', '#281622', '#3a202a', '#522c34', '#6e3a3c'), (x, y) => 1.5 + Math.max(0, 1 - (y - rocaTop1(x)) / 9) * 1.5 + (x > 90 ? 0.4 : 0), 501, (x, y) => x < 136 && y >= rocaTop1(x));
  for (let x = 0; x < 134; x++) { const y = ri(rocaTop1(x)); if (y < 179) { R.pset(x, y, H('#f0a07a')); if (x > 60) R.pset(x, y + 1, H('#a85a52')); } }
  for (const [mx, sem] of [[14, 1], [104, 2], [122, 3]]) { const my = ri(rocaTop1(mx)); for (let k = 0; k < 7; k++) R.linea(mx, my, mx - 4 + k + ri(hh(k, sem, 512) * 2), my - 3 - ri(hh(k, sem, 513) * 4), H('#3a2a2a')); }
  for (let k = 0; k < 14; k++) { const x = ri(hh(k, 1, 514) * 120), y = ri(rocaTop1(x) + 4 + hh(k, 2, 514) * 40); if (y < 178) { R.pset(x, y, H('#120a12')); R.pset(x + 1, y, H('#6a3a3c')); } }
  for (let k = 0; k < 6; k++) grieta(ri(10 + hh(k, 1, 516) * 100), ri(rocaTop1(10 + hh(k, 1, 516) * 100) + 3), 10 + ri(hh(k, 2, 516) * 14), H('#100810'), k + 20);
  // piedras sueltas, matas secas y la huella de la caravana en la duna de delante
  for (let k = 0; k < 16; k++) { const x = 140 + ri(hh(k, 1, 517) * 176), y = ri(duna(x, ...C1N)) + 6 + ri(hh(k, 2, 517) * 22), r = 1 + ri(hh(k, 3, 517) * 2.4); if (y > 178) continue;
    R.disco(x, y, r, H('#4a2838')); R.disco(x - 1, y - 1, Math.max(1, r - 1), H('#7a4652')); R.pset(x + 1, y - r, H('#f0a07a')); R.linea(x - r, y + r, x + r + 2, y + r, H('#3a1e2c')); }
  for (const [mx, sem] of [[176, 4], [232, 5], [290, 6], [204, 7]]) { const my = ri(duna(mx, ...C1N)) + 10 + ri(hh(sem, 1, 518) * 12); for (let k = 0; k < 9; k++) R.linea(mx, my, mx - 5 + k + ri(hh(k, sem, 519) * 2), my - 3 - ri(hh(k, sem, 520) * 5), H('#3a2028')); R.pset(mx, my - 6, H('#c87a6a')); }
  for (let k = 0; k < 22; k++) { const u = k / 22, x = ri(lerp(150, 318, u)), y = ri(lerp(176, 158, u) + Math.sin(u * 9) * 3); R.pset(x + (k % 2) * 2, y, H('#5a2e40')); R.pset(x + (k % 2) * 2 + 1, y, H('#a8606a')); } };
const ciudad1 = (t, luz, ban) => { const B1 = RAM('#2e1c3a', '#3e2646', '#503052', '#643c5c', '#d88a70');
  const blk = (x0, y0, x1, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, rampa(B1, 1.3 + (hh(x >> 1, y, 22) - 0.5) * 0.5 - (y - y0) * 0.02 + (y === y0 ? 2.8 : 0) + (x >= x1 - 1 ? 1.6 : 0) + (((x - x0) % 9) < 1 && y > y0 + 2 ? -0.6 : 0), x, y)); };
  blk(166, 102, 316, 116); blk(176, 92, 306, 103); blk(192, 82, 292, 93); blk(212, 72, 270, 83);
  for (let y = 58; y <= 72; y++) for (let x = 226; x <= 256; x++) { const d = Math.hypot((x - 241) / 15, (y - 72) / 14); if (d <= 1) R.pset(x, y, rampa(B1, 1.5 + (d > 0.86 && x > 236 ? 2.6 : 0) + (hh(x, y, 24) - 0.5) * 0.4, x, y)); }
  R.linea(241, 52, 241, 58, B1[1]); R.pset(241, 51, H('#ffd070'));
  for (const [tx, ty, tb] of [[182, 68, 103], [204, 62, 93], [276, 64, 93], [298, 72, 103]]) { blk(tx - 3, ty, tx + 3, tb); for (let k = 0; k < 2; k++) { R.pset(tx - 1, ty + 2 + k * 3, H('#1e1226')); R.pset(tx + 1, ty + 2 + k * 3, H('#1e1226')); } R.linea(tx - 4, ty, tx + 4, ty, H('#e09078')); }
  const filas = [[104, 168, 314], [95, 178, 304], [85, 194, 290], [75, 214, 268]];
  for (let k = 0; k < 64; k++) { const [y, a, b] = filas[k % 4], x = ri(a + 3 + hh(k, 1, 23) * (b - a - 6)); const on = luz > hh(k, 2, 23);
    R.pset(x, y, on ? H('#ffd070') : H('#1e1226')); R.pset(x, y + 1, on ? H('#e89040') : H('#1e1226')); if (on && Math.sin(t * 3 + k) > 0.8) tin(x, y - 1, H('#ffe8a0'), 0.5); }
  for (const [bx, by, k] of [[204, 62, 0], [276, 64, 1], [241, 51, 2]]) { const top = by - 12; R.linea(bx, by - 1, bx, top, H('#2a1830')); const u = ban; if (u <= 0) continue; const fy = ri(lerp(by - 4, top, u));
    for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) { const ond = ri(Math.sin(t * 6 + i * 0.8 + k) * 0.8 * (i / 6)); R.pset(bx + 1 + i, fy + j + ond, j < 2 ? H('#2e6a4a') : H('#1a1620')); } R.pset(bx + 4, fy + 1, H('#e8c060')); } };
const claqueta = (x, y, ang) => { x = ri(x); y = ri(y);
  R.rect(x - 1, y - 1, x + 26, y + 18, K);
  for (let j = 0; j < 18; j++) for (let i = 0; i < 26; i++) R.pset(x + i, y + j, rampa(RAM('#16161e', '#22222e', '#30303e', '#40404e'), 1.3 + (hh(i, j, 31) - 0.5) * 0.5 + (i < 1 || j < 1 ? 1 : 0), x + i, y + j));
  for (let i = 0; i < 26; i++) { const c = ((i >> 2) & 1) ? H('#f4f0e8') : H('#1a1a22'); R.pset(x + i, y + 1, c); R.pset(x + i, y + 2, c); R.pset(x + i, y + 3, c); }
  R.linea(x + 2, y + 6, x + 23, y + 6, H('#7a7a8a')); R.linea(x + 9, y + 6, x + 9, y + 16, H('#7a7a8a')); R.linea(x + 3, y + 10, x + 7, y + 10, H('#7a7a8a')); R.linea(x + 3, y + 14, x + 6, y + 14, H('#7a7a8a'));
  R.numero('3', x + 18, y + 16, { centro: true, color: H('#fff4d0') });
  const ca = Math.cos(-ang), sa = Math.sin(-ang);
  for (let i = -1; i <= 27; i += 0.5) for (let j = -5; j <= 0; j += 0.5) { const px = ri(x + i * ca - j * sa), py = ri(y - 1 + i * sa + j * ca), borde = i < 0 || i > 26.5 || j < -4.5 || j > -0.5;
    R.pset(px, py, borde ? K : ((ri(i - j * 1.2) >> 2) & 1) ? H('#f4f0e8') : H('#24242c')); }
  R.disco(x, y - 1, 1, H('#9a9aa8')); };
const c1 = (t) => {
  const sky = capaB('c1cielo', c1cielo); R.copiar(sky);
  const su = ent(t, 0, ⟨4.4⟩), sx = 236, sy = ri(lerp(120, 98, su));
  R.halo(sx, sy, 34 + su * 10, RAM('#5a3668', '#b4586c', '#f0a474', '#fcd096'), 0.9);
  R.disco(sx, sy, 12, H('#ffd08a')); R.disco(sx - 1, sy - 1, 10, H('#ffe6b0')); R.disco(sx - 3, sy - 3, 5, H('#fff6dc'));
  nubes(t, [0, 24, 270, 66], [H('#ffc8a0'), H('#c87888'), H('#6a3a62')], [[10, 40, 46, 2.2], [150, 30, 36, 3.4], [230, 54, 30, 1.4], [80, 60, 24, 4.2]]);
  ciudad1(t, ent(t, ⟨2.2⟩, ⟨3.8⟩), ent(t, ⟨2.5⟩, ⟨3.6⟩));
  capaT('c1medio', c1medio);
  for (let k = 0; k < 6; k++) { const x = ri(150 - k * 7 + t * 3.2), y = ri(duna(x, ...C1M)) - 1, b = Math.floor(t * 4 + k) % 2; if (x > 136 && x < 230) { R.rect(x, y - 4, x + 1, y, H('#2a1626')); R.pset(x, y - 5, H('#2a1626')); R.pset(x + b, y + 1, H('#2a1626')); if (k === 0) { R.linea(x + 2, y - 3, x + 2, y - 10, H('#2a1626')); R.rect(x + 3, y - 10, x + 6, y - 8, H('#2e6a4a')); } } }
  capaT('c1delante', c1delante);
  for (let k = 0; k < 3; k++) { const u = (t * 0.07 + k * 0.31) % 1; pajaro(lerp(280, 60, u), 70 - k * 6 + Math.sin(t + k) * 3, t, H('#2a1830'), k); }
  arenaVuela(t, [C1N], 18, H('#f8c0a0'), -1, 515);
  // Atom entra por la peña, alza la claqueta del «3», la cierra en «3» y señala la ciudad en «picks up»
  const w = ent(t, 0, ⟨1.05⟩), ax = ri(lerp(-24, 44, w)), suelo = ri(rocaTop1(ax)) + 1, clap = t > ⟨1.1⟩ && t < ⟨2.3⟩, sen = t >= ⟨2.3⟩;
  const a = AT.atom(R, ax, suelo, t, { s: 2, dir: 1, pose: w < 1 ? 'camina' : clap ? 'sostiene' : sen ? 'senala' : 'quieto', cara: t > ⟨1.82⟩ && t < ⟨2.3⟩ ? 'guino' : sen ? 'sorpresa' : 'sonrisa', habla: HAB(t, ⟨2.4⟩, ⟨4.1⟩) });
  const ang = t < ⟨1.5⟩ ? 0.55 : 0.55 * (1 - ease(tramo(t, ⟨1.62⟩, ⟨1.8⟩)));
  if (clap) claqueta(a.mano[0] - 6, a.mano[1] - 14, ang);
  if (sen) { R.poligono([[ax + 30, suelo - 1], [ax + 55, suelo + 3], [ax + 55, suelo + 6], [ax + 30, suelo + 2]], H('#1a1a22')); for (let i = 0; i < 25; i += 4) R.linea(ax + 31 + i, suelo + i * 0.16, ax + 33 + i, suelo + 1 + i * 0.16, H('#e8e4dc')); }
  if (t > ⟨1.8⟩ && t < ⟨2.1⟩) for (let k = 0; k < 6; k++) { const q = k / 6 * 6.28, r = 6 + (t - ⟨1.8⟩) * 40; tin(a.mano[0] + Math.cos(q) * r, a.mano[1] - 14 + Math.sin(q) * r, H('#fff4d0'), 0.8); }
};

// ── C2 · EL ESCRITORIO DE 1969 (estudio 'consulta' 'escritorio'): la máquina de escribir llena la hoja (una mano
// teclea); en «Messiah» la otra mano empuja el libro del «2» con la corona sobre el secante; en «1969» el calendario de
// mesa pasa la hoja de 1968 a 1969; al final de la línea, la campanilla ──
const libro2 = (x, y) => { x = ri(x); y = ri(y); R.rect(x - 1, y - 1, x + 33, y + 26, K);
  for (let j = 0; j < 22; j++) for (let i = 0; i < 33; i++) R.pset(x + i, y + j, i < 4 ? rampa(RAM('#3a1410', '#5a2016', '#7a2e1e'), 1 + (i === 1 ? 1 : 0), x + i, y + j) : rampa(RAM('#4a1a14', '#6e2a1c', '#94402a', '#b85a36', '#d8784a'), 2.6 - j * 0.05 + (hh(i, j, 41) - 0.5) * 0.4, x + i, y + j));
  for (let i = 0; i < 33; i++) { R.pset(x + i, y + 22, H('#f0e8d4')); R.pset(x + i, y + 23, i % 3 ? H('#d8ccb0') : H('#b8a888')); R.pset(x + i, y + 24, H('#8a7a5e')); }
  R.icono('corona', x + 9, y + 3, H('#ffd060'), K, 2); R.numero('2', x + 19, y + 19, { centro: true, color: H('#ffe8a0') }); R.linea(x + 6, y + 20, x + 30, y + 20, H('#c8903a')); };
const calendario = (x, y, t, u) => { // u 0–1: la hoja de 1968 se levanta y deja ver la de 1969
  R.rect(x - 4, y + 38, x + 74, y + 46, K); R.rect(x - 3, y + 39, x + 73, y + 45, H('#5a3a22')); R.linea(x - 3, y + 39, x + 73, y + 39, H('#8a5a34'));
  const hoja = (yb, num, verso) => { for (let j = 0; j <= Math.max(0, yb - y); j++) for (let i = 0; i <= 70; i++) { const yy = y + j; R.pset(x + i, yy, verso ? rampa(RAM('#8a8478', '#a8a294', '#c4beb0'), 1.4 + (hh(i, j, 42) - 0.5) * 0.4, x + i, yy) : j < 7 ? rampa(RAM('#8a1a1a', '#b02a24', '#d0443a'), 2 - j * 0.15, x + i, yy) : rampa(RAM('#c8c0b0', '#e4ded0', '#f6f2e8', '#ffffff'), 2.6 - j * 0.02 + (hh(i, j, 43) - 0.5) * 0.3, x + i, yy)); }
    if (!verso && yb - y > 24) { R.recorte([x, y, x + 70, yb]); R.numero(num, x + 36, y + 31, { centro: true, tam: 16, color: H('#1e1a24'), contorno: false, sombra: false }); R.recorte(null); }
    R.linea(x, yb, x + 70, yb, verso ? H('#5a5448') : H('#a8a090')); };
  hoja(y + 37, '1969', false);
  if (u < 0.5) hoja(ri(lerp(y + 37, y + 2, u * 2)), '1968', false);
  else { const yt = ri(lerp(y, y - 14, (u - 0.5) * 2)); for (let j = yt; j <= y; j++) for (let i = 0; i <= 70; i++) R.pset(x + i, j, rampa(RAM('#8a8478', '#a8a294', '#c4beb0'), 1.6 + (hh(i, j, 44) - 0.5) * 0.4, x + i, j)); R.linea(x, yt, x + 70, yt, H('#5a5448')); }
  for (const ax of [x + 14, x + 56]) { R.rect(ax - 1, y - 3, ax + 1, y + 1, H('#c8c8d0')); R.pset(ax, y - 3, H('#ffffff')); } };
const c2 = (t) => {
  T.estudio(R, t, { encuadre: 'consulta', camara: 'escritorio' });
  for (let y = 60; y <= 80; y++) for (let x = 255; x <= 289; x++) R.pset(x, y, rampa(RAM('#c8c0ae', '#dcd6c6', '#eee8da', '#faf6ec'), 2.5 - (y - 60) * 0.03 + (x < 257 || x > 287 ? -0.6 : 0) + (hh(x, y, 32) - 0.5) * 0.3, x, y));
  const esc = Math.max(0, (t - ⟨4.25⟩) * 13), rl = 29; let cur = [258, 63];
  for (let k = 0; k < 6; k++) { const n = Math.min(rl, esc - k * rl); if (n <= 0) break; const y = 63 + k * 3; for (let i = 0; i < n; i++) if (hh(ri(i / 1), k, 33) > 0.2 && (i % 6) !== 5) R.pset(258 + i, y, H('#2e2a38')); cur = [258 + ri(n), y]; }
  if (esc > 0 && esc < 6 * rl && parp(t, 30)) R.pset(cur[0], cur[1] - 1, H('#e8443a'));
  // el calendario de mesa (en «1969» pasa la hoja)
  calendario(138, 114, t, ease(tramo(t, ⟨6.3⟩, ⟨6.75⟩)));
  // el libro del «2» con la corona: lo empuja la mano izquierda en «Messiah»
  const bu = ease(tramo(t, ⟨4.3⟩, ⟨4.95⟩)), bx = 104, by = ri(lerp(176, 126, bu));
  libro2(bx, by);
  const ret = ease(tramo(t, ⟨5.25⟩, ⟨5.8⟩)), wx = bx - 2 - ri(ret * 40), wy = by + 12 + ri(ret * 40);
  if (ret < 1) T.brazo(R, 6, 214, wx, wy, '#5a4a3a', 1, { codo: [42, wy + 26] });
  // la mano que teclea (de la derecha, en diagonal)
  const tec = t > ⟨4.25⟩ && t < ⟨8.0⟩, bob = tec && Math.sin(t * 38) > 0 ? 2 : 0, dx = tec ? ri(Math.sin(t * 5) * 4) : 0;
  T.brazo(R, 346, 160, 294 + dx, 116 + bob, '#5a4a3a', -1);
  if (t > ⟨7.6⟩ && t < ⟨8.0⟩) { const u = tramo(t, ⟨7.6⟩, ⟨8.0⟩); for (let k = 0; k < 5; k++) tin(234 + Math.cos(k * 1.2) * (3 + u * 8), 70 + Math.sin(k * 1.2) * (3 + u * 6), H('#fff4c0'), 0.9 * (1 - u)); }
};

// ── C3 · EL SALÓN DEL TRONO DOCE AÑOS DESPUÉS (ciudadela 'trono' 'general'): en «years have passed» pasan los días a toda
// prisa (luz y sombra) mientras la barra corre de 2 a 12; Paul emperador en el trono; dos Fremen entran con ofrendas y
// lo aclaman; en «rules» Paul alza la mano; en «galaxy» se enciende una galaxia en el nicho; los Fremen se van y Paul
// se queda solo ──
const c3 = (t) => {
  T.ciudadela(R, t, { encuadre: 'trono' });
  const gu = ent(t, ⟨11.15⟩, ⟨12.1⟩);
  if (gu > 0) { R.halo(160, 36, 10 + gu * 10, RAM('#2a1e48', '#5a4498', '#a890e8', '#fff4ff'), 0.4 + gu * 0.8);
    for (let k = 0; k < 120; k++) { const arm = k % 2, u = (k >> 1) / 60, a = u * 5.4 + arm * Math.PI + t * 0.5, r = (1.5 + u * 15) * gu; tin(160 + Math.cos(a) * r, 36 + Math.sin(a) * r * 0.5, u < 0.18 ? H('#fff8e8') : hh(k, 1, 61) > 0.6 ? H('#ffd8f0') : H('#c8b8ff'), 0.95 - u * 0.45); } }
  const e1 = ent(t, ⟨9.55⟩, ⟨10.45⟩), e2 = ent(t, ⟨9.7⟩, ⟨10.6⟩), sal = ent(t, ⟨12.05⟩, ⟨13.35⟩), hail = t > ⟨10.15⟩ && t < ⟨11.0⟩;
  const x1 = ri(lerp(-18, 104, e1) - sal * 130), x2 = ri(lerp(334, 200, e2) + sal * 140);
  if (x1 > -18) { const c = R.actor(PA.fremen, x1, 150, t, { dir: sal > 0 ? -1 : 1, anda: (e1 > 0 && e1 < 1) || (sal > 0 && sal < 1), brazos: hail, sostiene: !hail && sal === 0 && e1 > 0.95 ? [x1 + 17, 134] : undefined, sonrisa: hail });
    if (!hail && sal === 0 && e1 > 0.95 && c.mano) cuenco(c.mano[0], c.mano[1], t, 0.3); }
  if (x2 < 334) R.actor(PA.fremenMujer, x2, 150, t, { dir: sal > 0 ? 1 : -1, anda: (e2 > 0 && e2 < 1) || (sal > 0 && sal < 1), brazos: hail, sonrisa: hail });
  // los dos fedaykin de la guardia, a los lados del trono, con sus lanzas: respiran, golpean el suelo con la lanza cuando
  // los Fremen aclaman y en «galaxy» alzan la vista al nicho
  for (const [gx, d, k] of [[122, 1, 0], [186, -1, 1]]) { const golpe = hail ? Math.max(0, Math.sin((t - ⟨10.15⟩) * 9 + k)) * 2 : 0, gy = 134;
    const g = R.actor(PA.fremen, gx, gy, t, { dir: d, sostiene: [gx + (d > 0 ? 14 : 1), gy - 12], sorpresa: gu > 0 && gu < 1, pal: { C: H('#2a3a4a'), c: H('#1a2430') } });
    const hx = g.mano[0], hy = ri(g.mano[1] - golpe); R.linea(hx, hy + 12, hx, hy - 20, K); R.linea(hx + 1, hy + 12, hx + 1, hy - 20, H('#8a6a44')); R.poligono([[hx - 1, hy - 20], [hx + 1, hy - 26], [hx + 3, hy - 20]], H('#c8ccd8')); R.pset(hx + 1, hy - 24, H('#ffffff')); }
  const manda = t > ⟨9.8⟩ && t < ⟨10.9⟩;
  R.actor(PA.paulEmperador, 153, 122, t, { dir: 1, dedo: manda, habla: HAB(t, ⟨9.8⟩, ⟨10.8⟩), triste: t > ⟨12.6⟩ });
  T.ciudadelaDelante(R, t, { encuadre: 'trono' });
  const lu = tramo(t, ⟨8.18⟩, ⟨9.5⟩);
  if (lu > 0 && lu < 1) { const d = (1 - Math.cos(lu * Math.PI * 6)) / 2 * Math.sin(lu * Math.PI) * 0.78, B = R.buf, cN = H('#0c1230'); for (let i = 0; i < 57600; i++) B[i] = mez(B[i], cN, d); }
};
'''

# ═══ C4–C7 ═══
C4A7 = r'''
// ── C4 · LA PLAZA (ciudadela 'balcon' 'multitud'): en «conquered» la multitud alza los brazos y despegan naves Fremen
// hacia otros mundos; en «new enemies» dos encapuchados de primer término se vuelven el uno al otro, cuchichean en
// «conspire» y uno señala con el dedo el balcón ──
const C4N = RAM('#14121a', '#24202a', '#38323e', '#4e4652', '#6a6070');
const naveF = (x, y, s, t, k) => { const L = 30 * s; R.poligono([[ri(x), ri(y)], [ri(x + 8 * s), ri(y - 4 * s)], [ri(x + L), ri(y - 3 * s)], [ri(x + L + 3 * s), ri(y + 1)], [ri(x + L), ri(y + 3 * s)], [ri(x + 8 * s), ri(y + 3 * s)]], (px, py) => rampa(C4N, 3.4 - (py - y + 4 * s) / (7 * s) * 3 + (((px - x) % (7 * s)) < 1 ? -0.8 : 0), px, py));
  R.linea(ri(x + 8 * s), ri(y - 4 * s), ri(x + L), ri(y - 3 * s), H('#e8d8a8')); R.pset(ri(x + 4 * s), ri(y), H('#ffd070'));
  R.halo(ri(x + L + 5 * s), ri(y), 4 * s + 2, RAM('#5a3a2a', '#e88a3a', '#ffd070', '#ffffff'), 1.1); for (let j = 0; j < 16 * s; j++) tin(x + L + 3 * s + j, y + Math.sin(j * 0.7 + t * 30) * 0.5, H('#ffe0a0'), 0.8 * (1 - j / (16 * s))); };
const c4 = (t) => {
  const acl = (tt) => ease(tramo(tt, ⟨13.85⟩, ⟨14.35⟩)) * (1 - 0.45 * ease(tramo(tt, ⟨16.6⟩, ⟨17.4⟩)));
  const o = { encuadre: 'balcon', camara: 'multitud', aclaman: acl };
  T.ciudadela(R, t, o);
  for (const [a, y0, k, s] of [[⟨14.2⟩, 50, 0, 1.6], [⟨14.75⟩, 60, 1, 1.25], [⟨15.4⟩, 46, 2, 1.0]]) { const u = tramo(t, a, a + 2.6); if (u <= 0 || u >= 1) continue; naveF(lerp(300, -70, u), lerp(y0, 22 + k * 3, ease(u)), s, t, k); }
  T.ciudadelaDelante(R, t, o);
  // los dos encapuchados de primer término
  const gira = t > ⟨15.55⟩, cuch1 = HAB(t, ⟨15.7⟩, ⟨16.55⟩), cuch2 = HAB(t, ⟨16.5⟩, ⟨17.3⟩), senala = t > ⟨16.95⟩ && t < ⟨17.78⟩;
  const SIL = H('#120e16'), RIM = H('#f0a060');
  R.halo(232, 166, 30, RAM('#1a1420', '#2a2030', '#3a2c40'), 0.5);
  const c1 = silueta(() => R.actor(PA.reverendaMadre, 212, 180, t, { dir: gira ? 1 : -1, habla: cuch1 }), 206, 140, 232, 180, SIL, RIM);
  const c2 = silueta(() => R.actor(PA.fremen, 236, 180, t, { dir: -1, habla: cuch2, dedo: senala }), 230, 140, 256, 180, SIL, RIM);
  for (const [c, d] of [[c1, gira ? 1 : -1], [c2, -1]]) { const [hx, hy] = c.cabeza; R.poligono([[hx - 7, hy + 9], [hx - 7, hy + 3], [hx - 3, hy - 3], [hx + 4, hy - 3], [hx + 7, hy + 2], [hx + 8, hy + 9]], SIL); R.linea(hx - 3, hy - 3, hx + 4, hy - 3, RIM);
    if (parp(t, 3)) { R.pset(hx + d * 1, hy + 5, H('#5a8ae8')); R.pset(hx + d * 4, hy + 5, H('#5a8ae8')); } }
  if (cuch1 || cuch2) { const x = cuch1 ? 230 : 236, k = Math.floor(t * 6) % 3; for (let i = 0; i <= k; i++) R.pset(x + (cuch1 ? i * 2 : -i * 2), 150 - i, H('#e8e4d8')); }
};

// ── C5 · EL PASILLO DE NOCHE (fondo local): un muro de sillares a la luz del pebetero de primer término; una figura
// encapuchada lo cruza y su sombra, grande en el muro, cambia de cara en «shapeshifter» (capucha, melena, nariz,
// corona, moño); en «won't tell you more» se para, se vuelve y la sombra se lleva el dedo a los labios ──
const LZ5 = (x, y) => Math.max(0, 1 - Math.hypot(x - 296, (y - 112) * 1.25) / 330);
const c5fijo = () => {
  for (let y = 0; y < 30; y++) for (let x = 0; x < 320; x++) { const vg = (x + 6) % 44 < 12, cant = (x + 6) % 44 === 0 || (x + 6) % 44 === 11; R.pset(x, y, rampa(RAM('#0a080c', '#141016', '#20181c', '#2e2224', '#3e2e2a'), (vg ? 1.4 : 0.5) + (cant ? -0.6 : 0) + (y > 26 ? 1.2 : 0) + (hh(x >> 1, y >> 2, 51) - 0.5) * 0.5 + LZ5(x, y) * 0.8 + (vg && Math.sin(x * 0.9 + y * 0.2) > 0.85 ? -0.5 : 0), x, y)); }
  sillares(0, 30, 319, 136, RAM('#1a1214', '#2a1c1a', '#3e2a22', '#58402c', '#785838', '#9a7446', '#b89058'), 9, 22, (x, y) => 1.5 + LZ5(x, y) * 3.8, 52);
  // la ventana en arco con la noche y las dos lunas (hueco x 24–68, y 46–112)
  const dentroV = (x, y) => x >= 24 && x <= 68 && y <= 112 && (y >= 68 || Math.hypot(x - 46, y - 68) <= 22);
  for (let y = 44; y <= 114; y++) for (let x = 20; x <= 72; x++) { if (dentroV(x, y)) { let c = rampa(RAM('#080c22', '#101634', '#1a2048', '#28305a'), 1 + (y - 46) / 66 * 2.6 + (hh(x >> 1, y >> 1, 53) - 0.5) * 0.4, x, y); if (hh(x, y, 54) > 0.985) c = H('#c8c8f0'); R.pset(x, y, c); }
    else if (dentroV(x - 3, y) || dentroV(x + 3, y) || dentroV(x, y + 3) || dentroV(x, y - 3)) R.pset(x, y, rampa(RAM('#2a1e1a', '#4a3428', '#6a4c36', '#8e6a48'), 1.4 + LZ5(x, y) * 3 + (dentroV(x + 3, y) ? 0.8 : 0), x, y)); }
  R.disco(54, 64, 6, H('#e8e4d8')); R.disco(53, 63, 5, H('#f8f4ea')); R.pset(55, 66, H('#c8c4b8')); R.disco(36, 58, 2, H('#d8a080'));
  for (let x = 24; x <= 68; x++) { const yb = ri(104 + Math.sin(x * 0.4) * 1.5 + (x > 44 ? 2 : 0)); for (let y = yb; y <= 112; y++) R.pset(x, y, H('#141028')); if (hh(x, 1, 55) > 0.8) R.pset(x, yb - 1, H('#ffd070')); }
  for (let x = 24; x <= 68; x += 11) R.linea(x, 50, x, 112, H('#3a2a22')); for (let y = 68; y <= 112; y += 11) R.linea(24, y, 68, y, H('#3a2a22'));
  for (let x = 18; x <= 74; x++) { R.pset(x, 113, H('#a88a5a')); R.pset(x, 114, H('#c8a46a')); R.pset(x, 115, H('#5a4030')); }
  // el estandarte colgado (x 50–80) con el halcón
  R.linea(106, 38, 144, 38, H('#8a6a3a')); for (let y = 39; y <= 104; y++) for (let x = 112; x <= 138; x++) { const pl = Math.sin(x * 0.7) * 0.6, punta = y > 96 && Math.abs(x - 125) > (104 - y) * 1.8; if (!punta) R.pset(x, y, rampa(RAM('#0e1e16', '#16301e', '#204430', '#2e5a40'), 1.2 + pl + LZ5(x, y) * 1.2 + (hh(x, y, 56) - 0.5) * 0.3, x, y)); }
  R.icono('corona', 120, 56, H('#c8a040'), K, 2); for (let x = 114; x <= 136; x += 3) R.pset(x, 41, H('#c8a040'));
  // el zócalo y el suelo de losas pulidas con el reflejo del fuego
  for (let y = 137; y <= 140; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#140e10', '#2a1e1a', '#4a3424', '#6e4e30'), (y === 137 ? 2.6 : 1.2) + LZ5(x, y) * 1.6, x, y));
  for (let y = 141; y < 180; y++) for (let x = 0; x < 320; x++) { const p = (y - 141) / 39, fx = x + (y - 141) * (x - 160) / 60, junta = ((fx % 34) + 34) % 34 < 1 || (y - 141) % 13 === 0;
    let v = 1 + LZ5(x, y) * 2.2 + p * 0.4 + (hh(x >> 1, y, 57) - 0.5) * 0.3 - (junta ? 0.9 : 0); if (Math.abs(x - 296 + (y - 141) * 0.3) < 4 && hh(x, y, 58) > 0.4) v += 1.4; R.pset(x, y, rampa(RAM('#120c0e', '#22181a', '#382620', '#54392a', '#7a5434', '#a8763e'), v, x, y)); }
  for (let x = 8; x < 14; x++) for (let y = 132; y <= 137; y++) if (Math.hypot(x - 11, y - 137) < 4) R.pset(x, y, H('#0a0608'));
  // la alfombra larga del pasillo (y 150–166) con su orla, y la luz de la luna que entra por la ventana
  for (let y = 150; y <= 166; y++) for (let x = 0; x < 320; x++) { const b = Math.min(y - 150, 166 - y), pat = Math.sin(x * 0.6) * Math.sin((y - 150) * 0.9) > 0.35;
    R.pset(x, y, b < 1 ? H('#1a0e0c') : b < 3 ? rampa(RAM('#5a3a14', '#8a6020', '#c8902a'), 1 + LZ5(x, y) * 2, x, y) : rampa(RAM('#2a0c0e', '#4a1418', '#6a1e22', '#8a2c2c', '#a83e34'), 1 + LZ5(x, y) * 2.6 + (pat ? 0.8 : 0) + (hh(x, y, 59) - 0.5) * 0.4, x, y)); }
  for (let y = 141; y < 180; y++) for (let x = 0; x < 320; x++) { const u = (y - 141) / 39, x0 = 24 + u * 20, x1 = 68 + u * 20; if (x >= x0 && x <= x1 && ((x - x0) % 11 > 1) && ((y - 141) % 8 > 0)) R.pset(x, y, mez(R.pget(x, y), H('#5a6ab8'), 0.35)); } };
const c5 = (t) => {
  capa('c5', c5fijo);
  // la sombra en el muro: la figura en (fx), el fuego en (296, 112)
  const w = ent(t, ⟨17.95⟩, ⟨20.55⟩), fx = ri(lerp(304, 196, w)), anda = w > 0 && w < 1, vuelta = t > ⟨21.2⟩;
  const tipo = t < ⟨18.34⟩ ? 0 : 1 + Math.floor((t - ⟨18.34⟩) / 0.62) % 4, fase = t < ⟨18.34⟩ ? 1 : ((t - ⟨18.34⟩) % 0.62) / 0.62;
  const s = 1.7 + (296 - fx) / 260, sq = fase < 0.18 ? 0.55 + fase / 0.18 * 0.45 : 1, ox = fx + 7 - (296 - fx - 7) * 0.5 - 55, oy = 138 - 118 - ri(4 * s) + ri(Math.sin(t * 12) * 0.6);
  const cap = capturar(() => perfil(s, vuelta ? 0 : tipo, vuelta && t > ⟨21.35⟩, (vuelta ? 1 : -1) * sq), 112, 120);
  for (const [x, y] of cap.px) { const X = ox + x, Y = oy + y; if (Y > 136 || Y < 30 || X < 0 || X > 319) continue; if (X >= 18 && X <= 74 && Y >= 44 && Y <= 115) continue; tin(X, Y, H('#0a0608'), 0.72); }
  // la figura encapuchada (silueta con el filo del fuego)
  silueta(() => R.actor(PA.fremen, fx, 160, t, { dir: vuelta ? 1 : -1, anda, quieto: !anda && !vuelta }), fx - 3, 120, fx + 19, 161, H('#0e0a0c'), H('#c87a3a'));
  const hx = fx + 7; R.poligono([[hx - 7, 142], [hx - 7, 137], [hx - 3, 131], [hx + 4, 131], [hx + 7, 136], [hx + 8, 142]], H('#0e0a0c')); R.linea(hx + (vuelta ? -6 : 6), 136, hx + (vuelta ? -6 : 6), 141, H('#c87a3a')); R.pset(hx - 2, 131, H('#c87a3a'));
  if (vuelta && parp(t, 3)) { R.pset(hx - 1, 137, H('#5a8ae8')); R.pset(hx + 2, 137, H('#5a8ae8')); }
  // el ratón del desierto que cruza el zócalo y se mete en su agujero
  const mu = tramo(t, ⟨19.0⟩, ⟨20.2⟩); if (mu > 0 && mu < 1) { const mx = ri(lerp(110, 11, mu)), my = 139 - (Math.floor(t * 14) % 2); R.rect(mx, my - 2, mx + 3, my, H('#6a4a32')); R.pset(mx - 1, my - 2, H('#6a4a32')); R.pset(mx - 1, my - 3, H('#c89a6a')); R.linea(mx + 4, my - 1, mx + 7, my - 2, H('#4a3424')); }
  // el pebetero de primer término (por delante) y su fuego
  R.halo(296, 108, 46 + Math.sin(t * 11) * 2, RAM('#3a1e12', '#7a3e1a', '#c07028', '#f0a040'), 0.55);
  R.poligono([[284, 112], [308, 112], [303, 120], [289, 120]], H('#6a4a24')); R.linea(284, 112, 308, 112, H('#e8b058')); R.linea(285, 113, 307, 113, H('#a87838'));
  for (let y = 121; y < 180; y++) { R.pset(294, y, H('#4a3418')); R.pset(295, y, H('#8a6430')); R.pset(296, y, H('#c8903a')); R.pset(297, y, H('#5a3e1c')); }
  R.poligono([[286, 179], [306, 179], [300, 172], [292, 172]], H('#5a3e1c')); R.linea(292, 172, 300, 172, H('#c8903a'));
  llamaG(296, 112, t, 2.2, 1.4); for (let k = 0; k < 5; k++) { const u = (t * 0.9 + k * 0.2) % 1; tin(292 + Math.sin(t * 3 + k) * 4, 98 - u * 40, H('#ffc060'), 0.8 * (1 - u)); }
  const mq = t * 2.3; tin(286 + Math.cos(mq) * 16, 84 + Math.sin(mq * 1.7) * 8, H('#d8c8a8'), 0.9);
  motasLuz(t, 200, 300, 60, 136, 14, H('#ffd8a0'), 59);
};

// ── C6 · EL RINCÓN DE LAS CINTAS (fondo local): Atom coge de la estantería la cinta del «44» (su vídeo de Paul), la mete
// en el vídeo, la tele se enciende con Paul en el desierto y la barra del vídeo corre entera («the whole story»); en
// «Paul Atreides» Atom la señala ──
const c6fijo = () => {
  for (let y = 0; y < 132; y++) for (let x = 0; x < 320; x++) { const ra = (x % 16), med = ((x >> 4) + (y >> 4)) % 2 === 0 && Math.hypot((x % 16) - 8, (y % 16) - 8) < 3.2;
    let v = 1.4 + (ra < 2 ? -0.5 : ra > 13 ? 0.3 : 0) + (med ? 0.7 : 0) + Math.max(0, 1 - Math.hypot(x - 22, y - 70) / 120) * 1.2 + (hh(x >> 1, y >> 1, 61) - 0.5) * 0.3 - (y < 8 ? 0.6 : 0);
    R.pset(x, y, rampa(RAM('#1a2420', '#24322a', '#304234', '#40543e', '#56684a'), v, x, y)); }
  for (let x = 0; x < 320; x++) for (let y = 0; y < 6; y++) R.pset(x, y, rampa(RAM('#140e0a', '#2a1c12', '#4a321e'), 1 + (y === 5 ? 1.2 : 0) + (hh(x >> 2, y, 62) - 0.5) * 0.5, x, y));
  // el friso de madera y el suelo de tablas
  tablas(0, 104, 319, 131, RAM('#2a1608', '#3e2210', '#583018', '#744222', '#92582e'), (x, y) => 2 - (y - 104) * 0.02 + (y === 104 ? 1.2 : 0), 7, 63);
  tablas(0, 132, 319, 179, RAM('#2a160c', '#40220e', '#5a3216', '#76441e', '#94582a'), (x, y) => 1.6 + (y - 132) * 0.03, 8, 64);
  for (let y = 150; y < 179; y++) for (let x = 40; x < 280; x++) { const bx = Math.min(x - 40, 279 - x, y - 150, 178 - y); if (bx < 0) continue; const pat = Math.sin(x * 0.5) * Math.sin(y * 0.6) > 0.3; R.pset(x, y, bx < 3 ? H('#c8a040') : rampa(RAM('#4a1418', '#6a1e22', '#8a2c2c', '#a84236'), 1.6 + (pat ? 0.9 : 0) + (bx < 6 ? -0.6 : 0) + (hh(x, y, 65) - 0.5) * 0.4, x, y)); }
  // la estantería de las cintas (x 12–110, y 22–150)
  R.rect(10, 20, 112, 150, K); for (let y = 21; y < 150; y++) for (let x = 11; x < 112; x++) R.pset(x, y, rampa(RAM('#1e0e06', '#2e180a', '#4a2a12', '#6a3e1c'), (x < 15 || x > 107 ? 2.4 : 0.8) + (hh(x >> 2, y, 66) - 0.5) * 0.4, x, y));
  for (const yb of [50, 80, 110, 140]) { R.rect(11, yb, 111, yb + 3, H('#6a3e1c')); R.linea(11, yb, 111, yb, H('#9a6030')); let x = 17;
    while (x < 104) { const w = 6 + ri(hh(x, yb, 67) * 2), hgt = 22 + ri(hh(x, yb, 68) * 3), c = [H('#1a1a1e'), H('#2a2a32'), H('#3a2a4a'), H('#4a2020'), H('#1e2a3a')][ri(hh(x, yb, 69) * 4)]; if (hh(x, yb, 70) > 0.88) { x += 5; continue; }
      R.rect(x, yb - hgt, x + w - 1, yb - 1, c); R.rect(x + 1, yb - hgt + 4, x + w - 2, yb - hgt + 11, [H('#e8e4d8'), H('#e8c060'), H('#a8d0e8'), H('#e8a0a0')][ri(hh(x, yb, 71) * 3)]); R.linea(x, yb - hgt, x, yb - 1, H('#5a5a66')); x += w + 1; } }
  // el mueble de la tele (x 136–264, y 128–168) y la tele de tubo (caja x 146–254, y 62–128)
  R.rect(134, 126, 266, 170, K); for (let y = 127; y < 170; y++) for (let x = 135; x < 266; x++) R.pset(x, y, rampa(RAM('#2a1608', '#42240e', '#5e3616', '#7c4a20', '#9a602c'), 2 - (y - 127) * 0.02 + (y === 127 ? 1.4 : 0) + (Math.sin(x * 0.3 + Math.sin(y * 0.1) * 3) > 0.85 ? -0.6 : 0), x, y));
  R.rect(142, 132, 258, 152, H('#1a0e06')); for (const dx of [174, 226]) { R.rect(dx - 16, 155, dx + 16, 166, H('#4a2a12')); R.rect(dx - 2, 159, dx + 2, 161, H('#c8a040')); }
  R.rect(136, 170, 140, 176, H('#2a1608')); R.rect(260, 170, 264, 176, H('#2a1608'));
  R.rect(144, 60, 256, 128, K); for (let y = 61; y < 128; y++) for (let x = 145; x < 256; x++) R.pset(x, y, rampa(RAM('#2a1a10', '#4a2e1a', '#6a4426', '#8a5a32', '#a87240'), 2.2 + (x < 148 || y < 64 ? 1 : 0) + (Math.sin(x * 0.25 + Math.sin(y * 0.12) * 2) > 0.8 ? -0.5 : 0) - (y - 61) * 0.01, x, y));
  R.rect(154, 68, 234, 122, K); R.rect(240, 70, 250, 120, H('#3a2414')); for (const [kx, ky] of [[245, 78], [245, 92]]) { R.disco(kx, ky, 3, K); R.disco(kx, ky, 2, H('#c8c0b0')); R.pset(kx, ky - 2, K); }
  for (let y = 102; y < 120; y += 2) R.linea(242, y, 248, y, H('#1a0e06'));
  R.linea(186, 60, 172, 40, H('#8a8a94')); R.linea(214, 60, 230, 42, H('#8a8a94')); R.disco(200, 60, 3, H('#3a3a44'));
  // el aparato de vídeo en el hueco del mueble (ranura x 176–206, y 139)
  R.rect(158, 134, 242, 150, H('#2a2a32')); R.linea(158, 134, 242, 134, H('#5a5a66')); R.rect(176, 138, 206, 140, H('#0a0a0e')); for (let k = 0; k < 4; k++) R.rect(214 + k * 6, 142, 217 + k * 6, 144, H('#4a4a56'));
  // la lámpara de pie de la derecha y la planta de la izquierda del mueble
  R.linea(296, 96, 296, 168, H('#8a6a3a')); R.linea(297, 96, 297, 168, H('#c8a040')); R.poligono([[288, 172], [306, 172], [302, 168], [292, 168]], H('#5a4020'));
  R.poligono([[284, 80], [310, 80], [314, 96], [280, 96]], (px, py) => rampa(RAM('#a86a2a', '#d89a4a', '#f0c070', '#fff0c0'), 3 - (py - 80) * 0.08 + (px < 297 ? 0.3 : 0), px, py));
  R.rect(118, 140, 130, 168, H('#6a3a22')); R.linea(118, 140, 130, 140, H('#9a5a32'));
  for (let k = 0; k < 9; k++) { const a = -1.4 + k * 0.35; R.linea(124, 140, ri(124 + Math.cos(a - 1.57) * 0 + Math.sin(a) * 14), ri(140 - Math.cos(a) * 16), H('#3a6a3a')); } };
const c6 = (t) => {
  capa('c6', c6fijo);
  // la tele
  const on = t > ⟨24.2⟩, nieve = t > ⟨24.2⟩ && t < ⟨24.45⟩;
  R.recorte([155, 69, 233, 121]);
  if (!on) { for (let y = 69; y <= 121; y++) for (let x = 155; x <= 233; x++) R.pset(x, y, rampa(RAM('#0e1214', '#161c1e', '#22292c', '#30393c'), 1.2 + Math.max(0, 1 - Math.hypot(x - 180, y - 80) / 30) * 1.8 + (hh(x, y, 72) - 0.5) * 0.2, x, y)); }
  else if (nieve) { for (let y = 69; y <= 121; y++) for (let x = 155; x <= 233; x++) { const v = hh(x, y, ri(t * 60)); R.pset(x, y, v > 0.5 ? H('#d8dce0') : v > 0.25 ? H('#7a7e84') : H('#2a2e32')); } }
  else { for (let y = 69; y <= 121; y++) for (let x = 155; x <= 233; x++) { const hz = 104 + Math.sin(x * 0.08 + 1) * 2; let c = y < hz ? rampa(RAM('#3a2850', '#7a3e5a', '#c8645a', '#f0a060'), (y - 69) / (hz - 69) * 3 + (hh(x >> 1, y >> 1, 73) - 0.5) * 0.4, x, y) : rampa(RAM('#6a3a26', '#a05a32', '#d08044', '#f0a858'), 3 - (y - hz) * 0.12 + Math.sin(x * 0.3 + y) * 0.3, x, y); if (y % 2 === 0) c = mez(c, K, 0.18); R.pset(x, y, c); }
    R.disco(212, 82, 5, H('#f8e0b0')); olaArena(t, ri(lerp(150, 230, ((t - ⟨24.4⟩) * 0.25) % 1)), 108, 34, 8, 1, 74);
    R.actor(PA.paul, 176, 113, t, { dir: 1, brazos: t > ⟨25.9⟩ && t < ⟨26.6⟩, dedo: t > ⟨25.0⟩ && t < ⟨25.8⟩ });
    for (let y = 69; y <= 121; y += 2) for (let x = 155; x <= 233; x++) if (hh(x, y, 75) > 0.97) tin(x, y, H('#ffffff'), 0.4);
    const pu = tramo(t, ⟨24.9⟩, ⟨26.75⟩); for (let x = 158; x <= 230; x++) { R.pset(x, 118, H('#2a2a32')); if (x <= 158 + pu * 72) { R.pset(x, 118, H('#e83a2a')); R.pset(x, 117, H('#ff7a5a')); } } R.disco(ri(158 + pu * 72), 118, 1, H('#ffffff'));
    if (t < ⟨24.9⟩) R.poligono([[188, 86], [188, 104], [204, 95]], H('#ffffff')); }
  for (let x = 155; x <= 233; x++) { tin(x, 69, H('#ffffff'), 0.15); tin(x, 121, K, 0.3); }
  R.recorte(null);
  R.linea(155, 70, 158, 69, H('#a8b0b8'));
  if (on && !nieve) { R.halo(194, 96, 60, RAM('#1a2028', '#2a3a48', '#4a6a88'), 0.35 + Math.sin(t * 9) * 0.05); R.pset(246, 108, H('#ff4a3a')); }
  // Atom: coge la cinta del «44», la lleva al vídeo, la mete y señala la tele
  const w = ent(t, ⟨23.0⟩, ⟨23.85⟩), ax = ri(lerp(64, 150, w)), coge = t > ⟨22.62⟩, mete = ent(t, ⟨23.95⟩, ⟨24.15⟩), dentro = t > ⟨24.15⟩, sen = t > ⟨25.25⟩ && t < ⟨26.9⟩;
  const pose = t < ⟨22.62⟩ ? 'senala' : !dentro ? 'sostiene' : sen ? 'senala' : t > ⟨26.9⟩ ? 'brazos' : 'quieto';
  const a = AT.atom(R, ax, 172, t, { s: 2, dir: t < ⟨22.95⟩ ? -1 : 1, pose: w > 0 && w < 1 && !coge ? 'camina' : pose, cara: sen ? 'sonrisa' : dentro && t < ⟨25.2⟩ ? 'sorpresa' : 'sonrisa', habla: HAB(t, ⟨25.3⟩, ⟨26.9⟩) });
  if (coge && !dentro) { const [mx, my] = a.mano, cx = ri(lerp(mx - 2, 191, mete)), cy = ri(lerp(my - 6, 132, mete)); R.rect(cx - 9, cy - 5, cx + 9, cy + 5, K); R.rect(cx - 8, cy - 4, cx + 8, cy + 4, H('#2a2a32')); R.rect(cx - 6, cy - 3, cx + 6, cy + 1, H('#e8e4d8')); R.numero('44', cx + 1, cy + 1, { centro: true, color: H('#b03a2a') }); R.disco(cx - 4, cy + 3, 1, H('#5a5a66')); R.disco(cx + 4, cy + 3, 1, H('#5a5a66')); }
  if (!coge) { R.rect(56, 82, 62, 103, H('#4a2020')); R.rect(57, 86, 61, 93, H('#e8c060')); }
  // la luz de la lámpara y una polilla
  R.halo(297, 98, 30 + Math.sin(t * 3) * 1, RAM('#3a2a14', '#7a5a2a', '#c8903a'), 0.35); const pq = t * 3.1; tin(296 + Math.cos(pq) * 9, 104 + Math.sin(pq * 1.3) * 5, H('#e8d8b8'), 0.9);
};

// ── C7 · EL TEATRILLO (fondo local): sobre una mesa, un teatro de juguete con el salón del trono por dentro (Paul de
// cartón en su trono y la sombra que entra colgada de un alambre); en «save it» Atom tira del cordón y cae el telón
// verde; en «movie» le echa un candado; le guiña un ojo a la cámara ──
const TEL = RAM('#0a1e14', '#123020', '#1c442e', '#28583c', '#3a6e4c');
const c7fijo = () => {
  for (let y = 0; y < 126; y++) for (let x = 0; x < 320; x++) { const dx = ((x % 24) - 12), dy = ((y % 30) - 15), da = Math.abs(dx) * 1.4 + Math.abs(dy) < 9 && Math.abs(dx) * 1.4 + Math.abs(dy) > 6;
    R.pset(x, y, rampa(RAM('#140c12', '#22141c', '#301c26', '#422632', '#583242'), 1.4 + (da ? 0.9 : 0) + Math.max(0, 1 - Math.hypot(x - 36, y - 60) / 110) * 1.4 + (hh(x >> 1, y >> 1, 81) - 0.5) * 0.3, x, y)); }
  for (let x = 0; x < 320; x++) { R.pset(x, 108, H('#8a6a3a')); R.pset(x, 109, H('#c8a050')); R.pset(x, 110, H('#5a3a1e')); }
  tablas(0, 111, 319, 125, RAM('#1e0e08', '#30180c', '#482412', '#62341a'), (x, y) => 1.6, 5, 82);
  // la mesa (tablero y 126–142, faldón hasta abajo)
  for (let y = 126; y < 180; y++) for (let x = 0; x < 320; x++) { let v; if (y < 142) v = 2.2 + (y === 126 ? 1.4 : 0) - (y - 126) * 0.03 + (Math.sin(x * 0.09 + Math.sin(y * 0.4 + x * 0.01) * 2) > 0.8 ? -0.6 : 0) + (hh(x >> 2, y, 83) - 0.5) * 0.3;
    else v = 1.3 - (y - 142) * 0.012 + (Math.sin(x * 0.6) * 0.5) + (y === 142 ? -0.8 : 0); R.pset(x, y, y < 142 ? rampa(RAM('#3a1c0c', '#5a2e14', '#7a421e', '#9a5a2a', '#ba763a'), v, x, y) : rampa(RAM('#2a0c10', '#3e1218', '#561a20', '#70242a'), v, x, y)); }
  for (let x = 0; x < 320; x += 6) { R.pset(x, 143, H('#c8a040')); R.pset(x + 1, 144, H('#c8a040')); }
  for (let x = 4; x < 320; x += 16) { R.linea(x, 145, x, 151, H('#c8a040')); R.poligono([[x - 2, 151], [x + 2, 151], [x + 3, 157], [x - 3, 157]], H('#a88030')); R.linea(x - 2, 152, x - 2, 156, H('#e8c060')); }
  for (let x = 0; x < 320; x++) for (let y = 166; y < 180; y++) if (Math.sin(x * 0.6) > 0.6) R.pset(x, y, mez(R.pget(x, y), K, 0.25));
  // el cuadrito y el aplique (a la izquierda)
  R.rect(20, 34, 52, 62, K); R.rect(21, 35, 51, 61, H('#b08a40')); for (let y = 38; y < 59; y++) for (let x = 24; x < 49; x++) R.pset(x, y, rampa(RAM('#1a1a3a', '#3a2a52', '#8a4a5a', '#d88a5a'), (y - 38) / 21 * 3, x, y)); R.disco(42, 44, 3, H('#f0e8d0')); R.poligono([[24, 58], [36, 50], [48, 56], [48, 58]], H('#7a4a2a'));
  // el teatro: marco x 84–236, y 26–140; boca x 102–218, y 50–122
  R.rect(82, 28, 238, 140, K);
  for (let y = 29; y < 140; y++) for (let x = 83; x < 238; x++) R.pset(x, y, rampa(RAM('#5a1a12', '#7a2618', '#9a3420', '#ba4a2a', '#d86a3a'), 2.2 + (x < 87 || y < 33 ? 1 : 0) - (x > 233 ? 1 : 0) + (Math.sin(x * 0.5) > 0.9 ? -0.4 : 0) + (hh(x >> 1, y >> 1, 84) - 0.5) * 0.3, x, y));
  for (let x = 88; x < 234; x += 8) { R.disco(x, 31, 1, H('#ffd060')); R.disco(x + 4, 136, 1, H('#ffd060')); } for (let y = 36; y < 134; y += 8) { R.disco(87, y, 1, H('#ffd060')); R.disco(233, y, 1, H('#ffd060')); }
  // el frontón con el halcón
  R.poligono([[100, 29], [160, 21], [220, 29]], K); R.poligono([[104, 28], [160, 22], [216, 28]], (px, py) => rampa(RAM('#8a5a1a', '#b88a2a', '#e8c050', '#fff0a0'), 3.2 - (py - 22) * 0.3, px, py)); for (let x = 108; x < 214; x += 6) R.pset(x, 27, H('#8a5a1a'));
  // la tarima de la boca
  for (let y = 116; y <= 124; y++) for (let x = 102; x <= 218; x++) R.pset(x, y, rampa(RAM('#3a2010', '#5a3418', '#7a4a24', '#9a6230'), 2.4 - (y - 116) * 0.15 + (((x - 102) % 14) < 1 ? -1 : 0), x, y));
  R.linea(102, 124, 218, 124, H('#ffd060'));
  // las palomitas, el carrete y la entrada del «3» (a la izquierda), la vela (a la derecha)
  R.poligono([[28, 104], [58, 104], [54, 136], [32, 136]], (px, py) => (Math.floor((px - 28 + (py - 104) * 0.1) / 5) % 2 ? H('#e8e4d8') : H('#d02a2a')));
  for (let k = 0; k < 26; k++) R.disco(30 + ri(hh(k, 1, 85) * 26), 102 - ri(hh(k, 2, 85) * 8), 2, hh(k, 3, 85) > 0.3 ? H('#fff4d0') : H('#f0d080'));
  R.disco(70, 132, 8, K); R.disco(70, 132, 7, H('#8a8a94')); for (let k = 0; k < 5; k++) { const a = k * 1.256; R.disco(ri(70 + Math.cos(a) * 4), ri(132 + Math.sin(a) * 4), 1, K); } R.disco(70, 132, 1, H('#d8d8e0'));
  R.poligono([[46, 138], [74, 140], [72, 150], [44, 148]], H('#e8c878')); R.numero('3', 60, 148, { centro: true, color: H('#8a2a1a') }); };
const c7 = (t) => {
  capa('c7', c7fijo);
  // por dentro: el telón de fondo pintado (el nicho del salón), el trono de cartón y Paul, la sombra colgada
  for (let y = 50; y <= 115; y++) for (let x = 102; x <= 218; x++) { const nicho = Math.abs(x - 160) < 22 && (y > 70 || Math.hypot(x - 160, y - 70) < 22); R.pset(x, y, nicho ? rampa(RAM('#8a5a2a', '#c88a3a', '#f0c060', '#fff0b0'), 2 + Math.sin(x * 0.8) * Math.sin(y * 0.8) * 0.8, x, y) : rampa(RAM('#4a3a2a', '#6a5236', '#8a6c44', '#a88654'), 2 + (((y - 50) % 10) < 1 || ((x - 102 + (Math.floor((y - 50) / 10) % 2) * 9) % 18) < 1 ? -1 : 0), x, y)); }
  R.rect(150, 94, 170, 116, K); R.rect(151, 95, 169, 115, H('#c8a040')); R.rect(153, 97, 167, 108, H('#2e6a4a')); R.rect(148, 104, 152, 116, H('#a88030')); R.rect(168, 104, 172, 116, H('#a88030'));
  R.actor(PA.paulEmperador, 153, 115, t, { dir: 1, quieto: true });
  const su = ent(t, ⟨26.95⟩, ⟨27.45⟩), sx = ri(lerp(228, 190, su)); R.linea(sx + 7, 50, sx + 7, 92, H('#9a9aa8'));
  silueta(() => R.actor(PA.fremen, sx, 116, t, { dir: -1, quieto: true }), sx - 3, 88, sx + 19, 117, H('#0e0a0c'), null);
  // el telón cae de arriba en «save it» (y rebota un poco)
  const cu = ease(tramo(t, ⟨27.3⟩, ⟨27.85⟩)), reb = t > ⟨27.85⟩ ? Math.max(0, Math.sin((t - ⟨27.85⟩) * 14) * 3 * Math.exp(-(t - ⟨27.85⟩) * 5)) : 0, yb = ri(lerp(56, 123, cu) - reb);
  for (let y = 50; y <= yb; y++) for (let x = 102; x <= 218; x++) { const pl = Math.sin((x - 102) * 0.55 + Math.sin(y * 0.05 + t * 1.5) * 0.4); R.pset(x, y, rampa(TEL, 2.2 + pl * 1.3 - (y - 50) * 0.005, x, y)); }
  for (let x = 102; x <= 218; x++) { R.pset(x, yb, H('#c8a040')); if (x % 3 === 0) { R.pset(x, yb + 1, H('#ffd060')); R.pset(x, yb + 2, H('#a88030')); } }
  for (let x = 100; x <= 220; x++) { const sc = Math.abs(Math.sin((x - 100) * 0.2)); for (let y = 48; y <= 52 + ri(sc * 5); y++) R.pset(x, y, y === 52 + ri(sc * 5) ? H('#ffd060') : rampa(RAM('#5a0e12', '#841a1e', '#a82a2a'), 2 - (y - 48) * 0.2 + sc * 0.6, x, y)); }
  // el cordón con su borla (lo baja Atom)
  const cd = ri(cu * 12), bx = 230, by = 88 + cd; R.linea(222, 52, 226, 52, H('#c8a040')); R.disco(226, 52, 2, H('#8a6a3a')); R.linea(227, 53, bx, by, H('#e8c060'));
  // Atom, de pie en la mesa a la derecha
  const sostiene = t < ⟨27.95⟩, lock = t > ⟨28.4⟩;
  const a = AT.atom(R, 254, 140, t, { s: 2, dir: -1, pose: sostiene ? 'sostiene' : lock && t < ⟨29.4⟩ ? 'senala' : t > ⟨29.4⟩ ? 'brazos' : 'quieto', cara: lock && t > ⟨28.6⟩ ? 'guino' : 'sonrisa', habla: HAB(t, ⟨27.0⟩, ⟨28.5⟩) });
  const tx = sostiene ? a.mano[0] : bx, ty = sostiene ? a.mano[1] : by; if (sostiene) R.linea(bx, by - 4, tx, ty, H('#e8c060'));
  R.poligono([[tx - 2, ty], [tx + 2, ty], [tx + 3, ty + 7], [tx - 3, ty + 7]], H('#c8a040')); R.linea(tx - 2, ty + 7, tx + 2, ty + 7, H('#ffd060'));
  if (lock) { const p = pop(t, ⟨28.4⟩, 0.25); R.icono('candado', 156, ri(110 - p * 3), H('#e8c060'), K, 2); if (t < ⟨28.9⟩) for (let k = 0; k < 6; k++) { const q = k * 1.05, r = 8 + (t - ⟨28.4⟩) * 30; tin(163 + Math.cos(q) * r, 117 + Math.sin(q) * r * 0.6, H('#fff4c0'), 0.8); } }
  // las palomitas que saltan del cubo
  for (let k = 0; k < 2; k++) { const u = ((t + k * 0.9) * 0.8) % 1; if (u < 0.6) { const ph = u / 0.6; R.disco(ri(40 + k * 8 + ph * 6), ri(100 - Math.sin(ph * Math.PI) * 12), 1, H('#fff4d0')); } }
  R.halo(36, 60, 26, RAM('#3a1e1a', '#6a3a26', '#a86a3a'), 0.3);
};
'''

# ═══ C8–C11 ═══
C8A11 = r'''
// ── C8 · EL CINE DE NOCHE (fondo local): la fachada con la marquesina de bombillas (las dos lunas y el «3»), carteles,
// puertas con luz; la gente entra; al de la sudadera le sale en «idea» el triángulo de aviso sobre la cabeza y le
// late tres veces en «kept repeating»; un coche pasa por delante ──
const c8fijo = () => {
  cieloT(0, 46, RAM('#06081a', '#0c1028', '#141a38', '#1e2448'), null); estrellasF(40, 50, 801, [H('#4a4a7a'), H('#c8c8f0')]);
  R.disco(254, 20, 7, H('#e8e4d4')); R.disco(256, 18, 6, H('#0c1028'));
  // los edificios de los lados
  for (const [x0, x1, top, sem] of [[0, 38, 26, 1], [282, 319, 50, 2]]) { sillares(x0, top, x1, 142, RAM('#1a0e10', '#2a1418', '#3e1e20', '#542828'), 4, 8, (x, y) => 1.6, 802 + sem);
    for (let y = top + 8; y < 130; y += 18) for (let x = x0 + 5; x < x1 - 6; x += 12) { const on = hh(x, y, 803 + sem) > 0.45; R.rect(x, y, x + 6, y + 9, K); R.rect(x + 1, y + 1, x + 5, y + 8, on ? H('#e8b860') : H('#1e2438')); if (on) R.linea(x + 1, y + 1, x + 5, y + 1, H('#fff0b0')); R.linea(x - 1, y + 10, x + 7, y + 10, H('#6a4a3a')); } }
  for (let y = 60; y < 140; y += 22) { R.linea(288, y, 318, y, H('#2a2a32')); for (let x = 288; x < 318; x += 3) R.pset(x, y - 3, H('#2a2a32')); R.linea(290, y, 316, y - 22, H('#2a2a32')); }
  // la fachada del cine (x 38–282, y 30–142)
  for (let y = 30; y < 142; y++) for (let x = 38; x < 282; x++) R.pset(x, y, rampa(RAM('#2a0a12', '#3e1018', '#561820', '#70222a', '#8e2e32'), 1.8 + (Math.abs(((x - 38) % 30) - 15) < 1 ? -1 : 0) + (hh(x >> 1, y >> 1, 804) - 0.5) * 0.3, x, y));
  for (let x = 38; x < 282; x++) { R.pset(x, 30, H('#c8a050')); R.pset(x, 31, H('#e8c870')); R.pset(x, 32, H('#7a5a2a')); R.pset(x, 41, H('#7a5a2a')); }
  // la marquesina (x 56–264, y 44–80)
  R.rect(54, 44, 266, 82, K); for (let y = 45; y < 82; y++) for (let x = 55; x < 266; x++) R.pset(x, y, rampa(RAM('#c8b890', '#e0d4b0', '#f2ead0', '#fffaee'), 2.6 - Math.abs(y - 62) * 0.04 + (hh(x, y, 805) - 0.5) * 0.2, x, y));
  R.rect(60, 50, 260, 76, H('#1a1420')); for (let y = 51; y < 76; y++) for (let x = 61; x < 260; x++) R.pset(x, y, rampa(RAM('#140e1e', '#1e1630', '#2a1e40'), 1 + (y - 51) * 0.05, x, y));
  R.disco(110, 62, 8, H('#f0ead8')); R.disco(108, 60, 6, H('#fffbf0')); R.disco(126, 56, 3, H('#e0a888'));
  R.poligono([[64, 75], [90, 66], [120, 70], [150, 64], [150, 75]], H('#c88a50')); R.linea(64, 75, 90, 66, H('#f0b070'));
  R.numero('3', 206, 74, { centro: true, tam: 16 });
  for (const sx of [170, 238, 250]) R.icono('luna', sx - 3, 56, H('#ffd060'), K, 1);
  R.rect(54, 82, 266, 88, H('#3a2a1a')); R.linea(54, 88, 266, 88, H('#8a6a3a'));
  // carteles a los lados de las puertas
  for (const [px, k] of [[62, 0], [226, 1]]) { R.rect(px - 2, 94, px + 34, 136, H('#c8a050')); R.rect(px, 96, px + 32, 134, K);
    for (let y = 97; y < 134; y++) for (let x = px + 1; x < px + 32; x++) R.pset(x, y, rampa(k ? RAM('#2a1430', '#6a2a4a', '#c85a4a', '#f0a050') : RAM('#0e1028', '#2a2050', '#5a3a6a', '#a86a6a'), (y - 97) / 37 * 3.2, x, y));
    R.poligono([[px + 1, 133], [px + 10, 122], [px + 20, 126], [px + 31, 118], [px + 31, 133]], H('#b0703a')); R.disco(px + 22, 106, 4, H('#f0ead8')); if (!k) R.disco(px + 12, 102, 2, H('#e0a888'));
    R.numero(k ? '2' : '3', px + 9, 116, { centro: true, color: H('#ffd060') }); R.rect(px + 4, 126 - k * 2, px + 28, 128 - k * 2, H('#5a2a1a')); }
  // las puertas de cristal con la luz del vestíbulo (x 110–210, y 94–140)
  R.rect(108, 92, 212, 142, H('#c8a050'));
  for (let y = 94; y < 141; y++) for (let x = 110; x < 211; x++) R.pset(x, y, rampa(RAM('#6a3a1a', '#a8622a', '#d89040', '#f8c870', '#fff0c0'), 3 - Math.abs(x - 160) * 0.015 - (y - 94) * 0.01 + (hh(x >> 1, y >> 1, 806) - 0.5) * 0.3, x, y));
  for (const dx of [135, 160, 185]) R.rect(dx - 1, 94, dx, 141, H('#8a6a3a'));
  R.rect(120, 106, 132, 128, H('#c82a2a')); R.rect(121, 107, 131, 114, H('#fff4d0')); for (let k = 0; k < 8; k++) R.pset(122 + ri(hh(k, 1, 807) * 8), 108 + ri(hh(k, 2, 807) * 5), H('#f0c040'));
  for (let x = 142; x < 205; x += 9) { R.rect(x, 100, x + 5, 108, H('#3a1a2a')); R.rect(x + 1, 101, x + 4, 107, H('#6a3a5a')); }
  // la acera y la calzada
  for (let y = 142; y < 162; y++) for (let x = 0; x < 320; x++) { const j = (x % 20) < 1 || ((y - 142) % 10) < 1; R.pset(x, y, rampa(RAM('#1e1e26', '#2e2e38', '#40404c', '#545462'), 1.8 + (j ? -0.8 : 0) + Math.max(0, 1 - Math.hypot(x - 160, (y - 142) * 2) / 140) * 1.4 + (hh(x >> 1, y, 808) - 0.5) * 0.3, x, y)); }
  for (let x = 0; x < 320; x++) { R.pset(x, 161, H('#8a8a94')); R.pset(x, 162, H('#5a5a64')); }
  for (let y = 163; y < 180; y++) for (let x = 0; x < 320; x++) { let v = 1.2 + (hh(x >> 1, y >> 1, 809) - 0.5) * 0.4; if (y === 172 && (x % 28) < 14) v = 3.4; R.pset(x, y, rampa(RAM('#0e0e14', '#1a1a22', '#262630', '#34343e', '#c8b060'), v, x, y)); }
  for (let y = 166; y < 178; y++) for (let x = 120; x < 200; x++) if (((x - 160) / 40) ** 2 + ((y - 172) / 6) ** 2 < 1 && hh(x, y, 810) > 0.3) R.pset(x, y, mez(R.pget(x, y), H('#f0c060'), 0.25));
  R.rect(28, 126, 30, 161, H('#2a2a32')); R.disco(29, 124, 3, H('#3a3a44')); };
const c8 = (t) => {
  capa('c8', c8fijo);
  // las bombillas de la marquesina y la cornisa: corren
  for (let x = 56; x <= 264; x += 4) for (const y of [46, 80]) { const on = ((x >> 2) + Math.floor(t * 8)) % 3 !== 0; R.pset(x, y, on ? H('#fff4c0') : H('#8a6a3a')); if (on) tin(x, y + (y === 46 ? -1 : 1), H('#ffe080'), 0.5); }
  for (let y = 48; y <= 78; y += 4) for (const x of [56, 264]) { const on = ((y >> 2) + Math.floor(t * 8)) % 3 !== 0; R.pset(x, y, on ? H('#fff4c0') : H('#8a6a3a')); }
  for (let x = 42; x < 280; x += 6) { const on = ((x / 6) + Math.floor(t * 4)) % 2 === 0; R.pset(x, 36, on ? H('#ffd060') : H('#5a3a1a')); }
  R.halo(160, 100, 70, RAM('#2a1a10', '#5a3a18', '#a8702a'), 0.25);
  titilan(t, 40, 14, 811, H('#ffffff'));
  // la gente: los que esperan junto a los carteles y los que entran
  R.actor(EL.vecino, 92, 158, t, { dir: 1, dedo: t > ⟨31.4⟩ && t < ⟨32.6⟩, sonrisa: true, habla: HAB(t, ⟨31.4⟩, ⟨32.6⟩) });
  R.actor(EL.vecina, 74, 158, t, { dir: 1, sonrisa: t > ⟨32.0⟩ });
  const e2 = tramo(t, ⟨30.6⟩, ⟨33.6⟩), x2 = ri(lerp(330, 196, e2)); if (e2 < 1) R.actor(EL.clienta, x2, 158, t, { dir: -1, anda: true });
  const e3 = tramo(t, ⟨32.8⟩, ⟨35.9⟩), x3 = ri(lerp(340, 206, e3)); if (e3 > 0 && e3 < 1) R.actor(EL.periodista, x3, 159, t, { dir: -1, anda: true });
  const w = ent(t, ⟨30.8⟩, ⟨35.7⟩), sx = ri(lerp(-14, 150, w)); if (t < ⟨35.85⟩) { const c = R.actor(EL.sudadera, sx, 160, t, { dir: 1, anda: w > 0 && w < 1, sorpresa: t > ⟨32.43⟩ && t < ⟨33.0⟩, sonrisa: t > ⟨33.0⟩ });
    if (t > ⟨32.35⟩) { const late = Math.max(pop(t, ⟨35.15⟩, 0.18), pop(t, ⟨35.37⟩, 0.18), pop(t, ⟨35.59⟩, 0.18)), s = 20 + ri(pop(t, ⟨32.35⟩, 0.3) * 5) + ri(late * 6); R.disco(c.cabeza[0], c.cabeza[1] - 10 - s * 0.55, ri(s * 0.62), H('#1a1420')); aviso(c.cabeza[0], c.cabeza[1] - 8 - s, s, late * 1.2);
      if (t < ⟨32.9⟩) for (let k = 0; k < 6; k++) { const q = k * 1.05, r = 10 + (t - ⟨32.35⟩) * 30; tin(c.cabeza[0] + Math.cos(q) * r, c.cabeza[1] - 14 + Math.sin(q) * r * 0.7, H('#ffe070'), 0.8); } } }
  // el coche que pasa por delante
  const cu = tramo(t, ⟨33.1⟩, ⟨35.3⟩); if (cu > 0 && cu < 1) { const cx = ri(lerp(340, -80, cu)); R.halo(cx - 8, 170, 16, RAM('#2a2a20', '#7a7040', '#f0e0a0'), 0.4); coche(cx, 178, t, [H('#5a1a1e'), H('#8a2a2e'), H('#b8443e')], -1); }
};

// ── C9 · EL RETRATO DEL LÍDER (fondo local): una galería de la ciudadela con un retrato enorme de Paul que sonríe entre
// dos columnas; Atom, en lo alto de una escalera, pega en «warning» un triángulo de aviso sobre el retrato; en
// «charismatic» le brilla la sonrisa; por debajo pasan peregrinos en fila, sin mirar adónde van ──
const c9fijo = () => {
  sillares(0, 0, 319, 140, RAM('#5a4030', '#7a5a40', '#9a7850', '#b89466', '#d0ae7c', '#e4c490'), 12, 30, (x, y) => 2.4 - Math.abs(x - 160) * 0.004 + (y < 10 ? -0.6 : 0), 901);
  for (const cx of [72, 248]) { for (let y = 0; y < 142; y++) for (let x = cx - 14; x <= cx + 14; x++) { const fl = Math.cos((x - cx) / 14 * 1.4), cana = ((x - cx + 14) % 5) < 1; R.pset(x, y, rampa(RAM('#6a4a30', '#8a6a46', '#b08c5e', '#d4b07a', '#f0d098'), 1.6 + fl * 1.6 + (cana ? -0.7 : 0) + (hh(x, y >> 2, 902) - 0.5) * 0.2, x, y)); }
    for (let y = 132; y < 142; y++) for (let x = cx - 18; x <= cx + 18; x++) R.pset(x, y, rampa(RAM('#5a4030', '#8a6a46', '#c8a470'), 1 + (y === 132 ? 1.4 : 0), x, y)); }
  for (let y = 141; y < 180; y++) for (let x = 0; x < 320; x++) { const d = ((x + y * 2) % 24 < 12) !== ((x - y * 2 + 960) % 24 < 12); R.pset(x, y, rampa(RAM('#4a3424', '#6a4a32', '#8e6a46', '#b08a5a', '#c8a26c'), 1.8 + (d ? 0.8 : 0) + (y - 141) * 0.015 + (hh(x >> 1, y, 903) - 0.5) * 0.3, x, y)); }
  for (let x = 0; x < 320; x++) { R.pset(x, 140, H('#3a2a1e')); R.pset(x, 141, H('#e8c890')); }
  // el marco del retrato (x 108–212, y 24–126) y su fondo de rayos dorados
  R.rect(106, 22, 214, 128, K); for (let y = 23; y < 128; y++) for (let x = 107; x < 214; x++) R.pset(x, y, rampa(RAM('#6a4a1a', '#9a7428', '#c8a040', '#f0d070', '#fff4b0'), 2.4 + (x < 110 || y < 26 ? 1.2 : 0) - (x > 210 || y > 124 ? 1 : 0) + Math.sin((x + y) * 0.6) * 0.3, x, y));
  for (let y = 30; y < 121; y++) for (let x = 115; x < 206; x++) { const a = Math.atan2(y - 60, x - 160); R.pset(x, y, rampa(RAM('#6a2a1a', '#9a4a22', '#c8762e', '#e8a040', '#f8c860'), 1.8 + (Math.sin(a * 14) > 0 ? 1 : 0) - Math.hypot(x - 160, y - 60) * 0.012, x, y)); }
  R.rect(114, 29, 206, 29, K); R.rect(114, 121, 206, 121, K); R.rect(114, 29, 114, 121, K); R.rect(206, 29, 206, 121, K);
  // los estandartes de los lados del retrato
  for (const bx of [96, 224]) { R.linea(bx - 6, 20, bx + 6, 20, H('#8a6a3a')); for (let y = 21; y < 100; y++) for (let x = bx - 5; x <= bx + 5; x++) if (!(y > 92 && Math.abs(x - bx) > (100 - y))) R.pset(x, y, rampa(RAM('#0e1e16', '#16301e', '#224430', '#305a40'), 1.6 + Math.sin(x * 0.9) * 0.6, x, y)); R.icono('corona', bx - 2, 40, H('#c8a040'), K, 1); }
};
const escalera9 = () => {
  // la escalera de tijera (x 214–240, del suelo 170 a y 118)
  for (const [x0, x1] of [[214, 222], [244, 236]]) { R.linea(x0, 172, x1, 118, H('#4a2e18')); R.linea(x0 + 1, 172, x1 + 1, 118, H('#8a5a30')); R.linea(x0 + 2, 172, x1 + 2, 118, H('#5a3a1e')); }
  for (let k = 0; k < 4; k++) { const y = 130 + k * 12, f = (172 - y) / 54; R.linea(ri(214 + 8 * (1 - f)), y, ri(244 - 8 * (1 - f)), y, H('#8a5a30')); R.linea(ri(214 + 8 * (1 - f)), y + 1, ri(244 - 8 * (1 - f)), y + 1, H('#4a2e18')); }
  R.rect(220, 116, 240, 119, H('#8a5a30')); R.linea(220, 116, 240, 116, H('#c8884a'));
  // un cubo de cola en el suelo y un rodillo
  R.poligono([[190, 158], [204, 158], [202, 172], [192, 172]], H('#6a6a72')); R.linea(190, 158, 204, 158, H('#b8b8c0')); R.linea(192, 160, 202, 160, H('#e8e4d4')); };
const c9 = (t) => {
  capa('c9', c9fijo);
  // el retrato: Paul que sonríe, a escala 3
  AT.escalado(R, () => R.actor(PA.paulEmperador, 0, 30, t, { dir: 1, sonrisa: true, quieto: true }), 16, 32, 136, 28, 3);
  if (t > ⟨38.4⟩ && t < ⟨39.4⟩) { const u = tramo(t, ⟨38.4⟩, ⟨39.4⟩), gx = 166, gy = 52; for (let k = 0; k < 4; k++) { const q = k * 1.57 + u * 2, r = 2 + Math.sin(u * Math.PI) * 6; R.linea(gx, gy, ri(gx + Math.cos(q) * r), ri(gy + Math.sin(q) * r), H('#ffffff')); } }
  // los peregrinos en fila, cabizbajos, que pasan por delante de la pared (por detrás de la escalera)
  for (let k = 0; k < 5; k++) { const x = ri(((360 - (t - ⟨36.0⟩) * 22 - k * 30) % 420 + 420) % 420 - 40); R.actor(k % 2 ? PA.fremenMujer : PA.fremen, x, 166, t, { dir: -1, anda: true, triste: true }); }
  escalera9();
  // Atom en la escalera con el cartel; lo pega en «warning»
  const pega = ease(tramo(t, ⟨37.4⟩, ⟨37.73⟩)), puesto = t > ⟨37.73⟩;
  const a = AT.atom(R, 230, 116, t, { s: 2, dir: -1, pose: !puesto ? 'sostiene' : t > ⟨38.0⟩ && t < ⟨39.6⟩ ? 'senala' : 'brazos', cara: puesto && t < ⟨38.4⟩ ? 'sorpresa' : t > ⟨39.6⟩ ? 'guino' : 'normal', habla: HAB(t, ⟨38.4⟩, ⟨39.8⟩) });
  const sx = puesto ? 176 : ri(lerp(a.mano[0] - 6, 176, pega)), sy = puesto ? 80 : ri(lerp(a.mano[1] - 20, 80, pega)), ssz = puesto ? 34 + ri(pop(t, ⟨37.73⟩, 0.2) * 3) : 30;
  if (puesto) for (const [cx, cy] of [[sx - 13, sy + 27], [sx + 13, sy + 27], [sx, sy + 1]]) R.rect(cx - 2, cy - 1, cx + 2, cy + 1, H('#e8e4d4'));
  aviso(sx, sy, ssz, t > ⟨38.4⟩ ? Math.sin(t * 8) * 0.3 : 0);
  if (puesto && t < ⟨38.2⟩) for (let k = 0; k < 8; k++) { const q = k * 0.785, r = 20 + (t - ⟨37.73⟩) * 60; tin(sx + Math.cos(q) * r, sy + 14 + Math.sin(q) * r, H('#fff4c0'), 0.8); }
  motasLuz(t, 110, 210, 30, 130, 10, H('#fff0c0'), 904);
};

// ── C10 · LA FILA QUE DA VUELTAS (fondo local): en lo alto de una meseta, una fila de peregrinos sigue a un abanderado
// alrededor de un pilar de roca: el último va detrás del primero; nadie mira adónde va; en «where» a uno le sale un
// «?» y mira atrás, y sigue andando ──
const c10fijo = () => {
  cieloT(0, 58, RAM('#3a6aa8', '#5a8ac0', '#7aa8d0', '#a8c8e0', '#e8d8b8'), [300, 50, 80, 0.8]);
  for (let x = 0; x < 320; x++) { const yh = ri(52 + Math.sin(x * 0.05) * 2 + Math.sin(x * 0.13) * 1.5); for (let y = yh; y < 70; y++) R.pset(x, y, rampa(RAM('#8a6a6a', '#a8807a', '#c89a84', '#e0b890'), 1.5 + (y - yh) * 0.1 + (hh(x >> 1, y, 1001) - 0.5) * 0.4, x, y)); }
  for (const [mx, w, hgt] of [[30, 26, 14], [262, 34, 18], [196, 16, 8]]) for (let y = 0; y < hgt; y++) for (let x = mx - w; x <= mx + w; x++) if (Math.abs(x - mx) < w - y * 0.4) R.pset(x, 56 - y, rampa(RAM('#7a5a5a', '#9a6e66', '#b88878'), 1 + (x > mx ? 1 : 0) + (y === hgt - 1 ? 1 : 0), x, 56 - y));
  // la meseta (y 66–179): roca y arena, grietas, piedras, la huella del camino en elipse
  rocaT(0, 66, 319, 179, RAM('#6a4a32', '#8a623e', '#a87a4c', '#c4945c', '#dcae70', '#ecc888'), (x, y) => 2.6 + (y - 66) * 0.006 + Math.sin(x * 0.02) * 0.3, 1002, null, 0.2);
  for (let k = 0; k < 9; k++) grieta(ri(hh(k, 1, 1003) * 320), 74 + ri(hh(k, 2, 1003) * 90), 12 + ri(hh(k, 3, 1003) * 14), H('#5a3a26'), k);
  for (let y = 66; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot((x - 160) / 122, (y - 134) / 32); if (Math.abs(d - 1) < 0.13) R.pset(x, y, rampa(RAM('#6a4a2e', '#8a6440', '#a87e52', '#c49a66'), 1.6 + (hh(x, y, 1004) - 0.5) * 0.8 - Math.abs(d - 1) * 4 + (Math.abs(d - 1) > 0.1 ? 1.2 : 0), x, y)); }
  for (let k = 0; k < 60; k++) { const a = k / 60 * 6.283, x = ri(160 + Math.cos(a) * 122), y = ri(134 + Math.sin(a) * 32); R.pset(x, y, H('#7a5434')); R.pset(x + 2, y + 1, H('#7a5434')); }
  for (let k = 0; k < 18; k++) { const x = ri(hh(k, 1, 1005) * 318), y = 72 + ri(hh(k, 2, 1005) * 104), r = 1 + ri(hh(k, 3, 1005) * 2); R.disco(x, y, r, H('#7a5a3e')); R.pset(x - 1, y - r, H('#e8c890')); } };
const pilar10 = () => rocaT(138, 30, 184, 136, RAM('#4a2e22', '#6a4230', '#8a5a3e', '#aa744c', '#c88e5e', '#e0aa74'), (x, y) => 2.2 + (x < 160 ? 0.9 : -0.6) + Math.sin(y * 0.2) * 0.4, 1006, (x, y) => Math.abs(x - 161 + Math.sin(y * 0.09) * 3) < 12 + (y > 110 ? (y - 110) * 0.6 : 0) - (y < 44 ? (44 - y) * 0.5 : 0) + Math.sin(y * 0.5) * 1.2, 0.6);
const c10 = (t) => {
  capa('c10', c10fijo);
  nubes(t, [0, 12, 270, 50], [H('#ffffff'), H('#d8e4f0'), H('#a8b8d0')], [[20, 28, 40, 2.5], [180, 22, 30, 4], [110, 40, 26, 1.6]]);
  for (let k = 0; k < 2; k++) pajaro(((t * 9 + k * 120) % 360) - 20, 30 + k * 8, t, H('#3a3040'), k);
  const N = 15, v = 0.36, gente = [];
  for (let k = 0; k < N; k++) { const a = -k / N * 6.283 + t * v + 0.4, x = 160 + Math.cos(a) * 122, y = 134 + Math.sin(a) * 32, dx = -Math.sin(a); gente.push({ k, x: ri(x) - 7, y: ri(y), dir: dx > 0 ? 1 : -1, atras: Math.sin(a) < 0 }); }
  gente.sort((p, q) => p.y - q.y);
  const actor = (p) => { const def = [PA.fremen, PA.fremenMujer, EL.ciudadanoLT, EL.ciudadanaLT][p.k % 4], duda = p.k === 4 && t > ⟨42.3⟩ && t < ⟨43.1⟩;
    const c = R.actor(def, p.x, p.y, t, { dir: duda ? -p.dir : p.dir, anda: true, sostiene: p.k === 0 ? [p.x + (p.dir > 0 ? 15 : 0), p.y - 14] : undefined, sorpresa: duda });
    if (p.k === 0) { const hx = c.mano[0], hy = c.mano[1]; R.linea(hx, hy + 4, hx, hy - 22, H('#4a3020')); for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) R.pset(hx - p.dir * (1 + i), hy - 21 + j + ri(Math.sin(t * 6 + i * 0.7) * (i / 8)), j < 3 ? H('#2e6a4a') : H('#1a1620')); R.pset(hx - p.dir * 5, hy - 19, H('#e8c060')); }
    if (p.k === 4 && t > ⟨42.25⟩) icono('?', c.cabeza[0] - 2, c.cabeza[1] - 12, t, ⟨42.25⟩, H('#fff4c0'), 2); };
  for (const p of gente) if (p.atras) actor(p);
  pilar10();
  for (const p of gente) if (!p.atras) actor(p);
  for (let k = 0; k < 10; k++) { const u = (t * 0.6 + k * 0.1) % 1, a = -u * 6.283; if (hh(k, 1, 1007) > 0.5) tin(160 + Math.cos(a) * 124, 136 + Math.sin(a) * 33, H('#f0d8a8'), 0.5); }
};

// ── C11 · LA CABINA DE PROYECCIÓN (fondo local): el proyector grande con sus dos bobinas proyecta por la ventanilla la
// última imagen de la Parte Dos (Paul alza el brazo, las naves despegan); en «ends» se acaba la película: la cola de la
// cinta bate en la bobina y el proyeccionista se lleva las manos a la cabeza; la imagen se queda; en «warning» se tiñe
// de rojo y aparece el triángulo de aviso, que late en «come true» ──
const c11fijo = () => {
  for (let y = 0; y < 150; y++) for (let x = 0; x < 320; x++) { const bl = ((y % 12) < 1) || ((x + (Math.floor(y / 12) % 2) * 12) % 24 < 1); R.pset(x, y, rampa(RAM('#0e1018', '#161a24', '#202634', '#2c3444', '#3a4456'), 1.3 + (bl ? -0.7 : 0) + Math.max(0, 1 - Math.hypot(x - 260, y - 120) / 120) * 1.2 + (hh(x >> 1, y >> 1, 1101) - 0.5) * 0.3, x, y)); }
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const fx = x + (y - 150) * (x - 160) / 50, j = ((fx % 22) + 22) % 22 < 1 || (y - 150) % 9 === 0; R.pset(x, y, rampa(RAM('#0e0c10', '#1a161c', '#262028', '#342c36', '#44404a'), 1.6 + (j ? -0.9 : 0) + Math.max(0, 1 - Math.hypot(x - 250, (y - 150) * 2) / 90) * 1.2 + (hh(x >> 1, y, 1102) - 0.5) * 0.4, x, y)); }
  // la papelera con recortes de película, el cable al enchufe y una lata abierta en el suelo
  R.poligono([[18, 176], [36, 176], [38, 154], [16, 154]], (px, py) => rampa(RAM('#1a1e26', '#2a303a', '#3a424e', '#4e5866'), 2 - (px - 16) * 0.05, px, py)); R.linea(16, 154, 38, 154, H('#8a94a2'));
  for (let k = 0; k < 5; k++) R.linea(20 + k * 4, 154, 18 + k * 4 + ri(hh(k, 1, 1107) * 6), 146 + ri(hh(k, 2, 1107) * 4), H('#3a2a20'));
  R.linea(64, 166, 150, 166, K); R.linea(150, 166, 196, 160, K); R.rect(196, 154, 202, 160, H('#c8c8d0'));
  R.poligono([[256, 172], [290, 172], [288, 166], [258, 166]], H('#5a5a66')); R.disco(273, 166, 10, K); R.disco(273, 166, 9, H('#8a8a94')); R.disco(273, 166, 5, H('#2a1e18')); R.disco(273, 166, 1, H('#c8c8d0'));
  for (let x = 0; x < 320; x++) { R.pset(x, 149, H('#4a5466')); R.pset(x, 150, H('#0a0a0e')); }
  // la ventanilla (x 196–300, y 52–110) con su marco
  R.rect(192, 48, 304, 114, K); R.rect(193, 49, 303, 113, H('#4a5466')); R.rect(195, 51, 301, 111, K);
  // el banco de la derecha (y 128–134) con latas de película «1» y «2», la rebobinadora y la taza
  R.rect(200, 126, 318, 132, K); R.rect(201, 127, 317, 131, H('#5a3a22')); R.linea(201, 127, 317, 127, H('#8a5a34')); R.rect(206, 132, 210, 150, H('#3a2414')); R.rect(310, 132, 314, 150, H('#3a2414'));
  for (const [cx, n] of [[222, '1'], [248, '2']]) { for (let k = 0; k < 3; k++) { const cy = 125 - k * 5; R.rect(cx - 11, cy - 4, cx + 11, cy, K); R.rect(cx - 10, cy - 3, cx + 10, cy - 1, H('#7a7a86')); R.linea(cx - 10, cy - 3, cx + 10, cy - 3, H('#c8c8d0')); }
    R.rect(cx - 5, 103, cx + 5, 113, H('#e8e4d4')); R.numero(n, cx + 1, 112, { centro: true, color: H('#8a1a1a') }); }
  R.rect(268, 118, 272, 126, H('#3a3a44')); R.disco(270, 114, 6, H('#5a5a66')); R.disco(270, 114, 4, H('#2a2a32')); R.linea(276, 114, 282, 108, H('#8a8a94'));
  R.rect(292, 118, 300, 126, H('#e8e4d8')); R.linea(300, 120, 302, 122, H('#e8e4d8'));
  // el ventilador de pared y la lámpara roja (sin letras)
  R.disco(30, 30, 11, K); R.disco(30, 30, 10, H('#2a3040')); R.rect(28, 41, 32, 50, H('#2a3040')); R.disco(176, 30, 3, H('#5a1a1a'));
  // el pie del proyector
  R.poligono([[64, 150], [128, 150], [118, 120], [74, 120]], (px, py) => rampa(RAM('#14161e', '#22262e', '#30363e', '#40484e'), 2 - (py - 120) * 0.02 + (px < 80 ? 0.6 : 0), px, py));
  for (let k = 0; k < 3; k++) R.linea(76 + k, 124 + k * 8, 116 - k, 124 + k * 8, H('#4a5260')); };
const c11 = (t) => {
  capa('c11', c11fijo);
  // lo que se ve por la ventanilla: la sala oscura y la pantalla con la última imagen
  const fin = t > ⟨44.89⟩, roja = ent(t, ⟨47.3⟩, ⟨48.0⟩), late = Math.max(pop(t, ⟨48.4⟩, 0.22), pop(t, ⟨48.75⟩, 0.22));
  R.recorte([196, 52, 300, 110]);
  for (let y = 52; y <= 110; y++) for (let x = 196; x <= 300; x++) R.pset(x, y, rampa(RAM('#05060a', '#0a0c12', '#12141c'), 1 + (hh(x >> 2, y >> 2, 1103) - 0.5) * 0.4, x, y));
  for (let y = 58; y <= 96; y++) for (let x = 206; x <= 292; x++) { const hz = 86; let c = y < hz ? rampa(RAM('#5a3a5a', '#a8586a', '#e8906a', '#ffd08a'), (y - 58) / (hz - 58) * 3.2, x, y) : rampa(RAM('#5a3426', '#8a4e30', '#b8703e'), 2 - (y - hz) * 0.1, x, y); if (fin && !roja) c = mez(c, H('#ffffff'), 0.1 * (Math.sin(t * 30) > 0 ? 1 : 0)); R.pset(x, y, roja ? mez(c, H('#c81e1e'), roja * 0.5) : c); }
  R.poligono([[236, 86], [244, 76], [256, 76], [262, 86]], H('#3a2228')); R.actor(PA.paul, 242, 79, t, { dir: 1, brazos: true, quieto: fin });
  multitud(t, 206, 292, 97, 22, 1104, H('#2a1818'), H('#e8906a'), fin ? 0 : 0.7, 0.5);
  const ns = fin ? tramo(⟨44.89⟩, ⟨43.9⟩, ⟨46.9⟩) : tramo(t, ⟨43.9⟩, ⟨46.9⟩); for (let k = 0; k < 3; k++) { const x = 214 + k * 30, y = ri(82 - ns * (20 + k * 6)); R.poligono([[x, y], [x + 4, y - 2], [x + 10, y - 2], [x + 12, y], [x + 10, y + 2], [x + 4, y + 2]], H('#4a4a5a')); R.pset(x + 6, y + 3, H('#ffd070')); }
  if (roja > 0) aviso(276, 62, ri(14 + roja * 4 + late * 4), late * 1.5);
  for (let y = 52; y <= 110; y++) for (let x = 196; x <= 300; x++) if (((x - 248) / 54) ** 2 + ((y - 80) / 40) ** 2 > 1) tin(x, y, K, 0.35);
  R.recorte(null);
  // el haz del proyector hasta la ventanilla, con polvo
  const lx = 166, ly = 96; for (let k = 0; k < 160; k++) { const u = hh(k, 1, 1105), sp = (hh(k, 2, 1105) - 0.5) * 2, x = lx + u * 32, y = ly + sp * u * 14; if (hh(k, 3, 1105) > 0.5) tin(x, y, H('#e8f0ff'), 0.12 + u * 0.1); }
  motasLuz(t, 168, 198, 82, 110, 10, H('#ffffff'), 1106);
  // el proyector: el fanal con sus rejillas y su brillo rojo, el cuerpo y el objetivo
  R.rect(40, 70, 98, 122, K); for (let y = 71; y < 122; y++) for (let x = 41; x < 98; x++) R.pset(x, y, rampa(RAM('#1a1e26', '#2a303a', '#3a424e', '#4e5866', '#6a7684'), 2.4 - (y - 71) * 0.02 + (x < 44 || y < 74 ? 1 : 0) - (x > 94 ? 1 : 0), x, y));
  for (let k = 0; k < 6; k++) { R.linea(48, 80 + k * 6, 90, 80 + k * 6, K); R.linea(48, 81 + k * 6, 90, 81 + k * 6, H('#5a6472')); }
  if (parp(t, 21)) for (let k = 0; k < 6; k++) R.linea(50, 79 + k * 6, 88, 79 + k * 6, H('#a83a1a'));
  R.rect(40, 62, 60, 70, H('#2a303a')); R.rect(46, 52, 54, 62, H('#3a424e')); for (let k = 0; k < 3; k++) { const u = (t * 0.7 + k * 0.33) % 1; tin(50 + Math.sin(t * 2 + k) * 3, 50 - u * 18, H('#8a8a94'), 0.4 * (1 - u)); }
  R.rect(98, 78, 150, 116, K); for (let y = 79; y < 116; y++) for (let x = 99; x < 150; x++) R.pset(x, y, rampa(RAM('#16181e', '#24282e', '#343a42', '#48505a'), 2 - (y - 79) * 0.02 + (y < 82 ? 1 : 0), x, y));
  R.rect(150, 88, 166, 104, K); R.rect(151, 89, 165, 103, H('#3a424e')); R.linea(151, 89, 165, 89, H('#8a94a2')); R.disco(166, 96, 6, K); R.disco(166, 96, 5, H('#9ab0c8')); R.disco(165, 95, 2, H('#ffffff'));
  R.halo(167, 96, 12, RAM('#2a3448', '#6a80a8', '#d8e8ff'), 0.6);
  // las bobinas: la de arriba se vacía hasta «ends»; luego la cola bate
  const bob = (cx, cy, r, rf, giro) => { R.disco(cx, cy, r + 1, K); R.disco(cx, cy, r, H('#5a6270')); if (rf > 2) R.disco(cx, cy, rf, H('#2a1e18')); for (let k = 0; k < 3; k++) { const a = giro + k * 2.094; R.poligono([[cx, cy], [ri(cx + Math.cos(a - 0.35) * r * 0.8), ri(cy + Math.sin(a - 0.35) * r * 0.8)], [ri(cx + Math.cos(a + 0.35) * r * 0.8), ri(cy + Math.sin(a + 0.35) * r * 0.8)]], H('#0e1014')); } R.disco(cx, cy, 3, H('#c8c8d0')); R.pset(cx - 1, cy - 1, H('#ffffff')); };
  const rf1 = fin ? 3 : ri(lerp(17, 5, tramo(t, ⟨43.87⟩, ⟨44.89⟩))), rf2 = fin ? 18 : ri(lerp(8, 17, tramo(t, ⟨43.87⟩, ⟨44.89⟩)));
  R.linea(80, 44, 106, 80, H('#3a424e')); R.linea(130, 46, 128, 80, H('#3a424e'));
  bob(80, 42, 21, rf1, fin ? t * 14 : t * 6); bob(130, 46, 20, rf2, fin ? t * 3 * Math.exp(-(t - ⟨44.89⟩)) : t * 4);
  if (!fin) { R.linea(80 + rf1, 42, 104, 82, H('#2a1e18')); R.linea(128 - 0, 82, 130 + rf2, 46, H('#2a1e18')); }
  else { const fl = Math.sin(t * 40) * 3; R.linea(83, 39, ri(96 + fl), 30, H('#2a1e18')); R.linea(ri(96 + fl), 30, ri(104 - fl), 24, H('#2a1e18')); }
  // el ventilador gira
  for (let k = 0; k < 3; k++) { const a = t * 18 + k * 2.094; R.linea(30, 30, ri(30 + Math.cos(a) * 8), ri(30 + Math.sin(a) * 8), H('#8a94a2')); } R.disco(30, 30, 2, H('#c8c8d0'));
  if (parp(t, 2)) R.halo(176, 30, 8, RAM('#3a1010', '#a82a2a', '#ff6a5a'), 0.6);
  // el proyeccionista
  // el proyeccionista: en «ends» se asusta, corre a la bobina que bate y alza las manos para pararla; en «warning» se
  // vuelve hacia la ventanilla, asombrado, se acerca a mirar y al final se queda mirando, triste
  const sus = t > ⟨44.95⟩ && t < ⟨45.5⟩, va = ent(t, ⟨45.3⟩, ⟨46.1⟩), para = t > ⟨46.1⟩ && t < ⟨47.2⟩, vuelve = ent(t, ⟨47.35⟩, ⟨48.3⟩), mira = t > ⟨47.3⟩;
  const px = ri(lerp(172, 112, va) + vuelve * 74), anda = (va > 0 && va < 1) || (vuelve > 0 && vuelve < 1);
  R.actor(EL.tecnico, px, 160, t, { dir: vuelve > 0 ? 1 : va > 0 && !mira ? -1 : 1, anda, brazos: sus || para, sorpresa: sus || (mira && t < ⟨48.9⟩), triste: t > ⟨48.9⟩, habla: para ? 1 : 0 });
};
'''

# ═══ C12–C14 y el rodaje ═══
C12A14 = r'''
// ── C12 · EL ESPEJO EN LA ARENA (fondo local): a la hora azul, un espejo de pie con marco de bronce clavado en una duna;
// Atom llega y se mira; en «Chani's place» el reflejo se funde y quien le mira desde el espejo es Chani; Atom se
// sorprende y la señala ──
const C12D = [[118, 3, 0.03, 0.08, 0.9, RAM('#3a2a5a', '#4a3468', '#5a3e72'), false], [134, 5, 0.022, 0.055, 2.1, RAM('#2e2448', '#3e2e58', '#523a66', '#6a4870', '#86587a'), true], [158, 5, 0.014, 0.035, 3.0, RAM('#2a1e3a', '#3a2848', '#4e3456', '#664262', '#82526c', '#9c6474'), true]];
const c12fijo = () => { cieloT(0, 122, RAM('#0a0c26', '#141a3a', '#22264e', '#343260', '#523c6a', '#7a4a6e', '#b0646a', '#e0906a'), [236, 122, 140, 1.2]);
  estrellasF(80, 80, 1201, [H('#5a5a8a'), H('#d8d8f0')]);
  R.disco(70, 36, 9, H('#e8e4d8')); R.disco(68, 34, 8, H('#fbf8ee')); for (let k = 0; k < 5; k++) R.disco(64 + ri(hh(k, 1, 1202) * 10), 31 + ri(hh(k, 2, 1202) * 9), 1, H('#d8d2c4')); R.disco(98, 26, 4, H('#d89a7a')); R.pset(97, 25, H('#f0c0a0'));
  dunasF(C12D, 1);
  for (let k = 0; k < 7; k++) { const x = 250 + k * 8, y = 132 + (k % 2); R.pset(x, y, H('#ffc070')); R.pset(x, y - 1, H('#ffe0a0')); }
  // matas, piedras y el martilleador clavado a la derecha
  for (let k = 0; k < 18; k++) { const x = ri(hh(k, 1, 1207) * 316), y = ri(duna(x, ...C12D[2].slice(0, 5))) + 4 + ri(hh(k, 2, 1207) * 18); if (y > 178) continue;
    if (k % 3) { R.disco(x, y, 1 + ri(hh(k, 3, 1207)), H('#2a1e36')); R.pset(x, y - 1, H('#b07a8a')); } else for (let i = 0; i < 7; i++) R.linea(x, y, x - 3 + i, y - 3 - ri(hh(i, k, 1208) * 3), H('#1e1828')); }
  R.rect(276, 128, 277, 150, H('#3a2a1e')); R.rect(274, 125, 279, 128, H('#8a7a62')); R.pset(274, 125, H('#c8b898')); for (let i = 0; i < 6; i++) R.pset(278 + i, 131 + ri(Math.sin(i) * 1), H('#3a6aa8')); };
const ESP = { cx: 184, cy: 96, rx: 22, ry: 36 };
const c12 = (t) => {
  capa('c12', c12fijo);
  titilan(t, 80, 24, 1203, H('#ffffff'), 0, 270);
  nubes(t, [0, 56, 270, 104], [H('#e8a8a0'), H('#9a6a8a'), H('#4a3a64')], [[30, 80, 44, 2], [200, 66, 36, 3.2], [120, 96, 28, 1.4]]);
  const sueloY = (x) => ri(duna(x, ...C12D[2].slice(0, 5)));
  // el espejo: patas, marco y luna (el reflejo, dentro de la elipse)
  const { cx, cy, rx, ry } = ESP, ys = sueloY(cx);
  for (const dx of [-12, 12]) { R.linea(cx + dx, cy + ry - 4, cx + dx * 1.3, ys + 1, H('#5a3a1a')); R.linea(cx + dx + 1, cy + ry - 4, cx + dx * 1.3 + 1, ys + 1, H('#c8903a')); }
  R.linea(cx - 16, ys - 6, cx + 16, ys - 6, H('#8a5a2a'));
  for (let y = cy - ry; y <= cy + ry; y++) for (let x = cx - rx; x <= cx + rx; x++) { const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d > 1) continue; const hz = cy + 8;
    R.pset(x, y, y < hz ? rampa(RAM('#121838', '#1e2448', '#30305a', '#4a3a66', '#7a4e6c'), (y - (cy - ry)) / (hz - cy + ry) * 3.6 + (hh(x >> 1, y >> 1, 1204) - 0.5) * 0.3, x, y) : rampa(RAM('#22182e', '#34243e', '#4a3250', '#62405c'), 2.6 - (y - hz) * 0.08 + (hh(x, y, 1205) - 0.5) * 0.4, x, y)); }
  R.disco(cx + 8, cy - 16, 3, H('#e8e4d8'));
  // el reflejo: Atom; en «Chani's place» se funde y queda Chani
  const w = ent(t, ⟨49.5⟩, ⟨50.6⟩), ax = ri(lerp(-30, 120, w)), cu = ease(tramo(t, ⟨50.95⟩, ⟨51.6⟩));
  if (cu < 1) { const ca = capturar(() => AT.atom(R, 24, 38, t, { dir: -1, pose: w < 1 ? 'camina' : 'quieto', cara: 'normal' }), 48, 40); pegarOval(ca, cx - 24 * 1.5 + 4, cy + ry - 40 * 1.5 + 4, 1.5, cx, cy, rx - 1, ry - 1, 1 - cu, [H('#2a2a5a'), 0.2]); }
  if (cu > 0) { const ch = capturar(() => R.actor(PA.chani, 3, 33, t, { dir: -1, sonrisa: t > ⟨52.2⟩, habla: HAB(t, ⟨52.4⟩, ⟨53.3⟩) }), 22, 34); pegarOval(ch, cx - 20, cy + ry - 33 * 2 + 4, 2, cx, cy, rx - 1, ry - 1, cu, [H('#2a2a5a'), 0.15]); }
  if (cu > 0 && cu < 1) for (let k = 0; k < 10; k++) { const q = k * 0.628 + t * 3, r = 8 + cu * 10; tin(cx + Math.cos(q) * r * 0.7, cy + Math.sin(q) * r, H('#d8e8ff'), 0.8); }
  R.linea(cx - 10, cy - 20, cx - 4, cy - 26, H('#d8e0f0')); R.linea(cx - 12, cy - 14, cx - 10, cy - 16, H('#d8e0f0'));
  for (let q = 0; q < 6.283; q += 0.01) { const x = ri(cx + Math.cos(q) * (rx + 1.5)), y = ri(cy + Math.sin(q) * (ry + 1.5)); R.pset(x, y, rampa(RAM('#5a3a1a', '#8a5a2a', '#c8903a', '#f0c060'), 2 + Math.cos(q + 2.4) * 1.4, x, y)); const x2 = ri(cx + Math.cos(q) * (rx + 3)), y2 = ri(cy + Math.sin(q) * (ry + 3)); R.pset(x2, y2, K); }
  R.poligono([[cx - 6, cy - ry - 2], [cx, cy - ry - 10], [cx + 6, cy - ry - 2]], H('#c8903a')); R.pset(cx, cy - ry - 7, H('#fff0a0'));
  // Atom delante del espejo (con sus huellas)
  for (let x = -10; x < ax - 6; x += 7) { const y = sueloY(x) + 2; tin(x, y, H('#1a1028'), 0.6); tin(x + 2, y + 1, H('#1a1028'), 0.6); }
  const a = AT.atom(R, ax, sueloY(ax + 1) + 1, t, { s: 2, dir: 1, pose: w > 0 && w < 1 ? 'camina' : t > ⟨52.0⟩ ? 'senala' : 'quieto', cara: t > ⟨51.3⟩ && t < ⟨52.4⟩ ? 'sorpresa' : 'normal', habla: HAB(t, ⟨52.3⟩, ⟨53.4⟩) });
  if (t > ⟨51.3⟩ && t < ⟨52.0⟩) icono('!', a.centro[0] - 2, a.centro[1] - 36, t, ⟨51.3⟩, H('#fff4c0'), 2);
  arenaVuela(t, [C12D[2], C12D[1]], 20, H('#c8a0c0'), 1, 1206);
  // el pañuelo azul que se lleva el viento
  const pu = (t * 0.25 + 0.3) % 1, px = lerp(-10, 330, pu), py = 70 + Math.sin(t * 2) * 8; for (let i = 0; i < 8; i++) R.pset(ri(px - i), ri(py + Math.sin(t * 9 + i) * 1.5), i < 4 ? H('#4a7ac0') : H('#2a4a88'));
};

// ── C13 · EL CRUCE (fondo local): el camino de arena se parte en dos: a la izquierda sube a la puerta dorada de la
// ciudadela, donde Paul emperador espera entre dos guardias; a la derecha se pierde en las dunas del anochecer bajo las
// dos lunas; Atom, en el cruce, mira a la izquierda en «Paul's side» (Paul le hace una seña), a la derecha en
// «walked off» (Chani se aleja por la duna y en «desert» se alza la ola de arena) y le sale un «?» ──
const c13fijo = () => {
  for (let y = 0; y < 120; y++) for (let x = 0; x < 320; x++) { const m = Math.min(1, Math.max(0, (x - 120) / 120)), v = (y / 120) * 3.4 + (hh(x >> 3, y >> 2, 1301) - 0.5) * 0.35;
    const cA = rampa(RAM('#3a6aa8', '#6a94c0', '#a8bcc8', '#e8d0a0', '#f8e0a8'), v, x, y), cB = rampa(RAM('#0e1030', '#22204a', '#40305e', '#7a4466', '#c86a5e'), v, x, y); R.pset(x, y, mez(cA, cB, ease(m))); }
  estrellasF(60, 40, 1302, [H('#5a5a8a'), H('#d8d8f0')].map((c) => c)); for (let k = 0; k < 40; k++) { const x = ri(hh(k, 1, 1302) * 320), y = ri(hh(k, 2, 1302) * 60); if (x < 200) R.pset(x, y, R.pget(x, y)); }
  R.disco(234, 36, 6, H('#e8e4d8')); R.disco(233, 35, 5, H('#fbf8ee')); R.disco(254, 26, 3, H('#d89a7a'));
  // la puerta de la ciudadela (x 14–124): muro, arco apuntado, hojas doradas, estandartes, escalinata
  sillares(0, 34, 132, 120, RAM('#6a4a30', '#8a6640', '#aa8252', '#c89e66', '#e0ba7c'), 8, 18, (x, y) => 2.4 + (x > 110 ? -0.6 : 0), 1303);
  for (let x = 0; x < 132; x += 10) { R.rect(x, 28, x + 5, 34, H('#aa8252')); R.linea(x, 28, x + 5, 28, H('#e8c890')); }
  const dentro = (x, y) => Math.abs(x - 66) <= 22 && (y >= 72 || Math.hypot(x - 66 + (x < 66 ? -6 : 6) * 0, y - 72) <= 22 && Math.abs(x - 66) < 22 - Math.max(0, 72 - y) * 0.45);
  for (let y = 46; y <= 112; y++) for (let x = 40; x <= 92; x++) { if (dentro(x, y)) R.pset(x, y, rampa(RAM('#8a5a1a', '#b88a2a', '#e8c050', '#fff0a0'), 2.6 - (y - 46) * 0.012 + (Math.abs(x - 66) < 1 ? -1.4 : 0) + Math.sin(x * 0.7) * 0.3, x, y)); else if (dentro(x - 2, y) || dentro(x + 2, y) || dentro(x, y + 2)) R.pset(x, y, H('#3a2a1a')); }
  for (const [rx, ry] of [[58, 84], [74, 84], [58, 98], [74, 98]]) { R.disco(rx, ry, 2, H('#8a5a1a')); R.pset(rx - 1, ry - 1, H('#fff0a0')); }
  for (const bx of [24, 108]) { for (let y = 40; y < 98; y++) for (let x = bx - 6; x <= bx + 6; x++) if (!(y > 90 && Math.abs(x - bx) > 98 - y)) R.pset(x, y, rampa(RAM('#0e1e16', '#16301e', '#224430', '#305a40'), 1.6 + Math.sin(x * 0.9) * 0.6, x, y)); R.icono('corona', bx - 2, 56, H('#c8a040'), K, 1); }
  for (let k = 0; k < 4; k++) for (let x = 30 - k * 4; x <= 102 + k * 4; x++) { R.pset(x, 112 + k * 3, H('#e8c890')); for (let j = 1; j < 3; j++) R.pset(x, 112 + k * 3 + j, rampa(RAM('#6a4a30', '#8a6640', '#aa8252'), 1.6 - j * 0.4, x, 112 + k * 3 + j)); }
  // las dunas del anochecer (derecha) y el llano de arena (abajo), con el camino que se parte
  dunasF([[112, 4, 0.03, 0.07, 2.2, RAM('#3a2a4a', '#4a3454', '#5e405e', '#76506a'), false]], -1);
  sillares(0, 34, 132, 111, RAM('#6a4a30', '#8a6640', '#aa8252', '#c89e66', '#e0ba7c'), 8, 18, (x, y) => 2.4 + (x > 110 ? -0.6 : 0), 1303);
  for (let y = 46; y <= 111; y++) for (let x = 40; x <= 92; x++) if (dentro(x, y)) R.pset(x, y, rampa(RAM('#8a5a1a', '#b88a2a', '#e8c050', '#fff0a0'), 2.6 - (y - 46) * 0.012 + (Math.abs(x - 66) < 1 ? -1.4 : 0) + Math.sin(x * 0.7) * 0.3, x, y));
  for (const [rx, ry] of [[58, 84], [74, 84], [58, 98], [74, 98]]) { R.disco(rx, ry, 2, H('#8a5a1a')); R.pset(rx - 1, ry - 1, H('#fff0a0')); }
  for (const bx of [24, 108]) { for (let y = 40; y < 98; y++) for (let x = bx - 6; x <= bx + 6; x++) if (!(y > 90 && Math.abs(x - bx) > 98 - y)) R.pset(x, y, rampa(RAM('#0e1e16', '#16301e', '#224430', '#305a40'), 1.6 + Math.sin(x * 0.9) * 0.6, x, y)); R.icono('corona', bx - 2, 56, H('#c8a040'), K, 1); }
  // la torre de la esquina que cierra el muro (x 124–146) con su cúpula
  sillares(122, 34, 146, 122, RAM('#5a3e28', '#7a5a3a', '#9a744a', '#b88e5e', '#d4a870'), 7, 12, (x, y) => 2 + (x > 138 ? -0.9 : 0.3), 1309);
  for (let y = 24; y <= 34; y++) for (let x = 120; x <= 148; x++) { const d = Math.hypot((x - 134) / 14, (y - 34) / 10); if (d <= 1) R.pset(x, y, rampa(RAM('#4a6a5a', '#5a8a6a', '#7aaa7a', '#a8d0a0'), 2.6 - (x - 120) * 0.06 + (d > 0.9 ? -0.8 : 0), x, y)); }
  for (const wy of [44, 72]) { R.rect(131, wy, 137, wy + 10, K); R.rect(132, wy + 1, 136, wy + 10, H('#e8b050')); }
  for (let y = 124; y < 180; y++) for (let x = 0; x < 320; x++) { const m = Math.min(1, Math.max(0, (x - 110) / 140)), v = 2.4 - (y - 124) * 0.004 + Math.sin(x * 0.2 + y * 0.9) * 0.25 + (hh(x >> 1, y, 1304) - 0.5) * 0.4;
    R.pset(x, y, m > di(x, y) ? rampa(RAM('#3a2a40', '#4e3650', '#664460', '#80546a', '#9a6674'), v, x, y) : rampa(RAM('#8a6440', '#aa7e50', '#c89a62', '#e0b47a', '#f0cc90'), v, x, y)); }
  const camino = (x0, y0, x1, y1, w0, w1) => { for (let i = 0; i <= 100; i++) { const u = i / 100, x = lerp(x0, x1, u), y = lerp(y0, y1, u), w = lerp(w0, w1, u); for (let s = -w; s <= w; s++) { const px = ri(x + s), py = ri(y); if (py > 123 && py < 180) R.pset(px, py, mez(R.pget(px, py), H('#5a3e2a'), 0.25 + (Math.abs(s) > w - 1 ? 0.15 : 0))); } } };
  camino(160, 179, 160, 150, 16, 10); camino(160, 150, 66, 124, 10, 5); camino(160, 150, 268, 124, 10, 4);
  for (let k = 0; k < 16; k++) { const u = k / 16, x = ri(lerp(262, 300, u)), y = ri(lerp(124, 118, u)); if (k % 2) R.pset(x, y, H('#2a1e30')); }
  // el mojón del cruce con dos flechas talladas
  R.poligono([[150, 150], [170, 150], [167, 130], [153, 130]], (px, py) => rampa(RAM('#5a4a3e', '#7a6656', '#9a8470', '#b8a28a'), 2.2 + (px < 160 ? 0.6 : -0.4) + (hh(px, py, 1305) - 0.5) * 0.5, px, py));
  R.linea(156, 136, 152, 139, K); R.linea(152, 139, 156, 142, K); R.linea(152, 139, 160, 139, K); R.linea(164, 140, 168, 143, K); R.linea(168, 143, 164, 146, K); R.linea(160, 143, 168, 143, K); };
const c13 = (t) => {
  capa('c13', c13fijo);
  titilan(t, 70, 16, 1306, H('#ffffff'), 200, 270);
  nubes(t, [0, 10, 130, 30], [H('#ffffff'), H('#e8e0d0'), H('#b8b0a8')], [[10, 20, 30, 2], [80, 26, 24, 3]]);
  for (let k = 0; k < 2; k++) pajaro(((t * 12 + k * 80) % 200) - 20, 22 + k * 6, t, H('#5a4a3a'), k);
  // Paul emperador en la escalinata, con dos guardias
  R.actor(PA.paulEmperador, 59, 112, t, { dir: 1, dedo: t > ⟨54.2⟩ && t < ⟨55.2⟩, sonrisa: t > ⟨54.2⟩ && t < ⟨55.4⟩ });
  for (const gx of [34, 84]) R.actor(PA.fremen, gx, 113, t, { dir: gx < 59 ? 1 : -1 });
  // Chani se va por la duna; en «desert» se alza la ola de arena
  const cw = ent(t, ⟨54.6⟩, ⟨57.6⟩), chx = ri(lerp(240, 292, cw)); R.actor(PA.chani, chx, ri(duna(chx + 7, 112, 4, 0.03, 0.07, 2.2)) + 1, t, { dir: 1, anda: cw > 0 && cw < 1 });
  const ow = ent(t, ⟨56.2⟩, ⟨57.6⟩); if (ow > 0) { R.halo(ri(lerp(320, 262, ow)), 110, 10 + ow * 8, RAM('#3a2a4a', '#8a5a6a', '#e8a080'), 0.5); olaArena(t, ri(lerp(330, 258, ow)), 116, ri(20 + ow * 40), 5 + ow * 9, -1, 1307); }
  // Atom en el cruce
  const izq = t > ⟨54.1⟩ && t < ⟨55.35⟩, der = t > ⟨55.4⟩ && t < ⟨56.7⟩, duda = t > ⟨56.7⟩;
  const a = AT.atom(R, 136, 176, t, { s: 2, dir: izq ? -1 : 1, pose: izq || der ? 'senala' : duda ? 'piensa' : 'quieto', cara: duda ? 'normal' : 'sonrisa', habla: HAB(t, ⟨53.5⟩, ⟨57.5⟩) });
  if (duda) icono('?', a.centro[0] - 3, a.centro[1] - 38, t, ⟨56.7⟩, H('#fff4c0'), 3);
  arenaVuela(t, [[124, 2, 0.02, 0.05, 1]], 12, H('#f0d8b0'), 1, 1308);
};

// ── C14 · EL ESTUDIO DE ATOM (estudio 'estudio' 'general'): Atom entra, saluda a la cámara junto al libro de las dos
// lunas; en «comments» se dibujan bocadillos de tiza en la pizarra («?», «!») y los señala; señala el libro; en
// «Part 3» la tiza escribe un «3» grande y Atom guiña un ojo ──
const piz14 = (t) => (R2, tt, r) => { const [x0, y0, x1, y1] = r;
  bocTiza(x0 + 8, y0 + 6, x0 + 34, y0 + 24, tramo(t, ⟨58.1⟩, ⟨58.5⟩), 1); if (t > ⟨58.5⟩) R.icono('?', x0 + 18, y0 + 11, TIZA, null, 1);
  bocTiza(x0 + 44, y0 + 12, x0 + 70, y0 + 30, tramo(t, ⟨59.2⟩, ⟨59.6⟩), 2); if (t > ⟨59.6⟩) R.icono('!', x0 + 56, y0 + 17, TIZA, null, 1);
  bocTiza(x0 + 12, y0 + 34, x0 + 38, y0 + 52, tramo(t, ⟨60.4⟩, ⟨60.8⟩), 3); if (t > ⟨60.8⟩) { R.disco(x0 + 21, y0 + 43, 3, TIZA); R.disco(x0 + 29, y0 + 41, 2, TIZAS); }
  if (t > ⟨62.4⟩) { const u = tramo(t, ⟨62.4⟩, ⟨62.9⟩); R.recorte([x0, y0, ri(x0 + 50 + u * 40), y1]); R.numero('3', x0 + 68, y0 + 56, { tam: 16, color: TIZA, contorno: false, sombra: false }); R.recorte([x0, y0, x1, y1]); } };
const c14 = (t) => {
  const g = T.estudio(R, t, { pizarra: piz14(t) });
  // el libro de las dos lunas, de pie sobre la mesa, con un atril
  R.linea(232, 134, 262, 134, H('#3a2414')); libro(236, 100, 24, 32, t, t > ⟨61.5⟩ && t < ⟨62.4⟩ ? 0.5 + Math.sin(t * 9) * 0.5 : 0.15);
  R.poligono([[252, 133], [262, 133], [258, 120]], H('#5a3a1e'));
  const w = ent(t, ⟨57.55⟩, ⟨58.3⟩), ax = ri(lerp(80, 200, w)), anda = w > 0 && w < 1;
  const piz = (t > ⟨58.3⟩ && t < ⟨59.9⟩) || (t > ⟨62.45⟩ && t < ⟨63.0⟩), lib = t > ⟨61.5⟩ && t < ⟨62.4⟩, salu = t > ⟨57.6⟩ && t < ⟨58.2⟩ || (t > ⟨60.0⟩ && t < ⟨60.6⟩);
  AT.atom(R, ax, 160, t, { s: 2, dir: piz ? -1 : 1, pose: anda && !salu ? 'camina' : piz || lib ? 'senala' : salu ? 'saluda' : 'quieto', cara: t > ⟨63.0⟩ ? 'guino' : 'sonrisa', habla: HAB(t, ⟨57.6⟩, ⟨63.0⟩) });
  T.estudioDelante(R, t, {});
};

const año = (t) => (t < ⟨8.3⟩ ? 2 : 2 + 10 * ease(tramo(t, ⟨8.3⟩, ⟨9.6⟩)));
const efectos = [[⟨0.3⟩, 'viento'], [⟨1.82⟩, 'palmada'], [⟨2.45⟩, 'brillo'],
  [⟨4.35⟩, 'tecleo'], [⟨4.9⟩, 'golpecito'], [⟨6.42⟩, 'papel'], [⟨7.6⟩, 'campana'],
  [⟨8.3⟩, 'whoosh'], [⟨9.7⟩, 'pasos'], [⟨10.3⟩, 'toc'], [⟨11.4⟩, 'brillo'],
  [⟨14.06⟩, 'publico'], [⟨14.4⟩, 'jet'],
  [⟨18.0⟩, 'pasos'], [⟨18.4⟩, 'whoosh'],
  [⟨22.7⟩, 'golpecito'], [⟨24.15⟩, 'golpecito'], [⟨24.25⟩, 'interruptor'],
  [⟨27.35⟩, 'whoosh'], [⟨28.42⟩, 'cerrojo'],
  [⟨32.4⟩, 'pop'], [⟨33.3⟩, 'coche'],
  [⟨37.73⟩, 'aviso'], [⟨38.5⟩, 'brillo'],
  [⟨40.5⟩, 'pasos'], [⟨42.3⟩, 'pop'],
  [⟨44.0⟩, 'maquina'], [⟨44.95⟩, 'tic'], [⟨45.5⟩, 'pasos'], [⟨47.4⟩, 'zumbido'],
  [⟨49.6⟩, 'pasos'], [⟨51.1⟩, 'brillo'],
  [⟨54.3⟩, 'campana'], [⟨56.35⟩, 'avalancha'], [⟨56.75⟩, 'pop'],
  [⟨58.15⟩, 'lapiz'], [⟨59.25⟩, 'lapiz'], [⟨62.45⟩, 'lapiz']];
T.rodar(E, R, [[0, c1], [⟨4.20⟩, c2], [⟨8.18⟩, c3], [⟨13.40⟩, c4], [⟨17.78⟩, c5], [⟨22.50⟩, c6], [⟨27.00⟩, c7],
  [en('advertencia', 0), c8], [⟨36.09⟩, c9], [⟨40.31⟩, c10], [⟨43.87⟩, c11], [en('comentarios', 0), c12], [⟨53.45⟩, c13], [⟨57.59⟩, c14]], { efectos, año });
'''

E['dr-cierre'] = ('Lo que viene', '''// DR-CIERRE (frases 28–30), sin cartela; la barra del año salta de 2 a 12 (el tramo «corona») en «years have passed».
// Catorce planos; cortan en la palabra de la voz inglesa:
// 1. el amanecer después de la Parte Dos: Atom cierra la claqueta del «3» en «3» y señala la ciudadela en «picks up»;
// 2. «Dune Messiah»: el escritorio de 1969: la mano empuja el libro del «2»; el calendario pasa a 1969; teclea la máquina;
// 3. «where years have passed»: el salón del trono: pasan los días, Paul emperador entre dos fedaykin con lanza; dos
//    Fremen lo aclaman en «rules» (los guardias golpean el suelo con la lanza);
//    una galaxia en el nicho en «galaxy»; se queda solo;
// 4. «The freemen»: la plaza: la multitud alza los brazos y despegan las naves en «conquered»; dos encapuchados
//    cuchichean en «conspire»;
// 5. «among them»: el pasillo de noche: la sombra en el muro cambia de cara en «shapeshifter»; en «won't tell you more»
//    el dedo en los labios;
// 6. «because»: el rincón de las cintas: Atom mete la cinta del «44» y la tele cuenta la historia de Paul entera;
// 7. «but save it»: el teatrillo: cae el telón verde y Atom le echa un candado en «movie»;
// 8. «So walk into the theater»: el cine de noche: al de la sudadera le sale el aviso en «idea» y le late en «repeating»;
// 9. «that he wrote Dune»: Atom pega el triángulo de aviso sobre el retrato sonriente de Paul en «warning»;
// 10. «The kind people follow»: la fila que da vueltas a un pilar siguiendo al abanderado; «?» en «where»;
// 11. «the second movie ends»: la cabina de proyección: se acaba la bobina en «ends» y el proyeccionista corre a pararla;
//     la imagen se tiñe de rojo con el aviso en «warning» y él se acerca a la ventanilla a mirar;
// 12. «And you»: el espejo en la arena: el reflejo de Atom se vuelve Chani en «Chani's place»;
// 13. «would you have stayed»: el cruce: Paul a la izquierda en «Paul's side», Chani y el gusano a la derecha en
//     «desert»; «?»;
// 14. «Tell me in the comments»: el estudio: bocadillos de tiza, el libro de las dos lunas y el «3» en «Part 3».''',
                     _hornea('dr-cierre', COMUN + MIS + MIO + C1A3 + C4A7 + C8A11 + C12A14))
