# Borrador de escenas del ep50 (grupo S7): en-redes y en-prohibido, con el movimiento ya hecho.
# Los instantes salen de las palabras de la voz inglesa (atomo/build/largo/ep50/linea.json): @R(s) y @H(s) son segundos
# de en-redes (marcas «redes» y «hermon»), @P(s) de en-prohibido («fijate5»); en su escena se escriben como
# en('marca', f) y en la otra como número (la pausa en-prohibido congela planos de en-redes con las MISMAS funciones).
# en-prohibido es la PAUSA «fíjate»: su primer plano es el último de en-redes (la cima del Hermón de día, congelada en su
# último fotograma, TF_C7); el gris y la viñeta entran con fundido de 0,35 s.
# Fondos locales (pintados en la escena, con su búfer): en-redes planos 3 (la ciudad de noche), 4 (la mesa de 2002),
# 5 (la Tierra desde el espacio), 6 (la tienda de Warren), 7 (la ladera), 8 (las ruinas de cerca), 9 (la piedra de cerca)
# y 11 (la cima en tiempos de Roma).
import re

E = {}

FR = {'R': ('redes', 0.5, 27.866, 'en-redes'), 'H': ('hermon', 28.266, 59.526, 'en-redes'),
      'P': ('fijate5', 0.2, 33.732, 'en-prohibido')}


def marcas(id_, cuerpo):
    def sub(m):
        k, s = m.group(1), float(m.group(2))
        marca, a, b, esc = FR[k]
        if esc == id_:
            return "en('%s', %.4f)" % (marca, (s - a) / (b - a))
        return '%.3f' % s
    return re.sub(r'@([RHP])\(([0-9.]+)\)', sub, cuerpo)


# ── utilidades ───────────────────────────────────────────────────────────────────────────────────────────────────────
COMUN = r'''
import { PIEZAS_NX } from '/atomo/plato/kits/pixel-chibi.js';
const AT = T.AT, EN = T.EN, ri = Math.round;
const K = hex('#1a1424'), ease = (u) => u * u * (3 - 2 * u), cl = (v) => Math.max(0, Math.min(1, v)), voz = (t) => E.energia(t);
const hh = (a, b, c = 0) => { let n = (a * 374761393 + b * 668265263 + c * 1442695041) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
const mez = (c1, c2, a) => { const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0; };
const BAY = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
const tono = (cols, v, x, y) => { const n = cols.length - 1; v = Math.max(0, Math.min(n, v)); let l = Math.floor(v); if (v - l > BAY[y & 3][x & 3] / 16) l++; return cols[Math.min(n, l)]; };
const pal = (...a) => a.map(hex);
const capas = {};
const capa = (k, f) => { if (!capas[k]) { const b = R.nuevo(); const prev = R.usar(b); f(); R.usar(prev); capas[k] = b; } return capas[k]; };
// pega un búfer encima respetando lo que no se pintó (alfa 0)
const sobre = (b) => { const B = R.buf; for (let i = 0; i < 57600; i++) { const v = b[i]; if (v >>> 24) B[i] = v; } };
const tine = (x, y, c, a) => { x = ri(x); y = ri(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, mez(R.pget(x, y), c, a)); };
const luz = (cx, cy, r, c, a) => { cx = ri(cx); cy = ri(cy);
  for (let y = Math.max(0, cy - r); y <= Math.min(179, cy + r); y++) for (let x = Math.max(0, cx - r); x <= Math.min(319, cx + r); x++) {
    const d = Math.hypot(x - cx, y - cy) / r; if (d >= 1) continue; const q = Math.floor(((1 - d) * (1 - d)) * 4 + BAY[y & 3][x & 3] / 16) / 4; if (q > 0) R.pset(x, y, mez(R.pget(x, y), c, Math.min(0.9, q * a))); } };
const chispas = (x, y, t, n, r, c, sem = 0) => { for (let k = 0; k < n; k++) { const a = hh(k, 3, sem) * 6.28 + t * 0.8, d = r * (0.4 + hh(k, 4, sem) * 0.6), on = Math.sin(t * 9 + k * 2.3) > 0.2;
  if (!on) continue; const X = ri(x + Math.cos(a) * d), Y = ri(y + Math.sin(a) * d * 0.8); R.pset(X, Y, hex('#ffffff')); tine(X - 1, Y, c, 0.8); tine(X + 1, Y, c, 0.8); tine(X, Y - 1, c, 0.8); tine(X, Y + 1, c, 0.8); } };
const nube = (cx, cy, w, cols, k) => { const n = Math.max(3, ri(w / 7)), r = (i) => 3 + hh(k, i, 3) * 3 + (i > 0 && i < n - 1 ? 2 : 0), X = (i) => ri(cx - w / 2 + (i + 0.5) * w / n);
  for (let i = 0; i < n; i++) R.disco(X(i), ri(cy + 1), r(i), cols[0]);
  for (let i = 0; i < n; i++) { R.disco(X(i), ri(cy), r(i) - 1, cols[1]); R.disco(X(i) - 1, ri(cy - 2), Math.max(1, r(i) - 3), cols[2]); } };
const motas = (x0, y0, x1, y1, t, n, c, sem = 0) => { const w = x1 - x0, h = y1 - y0; for (let k = 0; k < n; k++) {
  const x = x0 + ((hh(k, 1, sem) * w + t * (1.5 + hh(k, 5, sem) * 2) + Math.sin(t * 0.7 + k) * 4) % w + w) % w, y = y0 + ((hh(k, 2, sem) * h - t * (1 + hh(k, 6, sem) * 2)) % h + h) % h;
  if (Math.sin(t * 2.3 + k * 1.9) > -0.3) tine(x, y, c, 0.55 + 0.3 * Math.sin(t * 4 + k)); } };
const madera = (x0, y0, x1, y1, cols, sem = 0, tab = 9, luzF = () => 0) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const f = Math.floor((y - y0) / tab), j = (y - y0) % tab === 0;
  R.pset(x, y, j ? cols[0] : tono(cols, 1.6 + Math.sin(x * 0.07 + Math.sin(x * 0.013 + f * 3) * 3 + f * 1.7 + y * 0.4) * 0.55 + hh(f, x >> 4, sem) * 0.5 + luzF(x, y), x, y)); } };
const pop = (t, a, d = 0.25) => (t > a && t < a + d ? Math.sin((t - a) / d * Math.PI) : 0);
// la viñeta de la pausa (los bordes se oscurecen)
const vin = (u) => { if (u <= 0) return; for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.max(Math.abs(x - 160) / 160, Math.abs(y - 90) / 90); if (d > 0.8) { const a = (d - 0.8) * 2.2 * u; if (a > BAY[y & 3][x & 3] / 16 * 0.9) tine(x, y, hex('#10141c'), Math.min(0.55, a)); } } };
// un corazón de 7 × 6
const corazon = (x, y, c = hex('#ff4a6a'), s = 1) => { x = ri(x); y = ri(y); for (const [i, j] of [[1, 0], [2, 0], [4, 0], [5, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [2, 4], [3, 4], [4, 4], [3, 5]]) R.rect(x + i * s, y + j * s, x + i * s + s - 1, y + j * s + s - 1, c); R.rect(x + s, y + s, x + 2 * s - 1, y + 2 * s - 1, hex('#ffd0d8')); };
// una peña de roca con su luz, sus grietas y un casquete de nieve (x: centro, y: la base)
const pena = (x, y, w, h, sem = 0, nieve = true) => { for (let j = 0; j <= h; j++) for (let i = -w; i <= w; i++) { const e = (i / w) ** 2 + ((j - h) / h) ** 2 + (hh(i >> 1, j >> 1, sem) - 0.5) * 0.25; if (e > 1) continue;
    const l = -i / w * 0.8 - (h - j) / h * 0.6; R.pset(x + i, y - h + j, e > 0.84 ? hex('#2a2630') : tono(pal('#3a3440', '#5a5260', '#7a7080', '#9a92a0'), 1.7 + l + (hh(x + i, y + j, sem) - 0.5) * 0.6 + ((i * 3 + j) % 11 === 0 ? -0.9 : 0), x + i, y - h + j)); }
  if (nieve) for (let i = -w + 2; i <= w - 2; i++) { const q = Math.sqrt(Math.max(0, 1 - (i / w) ** 2)), k = ri(q * h * 0.35 * (0.6 + hh(i, 1, sem) * 0.5)), j0 = ri((1 - q) * h * 0.9); for (let j = 0; j < k; j++) R.pset(x + i, y - h + j0 + j, j === k - 1 ? hex('#c8d4e8') : hex('#f4f8fc')); } };
const estrella = (x, y, r, c, c2) => { x = ri(x); y = ri(y); const P = []; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.45 : r; P.push([ri(x + Math.cos(a) * rr), ri(y + Math.sin(a) * rr)]); } R.poligono(P, c); R.disco(x, y, Math.max(1, ri(r * 0.3)), c2); };
// un pájaro lejano que aletea
const pajaro = (x, y, t, k = 0, c = hex('#2a2a3a')) => { x = ri(x); y = ri(y); const a = Math.sin(t * 8 + k) > 0; R.pset(x, y, c); R.pset(x - 1, y - (a ? 1 : 0), c); R.pset(x - 2, y - (a ? 2 : 0), c); R.pset(x + 1, y - (a ? 1 : 0), c); R.pset(x + 2, y - (a ? 2 : 0), c); };
// el cielo de día tramado (de y0 a y1) y las nubes de tres tonos a tres velocidades
const cieloDia = (y0, y1, cols) => { for (let y = y0; y <= y1; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tono(cols, (cols.length - 1) * (y - y0) / Math.max(1, y1 - y0) + hh(x >> 3, y >> 2, 7) * 0.3, x, y)); };
const NUBEB = pal('#a8b8d0', '#dce6f2', '#ffffff'), NUBEM = pal('#8a9ab8', '#c4d0e4', '#eef2fa'), NUBEL = pal('#7a88a8', '#aab6cc', '#cfd8e8');
const nubesDia = (t, ymin, ymax, sem = 0, cols = [NUBEL, NUBEM, NUBEB]) => { for (let k = 0; k < 7; k++) { const capa_ = k % 3, v = 1.2 + capa_ * 1.6, w = 26 + hh(k, 1, sem) * 30 + capa_ * 6;
  const x = ((hh(k, 2, sem) * 420 + t * v) % 420) - 50, y = ymin + hh(k, 3, sem) * (ymax - ymin); if (x > 270 && y < 46) continue; nube(x, y, w, cols[capa_], k + sem); } };
// la mano de un actor y un objeto pequeño
const movil = (x, y, t, on = 1) => { x = ri(x); y = ri(y); R.rect(x - 2, y - 4, x + 2, y + 3, K); R.rect(x - 1, y - 3, x + 1, y + 2, on ? hex(Math.sin(t * 6) > 0 ? '#8ad0ff' : '#6ab8f0') : hex('#2a3448')); if (on) luz(x, y - 1, 7, hex('#8ad0ff'), 0.35); };
// la pegatina de prohibido pequeña (círculo rojo tachado), de radio r
const prohibe = (x, y, r) => { x = ri(x); y = ri(y); R.disco(x, y, r + 1, K); R.disco(x, y, r, hex('#e8302a')); R.disco(x, y, r - 2, hex('#fff4ec'));
  for (let k = -r + 2; k <= r - 2; k++) { const a = ri(k * 0.7); for (let w = -1; w <= 1; w++) if (Math.hypot(k * 0.7 + w * 0.5, k * 0.7 - w * 0.5) < r - 1) R.pset(x + a + w, y - a, hex('#e8302a')); } R.pset(x - ri(r * 0.5), y - ri(r * 0.6), hex('#ffb0a8')); };
// el globo de pensamiento con el corro de los Vigilantes: siete siluetas de luz con alas, sin cara (u: cuánto se ve;
// borra 0–1: las luces se apagan una a una)
const globoCorro = (cx, cy, rx, ry, t, u = 1, borra = 0, cola = null) => { if (u <= 0) return; cx = ri(cx); cy = ri(cy); const s = ease(cl(u));
  const RX = ri(rx * s), RY = ri(ry * s); if (RX < 3) return;
  if (cola) { const [qx, qy] = cola; for (let k = 0; k < 3; k++) { const f = (k + 1) / 4, x = ri(lerp(cx, qx, 0.55 + f * 0.45)), y = ri(lerp(cy + RY, qy, 0.55 + f * 0.45)); R.disco(x, y, 3 - k, K); R.disco(x, y, 2 - k, hex('#f4f0e6')); } }
  for (let y = -RY - 1; y <= RY + 1; y++) for (let x = -RX - 1; x <= RX + 1; x++) { const d = (x / RX) ** 2 + (y / RY) ** 2 + Math.sin(Math.atan2(y, x) * 7) * 0.05; if (d < 1.12) R.pset(cx + x, cy + y, d > 0.9 ? K : y > RY * 0.4 ? hex('#d8d4e8') : hex('#f4f0e6')); }
  if (s < 0.9) return;
  // el cielo de noche dentro del globo y el corro en la cima
  for (let y = -RY + 3; y <= RY - 3; y++) for (let x = -RX + 3; x <= RX - 3; x++) { if ((x / (RX - 3)) ** 2 + (y / (RY - 3)) ** 2 > 0.92) continue; R.pset(cx + x, cy + y, tono(pal('#141a3a', '#1e2650', '#2a3468'), 1.6 - y / RY + hh(x, y, 9) * 0.3, x, y)); if (hh(x, y, 4) > 0.985) R.pset(cx + x, cy + y, hex('#ffffff')); }
  R.poligono([[cx - RX + 6, cy + RY - 4], [cx - 6, cy + 2], [cx + 4, cy - 1], [cx + RX - 6, cy + RY - 4]], hex('#3a4470')); R.poligono([[cx - 8, cy + 3], [cx - 6, cy + 2], [cx + 4, cy - 1], [cx + 9, cy + 3]], hex('#e8eef8'));
  if (borra < 0.95) for (let a = 0; a < 6.283; a += 0.03) tine(cx + Math.cos(a) * RX * 0.5, cy + 3 + Math.sin(a) * 4, hex('#e8f0ff'), 0.7 * (1 - borra));
  const ORD = [0, 1, 2, 3, 4, 5, 6].map((k) => [k, (k / 7) * 6.283 + t * 0.4]).sort((p, q) => Math.sin(p[1]) - Math.sin(q[1]));
  for (const [k, a] of ORD) { const x = ri(cx + Math.cos(a) * (RX * 0.5)), y = ri(cy + 3 + Math.sin(a) * 4), f = cl(1 - (borra * 8 - k)); if (f <= 0) continue;
    luz(x, y - 5, 10, hex('#e8f0ff'), 0.6 * f); const al = Math.sin(t * 6 + k) > 0 ? 1 : 0, c = f > 0.5 ? hex('#ffffff') : hex('#a8b8e8'), w = f > 0.5 ? hex('#c8d8f8') : hex('#7a88b8');
    for (const s of [-1, 1]) { R.linea(x + s, y - 7, x + s * 6, y - 10 - al, w); R.linea(x + s, y - 6, x + s * 6, y - 8 - al, w); R.linea(x + s, y - 5, x + s * 5, y - 6, hex('#a8b8e8')); }
    R.rect(x - 1, y - 7, x + 1, y, c); R.rect(x - 2, y - 2, x + 2, y, c); R.disco(x, y - 9, 1, c); }
  if (borra > 0.9) { R.icono('X', cx - 2, cy - 2, hex('#e8302a'), K, 1); } };
'''

