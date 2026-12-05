# Borrador de escenas del ep50 (grupo S4): en-judas, en-aksum y en-canon, con el movimiento ya hecho.
# Los instantes salen de las palabras de la voz inglesa (atomo/build/largo/ep50/linea.json): @J(s) y @A(s) son segundos
# de en-judas (marcas «judas» y «agustin»), @K(s) de en-aksum («monje») y @C(s) de en-canon («fijate3»); en su escena se
# escriben como en('marca', f) y en las otras como número (la pausa en-canon congela planos de en-aksum y de en-judas con
# las MISMAS funciones, COMPARTIDO).
# en-canon es la PAUSA «fíjate»: su primer plano es el último de en-aksum (el taller del monje, congelado en su último
# fotograma, TF_K6); el gris y la viñeta entran con fundido de 0,35 s.
# Fondos locales (pintados en la escena, con su búfer): en-judas los doce planos; en-aksum los planos 3 y 5.
import re

E = {}

FR = {'J': ('judas', 0.5, 30.438, 'en-judas'), 'A': ('agustin', 30.838, 60.311, 'en-judas'),
      'K': ('monje', 0.2, 36.515, 'en-aksum'), 'C': ('fijate3', 0.2, 41.468, 'en-canon')}


def marcas(id_, cuerpo):
    def sub(m):
        k, s = m.group(1), float(m.group(2))
        marca, a, b, esc = FR[k]
        if esc == id_:
            return "en('%s', %.4f)" % (marca, (s - a) / (b - a))
        return '%.3f' % s
    return re.sub(r'@([JAKC])\(([0-9.]+)\)', sub, cuerpo)


# ── utilidades (las del grupo S2, copiadas tal cual, y las de este grupo) ─────────────────────────────────────────────
AUX = r'''
const K = T.C.k, H = (s) => hex(s), ri = Math.round, AT = T.AT, EN = T.EN;
const hh = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], di = (x, y) => (BY[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
const mez = (c1, c2, a) => { const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0; };
const rampa = (ram, v, x, y) => { const n = ram.length - 1; v = Math.max(0, Math.min(n, v)); const i = Math.floor(v); return ram[Math.min(n, (v - i) > di(x, y) ? i + 1 : i)]; };
const RAM = (...a) => a.map(H);
const ease = (u) => u * u * (3 - 2 * u), cl1 = (u) => Math.max(0, Math.min(1, u));
const pop = (t, a, d = 0.2) => (t > a && t < a + d ? Math.sin((t - a) / d * Math.PI) : 0);
const parp = (t, f = 7) => Math.sin(t * f) > -0.3;
// lo fijo de cada plano va en su búfer (se pinta una vez)
const CAPAS = new Map();
const capaB = (clave, fn) => { let b = CAPAS.get(clave); if (!b) { b = R.nuevo(); const prev = R.usar(b); fn(); R.usar(prev); R.recorte(null); CAPAS.set(clave, b); } return b; };
const capa = (clave, fn) => R.copiar(capaB(clave, fn));
const tiñe = (x0, y0, x1, y1, c, a) => { for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) R.pset(x, y, mez(R.pget(x, y), c, a)); };
// una nube de tres tonos (sombra abajo, cuerpo y luz arriba)
const nube3 = (x, y, w, c3) => {
  const [cl, cm, cs] = c3, n = Math.max(2, Math.round(w / 8));
  for (let k = 0; k < n; k++) { const u = k / (n - 1), cx = ri(x + (k + 0.5) * w / n), r = ri(2 + (1 - Math.abs(u - 0.5) * 1.6) * w / 7 + hh(k, w) * 2); R.disco(cx, ri(y + 1), r, cs); }
  for (let k = 0; k < n; k++) { const u = k / (n - 1), cx = ri(x + (k + 0.5) * w / n), r = ri(1 + (1 - Math.abs(u - 0.5) * 1.6) * w / 7 + hh(k, w) * 2); R.disco(cx, ri(y - 1), r, cm); R.disco(cx - 1, ri(y - 3), Math.max(1, r - 2), cl); }
  for (let xx = ri(x); xx < ri(x + w); xx++) { R.pset(xx, ri(y + 3), cs); R.pset(xx, ri(y + 4), cs); }
};
// nubes que cruzan a su velocidad ([x0, y, ancho, v px/s]) recortadas a la caja
const nubes = (t, caja, c3, lista) => { R.recorte(caja); for (const [x0, y, w, v] of lista) nube3(((x0 + t * v) % (360 + w)) - w - 20, y, w, c3); R.recorte(null); };
// un cielo tramado por bandas (ram de arriba abajo) entre y0 e y1, con un brillo opcional (x, y, r)
const cieloT = (y0, y1, ram, luz) => { for (let y = y0; y < y1; y++) for (let x = 0; x < 320; x++) {
  let v = ((y - y0) / (y1 - y0)) * (ram.length - 1) + (hh(x >> 3, y >> 2, 3) - 0.5) * 0.35;
  if (luz) { const d = Math.hypot(x - luz[0], (y - luz[1]) * 1.3); if (d < luz[2]) v += (1 - d / luz[2]) * (luz[3] ?? 1.5); }
  R.pset(x, y, rampa(ram, v, x, y)); } };
// estrellas fijas (en el búfer) y estrellas que titilan (con t), hasta y1; evitan la zona de Atom y la barra
const estrellasF = (y1, n, sem, col) => { for (let k = 0; k < n; k++) { const x = ri(hh(k, 1, sem) * 319), y = ri(hh(k, 2, sem) * y1); if ((x > 274 && y < 48) || (y < 22 && x < 176)) continue; R.pset(x, y, hh(k, 3, sem) > 0.7 ? col[1] : col[0]); } };
const titilan = (t, y1, n, sem, c, x0 = 0, x1 = 319) => { for (let k = 0; k < n; k++) { const x = ri(x0 + hh(k, 1, sem) * (x1 - x0)), y = ri(16 + hh(k, 2, sem) * (y1 - 16)); if ((x > 274 && y < 48) || (y < 22 && x < 176)) continue;
  const b = Math.sin(t * (1.5 + hh(k, 4, sem) * 3) + k); if (b > 0.2) { R.pset(x, y, c); if (b > 0.85) { R.pset(x - 1, y, mez(c, K, 0.5)); R.pset(x + 1, y, mez(c, K, 0.5)); R.pset(x, y - 1, mez(c, K, 0.5)); R.pset(x, y + 1, mez(c, K, 0.5)); } } } };
// la viñeta de la pausa (u 0–1)
const vin = (u) => { if (u <= 0) return; const B = R.buf; for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = ((x - 160) / 168) ** 2 + ((y - 92) / 104) ** 2; if (d < 0.5) continue;
  const a = Math.min(0.55, (d - 0.5) * 0.7) * u; if (a > di(x, y) * 0.25) { const i = y * 320 + x; B[i] = mez(B[i], H('#0a0c18'), a); } } };
// un personaje sentado (en un banco o en el suelo): se recorta por encima del asiento y se le ponen muslos y pies
const sentado = (def, x, asiento, t, o = {}) => {
  R.recorte([0, 0, 319, asiento]); const r = R.actor(def, x, asiento + 7, t, o); R.recorte(null);
  const d = o.dir ?? 1, ropa = o.ropa ?? H('#b09a6a'), ropaS = mez(ropa, K, 0.35), xr = d > 0 ? x + 6 : x + 1;
  for (let i = 0; i < 9; i++) { const xx = xr + (d > 0 ? i : -i + 7); R.pset(xx, asiento + 1, K); R.pset(xx, asiento + 2, i > 6 ? ropaS : ropa); R.pset(xx, asiento + 3, ropaS); R.pset(xx, asiento + 4, K); }
  const xp = d > 0 ? xr + 7 : xr - 1; for (let j = asiento + 4; j <= asiento + 8; j++) { R.pset(xp, j, K); R.pset(xp + 1, j, H('#c08a5a')); R.pset(xp + 2, j, K); }
  for (let i = -1; i <= 3; i++) R.pset(xp + (d > 0 ? i : -i + 2), asiento + 9, H('#5a3a22'));
  return r;
};
// lo que pinta fn, deshecho en luz: los píxeles nuevos con hh < u vuelven al fondo o brillan
const deshecho = (x0, y0, x1, y1, u, t, fn, luz = H('#fff4c8')) => { const sv = []; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) sv.push(R.pget(x, y)); fn(); if (u <= 0) return;
  let i = 0; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++, i++) { const p = R.pget(x, y); if (p === sv[i]) continue; const q = hh(x, y, 9); if (q < u - 0.12) R.pset(x, y, sv[i]); else if (q < u) R.pset(x, y, luz); } };
// chispas de luz que suben
const chispas = (cx, cy, w, hgt, t, n, c = H('#fff0b0'), sem = 3) => { for (let k = 0; k < n; k++) { const u = (t * (0.5 + hh(k, 1, sem)) + hh(k, 2, sem)) % 1; const x = ri(cx + (hh(k, 3, sem) - 0.5) * w + Math.sin(t * 3 + k) * 2), y = ri(cy - u * hgt); R.pset(x, y, u > 0.7 ? mez(c, K, 0.3) : c); if (u < 0.3) R.pset(x, y - 1, c); } };
// una columna de luz cálida tramada (x0–x1), de y0 a y1, que se enciende con a
const columna = (cx, w, y0, y1, a, t) => { if (a <= 0) return; for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = ri(cx - w); x <= ri(cx + w); x++) { const g = (1 - Math.abs(x - cx) / w) * a * (0.65 + 0.35 * Math.sin(y * 0.15 - t * 4)); if (g > di(x, y) * 0.9) R.pset(x, y, mez(R.pget(x, y), g > 0.6 ? H('#fffbe8') : H('#ffe6a8'), 0.8 * Math.min(1, g + 0.3))); } };
// un pájaro (dos alas en V que baten)
const pajaro = (x, y, t, c = K, k = 0) => { const a = Math.sin(t * 10 + k * 1.7) > 0 ? -1 : 1; R.pset(ri(x), ri(y), c); R.pset(ri(x) - 1, ri(y) + a, c); R.pset(ri(x) + 1, ri(y) + a, c); R.pset(ri(x) - 2, ri(y) + a * 2 - (a > 0 ? 1 : 0), c); R.pset(ri(x) + 2, ri(y) + a * 2 - (a > 0 ? 1 : 0), c); };
// una cabra pequeña (de perfil, dir), que mastica
const cabra = (x, y, t, dir = 1, c = RAM('#2a2420', '#5a4a3e', '#8a7a68')) => { const m = Math.sin(t * 6) > 0 ? 1 : 0, X = (i) => ri(x + i * dir);
  for (let i = -6; i <= 5; i++) for (let j = -7; j <= -3; j++) R.pset(X(i), y + j, j === -7 || i === -6 || i === 5 ? c[0] : j === -6 ? c[2] : c[1]);
  for (const i of [-5, -3, 2, 4]) { R.pset(X(i), y - 2, c[0]); R.pset(X(i), y - 1, c[0]); R.pset(X(i), y, c[0]); }
  for (let i = 5; i <= 9; i++) for (let j = -11 + m; j <= -7 + m; j++) R.pset(X(i), y + j, (i === 9 || j === -11 + m) ? c[0] : c[1]);
  R.pset(X(8), y - 9 + m, K); R.pset(X(6), y - 12 + m, c[0]); R.pset(X(5), y - 13 + m, c[0]); R.pset(X(9), y - 6 + m, c[2]); R.pset(X(-7), y - 7 + (Math.sin(t * 3) > 0 ? 0 : -1), c[0]); };
// una gallina que picotea
const gallina = (x, y, t, dir = 1, k = 0) => { const p = Math.sin(t * 4 + k * 2) > 0.5 ? 2 : 0, X = (i) => ri(x + i * dir), C1 = H('#c87a3a'), C2 = H('#e8b070');
  for (let i = -3; i <= 2; i++) for (let j = -5; j <= -2; j++) R.pset(X(i), y + j, i === -3 || j === -5 ? K : j === -4 ? C2 : C1);
  R.pset(X(-4), y - 6, K); R.pset(X(-4), y - 5, C1); for (let j = 0; j < 3; j++) { R.pset(X(3), y - 6 + j + p, j === 0 ? H('#d83a2a') : C1); }
  R.pset(X(4), y - 5 + p, H('#e8a030')); R.pset(X(3), y - 5 + p, K); R.pset(X(-1), y - 1, H('#e8a030')); R.pset(X(1), y - 1, H('#e8a030')); };
// un ratón pequeño
const raton = (x, y, t, dir = 1) => { const X = (i) => ri(x + i * dir), c = H('#7a6a5e'); for (let i = -3; i <= 2; i++) { R.pset(X(i), y - 1, c); R.pset(X(i), y - 2, i > -2 && i < 2 ? H('#9a8a7c') : c); } R.pset(X(3), y - 2, c); R.pset(X(4), y - 1, H('#e8a0a0')); R.pset(X(1), y - 3, c); R.pset(X(2), y - 2, K);
  for (let i = 1; i <= 4; i++) R.pset(X(-3 - i), y - 1 - (Math.sin(t * 8 + i) > 0 ? 1 : 0) * (i > 2 ? 1 : 0), H('#c09090')); if (Math.floor(t * 10) % 2) { R.pset(X(-2), y, K); R.pset(X(1), y, K); } else { R.pset(X(-1), y, K); R.pset(X(2), y, K); } };
// una polilla que da vueltas a una luz
const polilla = (cx, cy, t, r = 7) => { const a = t * 3.1, x = ri(cx + Math.cos(a) * r + Math.sin(t * 7) * 2), y = ri(cy + Math.sin(a * 1.3) * r * 0.6); R.pset(x, y, H('#e8dcc0')); R.pset(x + (Math.sin(t * 30) > 0 ? 1 : -1), y, H('#b8a888')); };
// la llama de una lámpara de aceite con su halo tramado
const llama = (x, y, t, r = 22) => { const f = Math.sin(t * 13) + Math.sin(t * 7.3) * 0.6; R.halo(x, y, r + f, [H('#5a3418'), H('#8a5222'), H('#c07a2a'), H('#e8a040')], 0.9);
  const hgt = 5 + ri(f * 0.8); for (let j = 0; j < hgt; j++) { const w = j < 2 ? 1 : j < hgt - 2 ? 1 : 0, s = ri(Math.sin(t * 9 + j) * (j / hgt)); for (let i = -w; i <= w; i++) R.pset(x + i + s, y - j, j < 2 ? H('#fff4c0') : j < hgt - 2 ? H('#ffc040') : H('#e87020')); } };
// un número que aparece con un salto (escala 1 o 2 por tam)
const cifra = (txt, x, y, t, a, o = {}) => { if (t < a) return; const s = pop(t, a, 0.25); R.numero(String(txt), x, ri(y - 3 * s), { centro: true, ...o }); };
const icono = (ic, x, y, t, a, c = H('#fff4c0'), e = 2) => { if (t < a) return; R.icono(ic, x, ri(y - 3 * pop(t, a, 0.2)), c, K, e); };
// ── utilidades propias de S4 ──
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
// enlucido gastado: tono que no es parejo, manchas de humedad, desconchones y grietas finas; luz(x, y) suma a la rampa
const enluc = (x0, y0, x1, y1, ram, sem, luz = () => 0, base = 2) => {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const v = base + luz(x, y) + (hh(x >> 3, y >> 3, sem) - 0.5) * 0.7 + (hh(x >> 1, y >> 1, sem + 1) - 0.5) * 0.35 + (hh(x >> 4, y >> 2, sem + 2) > 0.9 ? -0.6 : 0);
    R.pset(x, y, rampa(ram, v, x, y)); }
  const n = Math.round((x1 - x0) * (y1 - y0) / 2600);
  for (let k = 0; k < n; k++) { let x = x0 + hh(k, 1, sem) * (x1 - x0), y = y0 + hh(k, 2, sem) * (y1 - y0); const L = 6 + hh(k, 3, sem) * 14;
    for (let i = 0; i < L; i++) { x += (hh(k, i, sem + 5) - 0.5) * 2; y += 0.8 + hh(k, i, sem + 6) * 0.6; if (x < x0 || x > x1 || y > y1) break; R.pset(ri(x), ri(y), mez(R.pget(ri(x), ri(y)), K, 0.45)); } }
  for (let k = 0; k < n; k++) { const x = ri(x0 + hh(k, 4, sem) * (x1 - x0)), y = ri(y0 + hh(k, 5, sem) * (y1 - y0)), w = 2 + ri(hh(k, 6, sem) * 4);
    for (let i = -w; i <= w; i++) for (let j = -1; j <= 1; j++) if (x + i >= x0 && x + i <= x1 && y + j >= y0 && y + j <= y1 && hh(x + i, y + j, sem) > 0.35) R.pset(x + i, y + j, mez(R.pget(x + i, y + j), ram[ram.length - 1], 0.35)); }
};
// tablas de madera horizontales con vetas, nudos y juntas (tab: alto de cada tabla)
const madera = (x0, y0, x1, y1, ram, sem = 0, tab = 9, luz = () => 0) => {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const f = Math.floor((y - y0) / tab), r = (y - y0) % tab, j = r === 0 || ((x + f * 41 + ri(hh(f, 9, sem) * 60)) % 83 === 0);
    const veta = Math.sin((x + hh(f, 1, sem) * 50) * 0.11 + Math.sin(x * 0.045 + f * 2.1) * 1.8 + r * 0.8);
    const nx = (x - (f * 53 + ri(hh(f, 4, sem) * 90)) % (x1 - x0 + 1) - x0), nudo = Math.abs(nx) < 3 && Math.abs(r - tab / 2) < 2;
    const v = 2.1 + luz(x, y) + veta * 0.45 + (hh(f, 2, sem) - 0.5) * 0.7 - (j ? 1.7 : 0) + (r === 1 ? 0.45 : 0) - (nudo ? 1.2 : 0);
    R.pset(x, y, rampa(ram, v, x, y)); }
};
// muro de sillares (hiladas de alto a, juntas claras)
const sillares = (x0, y0, x1, y1, ram, sem, a = 8, luz = () => 0, l = 14) => {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const f = Math.floor((y - y0) / a), bx = (x + (f % 2) * (l >> 1) + ri(hh(f, 3, sem) * 4)) % l, j = (y - y0) % a === 0 || bx === 0;
    R.pset(x, y, rampa(ram, 2.2 + luz(x, y) + (hh(x >> 1, y >> 1, sem) - 0.5) * 0.7 + (hh(Math.floor((x + (f % 2) * 7) / l), f, sem + 1) - 0.5) * 0.8 - (j ? 1.2 : 0) + ((y - y0) % a === 1 ? 0.35 : 0), x, y)); }
};
// suelo de losas en perspectiva (filas que crecen hacia abajo)
const losas = (x0, y0, x1, y1, ram, sem, luz = () => 0) => {
  for (let y = y0; y <= y1; y++) { const p = (y - y0) / Math.max(1, y1 - y0), fila = Math.floor(Math.sqrt(p) * 7), w = 14 + fila * 5;
    for (let x = x0; x <= x1; x++) { const bx = (x - 160 + (fila % 2) * (w >> 1) + 4000) % w, jy = Math.floor(Math.sqrt((y + 1 - y0) / Math.max(1, y1 - y0)) * 7) !== fila;
      R.pset(x, y, rampa(ram, 2 + luz(x, y) + (hh(Math.floor((x + (fila % 2) * 9) / w), fila, sem) - 0.5) * 0.8 + (hh(x >> 1, y, sem) - 0.5) * 0.4 - (bx === 0 || jy ? 1.3 : 0), x, y)); } }
};
// tierra batida con piedrecitas y paja
const tierra = (x0, y0, x1, y1, ram, sem, luz = () => 0) => {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, rampa(ram, 2 + luz(x, y) + (hh(x >> 2, y >> 1, sem) - 0.5) * 0.8 + (hh(x, y, sem + 1) - 0.5) * 0.5, x, y));
  const n = Math.round((x1 - x0) * (y1 - y0) / 140);
  for (let k = 0; k < n; k++) { const x = ri(x0 + hh(k, 1, sem) * (x1 - x0)), y = ri(y0 + hh(k, 2, sem) * (y1 - y0)), q = hh(k, 3, sem);
    if (q < 0.5) { R.pset(x, y, ram[0]); R.pset(x + 1, y - 1, ram[ram.length - 1]); } else if (q < 0.75) R.linea(x, y, x + 2 + ri(q * 3), y - 1, H('#c8a860')); else R.pset(x, y, ram[1]); }
};
// una estera tejida (rayas de dos colores y trama)
const estera = (x0, y0, x1, y1, c1, c2, c3) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const b = Math.floor((y - y0) / 4) % 3, tr = (x + y) % 4 === 0;
  R.pset(x, y, y === y0 || y === y1 ? K : tr ? mez(b === 1 ? c2 : c1, K, 0.25) : b === 1 ? c2 : b === 2 ? c3 : c1); } for (let x = x0; x <= x1; x += 3) { R.pset(x, y1 + 1, c3); R.pset(x + 1, y1 + 2, c3); } };
// un cántaro de barro (centro x, base y, alto a)
const cantaro = (x, y, a = 18, c = RAM('#5a2e18', '#8a4a26', '#b06a3a', '#d08a52')) => { const w = ri(a * 0.36);
  for (let j = 0; j <= a; j++) { const u = j / a, r = j < a * 0.18 ? ri(w * 0.45) : ri(w * Math.sin(Math.min(1, (u - 0.1) / 0.85) * Math.PI) * 1.05 + 1); for (let i = -r; i <= r; i++) R.pset(x + i, y - j, Math.abs(i) === r ? K : rampa(c, 1.6 + (-i / Math.max(1, r)) * 1.4 + (j % 5 === 0 ? -0.5 : 0), x + i, y - j)); }
  R.rect(x - ri(w * 0.5), y - a - 1, x + ri(w * 0.5), y - a, K); R.linea(x - w, y - ri(a * 0.6), x + w, y - ri(a * 0.6), mez(c[0], K, 0.3)); };
// un candil romano de barro (cuerpo ovalado con su asa, el agujero de llenar y el pico a la derecha); devuelve la punta
// del pico, donde va la llama (llama(...) encima)
const candil = (x, y, c = RAM('#5a2e18', '#8a4a26', '#b06a3a', '#d89a5a')) => {
  for (let j = -5; j <= 5; j++) for (let i = -10; i <= 10; i++) { const d = (i / 10) ** 2 + (j / 5) ** 2; if (d > 1) continue; R.pset(x + i, y + j, d > 0.8 ? K : rampa(c, 2.4 - j * 0.3 - i * 0.05 + (d < 0.15 ? -1 : 0), x + i, y + j)); }
  R.poligono([[x + 8, y - 3], [x + 17, y - 2], [x + 18, y + 1], [x + 8, y + 3]], K); R.poligono([[x + 9, y - 2], [x + 16, y - 1], [x + 16, y], [x + 9, y + 2]], c[2]);
  R.disco(x - 1, y - 1, 2, K); R.pset(x - 1, y - 1, H('#2a140a')); for (let a = 0; a < 10; a++) { const g = Math.PI * 0.5 + a * 0.32; R.pset(ri(x - 11 + Math.cos(g) * 3), ri(y + Math.sin(g) * 3), K); }
  R.linea(x - 7, y - 4, x + 5, y - 4, c[3]); R.disco(x + 17, y - 2, 1, H('#2a140a'));
  for (let i = -9; i <= 9; i++) R.pset(x + i, y + 6, mez(R.pget(x + i, y + 6), K, 0.4));
  return [x + 17, y - 3];
};
// la llama pequeña de una vela o de un candil, sin halo (para usar sobre lo que ya está pintado)
const llamita = (x, y, t, k = 0) => { const f = Math.sin(t * 13 + k) + Math.sin(t * 7.3 + k * 2) * 0.6, s = ri(Math.sin(t * 9 + k) * 0.6);
  R.pset(x, y, H('#fff4c0')); R.pset(x, y - 1, H('#ffd050')); R.pset(x + s, y - 2, H('#ff9a30')); if (f > -0.4) R.pset(x + s, y - 3, H('#e86a20')); R.pset(x - 1, y, H('#ffb040')); R.pset(x + 1, y, H('#ffb040')); };
// una llave dorada grande (para la pausa): mano en (x, y), dir
const llave = (x, y, dir = 1, brilla = 0, t = 0) => { const X = (i) => ri(x + i * dir), O = RAM('#7a5418', '#c89a2a', '#f0cc50', '#fff4b0');
  if (brilla > 0) R.halo(X(14), y - 2, 16 * brilla, [H('#8a6a20'), H('#c8a040'), H('#f0d070')], 0.5 * brilla);
  for (let i = 0; i <= 18; i++) for (let j = -1; j <= 1; j++) R.pset(X(i), y + j, j === -1 ? O[3] : j === 0 ? O[2] : O[1]); R.linea(X(0), y - 2, X(18), y - 2, K); R.linea(X(0), y + 2, X(18), y + 2, K);
  for (const [a, b] of [[3, 4], [6, 6], [9, 4]]) { R.rect(Math.min(X(a), X(a + 1)), y + 2, Math.max(X(a), X(a + 1)), y + 2 + b, K); R.linea(X(a), y + 3, X(a), y + 1 + b, O[1]); }
  R.disco(X(23), y, 6, K); R.disco(X(23), y, 5, O[2]); R.disco(X(22), y - 2, 2, O[3]); R.disco(X(23), y, 2, K); R.pset(X(25), y + 3, O[0]);
  if (brilla > 0.5) for (let k = 0; k < 4; k++) { const a = t * 3 + k * 1.57, r = 9 + Math.sin(t * 5 + k) * 2; R.pset(X(23) + ri(Math.cos(a) * r), y + ri(Math.sin(a) * r), H('#fff8d0')); } };
// un trozo de papiro (hoja) con su trama de fibras; renglones de trazos (n) que no se leen; o.nuevo 0–1 escribe el último
const papiro = (x0, y0, x1, y1, n, sem, o = {}) => { const P = RAM('#8a6a3a', '#b0905a', '#ccb078', '#e0c896', '#efdcb0');
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const borde = x === x0 || x === x1 || y === y0 || y === y1, f = (x % 3 === 0 ? -0.3 : 0) + (y % 4 === 0 ? -0.25 : 0);
    if (borde && hh(x, y, sem) > 0.75) continue; R.pset(x, y, borde ? P[0] : rampa(P, 3 + f + (hh(x >> 2, y >> 3, sem) - 0.5) * 0.8 + (o.luz ? o.luz(x, y) : 0), x, y)); }
  const tinta = H('#2a1e18'), ren = [];
  for (let k = 0; k < n; k++) { const y = y0 + 6 + k * 6; ren.push(y); if (k === n - 1 && o.nuevo != null) continue; let x = x0 + 4; const fin = x1 - 4 - (k === n - 2 ? ri((x1 - x0) * 0.3) : 0);
    while (x < fin) { const w = 2 + ri(hh(x, k, sem) * 4); for (let i = 0; i < w && x + i < fin; i++) { R.pset(x + i, y, tinta); if (hh(x + i, y, sem + 3) > 0.55) R.pset(x + i, y - 1, tinta); } x += w + 2; } }
  if (o.nuevo != null && o.nuevo > 0) { const y = ren[n - 1], fin = x0 + 4 + ri((x1 - x0 - 8) * o.nuevo); let x = x0 + 4;
    while (x < fin) { const w = 2 + ri(hh(x, 77, sem) * 4); for (let i = 0; i < w && x + i < fin; i++) { const fresca = fin - (x + i) < 8; R.pset(x + i, y, fresca ? H('#7a5a1a') : tinta); if (hh(x + i, y, sem + 3) > 0.55) R.pset(x + i, y - 1, fresca ? H('#c89a2a') : tinta); } x += w + 2; } }
  return ren;
};
// el extremo de un rollo tumbado visto de frente (círculo con su espiral y la etiqueta que cuelga)
const rolloPunta = (x, y, r, c, eti, t = 0, k = 0) => { R.disco(x, y, r + 1, K); R.disco(x, y, r, c[1]); R.disco(x - 1, y - 1, Math.max(1, r - 2), c[2]); for (let a = 0; a < 14; a++) { const g = a * 0.9, rr = a / 14 * r; R.pset(ri(x + Math.cos(g) * rr), ri(y + Math.sin(g) * rr), c[0]); }
  R.disco(x, y, 1, H('#6a4a2a')); if (eti) { const s = ri(Math.sin(t * 1.7 + k) * 0.6); R.linea(x + r - 1, y + 1, x + r + 1 + s, y + 6, K); R.rect(x + r + s, y + 6, x + r + 3 + s, y + 10, K); R.rect(x + r + 1 + s, y + 7, x + r + 2 + s, y + 9, eti); } };
// globo de pensamiento (borde de nubecillas) en la caja; devuelve la caja de dentro; u 0–1 lo hace crecer
const globo = (x0, y0, x1, y1, u, cola) => { if (u <= 0) return null; const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, a = ease(u), w = (x1 - x0) / 2 * a, h = (y1 - y0) / 2 * a;
  const X0 = ri(cx - w), X1 = ri(cx + w), Y0 = ri(cy - h), Y1 = ri(cy + h);
  for (let k = 0; k < 26; k++) { const g = k / 26 * 6.283, px = ri(cx + Math.cos(g) * (w - 2)), py = ri(cy + Math.sin(g) * (h - 2)); R.disco(px, py, ri(5 * a) + 1, K); }
  for (let k = 0; k < 26; k++) { const g = k / 26 * 6.283, px = ri(cx + Math.cos(g) * (w - 2)), py = ri(cy + Math.sin(g) * (h - 2)); R.disco(px, py, ri(5 * a), H('#f4f0e4')); }
  R.rect(X0 + 3, Y0 + 3, X1 - 3, Y1 - 3, H('#f4f0e4'));
  if (cola) cola.forEach(([x, y, r]) => { R.disco(x, y, r + 1, K); R.disco(x, y, r, H('#f4f0e4')); });
  return [X0 + 5, Y0 + 5, X1 - 5, Y1 - 5];
};
// una oveja pequeña (de perfil) que pace o levanta la cabeza
const oveja = (x, y, t, dir = 1, arriba = 0, k = 0) => { const X = (i) => ri(x + i * dir), L = RAM('#6a6a72', '#a8a8b0', '#d0d0d4', '#ecece8');
  for (const [i, j, r] of [[-4, -6, 3], [-1, -7, 3], [2, -6, 3], [-2, -4, 3], [1, -4, 3]]) R.disco(X(i), y + j, r + 1, K);
  for (const [i, j, r] of [[-4, -6, 3], [-1, -7, 3], [2, -6, 3], [-2, -4, 3], [1, -4, 3]]) { R.disco(X(i), y + j, r, L[1]); R.disco(X(i) - 1, y + j - 1, r - 1, L[2]); R.pset(X(i) - 1, y + j - 2, L[3]); }
  for (const i of [-4, -1, 2, 4]) { R.pset(X(i), y - 2, K); R.pset(X(i), y - 1, K); R.pset(X(i), y, K); }
  const hy = arriba > 0.5 ? -10 : -5 + (Math.sin(t * 3 + k) > 0.6 ? 1 : 0); R.rect(Math.min(X(5), X(8)), y + hy, Math.max(X(5), X(8)), y + hy + 3, K); R.pset(X(6), y + hy + 1, H('#3a3a3a')); R.pset(X(7), y + hy + 1, H('#5a5a5a')); R.pset(X(5), y + hy - 1, K); };
// figurita de 9 px de lejos (cabeza, cuerpo de color y piernas que andan)
const figurita = (x, y, t, c, anda = true, k = 0) => { const p = anda ? Math.floor(t * 6 + k) % 2 : 0; R.rect(x - 1, y - 9, x + 1, y - 7, H('#8a5a3a')); R.rect(x - 2, y - 6, x + 2, y - 2, c); R.pset(x - 2, y - 6, mez(c, H('#ffffff'), 0.3)); R.pset(x - 1 + p, y - 1, K); R.pset(x + 1 - p, y - 1, K); R.pset(x - 1 + p, y, K); R.pset(x + 1 - p, y, K); };
// partículas de viento (hojas y polvo) que cruzan con la dirección d (−1…1)
const ventolera = (t, d, n, y0, y1, sem, c = H('#c8a860')) => { for (let k = 0; k < n; k++) { const v = 60 + hh(k, 1, sem) * 80, u = ((t * v * Math.sign(d || 1) + hh(k, 2, sem) * 400) % 400 + 400) % 400 - 40, y = ri(y0 + hh(k, 3, sem) * (y1 - y0) + Math.sin(t * 4 + k) * 3);
  if (Math.abs(d) < 0.2) continue; const x = ri(u); R.pset(x, y, c); R.pset(x - Math.sign(d), y + (Math.sin(t * 9 + k) > 0 ? 1 : 0), mez(c, K, 0.3)); } };
'''

