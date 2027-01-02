# Borrador de las escenas del grupo S1 del ep51 (Dune, resumen): dr-gancho, dr-caladan, dr-miedo.
# Formato del 11: E[id] = (título, comentario de cabecera, cuerpo). Los instantes se escriben en segundos de la escena
# con la marca ⟨s⟩ (y ⟪s⟫ para los de dr-caladan dentro de dr-miedo) y se pasan aquí a en('marca', fracción) con las
# marcas reales de la voz (atomo/plato/escenas/marcas-ep51.json).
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
    cuerpo = re.sub(r'⟨(-?[0-9.]+)⟩', lambda mm: _en(sid, float(mm.group(1))), cuerpo)
    cuerpo = re.sub(r'⟪(-?[0-9.]+)⟫', lambda mm: _en('dr-caladan', float(mm.group(1)), 'enC'), cuerpo)
    cuerpo = re.sub(r'⟦(-?[0-9.]+)⟧', lambda mm: _en('dr-caladan', float(mm.group(1)), 'e'), cuerpo)
    return cuerpo


E = {}

# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# LO COMÚN DE LAS TRES ESCENAS (paleta, tramas, cielos, nubes, llamas, capturas para miniaturas, sombras y rotaciones)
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

# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# DR-GANCHO
# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
GANCHO = r'''
// la cinta de película: banda negra de alto hc con perforaciones arriba y abajo, entre x0 y x1 en y0 (horizontal)
const PEL = RAM('#0e0c10', '#1e1a20', '#2e2a32', '#4a4450');
const cintaH = (x0, x1, y0, hc, t, o = {}) => { x0 = ri(x0); x1 = ri(x1); y0 = ri(y0); const y1 = y0 + hc - 1, des = o.des ?? 0;
  for (let y = y0; y <= y1; y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) R.pset(x, y, y === y0 || y === y1 ? K : rampa(PEL, 1.6 + (y === y0 + 1 ? 1.4 : 0) + (hh(x >> 2, y, 3) - 0.5) * 0.5, x, y));
  const paso = o.paso ?? 8; for (let x = x0 + 3 - ((des % paso) + paso) % paso; x <= x1 - 4; x += paso) { if (x < x0 + 2) continue; for (const yy of [y0 + 2, y1 - 4]) { R.rect(Math.max(0, x), yy, Math.min(319, x + 3), yy + 2, H('#c8b898')); R.rect(Math.max(0, x), yy, Math.min(319, x + 3), yy, H('#8a7a60')); } }
  R.linea(Math.max(0, x0), y0 + 1, Math.min(319, x1), y0 + 1, H('#6a6070')); };
// un fotograma: el hueco de la cinta con su marco claro, la miniatura (fn) y un brillo de celuloide que lo cruza
const fotograma = (clave, fn, X, Y, W, Hh, t, o = {}) => { R.rect(X - 1, Y - 1, X + W, Y + Hh, H('#3a3440')); mini(clave, fn, X, Y, W, Hh, o);
  const b = ((t * 0.35 + (o.fase ?? 0)) % 2.2) - 0.6; if (b > 0 && b < 1) { const xb = X + b * (W + Hh); for (let j = 0; j < Hh; j++) for (const d of [0, 1, 2]) tin(xb - j - d, Y + j, H('#fff8e0'), d === 1 ? 0.35 : 0.18); }
  if (o.luz) { for (let j = -2; j <= Hh + 1; j++) for (const xx of [X - 2, X + W + 1]) tin(xx, Y + j, H('#ffe890'), 0.8 * o.luz); for (let i = -2; i <= W + 1; i++) for (const yy of [Y - 2, Y + Hh + 1]) tin(X + i, yy, H('#ffe890'), 0.8 * o.luz); } };
// el rollo de película (una bobina de metal con sus radios y la película enrollada), centro (cx, cy), radio r, giro a
const bobina = (cx, cy, r, a, rr = r - 3) => { R.disco(cx, cy, r + 1, K); R.disco(cx, cy, r, H('#8a8a94')); R.disco(cx, cy, r - 1, H('#a8a8b4')); R.disco(cx, cy, rr, H('#1a1620'));
  for (let k = 0; k < Math.max(3, ri(rr / 2)); k++) { const rk = rr - k * 2; if (rk < 4) break; for (let q = 0; q < rk * 6; q++) { const an = q / (rk * 6) * 6.283; if (hh(k, q, 3) > 0.5) R.pset(ri(cx + Math.cos(an) * rk), ri(cy + Math.sin(an) * rk), H('#3a3440')); } }
  for (let k = 0; k < 3; k++) { const an = a + k * 2.094; R.disco(ri(cx + Math.cos(an) * r * 0.5), ri(cy + Math.sin(an) * r * 0.5), Math.max(2, ri(r * 0.22)), H('#5a5a66')); R.disco(ri(cx + Math.cos(an) * r * 0.5) - 1, ri(cy + Math.sin(an) * r * 0.5) - 1, Math.max(1, ri(r * 0.12)), H('#2a2832')); }
  R.disco(cx, cy, Math.max(2, ri(r * 0.18)), H('#d8d8e0')); R.disco(cx, cy, 1, K); for (let q = 0; q < 6; q++) { const an = -2.4 + q * 0.12; R.pset(ri(cx + Math.cos(an) * (r - 1)), ri(cy + Math.sin(an) * (r - 1)), H('#f0f0f8')); } };
// las miniaturas de los fotogramas: el plano entero (decorado y gente) que la cinta reduce
const fCaladan = (t) => () => { T.caladan(R, t, { camara: 'ventana' }); R.actor(PA.leto, 180, 150, t, { dir: -1, dedo: true }); R.actor(PA.jessica, 150, 150, t, { dir: 1 }); R.actor(PA.paulNino, 120, 150, t, { dir: 1, sonrisa: true }); T.caladanDelante(R, t, { camara: 'ventana' }); };
const fPrueba = (t, aguja = 0) => () => { T.interior(R, t, { encuadre: 'prueba' }); R.actor(PA.paulNino, 134, 150, t, { dir: 1, sostiene: [151, 140], sorpresa: aguja > 0.5 });
  const rm = R.actor(PA.reverendaMadre, 176, 150, t, { dir: -1, sostiene: [ri(lerp(166, 152, aguja)), ri(lerp(136, 128, aguja))] }); T.g_aguja(R, rm.mano[0], rm.mano[1], t, -1, { largo: 11 }); T.interiorDelante(R, t, { encuadre: 'prueba' }); };
const fTrono = (t, dedo = false) => () => { T.ciudadela(R, t, { encuadre: 'trono', camara: 'tarima' }); R.actor(PA.paulEmperador, 221, 134, t, { dir: -1, dedo }); R.actor(PA.chani, 120, 150, t, { dir: 1 }); R.actor(PA.fremen, 150, 150, t, { dir: 1, brazos: dedo }); R.actor(PA.fremenMujer, 92, 150, t, { dir: 1, brazos: dedo }); T.ciudadelaDelante(R, t, { encuadre: 'trono', camara: 'tarima' }); };
const fDuelo = (t) => () => { T.campo(R, t, { encuadre: 'duelo', camara: 'cerca' }); const a = Math.sin(t * 2.2) * 6; R.actor(PA.paul, ri(118 + a), 150, t, { dir: 1, sostiene: true }); R.actor(DR.feydDR, ri(172 + a), 150, t, { dir: -1, sostiene: true, enfado: true }); T.campoDelante(R, t, { encuadre: 'duelo', camara: 'cerca' }); };

// ── NUESTRO GUSANO: una ola de arena con el lomo anillado que sale de la duna (nada de las películas: no se le ve boca;
// la cabeza va hundida en su ola de proa) ──
const PIEL = RAM('#160e14', '#2a1e24', '#44363a', '#62504e', '#826c66', '#a48c80', '#c8b0a0');
const CRESTA = 214, lomo = (x, dy) => { if (x < CRESTA) return 80 + 98 * Math.pow((CRESTA - x) / 204, 1.45) + dy; return 80 + 74 * Math.pow((x - CRESTA) / 92, 1.6) + dy; };
const cola = (x, dy) => (Math.abs(x - 34) < 44 ? 146 - 34 * (1 - ((x - 34) / 44) ** 2) + dy * 1.2 : 999);
const gusano = (t, dy) => {
  // el cuerpo (y la vuelta de la cola, detrás): anillos perpendiculares a la piel, la luz arriba y la sombra abajo
  for (const f of [cola, lomo]) for (let x = 0; x < 318; x++) { const yt = f(x, dy); if (yt > 179) continue; const sl = Math.max(-1.2, Math.min(1.2, (f(x + 6, dy) - f(x - 6, dy)) / 12));
    for (let y = Math.max(0, Math.floor(yt)); y < 180; y++) { const p = y - yt, s = x - Math.min(p, 22) * sl * 0.7 + t * 6, an = ((s % 19) + 19) % 19, u = an / 19;
      // cada anillo es una placa que monta sobre la siguiente: filo claro, luz que baja hacia el surco y el surco hondo
      let v = 4.6 - u * 2.4 - p * 0.028 + (hh(x >> 1, y >> 1, 21) - 0.5) * 0.55 + (sl < 0 ? 0.3 : -0.2);
      if (an < 2) v = 0.4; else if (an < 3) v = 5.6 - p * 0.02;
      if (p < 1.5) v = 6; else if (p < 3) v += 1.1; if (hh(x, y, 26) < 0.05) v -= 0.9; if (an < 2 && hh(x, y >> 1, 27) < 0.3 && p > 6) v = 3.2;
      R.pset(x, y, rampa(PIEL, v, x, y)); } }
  // la arena que resbala por los flancos (más al salir) y la que se lleva el viento hacia atrás
  const sal = 1 - tramo(t, 0, 3.2);
  for (let k = 0; k < 60 + ri(sal * 120); k++) { const x0 = 20 + hh(k, 1, 22) * 280, u = (t * (0.6 + hh(k, 2, 22)) + hh(k, 3, 22)) % 1, y = lomo(x0, dy) + u * 50; if (y < 179) tin(x0 - u * 3, y, H('#e8c890'), 0.85 * (1 - u)); }
  for (let k = 0; k < 50; k++) { const x0 = 120 + hh(k, 4, 22) * 160, u = (t * (0.9 + hh(k, 5, 22)) + hh(k, 6, 22)) % 1, x = x0 - u * 80, y = lomo(x0, dy) - 2 - u * 12 + Math.sin(u * 9 + k) * 2; tin(x, y, H('#f0d8a8'), 0.75 * (1 - u)); }
};
// la ola de proa (la cabeza va hundida en ella) y la berma de arena que tapa la base del cuerpo (por delante del gusano)
const ARENA_N = RAM('#2e1c16', '#5a3a26', '#8a5e3a', '#b48250', '#d8a868', '#f0c888');
const proa = (t, dy) => { for (let x = 0; x < 320; x++) { const yb = 162 - Math.max(0, x - 250) * 0.55 + Math.sin(x * 0.13 + t * 3) * 1.5 + Math.sin(x * 0.05 - t) * 2 + dy * 0.15;
    for (let y = ri(yb); y < 180; y++) R.pset(x, y, rampa(ARENA_N, 3.4 - (y - yb) * 0.06 + (hh(x >> 1, y, 23) - 0.5) * 0.5 + (y - yb < 1.5 ? 1.3 : 0) + (Math.sin(x * 0.4 + y * 1.8) > 0.88 ? -0.8 : 0), x, y)); }
  // la proa: un caballón de arena que rompe hacia delante, con su espuma de polvo
  for (let x = 270; x < 320; x++) { const h0 = 18 + Math.sin(x * 0.3 + t * 6) * 3, yb = 150 - Math.sin((x - 270) / 50 * Math.PI) * h0 + dy * 0.6; for (let y = ri(yb); y < 160; y++) R.pset(x, y, rampa(ARENA_N, 4.4 - (y - yb) * 0.07 + (hh(x, y, 28) - 0.5) * 0.6, x, y)); }
  for (let k = 0; k < 110; k++) { const u = (t * (0.8 + hh(k, 1, 24) * 0.8) + hh(k, 2, 24)) % 1, a = -1.6 + hh(k, 3, 24) * 1.8, r = u * (24 + hh(k, 4, 24) * 26);
    const x = 296 + Math.cos(a) * r, y = 126 + dy * 0.6 + Math.sin(a) * r + u * u * 34; tin(x, y, H(u < 0.5 ? '#f4dcae' : '#c8a070'), 0.9 * (1 - u)); }
};
// ── P1 · LA MINIATURA: el desierto de noche bajo las dos lunas; en la peña lejana cuatro Fremen hacen latir su
// martilleador; el gusano sale de la duna y Paul, de pie en su lomo con los garfios y la capa al viento, queda contra la
// luna grande, y los Fremen alzan los brazos; un ornitóptero cruza por delante de la luna pequeña; «3» en «Part 3» y
// «12/18» en «December 18th» ──
// un ornitóptero lejano (silueta con las alas de libélula que baten y la luz roja que parpadea), hacia dir
const orniLejos = (x, y, t, dir = -1) => { x = ri(x); y = ri(y); const C = H('#0e0a14');
  for (let i = -4; i <= 4; i++) R.pset(x + i, y, C); R.pset(x - 4 * dir, y - 1, C); R.pset(x + 5 * dir, y + 1, C); R.pset(x + 3 * dir, y + 1, C); R.pset(x + 2 * dir, y - 1, H('#3a3448'));
  const a = Math.sin(t * 30) > 0 ? 1 : 0; for (const dx of [-1, 2]) { R.linea(x + dx - 3, y - 1 - a, x + dx + 3, y - 2 + a, H('#2a2438')); }
  if (Math.sin(t * 5) > 0.3) { R.pset(x - 4 * dir, y, H('#ff4a3a')); tin(x - 4 * dir, y - 1, H('#ff8a6a'), 0.5); } };
// la peña lejana de la izquierda con cuatro Fremen (siluetas) junto a su martilleador: el martilleador late y llama al
// gusano; cuando sale, los cuatro alzan los brazos
const penaFremen = (t) => {
  const C = H('#120c16'), L = H('#4a3a50');
  for (let x = 0; x < 62; x++) { const top = ri(98 + Math.pow(Math.abs(x - 26) / 34, 1.6) * 16 + Math.sin(x * 0.9) * 0.8); for (let y = top; y < 124; y++) R.pset(x, y, y === top && x > 22 ? L : (hh(x, y, 29) < 0.08 ? H('#1e1622') : C)); }
  const alza = t > 2.5, bote = (k) => (alza ? ri(Math.max(0, Math.sin(t * 9 + k * 1.7)) * 1.2) : 0);
  [14, 21, 30, 37].forEach((x, k) => { const yb = 98 + ri(Math.pow(Math.abs(x - 26) / 34, 1.6) * 16) - bote(k);
    R.rect(x, yb - 6, x + 1, yb - 1, C); R.pset(x - 1, yb - 1, C); R.pset(x + 2, yb - 1, C); R.rect(x, yb - 8, x + 1, yb - 7, C); R.pset(x + 1, yb - 8, L);
    if (alza) { R.pset(x - 1, yb - 7, C); R.pset(x - 1, yb - 8, C); R.pset(x + 2, yb - 7, C); R.pset(x + 2, yb - 8, C); } else { R.pset(x - 1, yb - 5, C); R.pset(x + 2, yb - 5, C); } });
  // el martilleador: una estaca que golpea, con su onda de polvo, hasta que el gusano asoma
  const mx = 46, my = 101, g = t < 2.2 ? Math.max(0, Math.sin(t * 7.5)) : 0; R.rect(mx, my - 7 - ri(g * 2), mx + 1, my, C); R.pset(mx, my - 8 - ri(g * 2), L);
  if (t < 2.4) { const u = (t * 7.5 / 6.283) % 1; for (let a = 0; a < 3.14; a += 0.25) tin(mx + Math.cos(a) * (3 + u * 10), my + 1 - Math.sin(a) * u * 3, H('#c8a8a0'), 0.5 * (1 - u)); } };
const p1 = (t) => {
  const g = T.planeta(R, t, { encuadre: 'desierto', hora: 'noche', brillo: 0.5 });
  const sube = ease(tramo(t, 0, 2.4)), dy = ri((1 - sube) * 72 + Math.sin(t * 1.7) * 1.2);
  // lejos: el ornitóptero que cruza por delante de la luna pequeña y la peña de los Fremen que llaman al gusano
  orniLejos(196 - t * 34, 40 + Math.sin(t * 1.3) * 1.5, t, -1);
  penaFremen(t);
  gusano(t, dy);
  // los dos garfios clavados en el lomo, con la cuerda hasta la mano de Paul
  const px = 205, py = ri(lomo(px + 7, dy)), hx = 238, hy = ri(lomo(hx, dy)), gx = 186, gy = ri(lomo(gx, dy));
  for (const [x0, y0, L] of [[hx, hy, 24], [gx, gy, 20]]) { R.linea(x0, y0, x0 - 6, y0 - L, K); R.linea(x0 + 1, y0, x0 - 5, y0 - L, H('#8a6a44')); R.linea(x0 - 6, y0 - L, x0 - 9, y0 - L - 3, H('#d8d8e0')); R.pset(x0 - 9, y0 - L - 2, K); }
  const p = R.actor(PA.paul, px, py, t, { dir: 1, sostiene: [hx - 5, hy - 21], sonrisa: t > 3.4 });
  for (let i = 0; i <= 10; i++) { const u = i / 10; R.pset(ri(lerp(p.mano[0], hx - 5, u)), ri(lerp(p.mano[1], hy - 22, u) + Math.sin(u * Math.PI) * 2), H('#c8a878')); }
  // la capa al viento: tela parda que ondea hacia atrás (a la izquierda)
  for (let j = 0; j < 15; j++) for (let i = 0; i < 8 + j * 0.7; i++) { const x = px + 3 - i, y = py - 21 + j + ri(Math.sin(t * 9 - i * 0.6) * (i / 5)); if (i > 2 && hh(i, j, 25) > 0.2) R.pset(x, y, i > 7 + j * 0.6 ? K : (i + j) % 5 === 0 ? H('#4a3622') : H('#6a5034')); }
  proa(t, dy);
  T.planetaDelante(R, t, { encuadre: 'desierto', hora: 'noche' });
  // «3» en «Part 3» (dorado, en el cielo de la izquierda) y la fecha en «December 18th»
  if (t > ⟨1.18⟩) cifra('3', 74, 70, t, ⟨1.18⟩, { tam: 16 });
  if (t > ⟨2.0⟩) cifra('12/18', 74, 90, t, ⟨2.0⟩);
};
// ── P2 · DOS ROLLOS AL OCASO: dos bobinas ruedan por la loma de delante y desenrollan la cinta; Atom camina detrás por
// ella; «2» en «two movies», «5» y el reloj en «five hours», la arena vuela en «sand», chispas de especia en «spice» y
// un cuchillo que brilla en «betrayal» ──
const OCASO = RAM('#2a2050', '#4a2e66', '#7a3c6a', '#b04e5e', '#da6e4e', '#f09a52', '#fac878');
const DUNA_O = [RAM('#5a2e3a', '#7a3e3e', '#a05a46', '#c87e56'), RAM('#4a2632', '#6e3a36', '#9a5a40', '#c88452', '#e8a868'), RAM('#3a1e26', '#62342e', '#8e5436', '#be8048', '#e2a85e', '#f4c47a'), RAM('#2e1820', '#542c28', '#84502e', '#b47c40', '#dca45a', '#f2c478')];
const CAP2 = [[104, 4, 0.031, 0.077, 1, DUNA_O[0], 0], [118, 7, 0.022, 0.061, 3, DUNA_O[1], 0], [136, 9, 0.018, 0.047, 5, DUNA_O[2], 1], [152, 8, 0.013, 0.039, 2, DUNA_O[3], 1]];
const suelo2 = (x) => duna(x, 152, 8, 0.013, 0.039, 2);
const p2 = (t) => {
  capa('p2', () => { cieloT(0, 140, OCASO, [64, 98, 120, 2.2]); estrellasF(40, 30, 7, RAM('#d8c8e8', '#ffffff'));
    R.halo(64, 98, 30, RAM('#c86a4a', '#e88a50', '#f4ae5e', '#fcd27e'), 1.1); R.disco(64, 98, 12, H('#fde8b0')); R.disco(64, 98, 10, H('#fff6d8'));
    for (let x = 0; x < 320; x++) { const y = ri(96 + Math.sin(x * 0.05) * 2 - (x > 210 && x < 260 ? 7 - Math.abs(x - 235) * 0.2 : 0)); for (let yy = y; yy < 104; yy++) R.pset(x, yy, rampa(RAM('#5a3048', '#7a3e50', '#9a5258'), (104 - yy) * 0.2 + hh(x, yy) * 0.5, x, yy)); }
    dunasF(CAP2, 1); });
  // nubes de tres tonos a tres velocidades, pájaros, velos de polvo, un torbellino lejano y la arena que vuela
  nubes(t, [0, 16, 319, 90], RAM('#fcd8a8', '#e09a7a', '#9a5a6a'), [[30, 40, 54, 2.2], [190, 30, 40, 3.1], [260, 58, 64, 1.4], [120, 68, 34, 4]]);
  velos(t, 70, 96, H('#e8a070'), 1.2, 5); torbellino(t, 250 - t * 2 % 60, 112, 14, H('#c88a5a'));
  for (let k = 0; k < 3; k++) pajaro((t * 14 + k * 30 + 40) % 360 - 20, 52 + k * 6 + Math.sin(t + k) * 2, t, H('#3a2030'), k);
  const sopla = tramo(t, ⟨9.0⟩, ⟨9.0⟩ + 1.6); arenaVuela(t, CAP2.slice(1), 50 + ri(sopla * 120), H('#f8d8a0'), -1);
  // las dos bobinas: la primera sale en «two», la segunda en «movies»; la cinta queda tendida en la loma detrás de ellas
  const b1 = ease(tramo(t, ⟨6.6⟩, ⟨11.3⟩)), b2 = ease(tramo(t, ⟨6.96⟩, ⟨11.3⟩)), x1 = lerp(350, 96, b1), x2 = lerp(380, 168, b2);
  // la cinta tendida en la loma: banda negra de 8 px con perforaciones y fotogramas de colores (sale de cada bobina)
  for (const [bx, r, dy0] of [[x2, 18, -1], [x1, 22, 3]]) for (let x = ri(bx); x < 320; x++) { const ys = ri(suelo2(x) - 7 + dy0);
    for (let j = 0; j < 8; j++) R.pset(x, ys + j, j === 0 || j === 7 ? K : (j === 1 || j === 6) ? (x % 5 < 2 ? H('#d8c8a8') : H('#2a2430')) : (x % 14 === 0 ? K : (j === 2 ? H('#4a4250') : H('#2a2430'))));
    const fr = Math.floor(x / 14) % 4; if (x % 14 > 2 && x % 14 < 12) { R.pset(x, ys + 3, [H('#4a8a6a'), H('#c89a50'), H('#a84a3a'), H('#5a7ab8')][fr]); R.pset(x, ys + 4, [H('#2e6a4a'), H('#a87a3a'), H('#7a3a2a'), H('#3a5a8a')][fr]); } }
  for (const [bx, r] of [[x2, 18], [x1, 22]]) { const y = suelo2(bx) - r + 1; for (let i = -r; i <= r; i++) tin(bx + i + 3, suelo2(bx + i) + 1, H('#3a1e1e'), 0.5); bobina(ri(bx), ri(y), r, -bx / r); for (let k = 0; k < 10; k++) tin(bx + r - 2 + hh(k, ri(t * 9)) * 10, suelo2(bx + r) - hh(k, 2) * 6, H('#f8d8a0'), 0.75); }
  // Atom camina por la cinta, detrás de las bobinas
  const ax = ri(lerp(340, 226, ease(tramo(t, ⟨7.4⟩, ⟨10.4⟩)))), anda = t > ⟨7.4⟩ && t < ⟨10.4⟩;
  AT.atom(R, ax, ri(suelo2(ax + 4) - 7), t, { dir: -1, pose: anda ? 'camina' : t > ⟨10.4⟩ ? 'senala' : 'quieto', cara: t > ⟨10.4⟩ ? 'sorpresa' : 'sonrisa' });
  cifra('2', 150, 74, t, ⟨6.76⟩, { tam: 16 });
  if (t > ⟨8.18⟩) { cifra('5', 192, 74, t, ⟨8.18⟩, { tam: 16 }); icono('reloj', 204, 60, t, ⟨8.48⟩, H('#fff4c0'), 2); }
  // la especia: chispas naranjas que saltan de la arena en «spice»
  { const k0 = tramo(t, ⟨9.72⟩, ⟨9.72⟩ + 1.2); if (k0 > 0 && k0 < 1) for (let k = 0; k < 26; k++) { const a = hh(k, 1, 30) * 3.1, r = k0 * (10 + hh(k, 2, 30) * 30); tin(120 + Math.cos(a) * r * 1.6, 146 - Math.sin(a) * r, k % 2 ? H('#ff9a3a') : H('#ffd06a'), 1 - k0); } }
  // la traición: un cuchillo curvo de leche (un símbolo, quieto) que destella sobre la loma en «betrayal»
  if (t > ⟨10.4⟩) { const s = pop(t, ⟨10.4⟩, 0.3), cx = 236, cy = ri(70 - 3 * s); R.halo(cx + 12, cy, 16, RAM('#7a3a4a', '#a85a5a', '#d88a6a'), 0.8);
    for (let i = 0; i < 24; i++) { const y = cy + ri(-Math.sin(i / 23 * 2.4) * 6), w = i < 20 ? 2 : 1; R.pset(cx + i, y - 2, K); for (let j = -1; j < w; j++) R.pset(cx + i, y + j, j < 0 ? H('#ffffff') : H('#d8d4cc')); R.pset(cx + i, y + w, K); }
    R.rect(cx - 9, cy - 2, cx - 1, cy + 2, K); R.rect(cx - 8, cy - 1, cx - 2, cy + 1, H('#8a5a30')); R.rect(cx - 2, cy - 4, cx, cy + 4, K); R.rect(cx - 1, cy - 3, cx - 1, cy + 3, H('#c89a40'));
    if (Math.sin(t * 9) > 0) for (const [dx, dy] of [[0, -2], [0, 2], [-2, 0], [2, 0], [0, 0]]) R.pset(cx + 24 + dx, cy - 9 + dy, H('#ffffff')); }
};
// ── P3 · LA CINTA-PUENTE, de día: la cinta cruza el valle entre dos dunas como un puente y Atom pasa por encima; en
// «single story» los dos fotogramas se encienden (Caladan y la sala de la prueba); en «needle» la aguja brilla; «!» en «neck» ──
const DIA = RAM('#4a7ab8', '#6a94c8', '#8eb0d6', '#b4c8dc', '#d8d8d0', '#ecd8b0');
const DUNA_D = [RAM('#9a6a4a', '#b88a5e', '#d4a874', '#e8c290'), RAM('#7a4e34', '#a87048', '#c8925c', '#e2b274', '#f2cc90'), RAM('#5a3624', '#8a5636', '#b47a48', '#d8a062', '#eec080', '#f8d8a0')];
const CAP3 = [[98, 5, 0.027, 0.07, 2, DUNA_D[0], 0], [112, 6, 0.02, 0.058, 4, DUNA_D[1], 0]];
const p3 = (t) => {
  capa('p3', () => { cieloT(0, 112, DIA, [250, 34, 90, 1.2]); R.halo(250, 34, 26, RAM('#d8d8c8', '#ece8d0', '#f8f4e0'), 1); R.disco(250, 34, 8, H('#fffbe8'));
    for (let x = 0; x < 320; x++) { const y = ri(86 + Math.sin(x * 0.04 + 1) * 3 + (x > 40 && x < 110 ? -7 + Math.abs(x - 75) * 0.2 : 0)); for (let yy = y; yy < 96; yy++) R.pset(x, yy, rampa(RAM('#8a7a8a', '#a89098', '#c4a8a0'), (96 - yy) * 0.25 + hh(x, yy) * 0.5, x, yy)); }
    dunasF([[92, 4, 0.027, 0.07, 2, DUNA_D[0], 0], [104, 6, 0.02, 0.058, 4, DUNA_D[1], 0]], -1);
    // el valle: la ladera de la izquierda al sol, la de la derecha a media luz y el fondo hondo en sombra, con piedras
    for (let y = 108; y < 180; y++) for (let x = 0; x < 320; x++) { const izq = 66 + (y - 108) * 0.55 + Math.sin(y * 0.2) * 2, der = 258 - (y - 108) * 0.6 + Math.sin(y * 0.17) * 2, fondo = x > izq && x < der;
      let v = fondo ? 0.9 + (y - 108) * 0.025 + (hh(x >> 1, y, 31) - 0.5) * 0.6 : (x <= izq ? 4.3 : 2.9) - (y - 108) * 0.008 + (hh(x >> 1, y, 32) - 0.5) * 0.5;
      if (!fondo && Math.sin(x * 0.45 + y * 1.7 + Math.sin(y * 0.1) * 3) > 0.88) v -= 0.8; if (fondo && Math.sin(x * 0.3 + y * 1.2) > 0.9) v += 0.5; if (Math.abs(x - izq) < 1.5 || Math.abs(x - der) < 1) v = fondo ? 2 : 5; R.pset(x, y, rampa(DUNA_D[2], v, x, y)); }
    for (let k = 0; k < 12; k++) { const y = 140 + hh(k, 2, 33) * 36, x = 120 + (hh(k, 1, 33) - 0.5) * (y - 100) * 1.4, r = 1 + ri(hh(k, 3, 33) * 3); R.disco(x, y, r + 1, K); R.disco(x, y, r, H('#5a4a44')); R.pset(x - 1, y - 1, H('#8a7a70')); }
    // la sombra de la cinta en el fondo del valle
    for (let y = 150; y < 162; y++) for (let x = 90; x < 230; x++) if (di(x, y) < 0.5) tin(x, y, H('#1a0e08'), 0.35);
    // los postes de los dos extremos del puente, clavados en las laderas
    for (const x of [44, 276]) { R.rect(x - 3, 40, x + 3, 132, K); R.rect(x - 2, 41, x + 2, 132, H('#8a6a44')); R.rect(x - 2, 41, x - 1, 132, H('#aa8a5a')); R.rect(x - 4, 40, x + 4, 43, K); R.rect(x - 3, 41, x + 3, 42, H('#c8a070')); for (let yy = 50; yy < 130; yy += 11) R.pset(x + 1, yy, H('#5a4028')); } });
  nubes(t, [0, 16, 319, 82], RAM('#ffffff', '#e8e4dc', '#b4b0b8'), [[40, 40, 50, 2], [200, 24, 36, 3.2], [140, 60, 60, 1.3]]);
  for (let k = 0; k < 2; k++) pajaro((t * 18 + k * 50 + 200) % 360 - 20, 46 + k * 8, t, H('#3a3040'), k);
  arenaVuela(t, [[104, 6, 0.02, 0.058, 4]], 30, H('#fff0c8'), 1, 8);
  // la arena que cae del filo de la ladera al valle y un escarabajo que cruza el fondo
  for (let k = 0; k < 24; k++) { const u = (t * 0.7 + hh(k, 1, 34)) % 1, x = 72 + hh(k, 2, 34) * 6 + u * 14, y = 112 + u * 50; tin(x, y, H('#f2d4a0'), 0.8 * (1 - u)); }
  { const x = ri(150 + Math.sin(t * 0.4) * 40), y = 170; R.rect(x - 2, y - 1, x + 2, y + 1, K); R.rect(x - 1, y - 1, x + 1, y, H('#3a5a6a')); if (Math.floor(t * 8) % 2) { R.pset(x - 3, y + 1, K); R.pset(x + 3, y + 1, K); } }
  // la cinta-puente con sus cuerdas a los postes, sus dos fotogramas y una leve comba que se mece
  const Y0 = 58 + ri(Math.sin(t * 1.1) * 1), enc = ease(tramo(t, ⟨13.2⟩, ⟨13.6⟩));
  for (const [px, ex] of [[44, 52], [276, 268]]) { for (let i = 0; i <= 14; i++) { const u = i / 14; R.pset(ri(lerp(px, ex, u)), ri(lerp(42, Y0, u) + Math.sin(u * Math.PI) * 3), H('#c8a878')); R.pset(ri(lerp(px, ex, u)), ri(lerp(42, Y0, u) + Math.sin(u * Math.PI) * 3) + 1, H('#6a5034')); }
    for (let i = 0; i <= 14; i++) { const u = i / 14; R.pset(ri(lerp(px, ex, u)), ri(lerp(130, Y0 + 61, u) - Math.sin(u * Math.PI) * 2), H('#a88a5a')); } }
  cintaH(50, 270, Y0, 62, t, { paso: 9 });
  fotograma('cal', fCaladan(t), 64, Y0 + 7, 86, 48, t, { luz: enc, tinte: [H('#101018'), 0.4 * (1 - enc)] });
  const aguja = ease(tramo(t, ⟨15.96⟩, ⟨16.84⟩)), luz2 = ease(tramo(t, ⟨14.86⟩, ⟨15.3⟩));
  fotograma('pru', fPrueba(t, aguja), 170, Y0 + 7, 86, 48, t, { luz: Math.max(enc * 0.5, luz2), tinte: [H('#101018'), 0.4 * (1 - Math.max(enc, luz2))], fase: 1 });
  if (t > ⟨16.36⟩) { const s = pop(t, ⟨16.36⟩, 0.5); for (const [dx, dy] of [[0, -3], [0, 3], [-3, 0], [3, 0], [0, -5], [0, 5], [0, 0]]) if (s > 0.2 || Math.sin(t * 8) > 0.6) tin(170 + 43 - 1 + dx, Y0 + 7 + 33 + dy, H('#ffffff'), 0.95); }
  // la línea de oro que une los fotogramas en «single story»
  if (enc > 0) for (let x = 64; x < ri(lerp(64, 256, enc)); x++) { R.pset(x, Y0 + 57, H('#ffe890')); R.pset(x, Y0 + 58, H('#c89a30')); }
  // Atom cruza por encima, como por un puente
  const u = tramo(t, ⟨11.5⟩, ⟨17.6⟩), ax = ri(lerp(46, 212, ease(u))), para = t > ⟨13.0⟩ && t < ⟨13.9⟩;
  AT.atom(R, ax, Y0, t, { dir: 1, pose: para ? 'senala' : u > 0 && u < 1 ? 'camina' : t > ⟨17.6⟩ ? 'brazos' : 'quieto', cara: t > ⟨16.36⟩ ? 'sorpresa' : 'sonrisa' });
  icono('!', 230, 30, t, ⟨17.68⟩, H('#ffe890'), 2);
};
// ── P4 · LA CINTA EN EL CIELO DEL ANOCHECER: la cinta flota a la izquierda con el fotograma del trono; en «declares» el
// emperador alza la mano y en «war» el fotograma se enciende de naranja; en «half the universe» la mitad derecha de las
// estrellas se vuelve roja, de dentro afuera; en «So you walk» Atom echa a andar por la duna ──
const ANOCHE = RAM('#0c1030', '#16184a', '#24245e', '#3a2e6e', '#5a3a74', '#8a4a72', '#c06a6a');
const p4 = (t) => {
  capa('p4', () => { cieloT(0, 140, ANOCHE, [300, 150, 140, 1.6]); estrellasF(120, 160, 41, RAM('#a8b0d8', '#ffffff'));
    for (let k = 0; k < 40; k++) { const x = 170 + hh(k, 1, 42) * 150, y = 30 + hh(k, 2, 42) * 80; if (!fueraZonas(x, y)) R.pset(ri(x), ri(y), H('#6a70a8')); }
    // la Vía Láctea tramada en diagonal
    for (let y = 16; y < 130; y++) for (let x = 0; x < 320; x++) { const d = Math.abs((x - 160) * 0.5 - (y - 70)) ; if (d < 22 && hh(x, y, 43) > 0.55 + d / 40 && !fueraZonas(x, y)) tin(x, y, H('#b8b0e0'), 0.25); }
    dunasF([[138, 5, 0.024, 0.06, 1, RAM('#1a1630', '#2a2240', '#3e3050', '#5a4260'), 0], [152, 7, 0.017, 0.044, 4, RAM('#140f20', '#22182e', '#34243c', '#4a344a', '#664858'), 1]], -1); });
  titilan(t, 130, 50, 44, H('#ffffff'), 0, 319);
  // la mitad del universo: las estrellas de la derecha se vuelven rojas en «half the universe», de dentro afuera
  const guerra = tramo(t, ⟨19.9⟩, ⟨20.9⟩);
  if (guerra > 0) for (let k = 0; k < 90; k++) { const x = 170 + hh(k, 1, 45) * 150, y = 20 + hh(k, 2, 45) * 110; if (fueraZonas(x, y)) continue; if ((x - 170) / 150 < guerra) { const b = Math.sin(t * 4 + k) > -0.2; R.pset(ri(x), ri(y), b ? H('#ff6a3a') : H('#c83a2a')); if (k % 3 === 0 && b) for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) tin(x + dx, y + dy, H('#ff8a4a'), 0.8); } }
  if (guerra > 0) for (let y = 18; y < 130; y++) for (let x = 170; x < 170 + guerra * 150; x++) if (!fueraZonas(x, y) && (Math.sin(x * 0.05 + y * 0.08) + Math.sin(x * 0.11 - y * 0.05)) * 0.5 > 0.35 + di(x, y) * 0.6) tin(x, y, H('#a83a3a'), 0.3);
  if (guerra > 0) for (let x = 170; x < 170 + guerra * 150; x++) for (let y = 120; y < 140; y++) if (hh(x, y, 46) > 0.6 + (y - 120) / 40) tin(x, y, H('#c84a3a'), 0.3);
  // una estrella fugaz y un murciélago
  { const u = ((t - ⟨18.0⟩) * 0.5) % 1; if (u > 0 && u < 0.2) { const x = 220 + u * 5 * 60, y = 40 + u * 5 * 20; for (let i = 0; i < 8; i++) tin(x - i, y - i * 0.33, H('#ffffff'), 1 - i / 8); } }
  { const x = (t * 26) % 380 - 30, y = 100 + Math.sin(t * 3) * 6; const a = Math.sin(t * 18) > 0 ? -1 : 1; R.pset(ri(x), ri(y), K); R.pset(ri(x) - 1, ri(y) + a, K); R.pset(ri(x) + 1, ri(y) + a, K); R.pset(ri(x) - 2, ri(y), K); R.pset(ri(x) + 2, ri(y), K); }
  // la cinta que flota (se mece con el viento) con el fotograma grande del trono
  const fl = ri(Math.sin(t * 1.3) * 2), fy = 30 + fl, dedo = t > ⟨19.06⟩, fuego = tramo(t, ⟨19.52⟩, ⟨19.9⟩) * (1 - tramo(t, ⟨21.2⟩, ⟨22.0⟩));
  // la cinta entra por la izquierda, cruza con el fotograma y baja en curva hasta la duna, donde la pisa Atom
  cintaH(-4, 186, fy, 104, t, { paso: 10 });
  { const P0 = [186, fy + 52], P1 = [236, fy + 40], P2 = [236, 150], P3 = [290, 158];
    for (let i = 0; i <= 260; i++) { const u = i / 260, m = 1 - u, cx = m * m * m * P0[0] + 3 * m * m * u * P1[0] + 3 * m * u * u * P2[0] + u * u * u * P3[0], cy = m * m * m * P0[1] + 3 * m * m * u * P1[1] + 3 * m * u * u * P2[1] + u * u * u * P3[1] + Math.sin(t * 2 + u * 6) * 2 * (1 - u);
      const tx = 3 * m * m * (P1[0] - P0[0]) + 6 * m * u * (P2[0] - P1[0]) + 3 * u * u * (P3[0] - P2[0]), ty = 3 * m * m * (P1[1] - P0[1]) + 6 * m * u * (P2[1] - P1[1]) + 3 * u * u * (P3[1] - P2[1]), L = Math.hypot(tx, ty) || 1, nx = -ty / L, ny = tx / L, w = lerp(52, 9, Math.pow(u, 0.6));
      for (let k = -w; k <= w; k += 0.5) { const e = Math.abs(k) / w; R.pset(ri(cx + nx * k), ri(cy + ny * k), e > 0.94 ? K : e > 0.8 ? ((i % 10) < 4 ? H('#c8b898') : PEL[1]) : (i % 40 < 2 ? K : e < 0.2 && i % 40 > 8 && i % 40 < 32 ? H('#3a3440') : PEL[1])); } } }
  fotograma('trono', fTrono(t, dedo), 22, fy + 12, 144, 81, t, { luz: fuego, tinte: fuego > 0 ? [H('#ff7a2a'), 0.35 * fuego] : null, fase: 0.5 });
  if (fuego > 0) icono('!', 150, fy + 6, t, ⟨19.52⟩, H('#ff9a4a'), 2);
  // Atom echa a andar por la duna hacia la cinta en «So you walk into»
  const w = ease(tramo(t, ⟨21.36⟩, ⟨22.4⟩)), ax = ri(lerp(300, 262, w));
  AT.atom(R, ax, 158 - ri(w * 3), t, { dir: -1, pose: w > 0 && w < 1 ? 'camina' : t > ⟨20.06⟩ && t < ⟨21.36⟩ ? 'senala' : 'quieto', cara: guerra > 0 && t < ⟨21.36⟩ ? 'sorpresa' : 'sonrisa' });
};
// ── P5 · EL REPARTO EN LA CRESTA, de noche: la cinta tendida delante como una valla, con el fotograma del duelo; detrás,
// en fila, los nombres de la historia; en «every name» se encienden uno a uno y en «why each one matters» les salta un
// «!»; Atom entra por la izquierda en «theater» ──
const NOCHE = RAM('#080a1e', '#10143a', '#1a2052', '#2a2e66', '#3e3a74');
const REPARTO = [[PA.jessica, 24, 1], [PA.leto, 50, 1], [PA.duncan, 76, 1], [DR.gurneyDR, 102, 1], [PA.paul, 152, 1], [DR.stilgarDR, 202, -1], [PA.chani, 228, -1], [DR.baronDR, 254, -1], [DR.feydDR, 280, -1]];
const p5 = (t) => {
  capa('p5', () => { cieloT(0, 128, NOCHE, [160, 40, 120, 1.0]); estrellasF(110, 120, 51, RAM('#9aa4d0', '#ffffff'));
    R.halo(56, 44, 22, RAM('#2a3066', '#3a4280', '#4e58a0'), 1); R.disco(56, 44, 9, H('#e8e4d4')); R.disco(59, 42, 8, H('#2a3066'));
    dunasF([[100, 6, 0.03, 0.07, 3, RAM('#1a1a3a', '#262a4a', '#34385a', '#46486a'), 0], [114, 3, 0.02, 0.05, 5, RAM('#14142c', '#20223e', '#2e3050', '#3e4062', '#545474'), 1]], -1); });
  titilan(t, 104, 40, 53, H('#ffffff')); nubes(t, [0, 16, 319, 80], RAM('#4a4e86', '#343868', '#22264a'), [[60, 54, 50, 1.6], [220, 34, 38, 2.4], [150, 72, 44, 3.3]]);
  for (let k = 0; k < 3; k++) { const x = ((t * 6 + k * 120) % 360) - 20; if (k === 1) continue; R.pset(ri(x), 64 + k * 10, H('#c83a3a')); R.pset(ri(x) + 2, 64 + k * 10, H('#c83a3a')); }   // naves lejanas con su luz
  // el reparto en fila en la cresta: se encienden uno a uno en «every name» y les salta un «!» en «why each one matters»
  const n0 = ⟨23.26⟩, n1 = ⟨24.14⟩, m0 = ⟨24.74⟩, m1 = ⟨26.1⟩, N = REPARTO.length - 1;
  REPARTO.forEach(([def, x, dir], i) => { const ti = lerp(n0, n1, i / N), on = t > ti, y = 128;
    if (on) R.halo(x + 7, y - 12, 15 + Math.sin(t * 3 + i) * 1.5 + 4 * pop(t, ti, 0.4), RAM('#3a3a6a', '#5a5a8a', '#8a8ab0', '#c8c8e0'), 1);
    const o = { dir, sonrisa: on && i < 7, enfado: on && i >= 7, salto: ri(pop(t, ti, 0.3) * 3) };
    if (on) R.actor(def, x, y, t, o); else { R.actor(def, x, y, t, o); pegar(capturar(() => R.actor(def, 1, 33, t, o), 18, 34), x - 1, y - 33, { sil: [H('#0c0c22'), 0.72] }); }
    icono('!', x + 7, y - 40, t, lerp(m0, m1, i / N), i >= 7 ? H('#ff8a7a') : H('#ffe890'), 2); });
  // la cinta delante, como una valla tendida en la arena, que corre despacio; en el centro, el fotograma del duelo
  for (let y = 128; y < 136; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#14121e', '#22202e', '#36303e', '#4c4250'), 2 - (y - 128) * 0.2 + hh(x >> 1, y, 52) * 0.5, x, y));
  cintaH(-4, 324, 134, 46, t, { paso: 9, des: t * 4 });
  // los otros fotogramas de la cinta: pequeños cuadros de la historia (el mar con el castillo, el gusano, las cúpulas, el oasis)
  const picto = (X, k) => { R.rect(X, 140, X + 50, 172, H('#1a1820')); const kk = ((k % 4) + 4) % 4, cie = [RAM('#3a4a5a', '#5a6a72', '#8a9aa0'), RAM('#e89a5a', '#f0b06a', '#f8d08a'), RAM('#2a3a6a', '#4a5a8a', '#7a7aa8'), RAM('#6a9ad0', '#8ab4dc', '#b4d0e8')][kk];
    for (let y = 141; y < 172; y++) for (let x = X + 1; x < X + 50; x++) R.pset(x, y, rampa(cie, (y - 141) / 16 * 2 + hh(x, y, 54) * 0.3, x, y));
    if (kk === 0) { for (let x = X + 1; x < X + 50; x++) { R.rect(x, 160 + ri(Math.sin(x * 0.4 + t * 2)), x, 171, H('#3a5a5a')); } R.rect(X + 26, 146, X + 40, 160, H('#2a2a30')); R.rect(X + 30, 142, X + 34, 146, H('#2a2a30')); R.pset(X + 33, 150, H('#ffd060')); }
    if (kk === 1) { for (let x = X + 1; x < X + 50; x++) { const y0 = ri(160 + Math.sin(x * 0.12) * 3); R.rect(x, y0, x, 171, H('#c88a50')); } for (let x = X + 10; x < X + 40; x++) { const y0 = ri(160 - Math.sin((x - X - 10) / 30 * Math.PI) * 9); R.rect(x, y0, x, 161, (x % 5) ? H('#6a5048') : H('#3a2a28')); } }
    if (kk === 2) { R.rect(X + 1, 160, X + 49, 171, H('#a88a5a')); for (const [cx, r] of [[X + 14, 6], [X + 28, 8], [X + 40, 5]]) { R.disco(cx, 160, r, H('#c8b088')); R.rect(cx - r, 160, cx + r, 166, H('#c8b088')); } R.disco(X + 40, 146, 2, H('#e8e4d4')); }
    if (kk === 3) { R.rect(X + 1, 162, X + 49, 171, H('#d8a868')); R.rect(X + 10, 160, X + 40, 163, H('#4a8ab0')); for (const cx of [X + 12, X + 38]) { R.linea(cx, 162, cx + 2, 148, H('#6a4a2a')); for (let a = 0; a < 5; a++) R.linea(cx + 2, 148, cx + 2 + ri(Math.cos(a * 1.3) * 7), 148 + ri(Math.sin(a * 1.3) * 3) + 2, H('#3a7a3a')); } }
    R.rect(X, 140, X + 50, 140, K); R.rect(X, 172, X + 50, 172, K); R.rect(X, 140, X, 172, K); R.rect(X + 50, 140, X + 50, 172, K); };
  R.recorte([0, 134, 319, 179]); for (let k = -1; k < 6; k++) { const X = ri(k * 64 - ((t * 4) % 64) + 8); if (X > 76 && X < 196) continue; picto(X, k + Math.floor(t * 4 / 64)); } R.recorte(null);
  fotograma('duelo', fDuelo(t), 128, 139, 64, 36, t, { luz: 0.6 + Math.sin(t * 3) * 0.3, fase: 0.2 });
  // Atom entra por la izquierda por delante de la valla, en «theater», y señala la fila
  const u = ease(tramo(t, ⟨22.6⟩, ⟨23.5⟩)), ax = ri(lerp(-24, 134, u));
  AT.atom(R, ax, 140, t, { dir: 1, pose: u > 0 && u < 1 ? 'camina' : t > n0 && t < m1 ? 'senala' : 'quieto', cara: 'sonrisa' });
};
// ── P6 · EL ESTUDIO: el cartel del «3» en su caballete; en «spoilers» Atom le echa una tela por encima y la sujeta; en
// «already been on screen» señala la cinta de la pizarra (los fotogramas 1 y 2, que se encienden) ──
const pizarra6 = (t) => (R2, tt, [x0, y0, x1, y1]) => { const on = tramo(t, ⟨30.9⟩, ⟨31.7⟩);
  // la cinta de tiza con dos fotogramas: «1» y «2»
  for (let x = x0 + 6; x < x1 - 6; x++) { R.pset(x, y0 + 14, H('#e8ecdc')); R.pset(x, y1 - 14, H('#e8ecdc')); if ((x - x0) % 6 < 2) { R.pset(x, y0 + 17, H('#c8ccbc')); R.pset(x, y1 - 17, H('#c8ccbc')); } }
  for (const [k, X] of [[1, x0 + 12], [2, x0 + 50]]) { R.linea(X, y0 + 20, X + 28, y0 + 20, H('#e8ecdc')); R.linea(X, y1 - 20, X + 28, y1 - 20, H('#e8ecdc')); R.linea(X, y0 + 20, X, y1 - 20, H('#e8ecdc')); R.linea(X + 28, y0 + 20, X + 28, y1 - 20, H('#e8ecdc'));
    R.numero(String(k), X + 14, y1 - 23, { centro: true, rampa: on > 0 ? [H('#c89a30'), H('#ffe890'), H('#fff8d0')] : [H('#a8b0a0'), H('#d8dccc'), H('#f0f4e8')] }); if (on > 0) AT.anillo(R, X + 14, ri((y0 + y1) / 2), 18, 18, tt, on); } };
const cartel = (x, y, t) => { // el caballete con el cartel del «3» (dos lunas y una duna)
  R.linea(x + 4, y + 50, x + 12, y - 4, K); R.linea(x + 36, y + 50, x + 28, y - 4, K); R.linea(x + 5, y + 50, x + 13, y - 4, H('#8a5a30')); R.linea(x + 35, y + 50, x + 27, y - 4, H('#8a5a30')); R.rect(x + 2, y + 34, x + 38, y + 36, K); R.rect(x + 3, y + 34, x + 37, y + 35, H('#a87040'));
  R.rect(x, y, x + 40, y + 34, K); for (let j = 1; j < 34; j++) for (let i = 1; i < 40; i++) R.pset(x + i, y + j, rampa(RAM('#1a1a3a', '#2a2a52', '#4a3a62', '#8a5a5a', '#c88a5a'), j / 34 * 4 + hh(i, j, 61) * 0.4, x + i, y + j));
  R.disco(x + 30, y + 8, 4, H('#f0e8d0')); R.disco(x + 22, y + 6, 2, H('#e8a070')); R.poligono([[x + 1, y + 33], [x + 14, y + 25], [x + 26, y + 29], [x + 39, y + 24], [x + 39, y + 33]], H('#c88a50'));
  R.numero('3', x + 20, y + 26, { centro: true, tam: 16 }); };
const p6 = (t) => {
  const g = T.estudio(R, t, { pizarra: pizarra6(t) });
  cartel(64, 102, t);
  // la tela: cae sobre el cartel en «spoilers» y se queda, con sus pliegues
  const cae = ease(tramo(t, ⟨28.0⟩, ⟨28.5⟩));
  if (cae > 0) { const yb = ri(lerp(96, 138, cae)); for (let y = 99; y <= yb; y++) for (let x = 61; x <= 107; x++) { const pl = Math.sin(x * 0.5 + (y - 99) * 0.05) * 0.8; const borde = y === yb || x === 61 || x === 107;
      R.pset(x, y + ri(pl * (y - 99) / 40), borde ? K : rampa(RAM('#5a1a22', '#8a2a32', '#b03a3e', '#d05a4e'), 2 + pl + (y === 99 ? 1 : 0) - (y - 99) * 0.01, x, y)); } }
  // Atom: entra, se queda junto al cartel, en «spoilers» lo tapa con la tela y la sujeta; en «on screen» señala la pizarra
  const u = ease(tramo(t, ⟨27.2⟩, ⟨27.9⟩)), ax = ri(lerp(170, 124, u)), senala = t > ⟨31.3⟩;
  AT.atom(R, ax, 160, t, { s: 2, dir: senala ? 1 : -1, pose: u > 0 && u < 1 ? 'camina' : senala ? 'senala' : t > ⟨27.95⟩ ? 'sostiene' : 'quieto', cara: t > ⟨28.13⟩ && t < ⟨29.2⟩ ? 'guino' : 'sonrisa', habla: t > ⟨29.25⟩ && t < ⟨31.9⟩ && parp(t, 16) ? 1 : 0 });
  if (t > ⟨28.13⟩) icono('X', 84, 92, t, ⟨28.13⟩, H('#ff6a5a'), 2);
  T.estudioDelante(R, t, {});
};
// ── P7 · LA SALA DE CINE: butacas rojas, el haz del proyector con polvo y el telón cerrado; en «at the end» el telón se
// abre un poco y asoma la luz del «3»; en «the little» Atom enseña un poquito con dos dedos (la pantalla, una rendija);
// en «without ruining a single scene» tira del cordón y el telón se cierra del todo ──
const TELON = RAM('#3a0a12', '#5e121c', '#841c26', '#a82a32', '#c84a44');
const BUTACA = RAM('#2a0a10', '#4a141a', '#6a1e24', '#8a2a2e');
const p7 = (t) => {
  capa('p7', () => { // la sala: paredes de paneles con apliques, techo con molduras, la boca del escenario y las butacas
    // las paredes de terciopelo acolchado en rombos, con botones dorados y la luz de los apliques
    for (let y = 0; y < 124; y++) for (let x = 0; x < 320; x++) { const a = (x + y * 1.4) % 16, b = (x - y * 1.4 + 1600) % 16, lu = Math.max(0, 1 - Math.min(Math.hypot(x - 24, y - 64), Math.hypot(x - 296, y - 64)) / 70);
      let v = 1.5 + lu * 1.6 + Math.sin(a / 16 * Math.PI) * 0.5 + Math.sin(b / 16 * Math.PI) * 0.5 + (hh(x >> 1, y >> 1, 71) - 0.5) * 0.4; if (a < 1 || b < 1) v -= 0.9; if (y < 20) v = 0.8 + (hh(x, y, 78) - 0.5) * 0.5;
      R.pset(x, y, rampa(RAM('#140a10', '#24121a', '#3a1a26', '#542432', '#70303e'), v, x, y)); if (y >= 20 && a < 1 && b < 1.2) R.pset(x, y, H('#c89a50')); }
    for (let y = 22; y < 124; y += 1) for (const x of [44, 276]) { R.pset(x - 1, y, K); R.pset(x, y, H('#8a6a3a')); R.pset(x + 1, y, H('#c89a50')); R.pset(x + 2, y, H('#8a6a3a')); R.pset(x + 3, y, K); }
    // el techo con sus molduras y dos lámparas de araña apagadas
    for (let x = 0; x < 320; x++) for (let y = 0; y < 20; y++) if ((x + y * 3) % 22 < 1) R.pset(x, y, H('#3a2026'));
    for (const cx of [100, 220]) { R.linea(cx, 0, cx, 8, H('#8a6a3a')); for (let k = -3; k <= 3; k++) { R.pset(cx + k * 3, 10 + Math.abs(k), H('#c89a50')); R.pset(cx + k * 3, 11 + Math.abs(k), H('#fff0c0')); } }
    for (let x = 0; x < 320; x++) { R.pset(x, 20, H('#8a6a3a')); R.pset(x, 21, H('#c89a50')); R.pset(x, 22, K); }
    // la boca del escenario (x 60–260, y 28–118) con su marco dorado
    R.rect(56, 26, 264, 122, K); R.rect(57, 27, 263, 121, H('#b08a40')); R.rect(59, 29, 261, 119, H('#7a5a28')); R.rect(61, 31, 259, 117, K);
    for (let k = 0; k < 13; k++) { const x = 64 + k * 15; R.disco(x, 28, 1, H('#f0d080')); }
    // apliques de pared (sin letras) y la luz verde de la salida: un hombrecito que corre
    for (const x of [24, 296]) { R.rect(x - 4, 60, x + 4, 72, K); R.rect(x - 3, 61, x + 3, 71, H('#d8a050')); R.halo(x, 62, 16, RAM('#3a1a1a', '#5a2a22', '#7a3a2a'), 0.9); }
    R.rect(18, 96, 34, 106, K); R.rect(19, 97, 33, 105, H('#2a8a4a')); R.disco(23, 99, 1, H('#d8f8d8')); R.linea(23, 100, 26, 103, H('#d8f8d8')); R.linea(26, 103, 24, 105, H('#d8f8d8')); R.linea(26, 103, 29, 104, H('#d8f8d8')); R.linea(24, 101, 28, 100, H('#d8f8d8'));
    // el suelo en pendiente y las cuatro filas de butacas (de la más lejana a la más cercana)
    for (let y = 120; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#10080c', '#1c1016', '#2a1820'), 1 + (hh(x >> 2, y, 72) - 0.5) * 0.6, x, y));
  });
  // el telón: dos hojas que se abren desde el centro (ab 0–1) con pliegues que se mecen, y la luz de detrás
  const ab = ease(tramo(t, ⟨33.11⟩, ⟨33.9⟩)) * 0.3 + ease(tramo(t, ⟨34.33⟩, ⟨34.9⟩)) * 0.1 - ease(tramo(t, ⟨36.45⟩, ⟨37.9⟩)) * 0.4;
  const hueco = ri(Math.max(0, ab) * 98);
  if (hueco > 0) { R.recorte([160 - hueco, 31, 160 + hueco, 117]); for (let y = 31; y < 118; y++) for (let x = 160 - hueco; x <= 160 + hueco; x++) R.pset(x, y, rampa(RAM('#c8c0a8', '#e8e0c8', '#fff8e8'), 1.5 + Math.sin(t * 6 + y * 0.1) * 0.3 + hh(x, y, 73) * 0.4, x, y)); R.numero('3', 160, 90, { centro: true, tam: 16 }); R.recorte(null); }
  for (const lado of [-1, 1]) for (let y = 31; y < 118; y++) { const x0 = lado < 0 ? 61 : 160 + hueco, x1 = lado < 0 ? 160 - hueco : 259;
    for (let x = x0; x <= x1; x++) { const f = Math.sin((x - (lado < 0 ? 61 : 259)) * 0.55 + Math.sin(t * 1.4 + y * 0.03) * 0.5); let v = 2.2 + f * 1.2 + (y > 112 ? -0.6 : 0) + (hh(x, y, 74) - 0.5) * 0.3; if (Math.abs(x - (lado < 0 ? x1 : x0)) < 1) v = 0.3; R.pset(x, y, rampa(TELON, v, x, y)); } }
  for (let x = 61; x < 260; x++) { const y = 31 + ri(Math.abs(Math.sin(x * 0.12)) * 4); R.pset(x, y, H('#c89a50')); R.pset(x, y + 1, H('#8a6a30')); }
  // el haz del proyector desde arriba a la derecha, con el polvo que flota
  for (let y = 0; y < 118; y++) { const u = y / 118, cx = lerp(300, 160, u), w = lerp(2, 70, u); for (let x = ri(cx - w); x <= ri(cx + w); x++) if (hh(x, y, ri(t * 3)) > 0.7 - 0.1 * Math.sin(t * 2)) tin(x, y, H('#f8f0d0'), 0.16); }
  motasLuz(t, 160, 300, 4, 116, 22, H('#fff4c8'), 75);
  // las butacas, fila a fila (las de atrás, más pequeñas), con espectadores de espaldas que se mueven y palomitas que saltan
  for (let f = 0; f < 4; f++) { const y = 124 + f * 14 + f * f, w = 15 + f * 3, n = Math.ceil(330 / w) + 1; for (let k = 0; k < n; k++) { const x = ri(k * w - (f % 2) * w / 2 - 6);
      if (x > 140 && x < 178 && f === 3) continue;
      R.rect(x + 1, y, x + w - 2, y + 12 + f, K); R.rect(x + 2, y + 1, x + w - 3, y + 11 + f, BUTACA[2]); R.rect(x + 2, y + 1, x + w - 3, y + 2, BUTACA[3]); R.rect(x + 2, y + 9 + f, x + w - 3, y + 11 + f, BUTACA[1]); R.rect(x + ri(w / 2) - 1, y + 3, x + ri(w / 2), y + 8 + f, BUTACA[1]);
      const q = hh(k, f, 76); if (q > 0.45) { const cx = x + ri(w / 2), cy = y - 2 - ri(f * 0.7) + (Math.sin(t * 1.3 + k * 2 + f) > 0.96 ? -1 : 0), r = 3 + ri(f * 0.6), pelo = [H('#2a1a14'), H('#5a3a24'), H('#c8a050'), H('#8a2a1a'), H('#d8d8d8')][ri(hh(k, f, 77) * 4)];
        R.disco(cx, cy, r + 1, K); R.disco(cx, cy, r, pelo); R.pset(cx - 1, cy - r + 1, mez(pelo, H('#ffffff'), 0.3)); if (q > 0.9) { R.rect(cx - r - 1, cy - r - 1, cx + r + 1, cy - r, K); R.rect(cx - r, cy - r - 3, cx + r, cy - r - 1, H('#3a3a4a')); } } } }
  for (let k = 0; k < 4; k++) { const u = (t * 0.8 + k * 0.27) % 1; if (u < 0.4) { const x = 60 + k * 60 + u * 10, y = 132 - Math.sin(u / 0.4 * Math.PI) * 10; R.disco(ri(x), ri(y), 1, H('#fff4d8')); R.pset(ri(x), ri(y), H('#e8c070')); } }
  // Atom en la última fila, de pie en su butaca: en «the little» enseña un poquito; en «ruining» tira del cordón
  const tira = t > ⟨36.45⟩;
  const a = AT.atom(R, 160, 172, t, { s: 2, dir: tira ? 1 : -1, pose: t > ⟨34.33⟩ && t < ⟨35.9⟩ ? 'saluda' : tira ? 'sostiene' : t > ⟨32.9⟩ ? 'senala' : 'quieto', cara: tira ? 'guino' : t > ⟨33.4⟩ && t < ⟨34.2⟩ ? 'sorpresa' : 'sonrisa', habla: parp(t, 15) && t < ⟨36.4⟩ ? 1 : 0 });
  // el cordón dorado que baja del telón a su mano
  if (tira && a && a.mano) { const [mx, my] = a.mano; for (let i = 0; i <= 20; i++) { const u = i / 20; R.pset(ri(lerp(mx, 262, u)), ri(lerp(my, 40, u) + Math.sin(u * Math.PI) * 6), i % 2 ? H('#f0c860') : H('#b08a30')); } R.disco(mx, my, 2, H('#f0c860')); }
  if (t > ⟨34.33⟩ && t < ⟨35.9⟩) { const s = pop(t, ⟨34.33⟩, 0.3); R.rect(196, 84 - ri(s * 3), 197, 90 - ri(s * 3), H('#fff4c0')); R.rect(202, 84 - ri(s * 3), 203, 90 - ri(s * 3), H('#fff4c0')); }
  if (t > ⟨37.77⟩) icono('X', 160, 64, t, ⟨37.77⟩, H('#ff8a7a'), 3);
};
const efectos = [[0.35, 'avalancha'], [⟨1.18⟩, 'brillo'], [⟨2.0⟩, 'pop'], [⟨6.6⟩, 'carro'], [⟨6.76⟩, 'pop'], [⟨8.2⟩, 'tic'], [⟨9.0⟩, 'viento'], [⟨9.72⟩, 'brillo'], [⟨10.4⟩, 'golpecito'],
  [⟨13.3⟩, 'brillo'], [⟨16.36⟩, 'brillo'], [⟨17.68⟩, 'pop'], [⟨19.52⟩, 'boom'], [⟨20.06⟩, 'rafaga'], [⟨21.5⟩, 'pasos'], [⟨23.3⟩, 'campana'], [⟨24.8⟩, 'pop'], [⟨25.6⟩, 'pop'],
  [⟨27.3⟩, 'pasos'], [⟨28.13⟩, 'papel'], [⟨31.71⟩, 'tic'], [⟨33.2⟩, 'maquina'], [⟨34.4⟩, 'pop'], [⟨36.6⟩, 'whoosh'], [⟨37.8⟩, 'golpecito']];
T.rodar(E, R, [[0, p1], [⟨6.54⟩, p2], [⟨11.36⟩, p3], [⟨17.98⟩, p4], [⟨22.46⟩, p5], [⟨27.13⟩, p6], [⟨32.69⟩, p7]], { efectos, año: 0 });
'''