# ═══ EN-REDES ════════════════════════════════════════════════════════════════════════════════════════════════════════
REDES = r'''
// ── F1 · el estudio de noche: el móvil vibra en la mesa; Atom entra, lo coge y en «social media star» la pizarra se
// llena de una estrella con corazones ──
const f1 = (t) => {
  const dibuja = (R2, tt, [x0, y0, x1, y1]) => {
    // el libro de tiza (en «the Book of Enoch») y la estrella con rayos y corazones (en «star»)
    const u1 = tramo(t, @R(3.30), @R(4.10)), u2 = tramo(t, @R(4.55), @R(5.30)), cx = 158, cy = 62, TZ = hex('#e8eee4'), TZ2 = hex('#a8b8a8');
    if (u1 > 0) { const L = [[cx - 14, cy + 8], [cx - 14, cy - 8], [cx, cy - 5], [cx + 14, cy - 8], [cx + 14, cy + 8], [cx, cy + 11], [cx - 14, cy + 8]]; const n = ri(u1 * (L.length - 1) * 10);
      for (let k = 0; k < n; k++) { const i = Math.floor(k / 10), f = (k % 10) / 10; if (i >= L.length - 1) break; R.pset(ri(lerp(L[i][0], L[i + 1][0], f)), ri(lerp(L[i][1], L[i + 1][1], f)), TZ); }
      if (u1 > 0.7) { R.linea(cx, cy - 5, cx, cy + 11, TZ2); for (let j = 0; j < 4; j++) { R.linea(cx - 11, cy - 3 + j * 3, cx - 3, cy - 2 + j * 3, TZ2); R.linea(cx + 3, cy - 2 + j * 3, cx + 11, cy - 3 + j * 3, TZ2); } } }
    if (u2 > 0) { const r = 22 + u2 * 4; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, a2 = a + Math.PI / 5, r1 = k % 2 ? r * 0.55 : r, r2 = k % 2 ? r : r * 0.55; if (k / 10 > u2) break;
        R.linea(ri(cx + Math.cos(a) * r1), ri(cy + 2 + Math.sin(a) * r1), ri(cx + Math.cos(a2) * r2), ri(cy + 2 + Math.sin(a2) * r2), hex('#f0d860')); }
      for (let k = 0; k < 8; k++) { if (k / 8 > u2) break; const a = k * 0.785 + 0.3, x = ri(cx + Math.cos(a) * 36), y = ri(cy + Math.sin(a) * 22); R.pset(x, y, TZ); R.pset(x + 1, y, TZ); R.pset(x, y + 1, TZ); R.pset(x - 1, y - 1, TZ2); }
      for (const [hx, hy, a] of [[cx - 34, cy - 12, 0.2], [cx + 30, cy + 10, 0.5], [cx + 34, cy - 16, 0.8]]) if (u2 > a) { const c = hex('#f08aa0'); for (const [i, j] of [[0, 0], [1, -1], [2, 0], [3, -1], [4, 0], [0, 1], [4, 1], [1, 2], [3, 2], [2, 3]]) R.pset(hx + i, hy + j, c); } }
  };
  const o = { pizarra: dibuja }; T.estudio(R, t, o);
  // Atom entra por la puerta, cruza la alfombra y coge el móvil de la mesa («because today»); en «star» señala la pizarra
  const va = ease(tramo(t, 0.35, @R(2.75))), x = ri(lerp(-14, 214, va)), coge = t > @R(2.95), mira = t > @R(4.5);
  const vib = !coge && t > 0.1 ? Math.round(Math.sin(t * 60)) : 0;
  if (!coge) { R.rect(242 + vib, 131, 250 + vib, 133, K); R.rect(243 + vib, 131, 249 + vib, 132, hex(Math.sin(t * 6) > 0 ? '#8ad0ff' : '#5aa8e8')); luz(246, 131, 9, hex('#8ad0ff'), 0.5);
    // las ondas del wifi que salen del móvil en «the internet comes in»
    for (let k = 0; k < 3; k++) { const u = ((t - 0.4) * 1.2 + k / 3) % 1; if (t < 0.4) break; const r = 4 + u * 14; for (let a = -2.4; a <= -0.7; a += 0.06) tine(246 + Math.cos(a) * r, 130 + Math.sin(a) * r, hex('#bfe8ff'), 0.8 * (1 - u)); }
    if (t > 0.2) for (const s of [-1, 1]) { R.pset(246 + s * 6, 129, hex('#e8f4ff')); R.pset(246 + s * 7, 128, hex('#e8f4ff')); } }
  const r = AT.atom(R, x, 160, t, { dir: mira ? -1 : 1, pose: va > 0 && va < 1 ? 'camina' : mira ? 'senala' : coge ? 'sostiene' : 'quieto', cara: t > @R(4.6) ? 'sonrisa' : coge ? 'sorpresa' : 'normal', habla: voz(t) });
  if (coge && r && r.mano) { const [mx, my] = r.mano1 && mira ? r.mano1 : r.mano; movil(mx, my - 1, t);
    // corazones y estrellas que suben del móvil desde «social media star»
    if (t > @R(4.6)) for (let k = 0; k < 6; k++) { const u = ((t - @R(4.6)) * 0.55 + k / 6) % 1; if ((t - @R(4.6)) * 0.55 < k / 6 - 0.0001 && t - @R(4.6) < 2) continue;
      const X = mx + Math.sin(u * 6 + k * 2) * 8 + (k % 2 ? 6 : -6), Y = my - 8 - u * 56; if (k % 3 === 2) estrella(X, Y, 5, hex('#ffd84a'), hex('#fff4b0')); else corazon(X - 7, Y, k % 2 ? hex('#ff4a6a') : hex('#ff7aa0'), 2); } }
  T.estudioDelante(R, t, o);
};

// ── F2 · la mesa del estudio: el móvil en su soporte; Atom desliza los vídeos: el gigante en «real giants», el
// esqueleto en «huge skeletons» y el candado de «hidden by governments» ──
const f2 = (t) => {
  T.estudio(R, t, { camara: 'mesa' });
  const s1 = ease(tramo(t, @R(6.90), @R(7.35))), s2 = ease(tramo(t, @R(8.20), @R(8.80))), ds = s1 / 3 + s2 * 2 / 3;
  T.pausa(R, 140, 150, t, { cual: 'movil', s: 2, desliza: ds });
  // el candado con cadenas sobre el vídeo del esqueleto («hidden by governments») y la «!»
  const ca = tramo(t, @R(9.05), @R(9.45));
  if (ca > 0) { const y = 70 - ri((1 - ease(cl(ca))) * 10); R.linea(118, 52, 162, 92, hex('#c8c8d0')); R.linea(118, 53, 162, 93, hex('#6a6a78')); R.linea(162, 52, 118, 92, hex('#c8c8d0')); R.linea(162, 53, 118, 93, hex('#6a6a78'));
    R.rect(130, y - 2, 150, y + 16, K); R.rect(131, y - 1, 149, y + 15, hex('#e8b830')); R.rect(131, y - 1, 149, y, hex('#fff0a0')); R.rect(131, y + 13, 149, y + 15, hex('#a8801c')); R.rect(139, y + 4, 141, y + 9, K);
    for (let a = 3.14; a <= 6.28; a += 0.1) { R.pset(ri(140 + Math.cos(a) * 7), ri(y - 2 + Math.sin(a) * 9), K); R.pset(ri(140 + Math.cos(a) * 6), ri(y - 2 + Math.sin(a) * 8), hex('#c8c8d0')); } }
  // Atom, de pie sobre la mesa, desliza con la mano (sube y baja con cada pasada)
  const pas = Math.max(Math.sin(tramo(t, @R(6.85), @R(7.40)) * Math.PI), Math.sin(tramo(t, @R(8.15), @R(8.85)) * Math.PI));
  const asust = t > @R(7.25) && t < @R(8.0) || t > @R(9.1);
  AT.atom(R, 178, 150 - ri(pas * 14), t, { s: 2, dir: -1, pose: t > @R(9.3) ? 'brazos' : 'senala', cara: asust ? 'sorpresa' : 'normal', habla: voz(t) });
  if (t > @R(9.3)) { const y = 84 - ri(pop(t, @R(9.3), 0.3) * 4); R.icono('!', 206, y, hex('#ff4a4a'), K, 3); }
};

// ── F3 · la ciudad de noche: en las ventanas, la gente mira el móvil; en «the truth the church doesn't want you to
// know» todas las pantallas sacan el candado; en «the photos of those giant skeletons» la valla de la azotea enseña el
// esqueleto y los de la acera miran arriba; pasa el autobús ──
const CIU = () => capa('ciu', () => {
  // el cielo de noche con el resplandor de la ciudad abajo
  for (let y = 0; y < 150; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tono(pal('#0a0e22', '#121a36', '#1c2648', '#2a3258', '#3a3a60'), y / 150 * 3.6 + hh(x >> 3, y >> 3, 2) * 0.25, x, y));
  for (let k = 0; k < 70; k++) { const x = ri(hh(k, 1) * 320), y = ri(hh(k, 2) * 70); if (x > 270 && y < 46) continue; if (x > 20 && x < 172 && y < 22) continue; R.pset(x, y, hh(k, 3) > 0.7 ? hex('#ffffff') : hex('#8a96c0')); }
  // la ciudad lejana: siluetas con ventanitas y una iglesia con su campanario
  for (let k = 0; k < 22; k++) { const x0 = k * 16 - 4, w = 12 + ri(hh(k, 5) * 10), hgt = 20 + ri(hh(k, 6) * 34), y0 = 92 - hgt; R.rect(x0, y0, x0 + w, 96, hex('#1a1e38'));
    for (let j = y0 + 3; j < 94; j += 4) for (let i = x0 + 2; i < x0 + w - 1; i += 3) if (hh(i, j, 8) > 0.72) R.pset(i, j, hh(i, j, 9) > 0.5 ? hex('#ffd070') : hex('#6a8ad0')); }
  R.rect(46, 50, 58, 96, hex('#22264a')); R.poligono([[44, 50], [52, 34], [60, 50]], hex('#22264a')); R.rect(51, 28, 53, 36, hex('#8a8ab0')); R.rect(49, 30, 55, 31, hex('#8a8ab0')); R.disco(52, 60, 3, hex('#3a3e6a')); R.rect(50, 70, 54, 80, hex('#2e3258'));
  // el bloque de pisos de ladrillo (x 0–212) con cuatro plantas de ventanas, cornisa, balcones y una escalera de incendios
  for (let y = 40; y < 150; y++) for (let x = 0; x <= 212; x++) { const f = y >> 2, j = y % 4 === 0 || (x + (f % 2) * 4) % 8 === 0; R.pset(x, y, j ? hex('#3a2228') : tono(pal('#4a2a30', '#5a3236', '#6a3a3c', '#7a4440'), 1.4 + hh((x + (f % 2) * 4) >> 3, f, 3) * 1.2 - (y < 50 ? 0.5 : 0), x, y)); }
  R.rect(0, 38, 214, 42, hex('#2a1c22')); R.rect(0, 38, 214, 38, hex('#8a6a6a'));
  for (let x = 4; x < 212; x += 6) R.rect(x, 43, x + 2, 45, hex('#2a1c22'));
  R.rect(0, 136, 212, 150, hex('#3a2a2a')); for (let x = 0; x < 212; x += 3) R.pset(x, 136, hex('#6a5a5a'));
  // el portal y el escaparate de la planta baja
  R.rect(92, 120, 116, 150, K); R.rect(94, 122, 114, 150, hex('#ffd890')); R.rect(103, 122, 105, 150, hex('#8a6a3a')); R.rect(88, 116, 120, 119, hex('#2a1c22'));
  R.rect(10, 124, 76, 146, K); R.rect(12, 126, 74, 144, hex('#2a4a5a')); for (let i = 0; i < 6; i++) R.rect(16 + i * 10, 132 - (i % 2) * 3, 22 + i * 10, 144, pal('#e8b830', '#c84a4a', '#4a8ac8', '#5aa84a')[i % 4]); R.rect(8, 120, 78, 123, hex('#2a5a6a')); for (let x = 8; x < 78; x += 4) R.rect(x, 120, x + 1, 123, hex('#e8e0c8'));
  R.rect(132, 124, 200, 146, K); R.rect(134, 126, 198, 144, hex('#3a2a1a')); for (let i = 0; i < 5; i++) R.disco(144 + i * 12, 138, 3, hex('#e8a84a')); R.rect(130, 120, 202, 123, hex('#8a2a2a')); for (let x = 130; x < 202; x += 4) R.rect(x, 120, x + 1, 123, hex('#e8e0c8'));
  // el edificio alto de la derecha (x 214–319), con la valla en la azotea
  for (let y = 86; y < 150; y++) for (let x = 214; x < 320; x++) { const j = (x - 214) % 26 === 0 || y % 14 === 0; R.pset(x, y, j ? hex('#2a2e44') : tono(pal('#3a3e58', '#464a66', '#525874'), 1 + hh(x >> 2, y >> 2, 5) * 0.8, x, y)); }
  R.rect(214, 84, 319, 87, hex('#6a7090'));
  // las patas y la pasarela de la valla
  for (const x of [230, 262, 294]) { R.rect(x, 82, x + 2, 86, hex('#2a2a3a')); R.linea(x - 5, 86, x + 1, 82, hex('#3a3a4a')); }
  R.rect(222, 81, 312, 83, hex('#3a3a4a'));
  // la calle: acera, bordillo, asfalto con su raya y alcantarilla
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const ac = y < 158; R.pset(x, y, ac ? ((x + (y > 154 ? 6 : 0)) % 12 === 0 || y === 154 ? hex('#5a5a66') : tono(pal('#6a6a78', '#7a7a88', '#8a8a96'), 1 + hh(x >> 2, y, 1) * 0.6, x, y)) : y === 158 ? hex('#a8a8b0') : tono(pal('#1e2028', '#262832', '#2e303a'), 1 + hh(x >> 1, y >> 1, 4) * 0.7, x, y)); }
  for (let x = 4; x < 320; x += 24) R.rect(x, 170, x + 12, 171, hex('#c8b060'));
  R.rect(268, 162, 282, 164, hex('#121418')); for (let x = 269; x < 282; x += 2) R.pset(x, 163, hex('#3a3c44'));
  // las farolas
  for (const x of [80, 250]) { R.rect(x, 100, x + 1, 152, hex('#2a2a32')); R.rect(x - 4, 98, x + 5, 101, hex('#2a2a32')); R.rect(x - 3, 101, x + 4, 102, hex('#ffe8a0')); R.rect(x - 2, 150, x + 3, 152, hex('#1a1a22')); }
});
const VENT = []; for (let f = 0; f < 4; f++) for (let c = 0; c < 8; c++) VENT.push([8 + c * 26, 50 + f * 21, f, c]);
const f3 = (t) => {
  R.copiar(CIU());
  // la luz de las farolas en la acera
  for (const x of [80, 250]) luz(x, 104, 24, hex('#ffe8a0'), 0.35);
  // las ventanas: dentro, la gente con la cara iluminada por el móvil; en «truth» la pantalla saca el candado, una a una
  const ca0 = @R(11.30), fot = @R(14.55);
  for (const [x, y, f, c] of VENT) { const on = hh(f, c, 1) > 0.18, k = f * 8 + c;
    R.rect(x - 1, y - 1, x + 15, y + 15, hex('#2a1c22')); R.rect(x, y, x + 14, y + 14, on ? tono(pal('#4a3a2a', '#7a5a34', '#b0803e', '#d8a050'), 1.5 + hh(k, 2) * 1.5, x, y) : hex('#141a2a'));
    if (!on) continue;
    // la cortina, una lámpara o una planta
    if (hh(k, 3) > 0.5) R.rect(x, y, x + 3, y + 14, hex('#8a3a3a')); else R.rect(x + 11, y + 8, x + 13, y + 14, hex('#3a6a3a'));
    // la persona (cabeza y hombros) con la cara azul del móvil
    const px = x + 6 + ri(Math.sin(t * 0.7 + k) * 1), py = y + 6, pel = pal('#2a1c14', '#5a3a1c', '#c8a050', '#1c1424')[k % 4];
    R.rect(px - 3, py + 4, px + 3, y + 14, pal('#3a5a8a', '#8a3a4a', '#4a7a4a', '#6a4a8a')[k % 4]); R.disco(px, py, 3, hex('#e8b890')); R.rect(px - 3, py - 3, px + 3, py - 2, pel); R.pset(px - 3, py - 1, pel);
    tine(px + 1, py, hex('#8ad0ff'), 0.5); tine(px + 2, py + 1, hex('#8ad0ff'), 0.5);
    const lock = t > ca0 + (k % 8) * 0.1 + f * 0.12; R.rect(px + 2, py + 3, px + 5, py + 7, K); R.rect(px + 3, py + 4, px + 4, py + 6, lock ? hex('#e8b830') : hex('#8ad0ff'));
    if (lock) { R.pset(px + 3, py + 2, hex('#e8b830')); R.pset(px + 4, py + 2, hex('#e8b830')); tine(px + 3, py + 3, hex('#ffe890'), 0.6); }
    // el marco con su cruz
    R.rect(x + 7, y, x + 7, y + 14, hex('#3a2a2a')); R.rect(x, y + 7, x + 14, y + 7, hex('#3a2a2a')); R.rect(x - 2, y + 15, x + 16, y + 16, hex('#8a7a7a')); }
  // la valla de la azotea: anuncio que cambia y, en «photos», la foto del esqueleto gigante con gente diminuta
  const v0 = 222, v1 = 312, w0 = 52, w1 = 78;
  R.rect(v0 - 2, w0 - 2, v1 + 2, w1 + 2, K); R.rect(v0 - 1, w0 - 1, v1 + 1, w1 + 1, hex('#5a5a6a'));
  if (t < fot) { const k = Math.floor(t / 1.6) % 3; for (let y = w0; y <= w1; y++) for (let x = v0; x <= v1; x++) R.pset(x, y, tono([pal('#2a6ab0', '#3a8ad0', '#6ab0e8'), pal('#c84a2a', '#e86a3a', '#f8a85a'), pal('#3a8a4a', '#5aa85a', '#8ad07a')][k], 1 + (x - v0) / 60 + hh(x >> 2, y >> 2) * 0.3, x, y));
    R.disco(v0 + 22, w0 + 14, 8, hex('#ffffff')); R.disco(v0 + 22, w0 + 14, 6, [hex('#e8b830'), hex('#ffffff'), hex('#e8302a')][k]); R.rect(v0 + 40, w0 + 8, v0 + 80, w0 + 10, hex('#ffffff')); R.rect(v0 + 40, w0 + 15, v0 + 70, w0 + 16, hex('#ffffff')); R.rect(v0 + 40, w0 + 20, v0 + 74, w0 + 21, hex('#ffffff')); }
  else { const fl = pop(t, fot, 0.3);
    for (let y = w0; y <= w1; y++) for (let x = v0; x <= v1; x++) R.pset(x, y, y < w0 + 8 ? tono(pal('#8ab8e0', '#a8d0f0'), (y - w0) / 4, x, y) : tono(pal('#a8844a', '#c8a060', '#e0c080'), 1 + hh(x >> 1, y >> 1, 3) * 1.2 - (y - w0 - 8) / 30, x, y));
    // el esqueleto enorme tumbado en la zanja: cráneo, costillas y huesos largos
    R.disco(v0 + 20, w0 + 18, 6, hex('#f4ecd8')); R.disco(v0 + 20, w0 + 18, 4, hex('#fffaf0')); R.rect(v0 + 17, w0 + 17, v0 + 18, w0 + 18, K); R.rect(v0 + 21, w0 + 17, v0 + 22, w0 + 18, K); R.rect(v0 + 18, w0 + 22, v0 + 22, w0 + 23, hex('#c8b898'));
    R.rect(v0 + 26, w0 + 19, v0 + 70, w0 + 20, hex('#e8dcc0')); for (let i = 0; i < 8; i++) { R.linea(v0 + 30 + i * 4, w0 + 14, v0 + 31 + i * 4, w0 + 25, hex('#f4ecd8')); }
    R.linea(v0 + 70, w0 + 19, v0 + 84, w0 + 14, hex('#f4ecd8')); R.linea(v0 + 70, w0 + 20, v0 + 86, w0 + 25, hex('#f4ecd8'));
    for (const [i, j] of [[8, 26], [44, 28], [60, 10], [80, 27]]) { R.rect(v0 + i, w0 + j - 3, v0 + i, w0 + j, K); R.pset(v0 + i, w0 + j - 4, hex('#e8b890')); }
    R.linea(v0 + 54, w0 + 27, v0 + 58, w0 + 9, hex('#6a4a2a'));
    if (fl > 0) for (let y = w0; y <= w1; y++) for (let x = v0; x <= v1; x++) tine(x, y, hex('#ffffff'), fl * 0.7); }
  // las luces de la valla que parpadean
  for (let x = v0 + 4; x < v1; x += 12) R.pset(x, w1 + 3, Math.sin(t * 6 + x) > 0 ? hex('#ffe890') : hex('#6a6a4a'));
  // la gente de la acera con el móvil; en «photos» miran arriba y uno señala
  const mira = t > fot + 0.35;
  for (const [d, x, dir, k] of [[EL.chica ?? EN.fotografaEN, 150, 1, 0], [EL.sudadera ?? EN.alumnoEN, 178, -1, 1], [EL.senor30 ?? EN.aldeanoEN, 224, 1, 2]]) {
    const a = R.actor(d, x, 156, t, { dir, sostiene: !mira || k !== 1 ? true : false, dedo: mira && k === 1, sorpresa: mira && k !== 2, sonrisa: !mira && k === 2 });
    if (a && a.mano && (!mira || k !== 1)) movil(a.mano[0], a.mano[1] - 2, t, 1); }
  // uno pasa paseando a su perro, mirando el móvil
  { const u = ((t - @R(10.6)) / 7.5), x = ri(lerp(-20, 120, u)); const a = R.actor(EL.senora30 ?? EN.aldeanaEN, x, 157, t, { dir: 1, anda: true, sostiene: true }); if (a && a.mano) movil(a.mano[0], a.mano[1] - 2, t);
    const dx = x + 24, b = Math.floor(t * 8) % 2; R.rect(dx, 150, dx + 9, 153, hex('#c8843a')); R.rect(dx + 8, 147, dx + 11, 151, hex('#c8843a')); R.pset(dx + 11, 149, K); R.rect(dx + 1, 154, dx + 1, 156 - b, hex('#8a5a2a')); R.rect(dx + 7, 154, dx + 7, 155 + b, hex('#8a5a2a')); R.pset(dx - 1, 149 + b, hex('#c8843a')); R.linea(a && a.mano ? a.mano[0] : x + 14, a && a.mano ? a.mano[1] : 145, dx + 9, 148, hex('#e8302a')); }
  // el autobús que pasa por delante (en «and the truth») y luego un coche
  { const u = tramo(t, @R(15.6), @R(17.4)), x = ri(lerp(330, -130, u)); if (u > 0 && u < 1) { R.rect(x, 140, x + 118, 174, K); R.rect(x + 1, 141, x + 117, 167, hex('#e8a830')); R.rect(x + 1, 160, x + 117, 167, hex('#c8781c'));
      for (let i = 0; i < 7; i++) { R.rect(x + 6 + i * 15, 145, x + 17 + i * 15, 156, hex('#2a3a5a')); R.rect(x + 7 + i * 15, 146, x + 9 + i * 15, 155, hex('#4a6a9a')); R.disco(x + 12 + i * 15, 152, 2, hex('#8ad0ff')); }
      for (const wx of [x + 20, x + 96]) { R.disco(wx, 172, 6, K); R.disco(wx, 172, 3, hex('#8a8a96')); } R.rect(x - 2, 162, x + 2, 165, hex('#ffffd0')); luz(x - 4, 163, 12, hex('#ffffd0'), 0.4); } }
};

// ── F4 · la mesa de un concurso de retoque de 2002: el móvil en su soporte; la mano del ratón hace clic y la foto del
// esqueleto se desmonta en tres capas («photo editing contest»); «2002» en su palabra; Atom lo mira desde la mesa ──
const M02 = () => capa('m02', () => {
  // la pared de gotelé verde claro con el póster de un planeta, el calendario y la ventana con persiana de noche
  for (let y = 0; y < 140; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tono(pal('#5a6a58', '#6a7a64', '#7a8a72', '#8a9a80'), 1.6 + hh(x, y, 3) * 0.9 - (y < 20 ? 0.6 : 0) + Math.max(0, 1 - Math.hypot(x - 150, y - 40) / 140) * 0.8, x, y));
  // la ventana con persiana (x 96–186, y 22–60) y la ciudad de noche entre las lamas
  for (let y = 22; y <= 60; y++) for (let x = 96; x <= 186; x++) { const fr = x < 98 || x > 184 || y < 24 || y > 58; R.pset(x, y, fr ? hex('#d8d4c8') : (y - 24) % 4 === 0 ? hex('#c8c4b8') : tono(pal('#0e1430', '#1a2448', '#2a3460'), 2 - (y - 24) / 18, x, y)); }
  for (let k = 0; k < 18; k++) { const x = 100 + ri(hh(k, 1, 6) * 82), y = 40 + ri(hh(k, 2, 6) * 16); if ((y - 24) % 4) R.pset(x, y, hex('#ffd070')); }
  R.rect(94, 60, 188, 63, hex('#c8c4b8')); R.rect(94, 63, 188, 63, hex('#8a8a80'));
  // el póster del planeta con anillos (sin letras) y chinchetas
  R.rect(14, 18, 62, 80, hex('#e8e4d8')); R.rect(16, 20, 60, 78, hex('#141a3a')); for (let k = 0; k < 30; k++) R.pset(17 + ri(hh(k, 3, 2) * 42), 21 + ri(hh(k, 4, 2) * 56), hex('#ffffff'));
  R.disco(38, 46, 11, hex('#d89a4a')); R.disco(36, 44, 8, hex('#e8b86a')); for (let a = 0; a < 6.28; a += 0.05) R.pset(ri(38 + Math.cos(a) * 19), ri(46 + Math.sin(a) * 5), Math.sin(a) > 0 || Math.abs(Math.cos(a)) > 0.6 ? hex('#f0d8a0') : hex('#d89a4a'));
  R.rect(24, 64, 52, 66, hex('#e8b830')); R.rect(24, 70, 46, 71, hex('#8a9ac8'));
  for (const [x, y] of [[16, 20], [60, 20]]) R.disco(x, y, 1, hex('#e8302a'));
  // el calendario de 2002 colgado (x 222–262, y 52–100): el número y la rejilla de días
  R.rect(221, 50, 263, 100, K); R.rect(222, 51, 262, 99, hex('#f4f0e6')); R.rect(222, 51, 262, 70, hex('#4a8ac8')); for (let y = 52; y < 70; y++) for (let x = 223; x < 262; x++) if (hh(x, y, 1) > 0.6) R.pset(x, y, hex('#6aa8e0'));
  R.disco(242, 50, 2, hex('#8a8a8a'));
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { R.rect(225 + i * 6, 76 + j * 5, 228 + i * 6, 78 + j * 5, (i + j * 6) === 13 ? hex('#e8302a') : hex('#a8a4a0')); }
  // el escritorio de melamina con canto, y debajo la torre beis
  for (let y = 136; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y < 140 ? hex('#e0d0b0') : y < 172 ? tono(pal('#a8906a', '#b89c74', '#c8aa80', '#d8b88a'), 2 - (y - 140) / 24 + hh(x >> 4, y >> 3, 9) * 0.5 + Math.sin(x * 0.04 + y * 0.3) * 0.2, x, y) : tono(pal('#5a4a3a', '#6a5a44'), 1 - (y - 172) / 8, x, y));
  R.rect(0, 140, 319, 140, hex('#8a7a5a'));
  // el monitor de tubo beis (x 196–300, y 52–134) con su pie
  R.rect(212, 128, 284, 140, K); R.rect(214, 129, 282, 139, hex('#c8c0a8')); R.rect(214, 129, 282, 130, hex('#e0d8c0'));
  R.rect(194, 50, 302, 130, K); for (let y = 51; y <= 129; y++) for (let x = 195; x <= 301; x++) R.pset(x, y, tono(pal('#a8a090', '#c8c0a8', '#d8d0b8', '#e8e0c8'), 2.2 - (x - 195) / 120 + (y < 54 ? 1 : 0) - (y > 124 ? 1 : 0), x, y));
  R.rect(286, 120, 292, 124, hex('#3a8a3a')); R.pset(288, 122, hex('#8ae88a')); for (let i = 0; i < 4; i++) R.rect(206 + i * 6, 122, 209 + i * 6, 124, hex('#8a8474'));
  // la pantalla del editor: barra de herramientas, lienzo y la paleta de capas
  R.rect(202, 56, 294, 116, K); for (let y = 57; y <= 115; y++) for (let x = 203; x <= 293; x++) R.pset(x, y, hex('#8a8a94'));
  R.rect(203, 57, 293, 60, hex('#1a3a8a')); R.rect(288, 58, 291, 59, hex('#c8c8d0')); R.rect(203, 61, 293, 63, hex('#c8c8d0')); for (let i = 0; i < 6; i++) R.rect(205 + i * 9, 62, 210 + i * 9, 62, hex('#5a5a64'));
  for (let j = 0; j < 7; j++) { R.rect(205, 66 + j * 7, 210, 71 + j * 7, hex('#c8c8d0')); R.rect(206, 67 + j * 7, 209, 70 + j * 7, pal('#3a3a44', '#8a3a3a', '#3a6a3a', '#3a3a8a')[j % 4]); }
  R.rect(270, 66, 292, 112, hex('#c8c8d0')); for (let j = 0; j < 3; j++) { R.rect(272, 69 + j * 13, 290, 79 + j * 13, hex('#e8e8f0')); R.rect(273, 70 + j * 13, 281, 78 + j * 13, pal('#c8a060', '#f4ecd8', '#6a8ac8')[j]); R.rect(284, 72 + j * 13, 289, 73 + j * 13, hex('#5a5a64')); }
  R.rect(214, 66, 266, 112, hex('#3a3a44'));
  for (let y = 67; y <= 111; y++) for (let x = 215; x <= 265; x++) R.pset(x, y, y < 76 ? hex('#8ab8e0') : tono(pal('#a8844a', '#c8a060', '#e0c080'), 1 + hh(x >> 1, y >> 1, 3) * 1.2 - (y - 76) / 40, x, y));
  R.disco(226, 92, 5, hex('#f4ecd8')); R.rect(224, 91, 225, 92, K); R.rect(228, 91, 229, 92, K); R.rect(231, 93, 258, 94, hex('#e8dcc0')); for (let i = 0; i < 6; i++) R.linea(234 + i * 4, 88, 235 + i * 4, 99, hex('#f4ecd8'));
  for (const [i, j] of [[236, 104], [250, 103]]) { R.rect(i, j - 3, i, j, K); R.pset(i, j - 4, hex('#e8b890')); }
  // el reflejo del cristal
  for (let q = 0; q < 14; q++) tine(206 + q, 76 - q, hex('#ffffff'), 0.18);
  // el teclado beis, la alfombrilla con el ratón de bola, los altavoces, la pila de CD, la taza y las notas
  R.rect(188, 150, 262, 162, K); R.rect(189, 151, 261, 161, hex('#d8d0b8')); for (let j = 0; j < 3; j++) for (let i = 0; i < 17; i++) R.rect(191 + i * 4, 153 + j * 3, 193 + i * 4, 154 + j * 3, hex('#b0a890')); R.rect(205, 159, 240, 160, hex('#b0a890'));
  R.rect(268, 150, 306, 170, hex('#2a4a8a')); R.rect(268, 150, 306, 150, hex('#4a6aa8'));
  R.rect(178, 96, 190, 140, K); R.rect(179, 97, 189, 139, hex('#c8c0a8')); R.disco(184, 110, 3, hex('#5a5a5a')); R.disco(184, 126, 4, hex('#5a5a5a')); R.disco(184, 126, 2, hex('#8a8a8a'));
  for (let k = 0; k < 6; k++) { R.rect(140, 134 - k * 3, 164, 136 - k * 3, K); R.rect(141, 134 - k * 3, 163, 135 - k * 3, pal('#c8c8d8', '#e8e8f0', '#a8b8d8')[k % 3]); R.pset(152, 135 - k * 3, hex('#5a5a6a')); }
  R.rect(300, 128, 312, 140, K); R.rect(301, 129, 311, 139, hex('#e8e8f0')); R.rect(301, 129, 311, 131, hex('#c84a4a')); R.rect(312, 131, 314, 136, K);
  R.rect(12, 150, 26, 162, hex('#f0e070')); R.rect(16, 146, 30, 158, hex('#f8a8c8')); R.rect(18, 150, 26, 150, hex('#c87898')); R.rect(18, 153, 24, 153, hex('#c87898'));
});
const f4 = (t) => {
  R.copiar(M02());
  // el parpadeo del tubo y la luz del monitor en la pared
  luz(248, 86, 70, hex('#a8c8ff'), 0.14 + 0.03 * Math.sin(t * 50)); for (let y = 57; y < 116; y += 3) if (((y + Math.floor(t * 30)) % 9) === 0) for (let x = 203; x <= 293; x++) tine(x, y, hex('#ffffff'), 0.06);
  // el puntero del editor se mueve por el lienzo
  const pu = [ri(240 + Math.sin(t * 1.3) * 16), ri(88 + Math.cos(t * 1.7) * 10)]; R.linea(pu[0], pu[1], pu[0], pu[1] + 4, K); R.linea(pu[0], pu[1], pu[0] + 3, pu[1] + 3, K); R.pset(pu[0] + 1, pu[1] + 2, hex('#ffffff'));
  // la taza que humea
  for (let k = 0; k < 3; k++) { const u = (t * 0.5 + k / 3) % 1; tine(306 + Math.sin(u * 7 + k) * 2, 126 - u * 16, hex('#ffffff'), 0.45 * (1 - u)); }
  // el móvil en su soporte y las tres capas que salen al hacer clic («photo editing contest»; «2002»)
  const ca = ease(tramo(t, @R(18.60), @R(20.30)));
  T.pausa(R, 52, 168, t, { cual: 'movil', s: 2, capas: ca, desliza: 1 });
  // la mano con su manga de jersey en el ratón de bola: lo mueve y hace clic en «photo» y en «contest»
  const clic = pop(t, @R(18.80), 0.22) + pop(t, @R(19.30), 0.22), mx = ri(284 + Math.sin(t * 1.3) * 6), my = ri(160 + Math.cos(t * 1.7) * 3);
  R.rect(mx - 6, my - 4, mx + 6, my + 6, K); R.rect(mx - 5, my - 3, mx + 5, my + 5, hex('#e0d8c0')); R.rect(mx - 5, my - 3, mx - 1, my - 1, clic > 0.3 ? hex('#a8a090') : hex('#f0e8d0')); R.linea(mx, my - 4, mx + 4, my - 14, hex('#5a5a5a')); R.linea(mx + 4, my - 14, 270, 156, hex('#5a5a5a'));
  T.brazo(R, 336, 206, mx + 2, my + 2 - ri(clic * 1), '#2a5a4a', -1, { codo: [318, 186] });
  // Atom sobre la mesa mira las capas; en «2002» da un respingo y señala el número
  const sal = t > @R(20.35);
  AT.atom(R, 158, 176, t, { s: 2, dir: sal ? -1 : 1, pose: sal ? 'senala' : t > @R(18.9) ? 'quieto' : 'piensa', cara: sal ? 'sorpresa' : 'normal', habla: voz(t) });
};

// ── F5 · la Tierra desde el espacio: las fotos del esqueleto dan vueltas al mundo; en «again and again» el contador de
// vueltas sube; en «each time with a new story attached» cada foto lleva otra etiqueta; Atom, de luciérnaga, persigue
// una y la atrapa en «attached» ──
const ESP = () => capa('esp', () => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const via = Math.exp(-(((y - 40 - x * 0.3) / 26) ** 2)); R.pset(x, y, tono(pal('#05060e', '#0a0c1c', '#12142c', '#1c1c3e', '#2a2650'), 0.7 + via * 2.4 + hh(x >> 2, y >> 2, 3) * 0.5, x, y)); }
  // la nebulosa morada y la Vía Láctea con polvo de estrellas
  for (let y = 100; y < 180; y++) for (let x = 0; x < 120; x++) { const d = Math.hypot((x - 40) / 50, (y - 150) / 26); if (d < 1 && hh(x, y, 5) > d * 0.8 + 0.2) tine(x, y, hh(x >> 3, y >> 3) > 0.5 ? hex('#8a3a8a') : hex('#3a5aa8'), 0.35 * (1 - d)); }
  for (let k = 0; k < 420; k++) { const x = ri(hh(k, 1, 11) * 320), y = ri(hh(k, 2, 11) * 180); if (x > 274 && y < 48) continue; if (x > 18 && x < 172 && y < 22) continue; const via = Math.exp(-(((y - 40 - x * 0.3) / 26) ** 2)); if (hh(k, 3, 11) > 0.35 + via * 0.6) continue; R.pset(x, y, hh(k, 4, 11) > 0.8 ? hex('#ffffff') : hh(k, 4, 11) > 0.5 ? hex('#a8b0d8') : hex('#5a6090')); }
  // la Luna con cráteres abajo a la derecha
  R.disco(282, 150, 15, hex('#8a8a96')); R.disco(279, 147, 13, hex('#c8c8d0')); R.disco(276, 144, 9, hex('#e0e0e8'));
  for (const [i, j, r] of [[-5, -3, 2], [3, 2, 3], [-2, 6, 1], [6, -6, 2]]) { R.disco(282 + i, 150 + j, r, hex('#9a9aa6')); R.pset(282 + i - 1, 150 + j - 1, hex('#7a7a86')); }
});
const ORB = (a) => [160 + Math.cos(a) * 112, 96 + Math.sin(a) * 30 - Math.cos(a) * 12];
const f5 = (t) => {
  R.copiar(ESP());
  // estrellas que titilan
  for (let k = 0; k < 16; k++) { const x = ri(hh(k, 7, 2) * 320), y = ri(hh(k, 8, 2) * 180); if (x > 274 && y < 48) continue; if (Math.sin(t * 3 + k * 2.1) > 0.6) { R.pset(x, y, hex('#ffffff')); R.pset(x - 1, y, hex('#8a90c0')); R.pset(x + 1, y, hex('#8a90c0')); R.pset(x, y - 1, hex('#8a90c0')); R.pset(x, y + 1, hex('#8a90c0')); } }
  // el cometa que cruza despacio y el satélite
  { const u = ((t + 3) * 0.04) % 1, x = ri(lerp(-20, 340, u)), y = ri(lerp(150, 120, u)); for (let i = 0; i < 18; i++) tine(x - i, y + i * 0.3, hex('#c8e0ff'), 0.7 * (1 - i / 18)); R.pset(x, y, hex('#ffffff')); }
  { const x = ri(40 + ((t * 6) % 120)), y = ri(30 + Math.sin(t * 0.4) * 4); R.rect(x - 1, y - 1, x + 1, y + 1, hex('#c8c8d0')); R.rect(x - 6, y, x - 2, y, hex('#3a5ac8')); R.rect(x + 2, y, x + 6, y, hex('#3a5ac8')); if (Math.sin(t * 5) > 0.7) R.pset(x, y - 2, hex('#ff4a4a')); }
  // las fotos en órbita: primero las de detrás, luego la Tierra, luego las de delante
  const vuelta = t * 0.85, FOT = 5, at = @R(26.40), etq = (k) => ['!', '?', 'X', 'candado', 'corona'][(k + Math.floor((vuelta + k / FOT) )) % 5];
  const tags = t > @R(25.20);
  const foto = (k, a, s) => { const [x, y] = ORB(a), w = ri(7 * s), h = ri(5 * s); R.rect(x - w - 1, y - h - 1, x + w + 1, y + h + 1, K); R.rect(x - w, y - h, x + w, y + h, hex('#f4f4ee'));
    for (let j = -h + 1; j < h; j++) for (let i = -w + 1; i < w; i++) R.pset(ri(x + i), ri(y + j), j < -h + 3 ? hex('#8ab8e0') : hex('#c8a060'));
    R.rect(ri(x - w + 4), ri(y), ri(x + w - 3), ri(y), hex('#fffaf0')); R.disco(ri(x - w + 3), ri(y - 1), s > 1.5 ? 2 : 1, hex('#fffaf0')); if (s > 1.5) { for (let i = 0; i < 5; i++) R.linea(ri(x - w + 7 + i * 3), ri(y - 3), ri(x - w + 7 + i * 3), ri(y + 3), hex('#fffaf0')); R.pset(ri(x - w + 2), ri(y - 2), K); R.pset(ri(x - w + 4), ri(y - 2), K); }
    if (tags && s > 1.5) { const c = k % 2 ? hex('#ffe890') : hex('#ff8a8a'); R.rect(ri(x + w - 2), ri(y - h - 7), ri(x + w + 6), ri(y - h + 1), K); R.rect(ri(x + w - 1), ri(y - h - 6), ri(x + w + 5), ri(y - h), c); R.icono(etq(k), ri(x + w), ri(y - h - 5), K, c, 1); }
    for (let i = 1; i < 6; i++) { const [qx, qy] = ORB(a - i * 0.05); tine(qx, qy, hex('#c8e0ff'), 0.4 * (1 - i / 6)); } };
  const LS = []; for (let k = 0; k < FOT; k++) { if (k === 2 && t > at) continue; const a = vuelta * 2 + k * 6.283 / FOT; LS.push([k, a, Math.sin(a + 0.4) > 0]); }
  for (const [k, a, del] of LS) if (!del) foto(k, a, 1.1);
  // la Tierra que gira, con su halo azul, la noche a la derecha y las nubes
  luz(160, 96, 72, hex('#4a8ae8'), 0.35);
  R.globo(160, 96, 56, -t * 8 - 20, {});
  for (let y = 40; y <= 152; y++) for (let x = 104; x <= 216; x++) { const u = (x - 160) / 56, v = (y - 96) / 56, d = u * u + v * v; if (d > 1) continue; const sh = u * 0.8 + v * 0.3;
    if (sh > 0.35) tine(x, y, hex('#0a0e24'), Math.min(0.75, (sh - 0.35) * 2.2)); if (sh > 0.55 && hh(x, y, 2) > 0.97) R.pset(x, y, hex('#ffd070'));
    const nb = Math.sin((x + t * 3) * 0.13 + Math.sin(y * 0.21) * 2.2) * Math.sin(y * 0.19 + x * 0.04 + 1); if (sh < 0.5 && nb > 0.45 && nb - 0.45 > BAY[y & 3][x & 3] / 40) tine(x, y, hex('#ffffff'), 0.6); }
  luz(142, 80, 46, hex('#cfe8ff'), 0.28);
  for (let a = 0; a < 6.283; a += 0.01) tine(160 + Math.cos(a) * 57, 96 + Math.sin(a) * 57, hex('#8ac8ff'), 0.5);
  for (const [k, a, del] of LS) if (del) foto(k, a, 1.7);
  // el contador de vueltas: 1, 2, 3 en «again and again»
  const n = t < @R(23.86) ? 1 : t < @R(24.34) ? 2 : 3 + Math.floor(Math.max(0, t - @R(25)) / 0.9);
  if (t > @R(22.6)) R.numero(String(n), 46, 52 - ri(pop(t, @R(23.86), 0.25) * 3 + pop(t, @R(24.34), 0.25) * 3), { centro: true });
  // Atom de luciérnaga persigue una foto y la atrapa en «attached»
  const [fx, fy] = ORB(vuelta * 2 + 2 * 6.283 / FOT), ax = t < at ? lerp(fx, 40, 0.0) - 18 * Math.cos(vuelta * 2 + 2 * 6.283 / FOT) : lerp(fx - 14, 70, ease(tramo(t, at, at + 1.2))), ay = t < at ? fy - 16 : lerp(fy - 16, 120, ease(tramo(t, at, at + 1.2)));
  AT.luciernaga(R, ri(ax), ri(ay), t, { cara: t > at ? 'sonrisa' : 'sorpresa', dir: -1 });
  if (t > at) { const x = ri(ax) + 10, y = ri(ay) + 2; R.rect(x - 8, y - 6, x + 8, y + 6, K); R.rect(x - 7, y - 5, x + 7, y + 5, hex('#f4f4ee')); for (let j = -4; j <= 4; j++) for (let i = -6; i <= 6; i++) R.pset(x + i, y + j, j < -2 ? hex('#8ab8e0') : hex('#c8a060')); R.rect(x - 4, y, x + 5, y, hex('#fffaf0'));
    R.rect(x + 4, y - 13, x + 12, y - 5, K); R.rect(x + 5, y - 12, x + 11, y - 6, hex('#ffe890')); R.icono('?', x + 6, y - 12, K, hex('#ffe890'), 1); }
};

// ── C1 · la tienda de campaña de Warren (1869): el mapa de Siria y el Líbano clavado en la lona; en «real» clava la
// chincheta en el Hermón, que brilla en «fascinating»; en «because» coge el bastón y sale por la puerta ──
const TIE = () => capa('tie', () => {
  // la lona con su luz de día que la atraviesa, las costuras y los vientos; el techo inclinado
  for (let y = 0; y < 150; y++) for (let x = 0; x < 320; x++) { const s = (x % 54) < 2, ar = y < 30 - Math.abs(x - 160) * 0.12; R.pset(x, y, s ? hex('#a08a5a') : tono(pal('#a89060', '#c0a870', '#d4bc84', '#e4d098'), 1.4 + (y / 150) * 0.6 + Math.sin(x * 0.11) * 0.25 + hh(x >> 2, y >> 3, 4) * 0.45 - (ar ? 0.9 : 0) + Math.max(0, 1 - Math.hypot(x - 290, y - 80) / 120) * 0.8, x, y)); }
  for (let x = 0; x < 320; x++) { const y = ri(30 - Math.abs(x - 160) * 0.12); R.pset(x, y, hex('#8a7448')); }
  // el mástil
  R.rect(158, 0, 162, 150, hex('#5a3a1e')); R.rect(158, 0, 158, 150, hex('#8a5a2e'));
  // la puerta de la tienda abierta (x 262–318): fuera, el Hermón nevado al sol, el cielo y el valle
  for (let y = 40; y < 150; y++) for (let x = 266; x < 316; x++) { const m = 76 + Math.abs(x - 296) * 0.9; R.pset(x, y, y < m ? tono(pal('#5a8ad0', '#7aa8e0', '#a8cdf0'), (y - 40) / 18, x, y) : y < 112 ? tono(pal('#a8b8d0', '#d8e0ee', '#f4f6fa'), 2.2 - (y - m) / 14 - (x > 296 ? 0.6 : 0), x, y) : tono(pal('#8a7a4a', '#a8945a', '#c0a870'), 1 + hh(x, y, 2), x, y)); }
  R.poligono([[262, 40], [266, 40], [266, 150], [262, 150]], hex('#8a7448')); R.poligono([[316, 40], [319, 40], [319, 150], [316, 150]], hex('#8a7448'));
  R.poligono([[256, 34], [270, 40], [276, 150], [256, 150]], hex('#b49c68')); for (let y = 40; y < 150; y += 6) R.linea(258, y, 272, y + 2, hex('#a08a5a'));
  // el suelo de tierra con la estera
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tono(pal('#5a4428', '#6a5232', '#7a603c', '#8a6e48'), 1.6 + hh(x >> 2, y >> 1, 6) * 1.0 - (y - 150) / 40, x, y));
  for (let y = 156; y < 174; y++) for (let x = 40; x < 210; x++) R.pset(x, y, (x + y) % 6 < 3 ? hex('#8a3a2a') : hex('#a85a3a'));
  // el mapa clavado en la lona (x 30–150, y 40–132): mar, costa, la cordillera, el Hermón con nieve, el Jordán y los lagos
  R.rect(28, 38, 152, 134, hex('#6a5432')); for (let y = 40; y <= 132; y++) for (let x = 30; x <= 150; x++) { const c = 68 - (y - 40) * 0.18 + Math.sin(y * 0.2) * 3; R.pset(x, y, x < c ? tono(pal('#a8b8b0', '#bcc8bc', '#cfd8c8'), 1.2 + hh(x >> 1, y >> 1, 3) * 0.8, x, y) : tono(pal('#d8c49a', '#e4d4ac', '#efe2bc'), 1.4 + hh(x >> 2, y >> 2, 5) * 0.8, x, y)); }
  for (let y = 42; y < 132; y += 5) for (let x = 32; x < 60; x += 9) { const c = 68 - (y - 40) * 0.18; if (x + 6 < c) R.linea(x, y, x + 4, y, hex('#8a9a94')); }
  for (let y = 40; y <= 132; y++) { const c = ri(68 - (y - 40) * 0.18 + Math.sin(y * 0.2) * 3); R.pset(c, y, hex('#4a3a2a')); R.pset(c + 1, y, hex('#8a7a5a')); }
  for (let k = 0; k < 16; k++) { const x = 80 + k * 2 + ri(Math.sin(k) * 3), y = 46 + k * 4; for (let i = -2; i <= 2; i++) R.pset(x + i, y + Math.abs(i), hex('#8a6a44')); }
  R.poligono([[104, 76], [112, 62], [120, 76]], hex('#7a5a3a')); R.poligono([[108, 69], [112, 62], [116, 69]], hex('#ffffff'));
  for (let y = 78; y < 130; y++) R.pset(ri(110 + Math.sin(y * 0.3) * 2), y, hex('#3a6a9a')); R.disco(111, 96, 3, hex('#3a6a9a')); R.disco(110, 112, 5, hex('#3a6a9a')); R.disco(110, 112, 3, hex('#5a8ab8'));
  for (const [x, y] of [[136, 60], [84, 104], [96, 52]]) { R.rect(x - 1, y - 1, x + 1, y + 1, hex('#4a3a2a')); R.pset(x, y, hex('#c84a3a')); }
  for (let k = 0; k < 20; k++) R.pset(96 + k * 2, 52 + ri(Math.sin(k * 0.5) * 2) + (k < 10 ? 0 : 1), k % 2 ? hex('#8a6a44') : hex('#e4d4ac'));
  // la rosa de los vientos y la escala del mapa
  for (let k = 0; k < 8; k++) { const a = k * 0.785, l = k % 2 ? 4 : 8; R.linea(46, 116, ri(46 + Math.cos(a) * l), ri(116 + Math.sin(a) * l), k === 6 ? hex('#c84a3a') : hex('#4a3a2a')); }
  R.rect(118, 126, 146, 127, hex('#4a3a2a')); for (let i = 0; i < 4; i++) R.rect(118 + i * 7, 126, 121 + i * 7, 127, hex('#efe2bc'));
  for (const [x, y] of [[31, 41], [149, 41], [31, 131], [149, 131]]) { R.disco(x, y, 1, hex('#c8a040')); }
  // la cama de campaña, el baúl con remaches y el farol colgado del mástil
  R.rect(176, 122, 248, 132, K); R.rect(177, 123, 247, 130, hex('#6a7a5a')); R.rect(177, 123, 247, 124, hex('#8a9a74')); for (const x of [180, 244]) R.rect(x, 132, x + 2, 150, hex('#5a3a1e')); R.rect(186, 118, 204, 124, hex('#e8e0d0'));
  R.rect(180, 134, 226, 150, K); R.rect(181, 135, 225, 149, hex('#6a4426')); R.rect(181, 135, 225, 137, hex('#8a5a32')); for (const x of [190, 216]) R.rect(x, 135, x + 2, 149, hex('#3a2a1a')); R.rect(201, 140, 205, 144, hex('#c8a040'));
  // la mesa plegable con el sextante, el tintero, el cuaderno y la taza
  R.rect(24, 140, 92, 143, K); R.rect(25, 140, 91, 142, hex('#8a5a32')); R.rect(25, 140, 91, 140, hex('#aa7a4a')); for (const x of [30, 82]) { R.linea(x, 143, x + 8, 158, hex('#5a3a1e')); R.linea(x + 8, 143, x, 158, hex('#5a3a1e')); }
  R.rect(40, 134, 60, 139, hex('#e8e0c8')); R.rect(40, 134, 60, 134, hex('#c8b898')); R.linea(50, 134, 50, 139, hex('#a89878'));
  R.rect(66, 135, 70, 139, K); R.rect(67, 136, 69, 139, hex('#2a2a3a')); R.linea(70, 135, 76, 128, hex('#e8e0d0'));
  for (let a = 3.14; a <= 6.28; a += 0.1) R.pset(ri(200 + Math.cos(a) * 9), ri(133 + Math.sin(a) * 9), hex('#c8a040')); R.linea(200, 133, 200, 124, hex('#c8a040')); R.linea(200, 133, 208, 128, hex('#c8a040'));
  R.rect(78, 133, 86, 139, K); R.rect(79, 134, 85, 139, hex('#c8c8d0')); R.rect(86, 135, 88, 137, K);
  // el teodolito en su trípode, la cantimplora y el salacot colgados del mástil, el rollo de cuerda y el taburete
  for (const [a, b] of [[236, 150], [244, 150], [252, 150]]) R.linea(244, 110, a, b, hex('#5a3a1e')); R.rect(238, 100, 250, 110, K); R.rect(239, 101, 249, 109, hex('#c8a040')); R.rect(234, 103, 238, 107, K); R.rect(235, 104, 237, 106, hex('#8ab0c8')); R.rect(250, 104, 254, 106, K); R.rect(239, 101, 249, 102, hex('#f0d070'));
  R.linea(163, 80, 168, 92, hex('#5a3a1e')); R.disco(170, 98, 6, K); R.disco(170, 98, 5, hex('#6a7a5a')); R.disco(168, 96, 2, hex('#8a9a74')); R.rect(169, 90, 171, 92, hex('#c8c8d0'));
  R.disco(150, 86, 7, K); R.disco(150, 86, 6, hex('#e8e0c8')); R.rect(142, 87, 158, 89, K); R.rect(143, 87, 157, 88, hex('#d8d0b8')); R.rect(146, 84, 154, 84, hex('#8a3a2a'));
  for (let k = 0; k < 4; k++) for (let a = 0; a < 6.28; a += 0.2) R.pset(ri(232 + Math.cos(a) * (8 - k)), ri(166 + Math.sin(a) * (3 - k * 0.5)), k % 2 ? hex('#a8844a') : hex('#c8a060'));
  R.rect(126, 156, 142, 158, K); R.rect(127, 156, 141, 157, hex('#8a5a32')); R.linea(128, 158, 140, 170, hex('#5a3a1e')); R.linea(140, 158, 128, 170, hex('#5a3a1e'));
});
const c1 = (t) => {
  R.copiar(TIE());
  // la luz del sol que entra por la puerta y las motas
  luz(286, 120, 52, hex('#fff0c0'), 0.25); motas(200, 60, 300, 150, t, 14, hex('#fff4d0'), 3);
  // fuera: las nubes que pasan y la mula que cruza (recortadas a la puerta)
  R.recorte([266, 40, 315, 149]);
  for (let k = 0; k < 2; k++) { const x = ri(250 + ((t * (2 + k) + k * 40) % 90)), y = 50 + k * 8; for (let i = -6; i <= 6; i++) R.pset(x + i, y, hex('#ffffff')), R.pset(x + i + 1, y + 1, hex('#d8e4f0')); }
  R.recorte(null);
  // el farol que se mece en el mástil
  { const a = Math.sin(t * 1.4) * 0.12, x = ri(160 + Math.sin(a) * 18), y = 56; R.linea(160, 38, x, y, hex('#3a2a1a')); R.rect(x - 3, y, x + 3, y + 9, K); R.rect(x - 2, y + 1, x + 2, y + 8, hex('#ffe8a0')); R.rect(x - 3, y + 9, x + 3, y + 10, hex('#5a5a5a')); luz(x, y + 5, 14, hex('#ffd890'), 0.25); }
  // Warren mira el mapa, clava la chincheta en el Hermón en «real» y señala en «fascinating»; en «because» se va
  const clava = @H(30.17), va = ease(tramo(t, @H(32.30), @H(33.35))), x = ri(lerp(98, 236, va));
  // el guía espera en la puerta, a contraluz, y en «because» le llama con la mano
  R.actor(EN.beduinoEN, 274, 150, t, { dir: -1, dedo: t > @H(32.2), habla: t > @H(32.2) && Math.sin(t * 14) > 0, sonrisa: t > @H(31.3) });
  const a = R.actor(EN.warrenEN, x, 150, t, { dir: va > 0 ? 1 : -1, anda: va > 0 && va < 1, dedo: t > clava - 0.7 && t < @H(32.2), sonrisa: t > @H(31.3), habla: t > @H(30.8) && t < @H(32.0) && Math.sin(t * 15) > 0 });
  const pinB = ease(tramo(t, clava - 0.5, clava));
  if (t > clava - 0.5) T.chincheta(R, 112, 64, t, T.C.rojo, { baja: pinB });
  if (t > @H(31.27)) { const b = tramo(t, @H(31.27), @H(31.9)); luz(112, 64, 16, hex('#fff0a0'), 0.5 * Math.sin(Math.min(1, b) * Math.PI) + 0.12); chispas(112, 64, t, 8, 12, hex('#ffe890'), 4); }
  // el bastón de Warren apoyado en la mesa y, al salir, en su mano
  if (va <= 0) { R.linea(152, 108, 150, 150, hex('#6a4a2a')); R.pset(152, 107, hex('#c8c8d0')); }
  else if (a && a.cabeza) { const hx = a.cabeza[0] + 8, hy = a.cabeza[1] + 8; R.linea(hx, hy - 12, hx - 2, 150, hex('#6a4a2a')); }
  // la cortina de la puerta, por delante
  for (let y = 34; y < 150; y++) { const d = ri(Math.sin(t * 1.6 + y * 0.05) * 1.5); for (let x = 316 + d; x < 320; x++) R.pset(x, y, tono(pal('#a08a5a', '#b49c68', '#c8b07a'), 1 + (x % 3 === 0 ? -0.6 : 0.3), x, y)); }
};

// ── C2 · la ladera del Hermón al sol (1869): Warren sube con su bastón detrás del guía y la mula; en «Charles Warren»
// mira arriba y alza la mano; en «top of Mount Hermon» el guía señala la cima ──
const LAD = () => capa('lad', () => {
  cieloDia(0, 110, pal('#3a6ab8', '#4a7ac8', '#5a8ad4', '#78a4e0', '#a8c8ec', '#cde0f4'));
});
const LADT = () => capa('ladt', () => {
  // la cordillera lejana nevada (el Antilíbano) y el valle con sus campos, en la bruma
  for (let x = 0; x < 320; x++) { const m = 92 - Math.abs(Math.sin(x * 0.021) * 18) - Math.abs(Math.sin(x * 0.053 + 1) * 8); for (let y = ri(m); y < 122; y++) R.pset(x, y, y < m + 6 + Math.sin(x * 0.3) * 2 ? tono(pal('#c8d4e8', '#e4ecf6'), 1 - (x % 9 < 3 ? 0.5 : 0), x, y) : tono(pal('#8a98b8', '#9aa6c4', '#aab4cc'), 1.4 + hh(x >> 2, y >> 2, 5) * 0.6 - (y - m) / 30, x, y)); }
  for (let y = 112; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tono(pal('#8a9a7a', '#9aa884', '#aab490', '#bcc0a0'), 1.5 + Math.sin(x * 0.05 + y * 0.2) * 0.4 + hh(x >> 3, y >> 2, 9) * 0.8 - (y - 112) / 40, x, y));
  for (let k = 0; k < 10; k++) { const x = ri(hh(k, 1, 4) * 200), y = 120 + ri(hh(k, 2, 4) * 14); R.rect(x, y, x + 2, y + 1, hex('#d8c8a8')); R.pset(x + 1, y - 1, hex('#a86a4a')); }
  // la ladera de nieve en diagonal (de abajo a la izquierda hasta la cima, arriba a la derecha) con roca, sombras y la senda
  const L = (x) => 180 - x * 0.42;
  for (let x = 0; x < 320; x++) { const y0 = ri(L(x) - 18 + Math.sin(x * 0.09) * 4); for (let y = Math.max(0, y0); y < 180; y++) { const d = y - y0, som = Math.sin(x * 0.06 + y * 0.11) > 0.6;
      R.pset(x, y, tono(pal('#9aaac8', '#b8c6de', '#d8e2f0', '#f0f4fa', '#ffffff'), 3 - (som ? 1.2 : 0) - d / 60 + hh(x >> 1, y >> 1, 3) * 0.5, x, y)); } }
  for (const [x, y, w, h] of [[30, 174, 10, 7], [128, 150, 13, 9], [176, 118, 8, 6], [262, 108, 11, 8], [302, 92, 8, 6], [214, 172, 16, 10], [92, 178, 9, 5], [292, 162, 13, 9], [240, 140, 7, 5]]) pena(x, y, w, h, x);
  // las huellas de la senda y los mojones
  for (let x = 20; x < 260; x += 7) { const y = ri(L(x) + 4); R.pset(x, y, hex('#8a9ab8')); R.pset(x + 3, y + 2, hex('#8a9ab8')); }
  for (const [x, s] of [[70, 1], [214, 0.8]]) { const y = ri(L(x) + 2); for (let j = 0; j < 4; j++) R.rect(x - 4 + j, y - j * 3, x + 4 - j, y - j * 3 + 2, j % 2 ? hex('#6a6270') : hex('#8a8290')); }
  // la cima con la ruina del templo, pequeña, arriba a la derecha
  for (let i = 0; i < 6; i++) R.rect(222 + i * 7, 70 - (i % 2) * 3, 227 + i * 7, 76, hex('#c8b89a')); R.rect(238, 60, 241, 76, hex('#d8c8aa'));
  // matas secas y piedras sueltas
  for (let k = 0; k < 18; k++) { const x = ri(hh(k, 5, 3) * 300), y = ri(L(x) + 8 + hh(k, 6, 3) * 40); if (y > 178) continue; R.rect(x, y, x + 3, y + 1, hex('#5a5048')); R.pset(x + 1, y - 1, hex('#8a8290')); }
});
const LADL = (x) => 180 - x * 0.42 + 4;
const c2 = (t) => {
  R.copiar(LAD());
  // el sol, las nubes a tres velocidades y el águila que planea
  R.disco(250, 22, 9, hex('#fff8d0')); R.disco(250, 22, 7, hex('#ffffff')); luz(250, 22, 26, hex('#fff8d0'), 0.3);
  nubesDia(t, 30, 86, 2);
  { const a = t * 0.5, x = 120 + Math.cos(a) * 40, y = 50 + Math.sin(a) * 10, al = Math.sin(t * 2) > 0.3; R.linea(ri(x) - 6, ri(y) - (al ? 2 : 0), ri(x), ri(y), hex('#3a2a20')); R.linea(ri(x), ri(y), ri(x) + 6, ri(y) - (al ? 2 : 0), hex('#3a2a20')); R.pset(ri(x), ri(y) + 1, hex('#5a4030')); }
  sobre(LADT());
  // la nieve que vuela por la ladera
  for (let k = 0; k < 40; k++) { const x = ((hh(k, 1, 5) * 360 + t * (40 + hh(k, 2, 5) * 30)) % 360) - 20, y = LADL(x) - 6 - hh(k, 3, 5) * 30 + Math.sin(t * 3 + k) * 2; tine(x, y, hex('#ffffff'), 0.8); }
  // la cordada sube: el guía con la mula delante, Warren detrás con su bastón
  const u = ease(tramo(t, @H(33.40), @H(38.20))), xg = lerp(96, 214, u), xw = lerp(30, 150, u);
  const xm = xg - 40; PIEZAS_NX.mula(R, ri(xm), ri(LADL(xm + 12)), { t, dir: 1 });
  R.linea(ri(xm + 30), ri(LADL(xm + 30) - 18), ri(xg + 2), ri(LADL(xg) - 12), hex('#8a6a3a'));
  const gu = t > @H(37.6);
  R.actor(EN.beduinoEN, ri(xg), ri(LADL(xg)), t, { dir: 1, anda: u < 1 && !gu, dedo: gu, habla: gu && Math.sin(t * 14) > 0 });
  const wm = t > @H(35.5) && t < @H(36.6);
  const w = R.actor(EN.warrenEN, ri(xw), ri(LADL(xw)), t, { dir: 1, anda: u < 1 && !wm, dedo: wm, sonrisa: t > @H(36.6), sostiene: !wm });
  if (w && w.mano && !wm) { const [mx, my] = w.mano; R.linea(mx + 2, my - 6, mx - 2, my + 10, hex('#6a4a2a')); R.pset(mx + 2, my - 7, hex('#c8c8d0')); }
};

// ── C3 · las ruinas del templo de cerca: el guía señala un montón de nieve en «ruins»; Warren cava con la pala y en
// «a stone» sale la piedra; en «Greek inscription» los renglones relucen ──
const RUI = () => capa('rui', () => { cieloDia(0, 96, pal('#2a5aa8', '#3a6ab8', '#4a7cc6', '#6a98d8', '#94b8e6')); });
const RUIT = () => capa('ruit', () => {
  // el mar de nubes abajo, al fondo, y dos picos que asoman
  for (let y = 78; y < 104; y++) for (let x = 0; x < 320; x++) { const o = Math.sin(x * 0.05) * 3 + Math.sin(x * 0.13) * 2; if (y > 84 + o) R.pset(x, y, tono(pal('#b8c4dc', '#d8e0ee', '#f4f6fa'), 2 - (y - 84 - o) / 10, x, y)); }
  R.poligono([[18, 86], [44, 66], [70, 86]], hex('#8a96b8')); R.poligono([[36, 72], [44, 66], [52, 72]], hex('#f4f6fa'));
  // el muro del recinto, al fondo: sillares con juntas
  for (let y = 70; y < 112; y++) for (let x = 0; x < 320; x++) { const top = 74 + ri(Math.abs(Math.sin(x * 0.04)) * 10) + (x > 140 && x < 190 ? 16 : 0); if (y < top) continue; const f = (y - 70) >> 3, j = (y - 70) % 8 === 0 || (x + (f % 2) * 9) % 18 === 0;
    R.pset(x, y, j ? hex('#8a7a62') : tono(pal('#a89678', '#c0ae8e', '#d4c4a4', '#e4d6b8'), 2 - (y - top) / 30 + hh((x + (f % 2) * 9) / 18 | 0, f, 3) * 0.9, x, y)); }
  // el suelo de nieve y roca del recinto
  for (let y = 108; y < 180; y++) for (let x = 0; x < 320; x++) { const rz = Math.sin(x * 0.09 + y * 0.7 + Math.sin(x * 0.02 + y * 0.05) * 4); R.pset(x, y, tono(pal('#98a8c8', '#b8c6de', '#d8e2f0', '#f0f4fa', '#ffffff'), 2.9 + Math.sin(x * 0.05 + y * 0.13) * 0.6 - (y < 116 ? 1.2 : 0) + hh(x >> 1, y >> 1, 2) * 0.45 - (rz > 0.82 ? 1.1 : 0) + (rz < -0.9 ? 0.6 : 0), x, y)); }
  for (const [x, y, w, h] of [[40, 172, 11, 7], [300, 174, 13, 8], [112, 178, 8, 5], [236, 164, 7, 5], [168, 112, 6, 4]]) pena(x, y, w, h, x);
  // las huellas en la nieve y la sombra del muro
  for (let x = 0; x < 320; x++) for (let y = 108; y < 113; y++) tine(x, y, hex('#6a7aa0'), 0.25 - (y - 108) * 0.05);
  for (let k = 0; k < 14; k++) { const x = 30 + k * 12, y = 160 + ri(Math.sin(k) * 3); R.pset(x, y, hex('#8a9ab8')); R.pset(x + 3, y + 2, hex('#8a9ab8')); }
  // el arco roto en lo alto del muro (las dos jambas y la dovela que queda)
  for (const x of [262, 296]) { R.rect(x, 52, x + 7, 76, K); for (let y = 53; y < 76; y++) for (let i = 1; i < 7; i++) R.pset(x + i, y, (y - 53) % 6 === 0 ? hex('#8a7a62') : tono(pal('#a89678', '#c8b898', '#e0d2b4'), 2 - i / 5, x + i, y)); }
  R.rect(258, 46, 307, 53, K); for (let y = 47; y < 53; y++) for (let x = 259; x < 307; x++) R.pset(x, y, y === 47 ? hex('#f0e4c8') : (x - 259) % 6 === 0 && y > 49 ? hex('#a89678') : tono(pal('#b8a688', '#d4c4a4', '#e4d6b8'), 2 - (y - 47) / 4, x, y)); for (let x = 259; x < 307; x++) if (x % 3) R.pset(x, 46, hex('#ffffff'));
  // tambores de columna caídos, una basa, un trozo de cornisa con dentículos y el dintel partido
  const tam = (x, y, w, h) => { R.rect(x, y, x + w, y + h, K); for (let j = 1; j < h; j++) for (let i = 1; i < w; i++) R.pset(x + i, y + j, tono(pal('#a89678', '#c8b898', '#e0d2b4'), 2 - j / h * 1.6 + (i % 5 === 0 ? -0.6 : 0), x + i, y + j)); R.disco(x + w, y + ri(h / 2), ri(h / 2), hex('#d8caa8')); R.disco(x + w, y + ri(h / 2), ri(h / 2) - 2, hex('#c8b898')); };
  tam(18, 128, 30, 14); tam(250, 140, 26, 12); tam(278, 116, 20, 10);
  R.rect(60, 104, 96, 118, K); for (let y = 105; y < 118; y++) for (let x = 61; x < 96; x++) R.pset(x, y, y < 109 ? ((x % 4) < 2 ? hex('#e0d2b4') : hex('#a89678')) : tono(pal('#b0a080', '#c8b898', '#e0d2b4'), 2 - (y - 109) / 6, x, y));
  R.rect(212, 96, 246, 126, K); for (let y = 97; y < 126; y++) for (let x = 213; x < 246; x++) R.pset(x, y, tono(pal('#a89678', '#c0ae8e', '#d8c8a6'), 2 - (x - 213) / 30 + hh(x >> 2, y >> 2) * 0.5, x, y)); R.rect(212, 96, 246, 98, hex('#e8dcc0'));
  // matas de nieve sobre las piedras
  for (const [x, y, w] of [[18, 127, 30], [250, 139, 26], [212, 95, 34], [60, 103, 36]]) for (let i = 0; i < w; i++) R.pset(x + i, y - (i % 7 < 4 ? 1 : 0), hex('#ffffff'));
});
const c3 = (t) => {
  R.copiar(RUI());
  R.disco(70, 26, 8, hex('#fff8d0')); R.disco(70, 26, 6, hex('#ffffff')); luz(70, 26, 24, hex('#fff8d0'), 0.3);
  nubesDia(t, 24, 70, 5);
  for (let k = 0; k < 3; k++) pajaro(((t * (9 + k * 3) + k * 90) % 360) - 20, 40 + k * 9, t, k);
  sobre(RUIT());
  // el cuervo que salta sobre el tambor de la derecha
  { const b = Math.max(0, Math.sin(t * 2.6)) > 0.9 ? 2 : 0, x = 286, y = 113 - b; R.rect(x, y - 4, x + 6, y, K); R.rect(x + 5, y - 6, x + 7, y - 4, K); R.pset(x + 8, y - 5, hex('#e8b830')); R.rect(x - 2, y - 3, x, y - 2, K); R.pset(x + 2, y + 1, K); R.pset(x + 4, y + 1, K); }
  // la piedra que sale de la nieve en «a stone»: lápida tumbada con renglones que relucen en «Greek inscription»
  const sale = ease(tramo(t, @H(40.40), @H(41.45))), ins = tramo(t, @H(41.95), @H(43.0)), PX = 132, PY = 126;
  { const h = ri(lerp(4, 24, sale)); R.rect(PX, PY - h, PX + 48, PY + 2, K); for (let y = PY - h + 1; y <= PY + 1; y++) for (let x = PX + 1; x < PX + 48; x++) R.pset(x, y, tono(pal('#b8aa88', '#d0c4a2', '#e4dabc'), 2 - (x - PX) / 60 + hh(x >> 1, y >> 1, 8) * 0.5, x, y));
    for (let j = 0; j < 4; j++) { const y = PY - h + 4 + j * 5; if (y > PY - 1) continue; for (let x = PX + 4; x < PX + 44; x += 3) if (hh(x, j, 3) > 0.25) { const g = ins > j / 4; R.rect(x, y, x + 1, y + 1, g ? hex('#ffd84a') : hex('#7a6a50')); if (hh(x, j, 4) > 0.6) R.pset(x + 1, y - 1, g ? hex('#fff0a0') : hex('#7a6a50')); } }
    if (ins > 0) luz(PX + 24, PY - h + 10, 30, hex('#fff0a0'), 0.25 * Math.sin(Math.min(1, ins) * Math.PI) + 0.1);
    // el montón de nieve que la tapa y se va
    const nm = 1 - sale; if (nm > 0) for (let y = PY - 30; y <= PY + 2; y++) for (let x = PX - 10; x <= PX + 58; x++) { const d = ((x - PX - 24) / 36) ** 2 + ((y - PY - 2) / (28 * nm + 2)) ** 2; if (d < 1) R.pset(x, y, tono(pal('#b8c6de', '#d8e2f0', '#f4f6fa', '#ffffff'), 3 - d * 1.6 - (x > PX + 30 ? 0.6 : 0), x, y)); } }
  // la nieve que salta de la pala
  for (let k = 0; k < 14; k++) { const ph = ((t - @H(39.9)) * 2.2 + k / 14) % 1; if (t < @H(39.9) || t > @H(41.5)) break; const x = PX - 6 - ph * 30 + hh(k, 1) * 6, y = PY - 10 - Math.sin(ph * Math.PI) * 24; R.rect(ri(x), ri(y), ri(x) + 1, ri(y) + 1, hex('#ffffff')); }
  // Warren entra con la pala, cava, y en «stone» se sorprende y señala; el guía señala el montón
  const ent = ease(tramo(t, @H(38.30), @H(39.6))), wx = ri(lerp(30, 100, ent)), cava = t > @H(39.8) && t < @H(41.4), vista = t > @H(41.45);
  const w = R.actor(EN.warrenEN, wx, 152, t, { dir: 1, anda: ent > 0 && ent < 1, sostiene: !vista ? [wx + 22, cava ? 140 + ri(Math.sin(t * 9) * 4) : 136] : false, sorpresa: vista && t < @H(42.4), sonrisa: t > @H(42.4), dedo: vista });
  if (w && w.mano && !vista) { const [mx, my] = w.mano; R.linea(mx - 4, my - 10, mx + 6, my + 8, hex('#6a4a2a')); R.rect(mx + 5, my + 8, mx + 10, my + 12, hex('#8a8a96')); R.rect(mx + 5, my + 8, mx + 10, my + 8, hex('#c8c8d0')); }
  if (vista) { R.linea(wx - 6, 140, wx - 2, 152, hex('#6a4a2a')); R.rect(wx - 9, 136, wx - 4, 140, hex('#8a8a96')); }
  const gd = t > @H(39.3) && t < @H(40.6);
  R.actor(EN.beduinoEN, 196, 152, t, { dir: -1, dedo: gd, sorpresa: vista && t < @H(42.6), sonrisa: t > @H(42.6), habla: gd && Math.sin(t * 14) > 0 });
};

// ── C4 · la piedra de cerca: la mano de Warren sigue los renglones con el dedo y se encienden con la voz: «by command
// of the greatest and holy god», «those who swear an oath», «from here» (y en «here» da un toque y sale un anillo) ──
const PIE = () => capa('pie', () => {
  cieloDia(0, 90, pal('#2a5aa8', '#3a6ab8', '#4a7cc6', '#6a98d8', '#94b8e6'));
  for (let y = 70; y < 180; y++) for (let x = 0; x < 320; x++) { const o = Math.sin(x * 0.05) * 3 + Math.sin(x * 0.13) * 2; if (y > 78 + o) R.pset(x, y, y < 108 ? tono(pal('#b8c4dc', '#d8e0ee', '#f4f6fa'), 2 - (y - 78 - o) / 14, x, y) : tono(pal('#a8b8d4', '#c8d4e8', '#e4ecf6', '#ffffff'), 2.4 + Math.sin(x * 0.07 + y * 0.2) * 0.5 + hh(x >> 1, y >> 1, 2) * 0.5, x, y)); }
  for (const [x, y, w, h] of [[24, 176, 14, 10], [292, 178, 18, 12], [40, 120, 6, 3]]) pena(x, y, w, h, x);
});
const PIEST = () => capa('piest', () => {  // la estela de caliza (x 66–254, y 22–172): bisel, desconchones, liquen y ocho renglones de trazos que no se leen
  R.rect(64, 20, 256, 174, K);
  for (let y = 21; y < 174; y++) for (let x = 65; x < 256; x++) { const bis = x < 70 ? 1 : x > 250 ? -1.2 : y < 26 ? 0.8 : 0; R.pset(x, y, tono(pal('#9a8c6e', '#b8aa88', '#d0c4a2', '#e4dabc', '#f0e8d0'), 2.3 + bis - (x - 65) / 260 + hh(x >> 2, y >> 2, 8) * 0.7 + hh(x, y, 9) * 0.25, x, y)); }
  for (let k = 0; k < 9; k++) { const cx = 70 + ri(hh(k, 1, 6) * 180), cy = 24 + ri(hh(k, 2, 6) * 146), r = 2 + ri(hh(k, 3, 6) * 4); for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r && hh(i, j, k) > 0.3) R.pset(cx + i, cy + j, k % 3 === 0 ? hex('#c8b84a') : k % 3 === 1 ? hex('#8a7a5a') : hex('#a89070')); }
  R.poligono([[64, 20], [86, 20], [64, 36]], hex('#3a5a8a')); R.poligono([[236, 174], [256, 174], [256, 158]], hex('#d8e2f0'));
  for (let y = 24; y < 172; y += 9) R.pset(252, y, hex('#7a6c50'));
});
const RENG = Array.from({ length: 8 }, (_, j) => 38 + j * 16);
const trazos = (y, j, g) => { for (let x = 84; x < 236; x += 6) { const s = hh(x, j, 3); if (s < 0.12) continue; const c = g > 0 ? mez(hex('#5a4a34'), hex('#ffd84a'), g) : hex('#5a4a34'), c2 = g > 0 ? mez(hex('#7a6a50'), hex('#fff0a0'), g) : hex('#7a6a50');
  if (s < 0.4) { R.rect(x, y, x + 1, y + 7, c); R.rect(x + 2, y, x + 3, y + 1, c); } else if (s < 0.6) { R.rect(x, y, x + 3, y + 1, c); R.rect(x, y + 6, x + 3, y + 7, c); R.rect(x + 1, y + 2, x + 2, y + 5, c2); } else if (s < 0.8) { for (let i = 0; i < 4; i++) { R.pset(x + i, y + i * 2, c); R.pset(x + i, y + i * 2 + 1, c); } } else { R.rect(x, y + 3, x + 3, y + 4, c); R.rect(x + 1, y, x + 2, y + 7, c2); } } };
const c4 = (t) => {
  R.copiar(PIE());
  // las nubes por detrás de la estela, los copos por delante; un pajarito que se posa en ella
  nubesDia(t, 14, 60, 9);
  sobre(PIEST());
  for (let k = 0; k < 24; k++) { const x = ((hh(k, 1, 8) * 340 + t * (18 + hh(k, 2, 8) * 14)) % 340) - 10, y = ((hh(k, 3, 8) * 190 + t * (6 + hh(k, 4, 8) * 6)) % 190) - 5; tine(x, y, hex('#ffffff'), 0.85); }
  // los renglones que se encienden con la voz (tres frases), el que se lee brilla más
  const G = [[@H(44.29), @H(45.0)], [@H(44.75), @H(45.4)], [@H(45.25), @H(45.9)], [@H(46.55), @H(46.95)], [@H(46.85), @H(47.25)], [@H(47.2), @H(47.6)], [@H(47.7), @H(48.05)], [@H(48.0), @H(48.45)]];
  RENG.forEach((y, j) => trazos(y, j, cl(tramo(t, G[j][0], G[j][1])) * (0.55 + 0.45 * (t < G[j][1] + 0.5 ? 1 : 0))));
  const cur = G.reduce((a, g, j) => (t > g[0] ? j : a), -1);
  // la luz que lee: recorre el renglón que dice la voz
  if (cur >= 0 && t < @H(48.9)) { const fr = tramo(t, G[cur][0], G[cur][1]); luz(ri(lerp(84, 236, fr)), RENG[cur] + 4, 16, hex('#fff6c0'), 0.55); }
  // en «here» un anillo de luz sale del toque
  const toq = @H(48.40); if (t > toq) { const u = (t - toq) * 1.4; if (u < 1) for (let a = 0; a < 6.283; a += 0.02) tine(226 + Math.cos(a) * u * 70, 152 + Math.sin(a) * u * 40, hex('#fff0a0'), 0.8 * (1 - u)); }
  // el pajarito: llega y se posa en el canto de arriba
  { const u = ease(tramo(t, @H(45.6), @H(46.6))), x = ri(lerp(340, 214, u)), y = ri(lerp(10, 16, u) + (u < 1 ? Math.sin(u * 9) * 3 : 0)), al = u < 1 && Math.sin(t * 20) > 0; R.rect(x, y, x + 4, y + 3, hex('#5a4030')); R.rect(x + 1, y + 2, x + 3, y + 3, hex('#d87a4a')); R.pset(x - 1, y + 1, hex('#e8b830')); R.pset(x, y + 1, K); R.linea(x + 2, y, x + 5, y - (al ? 3 : -1), hex('#3a2a20')); if (u >= 1) { R.pset(x + 1, y + 4, K); R.pset(x + 3, y + 4, K); } }
  // la mano de Warren (manga roja del uniforme) sigue el renglón que se lee y en «here» da un toque
  // en «from here» entra la mano de Warren (manga roja del uniforme) por la esquina y da un toque en el último renglón
  const en_ = ease(tramo(t, @H(47.5), @H(48.1))), toque = t > toq - 0.08 && t < toq + 0.12 ? 2 : 0;
  if (en_ > 0) T.brazo(R, 336, 214, ri(lerp(330, 232, en_)), ri(lerp(200, 152, en_)) + toque, '#b8302a', -1, { codo: [300, 196] });
};

// ── C5 · la biblioteca de los estudiosos (2001): la estudiosa enseña el calco de la piedra; en «watchers' oath» sale
// el globo con el corro de los Vigilantes; en «thrilling» el otro da un salto ──
const c5 = (t) => {
  const o = { encuadre: 'oxford', estacion: 0.5 + t * 0.002 }; T.qumran(R, t, o);
  // ella entra con el calco (la hoja grande con los renglones de la piedra) y lo sostiene
  const ent = ease(tramo(t, @H(49.2), @H(50.4))), x = ri(lerp(-14, 74, ent));
  const a = R.actor(EL.arqueologaGB ?? EN.fotografaEN, x, 150, t, { dir: 1, anda: ent > 0 && ent < 1, sostiene: ent >= 1 ? [x + 26, 120] : true, habla: ent >= 1 && t < @H(52.4) && Math.sin(t * 13) > 0, sonrisa: t > @H(52.9) });
  if (a && a.mano) { const [mx, my] = a.mano, w = ent >= 1 ? 20 : 10, h = ent >= 1 ? 26 : 12; R.rect(mx - 2, my - h, mx - 2 + w, my, K); for (let y = my - h + 1; y < my; y++) for (let xx = mx - 1; xx < mx - 2 + w; xx++) R.pset(xx, y, tono(pal('#d8d0c0', '#ece6d8', '#fbf8f0'), 2 - (xx - mx) / 20, xx, y)); if (ent >= 1) for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) if (hh(i, j, 5) > 0.2) R.rect(mx + 1 + i * 3, my - h + 4 + j * 4, mx + 2 + i * 3, my - h + 5 + j * 4, hex('#8a8070')); }
  // él, sentado ante el códice, se vuelve; en «thrilling» salta de la silla
  const sal = t > @H(53.15) && t < @H(53.65) ? ri(Math.sin(tramo(t, @H(53.15), @H(53.65)) * Math.PI) * 8) : 0;
  R.actor(EL.arqueologoGB ?? EN.milikEN, 140, 150, t, { dir: -1, salto: sal, sorpresa: t > @H(51.9) && t < @H(53.1), sonrisa: t > @H(53.1), dedo: t > @H(50.9) && t < @H(51.8) });
  T.qumranDelante(R, t, o);
  // el globo con el corro de los Vigilantes en «watchers' oath», encima de los dos
  globoCorro(110, 62, 48, 30, t, tramo(t, @H(51.55), @H(52.0)), 0, [x + 10, 118]);
};

// ── C6 · la cima en tiempos de Roma, al atardecer (hacia el año 200): el templo entero, la hoguera; un anciano cuenta
// la historia a su gente y en «told up there» alza los brazos: el globo con las luces que bajan ──
const ROM = () => capa('rom', () => {
  for (let y = 0; y < 110; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tono(pal('#2a2050', '#4a2a68', '#7a3a70', '#b44a5a', '#e07a4a', '#f4b060'), (y / 108) * 5 + hh(x >> 3, y >> 2, 6) * 0.3 + Math.max(0, 1 - Math.hypot(x - 40, y - 96) / 120) * 1.4, x, y));
  for (let k = 0; k < 30; k++) { const x = ri(hh(k, 1, 7) * 320), y = ri(hh(k, 2, 7) * 40); if (x > 270 && y < 46) continue; if (x > 18 && x < 172 && y < 22) continue; R.pset(x, y, hex('#ffe8f0')); }
  R.disco(40, 98, 12, hex('#ffd890')); R.disco(40, 98, 9, hex('#fff4c0'));
});
const ROMT = () => capa('romt', () => {
  // el mar de nubes rosa
  for (let y = 92; y < 120; y++) for (let x = 0; x < 320; x++) { const o = Math.sin(x * 0.05) * 3 + Math.sin(x * 0.11 + 1) * 2; if (y > 98 + o) R.pset(x, y, tono(pal('#6a4a7a', '#a86a8a', '#e09a9a', '#f8c8a8'), 3 - (y - 98 - o) / 8 - x / 300, x, y)); }
  // la cumbre nevada a la luz rosada
  for (let x = 0; x < 320; x++) { const top = 112 - ri(Math.max(0, Math.sin((x - 60) / 300 * Math.PI)) * 12); for (let y = top; y < 180; y++) { const rz = Math.sin(x * 0.11 + y * 0.5 + Math.sin(x * 0.03) * 3) > 0.9 && hh(x >> 2, y, 7) > 0.3;
      R.pset(x, y, tono(pal('#4a3a68', '#7a5a88', '#b08aa8', '#e8bcc0', '#ffe4dc'), 3.2 - (y - top) / 46 + (rz ? -0.6 : 0) + hh(x >> 1, y >> 1, 3) * 0.4 - Math.max(0, x - 200) / 140, x, y)); } }
  // la senda pisada hasta el templo, matas secas y peñas
  for (let y = 112; y < 180; y++) { const cx = ri(lerp(150, 212, (180 - y) / 68)), w = ri(3 + (y - 112) / 8); for (let i = -w; i <= w; i++) if (hh(cx + i, y, 4) > 0.3) tine(cx + i, y, hex('#8a6a88'), 0.35); }
  for (const [x, y, w, h] of [[18, 172, 12, 8], [300, 166, 14, 9], [250, 150, 8, 5], [196, 176, 9, 5], [10, 128, 6, 4]]) pena(x, y, w, h, x);
  for (let k = 0; k < 12; k++) { const x = ri(hh(k, 1, 12) * 310), y = 130 + ri(hh(k, 2, 12) * 46); if (x > 40 && x < 170 && y > 140) continue; R.rect(x - 3, y - 1, x + 3, y, hex('#4a3040')); for (let i = -3; i <= 3; i++) R.linea(x + i, y - 1, x + i + (i % 2), y - 3 - (3 - Math.abs(i)), i % 2 ? hex('#8a6a58') : hex('#6a4a48')); R.rect(x - 2, y - 2, x + 1, y - 2, hex('#ffe4dc')); }
  // el recinto ovalado de sillares y el templo con sus columnas y su frontón (x 170–262)
  for (let x = 120; x < 310; x++) { const top = 108 - ri(Math.sqrt(Math.max(0, 1 - ((x - 215) / 95) ** 2)) * 6); for (let y = top; y < top + 10; y++) R.pset(x, y, (y - top) % 5 === 0 || (x + ((y - top) > 4 ? 6 : 0)) % 12 === 0 ? hex('#6a4a58') : tono(pal('#8a6a70', '#b08a88', '#d8aa98'), 2 - (x - 120) / 200 + hh(x >> 2, y, 3) * 0.5, x, y)); }
  R.rect(176, 94, 258, 100, K); R.rect(177, 95, 257, 99, hex('#e0b098')); R.rect(172, 100, 262, 104, hex('#b08a88'));
  R.poligono([[172, 66], [217, 50], [262, 66]], K); R.poligono([[176, 65], [217, 52], [258, 65]], hex('#e8c0a8')); R.poligono([[190, 64], [217, 56], [244, 64]], hex('#c89a90')); R.rect(172, 66, 262, 71, K); R.rect(173, 67, 261, 70, hex('#f0caa8')); for (let x = 175; x < 260; x += 4) R.pset(x, 70, hex('#a87a7a'));
  for (let i = 0; i < 6; i++) { const cx = 182 + i * 14; R.rect(cx - 3, 71, cx + 3, 94, K); for (let y = 72; y < 94; y++) for (let x = cx - 2; x <= cx + 2; x++) R.pset(x, y, x === cx - 2 ? hex('#fff0e0') : x === cx + 2 ? hex('#b08a88') : (x - cx) % 2 ? hex('#e8c0a8') : hex('#f4d4bc')); R.rect(cx - 4, 71, cx + 4, 73, hex('#f0caa8')); }
  for (let y = 72; y < 94; y++) for (let x = 186; x < 248; x++) if ((x - 182) % 14 > 3 && (x - 182) % 14 < 11) R.pset(x, y, tono(pal('#3a2440', '#4a3050'), 1 + (y - 72) / 22, x, y));
  // la piedra del juramento, encastrada en el muro, que brilla un poco
  R.rect(140, 96, 156, 110, K); R.rect(141, 97, 155, 109, hex('#f0d0b0')); for (let j = 0; j < 4; j++) for (let x = 143; x < 154; x += 2) if (hh(x, j, 5) > 0.3) R.pset(x, 99 + j * 3, hex('#8a5a5a'));
});
const c6 = (t) => {
  R.copiar(ROM());
  // nubes rosadas a tres velocidades (detrás del templo) y una bandada que vuelve al nido
  for (let k = 0; k < 5; k++) { const x = ((hh(k, 2, 4) * 420 + t * (1 + (k % 3) * 1.5)) % 420) - 50, y = 26 + hh(k, 3, 4) * 46; if (x > 270 && y < 46) continue; nube(x, y, 26 + k * 4, [pal('#6a3a6a', '#8a4a7a', '#a8608a'), pal('#a8506a', '#d07a80', '#f0a090'), pal('#d88a7a', '#f4b090', '#ffd8b0')][k % 3], k + 30); }
  for (let k = 0; k < 4; k++) pajaro(((t * (12 + k * 2) + k * 60) % 380) - 30, 56 + k * 5 + Math.sin(t + k) * 2, t, k, hex('#3a2040'));
  sobre(ROMT());
  luz(217, 84, 40, hex('#ffd0a0'), 0.12 + 0.03 * Math.sin(t * 2));
  // la hoguera con sus chispas y su luz
  const fx = 112, fy = 158; luz(fx, fy - 6, 48, hex('#ffb040'), 0.32 + 0.05 * Math.sin(t * 11));
  for (const [i, c] of [[-6, '#5a3a1e'], [6, '#4a2a14']]) R.linea(fx + i, fy + 2, fx - i, fy - 2, hex(c));
  for (let k = 0; k < 9; k++) { const h = 6 + ri((Math.sin(t * 13 + k * 1.7) + 1) * 3), x = fx - 4 + k; R.linea(x, fy, x + ri(Math.sin(t * 9 + k) * 1), fy - h + Math.abs(k - 4), k % 3 === 0 ? hex('#ffe890') : hex('#ff8a30')); }
  for (let k = 0; k < 8; k++) { const u = (t * 0.7 + k / 8) % 1; R.pset(ri(fx + Math.sin(u * 8 + k) * 6), ri(fy - 8 - u * 40), u < 0.5 ? hex('#ffe890') : hex('#ff8a30')); }
  // el anciano cuenta; la gente escucha alrededor del fuego; en «up there» alza los brazos
  const ar = t > @H(56.50);
  R.actor(EN.aldeanoEN, 62, 162, t, { dir: 1, habla: !ar && Math.sin(t * 13) > 0, dedo: !ar && t > @H(54.6), brazos: ar });
  R.actor(EN.ninoEN, 134, 164, t, { dir: -1, sorpresa: ar, sonrisa: !ar && t > @H(55.2) });
  R.actor(EN.aldeanaEN, 154, 160, t, { dir: -1, sonrisa: ar });
  R.actor(EN.cristianoEN ?? EN.aldeanoEN, 86, 166, t, { dir: 1, sorpresa: t > @H(56.8) });
  // el globo con el corro que baja del cielo, sobre el anciano
  globoCorro(78, 74, 46, 29, t, tramo(t, @H(55.6), @H(56.1)), 0, [70, 128]);
  // las luces que bajan dentro del globo en «up there»
  if (ar) for (let k = 0; k < 5; k++) { const u = ((t - @H(56.5)) * 0.6 + k / 5) % 1; const x = ri(58 + k * 9), y = ri(54 + u * 16); R.pset(x, y, hex('#ffffff')); R.pset(x - 1, y - 1, hex('#c8d8f8')); R.pset(x + 1, y - 1, hex('#c8d8f8')); }
  // la nieve en polvo que vuela por delante
  for (let k = 0; k < 16; k++) { const x = ((hh(k, 1, 4) * 340 + t * 26) % 340) - 10, y = 150 + hh(k, 2, 4) * 28 + Math.sin(t * 3 + k) * 2; tine(x, y, hex('#ffe8e0'), 0.7); }
};

// ── C7 · la cima del Hermón de día (1869, ÚLTIMO PLANO, lo congela en-prohibido): Warren apunta la piedra en su
// cuaderno; el guía le cuenta la vieja historia y en «not that angels came down» el globo del corro se borra; Warren
// se encoge de hombros y, al final, toca la piedra ──
const c7 = (t) => {
  const o = { encuadre: 'hermon', camara: 'cima', dia: true, piedra: 1 }; T.vigilantes(R, t, o);
  PIEZAS_NX.mula(R, 44, 152, { dir: 1 });
  // la cola de la mula que espanta las moscas y su bocado de hierba
  const cuenta = t < @H(57.75), borra = tramo(t, @H(57.80), @H(58.95)), enc = t > @H(59.2) && t < @H(60.6), toca = t > @H(61.2);
  R.actor(EN.beduinoEN, 238, 150, t, { dir: -1, habla: cuenta && Math.sin(t * 13) > 0, dedo: cuenta, sonrisa: t > @H(59.5) });
  const w = R.actor(EN.warrenEN, 152, 150, t, { dir: 1, sostiene: !enc && !toca, brazos: enc, sonrisa: enc || toca, dedo: toca });
  if (w && w.mano && !enc && !toca) { const [mx, my] = w.mano; R.rect(mx - 3, my - 5, mx + 3, my + 1, K); R.rect(mx - 2, my - 4, mx + 2, my, hex('#e8e0c8')); R.linea(mx - 1, my - 3, mx + 1, my - 3, hex('#8a8070')); R.linea(mx - 1, my - 1, mx + 1, my - 1, hex('#8a8070')); }
  T.vigilantesDelante(R, t, o);
  // el globo del guía con el corro de los Vigilantes, que se borra en «not that angels came down»
  if (borra < 1) globoCorro(244, 80, 44, 28, t, 1 - tramo(t, @H(58.95), @H(59.25)), borra, [244, 122]);
  if (t > @H(58.95) && t < @H(59.5)) { const u = tramo(t, @H(58.95), @H(59.5)); for (let k = 0; k < 10; k++) { const a = k * 0.628; tine(246 + Math.cos(a) * u * 30, 86 + Math.sin(a) * u * 20, hex('#ffffff'), 1 - u); } }
  // en «came down», Warren se encoge de hombros (los brazos arriba) y al final toca la piedra, que reluce un poco
  if (toca) luz(196, 128, 20, hex('#fff0a0'), 0.18 * (0.6 + 0.4 * Math.sin(t * 4)));
};

const añoR = (t) => t < @R(17.1) ? 2026 : t < @R(22.0) ? 2002 : t < @H(28.1) ? 2026 : t < @H(49.2) ? 1869 : t < @H(53.7) ? 2001 : t < @H(57.7) ? 200 : 1869;
'''