JUD = r'''
// ═══ EN-JUDAS ═══════════════════════════════════════════════════════════════════════════════════════════════════
// ── J1 · el patio de una casa de los primeros cristianos al atardecer (fondo local): entran los vecinos y llega el
// mensajero con la carta; el dueño le hace pasar ──
const CI1 = RAM('#2a2c5a', '#46407a', '#6e5690', '#a66a8e', '#d8867a', '#f0a878', '#f8c890');
const CAL1 = RAM('#5a3e34', '#7a5644', '#9a7258', '#ba9270', '#d4ae88', '#e8c8a0');
const j1F = () => {
  cieloT(0, 112, CI1, [60, 104, 130, 1.6]);
  // el sol que se pone tras los montes y dos capas de colinas con una aldea
  R.disco(60, 100, 9, H('#fff0c0')); R.disco(60, 100, 7, H('#ffe8a0'));
  for (let x = 0; x < 320; x++) { const y1 = ri(94 + Math.sin(x * 0.028) * 6 + Math.sin(x * 0.011 + 1) * 7), y2 = ri(108 + Math.sin(x * 0.04 + 2) * 5 + Math.sin(x * 0.017) * 4);
    for (let y = y1; y < 150; y++) R.pset(x, y, y < y2 ? rampa(RAM('#4a3c66', '#5a4a78', '#6e5a86'), 1 + (y - y1) / 12 + (hh(x >> 2, y >> 2, 4) - 0.5) * 0.6, x, y) : rampa(RAM('#3a3048', '#4a3c52', '#5a4a5a', '#6a5a62'), 1.2 + (hh(x >> 1, y >> 1, 5) - 0.5) * 1.2, x, y)); }
  for (let k = 0; k < 9; k++) { const x = 18 + k * 10 + ri(hh(k, 1, 6) * 4), y = ri(100 + Math.sin(x * 0.04 + 2) * 5) + 4; R.rect(x, y, x + 6, y + 5, H('#8a6a6a')); R.rect(x, y, x + 6, y, H('#c09888')); if (k % 3 === 0) R.pset(x + 2, y + 2, H('#ffc860')); }
  // el patio de tierra batida, con piedras y huellas
  tierra(0, 140, 319, 179, RAM('#4a3428', '#6a4a36', '#8a6448', '#a8805c', '#c49c74'), 7, (x, y) => -0.4 + (y - 140) / 80 + (x < 140 ? (140 - x) / 300 : 0));
  // la higuera (tronco y copa de tres tonos)
  R.rect(40, 96, 47, 146, K); for (let y = 97; y < 146; y++) for (let x = 41; x < 47; x++) R.pset(x, y, rampa(RAM('#3a2418', '#5a3a26', '#7a5434'), 1 + (x - 41) * -0.25 + 1.3 + (hh(x, y >> 2, 8) - 0.5), x, y));
  R.linea(46, 110, 60, 96, H('#4a2e1e')); R.linea(41, 116, 30, 100, H('#4a2e1e'));
  for (let k = 0; k < 40; k++) { const a = hh(k, 1, 9) * 6.283, r = hh(k, 2, 9) * 26, x = ri(44 + Math.cos(a) * r * 1.2), y = ri(82 + Math.sin(a) * r * 0.75), rr = 4 + ri(hh(k, 3, 9) * 4); R.disco(x, y + 1, rr, H('#1e3a22')); }
  for (let k = 0; k < 40; k++) { const a = hh(k, 1, 9) * 6.283, r = hh(k, 2, 9) * 26, x = ri(44 + Math.cos(a) * r * 1.2), y = ri(82 + Math.sin(a) * r * 0.75), rr = 3 + ri(hh(k, 3, 9) * 3); R.disco(x - 1, y - 1, rr, H('#3a6032')); R.disco(x - 2, y - 2, Math.max(1, rr - 2), H('#5a8a42')); }
  for (let k = 0; k < 10; k++) { const x = ri(24 + hh(k, 4, 9) * 44), y = ri(70 + hh(k, 5, 9) * 26); R.pset(x, y, H('#6a2a4a')); R.pset(x + 1, y, H('#8a3a5a')); }
  // el pozo de piedra con su cubo y la cuerda
  for (let y = 130; y <= 150; y++) for (let x = 92; x <= 126; x++) { const bx = (x + (Math.floor((y - 130) / 5) % 2) * 4) % 8, j = (y - 130) % 5 === 0 || bx === 0; R.pset(x, y, x === 92 || x === 126 ? K : rampa(CAL1, 2.6 - (x - 92) / 18 - (j ? 1.2 : 0) + (hh(x, y, 10) - 0.5) * 0.6, x, y)); }
  R.rect(92, 128, 126, 130, K); R.rect(93, 128, 125, 129, CAL1[5]); R.rect(97, 108, 99, 128, H('#4a2e1e')); R.rect(119, 108, 121, 128, H('#4a2e1e')); R.rect(95, 106, 123, 108, H('#5a3a22')); R.linea(110, 108, 110, 118, H('#c8a860'));
  R.rect(106, 118, 114, 124, K); R.rect(107, 119, 113, 123, H('#7a5232')); R.rect(107, 119, 113, 119, H('#9a7a52'));
  // la casa: muro enlucido con la luz de poniente, pretil de la azotea, la puerta, la ventana con reja y la escalera
  enluc(150, 56, 319, 146, CAL1, 11, (x, y) => 0.6 - (x - 150) / 200 - (y - 56) / 220);
  R.rect(148, 50, 319, 56, K); R.rect(149, 51, 319, 53, CAL1[5]); R.rect(149, 54, 319, 55, CAL1[2]);
  for (let x = 156; x < 320; x += 14) { R.rect(x, 57, x + 3, 60, K); R.rect(x + 1, 57, x + 2, 59, H('#6a4a2e')); }
  R.rect(198, 102, 226, 146, K); for (let y = 104; y < 146; y++) for (let x = 200; x < 225; x++) R.pset(x, y, rampa(RAM('#3a1e10', '#6a3418', '#a85a28', '#e09a48', '#f8c870'), 0.8 + (y - 104) / 14 + (hh(x >> 1, y >> 2, 12) - 0.5) * 0.6, x, y));
  R.rect(196, 98, 228, 102, K); R.rect(197, 99, 227, 101, H('#7a5232')); R.rect(196, 102, 198, 146, H('#5a3a22')); R.rect(226, 102, 228, 146, H('#5a3a22'));
  // el pez rayado sobre el dintel (el signo de los cristianos, sin letras)
  { const fx = 206, fy = 93; for (let i = 0; i <= 10; i++) { const d = ri(Math.sin(i / 10 * Math.PI) * 3); R.pset(fx + i, fy - d, H('#4a2e1e')); R.pset(fx + i, fy + d, H('#4a2e1e')); } R.linea(fx + 10, fy, fx + 14, fy - 3, H('#4a2e1e')); R.linea(fx + 10, fy, fx + 14, fy + 3, H('#4a2e1e')); R.pset(fx + 3, fy - 1, H('#4a2e1e')); }
  R.rect(250, 78, 270, 98, K); R.rect(252, 80, 268, 96, H('#e8a050')); for (const x of [256, 260, 264]) R.rect(x, 80, x, 96, H('#5a3a22')); R.rect(252, 88, 268, 88, H('#5a3a22')); R.rect(248, 98, 272, 100, CAL1[5]);
  for (let k = 0; k < 9; k++) { const x0 = 150 - 2 - k * 0, y0 = 146 - k * 10; R.rect(128 + k * 2, y0 - 10, 150, y0, K); R.rect(129 + k * 2, y0 - 9, 149, y0 - 8, CAL1[5]); R.rect(129 + k * 2, y0 - 7, 149, y0 - 1, rampa(CAL1, 2, 0, 0)); }
  R.rect(126, 56, 128, 146, K);
  // en la azotea: tinajas y un toldo de palmas
  for (const [x, a] of [[196, 12], [212, 10], [226, 13]]) cantaro(x, 50, a);
  // el horno de barro (tabun) junto al muro, la leña y una cesta de higos
  for (let j = 0; j <= 18; j++) { const r = ri(Math.sqrt(Math.max(0, 1 - ((18 - j) / 18) ** 2)) * 13); for (let i = -r; i <= r; i++) R.pset(292 + i, 146 - j, Math.abs(i) === r ? K : rampa(RAM('#6a3a22', '#8a5232', '#a86a42', '#c88a5a'), 2 - i / 8 + (hh(i, j, 13) - 0.5), 292 + i, 146 - j)); }
  R.rect(288, 136, 296, 146, K); R.rect(289, 137, 295, 146, H('#2a1408')); R.rect(289, 143, 295, 146, H('#e86a20'));
  for (let k = 0; k < 6; k++) R.rect(262 + k * 2, 140 - k, 276, 141 - k, k % 2 ? H('#6a4428') : H('#8a5a34'));
  R.disco(244, 150, 6, K); R.disco(244, 150, 5, H('#a8843a')); for (let k = 0; k < 6; k++) R.pset(240 + ri(hh(k, 1, 14) * 8), 146 + ri(hh(k, 2, 14) * 3), H('#5a2a4a'));
  // el carro de mano con sus tinajas, la paja y el abrevadero
  { const x = 22, y = 172; R.rect(x, y - 10, x + 46, y - 4, K); madera(x + 1, y - 9, x + 45, y - 5, RAM('#3a2214', '#5a3a22', '#7a5232', '#9a6a42'), 17, 2); R.linea(x + 46, y - 7, x + 66, y - 14, K); R.linea(x + 46, y - 6, x + 66, y - 13, H('#7a5232'));
    for (const [cx, a] of [[x + 10, 14], [x + 22, 12], [x + 34, 15]]) cantaro(cx, y - 10, a); R.disco(x + 12, y - 2, 6, K); R.disco(x + 12, y - 2, 5, H('#6a4428')); R.disco(x + 12, y - 2, 1, K); for (let a = 0; a < 6; a++) R.linea(x + 12, y - 2, ri(x + 12 + Math.cos(a) * 4), ri(y - 2 + Math.sin(a) * 4), H('#4a2e1a')); }
  for (let k = 0; k < 40; k++) { const x = 80 + ri(hh(k, 1, 15) * 40), y = 166 + ri(hh(k, 2, 15) * 12); R.linea(x, y, x + 3, y - 1 - (k % 2), k % 3 ? H('#d8b860') : H('#b8963e')); }
  R.rect(126, 162, 170, 174, K); R.rect(127, 163, 169, 173, H('#8a7a62')); R.rect(129, 164, 167, 167, H('#4a6a8a')); R.rect(129, 164, 167, 164, H('#8ab0d0'));
  for (let y = 146; y < 178; y++) for (let x = 20; x < 76; x++) { const d = ((x - 48) / 34) ** 2 + ((y - 158) / 10) ** 2; if (d < 1 && (1 - d) * 0.6 > di(x, y)) R.pset(x, y, mez(R.pget(x, y), H('#2a1a14'), 0.3)); }
  // la sombra de la casa sobre el patio
  for (let y = 146; y < 158; y++) for (let x = 140; x < 320; x++) if ((158 - y) / 12 > di(x, y) + 0.15) R.pset(x, y, mez(R.pget(x, y), H('#2a1a20'), 0.35));
};
const j1 = (t) => {
  capa('j1', j1F);
  nubes(t, [0, 16, 274, 46], [H('#f0b8a0'), H('#c88a96'), H('#8a6a8a')], [[20, 30, 46, 2.2], [190, 36, 34, 1.4]]);
  nubes(t, [0, 46, 319, 80], [H('#f8c8a0'), H('#d89a92'), H('#9a7090')], [[100, 62, 56, 3.4], [290, 70, 40, 4.1]]);
  for (let k = 0; k < 3; k++) pajaro(ri((k * 110 + t * 14) % 360 - 20), ri(58 + k * 7 + Math.sin(t * 2 + k) * 3), t, H('#2a2040'), k);
  // el humo del horno y la ropa tendida en la azotea, que se mece
  for (let k = 0; k < 9; k++) { const u = (t * 0.4 + k / 9) % 1; R.disco(ri(292 + Math.sin(t + k) * 2 + u * 10), ri(124 - u * 50), 1 + ri(u * 3), mez(H('#8a7a8a'), CI1[4], u)); }
  R.linea(234, 40, 272, 42, H('#4a3424')); for (const [x, c] of [[240, H('#e8e0c8')], [254, H('#a83a2a')], [264, H('#5a7aa8')]]) { const s = ri(Math.sin(t * 2.2 + x) * 2); R.rect(x, 41, x + 6, 48, K); R.rect(x + 1, 42, x + 5 + s, 47 + (s > 0 ? 1 : 0), c); }
  // la luz de la puerta y de la ventana, que tiembla
  R.halo(212, 128, 20 + Math.sin(t * 9) * 1.5, [H('#7a4a2a'), H('#a86a3a')], 0.35); R.halo(260, 88, 12, [H('#a86a3a'), H('#d89a5a')], 0.3);
  gallina(150, 164, t, -1, 0); gallina(72, 170, t, 1, 2);
  // los vecinos entran (la mujer y el niño), el mensajero llega con la carta y el dueño le hace pasar
  const pasa = (def, x0, a, b, ent, o = {}) => { const u = ease(tramo(t, a, b)), x = ri(lerp(x0, 203, u)), e = tramo(t, ent, ent + 0.6);
    if (e >= 1) return; if (e > 0) R.recorte([198, 0, 226, 179]); R.actor(def, x, ri(148 - e * 2), t, { dir: 1, anda: (u > 0 && u < 1) || e > 0, sonrisa: true, ...o }); R.recorte(null); if (e > 0) tiñe(198, 104, 226, 147, H('#3a1e10'), e * 0.9); };
  pasa(EN.cristianaEN, -24, @J(0.1), @J(2.4), @J(2.5));
  pasa(EN.ninoEN, -48, @J(0.3), @J(2.9), @J(3.0));
  { const u = ease(tramo(t, @J(1.2), @J(4.0))), x = ri(lerp(-30, 170, u)), r = R.actor(EN.aldeanoEN, x, 150, t, { dir: 1, anda: u > 0 && u < 1, sostiene: true, sonrisa: t > @J(3.9) });
    if (r && r.mano) T.d_rollo(R, r.mano[0], r.mano[1], { mini: true, t }); }
  R.actor(EN.cristianoEN, 232, 148, t, { dir: -1, dedo: t > @J(3.6), sonrisa: t > @J(1.0), habla: t > @J(3.7) && parp(t, 15) });
};

// ── J2 · la mesa (fondo local): el rollo grande de Enoc y, al lado, la carta corta de Judas, que llega deslizándose; en
// «copies a line» un renglón del rollo se enciende y su luz viaja a la carta, donde la mano lo copia palabra a palabra ──
const MAD2 = RAM('#2a160c', '#4a2a16', '#6a3e20', '#8a5630', '#a8703e', '#c48c52');
const j2F = () => {
  enluc(0, 0, 319, 44, RAM('#2a1c16', '#3e2a20', '#54382a', '#6a4a36'), 21, (x) => Math.max(0, 1 - Math.hypot(x - 40, 20) / 200) * 1.2 - 0.5, 1.4);
  R.rect(0, 44, 319, 46, K);
  madera(0, 47, 319, 179, MAD2, 22, 15, (x, y) => Math.max(0, 1 - Math.hypot(x - 40, y - 70) / 260) * 1.8 - 0.6);
  // la lámpara de barro (base; la llama va en la vida), el pan, la sal, las monedas y el sello
  candil(30, 80);
  { const x = 278, y = 76; R.disco(x, y + 2, 15, K); R.disco(x, y + 1, 14, H('#8a5a2a')); R.disco(x - 2, y - 1, 11, H('#b07a3a')); R.disco(x - 4, y - 3, 6, H('#d09a52'));
    for (let k = -2; k <= 2; k++) R.linea(x - 8 + k * 4, y - 6, x - 4 + k * 4, y + 6, H('#6a3e1e')); R.rect(x - 12, y + 12, x + 12, y + 18, H('#2a160c')); }
  for (const [x, y] of [[60, 160], [68, 164], [64, 156]]) { R.disco(x, y, 3, K); R.disco(x, y, 2, H('#c8a040')); R.pset(x - 1, y - 1, H('#f0d070')); }
  R.disco(86, 166, 4, K); R.disco(86, 166, 3, H('#c8c0b0')); R.pset(86, 166, H('#8a2a2a'));
  // el tintero de barro y la tablilla de cálamos
  { const x = 300, y = 136; R.disco(x, y, 9, K); R.disco(x, y, 8, H('#5a3a2a')); R.disco(x - 2, y - 2, 5, H('#7a5240')); R.disco(x, y - 1, 3, K); R.disco(x, y - 1, 2, H('#140c0a')); }
  for (let k = 0; k < 3; k++) { R.linea(250 + k * 4, 172, 290 + k * 4, 152, K); R.linea(251 + k * 4, 172, 291 + k * 4, 152, H('#c8b070')); }
  // la sombra del borde de la mesa
  for (let y = 172; y < 180; y++) for (let x = 0; x < 320; x++) if ((y - 172) / 8 > di(x, y)) R.pset(x, y, mez(R.pget(x, y), K, 0.4));
};
const j2 = (t) => {
  capa('j2', j2F);
  R.halo(47, 72, 70 + Math.sin(t * 9) * 3, [H('#4a2a16'), H('#6a3e20'), H('#8a5630')], 0.35); llama(47, 76, t, 16);
  polilla(47, 62, t, 9);
  // el rollo grande de Enoc, abierto
  const r = T.d_rollo(R, 106, 156, { abierto: true, ancho: 44, alto: 26, escala: 2, t, semilla: 5 });
  // el renglón que se copia: se enciende en «copies a line»
  const en1 = tramo(t, @J(7.9), @J(8.4)), viaja = tramo(t, @J(8.3), @J(9.0)), ry = r && r.hoja ? ri(r.hoja[1] + (r.hoja[3] - r.hoja[1]) * 0.55) : 122;
  const rx0 = r && r.hoja ? r.hoja[0] + 6 : 62, rx1 = r && r.hoja ? r.hoja[2] - 6 : 150;
  if (en1 > 0) { for (let x = rx0; x <= rx1; x++) for (let j = -3; j <= 3; j++) { const a = (1 - Math.abs(j) / 4) * 0.55 * en1 * (0.8 + 0.2 * Math.sin(t * 8 + x * 0.3)); if (a > di(x, ry + j) * 0.7) R.pset(x, ry + j, mez(R.pget(x, ry + j), H('#ffe890'), a)); } }
  // la carta de Judas: llega deslizándose en «a very short letter»
  const lu = ease(tramo(t, @J(4.5), @J(5.4))), lx = ri(lerp(340, 190, lu));
  if (lu > 0) { R.rect(lx + 3, 107, lx + 53, 163, mez(MAD2[1], K, 0.3)); papiro(lx, 104, lx + 50, 160, 8, 23, { nuevo: tramo(t, @J(9.0), @J(10.3)) }); }
  // la luz del renglón viaja en arco hasta la carta
  if (viaja > 0 && viaja < 1) for (let k = 0; k < 14; k++) { const u = cl(viaja * 1.3 - k * 0.025, 0, 1), x = lerp((rx0 + rx1) / 2, lx + 25, u), y = lerp(ry, 152, u) - Math.sin(u * Math.PI) * 34; R.pset(ri(x), ri(y), k < 3 ? H('#fffbe0') : H('#ffd860')); R.pset(ri(x) + 1, ri(y), H('#ffe890')); }
  if (t > @J(9.0) && t < @J(10.6)) for (let k = 0; k < 6; k++) R.pset(lx + 6 + ri(hh(k, 1, 7) * 40), 150 + ri(Math.sin(t * 5 + k) * 2), H('#fff0a0'));
  // la mano que copia (el brazo canónico desde abajo a la derecha, con el cálamo)
  const m = tramo(t, @J(8.4), @J(8.9)) - tramo(t, @J(10.4), @J(10.9));
  if (m > 0) { const w = tramo(t, @J(9.0), @J(10.3)), px = ri(lx + 4 + w * 42), py = 151 + ri(Math.abs(Math.sin(t * 22)) * 1.5);
    const wx = ri(lerp(px + 30, px + 12, ease(m))), wy = ri(lerp(200, py + 6, ease(m)));
    T.brazo(R, 268, 214, wx, wy, '#8a6a4a', -1, { codo: [262, 194] });
    R.linea(wx - 3, wy - 6, px, py, K); R.linea(wx - 2, wy - 7, px + 1, py - 1, H('#d8c088')); }
  T.motas(R, t, 10, 120, 40, 110, 10, H('#ffe0a0'));
};

// ── J3 · los montes de noche: un pastor con sus ovejas ve llegar ríos de lucecitas; en «ten thousands», «10000» ──
const CI3 = RAM('#06081a', '#0c1028', '#141a3a', '#1e264c', '#2a3460', '#3a4474');
const j3F = () => {
  cieloT(0, 118, CI3, [250, 110, 120, 0.8]); estrellasF(110, 90, 41, [H('#5a6aa0'), H('#c8d4ff')]);
  // la cordillera lejana, el monte de la izquierda y la aldea con sus luces
  for (let x = 0; x < 320; x++) { const y1 = ri(102 + Math.sin(x * 0.02 + 1) * 8 + Math.sin(x * 0.07) * 3), y2 = ri(112 + Math.sin(x * 0.012 + 3) * 10 - (x < 160 ? (160 - x) * 0.12 : 0));
    for (let y = y1; y < 180; y++) R.pset(x, y, y < y2 ? rampa(RAM('#141830', '#1c2240', '#262c4e'), 1 + (hh(x >> 2, y >> 2, 42) - 0.5) * 0.8, x, y) : rampa(RAM('#0e1422', '#141c2c', '#1c2636', '#263242'), 1.4 + (hh(x >> 1, y >> 1, 43) - 0.5) * 1.1 - (y - y2) / 60, x, y)); }
  for (let k = 0; k < 14; k++) { const x = 200 + ri(hh(k, 1, 44) * 96), y = 126 + ri(hh(k, 2, 44) * 14); R.rect(x - 1, y - 1, x + 7, y + 6, K); R.rect(x, y, x + 6, y + 5, H('#4a4658')); R.rect(x, y, x + 6, y, H('#6a6678')); R.rect(x + 7, y + 1, x + 7, y + 5, H('#2a2a38')); if (hh(k, 3, 44) > 0.4) { R.pset(x + 2, y + 2, H('#ffc860')); R.pset(x + 2, y + 3, H('#e89a40')); } }
  R.linea(196, 150, 300, 132, H('#2a2a38'));
  // el cerro de delante, con hierba, matas y piedras
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const yb = 150 + ri(Math.sin(x * 0.03) * 4 + (x > 200 ? (x - 200) * 0.05 : 0)); if (y < yb) continue;
    R.pset(x, y, rampa(RAM('#0e1a18', '#16261e', '#1e3424', '#2a442c'), 1.6 + (hh(x >> 1, y, 45) - 0.5) * 1.2 - (y - 150) / 40, x, y)); if (y === yb && hh(x, 1, 45) > 0.6) R.pset(x, y - 1, H('#2a442c')); }
  for (const [x, y, r] of [[18, 172, 7], [284, 168, 9], [304, 176, 6], [226, 176, 5]]) { R.disco(x, y + 1, r + 1, K); R.disco(x, y, r, H('#3a4250')); R.disco(x - 2, y - 2, ri(r / 2), H('#5a6474')); }
  for (let k = 0; k < 20; k++) { const x = ri(hh(k, 4, 46) * 316), y = 158 + ri(hh(k, 5, 46) * 20); R.linea(x, y, x - 1, y - 3, H('#2e4a32')); R.linea(x + 1, y, x + 2, y - 3, H('#3a5a3a')); }
};
const j3 = (t) => {
  capa('j3', j3F);
  titilan(t, 110, 26, 47, H('#ffffff'));
  // los ríos de lucecitas que bajan del cielo hacia los montes (los santos a millares): cada vez más
  const u = tramo(t, @J(10.95), @J(13.9)), n = ri(60 + u * 520);
  for (let k = 0; k < n; k++) { const fila = k % 5, a = hh(k, 1, 48), v = (t * (0.05 + a * 0.04) + hh(k, 2, 48)) % 1, x = ri(320 - v * 250 - fila * 18 + Math.sin(v * 6 + fila) * 10), y = ri(26 + fila * 14 + v * 60 + hh(k, 3, 48) * 10);
    if ((x > 274 && y < 48) || (y < 24 && x < 176) || y > 112) continue; const b = Math.sin(t * 6 + k) > 0.3;
    R.pset(x, y, b ? H('#fffbe0') : H('#e8d890')); if (k % 7 === 0) { R.pset(x - 1, y, H('#a89860')); R.pset(x + 1, y, H('#a89860')); } }
  if (u > 0) R.halo(250, 70, 60 * u, [H('#1e264c'), H('#2a3460'), H('#3a4474')], 0.4 * u);
  // la hoguera del pastor con su humo
  { const x = 168, y = 168; R.rect(x - 7, y, x + 7, y + 2, K); R.linea(x - 6, y + 1, x + 6, y - 1, H('#5a3a22')); R.linea(x - 6, y - 1, x + 6, y + 1, H('#4a2e1a')); llama(x, y - 1, t, 18); llama(x + 3, y, t + 0.4, 6);
    for (let k = 0; k < 7; k++) { const v = (t * 0.5 + k / 7) % 1; R.pset(ri(x + Math.sin(t * 2 + k) * 3 + v * 6), ri(y - 8 - v * 40), mez(H('#5a5a6a'), CI3[3], v)); } }
  // las ovejas levantan la cabeza al ver la luz
  const ve = t > @J(11.4); oveja(40, 170, t, 1, ve ? 1 : 0, 1); oveja(108, 174, t, -1, ve && t > @J(11.7) ? 1 : 0, 2); oveja(214, 172, t, 1, ve ? 1 : 0, 3); oveja(130, 162, t, 1, t > @J(12.0) ? 1 : 0, 4);
  // el pastor se pone en pie, se sorprende y señala
  R.actor(EN.aldeanoEN, 76, 164, t, { dir: 1, sorpresa: t > @J(11.4) && t < @J(13.0), dedo: t > @J(12.4), sonrisa: t > @J(13.0), anda: t > @J(10.95) && t < @J(11.3) });
  if (t > @J(10.95) && t < @J(13.3)) { const s = ri(Math.sin(t * 3) * 2); R.linea(70, 166, 70 + s, 136, H('#7a5a3a')); }
  cifra('10000', 112, 44, t, @J(12.45), { tam: 16 });
};

// ── J4 · dentro de la casa, de noche (fondo local): uno lee la carta en voz alta y los demás, sentados en la estera,
// escuchan y asienten en «nodding»; el gato cruza y la cortina se mece ──
const PAR4 = RAM('#3a2418', '#54362a', '#6e4a36', '#8a6246', '#a67a58', '#c0946c');
const j4F = () => {
  enluc(0, 0, 319, 140, PAR4, 51, (x, y) => Math.max(0, 1 - Math.hypot(x - 160, y - 110) / 190) * 2.4 - 1.0 - (y < 30 ? (30 - y) / 40 : 0));
  // el zócalo de ocre con su cenefa
  for (let y = 112; y < 140; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y === 112 || y === 116 ? H('#3a1a10') : y < 116 ? H('#a85a2a') : rampa(RAM('#5a2a16', '#7a3e1e', '#9a5226', '#b86a32'), 1.6 + Math.max(0, 1 - Math.hypot(x - 160, y - 110) / 190) * 1.6 + (hh(x >> 2, y >> 2, 52) - 0.5) * 0.6, x, y));
  for (let x = 4; x < 320; x += 10) { R.pset(x, 114, H('#e8c070')); R.pset(x + 1, 113, H('#e8c070')); R.pset(x + 1, 115, H('#e8c070')); R.pset(x + 2, 114, H('#e8c070')); }
  // el suelo de tierra y la estera grande
  tierra(0, 140, 319, 179, RAM('#2a1a12', '#3e281c', '#543a28', '#6a4c34'), 53, (x, y) => Math.max(0, 1 - Math.hypot(x - 160, y - 150) / 170) * 1.6 - 0.4);
  estera(34, 152, 286, 176, H('#a8844a'), H('#7a5a32'), H('#c8a460'));
  // la puerta de la izquierda (oscura), la hornacina con su candil y la balda con cuencos y jarras
  R.rect(12, 60, 48, 140, K); for (let y = 62; y < 140; y++) for (let x = 14; x < 47; x++) R.pset(x, y, rampa(RAM('#0a0608', '#140c0e', '#20141a'), 0.8 + (hh(x >> 2, y >> 2, 54) - 0.5), x, y)); R.rect(10, 56, 50, 60, H('#5a3a22')); R.rect(10, 56, 50, 56, H('#7a5232'));
  R.rect(64, 56, 88, 82, K); for (let y = 58; y < 81; y++) for (let x = 66; x < 87; x++) R.pset(x, y, rampa(PAR4, 0.6 + (y - 58) / 18, x, y)); R.rect(62, 82, 90, 84, PAR4[5]);
  R.rect(98, 78, 152, 80, K); R.rect(98, 78, 152, 78, H('#8a6240')); R.linea(100, 81, 104, 86, H('#4a2e1e')); R.linea(150, 81, 146, 86, H('#4a2e1e'));
  for (const [x, a] of [[104, 10], [116, 14], [130, 9], [142, 12]]) cantaro(x, 77, a, x === 116 ? RAM('#3a2a1e', '#5a4632', '#7a6448', '#9a8460') : undefined);
  // la ventana con el anochecer y las colinas (lo de fuera, dentro del hueco)
  R.rect(224, 50, 262, 90, K); for (let y = 52; y < 89; y++) for (let x = 226; x < 261; x++) R.pset(x, y, y < 78 ? rampa(RAM('#1e2050', '#3a3a7a', '#7a5a90', '#c8807a'), (y - 52) / 9, x, y) : rampa(RAM('#1a1424', '#2a1e30', '#3a2a3a'), 1 + hh(x >> 2, y, 55), x, y));
  for (let x = 226; x < 261; x++) { const y = ri(78 - Math.sin(x * 0.2) * 3); R.pset(x, y, H('#2a1e30')); } R.pset(232, 58, H('#ffffff')); R.pset(250, 62, H('#c8d0ff'));
  R.rect(242, 52, 243, 88, H('#4a2e1e')); R.rect(226, 70, 260, 71, H('#4a2e1e')); R.rect(220, 90, 266, 93, PAR4[5]);
  // el manto colgado de un clavo y la tinaja del agua
  R.rect(284, 62, 286, 64, K); R.poligono([[276, 66], [296, 66], [300, 108], [272, 108]], K); R.poligono([[277, 67], [295, 67], [298, 107], [274, 107]], H('#5a6a8a')); for (let k = 0; k < 4; k++) R.linea(280 + k * 5, 68, 278 + k * 6, 106, H('#3a4a6a'));
  cantaro(300, 150, 30);
  // la luz cálida del centro (las lámparas)
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot(x - 160, y - 120) / 200; if (d > 0.75 && d - 0.75 > di(x, y) * 0.5) R.pset(x, y, mez(R.pget(x, y), H('#0e0808'), 0.35)); }
};
const j4Mesa = (t) => {
  // la mesa baja con el pan, los cuencos, la jarra y el pez en su plato (va delante del que lee)
  R.rect(116, 150, 204, 156, K); R.rect(117, 151, 203, 152, H('#a8703e')); R.rect(117, 153, 203, 155, H('#7a4a26')); for (const x of [120, 198]) { R.rect(x, 156, x + 3, 164, K); R.rect(x + 1, 156, x + 2, 163, H('#6a3e20')); }
  R.disco(132, 148, 5, K); R.disco(132, 148, 4, H('#b07a3a')); R.disco(131, 147, 2, H('#d8a058'));
  R.rect(148, 144, 158, 150, K); R.rect(149, 145, 157, 149, H('#d8d0c0')); for (let i = 0; i < 7; i++) R.pset(150 + i, 147 - (i === 0 || i === 6 ? 0 : 1), H('#8a9aa8')); R.pset(156, 146, K);
  cantaro(176, 150, 12); R.rect(186, 146, 194, 150, K); R.rect(187, 147, 193, 149, H('#a8643a'));
};
const j4 = (t) => {
  capa('j4', j4F);
  // la percha de clavijas con manojos de hierbas, ajos y una cesta (se mecen poco)
  R.rect(176, 24, 268, 26, K); R.rect(176, 24, 268, 24, H('#8a6240'));
  for (const [x, c, k] of [[184, H('#5a7a3a'), 0], [200, H('#e8e0c8'), 1], [216, H('#7a8a4a'), 2], [236, H('#a85a2a'), 3], [254, H('#c8a050'), 4]]) { const s = ri(Math.sin(t * 1.2 + k) * 1); R.pset(x, 27, K); R.linea(x, 27, x + s, 31, H('#4a2e1e'));
    if (k === 4) { R.rect(x - 6 + s, 31, x + 6 + s, 40, K); for (let y = 32; y < 40; y++) for (let i = -5; i <= 5; i++) R.pset(x + i + s, y, (i + y) % 3 ? H('#a8843e') : H('#7a5a2a')); }
    else if (k === 1) for (const [dx, dy] of [[0, 34], [-3, 37], [3, 37], [0, 40]]) { R.disco(x + dx + s, dy, 2, K); R.disco(x + dx + s, dy, 1, c); }
    else for (let i = -3; i <= 3; i++) { R.linea(x + s, 31, x + s + i, 44 + (i % 2), K); R.linea(x + s, 32, x + s + i, 43 + (i % 2), c); } }
  llama(76, 74, t, 22); llama(160, 136, t + 1.3, 0);
  R.halo(160, 120, 40 + Math.sin(t * 7) * 2, [H('#3a2418'), H('#54362a')], 0.25);
  polilla(76, 64, t, 8);
  // la lámpara colgada del techo, que se mece en su cadena
  { const s = Math.sin(t * 1.3) * 3, x = ri(186 + s); R.linea(186, 0, x, 30, H('#2a1a10')); R.rect(x - 6, 30, x + 6, 34, K); R.rect(x - 5, 31, x + 5, 33, H('#8a5a2a')); llama(x + 5, 30, t + 0.7, 14); }
  // la cortina de la puerta, que se mece con la corriente
  for (let y = 60; y < 140; y++) { const s = ri(Math.sin(t * 1.8 + y * 0.05) * 3 * (y - 60) / 80); for (let x = 14; x < 32 + s; x++) R.pset(x, y, x === 31 + s ? K : ((x + (y >> 3)) % 6 === 0 ? H('#6a3a2a') : H('#8a4a32'))); }
  // los que escuchan, sentados en la estera; asienten en «nodding» (y antes, de vez en cuando)
  const asiente = (k) => t > @J(18.9) ? (Math.sin(t * 7 + k) > 0 ? 1 : 0) : (Math.sin(t * 2 + k * 2) > 0.85 ? 1 : 0);
  sentado(EN.cristianaEN, 50, 160 + asiente(0), t, { dir: 1, sonrisa: t > @J(18.9), ropa: H('#6a7a9a') });
  sentado(EN.aldeanoEN, 80, 160 + asiente(1), t, { dir: 1, sonrisa: t > @J(19.2), ropa: H('#8a6a4a') });
  sentado(EN.aldeanaEN, 226, 160 + asiente(2), t, { dir: -1, sonrisa: t > @J(19.0), ropa: H('#7a4a5a') });
  sentado(EN.ninoEN, 252, 160 + asiente(3), t, { dir: -1, sorpresa: t > @J(16.6) && t < @J(17.6), sonrisa: t > @J(18.9), ropa: H('#9a8a5a') });
  // el que lee: de pie tras la mesa, con la carta; mira a unos y a otros
  { const d = Math.sin(t * 0.9) > 0 ? -1 : 1, r = R.actor(EN.cristianoEN, 152, 154, t, { dir: d, sostiene: true, habla: t > @J(15.6) && t < @J(19.3) && parp(t, 15), sonrisa: t > @J(19.3) });
    if (r && r.mano) { const [mx, my] = r.mano; R.rect(mx - 4, my - 9, mx + 4, my + 1, K); R.rect(mx - 3, my - 8, mx + 3, my, H('#e0c896')); for (let j = 0; j < 4; j++) R.linea(mx - 2, my - 6 + j * 2, mx + 2, my - 6 + j * 2, H('#6a4a2a')); } }
  j4Mesa(t);
  // el gato cruza por delante y se sienta
  T.gato(R, 292, 177, t, { dir: -1 });
};

// ── J5 · el armario de los rollos (fondo local): una mano pone el rollo de Enoc entre los de los profetas (encaja en
// «Enoch»); en «prophet» su etiqueta de oro brilla y se encienden en ola las de los demás; en «so much so» dos
// palmaditas y la mano se va. Vida: el ratón sale de la cesta y cruza, la polilla del rayo de sol, la araña baja ──
const j5F = () => {
  enluc(0, 0, 319, 179, RAM('#4a3a2e', '#6a5442', '#8a7058', '#a88c6e', '#c4a884'), 61, (x, y) => (1 - Math.hypot(x - 40, y - 20) / 380) * 1.4 - 0.4);
  tierra(0, 168, 319, 179, RAM('#3a2a1e', '#54402c', '#6a523a'), 62);
  const M5 = RAM('#2a160c', '#44260f', '#5e3818', '#7a4c22', '#966230');
  // las puertas abiertas en perspectiva, con sus cuarterones y bisagras de hierro
  for (const [a, b, s] of [[36, 68, 1], [252, 276, -1]]) { R.poligono(s > 0 ? [[a, 34], [b, 26], [b, 168], [a, 160]] : [[a, 26], [b, 34], [b, 160], [a, 168]], K);
    for (let x = a + 1; x < b; x++) { const u = (x - a) / (b - a), yt = ri(s > 0 ? 34 - u * 8 : 26 + u * 8) + 1, yb = ri(s > 0 ? 160 + u * 8 : 168 - u * 8) - 1; for (let y = yt; y <= yb; y++) R.pset(x, y, rampa(M5, (s > 0 ? 1.4 : 2.4) + (hh(x, y >> 3, 63) - 0.5) * 0.6 + ((y - yt) % 44 < 2 ? -1 : 0), x, y)); }
    for (const yy of [50, 140]) { R.rect(s > 0 ? b - 2 : a, yy, s > 0 ? b : a + 2, yy + 5, H('#3a3a40')); R.pset(s > 0 ? b - 1 : a + 1, yy + 2, H('#8a8a90')); } }
  // el armario: marco, tres baldas y el fondo en sombra
  R.rect(68, 22, 252, 168, K); for (let y = 23; y < 168; y++) for (let x = 69; x < 252; x++) R.pset(x, y, rampa(M5, 2.4 + (hh(x >> 1, y >> 3, 64) - 0.5) * 0.5 + Math.sin(y * 0.4 + x * 0.02) * 0.2, x, y));
  for (const [y0, y1] of [[30, 62], [70, 102], [110, 142]]) { for (let y = y0; y <= y1; y++) for (let x = 76; x <= 244; x++) R.pset(x, y, rampa(RAM('#140a06', '#24140c', '#341e12'), 0.6 + (y - y0) / 20, x, y)); R.rect(74, y1 + 1, 246, y1 + 4, M5[4]); R.rect(74, y1 + 5, 246, y1 + 6, K); }
  R.rect(74, 146, 246, 162, M5[3]); R.rect(156, 148, 164, 160, K); R.disco(160, 154, 2, H('#c8a040'));
  // los rollos de las baldas (vistos por la punta), con sus etiquetas de color
  const RC = [RAM('#8a6a3a', '#c8a868', '#e8d0a0'), RAM('#7a5a32', '#b8985a', '#dcc08a'), RAM('#9a7a4a', '#d8b878', '#f0dcb0')], ETI = [H('#a83a2a'), H('#3a6a9a'), H('#4a8a3a'), H('#c89a2a'), H('#7a3a7a')];
  for (const [y, n, sem] of [[50, 11, 1], [90, 10, 2], [130, 11, 3]]) for (let k = 0; k < n; k++) { const x = 86 + k * 15 + ri(hh(k, 1, sem) * 3); if (sem === 3 && (k === 9)) continue; rolloPunta(x, y - ri(hh(k, 2, sem) * 2), 6, RC[k % 3], hh(k, 3, sem) > 0.35 ? ETI[(k + sem) % 5] : null); if (hh(k, 4, sem) > 0.6) rolloPunta(x + 4, y - 12, 4, RC[(k + 1) % 3], null); }
  // la cesta de rollos del suelo y una lámpara apagada
  for (let y = 150; y < 176; y++) for (let x = 278; x < 312; x++) R.pset(x, y, x === 278 || x === 311 || y === 175 ? K : ((x + y) % 3 === 0 ? H('#6a4a22') : (y % 4 === 0 ? H('#8a6a32') : H('#a8843e'))));
  for (let k = 0; k < 4; k++) rolloPunta(284 + k * 7, 148 - (k % 2) * 3, 4, RC[k % 3], null);
};
const j5 = (t) => {
  capa('j5', j5F);
  // el rayo de sol con sus motas y una polilla que revolotea en él
  columna(30, 18, 0, 179, 0.25, t);
  T.motas(R, t, 10, 70, 10, 170, 14, H('#ffe8b0'));
  { const mx = ri(25 + Math.sin(t * 1.7) * 8 + Math.sin(t * 4.1) * 2), my = ri(96 + Math.sin(t * 2.3) * 22), al = Math.floor(t * 14) % 2;
    R.pset(mx, my, H('#6a5a4a')); R.pset(mx + 1, my, H('#6a5a4a')); R.pset(mx - 1, my - al, H('#d8c8a8')); R.pset(mx + 2, my - al, H('#d8c8a8')); R.pset(mx - 1, my + 1 - al, H('#b8a888')); R.pset(mx + 2, my + 1 - al, H('#b8a888')); }
  // la araña del rincón (fuera de la barra del año): en «so much so» baja a curiosear y vuelve a subir
  { const baja = tramo(t, @J(22.3), @J(22.9)) - tramo(t, @J(23.2), @J(23.7)), y = ri(14 + (Math.sin(t * 0.8) + 1) * 3 + baja * 30); R.linea(12, 0, 12, y, H('#8a8a8a')); R.disco(12, y + 1, 1, K); R.pset(11, y + 2, K); R.pset(13, y + 2, K); R.pset(10, y + 1 + (Math.floor(t * 8) % 2), K); R.pset(14, y + 1 + (Math.floor(t * 8) % 2), K); }
  // el ratón de la cesta: asoma, salta al suelo, corre, se para a husmear cuando brilla el rollo y se va por la izquierda
  { const sale = tramo(t, @J(20.05), @J(20.35)), corre1 = tramo(t, @J(20.45), @J(21.0)), corre2 = tramo(t, @J(21.75), @J(22.7));
    if (sale < 1) { const y = ri(151 - sale * 3); R.recorte([0, 0, 319, 150]); raton(296, y + 3, t, -1); R.recorte(null); }
    else if (corre2 < 1) { const x = corre1 < 1 ? ri(lerp(290, 196, corre1)) : ri(lerp(196, -12, corre2)), salto = corre1 < 0.25 ? ri(Math.sin(corre1 / 0.25 * Math.PI) * 6) : 0, y = corre1 < 0.25 ? ri(lerp(152, 177, corre1 / 0.25)) - salto : 177;
      const husmea = corre1 >= 1 && corre2 <= 0; raton(x, y - (husmea && Math.sin(t * 18) > 0 ? 1 : 0) - (!husmea && Math.floor(t * 16) % 2 ? 1 : 0), t, -1);
      if (husmea && t > @J(21.3)) R.pset(x - 6, y - 4, Math.sin(t * 9) > 0 ? H('#ffffff') : H('#e8d8b0')); } }
  // el rollo de Enoc entra en su hueco con la mano (en «Enoch» queda dentro); en «real prophet» su etiqueta de oro brilla y
  // se encienden en ola las de los demás profetas; en «so much so» la mano le da dos palmaditas y se va
  const ent = ease(tramo(t, @J(20.2), @J(21.05))), suelta = t > @J(21.1), sale = ease(tramo(t, @J(23.05), @J(23.7)));
  const pal = pop(t, @J(22.6), 0.16) + pop(t, @J(22.9), 0.16), choca = (t > @J(21.05) && t < @J(21.2) ? 1 : 0) + (pal > 0.7 ? 1 : 0);
  const sx = ri(lerp(262, 221, ent)) - choca, sy = ri(lerp(178, 130, ent));
  const brilla = tramo(t, @J(21.75), @J(22.1));
  // la balda de los profetas se queda caldeada por la luz de oro, que entra en ola de izquierda a derecha
  { const ola = tramo(t, @J(21.8), @J(22.6)); if (ola > 0) { const xf = ri(76 + ola * 168); for (let y = 110; y <= 142; y++) for (let x = 76; x <= xf; x++) R.pset(x, y, mez(R.pget(x, y), H('#ffd070'), 0.16 * (1 - Math.abs(y - 128) / 26) + (xf - x < 6 && ola < 1 ? 0.12 : 0))); } }
  if (brilla > 0) { R.halo(221, 130, 30 * brilla, [H('#5e3818'), H('#8a6a2a'), H('#c8a040')], 0.45 * brilla);
    for (let k = 0; k < 11; k++) { if (k === 9) continue; const x = 86 + k * 15, w = tramo(t, @J(21.8) + k * 0.07, @J(22.0) + k * 0.07), f = w * (0.75 + 0.25 * (1 - tramo(t, @J(22.1) + k * 0.07, @J(22.6) + k * 0.07))); if (w > 0) R.halo(x + 8, 138, 6 + 3 * f, [H('#8a6a2a'), H('#e8c060')], 0.32 * f * (0.8 + 0.2 * Math.sin(t * 5 + k))); } }
  rolloPunta(sx, sy, 6, RAM('#a87a3a', '#e0c080', '#fff0c0'), H('#f0c840'), t, 7);
  if (brilla > 0) chispas(sx + 9, sy + 8, 10, 16, t, 8, H('#fff0a0'), 8);
  // el polvo que levanta al encajar y al palmearlo
  for (const a of [@J(21.05), @J(22.6), @J(22.9)]) { const u = tramo(t, a, a + 0.5); if (u > 0 && u < 1) for (let k = 0; k < 6; k++) { const ang = k / 6 * Math.PI * 2, r = 7 + u * 6; R.pset(ri(221 + Math.cos(ang) * r), ri(130 + Math.sin(ang) * r * 0.6 - u * 3), u < 0.5 ? H('#e8d8b8') : H('#b8a080')); } }
  if (sale < 1) { const hx = !suelta ? sx + 6 : ri(lerp(229 - pal * 4, 252, sale)), hy = !suelta ? sy + 6 : ri(lerp(136, 200, sale));
    T.brazo(R, 262, 214, hx + 10, hy + 8, '#6a7a9a', -1, { codo: [258, 192] }); }
};

// ── J6 · Cartago, en la terraza de Tertuliano (fondo local): el puerto circular, el mar y los barcos; Tertuliano
// escribe y en «Tertullian» alza el dedo; en un globo, Noé mete el libro en el arca y en «flood» sube el agua ──
const j6F = () => {
  cieloT(0, 72, RAM('#3a6ab8', '#4a7cc4', '#5a8ed0', '#78a6dc', '#9cc0e8', '#c4dcf0'), [260, 60, 90, 0.6]);
  // la costa lejana (el cabo) y el mar tramado con sus olas
  for (let x = 180; x < 320; x++) { const y = ri(66 - Math.max(0, Math.sin((x - 180) / 140 * Math.PI)) * 8); for (let yy = y; yy < 74; yy++) R.pset(x, yy, rampa(RAM('#6a7aa0', '#8a96b4', '#a4aec4'), 1 + (hh(x >> 2, yy, 71) - 0.5), x, yy)); }
  for (let y = 72; y < 122; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#164a7a', '#1e5a8a', '#2a6e9e', '#3a86b4', '#5aa2c8'), 3.4 - (y - 72) / 22 + (Math.sin(x * 0.3 + y * 1.7) > 0.8 ? 0.8 : 0) + (hh(x >> 3, y >> 1, 72) - 0.5) * 0.5, x, y));
  // la colina de Birsa con su templo a la izquierda
  for (let x = 0; x < 70; x++) { const y = ri(80 + (x / 70) ** 1.6 * 40); for (let yy = y; yy < 122; yy++) R.pset(x, yy, rampa(RAM('#5a6a3a', '#7a8448', '#9a9a5a', '#b8b070'), 2 - (yy - y) / 20 + (hh(x >> 1, yy >> 1, 73) - 0.5), x, yy)); }
  R.rect(12, 66, 44, 80, K); R.rect(13, 70, 43, 79, H('#e8dcc0')); for (let x = 15; x < 43; x += 5) R.rect(x, 71, x + 1, 79, H('#b8a888')); R.poligono([[10, 70], [28, 60], [46, 70]], K); R.poligono([[13, 69], [28, 62], [43, 69]], H('#f0e8d0'));
  // el puerto circular (el cothon): el muelle en anillo, los cobertizos de los barcos y la isla con la torre
  for (let y = 84; y < 116; y++) for (let x = 54; x < 166; x++) { const d = ((x - 110) / 52) ** 2 + ((y - 100) / 14) ** 2, d2 = ((x - 110) / 42) ** 2 + ((y - 100) / 10.5) ** 2;
    if (d < 1 && d2 >= 1) { const a = Math.atan2(y - 100, (x - 110) / 3.7); R.pset(x, y, Math.floor(a * 12) % 2 === 0 ? H('#5a4a3a') : rampa(RAM('#a8987a', '#c8b898', '#e0d4b8'), 1.5 + (y < 100 ? 0.6 : -0.2), x, y)); }
    else if (d2 < 1) R.pset(x, y, rampa(RAM('#1e5a8a', '#2a6e9e', '#3a86b4'), 1.4 + (Math.sin(x * 0.4 + y) > 0.85 ? 0.8 : 0), x, y)); }
  for (let y = 96; y < 104; y++) for (let x = 98; x < 122; x++) if (((x - 110) / 12) ** 2 + ((y - 100) / 4) ** 2 < 1) R.pset(x, y, y < 100 ? H('#e0d4b8') : H('#b8a888'));
  R.rect(106, 84, 113, 98, K); R.rect(107, 85, 112, 98, H('#f0e8d0')); R.rect(107, 85, 108, 98, H('#ffffff')); R.rect(105, 82, 114, 84, H('#a83a2a'));
  // los tejados de la ciudad bajo la terraza
  for (let k = 0; k < 26; k++) { const x = k * 13 - 4 + ri(hh(k, 1, 74) * 4), w = 10 + ri(hh(k, 2, 74) * 6), y = 112 + ri(hh(k, 3, 74) * 6); R.rect(x, y, x + w, 124, K); R.rect(x + 1, y + 4, x + w - 1, 124, hh(k, 4, 74) > 0.5 ? H('#ece4d0') : H('#d8ccb0')); R.rect(x + 1, y + 1, x + w - 1, y + 3, hh(k, 5, 74) > 0.4 ? H('#b85a3a') : H('#d8ccb0')); if (hh(k, 6, 74) > 0.5) R.rect(x + 3, y + 7, x + 4, y + 9, H('#3a2a2a')); }
  // el pretil de balaustres y el suelo de mosaico
  R.rect(0, 122, 319, 126, K); R.rect(0, 123, 319, 124, H('#f0e8d8')); R.rect(0, 138, 319, 141, K); R.rect(0, 139, 319, 139, H('#e0d4b8'));
  for (let x = 2; x < 320; x += 9) { for (let y = 127; y < 138; y++) { const w = y < 129 || y > 135 ? 3 : y < 132 ? 2 : 1; R.rect(x + 3 - w, y, x + 3 + w, y, H('#d8ccb0')); R.pset(x + 3 + w, y, H('#a89878')); } }
  for (let y = 141; y < 180; y++) for (let x = 0; x < 320; x++) { const b = (y - 141) < 4 || (y - 141) % 30 === 4; const ch = ((x >> 3) + ((y - 141) >> 3)) % 2;
    R.pset(x, y, b ? H('#8a3a2a') : rampa(ch ? RAM('#2a2a2a', '#3a3a3a', '#4a4a4a') : RAM('#c8bca0', '#e0d4b8', '#f0e8d8'), 1.2 + (hh(x, y, 75) - 0.5) * 0.7 + (x % 8 === 0 || (y - 141) % 8 === 0 ? -0.6 : 0), x, y)); }
  // las columnas del pórtico, el toldo y las macetas
  for (const cx of [182, 268]) { R.rect(cx - 5, 44, cx + 5, 141, K); for (let y = 45; y < 141; y++) for (let x = cx - 4; x <= cx + 4; x++) R.pset(x, y, rampa(RAM('#a8987a', '#c8b898', '#e8dcc0', '#fff8e8'), 2.4 - (x - cx) * 0.35 + ((x - cx + 4) % 3 === 0 ? -0.5 : 0), x, y)); R.rect(cx - 7, 44, cx + 7, 48, K); R.rect(cx - 6, 45, cx + 6, 47, H('#f0e8d8')); R.rect(cx - 7, 137, cx + 7, 141, H('#c8b898')); }
  for (const [x, y] of [[164, 140], [296, 140]]) { R.rect(x - 6, y - 10, x + 6, y, K); R.rect(x - 5, y - 9, x + 5, y - 1, H('#b8603a')); R.rect(x - 5, y - 9, x - 3, y - 1, H('#d88050')); for (let k = 0; k < 7; k++) { const a = -2.6 + k * 0.45; R.linea(x, y - 10, ri(x + Math.cos(a) * 12), ri(y - 10 + Math.sin(a) * 14), k % 2 ? H('#3a7a3a') : H('#5a9a4a')); } }
  // la mesa de Tertuliano con tablillas, rollos y el tintero
  R.rect(196, 128, 230, 131, K); R.rect(197, 129, 229, 129, H('#b07a42')); R.rect(197, 130, 229, 130, H('#7a4a26')); R.rect(200, 131, 202, 146, K); R.rect(224, 131, 226, 146, K);
  R.rect(200, 124, 214, 128, K); R.rect(201, 125, 213, 127, H('#c8a050')); R.rect(203, 126, 211, 126, H('#5a3a1a')); R.disco(222, 126, 2, K); R.pset(222, 126, H('#1a1a1a'));
};
const j6 = (t) => {
  capa('j6', j6F);
  nubes(t, [0, 16, 274, 46], [H('#ffffff'), H('#dde8f4'), H('#b0c4dc')], [[40, 30, 40, 2.0], [200, 26, 30, 1.3]]);
  nubes(t, [0, 46, 319, 70], [H('#ffffff'), H('#e4eef8'), H('#bccce0')], [[120, 56, 54, 3.2]]);
  for (let k = 0; k < 3; k++) { const x = ri((k * 120 + t * (16 + k * 4)) % 360 - 20), y = ri(54 + k * 6 + Math.sin(t * 1.5 + k) * 4); if (!(x > 274 && y < 48)) pajaro(x, y, t, H('#ffffff'), k); }
  // los barcos que entran y salen (velas que se hinchan) y el brillo del mar
  for (const [x0, y, v, c] of [[0, 92, 6, H('#e8dcc0')], [200, 110, -4, H('#c8603a')], [100, 80, 3, H('#f0e8d8')]]) { const x = ri(((x0 + t * v) % 360 + 360) % 360 - 20); R.rect(x - 6, y, x + 6, y + 2, K); R.rect(x - 5, y, x + 5, y + 1, H('#6a3a1e')); R.linea(x, y - 9, x, y - 1, K); R.poligono([[x - 4, y - 8], [x + 4, y - 8], [x + 5 + ri(Math.sin(t * 2) * 0.6), y - 2], [x - 4, y - 2]], c); }
  for (let k = 0; k < 18; k++) { const x = ri(hh(k, 1, 76) * 318), y = 76 + ri(hh(k, 2, 76) * 42); if (Math.sin(t * 3 + k * 1.7) > 0.7) { R.pset(x, y, H('#ffffff')); R.pset(x + 1, y, H('#cfe8f8')); } }
  // el toldo a rayas, que se hincha con la brisa
  for (let x = 176; x <= 274; x++) { const s = ri(Math.sin((x - 176) / 98 * Math.PI) * (5 + Math.sin(t * 1.6) * 1.5)); R.pset(x, 40 + s, K); for (let y = 41 + s; y < 48 + s; y++) R.pset(x, y, ((x >> 3) % 2) ? H('#b83a2a') : H('#f0e4c8')); R.pset(x, 48 + s, K); if (x % 8 === 0) R.pset(x, 49 + s + (Math.sin(t * 4 + x) > 0 ? 1 : 0), H('#c8a040')); }
  // el chico que cruza con el ánfora
  { const u = tramo(t, @J(23.8), @J(28.6)), x = ri(lerp(-20, 150, u)); if (u > 0 && u < 1) { const r = R.actor(EN.ninoEN, x, 170, t, { dir: 1, anda: true, sostiene: true }); if (r && r.mano) cantaro(r.mano[0] + 1, r.mano[1] + 6, 14); } }
  // Tertuliano escribe; en «Tertullian» alza la cabeza y el dedo (se le ocurre)
  const idea = t > @J(26.0);
  const r = sentado(EN.tertulianoEN, 236, 146, t, { dir: -1, sostiene: idea ? undefined : [214, 127], dedo: idea, sonrisa: idea, habla: t > @J(26.6) && t < @J(30.2) && parp(t, 14), ropa: H('#e8e0d0') });
  if (!idea) { const s = ri(Math.sin(t * 20) * 1); R.linea(214 + s, 127, 210 + s, 125, H('#e8d8b0')); }
  // el globo: Noé, en el arca bajo la lluvia, mete el libro; en «flood» sube el agua y el arca se mece
  const g = tramo(t, @J(26.7), @J(27.3)), cola = [[226, 120, 2], [214, 110, 3], [196, 98, 4]].filter((_, i) => g > i * 0.3);
  const caja = globo(24, 22, 168, 92, g, cola);
  if (caja && g > 0.6) { const [x0, y0, x1, y1] = caja; R.recorte(caja);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, rampa(RAM('#4a5068', '#5a6078', '#6e7488', '#848aa0'), 2 - (y - y0) / 20 + (hh(x >> 3, y >> 2, 77) - 0.5) * 0.6, x, y));
    const fl = ease(tramo(t, @J(29.6), @J(30.4))), mar = ri(y1 - 10 - fl * 10), mece = Math.sin(t * 2.4) * (1 + fl);
    for (let k = 0; k < 24; k++) { const x = x0 + ri(hh(k, 1, 78) * (x1 - x0)), y = y0 + ri(((t * 90 + hh(k, 2, 78) * 200) % 200) / 200 * (y1 - y0)); R.linea(x, y, x - 1, y + 3, H('#a8b8d8')); }
    // el arca: casco, casa con su puerta y una pareja de palomas en el tejado
    const ax = ri((x0 + x1) / 2), ay = ri(mar - 2 + mece);
    R.poligono([[ax - 34, ay - 8], [ax + 34, ay - 8], [ax + 26, ay + 4], [ax - 26, ay + 4]], K); R.poligono([[ax - 32, ay - 7], [ax + 32, ay - 7], [ax + 25, ay + 3], [ax - 25, ay + 3]], H('#7a4a26'));
    for (let k = -5; k < 3; k += 3) R.linea(ax - 30, ay + k, ax + 30, ay + k, H('#5a3418'));
    R.rect(ax - 6, ay - 26, ax + 26, ay - 8, K); R.rect(ax - 5, ay - 25, ax + 25, ay - 9, H('#9a6a3a')); R.poligono([[ax - 9, ay - 25], [ax + 10, ay - 34], [ax + 29, ay - 25]], K); R.poligono([[ax - 6, ay - 26], [ax + 10, ay - 33], [ax + 26, ay - 26]], H('#6a3e1e'));
    R.rect(ax + 12, ay - 20, ax + 19, ay - 9, K); R.rect(ax + 13, ay - 19, ax + 18, ay - 9, H('#2a160c')); R.rect(ax - 2, ay - 22, ax + 3, ay - 18, H('#2a160c'));
    for (const dx of [6, 10]) { R.rect(ax + dx, ay - 37, ax + dx + 2, ay - 35, H('#f0f0f0')); R.pset(ax + dx + 3, ay - 36, H('#e8a030')); }
    // Noé con el libro: en «saved» lo mete por la puerta
    const mete = tramo(t, @J(28.9), @J(29.6)), nx = ri(lerp(ax - 24, ax + 4, ease(tramo(t, @J(28.2), @J(28.9)))));
    const rn = R.actor(EN.escribaEtEN, nx, ay - 8, t, { dir: 1, sostiene: mete < 1 ? true : undefined, anda: t > @J(28.2) && t < @J(28.9), sonrisa: mete >= 1, barba: true });
    if (mete < 1 && rn && rn.mano) { const bx = ri(lerp(rn.mano[0], ax + 15, mete)), by = ri(lerp(rn.mano[1], ay - 13, mete)); T.d_codice(R, bx, by + 4, { t, escala: 1 }); }
    // el agua (sube en «flood»)
    for (let y = mar; y <= y1; y++) for (let x = x0; x <= x1; x++) { const o = Math.sin(x * 0.3 + t * 3) > 0.6 && y === mar; R.pset(x, y, o ? H('#e8f0f8') : rampa(RAM('#1a3a5a', '#2a5478', '#3a6e94'), 2 - (y - mar) / 6, x, y)); }
    R.recorte(null); }
};
// ── J7 · Hipona (fondo local): la basílica, las palmeras y el puerto; en «the wind has changed» el viento se da la
// vuelta (el gallardete, las palmas, las nubes y el polvo); en «Augustine» sale el obispo y la gente se acerca ──
const j7F = () => {
  cieloT(0, 96, RAM('#3a72c0', '#4a84cc', '#5c96d6', '#7aaee0', '#a0c8ec', '#c8e0f4'), [300, 30, 80, 0.5]);
  // los montes de detrás y el mar con el puerto a la derecha
  for (let x = 0; x < 320; x++) { const y = ri(78 + Math.sin(x * 0.025) * 7 + Math.sin(x * 0.06 + 1) * 3); for (let yy = y; yy < 110; yy++) R.pset(x, yy, rampa(RAM('#5a7a6a', '#6e8a76', '#88a088', '#a4b89c'), 2.2 - (yy - y) / 14 + (hh(x >> 2, yy >> 2, 81) - 0.5) * 0.7, x, yy)); }
  for (let y = 98; y < 122; y++) for (let x = 196; x < 320; x++) R.pset(x, y, rampa(RAM('#1e5a8a', '#2a6e9e', '#3a86b4', '#5aa2c8'), 2.6 - (y - 98) / 14 + (Math.sin(x * 0.35 + y * 1.3) > 0.85 ? 0.8 : 0), x, y));
  for (let x = 196; x < 320; x++) R.pset(x, 98, H('#e8f0f8'));
  for (let k = 0; k < 4; k++) { const x = 210 + k * 26; R.rect(x, 110, x + 14, 112, K); R.rect(x + 1, 110, x + 13, 111, H('#6a3a1e')); R.linea(x + 7, 96, x + 7, 110, K); }
  // la plaza enlosada
  sillares(0, 140, 319, 179, RAM('#8a7a62', '#a89478', '#c4b090', '#dccaa8', '#ece0c4'), 82, 7, (x, y) => (y - 140) / 60 - 0.4, 18);
  // las casas de los lados (muros blancos, tejas, puertas)
  for (const [x0, x1, y0, c] of [[0, 44, 88, H('#e8dcc4')], [196, 260, 100, H('#ece4d0')], [262, 320, 92, H('#e0d0b0')]]) { enluc(x0, y0, x1 - 1, 140, RAM('#a89878', '#c8b898', '#e0d4b8', '#f0e8d8'), x0 + 83, (x) => -0.3 + (x - x0) / 120);
    R.rect(x0, y0 - 4, x1 - 1, y0, K); for (let x = x0; x < x1; x++) for (let y = y0 - 3; y < y0; y++) R.pset(x, y, (x % 4 === 0) ? H('#8a3a22') : H('#b85a3a')); R.rect(x0 + 8, y0 + 18, x0 + 18, 140, K); R.rect(x0 + 9, y0 + 19, x0 + 17, 140, H('#5a3a22')); }
  R.rect(274, 108, 290, 118, K); R.rect(275, 109, 289, 117, H('#3a5a7a'));
  // la basílica: muros de sillería, frontón, puerta en arco, ventanas y la cruz
  sillares(50, 64, 190, 140, RAM('#a8987a', '#c4b494', '#dccca8', '#ece0c0', '#f8f0dc'), 84, 6, (x) => 0.4 - (x - 50) / 160, 12);
  R.poligono([[44, 66], [120, 40], [196, 66]], K); R.poligono([[50, 64], [120, 43], [190, 64]], H('#b85a3a'));
  for (let x = 54; x < 188; x++) for (let y = 44; y < 64; y++) if (y > 64 - (x < 120 ? (x - 50) : (190 - x)) * 0.29 && (x + y) % 5 === 0) R.pset(x, y, H('#8a3a22'));
  R.rect(44, 64, 196, 68, K); R.rect(45, 65, 195, 66, H('#f8f0dc'));
  R.rect(117, 30, 123, 42, K); R.rect(118, 31, 122, 41, H('#e8c050')); R.rect(113, 34, 127, 37, K); R.rect(114, 35, 126, 36, H('#e8c050'));
  for (const cx of [76, 164]) { for (let y = 78; y < 102; y++) for (let x = cx - 6; x <= cx + 6; x++) if (y > 84 || Math.hypot(x - cx, y - 84) < 6.5) R.pset(x, y, Math.abs(x - cx) > 5 || (y > 84 && y === 101) ? K : H('#2a2a3a')); R.rect(cx - 1, 79, cx + 1, 100, H('#4a4a5a')); }
  for (let y = 96; y < 140; y++) for (let x = 106; x <= 134; x++) { const d = Math.hypot(x - 120, y - 110); if (y > 110 || d < 14.5) R.pset(x, y, d > 13.5 && y <= 110 || x === 106 || x === 134 ? K : rampa(RAM('#140c0a', '#24140e', '#3a2014'), 0.6 + (y - 96) / 30, x, y)); }
  for (let k = 0; k < 3; k++) { R.rect(96 - k * 4, 140 - k * 0 + k, 144 + k * 4, 140 + k, K); }
  R.rect(92, 140, 148, 143, H('#f0e8d8')); R.rect(88, 144, 152, 146, H('#d8ccb0'));
  // el puesto del mercado (toldo a rayas, cestas de dátiles y de naranjas)
  R.rect(262, 120, 318, 140, K); R.rect(263, 121, 317, 139, H('#7a4a26')); for (const [x, c] of [[270, H('#e88a2a')], [286, H('#6a3a2a')], [302, H('#8aa83a')]]) { R.disco(x, 124, 6, K); R.disco(x, 124, 5, H('#a8843e')); for (let k = 0; k < 6; k++) R.pset(x - 3 + ri(hh(k, 1, x) * 6), 121 + ri(hh(k, 2, x) * 3), c); }
};
const palma = (x, suelo, t, d) => { R.rect(x - 2, suelo - 74, x + 2, suelo, K); for (let y = suelo - 73; y < suelo; y++) R.pset(x + ri(Math.sin(y * 0.05) * 0) - 1, y, (y % 4 === 0) ? H('#5a3e22') : H('#8a6a3a')); for (let y = suelo - 73; y < suelo; y++) { R.pset(x, y, (y % 4 === 1) ? H('#6a4a2a') : H('#a8844a')); R.pset(x + 1, y, H('#6a4a2a')); }
  const cy = suelo - 76; for (let k = 0; k < 9; k++) { const a = -Math.PI + k * Math.PI / 8 + d * 0.35 + Math.sin(t * 3 + k) * 0.06 * (1 + Math.abs(d)), L = 22 + (k % 3) * 4;
    for (let i = 0; i < L; i++) { const u = i / L, px = ri(x + Math.cos(a) * i + d * u * u * 6), py = ri(cy + Math.sin(a) * i * 0.7 + u * u * 10); R.pset(px, py, K); R.pset(px, py - 1, k % 2 ? H('#2e6a2a') : H('#4a8a3a')); if (i % 3 === 0) { R.pset(px, py + 1, H('#3a7a32')); R.pset(px, py + 2, H('#2a5a22')); } } }
  R.disco(x, cy + 2, 3, H('#8a5a22')); R.pset(x - 2, cy + 4, H('#c88a2a')); };
const j7 = (t) => {
  capa('j7', j7F);
  // el viento: de izquierda a derecha y, en «changed», al revés
  const d = lerp(1, -1, ease(tramo(t, @A(32.3), @A(32.9)))), rafaga = tramo(t, @A(32.4), @A(33.4)) * (1 - tramo(t, @A(33.4), @A(35.0)));
  nubes(t * d, [0, 16, 274, 46], [H('#ffffff'), H('#dde8f4'), H('#b0c4dc')], [[60, 30, 44, 2.2], [220, 24, 30, 1.3]]);
  nubes(t * d, [0, 46, 319, 76], [H('#ffffff'), H('#e4eef8'), H('#bccce0')], [[30, 58, 56, 3.4], [210, 66, 40, 4.4]]);
  for (let k = 0; k < 3; k++) { const x = ri((k * 110 + t * 12) % 340 - 10), y = ri(50 + k * 8 + Math.sin(t * 2 + k) * 3); if (!(x > 274 && y < 48)) pajaro(x, y, t, H('#2a2a3a'), k); }
  palma(22, 150, t, d); palma(236, 148, t, d);
  // el gallardete del mástil (se da la vuelta con el viento)
  { const x = 206, y = 54; R.rect(x - 1, y, x, 140, K); R.rect(x - 1, y, x - 1, 140, H('#8a6a4a')); R.disco(x, y - 1, 2, H('#e8c050'));
    for (let i = 1; i <= 20; i++) { const w = ri(4 * (1 - i / 22)), px = ri(x + d * i), py = ri(y + 3 + Math.sin(t * 8 - i * 0.6) * (1 + i * 0.08)); for (let j = -w; j <= w; j++) R.pset(px, py + j, Math.abs(j) === w ? K : j < 0 ? H('#d83a2a') : H('#a82a1e')); } }
  // el polvo y las hojas que vuelan con el viento
  ventolera(t, d * (0.5 + rafaga), 22, 120, 172, 85, H('#d8c090')); if (rafaga > 0) ventolera(t + 3, d, 10, 60, 120, 86, H('#4a8a3a'));
  // la gente de la plaza: se vuelven en «Augustine» y se acercan en «most influential»
  const sale = ease(tramo(t, @A(33.2), @A(34.4))), mira = t > @A(33.5), junta = ease(tramo(t, @A(34.6), @A(35.8)));
  R.actor(EN.aldeanaEN, ri(lerp(170, 146, junta)), 160, t, { dir: mira ? -1 : 1, anda: junta > 0 && junta < 1, sonrisa: mira, sorpresa: t > @A(32.4) && t < @A(33.2) });
  R.actor(EN.ninoEN, ri(lerp(244, 154, junta)), 168, t, { dir: mira ? -1 : 1, anda: (junta > 0 && junta < 1), salto: mira && junta >= 1 ? (Math.sin(t * 9) > 0 ? 2 : 0) : 0, sonrisa: mira });
  R.actor(EN.aldeanoEN, ri(lerp(60, 92, junta)), 164, t, { dir: mira ? 1 : -1, anda: junta > 0 && junta < 1, sonrisa: mira, dedo: t > @A(32.6) && t < @A(33.3) });
  R.actor(EN.cristianaEN, ri(lerp(290, 200, junta)), 172, t, { dir: -1, anda: junta > 0 && junta < 1, sonrisa: mira });
  // Agustín sale por la puerta con su báculo y bendice
  if (t > @A(33.0)) { const y = ri(lerp(140, 152, sale)), x = 114; if (sale < 0.3) R.recorte([106, 0, 134, 179]); const r = R.actor(EN.agustinEN, x, y, t, { dir: 1, anda: sale > 0 && sale < 1, dedo: t > @A(35.0), sonrisa: true, sostiene: t > @A(35.0) ? undefined : [x + 15, y - 14] }); R.recorte(null);
    if (!(t > @A(35.0))) { R.linea(x + 16, y - 28, x + 16, y, K); R.linea(x + 17, y - 28, x + 17, y, H('#c8a040')); R.disco(x + 18, y - 29, 2, H('#e8c050')); } }
};

// ── J8 · el estudio de Agustín (fondo local): escribe; en «Enoch» coge el libro, en «inspired» brilla, en «but» frunce el
// ceño y en «sure», «?»; en «his» lo deja ──
const j8F = () => {
  // la pared pintada: arriba enlucido claro, paneles rojos con marcos negros y filetes amarillos, zócalo oscuro
  enluc(0, 0, 319, 30, RAM('#8a7a62', '#a8987c', '#c4b496', '#d8caae'), 91, () => 0.2, 2);
  for (let y = 30; y < 112; y++) for (let x = 0; x < 320; x++) { const px = x % 64, pan = px > 4 && px < 60 && y > 36 && y < 106, fil = pan && (px === 8 || px === 56 || y === 40 || y === 102);
    R.pset(x, y, !pan ? rampa(RAM('#1a1210', '#2a1e18', '#3a2a22'), 1 + (hh(x >> 1, y >> 2, 92) - 0.5), x, y) : fil ? H('#d8b040') : rampa(RAM('#5a1a14', '#7a241a', '#9a3022', '#b84030'), 2 + (hh(x >> 2, y >> 3, 93) - 0.5) * 0.7 + (x < 160 ? 0.3 : -0.2), x, y)); }
  for (let k = 0; k < 5; k++) { const cx = 32 + k * 64, cy = 70; for (let a = 0; a < 20; a++) { const g = a / 20 * 6.283; R.pset(ri(cx + Math.cos(g) * 9), ri(cy + Math.sin(g) * 6), H('#e8c860')); } R.pset(cx, cy, H('#e8c860')); R.linea(cx - 5, cy, cx + 5, cy, H('#4a8a5a')); }
  for (let y = 112; y < 140; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y === 112 ? H('#d8b040') : rampa(RAM('#140c0a', '#22160f', '#321f15'), 1.4 + (hh(x >> 2, y >> 1, 94) - 0.5) * 0.8 + ((x >> 3) % 2 ? 0.2 : 0), x, y));
  // el suelo de mosaico (blanco y negro con orla de colores)
  for (let y = 140; y < 180; y++) for (let x = 0; x < 320; x++) { const b = (y - 140) % 20 < 3, rombo = (Math.abs(((x + 10) % 20) - 10) + Math.abs(((y - 140) % 20) - 10)) < 6;
    R.pset(x, y, b ? ((x >> 2) % 3 === 0 ? H('#a83a2a') : H('#c8a050')) : rampa(rombo ? RAM('#1a1a1a', '#2a2a2a', '#3a3a3a') : RAM('#b8ac94', '#d0c4aa', '#e4dac4'), 1.3 + (hh(x, y, 95) - 0.5) * 0.8 + (x % 3 === 0 || y % 3 === 0 ? -0.4 : 0), x, y)); }
  // la librería de casilleros con rollos y códices
  R.rect(8, 40, 88, 140, K); for (let y = 41; y < 140; y++) for (let x = 9; x < 88; x++) R.pset(x, y, rampa(RAM('#2a160c', '#44260f', '#5e3818', '#7a4c22'), 2 + (hh(x, y >> 3, 96) - 0.5) * 0.6, x, y));
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const x0 = 12 + c * 19, y0 = 44 + r * 24; R.rect(x0, y0, x0 + 16, y0 + 20, H('#140a06'));
    if ((r + c) % 3 === 2) { for (let k = 0; k < 4; k++) R.rect(x0 + 1 + k * 4, y0 + 4 + (k % 2), x0 + 3 + k * 4, y0 + 20, [H('#7a2a22'), H('#3a5a7a'), H('#6a5a2a'), H('#4a3a5a')][k]); }
    else for (let k = 0; k < 5; k++) { const cx = x0 + 3 + (k % 3) * 5, cy = y0 + 16 - Math.floor(k / 3) * 6; R.disco(cx, cy, 2, H('#c8a868')); R.pset(cx, cy, H('#6a4a2a')); } }
  // la ventana al huerto y al mar (cipreses, el muro, el mar)
  R.rect(230, 44, 274, 104, K); for (let y = 46; y < 103; y++) for (let x = 232; x < 273; x++) R.pset(x, y, y < 76 ? rampa(RAM('#5a96d4', '#7aaee0', '#a4c8ec'), (y - 46) / 12, x, y) : y < 82 ? rampa(RAM('#2a6e9e', '#3a86b4'), 1 - (y - 76) / 6, x, y) : rampa(RAM('#3a6a2a', '#5a8a3a', '#7aa04a'), 1 + hh(x >> 1, y >> 1, 97) * 1.2, x, y));
  for (const cx of [242, 262]) for (let y = 58; y < 100; y++) { const w = ri((y - 58) / 42 * 4) + 1; for (let x = cx - w; x <= cx + w; x++) R.pset(x, y, x === cx - w ? H('#1a3a1a') : H('#2a5a2a')); }
  R.rect(251, 46, 252, 103, H('#5a3a22')); R.rect(226, 104, 278, 107, H('#e0d4b8'));
  // el candelabro de pie (la lámpara va en la vida)
  R.rect(104, 66, 107, 140, K); R.rect(105, 66, 106, 140, H('#b8903a')); R.poligono([[96, 140], [115, 140], [106, 130]], K); R.poligono([[98, 139], [113, 139], [106, 132]], H('#a87a2a'));
  R.rect(98, 62, 114, 66, K); R.rect(99, 63, 113, 65, H('#d8a840'));
  // un arcón y un cofre de rollos
  R.rect(286, 120, 318, 146, K); R.rect(287, 121, 317, 145, H('#6a3e20')); R.rect(287, 121, 317, 124, H('#8a5630')); R.rect(300, 128, 304, 134, H('#c8a040'));
};
const j8Mesa = () => { R.rect(128, 142, 220, 147, K); R.rect(129, 143, 219, 144, H('#a8703e')); R.rect(129, 145, 219, 146, H('#6a3e20')); for (const x of [132, 214]) { R.rect(x, 147, x + 3, 166, K); R.rect(x + 1, 147, x + 2, 165, H('#5a3418')); }
  R.rect(140, 137, 160, 142, K); R.rect(141, 138, 159, 141, H('#e0c896')); for (let k = 0; k < 3; k++) R.linea(143, 139 + k, 156, 139 + k, H('#6a4a2a'));
  R.disco(204, 139, 3, K); R.disco(204, 139, 2, H('#2a2a3a')); R.linea(205, 136, 210, 128, H('#e8e0d0')); };
const j8 = (t) => {
  capa('j8', j8F);
  llama(106, 60, t, 26); polilla(106, 50, t, 7);
  // la paloma del alféizar (picotea) y la cortina que se mece
  { const p = Math.sin(t * 3) > 0.5 ? 1 : 0; R.rect(258, 98, 266, 103, K); R.rect(259, 99, 265, 102, H('#a8a8b8')); R.rect(264 + p, 95 + p, 268 + p, 99 + p, K); R.rect(265 + p, 96 + p, 267 + p, 98 + p, H('#c8c8d8')); R.pset(269 + p, 98 + p, H('#e8a030')); R.pset(266 + p, 96 + p, K); }
  for (let y = 44; y < 104; y++) { const s = ri(Math.sin(t * 1.4 + y * 0.06) * 2 * (y - 44) / 60); for (let x = 222; x < 232 + s; x++) R.pset(x, y, x === 231 + s ? K : ((x + (y >> 2)) % 5 === 0 ? H('#8a7a5a') : H('#c8b890'))); }
  // Agustín: escribe, coge el libro de Enoc, lo mira (brilla en «inspired»), duda («?» en «sure») y lo deja en «his»
  const coge = t > @A(36.95) && t < @A(42.5);
  const r = R.actor(EN.agustinEN, 172, 146, t, { dir: -1, sostiene: coge ? [162, 124] : [152, 138], sonrisa: t > @A(38.3) && t < @A(39.4), enfado: t > @A(39.5) && t < @A(41.2), habla: false });
  j8Mesa();
  const bx = coge ? 160 : 186, by = coge ? 128 : 141, brillo = tramo(t, @A(38.3), @A(38.8)) * (1 - tramo(t, @A(39.5), @A(40.2)));
  T.d_codice(R, bx, by, { t, escala: 1, brillo: brillo > 0 ? brillo : undefined });
  if (!coge) { const s = ri(Math.sin(t * 18) * 1); R.linea(152 + s, 138, 148 + s, 135, H('#e8d8b0')); }
  icono('?', 166, 102, t, @A(41.5), H('#fff4c0'), 3);
};

// ── J9 · la mesa de Agustín de cerca (fondo local): la caja de los rollos de las escrituras judías (con la menorá)
// brilla en «Jews»; el libro de Enoc está fuera, «X» en «never kept»; la mano lo aparta en «So the Christian West» ──
const j9F = () => {
  for (let y = 0; y < 60; y++) for (let x = 0; x < 320; x++) { const px = x % 80, pan = px > 6 && px < 74 && y > 20;
    R.pset(x, y, y < 20 ? rampa(RAM('#6a5a46', '#8a7a62', '#a8987c'), 1.2 + (hh(x >> 3, y >> 3, 101) - 0.5) * 0.4, x, y) : !pan ? H('#1e1612') : (px === 10 || px === 70 || y === 24) ? H('#b8902e') : rampa(RAM('#4a1610', '#621e16', '#7a2a1e'), 1.6 + (hh(x >> 3, y >> 3, 102) - 0.5) * 0.6, x, y)); }
  R.rect(0, 58, 319, 61, K);
  madera(0, 62, 319, 179, RAM('#1e0e08', '#341a0e', '#4c2814', '#64361c', '#7e4826'), 103, 16, (x, y) => Math.max(0, 1 - Math.hypot(x - 150, y - 80) / 240) * 1.6 - 0.5);
  // la caja de rollos (capsa) de cuero, con sus correas, los rollos que asoman y la menorá de latón
  { const x0 = 34, x1 = 104, y0 = 52, y1 = 150; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, x === x0 || x === x1 || y === y1 ? K : rampa(RAM('#3a1a0e', '#5a2a16', '#7a3c1e', '#9a522a'), 2.6 - (x - x0) / 24 + (hh(x >> 1, y >> 2, 104) - 0.5) * 0.6, x, y));
    for (const yy of [74, 132]) { R.rect(x0, yy, x1, yy + 4, K); R.rect(x0 + 1, yy + 1, x1 - 1, yy + 3, H('#2a1a10')); R.rect(x0 + 30, yy, x0 + 36, yy + 4, H('#c8a040')); }
    for (let i = x0; i <= x1; i++) { const e = ri(Math.sqrt(Math.max(0, 1 - ((i - (x0 + x1) / 2) / ((x1 - x0) / 2)) ** 2)) * 6); R.pset(i, y0 - e, K); R.pset(i, y0 + e, K); }
    for (const [cx, cy] of [[48, 50], [60, 48], [72, 50], [84, 48], [94, 51], [54, 54], [78, 54]]) { R.disco(cx, cy - 4, 5, K); R.disco(cx, cy - 4, 4, H('#d8c08a')); R.disco(cx - 1, cy - 5, 2, H('#f0e0b8')); R.pset(cx, cy - 4, H('#6a4a2a')); }
    const mx = 69, my = 112, O = H('#e0b840'); R.linea(mx, my - 18, mx, my + 6, O); R.linea(mx - 6, my + 7, mx + 6, my + 7, O); for (const r of [4, 8, 12]) for (let a = 0; a <= 12; a++) { const g = a / 12 * Math.PI; R.pset(ri(mx - Math.cos(g) * r), ri(my - Math.sin(g) * r * 0.9 + r * 0.9 - 6), O); }
    for (const dx of [-12, -8, -4, 0, 4, 8, 12]) { R.pset(mx + dx, my - 18 + (Math.abs(dx) === 0 ? 0 : 6) + (dx === 0 ? 0 : 0), O); } }
  // la lámpara, la tablilla de cera con su punzón, el tintero y un plato de higos
  candil(152, 88, RAM('#5a3a12', '#8a6420', '#b88a2e', '#e0b850'));
  R.rect(196, 116, 250, 152, K); R.rect(198, 118, 248, 150, H('#8a5a2a')); R.rect(202, 122, 244, 146, H('#3a3a2a')); for (let k = 0; k < 5; k++) R.linea(206, 126 + k * 4, 238 - (k % 2) * 8, 126 + k * 4, H('#6a6a4a')); R.linea(252, 158, 272, 132, K); R.linea(253, 158, 273, 132, H('#c8c0b0'));
  { const x = 268, y = 92; R.disco(x, y, 8, K); R.disco(x, y, 7, H('#3a3a4a')); R.disco(x - 2, y - 2, 4, H('#5a5a6a')); R.disco(x, y - 1, 2, K); }
  { const x = 296, y = 150; R.disco(x, y, 14, K); R.disco(x, y, 13, H('#d8d0c0')); R.disco(x, y, 9, H('#b8b0a0')); for (const [dx, dy] of [[-4, -2], [3, -3], [0, 3], [5, 2], [-3, 4]]) { R.disco(x + dx, y + dy, 3, K); R.disco(x + dx, y + dy, 2, H('#6a2a4a')); R.pset(x + dx - 1, y + dy - 1, H('#9a4a6a')); } }
};
const j9 = (t) => {
  capa('j9', j9F);
  llama(169, 85, t, 30);
  // la menorá brilla en «Jews»
  const men = tramo(t, @A(43.5), @A(43.9)) * (1 - tramo(t, @A(45.2), @A(45.8)) * 0.6); if (men > 0) R.halo(69, 104, 24 * men, [H('#5a2a16'), H('#9a6a2a'), H('#e0b840')], 0.45 * men);
  // el libro de Enoc, fuera de la caja; «X» en «never kept»; la mano lo aparta hacia el borde en «So the Christian West»
  const ap = ease(tramo(t, @A(45.5), @A(46.5))), bx = ri(lerp(146, 228, ap)), by = ri(lerp(150, 170, ap));
  T.d_codice(R, bx, by, { t, escala: 2, sombra: true });
  if (t > @A(43.9) && t < @A(45.4)) icono('X', 118, 104, t, @A(43.9), H('#e84a3a'), 3);
  const m = tramo(t, @A(44.9), @A(45.5)) * (1 - tramo(t, @A(46.5), @A(46.9)));
  if (m > 0) { const wx = ri(lerp(bx - 30, bx - 18, ease(m))), wy = ri(lerp(200, by - 10, ease(m))); T.brazo(R, bx - 40, 214, wx, wy, '#e8e0d0', 1, { codo: [bx - 36, 194] }); }
  T.motas(R, t, 130, 200, 40, 120, 8, H('#ffe0a0'));
};
// la costa (la del mapa del grupo S1)
const MAR = [
  [[-16, 57], [8.5, 57], [8.6, 55], [8.2, 53.6], [5, 53.4], [4.2, 52], [1.6, 50.9], [-1.3, 49.6], [-4.6, 48.6], [-2.2, 47.2], [-1.2, 46], [-1.6, 43.4], [-8.2, 43.6], [-8.9, 42], [-9.4, 39], [-8.9, 37], [-6.3, 36.7], [-5.6, 36.1], [-6.1, 35.6], [-9.8, 30.5], [-13.2, 27.5], [-16.5, 23], [-17.2, 21], [-16.6, 16], [-17.4, 14.6], [-16.8, 12], [-13.3, 9.5], [-11, 6.9], [-7.5, 4.4], [-2, 4.8], [2, 6.3], [6, 4.3], [9.5, 3.5], [10, 1], [-16, 1]],
  [[-5.6, 36], [-4.5, 36.7], [-2, 36.7], [0, 38.7], [0.2, 39.8], [3.2, 41.9], [3.1, 43], [4.5, 43.4], [7.5, 43.8], [9, 44.4], [10.2, 43.8], [11, 42.4], [12.5, 41.4], [14.2, 40.8], [15.7, 40], [15.6, 38.2], [16.1, 38], [16.6, 38.5], [17.2, 39.1], [18.5, 40.1], [17.2, 40.6], [16, 41.6], [14.2, 42.3], [12.4, 44.2], [12.3, 45.2], [13.6, 45.7], [14.5, 45.2], [15.5, 43.6], [17.5, 43], [19.4, 41.8], [19.4, 40.3], [20.2, 39.3], [21.1, 37.9], [21.7, 36.8], [22.6, 36.4], [23.2, 37.4], [23.6, 38], [24, 38.2], [22.9, 39.4], [22.9, 40.6], [24, 40.8], [26, 40.8], [26.4, 40.2], [26.2, 39.4], [26.9, 38.4], [27.3, 37], [28.2, 36.7], [29.6, 36.2], [30.6, 36.8], [32, 36.5], [33.6, 36.2], [35.6, 36.8], [36.1, 36.2], [35.8, 35.2], [35.1, 33.1], [34.5, 31.5], [33.5, 31.1], [32.3, 31.3], [31, 31.6], [30, 31.3], [29, 30.9], [27, 31.3], [25.2, 31.6], [23.2, 32.2], [21.8, 32.9], [20.1, 32.2], [19.6, 30.5], [18.3, 30.8], [15.8, 31.5], [15.1, 32.4], [13.1, 32.9], [11.5, 33.2], [10.1, 33.8], [10.6, 35.6], [11.1, 36.9], [10.2, 37.2], [9, 37.2], [7, 37], [5, 36.8], [3, 36.8], [1, 36.5], [-1, 35.6], [-2.9, 35.3], [-5.3, 35.9]],
  [[26.6, 40.4], [29.2, 40.9], [29, 40.4], [27, 40.3]],
  [[27.9, 42], [28.6, 43.6], [29.7, 45.2], [30.8, 46.5], [32, 46.2], [33.6, 44.6], [35.4, 45.1], [36.6, 45.3], [37.5, 46.8], [39.2, 47.2], [38.2, 46], [37.8, 44.7], [39.8, 43.4], [41.6, 41.6], [40, 41], [37, 41.2], [34.8, 42], [33.3, 41.9], [31.3, 41.1], [29.2, 41.2]],
  [[32.5, 29.9], [33, 28.3], [33.6, 27.3], [34.3, 26.2], [35.6, 23.9], [36.8, 22], [37.3, 20.8], [37.4, 18.8], [38.6, 17.9], [39.3, 15.8], [40.2, 15], [41.6, 13.6], [43.3, 12.5], [43.5, 12.9], [42.8, 14.5], [42.6, 15.8], [41.6, 17.6], [40.6, 19.4], [39.1, 21.7], [38.2, 23.9], [37.2, 25.4], [36.2, 26.9], [35, 28.2], [34.6, 29.4], [34.2, 28], [33.6, 28.4], [32.8, 29.8]],
  [[43.3, 12.5], [45, 13], [48.7, 14], [52.2, 15.6], [55.2, 17.3], [56, 18.5], [57.8, 19], [60, 22], [60, 0], [40, 0], [42.5, 0], [44.5, 1.8], [46.6, 3.6], [48, 5], [49.5, 7.6], [50.8, 10], [51.3, 11.9], [49.5, 11.3], [47.5, 11.2], [45, 10.4], [43.6, 11.4]],
  [[48, 30], [50, 30], [51.4, 27.9], [54, 24.2], [56.4, 24.8], [56.4, 26.2], [56, 27], [54.5, 26.6], [52.5, 27.5], [50.8, 28.9], [49.4, 30], [48.6, 29.8]],
  [[47, 45.5], [49.5, 46.6], [51.5, 47], [53.2, 46.4], [53, 45], [51, 44.4], [51.4, 42.8], [52.6, 42], [53, 40.8], [52.8, 39.5], [54, 37.4], [51, 36.7], [49, 37.6], [49.3, 39.8], [49.6, 40.6], [48, 42], [47.4, 43.2], [47.6, 44.5]],
  [[10.6, 54], [14.2, 53.9], [16.5, 54.6], [18.6, 54.7], [21.2, 55.2], [21.1, 57], [12.7, 57], [12.6, 55.7], [11, 55.4], [10, 55.8], [10.2, 54.6]],
];
const ISLAS = [
  [[-5.7, 50], [-3, 50.6], [1.4, 51.2], [1.7, 52.7], [0.2, 53.5], [-0.5, 54.5], [-1.6, 55.6], [-2, 57.5], [-6, 57.5], [-5, 55], [-4.6, 54.7], [-3, 53.4], [-4.6, 53.2], [-4.2, 52.2], [-5.2, 51.7], [-3, 51.4]],
  [[-6, 52], [-6, 54.1], [-5.5, 55.2], [-8, 55.3], [-10, 54], [-10.2, 51.6], [-8, 51.6]],
  [[12.4, 38], [15.6, 38.3], [15.1, 36.7], [12.5, 37.6]], [[8.2, 41], [9.8, 41], [9.6, 39], [8.4, 38.9]], [[8.6, 43], [9.5, 43], [9.4, 41.5], [8.7, 41.6]],
  [[23.5, 35.6], [26.3, 35.3], [26, 35], [23.6, 35.2]], [[32.3, 35.1], [34.5, 35.6], [34, 34.6], [32.5, 34.7]], [[2.4, 39.9], [3.4, 39.9], [3.2, 39.3], [2.4, 39.5]],
  [[9.5, 57], [10.5, 57.6], [10.6, 56.2], [10.4, 54.8], [9, 54.8], [8.1, 55.6], [8.2, 57]],
];
const pip = (x, y, P) => { let d = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) d = !d; } return d; };
const esMar = (lon, lat) => MAR.some((P) => pip(lon, lat, P)) && !ISLAS.some((P) => pip(lon, lat, P));

// ── J10 · el mapa del Occidente clavado en la pared del monasterio (fondo local), de día: las copias del libro
// (códices que brillan en los monasterios) se apagan una a una entre «stops copying» y «begins to die» ──
const M10 = { x0: 34, y0: 32, x1: 262, y1: 170, lon0: -11, lon1: 21, lat0: 34.5, lat1: 57 };
const LX10 = (lon) => M10.x0 + 8 + (lon - M10.lon0) / (M10.lon1 - M10.lon0) * (M10.x1 - M10.x0 - 16), LY10 = (lat) => M10.y0 + 8 + (M10.lat1 - lat) / (M10.lat1 - M10.lat0) * (M10.y1 - M10.y0 - 16);
const COPIAS = [[12.5, 41.9], [13.8, 41.5], [9.2, 45.5], [9.4, 44.8], [12.2, 44.4], [4.8, 45.8], [4.6, 43.7], [0.7, 47.4], [2.35, 48.85], [-4.0, 39.9], [-6.0, 37.4], [10.2, 36.8], [6.96, 50.9], [9.7, 50.5], [9.4, 47.4], [1.1, 51.3], [-1.8, 55.6], [-6.3, 54.3], [-8.4, 43.0], [16.3, 41.1], [15.1, 37.5]];
const j10F = () => {
  // el muro de piedra encalado, con la luz de una ventana alta a la derecha
  sillares(0, 0, 319, 179, RAM('#5a5248', '#766c60', '#928878', '#ada290', '#c8bea8'), 111, 10, (x, y) => Math.max(0, 1 - Math.hypot(x - 300, y - 60) / 260) * 1.2 - 0.3, 22);
  for (let y = 0; y < 50; y++) for (let x = 270; x < 320; x++) R.pset(x, y, rampa(RAM('#7a7064', '#8a8072', '#9a9080'), 1.2 + (hh(x >> 3, y >> 3, 112) - 0.5) * 0.3, x, y));
  for (let y = 0; y < 22; y++) for (let x = 0; x < 270; x++) R.pset(x, y, rampa(RAM('#6a6256', '#7a7266', '#8a8274'), 1.2 + (hh(x >> 3, y >> 3, 113) - 0.5) * 0.3, x, y));
  // el marco de madera y el pergamino del mapa (mar con líneas de agua, tierra con montes y bosques)
  R.rect(M10.x0 - 6, M10.y0 - 6, M10.x1 + 6, M10.y1 + 6, K); for (let y = M10.y0 - 5; y <= M10.y1 + 5; y++) for (let x = M10.x0 - 5; x <= M10.x1 + 5; x++) R.pset(x, y, rampa(RAM('#3a200e', '#5a3418', '#7a4a24', '#9a6230'), 2 + (hh(x, y >> 2, 114) - 0.5) * 0.8 + (y < M10.y0 - 3 || x < M10.x0 - 3 ? 0.7 : -0.3), x, y));
  const W = M10.x1 - M10.x0 + 1, Hh = M10.y1 - M10.y0 + 1, mar = new Uint8Array(W * Hh);
  for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) { const x = M10.x0 + i, y = M10.y0 + j, lon = M10.lon0 + (x - M10.x0 - 8) / (M10.x1 - M10.x0 - 16) * (M10.lon1 - M10.lon0), lat = M10.lat1 - (y - M10.y0 - 8) / (M10.y1 - M10.y0 - 16) * (M10.lat1 - M10.lat0); mar[j * W + i] = esMar(lon, lat) ? 1 : 0; }
  const TI = RAM('#9a7a4a', '#b8965e', '#ccae76', '#dcc28e', '#ead4a6'), AG = RAM('#7a8a7a', '#8e9c88', '#a4b09a', '#b8c2aa'), TN = H('#4a3018');
  for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) { const x = M10.x0 + i, y = M10.y0 + j, k = j * W + i, m = mar[k];
    const costa = !m && ((i > 0 && mar[k - 1]) || (i < W - 1 && mar[k + 1]) || (j > 0 && mar[k - W]) || (j < Hh - 1 && mar[k + W]));
    const cerca = m && ((i > 2 && !mar[k - 3]) || (i < W - 3 && !mar[k + 3]) || (j > 2 && !mar[k - 3 * W]) || (j < Hh - 3 && !mar[k + 3 * W]));
    let c = m ? rampa(AG, 1.6 + (hh(x >> 2, y >> 2, 115) - 0.5) * 0.6 + (y % 6 === 0 && Math.sin(x * 0.5 + y) > 0.5 ? -0.8 : 0), x, y) : rampa(TI, 2.2 + (hh(x >> 2, y >> 2, 116) - 0.5) * 0.8 + (hh(x >> 4, y >> 4, 117) > 0.85 ? -0.7 : 0), x, y);
    if (cerca && (x + y) % 2) c = mez(c, TN, 0.35); if (costa) c = TN; if (i < 2 || j < 2 || i > W - 3 || j > Hh - 3) c = TN; R.pset(x, y, c); }
  for (const [a0, b0, a1, b1, n] of [[6, 46, 14, 47, 9], [-1, 42.6, 2.5, 42.8, 4], [-5, 40.5, -2, 41, 3], [10, 44, 14, 42.5, 5], [15, 40.5, 16.5, 39, 3], [-4.5, 37, -2.5, 37.2, 2]]) for (let q = 0; q < n * 2; q++) { const x = ri(LX10(lerp(a0, a1, hh(q, 1, a0 * 7 + 3)))), y = ri(LY10(lerp(b0, b1, hh(q, 2, b0 * 7 + 3))));
    for (let s = 0; s < 3; s++) { R.pset(x - s, y + s, TN); R.pset(x + s, y + s, H('#7a5a32')); } R.pset(x + 1, y + 1, H('#f0e0b8')); }
  for (let q = 0; q < 90; q++) { const lon = -2 + hh(q, 11, 118) * 20, lat = 45 + hh(q, 12, 118) * 9; if (esMar(lon, lat)) continue; const x = ri(LX10(lon)), y = ri(LY10(lat)); R.pset(x, y, H('#4a5a2a')); R.pset(x + 1, y, H('#5a6a32')); R.pset(x, y + 1, TN); }
  const rio = (P) => { for (let i = 0; i < P.length - 1; i++) R.linea(ri(LX10(P[i][0])), ri(LY10(P[i][1])), ri(LX10(P[i + 1][0])), ri(LY10(P[i + 1][1])), H('#6a7a72')); };
  rio([[7.6, 47.6], [8.2, 49.8], [7, 51], [4.4, 52]]); rio([[0.5, 47.3], [-2, 47.2]]); rio([[4.8, 45.8], [4.7, 43.6]]); rio([[2.3, 48.9], [0.2, 49.4]]); rio([[12.3, 41.7], [12.6, 43]]); rio([[8.5, 48], [13, 48.5], [17, 48], [19, 47.6]]);
  // la rosa de los vientos y los clavos de las esquinas
  const rx = ri(LX10(-8)), ry = ri(LY10(39)); for (let a = 0; a < 8; a++) { const g = a * Math.PI / 4, L = a % 2 ? 4 : 8; R.linea(rx, ry, ri(rx + Math.sin(g) * L), ri(ry - Math.cos(g) * L), a === 0 ? H('#a82a20') : TN); }
  for (const [x, y] of [[M10.x0 - 2, M10.y0 - 2], [M10.x1 + 2, M10.y0 - 2], [M10.x0 - 2, M10.y1 + 2], [M10.x1 + 2, M10.y1 + 2]]) { R.disco(x, y, 2, K); R.pset(x, y, H('#c8c0b0')); }
  // a la derecha: el atril con el códice cerrado y una vela apagada en su palmatoria
  R.rect(278, 120, 312, 124, K); R.rect(279, 121, 311, 123, H('#7a4a26')); R.rect(293, 124, 297, 176, K); R.rect(294, 124, 296, 176, H('#5a3418')); R.rect(284, 174, 306, 178, K);
  R.rect(282, 110, 308, 120, K); R.rect(283, 111, 307, 119, H('#5a2a16')); R.rect(283, 111, 307, 112, H('#7a3a1e')); R.pset(295, 115, H('#c8a040'));
};
const j10 = (t) => {
  capa('j10', j10F);
  // las sombras de las nubes que cruzan el mapa y el haz de la ventana con motas
  for (let k = 0; k < 2; k++) { const cx = ((t * 9 + k * 180) % 400) - 60, cy = 70 + k * 50; for (let y = M10.y0; y <= M10.y1; y++) for (let x = Math.max(M10.x0, ri(cx - 50)); x <= Math.min(M10.x1, ri(cx + 50)); x++) { const d = ((x - cx) / 50) ** 2 + ((y - cy) / 26) ** 2; if (d < 1 && (1 - d) * 0.5 > di(x, y)) R.pset(x, y, mez(R.pget(x, y), H('#4a4038'), 0.18)); } }
  T.motas(R, t, 200, 318, 60, 170, 12, H('#fff0c8'));
  // las copias: cada una brilla en su monasterio y se apaga (humito) entre «stops copying» y «begins to die»
  COPIAS.forEach(([lon, lat], k) => { const x = ri(LX10(lon)), y = ri(LY10(lat)), apaga = @A(46.8) + (k / (COPIAS.length - 1)) * (@A(51.2) - @A(46.8)) + (hh(k, 1, 119) - 0.5) * 0.3, on = 1 - tramo(t, apaga, apaga + 0.35);
    R.rect(x - 2, y - 2, x + 2, y + 2, K); R.rect(x - 1, y - 1, x + 1, y + 1, on > 0.5 ? H('#8a3a1e') : H('#4a3a2a'));
    if (on > 0) { R.halo(x, y, 7 * on + Math.sin(t * 6 + k) * 0.8, [H('#c89a3a'), H('#f0d070')], 0.55 * on); R.pset(x, y - 1, H('#fff0a0')); }
    else { const u = tramo(t, apaga + 0.35, apaga + 1.6); if (u < 1) for (let j = 0; j < 4; j++) R.pset(ri(x + Math.sin(t * 4 + j + k) * 1.5), ri(y - 3 - u * 10 - j * 2), mez(H('#6a6058'), H('#c8bea8'), u)); } });
  // en «begins to die» el mapa entero se apaga un poco
  { const m = tramo(t, @A(50.9), @A(52.2)); if (m > 0) tiñe(M10.x0, M10.y0, M10.x1, M10.y1, H('#2a2018'), 0.3 * m); }
  // la araña que baja por su hilo en el rincón del marco
  { const y = ri(8 + (Math.sin(t * 0.7) + 1) * 8); R.linea(30, 0, 30, y, H('#c8c0b0')); R.disco(30, y + 1, 1, K); R.pset(28, y + 1, K); R.pset(32, y + 1, K); R.pset(28, y + 2 + (Math.floor(t * 4) % 2), K); R.pset(32, y + 2 + (Math.floor(t * 4 + 1) % 2), K); }
};

// ── J11 · el scriptorium bizantino (fondo local): el cronista copia unas pocas páginas de un libro grande (tres hojas que
// vuelan a su atril en «a few pages»); «800» en su palabra; en «And after that» cierra el libro ──
const j11F = () => {
  // la bóveda oscura con estrellas pintadas (solo en el centro) y los arcos sobre columnas
  for (let y = 0; y < 46; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#0e1430', '#141c40', '#1c2650', '#26305e'), 1.4 + y / 30 + (hh(x >> 3, y >> 3, 121) - 0.5) * 0.3, x, y));
  for (let k = 0; k < 18; k++) { const x = 180 + ri(hh(k, 1, 122) * 90), y = 16 + ri(hh(k, 2, 122) * 26); R.pset(x, y, H('#e0b840')); if (k % 3 === 0) { R.pset(x - 1, y, H('#a8862a')); R.pset(x + 1, y, H('#a8862a')); } }
  // el muro de oro (teselas) entre los arcos y las columnas de mármol
  for (let y = 46; y < 132; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#5a3e12', '#8a6420', '#b8902e', '#d8b040', '#f0d070'), 2 + (hh(x >> 1, y >> 1, 123) - 0.5) * 1.3 + ((x + (y >> 1)) % 4 === 0 ? -0.6 : 0) - (y - 46) / 120, x, y));
  const ARC = [[20, 86], [118, 202], [234, 300]];
  for (const [a, b] of ARC) { const cx = (a + b) / 2, r = (b - a) / 2;
    for (let y = 52; y < 132; y++) for (let x = a; x <= b; x++) { const dentro = y >= 52 + r * 0.6 ? true : Math.hypot(x - cx, (y - (52 + r * 0.6)) * 1.4) < r; if (!dentro) continue; const borde = Math.abs(Math.hypot(x - cx, (y - (52 + r * 0.6)) * 1.4) - r) < 1.5 && y < 52 + r * 0.6;
      R.pset(x, y, borde || x === a || x === b ? K : rampa(RAM('#1a1018', '#2a1a22', '#3a2630'), 1 + (y - 52) / 60, x, y)); } }
  // por el arco del centro: Constantinopla al atardecer, con la gran cúpula y el mar
  { const [a, b] = ARC[1]; for (let y = 60; y < 132; y++) for (let x = a + 2; x <= b - 2; x++) { if (R.pget(x, y) === K) continue; const cx = (a + b) / 2, r = (b - a) / 2; if (y < 52 + r * 0.6 && Math.hypot(x - cx, (y - (52 + r * 0.6)) * 1.4) > r - 2) continue;
      R.pset(x, y, y < 104 ? rampa(RAM('#3a3a7a', '#7a5a90', '#d8806a', '#f0b878'), (y - 60) / 13, x, y) : y < 112 ? rampa(RAM('#4a3a5a', '#5a4a6a'), hh(x >> 2, y, 124) * 1.5, x, y) : rampa(RAM('#2a3a6a', '#3a5080', '#6a7aa0'), 1 + (Math.sin(x * 0.5 + y) > 0.7 ? 1 : 0), x, y)); }
    const cx = 160; for (let y = 84; y < 106; y++) { const w = y < 96 ? ri(Math.sqrt(Math.max(0, 1 - ((96 - y) / 12) ** 2)) * 20) : 26; for (let x = cx - w; x <= cx + w; x++) R.pset(x, y, x === cx - w || x === cx + w ? H('#2a1e2e') : rampa(RAM('#3a2a3e', '#5a4256', '#7a5a6a'), 1.2 + (cx - x) / 20, x, y)); }
    for (const mx of [128, 192]) { R.rect(mx - 1, 82, mx + 1, 106, H('#3a2a3e')); R.pset(mx, 80, H('#3a2a3e')); }
    R.rect(158, 78, 162, 84, H('#e0b840')); for (let k = 0; k < 8; k++) R.pset(126 + k * 9, 100 + (k % 2) * 3, H('#ffc860')); }
  // las otras dos hornacinas: estantes con códices
  for (const [a, b] of [ARC[0], ARC[2]]) for (let s = 0; s < 3; s++) { const y = 92 + s * 14; R.rect(a + 6, y, b - 6, y + 2, H('#5a3418')); for (let k = 0; k < 7; k++) { const x = a + 8 + k * 8, h = 8 + ri(hh(k, s, a) * 4); R.rect(x, y - h, x + 6, y - 1, K); R.rect(x + 1, y - h + 1, x + 5, y - 1, [H('#6a2a2a'), H('#2a3a5a'), H('#5a4a1a'), H('#3a4a2a')][(k + s) % 4]); R.rect(x + 1, y - h + 3, x + 5, y - h + 3, H('#c8a040')); } }
  for (const x of [16, 90, 114, 206, 230, 304]) { R.rect(x - 4, 52, x + 4, 132, K); for (let y = 53; y < 132; y++) for (let xx = x - 3; xx <= x + 3; xx++) R.pset(xx, y, rampa(RAM('#8a8a96', '#b4b4be', '#d8d8e0', '#f4f4f8'), 2.2 - (xx - x) * 0.4 + (hh(xx, y >> 3, 125) > 0.8 ? -0.8 : 0), xx, y)); R.rect(x - 6, 48, x + 6, 53, K); R.rect(x - 5, 49, x + 5, 52, H('#d8b040')); }
  // el suelo de mármol (círculos y losas)
  for (let y = 132; y < 180; y++) for (let x = 0; x < 320; x++) { const gx = (x + 20) % 40 - 20, gy = (y - 132) % 24 - 12, circ = Math.abs(Math.hypot(gx, gy * 1.6) - 10) < 2;
    R.pset(x, y, y === 132 ? K : circ ? ((x >> 2) % 2 ? H('#7a2a3a') : H('#2a5a4a')) : rampa(RAM('#8a8478', '#a8a294', '#c4beb0', '#dcd8cc'), 2 + (hh(x >> 2, y >> 1, 126) - 0.5) * 0.9 + Math.sin(x * 0.2 + y * 0.5) * 0.25 - (gx === -20 || gy === -12 ? 0.8 : 0), x, y)); }
  // el atril del libro grande (a la izquierda del cronista)
  R.rect(108, 128, 112, 160, K); R.rect(109, 128, 111, 160, H('#5a3418')); R.rect(100, 160, 120, 163, K);
};
const j11Mesa = () => { R.poligono([[150, 132], [196, 126], [198, 132], [152, 138]], K); R.poligono([[152, 132], [195, 127], [196, 131], [153, 136]], H('#8a5630')); R.rect(170, 136, 174, 164, K); R.rect(171, 136, 173, 164, H('#5a3418')); R.rect(162, 162, 184, 165, K); };
const j11 = (t) => {
  capa('j11', j11F);
  // las lámparas colgadas que se mecen, el humo del incensario y la paloma del arco
  for (const [cx, k] of [[60, 0], [262, 1]]) { const s = Math.sin(t * 1.1 + k) * 3, x = ri(cx + s); R.disco(cx, 22, 2, H('#8a6420')); R.linea(cx, 22, x, 40, H('#c8a040')); R.rect(x - 7, 40, x + 7, 42, K); R.rect(x - 6, 40, x + 6, 41, H('#d8b040')); for (const dx of [-5, 0, 5]) { R.pset(x + dx, 39, H('#e8e0d0')); llamita(x + dx, 38, t, dx + k); } R.halo(x, 42, 16, [H('#8a6420'), H('#b8902e')], 0.3); }
  { const x = 236, y = 160; R.disco(x, y, 4, K); R.disco(x, y, 3, H('#c8a040')); R.linea(x, y - 4, x, y - 12, H('#8a6a2a')); for (let k = 0; k < 10; k++) { const v = (t * 0.35 + k / 10) % 1; R.pset(ri(x + Math.sin(t * 1.5 + k) * (2 + v * 6)), ri(y - 6 - v * 70), mez(H('#d8d0e0'), H('#8a6420'), v)); } }
  { const p = Math.sin(t * 2.5) > 0.4 ? 1 : 0, x = 186, y = 129; R.rect(x - 4, y - 3, x + 3, y, K); R.rect(x - 3, y - 2, x + 2, y - 1, H('#b8b8c8')); R.rect(x + 2, y - 6 + p, x + 5, y - 3 + p, K); R.pset(x + 3, y - 5 + p, H('#d8d8e0')); R.pset(x + 6, y - 4 + p, H('#e8a030')); }
  // un monje pasa al fondo, detrás de las columnas
  { const u = tramo(t, @A(52.4), @A(58.0)), x = ri(lerp(330, -20, u)); if (u > 0 && u < 1) { R.recorte([0, 0, 319, 131]); R.actor(EN.monjeEN, x, 131, t, { dir: -1, anda: true }); R.recorte(null);
    for (const cx of [16, 90, 114, 206, 230, 304]) if (Math.abs(cx - (x + 7)) < 12) for (let y = 104; y < 132; y++) for (let xx = cx - 3; xx <= cx + 3; xx++) R.pset(xx, y, rampa(RAM('#8a8a96', '#b4b4be', '#d8d8e0', '#f4f4f8'), 2.2 - (xx - cx) * 0.4, xx, y)); } }
  // el libro grande del atril y las tres hojas que vuelan al atril del cronista
  T.d_codice(R, 110, 128, { t, escala: 2, abierto: 1 });
  for (let k = 0; k < 3; k++) { const u = ease(tramo(t, @A(54.7) + k * 0.3, @A(55.5) + k * 0.3)); if (u <= 0) continue; const x = ri(lerp(118, 172 + k * 2, u)), y = ri(lerp(112, 124 - k, u) - Math.sin(u * Math.PI) * 18), w = u < 1 ? ri(Math.cos(t * 12 + k) * 3) : 4;
    R.rect(x - Math.abs(w) - 1, y - 6, x + Math.abs(w) + 1, y + 1, K); R.rect(x - Math.abs(w), y - 5, x + Math.abs(w), y, H('#ece0c0')); if (Math.abs(w) > 1) R.linea(x - Math.abs(w) + 1, y - 3, x + Math.abs(w) - 1, y - 3, H('#6a4a2a')); }
  // el cronista: copia, alza la cabeza en «800» y cierra el libro en «And after that»
  const cierra = tramo(t, @A(58.6), @A(59.1));
  sentado(EN.cronistaEN, 200, 148, t, { dir: -1, sostiene: cierra > 0 ? [176, 128] : [178 + ri(Math.sin(t * 3) * 3), 129], sonrisa: t > @A(57.4) && t < @A(58.4), ropa: H('#3a3a5a') });
  j11Mesa();
  T.d_codice(R, 172, 131, { t, escala: 1, abierto: 1 - cierra });
  if (cierra <= 0) { const s = ri(Math.sin(t * 20)); R.linea(177 + s, 128, 181 + s, 122, H('#e8e0d0')); }
  cifra('800', 238, 72, t, @A(57.45), { tam: 16 });
};

// ── J12 · el silencio (fondo local): el códice griego cerrado en su hornacina, a la vela; en «silence» la vela se apaga
// y queda la luna por la saetera; pasan los años: la telaraña crece, baja la araña y pasa un ratón ──
const j12F = () => {
  sillares(0, 0, 319, 179, RAM('#1a1c24', '#262a34', '#323846', '#424a5a', '#56607a'), 131, 9, (x, y) => Math.max(0, 1 - Math.hypot(x - 150, y - 120) / 220) * 1.4 - 0.5, 16);
  // la saetera con la luna
  R.rect(52, 26, 62, 84, K); for (let y = 27; y < 84; y++) for (let x = 53; x < 62; x++) R.pset(x, y, rampa(RAM('#0a1030', '#142050', '#1e3070'), (y - 27) / 24, x, y)); R.disco(57, 38, 3, H('#e8ecff')); R.pset(58, 37, H('#c8d0f0'));
  // la hornacina de la estantería, con códices cerrados y rollos
  R.rect(96, 60, 250, 150, K); for (let y = 61; y < 150; y++) for (let x = 97; x < 250; x++) R.pset(x, y, rampa(RAM('#0a0808', '#140e0c', '#1e1612'), 0.8 + (y - 61) / 60, x, y));
  R.rect(92, 150, 254, 156, K); R.rect(93, 151, 253, 153, H('#4a3a2a')); R.rect(93, 154, 253, 155, H('#2a1e16'));
  for (let k = 0; k < 6; k++) { const x = 102 + k * 9, h = 20 + ri(hh(k, 1, 132) * 8); R.rect(x, 150 - h, x + 7, 149, K); R.rect(x + 1, 151 - h, x + 6, 149, [H('#3a1e1a'), H('#1e2a3a'), H('#3a321a'), H('#2a2a1e')][k % 4]); R.rect(x + 1, 153 - h, x + 6, 153 - h, H('#6a5a2a')); }
  for (let k = 0; k < 5; k++) { const x = 216 + (k % 3) * 10, y = 146 - Math.floor(k / 3) * 8; R.disco(x, y, 4, K); R.disco(x, y, 3, H('#6a5a40')); R.pset(x, y, H('#2a2016')); }
  R.rect(0, 156, 319, 179, K); for (let y = 157; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(RAM('#121418', '#1a1e24', '#24282e'), 1 + (hh(x >> 2, y >> 1, 133) - 0.5), x, y));
  // la palmatoria (la vela va en la vida)
  R.rect(196, 146, 212, 149, K); R.rect(197, 147, 211, 148, H('#8a7a5a')); R.rect(202, 130, 206, 146, K); R.rect(203, 131, 205, 146, H('#e8e0c8'));
};
const j12 = (t) => {
  capa('j12', j12F);
  const apaga = @A(59.6), osc = ease(tramo(t, apaga, apaga + 2.2));
  // el códice griego cerrado (el último), con la luz de la vela que se apaga
  if (t < apaga + 0.4) { const f = 1 - tramo(t, apaga, apaga + 0.4); R.halo(204, 126, (46 + Math.sin(t * 11) * 2) * f, [H('#3a2a1a'), H('#5a3e22'), H('#8a5a2a')], 0.45 * f); if (f > 0.3) llama(204, 129, t, 0); }
  else { const u = tramo(t, apaga + 0.4, apaga + 3.4); for (let k = 0; k < 8; k++) { const v = (u + k / 8) % 1; if (u + k / 8 < 1) R.pset(ri(204 + Math.sin(t * 2 + k) * (1 + v * 4)), ri(128 - v * 40), mez(H('#a8a8b8'), H('#262a34'), v)); } }
  T.d_codice(R, 160, 150, { t, escala: 2, sombra: true });
  // la oscuridad que cae (queda el haz de la luna)
  if (osc > 0) tiñe(0, 0, 319, 179, H('#04060e'), 0.62 * osc);
  for (let y = 40; y < 156; y++) { const x0 = ri(60 + (y - 40) * 0.85); for (let x = x0; x < x0 + 18; x++) { const a = (1 - Math.abs(x - x0 - 9) / 9) * 0.22 * (0.4 + 0.6 * osc); if (a > di(x, y) * 0.3) R.pset(x, y, mez(R.pget(x, y), H('#a8b8e8'), a)); } }
  T.motas(R, t, 70, 170, 50, 150, 10, H('#a8b8e8'));
  // pasan los años: la telaraña crece en la esquina del libro y baja la araña; pasa un ratón
  const tela = tramo(t, @A(61.0), @A(64.5));
  if (tela > 0) { const cx = 130, cy = 108; for (let k = 0; k < 6; k++) { const a = Math.PI * 0.5 + k * 0.3, L = 28 * tela; R.linea(cx, cy, ri(cx + Math.cos(a) * L * 0.0 + (k - 2) * 6 * tela), ri(cy + L), H('#8a90a8')); }
    for (let r = 6; r < 28 * tela; r += 6) for (let k = 0; k < 5; k++) { const x = ri(cx + (k - 2) * 6 * r / 28), y = ri(cy + r); R.pset(x, y, H('#a8b0c8')); R.pset(x + 1, y + 1, H('#6a7088')); } }
  { const y = ri(60 + tramo(t, @A(61.5), @A(64.0)) * 40 + Math.sin(t * 2) * 2); if (t > @A(61.5)) { R.linea(176, 60, 176, y, H('#8a90a8')); R.disco(176, y + 1, 1, K); R.pset(174, y + 1, H('#3a3a4a')); R.pset(178, y + 1, H('#3a3a4a')); } }
  { const u = tramo(t, @A(62.6), @A(65.4)), x = ri(lerp(330, 150, u)); if (u > 0) raton(x, 156, t, -1); }
};
'''

