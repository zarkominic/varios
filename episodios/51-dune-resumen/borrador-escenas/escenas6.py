# Borrador de las escenas del grupo S6 del ep51 (Dune, resumen): dr-sur y dr-duelo.
# Formato del 11: E[id] = (título, comentario de cabecera, cuerpo). Los instantes se escriben en segundos de la escena
# con la marca ⟨s⟩ y se pasan aquí a en('marca', fracción) con las marcas reales de la voz (marcas-ep51.json).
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

# ── lo propio del grupo S6: gente, siluetas, tumbados, multitudes, rocas, naves, cuencos, olas de arena, marcos ──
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
// puno: los puños grandes (brazos de 2 px que bombean arriba y abajo y un puño cuadrado con su filo de luz)
const multitud = (t, x0, x1, y, n, sem, col, rim, brazos = 0, esc = 1, ojos = null, va = 0, puno = 0) => {
  for (let k = 0; k < n; k++) { const x = ri(x0 + (k + hh(k, 1, sem) * 0.8) * (x1 - x0) / n + va * (0.7 + hh(k, 6, sem) * 0.6)), alto = ri((10 + hh(k, 2, sem) * 4) * esc), bob = Math.sin(t * 3 + k * 1.7) > 0.7 ? 1 : 0, by = y - bob - ri(hh(k, 5, sem) * 2);
    const w = Math.max(2, ri(3 * esc)), hr = Math.max(2, ri(2.6 * esc)), hy = by - alto + hr;
    R.poligono([[x - w - 1, by + 1], [x + w + 1, by + 1], [x + w, hy + hr], [x - w, hy + hr]], col); R.disco(x, hy, hr, col);
    if (rim) { R.pset(x - 1, hy - hr, rim); R.pset(x, hy - hr, rim); R.pset(x - w, hy + hr + 1, rim); }
    if (puno && brazos > hh(k, 3, sem)) { const fr = rim ?? mez(col, H('#c07a3a'), 0.5), ps = Math.max(2, ri(puno * esc)), dos = hh(k, 7, sem) > 0.35;
      for (const d of dos ? [-1, 1] : [hh(k, 8, sem) > 0.5 ? 1 : -1]) { const fase = Math.sin(t * 8 + k * 2.1 + (d > 0 ? 1.4 : 0)), ar = ri((fase + 1) * 1.6 * esc), sx = x + d * w, fx = x + d * (w + ri(2 * esc)), fy = hy - hr - ri(3 * esc) - ar;
        R.linea(sx, hy + hr + 1, fx, fy + ps, col); R.linea(sx - d, hy + hr + 1, fx - d, fy + ps, col); R.linea(sx + d, hy + hr + 2, fx, fy + ps + 1, col);
        R.rect(fx - (ps >> 1), fy, fx - (ps >> 1) + ps - 1, fy + ps - 1, col); R.linea(fx - (ps >> 1), fy - 1, fx - (ps >> 1) + ps - 1, fy - 1, fr); R.pset(fx - (ps >> 1) - (d < 0 ? 1 : 0) + (d > 0 ? ps : 0), fy, fr); } }
    else if (brazos > hh(k, 3, sem)) { const ar = Math.sin(t * 7 + k * 2.1) > 0 ? 1 : 0, a2 = Math.sin(t * 7 + k * 2.1 + 1.6) > 0 ? 1 : 0;
      R.linea(x - w, hy + hr + 1, x - w - 2, hy - hr - 1 - ar, col); R.linea(x + w, hy + hr + 1, x + w + 2, hy - hr - 1 - a2, col); R.disco(x - w - 2, hy - hr - 2 - ar, 1, col); R.disco(x + w + 2, hy - hr - 2 - a2, 1, col);
      if (rim) { R.pset(x - w - 2, hy - hr - 3 - ar, rim); R.pset(x + w + 2, hy - hr - 3 - a2, rim); } }
    if (ojos && hh(k, 4, sem) > 0.35 && Math.sin(t * 1.3 + k) > -0.8) { R.pset(x - 1, hy, ojos); R.pset(x + 1, hy, ojos); } } };
// roca tramada (estratos, grano y grietas) dentro de una región (dentro(x, y) true); luz(x, y) suma
const rocaT = (x0, y0, x1, y1, ram, luz, sem = 1, dentro = null, estrato = 0.45) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (dentro && !dentro(x, y)) continue;
  let v = (luz ? luz(x, y) : 2) + (hh(x >> 2, y >> 1, sem) - 0.5) * 0.8 + (hh(x, y, sem + 1) - 0.5) * 0.35; const es = Math.sin(y * estrato + Math.sin(x * 0.05 + sem) * 2.4 + hh(x >> 4, 0, sem) * 2);
  if (es > 0.93) v -= 1.1; else if (es > 0.78) v += 0.45; if (hh(x >> 1, y >> 3, sem + 5) < 0.025) v -= 1.2; R.pset(x, y, rampa(ram, v, x, y)); } };