REDES_RODAR = r'''
const efectos = [[0.35, 'bip'], [@R(4.62), 'brillo'], [@R(6.9), 'whoosh'], [@R(8.2), 'whoosh'], [@R(9.05), 'cerrojo'],
  [@R(11.35), 'bip'], [@R(14.55), 'flash'], [@R(15.7), 'coche'], [@R(18.8), 'toc'], [@R(19.3), 'toc'], [@R(20.35), 'brillo'],
  [@R(22.1), 'whoosh'], [@R(23.86), 'pop'], [@R(24.34), 'pop'], [@R(26.4), 'papel'],
  [@H(30.17), 'golpecito'], [@H(31.3), 'brillo'], [@H(32.5), 'pasos'], [@H(33.6), 'viento'], [@H(35.6), 'pasos'],
  [@H(39.9), 'golpecito'], [@H(40.6), 'golpecito'], [@H(41.45), 'brillo'], [@H(44.3), 'brillo'], [@H(48.4), 'golpecito'],
  [@H(49.4), 'pasos'], [@H(51.6), 'brillo'], [@H(53.2), 'boing'], [@H(54.0), 'viento'], [@H(56.5), 'brillo'], [@H(58.95), 'pop'], [@H(61.2), 'golpecito']];
T.rodar(E, R, [[0, f1], [@R(6.10), f2], [@R(11.0), f3], [@R(17.1), f4], [@R(22.0), f5], [@H(28.1), c1], [@H(33.35), c2], [@H(38.30), c3], [@H(44.20), c4], [@H(49.20), c5], [@H(53.70), c6], [@H(57.70), c7]], { efectos, año: añoR });
'''