E['dr-gancho'] = ('El gancho', '''// DR-GANCHO (frases 1–3), sin cartela. Siete planos, cada uno con su composición; cortan en la palabra de la voz inglesa:
// 1 · LA MINIATURA (planeta desierto general, noche): NUESTRO gusano (una ola de arena con el lomo anillado, sin boca)
//   sale de la duna bajo las dos lunas (lo llama el martilleador de cuatro Fremen en una peña lejana, que alzan los
//   brazos al verlo) y Paul, de pie en su lomo con los garfios y la capa al viento, queda contra la luna grande; un
//   ornitóptero cruza por delante de la luna pequeña; «3» en «Part 3» y «12/18» en «December 18th».
// 2 · «That's two movies» (dunas al ocaso, fondo local): dos bobinas ruedan por la loma y dejan la cinta tendida; Atom
//   camina por ella; «2», «5» y el reloj, la arena que vuela en «sand», las chispas de especia en «spice» y el cuchillo
//   que destella en «betrayal».
// 3 · «And I'm going to tell them» (la cinta-puente sobre un valle, de día): Atom cruza; en «single story» se encienden
//   los fotogramas (Caladan y la sala de la prueba) y los une una línea de oro; la aguja brilla en «needle»; «!» en «neck».
// 4 · «to the moment» (la cinta flota en el cielo del anochecer): en el fotograma del trono el emperador alza la mano en
//   «declares» y en «war» todo se enciende de naranja; en «half the universe» media galaxia se pone roja; Atom echa a andar.
// 5 · «theater» (el reparto en fila en la cresta, de noche, tras la cinta con el fotograma del duelo): los nombres se
//   encienden uno a uno en «every name» y les salta un «!» en «why each one matters».
// 6 · «And don't worry» (estudio general): en «spoilers» Atom echa la tela sobre el cartel del «3»; en «on screen» señala
//   la cinta 1·2 de la pizarra.
// 7 · «and at the end» (la sala de cine): el telón se abre una rendija con el «3» detrás; en «ruining a single scene»
//   Atom tira del cordón y lo cierra.''', COMUN + GANCHO)


# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# EL PASILLO DEL CASTILLO (último plano de dr-caladan; dr-miedo lo congela): se comparte tal cual; e(k, f) da los
# instantes con las marcas de dr-caladan (⟦s⟧)
# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
PASILLO = r'''
const PIEDRA_C = RAM('#120e0e', '#241c1a', '#382a24', '#4e3c30', '#68503e', '#86684e', '#a68460', '#c4a274');
const luzPas = (x, y) => Math.max(0, 1 - Math.min(Math.hypot(x - 62, (y - 70) * 1.2), Math.hypot(x - 246, (y - 70) * 1.2)) / 120) * 4.2 + 0.6;
const pasilloFijo = () => {
  // el muro de sillares a la luz de dos antorchas, la bóveda en sombra arriba y la pilastra donde se apoya la anciana
  sillares(0, 0, 319, 150, PIEDRA_C, 12, 30, (x, y) => luzPas(x, y) - (y < 24 ? (24 - y) * 0.08 : 0), 3);
  for (let y = 0; y < 24; y++) for (let x = 0; x < 320; x++) if (di(x, y) < (24 - y) / 30) tin(x, y, K, 0.45);
  for (let y = 18; y < 150; y++) for (let x = 168; x < 184; x++) { const lx = x - 168; let v = luzPas(x, y) + 0.8 + (lx < 2 ? 1 : lx > 13 ? -1.2 : 0) + (hh(x, y >> 1, 81) - 0.5) * 0.5; if ((y - 18) % 22 === 0) v -= 1.2; R.pset(x, y, rampa(PIEDRA_C, v, x, y)); }
  // la puerta de la sala de la prueba (tablas, herrajes, arco) a la izquierda
  R.poligono([[84, 150], [84, 82], [92, 70], [110, 64], [128, 70], [136, 82], [136, 150]], K);
  for (let y = 66; y < 150; y++) for (let x = 86; x < 135; x++) { const dx = x - 110, arco = y > 82 || (dx * dx) / 520 + ((y - 84) * (y - 84)) / 330 < 1; if (!arco) continue; R.pset(x, y, rampa(RAM('#1e120a', '#3a2414', '#5a381e', '#7a4e2a', '#9a6838'), 2 + ((x - 86) % 8 === 0 ? -1.2 : 0) + (hh(x >> 1, y, 82) - 0.5) * 0.6 + luzPas(x, y) * 0.25, x, y)); }
  for (const y of [92, 128]) { R.rect(86, y, 134, y + 3, K); R.rect(87, y + 1, 133, y + 2, H('#5a5a62')); for (let x = 90; x < 134; x += 9) R.pset(x, y + 1, H('#a8a8b0')); }
  R.disco(126, 112, 3, K); R.disco(126, 112, 2, H('#c89a40'));
  // un estandarte verde con el halcón (sin letras) y un banco con un cojín
  R.rect(206, 30, 234, 32, H('#5a3a20')); for (let y = 33; y < 94; y++) for (let x = 208; x < 233; x++) { if (y > 86 && Math.abs(x - 220) > (94 - y) * 1.7) continue; const ed = x === 208 || x === 232 || (y > 86 && Math.abs(x - 220) > (94 - y) * 1.6); R.pset(x, y, ed ? K : rampa(RAM('#163a28', '#22503a', '#2e6a4a', '#3e8a5e'), 2 + (x % 4 === 0 ? -0.6 : 0) + luzPas(x, y) * 0.2, x, y)); }
  R.poligono([[220, 46], [212, 60], [220, 56], [228, 60]], H('#e8c060')); R.disco(220, 50, 2, H('#e8c060')); R.linea(220, 58, 220, 72, H('#c8a040')); R.linea(214, 64, 226, 64, H('#c8a040'));
  R.rect(258, 128, 310, 132, K); R.rect(259, 129, 309, 131, H('#7a4e2a')); for (const x of [262, 304]) { R.rect(x, 132, x + 3, 150, K); R.rect(x + 1, 133, x + 2, 150, H('#5a381e')); } R.rect(266, 123, 300, 128, K); R.rect(267, 124, 299, 127, H('#2e6a4a')); R.rect(267, 124, 299, 124, H('#4a8a5e'));
  // el ventanal emplomado al fondo a la derecha (hueco x 278–300, y 50–104) con su derrame (la tormenta va con t)
  R.rect(274, 46, 304, 108, K); R.rect(275, 47, 303, 107, PIEDRA_C[5]); R.rect(277, 49, 301, 105, K);
  // el suelo de losas con la luz de las antorchas y una alfombra estrecha
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const fila = Math.floor((y - 150) / 7), bx = (x + fila * 13) % 26; let v = luzPas(x, 70 + (y - 150) * 2) * 0.7 + 1.2 + (hh(x >> 1, y, 83) - 0.5) * 0.5; if ((y - 150) % 7 === 0 || bx === 0) v -= 1; R.pset(x, y, rampa(PIEDRA_C, v, x, y)); }
  for (let y = 158; y < 174; y++) for (let x = 0; x < 320; x++) { const v = 2.2 + (y === 158 || y === 173 ? -1.2 : (y === 160 || y === 171) ? 1 : 0) + (Math.sin(x * 0.5) > 0.8 && y > 162 && y < 169 ? 0.8 : 0) + luzPas(x, 80) * 0.15; R.pset(x, y, rampa(RAM('#2a0e10', '#4a1a1c', '#6a2a26', '#8a3e30', '#b06a3e'), v, x, y)); }
  // los soportes de hierro de las antorchas
  for (const x of [62, 246]) { R.rect(x - 2, 78, x + 2, 82, K); R.rect(x - 1, 79, x + 1, 81, H('#4a4a52')); R.linea(x, 82, x, 90, K); R.rect(x - 3, 70, x + 3, 78, K); R.rect(x - 2, 71, x + 2, 77, H('#5a3a20')); }
};
// la anciana sale de la sala, cierra la puerta y se apoya en la pilastra; en «impressed» se sorprende y en «admit» se
// rehace y sonríe mirando la puerta; e(k, f) da los instantes (las marcas de dr-caladan)
const pasillo = (t, e) => {
  capa('pasillo', pasilloFijo);
  // la tormenta por el ventanal: cielo, lluvia, el relámpago y el emplomado
  R.recorte([277, 49, 301, 105]); for (let y = 49; y < 106; y++) for (let x = 277; x < 302; x++) R.pset(x, y, rampa(RAM('#0e1418', '#1a2428', '#2a383c', '#3e5052'), (105 - y) / 56 * 2 + hh(x >> 1, y >> 2, 84) * 0.6 + Math.sin(t * 0.8 + x * 0.1) * 0.3, x, y));
  R.recorte(null); lluvia(t, [277, 49, 301, 105], 18, H('#7a9aa0'), 140, 0.25, 85);
  const rel = Math.max(pop(t, ⟦52.0⟧, 0.25), pop(t, ⟦55.1⟧, 0.2)); if (rel > 0.3) { for (let y = 49; y < 106; y++) for (let x = 277; x < 302; x++) tin(x, y, H('#e8f0ff'), 0.6 * rel); for (let y = 108; y < 150; y++) for (let x = 260; x < 319; x++) if (di(x, y) < rel * 0.4) tin(x, y, H('#c8d8ff'), 0.3); }
  for (let x = 277; x < 302; x++) if (x % 8 === 0) for (let y = 49; y < 106; y++) R.pset(x, y, H('#2a2a30')); for (let y = 49; y < 106; y += 14) for (let x = 277; x < 302; x++) R.pset(x, y, H('#2a2a30'));
  // la puerta: se abre en «leaves» (raya de luz cálida) y se cierra detrás de ella
  const ab = tramo(t, ⟦51.6⟧, ⟦52.4⟧) - tramo(t, ⟦53.0⟧, ⟦53.4⟧);
  if (ab > 0.02) { const w = ri(ab * 40); for (let y = 66; y < 150; y++) for (let x = 135 - w; x < 135; x++) { const dx = x - 110; if (y <= 82 && (dx * dx) / 520 + ((y - 84) * (y - 84)) / 330 >= 1) continue; R.pset(x, y, rampa(RAM('#5a3418', '#a86a30', '#e8a850', '#ffe0a0'), 2 + (x - 135 + w) / w * 1.4 + hh(x, y, 86) * 0.5, x, y)); }
    for (let y = 150; y < 168; y++) for (let x = 135 - w; x < 135 + (y - 150) * 2; x++) if (di(x, y) < 0.5) tin(x, y, H('#e8a850'), 0.35); }
  // las antorchas con su luz que tiembla, su humo y una polilla
  for (const [x, f] of [[62, 0], [246, 2]]) { llama(x, 68, t, 26, 1.6, f); for (let j = 0; j < 14; j++) tin(x + Math.sin(t * 2 + j * 0.5 + f) * j * 0.3, 60 - j * 2, H('#3a3030'), 0.35 * (1 - j / 14)); }
  { const a = t * 3.1, x = ri(246 + Math.cos(a) * 10 + Math.sin(t * 7) * 2), y = ri(62 + Math.sin(a * 1.3) * 6); R.pset(x, y, H('#e8dcc0')); R.pset(x + (Math.sin(t * 30) > 0 ? 1 : -1), y, H('#b8a888')); }
  // un ratón que cruza al pie del muro
  { const u = (t - ⟦51.4⟧) * 0.22; if (u > 0 && u < 1) { const x = ri(lerp(320, 190, u)), y = 155; R.rect(x - 2, y - 2, x + 2, y - 1, H('#6a5a50')); R.pset(x - 3, y - 2, H('#6a5a50')); R.pset(x - 4, y - 3, H('#e8a0a0')); for (let i = 1; i < 5; i++) R.pset(x + 2 + i, y - 1 + (Math.sin(t * 9 + i) > 0 ? 0 : -1), H('#a88888')); if (Math.floor(t * 10) % 2) R.pset(x, y, K); } }
  // la anciana: sale, se apoya con la mano en la pilastra, se sorprende y, al final, se rehace mirando la puerta
  const sale = ease(tramo(t, ⟦52.0⟧, ⟦53.0⟧)), x = ri(lerp(102, 150, sale)), apoya = t > ⟦53.1⟧ && t < ⟦55.3⟧, rehace = t > ⟦55.3⟧;
  if (sale > 0) { if (sale < 0.4) R.recorte([135 - ri(Math.max(0, ab) * 40), 0, 319, 179]);
    R.actor(PA.reverendaMadre, x, 151, t, { dir: rehace ? -1 : 1, anda: sale > 0 && sale < 1, sostiene: apoya ? [170, 118] : false, sorpresa: t > ⟦53.76⟧ && t < ⟦55.3⟧, sonrisa: rehace, triste: apoya && t < ⟦53.76⟧ });
    // el velo negro sobre el pelo gris
    for (let i = 0; i < 13; i++) R.pset(x + 1 + i, 151 - 27 + (i < 2 || i > 10 ? 1 : 0), H('#14101a'));
    R.recorte(null);
    // el sudor de la frente
    if (apoya) { const k = (t * 1.5) % 1; R.pset(x + (rehace ? 3 : 11), ri(151 - 20 + k * 6), H('#c8e0f0')); }
  }
  icono('!', 158, 104, t, ⟦53.76⟧, H('#ffe890'), 2);
};
'''

# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# DR-CALADAN
# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
CALADAN = r'''
// ── C1 · CALADAN (castillo general, la tormenta): Gurney hace la ronda por el paseo con su farol y su perro; en «oceans»
// rompe una ola grande al pie y en «storms» cae un rayo sobre el mar ──
const rayo = (t, a, x0, y0, x1, y1, caja) => { const u = t - a; if (u < 0 || u > 0.45) return 0; const on = u < 0.08 || (u > 0.14 && u < 0.24);
  if (on) { R.recorte(caja); let x = x0, y = y0; for (let k = 0; k < 9; k++) { const nx = lerp(x0, x1, (k + 1) / 9) + (hh(k, ri(a * 10), 91) - 0.5) * 12, ny = lerp(y0, y1, (k + 1) / 9); R.linea(ri(x), ri(y), ri(nx), ri(ny), H('#ffffff')); R.linea(ri(x) + 1, ri(y), ri(nx) + 1, ri(ny), H('#c8d8ff')); x = nx; y = ny; } R.recorte(null); }
  return on ? 1 : Math.max(0, 1 - (u - 0.24) / 0.2) * 0.4; };
const c1 = (t) => {
  const g = T.caladan(R, t, { camara: 'general' });
  const fl = rayo(t, ⟨3.82⟩, 120, 22, 98, 80, [24, 16, 150, 80]);
  if (fl > 0) for (let y = 16; y < 80; y++) for (let x = 0; x < 320; x++) if (!fueraZonas(x, y) && di(x, y) < fl * 0.6) tin(x, y, H('#d8e4ff'), 0.35);
  // la ola grande que rompe en «oceans»: un penacho de espuma al pie del acantilado
  { const u = tramo(t, ⟨3.24⟩, ⟨3.24⟩ + 1.4); if (u > 0 && u < 1) for (let k = 0; k < 80; k++) { const a = -Math.PI * (0.15 + hh(k, 1, 92) * 0.7), r = u * (14 + hh(k, 2, 92) * 28), x = 200 + (hh(k, 3, 92) - 0.5) * 50 + Math.cos(a) * r, y = 116 + Math.sin(a) * r + u * u * 20; tin(x, y, H(k % 3 ? '#e8f0f0' : '#ffffff'), 0.9 * (1 - u)); } }
  // Gurney hace la ronda con su farol; se para y mira el mar en «storms»
  const u = tramo(t, 0.1, ⟨3.6⟩), gx = ri(lerp(40, 150, ease(u)));
  const a = R.actor(DR.gurneyDR, gx, g.suelo, t, { dir: t > ⟨3.82⟩ && t < ⟨4.4⟩ ? -1 : 1, anda: u > 0 && u < 1, sostiene: true, sorpresa: t > ⟨3.9⟩ && t < ⟨4.6⟩ });
  if (a && a.mano) { const [mx, my] = a.mano; R.linea(mx, my, mx, my + 3, K); R.rect(mx - 2, my + 3, mx + 2, my + 9, K); R.rect(mx - 1, my + 4, mx + 1, my + 8, H('#ffd060')); R.halo(mx, my + 6, 12 + Math.sin(t * 11), RAM('#3a3a2a', '#6a5a3a', '#a8884a'), 0.7); }
  // su perro de aguas, que le sigue
  { const dx = ri(gx - 14), dy = g.suelo, pa = Math.floor(t * 8) % 2; R.rect(dx - 5, dy - 7, dx + 4, dy - 3, K); R.rect(dx - 4, dy - 6, dx + 3, dy - 4, H('#4a3426')); R.rect(dx + 3, dy - 10, dx + 8, dy - 5, K); R.rect(dx + 4, dy - 9, dx + 7, dy - 6, H('#4a3426')); R.pset(dx + 7, dy - 8, H('#e8e0d0')); R.pset(dx + 4, dy - 9, H('#2a1a14'));
    for (const lx of [-4, -2, 1, 3]) R.rect(dx + lx, dy - 3, dx + lx, dy - ((u > 0 && u < 1 && pa === (lx & 1)) ? 1 : 0), K); R.pset(dx - 6, dy - 7 - (Math.sin(t * 12) > 0 ? 1 : 0), K); R.pset(dx - 7, dy - 8 - (Math.sin(t * 12) > 0 ? 1 : 0), K); }
  T.caladanDelante(R, t, { camara: 'general' });
};
// ── C2 · LA SALA DEL CASTILLO (caladan ventana): en «Paul» entra el chico; en «Duke Leto» su padre se vuelve desde la mesa
// del mapa y le señala; en «Lady Jessica» la madre deja la ventana y le pone la mano en el hombro ──
const c2 = (t) => {
  const g = T.caladan(R, t, { camara: 'ventana' });
  const u = ease(tramo(t, ⟨4.8⟩, ⟨6.6⟩)), px = ri(lerp(28, 112, u));
  const lv = t > ⟨7.28⟩, jv = ease(tramo(t, ⟨8.6⟩, ⟨9.4⟩)), jx = ri(lerp(170, 130, jv));
  R.actor(PA.leto, 206, 150, t, { dir: lv ? -1 : 1, dedo: lv && t < ⟨8.6⟩, sonrisa: lv, habla: lv && t < ⟨8.4⟩ && parp(t, 14) });
  R.actor(PA.jessica, jx, 150, t, { dir: t > ⟨8.5⟩ ? -1 : 1, anda: jv > 0 && jv < 1, sonrisa: t > ⟨8.6⟩, sostiene: jv >= 1 ? [px + 13, 128] : false });
  R.actor(PA.paulNino, px, 151, t, { dir: 1, anda: u > 0 && u < 1, sonrisa: t > ⟨7.4⟩ });
  // el perro se despierta cuando entra Paul y mueve la cola
  if (t > ⟨5.4⟩ && t < ⟨8.2⟩) { const [dx, dy] = g.perro; R.pset(dx - 13, dy - 4 - (Math.sin(t * 14) > 0 ? 1 : 0), H('#c8a070')); R.pset(dx - 14, dy - 5 - (Math.sin(t * 14) > 0 ? 1 : 0), H('#c8a070')); icono('!', dx, dy - 16, t, ⟨5.4⟩, H('#fff4c0'), 1); }
  T.caladanDelante(R, t, { camara: 'ventana' });
};
// ── C3 · LA ORDEN (fondo local): la sala de la hermandad, fría, con tres arcos, el ojo de la vidriera y velas; las hermanas
// pasan en fila con sus velas; en «secret» la primera se vuelve y pide silencio; en «centuries» el reloj de arena da la vuelta ──
const PIEDRA_B = RAM('#0c0a12', '#16121e', '#221c2c', '#30283a', '#42384a', '#5a4e5e', '#7a6c76');
const HERMANA = { ...PA.reverendaMadre, pal: { ...PA.reverendaMadre.pal, H: hex('#3a2a24'), h: hex('#5a4030') } };
const luzB = (x, y) => Math.max(0, 1 - Math.min(Math.hypot(x - 160, (y - 40) * 1.3) / 120, Math.hypot(x - 34, y - 86) / 70, Math.hypot(x - 286, y - 86) / 70)) * 3.4 + 0.8;
const c3fijo = () => {
  sillares(0, 0, 319, 140, PIEDRA_B, 14, 28, luzB, 5);
  // tres arcos apuntados con su hondo oscuro
  for (const [cx, w, top] of [[70, 24, 52], [160, 34, 36], [250, 24, 52]]) for (let y = top; y < 140; y++) for (let x = cx - w; x <= cx + w; x++) {
    const dy = top + w - y; if (dy > 0) { const hw = w * Math.sqrt(Math.max(0, 1 - (dy / w) ** 2)) - dy * 0.3; if (Math.abs(x - cx) > hw) continue; }
    const ed = dy > 0 ? false : Math.abs(x - cx) > w - 2; R.pset(x, y, ed ? PIEDRA_B[5] : rampa(PIEDRA_B, 0.6 + (y - top) * 0.008 + (hh(x >> 1, y >> 1, 93) - 0.5) * 0.4, x, y)); }
  // la vidriera redonda del ojo, en el arco del centro
  R.disco(160, 68, 15, K); for (let y = 54; y < 83; y++) for (let x = 146; x < 175; x++) { const d = Math.hypot(x - 160, y - 68); if (d > 14) continue; const sec = Math.floor((Math.atan2(y - 68, x - 160) + Math.PI) / (Math.PI / 4));
    R.pset(x, y, Math.abs(d - 7) < 0.6 || Math.abs(d - 13.5) < 0.7 ? K : d < 7 ? H('#2a2a4a') : sec % 2 ? H('#4a3a6a') : H('#6a4a8a')); }
  R.poligono([[147, 68], [160, 62], [173, 68], [160, 74]], K); R.poligono([[149, 68], [160, 63], [171, 68], [160, 73]], H('#d8d0e8')); R.disco(160, 68, 4, H('#3a6ac8')); R.disco(160, 68, 2, K); R.pset(159, 67, H('#ffffff'));
  // el suelo de losas pulidas
  for (let y = 140; y < 180; y++) for (let x = 0; x < 320; x++) { const fy = y - 140, bx = (x + Math.floor(fy / 8) * 16) % 32; let v = 1.5 + luzB(x, 180 - fy * 2) * 0.45 + (hh(x >> 1, y, 94) - 0.5) * 0.4; if (fy % 8 === 0 || bx === 0) v -= 0.9; R.pset(x, y, rampa(PIEDRA_B, v, x, y)); }
  // los candeleros de pie y el pedestal del reloj de arena
  for (const x of [34, 286]) { R.rect(x - 1, 96, x + 1, 150, K); R.rect(x, 96, x, 150, H('#6a6a72')); R.rect(x - 6, 148, x + 6, 152, K); R.rect(x - 5, 149, x + 5, 151, H('#4a4a52')); R.rect(x - 4, 92, x + 4, 96, K); R.rect(x - 3, 93, x + 3, 95, H('#8a8a92')); R.rect(x - 2, 84, x + 2, 92, H('#e8e0d0')); }
  R.rect(146, 124, 174, 150, K); R.rect(147, 125, 173, 150, PIEDRA_B[4]); R.rect(147, 125, 173, 126, PIEDRA_B[6]); R.rect(144, 120, 176, 124, K); R.rect(145, 121, 175, 123, PIEDRA_B[5]);
};
// el reloj de arena grande; giro 0→1 le da la vuelta (la arena llena, arriba, empieza a caer)
const reloj = (cx, cy, t, giro) => { const a = giro * Math.PI, ca = Math.cos(a), sa = Math.sin(a), P = (x, y) => [ri(cx + x * ca - y * sa), ri(cy + x * sa + y * ca)];
  for (let y = -14; y <= 14; y++) { const w = 1 + Math.abs(y) * 0.55; for (let x = -Math.ceil(w); x <= Math.ceil(w); x++) { const [X, Y] = P(x, y), lleno = y < 0 ? y > -3 : y > 4; R.pset(X, Y, Math.abs(x) >= w - 0.5 ? H('#a8c0d0') : lleno ? H('#e8b060') : H('#2a3040')); } }
  for (const yy of [-15, 15]) for (let x = -9; x <= 9; x++) { const [X, Y] = P(x, yy); R.pset(X, Y, H('#8a5a30')); const [X2, Y2] = P(x, yy + (yy < 0 ? -1 : 1)); R.pset(X2, Y2, K); }
  for (const xx of [-8, 8]) for (let y = -15; y <= 15; y++) { const [X, Y] = P(xx, y); R.pset(X, Y, H('#6a4020')); }
  if (giro > 0.98) for (let j = 0; j < 12; j++) if ((j + ri(t * 12)) % 3) { const [X, Y] = P(0, j - 2); R.pset(X, Y, H('#ffd080')); } };
const c3 = (t) => {
  capa('c3', c3fijo);
  for (const [x, f] of [[34, 0], [286, 1.3]]) llama(x, 83, t, 22, 1.1, f);
  for (let y = 84; y < 150; y++) { const w = (y - 84) * 0.35 + 6; for (let x = ri(160 - w); x <= ri(160 + w); x++) if (di(x, y) < 0.18) tin(x, y, H('#6a8ae8'), 0.25); }
  motasLuz(t, 140, 180, 84, 148, 14, H('#a8b8f0'), 95);
  reloj(160, 104, t, ease(tramo(t, ⟨13.4⟩, ⟨14.0⟩)));
  // las hermanas pasan en fila, de derecha a izquierda, cada una con su vela; la primera se para y pide silencio
  const xs = [];
  for (const i of [3, 2, 1, 0]) { const dt = i * 0.5, u = tramo(t, ⟨9.6⟩ + dt, ⟨9.6⟩ + 3.4 + dt), para = i === 0 && t > ⟨11.6⟩ && t < ⟨13.3⟩;
    const x = ri(lerp(310 + i * 30, 48 + i * 52, ease(u))), def = i % 2 ? HERMANA : PA.reverendaMadre; xs[i] = x;
    for (let yy = 150; yy < 162; yy++) for (let xx = x - 10; xx < x + 26; xx++) { const e = ((xx - x - 7) / 18) ** 2 + ((yy - 156) / 5) ** 2; if (e < 1 && di(xx, yy) < (1 - e) * 0.6) tin(xx, yy, H('#c89a5a'), 0.35); }
    const a = R.actor(def, x, 156, t, { dir: para ? 1 : -1, anda: u > 0 && u < 1 && !para, sostiene: !para, dedo: para, triste: !para });
    if (a && a.mano && !para) { const [mx, my] = a.mano; R.rect(mx - 1, my - 6, mx + 1, my, H('#e8e0d0')); R.rect(mx - 1, my - 6, mx - 1, my, H('#c8c0b0')); R.halo(mx, my - 8, 22 + Math.sin(t * 9 + i), RAM('#2a2030', '#4a3a3a', '#6a5040', '#8a6a48'), 0.9); llama(mx, my - 7, t, 0, 0.8, i * 1.7); }
    for (let k = 0; k < 13; k++) R.pset(x + 1 + k, 156 - 27 + (k < 2 || k > 10 ? 1 : 0), H('#0e0a14')); }
  // el «chis»: tres soplos que salen de la que pide silencio
  if (t > ⟨11.7⟩ && t < ⟨13.2⟩) for (let k = 0; k < 3; k++) { const u = ((t * 1.4 + k * 0.33) % 1); tin(xs[0] + 18 + u * 10, 134 - u * 6 - k * 2, H('#c8d0e8'), 0.85 * (1 - u)); }
  vin(1, H('#06040c'), 0.5);
};
// ── C4 · EL TAPIZ DE LOS LINAJES (inserto): las casas nobles arriba, con sus escudos sin letras, y sus hilos que bajan; una
// mano de la orden guía un hilo en «steering»; los hilos se trenzan y en «single goal» se juntan en un nudo de oro ──
const ESCUDOS = [[44, '#2e6a4a', 'halcon'], [96, '#8a2a2a', 'toro'], [148, '#4a4a9a', 'estrella'], [176, '#c8a040', 'sol'], [228, '#5a5a5a', 'triangulo'], [276, '#7a4a9a', 'ola']];
const TELA = RAM('#2a1a12', '#46301e', '#64462a', '#86603a', '#a87e4c', '#c49c62');
const c4fijo = () => {
  sillares(0, 0, 319, 179, PIEDRA_C, 12, 30, (x, y) => 1.4 + Math.max(0, 1 - Math.hypot(x - 12, y - 150) / 110) * 2.6 + Math.max(0, 1 - Math.hypot(x - 308, y - 150) / 110) * 2.6, 7);
  R.rect(18, 20, 302, 23, K); R.rect(19, 21, 301, 22, H('#c89a40')); for (const x of [16, 304]) { R.disco(x, 21, 4, K); R.disco(x, 21, 3, H('#e8c060')); }
  for (let y = 24; y < 164; y++) for (let x = 24; x < 297; x++) { const bord = x < 30 || x > 290 || y < 30 || y > 157; let v = 2.6 + ((x + y) % 2 ? 0.25 : -0.25) + (hh(x >> 2, y >> 2, 96) - 0.5) * 0.5 + Math.sin(x * 0.04) * 0.3 + ((y - 24) % 9 === 0 ? -0.4 : 0);
    if (bord) v = (x + y) % 6 < 3 ? 4.6 : 1.4; R.pset(x, y, rampa(TELA, v, x, y)); }
  for (let x = 24; x < 297; x++) { R.pset(x, 24, K); R.pset(x, 163, K); } for (let y = 24; y < 164; y++) { R.pset(24, y, K); R.pset(296, y, K); }
  // las flores tejidas del fondo del tapiz
  for (let k = 0; k < 30; k++) { const x = 40 + hh(k, 1, 97) * 240, y = 66 + hh(k, 2, 97) * 86; if (Math.abs(x - 160) < 30 && y > 120) continue; R.pset(ri(x), ri(y), H('#c8a060')); R.pset(ri(x) - 1, ri(y), H('#8a6a3a')); R.pset(ri(x) + 1, ri(y), H('#8a6a3a')); R.pset(ri(x), ri(y) - 1, H('#8a6a3a')); R.pset(ri(x), ri(y) + 1, H('#4a6a3a')); }
  for (const [cx, col, fig] of ESCUDOS) { R.poligono([[cx - 11, 36], [cx + 11, 36], [cx + 11, 48], [cx, 58], [cx - 11, 48]], K); R.poligono([[cx - 10, 37], [cx + 10, 37], [cx + 10, 48], [cx, 57], [cx - 10, 48]], H(col)); R.linea(cx - 9, 38, cx + 9, 38, mez(H(col), H('#ffffff'), 0.35));
    const c = H('#f0d890'); if (fig === 'halcon') R.poligono([[cx, 41], [cx - 7, 50], [cx, 47], [cx + 7, 50]], c); if (fig === 'toro') { R.rect(cx - 3, 43, cx + 3, 50, c); R.linea(cx - 3, 43, cx - 6, 40, c); R.linea(cx + 3, 43, cx + 6, 40, c); }
    if (fig === 'estrella') { R.linea(cx, 40, cx, 52, c); R.linea(cx - 6, 46, cx + 6, 46, c); R.linea(cx - 4, 42, cx + 4, 50, c); R.linea(cx + 4, 42, cx - 4, 50, c); } if (fig === 'sol') { R.disco(cx, 46, 4, H('#8a5a20')); R.disco(cx, 46, 3, H('#ffe890')); }
    if (fig === 'triangulo') R.poligono([[cx, 40], [cx - 6, 51], [cx + 6, 51]], H('#e8c060')); if (fig === 'ola') for (let i = -6; i <= 6; i++) { R.pset(cx + i, ri(46 + Math.sin(i * 0.9) * 2), c); R.pset(cx + i, ri(49 + Math.sin(i * 0.9) * 2), c); } }
};
const hilo = (i, u) => { const [cx, col] = ESCUDOS[i], n = 80; let px = cx, py = 58; for (let k = 1; k <= ri(n * u); k++) { const v = k / n, x = lerp(cx, 160, Math.pow(v, 1.3)) + Math.sin(v * 9 + i * 1.7) * 9 * (1 - v) * Math.sin(v * Math.PI), y = lerp(58, 140, v);
  R.linea(ri(px), ri(py), ri(x), ri(y), H(col)); R.linea(ri(px) + 1, ri(py), ri(x) + 1, ri(y), mez(H(col), K, 0.3)); R.pset(ri(x), ri(y) - 1, mez(H(col), H('#ffffff'), 0.35)); px = x; py = y; } return [px, py]; };
const c4 = (t) => {
  capa('c4', c4fijo);
  const teje = tramo(t, ⟨14.1⟩, ⟨17.6⟩), gol = ease(tramo(t, ⟨17.7⟩, ⟨18.3⟩));
  let tiro = null; ESCUDOS.forEach((e, i) => { const p = hilo(i, cl1(teje * 1.25 - i * 0.05)); if (i === 1) tiro = p; });
  if (gol > 0) { R.halo(160, 141, 20 * gol + Math.sin(t * 6) * 2, RAM('#6a4a1a', '#a87a2a', '#e8b040', '#fff0a0'), 1.1); R.disco(160, 141, 4, K); R.disco(160, 141, 3, H('#ffd040')); R.pset(159, 140, H('#ffffff'));
    for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283 + t, r = 10 + 4 * Math.sin(t * 4 + k); tin(160 + Math.cos(a) * r, 141 + Math.sin(a) * r * 0.7, H('#fff4c0'), 0.9); } }
  for (const [x, f] of [[12, 0], [308, 1.1]]) { R.rect(x - 3, 150, x + 3, 179, K); R.rect(x - 2, 151, x + 2, 179, H('#e8e0d0')); R.rect(x - 2, 151, x - 1, 179, H('#fff8e8')); llama(x, 148, t, 30, 1.3, f); }
  for (let x = 26; x < 296; x += 3) { const s = ri(Math.sin(t * 2 + x * 0.1) * 1.5); R.linea(x, 164, x + s, 170, H('#c49c62')); R.pset(x + s, 171, H('#86603a')); }
  // la mano de la orden (manga negra) que guía el hilo de la segunda casa en «steering»
  const m = tramo(t, ⟨14.0⟩, ⟨17.4⟩); if (m > 0 && m < 1 && tiro) { const wx = ri(tiro[0] + 5), wy = ri(Math.max(tiro[1] + 3, 136)); if (tiro[1] + 3 < 136) R.linea(ri(tiro[0]), ri(tiro[1]), wx - 2, wy, H('#8a2a2a')); T.brazo(R, wx + 34, 198, wx + 2, wy, '#1a1620', -1, { codo: [wx + 26, wy + 26] }); }
  if (gol > 0.9) icono('!', 160, 116, t, ⟨18.0⟩, H('#ffe890'), 2);
};
// ── C5 · EL CUARTO DE PAUL, de noche (fondo local): Paul duerme y se revuelve; en «a man able to see» se abre la puerta y
// Jessica, con el manto de la orden, le mira desde el umbral; sueña con dunas y lunas; en «dreaming of a desert» la ventana
// se llena de arena ──
const PIEDRA_N = RAM('#0e0e14', '#1a1a22', '#282832', '#383a44', '#4c4e58', '#646672', '#80828c');
const luzN = (x, y) => Math.max(0, 1 - Math.hypot(x - 166, (y - 120) * 1.1) / 110) * 3.4 + 0.7;
const c5fijo = () => {
  sillares(0, 0, 319, 150, PIEDRA_N, 11, 26, luzN, 9);
  for (const y of [0, 10]) { R.rect(0, y, 319, y + 6, K); for (let x = 0; x < 320; x++) for (let j = 1; j < 6; j++) R.pset(x, y + j, rampa(RAM('#1a120c', '#2e2014', '#46301c', '#5e4226'), 1.6 + (j === 1 ? 1 : 0) + (Math.sin(x * 0.2 + y) > 0.8 ? -0.6 : 0) + hh(x >> 2, j) * 0.4, x, y + j)); }
  // la ventana en arco (hueco x 186–234, y 36–100), su derrame y el alféizar
  R.rect(180, 30, 240, 106, K); for (let y = 31; y < 106; y++) for (let x = 181; x < 240; x++) R.pset(x, y, rampa(PIEDRA_N, 3 + (x < 186 || x > 234 ? 0.8 : 0) + hh(x, y, 101) * 0.4, x, y));
  R.rect(178, 100, 242, 106, K); R.rect(179, 101, 241, 104, PIEDRA_N[5]); R.rect(179, 101, 241, 101, PIEDRA_N[6]);
  // la puerta del pasillo (x 262–300, y 64–150): hueco y hoja de tablas
  R.rect(258, 60, 304, 150, K); R.rect(259, 61, 303, 150, PIEDRA_N[4]); R.rect(262, 64, 300, 150, K);
  // la estantería sobre la cama con libros sin letras, una maqueta de tóptero y una caracola
  R.rect(40, 66, 134, 69, K); R.rect(41, 66, 133, 67, H('#7a5a3a')); for (let k = 0; k < 9; k++) { const x = 44 + k * 5, hgt = 12 + (k * 7) % 5; R.rect(x, 66 - hgt, x + 4, 65, K); R.rect(x + 1, 67 - hgt, x + 3, 65, H(['#6a2a2a', '#2e6a4a', '#3a4a7a', '#8a6a2a'][k % 4])); R.pset(x + 2, 60 - (hgt >> 1), H('#e8c060')); }
  // un mapa de los mares de Caladan, enmarcado, sobre la cama
  R.rect(62, 78, 128, 112, K); R.rect(63, 79, 127, 111, H('#8a6a3a')); for (let y = 81; y < 110; y++) for (let x = 65; x < 126; x++) { const isla = Math.sin(x * 0.11 + y * 0.07) + Math.sin(x * 0.05 - y * 0.13) * 1.2 > 1.1; R.pset(x, y, isla ? rampa(RAM('#5a6a3a', '#7a8a4a', '#a8a868'), 1 + hh(x, y, 109) * 1.4, x, y) : rampa(RAM('#2a4a5a', '#3a5e6e', '#527a84'), 1 + Math.sin(x * 0.6 + y * 0.3) * 0.4 + hh(x, y, 110) * 0.6, x, y)); }
  R.disco(116, 102, 4, H('#c8b080')); R.linea(112, 102, 120, 102, H('#5a3a20')); R.linea(116, 98, 116, 106, H('#5a3a20')); R.pset(80, 92, H('#e8e0d0')); R.pset(81, 91, H('#e8e0d0')); R.pset(96, 100, H('#e8e0d0'));
  R.rect(96, 60, 120, 62, K); R.rect(97, 60, 119, 61, H('#a8a8b0')); R.linea(92, 57, 124, 57, H('#8a8a94')); R.linea(108, 57, 108, 60, K); R.rect(126, 58, 132, 65, K); R.rect(127, 59, 131, 64, H('#e8c8b0'));
  // la cama: cabecero de madera tallada, colchón, almohada; la mesilla con la vela; la alfombra; el suelo de tablas
  tablas(0, 150, 319, 179, RAM('#140c08', '#2a1a10', '#422a18', '#5a3a22', '#76502e'), (x, y) => 1.6 + luzN(x, y - 30) * 0.5, 5);
  for (let y = 160; y < 178; y++) for (let x = 60; x < 250; x++) { const e = ((x - 155) / 95) ** 2 + ((y - 169) / 9) ** 2; if (e > 1) continue; R.pset(x, y, e > 0.85 ? H('#6a2a2a') : (x + y) % 6 < 2 ? H('#8a4a3a') : H('#2e5a4a')); }
  R.rect(28, 98, 40, 152, K); R.rect(29, 99, 39, 152, H('#5a3a22')); R.rect(29, 99, 31, 152, H('#7a5a3a')); R.disco(34, 98, 6, K); R.disco(34, 98, 5, H('#7a5a3a')); R.disco(33, 97, 2, H('#9a7a4a'));
  R.rect(40, 130, 150, 152, K); R.rect(41, 131, 149, 151, H('#4a2e1a')); R.rect(41, 131, 149, 132, H('#6a4a2a')); for (const x of [42, 146]) { R.rect(x, 151, x + 3, 158, K); R.rect(x + 1, 151, x + 2, 157, H('#4a2e1a')); }
  R.rect(158, 128, 180, 132, K); R.rect(159, 129, 179, 131, H('#7a5a3a')); R.rect(160, 132, 178, 152, K); R.rect(161, 133, 177, 151, H('#5a3a22')); R.rect(165, 140, 173, 141, H('#c89a40'));
};
// Paul tumbado: el chibi girado (la cabeza a la izquierda, en la almohada), con la manta encima
// Paul dormido de lado en la almohada: la cabeza (pelo negro, cara, ojo cerrado y boca) y el hombro bajo la manta
const tumbado = (x, y, t, o) => { const piel = H('#c89a72'), pielS = H('#a87a56'), pelo = H('#1c1424'), pel2 = H('#3a3046'), bocaY = o.triste ? 1 : 0;
  R.disco(x + 7, y + 7, 7, K); R.disco(x + 7, y + 7, 6, piel); for (let j = 1; j < 14; j++) for (let i = 1; i < 7; i++) if (Math.hypot(i - 7, j - 7) < 6.5) R.pset(x + i, y + j, i < 3 || j < 3 ? pelo : i < 5 && (i + j) % 3 === 0 ? pel2 : pelo);
  R.pset(x + 10, y + 5, K); R.pset(x + 11, y + 5, K); R.pset(x + 10, y + 4, pielS); R.pset(x + 13, y + 7, pielS); R.pset(x + 11, y + 10 + bocaY, K); R.pset(x + 10, y + 10, pielS); R.pset(x + 8, y + 12, pielS); };
const c5 = (t) => {
  capa('c5', c5fijo);
  // por la ventana, la tormenta sobre el mar; en «dreaming of a desert» sube la arena y la llena
  const ar = ease(tramo(t, ⟨22.3⟩, ⟨23.1⟩)), nivel = ri(lerp(101, 30, ar));
  R.recorte([186, 36, 234, 100]);
  for (let y = 36; y < 101; y++) for (let x = 186; x < 235; x++) R.pset(x, y, y < 74 ? rampa(RAM('#0e1a1c', '#1a2a2e', '#2a3e40', '#3e5452'), (y - 36) / 38 * 3 + hh(x >> 1, y >> 2, 102) * 0.5 + Math.sin(t + x * 0.1) * 0.2, x, y) : rampa(RAM('#0e1e22', '#1a3034', '#2a464a', '#4a6a6a'), 1.5 + Math.sin(x * 0.4 + t * 3 + y) * 0.8 + (y - 74) * 0.04, x, y));
  if (Math.sin(t * 2.2) > 0.6) R.disco(198, 66, 1, H('#ffe890'));
  for (let x = 186; x < 235; x++) { const yo = ri(74 + Math.sin(x * 0.3 + t * 2) * 1.5); R.pset(x, yo, H('#a8c8c8')); }
  if (ar > 0) { for (let x = 186; x < 235; x++) { const top = nivel + ri(Math.sin(x * 0.12 + 1) * 4 * (1 - ar * 0.3)); for (let y = Math.max(36, top); y < 101; y++) R.pset(x, y, rampa(RAM('#8a5a32', '#b47e48', '#d8a462', '#f0c47e'), 2.4 + (y === Math.max(36, top) ? 1 : 0) + (Math.sin(x * 0.2 - y * 0.1) > 0.5 ? 0.6 : -0.3) + hh(x, y, 103) * 0.4, x, y)); }
    for (let k = 0; k < 24; k++) { const u = (t * 1.8 + hh(k, 1, 104)) % 1; tin(186 + hh(k, 2, 104) * 48, 36 + u * (nivel - 36), H('#f8d8a0'), 0.9); } }
  R.recorte(null);
  lluvia(t, [186, 36, 234, 100], ar > 0.5 ? 0 : 14, H('#8aa8b0'), 130, 0.3, 105);
  for (const x of [210]) for (let y = 36; y < 101; y++) R.pset(x, y, H('#2a2a30')); for (const y of [58, 80]) for (let x = 186; x < 235; x++) R.pset(x, y, H('#2a2a30'));
  // la arena que se cuela por el alféizar
  if (ar > 0.6) for (let k = 0; k < 16; k++) { const u = (t * 1.2 + hh(k, 1, 106)) % 1, x = 190 + hh(k, 2, 106) * 40; tin(x + u * 3, 101 + u * 40, H('#f0c88a'), 0.9 * (1 - u)); }
  // la vela de la mesilla, que tiembla
  R.rect(167, 117, 171, 128, K); R.rect(168, 118, 170, 128, H('#e8e0d0')); llama(169, 116, t, 34, 1, 0);
  // Paul, dormido; se revuelve dos veces
  const rev = Math.max(pop(t, ⟨20.4⟩, 0.5), pop(t, ⟨21.6⟩, 0.5)), py = 111 - ri(rev * 2);
  R.rect(42, 121, 62, 130, K); R.rect(43, 122, 61, 129, H('#e8e4dc')); R.rect(43, 122, 61, 123, H('#ffffff'));
  tumbado(48, py + 2, t, { triste: t > ⟨22.4⟩ });
  // la manta verde con su pliegue (tapa el cuerpo y deja la cabeza)
  for (let x = 58; x < 150; x++) { const top = ri(122 + Math.sin((x - 58) / 92 * Math.PI) * -4 + Math.sin(x * 0.3 + rev * 3) * rev); for (let y = top; y < 140; y++) R.pset(x, y, y === top ? K : rampa(RAM('#163a28', '#22503a', '#2e6a4a', '#3e8a5e'), 2 + (y === top + 1 ? 1 : 0) + Math.sin(x * 0.35 + y * 0.1) * 0.5 + luzN(x, y) * 0.25, x, y)); }
  // el sueño: una nube con dunas y dos lunas sobre la cama
  const sue = ease(tramo(t, ⟨21.3⟩, ⟨21.9⟩)); if (sue > 0) { R.disco(70, 104, 1, H('#d8d8e8')); R.disco(78, 96, 2, H('#d8d8e8')); const r = ri(15 * sue);
    R.disco(96, 78, r + 1, K); R.disco(96, 78, r, H('#e8e4f0')); if (r > 12) { R.recorte([84, 68, 108, 88]); for (let x = 84; x < 109; x++) { const y0 = ri(82 + Math.sin(x * 0.3) * 2); R.linea(x, y0, x, 90, H('#d8a462')); } R.disco(100, 72, 2, H('#c8c0a0')); R.disco(92, 73, 1, H('#e8a070')); R.recorte(null); } }
  // Jessica en la puerta: la hoja se abre en «a man able to see» y ella mira, con la luz del pasillo detrás
  const ab = ease(tramo(t, ⟨18.7⟩, ⟨19.3⟩)), w = ri(ab * 32);
  for (let y = 64; y < 150; y++) for (let x = 262; x < 301; x++) R.pset(x, y, x < 262 + w ? rampa(RAM('#3a2414', '#7a4a22', '#c08a40', '#f0c070'), 1.6 + (x - 262) / 32 + hh(x, y, 107) * 0.4, x, y) : rampa(RAM('#1e120a', '#3a2414', '#5a381e', '#7a4e2a'), 1.6 + ((x - 262) % 7 === 0 ? -1 : 0) + hh(x >> 1, y, 108) * 0.4, x, y));
  if (ab > 0) { for (let y = 150; y < 175; y++) for (let x = 262 - (y - 150); x < 262 + w; x++) if (di(x, y) < 0.45) tin(x, y, H('#e8b060'), 0.35); R.recorte([262, 0, 300, 179]); R.actor(PA.jessica, 270, 150, t, { dir: -1, triste: t < ⟨22.4⟩, sorpresa: t > ⟨22.4⟩ }); R.recorte(null); }
  icono('?', 278, 112, t, ⟨19.3⟩, H('#d8e0ff'), 1);
};
// ── C6 · EL SUEÑO (fondo local): un desierto de color pálido bajo una luna enorme; Paul anda descalzo y deja sus primeras
// huellas en «never set foot on»; en «blue-eyed girl» aparece Chani en la cresta con los ojos azules que brillan, y en
// «never met» se deshace en arena ──
const SUENO = RAM('#4a3a6a', '#6a4a7a', '#8a5a84', '#ae6e88', '#cc8a8a', '#e4aa8e', '#f4cc9e');
const DUNA_S = [RAM('#7a5a7a', '#9a6e84', '#ba8a8e', '#d4a698'), RAM('#8a5a64', '#b07a72', '#d09c80', '#e8bc90', '#f6d4a4')];
const dunaS = (x) => duna(x, 140, 10, 0.016, 0.041, 2.2);
const c6 = (t) => {
  capa('c6', () => { cieloT(0, 130, SUENO, [230, 64, 120, 1.4]); estrellasF(90, 60, 111, RAM('#e8d8f0', '#ffffff'));
    R.halo(230, 64, 52, RAM('#9a6a8a', '#b88a98', '#d8b0b0', '#f0d4c4'), 1.1); R.disco(230, 64, 30, H('#f4ecdc')); R.disco(230, 64, 28, H('#fbf6ea'));
    for (let k = 0; k < 14; k++) { const a = hh(k, 1, 112) * 6.28, r = hh(k, 2, 112) * 22; R.disco(ri(230 + Math.cos(a) * r), ri(64 + Math.sin(a) * r), 2 + ri(hh(k, 3, 112) * 3), H('#e8dccc')); }
    R.disco(98, 46, 7, H('#f0d4c0')); R.disco(96, 44, 6, H('#f8e4d0'));
    dunasF([[112, 6, 0.024, 0.06, 1, DUNA_S[0], 0], [140, 10, 0.016, 0.041, 2.2, DUNA_S[1], 1]], 1); });
  nubes(t, [0, 16, 319, 100], RAM('#fbe8e0', '#e4b8bc', '#b48aa0'), [[30, 50, 50, 1.2], [160, 34, 30, 2.1], [250, 90, 44, 0.8]]);
  velos(t, 96, 124, H('#f8e0d0'), 1, 3, 4);
  // a lo lejos, algo enorme se mueve bajo la arena: una loma que avanza con su polvareda
  { const lx = 330 - ((t * 7) % 420), ly = 118; for (let i = -26; i <= 26; i++) { const hgt = Math.cos(i / 26 * Math.PI / 2) * 5; for (let j = 0; j < hgt; j++) R.pset(ri(lx + i), ri(ly - j), j > hgt - 1.2 ? H('#f6d4a4') : i > 0 ? H('#d09c80') : H('#b07a72')); } for (let k = 0; k < 14; k++) tin(lx + 28 + hh(k, 1, 116) * 10, ly - 2 - hh(k, 2, 116) * 8, H('#f8e0c8'), 0.6); }
  // rizaduras y piedrecitas del primer término
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) if (y > dunaS(x) + 4 && Math.sin(x * 0.32 + y * 1.4 + Math.sin(x * 0.05) * 3) > 0.9) tin(x, y, H('#a87a70'), 0.45);
  for (let k = 0; k < 8; k++) { const x = 30 + hh(k, 1, 117) * 260, y = 160 + hh(k, 2, 117) * 16; R.disco(ri(x), ri(y), 2, H('#8a6464')); R.pset(ri(x) - 1, ri(y) - 1, H('#c89a8a')); }
  // las chispas de sueño que flotan
  for (let k = 0; k < 30; k++) { const u = (t * 0.05 + hh(k, 1, 113)) % 1, x = hh(k, 2, 113) * 320 + Math.sin(t + k) * 6, y = 170 - u * 150; if (Math.sin(t * 3 + k) > 0 && !fueraZonas(x, y)) tin(x, y, H('#fff4e8'), 0.8); }
  // Paul camina descalzo y deja sus huellas (las primeras) en «never set foot on»
  const u = ease(tramo(t, ⟨23.3⟩, ⟨25.2⟩)), px = ri(lerp(20, 120, u));
  for (let k = 0; k < 16; k++) { const hx = 24 + k * 6; if (hx > px - 2) break; if (t < ⟨24.42⟩ && hx < 60) continue; const hy = ri(dunaS(hx + 7)) + 1 + (k % 2); R.pset(hx + 6, hy, H('#9a6a64')); R.pset(hx + 7, hy, H('#9a6a64')); R.pset(hx + 6, hy - 1, H('#c08a7a')); }
  const ch = tramo(t, ⟨25.0⟩, ⟨26.1⟩), va = tramo(t, ⟨27.8⟩, ⟨28.69⟩) * 0.75;
  R.actor(PA.paulNino, px, ri(dunaS(px + 7)) + 1, t, { dir: 1, anda: u > 0 && u < 1, sorpresa: ch > 0 && t < ⟨27.0⟩, dedo: t > ⟨27.0⟩ && t < ⟨27.9⟩, triste: va > 0 });
  // Chani en la cresta: aparece de un remolino de arena, le brillan los ojos y se deshace en arena hacia la derecha
  const cx = 214, cy = ri(dunaS(221)) + 1;
  if (ch > 0 && va < 1) { const cap = capturar(() => R.actor(PA.chani, 1, 31, t, { dir: -1, sonrisa: t > ⟨26.6⟩ }), 18, 33);
    for (const [x, y, c] of cap.px) { const q = hh(x, y, 114); if (q > ch) continue; if (q < va * 1.1) continue; R.pset(cx - 1 + x, cy - 31 + y, c); }
    if (va === 0) { const ex = cx + 2, ey = cy - 21; for (const xx of [ex, ex + 4]) { R.pset(xx, ey, H('#5a9aff')); R.pset(xx, ey + 1, H('#3a6ae8')); } if (Math.sin(t * 6) > 0) { R.halo(ex + 2, ey, 9, RAM('#4a6ae8', '#7a9aff', '#c8d8ff'), 0.9); for (const xx of [ex, ex + 4]) R.pset(xx, ey, H('#e8f4ff')); } } }
  { const s = Math.max(tramo(t, ⟨24.9⟩, ⟨25.5⟩) * (1 - tramo(t, ⟨26.0⟩, ⟨26.6⟩)), va * 1.3); if (s > 0) for (let k = 0; k < 60; k++) { const a = hh(k, 1, 115) * 6.28 + t * 4, r = 4 + hh(k, 2, 115) * 14 + va * 40 * hh(k, 3, 115); tin(cx + 8 + Math.cos(a) * r + va * 30, cy - 14 + Math.sin(a) * r * 0.6, H('#f8d4a8'), 0.9 * s); } }
  vin(1, H('#fff0f0'), 0.45);
};
// ── C7 · LA SALA DE LA PRUEBA (interior prueba general): en «One night» relampaguea en la ventana; la reverenda madre
// espera junto a la caja y en «calls him into a room» señala; Paul entra por la izquierda y se queda mirando la caja ──
const c7 = (t) => {
  const g = T.interior(R, t, { encuadre: 'prueba' });
  const rel = Math.max(pop(t, ⟨28.9⟩, 0.3), pop(t, ⟨29.3⟩, 0.15)); if (rel > 0.2) { for (let y = 30; y < 97; y++) for (let x = 34; x < 63; x++) tin(x, y, H('#e8f0ff'), 0.7 * rel); for (let y = 97; y < 176; y++) { const x0 = 34 + (y - 97) * 0.5, x1 = 62 + (y - 97) * 1.3; for (let x = ri(x0); x < ri(x1); x++) if (di(x, y) < rel * 0.45) tin(x, y, H('#c8d8ff'), 0.3); } }
  const u = ease(tramo(t, ⟨30.5⟩, ⟨32.5⟩)), px = ri(lerp(-14, 134, u)), llama_ = t > ⟨31.24⟩ && t < ⟨32.3⟩;
  R.actor(PA.reverendaMadre, 176, 150, t, { dir: -1, dedo: llama_, habla: t > ⟨29.6⟩ && t < ⟨32.5⟩ && parp(t, 12) });
  for (let i = 0; i < 13; i++) R.pset(177 + i, 150 - 27 + (i < 2 || i > 10 ? 1 : 0), H('#14101a'));
  R.actor(PA.paulNino, px, 150, t, { dir: 1, anda: u > 0 && u < 1, sorpresa: t > ⟨32.6⟩ });
  icono('?', 141, 112, t, ⟨32.7⟩, H('#d8e0ff'), 1);
  T.interiorDelante(R, t, { encuadre: 'prueba' });
};
// ── C8 · LA CAJA (interior prueba caja): en «put his hand inside» el brazo de Paul entra en la boca de la caja; en «pain
// like fire» la caja brilla por dentro y el brazo tiembla; al final baja desde arriba la mano de la anciana con la aguja ──
const c8 = (t) => {
  const dolor = ease(tramo(t, ⟨36.96⟩, ⟨37.72⟩)), g = T.interior(R, t, { encuadre: 'prueba', camara: 'caja', dolor: dolor * (0.8 + 0.2 * Math.sin(t * 9)) });
  const m = ease(tramo(t, ⟨33.5⟩, ⟨34.46⟩)), tb = dolor > 0.3 ? ri(Math.sin(t * 40) * 1.2) : 0;
  const wx = ri(lerp(96, 124, m)) + tb, wy = ri(lerp(150, 108, m)) + tb;
  // el brazo sale de detrás de la losa: se guarda la losa y el fuste y se vuelven a pintar encima
  const B = R.buf, sv = []; for (let y = 133; y < 180; y++) for (let x = 40; x < 200; x++) sv.push(B[y * 320 + x]);
  if (m > 0) T.brazo(R, wx - 30, 196, wx, wy, '#2e6a4a', 1, { codo: [wx - 22, wy + 40] });
  { let i = 0; for (let y = 133; y < 180; y++) for (let x = 40; x < 200; x++, i++) B[y * 320 + x] = sv[i]; }
  T.interiorDelante(R, t, { encuadre: 'prueba', camara: 'caja', dolor });
  // las gotas de sudor que caen del brazo cuando duele
  if (dolor > 0.3) for (let k = 0; k < 3; k++) { const u = (t * 1.6 + k * 0.33) % 1; R.pset(ri(wx - 18 - k * 9), ri(wy + 14 + u * 30), H('#c8e0f0')); }
  // la mano de la anciana baja con la aguja (manga negra)
  const b = ease(tramo(t, ⟨37.9⟩, ⟨38.45⟩)); if (b > 0) { const hx = 176, hy = ri(lerp(-20, 44, b)); T.brazo(R, 214, -30, hx, hy, '#1a1620', -1, { codo: [216, hy - 22] }); T.g_aguja(R, hx - 8, hy + 2, t, -1, { largo: 16, caida: 6 }); }
};
// ── C9 · LAS SOMBRAS EN EL MURO (fondo local): la vela del primer término proyecta en la pared las sombras enormes de los
// dos; en «needle held to his neck» la sombra de la aguja llega al cuello; brilla en «gom jabbar»; en «pulls his hand
// out» la sombra de Paul tiembla; «!» en «he dies» ──
const c9fijo = () => {
  sillares(0, 0, 319, 158, PIEDRA_C, 12, 28, (x, y) => Math.max(0, 1 - Math.hypot(x - 30, (y - 150) * 1.1) / 260) * 5 + 0.4, 12);
  for (let y = 158; y < 180; y++) for (let x = 0; x < 320; x++) { const bx = (x + Math.floor((y - 158) / 6) * 11) % 22; let v = 1.4 + Math.max(0, 1 - Math.hypot(x - 30, y - 170) / 200) * 3 + (hh(x >> 1, y, 121) - 0.5) * 0.5; if ((y - 158) % 6 === 0 || bx === 0) v -= 1; R.pset(x, y, rampa(PIEDRA_C, v, x, y)); }
  // un soporte de antorcha apagada y una argolla en el muro
  R.rect(284, 60, 290, 70, K); R.rect(285, 61, 289, 69, H('#4a4a52')); R.disco(262, 120, 4, K); R.disco(262, 120, 3, H('#5a5a62')); R.disco(262, 120, 2, PIEDRA_C[3]);
  // el escabel de piedra con la caja negra entre los dos
  R.rect(140, 150, 160, 158, K); R.rect(141, 151, 159, 158, PIEDRA_C[5]); R.rect(141, 151, 159, 151, PIEDRA_C[7]);
  R.rect(142, 138, 158, 150, K); R.rect(143, 139, 157, 149, H('#141218')); R.rect(143, 139, 157, 139, H('#3a3644')); R.rect(146, 143, 154, 146, H('#2a2632'));
};
const c9 = (t) => {
  capa('c9', c9fijo);
  const tiembla = t > ⟨43.0⟩ && t < ⟨44.3⟩ ? ri(Math.sin(t * 45)) : 0, ag = ease(tramo(t, ⟨38.6⟩, ⟨39.98⟩)), fl = Math.sin(t * 13) + Math.sin(t * 7.3) * 0.6;
  const quien = (X, Y = 38) => () => { const p = R.actor(PA.paulNino, X + 2 + tiembla, Y, t, { dir: 1, sostiene: [X + 21, Y - 8], sorpresa: t > ⟨39.9⟩ });
    const rm = R.actor(PA.reverendaMadre, X + 40, Y, t, { dir: -1, sostiene: [ri(lerp(X + 36, X + 25, ag)), ri(lerp(Y - 11, Y - 16, ag))] }); for (let i = 0; i < 13; i++) R.pset(X + 41 + i, Y - 27 + (i < 2 || i > 10 ? 1 : 0), H('#14101a'));
    T.g_aguja(R, rm.mano[0], rm.mano[1], t, -1, { largo: 9, caida: 1 }); return rm.mano; };
  // la sombra (tres veces más grande, hacia arriba a la derecha, temblando con la llama)
  const cap = capturar(quien(0), 60, 40); pegar(cap, 92 + ri(fl * 0.8), 44 + ri(fl * 0.5), { s: 3, sil: [H('#0e0806'), 0.62] });
  // los dos de verdad, pequeños, junto a la caja
  const mano = quien(120, 158)();
  R.rect(142, 138, 158, 150, K); R.rect(143, 139, 157, 149, H('#141218')); R.rect(143, 139, 157, 139, H('#3a3644'));
  // el destello de la aguja en «gom jabbar» y en «he dies»
  for (const a of [⟨40.8⟩, ⟨44.62⟩]) { const s = pop(t, a, 0.5); if (s > 0) { const x = mano[0] - 9, y = mano[1] + 1; R.halo(x, y, 8 * s + 2, RAM('#8a8aa0', '#c8c8e0', '#ffffff'), 1); for (const [dx, dy] of [[0, -4], [0, 4], [-4, 0], [4, 0]]) R.linea(x, y, x + dx * s, y + dy * s, H('#ffffff')); } }
  icono('!', 140, 100, t, ⟨44.62⟩, H('#ff8a7a'), 2);
  // la vela grande del primer término, abajo a la izquierda
  R.halo(31, 120, 50 + Math.sin(t * 13), LLAMA, 0.9);
  R.rect(20, 132, 42, 179, K); for (let y = 133; y < 180; y++) for (let x = 21; x < 42; x++) R.pset(x, y, rampa(RAM('#a89a80', '#c8bca0', '#e8dcc0', '#fff8e8'), 2.4 - (x - 21) * 0.08 + (x < 25 ? 0.8 : 0) + hh(x, y >> 2, 122) * 0.3, x, y));
  for (const [dx, L] of [[3, 10], [11, 16], [17, 7]]) { R.rect(21 + dx, 133, 22 + dx, 133 + L, H('#fff8e8')); R.pset(21 + dx, 134 + L, H('#e8dcc0')); }
  R.linea(31, 132, 31, 128, K); llamaG(31, 128, t, 2, 1.4);
};
// ── C10 · LA VELA DE CERCA (fondo local): la vela grande delante, a la derecha, y al fondo Paul con la mano en la caja y la
// aguja al cuello; un relámpago en la ventana en «endures it»; Paul tiembla y suda, la caja tiñe de rojo la pared, una
// polilla revolotea loca alrededor de la llama y una gota de cera corre vela abajo; en «repeating a litany» le rodean
// anillos de calma; en «fear is the mind-killer» la llama deja de temblar, el rojo se apaga, Paul deja de temblar, la
// gota de cera se para y la polilla se posa tranquila en el borde de la vela ──
const c10fijo = () => {
  sillares(0, 0, 319, 150, PIEDRA_C, 10, 24, (x, y) => Math.max(0, 1 - Math.hypot(x - 244, (y - 70) * 1.1) / 230) * 4.4 + 0.3, 13);
  // el tapiz del halcón, en la penumbra, y la ventana con la tormenta lejos
  for (let y = 18; y < 96; y++) for (let x = 120; x < 168; x++) { const ed = x === 120 || x === 167 || y === 18 || y === 95; R.pset(x, y, ed ? K : rampa(RAM('#0e2418', '#163a28', '#22503a', '#2e6a4a'), 1.2 + (x % 3 === 0 ? -0.4 : 0) + Math.max(0, 1 - Math.hypot(x - 244, y - 70) / 200) * 2, x, y)); }
  R.poligono([[144, 40], [134, 58], [144, 52], [154, 58]], H('#8a7030')); R.disco(144, 44, 2, H('#8a7030'));
  R.rect(28, 30, 60, 90, K); R.rect(30, 32, 58, 88, H('#0e1418')); for (let y = 32; y < 89; y++) for (let x = 30; x < 59; x++) R.pset(x, y, rampa(RAM('#0a1014', '#141e24', '#1e2c32'), (y - 32) / 56 * 2 + hh(x >> 1, y >> 2, 134) * 0.5, x, y));
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { let v = 0.9 + Math.max(0, 1 - Math.hypot(x - 244, y - 150) / 220) * 3 + (hh(x >> 1, y, 131) - 0.5) * 0.5; if ((y - 150) % 7 === 0) v -= 0.8; R.pset(x, y, rampa(PIEDRA_C, v, x, y)); }
  for (let y = 152; y < 172; y++) for (let x = 40; x < 200; x++) { const e = ((x - 120) / 80) ** 2 + ((y - 162) / 10) ** 2; if (e >= 1) continue; const an = Math.atan2((y - 162) * 8, x - 120), m = Math.sin(an * 8) > 0.6 && e > 0.3 && e < 0.6; R.pset(x, y, e > 0.88 ? H('#c8a040') : e > 0.8 ? H('#1a3a28') : m ? H('#c8a040') : e < 0.12 ? H('#6a2a2a') : (x + y) % 5 < 2 ? H('#22503a') : H('#1a4030')); }
  R.rect(96, 142, 116, 150, K); R.rect(97, 143, 115, 150, PIEDRA_C[4]); R.rect(98, 130, 114, 142, K); R.rect(99, 131, 113, 141, H('#141218')); R.rect(99, 131, 113, 131, H('#3a3644'));
};
// un resplandor suave (mezcla, no trama) de color c, radios rx × ry y fuerza a, que cae como (1 − d)²
const brillo = (cx, cy, rx, ry, c, a) => { if (a <= 0.01) return; for (let y = Math.max(0, ri(cy - ry)); y <= Math.min(179, cy + ry); y++) for (let x = Math.max(0, ri(cx - rx)); x <= Math.min(319, cx + rx); x++) { const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d < 1) tin(x, y, c, a * (1 - Math.sqrt(d)) ** 2); } };
const c10 = (t) => {
  capa('c10', c10fijo);
  const calma = ease(tramo(t, ⟨49.26⟩, ⟨50.3⟩)), tem = lerp(2.6, 0.25, calma), posa = ease(tramo(t, ⟨49.6⟩, ⟨50.7⟩));
  // la tormenta sigue fuera: un relámpago en «endures it» ilumina la ventana y su reflejo en el muro
  const rel = Math.max(0, 1 - Math.abs(t - ⟨45.62⟩) / 0.16) + Math.max(0, 1 - Math.abs(t - ⟨45.95⟩) / 0.1) * 0.6;
  lluvia(t, [30, 32, 58, 88], 10, H('#3a5a60'), 120, 0.3, 132);
  if (rel > 0) { for (let y = 32; y < 89; y++) for (let x = 30; x < 59; x++) tin(x, y, H('#d8e4f8'), Math.min(0.85, rel)); brillo(44, 60, 46, 40, H('#a8b8d8'), 0.35 * Math.min(1, rel)); }
  for (const x of [44]) for (let y = 32; y < 89; y++) R.pset(x, y, H('#2a2a30')); for (const y of [50, 70]) for (let x = 30; x < 59; x++) R.pset(x, y, H('#2a2a30'));
  // el brillo del dolor en la boca de la caja tiñe de rojo el muro de detrás y se apaga con la calma; luego, una luz fría
  const d = (1 - calma) * (0.7 + 0.3 * Math.sin(t * 9));
  if (d > 0.05) { brillo(98, 126, 66, 44, H('#e0481a'), 0.62 * d); R.halo(98, 136, 10 * d + 3, RAM('#5a2a10', '#a8501a', '#e88a2a', '#ffc860'), 1.1); }
  if (calma > 0) brillo(88, 118, 46, 30, H('#8ab8f0'), 0.3 * calma);
  // Paul con la mano dentro, los ojos cerrados y el sudor; tiembla hasta la calma; la anciana con la aguja al cuello
  const tb = ri(Math.sin(t * 37) * (1 - calma) * 1.3);
  const p = R.actor(PA.paulNino, 78 + tb, 150, t, { dir: 1, sostiene: [98, 136], parpadea: t > ⟨45.9⟩, sorpresa: t < ⟨45.9⟩ });
  const rm = R.actor(PA.reverendaMadre, 118, 150, t, { dir: -1, sostiene: [99, 125] }); for (let i = 0; i < 13; i++) R.pset(119 + i, 150 - 27 + (i < 2 || i > 10 ? 1 : 0), H('#14101a'));
  T.g_aguja(R, rm.mano[0], rm.mano[1], t, -1, { largo: 8, caida: 1 });
  R.rect(98, 130, 114, 142, K); R.rect(99, 131, 113, 141, H('#141218')); R.rect(99, 131, 113, 131, H('#3a3644'));
  for (let k = 0; k < 4; k++) { const u = (t * (1.2 - calma * 0.8) + k * 0.25) % 1; if (calma < 0.9 || k === 0) R.pset(ri(80 + k * 3 + Math.sin(k) * 2), ri(118 + u * 20), H('#c8e8ff')); }
  // los anillos de calma de la letanía alrededor de la cabeza: nacen en cada palabra y se ensanchan
  if (t > ⟨46.82⟩) for (let k = 0; k < 4; k++) { const u = ((t - ⟨46.82⟩) * 0.55 + k * 0.25) % 1, rx = 8 + u * 30, ry = 4 + u * 13, a = (1 - u) * (0.6 + calma * 0.4);
    for (let q = 0; q < 72; q++) { const an = q / 72 * 6.283; tin(85 + Math.cos(an) * rx, 116 + Math.sin(an) * ry, H('#c8e4ff'), Math.min(1, a * 1.2)); } }
  if (calma > 0) icono('!', 85, 80, t, ⟨50.3⟩, H('#a8d0ff'), 1);
  // la vela grande del primer término, con la cera que chorrea y la llama que tiembla hasta la calma
  R.halo(244, 56, 64 + Math.sin(t * 13) * tem, LLAMA, 0.9);
  R.rect(226, 70, 262, 179, K); for (let y = 71; y < 180; y++) for (let x = 227; x < 262; x++) R.pset(x, y, rampa(RAM('#8a7a60', '#b0a080', '#d8c8a8', '#f4ead0', '#fffaf0'), 2.6 - (x - 227) * 0.06 + (x < 233 ? 1.2 : 0) + hh(x, y >> 2, 133) * 0.3 + (y < 74 ? 1 : 0), x, y));
  for (const [dx, L] of [[4, 22], [12, 40], [21, 14], [29, 30]]) { R.rect(227 + dx, 71, 229 + dx, 71 + L, H('#fffaf0')); R.disco(228 + dx, 72 + L, 1, H('#f4ead0')); }
  // una gota de cera nueva corre vela abajo mientras dura el dolor y se para (se cuaja) en la calma
  { const u = ease(tramo(t, ⟨45.3⟩, ⟨49.5⟩)) * 0.8 + calma * 0.2, yb = ri(72 + u * 52); R.rect(249, 70, 252, yb, H('#fffaf0')); R.rect(253, 72, 253, yb - 1, H('#b0a080')); R.rect(249, 71, 249, yb, H('#ffffff')); R.disco(251, yb + 2, 3, H('#fffaf0')); R.pset(253, yb + 3, H('#b0a080')); R.pset(250, yb + 1, H('#ffffff')); }
  R.linea(244, 70, 244, 65, K); llamaG(244, 66, t, 3, tem);
  // la polilla: revolotea loca alrededor de la llama y, en la calma, se posa en el borde de la vela con las alas quietas
  { const an = t * 6.1 + Math.sin(t * 2.3) * 1.5, r = 15 + Math.sin(t * 3.1) * 5, ox = 244 + Math.cos(an) * r * 1.3, oy = 44 + Math.sin(an) * r * 0.7 + Math.sin(t * 11) * 2;
    const mx = ri(lerp(ox, 258, posa)), my = ri(lerp(oy, 68, posa)), alas = posa < 1 ? (Math.sin(t * 42) > 0 ? -1 : 1) : (Math.sin(t * 1.6) > 0.85 ? -1 : 0);
    if (posa < 1) brillo(mx, my, 6, 5, H('#fff4c0'), 0.4);
    for (let j = -1; j <= 2; j++) R.pset(mx, my + j, j < 0 ? H('#6a5a44') : H('#3a2a1e')); R.pset(mx, my - 2, H('#2a1e14'));
    for (const s2 of [-1, 1]) { for (let i = 1; i <= 3; i++) { R.pset(mx + s2 * i, my + alas * (i > 1 ? 2 : 1) - (i === 3 ? 0 : 0), i === 3 ? H('#b8a888') : H('#f0e4c8')); R.pset(mx + s2 * i, my + 1 + alas * (i > 1 ? 1 : 0), H('#c8b898')); } R.pset(mx + s2 * 2, my + 2, H('#a89878')); } }
};
const efectos = [[⟨3.24⟩, 'ola'], [⟨3.82⟩, 'trueno'], [⟨5.0⟩, 'pasos'], [⟨5.5⟩, 'guau'], [⟨9.8⟩, 'pasos'], [⟨11.8⟩, 'campana'], [⟨13.5⟩, 'golpecito'], [⟨15.0⟩, 'papel'], [⟨17.7⟩, 'brillo'],
  [⟨18.75⟩, 'puerta'], [⟨22.4⟩, 'viento'], [⟨24.42⟩, 'pasos'], [⟨26.1⟩, 'brillo'], [⟨27.8⟩, 'whoosh'], [⟨28.9⟩, 'trueno'], [⟨30.6⟩, 'pasos'], [⟨34.4⟩, 'golpecito'], [⟨37.0⟩, 'zumbido'],
  [⟨38.0⟩, 'whoosh'], [⟨40.8⟩, 'brillo'], [⟨43.1⟩, 'tic'], [⟨44.62⟩, 'golpecito'], [⟨45.62⟩, 'trueno'], [⟨46.9⟩, 'campana'], [⟨49.3⟩, 'brillo'], [⟨51.7⟩, 'puerta'], [⟨52.3⟩, 'pasos'], [⟨53.1⟩, 'cerrojo'], [⟨53.76⟩, 'pop']];
T.rodar(E, R, [[0, c1], [⟨4.70⟩, c2], [⟨9.58⟩, c3], [⟨14.10⟩, c4], [⟨18.62⟩, c5], [⟨23.14⟩, c6], [⟨28.70⟩, c7], [⟨33.24⟩, c8], [⟨38.48⟩, c9], [⟨44.96⟩, c10], [⟨51.24⟩, (t) => pasillo(t, en)]], { efectos, año: 0 });
'''