AKS = r'''
// ═══ EN-AKSUM ═══════════════════════════════════════════════════════════════════════════════════════════════════
const ET = (o) => (t) => T.etiopia(R, t, o), ETD = (o, t) => T.etiopiaDelante(R, t, o);
// ── K1 · Aksum (etiopia·aksum·general): un viajero llega con su burro desde lejos («far to the south»); dos monjes van
// a la iglesia y, en «Christian», el diácono alza la cruz en la puerta y la cruz del tejado destella ──
const k1 = (t) => {
  const o = { encuadre: 'aksum' }; T.etiopia(R, t, o);
  // el viajero con su burro entra por la izquierda
  { const u = ease(tramo(t, @K(0.2), @K(4.0))), x = ri(lerp(-40, 70, u)), an = u > 0 && u < 1;
    { const bx = x - 22, y = 150, c = RAM('#3a3436', '#6a6266', '#8a8288'), p = an ? Math.floor(t * 5) % 2 : 0; R.rect(bx - 2, y - 16, bx + 18, y - 8, K); R.rect(bx - 1, y - 15, bx + 17, y - 9, c[1]); R.rect(bx - 1, y - 15, bx + 17, y - 14, c[2]);
      for (const i of [0, 3, 13, 16]) R.rect(bx + i + ((i < 8) === !!p ? 1 : 0), y - 8, bx + i + 1 + ((i < 8) === !!p ? 1 : 0), y, K); R.rect(bx + 16, y - 22, bx + 24, y - 14, K); R.rect(bx + 17, y - 21, bx + 23, y - 15, c[1]); R.rect(bx + 18, y - 27, bx + 19, y - 21, K);
      R.rect(bx + 2, y - 22, bx + 12, y - 15, K); R.rect(bx + 3, y - 21, bx + 11, y - 16, H('#a8843e')); R.rect(bx + 3, y - 21, bx + 11, y - 20, H('#c8a460')); R.linea(bx + 24, y - 18, x + 4, y - 16, H('#8a6a3a')); }
    R.actor(EN.aldeanoEN, x, 150, t, { dir: 1, anda: an, sonrisa: u >= 1 }); }
  // dos monjes cruzan hacia la iglesia; en «Christian» el diácono alza la cruz
  { const u = ease(tramo(t, @K(0.6), @K(3.8))); R.actor(EN.monjeEN, ri(lerp(96, 128, u)), 148, t, { dir: 1, anda: u > 0 && u < 1 }); R.actor(EN.monjeEN, ri(lerp(80, 110, u)), 151, t, { dir: 1, anda: u > 0 && u < 1, pal: { M: H('#c89a5a') } }); }
  const cr = t > @K(4.3);
  { const r = R.actor(EN.escribaEtEN, 146, 147, t, { dir: -1, sostiene: cr ? [144, 118] : true, sonrisa: cr });
    if (r && r.mano) { const [mx, my] = r.mano; R.rect(mx, my - 12, mx + 1, my + 2, K); R.rect(mx - 3, my - 9, mx + 4, my - 8, K); R.pset(mx, my - 12, H('#f0d070')); R.pset(mx + 1, my - 9, H('#f0d070')); if (cr) R.halo(mx, my - 9, 8 + Math.sin(t * 6), [H('#c8a040'), H('#f0d070')], 0.5); } }
  const g = pop(t, @K(4.35), 0.6); if (g > 0) { R.halo(144, 80, 14 * g, [H('#c8a040'), H('#fff0a0')], 0.7 * g); for (let k = 0; k < 4; k++) { const a = k * 1.57 + t; R.linea(144, 80, ri(144 + Math.cos(a) * 10 * g), ri(80 + Math.sin(a) * 10 * g), H('#fff8d0')); } }
  ETD(o, t);
};
// ── K2 · la sala de los traductores (etiopia·aksum·traductores): el de la izquierda lee el griego en voz alta y los
// renglones viajan como trazos de oro al libro en ge'ez, que el otro copia; en «Enoch travels with it» entra un
// tercero con el libro de Enoc y lo deja en la mesita, que brilla ──
const k2 = (t) => {
  const o = { encuadre: 'aksum', camara: 'traductores' }, d = T.etiopia(R, t, o) || {}, gr = d.griego || [122, 126], gz = d.geez || [190, 126];
  const lee = t > @K(6.6) && t < @K(11.3);
  R.actor(EN.monjeEN, 100, 150, t, { dir: 1, habla: lee && parp(t, 14), dedo: t > @K(6.8) && t < @K(7.6) });
  R.actor(EN.monjeEN, 212, 150, t, { dir: -1, sostiene: [gz[0] + 6, gz[1] + 2], pal: { M: H('#c89a5a') }, sonrisa: t > @K(10.1) });
  if (t > @K(6.9)) { const s = ri(Math.sin(t * 18)); R.linea(gz[0] + 6 + s, gz[1] + 2, gz[0] + 2 + s, gz[1] - 2, H('#e8e0d0')); }
  // los renglones viajan del griego al ge'ez (arcos de trazos de oro)
  for (let k = 0; k < 6; k++) { const a = @K(6.9) + k * 0.6, u = tramo(t, a, a + 1.1); if (u <= 0 || u >= 1) continue;
    { const v = u, x = ri(lerp(gr[0], gz[0], v)), y = ri(lerp(gr[1] - 8, gz[1] - 8, v) - Math.sin(v * Math.PI) * 26); R.halo(x, y, 9, [H('#8a6a2a'), H('#e0b840')], 0.45); }
    for (let i = 0; i < 7; i++) { const v = cl(u - i * 0.035, 0, 1), x = ri(lerp(gr[0], gz[0], v)), y = ri(lerp(gr[1] - 8, gz[1] - 8, v) - Math.sin(v * Math.PI) * 26); R.rect(x - 2, y - 1, x + 2, y + 1, K); R.rect(x - 1, y, x + 1, y, i === 0 ? H('#fff4b0') : H('#e0b840')); } }
  // el libro de Enoc entra en brazos de otro monje y se queda en la mesita
  const u = ease(tramo(t, @K(9.6), @K(10.9))), deja = t > @K(10.95), x = ri(lerp(300, 150, u));
  if (u > 0) { const sale = ease(tramo(t, @K(11.0), @K(12.4))), mx = deja ? ri(lerp(150, 300, sale)) : x; if (u < 1 || sale < 1) { if (mx > 270) R.recorte([0, 0, 296, 179]); const r = R.actor(EN.escribaEtEN, mx, 150, t, { dir: deja ? 1 : -1, anda: (u > 0 && u < 1) || (sale > 0 && sale < 1), sostiene: deja ? undefined : true, sonrisa: true }); R.recorte(null);
      if (!deja && r && r.mano) T.d_codice(R, r.mano[0], r.mano[1] + 6, { t, escala: 1 }); } }
  if (deja) { const b = 1 - tramo(t, @K(11.5), @K(12.4)) * 0.5; T.d_codice(R, 156, 138, { t, escala: 1, brillo: b }); }
  ETD(o, t);
};
// ── K3 · las tierras altas de Tigray (fondo local): a lo lejos, la amba de Debre Damo con su monasterio; el monje
// camina por la senda y Atom le sigue; en «Debra Damo» un rayo de sol enciende el monasterio ──
const k3F = () => {
  cieloT(0, 96, RAM('#4a5a7a', '#5a6c8c', '#6e82a0', '#8a9cb4', '#a8b8c8', '#c4ccd4'), [100, 60, 90, 0.6]);
  // los montes lejanos y la AMBA (meseta de paredes verticales) con el monasterio arriba
  for (let x = 0; x < 320; x++) { const y = ri(82 + Math.sin(x * 0.04) * 5 + Math.abs(Math.sin(x * 0.09 + 1)) * 6); for (let yy = y; yy < 112; yy++) R.pset(x, yy, rampa(RAM('#5a6478', '#6a7488', '#7e8698'), 1.6 + (hh(x >> 2, yy >> 2, 141) - 0.5) * 0.6, x, yy)); }
  for (let y = 58; y < 116; y++) for (let x = 170; x < 300; x++) { const l = 172 + ri(Math.max(0, (y - 64) * 0.18)) + ri(hh(1, y >> 2, 142) * 2), r2 = 296 - ri(Math.max(0, (y - 64) * 0.12)); if (x < l || x > r2) continue;
    const top = y < 62, col = (x * 3 + ri(hh(x >> 2, 1, 143) * 6)) % 7 === 0;
    R.pset(x, y, top ? (y === 58 ? K : H('#6a8a4a')) : rampa(RAM('#6a4a32', '#8a6040', '#a87850', '#c49264'), 2.2 - (x - 170) / 90 + (col ? -1 : 0) + (hh(x, y >> 3, 144) - 0.5) * 0.6 + ((y - 62) % 13 === 0 ? -0.7 : 0), x, y)); }
  R.rect(212, 50, 240, 58, K); R.rect(213, 51, 239, 57, H('#a8845a')); R.poligono([[210, 51], [226, 44], [242, 51]], K); R.poligono([[212, 50], [226, 45], [240, 50]], H('#6a4a2a')); R.rect(225, 36, 227, 44, H('#d8b040')); R.rect(222, 39, 230, 40, H('#d8b040'));
  for (const x of [190, 252, 272]) { R.disco(x, 56, 3, H('#2a4a2a')); R.pset(x - 1, 55, H('#4a6a3a')); } R.rect(244, 54, 254, 58, H('#8a6a4a'));
  // el valle de terrazas verdes con sus muros de piedra y las chozas redondas
  for (let y = 108; y < 180; y++) for (let x = 0; x < 320; x++) { const ter = Math.floor((y - 108 + Math.sin(x * 0.03) * 4) / 9), borde = ((y - 108 + ri(Math.sin(x * 0.03) * 4)) % 9) === 0;
    R.pset(x, y, borde ? H('#5a4a32') : rampa(RAM('#2a4a22', '#3a6a2a', '#4e8236', '#6a9a42', '#8ab45a'), 2.4 - ter * 0.15 + (hh(x >> 1, y >> 1, 145) - 0.5) * 0.9 + (ter % 2 ? 0.3 : -0.2), x, y)); }
  for (const [x, y] of [[40, 128], [74, 122], [276, 132]]) { for (let j = 0; j < 9; j++) R.rect(x - 7, y - j, x + 7, y - j, j % 3 === 0 ? H('#6a4a2a') : H('#9a7a4a')); R.poligono([[x - 10, y - 8], [x, y - 18], [x + 10, y - 8]], K); R.poligono([[x - 8, y - 9], [x, y - 16], [x + 8, y - 9]], H('#c8a860')); R.rect(x - 2, y - 5, x + 1, y, H('#2a1a10')); }
  // la senda de tierra de delante, piedras, euforbias candelabro y flores amarillas
  for (let y = 152; y < 172; y++) for (let x = 0; x < 320; x++) { const c = 160 + Math.sin(x * 0.02) * 3; if (Math.abs(y - c) < 7) R.pset(x, y, rampa(RAM('#7a5a3a', '#9a7a52', '#b8966a', '#d0ae84'), 2 + (hh(x >> 1, y, 146) - 0.5) * 1.2 - Math.abs(y - c) / 8, x, y)); }
  // dos acacias de copa plana (una a cada lado)
  for (const [x, b, s] of [[26, 170, 1], [292, 166, 0.85]]) { R.rect(x - 2, b - ri(34 * s), x + 1, b, K); R.rect(x - 1, b - ri(34 * s), x, b, H('#5a3a22')); R.linea(x, b - ri(30 * s), x - ri(14 * s), b - ri(42 * s), H('#4a2e1a')); R.linea(x, b - ri(28 * s), x + ri(16 * s), b - ri(44 * s), H('#4a2e1a'));
    for (let k = 0; k < 16; k++) { const dx = ri((hh(k, 1, x) - 0.5) * 50 * s), dy = ri(hh(k, 2, x) * 6 * s); R.disco(x + dx, b - ri(46 * s) + dy, 4, K); }
    for (let k = 0; k < 16; k++) { const dx = ri((hh(k, 1, x) - 0.5) * 50 * s), dy = ri(hh(k, 2, x) * 6 * s); R.disco(x + dx, b - ri(46 * s) + dy - 1, 3, H('#3a5a2a')); R.disco(x + dx - 1, b - ri(46 * s) + dy - 2, 1, H('#5a7a3a')); } }
  for (let k = 0; k < 40; k++) { const x = ri(hh(k, 1, 147) * 318), y = 168 + ri(hh(k, 2, 147) * 11); R.pset(x, y, H('#f0c830')); R.pset(x + 1, y, H('#e0a020')); R.pset(x, y + 1, H('#3a6a2a')); }
  for (const [x, y, r] of [[120, 176, 6], [210, 178, 8], [258, 174, 5]]) { R.disco(x, y, r + 1, K); R.disco(x, y, r, H('#7a7470')); R.disco(x - 2, y - 2, ri(r / 2), H('#a8a098')); }
};
const k3 = (t) => {
  capa('k3', k3F);
  nubes(t, [0, 16, 274, 46], [H('#e8ecf0'), H('#b8c0cc'), H('#8a94a4')], [[30, 28, 50, 1.6], [200, 34, 40, 1.1]]);
  nubes(t, [0, 46, 319, 80], [H('#dce0e8'), H('#a8b0bc'), H('#7a8494')], [[90, 56, 60, 2.6], [260, 66, 46, 3.3]]);
  for (let k = 0; k < 2; k++) pajaro(ri((k * 160 + t * 10) % 340 - 10), ri(70 + k * 9 + Math.sin(t + k) * 4), t, H('#2a2a30'), k);
  // el rayo de sol que enciende el monasterio en «Debra Damo»
  const sol = tramo(t, @K(16.6), @K(17.2)); if (sol > 0) { columna(226, 16, 0, 58, 0.55 * sol, t); R.halo(226, 50, 18 * sol, [H('#c8a060'), H('#f0d890')], 0.5 * sol); }
  // el humo de las chozas, las cabras que pacen y el labrador con sus bueyes
  for (const [x, y] of [[40, 108], [74, 102]]) for (let k = 0; k < 6; k++) { const v = (t * 0.4 + k / 6) % 1; R.pset(ri(x + Math.sin(t + k) * 2 + v * 8), ri(y - v * 30), mez(H('#c8c8d0'), H('#8a94a4'), v)); }
  cabra(150, 136, t, 1); cabra(176, 140, t + 1, -1);
  { const u = (t * 0.05) % 1, x = ri(lerp(96, 150, Math.abs(u * 2 - 1))); figurita(x, 128, t, H('#e8e0d0'), true); figurita(ri(250 - x * 0.3), 140, t + 0.5, H('#c87a3a'), true, 2); }
  // el monje camina por la senda con su bastón; Atom le sigue y en «Debra Damo» señala la meseta
  const u = tramo(t, @K(12.6), @K(17.8)), x = ri(lerp(10, 168, u));
  R.actor(EN.monjeEN, x, 162, t, { dir: 1, anda: u > 0 && u < 1 }); R.linea(x + 16, 140, x + 17, 162, H('#8a6a3a'));
  const au = tramo(t, @K(12.9), @K(16.6)), ax = ri(lerp(-14, 120, au));
  AT.atom(R, ax, 166, t, { dir: 1, pose: au < 1 ? 'camina' : t > @K(16.8) ? 'senala' : 'quieto', cara: t > @K(16.8) ? 'sorpresa' : 'sonrisa' });
};
// ── K4 · Debre Damo bajo la lluvia (etiopia·debredamo·general): el monje llega a la cuerda, la mira en «sheer cliffs» y
// sube en «climbing a leather rope»; GAG: Atom se agarra detrás, sube un poco y se queda colgado dando vueltas ──
const k4 = (t) => {
  const o = { encuadre: 'debredamo', monje: false }, d = T.etiopia(R, t, o) || {}, cu = d.cuerda || [162, 46, 150], cx = cu[0];
  // el monje llega, mira arriba y trepa
  const ll = ease(tramo(t, @K(18.0), @K(20.0))), sube = ease(tramo(t, @K(22.0), @K(23.9)));
  if (sube < 1) { const y = ri(lerp(150, 62, sube)), x = sube > 0 ? cx - 7 : ri(lerp(30, cx - 22, ll)); if (sube > 0.85) R.recorte([0, 46, 319, 179]);
    R.actor(EN.monjeEN, x, y, t, { dir: 1, anda: ll > 0 && ll < 1, brazos: sube > 0, dedo: t > @K(19.6) && t < @K(21.8) && sube === 0, sonrisa: t > @K(20.6) }); R.recorte(null); }
  // GAG: Atom se agarra a la cuerda, sube un poco y se queda colgado dando vueltas
  const llega = ease(tramo(t, @K(20.2), @K(22.6))), trepa = ease(tramo(t, @K(23.4), @K(23.9))), gira = t > @K(23.95);
  if (trepa <= 0) AT.atom(R, ri(lerp(-14, cx - 30, llega)), 150, t, { dir: 1, pose: llega < 1 ? 'camina' : 'piensa', cara: t > @K(22.2) ? 'sorpresa' : 'sonrisa' });
  else { const y = ri(lerp(150, 116, trepa)), dir = gira ? (Math.floor(t * 9) % 2 ? 1 : -1) : 1, s = gira ? ri(Math.sin(t * 9 * 3.14) * 2) : 0;
    AT.atom(R, cx + s, y, t, { dir, pose: 'brazos', cara: gira ? 'sorpresa' : 'normal' });
    if (gira) for (let k = 0; k < 2; k++) { const a0 = t * 10 + k * Math.PI; for (let i = 0; i < 9; i++) { const a = a0 - i * 0.16, px = ri(cx + Math.cos(a) * 15), py = ri(y - 12 + Math.sin(a) * 4); R.pset(px, py, i < 3 ? H('#ffffff') : H('#c8d8f0')); R.pset(px, py + 1, H('#6a7a9a')); } }
    if (gira) icono('?', cx + 20, y - 34, t, @K(24.2), H('#fff4c0'), 2);
    if (gira) for (let j = y - 40; j < y - 18; j += 3) R.pset(cx + (j % 6 === 0 ? 1 : -1), j, H('#3a2414')); }
  T.etiopiaDelante(R, t, o);
};
// ── K5 · la piel de cabra de cerca (fondo local): la mano escribe letra a letra con el cálamo el renglón de abajo; las
// tintas en sus cuernos; en «inks you made yourself» moja en la roja y escribe un renglón rojo; el mortero muele ──
const k5F = () => {
  sillares(0, 0, 319, 44, RAM('#2a2420', '#3a322c', '#4a4038', '#5a5044'), 151, 9, (x) => -0.4 + x / 600, 18);
  R.rect(0, 44, 319, 47, K);
  madera(0, 48, 319, 179, RAM('#1e120a', '#321e10', '#482c18', '#5e3c20', '#764e2a'), 152, 13, (x, y) => Math.max(0, 1 - Math.hypot(x - 30, y - 70) / 260) * 1.3 + (x > 240 ? (x - 240) / 160 : 0) - 0.5);
  // la piel de cabra: borde irregular, renglones pautados a punta seca y dos columnas ya escritas
  const P5 = RAM('#a88a5a', '#c8aa78', '#dcc294', '#ecd8b0', '#f6e8c8');
  for (let y = 56; y <= 172; y++) for (let x = 64; x <= 232; x++) { const bx = (x < 68 || x > 228) && hh(x, y >> 1, 153) > 0.5, by = (y < 60 || y > 168) && hh(x >> 1, y, 154) > 0.5; if (bx || by) continue;
    R.pset(x, y, rampa(P5, 3 + (hh(x >> 3, y >> 3, 155) - 0.5) * 0.9 + (hh(x, y, 156) > 0.93 ? -1 : 0) - (x > 200 ? (x - 200) / 80 : 0), x, y)); }
  for (let y = 68; y < 168; y += 7) for (let x = 74; x < 224; x += 2) R.pset(x, y, H('#c8aa78'));
  const fila = (x0, x1, y, roja, sem) => { let x = x0; while (x < x1) { const w = 2 + ri(hh(x, y, sem) * 3); for (let i = 0; i < w && x + i < x1; i++) { R.pset(x + i, y - 1, roja ? H('#b02a24') : H('#2a1e18')); if (hh(x + i, y, sem + 1) > 0.5) R.pset(x + i, y - 2, roja ? H('#b02a24') : H('#2a1e18')); if (hh(x + i, y, sem + 2) > 0.7) R.pset(x + i, y - 3, roja ? H('#b02a24') : H('#2a1e18')); } x += w + 2; } };
  for (let k = 0; k < 14; k++) fila(76, 144, 68 + k * 7, k === 0 || k === 5, 157);
  for (let k = 0; k < 10; k++) fila(154, 222, 68 + k * 7, k === 0 || k === 6, 158);
  // la miniatura de una cruz etíope entrelazada en el margen de abajo de la primera columna
  { const cx = 110, cy = 164; for (const [dx, dy] of [[0, -4], [0, 4], [-4, 0], [4, 0]]) { R.disco(cx + dx, cy + dy, 2, H('#b02a24')); R.pset(cx + dx, cy + dy, H('#e8c050')); } R.rect(cx - 1, cy - 1, cx + 1, cy + 1, H('#2a1e18')); }
  // la tablilla de los cuernos de tinta (negro y rojo), la piedra de moler con su ocre, el carbón y la pómez
  R.rect(244, 166, 300, 172, K); R.rect(245, 167, 299, 171, H('#5a3a22')); R.rect(245, 167, 299, 167, H('#7a5232'));
  for (const [x, c, boca] of [[258, RAM('#1a1210', '#2a2018', '#4a3a2a'), H('#0a0808')], [282, RAM('#3a1a10', '#6a3a1e', '#9a6a3a'), H('#b02a24')]]) { for (let j = 0; j < 24; j++) { const w = ri(5 - j * 0.13); for (let i = -w; i <= w; i++) R.pset(x + i + ri(j * 0.15), 166 - j, Math.abs(i) === w ? K : rampa(c, 1.4 - i * 0.3 + j * 0.03, x + i, 166 - j)); }
    R.rect(x - 1, 140, x + 7, 143, K); R.rect(x, 141, x + 6, 142, boca); }
  R.disco(30, 150, 13, K); R.disco(30, 150, 12, H('#6a6460')); R.disco(28, 148, 9, H('#8a847c')); R.disco(30, 150, 6, H('#a82a20')); R.disco(29, 149, 3, H('#c83a2a'));
  for (const [x, y, c] of [[252, 150, H('#1a1a1a')], [304, 152, H('#1a1a1a')], [296, 158, H('#a8402a')], [240, 156, H('#a8402a')]]) { R.disco(x, y, 3, K); R.disco(x, y, 2, c); R.pset(x - 1, y - 1, mez(c, H('#ffffff'), 0.3)); }
  R.rect(14, 170, 40, 178, K); R.rect(15, 171, 39, 177, H('#b8b0a0')); R.rect(16, 172, 24, 173, H('#d8d0c0'));
  // el candil de barro a la izquierda (la llama va en la vida), las bolsas de cuero y una cuerda
  candil(22, 80); R.rect(262, 64, 300, 100, K); for (let y = 65; y < 100; y++) for (let x = 263; x < 300; x++) R.pset(x, y, rampa(RAM('#3a200e', '#5a3418', '#7a4a24'), 1.6 + (hh(x >> 1, y >> 2, 163) - 0.5) - (x - 263) / 40, x, y)); R.rect(262, 72, 300, 74, H('#2a1408')); R.linea(281, 64, 281, 58, H('#c8a868'));
};
const k5 = (t) => {
  capa('k5', k5F);
  R.halo(39, 77, 60 + Math.sin(t * 9) * 3, [H('#321e10'), H('#482c18'), H('#5e3c20')], 0.35); llama(39, 78, t, 12);
  // la luz fría de la ventana con las sombras de las gotas que resbalan
  for (let k = 0; k < 10; k++) { const x = 238 + ri(hh(k, 1, 159) * 80), y = ri(((t * (20 + hh(k, 2, 159) * 30) + hh(k, 3, 159) * 200) % 200) - 20); for (let j = 0; j < 4; j++) if (y + j > 48) R.pset(x, y + j, mez(R.pget(x, y + j), H('#8aa0c0'), 0.35)); }
  // la mano escribe letra a letra el renglón negro (abajo de la 2.ª columna); en «inks» moja en la roja y escribe en rojo
  const negro = tramo(t, @K(25.3), @K(29.4)), moja = tramo(t, @K(29.5), @K(30.1)), rojo = tramo(t, @K(30.2), @K(31.2));
  const trazo = (x0, n, y, c) => { let x = x0, cnt = 0; while (cnt < n) { const w = 2 + ri(hh(x, y, 160) * 3); for (let i = 0; i < w; i++) { R.pset(x + i, y - 1, c); if (hh(x + i, y, 161) > 0.5) R.pset(x + i, y - 2, c); if (hh(x + i, y, 162) > 0.7) R.pset(x + i, y - 3, c); } x += w + 2; cnt++; } return x; };
  const xN = trazo(154, ri(negro * 13), 138, H('#2a1e18')), xR = trazo(154, ri(rojo * 9), 145, H('#b02a24'));
  let px = xN, py = 136;
  if (t > @K(29.45) && t < @K(30.2)) { const v = ease(Math.min(1, moja * 2)); px = ri(lerp(xN, 286, v)); py = ri(lerp(136, 141, v)); if (moja > 0.5) py = ri(141 + Math.sin((moja - 0.5) * 12.6) * 2); }
  else if (t >= @K(30.2)) { px = xR; py = 143; }
  px += ri(Math.sin(t * 25) * 0.8);
  if (negro > 0 && negro < 1 && t < @K(29.45)) R.pset(px, py, H('#4a3a2a'));
  T.brazo(R, px + 34, 214, px + 14, py + 10, '#e8e0d0', -1, { codo: [px + 30, 192] });
  R.linea(px + 6, py + 4, px, py, K); R.linea(px + 7, py + 3, px + 1, py - 1, H('#c8a868'));
  if (t > @K(29.75) && t < @K(30.1)) for (let k = 0; k < 3; k++) R.pset(285 + k, 139 - ri(Math.abs(Math.sin(t * 20 + k)) * 3), H('#e04a3a'));
  // el mortero muele (la mano de piedra da vueltas)
  { const a = t * 3, x = ri(30 + Math.cos(a) * 3), y = ri(148 + Math.sin(a) * 2); R.linea(x, y, x + 8, y - 14, K); R.linea(x + 1, y, x + 9, y - 14, H('#9a948c')); R.disco(x + 9, y - 15, 2, H('#9a948c')); }
};
// ── K6 · el taller del monje (etiopia·debredamo·taller, ÚLTIMO PLANO: lo congela en-canon): copia en su regazo mientras
// llueve; en «never» relampaguea a lo lejos y un estornino mojado entra por la ventana y se posa en el alféizar: el monje alza la vista y
// sonríe; el pájaro se sacude el agua; en «rest of the world» relampaguea (la ventana y el cuarto se encienden), el monje
// da un respingo y el pájaro se va volando; moja el cálamo en el rojo; en «that book» sigue copiando; en «almost ceased»
// sopla la tinta; abajo, un ratón entra a por una paja, la mordisquea junto al gato dormido y huye.
// Todo lo añadido acaba antes de 36,5 s: el último fotograma (TF_K6 = 36,733) es IDÉNTICO al que congela en-canon.
const K6O = { encuadre: 'debredamo', camara: 'taller' };
// un estornino soberbio de las tierras altas (azul brillante y pecho naranja; x, y = patas): ala que bate si vuela
const gorrion = (x, y, t, dir = 1, vuela = false) => { const X = (i) => ri(x + i * dir), c = H('#2a62b0'), cl = H('#e07a2a'), cs = H('#163a70');
  R.pset(X(-2), y - 2, cs); for (let i = -1; i <= 2; i++) { R.pset(X(i), y - 2, i < 1 ? c : cl); R.pset(X(i), y - 3, c); } R.pset(X(0), y - 1, cl); R.pset(X(1), y - 1, cl);
  R.pset(X(-3), y - 2, cs); R.pset(X(-3), y - 1, cs); R.pset(X(2), y - 4, H('#3aa0c8')); R.pset(X(2), y - 5, H('#3aa0c8')); R.pset(X(3), y - 5, H('#3aa0c8')); R.pset(X(3), y - 4, H('#f0e8a0')); R.pset(X(4), y - 4, K);
  if (vuela) { const a = Math.sin(t * 40) > 0; R.pset(X(0), y - 4 - (a ? 1 : 0), cs); R.pset(X(-1), y - 5 - (a ? 1 : 0), cs); R.pset(X(-1), y - 1 + (a ? 0 : 1), cs); }
  else { R.pset(X(0), y, K); R.pset(X(1), y, K); R.pset(X(-1), y - 3, cs); } };
const k6 = (t) => {
  T.etiopia(R, t, { ...K6O });
  const vivo = t < 36.5, rayo1 = t > @K(31.45) && t < @K(31.8), rayo = t > @K(33.26) && t < @K(33.62), mira = t > @K(31.4) && t < @K(33.0), moja = t > @K(33.6) && t < @K(34.3);
  // el gorrión: entra por la ventana en «never knowing», se posa, se sacude y en el relámpago se va
  if (vivo) { const ent = tramo(t, @K(31.8), @K(32.3)), sal = tramo(t, @K(33.3), @K(33.85));
    if (ent > 0 && sal < 1) {
      if (ent < 1) { const u = ease(ent); R.recorte([214, 46, 254, 92]); gorrion(ri(lerp(262, 240, u)), ri(lerp(56, 92, u) - Math.sin(u * Math.PI) * 6), t, -1, true); R.recorte(null); }
      else if (sal > 0) { const u = ease(sal); R.recorte([214, 46, 254, 92]); gorrion(ri(lerp(240, 222, u)), ri(lerp(92, 50, u)), t, -1, true); R.recorte(null); }
      else { const sac = t > @K(32.4) && t < @K(32.95), pica = Math.sin(t * 9) > 0.7 && !sac, dx = sac ? ri(Math.sin(t * 60)) : 0;
        gorrion(240 + dx, 92 + (pica ? 1 : 0), t, t > @K(32.6) ? 1 : -1);
        if (sac) for (let k = 0; k < 5; k++) { const v = ((t - @K(32.4)) * 3 + k / 5) % 1, a = k * 1.3; R.pset(ri(240 + Math.cos(a) * (3 + v * 7)), ri(88 - Math.sin(a) * 2 + v * 6), H('#b8d0e4')); } } } }
  // los relámpagos: la ventana en blanco y el cuarto, un instante, en luz fría; el primero, lejano, en «never» (la
  // tormenta mete al pájaro en casa); el segundo, encima, en «rest of the world» (dos destellos)
  const relampago = (f, rama) => { for (let y = 46; y <= 92; y++) for (let x = 214; x <= 254; x++) R.pset(x, y, mez(R.pget(x, y), H('#f4f8ff'), 0.75 * f));
    if (rama) { R.linea(236, 46, 232, 60, H('#ffffff')); R.linea(232, 60, 238, 70, H('#ffffff')); R.linea(238, 70, 234, 84, H('#e8f0ff')); }
    else { R.linea(246, 46, 244, 56, H('#ffffff')); R.linea(244, 56, 248, 62, H('#e8f0ff')); }
    tiñe(0, 15, 319, 179, H('#c8d8f0'), 0.16 * f); };
  if (rayo1 && vivo) relampago(t < @K(31.6) || t > @K(31.68) ? 0.7 : 0.3, false);
  if (rayo && vivo) relampago((t < @K(33.36) || (t > @K(33.44) && t < @K(33.54))) ? 1 : 0.4, true);
  // el monje: alza la vista al pájaro, respinga con el trueno, moja en el rojo, copia y sopla la tinta
  const sopla = vivo && t > @K(34.75) && t < @K(35.35), sorp = vivo && t > @K(33.26) && t < @K(33.7);
  const om = { dir: 1, sonrisa: (mira || t > @K(35.4)) && !sorp, sostiene: moja ? [166, 132] : [146, 140], ropa: H('#c8a86a') };
  if (sorp) { om.sorpresa = true; om.salto = t < @K(33.45) ? 1 : 0; } if (sopla) om.habla = parp(t, 10);
  sentado(EN.monjeEN, 132, 141, t, om);
  if (!moja) { const s = ri(Math.sin(t * 16)); R.linea(146 + s, 140, 150 + s, 135, H('#e8d8b0')); }
  if (sopla) for (let k = 0; k < 4; k++) { const v = ((t - @K(34.75)) * 2.2 + k / 4) % 1; R.pset(ri(146 + v * 8), ri(128 + v * 9 + Math.sin(v * 9 + k) * 1.5), mez(H('#e8eef4'), H('#8a7a6a'), v)); }
  // el ratón: entra por la derecha, mordisquea una paja junto al gato dormido y huye antes de que despierte
  if (vivo) { const ve = ease(tramo(t, @K(33.4), @K(34.1))), hu = tramo(t, @K(35.85), @K(36.48));
    if (ve > 0 && hu < 1) { const x = hu > 0 ? ri(lerp(226, 336, hu)) : ri(lerp(336, 226, ve)), dir = hu > 0 ? 1 : -1, come = ve >= 1 && hu <= 0;
      raton(x, 174 + (come && Math.sin(t * 22) > 0 ? 1 : 0), t, dir);
      if (hu <= 0) { R.linea(x - 7, 174, x - 3, 173, H('#d8b868')); R.pset(x - 8, 175, H('#b89848')); }
      else { R.linea(x + 4, 172, x + 8, 171, H('#d8b868')); }
      if (hu > 0 && hu < 0.4) icono('!', x - 2, 160, t, @K(35.85), H('#fff4c0'), 1); } }
  T.etiopiaDelante(R, t, { ...K6O, rodillas: [141, 157], copia: 0.3 + 0.6 * tramo(t, @K(31.2), @K(36.6)) });
};
'''