# ═══ EN-PROHIBIDO (PAUSA) ═════════════════════════════════════════════════════════════════════════════════════════════
PROH = r'''
// los instantes congelados de cada plano (en segundos de en-redes)
const TF_C7 = 62.967, TF_C3 = 43.9, TF_C5 = 50.6, TF_C2 = 37.9, TF_F1 = 0.05, TF_F3 = 16.9, TF_C6 = 55.0;
const congela = (f, tf, u = 1) => { f(tf); AT.pausa(R, u); vin(u); };
const hablaP = (t) => voz(t);
// el cerebro de juguete (rosa) en su peana; enfado 0–1 lo pone rojo con humo; x, y: la base
const cerebro = (x, y, t, enf = 0, salto = 0, ceja = 0) => { x = ri(x); y = ri(y - salto); const c0 = mez(hex('#e87aa0'), hex('#e83a3a'), enf), c1 = mez(hex('#f4a0bc'), hex('#ff6a5a'), enf), c2 = mez(hex('#b8507a'), hex('#a8201a'), enf);
  R.rect(x - 10, y + salto - 3, x + 10, y + salto, K); R.rect(x - 9, y + salto - 2, x + 9, y + salto - 1, hex('#8a5a32')); R.rect(x - 2, y - 8, x + 2, y + salto - 3, hex('#c8a040'));
  R.disco(x - 6, y - 18, 9, K); R.disco(x + 6, y - 18, 9, K); R.disco(x - 6, y - 18, 8, c0); R.disco(x + 6, y - 18, 8, c0); R.disco(x - 7, y - 21, 4, c1); R.disco(x + 4, y - 22, 3, c1);
  for (const [a, b, c, d] of [[-11, -18, -6, -14], [-6, -24, -2, -19], [2, -24, 6, -18], [8, -16, 12, -21], [-1, -12, 3, -16], [0, -26, 0, -10]]) R.linea(x + a, y + b, x + c, y + d, c2);
  // los ojos y las cejas
  R.rect(x - 5, y - 17, x - 4, y - 15, K); R.rect(x + 4, y - 17, x + 5, y - 15, K);
  if (ceja > 0) { R.linea(x - 7, y - 21 + ri(ceja), x - 3, y - 19, K); R.linea(x + 7, y - 21 + ri(ceja), x + 3, y - 19, K); }
  if (enf > 0.5) for (let k = 0; k < 4; k++) { const u = (t * 1.5 + k / 4) % 1, s = k % 2 ? -1 : 1; R.disco(ri(x + s * (12 + u * 8)), ri(y - 26 - u * 14), 1 + ri(u * 2), mez(hex('#ffffff'), hex('#c8c8d0'), u)); } };
// una caja de regalo con lazo (c: color), x, y: la base
const caja = (x, y, c, brillo = 0) => { x = ri(x); y = ri(y); const C0 = hex(c); R.rect(x - 9, y - 16, x + 9, y, K); R.rect(x - 8, y - 15, x + 8, y - 1, C0); R.rect(x - 8, y - 15, x - 7, y - 1, mez(C0, hex('#ffffff'), 0.35)); R.rect(x + 7, y - 15, x + 8, y - 1, mez(C0, K, 0.35));
  R.rect(x - 1, y - 15, x + 1, y - 1, hex('#ffe890')); R.rect(x - 8, y - 9, x + 8, y - 8, hex('#ffe890')); R.disco(x - 3, y - 18, 2, hex('#ffe890')); R.disco(x + 3, y - 18, 2, hex('#ffe890')); R.pset(x, y - 17, K);
  if (brillo > 0) { luz(x, y - 8, 26, hex('#ffe890'), 0.45 * brillo); chispas(x, y - 8, 1.7 * brillo + y, 8, 16, hex('#ffe890'), 7); } };
// el tarro de galletas de cristal con su tapa; x, y: la base
const tarro = (x, y, t, brillo = 0) => { x = ri(x); y = ri(y); if (brillo > 0) luz(x, y - 14, 30, hex('#ffe890'), 0.45 * brillo);
  R.rect(x - 12, y - 28, x + 12, y, K); for (let j = y - 27; j < y; j++) for (let i = x - 11; i <= x + 11; i++) R.pset(i, j, i < x - 8 ? hex('#e8f4f8') : hex('#b8d8e4'));
  for (const [i, j] of [[-6, -6], [3, -5], [-2, -12], [6, -13], [-7, -19], [1, -20]]) { R.disco(x + i, y + j, 4, hex('#8a5a2a')); R.disco(x + i, y + j, 3, hex('#c88a4a')); R.pset(x + i - 1, y + j - 1, hex('#4a2a14')); R.pset(x + i + 1, y + j + 1, hex('#4a2a14')); }
  R.rect(x - 13, y - 32, x + 13, y - 28, K); R.rect(x - 12, y - 31, x + 12, y - 29, hex('#c84a3a')); R.rect(x - 3, y - 35, x + 3, y - 32, K); R.rect(x - 2, y - 34, x + 2, y - 33, hex('#e86a5a'));
  for (let j = y - 26; j < y - 2; j++) R.pset(x - 9, j, hex('#ffffff'));
  if (brillo > 0) chispas(x, y - 16, t, 10, 22, hex('#ffe890'), 3); };

// ── P1 · la cima congelada (costura con el último fotograma de en-redes): Atom entra, señala en «notice this» y abre
// los brazos en «all of us» ──
const p1 = (t) => {
  congela(c7, TF_C7, ease(tramo(t, 0, 0.35)));
  const u = ease(tramo(t, @P(0.25), @P(1.25))), x = ri(lerp(352, 282, u)), todos = t > @P(1.9);
  AT.atom(R, x, 176, t, { s: 2, dir: -1, pose: u < 1 ? 'camina' : todos ? 'brazos' : 'senala', cara: todos ? 'sonrisa' : 'normal', habla: hablaP(t) });
  if (t > @P(0.4)) R.icono('!', 252, 104 - ri(pop(t, @P(0.4), 0.3) * 4), hex('#ffe890'), K, 3);
};

// ── P2 · las ruinas congeladas: el tarro de galletas; en «forbidden» cae la pegatina de prohibido y en «want it more» el
// tarro brilla, a Atom se le van los ojos y se acerca con corazones ──
const p2 = (t) => {
  congela(c3, TF_C3);
  const tx = 196, ty = 152;
  const pg = ease(tramo(t, @P(5.45), @P(5.92))), brillo = ease(tramo(t, @P(6.9), @P(7.4)));
  tarro(tx, ty, t, brillo);
  if (pg > 0) { const y = ri(lerp(-14, ty - 16, pg)); prohibe(tx, y, 9 + ri(pop(t, @P(5.92), 0.2) * 2)); }
  const va = ease(tramo(t, @P(7.0), @P(8.0))), ax = ri(lerp(92, 150, va)), ganas = t > @P(6.9);
  AT.atom(R, ax, 176, t, { s: 2, dir: 1, pose: va > 0 && va < 1 ? 'camina' : t < @P(5.0) ? 'senala' : 'quieto', cara: ganas ? 'sorpresa' : 'normal', habla: hablaP(t) });
  if (ganas) for (let k = 0; k < 4; k++) { const u = ((t - @P(6.9)) * 0.9 + k / 4) % 1; corazon(ax - 3 + Math.sin(u * 7 + k) * 5, 120 - u * 40, k % 2 ? hex('#ff4a6a') : hex('#ff7aa0')); }
};

// ── P3 · la biblioteca congelada: el cerebro de juguete; en «reactance» da un bote; dos regalos y en «taking away» una
// mano se lleva el azul; el cerebro frunce el ceño ──
const p3 = (t) => {
  congela(c5, TF_C5);
  const re = @P(9.6), bote = Math.max(0, Math.sin(tramo(t, re, re + 0.5) * Math.PI)) * 10 + Math.max(0, Math.sin(tramo(t, re + 0.5, re + 0.8) * Math.PI)) * 3;
  // la mesita de los regalos
  R.rect(230, 150, 302, 154, K); R.rect(231, 151, 301, 153, hex('#8a5a32')); R.rect(234, 154, 236, 170, hex('#5a3a1e')); R.rect(296, 154, 298, 170, hex('#5a3a1e'));
  const qu = ease(tramo(t, @P(12.3), @P(13.7))), mano = tramo(t, @P(11.9), @P(12.3));
  caja(250, 150, '#d83a3a');
  // la mano (con su manga gris) entra por la derecha, coge el regalo azul y se lo lleva
  const bx = ri(lerp(282, 360, qu)), by = ri(150 - qu * 24);
  if (qu < 1) caja(bx, by, '#3a6ad8');
  if (t > @P(11.9) && qu < 1) T.brazo(R, 352, 124, qu > 0 ? bx + 4 : ri(lerp(340, 286, ease(mano))), qu > 0 ? by - 14 : ri(lerp(116, 136, ease(mano))), '#5a5a6a', -1, { codo: [338, 120] });
  cerebro(130, 160, t, t > @P(12.6) ? 0.25 : 0, ri(bote), t > @P(12.4) ? 2 : 0);
  if (t > re && t < re + 1.2) R.icono('!', 128, 106 - ri(pop(t, re, 0.3) * 4), hex('#ffe890'), K, 2);
  AT.atom(R, 62, 176, t, { s: 2, dir: 1, pose: t < @P(10.6) ? 'senala' : 'piensa', cara: t > @P(12.5) ? 'sorpresa' : 'normal', habla: hablaP(t) });
};

// ── P4 · la ladera congelada: el cerebro se enfada y salta en «rebels»; el regalo que le quitaron vuelve a una peana y
// su valor sube (1, 10, 100) en «gives more value»; corona en «denied» ──
const p4 = (t) => {
  congela(c2, TF_C2);
  const rb = @P(15.26), sal = Math.max(0, Math.sin(tramo(t, rb, rb + 0.4) * Math.PI)) * 12 + Math.max(0, Math.sin(tramo(t, rb + 0.45, rb + 0.75) * Math.PI)) * 5;
  const enf = ease(tramo(t, @P(14.9), @P(15.3)));
  cerebro(110 + ri(Math.sin(t * 40) * (t > rb && t < rb + 1.4 ? 1 : 0)), 166, t, enf, ri(sal), 3);
  // la peana con el regalo azul que brilla más y más
  R.rect(200, 150, 236, 170, K); R.rect(201, 151, 235, 169, hex('#d8d0c0')); R.rect(201, 151, 235, 153, hex('#f4f0e6')); R.rect(198, 148, 238, 151, hex('#a8a090'));
  const vb = ease(tramo(t, @P(16.3), @P(18.3)));
  caja(218, 148, '#3a6ad8', vb);
  const N = t < @P(16.5) ? null : t < @P(16.9) ? '1' : t < @P(17.5) ? '10' : '100';
  if (N) R.numero(N, 218, 112 - ri(pop(t, @P(16.5), 0.2) * 3 + pop(t, @P(16.9), 0.2) * 3 + pop(t, @P(17.5), 0.2) * 3), { centro: true });
  if (t > @P(18.3)) { const y = 120 - ri(pop(t, @P(18.3), 0.3) * 4); R.icono('corona', 215, y, hex('#ffd84a'), K, 1); }
  AT.atom(R, 278, 176, t, { s: 2, dir: -1, pose: t > @P(18.3) ? 'brazos' : 'piensa', cara: t > @P(15.3) && t < @P(16.2) || t > @P(18.3) ? 'sorpresa' : 'normal', habla: hablaP(t) });
};

// ── P5 · el estudio congelado: la librería con el libro cualquiera; en «$10» la etiqueta brilla; en «sells» no lo
// compra nadie: una araña baja por su hilo y teje sobre el libro; Atom se encoge de hombros ──
const p5 = (t) => {
  congela(f1, TF_F1);
  const r = T.pausa(R, 112, 172, t, { cual: 'prohibido', s: 2 });
  const diez = @P(23.0); if (t > diez) { luz(139, 110, 18, hex('#ffe890'), 0.4 * (t < diez + 0.6 ? 1 : 0.5)); }
  // la araña baja por su hilo y se queda colgando sobre el libro
  const ar = ease(tramo(t, @P(23.4), @P(24.4))), ay = ri(lerp(50, 104, ar) + Math.sin(t * 3) * 1.5);
  if (t > @P(23.4)) { R.linea(110, 50, 110, ay, hex('#e8e8f0')); R.rect(108, ay, 112, ay + 3, K); R.pset(109, ay + 1, hex('#e8302a')); for (const s of [-1, 1]) for (let k = 0; k < 3; k++) R.linea(110 + s * 2, ay + 1 + k, 110 + s * 5, ay + k * 2 - 1, K); }
  const va = ease(tramo(t, @P(20.0), @P(20.9))), ax = ri(lerp(340, 232, va));
  AT.atom(R, ax, 176, t, { s: 2, dir: -1, pose: va < 1 ? 'camina' : t > @P(23.9) ? 'brazos' : 'senala', cara: t > @P(23.9) ? 'triste' : 'normal', habla: hablaP(t) });
};

// ── P6 · la ciudad congelada: en «the book they don't want you to read» la pegatina cae sobre el libro y se forma la
// cola; Atom se sorprende ──
const p6 = (t) => {
  congela(f3, TF_F3);
  const pg = ease(tramo(t, @P(24.75), @P(25.25))), co = ease(tramo(t, @P(25.4), @P(28.6)));
  T.pausa(R, 226, 170, t, { cual: 'prohibido', s: 2, pegatina: pg, cola: co });
  AT.atom(R, 296, 176, t, { s: 2, dir: -1, pose: t > @P(26.5) ? 'brazos' : 'senala', cara: t > @P(25.3) ? 'sorpresa' : 'normal', habla: hablaP(t) });
};

// ── P7 · la cima de Roma congelada: Atom le da la vuelta a la pegatina en «secret» y la cola se va; en «who gains» mira
// con la lupa y sale una bolsa de dinero sobre el libro ──
const p7 = (t) => {
  congela(c6, TF_C6);
  const vu = ease(tramo(t, @P(30.6), @P(31.1))), va = ease(tramo(t, @P(31.2), @P(33.6)));
  const r = T.pausa(R, 196, 170, t, { cual: 'prohibido', s: 2, pegatina: 1, cola: 1, vuelta: vu, seVa: va });
  const gana = t > @P(31.9);
  const a = AT.atom(R, 288, 176, t, { s: 2, dir: -1, pose: gana ? 'sostiene' : t > @P(30.4) && t < @P(31.2) ? 'senala' : 'quieto', cara: gana ? 'sorpresa' : 'normal', habla: hablaP(t) });
  if (gana && a && a.mano) AT.lupa(R, a.mano[0], a.mano[1], 1);
  if (gana) R.icono('?', 280, 104 - ri(pop(t, @P(31.9), 0.3) * 4), hex('#fff4c0'), K, 3);
  if (t > @P(32.5) && r && r.arriba) { const bx = r.arriba[0], y = r.arriba[1] - 20 - ri(pop(t, @P(32.5), 0.3) * 5); luz(bx, y + 8, 20, hex('#ffe890'), 0.5); R.icono('bolsa', bx - 10, y - 4, hex('#e8b830'), K, 3); }
};

const añoP = (t) => t < @P(3.95) ? 1869 : t < @P(8.1) ? 1869 : t < @P(14.75) ? 2001 : t < @P(19.9) ? 1869 : t < @P(29.3) ? 2026 : 200;
const efectos = [[@P(0.4), 'pop'], [@P(1.9), 'tic'], [@P(5.92), 'sello'], [@P(6.95), 'brillo'], [@P(9.6), 'boing'], [@P(12.3), 'whoosh'],
  [@P(15.26), 'boing'], [@P(16.5), 'pop'], [@P(16.9), 'pop'], [@P(17.5), 'pop'], [@P(18.3), 'campana'], [@P(23.05), 'brillo'], [@P(23.5), 'tic'],
  [@P(25.25), 'sello'], [@P(25.8), 'pasos'], [@P(30.9), 'papel'], [@P(31.4), 'pasos'], [@P(32.5), 'pop']];
T.rodar(E, R, [[0, p1], [@P(3.95), p2], [@P(8.1), p3], [@P(14.75), p4], [@P(19.9), p5], [@P(24.6), p6], [@P(29.3), p7]], { efectos, año: añoP });
'''

