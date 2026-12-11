"""Ep53 · borrador de escenas, grupo S2: am-pela (frases 6–8) y am-mieza (frases 9–10).

Los instantes se escriben como @(marca,segundos de escena) y se traducen a en('marca', fracción) con las marcas reales
de atomo/plato/escenas/marcas-ep53.json (así cada plano corta en la palabra inglesa que toca).
"""
import json
import os
import re

_R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
_M = json.load(open(os.path.join(_R, 'atomo/plato/escenas/marcas-ep53.json')))


def _en(escena, cuerpo):
    m = _M[escena]['marcas']

    def f(g):
        k, s = g.group(1), float(g.group(2))
        a, b = m[k], m[k + '_fin']
        return "en('%s', %.4f)" % (k, (s - a) / (b - a))
    return re.sub(r'@\((\w+),\s*([\d.]+)\)', f, cuerpo)


# ── piezas comunes de las dos escenas (van al principio del cuerpo de cada una) ─────────────────────────────────────
COMUN = r"""
import { b_caballo } from '/atomo/plato/escenas/te-comun.js';
const K = hex('#1a1424'), H = (s) => hex(s), ease = (u) => u * u * (3 - 2 * u), cl = (u) => Math.max(0, Math.min(1, u));
const lin = (t, a, b) => cl((t - a) / Math.max(1e-6, b - a));
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], bay = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hh = (x, y, k = 0) => { const v = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v); };
const rgb = (c) => [c & 255, (c >> 8) & 255, (c >> 16) & 255];
const mez = (a, b, u) => { const A = rgb(a), B = rgb(b); return (0xff000000 | (Math.round(A[2] + (B[2] - A[2]) * u) << 16) | (Math.round(A[1] + (B[1] - A[1]) * u) << 8) | Math.round(A[0] + (B[0] - A[0]) * u)) >>> 0; };
const voz = (t) => E.energia(t);
const CACHE = new Map();
const horno = (k, f) => { if (!CACHE.has(k)) { const b = R.nuevo(), prev = R.usar(b); f(); R.usar(prev); CACHE.set(k, b); } return CACHE.get(k); };
// pega un búfer horneado con huecos (0 = transparente) encima de lo que hay
const pegar = (b) => { const D = R.buf; for (let i = 0; i < 57600; i++) { const c = b[i]; if (c) D[i] = c; } };
const ps = (x, y, c) => R.pset(Math.round(x), Math.round(y), c);
const osc = (x, y, a, col = K) => { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x > 319 || y > 179) return; R.pset(x, y, mez(R.pget(x, y), col, a)); };
// degradado vertical con trama de Bayer
const rampa = (x0, y0, x1, y1, cs) => { const n = cs.length - 1; for (let y = y0; y <= y1; y++) { const f = (y - y0) / Math.max(1, y1 - y0) * n, i = Math.min(n - 1, Math.floor(f)), u = f - i; for (let x = x0; x <= x1; x++) R.pset(x, y, u > bay(x, y) ? cs[i + 1] : cs[i]); } };
// luz (o sombra) que se funde con lo de debajo, con trama
const luz = (cx, cy, rx, ry, col, a) => { for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(179, cy + ry); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(319, cx + rx); x++) { const d = Math.hypot((x - cx) / rx, (y - cy) / ry); if (d >= 1) continue; const g = (1 - d) * a; if (g > bay(x, y) * 0.3) R.pset(x, y, mez(R.pget(x, y), col, Math.min(0.85, g))); } };
// la sombra de contacto de unos pies, unas patas o un objeto
const sombraPie = (x, y, w, a = 0.42) => { for (let i = -w; i <= w; i++) { const u = 1 - Math.abs(i) / (w + 1); osc(x + i, y + 1, a * u); if (Math.abs(i) < w - 1) osc(x + i, y + 2, a * u * 0.6); } };
const A = (def, x, suelo, t, o = {}) => { if (!o.sinSombra) sombraPie(x + 7, suelo, 6); return R.actor(def, x, suelo, t, o); };
// nubes de tres tonos y su paso a tres velocidades
const NUB = [H('#fbfaf6'), H('#dfe3ec'), H('#b0b9ca')], NUBT = [H('#fff0d0'), H('#f0b890'), H('#c07868')], NUBN = [H('#4a5480'), H('#343c64'), H('#262c4c')];
const nube = (x, y, w, tono = NUB, clip) => { x = Math.round(x); y = Math.round(y); const n = Math.max(3, Math.round(w / 9));
  const d = (cx, cy, r, c) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + r) { const X = cx + i, Y = cy + j; if (!clip || (X >= clip[0] && X <= clip[2] && Y >= clip[1] && Y <= clip[3])) R.pset(X, Y, c); } };
  for (let k = 0; k < n; k++) d(x + Math.round((k + 0.5) * w / n), y + 2, Math.round(w / n * (0.62 + 0.3 * Math.sin(k * 2.3 + w))), tono[2]);
  for (let k = 0; k < n; k++) d(x + Math.round((k + 0.5) * w / n) - 1, y, Math.round(w / n * (0.55 + 0.3 * Math.sin(k * 2.3 + w))), tono[1]);
  for (let k = 1; k < n - 1; k++) d(x + Math.round((k + 0.3) * w / n) - 1, y - 2, Math.max(1, Math.round(w / n * (0.42 + 0.3 * Math.sin(k * 1.7 + w)))), tono[0]); };
const pasan = (t, lista, tono, clip) => { for (const [x0, y, w, v] of lista) nube((((x0 + t * v) % 420) + 420) % 420 - 60, y, w, tono, clip); };
const pajaro = (x, y, t, col = H('#2a2430')) => { x = Math.round(x); y = Math.round(y); const a = Math.floor(t * 9 + x * 0.3) % 2; R.pset(x, y, col); R.pset(x + 1, y, col); R.pset(x + 2, y - 1 + a * 2, col); R.pset(x - 1, y - 1 + a * 2, col); R.pset(x + 3, y - 2 + a * 3, col); R.pset(x - 2, y - 2 + a * 3, col); };
const bandada = (t, x0, y0, v, n = 4, col) => { for (let k = 0; k < n; k++) pajaro((((x0 + t * v + k * 9) % 380) + 380) % 380 - 30, y0 + (k % 2) * 4 + Math.sin(t * 1.3 + k) * 2, t + k * 0.3, col); };
// sierras: el perfil y la sierra pintada (luz a la izquierda, nieve en las cumbres)
const perfil = (x, sem, base, amp) => base - amp * (0.55 * Math.abs(Math.sin(x * 0.021 + sem)) + 0.3 * Math.abs(Math.sin(x * 0.053 + sem * 2.1)) + 0.15 * (0.5 + 0.5 * Math.sin(x * 0.13 + sem * 3.7)));
const sierra = (sem, base, amp, [cL, c, cS], nieve, y1 = 179) => { for (let x = 0; x < 320; x++) { const top = Math.round(perfil(x, sem, base, amp)), dl = perfil(x + 1, sem, base, amp) - perfil(x - 1, sem, base, amp);
  for (let y = Math.max(0, top); y <= y1; y++) { let col = dl > 0.25 ? cS : dl < -0.25 ? cL : c; if (nieve && y - top < 3 + hh(x, 1, sem) * 4 && top < base - amp * 0.55) col = dl > 0.25 ? nieve[1] : nieve[0];
    else if (hh(x >> 1, y >> 1, sem) > 0.93) col = mez(col, cS, 0.5); R.pset(x, y, col); } } };
// copas de árboles en fila sobre una loma (bosque lejano)
const arboleda = (y0, sem, [cL, c, cS], r0 = 3, paso = 5, al = (x) => 0) => { for (let x = -4; x < 324; x += paso) { const r = r0 + Math.round(hh(x, 3, sem) * r0 * 0.8), yy = y0 + al(x) - Math.round(hh(x, 4, sem) * 2); R.disco(x, yy, r, cS); R.disco(x - 1, yy - 1, Math.max(1, r - 1), c); R.pset(x - 1, yy - r + 1, cL); R.pset(x - 2, yy - r + 2, cL); } };
// un roble: tronco con corteza y copa de tres tonos con sus huecos
const roble = (x, base, r, [cL, c, cS], k = 0, tr = [H('#6a4a30'), H('#4a3020')]) => { R.rect(x - 2, base - r - 4, x + 2, base, tr[0]); R.rect(x + 1, base - r - 4, x + 2, base, tr[1]); R.linea(x - 2, base - r, x - 6, base - r - 6, tr[0]); R.linea(x + 2, base - r - 2, x + 6, base - r - 7, tr[1]);
  const B = [[0, -r * 1.3, r], [-r * 0.8, -r * 0.9, r * 0.75], [r * 0.8, -r, r * 0.78], [-r * 0.3, -r * 1.85, r * 0.7], [r * 0.4, -r * 1.7, r * 0.66]];
  for (const [dx, dy, rr] of B) R.disco(x + dx, base - r * 0.4 + dy + 1, rr, cS);
  for (const [dx, dy, rr] of B) R.disco(x + dx - 1, base - r * 0.4 + dy - 1, rr * 0.82, c);
  for (const [dx, dy, rr] of B) for (let q = 0; q < rr * 2.2; q++) { const a = hh(q, dx, k) * 6.28, d = hh(q, dy, k + 1) * rr * 0.7; R.pset(Math.round(x + dx - 2 + Math.cos(a) * d - rr * 0.2), Math.round(base - r * 0.4 + dy - 2 + Math.sin(a) * d * 0.8 - rr * 0.2), cL); }
  for (let q = 0; q < r * 2; q++) { const a = hh(q, 7, k) * 6.28, d = hh(q, 8, k) * r; R.pset(Math.round(x + Math.cos(a) * d * 1.2), Math.round(base - r * 1.4 + Math.sin(a) * d), cS); } };
// un prado: hierba con trazos, matas, flores y piedras
const prado = (x0, y0, x1, y1, [cL, c, cS], k = 0, flores = [H('#e84a4a'), H('#f8f0d8'), H('#f0c840'), H('#a87ad8')]) => {
  for (let y = y0; y <= y1; y++) { const p = (y - y0) / Math.max(1, y1 - y0); for (let x = x0; x <= x1; x++) { const r = hh(x >> 1, y, k), s = Math.sin(x * 0.09 + y * 0.6 + hh(x >> 3, y >> 2, k + 1) * 4);
    R.pset(x, y, r < 0.12 + p * 0.06 ? cS : (s > 0.86 ? cL : r > 0.9 ? mez(c, cL, 0.5) : c)); } }
  const n = Math.round((x1 - x0) * (y1 - y0) / 90);
  for (let q = 0; q < n; q++) { const x = x0 + Math.round(hh(q, 1, k) * (x1 - x0)), y = y0 + 2 + Math.round(hh(q, 2, k) ** 0.7 * (y1 - y0 - 2)), al = 1 + Math.round((y - y0) / 18);
    if (q % 5 === 0) { R.pset(x, y - al, flores[q % flores.length]); R.pset(x, y - al + 1, cS); } else { R.linea(x, y, x - 1, y - al, cS); R.linea(x + 1, y, x + 2, y - al, cL); } } };
// tierra pisada con guijarros y huellas de cascos
const tierra = (x0, y0, x1, y1, [cL, c, cS], k = 0) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const r = hh(x, y, k), b = hh(x >> 2, y >> 1, k + 2); R.pset(x, y, r > 0.94 ? cL : r < 0.06 || b < 0.08 ? cS : c); }
  for (let q = 0; q < (x1 - x0) * (y1 - y0) / 260; q++) { const x = x0 + Math.round(hh(q, 5, k) * (x1 - x0)), y = y0 + Math.round(hh(q, 6, k) * (y1 - y0));
    if (q % 3) { R.pset(x, y, cS); R.pset(x + 1, y, cS); R.pset(x, y - 1, cL); } else { R.rect(x - 1, y, x + 1, y, cS); R.pset(x - 1, y - 1, cS); R.pset(x + 1, y - 1, cS); } } };
// sobre la tierra: huellas de cascos, matojos y guijarros
const huellas = (x0, y0, x1, y1, k, cS = H('#8a6a48'), cV = H('#6a8a3a')) => { const n = Math.round((x1 - x0) * (y1 - y0) / 260);
  for (let q = 0; q < n; q++) { const x = x0 + Math.round(hh(q, 11, k) * (x1 - x0)), y = y0 + Math.round(hh(q, 12, k) * (y1 - y0)), r = q % 4;
    if (r === 0) { R.pset(x, y, cS); R.pset(x + 2, y, cS); R.pset(x, y - 1, cS); R.pset(x + 2, y - 1, cS); R.pset(x + 1, y - 2, cS); }
    else if (r === 1) { R.linea(x, y, x - 1, y - 3, cV); R.linea(x + 1, y, x + 1, y - 4, cV); R.linea(x + 2, y, x + 3, y - 3, mez(cV, H('#ffffff'), 0.3)); }
    else if (r === 2) { R.rect(x, y, x + 1, y, mez(cS, H('#ffffff'), 0.5)); R.pset(x, y + 1, cS); }
    else { R.linea(x - 2, y, x + 2, y - 1, mez(cS, H('#ffffff'), 0.25)); } } };
// matas que se mecen (delante)
const matas = (t, x, base, al, cols, k = 0) => { for (let q = 0; q < 7; q++) { const xx = x + q * 2 - 6, a = al - (q % 3) * 2, sw = Math.sin(t * 2.2 + k + q * 0.6) * 1.6;
  R.linea(xx, base, Math.round(xx + sw + (q - 3) * 0.6), base - a, cols[q % 2]); } };
// una nota musical que sube y se desvanece
const nota = (x, y, f, col = H('#5a3a2a')) => { if (f > 0.85 && bay(Math.round(x), Math.round(y)) < (f - 0.85) * 6) return; x = Math.round(x); y = Math.round(y); R.rect(x, y, x + 1, y + 1, col); R.linea(x + 1, y - 4, x + 1, y, col); R.pset(x + 2, y - 4, col); R.pset(x + 3, y - 3, col); };
// una llama (s: tamaño)
const llama = (x, y, t, s = 1) => { const f = Math.sin(t * 13 + x) * 0.6 + Math.sin(t * 7.3 + y) * 0.4; for (let j = 0; j < 5 * s; j++) { const w = Math.round((1 - j / (5 * s)) * 1.6 * s), dx = Math.round(f * j / (5 * s) * 1.5); for (let i = -w; i <= w; i++) R.pset(x + i + dx, y - j, j < 1.5 * s && Math.abs(i) < w ? H('#fff4b0') : Math.abs(i) === w ? H('#d8541e') : H('#f8a830')); } };
// iconos propios: el corazón y la marca de bien
Object.assign(R.ICONOS, { corazon: ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...', '.......'], bien: ['......#', '.....##', '#...##.', '##.##..', '.###...', '..#....', '.......'] });

// CABALLOS: el de te-comun (a escala de los chibis: lomo a 19 px, cabeza a 30, unos 46 px de largo), capturado en una
// rejilla para poder volverlo (o.sx 1 → −1 da la vuelta), encabritarlo (o.alza: radianes, gira sobre los cascos de
// atrás), achicarlo (o.s) y proyectar su sombra en el suelo (o.sombra {dx, largo, a}); o.jinete {def, o}: un chibi
// montado (se pinta antes y el caballo le tapa las piernas; luego, la pierna que cuelga). Devuelve P(i, j) → pantalla.
const PELO = { negro: { color: '#38343f', crin: '#100c14' }, bayo: { color: '#8a5a34', crin: '#2e1c12' }, alazan: { color: '#b0682e', crin: '#6a3a1a' }, tordo: { color: '#b8b4ae', crin: '#5a5860' }, blanco: { color: '#e4e0d6', crin: '#a8a49c' }, castano: { color: '#6a4028', crin: '#20140c' } };
const cabCap = (t, o) => { const G = new Map(); b_caballo({ pset: (x, y, c) => G.set(x * 256 + y, c) }, 0, 0, t, o); return G; };
const caballo = (x, suelo, t, o = {}) => {
  const sx = o.sx ?? (o.dir ?? 1), s = o.s ?? 1, a = o.alza ?? 0, ca = Math.cos(a), sa = Math.sin(a), pi = -9.5;
  const bob = o.galopa ? Math.round(Math.abs(Math.sin(t * 14))) * s : 0;
  const G = cabCap(o.galopa ? t * 2.4 : t, { ...PELO[o.pelo ?? 'negro'], anda: !!(o.anda || o.galopa), come: o.come, cola: o.cola });
  const P = (i, j) => { const i2 = pi + (i - pi) * ca + j * sa, j2 = -(i - pi) * sa + j * ca; return [x + i2 * sx * s, suelo + j2 * s - bob]; };
  const lista = [...G.keys()].map((k) => { const i = Math.round(k / 256); return [i, k - i * 256]; });
  if (o.jinete) for (let j = -33; j <= -19; j++) for (let i = -5; i <= 3; i++) lista.push([i, j]);
  if (o.sombra) { const { dx, largo, a: fu = 0.4 } = o.sombra, vis = new Set();
    for (const [i, j] of lista) { const [X, Y] = P(i, j), hg = suelo - Y, xs = Math.round(X + dx * hg * largo), ys = Math.round(suelo + 1 + hg * (o.sombra.alto ?? 0.28));
      for (const d of [0, 1]) { const q = (xs + d) * 512 + ys; if (vis.has(q)) continue; vis.add(q); osc(xs + d, ys, fu, o.sombraCol ?? K); } } }
  if (a < 0.25) sombraPie(Math.round(x + 1 * sx * s), suelo, Math.round(15 * s * Math.max(0.3, Math.abs(sx))), 0.45);
  else sombraPie(Math.round(P(-9.5, 0)[0]), suelo, Math.round(6 * s), 0.45);
  let jin = null;
  if (o.jinete) { const [xb, yb] = P(-1, -19); const d = sx >= 0 ? 1 : -1; jin = R.actor(o.jinete.def, Math.round(xb - 7), Math.round(yb + 7), t, { dir: d, quieto: true, ...(o.jinete.o || {}) }); }
  const C = [P(-18, -34), P(27, -34), P(-18, 1), P(27, 1)], X0 = Math.floor(Math.min(...C.map((c) => c[0]))) - 1, X1 = Math.ceil(Math.max(...C.map((c) => c[0]))) + 1, Y0 = Math.floor(Math.min(...C.map((c) => c[1]))) - 1, Y1 = Math.ceil(Math.max(...C.map((c) => c[1]))) + 1;
  const k = sx * s;
  if (Math.abs(k) > 0.06) for (let Y = Math.max(0, Y0); Y <= Math.min(179, Y1); Y++) for (let X = Math.max(0, X0); X <= Math.min(319, X1); X++) {
    const i2 = (X - x) / k, j2 = (Y + bob - suelo) / s, i = pi + ca * (i2 - pi) - sa * j2, j = sa * (i2 - pi) + ca * j2, c = G.get(Math.round(i) * 256 + Math.round(j));
    if (c !== undefined) R.pset(X, Y, c); }
  else { const [xa, ya] = P(0, -24); R.rect(Math.round(xa) - 1, Math.round(ya), Math.round(xa) + 1, suelo, H(PELO[o.pelo ?? 'negro'].color)); R.rect(Math.round(xa) - 1, Math.round(ya) - 6, Math.round(xa) + 1, Math.round(ya), H(PELO[o.pelo ?? 'negro'].crin)); }
  if (o.jinete) { const [xl, yl] = P(1, -16), col = o.jinete.pierna ?? H('#e8b890'); R.rect(Math.round(xl), Math.round(yl), Math.round(xl) + 1, Math.round(yl) + 5, col); R.rect(Math.round(xl), Math.round(yl) + 6, Math.round(xl) + 1, Math.round(yl) + 6, H('#5a3418')); R.pset(Math.round(xl) - 1, Math.round(yl), H('#f4eedc')); }
  return { P, jinete: jin };
};
// el cuerpo de un pájaro grande (halcón, águila) visto desde abajo, alas que planean
const halcon = (x, y, t, col = H('#3a2a20')) => { x = Math.round(x); y = Math.round(y); const a = Math.round(Math.sin(t * 3) * 1.5); R.rect(x - 1, y - 1, x + 1, y + 2, col); R.pset(x, y - 2, col); R.linea(x - 1, y, x - 6, y - 1 + a, col); R.linea(x - 6, y - 1 + a, x - 9, y + 1 + a, col); R.linea(x + 1, y, x + 6, y - 1 + a, col); R.linea(x + 6, y - 1 + a, x + 9, y + 1 + a, col); R.pset(x - 1, y + 3, col); R.pset(x + 1, y + 3, col); };
"""

E = {}

# ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
PELA = r"""
// ── los cortes (en la palabra inglesa que toca) ──
const P2 = @(nace,5.88), P3 = @(nace,11.80), P4 = @(nace,15.70), P5 = @(nace,20.38), P6 = @(nace,24.98);
const P7 = @(llanura,30.484), P8 = @(llanura,36.82), P9 = @(llanura,43.20), P10 = @(llanura,47.84), P11 = @(llanura,51.68), P12 = @(llanura,56.54);
const P13 = @(fijate,61.58), P14 = @(fijate,65.46), P15 = @(fijate,71.06), P16 = @(fijate,77.36), P17 = @(fijate,81.70), P18 = @(fijate,85.86);
const FIN = E.duracion;

// ── 1 · la galería: la cuna ─────────────────────────────────────────────────────────────────────────────────────
const p1 = (t) => {
  const born = @(nace,2.32), bc = @(nace,4.82);
  const o = { encuadre: 'palacio', camara: 'cerca', mece: 0.3 + 0.7 * tramo(t, born, born + 0.6) };
  T.pela(R, t, o);
  // la criada del telar: devana el ovillo y, en «born», se vuelve sonriendo hacia la cuna
  const cr = A(EL.olimpiaAM, 150, 150, t, { dir: t > born + 0.2 ? 1 : -1, sostiene: true, sonrisa: t > born + 0.2, pal: { A: H('#d8c890'), a: H('#b0a070'), T: H('#a8c0d8'), t: H('#80a0c0'), H: H('#6a4020') } });
  { const [mx, my] = cr.mano, b = Math.round(Math.sin(t * 5) * 1); R.disco(mx, my - 1 + b, 2, H('#8a3a8a')); R.pset(mx - 1, my - 2 + b, H('#b86ab8')); if (t < born + 0.2) R.linea(mx - 2, my + b, 112, 118, H('#a85aa8')); }
  // Olimpia entra por la puerta del patio, se inclina y canta la nana
  const u = tramo(t, 1.2, 2.9), x = lerp(292, 232, u);
  A(EL.olimpiaAM, x, 150, t, { dir: -1, anda: u > 0.02 && u < 0.98, habla: t > born ? 0.6 : 0, sonrisa: t > born, dedo: t > bc && t < bc + 0.9 });
  if (t > born + 0.3) for (let k = 0; k < 3; k++) { const f = ((t - born) * 0.45 + k / 3) % 1; nota(lerp(228, 208, f) + Math.sin(f * 9 + k) * 3, 122 - f * 34, f); }
  T.pelaDelante(R, t, o);
};

// ── 2 · el reino de montes y caballos: Pela junto a su laguna ───────────────────────────────────────────────────
const SOL2 = [86, 30];
const p2 = (t) => {
  R.copiar(horno('p2c', () => { rampa(0, 0, 319, 92, [H('#3e7cc4'), H('#5e98d4'), H('#86b6e2'), H('#b8d6ec'), H('#dde8ea')]); for (let r = 14; r > 0; r -= 3) R.disco(SOL2[0], SOL2[1], r + 4, mez(H('#b8d6ec'), H('#fff8d8'), 1 - r / 14)); R.disco(SOL2[0], SOL2[1], 7, H('#fff4c0')); R.disco(SOL2[0] - 1, SOL2[1] - 1, 5, H('#fffce8')); }));
  pasan(t, [[30, 22, 46, 2.2], [210, 12, 58, 1.4], [130, 40, 30, 4.5], [330, 30, 36, 3.2]]);
  bandada(t, 40, 26, 11, 3); bandada(t, 220, 44, -7, 2);
  pegar(horno('p2t', () => {
    sierra(1.3, 66, 30, [H('#a8b8d4'), H('#8ea2c4'), H('#7488ae')], [H('#f4f6fa'), H('#c8d2e4')], 110);   // el Olimpo y los montes lejanos, con nieve
    sierra(4.1, 88, 22, [H('#7a9a6a'), H('#5e8256'), H('#466a44')], null, 120);
    arboleda(86, 3, [H('#6a9050'), H('#4a7038'), H('#2e5026')], 3, 4, (x) => Math.round(perfil(x, 4.1, 88, 22) - 86) + 3);
    // la laguna y la colina de Pela con su muralla, las casas de teja y el palacio arriba
    for (let y = 104; y <= 114; y++) for (let x = 0; x < 320; x++) { const w = Math.sin(x * 0.05) * 3 + 6; if (x < 150 - w * 6 || x > 300) continue; R.pset(x, y, (x + y * 3) % 11 === 0 ? H('#d8ecf4') : y < 106 ? H('#8ab8d8') : H('#5e9ac4')); }
    for (let x = 170; x < 300; x++) { const top = Math.round(104 - 18 * Math.sin(((x - 170) / 130) * Math.PI) ** 0.7); for (let y = top; y < 116; y++) R.pset(x, y, hh(x, y, 9) > 0.9 ? H('#7a9a58') : y < top + 2 ? H('#a8c070') : H('#8aa860')); }
    for (let q = 0; q < 26; q++) { const x = 176 + Math.round(hh(q, 1, 12) * 114), top = Math.round(104 - 18 * Math.sin(((x - 170) / 130) * Math.PI) ** 0.7), y = top + 3 + Math.round(hh(q, 2, 12) * 6); if (y > 114) continue;
      R.rect(x, y, x + 4, y + 3, H('#ece0c4')); R.rect(x + 3, y, x + 4, y + 3, H('#c8b898')); R.rect(x - 1, y - 1, x + 5, y - 1, H('#b8563a')); R.pset(x + 1, y + 2, H('#5a4030')); }
    { const x = 226, y = 82; R.rect(x, y, x + 26, y + 8, H('#f0e8d4')); R.rect(x + 20, y, x + 26, y + 8, H('#c8bc9a')); R.rect(x - 2, y - 2, x + 28, y - 1, H('#b8563a')); R.poligono([[x - 2, y - 2], [x + 13, y - 7], [x + 28, y - 2]], H('#a84a2e')); for (let i = x + 2; i < x + 25; i += 4) R.linea(i, y + 1, i, y + 8, H('#d8ccb0')); R.linea(x + 13, y - 7, x + 13, y - 14, H('#4a3020')); R.rect(x + 14, y - 14, x + 19, y - 11, H('#6a2a7a')); }
    for (let x = 168; x < 302; x += 3) { const top = Math.round(104 - 18 * Math.sin(((x - 170) / 130) * Math.PI) ** 0.7) + 12; R.rect(x, top, x + 2, top + 2, H('#d8ccb0')); R.pset(x, top - 1, H('#c8bc9a')); }
    // el gran prado en pendiente hacia nosotros
    prado(0, 112, 319, 179, [H('#a8cc6a'), H('#86b050'), H('#5e8a3a')], 2);
    for (let x = 0; x < 320; x++) { const y = 113 + Math.round(Math.sin(x * 0.03) * 2); R.pset(x, y, H('#6a9444')); }
    roble(26, 132, 11, [H('#7aa858'), H('#4e7a3a'), H('#2e5226')], 1); roble(300, 140, 13, [H('#7aa858'), H('#4e7a3a'), H('#2e5226')], 2);
    // unas rocas con musgo y un abrevadero de piedra
    for (const [x, y, r] of [[96, 150, 4], [104, 152, 3], [292, 170, 5]]) { R.disco(x, y, r, H('#8a8478')); R.disco(x - 1, y - 1, r - 1, H('#b4ae9e')); R.pset(x - r + 1, y - 1, H('#6a9444')); }
    R.rect(118, 160, 146, 166, H('#9a9486')); R.rect(120, 161, 144, 163, H('#5a8ab8')); R.rect(118, 160, 146, 160, H('#c8c2b4')); R.pset(126, 162, H('#d8ecf4'));
  }));
  // los caballos que pastan (lejos, más pequeños) y los que galopan en «horses»
  const horses = @(nace,10.14);
  caballo(150, 128, t, { pelo: 'castano', s: 0.6, come: true, dir: 1 }); caballo(178, 131, t + 1.3, { pelo: 'tordo', s: 0.6, come: true, dir: -1 });
  caballo(64, 140, t + 2.1, { pelo: 'blanco', s: 0.75, come: true, dir: 1 });
  const g = lin(t, horses - 1.6, P3 + 0.4);
  for (const [k, pelo, dy, dx] of [[0, 'bayo', 0, 0], [1, 'negro', 6, -26], [2, 'alazan', 13, -52]]) caballo(lerp(-40, 380, g) + dx, 150 + dy, t + k * 0.4, { pelo, galopa: g > 0 && g < 1, dir: 1, s: 0.9 });
  // el potrillo que trota junto a su madre y el pastor con su perro
  const u = Math.sin(t * 0.8);
  caballo(244, 156, t, { pelo: 'tordo', come: true, dir: -1 }); caballo(214 + u * 6, 162, t + 0.5, { pelo: 'tordo', s: 0.62, anda: true, dir: u > 0 ? 1 : -1 });
  A(EL.comercianteAM, 270, 168, t, { dir: -1, dedo: t > horses && t < horses + 1.4, pal: { J: H('#c8a86a') } });
  matas(t, 6, 179, 10, [H('#5e8a3a'), H('#a8cc6a')], 1); matas(t, 120, 179, 8, [H('#5e8a3a'), H('#a8cc6a')], 2); matas(t, 314, 179, 11, [H('#5e8a3a'), H('#a8cc6a')], 3);
};

// ── 3 · el sur: dos atenienses en su terraza miran por encima del hombro hacia el norte ────────────────────────
const p3 = (t) => {
  R.copiar(horno('p3c', () => { rampa(0, 0, 319, 96, [H('#4a8ad0'), H('#6aa4dc'), H('#94c0e6'), H('#c8e0ee')]); }));
  pasan(t, [[60, 24, 40, 2.6], [250, 14, 54, 1.6], [170, 44, 26, 5]]);
  bandada(t, 300, 30, -9, 3, H('#f4f4f4'));
  pegar(horno('p3t', () => {
    // al norte (a la izquierda), muy lejos, los montes de Macedonia
    sierra(7.2, 92, 14, [H('#b4c0d8'), H('#9eaccc'), H('#8a98bc')], null, 100);
    // el mar con un trirreme y la costa
    for (let y = 96; y <= 112; y++) for (let x = 0; x < 320; x++) R.pset(x, y, (x * 7 + y * 13) % 23 === 0 ? H('#e8f4f8') : y < 100 ? H('#6aa8d0') : H('#3e7cb0'));
    { const bx = 84, by = 104; R.poligono([[bx - 14, by], [bx + 14, by], [bx + 10, by + 3], [bx - 11, by + 3]], H('#5a3a24')); R.linea(bx - 14, by, bx + 14, by, H('#8a5a34')); R.linea(bx, by - 13, bx, by, H('#3a2418')); R.poligono([[bx - 6, by - 12], [bx + 6, by - 12], [bx + 5, by - 3], [bx - 5, by - 3]], H('#f0e4c8')); R.linea(bx - 6, by - 7, bx + 5, by - 7, H('#c8403a')); for (let i = bx - 12; i <= bx + 10; i += 3) R.linea(i, by + 3, i - 2, by + 6, H('#8a6a44')); }
    // la colina de la ciudad del sur con su templo de mármol (a la derecha)
    for (let x = 150; x < 320; x++) { const top = Math.round(96 - 30 * Math.sin(((x - 150) / 200) * Math.PI) ** 0.6); for (let y = top; y < 118; y++) R.pset(x, y, hh(x, y, 3) > 0.92 ? H('#a89070') : y < top + 3 ? H('#d8c49a') : H('#c0a87e')); }
    { const x0 = 206, b = 68; R.rect(x0, b - 3, x0 + 54, b, H('#ece6d8')); R.rect(x0 + 2, b - 22, x0 + 52, b - 19, H('#f4efe4')); R.poligono([[x0, b - 22], [x0 + 27, b - 32], [x0 + 54, b - 22]], H('#f8f4ea')); R.linea(x0, b - 22, x0 + 27, b - 32, H('#b4ac9c')); R.linea(x0 + 27, b - 32, x0 + 54, b - 22, H('#b4ac9c'));
      for (let i = x0 + 4; i <= x0 + 50; i += 5) { R.rect(i, b - 19, i + 2, b - 3, H('#f4efe4')); R.pset(i + 2, b - 12, H('#c8c0b0')); R.linea(i + 2, b - 19, i + 2, b - 3, H('#c8c0b0')); } }
    for (let q = 0; q < 30; q++) { const x = 156 + Math.round(hh(q, 1, 4) * 150), y = 84 + Math.round(hh(q, 2, 4) * 26); if (y < Math.round(96 - 30 * Math.sin(((x - 150) / 200) * Math.PI) ** 0.6) + 5) continue; R.rect(x, y, x + 3, y + 2, H('#f0e8d8')); R.rect(x + 2, y, x + 3, y + 2, H('#c8bc9a')); R.pset(x, y - 1, H('#b8563a')); }
    // la terraza: el pórtico detrás (columnas jónicas), la baranda y el suelo de losas de mármol
    R.rect(0, 112, 319, 179, H('#e8e2d4'));
    for (let y = 136; y < 180; y++) for (let x = 0; x < 320; x++) { const fy = Math.floor((y - 136) / 9), q = hh(Math.floor((x + fy * 13) / 22), fy, 6); let c = q > 0.7 ? H('#e0d8c8') : q < 0.25 ? H('#f2ece0') : H('#e8e2d4'); if ((y - 136) % 9 === 0 || (x + fy * 13) % 22 === 0) c = H('#c4bcac'); if (hh(x, y, 7) > 0.97) c = H('#b4ac9c'); R.pset(x, y, c); }
    for (let x = 0; x < 320; x++) for (let y = 112; y < 136; y++) { const c = y === 112 ? H('#f8f4ea') : y < 115 ? H('#d8d0c0') : y > 132 ? H('#b4ac9c') : (x % 12 < 2 ? H('#d0c8b8') : (x % 12 === 6 && y > 118 && y < 130 ? H('#c0b8a8') : H('#e4ddcc'))); R.pset(x, y, c); }
    for (let x = 4; x < 320; x += 12) { R.rect(x + 3, 117, x + 7, 131, H('#f0eadc')); R.pset(x + 3, 118, H('#ffffff')); R.rect(x + 6, 117, x + 7, 131, H('#c8c0b0')); }   // balaustres
    R.rect(0, 112, 319, 114, H('#f4f0e6')); R.rect(0, 115, 319, 115, H('#a8a090'));
    // la pérgola de la izquierda: dos columnas, la viga y la parra con racimos que cuelga
    for (const cx of [8, 58]) { R.rect(cx - 3, 36, cx + 3, 136, H('#f0eadc')); R.rect(cx + 1, 36, cx + 3, 136, H('#c8c0b0')); R.rect(cx - 4, 34, cx + 4, 36, H('#d8d0c0')); R.rect(cx - 4, 132, cx + 4, 136, H('#d8d0c0')); for (let y = 40; y < 132; y += 3) R.pset(cx - 1, y, H('#e0d8c8')); }
    R.rect(0, 28, 76, 33, H('#8a6a48')); R.rect(0, 28, 76, 29, H('#a8825a')); for (let x = 2; x < 76; x += 9) R.rect(x, 24, x + 3, 33, H('#6a4a30'));
    for (let x = 0; x < 80; x++) { const y = 34 + Math.round(Math.abs(Math.sin(x * 0.13)) * 9); for (let k = 0; k < 3; k++) if (hh(x, k, 8) > 0.45) R.disco(x, y - k * 3 + Math.round(hh(x, 2 + k, 8) * 3), 2, hh(x, 3 + k, 8) > 0.5 ? H('#5a8a3a') : H('#3e6a2a')); if (x % 17 === 5) { R.disco(x, y + 4, 2, H('#6a2a6a')); R.pset(x - 1, y + 3, H('#9a5a9a')); } }
    // en la terraza: un banco de mármol con su cojín, un ánfora y un reloj de sol
    R.rect(196, 150, 244, 154, H('#f4efe4')); R.rect(196, 154, 244, 155, H('#b4ac9c')); R.rect(200, 155, 204, 164, H('#d8d0c0')); R.rect(236, 155, 240, 164, H('#d8d0c0')); R.rect(204, 147, 224, 150, H('#a84a3a')); R.rect(204, 147, 224, 147, H('#c86a5a'));
    for (let y = 0; y < 22; y++) { const w = Math.round(Math.sin((y / 22) * Math.PI) * 6) + 2; R.rect(262 - w, 140 + y, 262 + w, 140 + y, y % 7 === 3 ? H('#1a1424') : H('#c8703a')); R.pset(262 - w, 140 + y, H('#e0905a')); }
    R.rect(259, 138, 265, 140, H('#a85a2a'));
    R.rect(110, 160, 122, 174, H('#e8e2d4')); R.rect(108, 158, 124, 160, H('#f4f0e6')); R.linea(116, 158, 116, 152, H('#5a4a3a')); for (let k = 0; k < 6; k++) R.pset(110 + k * 2, 159, H('#8a8070'));
    for (let x = 0; x < 320; x++) osc(x, 136, 0.25);
    { const x = 296, b = 150; R.poligono([[x - 7, b], [x + 7, b], [x + 9, b - 14], [x - 9, b - 14]], H('#b85a3a')); R.rect(x - 9, b - 16, x + 9, b - 14, H('#d87a4a')); R.linea(x - 8, b - 8, x + 8, b - 8, H('#1a1424')); roble(x, b - 16, 9, [H('#9ab878'), H('#6a8a58'), H('#4a6a40')], 5, [H('#7a6a50'), H('#5a4a38')]); }
  }));
  // la lechuza en la baranda, que gira la cabeza y entorna los ojos en «look down on»
  const look = @(nace,13.40), u = tramo(t, look - 0.2, look + 0.3);
  { const x = 120, y = 106; R.rect(x - 3, y, x + 3, y + 6, H('#8a7258')); R.rect(x - 2, y + 2, x + 2, y + 6, H('#c8b090')); R.disco(x, y - 1, 3, H('#9a8268')); const ex = u > 0.5 ? -1 : 1; R.pset(x - 1 + ex, y - 1, u > 0.5 ? H('#3a2a1a') : H('#f0c040')); R.pset(x + 1 + ex, y - 1, u > 0.5 ? H('#3a2a1a') : H('#f0c040')); R.pset(x - 3, y - 4, H('#6a5640')); R.pset(x + 3, y - 4, H('#6a5640')); R.pset(x + ex, y + 1, H('#e0a030')); R.rect(x - 2, y + 7, x + 2, y + 7, H('#e0a030')); }
  // los dos atenienses: uno señala al norte, el otro se ríe por lo bajo
  const se = @(nace,12.66);
  A(EL.arquitectoAM, 140, 166, t, { dir: -1, dedo: t > se - 0.2, habla: t > se - 0.2 && t < look ? voz(t) : 0, pal: { M: H('#e8e4d8'), m: H('#c0b8a4') } });
  A(EL.taloAM, 166, 170, t, { dir: -1, sonrisa: t > look, habla: t > look + 0.3 ? 0.5 : 0, pal: { M: H('#3a6aa8'), m: H('#2a4e80') } });
  // un esclavo les abanica con una hoja de palma
  const ab = A(EL.artesanoAM, 190, 164, t, { dir: -1, sostiene: true, pal: { A: H('#d8c8a0'), C: H('#d8c8a0') } });
  { const [mx, my] = ab.mano, a = Math.sin(t * 6) * 0.6; R.linea(mx, my, mx - 4, my - 10, H('#6a4a2a')); for (let k = -3; k <= 3; k++) R.linea(mx - 4, my - 10, mx - 4 + Math.round(Math.cos(a + k * 0.3) * 8), my - 10 - Math.round(Math.sin(a + 1.2 + k * 0.3) * 8), H('#5a8a3a')); }
  // las palomas que picotean en la terraza
  for (const [x0, k] of [[280, 0], [296, 1.7], [226, 3.1]]) { const x = x0 + Math.round(Math.sin(t * 0.7 + k) * 3), p = Math.floor(t * 3 + k) % 4 === 0 ? 1 : 0; R.rect(x - 2, 166 + p, x + 2, 168 + p, H('#8a8a98')); R.pset(x + 3, 165 + p * 2, H('#6a6a7a')); R.pset(x + 4, 166 + p * 2, H('#e0a030')); R.pset(x - 3, 166 + p, H('#5a5a6a')); }
};

// ── 4 · el patio del palacio: Filipo se va a la guerra por el portón ────────────────────────────────────────────
const p4 = (t) => {
  const far = @(nace,18.48), o = { encuadre: 'palacio', camara: 'general', luz: 'dia', jinete: tramo(t, far - 0.2, P5 + 0.4), mece: 0.4 };
  T.pela(R, t, o);
  // Filipo, a caballo y con casco, cruza el patio hacia el portón con su escolta; en «far away» ya va por el camino
  const s = lin(t, P4 - 0.2, far - 0.1), fx = lerp(262, -46, s);
  A(EL.soldadoAM, lerp(206, -60, lin(t, P4, far + 0.2)), 152, t, { dir: -1, anda: true });
  if (s < 1) caballo(fx, 160, t, { pelo: 'bayo', anda: true, sx: -1, jinete: { def: EL.filipoAM, o: { dedo: t > P4 + 0.6 && t < P4 + 1.6 } } });
  A(EL.soldadoAM, lerp(300, -20, lin(t, P4 + 0.2, far + 0.6)), 166, t, { dir: -1, anda: true });
  // Olimpia, junto a la cuna, le despide con la mano y luego vuelve a mirar a la cuna
  const mira = t > far + 0.6;
  A(EL.olimpiaAM, 186, 150, t, { dir: mira ? 1 : -1, dedo: !mira && t > P4 + 0.5, triste: t > far, habla: mira ? 0.4 : 0 });
  // un criado barre el patio
  const b = Math.sin(t * 3);
  A(EL.artesanoAM, 246, 156, t, { dir: -1, sostiene: [242, 160] });
  R.linea(242, 150, 236 + Math.round(b * 3), 163, H('#8a6a3a')); for (let i = -3; i <= 3; i++) R.linea(236 + Math.round(b * 3) + i, 163, 236 + Math.round(b * 3) + i * 2, 166, H('#c8a860'));
  if (b > 0.6) for (let k = 0; k < 3; k++) osc(232 - k * 3, 165 - k, 0.25, H('#f0e8d0'));
  T.pelaDelante(R, t, o);
};

// ── 5 · la sala del fresco de Aquiles: Olimpia se lo enseña al niño ─────────────────────────────────────────────
const FR = [18, 28, 170, 94];
const p5 = (t) => {
  R.copiar(horno('p5', () => {
    // techo de vigas y friso
    R.rect(0, 0, 319, 14, H('#4a2e1e')); for (let x = 6; x < 320; x += 26) { R.rect(x, 0, x + 9, 13, H('#6a4430')); R.rect(x + 7, 0, x + 9, 13, H('#3a2216')); R.rect(x, 11, x + 9, 13, H('#2a180e')); }
    R.rect(0, 14, 319, 19, H('#d8ccb0')); for (let x = 0; x < 320; x += 6) { R.rect(x, 15, x + 2, 17, H('#a84a2e')); R.pset(x + 4, 16, H('#2a5aa8')); }
    // la pared en estilo de sillares pintados (ocres, rosas y grises), con sus juntas y vetas
    const SIL = [H('#e2c690'), H('#e8b8a0'), H('#c8c8b8'), H('#d8b47e'), H('#e4d4b0')];
    for (let y = 20; y < 100; y++) for (let x = 0; x < 320; x++) { const f = Math.floor((y - 20) / 16), off = f % 2 ? 22 : 0, bx = Math.floor((x + off) / 44), jx = (x + off) % 44, jy = (y - 20) % 16;
      let c = SIL[Math.floor(hh(bx, f, 2) * 5)]; if (jx === 0 || jy === 0) c = H('#a89070'); else if (jx === 1 || jy === 1) c = mez(c, H('#ffffff'), 0.3); else if (Math.sin(x * 0.2 + y * 0.5 + bx) > 0.92) c = mez(c, H('#8a6a4a'), 0.25); R.pset(x, y, c); }
    for (let x = 0; x < 320; x++) { R.pset(x, 98, H('#f0e6cc')); R.pset(x, 99, H('#2a1a14')); R.pset(x, 100, (x % 8 < 4) ? H('#c8a040') : H('#2a1a14')); }
    for (let y = 101; y < 124; y++) for (let x = 0; x < 320; x++) { const v = Math.sin(x * 0.08 + Math.sin(y * 0.3 + x * 0.02) * 3); R.pset(x, y, (x % 40 === 0) ? H('#4a1a12') : v > 0.85 ? H('#c86a52') : v < -0.9 ? H('#7a2a1e') : H('#a83e2e')); }
    R.rect(0, 124, 319, 127, H('#2a1a14')); for (let x = 0; x < 320; x += 5) R.pset(x, 125, H('#5a4a3e'));
    // el fresco: Aquiles en su carro sobre fondo azul, con su greca
    const [fx0, fy0, fx1, fy1] = FR;
    R.rect(fx0 - 3, fy0 - 3, fx1 + 3, fy1 + 3, H('#5a3a20')); R.rect(fx0 - 2, fy0 - 2, fx1 + 2, fy1 + 2, H('#c8a040'));
    for (let y = fy0; y <= fy1; y++) for (let x = fx0; x <= fx1; x++) R.pset(x, y, hh(x >> 1, y >> 1, 11) > 0.9 ? H('#3a5a8a') : y > fy1 - 12 ? (hh(x, y, 3) > 0.8 ? H('#7a5a30') : H('#8a6a40')) : H('#2e4c78'));
    for (let x = fx0; x <= fx1; x += 4) { R.pset(x, fy0 + 1, H('#e8d8a8')); R.pset(x + 1, fy0 + 2, H('#e8d8a8')); R.pset(x, fy1 - 1, H('#e8d8a8')); R.pset(x + 2, fy1 - 2, H('#e8d8a8')); }
    for (const [dx, c1, c2] of [[0, H('#e8dcc4'), H('#b8a890')], [9, H('#c89a5a'), H('#8a6a3a')]]) { const x = 118 + dx, y = 70;
      R.disco(x, y, 7, c2); R.rect(x - 9, y - 4, x + 6, y + 3, c1); R.linea(x + 6, y - 3, x + 13, y - 13, c1); R.linea(x + 7, y - 3, x + 14, y - 12, c1); R.rect(x + 12, y - 15, x + 17, y - 11, c1); R.pset(x + 15, y - 14, H('#1a1424')); R.linea(x + 8, y - 6, x + 4, y - 14, H('#3a2418')); R.linea(x - 8, y + 3, x - 13, y + 12, c2); R.linea(x - 5, y + 3, x - 3, y + 13, c2); R.linea(x + 4, y + 3, x + 11, y + 9, c2); R.linea(x + 5, y + 3, x + 7, y + 13, c2); R.linea(x - 9, y - 3, x - 15, y + 4, c2); }
    R.linea(98, 62, 132, 56, H('#6a4020'));
    R.disco(84, 82, 8, H('#5a3a20')); R.disco(84, 82, 6, H('#2e4c78')); for (let k = 0; k < 6; k++) R.linea(84, 82, 84 + Math.round(Math.cos(k) * 6), 82 + Math.round(Math.sin(k) * 6), H('#c8a040'));
    R.poligono([[72, 64], [104, 64], [102, 78], [74, 78]], H('#b8823a')); R.linea(72, 64, 104, 64, H('#e8c870')); for (let x = 76; x < 102; x += 5) R.pset(x, 71, H('#e8c870'));
    R.rect(82, 42, 90, 64, H('#d8a060')); R.rect(80, 48, 92, 60, H('#c8a040')); R.disco(86, 37, 5, H('#e0b440')); R.poligono([[80, 34], [92, 30], [94, 23], [82, 26]], H('#c8303a')); R.rect(86, 37, 90, 39, H('#e8c090'));
    R.disco(76, 52, 8, H('#e0b440')); R.disco(76, 52, 6, H('#c8822a')); for (let k = 0; k < 8; k++) R.linea(76, 52, 76 + Math.round(Math.cos(k * 0.785) * 5), 52 + Math.round(Math.sin(k * 0.785) * 5), H('#f8e08a'));
    R.linea(94, 60, 110, 30, H('#6a4020')); R.poligono([[109, 32], [114, 23], [112, 34]], H('#d8d8e0'));
    for (const [x, y] of [[30, 40], [40, 74], [150, 40], [160, 82], [56, 36]]) { R.pset(x, y, H('#e8d8a8')); R.pset(x + 1, y + 1, H('#e8d8a8')); R.pset(x - 1, y + 1, H('#e8d8a8')); }
    // la ventana con sus cortinas y, entre ella y el fresco, la pilastra
    R.rect(214, 30, 254, 86, H('#4a2e1e')); R.rect(216, 32, 252, 84, H('#9ac8e8')); for (let y = 66; y < 85; y++) for (let x = 216; x < 253; x++) R.pset(x, y, hh(x, y, 2) > 0.5 ? H('#6a9a50') : H('#5a8a44'));
    for (let x = 216; x < 253; x++) { const y = 64 - Math.round(8 * Math.sin(((x - 216) / 37) * Math.PI)); R.pset(x, y, H('#8a98b8')); } R.rect(233, 32, 235, 84, H('#4a2e1e')); R.rect(216, 56, 252, 57, H('#4a2e1e'));
    R.rect(186, 20, 196, 124, H('#e8dcc0')); R.rect(194, 20, 196, 124, H('#b8a888')); for (let y = 24; y < 120; y += 4) R.pset(189, y, H('#d0c4a8'));
    R.rect(184, 20, 198, 24, H('#f0e8d4')); R.rect(184, 118, 198, 124, H('#d0c4a8'));
    // el suelo de mosaico de guijarros con su orla de olas y un león en el centro
    for (let y = 127; y < 180; y++) for (let x = 0; x < 320; x++) { const r = hh(x >> 1, y >> 1, 5); let c = r > 0.66 ? H('#e8dcc0') : r < 0.2 ? H('#a89878') : H('#c8b898');
      const dx = x - 160, dy = (y - 158) * 2.2, d = Math.hypot(dx * 0.6, dy);
      if (d > 50 && d < 56) c = ((Math.atan2(dy, dx) * 14 + d) % 3 < 1.5) ? H('#2a2420') : H('#e8dcc0'); else if (d <= 50) c = r > 0.5 ? H('#3a302a') : H('#2e2622');
      if (y > 128 && y < 131 && ((x + y) % 8) < 4) c = H('#2a2420'); R.pset(x, y, c); }
    { const lx = 152, ly = 158; R.rect(lx - 14, ly - 3, lx + 10, ly + 3, H('#d8a050')); R.disco(lx + 12, ly - 4, 5, H('#c88a3a')); R.disco(lx + 13, ly - 4, 3, H('#d8a050')); R.pset(lx + 15, ly - 5, H('#1a1424')); for (const dx of [-12, -8, 4, 8]) R.rect(lx + dx, ly + 3, lx + dx + 1, ly + 7, H('#d8a050')); R.linea(lx - 14, ly - 2, lx - 22, ly - 8, H('#d8a050')); }
    // a la derecha, el diván con sus cojines y la mesita con la fruta; a la izquierda, el arcón
    R.rect(238, 134, 306, 142, H('#6a2a7a')); R.rect(238, 134, 306, 135, H('#8a4a9a')); R.rect(238, 142, 306, 146, H('#6a4430')); for (const x of [240, 302]) R.rect(x, 146, x + 3, 156, H('#5a3a24'));
    R.rect(296, 124, 306, 134, H('#c8a040')); R.rect(244, 130, 258, 134, H('#a84a3a'));
    R.rect(214, 150, 230, 152, H('#7a5232')); R.rect(216, 152, 218, 160, H('#5a3a24')); R.rect(226, 152, 228, 160, H('#5a3a24')); R.disco(219, 148, 2, H('#7a3a8a')); R.disco(224, 148, 2, H('#c8402a')); R.disco(222, 146, 2, H('#8ab040'));
    R.rect(6, 132, 42, 152, H('#6a4430')); R.rect(6, 132, 42, 134, H('#8a5a3a')); R.rect(22, 140, 26, 144, H('#c8a040')); for (let x = 8; x < 42; x += 6) R.pset(x, 146, H('#4a2e1e'));
  }));
  // la lámpara colgada de bronce que se mece, con su luz
  { const a = Math.sin(t * 1.3) * 0.12, x = 206 + Math.round(Math.sin(a) * 30), y = 20 + Math.round(Math.cos(a) * 30); R.linea(206, 20, x, y, H('#5a3a20')); R.rect(x - 5, y, x + 5, y + 3, H('#b8823a')); R.rect(x - 5, y, x + 5, y, H('#e0b440')); llama(x - 3, y - 1, t, 0.8); llama(x + 3, y - 1, t + 1, 0.8); luz(x, y + 6, 40, 30, H('#fff0b0'), 0.16); }
  // la lámpara de pie que tiembla
  R.rect(278, 106, 280, 160, H('#8a5a2a')); R.rect(272, 160, 286, 162, H('#6a4020')); R.rect(272, 103, 286, 106, H('#b8823a')); llama(279, 102, t, 1.2); luz(279, 98, 30, 24, H('#fff0b0'), 0.18);
  const tells = @(nace,22.90), blood = @(nace,24.56);
  // el fresco brilla en «blood of Achilles»: un halo dorado y destellos alrededor de Aquiles
  const br = Math.sin(tramo(t, blood - 0.4, FIN) * Math.PI * 0.5 + 0.0001) * (t > blood - 0.4 ? 1 : 0);
  if (br > 0) { R.recorte(FR); luz(86, 50, 34, 30, H('#fff0a0'), 0.5 * br); R.recorte(null); for (let k = 0; k < 7; k++) { const a = t * 2 + k * 0.9, rr = 24 + Math.sin(t * 5 + k) * 3, x = 86 + Math.round(Math.cos(a) * rr), y = 50 + Math.round(Math.sin(a) * rr * 0.8); R.pset(x, y, H('#fff8d0')); R.pset(x - 1, y, H('#f8d870')); R.pset(x + 1, y, H('#f8d870')); R.pset(x, y - 1, H('#f8d870')); R.pset(x, y + 1, H('#f8d870')); } }
  // el caballito de madera del niño, en el suelo
  { const x = 120, y = 172; R.rect(x - 7, y - 3, x + 7, y - 1, H('#c8703a')); R.disco(x - 5, y, 2, H('#6a2a1a')); R.disco(x + 5, y, 2, H('#6a2a1a')); R.rect(x - 4, y - 9, x + 4, y - 5, H('#2a2430')); R.rect(x + 3, y - 14, x + 6, y - 8, H('#2a2430')); R.pset(x + 5, y - 13, H('#ffffff')); R.rect(x - 2, y - 8, x + 2, y - 6, H('#c8303a')); for (const dx of [-3, 2]) R.rect(x + dx, y - 5, x + dx + 1, y - 3, H('#2a2430')); }
  // Olimpia lleva al niño de la mano hasta el fresco, se lo señala y se lo cuenta
  const u = tramo(t, P5, P5 + 1.8);
  A(EL.olimpiaAM, lerp(250, 150, u), 162, t, { dir: -1, anda: u > 0.02 && u < 0.98, dedo: u >= 1, habla: t > tells ? voz(t) : 0 });
  A(EL.alejandroNinoAM, lerp(276, 174, u), 166, t, { dir: -1, anda: u > 0.02 && u < 0.98, sorpresa: t > tells + 0.4 && t < blood, sonrisa: t > blood, salto: t > blood && t < blood + 0.35 ? 3 : 0 });
};

// ── 6 · la hoguera: las historias del héroe ─────────────────────────────────────────────────────────────────────
const p6 = (t) => {
  R.copiar(horno('p6c', () => { rampa(0, 0, 319, 110, [H('#0e1230'), H('#161c44'), H('#202a5a'), H('#2e3a6a')]); for (let k = 0; k < 70; k++) { const x = Math.round(hh(k, 1, 6) * 319), y = Math.round(hh(k, 2, 6) * 96); if (x > 20 && x < 172 && y < 22) continue; R.pset(x, y, hh(k, 3, 6) > 0.7 ? H('#ffffff') : H('#8a96c8')); } R.disco(234, 30, 9, H('#3e4a7a')); R.disco(234, 30, 7, H('#f4f0dc')); R.disco(232, 28, 2, H('#d8d4c0')); R.disco(237, 33, 1, H('#d8d4c0')); }));
  for (let k = 0; k < 8; k++) if (Math.sin(t * 3 + k * 2.1) > 0.6) R.pset(Math.round(hh(k, 9, 6) * 300) + 10, 30 + Math.round(hh(k, 8, 6) * 60), H('#ffffff'));
  pasan(t, [[40, 46, 50, 1.2], [250, 60, 40, 2.2], [150, 30, 30, 3.4]], NUBN);
  pegar(horno('p6t', () => {
    // la colina de Pela de noche con el palacio y sus ventanas encendidas
    sierra(2.2, 92, 20, [H('#26305a'), H('#1e2650'), H('#161c40')], null, 120);
    for (let x = 0; x < 320; x++) { const top = Math.round(104 - 6 * Math.sin(x * 0.02 + 1)); for (let y = top; y < 126; y++) R.pset(x, y, hh(x, y, 4) > 0.9 ? H('#202a3e') : H('#1a2234')); }
    { const x0 = 196, b = 100; R.rect(x0, b - 14, x0 + 66, b, H('#3a3a50')); R.poligono([[x0 - 3, b - 14], [x0 + 33, b - 22], [x0 + 69, b - 14]], H('#2a2a3e')); for (let i = x0 + 4; i < x0 + 64; i += 7) { R.rect(i, b - 10, i + 2, b - 5, H('#f0b850')); R.pset(i + 1, b - 11, H('#f8d890')); } }
    for (const [x, al] of [[20, 40], [44, 30], [292, 44], [270, 28]]) { R.rect(x - 1, 126 - al * 0.3, x + 1, 126, H('#0e1220')); for (let j = 0; j < al; j++) { const w = Math.round((1 - j / al) * al * 0.18) + 1; R.rect(x - w, 126 - j - al * 0.2, x + w, 126 - j - al * 0.2, H('#0e1424')); } }
    // la tierra del patio y los bancos de troncos
    tierra(0, 124, 319, 179, [H('#4a3a3a'), H('#3a2e30'), H('#2a2026')], 3);
    for (const [x, y] of [[20, 150], [300, 172], [36, 174], [250, 140]]) { R.poligono([[x - 4, y], [x + 4, y], [x + 3, y - 12], [x - 3, y - 12]], H('#5a3a2a')); R.rect(x - 2, y - 14, x + 2, y - 12, H('#6a4430')); R.pset(x - 2, y - 8, H('#8a6448')); }
    for (const [x0, x1, y] of [[70, 114, 158], [196, 244, 168]]) { R.rect(x0, y, x1, y + 5, H('#4a2e1e')); R.rect(x0, y, x1, y + 1, H('#6a4430')); R.rect(x0 - 1, y + 1, x0, y + 4, H('#8a6a48')); R.rect(x1, y + 1, x1 + 1, y + 4, H('#8a6a48')); }
  }));
  // la hoguera con su anillo de piedras, el humo que sube y su luz cálida
  const fx = 160, fy = 150;
  for (let k = 0; k < 14; k++) { const f = (t * 0.22 + k / 14) % 1; luz(fx + Math.sin(f * 5 + k) * 4 + f * 10, fy - 14 - f * 74, 4 + f * 9, 4 + f * 7, H('#7a7c98'), 0.35 * (1 - f)); }
  luz(fx, fy - 8, 140, 54, H('#f8a040'), 0.34);
  for (let k = 0; k < 12; k++) { const a = k / 12 * 6.28, x = fx + Math.round(Math.cos(a) * 15), y = fy + 2 + Math.round(Math.sin(a) * 4); R.disco(x, y, 2, H('#5a5050')); R.pset(x - 1, y - 1, H('#9a8a7a')); }
  for (const [dx, dy] of [[-8, 2], [8, 2], [-4, 4], [5, 4]]) R.linea(fx + dx * 1.4, fy + dy, fx - dx * 0.2, fy - 2, H('#5a3418'));
  for (let k = -2; k <= 2; k++) llama(fx + k * 3, fy - 1 + Math.abs(k), t + k, 2.4 - Math.abs(k) * 0.3);
  for (let k = 0; k < 10; k++) { const f = (t * 0.6 + k / 10) % 1; ps(fx + Math.sin(f * 7 + k) * 6, fy - 12 - f * 50, f < 0.5 ? H('#ffd860') : H('#d8541e')); }
  // en el humo: Aquiles dorado (casco con penacho, coraza, escudo redondo y la lanza que alza en «hero»)
  const ach = @(nace,24.98), hero = @(nace,27.36), g = tramo(t, ach - 0.1, ach + 1.2), al = tramo(t, hero - 0.2, hero + 0.4);
  if (g > 0) { const cx = 168, cy = 92 + Math.round(Math.sin(t * 1.6) * 2), O = H('#f8d070'), L = H('#fff4c0'), S = H('#c8902a'), D = H('#8a5a1a');
    const sg = (px, py, ax, ay, bx, by) => { const vx = bx - ax, vy = by - ay, u = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy))); return Math.hypot(px - ax - u * vx, py - ay - u * vy); };
    const hx = 10, hy = -22 - al * 9;
    luz(cx, cy - 8, 30, 44, H('#f8c060'), 0.22 * g);
    for (let dy = -48; dy <= 30; dy++) for (let dx = -20; dx <= 18; dx++) { let c = null; const cr = -37 - Math.round(3 * Math.cos((dx - 1) / 7 * 1.57));
      if (sg(dx, dy, 13, 28, 15 - al * 2, -44 - al * 8) < 0.8) c = dy < -38 - al * 8 ? L : D;   // la lanza
      else if (dx >= -6 && dx <= 8 && Math.abs(dy - cr) <= 1) c = dy < cr ? L : S;   // el penacho, en arco sobre el casco
      else if (sg(dx, dy, -6, -35, -9, -26) < 1.3) c = S;   // la cola del penacho por la espalda
      else if (Math.hypot(dx - 1, dy + 30) < 6) c = Math.hypot(dx - 1, dy + 30) > 5 ? S : (dx > 1 && dy > -31 && dy < -26 ? D : (dx === 3 && dy === -31 ? D : O));   // el casco y el hueco de la cara
      else if (Math.hypot(dx + 10, dy + 10) < 8) { const d = Math.hypot(dx + 10, dy + 10); c = d > 6.8 ? L : d > 5.8 ? S : (Math.abs(dx + 10) < 1 || Math.abs(dy + 10) < 1 ? L : O); }   // el escudo con su estrella
      else if (dy >= -24 && dy < -4 && Math.abs(dx) <= (dy < -20 ? 7 : 5)) c = dx > 3 ? S : (dy === -18 || dy === -12) ? S : O;   // la coraza con hombreras
      else if (sg(dx, dy, 5, -21, hx, hy) < 1.8) c = O;   // el brazo de la lanza
      else if (dy >= -4 && dy < 3 && Math.abs(dx) <= 6) c = (dx & 1) ? S : O;   // el faldón
      else if (dy >= 3 && dy < 22 && (Math.abs(dx - 3) < 1.6 || Math.abs(dx + 3) < 1.6)) c = dy > 12 ? L : O;   // las piernas y las grebas
      else if (dy === 22 && Math.abs(Math.abs(dx) - 3) <= 2) c = S;   // los pies
      if (c && bay(cx + dx, cy + dy) < g * 1.05) R.pset(cx + dx, cy + dy, c); }
    if (al > 0.6) for (let k = 0; k < 6; k++) R.pset(cx + 13 + Math.round(Math.cos(t * 8 + k) * 4), cy - 54 + Math.round(Math.sin(t * 8 + k) * 4), L); }
  // alrededor del fuego: el cantor con su lira, el niño que escucha boquiabierto y dos soldados
  const lira = A(EL.arquitectoAM, 92, 154, t, { dir: 1, habla: voz(t), sostiene: true, pal: { M: H('#7a3a2a'), m: H('#5a2a1e') } });
  { const [mx, my] = lira.mano; R.poligono([[mx - 2, my - 8], [mx + 3, my - 8], [mx + 2, my], [mx - 1, my]], H('#c8a040')); R.linea(mx, my - 7, mx, my - 1, H('#f8e8b0')); R.linea(mx + 1, my - 7, mx + 1, my - 1, H('#f8e8b0')); if (Math.floor(t * 2) % 2) nota(mx + 6, my - 10 - (t * 8) % 6, 0.3, H('#f8d890')); }
  A(EL.alejandroNinoAM, 122, 166, t, { dir: 1, sorpresa: t > ach && t < hero + 1, sonrisa: t > hero + 1, salto: t > hero && t < hero + 0.3 ? 2 : 0 });
  A(EL.soldadoAM, 200, 164, t, { dir: -1, sonrisa: t > hero });
  A(EL.soldadoAM, 222, 154, t, { dir: -1, habla: t > hero + 0.8 ? 0.4 : 0 });
  // el caballo atado al poste, a la derecha, y la marmita en su trípode
  R.rect(270, 128, 272, 158, H('#4a3020')); R.rect(268, 128, 274, 130, H('#6a4430'));
  caballo(290, 160, t, { pelo: 'tordo', come: true, dir: -1, s: 0.9 }); R.linea(271, 134, 278, 138, H('#8a6a3a'));
  R.linea(44, 166, 52, 148, H('#4a3020')); R.linea(60, 166, 52, 148, H('#4a3020')); R.linea(52, 148, 52, 156, H('#2a2026')); R.disco(52, 160, 5, H('#2a2a30')); R.rect(47, 156, 57, 157, H('#4a4a54')); for (let k = 0; k < 3; k++) { const f = (t * 0.5 + k / 3) % 1; ps(51 + Math.sin(f * 6 + k) * 2, 152 - f * 14, mez(H('#c8c8d8'), H('#3a3e5a'), f)); }
  // un gato que se calienta junto al fuego
  { const x = 140, y = 170, c = H('#2a2026'); R.rect(x - 4, y - 3, x + 3, y, c); R.disco(x + 4, y - 4, 2, c); R.pset(x + 3, y - 7, c); R.pset(x + 5, y - 7, c); R.linea(x - 4, y - 1, x - 8, y - 4 + Math.round(Math.sin(t * 2)), c); R.pset(x + 4, y - 4, H('#f0c040')); }
};

// ── 7 · la llanura: el mercader le enseña a Filipo el caballo negro ─────────────────────────────────────────────
const SOL7 = [60, 40];
const p7 = (t) => {
  const o = { encuadre: 'llanura', camara: 'general', sol: SOL7 }, g = T.pela(R, t, o), sb = g.sombra ?? { dx: 1, largo: 1.2 };
  const trying = @(llanura,32.90), black = @(llanura,34.06), sell = @(llanura,35.42);
  // el mercader entra tirando del ronzal y el caballo le sigue; se paran delante de Filipo
  const u = tramo(t, P7, trying);
  const mx = lerp(40, 172, u), cx = mx - 22;
  const sac = t > black && t < black + 0.9 ? Math.sin((t - black) * 3.5) * 0.22 : 0;
  caballo(cx, 152, t, { pelo: 'negro', anda: u > 0 && u < 1, sombra: { dx: sb.dx, largo: sb.largo * 0.8, a: 0.32 }, alza: Math.max(0, sac) });
  const ronzal = A(EL.comercianteAM, mx, 152, t, { dir: u < 1 ? 1 : -1, anda: u > 0 && u < 1, sostiene: true, dedo: t > sell && t < sell + 1.5, habla: t > sell ? voz(t) : 0 });
  { const hx = cx + 18, hy = 152 - 24 - Math.round(sac * 20); R.linea(ronzal.mano[0], ronzal.mano[1], hx, hy, H('#8a6a3a')); }
  // Filipo se acerca a mirarlo y el niño mira desde la valla
  A(EL.filipoAM, lerp(250, 214, tramo(t, trying - 0.6, trying + 0.8)), 154, t, { dir: -1, anda: t > trying - 0.6 && t < trying + 0.8, dedo: t > black, enfado: false });
  A(EL.alejandroNinoAM, 98, 150, t, { dir: 1, sorpresa: t > black, salto: t > black && t < black + 0.3 ? 2 : 0 });
  T.pelaDelante(R, t, o);
};

// ── 8 · la tribuna: nadie lo monta; el rey, harto, manda que se lo lleven ──────────────────────────────────────
const p8 = (t) => {
  R.copiar(horno('p8c', () => { rampa(0, 0, 319, 96, [H('#5a96d8'), H('#78ace0'), H('#a0c8e8'), H('#d8e6e8')]); for (let r = 12; r > 0; r -= 3) R.disco(40, 34, r + 3, mez(H('#a0c8e8'), H('#fff8d8'), 1 - r / 12)); R.disco(40, 34, 6, H('#fffce8')); }));
  pasan(t, [[100, 20, 44, 2], [240, 32, 34, 4], [10, 50, 28, 6.5]]);
  bandada(t, 160, 28, 8, 3);
  pegar(horno('p8t', () => {
    sierra(5.5, 84, 18, [H('#9ab0cc'), H('#8098bc'), H('#6a82aa')], [H('#f0f4f8'), H('#c8d4e4')], 100);
    arboleda(96, 8, [H('#7a9a5a'), H('#5a7a44'), H('#3e5a30')], 3, 4);
    prado(0, 96, 319, 120, [H('#b8c870'), H('#98ac58'), H('#7a8c44')], 8);
    tierra(0, 120, 319, 179, [H('#e8d4a8'), H('#d4bc8a'), H('#b09868')], 8);
    // la tribuna real a la izquierda: tarima de tablas, toldo púrpura a rayas y su sombra
    R.rect(6, 108, 92, 132, H('#8a6a48')); for (let x = 6; x <= 92; x += 6) R.linea(x, 108, x, 132, H('#6a4a30')); R.rect(6, 106, 92, 108, H('#a8825a'));
    for (let x = 6; x <= 92; x++) { const y0 = 72 + Math.round(Math.sin(x * 0.4) * 1); R.linea(x, y0, x, y0 + 8, Math.floor(x / 8) % 2 ? H('#6a2a7a') : H('#f0e6cc')); R.pset(x, y0 + 9 + (x % 8 < 4 ? 1 : 0), H('#c8a040')); }
    for (const x of [8, 90]) R.rect(x - 1, 80, x + 1, 108, H('#5a3a24'));
    for (let y = 81; y < 106; y++) for (let x = 8; x <= 90; x++) if (bay(x, y) < 0.3) R.pset(x, y, mez(R.pget(x, y), K, 0.4));
    // la valla del cercado, de troncos, que cruza al fondo
    for (let x = 96; x < 320; x++) { R.pset(x, 116, H('#8a6a48')); R.pset(x, 117, H('#6a4a30')); R.pset(x, 124, H('#8a6a48')); R.pset(x, 125, H('#6a4a30')); }
    for (let x = 100; x < 320; x += 22) { R.rect(x, 110, x + 2, 130, H('#7a5a3a')); R.pset(x, 110, H('#a8825a')); }
    huellas(0, 126, 319, 179, 8);
    R.rect(276, 130, 316, 140, H('#7a5a3a')); R.rect(278, 131, 314, 134, H('#5a8ab8')); R.rect(276, 130, 316, 130, H('#a8825a')); R.pset(286, 132, H('#d8ecf4')); R.pset(300, 133, H('#d8ecf4')); for (const x of [278, 312]) R.rect(x, 140, x + 2, 144, H('#5a3e24'));
    { const x = 200, y = 112; R.poligono([[x - 8, y + 2], [x + 8, y + 2], [x + 6, y + 12], [x - 6, y + 12]], H('#8a2a2a')); R.rect(x - 8, y + 2, x + 8, y + 3, H('#c8a040')); R.rect(x - 4, y - 2, x + 4, y + 2, H('#6a3a1e')); R.rect(x - 4, y - 2, x + 4, y - 2, H('#8a5a30')); }
    for (let q = 0; q < 30; q++) { const x = 100 + Math.round(hh(q, 1, 21) * 60), y = 168 + Math.round(hh(q, 2, 21) * 10); R.linea(x, y, x + 4, y - 1, H('#e8d070')); }
  }));
  // los cortesanos bajo el toldo (bustos) que se asoman
  for (let k = 0; k < 5; k++) { const x = 14 + k * 15, s = Math.sin(t * 2 + k) > 0.8; R.disco(x + 4, 95 - (s ? 1 : 0), 3, H('#e8b890')); R.rect(x + 1, 98, x + 7, 106, [H('#3a6aa8'), H('#c8a040'), H('#6a2a7a'), H('#3e5a3a'), H('#a8302a')][k]); R.rect(x + 1, 91 - (s ? 1 : 0), x + 7, 92 - (s ? 1 : 0), H('#2a1c14')); }
  const mount = @(llanura,37.94), king = @(llanura,39.28), orders = @(llanura,40.92), taken = @(llanura,41.36);
  // el caballo se encabrita; el mozo que intenta subir rebota y cae sentado en el polvo
  const enc = Math.max(0, Math.sin((t - mount + 0.2) * 3)) * tramo(t, mount - 0.3, mount) * (1 - tramo(t, taken - 0.3, taken + 0.4));
  const lev = tramo(t, taken, P9), hx = lerp(150, 206, lev);
  caballo(hx, 156, t, { pelo: 'negro', alza: enc * 0.75, anda: lev > 0 && lev < 1, sombra: { dx: 1, largo: 0.9, a: 0.3 } });
  for (let k = 0; k < 7; k++) { const f = (t * 1.4 + k / 7) % 1; if (enc > 0.2) R.disco(hx - 14 + Math.round(Math.sin(k * 2.7) * 10) + f * 6, 156 - f * 9, 2 + f * 2, mez(H('#e8d4a8'), H('#f8f0e0'), f)); }
  const sube = tramo(t, mount - 0.6, mount), cae = tramo(t, mount + 0.1, mount + 0.6);
  const gx = lerp(lerp(112, 132, sube), 96, cae), gy = 158, gs = t < mount + 0.1 ? Math.round(Math.sin(sube * Math.PI) * 8) : Math.round(Math.sin(cae * Math.PI) * 6);
  A(EL.artesanoAM, gx, gy, t, { dir: 1, salto: gs, sorpresa: t > mount, anda: sube > 0 && sube < 1 });
  if (t > mount + 0.6 && t < mount + 1.6) for (let k = 0; k < 5; k++) R.disco(gx + 7 + Math.cos(k * 1.3) * (4 + (t - mount) * 6), gy - 1 - (t - mount) * 3, 1 + (k % 2), H('#f0e0c0'));
  // el mercader sujeta el ronzal; Filipo, harto, manda que se lo lleven
  const m = A(EL.comercianteAM, lerp(186, 236, lev), 160, t, { dir: lev > 0 ? 1 : -1, sostiene: true, sorpresa: t > mount && t < orders, anda: lev > 0 && lev < 1 });
  R.linea(m.mano[0], m.mano[1], hx + 18 - Math.round(enc * 12), 156 - 25 - Math.round(enc * 14), H('#8a6a3a'));
  A(EL.filipoAM, 282, 166, t, { dir: -1, enfado: t > king, dedo: t > orders, habla: t > king ? voz(t) : 0 });
  if (t > orders && t < orders + 1.2) R.icono('X', 286, 130, H('#c8303a'), K);
};

// ── 9 · el niño, sentado en la valla, ve lo que nadie ve: el caballo tiene miedo de su sombra ───────────────────
const p9 = (t) => {
  R.copiar(horno('p9c', () => { rampa(0, 0, 319, 100, [H('#6aa0dc'), H('#88b6e4'), H('#b0d0ea'), H('#e2eae6')]); for (let r = 16; r > 0; r -= 3) R.disco(28, 58, r + 3, mez(H('#b0d0ea'), H('#fff4d0'), 1 - r / 16)); R.disco(28, 58, 8, H('#fff6d8')); R.disco(27, 57, 6, H('#fffef0')); }));
  pasan(t, [[150, 18, 50, 1.8], [300, 34, 36, 3.6], [60, 30, 26, 5.6]]);
  bandada(t, 200, 40, -6, 3);
  pegar(horno('p9t', () => {
    sierra(9.1, 92, 16, [H('#a8b8d0'), H('#90a2c2'), H('#7a8eb2')], null, 104);
    for (let x = 0; x < 320; x++) for (let y = 98; y < 112; y++) R.pset(x, y, hh(x, y, 2) > 0.85 ? H('#c8b860') : H('#d8c870'));   // campos de cereal
    for (let x = 0; x < 320; x += 7) R.linea(x, 98, x - 6, 111, H('#c0b058'));
    arboleda(100, 5, [H('#7a9a5a'), H('#5a7a44'), H('#3e5a30')], 2, 9);
    tierra(0, 112, 319, 179, [H('#f0dcb0'), H('#dcc496'), H('#b89c70')], 9);
    huellas(0, 116, 319, 179, 9);
    { const x = 250, y = 120; R.rect(x - 14, y - 10, x + 14, y - 2, H('#8a6a48')); R.rect(x - 14, y - 10, x + 14, y - 9, H('#a8825a')); for (let i = x - 12; i < x + 14; i += 5) R.pset(i, y - 6, H('#6a4a30')); R.disco(x - 9, y, 4, H('#5a3e24')); R.disco(x - 9, y, 2, H('#8a6a48')); R.disco(x + 9, y, 4, H('#5a3e24')); R.disco(x + 9, y, 2, H('#8a6a48')); R.linea(x + 14, y - 6, x + 26, y - 2, H('#6a4a30')); for (let q = 0; q < 12; q++) R.linea(x - 12 + q * 2, y - 11, x - 11 + q * 2, y - 14, H('#e8d070')); }
    R.rect(20, 168, 30, 178, H('#8a6a48')); R.rect(20, 168, 30, 169, H('#c8a070')); R.rect(22, 170, 28, 171, H('#5a8ab8')); R.linea(19, 168, 25, 162, H('#5a3e24')); R.linea(25, 162, 31, 168, H('#5a3e24'));
    // el poste grande de la valla y sus dos troncos, en primer término a la izquierda
    R.rect(54, 120, 62, 179, H('#7a5a3a')); R.rect(54, 120, 56, 179, H('#a8825a')); R.rect(60, 120, 62, 179, H('#5a3e24')); for (let y = 124; y < 179; y += 7) R.pset(58, y, H('#5a3e24'));
    R.disco(58, 120, 4, H('#8a6a48')); R.disco(58, 120, 2, H('#c8a070'));
    for (const y of [132, 154]) { for (let x = 0; x <= 112; x++) { const yy = y + Math.round(x * 0.04); R.pset(x, yy - 3, H('#c8a070')); R.rect(x, yy - 2, x, yy + 1, H('#9a7a50')); R.pset(x, yy + 2, H('#5a3e24')); if ((x * 7) % 19 === 0) R.pset(x, yy, H('#6a4a30')); } R.disco(112, y + 4, 3, H('#8a6a48')); R.disco(112, y + 4, 1, H('#c8a070')); }
  }));
  const noticed = @(llanura,44.46), cant = @(llanura,46.40), fright = @(llanura,47.84);
  // el caballo, sujeto por el mercader, recula ante su propia sombra (el sol a la espalda: la sombra le cae delante)
  const rec = Math.sin(t * 2.2) * 0.5 + 0.5, hx = 182 - Math.round(rec * 8), sp = t > fright - 1.2 ? Math.max(0, Math.sin((t - fright) * 5)) * 0.28 : 0;
  caballo(hx, 152, t, { pelo: 'negro', alza: sp, anda: true, sombra: { dx: 1, largo: 2.0, a: 0.44 } });
  // en «can't see» se marca la sombra: un trazo claro alrededor y la mirada del caballo hacia ella
  if (t > cant) { const a = tramo(t, cant, cant + 0.4); for (let x = hx + 4; x < hx + 66; x += 3) if (bay(x, 160) < a) R.pset(x, 166 + Math.round(Math.sin(x * 0.2 + t * 6)), H('#fff8e0')); if (t > cant + 0.3) for (let k = 0; k < 4; k++) R.pset(hx + 24 + k * 4, 132 + k * 7, H('#fff8e0')); }
  const m = A(EL.comercianteAM, 268, 160, t, { dir: -1, sostiene: true, enfado: true });
  R.linea(m.mano[0], m.mano[1], hx + 18, 152 - 25, H('#8a6a3a'));
  A(EL.filipoAM, 216, 124, t, { dir: -1, habla: 0.3 });
  // el niño, sentado en el tronco de arriba (el tronco le tapa las piernas), ve lo que nadie ve
  R.actor(EL.alejandroNinoAM, 70, 138, t, { dir: 1, sorpresa: t > noticed && t < cant, sonrisa: t > cant, dedo: t > cant });
  for (let x = 62; x <= 92; x++) { const yy = 132 + Math.round(x * 0.04); R.pset(x, yy - 3, H('#c8a070')); R.rect(x, yy - 2, x, yy + 1, H('#9a7a50')); R.pset(x, yy + 2, H('#5a3e24')); }
  R.rect(74, 134, 75, 141, H('#e8b890')); R.rect(80, 134, 81, 141, H('#e8b890')); R.rect(74, 141, 75, 142, H('#5a3418')); R.rect(80, 141, 81, 142, H('#5a3418'));
  if (t > cant && t < fright + 0.6) R.bocadillo(78, 110, { icono: '!' });
};

// ── 10 · GAG de la sombra: Atom se asusta de la suya y se da la vuelta hacia el sol ────────────────────────────
const p10 = (t) => {
  R.copiar(horno('p10c', () => { rampa(0, 0, 319, 110, [H('#5aa0e0'), H('#7ab4e6'), H('#a6ceec'), H('#e0ecec')]); for (let r = 18; r > 0; r -= 3) R.disco(46, 64, r + 3, mez(H('#a6ceec'), H('#fff2c8'), 1 - r / 18)); R.disco(46, 64, 8, H('#fff6d0')); R.disco(45, 63, 6, H('#fffef0')); }));
  pasan(t, [[90, 22, 48, 2.4], [250, 14, 40, 1.4], [190, 44, 26, 5]]);
  bandada(t, 120, 34, 9, 3);
  pegar(horno('p10t', () => {
    sierra(6.6, 104, 14, [H('#a6b8d2'), H('#90a4c4'), H('#7a8eb4')], null, 116);
    prado(0, 110, 319, 179, [H('#b0d470'), H('#8cb854'), H('#66923e')], 10);
    roble(262, 150, 16, [H('#86b460'), H('#5a8a40'), H('#3a6228')], 7);
    for (let x = 0; x < 200; x++) { const y = 124 + Math.round(x * 0.02); R.pset(x, y, H('#8a6a48')); R.pset(x, y + 4, H('#8a6a48')); R.pset(x, y + 5, H('#5a3e24')); if (x % 24 === 4) { R.rect(x, y - 3, x + 1, y + 9, H('#6a4a30')); R.pset(x, y - 3, H('#a8825a')); } }
    for (const [x, y, r] of [[40, 160, 4], [200, 172, 3], [150, 146, 2]]) { R.disco(x, y, r, H('#8a8478')); R.disco(x - 1, y - 1, r - 1, H('#b4ae9e')); }
    for (let q = 0; q < 40; q++) { const x = Math.round(hh(q, 1, 17) * 319), y = 120 + Math.round(hh(q, 2, 17) * 56); R.pset(x, y, [H('#e84a4a'), H('#f8f0d8'), H('#f0c840')][q % 3]); R.pset(x, y + 1, H('#4a7a30')); }
    for (let i = -20; i <= 20; i++) { osc(262 + i * 1.2 + 14, 152 + Math.abs(i) * 0.1, 0.28); osc(262 + i * 1.2 + 14, 153, 0.22); }
  }));
  const sh = @(llanura,48.94), turns = @(llanura,50.34);
  // Atom (al doble) va paseando; en «shadow» ve la suya, da un salto y huye; en «turns» se vuelve hacia el sol
  const anda = lin(t, P10, sh), huye = lin(t, sh + 0.25, turns - 0.1), x = 96 + anda * 40 + huye * 50, sue = 170, salto = t > sh && t < sh + 0.4 ? Math.round(Math.sin((t - sh) / 0.4 * Math.PI) * 16) : 0, dir = t > turns ? -1 : 1;
  // la sombra larga (el sol bajo a la izquierda): dos piernas, el cuerpo redondo y las órbitas, tumbada hacia la derecha
  const L = 64, sy = sue + 1, Y = (i) => sy - Math.round(i * 0.16);
  for (let i = 0; i < L; i++) for (const d of [-4, 3]) for (let w = 0; w < 3; w++) osc(x + d + w + i, Y(i) + (w === 1 ? 0 : 0), 0.58);
  { const bx = x + L + 10, by = Y(L) - 3; for (let j = -8; j <= 8; j++) for (let i = -13; i <= 13; i++) if ((i * i) / 169 + (j * j) / 64 <= 1) osc(bx + i, by + j, 0.6);
    for (let i = -26; i <= 26; i++) for (const k of [0, 2]) { const yy = by + Math.round(Math.sin(i * 0.22 + t * 6 + k) * 5); osc(bx + i, yy, 0.42); osc(bx + i, yy + 1, 0.42); } }
  T.AT.atom(R, x, sue - salto, t, { s: 2, pose: t > sh && t < turns ? 'brazos' : 'camina', dir, cara: t > turns + 0.4 ? 'sonrisa' : t > sh ? 'sorpresa' : 'normal' });
  if (t > sh && t < turns) R.bocadillo(Math.round(x), 112 - salto, { icono: '!' });
  if (t > turns + 0.4) { const f = (t - turns - 0.4) % 1.2; nota(x - 22, 120 - f * 12, f / 1.2, H('#3a5a8a')); }
  // una mariposa que revolotea y la abeja de las flores
  { const bx = 60 + Math.sin(t * 0.9) * 30, by = 132 + Math.sin(t * 2.3) * 8, a = Math.floor(t * 10) % 2; R.pset(bx, by, H('#2a2430')); R.rect(bx - 2, by - 1 - a, bx - 1, by, H('#f0a030')); R.rect(bx + 1, by - 1 - a, bx + 2, by, H('#f0a030')); }
  matas(t, 20, 179, 12, [H('#66923e'), H('#b0d470')], 4); matas(t, 300, 179, 12, [H('#66923e'), H('#b0d470')], 5);
};

// ── 11 · a ras de hierba: el niño gira el caballo hacia el sol, la sombra queda detrás y sube ───────────────────
const SOL11 = [60, 50];
const p11 = (t) => {
  const o = { encuadre: 'llanura', camara: 'cerca', sol: SOL11 }, g = T.pela(R, t, o), sb = g.sombra ?? { dx: 1, largo: 1.2 };
  const behind = @(llanura,52.96), climbs = @(llanura,54.74);
  // el giro: el niño lleva la cabeza del caballo de la derecha a la izquierda, de cara al sol
  const gi = tramo(t, P11 + 0.1, behind - 0.15), sx = Math.cos(gi * Math.PI), hx = 168;
  const sube = tramo(t, climbs - 0.15, climbs + 0.5), monta = t > climbs + 0.5;
  caballo(hx, 156, t, { pelo: 'negro', sx, sombra: { dx: sb.dx, largo: sb.largo * 1.3, a: 0.46 }, come: t > behind + 0.4 && t < climbs - 0.4, jinete: monta ? { def: EL.alejandroNinoAM, o: { sonrisa: true, brazos: t > climbs + 1.2 && t < climbs + 2.2 } } : null });
  if (!monta) {
    const bx = lerp(lerp(196, 134, gi), 160, sube), bs = 158 - Math.round(sube * 18) - Math.round(Math.sin(sube * Math.PI) * 10);
    A(EL.alejandroNinoAM, bx, bs, t, { dir: gi < 0.5 ? -1 : 1, anda: gi > 0 && gi < 1, sostiene: gi < 1 && sube === 0, sinSombra: sube > 0.1, sonrisa: t > behind });
    if (sube > 0.1) sombraPie(bx + 7, 158, 5, 0.3);
  }
  // en «behind» la sombra queda detrás: un destello en su borde
  if (t > behind - 0.1 && t < behind + 0.6) for (let k = 0; k < 6; k++) R.pset(hx + 30 + k * 6, 164 + (k % 2), H('#fff8e0'));
  // Filipo (delante, a la izquierda) se queda de piedra; el mercader, detrás, abre la boca
  A(EL.filipoAM, 60, 172, t, { dir: 1, sorpresa: t > climbs, brazos: t > climbs + 0.8, dedo: t < climbs && t > P11 + 0.8 });
  A(EL.comercianteAM, 246, 150, t, { dir: -1, sorpresa: t > climbs });
  T.pelaDelante(R, t, o);
};

// ── 12 · el niño galopa en Bucéfalo hacia el sol de la tarde: desde ese día, inseparables ──────────────────────
const p12 = (t) => {
  R.copiar(horno('p12c', () => { rampa(0, 0, 319, 104, [H('#5a7ac0'), H('#647ec2'), H('#6e84c4'), H('#7a8ac6'), H('#8a90c8'), H('#b094aa'), H('#d89a8a'), H('#f0b878'), H('#f8dca0')]); for (let r = 20; r > 0; r -= 3) R.disco(70, 80, r + 3, mez(H('#f0b878'), H('#fff0c0'), 1 - r / 20)); R.disco(70, 80, 10, H('#fff2c0')); R.disco(69, 79, 7, H('#fffce8')); }));
  pasan(t, [[30, 52, 60, 1.6], [200, 62, 50, 2.6], [120, 74, 34, 4.4]], NUBT);
  bandada(t, 260, 64, -10, 4, H('#4a2a3a'));
  pegar(horno('p12t', () => {
    sierra(3.7, 94, 18, [H('#9a88b0'), H('#84749e'), H('#6e608a')], null, 108);
    // el río con su reflejo del sol y los álamos
    for (let x = 0; x < 320; x++) for (let y = 104; y < 112; y++) { const w = Math.sin(x * 0.3 + y) > 0.6; R.pset(x, y, Math.abs(x - 70) < 14 && w ? H('#fff0c0') : y < 106 ? H('#c8a8a8') : H('#8a7a9a')); }
    for (let k = 0; k < 9; k++) { const x = 150 + k * 18 + Math.round(hh(k, 2, 4) * 8), al = 20 + Math.round(hh(k, 1, 4) * 12), w = 3 + (k % 2);
      for (let j = 0; j < al; j++) { const ww = Math.round(Math.sin((j / al) * Math.PI) ** 0.6 * w); for (let i = -ww; i <= ww; i++) R.pset(x + i, 104 - j, i > ww - 2 ? H('#3e4a2a') : i < -ww + 1 ? H('#a8a05a') : hh(x + i, j, 5) > 0.7 ? H('#7a7a44') : H('#5a6a3a')); } R.rect(x, 104, x, 108, H('#4a3a2a')); }
    prado(0, 112, 319, 179, [H('#e0c878'), H('#c8a85a'), H('#9a7e44')], 12, [H('#e86a4a'), H('#f8e8c0')]);
    for (let x = 0; x < 320; x++) { const y = 140 + Math.round(Math.sin(x * 0.02) * 3); for (let k = -3; k <= 3; k++) R.pset(x, y + k, hh(x, k, 1) > 0.7 ? H('#d8bc84') : H('#e8d098')); }   // el camino
    for (let y = 116; y < 136; y += 4) for (let x = 0; x < 320; x += 2) if (hh(x, y, 3) > 0.4) R.pset(x, y, H('#b89a50'));   // los rastrojos en hileras
    // las gavillas y los almiares, con su sombra hacia la derecha
    for (const [x, y, r] of [[30, 128, 9], [236, 122, 7], [290, 132, 10], [196, 160, 6]]) { for (let i = 0; i < r * 3; i++) osc(x + i, y + 1, 0.3); for (let j = 0; j <= r * 1.4; j++) { const w = Math.round(Math.sqrt(1 - (j / (r * 1.45)) ** 2) * r); for (let i = -w; i <= w; i++) R.pset(x + i, y - j, i > w * 0.4 ? H('#a88440') : (i + j) % 3 === 0 ? H('#f0d890') : H('#d8b860')); } R.linea(x - r + 1, y - Math.round(r * 0.7), x + r - 1, y - Math.round(r * 0.7), H('#8a6a30')); }
  }));
  const named = @(llanura,57.76), dayon = @(llanura,59.38), apart = @(llanura,60.36);
  // galopa de derecha a izquierda, hacia el sol; en «day on» se alza de alegría; en «never apart» el niño le acaricia el cuello
  const u = lin(t, P12, dayon - 0.2), x = lerp(320, 150, ease(u)), al = Math.max(0, Math.sin((t - dayon + 0.2) * 2.6)) * tramo(t, dayon - 0.3, dayon) * (1 - tramo(t, apart - 0.2, apart + 0.2));
  for (let k = 0; k < 8; k++) { const f = (t * 1.6 + k / 8) % 1; if (u < 1) R.disco(x + 26 + f * 30, 142 - f * 8 + (k % 3), 2 + f * 3, mez(H('#e8d098'), H('#f8ecd0'), f)); }
  caballo(x, 142, t, { pelo: 'negro', sx: -1, galopa: u < 1, alza: al * 0.55, sombra: { dx: 1, largo: 1.6, a: 0.35 }, jinete: { def: EL.alejandroNinoAM, o: { sonrisa: true, dedo: t > apart, brazos: al > 0.3 } } });
  if (t > apart + 0.2) { const f = ((t - apart) * 0.8) % 1; R.icono('corazon', Math.round(x) - 14, Math.round(104 - f * 10), H('#e84a5a'), K); }
  // las ovejas del rastrojo, que se apartan, y el pastor que saluda
  for (const [x0, y, k] of [[96, 124, 0], [110, 127, 1], [84, 129, 2], [122, 123, 3]]) { const x = x0 + Math.round(Math.sin(t * 0.6 + k) * 3), p = Math.floor(t * 2 + k) % 3 === 0 ? 1 : 0; R.rect(x - 3, y - 4, x + 3, y - 1, H('#f0ece0')); R.rect(x - 3, y - 4, x + 3, y - 4, H('#ffffff')); R.rect(x + 3, y - 4 + p, x + 5, y - 2 + p, H('#3a3030')); R.pset(x - 2, y, H('#3a3030')); R.pset(x + 2, y, H('#3a3030')); osc(x, y + 1, 0.3); osc(x + 1, y + 1, 0.3); }
  A(EL.artesanoAM, 60, 132, t, { dir: 1, dedo: t > named, pal: { A: H('#b8a070'), C: H('#b8a070') } });
  matas(t, 12, 179, 14, [H('#9a7e44'), H('#e0c878')], 6); matas(t, 306, 179, 13, [H('#9a7e44'), H('#e0c878')], 7);
};

// ── 13 · LA PAUSA: el galope congelado en gris; Atom entra y señala al niño: «lo hizo bien» ───────────────────
const congelado = () => horno('cong', () => p12(P13 - 0.04));
const p13 = (t) => {
  R.copiar(congelado()); T.AT.pausa(R, tramo(t, P13, P13 + 0.3), true);
  const notice = @(fijate,61.70), right = @(fijate,63.36);
  const an = tramo(t, P13 + 0.1, P13 + 1.2), x = lerp(350, 252, an);
  // el niño vuelve a color dentro de su anillo en «got it right», con la marca de bien
  if (t > right - 0.2) { const r = tramo(t, right - 0.2, right + 0.3); T.AT.anillo(R, 156, 110, 30, 34, t, r); }
  if (t > right) { const s = Math.round(lerp(1, 3, tramo(t, right, right + 0.3))); for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) if (R.ICONOS.bien[j][i] === '#') R.rect(196 + i * s, 70 + j * s, 196 + i * s + s - 1, 70 + j * s + s - 1, H('#5ad85a')); }
  T.AT.atom(R, x, 176, t, { s: 2, dir: -1, pose: an < 1 ? 'camina' : t > notice + 0.3 ? 'senala' : 'quieto', cara: t > right ? 'guino' : 'normal', habla: voz(t) });
};

// ── 14 · la pizarra: el ojo a un lado de la cabeza y el campo de visión casi entero ───────────────────────────
const p14 = (t) => {
  R.copiar(horno('p14', () => {
    // la pared de ladrillo del estudio y la pizarra grande con su marco de roble y la repisa
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const f = Math.floor(y / 7), off = f % 2 ? 9 : 0, jx = (x + off) % 18, jy = y % 7; const q = hh(Math.floor((x + off) / 18), f, 3); R.pset(x, y, jy === 6 || jx === 17 ? H('#5a3a2e') : q > 0.75 ? H('#9a5a44') : q < 0.2 ? H('#7a4434') : H('#8a4e3a')); }
    R.rect(14, 22, 262, 154, H('#5a3a1e')); R.rect(16, 24, 260, 152, H('#8a5a30')); R.rect(16, 24, 260, 25, H('#a87a48'));
    for (let y = 28; y <= 148; y++) for (let x = 20; x <= 256; x++) { const r = hh(x >> 1, y >> 1, 5); R.pset(x, y, r > 0.94 ? H('#3e6a54') : r < 0.05 ? H('#24483a') : H('#2e5844')); }
    for (let k = 0; k < 7; k++) { const cx = 40 + Math.round(hh(k, 1, 6) * 200), cy = 40 + Math.round(hh(k, 2, 6) * 100); for (let i = -14; i <= 14; i++) for (let j = -3; j <= 3; j++) if (bay(cx + i, cy + j) < 0.22) R.pset(cx + i, cy + j + Math.round(i * 0.1), H('#4e7a66')); }
    R.rect(12, 154, 264, 160, H('#6a4428')); R.rect(12, 154, 264, 155, H('#9a6a40'));
    R.rect(40, 151, 52, 153, H('#f4f0e6')); R.rect(60, 151, 66, 153, H('#f0d860')); R.rect(220, 148, 240, 153, H('#4a3a5a')); R.rect(220, 148, 240, 149, H('#c8c0b0'));
    // la mesa de abajo con un libro y la lámpara
    R.rect(0, 166, 319, 179, H('#5a3a22')); R.rect(0, 166, 319, 167, H('#7a5232')); for (let x = 0; x < 320; x += 37) R.linea(x, 168, x + 20, 179, H('#4a2e1a'));
  }));
  const eyes = @(fijate,66.48), sides = @(fijate,67.08), sees = @(fijate,68.48), around = @(fijate,70.12);
  R.recorte([20, 28, 256, 148]);
  const W = H('#f4f2ea'), Y = H('#f0d860');
  // la cabeza del caballo de perfil, que se dibuja trazo a trazo
  const traza = (pts, u, col) => { const n = pts.length - 1, m = u * n; for (let k = 0; k < Math.min(n, Math.ceil(m)); k++) { const f = Math.min(1, m - k), [x0, y0] = pts[k], [x1, y1] = pts[k + 1]; R.linea(x0, y0, Math.round(x0 + (x1 - x0) * f), Math.round(y0 + (y1 - y0) * f), col); } };
  const cab = [[44, 132], [50, 100], [62, 70], [76, 52], [84, 42], [88, 36], [92, 44], [104, 56], [122, 74], [132, 92], [130, 104], [118, 108], [100, 104], [86, 112], [80, 136]];
  traza(cab, tramo(t, P14 + 0.1, eyes), W); traza([[84, 42], [80, 30], [88, 36]], tramo(t, eyes - 0.5, eyes), W);
  traza([[58, 76], [52, 100], [46, 128]], tramo(t, P14 + 0.6, eyes), W);
  // el ojo, a un lado de la cabeza, en «eyes»
  if (t > eyes) { const r = Math.round(lerp(1, 5, tramo(t, eyes, eyes + 0.3))); R.disco(100, 66, r + 1, W); R.disco(100, 66, r, H('#2e5844')); R.disco(101, 66, Math.max(1, r - 2), Y); R.pset(99, 64, W); }
  // a la derecha: la cabeza vista desde arriba, con los dos ojos a los lados, y el abanico de lo que ve (casi todo)
  const cx = 196, cy = 92;
  if (t > sides - 0.2) { const u = tramo(t, sides - 0.2, sides + 0.4); traza([[cx, cy - 22], [cx - 7, cy - 14], [cx - 9, cy], [cx - 7, cy + 14], [cx, cy + 20], [cx + 7, cy + 14], [cx + 9, cy], [cx + 7, cy - 14], [cx, cy - 22]], u, W);
    if (u >= 1) { R.disco(cx - 9, cy - 4, 2, Y); R.disco(cx + 9, cy - 4, 2, Y); } }
  if (t > sees) { const u = tramo(t, sees, around + 0.4), a0 = -Math.PI / 2;
    for (let k = 0; k <= 72; k++) { const a = a0 + (k / 72) * Math.PI * 2 * 0.92 * u - Math.PI * 0.92 * u; for (let r = 14; r < 52; r += 3) if ((k + r) % 2 === 0) R.pset(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r * 0.9 - 2), Y); }
    if (u > 0.95) { R.icono('X', cx - 3, cy + 30, H('#e85a5a'), H('#2e5844')); } }
  R.recorte(null);
  // Atom, al doble, junto a la pizarra, señala lo que dibuja
  T.AT.atom(R, 286, 166, t, { s: 2, dir: -1, pose: t > sees ? 'senala' : 'sostiene', cara: t > around ? 'sorpresa' : 'normal', habla: voz(t) });
};

// ── 15 · la cuadra: de la sombra a la luz, el caballo duda en la puerta ───────────────────────────────────────
const p15 = (t) => {
  const judge = @(fijate,72.02), far = @(fijate,72.58), adjust = @(fijate,74.98), light = @(fijate,76.24);
  R.copiar(horno('p15', () => {
    // fuera, el patio al sol: cielo, tapia encalada, un olivo y el abrevadero
    rampa(0, 0, 319, 90, [H('#78b0e4'), H('#a0c8ec'), H('#d8e8f0')]);
    R.rect(0, 84, 319, 118, H('#f2ead8')); for (let x = 0; x < 320; x += 4) R.pset(x, 84, H('#c8b898')); for (let y = 88; y < 118; y += 6) for (let x = (y % 12) * 2; x < 320; x += 24) R.rect(x, y, x + 10, y, H('#e0d6c0'));
    for (let x = 146; x < 320; x++) { R.pset(x, 82, H('#a84a2e')); R.pset(x, 83, H('#6e2e1c')); if (x % 5 === 0) R.pset(x, 81, H('#c86a4a')); }
    // la casa del otro lado del patio, con su puerta, su ventanuco y la teja
    R.rect(262, 50, 319, 84, H('#ece2cc')); R.rect(262, 50, 264, 84, H('#c8bc9a')); R.poligono([[256, 52], [290, 36], [324, 52]], H('#a84a2e')); for (let x = 258; x < 322; x += 4) R.linea(x, 52, x + (290 - x) * 0.4, 52 - (x < 290 ? (x - 256) : (324 - x)) * 0.4, H('#8a3a22'));
    R.rect(284, 62, 298, 84, H('#6a4430')); R.rect(286, 64, 296, 84, H('#4a2e1e')); R.rect(304, 60, 312, 68, H('#3a2a20')); R.rect(304, 64, 312, 64, H('#8a6a48'));
    roble(222, 96, 12, [H('#9ab878'), H('#6a8a58'), H('#4a6a40')], 3, [H('#7a6a50'), H('#5a4a38')]);
    tierra(0, 118, 319, 179, [H('#fbecc4'), H('#ecd8a8'), H('#d0b884')], 15);
    huellas(146, 120, 319, 179, 15, H('#c0a070'), H('#8aa04a'));
    // las balas de paja junto a la tapia y el carro con la horca
    for (const [x, y] of [[160, 120], [176, 120], [168, 112]]) { R.rect(x, y - 7, x + 14, y, H('#e0c060')); R.rect(x, y - 7, x + 14, y - 7, H('#f8e090')); R.rect(x + 12, y - 7, x + 14, y, H('#b89838')); R.linea(x + 4, y - 7, x + 4, y, H('#a88830')); R.linea(x + 10, y - 7, x + 10, y, H('#a88830')); }
    R.rect(250, 132, 300, 146, H('#9a9488')); R.rect(252, 134, 298, 138, H('#5a8ab8')); R.rect(250, 132, 300, 133, H('#c8c2b4'));
    // dentro, la cuadra en penumbra: la pared de tablas, las vigas, el pesebre con heno y el farol (a la izquierda)
    for (let y = 0; y < 180; y++) for (let x = 0; x < 138; x++) { const j = Math.floor(x / 11), jx = x % 11, g = Math.sin(y * 0.07 + j * 2.3 + jx * 0.7); R.pset(x, y, jx === 0 ? H('#1e140e') : g > 0.85 ? H('#4a3220') : H('#3a2618')); }
    for (let y = 150; y < 180; y++) for (let x = 0; x < 138; x++) R.pset(x, y, hh(x, y, 3) > 0.7 ? H('#6a5430') : H('#4a3a22'));
    for (let q = 0; q < 60; q++) { const x = Math.round(hh(q, 1, 19) * 130), y = 152 + Math.round(hh(q, 2, 19) * 26); R.linea(x, y, x + 3, y - 1, H('#a8904a')); }
    R.rect(0, 0, 138, 10, H('#2a1a10')); R.rect(0, 10, 138, 12, H('#140c08'));
    R.rect(10, 112, 60, 132, H('#5a3e24')); R.rect(10, 112, 60, 114, H('#7a5434')); for (let q = 0; q < 40; q++) R.pset(12 + Math.round(hh(q, 3, 2) * 46), 106 + Math.round(hh(q, 4, 2) * 7), H('#c8b060'));
    // el marco de la puerta, grueso
    R.rect(130, 0, 146, 179, H('#4a3020')); R.rect(130, 0, 132, 179, H('#6a4630')); R.rect(144, 0, 146, 179, H('#2a1a10'));
    R.rect(130, 0, 319, 6, H('#4a3020')); R.rect(130, 6, 319, 7, H('#2a1a10'));
  }));
  // nubes que pasan sobre la tapia y las gallinas que picotean en el patio
  R.recorte([147, 8, 319, 80]); pasan(t, [[160, 20, 40, 3], [300, 34, 30, 5], [230, 12, 50, 2]]); R.recorte(null);
  for (const [x0, k, c] of [[196, 0, H('#f4f0e6')], [214, 1.4, H('#c8703a')], [232, 2.6, H('#f4f0e6')]]) { const x = x0 + Math.round(Math.sin(t * 0.5 + k) * 8), p = Math.floor(t * 4 + k) % 5 === 0 ? 2 : 0, d = Math.cos(t * 0.5 + k) > 0 ? 1 : -1;
    R.rect(x - 3, 150, x + 2, 154, c); R.rect(x + 2 * d, 148 + p, x + 3 * d, 150 + p, c); R.pset(x + 4 * d, 149 + p, H('#e0a030')); R.pset(x + 2 * d, 147 + p, H('#d8303a')); R.pset(x - 1, 155, H('#e0a030')); R.pset(x + 1, 155, H('#e0a030')); osc(x, 156, 0.3); osc(x - 1, 156, 0.3); }
  // el farol de dentro que tiembla y el polvo en el rayo de sol que entra
  R.rect(88, 40, 89, 52, H('#2a1a10')); R.rect(84, 52, 94, 64, H('#6a5030')); R.rect(86, 54, 92, 62, H('#f8d070')); llama(89, 61, t, 0.8); luz(89, 58, 40, 30, H('#f8c060'), 0.2);
  for (let k = 0; k < 10; k++) { const f = (t * 0.15 + k / 10) % 1; R.pset(150 + Math.round(hh(k, 1, 4) * 60 + f * 8), 40 + Math.round(f * 110), H('#fff8e0')); }
  // el palo atravesado en la puerta del que el caballo no sabe la distancia («?»)
  R.linea(168, 166, 214, 170, H('#7a5a3a')); R.linea(168, 167, 214, 171, H('#5a3e24')); sombraPie(190, 170, 20, 0.25);
  // el caballo: asoma de la penumbra, duda, estira el cuello hacia el palo; en «adjust… light» parpadea con el sol y recula
  const sal = tramo(t, P15, judge - 0.2), rec = tramo(t, adjust, light), hx = lerp(70, 150, sal) - rec * 18;
  caballo(hx, 168, t, { pelo: 'alazan', anda: (sal > 0 && sal < 1) || (rec > 0 && rec < 1), come: t > judge && t < adjust - 0.2, dir: 1 });
  if (t > far && t < adjust) { for (let x = hx + 24; x < 186; x += 3) R.pset(x, 146 + Math.round((x - hx - 24) * (22 / Math.max(1, 186 - hx - 24))), H('#fff8e0')); R.bocadillo(196, 140, { icono: '?' }); }
  // el deslumbramiento en la puerta: un velo blanco que va y viene
  if (t > adjust - 0.2) { const g = Math.sin(tramo(t, adjust - 0.2, light + 0.8) * Math.PI); for (let y = 8; y < 180; y++) for (let x = 147; x < 320; x++) if (bay(x, y) < g * 0.75) R.pset(x, y, mez(R.pget(x, y), H('#fffbe8'), 0.8));
    if (g > 0.3) for (let k = 0; k < 8; k++) { const a = k * 0.785 + t, r = 10 + g * 8; R.linea(hx + 20, 140, hx + 20 + Math.round(Math.cos(a) * r), 140 + Math.round(Math.sin(a) * r), H('#fff4c0')); } }
  // el mozo, fuera al sol, le ofrece la mano con paciencia
  const m = A(EL.artesanoAM, 252, 172, t, { dir: -1, sostiene: true, sonrisa: true });
  R.disco(m.mano[0], m.mano[1] - 1, 2, H('#c8303a')); R.pset(m.mano[0], m.mano[1] - 4, H('#4a7a30'));
};

// ── 16 · la estepa: la manada huye al ver al lobo ─────────────────────────────────────────────────────────────
const p16 = (t) => {
  R.copiar(horno('p16c', () => { rampa(0, 0, 319, 94, [H('#6a88b0'), H('#86a2c4'), H('#a8bed6'), H('#ccd8e2')]); }));
  pasan(t, [[0, 18, 70, 1.4], [180, 10, 60, 2.2], [100, 40, 40, 4.2], [280, 50, 30, 6]]);
  bandada(t, 220, 30, 5, 3);
  pegar(horno('p16t', () => {
    sierra(8.8, 76, 26, [H('#a4b0c4'), H('#8c9ab2'), H('#7684a0')], [H('#f4f6fa'), H('#d0d8e6')], 96);
    sierra(2.9, 96, 10, [H('#8a9a7a'), H('#72846a'), H('#5e7058')], null, 104);
    prado(0, 100, 319, 179, [H('#b4c088'), H('#98a670'), H('#7a8a58')], 16, [H('#e8e0c8'), H('#c8a8d8')]);
    for (let q = 0; q < 6; q++) { const x = 30 + Math.round(hh(q, 1, 3) * 260), y = 112 + Math.round(hh(q, 2, 3) * 20); R.disco(x, y, 3, H('#9a9488')); R.disco(x - 1, y - 1, 2, H('#c0baae')); }
    huellas(0, 104, 319, 179, 16, H('#7a7a5a'), H('#6a7a48'));
    roble(286, 118, 10, [H('#9aac70'), H('#728a54'), H('#52683e')], 9); roble(18, 112, 7, [H('#9aac70'), H('#728a54'), H('#52683e')], 4);
    // un arroyo que serpentea por la estepa
    for (let y = 104; y < 180; y++) { const x = 70 + Math.round(Math.sin(y * 0.08) * 14) + Math.round((y - 104) * 0.9), w = 1 + Math.round((y - 104) / 26); for (let i = -w; i <= w; i++) R.pset(x + i, y, (y + i * 3) % 9 === 0 ? H('#e0f0f4') : H('#7aa0b8')); R.pset(x - w - 1, y, H('#5a6a48')); }
  }));
  const wild = @(fijate,79.66), away = @(fijate,80.48);
  // el lobo asoma entre la hierba alta, a la izquierda
  const lo = tramo(t, wild - 0.5, wild + 0.3), lx = lerp(-24, 34, lo), ly = 166;
  { const c = H('#4a4a54'), cL = H('#7a7a86'), cS = H('#2e2e36'); sombraPie(lx, ly, 13, 0.35);
    for (let j = -14; j <= 0; j++) for (let i = -14; i <= 12; i++) { const cu = ((i + 1) / 12) ** 2 + ((j + 8) / 5.5) ** 2 <= 1, pa = (j > -5 && (Math.abs(i + 9) < 1.2 || Math.abs(i + 5) < 1.2 || Math.abs(i - 5) < 1.2 || Math.abs(i - 9) < 1.2)); if (cu || pa) R.pset(lx + i, ly + j, j < -11 ? cL : j > -5 && cu ? cS : c); }
    R.disco(lx + 14, ly - 12, 5, c); R.poligono([[lx + 16, ly - 14], [lx + 24, ly - 10], [lx + 17, ly - 8]], c); R.poligono([[lx + 11, ly - 15], [lx + 13, ly - 21], [lx + 15, ly - 15]], c); R.poligono([[lx + 15, ly - 15], [lx + 18, ly - 20], [lx + 18, ly - 14]], cS);
    R.pset(lx + 16, ly - 13, H('#f0d040')); R.pset(lx + 17, ly - 13, H('#f0d040')); R.pset(lx + 24, ly - 10, K); R.linea(lx + 18, ly - 8, lx + 22, ly - 9, H('#e8e8e8'));
    for (let k = 0; k < 6; k++) R.linea(lx - 12 - k * 0.6, ly - 9 + k, lx - 20 - k, ly - 13 + k * 0.6 + Math.round(Math.sin(t * 4) * 1), c); }
  for (let q = 0; q < 12; q++) matas(t, 2 + q * 5, 172, 14 + (q % 3) * 2, [H('#7a8a58'), H('#b4c088')], q);
  // la manada: pasta y, en «running away», sale al galope hacia la derecha
  const hu = lin(t, away - 0.3, P17 + 0.3);
  const M = [[120, 130, 'tordo', 0.7], [160, 126, 'bayo', 0.62], [196, 134, 'castano', 0.78], [148, 150, 'alazan', 0.9], [204, 156, 'blanco', 0.95], [244, 142, 'bayo', 0.82], [100, 160, 'negro', 1]];
  M.sort((a, b) => a[1] - b[1]);
  for (const [x0, y, pelo, s] of M) { const k = x0 * 0.01; caballo(x0 + hu * 240 * (0.8 + k * 0.3), y, t + x0, { pelo, s, come: hu === 0 && Math.sin(t + x0) > -0.4, galopa: hu > 0, dir: hu > 0 || x0 % 3 ? 1 : -1 }); if (hu > 0) for (let d = 0; d < 3; d++) R.disco(x0 + hu * 240 * (0.8 + k * 0.3) - 20 * s - d * 6, y - 2 - d, 2 + d, mez(H('#c8c4a8'), H('#e8e4d4'), d / 3)); }
  if (t > wild && t < away + 0.6) R.bocadillo(230, 112, { icono: '!' });
};

// ── 17 · el prado: la sombra del halcón llega a las patas, se vuelve un lobo y el caballo se encabrita ─────────
const p17 = (t) => {
  R.copiar(horno('p17c', () => { rampa(0, 0, 319, 86, [H('#3e84d0'), H('#5c9cdc'), H('#8cbce6'), H('#c4dcec')]); for (let r = 12; r > 0; r -= 3) R.disco(236, 40, r + 3, mez(H('#8cbce6'), H('#fff8d8'), 1 - r / 12)); R.disco(236, 40, 6, H('#fffcea')); }));
  pasan(t, [[20, 30, 50, 2], [170, 18, 40, 3.2], [100, 56, 30, 5.4]]);
  pegar(horno('p17t', () => {
    sierra(1.9, 80, 12, [H('#a0b4cc'), H('#8aa0bc'), H('#7690b0')], null, 90);
    arboleda(86, 7, [H('#86a860'), H('#628a48'), H('#466a34')], 3, 5);
    prado(0, 86, 319, 179, [H('#a8d070'), H('#84b450'), H('#5e8e38')], 17);
    huellas(0, 92, 319, 179, 17, H('#4e7a30'), H('#4e7a30'));
    for (const [x, y, r] of [[48, 120, 5], [262, 112, 4], [290, 150, 6]]) { R.disco(x, y, r, H('#8a8478')); R.disco(x - 1, y - 1, r - 1, H('#b4ae9e')); R.pset(x - r + 2, y - 2, H('#6a9a48')); for (let i = 0; i < r * 2; i++) osc(x + i, y + r - 1, 0.3); }
    roble(24, 104, 13, [H('#7aa858'), H('#4e7a3a'), H('#2e5226')], 3);
  }));
  const moving = @(fijate,82.34), feet = @(fijate,83.34), pred = @(fijate,84.32);
  // el halcón que planea en círculos y su sombra que cruza el prado hasta las patas
  { const a = t * 0.9; halcon(150 + Math.cos(a) * 60, 34 + Math.sin(a) * 10, t); }
  const su = lin(t, P17, feet), sx = lerp(8, 150, su), sy = 156;
  const lobo = tramo(t, feet - 0.1, feet + 0.5) * (1 - tramo(t, P18 - 0.7, P18 - 0.1));
  if (lobo < 0.5) for (let j = -3; j <= 3; j++) for (let i = -16; i <= 16; i++) if (Math.abs(j) < 3 - Math.abs(i) / 9 || (Math.abs(i) < 3 && Math.abs(j) < 3)) osc(sx + i, sy + j + Math.round(Math.abs(i) * 0.15), 0.55);
  // en «at its feet» la mancha oscura se levanta en forma de lobo, con los ojos que brillan
  if (lobo > 0) { const lx = 128, ly = 162, c = H('#141018');
    for (let j = -22; j <= 0; j++) for (let i = -22; i <= 24; i++) { const cu = ((i + 2) / 18) ** 2 + ((j + 12) / 7) ** 2 <= 1, ca = Math.hypot(i - 18, j + 18) < 6, ho = i > 18 && i < 28 && j > -18 && j < -12 - (i - 18) * 0.2, or = (i > 13 && i < 17 && j < -21 + (i - 13) * 0, j > -27), pa = j > -7 && (Math.abs(i + 14) < 1.6 || Math.abs(i + 8) < 1.6 || Math.abs(i - 6) < 1.6 || Math.abs(i - 12) < 1.6), co = i < -18 && Math.abs(j + 14 + (i + 18) * 0.5) < 1.6;
      if ((cu || ca || ho || pa || co) && (lobo > 0.95 || bay(lx + i, ly + j) < lobo)) osc(lx + i, ly + j, 0.84, c); }
    for (const [i, j] of [[13, -26], [14, -25], [16, -27], [17, -26]]) if (lobo > 0.5) osc(lx + i, ly + j, 0.84, c);
    if (lobo > 0.6) { R.pset(lx + 20, ly - 19, H('#f8d040')); R.pset(lx + 21, ly - 19, H('#f8d040')); R.pset(lx + 16, ly - 19, H('#f8d040')); } }
  // el caballo pasta; en «at its feet» levanta la cabeza, en «predator» se encabrita y recula
  const esp = Math.max(0, Math.sin((t - pred + 0.15) * 3.4)) * tramo(t, pred - 0.3, pred) * (1 - tramo(t, P18 - 0.6, P18));
  const cx = 184 + tramo(t, pred, pred + 0.8) * 30;
  caballo(cx, 160, t, { pelo: 'bayo', come: t < feet, alza: esp * 0.65, anda: t > pred && t < pred + 0.8, sombra: { dx: -1, largo: 0.35, a: 0.3, alto: 0.12 } });
  if (t > feet && t < P18) R.bocadillo(Math.round(cx) + 18, 116, { icono: '!' });
  // las flores y la hierba alta de delante
  for (let q = 0; q < 26; q++) { const x = q * 13 + Math.round(hh(q, 1, 5) * 8), al = 10 + Math.round(hh(q, 2, 5) * 12); matas(t, x, 180, al, [H('#5e8e38'), H('#a8d070')], q); if (q % 3 === 0) { const sw = Math.round(Math.sin(t * 2 + q)); R.disco(x + sw, 180 - al - 2, 2, [H('#e84a4a'), H('#f8f0d8'), H('#f0c840')][q % 3]); R.pset(x + sw, 180 - al - 2, H('#f0d040')); } }
};

// ── 18 · la mesa del estudio: la lámpara pasa delante del caballito y la sombra desaparece ─────────────────────
const p18 = (t) => {
  const o = { encuadre: 'estudio', camara: 'mesa', lampara: 0.35 }, g = T.estudio(R, t, o);
  const front = @(fijate,86.78), dis = @(fijate,87.98), fear = @(fijate,89.50);
  // Atom lleva una lucerna de barro: de detrás del caballito (sombra larga delante, que salta) hasta delante (sin sombra)
  const u = tramo(t, P18 + 0.2, front + 0.2), ax = lerp(116, 212, u), aS = 150;
  const lx = lerp(98, 198, u), ly = lerp(128, 112, u) + Math.sin(u * Math.PI) * -14;
  luz(164, 140, 64, 12, H('#ffe8b0'), 0.55);
  T.c_caballito(R, 164, 140, t, { dir: 1, lampara: [lx, ly], frente: t > dis, sombra: 1 - tramo(t, dis - 0.4, dis), mece: t > fear ? 1 : t > dis ? 0 : 0.6 });
  const a = T.AT.atom(R, ax, aS, t, { s: 2, dir: u < 0.5 ? 1 : -1, pose: 'sostiene', cara: t > dis ? 'sonrisa' : 'normal', habla: voz(t) });
  { const [mx, my] = a.mano; R.poligono([[mx - 6, my - 2], [mx + 6, my - 2], [mx + 4, my + 3], [mx - 4, my + 3]], H('#b8643a')); R.rect(mx + 5, my - 3, mx + 8, my - 1, H('#8a4a2a')); llama(mx + 7, my - 4, t, 1); luz(mx + 7, my - 6, 26, 20, H('#fff0b0'), 0.25); }
  if (t > fear) { const f = ((t - fear) * 0.7) % 1; R.icono('corazon', 160, Math.round(96 - f * 10), H('#e84a5a'), K); }
  T.estudioDelante(R, t, o);
};

const efectos = [
  [@(nace,2.32), 'brillo'], [P4 + 0.3, 'pasos'], [@(nace,24.56), 'brillo'], [@(nace,10.14), 'pasos'], [@(nace,13.40), 'pajaros'],
  [@(llanura,33.0), 'pasos'], [@(llanura,37.94), 'boing'], [@(llanura,38.60), 'golpecito'], [@(llanura,40.92), 'palmada'],
  [@(llanura,48.94), 'boing'], [@(llanura,50.34), 'whoosh'], [@(llanura,51.90), 'pasos'], [@(llanura,54.74), 'whoosh'], [@(llanura,55.40), 'palmada'],
  [P12 + 0.2, 'pasos'], [@(llanura,59.20), 'viento'],
  [P13 + 0.05, 'tapestop'], [@(fijate,63.36), 'brillo'], [@(fijate,65.60), 'lapiz'], [@(fijate,68.48), 'lapiz'], [@(fijate,75.00), 'brillo'],
  [@(fijate,80.48), 'pasos'], [@(fijate,82.20), 'whoosh'], [@(fijate,84.32), 'boing'], [@(fijate,87.98), 'brillo'],
];
const año = (t) => (t < P7 ? -356 : -344);
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13], [P14, p14], [P15, p15], [P16, p16], [P17, p17], [P18, p18]], { efectos, cartela: '356', año });
"""

