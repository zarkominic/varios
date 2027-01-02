"""Ep53 · borrador de escenas, grupo S3: am-rey (frases 11–13) y am-gordio (frases 14–16).

Los instantes se escriben como @(marca,segundos de escena) y se traducen a en('marca', fracción) con las marcas reales
de atomo/plato/escenas/marcas-ep53.json (así cada plano corta en la palabra inglesa que toca).
Las piezas comunes del principio (rampa, nubes, sierras, prado, tierra, matas, caballo…) son las del grupo S2
(escenas2.py), copiadas tal cual; debajo, las propias de este grupo (tumbado, sentado, arrodillado, sombraActor, la
tinaja, el perrito, la lanza, la corona, la espada, el arco, las tijeras, sillares, columnas, casas, trirremes…).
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
// (grupo S3: las nubes y las bandadas nunca suben por encima de y 54, para que el rincón de Atom quede en calma)
const ALTO = (y) => (y < 54 ? 54 + (Math.round(y) % 4) * 4 : y);
const pasan = (t, lista, tono, clip) => { for (const [x0, y0, w, v] of lista) { const y = ALTO(y0); nube((((x0 + t * v) % 420) + 420) % 420 - 60, y, w, tono, clip); } };
const pajaro = (x, y, t, col = H('#2a2430')) => { x = Math.round(x); y = Math.round(y); const a = Math.floor(t * 9 + x * 0.3) % 2; R.pset(x, y, col); R.pset(x + 1, y, col); R.pset(x + 2, y - 1 + a * 2, col); R.pset(x - 1, y - 1 + a * 2, col); R.pset(x + 3, y - 2 + a * 3, col); R.pset(x - 2, y - 2 + a * 3, col); };
const bandada = (t, x0, yb, v, n = 4, col) => { const y0 = ALTO(yb); for (let k = 0; k < n; k++) pajaro((((x0 + t * v + k * 9) % 380) + 380) % 380 - 30, y0 + (k % 2) * 4 + Math.sin(t * 1.3 + k) * 2, t + k * 0.3, col); };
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
// ── piezas propias del grupo S3 (am-rey y am-gordio) ─────────────────────────────────────────────────────────────
import { c_oveja } from '/atomo/plato/escenas/si-comun.js';
const rd = Math.round;
const mov = (t, t0, t1, a, b) => lerp(a, b, ease(lin(t, t0, t1)));
const habla = (t, a, b, f = 7) => t > a && t < b && Math.sin(t * f) > -0.2;
// un búfer de trabajo para capturar un actor y volver a pintarlo (tumbado, su sombra proyectada)
const TMP = R.nuevo();
const captura = (def, t, o = {}) => { if (TMP.fill) TMP.fill(0); else for (let i = 0; i < 57600; i++) TMP[i] = 0; const prev = R.usar(TMP); R.actor(def, 100, 100, t, { dir: 1, ...o }); R.usar(prev);
  const px = []; for (let y = 62; y <= 101; y++) for (let x = 90; x <= 126; x++) { const c = TMP[y * 320 + x]; if (c) px.push([x - 100, y - 100, c]); } return px; };
// la sombra proyectada de un actor en el suelo (dx ±1 hacia donde cae, largo × la altura), con su sombra de contacto
const sombraActor = (def, x, suelo, t, o, dx, largo, a = 0.36, alto = 0.2) => { const vis = new Set();
  for (const [i, j] of captura(def, t, o)) { const h = -j, X = rd(x + i + dx * h * largo), Y = rd(suelo + 1 + h * alto); for (const d of [0, 1]) { const q = (X + d) * 512 + Y; if (vis.has(q)) continue; vis.add(q); osc(X + d, Y, a); } } };
// un actor tumbado boca arriba: la cabeza a la izquierda (cab −1) o a la derecha (cab 1); (x, y) = la punta de la cabeza
// y el suelo; ocupa unos 26 × 15 px
const tumbado = (def, x, y, t, o = {}, cab = -1) => { const px = captura(def, t, { ...o, quieto: true, dir: 1 });
  for (let i = -2; i <= 27; i++) osc(cab < 0 ? x + i : x - i, y + 1, 0.4 * (1 - Math.abs(i - 12) / 16));
  for (const [i, j, c] of px) { const k = j + 25; R.pset(cab < 0 ? x + k : x - k, y - i, c); } };
// sentado en un asiento cuyo canto está en yA (el asiento tapa las piernas: se guarda y se repone lo de debajo) con las
// rodillas hacia dir; col: el color de la ropa del regazo
const sentado = (def, x, yA, t, o = {}, col = H('#6a5a4a')) => { const g = []; for (let y = yA + 1; y <= yA + 9; y++) for (let i = -1; i <= 16; i++) g.push([x + i, y, R.pget(x + i, y)]);
  const r = R.actor(def, x, yA + 5, t, o); for (const [px, py, c] of g) R.pset(px, py, c);
  const d = o.dir ?? 1, X = (i) => (d > 0 ? x + i : x + 14 - i); for (let i = 3; i <= 15; i++) { R.pset(X(i), yA - 2, i === 15 ? K : col); R.pset(X(i), yA - 1, i === 15 ? K : mez(col, K, 0.25)); R.pset(X(i), yA, K); } R.pset(X(15), yA - 3, K);
  return r; };
// de rodillas (el actor se hunde 6 px y se repone lo de debajo; muslo doblado y el borde del vestido en el suelo)
const arrodillado = (def, x, suelo, t, o = {}, col = H('#6a2a3a'), hunde = 6) => { const g = []; for (let y = suelo - 2; y <= suelo + 8; y++) for (let i = -2; i <= 17; i++) g.push([x + i, y, R.pget(x + i, y)]);
  const r = R.actor(def, x, suelo + hunde, t, o); for (const [px, py, c] of g) R.pset(px, py, c);
  const d = o.dir ?? 1, X = (i) => (d > 0 ? x + i : x + 14 - i), w = Math.round(hunde * 2);
  for (let i = 0; i <= 12 + (hunde > 3 ? 2 : 0); i++) { R.pset(X(i), suelo - 2, K); R.pset(X(i), suelo - 1, i > 11 ? K : col); R.pset(X(i), suelo, i > 11 ? K : mez(col, K, 0.3)); }
  for (let i = -1; i <= 15; i++) R.pset(X(i), suelo + 1, mez(R.pget(X(i), suelo + 1), K, 0.4));
  return r; };
// lo que se coge con la mano: lanza, espada, corona de laurel, arco, copa, cuenco, tijeras
const LANZA = [H('#8a6a3a'), H('#c8c8d0'), H('#5a4024')];
const lanza = (x0, y0, x1, y1) => { R.linea(rd(x0), rd(y0), rd(x1), rd(y1), LANZA[0]); R.linea(rd(x0), rd(y0) + 1, rd(x1), rd(y1) + 1, LANZA[2]); const dx = x1 - x0, dy = y1 - y0, n = Math.hypot(dx, dy) || 1; for (let k = 0; k < 4; k++) R.pset(rd(x1 + dx / n * k), rd(y1 + dy / n * k), LANZA[1]); R.pset(rd(x1 + dx / n * 4), rd(y1 + dy / n * 4), H('#f4f4f8')); };
const corona = (x, y, s = 1, t = 0) => { x = rd(x); y = rd(y); const r = 4 * s; for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283 - 1.57; if (Math.abs(a - 1.57) < 0.4) continue; const X = rd(x + Math.cos(a) * r), Y = rd(y + Math.sin(a) * r * 0.9); R.pset(X, Y, H('#2e6a24')); R.pset(X + (k % 2 ? 1 : -1), Y - 1, k % 3 ? H('#5aa83a') : H('#8ad06a')); }
  R.pset(x - 1, y + r, H('#c83a3a')); R.pset(x + 1, y + r, H('#c83a3a')); R.pset(x - 1, y + r + 1 + rd(Math.sin(t * 4)), H('#a82a2a')); R.pset(x + 2, y + r + 1, H('#a82a2a')); };
const espada = (x, y, ang, brillo = 0) => { const L = 12, ca = Math.cos(ang), sa = Math.sin(ang); for (let k = 0; k <= L; k++) { R.pset(rd(x + ca * k), rd(y + sa * k), k < 3 ? H('#6a4a2a') : H('#d8dce4')); if (k > 3) R.pset(rd(x + ca * k - sa), rd(y + sa * k + ca), H('#9aa0ac')); }
  R.linea(rd(x + ca * 3 - sa * 2), rd(y + sa * 3 + ca * 2), rd(x + ca * 3 + sa * 2), rd(y + sa * 3 - ca * 2), H('#c89a4a'));
  if (brillo > 0) { const bx = rd(x + ca * L), by = rd(y + sa * L), r = rd(2 + brillo * 4); R.linea(bx - r, by, bx + r, by, H('#fffbe0')); R.linea(bx, by - r, bx, by + r, H('#fffbe0')); R.pset(bx, by, H('#ffffff')); } };
const arco = (x, y, s = 1) => { for (let k = -5; k <= 5; k++) { const yy = rd(y + k * s), xx = rd(x - Math.cos(k / 5 * 1.3) * 3 * s); R.pset(xx, yy, H('#6a3a1a')); R.pset(xx - 1, yy, H('#a8743a')); } R.linea(rd(x), rd(y - 5 * s), rd(x), rd(y + 5 * s), H('#e8e0d0')); R.pset(rd(x - 3 * s), rd(y), H('#e0b440')); };
const tijeras = (x, y, abre) => { x = rd(x); y = rd(y); const a = 0.15 + abre * 0.5; for (const sg of [-1, 1]) { for (let k = 0; k < 9; k++) R.pset(rd(x + Math.cos(sg * a) * k), rd(y + Math.sin(sg * a) * k), H('#c8ccd8')); R.disco(rd(x - Math.cos(sg * a) * 3), rd(y - Math.sin(sg * a) * 3), 2, H('#d83a3a')); R.pset(rd(x - Math.cos(sg * a) * 3), rd(y - Math.sin(sg * a) * 3), H('#f4eedc')); } R.pset(x, y, H('#5a5a64')); };
// un perrito a la escala de los chibis (unos 15 × 10 px): o.dir, o.anda, o.duerme, o.color
const perrito = (x, suelo, t, o = {}) => { x = rd(x); const d = o.dir ?? 1, X = (i) => (d > 0 ? x + i : x - i), c = o.color ?? H('#b08050'), cS = mez(c, K, 0.35), cL = mez(c, H('#ffffff'), 0.3);
  sombraPie(x + d * 7, suelo, 7, 0.35);
  if (o.duerme) { for (let j = 0; j < 5; j++) for (let i = 0; i < 14; i++) { const e = ((i - 7) / 7) ** 2 + ((j - 3) / 3) ** 2; if (e < 1) R.pset(X(i), suelo - 5 + j, j < 1 ? cL : e > 0.6 ? cS : c); } R.disco(X(13), suelo - 3, 2, c); R.pset(X(14), suelo - 3, K); R.pset(X(12), suelo - 5, cS); R.linea(X(0), suelo - 2, X(-2), suelo - 1 - rd(Math.sin(t * 1.5)), cS);
    if (Math.sin(t * 1.3) > 0.6) { R.pset(X(14), suelo - 9, H('#ffffff')); R.pset(X(15), suelo - 10, H('#ffffff')); } return; }
  const p = o.anda ? Math.floor(t * 8) % 2 : 0, b = o.anda && p ? 1 : 0;
  for (const [i, f] of [[2, p], [4, 1 - p], [10, p], [12, 1 - p]]) R.linea(X(i), suelo - 4 - b, X(i + (o.anda ? f * 2 - 1 : 0)), suelo, cS);
  R.rect(Math.min(X(1), X(13)), suelo - 8 - b, Math.max(X(1), X(13)), suelo - 4 - b, c); R.linea(X(1), suelo - 8 - b, X(13), suelo - 8 - b, cL); R.linea(X(1), suelo - 4 - b, X(13), suelo - 4 - b, cS);
  const hy = suelo - 11 - b; R.rect(Math.min(X(12), X(16)), hy, Math.max(X(12), X(16)), hy + 4, c); R.pset(X(17), hy + 2, c); R.pset(X(18), hy + 2, K); R.pset(X(15), hy + 1, K); R.pset(X(12), hy - 1, cS); R.pset(X(13), hy - 1, cS); R.pset(X(12), hy + 5, cS);
  const w = rd(Math.sin(t * (o.anda ? 14 : 8)) * 2); R.linea(X(0), suelo - 7 - b, X(-2), suelo - 10 - b + w, c);
  if (o.ladra) { R.pset(X(19), hy, H('#ffffff')); R.pset(X(20), hy - 1, H('#ffffff')); } };
// gente pequeña lejana (7–9 px): cabeza, túnica y piernas que andan
const gentecilla = (x, suelo, t, col, k = 0, anda = true, dir = 1) => { x = rd(x); suelo = rd(suelo); const p = anda ? Math.floor(t * 6 + k) % 2 : 0;
  R.pset(x - 1 + p, suelo, K); R.pset(x + 1 - p, suelo, K); R.rect(x - 1, suelo - 5, x + 1, suelo - 1, col); R.pset(x + (dir > 0 ? 1 : -1), suelo - 4, mez(col, K, 0.4));
  R.rect(x - 1, suelo - 8, x, suelo - 6, H('#c8906a')); R.pset(x - 1 + (dir > 0 ? 0 : 1), suelo - 8, H('#3a2a20')); osc(x, suelo + 1, 0.3); };
// un muro de sillares con juntas, luz, sombra, manchas y líquenes
const sillares = (x0, y0, x1, y1, [cL, c, cS], k = 0, h = 6, w = 14) => { for (let y = y0; y <= y1; y++) { const f = Math.floor((y - y0) / h), off = (f % 2) * (w >> 1);
  for (let x = x0; x <= x1; x++) { const jx = (x - x0 + off) % w, jy = (y - y0) % h, id = Math.floor((x - x0 + off) / w) * 31 + f * 17; let col = jy === h - 1 || jx === w - 1 ? cS : jy === 0 ? cL : c;
    if (col === c) { const r = hh(x, y, k); if (r > 0.94) col = mez(c, cS, 0.5); else if (r < 0.04) col = mez(c, cL, 0.6); else if (hh(id, 3, k) > 0.78) col = mez(c, cS, 0.16); else if (hh(id, 5, k) > 0.9) col = mez(c, H('#7a9a5a'), 0.25); }
    R.pset(x, y, col); } } };
// columna dórica con estrías, luz a la izquierda, capitel y basa
const columna = (x, y0, y1, w, [cL, c, cS], cap = true) => { for (let y = y0; y <= y1; y++) for (let i = 0; i < w; i++) { const u = i / Math.max(1, w - 1); R.pset(x + i, y, u < 0.22 ? cL : u > 0.72 ? cS : (i % 3 === 1 ? mez(c, cS, 0.3) : c)); }
  if (cap) { R.rect(x - 2, y0 - 4, x + w + 1, y0 - 2, c); R.rect(x - 2, y0 - 4, x + w + 1, y0 - 4, cL); R.rect(x - 1, y0 - 1, x + w, y0 - 1, cS); R.rect(x - 2, y1 + 1, x + w + 1, y1 + 2, cS); R.rect(x - 2, y1 + 1, x + w + 1, y1 + 1, c); } };
// tejado de tejas a dos aguas visto de frente (x0–x1 el alero, y la cumbrera, h la caída)
const tejado = (x0, y, x1, h, [cL, c, cS]) => { const m = (x0 + x1) / 2; for (let j = 0; j <= h; j++) { const a = rd(m - (m - x0) * j / h), b = rd(m + (x1 - m) * j / h); for (let x = a; x <= b; x++) R.pset(x, y + j, j === h ? cS : (x + (j >> 1) * 2) % 4 === 0 ? cS : x < m ? cL : c); } };
// una casa griega de adobe encalado con tejado, puerta y ventanuco
const casa = (x, base, w, h, k, [pL, p, pS] = [H('#f4ecd8'), H('#e0d4b8'), H('#b8a888')], tej = [H('#d06a44'), H('#b04a30'), H('#7a3020')]) => {
  for (let y = base - h; y <= base; y++) for (let i = 0; i < w; i++) R.pset(x + i, y, i > w - 4 ? pS : hh(x + i, y, k) > 0.95 ? pS : y < base - h + 2 ? pL : p);
  tejado(x - 2, base - h - Math.ceil(w / 4), x + w + 1, Math.ceil(w / 4), tej);
  const pu = x + 2 + rd(hh(k, 1) * (w - 9)); R.rect(pu, base - 7, pu + 3, base, H('#5a3a24')); R.rect(pu, base - 7, pu + 3, base - 7, H('#3a2414'));
  if (w > 12) { const v = x + w - 7; R.rect(v, base - h + 3, v + 2, base - h + 5, H('#3a2a24')); R.pset(v, base - h + 6, pS); } };
// el agua: olas que se mueven (rayitas claras) y destellos, dentro de un rectángulo
const olas = (x0, y0, x1, y1, t, cL, cB, k = 0, n = 40, v = 5) => { const W = x1 - x0; for (let q = 0; q < n; q++) { const y = y0 + rd(hh(q, 1, k) * (y1 - y0)), p = (y - y0) / Math.max(1, y1 - y0), w = 2 + rd(p * 5);
  const x = x0 + ((((hh(q, 2, k) * W + t * v * (0.4 + p)) % W) + W) % W); for (let i = 0; i < w; i++) if (x + i <= x1) R.pset(rd(x + i), y, cL); if (Math.sin(t * 3 + q) > 0.92) R.pset(rd(x + w / 2), y - 1, cB); } };
// una guirnalda de laurel con flores que cuelga entre dos puntos y se mece
const guirnalda = (x0, y0, x1, y1, t, cae = 8, k = 0) => { const n = Math.max(8, rd(Math.abs(x1 - x0) / 2)); for (let q = 0; q <= n; q++) { const u = q / n, x = rd(lerp(x0, x1, u)), y = rd(lerp(y0, y1, u) + Math.sin(u * Math.PI) * (cae + Math.sin(t * 1.6 + k) * 1.2));
  R.pset(x, y, H('#2e6a24')); R.pset(x, y + 1, H('#1e4a18')); if (q % 2) R.pset(x, y - 1, H('#5aa83a')); if (q % 5 === 2) { R.pset(x, y + 2, q % 10 === 2 ? H('#e84a4a') : H('#f8f0d8')); } } };
// una tinaja (pithos) de barro tumbada, con su boca oscura a un lado (bo −1 izquierda, 1 derecha)
const tinaja = (x, suelo, s = 1, bo = -1) => { const w = rd(17 * s), h = rd(11 * s), cy = suelo - h; sombraPie(x, suelo, w + 2, 0.45);
  for (let j = -h; j <= h; j++) for (let i = -w; i <= w; i++) { const e = (i / w) ** 2 + (j / h) ** 2; if (e > 1) continue; const lu = -j / h * 0.6 - i / w * 0.2;
    R.pset(x + i, cy + j, e > 0.82 ? H('#7a3a1e') : lu > 0.35 ? H('#d88a54') : lu < -0.3 ? H('#8a4626') : (Math.abs(i) % rd(7 * s) === 0 ? H('#9a5030') : H('#b8673c'))); }
  for (let j = -h + 2; j <= h - 2; j += rd(5 * s)) for (let i = -w + 3; i <= w - 3; i++) if ((i / w) ** 2 + (j / h) ** 2 < 0.9 && (i + j) % 3 === 0) R.pset(x + i, cy + j, H('#7a3a1e'));
  const mx = x + bo * (w - 2); for (let j = -rd(h * 0.7); j <= rd(h * 0.7); j++) for (let i = -rd(4 * s); i <= rd(4 * s); i++) if ((i / (4 * s)) ** 2 + (j / (h * 0.7)) ** 2 < 1) R.pset(mx + i, cy + j, Math.abs(j) > h * 0.55 || Math.abs(i) > 3 * s ? H('#c8784a') : H('#2a1810')); };
// un trirreme visto desde arriba (para la vista aérea del estrecho): casco, remos que bogan, vela y estela
const trirremeArriba = (x, y, t, s = 1, vela = H('#e8dcc0'), k = 0) => { x = rd(x); y = rd(y); const L = rd(11 * s);
  for (let i = 0; i < 10; i += 2) { const c = i < 4 ? H('#a8d0e8') : H('#6aa4cc'); R.pset(x - 1 - (i >> 2), y - L - 2 - i, c); R.pset(x + 1 + (i >> 2), y - L - 2 - i, c); R.pset(x, y - L - 3 - i, H('#5a98c4')); }
  const r = Math.sin(t * 6 + k) * 1.5; for (let j = -L + 2; j <= L - 3; j += 2) { R.pset(rd(x - 3 - Math.abs(r)), y + j + rd(r * 0.5), H('#d8c8a0')); R.pset(rd(x - 4 - Math.abs(r)), y + j + rd(r), H('#d8c8a0')); R.pset(rd(x + 3 + Math.abs(r)), y + j + rd(r * 0.5), H('#d8c8a0')); R.pset(rd(x + 4 + Math.abs(r)), y + j + rd(r), H('#d8c8a0')); }
  for (let j = -L; j <= L; j++) { const w = j > L - 3 ? 0 : j < -L + 2 ? 1 : 2; R.rect(x - w, y + j, x + w, y + j, j < -L + 3 ? H('#5a3418') : H('#8a5a30')); R.pset(x - w, y + j, H('#4a2a14')); R.pset(x + w, y + j, H('#4a2a14')); }
  R.rect(x - 4, y - 2, x + 4, y + 1, vela); R.rect(x - 4, y + 1, x + 4, y + 1, mez(vela, K, 0.3)); R.pset(x, y - 1, H('#c83a3a')); R.pset(x, y + L, H('#ffffff')); };
// sentado en el suelo con las piernas estiradas hacia dir (las piernas de pie se tapan con lo que había debajo)
const sentadoSuelo = (def, x, suelo, t, o = {}, col = H('#7a6040'), pie = H('#c08a5a')) => { const g = []; for (let y = suelo - 6; y <= suelo + 1; y++) for (let i = -1; i <= 16; i++) g.push([x + i, y, R.pget(x + i, y)]);
  const r = R.actor(def, x, suelo + 5, t, o); for (const [px, py, c] of g) R.pset(px, py, c);
  const d = o.dir ?? 1, X = (i) => (d > 0 ? x + i : x + 14 - i);
  for (let i = 2; i <= 19; i++) { R.pset(X(i), suelo - 4, i === 19 ? K : col); R.pset(X(i), suelo - 3, i > 16 ? pie : mez(col, K, 0.2)); R.pset(X(i), suelo - 2, i > 16 ? pie : mez(col, K, 0.35)); R.pset(X(i), suelo - 1, K); }
  R.pset(X(20), suelo - 3, K); R.pset(X(20), suelo - 2, K); for (let i = 0; i <= 20; i++) osc(X(i), suelo, 0.38);
  return r; };
// una nota o un destello que sube (para la flauta y la fiesta)
const chispas = (x, y, t, n = 6, k = 0, cols = [H('#fff4b0'), H('#f0a040'), H('#e85a2a')]) => { for (let q = 0; q < n; q++) { const f = ((t * 0.9 + hh(q, 1, k)) % 1), xx = x + Math.sin(q * 2.1 + t * 2) * 6 * f + (hh(q, 2, k) - 0.5) * 8, yy = y - f * 26; R.pset(rd(xx), rd(yy), cols[q % 3]); } };
"""

E = {}

# ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
REY = r"""
// ── los cortes (en la palabra inglesa que toca) ──
const P2 = @(egas,6.52), P3 = @(egas,12.86), P4 = @(egas,17.74), P5 = @(egas,23.24), P6 = @(egas,30.40);
const P7 = @(diogenes,36.18), P8 = @(diogenes,40.24), P9 = @(diogenes,46.92), P10 = @(diogenes,52.50), P11 = @(diogenes,57.54);
const P12 = @(estrecho,61.40), P13 = @(estrecho,66.81), P14 = @(estrecho,72.15), P15 = @(estrecho,76.31), P16 = @(estrecho,83.49), P17 = @(estrecho,89.99);
const NOVIA = { T: H('#f6f2e8'), t: H('#d8d0c0'), A: H('#e0a030'), a: H('#b87a20') };
const NOVIO = { M: H('#3a6aa8'), m: H('#284e80'), T: H('#f0e8d4') };
const GRIEGO = [{ M: H('#3e7a5a'), m: H('#2a5a40') }, { M: H('#a83a3a'), m: H('#7a2828') }, { M: H('#c8902e'), m: H('#a06e20') }, { M: H('#5a5aa8'), m: H('#40407a') }, { M: H('#8a5aa8'), m: H('#6a3a88') }];

// ── 1 · Egas, la mañana de la boda: el patio del palacio con guirnaldas; Filipo cruza hacia el portón ────────────
const p1 = (t) => {
  const o = { encuadre: 'palacio', camara: 'general', luz: 'dia', mece: 0.2 }; T.pela(R, t, o);
  for (const [a, b] of [[51, 87], [89, 125], [165, 201], [203, 239], [241, 277]]) guirnalda(a, 77, b, 77, t, 6, a);
  const walks = @(egas,5.18), sale = 2.0;
  // los novios junto a la fuente: la novia saluda a los invitados; el novio le da la mano
  A(EL.taloAM, 150, 140, t, { dir: 1, pal: NOVIO, sonrisa: true, habla: habla(t, 2.6, 3.6) });
  A(EL.olimpiaAM, 166, 141, t, { dir: -1, pal: NOVIA, sonrisa: true, dedo: t > walks - 0.3 && t < walks + 0.9 });
  // un criado cruza por detrás con un ánfora de vino
  { const u = lin(t, 0.4, 6.4), x = lerp(60, 250, u); const r = A(EL.artesanoAM, x, 134, t, { dir: 1, anda: u > 0 && u < 1, sostiene: true }); const [mx, my] = r.mano; R.rect(mx - 2, my - 7, mx + 2, my, H('#b8673c')); R.rect(mx - 1, my - 9, mx + 1, my - 8, H('#8a4626')); R.pset(mx - 1, my - 6, H('#d88a54')); }
  // invitados que llegan de toda Grecia por el portón, con regalos
  { const u = lin(t, 0.8, 4.2), x = lerp(52, 96, u); A(EL.comercianteAM, x, 160, t, { dir: 1, anda: u > 0 && u < 1, dedo: t > walks && t < walks + 1, sorpresa: t > walks - 0.2 && t < walks + 0.4 }); }
  A(EL.arquitectoAM, 118, 152, t, { dir: t > walks - 0.6 ? 1 : -1, pal: GRIEGO[0], habla: habla(t, 1.2, 2.6), sonrisa: t > walks, dedo: t > walks + 0.2 && t < walks + 1.2 });
  // Filipo, de rojo, sale de su casa y cruza el patio hacia el portón (en «walks»), con la guardia lejos detrás
  const u = lin(t, sale, P2 + 0.2), fx = lerp(262, 136, ease(u));
  A(EL.filipoAM, fx, 166, t, { dir: -1, anda: u > 0 && u < 1, sonrisa: t > walks, dedo: t > walks + 0.3 && t < walks + 1.1 });
  for (const [k, dx] of [[0, 52], [1, 70]]) { const v = lin(t, sale + 1.6, P2 + 1.4), x = lerp(300, 214, ease(v)) + dx - 52; if (x < 318) A(EL.soldadoAM, x, 162 + k * 6, t, { dir: -1, anda: v > 0 && v < 1 }); }
  T.pelaDelante(R, t, o);
};

// ── 2 · el teatro, la orquesta: la procesión de los dioses; Filipo entra solo por la puerta y saluda ──────────────
const p2 = (t) => {
  const o = { camara: 'cerca', luz: 'alba', publico: 1, procesion: 0.08 + 0.84 * lin(t, P2, P3) }; T.egas(R, t, o);
  const wedding = @(egas,9.18), guests = @(egas,10.72);
  // invitados de honor en los tronos (los dos del centro, los novios)
  sentado(EL.taloAM, 52, 133, t, { dir: 1, pal: GRIEGO[1], sonrisa: t > guests, habla: habla(t, P2 + 0.5, P2 + 1.6) }, H('#7a2828'));
  sentado(EL.arquitectoAM, 88, 133, t, { dir: 1, pal: GRIEGO[3], dedo: t > guests && t < guests + 0.9 }, H('#40407a'));
  sentado(EL.taloAM, 160, 133, t, { dir: 1, pal: NOVIO, sonrisa: true }, H('#284e80'));
  sentado(EL.olimpiaAM, 196, 133, t, { dir: -1, pal: NOVIA, sonrisa: t > wedding, dedo: t > wedding && t < wedding + 1 }, H('#d8d0c0'));
  sentado(EL.adivinoAM, 232, 133, t, { dir: -1, sonrisa: t > guests }, H('#c8bc9a'));
  // Filipo entra por la puerta de la derecha, avanza y abre los brazos a los invitados
  const u = lin(t, P2 + 0.25, wedding + 0.4), fx = lerp(292, 182, ease(u));
  A(EL.filipoAM, fx, 166, t, { dir: -1, anda: u > 0 && u < 1, brazos: t > guests - 0.2 && t < guests + 1.4, sonrisa: t > wedding, habla: habla(t, wedding - 0.4, wedding + 0.8) });
};

// ── 3 · el teatro lleno desde arriba: en «bodyguards» se arma un revuelo en la entrada y la gente se levanta ────────
const p3 = (t) => {
  const kills = @(egas,14.44), alb = lin(t, @(egas,13.66), @(egas,16.0));
  const o = { camara: 'general', luz: 'alba', publico: 1, alboroto: alb, procesion: 1 }; T.egas(R, t, o);
  // las palomas del teatro levantan el vuelo
  if (t > kills) for (let k = 0; k < 6; k++) { const f = Math.min(1, (t - kills) * 0.5 + k * 0.03); pajaro(104 + k * 7 - f * 70, 112 - f * 80 - (k % 2) * 5, t + k, H('#e8e4dc')); }
  // dos invitados en el mirador de hierba: charlan, y en «kills» se sobresaltan y señalan la entrada
  const ss = t > kills + 0.1;
  A(EL.comercianteAM, 244, 176, t, { dir: -1, habla: !ss && habla(t, P3, kills), sorpresa: ss && t < kills + 1.5, salto: ss && t < kills + 0.4 ? 2 : 0, dedo: t > kills + 0.5 });
  A(EL.arquitectoAM, 262, 174, t, { dir: -1, pal: GRIEGO[2], sorpresa: t > kills + 0.3, salto: t > kills + 0.3 && t < kills + 0.7 ? 2 : 0 });
  if (t > kills + 0.4 && t < P4 - 0.4) R.bocadillo(258, 140, {});
  // la polvareda y el empujón en la entrada del teatro
  if (alb > 0) for (let k = 0; k < 7; k++) { const f = (t * 0.9 + k / 7) % 1; R.disco(rd(104 + Math.cos(k * 1.9) * (4 + f * 16)), rd(118 - f * 14 - (k % 2) * 3), rd(2 + f * 4), mez(H('#e8dcc4'), H('#b8a888'), f)); }
  if (t > kills + 0.2 && t < P4 - 0.3) for (const [x, y, k] of [[136, 92, 0], [74, 100, 1], [176, 80, 2]]) if (t > kills + 0.2 + k * 0.25) R.icono('!', x, rd(y - Math.abs(Math.sin(t * 5 + k)) * 2), H('#ffffff'), H('#5a2a2a'));
};

// ── 4 · las gradas vacías al atardecer: Alejandro solo; «20»; en «watching him» se levanta: la guardia le mira ─────
const p4 = (t) => {
  const o = { camara: 'gradas', luz: 'tarde', publico: 0 }; T.egas(R, t, o);
  const veinte = @(egas,20.24), mira = @(egas,21.40);
  // abajo, en la orquesta, Hefestión, Ptolomeo y un soldado le miran desde el suelo
  for (const [d, x, k] of [[EL.soldadoAM, 12, 0], [EL.ptolomeoAM, 30, 1], [EL.hefestionAM, 48, 2]]) A(d, x, 176, t, { dir: 1, dedo: k === 1 && t > mira && t < mira + 1, sonrisa: k === 2 && t > mira + 0.6 });
  if (t < mira) sentado(EL.alejandroJovenAM, 172, 145, t, { dir: -1, triste: true }, H('#4e1e5a'));
  else A(EL.alejandroJovenAM, 172, 145, t, { dir: -1, salto: t < mira + 0.25 ? 2 : 0, sorpresa: t < mira + 0.7 });
  if (t > veinte) { const e = lin(t, veinte, veinte + 0.3); R.numero('20', 196, rd(126 - e * 6), { tam: 8, centro: true }); }
};

// ── 5 · Atenas celebra: la Acrópolis al atardecer, el corro que baila alrededor del altar; el estandarte al fuego ───
const SOL5 = [54, 90];
const p5 = (t) => {
  R.copiar(horno('p5c', () => { R.rect(0, 0, 319, 47, H('#3a2a5a')); for (let y = 0; y < 48; y++) for (let x = 0; x < 320; x++) if (hh(x >> 1, y >> 1, 67) > 0.55 - y / 200) R.pset(x, y, mez(H('#3a2a5a'), H('#6a3a6a'), 0.08 + y / 260)); for (let q = 0; q < 14; q++) { const x = rd(hh(q, 1, 66) * 250), y = 4 + rd(hh(q, 2, 66) * 38); R.pset(x, y, mez(H('#3a2a5a'), H('#f8f0e0'), 0.3)); } rampa(0, 48, 319, 104, [H('#3a2a5a'), H('#6a3a6a'), H('#b85a5a'), H('#e8905a'), H('#f8c878')]);
    for (let r = 16; r > 0; r -= 3) R.disco(SOL5[0], SOL5[1], r + 5, mez(H('#f8c878'), H('#fff4c8'), 1 - r / 16)); R.disco(SOL5[0], SOL5[1], 8, H('#fff8d8')); }));
  pasan(t, [[20, 28, 50, 1.8], [190, 18, 60, 1.1], [120, 52, 34, 3.6], [300, 40, 40, 2.6]], NUBT);
  bandada(t, 230, 34, -8, 3, H('#3a2430'));
  pegar(horno('p5t', () => {
    sierra(2.2, 88, 18, [H('#8a6a8a'), H('#6a5078'), H('#4e3a62')], null, 110);
    // la roca de la Acrópolis con el Partenón dorado por el sol
    for (let x = 120; x <= 319; x++) { const top = rd(64 + 10 * Math.abs(Math.sin((x - 120) / 180 * Math.PI) - 1) + hh(x >> 2, 1, 3) * 4); for (let y = top; y <= 112; y++) R.pset(x, y, hh(x, y, 4) > 0.9 ? H('#7a5a48') : x < 160 ? H('#c89a72') : y < top + 3 ? H('#d8aa80') : H('#a87a5a')); }
    R.rect(172, 58, 262, 63, H('#f4dcb0')); R.rect(172, 63, 262, 64, H('#a87a5a'));
    for (let x = 175; x <= 258; x += 7) columna(x, 44, 57, 3, [H('#fff0d0'), H('#f0d4a0'), H('#b8946a')], false);
    R.rect(170, 40, 264, 43, H('#f0d4a0')); R.rect(170, 40, 264, 40, H('#fff0d0'));
    for (let j = 0; j < 8; j++) R.linea(217 - j * 6, 32 + j, 217 + j * 6, 32 + j, j === 0 ? H('#fff0d0') : H('#e8c890'));
    // la muralla de la terraza de abajo, con cipreses y olivos
    sillares(166, 106, 319, 134, [H('#e0b890'), H('#c89a74'), H('#8a6450')], 3, 5, 13); R.rect(166, 104, 319, 106, H('#f0cca0')); R.rect(166, 134, 319, 134, H('#6a4a3a'));
    for (const [x, h, k] of [[180, 26, 1], [196, 18, 2], [282, 30, 3], [300, 22, 4], [314, 16, 5]]) for (let j = 0; j < h; j++) { const w = Math.max(1, rd(Math.sin((j / h) * Math.PI) ** 0.7 * 4)); for (let i = -w; i <= w; i++) R.pset(x + i, 104 - j, i < -w / 3 ? H('#5a6a4a') : i > w / 3 ? H('#2a3a2a') : hh(i, j, k) > 0.7 ? H('#3e4e36') : H('#384a32')); }
    for (const [x, k] of [[236, 6], [258, 7]]) roble(x, 104, 7, [H('#a8a878'), H('#7a8a5a'), H('#4e5e3e')], k);
    // la ciudad en la ladera: casas de tejas
    for (let q = 0; q < 22; q++) { const x = 6 + rd(hh(q, 1, 5) * 150), b = 96 + rd(hh(q, 2, 5) * 14); casa(x, b, 10 + rd(hh(q, 3, 5) * 8), 8 + rd(hh(q, 4, 5) * 4), q, [H('#f0d8c0'), H('#d8b898'), H('#a8886a')]); }
    // la estoa: el pórtico largo con su sombra y guirnaldas
    R.rect(0, 100, 168, 106, H('#c86a44')); R.rect(0, 100, 168, 100, H('#e88a5a')); R.rect(0, 107, 168, 132, H('#5a3a3a'));
    for (let x = 4; x < 168; x += 18) columna(x, 110, 132, 5, [H('#f8e0c0'), H('#e0c098'), H('#a88466')]);
    // la plaza enlosada
    for (let y = 134; y <= 179; y++) for (let x = 0; x < 320; x++) { const h2 = 4 + Math.floor((y - 134) / 6), jy = (y - 134) % h2 === 0, jx = (x + (Math.floor((y - 134) / h2) % 2) * 9) % 18 === 0;
      R.pset(x, y, jy || jx ? H('#8a6a5a') : hh(x, y, 6) > 0.93 ? H('#b08a70') : y < 150 ? H('#d8b090') : H('#c8a080')); }
    // el altar de piedra
    R.rect(198, 138, 222, 152, H('#e0c8a8')); R.rect(198, 138, 222, 139, H('#fff0d8')); R.rect(218, 138, 222, 152, H('#a88a70')); R.rect(196, 136, 224, 137, H('#c8a888'));
  }));
  for (const [a, b] of [[4, 22], [40, 58], [76, 94], [112, 130], [148, 166]]) guirnalda(a + 4, 108, b + 2, 108, t, 4, a);
  const fall = @(egas,26.42), tira = fall + 0.1;
  // el fuego del altar (en «fall» le echan el estandarte de Macedonia: las llamas suben)
  const sube = t > tira + 0.45 ? 1 + Math.max(0, 1 - (t - tira - 0.45) * 0.8) : 1;
  luz(210, 132, 48, 22, H('#ffd890'), 0.35 * sube);
  for (const dx of [-6, 0, 6]) llama(210 + dx, 136, t + dx, 1.4 * sube); chispas(210, 128, t, 6 + rd(sube * 4), 3);
  // el corro que baila alrededor del altar (los de detrás antes que el altar ya pintado; los de delante después)
  const corro = [EL.arquitectoAM, EL.aristotelesAM, EL.taloAM, EL.arquitectoAM].map((d, k) => { const a = t * 1.1 + k * Math.PI / 2; return { d, k, x: 203 + Math.cos(a) * 40, s: 154 + Math.sin(a) * 9, dir: -Math.sin(a) > 0 ? 1 : -1 }; }).sort((a, b) => a.s - b.s);
  for (const c of corro) A(c.d, c.x, c.s, t, { dir: c.dir, anda: true, pal: GRIEGO[c.k + 1], sonrisa: true, salto: t > tira + 0.5 && t < tira + 0.9 ? 2 : 0 });
  // el flautista con su doble aulós
  { const r = A(EL.artesanoAM, 108, 170, t, { dir: 1, sostiene: true, sonrisa: true }); const [mx, my] = r.mano; R.linea(mx - 3, my - 6, mx + 3, my + 1, H('#c8a060')); R.linea(mx - 1, my - 6, mx + 5, my, H('#a88040')); for (let k = 0; k < 3; k++) { const f = ((t * 0.5 + k / 3) % 1); nota(mx + 6 + f * 14, my - 4 - f * 22, f, H('#fff0d0')); } }
  // el que lleva el estandarte del sol de Macedonia y lo tira al fuego en «fall»
  { const r = A(EL.comercianteAM, 262, 168, t, { dir: -1, sostiene: t < tira, brazos: t > tira + 0.5, sonrisa: t > tira, habla: habla(t, P5 + 0.3, fall - 0.4) }); const [mx, my] = r.mano;
    const u = lin(t, tira, tira + 0.45), bx = t < tira ? mx : lerp(mx, 212, u), by = t < tira ? my - 14 : lerp(my - 14, 134, u) - Math.sin(u * Math.PI) * 22;
    if (u < 1) { if (t < tira) R.linea(mx, my, mx, my - 16, H('#6a4a2a')); R.rect(rd(bx) - 5, rd(by) - 4, rd(bx) + 4, rd(by) + 3, H('#a8302a')); R.disco(rd(bx), rd(by), 2, H('#e0b440')); for (let k = 0; k < 8; k++) R.pset(rd(bx + Math.cos(k * 0.785) * 3), rd(by + Math.sin(k * 0.785) * 3), H('#e0b440')); } }
  A(EL.olimpiaAM, 286, 158, t, { dir: -1, pal: { T: H('#5a7ab0'), t: H('#3e5a8a'), A: H('#e8dcc0'), a: H('#c4b898') }, sonrisa: true, salto: t > tira + 0.5 && t < tira + 0.8 ? 2 : 0 });
};

// ── 6 · el mapa de cerca (Grecia): la ficha de Tebas se rebela («!») y Atom la quita del mapa con un suspiro ───────
const p6 = (t) => {
  const o = { camara: 'cerca', centro: 'pela', luz: 'lampara' }; const g = T.mapaRuta(R, t, o); const L = g.lugares;
  const rebels = @(diogenes,33.84), razes = @(diogenes,35.16);
  const Tb = [L.tebas[0] + 4, L.tebas[1] - 4];
  const griegas = [[L.atenas[0] + 22, L.atenas[1] + 6], [L.corinto[0] - 14, L.corinto[1] + 8], [L.corinto[0] + 2, L.corinto[1] + 26], [L.tebas[0] - 22, L.tebas[1] - 10], [L.pela[0] + 20, L.pela[1] + 38]];
  T.c_ficha(R, L.pela[0], L.pela[1], t, { tipo: 'macedonia', s: 2 });
  for (const [x, y] of griegas) T.c_ficha(R, x, y, t, { tipo: 'lisa', s: 1.6 });
  // Atom se acerca, la coge en «razes» y se la lleva fuera del mapa
  const ax = t < razes - 0.2 ? mov(t, P6 + 0.2, rebels, 262, Tb[0] + 26) : mov(t, razes + 0.15, P7 - 0.1, Tb[0] + 26, 268);
  const lleva = t > razes - 0.05;
  if (!lleva) { const salta = t > rebels && t < razes - 0.3 ? Math.abs(Math.sin((t - rebels) * 14)) * 3 : 0; T.c_ficha(R, Tb[0], rd(Tb[1] - salta), t, { tipo: 'lisa', s: 1.6 }); if (t > rebels && t < razes - 0.2) R.bocadillo(Tb[0], Tb[1] - 14, {}); }
  const a = T.AT.atom(R, ax, 150, t, { s: 2, dir: -1, pose: lleva ? 'sostiene' : t > rebels - 0.6 ? 'senala' : 'camina', cara: lleva ? 'triste' : t > rebels ? 'sorpresa' : 'normal', habla: lleva ? 0 : voz(t) });
  if (lleva) { const [mx, my] = a.mano; T.c_ficha(R, mx, my - 2, t, { tipo: 'lisa', s: 1.6 }); if (t > razes + 0.2 && t < razes + 1.0) { const f = (t - razes - 0.2) / 0.8; R.disco(rd(ax - 16 - f * 8), rd(108 - f * 10), 2, H('#e8ecf4')); R.disco(rd(ax - 20 - f * 12), rd(104 - f * 14), 1, H('#e8ecf4')); } }
};

// ── 7 · de cerca, a ras de la mesa: las fichas de las ciudades griegas tiemblan y se ponen en fila tras la roja ────
const p7 = (t) => {
  R.copiar(horno('p7', () => {
    // la pared de ladrillo con su luz cálida
    for (let y = 0; y <= 70; y++) for (let x = 0; x < 320; x++) { const f = Math.floor(y / 6), jx = (x + (f % 2) * 8) % 16, jy = y % 6; const d = Math.hypot((x - 170) / 200, (y - 40) / 80);
      R.pset(x, y, jy === 5 || jx === 15 ? H('#5a3428') : mez(hh(Math.floor((x + (f % 2) * 8) / 16), f, 7) > 0.7 ? H('#a85a3a') : H('#8e4a30'), H('#2a1810'), Math.min(0.6, d * 0.55))); }
    // una cortina granate, en sombra, cuelga a la derecha (el rincón de Atom queda tranquilo)
    for (let y = 0; y <= 70; y++) for (let x = 262; x < 320; x++) { const f = Math.sin((x - 262) * 0.45 + Math.sin(y * 0.05) * 0.6); R.pset(x, y, f > 0.6 ? H('#4a1c22') : f < -0.5 ? H('#24100e') : H('#381418')); }
    for (let y = 0; y <= 70; y++) R.pset(262, y, H('#1a0a08'));
    // el canto de atrás y el tablero de nogal en perspectiva, con vetas y juntas
    R.rect(0, 70, 319, 73, H('#3a2414')); R.rect(0, 70, 319, 70, H('#7a5434'));
    for (let y = 74; y <= 179; y++) { const p = (y - 74) / 105; for (let x = 0; x < 320; x++) { const xv = 160 + (x - 160) / (0.55 + p * 0.45), tab = Math.floor((xv + 400) / 46), jx = Math.abs(((xv + 400) % 46)) < 0.9 + p;
      const veta = Math.sin(xv * 0.21 + Math.sin(y * 0.09 + tab) * 2.4 + tab * 1.7) > 0.86; R.pset(x, y, jx ? H('#2e1c10') : veta ? H('#5a3a20') : mez(H('#7a5030'), H('#3a2414'), Math.min(0.5, Math.abs(x - 170) / 420 + (1 - p) * 0.2))); } }
    // el borde del pergamino del mapa al fondo, con su costa de tinta
    R.poligono([[0, 80], [320, 76], [320, 98], [0, 104]], H('#e8d8b0')); for (let x = 0; x < 320; x++) { const y = rd(88 + Math.sin(x * 0.07) * 3 + Math.sin(x * 0.19) * 1.5); R.pset(x, y, H('#5a4a3a')); R.pset(x, y + 1, H('#a8c0c8')); if (hh(x, 1, 8) > 0.85) R.pset(x, rd(84 + hh(x, 2, 8) * 16), H('#c8b488')); }
    for (let x = 0; x < 320; x++) R.pset(x, rd(lerp(104, 98, x / 320)), H('#a8946a'));
    // al fondo: libros, el reloj de arena, el casco
    for (let k = 0; k < 4; k++) R.rect(18, 46 + k * 6, 58 - k * 3, 51 + k * 6, [H('#6a2a2a'), H('#2a4a6a'), H('#4a6a3a'), H('#8a6a2a')][k]);
    R.rect(96, 40, 112, 42, H('#6a4a2a')); R.rect(96, 66, 112, 68, H('#6a4a2a')); R.poligono([[98, 43], [110, 43], [104, 54], [110, 65], [98, 65], [104, 54]], H('#d8e8f0'));
    // el tintero con su cálamo, la tablilla de cera con el estilo, el rollo, las monedas y una copa
    R.rect(70, 108, 78, 118, H('#2a2a34')); R.rect(70, 108, 78, 109, H('#5a5a6a')); R.linea(76, 108, 84, 90, H('#e8dcc0')); R.linea(77, 108, 85, 90, H('#b8a888'));
    R.rect(152, 166, 204, 179, H('#a87a40')); R.rect(155, 168, 201, 179, H('#3a3428')); for (let k = 0; k < 4; k++) for (let x = 158; x < 196; x += 3) if (hh(x, k, 24) > 0.35) R.pset(x, 171 + k * 2, H('#6a5e48')); R.linea(206, 178, 226, 166, H('#c8c8d0')); R.linea(207, 178, 227, 166, H('#7a7a84'));
    R.rect(2, 150, 50, 160, H('#e8d8b0')); R.rect(2, 150, 50, 151, H('#fff4d8')); R.rect(2, 158, 50, 160, H('#b8a47a')); R.disco(50, 155, 5, H('#d8c8a0')); R.disco(50, 155, 2, H('#a8946a')); R.rect(24, 150, 26, 160, H('#a8302a'));
    for (let k = 0; k < 7; k++) { const x = 30 + (k % 4) * 6 + (k > 3 ? 3 : 0), y = 172 - (k > 3 ? 3 : 0); R.rect(x, y, x + 4, y + 2, H('#c89a30')); R.rect(x, y, x + 4, y, H('#f0d070')); }
    R.poligono([[120, 96], [136, 96], [132, 104], [124, 104]], H('#a87a3a')); R.rect(127, 104, 129, 112, H('#8a6a30')); R.rect(122, 112, 134, 114, H('#a87a3a')); R.linea(121, 96, 135, 96, H('#e0b060'));
    R.poligono([[196, 68], [198, 50], [206, 44], [216, 44], [224, 50], [226, 68]], H('#b8823a')); R.rect(206, 54, 216, 60, H('#3a2414')); R.linea(198, 50, 224, 50, H('#e0b060'));
  }));
  // la arena del reloj que cae y la lucerna
  R.pset(104, 54 + Math.floor(t * 8) % 10, H('#e8c890')); R.rect(100, 62, 108, 65, H('#e8c890'));
  R.rect(244, 62, 262, 68, H('#a8673c')); llama(262, 60, t, 1.2); luz(262, 52, 30, 18, H('#fff0b0'), 0.22);
  const fear = @(diogenes,36.40), line = @(diogenes,38.48);
  const ini = [[140, 122], [196, 158], [250, 128], [182, 112], [236, 166], [128, 160]], fin = [[118, 142], [142, 142], [166, 142], [190, 142], [214, 142], [238, 142]];
  T.c_ficha(R, 88, 142, t, { tipo: 'macedonia', s: 2.6 });
  for (let k = 0; k < 6; k++) { const a0 = fear + 0.3 + k * 0.28, u = ease(lin(t, a0, a0 + 0.55)), tiembla = t > fear - 0.1 && u === 0 ? Math.round(Math.sin(t * 40 + k)) : 0;
    T.c_ficha(R, rd(lerp(ini[k][0], fin[k][0], u)) + tiembla, rd(lerp(ini[k][1], fin[k][1], u)), t, { tipo: 'lisa', s: 2.6 }); }
  const a = T.AT.atom(R, 284, 178, t, { s: 2, dir: -1, pose: t < line + 0.2 ? 'senala' : 'brazos', cara: t > line ? 'sonrisa' : 'normal', habla: t < line ? voz(t) : 0 });
};

// ── 8 · Corinto: la calle; Diógenes vive en su tinaja con sus perros; Alejandro llega y le señala ────────────────
const p8 = (t) => {
  R.copiar(horno('p8c', () => { rampa(0, 0, 319, 122, [H('#3e7cc4'), H('#5e98d4'), H('#86b6e2'), H('#c0dcee')]); }));
  pasan(t, [[40, 30, 44, 2.0], [220, 14, 56, 1.3], [140, 44, 30, 4.2]]);
  bandada(t, 60, 40, 9, 3);
  pegar(horno('p8t', () => {
    // colinas lejanas con olivares a la derecha
    for (let x = 200; x < 320; x++) { const top = rd(78 + Math.sin(x * 0.05) * 5 + Math.sin(x * 0.13) * 2); for (let y = top; y <= 122; y++) R.pset(x, y, y < top + 2 ? H('#a8b8a0') : hh(x >> 1, y >> 1, 22) > 0.8 ? H('#6a8a6a') : H('#8aa08a')); }
    // el Acrocorinto: la montaña de roca con sus murallas y el templo arriba
    for (let x = 0; x < 230; x++) { const top = rd(30 + Math.abs(x - 96) * 0.42 + hh(x >> 2, 1, 9) * 5 + Math.sin(x * 0.11) * 2); for (let y = top; y <= 110; y++) R.pset(x, y, hh(x >> 1, y >> 1, 10) > 0.9 ? H('#6a7a6a') : x < 96 ? (y < top + 3 ? H('#b8b8a0') : H('#9a9a86')) : H('#7a7a6c')); }
    for (let x = 64; x < 132; x++) { const y = rd(30 + Math.abs(x - 96) * 0.42 + 5); R.pset(x, y, H('#d8d0b8')); R.pset(x, y - 1, H('#e8e0c8')); if (x % 6 === 0) R.rect(x, y - 3, x + 1, y - 2, H('#d8d0b8')); }
    for (let q = 0; q < 70; q++) { const x = 6 + rd(hh(q, 1, 23) * 220), top = 30 + Math.abs(x - 96) * 0.42 + 8, y = rd(top + hh(q, 2, 23) * (110 - top)); if (y < 108) { R.rect(x, y, x + 1 + (q % 2), y + 1, H('#5a7a4a')); R.pset(x, y - 1, H('#7a9a5a')); } }
    for (let k = 0; k < 6; k++) for (let x = 0; x < 230; x++) { const y = rd(46 + k * 11 + Math.abs(x - 96) * 0.18 + Math.sin(x * 0.09 + k) * 2), top = 30 + Math.abs(x - 96) * 0.42 + 5; if (y > top + 2 && y < 110 && (x + k) % 5) R.pset(x, y, x < 96 ? H('#a8a892') : H('#6a6a5e')); }
    for (let j = 0; j < 30; j++) { const x = 40 + j * 4, y = rd(62 + Math.abs(j - 14) * 1.2); R.rect(x, y, x + 3, y + 1, H('#d8d0b8')); }
    R.rect(88, 26, 104, 30, H('#f0e8d4')); for (let x = 89; x < 104; x += 3) R.rect(x, 22, x, 26, H('#f0e8d4')); R.rect(87, 20, 105, 21, H('#d8c8a8'));
    // el templo de Apolo, de piedra ocre, en su terraza
    R.rect(186, 92, 272, 104, H('#c8a878')); R.rect(186, 92, 272, 92, H('#e8c898'));
    for (let x = 190; x <= 266; x += 11) columna(x, 62, 91, 6, [H('#f0d0a0'), H('#d0a878'), H('#9a7854')]);
    R.rect(188, 54, 271, 58, H('#d0a878')); R.rect(188, 54, 271, 54, H('#f0d0a0')); R.rect(194, 59, 262, 59, H('#8a6a4a'));
    // casas que bajan hacia la calle
    for (let q = 0; q < 14; q++) casa(6 + q * 22 + rd(hh(q, 1, 11) * 8), 116 + rd(hh(q, 2, 11) * 4), 14 + rd(hh(q, 3, 11) * 6), 10, q + 20);
    // la calle enlosada
    for (let y = 120; y <= 179; y++) for (let x = 0; x < 320; x++) { const h2 = 3 + Math.floor((y - 120) / 8), jy = (y - 120) % h2 === 0, jx = (x + (Math.floor((y - 120) / h2) % 2) * 7) % 15 === 0;
      R.pset(x, y, jy || jx ? H('#8a8070') : hh(x, y, 12) > 0.95 ? H('#a89a88') : y < 136 ? H('#d0c4b0') : H('#c4b8a2')); }
    // la fuente de Pirene: arcos, la cabeza de león y el pilón
    R.rect(96, 96, 146, 122, H('#e0d4bc')); for (const x of [100, 116, 132]) { R.rect(x, 102, x + 10, 118, H('#3a3436')); R.disco(x + 5, 102, 5, H('#3a3436')); }
    R.rect(94, 120, 148, 130, H('#c8bca4')); R.rect(94, 120, 148, 121, H('#f0e8d4')); R.rect(98, 122, 144, 126, H('#5a8ab8'));
    // el puesto del mercado con su toldo, cántaros e higos
    R.rect(6, 104, 62, 108, H('#b84a3a')); for (let x = 6; x <= 62; x += 4) R.rect(x, 108, x + 1, 110, H('#b84a3a')); R.linea(8, 108, 8, 136, H('#6a4a2a')); R.linea(60, 108, 60, 136, H('#6a4a2a'));
    R.rect(10, 124, 58, 136, H('#8a6a44')); R.rect(10, 124, 58, 124, H('#b08a5a'));
    for (const [x, c] of [[14, '#b8673c'], [24, '#c8784a'], [34, '#a8573c'], [46, '#7a4a8a'], [52, '#6a3a7a']]) { R.disco(x, 120, 3, H(c)); R.pset(x - 1, 118, H('#f0c8a0')); }
  }));
  // el agua del caño de la fuente
  for (let y = 112; y < 124; y++) R.pset(121 + (Math.floor(t * 12 + y) % 2), y, H('#c8e4f4'));
  const corinth = @(diogenes,41.20), diog = @(diogenes,42.48), nothing = @(diogenes,45.62);
  // Diógenes sentado ante su tinaja con un cuenco; en «nothing at all» tira el cuenco
  tinaja(240, 150, 1.25, -1);
  perrito(276, 156, t, { duerme: true, color: H('#c8a070') });
  const r = sentadoSuelo(EL.diogenesAM, 200, 156, t, { dir: -1, sostiene: t < nothing, habla: habla(t, diog, diog + 1.2), sonrisa: t > nothing + 0.3 });
  if (t < nothing) { const [mx, my] = r.mano; R.rect(mx - 3, my - 1, mx + 2, my + 1, H('#a8673c')); R.rect(mx - 2, my + 2, mx + 1, my + 2, H('#7a3a1e')); }
  else { const u = lin(t, nothing, nothing + 0.5), x = lerp(196, 160, u), y = lerp(140, 166, u) - Math.sin(u * Math.PI) * 14; R.rect(rd(x) - 3, rd(y) - 1, rd(x) + 2, rd(y) + 1, H('#a8673c')); }
  // un perro que cruza y le ladra a Alejandro; una mujer llena el cántaro; un aguador cruza delante
  { const u = lin(t, P8, P9), x = lerp(150, 176, ease(u)); perrito(x, 164, t, { dir: -1, anda: u > 0.05 && u < 0.95, ladra: t > diog + 0.5 && Math.sin(t * 9) > 0 }); }
  { const r = A(EL.olimpiaAM, 130, 136, t, { dir: -1, pal: { T: H('#a8c0a0'), t: H('#80987a'), A: H('#d8c8a8'), a: H('#b0a080') }, sostiene: true }); const [mx, my] = r.mano; R.rect(mx - 2, my - 6, mx + 2, my, H('#b8673c')); R.rect(mx - 1, my - 8, mx + 1, my - 7, H('#8a4626')); }
  // Alejandro y Hefestión llegan por la izquierda; Alejandro señala a Diógenes
  const u = lin(t, corinth - 0.4, diog + 0.9), ax = lerp(-24, 118, ease(u));
  A(EL.hefestionAM, ax - 22, 162, t, { dir: 1, anda: u > 0 && u < 1, sorpresa: t > nothing && t < nothing + 0.8, sonrisa: t > nothing + 0.8 });
  A(EL.alejandroAM, ax, 166, t, { dir: 1, anda: u > 0 && u < 1, dedo: t > diog + 1.3 && t < nothing - 0.2, habla: habla(t, diog + 1.3, nothing - 0.3) });
  { const v = lin(t, P8 + 0.2, P9 - 0.2), x = lerp(330, -20, v); const r2 = A(EL.comercianteAM, x, 176, t, { dir: -1, anda: true, sostiene: true }); const [mx, my] = r2.mano; R.rect(mx - 2, my - 8, mx + 2, my, H('#c8784a')); }
};

// ── 9 · el campo del Craneo (pela llanura general): Diógenes tumbado al sol; Alejandro llega y su sombra le tapa ──────
const SOL9 = [44, 58];
const p9 = (t) => {
  const o = { encuadre: 'llanura', camara: 'general', sol: SOL9 }; const g = T.pela(R, t, o); const sd = g.sombra || { dx: 1, largo: 1.3 };
  const alex = @(diogenes,49.56), powerful = @(diogenes,50.84);
  tinaja(222, 153, 1.2, -1);
  perrito(250, 157, t, { duerme: t < alex + 0.4, dir: -1, color: H('#c8a070') });
  // Diógenes tumbado, la cabeza a la izquierda; en la sombra frunce el ceño
  tumbado(EL.diogenesAM, 156, 153, t, { enfado: t > alex + 0.3, sonrisa: t < alex });
  // Alejandro entra por la izquierda y se para entre el sol y Diógenes
  const u = lin(t, P9 + 0.4, alex - 0.1), ax = lerp(30, 132, ease(u)), oa = { dir: 1, anda: u > 0 && u < 1, brazos: t > powerful && t < P10 - 0.2, sonrisa: t > powerful };
  sombraActor(EL.alejandroAM, ax, 153, t, oa, sd.dx, sd.largo * 1.4, 0.55, 0.12);
  A(EL.alejandroAM, ax, 153, t, oa);
  for (const [k, x0] of [[0, -48], [1, -66]]) { const v = lin(t, P9 + 0.9, alex + 0.6), x = lerp(x0 + 60, 92 + k * 18, ease(v)); sombraActor(EL.soldadoAM, x, 146, t, { dir: 1, anda: v > 0 && v < 1 }, sd.dx, sd.largo, 0.3, 0.12); A(EL.soldadoAM, x, 146, t, { dir: 1, anda: v > 0 && v < 1, sorpresa: t > powerful + 0.2 && k === 1 }); }
  T.pelaDelante(R, t, o);
};

// ── 10 · junto a la muralla del Craneo, a pleno sol: la tinaja de Diógenes; la sombra larga de Alejandro le tapa;
//    Alejandro le ofrece lo que quiera; Diógenes se incorpora y en «replied» le indica que se aparte ─────────────────
const SOL10 = [26, 24];
const p10 = (t) => {
  R.copiar(horno('p10c', () => { rampa(0, 0, 319, 70, [H('#4a88cc'), H('#6aa0d8'), H('#94bce4'), H('#cfe2ee')]);
    for (let r = 14; r > 0; r -= 3) R.disco(SOL10[0], SOL10[1], r + 5, mez(H('#94bce4'), H('#fff8d8'), 1 - r / 14)); R.disco(SOL10[0], SOL10[1], 7, H('#fffce8')); }));
  pasan(t, [[110, 18, 46, 1.6], [260, 34, 36, 2.6]]);
  bandada(t, 180, 26, 7, 3);
  pegar(horno('p10t', () => {
    // tejados y cipreses de Corinto asomando por encima de la muralla
    for (let q = 0; q < 9; q++) casa(96 + q * 26 + rd(hh(q, 1, 27) * 6), 64, 16 + rd(hh(q, 2, 27) * 6), 10, q + 40);
    for (const [x, h, k] of [[78, 34, 1], [204, 40, 2], [300, 30, 3]]) for (let j = 0; j < h; j++) { const w = Math.max(1, rd(Math.sin((j / h) * Math.PI) ** 0.7 * 5)); for (let i = -w; i <= w; i++) R.pset(x + i, 66 - j, i < -w / 3 ? H('#3a6a3a') : i > w / 3 ? H('#1e3e24') : hh(i, j, k) > 0.7 ? H('#2e5430') : H('#2a4a2c')); }
    // la muralla de sillares, con su albardilla y la puerta del gimnasio
    sillares(0, 64, 319, 128, [H('#e8d0a4'), H('#d4b888'), H('#a88a64')], 9, 7, 15); R.rect(0, 60, 319, 64, H('#c8ac80')); R.rect(0, 60, 319, 60, H('#f4e4c0')); R.rect(0, 128, 319, 129, H('#8a7050'));
    R.rect(28, 80, 60, 128, H('#5a4636')); R.disco(44, 80, 16, H('#5a4636')); R.rect(32, 84, 56, 128, H('#2e241e')); R.disco(44, 84, 12, H('#2e241e')); R.rect(26, 76, 28, 128, H('#f0dcb4')); R.rect(60, 76, 62, 128, H('#a88a64'));
    // una herma de piedra junto a la puerta y la higuera que asoma
    R.rect(72, 104, 80, 128, H('#e8e0d0')); R.rect(78, 104, 80, 128, H('#b0a890')); R.disco(76, 99, 5, H('#e8e0d0')); R.pset(74, 98, H('#8a8070')); R.rect(70, 126, 82, 129, H('#c8bca8'));
    roble(122, 92, 13, [H('#8ab060'), H('#5a8a40'), H('#3a6a2c')], 8); R.rect(120, 92, 123, 128, H('#6a4a30'));
    // la tierra pisada con matas, guijarros y huellas
    tierra(0, 129, 319, 179, [H('#f0dcb0'), H('#dcc494'), H('#b89c70')], 27); huellas(0, 134, 319, 179, 28, H('#a88a62'), H('#7a9a4a'));
    for (let q = 0; q < 30; q++) { const x = rd(hh(q, 5, 29) * 318), y = 132 + rd(hh(q, 6, 29) * 46); R.rect(x, y, x + 1, y, H('#a08868')); R.pset(x, y - 1, H('#f4e8cc')); }
  }));
  matas(t, 8, 134, 6, [H('#8ab060'), H('#5a8a40'), H('#3a6a2c')], 1); matas(t, 298, 140, 7, [H('#8ab060'), H('#5a8a40'), H('#3a6a2c')], 2);
  // las gallinas que picotean junto a la muralla
  for (let k = 0; k < 3; k++) { const x = rd(150 + k * 14 + Math.sin(t * 0.7 + k * 2) * 6), y = 134 + (k % 2) * 3, pica = Math.sin(t * 5 + k * 1.7) > 0.4 ? 1 : 0; sombraPie(x + 2, y + 1, 4, 0.3); R.rect(x, y - 3, x + 4, y - 1, H('#f4ecd8')); R.rect(x + 4, y - 5 + pica * 2, x + 5, y - 3 + pica * 2, H('#f4ecd8')); R.pset(x + 6, y - 4 + pica * 2, H('#e0a030')); R.pset(x + 5, y - 6 + pica * 2, H('#d83a2a')); R.pset(x + 1, y, H('#e0a030')); R.pset(x + 3, y, H('#e0a030')); }
  const ask = @(diogenes,53.02), anything = @(diogenes,53.46), diog = @(diogenes,55.14), replied = @(diogenes,56.50);
  // la tinaja grande tumbada, con la boca hacia la izquierda
  tinaja(236, 162, 1.9, -1);
  perrito(282, 168, t, { dir: -1, duerme: t < replied - 0.2, color: H('#c8a070'), ladra: t > replied && t < replied + 0.7 && Math.sin(t * 9) > 0 });
  // Alejandro y su sombra larga, que cae sobre Diógenes
  const sx = t > P11 - 0.6 ? mov(t, P11 - 0.6, P11 - 0.05, 132, 116) : 132, oa = { dir: 1, habla: habla(t, P10, anything + 0.6), brazos: t > anything && t < anything + 1.1, dedo: t > ask - 0.3 && t < anything, sorpresa: t > replied + 0.1 && t < replied + 0.9, anda: t > P11 - 0.6 && t < P11 - 0.05 };
  sombraActor(EL.alejandroAM, sx, 164, t, oa, 1, 2.3, 0.5, 0.1);
  // Diógenes: tumbado al sol delante de la tinaja; en «Diogenes» se incorpora; en «replied» señala: «apártate»
  if (t < diog) tumbado(EL.diogenesAM, 178, 166, t, { enfado: true }, -1);
  else sentadoSuelo(EL.diogenesAM, 190, 166, t, { dir: -1, dedo: t > replied, habla: habla(t, replied, P11), enfado: t < replied });
  A(EL.alejandroAM, sx, 164, t, oa);
  // Hefestión y dos soldados esperan junto a la puerta: en «replied» se miran y sonríen
  for (const [d, x, s] of [[EL.hefestionAM, 86, 146], [EL.soldadoAM, 50, 140], [EL.soldadoAM, 66, 136]]) { const ob = { dir: t > replied + 0.2 && x === 50 ? -1 : 1, sonrisa: t > replied + 0.4, habla: x === 50 && habla(t, replied + 0.3, P11) };
    sombraActor(d, x, s, t, ob, 1, 1.6, 0.3, 0.1); A(d, x, s, t, ob); }
};

// ── 11 · GAG del reloj de sol: Atom se pone delante, la sombra del gnomon se para; se aparta y la hora salta ───────
const p11 = (t) => {
  R.copiar(horno('p11c', () => { rampa(0, 0, 319, 92, [H('#5a90d0'), H('#7aa8dc'), H('#a8c8e8'), H('#e0e8e0')]);
    for (let r = 14; r > 0; r -= 3) R.disco(46, 40, r + 5, mez(H('#a8c8e8'), H('#fff8d8'), 1 - r / 14)); R.disco(46, 40, 7, H('#fffce8')); }));
  pasan(t, [[90, 22, 40, 2.4], [250, 50, 34, 3.8], [180, 12, 54, 1.4]]);
  pegar(horno('p11t', () => {
    // los cipreses del Craneo y el pórtico del gimnasio
    for (let x = 0; x < 320; x++) { const y = rd(88 + Math.sin(x * 0.04) * 3); for (let yy = y; yy <= 112; yy++) R.pset(x, yy, hh(x, yy, 13) > 0.8 ? H('#7a9a60') : H('#6a8a54')); }
    for (const [x, h, k] of [[14, 70, 1], [38, 58, 2], [228, 64, 3], [252, 76, 4], [300, 60, 5]]) { for (let j = 0; j < h; j++) { const w = Math.max(1, rd(Math.sin((j / h) * Math.PI) ** 0.7 * 7)); for (let i = -w; i <= w; i++) R.pset(x + i, 110 - j, i < -w / 3 ? H('#3a6a3a') : i > w / 3 ? H('#1e3e24') : hh(i, j, k) > 0.7 ? H('#2e5430') : H('#2a4a2c')); } }
    R.rect(64, 60, 212, 66, H('#d8c8a8')); R.rect(64, 60, 212, 60, H('#f0e4cc')); R.rect(64, 67, 212, 110, H('#6a5a4a'));
    for (let x = 68; x < 212; x += 16) columna(x, 70, 108, 5, [H('#f4ecd8'), H('#dccdb0'), H('#a89878')]);
    // la tierra pisada del gimnasio con matas y guijarros
    tierra(0, 112, 319, 179, [H('#e8d8b0'), H('#d8c49a'), H('#b8a078')], 14); huellas(0, 120, 319, 179, 15, H('#a8906a'), H('#7a9a4a'));
    // la pista de carreras con su línea de salida de cal, la arena de salto, los discos y las piedras
    R.rect(0, 124, 319, 125, H('#c8b490')); R.rect(0, 140, 319, 140, H('#c8b490')); for (let x = 0; x < 320; x += 6) R.rect(x, 132, x + 2, 132, H('#f8f4e8'));
    for (let y = 126; y < 140; y++) if (y % 2) R.pset(236, y, H('#f8f4e8'));
    R.rect(12, 152, 70, 172, H('#d8c088')); R.rect(12, 152, 70, 152, H('#b8a070')); for (let q = 0; q < 30; q++) R.pset(14 + rd(hh(q, 1, 25) * 54), 154 + rd(hh(q, 2, 25) * 16), H('#f0e0b0'));
    for (const [x, y] of [[226, 166], [238, 170]]) { R.disco(x, y, 3, H('#8a7a6a')); R.disco(x - 1, y - 1, 1, H('#c8bca8')); }
    for (let q = 0; q < 40; q++) { const x = rd(hh(q, 3, 25) * 318), y = 144 + rd(hh(q, 4, 25) * 34); R.rect(x, y, x + 1, y, H('#a89070')); R.pset(x, y - 1, H('#e8dcc0')); }
    for (let q = 0; q < 16; q++) { const x = rd(hh(q, 5, 25) * 318), y = 114 + rd(hh(q, 6, 25) * 60); R.pset(x, y, H('#6a8a3a')); R.pset(x + 1, y - 1, H('#8aaa4a')); R.pset(x - 1, y - 1, H('#5a7a30')); }
    // el reloj de sol: la columna estriada y la losa con las líneas de las horas
    R.rect(146, 124, 174, 162, H('#e8e0d0')); for (let x = 148; x < 174; x += 4) R.linea(x, 126, x, 160, H('#c8bca8')); R.rect(170, 124, 174, 162, H('#b0a490')); R.rect(142, 160, 178, 166, H('#d0c4b0')); R.rect(142, 166, 178, 167, H('#9a8e78'));
    for (let j = -11; j <= 11; j++) for (let i = -34; i <= 34; i++) if ((i / 34) ** 2 + (j / 11) ** 2 <= 1) R.pset(160 + i, 118 + j, j > 8 ? H('#b0a490') : (i / 34) ** 2 + (j / 11) ** 2 > 0.85 ? H('#c8bca8') : H('#f0ead8'));
    for (let k = 0; k <= 8; k++) { const a = Math.PI * (k / 8), x = 160 - Math.cos(a) * 30, y = 118 - Math.sin(a) * 9; R.linea(rd(lerp(160, x, 0.55)), rd(lerp(118, y, 0.55)), rd(x), rd(y), H('#5a5048')); }
  }));
  const step = @(diogenes,57.88), aside = @(diogenes,58.68), blocking = @(diogenes,59.96);
  const tapa = t > step && t < aside + 0.1, salto = t > aside + 0.1 ? 1.1 : 0;
  // la sombra del gnomon gira (despacio, a ojo) y cuando Atom tapa el sol no hay sombra
  if (!tapa) { const a = Math.PI * (0.18 + (t - P11) * 0.04 + salto * 0.38), x = 160 + Math.cos(a) * 29, y = 118 + Math.sin(a) * 8; R.linea(160, 118, rd(x), rd(y), H('#3a3028')); R.linea(160, 119, rd(x), rd(y) + 1, H('#3a3028')); R.linea(161, 119, rd(x) + 1, rd(y) + 1, H('#7a7064')); }
  R.poligono([[158, 118], [162, 118], [162, 104], [158, 110]], H('#b8823a')); R.linea(161, 105, 161, 117, H('#e0b060'));
  if (t > aside + 0.1 && t < aside + 0.7) { const f = (t - aside - 0.1) / 0.6; for (let k = 0; k < 6; k++) R.pset(rd(160 + Math.cos(k) * 8 * f * 3), rd(118 + Math.sin(k) * 3 * f * 2), H('#fff4b0')); }
  // en el gimnasio: dos corredores dan vueltas a la pista; el entrenador con su vara
  for (let k = 0; k < 2; k++) { const x = ((t * 34 + k * 160) % 420) - 50; A(EL.soldadoAM, x, 128 + k * 6, t, { dir: 1, anda: true, pal: GRIEGO[k + 2], sonrisa: k === 1 }); }
  { const r = A(EL.aristotelesAM, 262, 150, t, { dir: -1, sostiene: true, habla: habla(t, P11 + 0.2, P11 + 1.4), sorpresa: t > @(diogenes,58.68) + 0.2 && t < @(diogenes,59.96) }); const [mx, my] = r.mano; R.linea(mx, my + 6, mx - 2, my - 12, H('#8a6a3a')); }
  // una lagartija sube por la columna
  { const y = rd(160 - ((t * 9) % 40)); R.rect(144, y, 144, y + 6, H('#6a8a3a')); R.pset(143, y + 2, H('#6a8a3a')); R.pset(145, y + 4, H('#6a8a3a')); R.pset(144, y - 1, H('#4a6a2a')); }
  // Atom entra, se planta delante (su sombra cubre la losa), mira «?»; se aparta y la hora salta: «!»
  const ax = t < aside ? mov(t, P11 + 0.05, step, 40, 128) : mov(t, aside, aside + 0.4, 128, 84);
  if (tapa) for (let j = -12; j <= 12; j++) for (let i = -38; i <= 38; i++) if ((i / 38) ** 2 + (j / 12) ** 2 <= 1) osc(168 + i, 118 + j, 0.38);
  T.AT.atom(R, ax, 172, t, { s: 2, dir: t < aside ? 1 : 1, pose: t < step ? 'camina' : t < aside ? 'piensa' : t < blocking ? 'brazos' : 'piensa', cara: t > aside + 0.1 && t < blocking ? 'sorpresa' : t > blocking ? 'sonrisa' : 'normal' });
  if (t > step + 0.3 && t < aside) R.bocadillo(rd(ax) + 10, 126, { icono: '?' });
  if (t > aside + 0.15 && t < blocking + 0.3) R.bocadillo(rd(ax) + 10, 126, {});
};

// ── 12 · el estrecho desde lo alto, al amanecer: Europa arriba, Asia abajo; la flota cruza en filas ──────────────
const CAMPOS = [[H('#8aa050'), H('#6a8a40')], [H('#b8b060'), H('#98903e')], [H('#a8c060'), H('#86a044')], [H('#c8a868'), H('#a8885a')], [H('#7a9a4a'), H('#5a7a36')]];
const CAMPO = (x, y, k) => { const xx = x + Math.sin(y * 0.09 + k) * 5, yy = y + Math.sin(x * 0.05) * 3, id = Math.floor(xx / 23) * 13 + Math.floor(yy / 11) * 7, c = CAMPOS[Math.floor(hh(id, k, 26) * 5)];
  if (Math.abs((xx % 23) - 11.5) > 10.8 || Math.abs((yy % 11) - 5.5) > 4.9) return H('#d8c89a');
  if (hh(x >> 1, y >> 1, k) > 0.93) return H('#4e6a30'); return (hh(id, 2, k) > 0.5 ? (x + y) % 3 === 0 : y % 2 === 0) ? c[1] : c[0]; };
const p12 = (t) => {
  R.copiar(horno('p12', () => {
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const c1 = Math.sin(x * 0.05 + y * 0.11) * 0.5 + Math.sin(x * 0.013 - y * 0.03) * 0.5; R.pset(x, y, c1 > 0.55 ? H('#3a7ab0') : c1 < -0.5 ? H('#1e4e80') : H('#2a6498')); }
    // las costas: Europa (arriba) y Asia (abajo) con playa, campos, colinas y pueblos
    const cA = (x) => 44 + Math.sin(x * 0.021) * 9 + Math.sin(x * 0.07) * 3, cB = (x) => 138 + Math.sin(x * 0.017 + 1.2) * 10 + Math.sin(x * 0.06) * 3;
    for (let x = 0; x < 320; x++) { const a = rd(cA(x)), b = rd(cB(x));
      for (let y = 0; y <= a; y++) { const d = a - y; R.pset(x, y, d < 2 ? H('#f0e0b0') : d < 3 ? H('#d8c48a') : CAMPO(x, y, 16)); }
      for (let y = b; y < 180; y++) { const d = y - b; R.pset(x, y, d < 2 ? H('#f0e0b0') : d < 4 ? H('#e0cc90') : CAMPO(x, y, 17)); }
      R.pset(x, a + 1, H('#bcd8e8')); R.pset(x, b - 1, H('#bcd8e8')); if (x % 5 < 3) R.pset(x, b - 2, H('#8ab8d8')); }
    for (let q = 0; q < 18; q++) { const x = 30 + rd(hh(q, 1, 18) * 160), y = rd(cA(x)) - 8 - rd(hh(q, 2, 18) * 14); R.rect(x, y, x + 3, y + 2, H('#f0e8d8')); R.rect(x, y, x + 3, y, H('#c86a44')); }
    for (let q = 0; q < 26; q++) { const x = rd(hh(q, 3, 18) * 320), y = rd(cB(x)) + 8 + rd(hh(q, 4, 18) * 26); R.disco(x, y, 2, H('#4a6a30')); R.pset(x - 1, y - 1, H('#7a9a4a')); }
    // las tiendas del campamento en la playa de Asia y el río Escamandro
    for (let q = 0; q < 10; q++) { const x = 190 + q * 12, y = rd(cB(x)) + 6 + (q % 2) * 5; R.poligono([[x, y + 4], [x + 4, y], [x + 8, y + 4]], H('#f0e4c8')); R.linea(x + 4, y, x + 8, y + 4, H('#b8a888')); }
    for (let y = 150; y < 180; y++) { const x = rd(96 + Math.sin(y * 0.2) * 4); R.rect(x, y, x + 3, y, H('#4a8ab8')); }
  }));
  // las corrientes que pasan y los destellos del sol naciente
  olas(0, 56, 319, 128, t, H('#8ac0e0'), H('#ffffff'), 3, 46, 9);
  for (let q = 0; q < 10; q++) { const x = rd(hh(q, 5) * 320), y = 60 + rd(hh(q, 6) * 64); if (Math.sin(t * 4 + q * 2) > 0.7) { R.pset(x, y, H('#fff4d0')); R.pset(x + 1, y, H('#fff4d0')); } }
  // la flota: tres filas que bajan de Europa a Asia; la nave de Alejandro, con la vela púrpura, delante
  const u = t - P12;
  for (let f = 0; f < 3; f++) for (let k = 0; k < 6; k++) { const x = 54 + f * 46 + k * 26 + Math.sin(k * 1.7) * 4, y = 36 + ((u * 7 + k * 15 + f * 6) % 96); if (y > 40 && y < 134) trirremeArriba(x, y, t, 1.1, H('#e8dcc0'), k + f * 7); }
  trirremeArriba(170, 58 + u * 9, t, 1.8, H('#8a3a9a'), 99);
  // gaviotas que cruzan
  for (let k = 0; k < 4; k++) pajaro((k * 70 + t * 22) % 360 - 20, 100 + k * 12 + Math.sin(t + k) * 4, t + k, H('#f4f4f4'));
};

// ── 13 · la playa de Asia (asia estrecho general): la nave grande llega; «30000» en «thirty thousand» ──────────────
const p13 = (t) => {
  const o = { encuadre: 'estrecho', camara: 'general', vela: 'abierta' }; const g = T.asia(R, t, o);
  const mil = @(estrecho,67.97), land = @(estrecho,71.35);
  const [px, py] = g.proa || [104, 117];
  for (const [d, x] of [[EL.soldadoAM, 26], [EL.soldadoAM, 44], [EL.soldadoAM, 62], [EL.hefestionAM, 80]]) A(d, x, py, t, { dir: 1, sonrisa: t > mil, dedo: x === 44 && t > land });
  const r = A(EL.alejandroAM, px - 9, py, t, { dir: 1, sostiene: t > land - 0.8 ? [px + 4, py - 20] : true, habla: habla(t, P13, mil) });
  { const [mx, my] = r.mano; if (t > land - 0.8) lanza(mx - 6, my + 6, mx + 10, my - 6); else lanza(mx, my + 8, mx, my - 14); }
  if (t > mil) { const e = lin(t, mil, mil + 0.3); R.numero('30000', 200, rd(52 - e * 4), { tam: 16, centro: true }); }
  T.asiaDelante(R, t, o);
};

// ── 14 · la proa de cerca: Alejandro lanza la lanza en «hurls» y se clava en la arena en «plants» ─────────────────
const lanzaG = (x0, y0, x1, y1) => { lanza(x0, y0, x1, y1); lanza(x0 + 1, y0, x1 + 1, y1); const dx = x1 - x0, dy = y1 - y0, n = Math.hypot(dx, dy) || 1; R.disco(rd(x1 + dx / n * 3), rd(y1 + dy / n * 3), 2, H('#d8dce8')); R.pset(rd(x1 + dx / n * 3), rd(y1 + dy / n * 3) - 1, H('#ffffff')); };
const p14 = (t) => {
  const o = { encuadre: 'estrecho', camara: 'cerca', pasarela: false }; const g = T.asia(R, t, o);
  const hurls = @(estrecho,73.31), plants = @(estrecho,74.67);
  const [px, py] = g.proa || [80, 108], [lx, ly] = g.lanza || [190, 156];
  for (const [d, x] of [[EL.soldadoAM, 6], [EL.soldadoAM, 24], [EL.hefestionAM, 44]]) A(d, x, py, t, { dir: 1, salto: t > plants + 0.2 && t < plants + 0.6 ? 2 : 0, sonrisa: t > plants, sorpresa: t > hurls && t < plants });
  const r = A(EL.alejandroAM, px - 9, py, t, { dir: 1, sostiene: t < hurls ? [px + 2, py - 22] : undefined, dedo: t > hurls && t < plants + 0.8, sonrisa: t > plants });
  if (t < hurls) { const [mx, my] = r.mano, k = lin(t, hurls - 0.6, hurls); lanzaG(mx - 12 - k * 4, my + 6 + k * 2, mx + 12, my - 10); }
  else if (t < plants) { const u = lin(t, hurls, plants), Q = (w) => [lerp(px + 4, lx, w), lerp(py - 26, ly - 10, w) - Math.sin(w * Math.PI) * 36], [x, y] = Q(u), [x2, y2] = Q(Math.min(1, u + 0.03)), ang = Math.atan2(y2 - y, x2 - x); lanzaG(x - Math.cos(ang) * 16, y - Math.sin(ang) * 16, x + Math.cos(ang) * 12, y + Math.sin(ang) * 12); for (let k = 1; k < 4; k++) { const [x3, y3] = Q(Math.max(0, u - k * 0.05)); R.pset(rd(x3), rd(y3), mez(H('#ffffff'), H('#a8c8e0'), k / 4)); } }
  else { const v = Math.sin((t - plants) * 30) * Math.max(0, 1 - (t - plants) * 1.6) * 2; lanzaG(lx - 10 + v, ly - 26, lx, ly); for (let k = 0; k < 10; k++) osc(lx + 2 + k, ly + 1, 0.4 - k * 0.03);
    if (t < plants + 0.9) { const f = (t - plants) / 0.9; for (let k = 0; k < 9; k++) R.disco(rd(lx + Math.cos(k * 0.75) * f * 14), rd(ly - Math.abs(Math.sin(k * 0.75)) * f * 9), rd(3 - f * 2), mez(H('#f0dca8'), H('#c8b080'), f)); if (f < 0.25) for (let k = 0; k < 8; k++) R.linea(lx, ly - 2, rd(lx + Math.cos(k * 0.785) * 8), rd(ly - 2 + Math.sin(k * 0.785) * 6), H('#fff8d0')); } }
  T.asiaDelante(R, t, o);
};

// ── 15 · la arena de Asia a ras de suelo: la lanza clavada; Alejandro salta de la nave, la toca y abre los brazos a
//    la tierra; los soldados alzan las lanzas para la guerra y él dice que no y señala la colina de Troya ───────────
const p15 = (t) => {
  R.copiar(horno('p15c', () => { R.rect(0, 0, 319, 47, H('#4a6aa8')); for (let y = 0; y < 48; y++) for (let x = 0; x < 320; x++) if (hh(x >> 1, y >> 1, 67) > 0.55 - y / 200) R.pset(x, y, mez(H('#4a6aa8'), H('#7a8ac0'), 0.08 + y / 260)); for (let q = 0; q < 14; q++) { const x = rd(hh(q, 1, 66) * 250), y = 4 + rd(hh(q, 2, 66) * 38); R.pset(x, y, mez(H('#4a6aa8'), H('#f8f0e0'), 0.3)); } rampa(0, 48, 319, 96, [H('#4a6aa8'), H('#7a8ac0'), H('#d8a0a8'), H('#f8c8a0'), H('#fce8c0')]);
    for (let r = 12; r > 0; r -= 3) R.disco(262, 86, r + 4, mez(H('#f8c8a0'), H('#fff8e0'), 1 - r / 12)); R.disco(262, 86, 6, H('#fffbe8')); }));
  pasan(t, [[30, 26, 50, 1.6], [200, 14, 44, 1.0], [110, 50, 30, 3.4]], NUBT);
  bandada(t, 200, 40, -6, 3, H('#4a3a50'));
  pegar(horno('p15t', () => {
    sierra(5.3, 84, 24, [H('#9a9ac8'), H('#7a7ab0'), H('#60609a')], [H('#f4f0f8'), H('#d0cce4')], 104);
    // la llanura de Troya con sus campos y la colina con la muralla a la derecha
    for (let y = 96; y <= 116; y++) for (let x = 110; x < 320; x++) R.pset(x, y, (Math.floor(x / 18) + Math.floor(y / 5)) % 3 === 0 ? H('#b8b060') : hh(x, y, 19) > 0.9 ? H('#6a8a40') : H('#94a454'));
    for (let x = 226; x < 300; x++) { const top = rd(92 - 8 * Math.sin((x - 226) / 74 * Math.PI)); for (let y = top; y <= 100; y++) R.pset(x, y, y < top + 2 ? H('#c8b880') : H('#a89a68')); }
    for (let x = 240; x < 286; x += 3) R.rect(x, 82 + rd(Math.abs(x - 263) * 0.12), x + 2, 86 + rd(Math.abs(x - 263) * 0.12), H('#e0d4b0')); R.rect(258, 76, 266, 84, H('#e8dcc0'));
    // el mar a la izquierda, con la orilla en diagonal
    for (let y = 92; y <= 179; y++) for (let x = 0; x < 320; x++) { const ox = 150 - (y - 92) * 1.6; if (x > ox) continue; R.pset(x, y, x > ox - 3 ? H('#e8f4f8') : y < 100 ? H('#6aa0c8') : (x + y * 2) % 13 === 0 ? H('#8ac0e0') : H('#3a7ab0')); }
    // la arena con ondas, conchas, algas y huellas
    for (let y = 100; y <= 179; y++) for (let x = 0; x < 320; x++) { const ox = 150 - (y - 92) * 1.6; if (x <= ox) continue; const w = Math.sin(x * 0.12 + y * 0.9 + Math.sin(x * 0.03) * 2);
      R.pset(x, y, x < ox + 6 ? H('#b8a070') : w > 0.85 ? H('#f8e8c0') : hh(x, y, 20) > 0.95 ? H('#c8a878') : y > 150 ? H('#e8d0a0') : H('#e0c890')); }
    for (let q = 0; q < 26; q++) { const x = 60 + rd(hh(q, 1, 21) * 250), y = 126 + rd(hh(q, 2, 21) * 50); if (q % 3 === 0) { R.pset(x, y, H('#f8f0e8')); R.pset(x + 1, y, H('#e8b8a8')); } else if (q % 3 === 1) { R.linea(x, y, x + 3, y - 1, H('#4a7a3a')); } else R.pset(x, y, H('#a88a60')); }
    // la resaca: las líneas de espuma seca, un tronco a la deriva, un ánfora medio enterrada y las huellas
    for (let k = 1; k < 4; k++) for (let y = 100; y < 180; y++) { const ox = rd(150 - (y - 92) * 1.6 + k * 7 + Math.sin(y * 0.3 + k) * 2); if ((y + k) % 3) R.pset(ox, y, H('#c8b488')); }
    R.rect(214, 150, 246, 153, H('#8a6a4a')); R.rect(214, 150, 246, 150, H('#b8987a')); R.disco(246, 151, 2, H('#6a4a30')); R.linea(222, 149, 226, 145, H('#8a6a4a'));
    R.poligono([[268, 140], [280, 140], [282, 150], [266, 150]], H('#b8673c')); R.rect(271, 136, 277, 140, H('#a85a30')); R.linea(266, 150, 282, 150, H('#c8a878'));
    for (let q = 0; q < 40; q++) { const x = 110 + rd(hh(q, 3, 21) * 200), y = 118 + rd(hh(q, 4, 21) * 60); R.pset(x, y, H('#a88a60')); R.pset(x + 1, y, H('#f0dcae')); }
    for (let k = 0; k < 8; k++) { const x = 118 + k * 5, y = 168 + (k % 2) * 3; R.rect(x, y, x + 1, y, H('#b89870')); }
    // las naves varadas con su ojo pintado
    for (const [x, y, s] of [[-6, 118, 1], [36, 106, 0.8]]) { R.poligono([[x, y], [x + 70 * s, y], [x + 84 * s, y - 14 * s], [x + 60 * s, y + 10 * s], [x + 6, y + 12 * s]], H('#6a4024')); R.linea(x, y, x + 70 * s, y, H('#a8743a')); R.disco(rd(x + 66 * s), rd(y + 2), 2, H('#f4f4f4')); R.pset(rd(x + 66 * s), rd(y + 2), K);
      R.linea(rd(x + 30 * s), y, rd(x + 30 * s), rd(y - 50 * s), H('#5a3a1e')); for (let j = 0; j < 4; j++) R.linea(rd(x + 12 * s), rd(y + 4 + j * 2), rd(x + 56 * s), rd(y + 4 + j * 2), H('#8a5a30')); }
  }));
  olas(0, 96, 120, 179, t, H('#c8e4f4'), H('#ffffff'), 5, 30, 4);
  for (let y = 100; y < 180; y++) { const ox = rd(150 - (y - 92) * 1.6 + Math.sin(t * 1.6 + y * 0.2) * 3); R.pset(ox, y, H('#ffffff')); R.pset(ox + 1, y, H('#e8f4f8')); }
  const all = @(estrecho,77.27), war = @(estrecho,82.13), its = @(estrecho,83.20);
  // la lanza clavada en primer término (con su sombra en la arena)
  for (let k = 0; k < 30; k++) osc(176 + k, 168 + rd(k * 0.12), 0.35);
  lanzaG(170, 168, 160, 124); R.rect(169, 166, 173, 169, H('#c8a878'));
  // un cangrejo que corre; las gaviotas
  { const x = rd(250 - ((t * 14) % 90)); R.rect(x, 170, x + 4, 172, H('#d85a3a')); R.pset(x - 1, 169, H('#d85a3a')); R.pset(x + 5, 169, H('#d85a3a')); for (let i = 0; i < 4; i++) R.pset(x + i, 173 - (Math.floor(t * 12 + i) % 2), H('#a83a2a')); }
  for (let k = 0; k < 3; k++) pajaro((k * 90 + t * 16) % 360 - 20, 60 + k * 10, t + k, H('#f8f8f8'));
  // los soldados que bajan y esperan con las lanzas; en «war» las alzan
  for (const [k, x] of [[0, 70], [1, 88], [2, 106]]) { const v = lin(t, P15 + 0.6 + k * 0.4, P15 + 2.4 + k * 0.4), xx = lerp(100 + k * 14, x, ease(v)), yy = lerp(132, 150, ease(v)); const r = A(EL.soldadoAM, xx, yy, t, { dir: 1, anda: v > 0 && v < 1, sostiene: true, habla: habla(t, war - 0.5, its), sonrisa: t > war - 0.6 && t < its });
    const [mx, my] = r.mano; if (t > war - 0.4 && t < its + 0.2) lanza(mx, my + 2, mx + 3, my - 20); else lanza(mx - 2, my + 8, mx + 1, my - 14); }
  // Alejandro salta de la proa, va a la lanza y la toca; abre los brazos a Asia; dice que no y señala Troya
  const j = lin(t, P15 + 0.3, P15 + 1.0), ax = t < P15 + 1.0 ? lerp(46, 112, j) : mov(t, P15 + 1.1, all - 0.1, 112, 150), ay = t < P15 + 1.0 ? lerp(118, 166, j) - Math.sin(j * Math.PI) * 16 : 166;
  const no = t > war + 0.1 && t < its;
  A(EL.hefestionAM, mov(t, P15 + 1.5, all + 1.2, 78, 124), 162, t, { dir: 1, anda: t > P15 + 1.5 && t < all + 1.2, sonrisa: t > all + 0.6 });
  A(EL.alejandroAM, ax, ay, t, { dir: no ? (Math.sin(t * 16) > 0 ? -1 : 1) : 1, anda: t > P15 + 1.1 && t < all - 0.1, salto: t > P15 + 0.2 && t < P15 + 0.35 ? 2 : 0, brazos: t > all + 0.4 && t < all + 2.4, sostiene: t > all - 0.1 && t < all + 0.4 ? [162, 140] : undefined, dedo: t > its, sonrisa: t > all + 0.4 && t < war });
};

// ── 16 · Troya (asia troya general): Alejandro y Hefestión suben por el camino hacia el pueblo, con sus coronas ────
const p16 = (t) => {
  const o = { encuadre: 'troya', camara: 'general' }; const g = T.asia(R, t, o);
  const troy = @(estrecho,84.47), small = @(estrecho,87.23);
  // por el camino que sube a la puerta: (236,128) → (112,86)
  for (const [k, d] of [[0, EL.alejandroAM], [1, EL.hefestionAM]]) { const u = lin(t, P16 + 0.2 + k * 0.5, P17 + 0.2 + k * 0.5) * 0.62 - 0.12 - k * 0.1, x = 236 - 124 * u, y = 128 - 42 * u + 22;
    const r = A(d, x - 7, y, t, { dir: -1, anda: true, sostiene: true, sonrisa: t > small }); const [mx, my] = r.mano; corona(mx - 2, my - 3, 1.2, t); }
  // un pastor con sus cabras se aparta y saluda en «Troy»
  A(EL.comercianteAM, 292, 168, t, { dir: -1, dedo: t > troy && t < troy + 1.2, sonrisa: t > troy });
  T.asiaDelante(R, t, o);
};

// ── 17 · los dos túmulos (asia troya cerca): Alejandro deja la corona en la tumba de Aquiles en «wreath»; Hefestión,
//    la suya en la de Patroclo en «lays another» ───────────────────────────────────────────────────────────────
const p17 = (t) => {
  const o = { encuadre: 'troya', camara: 'cerca' }; const g = T.asia(R, t, o);
  const tumbas = g.tumbas || [[100, 115], [236, 117]];
  const wreath = @(estrecho,90.35), lays = @(estrecho,94.29);
  // Alejandro: de la izquierda a la estela de Aquiles; Hefestión: a la de Patroclo
  const ua = lin(t, P17 + 0.05, wreath - 0.3), ax = lerp(24, 116, ease(ua)), da = t > wreath ? 1 : 1;
  const uh = lin(t, wreath + 0.6, lays - 0.3), hx = lerp(60, 250, ease(uh));
  const ra = A(EL.alejandroAM, ax, 156, t, { dir: t < wreath + 0.2 ? (ua < 1 ? 1 : -1) : -1, anda: ua > 0 && ua < 1, sostiene: t < wreath ? (ua >= 1 ? [tumbas[0][0] + 6, tumbas[0][1] + 2] : true) : undefined, triste: t > wreath + 0.4 && t < lays });
  if (t < wreath) { const [mx, my] = ra.mano; corona(mx, my - 3, 1.5, t); } else corona(tumbas[0][0], tumbas[0][1], 2, t);
  const rh = A(EL.hefestionAM, hx, 156, t, { dir: uh < 1 ? 1 : -1, anda: uh > 0 && uh < 1, sostiene: t < lays ? (uh >= 1 ? [tumbas[1][0] + 6, tumbas[1][1] + 2] : true) : undefined, sonrisa: t > lays + 0.4 });
  if (t < lays) { const [mx, my] = rh.mano; corona(mx, my - 3, 1.5, t); } else corona(tumbas[1][0], tumbas[1][1], 2, t);
  for (const [tt, tb] of [[wreath, 0], [lays, 1]]) if (t > tt && t < tt + 0.8) { const f = (t - tt) / 0.8; for (let k = 0; k < 6; k++) R.pset(rd(tumbas[tb][0] + Math.cos(k) * 9 * f), rd(tumbas[tb][1] + Math.sin(k) * 8 * f), H('#fff4b0')); }
  T.asiaDelante(R, t, o);
};

const efectos = [
  [@(egas,5.30), 'pasos'], [@(egas,10.80), 'publico'], [@(egas,14.60), 'publico'], [@(egas,14.70), 'pajaros'], [@(egas,21.45), 'viento'],
  [@(egas,24.60), 'publico'], [@(egas,26.60), 'whoosh'], [@(diogenes,33.90), 'golpecito'], [@(diogenes,35.20), 'pop'],
  [@(diogenes,37.00), 'tic'], [@(diogenes,38.48), 'golpecito'], [@(diogenes,41.30), 'pasos'], [@(diogenes,43.00), 'guau'], [@(diogenes,45.90), 'golpecito'],
  [@(diogenes,47.80), 'pasos'], [@(diogenes,56.60), 'guau'], [@(diogenes,57.80), 'pasos'], [@(diogenes,58.80), 'boing'],
  [@(estrecho,62.00), 'ola'], [@(estrecho,68.00), 'brillo'], [@(estrecho,73.35), 'whoosh'], [@(estrecho,74.67), 'toc'],
  [@(estrecho,76.70), 'chof'], [@(estrecho,82.20), 'publico'], [@(estrecho,84.50), 'pasos'], [@(estrecho,90.40), 'brillo'], [@(estrecho,94.35), 'brillo'],
];
const año = (t) => (t < P6 ? -336 : t < P12 ? -335 : -334);
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13], [P14, p14], [P15, p15], [P16, p16], [P17, p17]], { efectos, cartela: '336', año });
"""