CAB_REDES = r'''// en-redes (frases 23–24; sin cartela; años 2026 → 2002 → 2026 → 1869 → 2001 → 200 → 1869). Doce planos, con su corte
// en la palabra de la voz inglesa:
// 1 · «And this is where the internet comes in» (estudio general, de noche): el móvil vibra en la mesa con sus ondas;
//   Atom entra, lo coge en «today» y en «social media star» la pizarra se llena de un libro con estrella y corazones.
// 2 · «with videos» (estudio, la mesa): el móvil en su soporte; Atom desliza: el gigante en «real giants», el esqueleto
//   en «huge skeletons»; el candado con cadenas en «hidden by governments».
// 3 · «and the truth» (fondo local, la ciudad de noche): en las ventanas la gente con el móvil; en «the church» todas
//   las pantallas sacan el candado; en «photos» la valla de la azotea enseña el esqueleto y la acera mira arriba;
//   pasa el autobús.
// 4 · «by the way» (fondo local, una mesa de 2002): la mano hace clic en el ratón de bola y la foto del móvil se
//   desmonta en tres capas; «2002» en su palabra; Atom da un respingo.
// 5 · «and ever since» (fondo local, la Tierra desde el espacio): las fotos dan vueltas; el contador 1, 2, 3 en
//   «again and again»; etiquetas nuevas en «each time»; Atom, de luciérnaga, atrapa una en «attached».
// 6 · «But there's one piece» (fondo local, la tienda de Warren, 1869): clava la chincheta en el Hermón en «real»,
//   brilla en «fascinating» y sale en «because».
// 7 · «1869» (fondo local, la ladera nevada): el guía, la mula y Warren suben; en «Charles Warren» alza la mano; en
//   «top of Mount Hermon» el guía señala la cima.
// 8 · «found» (fondo local, las ruinas de cerca): el guía señala; Warren cava y en «a stone» sale la piedra; los
//   renglones relucen en «Greek inscription».
// 9 · «by command» (fondo local, la piedra de cerca): la mano sigue los renglones, que se encienden con la voz; en
//   «here» da un toque y sale un anillo de luz.
// 10 · «Some scholars» (qumran·oxford, 2001): la estudiosa trae el calco; en «watchers' oath» el globo del corro; en
//   «thrilling» el otro salta.
// 11 · «But what it proves» (fondo local, la cima en tiempos de Roma, al atardecer): el anciano cuenta junto al fuego
//   y en «told up there» alza los brazos.
// 12 · «not that angels came down» (vigilantes·hermon·cima {dia, piedra}, ÚLTIMO PLANO): el globo del corro se borra;
//   Warren se encoge de hombros y toca la piedra.'''