CAN = r'''
// ═══ EN-CANON (PAUSA) ═══════════════════════════════════════════════════════════════════════════════════════════
// los instantes congelados de cada plano (en segundos de su escena: en-aksum o en-judas)
const TF_K6 = 36.733, TF_K2 = 12.0, TF_K1 = 5.8, TF_K3 = 17.4, TF_K4 = 21.6, TF_J11 = 56.5, TF_K5 = 28.6, TF_J4 = 19.6;
const VOZC = [[@C(0.2), @C(2.95)], [@C(5.1), @C(11.1)], [@C(11.8), @C(16.2)], [@C(16.8), @C(20.4)], [@C(21.9), @C(24.2)], [@C(24.6), @C(29.7)], [@C(30.6), @C(34.9)], [@C(35.6), @C(41.1)]];
const hablaC = (t) => (VOZC.some(([a, b]) => t > a && t < b) && Math.sin(t * 17) > -0.2 ? 1 : 0);
const congela = (f, tf, u = 1) => { f(tf); AT.pausa(R, u); vin(u); };
// las Biblias en fila (T.pausa 'biblias'); hasta: cuántas se ven (0–6, se revela de izquierda a derecha)
const BBX = 196, BBY = 168;
// el centro de la Biblia i (0–4) y sus números a dos alturas, con un hilo hasta el lomo, para que no se pisen
const BXi = (i) => [BBX - 59, BBX - 46, BBX - 31, BBX - 15, BBX + 1][i];
const numerosB = (t, L) => L.forEach(([i, n, a]) => { if (t < a) return; const x = BXi(i), y = BBY - 70 - (i % 2) * 14 - ri(pop(t, a, 0.25) * 3); R.linea(x, y + 9, x, BBY - 34, H('#e8e0c8')); R.numero(String(n), x, y, { centro: true }); });
const biblias = (t, hasta, o = {}) => { const x1 = hasta >= 6 ? 319 : ri(BBX - 64 + hasta * 15.5); R.recorte([0, 0, Math.max(0, x1), 179]); const r = T.pausa(R, BBX, BBY, t, { cual: 'biblias', ...o }); R.recorte(null); return r; };

// ── Q1 · el taller congelado (costura con el último fotograma de en-aksum): entra Atom y en «key» saca una llave de
// oro que brilla; en «mystery», «?» ──
const q1 = (t) => {
  congela(k6, TF_K6, ease(tramo(t, 0, 0.35)));
  const u = ease(tramo(t, @C(0.3), @C(1.6))), x = ri(lerp(350, 236, u)), saca = t > @C(2.1);
  const a = AT.atom(R, x, 176, t, { s: 2, dir: -1, pose: u < 1 ? 'camina' : saca ? 'sostiene' : 'quieto', cara: saca ? 'sonrisa' : 'normal', habla: hablaC(t) });
  if (saca && a && a.mano) llave(a.mano[0] - 2, a.mano[1] - 2 - ri(pop(t, @C(2.1), 0.3) * 4), -1, tramo(t, @C(2.1), @C(2.6)), t);
  icono('?', 200, 96, t, @C(2.9), H('#fff4c0'), 3);
};
// ── Q2 · la sala de los traductores congelada: una urna de votar; en «never» Atom niega con la cabeza; las papeletas caen
// en «voted in secret», los libros saltan dentro y fuera en «went into… taken out» y al final, una «X» roja ──
const urna = (x, y, t) => { R.rect(x - 22, y - 34, x + 22, y, K); for (let j = y - 33; j < y; j++) for (let i = x - 21; i <= x + 21; i++) R.pset(i, j, rampa(RAM('#4a2a14', '#6a3e1e', '#8a5630', '#a8703e'), 2.4 - (i - x + 21) / 22 + ((j - y) % 8 === 0 ? -0.8 : 0), i, j));
  R.rect(x - 24, y - 38, x + 24, y - 33, K); R.rect(x - 23, y - 37, x + 23, y - 35, H('#c8904a')); R.rect(x - 8, y - 37, x + 8, y - 35, K); R.rect(x - 4, y - 24, x + 4, y - 16, H('#c8a040')); R.disco(x, y - 20, 2, K); };
const q2 = (t) => {
  congela(k2, TF_K2);
  const ux = 168, uy = 170; urna(ux, uy, t);
  for (let k = 0; k < 5; k++) { const u = tramo(t, @C(6.6) + k * 0.28, @C(7.1) + k * 0.28); if (u <= 0 || u >= 1) continue; const x = ri(ux - 30 + k * 12 + (ux - (ux - 30 + k * 12)) * u), y = ri(lerp(70, uy - 37, u) - Math.sin(u * Math.PI) * 10); R.rect(x - 4, y - 3, x + 4, y + 3, K); R.rect(x - 3, y - 2, x + 3, y + 2, H('#f4f0e4')); R.linea(x - 2, y, x + 2, y, H('#8a8a8a')); }
  // los libros saltan dentro y fuera
  const libro = (x, y, c) => { R.rect(x - 6, y - 9, x + 6, y, K); R.rect(x - 5, y - 8, x + 5, y - 1, c); R.rect(x - 5, y - 8, x - 4, y - 1, mez(c, H('#ffffff'), 0.3)); R.pset(x, y - 5, H('#e8c050')); };
  for (let k = 0; k < 3; k++) { const ent = tramo(t, @C(8.6) + k * 0.25, @C(9.2) + k * 0.25), sal = tramo(t, @C(10.5) + k * 0.2, @C(11.1) + k * 0.2), c = [H('#7a2a22'), H('#2a4a7a'), H('#3a6a2a')][k];
    if (ent > 0 && ent < 1) libro(ri(lerp(110 + k * 14, ux, ent)), ri(lerp(150, uy - 36, ent) - Math.sin(ent * Math.PI) * 26), c);
    if (sal > 0) libro(ri(lerp(ux, 226 + k * 16, sal)), ri(lerp(uy - 36, 172, sal) - Math.sin(sal * Math.PI) * 30), c); }
  const no = t > @C(5.3) && t < @C(6.3);
  AT.atom(R, 74, 176, t, { s: 2, dir: no ? (Math.floor(t * 8) % 2 ? 1 : -1) : 1, pose: t > @C(8.5) ? 'senala' : 'quieto', cara: no ? 'triste' : 'normal', habla: hablaC(t) });
  if (t > @C(11.1)) { const s = 1 + pop(t, @C(11.1), 0.3) * 0.4; for (let w = -2; w <= 2; w++) { R.linea(ri(ux - 26 * s), ri(uy - 50 * s) + w, ri(ux + 26 * s), ri(uy + 4) + w, w === -2 || w === 2 ? K : H('#e83a2a')); R.linea(ri(ux + 26 * s), ri(uy - 50 * s) + w, ri(ux - 26 * s), ri(uy + 4) + w, w === -2 || w === 2 ? K : H('#e83a2a')); } }
};
// ── Q3 · Aksum congelada: tres iglesitas (tres comunidades); a cada una le llegan, volando, los libros que le llegaron
// (distintos en cada una) y Atom las señala ──
const iglesita = (x, y, c) => { R.rect(x - 16, y - 24, x + 16, y, K); R.rect(x - 15, y - 23, x + 15, y - 1, c[1]); R.rect(x - 15, y - 23, x - 12, y - 1, c[2]); R.poligono([[x - 19, y - 23], [x, y - 38], [x + 19, y - 23]], K); R.poligono([[x - 16, y - 24], [x, y - 36], [x + 16, y - 24]], c[0]);
  R.rect(x - 1, y - 46, x + 1, y - 38, H('#e8c050')); R.rect(x - 4, y - 43, x + 4, y - 42, H('#e8c050')); R.rect(x - 6, y - 16, x + 6, y - 1, K); R.rect(x - 5, y - 15, x + 5, y - 1, H('#2a1a10')); };
const q3 = (t) => {
  congela(k1, TF_K1);
  const IG = [[124, RAM('#8a3a2a', '#e8dcc4', '#ffffff'), 3, H('#7a2a22')], [190, RAM('#3a5a2a', '#d8ccb0', '#f0e8d8'), 5, H('#2a4a7a')], [256, RAM('#2a3a6a', '#e0d0b0', '#f8f0e0'), 4, H('#5a4a1a')]];
  IG.forEach(([x, c, n, lc], i) => { iglesita(x, 170, c); for (let k = 0; k < n; k++) { const a = @C(12.2) + i * 0.6 + k * 0.32, u = ease(tramo(t, a, a + 0.6)); if (u <= 0) continue; const tx = x - 4 + (k % 3) * 4, ty = 168 - Math.floor(k / 3) * 4 - (k % 3 === 1 ? 0 : 0);
    const bx = ri(lerp(30, tx, u)), by = ri(lerp(60, ty, u) - Math.sin(u * Math.PI) * 30); R.rect(bx - 2, by - 3, bx + 2, by, K); R.rect(bx - 1, by - 2, bx + 1, by - 1, [lc, H('#7a2a22'), H('#3a6a2a'), H('#6a3a6a'), H('#2a4a7a')][k % 5]); }
    if (t > @C(15.2)) R.numero(String(n), x, 118 - ri(pop(t, @C(15.2) + i * 0.15, 0.3) * 3), { centro: true }); });
  AT.atom(R, 48, 176, t, { s: 2, dir: 1, pose: t > @C(12.0) && t < @C(15.0) ? 'senala' : 'brazos', cara: 'sonrisa', habla: hablaC(t) });
};
// ── Q4 · las tierras altas congeladas: tres listas (tiras de pergamino con sus rayas de color) que crecen despacio y se
// quedan cada una de un largo distinto en «differently» ──
const q4 = (t) => {
  congela(k3, TF_K3);
  const L = [[150, 0.62, H('#7a2a22')], [196, 0.9, H('#2a4a7a')], [242, 1.0, H('#3a6a2a')]];
  L.forEach(([x, fin, c], i) => { const u = ease(tramo(t, @C(16.9) + i * 0.25, @C(19.0) + i * 0.5)) * fin, h = ri(16 + u * 100), y0 = 160 - h;
    R.rect(x - 15, y0 - 6, x + 15, y0 - 1, K); R.rect(x - 14, y0 - 5, x + 14, y0 - 2, H('#c8a868')); R.disco(x - 15, y0 - 3, 3, K); R.disco(x + 15, y0 - 3, 3, K);
    R.rect(x - 12, y0, x + 12, 160, K); for (let y = y0 + 1; y < 160; y++) for (let xx = x - 11; xx <= x + 11; xx++) R.pset(xx, y, rampa(RAM('#c8aa78', '#dcc294', '#ecd8b0', '#f6e8c8'), 2.4 + (hh(xx >> 2, y >> 2, 170 + i) - 0.5) * 0.7, xx, y));
    for (let y = y0 + 5, k = 0; y < 156; y += 6, k++) { R.rect(x - 9, y, x - 7, y + 1, c); R.rect(x - 5, y, x + 4 + ri(hh(k, i, 171) * 5), y, H('#4a3a2a')); }
    R.rect(x - 15, 160, x + 15, 165, K); R.rect(x - 14, 161, x + 14, 164, H('#c8a868')); });
  AT.atom(R, 66, 176, t, { s: 2, dir: 1, pose: t > @C(17.6) && t < @C(19.4) ? 'senala' : 'piensa', cara: t > @C(19.2) ? 'sonrisa' : 'normal', habla: hablaC(t) });
};
// ── Q5 · Debre Damo congelado: Atom pone en fila las Biblias, una a una; en «one Bible» una, en «several» todas ──
const q5 = (t) => {
  congela(k4, TF_K4);
  const n = t < @C(23.0) ? 0 : t < @C(23.9) ? 1 : 1 + ri(tramo(t, @C(23.9), @C(24.6)) * 4);
  biblias(t, n);
  AT.atom(R, 70, 176, t, { s: 2, dir: 1, pose: t < @C(22.6) ? 'quieto' : 'senala', cara: t > @C(24.2) ? 'sonrisa' : 'normal', habla: hablaC(t) });
  if (n > 0 && n < 5) R.halo(ri(BBX - 56 + (n - 1) * 15.5), BBY - 20, 10, [H('#8a7a3a'), H('#f0d070')], 0.3);
};
// ── Q6 · el scriptorium bizantino congelado: los números de cada Biblia (hebrea 24, católica 73, protestante 66); Atom
// se acerca y lanza el librito de Enoc a cada una: rebota («X») en «include», en «Catholic» y en «Protestant»; en
// «neither» niega con la cabeza; en «ones» lo abraza, triste, y retrocede ──
const q6 = (t) => {
  congela(j11, TF_J11);
  biblias(t, 5);
  // Atom se acerca a la fila y lanza el librito de Enoc a cada Biblia; rebota en cada una y vuelve a su mano
  const TIRO = [[@C(26.0), @C(26.44), @C(26.85)], [@C(28.25), @C(28.68), @C(28.98)], [@C(29.0), @C(29.42), @C(29.85)]];
  const ax = ri(lerp(70, 98, ease(tramo(t, @C(25.6), @C(26.0)))) - lerp(0, 8, ease(tramo(t, @C(29.9), @C(30.35)))));
  const anda = (t > @C(25.6) && t < @C(26.0)) || (t > @C(29.9) && t < @C(30.35));
  const vuela = TIRO.findIndex(([a, , c]) => t > a && t < c);
  const no = t > @C(27.84) && t < @C(28.2);
  const mano = [ax + 12, 172];   // donde queda el librito cuando Atom lo sostiene (a escala 2): arranque y vuelta del vuelo
  if (vuela >= 0) {
    const [a, b, c] = TIRO[vuela], X = BXi(vuela), Y = 116;
    let x, y;
    if (t < b) { const u = ease(tramo(t, a, b)); x = lerp(mano[0], X, u); y = lerp(mano[1], Y, u) - Math.sin(u * Math.PI) * 22; }
    else { const u = tramo(t, b, c); x = lerp(X, mano[0], u) - Math.sin(u * Math.PI) * 4; y = lerp(Y, mano[1], u) - Math.sin(u * Math.PI) * 30 + (u < 0.15 ? -2 : 0); }
    T.d_codice(R, ri(x), ri(y), { t, escala: 1 });
    if (t > b && t < b + 0.3) chispas(X, Y - 6, 14, 10, t, 7, H('#fff4c0'), 9 + vuela);
  }
  numerosB(t, [[0, 24, @C(25.5)], [1, 73, @C(28.4)], [2, 66, @C(29.1)]]);
  TIRO.forEach(([, b], i) => { if (t > b) icono('X', BXi(i) - 5, BBY - 36, t, b, H('#e84a3a'), 2); });
  const triste = t > @C(29.85);
  const a = AT.atom(R, ax, 176, t, { s: 2, dir: no ? (Math.floor(t * 8) % 2 ? 1 : -1) : 1, pose: anda ? 'camina' : vuela >= 0 ? 'senala' : 'sostiene', cara: triste ? 'triste' : vuela >= 0 && t > TIRO[vuela][1] ? 'sorpresa' : 'normal', habla: hablaC(t) });
  if (vuela < 0 && a && a.mano) T.d_codice(R, a.mano[0] + 2, a.mano[1] + 6 + (triste ? 2 : 0), { t, escala: 1 });
};
// ── Q7 · la piel de cabra congelada: la Biblia etíope, la más gruesa, se levanta y brilla en «Ethiopian»; «81» en
// «broadest»; el visto bueno en «does» ──
const q7 = (t) => {
  congela(k5, TF_K5);
  const g = tramo(t, @C(31.5), @C(32.4));
  biblias(t, 6, { gruesa: g }); numerosB(t, [[0, 24, 0], [1, 73, 0], [2, 66, 0]]);
  if (t > @C(33.8)) R.numero('81', BBX + 36, BBY - 76 - ri(pop(t, @C(33.8), 0.3) * 4), { centro: true, tam: 16 });
  if (t > @C(34.9)) T.visto(R, BBX + 66, BBY - 70, 2);
  AT.atom(R, 66, 176, t, { s: 2, dir: 1, pose: t > @C(34.9) ? 'brazos' : 'senala', cara: t > @C(31.8) ? 'sonrisa' : 'normal', habla: hablaC(t) });
};
// ── Q8 · la casa congelada de los primeros cristianos: GAG de la receta de la abuela: dos libros de recetas de dos ramas
// de la familia; en «grandma's recipe» brilla la estrella del de la izquierda y Atom se relame; en «loses it» mira el
// de la derecha: una mancha; se lleva las manos a la cabeza ──
const q8 = (t) => {
  congela(j4, TF_J4);
  const r = T.pausa(R, 196, 170, t, { cual: 'biblias', recetas: true });
  const izq = t > @C(37.6) && t < @C(39.9), der = t > @C(40.0);
  if (izq) R.halo(162, 130, 22, [H('#8a7a3a'), H('#f0d070')], 0.35 * (0.7 + 0.3 * Math.sin(t * 6)));
  AT.atom(R, ri(lerp(58, 64, tramo(t, @C(39.8), @C(40.3)))), 176, t, { s: 2, dir: 1, pose: der ? (t > @C(40.8) ? 'brazos' : 'senala') : izq ? 'senala' : 'quieto', cara: der ? 'sorpresa' : izq ? 'sonrisa' : 'normal', habla: hablaC(t) });
  icono('!', 234, 108, t, @C(40.8), H('#ffe890'), 3);
};
'''