E['am-rey'] = ('El rey de veinte años', """// am-rey (frases 11–13) · 17 planos · cartela 336 · barra del año −336 → −335 (en Tebas) → −334 (en el estrecho)
// 1 pela palacio general: la mañana de la boda; Filipo cruza el patio · 2 egas cerca: la procesión; Filipo entra solo
// 3 egas general: revuelo en la entrada en «bodyguards» (no se ve nada más) · 4 egas gradas: Alejandro, 20, se levanta
// 5 fondo local Atenas: el corro que baila; el estandarte al fuego en «fall» · 6 mapaRuta cerca (Pela): Tebas se
// rebela y Atom la quita · 7 fondo local inserto de la mesa: las fichas se ponen en fila · 8 fondo local Corinto:
// Diógenes y su tinaja · 9 pela llanura general: la sombra de Alejandro · 10 fondo local la muralla del Craneo: la
// oferta y «apártate» · 11 fondo local GAG del reloj de sol · 12 fondo local el estrecho desde lo alto · 13 asia
// estrecho general: «30000» · 14 asia estrecho cerca: la lanza · 15 fondo local la arena de Asia · 16 asia troya
// general · 17 asia troya cerca: las coronas en «wreath» y «lays».""", COMUN + _en('am-rey', REY))

# ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════
GORDIO = r"""
import { palmera } from '/atomo/plato/escenas/eg-comun.js';
// ── los cortes (en la palabra inglesa que toca) ──
const G2 = @(gordio,5.64), G3 = @(gordio,11.48), G4 = @(gordio,16.54), G5 = @(gordio,21.20), G6 = @(gordio,25.90);
const M1 = @(iso,30.10), M2 = @(iso,36.05), M3 = @(iso,41.19), M4 = @(iso,46.59), M5 = @(iso,52.05);
const S1 = @(sisigambis,55.81), S2 = @(sisigambis,60.71), S3 = @(sisigambis,65.29), S4 = @(sisigambis,69.57), S5 = @(sisigambis,74.99), S6 = @(sisigambis,80.19);
const DAMA = { T: H('#7a3a8a'), t: H('#5a2a6a'), A: H('#e8c860'), a: H('#b89a40') }, DAMA2 = { T: H('#3a6a8a'), t: H('#2a4e6a'), A: H('#f0e4c8'), a: H('#c8b898') };
const FRIGIO = [H('#a8302a'), H('#1e1a18'), H('#f0e4c8'), H('#c88a3a')];
// la cuerda de corteza enmarañada: un ovillo de lazos sin cabos, a escala r; abre 0–1 lo parte en dos mitades
const nudoG = (cx, cy, r, t, abre = 0) => { for (let k = 0; k < 16; k++) { const a0 = hh(k, 1, 31) * 6.28, rx = r * (0.5 + hh(k, 2, 31) * 0.5), ry = r * (0.35 + hh(k, 3, 31) * 0.45), rot = hh(k, 4, 31) * 3.14;
    for (let i = 0; i < 40; i++) { const a = a0 + i / 40 * 6.28, ex = Math.cos(a) * rx, ey = Math.sin(a) * ry, x = ex * Math.cos(rot) - ey * Math.sin(rot), y = ex * Math.sin(rot) + ey * Math.cos(rot), lado = x < 0 ? -1 : 1;
      const ox = (hh(k, 5, 31) - 0.5) * r * 0.7, oy = (hh(k, 6, 31) - 0.5) * r * 0.5, X = rd(cx + ox + x + lado * abre * r * 0.9), Y = rd(cy + oy + y + abre * Math.abs(x) * 0.5 + abre * r * 0.6);
      R.pset(X, Y, (i + k) % 7 === 0 ? H('#3a2414') : y < -r * 0.2 ? H('#c89a5a') : (k % 3 === 0 ? H('#8a5a30') : H('#a8743e'))); R.pset(X, Y + 1, H('#5a3a1e')); } } };
// el meandro frigio pintado (rojo, negro y crema) en una banda
const friso = (x0, y0, x1, y1) => { R.rect(x0, y0, x1, y1, FRIGIO[2]); R.rect(x0, y0, x1, y0, FRIGIO[1]); R.rect(x0, y1, x1, y1, FRIGIO[1]); const h = y1 - y0 - 2;
  for (let x = x0; x <= x1; x++) { const m = (x - x0) % (h * 2); for (let y = y0 + 1; y < y1; y++) { const j = y - y0 - 1; if ((m < 2 || (j < 2 && m < h) || (j > h - 3 && m >= h - 1 && m < h * 2 - 2) || (m >= h - 1 && m < h + 1 && j > 1)) && j >= 0) R.pset(x, y, Math.floor((x - x0) / (h * 2)) % 2 ? FRIGIO[0] : FRIGIO[1]); } } };

// ── G1 · Gordio desde el camino: la ciudadela sobre su colina, los túmulos, el río; Alejandro llega en Bucéfalo ─────
const g1 = (t) => {
  R.copiar(horno('go1c', () => { rampa(0, 0, 319, 100, [H('#4a86c8'), H('#6aa2d8'), H('#94c0e4'), H('#d4e4e4')]);
    for (let r = 13; r > 0; r -= 3) R.disco(232, 34, r + 5, mez(H('#94c0e4'), H('#fff8d8'), 1 - r / 13)); R.disco(232, 34, 7, H('#fffce8')); }));
  pasan(t, [[30, 20, 50, 1.8], [150, 36, 36, 3.0], [260, 56, 44, 1.2]]);
  pegar(horno('go1t', () => {
    sierra(7.1, 92, 16, [H('#a8a8c8'), H('#8888b0'), H('#70709a')], null, 116);
    // los túmulos de los reyes frigios a la derecha, con su camino de tierra
    for (const [cx, rw, h] of [[252, 50, 24], [306, 28, 13], [206, 22, 10]]) for (let x = cx - rw; x <= cx + rw; x++) { const top = rd(112 - h * Math.sqrt(Math.max(0, 1 - ((x - cx) / rw) ** 2))); for (let y = top; y <= 112; y++) R.pset(x, y, y < top + 2 ? H('#b8c878') : x < cx - rw / 3 ? H('#9ab060') : hh(x >> 1, y >> 1, 32) > 0.85 ? H('#6a8a40') : H('#86a050')); }
    for (let k = 0; k < 18; k++) R.pset(250 + rd(Math.sin(k * 0.4) * 6), 112 - k, H('#d8c89a'));
    // la colina de la ciudadela con sus estratos, la muralla de sillares, las torres y la puerta
    for (let x = 22; x <= 214; x++) { const d = Math.abs(x - 118), top = rd(d < 64 ? 76 : 76 + (d - 64) * 0.9); for (let y = top; y <= 116; y++) R.pset(x, y, hh(x >> 1, y, 33) > 0.9 ? H('#8a7a5a') : (y - top) % 9 === 0 ? H('#a89470') : y < top + 2 ? H('#d8c49a') : x < 118 ? H('#c4ae84') : H('#b09a72')); }
    for (let q = 0; q < 26; q++) { const x = 40 + rd(hh(q, 1, 57) * 156), top = 76 + Math.max(0, Math.abs(x - 118) - 64) * 0.9, y = rd(top + 6 + hh(q, 2, 57) * (34 - (top - 76))); if (y < 112) { R.rect(x, y - 4, x + 6, y, H('#e8d8b8')); R.rect(x, y - 5, x + 6, y - 5, H('#b86a3a')); R.rect(x + 2, y - 2, x + 3, y, H('#6a5a48')); } }
    for (let q = 0; q < 40; q++) { const x = 30 + rd(hh(q, 3, 57) * 176), top = 76 + Math.max(0, Math.abs(x - 118) - 64) * 0.9, y = rd(top + 3 + hh(q, 4, 57) * (36 - (top - 76))); if (y < 113) { R.rect(x, y, x + 2, y + 1, H('#6a8a3a')); R.pset(x + 1, y - 1, H('#8aaa4a')); } }
    for (let k = 0; k < 36; k++) { const y = 77 + k, x = rd(118 + Math.sin(k * 0.35) * (8 + k * 0.6)); R.rect(x, y, x + 2, y, H('#e8d4a8')); }
    sillares(56, 60, 180, 76, [H('#e0d0b0'), H('#c8b490'), H('#8a7a60')], 34, 4, 9);
    for (const x of [52, 98, 128, 176]) { R.rect(x, 52, x + 10, 76, H('#d4c09c')); R.rect(x + 8, 52, x + 10, 76, H('#9a8a6a')); for (let i = 0; i < 10; i += 4) R.rect(x + i, 49, x + i + 1, 51, H('#d4c09c')); }
    R.rect(110, 62, 126, 76, H('#4a3a2e')); R.disco(118, 62, 8, H('#4a3a2e'));
    for (let q = 0; q < 7; q++) casa(64 + q * 16, 52, 12, 6, q + 50, [H('#e8d8b8'), H('#d0bc98'), H('#9a8668')]);
    R.poligono([[136, 44], [150, 34], [164, 44]], H('#b86a3a')); R.rect(138, 44, 162, 52, H('#f0e4c8')); for (let x = 140; x < 162; x += 4) R.rect(x, 45, x + 1, 51, H('#c8b898'));
    // la llanura con el río Sangario
    prado(0, 112, 319, 179, [H('#a8c068'), H('#8aa850'), H('#6a8a3a')], 35);
    for (let x = 0; x < 320; x++) { const yc = 126 + Math.sin(x * 0.028) * 5 + Math.sin(x * 0.09) * 1.5, w = 3 + x * 0.01; for (let y = rd(yc - w); y <= rd(yc + w); y++) R.pset(x, y, y === rd(yc - w) ? H('#d8ecf0') : hh(x, y, 36) > 0.9 ? H('#a8d0e8') : H('#5a98c8')); R.pset(x, rd(yc + w) + 1, H('#6a7a3a')); if (x % 7 === 0) R.linea(x, rd(yc - w) - 1, x + 1, rd(yc - w) - 4, H('#5a7a30')); }
    // el camino de tierra que sube a la puerta, con su puente de tablas
    for (let y = 112; y <= 179; y++) { const u = (y - 112) / 67, x = rd(118 - u * 60 + Math.sin(u * 3) * 10), w = rd(2 + u * 9); for (let i = -w; i <= w; i++) R.pset(x + i, y, hh(x + i, y, 37) > 0.9 ? H('#b89870') : Math.abs(i) === w ? H('#a88a60') : H('#d8c094')); }
    R.rect(100, 120, 120, 125, H('#8a5a30')); for (let x = 100; x <= 120; x += 3) R.rect(x, 120, x, 125, H('#5a3a1e'));
  }));
  // el agua que corre y brilla
  for (let q = 0; q < 14; q++) { const x = rd((hh(q, 1) * 320 + t * 9) % 320), y = rd(126 + Math.sin(x * 0.028) * 5); if (Math.sin(t * 3 + q) > 0.2) R.pset(x, y, H('#e8f4f8')); }
  // las cigüeñas
  for (let k = 0; k < 3; k++) pajaro((k * 40 + t * 10) % 360 - 20, 60 + k * 6 + Math.sin(t * 1.3 + k) * 3, t + k, H('#f4f4f0'));
  const reaches = @(gordio,2.28), gordium = @(gordio,2.66), turkey = @(gordio,4.76);
  // la columna del ejército sube por el camino hacia la puerta
  for (let k = 0; k < 16; k++) { const u = ((t * 0.035 + k * 0.06) % 1), y = 178 - u * 64, uu = (y - 112) / 67, x = 118 - uu * 60 + Math.sin(uu * 3) * 10 + (k % 2 ? 3 : -3) * uu; if (y < 168) { gentecilla(x, y, t, k % 3 ? H('#a8302a') : H('#c8a040'), k, true, 1); if (k % 3 === 1) R.linea(rd(x), rd(y) - 8, rd(x) + 1, rd(y) - 15, H('#8a6a4a')); } }
  // el pastor con sus ovejas a la derecha: en «Gordium» se vuelve y señala a los jinetes
  for (const [x, s, k] of [[226, 164, 0], [244, 170, 1], [262, 160, 2], [300, 168, 3]]) c_oveja(R, x, s, t + k * 1.3, { dir: k % 2 ? -1 : 1, come: true });
  { const r = A(EL.comercianteAM, 274, 174, t, { dir: -1, sostiene: true, dedo: t > gordium && t < turkey, sorpresa: t > reaches && t < gordium + 0.4 }); const [mx, my] = r.mano; R.linea(mx, my + 6, mx - 1, my - 12, H('#7a5a3a')); R.pset(mx - 2, my - 13, H('#7a5a3a')); R.pset(mx - 3, my - 12, H('#7a5a3a')); }
  // Alejandro en Bucéfalo y Hefestión llegan al paso; Alejandro para y señala la ciudadela en «Turkey»
  const u = lin(t, 0.2, reaches + 1.0), ax = lerp(-30, 136, ease(u)), anda = u > 0 && u < 1;
  caballo(ax - 52, 166, t + 0.4, { pelo: 'castano', anda, dir: 1, jinete: { def: EL.hefestionAM, o: { sonrisa: t > turkey } } });
  caballo(ax, 172, t, { pelo: 'negro', anda, dir: 1, jinete: { def: EL.alejandroAM, o: { dedo: t > turkey - 0.1, habla: habla(t, gordium, turkey) } } });
  if (u > 0 && u < 1) for (let k = 0; k < 4; k++) { const f = (t * 2 + k / 4) % 1; R.disco(rd(ax - 14 - f * 16), rd(170 - f * 6), rd(1 + f * 2), mez(H('#e0d0a8'), H('#c8b890'), f)); }
};

// ── G2 · el templo de Zeus en penumbra: el carro antiguo y el nudo bajo el haz de luz; Atom busca los cabos ────────
const g2 = (t) => {
  const o = { encuadre: 'nudo', camara: 'general' }; const g = T.gordio(R, t, o); const [nx, ny] = g.nudo || [162, 118];
  const knot = @(gordio,8.12), tangled = @(gordio,8.76), seen = @(gordio,10.72);
  // dos peregrinos entran por la puerta y se quedan mirando el nudo
  { const u = lin(t, G2 + 0.2, knot - 0.3); A(EL.comercianteAM, lerp(280, 214, ease(u)), 152, t, { dir: -1, anda: u > 0 && u < 1, dedo: t > knot && t < tangled + 0.8, habla: habla(t, knot, tangled + 0.6), brazos: t > seen && t < G3 - 0.2 }); }
  { const u = lin(t, G2 + 0.8, knot + 0.2); A(EL.olimpiaAM, lerp(290, 240, ease(u)), 156, t, { dir: -1, anda: u > 0 && u < 1, pal: DAMA2, sorpresa: t > tangled && t < seen, sonrisa: t > seen + 0.3 }); }
  // Atom, de luciérnaga, da vueltas al nudo buscando un cabo; en «seen», «?»
  const w = (t - G2) * 1.6, lx = nx + Math.cos(w) * 22, ly = ny - 6 + Math.sin(w * 2) * 9;
  T.AT.luciernaga(R, rd(lx), rd(ly), t, { cara: t > seen - 0.2 ? 'sorpresa' : 'normal', brillo: 1 });
  if (t > seen && t < G3 - 0.1) R.bocadillo(rd(lx) + 6, rd(ly) - 8, { icono: '?' });
  T.gordioDelante(R, t, o);
};

// ── G3 · el pórtico del templo: el adivino proclama la profecía; la corona en «rule Asia»; salen dos que no pudieron;
//    llegan Alejandro y Hefestión ──────────────────────────────────────────────────────────────────────────────────
const g3 = (t) => {
  R.copiar(horno('go3c', () => { rampa(0, 0, 319, 70, [H('#4a86c8'), H('#6aa2d8'), H('#94c0e4'), H('#cfe0e4')]); }));
  pasan(t, [[60, 14, 40, 1.4], [230, 26, 30, 2.4]]);
  pegar(horno('go3t', () => {
    // la muralla de la ciudadela detrás, con casas de adobe y un túmulo lejano
    for (let q = 0; q < 12; q++) casa(q * 28 + rd(hh(q, 1, 38) * 8), 66, 18, 8, q + 60, [H('#e8d8b8'), H('#d0bc98'), H('#9a8668')]);
    sillares(0, 64, 319, 96, [H('#e0d0b0'), H('#c8b490'), H('#8a7a60')], 39, 5, 12); R.rect(0, 62, 319, 64, H('#c8b490'));
    R.rect(0, 96, 319, 150, H('#b4a888')); for (let y = 102; y < 150; y += 6) R.rect(0, y, 319, y, H('#a49878')); for (let y = 96; y < 150; y += 6) for (let x = (y % 12) ? 7 : 0; x < 320; x += 14) R.rect(x, y, x, y + 5, H('#a49878'));
    // el frontón del templo de madera con su acrótera de disco
    R.poligono([[70, 62], [160, 26], [250, 62]], H('#8a5a34')); R.poligono([[80, 60], [160, 32], [240, 60]], H('#e8d8b8'));
    for (let k = 0; k < 6; k++) R.linea(96 + k * 22, 60, 160, 34, H('#d0bc98'));
    R.disco(160, 28, 4, H('#c88a3a')); R.disco(160, 28, 2, H('#a8302a')); R.linea(70, 62, 160, 26, H('#5a3a1e')); R.linea(160, 26, 250, 62, H('#5a3a1e'));
    // la fachada: paños de adobe enlucido entre postes de madera, con el friso frigio pintado
    R.rect(84, 62, 236, 126, H('#e4d4b4')); for (let q = 0; q < 50; q++) R.pset(86 + rd(hh(q, 1, 40) * 148), 80 + rd(hh(q, 2, 40) * 44), H('#cdbc98'));
    friso(84, 64, 236, 74);
    for (const x of [84, 108, 212, 234]) { R.rect(x, 74, x + 3, 126, H('#7a4a2a')); R.rect(x, 74, x, 126, H('#a8703e')); }
    // la puerta abierta: dentro, el haz de luz, la rueda del carro y el nudo que brilla
    R.rect(134, 80, 186, 126, H('#1e1612')); R.rect(130, 78, 190, 80, H('#5a3a1e')); R.rect(130, 80, 133, 126, H('#6a4428')); R.rect(187, 80, 190, 126, H('#6a4428'));
    for (let y = 80; y < 126; y++) for (let x = 134; x <= 186; x++) { const d = Math.abs((x - 134) - (y - 80) * 0.7 - 8); if (d < 7) R.pset(x, y, mez(H('#1e1612'), H('#8a7050'), 0.5 - d / 14)); }
    R.disco(152, 118, 9, H('#3a2e24')); R.disco(152, 118, 7, H('#2a221c')); R.rect(151, 109, 153, 127, H('#3a2e24'));
    // las gradas de piedra, en tres escalones, y la plaza
    for (const [x0, x1, y0, y1] of [[76, 244, 126, 133], [68, 252, 134, 141], [60, 260, 142, 150]]) { R.rect(x0, y0, x1, y1, H('#d8ccb4')); R.rect(x0, y0, x1, y0, H('#f0e8d4')); R.rect(x0, y1, x1, y1, H('#9a8e78')); for (let x = x0 + 9; x < x1; x += 18) R.rect(x, y0 + 1, x, y1 - 1, H('#b8ac94')); }
    tierra(0, 150, 319, 179, [H('#ecdcb4'), H('#d8c49a'), H('#b49c74')], 41); huellas(0, 152, 319, 179, 42, H('#a88a62'), H('#7a9a4a'));
    for (let q = 0; q < 40; q++) { const x = rd(hh(q, 3, 43) * 320); if (x > 60 && x < 260) continue; R.pset(x, 98 + rd(hh(q, 4, 43) * 50), H('#9a8e70')); }
    // la estela con relieve a la izquierda y el pino a la derecha
    R.rect(24, 104, 38, 150, H('#e0d8c8')); R.rect(36, 104, 38, 150, H('#a8a090')); R.disco(31, 104, 7, H('#e0d8c8')); R.disco(31, 116, 3, H('#b8b0a0')); R.rect(28, 122, 34, 132, H('#c8c0b0'));
    roble(292, 108, 14, [H('#7aa050'), H('#4e7a38'), H('#2e5428')], 44); R.rect(290, 108, 293, 150, H('#5a3e28'));
  }));
  // las antorchas de la puerta y el pebetero que humea
  for (const x of [124, 196]) { R.rect(x - 1, 96, x + 1, 108, H('#5a3a1e')); llama(x, 95, t + x, 1); }
  for (let k = 0; k < 5; k++) { const f = (t * 0.4 + k / 5) % 1; R.pset(rd(268 + Math.sin(t + k * 2) * 3 * f), rd(136 - f * 30), mez(H('#e8e4dc'), H('#b8b4ac'), f)); }
  R.rect(264, 138, 272, 148, H('#a8743a')); R.rect(262, 136, 274, 138, H('#c8944a'));
  const prophecy = @(gordio,11.72), undoes = @(gordio,13.14), rule = @(gordio,14.18), asia = @(gordio,14.48);
  // la corona de Asia que se enciende sobre la puerta en «rule Asia»
  if (t > rule) { const e = lin(t, rule, rule + 0.4); luz(160, 70, 22 * e, 14 * e, H('#fff0a0'), 0.35); R.icono('corona', 156, rd(74 - e * 6), H('#f0c040'), H('#7a4a10')); if (t > asia) chispas(160, 66, t, 5, 2); }
  // el adivino en la grada de arriba: brazos en «prophecy», señala la puerta en «undoes»
  A(EL.adivinoAM, 102, 126, t, { dir: 1, brazos: t > prophecy && t < undoes - 0.1, dedo: t > undoes && t < rule + 0.6, habla: habla(t, G3, rule + 0.4), sonrisa: t > rule });
  // dos que no pudieron con el nudo salen por la puerta y bajan las gradas, cabizbajos
  for (const [k, d, t0] of [[0, EL.artesanoAM, G3 + 0.4], [1, EL.taloAM, G3 + 1.9]]) { const u = lin(t, t0, t0 + 2.6); if (u <= 0) continue; const x = lerp(152, 214 + k * 22, u), s = rd(lerp(126, 152 + k * 8, Math.min(1, u * 1.3)));
    A(d, x, s, t, { dir: 1, anda: u < 1, triste: true, pal: k ? { M: H('#5a5aa8'), m: H('#40407a') } : undefined, dedo: u >= 1 && k === 0 && t < asia + 0.6 }); }
  // la gente de la plaza mira hacia el templo
  A(EL.olimpiaAM, 30, 170, t, { dir: 1, pal: DAMA2, sorpresa: t > rule && t < rule + 1 });
  A(EL.comercianteAM, 270, 172, t, { dir: -1, habla: habla(t, G3 + 0.6, prophecy + 1), sonrisa: t > rule + 0.5 });
  // Alejandro y Hefestión llegan por la izquierda al final
  { const u = lin(t, asia + 0.4, G4 + 0.1); if (u > 0) { A(EL.hefestionAM, lerp(-40, 50, ease(u)), 162, t, { dir: 1, anda: u < 1 }); A(EL.alejandroAM, lerp(-20, 72, ease(u)), 166, t, { dir: 1, anda: u < 1 }); } }
};

// ── G4 · de lado, dentro del templo: Alejandro rodea el carro, mira el nudo y no sabe por dónde empezar («?») ────────
const g4 = (t) => {
  R.copiar(horno('go4', () => {
    // la pared de entramado: postes, travesaño, paños de adobe con manchas y el friso frigio
    for (let y = 0; y < 140; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot((x - 210) / 220, (y - 70) / 140); R.pset(x, y, mez(hh(x >> 2, y >> 2, 45) > 0.85 ? H('#8a7258') : H('#7a644c'), H('#1e1612'), Math.min(0.75, d * 0.8))); }
    for (let q = 0; q < 90; q++) { const x = rd(hh(q, 1, 58) * 318), y = 50 + rd(hh(q, 2, 58) * 86); R.rect(x, y, x + 2 + (q % 4), y, mez(H('#5a4a38'), H('#1e1612'), Math.min(0.7, Math.abs(x - 210) / 300))); }
    for (let x = 0; x < 320; x++) { R.pset(x, 96, H('#4a3a2a')); R.pset(x, 97, H('#8a7258')); }
    for (const x of [176, 280]) { R.rect(x, 104, x + 14, 124, H('#2a1e16')); R.disco(x + 7, 104, 7, H('#2a1e16')); R.rect(x + 4, 120, x + 10, 122, H('#a8673c')); }
    friso(0, 36, 319, 46); for (let x = 0; x < 320; x++) for (let y = 36; y <= 46; y++) osc(x, y, Math.min(0.6, Math.abs(x - 210) / 300));
    for (const x of [0, 76, 152, 240]) { R.rect(x, 0, x + 7, 140, H('#3a2414')); R.rect(x, 0, x + 1, 140, H('#5a3a20')); }
    R.rect(0, 28, 319, 34, H('#3a2414')); R.rect(0, 28, 319, 28, H('#5a3a20'));
    // los escudos de bronce colgados y la repisa con ánforas pintadas
    for (const x of [40, 116]) { R.disco(x, 70, 10, H('#8a5a2a')); R.disco(x, 70, 8, H('#b8823a')); R.disco(x - 2, 68, 3, H('#e0b060')); R.disco(x, 70, 2, H('#6a3a1a')); }
    R.rect(250, 84, 316, 86, H('#5a3a20')); for (const x of [258, 274, 290, 306]) { R.disco(x, 78, 5, H('#b8673c')); R.rect(x - 2, 70, x + 2, 73, H('#a8573c')); R.rect(x - 4, 77, x + 4, 78, H('#2a1a12')); }
    // el suelo de losas en perspectiva
    for (let y = 140; y <= 179; y++) for (let x = 0; x < 320; x++) { const p = (y - 140) / 40, xv = 160 + (x - 160) / (0.6 + p * 0.4), jy = (y - 140) % rd(4 + p * 6) === 0, jx = Math.abs(((xv + 400) % 30)) < 1;
      R.pset(x, y, jy || jx ? H('#4a3c30') : hh(x, y, 46) > 0.95 ? H('#8a7860') : mez(H('#7a6a56'), H('#2a221c'), Math.min(0.6, Math.abs(x - 200) / 320 + (1 - p) * 0.2))); }
    // el carro antiguo de lado: la caja de tablas grises, las ruedas macizas y el timón que sube al yugo
    R.rect(40, 100, 140, 124, H('#8a8478')); for (let y = 102; y < 124; y += 5) R.rect(40, y, 140, y, H('#5e5a52')); R.rect(40, 100, 140, 100, H('#b0a898')); for (const x of [40, 88, 138]) R.rect(x, 96, x + 2, 124, H('#6a6458'));
    for (const cx of [62, 118]) { R.disco(cx, 130, 16, H('#5e5a52')); R.disco(cx, 130, 15, H('#8a8478')); for (const dx of [-5, 5]) R.rect(cx + dx, 115, cx + dx, 145, H('#5e5a52')); R.rect(cx - 15, 129, cx + 15, 131, H('#6a6458')); R.disco(cx, 130, 4, H('#4a4640')); R.disco(cx - 1, 129, 1, H('#a8a090')); }
    R.linea(140, 118, 196, 104, H('#6a6458')); R.linea(140, 119, 196, 105, H('#8a8478'));
    // el pedestal de piedra y el yugo
    R.rect(184, 110, 210, 148, H('#b0a490')); R.rect(184, 110, 210, 111, H('#d8ccb4')); R.rect(206, 110, 210, 148, H('#7a7060')); R.rect(180, 146, 214, 150, H('#8a8070'));
    R.rect(178, 104, 216, 107, H('#7a6a54')); R.rect(178, 104, 216, 104, H('#a89474'));
  }));
  // el haz de luz del óculo con sus motas y la mancha en el suelo
  for (let y = 0; y < 150; y++) { const xc = 290 - y * 0.62, w = 8 + y * 0.08; for (let x = rd(xc - w); x <= rd(xc + w); x++) osc(x, y, 0.16, H('#fff0c0')); }
  for (let k = 0; k < 12; k++) { const f = (t * 0.05 + hh(k, 1)) % 1, y = rd(f * 140), x = rd(290 - y * 0.62 + (hh(k, 2) - 0.5) * 14 + Math.sin(t + k) * 2); R.pset(x, y, H('#fff8d8')); }
  for (const x of [183, 287]) { llama(x, 118, t + x, 0.8); luz(x, 116, 10, 8, H('#ffd080'), 0.25); }
  nudoG(197, 100, 12, t);
  const unable = @(gordio,18.96), begin = @(gordio,20.18);
  // el sacerdote del incensario a la izquierda (el humo sube)
  { const r = A(EL.adivinoAM, 14, 160, t, { dir: 1, sostiene: true, pal: { M: H('#e8e0d0'), m: H('#c8bca8') } }); const [mx, my] = r.mano, sw = Math.sin(t * 2.4) * 5, cx = mx + sw, cy = my + 10; R.linea(mx, my, rd(cx), cy, H('#c8a060')); R.disco(rd(cx), cy, 2, H('#b8823a')); for (let k = 0; k < 6; k++) { const f = (t * 0.5 + k / 6) % 1; R.pset(rd(cx + Math.sin(t * 2 + k) * 2), rd(cy - 3 - f * 26), mez(H('#d8d4cc'), H('#8a8680'), f)); } }
  // Alejandro rodea el carro: mira el nudo, se aleja, vuelve y se rasca la cabeza
  const ax = t < unable ? mov(t, G4 + 0.3, unable - 0.2, 230, 154) : mov(t, unable + 0.6, begin - 0.1, 154, 222), anda = (t > G4 + 0.3 && t < unable - 0.2) || (t > unable + 0.6 && t < begin - 0.1);
  const dirA = t < unable - 0.2 ? -1 : t < unable + 0.6 ? 1 : t < begin ? 1 : -1;
  A(EL.alejandroAM, ax, 162, t, { dir: dirA, anda, sostiene: t > begin && t < G5 ? [ax + (dirA > 0 ? 12 : 3), 140] : undefined, habla: habla(t, G4 + 0.2, G4 + 1.4) });
  if ((t > unable && t < unable + 1.1) || t > begin + 0.1) R.bocadillo(rd(ax) + 8, 130, { icono: '?' });
  // Hefestión, junto a la puerta, se encoge de hombros
  A(EL.hefestionAM, 272, 168, t, { dir: -1, brazos: t > begin + 0.2 && t < begin + 1.0, sonrisa: t > begin + 1.0, habla: habla(t, G4 + 1.4, G4 + 2.4) });
};

// ── G5 · el nudo de cerca: en «draws» la espada brilla; en «cuts» de un tajo, y el nudo se abre ──────────────────
const g5 = (t) => {
  const draws = @(gordio,23.70), cuts = @(gordio,25.04);
  const o = { encuadre: 'nudo', camara: 'cerca', nudo: t < cuts + 0.05 ? 'entero' : 'cortado', abre: lin(t, cuts + 0.05, cuts + 0.7) }; const g = T.gordio(R, t, o); const [nx, ny] = g.nudo || [160, 94];
  const ax = 210, tajo = lin(t, cuts - 0.12, cuts + 0.06);
  const hand = t < draws - 0.25 ? undefined : t < cuts - 0.12 ? [ax + 2, 122] : [lerp(ax + 2, ax - 4, tajo), lerp(122, 140, tajo)];
  const r = A(EL.alejandroAM, ax, 160, t, { dir: -1, sostiene: hand, habla: habla(t, G5 + 0.3, draws - 0.4), sonrisa: t > cuts + 0.5, enfado: t > draws && t < cuts });
  if (hand) { const [mx, my] = r.mano, ang = t < cuts - 0.12 ? -Math.PI / 2 - 0.35 : lerp(-Math.PI / 2 - 0.35, -Math.PI - 0.55, tajo); espada(mx, my, ang, t > draws && t < draws + 0.6 ? 1 : 0);
    if (t > draws && t < draws + 0.6) { const f = (t - draws) / 0.6, tx = rd(mx + Math.cos(ang) * 12), ty = rd(my + Math.sin(ang) * 12); for (let k = 0; k < 4; k++) R.linea(tx, ty, rd(tx + Math.cos(k * 1.57 + f) * (3 + f * 3)), rd(ty + Math.sin(k * 1.57 + f) * (3 + f * 3)), H('#ffffff')); } }
  // la estela del tajo y el destello sobre el nudo
  if (t > cuts - 0.12 && t < cuts + 0.25) for (let k = 0; k < 22; k++) { const a = -Math.PI / 2 - 0.35 - k / 22 * 1.2, x = rd(ax + 2 + Math.cos(a) * 26), y = rd(130 + Math.sin(a) * 26); R.pset(x, y, H('#f4f8ff')); R.pset(x + 1, y, H('#c8d8f0')); }
  if (t > cuts && t < cuts + 0.35) { const f = (t - cuts) / 0.35; for (let k = 0; k < 8; k++) R.linea(nx + 20, ny, rd(nx + 20 + Math.cos(k * 0.785) * (6 + f * 10)), rd(ny + Math.sin(k * 0.785) * (6 + f * 10)), H('#fffbe0')); }
  // Hefestión, detrás, se sobresalta y luego alza los brazos
  A(EL.hefestionAM, 264, 166, t, { dir: -1, sorpresa: t > draws && t < cuts + 0.6, salto: t > cuts + 0.1 && t < cuts + 0.45 ? 2 : 0, brazos: t > cuts + 0.6 });
  T.gordioDelante(R, t, o);
};

// ── G6 · GAG de los cordones: a ras del suelo del templo, Atom se ha enredado; tira de la clavija y se aprieta
//    («boing»); saca unas tijeras y, ¡tic!, se libra ──────────────────────────────────────────────────────────────
const g6 = (t) => {
  R.copiar(horno('go6', () => {
    for (let y = 0; y < 120; y++) for (let x = 0; x < 320; x++) R.pset(x, y, mez(hh(x >> 2, y >> 2, 47) > 0.8 ? H('#5a4a3a') : H('#4a3c30'), H('#140e0a'), Math.min(0.8, Math.hypot((x - 200) / 240, (y - 120) / 120))));
    R.rect(0, 100, 319, 120, H('#5a5046')); for (let x = 0; x < 320; x += 22) R.rect(x, 100, x, 120, H('#3a342e')); R.rect(0, 100, 319, 100, H('#7a7064'));
    // el suelo de losas, muy en perspectiva, con paja y fibras de corteza sueltas
    for (let y = 120; y <= 179; y++) for (let x = 0; x < 320; x++) { const p = (y - 120) / 60, xv = 180 + (x - 180) / (0.3 + p * 0.7), jy = (y - 120) % rd(3 + p * 12) === 0, jx = Math.abs(((xv + 900) % 44)) < 1.2;
      R.pset(x, y, jy || jx ? H('#3e342a') : hh(x, y, 48) > 0.96 ? H('#a89470') : mez(H('#8a7a62'), H('#2a221a'), Math.min(0.7, Math.abs(x - 200) / 300 + (1 - p) * 0.3))); }
    for (let q = 0; q < 26; q++) { const x = rd(hh(q, 1, 49) * 300), y = 126 + rd(hh(q, 2, 49) * 50); R.linea(x, y, x + 3 + (q % 4), y - 1 + (q % 3), q % 2 ? H('#c8a868') : H('#8a5a30')); }
    // la rueda maciza del carro, enorme, a la izquierda; el pedestal a la derecha
    sillares(0, 30, 319, 99, [H('#5a5046'), H('#4a4238'), H('#2e2822')], 59, 7, 18); for (let y = 30; y < 100; y++) for (let x = 0; x < 320; x++) osc(x, y, Math.min(0.7, Math.hypot((x - 220) / 260, (y - 100) / 90)));
    R.disco(28, 106, 60, H('#4a4640')); R.disco(28, 106, 58, H('#7a746a')); for (let y = 48; y < 165; y++) for (let x = 0; x < 88; x++) { const d = Math.hypot(x - 28, y - 106); if (d < 57 && d > 13 && Math.sin(y * 0.5 + Math.sin(x * 0.08) * 3) > 0.82) R.pset(x, y, H('#625c52')); } for (const dx of [-20, 20]) R.rect(28 + dx, 48, 29 + dx, 164, H('#4a4640')); R.disco(28, 106, 12, H('#4a4640')); R.disco(26, 104, 4, H('#a8a090'));
    for (let q = 0; q < 30; q++) { const a = hh(q, 3, 49) * 6.28, d = 14 + hh(q, 4, 49) * 40; R.pset(rd(28 + Math.cos(a) * d), rd(106 + Math.sin(a) * d), H('#5e5a52')); }
    R.rect(276, 40, 319, 179, H('#8a8070')); R.rect(276, 40, 278, 179, H('#b0a490')); for (let y = 52; y < 179; y += 14) R.rect(278, y, 319, y, H('#6a6254'));
  }));
  // el haz de luz y sus motas
  for (let y = 0; y < 176; y++) { const xc = 250 - y * 0.45, w = 14 + y * 0.06; for (let x = rd(xc - w); x <= rd(xc + w); x++) osc(x, y, 0.14, H('#fff0c0')); }
  for (let k = 0; k < 10; k++) { const f = (t * 0.06 + hh(k, 5)) % 1, y = rd(f * 170); R.pset(rd(250 - y * 0.45 + (hh(k, 6) - 0.5) * 22), y, H('#fff8d8')); }
  const peg = @(gordio,28.74), it = @(gordio,29.38), snip = it + 0.18;
  const tira = t < peg ? Math.sin((t - G6) * 7) : 0, ti = t < peg ? 1 : t < snip ? 0.72 + Math.sin((t - peg) * 30) * 0.06 * Math.max(0, 1 - (t - peg) * 3) : 0.72;
  const ax = 170 + (t < peg ? tira * 2 : 0);
  const a = T.AT.atom(R, ax, 166, t, { s: 2, dir: tira > 0 ? 1 : -1, pose: t < peg ? 'sostiene' : t < it ? 'brazos' : t < snip + 0.6 ? 'sostiene' : 'saluda', cara: t < peg ? 'triste' : t < it ? 'sorpresa' : t < snip + 0.1 ? 'normal' : 'guino' });
  const [cx, cy] = a.centro || [ax, 138];
  // los cordones rojos: lazos alrededor de Atom (se aprietan en «peg»), y al cortarlos caen al suelo a trozos
  if (t < snip) { for (let k = 0; k < 6; k++) { const rx = (16 + k * 2.2) * ti, ry = (6 + k) * ti, rot = k * 0.5 + Math.sin(t * 2 + k) * 0.08;
      for (let i = 0; i < 48; i++) { const q = i / 48 * 6.283, ex = Math.cos(q) * rx, ey = Math.sin(q) * ry, x = rd(cx + ex * Math.cos(rot) - ey * Math.sin(rot)), y = rd(cy + 4 + ex * Math.sin(rot) + ey * Math.cos(rot)); R.pset(x, y, (i + k) % 9 ? H('#d83a2a') : H('#8a1a14')); R.pset(x, y + 1, H('#9a2018')); } }
    const [mx, my] = a.mano; R.linea(rd(cx + 14 * ti), rd(cy + 6), mx, my, H('#d83a2a')); R.linea(rd(cx + 14 * ti), rd(cy + 7), mx, my + 1, H('#8a1a14')); }
  else for (let k = 0; k < 14; k++) { const f = Math.min(1, (t - snip) * 2.4), x0 = cx - 20 + (k % 7) * 6, y0 = cy - 8 + Math.floor(k / 7) * 14, y = rd(lerp(y0, 168 + (k % 3), f * f)); R.linea(rd(x0), y, rd(x0 + 4 + (k % 3)), y + (k % 2), H('#d83a2a')); R.linea(rd(x0), y + 1, rd(x0 + 4 + (k % 3)), y + 1 + (k % 2), H('#9a2018')); }
  // la clavija de madera que sale de la maraña en «peg» y rueda por el suelo
  if (t > peg) { const f = Math.min(1, (t - peg) * 1.6), x = rd(cx + 10 + f * 60), y = rd(cy + 6 + (168 - cy - 6) * Math.min(1, f * 1.6) - Math.sin(Math.min(1, f * 1.6) * Math.PI) * 18); R.rect(x - 3, y - 1, x + 3, y + 1, H('#a8743a')); R.rect(x - 3, y - 1, x - 2, y + 1, H('#6a4422')); }
  // las tijeras: aparecen en su mano y cortan en «snip»
  if (t > it && t < snip + 0.6) { const [mx, my] = a.mano; tijeras(mx + 2, my - 2, t < snip ? 0.5 + Math.sin(t * 20) * 0.5 : 0); }
  if (t > peg && t < it) R.bocadillo(rd(ax) + 10, 100, {});
};

// ── M1 · el mapa grande: la ruta de Gordio a Iso; la ficha de Darío, mucho mayor, baja de Babilonia y se planta cara
//    a cara con la de Alejandro en «face to face» ──────────────────────────────────────────────────────────────────
let PASO = null;
const pasos = () => { if (!PASO) { const b = R.nuevo(), pr = R.usar(b); PASO = T.mapaRuta(R, 0, { camara: 'general' }).paso || {}; R.usar(pr); } return PASO; };
const m1 = (t) => {
  const P = pasos(), isis = @(iso,33.15), face = @(iso,34.85), face2 = @(iso,35.37);
  const ruta = lerp(P.gordio ?? 0.08, P.iso ?? 0.12, ease(lin(t, M1 + 0.3, isis)));
  const o = { camara: 'general', ruta }; const g = T.mapaRuta(R, t, o); const L = g.lugares;
  // la ficha de Alejandro (la de la corona) va con la punta de la ruta
  const u = ease(lin(t, M1 + 0.3, isis)), rx = lerp(L.gordio[0], L.iso[0] - 5, u), ry = lerp(L.gordio[1], L.iso[1], u);
  T.c_ficha(R, rd(rx), rd(ry), t, { tipo: 'rey' });
  // la de Darío baja de Babilonia por el Éufrates y se planta delante
  const v = ease(lin(t, isis - 0.6, face)), dx = lerp(L.babilonia[0], L.iso[0] + 9, v), dy = lerp(L.babilonia[1], L.iso[1], v) - (v > 0 && v < 1 ? Math.abs(Math.sin(v * 9)) * 2 : 0);
  T.c_ficha(R, rd(dx), rd(dy), t, { tipo: 'persia', grande: true });
  if (t > face && t < face2 + 0.4) { const f = (t - face) / (face2 + 0.4 - face); luz(L.iso[0] + 2, L.iso[1], 14, 8, H('#fff0b0'), 0.3 * (1 - f)); }
  // Atom, en la franja de la derecha, señala Iso y luego se sorprende del tamaño de la ficha de Darío
  T.AT.atom(R, 293, 142, t, { s: 1, dir: -1, pose: t < face ? 'senala' : 'brazos', cara: t > face ? 'sorpresa' : 'normal', habla: voz(t) });
};

// ── M2 · el salón del trono persa: Darío III en su trono; los nobles le escuchan; la guardia alza las lanzas ─────────
const m2 = (t) => {
  const o = { lugar: 'samarcanda', camara: 'general', luz: 0.9 }; const g = T.banquete(R, t, o);
  const persia = @(iso,36.55), darius = @(iso,37.57), powerful = @(iso,39.07), world = @(iso,40.15);
  // los nobles en los divanes (asoman por encima del colchón); se vuelven al rey y murmuran
  for (const [k, x] of [[0, 27], [1, 74], [2, 214], [3, 262]]) A(EL.persaAM, x, 136, t, { dir: x < 160 ? 1 : -1, habla: habla(t, M2 + 0.3 + k * 0.4, M2 + 1.2 + k * 0.4), sorpresa: t > powerful && t < powerful + 0.6 && k % 2 === 0, sonrisa: t > world });
  // un cortesano sube por el pasillo y se postra en «Darius»
  { const u = lin(t, M2 + 0.2, darius - 0.2), y = lerp(176, 156, ease(u)); if (t < darius) A(EL.persaAM, 150, rd(y), t, { dir: 1, anda: u < 1, pal: DAMA2 }); else arrodillado(EL.persaAM, 150, 156, t, { dir: 1, pal: DAMA2 }, H('#2a4e6a'), 7); }
  // la guardia del pasillo con sus lanzas: en «powerful» golpean el suelo y las alzan
  for (const [x, d] of [[122, 1], [184, -1]]) { const r = A(EL.persaAM, x, 168, t, { dir: d, sostiene: true }); const [mx, my] = r.mano, al = t > powerful && t < powerful + 1.2 ? -6 : 0; lanza(mx, my + 10 + al, mx, my - 18 + al); }
  // Darío en el trono: alza la barbilla, señala en «Persia», sonríe, abre los brazos en «powerful»
  A(EL.darioAM, 153, 122, t, { dir: 1, dedo: t > persia && t < darius, sonrisa: t > darius, brazos: t > powerful && t < world + 0.4, habla: habla(t, darius + 0.3, powerful) });
  if (t > powerful && t < powerful + 0.5) chispas(160, 92, t, 6, 4);
  T.banqueteDelante(R, t, o);
};

// ── M3 · la llanura de Iso desde la loma: el río Pínaro entre los dos ejércitos; la línea persa no se acaba; en
//    «charges», Alejandro en Bucéfalo se lanza al río hacia el carro de Darío ──────────────────────────────────────
const yr = (x) => 100 + (319 - x) * 0.17 + Math.sin(x * 0.05) * 3;
const m3 = (t) => {
  R.copiar(horno('go7c', () => { rampa(0, 0, 319, 96, [H('#5a8ac0'), H('#86a8cc'), H('#c4c8cc'), H('#e8dcc4')]);
    for (let r = 12; r > 0; r -= 3) R.disco(70, 30, r + 4, mez(H('#c4c8cc'), H('#fff4d8'), 1 - r / 12)); R.disco(70, 30, 6, H('#fffbe8')); }));
  pasan(t, [[120, 18, 50, 1.2], [230, 36, 36, 2.2]], NUBT);
  pegar(horno('go7t', () => {
    // los montes Amanos a la derecha y el golfo de Iso a la izquierda
    sierra(9.3, 82, 22, [H('#9a98b8'), H('#7a7aa0'), H('#5e5e88')], [H('#f0eef8'), H('#cccae0')], 104);
    for (let y = 84; y <= 106; y++) for (let x = 0; x < 320; x++) { const cx = 120 - (y - 84) * 2.4; if (x < cx) R.pset(x, y, x > cx - 2 ? H('#f0e8d8') : (x + y * 3) % 17 === 0 ? H('#a8d0e8') : H('#5a92c0')); }
    // la llanura de hierba seca con matas, la loma de primer término y el río
    for (let y = 96; y <= 179; y++) for (let x = 0; x < 320; x++) { const cx = 120 - (y - 84) * 2.4; if (y <= 106 && x < cx) continue; const r = hh(x, y, 50);
      R.pset(x, y, r > 0.95 ? H('#d8c890') : r < 0.05 ? H('#7a7a3a') : y > 160 ? H('#a8a058') : Math.floor(x / 30 + y / 12) % 2 ? H('#b8b068') : H('#aaa45e')); }
    for (let q = 0; q < 70; q++) { const x = rd(hh(q, 1, 60) * 318), y = 100 + rd(hh(q, 2, 60) * 78); if (y < 106 && x < 120 - (y - 84) * 2.4) continue; if (q % 3 === 0) { R.disco(x, y, 2 + (q % 2), H('#c8b480')); R.pset(x, y, H('#dcc898')); } else { R.rect(x, y, x + 2, y + 1, H('#6a7a34')); R.pset(x + 1, y - 1, H('#8a9a44')); } }
    for (let x = 0; x < 320; x++) { const yc = yr(x), w = 2 + (319 - x) * 0.012; for (let y = rd(yc - w); y <= rd(yc + w); y++) R.pset(x, y, y === rd(yc - w) ? H('#d8ecf0') : hh(x, y, 51) > 0.85 ? H('#a8d0e8') : H('#4a86b8')); if (x % 5 === 0) { R.pset(x, rd(yc - w) - 1, H('#5a7a30')); R.pset(x + 1, rd(yc + w) + 1, H('#6a6a3a')); } }
  }));
  for (let q = 0; q < 12; q++) { const x = rd((hh(q, 3) * 320 + t * 6) % 320); if (Math.sin(t * 3 + q) > 0.3) R.pset(x, rd(yr(x)), H('#e8f4f8')); }
  const army = @(iso,41.19), charges = @(iso,44.77), alex = @(iso,44.23);
  // la línea persa en la otra orilla: tres filas que se alargan hacia los lados en «army far bigger»
  const n = rd(lerp(18, 46, lin(t, M3 + 0.1, army + 1.6)));
  for (let f = 0; f < 3; f++) for (let k = 0; k < 46; k++) { const off = (k % 2 ? 1 : -1) * Math.ceil(k / 2); if (Math.abs(off) > n / 2) continue; const x = 200 + off * 6.6 + f * 3, y = rd(yr(x) - 7 - f * 5); if (x < 4 || x > 316 || y < 98) continue;
    gentecilla(x, y, t, [H('#3a5aa8'), H('#c8a040'), H('#e8e0d0')][(k + f) % 3], k + f * 5, false, -1); if ((k + f) % 4 === 0) R.linea(rd(x), y - 8, rd(x) + 1, y - 13, H('#6a5a4a')); }
  // el carro de Darío con la sombrilla, en el centro de la línea
  { const x = 206, y = rd(yr(206) - 18); R.rect(x - 5, y - 5, x + 5, y, H('#d8a830')); R.disco(x - 3, y + 1, 3, H('#5a3a1e')); R.disco(x + 3, y + 1, 3, H('#5a3a1e')); R.rect(x - 1, y - 9, x + 1, y - 5, H('#7a3a8a')); R.linea(x, y - 9, x, y - 15, H('#6a4a2a')); R.rect(x - 6, y - 17, x + 6, y - 15, H('#8a3a9a')); R.rect(x - 4, y - 18, x + 4, y - 18, H('#a85ab8'));
    for (const d of [10, 16]) { R.rect(x + d, y - 5, x + d + 5, y - 2, H('#e8e0d0')); R.pset(x + d + 6, y - 6, H('#e8e0d0')); } }
  // estandartes persas
  for (const x of [150, 252]) { const y = rd(yr(x) - 22); R.linea(x, y, x, y + 10, H('#6a4a2a')); R.disco(x, y - 1, 2, H('#e0b440')); }
  // la falange macedonia en la loma de este lado, con las sarisas alzadas
  for (let f = 0; f < 3; f++) for (let k = 0; k < 9; k++) { const x = 24 + k * 9 + f * 4, y = 154 + f * 6; gentecilla(x, y, t, k % 3 ? H('#a8302a') : H('#c8a040'), k + f, false, 1); R.linea(x, y - 8, x + 3, y - 26, H('#8a6a4a')); R.pset(x + 3, y - 27, H('#d8dce4')); }
  // la caballería de los compañeros, que arranca tras el rey en «charges»
  const u = lin(t, alex, M4 + 0.4);
  for (let k = 0; k < 4; k++) { const v = Math.max(0, u - 0.08 - k * 0.05), x = lerp(262 + k * 14, 214 + k * 18, ease(v)), y = lerp(168 + (k % 2) * 6, 142 + k * 4, ease(v)); caballo(x, y, t + k * 0.3, { pelo: ['castano', 'tordo', 'blanco', 'castano'][k], galopa: v > 0 && v < 1, dir: -1, s: 0.55 });
    R.rect(rd(x) - 2, rd(y) - 24, rd(x) + 1, rd(y) - 18, H('#a8302a')); R.rect(rd(x) - 1, rd(y) - 27, rd(x), rd(y) - 25, H('#c8906a')); R.pset(rd(x) - 1, rd(y) - 28, H('#c8a040')); }
  const bx = lerp(250, 186, ease(u)), by = lerp(178, 140, ease(u));
  caballo(bx, by, t, { pelo: 'negro', galopa: u > 0 && u < 1, dir: -1, s: 0.8, jinete: { def: EL.alejandroAM, o: { dedo: t > alex - 0.2, enfado: t > charges } } });
  if (u > 0 && u < 1) for (let k = 0; k < 5; k++) { const f = (t * 2.2 + k / 5) % 1; R.disco(rd(bx + 18 + f * 18), rd(by - 2 - f * 5), rd(1 + f * 3), mez(H('#e0d4b0'), H('#c8bc98'), f)); }
  if (by < yr(bx) + 10 && u < 1) for (let k = 0; k < 6; k++) R.pset(rd(bx + Math.cos(k) * 8), rd(by - 2 - Math.abs(Math.sin(t * 9 + k)) * 6), H('#ffffff'));
};

// ── M4 · el mapa de cerca, en Iso: Atom empuja la ficha de Alejandro contra la de Darío; en «turns» la de Darío da la
//    vuelta y huye dejando un arquito y un mantito; GAG: a Atom se le cae una ficha de la mesa ────────────────────────
const m4 = (t) => {
  const P = pasos(), o = { camara: 'cerca', centro: 'iso', ruta: P.iso ?? 0.12 }; const g = T.mapaRuta(R, t, o); const L = g.lugares, [ix, iy] = L.iso;
  const turns = @(iso,48.09), flees = @(iso,48.65), so = @(iso,49.53), bow = @(iso,51.21);
  // el ejército persa: fichas azules pequeñas alrededor de la de Darío (se van tras él cuando huye)
  const huye = ease(lin(t, flees, flees + 1.0));
  for (const [k, dx, dy] of [[0, 40, -16], [1, 52, 8], [2, 34, 22], [3, 62, -4]]) T.c_ficha(R, rd(ix + dx + huye * (110 + k * 6)), rd(iy + dy - huye * 10), t, { tipo: 'persia', s: 1.4 });
  // la ficha grande de Darío: tiembla, da la vuelta en «turns» y huye hacia el este en «flees»
  const tiembla = t > M4 + 0.1 && t < turns ? Math.round(Math.sin(t * 40)) : 0, dX = rd(ix + 22 + huye * 130) + tiembla;
  if (t > flees + 0.1) { arco(ix + 20, iy + 2, 0.7); R.poligono([[ix + 26, iy - 2], [ix + 34, iy - 3], [ix + 36, iy + 5], [ix + 25, iy + 6]], H('#7a2a8a')); R.linea(ix + 26, iy - 2, ix + 34, iy - 3, H('#a85ab8')); }
  if (t > bow && t < bow + 0.7) chispas(ix + 20, iy - 2, t, 4, 5);
  if (dX < 330) T.c_ficha(R, dX, rd(iy - huye * 12), t, { tipo: 'persia', grande: true, s: 2, gira: lin(t, turns, turns + 0.5) });
  // la de Alejandro, empujada por Atom
  const rX = rd(lerp(ix - 18, ix + 2, ease(lin(t, M4, M4 + 0.3))) + (t > flees ? lerp(0, 16, ease(lin(t, flees, flees + 0.8))) : 0));
  T.c_ficha(R, rX, iy, t, { tipo: 'rey', s: 2 });
  // Atom: empuja, celebra en «so fast», coge una ficha suelta y se le escapa de la mano: rueda y cae por el borde
  const coge = so + 0.5, suelta = so + 1.2, ax = t < coge ? rX - 24 : mov(t, coge, coge + 0.4, rX - 24, rX - 34);
  const a = T.AT.atom(R, ax, 150, t, { s: 2, dir: 1, pose: t < flees ? 'sostiene' : t < coge ? 'brazos' : t < suelta ? 'sostiene' : 'senala', cara: t < turns ? 'normal' : t < suelta ? 'sonrisa' : t < suelta + 1 ? 'sorpresa' : 'guino', habla: t < turns ? voz(t) : 0 });
  if (t > coge && t < suelta) { const [mx, my] = a.mano; T.c_ficha(R, mx, my - 3, t, { tipo: 'macedonia', s: 1.4 }); }
  else if (t >= suelta) { const [mx, my] = a.mano; T.c_ficha(R, rd(mx), rd(my - 3), t, { tipo: 'macedonia', s: 1.4, cae: lin(t, suelta, suelta + 1.3), dx: -30, caida: 80 }); }
  if (t > suelta + 0.2 && t < suelta + 1.4) R.bocadillo(rd(ax) + 12, 96, {});
};

// ── M5 · el campamento real abandonado, al anochecer: el carro, la sombrilla caída, el arco y el manto; en «family» se
//    abre la tienda y asoman la madre, la reina y una dama; en «mother», Sisigambis sale y mira el humo ──────────────
const m5 = (t) => {
  R.copiar(horno('go8c', () => { R.rect(0, 0, 319, 47, H('#3a2a5a')); for (let y = 0; y < 48; y++) for (let x = 0; x < 320; x++) if (hh(x >> 1, y >> 1, 67) > 0.55 - y / 200) R.pset(x, y, mez(H('#3a2a5a'), H('#7a3a62'), 0.08 + y / 260)); for (let q = 0; q < 14; q++) { const x = rd(hh(q, 1, 66) * 250), y = 4 + rd(hh(q, 2, 66) * 38); R.pset(x, y, mez(H('#3a2a5a'), H('#f8f0e0'), 0.3)); } rampa(0, 48, 319, 110, [H('#3a2a5a'), H('#7a3a62'), H('#c85a52'), H('#e88a52'), H('#f4b870')]); }));
  pasan(t, [[40, 24, 50, 1.0], [210, 12, 44, 0.6]], NUBT);
  // las columnas de humo lejanas del campo de batalla
  for (const [x0, k] of [[60, 0], [104, 1], [176, 2]]) for (let j = 0; j < 14; j++) { const f = ((t * 0.12 + j / 14) % 1), x = rd(x0 + f * 26 + Math.sin(t * 0.6 + j + k) * 3), y = rd(100 - f * 70); R.disco(x, y, rd(2 + f * 6), mez(H('#8a7a80'), H('#c8a8a0'), f)); }
  pegar(horno('go8t', () => {
    sierra(4.4, 100, 14, [H('#7a5a7a'), H('#5e466a'), H('#46365a')], null, 118);
    tierra(0, 112, 319, 179, [H('#d8b88a'), H('#c4a070'), H('#9a7a54')], 52); huellas(0, 120, 319, 179, 53, H('#8a6a48'), H('#7a8a3a'));
    for (const [x, y] of [[20, 132], [176, 136], [290, 170], [70, 174]]) { R.disco(x, y, 4, H('#b8823a')); R.disco(x - 1, y - 1, 2, H('#e0b060')); }
    R.rect(184, 160, 204, 166, H('#5a6a9a')); R.rect(184, 160, 204, 160, H('#8a9ac8')); for (let x = 186; x < 204; x += 4) R.pset(x, 163, H('#e0b440'));
    for (const x of [270, 282]) { R.rect(x, 156, x + 8, 164, H('#a8824a')); for (let y = 157; y < 164; y += 2) R.rect(x, y, x + 8, y, H('#7a5a30')); }
    for (let k = 0; k < 10; k++) R.rect(110 + k * 7, 172 + (k % 2), 113 + k * 7, 172 + (k % 2), H('#9a7a54'));
    // tiendas lejanas a la izquierda
    for (let q = 0; q < 6; q++) { const x = 8 + q * 22, y = 116 - (q % 2) * 3; R.poligono([[x, y], [x + 8, y - 10], [x + 16, y]], q % 2 ? H('#c8a8b8') : H('#e0c8b0')); R.linea(x + 8, y - 10, x + 16, y, H('#8a6a7a')); }
    // la gran tienda real a la derecha: paños a franjas púrpura y crema, remate de oro
    for (let x = 196; x <= 304; x++) { const top = rd(112 - 26 * (1 - Math.abs(x - 250) / 54)); for (let y = top; y <= 150; y++) R.pset(x, y, y < 112 ? (Math.floor((x - 196) / 9) % 2 ? H('#8a3a8a') : H('#e8d8c0')) : Math.floor((x - 196) / 12) % 2 ? H('#7a2a7a') : H('#d8c8b0')); }
    R.rect(196, 110, 304, 114, H('#c8a040')); for (let x = 198; x < 304; x += 6) R.rect(x, 115, x + 1, 118, H('#e0b440')); R.rect(248, 80, 252, 86, H('#e0b440')); R.disco(250, 79, 3, H('#f0d060'));
    R.rect(230, 118, 262, 150, H('#1e1418'));
    // el carro abandonado, dorado, con las ruedas y la lanza en el suelo
    R.rect(76, 126, 132, 146, H('#c8962e')); R.rect(76, 126, 132, 128, H('#f0c860')); for (let x = 82; x < 132; x += 10) R.disco(x, 136, 2, H('#8a3a8a'));
    for (const cx of [90, 120]) { R.disco(cx, 150, 10, H('#5a3a1e')); R.disco(cx, 150, 8, H('#8a6a3a')); for (let k = 0; k < 8; k++) R.linea(cx, 150, rd(cx + Math.cos(k * 0.785) * 8), rd(150 + Math.sin(k * 0.785) * 8), H('#5a3a1e')); R.disco(cx, 150, 2, H('#c8962e')); }
    R.linea(132, 140, 176, 158, H('#6a4a2a')); R.linea(132, 141, 176, 159, H('#8a6a3a'));
    // la sombrilla real caída y la aljaba con las flechas desparramadas
    R.linea(150, 162, 180, 150, H('#6a4a2a')); for (let k = -8; k <= 8; k++) R.linea(150, 162, 150 + k, 172 - Math.abs(k) * 0.3, H('#8a3a9a')); R.linea(142, 170, 158, 170, H('#e0b440'));
    R.rect(48, 160, 52, 172, H('#8a3a2a')); for (let k = 0; k < 5; k++) R.linea(56 + k * 5, 172 - (k % 2), 62 + k * 5, 168 - (k % 3), H('#c8a060'));
  }));
  const family = @(iso,53.31), picture = @(sisigambis,54.31);
  // el manto púrpura de Darío ondea en el borde del carro; el arco, en manos de un soldado
  { const r = A(EL.soldadoAM, 30, 166, t, { dir: 1, sostiene: [52, 132], sonrisa: true }); const [mx, my] = r.mano; arco(mx + 3, my, 1.3); }
  for (let j = 0; j < 14; j++) for (let i = 0; i < 18; i++) { const x = 100 + i + Math.round(Math.sin(t * 6 - i * 0.5) * (i / 6)), y = 124 + j + Math.round(Math.sin(t * 5 - i * 0.4) * (i / 8)); R.pset(x, y, j === 0 ? H('#e0b440') : i % 5 === 0 ? H('#5a1a6a') : H('#7a2a8a')); }
  // la tienda se abre en «family»: la madre, la reina y una dama asoman; la madre sale en «mother»
  const abre = lin(t, family - 0.1, family + 0.5);
  R.recorte([230, 118, 262, 150]); luz(246, 136, 12, 10, H('#ffc878'), 0.4 * abre);
  if (abre > 0) { A(EL.olimpiaAM, 246, 154, t, { dir: -1, pal: DAMA, sorpresa: t > family + 0.3 }); if (t < picture) A(EL.sisigambisAM, 233, 152, t, { dir: -1, triste: true }); }
  R.recorte(null);
  if (t > picture) { const u = lin(t, picture, picture + 1.0); A(EL.sisigambisAM, lerp(233, 206, ease(u)), rd(lerp(152, 160, u)), t, { dir: -1, anda: u < 1, triste: true }); }
  for (const sg of [-1, 1]) { const w = 16 * (1 - abre * 0.8), x0 = sg < 0 ? 230 : 262 - w; R.rect(rd(x0), 118, rd(x0 + w), 150, H('#7a2a7a')); for (let x = rd(x0); x <= rd(x0 + w); x += 4) R.rect(x, 118, x, 150, H('#5a1a5a')); }
  // un centinela macedonio pasea delante de la tienda
  { const x = 140 + Math.sin(t * 0.7) * 24; A(EL.soldadoAM, x, 176, t, { dir: Math.cos(t * 0.7) > 0 ? 1 : -1, anda: true, sorpresa: t > family && t < family + 0.8 }); }
};

// ── S1 · el campamento de noche (cerca): Sisigambis, de rodillas junto al fuego, llora a su hijo por muerto; una dama
//    le pone la mano en el hombro en «mourns» ─────────────────────────────────────────────────────────────────────
const s1 = (t) => {
  const o = { encuadre: 'campamento', camara: 'cerca' }; const g = T.mesopotamia(R, t, o);
  const night = @(sisigambis,57.39), mourns = @(sisigambis,58.17), dead = @(sisigambis,59.23);
  arrodillado(EL.sisigambisAM, 112, 152, t, { dir: 1, triste: true }, H('#3a2a4a'), t > dead ? 8 : 6);
  // las lágrimas que caen
  for (let k = 0; k < 2; k++) { const f = (t * 0.9 + k / 2) % 1; if (t > night - 1) R.icono('gota', 121 + k * 4, rd(134 + f * 12), H('#a8d0f0'), H('#2a3a5a')); }
  // las damas: una le pone la mano en el hombro en «mourns»; la otra se tapa la cara
  { const ob = { dir: 1, pal: DAMA, triste: true, sostiene: t > mourns ? [118, 138] : undefined }; A(EL.olimpiaAM, 90, 158, t, ob); }
  A(EL.olimpiaAM, 186, 148, t, { dir: -1, pal: DAMA2, triste: true, habla: habla(t, S1 + 0.4, night) });
  // un centinela macedonio pasa por detrás con su lanza
  { const x = lerp(250, 196, lin(t, S1, S2)); const r = A(EL.soldadoAM, x, 140, t, { dir: -1, anda: true, sostiene: true }); const [mx, my] = r.mano; lanza(mx, my + 8, mx, my - 18); }
  T.mesopotamiaDelante(R, t, o);
};

// ── S2 · el campamento entero, de noche: Alejandro manda aviso en «sends word»; el mensajero corre con la antorcha;
//    en «alive», la madre alza los brazos ────────────────────────────────────────────────────────────────────────
const s2 = (t) => {
  const o = { encuadre: 'campamento', camara: 'general' }; const g = T.mesopotamia(R, t, o);
  const word = @(sisigambis,61.21), alive = @(sisigambis,62.29), and = @(sisigambis,63.89);
  A(EL.hefestionAM, 42, 146, t, { dir: 1, sonrisa: t > alive, habla: habla(t, and, S3) });
  A(EL.alejandroAM, 60, 152, t, { dir: t > and ? -1 : 1, dedo: t > S2 && t < alive, habla: habla(t, S2, word + 0.3) || habla(t, and + 0.2, S3), sonrisa: t > alive });
  // el mensajero con la antorcha
  { const u = lin(t, S2 + 0.2, alive - 0.15), x = lerp(78, 214, u); const r = A(EL.soldadoAM, x, 158, t, { dir: 1, anda: u < 1, sostiene: true, habla: habla(t, alive - 0.1, alive + 0.9) }); const [mx, my] = r.mano; R.linea(mx, my + 3, mx + 1, my - 5, H('#6a4a2a')); llama(mx + 1, my - 6, t, 1); luz(mx, my - 6, 16, 12, H('#ffc070'), 0.3); }
  // la madre y una dama ante las tiendas: en «alive» alza los brazos
  A(EL.olimpiaAM, 250, 148, t, { dir: -1, pal: DAMA, sorpresa: t > alive && t < alive + 0.7, sonrisa: t > alive + 0.7 });
  A(EL.sisigambisAM, 234, 152, t, { dir: -1, triste: t < alive, brazos: t > alive && t < alive + 1.4, sorpresa: t > alive && t < alive + 0.4, sonrisa: t > alive + 0.4 });
  if (t > alive + 0.1 && t < alive + 1.3) R.bocadillo(242, 116, {});
  if (t > alive + 1.2) { const e = lin(t, alive + 1.2, alive + 1.5); R.icono('corazon', 238, rd(120 - e * 4), H('#e84a5a'), H('#5a1a2a')); }
  T.mesopotamiaDelante(R, t, o);
};

// ── S3 · por la mañana, ante el pabellón real: la guardia saluda; Alejandro y Hefestión entran y se cierra la cortina ─
const s3 = (t) => {
  R.copiar(horno('go9c', () => { rampa(0, 0, 319, 100, [H('#4a8ad0'), H('#72a6dc'), H('#a8cae6'), H('#e8ecdc')]); for (let r = 12; r > 0; r -= 3) R.disco(40, 40, r + 4, mez(H('#a8cae6'), H('#fff8e0'), 1 - r / 12)); R.disco(40, 40, 6, H('#fffcec')); }));
  pasan(t, [[110, 20, 40, 1.6], [230, 10, 30, 2.4]]);
  bandada(t, 160, 30, 8, 3);
  pegar(horno('go9t', () => {
    sierra(2.7, 98, 12, [H('#a8a8c4'), H('#9090b4'), H('#7a7aa0')], null, 112);
    // el campamento lejano: filas de tiendas y estandartes
    for (let q = 0; q < 16; q++) { const x = q * 20 + (q % 2) * 6, y = 112 + (q % 3); R.poligono([[x, y], [x + 7, y - 9], [x + 14, y]], q % 3 ? H('#e8dcc4') : H('#c8a8b8')); R.linea(x + 7, y - 9, x + 14, y, H('#a89880')); }
    tierra(0, 112, 319, 179, [H('#e8d4a8'), H('#d4bc8c'), H('#a8906a')], 54); huellas(0, 118, 319, 179, 55, H('#a88a62'), H('#7a9a4a'));
    for (let y = 150; y <= 156; y++) for (let x = 86; x <= 262; x++) osc(x, y, 0.3 - (y - 150) * 0.04);
    for (let y = 152; y <= 179; y++) { const w = rd(14 + (y - 152) * 1.2); for (let i = -w; i <= w; i++) if (hh(i, y, 61) > 0.4) R.pset(170 + i - rd((y - 152) * 1.6), y, H('#d8c094')); }
    for (let q = 0; q < 50; q++) { const x = rd(hh(q, 1, 62) * 318), y = 116 + rd(hh(q, 2, 62) * 62); if (q % 2) { R.rect(x, y, x + 1, y, H('#a08868')); R.pset(x, y - 1, H('#f0e4c8')); } else { R.pset(x, y, H('#6a8a3a')); R.pset(x + 1, y - 1, H('#8aaa4a')); R.pset(x - 1, y - 1, H('#5a7a30')); } }
    for (const [x0, x1] of [[90, 60], [250, 282]]) { R.linea(x0, 100, x1, 150, H('#c8b898')); R.rect(x1 - 1, 148, x1 + 1, 151, H('#6a4a2a')); }
    // la alfombra ante la puerta
    for (let y = 152; y <= 172; y++) for (let x = 138; x <= 202; x++) { const b = x < 142 || x > 198 || y < 155 || y > 169; R.pset(x, y, b ? H('#d8a840') : (x + y) % 6 < 2 ? H('#7a1a2a') : H('#a82a3a')); }
    // el pabellón real: paredes a franjas, techo en punta con su cenefa y el remate de oro
    for (let x = 90; x <= 250; x++) for (let y = 98; y <= 150; y++) R.pset(x, y, Math.floor((x - 90) / 10) % 2 ? H('#8a3a8a') : H('#efe2c8'));
    for (let x = 80; x <= 260; x++) { const top = rd(98 - 46 * (1 - Math.abs(x - 170) / 90)); for (let y = top; y <= 98; y++) R.pset(x, y, Math.floor((x - 80 + (98 - y) * (x < 170 ? 1 : -1) * 0.5) / 12) % 2 ? H('#7a2a7a') : H('#e8d8bc')); }
    R.rect(80, 96, 260, 100, H('#c8a040')); R.rect(80, 96, 260, 96, H('#f0d070')); R.rect(168, 44, 172, 52, H('#e0b440')); R.disco(170, 42, 3, H('#f0d060'));
    R.rect(150, 104, 190, 150, H('#2a1a22')); R.rect(146, 102, 194, 104, H('#c8a040'));
    for (const x of [92, 248]) { R.rect(x - 1, 100, x + 1, 150, H('#c8a040')); R.disco(x, 99, 2, H('#f0d060')); }
  }));
  // la luz de la lámpara dentro y la cenefa de borlas que se mece
  luz(170, 130, 14, 12, H('#ffd08a'), 0.35);
  for (let x = 84; x <= 256; x += 8) R.rect(x + rd(Math.sin(t * 2 + x) * 0.8), 101, x + 1 + rd(Math.sin(t * 2 + x) * 0.8), 105, H('#e0b440'));
  palmera(R, 20, 160, 1, t); palmera(R, 302, 164, 1.1, t + 1);
  const step = @(sisigambis,67.57), tent = @(sisigambis,68.37);
  // dos caballos atados a la izquierda
  caballo(50, 140, t, { pelo: 'blanco', come: true, dir: 1, s: 0.7 });
  // la guardia persa a los dos lados de la puerta: en «step into» alzan las lanzas
  for (const [x, d] of [[122, 1], [204, -1]]) { const r = A(EL.persaAM, x, 151, t, { dir: d, sostiene: true, sonrisa: t > step }); const [mx, my] = r.mano, al = t > step - 0.3 && t < tent + 0.6 ? -5 : 0; lanza(mx, my + 10 + al, mx + (t > step - 0.3 ? 2 * d : 0), my - 18 + al); }
  // Alejandro y Hefestión cruzan hasta la puerta y entran; la cortina se cierra tras ellos
  const cierra = lin(t, tent + 0.1, tent + 0.7);
  if (cierra < 1) for (const [k, d] of [[0, EL.alejandroAM], [1, EL.hefestionAM]]) { const u = lin(t, S3 + 0.2 + k * 0.3, tent + k * 0.2), x = lerp(-30 - k * 20, 154 + k * 12, ease(u)), s = rd(x < 128 ? 168 - k * 4 : lerp(168 - k * 4, 153, Math.min(1, (x - 128) / 26)));
    A(d, x, s, t, { dir: 1, anda: u > 0 && u < 1, sonrisa: k === 1, habla: k === 0 && habla(t, S3 + 0.6, step - 0.2) }); }
  for (const sg of [-1, 1]) { const w = 20 * cierra, x0 = sg < 0 ? 150 : 190 - w; if (w > 0.5) { R.rect(rd(x0), 104, rd(x0 + w), 150, H('#7a2a7a')); for (let x = rd(x0); x <= rd(x0 + w); x += 4) R.rect(x, 104, x, 150, H('#5a1a5a')); } }
  // un criado persa cruza delante con una bandeja de fruta
  { const u = lin(t, S3 + 0.3, S4), x = lerp(330, -20, u); const r = A(EL.persaAM, x, 176, t, { dir: -1, anda: true, sostiene: true, pal: DAMA2 }); const [mx, my] = r.mano; R.rect(mx - 5, my - 1, mx + 5, my, H('#c8c8d0')); R.disco(mx - 2, my - 3, 2, H('#d83a2a')); R.disco(mx + 2, my - 3, 2, H('#e8b030')); }
};

// ── S4 · dentro de la tienda (general, de día): la madre se arrodilla ante Hefestión, el más alto; la dama le señala a
//    Alejandro en «realizes»; en «mistake», «!» ──────────────────────────────────────────────────────────────────
const s4 = (t) => {
  const o = { encuadre: 'tienda', camara: 'general', luz: 'dia' }; const g = T.gordio(R, t, o);
  const heph = @(sisigambis,70.31), taller = @(sisigambis,71.71), realizes = @(sisigambis,73.49), mistake = @(sisigambis,74.21);
  // las damas, junto al diván
  A(EL.olimpiaAM, 46, 156, t, { dir: 1, pal: DAMA2, sorpresa: t > mistake });
  A(EL.olimpiaAM, 66, 160, t, { dir: 1, pal: DAMA, dedo: t > realizes && t < mistake + 0.6, habla: habla(t, realizes - 0.2, mistake), sorpresa: t > mistake + 0.6 });
  // Sisigambis se arrodilla ante Hefestión
  const baja = lin(t, S4, S4 + 0.4);
  if (baja < 0.4) A(EL.sisigambisAM, 96, 152, t, { dir: 1 });
  else arrodillado(EL.sisigambisAM, 96, 152, t, { dir: t > mistake + 0.15 ? -1 : 1, sorpresa: t > mistake, habla: habla(t, S4 + 0.4, heph + 0.8) }, H('#3a2a4a'), rd(6 * Math.min(1, baja * 1.4)));
  // Hefestión, el más alto, se queda de piedra y mira a Alejandro; Alejandro sonríe
  A(EL.hefestionAM, 122, 152, t, { dir: t > taller ? 1 : -1, sorpresa: t > heph - 0.1 && t < taller + 0.6, brazos: t > taller + 0.6 && t < realizes, sonrisa: t > realizes });
  A(EL.alejandroAM, 170, 158, t, { dir: -1, sonrisa: t > heph, dedo: t > taller && t < taller + 0.9 });
  if (t > mistake && t < S5 - 0.05) R.bocadillo(104, 118, {});
  T.gordioDelante(R, t, o);
};

// ── S5 · la tienda de cerca: ella, avergonzada; Alejandro la levanta en «lifts her up» y le dice que no se ha
//    equivocado ─────────────────────────────────────────────────────────────────────────────────────────────────
const s5 = (t) => {
  const o = { encuadre: 'tienda', camara: 'cerca', luz: 'dia' }; const g = T.gordio(R, t, o);
  const lifts = @(sisigambis,76.59), up = @(sisigambis,77.27), tells = @(sisigambis,77.91), mis = @(sisigambis,79.31);
  const sube = lin(t, lifts, up);
  A(EL.olimpiaAM, 84, 160, t, { dir: 1, pal: DAMA, sonrisa: t > mis, triste: t < lifts });
  if (sube < 0.9) arrodillado(EL.sisigambisAM, 112, 156, t, { dir: 1, triste: t < lifts, sorpresa: t > lifts }, H('#3a2a4a'), rd(6 * (1 - sube)));
  else A(EL.sisigambisAM, 112, 156, t, { dir: 1, sonrisa: t > mis, sorpresa: t < tells, habla: habla(t, mis + 0.2, S6) });
  if (t < lifts - 0.3) for (let k = 0; k < 2; k++) R.pset(119 + k * 4, 141, H('#e88a8a'));
  // Alejandro se acerca y le tiende la mano; la levanta; le habla
  const ax = mov(t, S5 + 0.2, lifts - 0.2, 176, 134);
  A(EL.alejandroAM, ax, 156, t, { dir: -1, anda: t > S5 + 0.2 && t < lifts - 0.2, sostiene: t > lifts - 0.3 && t < up + 0.3 ? [ax - 4, 140 - sube * 8] : undefined, habla: habla(t, tells, mis + 0.5), sonrisa: t > up });
  A(EL.hefestionAM, 196, 150, t, { dir: -1, sonrisa: true, habla: habla(t, mis + 0.5, S6) });
  T.gordioDelante(R, t, o);
};

// ── S6 · el jardín al atardecer: bajo el toldo, «Hefestión también es Alejandro»; desde ese día la trata como a una
//    madre: le ofrece la fruta; el corazón en «mother» ─────────────────────────────────────────────────────────────
const s6 = (t) => {
  R.copiar(horno('go10c', () => { R.rect(0, 0, 319, 47, H('#4a3a6a')); for (let y = 0; y < 48; y++) for (let x = 0; x < 320; x++) if (hh(x >> 1, y >> 1, 67) > 0.55 - y / 200) R.pset(x, y, mez(H('#4a3a6a'), H('#8a4a6a'), 0.08 + y / 260)); for (let q = 0; q < 14; q++) { const x = rd(hh(q, 1, 66) * 250), y = 4 + rd(hh(q, 2, 66) * 38); R.pset(x, y, mez(H('#4a3a6a'), H('#f8f0e0'), 0.3)); } rampa(0, 48, 319, 104, [H('#4a3a6a'), H('#8a4a6a'), H('#d8745a'), H('#f4a868'), H('#f8d494')]); for (let r = 14; r > 0; r -= 3) R.disco(210, 92, r + 4, mez(H('#f4a868'), H('#fff0c0'), 1 - r / 14)); R.disco(210, 92, 8, H('#fff4d0')); }));
  pasan(t, [[60, 26, 50, 0.8], [180, 44, 36, 1.4]], NUBT);
  bandada(t, 120, 40, 6, 3, H('#3a2a40'));
  pegar(horno('go10t', () => {
    // la muralla de la ciudad lejana y el estanque largo con su reflejo
    for (let x = 0; x < 320; x++) { const top = rd(92 + Math.sin(x * 0.07) * 1); for (let y = top; y <= 104; y++) R.pset(x, y, x % 18 < 2 ? H('#8a6a6a') : H('#b08a7a')); if (x % 18 < 9) R.pset(x, top - 1, H('#b08a7a')); }
    prado(0, 104, 319, 179, [H('#8aa058'), H('#6a8a48'), H('#4e6a38')], 56);
    for (let y = 112; y <= 124; y++) for (let x = 10; x <= 310; x++) R.pset(x, y, y === 112 || y === 124 ? H('#d8c8a8') : (x + y * 3) % 11 === 0 ? H('#f8c890') : mez(H('#6a7aa8'), H('#e8a070'), (124 - y) / 14));
    // la terraza enlosada bajo el toldo, con la alfombra
    for (let y = 140; y <= 179; y++) for (let x = 60; x <= 270; x++) R.pset(x, y, (x + Math.floor(y / 6) * 5) % 14 === 0 || y % 6 === 0 ? H('#b8a088') : hh(x, y, 63) > 0.93 ? H('#c8b498') : hh(x >> 2, y >> 1, 64) > 0.8 ? H('#e8d8bc') : H('#dcc8a8'));
    for (let y = 140; y <= 150; y++) for (let x = 64; x <= 266; x++) osc(x, y, 0.32 - (y - 140) * 0.02);
    for (let q = 0; q < 60; q++) { const x = rd(hh(q, 5, 65) * 318), y = 128 + rd(hh(q, 6, 65) * 50); if (x > 58 && x < 272 && y > 138) continue; R.pset(x, y, [H('#e84a6a'), H('#f8e0f0'), H('#f0c040'), H('#c84ad8')][q % 4]); R.pset(x, y + 1, H('#4e6a38')); }
    for (const x of [40, 280]) { for (let k = 0; k < 9; k++) R.disco(x - 8 + (k % 3) * 8, 136 - Math.floor(k / 3) * 5, 4, k % 2 ? H('#3a6a2a') : H('#4e7a38')); for (let k = 0; k < 6; k++) R.pset(x - 8 + k * 3, 128 + (k % 3) * 4, H('#e84a6a')); }
    for (let y = 150; y <= 170; y++) for (let x = 96; x <= 236; x++) { const b = x < 100 || x > 232 || y < 153 || y > 167; R.pset(x, y, b ? H('#e0b040') : (Math.abs(x - 166) + Math.abs(y - 160) * 3) % 12 < 3 ? H('#2a3a6a') : H('#a82a3a')); }
    // la mesita baja con fruta y un cuenco
    R.rect(188, 146, 222, 149, H('#8a5a30')); R.rect(190, 150, 192, 156, H('#6a4422')); R.rect(218, 150, 220, 156, H('#6a4422'));
    for (const [x, c] of [[194, '#d83a2a'], [200, '#e8b030'], [206, '#6a2a6a'], [213, '#7aa040']]) { R.disco(x, 143, 3, H(c)); R.pset(x - 1, 141, H('#fff0d0')); }
    // los postes del toldo
    for (const x of [72, 258]) { R.rect(x - 1, 70, x + 1, 150, H('#c8a040')); R.disco(x, 69, 2, H('#f0d060')); }
  }));
  palmera(R, 26, 150, 1.2, t); palmera(R, 300, 152, 1.1, t + 1.3);
  // el toldo a franjas que se mece
  for (let x = 64; x <= 266; x++) { const y0 = rd(64 + Math.sin(t * 1.4 + x * 0.05) * 1), y1 = rd(78 + Math.sin(t * 1.8 + x * 0.08) * 1.5); for (let y = y0; y <= y1; y++) R.pset(x, y, Math.floor((x - 64) / 12) % 2 ? H('#8a3a8a') : H('#efe0c4')); R.pset(x, y1 + 1, H('#c8a040')); }
  const too = @(sisigambis,81.99), from = @(sisigambis,83.19), treats = @(sisigambis,84.53), mother = @(sisigambis,85.43);
  // el pavo real que pasea por la hierba
  { const x = rd(300 - ((t * 5) % 40)), y = 168, abre = Math.sin(t * 0.9) > 0.3; sombraPie(x + 3, y + 1, 10, 0.3); if (abre) for (let k = -7; k <= 7; k++) { const ex = rd(x + 8 + Math.cos(k * 0.2) * 12), ey = rd(y - 8 + k * 1.8); R.linea(x + 2, y - 4, ex, ey, k % 2 ? H('#2a8a6a') : H('#3aa87a')); R.pset(ex, ey, H('#e0b440')); R.pset(ex - 1, ey, H('#2a4ab8')); } else { R.rect(x + 2, y - 4, x + 16, y - 2, H('#2a8a6a')); for (let i = 4; i < 16; i += 4) R.pset(x + i, y - 3, H('#e0b440')); }
    R.rect(x - 2, y - 6, x + 2, y - 2, H('#2a5ab8')); R.rect(x - 3, y - 11, x - 2, y - 6, H('#2a5ab8')); R.pset(x - 4, y - 10, H('#e0b440')); R.pset(x - 3, y - 12, H('#2a5ab8')); R.pset(x - 1, y, H('#6a5a3a')); R.pset(x + 1, y, H('#6a5a3a')); }
  // Sisigambis sentada en su cojín; Alejandro y Hefestión, lado a lado; en «too» Alejandro le pasa el brazo
  R.rect(110, 160, 130, 165, H('#8a3a8a')); R.rect(110, 160, 130, 160, H('#b86ab8'));
  sentado(EL.sisigambisAM, 112, 152, t, { dir: 1, sonrisa: t > from, sostiene: t > treats + 0.4 ? [132, 144] : undefined }, H('#8a3a8a'));
  const hx = 166, ax = t < treats - 0.4 ? 146 : mov(t, treats - 0.4, treats, 146, 140);
  A(EL.hefestionAM, hx, 160, t, { dir: -1, sonrisa: t > too, habla: habla(t, S6 + 0.2, S6 + 1.0) });
  A(EL.alejandroAM, ax, 162, t, { dir: t > too + 1.2 ? -1 : 1, dedo: t > S6 + 0.2 && t < too - 0.2, sostiene: t > too - 0.1 && t < too + 1.1 ? [hx + 2, 144] : t > treats - 0.2 && t < treats + 0.5 ? [ax - 4, 146] : undefined, habla: habla(t, S6 + 0.3, too + 0.4) || habla(t, treats, mother), sonrisa: t > too });
  // el cuenco de fruta pasa de la mesa a la mano de él y a la de ella
  { const u = lin(t, treats - 0.6, treats + 0.5), x = rd(u < 0.5 ? lerp(206, ax - 4, u * 2) : lerp(ax - 4, 132, (u - 0.5) * 2)), y = rd(u <= 0 ? 140 : 144 - Math.sin(u * Math.PI) * 6); R.rect(x - 4, y, x + 4, y + 2, H('#c8c8d0')); R.rect(x - 3, y + 3, x + 3, y + 3, H('#8a8a96')); R.disco(x - 1, y - 1, 2, H('#d83a2a')); R.disco(x + 2, y - 1, 2, H('#e8b030')); }
  if (t > mother) { const e = lin(t, mother, mother + 0.3); R.icono('corazon', 136, rd(126 - e * 6), H('#e84a5a'), H('#5a1a2a')); }
};

const efectos = [
  [@(gordio,1.70), 'pasos'], [@(gordio,3.00), 'pajaros'], [@(gordio,6.20), 'zumbido'], [@(gordio,8.20), 'pasos'], [@(gordio,10.75), 'pop'],
  [@(gordio,11.80), 'publico'], [@(gordio,14.20), 'brillo'], [@(gordio,17.00), 'pasos'], [@(gordio,20.20), 'pop'], [@(gordio,23.72), 'brillo'],
  [@(gordio,24.96), 'whoosh'], [@(gordio,25.10), 'golpecito'], [@(gordio,28.76), 'boing'], [@(gordio,29.58), 'tic'],
  [@(iso,30.60), 'lapiz'], [@(iso,34.90), 'golpecito'], [@(iso,39.10), 'toc'], [@(iso,41.40), 'publico'], [@(iso,44.30), 'carro'],
  [@(iso,46.65), 'golpecito'], [@(iso,48.10), 'whoosh'], [@(iso,50.30), 'boing'], [@(iso,51.25), 'brillo'], [@(iso,52.30), 'viento'], [@(iso,53.40), 'puerta'],
  [@(sisigambis,57.60), 'viento'], [@(sisigambis,60.80), 'pasos'], [@(sisigambis,62.35), 'brillo'], [@(sisigambis,67.60), 'pasos'], [@(sisigambis,68.50), 'papel'],
  [@(sisigambis,70.40), 'pop'], [@(sisigambis,74.25), 'pop'], [@(sisigambis,76.70), 'brillo'], [@(sisigambis,85.45), 'brillo'],
];
T.rodar(E, R, [[0, g1], [G2, g2], [G3, g3], [G4, g4], [G5, g5], [G6, g6], [M1, m1], [M2, m2], [M3, m3], [M4, m4], [M5, m5], [S1, s1], [S2, s2], [S3, s3], [S4, s4], [S5, s5], [S6, s6]], { efectos, cartela: '333', año: -333 });
"""

E['am-gordio'] = ('El nudo y el rey de reyes', """// am-gordio (frases 14–16) · 17 planos · cartela 333 · barra del año −333
// 1 fondo local Gordio desde el camino (Alejandro en Bucéfalo) · 2 gordio nudo general: Atom luciérnaga busca los cabos
// 3 fondo local el pórtico: la profecía y la corona en «rule Asia» · 4 fondo local el templo de lado: «?» · 5 gordio
// nudo cerca: la espada brilla en «draws», tajo en «cuts» · 6 fondo local GAG de los cordones y las tijeras ·
// 7 mapaRuta general: Gordio → Iso, cara a cara · 8 banquete samarcanda general: Darío en el trono · 9 fondo local la
// llanura de Iso: la carga · 10 mapaRuta cerca (Iso): la ficha de Darío gira y huye; GAG de la ficha que se cae ·
// 11 fondo local el campamento real abandonado · 12 mesopotamia campamento cerca: la madre llora · 13 mesopotamia
// campamento general: «alive» · 14 fondo local el pabellón real · 15 gordio tienda general: se arrodilla ante
// Hefestión · 16 gordio tienda cerca: la levanta · 17 fondo local el jardín: «madre».""", COMUN + _en('am-gordio', GORDIO))