CAB_PROH = r'''// en-prohibido (frase 25, PAUSA «fíjate»): planos de en-redes congelados en gris azulado con viñeta (las mismas
// funciones, por marcadores); Atom (al doble) y sus objetos, a color:
// 1 · La cima congelada (costura con el último fotograma de en-redes; gris y viñeta en 0,35 s): Atom entra, señala en
//   «notice this» y abre los brazos en «all of us».
// 2 · «All it takes» (las ruinas): el tarro de galletas; la pegatina de prohibido cae en «forbidden»; en «want it more»
//   el tarro brilla y Atom se acerca con corazones.
// 3 · «and psychologists» (la biblioteca): el cerebro de juguete da un bote en «reactance»; una mano se lleva el regalo
//   azul en «taking away»; el cerebro frunce el ceño.
// 4 · «the brain rebels» (la ladera): el cerebro se pone rojo y salta; el regalo azul en su peana sube de valor (1, 10,
//   100) y se corona en «denied».
// 5 · «That's why a book» (el estudio): la librería; en «$10» brilla la etiqueta; en «sells» baja una araña (nadie lo
//   compra) y Atom se encoge de hombros.
// 6 · «book they don't want you to read» (la ciudad): la pegatina cae sobre el libro y llega la cola (GAG).
// 7 · «whenever» (la cima de Roma): Atom da la vuelta a la pegatina en «secret», la cola se va y en «who gains» la
//   lupa, la «?» y la bolsa de dinero.'''

E['en-redes'] = ('Lo que dice internet', CAB_REDES, marcas('en-redes', COMUN + REDES + REDES_RODAR))
E['en-prohibido'] = ('Fíjate: lo prohibido', CAB_PROH, marcas('en-prohibido', COMUN + REDES + PROH))