E['am-pela'] = ('Pela: el niño y el caballo', """// AM-PELA (frases 6–8, cartela 356). Dieciocho planos, cada uno cortado en su palabra:
// 1. la galería del palacio (pela palacio cerca): la cuna se mece; la criada devana su ovillo y en «born» se vuelve;
//    Olimpia entra por la puerta del patio y le canta la nana (notas que suben);
// 2. «in Pella»: el reino de montes y caballos (fondo local): el Olimpo nevado, Pela en su colina junto a la laguna, el
//    prado con yeguas que pastan, un potro y, en «horses», tres caballos que cruzan al galope; el pastor señala;
// 3. «that many southern Greeks»: una terraza de mármol del sur (fondo local) con el templo en la colina y un trirreme;
//    bajo la parra, un ateniense señala al norte y el otro se ríe (un esclavo los abanica); en «look down on» la
//    lechuza de la baranda entorna los ojos;
// 4. «His father»: el patio del palacio (pela palacio general): Filipo sale a caballo a la guerra con dos soldados;
//    Olimpia le despide junto a la cuna y en «far away» vuelve a la cuna; un criado barre;
// 5. «and his mother»: la sala del fresco de Aquiles (fondo local): Olimpia lleva al niño de la mano y se lo señala;
//    en «blood» el fresco brilla y el niño da un salto;
// 6. «Achilles»: la hoguera de noche (fondo local): el cantor con su lira, el niño, dos soldados y un gato; en el humo
//    se forma Aquiles dorado, que alza la lanza en «hero»;
// 7. «Picture»: la llanura (pela llanura general): el mercader trae al caballo negro; en «black horse» se revuelve;
//    Filipo se acerca y el niño mira; en «sell» el mercader se lo ofrece;
// 8. «one that won't»: la tribuna (fondo local): el mozo intenta subir, el caballo se encabrita y el mozo cae sentado;
//    en «king, fed up» Filipo se enfada y en «orders» manda que se lo lleven («X»);
// 9. «But Alexander»: el niño, sentado en la valla, ve la sombra larga delante del caballo («!»); la sombra se marca;
// 10. GAG «frightened»: Atom paseando se asusta de su sombra en «shadow», huye y en «turns» se vuelve hacia el sol;
// 11. «and, once»: a ras de hierba (pela llanura cerca): el niño gira el caballo hacia el sol, la sombra pasa detrás en
//     «behind» y en «climbs» sube; Filipo se queda de piedra;
// 12. «That horse»: el niño galopa en Bucéfalo hacia el sol de la tarde; en «day on» se alza; corazón en «never apart»;
// 13. PAUSA «And notice»: el galope congelado en gris; Atom entra y en «got it right» rodea al niño y sale la marca;
// 14. «A horse has»: la pizarra: la cabeza de perfil con el ojo a un lado y, vista desde arriba, el abanico casi entero
//     de lo que ve (con su punto ciego «X»);
// 15. «but it struggles»: la cuadra: el caballo duda ante un palo («?» en «how far») y en «light» le deslumbra el sol;
// 16. «So, for an animal»: la estepa: un lobo asoma en «wild» y la manada huye en «running away»;
// 17. «a dark shape»: la sombra del halcón cruza el prado hasta sus patas, se alza como un lobo oscuro y en «predator»
//     el caballo se encabrita;
// 18. «With the sun»: la mesa del estudio (estudio mesa): Atom pasa la lucerna de detrás del caballito a delante; la
//     sombra salta y en «disappears» desaparece; en «fear goes» el caballito se mece (corazón).
// Sonido: 25 efectos en 91 s, cada uno con su acción.""", COMUN + _en('am-pela', PELA))