CAB_JUD = r'''// en-judas (frases 13–14; sin cartela; años 90 → 200 → 420 → 800). Doce planos, todos con fondo local, con su corte en
// la palabra de la voz inglesa:
// 1 · El patio de una casa de los primeros cristianos al atardecer: entran los vecinos y llega el mensajero con la carta.
// 2 · «a very short letter»: la mesa con el rollo grande de Enoc; llega la carta corta de Judas y en «copies a line» la
//   luz de un renglón viaja a la carta y la mano lo copia palabra a palabra.
// 3 · «Behold»: un pastor ve llegar ríos de lucecitas sobre los montes; «10000» en «ten thousands».
// 4 · «Imagine»: dentro de la casa, uno lee la carta en voz alta y los demás, sentados en la estera, asienten en «nodding».
// 5 · «because»: la mano encaja el rollo de Enoc entre los de los profetas en «Enoch»; en «prophet» brilla su etiqueta
//   de oro y se encienden en ola las demás; dos palmaditas en «so much so». El ratón sale de la cesta y cruza el suelo.
// 6 · «a writer from Carthage»: Tertuliano escribe en su terraza sobre el puerto circular; alza el dedo en su nombre y
//   en un globo Noé mete el libro en el arca en «saved»; en «flood» sube el agua.
// 7 · «But 200 years later»: Hipona; en «the wind has changed» el viento se da la vuelta; sale Agustín y la gente se
//   acerca en «most influential».
// 8 · «writes»: Agustín coge el libro en «Enoch», brilla en «inspired», frunce el ceño en «but» y «?» en «sure».
// 9 · «and that the Jews»: la caja de rollos con la menorá brilla; «X» en «never kept»; la mano aparta el libro.
// 10 · «copying»: el mapa del Occidente; las copias se apagan una a una hasta «begins to die».
// 11 · «until»: el cronista bizantino copia unas pocas hojas; «800»; cierra el libro en «And after that».
// 12 · «silence»: la vela se apaga y cae la oscuridad; pasan los años (telaraña, araña, ratón).'''
CAB_AKS = r'''// en-aksum (frase 15; sin cartela; años 340 → 480 → 600). Seis planos:
// 1 · Aksum (etiopia·aksum·general): llega un viajero con su burro; en «Christian» el diácono alza la cruz.
// 2 · «monks translate» (traductores): los renglones viajan del griego al ge'ez; en «Enoch travels with it» entra el
//   libro de Enoc y se queda en la mesita, brillando.
// 3 · «Now picture yourself» (fondo local): la senda de las tierras altas con la amba al fondo; el monje camina y Atom le
//   sigue; en «Debra Damo» un rayo de sol enciende el monasterio.
// 4 · «on top of a flat mountain» (etiopia·debredamo): el monje llega a la cuerda y sube en «climbing a leather rope»;
//   GAG: Atom se agarra detrás y se queda colgado dando vueltas.
// 5 · «Spending the rainy season» (fondo local): la piel de cabra de cerca; la mano escribe letra a letra y en «inks»
//   moja en el cuerno rojo.
// 6 · «never knowing» (etiopia·debredamo·taller, ÚLTIMO PLANO): el monje copia mientras llueve; en «never» relampaguea y un estornino
//   mojado se posa en la ventana y el monje alza la vista y sonríe; en «rest of the world» relampaguea, respinga y el
//   pájaro se va; moja en el rojo, copia y sopla la tinta en «almost ceased»; un ratón roba una paja junto al gato dormido
//   (todo acaba antes de 36,5 s: el último fotograma, que congela en-canon, no cambia).'''
CAB_CAN = r'''// en-canon (frase 16, PAUSA «fíjate»): planos de en-aksum y en-judas congelados en gris azulado con viñeta (las mismas
// funciones) y Atom al doble, a color.
// 1 · El taller congelado (costura con el último fotograma de en-aksum; gris y viñeta en 0,35 s): Atom saca una llave de
//   oro en «key»; «?» en «mystery».  2 · Los traductores congelados: la urna; Atom niega en «never»; papeletas, libros que
//   entran y salen, «X» roja.  3 · Aksum congelada: tres iglesitas reciben libros distintos (3, 5, 4).  4 · La senda
//   congelada: tres listas crecen y se quedan de largos distintos.  5 · Debre Damo congelado: Atom pone en fila las Biblias
//   («one Bible», «several»).  6 · El scriptorium congelado: 24, 73, 66; Atom lanza el librito de Enoc a cada una y
//   rebota con su «X»; niega en «neither» y lo abraza, triste, en «ones».  7 · La piel
//   congelada: la etíope se levanta y brilla, «81», visto bueno en «does».  8 · La casa congelada: GAG de la receta de la
//   abuela: la estrella en un libro y la mancha en el otro.'''