E['dr-caladan'] = ('Caladan', '''// DR-CALADAN (frases 4–5), sin cartela. Once planos; cortan en la palabra de la voz inglesa:
// 1 · «It all begins on Caladan» (castillo general, la tormenta): Gurney hace la ronda con su farol y su perro; ola grande
//   en «oceans» y rayo en «storms».
// 2 · «home to Paul» (castillo ventana): Paul entra; en «Duke Leto» el padre se vuelve y le señala; en «Lady Jessica» la
//   madre deja la ventana y le pone la mano en el hombro; el perro se despierta.
// 3 · «who belongs to the Bene Gesserit» (la sala de la orden, fondo local): las hermanas pasan con sus velas bajo el
//   ojo de la vidriera; en «secret» la primera pide silencio; en «centuries» el reloj de arena da la vuelta.
// 4 · «steering the bloodlines» (el tapiz de los linajes, inserto): los hilos de seis casas bajan y se trenzan; una mano
//   de la orden guía uno; en «single goal» se juntan en un nudo de oro.
// 5 · «a man able to see» (el cuarto de Paul, fondo local): Jessica abre la puerta y le mira dormir; él sueña con dunas
//   y lunas; en «dreaming of a desert» la ventana se llena de arena.
// 6 · «desert he has never set foot on» (el sueño, fondo local): Paul deja sus primeras huellas; en «blue-eyed girl»
//   Chani aparece en la cresta con los ojos azules; en «never met» se deshace en arena.
// 7 · «One night» (interior prueba general): relámpago; la reverenda madre señala en «calls him into a room» y Paul entra.
// 8 · «makes him put his hand» (interior prueba caja): el brazo entra; en «pain like fire» la caja brilla por dentro y el
//   brazo tiembla; baja la mano con la aguja.
// 9 · «holds a poison needle» (las sombras en el muro, fondo local): la sombra de la aguja llega al cuello; destello en
//   «gom jabbar»; la sombra de Paul tiembla en «pulls his hand out»; «!» en «he dies».
// 10 · «and Paul endures it» (la vela de cerca, fondo local): relámpago en la ventana; Paul tiembla y suda, el rojo de la caja
//   en el muro, la polilla loca alrededor de la llama y una gota de cera que baja; anillos de calma en «litany»; en «fear
//   is the mind-killer» la llama se calma, el rojo se apaga, Paul deja de temblar, la cera se para y la polilla se posa.
// 11 · «until the old woman leaves» (el pasillo del castillo, fondo local): sale, cierra, se apoya en la pilastra; «!» en
//   «impressed»; en «admit» se rehace y sonríe mirando la puerta. dr-miedo congela su último fotograma.''', COMUN + PASILLO + CALADAN.replace("(t) => pasillo(t, en)", "(t) => pasillo(t, e)").replace("const efectos", "const e = en;\nconst efectos", 1))


# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
# DR-MIEDO (PAUSA «fíjate»)
# ════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
MIEDO = r'''
const MC = { caladan: [0.5, 28.304], prueba: [28.704, 56.355] };
const enC = (k, f) => MC[k][0] + (MC[k][1] - MC[k][0]) * f;   // los instantes de dr-caladan (la escena que se congela)
const TF = 56.6;   // el último fotograma de dr-caladan
const habla = (t) => (t > 0.2 && t < 35.2 && Math.sin(t * 17) > -0.2 && Math.sin(t * 2.1) > -0.8 ? 1 : 0);
const gris = () => { AT.pausa(R, 1); vin(1); };
// un soplo de aire (tres rizos blancos) que sale de (x, y) hacia dir, u 0–1 del viaje
const soplo = (x, y, dir, u, largo = 30, c = H('#e8f4ff')) => { if (u <= 0 || u >= 1) return; for (let k = 0; k < 3; k++) { const v = cl1(u * 1.4 - k * 0.15), px = x + dir * v * largo, py = y + (k - 1) * 4 + Math.sin(v * 6) * 2; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 1.5; tin(px + Math.cos(a) * 2 * dir, py + Math.sin(a) * 2, c, 0.9 * (1 - v)); } } };
// una flecha de color (de (x0, y) a (x1, y)), con punta y contorno; u 0–1 cuánto se ha dibujado
const flecha = (x0, x1, y, u, c, g = 3) => { if (u <= 0) return; const x = lerp(x0, x1, u), d = Math.sign(x1 - x0) || 1;
  for (let j = -g; j <= g; j++) R.linea(ri(x0), y + j, ri(x - d * 4), y + j, Math.abs(j) === g ? K : c); for (let j = -g - 4; j <= g + 4; j++) { const w = g + 5 - Math.abs(j); for (let i = 0; i < w; i++) R.pset(ri(x - d * (4 - i)), y + j, i === w - 1 || Math.abs(j) === g + 4 ? K : c); } };
// un corazón rojo (centro x, y; tamaño s)
const corazon = (x, y, s, c = H('#e83a4a')) => { R.disco(ri(x - s * 0.5), ri(y - s * 0.2), ri(s * 0.6) + 1, K); R.disco(ri(x + s * 0.5), ri(y - s * 0.2), ri(s * 0.6) + 1, K); R.poligono([[ri(x - s * 1.2), ri(y)], [ri(x + s * 1.2), ri(y)], [ri(x), ri(y + s * 1.4)]], K);
  R.disco(ri(x - s * 0.5), ri(y - s * 0.2), ri(s * 0.6), c); R.disco(ri(x + s * 0.5), ri(y - s * 0.2), ri(s * 0.6), c); R.poligono([[ri(x - s * 1.05), ri(y)], [ri(x + s * 1.05), ri(y)], [ri(x), ri(y + s * 1.2)]], c); R.pset(ri(x - s * 0.6), ri(y - s * 0.5), H('#ffb0b8')); };
// un trazo de electrocardiograma entre x0 y x1 en la base yb: n latidos (espaciado per), con el pico alto a; hasta xmax
const pulso = (x0, x1, yb, per, a, xmax, c) => { let py = yb; for (let x = x0; x <= Math.min(x1, xmax); x++) { const f = ((x - x0) % per) / per; let y = yb; if (f > 0.4 && f < 0.46) y = yb - a; else if (f >= 0.46 && f < 0.52) y = yb + a * 0.4; else if (f > 0.7 && f < 0.82) y = yb - a * 0.18; R.linea(x - 1, ri(py), x, ri(y), c); py = y; } return py; };

// ── M1 · EL PASILLO CONGELADO (la costura con dr-caladan): gris y viñeta en 0,35 s; entra Atom al doble, señala a la
// anciana en «notice this», la rodea con su órbita en «litany» y en «breathing trick» suelta tres soplos de aire ──
const m1 = (t) => {
  pasillo(TF, enC); const u = ease(tramo(t, 0, 0.35)); AT.pausa(R, u); vin(u);
  const w = ease(tramo(t, 0.3, ⟨1.5⟩)), ax = ri(lerp(350, 232, w)), sen = t > ⟨1.5⟩ && t < ⟨3.3⟩;
  if (t > ⟨1.98⟩) AT.anillo(R, 158, 136, 15, 22, t, tramo(t, ⟨1.98⟩, ⟨2.5⟩));
  const a = AT.atom(R, ax, 178, t, { s: 2, dir: -1, pose: w < 1 ? 'camina' : sen ? 'senala' : t > ⟨3.3⟩ ? 'quieto' : 'saluda', cara: t > ⟨3.3⟩ ? 'guino' : 'sonrisa', habla: habla(t) });
  for (let k = 0; k < 3; k++) soplo(ax - 12, 150, -1, tramo(t, ⟨3.36⟩ + k * 0.3, ⟨3.36⟩ + 1.2 + k * 0.3), 44);
  icono('!', ax, 116, t, ⟨0.6⟩, H('#ffe890'), 3);
};
// ── M2 · LA MESA DEL ESTUDIO (estudio mesa, congelada): en la hoja de la mesa, el pulso (a color) sube y se acelera en
// «speeds up»; el corazón late cada vez más deprisa en «heart»; en «panic feeds on itself» una flecha en bucle lo rodea ──
const m2 = (t) => {
  const g = T.estudio(R, t, { encuadre: 'estudio', camara: 'mesa' }); gris();
  // la hoja de papel cuadriculado sobre la mesa
  const X0 = 112, X1 = 194, Y0 = 96, Y1 = 142; R.rect(X0 - 1, Y0 - 1, X1 + 1, Y1 + 1, K); for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) R.pset(x, y, (x - X0) % 6 === 0 || (y - Y0) % 6 === 0 ? H('#c8dce0') : H('#f4f6ee'));
  const sube = tramo(t, ⟨6.38⟩, ⟨10.66⟩), xm = ri(lerp(X0 + 2, X1 - 2, sube)), base = (x) => lerp(Y1 - 8, Y0 + 22, cl1((x - X0) / (X1 - X0)) * sube), per = (x) => lerp(22, 7, cl1((x - X0) / (X1 - X0)));
  if (sube > 0) { let py = base(X0); for (let x = X0 + 2; x <= xm; x++) { const f = ((x - X0) * 1.0 / per(x)) % 1; let y = base(x); if (f > 0.4 && f < 0.5) y -= 10; else if (f >= 0.5 && f < 0.6) y += 4; R.linea(x - 1, ri(py), x, ri(y), H('#d82a3a')); py = y; }
    R.disco(xm, ri(py), 2, H('#ff6a5a')); }
  // el corazón, que late más deprisa, y los pulmones que soplan
  const ritmo = lerp(1.2, 4.5, tramo(t, ⟨7.6⟩, ⟨10.6⟩)), lat = Math.pow(Math.max(0, Math.sin(t * ritmo * Math.PI)), 6);
  corazon(150, 66 - ri(lat * 2), 7 + lat * 2.5);
  if (t > ⟨9.8⟩) { const k = tramo(t, ⟨9.8⟩, ⟨10.6⟩); for (let q = 0; q < 40 * k; q++) { const an = q / 40 * 6.0 + t * 3, x = 150 + Math.cos(an) * 20, y = 70 + Math.sin(an) * 14; R.disco(ri(x), ri(y), 1, H('#ff8a3a')); } }
  // Atom, de pie sobre la mesa, mira la gráfica, se asusta con ella y la señala
  AT.atom(R, 214, 146, t, { s: 2, dir: -1, pose: t > ⟨7.3⟩ && t < ⟨9.8⟩ ? 'senala' : t > ⟨9.8⟩ ? 'brazos' : 'quieto', cara: sube > 0.3 ? 'sorpresa' : 'normal', habla: habla(t) });
};
// ── M3 · EL ESTUDIO DE 2023 (fondo local, congelado): «2023» en su palabra; cuatro voluntarios en sus sillas; en «a month»
// se tachan los treinta días del calendario; en «five minutes» el reloj marca su cuña de cinco minutos; en «cyclic sighing»
// todos suspiran a la vez; la enfermera del estudio entra, alza el cronómetro en «five minutes» y sonríe; Atom toma notas ──
const PARED = RAM('#5a5248', '#7a7064', '#9a9080', '#bab09e', '#d8d0bc');
const SUELO = RAM('#3a2a1e', '#56402c', '#725438', '#8e6a46');
const m3fijo = () => {
  for (let y = 0; y < 130; y++) for (let x = 0; x < 320; x++) { const r = (x % 16) < 1 ? -0.5 : 0; R.pset(x, y, rampa(PARED, 2.6 + r + (hh(x >> 1, y >> 1, 141) - 0.5) * 0.5 - (y < 10 ? 1 : 0), x, y)); }
  for (let y = 100; y < 130; y++) for (let x = 0; x < 320; x++) { const p = x % 40; R.pset(x, y, rampa(RAM('#4a3424', '#6a4a30', '#8a6440', '#a87e52'), 2 + (p < 2 ? -1 : p > 37 ? -0.6 : 0) + (y === 100 ? 1.5 : y === 101 ? -1 : 0) + hh(x >> 2, y, 142) * 0.4, x, y)); }
  tablas(0, 130, 319, 179, SUELO, (x, y) => 2 + (y - 130) * 0.01, 6, 143);
  // el calendario grande de 30 días (6 × 5)
  R.rect(22, 26, 98, 88, K); R.rect(23, 27, 97, 87, H('#f4f0e4')); R.rect(23, 27, 97, 36, H('#c84a3a')); for (const x of [36, 84]) { R.rect(x, 22, x + 2, 30, K); R.rect(x + 1, 23, x + 1, 29, H('#a8a8b0')); }
  for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) { const x = 26 + i * 12, y = 39 + j * 9; R.rect(x, y, x + 10, y + 7, H('#d8d4c8')); R.rect(x + 1, y + 1, x + 9, y + 6, H('#fbf8ee')); }
  // el reloj de pared
  R.disco(130, 50, 15, K); R.disco(130, 50, 14, H('#8a6a3a')); R.disco(130, 50, 12, H('#f8f4e8')); for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; R.pset(ri(130 + Math.cos(a) * 10), ri(50 + Math.sin(a) * 10), K); }
  // la ventana con su persiana
  R.rect(168, 22, 250, 92, K); R.rect(170, 24, 248, 90, H('#a8c8e0')); for (let y = 26; y < 90; y += 4) { R.rect(170, y, 248, y + 1, H('#e8e4d8')); R.rect(170, y + 2, 248, y + 2, H('#b8b0a0')); } R.rect(166, 90, 252, 94, K); R.rect(167, 91, 251, 93, H('#d8d0bc'));
  R.linea(244, 24, 244, 70, H('#5a5a5a')); R.disco(244, 72, 2, H('#8a8a8a'));
  // la planta del rincón y la mesita con la jarra de agua
  R.rect(270, 112, 300, 130, K); R.rect(272, 112, 298, 130, H('#a85a3a')); R.rect(272, 112, 298, 114, H('#c87a5a')); for (let k = 0; k < 9; k++) { const a = -2.6 + k * 0.32, L = 18 + (k % 3) * 6; R.linea(285, 112, ri(285 + Math.cos(a) * L), ri(112 + Math.sin(a) * L), H('#3a7a3a')); R.disco(ri(285 + Math.cos(a) * L), ri(112 + Math.sin(a) * L), 2, H('#4a9a4a')); }
};
// un voluntario sentado en su silla (se recorta por encima del asiento y se le ponen muslos y pies)
const sentado = (def, x, asiento, t, o = {}) => { R.recorte([0, 0, 319, asiento]); const r = R.actor(def, x, asiento + 7, t, o); R.recorte(null);
  const d = o.dir ?? 1, ropa = o.ropa ?? H('#5a6a8a'), ropaS = mez(ropa, K, 0.35), xr = d > 0 ? x + 6 : x + 1;
  for (let i = 0; i < 9; i++) { const xx = xr + (d > 0 ? i : -i + 7); R.pset(xx, asiento + 1, K); R.pset(xx, asiento + 2, i > 6 ? ropaS : ropa); R.pset(xx, asiento + 3, ropaS); R.pset(xx, asiento + 4, K); }
  const xp = d > 0 ? xr + 7 : xr - 1; for (let j = asiento + 4; j <= asiento + 8; j++) { R.pset(xp, j, K); R.pset(xp + 1, j, ropaS); R.pset(xp + 2, j, K); } for (let i = -1; i <= 3; i++) R.pset(xp + (d > 0 ? i : -i + 2), asiento + 9, H('#2a1a14')); return r; };
const silla = (x, asiento) => { R.rect(x - 2, asiento - 18, x, asiento + 12, K); R.rect(x - 1, asiento - 17, x - 1, asiento + 12, H('#7a5a3a')); R.rect(x - 2, asiento, x + 15, asiento + 2, K); R.rect(x - 1, asiento + 1, x + 14, asiento + 1, H('#9a7a4a')); R.rect(x + 13, asiento + 2, x + 15, asiento + 12, K); };
const m3 = (t) => {
  capa('m3', m3fijo);
  // los cuatro voluntarios en sus sillas, de perfil hacia la izquierda, con los ojos cerrados; suspiran a la vez
  const sus = Math.max(pop(t, ⟨16.88⟩, 0.7), pop(t, ⟨17.6⟩, 0.5));
  [[EL.senora30, 150], [EL.senor30, 186], [EL.estudiante, 222], [EL.abuela, 258]].forEach(([def, x], i) => { silla(x + 14, 146); sentado(def, x, 146, t, { dir: -1, parpadea: t > ⟨14.3⟩, salto: ri(sus * 1.5), ropa: [H('#7a4a6a'), H('#4a5a7a'), H('#6a7a4a'), H('#8a6a4a')][i] }); soplo(x - 1, 128, -1, tramo(t, ⟨17.24⟩ + i * 0.05, ⟨17.24⟩ + 1.1 + i * 0.05), 18); });
  // la enfermera del estudio entra por la derecha, se para junto a la planta y en «five minutes» alza el cronómetro;
  // sonríe cuando todos suspiran
  { const v = ease(tramo(t, ⟨11.7⟩, ⟨13.6⟩)), ex = ri(lerp(336, 300, v)), cr = t > ⟨15.4⟩ && t < ⟨17.6⟩;
    const n = R.actor(EL.enfermera, ex, 162, t, { dir: -1, anda: v > 0 && v < 1, sostiene: cr ? [ex - 3, 136] : true, sonrisa: t > ⟨17.0⟩ });
    if (n && n.mano) { const [cx, cy] = n.mano, cy2 = cy - 3; R.disco(cx, cy2, 4, K); R.disco(cx, cy2, 3, H('#c8c8d0')); R.disco(cx, cy2, 2, H('#f8f8f0')); R.pset(cx, cy2 - 5, K); R.pset(cx, cy2 - 4, H('#a8a8b0'));
      const an = -Math.PI / 2 + (cr ? (t - ⟨15.4⟩) * 3 : 0); R.linea(cx, cy2, ri(cx + Math.cos(an) * 2), ri(cy2 + Math.sin(an) * 2), H('#c83a2a')); } }
  gris();
  // a color: los días tachados del mes, la cuña de cinco minutos del reloj y los números
  const dias = ri(30 * tramo(t, ⟨15.12⟩, ⟨16.2⟩)); for (let n = 0; n < dias; n++) { const x = 26 + (n % 6) * 12, y = 39 + Math.floor(n / 6) * 9; R.linea(x + 2, y + 1, x + 8, y + 6, H('#3ac85a')); R.linea(x + 8, y + 1, x + 2, y + 6, H('#3ac85a')); }
  if (dias >= 30) AT.anillo(R, 60, 62, 44, 34, t, 1);
  const cu = tramo(t, ⟨15.58⟩, ⟨16.4⟩); if (cu > 0) for (let r = 2; r < 12; r++) for (let q = 0; q <= 30 * cu; q++) { const a = -Math.PI / 2 + q / 30 * (Math.PI / 6) * cu * 1; R.pset(ri(130 + Math.cos(a) * r), ri(50 + Math.sin(a) * r), H('#ffd040')); }
  R.linea(130, 50, 130, 40, K); R.linea(130, 50, ri(130 + Math.cos(-Math.PI / 2 + Math.PI / 6 * cu) * 9), ri(50 + Math.sin(-Math.PI / 2 + Math.PI / 6 * cu) * 9), H('#c83a2a'));
  cifra('2023', 208, 118, t, ⟨11.92⟩, { tam: 16 });
  if (t > ⟨15.58⟩) { cifra('5', 154, 56, t, ⟨15.58⟩, { tam: 16 }); }
  if (t > ⟨15.12⟩) cifra('30', 60, 104, t, ⟨15.2⟩);
  // Atom toma notas en su tablilla y mira a los voluntarios
  const a = AT.atom(R, 112, 176, t, { s: 2, dir: 1, pose: t > ⟨12.5⟩ && t < ⟨14.2⟩ ? 'senala' : 'sostiene', cara: t > ⟨17.0⟩ ? 'sonrisa' : 'normal', habla: habla(t) });
  if (a && a.mano && !(t > ⟨12.5⟩ && t < ⟨14.2⟩)) { const [mx, my] = a.mano; R.rect(mx - 3, my - 14, mx + 9, my + 2, K); R.rect(mx - 2, my - 13, mx + 8, my + 1, H('#c89a5a')); R.rect(mx - 1, my - 11, mx + 7, my, H('#f8f4e8')); for (let k = 0; k < 4; k++) R.linea(mx, my - 9 + k * 2, mx + ri(3 + hh(k, ri(t * 3)) * 4), my - 9 + k * 2, H('#5a6a8a')); R.rect(mx + 1, my - 15, mx + 5, my - 13, H('#a8a8b0')); }
};
// ── M4 · LAS TRES RESPIRACIONES (fondo local, congelado: el porche con el diente de león): en «one deep breath in» la
// primera flecha entra hasta Atom; en «a second, shorter one» la segunda, corta; en «one long, slow breath out» la larga
// sale despacio y se lleva las semillas del diente de león; el gato del porche llega por la barandilla, se sienta y da
// zarpazos a las semillas que vuelan ──
const m4fijo = () => {
  // el cielo de tarde con nubes, las colinas, la barandilla del porche y sus tablas
  cieloT(0, 110, RAM('#6a8ab8', '#8aa4c8', '#aec0d8', '#d4dce4', '#ecdcc8'), [250, 90, 100, 1]);
  for (const [x, y, w] of [[30, 40, 50], [150, 24, 34], [210, 56, 60]]) nube3(x, y, w, RAM('#ffffff', '#e8e8ec', '#b8bcc8'));
  for (let x = 0; x < 320; x++) { const y1 = ri(92 + Math.sin(x * 0.02 + 1) * 8 + Math.sin(x * 0.07) * 3), y2 = ri(104 + Math.sin(x * 0.03 + 3) * 5); for (let y = y1; y < 140; y++) R.pset(x, y, rampa(RAM('#4a6a4a', '#5a7a5a', '#6a8a5e', '#8aa070'), y < y2 ? 2 + hh(x, y, 151) * 0.6 : y > 124 ? 0.6 + Math.sin(x * 0.7 + y) * 0.3 + hh(x >> 1, y, 152) * 0.5 : 1.2 + hh(x >> 1, y, 152) * 0.5, x, y)); }
  for (let k = 0; k < 7; k++) { const x = 20 + k * 46 + hh(k, 1, 153) * 20, y = 100 + hh(k, 2, 153) * 6; R.disco(ri(x), ri(y - 6), 5, H('#3a5a3a')); R.disco(ri(x) - 1, ri(y - 7), 3, H('#5a7a4a')); R.rect(ri(x), ri(y - 2), ri(x), ri(y), H('#4a3a2a')); }
  for (let y = 112; y < 120; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#5a4030', '#7a5a40', '#9a7a56', '#bc9a70'), 2 + (y === 112 ? 1.4 : y === 119 ? -1 : 0) + hh(x >> 2, y, 154) * 0.4, x, y));
  for (let x = 6; x < 320; x += 18) { R.rect(x, 120, x + 4, 140, K); R.rect(x + 1, 120, x + 3, 140, H('#9a7a56')); R.rect(x + 1, 120, x + 1, 140, H('#bc9a70')); }
  tablas(0, 140, 319, 179, RAM('#3a2a1e', '#5a4230', '#7a5a40', '#9a7a56', '#b89470'), (x, y) => 2.4, 5, 155);
  // la mesita con el diente de león en su maceta y una regadera
  R.rect(216, 154, 234, 170, K); R.rect(217, 154, 233, 170, H('#c86a4a')); R.rect(217, 154, 233, 156, H('#e88a6a')); R.rect(219, 157, 231, 158, H('#3a2a1a'));
  R.rect(244, 156, 258, 170, K); R.rect(245, 157, 257, 169, H('#6a8aa8')); R.rect(245, 157, 257, 158, H('#8aaac8')); R.linea(244, 160, 236, 152, H('#6a8aa8')); R.linea(258, 158, 262, 152, K);
  // una mecedora y un felpudo a la izquierda
  R.rect(14, 150, 60, 153, K); R.rect(15, 151, 59, 152, H('#8a5a3a')); R.rect(16, 122, 19, 160, K); R.rect(17, 123, 18, 160, H('#8a5a3a')); for (let x = 14; x < 62; x++) R.pset(x, ri(166 - Math.sin((x - 14) / 48 * Math.PI) * 5), H('#6a4a2a'));
  for (let y = 124; y < 150; y += 5) R.linea(19, y, 24, y, H('#a87a4a'));
};
const dienteLeon = (cx, cy, t, vuela) => { R.linea(cx, 154, cx + 1, cy, H('#4a8a3a')); R.linea(cx - 4, 154, cx - 8, 146, H('#4a8a3a')); R.linea(cx + 4, 154, cx + 9, 147, H('#4a8a3a')); R.disco(cx - 8, 146, 1, H('#5aa04a')); R.disco(cx + 9, 147, 1, H('#5aa04a'));
  R.disco(cx + 1, cy, 2, H('#c8c0a0')); for (let k = 0; k < 18; k++) { const a = k / 18 * 6.283, u = cl1(vuela * 1.6 - hh(k, 1, 156) * 0.6); const x = cx + 1 + Math.cos(a) * 6 + u * (40 + hh(k, 2, 156) * 60), y = cy + Math.sin(a) * 6 - u * (20 + hh(k, 3, 156) * 30) + Math.sin(t * 3 + k) * u * 3;
    if (u < 1) { R.linea(ri(cx + 1 + Math.cos(a) * 2 + u * (x - cx)), ri(cy + Math.sin(a) * 2 + u * (y - cy)), ri(x), ri(y), H('#e8e4d8')); R.pset(ri(x), ri(y), H('#ffffff')); } } };
// un gato de perfil (dir 1: mira a la derecha) con los pies en y: anda (patas que se alternan), sentado o con la pata alzada
const gato = (x, y, t, dir, o = {}) => { x = ri(x); const C = H('#3a3a42'), L = H('#6a6a74'), P = (dx, dy, c) => R.pset(x + dx * dir, y + dy, c);
  const sen = o.sentado ? 1 : 0, pa = o.anda ? (Math.sin(t * 14) > 0 ? 1 : 0) : 0;
  for (let i = -5; i <= 4; i++) for (let j = -5 + (i < -2 ? sen * 2 : 0) - (sen && i < -2 ? 0 : 0); j <= -2; j++) P(i, j - (sen && i > 0 ? 1 : 0), j === -5 + (i < -2 ? sen * 2 : 0) ? L : C);
  if (!sen) { for (const [px, f] of [[-4, pa], [-2, 1 - pa], [2, pa], [4, 1 - pa]]) { P(px, -1, C); if (f) P(px + 1, 0, C); else P(px, 0, C); } } else { P(-4, -1, C); P(-3, -1, C); P(-4, 0, C); P(-2, 0, C); P(3, -1, C); P(3, 0, C); }
  // la cabeza con sus orejas y el ojo; la cola que se mueve
  const hy = -7 - sen; for (let i = 4; i <= 8; i++) for (let j = hy; j <= hy + 3; j++) P(i, j, C); P(5, hy - 1, C); P(8, hy - 1, C); P(5, hy, L); P(7, hy + 1, H('#e8d040')); P(9, hy + 2, C);
  if (o.pata) { P(6, -3, C); P(7, -4, C); P(8, -5, C); P(9, -6, L); }
  const c = Math.sin(t * (o.sentado ? 2.5 : 6)); for (let k = 0; k < 5; k++) P(-6 - (sen ? k * 0.3 : k), -4 - k - ri(c * k * 0.3) + (sen ? 4 : 0), C); };
const m4 = (t) => {
  capa('m4', m4fijo);
  // las nubes y un pájaro que pasan
  nubes(t, [0, 16, 319, 90], RAM('#ffffff', '#e8e8ec', '#b8bcc8'), [[120, 70, 30, 3]]); pajaro((t * 20) % 360 - 20, 60, t, K);
  const sale = tramo(t, ⟨22.86⟩, ⟨24.4⟩); dienteLeon(224, 132, t, sale);
  // el gato del porche llega por la barandilla, se sienta y en «long, slow breath out» da zarpazos a las semillas que vuelan
  { const v = ease(tramo(t, ⟨18.6⟩, ⟨21.0⟩)), za = t > ⟨23.3⟩ && t < ⟨24.5⟩; gato(lerp(332, 270, v), 111, t, -1, { anda: v > 0 && v < 1, sentado: v >= 1 && !za, pata: za && Math.sin(t * 12) > 0 }); }
  gris();
  // las tres flechas a color: dos cortas hacia dentro y una larga hacia fuera
  const f1 = ease(tramo(t, ⟨18.4⟩, ⟨19.24⟩)), f2 = ease(tramo(t, ⟨19.88⟩, ⟨20.7⟩)), f3 = tramo(t, ⟨22.86⟩, ⟨24.28⟩);
  flecha(30, 92, 140, f1, H('#5ac8e8')); flecha(58, 92, 156, f2, H('#5ac8e8'));
  flecha(142, 212, 136, f3, H('#ffb04a'));
  if (f1 > 0) cifra('1', 24, 144, t, ⟨18.4⟩); if (f2 > 0) cifra('2', 52, 162, t, ⟨19.88⟩); if (f3 > 0) cifra('3', 176, 126, t, ⟨22.86⟩);
  soplo(140, 148, 1, sale, 70, H('#ffe8c8'));
  // Atom respira: se hincha con las dos de dentro (brazos arriba) y suelta el aire despacio hacia la flor
  const dentro = (t > ⟨18.4⟩ && t < ⟨19.5⟩) || (t > ⟨19.88⟩ && t < ⟨21.0⟩);
  AT.atom(R, 120, 176, t, { s: 2, dir: t < ⟨22.7⟩ ? -1 : 1, pose: dentro ? 'brazos' : t > ⟨22.86⟩ ? 'quieto' : 'senala', cara: dentro ? 'sorpresa' : t > ⟨22.86⟩ ? 'sonrisa' : 'normal', habla: t > ⟨22.86⟩ ? 0 : habla(t) });
};
// ── M5 · LA SALA DE LAS SESIONES (fondo local, congelado): en «calmer» el monitor del pulso se calma y se ralentiza; en
// «good mood grew» la planta brota y crece, y en «day after day» las hojas del calendario se arrancan una tras otra ──
const m5fijo = () => {
  // papel pintado de rayas con un friso, el zócalo y el suelo de baldosas
  for (let y = 0; y < 128; y++) for (let x = 0; x < 320; x++) { const r = Math.floor(x / 7) % 2; R.pset(x, y, rampa(RAM('#5a5a6a', '#76768a', '#9494a8', '#b4b4c4', '#d2d2dc'), 2.6 + (r ? 0.4 : -0.2) + (x % 7 === 0 ? -0.6 : 0) + (hh(x >> 1, y >> 1, 161) - 0.5) * 0.4, x, y)); }
  for (let x = 0; x < 320; x++) { R.pset(x, 20, H('#5a4a3a')); R.pset(x, 21, H('#8a7a5a')); R.pset(x, 22, K); for (let y = 118; y < 128; y++) R.pset(x, y, y === 118 ? H('#d8d0c0') : H('#8a7a6a')); }
  for (let y = 128; y < 180; y++) for (let x = 0; x < 320; x++) { const bx = Math.floor(x / 16), by = Math.floor((y - 128) / 10); R.pset(x, y, rampa(RAM('#3a3a44', '#55555e', '#70707a', '#8a8a94'), ((bx + by) % 2 ? 2.4 : 1.4) + ((x % 16) === 0 || ((y - 128) % 10) === 0 ? -1 : 0) + hh(x >> 1, y, 162) * 0.3, x, y)); }
  // el carrito del monitor (x 22–90)
  R.rect(28, 106, 84, 110, K); R.rect(29, 107, 83, 109, H('#a8a8b0')); R.rect(54, 110, 58, 160, K); R.rect(55, 110, 57, 160, H('#8a8a94')); R.rect(38, 160, 74, 164, K); R.rect(39, 161, 73, 163, H('#6a6a74')); R.disco(40, 166, 2, K); R.disco(72, 166, 2, K);
  R.rect(24, 58, 88, 106, K); R.rect(25, 59, 87, 105, H('#3a3a44')); R.rect(28, 62, 84, 100, K);
  // un cuadro con un paisaje, el sillón y la ventana con cortinas
  R.rect(110, 34, 150, 62, K); R.rect(111, 35, 149, 61, H('#8a6a3a')); for (let y = 37; y < 60; y++) for (let x = 113; x < 148; x++) R.pset(x, y, y < 50 ? H('#8ab0d0') : H('#6a9a5a')); R.disco(140, 42, 3, H('#ffe890'));
  R.rect(110, 130, 170, 160, K); R.rect(112, 132, 168, 158, H('#8a4a4a')); R.rect(108, 120, 118, 160, K); R.rect(109, 121, 117, 159, H('#7a3a3a')); R.rect(162, 120, 172, 160, K); R.rect(163, 121, 171, 159, H('#7a3a3a')); R.rect(112, 110, 168, 132, K); R.rect(113, 111, 167, 131, H('#9a5a5a')); for (const [bx, by] of [[124, 118], [140, 118], [156, 118], [132, 124], [148, 124]]) { R.pset(bx, by, H('#5a2a2a')); R.pset(bx + 1, by, H('#c88a8a')); } R.rect(113, 111, 167, 112, H('#ba7a7a')); R.rect(112, 144, 168, 145, H('#6a3030')); for (const x of [114, 166]) { R.rect(x, 160, x + 2, 166, K); }
  // el taburete de la planta y el calendario de hojas en la pared
  R.rect(232, 148, 276, 152, K); R.rect(233, 149, 275, 151, H('#a87a4a')); for (const x of [236, 270]) { R.rect(x, 152, x + 2, 172, K); R.rect(x + 1, 152, x + 1, 172, H('#7a5a3a')); }
  R.rect(242, 132, 266, 148, K); R.rect(243, 133, 265, 148, H('#c86a4a')); R.rect(243, 133, 265, 135, H('#e88a6a')); R.rect(245, 136, 263, 137, H('#3a2a1a'));
  R.rect(232, 40, 278, 96, K); R.rect(233, 41, 277, 95, H('#e8e4d8')); R.rect(233, 41, 277, 50, H('#c84a3a')); R.rect(250, 36, 260, 42, K);
};
const m5 = (t) => {
  capa('m5', m5fijo);
  const calma = ease(tramo(t, ⟨26.34⟩, ⟨27.7⟩)), crece = ease(tramo(t, ⟨28.9⟩, ⟨30.3⟩)), dias = tramo(t, ⟨29.6⟩, ⟨30.9⟩);
  gris();
  // a color: el pulso del monitor (rápido y luego lento y bajo), con su cursor que avanza
  R.recorte([28, 62, 84, 100]); for (let y = 62; y <= 100; y++) for (let x = 28; x <= 84; x++) R.pset(x, y, (x % 8 === 0 || y % 8 === 0) ? H('#0e2a1e') : H('#081a12'));
  const cur = 28 + ((t * 30) % 56); pulso(28, 84, 84, ri(lerp(9, 26, calma)), lerp(16, 9, calma), cur, H('#4aff8a')); R.disco(ri(cur), 84, 1, H('#d8ffe8')); R.recorte(null);
  corazon(56, 52, lerp(5, 4, calma) + Math.pow(Math.max(0, Math.sin(t * lerp(4, 1.3, calma) * Math.PI)), 6) * 1.5);
  // la planta crece (el buen humor) y el calendario va dejando caer sus hojas, día tras día
  const h = 4 + crece * 34; R.linea(254, 134, 254, ri(134 - h), H('#3a9a3a')); for (let k = 0; k < Math.floor(crece * 6); k++) { const y = 130 - k * 6, s = k % 2 ? 1 : -1; R.linea(254, y, 254 + s * 7, y - 3, H('#4ab04a')); R.disco(254 + s * 8, y - 3, 2, H('#5ac85a')); }
  if (crece > 0.9) { R.disco(254, ri(134 - h) - 2, 4, H('#ffd040')); R.disco(254, ri(134 - h) - 2, 2, H('#e86a2a')); }
  const n = 1 + ri(dias * 29); R.rect(234, 51, 276, 94, H('#fbf8ee')); R.numero(String(n), 255, 84, { centro: true, tam: 16 });
  if (dias > 0 && dias < 1) { const u = (dias * 29) % 1; R.poligono([[234, ri(51 + u * 60)], [276, ri(51 + u * 50)], [276 + ri(u * 12), ri(94 + u * 40)], [234 + ri(u * 8), ri(94 + u * 60)]], H('#e8e4d8')); }
  // Atom se relaja en el sillón y sonríe; señala la planta cuando crece
  AT.atom(R, 140, 150, t, { s: 2, dir: 1, pose: t > ⟨28.9⟩ && t < ⟨30.3⟩ ? 'senala' : 'quieto', cara: calma > 0.5 ? 'sonrisa' : 'normal', habla: habla(t) });
  if (calma > 0) AT.anillo(R, 56, 82, 34, 26, t, tramo(t, ⟨26.34⟩, ⟨26.9⟩) * (1 - tramo(t, ⟨28.6⟩, ⟨28.9⟩)));
};
// ── M6 · LA CAJA DE ZAPATOS (gag, fondo local congelado): en «slowing your breath» Atom suelta el aire despacio; en «turns
// the volume of fear down» la aguja del medidor del miedo baja de rojo a verde; Atom, muy seguro, mete la mano en la
// caja de zapatos para imitar la prueba… y la saca al segundo soplándose los dedos ──
const m6fijo = () => {
  // la cocina: azulejos, la encimera con tarros, la ventana de noche y el suelo a cuadros
  for (let y = 0; y < 128; y++) for (let x = 0; x < 320; x++) { const bx = x % 14, by = y % 14; R.pset(x, y, rampa(RAM('#4a5a5a', '#6a7a78', '#8a9a96', '#aab8b2', '#c8d4ce'), 2.8 + (bx === 0 || by === 0 ? -1.2 : bx === 1 || by === 1 ? 0.5 : 0) + (hh(x >> 1, y >> 1, 171) - 0.5) * 0.3, x, y)); }
  R.rect(100, 24, 170, 84, K); R.rect(102, 26, 168, 82, H('#1a2240')); for (let k = 0; k < 14; k++) R.pset(104 + ri(hh(k, 1, 172) * 62), 28 + ri(hh(k, 2, 172) * 30), H('#e8e8ff')); R.disco(152, 40, 5, H('#f0ecd8')); R.disco(154, 39, 4, H('#1a2240'));
  for (let x = 102; x < 168; x++) for (let y = 60; y < 82; y++) if (y > 70 + Math.sin(x * 0.2) * 4) R.pset(x, y, H('#2a2a3a')); R.rect(134, 26, 135, 82, K); R.rect(102, 53, 168, 54, K);
  R.rect(96, 82, 174, 86, K); R.rect(97, 83, 173, 85, H('#d8d0bc'));
  R.rect(0, 118, 319, 124, K); R.rect(0, 119, 319, 122, H('#a87a4a')); R.rect(0, 119, 319, 119, H('#c89a6a')); for (let y = 124; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, ((Math.floor(x / 20) + Math.floor((y - 124) / 12)) % 2) ? H('#d8d0c0') : H('#3a3a44'));
  for (const [x, c] of [[20, '#c84a3a'], [38, '#e8b040'], [56, '#4a8a5a']]) { R.rect(x, 100, x + 12, 118, K); R.rect(x + 1, 101, x + 11, 117, H(c)); R.rect(x + 1, 98, x + 11, 101, H('#a8a8b0')); R.rect(x + 3, 106, x + 9, 112, H('#f8f4e8')); }
  // la mesa (tablero y 150) sobre la que está la caja
  R.rect(130, 150, 250, 155, K); R.rect(131, 151, 249, 154, H('#9a6a3a')); R.rect(131, 151, 249, 151, H('#ba8a5a')); for (const x of [136, 240]) { R.rect(x, 155, x + 4, 180, K); R.rect(x + 1, 155, x + 3, 180, H('#7a4e2a')); }
  // el medidor del miedo en la pared (sin letras: rojo, amarillo, verde)
  R.disco(262, 72, 26, K); R.disco(262, 72, 25, H('#f4f0e4')); for (let k = 0; k <= 40; k++) { const a = Math.PI + k / 40 * Math.PI, c = k < 14 ? H('#3ac85a') : k < 27 ? H('#e8c040') : H('#e84a3a'); for (let r = 17; r < 22; r++) R.pset(ri(262 + Math.cos(a) * r), ri(76 + Math.sin(a) * r), c); }
};
const m6 = (t) => {
  capa('m6', m6fijo);
  gris();
  // a color: la aguja del medidor (de rojo a verde en «turns the volume of fear down») y el «!» que se encoge
  const baja = ease(tramo(t, ⟨33.14⟩, ⟨34.64⟩)), an = Math.PI + lerp(0.88, 0.12, baja) * Math.PI;
  for (let k = 0; k <= 40; k++) { const a = Math.PI + k / 40 * Math.PI, c = k < 14 ? H('#3ac85a') : k < 27 ? H('#e8c040') : H('#e84a3a'); for (let r = 17; r < 22; r++) R.pset(ri(262 + Math.cos(a) * r), ri(76 + Math.sin(a) * r), c); }
  R.linea(262, 76, ri(262 + Math.cos(an) * 18), ri(76 + Math.sin(an) * 18), K); R.linea(263, 76, ri(263 + Math.cos(an) * 18), ri(76 + Math.sin(an) * 18), K); R.disco(262, 76, 3, H('#3a3a44'));
  if (baja < 0.6) R.icono('!', 262, 56 + ri(baja * 6), H('#e84a3a'), K, ri(lerp(3, 1, baja)));
  // la caja de zapatos (cartón, tapa y su agujero a la izquierda)
  const caja = () => { R.rect(170, 128, 230, 150, K); R.rect(171, 129, 229, 149, H('#c8915a')); R.rect(171, 129, 229, 130, H('#e0ac70')); R.rect(168, 122, 232, 129, K); R.rect(169, 123, 231, 128, H('#d8a468')); R.rect(169, 123, 231, 123, H('#f0c488')); R.rect(171, 138, 174, 146, K); R.rect(186, 134, 214, 140, H('#a87048')); };
  caja();
  // Atom: suelta el aire despacio, mete la mano muy seguro en «on purpose», la saca en «fear» y se sopla los dedos
  const mete = ease(tramo(t, ⟨32.5⟩, ⟨32.9⟩)), saca = ease(tramo(t, ⟨34.0⟩, ⟨34.25⟩)), dentro = mete > 0 && saca < 1;
  const ax = ri(lerp(150, 160, mete) - saca * 30), sopla = t > ⟨34.3⟩;
  const a = AT.atom(R, ax, 162, t, { s: 2, dir: 1, pose: dentro ? 'sostiene' : sopla ? 'sostiene' : t < ⟨32.4⟩ ? 'quieto' : 'senala', cara: saca > 0 ? (sopla ? 'triste' : 'sorpresa') : t < ⟨32.6⟩ ? 'sonrisa' : 'guino', habla: t < ⟨31.0⟩ ? habla(t) : 0 });
  if (dentro) { R.rect(170, 128, 175, 150, K); R.rect(171, 131, 174, 149, H('#c8915a')); R.rect(171, 138, 174, 146, K); }
  soplo(ax + 14, 130, 1, tramo(t, ⟨31.1⟩, ⟨32.4⟩), 30);
  if (sopla && a && a.mano) { const [mx, my] = a.mano; for (let k = 0; k < 3; k++) { const u = ((t * 2.2 + k * 0.33) % 1); tin(mx + 2 + u * 4, my - 6 - u * 6 + k, H('#e8f4ff'), 0.9 * (1 - u)); } R.pset(mx + 1, my - 2, H('#ff8a6a')); R.pset(mx + 2, my - 3, H('#ff8a6a')); }
  icono('!', ax, 112, t, ⟨34.0⟩, H('#ffe890'), 3);
};
const P2 = ⟨5.60⟩, P3 = ⟨11.50⟩, P4 = ⟨18.40⟩, P5 = ⟨24.62⟩, P6 = ⟨31.00⟩;
const efectos = [[0.3, 'pasos'], [⟨0.6⟩, 'pop'], [⟨1.98⟩, 'brillo'], [⟨3.4⟩, 'whoosh'], [⟨7.62⟩, 'tic'], [⟨9.08⟩, 'tic'], [⟨9.8⟩, 'boing'], [⟨11.92⟩, 'pop'], [⟨15.12⟩, 'lapiz'], [⟨15.58⟩, 'tic'], [⟨16.9⟩, 'whoosh'],
  [⟨18.4⟩, 'whoosh'], [⟨19.9⟩, 'whoosh'], [⟨22.9⟩, 'viento'], [⟨26.34⟩, 'bip'], [⟨28.9⟩, 'brillo'], [⟨29.7⟩, 'papel'], [⟨31.1⟩, 'whoosh'], [⟨32.6⟩, 'golpecito'], [⟨33.2⟩, 'tic'], [⟨34.0⟩, 'boing']];
T.rodar(E, R, [[0, m1], [P2, m2], [P3, m3], [P4, m4], [P5, m5], [P6, m6]], { efectos, año: 0 });
'''