MIEZA = r"""// ── los cortes (en la palabra inglesa que toca) ──
const M2 = @(trece,5.90), M3 = @(trece,11.12), M4 = @(trece,16.42), M5 = @(trece,20.26), M6 = @(trece,24.90), M7 = @(trece,31.90), M8 = @(trece,35.70);
const M9 = @(banquete,39.55), M10 = @(banquete,43.55), M11 = @(banquete,48.60), M12 = @(banquete,54.60), M13 = @(banquete,58.25), M14 = @(banquete,63.00), M15 = @(banquete,68.97), M16 = @(banquete,72.77);

// ── piezas de la escena ──
// un destello de cuatro puntas
const brillo = (x, y, t, s = 1, col = H('#fff4c0')) => { x = Math.round(x); y = Math.round(y); const r = Math.round(3 * s * (0.6 + 0.4 * Math.sin(t * 9))); R.linea(x - r, y, x + r, y, col); R.linea(x, y - r, x, y + r, col); for (const [a, b] of [[-1, -1], [1, 1], [1, -1], [-1, 1]]) R.pset(x + a, y + b, col); R.pset(x, y, H('#ffffff')); };
// un aro dorado de puntos que se cierra (u 0→1) para señalar algo
const aro = (cx, cy, rx, ry, t, u, col = H('#f8d050')) => { for (let k = 0; k < 44; k++) { if (k / 44 > u) break; if ((k + Math.floor(t * 8)) % 3 === 0) continue; const a = k / 44 * 6.283 - 1.57; ps(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, col); } };
// estrellas que titilan (no en el rincón de Atom)
const estrellas = (t, y1, k = 0, n = 70) => { for (let q = 0; q < n; q++) { const x = Math.round(hh(q, 1, k) * 319), y = Math.round(hh(q, 2, k) * y1); if (x > 270 && y < 48) continue; const b = Math.sin(t * (1 + hh(q, 3, k) * 3) + q) > 0.6; R.pset(x, y, b ? H('#ffffff') : H('#8a96c0')); } };
// un muro de sillares estucados
const sillares = (x0, y0, x1, y1, c, k = 0) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const f = Math.floor((y - y0) / 9), off = (f % 2) * 14, bx = Math.floor((x + off) / 28), jy = (y - y0) % 9 === 0, jx = (x + off) % 28 === 0, r = hh(bx, f, k);
  R.pset(x, y, jy || jx ? c[2] : hh(x, y, k) > 0.94 ? c[2] : (y - y0) % 9 === 1 ? c[0] : r > 0.66 ? mez(c[1], c[0], 0.5) : r < 0.2 ? mez(c[1], c[2], 0.3) : c[1]); } };
// una lámpara de aceite colgada que se mece
const lampara = (x, y, t, k = 0) => { const sw = Math.sin(t * 1.3 + k) * 1.5, X = Math.round(x + sw); R.linea(x, 0, X, y - 3, H('#3a2a1e')); R.rect(X - 4, y - 2, X + 4, y, H('#a8782e')); R.rect(X - 4, y - 2, X + 4, y - 2, H('#d8a850')); R.rect(X - 3, y + 1, X + 3, y + 1, H('#7a5420')); llama(X + 4, y - 3, t + k, 1); luz(X + 4, y - 4, 24, 18, H('#ffd890'), 0.2); };
// una antorcha en su soporte
const antorcha = (x, y, t, k = 0) => { R.rect(x - 1, y, x + 1, y + 12, H('#5a3a20')); R.rect(x - 3, y + 10, x + 3, y + 12, H('#3a2a20')); R.rect(x - 2, y - 2, x + 2, y, H('#3a2414')); llama(x, y - 2, t + k, 2.2); luz(x, y - 6, 44, 36, H('#ffb860'), 0.26); };
// un diván (kline) de la escena: lo de detrás y, después de los actores, el frente
const klineAtras = (x0, x1, y) => { R.rect(x0, y - 12, x0 + 4, y + 6, H('#7a4a24')); R.rect(x0 + 1, y - 11, x0 + 3, y, H('#a8702e')); R.disco(x0 + 2, y - 13, 2, H('#c8a040'));
  R.rect(x0 + 4, y - 3, x1, y + 2, H('#6a2a7a')); R.rect(x0 + 4, y - 3, x1, y - 3, H('#8a4a9a')); R.disco(x0 + 9, y - 4, 3, H('#c8a040')); R.pset(x0 + 8, y - 6, H('#f0d070')); };
const klineFrente = (x0, x1, y) => { R.rect(x0, y, x1, y + 5, H('#6a2a7a')); R.rect(x0, y, x1, y, H('#8a4a9a')); R.rect(x0, y + 3, x1, y + 3, H('#c8a040'));
  R.rect(x0 - 1, y + 6, x1 + 1, y + 8, H('#7a4a24')); R.rect(x0 - 1, y + 6, x1 + 1, y + 6, H('#a8702e'));
  for (const xx of [x0 + 2, x1 - 4]) { R.rect(xx, y + 9, xx + 2, y + 20, H('#6a4020')); R.disco(xx + 1, y + 13, 2, H('#8a5a2a')); R.pset(xx + 1, y + 12, H('#c8a040')); R.rect(xx - 1, y + 20, xx + 3, y + 21, H('#4a2a14')); }
  for (let x = x0; x <= x1; x++) { osc(x, y + 22, 0.32); osc(x, y + 23, 0.18); } };
// alguien sentado en el suelo, con las piernas hacia delante (se recorta el muñeco y se pintan las piernas)
const enSuelo = (def, x, gy, t, o = {}) => { const d = o.dir ?? 1; sombraPie(x + 7 + d * 5, gy, 11, 0.42); R.recorte([0, 0, 319, gy - 2]); const r = R.actor(def, x, gy + 6, t, o); R.recorte(null);
  const pc = o.piernas ?? H('#8a2a2a'), lx = d > 0 ? x + 8 : x - 4; R.rect(lx, gy - 5, lx + 11, gy - 1, pc); R.rect(lx, gy - 5, lx + 11, gy - 5, mez(pc, H('#ffffff'), 0.25)); R.rect(lx, gy, lx + 11, gy, K);
  const fx = d > 0 ? lx + 12 : lx - 2; R.rect(fx, gy - 6, fx + 1, gy - 1, H('#d8a070')); R.pset(fx + (d > 0 ? 1 : 0), gy - 7, H('#d8a070')); return r; };
// una copa (kílix) dorada; a: el giro mientras vuela
const copa = (x, y, a = 0) => { x = Math.round(x); y = Math.round(y); const c = H('#e0b440'), s = H('#8a6a20'); if (Math.abs(Math.sin(a)) < 0.6) { R.rect(x - 3, y - 1, x + 3, y, c); R.pset(x - 4, y - 1, s); R.pset(x + 4, y - 1, s); R.pset(x, y + 1, s); R.rect(x - 1, y + 2, x + 1, y + 2, s); R.pset(x - 2, y - 1, H('#fff0b0')); } else { R.rect(x - 1, y - 3, x, y + 3, c); R.pset(x + 1, y, s); R.pset(x + 2, y, s); R.pset(x - 1, y - 3, H('#fff0b0')); } };
// estrellitas que dan vueltas sobre una cabeza (mareo)
const mareo = (cx, cy, t) => { for (let k = 0; k < 3; k++) { const a = t * 5 + k * 2.09, x = Math.round(cx + Math.cos(a) * 8), y = Math.round(cy - 6 + Math.sin(a) * 2.5); R.pset(x, y, H('#f8e040')); R.pset(x - 1, y, H('#f8e040')); R.pset(x + 1, y, H('#f8e040')); R.pset(x, y - 1, H('#f8e040')); R.pset(x, y + 1, H('#f8e040')); } };
// el estuche de cuero de un rollo, tumbado
const estuche = (x, y, tapa = 1) => { x = Math.round(x); y = Math.round(y); for (let i = -15; i <= 18; i++) { osc(x + i + 2, y + 5, 0.35); osc(x + i + 3, y + 6, 0.2); } R.rect(x - 15, y - 4, x + 15, y + 4, H('#8a4a2a')); R.rect(x - 15, y - 4, x + 15, y - 3, H('#b06a3a')); R.rect(x - 15, y + 3, x + 15, y + 4, H('#5a2e1a')); R.rect(x - 16, y - 4, x - 16, y + 4, H('#5a2e1a'));
  for (const dx of [-9, 0, 9]) R.rect(x + dx, y - 4, x + dx + 1, y + 4, H('#c8a040')); if (tapa) { R.rect(x + 14, y - 5, x + 18, y + 5, H('#6a3420')); R.rect(x + 14, y - 5, x + 18, y - 4, H('#9a5a34')); R.pset(x + 16, y, H('#c8a040')); } else { R.rect(x + 14, y - 3, x + 15, y + 3, H('#f0e2b8')); R.pset(x + 15, y, H('#8a6a3a')); } };
// un rollo cerrado en la mano
const rollo = (mx, my) => { R.rect(mx - 1, my - 5, mx + 1, my + 2, H('#f0e4c0')); R.rect(mx - 2, my - 6, mx + 2, my - 5, H('#8a5a2a')); R.rect(mx - 2, my + 2, mx + 2, my + 3, H('#8a5a2a')); };

// ── 1 · el pórtico del palacio: Filipo marca en la columna lo que ha crecido su hijo; en «teacher» señala el camino ──
const m1 = (t) => {
  const tre = @(trece,1.98), fat = @(trece,3.24), tea = @(trece,4.54);
  R.copiar(horno('m1c', () => rampa(0, 0, 319, 112, [H('#4a8ad0'), H('#6aa2da'), H('#94bee6'), H('#cfe2ec')])));
  pasan(t, [[150, 52, 40, 2], [300, 70, 30, 3.5], [40, 84, 24, 5]]);
  bandada(t, 210, 60, 7, 3);
  pegar(horno('m1t', () => {
    sierra(2.7, 100, 18, [H('#9ab0c8'), H('#86a0bc'), H('#6e88a8')], [H('#eef2f6'), H('#c8d2e0')], 118);
    arboleda(112, 4, [H('#7a9a5a'), H('#5a7a44'), H('#3e5a30')], 3, 5);
    prado(190, 114, 319, 140, [H('#b8cc78'), H('#98b05c'), H('#7a9046')], 4);
    tierra(190, 140, 319, 179, [H('#e8dcc0'), H('#d4c4a0'), H('#b4a07c')], 4);
    // el camino que sale del patio hacia los montes
    for (let y = 113; y <= 179; y++) { const u = (y - 113) / 66, c = 300 - u * 62 + Math.sin(u * 4) * 6, w = 1 + u * 24; for (let x = Math.round(c - w); x <= Math.round(c + w); x++) R.pset(x, y, hh(x, y, 7) > 0.9 ? H('#c8b48a') : x < c - w + 2 ? H('#b8a47c') : H('#e8d8b0')); }
    roble(226, 144, 13, [H('#86b060'), H('#5a8a40'), H('#3a6228')], 2);
    // el pórtico: el muro del fondo con paneles y la puerta, el entablamento, las columnas dóricas y las gradas
    R.rect(0, 38, 198, 150, H('#c8a070'));
    for (let x = 0; x <= 164; x += 32) { R.rect(x + 3, 60, x + 28, 132, H('#a83a2a')); R.rect(x + 3, 60, x + 28, 61, H('#c85a40')); R.rect(x + 6, 64, x + 25, 128, H('#b8483a')); R.rect(x + 6, 64, x + 25, 64, H('#8a2a20')); }
    for (let x = 0; x <= 198; x++) for (let y = 44; y < 56; y++) if ((x + y * 2) % 11 === 0) R.pset(x, y, H('#a88a5a'));
    R.rect(0, 132, 198, 150, H('#5a3a2a')); R.rect(0, 132, 198, 133, H('#7a5a40'));
    R.rect(98, 64, 128, 150, H('#2a1e1a')); R.rect(96, 62, 130, 64, H('#e8dcc0')); for (let y = 68; y < 150; y += 6) R.linea(100, y, 126, y, H('#3a2a22')); R.rect(108, 100, 110, 104, H('#c8a040'));
    for (let y = 38; y <= 150; y++) for (let x = 0; x <= 198; x++) if (bay(x, y) < 0.22 + (y < 64 ? 0.22 : 0)) osc(x, y, 0.28);
    R.poligono([[0, 4], [198, 4], [206, 18], [0, 18]], H('#a84a30')); for (let x = 0; x < 206; x += 4) R.linea(x, 5, x + 1, 17, H('#8a3a24')); R.rect(0, 4, 198, 5, H('#c86a48'));
    R.rect(0, 18, 204, 38, H('#e8dcc0')); R.rect(0, 18, 204, 20, H('#f8f0dc')); R.rect(0, 26, 204, 27, H('#c8b898'));
    for (let x = 2; x < 204; x += 12) { R.rect(x, 28, x + 3, 36, H('#4a5a8a')); R.rect(x + 5, 28, x + 10, 36, H('#a8302a')); R.pset(x + 7, 32, H('#e8c060')); }
    R.rect(0, 36, 204, 38, H('#b4a480'));
    for (const cx of [10, 62, 186]) { R.rect(cx - 7, 38, cx + 7, 42, H('#f0e8d4')); R.rect(cx - 8, 38, cx + 8, 39, H('#fff8e8')); for (let y = 42; y < 148; y++) for (let x = cx - 6; x <= cx + 6; x++) R.pset(x, y, (x - cx + 6) % 3 === 0 ? H('#c8bca0') : x > cx + 3 ? H('#d8ccb0') : H('#f4ecd8')); R.rect(cx - 7, 147, cx + 7, 150, H('#d8ccb0')); for (let y = 42; y < 148; y++) osc(cx + 7, y, 0.3); }
    R.rect(0, 150, 206, 158, H('#e0d4b8')); R.rect(0, 150, 206, 151, H('#f4ecd8')); R.rect(0, 158, 214, 166, H('#d0c4a4')); R.rect(0, 158, 214, 159, H('#e8dcc0')); R.rect(0, 166, 222, 179, H('#c4b494')); R.rect(0, 166, 222, 167, H('#d8ccb0'));
    for (let x = 0; x < 222; x += 20) { R.linea(x, 151, x, 157, H('#c8bc9c')); R.linea(x + 10, 159, x + 10, 165, H('#b8ac8c')); R.linea(x + 4, 167, x + 4, 179, H('#ac9c7c')); }
    for (let q = 0; q < 160; q++) { const x = Math.round(hh(q, 1, 61) * 220), y = 151 + Math.round(hh(q, 2, 61) * 28); R.pset(x, y, hh(q, 3, 61) > 0.5 ? H('#b8a888') : H('#f0e6d0')); }
    for (let x = 206; x < 222; x++) for (let y = 150; y < 179; y++) osc(x, y, 0.18);
  }));
  // el estandarte con el sol entre las columnas, que ondea
  { R.rect(138, 40, 156, 41, H('#4a3020')); for (let y = 42; y < 78; y++) { const w = Math.round(Math.sin(t * 2.4 + y * 0.2) * 1.5 * (y - 42) / 36); R.rect(140 + w, y, 154 + w, y, y > 74 ? H('#c8a040') : H('#6a2a7a')); }
    const cx = 147 + Math.round(Math.sin(t * 2.4 + 11) * 0.8); R.disco(cx, 57, 3, H('#e0b440')); for (let k = 0; k < 8; k++) ps(cx + Math.cos(k * 0.785) * 6, 57 + Math.sin(k * 0.785) * 6, H('#e0b440')); }
  // el perro dormido en la grada y las palomas del patio
  { const x = 36, y = 165, c = H('#a8784a'), d = H('#7a5430'); sombraPie(x, y, 9, 0.3); R.rect(x - 6, y - 5, x + 4, y, c); R.disco(x - 1, y - 4, 3, c); R.disco(x + 6, y - 3, 3, c); R.pset(x + 8, y - 6, d); R.pset(x + 7, y - 3, K); R.pset(x + 9, y - 2, K); R.linea(x - 6, y - 2, x - 10, y - 4 + Math.round(Math.sin(t * 6) * 2), d); R.rect(x - 5, y - 1, x + 3, y, d); }
  for (const [x0, k] of [[258, 0], [274, 1.9]]) { const x = x0 + Math.round(Math.sin(t * 0.6 + k) * 6), p = Math.floor(t * 3 + k) % 4 === 0 ? 1 : 0; R.rect(x - 2, 170 + p, x + 2, 172 + p, H('#8a8a98')); R.pset(x + 3, 169 + p * 2, H('#6a6a7a')); R.pset(x + 4, 170 + p * 2, H('#e0a030')); sombraPie(x, 173, 2, 0.3); }
  // la marca en la columna (x 56–68): en «thirteen» Filipo raya la altura del chico
  const mk = tramo(t, tre - 0.25, tre + 0.2);
  if (mk > 0) { R.linea(56, 123, 56 + Math.round(12 * mk), 123, H('#6a4a30')); R.linea(56, 124, 56 + Math.round(12 * mk), 124, H('#fff8e8')); for (const y of [131, 138]) R.linea(58, y, 66, y, H('#9a8a6a')); }
  if (t > tre && t < tre + 0.9) brillo(62, 120, t);
  A(EL.soldadoAM, 160, 150, t, { dir: -1, quieto: true });
  A(EL.alejandroJovenAM, 70, 150, t, { dir: 1, salto: t > tre && t < tre + 0.35 ? Math.round(Math.sin((t - tre) / 0.35 * Math.PI) * 3) : 0, sonrisa: t > tre && t < tea, sorpresa: t > tea + 0.2 });
  A(EL.filipoAM, 102, 150, t, { dir: t > fat ? 1 : -1, dedo: (t > tre - 0.35 && t < tre + 0.6) || t > tea, sonrisa: t > tre && t < fat + 0.3, habla: t > fat ? voz(t) : 0 });
  if (t > tea + 0.3) R.bocadillo(78, 112, { icono: '?' });
  // por el camino llega, pequeño, Aristóteles con su mula cargada de estuches
  if (t > tea - 0.4) { const u = lin(t, tea - 0.4, M2), x = Math.round(lerp(298, 290, u)), y = Math.round(lerp(117, 125, u)), b = Math.floor(t * 6) % 2;
    R.rect(x + 3, y - 4, x + 9, y - 2, H('#8a7a6a')); R.rect(x + 9, y - 6, x + 10, y - 3, H('#8a7a6a')); R.pset(x + 10, y - 7, H('#5a4a40')); R.pset(x + 4, y - 1 + b, H('#5a4a40')); R.pset(x + 8, y - b, H('#5a4a40')); R.rect(x + 4, y - 6, x + 7, y - 5, H('#e8d8b0')); R.pset(x + 5, y - 7, H('#a83a2a'));
    R.rect(x - 1, y - 5, x + 1, y - 1, H('#2a4a7a')); R.pset(x, y - 6, H('#e8b890')); R.pset(x, y - 7, H('#6a5a4a')); R.pset(x - 1 + b, y, H('#3a2a20')); R.pset(x + 1 - b, y, H('#3a2a20'));
    if (t > tea && t < tea + 1.1) aro(x + 4, y - 4, 10, 7, t, tramo(t, tea, tea + 0.5)); }
};

// ── 2 · camino de Mieza (travelling): Aristóteles con la mula; en «boys» llegan los chicos; en «Mieza», el santuario ──
const m2 = (t) => {
  const phil = @(trece,6.44), boys = @(trece,9.22), mie = @(trece,10.26), u0 = t - M2;
  R.copiar(horno('m2c', () => rampa(0, 0, 319, 179, [H('#4a8ad0'), H('#6aa2da'), H('#9cc4e6'), H('#d6e6ec')])));
  pasan(t, [[30, 54, 44, 1.5], [200, 70, 30, 2.5]]);
  bandada(t, 60, 62, 6, 3);
  const o1 = u0 * 3, o2 = u0 * 12, o3 = u0 * 34, alto = (X) => 118 - 8 * (0.5 + 0.5 * Math.sin(X * 0.017)) - 4 * Math.sin(X * 0.051);
  // los montes lejanos y, en su ladera, el santuario de Mieza
  for (let x = 0; x < 320; x++) { const X = x + o1, top = Math.round(perfil(X, 4.4, 94, 26)); for (let y = Math.max(0, top); y < 140; y++) R.pset(x, y, y < top + 2 ? H('#b0c0d6') : hh(Math.floor(X) >> 1, y >> 1, 4) > 0.9 ? H('#7a90b0') : y > 100 ? H('#7e96a8') : H('#8ea2c0')); }
  for (let x = 0; x < 320; x++) { const X = x + o1; if (hh(Math.floor(X / 3), 7, 4) > 0.55) { const y = Math.round(perfil(X, 4.4, 94, 26)) + 6 + Math.round(hh(Math.floor(X / 3), 8, 4) * 10); R.pset(x, y, H('#6a8a78')); R.pset(x, y - 1, H('#7a9a84')); } }
  { const sx = Math.round(292 - o1), sy = Math.round(perfil(292, 4.4, 94, 26)) + 10; R.rect(sx - 9, sy - 2, sx + 9, sy + 9, H('#d8d0c0')); R.rect(sx - 9, sy - 2, sx + 9, sy - 2, H('#ece6da')); R.disco(sx, sy + 5, 3, H('#3a3040')); R.rect(sx - 3, sy + 5, sx + 3, sy + 9, H('#3a3040'));
    R.rect(sx - 6, sy + 1, sx - 5, sy + 9, H('#f4f0e6')); R.rect(sx + 5, sy + 1, sx + 6, sy + 9, H('#f4f0e6')); R.poligono([[sx - 7, sy + 1], [sx + 7, sy + 1], [sx, sy - 3]], H('#f4f0e6'));
    for (const dx of [-14, 12, 16]) { R.disco(sx + dx, sy + 2, 3, H('#5a7a5a')); R.pset(sx + dx, sy + 5, H('#4a3a2a')); }
    if (t > mie - 0.1) { aro(sx, sy + 3, 16, 11, t, tramo(t, mie - 0.1, mie + 0.5)); if (t < mie + 1.2) brillo(sx + 10, sy - 5, t); } }
  // las lomas de en medio con robles y cipreses
  for (let x = 0; x < 320; x++) { const X = x + o2, top = Math.round(alto(X)); for (let y = top; y < 140; y++) R.pset(x, y, y < top + 2 ? H('#b0cc78') : hh(Math.floor(X) >> 1, y, 6) > 0.88 ? H('#7a9a48') : (Math.floor(X / 40) % 2 && y > top + 8) ? H('#a8b860') : H('#90b058')); }
  for (let k = Math.floor(o2 / 26) - 1; k < Math.floor(o2 / 26) + 14; k++) { const x = Math.round(k * 26 - o2 + hh(k, 1, 8) * 12), top = Math.round(alto(x + o2)); if (x < -10 || x > 330) continue;
    if (hh(k, 2, 8) > 0.5) { R.rect(x - 1, top - 12, x + 2, top, H('#2e4e26')); R.disco(x, top - 12, 2, H('#2e4e26')); R.rect(x - 2, top - 9, x + 3, top - 2, H('#3a5e2e')); R.pset(x - 1, top - 10, H('#5a8a44')); sombraPie(x, top, 3, 0.3); } else roble(x, top + 2, 6, [H('#86a860'), H('#5e8a44'), H('#3e6230')], k); }
  // el camino de tierra y la hierba de delante, que pasan deprisa
  for (let y = 140; y < 180; y++) { const sp = 0.6 + (y - 140) / 40 * 0.7; for (let x = 0; x < 320; x++) { const X = Math.floor(x + o3 * sp), r = hh(X, y, 9); R.pset(x, y, y < 145 ? (hh(X >> 1, y, 3) > 0.5 ? H('#7a9a48') : H('#98b05c')) : y > 171 ? (r > 0.7 ? H('#6a8a3a') : H('#88a850')) : r > 0.95 ? H('#b09870') : r < 0.05 ? H('#f0e4c8') : (Math.floor(X / 3) + y) % 23 === 0 ? H('#c8b48c') : H('#dccca8')); } }
  for (let x = 0; x < 320; x++) { const X = Math.floor(x + o3 * 0.95); if (hh(X >> 2, 1, 70) > 0.25) { R.pset(x, 152, H('#c0ae88')); R.pset(x, 153, H('#b09e78')); } const X2 = Math.floor(x + o3 * 1.12); if (hh(X2 >> 2, 2, 70) > 0.25) { R.pset(x, 164, H('#bcaa84')); R.pset(x, 165, H('#a89670')); } }
  for (let k = Math.floor(o3 / 14) - 1; k < Math.floor(o3 / 14) + 25; k++) { const x = Math.round(k * 14 - o3 + hh(k, 5, 71) * 10), y = 147 + Math.round(hh(k, 6, 71) * 22); if (x < -4 || x > 324 || hh(k, 7, 71) < 0.45) continue; const sp = 0.6 + (y - 140) / 40 * 0.7, xx = Math.round(k * 14 - o3 * sp + hh(k, 5, 71) * 10); if (xx < -4 || xx > 324) continue; R.rect(xx, y, xx + 2, y + 1, H('#9a8a6a')); R.pset(xx, y - 1, H('#c8b898')); osc(xx + 1, y + 2, 0.3); }
  { const x = Math.round(((360 - o3 * 0.75) % 420 + 420) % 420 - 50); R.rect(x, 134, x + 5, 146, H('#c8c0b0')); R.rect(x, 134, x + 5, 135, H('#e8e0d0')); R.rect(x + 4, 136, x + 5, 146, H('#9a9284')); sombraPie(x + 2, 146, 4, 0.3); }
  // los caminantes: la mula con los estuches y Aristóteles que la lleva del ronzal; los chicos que les alcanzan
  const mu = caballo(204, 160, t, { pelo: 'tordo', anda: true, s: 0.8, sombra: { dx: -1, largo: 0.25, a: 0.25, alto: 0.12 } });
  { const [px, py] = mu.P(-2, -21); for (const [dx, c] of [[-6, H('#8a4a2a')], [0, H('#a8783e')], [6, H('#8a4a2a')]]) { R.rect(Math.round(px + dx - 2), Math.round(py - 5), Math.round(px + dx + 2), Math.round(py + 3), c); R.rect(Math.round(px + dx - 2), Math.round(py - 6), Math.round(px + dx + 2), Math.round(py - 6), H('#c8a040')); } R.rect(Math.round(px) - 9, Math.round(py + 2), Math.round(px) + 9, Math.round(py + 3), H('#6a2a7a')); }
  const ar = A(EL.aristotelesAM, 238, 160, t, { dir: 1, anda: true, sostiene: !(t > mie && t < mie + 1.2), dedo: t > mie && t < mie + 1.2, habla: voz(t) });
  { const [hx, hy] = mu.P(22, -24); if (!(t > mie && t < mie + 1.2)) R.linea(Math.round(hx), Math.round(hy), ar.mano[0], ar.mano[1], H('#8a6a3a')); }
  if (t > phil - 0.1 && t < phil + 1.0) aro(245, 140, 13, 16, t, tramo(t, phil - 0.1, phil + 0.4));
  const C = [[EL.alejandroJovenAM, 128, 0], [EL.hefestionJovenAM, 104, 0.15], [EL.ptolomeoJovenAM, 80, 0.3]];
  for (const [def, xs, d] of C) { const u = tramo(t, boys - 0.4 + d, boys + 0.9 + d); if (u <= 0) continue; A(def, Math.round(lerp(-30 - d * 60, xs, u)), 160 + (def === EL.hefestionJovenAM ? 3 : 0), t * (u < 1 ? 1.6 : 1), { dir: 1, anda: true, sonrisa: u >= 1, habla: def === EL.alejandroJovenAM && t > mie ? 0.4 : 0 }); }
  for (let k = Math.floor(o3 * 1.3 / 18) - 1; k < Math.floor(o3 * 1.3 / 18) + 20; k++) { const x = Math.round(k * 18 - o3 * 1.3 + hh(k, 3, 2) * 10); if (x < -8 || x > 328) continue; matas(t, x, 179, 6 + Math.round(hh(k, 4, 2) * 5), [H('#5e8a3a'), H('#9ac060')], k); }
};

// ── 3 · Mieza, el claro del santuario: los chicos llegan y se sientan en el banco; en «caves» brilla la cueva ──────
const m3 = (t) => {
  const cav = @(trece,12.82), far = @(trece,13.74), pal = @(trece,14.44);
  const o = { encuadre: 'bosque', camara: 'general', luz: 'dia', banco: true }; T.mieza(R, t, o);
  if (t > cav - 0.2) { const g = tramo(t, cav - 0.2, cav + 0.4) * (1 - 0.5 * tramo(t, cav + 1.6, cav + 2.4)); luz(216, 112, 28, 24, H('#fff0b0'), 0.4 * g); if (t < cav + 1.2) brillo(216, 98, t, 1.3); }
  const S = [[EL.ptolomeoJovenAM, 92, 0], [EL.alejandroJovenAM, 108, 0.3], [EL.hefestionJovenAM, 124, 0.6]];
  for (const [def, xs, d] of S) { const a = M3 + d * 0.8, b = far + 0.1 + d * 0.5, u = tramo(t, a, b), x = Math.round(lerp(-24 - d * 40, xs, u)), sent = u >= 1;
    A(def, x, sent ? 146 : 150, t, { dir: 1, anda: u > 0 && u < 1, sonrisa: sent && t > pal, habla: def === EL.alejandroJovenAM && t > pal + 0.5 ? 0.35 : 0, sinSombra: sent }); }
  const fa = t < cav - 0.1 ? 0 : t < far ? 1 : t < pal + 0.5 ? 2 : 3;
  const ar = A(EL.aristotelesAM, 176, 150, t, { dir: fa === 1 ? 1 : -1, sostiene: fa === 0 || fa === 3, dedo: fa === 1 || fa === 2, habla: voz(t) });
  if (fa === 0 || fa === 3) rollo(ar.mano[0], ar.mano[1]);
  T.miezaDelante(R, t, o);
};

// ── 4 · la mesa de ciencias: Aristóteles enseña el frasco («medicine»), la ramita («plants») y la lira («poetry») ──
const m4 = (t) => {
  const med = @(trece,18.16), pla = @(trece,18.92), poe = @(trece,19.42);
  const o = { encuadre: 'bosque', camara: 'cerca' }; T.mieza(R, t, o);
  A(EL.hefestionJovenAM, 48, 154, t, { dir: 1, habla: t > poe + 0.3 ? 0.3 : 0, sonrisa: t > pla });
  A(EL.alejandroJovenAM, 72, 154, t, { dir: 1, sorpresa: t > med && t < pla, sonrisa: t > poe, salto: t > poe && t < poe + 0.3 ? 2 : 0 });
  const ar = A(EL.aristotelesAM, 238, 154, t, { dir: -1, sostiene: true, habla: voz(t) });
  const [mx, my] = ar.mano, fase = t < med - 0.05 ? 0 : t < pla - 0.05 ? 1 : t < poe - 0.05 ? 2 : 3;
  if (fase === 0) rollo(mx, my);
  if (fase === 1) { R.rect(mx - 2, my - 5, mx + 2, my + 1, H('#4a9a6a')); R.rect(mx - 1, my - 7, mx + 1, my - 6, H('#8a5a2a')); R.pset(mx - 1, my - 4, H('#a8e0b8')); R.rect(mx - 1, my - 2, mx + 1, my, H('#2a6a3a')); }
  if (fase === 2) { R.linea(mx, my + 1, mx - 2, my - 9, H('#4a7a2a')); for (const [dx, dy] of [[-3, -3], [1, -5], [-4, -7], [0, -8]]) { R.pset(mx + dx, my + dy, H('#6aa84a')); R.pset(mx + dx + 1, my + dy, H('#4a8a3a')); } R.pset(mx - 2, my - 10, H('#d86ab8')); R.pset(mx + 1, my - 6, H('#f0d040')); }
  if (fase === 3) { R.poligono([[mx - 3, my - 9], [mx + 3, my - 9], [mx + 2, my + 1], [mx - 2, my + 1]], H('#c8a040')); R.rect(mx - 2, my - 1, mx + 2, my + 1, H('#8a5a2a')); R.linea(mx - 1, my - 8, mx - 1, my - 1, H('#f8e8b0')); R.linea(mx + 1, my - 8, mx + 1, my - 1, H('#f8e8b0')); const f = ((t - poe) * 0.8) % 1; nota(mx - 9, my - 12 - f * 10, f, H('#3a5a8a')); }
  for (const k of [med, pla, poe]) if (t > k && t < k + 0.6) brillo(mx, my - 12, t);
  T.miezaDelante(R, t, o);
};

// ── 5 · el arroyo del bosque: Alejandro tira piedras solo; Hefestión se sienta a su lado y en «brother» tiran juntos ──
const XE = (y) => 214 - (y - 100) * 0.75;
const m5 = (t) => {
  const gro = @(trece,22.28), side = @(trece,22.96), bro = @(trece,24.52), solo = @(trece,20.90);
  R.copiar(horno('m5f', () => {
    rampa(0, 0, 319, 70, [H('#b8d8e8'), H('#e0eef0')]); rampa(0, 60, 319, 104, [H('#7a9a7a'), H('#4e6e50'), H('#3a5a3e')]);
    for (let q = 0; q < 70; q++) { const x = Math.round(hh(q, 11, 31) * 330) - 5, y = 84 + Math.round(hh(q, 12, 31) * 14), r = 5 + Math.round(hh(q, 13, 31) * 6); R.disco(x, y, r, [H('#3e6a34'), H('#4a7a3a'), H('#2e5a2a')][q % 3]); R.disco(x - 2, y - 2, Math.max(1, r - 3), H('#5e8e48')); }
    for (let k = 0; k < 24; k++) { const x = Math.round(hh(k, 1, 31) * 330) - 5, w = 2 + Math.round(hh(k, 2, 31) * 4), c = mez(H('#4a5a4a'), H('#8a9a8a'), hh(k, 3, 31)); R.rect(x, 8, x + w, 104, c); R.rect(x, 8, x, 104, mez(c, H('#ffffff'), 0.18)); }
    for (let q = 0; q < 95; q++) { const x = Math.round(hh(q, 4, 31) * 330) - 5, y = Math.round(hh(q, 5, 31) ** 1.6 * 60) - 6, r = 6 + Math.round(hh(q, 6, 31) * 10); R.disco(x, y, r, [H('#3e6a34'), H('#4e7e3e'), H('#5e8e48'), H('#2e5228')][q % 4]); }
    for (let q = 0; q < 200; q++) { const x = Math.round(hh(q, 7, 31) * 320), y = Math.round(hh(q, 8, 31) * 62); R.pset(x, y, q % 3 ? H('#8ab868') : H('#c8e0a0')); }
    for (let k = 0; k < 3; k++) for (let y = 0; y < 150; y++) { const x0 = 40 + k * 90 + y * 0.45; for (let x = Math.round(x0); x < x0 + 9; x++) if (bay(x, y) < 0.18) osc(x, y, 0.22, H('#fff8d0')); }
    prado(0, 92, 319, 179, [H('#9ac068'), H('#78a04c'), H('#5a8038')], 31);
    for (let y = 100; y < 180; y++) { const xe = Math.round(XE(y)); for (let x = xe; x < 320; x++) { const d = x - xe; R.pset(x, y, d < 2 ? H('#5a4a34') : d < 4 ? H('#9a8a6a') : hh(x >> 2, y, 32) > 0.93 ? H('#7ab0c8') : y < 110 ? H('#6a9ab0') : mez(H('#5a8aa4'), H('#3e6e8a'), (y - 110) / 70)); } }
    for (let x = 214; x < 320; x++) { R.pset(x, 99, H('#6a5a40')); R.pset(x, 100, H('#9a8a6a')); }
    for (const [x, y, r] of [[240, 124, 4], [272, 142, 5], [304, 116, 3], [226, 162, 3], [296, 168, 6], [252, 110, 2]]) { R.disco(x, y, r, H('#7a7a74')); R.disco(x - 1, y - 1, r - 1, H('#a8a69e')); for (let i = -r; i <= r; i++) R.pset(x + i, y + r, H('#cfe4ec')); }
    R.poligono([[100, 142], [164, 138], [172, 144], [96, 148]], H('#b8b2a2')); R.poligono([[104, 141], [160, 137], [166, 141], [102, 144]], H('#d0cabc'));
    for (let q = 0; q < 30; q++) R.pset(104 + Math.round(hh(q, 1, 34) * 60), 139 + Math.round(hh(q, 2, 34) * 7), H('#9a9484'));
    for (const [x, c] of [[24, H('#5a8a38')], [64, H('#4a7a30')], [6, H('#6a9a40')]]) for (let k = 0; k < 7; k++) R.linea(x, 120, x + (k - 3) * 4, 110 + Math.abs(k - 3) * 3, c);
  }));
  for (let q = 0; q < 36; q++) { const f = (t * 0.22 + hh(q, 1, 33)) % 1, y = 101 + Math.round(f * 77), x = Math.round(XE(y) + 6 + hh(q, 2, 33) * (314 - XE(y))); R.pset(x, y, H('#e0f4fa')); R.pset(x + 1, y, H('#a8d0e0')); }
  // la garza en el agua, que mete el pico de vez en cuando; una libélula
  { const x = 292, y = 134, dip = Math.sin(t * 0.9 + 1) > 0.85 ? 1 : 0; R.linea(x, y, x, y - 8, H('#6a6a70')); R.linea(x + 2, y, x + 2, y - 8, H('#6a6a70')); R.disco(x + 1, y - 12, 4, H('#a8acb4')); R.rect(x - 3, y - 13, x + 4, y - 10, H('#8a8e98')); R.linea(x - 4, y - 12, x - 7, y - 9, H('#6a6e78'));
    const hx = x + 4 + dip * 4, hy = y - 22 + dip * 9; R.linea(x + 3, y - 15, hx, hy, H('#c8ccd4')); R.disco(hx, hy, 1, H('#e0e4ea')); R.linea(hx + 1, hy, hx + 5, hy + 1, H('#e0b040')); R.pset(hx, hy - 1, K); for (let i = -3; i <= 5; i++) R.pset(x + i, y + 1, H('#cfe4ec')); }
  { const dx = 220 + Math.sin(t * 1.7) * 40 + Math.sin(t * 5.1) * 6, dy = 118 + Math.sin(t * 2.3) * 10; ps(dx, dy, H('#3a6ad8')); ps(dx + 1, dy, H('#3a6ad8')); ps(dx + 2, dy, H('#2a4aa8')); if (Math.floor(t * 20) % 2) { ps(dx, dy - 1, H('#e0f0ff')); ps(dx + 1, dy + 1, H('#e0f0ff')); } }
  // las ondas de una piedra que toca el agua
  const onda = (x, y, age) => { if (age < 0 || age > 0.9) return; const rx = 2 + age * 12, ry = rx * 0.35; for (let k = 0; k < 24; k++) { const a = k / 24 * 6.283; if (bay(k, Math.round(age * 8)) < age) continue; ps(x + Math.cos(a) * rx, y + Math.sin(a) * ry, H('#e0f4fa')); } };
  const piedra = (x0, y0, t0, carril, n) => { const u = (t - t0) / (n > 1 ? 1.1 : 0.45); if (u < 0) return; const x1 = n > 1 ? 296 : 196, yl = carril;
    if (u <= 1) { const x = lerp(x0, x1, u), hop = n > 1 ? Math.abs(Math.sin(u * Math.PI * n)) * 9 * (1 - u * 0.5) : Math.sin(u * Math.PI) * 14, y = lerp(y0, yl, Math.min(1, u * 3)) - hop; R.rect(Math.round(x), Math.round(y), Math.round(x) + 1, Math.round(y), H('#5a5a60')); }
    for (let k = 1; k <= n; k++) { const uk = n > 1 ? k / n : 1; onda(lerp(x0, x1, uk), yl, (u - uk) * (n > 1 ? 1.1 : 0.45)); } };
  // Alejandro, ya en la roca; Hefestión llega por la orilla y, en «at his side», sube y se sienta a su lado
  const lleg = tramo(t, M5 + 0.1, side - 0.4), sube = tramo(t, side - 0.4, side), hx = sube > 0 ? lerp(92, 124, sube) : lerp(-20, 92, lleg), hy = sube > 0 ? lerp(174, 147, sube) - Math.sin(sube * Math.PI) * 10 : 174;
  const tirA = (t > solo - 0.2 && t < solo + 0.3) || (t > bro - 0.2 && t < bro + 0.4), tirH = t > bro - 0.2 && t < bro + 0.4;
  A(EL.alejandroJovenAM, 140, 147, t, { dir: t > solo + 0.6 && t < side + 0.2 ? -1 : 1, dedo: tirA, sonrisa: t > side, triste: t > solo + 0.4 && t < gro, sinSombra: true });
  const hef = () => A(EL.hefestionJovenAM, Math.round(hx), Math.round(hy), t, { dir: 1, anda: lleg > 0 && lleg < 1, dedo: tirH, sonrisa: t > side - 0.4, habla: t > side && t < bro - 0.3 ? 0.4 : 0, sinSombra: sube > 0.5 });
  if (sube > 0.5) hef();
  // el frente de la roca, delante de los que se sientan
  R.poligono([[96, 142], [164, 138], [174, 145], [170, 158], [100, 160], [92, 150]], H('#8a8478')); R.linea(96, 142, 164, 138, H('#c8c2b2')); R.linea(164, 138, 174, 145, H('#a8a294'));
  for (let q = 0; q < 26; q++) { const x = 98 + Math.round(hh(q, 3, 34) * 70), y = 145 + Math.round(hh(q, 4, 34) * 12); R.pset(x, y, q % 3 ? H('#6a6458') : H('#a8a294')); } for (let i = 0; i < 74; i++) osc(98 + i, 161, 0.35);
  for (let x = 110; x < 150; x += 7) { R.pset(x, 146, H('#5a8a38')); R.pset(x + 1, 145, H('#7aaa48')); }
  for (let y = 146; y < 159; y++) for (let x = 150; x < 172; x++) if (bay(x, y) < 0.3) osc(x, y, 0.3);
  R.linea(110, 150, 150, 148, H('#a8a294')); R.linea(120, 154, 158, 153, H('#6a6458'));
  if (sube <= 0.5) hef();
  piedra(150, 128, solo, 152, 1);
  piedra(150, 128, bro, 150, 4); piedra(134, 128, bro + 0.04, 162, 4);
  matas(t, 12, 179, 14, [H('#4a7a30'), H('#8ab858')], 1); matas(t, 40, 179, 10, [H('#4a7a30'), H('#8ab858')], 2); matas(t, 86, 179, 12, [H('#4a7a30'), H('#8ab858')], 3);
};

// ── 6 · INSERTO, la mesa de la escuela: la manga azul de Aristóteles acerca el estuche, la mano del chico lo toma;
//        en «A copy» el rollo se desenrolla y en «corrected» el cálamo hace las correcciones en rojo ─────────────
const m6 = (t) => {
  const tea = @(trece,26.40), tak = @(trece,26.98), lif = @(trece,28.52), cop = @(trece,29.68), ili = @(trece,30.64), cor = @(trece,31.04);
  R.copiar(horno('m6f', () => {
    for (let y = 0; y < 96; y++) for (let x = 0; x < 320; x++) { const r = hh(x >> 2, y >> 1, 41), s = Math.sin(x * 0.05 + y * 0.12 + r * 2); R.pset(x, y, s > 0.85 ? H('#7a6a58') : r > 0.86 ? H('#4a3e34') : (y % 13 === 0 && r > 0.4) ? H('#54463a') : mez(H('#6a5c50'), H('#4e4238'), y / 96)); }
    for (let q = 0; q < 40; q++) { const x = Math.round(hh(q, 9, 41) * 320), y = Math.round(hh(q, 10, 41) * 90); R.pset(x, y, H('#5a7a44')); R.pset(x + 1, y, H('#7a9a58')); }
    R.rect(16, 50, 154, 53, H('#6a4428')); R.rect(16, 50, 154, 50, H('#8a5a34')); for (const x of [20, 150]) R.rect(x, 53, x + 2, 60, H('#5a3a20'));
    for (let k = 0; k < 10; k++) { const x = 20 + k * 13, h = (k % 3) * 3, c = [H('#a8783e'), H('#c8a060'), H('#7a5030')][k % 3]; R.rect(x, 32 + h, x + 8, 49, c); R.rect(x, 32 + h, x + 8, 33 + h, mez(c, H('#ffffff'), 0.3)); R.rect(x + 7, 34 + h, x + 8, 49, mez(c, K, 0.3)); R.disco(x + 4, 31 + h, 2, H('#8a2a2a')); }
    R.rect(196, 30, 304, 33, H('#6a4428')); R.rect(196, 30, 304, 30, H('#8a5a34'));
    for (const [x, h, c] of [[202, 12, H('#8aa86a')], [218, 17, H('#c8b080')], [238, 9, H('#6a8ab0')], [254, 14, H('#b07a4a')], [276, 11, H('#d8d0b0')], [290, 8, H('#9a6a8a')]]) { R.rect(x, 30 - h, x + 9, 29, c); R.rect(x + 2, 28 - h, x + 7, 30 - h, mez(c, K, 0.3)); R.pset(x + 2, 32 - h, mez(c, H('#ffffff'), 0.5)); R.rect(x + 8, 31 - h, x + 9, 29, mez(c, K, 0.25)); }
    R.linea(250, 34, 250, 52, H('#3a2a1e')); for (let k = 0; k < 9; k++) R.linea(250, 52, 244 + k * 1.5, 72 + (k % 3) * 2, k % 2 ? H('#6a8a4a') : H('#8aa860')); R.rect(247, 51, 253, 53, H('#a83a2a'));
    for (let y = 96; y < 180; y++) for (let x = 0; x < 320; x++) { const g = Math.sin(x * 0.03 + Math.sin(y * 0.3 + x * 0.004) * 2 + y * 0.02); R.pset(x, y, y < 99 ? H('#c89a64') : g > 0.86 ? H('#8a5a34') : hh(x, y >> 1, 42) > 0.95 ? H('#6a4228') : mez(H('#b07a48'), H('#986a3e'), (y - 96) / 84)); }
    R.rect(0, 96, 319, 96, H('#e0b884')); for (let x = 0; x < 320; x += 64) R.linea(x + 30, 97, x + 24, 179, H('#7a4c2c'));
    R.disco(282, 122, 8, H('#2e2632')); R.disco(282, 120, 6, H('#4a4252')); R.disco(282, 119, 3, H('#140c18')); R.pset(279, 117, H('#8a8298')); for (let i = -9; i <= 9; i++) osc(284 + i, 131, 0.3);
    R.poligono([[18, 146], [74, 142], [78, 168], [22, 172]], H('#8a5a2a')); R.poligono([[22, 148], [70, 145], [73, 165], [25, 168]], H('#3a2a1e')); for (let k = 0; k < 4; k++) R.linea(28, 152 + k * 4, 66, 149 + k * 4, H('#5a4434'));
    R.linea(78, 160, 96, 150, H('#c8a060')); R.pset(96, 150, H('#2a2026'));
  }));
  // la lucerna con su llama y las motas en el haz
  { R.poligono([[292, 100], [312, 98], [308, 104], [296, 105]], H('#b8643a')); R.rect(310, 97, 314, 99, H('#8a4a2a')); llama(313, 95, t, 1.6); luz(312, 92, 80, 50, H('#ffe0a0'), 0.18); }
  for (let q = 0; q < 16; q++) { const f = (t * 0.06 + hh(q, 1, 43)) % 1; ps(150 + hh(q, 2, 43) * 100 + f * 20, 10 + f * 80 + Math.sin(t + q) * 3, H('#f8e8c0')); }
  // el estuche: lo empuja Aristóteles (hasta «teacher»), lo toma el chico (en «takes») y lo acerca
  const emp = tramo(t, M6 + 0.3, tea), tom = tramo(t, tak, tak + 0.7), cx = lerp(lerp(244, 184, emp), 132, tom), cy = 132;
  const abre = tramo(t, cop - 0.1, cop + 0.9), ancho = Math.round(abre * 150);
  if (abre > 0) { // la hoja que se desenrolla hacia la derecha, con sus columnas de renglones (sin letras)
    const x0 = Math.round(cx) + 16, x1 = x0 + ancho; for (let i = 0; i <= ancho + 4; i++) { osc(x0 + i + 2, cy + 13, 0.3); osc(x0 + i + 3, cy + 14, 0.18); }
    R.rect(x0, cy - 11, x1, cy + 11, H('#f0e2b8')); R.rect(x0, cy - 11, x1, cy - 11, H('#fff4d8')); R.rect(x0, cy + 11, x1, cy + 11, H('#c8b484'));
    for (let x = x0 + 4; x < x1 - 2; x++) { const col = (x - x0 - 4) % 30; if (col > 24) continue; for (let y = cy - 8; y <= cy + 8; y += 3) if (hh(x >> 2, y, 44) > 0.12 && !(col > 20 && hh(y, x0, 45) > 0.6)) R.pset(x, y, H('#7a6a54')); }
    if (t > ili - 0.1 && ancho > 40) { const sx = x0 + 6, sy = cy - 5, k = tramo(t, ili - 0.1, ili + 0.4); R.rect(sx - 1, sy - 4, sx + 21, sy + 6, H('#f0e2b8')); if (k > 0.2) { R.linea(sx, sy + 4, sx + 16, sy + 4, H('#8a5a2a')); R.linea(sx + 2, sy + 5, sx + 14, sy + 5, H('#8a5a2a')); } if (k > 0.5) { R.linea(sx + 8, sy - 3, sx + 8, sy + 3, H('#8a5a2a')); R.poligono([[sx + 9, sy - 3], [sx + 15, sy + 2], [sx + 9, sy + 2]], H('#c8a060')); } if (k > 0.8) { R.disco(sx + 19, sy, 2, H('#8a5a2a')); R.pset(sx + 19, sy - 3, H('#a83a2a')); } if (t < ili + 0.8) brillo(sx + 10, sy - 7, t); }
    R.rect(x1, cy - 13, x1 + 4, cy + 13, H('#d8c898')); R.rect(x1 + 1, cy - 15, x1 + 3, cy + 15, H('#8a5a2a')); R.rect(x1 + 4, cy - 12, x1 + 4, cy + 12, H('#b0a070'));
    // las correcciones de Aristóteles, una tras otra, en rojo
    const MK = [[20, -5], [44, 1], [52, -8], [78, 4], [96, -2], [118, 7], [130, -5]];
    for (let k = 0; k < MK.length; k++) { const tk = cor + 0.06 + k * 0.1; if (t < tk || MK[k][0] > ancho - 6) continue; const [dx, dy] = MK[k], x = x0 + dx, y = cy + dy; if (k % 2) { R.linea(x - 3, y + 1, x + 4, y - 1, H('#c8302a')); R.pset(x + 1, y - 3, H('#c8302a')); } else { R.linea(x - 3, y, x + 3, y, H('#c8302a')); R.linea(x - 3, y + 1, x + 3, y + 1, H('#e85a4a')); } }
  }
  estuche(cx, cy, abre > 0 ? 0 : 1);
  if (t > lif - 0.1 && t < lif + 0.8) brillo(cx - 4, cy - 8, t, 1.2);
  // los brazos (canónicos): el de Aristóteles (manga azul) entra por la derecha; el del chico (manga blanca), por la izquierda
  const sal = tramo(t, tak + 0.1, tak + 0.6), vuelve = tramo(t, cor - 0.5, cor), sigue = tramo(t, cor, cor + 0.8);
  if (sal < 1) { const hx = lerp(cx + 26, 372, sal), hy = cy - 2; T.brazo(R, 360, 100, hx, hy, '#2a4a7a', -1); }
  if (vuelve > 0) { const MKX = Math.round(cx) + 16 + lerp(10, 136, sigue), hx = lerp(372, MKX + 10, vuelve), hy = cy - 16 + Math.round(Math.sin(t * 30) * (sigue > 0 && sigue < 1 ? 1 : 0)); T.brazo(R, 360, 96, hx, hy, '#2a4a7a', -1); R.linea(Math.round(hx) - 2, Math.round(hy) + 2, Math.round(hx) - 9, Math.round(hy) + 12, H('#d8b070')); R.pset(Math.round(hx) - 9, Math.round(hy) + 12, H('#c8302a')); }
  const llega = tramo(t, tak - 0.5, tak), suelta = tramo(t, cop - 0.5, cop);
  if (llega > 0 && suelta < 1) { const hx = lerp(-30, cx - 20, llega) - suelta * 90, hy = cy + 2; T.brazo(R, -40, 164, hx, hy, '#f0e8d4', 1); }
};

// ── 7 · la cueva-dormitorio, de noche: Alejandro lee junto a la lámpara y en «kept» mete el estuche bajo la almohada;
//        en «night» sopla la lámpara ─────────────────────────────────────────────────────────────────────────
const m7 = (t) => {
  const kep = @(trece,34.50), nig = @(trece,35.10);
  const o = { encuadre: 'cueva', camara: 'general' }; T.mieza(R, t, o);
  const u = tramo(t, M7 + 1.3, kep - 0.4), x = Math.round(lerp(84, 120, u)), lee = t < M7 + 1.3;
  const sopla = t > nig - 0.15 && t < nig + 0.5;
  const ale = A(EL.alejandroJovenAM, x, 152, t, { dir: sopla ? -1 : 1, anda: u > 0 && u < 1, sostiene: t < kep, sonrisa: lee || (t > kep + 0.1 && t < nig - 0.2), habla: sopla ? 1 : 0 });
  const [mx, my] = ale.mano;
  if (lee) { R.rect(mx - 6, my - 5, mx + 6, my + 1, H('#f0e2b8')); for (let y = my - 4; y <= my; y += 2) R.linea(mx - 5, y, mx + 5, y, H('#9a8a6a')); R.rect(mx - 7, my - 6, mx - 6, my + 2, H('#8a5a2a')); R.rect(mx + 6, my - 6, mx + 7, my + 2, H('#8a5a2a')); }
  else if (t < kep + 0.25) { const v = tramo(t, kep - 0.05, kep + 0.25), ex = lerp(mx + 4, 146, v), ey = lerp(my, 131, v) - Math.sin(v * Math.PI) * 4; R.rect(Math.round(ex) - 6, Math.round(ey) - 2, Math.round(ex) + 6, Math.round(ey) + 2, H('#8a4a2a')); R.rect(Math.round(ex) - 6, Math.round(ey) - 2, Math.round(ex) + 6, Math.round(ey) - 2, H('#b06a3a')); R.pset(Math.round(ex), Math.round(ey), H('#c8a040')); }
  if (t > kep + 0.2 && t < kep + 0.9) brillo(140, 124, t);
  if (sopla) for (let k = 0; k < 4; k++) { const f = ((t - nig + 0.15) * 2.2 + k * 0.12); if (f > 1) continue; ps(lerp(x + 2, 88, f), lerp(132, 96, f) + Math.sin(f * 12 + k) * 2, H('#c8d4e8')); }
  T.miezaDelante(R, t, o);
  // en «night» se apaga la lámpara: la cueva se queda con la luz de la luna que entra por la boca
  const os = tramo(t, nig + 0.15, nig + 0.6);
  if (os > 0) { for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const boca = x >= 232 && x <= 304 && y >= 54 && y <= 154; osc(x, y, os * (boca ? 0.12 : 0.5), H('#0c0a1a')); }
    for (let y = 86; y <= 100; y++) for (let x = 78; x <= 92; x++) osc(x, y, os * 0.75, H('#0c0a1a'));
    for (let k = 0; k < 6; k++) { const f = ((t - nig) * 0.5 + k / 6) % 1; ps(86 + Math.sin(f * 8 + k) * 2, 92 - f * 26, mez(H('#8a8aa0'), H('#20202e'), f)); }
    luz(268, 130, 40, 30, H('#a8b8e8'), 0.1 * os); }
  if (t > nig + 0.5) R.bocadillo(x + 8, 112, { icono: 'luna' });
};

// ── 8 · GAG de la almohada (mieza cueva cerca): Atom se sube a dormir; el rollo se desenrolla y le baja al suelo;
//        en «dagger» brilla el puñal ──────────────────────────────────────────────────────────────────────────
const m8 = (t) => {
  const pil = @(trece,35.90), nxt = @(trece,36.70), dag = @(trece,37.30), eig = @(banquete,38.60);
  const o = { encuadre: 'cueva', camara: 'cerca' }; T.mieza(R, t, o);
  const roll = tramo(t, nxt, nxt + 0.85), rx = lerp(38, 9, roll), ry = lerp(118, 171, roll ** 1.3);
  if (roll > 0) { R.poligono([[44, 115], [44, 121], [rx + 2, ry + 3], [rx + 1, ry - 4]], H('#f0e2b8')); R.linea(44, 115, Math.round(rx + 1), Math.round(ry - 4), H('#fff4d8'));
    for (let k = 1; k < 14; k++) { const f = k / 14; if (f * 1.05 > roll) break; const X = lerp(43, rx + 2, f), Y = lerp(118, ry, f); R.linea(Math.round(X - 1), Math.round(Y - 1), Math.round(X + 2), Math.round(Y), H('#9a8a6a')); }
    R.rect(Math.round(rx) - 2, Math.round(ry) - 6, Math.round(rx) + 2, Math.round(ry) + 5, H('#d8c898')); R.rect(Math.round(rx) - 1, Math.round(ry) - 8, Math.round(rx) + 1, Math.round(ry) + 7, H('#6a3a1a')); }
  if (t > dag - 0.05 && t < dag + 0.8) { brillo(89, 113, t, 1.3); luz(89, 114, 10, 6, H('#fff4c0'), 0.3); }
  T.miezaDelante(R, t, o);
  // Atom: entra, salta a la almohada, «duerme», resbala por la hoja y acaba sentado en el suelo, con la hoja encima
  const s = 1.4, ent = tramo(t, M8, pil - 0.4), hop = tramo(t, pil - 0.4, pil), baja = tramo(t, nxt + 0.12, nxt + 0.95);
  let ax, ay, pose = 'camina', cara = 'normal';
  if (hop <= 0) { ax = lerp(-14, 16, ent); ay = 174; }
  else if (baja <= 0) { ax = lerp(16, 60, hop); ay = lerp(174, 112, hop) - Math.sin(hop * Math.PI) * 16; pose = hop < 1 ? 'brazos' : 'quieto'; cara = hop < 1 ? 'sonrisa' : 'guino'; }
  else { ax = lerp(60, 15, baja); ay = lerp(112, 174, baja ** 1.2); pose = 'brazos'; cara = baja < 1 ? 'sorpresa' : t > eig ? 'guino' : 'sorpresa'; }
  if (baja >= 1) pose = t > eig ? 'brazos' : 'quieto';
  T.AT.atom(R, Math.round(ax), Math.round(ay), t, { s, pose, dir: hop > 0 && baja <= 0 ? -1 : 1, cara });
  if (hop >= 1 && baja <= 0 && t > pil + 0.15) R.bocadillo(Math.round(ax) + 2, 74, { icono: 'luna' });
  if (baja >= 1) { R.poligono([[4, 160], [30, 156], [32, 162], [6, 166]], H('#f0e2b8')); R.linea(4, 160, 30, 156, H('#fff4d8')); for (let k = 0; k < 4; k++) R.linea(8 + k * 6, 160 - k, 11 + k * 6, 160 - k, H('#9a8a6a')); }
};

// ── 9 · Queronea (travelling): Alejandro, a los 18, al frente de un ala de la caballería; en «army» se alzan las
//        sarisas de la falange y en «Chaeronea» se despliega el estandarte (nadie cae, nadie sangra) ─────────────
const m9 = (t) => {
  const com = @(banquete,39.55), arm = @(banquete,41.27), che = @(banquete,42.43), u0 = t - M9;
  R.copiar(horno('m9c', () => { rampa(0, 0, 319, 96, [H('#5a92d0'), H('#7aaade'), H('#a8c8e6'), H('#e4e8e0')]); for (let r = 12; r > 0; r -= 3) R.disco(246, 56, r + 3, mez(H('#a8c8e6'), H('#fff8d8'), 1 - r / 12)); R.disco(246, 56, 6, H('#fffce8')); }));
  pasan(t, [[40, 50, 40, -6], [220, 68, 30, -9]]);
  const o1 = u0 * 5, o2 = u0 * 20, o3 = u0 * 90;
  for (let x = 0; x < 320; x++) { const X = x + o1, top = Math.round(perfil(X, 1.3, 90, 22)); for (let y = Math.max(0, top); y < 110; y++) R.pset(x, y, y < top + 2 ? H('#b8c4d4') : hh(Math.floor(X) >> 1, y >> 1, 12) > 0.9 ? H('#8a98b0') : H('#9aa8c0')); }
  for (let y = 104; y < 136; y++) for (let x = 0; x < 320; x++) { const X = Math.floor(x + o2 * (0.7 + (y - 104) / 32 * 0.4)); R.pset(x, y, hh(X >> 2, y >> 1, 13) > 0.85 ? H('#b0a060') : (Math.floor(X / 52) + Math.floor((y - 104) / 8)) % 3 === 0 ? H('#c8b870') : H('#a8b060')); }
  for (let k = Math.floor(o2 / 34) - 1; k < Math.floor(o2 / 34) + 12; k++) { const x = Math.round(k * 34 - o2 + hh(k, 1, 14) * 16); if (x < -8 || x > 328) continue; R.rect(x, 104, x + 1, 112, H('#5a4a30')); R.disco(x, 102, 4, H('#7a8a58')); R.disco(x - 1, 101, 2, H('#9aaa70')); }
  // la falange a lo lejos: una fila de escudos y, en «army», las sarisas que se alzan con un destello
  { const lev = tramo(t, arm - 0.3, arm + 0.5); for (let k = 0; k < 40; k++) { const x = Math.round(((k * 8 - o2 * 0.9) % 340 + 340) % 340 - 10), y = 116 + (k % 2); R.rect(x, y, x + 2, y + 3, H('#a87a3a')); R.pset(x + 1, y - 1, H('#e8c890')); const a = lerp(1.25, 0.08, lev), L = 16; R.linea(x + 1, y, Math.round(x + 1 + Math.sin(a) * L), Math.round(y - Math.cos(a) * L), H('#6a5030')); if (lev > 0.6 && (k + Math.floor(t * 6)) % 7 === 0) R.pset(Math.round(x + 1 + Math.sin(a) * L), Math.round(y - Math.cos(a) * L), H('#ffffff')); } }
  for (let y = 136; y < 180; y++) { const sp = 0.6 + (y - 136) / 44 * 0.8; for (let x = 0; x < 320; x++) { const X = Math.floor(x + o3 * sp), r = hh(X, y, 15); R.pset(x, y, r > 0.93 ? H('#a89060') : r < 0.08 ? H('#e8dcb0') : (Math.floor(X / 4) + y) % 17 === 0 ? H('#b8a46c') : H('#d0bc88')); } }
  for (let k = Math.floor(o3 * 1.4 / 22) - 1; k < Math.floor(o3 * 1.4 / 22) + 18; k++) { const x = Math.round(k * 22 - o3 * 1.4 + hh(k, 3, 16) * 12); if (x < -8 || x > 328) continue; matas(t, x, 179, 5 + Math.round(hh(k, 4, 16) * 6), [H('#8a8a4a'), H('#c8c080')], k); }
  // el polvo que levantan los cascos
  const polvo = (x, y, k) => { for (let q = 0; q < 6; q++) { const f = (t * 1.8 + q / 6 + k * 0.3) % 1; luz(x - f * 30, y - f * 10, 3 + f * 5, 2 + f * 4, H('#f0e4c8'), 0.4 * (1 - f)); } };
  const J = [[40, 156, 'tordo', 0.3], [96, 166, 'alazan', 0.7], [150, 150, 'bayo', 0.1]];
  for (const [x, s, p, k] of J) { polvo(x - 10, s - 2, k); const c = caballo(x, s, t + k, { pelo: p, galopa: true, sombra: { dx: -1, largo: 0.2, a: 0.25, alto: 0.1 }, jinete: { def: EL.soldadoAM, o: { sostiene: true } } }); const [mx, my] = c.jinete.mano; R.linea(mx - 6, my + 6, mx + 14, my - 12, H('#6a5030')); R.pset(mx + 14, my - 12, H('#e8e8f0')); R.pset(mx + 15, my - 13, H('#e8e8f0'));
    if (p === 'bayo') { const fx = mx - 4, fy = my - 30, gr = tramo(t, che - 0.2, che + 0.4); R.linea(mx - 2, my + 4, fx, fy, H('#5a3a20')); for (let y = 0; y < 10; y++) { const w = Math.round(lerp(10, 18, gr)), dx = Math.round(Math.sin(t * 9 + y * 0.6) * 1.2); R.linea(fx - 1 - w + dx, fy + y, fx - 1 + dx, fy + y, H('#6a2a7a')); } const sx = fx - Math.round(lerp(6, 10, gr)), sy = fy + 5; R.disco(sx, sy, 1 + Math.round(gr), H('#e0b440')); for (let q = 0; q < 8; q++) ps(sx + Math.cos(q * 0.785) * (3 + gr * 2), sy + Math.sin(q * 0.785) * (3 + gr * 2), H('#e0b440')); if (t > che && t < che + 0.8) brillo(sx, sy - 6, t); } }
  polvo(196, 158, 0.5);
  for (let k = Math.floor(o3 / 16) - 1; k < Math.floor(o3 / 16) + 24; k++) { const y = 140 + Math.round(hh(k, 6, 72) * 36), sp = 0.6 + (y - 136) / 44 * 0.8, x = Math.round(k * 16 - o3 * sp + hh(k, 5, 72) * 12); if (x < -4 || x > 324) continue; if (hh(k, 7, 72) > 0.5) { R.rect(x, y, x + 2, y + 1, H('#8a7a58')); R.pset(x, y - 1, H('#e8dcb8')); osc(x + 1, y + 2, 0.3); } else { R.linea(x, y, x - 1, y - 3, H('#a89a5a')); R.linea(x + 1, y, x + 2, y - 4, H('#c8b878')); } }
  const al = caballo(214, 162, t, { pelo: 'negro', galopa: true, sombra: { dx: -1, largo: 0.2, a: 0.28, alto: 0.1 }, jinete: { def: EL.alejandroAM, o: { dedo: t > com && t < com + 1.4, habla: t > com && t < com + 1.4 ? 1 : 0 } } });
  if (t > com && t < com + 1.2) R.bocadillo(al.jinete.cabeza[0], al.jinete.cabeza[1] - 22, { icono: '!' });
};

// ── 10 · el pasillo ante la sala del banquete: en «clashes» padre e hijo chocan (chispa); Filipo se va; en «Picture
//         the banquet» se abren las cortinas de la sala, sale la música y en «wedding» llueven pétalos ───────────
const m10 = (t) => {
  const cla = @(banquete,43.89), him = @(banquete,44.89), pic = @(banquete,46.15), ban = @(banquete,46.87), wed = @(banquete,48.13);
  R.copiar(horno('m10f', () => {
    sillares(0, 20, 319, 118, [H('#9a8262'), H('#806a50'), H('#5a4836')], 51);
    R.rect(0, 0, 319, 10, H('#3a2618')); for (let x = 0; x < 320; x += 16) { R.rect(x, 0, x + 9, 9, H('#4e3420')); R.rect(x, 8, x + 9, 9, H('#2a1a10')); }
    R.rect(0, 10, 319, 20, H('#b8a888')); for (let x = 0; x < 320; x += 8) { R.disco(x + 4, 15, 2, H('#5a4430')); R.pset(x, 15, H('#8a2a20')); R.pset(x + 4, 14, H('#8a7a5a')); }
    R.rect(0, 118, 319, 146, H('#6a2420')); for (let x = 0; x < 320; x += 40) { R.rect(x, 118, x, 146, H('#401412')); for (let q = 0; q < 6; q++) { const y = 120 + q * 4 + Math.round(hh(x, q, 52) * 3); R.linea(x + 3, y, x + 36, y + Math.round(hh(q, x, 52) * 4) - 2, H('#86342c')); } }
    R.rect(0, 146, 319, 152, H('#24181a')); R.rect(0, 146, 319, 146, H('#4a3a30'));
    for (let y = 152; y < 180; y++) for (let x = 0; x < 320; x++) { const r = hh(x, y, 53); R.pset(x, y, r > 0.75 ? H('#8a8070') : r < 0.12 ? H('#4a4238') : H('#6e6456')); }
    for (let x = 0; x < 320; x++) { const y = 160 + Math.round(Math.sin(x * 0.35) * 2); R.pset(x, y, H('#22222c')); R.pset(x, y + 1, H('#22222c')); R.pset(x, 156, H('#4a4440')); R.pset(x, 165, H('#4a4440')); }
    // dos cuadros pintados (un caballo y un ciervo, sin letras), un banco con un ánfora y un pedestal con su crátera
    for (const [x0, k] of [[20, 0], [238, 1]]) { R.rect(x0, 38, x0 + 56, 78, H('#3a2a1e')); R.rect(x0 + 2, 40, x0 + 54, 76, H('#c89a5a')); R.rect(x0 + 3, 41, x0 + 53, 62, H('#5a7a9a')); R.rect(x0 + 3, 62, x0 + 53, 75, H('#7a8a4a'));
      if (k === 0) { R.rect(x0 + 18, 56, x0 + 34, 62, H('#2a1e1a')); R.rect(x0 + 32, 50, x0 + 36, 57, H('#2a1e1a')); for (const lx of [19, 23, 29, 33]) R.rect(x0 + lx, 62, x0 + lx, 68, H('#2a1e1a')); R.linea(x0 + 18, 57, x0 + 14, 64, H('#2a1e1a')); }
      else { R.rect(x0 + 20, 58, x0 + 32, 63, H('#8a4a2a')); R.rect(x0 + 31, 52, x0 + 34, 58, H('#8a4a2a')); R.linea(x0 + 33, 52, x0 + 30, 46, H('#5a3a20')); R.linea(x0 + 34, 52, x0 + 38, 46, H('#5a3a20')); for (const lx of [21, 24, 28, 31]) R.rect(x0 + lx, 63, x0 + lx, 69, H('#8a4a2a')); R.disco(x0 + 10, 54, 6, H('#3e6a34')); R.rect(x0 + 9, 58, x0 + 11, 66, H('#4a3020')); } }
    R.rect(14, 136, 70, 140, H('#6a4428')); R.rect(14, 136, 70, 136, H('#8a5a34')); for (const x of [16, 66]) R.rect(x, 141, x + 2, 152, H('#4a2e18')); R.rect(18, 131, 44, 135, H('#6a2a7a')); R.rect(18, 131, 44, 131, H('#8a4a9a'));
    R.poligono([[54, 112], [62, 112], [66, 124], [62, 136], [54, 136], [50, 124]], H('#b0602e')); R.rect(55, 108, 61, 112, H('#8a4a22')); for (let y = 118; y < 130; y += 4) R.linea(52, y, 64, y, H('#2a1a14'));
    R.rect(276, 120, 294, 150, H('#b8a888')); R.rect(274, 118, 296, 120, H('#d8c8a8')); R.rect(274, 148, 296, 150, H('#8a7a5a')); R.poligono([[276, 100], [294, 100], [298, 108], [290, 117], [280, 117], [272, 108]], H('#2a1e1a')); R.rect(274, 104, 296, 108, H('#c86a30')); for (let x = 276; x < 296; x += 5) R.rect(x, 105, x + 2, 107, H('#2a1e1a'));
    // la puerta de la sala: jambas, dintel con frontón y, dentro, la sala encendida
    R.rect(124, 52, 196, 152, H('#c8b898')); R.rect(124, 52, 196, 54, H('#e8dcc0')); R.poligono([[118, 52], [202, 52], [160, 38]], H('#c8b898')); R.poligono([[126, 50], [194, 50], [160, 42]], H('#8a7a5a')); R.disco(160, 47, 2, H('#c8a040'));
    for (let y = 60; y < 152; y++) for (let x = 130; x <= 190; x++) R.pset(x, y, y < 112 ? mez(H('#c8783a'), H('#f0b060'), (y - 60) / 52) : y < 128 ? H('#8a2a2a') : mez(H('#b08250'), H('#d8a868'), (y - 128) / 24));
    for (let x = 130; x <= 190; x += 10) R.rect(x, 112, x, 128, H('#6a1e1a'));
    R.rect(130, 124, 190, 134, H('#6a2a7a')); R.rect(130, 124, 190, 124, H('#8a4a9a')); R.rect(130, 134, 190, 136, H('#7a4a24'));
    for (let x = 130; x <= 190; x++) { const y = 66 + Math.round(Math.abs(Math.sin((x - 130) / 20 * 3.14)) * 6); R.pset(x, y, H('#4a7a3a')); R.pset(x, y + 1, H('#2e5a2a')); }
    // la luz de la puerta y de las antorchas sobre la pared; las esquinas en penumbra
    luz(160, 100, 70, 70, H('#ffc070'), 0.22); for (const x of [64, 256]) luz(x, 72, 50, 54, H('#ffb860'), 0.22);
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.min(x, 319 - x); if (d < 30 && bay(x, y) < (30 - d) / 40) osc(x, y, 0.35, H('#0e0a14')); }
  }));
  // los invitados de dentro que charlan y beben; las lamparillas que tiemblan
  for (const [x, k, c] of [[138, 0, H('#a8302a')], [152, 1.3, H('#3e5a8a')], [168, 2.1, H('#c8902e')], [182, 0.7, H('#3e5a3a')]]) { const b = Math.round(Math.sin(t * 2 + k) * 1); R.rect(x - 3, 116 + b, x + 3, 124, c); R.disco(x, 112 + b, 3, H('#e8b890')); R.rect(x - 3, 109 + b, x + 3, 110 + b, H('#2a1c14')); if (Math.sin(t * 1.5 + k) > 0.6) { R.rect(x + 3, 113 + b, x + 5, 114 + b, H('#e0b440')); } }
  for (const x of [142, 178]) { llama(x, 84, t + x, 1); luz(x, 82, 14, 10, H('#fff0b0'), 0.25); R.rect(x - 2, 85, x + 2, 86, H('#a8782e')); }
  // las cortinas púrpura: casi cerradas; en «Picture the banquet» se abren
  const ab = tramo(t, pic - 0.1, pic + 0.6), cw = Math.round(lerp(26, 7, ab));
  for (const [x0, d] of [[130, 1], [190, -1]]) for (let i = 0; i < cw; i++) { const x = x0 + i * d, c = i % 4 === 0 ? H('#4e1e5a') : i % 4 === 1 ? H('#8a4a9a') : H('#6a2a7a'); R.linea(x, 56, x + Math.round(Math.sin(t * 1.4 + i * 0.3) * (i / cw)), 151, c); }
  R.rect(126, 54, 194, 57, H('#c8a040'));
  luz(160, 150, 30 + ab * 30, 8 + ab * 8, H('#ffd890'), 0.18 + ab * 0.25);
  if (ab > 0.3) for (let k = 0; k < 3; k++) { const f = ((t - pic) * 0.5 + k / 3) % 1; nota(lerp(160, 120 + k * 40, f), 110 - f * 60, f, H('#f8e0a0')); }
  // la guirnalda de mirto con cintas sobre la puerta; las antorchas de la pared
  for (let x = 100; x <= 220; x++) { const y = 30 + Math.round(Math.sin((x - 100) / 60 * 3.14) * 8 + Math.sin(t * 1.2 + x * 0.1) * 0.6); R.pset(x, y, x % 3 ? H('#3e6a34') : H('#5a8a44')); R.pset(x, y + 1, H('#2e5228')); if (x % 9 === 0) R.pset(x, y - 1, H('#f8f0e0')); }
  for (const x of [100, 220]) for (let y = 30; y < 50; y++) R.pset(x + Math.round(Math.sin(t * 2 + y * 0.3) * 1.5), y, y % 2 ? H('#f0e6d0') : H('#c8302a'));
  if (t > wed - 0.1) brillo(160, 36, t);
  antorcha(64, 76, t, 0); antorcha(256, 76, t, 2);
  // padre e hijo, frente a frente; en «clashes» la chispa; en «with him» Filipo se va por la derecha
  const sale = tramo(t, him + 0.1, pic - 0.1);
  A(EL.alejandroJovenAM, 98, 170, t, { dir: 1, enfado: t > cla - 0.1, brazos: t > him + 0.3, habla: t > cla && t < him ? voz(t) : 0 });
  if (sale < 1) A(EL.filipoAM, Math.round(lerp(204, 336, sale)), 170, t, { dir: sale > 0 ? 1 : -1, anda: sale > 0, enfado: t > cla - 0.1, dedo: t > cla && t < him, habla: t > cla && t < him ? voz(t) : 0 });
  if (t > cla && t < him + 0.2) { let px = 118, py = 150; for (let k = 1; k <= 9; k++) { const nx = 118 + k * 9.5, ny = 150 + (k % 2 ? -4 : 4) + Math.round((hh(k, Math.floor(t * 14), 54) - 0.5) * 4); R.linea(px, py, Math.round(nx), ny, k % 2 ? H('#fff4a0') : H('#f8c040')); px = Math.round(nx); py = ny; } brillo(160, 150, t, 1.4); }
  // en «banquet» un criado cruza con la bandeja; en «wedding», pétalos
  { const v = tramo(t, ban - 0.4, M11 + 0.3); if (v > 0) { const cr = A(EL.artesanoAM, Math.round(lerp(330, 196, v)), 174, t, { dir: -1, anda: v < 1, sostiene: true }); const [mx, my] = cr.mano; R.rect(mx - 6, my - 1, mx + 6, my, H('#c8c8d0')); R.disco(mx - 2, my - 3, 2, H('#c84a3a')); R.disco(mx + 2, my - 3, 2, H('#7a3a6a')); R.disco(mx, my - 4, 2, H('#e0a040')); } }
  if (t > wed - 0.2) for (let q = 0; q < 26; q++) { const f = ((t - wed + 0.2) * 0.35 + hh(q, 1, 55)) % 1, x = hh(q, 2, 55) * 320 + Math.sin(t * 2 + q) * 6, y = f * 190 - 8; if ((t - wed + 0.2) * 0.35 < hh(q, 1, 55) - 0.0 && y > (t - wed + 0.2) * 190) continue; ps(x, y, q % 3 ? H('#f8b8c8') : H('#ffffff')); ps(x + 1, y, H('#e888a8')); }
};

// ── 11 · el brindis: Átalo, el tío de la novia, alza la copa en «toasts», bebe y en «legitimate heir» la señala
//         (corona); Alejandro, delante, se enfada en «at last» ───────────────────────────────────────────────
const m11 = (t) => {
  const yr = @(banquete,49.05), toa = @(banquete,52.25), leg = @(banquete,53.25), hei = @(banquete,53.57), las = @(banquete,54.17);
  R.copiar(horno('m11f', () => {
    sillares(0, 0, 319, 96, [H('#b8946a'), H('#9e7c56'), H('#76593e')], 56);
    R.rect(0, 84, 319, 96, H('#3a2620')); for (let x = 0; x < 320; x += 24) { R.rect(x + 4, 88, x + 12, 91, H('#c86a30')); R.rect(x + 12, 87, x + 14, 89, H('#c86a30')); R.pset(x + 5, 92, H('#c86a30')); R.pset(x + 11, 92, H('#c86a30')); R.disco(x + 19, 89, 2, H('#c86a30')); }
    R.rect(0, 96, 319, 100, H('#d8c8a8')); for (let x = 0; x < 320; x += 10) { R.rect(x, 96, x + 4, 99, H('#2a2a40')); R.pset(x + 7, 98, H('#8a2a20')); }
    R.rect(0, 100, 319, 128, H('#24222e')); for (let x = 0; x < 320; x += 32) { R.rect(x + 2, 103, x + 29, 125, H('#302e3e')); R.rect(x + 2, 103, x + 29, 103, H('#a8862e')); R.rect(x + 2, 125, x + 29, 125, H('#a8862e')); for (let q = 0; q < 3; q++) R.linea(x + 5, 108 + q * 6, x + 26, 106 + q * 6 + Math.round(hh(x, q, 57) * 4), H('#3e3c50')); }
    R.rect(0, 128, 319, 134, H('#161218'));
    for (let y = 134; y < 180; y++) for (let x = 0; x < 320; x++) { const r = hh(x, y, 57), d = Math.hypot((x - 200) * 0.5, y - 160), ola = Math.abs(y - 140 - Math.round(Math.sin(x * 0.3) * 2)) < 1; R.pset(x, y, ola ? H('#2a2a34') : r > 0.76 ? H('#a89c84') : r < 0.1 ? H('#6a604e') : H('#8a8068')); }
    // el tapiz de boda (rombos y cenefas, sin letras), la repisa con la vajilla de plata y la crátera en su pie
    R.rect(24, 14, 164, 78, H('#a8762e')); R.rect(28, 18, 160, 74, H('#e0d2b6'));
    for (let y = 22; y < 71; y++) for (let x = 32; x < 157; x++) { const a = Math.abs(((x - 32) % 20) - 10) + Math.abs(((y - 22) % 16) - 8); R.pset(x, y, a < 3 ? H('#8a2a24') : a < 5 ? H('#e0d2b6') : a < 7 ? H('#2e4a7a') : H('#d4c4a4')); }
    for (let x = 24; x <= 164; x += 4) { R.pset(x, 80, H('#a8762e')); R.pset(x + 1, 81 + (x % 8 ? 0 : 1), H('#8a2a24')); }
    R.rect(190, 58, 262, 61, H('#5a3a22')); R.rect(190, 58, 262, 58, H('#7a5430')); for (const x of [194, 258]) R.poligono([[x - 2, 62], [x + 2, 62], [x, 68]], H('#4a2e18'));
    for (const [x, h] of [[196, 10], [210, 14], [224, 8], [236, 12], [250, 9]]) { R.rect(x, 58 - h, x + 7, 57, H('#a8aab8')); R.rect(x + 1, 59 - h, x + 2, 56, H('#e0e4f0')); R.rect(x + 6, 59 - h, x + 7, 57, H('#6a6c7a')); }
    R.rect(276, 112, 290, 134, H('#6a4428')); R.rect(272, 110, 294, 112, H('#8a5a34'));
    R.poligono([[274, 82], [292, 82], [296, 92], [288, 109], [278, 109], [270, 92]], H('#c8703a')); R.rect(272, 80, 294, 82, H('#a85a2a')); R.rect(268, 86, 271, 88, H('#a85a2a')); R.rect(295, 86, 298, 88, H('#a85a2a'));
    R.rect(272, 90, 294, 99, H('#1e1414')); for (const [dx, f] of [[4, 0], [12, 1], [19, 0]]) { R.rect(272 + dx, 92, 273 + dx, 98, H('#c8703a')); R.disco(272 + dx, 91, 1, H('#c8703a')); if (f) R.linea(271 + dx, 94, 268 + dx, 92, H('#c8703a')); }
    luz(118, 52, 60, 46, H('#ffc070'), 0.16); luz(214, 46, 60, 46, H('#ffc070'), 0.16);
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.min(x, 319 - x, y + 30); if (d < 34 && bay(x, y) < (34 - d) / 44) osc(x, y, 0.3, H('#0e0a14')); }
  }));
  for (let x = 0; x <= 319; x++) { const y = 6 + Math.round(Math.abs(Math.sin(x / 53 * 3.14)) * 10 + Math.sin(t * 1.2 + x * 0.1) * 0.6); R.pset(x, y, x % 3 ? H('#3e6a34') : H('#5a8a44')); R.pset(x, y + 1, H('#2e5228')); if (x % 11 === 0) { R.pset(x, y + 2, H('#f8f0e0')); R.pset(x, y + 3, H('#c8302a')); } }
  lampara(118, 46, t, 0); lampara(214, 40, t, 1.7);
  if (t > yr && t < yr + 0.8) brillo(94, 12, t);
  // el músico de la flauta doble, al fondo
  { const mu = A(EL.arquitectoAM, 232, 140, t, { dir: -1, quieto: true, pal: { M: H('#3e7a6a'), m: H('#2a5a4a') } }); const [hx, hy] = mu.cabeza; R.linea(hx - 4, hy + 4, hx - 12, hy + 10, H('#d8b070')); R.linea(hx - 3, hy + 5, hx - 9, hy + 13, H('#d8b070')); const f = (t * 0.6) % 1; nota(hx - 18, hy - f * 14, f, H('#f8e0a0')); }
  // el diván de Filipo con la novia (el velo color azafrán), la mesita y, de pie, Átalo con la copa
  klineAtras(22, 146, 140);
  const fi = A(EL.filipoAM, 44, 140, t, { dir: 1, sonrisa: true, sostiene: true, habla: t < toa ? voz(t) * 0.5 : 0, sinSombra: true }); copa(fi.mano[0], fi.mano[1] - (t > toa + 0.3 && t < leg ? 3 : 0));
  A(EL.olimpiaAM, 74, 140, t, { dir: 1, sonrisa: true, sorpresa: t > leg && t < hei + 0.4, sinSombra: true, pal: { A: H('#f0b040'), a: H('#c88a28'), T: H('#f8f0e0'), t: H('#d8ccb0'), H: H('#6a4020') } });
  klineFrente(22, 146, 140);
  R.rect(84, 152, 128, 154, H('#8a5a2a')); R.rect(84, 152, 128, 152, H('#b07a40')); for (const x of [86, 125]) R.rect(x, 155, x + 1, 166, H('#6a4020')); R.disco(96, 150, 2, H('#7a3a6a')); R.disco(100, 149, 2, H('#7a3a6a')); R.disco(110, 150, 3, H('#c8703a')); R.rect(116, 148, 124, 151, H('#e0c890'));
  if (t > hei - 0.05) { R.icono('corona', 75, 104 - Math.round(Math.sin((t - hei) * 3) * 1), H('#f0c030'), K); if (t < hei + 0.7) brillo(82, 100, t); }
  const ata = t > toa - 0.05 && t < toa + 0.45, bebe = t > toa + 0.45 && t < leg - 0.1, at = A(EL.taloAM, 184, 166, t, { dir: -1, dedo: ata || t > leg, sostiene: !(ata || t > leg), habla: bebe ? 0 : voz(t), sonrisa: t > hei });
  if (bebe) copa(at.cabeza[0] - 4, at.cabeza[1] + 6, 1.6); else copa(at.mano[0], at.mano[1]);
  if (ata) for (let k = 0; k < 2; k++) brillo(at.mano[0] + 2, at.mano[1] - 5, t + k);
  // Alejandro, delante a la derecha, cada vez más enfadado
  A(EL.alejandroJovenAM, 270, 176, t, { dir: -1, enfado: t > toa, brazos: t > leg, salto: t > las && t < las + 0.25 ? 2 : 0 });
  if (t > las) R.bocadillo(278, 136, { icono: '!' });
};

// ── 12 · la sala del banquete (banquete pela general): en «throws» Alejandro lanza la copa; vuela, no da a nadie y
//         cae al suelo del pasillo en «at him»; Filipo empieza a levantarse en «His father» ─────────────────────
const m12 = (t) => {
  const thr = @(banquete,55.73), him = @(banquete,56.93), fat = @(banquete,57.89);
  const o = { lugar: 'pela', camara: 'general' }; T.banquete(R, t, o);
  const G = [[EL.arquitectoAM, 27, { pal: { M: H('#3e5a8a'), m: H('#2a446a') } }], [EL.taloAM, 45, { pal: { M: H('#8a6a2a'), m: H('#6a4e1e') } }], [EL.hefestionJovenAM, 74, {}]];
  for (const [def, x, p] of G) A(def, x, 136, t, { dir: 1, sinSombra: true, sorpresa: t > thr + 0.2, habla: t < thr ? voz(t + x) * 0.4 : 0, ...p });
  const ale = A(EL.alejandroJovenAM, 92, 136, t, { dir: 1, enfado: true, dedo: t > thr - 0.15 && t < thr + 0.5, sostiene: t < thr - 0.15, salto: t > thr - 0.15 && t < thr + 0.3 ? 2 : 0, sinSombra: true });
  A(EL.taloAM, 214, 136, t, { dir: -1, sinSombra: true, sorpresa: t > thr + 0.1, salto: t > thr + 0.35 && t < thr + 0.8 ? -2 : 0 });
  A(EL.arquitectoAM, 232, 136, t, { dir: -1, sinSombra: true, sorpresa: t > thr + 0.3, pal: { M: H('#6a3a5a'), m: H('#4a2a40') } });
  A(EL.filipoAM, 262, 136, t, { dir: -1, sinSombra: true, enfado: t > him, salto: t > fat ? 1 + Math.round(Math.sin((t - fat) * 8)) : 0, habla: t > fat ? voz(t) : 0 });
  A(EL.olimpiaAM, 280, 136, t, { dir: -1, sinSombra: true, sorpresa: t > him, pal: { A: H('#f0b040'), a: H('#c88a28'), T: H('#f8f0e0'), t: H('#d8ccb0'), H: H('#6a4020') } });
  T.banqueteDelante(R, t, o);
  // la copa: en la mano hasta «throws»; vuela por el pasillo y cae al suelo en «at him»; bota y rueda
  const v = tramo(t, thr, him);
  if (t < thr) copa(ale.mano[0], ale.mano[1]);
  else if (v < 1) { const x = lerp(106, 178, v), y = lerp(116, 160, v) - Math.sin(v * Math.PI) * 26; copa(x, y, t * 14); copa(x + 1, y, t * 14); for (let k = 1; k < 4; k++) { const w = Math.max(0, v - k * 0.05); ps(lerp(106, 178, w), lerp(116, 160, w) - Math.sin(w * Math.PI) * 26, H('#f8f0d0')); } }
  else { const r = tramo(t, him, him + 0.7), x = lerp(178, 192, r), y = 160 - Math.abs(Math.sin(r * Math.PI * 2)) * 4 * (1 - r); copa(x, y, r < 1 ? r * 20 : 1.6); sombraPie(Math.round(x), 161, 3, 0.35); if (t < him + 0.4) for (let k = 0; k < 4; k++) ps(x - 6 + k * 4, 158 - (t - him) * 12, H('#f8f0d0')); }
  if (t > thr + 0.2) R.bocadillo(52, 100, { icono: '!' });
  if (t > him) R.bocadillo(270, 100, { icono: '!' });
};

// ── 13 · el diván de Filipo (banquete pela cerca): se levanta en «gets up», se tambalea, tropieza con la copa en
//         «trips» y cae sentado en «falls»; en «his son tells» Alejandro le señala ─────────────────────────────
const m13 = (t) => {
  const get = @(banquete,58.35), swa = @(banquete,58.87), tri = @(banquete,59.87), fal = @(banquete,60.21), son = @(banquete,61.19), tel = @(banquete,61.67);
  const o = { lugar: 'pela', camara: 'cerca' }; T.banquete(R, t, o);
  const sube = tramo(t, get, get + 0.35), salta = tramo(t, get + 0.35, swa), cae = tramo(t, tri, fal);
  A(EL.taloAM, 112, 146, t, { dir: 1, sinSombra: true, sorpresa: t > get, sonrisa: t > tel + 0.3 });
  A(EL.olimpiaAM, 160, 146, t, { dir: -1, sinSombra: true, sorpresa: t > get && t < tel, sonrisa: t > tel + 0.3, pal: { A: H('#f0b040'), a: H('#c88a28'), T: H('#f8f0e0'), t: H('#d8ccb0'), H: H('#6a4020') } });
  if (salta <= 0) A(EL.filipoAM, 132, 146, t, { dir: -1, sinSombra: true, enfado: true, salto: Math.round(sube * 5), habla: voz(t) });
  T.banqueteDelante(R, t, o);
  // la copa en el suelo (la del plano de antes): en «trips» sale rodando
  { const r = tramo(t, tri, tri + 0.8), x = lerp(66, 26, r), y = 168 - Math.abs(Math.sin(r * Math.PI * 2)) * 3 * (1 - r); copa(x, y, r > 0 && r < 1 ? r * 18 : 1.6); sombraPie(Math.round(x), 169, 3, 0.3); }
  if (salta > 0 && cae <= 0) { // de pie: salta el diván y se tambalea
    const x = salta < 1 ? lerp(132, 80, salta) : 80 + Math.sin((t - swa) * 9) * 4, y = salta < 1 ? lerp(146, 168, salta) - Math.sin(salta * Math.PI) * 10 : 168, d = salta < 1 ? -1 : Math.sin((t - swa) * 9) > 0 ? 1 : -1;
    A(EL.filipoAM, Math.round(x), Math.round(y), t, { dir: d, enfado: true, sorpresa: t > tri - 0.1, salto: salta >= 1 ? Math.round(Math.abs(Math.sin((t - swa) * 9)) * 2) : 0 }); }
  if (cae > 0) { if (cae < 1) A(EL.filipoAM, Math.round(lerp(80, 64, cae)), Math.round(lerp(168, 172, cae)), t, { dir: -1, sorpresa: true, salto: Math.round(Math.sin(cae * Math.PI) * 5) });
    else { const f = enSuelo(EL.filipoAM, 56, 170, t, { dir: 1, triste: t < tel, enfado: t > tel, piernas: H('#8a2a2a') }); mareo(f.cabeza[0], f.cabeza[1], t); if (t < fal + 0.5) for (let k = 0; k < 6; k++) { const a = k / 6 * 3.14, d = (t - fal) * 30; luz(64 + Math.cos(a) * d, 170 - Math.sin(a) * d * 0.3, 3, 2, H('#f0e4c8'), 0.5); } } }
  // Alejandro entra por la derecha y, en «tells everyone», le señala
  const ent = tramo(t, son - 0.3, tel - 0.05); if (ent > 0) A(EL.alejandroJovenAM, Math.round(lerp(330, 236, ent)), 166, t, { dir: -1, anda: ent < 1, dedo: t > tel, habla: t > tel ? voz(t) : 0, sonrisa: t > tel + 0.6 });
};

// ── 14 · el mapa pintado: en «cross into Asia» una flecha de oro cruza el mar hasta Asia; en «from one couch to the
//         next» la línea del suelo se queda a medias, donde está sentado Filipo («X»); todos se ríen ────────────
const m14 = (t) => {
  const thi = @(banquete,62.93), cro = @(banquete,63.85), asi = @(banquete,64.41), cant = @(banquete,65.55), cou = @(banquete,66.75), nxt = @(banquete,67.63);
  R.copiar(horno('m14f', () => {
    sillares(0, 0, 319, 106, [H('#ecdcbc'), H('#d8c49e'), H('#ac9476')], 58);
    R.rect(30, 8, 290, 100, H('#3a2a2a')); for (let x = 30; x <= 290; x += 6) { R.rect(x, 8, x + 2, 10, H('#c84a3a')); R.rect(x + 3, 98, x + 5, 100, H('#c84a3a')); }
    for (let y = 12; y < 97; y++) for (let x = 34; x < 287; x++) { const r = hh(x >> 1, y >> 1, 59); R.pset(x, y, (x * 3 + y * 7) % 23 === 0 && r > 0.6 ? H('#8ab8d0') : mez(H('#5a92b8'), H('#3e7aa0'), (y - 12) / 85)); }
    // las costas: Grecia y Macedonia a la izquierda, Asia (Anatolia) a la derecha; islas en medio
    const tierraM = (x, y) => { const gre = x < 104 + Math.sin(y * 0.3) * 8 + (y > 50 ? -14 + Math.sin(y * 0.6) * 10 : 0) - (y > 70 ? 18 : 0); const asia = x > 200 - Math.sin(y * 0.25) * 10 - (y < 40 ? 20 : 0) + (y > 80 ? 16 : 0); const norte = y < 26 - Math.sin(x * 0.05) * 6; const isla = [[150, 58, 6], [168, 74, 5], [130, 80, 4], [178, 46, 4], [146, 90, 5]].some(([a, b, r]) => Math.hypot(x - a, (y - b) * 1.3) < r); return gre || asia || norte || isla; };
    for (let y = 12; y < 97; y++) for (let x = 34; x < 287; x++) if (tierraM(x, y)) { const borde = !tierraM(x - 1, y) || !tierraM(x + 1, y) || !tierraM(x, y - 1) || !tierraM(x, y + 1); R.pset(x, y, borde ? H('#f0e2b0') : hh(x >> 2, y >> 2, 60) > 0.8 ? H('#a8a060') : x > 200 ? H('#c8a868') : H('#b8b070')); }
    for (const [x, y] of [[60, 44], [76, 62], [240, 54], [262, 34], [226, 76]]) { R.poligono([[x - 4, y + 2], [x, y - 3], [x + 4, y + 2]], H('#8a7a5a')); R.pset(x, y - 3, H('#f0f0f0')); }
    R.disco(70, 30, 3, H('#e0b440')); for (let q = 0; q < 8; q++) R.pset(Math.round(70 + Math.cos(q * 0.785) * 5), Math.round(30 + Math.sin(q * 0.785) * 5), H('#e0b440'));
    for (let x = 0; x < 320; x++) { R.pset(x, 106, H('#e8dcc0')); R.pset(x, 107, H('#e8dcc0')); R.pset(x, 108, x % 6 < 3 ? H('#a8302a') : H('#e8dcc0')); }
    R.rect(0, 109, 319, 132, H('#8a2a24')); for (let x = 0; x < 320; x += 40) { R.rect(x, 109, x, 132, H('#5a1a16')); for (let q = 0; q < 5; q++) { const y = 111 + q * 4 + Math.round(hh(x, q, 73) * 3); R.linea(x + 3, y, x + 36, y + Math.round(hh(q, x, 73) * 4) - 2, H('#a8443a')); } } R.rect(0, 132, 319, 136, H('#2a1e1e'));
    for (let x = 0; x < 320; x++) { const y = 141 + Math.round(Math.sin(x * 0.35) * 1.5); R.pset(x, y, H('#5a5050')); R.pset(x, 138, x % 8 < 4 ? H('#6a6050') : H('#c8bca4')); }
    luz(160, 30, 120, 60, H('#ffd890'), 0.12);
    for (let y = 136; y < 180; y++) for (let x = 0; x < 320; x++) { const r = hh(x, y, 61); R.pset(x, y, r > 0.78 ? H('#d0c4ac') : r < 0.1 ? H('#908470') : H('#b4a890')); }
    for (let x = 0; x < 320; x++) { const y = 176 + Math.round(Math.sin(x * 0.35) * 1.5); R.pset(x, y, H('#3a3a44')); }
  }));
  lampara(160, 6, t, 0.5);
  // la flecha de oro de Macedonia a Asia, a puntos, que crece en «cross into Asia»
  { const g = tramo(t, cro - 0.15, asi); for (let k = 0; k <= 30; k++) { const f = k / 30; if (f > g) break; if ((k + Math.floor(t * 6)) % 3 === 2) continue; ps(lerp(74, 236, f), lerp(34, 52, f) - Math.sin(f * Math.PI) * 18, H('#f8d040')); }
    if (g >= 1) { R.poligono([[236, 52], [230, 47], [229, 54]], H('#f8d040')); if (t < asi + 0.9) brillo(240, 50, t, 1.3); } }
  // los divanes con los invitados que se ríen
  klineAtras(6, 84, 144); klineAtras(236, 314, 144);
  for (const [def, x, d, p] of [[EL.arquitectoAM, 20, 1, { M: H('#3e5a8a'), m: H('#2a446a') }], [EL.taloAM, 46, 1, {}], [EL.arquitectoAM, 254, -1, { M: H('#6a3a5a'), m: H('#4a2a40') }], [EL.hefestionJovenAM, 280, -1, {}]]) A(def, x, 144, t, { dir: d, sinSombra: true, sonrisa: t > thi + 0.4, habla: t > nxt ? 0.6 + 0.4 * Math.sin(t * 20) : 0, salto: t > nxt && Math.floor(t * 6 + x) % 2 ? 1 : 0, pal: p });
  klineFrente(6, 84, 144); klineFrente(236, 314, 144);
  // la línea del suelo de un diván al otro: se queda a medias, donde está Filipo, y sale la «X»
  { const g = tramo(t, cou - 0.1, cou + 0.5); for (let x = 90; x < lerp(90, 146, g); x += 4) R.rect(x, 172, x + 1, 172, H('#f8d040')); for (let x = 192; x < 232; x += 4) R.pset(x, 172, H('#8a8070')); if (t > nxt - 0.05) { R.icono('X', 206, 150, H('#c8303a'), K); } }
  // Filipo, sentado en el suelo, mareado; en «can't» intenta levantarse y no puede
  const intenta = t > cant && t < cant + 0.6 ? Math.round(Math.sin((t - cant) / 0.6 * Math.PI) * 4) : 0;
  const f = enSuelo(EL.filipoAM, 142, 172 - intenta, t, { dir: 1, triste: true, piernas: H('#8a2a2a') }); mareo(f.cabeza[0], f.cabeza[1], t);
  A(EL.alejandroJovenAM, 104, 176, t, { dir: 1, dedo: t > thi - 0.1, habla: voz(t), sonrisa: t > cant });
};

// ── 15 · la puerta de la ciudad, de noche: se abre el portón; en «friends» salen los amigos con sus caballos y en
//         «banished» el guardia señala el camino; Alejandro, bajo el arco, los ve irse ─────────────────────────
const m15 = (t) => {
  const fri = @(banquete,70.99), ban = @(banquete,71.47);
  R.copiar(horno('m15f', () => {
    rampa(0, 0, 319, 70, [H('#0e1230'), H('#1a2248'), H('#2a3462')]);
    for (let y = 34; y < 152; y++) for (let x = 0; x < 320; x++) { const f = Math.floor((y - 34) / 8), off = (f % 2) * 12, j = (y - 34) % 8 === 0 || (x + off) % 24 === 0, r = hh(Math.floor((x + off) / 24), f, 62); R.pset(x, y, j ? H('#1e2236') : r > 0.7 ? H('#4a4e64') : r < 0.2 ? H('#363a50') : H('#404458')); }
    for (let x = 0; x < 320; x += 16) R.rect(x, 26, x + 9, 34, H('#404458'));
    for (const tx of [60, 260]) { R.rect(tx - 22, 14, tx + 22, 152, H('#4a4e66')); for (let x = tx - 22; x < tx + 22; x += 11) R.rect(x, 6, x + 6, 14, H('#4a4e66')); R.rect(tx - 2, 50, tx + 2, 62, H('#f8c860')); R.rect(tx - 1, 51, tx + 1, 61, H('#ffe8a0')); for (let y = 14; y < 152; y += 8) R.linea(tx - 22, y, tx + 22, y, H('#2a2e44')); }
    // el arco de la puerta y el pasadizo
    for (let y = 70; y < 152; y++) for (let x = 130; x <= 190; x++) { const dy = y - 100, inArc = y >= 100 || Math.hypot(x - 160, dy) <= 30; if (inArc) R.pset(x, y, mez(H('#0a0a14'), H('#5a3a2a'), Math.max(0, (y - 110) / 50) * (1 - Math.abs(x - 160) / 40))); }
    for (let a = 0; a <= 3.14; a += 0.05) for (let r = 30; r <= 34; r++) R.pset(Math.round(160 + Math.cos(a) * r), Math.round(100 - Math.sin(a) * r), r === 30 ? H('#5a5e78') : H('#4a4e66'));
    for (let y = 152; y < 180; y++) for (let x = 0; x < 320; x++) { const r = hh(x, y, 63); R.pset(x, y, r > 0.9 ? H('#3a3a44') : r < 0.08 ? H('#6a6a72') : H('#4e4c56')); }
    for (let y = 152; y < 180; y++) { const w = 30 + (y - 152) * 2.2; for (let x = Math.round(160 - w); x <= Math.round(160 + w); x++) if (hh(x, y, 64) > 0.3) R.pset(x, y, H('#5e5a60')); }
  }));
  estrellas(t, 26, 65, 40);
  { R.disco(200, 16, 7, H('#f0ecd8')); R.disco(198, 15, 2, H('#d8d2bc')); R.pset(203, 18, H('#d8d2bc')); }
  // las hojas del portón, que se abren al empezar
  const ab = tramo(t, M15 + 0.1, M15 + 0.8);
  for (const d of [-1, 1]) { const w = Math.round(lerp(30, 6, ab)); for (let i = 0; i < w; i++) { const x = 160 + d * (30 - i); R.linea(x, 100 - Math.round(Math.sqrt(Math.max(0, 900 - (30 - i) ** 2))) + 1, x, 151, i % 6 === 0 ? H('#3a2414') : H('#6a4428')); } }
  antorcha(118, 96, t, 0); antorcha(202, 96, t, 1.3);
  // los amigos con sus caballos: dos esperan fuera y en «friends» echan a andar; Ptolomeo sale del arco
  const anda = tramo(t, fri - 0.5, M16 + 0.2);
  const par = (def, p, x0, k, pal) => { const x = Math.round(x0 - anda * 70), c = caballo(x + 30, 160, t + k, { pelo: p, sx: -1, anda: anda > 0 && anda < 1, sombra: { dx: 1, largo: 0.15, a: 0.3, alto: 0.1 } }); const a = A(def, x, 164, t + k, { dir: -1, anda: anda > 0 && anda < 1, triste: true, pal }); const [hx, hy] = c.P(24, -24); R.linea(a.cabeza[0] + 6, a.cabeza[1] + 15, Math.round(hx), Math.round(hy), H('#8a6a3a')); };
  par(EL.ptolomeoJovenAM, 'bayo', 52, 0, { H: H('#1c1424'), T: H('#a85a3a'), t: H('#7a3a2a') });
  par(EL.ptolomeoJovenAM, 'alazan', 112, 0.4, { H: H('#6a4a2a'), T: H('#5a6a9a'), t: H('#3e4a7a') });
  par(EL.ptolomeoJovenAM, "tordo", 170, 0.8, {});
  A(EL.alejandroJovenAM, 226, 158, t, { dir: -1, triste: true });
  A(EL.soldadoAM, 252, 156, t, { dir: -1, dedo: t > ban - 0.1 && t < ban + 1.2, habla: t > ban - 0.1 && t < ban + 0.8 ? 0.6 : 0 });
  // un gato en la muralla y un murciélago
  { const x = 286, y = 33, c = H('#14101a'); R.rect(x - 4, y - 3, x + 3, y, c); R.disco(x + 4, y - 4, 2, c); R.pset(x + 3, y - 7, c); R.pset(x + 5, y - 7, c); R.pset(x + 4, y - 4, H('#f0c040')); R.linea(x - 4, y - 1, x - 7, y + 4 + Math.round(Math.sin(t * 2)), c); }
  { const bx = 100 + Math.sin(t * 1.1) * 50, by = 50 + Math.sin(t * 2.7) * 8, a = Math.floor(t * 12) % 2; ps(bx, by, K); ps(bx - 1, by - a, K); ps(bx - 2, by - 1 + a, K); ps(bx + 1, by - a, K); ps(bx + 2, by - 1 + a, K); }
};

// ── 16 · el camino de noche por la cresta: tres jóvenes a caballo se van de Pela; en «ten years older» Ptolomeo mira
//         atrás y en «Ptolemy» brilla el sol de su escudo ──────────────────────────────────────────────────
const m16 = (t) => {
  const ten = @(banquete,74.73), pto = @(banquete,76.21);
  R.copiar(horno('m16f', () => {
    rampa(0, 0, 319, 179, [H('#0a0e28'), H('#141c40'), H('#22305a'), H('#3a4a74'), H('#3a4a74')]);
    for (let r = 26; r > 10; r -= 4) R.disco(226, 40, r, mez(H('#22305a'), H('#6a7aa8'), (26 - r) / 26 * 0.5));
    R.disco(226, 40, 10, H('#f4f0dc')); R.disco(223, 37, 2, H('#d8d2bc')); R.disco(229, 44, 3, H('#dcd6c0')); R.pset(230, 36, H('#d8d2bc'));
    sierra(2.2, 104, 18, [H('#2a3456'), H('#222a4a'), H('#1a2040')], null, 130);
    // Pela a lo lejos, a la izquierda: la muralla y las ventanas encendidas
    R.rect(12, 108, 74, 118, H('#1a1e36')); for (let x = 12; x < 74; x += 6) R.rect(x, 104, x + 3, 108, H('#1a1e36')); R.rect(36, 98, 48, 108, H('#1a1e36'));
    for (const [x, y] of [[18, 112], [28, 114], [42, 102], [52, 112], [64, 113], [44, 111]]) R.pset(x, y, H('#f8c860'));
    for (let x = 0; x < 320; x++) { const top = Math.round(134 - x * 0.06 + Math.sin(x * 0.03) * 4); for (let y = top; y < 180; y++) R.pset(x, y, hh(x >> 1, y, 66) > 0.9 ? H('#1e2a2a') : y < top + 2 ? H('#3a4a52') : H('#26343a')); }
    for (let x = 0; x < 320; x++) { const yc = Math.round(156 - x * 0.06 + Math.sin(x * 0.03) * 4); for (let y = yc - 3; y <= yc + 4; y++) R.pset(x, y, hh(x, y, 67) > 0.85 ? H('#4a5056') : H('#5a6068')); }
    for (let q = 0; q < 140; q++) { const x = Math.round(hh(q, 1, 74) * 319), y = 140 + Math.round(hh(q, 2, 74) * 39), top = Math.round(156 - x * 0.06 + Math.sin(x * 0.03) * 4); if (Math.abs(y - top) < 6) continue; if (q % 3) { R.linea(x, y, x - 1, y - 3, H('#3a4c4a')); R.linea(x + 1, y, x + 2, y - 3, H('#2e3e3c')); } else { R.rect(x, y, x + 2, y + 1, H('#4a5456')); R.pset(x, y - 1, H('#6a7476')); } }
    // el olivo solitario a la derecha
    { const x = 286, b = 138; R.linea(x, b, x - 2, b - 16, H('#141818')); R.linea(x - 1, b - 10, x + 6, b - 18, H('#141818')); for (const [dx, dy, r] of [[-4, -20, 7], [6, -22, 6], [0, -27, 6], [-10, -16, 4]]) R.disco(x + dx, b + dy, r, H('#1a2424')); }
  }));
  estrellas(t, 100, 68, 80);
  for (let q = 0; q < 8; q++) { const x = 40 + hh(q, 1, 69) * 260 + Math.sin(t * 0.7 + q) * 6, y = 128 + hh(q, 2, 69) * 40 + Math.sin(t * 1.1 + q * 2) * 4; if (Math.sin(t * 3 + q * 1.7) > 0) ps(x, y, H('#d8f070')); }
  { const x = 286, y = 116, p = Math.floor(t * 0.8) % 5 === 0; R.disco(x, y, 2, H('#6a5a4a')); R.pset(x - 1, y - 1, p ? H('#6a5a4a') : H('#f0c040')); R.pset(x + 1, y - 1, p ? H('#6a5a4a') : H('#f0c040')); }
  // los tres jinetes al paso; Ptolomeo delante, con el escudo redondo a la espalda
  const v = lin(t, M16, E.duracion), yy = (x) => Math.round(156 - x * 0.06 + Math.sin(x * 0.03) * 4);
  const J = [[EL.ptolomeoJovenAM, 'tordo', 112, 0, {}], [EL.ptolomeoJovenAM, 'alazan', 58, 0.4, { H: H('#6a4a2a'), T: H('#5a6a9a'), t: H('#3e4a7a') }], [EL.ptolomeoJovenAM, 'bayo', 4, 0.8, { H: H('#1c1424'), T: H('#a85a3a'), t: H('#7a3a2a') }]];
  let esc = null;
  for (const [def, p, x0, k, pal] of J) { const x = Math.round(x0 + v * 96); const c = caballo(x, yy(x), t + k, { pelo: p, anda: true, sombra: { dx: -1, largo: 0.2, a: 0.25, alto: 0.1 }, jinete: { def, o: { pal, dir: k === 0 && t > ten && t < ten + 1.1 ? -1 : 1 } } }); if (k === 0) esc = c.jinete.cabeza; }
  // la luz de la luna y la penumbra azul sobre todo lo de abajo
  for (let y = 96; y < 180; y++) for (let x = 0; x < 320; x++) if (bay(x, y) < 0.5) osc(x, y, 0.22, H('#0a1030'));
  if (esc) { const sx = esc[0] - 9, sy = esc[1] + 13, g = tramo(t, pto - 0.1, pto + 0.3); R.disco(sx, sy, 5, H('#8a6a2a')); R.disco(sx, sy, 4, mez(H('#a8823a'), H('#f8d050'), g)); R.disco(sx, sy, 1, H('#fff0a0')); for (let q = 0; q < 8; q++) ps(sx + Math.cos(q * 0.785) * 3, sy + Math.sin(q * 0.785) * 3, mez(H('#6a4a1e'), H('#fff4c0'), g));
    if (g > 0) { for (let q = 0; q < 16; q++) { const a = q / 16 * 6.283 + t * 0.6, L = 6 + g * (q % 2 ? 5 : 9); R.linea(Math.round(sx + Math.cos(a) * 6), Math.round(sy + Math.sin(a) * 6), Math.round(sx + Math.cos(a) * L), Math.round(sy + Math.sin(a) * L), q % 2 ? H('#f8d050') : H('#fff4c0')); } luz(sx, sy, 22, 18, H('#ffe080'), 0.25 * g); if (t < pto + 0.9) brillo(sx + 8, sy - 8, t, 1.3); } }
};

const efectos = [
  [@(trece,1.98), 'brillo'], [M2 + 0.3, 'pasos'], [@(trece,10.26), 'brillo'], [@(trece,12.30), 'pajaros'], [@(trece,18.16), 'pop'], [@(trece,19.42), 'brillo'],
  [@(trece,21.20), 'chof'], [@(trece,24.85), 'chof'], [@(trece,26.98), 'papel'], [@(trece,29.68), 'papel'], [@(trece,31.10), 'lapiz'],
  [@(trece,35.10), 'vapor'], [@(trece,35.85), 'boing'], [@(trece,36.75), 'whoosh'], [@(trece,37.30), 'brillo'],
  [M9 + 0.15, 'carro'], [@(banquete,42.43), 'rafaga'], [@(banquete,43.89), 'aviso'], [@(banquete,46.15), 'puerta'], [@(banquete,52.75), 'gluglu'],
  [@(banquete,55.73), 'whoosh'], [@(banquete,56.93), 'toc'], [@(banquete,60.21), 'boing'], [@(banquete,61.90), 'publico'],
  [@(banquete,64.00), 'whoosh'], [@(banquete,67.63), 'aviso'], [M15 + 0.15, 'cerrojo'], [@(banquete,73.10), 'pasos'], [@(banquete,76.21), 'brillo'],
];
const año = (t) => (t < M9 ? -343 : t < M10 ? -338 : -337);
T.rodar(E, R, [[0, m1], [M2, m2], [M3, m3], [M4, m4], [M5, m5], [M6, m6], [M7, m7], [M8, m8], [M9, m9], [M10, m10], [M11, m11], [M12, m12], [M13, m13], [M14, m14], [M15, m15], [M16, m16]], { efectos, cartela: '343', año });
"""