JUD_RODAR = r'''
const año = (t) => t < @J(23.75) ? 90 : t < @A(30.7) ? 200 : t < @A(46.7) ? 420 : t < @A(52.4) ? ri(lerp(430, 780, tramo(t, @A(46.7), @A(52.2)))) : 800;
const efectos = [[@J(0.4), 'pasos'], [@J(2.6), 'puerta'], [@J(4.7), 'papel'], [@J(8.0), 'brillo'], [@J(9.1), 'lapiz'], [@J(12.45), 'pop'], [@J(15.6), 'papel'],
  [@J(20.4), 'papel'], [@J(21.08), 'golpecito'], [@J(21.75), 'brillo'], [@J(22.62), 'toc'], [@J(26.8), 'pop'], [@J(27.4), 'lluvia'], [@J(29.2), 'golpecito'], [@J(29.8), 'ola'], [@A(32.4), 'rafaga'], [@A(33.3), 'pasos'], [@A(37.0), 'papel'],
  [@A(38.4), 'brillo'], [@A(41.5), 'pop'], [@A(43.9), 'tic'], [@A(45.6), 'papel'], [@A(47.0), 'tic'], [@A(48.5), 'viento'], [@A(54.8), 'papel'], [@A(56.0), 'lapiz'], [@A(57.45), 'pop'], [@A(58.7), 'golpecito'], [@A(59.7), 'whoosh']];
T.rodar(E, R, [[0, j1], [@J(4.42), j2], [@J(10.9), j3], [@J(14.8), j4], [@J(20.0), j5], [@J(23.75), j6], [@A(30.7), j7], [@A(36.6), j8], [@A(42.9), j9], [@A(46.7), j10], [@A(52.4), j11], [@A(59.2), j12]], { efectos, año });
'''
AKS_RODAR = r'''
const año = (t) => t < @K(6.5) ? 340 : t < @K(12.6) ? 480 : 600;
const efectos = [[@K(0.8), 'pasos'], [@K(4.4), 'campana'], [@K(7.2), 'brillo'], [@K(9.8), 'pasos'], [@K(11.0), 'brillo'], [@K(13.0), 'pasos'], [@K(16.7), 'brillo'],
  [@K(18.2), 'lluvia'], [@K(22.1), 'cuelga'], [@K(23.95), 'boing'], [@K(25.4), 'lapiz'], [@K(29.8), 'burbujas'], [@K(30.3), 'lapiz'], [@K(31.75), 'trueno'], [@K(33.3), 'trueno']];
T.rodar(E, R, [[0, k1], [@K(6.5), k2], [@K(12.6), k3], [@K(17.95), k4], [@K(25.0), k5], [@K(31.25), k6]], { efectos, año });
'''
CAN_RODAR = r'''
const efectos = [[@C(0.4), 'pasos'], [@C(2.1), 'brillo'], [@C(2.9), 'pop'], [@C(6.7), 'papel'], [@C(8.7), 'pop'], [@C(10.6), 'pop'], [@C(11.1), 'sello'], [@C(12.3), 'whoosh'],
  [@C(15.2), 'pop'], [@C(17.0), 'papel'], [@C(19.0), 'tic'], [@C(23.0), 'golpecito'], [@C(24.1), 'golpecito'], [@C(25.6), 'pasos'], [@C(26.44), 'boing'], [@C(28.68), 'golpecito'], [@C(29.42), 'boing'], [@C(29.9), 'papel'], [@C(31.6), 'brillo'],
  [@C(33.8), 'pop'], [@C(34.9), 'sello'], [@C(37.7), 'brillo'], [@C(38.3), 'masca'], [@C(40.7), 'boing']];
T.rodar(E, R, [[0, q1], [@C(5.0), q2], [@C(11.7), q3], [@C(16.7), q4], [@C(21.8), q5], [@C(25.55), q6], [@C(30.5), q7], [@C(35.5), q8]], { efectos, año: 600 });
'''

COMUN = AUX + JUD + AKS
E['en-judas'] = ('Citado y olvidado', CAB_JUD, marcas('en-judas', COMUN + JUD_RODAR))
E['en-aksum'] = ('Los monjes de Aksum', CAB_AKS, marcas('en-aksum', COMUN + AKS_RODAR))
E['en-canon'] = ('Fíjate: el canon', CAB_CAN, marcas('en-canon', COMUN + CAN + CAN_RODAR))
