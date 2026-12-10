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
  R.copiar(horno('p12c', () => { rampa(0, 0, 319, 104, [H('#5a7ac0'), H('#8a90c8'), H('#d89a8a'), H('#f0b878'), H('#f8dca0')]); for (let r = 20; r > 0; r -= 3) R.disco(70, 80, r + 3, mez(H('#f0b878'), H('#fff0c0'), 1 - r / 20)); R.disco(70, 80, 10, H('#fff2c0')); R.disco(69, 79, 7, H('#fffce8')); }));
  pasan(t, [[30, 30, 60, 1.6], [200, 18, 50, 2.6], [120, 52, 34, 4.4]], NUBT);
  bandada(t, 260, 44, -10, 4, H('#4a2a3a'));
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
// 1. la galería del palacio (pela palacio cerca): la cuna se mece; en «born» el bebé saca las manitas y Olimpia entra
//    por la puerta del patio y le canta la nana (notas que suben);
// 2. «in Pella»: el reino de montes y caballos (fondo local): el Olimpo nevado, Pela en su colina junto a la laguna, el
//    prado con yeguas que pastan, un potro y, en «horses», tres caballos que cruzan al galope; el pastor señala;
// 3. «that many southern Greeks»: una terraza de mármol del sur (fondo local) con el templo en la colina y un trirreme;
//    un ateniense señala al norte y el otro se ríe; en «look down on» la lechuza de la baranda entorna los ojos;
// 4. «His father»: el patio del palacio (pela palacio general): Filipo sale a la guerra por el portón con su escolta;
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
// 17. «a dark shape»: la sombra del halcón cruza el prado hasta sus patas y se encabrita en «predator»;
// 18. «With the sun»: la mesa del estudio (estudio mesa): Atom pasa la lucerna de detrás del caballito a delante; la
//     sombra salta y en «disappears» desaparece; en «fear goes» el caballito se mece (corazón).
// Sonido: 25 efectos en 91 s, cada uno con su acción.""", COMUN + _en('am-pela', PELA))