E['am-mieza'] = ('Mieza y la boda de Filipo', """// AM-MIEZA (frases 9–10, cartela 343; el año pasa a −338 en Queronea y a −337 en la boda). Dieciséis planos:
// 1. el pórtico del palacio (fondo local): en «thirteen» Filipo raya en la columna la altura del chico; en «father» se
//    vuelve y en «teacher» señala el camino, por donde llega, pequeño, Aristóteles con su mula («?» del chico);
// 2. «the philosopher»: travelling por el camino de Mieza (fondo local): Aristóteles lleva la mula con los estuches; en
//    «boys» le alcanzan los tres chicos y en «Mieza» señala el santuario de la ladera (aro de oro);
// 3. «a sanctuary»: el claro (mieza bosque general, día): los chicos llegan y se sientan en el banco, Hefestión al lado
//    de Alejandro; en «caves» Aristóteles señala la cueva, que se enciende; en «far from» señala lejos;
// 4. «There»: la mesa de ciencias (mieza bosque cerca): el frasco en «medicine», la ramita en «plants», la lira y su
//    música en «poetry»;
// 5. «Hephaestion»: el arroyo (fondo local): Alejandro tira una piedra solo; Hefestión llega y en «at his side» se
//    sienta a su lado; en «brother» tiran juntos y las dos piedras rebotan a la par; la garza pesca;
// 6. «and from his teacher»: INSERTO de la mesa con los brazos canónicos: la manga azul acerca el estuche, en «takes»
//    la mano del chico lo toma, en «copy» se desenrolla el rollo, en «Iliad» sale el dibujo de la nave y en «corrected»
//    el cálamo de Aristóteles marca las correcciones en rojo;
// 7. «which, they say»: la cueva-dormitorio (mieza cueva general): Alejandro lee junto a la lámpara y en «kept» mete el
//    estuche bajo la almohada; en «night» sopla la lámpara y queda la luz de la luna;
// 8. GAG de la almohada (mieza cueva cerca): Atom se sube a dormir en «pillow»; en «next» el rollo se desenrolla y le
//    baja al suelo resbalando; en «dagger» brilla el puñal; en «eighteen» se encoge de hombros;
// 9. «commanding»: Queronea, travelling (fondo local): Alejandro en Bucéfalo al frente de un ala; en «army» se alzan las
//    sarisas de la falange y en «Chaeronea» se despliega el estandarte (nadie cae, no hay sangre);
// 10. «clashes»: el pasillo ante la sala (fondo local): padre e hijo chocan (chispa) y Filipo se va; en «Picture the
//     banquet» se abren las cortinas, sale la música, pasa un criado con la bandeja y en «wedding» llueven pétalos;
// 11. «wedding, in 337»: el brindis (fondo local): Átalo alza la copa en «toasts», bebe y en «legitimate heir» señala a
//     la novia (corona); Alejandro, delante, se enfada y en «at last» salta su «!»;
// 12. «and Alexander throws»: la sala (banquete pela general): la copa vuela por el pasillo, no da a nadie y cae al
//     suelo en «at him»; «!» de los invitados; en «His father» Filipo se revuelve;
// 13. «gets up»: el diván (banquete pela cerca): Filipo se levanta, salta el diván, se tambalea, tropieza con la copa en
//     «trips» y cae sentado en «falls» (estrellitas); en «tells everyone» Alejandro le señala;
// 14. «this man»: el mapa pintado (fondo local): en «cross into Asia» la flecha de oro cruza el mar; en «from one couch
//     to the next» la línea del suelo se queda donde está Filipo («X») y todos se ríen;
// 15. «Soon after»: la puerta de la ciudad de noche (fondo local): se abre el portón; los amigos salen con sus caballos
//     y en «banished» el guardia señala el camino; Alejandro los ve irse;
// 16. «among them»: el camino de la cresta de noche (fondo local): tres jinetes se alejan de Pela; en «ten years older»
//     Ptolomeo mira atrás y en «Ptolemy» brilla el sol de su escudo.
// Sonido: 29 efectos en 77 s, cada uno con su acción.""", COMUN + _en('am-mieza', MIEZA))