E['dr-miedo'] = ('Fíjate: el miedo y el aire', '''// DR-MIEDO (frase 6, PAUSA «fíjate»): Atom al doble y a color sobre el mundo congelado en gris azulado (AT.pausa).
// 1 · El pasillo congelado (costura con el último fotograma de dr-caladan; gris y viñeta en 0,35 s): entra Atom, señala a
//   la anciana en «notice this», la rodea con su órbita en «litany» y suelta tres soplos en «breathing trick».
// 2 · «When we're afraid» (estudio mesa): en la hoja de la mesa el pulso sube y se acelera; el corazón late cada vez más
//   deprisa; en «panic feeds on itself» una flecha en bucle lo rodea; Atom se asusta.
// 3 · «But in a 2023 Stanford study» (la sala del estudio, fondo local): «2023»; los treinta días del calendario se tachan
//   en «a month»; la enfermera del estudio entra y alza el cronómetro: el reloj marca cinco minutos; los cuatro voluntarios
//   suspiran a la vez en «cyclic sighing» y la enfermera sonríe.
// 4 · «one deep breath in» (el porche, fondo local): dos flechas cortas hacia dentro y una larga hacia fuera, que se lleva
//   las semillas del diente de león; el gato llega por la barandilla, se sienta y da zarpazos a las semillas.
// 5 · «came out of each session calmer» (la sala de las sesiones, fondo local): el pulso del monitor se calma, la planta
//   crece en «good mood grew» y el calendario deja caer sus hojas en «day after day».
// 6 · «So slowing your breath» (la cocina, fondo local: GAG de la caja de zapatos): la aguja del medidor del miedo baja de
//   rojo a verde; Atom mete la mano en la caja muy seguro… y la saca al segundo soplándose los dedos.''', COMUN + PASILLO + MIEDO)

for _k in list(E):
    _t, _c, _b = E[_k]
    E[_k] = (_t, _c, _hornea(_k, _b))