// grietas: un paseo al azar que baja desde (x, y)
const grieta = (x, y, n, c, sem = 1) => { let cx = x, cy = y; for (let k = 0; k < n; k++) { R.pset(ri(cx), ri(cy), c); cx += (hh(k, 1, sem) - 0.5) * 2.2; cy += 1; if (hh(k, 2, sem) < 0.12) R.pset(ri(cx) + 1, ri(cy), c); } };
// una nave de las Grandes Casas (proa a la izquierda con dir 1): casco con planchas, torre, ventanillas y motor; ram: la
// paleta del casco (NAVEL, la de las naves que alumbra la luna)
const NAVE = RAM('#14141e', '#262634', '#3a3a4e', '#56566e', '#7a7a92'), NAVEL = RAM('#262a44', '#3e4466', '#5e668e', '#8a92b8', '#c4cae8');
const nave = (x, y, s, luz, t, k = 0, roja = 0, motor = 0, dir = 1, ram = NAVE) => { const L = 44 * s, Hh = 8 * s, X = (i) => ri(x + dir * i);
  R.poligono([[X(-L / 2), ri(y)], [X(-L / 2 + 8 * s), ri(y - Hh / 2)], [X(L / 2 - 4 * s), ri(y - Hh / 2 - 2 * s)], [X(L / 2), ri(y - Hh / 2)], [X(L / 2), ri(y + Hh / 2 + s)], [X(-L / 2 + 8 * s), ri(y + Hh / 2)]],
    (px, py) => rampa(ram, 3.2 - (py - (y - Hh / 2 - 2 * s)) / (Hh + 3 * s) * 3 + (hh(px >> 2, py >> 1, 40 + k) - 0.5) * 0.4 - (((px - x) * dir + 999) % (9 * s) < 1 ? 0.9 : 0), px, py));
  R.poligono([[X(L / 8), ri(y - Hh / 2 - s)], [X(L / 8 + 4 * s), ri(y - Hh / 2 - 5 * s)], [X(L / 4 + 4 * s), ri(y - Hh / 2 - 5 * s)], [X(L / 4 + 6 * s), ri(y - Hh / 2 - 2 * s)]], ram[2]);
  R.linea(X(L / 8 + 4 * s), ri(y - Hh / 2 - 5 * s), X(L / 4 + 4 * s), ri(y - Hh / 2 - 5 * s), ram[4]); R.linea(X(-L / 2 + 8 * s), ri(y - Hh / 2), X(L / 2 - 4 * s), ri(y - Hh / 2 - 2 * s), ram[4]);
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

# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# DR-SUR · planos 1–6 (frase «sur»)
# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
SUR1 = r'''
// ── S1 · el desierto al ocaso (planeta desierto general): Paul y Chani por la cresta; en «South» late al sur (a la
// derecha) un resplandor rojo con estandartes diminutos; Paul se asusta, se da la vuelta y se aleja; Chani lo sigue ──
const s1 = (t) => {
  const o = { encuadre: 'desierto', hora: 'ocaso' };
  T.planeta(R, t, o);
  // el sur: un resplandor rojo que late en el horizonte de la derecha, con un espejismo de estandartes
  const late = ent(t, ⟨2.4⟩, ⟨3.4⟩) * (0.8 + 0.2 * Math.sin(t * 6));
  if (late > 0) { for (let y = 70; y < 104; y++) for (let x = 214; x < 320; x++) { const d = Math.hypot((x - 286) / 66, (y - 96) / 18); if (d < 1 && (1 - d) * late * 1.4 > di(x, y) * 0.7) tin(x, y, d < 0.45 ? H('#ff6a3a') : H('#d8302a'), 0.6); }
    for (let k = 0; k < 7; k++) { const x = 236 + k * 11 + ri(Math.sin(t * 2 + k) * 1), y = 93 - (k % 2), a = ent(t, ⟨3.3⟩ + k * 0.05, ⟨3.6⟩ + k * 0.05); if (a <= 0) continue; R.linea(x, y, x, y - ri(7 * a), H('#3a1010')); if (a > 0.6) R.poligono([[x + 1, y - 7], [x + 5 + ri(Math.sin(t * 8 + k)), y - 6], [x + 1, y - 4]], k % 2 ? H('#5a1414') : H('#1a0a0a')); } }
  // un halcón que planea y cruza
  pajaro(ri(-10 + t * 34), ri(62 + Math.sin(t * 1.3) * 4), t, H('#3a2030'), 1);
  // Paul llega por la cresta, se para, mira al sur, se asusta y se vuelve
  const w = ent(t, 0, ⟨1.95⟩), vuelve = t > ⟨3.7⟩, wv = ent(t, ⟨3.75⟩, ⟨4.9⟩), px = ri(lerp(-16, 132, w) - wv * 40);
  const cw = ent(t, ⟨0.35⟩, ⟨2.35⟩), cv = ent(t, ⟨3.95⟩, ⟨5.0⟩), cx = ri(lerp(-40, 104, cw) - cv * 30);
  R.actor(PA.chani, cx, 150, t, { dir: t > ⟨3.95⟩ ? -1 : 1, anda: (cw > 0 && cw < 1) || (cv > 0 && cv < 1), dedo: t > ⟨2.7⟩ && t < ⟨3.4⟩, sorpresa: t > ⟨3.75⟩ && t < ⟨4.1⟩, habla: habla(t, ⟨2.4⟩, ⟨2.9⟩) });
  R.actor(PA.paul, px, 150, t, { dir: vuelve ? -1 : 1, anda: (w > 0 && w < 1) || (wv > 0 && wv < 1), sorpresa: t > ⟨3.3⟩ && t < ⟨3.7⟩, enfado: vuelve, triste: t > ⟨2.0⟩ && t < ⟨3.3⟩ });
  T.planetaDelante(R, t, o);
};
// ── S2 · la repisa de roca de noche (planeta desierto roca): Paul mira al sur; en «looks into the future» se le
// encienden los ojos y en el cielo se abre una visión redonda: un cielo rojo y filas de figuras con estandartes que
// marchan; se cierra, Paul se da la vuelta, y en «the same thing» vuelve a abrirse igual; se cubre con los brazos ──
const vision = (t, cx, cy, r, u) => { const dentro = (x, y) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r; R.recorte([cx - r, cy - r, cx + r, cy + r]);
  const hz = cy + r * 0.12;
  for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) { if (!dentro(x, y)) continue;
    R.pset(x, y, y < hz ? rampa(RAM('#3a0e14', '#6a1a1a', '#a8321e', '#e0602a', '#f8a040'), (y - (cy - r)) / (hz - cy + r) * 4 + (hh(x >> 2, y >> 1, 77) - 0.5) * 0.6, x, y)
      : rampa(RAM('#1a0a0a', '#2e1410', '#4a2016', '#6a301c'), 2.4 - (y - hz) * 0.07 + (hh(x, y, 78) - 0.5) * 0.6, x, y)); }
  for (let k = 0; k < 5; k++) { const x = ri(cx - r + ((k * 17 + t * 9) % (2 * r))), y = ri(cy - r * 0.5 + k * 3); if (dentro(x, y)) { R.linea(x - 3, y, x + 3, y, H('#f8c070')); } }
  for (let fila = 0; fila < 5; fila++) { const fy = ri(hz + 4 + fila * 5), n = 9 + fila * 4, v = 5 + fila * 2;
    for (let k = 0; k < n; k++) { const x = ri(cx - r + ((k * (2 * r / n) + t * v) % (2 * r))); if (!dentro(x, fy)) continue; R.pset(x, fy, K); R.pset(x, fy - 1, K); R.pset(x + 1, fy - 1, K); R.pset(x, fy - 2, H('#3a2420'));
      if (k % 3 === 0 && dentro(x, fy - 8)) { R.linea(x + 1, fy - 2, x + 1, fy - 8, H('#2a1a14')); R.poligono([[x + 2, fy - 8], [x + 6 + ri(Math.sin(t * 9 + k)), fy - 7], [x + 2, fy - 5]], k % 2 ? H('#2a7a3a') : H('#101014')); } } }
  R.recorte(null);
  for (let q = 0; q < 6.28; q += 0.03) { const rr = r + Math.sin(q * 7 + t * 6) * 0.8; tin(cx + Math.cos(q) * rr, cy + Math.sin(q) * rr, H('#dff0ff'), 0.9 * u); tin(cx + Math.cos(q) * (rr + 1.5), cy + Math.sin(q) * (rr + 1.5), H('#5a8ae8'), 0.55 * u); tin(cx + Math.cos(q) * (rr + 3), cy + Math.sin(q) * (rr + 3), H('#2a4a9a'), 0.3 * u); } };
const s2 = (t) => {
  const o = { encuadre: 'desierto', camara: 'roca', hora: 'noche' };
  T.planeta(R, t, o);
  const v1 = ent(t, ⟨5.3⟩, ⟨5.85⟩) * (1 - ent(t, ⟨6.6⟩, ⟨6.95⟩)), v2 = ent(t, ⟨7.55⟩, ⟨8.0⟩), v = Math.max(v1, v2);
  if (v > 0.03) vision(t, 200, 120, ri(32 * v), v);
  // el ratón del desierto que salta por la repisa
  const ru = tramo(t, ⟨4.5⟩, ⟨7.2⟩); if (ru > 0 && ru < 1) { const rx = ri(lerp(40, 70, ru)), ry = 130 - ri(Math.abs(Math.sin(ru * 18)) * 3); R.rect(rx, ry - 2, rx + 2, ry, H('#a87a4a')); R.pset(rx + 3, ry - 2, H('#c8986a')); R.pset(rx - 1, ry - 3, H('#8a5a34')); R.pset(rx + 2, ry - 3, K); }
  const vuelto = t > ⟨6.7⟩ && t < ⟨7.6⟩, cubre = t > ⟨8.0⟩;
  const p = R.actor(PA.paul, 100, 131, t, { dir: vuelto ? -1 : 1, sorpresa: (t > ⟨5.8⟩ && t < ⟨6.5⟩) || (t > ⟨7.7⟩ && t < ⟨8.0⟩), triste: vuelto, brazos: cubre });
  if (v > 0.1) { const [hx, hy] = cabeza(100, 131, vuelto ? -1 : 1); AT.anillo(R, hx, hy, 9 + ri(v * 3), 4, t, v); R.pset(hx - 2, hy, AZ[3]); R.pset(hx + 2, hy, AZ[3]); }
  T.planetaDelante(R, t, o);
};
// ── S3 · el mapa de las estrellas (fondo local): desde Arrakis (naranja, abajo a la izquierda) una ola de líneas de luz
// verde y oro cruza de estrella en estrella y planta un estandarte en cada una («crossing the stars»); en «billions
// of dead» las luces de esos mundos se apagan a gris, sin nada más; Paul, en la peña de delante, mira y se vuelve ──
const SIS = [[62, 128, 6, '#e8a040'], [96, 108, 3, '#8ac8e8'], [120, 140, 4, '#a8e0a0'], [134, 94, 3, '#e8e0c8'], [152, 122, 5, '#6a9ae8'], [174, 78, 3, '#e8c8a0'], [190, 108, 4, '#a8d8e8'],
  [208, 142, 3, '#e8a8c8'], [218, 66, 4, '#c8e8a0'], [238, 98, 5, '#8aa8e8'], [254, 132, 3, '#e8e8a0'], [262, 64, 3, '#a8c8e8'], [286, 104, 4, '#e8b8a0'], [300, 146, 3, '#c8a8e8'], [240, 160, 3, '#a8e8d8'],
  [176, 156, 3, '#e8d8a8'], [104, 66, 3, '#d8c8f0'], [70, 52, 3, '#f0d0a8'], [300, 70, 3, '#a8e8c8'], [150, 50, 3, '#e8c8e8']];
const SISP = (() => { const n = SIS.length, d = SIS.map((s) => Math.hypot(s[0] - 62, s[1] - 128)), ord = [...Array(n).keys()].sort((a, b) => d[a] - d[b]), par = new Array(n).fill(0);
  for (let i = 1; i < n; i++) { const k = ord[i]; let best = ord[0], bd = 1e9; for (let j = 0; j < i; j++) { const q = ord[j], dd = Math.hypot(SIS[k][0] - SIS[q][0], SIS[k][1] - SIS[q][1]); if (dd < bd) { bd = dd; best = q; } } par[k] = best; }
  return { d, ord, par, max: Math.max(...d) }; })();
const s3fijo = () => { cieloT(0, 180, RAM('#03030a', '#070818', '#0c0e26', '#141634', '#1e1c44'), [180, 100, 200, 0.9]);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const b = Math.abs((y - 30) - (x - 20) * 0.42) / 26, n = hh(x >> 1, y >> 1, 90); if (b < 1 && n > 0.35 + b * 0.6) tin(x, y, n > 0.9 ? H('#d8c8f8') : H('#5a4a8a'), 0.35 * (1 - b));
    const nb = Math.hypot((x - 200) / 70, (y - 120) / 30); if (nb < 1 && hh(x >> 2, y >> 2, 91) > 0.3 + nb * 0.5) tin(x, y, H('#7a2a6a'), 0.25 * (1 - nb)); }
  estrellasF(180, 260, 31, [H('#5a5a7a'), H('#c8c8e8')]);
  for (let x = 0; x < 110; x++) { const top = ri(150 + Math.sin(x * 0.08) * 4 + x * 0.12 + hh(x >> 2, 0, 92) * 3); for (let y = top; y < 180; y++) R.pset(x, y, rampa(RAM('#06060c', '#0e0e1a', '#1a1a2c', '#2a2a44'), (y === top ? 3 : 1.2) - (y - top) * 0.03 + (hh(x, y, 93) - 0.5) * 0.6, x, y)); } };
const s3 = (t) => {
  capa('s3', s3fijo);
  titilan(t, 176, 50, 32, H('#ffffff'));
  const T0 = ⟨9.6⟩, T1 = ⟨10.9⟩, muere = ⟨11.15⟩;
  SIS.forEach((s, k) => { const [x, y, r] = s, tk = k === 0 ? 0 : T0 + (SISP.d[k] / SISP.max) * (T1 - T0), llega = tramo(t, tk, tk + 0.3), apag = k === 0 ? 0 : ent(t, muere + (SISP.d[k] / SISP.max) * 0.7, muere + 0.4 + (SISP.d[k] / SISP.max) * 0.7);
    if (k > 0 && llega > 0) { const [px, py] = SIS[SISP.par[k]], ex = lerp(px, x, llega), ey = lerp(py, y, llega); R.linea(px, py, ri(ex), ri(ey), mez(H('#9ae07a'), H('#4a5a4a'), apag * 0.6)); if (llega < 1) R.disco(ri(ex), ri(ey), 1, H('#ffffc0')); }
    const col = mez(H(s[3]), H('#3a3a46'), apag * 0.85);
    R.halo(x, y, r + 5, [H('#0c0e26'), H('#1e2240'), mez(col, H('#0c0e26'), 0.5)], 0.9 - apag * 0.6); R.disco(x, y, r, col); R.disco(x - ri(r * 0.35), y - ri(r * 0.35), Math.max(1, ri(r * 0.4)), mez(col, H('#ffffff'), 0.5 - apag * 0.4));
    for (let q = 0; q < 6.28; q += 0.35) if (Math.sin(q * 3 + t + k) > 0) tin(x + Math.cos(q) * (r + 3), y + Math.sin(q) * (r + 3) * 0.35, H('#8a8ab0'), 0.45);
    if (k > 0 && llega >= 1) { const fx = x + r - 1, fy = y - r; R.linea(fx, fy, fx, fy - 6, H('#c8c0a0')); R.poligono([[fx + 1, fy - 6], [fx + 5 + ri(Math.sin(t * 8 + k)), fy - 5], [fx + 1, fy - 3]], mez(H('#3a9a4a'), H('#4a4a50'), apag * 0.7)); if (t < tk + 0.55) AT.anillo(R, x, y, r + 6, r + 3, t, tramo(t, tk + 0.25, tk + 0.55)); }
    if (apag > 0 && apag < 1) for (let j = 0; j < 4; j++) tin(x + Math.sin(j * 2 + t) * r, y - r - apag * 8 - j * 2, H('#6a6a7a'), 0.5 * (1 - apag)); });
  R.disco(62, 128, 7, H('#ffd080')); R.disco(62, 128, 6, H('#e8a040')); R.disco(60, 126, 2, H('#fff0c0'));
  // Paul en la peña de delante: da un paso, mira; en «dead» baja la cabeza y se vuelve
  const pw = ent(t, ⟨8.9⟩, ⟨9.7⟩), vuelve = t > ⟨11.7⟩;
  R.actor(PA.paul, ri(lerp(22, 38, pw)), 158, t, { dir: vuelve ? -1 : 1, anda: pw > 0 && pw < 1, sorpresa: t > ⟨10.0⟩ && t < ⟨10.8⟩, triste: t > ⟨11.1⟩ });
};
'''
SUR2 = r'''
// ── S4 · el sietch arrasado, de lejos (fondo local, al ocaso): la meseta de roca a la izquierda con sus bocas; en
// «destroy» destellos en las bocas y tres columnas de humo que suben y se tuercen; los ornitópteros negros se van;
// en la cresta de delante Paul, Chani, Stilgar y un Fremen miran (sin cuerpos, todo de lejos); en «goes South» Paul
// se da la vuelta y echa a andar a la derecha, y Chani lo sigue ──
const DLEJ = RAM('#6a4a5a', '#8a5a5a', '#a86a5a', '#c08060'), DMED = RAM('#7a4a36', '#9a6240', '#bc7e4c', '#d89a5c', '#eab474'), DCER = RAM('#6a4028', '#8a5634', '#ac7242', '#c88c52', '#e0aa6a', '#f0c488');
const ROCM = RAM('#2a1a1e', '#3e2626', '#56342e', '#704634', '#8a5a3e', '#a8744a');
const mesaTop = (x) => 60 + Math.sin(x * 0.09) * 3 + Math.sin(x * 0.23 + 1) * 2 + (x > 140 ? (x - 140) * 0.9 : 0) + hh(x >> 3, 0, 60) * 3;
const BOCAS = [[34, 104], [74, 96], [112, 106], [150, 110]];
const s4fijo = () => {
  cieloT(0, 112, RAM('#1e1430', '#3a1e3e', '#62284a', '#94364a', '#c85640', '#e88a46', '#f6b862'), [262, 104, 120, 1.4]);
  R.disco(262, 104, 10, H('#ffe8b0')); R.disco(262, 104, 8, H('#fff4d8'));
  dunasF([[108, 2, 0.02, 0.05, 0.6, DLEJ, false], [120, 4, 0.025, 0.06, 2.0, DMED, true]], -1);
  rocaT(0, 50, 190, 124, ROCM, (x, y) => 2.4 + (x > 100 ? (x - 100) * 0.015 : 0) - (y - 60) * 0.012 + (Math.sin(x * 0.4) > 0.7 ? 0.6 : 0), 61, (x, y) => y >= mesaTop(x) && y <= 124 - (x > 150 ? (x - 150) * 0.2 : 0));
  for (let x = 0; x < 190; x++) { const y = ri(mesaTop(x)); if (y < 124) { R.pset(x, y, H('#d8905a')); R.pset(x, y + 1, H('#b0744a')); } }
  for (let k = 0; k < 9; k++) grieta(8 + k * 20, ri(mesaTop(8 + k * 20)) + 3, 30, H('#24161a'), 62 + k);
  for (const [bx, by] of BOCAS) { R.poligono([[bx - 6, by + 8], [bx - 6, by], [bx - 3, by - 5], [bx + 3, by - 5], [bx + 6, by], [bx + 6, by + 8]], H('#140c10')); R.linea(bx - 7, by + 9, bx + 7, by + 9, H('#a8744a')); }
  R.linea(30, 114, 70, 106, H('#7a5a42')); R.linea(80, 106, 108, 116, H('#7a5a42'));
  dunasF([[150, 6, 0.012, 0.031, 1.0, DCER, true]], -1);
  for (let k = 0; k < 16; k++) { const x = 20 + k * 11, y = 168 + ri(Math.sin(k * 0.8) * 3); R.pset(x, y, H('#8a5634')); R.pset(x + 1, y, H('#8a5634')); R.pset(x + 5, y + 2, H('#8a5634')); }
  for (let k = 0; k < 9; k++) { const x = ri(hh(k, 1, 63) * 180 + 6), y = ri(160 + hh(k, 2, 63) * 18); R.disco(x, y, 1 + ri(hh(k, 3, 63) * 2), H('#5a3a2a')); R.pset(x - 1, y - 1, H('#d0a070')); }
  for (let k = 0; k < 7; k++) R.linea(150, 174, 150 + ri(Math.cos(k * 0.5 + 0.3) * 8) - 4, 174 - ri(Math.sin(k * 0.5 + 0.3) * 7), H('#6a5030'));
};
const humo = (t, x, y, t0, sem) => { if (t < t0) return; for (let k = 0; k < 20; k++) { const age = t - t0 - k * 0.2; if (age < 0) continue; const a = Math.min(age, 6), px = x + a * 7 + Math.sin(a * 1.3 + sem) * 3, py = y - a * 10, r = 3 + a * 2.6;
    const c = mez(H('#140e12'), H('#5a4a50'), Math.min(1, a / 4)); for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r && hh(ri(px + i), ri(py + j), sem) > 0.25 + (i * i + j * j) / (r * r) * 0.5) tin(px + i, py + j, c, 0.75); } };
const s4 = (t) => {
  capa('s4', s4fijo);
  nubes(t, [0, 0, 319, 70], [H('#f0a070'), H('#c06a5a'), H('#7a3a4a')], [[0, 34, 46, 3], [160, 52, 30, 5], [260, 24, 38, 2]]);
  velos(t, 70, 96, H('#e8a060'), 0.6, 5, 2);
  const D = ⟨13.42⟩;
  BOCAS.forEach(([bx, by], k) => { const f = pop(t, D + k * 0.12, 0.5); if (f > 0) { R.halo(bx, by, 10 + f * 8, RAM('#5a2a1a', '#c8602a', '#ffc060', '#fff4c0'), 1.4 * f); } if (t > D + k * 0.12) { R.pset(bx - 2, by + 3, H('#e8602a')); if (Math.sin(t * 9 + k) > 0) R.pset(bx + 1, by + 4, H('#ffa040')); } });
  humo(t, 78, 66, D + 0.1, 1); humo(t, 120, 68, D + 0.3, 2); humo(t, 36, 70, D + 0.5, 3);
  // los ornitópteros negros que se van por la derecha
  for (let k = 0; k < 3; k++) { const u = tramo(t, ⟨12.4⟩ + k * 0.4, ⟨16.4⟩ + k * 0.4), x = ri(lerp(70 + k * 30, 340, u)), y = ri(lerp(80 - k * 8, 40 + k * 6, u) + Math.sin(t * 3 + k) * 2); if (u <= 0 || u >= 1) continue;
    R.rect(x - 4, y, x + 3, y + 1, H('#14101a')); R.pset(x + 4, y + 1, H('#14101a')); const a = Math.sin(t * 30 + k) > 0; R.linea(x - 3, y - (a ? 3 : 0), x + 2, y - (a ? 3 : 0), H('#3a3040')); R.linea(x - 3, y + (a ? 0 : 3), x + 2, y + (a ? 0 : 3), H('#3a3040')); }
  // la cresta de delante con el grupo que mira
  const vuelve = t > ⟨15.55⟩, pw = ent(t, ⟨15.7⟩, ⟨17.0⟩), cw = ent(t, ⟨16.05⟩, ⟨17.2⟩), sor = t > ⟨13.5⟩ && t < ⟨14.3⟩;
  R.actor(DR.stilgarDR, 248, 160, t, { dir: -1, sorpresa: sor, enfado: t > ⟨14.3⟩, dedo: t > ⟨14.4⟩ && t < ⟨15.2⟩ });
  R.actor(PA.fremen, 270, 162, t, { dir: -1, brazos: t > ⟨13.6⟩ && t < ⟨14.4⟩, triste: t > ⟨14.4⟩ });
  R.actor(PA.chani, ri(226 + cw * 60), 160, t, { dir: t > ⟨16.0⟩ ? 1 : -1, anda: cw > 0 && cw < 1, sorpresa: sor, triste: t > ⟨14.3⟩ && t < ⟨16.0⟩ });
  R.actor(PA.paul, ri(200 + pw * 80), 159, t, { dir: vuelve ? 1 : -1, anda: pw > 0 && pw < 1, sorpresa: sor, enfado: vuelve });
  arenaVuela(t, [[160, 3, 0.012, 0.031, 1.0]], 14, H('#f4d0a0'), 1, 7);
};
// ── S5 · el pasillo del sietch del sur ante la puerta del cuarto (sietch cuarto puerta), de noche: la sayyadina le da
// el cuenco del Agua de Vida (azul, brilla); en «drinks» Paul se lo lleva a la boca; se tambalea y en «falls» cae al
// suelo; el cuenco rueda y el agua azul se derrama; la sayyadina se asusta y Stilgar llega corriendo por la boca ──
const s5 = (t) => {
  const o = { encuadre: 'cuarto', camara: 'puerta' };
  T.sietch(R, t, o);
  const coge = t > ⟨17.0⟩, bebe = ent(t, ⟨17.2⟩, ⟨17.65⟩) * (1 - ent(t, ⟨18.25⟩, ⟨18.5⟩)), cae = t > ⟨18.8⟩, tamb = t > ⟨18.4⟩ && !cae;
  // la luz azul del agua en las paredes
  if (!cae || t < ⟨20.5⟩) R.halo(150, 132, 40 + bebe * 16, RAM('#10142a', '#16204a', '#1e2e6a'), 0.5 + bebe * 0.5);
  const m = R.actor(PA.fremenMujer, 164, 150, t, { dir: -1, sostiene: !coge ? [151, 136] : undefined, sorpresa: cae && t < ⟨20.0⟩, brazos: cae && t > ⟨19.0⟩ && t < ⟨19.7⟩, habla: !coge ? habla(t) : 0 });
  if (!coge) cuenco(m.mano[0] - 1, m.mano[1], t, 0.8);
  if (!cae) { const sw = tamb ? ri(Math.sin(t * 16) * 1.5) : 0, p = R.actor(PA.paul, 124 + sw, 150, t, { dir: 1, sostiene: coge ? [ri(lerp(141, 136, bebe)), ri(lerp(137, 130, bebe))] : undefined, sorpresa: tamb, triste: t > ⟨17.7⟩ && !tamb });
    if (coge) cuenco(p.mano[0] + 1, p.mano[1], t, 0.8 + bebe * 0.4, 1 - ent(t, ⟨17.4⟩, ⟨17.9⟩));
    if (bebe > 0.6) { const [hx, hy] = cabeza(124, 150, 1); AT.anillo(R, hx, hy, 9, 4, t, bebe); } }
  else {
    tumbado(PA.paul, 106, 130, t, {});
    const f = tramo(t, ⟨18.8⟩, ⟨19.6⟩); for (let k = 0; k < 10; k++) { const u = f; if (u > 0 && u < 1) tin(112 + k * 3 + Math.sin(k) * 2, 148 - u * 6 - hh(k, 1, 70) * 4, H('#8a7a6a'), 0.6 * (1 - u)); }
    // el cuenco rueda y el agua azul se derrama por el suelo
    const ru = ent(t, ⟨18.8⟩, ⟨19.5⟩), bx = ri(lerp(142, 156, ru)), ch = ent(t, ⟨18.9⟩, ⟨20.2⟩);
    for (let y = 146; y < 153; y++) for (let x = 132; x < 172; x++) { const d = Math.hypot((x - 150) / (6 + ch * 16), (y - 150) / (1.5 + ch * 2)); if (d < 1) R.pset(x, y, d > 0.8 ? AZ[1] : (hh(x, y, ri(t * 6)) > 0.85 ? AZ[3] : AZ[2])); }
    R.halo(150, 149, 12 + ch * 10, AZH, 0.7); cuenco(bx, 149, t, 0.4, 0);
    for (let k = 0; k < 6; k++) { const u = (t * 0.6 + k / 6) % 1; tin(112 + k * 5, 140 - u * 16, AZ[3], 0.8 * (1 - u)); }
    const sw = ent(t, ⟨19.4⟩, ⟨20.3⟩); if (sw > 0) R.actor(DR.stilgarDR, ri(lerp(226, 186, sw)), 150, t, { dir: -1, anda: sw < 1, sorpresa: true });
  }
  T.sietchDelante(R, t, o);
};
// ── S6 · el cuarto (sietch cuarto general), de noche: Paul, tumbado y quieto en la alfombra; Chani entra con el cuenco,
// se arrodilla detrás de él, llora (dos lágrimas caen en el agua, que se enciende en «mixed») y en «giving him» le
// acerca el cuenco a la boca; un anillo de luz azul lo rodea ──
const s6 = (t) => {
  const o = { encuadre: 'cuarto' };
  T.sietch(R, t, o);
  const cw = ent(t, ⟨21.15⟩, ⟨22.55⟩), cx = ri(lerp(236, 106, cw)), arr = cw >= 1, da = ent(t, ⟨24.95⟩, ⟨25.5⟩), mezcla = t > ⟨24.82⟩;
  const bpos = arr ? [ri(lerp(cx - 4, 96, da)), ri(lerp(141, 148, da))] : null;
  const c = R.actor(PA.chani, cx, arr ? 156 : 150, t, { dir: -1, anda: cw > 0 && cw < 1, sostiene: arr ? bpos : true, triste: t > ⟨22.0⟩ && t < ⟨25.3⟩, sonrisa: t > ⟨25.7⟩ });
  tumbado(PA.paul, 84, 139, t, { triste: false });
  cuenco(c.mano[0], c.mano[1] + 1, t, mezcla ? 1 : 0.45);
  // las lágrimas: dos gotas que caen de su ojo al cuenco
  for (const a of [⟨23.55⟩, ⟨24.55⟩]) { const u = tramo(t, a, a + 0.32); if (u <= 0 || u >= 1) continue; const [hx, hy] = cabeza(cx, 156, -1), x = ri(lerp(hx - 2, c.mano[0], u)), y = ri(lerp(hy + 1, c.mano[1] - 3, u)); R.pset(x, y, AZ[3]); R.pset(x, y + 1, AZ[2]); R.pset(x, y - 1, H('#ffffff')); }
  if (mezcla && t < ⟨25.2⟩) AT.anillo(R, c.mano[0], c.mano[1] - 2, 6 + ri(tramo(t, ⟨24.82⟩, ⟨25.2⟩) * 6), 3, t, 1);
  if (da > 0.8) { const u = tramo(t, ⟨25.4⟩, ⟨26.2⟩); AT.anillo(R, 100, 151, 12 + ri(u * 14), 5 + ri(u * 4), t, 1 - u * 0.5); for (let k = 0; k < 8; k++) { const q = (t * 0.7 + k / 8) % 1; tin(88 + k * 4, 146 - q * 14, AZ[3], 0.8 * (1 - q)); } }
  T.sietchDelante(R, t, o);
};
'''
SUR3 = r'''
// ── S7 · el laberinto de caminos de luz (sietch laberinto general): Paul, tumbado en el centro, despierta en «wakes»
// de un salto con los ojos azules; los caminos se encienden todos a la vez («everything at once»); en «the past» se
// abre a la izquierda un marco con Caladan (el mar, el castillo, la lluvia) y en «possible futures» tres a la derecha
// (un planeta verde, un trono de oro, una ola de arena con jinetes); Paul se vuelve a mirar cada uno ──
const mCaladan = (t) => (x0, y0, x1, y1) => { const hz = y0 + ri((y1 - y0) * 0.55);
  llenaF(x0, y0, x1, y1, (x, y) => y < hz ? rampa(RAM('#26343e', '#3a4c58', '#56707a', '#7a949a'), (y - y0) / (hz - y0) * 3 + hh(x >> 1, y >> 1, 120) * 0.5, x, y) : rampa(RAM('#163236', '#244a50', '#3e6a6a', '#6a9090'), 1.3 + Math.sin(x * 0.5 + t * 3 + y * 0.8) * 0.9, x, y));
  R.poligono([[x0 + 30, hz + 1], [x0 + 32, hz - 10], [x0 + 36, hz - 10], [x0 + 36, hz - 16], [x0 + 40, hz - 16], [x0 + 40, hz - 9], [x0 + 46, hz - 9], [x0 + 46, hz - 13], [x0 + 49, hz - 13], [x0 + 49, hz + 1]], H('#1a2228'));
  if (Math.sin(t * 5) > 0) R.pset(x0 + 38, hz - 13, H('#ffe08a')); R.poligono([[x0 + 24, y1], [x0 + 30, hz], [x0 + 52, hz], [x0 + 56, y1]], H('#20262a'));
  for (let k = 0; k < 14; k++) { const u = (t * 1.4 + hh(k, 1, 121)) % 1, x = ri(x0 + hh(k, 2, 121) * (x1 - x0) - u * 4), y = ri(y0 + u * (y1 - y0)); R.linea(x, y, x - 1, y + 2, H('#a8c0c8')); } };
const mPlaneta = (t) => (x0, y0, x1, y1) => { llenaF(x0, y0, x1, y1, (x, y) => hh(x, y, 122) > 0.97 ? H('#d8d8f0') : rampa(RAM('#04040c', '#0a0c1e', '#14183a'), 1 + (hh(x >> 2, y >> 2, 123) - 0.5), x, y)); const cx = ri((x0 + x1) / 2), cy = ri((y0 + y1) / 2), r = ri((y1 - y0) * 0.38);
  R.disco(cx, cy, r, H('#c8904a')); for (let k = 0; k < 40; k++) { const a = hh(k, 1, 124) * 6.28 + t * 0.4, rr = hh(k, 2, 124) * r * 0.9, x = ri(cx + Math.cos(a) * rr), y = ri(cy + Math.sin(a) * rr * 0.9); if (Math.cos(a) > -0.3) R.disco(x, y, 1 + ri(hh(k, 3, 124) * 2), H('#4a9a4a')); }
  R.disco(cx - ri(r * 0.4), cy - ri(r * 0.4), 2, H('#f0e0b0')); for (let q = 0; q < 6.28; q += 0.08) R.pset(ri(cx + Math.cos(q) * (r + 1)), ri(cy + Math.sin(q) * (r + 1)), H('#8ac8e8')); };
const mTrono = (t) => (x0, y0, x1, y1) => { llenaF(x0, y0, x1, y1, (x, y) => rampa(RAM('#2a0e10', '#4a1418', '#6a2020', '#8a3024'), 1.5 + Math.sin(x * 0.7) * 0.6 + (y - y0) * 0.03, x, y)); const cx = ri((x0 + x1) / 2);
  for (let k = 0; k < 4; k++) R.linea(x0 + 2, y1 - 3 - k * 2, x1 - 2, y1 - 3 - k * 2, k % 2 ? H('#8a6a2a') : H('#c8a040'));
  R.poligono([[cx - 7, y1 - 9], [cx - 7, y0 + 5], [cx - 4, y0 + 2], [cx, y0 + 5], [cx + 4, y0 + 2], [cx + 7, y0 + 5], [cx + 7, y1 - 9]], H('#c8a040')); R.poligono([[cx - 5, y1 - 9], [cx - 5, y0 + 7], [cx + 5, y0 + 7], [cx + 5, y1 - 9]], H('#8a6a2a'));
  R.disco(cx, y0 + 13, 2, H('#1a1620')); R.rect(cx - 2, y0 + 15, cx + 2, y1 - 10, H('#1a1620')); if (Math.sin(t * 4) > 0.2) R.pset(cx, y0 + 11, H('#ffe08a'));
  for (const sx of [x0 + 5, x1 - 5]) { R.linea(sx, y0 + 3, sx, y1 - 9, H('#2a2a1a')); R.poligono([[sx, y0 + 3], [sx + (sx < cx ? 5 : -5) + ri(Math.sin(t * 6)), y0 + 5], [sx, y0 + 8]], H('#2a6a3a')); } };
const mOla = (t) => (x0, y0, x1, y1) => { const hz = y0 + 9; llenaF(x0, y0, x1, y1, (x, y) => y < hz ? rampa(RAM('#c86a3a', '#e0904a', '#f0b868'), (y - y0) / 9 * 2, x, y) : rampa(RAM('#8a5a32', '#b07a44', '#d09a5a', '#e8b878'), 1.5 + Math.sin(x * 0.3 + y * 0.9) * 0.7 + (y - hz) * 0.05, x, y));
  const px = x0 + ((t * 12) % (x1 - x0 + 30)) - 4; olaArena(t, px, y1 - 6, 28, 7, 1, 125); for (let k = 0; k < 3; k++) { const rx = ri(px - 8 - k * 7), ry = y1 - 13 - (k % 2); R.rect(rx, ry - 4, rx + 1, ry, H('#2a1e16')); R.pset(rx, ry - 5, H('#2a1e16')); R.linea(rx + 2, ry - 3, rx + 4, ry - 7, H('#4a3a2a')); } };
const s7 = (t) => {
  const o = { encuadre: 'laberinto', apagados: 0.85 * (1 - ent(t, ⟨26.5⟩, ⟨28.0⟩)) };
  T.sietch(R, t, o);
  const pas = ent(t, ⟨28.7⟩, ⟨29.15⟩), fut = [0, 1, 2].map((k) => ent(t, ⟨29.75⟩ + k * 0.22, ⟨30.15⟩ + k * 0.22));
  marco(22, 46 + ri(Math.sin(t * 1.3) * 2), 62, 36, pas, mCaladan(t), t);
  marco(210, 38 + ri(Math.sin(t * 1.1 + 1) * 2), 52, 32, fut[0], mPlaneta(t), t);
  marco(234, 84 + ri(Math.sin(t * 1.2 + 2) * 2), 50, 32, fut[1], mTrono(t), t);
  marco(196, 122 + ri(Math.sin(t * 1.0 + 3) * 2), 56, 26, fut[2], mOla(t), t);
  if (t < ⟨26.6⟩) tumbado(PA.paul, 138, 131, t, {});
  else { const sal = ri(Math.sin(tramo(t, ⟨26.6⟩, ⟨27.0⟩) * Math.PI) * 6), mira = t > ⟨28.75⟩ && t < ⟨29.75⟩ ? -1 : 1;
    R.actor(PA.paul, 146, 150, t, { dir: mira, salto: sal, sorpresa: t < ⟨27.6⟩ || (t > ⟨29.8⟩ && t < ⟨30.4⟩), dedo: t > ⟨28.9⟩ && t < ⟨29.6⟩, brazos: t > ⟨30.45⟩ });
    const u = tramo(t, ⟨26.6⟩, ⟨27.6⟩); if (u < 1) AT.anillo(R, 153, 136, 10 + ri(u * 30), 4 + ri(u * 10), t, 1 - u); }
  T.sietchDelante(R, t, o);
};
// ── S8 · el árbol de la familia (fondo local, la visión de noche): medallones de oro unidos por hilos; a la izquierda
// la línea de la madre (una hermana de la orden y un medallón a oscuras con «?»), a la derecha la del duque (dos
// halcones); de Jessica y de Leto bajan los hilos hasta Paul, de pie abajo, que mira arriba. En «upside down» los
// medallones giran; en «daughter» crece un hilo ROJO de Jessica al medallón oscuro, y en «Baron» se enciende: es el
// barón. Paul se queda helado ──
const pegarCirc = (cap, X, Y, cx, cy, r, sx = 1) => { for (const [x, y, c] of cap.px) { const X1 = ri(cx + (X + x - cx) * sx), Y1 = Y + y; if ((X1 - cx) ** 2 + (Y1 - cy) ** 2 < (r - 1.5) ** 2) R.pset(X1, Y1, c); } };
const medallon = (cx, cy, r, t, sx, fn, brillo = 0, oscuro = 0) => { const W = Math.max(1, ri(r * sx));
  R.halo(cx, cy, r + 6 + brillo * 6, RAM('#0a0e22', '#1a2448', brillo > 0.5 ? '#8a3a3a' : '#3a4a7a'), 0.8 + brillo * 0.6);
  for (let y = cy - r; y <= cy + r; y++) for (let x = cx - W; x <= cx + W; x++) { const d = Math.hypot((x - cx) / (W / r), y - cy); if (d > r) continue; R.pset(x, y, d > r - 2 ? (y < cy ? H('#ffe08a') : H('#b8862a')) : rampa(RAM('#0e1430', '#18224a', '#243262'), 2 - (y - cy + r) / (2 * r) * 1.5, x, y)); }
  if (sx > 0.3) fn(sx); if (oscuro > 0) for (let y = cy - r + 2; y <= cy + r - 2; y++) for (let x = cx - W + 2; x <= cx + W - 2; x++) if (Math.hypot((x - cx) / (W / r), y - cy) < r - 2) tin(x, y, H('#06060e'), oscuro * 0.85); };
const busto = (def, cx, cy, r, t, o = {}) => (sx) => pegarCirc(capturar(() => R.actor(def, 2, 33, t, { quieto: true, ...o }), 22, 34), cx - 11, cy - 16, cx, cy - 2, r, sx);
const halcon = (cx, cy, c = H('#e8c060')) => (sx) => { for (const [i, j] of [[0, -4], [-1, -3], [0, -3], [1, -3], [0, -2], [-5, -1], [-4, -1], [-3, 0], [-2, 0], [-1, 0], [0, 0], [1, 0], [2, 0], [3, 0], [4, -1], [5, -1], [-1, 1], [0, 1], [1, 1], [0, 2], [-1, 3], [1, 3]]) R.pset(ri(cx + i * sx), cy + j, c); };
const hilo = (x0, y0, x1, y1, u, c, gr = 1, t = 0) => { const n = 40; for (let k = 0; k <= n * u; k++) { const q = k / n, x = lerp(x0, x1, q) + Math.sin(q * Math.PI) * (x1 > x0 ? -6 : 6), y = lerp(y0, y1, q); R.pset(ri(x), ri(y), c); if (gr > 1) { R.pset(ri(x) + 1, ri(y), c); R.pset(ri(x), ri(y) + 1, mez(c, K, 0.4)); } if (gr > 1 && Math.sin(t * 6 - q * 12) > 0.85) tin(x, y - 1, H('#ffd0c0'), 0.9); } };
const s8fijo = () => { cieloT(0, 150, RAM('#04061a', '#080c26', '#0e1434', '#162044', '#1e2a52'), [160, 150, 170, 0.9]);
  for (let y = 0; y < 150; y++) for (let x = 0; x < 320; x++) { const b = Math.abs((y - 70) + (x - 160) * 0.3) / 22, n = hh(x >> 1, y >> 1, 130); if (b < 1 && n > 0.4 + b * 0.5) tin(x, y, H('#3a4a8a'), 0.4 * (1 - b)); }
  estrellasF(150, 200, 131, [H('#4a5a8a'), H('#c8d0f0')]);
  for (let y = 146; y < 180; y++) for (let x = 0; x < 320; x++) { const top = 146 + Math.sin(x * 0.03 + 1) * 3; if (y < top) continue; R.pset(x, y, rampa(RAM('#0a0e22', '#121a36', '#1c284a', '#2a3a62'), 2 - (y - top) * 0.04 + Math.sin(x * 0.15 + y * 1.1 + Math.sin(x * 0.02) * 3) * 0.6 + (hh(x, y, 132) - 0.5) * 0.4, x, y)); } };
const s8 = (t) => {
  capa('s8', s8fijo); titilan(t, 140, 40, 133, H('#ffffff'));
  nubes(t, [0, 20, 319, 120], [H('#4a5a8a'), H('#2e3a66'), H('#1e2648')], [[20, 112, 40, 2], [200, 118, 34, 3]]);
  const gira = tramo(t, ⟨32.85⟩, ⟨33.6⟩), sx = Math.max(0.05, Math.abs(Math.cos(gira * Math.PI * 2))), roj = ent(t, ⟨35.6⟩, ⟨36.3⟩), rev = ent(t, ⟨36.36⟩, ⟨36.7⟩);
  const ORO = H('#e8c060'), ORO2 = H('#a8822a');
  // los hilos de oro (de padres a hijos) y los dos que bajan a Paul
  hilo(122, 70, 98, 84, 1, ORO, 2, t); hilo(194, 70, 218, 84, 1, ORO, 2, t); hilo(250, 70, 226, 84, 1, ORO, 2, t); hilo(94, 116, 152, 138, 1, ORO, 2, t); hilo(222, 116, 160, 138, 1, ORO, 2, t);
  hilo(66, 70, 90, 84, 1, H('#2a2a3a'), 2);
  // el medallón oscuro con «?» y el hilo rojo que sube de Jessica hasta él
  medallon(66, 54, 16, t, sx, busto(DR.baronDR, 66, 56, 16, t, { sonrisa: rev > 0.5 }), rev, 1 - rev);
  if (rev < 0.5 && sx > 0.5) icono('?', 61, 46, t, 0, H('#8a8ab0'), 2);
  medallon(122, 54, 16, t, sx, busto(PA.reverendaMadre, 122, 56, 16, t));
  medallon(194, 54, 16, t, sx, halcon(194, 56)); medallon(250, 54, 16, t, sx, halcon(250, 56, H('#c8d0e0')));
  medallon(94, 100, 16, t, sx, busto(PA.jessica, 94, 102, 16, t, { sorpresa: roj > 0 && roj < 1 }), pop(t, ⟨34.94⟩, 0.6));
  medallon(222, 100, 16, t, sx, busto(PA.leto, 222, 102, 16, t));
  if (roj > 0) { hilo(90, 84, 70, 70, roj, H('#ff3a2a'), 2, t); hilo(91, 84, 71, 70, roj, H('#c81a1a'), 2, t); R.halo(80, 78, 14 * roj, RAM('#2a0a10', '#6a1418', '#c82a2a'), 0.8); if (rev > 0) AT.anillo(R, 66, 54, 20 + ri(rev * 8), 20 + ri(rev * 8), t, 1 - rev * 0.6); }
  // Paul, de pie abajo, mira el árbol
  R.actor(PA.paul, 148, 164, t, { dir: t > ⟨34.4⟩ && t < ⟨35.5⟩ ? -1 : 1, sorpresa: t > ⟨36.3⟩, dedo: t > ⟨34.45⟩ && t < ⟨35.4⟩, brazos: t > ⟨33.0⟩ && t < ⟨33.6⟩ });
  
};
// ── S9 · el árbol de luz desde arriba (sietch laberinto alto): en la punta de una rama, a la izquierda, el barón con
// un filo rojo; en la otra, a la derecha, el duque Leto con un filo verde; Paul abajo. En «grandson» un hilo rojo baja
// del barón a Paul; en «killed his father» el duque se deshace en chispas que suben (sin nada más) y Paul baja la
// cabeza y luego mira al barón con rabia ──
const conFiloP = (def, x, s, t, o, col) => { for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) silueta(() => R.actor(def, x + dx, s + dy, t, o), x - 6, s - 36, x + 24, s + 2, col, null); return R.actor(def, x, s, t, o); };
const s9 = (t) => {
  const o = { encuadre: 'laberinto', camara: 'alto' };
  T.sietch(R, t, o);
  const nieto = ent(t, ⟨38.95⟩, ⟨39.7⟩), dis = ent(t, ⟨40.85⟩, ⟨41.9⟩);
  // el barón, flotando y meciéndose, con su filo rojo
  const by = 92 + ri(Math.sin(t * 1.6) * 2);
  R.halo(66, by - 14, 22, RAM('#140a14', '#3a1420', '#6a1e24'), 0.9);
  conFiloP(DR.baronDR, 58, by, t, { dir: 1, sonrisa: t > ⟨39.3⟩, dedo: t > ⟨39.9⟩ && t < ⟨40.7⟩ }, H('#e83a3a'));
  // el duque Leto, con su filo verde, que se deshace en chispas
  R.halo(250, 78, 20, RAM('#0a1410', '#143a24', '#1e6a3a'), 0.9 * (1 - dis));
  if (dis < 1) { const cap = capturar(() => conFiloP(PA.leto, 2, 33, t, { dir: -1, triste: t > ⟨40.4⟩ }, H('#4ae07a')), 24, 36); for (const [x, y, c] of cap.px) if (hh(x, y, 140) > dis) R.pset(240 + x, 58 + y, c); }
  if (dis > 0) for (let k = 0; k < 30; k++) { const u = (dis * 1.2 + hh(k, 1, 141) * 0.5) % 1.2; if (u > 1) continue; tin(244 + hh(k, 2, 141) * 18 + Math.sin(t * 3 + k) * 3, 88 - hh(k, 3, 141) * 24 - u * 30, k % 3 ? H('#8af0a8') : H('#ffffff'), 0.9 * (1 - u)); }
  if (nieto > 0) hilo(70, by - 12, 158, 150, nieto, H('#e83a3a'), 2, t);
  R.actor(PA.paul, 150, 176, t, { dir: t > ⟨41.4⟩ ? -1 : 1, sorpresa: t > ⟨39.2⟩ && t < ⟨40.0⟩, triste: t > ⟨40.95⟩ && t < ⟨41.4⟩, enfado: t > ⟨41.4⟩ });
  T.sietchDelante(R, t, o);
};
'''
SUR4 = r'''
// ── S10 · el consejo de guerra del sur (fondo local): una caverna enorme con gradas talladas en semicírculo llenas de
// Fremen (siluetas con filo de luz), tapices, antorchas y un haz de luz que baja del techo a la peña del centro; Paul
// entra por la izquierda y en «stands» sube de un salto a la peña; Stilgar se queda al pie y Jessica mira a la
// derecha; los de las gradas se vuelven, algunos se levantan ──
const CUEVA = RAM('#120a0a', '#1e1210', '#2e1c16', '#42281c', '#5a3824', '#74482c');
const GRADA = (k) => 74 + k * 15;
const s10fijo = () => {
  rocaT(0, 0, 319, 179, CUEVA, (x, y) => 1.6 + Math.max(0, 1 - Math.hypot((x - 160) / 150, (y - 120) / 90)) * 2.2 - (y < 40 ? (40 - y) * 0.03 : 0), 150);
  for (let k = 0; k < 7; k++) { const x0 = 14 + k * 46; R.poligono([[x0, 40], [x0 + 6, 28], [x0 + 18, 22], [x0 + 30, 28], [x0 + 36, 40], [x0 + 36, 66], [x0, 66]], (x, y) => rampa(CUEVA, 0.6 + (y - 22) * 0.012 + (hh(x, y, 151) - 0.5) * 0.4, x, y)); R.linea(x0, 40, x0 + 6, 28, H('#6a4a30')); R.linea(x0 + 6, 28, x0 + 18, 22, H('#6a4a30')); }
  for (let k = 0; k < 4; k++) { const y = GRADA(k), y2 = y + 6; for (let x = 6; x < 314; x++) { const yy = ri(y + ((x - 160) / 154) ** 2 * -10); R.pset(x, yy, H('#9a6a40')); R.pset(x, yy + 1, H('#7a5232')); for (let j = 2; j < 6; j++) R.pset(x, yy + j, rampa(CUEVA, 3.2 - j * 0.3 + (hh(x >> 2, k, 152) - 0.5) * 0.6, x, yy + j)); R.pset(x, yy + 6, H('#1a100c')); } }
  for (let x = 0; x < 320; x++) for (let y = 136; y < 180; y++) R.pset(x, y, rampa(RAM('#3a2416', '#54361e', '#704a28', '#8a5e34', '#a87440'), 2.4 - (y - 136) * 0.015 + Math.sin(x * 0.4 + y * 1.3) * 0.3 + (hh(x, y, 153) - 0.5) * 0.6 + Math.max(0, 1 - Math.hypot((x - 166) / 60, (y - 140) / 16)) * 1.2, x, y));
  for (let y = 150; y < 172; y++) for (let x = 20; x < 118; x++) { const bx = Math.min(x - 20, 117 - x, y - 150, 171 - y), rx = (x - 20) % 14 - 7, ry = (y - 150) % 11 - 5, rom = Math.abs(rx) + Math.abs(ry) * 1.3; R.pset(x, y, bx < 1 ? H('#3a1410') : bx < 3 ? ((x + y) % 4 < 2 ? H('#c8a040') : H('#2a4a7a')) : rom < 3 ? H('#e8c060') : rom < 5 ? H('#2a4a7a') : (hh(x, y, 157) > 0.9 ? H('#8a3a2a') : H('#7a2a24'))); }
  rocaT(132, 124, 200, 146, RAM('#3a2418', '#5a3a24', '#7a5030', '#9a6a3c', '#c08a4c'), (x, y) => 3 - (y - 124) * 0.09, 154, (x, y) => Math.abs(x - 166) < 34 - (146 - y) * 0.4);
  for (let x = 134; x < 199; x++) if (Math.abs(x - 166) < 33 - 22 * 0.4 + 9) R.pset(x, 124, H('#e0b070'));
  for (const tx of [30, 290]) { for (let y = 20; y < 76; y++) for (let x = tx - 9; x <= tx + 9; x++) { const b = ((y - 20) >> 3) % 2, d = Math.abs(x - tx) < 2; R.pset(x, y, d ? H('#c8a040') : b ? H('#2a4a7a') : H('#6a2a24')); } for (let x = tx - 9; x <= tx + 9; x += 3) R.linea(x, 76, x, 80, H('#c8a040')); R.linea(tx - 10, 19, tx + 10, 19, H('#3a2a1a')); }
};
const s10 = (t) => {
  capa('s10', s10fijo);
  // el haz de luz del techo
  for (let y = 0; y < 124; y++) for (let x = 120; x < 214; x++) { const w = 10 + y * 0.28, d = Math.abs(x - (160 + y * 0.05)) / w; if (d < 1 && hh(x, y, 155) > 0.55 + d * 0.4) tin(x, y, H('#f0d090'), 0.22); }
  motasLuz(t, 140, 190, 10, 124, 20, H('#ffe8b0'), 156);
  for (let k = 0; k < 4; k++) multitud(t, 20 + k * 6, 300 - k * 6, GRADA(k) - 1 - (k === 3 ? 0 : 0), 22 - k * 2, 160 + k, H('#1a0e0a'), H('#c87a3a'), t > ⟨43.3⟩ ? 0.15 : 0, 1, H('#5a8ae8'));
  for (const [tx, ty] of [[64, 120], [268, 120]]) { R.rect(tx - 1, ty, tx + 1, 150, H('#3a2a1a')); llama(tx, ty, t, 26, 1.3, tx); }
  const pw = ent(t, ⟨42.15⟩, ⟨43.05⟩), sube = tramo(t, ⟨43.05⟩, ⟨43.45⟩), px = ri(lerp(-16, 158, pw)), sw = ent(t, ⟨42.35⟩, ⟨43.4⟩);
  R.actor(PA.jessica, 222, 156, t, { dir: -1, sonrisa: t > ⟨44.3⟩, habla: habla(t, ⟨45.2⟩, ⟨46.0⟩) });
  R.actor(DR.stilgarDR, ri(lerp(-40, 110, sw)), 158, t, { dir: 1, anda: sw > 0 && sw < 1, dedo: t > ⟨44.3⟩ && t < ⟨45.3⟩ });
  const sy = ri(lerp(156, 124, sube) - Math.sin(sube * Math.PI) * 8);
  R.actor(PA.paul, px, sube > 0 ? sy : 156, t, { dir: 1, anda: pw > 0 && pw < 1, habla: habla(t, ⟨44.0⟩, ⟨46.3⟩), dedo: t > ⟨44.25⟩ && t < ⟨45.6⟩ });
  if (sube >= 1 && t < ⟨44.0⟩) AT.anillo(R, 166, 124, 18 + ri(tramo(t, ⟨43.45⟩, ⟨44.0⟩) * 20), 4, t, 1 - tramo(t, ⟨43.45⟩, ⟨44.0⟩));
};
// ── S11 · el consejo desde detrás de la gente (fondo local, contrapicado): Paul en lo alto de la peña-púlpito, bajo el
// haz de luz, delante de un gran sol tallado en la pared; habla con el dedo en alto; en «messiah» el haz se enciende
// y el sol tallado brilla; en «roar» la multitud de delante (siluetas con ojos azules) alza los puños, cae polvo del
// techo y Paul abre los brazos ──
const s11fijo = () => {
  rocaT(0, 0, 319, 179, CUEVA, (x, y) => 1.5 + Math.max(0, 1 - Math.hypot((x - 160) / 130, (y - 70) / 80)) * 2.3, 170, null, 0.3);
  for (let r = 50; r > 6; r -= 6) for (let q = 0; q < 6.28; q += 0.02) { const x = ri(160 + Math.cos(q) * r), y = ri(66 + Math.sin(q) * r * 0.9); R.pset(x, y, H('#2a1810')); R.pset(x, y + 1, H('#7a5232')); }
  for (let k = 0; k < 16; k++) { const q = k / 16 * 6.28; R.linea(ri(160 + Math.cos(q) * 54), ri(66 + Math.sin(q) * 48), ri(160 + Math.cos(q) * 66), ri(66 + Math.sin(q) * 58), H('#6a4a30')); }
  rocaT(122, 100, 198, 179, RAM('#24160e', '#3a2416', '#54361e', '#704a28', '#8a5e34'), (x, y) => 3.2 - (y - 100) * 0.04 - Math.abs(x - 160) * 0.02, 171, (x, y) => Math.abs(x - 160) < 22 + (y - 100) * 0.35 + Math.sin(y * 0.3) * 2);
  for (let x = 138; x < 183; x++) R.pset(x, 100, H('#d8a060'));
  for (const tx of [52, 268]) { R.rect(tx - 2, 70, tx + 2, 74, H('#3a2a1a')); R.rect(tx - 1, 74, tx + 1, 92, H('#2a1a10')); }
};
const s11 = (t) => {
  capa('s11', s11fijo);
  const mes = ent(t, ⟨48.0⟩, ⟨48.6⟩), ruge = t > ⟨50.65⟩;
  for (let r = 50; r > 6; r -= 6) for (let q = 0; q < 6.28; q += 0.05) if (Math.sin(q * 5 - t * 3 + r) > 0.4) tin(160 + Math.cos(q) * r, 67 + Math.sin(q) * r * 0.9, H('#ffd070'), 0.6 * mes);
  for (let y = 0; y < 100; y++) for (let x = 120; x < 200; x++) { const w = 8 + y * 0.2, d = Math.abs(x - 160) / w; if (d < 1 && hh(x, y, 172) > 0.5 + d * 0.4 - mes * 0.2) tin(x, y, H('#fff0c0'), 0.2 + mes * 0.2); }
  motasLuz(t, 140, 180, 4, 100, 18, H('#fff0c0'), 173);
  for (const tx of [52, 268]) llama(tx, 70, t, 26, 1.4, tx);
  R.actor(PA.paul, 153, 100, t, { dir: Math.sin(t * 0.9) > 0.3 ? -1 : 1, habla: !ruge ? habla(t, ⟨46.4⟩, ⟨50.3⟩) : 0, dedo: !ruge && t > ⟨46.5⟩ && t < ⟨49.6⟩, brazos: ruge, sonrisa: ruge });
  if (ruge) for (let k = 0; k < 26; k++) { const u = (t * 0.9 + hh(k, 1, 174)) % 1; tin(20 + hh(k, 2, 174) * 280, u * 120, H('#a8845a'), 0.8 * tramo(t, ⟨50.65⟩, ⟨51.0⟩)); }
  if (ruge && t < ⟨51.6⟩) AT.anillo(R, 160, 112, 20 + ri(tramo(t, ⟨50.65⟩, ⟨51.6⟩) * 120), 10 + ri(tramo(t, ⟨50.65⟩, ⟨51.6⟩) * 30), t, 1 - tramo(t, ⟨50.65⟩, ⟨51.6⟩));
  const br = ruge ? 1 : t > ⟨49.2⟩ ? 0.15 : 0, sal = ruge ? Math.abs(Math.sin(t * 6)) * 2 : 0;
  // la luz del púlpito y de las antorchas que baña por detrás a la gente (las siluetas y sus puños se recortan contra ella)
  for (let y = 112; y < 150; y++) { const fy = (y - 112) / 38; for (let x = 0; x < 320; x++) { const g = (1 - Math.min(1, Math.abs(x - 160) / 190)) * fy * (0.55 + mes * 0.25 + (ruge ? 0.15 : 0)); if (g > di(x, y) * 0.9) tin(x, y, H('#d08a48'), 0.35); } }
  multitud(t, -10, 330, 150, 20, 180, H('#140c0a'), H('#ffb860'), br, 1.4, H('#6a9aff'), 0, 1.6);
  multitud(t, -20, 340, 166 - ri(sal), 16, 181, H('#0c0806'), H('#e89a50'), br, 1.8, H('#6a9aff'), 0, 1.6);
  multitud(t, -30, 350, 184 - ri(sal * 0.5), 11, 182, H('#060404'), H('#8a5230'), br, 2.4, null, 0, 1.6);
};
'''
SUR5 = r'''
// ── S12 · los campos de especia a mediodía (fondo local): manchas de especia rojizas que echan penachos naranjas en el
// llano, una cosechadora lejos con su polvareda y el ala que la vigila; en la cresta de delante Paul y dos Fremen;
// en «threatens» Paul señala el campo y en «destroy» salta una X roja sobre cada mancha; en «fields» la cosechadora se
// para y se le encienden las luces rojas ──
const DDIA1 = RAM('#b08a6a', '#c49c78', '#d8b088'), DDIA2 = RAM('#a8703e', '#c48a4c', '#dca462', '#ecbe7c', '#f6d498'), DDIA3 = RAM('#9a6236', '#b87a44', '#d29454', '#e6ae6a', '#f2c886');
const MANCHAS = [[148, 122, 30, 5], [228, 134, 30, 6], [92, 140, 26, 5]];
const s12fijo = () => { cieloT(0, 104, RAM('#6a8ab0', '#88a4c0', '#a8bccc', '#c8cec8', '#e4dcc4', '#f0e4c8'), [64, 42, 90, 1.2]); R.disco(64, 42, 7, H('#fffbe8'));
  for (let x = 0; x < 320; x++) { const top = ri(96 - Math.max(0, Math.sin(x * 0.04 + 1) * 6) - (x > 190 && x < 250 ? 8 : 0)); for (let y = top; y < 104; y++) R.pset(x, y, rampa(RAM('#8a7a8a', '#a08a90', '#b89c98'), 1 + (y - top) * 0.15 + hh(x >> 1, y, 190) * 0.4, x, y)); }
  dunasF([[104, 3, 0.03, 0.08, 0.4, DDIA1, false], [116, 4, 0.022, 0.05, 1.6, DDIA2, true], [158, 7, 0.016, 0.04, 2.6, DDIA3, true]], 1);
  for (const [mx, my, rx, ry] of MANCHAS) for (let y = my - ry; y <= my + ry; y++) for (let x = mx - rx; x <= mx + rx; x++) { const d = Math.hypot((x - mx) / rx, (y - my) / ry) + (hh(x >> 1, y, 191) - 0.5) * 0.35; if (d < 1) R.pset(x, y, rampa(RAM('#7a2a1a', '#a8401e', '#d0602a', '#e88a3a', '#f8b060'), 3.2 - d * 2.6 + (hh(x, y, 192) - 0.5) * 0.8, x, y)); } };
const s12 = (t) => {
  capa('s12', s12fijo);
  nubes(t, [0, 22, 319, 80], [H('#fff4e0'), H('#e0d0c0'), H('#b0a8a8')], [[10, 58, 36, 2], [170, 70, 26, 3], [240, 50, 30, 1.5]]);
  const X = ⟨53.3⟩, para = t > ⟨54.1⟩;
  // los penachos de especia
  MANCHAS.forEach(([mx, my, rx], k) => { for (let j = 0; j < 22; j++) { const u = (t * (0.35 + hh(j, 1, 193) * 0.3) + hh(j, 2, 193)) % 1, x = mx + (hh(j, 3, 193) - 0.5) * rx * 1.4 + Math.sin(u * 4 + j) * 3 + u * 6, y = my - u * 26; tin(x, y, u < 0.4 ? H('#f8a040') : H('#e8c090'), 0.7 * (1 - u)); }
    if (Math.sin(t * 4 + k * 2) > 0.5) R.pset(mx + ri(Math.sin(t + k) * rx * 0.5), my, H('#6ab0ff')); });
  // la cosechadora lejos (para en «fields») y el ala que la vigila
  const cx = ri(268 - (para ? 0 : (t % 20) * 0.3)); R.poligono([[cx - 20, 112], [cx - 16, 100], [cx + 16, 100], [cx + 20, 112]], H('#5a5048')); R.rect(cx - 14, 96, cx + 10, 100, H('#7a6e62')); R.rect(cx - 21, 112, cx + 21, 115, H('#2e2824'));
  for (let i = -20; i < 21; i += 3) R.pset(cx + i + (para ? 0 : ri(t * 6) % 3), 114, H('#8a7a6a')); R.linea(cx - 14, 96, cx + 10, 96, H('#a8988a'));
  for (let k = 0; k < 3; k++) R.pset(cx - 10 + k * 8, 104, para ? (Math.sin(t * 8) > 0 ? H('#ff3a2a') : H('#7a1a14')) : H('#ffd070'));
  if (!para) for (let k = 0; k < 16; k++) { const u = (t * 0.5 + k / 16) % 1; tin(cx + 20 + u * 26, 110 - u * 14 + Math.sin(k) * 2, H('#d8b088'), 0.6 * (1 - u)); }
  const ax = ri(cx - 30 + Math.sin(t * 0.4) * 8), ay = ri(62 + Math.sin(t * 1.5) * 2); R.poligono([[ax - 14, ay + 2], [ax - 6, ay - 2], [ax + 8, ay - 2], [ax + 14, ay + 2]], H('#4a4440')); R.linea(ax - 6, ay - 2, ax + 8, ay - 2, H('#8a8278')); for (const ex of [ax - 10, ax + 10]) { R.rect(ex - 1, ay + 2, ex + 1, ay + 4, H('#2a2622')); if (Math.sin(t * 20 + ex) > 0) R.pset(ex, ay + 5, H('#ffd070')); } R.pset(ax, ay, Math.sin(t * 4) > 0 ? H('#ff4a3a') : H('#4a4440'));
  MANCHAS.forEach(([mx, my], k) => { const a = X + k * 0.16; if (t < a) return; const s = pop(t, a, 0.3), on = t < ⟨54.1⟩ || Math.sin(t * 6 + k) > -0.4; if (on) R.icono('X', mx - 7, ri(my - 30 - s * 4), H('#ff3a2a'), H('#3a0a08'), 3); });
  // Paul y dos Fremen en la cresta de delante
  R.actor(PA.fremen, 14, 157, t, { dir: 1, sostiene: [30, 140], sonrisa: t > ⟨53.6⟩ }); R.linea(30, 132, 30, 150, H('#5a4a3a')); R.pset(30, 131, H('#c83a2a'));
  R.actor(PA.paul, 44, 158, t, { dir: 1, dedo: t > ⟨52.55⟩ && t < ⟨54.6⟩, habla: habla(t, ⟨52.3⟩, ⟨53.2⟩), enfado: t > ⟨53.2⟩ });
  R.actor(PA.fremenMujer, 70, 159, t, { dir: 1, brazos: t > ⟨53.4⟩ && t < ⟨54.0⟩, sonrisa: t > ⟨53.4⟩ });
  arenaVuela(t, [[158, 7, 0.016, 0.04, 2.6]], 12, H('#fff0c8'), -1, 194);
  for (let k = 0; k < 12; k++) { const x = 104 + k * 16, y = 170 + ri(Math.sin(k) * 3); R.pset(x, y, H('#a8703e')); R.pset(x + 2, y + 1, H('#a8703e')); }
  for (let k = 0; k < 8; k++) { const x = ri(110 + hh(k, 1, 195) * 200), y = ri(158 + hh(k, 2, 195) * 20); R.disco(x, y, 1 + ri(hh(k, 3, 195) * 2), H('#7a4e2e')); R.pset(x - 1, y - 1, H('#f0d098')); }
};
// ── S13 · entre las tiendas del campamento (campo muralla tiendas): la nave del emperador, redonda y dorada, baja sobre
// la Muralla con sus patas y su polvareda; en «Emperor» Shaddam sale por la puerta de la tienda grande; en «Sardaukar»
// llegan desfilando tres sardaukar por la derecha y se cuadran ──
const naveImp = (x, y, t, m) => { x = ri(x); y = ri(y); R.halo(x, y + 10, 26 * m + 6, RAM('#4a3020', '#8a5a30', '#e8a050', '#fff0c0'), 1.1 * m);
  for (let j = -9; j <= 9; j++) for (let i = -34; i <= 34; i++) { const d = (i / 34) ** 2 + (j / 9) ** 2; if (d > 1) continue; R.pset(x + i, y + j, rampa(RAM('#3a3226', '#6a5a3e', '#9a8456', '#c8ac6a', '#ecd898'), 3.4 - (j + 9) / 18 * 3 - Math.abs(i) * 0.01 + (Math.abs(i) % 9 < 1 ? -0.8 : 0), x + i, y + j)); }
  R.linea(x - 30, y + 3, x + 30, y + 3, H('#8a6a2a')); for (let i = -26; i <= 26; i += 5) if (Math.sin(t * 2 + i) > -0.4) R.pset(x + i, y + 1, H('#ffe8a0'));
  R.disco(x, y - 10, 6, H('#a8905a')); R.disco(x - 1, y - 11, 3, H('#e0c888')); for (const lx of [-22, 0, 22]) { R.linea(x + lx, y + 8, x + lx * 1.15, y + 16, H('#2a2420')); R.rect(x + ri(lx * 1.15) - 1, y + 16, x + ri(lx * 1.15) + 1, y + 16, H('#2a2420')); } };
const s13 = (t) => {
  const o = { encuadre: 'muralla', camara: 'tiendas', tormenta: 0.3 + 0.04 * Math.sin(t * 0.2) };
  T.campo(R, t, o);
  // la nave entra en diagonal desde la derecha (lejos de la barra del año y de Atom) y se posa tras la Muralla
  const baja = ent(t, ⟨55.6⟩, ⟨57.6⟩), ny = lerp(24, 44, baja);
  naveImp(lerp(232, 150, baja), ny, t, 0.4 + (1 - baja) * 0.6);
  if (baja > 0.7) for (let k = 0; k < 18; k++) { const u = (t * 0.8 + k / 18) % 1; tin(150 + (hh(k, 1, 200) - 0.5) * 80 * u, 60 + u * 10 - Math.sin(u * 3) * 6, H('#d8b088'), 0.6 * (1 - u)); }
  const sw = ent(t, ⟨55.95⟩, ⟨57.5⟩), sx = ri(lerp(46, 104, sw));
  R.actor(PA.shaddam, sx, 150, t, { dir: 1, anda: sw > 0 && sw < 1, enfado: t > ⟨57.6⟩, dedo: t > ⟨58.3⟩ && t < ⟨59.2⟩, habla: habla(t, ⟨58.2⟩, ⟨59.0⟩) });
  for (let k = 0; k < 3; k++) { const u = ent(t, ⟨58.75⟩ + k * 0.2, ⟨60.1⟩ + k * 0.15), x = ri(lerp(270 + k * 20, 146 + k * 26, u)); R.actor(DR.sardaukarDR, x, 150 + (k % 2), t, { dir: -1, anda: u > 0 && u < 1, enfado: u >= 1 }); }
  T.campoDelante(R, t, o);
};
// ── S14 · el escondite de la roca (fondo local): una cueva oscura; Paul alza un globo de luz; Gurney empuja la losa que
// tapa un nicho y en «weapon» queda abierto: en sus estantes, cinco cilindros oscuros con aros de oro y el halcón de la
// casa, bajo una lona; en «atomics» brillan; Gurney se vuelve sonriendo y los señala ──
const CUEVA2 = RAM('#100c12', '#1c161c', '#2a2026', '#3c2e30', '#50403c', '#6a5446', '#866a54');
const NIX0 = 170, NIX1 = 284, NIY0 = 72, NIY1 = 146;
const s14fijo = () => {
  rocaT(0, 0, 319, 179, CUEVA2, (x, y) => 1.4 + Math.max(0, 1 - Math.hypot((x - 140) / 170, (y - 120) / 90)) * 1.8, 210, null, 0.5);
  for (let y = 140; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#1a1418', '#2a2224', '#3e3230', '#56463e', '#6e5a4a'), 2.2 - (y - 140) * 0.01 + Math.sin(x * 0.5 + y * 1.7) * 0.35 + (hh(x, y, 211) - 0.5) * 0.7, x, y));
  for (let y = NIY0; y < NIY1; y++) for (let x = NIX0; x < NIX1; x++) R.pset(x, y, rampa(RAM('#08060a', '#100c10', '#1a1418', '#261e20'), 1.2 + (hh(x >> 2, y >> 1, 212) - 0.5) * 0.6 + (y - NIY0) * 0.01, x, y));
  for (const sy of [104, 132]) { R.rect(NIX0 + 4, sy, NIX1 - 4, sy + 2, H('#5a3e26')); R.rect(NIX0 + 4, sy, NIX1 - 4, sy, H('#8a6238')); for (const lx of [NIX0 + 8, NIX1 - 10]) R.rect(lx, sy + 3, lx + 1, sy + 14, H('#3a2818')); }
  const cil = (x, y) => { for (let j = 0; j < 10; j++) for (let i = 0; i < 30; i++) { const e = Math.abs(j - 4.5) / 5; R.pset(x + i, y + j, rampa(RAM('#141a14', '#22301e', '#34462a', '#4e6238', '#7a8a52'), 3.2 - e * 3 - (j < 2 ? 0 : 0.2), x + i, y + j)); }
    for (const bi of [4, 25]) for (let j = 0; j < 10; j++) R.pset(x + bi, y + j, j < 4 ? H('#ffe08a') : H('#b8862a')); R.rect(x + 12, y + 3, x + 17, y + 6, H('#c8a040')); R.pset(x + 14, y + 4, H('#2a3a1e')); R.pset(x + 15, y + 4, H('#2a3a1e')); R.pset(x + 13, y + 5, H('#2a3a1e')); R.pset(x + 16, y + 5, H('#2a3a1e')); };
  cil(NIX0 + 10, 94); cil(NIX0 + 44, 94); cil(NIX0 + 78, 94); cil(NIX0 + 22, 122); cil(NIX0 + 60, 122);
  R.poligono([[NIX0 + 70, 90], [NIX1 - 6, 88], [NIX1 - 6, 104], [NIX0 + 100, 104]], H('#6a5a42')); for (let x = NIX0 + 72; x < NIX1 - 6; x += 4) R.linea(x, 91, x + 3, 104, H('#4a3e2e'));
  R.linea(NIX0 - 1, NIY0, NIX1, NIY0, H('#5a4840')); R.linea(NIX0 - 1, NIY0, NIX0 - 1, NIY1, H('#423434'));
  for (let k = 0; k < 6; k++) grieta(20 + k * 50, 10 + (k % 3) * 20, 40, H('#08060a'), 213 + k);
  // estalactitas, puntales de madera con su viga, el estandarte viejo del halcón, cajas, tinajas, una cuerda y arena
  for (let k = 0; k < 14; k++) { const x = 8 + k * 23 + ri(hh(k, 1, 217) * 8), L = 4 + ri(hh(k, 2, 217) * 10); for (let j = 0; j < L; j++) { const w = Math.max(0, ri((L - j) / L * 2.5)); for (let i = -w; i <= w; i++) R.pset(x + i, j, i < 0 ? H('#4a3a36') : H('#2a2026')); } }
  for (const px of [36, 146]) { R.rect(px - 3, 30, px + 3, 150, H('#3a2a1c')); R.rect(px - 3, 30, px - 2, 150, H('#5a4028')); for (let y = 36; y < 150; y += 9) R.pset(px + 1, y, H('#22180e')); }
  R.rect(28, 26, 156, 32, H('#4a3420')); R.rect(28, 26, 156, 27, H('#6a4c2e')); for (let x = 32; x < 156; x += 14) R.pset(x, 29, H('#22180e'));
  for (let y = 44; y < 92; y++) for (let x = 70; x < 104; x++) { const fr = y > 84 && ((x * 7) % 5 < 2 || y > 88 - (x % 4)); if (fr) continue; R.pset(x, y, rampa(RAM('#14301e', '#1e4a2a', '#2a5e36'), 1.4 + Math.sin(x * 0.6) * 0.5 + (hh(x, y, 218) - 0.5) * 0.6 - (y - 44) * 0.012, x, y)); }
  R.rect(68, 42, 106, 44, H('#6a4c2e')); halcon(87, 64, H('#c8a040'))(1); for (let k = 0; k < 6; k++) R.pset(72 + k * 6, 45 + (k % 2), H('#c8a040'));
  for (const [bx, by, w] of [[6, 128, 26], [10, 112, 18], [112, 134, 22]]) { R.rect(bx, by, bx + w, by + 16, H('#5a3e26')); R.rect(bx, by, bx + w, by, H('#8a6238')); R.linea(bx, by, bx + w, by + 16, H('#3a2818')); R.linea(bx + w, by, bx, by + 16, H('#3a2818')); R.rect(bx, by + 16, bx + w, by + 16, H('#24180e')); }
  for (const [jx, jy] of [[48, 140], [58, 143]]) { R.disco(jx, jy, 5, H('#6a3a22')); R.disco(jx - 1, jy - 1, 4, H('#8a5232')); R.rect(jx - 2, jy - 8, jx + 2, jy - 5, H('#6a3a22')); R.pset(jx - 3, jy - 2, H('#b07a4a')); }
  for (let q = 0; q < 18; q += 0.3) R.pset(ri(134 + Math.cos(q) * (2 + q * 0.4)), ri(160 + Math.sin(q) * (1 + q * 0.2)), H('#8a7458'));
  for (let x = 0; x < 320; x++) { const top = ri(150 + Math.sin(x * 0.05) * 3 - Math.max(0, 6 - Math.abs(x - 300) * 0.2)); for (let y = top; y < top + 3; y++) R.pset(x, y, H('#5a4a40')); }
  for (let k = 0; k < 10; k++) { const x = 60 + k * 9, y = 164 + (k % 2) * 3; R.pset(x, y, H('#2a2026')); R.pset(x + 1, y, H('#2a2026')); }
};
const s14 = (t) => {
  capa('s14', s14fijo);
  const ab = ent(t, ⟨61.5⟩, ⟨63.35⟩), off = ri(ab * 118), at = t > ⟨64.6⟩;
  if (at) { const g = tramo(t, ⟨64.6⟩, ⟨65.6⟩); for (const [x, y] of [[NIX0 + 10, 94], [NIX0 + 44, 94], [NIX0 + 78, 94], [NIX0 + 22, 122], [NIX0 + 60, 122]]) { const gx = x + ri(((t * 20) + x) % 34) - 2; if (gx < x + 30) { R.pset(gx, y + 1, H('#ffffff')); R.pset(gx + 1, y + 1, H('#e8f0d0')); } } if (g < 1) AT.anillo(R, (NIX0 + NIX1) / 2, 112, 40 + ri(g * 30), 24 + ri(g * 10), t, 1 - g); }
  // la losa que tapa el nicho y se corre a la derecha
  R.recorte([0, 0, 297, 179]); for (let y = NIY0 - 4; y < NIY1 + 2; y++) for (let x = NIX0 - 4 + off; x < NIX1 + 4 + off; x++) R.pset(x, y, rampa(RAM('#2a2228', '#3e3234', '#564640', '#6e5a4c', '#86705a'), 2.6 + (hh(x - off >> 2, y >> 1, 214) - 0.5) * 0.9 - (x - off - NIX0) * 0.004 + (Math.abs(((y + (x - off) * 0.1) % 22)) < 1 ? -1 : 0), x, y));
  R.linea(NIX0 - 4 + off, NIY0 - 4, NIX0 - 4 + off, NIY1 + 1, H('#9a8268')); R.recorte(null);
  // el pilar de roca de la derecha (la losa se mete detrás)
  rocaT(298, 50, 319, 179, CUEVA2, () => 2.6, 215);
  const pw = ent(t, ⟨60.4⟩, ⟨61.2⟩), lx = ri(lerp(30, 64, pw)), alza = ent(t, ⟨64.3⟩, ⟨64.8⟩), lmx0 = lx + 18, lmy0 = ri(130 - alza * 8);
  R.halo(lmx0, lmy0, 60 + Math.sin(t * 7) * 2, RAM('#1e1820', '#3a2e2c', '#5a4636', '#7e6446', '#a88a5a'), 1.0);
  const p = R.actor(PA.paul, lx, 152, t, { dir: 1, anda: pw > 0 && pw < 1, sostiene: [lmx0, lmy0 + 2], sonrisa: at });
  const lmx = p.mano[0], lmy = p.mano[1] - 2;
  R.disco(lmx, lmy, 3, H('#ffe8a0')); R.disco(lmx, lmy, 2, H('#fff8d8')); R.pset(lmx - 1, lmy - 1, H('#ffffff'));
  motasLuz(t, lmx - 30, lmx + 40, lmy - 30, lmy + 30, 14, H('#ffe8b0'), 216);
  // Gurney empuja la losa hasta media carrera, la suelta (sigue sola), vuelve atrás y señala el nicho
  const empuja = t < ⟨62.6⟩, vu = ent(t, ⟨62.7⟩, ⟨63.6⟩), gx = empuja ? NIX0 - 24 + Math.min(off, 54) : ri(lerp(NIX0 + 30, 142, vu));
  R.actor(DR.gurneyDR, gx, 152, t, { dir: vu > 0 && vu < 1 ? -1 : 1, anda: (empuja && ab > 0) || (vu > 0 && vu < 1), sostiene: empuja && t > ⟨61.3⟩ ? [gx + 17, 130] : undefined, sonrisa: t > ⟨63.6⟩, dedo: t > ⟨64.4⟩ && t < ⟨65.5⟩, habla: habla(t, ⟨64.5⟩, ⟨65.3⟩), enfado: empuja && ab > 0 });
};
'''
SUR6 = r'''
// ── S15 · al pie de la Muralla Escudo (fondo local, al atardecer con la tormenta detrás): el farallón de roca a la
// derecha; Gurney tira de un trineo con un cilindro y Paul empuja; en «Gurney» se vuelve sonriendo y da una palmada al
// cilindro; en «find» lo meten en la grieta del pie del muro; se enciende su luz roja con la cuenta 3, 2, 1 y salen
// corriendo a la izquierda ──
const MURO = RAM('#2a1a1e', '#3e2626', '#56342c', '#704434', '#8a583e', '#a8704a', '#c48a58');
const muroTop = (x) => 54 + Math.sin(x * 0.07) * 6 + Math.sin(x * 0.19 + 2) * 3 - (x - 120) * 0.04 + hh(x >> 2, 0, 230) * 3;
const GRX = 238;
const s15fijo = () => {
  cieloT(0, 150, RAM('#2a1a2a', '#4a2a36', '#7a3e3a', '#a8583a', '#c87a46', '#d89a5a'), [60, 120, 110, 1.0]);
  rocaT(110, 30, 319, 152, MURO, (x, y) => 2.2 + Math.sin(x * 0.11) * 0.8 + (x < 150 ? 1.4 : 0) - (y - 60) * 0.006, 231, (x, y) => x >= 110 + (152 - y) * 0.12 + Math.sin(y * 0.2) * 2 && y >= muroTop(x), 0.5);
  for (let x = 112; x < 320; x++) { const y = ri(muroTop(x)); if (x >= 110 + (152 - y) * 0.12) { R.pset(x, y, H('#e09a60')); R.pset(x, y + 1, H('#b0744a')); } }
  for (let k = 0; k < 10; k++) grieta(130 + k * 19, ri(muroTop(130 + k * 19)) + 4, 50 + (k % 3) * 20, H('#1e1216'), 232 + k);
  for (let y = 124; y < 152; y++) for (let x = GRX - 12; x < GRX + 12; x++) { const w = 10 - (y - 124) * 0.08 - Math.abs(y - 140) * 0.1; if (Math.abs(x - GRX) < w * (y - 122) / 30 + 2) R.pset(x, y, rampa(RAM('#06040a', '#0e0a10', '#18121a'), 1 + (y - 124) * 0.03, x, y)); }
  for (let y = 148; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#5a3a28', '#7a4e32', '#9a6a40', '#b8844e', '#d0a064'), 3 - (y - 148) * 0.02 + Math.sin(x * 0.4 + y * 1.6 + Math.sin(x * 0.05) * 2) * 0.5 + (hh(x, y, 233) - 0.5) * 0.5 - (x > 100 && y < 156 ? 0.6 : 0), x, y));
  for (let k = 0; k < 12; k++) { const x = ri(hh(k, 1, 234) * 300 + 10), y = ri(152 + hh(k, 2, 234) * 24); R.disco(x, y, 1 + ri(hh(k, 3, 234) * 2), H('#5a3e2e')); R.pset(x - 1, y - 1, H('#b08a64')); }
};
const s15 = (t) => {
  capa('s15', s15fijo);
  // la tormenta a la izquierda: rollos de polvo que bullen y un relámpago lejano
  for (let y = 40; y < 150; y++) for (let x = 0; x < 120; x++) { const n = Math.sin(x * 0.06 - t * 1.4 + Math.sin(y * 0.08 + t) * 2) + Math.sin(y * 0.11 + x * 0.02 + t * 0.6), a = (n - 0.2) * (1 - x / 130) * (1 - Math.abs(y - 100) / 70); if (a > di(x, y)) tin(x, y, n > 1.1 ? H('#c8945e') : H('#7a4e3a'), 0.55); }
  if (Math.sin(t * 2.3) > 0.985) for (let k = 0; k < 20; k++) R.pset(ri(40 + Math.sin(k * 2.1) * 6 + k * 0.5), 50 + k * 3, H('#fff8e8'));
  nubes(t, [0, 22, 319, 56], [H('#f0a878'), H('#b8685a'), H('#6a3a46')], [[30, 30, 44, 3], [180, 40, 36, 5], [300, 26, 30, 2]]);
  for (let k = 0; k < 3; k++) pajaro(ri(80 + ((t * 14 + k * 50) % 260)), ri(46 + k * 5 + Math.sin(t + k) * 2), t, H('#3a2030'), k);
  velos(t, 120, 152, H('#e8b080'), 0.7, 14, 4);
  for (const [mx, my] of [[150, 152], [206, 151], [292, 153], [20, 160]]) for (let k = 0; k < 6; k++) R.linea(mx, my, mx + ri(Math.cos(k * 0.6 + 0.2 + Math.sin(t * 2 + mx) * 0.1) * 6) - 3, my - ri(Math.sin(k * 0.6 + 0.2) * 6), H('#5a4028'));
  const ll = ent(t, ⟨65.65⟩, ⟨67.0⟩), mete = ent(t, ⟨68.2⟩, ⟨68.9⟩), corre = ent(t, ⟨69.25⟩, ⟨70.6⟩);
  const sx = ri(lerp(30, 176, ll));
  // el trineo y el cilindro (que pasa a la grieta)
  R.rect(sx - 2, 151, sx + 34, 152, H('#3a2a1a')); R.linea(sx - 4, 150, sx - 2, 152, H('#3a2a1a')); R.linea(sx + 36, 150, sx + 34, 152, H('#3a2a1a'));
  const cx = ri(lerp(sx + 2, GRX - 10, mete)), cy = ri(lerp(141, 138, mete));
  if (mete < 1) { R.recorte(mete > 0.7 ? [0, 0, GRX + 8, 179] : null); for (let j = 0; j < 9; j++) for (let i = 0; i < 28; i++) R.pset(cx + i, cy + j, rampa(RAM('#141a14', '#22301e', '#34462a', '#4e6238', '#7a8a52'), 3.1 - Math.abs(j - 4) * 0.7, cx + i, cy + j)); for (const bi of [3, 24]) R.linea(cx + bi, cy, cx + bi, cy + 8, H('#c8a040')); R.recorte(null); }
  if (t > ⟨68.9⟩) { const on = Math.sin(t * 10) > 0; R.pset(GRX - 2, 141, on ? H('#ff3a2a') : H('#6a1a14')); if (on) R.halo(GRX - 2, 141, 6, RAM('#3a1410', '#8a2a1a', '#e84a2a'), 1); }
  [3, 2, 1].forEach((n, k) => { const a = ⟨69.25⟩ + k * 0.38; if (t > a && t < a + 0.38) cifra(n, GRX, 116, t, a, { color: H('#ff5a3a') }); });
  // Gurney tira de la cuerda, se vuelve en «Gurney», da la palmada; luego los dos corren a la izquierda
  const gxx = corre > 0 ? ri(lerp(sx + 44, -30, corre)) : sx + 44, pxx = corre > 0 ? ri(lerp(sx - 22, -60, corre)) : sx - 22;
  const vuelto = t > ⟨67.1⟩ && corre <= 0;
  const g = R.actor(DR.gurneyDR, gxx, 152, t, { dir: corre > 0 || vuelto ? -1 : 1, anda: (ll > 0 && ll < 1) || corre > 0, sostiene: ll < 1 ? [gxx - 2, 140] : undefined, sonrisa: vuelto, dedo: t > ⟨67.4⟩ && t < ⟨68.1⟩, habla: habla(t, ⟨67.4⟩, ⟨68.2⟩) });
  if (ll < 1) R.linea(gxx - 2, 140, sx + 34, 150, H('#8a7458'));
  R.actor(PA.paul, pxx, 152, t, { dir: corre > 0 ? -1 : 1, anda: (ll > 0 && ll < 1) || corre > 0, sostiene: ll < 1 ? [pxx + 17, 140] : undefined, sonrisa: vuelto && t < ⟨68.2⟩, sorpresa: t > ⟨69.0⟩ && corre <= 0.2 });
};
// ── S16 · la Muralla y el campamento (campo muralla general): en «blast» el destello; la nube de luz sube por la brecha
// y se abre el boquete; Paul y Gurney, en la loma de delante, se tapan con los brazos y luego Gurney alza el puño ──
const s16 = (t) => {
  const o = { encuadre: 'muralla', brecha: tramo(t, ⟨70.17⟩, ⟨74.8⟩), tormenta: 0.32 + 0.12 * tramo(t, ⟨70.17⟩, ⟨75.4⟩) };
  T.campo(R, t, o);
  const fl = t > ⟨70.2⟩ && t < ⟨71.1⟩;
  R.actor(PA.paul, 70, 160, t, { dir: 1, brazos: fl, sorpresa: t > ⟨71.1⟩ && t < ⟨72.0⟩, enfado: t > ⟨72.6⟩, dedo: t > ⟨72.8⟩ && t < ⟨74.2⟩ });
  R.actor(DR.gurneyDR, 96, 160, t, { dir: t > ⟨73.4⟩ && t < ⟨74.4⟩ ? -1 : 1, brazos: fl || (t > ⟨72.0⟩ && t < ⟨72.9⟩), sonrisa: t > ⟨71.6⟩, habla: habla(t, ⟨73.4⟩, ⟨74.3⟩) });
  // dos Fremen más en la loma: se agachan con el destello y luego uno señala la brecha y la otra alza los brazos
  R.actor(PA.fremenMujer, 36, 161 + (fl ? 2 : 0), t, { dir: 1, sorpresa: fl, brazos: t > ⟨72.3⟩ && t < ⟨73.3⟩, sonrisa: t > ⟨72.3⟩ });
  R.actor(PA.fremen, 124, 161 + (fl ? 2 : 0), t, { dir: -1 + (t > ⟨71.4⟩ ? 2 : 0), sorpresa: fl || (t > ⟨71.1⟩ && t < ⟨71.6⟩), dedo: t > ⟨71.6⟩ && t < ⟨73.2⟩, habla: habla(t, ⟨71.7⟩, ⟨72.6⟩) });
  // las piedras que salta la explosión desde la brecha (arcos que caen) y la onda de polvo que corre por el llano
  const db = t - ⟨70.25⟩;
  if (db > 0 && db < 2.4) for (let k = 0; k < 26; k++) { const a = -Math.PI / 2 + (hh(k, 1, 205) - 0.5) * 2.4, v = 30 + hh(k, 2, 205) * 50, x = 117 + Math.cos(a) * v * db, y = 74 + Math.sin(a) * v * db + 34 * db * db;
    if (y > 150 || y < 22) continue; const c = k % 3 ? H('#3a2418') : H('#6a4426'); R.pset(ri(x), ri(y), c); if (k % 2) { R.pset(ri(x) + 1, ri(y), c); R.pset(ri(x), ri(y) - 1, H('#c88a52')); } tin(x - Math.cos(a) * 2, y + 2, H('#c8a070'), 0.4); }
  if (db > 0.3 && db < 2.6) { const u = (db - 0.3) / 2.3, rx = 20 + u * 150; for (let q = 0; q < Math.PI; q += 0.02) { const x = 117 + Math.cos(q) * rx, y = 140 - Math.sin(q) * rx * 0.06 + 6; if (hh(ri(x), 3, 206) > 0.3) { tin(x, y, H('#e8c898'), 0.55 * (1 - u)); tin(x, y - 1, H('#f4dcb0'), 0.35 * (1 - u)); } } }
  T.campoDelante(R, t, o);
};
// ── S17 · dentro de la tormenta (fondo local): el cielo de polvo con rollos de tres tonos que corren hacia atrás y
// relámpagos; a lo lejos, a la izquierda, dos gusanos pequeños con sus jinetes entre la arena que vuela; en primer
// término NUESTRO gusano, enorme: el lomo de anillos (piel gris rosada, placas con su filo claro y su surco) sale de la
// arena por la izquierda, sube en arco y hunde la cabeza en la ola de proa a la derecha, que rompe en espuma de polvo.
// En su lomo, de pie con las capas al viento y los garfios clavados en los surcos: Stilgar (habla), Chani (sonríe en
// «Fremen ride») y un Fremen; en «worms» el gusano se encabrita (el lomo sube, la arena le resbala por los flancos) y el
// Fremen alza los brazos; en «storm» un relámpago lo blanquea todo y los tres se agachan contra el viento ──
const PIELT = RAM('#1e1218', '#34242a', '#4e3c3e', '#6c5852', '#8c766a', '#ae9686', '#d2baa6');
// un gusano en arco (el tubo de anillos que sale de la arena, pasa por encima y vuelve a hundirse): cabeza hundida en
// x = nx (va hacia la derecha), largo len, el eje baja a «base» en los dos extremos y sube «alt» en la cresta; gr: medio
// grosor; neb: cuánto lo apaga el polvo; vel: lo que corren los anillos. Devuelve la función de la cara de arriba
const PERIODO = 12;
const gusanoArco = (t, nx, len, base, alt, gr, neb, vel, sem, pico = 0.42) => {
  const c = (x) => { const u = Math.max(0, Math.min(1, (nx - x) / len)); const w = u < pico ? 0.5 * u / pico : 0.5 + 0.5 * (u - pico) / (1 - pico); return base - alt * Math.sin(Math.PI * w); };
  const x0 = Math.max(0, Math.ceil(nx - len)), x1 = Math.min(319, Math.floor(nx)); let S = 0, cp = c(x0 - 1);
  for (let x = x0; x <= x1; x++) { const cy = c(x), sl = (c(x + 1) - c(x - 1)) / 2, n = Math.sqrt(1 + sl * sl), hv = gr * n; S += Math.sqrt(1 + (cy - cp) * (cy - cp)); cp = cy;
    for (let y = Math.max(0, Math.floor(cy - hv)); y <= Math.min(179, Math.ceil(cy + hv)); y++) { const dy = y - cy, q = dy / hv; if (q < -1 || q > 1) continue;
      const sa = S + dy * sl / n + q * q * 2.6 - t * vel, an = ((sa % PERIODO) + PERIODO) % PERIODO;
      // la luz viene de arriba: el lomo claro con su filo, el vientre en sombra; cada anillo, su surco hondo y su placa con filo
      let v = 3.3 - q * 2.3 + (hh(x >> 1, y >> 1, sem) - 0.5) * 0.5;
      if (an < 1.6) v = 0.5 + Math.max(0, -q) * 0.9; else if (an < 2.8) v += 1.3; else v -= (an - 2.8) / PERIODO * 0.9;
      if (q < -0.84) v = an < 1.6 ? 2.2 : 6.2; else if (q > 0.78) v = Math.min(v, 1.2); if (hh(x, y, sem + 1) < 0.04) v -= 0.8;
      let col = rampa(PIELT, v, x, y); if (q < -0.6 && an > 2.8) col = mez(col, H('#e8a868'), 0.18); R.pset(x, y, neb > 0 ? mez(col, H('#7a5634'), neb) : col); } }
  return (x) => { if (x < nx - len || x > nx) return 999; const cy = c(x), sl = (c(x + 1) - c(x - 1)) / 2; return cy - gr * Math.sqrt(1 + sl * sl); };
};
// un jinete diminuto de un gusano lejano (silueta con su garfio y la capa que ondea)
const jineteLejos = (x, y, t, C, k) => { x = ri(x); y = ri(y); R.rect(x, y - 4, x + 1, y, C); R.pset(x, y - 5, C); R.linea(x + 2, y - 3, x + 4, y + 1, C); R.pset(x - 1 - (Math.sin(t * 12 + k) > 0 ? 1 : 0), y - 3, C); };
const s17 = (t) => {
  // el cielo de polvo, más claro donde la tormenta deja pasar la luz; los rollos de tres tonos corren hacia atrás
  cieloT(0, 140, RAM('#1a100e', '#2a1a14', '#40281c', '#5a3a24', '#7a4e2e', '#9a683a', '#c08a4e'), [180, 74, 130, 1.5]);
  for (let L = 0; L < 3; L++) { const v = [0.9, 1.7, 2.8][L], cL = [H('#e0b078'), H('#a8744a'), H('#5a3a26')][L], cS = [H('#7a5236'), H('#4a2e1e'), H('#24160e')][L], y0 = [8, 34, 64][L], y1 = [70, 108, 136][L];
    for (let y = y0; y < y1; y++) { const za = y < 52 ? 1 : 0; for (let x = 0; x < 320; x++) { const ph = (x + t * 34 * v) * 0.03 + Math.sin(y * 0.08 + L * 1.7) * 2.4, n = Math.sin(ph) + Math.sin((y + x * 0.2) * 0.11 - t * v * 0.8) * 0.7;
      const a = (n - 0.25) * Math.sin((y - y0) / (y1 - y0) * Math.PI) * (za && x > 262 ? Math.max(0, 1 - (x - 262) / 14) : 1); if (a > di(x, y)) tin(x, y, Math.cos(ph) > 0.2 ? cL : cS, 0.6); } } }
  // los relámpagos: uno lejano en «worms» y el grande en «storm» (detrás de todo, a la derecha)
  const R1 = ⟨77.9⟩, R2 = ⟨79.1⟩, fl = Math.max(pop(t, R1, 0.22) * 0.5, pop(t, R2, 0.3), t > ⟨75.9⟩ && Math.sin(t * 3.1) > 0.97 ? 0.25 : 0);
  for (const [a, x0] of [[R1, 60], [R2, 236]]) if (t > a && t < a + 0.35) { let x = x0, y = 24; for (let k = 0; k < 24; k++) { const nx = x + (hh(k, 1, ri(a * 10)) - 0.5) * 12, ny = y + 5; R.linea(ri(x), y, ri(nx), ny, H('#fffbe8')); R.linea(ri(x) + 1, y, ri(nx) + 1, ny, H('#c8b8ff')); if (k % 6 === 3) R.linea(ri(nx), ny, ri(nx + 8), ny + 6, H('#e8e0ff')); x = nx; y = ny; if (y > 112) break; } }
  // el llano del fondo, con las dunas bajas y la arena rizada que corre hacia atrás
  dunasF([[116, 4, 0.03, 0.07, 0.4 + t * 0.6, RAM('#3a241a', '#4a3020', '#5a3c26'), false]], 1);
  for (let y = 128; y < 180; y++) for (let x = 0; x < 320; x++) { const top = 128 + Math.sin(x * 0.03 + 2) * 3; if (y < top) continue; const xs = x + t * (20 + (y - 128) * 2.2);
    R.pset(x, y, rampa(RAM('#2e1a12', '#44281a', '#5c3822', '#784a2c', '#946036'), 2.2 + Math.sin(xs * 0.5 + y * 1.4 + Math.sin(xs * 0.04) * 3) * 0.6 - (y - top) * 0.012 + (hh(x, y, 240) - 0.5) * 0.5, x, y)); }
  // los dos gusanos lejanos, en arco, con sus jinetes, entre el polvo
  const dt = t - ⟨75.37⟩;
  for (const [nx0, vx, base, len, alt, gr, neb, n, sem] of [[44, 10, 124, 54, 9, 3, 0.6, 2, 246], [186, 18, 138, 96, 17, 4, 0.48, 3, 247]]) { const nx = nx0 + dt * vx, top = gusanoArco(t, nx, len, base, alt, gr, neb, 14, sem);
    for (let j = 0; j < n; j++) { const x = nx - len * (0.3 + j * 0.12); jineteLejos(x, top(x + 1) - 1, t, mez(H('#140c08'), H('#7a5634'), neb * 0.8), j + sem); }
    for (let k = 0; k < 16; k++) { const u = (t * 1.5 + hh(k, 1, sem)) % 1; tin(nx + 2 + u * 10, base - 2 - u * 6 - hh(k, 2, sem) * 3, H('#e8c08a'), 0.7 * (1 - u)); } }
  for (let y = 108; y < 146; y++) for (let x = 0; x < 320; x++) { const n = Math.sin((x + t * 60) * 0.05 + y * 0.3) + Math.sin((x + t * 90) * 0.11 - y * 0.2) * 0.6; if (n > 0.95 && hh(x, y, 248) > 0.45) tin(x, y, H('#c8945c'), 0.35); }
  // NUESTRO gusano grande: sale de la arena a la izquierda, pasa en arco por encima (se ve el llano por debajo) y hunde la
  // cabeza en la ola de proa a la derecha; en «worms» se encabrita
  const NX = lerp(250, 272, ease(tramo(t, ⟨75.37⟩, ⟨79.74⟩))), LEN = 262, ri0 = ent(t, ⟨77.75⟩, ⟨78.3⟩) * (1 - 0.5 * ent(t, ⟨78.9⟩, ⟨79.6⟩)), rise = ri0 * 9;
  const arena = (x) => 164 + Math.sin(x * 0.09 - t * 5) * 1.5 + Math.sin(x * 0.03 + t) * 1.5;
  // la sombra del arco sobre el llano, debajo
  for (let x = ri(NX - LEN + 30); x < ri(NX - 20); x++) for (let y = 150; y < 166; y++) if (hh(x, y, 256) > 0.25) tin(x, y, H('#1a0e0a'), 0.45 * (1 - Math.abs((x - (NX - 110)) / 130)));
  const top = gusanoArco(t, NX, LEN, 186, 84 + rise, 16, 0, 30, 249);
  // la arena que le resbala por los flancos (a chorros cuando se encabrita) y la que el viento le arranca del lomo
  for (let k = 0; k < 50 + ri(ri0 * 110); k++) { const x0 = NX - 30 - hh(k, 1, 252) * 200, y0 = top(x0); if (y0 > 160) continue; const u = (t * (0.7 + hh(k, 2, 252)) + hh(k, 3, 252)) % 1; tin(x0 - u * 4 + (hh(k, 7, 252) - 0.5) * 6, y0 + 2 + u * 34, H('#e8c890'), 0.85 * (1 - u)); }
  for (let k = 0; k < 44; k++) { const x0 = NX - 20 - hh(k, 4, 252) * 200, u = (t * (1.2 + hh(k, 5, 252)) + hh(k, 6, 252)) % 1, y0 = top(x0); if (y0 > 160) continue; tin(x0 - u * 60, y0 - 2 - u * 10 + Math.sin(u * 9 + k) * 2, H('#f0d8a8'), 0.75 * (1 - u)); }
  // los jinetes: capa al viento (detrás), el actor, el garfio clavado en el surco de delante y la cuerda
  const agacha = t > ⟨79.05⟩ ? 1 : 0;
  [[DR.stilgarDR, 140, H('#5a4030')], [PA.chani, 114, H('#6a4a2e')], [PA.fremen, 88, H('#4a3a2e')]].forEach(([def, i, cc], k) => { const x = ri(NX - i), s = ri(Math.min(top(x + 4), top(x + 10))) + 1 + agacha;
    // la capa: un paño que sale de los hombros y ondea hacia atrás, con su pliegue claro y el borde en dientes
    const f1 = ri(Math.sin(t * 14 + k * 2) * 2), f2 = ri(Math.sin(t * 14 + k * 2 + 1.3) * 2), cy = s - 17;
    R.poligono([[x + 6, cy], [x + 7, cy + 9], [x - 2 + f1, cy + 12 + f2], [x - 8 + f2, cy + 9 + f1], [x - 11 + f1, cy + 4 + f2], [x - 6, cy + 1]], cc);
    R.linea(x + 5, cy + 1, x - 9 + f1, cy + 5 + f2, mez(cc, H('#e0b078'), 0.35)); R.pset(x - 4 + f2, cy + 11 + f1, mez(cc, K, 0.5)); R.pset(x - 9 + f1, cy + 8 + f2, mez(cc, K, 0.5));
    const alza = k === 2 && t > ⟨77.95⟩ && t < ⟨78.75⟩;
    const r = R.actor(def, x, s, t, { dir: 1, sostiene: alza ? undefined : [x + 15, s - 13 + agacha], brazos: alza, sonrisa: (k === 1 && t > ⟨76.8⟩) || alza, habla: k === 0 ? habla(t, ⟨75.7⟩, ⟨76.9⟩) : 0, enfado: k === 0 && agacha > 0 });
    const gx = x + 24, gy = ri(top(gx)) + 4; if (r.mano) { R.linea(r.mano[0], r.mano[1], gx, gy, H('#6a5038')); R.pset(r.mano[0] - 1, r.mano[1] - 1, H('#8a6a48')); }
    else R.linea(x + 12, gy - 7, gx, gy, H('#6a5038'));
    R.pset(gx, gy, H('#c8c8d0')); R.pset(gx + 1, gy - 1, H('#e8e8f0')); R.linea(x + 7, s - 9, gx - 2, gy + 1, H('#2a1a10')); });
  // la ola de proa: el caballón de arena que la cabeza empuja bajo tierra, con la espuma de polvo que sale hacia delante
  for (let x = ri(NX - 22); x < Math.min(320, ri(NX + 46)); x++) { const u = (x - (NX - 22)) / 68, h0 = 22 + Math.sin(x * 0.3 + t * 7) * 2 + rise * 0.6, yb = 167 - Math.sin(Math.min(1, u * 1.2) * Math.PI) * h0;
    for (let y = ri(yb); y < 172; y++) R.pset(x, y, rampa(RAM('#2e1c16', '#5a3a26', '#8a5e3a', '#b48250', '#d8a868', '#f0c888'), 4.5 - (y - yb) * 0.08 + (hh(x, y, 253) - 0.5) * 0.6 + (y - yb < 1.5 ? 1 : 0) + (Math.sin(x * 0.45 + y * 1.7 - t * 9) > 0.85 ? -0.8 : 0), x, y)); }
  for (let k = 0; k < 110; k++) { const u = (t * (0.9 + hh(k, 1, 254) * 0.8) + hh(k, 2, 254)) % 1, a = -1.9 + hh(k, 3, 254) * 1.9, r = u * (24 + hh(k, 4, 254) * 28);
    tin(NX + 14 + Math.cos(a) * r, 146 - rise * 0.5 + Math.sin(a) * r + u * u * 26, k % 3 ? H('#f4dcae') : H('#c8a070'), 0.9 * (1 - u)); }
  // la arena de delante, rizada, que corre hacia atrás y tapa los dos extremos del cuerpo
  for (let x = 0; x < 320; x++) { const yb = arena(x); for (let y = ri(yb); y < 180; y++) { const xs = x + t * 70; R.pset(x, y, rampa(RAM('#2e1a12', '#4a2c1a', '#6a4226', '#8c5a32', '#b07a44'), 3.2 - (y - yb) * 0.1 + Math.sin(xs * 0.35 + y * 1.6) * 0.6 + (y - yb < 1.2 ? 1 : 0) + (hh(x, y, 255) - 0.5) * 0.4, x, y)); } }
  // el remolino de arena donde la cola sale del suelo
  for (let k = 0; k < 30; k++) { const u = (t * 1.3 + hh(k, 1, 257)) % 1, xc = NX - LEN + 12; tin(xc + (hh(k, 2, 257) - 0.5) * 24 - u * 14, 164 - u * 12, H('#e0b880'), 0.7 * (1 - u)); }
  // las ráfagas de arena que cruzan por delante, de derecha a izquierda
  for (let k = 0; k < 60; k++) { const u = (t * 2.4 + hh(k, 1, 243)) % 1, y = ri(60 + hh(k, 2, 243) * 120), x = ri(350 - u * 400); R.linea(x, y, x + 6 + ri(hh(k, 3, 243) * 10), y, k % 3 ? H('#d8a870') : H('#f0d0a0')); }
  // el destello: trama de damero en todo el cuadro; detrás de Atom (desde x 254 e y 60) el damero se funde poco a poco en
  // un velo liso de la misma luz media, para que no le deje bordes detrás
  if (fl > 0) { const wA = (x, y) => cl1((x - 254) / 16) * cl1((60 - y) / 10);
    for (let y = 0; y < 180; y += 1) for (let x = (y & 1); x < 320; x += 2) { const w = x >= 254 && y < 60 ? wA(x, y) : 0; if (w < 1) tin(x, y, H('#fff8f0'), fl * 0.55 * (1 - w)); }
    for (let y = 0; y < 60; y++) for (let x = 254; x < 320; x++) { const w = wA(x, y); if (w > 0) tin(x, y, H('#fff8f0'), fl * 0.275 * w); } }
};
const efectos = [[⟨0.3⟩, 'viento'], [⟨3.4⟩, 'trueno'], [⟨5.3⟩, 'brillo'], [⟨7.6⟩, 'whoosh'], [⟨9.8⟩, 'whoosh'], [⟨11.2⟩, 'tapestop'], [⟨13.45⟩, 'boom'], [⟨15.8⟩, 'pasos'],
  [⟨17.25⟩, 'burbujas'], [⟨18.82⟩, 'golpecito'], [⟨19.5⟩, 'pasos'], [⟨21.3⟩, 'pasos'], [⟨24.85⟩, 'burbujas'], [⟨25.4⟩, 'brillo'], [⟨26.6⟩, 'brillo'], [⟨28.75⟩, 'whoosh'], [⟨29.8⟩, 'brillo'],
  [⟨32.9⟩, 'whoosh'], [⟨35.65⟩, 'tic'], [⟨36.4⟩, 'trueno'], [⟨39.0⟩, 'zumbido'], [⟨40.9⟩, 'brillo'], [⟨42.3⟩, 'pasos'], [⟨43.25⟩, 'golpecito'], [⟨50.7⟩, 'publico'],
  [⟨53.3⟩, 'aviso'], [⟨55.7⟩, 'motor'], [⟨59.0⟩, 'pasos'], [⟨61.6⟩, 'carro'], [⟨64.6⟩, 'brillo'], [⟨66.0⟩, 'carro'], [⟨67.5⟩, 'palmada'], [⟨69.25⟩, 'bip'], [⟨69.63⟩, 'bip'], [⟨70.01⟩, 'bip'],
  [⟨70.2⟩, 'boom'], [⟨71.2⟩, 'avalancha'], [⟨75.5⟩, 'rafaga'], [⟨77.95⟩, 'rafaga'], [⟨79.1⟩, 'trueno']];
T.rodar(E, R, [[0, s1], [⟨4.20⟩, s2], [⟨8.54⟩, s3], [⟨12.34⟩, s4], [⟨16.78⟩, s5], [⟨21.08⟩, s6], [en('secreto', 0), s7], [⟨31.08⟩, s8], [⟨38.06⟩, s9], [⟨42.10⟩, s10], [⟨46.40⟩, s11],
  [en('muralla', 0), s12], [⟨55.71⟩, s13], [⟨60.31⟩, s14], [⟨65.65⟩, s15], [⟨70.17⟩, s16], [⟨75.37⟩, s17]], { efectos, año: 2 });
'''

E['dr-sur'] = ('El sur y el Agua de Vida', '''// DR-SUR (frases 23–25), sin cartela, año 2. Diecisiete planos; cortan en la palabra de la voz inglesa:
// 1. el desierto al ocaso: Paul y Chani por la cresta; al sur late un resplandor rojo y Paul se da la vuelta («South»);
// 2. «because»: la repisa de noche; Paul mira al sur y se abre en el cielo la visión de la guerra, dos veces igual;
// 3. «a holy war»: el mapa de las estrellas; la ola de luz cruza de mundo en mundo y en «dead» sus luces se apagan;
// 4. «but when»: el sietch arrasado de lejos: destellos y humo, los ornitópteros se van; en «goes South» Paul echa a andar;
// 5. «he himself»: el pasillo del sietch del sur: bebe el Agua de Vida y en «falls» cae; el agua azul se derrama;
// 6. «only Chani»: el cuarto: Chani se arrodilla, llora en el cuenco y en «giving him» se lo acerca a la boca;
// 7. «He wakes» (golpe «secreto»): el laberinto de luz se enciende; marcos del pasado y de los futuros;
// 8. «and a secret»: el árbol de los medallones; en «daughter» el hilo rojo y en «Baron» se enciende el barón;
// 9. «which makes»: el árbol de luz desde arriba: el hilo rojo del barón a Paul; el duque se deshace en chispas;
// 10. «and with»: el consejo de guerra del sur: Paul sube a la peña en «stands»;
// 11. «speaks»: desde detrás de la gente, a contraluz: el haz se enciende en «messiah» y en «roar» todos alzan los puños
//     (puños grandes que bombean, con su filo de luz) y cae polvo del techo;
// 12. «Then»: los campos de especia: Paul señala y en «destroy» salta una X roja en cada mancha;
// 13. «the Emperor»: entre las tiendas: la nave dorada entra en diagonal desde la derecha y se posa, sale Shaddam y llegan
//     los sardaukar;
// 14. «And Paul answers»: el escondite: Gurney corre la losa y en «atomics» brillan los cilindros;
// 15. «which his old mentor»: al pie de la Muralla: meten el cilindro en la grieta; 3, 2, 1 y corren;
// 16. «blast»: la Muralla y el campamento: el destello, la nube de luz, las piedras que saltan, la onda de polvo y el
//     boquete (sin muertos); en la loma, Paul, Gurney y dos Fremen se agachan, uno señala la brecha y otra alza los brazos;
// 17. «while hundreds»: dentro de la tormenta: NUESTRO gusano enorme en arco (anillos que corren, la cabeza hundida en la
//     ola de proa) con Stilgar, Chani y un Fremen de pie en el lomo, capas al viento y garfios clavados; dos gusanos
//     lejanos con jinetes; en «worms» se encabrita y el Fremen alza los brazos; en «storm» relámpago y se agachan. Detrás
//     de Atom, el cielo queda tranquilo: los rollos de polvo se apagan antes y el destello va liso, sin damero.''',
                 _hornea('dr-sur', COMUN + MIS + SUR1 + SUR2 + SUR3 + SUR4 + SUR5 + SUR6))

# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# DR-DUELO (frases «duelo» y «guerra»)
# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
DUELO1 = r'''
// el león del emperador (bordado de oro, sin letras): una cabeza de león de frente, escalable
// la melena (M), la cara (C), las orejas (O) y los rasgos (k): ojos, nariz y hocico; 15 × 15
const LEON = ['...M.M.M.M.M...', '..MMMMMMMMMMM..', '.MMMOMMMMMOMMM.', 'MMMOOCCCCCOOMMM', '.MMCCCCCCCCCMM.', 'MMCCkCCCCCkCCMM', '.MCCCCCCCCCCCM.', 'MMCCCCkkkCCCCMM', '.MCCCCCkCCCCCM.', 'MMCCCkCkCkCCCMM', '.MMCCCCCCCCCMM.', 'MMMMCCCCCCCMMMM', '.MMMMMCCCMMMMM.', '..MMMMMMMMMMM..', '....M.M.M.M....'];
const leon = (x, y, c, s = 1) => { const cara = mez(c, H('#fff4c0'), 0.45), mel = c, ras = H('#5a1a10'), ore = mez(c, H('#8a4a1a'), 0.4);
  LEON.forEach((f, j) => { for (let i = 0; i < f.length; i++) { const ch = f[i], col = ch === 'M' ? mel : ch === 'C' ? cara : ch === 'k' ? ras : ch === 'O' ? ore : null; if (col != null) R.rect(x + i * s, y + j * s, x + i * s + s - 1, y + j * s + s - 1, col); } }); };
// la lona del pabellón: pliegues verticales con luz, sombra y un ribete
const lona = (x0, y0, x1, y1, ram, paso, sem) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const f = Math.sin((x - x0) / paso * Math.PI * 2 + Math.sin(y * 0.05) * 0.5); R.pset(x, y, rampa(ram, 2 + f * 1.2 + (hh(x >> 1, y >> 2, sem) - 0.5) * 0.4 - (y - y0) * 0.004, x, y)); } };
const lampara = (x, y, t, k) => { const sw = Math.sin(t * 1.4 + k) * 2, lx = ri(x + sw), ly = y; R.linea(x, 31, lx, ly - 5, H('#6a5a3a')); R.halo(lx, ly, 22, RAM('#2a1a14', '#5a3a20', '#a86a2a', '#f0b050'), 0.9); R.poligono([[lx - 4, ly - 4], [lx + 4, ly - 4], [lx + 2, ly + 3], [lx - 2, ly + 3]], H('#c8a040')); R.rect(lx - 1, ly - 2, lx + 1, ly + 1, H('#fff0b0')); R.pset(lx, ly + 4, H('#8a6a2a')); };
// ── D1 · dentro del pabellón del emperador (fondo local): lona de pliegues rojos y grises, lámparas de oro que se mecen,
// alfombras, la tarima con el trono de campaña y el león a la derecha, la solapa abierta a la noche a la izquierda.
// En «kills» Paul da un paso hacia el barón, que flota junto a la puerta: el barón se echa atrás y cae fuera de plano
// por abajo a la izquierda (solo se ve el polvo). En «challenges» Paul se vuelve y señala al emperador, que se levanta
// de un salto, furioso; los dos sardaukar se miran; Gurney entra por la solapa ──
const ROJO = RAM('#2a0e10', '#4a181a', '#6a2424', '#8a3428', '#a8482e'), GRIS = RAM('#3a3a46', '#56566a', '#74748a', '#9494a8', '#b4b4c4');
const d1fijo = () => {
  for (let y = 0; y < 30; y++) for (let x = 0; x < 320; x++) { const rib = Math.abs(((x - 160) / (1 + y * 0.12)) % 24) < 1.2; R.pset(x, y, rampa(ROJO, 1.2 + y * 0.03 + (rib ? -0.9 : 0) + (hh(x >> 2, y, 300) - 0.5) * 0.3, x, y)); }
  for (let k = 0; k < 8; k++) { const x0 = k * 40, ram = k % 2 ? GRIS : ROJO; lona(x0, 30, x0 + 39, 140, ram, 10, 301 + k); R.rect(x0, 30, x0 + 39, 31, H('#c8a040')); R.rect(x0, 138, x0 + 39, 140, H('#8a6a2a')); }
  R.rect(0, 28, 319, 30, H('#e8c060')); for (let x = 2; x < 320; x += 6) { R.pset(x, 32, H('#e8c060')); R.pset(x, 33, H('#a8822a')); }
  for (let y = 36; y < 136; y++) for (let x = 0; x < 34; x++) { const hz = 112; R.pset(x, y, y < hz ? rampa(RAM('#06081a', '#0c1230', '#16204a'), 2 - (y - 36) * 0.02, x, y) : rampa(RAM('#1a1420', '#2a2030', '#3a2a36'), 1 + Math.sin(x * 0.4 + y) * 0.5, x, y)); if (y < hz && hh(x, y, 302) > 0.985) R.pset(x, y, H('#e8e8ff')); }
  R.poligono([[34, 36], [44, 36], [40, 136], [34, 136]], H('#56566a')); R.linea(44, 36, 40, 136, H('#c8a040'));
  for (let y = 140; y < 180; y++) for (let x = 0; x < 320; x++) { const bx = Math.min(Math.abs(x - 140) - 70, 0), rx = (x - 70) % 16 - 8, ry = (y - 140) % 12 - 6, rom = Math.abs(rx) + Math.abs(ry) * 1.3;
    R.pset(x, y, x > 70 && x < 210 && y > 146 ? (Math.min(x - 71, 209 - x, y - 147) < 2 ? H('#c8a040') : rom < 3 ? H('#e8c060') : rom < 5 ? H('#2a3a6a') : H('#6a1e20')) : rampa(RAM('#2a1a14', '#3a261a', '#4a3220', '#5e4028'), 1.6 + Math.sin(x * 0.2 + y) * 0.3 + (hh(x, y, 303) - 0.5) * 0.5, x, y)); }
  for (let k = 0; k < 3; k++) { const y0 = 128 + k * 6; R.rect(222 - k * 4, y0, 306 + k * 4, y0 + 5, k % 2 ? H('#5a4028') : H('#7a5634')); R.rect(222 - k * 4, y0, 306 + k * 4, y0, H('#c8a040')); }
  R.poligono([[248, 128], [248, 92], [254, 86], [262, 90], [270, 86], [276, 92], [276, 128]], H('#c8a040')); R.poligono([[251, 126], [251, 95], [273, 95], [273, 126]], H('#8a2424')); leon(255, 100, H('#e8c060'), 1);
  for (const bx of [224, 300]) { R.rect(bx - 9, 52, bx + 9, 53, H('#c8a040')); R.rect(bx - 8, 54, bx + 8, 84, H('#6a1e20')); R.rect(bx - 8, 54, bx - 7, 84, H('#8a2a28')); R.rect(bx, 50, bx + 1, 128, H('#5a4028')); }
};
const d1 = (t) => {
  capa('d1', d1fijo);
  for (const bx of [224, 300]) { const f = ri(Math.sin(t * 2 + bx) * 1); for (let x = bx - 8; x <= bx + 8; x += 2) R.rect(x, 84, x, 86 + ((x + f) & 1), H('#c8a040')); leon(bx - 7, 62, H('#e8c060'), 1); }
  lampara(80, 52, t, 0); lampara(160, 46, t, 1); lampara(200, 54, t, 2);
  for (const [bx, by] of [[214, 126], [310, 126]]) { R.rect(bx - 3, by, bx + 3, by + 6, H('#6a5030')); llama(bx, by, t, 16, 1, bx); }
  // el emperador y sus sardaukar
  const levanta = t > ⟨3.8⟩, sal = ri(Math.sin(tramo(t, ⟨3.8⟩, ⟨4.2⟩) * Math.PI) * 5);
  R.actor(DR.sardaukarDR, 230, 128, t, { dir: t > ⟨1.0⟩ && t < ⟨2.6⟩ ? -1 : 1, sorpresa: t > ⟨1.0⟩ && t < ⟨2.0⟩ });
  R.actor(PA.shaddam, 256, 128, t, { dir: -1, salto: sal, enfado: levanta, sorpresa: t > ⟨1.0⟩ && t < ⟨3.0⟩, dedo: t > ⟨4.4⟩ && t < ⟨5.4⟩, habla: habla(t, ⟨4.3⟩, ⟨5.5⟩) });
  R.actor(DR.sardaukarDR, 286, 128, t, { dir: -1, sorpresa: t > ⟨1.0⟩ && t < ⟨2.0⟩, enfado: levanta });
  // el barón flota junto a la puerta; en «kills» se echa atrás y cae fuera de plano
  const cae = ent(t, ⟨0.9⟩, ⟨2.0⟩), bx = ri(lerp(62, -6, cae)), by = ri(146 - Math.sin(t * 2) * 2 + cae * cae * 70);
  if (by < 200) { R.halo(bx + 8, 160, 10 * (1 - cae), RAM('#2a1a14', '#3a261a'), 0.6); R.actor(DR.baronDR, bx, by, t, { dir: 1, sorpresa: t > ⟨0.75⟩, brazos: t > ⟨0.9⟩ }); }
  const po = tramo(t, ⟨1.95⟩, ⟨2.8⟩); if (po > 0 && po < 1) for (let k = 0; k < 14; k++) tin(4 + k * 3 + Math.sin(k) * 3, 178 - po * 16 - hh(k, 1, 310) * 6, H('#8a7a6a'), 0.7 * (1 - po));
  // Paul: un paso hacia el barón; luego se vuelve y señala al emperador
  const pw = ent(t, ⟨0.55⟩, ⟨0.95⟩), vu = t > ⟨2.95⟩;
  R.actor(PA.paul, ri(lerp(112, 96, pw)), 156, t, { dir: vu ? 1 : -1, anda: pw > 0 && pw < 1, dedo: (t > ⟨0.7⟩ && t < ⟨1.4⟩) || (t > ⟨3.0⟩ && t < ⟨5.2⟩), enfado: !vu, habla: habla(t, ⟨3.1⟩, ⟨4.6⟩) });
  const gw = ent(t, ⟨2.6⟩, ⟨3.6⟩); if (gw > 0) R.actor(DR.gurneyDR, ri(lerp(10, 54, gw)), 158, t, { dir: 1, anda: gw < 1, sorpresa: t > ⟨3.7⟩ && t < ⟨4.4⟩ });
};
// ── D2 · la tarima del trono, de frente (fondo local): el gran tapiz con el león de oro entre dos columnas doradas,
// candelabros; el emperador y la princesa Irulan arriba; Paul al pie; Chani y Stilgar a la izquierda, en primer
// término. En «Chani» Paul la mira; en «demands» se vuelve y señala a Irulan; en «daughter» el emperador se sorprende,
// en «Irulan» ella también; Chani baja la cabeza y aparta la mirada ──
const d2fijo = () => {
  lona(0, 0, 319, 132, GRIS, 12, 320);
  for (let y = 10; y < 112; y++) for (let x = 104; x < 236; x++) { const b = Math.min(x - 104, 235 - x, y - 10, 111 - y); R.pset(x, y, b < 2 ? H('#e8c060') : b < 5 ? rampa(RAM('#5a1418', '#7a2024'), 1 + ((x + y) % 4 < 2 ? 0.6 : 0), x, y) : rampa(ROJO, 2.4 + Math.sin(x * 0.3) * 0.3 + (hh(x >> 1, y >> 1, 321) - 0.5) * 0.5, x, y)); }
  for (let x = 106; x < 234; x += 4) { R.rect(x, 112, x + 1, 116, H('#c8a040')); }
  leon(148, 36, H('#e8c060'), 3);
  for (const cx of [92, 248]) { for (let y = 14; y < 132; y++) for (let x = cx - 6; x <= cx + 6; x++) R.pset(x, y, rampa(RAM('#6a4a1a', '#a8822a', '#c8a040', '#e8c060', '#fff0b0'), 2.2 + Math.cos((x - cx) / 6 * 1.4) * 1.6 - (Math.abs(x - cx) > 5 ? 1 : 0), x, y)); R.rect(cx - 8, 10, cx + 8, 14, H('#e8c060')); R.rect(cx - 8, 128, cx + 8, 132, H('#a8822a')); }
  for (let k = 0; k < 3; k++) { const y0 = 132 + k * 6; R.rect(60 - k * 10, y0, 280 + k * 10, y0 + 5, k % 2 ? H('#5a4028') : H('#7a5634')); R.rect(60 - k * 10, y0, 280 + k * 10, y0, H('#c8a040')); }
  R.poligono([[154, 132], [154, 88], [161, 80], [170, 86], [179, 80], [186, 88], [186, 132]], H('#c8a040')); R.poligono([[157, 130], [157, 92], [183, 92], [183, 130]], H('#8a2424'));
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#2a1a14', '#3a261a', '#4a3220', '#5e4028'), 1.8 + Math.sin(x * 0.25 + y * 1.1) * 0.3 + (hh(x, y, 322) - 0.5) * 0.5, x, y));
  for (let y = 156; y < 180; y++) for (let x = 0; x < 80; x++) { const rx = x % 12 - 6, ry = (y - 156) % 10 - 5; R.pset(x, y, Math.abs(rx) + Math.abs(ry) < 3 ? H('#c8a040') : (x + y) % 2 ? H('#2a3a6a') : H('#24305a')); }
};
const d2 = (t) => {
  capa('d2', d2fijo);
  for (const [cx, cy] of [[70, 118], [270, 118]]) { R.rect(cx - 1, cy, cx + 1, cy + 14, H('#a8822a')); R.rect(cx - 5, cy, cx + 5, cy + 1, H('#c8a040')); for (const dx of [-4, 0, 4]) llama(cx + dx, cy - 1, t, dx === 0 ? 14 : 0, 0.7, cx + dx); }
  motasLuz(t, 104, 236, 20, 110, 16, H('#ffe8b0'), 323);
  const demanda = t > ⟨7.36⟩, hija = t > ⟨8.4⟩, nombre = t > ⟨9.36⟩;
  R.actor(PA.shaddam, 162, 132, t, { sorpresa: hija && t < ⟨9.6⟩, enfado: t > ⟨9.6⟩, habla: habla(t, ⟨9.8⟩, ⟨10.7⟩), dir: t > ⟨8.6⟩ ? -1 : 1 });
  const iw = ent(t, ⟨9.45⟩, ⟨10.1⟩);
  R.actor(PA.irulan, ri(lerp(206, 192, iw)), 132, t, { dir: -1, anda: iw > 0 && iw < 1, sorpresa: nombre && t < ⟨10.2⟩, triste: t > ⟨10.2⟩ });
  R.actor(DR.sardaukarDR, 232, 132, t, { dir: t > ⟨7.5⟩ && t < ⟨9.0⟩ ? -1 : 1, sorpresa: t > ⟨7.4⟩ && t < ⟨7.9⟩ });
  for (let x = 106; x < 234; x += 4) { const sw = ri(Math.sin(t * 2.2 + x * 0.2) * 1.2); R.rect(x + sw, 116, x + 1 + sw, 118, H('#c8a040')); }
  if (t > ⟨9.4⟩ && t < ⟨10.6⟩) R.bocadillo(204, 104 - ri(pop(t, ⟨9.4⟩, 0.25) * 3), { icono: '!' });
  const pw = ent(t, ⟨5.7⟩, ⟨6.9⟩);
  R.actor(PA.paul, ri(lerp(78, 112, pw)), 156, t, { anda: pw > 0 && pw < 1, dir: t > ⟨6.95⟩ && t < ⟨7.3⟩ ? -1 : 1, dedo: demanda && t < ⟨9.9⟩, habla: habla(t, ⟨7.3⟩, ⟨9.0⟩), enfado: demanda });
  const sw2 = ent(t, ⟨8.3⟩, ⟨9.0⟩);
  R.actor(DR.stilgarDR, ri(lerp(44, 58, sw2)), 166, t, { dir: 1, anda: sw2 > 0 && sw2 < 1, sorpresa: t > ⟨7.5⟩ && t < ⟨8.2⟩, enfado: t > ⟨9.0⟩ });
  R.actor(PA.chani, 18, 168, t, { dir: t > ⟨9.8⟩ ? -1 : 1, triste: t > ⟨7.6⟩, sorpresa: t > ⟨6.5⟩ && t < ⟨7.0⟩ });
};
// ── D3 · el cielo de la noche sobre el campamento (fondo local): la Muralla con su boquete, las tiendas con las
// puertas encendidas, y en el cielo las naves de las Grandes Casas, quietas, esperando. En «marrying» dos anillos de
// oro suben del pabellón y en «takes it» se funden en una corona que brilla; en «great houses» se encienden una a una
// las luces de las naves; tres Fremen miran arriba desde la duna y uno señala ──
const NAVES = [[70, 54, 1.4, '#8ac8ff'], [170, 34, 0.8, '#c8a0ff'], [228, 70, 1.6, '#a0ffc8'], [118, 88, 0.7, '#ffd8a0'], [276, 102, 0.75, '#ffffff'], [36, 100, 0.6, '#ffa0a0'], [186, 104, 0.55, '#a0e8ff']];
const d3fijo = () => { cieloT(0, 150, RAM('#04040e', '#080a1c', '#0e1230', '#181a44', '#2a2252', '#4a2c5a'), [160, 150, 160, 1.0]);
  for (let y = 0; y < 150; y++) for (let x = 0; x < 320; x++) { const b = Math.abs((y - 40) - (x - 160) * 0.25) / 18, n = hh(x >> 1, y >> 1, 330); if (b < 1 && n > 0.45 + b * 0.5) tin(x, y, H('#3a3a6a'), 0.4 * (1 - b)); }
  estrellasF(150, 220, 331, [H('#4a4a6a'), H('#c8c8e8')]);
  for (let x = 0; x < 320; x++) { const top = ri(112 + Math.sin(x * 0.05) * 6 + Math.sin(x * 0.17) * 3 + (Math.abs(x - 84) < 12 ? (12 - Math.abs(x - 84)) * 2.2 : 0)); for (let y = top; y < 142; y++) R.pset(x, y, rampa(RAM('#06060c', '#0c0c16', '#141422'), 1 + (hh(x >> 1, y >> 1, 332) - 0.5) * 0.8 + (y === top ? 1.4 : 0), x, y)); }
  for (let k = 0; k < 13; k++) { const x = 8 + k * 24 + (k % 2) * 6, w = 14 + (k % 3) * 4, y = 140 - (k % 2) * 3; R.poligono([[x - w / 2, y], [x, y - 10 - (k % 3)], [x + w / 2, y]], H('#16141e')); R.linea(x - w / 2, y, x, y - 10 - (k % 3), H('#2a2836')); R.rect(x - 1, y - 4, x + 1, y, H('#e8a040')); }
  R.poligono([[184, 142], [196, 126], [212, 122], [228, 126], [240, 142]], H('#1e1820')); R.linea(196, 126, 212, 122, H('#4a3a3a')); R.linea(212, 122, 228, 126, H('#4a3a3a')); R.rect(209, 134, 215, 142, H('#f0b050'));
  for (let y = 142; y < 180; y++) for (let x = 0; x < 320; x++) { const top = 146 + Math.sin(x * 0.02 + 1) * 4 + (x < 120 ? 0 : (x - 120) * 0.04); if (y < top) { if (y >= 142) R.pset(x, y, rampa(RAM('#1a1420', '#241c2a', '#2e2434'), 1.5 + (hh(x, y, 333) - 0.5), x, y)); continue; } R.pset(x, y, rampa(RAM('#140e14', '#20161c', '#2e2026', '#3e2c30'), 2 - (y - top) * 0.03 + Math.sin(x * 0.4 + y * 1.5) * 0.4 + (hh(x, y, 334) - 0.5) * 0.4, x, y)); } };
const d3 = (t) => {
  capa('d3', d3fijo);
  titilan(t, 140, 40, 335, H('#ffffff'));
  NAVES.forEach(([x, y, s, c], k) => { const on = ent(t, ⟨13.84⟩ + k * 0.14, ⟨14.0⟩ + k * 0.14); nave(x + Math.sin(t * 0.3 + k) * 2, y + Math.sin(t * 0.5 + k * 2) * 1, s, mez(H('#6a6e8e'), H(c), 0.4 + on * 0.6), t, k, 0, 0.2 + on * 0.3, k % 2 ? -1 : 1, NAVEL);
    if (on > 0 && on < 1) AT.anillo(R, x, y, ri(26 * s), ri(8 * s), t, on); });
  // las lanzaderas que van y vienen entre las naves (un punto de luz con su estela)
  for (let k = 0; k < 4; k++) { const [a, b] = [[0, 2], [2, 1], [3, 4], [5, 0]][k], u = ((t - ⟨10.84⟩) * 0.22 + k * 0.27) % 1, e = ease(u), x = lerp(NAVES[a][0], NAVES[b][0], e), y = lerp(NAVES[a][1], NAVES[b][1], e) - Math.sin(u * Math.PI) * 6;
    for (let j = 1; j < 6; j++) { const e2 = ease(Math.max(0, u - j * 0.012)); tin(lerp(NAVES[a][0], NAVES[b][0], e2), lerp(NAVES[a][1], NAVES[b][1], e2) - Math.sin(Math.max(0, u - j * 0.012) * Math.PI) * 6, H('#a8b0e0'), 0.5 - j * 0.08); }
    R.pset(ri(x), ri(y), H('#ffffff')); if (Math.sin(t * 9 + k) > 0) R.pset(ri(x) + 1, ri(y), H('#ff8a6a')); }
  // los dos anillos de oro que suben del pabellón y se funden en una corona
  const su = ent(t, ⟨11.2⟩, ⟨12.3⟩), fu = t > ⟨12.36⟩, fin = 1 - ent(t, ⟨14.6⟩, ⟨15.4⟩);
  if (su > 0 && !fu) for (const d of [-1, 1]) { const rx = ri(212 + d * 10 * (1 - su)), ry = ri(120 - su * 36); for (let q = 0; q < 6.28; q += 0.3) R.pset(ri(rx + Math.cos(q) * 4), ri(ry + Math.sin(q) * 4), H('#e8c060')); R.pset(rx, ry - 4, H('#fff4c0')); }
  if (fu && fin > 0) { R.halo(212, 86, 18 * fin, RAM('#2a2010', '#6a5020', '#c8a040', '#fff0b0'), 1.1); R.icono('corona', 205, ri(80 - pop(t, ⟨12.36⟩, 0.3) * 3), H('#ffe08a'), H('#5a4010'), 3); if (t < ⟨13.0⟩) AT.anillo(R, 212, 86, 12 + ri(tramo(t, ⟨12.36⟩, ⟨13.0⟩) * 16), 6 + ri(tramo(t, ⟨12.36⟩, ⟨13.0⟩) * 6), t, 1); }
  R.actor(PA.fremen, 30, 162, t, { dir: 1, dedo: t > ⟨14.1⟩ && t < ⟨15.4⟩, sorpresa: t > ⟨13.9⟩ && t < ⟨14.4⟩ });
  R.actor(PA.fremenMujer, 52, 163, t, { dir: 1, sorpresa: t > ⟨12.4⟩ && t < ⟨13.0⟩ });
  R.actor(DR.stilgarDR, 290, 166, t, { dir: -1, habla: habla(t, ⟨14.5⟩, ⟨15.6⟩), enfado: t > ⟨14.2⟩ });
};
'''
DUELO2 = r'''
// ── D4 · el duelo de cerca (campo duelo cerca): Paul y Feyd-Rautha en SILUETA contra la luna grande, con un filo de luz;
// se rondan; en «knives» Feyd se lanza y chocan las hojas (chispa); en «champion» ataca Paul (otra chispa). El corro
// alza los brazos. GAG: en primer término, Atom asoma por detrás de una tienda con los dedos abiertos delante de los
// ojos; en cada choque los cierra y se encoge ──
const SIL = H('#0a0a16'), FILO = H('#eef2ff');
// el cuchillo: el puño oscuro y una hoja larga que brilla (un destello que recorre el filo y una estrella en la punta)
// (la hoja es de acero oscuro con el filo claro: se lee igual contra la luna blanca que contra la noche)
const cuchillo = (x, y, dir, t = 0) => { R.linea(x - dir, y + 1, x + dir * 2, y - 1, SIL); R.linea(x + dir, y - 2, x + dir, y + 1, H('#8a6a3a')); R.linea(x + dir * 2, y, x + dir * 11, y - 5, H('#2a3048')); R.linea(x + dir * 2, y + 1, x + dir * 10, y - 4, H('#1a1e30')); R.linea(x + dir * 2, y - 1, x + dir * 11, y - 6, H('#bfe4ff'));
  const u = (t * 1.3 + x * 0.01) % 1; if (u < 0.4) { const g = ri(u / 0.4 * 8); R.pset(x + dir * (3 + g), y - 2 - ri(g * 0.56), H('#ffffff')); R.pset(x + dir * (3 + g), y - 1 - ri(g * 0.56), H('#8ac8ff')); }
  if (Math.sin(t * 5 + x) > 0.55) { const tx = x + dir * 11, ty = y - 6; tin(tx - 1, ty, H('#ffffff'), 0.8); tin(tx + 1, ty, H('#ffffff'), 0.8); tin(tx, ty - 1, H('#ffffff'), 0.8); tin(tx, ty + 1, H('#ffffff'), 0.8); } };
const chispa = (x, y, t, a) => { const u = tramo(t, a, a + 0.35); if (u <= 0 || u >= 1) return; R.halo(x, y, 6 * (1 - u) + 2, RAM('#2a2a3a', '#8a8aa8', '#fff8e0'), 1.4); for (let k = 0; k < 10; k++) { const q = k / 10 * 6.28, r = 2 + u * 12; R.pset(ri(x + Math.cos(q) * r), ri(y + Math.sin(q) * r * 0.8 + u * u * 6), k % 2 ? H('#fff4c0') : H('#ffb040')); } };
const tienda = (x0, t) => { for (let y = 84; y < 180; y++) { const x1 = ri(x0 + 18 + (y - 84) * 0.42); for (let x = 0; x <= x1; x++) R.pset(x, y, rampa(RAM('#2a2a36', '#3e3e50', '#56566c', '#707088'), 2 + Math.sin(x * 0.5 + y * 0.02) * 0.6 - (x1 - x < 3 ? 1.2 : 0) + (hh(x >> 1, y >> 2, 340) - 0.5) * 0.4 - (y - 84) * 0.006, x, y)); R.pset(x1, y, H('#c8a040')); R.pset(x1 - 1, y, H('#8a6a2a')); }
  for (let x = 0; x < 64; x++) { R.pset(x, 84 + ri(x * 0.15), H('#c8a040')); } for (let y = 130; y < 180; y += 6) R.pset(x0 + 18 + ri((y - 84) * 0.42) - 4, y, H('#2a2a36')); R.linea(x0 + 4, 92, x0 + 50, 180, H('#8a7458')); };
// el gag (desde la pasada de calidad, con las manos del canon): Atom asoma junto a la tienda con los brazos canónicos
// (T.brazo desde los hombros, los codos metidos tras la lona) y las manos de 14 px delante de los ojos; entre golpes las
// separa y mira por la rendija (se le ven los ojos), y en cada choque las junta de golpe y tiembla. Los
// bracitos del sprite se borran (se repone lo que había debajo) para que no tenga cuatro manos
const atomTapa = (x, s, t) => { const c = Math.max(ent(t, ⟨17.25⟩, ⟨17.4⟩) * (1 - ent(t, ⟨17.95⟩, ⟨18.3⟩)), ent(t, ⟨18.45⟩, ⟨18.6⟩) * (1 - ent(t, ⟨19.1⟩, ⟨19.45⟩)));
  const cierra = c > 0.6, tiembla = cierra ? ri(Math.sin(t * 40)) : 0, B = R.buf, antes = B.slice();
  const a = AT.atom(R, x + tiembla, s, t, { s: 2, dir: 1, pose: 'quieto', cara: 'sorpresa' }), cx = ri(a.centro[0]), cy = ri(a.centro[1]);
  const BR = new Set([H('#1a1424'), H('#f4e6c8'), H('#ffffff')]);
  for (let y = cy + 3; y <= Math.min(179, cy + 16); y++) for (let xx = Math.max(0, cx - 18); xx <= Math.min(319, cx + 18); xx++) { const dx = xx - cx + 0.5, dy = y - cy + 0.5, i = y * 320 + xx;
    if (dx * dx + dy * dy < 110 || (y >= cy + 8 && Math.abs(dx) <= 7.5)) continue; if (BR.has(B[i])) B[i] = antes[i]; }
  // las manos: abiertas, una rendija de 10 px entre las puntas de los dedos (se ven los dos ojos) (tiemblan un poco, nerviosas); cerradas, se solapan
  const ab = 1 - c, j = cierra ? 0 : ri(Math.sin(t * 5) * 0.7), hy = cy - 1;
  const xl = ri(cx - 12 - ab * 5) + tiembla, xr = ri(cx + 12 + ab * 7) + tiembla;
  T.brazo(R, cx - 8, cy + 6, xl, hy + j, '#f4e6c8', 1, { codo: [cx - 18, cy + 9], sombra: false, puno: '#ffffff' });
  T.brazo(R, cx + 8, cy + 6, xr, hy - j, '#f4e6c8', -1, { codo: [cx + 18, cy + 9], sombra: false, puno: '#ffffff' }); };
const d4 = (t) => {
  const o = { encuadre: 'duelo', camara: 'cerca', corro: 0.4 + 0.5 * (pop(t, ⟨17.8⟩, 0.8) + pop(t, ⟨18.75⟩, 0.8)) };
  T.campo(R, t, o);
  // el contraluz: la luna y las hogueras del corro aclaran el aire detrás de los dos, para que sus siluetas se recorten
  for (let y = 100; y < 156; y++) for (let x = 92; x < 222; x++) { const d = Math.hypot((x - 156) / 64, (y - 136) / 26); if (d < 1 && (1 - d) * 1.3 > di(x, y)) tin(x, y, H('#dfe4f4'), 0.42 * (1 - d * 0.6)); }
  for (let k = 0; k < 22; k++) { const u = (t * 0.6 + hh(k, 1, 342)) % 1; tin(120 + hh(k, 2, 342) * 76 + Math.sin(u * 6 + k) * 3, 150 - u * 10, H('#f0f0ff'), 0.6 * (1 - u)); }
  // se rondan; en «knives» Feyd salta con el cuchillo en alto y Paul para el golpe agachado (chispa); en «champion» Paul
  // se lanza bajo y Feyd retrocede (otra chispa)
  const ro = Math.sin((t - ⟨16.0⟩) * 1.8), lf = ent(t, ⟨17.45⟩, ⟨17.8⟩) * (1 - ent(t, ⟨18.05⟩, ⟨18.4⟩)), lp = ent(t, ⟨18.45⟩, ⟨18.75⟩) * (1 - ent(t, ⟨19.05⟩, ⟨19.5⟩));
  const px = ri(128 + ro * 4 + lp * 9 - lf * 3), fx = ri(166 - ro * 4 - lf * 10 + lp * 4), fs = ri(Math.sin(lf * Math.PI) * 6);
  const pMano = lf > 0.3 ? [px + 15, 128] : lp > 0.2 ? [px + 19, 140] : [px + 16, ri(138 + Math.sin(t * 3) * 2)];
  const fMano = lf > 0.05 ? [fx - 3, ri(118 + lf * 6) - fs] : lp > 0.3 ? [fx - 2, 126] : [fx - 3, ri(130 + Math.sin(t * 3 + 1) * 2)];
  const P = silueta(() => R.actor(PA.paul, px, 150, t, { dir: 1, sostiene: pMano }), px - 6, 104, px + 28, 152, SIL, FILO);
  const F = silueta(() => R.actor(DR.feydDR, fx, 150 - fs, t, { dir: -1, sostiene: fMano, salto: 0 }), fx - 12, 100, fx + 22, 152, SIL, FILO);
  if (P && P.mano) cuchillo(P.mano[0], P.mano[1], 1, t); if (F && F.mano) cuchillo(F.mano[0], F.mano[1], -1, t);
  // las sombras en el suelo, hacia nosotros (la luz viene de detrás)
  for (const [x0, w] of [[px + 2, 14], [fx + 1, 14]]) for (let i = 0; i < w; i++) { tin(x0 + i, 151, K, 0.5); tin(x0 + i - 1, 152, K, 0.35); }
  chispa(ri((px + fx) / 2 + 9), 124, t, ⟨17.8⟩); chispa(ri((px + fx) / 2 + 9), 134, t, ⟨18.75⟩);
  T.campoDelante(R, t, o);
  // el gag de Atom (de «fights» a «champion»)
  const as = ent(t, ⟨16.3⟩, ⟨16.75⟩) * (1 - ent(t, ⟨19.2⟩, ⟨19.7⟩));
  if (as > 0) atomTapa(ri(lerp(44, 82, as)), 178, t);
  tienda(14, t);
};
// ── D5 · el claro del duelo (campo duelo general), de noche: Paul en el centro del círculo alza el cuchillo en «wins»
// y el corro alza los brazos (de Feyd no se ve nada); Irulan baja de la tarima y en «agrees» inclina la cabeza; en
// «condition» señala a su padre; en «spares» Paul baja el brazo y asiente; el emperador se hunde. Chani mira desde
// la izquierda, triste ──
const reverencia = (def, x, s, t, o, u) => { const cap = capturar(() => R.actor(def, 2, 33, t, { quieto: true, ...o }), 22, 34), dir = o.dir ?? 1, cuello = 33 - (def.altoCuerpo ?? 10) + 1;
  // las piernas quietas; el tronco se dobla por la cintura (cuanto más arriba, más avanza y baja) y la cabeza se inclina
  const cint = cuello + ri((def.altoCuerpo ?? 10) * 0.55);
  for (const [cx, cy, c] of cap.px) if (cy >= cint) R.pset(x - 2 + cx, s - 33 + cy, c);
  for (const [cx, cy, c] of cap.px) if (cy >= cuello && cy < cint) { const f = (cint - cy) / Math.max(1, cint - cuello); R.pset(x - 2 + cx + ri(dir * u * 2 * f), s - 33 + cy + ri(u * 1.5 * f), c); }
  for (const [cx, cy, c] of cap.px) if (cy < cuello) R.pset(x - 2 + cx + ri(dir * u * 4), s - 33 + cy + ri(u * 4), c); };
const d5 = (t) => {
  const gana = t > ⟨19.78⟩, o = { encuadre: 'duelo', corro: gana ? 0.6 + 0.4 * (1 - tramo(t, ⟨21.0⟩, ⟨24.0⟩)) : 0.3 };
  T.campo(R, t, o);
  R.actor(PA.shaddam, 266, 146, t, { dir: -1, triste: t > ⟨23.9⟩, sorpresa: t > ⟨19.9⟩ && t < ⟨20.6⟩, habla: habla(t, ⟨22.4⟩, ⟨23.2⟩) });
  const iw = ent(t, ⟨20.1⟩, ⟨20.9⟩), ix = ri(lerp(244, 214, iw)), is = ri(lerp(146, 150, iw)), inc = ent(t, ⟨20.95⟩, ⟨21.25⟩) * (1 - ent(t, ⟨21.9⟩, ⟨22.2⟩));
  if (inc > 0.02) { reverencia(PA.irulan, ix, is, t, { dir: -1 }, inc); if (t < ⟨21.8⟩) AT.anillo(R, ix + 7, is - 14, 12, 4, t, inc * (1 - tramo(t, ⟨21.2⟩, ⟨21.8⟩))); }
  else R.actor(PA.irulan, ix, is, t, { dir: t > ⟨22.35⟩ && t < ⟨23.5⟩ ? 1 : -1, anda: iw > 0 && iw < 1, dedo: t > ⟨22.4⟩ && t < ⟨23.4⟩, habla: habla(t, ⟨22.3⟩, ⟨23.6⟩), triste: t > ⟨23.6⟩ });
  R.actor(PA.chani, 46, 152, t, { dir: 1, triste: true });
  R.actor(DR.stilgarDR, 68, 150, t, { dir: 1, brazos: t > ⟨19.9⟩ && t < ⟨20.9⟩, sonrisa: gana });
  const pa = t > ⟨19.75⟩ && t < ⟨21.0⟩, baja = t > ⟨23.92⟩, pdir = t > ⟨20.6⟩ ? 1 : -1;
  const p = R.actor(PA.paul, 128, 152, t, { dir: pdir, brazos: pa, sostiene: !pa ? (baja ? [pdir > 0 ? 142 : 130, 140] : true) : undefined, sonrisa: baja, habla: habla(t, ⟨24.0⟩, ⟨25.0⟩) });
  if (!pa && p.mano) cuchillo(p.mano[0], p.mano[1], pdir, t);
  if (pa) AT.anillo(R, 135, 128, 12 + ri(tramo(t, ⟨19.78⟩, ⟨20.6⟩) * 20), 4, t, 1 - tramo(t, ⟨19.78⟩, ⟨20.6⟩));
  T.campoDelante(R, t, o);
};
'''
DUELO3 = r'''
// ── D6 · el planeta desde el espacio (planeta orbita general) con la flota de las Grandes Casas alrededor: en «refused»
// sus luces pasan una a una a rojo y se encienden los motores; las naves se dan la vuelta y empiezan a moverse ──
const FLOTA = [[72, 142, 1.3, '#8ac8ff', 1], [232, 44, 0.55, '#c8a0ff', -1], [262, 128, 0.85, '#a0ffc8', -1], [96, 34, 0.5, '#ffd8a0', 1], [196, 158, 0.7, '#ffffff', 1], [36, 78, 0.5, '#ffa0a0', 1], [250, 86, 0.45, '#a0e8ff', -1]];
const d6 = (t) => {
  T.planeta(R, t, { encuadre: 'orbita' });
  FLOTA.forEach(([x, y, s, c, dir], k) => { const rj = ent(t, ⟨26.67⟩ + k * 0.18, ⟨26.9⟩ + k * 0.18), mo = ent(t, ⟨27.6⟩ + k * 0.12, ⟨28.2⟩ + k * 0.12), vira = t > ⟨28.3⟩ + k * 0.1, d = vira ? -dir : dir, av = tramo(t, ⟨28.4⟩ + k * 0.1, ⟨30.0⟩) * 16 * s;
    nave(x - d * av, y, s, H(c), t, k, rj, 0.15 + mo * 0.9, d); if (rj > 0 && rj < 1) AT.anillo(R, x, y, ri(26 * s), ri(8 * s), t, 1 - rj); });
};
// ── D7 · el amanecer en la brecha (fondo local): Paul en lo alto de una peña entre dos estandartes que ondean, la
// Muralla rota detrás y el cielo rosa; en «order» alza el brazo; en «feared» lo baja y duda; en «freemen» lo alza otra
// vez y la multitud de delante (siluetas con ojos azules) alza los puños y echa a correr ──
const d7fijo = () => { cieloT(0, 140, RAM('#2a1a3a', '#5a2a4a', '#9a4a52', '#d8784e', '#f0a85a', '#f8d088'), [252, 110, 150, 1.6]);
  R.disco(252, 112, 12, H('#fff0c0')); R.disco(252, 112, 10, H('#fffbe8'));
  for (let x = 0; x < 320; x++) { const gap = Math.abs(x - 252) < 22, top = ri(gap ? 118 + Math.abs(x - 252) * 0.2 : 70 + Math.sin(x * 0.06) * 8 + Math.sin(x * 0.17) * 4 + hh(x >> 2, 0, 350) * 4);
    for (let y = top; y < 130; y++) R.pset(x, y, rampa(RAM('#2a1424', '#3e1e2c', '#562a34', '#70383c'), 1.2 + (x > 252 ? -0.3 : 0.5) + (hh(x >> 1, y >> 1, 351) - 0.5) * 0.8 - (y - top) * 0.01 + (Math.sin(y * 0.5 + x * 0.04) > 0.9 ? -0.7 : 0), x, y)); if (top < 130) R.pset(x, top, H('#e89a6a')); }
  for (let y = 126; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#4a2a26', '#6a3c2e', '#8a5236', '#a86a42', '#c88a54'), 2.3 - (y - 126) * 0.02 + Math.sin(x * 0.4 + y * 1.5) * 0.4 + (hh(x, y, 352) - 0.5) * 0.5, x, y));
  rocaT(120, 94, 186, 152, RAM('#2a1818', '#40241e', '#583428', '#744632', '#94603e'), (x, y) => 3.2 - (y - 94) * 0.03 - (x < 140 ? 0.8 : 0), 353, (x, y) => Math.abs(x - 153) < 20 + (y - 94) * 0.45 + Math.sin(y * 0.4) * 2);
  for (let x = 134; x < 174; x++) R.pset(x, 94, H('#f0b070')); };
const d7 = (t) => {
  capa('d7', d7fijo);
  nubes(t, [0, 22, 319, 90], [H('#ffd0a0'), H('#e08a7a'), H('#9a4a62')], [[0, 40, 50, 3], [150, 30, 36, 4], [240, 56, 30, 2]]);
  for (let k = 0; k < 4; k++) pajaro(ri(20 + ((t * 18 + k * 70) % 300)), ri(60 + k * 6 + Math.sin(t + k) * 2), t, H('#3a1a2a'), k);
  for (const [bx, d] of [[132, -1], [176, 1]]) { R.rect(bx, 54, bx + 1, 96, H('#3a2a1a')); for (let j = 0; j < 14; j++) { const w = 18 + ri(Math.sin(t * 5 + j * 0.5) * 2); R.linea(bx + d * 2, 56 + j, bx + d * w, 56 + j + ri(Math.sin(t * 6 + j * 0.4) * 1.5), j < 7 ? H('#2a6a3a') : H('#141418')); } }
  const alza1 = t > ⟨30.6⟩ && t < ⟨31.4⟩, duda = t > ⟨31.43⟩ && t < ⟨33.4⟩, alza2 = t > ⟨33.5⟩;
  R.actor(PA.paul, 146, 94, t, { dir: 1, dedo: alza1 || alza2, triste: duda, enfado: alza2, habla: habla(t, ⟨29.8⟩, ⟨30.6⟩) });
  if (alza2 && t < ⟨34.5⟩) AT.anillo(R, 153, 72, 14 + ri(tramo(t, ⟨33.5⟩, ⟨34.5⟩) * 40), 6 + ri(tramo(t, ⟨33.5⟩, ⟨34.5⟩) * 10), t, 1 - tramo(t, ⟨33.5⟩, ⟨34.5⟩));
  const br = alza2 ? 1 : alza1 ? 0.4 : 0.05, va = ent(t, ⟨34.5⟩, ⟨36.0⟩) * 40, sal = alza2 ? Math.abs(Math.sin(t * 6)) * 2 : 0;
  multitud(t, -10, 330, 150, 24, 360, H('#1a0e10'), H('#ffb070'), br, 1.2, H('#6a9aff'), va, 1.6);
  multitud(t, -20, 340, 165 - ri(sal), 18, 361, H('#100808'), H('#d8804e'), br, 1.6, H('#6a9aff'), va * 1.3, 1.6);
  multitud(t, -30, 350, 184 - ri(sal * 0.5), 12, 362, H('#080404'), H('#8a4a32'), br, 2.2, null, va * 1.6, 1.6);
};
// ── D8 · el campo de las naves al amanecer (fondo local): tres naves posadas en el llano, con rampas; los Fremen corren y
// suben; en «war» despega la primera, luego las otras, con su polvareda. Chani, en primer término a la derecha, las mira;
// en «boy» le sale un bocadillo con el recuerdo: los dos de pie sobre el lomo de un gusano, con un corazón ──
const PARK = [[70, 124, 1.5, -1], [170, 116, 1.1, 1], [250, 128, 1.3, -1]];
const d8fijo = () => { cieloT(0, 120, RAM('#3a2240', '#6a3248', '#a8504a', '#d8804e', '#f0b060', '#f8d898'), [40, 112, 140, 1.4]);
  for (let x = 0; x < 320; x++) { const top = ri(100 + Math.sin(x * 0.05) * 5 + hh(x >> 2, 0, 370) * 3); for (let y = top; y < 112; y++) R.pset(x, y, rampa(RAM('#5a3240', '#704048', '#8a5050'), 1 + (y - top) * 0.1, x, y)); }
  for (let y = 112; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#5a3a2c', '#7a5036', '#9a6a44', '#ba8652', '#d8a466'), 3 - (y - 112) * 0.03 + Math.sin(x * 0.3 + y * 1.3) * 0.35 + (hh(x, y, 371) - 0.5) * 0.5, x, y));
  for (let k = 0; k < 20; k++) { const x = ri(hh(k, 1, 372) * 320), y = ri(130 + hh(k, 2, 372) * 50); R.linea(x, y, x + 6, y, H('#8a6040')); } };
const d8 = (t) => {
  capa('d8', d8fijo);
  nubes(t, [0, 22, 319, 90], [H('#ffe0b0'), H('#e8908a'), H('#9a4a5a')], [[30, 48, 40, 2], [200, 36, 30, 3]]);
  PARK.forEach(([x, y, s, d], k) => { const a = [⟨36.53⟩, ⟨38.0⟩, ⟨39.6⟩][k], u = ent(t, a, a + 2.2), yy = y - u * u * 90, sh = ri(4 + 20 * s * (1 - u));
    for (let i = -sh * 2; i <= sh * 2; i++) tin(x + i, y + 10, H('#3a2418'), 0.35 * (1 - u));
    if (u <= 0) { R.linea(ri(x - d * 10 * s), ri(y + 4 * s), ri(x - d * 22 * s), y + 10, H('#5a5060')); R.linea(ri(x + d * 14 * s), ri(y + 4 * s), ri(x + d * 18 * s), y + 10, H('#3a3040')); }
    nave(x, yy, s, H('#ffe0a0'), t, k + 10, 0, u > 0 ? 0.6 + u * 0.4 : 0.1, d);
    if (u > 0 && u < 1) { R.halo(x, ri(yy + 8 * s), 14 * s, RAM('#4a2a1a', '#c86a2a', '#ffd070', '#ffffff'), 1.2); for (let j = 0; j < 22; j++) { const q = (t * 2 + j / 22) % 1; tin(x + (hh(j, 1, 373) - 0.5) * 60 * q, y + 10 - q * 8, H('#d8b088'), 0.7 * (1 - q) * (1 - u)); } }
    // los Fremen que corren a su rampa
    for (let j = 0; j < 5; j++) { const q = ((t - ⟨35.5⟩) * 0.5 + j * 0.2) % 1; if (t > a - 0.2) continue; const fx = ri(lerp(x - d * 60, x - d * 22 * s, q)), fy = y + 10 - ri(q * 4); R.rect(fx, fy - 5, fx + 1, fy, H('#2a1a14')); R.pset(fx, fy - 6, H('#2a1a14')); R.pset(fx + (Math.floor(t * 8 + j) % 2), fy + 1, H('#2a1a14')); } });
  const ch = R.actor(PA.chani, 268, 172, t, { dir: -1, triste: t > ⟨37.7⟩, sorpresa: t > ⟨36.6⟩ && t < ⟨37.2⟩, sostiene: true });
  R.linea(ch.mano[0], ch.mano[1] + 4, ch.mano[0] - 1, ch.mano[1] - 12, H('#5a4030')); R.rect(ch.mano[0] - 3, ch.mano[1] - 15, ch.mano[0] + 1, ch.mano[1] - 12, H('#8a7a62'));
  const b = ent(t, ⟨39.25⟩, ⟨39.6⟩) * (1 - ent(t, ⟨41.0⟩, ⟨41.4⟩));
  if (b > 0.02) { const bx = 226, by = 112, w = ri(44 * b), hgt = ri(26 * b);
    for (const [dx, dy, r] of [[262, 140, 2], [256, 132, 3]]) R.disco(dx, dy, ri(r * b) + 1, H('#fff8f0'));
    for (let y = by - hgt; y <= by + hgt; y++) for (let x = bx - w; x <= bx + w; x++) { const d = ((x - bx) / Math.max(1, w)) ** 2 + ((y - by) / Math.max(1, hgt)) ** 2 + Math.sin(Math.atan2(y - by, x - bx) * 7) * 0.06; if (d < 1) R.pset(x, y, d > 0.86 ? H('#8a7a8a') : H('#fff8f0')); }
    if (b > 0.9) { R.recorte([bx - 34, by - 17, bx + 34, by + 17]); for (let y = by - 4; y <= by + 17; y++) for (let x = bx - 40; x <= bx + 40; x++) if (((x - bx) / 44) ** 2 + ((y - by) / 26) ** 2 < 0.8) R.pset(x, y, rampa(RAM('#c88a4a', '#e0a860', '#f0c47e'), 1.4 + Math.sin(x * 0.3 + y) * 0.5 + (y - by) * 0.05, x, y));
      olaArena(t, bx + 22, by + 12, 40, 7, 1, 374); for (const [dx, col] of [[-6, H('#1c1424')], [2, H('#7a2a1a')]]) { const rx = bx + dx, ry = by + 4; R.rect(rx, ry - 6, rx + 2, ry, H('#b89a6a')); R.disco(rx + 1, ry - 8, 2, col); }
      const hy = by - 12 + ri(Math.sin(t * 5)); for (const [i, j] of [[-2, 0], [-1, -1], [1, -1], [2, 0], [-2, 1], [-1, 1], [0, 1], [1, 1], [2, 1], [-1, 2], [0, 2], [1, 2], [0, 3], [0, 0]]) R.pset(bx - 2 + i, hy + j, H('#e83a4a')); R.recorte(null); } }
};
'''
DUELO4 = r'''
// ── D9 · el campamento al anochecer, desde detrás de Chani (fondo local): a lo lejos, en una peña, Paul diminuto entre
// estandartes y Fremen arrodillados que alzan los brazos; en «prophet» le sale un halo con rayos; Chani, en primer
// término con su martilleador al hombro, lo mira; en «turns» se da la vuelta y se va sola hacia la derecha ──
const d9fijo = () => { cieloT(0, 128, RAM('#1a1430', '#3a2040', '#6a2c48', '#a8444a', '#d8704a', '#f0a05a'), [70, 120, 150, 1.4]);
  dunasF([[118, 3, 0.03, 0.07, 0.4, RAM('#5a3a48', '#6a4450', '#7a5058'), false], [132, 5, 0.02, 0.05, 1.8, RAM('#5a3428', '#784430', '#94583a', '#b0704a', '#c8885a'), true], [158, 6, 0.014, 0.035, 2.8, RAM('#4a2a20', '#64382a', '#804a32', '#9c5e3e', '#b8764e', '#d09060'), true]], 1);
  rocaT(46, 96, 112, 128, RAM('#1e1218', '#2e1a1e', '#422626', '#583430'), (x, y) => 2.2 - (y - 96) * 0.03 + (x < 70 ? 0.8 : 0), 380, (x, y) => Math.abs(x - 79) < 12 + (y - 96) * 0.7 + Math.sin(y * 0.5) * 1.5);
  for (let x = 68; x < 91; x++) R.pset(x, 96, H('#e89060')); };
const d9 = (t) => {
  capa('d9', d9fijo);
  nubes(t, [0, 22, 319, 96], [H('#ffb890'), H('#c86a6a'), H('#6a3050')], [[20, 50, 44, 2], [190, 38, 34, 3], [260, 70, 28, 1.5]]);
  const pro = ent(t, ⟨41.9⟩, ⟨42.5⟩);
  R.halo(79, 88, 14 + pro * 12, RAM('#3a1a2a', '#8a4a3a', '#e8a050', '#fff0c0'), 0.8 + pro * 0.6);
  if (pro > 0) for (let k = 0; k < 12; k++) { const q = k / 12 * 6.28 + t * 0.3, r0 = 10, r1 = 16 + pro * 10; R.linea(ri(79 + Math.cos(q) * r0), ri(88 + Math.sin(q) * r0), ri(79 + Math.cos(q) * r1), ri(88 + Math.sin(q) * r1), H('#ffe0a0')); }
  R.rect(78, 86, 80, 95, H('#1a1014')); R.disco(79, 84, 2, H('#1a1014')); if (Math.sin(t * 2) > 0) R.linea(81, 88, 84, 82, H('#1a1014')); else R.linea(81, 88, 84, 86, H('#1a1014'));
  for (const [bx, d] of [[70, -1], [88, 1]]) { R.linea(bx, 96, bx, 80, H('#2a1a14')); for (let j = 0; j < 5; j++) R.linea(bx, 81 + j, bx + d * (7 + ri(Math.sin(t * 5 + j) * 1.5)), 81 + j, j < 3 ? H('#2a6a3a') : H('#141418')); }
  for (let k = 0; k < 14; k++) { const x = 36 + k * 6 + (k > 6 ? 10 : 0), y = 128 + (k % 2) * 2, up = Math.sin(t * 4 + k) > 0.2 && pro > 0.3; R.rect(x, y - 3, x + 1, y, H('#1a1014')); R.pset(x, y - 4, H('#1a1014')); if (up) { R.pset(x - 1, y - 6, H('#1a1014')); R.pset(x + 2, y - 6, H('#1a1014')); } }
  const vu = t > ⟨44.5⟩, w = ent(t, ⟨44.65⟩, ⟨46.6⟩), cx = ri(lerp(214, 312, w));
  const c = R.actor(PA.chani, cx, 170, t, { dir: vu ? 1 : -1, anda: w > 0 && w < 1, triste: t > ⟨42.0⟩, sorpresa: t > ⟨42.0⟩ && t < ⟨42.6⟩, sostiene: true });
  R.linea(c.mano[0], c.mano[1] + 4, c.mano[0] + (vu ? -1 : 1), c.mano[1] - 12, H('#5a4030')); R.rect(c.mano[0] - 2, c.mano[1] - 15, c.mano[0] + 2, c.mano[1] - 12, H('#8a7a62'));
  arenaVuela(t, [[158, 6, 0.014, 0.035, 2.8]], 16, H('#f0c8a0'), 1, 381);
};
// ── D10 · la última imagen (fondo local): las dunas al anochecer bajo las dos lunas; Chani camina sola por la cresta,
// en «call» clava el martilleador, que golpea y manda ondas; en «worm» lejos, a la derecha, se levanta una ola de
// arena que viene hacia ella; Chani se vuelve y la espera, con la capa al viento ──
const d10fijo = () => { cieloT(0, 112, RAM('#0e0e2a', '#1e1a40', '#3a2452', '#6a3058', '#a8445a', '#d86e58', '#f0a060'), [250, 112, 160, 1.3]);
  estrellasF(70, 70, 390, [H('#5a5a8a'), H('#d8d8f0')]);
  R.disco(96, 46, 14, H('#e8e4d8')); R.disco(92, 43, 13, H('#f8f4e8')); for (let k = 0; k < 6; k++) R.disco(ri(90 + hh(k, 1, 391) * 12), ri(40 + hh(k, 2, 391) * 12), 1 + ri(hh(k, 3, 391) * 2), H('#d8d0c0'));
  R.disco(150, 32, 5, H('#c88a6a')); R.disco(149, 31, 4, H('#e0a888'));
  dunasF([[108, 3, 0.03, 0.08, 0.6, RAM('#4a2a48', '#5a3450', '#6a3e58'), false], [122, 5, 0.024, 0.06, 1.7, RAM('#4a2a36', '#643440', '#80444a', '#9c5652'), true], [140, 6, 0.018, 0.045, 2.5, RAM('#4a2a30', '#663a38', '#844c40', '#a26248', '#be7a52'), true], [156, 4, 0.012, 0.03, 3.4, RAM('#3e2228', '#5a3030', '#78403a', '#965444', '#b46c4e', '#cc8658'), true]], -1); };
const d10 = (t) => {
  capa('d10', d10fijo);
  titilan(t, 80, 30, 392, H('#ffffff'));
  nubes(t, [0, 60, 319, 104], [H('#f8b080'), H('#b85a62'), H('#5a2a4a')], [[40, 92, 50, 2], [220, 86, 40, 3]]);
  velos(t, 96, 120, H('#f0a070'), 0.5, 5, 6);
  const sueloY = (x) => ri(duna(x, 156, 4, 0.012, 0.03, 3.4));
  const w = ent(t, ⟨46.4⟩, ⟨47.75⟩), cx = ri(lerp(6, 132, w)), clava = t > ⟨47.95⟩, mx = 158;
  if (clava) { martilleador(mx, sueloY(mx) + 1, t, t > ⟨48.0⟩); ondasArena(t, mx, sueloY(mx) + 1, ⟨48.05⟩, H('#f0c090')); }
  const ow = ent(t, ⟨48.25⟩, ⟨51.4⟩), ox = ri(lerp(330, 214, ow)), oy = ri(lerp(122, 142, ow)); if (ow > 0) { olaArena(t, ox, oy, ri(40 + ow * 60), 5 + ow * 13, -1, 393); R.halo(ox, oy - 6, 10 + ow * 10, RAM('#5a3030', '#a86048', '#f0b080'), 0.6); }
  const vu = t > ⟨48.9⟩, su = sueloY(cx + 7);
  const c = R.actor(PA.chani, cx, su, t, { dir: 1, anda: w > 0 && w < 1, sostiene: !clava ? [cx + 17, su - 18] : t < ⟨48.4⟩ ? [mx, sueloY(mx) - 12] : undefined, sorpresa: t > ⟨48.6⟩ && t < ⟨49.3⟩, triste: t > ⟨49.6⟩ });
  if (!clava && c.mano) { R.linea(c.mano[0], c.mano[1] + 4, c.mano[0] + 1, c.mano[1] - 12, H('#5a4030')); R.rect(c.mano[0] - 2, c.mano[1] - 15, c.mano[0] + 2, c.mano[1] - 12, H('#8a7a62')); }
  for (let k = 0; k < 10; k++) { const x = cx - 8 - k * 12; if (x > 0) R.pset(x, sueloY(x) + 1, H('#5a3030')); }
  arenaVuela(t, [[156, 4, 0.012, 0.03, 3.4], [140, 6, 0.018, 0.045, 2.5]], 18, H('#f8d0a8'), 1, 394);
};
const efectos = [[⟨0.7⟩, 'whoosh'], [⟨2.0⟩, 'golpecito'], [⟨3.85⟩, 'golpecito'], [⟨6.5⟩, 'pasos'], [⟨9.4⟩, 'pop'], [⟨11.3⟩, 'brillo'], [⟨12.36⟩, 'campana'], [⟨13.9⟩, 'zumbido'],
  [⟨16.4⟩, 'whoosh'], [⟨17.45⟩, 'toc'], [⟨18.72⟩, 'toc'], [⟨19.85⟩, 'publico'], [⟨21.0⟩, 'brillo'], [⟨24.0⟩, 'tic'],
  [⟨26.7⟩, 'zumbido'], [⟨27.7⟩, 'jet'], [⟨30.6⟩, 'viento'], [⟨33.55⟩, 'publico'], [⟨36.55⟩, 'jet'], [⟨38.0⟩, 'jet'], [⟨39.3⟩, 'pop'],
  [⟨41.6⟩, 'viento'], [⟨42.0⟩, 'brillo'], [⟨44.7⟩, 'pasos'], [⟨48.05⟩, 'toc'], [⟨48.65⟩, 'toc'], [⟨49.25⟩, 'toc'], [⟨49.6⟩, 'avalancha']];
T.rodar(E, R, [[0, d1], [⟨5.68⟩, d2], [⟨10.84⟩, d3], [⟨16.00⟩, d4], [⟨19.78⟩, d5], [en('guerra', 0), d6], [⟨29.67⟩, d7], [⟨35.55⟩, d8], [⟨41.48⟩, d9], [⟨46.38⟩, d10]], { efectos, año: 2 });
'''

E['dr-duelo'] = ('El duelo y la guerra santa', '''// DR-DUELO (frases 26–27), sin cartela, año 2. Diez planos; cortan en la palabra de la voz inglesa:
// 1. dentro del pabellón: en «kills» el barón cae fuera de plano; en «challenges» Paul señala al emperador, que se levanta;
// 2. «right in front»: la tarima del trono: Paul mira a Chani y en «demands» señala a Irulan; sorpresa en «Irulan»;
// 3. «Because»: el cielo de la noche: dos anillos se funden en una corona («takes it»); las naves, claras a la luz de la
//    luna, esperan en órbita, encienden sus luces en «Great Houses» y las lanzaderas van y vienen entre ellas;
// 4. «he fights»: el duelo en siluetas a contraluz contra la luna: se rondan; en «knives» Feyd salta con el cuchillo en
//    alto (choque y chispa); en «champion» Paul se lanza bajo (otra chispa); las hojas brillan; GAG: Atom asoma junto a una
//    tienda con las manos canónicas delante de los ojos y mira por la rendija entre los dedos; en cada choque las junta;
// 5. «wins»: el claro: Paul alza el cuchillo, el corro ruge; Irulan se acerca y en «agrees» hace una reverencia honda
//    (el tronco y la cabeza) y señala a su padre; en «spares» Paul baja el cuchillo;
// 6. «The Great Houses» (golpe «guerra»): la flota alrededor del planeta: luces rojas y motores en «refused»;
// 7. «Paul gives»: en la brecha al amanecer: alza el brazo en «order», duda en «feared», lo alza en «freemen» y la
//    multitud ruge alzando los puños;
// 8. «which is how»: despegan las naves en «war»; Chani las mira y recuerda en «boy» el gusano con Paul;
// 9. «and not the prophet»: Paul diminuto con su halo; Chani se da la vuelta en «turns» y se va;
// 10. «walks alone»: las dunas al anochecer: Chani clava el martilleador en «call» y en «worm» se alza la ola de arena.''',
                    _hornea('dr-duelo', COMUN + MIS + DUELO1 + DUELO2 + DUELO3 + DUELO4))
