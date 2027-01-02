# Borrador de escenas del ep51 (grupo S3): dr-traicion y dr-fremen, con el movimiento ya hecho.
# Los instantes se escriben como ⟨segundos de la escena⟩ y se traducen aquí a en('marca', fracción) con las marcas reales
# (los tiempos de cada palabra salen de atomo/build/largo/ep51/linea.json).
import re

MARCAS = {
    'dr-traicion': [('yueh', 0.5, 26.674), ('diente', 27.074, 52.985), ('huida', 53.385, 79.799)],
    'dr-fremen': [('fremen', 0.5, 23.984), ('ritmo', 24.384, 41.01)],
}


def en_(escena, s):
    ms = MARCAS[escena]
    k = ms[0]
    for m in ms:
        if s >= m[1] - 0.25:
            k = m
    nombre, a, b = k
    return f"en('{nombre}', {(s - a) / (b - a):.4f})"


def W(escena, txt):
    return re.sub(r'⟨([0-9.]+)⟩', lambda m: en_(escena, float(m.group(1))), txt)


# ── lo común a las dos escenas: utilidades de dibujo (las del grupo S2, para que naves y gusano sean los mismos) ──────
COMUN = r'''
const PA = T.PA, DR = T.DR, C = T.C, K = C.k, AT = T.AT;
const H = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const dz = (x, y, a) => a > (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const mez = (c1, c2, a) => { const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0; };
const rampa = (P, v, x, y) => { const i = Math.max(0, Math.min(P.length - 1.001, v)), a = Math.floor(i); return dz(x, y, i - a) ? P[a + 1] : P[a]; };
const hx = (l) => l.map((c) => hex(c));
// lo fijo de un plano en un búfer (se pinta una vez y se copia en cada fotograma)
const capa = (f) => { let b = null; return () => { if (!b) { b = R.nuevo(); const prev = R.usar(b); f(); R.usar(prev); } R.copiar(b); }; };
// un rectángulo que respeta R.recorte (R.rect no lo respeta)
const caja = (x0, y0, x1, y1, c) => R.poligono([[x0, y0], [x1 + 1, y0], [x1 + 1, y1 + 1], [x0, y1 + 1]], c);
const discoT = (cx, cy, r, c) => R.disco(cx, cy, r, typeof c === 'function' ? (x, y, d) => { const v = c(x, y, d); return v == null ? R.pget(x, y) : v; } : c);
const pl = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, hex(v)]));
const luz = (x, y, c, a) => { x = Math.round(x); y = Math.round(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, mez(R.pget(x, y), c, a)); };
const grad = (x0, y0, x1, y1, P) => { for (let y = y0; y <= y1; y++) { const v = (y - y0) / Math.max(1, y1 - y0) * (P.length - 1); for (let x = x0; x <= x1; x++) R.pset(x, y, rampa(P, v, x, y)); } };
// nube de tres tonos (sombra abajo, cuerpo, luz arriba a la izquierda)
const nubeT = (cx, cy, w, P) => { const n = Math.max(3, Math.round(w / 7));
  for (let k = 0; k < n; k++) { const x = cx + (k - (n - 1) / 2) * w / n, r = 2.5 + (1 - Math.abs(k - (n - 1) / 2) / n) * w * 0.14 + H(k, w, 3) * 2;
    discoT(x, cy - r * 0.35, r, (X, Y) => (Y > cy ? P[0] : (Y < cy - r * 0.5 && X < x + 1) ? P[2] : P[1])); } };
const ave = (x, y, t, c) => { x = Math.round(x); y = Math.round(y); const a = Math.sin(t * 10 + x * 0.3) > 0 ? 1 : 0;
  R.pset(x, y, c); R.pset(x - 1, y - a, c); R.pset(x + 1, y - a, c); R.pset(x - 2, y - 1 + 2 * a, c); R.pset(x + 2, y - 1 + 2 * a, c); };
const estrellas = (t, n, x0, y0, x1, y1, sem, P) => { for (let k = 0; k < n; k++) {
  const x = Math.round(x0 + H(k, 1, sem) * (x1 - x0)), y = Math.round(y0 + H(k, 2, sem) * (y1 - y0)), b = Math.sin(t * (1.5 + H(k, 3, sem) * 3) + k * 1.7);
  R.pset(x, y, b > 0.6 ? P[2] : b > -0.3 ? P[1] : P[0]);
  if (k % 11 === 0 && b > 0.5) { R.pset(x - 1, y, P[1]); R.pset(x + 1, y, P[1]); R.pset(x, y - 1, P[1]); R.pset(x, y + 1, P[1]); } } };
// pinta f y convierte lo que ha pintado (dentro de la caja) en una silueta de color col, con un filo de luz rim
const silueta = (f, x0, y0, x1, y1, col, rim) => { const B = R.buf, cp = B.slice(), r = f(), S = new Set();
  for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const i = y * 320 + x; if (B[i] !== cp[i]) { B[i] = col; S.add(i); } }
  if (rim) for (const i of S) if (!S.has(i - 320) || !S.has(i - 1) || !S.has(i + 1)) B[i] = rim;
  return r; };
// un personaje con un filo de color alrededor (para señalar el traje)
const conFilo = (def, x, s, t, o, col, a) => { if (a > 0.05) for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) silueta(() => R.actor(def, x + dx, s + dy, t, o), x - 4, s - 34, x + 20, s + 2, col, null); return R.actor(def, x, s, t, o); };
const CREMA = hex('#efe2bc'), CREMAS = hex('#c8b48a');
// el pergamino del emperador (horizontal, con el sello rojo); brilla 0–1
const rollo = (x, y, brilla = 0) => { x = Math.round(x); y = Math.round(y);
  R.rect(x - 5, y - 2, x + 5, y + 2, K); R.rect(x - 4, y - 1, x + 4, y + 1, CREMA); R.rect(x - 4, y + 1, x + 4, y + 1, CREMAS);
  R.rect(x - 5, y - 1, x - 5, y + 1, CREMAS); R.rect(x + 5, y - 1, x + 5, y + 1, CREMAS);
  R.rect(x - 1, y, x + 1, y + 2, brilla > 0.5 ? hex('#ff6a3a') : hex('#a8221e')); R.pset(x, y + 3, hex('#7a1410'));
  if (brilla > 0) for (let a = 0; a < 12; a++) { const r = 3 + brilla * 5; luz(x + Math.cos(a * 0.524 + brilla) * r, y + 1 + Math.sin(a * 0.524 + brilla) * r, hex('#ffb080'), 0.85); } };
// un peón diminuto (lejos): 3 × 9 px
const peon = (x, y, t, c, anda = true) => { x = Math.round(x); y = Math.round(y); const p = anda && Math.floor(t * 8 + x) % 2;
  caja(x, y - 6, x + 2, y - 3, c); R.pset(x + 1, y - 7, hex('#e8b890')); R.pset(x + 1, y - 8, hex('#3a2a20')); R.pset(x, y - 8, hex('#3a2a20'));
  R.pset(x + (p ? 0 : 2), y - 2, K); R.pset(x + (p ? 2 : 0), y - 1, K); R.pset(x + 1, y - 2, K); R.pset(x + (p ? 0 : 2), y - 1, K); };
// ── naves (nuestras): la fragata Atreides (huso verde gris), la nave Harkonnen (cuña negra), el ornitóptero ──
const VERDE = hx(['#16281e', '#26463a', '#3e6a56', '#62927a', '#9cc4aa', '#d4ecd8']);
const NEGRO = hx(['#0c0a10', '#1a1620', '#2a2430', '#403848', '#5e5468']);
const naveAt = (x, y, s, t, dir = 1, o = {}) => {
  const L = 15 * s, A = 4.4 * s, X = (u) => x + u * dir;
  const pts = [[-L, -A * 0.55], [-L * 0.55, -A], [L * 0.45, -A * 0.9], [L, -A * 0.15], [L, A * 0.3], [L * 0.5, A], [-L * 0.6, A], [-L, A * 0.6]].map(([u, v]) => [X(u), y + v]);
  // la llama de las toberas (detrás)
  const f = 0.75 + Math.sin(t * 31 + x) * 0.25, n = Math.round((2 + 5 * (o.empuje ?? 1)) * Math.max(0.6, s) * f);
  for (let k = 0; k < n; k++) { const c = k < n * 0.3 ? hex('#ffffff') : k < n * 0.65 ? hex('#a8e0ff') : hex('#3a7ad8'); const hh = Math.max(0, Math.round(A * 0.35 * (1 - k / n)));
    R.linea(Math.round(X(-L - 1 - k)), Math.round(y - hh), Math.round(X(-L - 1 - k)), Math.round(y + hh), c); }
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) R.poligono(pts.map(([a, b]) => [a + dx, b + dy]), K);
  R.poligono(pts, (px, py) => rampa(VERDE, 4.2 - (py - (y - A)) / (2 * A) * 3.4 + (H(px, py, 9) - 0.5) * 0.4, px, py));
  if (s >= 0.5) { R.linea(Math.round(X(-L * 0.7)), Math.round(y + A * 0.25), Math.round(X(L * 0.7)), Math.round(y + A * 0.15), VERDE[1]);
    for (let u = -L * 0.45; u < L * 0.5; u += Math.max(2, 2.6 * s)) R.pset(Math.round(X(u)), Math.round(y - A * 0.3), Math.sin(t * 2 + u) > -0.7 ? hex('#ffe6a0') : VERDE[2]);
    R.poligono([[X(-L * 0.7), y - A * 0.7], [X(-L * 1.05), y - A * 1.7], [X(-L * 0.85), y - A * 0.7]], VERDE[2]); }
  if (o.escudo > 0) for (let a = 0; a < 6.28; a += 0.05) if (dz(Math.round(a * 20), Math.round(t * 20), o.escudo)) luz(x + Math.cos(a) * (L + 3), y + Math.sin(a) * (A + 4), hex('#7ac8ff'), 0.7);
};
const naveHk = (x, y, s, t, dir = 1, o = {}) => {
  const L = 14 * s, A = 5 * s, X = (u) => x + u * dir;
  const f = 0.75 + Math.sin(t * 29 + y) * 0.25, n = Math.round(6 * Math.max(0.6, s) * f);
  for (let k = 0; k < n; k++) R.linea(Math.round(X(-L - 1 - k)), Math.round(y - 1), Math.round(X(-L - 1 - k)), Math.round(y + 1), k < n * 0.4 ? hex('#ffe0c0') : hex('#e8503a'));
  const pts = [[-L, -A], [-L * 0.2, -A * 0.8], [L, 0], [-L * 0.2, A * 0.8], [-L, A]].map(([u, v]) => [X(u), y + v]);
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) R.poligono(pts.map(([a, b]) => [a + dx, b + dy]), hex('#4a1a1a'));
  R.poligono(pts, (px, py) => rampa(NEGRO, 3.4 - (py - (y - A)) / (2 * A) * 3 + (H(px, py, 7) - 0.5) * 0.3, px, py));
  const blink = (o.alarma ? Math.floor(t * 10) % 2 : Math.floor(t * 2 + x * 0.1) % 2) === 0;
  R.pset(Math.round(X(L - 1)), Math.round(y), blink ? hex('#ff3a2a') : hex('#6a1a1a'));
  R.pset(Math.round(X(-L + 1)), Math.round(y - A + 1), blink ? hex('#6a1a1a') : hex('#ff3a2a')); R.pset(Math.round(X(-L + 1)), Math.round(y + A - 1), blink ? hex('#6a1a1a') : hex('#ff3a2a'));
  if (s >= 0.7) { const cx = Math.round(X(-L * 0.3)), c = o.emblema ? hex('#ffd060') : hex('#b88a3a'); R.linea(cx - 2, Math.round(y + 2), cx + 2, Math.round(y + 2), c); R.linea(cx - 2, Math.round(y + 2), cx, Math.round(y - 2), c); R.linea(cx + 2, Math.round(y + 2), cx, Math.round(y - 2), c); }
};
const ORNI = hx(['#2e2a22', '#6e6656', '#a49a84', '#d0c8b2', '#4a98d0', '#d4f0ff']);
const orni = (x, y, t, dir = 1, o = {}) => {
  x = Math.round(x); y = Math.round(y); const X = (u) => x + u * dir;
  const ala = (u0, fase, delante) => { const a = o.quieto ? 0.25 : Math.sin(t * 36 + fase);
    for (const [aa, fant] of (o.quieto ? [[a, false]] : [[-a * 0.9, true], [a, false]])) { const rx = X(u0), ry = y - 3, tx = X(u0 - 13), ty = ry - Math.round(8 * aa) - (delante ? 0 : 1);
      R.linea(rx, ry, tx, ty, (px, py) => (fant ? (((px + py) & 1) ? null : ORNI[3]) : ORNI[3])); if (!fant) R.linea(rx, ry + 1, tx, ty + 1, ORNI[1]); } };
  ala(-1, 1.6, false);
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) R.poligono([[-8, -2], [-4, -4], [6, -4], [10, -1], [10, 1], [6, 3], [-6, 3], [-8, 1]].map(([u, v]) => [X(u) + dx, y + v + dy]), K);
  R.poligono([[-8, -2], [-4, -4], [6, -4], [10, -1], [10, 1], [6, 3], [-6, 3], [-8, 1]].map(([u, v]) => [X(u), y + v]), (px, py) => (py < y - 2 ? ORNI[3] : py > y + 1 ? ORNI[1] : ORNI[2]));
  R.linea(X(-8), y - 1, X(-17), y - 1, K); R.linea(X(-8), y, X(-17), y, ORNI[2]); R.poligono([[X(-18), y - 6], [X(-14), y - 1], [X(-18), y + 1]], ORNI[1]);
  R.linea(X(4), y - 3, X(8), y - 2, ORNI[4]); R.linea(X(5), y - 2, X(9), y - 1, ORNI[4]); R.pset(X(6), y - 3, ORNI[5]);
  R.linea(X(-6), y + 5, X(7), y + 5, K); R.pset(X(-4), y + 4, K); R.pset(X(5), y + 4, K);
  if (o.puerta) { R.rect(Math.min(X(-3), X(1)), y - 2, Math.max(X(-3), X(1)), y + 2, hex('#1a1410')); R.pset(X(-1), y, hex('#ffd080')); }
  ala(3, 0, true);
  if (!o.quieto && o.polvo) for (let k = 0; k < 14; k++) { const a = H(k, 1, 5) * 6.28 + t * 3, r = 6 + ((t * 20 + k * 3) % 14); luz(x + Math.cos(a) * r * 1.6, o.polvo + Math.sin(a) * 2 - (r > 10 ? 1 : 0), hex('#e8c890'), 0.6); }
};
// ── lo del grupo S3 ─────────────────────────────────────────────────────────────────────────────────────────────────
// lo fijo en un búfer que además se devuelve (para volver a pintar trozos de él por delante de los actores)
const capaB = (f) => { let b = null; return () => { if (!b) { b = R.nuevo(); const prev = R.usar(b); f(); R.usar(prev); } R.copiar(b); return b; }; };
// vuelve a pintar desde el búfer b los píxeles de la caja donde cond(x, y) (lo que va por delante: bordes de roca, techos)
const tapar = (b, x0, y0, x1, y1, cond) => { const B = R.buf; for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) if (cond(x, y)) B[y * 320 + x] = b[y * 320 + x]; };
// recorrido por fotogramas clave [t, x, suelo]: dónde está, si anda y hacia dónde va (null antes de entrar)
const ruta = (t, kf, desde = true) => { if (t < kf[0][0]) return desde ? null : { x: kf[0][1], s: kf[0][2], mv: false, d: 1 };
  for (let i = 0; i + 1 < kf.length; i++) if (t < kf[i + 1][0]) { const [t0, x0, s0] = kf[i], [t1, x1, s1] = kf[i + 1], u = (t - t0) / (t1 - t0); return { x: Math.round(lerp(x0, x1, u)), s: Math.round(lerp(s0, s1, u)), mv: x1 !== x0 || s1 !== s0, d: x1 < x0 ? -1 : 1 }; }
  const [, x, s] = kf[kf.length - 1]; return { x, s, mv: false, d: 1 }; };
// sombra elíptica en el suelo (oscurece lo que hay)
const sombra = (x, y, w, a = 0.45) => { for (let dx = -w; dx <= w; dx++) { const hh = Math.round(Math.sqrt(Math.max(0, 1 - (dx / (w + 0.5)) ** 2)) * Math.max(1, w * 0.22)); for (let dy = -hh; dy <= hh; dy++) luz(x + dx, y + dy, K, a); } };
// el rombo tatuado en la frente de Yueh (sobre la cabeza que devuelve R.actor)
const rombo = (r, dir) => { const cx = r.cabeza[0] + (dir > 0 ? 3 : -3), cy = r.cabeza[1] + 3, c = hex('#3a1a4a'); R.pset(cx, cy - 1, c); R.pset(cx - 1, cy, c); R.pset(cx + 1, cy, c); R.pset(cx, cy + 1, c); };
// la foto de la mujer de Yueh en su marquito de oro (x, y el centro); brilla 0–1
const foto = (x, y, brilla = 0) => { x = Math.round(x); y = Math.round(y);
  R.rect(x - 4, y - 5, x + 4, y + 5, K); R.rect(x - 3, y - 4, x + 3, y + 4, hex('#c8a040')); R.pset(x - 3, y - 4, hex('#f8e080')); R.rect(x - 2, y - 3, x + 2, y + 3, hex('#e8e0d0'));
  R.rect(x - 2, y - 3, x + 2, y - 2, hex('#2a1a24')); R.rect(x - 2, y - 1, x - 2, y + 2, hex('#2a1a24')); R.rect(x + 2, y - 1, x + 2, y + 2, hex('#2a1a24'));
  R.rect(x - 1, y - 1, x + 1, y + 1, hex('#f0c8a0')); R.pset(x - 1, y, K); R.pset(x + 1, y, K); R.rect(x - 1, y + 2, x + 1, y + 3, hex('#7a5a9a'));
  if (brilla > 0) for (let a = 0; a < 6.28; a += 0.5) luz(x + Math.cos(a + brilla * 3) * (6 + brilla * 2), y + Math.sin(a + brilla * 3) * (7 + brilla * 2), hex('#fff0b0'), 0.6 * brilla); };
// las manos atadas: dos vueltas de cuerda en la mano (x, y)
const cuerda = (x, y) => { x = Math.round(x); y = Math.round(y); const c = hex('#b89a5a'), s = hex('#6a5430'); R.rect(x - 2, y - 1, x + 2, y + 1, s); R.pset(x - 2, y - 1, c); R.pset(x, y - 1, c); R.pset(x + 2, y - 1, c); R.pset(x - 1, y + 1, c); R.pset(x + 1, y + 1, c); R.pset(x + 3, y + 2, s); R.pset(x + 4, y + 3, c); };
// una espada (en la mano x, y; ang en radianes, 0 = hacia arriba); brilla 0–1
const espada = (x, y, ang = 0.3, brilla = 0) => { const L = 15, dx = Math.sin(ang), dy = -Math.cos(ang);
  for (let i = 1; i <= L; i++) { const px = Math.round(x + dx * i), py = Math.round(y + dy * i); R.pset(px, py, i > L - 2 ? hex('#ffffff') : hex('#c8d0dc')); R.pset(px + 1, py, hex('#6a7484')); }
  R.linea(Math.round(x - dy * 3), Math.round(y + dx * 3), Math.round(x + dy * 3), Math.round(y - dx * 3), hex('#c8a040')); R.pset(Math.round(x - dx * 2), Math.round(y - dy * 2), hex('#5a3a2a'));
  if (brilla > 0) { const gx = Math.round(x + dx * 11), gy = Math.round(y + dy * 11); for (let r = 1; r < 3 + brilla * 3; r++) { R.pset(gx + r, gy, hex('#ffffff')); R.pset(gx - r, gy, hex('#ffffff')); R.pset(gx, gy + r, hex('#ffffff')); R.pset(gx, gy - r, hex('#ffffff')); } } };
// el cuchillo Fremen (cuchillo de cristal lechoso)
const cuchillo = (x, y, dir = 1, brilla = 0) => { x = Math.round(x); y = Math.round(y); for (let i = 1; i <= 6; i++) { R.pset(x + dir * i, y - Math.floor(i / 3), hex('#f0ece0')); R.pset(x + dir * i, y - Math.floor(i / 3) + 1, hex('#a8a090')); } R.pset(x, y, hex('#5a3a2a')); R.pset(x - dir, y + 1, hex('#5a3a2a'));
  if (brilla > 0.3) { const gx = x + dir * 6, gy = y - 2; R.pset(gx, gy - 2, hex('#ffffff')); R.pset(gx, gy + 2, hex('#ffffff')); R.pset(gx - 2, gy, hex('#ffffff')); R.pset(gx + 2, gy, hex('#ffffff')); R.pset(gx, gy, hex('#ffffff')); } };
// el bocadillo de pensar (cuerpo redondeado de x0..x1, y0..y1, y tres bolitas hasta (cx, cy)); dentro(fn) pinta recortado
const bocadilloP = (x0, y0, x1, y1, cx, cy, a, dentro) => { if (a <= 0) return; const s = Math.min(1, a * 1.6), mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
  const X0 = Math.round(mx + (x0 - mx) * s), X1 = Math.round(mx + (x1 - mx) * s), Y0 = Math.round(my + (y0 - my) * s), Y1 = Math.round(my + (y1 - my) * s);
  for (let k = 0; k < 3; k++) { const u = (k + 1) / 4, bx = Math.round(lerp(cx, mx, u * 0.8)), by = Math.round(lerp(cy, Y1, u)); R.disco(bx, by, 1 + k, K); R.disco(bx, by, k + (k ? 0 : 0.5), hex('#f8f4ea')); }
  R.poligono([[X0 + 3, Y0], [X1 - 3, Y0], [X1, Y0 + 3], [X1, Y1 - 3], [X1 - 3, Y1], [X0 + 3, Y1], [X0, Y1 - 3], [X0, Y0 + 3]].map(([x, y]) => [x, y]), K);
  R.poligono([[X0 + 3, Y0 + 1], [X1 - 3, Y0 + 1], [X1 - 1, Y0 + 3], [X1 - 1, Y1 - 3], [X1 - 3, Y1 - 1], [X0 + 3, Y1 - 1], [X0 + 1, Y1 - 3], [X0 + 1, Y0 + 3]], hex('#f8f4ea'));
  if (s >= 1 && dentro) { R.recorte([X0 + 2, Y0 + 2, X1 - 2, Y1 - 2]); dentro(X0 + 2, Y0 + 2, X1 - 2, Y1 - 2); R.recorte(null); } };
// el diente falso: una muela blanca con el corazón verde que late (s escala)
const DIENTE = ['.kkkkkkk.', 'kWWkWWWWk', 'kWWWWWWsk', 'kWWggWWsk', 'kWgGGgWsk', 'kWgGGgWsk', 'kWWggWWsk', '.kWWkWWk.', '.kWk.kWk.', '..k...k..'];
const diente = (x, y, s, t, verde = 1) => { const G = hex(Math.sin(t * 8) > 0 ? '#9af06a' : '#5ac83a'), pal = { k: K, W: hex('#f4f2e8'), s: hex('#c8c4b4'), g: verde > 0.5 ? hex('#3a8a2a') : hex('#e4e0d0'), G: verde > 0.5 ? G : hex('#dcd8c8') };
  for (let j = 0; j < DIENTE.length; j++) for (let i = 0; i < 9; i++) { const c = pal[DIENTE[j][i]]; if (c != null) R.rect(Math.round(x + i * s), Math.round(y + j * s), Math.round(x + i * s + s - 1), Math.round(y + j * s + s - 1), c); }
  if (verde > 0.5) for (let a = 0; a < 6.28; a += 0.6) luz(x + 4.5 * s + Math.cos(a + t * 3) * 7 * s * 0.8, y + 5 * s + Math.sin(a + t * 3) * 6 * s * 0.8, hex('#7af04a'), 0.5); };
// la niebla verde por debajo de una línea que sube (y hasta, con olas); a 0–1 la densidad
const VG = hx(['#0e2a12', '#1e4a1e', '#3a7a2e', '#66aa3e', '#a6e070']);
const nieblaVerde = (t, yTop, a = 1, x0 = 0, x1 = 319) => { for (let x = x0; x <= x1; x++) { const top = Math.round(yTop + Math.sin(x * 0.07 + t * 1.3) * 3 + Math.sin(x * 0.19 - t * 2.1) * 1.5);
  for (let y = Math.max(0, top); y < 180; y++) { const d = (y - top) / 18, n = Math.sin(x * 0.05 + y * 0.09 + t * 0.8) + Math.sin(x * 0.11 - y * 0.05 - t * 1.1);
    if (!dz(x, y, Math.min(1, a * (0.35 + d * 0.5)))) continue; R.pset(x, y, rampa(VG, Math.min(4, 1.2 + n * 0.8 + (y - top < 2 ? 1.6 : 0)), x, y)); } } };
// nube de noche (tres tonos, plateada)
const NUBN = hx(['#1a1e3a', '#2e3456', '#4a5278']);
// un pájaro grande (halcón) con las alas que baten; s 1 o 2
const halconV = (x, y, t, s = 1, c = hex('#2a1a14')) => { x = Math.round(x); y = Math.round(y); const a = Math.sin(t * 8);
  for (let i = -6 * s; i <= 6 * s; i++) { const ab = Math.abs(i) / (6 * s), dy = Math.round(-a * ab * 4 * s + ab * ab * 2 * s); R.pset(x + i, y + dy, c); if (Math.abs(i) < 4 * s) R.pset(x + i, y + dy + 1, c); }
  R.rect(x - 1, y - 1, x + 1, y + 2, c); R.pset(x + 2, y - 1, c); R.pset(x - 2, y + 3, c); R.pset(x + 2, y + 3, c); };
// la nave gris de los Sardaukar (una cuña más larga, gris con luces rojo oscuro)
const GRISS = hx(['#1e1e24', '#34343c', '#4c4c56', '#6a6a74', '#8e8e98']);
const naveSd = (x, y, s, t, dir = 1) => {
  const L = 16 * s, A = 4 * s, X = (u) => x + u * dir;
  const n = Math.round(5 * Math.max(0.6, s)); for (let k = 0; k < n; k++) R.linea(Math.round(X(-L - 1 - k)), Math.round(y - 1), Math.round(X(-L - 1 - k)), Math.round(y + 1), k < n * 0.4 ? hex('#ffd8c0') : hex('#c83a2a'));
  const pts = [[-L, -A], [L * 0.3, -A], [L, -A * 0.2], [L, A * 0.3], [L * 0.2, A], [-L, A]].map(([u, v]) => [X(u), y + v]);
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) R.poligono(pts.map(([a, b]) => [a + dx, b + dy]), hex('#14141a'));
  R.poligono(pts, (px, py) => rampa(GRISS, 3.4 - (py - (y - A)) / (2 * A) * 3 + (H(px, py, 5) - 0.5) * 0.3, px, py));
  R.linea(Math.round(X(-L * 0.8)), Math.round(y), Math.round(X(L * 0.8)), Math.round(y), hex('#6a2a2a'));
  const on = Math.floor(t * 3 + x * 0.1) % 2 === 0; R.pset(Math.round(X(L - 1)), Math.round(y), on ? hex('#c8302a') : hex('#5a1a1a')); R.pset(Math.round(X(-L + 2)), Math.round(y - A + 1), on ? hex('#5a1a1a') : hex('#c8302a'));
};
// el haz rojo que baja de una nave (cono tramado)
const haz = (x, y, y1, a, c = hex('#ff5a3a')) => { for (let yy = y; yy < y1; yy++) { const w = 1 + (yy - y) * 0.18; for (let xx = Math.round(x - w); xx <= x + w; xx++) if (dz(xx, yy, a * (1 - (yy - y) / (y1 - y) * 0.6))) luz(xx, yy, c, 0.35); } };
// pinta lo de dentro de un círculo (para óculos y ventanas redondas)
const enDisco = (cx, cy, r, f) => { for (let y = Math.max(0, Math.floor(cy - r)); y <= Math.min(179, cy + r); y++) for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(319, cx + r); x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) f(x, y); };
// las rizaduras de la arena (líneas onduladas) en una caja, con su sombra y su luz
const NOCHE6 = hx(['#05061a', '#0a0e2c', '#121a42', '#1e2a58', '#30386c', '#4a4c80']);
const ARNN = hx(['#12122a', '#1e1e3c', '#2e2c4c', '#423c5e', '#5a5274', '#7a7090']);
const ROCA = hx(['#2a160e', '#3e2216', '#5a3422', '#7e4c30', '#a86a42', '#cc8e5c', '#e8b07a']);
const PIEDRA = hx(['#2e2018', '#4a3426', '#6e5038', '#94704e', '#b8946a', '#d8b88a', '#f0d8a8']);
const BAS = hx(['#0c0a10', '#18161e', '#26232c', '#36323e', '#4a4552', '#625c6c']);
const ARN = hx(['#6a4426', '#94643a', '#bc8a52', '#d8aa6c', '#ecc890', '#fae6c0']);
const GUS = hx(['#22180f', '#3e2e22', '#5e4a38', '#7e664e', '#a08664', '#c4aa84']);
// estrellas que titilan en una caja (n), sin pisar la esquina de Atom ni la barra del año
const cieloEstrellas = (t, n, y1, sem) => { for (let k = 0; k < n; k++) { const x = Math.round(H(k, 1, sem) * 319), y = Math.round(H(k, 2, sem) * y1);
  if ((x > 274 && y < 48) || (x > 16 && x < 174 && y < 22)) continue; const b = Math.sin(t * (1.3 + H(k, 3, sem) * 2.5) + k * 1.7);
  R.pset(x, y, b > 0.75 ? hex('#ffffff') : b > -0.2 ? hex('#a8b0d8') : hex('#4a5080')); if (k % 13 === 0 && b > 0.6) { R.pset(x - 1, y, hex('#6a70a0')); R.pset(x + 1, y, hex('#6a70a0')); R.pset(x, y - 1, hex('#6a70a0')); R.pset(x, y + 1, hex('#6a70a0')); } } };
// una luna con sus mares y su luz (r radio); fase 0 llena
const luna = (cx, cy, r, P = hx(['#8a8aa0', '#b8b8c8', '#dcdce6', '#f6f6fa'])) => { R.disco(cx, cy, r + 1, hex('#3a3e60'));
  R.disco(cx, cy, r, (x, y) => rampa(P, 2.6 - ((x - cx) + (y - cy)) / r * 0.9 + (H(x >> 1, y >> 1, 4) - 0.5) * 0.4 - ((Math.hypot(x - cx + r * 0.3, y - cy - r * 0.2) < r * 0.35 || Math.hypot(x - cx - r * 0.25, y - cy + r * 0.3) < r * 0.22) ? 0.9 : 0), x, y)); };
// el estandarte del halcón Atreides (verde con el halcón de oro), colgado de su asta (x, arriba y, ancho w, alto h); ondea
const estandarteAt = (x, y, w, hgt, t, sube = 1) => { for (let j = 0; j < hgt; j++) { const off = Math.round(Math.sin(t * 3 - j * 0.3) * 1.2 * j / hgt);
  for (let i = 0; i < w; i++) { const xx = x + 1 + i + off, ond = Math.sin(t * 4 + i * 0.5 - j * 0.2); const c = (i === 0 || i === w - 1 || j === hgt - 1) ? hex('#163a28') : ond > 0.5 ? hex('#3e8a5e') : ond < -0.5 ? hex('#1e4a34') : hex('#2e6a4a'); R.pset(xx, y + j, c); } }
  const cx = x + 1 + Math.round(w / 2), cy = y + Math.round(hgt * 0.45), O = hex('#e8c060'); for (let i = -3; i <= 3; i++) R.pset(cx + i, cy - Math.abs(i) * 0.5 | 0, O); R.rect(cx - 1, cy - 1, cx + 1, cy + 3, O); R.pset(cx, cy - 2, O); R.pset(cx - 2, cy + 4, O); R.pset(cx + 2, cy + 4, O); };
'''

E = {}

TRAICION = r'''
const P2 = ⟨5.80⟩, P3 = ⟨11.70⟩, P4 = ⟨15.74⟩, P5 = ⟨21.52⟩, P6 = ⟨27.03⟩, P7 = ⟨32.03⟩, P8 = ⟨37.55⟩, P9 = ⟨41.89⟩, P10 = ⟨46.95⟩;
const P11 = ⟨53.34⟩, P12 = ⟨58.17⟩, P13 = ⟨63.82⟩, P14 = ⟨69.50⟩, P15 = ⟨74.06⟩;
const SOLDADO = { ...DR.gurneyDR, pal: { ...DR.gurneyDR.pal, H: hex('#4a3020'), h: hex('#6a4a30') } };
const ESPOSA = { ...PA.jessica, pal: { ...PA.jessica.pal, H: hex('#1c1424'), h: hex('#3a3046'), C: hex('#7a5a9a'), c: hex('#5a3a7a') } };
// EL BARÓN GRANDE: la cabeza calva de siempre sobre un cuerpo enorme (23 × 24, como los grandes del canon: Hulk, Hagrid):
// túnica negra con la costura y el cinturón de oro, mangas anchas con las manos regordetas a los lados y, en el bajo,
// los dos suspensores (A). Flota: no tiene pies.
const CUERPO_BARON = (() => { const g = [];
  for (let j = 0; j < 24; j++) { let f = ''; const hw = j === 0 ? 3 : j === 1 ? 6.5 : j === 2 ? 8.5 : j < 6 ? 9.5 + (j - 3) * 0.5 : j < 19 ? 11 : 11 - (j - 18) * 0.4;
    for (let i = 0; i < 23; i++) { const d = i - 11, a = Math.abs(d), manga = a > hw - 4;
      if (a > hw) f += '.'; else if (a > hw - 1 || j === 23) f += 'k'; else if (j === 0) f += 'S';
      else if (j === 22) f += a === 6 ? 'A' : 'c';
      else if (j >= 4 && j <= 12 && Math.abs(a - (hw - 4)) < 0.5) f += 'k';
      else if (j >= 13 && j <= 14 && manga) f += a > hw - 2 ? 's' : 'S';
      else if (j === 15 && manga) f += 'k';
      else if (d === 0 && j >= 2) f += 'Y';
      else if (j === 12 && !manga) f += 'Y';
      else if (j === 1 && a < 4) f += 'Y';
      else f += d > hw * 0.45 ? 'c' : (d < -hw * 0.45 && d > -hw + 2) ? 'W' : (j > 15 && (i + j) % 7 === 0) ? 'c' : 'C'; }
    g.push(f); }
  return g; })();
const BARON = { ...DR.baronDR, cuerpo: CUERPO_BARON, dxCuerpo: -4, altoCuerpo: 24, pal: { ...DR.baronDR.pal, Y: hex('#c8963a'), A: hex('#8ad8ff') } };
// se pinta en un búfer aparte para ponerle un filo de luz (la túnica negra se perdía contra el mármol oscuro); x, s como
// R.actor (s es el bajo de la túnica). Devuelve la cabeza y la mano de delante (.mano, para la copa)
let BAR_B = null;
const baronG = (x, s, t, o = {}, rim = hex('#c8b4dc'), ra = 0.6) => { x = Math.round(x); s = Math.round(s);
  if (!BAR_B) BAR_B = R.nuevo();
  const x0 = Math.max(0, x - 7), x1 = Math.min(319, x + 21), y0 = Math.max(0, s - 40), y1 = Math.min(179, s + 1);
  if (x1 < x0 || y1 < y0) return null;
  for (let y = y0; y <= y1; y++) BAR_B.fill(0, y * 320 + x0, y * 320 + x1 + 1);
  const prev = R.usar(BAR_B); const r = R.actor(BARON, x, s, t, { quieto: true, ...o }); R.usar(prev);
  const B = R.buf, b = BAR_B;
  for (let y = y0; y <= y1; y++) for (let xx = x0; xx <= x1; xx++) { const i = y * 320 + xx, v = b[i];
    if (v) B[i] = v; else if ((xx > x0 && b[i - 1]) || (xx < x1 && b[i + 1]) || (y > y0 && b[i - 320]) || (y < y1 && b[i + 320])) B[i] = mez(B[i], rim, ra); }
  // el resplandor de los suspensores bajo la túnica
  for (const dx of [1, 13]) { const xx = x + ((o.dir ?? 1) > 0 ? dx : 14 - dx); for (let k = 1; k < 5; k++) luz(xx + (k % 2 ? 1 : -1) * (Math.sin(t * 13 + k) > 0 ? 1 : 0), s + k, hex('#6ab8ff'), 0.7 - k * 0.14); }
  const dir = o.dir ?? 1; return { cabeza: r.cabeza, mano: [dir > 0 ? x + 16 : x - 2, s - 10] };
};
// la copa de vino del barón (en su mano)
const copaB = (x, y, t) => { x = Math.round(x); y = Math.round(y); R.rect(x - 2, y - 7, x + 2, y - 2, K); R.rect(x - 1, y - 6, x + 1, y - 3, hex('#c8ccd8')); R.rect(x - 1, y - 6, x + 1, y - 5 + (Math.sin(t * 3) > 0.6 ? 1 : 0), hex('#6a1a2a')); R.pset(x - 1, y - 6, hex('#ffffff')); R.linea(x, y - 2, x, y, K); R.rect(x - 2, y + 1, x + 2, y + 1, K); };
// EL BARÓN A ESCALA (planos 6 y 7: domina el cuadro): se pinta a escala 1 en su búfer (con la copa en la mano, para que
// crezca con él), se pega a escala S y se le pone el filo de luz de 1 px ya a escala; debajo, los chorros de los dos
// suspensores (A), que tiemblan. x, s como R.actor a escala 1 (s es el bajo de la túnica; el centro de la túnica queda
// en x + 7·S). o.copa: lo que sube la copa (px a escala 1; undefined = sin copa). Devuelve la cabeza y la mano a escala.
let BAR_E = null;
const baronE = (x, s, t, o = {}, S = 2, rim = hex('#c8b4dc'), ra = 0.6) => { x = Math.round(x); s = Math.round(s);
  if (!BAR_E) BAR_E = R.nuevo();
  const W = 32, HH = 43, cx = 8, sy = 41, dir = o.dir ?? 1;
  for (let y = 0; y < HH; y++) BAR_E.fill(0, y * 320, y * 320 + W);
  const prev = R.usar(BAR_E); const r = R.actor(BARON, cx, sy, t, { quieto: true, ...o });
  const mx = dir > 0 ? cx + 18 : cx - 4, my = sy - 9;
  if (o.copa !== undefined) copaB(mx, my - Math.round(o.copa), t);
  R.usar(prev);
  const X0 = x - cx * S, Y0 = s - sy * S, b = BAR_E, B = R.buf;
  const lleno = (px, py) => { const i = Math.floor((px - X0) / S), j = Math.floor((py - Y0) / S); return i >= 0 && i < W && j >= 0 && j < HH && b[j * 320 + i] !== 0; };
  for (let j = 0; j < HH; j++) for (let i = 0; i < W; i++) { const v = b[j * 320 + i]; if (v) R.rect(X0 + i * S, Y0 + j * S, X0 + i * S + S - 1, Y0 + j * S + S - 1, v); }
  // el filo de luz (la túnica negra no se pierde contra el basalto)
  for (let py = Math.max(0, Y0 - 1); py <= Math.min(179, Y0 + HH * S); py++) for (let px = Math.max(0, X0 - 1); px <= Math.min(319, X0 + W * S); px++) {
    if (lleno(px, py)) continue;
    if (lleno(px - 1, py) || lleno(px + 1, py) || lleno(px, py - 1) || lleno(px, py + 1)) B[py * 320 + px] = mez(B[py * 320 + px], rim, ra); }
  // los chorros de los suspensores: dos conos de luz azul que tiemblan bajo el bajo de la túnica
  if (o.chorro !== 0) { const f = o.chorro ?? 1;
    for (const dx of [1, 13]) { const xx = X0 + (cx + (dir > 0 ? dx : 14 - dx)) * S + S / 2;
      for (let k = 1; k < 8 * S; k++) { const w = 1 + k * 0.3, a = (0.9 - k / (8 * S) * 0.8) * f;
        for (let q = -w; q <= w; q += 1) luz(xx + q + (Math.sin(t * 17 + k + dx) > 0.4 ? 1 : 0), s + 1 + k, Math.abs(q) < w * 0.35 ? hex('#d8f0ff') : hex('#6ab8ff'), a * (1 - Math.abs(q) / (w + 1))); } } }
  return { cabeza: r.cabeza ? [X0 + r.cabeza[0] * S, Y0 + r.cabeza[1] * S] : null, mano: [X0 + mx * S, Y0 + my * S] };
};

// ═══ 1 · EL PASILLO DEL ESCUDO (interior pasillo general), de noche: Yueh entra por el arco y se para ante el panel; en
//     «because» mira atrás (un centinela cruza el otro pasillo); el guardia del panel le saluda sonriendo y se va; en
//     «doctor» Yueh, ya solo, saca la foto de su mujer y la mira ═══
const p1 = (t) => {
  const o = { encuadre: 'pasillo', apagado: 0, naves: 0 };
  T.interior(R, t, o);
  { const u = tramo(t, ⟨1.4⟩, ⟨4.4⟩); if (u > 0 && u < 1) { R.recorte([231, 40, 277, 141]); const x = Math.round(lerp(224, 284, u)); peon(x, 131, t, hex('#2e6a4a')); R.pset(x + 1, 121, hex('#c8a040')); R.recorte(null); } }
  // el guardia Atreides del panel: saluda a Yueh con una sonrisa (se fían de él) y se va por la izquierda en «because»
  { const g = ruta(t, [[⟨2.7⟩, 112, 150], [⟨5.3⟩, -26, 150]], false); if (g.x > -24) R.actor(SOLDADO, g.x, 150, t, { dir: g.mv ? -1 : 1, anda: g.mv, sonrisa: t > ⟨1.6⟩ && t < ⟨2.7⟩, habla: t > ⟨1.7⟩ && t < ⟨2.4⟩ && Math.sin(t * 9) > 0, dedo: t > ⟨1.9⟩ && t < ⟨2.5⟩ }); }
  const y = ruta(t, [[0.15, 262, 150], [⟨2.25⟩, 170, 150]], false), mira = t > ⟨2.84⟩ && t < ⟨3.55⟩, saca = t > ⟨3.6⟩;
  const dir = y.mv ? -1 : mira ? 1 : -1;
  const r = R.actor(DR.yuehDR, y.x, 150, t, { dir, anda: y.mv, sorpresa: mira, sonrisa: t > ⟨1.8⟩ && t < ⟨2.6⟩, triste: t > ⟨4.3⟩, sostiene: saca ? true : undefined });
  rombo(r, dir);
  if (saca) foto(r.mano[0] + (dir > 0 ? 2 : -2), r.mano[1] - 3, tramo(t, ⟨4.42⟩, ⟨4.9⟩) * (1 - tramo(t, ⟨5.3⟩, ⟨5.7⟩)));
  T.interiorDelante(R, t, o);
};

// ═══ 2 · LAS HABITACIONES (ciudadela aposentos general), de noche: Leto le habla a Yueh y le pone la mano en el hombro
//     («trust completely»), Paul levanta la vista del libro y sonríe; en «betrays» Leto y Paul se van; Yueh va a la ventana,
//     saca la foto y en «holding his wife» la ventana se vuelve la visión: ella tras unas rejas, bajo el triángulo negro ═══
const p2 = (t) => {
  const o = { encuadre: 'aposentos' };
  T.ciudadela(R, t, o);
  const v = tramo(t, ⟨9.35⟩, ⟨9.95⟩);
  if (v > 0) {
    R.recorte([132, 48, 164, 117]);
    for (let y = 48; y <= 117; y++) for (let x = 132; x <= 164; x++) if (dz(x, y, Math.min(1, v * 1.05))) R.pset(x, y, rampa(hx(['#14060a', '#24080e', '#3a1016', '#5a1a1e']), 1.2 + (y - 48) / 70 * 1.2 + Math.sin(x * 0.4 + y * 0.2 + t * 2) * 0.4, x, y));
    if (v > 0.5) {
      // el triángulo negro de los Harkonnen en su paño, arriba
      R.poligono([[140, 52], [157, 52], [157, 70], [148, 74], [140, 70]], hex('#0e0c12')); R.linea(148, 56, 143, 66, hex('#b88a3a')); R.linea(148, 56, 153, 66, hex('#b88a3a')); R.linea(143, 66, 153, 66, hex('#b88a3a'));
      R.actor(ESPOSA, 141, 112, t, { dir: 1, triste: true });
      for (let x = 134; x <= 162; x += 5) { R.linea(x, 76, x, 117, hex('#16141a')); R.linea(x + 1, 76, x + 1, 117, hex('#5a5662')); }
      R.linea(132, 77, 164, 77, hex('#5a5662')); R.linea(132, 78, 164, 78, hex('#16141a'));
    }
    R.recorte(null);
  }
  // Paul junto al diván con el libro; se va detrás de su padre
  const pa = ruta(t, [[⟨9.45⟩, 74, 150], [⟨11.3⟩, -26, 150]], false);
  if (pa.x > -24) { const r = R.actor(PA.paulNino, pa.x, 150, t, { dir: pa.mv ? -1 : 1, anda: pa.mv, sonrisa: t > ⟨6.7⟩ && t < ⟨9.0⟩, sostiene: true });
    R.rect(r.mano[0] - 3, r.mano[1] - 3, r.mano[0] + 3, r.mano[1] + 1, K); R.rect(r.mano[0] - 2, r.mano[1] - 2, r.mano[0] + 2, r.mano[1], hex('#2e6a4a')); R.rect(r.mano[0] - 2, r.mano[1] - 2, r.mano[0], r.mano[1] - 2, hex('#e8e0c8')); }
  // Leto: habla, le pone la mano en el hombro y se va
  const le = ruta(t, [[⟨8.3⟩, 170, 150], [⟨10.3⟩, -26, 150]], false), hombro = t > ⟨6.25⟩ && t < ⟨8.05⟩;
  if (le.x > -24) R.actor(PA.leto, le.x, 150, t, { dir: le.mv ? -1 : 1, anda: le.mv, habla: t < ⟨6.4⟩ && Math.sin(t * 9) > 0, sonrisa: t > ⟨6.4⟩ && t < ⟨8.3⟩, sostiene: hombro ? [196, 136] : undefined });
  // Yueh: sonríe, se le borra la sonrisa, va a la ventana y mira la foto
  const yu = ruta(t, [[⟨8.55⟩, 192, 150], [⟨9.35⟩, 152, 150]], false), conFoto = t > ⟨9.4⟩ && t < ⟨11.2⟩;
  const ydir = yu.mv ? -1 : t > ⟨8.5⟩ && t < ⟨11.2⟩ ? -1 : t >= ⟨11.2⟩ ? 1 : -1;
  const ry = R.actor(DR.yuehDR, yu.x, 150, t, { dir: ydir, anda: yu.mv, sonrisa: t > ⟨6.5⟩ && t < ⟨8.26⟩, triste: t > ⟨8.4⟩ && t < ⟨11.2⟩, enfado: t >= ⟨11.2⟩, sostiene: conFoto ? true : undefined });
  rombo(ry, ydir);
  if (conFoto) foto(ry.mano[0] - 2, ry.mano[1] - 3, tramo(t, ⟨9.4⟩, ⟨9.9⟩) * (1 - tramo(t, ⟨10.6⟩, ⟨11.1⟩)));
  T.ciudadelaDelante(R, t, o);
};

// ═══ 3 · EL PANEL (interior pasillo panel): la mano de Yueh entra por abajo, coge el pomo y en «switches off» baja la
//     palanca; las luces se van, la cifra baja de 100 a 0 y el escudo de la pantalla se apaga en «shields» ═══
const p3 = (t) => {
  const baja = tramo(t, ⟨12.55⟩, ⟨13.05⟩);
  const o = { encuadre: 'pasillo', camara: 'panel', palanca: 0.56 + 0.44 * baja, apagado: tramo(t, ⟨12.95⟩, ⟨14.9⟩) };
  const g = T.interior(R, t, o);
  const kn = g.palanca ?? [160, lerp(100, 140, o.palanca)];
  const ent = tramo(t, P3 + 0.05, ⟨12.35⟩) * (1 - tramo(t, ⟨14.9⟩, ⟨15.6⟩));
  if (ent > 0) { const tiembla = t > ⟨12.4⟩ && t < ⟨12.6⟩ ? Math.round(Math.sin(t * 60)) : 0;
    const x1 = lerp(134, kn[0] - 7, ent) + tiembla, y1 = lerp(200, kn[1] + 1, ent);
    T.brazo(R, 128, 198, x1, y1, '#6a6a74', 1, { codo: [lerp(130, 136, ent), lerp(198, 170, ent)] }); }
  T.interiorDelante(R, t, o);
};

// ═══ 4 · ARRAKEEN DE NOCHE DESDE EL ADARVE (fondo local): lo que queda del escudo azul se deshace; en «in comes» bajan
//     las naves negras de los Harkonnen con sus haces rojos y sus tropas; en «Sardaukar» entran las grises por la
//     izquierda. En el adarve, un centinela Atreides las señala y el otro corre a tocar la campana ═══
const CIUDAD = capaB(() => {
  for (let y = 0; y < 108; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(NOCHE6, Math.min(5, 0.3 + y / 108 * 3.5 + (H(x >> 2, y >> 2, 1) - 0.5) * 0.35), x, y));
  for (let y = 58; y < 108; y++) for (let x = 0; x < 320; x++) if (dz(x, y, (y - 58) / 50)) luz(x, y, hex('#7a4a44'), 0.3);
  // la Muralla Escudo lejana, en dos términos, con el filo a la luz de la luna
  for (let x = 0; x < 320; x++) { const m1 = 76 + Math.round(6 * Math.sin(x * 0.021 + 1) + 4 * Math.sin(x * 0.067) + 2 * Math.sin(x * 0.19));
    for (let y = m1; y < 108; y++) R.pset(x, y, rampa(hx(['#16142a', '#221e38', '#2e2846', '#40365a', '#5a4c72']), 1.3 + (y - m1 < 1 ? 2.2 : 0) - (y - m1) * 0.025 + (Math.sin(x * 0.31 + y * 0.9) > 0.82 ? 0.7 : 0) + (H(x, y, 3) - 0.5) * 0.5, x, y));
    const m2 = 92 + Math.round(4 * Math.sin(x * 0.04 + 3) + 3 * Math.sin(x * 0.13));
    for (let y = m2; y < 108; y++) R.pset(x, y, rampa(hx(['#120f20', '#1c182c', '#28223a', '#3a3050']), 1 + (y - m2 < 1 ? 1.6 : 0) + (H(x, y, 5) - 0.5) * 0.5, x, y)); }
  // la ciudad: casas de adobe en terrazas, cúpulas, torres de viento y ventanas encendidas
  for (let y = 100; y < 136; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(PIEDRA, 0.7 + (H(x >> 1, y >> 1, 7) - 0.5) * 0.6, x, y));
  for (let k = 0; k < 52; k++) { const bx = Math.round(H(k, 1, 21) * 336) - 12, w = 8 + Math.round(H(k, 2, 21) * 16), top = 94 + Math.round(H(k, 3, 21) * 24);
    for (let y = top; y < 136; y++) for (let x = Math.max(0, bx); x < Math.min(320, bx + w); x++) R.pset(x, y, rampa(PIEDRA, (x > bx + w - 4 ? 2.3 : 1.2) + (y === top ? 1.5 : 0) + (H(x, y, 8) - 0.5) * 0.5, x, y));
    for (let wy = top + 4; wy < 132; wy += 6) for (let wx = bx + 2; wx < bx + w - 2; wx += 4) if (wx >= 0 && wx < 319 && H(wx, wy, k) > 0.6) { const c = H(wx, wy, 9) > 0.5 ? hex('#ffd27a') : hex('#e89a4a'); R.pset(wx, wy, c); R.pset(wx, wy + 1, c); R.pset(wx + 1, wy + 1, hex('#5a3a2a')); }
    if (H(k, 4, 21) > 0.76) discoT(bx + w / 2, top, w / 2 - 1, (x, y) => (y > top ? null : rampa(PIEDRA, 1.8 + (x - bx - w / 2) / w * 2, x, y)));
    if (H(k, 5, 21) > 0.8) { R.rect(bx + 1, top - 14, bx + 5, top, PIEDRA[1]); R.rect(bx + 4, top - 14, bx + 5, top, PIEDRA[3]); R.rect(bx + 2, top - 12, bx + 3, top - 9, K); R.rect(bx + 1, top - 15, bx + 5, top - 14, PIEDRA[4]); } }
  // EL PALACIO: cuerpo con dos galerías encendidas, la cúpula con nervios y dos torres
  for (let y = 84; y < 136; y++) for (let x = 156; x < 254; x++) { const fila = Math.floor((y - 84) / 7); R.pset(x, y, rampa(PIEDRA, 1.9 + (x > 238 ? 0.9 : 0) + ((y - 84) % 7 === 0 ? -0.7 : 0) + (((x + fila * 6) % 12) === 0 ? -0.5 : 0) + (H(x, y, 4) - 0.5) * 0.3, x, y)); }
  for (const yy of [92, 108, 122]) for (let ax = 161; ax < 250; ax += 11) for (let y = yy; y < yy + 8; y++) for (let x = ax; x < ax + 6; x++) { if (y === yy && (x === ax || x === ax + 5)) continue; R.pset(x, y, y < yy + 2 ? hex('#ffe6a8') : (x + y) % 5 === 0 ? hex('#c8803a') : hex('#e8a656')); }
  discoT(205, 85, 25, (x, y) => (y > 84 ? null : rampa(PIEDRA, 2.3 + (x - 205) / 25 * 1.4 - (y - 60) / 25 * 0.3 + (Math.abs(Math.sin(Math.atan2(y - 85, x - 205) * 5)) < 0.12 ? -0.9 : 0), x, y)));
  R.rect(204, 56, 206, 60, hex('#e8c060')); R.pset(205, 55, hex('#fff0a0'));
  for (const [tx, top] of [[160, 50], [240, 54]]) { for (let y = top; y < 136; y++) for (let x = tx; x < tx + 11; x++) R.pset(x, y, rampa(PIEDRA, (x > tx + 7 ? 2.6 : 1.5) + ((y - top) % 8 === 0 ? -0.6 : 0) + (H(x, y, 6) - 0.5) * 0.3, x, y));
    R.poligono([[tx - 1, top], [tx + 5, top - 10], [tx + 12, top]], (x, y) => rampa(PIEDRA, x > tx + 5 ? 2.8 : 1.6, x, y)); R.pset(tx + 5, top - 11, hex('#e8c060'));
    for (let y = top + 6; y < 120; y += 12) { R.rect(tx + 4, y, tx + 6, y + 4, hex('#ffd27a')); R.pset(tx + 5, y, hex('#fff0c0')); } }
  // el parapeto de la muralla: el muro de sillares y las almenas, a la luz de la antorcha
  for (let y = 124; y < 152; y++) for (let x = 0; x < 320; x++) { const fila = Math.floor((y - 124) / 7), j = (y - 124) % 7 === 0 || ((x + fila * 11) % 22) === 0;
    R.pset(x, y, rampa(PIEDRA, 2.2 + (j ? -1 : 0) + 1.3 * Math.exp(-(((x - 50) / 60) ** 2)) - (y - 124) * 0.02 + (H(x, y, 11) - 0.5) * 0.5 + (H(x >> 2, y >> 2, 12) > 0.85 ? -0.6 : 0), x, y)); }
  for (let mx = 4; mx < 320; mx += 26) for (let y = 112; y < 124; y++) for (let x = mx; x < mx + 15; x++) R.pset(x, y, rampa(PIEDRA, 2.4 + (x === mx || y === 112 ? 1 : 0) + (x > mx + 11 ? -0.6 : 0) + 1.2 * Math.exp(-(((x - 50) / 50) ** 2)) + (H(x, y, 13) - 0.5) * 0.4, x, y));
  // el adarve: losas con juntas, arena acumulada, una caja, un rollo de cuerda y un cubo
  for (let y = 152; y < 180; y++) for (let x = 0; x < 320; x++) { const fila = y < 160 ? 0 : y < 170 ? 1 : 2, j = y === 160 || y === 170 || ((x + fila * 13) % (28 + fila * 6)) === 0;
    R.pset(x, y, rampa(PIEDRA, 2.6 + (j ? -1.1 : 0) + 1.1 * Math.exp(-(((x - 50) / 70) ** 2)) + (y - 152) * 0.03 + (H(x, y, 14) - 0.5) * 0.6 + (Math.sin(x * 0.07) > 0.6 && y < 158 ? 0.8 : 0), x, y)); }
  R.rect(10, 150, 38, 170, K); for (let y = 151; y < 170; y++) R.linea(11, y, 37, y, (y - 151) % 6 === 0 ? hex('#4a3020') : hex(y < 158 ? '#9a6a3a' : '#7a5230')); R.linea(24, 151, 24, 169, hex('#4a3020'));
  for (let r = 2; r < 8; r += 2) { R.disco(58, 168, r + 1, K); R.disco(58, 168, r, hex(r % 4 ? '#c8a060' : '#8a6a3a')); }
  R.rect(280, 160, 292, 174, K); R.rect(281, 161, 291, 173, hex('#6a6e7a')); R.rect(281, 161, 291, 162, hex('#a8acb8')); R.linea(281, 158, 291, 158, K);
  // el marco de la campana y el asta del estandarte
  R.rect(232, 98, 235, 151, K); R.rect(262, 98, 265, 151, K); R.rect(233, 99, 234, 150, hex('#7a5230')); R.rect(263, 99, 264, 150, hex('#7a5230')); R.rect(230, 96, 267, 99, K); R.rect(231, 97, 266, 98, hex('#9a6a3a'));
  R.rect(299, 58, 301, 151, K); R.linea(300, 58, 300, 151, hex('#a8844a')); R.disco(300, 57, 2, hex('#e8c060'));
});
const p4 = (t) => {
  CIUDAD();
  cieloEstrellas(t, 70, 74, 11);
  luna(226, 50, 11); luna(108, 32, 4, hx(['#8a5a4a', '#b07a5a', '#d4a07a', '#f0c8a0']));
  for (const [y, v, w, ph] of [[24, 2, 46, 0], [44, 4, 60, 90], [62, 7, 40, 200]]) for (let k = 0; k < 2; k++) { const cx = ((t * v + ph + k * 170) % 420) - 50; if (!(cx > 214 && y < 54)) nubeT(cx, y, w, NUBN); }
  // lo que queda del escudo: una cúpula azul que tiembla y se deshace
  const es = 1 - tramo(t, P4, P4 + 1.0);
  if (es > 0) for (let a = 0.05; a < 3.1; a += 0.006) { const x = 205 + Math.cos(a) * 160, y = 136 - Math.sin(a) * 92; if (dz(Math.round(x), Math.round(y), es * (Math.sin(a * 40 + t * 30) > -0.3 ? 1 : 0.3))) { luz(x, y, hex('#9ad8ff'), 0.85); luz(x, y + 1, hex('#5a9ae8'), 0.5); } }
  // las naves negras bajan sobre la ciudad con sus haces rojos; caen las tropas
  for (let k = 0; k < 3; k++) { const t0 = P4 + 0.15 + k * 0.45, u = tramo(t, t0, t0 + 2.4), e = 1 - (1 - u) ** 2;
    if (u <= 0) continue; const x = lerp(30 + k * 40, 150 + k * 34, e), y = lerp(18, 58 + k * 7, e), s = 0.55 + k * 0.12;
    if (u >= 1) { haz(Math.round(x), Math.round(y + 4 * s), 118, 0.8); for (let j = 0; j < 4; j++) { const v = ((t - t0 - 2.4) * 0.8 + j / 4) % 1; R.pset(Math.round(x + (j - 1.5) * 3), Math.round(y + 6 + v * 50), K); } }
    naveHk(x, y, s, t, 1); }
  // las grises de los Sardaukar entran por la izquierda
  for (let k = 0; k < 2; k++) { const t0 = ⟨18.4⟩ + k * 0.55, u = tramo(t, t0, t0 + 2.4), e = 1 - (1 - u) ** 2; if (u <= 0) continue;
    const x = lerp(-40, 96 + k * 48, e), y = lerp(36 + k * 10, 46 + k * 12, e); if (u >= 1) haz(Math.round(x), Math.round(y + 4), 114, 0.6, hex('#e8402a')); naveSd(x, y, 0.75 + k * 0.1, t, 1); }
  // la antorcha del parapeto
  { const f = Math.sin(t * 17) * 0.5 + Math.sin(t * 29) * 0.5; for (let a = 0; a < 6.28; a += 0.25) for (let r = 4; r < 22; r += 3) luz(50 + Math.cos(a) * r * 1.3, 112 + Math.sin(a) * r, hex('#ffb060'), 0.06 * (1 - r / 22) * (1 + f * 0.3));
    R.rect(48, 110, 52, 122, K); R.rect(49, 111, 51, 121, hex('#5a3a2a')); R.disco(50, 107, 3, hex('#e85a1a')); R.disco(50, 106 - Math.round(f), 2, hex('#ffc040')); R.pset(50, 104 - Math.round(f * 1.5), hex('#fff0a0')); }
  // el estandarte del halcón, que ondea
  estandarteAt(300, 62, 15, 22, t);
  // la campana: se mece cuando la tocan
  const toca = tramo(t, ⟨17.4⟩, ⟨17.6⟩), ang = toca > 0 ? Math.sin((t - ⟨17.4⟩) * 9) * 0.45 * (1 - tramo(t, ⟨20.6⟩, ⟨21.5⟩) * 0.6) : 0;
  { const bx = 248 + Math.round(Math.sin(ang) * 10), by = 112 + Math.round((1 - Math.cos(ang)) * 4); R.linea(248, 99, bx, by - 6, K);
    R.poligono([[bx - 6, by + 6], [bx - 4, by - 5], [bx + 4, by - 5], [bx + 6, by + 6]], K); R.poligono([[bx - 5, by + 5], [bx - 3, by - 4], [bx + 3, by - 4], [bx + 5, by + 5]], (x) => (x < bx - 1 ? hex('#e8c060') : x > bx + 2 ? hex('#8a6420') : hex('#c8963a'))); R.disco(bx, by + 7, 1, hex('#5a4020'));
    if (toca > 0 && Math.abs(Math.sin((t - ⟨17.4⟩) * 9)) > 0.9) for (const s of [-1, 1]) { R.linea(bx + s * 9, by - 2, bx + s * 13, by - 5, hex('#ffe8a0')); R.linea(bx + s * 9, by + 2, bx + s * 14, by + 2, hex('#ffe8a0')); } }
  // los dos centinelas Atreides
  const s2 = ruta(t, [[⟨16.35⟩, 150, 168], [⟨17.3⟩, 226, 168]], false), tira = t > ⟨17.35⟩;
  const r2 = R.actor(SOLDADO, s2.x, 168, t, { dir: s2.mv ? 1 : t < ⟨16.35⟩ ? -1 : 1, anda: s2.mv, sorpresa: t > ⟨16.0⟩ && t < ⟨16.4⟩, sostiene: tira ? [244 + Math.round(Math.sin(ang) * 6), 132] : undefined });
  if (tira) R.linea(r2.mano[0], r2.mano[1], 248 + Math.round(Math.sin(ang) * 10), 119, hex('#c8a060'));
  const gris = t > ⟨18.75⟩;
  R.actor(SOLDADO, 108, 166, t, { dir: gris ? -1 : 1, sorpresa: t > ⟨15.95⟩, dedo: (t > ⟨16.05⟩ && t < ⟨17.9⟩) || (t > ⟨19.0⟩ && t < ⟨20.8⟩), habla: t > ⟨16.2⟩ && t < ⟨16.9⟩ && Math.sin(t * 10) > 0 });
  for (let k = 0; k < 18; k++) { const v = (t * 0.7 + k / 18) % 1, x = (k * 53 % 320) + v * 40; luz(x, 172 - v * 3 + (k % 3), hex('#e8c890'), 0.5 * (1 - v)); }
};

// ═══ 5 · EL PATIO DEL PALACIO (fondo local), de noche: la columna de los Sardaukar entra por la puerta rota y cruza a
//     paso firme («most feared warriors»); un criado se asoma a la galería y se esconde; en «who supposedly» el abanderado
//     se para y da la vuelta al estandarte: la corona del emperador se vuelve el triángulo negro de los Harkonnen ═══
const PATIO = capaB(() => {
  for (let y = 0; y < 44; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(NOCHE6, 1.2 + y / 44 * 2.2 + (H(x >> 2, y >> 2, 2) - 0.5) * 0.3, x, y));
  // el muro del fondo con dos pisos de arcos (sillares a la luz de la luna, por la derecha)
  for (let y = 38; y < 138; y++) for (let x = 0; x < 320; x++) { const fila = Math.floor((y - 38) / 8), j = (y - 38) % 8 === 0 || ((x + fila * 9) % 18) === 0;
    R.pset(x, y, rampa(PIEDRA, 2.0 + (j ? -0.9 : 0) + (x - 160) / 320 * 0.6 + (H(x, y, 15) - 0.5) * 0.5 + (H(x >> 2, y >> 2, 16) > 0.88 ? -0.6 : 0), x, y)); }
  R.rect(0, 38, 319, 40, PIEDRA[5]); R.rect(0, 41, 319, 42, PIEDRA[1]); R.rect(0, 68, 319, 70, PIEDRA[5]); R.rect(0, 71, 319, 72, PIEDRA[1]);
  for (let k = 0; k < 9; k++) { const ax = 74 + k * 28; if (ax > 296) break; for (let y = 46; y < 68; y++) for (let x = ax; x < ax + 16; x++) { const dx = x - ax - 7.5, top = 46 + Math.max(0, 8 - Math.sqrt(Math.max(0, 64 - dx * dx))); if (y < top) continue; R.pset(x, y, rampa(hx(['#0e0a10', '#1a1218', '#2a1e1e', '#4a3024']), 0.8 + (y > 60 ? 0.6 : 0) + (k === 2 || k === 6 ? 1.6 : 0), x, y)); } }
  for (let k = 0; k < 7; k++) { const ax = 74 + k * 34; if (ax > 290) break; for (let y = 78; y < 132; y++) for (let x = ax; x < ax + 24; x++) { const dx = x - ax - 11.5, top = 78 + Math.max(0, 12 - Math.sqrt(Math.max(0, 144 - dx * dx))); if (y < top) continue; R.pset(x, y, rampa(hx(['#0c0a0e', '#181216', '#281c1c', '#46302a', '#6a4632']), 0.9 + (y - top) * 0.012 + (k === 1 || k === 4 ? 2.4 - (y - top) * 0.02 : 0), x, y)); }
    R.rect(ax - 3, 78, ax - 1, 132, PIEDRA[4]); R.linea(ax - 1, 78, ax - 1, 132, PIEDRA[2]); }
  // el suelo de losas en perspectiva con juntas y arena
  for (let y = 138; y < 180; y++) for (let x = 0; x < 320; x++) { const z = (y - 132) / 48, fila = Math.floor(Math.log(1 + (y - 138) * 0.3) * 3), j = ((y - 138) % Math.max(3, Math.round(4 + z * 8))) === 0 || (Math.round((x - 160) / (8 + z * 22)) * (8 + z * 22) + 160 === x);
    R.pset(x, y, rampa(PIEDRA, 2.4 + (j ? -0.9 : 0) + z * 0.6 + (H(x, y, 19) - 0.5) * 0.5 + (H(x >> 3, y >> 2, 20) > 0.8 ? 0.6 : 0) + fila * 0, x, y)); }
  // la puerta grande de la izquierda, abierta: la calle de fuera, oscura, con luces lejanas; una hoja caída
  for (let y = 52; y < 150; y++) for (let x = 6; x < 60; x++) { const dx = x - 33, top = 52 + Math.max(0, 27 - Math.sqrt(Math.max(0, 729 - dx * dx))); if (y < top) continue; R.pset(x, y, rampa(hx(['#08060c', '#100c16', '#1a1420', '#2a2030']), 0.8 + (y > 120 ? 1 : 0), x, y)); }
  for (const [x, y] of [[18, 112], [26, 108], [40, 114], [48, 106], [33, 118]]) { R.pset(x, y, hex('#ffd27a')); R.pset(x, y + 1, hex('#c8803a')); }
  R.poligono([[6, 150], [14, 138], [34, 142], [30, 152]], hex('#3a2416')); R.linea(14, 138, 34, 142, hex('#7a5230')); R.linea(16, 145, 30, 147, hex('#2a180e'));
  R.poligono([[60, 60], [70, 66], [70, 150], [60, 150]], hex('#4a2e1a')); for (let y = 66; y < 150; y += 10) R.linea(61, y, 69, y + 2, hex('#2a180e')); R.disco(66, 108, 1, hex('#e8c060'));
  // la fuente seca del centro: taza, pilar y pila
  for (let y = 138; y < 158; y++) for (let x = 112; x < 210; x++) { const e = ((x - 161) / 49) ** 2 + ((y - 148) / 10) ** 2; if (e > 1) continue; R.pset(x, y, rampa(PIEDRA, e > 0.72 ? (y < 148 ? 4.6 : 2.6) : 1.0 + (H(x, y, 18) - 0.5) * 0.6 + (y > 148 ? 0.5 : 0), x, y)); }
  R.rect(157, 118, 165, 146, K); for (let y = 119; y < 146; y++) R.linea(158, y, 164, y, rampa(PIEDRA, 3.4 - (y > 130 ? 0.4 : 0), 160, y)); R.rect(163, 119, 164, 145, PIEDRA[2]);
  for (let x = 146; x < 177; x++) for (let y = 112; y < 120; y++) { const e = ((x - 161) / 15) ** 2 + ((y - 116) / 4) ** 2; if (e <= 1) R.pset(x, y, rampa(PIEDRA, e > 0.6 ? 4.4 : 2, x, y)); }
  // dos palmeras en tinajas, a los lados
  for (const [px, sg] of [[86, 1], [292, -1]]) { R.rect(px - 7, 126, px + 7, 140, K); for (let y = 127; y < 140; y++) R.linea(px - 6, y, px + 6, y, rampa(hx(['#5a2e1a', '#8a4a2a', '#b06a3a']), y < 130 ? 2.5 : 1.4, px, y));
    for (let y = 70; y < 127; y++) { const x = px + Math.round(Math.sin(y * 0.05) * 2 * sg); R.rect(x - 1, y, x + 1, y, (y % 4) ? hex('#5a4230') : hex('#3a2a1e')); }
    for (let k = 0; k < 8; k++) { const a = -Math.PI / 2 + (k - 3.5) * 0.42; for (let i = 0; i < 22; i++) { const x = px + Math.round(Math.cos(a) * i), y = 70 + Math.round(Math.sin(a) * i + i * i * 0.025); R.pset(x, y, i % 3 ? hex('#2a5a32') : hex('#1a3a22')); R.pset(x, y + 1, hex('#14301c')); } } }
});
const p5 = (t) => {
  PATIO();
  cieloEstrellas(t, 40, 36, 23);
  luna(232, 18, 7);
  for (const [y, v, w, ph] of [[25, 2, 40, 0], [30, 4, 54, 150], [34, 6, 36, 300]]) { const cx = ((t * v + ph) % 420) - 50; if (cx < 214) nubeT(cx, y, w, NUBN); }
  ave(lerp(40, 200, ((t - P5) * 0.12) % 1), 27 + Math.sin(t) * 2, t, hex('#0a0a14'));
  // las antorchas de las pilastras y su luz
  for (const [tx, ty] of [[104, 96], [240, 96]]) { const f = Math.sin(t * 15 + tx) * 0.5 + Math.sin(t * 23) * 0.5;
    for (let a = 0; a < 6.28; a += 0.3) for (let r = 4; r < 26; r += 3) luz(tx + Math.cos(a) * r * 1.4, ty + Math.sin(a) * r, hex('#ffb060'), 0.06 * (1 - r / 26));
    R.rect(tx - 2, ty, tx + 2, ty + 10, K); R.rect(tx - 1, ty + 1, tx + 1, ty + 9, hex('#5a3a2a')); R.disco(tx, ty - 3, 3, hex('#e85a1a')); R.disco(tx, ty - 4 - Math.round(f), 2, hex('#ffc040')); R.pset(tx, ty - 6 - Math.round(f * 1.5), hex('#fff0a0')); }
  // el hilo de agua que aún cae de la taza
  for (let k = 0; k < 6; k++) { const v = (t * 1.6 + k / 6) % 1; R.pset(150 + (k % 2) * 22, Math.round(120 + v * 26), hex('#8ac8ff')); }
  // el criado que se asoma a la galería de arriba y se esconde
  { const u = tramo(t, ⟨21.9⟩, ⟨22.3⟩) - tramo(t, ⟨23.0⟩, ⟨23.3⟩); if (u > 0) { R.recorte([130, 46, 145, 68]); R.actor(EL.oficinista ?? PA.fremen, 130, 68 + Math.round((1 - u) * 14), t, { dir: -1, sorpresa: true }); R.recorte(null); } }
  // la columna de los Sardaukar
  const ab = 5, para = tramo(t, ⟨24.05⟩, ⟨24.15⟩) - tramo(t, ⟨25.0⟩, ⟨25.1⟩), gira = tramo(t, ⟨24.3⟩, ⟨24.75⟩);
  for (let k = 0; k < 6; k++) { let x = Math.round(-30 + (t - P5) * 56 - k * 24);
    if (k === ab) { const tp = ⟨24.1⟩, x0 = -30 + (tp - P5) * 56 - k * 24; x = Math.round(t < tp ? x : t < ⟨25.05⟩ ? x0 : x0 + (t - ⟨25.05⟩) * 56); }
    if (x < -24 || x > 330) continue; const anda = !(k === ab && t > ⟨24.1⟩ && t < ⟨25.05⟩);
    const paso = Math.floor(t * 5 + x * 0.37) % 2; if (anda && paso) for (let i = 0; i < 4; i++) luz(x + 3 - i * 2, 170 - (i % 2), hex('#e8c890'), 0.5);
    const r = R.actor(DR.sardaukarDR, x, 172, t, { dir: 1, anda, enfado: true, sostiene: k === ab ? [x + 15, 152] : undefined });
    if (k === ab) { const [mx, my] = r.mano; R.rect(mx - 1, my - 30, mx, my + 8, K); R.linea(mx, my - 30, mx, my + 8, hex('#8a6a3a')); R.rect(mx - 1, my - 31, mx + 13, my - 30, K);
      const w = Math.max(1, Math.round(12 * Math.abs(Math.cos(gira * Math.PI)))), lado = gira > 0.5, bx = mx + 1, by = my - 29;
      R.rect(bx, by, bx + w, by + 15, K); R.rect(bx, by, bx + w - 1, by + 14, lado ? hex('#16141a') : hex('#6a1e1e')); R.pset(bx + w - 1, by + 15, K);
      if (w > 8) { if (lado) { R.linea(bx + 6, by + 3, bx + 2, by + 11, hex('#c8963a')); R.linea(bx + 6, by + 3, bx + 10, by + 11, hex('#c8963a')); R.linea(bx + 2, by + 11, bx + 10, by + 11, hex('#c8963a')); }
        else R.icono('corona', bx + 3, by + 4, hex('#e8c060'), hex('#3a0e0e')); }
      if (gira > 0 && gira < 1) for (let a = 0; a < 6; a++) luz(bx + 6 + Math.cos(a + t * 20) * 9, by + 7 + Math.sin(a + t * 20) * 9, hex('#ffffff'), 0.5); }
  }
  // arena que arrastra el aire por el suelo
  for (let k = 0; k < 14; k++) { const v = (t * 0.5 + k / 14) % 1; luz((k * 61 % 320) + v * 50, 176 - (k % 4), hex('#e8c890'), 0.5 * (1 - v)); }
};

// ═══ 6 · LA SALA DEL BARÓN (giedi mesa general): dos soldados traen a Leto atado por la derecha («dragged»), lo llevan al
//     fondo de la mesa y lo sientan en la silla alta; el barón, ENORME (a doble escala, baronE), espera en su sillón de
//     primer término con la copa;
//     en «Baron Vladimir Harkonnen» se eleva flotando del sillón (los suspensores, su sombra en el suelo), se aparta un
//     poco y sonríe; un criado retira la jarra y un guardia de la puerta se cuadra ═══
const p6 = (t) => {
  const o = { encuadre: 'mesa', gas: 0 };
  T.giedi(R, t, o);
  // un criado con la jarra que cruza al fondo, por detrás de la mesa, se aparta al ver entrar a los soldados y espera junto
  // a la silla del fondo; en «Baron» se vuelve hacia su amo (no pasa por detrás de la cabeza del barón)
  { const c = ruta(t, [[P6 + 0.05, 100, 124], [⟨28.0⟩, 108, 124], [⟨29.2⟩, 128, 122]], false); { const r = R.actor(DR.harkonnenDR, c.x, c.s, t, { dir: c.mv ? 1 : t > ⟨30.0⟩ ? -1 : 1, anda: c.mv, sostiene: true, sorpresa: (t > ⟨28.1⟩ && t < ⟨28.6⟩) || (t > ⟨30.1⟩ && t < ⟨30.7⟩), pal: { C: hex('#5a5462'), c: hex('#3a3442'), W: hex('#8a8494') } });
    R.rect(r.mano[0] - 2, r.mano[1] - 5, r.mano[0] + 2, r.mano[1], K); R.rect(r.mano[0] - 1, r.mano[1] - 4, r.mano[0] + 1, r.mano[1] - 1, hex('#c8963a')); R.pset(r.mano[0] - 1, r.mano[1] - 4, hex('#ffe8a0')); } }
  const L = ruta(t, [[P6 + 0.05, 332, 150], [⟨28.95⟩, 196, 150], [⟨29.35⟩, 186, 140], [⟨30.25⟩, 153, 120]], false);
  const sentado = t >= ⟨30.25⟩;
  const rl = R.actor(PA.leto, L.x, L.s, t, { dir: -1, anda: L.mv, sostiene: sentado ? undefined : true, enfado: !sentado && t > ⟨28.3⟩, triste: sentado && t < ⟨31.2⟩ });
  if (!sentado) cuerda(rl.mano[0], rl.mano[1] + 1);
  T.giediDelante(R, t, { ...o, pieza: 'mesa' });
  const g1 = ruta(t, [[P6 + 0.05, 352, 150], [⟨29.1⟩, 214, 150]], false), g2 = ruta(t, [[P6 + 0.05, 374, 150], [⟨29.3⟩, 240, 150]], false);
  R.actor(DR.harkonnenDR, g1.x, 150, t, { dir: -1, anda: g1.mv, dedo: t > ⟨29.4⟩ && t < ⟨30.2⟩ });
  R.actor(DR.harkonnenDR, g2.x, 150, t, { dir: g2.mv ? -1 : t > ⟨30.4⟩ ? 1 : -1, anda: g2.mv, enfado: t > ⟨30.4⟩ });
  // el barón, a doble escala (domina el primer término): sentado, asoma enorme por encima del respaldo y desborda el
  // sillón (respira); en «Baron» se eleva flotando por encima de su sillón (se ve el hueco), con los chorros de los
  // suspensores que iluminan el respaldo y su sombra en el suelo; sonríe y brinda
  const sube = tramo(t, ⟨30.0⟩, ⟨30.9⟩), e = sube * sube * (3 - 2 * sube), bob = sube > 0 ? Math.sin((t - ⟨30.0⟩) * 2.4) * 3 * e : (Math.sin(t * 1.7) > 0.4 ? 1 : 0);
  const bx = Math.round(lerp(58, 60, e)), bs = Math.round(lerp(190, 136, e) + bob);
  if (sube > 0) sombra(bx + 14, 176, Math.round(lerp(26, 22, e)), 0.5 * e);
  baronE(bx, bs, t, { dir: 1, sonrisa: t > ⟨30.5⟩, habla: t > ⟨31.0⟩ && t < ⟨31.6⟩ && Math.sin(t * 9) > 0, chorro: e, copa: tramo(t, ⟨31.0⟩, ⟨31.3⟩) * 4 * (1 - tramo(t, ⟨31.6⟩, ⟨31.9⟩)) }, 2, hex('#e8b88a'), 0.55);
  T.giediDelante(R, t, { ...o, pieza: 'primer' });
  // la luz azul de los suspensores sobre el respaldo y el polvo que levantan alrededor del sillón
  if (sube > 0) { for (let y = 150; y < 168; y++) for (let x = 54; x <= 90; x++) { const d = Math.min(Math.abs(x - (bx + 3)), Math.abs(x - (bx + 27))); luz(x, y, hex('#8ad0ff'), Math.max(0, 0.5 - d * 0.05 - (y - 150) * 0.025) * e * (0.8 + Math.sin(t * 17) * 0.2)); }
    for (let k = 0; k < 12; k++) { const v = (t * 1.1 + k / 12) % 1; luz(bx + 14 + Math.cos(k * 2.4) * (24 + v * 16), 176 - v * 6, hex('#a8c8e8'), 0.5 * e * (1 - v)); } }
};

// ═══ 7 · LA SILLA DEL FONDO (giedi mesa silla): Leto sentado; el barón ENORME (a doble escala, más cerca de la cámara que
//     la mesa) entra flotando por la izquierda en «floats»
//     (su sombra en el suelo, los suspensores azules) y se planta ante la mesa; un guardia se aparta a su paso; en «Yueh has
//     fitted him» sale el bocadillo con el diente falso, que en «poison gas» enciende su corazón verde; Leto aprieta los
//     dientes y el barón brinda ═══
const p7 = (t) => {
  const o = { encuadre: 'mesa', camara: 'silla', gas: 0 };
  T.giedi(R, t, o);
  const g2 = ruta(t, [[⟨33.2⟩, 264, 150], [⟨33.7⟩, 284, 150]], false);
  R.actor(DR.harkonnenDR, 238, 150, t, { dir: -1, dedo: t > ⟨35.0⟩ && t < ⟨35.6⟩ }); R.actor(DR.harkonnenDR, g2.x, 150, t, { dir: -1, anda: g2.mv, sorpresa: t > ⟨32.9⟩ && t < ⟨33.4⟩ });
  R.actor(PA.leto, 160, 150, t, { dir: -1, enfado: t > ⟨37.0⟩, sorpresa: t > ⟨32.6⟩ && t < ⟨33.1⟩ });
  T.giediDelante(R, t, o);
  // el barón, a doble escala y más cerca de la cámara que la mesa: entra flotando por la izquierda en «floats», sube y se
  // mece; su sombra en el suelo de delante, los chorros de los suspensores; brinda en «poison gas»
  const u = tramo(t, P7 + 0.05, ⟨33.6⟩), e = 1 - (1 - u) ** 2, bx = Math.round(lerp(-70, 30, e)), lift = lerp(4, 16, tramo(t, ⟨32.8⟩, ⟨33.8⟩)) + Math.sin(t * 2.3) * 1.5;
  if (bx > -60) { sombra(bx + 14, 174, Math.round(Math.max(12, 24 - lift * 0.6)), 0.5);
    baronE(bx, Math.round(172 - lift * 2), t, { dir: 1, sonrisa: t > ⟨33.0⟩, habla: t > ⟨33.1⟩ && t < ⟨33.8⟩ && Math.sin(t * 9) > 0, enfado: t > ⟨36.9⟩, copa: tramo(t, ⟨37.0⟩, ⟨37.3⟩) * 5 }, 2, hex('#d8c8e8'), 0.6); }
  const a = tramo(t, ⟨34.5⟩, ⟨34.8⟩) * (1 - tramo(t, ⟨37.2⟩, ⟨37.5⟩)), verde = t > ⟨36.85⟩ ? 1 : 0;
  bocadilloP(180, 62, 214, 98, 172, 120, a, (x0, y0) => { R.rect(x0, y0, x0 + 32, y0 + 34, hex('#f8f4ea')); diente(x0 + 6, y0 + 4, 2, t, verde); });
};

// ═══ 8 · LA MESA DEL BARÓN DE CERCA (fondo local, inserto): las manos atadas de Leto sobre el mantel entre copas, fuentes
//     y el candelabro; en «bites down» se crispan, las copas tiemblan, el vino tiembla, las llamas se vuelven verdes y la
//     niebla verde entra por el fondo de la mesa ═══
const MESA8 = capaB(() => {
  // la pared de basalto con paneles y vetas, la saetera con el resplandor de los hornos
  for (let y = 0; y < 66; y++) for (let x = 0; x < 320; x++) { const pan = Math.floor(x / 40), j = x % 40 === 0 || y === 30, veta = Math.sin(x * 0.08 + y * 0.3 + pan * 2 + Math.sin(y * 0.1 + pan) * 3) > 0.9;
    R.pset(x, y, rampa(BAS, 2.2 + (j ? -1.2 : 0) + (veta ? 0.8 : 0) + (H(x >> 1, y >> 1, 30) - 0.5) * 0.4 + (x > 270 && y < 48 ? -0.4 : 0), x, y)); }
  for (let y = 8; y < 60; y++) for (let x = 230; x < 244; x++) { const top = 8 + Math.max(0, 7 - Math.sqrt(Math.max(0, 49 - (x - 236.5) ** 2))); if (y < top) continue; R.pset(x, y, rampa(hx(['#3a1408', '#7a2a10', '#c85a1a', '#f0a040', '#ffd890']), 3.6 - (y - 8) / 52 * 3 + (H(x, y, 31) - 0.5) * 0.6, x, y)); }
  R.rect(228, 6, 229, 61, K); R.rect(245, 6, 246, 61, K); R.rect(228, 60, 246, 62, BAS[4]);
  for (let x = 0; x < 320; x += 40) { R.rect(x, 0, x + 1, 64, hex('#6a5228')); R.pset(x, 30, hex('#e8c060')); }
  R.rect(0, 62, 319, 65, hex('#3a2e1a')); R.rect(0, 62, 319, 62, hex('#b88a3a'));
  // el estandarte negro del triángulo, al fondo, y dos apliques de llama fría
  R.rect(150, 0, 174, 56, K); for (let y = 0; y < 55; y++) for (let x = 151; x < 174; x++) R.pset(x, y, rampa(BAS, 0.8 + Math.sin(x * 0.6) * 0.5 + (y > 50 ? 0.6 : 0), x, y));
  R.poligono([[151, 55], [162, 61], [173, 55]], BAS[1]); R.linea(162, 16, 155, 30, hex('#c8963a')); R.linea(162, 16, 169, 30, hex('#c8963a')); R.linea(155, 30, 169, 30, hex('#c8963a'));
  for (const sx of [30, 120, 200]) { R.rect(sx - 3, 34, sx + 3, 37, hex('#8a6a3a')); R.rect(sx - 1, 37, sx + 1, 44, hex('#6a5228')); }
  for (let y = 62; y < 74; y++) for (let x = 120; x < 200; x++) luz(x, y, hex('#e8803a'), 0.08);
  // el tablero: piedra pulida en perspectiva, con reflejos, y el camino de mesa rojo oscuro con su orla de triángulos
  for (let y = 66; y < 180; y++) { const z = (y - 66) / 114, xl = 140 - z * 60, xr = 180 + z * 60;
    for (let x = 0; x < 320; x++) { const enCamino = x >= xl && x <= xr, orla = enCamino && (x - xl < 4 || xr - x < 4);
      if (enCamino) R.pset(x, y, orla ? ((Math.floor(y / 4) + (x < 160 ? 0 : 1)) % 2 ? hex('#b88a3a') : hex('#3a1010')) : rampa(hx(['#2a0a0e', '#3e1016', '#5a1a1e', '#7a2a26']), 1.6 + Math.sin(x * 0.3 + y * 0.05) * 0.3 + (H(x, y, 32) - 0.5) * 0.4, x, y));
      else R.pset(x, y, rampa(BAS, 2.4 + z * 0.8 + (Math.abs(x - 236) < 8 - z * 4 && y < 120 ? 1.6 : 0) + (Math.sin(x * 0.05 + y * 0.2) > 0.92 ? 0.7 : 0) + (H(x, y, 33) - 0.5) * 0.35, x, y)); } }
  // platos con pan y uvas, un frutero, una jarra y migas
  for (const [cx, cy, rx] of [[64, 140, 22], [262, 150, 24], [88, 92, 12]]) { for (let y = cy - rx * 0.4; y <= cy + rx * 0.4; y++) for (let x = cx - rx; x <= cx + rx; x++) { const e = ((x - cx) / rx) ** 2 + ((y - cy) / (rx * 0.4)) ** 2; if (e <= 1) R.pset(Math.round(x), Math.round(y), e > 0.78 ? hex('#8a8e9a') : e > 0.6 ? hex('#d8dce4') : hex('#b8bcc8')); }
    R.disco(cx - 4, cy - 2, Math.round(rx * 0.22), hex('#c88a4a')); R.disco(cx - 5, cy - 3, Math.round(rx * 0.14), hex('#e8b06a')); for (let k = 0; k < 7; k++) R.disco(cx + 5 + (k % 3) * 3, cy - 3 + Math.floor(k / 3) * 2, 1, k % 2 ? hex('#5a2a6a') : hex('#7a3a8a')); }
  for (let y = 78; y < 98; y++) for (let x = 238; x < 280; x++) { const e = ((x - 259) / 21) ** 2 + ((y - 92) / 7) ** 2; if (e <= 1 && y > 86) R.pset(x, y, e > 0.75 ? hex('#6a4a1a') : hex('#c8963a')); }
  for (const [x, y, c] of [[248, 84, '#a83a2a'], [256, 82, '#c8a040'], [264, 83, '#a83a2a'], [272, 85, '#6a3a7a'], [252, 79, '#8a2a2a'], [262, 77, '#c84a3a']]) { R.disco(x, y, 4, K); R.disco(x, y, 3, hex(c)); R.pset(x - 1, y - 2, hex('#ffffff')); }
  R.rect(196, 70, 208, 92, K); R.rect(197, 74, 207, 91, hex('#8a8e9a')); R.rect(197, 74, 199, 91, hex('#d8dce4')); R.rect(199, 70, 205, 74, hex('#5a5e6a')); R.rect(207, 78, 211, 86, K);
  for (let k = 0; k < 18; k++) R.pset(30 + Math.round(H(k, 1, 34) * 260), 110 + Math.round(H(k, 2, 34) * 66), hex('#c88a4a'));
  // una fuente con el asado, el salero, la servilleta, uvas sueltas y un segundo candelabro bajo
  for (let y = 100; y < 118; y++) for (let x = 20; x < 62; x++) { const e = ((x - 41) / 21) ** 2 + ((y - 110) / 7) ** 2; if (e <= 1) R.pset(x, y, e > 0.8 ? hex('#6a6e7a') : e > 0.6 ? hex('#c8ccd8') : hex('#a8acb8')); }
  R.disco(40, 107, 6, hex('#6a2e14')); R.disco(39, 105, 4, hex('#a85a2a')); R.pset(37, 103, hex('#e8a060')); for (const [x, y] of [[30, 110], [50, 111], [47, 104]]) { R.disco(x, y, 2, hex('#3a7a2a')); R.pset(x - 1, y - 1, hex('#8ac85a')); }
  R.poligono([[272, 128], [300, 124], [306, 140], [276, 146]], hex('#e8e0d0')); R.linea(272, 128, 276, 146, hex('#b8b0a0')); R.linea(286, 126, 290, 144, hex('#c8c0b0'));
  R.rect(212, 140, 218, 148, K); R.rect(213, 141, 217, 147, hex('#d8dce4')); R.rect(214, 138, 216, 140, hex('#8a8e9a'));
  for (const [x, y] of [[110, 160], [116, 164], [232, 170], [70, 168], [246, 104]]) { R.disco(x, y, 2, K); R.disco(x, y, 1, hex('#7a3a8a')); }
  R.rect(286, 92, 292, 110, K); R.rect(287, 93, 291, 110, hex('#efe6d0')); R.rect(282, 110, 296, 113, hex('#b88a3a'));
  // el pie del candelabro de bronce
  R.rect(96, 92, 100, 132, K); R.rect(97, 92, 99, 132, hex('#b88a3a')); R.rect(84, 128, 112, 134, K); R.rect(85, 129, 111, 133, hex('#c8963a')); R.rect(85, 129, 111, 129, hex('#e8c060'));
  R.rect(80, 88, 116, 92, K); R.rect(81, 89, 115, 91, hex('#c8963a'));
  for (const cx of [84, 98, 112]) { R.rect(cx - 2, 72, cx + 2, 88, K); R.rect(cx - 1, 73, cx + 1, 88, hex('#efe6d0')); R.pset(cx - 1, 73, hex('#ffffff')); R.rect(cx + 1, 76, cx + 1, 80, hex('#e0d4b8')); }
});
const copa = (x, y, tiembla, t, nivel = 1) => { x = Math.round(x + tiembla); y = Math.round(y);
  R.rect(x - 6, y - 14, x + 6, y - 4, K); R.rect(x - 5, y - 13, x + 5, y - 5, hex('#b8bcc8')); R.rect(x - 5, y - 13, x - 3, y - 5, hex('#eef0f6')); R.rect(x - 5, y - 13, x + 5, y - 12, hex('#e8ecf4'));
  R.rect(x - 4, y - 12, x + 4, y - 10, hex('#4a1a2a')); if (tiembla) R.pset(x + Math.round(Math.sin(t * 40) * 3), y - 12, hex('#8a3a4a'));
  R.rect(x - 1, y - 4, x + 1, y, K); R.pset(x, y - 3, hex('#d8dce4')); R.rect(x - 5, y, x + 5, y + 2, K); R.rect(x - 4, y, x + 4, y + 1, hex('#c8ccd8')); sombra(x + 3, y + 3, 6, 0.3); };
const p8 = (t) => {
  MESA8();
  // la lámpara de hierro que se mece
  { const a = Math.sin(t * 1.4) * 0.12, lx = 40 + Math.round(Math.sin(a) * 30), ly = 30; R.linea(40, 0, lx, ly - 6, K); R.rect(lx - 6, ly - 6, lx + 6, ly, K); R.rect(lx - 5, ly - 5, lx + 5, ly - 1, hex('#4a4652')); R.rect(lx - 3, ly - 1, lx + 3, ly + 3, hex('#9ad8a0')); for (let r = 3; r < 16; r += 3) for (let k = 0; k < 10; k++) luz(lx + Math.cos(k) * r, ly + 4 + Math.abs(Math.sin(k)) * r, hex('#b8e8b0'), 0.08); }
  const muerde = t > ⟨40.69⟩, temb = (k) => (muerde && t < ⟨41.6⟩ ? Math.round(Math.sin(t * 50 + k * 2)) : 0), verde = tramo(t, ⟨40.9⟩, ⟨41.3⟩);
  // las llamas del candelabro (se vuelven verdes y se tumban)
  for (const cx of [84, 98, 112]) { const f = Math.sin(t * 13 + cx) * 0.6, lean = Math.round(verde * 2); const c1 = verde > 0.5 ? hex('#5ac83a') : hex('#ff9a2a'), c2 = verde > 0.5 ? hex('#c8ff9a') : hex('#ffe08a');
    R.disco(cx + lean, 68, 2, c1); R.pset(cx + lean, 66 - Math.round(f), c2); R.pset(cx + lean + Math.round(f), 65 - Math.round(f), c1);
    for (let r = 3; r < 12; r += 3) for (let k = 0; k < 8; k++) luz(cx + Math.cos(k * 0.8) * r, 68 + Math.sin(k * 0.8) * r, verde > 0.5 ? hex('#8af06a') : hex('#ffc060'), 0.05); }
  copa(124, 136, temb(1), t); copa(222, 122, temb(2), t);
  // las manos atadas de Leto (mangas verdes de los Atreides)
  const pr = Math.sin(t * 2) > 0.95 && !muerde ? 1 : 0;
  T.brazo(R, 128, 200, 150 + temb(3), 152 - pr, '#2e6a4a', 1, { codo: [136, 176] });
  T.brazo(R, 218, 200, 192 + temb(4), 152, '#2e6a4a', -1, { codo: [208, 176] });
  const c = hex('#b89a5a'); R.linea(150, 154, 160, 160, c); R.linea(160, 160, 182, 160, c); R.linea(182, 160, 192, 154, c); R.linea(160, 161, 182, 161, hex('#6a5430'));
  for (const x of [148, 194]) { R.rect(x - 1, 150, x + 1, 157, c); R.pset(x, 151, hex('#6a5430')); R.pset(x, 154, hex('#6a5430')); }
  T.e_gas(R, t, tramo(t, ⟨40.95⟩, ⟨41.95⟩) * 0.16, 160, 66);
};

// ═══ 9 · LA BÓVEDA DESDE ABAJO (fondo local): en «rises» el barón sube flotando (los suspensores encendidos, su sombra
//     encoge en el suelo) y sale por el óculo del techo; la niebla verde sube desde el suelo y en «kills the men» se
//     traga a los dos guardias (no se ve nada más) ═══
const BOVEDA = capaB(() => {
  // la bóveda de casetones de basalto en anillos alrededor del óculo, con rosetas de bronce
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot(x - 216, y - 30), an = (Math.atan2(y - 30, x - 216) / 6.2832 + 1) % 1;
    const AN = [24, 46, 80, 126, 190, 300], ri = AN.findIndex((v) => d < v), r0 = ri > 0 ? AN[ri - 1] : 0, r1 = AN[Math.max(0, ri)], rf = (d - r0) / Math.max(1, r1 - r0), n = [1, 12, 16, 20, 26, 32][Math.max(0, ri)], a = (an * n) % 1;
    const borde = ri > 0 && (a < 0.07 || a > 0.93 || rf < 0.08 || rf > 0.92), ros = ri > 0 && Math.abs(a - 0.5) < 0.05 + 0.25 / n && Math.abs(rf - 0.5) < 0.1;
    R.pset(x, y, ros ? hex('#b88a3a') : rampa(BAS, borde ? 4.2 - d / 200 : 1.4 + (a < 0.3 ? 0.6 : 0) + (rf < 0.3 ? 0.5 : 0) - d / 260 + (H(x >> 1, y >> 1, 40) - 0.5) * 0.4, x, y)); }
  for (let a = 0; a < 6.28; a += 0.01) for (const r of [23, 24]) R.pset(Math.round(216 + Math.cos(a) * r), Math.round(30 + Math.sin(a) * r), r === 23 ? hex('#e8c060') : hex('#6a4a1a'));
  // el muro del fondo entre las pilastras: saeteras con el resplandor de los hornos y apliques de llama fría
  for (let y = 98; y < 150; y++) for (let x = 40; x < 290; x++) R.pset(x, y, rampa(BAS, 2.2 + ((y - 98) % 9 === 0 || (x + Math.floor((y - 98) / 9) * 7) % 14 === 0 ? -1 : 0) + (H(x, y, 43) - 0.5) * 0.4, x, y));
  R.rect(40, 96, 290, 98, hex('#6a5228')); R.rect(40, 96, 290, 96, hex('#b88a3a'));
  for (const sx of [100, 160, 230]) { for (let y = 104; y < 140; y++) for (let x = sx; x < sx + 8; x++) { const top = 104 + Math.max(0, 4 - Math.sqrt(Math.max(0, 16 - (x - sx - 3.5) ** 2))); if (y >= top) R.pset(x, y, rampa(hx(['#3a1408', '#7a2a10', '#c85a1a', '#f0a040']), 3 - (y - 104) / 36 * 2.4, x, y)); }
    R.rect(sx - 1, 103, sx - 1, 140, K); R.rect(sx + 8, 103, sx + 8, 140, K); }
  // dos estandartes negros del triángulo que cuelgan de la bóveda
  for (const bx of [118, 262]) { R.rect(bx - 1, 40, bx + 15, 42, hex('#b88a3a')); for (let y = 42; y < 120; y++) for (let x = bx; x < bx + 14; x++) R.pset(x, y, rampa(BAS, 0.6 + Math.sin(x * 0.7) * 0.4 + (x === bx || x === bx + 13 ? -0.5 : 0), x, y));
    R.poligono([[bx, 119], [bx + 7, 126], [bx + 14, 119]], BAS[1]); R.linea(bx + 7, 70, bx + 2, 82, hex('#c8963a')); R.linea(bx + 7, 70, bx + 12, 82, hex('#c8963a')); R.linea(bx + 2, 82, bx + 12, 82, hex('#c8963a')); }
  // dos pilastras que suben hacia la bóveda (perspectiva desde abajo) con capiteles de bronce
  for (const [xb, xt, sg] of [[18, 92, 1], [302, 252, -1]]) for (let y = 40; y < 180; y++) { const u = (y - 40) / 140, xc = lerp(xt, xb, u), w = lerp(5, 20, u);
    for (let x = Math.round(xc - w); x <= xc + w; x++) { const s = (x - xc) / w; R.pset(x, y, Math.abs(s) > 0.9 ? K : rampa(BAS, 3 + s * sg * 1.2 + (Math.abs(s * 4 % 1) < 0.1 ? -1 : 0) + (H(x, y, 41) - 0.5) * 0.3, x, y)); }
    if (y % 46 === 0) R.rect(Math.round(xc - w - 2), y, Math.round(xc + w + 2), y + 2, hex('#b88a3a')); }
  // el suelo y el extremo de la mesa con su silla vacía
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(BAS, 2.6 + (y - 150) * 0.03 + (Math.abs(x - 216) < 10 ? 1 : 0) + ((x + y * 3) % 31 === 0 ? -0.8 : 0) + (H(x, y, 42) - 0.5) * 0.3, x, y));
  R.poligono([[60, 150], [180, 150], [192, 162], [48, 162]], hex('#2a262e')); R.poligono([[60, 148], [180, 148], [186, 152], [54, 152]], hex('#4e4a56')); R.rect(70, 162, 74, 178, BAS[1]); R.rect(168, 162, 172, 178, BAS[1]);
  for (const [cx, cy] of [[90, 146], [150, 146]]) { R.rect(cx - 2, cy - 8, cx + 2, cy, K); R.rect(cx - 1, cy - 7, cx + 1, cy - 1, hex('#efe6d0')); }
  R.rect(100, 140, 104, 147, K); R.rect(101, 141, 103, 146, hex('#b8bcc8'));
});
const p9 = (t) => {
  const b = BOVEDA();
  // el cielo de humo por el óculo
  enDisco(216, 30, 21, (x, y) => R.pset(x, y, rampa(hx(['#3a2418', '#6a3e24', '#9a5a30', '#c8803e', '#e8a85a']), 2.2 - (y - 10) / 40 * 1.5 + Math.sin(x * 0.2 + t * 0.9 + y * 0.1) * 0.6, x, y)));
  enDisco(216, 30, 21, (x, y) => { const n = Math.sin(x * 0.15 - t * 1.8 + Math.sin(y * 0.2) * 2); if (n > 0.7) luz(x, y, hex('#f0c89a'), 0.4); });
  // las dos lámparas frías colgadas que se mecen
  for (const [ax, ay, ph] of [[150, 0, 0], [280, 60, 2]]) { const a = Math.sin(t * 1.3 + ph) * 0.1, lx = ax + Math.round(Math.sin(a) * 40), ly = ay + 40; R.linea(ax, ay, lx, ly - 4, K); R.rect(lx - 3, ly - 4, lx + 3, ly + 1, hex('#3a3640')); R.rect(lx - 2, ly + 1, lx + 2, ly + 3, hex('#b8e8d0')); for (let r = 3; r < 14; r += 3) for (let k = 0; k < 8; k++) luz(lx + Math.cos(k) * r, ly + 3 + Math.abs(Math.sin(k)) * r, hex('#c8f0e0'), 0.07); }
  // el barón sube y sale por el óculo
  const u = tramo(t, ⟨41.95⟩, ⟨43.75⟩), e = u * u * (3 - 2 * u), bx = Math.round(lerp(146, 209, e)), by = Math.round(lerp(176, 6, e) + Math.sin(t * 2.4) * 1.5);
  const g = tramo(t, ⟨42.2⟩, ⟨45.9⟩), yTop = lerp(184, 92, g * g * (3 - 2 * g));
  if (u < 1) { sombra(Math.round(lerp(158, 200, e)), 166, Math.max(2, 10 - e * 8), 0.5 * (1 - e));
    baronG(bx, by, t, { dir: 1, sonrisa: t > ⟨43.4⟩, sorpresa: t < ⟨42.6⟩ }, hex('#b8e8c8'), 0.55);
    tapar(b, 180, 0, 252, 60, (x, y) => (x - 216) ** 2 + (y - 30) ** 2 > 21 * 21 && y < 48); }
  // los dos guardias, que miran arriba; la niebla se los traga
  if (t < ⟨45.6⟩) { R.actor(DR.harkonnenDR, 40, 172, t, { dir: 1, sorpresa: t > ⟨42.3⟩ }); R.actor(DR.harkonnenDR, 262, 172, t, { dir: -1, sorpresa: t > ⟨42.5⟩, dedo: t > ⟨42.6⟩ && t < ⟨43.6⟩ }); }
  nieblaVerde(t, yTop, 0.4 + g * 0.8);
};

// ═══ 10 · LA TORRE DE LA RESIDENCIA DESDE FUERA (fondo local), de noche: las ventanas altas, verdes por dentro; en «dies»
//     el estandarte del halcón baja por el asta y las ventanas se apagan; en «the planet he had just been given» un halcón
//     sale del pretil y vuela hacia las lunas, sobre el desierto ═══
const TORRE = capaB(() => {
  for (let y = 0; y < 140; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(NOCHE6, Math.min(5, 0.4 + y / 140 * 3.6 + (H(x >> 2, y >> 2, 50) - 0.5) * 0.35), x, y));
  // las dunas lejanas a la luz de la luna
  for (let x = 0; x < 320; x++) { const c = 116 + Math.round(5 * Math.sin(x * 0.03 + 2) + 3 * Math.sin(x * 0.09)); for (let y = c; y < 150; y++) R.pset(x, y, rampa(ARNN, 2.6 + (y - c < 1 ? 2 : 0) + (Math.sin(x * 0.04) > 0 ? 0.6 : -0.3) - (y - c) * 0.03 + (Math.sin(x * 0.3 + y) > 0.85 ? -0.6 : 0), x, y)); }
  // los tejados de la ciudad, oscuros, con palmeras y alguna ventana
  for (let k = 0; k < 22; k++) { const bx = Math.round(H(k, 1, 51) * 180) - 10, w = 10 + Math.round(H(k, 2, 51) * 18), top = 124 + Math.round(H(k, 3, 51) * 16);
    for (let y = top; y < 180; y++) for (let x = Math.max(0, bx); x < Math.min(170, bx + w); x++) R.pset(x, y, rampa(PIEDRA, (x > bx + w - 3 ? 1.5 : 0.7) + (y === top ? 1 : 0) + (H(x, y, 52) - 0.5) * 0.4, x, y));
    for (let wy = top + 4; wy < 150; wy += 7) for (let wx = bx + 2; wx < Math.min(168, bx + w - 2); wx += 5) if (wx > 0 && H(wx, wy, k + 3) > 0.55) { const on = H(wx, wy, 57) > 0.6; R.rect(wx, wy, wx + 1, wy + 2, on ? hex('#e8a04a') : hex('#1a1220')); if (on) R.pset(wx, wy, hex('#ffd890')); }
    R.linea(Math.max(0, bx), top, Math.min(169, bx + w - 1), top, PIEDRA[3]); }
  for (const px of [38, 128]) { for (let y = 104; y < 140; y++) R.pset(px + Math.round(Math.sin(y * 0.08) * 2), y, hex('#1a1412')); for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.5; for (let i = 0; i < 14; i++) R.pset(px + Math.round(Math.cos(a) * i), 104 + Math.round(Math.sin(a) * i + i * i * 0.04), hex('#14181a')); } }
  // LA TORRE: sillares a la luz de la luna, tres ventanales arriba, un balcón, ventanitas abajo y el pretil almenado
  for (let y = 40; y < 180; y++) for (let x = 172; x < 264; x++) { const fila = Math.floor((y - 40) / 8), j = (y - 40) % 8 === 0 || ((x + fila * 10) % 20) === 0;
    R.pset(x, y, rampa(PIEDRA, 1.5 + (x > 244 ? -0.5 : x < 182 ? 0.9 : 0.3) + (j ? -0.8 : 0) + (H(x, y, 53) - 0.5) * 0.4, x, y)); }
  for (let mx = 172; mx < 264; mx += 12) R.rect(mx, 34, mx + 6, 40, PIEDRA[2]); R.rect(170, 40, 265, 42, PIEDRA[4]);
  R.rect(166, 108, 270, 112, PIEDRA[5]); R.rect(166, 112, 270, 114, PIEDRA[1]); for (let x = 168; x < 270; x += 5) R.rect(x, 114, x + 1, 120, PIEDRA[2]);
  for (const [wx, wy] of [[186, 128], [214, 128], [242, 128], [186, 152], [242, 152]]) { R.rect(wx - 3, wy - 6, wx + 3, wy + 6, K); R.rect(wx - 2, wy - 5, wx + 2, wy + 5, hex('#1a1220')); }
  R.rect(214, 2, 215, 34, K); R.pset(214, 1, hex('#e8c060')); R.pset(215, 1, hex('#e8c060'));
  // a la derecha de la torre, una cúpula y una torre de viento lejanas
  discoT(296, 140, 22, (x, y) => (y > 140 ? null : rampa(PIEDRA, 1.2 + (x - 296) / 22, x, y))); R.rect(270, 140, 319, 160, PIEDRA[1]); R.rect(276, 100, 282, 140, PIEDRA[1]); R.rect(280, 100, 282, 140, PIEDRA[2]); R.rect(277, 104, 280, 110, K);
  for (const [wx, wy] of [[292, 148], [304, 150], [286, 152]]) { R.rect(wx, wy, wx + 1, wy + 2, hex('#e8a04a')); }
  // el muro del palacio en primer término, con almenas, sillares y un farol
  for (let y = 152; y < 180; y++) for (let x = 0; x < 320; x++) { const fila = Math.floor((y - 152) / 7), j = (y - 152) % 7 === 0 || ((x + fila * 9) % 18) === 0;
    R.pset(x, y, rampa(PIEDRA, 1.1 + (j ? -0.8 : 0) + (H(x, y, 56) - 0.5) * 0.5 + 0.9 * Math.exp(-(((x - 120) / 40) ** 2 + ((y - 156) / 20) ** 2)), x, y)); }
  for (let mx = 2; mx < 320; mx += 20) for (let y = 144; y < 152; y++) for (let x = mx; x < mx + 11; x++) R.pset(x, y, rampa(PIEDRA, 1.6 + (y === 144 ? 1 : 0) + (x > mx + 8 ? -0.5 : 0) + 0.9 * Math.exp(-(((x - 120) / 40) ** 2)), x, y));
  // las naves negras posadas a la izquierda, sobre los tejados
  // (se pintan vivas)
});
const VENT = [[180, 196], [208, 224], [236, 252]];
const p10 = (t) => {
  TORRE();
  cieloEstrellas(t, 80, 110, 55);
  luna(84, 58, 16); luna(54, 32, 5, hx(['#8a5a4a', '#b07a5a', '#d4a07a', '#f0c8a0']));
  for (const [y, v, w, ph] of [[46, 3, 60, 0], [78, 5, 44, 120], [96, 8, 54, 260]]) { const cx = ((t * v + ph) % 420) - 50; nubeT(cx, y, w, NUBN); }
  // los ventanales: verde que late hasta «dies» y se apaga
  const vg = 1 - tramo(t, ⟨47.6⟩, ⟨49.4⟩);
  for (const [x0, x1] of VENT) for (let y = 70; y < 106; y++) for (let x = x0; x <= x1; x++) { const cx = (x0 + x1) / 2, top = 70 + Math.max(0, 8 - Math.sqrt(Math.max(0, 64 - (x - cx) ** 2))); if (y < top) continue;
    const borde = x === x0 || x === x1 || y === Math.ceil(top); if (borde) { R.pset(x, y, K); continue; }
    const n = Math.sin(x * 0.3 + y * 0.2 + t * 2) + Math.sin(y * 0.15 - t * 1.4); R.pset(x, y, vg > 0.05 ? rampa(VG, Math.max(0, Math.min(4, 1 + vg * 2.2 + n * 0.5)), x, y) : hex('#120e18'));
    if (x === Math.round(cx)) R.pset(x, y, K); }
  if (vg > 0) for (const [x0, x1] of VENT) for (let r = 2; r < 14; r += 3) for (let x = x0 - r; x <= x1 + r; x += 2) luz(x, 106 + r * 0.5, hex('#8af06a'), 0.08 * vg);
  // el estandarte del halcón, que baja por el asta
  const baja = tramo(t, ⟨47.2⟩, ⟨49.6⟩), by = Math.round(4 + baja * 14);
  estandarteAt(214, by, 14, 16 - Math.round(baja * 4), t * (1 - baja * 0.7));
  // las naves negras de los Harkonnen sobre los tejados, con sus luces
  naveHk(70, 104, 0.9, t, 1); naveHk(126, 92, 0.6, t + 0.5, -1);
  // una patrulla de soldados negros diminutos por el adarve de abajo
  { const f = Math.sin(t * 13) * 0.5; R.rect(119, 140, 121, 152, K); R.disco(120, 137, 2, hex('#ff9a2a')); R.pset(120, 135 - Math.round(f), hex('#ffe08a')); for (let r = 3; r < 16; r += 3) for (let k = 0; k < 10; k++) luz(120 + Math.cos(k * 0.63) * r * 1.3, 138 + Math.sin(k * 0.63) * r, hex('#ffb060'), 0.06); }
  for (let k = 0; k < 3; k++) { const x = Math.round(((t - P10) * 16 + k * 9) % 360 - 30); R.recorte([0, 0, 319, 151]); peon(x, 152, t, hex('#1a1620')); R.pset(x + 1, 142, hex('#ff3a2a')); R.recorte(null); }
  // el halcón que sale del pretil y vuela hacia las lunas
  const hv = tramo(t, ⟨50.25⟩, ⟨52.9⟩);
  if (hv <= 0) { R.rect(240, 30, 243, 34, hex('#2a1a14')); R.pset(244, 31, hex('#e8c060')); R.pset(239, 35, hex('#2a1a14')); }
  else halconV(lerp(242, 96, hv), lerp(30, 66, hv) - Math.sin(hv * 3.1) * 16, t, hv < 0.5 ? 2 : 1);
};

// ═══ 11 · EL DESIERTO PROFUNDO DE NOCHE (fondo local, otro encuadre: horizonte bajo y, a lo lejos a la derecha, Arrakeen que
//     arde bajo la Muralla Escudo, con columnas de humo, fogonazos y las naves negras dando vueltas): el ornitóptero baja
//     y se posa en la cresta de delante; en «sent into the deep desert» bajan Paul y Jessica, atados, empujados por un
//     soldado; en «to die there» la nave despega y vuelve hacia la ciudad; en «But they escape» se sueltan las cuerdas y
//     echan a correr por la cresta, hacia la izquierda, lejos de la ciudad ═══
const cresta11 = (x) => 150 + Math.round(2 * Math.sin(x * 0.025) + Math.sin(x * 0.07 + 1));
const DESIERTO11 = capaB(() => {
  // el cielo de noche tramado, con el resplandor del incendio que tiñe el horizonte de la derecha
  for (let y = 0; y < 112; y++) for (let x = 0; x < 320; x++) { const fu = Math.max(0, 1 - (((x - 246) / 90) ** 2 + ((y - 104) / 46) ** 2));
    R.pset(x, y, rampa(NOCHE6, Math.min(5, 0.2 + y / 104 * 3.4 + (H(x >> 2, y >> 2, 110) - 0.5) * 0.35), x, y)); if (fu > 0 && dz(x, y, fu)) luz(x, y, hex('#b8482a'), 0.18 + fu * 0.3); }
  // la Muralla Escudo lejana en dos términos, con el filo a la luz de la luna (izquierda) y al fuego (derecha)
  for (let x = 0; x < 320; x++) { const m1 = 86 + Math.round(7 * Math.sin(x * 0.019 + 2) + 4 * Math.sin(x * 0.061) + 2 * Math.sin(x * 0.17)), fuego = Math.max(0, 1 - Math.abs(x - 246) / 80);
    for (let y = m1; y < 112; y++) R.pset(x, y, rampa(hx(['#120f22', '#1c1830', '#2a2440', '#3e3456', '#5a4a6e']), 1.2 + (y - m1 < 1 ? 2.2 : 0) - (y - m1) * 0.03 + (Math.sin(x * 0.29 + y * 0.8) > 0.84 ? 0.7 : 0) + (H(x, y, 112) - 0.5) * 0.5, x, y));
    if (fuego > 0) { luz(x, m1, hex('#e8783a'), 0.55 * fuego); luz(x, m1 + 1, hex('#b8482a'), 0.35 * fuego); }
    const m2 = 98 + Math.round(4 * Math.sin(x * 0.037 + 4) + 2 * Math.sin(x * 0.11));
    for (let y = m2; y < 112; y++) R.pset(x, y, rampa(hx(['#0e0c1a', '#181428', '#241e36', '#342a48']), 1 + (y - m2 < 1 ? 1.6 : 0) + (H(x, y, 113) - 0.5) * 0.5, x, y)); }
  // ARRAKEEN a lo lejos, a los pies de la muralla: siluetas de casas, la cúpula del palacio y dos torres, ventanas y fuegos
  for (let k = 0; k < 26; k++) { const bx = 200 + Math.round(H(k, 1, 114) * 92), w = 3 + Math.round(H(k, 2, 114) * 6), top = 100 + Math.round(H(k, 3, 114) * 7);
    for (let y = top; y < 110; y++) for (let x = bx; x < bx + w && x < 320; x++) R.pset(x, y, rampa(hx(['#0c0a12', '#1a1220', '#2e1c24', '#5a2e22']), 1 + (y === top ? 1.6 : 0) + (x === bx ? 0.6 : 0), x, y));
    if (H(k, 4, 114) > 0.4) R.pset(bx + 1, top + 2, H(k, 5, 114) > 0.5 ? hex('#ffd27a') : hex('#e8803a')); }
  discoT(246, 100, 8, (x, y) => (y > 99 ? null : rampa(hx(['#1a1220', '#2e1c24', '#5a2e22', '#8a4a2a']), 1.2 + (246 - x) / 8 * 0.6 + (y < 96 ? 0.8 : 0), x, y)));
  for (const [tx, top] of [[230, 88], [262, 90]]) { R.rect(tx, top, tx + 3, 110, hex('#140e1a')); R.rect(tx + 3, top, tx + 3, 110, hex('#3a2228')); R.pset(tx + 1, top - 1, hex('#140e1a')); R.pset(tx + 1, top + 4, hex('#ffd27a')); }
  // cuatro términos de dunas a la luz de la luna (por la izquierda), cada vez más claras y con más detalle
  for (const [y0, amp, f, fi, base] of [[112, 3, 0.05, 1, 1.4], [120, 5, 0.034, 2.4, 1.9], [130, 6, 0.027, 0.6, 2.4], [140, 7, 0.021, 3.6, 2.8]]) for (let x = 0; x < 320; x++) {
    const c = Math.round(y0 - amp * (0.5 + 0.5 * Math.sin(x * f + fi))), sl = Math.sin((x + 1) * f + fi) - Math.sin(x * f + fi), fuego = Math.max(0, 1 - Math.abs(x - 250) / 110) * (y0 < 125 ? 1 : 0.5);
    for (let y = c; y < 156; y++) { R.pset(x, y, rampa(ARNN, base + (y - c < 1 ? 2.2 : 0) - sl * 26 - (y - c) * 0.035 + (Math.sin(x * 0.31 + y * 0.9) > 0.86 ? -0.6 : 0) + (H(x, y, 115) - 0.5) * 0.35, x, y)); if (fuego > 0 && y - c < 2) luz(x, y, hex('#e8884a'), 0.3 * fuego); } }
  // un afloramiento de basalto en el llano de la izquierda, con su sombra larga hacia la derecha
  { const P = [[18, 134], [24, 118], [32, 112], [44, 110], [54, 116], [60, 126], [66, 134]];
    for (let x = 66; x < 120; x++) for (let y = 132; y < 136; y++) if (y >= 134 - (x - 66) * 0.02) luz(x, y, K, 0.35 * (1 - (x - 66) / 54));
    R.poligono(P, (x, y) => rampa(BAS, 1.6 + (x < 34 ? 1.6 : x < 46 ? 0.8 : 0) - (y - 110) * 0.02 + (Math.sin(x * 0.7 + y * 0.3) > 0.8 ? -0.7 : 0) + (H(x, y, 116) - 0.5) * 0.6, x, y));
    R.linea(24, 118, 32, 112, BAS[5]); R.linea(32, 112, 44, 110, BAS[5]); R.linea(38, 114, 40, 130, BAS[0]); R.linea(50, 117, 48, 132, BAS[0]); }
  // la cresta de delante (suelo 150): ladera iluminada con rizaduras, sombra que crece hacia abajo, piedras y matas secas
  for (let x = 0; x < 320; x++) { const c = cresta11(x); for (let y = c; y < 180; y++) { const dd = y - c, riz = Math.sin(x * 0.14 + dd * 0.75 + Math.sin(x * 0.045 + dd * 0.02) * 3);
    R.pset(x, y, rampa(ARNN, 4.1 + (dd < 1 ? 1.2 : 0) - dd * 0.055 + (riz > 0.72 ? -1 : riz > 0.5 ? -0.4 : riz < -0.86 ? 0.5 : 0) + (x > 250 ? -(x - 250) * 0.01 : 0) + (H(x, y, 117) - 0.5) * 0.4, x, y)); } }
  for (let k = 0; k < 70; k++) { const x = Math.round(H(k, 1, 120) * 318), y = cresta11(x) + 4 + Math.round(H(k, 2, 120) * 24); R.pset(x, y, ARNN[1]); if (H(k, 3, 120) > 0.5) R.pset(x + 1, y, ARNN[5]); }
  for (let k = 0; k < 7; k++) { const x0 = Math.round(H(k, 4, 120) * 300), y0 = cresta11(x0) + 8 + Math.round(H(k, 5, 120) * 18); for (let i = 0; i < 26; i++) if (dz(x0 + i, y0, 0.55)) luz(x0 + i, y0 + Math.round(Math.sin(i * 0.2) * 1.5), ARNN[1], 0.45); }
  for (const [x, y, r] of [[34, 166, 4], [300, 170, 5], [118, 172, 2], [262, 160, 2], [72, 158, 2]]) { R.disco(x + 2, y + 1, r, ARNN[0]); R.disco(x, y, r, BAS[3]); R.disco(x - 1, y - 1, Math.max(1, r - 2), BAS[4]); R.pset(x - r + 1, y - 1, BAS[5]); }
  for (const [bx, by] of [[52, 154], [286, 157]]) for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.3; R.linea(bx, by, Math.round(bx + Math.cos(a) * (6 + k % 3)), Math.round(by + Math.sin(a) * (6 + k % 3)), k % 2 ? hex('#4a4a6a') : hex('#7a7aa0')); }
  // las huellas de un animal que cruzan la cresta
  for (let k = 0; k < 10; k++) { const x = 8 + k * 9, y = cresta11(x) + 8 + (k % 2) * 2; R.pset(x, y, ARNN[1]); R.pset(x + 1, y, ARNN[2]); }
});
const p11 = (t) => {
  DESIERTO11();
  cieloEstrellas(t, 70, 84, 111);
  luna(86, 46, 14); luna(150, 28, 4, hx(['#8a5a4a', '#b07a5a', '#d4a07a', '#f0c8a0']));
  // velos de nube de noche a tres velocidades; los de la derecha, con el vientre teñido por el fuego
  for (const [y, v, w, ph] of [[34, 2, 46, 30], [56, 4, 58, 190], [74, 7, 40, 330]]) for (let k = 0; k < 2; k++) { const cx = ((t * v + ph + k * 210) % 440) - 60; if (cx > 250 && y < 52) continue; nubeT(cx, y, w, NUBN);
    if (cx > 180) for (let i = -w / 2; i < w / 2; i += 2) luz(cx + i, y + 1, hex('#c8603a'), 0.35); }
  // el incendio: columnas de humo que suben y se inclinan con el viento, resplandor que late y fogonazos
  const lat = 0.7 + 0.3 * Math.sin(t * 5) * Math.sin(t * 3.1);
  for (let x = 206; x < 292; x += 1) for (let y = 96; y < 110; y++) { const d = Math.abs(x - 246) / 46; if (d < 1 && dz(x, y, (1 - d) * 0.6 * lat)) luz(x, y, hex('#ff9a3a'), 0.35); }
  for (const [cx, ph] of [[222, 0], [240, 0.3], [252, 0.55], [268, 0.8]]) for (let k = 0; k < 9; k++) { const v = (t * 0.16 + ph + k / 9) % 1, x = cx - v * 34 - v * v * 20, y = 102 - v * 62, r = 2 + v * 7;
    if (y < 46 && x > 270) continue; enDisco(x, y, r, (px, py) => { if (dz(px, py, 0.95 * (1 - v * 0.7))) luz(px, py, v < 0.12 ? hex('#ff9a4a') : py > y + r * 0.3 ? hex('#b8604a') : py < y - r * 0.4 ? hex('#8a7a9a') : hex('#6a5070'), 0.7 - v * 0.3); }); }
  for (let k = 0; k < 7; k++) { const x = 214 + Math.round(H(k, 1, 118) * 66), y = 104 + Math.round(H(k, 2, 118) * 5), f = Math.sin(t * (9 + k) + k * 2); R.pset(x, y, f > 0 ? hex('#ffe08a') : hex('#ff7a2a')); R.pset(x, y - 1 - (f > 0.5 ? 1 : 0), hex('#ff5a1a')); }
  { const fz = (t * 0.7) % 1, fx = 216 + Math.round(H(Math.floor(t * 0.7), 3, 119) * 60); if (fz < 0.18) for (let r = 1; r < 9; r++) for (let a = 0; a < 6.28; a += 0.7) luz(fx + Math.cos(a) * r, 100 + Math.sin(a) * r * 0.7, hex('#fff0b0'), 0.5 * (1 - r / 9) * (1 - fz / 0.18)); }
  naveHk(lerp(186, 300, (t * 0.05) % 1), 80 + Math.sin(t) * 2, 0.4, t, 1); naveHk(lerp(286, 196, (t * 0.04 + 0.5) % 1), 88, 0.32, t + 1, -1);
  // el ornitóptero
  const llega = tramo(t, P11, ⟨54.45⟩), e = 1 - (1 - llega) ** 2, sube = tramo(t, ⟨56.0⟩, ⟨57.9⟩), s2 = sube * sube;
  const ox = sube > 0 ? lerp(206, 344, s2) : lerp(334, 206, e), oy = sube > 0 ? lerp(145, 60, Math.min(1, sube * 1.4)) : lerp(64, 145, e);
  const posada = llega >= 1 && sube <= 0;
  if (oy > 120) for (let k = 0; k < 16; k++) { const a = H(k, 1, 60) * 6.28 + t * 3, r = 6 + ((t * 20 + k * 3) % 16); luz(ox + Math.cos(a) * r * 1.8, 150 + Math.sin(a) * 2 - (r > 10 ? 1 : 0), hex('#a8a0c8'), posada ? 0.25 : 0.6); }
  orni(ox, oy, t, sube > 0 ? 1 : -1, { quieto: posada, puerta: posada && t < ⟨55.8⟩ });
  // el soldado que los empuja desde la puerta
  if (t > ⟨54.55⟩ && t < ⟨55.75⟩) R.actor(DR.harkonnenDR, 210, 150, t, { dir: -1, dedo: t > ⟨54.9⟩ && t < ⟨55.5⟩, enfado: true });
  // Paul y Jessica: bajan, miran cómo se va la nave, se sueltan y corren hacia la derecha
  const suelta = t > ⟨57.05⟩, cae = tramo(t, ⟨57.05⟩, ⟨57.5⟩);
  const pj = [[PA.paulNino, [[⟨54.6⟩, 200, 150], [⟨55.4⟩, 154, 150], [⟨57.45⟩, 154, 150], [P12, 74, 150]]], [PA.jessica, [[⟨54.85⟩, 202, 150], [⟨55.6⟩, 172, 150], [⟨57.35⟩, 172, 150], [P12, 98, 150]]]];
  pj.forEach(([def, kf], k) => { const q = ruta(t, kf); if (!q) return; const mira = !q.mv && t > ⟨55.6⟩ && t < ⟨56.9⟩ ? 1 : !q.mv && suelta ? (k ? -1 : 1) : q.d;
    const r = R.actor(def, q.x, cresta11(q.x), t, { dir: q.mv ? q.d : mira, anda: q.mv, sostiene: suelta ? undefined : true, sorpresa: t > ⟨56.1⟩ && t < ⟨56.9⟩, triste: !suelta && t > ⟨55.6⟩ && t < ⟨56.0⟩, dedo: k === 1 && suelta && t < ⟨57.35⟩, sonrisa: k === 0 && suelta && q.mv });
    if (!suelta) cuerda(r.mano[0], r.mano[1] + 1); else if (cae < 1) { const x = q.x + 7 + k * 2, y = Math.round(lerp(140, 150, cae)); R.linea(x - 2, y, x + 2, y + 1, hex('#b89a5a')); R.pset(x + 3, y + 2, hex('#6a5430')); } });
  // arena que vuela de la cresta de delante
  for (let k = 0; k < 22; k++) { const v = (t * 0.8 + k / 22) % 1, x = (k * 47 % 320) + v * 40; luz(x, cresta11(x) + 2 - v * 6 + (k % 3), hex('#a8a4cc'), 0.5 * (1 - v)); }
};

// ═══ 12 · LA ESTACIÓN EN LA ROCA (interior estacion general), por la mañana: Jessica le enseña a Paul el mapa; en
//     «soldiers find them» salta la alarma y golpean la puerta; en «Duncan Idaho» Duncan les señala la salida, y en
//     «swordmaster» desenvaina y se vuelve hacia la puerta mientras ellos corren a la boca; Paul mira atrás ═══
const p12 = (t) => {
  const alarma = tramo(t, ⟨59.95⟩, ⟨60.3⟩), golpes = (tt) => (tt > ⟨60.45⟩ ? (Math.sin(tt * 7) > 0.2 ? 1 : 0.25) : 0);
  const o = { encuadre: 'estacion', alarma, golpes };
  T.interior(R, t, o);
  const sorp = t > ⟨60.12⟩ && t < ⟨61.0⟩;
  const j = ruta(t, [[⟨62.0⟩, 160, 150], [⟨63.7⟩, -30, 150]], false);
  R.actor(PA.jessica, j.x, 150, t, { dir: j.mv ? -1 : t > ⟨60.12⟩ ? 1 : -1, anda: j.mv, sorpresa: sorp, dedo: t < ⟨59.6⟩, habla: t > P12 + 0.2 && t < ⟨59.4⟩ && Math.sin(t * 8) > 0 });
  const p = ruta(t, [[⟨62.2⟩, 140, 150], [⟨62.65⟩, 104, 150], [⟨63.05⟩, 104, 150], [⟨63.8⟩, -24, 150]], false);
  R.actor(PA.paulNino, p.x, 150, t, { dir: p.mv ? -1 : t > ⟨60.12⟩ ? 1 : 1, anda: p.mv, sorpresa: sorp, triste: t > ⟨62.65⟩ && t < ⟨63.05⟩ });
  const arma = t > ⟨62.25⟩, dd = t > ⟨61.36⟩ && t < ⟨62.25⟩ ? -1 : t > ⟨60.12⟩ ? 1 : -1;
  const rd = R.actor(PA.duncan, 214, 150, t, { dir: dd, sorpresa: sorp, dedo: t > ⟨61.36⟩ && t < ⟨62.2⟩, habla: t > ⟨61.4⟩ && t < ⟨62.1⟩ && Math.sin(t * 9) > 0, enfado: arma, sostiene: arma ? [232, 128] : undefined });
  if (arma) espada(rd.mano[0], rd.mano[1], 0.5 * (1 - tramo(t, ⟨62.25⟩, ⟨62.6⟩)) + 0.25, tramo(t, ⟨62.3⟩, ⟨62.5⟩) * (1 - tramo(t, ⟨62.6⟩, ⟨62.9⟩)));
  else { R.linea(rd.cabeza[0] + (dd > 0 ? -6 : 6), 140, rd.cabeza[0] + (dd > 0 ? -2 : 2), 150, hex('#c8d0dc')); R.pset(rd.cabeza[0] + (dd > 0 ? -6 : 6), 139, hex('#c8a040')); }
  T.interiorDelante(R, t, o);
};

// ═══ 13 · LA PUERTA DE CERCA (interior estacion puerta): Duncan, espada en mano, ante la puerta que golpean; Paul vuelve
//     corriendo y en «older brother» Duncan se vuelve, le pone la mano en el hombro y le sonríe; en «gives his life» la
//     puerta retumba, Duncan se vuelve a ella y Jessica se lleva a Paul («so they can get away»); el cerrojo gira ═══
const p13 = (t) => {
  const golpes = (tt) => (tt > ⟨66.45⟩ ? 1 : Math.sin(tt * 5) > 0.6 ? 0.5 : 0.1);
  const o = { encuadre: 'estacion', camara: 'puerta', alarma: 0.3, golpes };
  T.interior(R, t, o);
  const p = ruta(t, [[P13 + 0.05, -20, 172], [⟨64.55⟩, 118, 172], [⟨67.3⟩, 118, 172], [⟨67.6⟩, 108, 172], [⟨67.9⟩, 108, 172], [⟨68.8⟩, -26, 172]]);
  const hombro = t > ⟨64.85⟩ && t < ⟨66.3⟩, vuelta = t > ⟨64.45⟩ && t < ⟨66.5⟩;
  const rd = R.actor(PA.duncan, 150, 172, t, { dir: vuelta ? -1 : 1, sonrisa: hombro, enfado: !vuelta, sostiene: hombro ? [130, 158] : [168, 150] });
  if (!hombro) espada(rd.mano[0], rd.mano[1], vuelta ? -0.4 : 0.35, t > ⟨66.5⟩ && t < ⟨66.9⟩ ? 1 : 0);
  if (p) R.actor(PA.paulNino, p.x, 172, t, { dir: p.mv ? p.d : t > ⟨67.55⟩ && t < ⟨67.95⟩ ? 1 : 1, anda: p.mv, triste: t > ⟨65.4⟩, sonrisa: t > ⟨64.9⟩ && t < ⟨65.4⟩ });
  const j = ruta(t, [[⟨66.25⟩, -22, 172], [⟨66.95⟩, 96, 172], [⟨67.25⟩, 96, 172], [⟨68.75⟩, -30, 172]]);
  if (j) R.actor(PA.jessica, j.x, 172, t, { dir: j.mv ? j.d : 1, anda: j.mv, dedo: t > ⟨66.95⟩ && t < ⟨67.3⟩, habla: t > ⟨66.95⟩ && t < ⟨67.25⟩ });
  T.interiorDelante(R, t, o);
};

// ═══ 14 · LA ARENA DE CERCA (fondo local, inserto): las huellas de los dos, un jirón de capa Atreides medio enterrado y
//     el anillo del halcón; la luz pasa de la noche al día («one night and one day») y la sombra del palo gira; en «heir»
//     la mano de Paul coge el anillo; en «lost everything» el viento entierra la capa ═══
const ARENA14 = capaB(() => {
  for (let y = 0; y < 40; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(hx(['#c86a3a', '#e08a4a', '#eeaa66', '#f6c88a', '#fbe2b4']), 3.6 - y / 40 * 2.2 + (H(x >> 2, y >> 2, 70) - 0.5) * 0.3, x, y));
  for (let x = 0; x < 320; x++) { const c = 36 + Math.round(4 * Math.sin(x * 0.02 + 1) + 2 * Math.sin(x * 0.07)); for (let y = c; y < 180; y++) { const dd = y - c, riz = Math.sin(x * 0.09 + dd * 0.42 + Math.sin(x * 0.025 + dd * 0.01) * 4);
    R.pset(x, y, rampa(ARN, 3.6 - dd * 0.008 + (riz > 0.7 ? -1.4 : riz > 0.45 ? -0.6 : riz < -0.85 ? 0.7 : 0) + (dd < 2 ? 1 : 0) + (H(x, y, 71) - 0.5) * 0.45, x, y)); } }
  // dos rastros de huellas que suben en diagonal
  for (let k = 0; k < 9; k++) for (const [ox, oy, g] of [[0, 0, 0], [22, 8, 1]]) { const x = 40 + k * 26 + ox + (k % 2) * 5, y = 172 - k * 13 + oy; if (y < 44) continue;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -3; dx <= 3; dx++) if (dx * dx / 9 + dy * dy / 4 <= 1) R.pset(x + dx, y + dy, dy < 0 ? ARN[1] : ARN[2]); R.pset(x - 3, y + 2, ARN[4]); }
  // piedras, matas secas y ramitas
  for (const [x, y, r] of [[150, 64, 3], [292, 120, 4], [20, 108, 3], [200, 168, 2], [120, 150, 2]]) { R.disco(x + 1, y + 1, r, ARN[0]); R.disco(x, y, r, hex('#7a5a40')); R.pset(x - 1, y - 1, hex('#b08a68')); }
  for (const [x, y] of [[268, 76], [24, 160], [180, 52]]) for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.3; R.linea(x, y, Math.round(x + Math.cos(a) * (6 + k % 3)), Math.round(y + Math.sin(a) * (6 + k % 3)), k % 2 ? hex('#7a6a3a') : hex('#a8945a')); }
  // la cantimplora de cuero medio enterrada, con su tapón
  R.poligono([[178, 112], [204, 106], [212, 118], [190, 126]], hex('#3a2416')); R.poligono([[179, 112], [203, 107], [210, 117], [190, 124]], (x, y) => rampa(hx(['#4a2e1a', '#7a4a2a', '#a8703e']), 1.4 + (y < 114 ? 0.8 : 0), x, y)); R.rect(204, 104, 208, 108, hex('#c8a040')); R.linea(182, 116, 206, 112, hex('#c8a060'));
  for (let x = 176; x < 214; x++) for (let y = 118; y < 128; y++) if (dz(x, y, 0.5) && y > 120 - (x - 176) * 0.1) R.pset(x, y, ARN[3]);
  // el palo de un estandarte roto, clavado, con su jirón verde
  R.rect(62, 58, 64, 100, K); R.linea(63, 58, 63, 100, hex('#a8844a')); R.poligono([[64, 60], [80, 63], [76, 68], [82, 74], [64, 72]], hex('#2e6a4a')); R.linea(64, 72, 82, 74, hex('#1e4a34'));
  // el jirón de la capa verde, con el halcón bordado
  R.poligono([[22, 128], [70, 118], [108, 126], [118, 142], [92, 152], [40, 150], [18, 140]], (x, y) => rampa(hx(['#163a28', '#1e4a34', '#2e6a4a', '#3e8a5e']), 2 + Math.sin(x * 0.2 + y * 0.1) * 0.9, x, y));
  R.linea(18, 140, 40, 150, hex('#c8a040')); R.linea(40, 150, 92, 152, hex('#c8a040'));
  { const cx = 66, cy = 134, O = hex('#e8c060'); for (let i = -5; i <= 5; i++) R.pset(cx + i, cy - Math.abs(i) * 0.6 | 0, O); R.rect(cx - 1, cy - 1, cx + 1, cy + 4, O); R.pset(cx, cy - 2, O); R.pset(cx - 2, cy + 5, O); R.pset(cx + 2, cy + 5, O); }
});
const anillo = (x, y, t, sube = 0, s = 1.6) => { x = Math.round(x); y = Math.round(y);
  for (let r = 2; r < 13; r += 2) for (let a = 0; a < 6.28; a += 0.4) luz(x + Math.cos(a) * r * 1.6, y - 2 + Math.sin(a) * r * 0.9, hex('#fff0b0'), 0.1);
  for (let a = 0; a < 6.28; a += 0.06) for (const w of [0, 1]) { const px = Math.round(x + Math.cos(a) * (6 - w) * s), py = Math.round(y + Math.sin(a) * (3 - w * 0.5) * s); R.pset(px, py, Math.sin(a) < -0.3 ? hex('#fff0a0') : Math.cos(a) > 0.5 ? hex('#8a6420') : hex('#d8a040')); R.pset(px, py + 1, hex('#6a4a18')); }
  R.rect(x - 4, y - 9, x + 4, y - 3, K); R.rect(x - 3, y - 8, x + 3, y - 4, hex('#2e8a5a')); R.rect(x - 3, y - 8, x - 1, y - 7, hex('#9af0c0')); R.pset(x + 2, y - 4, hex('#1a5a3a')); R.rect(x - 4, y - 3, x + 4, y - 2, hex('#c8963a'));
  if (Math.sin(t * 5) > 0.2 || sube > 0) { const gx = x + 6, gy = y - 10; for (let r = 1; r < 5; r++) { R.pset(gx + r, gy, hex('#ffffff')); R.pset(gx - r, gy, hex('#ffffff')); R.pset(gx, gy + r, hex('#ffffff')); R.pset(gx, gy - r, hex('#ffffff')); } } };
const p14 = (t) => {
  ARENA14();
  // la sombra del palo gira con el sol (la noche y el día pasan deprisa)
  const dia = tramo(t, P14 + 0.6, ⟨72.2⟩), ang = lerp(-1.1, 1.3, dia), lar = 34 + Math.abs(Math.sin(ang)) * 30;
  for (let i = 0; i < lar; i++) { const x = 63 + Math.sin(ang) * i, y = 100 + Math.cos(ang) * i * 0.35 + i * 0.1; luz(x, y, ARN[0], 0.45); luz(x + 1, y, ARN[0], 0.35); }
  // el anillo y la mano que lo coge
  const ent = tramo(t, ⟨71.45⟩, ⟨72.3⟩) * (1 - tramo(t, ⟨73.55⟩, ⟨74.05⟩) * 0.5), coge = t > ⟨72.36⟩, sube = tramo(t, ⟨72.45⟩, ⟨72.95⟩);
  const wx = lerp(280, 258, ent), wy = lerp(196, 152, ent) - sube * 12;
  for (const [y, v, w, ph] of [[26, 3, 34, 0], [32, 5, 26, 160]]) { const cx = ((t * v + ph) % 300) - 40; if (cx < 230) nubeT(cx, y, w, hx(['#d88a6a', '#f0b08a', '#fbd8b8'])); }
  ave(lerp(60, 230, ((t - P14) * 0.15) % 1), 28 + Math.sin(t * 2) * 2, t, hex('#6a3a2a'));
  if (!coge) anillo(244, 150, t); 
  if (ent > 0) T.brazo(R, 286, 200, wx, wy, '#2e6a4a', -1, { codo: [lerp(286, 280, ent), lerp(200, 184, ent)] });
  if (coge) anillo(wx - 8, wy - 2, t, sube);
  // el viento que entierra la capa
  const tapa = tramo(t, ⟨72.6⟩, ⟨73.8⟩);
  if (tapa > 0) for (let y = 116; y < 156; y++) for (let x = 16; x < 122; x++) { if (((x - 68) / 54) ** 2 + ((y - 136) / 20) ** 2 >= 1 || !dz(x, y, Math.min(1, tapa * 1.7 - (x - 16) / 106 * 0.7))) continue; const riz = Math.sin(x * 0.09 + (y - 40) * 0.42 + Math.sin(x * 0.025) * 4); R.pset(x, y, rampa(ARN, 3.5 + (riz > 0.7 ? -1.2 : riz < -0.85 ? 0.6 : 0), x, y)); }
  for (let k = 0; k < 40; k++) { const v = (t * 0.9 + k / 40) % 1, x = (k * 37 % 330) - 10 + v * 60, y = 44 + (k * 29 % 130); luz(x, y, ARN[5], 0.6 * (1 - v) * (0.4 + tapa)); }
  // un escarabajo que cruza
  { const bx = Math.round(lerp(150, 214, tramo(t, P14, P15))), by = Math.round(96 + Math.sin(t) * 2); R.rect(bx, by, bx + 3, by + 2, K); R.pset(bx + 1, by, hex('#4a3a5a')); R.pset(bx + 4, by + 1, K); if (Math.floor(t * 10) % 2) { R.pset(bx, by + 3, K); R.pset(bx + 3, by + 3, K); } }
  // la luz: noche azul, amanecer rosado, día y la tarde naranja
  const noche = 1 - tramo(t, ⟨70.25⟩, ⟨70.95⟩), alba = tramo(t, ⟨70.2⟩, ⟨70.7⟩) * (1 - tramo(t, ⟨71.0⟩, ⟨71.5⟩)), tarde = tramo(t, ⟨73.0⟩, ⟨74.0⟩);
  if (noche > 0 || alba > 0 || tarde > 0) { const B = R.buf, cn = hex('#1a2266'), ca = hex('#e86a8a'), ct = hex('#e8602a');
    for (let i = 0; i < B.length; i++) { let c = B[i]; if (noche > 0) c = mez(c, cn, 0.62 * noche); if (alba > 0) c = mez(c, ca, 0.22 * alba); if (tarde > 0) c = mez(c, ct, 0.16 * tarde); B[i] = c; } }
};

// ═══ 15 · AL AMANECER, JUNTO A LA PEÑA (fondo local, otro encuadre: el cielo grande del alba, el sol que asoma por la
//     izquierda, mesetas violetas, el mar de dunas con sombras largas y una peña alta de estratos a la derecha; abajo,
//     la destiltienda donde han pasado la noche): Paul sale de la tienda y se para a mirar el cielo; en «his father»,
//     «his house» y «his army» se dibujan en el cielo, como polvo de luz, el halcón, el castillo y los estandartes, y se
//     los lleva el viento; Jessica sale de la tienda, llega a su lado y en «his mother» le pone la mano en el hombro;
//     Paul la mira; en «sand» una ráfaga levanta la arena de la peña y del suelo ═══
const fantasma = (pts, a, c = hex('#fff0c8')) => { if (a <= 0) return; for (const [x, y] of pts) if (dz(x, y, a)) luz(x, y, c, 0.75); };
const formaHalcon = (cx, cy, dx) => { const p = []; for (let i = -18; i <= 18; i++) { const ab = Math.abs(i) / 18, y = Math.round(cy - ab * 8 + ab * ab * 6); for (let k = 0; k < (Math.abs(i) < 12 ? 3 : 2); k++) p.push([cx + i + dx, y + k]); } for (let y = 0; y < 12; y++) for (let x = -2; x <= 2; x++) p.push([cx + x + dx, cy + y - 2]); for (let x = -4; x <= 4; x++) p.push([cx + x + dx, cy + 10 + Math.abs(x) % 2]); return p; };
const formaCastillo = (cx, cy, dx) => { const p = []; for (const [x0, w, hgt] of [[-22, 8, 26], [-12, 24, 16], [14, 8, 30]]) for (let y = 0; y < hgt; y++) for (let x = 0; x < w; x++) if (y > 2 || x % 3 !== 1) p.push([cx + x0 + x + dx, cy - y]); return p; };
const formaEjercito = (cx, cy, dx) => { const p = []; for (let k = 0; k < 6; k++) { const x0 = cx - 30 + k * 12 + dx; for (let y = 0; y < 22; y++) p.push([x0, cy - y]); for (let y = 0; y < 8; y++) for (let x = 1; x < 7; x++) p.push([x0 + x, cy - 22 + y]); } return p; };
const ALBA = hx(['#2a1e4a', '#46286a', '#6e3a78', '#a4507e', '#d8707e', '#f0987e', '#f8c08a', '#fce0aa']);
const DUNA15 = hx(['#3a2236', '#5e3442', '#8a4a4e', '#b8665a', '#dc8c6a', '#f0b282', '#fcd8a8']);
const suelo15 = (x) => 160 + Math.round(1.5 * Math.sin(x * 0.03) + Math.sin(x * 0.09 + 2));
const peña15 = (y) => { if (y < 58) return null; const top = y < 62 ? 1 - (62 - y) / 5 : 1;
  const cap = y < 80 ? 1 : y < 104 ? 1 - (y - 80) / 24 * 0.32 : y < 130 ? 0.68 + (y - 104) / 26 * 0.18 : 0.86 + (y - 130) / 50 * 0.3;
  const cx = 262 + Math.sin(y * 0.05) * 2, hw = 32 * cap * top; return [Math.round(cx - hw + Math.sin(y * 0.4) * 1.2), Math.round(cx + hw + Math.sin(y * 0.33 + 1) * 1.2)]; };
const ALBA15 = capaB(() => {
  // el cielo del alba, tramado: violeta arriba, rosa y oro junto al horizonte, más claro hacia el sol (izquierda)
  for (let y = 0; y < 116; y++) for (let x = 0; x < 320; x++) { const sol = Math.max(0, 1 - Math.hypot((x - 58) / 150, (y - 112) / 70));
    R.pset(x, y, rampa(ALBA, Math.min(7, 0.2 + y / 112 * 5.2 + sol * 1.6 + (H(x >> 2, y >> 2, 150) - 0.5) * 0.35), x, y)); }
  // las mesetas lejanas, violetas, con el borde de arriba encendido por el sol
  for (let x = 0; x < 320; x++) { const m = 100 + Math.round((Math.sin(x * 0.013 + 1) > 0.2 ? -6 : 0) + (Math.sin(x * 0.041 + 3) > 0.5 ? -4 : 0) + Math.sin(x * 0.2) * 0.6);
    for (let y = m; y < 116; y++) R.pset(x, y, rampa(hx(['#3a2a52', '#4e345e', '#66406a', '#84507a', '#c87a8a']), 1.4 + (y - m < 1 ? 2.6 : 0) - (y - m) * 0.05 + (x < 120 ? 0.5 : 0) + (H(x, y, 151) - 0.5) * 0.4, x, y)); }
  // cuatro términos de dunas: cara al sol (izquierda) en oro rosado, cara de sombra violeta, sombras largas hacia la derecha
  for (const [y0, amp, f, fi, base] of [[114, 3, 0.05, 2, 2.2], [122, 5, 0.035, 0.4, 2.6], [133, 7, 0.026, 2.8, 3.0], [146, 8, 0.02, 1.2, 3.4]]) for (let x = 0; x < 320; x++) {
    const c = Math.round(y0 - amp * (0.5 + 0.5 * Math.sin(x * f + fi))), sl = Math.sin((x + 1) * f + fi) - Math.sin(x * f + fi);
    for (let y = c; y < 166; y++) R.pset(x, y, rampa(DUNA15, base + (y - c < 1 ? 1.8 : 0) - sl * 34 - (y - c) * 0.04 + (Math.sin(x * 0.27 + y * 0.85) > 0.86 ? -0.6 : 0) + (H(x, y, 152) - 0.5) * 0.35, x, y)); }
  // el suelo de delante: arena con rizaduras, en luz rasante (más clara a la izquierda)
  for (let x = 0; x < 320; x++) { const c = suelo15(x); for (let y = c; y < 180; y++) { const dd = y - c, riz = Math.sin(x * 0.16 + dd * 0.7 + Math.sin(x * 0.05 + dd * 0.03) * 3);
    R.pset(x, y, rampa(DUNA15, 5.2 - dd * 0.04 - x * 0.004 + (dd < 1 ? 0.8 : 0) + (riz > 0.72 ? -1.1 : riz > 0.5 ? -0.4 : riz < -0.86 ? 0.4 : 0) + (H(x, y, 153) - 0.5) * 0.4, x, y)); } }
  // LA PEÑA: estratos de roca rojiza, cara iluminada a la izquierda, sombra a la derecha, oquedades del viento y grietas
  for (let y = 58; y < 180; y++) { const r = peña15(y); if (!r) continue; const [x0, x1] = r;
    for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const u = (x - x0) / Math.max(1, x1 - x0), estr = Math.floor((y + Math.sin(x * 0.08) * 2) / 6), ve = Math.sin(y * 1.05 + Math.sin(x * 0.1) * 2);
      const hueco = ((x - 248) / 7) ** 2 + ((y - 92) / 5) ** 2 < 1 || ((x - 276) / 5) ** 2 + ((y - 120) / 4) ** 2 < 1 || ((x - 244) / 4) ** 2 + ((y - 138) / 3) ** 2 < 1;
      let v = 4.6 - u * 3.4 + (estr % 3 === 0 ? -0.6 : estr % 3 === 1 ? 0.3 : 0) + (ve > 0.85 ? -0.7 : 0) + (x <= x0 + 1 ? 1 : 0) + (y < 61 ? 1 : 0) + (H(x, y, 154) - 0.5) * 0.6;
      if (hueco) v = 0.3 + (H(x, y, 155) - 0.5) * 0.4; R.pset(x, y, rampa(ROCA, v, x, y)); } }
  for (const [x, y0, y1] of [[252, 64, 84], [270, 100, 128], [258, 140, 168], [281, 70, 92]]) for (let y = y0; y < y1; y++) R.pset(x + Math.round(Math.sin(y * 0.5) * 1.2), y, ROCA[0]);
  // el montón de arena al pie de la peña y las piedras caídas
  for (let x = 214; x < 320; x++) { const h = Math.round(8 * Math.exp(-(((x - 230) / 18) ** 2)) + 4 * Math.exp(-(((x - 300) / 14) ** 2))); for (let y = 172 - h; y < 172; y++) R.pset(x, y, rampa(DUNA15, 4.4 - (172 - y) * 0.05 + (x > 236 ? -0.9 : 0) + (H(x, y, 156) - 0.5) * 0.4, x, y)); }
  for (const [x, y, r] of [[208, 170, 3], [302, 174, 4], [36, 174, 2], [180, 176, 2]]) { R.disco(x + 2, y + 1, r, DUNA15[0]); R.disco(x, y, r, ROCA[2]); R.disco(x - 1, y - 1, Math.max(1, r - 2), ROCA[4]); R.pset(x - r + 1, y - 1, ROCA[6]); }
  // la destiltienda: una cúpula baja de lona color arena con costuras, la entrada oscura a la derecha, vientos y estacas
  for (let y = 142; y < 162; y++) for (let x = 30; x < 94; x++) { const e = ((x - 62) / 32) ** 2 + ((y - 162) / 20) ** 2; if (e > 1) continue;
    const ent = ((x - 81) / 7) ** 2 + ((y - 162) / 13) ** 2 < 1 && e < 0.94; const cos = Math.abs(Math.sin((x - 62) * 0.19)) < 0.12 || (y - 142) % 7 === 0;
    R.pset(x, y, ent ? (((x - 81) / 7) ** 2 + ((y - 162) / 13) ** 2 > 0.7 ? hex('#4a3430') : hex(y > 157 ? '#1a1012' : '#2a1a1e')) : rampa(hx(['#4a3a3a', '#6e5a50', '#9a826c', '#c4aa88', '#e4cca4']), 3.4 - (x - 30) / 64 * 1.8 - (y - 142) * 0.03 + (cos ? -0.8 : 0) + (e > 0.86 ? -0.8 : 0) + (H(x, y, 157) - 0.5) * 0.35, x, y)); }
  for (const [ax, ay, bx2, by2] of [[34, 152, 20, 162], [90, 150, 104, 162], [62, 142, 62, 138]]) { R.linea(ax, ay, bx2, by2, hex('#5a4a3a')); R.rect(bx2 - 1, by2, bx2, by2 + 2, hex('#3a2a22')); }
  R.rect(61, 135, 63, 138, hex('#6a5a4a')); R.pset(62, 134, hex('#e4cca4'));
  // el hatillo y la cantimplora junto a la entrada
  R.rect(96, 156, 106, 162, K); R.rect(97, 157, 105, 161, hex('#7a5a3a')); R.rect(97, 157, 105, 158, hex('#a8804e')); R.linea(101, 156, 101, 161, hex('#4a3020'));
  // las huellas de la noche, que vienen de la izquierda hasta la tienda
  for (let k = 0; k < 6; k++) { const x = 4 + k * 5, y = suelo15(x) + 10 + (k % 2) * 3; R.rect(x, y, x + 2, y + 1, DUNA15[3]); R.pset(x, y + 2, DUNA15[6]); }
});
const p15 = (t) => {
  ALBA15();
  // el sol que asoma por el horizonte, con sus rayos que giran despacio
  { const sx = 58, sy = 112; for (let k = 0; k < 10; k++) { const a = Math.PI + 0.15 + k * 0.29 + Math.sin(t * 0.3) * 0.05; for (let r = 14; r < 70; r += 2) { const x = sx + Math.cos(a) * r, y = sy + Math.sin(a) * r; if (y < 100 && !(x < 46 && y < 21)) luz(x, y, hex('#fff0c8'), 0.16 * (1 - r / 70) * (0.6 + 0.4 * Math.sin(t * 1.3 + k))); } }
    enDisco(sx, sy, 22, (x, y) => { if (y < 102) luz(x, y, hex('#fff0c0'), 0.18 * (1 - Math.hypot(x - sx, y - sy) / 22)); });
    enDisco(sx, sy, 10, (x, y) => { if (y < 101) R.pset(x, y, Math.hypot(x - sx, y - sy) > 8.5 ? hex('#ffd890') : hex('#fff4d8')); }); }
  // nubes de tres tonos iluminadas por debajo, a tres velocidades, y una bandada
  for (const [y, v, w, ph, P] of [[30, 1.5, 44, 40, hx(['#8a4a7a', '#c0708e', '#f0a8a8'])], [52, 3, 56, 200, hx(['#a05a7a', '#d8848e', '#fcc0a8'])], [70, 5, 36, 360, hx(['#b8687a', '#e89a8e', '#fdd4b0'])]]) for (let k = 0; k < 2; k++) {
    const cx = ((t * v + ph + k * 220) % 440) - 60; if (cx > 250 && y < 52) continue; if (cx > 214 && y > 56) continue; nubeT(cx, y, w, P); }
  for (let k = 0; k < 5; k++) ave(lerp(-20, 240, ((t - P15) * 0.07 + 0.1) % 1) - k * 7 + (k % 2) * 3, 50 + k * 2 + Math.sin(t * 2 + k) * 1.5, t + k, hex('#5a2e4a'));
  // los fantasmas del cielo: el halcón (su padre), el castillo (su casa) y los estandartes (su ejército)
  for (const [k, t0, forma, cx, cy] of [[0, ⟨74.2⟩, formaHalcon, 168, 44], [1, ⟨75.42⟩, formaCastillo, 186, 80], [2, ⟨76.3⟩, formaEjercito, 148, 90]]) {
    const a = tramo(t, t0, t0 + 0.35) * (1 - tramo(t, t0 + 0.9, t0 + 2.0)); if (a <= 0) continue; const dx = -Math.round(tramo(t, t0 + 0.6, t0 + 2.0) * 26);
    fantasma(forma(cx, cy + 1, dx + 1), a * 0.55, hex('#6a2e4a')); fantasma(forma(cx, cy, dx), Math.min(1, a * 1.3)); }
  // la lona de la tienda, que aletea con el viento
  { const f = Math.round(Math.sin(t * 6) * 1.5); R.linea(88, 150, 92 + f, 147, hex('#c4aa88')); R.linea(89, 151, 93 + f, 149, hex('#9a826c')); }
  // Paul sale de la tienda y se para a mirar el cielo; se vuelve a su madre en «mother»
  const pa = ruta(t, [[P15 + 0.1, 80, 160], [⟨75.2⟩, 140, 160]]), mano = t > ⟨78.56⟩ && t < ⟨79.65⟩;
  // Jessica sale de la tienda y llega a su lado
  const je = ruta(t, [[⟨76.9⟩, 80, 160], [⟨78.4⟩, 122, 160]]);
  if (je) R.actor(PA.jessica, je.x, suelo15(je.x), t, { dir: 1, anda: je.mv, sostiene: mano ? [pa.x + 3, suelo15(pa.x) - 17] : undefined, habla: t > ⟨78.6⟩ && t < ⟨79.2⟩ && Math.sin(t * 8) > 0, sonrisa: t > ⟨79.2⟩ });
  if (pa) R.actor(PA.paulNino, pa.x, suelo15(pa.x), t, { dir: pa.mv ? 1 : t > ⟨78.7⟩ && t < ⟨79.5⟩ ? -1 : 1, anda: pa.mv, triste: !pa.mv && t < ⟨78.7⟩, sorpresa: t > ⟨74.25⟩ && t < ⟨74.7⟩, sonrisa: t > ⟨79.0⟩ && t < ⟨79.5⟩ });
  // la arena que el viento levanta de la peña y del suelo (ráfaga en «sand»)
  const rafaga = tramo(t, ⟨79.0⟩, ⟨79.4⟩);
  for (let k = 0; k < 18; k++) { const v = (t * 0.7 + k / 18) % 1; luz(232 - v * 70 + (k % 5) * 3, 62 + (k * 11 % 30) + v * 10, hex('#fce0b0'), 0.45 * (1 - v)); }
  for (let k = 0; k < 34; k++) { const v = (t * 1.2 + k / 34) % 1, x = 320 - v * 340 + (k * 13 % 40), y = 152 + (k * 7 % 26) - v * 8; luz(x, y, hex('#fcdcb0'), (0.2 + rafaga * 0.55) * (1 - v)); }
};

const efectos = [[0.3, 'pasos'], [⟨8.4⟩, 'pasos'], [⟨12.6⟩, 'interruptor'], [⟨13.3⟩, 'tapestop'], [⟨16.0⟩, 'jet'], [⟨17.6⟩, 'campana'], [⟨19.6⟩, 'campana'],
  [P5 + 0.2, 'pasos'], [⟨24.35⟩, 'whoosh'], [P6 + 0.2, 'pasos'], [⟨30.05⟩, 'zumbido'], [⟨32.3⟩, 'zumbido'], [⟨34.6⟩, 'pop'], [⟨36.9⟩, 'brillo'], [⟨40.7⟩, 'masca'], [⟨40.95⟩, 'vapor'], [⟨42.3⟩, 'whoosh'],
  [⟨44.9⟩, 'vapor'], [⟨47.3⟩, 'viento'], [P11 + 0.1, 'motor'], [⟨56.1⟩, 'whoosh'], [⟨57.5⟩, 'pasos'], [⟨60.15⟩, 'aviso'], [⟨60.6⟩, 'golpecito'], [⟨62.1⟩, 'pasos'],
  [⟨66.5⟩, 'golpecito'], [⟨69.1⟩, 'cerrojo'], [⟨69.7⟩, 'viento'], [⟨72.4⟩, 'brillo'], [⟨74.3⟩, 'viento'], [⟨79.05⟩, 'rafaga']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13], [P14, p14], [P15, p15]], { efectos, año: 0 });
'''

FREMEN = r'''
const F2 = ⟨4.64⟩, F3 = ⟨8.62⟩, F4 = ⟨15.00⟩, F5 = ⟨19.44⟩, F6 = ⟨24.34⟩, F7 = ⟨29.50⟩, F8 = ⟨35.46⟩;
const VIEJA = { ...PA.fremenMujer, pal: { ...PA.fremenMujer.pal, H: hex('#b8b0a8'), h: hex('#d8d0c8') } };
const CIELOM = hx(['#5a7ac0', '#7a98d0', '#a0b8dc', '#d0d4d0', '#f0dcb8', '#f8e8cc']);
// la cara tapada: el velo Fremen sobre la boca (baja 0–1 hasta el cuello)
const velo = (r, dir, baja = 0) => { const cx = r.cabeza[0] + (dir > 0 ? 3 : -3), y = r.cabeza[1] + 7 + Math.round(baja * 5); if (baja >= 1) { R.rect(cx - 4, y, cx + 3, y + 1, hex('#2e4266')); R.rect(cx - 4, y + 2, cx + 3, y + 2, hex('#16203a')); return; }
  R.rect(cx - 6, y - 1, cx + 5, y + 4, K); R.rect(cx - 5, y, cx + 4, y + 3, hex('#2e4266')); R.rect(cx - 5, y, cx + 4, y, hex('#4a6a9a')); R.rect(cx - 5, y + 3, cx + 4, y + 3, hex('#1a2440')); };
// una lámpara de aceite de barro con su llama (en la mano)
const lampara = (x, y, t) => { x = Math.round(x); y = Math.round(y); R.rect(x - 3, y - 1, x + 3, y + 2, K); R.rect(x - 2, y, x + 2, y + 1, hex('#a8603a')); R.pset(x + 3, y - 1, hex('#a8603a'));
  const f = Math.sin(t * 15 + x) > 0 ? 1 : 0; R.pset(x + 3, y - 2, hex('#ffb040')); R.pset(x + 3, y - 3 - f, hex('#ffe890')); for (let r = 2; r < 12; r += 3) for (let k = 0; k < 8; k++) luz(x + 3 + Math.cos(k * 0.8) * r, y - 3 + Math.sin(k * 0.8) * r, hex('#ffc060'), 0.07); };

// ═══ 1 · EL CAÑÓN DE ROCA (fondo local), por la mañana: Paul y Jessica entran agotados; en «the Fremen find them» asoman
//     cabezas Fremen por los bordes del cañón, una tras otra; en «Stilgar» el jefe salta de la repisa a la peña del centro
//     y alza la mano («the leader of a tribe») ═══
let MASC1 = null;
const BORDE_I = [[0, 38], [24, 44], [50, 52], [78, 56], [100, 64], [112, 80], [108, 100], [118, 122], [124, 150], [0, 150]];
const BORDE_D = [[320, 50], [298, 52], [262, 46], [236, 54], [222, 70], [214, 92], [232, 112], [210, 116], [204, 134], [198, 150], [320, 150]];
const enPol = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
const CANON = capaB(() => {
  MASC1 = new Uint8Array(320 * 180);
  for (let y = 0; y < 100; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(CIELOM, 0.4 + y / 100 * 4.4 + (H(x >> 2, y >> 2, 80) - 0.5) * 0.3, x, y));
  // mesas lejanas en la calima y las dunas del fondo del cañón
  for (let x = 90; x < 240; x++) { const m = 84 - (x > 120 && x < 170 ? 10 + (x > 132 && x < 158 ? 4 : 0) : 0) - (x > 196 && x < 224 ? 6 : 0); for (let y = m; y < 104; y++) R.pset(x, y, rampa(hx(['#a07a6a', '#b88e7a', '#cca48c', '#dcbc9e']), 2.4 - (y - m) * 0.05 + (y - m < 1 ? 0.8 : 0) + ((y - m) % 5 === 0 ? -0.4 : 0), x, y)); }
  for (let x = 0; x < 320; x++) { const c = 100 + Math.round(4 * Math.sin(x * 0.05) + 2 * Math.sin(x * 0.13)); for (let y = c; y < 180; y++) { const dd = y - c, riz = Math.sin(x * 0.12 + dd * 0.7 + Math.sin(x * 0.04) * 3);
    R.pset(x, y, rampa(ARN, 3.2 + (riz > 0.75 ? -1.1 : riz < -0.8 ? 0.5 : 0) + (dd < 1 ? 1 : 0) - Math.max(0, 40 - dd) * 0.012 + (H(x, y, 81) - 0.5) * 0.4, x, y)); } }
  // las dos paredes del cañón: estratos, grietas, la cara al sol (derecha) y la de sombra (izquierda)
  for (const [P, luzL] of [[BORDE_I, -1], [BORDE_D, 1]]) for (let y = 30; y < 152; y++) for (let x = 0; x < 320; x++) { if (!enPol(P, x, y)) continue; MASC1[y * 320 + x] = 1;
    const est = Math.sin(y * 0.55 + Math.sin(x * 0.04) * 2.4), grieta = Math.abs(Math.sin(x * 0.21 + y * 0.03) + Math.sin(x * 0.05 - y * 0.11)) < 0.04;
    R.pset(x, y, rampa(ROCA, (luzL > 0 ? 4.0 - (x - 210) / 110 * 1.6 : 1.6 + (x < 60 ? 0 : 0.4)) + (est > 0.75 ? -0.9 : est < -0.85 ? 0.6 : 0) + (grieta ? -1.6 : 0) + (H(x >> 1, y >> 1, 82) - 0.5) * 0.5, x, y)); }
  // el filo de los bordes encendido
  for (let x = 0; x < 320; x++) for (let y = 30; y < 152; y++) if (MASC1[y * 320 + x] && !MASC1[(y - 1) * 320 + x]) { R.pset(x, y, ROCA[6]); R.pset(x, y + 1, ROCA[5]); break; }
  // la peña del centro (donde aterriza Stilgar), con su sombra
  R.poligono([[176, 152], [180, 136], [190, 128], [204, 127], [214, 134], [218, 152]], (x, y) => rampa(ROCA, 3.6 + (x > 204 ? -1.2 : 0) + (y < 131 ? 1.6 : 0) + (Math.sin(y * 0.8) > 0.8 ? -0.6 : 0) + (H(x, y, 83) - 0.5) * 0.5, x, y));
  for (let x = 150; x < 178; x++) for (let y = 150; y < 156; y++) luz(x, y, ROCA[0], 0.3);
  // piedras, matas y las huellas de los dos que llegan por la izquierda
  for (const [x, y, r] of [[30, 166, 4], [140, 172, 3], [250, 168, 5], [292, 160, 3], [84, 176, 2]]) { R.disco(x + 1, y + 1, r, ARN[0]); R.disco(x, y, r, ROCA[3]); R.pset(x - 1, y - 1, ROCA[5]); }
  for (let k = 0; k < 12; k++) { const x = -4 + k * 8, y = 164 + (k % 2) * 3; R.rect(x, y, x + 2, y + 1, ARN[1]); R.pset(x, y + 2, ARN[4]); }
  for (const [x, y] of [[160, 164], [270, 176], [60, 156]]) for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.32; R.linea(x, y, Math.round(x + Math.cos(a) * 5), Math.round(y + Math.sin(a) * 5), k % 2 ? hex('#7a6a3a') : hex('#a8945a')); }
});
const rimY = (P, x) => { for (let y = 30; y < 150; y++) if (enPol(P, x, y)) return y; return 150; };
const ASOMAN = [[PA.fremen, 34, BORDE_I, ⟨0.98⟩, 1], [PA.fremenMujer, 66, BORDE_I, ⟨1.12⟩, 1], [PA.fremen, 238, BORDE_D, ⟨1.25⟩, -1], [PA.fremen, 258, BORDE_D, ⟨1.42⟩, -1]];
const f1 = (t) => {
  const b = CANON();
  for (const [y, v, w, ph] of [[24, 3, 40, 0], [34, 6, 30, 140]]) { const cx = ((t * v + ph) % 360) - 40; if (cx > 100 && cx < 220) nubeT(cx, y, w, hx(['#c8c8d0', '#e8e8ee', '#ffffff'])); }
  ave(150 + Math.cos(t * 0.7) * 30, 40 + Math.sin(t * 0.7) * 6, t, hex('#3a2418'));
  // las cabezas Fremen que asoman por los bordes (la roca de delante las tapa)
  for (const [def, x, P, t0, d] of ASOMAN) { const u = tramo(t, t0, t0 + 0.4); if (u <= 0) continue; const ry = rimY(P, x + 7); const r = R.actor(def, x, ry + Math.round(26 - u * 20), t, { dir: d });
    if (u > 0.9) velo(r, d, 0); }
  const s0 = tramo(t, ⟨1.3⟩, ⟨1.75⟩), salta = tramo(t, ⟨2.3⟩, ⟨2.9⟩);
  const stil = () => { const sx = Math.round(lerp(218, 190, salta)), sy = Math.round(lerp(112, 127, salta) - Math.sin(salta * Math.PI) * 16 + (1 - s0) * 24);
    R.actor(DR.stilgarDR, sx, sy, t, { dir: -1, dedo: t > ⟨3.15⟩ && t < ⟨4.45⟩, habla: t > ⟨3.3⟩ && t < ⟨4.0⟩ && Math.sin(t * 9) > 0 }); };
  if (s0 > 0 && salta <= 0) stil();
  tapar(b, 0, 30, 319, 152, (x, y) => MASC1[y * 320 + x] === 1);
  // Stilgar: asoma en la repisa, salta a la peña y alza la mano
  if (salta > 0) { stil(); if (salta >= 1 && t < ⟨3.4⟩) for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI, r = (t - ⟨2.9⟩) * 30; luz(197 + Math.cos(a) * r * 1.6, 127 - Math.sin(a) * r * 0.4, ARN[5], 0.6); } }
  // Paul y Jessica, que llegan y se quedan quietos
  const p = ruta(t, [[0, -18, 164], [⟨1.0⟩, 86, 164]], false), j = ruta(t, [[0, -40, 162], [⟨1.15⟩, 66, 162]], false), miran = t > ⟨1.2⟩ && t < ⟨2.5⟩;
  R.actor(PA.jessica, j.x, 162, t, { dir: j.mv ? 1 : miran ? -1 : 1, anda: j.mv, sorpresa: t > ⟨1.15⟩ && t < ⟨2.0⟩ });
  R.actor(PA.paul, p.x, 164, t, { dir: 1, anda: p.mv, sorpresa: t > ⟨1.05⟩ && t < ⟨3.4⟩ });
  // las rocas de primer término
  R.poligono([[0, 180], [0, 168], [10, 162], [26, 166], [34, 180]], (x, y) => rampa(ROCA, 2 + (y < 167 ? 1.6 : 0) + (H(x, y, 84) - 0.5) * 0.6, x, y));
  R.poligono([[288, 180], [296, 170], [310, 166], [320, 168], [320, 180]], (x, y) => rampa(ROCA, 2.2 + (y < 170 ? 1.6 : 0) + (H(x, y, 85) - 0.5) * 0.6, x, y));
  for (let k = 0; k < 16; k++) { const v = (t * 0.8 + k / 16) % 1; luz((k * 67 % 320) + v * 40, 172 - (k % 5), ARN[5], 0.5 * (1 - v)); }
};

// ═══ 2 · LA PEÑA ALTA (fondo local), en contrapicado: Chani en lo alto de la peña, con el velo; en «Chani» se lo baja y
//     sonríe; Paul la mira desde abajo, sorprendido, y en «the girl from Paul's dreams» le sale el bocadillo del sueño (el
//     desierto de color pastel, la luna enorme y ella, de ojos azules) ═══
const PENA = [[150, 180], [158, 150], [170, 120], [186, 92], [196, 76], [262, 76], [272, 66], [300, 58], [320, 56], [320, 180]];
const ALTA = capaB(() => {
  for (let y = 0; y < 150; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(CIELOM, 0.2 + y / 150 * 4.6 + (H(x >> 2, y >> 2, 90) - 0.5) * 0.3, x, y));
  for (let x = 0; x < 200; x++) { const c = 128 + Math.round(4 * Math.sin(x * 0.04) + 2 * Math.sin(x * 0.11)); for (let y = c; y < 180; y++) R.pset(x, y, rampa(ARN, 3.6 + (y - c < 1 ? 1 : 0) + (Math.sin(x * 0.03 + 1) > 0.3 ? 0.4 : -0.6) - (y - c) * 0.01 + (H(x, y, 91) - 0.5) * 0.4, x, y)); }
  for (let x = 0; x < 200; x++) { const c = 118 + Math.round(3 * Math.sin(x * 0.07 + 2)); for (let y = c; y < 128 + Math.round(4 * Math.sin(x * 0.04)); y++) R.pset(x, y, rampa(hx(['#c09070', '#d0a480', '#e0bc98']), 1.6 + (y - c < 1 ? 0.8 : 0), x, y)); }
  for (let y = 50; y < 180; y++) for (let x = 140; x < 320; x++) { if (!enPol(PENA, x, y)) continue; const est = Math.sin(y * 0.45 + Math.sin(x * 0.05) * 2), gr = Math.abs(Math.sin(x * 0.17 - y * 0.05) + Math.sin(x * 0.04 + y * 0.13)) < 0.05;
    R.pset(x, y, rampa(ROCA, 4.4 - (x - 160) / 160 * 2.4 + (est > 0.78 ? -1 : est < -0.85 ? 0.6 : 0) + (gr ? -1.6 : 0) + (H(x >> 1, y >> 1, 92) - 0.5) * 0.5, x, y)); }
  for (let x = 140; x < 320; x++) for (let y = 50; y < 180; y++) if (enPol(PENA, x, y)) { R.pset(x, y, ROCA[6]); R.pset(x, y + 1, ROCA[5]); break; }
  // una mata que cuelga de una grieta y un nido de halcón en la peña
  for (let k = 0; k < 9; k++) { const a = Math.PI * 0.2 + k * 0.18; R.linea(178, 108, Math.round(178 - Math.cos(a) * 8), Math.round(108 + Math.sin(a) * 6), k % 2 ? hex('#5a7a3a') : hex('#3a5a2a')); }
  R.rect(286, 96, 300, 100, hex('#6a4a2a')); R.linea(286, 96, 300, 96, hex('#a8844a'));
  // la duna de delante donde están Paul y Jessica
  for (let x = 0; x < 170; x++) { const c = 160 + Math.round(6 * Math.sin(x * 0.02 + 0.5)); for (let y = c; y < 180; y++) { const dd = y - c, riz = Math.sin(x * 0.14 + dd * 0.8);
    R.pset(x, y, rampa(ARN, 4 + (riz > 0.7 ? -1.2 : 0) + (dd < 1 ? 0.8 : 0) + (H(x, y, 93) - 0.5) * 0.4, x, y)); } }
});
const f2 = (t) => {
  ALTA();
  for (const [y, v, w, ph] of [[28, 2, 50, 0], [52, 4, 40, 110], [74, 7, 34, 230]]) for (let k = 0; k < 2; k++) { const cx = ((t * v + ph + k * 190) % 420) - 50; if (cx < 230 && !(cx > 80 && cx < 190 && y < 100 && t > ⟨6.6⟩)) nubeT(cx, y, w, hx(['#c8c8d0', '#e8e8ee', '#ffffff'])); }
  { const a = t * 0.5; ave(240 + Math.cos(a) * 24, 36 + Math.sin(a) * 6, t, hex('#3a2418')); ave(60 + Math.cos(a * 0.7) * 18, 56 + Math.sin(a) * 4, t + 0.3, hex('#4a3020')); }
  // Chani y un muchacho Fremen en lo alto de la peña
  R.actor(PA.fremen, 244, 76, t, { dir: -1, dedo: t > ⟨5.0⟩ && t < ⟨5.6⟩ });
  const baja = tramo(t, ⟨5.72⟩, ⟨6.15⟩), rc = R.actor(PA.chani, 218, 76, t, { dir: -1, sonrisa: baja >= 1 && t > ⟨6.4⟩ });
  velo(rc, -1, baja);
  if (baja > 0.6 && t < ⟨6.6⟩) for (let k = 0; k < 8; k++) { const ang = k * 0.785 + t * 4, rr = 6 + (t - ⟨5.9⟩) * 12; luz(rc.cabeza[0] + Math.cos(ang) * rr, rc.cabeza[1] + 6 + Math.sin(ang) * rr, hex('#fff6d0'), 0.8); }
  for (let k = 0; k < 10; k++) { const v = (t * 0.9 + k / 10) % 1; luz(200 + v * 70 + (k * 7) % 20, 74 - v * 4, ARN[5], 0.6 * (1 - v)); }
  // Paul y Jessica, abajo
  R.actor(PA.jessica, 62, 170, t, { dir: 1, sonrisa: t > ⟨7.0⟩ });
  const rp = R.actor(PA.paul, 88, 172, t, { dir: 1, sorpresa: t > ⟨5.8⟩ && t < ⟨6.8⟩, sonrisa: t > ⟨7.3⟩ });
  const a = tramo(t, ⟨6.7⟩, ⟨7.05⟩);
  bocadilloP(84, 26, 176, 100, rp.cabeza[0] + 4, rp.cabeza[1] - 2, a, (x0, y0, x1, y1) => {
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, rampa(hx(['#c89ad0', '#e0b0c8', '#f0c8c0', '#f8dcc0', '#f0c890', '#e0a870']), (y - y0) / (y1 - y0) * 5, x, y));
    R.disco(x0 + 56, y0 + 30, 17, hex('#f8f0e8')); R.disco(x0 + 60, y0 + 27, 5, hex('#e8dcd8'));
    for (let x = x0; x <= x1; x++) { const c = y0 + 48 + Math.round(4 * Math.sin(x * 0.08)); for (let y = c; y <= y1; y++) R.pset(x, y, rampa(hx(['#c88a6a', '#e0a880', '#f0c49a']), 2 - (y - c) * 0.1 + (y - c < 1 ? 0.6 : 0), x, y)); }
    const cx = x0 + 28, cy = y0 + 48 + Math.round(4 * Math.sin(cx * 0.08)); R.actor(PA.chani, cx, cy, t, { dir: 1 }); R.pset(cx + 8, cy - 19, hex('#4ae8ff')); R.pset(cx + 12, cy - 19, hex('#4ae8ff'));
    if (Math.sin(t * 6) > 0) { luz(cx + 8, cy - 19, hex('#ffffff'), 0.5); luz(cx + 12, cy - 19, hex('#ffffff'), 0.5); } });
};

// ═══ 3 · LA SALA COMÚN (sietch sala general): el corro del duelo, de lejos; Stilgar preside y en «to be accepted» señala
//     el centro; Paul y Jamis dan vueltas con los cuchillos; en «Jamis» y «knife» chocan (chispas); en «he wins» Jamis
//     retrocede y sale por detrás de la columna (cae fuera de plano); el corro alza los brazos ═══
const CORRO_A = [[PA.fremen, 112], [PA.fremenMujer, 132], [PA.fremen, 152], [PA.fremenMujer, 172], [PA.fremen, 192], [PA.fremen, 212], [PA.fremenMujer, 232]];
const CORRO_D = [[PA.fremenMujer, 104], [PA.fremen, 124], [PA.fremen, 228], [PA.fremenMujer, 248]];
const f3 = (t) => {
  const o = { encuadre: 'sala' };
  T.sietch(R, t, o);
  const viva = t > ⟨14.1⟩, gana = t > ⟨13.9⟩;
  CORRO_A.forEach(([d, x], k) => R.actor(d, x, 140, t, { dir: x < 176 ? 1 : -1, brazos: viva && (k % 2 === 0 || t > ⟨14.4⟩), sorpresa: t > ⟨12.6⟩ && t < ⟨13.9⟩ && k % 3 === 0, sonrisa: viva }));
  R.actor(PA.jessica, 70, 154, t, { dir: 1, triste: t > ⟨12.5⟩ && t < ⟨13.9⟩, sonrisa: viva });
  R.actor(DR.stilgarDR, 90, 156, t, { dir: 1, dedo: t > ⟨9.0⟩ && t < ⟨10.4⟩, habla: t > ⟨9.1⟩ && t < ⟨10.2⟩ && Math.sin(t * 9) > 0 });
  // los dos del duelo: dan vueltas, chocan en «Jamis» y «knife» y Jamis sale por la derecha
  const fase = (t - F3) * 2.2, ch = (tc) => Math.max(0, 1 - Math.abs(t - tc) / 0.22), golpe = Math.max(ch(⟨12.6⟩), ch(⟨13.35⟩));
  const px = Math.round(lerp(158 + Math.sin(fase) * 8, 166, golpe)), jx0 = Math.round(lerp(190 - Math.sin(fase) * 8, 180, golpe));
  const jm = ruta(t, [[⟨13.95⟩, jx0, 158], [⟨14.35⟩, 200, 158], [⟨15.3⟩, 330, 158]]);
  const rp = R.actor(PA.paul, px, 158, t, { dir: 1, enfado: !gana, triste: gana, sostiene: true });
  cuchillo(rp.mano[0], rp.mano[1], 1, golpe);
  if (!jm || jm.x < 320) { const jx = jm ? jm.x : jx0, rj = R.actor(DR.jamisDR, jx, 158, t, { dir: jm && jm.mv ? 1 : -1, anda: !!(jm && jm.mv), enfado: !gana, sostiene: gana ? undefined : true, triste: gana });
    if (!gana) cuchillo(rj.mano[0], rj.mano[1], -1, golpe); }
  if (golpe > 0.4) for (let k = 0; k < 8; k++) { const a = k * 0.8 + t * 20, r = 2 + golpe * 6; { luz(176 + Math.cos(a) * r, 142 + Math.sin(a) * r, hex('#ffffff'), 0.9); luz(176 + Math.cos(a) * r * 1.6, 142 + Math.sin(a) * r * 1.6, hex('#ffe890'), 0.6); } }
  CORRO_D.forEach(([d, x], k) => R.actor(d, x, 174, t, { dir: x < 176 ? 1 : -1, brazos: viva && k % 2 === 1, sonrisa: viva, sorpresa: t > ⟨12.6⟩ && t < ⟨13.5⟩ && k === 2 }));
  T.sietchDelante(R, t, o);
};

// ═══ 4 · LA CRESTA DE NOCHE (fondo local): Paul sube solo a la cresta desde el campamento Fremen (su hoguera y un
//     centinela, lejos a la izquierda) bajo las dos lunas y la Vía Láctea; pasa una estrella fugaz; en «understands» saca
//     el cuchillo y lo mira; un ratoncito del desierto (el muad'dib) llega saltando y se le queda mirando; en «what it
//     means to kill a man» Paul baja la cabeza y le cae una lágrima que brilla en la arena; guarda el cuchillo y se vuelve
//     hacia la hoguera ═══
const cresta4 = (x) => (x < 150 ? 150 - x * 0.15 : 127.5 + (x - 150) * 0.11) + Math.sin(x * 0.07) * 1.5;
const NOCHE4 = capaB(() => {
  // el cielo y la Vía Láctea: una banda suave en diagonal con el núcleo más claro, una veta de polvo oscura y sinuosa por
  // el medio y pocas estrellas, unas pálidas y algunas más brillantes en racimos (antes, un granulado blanco que era ruido)
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const gb = 104 - x * 0.15, d = (y - gb) / 18, banda = Math.exp(-d * d * 1.6), veta = Math.exp(-(((y - gb - 2 - Math.sin(x * 0.045) * 3) / 2.6) ** 2)) * (0.5 + 0.5 * Math.sin(x * 0.02 + 1));
    R.pset(x, y, rampa(NOCHE6, Math.min(5, 0.3 + y / 180 * 2.8 + banda * (1.1 + 0.25 * Math.sin(x * 0.05)) - veta * 0.9 + (H(x >> 2, y >> 2, 100) - 0.5) * 0.25), x, y)); }
  for (let k = 0; k < 150; k++) { const x = Math.round(H(k, 1, 104) * 319), gb = 104 - x * 0.15, y = Math.round(gb + (H(k, 2, 104) - 0.5) * 2 * 22 * Math.sqrt(H(k, 3, 104)));
    if (y < 22 || y > 118 || (x > 274 && y < 48)) continue; const brillo = H(k, 4, 104); R.pset(x, y, brillo > 0.9 ? hex('#ffffff') : brillo > 0.6 ? hex('#c8c8f0') : hex('#7a80b8'));
    if (brillo > 0.95) { R.pset(x - 1, y, hex('#5a6098')); R.pset(x + 1, y, hex('#5a6098')); } }
  luna(208, 56, 20); luna(118, 38, 6, hx(['#8a5a4a', '#b07a5a', '#d4a07a', '#f0c8a0']));
  // tres términos de dunas con el filo a la luz de la luna
  for (const [y0, amp, f, fi, base] of [[118, 6, 0.03, 1, 2.2], [132, 8, 0.022, 3, 2.8]]) for (let x = 0; x < 320; x++) { const c = Math.round(y0 - amp * (0.5 + 0.5 * Math.sin(x * f + fi))), sl = Math.sin((x + 1) * f + fi) - Math.sin(x * f + fi);
    for (let y = c; y < 180; y++) R.pset(x, y, rampa(ARNN, base + (y - c < 1 ? 2 : 0) + sl * 30 - (y - c) * 0.03 + (Math.sin(x * 0.3 + y * 0.9) > 0.85 ? -0.5 : 0), x, y)); }
  for (let x = 0; x < 320; x++) { const c = Math.round(cresta4(x)); for (let y = c; y < 180; y++) { const dd = y - c, riz = Math.sin(x * 0.15 + dd * 0.8 + Math.sin(x * 0.05) * 3);
    const som = Math.max(0, Math.min(1, (x - 150 - dd * 1.6) / 10)); R.pset(x, y, rampa(ARNN, 3.2 + (dd < 1 ? 1.8 : 0) + 0.3 - som * 1.1 - dd * 0.04 + (riz > 0.7 ? -0.9 : 0) + (H(x, y, 102) - 0.5) * 0.4, x, y)); } }
  for (const [x, r] of [[40, 3], [262, 4], [230, 2], [96, 2], [300, 3]]) { const y = Math.round(cresta4(x)) + 12 + (x % 7); R.disco(x + 1, y + 1, r, ARNN[0]); R.disco(x, y, r, ARNN[2]); R.pset(x - 1, y - r + 1, ARNN[5]); }
  for (let y = 120; y < 180; y++) for (let x = 0; x < 320; x++) { const c = cresta4(x); if (y < c + 2) continue; const riz = Math.sin(x * 0.12 + (y - c) * 0.55 + Math.sin(x * 0.04) * 3); if (riz > 0.9) R.pset(x, y, x > 150 + (y - c) * 1.6 ? ARNN[2] : ARNN[5]); }
  for (let k = 0; k < 14; k++) { const x = 10 + k * 10 + (k % 2) * 3, y = Math.round(cresta4(x)) + 3 + (k % 2); R.rect(x, y, x + 2, y + 1, ARNN[1]); R.pset(x, y + 2, ARNN[5]); }
  for (const [bx, by] of [[70, 158], [250, 160]]) for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.3; R.linea(bx, by, Math.round(bx + Math.cos(a) * (6 + k % 3)), Math.round(by + Math.sin(a) * (6 + k % 3)), k % 2 ? hex('#4a4a6a') : hex('#6a6a8a')); }
});
const raton = (x, y, t, dir, salta) => { x = Math.round(x); y = Math.round(y - Math.abs(Math.sin(salta * Math.PI)) * 6); const c = hex('#c8a878'), s = hex('#8a6a48');
  R.rect(x - 2, y - 3, x + 2, y, c); R.pset(x + 3 * dir, y - 3, c); R.pset(x + 3 * dir, y - 2, c); R.pset(x + 4 * dir, y - 2, K); R.pset(x + 2 * dir, y - 4, s); R.pset(x + 1 * dir, y - 5, s); R.pset(x - 1 * dir, y + 1, s); R.pset(x + 1 * dir, y + 1, s);
  for (let i = 3; i < 9; i++) R.pset(x - i * dir, y - 1 - Math.round(Math.sin(i * 0.5 + t * 4)), s); R.pset(x - 9 * dir, y - 2, hex('#3a2a1a')); };
const f4 = (t) => {
  NOCHE4();
  cieloEstrellas(t, 60, 110, 103);
  for (const [y, v, w, ph] of [[70, 2, 50, 0], [88, 3, 40, 200]]) { const cx = ((t * v + ph) % 420) - 50; nubeT(cx, y, w, NUBN); }
  const fu = tramo(t, ⟨15.5⟩, ⟨16.1⟩); if (fu > 0 && fu < 1) for (let i = 0; i < 14; i++) luz(60 + fu * 120 - i * 2, 40 + fu * 26 - i * 0.45, hex('#ffffff'), 0.9 - i * 0.06);
    // a lo lejos, en la duna de la izquierda, la hoguera del campamento Fremen, su humo y un centinela que vigila
  { const fx = 34, fy = 131, f = Math.sin(t * 15) * 0.5 + Math.sin(t * 23) * 0.5;
    for (let r = 2; r < 12; r += 2) for (let k = 0; k < 10; k++) luz(fx + Math.cos(k * 0.63) * r * 1.4, fy - 1 + Math.sin(k * 0.63) * r * 0.6, hex('#ffb060'), 0.07 * (1 - r / 12) * (1 + f * 0.3));
    R.pset(fx, fy, hex('#e85a1a')); R.pset(fx + 1, fy, hex('#e85a1a')); R.pset(fx, fy - 1 - Math.round(f), hex('#ffd040')); R.pset(fx + 1, fy - 1, hex('#ff9a2a'));
    for (let k = 0; k < 6; k++) { const v = (t * 0.25 + k / 6) % 1; luz(fx + v * 14 + Math.sin(v * 6 + t) * 1.5, fy - 3 - v * 24, hex('#6a6a8a'), 0.45 * (1 - v)); }
    peon(48, 131, t, hex('#3a4a6a'), false); peon(22, 131, t, hex('#4a3a2a'), false); }
  // Paul sube a la cresta desde el campamento; saca el cuchillo y lo mira («understands»); mira al ratón; en «kill a
  // man» se le cae una lágrima; guarda el cuchillo y se vuelve hacia la hoguera
  const pw = ruta(t, [[F4 + 0.02, 104, 0], [⟨15.95⟩, 150, 0]], false), yp = Math.round(cresta4(pw.x + 7));
  const cuchi = t > ⟨16.05⟩ && t < ⟨18.95⟩, mira = t > ⟨16.75⟩ && t < ⟨17.35⟩, atras = t > ⟨19.0⟩;
  const pdir = atras ? -1 : 1;
  const rp = R.actor(PA.paul, pw.x, yp, t, { dir: pdir, anda: pw.mv, triste: t > ⟨17.6⟩, sonrisa: mira, sostiene: cuchi ? true : undefined });
  if (cuchi) { const sale = tramo(t, ⟨16.05⟩, ⟨16.35⟩), brilla = t > ⟨16.4⟩ && t < ⟨16.7⟩ ? 1 : 0; cuchillo(rp.mano[0], rp.mano[1] + Math.round((1 - sale) * 3), 1, brilla);
    if (brilla) for (let i = 1; i < 4; i++) { R.pset(rp.mano[0] + 4, rp.mano[1] - 2 - i, hex('#ffffff')); R.pset(rp.mano[0] + 4 + i, rp.mano[1] - 2, hex('#ffffff')); } }
  // el ratón: llega saltando por la cresta y se para a mirarle
  const ur = tramo(t, ⟨15.4⟩, ⟨16.7⟩), rx = lerp(300, 184, ur), salto = ur > 0 && ur < 1 ? ((t * 3) % 1) : 0; raton(rx, Math.round(cresta4(rx)), t, -1, salto);
  // la lágrima
  const la = tramo(t, ⟨18.2⟩, ⟨18.9⟩); if (la > 0 && la < 1) { const lx = rp.cabeza[0] + 3, ly = Math.round(lerp(rp.cabeza[1] + 7, yp, la)); R.pset(lx, ly, hex('#8ad8ff')); R.pset(lx, ly - 1, hex('#e0f8ff')); }
  if (la >= 1 && t < ⟨19.4⟩) for (let a = 0; a < 6.28; a += 0.8) luz(rp.cabeza[0] + 3 + Math.cos(a) * 3, yp + Math.sin(a) * 1, hex('#bfefff'), 0.8);
  for (let k = 0; k < 24; k++) { const v = (t * 0.6 + k / 24) % 1, x = (k * 41 % 320) + v * 30; luz(x, cresta4(x) - v * 5, hex('#8a84b0'), 0.5 * (1 - v)); }
};

// ═══ 5 · LA CUEVA DEL MURAL (fondo local): en la pared, pintada hace mucho, una figura con los brazos en alto sobre el
//     lomo de un gusano, bajo dos lunas, y una fila de gente que la mira; la anciana la señala en «as if they had been
//     waiting» (la figura se ilumina); en «for him» todos se vuelven hacia Paul, que se enciende igual; alzan las lámparas ═══
const MURAL = capaB(() => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const l = 1.4 * Math.exp(-(((x - 40) / 70) ** 2 + ((y - 70) / 60) ** 2)) + 1.2 * Math.exp(-(((x - 286) / 70) ** 2 + ((y - 80) / 60) ** 2)) + 0.8 * Math.exp(-(((x - 160) / 110) ** 2 + ((y - 70) / 70) ** 2));
    const est = Math.sin(y * 0.4 + Math.sin(x * 0.03) * 3), gr = Math.abs(Math.sin(x * 0.13 + y * 0.07) + Math.sin(x * 0.03 - y * 0.17)) < 0.04;
    R.pset(x, y, rampa(ROCA, 0.8 + l * 1.6 + (est > 0.8 ? -0.5 : 0) + (gr ? -1 : 0) + (H(x >> 1, y >> 1, 110) - 0.5) * 0.5 - (y < 18 ? (18 - y) * 0.06 : 0), x, y)); }
  // el enlucido del mural, ocre, con su borde gastado
  for (let y = 22; y < 116; y++) for (let x = 82; x < 240; x++) { const bd = Math.min(x - 82, 239 - x, y - 22, 115 - y) + H(x >> 1, y >> 1, 111) * 5; if (bd < 3) continue;
    R.pset(x, y, rampa(hx(['#7a5236', '#9a6c46', '#b88a5a', '#d0a470']), 1.6 + (H(x >> 1, y >> 1, 112) - 0.5) * 0.8 + 0.7 * Math.exp(-(((x - 160) / 80) ** 2)), x, y)); }
  const BL = hex('#f0e6d0'), RJ = hex('#a83a2a'), NG = hex('#3a2418');
  for (const [cx, cy, r] of [[122, 38, 7], [140, 32, 4]]) { for (let a = 0; a < 6.28; a += 0.08) R.pset(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r), BL); }
  // el gusano: un arco anillado, y la figura de pie en su lomo con los brazos en alto
  for (let a = 0.2; a < 2.94; a += 0.015) { const x = 160 + Math.cos(a) * 52, y = 102 - Math.sin(a) * 26; R.pset(Math.round(x), Math.round(y), RJ); R.pset(Math.round(x), Math.round(y) + 1, RJ); if (Math.floor(a * 20) % 3 === 0) R.pset(Math.round(x), Math.round(y) + 2, NG); }
  R.linea(160, 74, 160, 58, BL); R.linea(161, 74, 161, 58, BL); R.disco(160, 54, 3, BL); R.linea(160, 62, 152, 52, BL); R.linea(161, 62, 169, 52, BL); R.linea(160, 74, 155, 77, BL); R.linea(161, 74, 166, 77, BL);
  for (let k = 0; k < 7; k++) { const x = 96 + k * 9 + (k > 3 ? 64 : 0), y = 108; if (x > 230) break; R.linea(x, y, x, y - 7, NG); R.disco(x, y - 9, 1, NG); R.linea(x, y - 5, x + (x < 160 ? 3 : -3), y - 7, NG); }
  for (const [hx0, hy0, c] of [[94, 40, RJ], [222, 46, BL], [212, 92, RJ], [104, 84, BL]]) { R.rect(hx0, hy0, hx0 + 4, hy0 + 4, c); for (let k = 0; k < 4; k++) R.linea(hx0 + k + (k > 2 ? 1 : 0), hy0, hx0 + k, hy0 - 3, c); }
  for (let k = 0; k < 40; k++) R.pset(90 + Math.round(H(k, 1, 113) * 140), 26 + Math.round(H(k, 2, 113) * 80), k % 3 ? RJ : BL);
  for (const [sx, sy] of [[200, 34], [106, 62]]) for (let a = 0; a < 12.5; a += 0.15) R.pset(Math.round(sx + Math.cos(a) * a * 0.55), Math.round(sy + Math.sin(a) * a * 0.55), NG);
  { const cx = 214, cy = 64; R.disco(cx, cy, 5, RJ); for (let k = 0; k < 8; k++) R.linea(Math.round(cx + Math.cos(k * 0.785) * 7), Math.round(cy + Math.sin(k * 0.785) * 7), Math.round(cx + Math.cos(k * 0.785) * 10), Math.round(cy + Math.sin(k * 0.785) * 10), RJ); }
  for (let k = 0; k < 3; k++) { const x0 = 100 + k * 16, y0 = 96; for (let i = 0; i < 12; i++) { R.pset(x0 + i, y0 + Math.round(Math.sin(i * 0.9) * 2), NG); if (i % 3 === 0) R.pset(x0 + i, y0 + Math.round(Math.sin(i * 0.9) * 2) - 1, NG); } }
  for (let x = 90; x < 232; x += 3) { R.pset(x, 27, RJ); R.pset(x + 1, 110, NG); }
  for (let k = 0; k < 5; k++) { const x = 184 + k * 9, y = 86; R.poligono([[x, y], [x + 3, y - 7], [x + 7, y]], BL); R.pset(x + 3, y - 1, RJ); }
  // los nichos con sus lámparas, dos tapices, el suelo con esteras, cántaros y cestas
  for (const [nx, ny] of [[30, 64], [290, 74]]) { for (let y = ny - 12; y < ny + 6; y++) for (let x = nx - 8; x < nx + 8; x++) { const top = ny - 12 + Math.max(0, 8 - Math.sqrt(Math.max(0, 64 - (x - nx) ** 2))); if (y >= top) R.pset(x, y, rampa(ROCA, 0.6 + (y > ny ? 0.8 : 0), x, y)); } R.rect(nx - 9, ny + 6, nx + 9, ny + 8, ROCA[4]); }
  for (const [tx, ty, w, hgt, cs] of [[4, 24, 22, 70, ['#8a2a2a', '#c8963a', '#2a4a6a']], [298, 96, 20, 54, ['#2a4a6a', '#c8963a', '#7a3a2a']]]) for (let y = ty; y < ty + hgt; y++) for (let x = tx; x < tx + w; x++) { const b = Math.floor((y - ty) / 6) % 3, rom = (Math.abs(((x - tx) % 8) - 4) + Math.abs(((y - ty) % 8) - 4)) < 2;
    R.pset(x, y, rom ? hex('#e8d8b0') : hex(cs[b])); }
  for (let y = 136; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(hx(['#4a2e1e', '#6a4428', '#8a5e36', '#a87848', '#c8965e']), 2 + (y - 136) * 0.03 + 0.8 * Math.exp(-(((x - 160) / 120) ** 2)) + (H(x >> 1, y >> 1, 114) - 0.5) * 0.6, x, y));
  for (let y = 150; y < 176; y++) for (let x = 70; x < 250; x++) if ((y - 150) % 4 !== 0) R.pset(x, y, rampa(hx(['#7a4a2a', '#a8703e', '#c89a5a']), 1 + ((x >> 2) + (y >> 2)) % 2 + (x < 74 || x > 245 ? -1 : 0), x, y));
  for (const [cx, cy] of [[22, 150], [36, 156], [292, 160]]) { R.disco(cx, cy, 8, K); R.disco(cx, cy, 7, hex('#a8603a')); R.disco(cx - 2, cy - 3, 3, hex('#c8804a')); R.rect(cx - 3, cy - 10, cx + 3, cy - 7, hex('#8a4a2a')); }
});
const f5 = (t) => {
  MURAL();
  for (const [nx, ny] of [[30, 64], [290, 74]]) { const f = Math.sin(t * 14 + nx) > 0 ? 1 : 0; R.rect(nx - 3, ny + 2, nx + 3, ny + 5, hex('#a8603a')); R.pset(nx + 3, ny + 1, hex('#ffb040')); R.pset(nx + 3, ny - f, hex('#ffe890'));
    for (let r = 3; r < 26; r += 3) for (let k = 0; k < 12; k++) luz(nx + Math.cos(k * 0.52) * r, ny + Math.sin(k * 0.52) * r, hex('#ffc070'), 0.04); }
  // la luz que recorre la figura del mural en «waiting»
  const bri = tramo(t, ⟨21.2⟩, ⟨21.7⟩) * (1 - tramo(t, ⟨23.4⟩, ⟨24.2⟩));
  if (bri > 0) for (let y = 46; y < 80; y++) for (let x = 146; x < 176; x++) { const d = Math.hypot(x - 160, y - 62); if (d < 16) luz(x, y, hex('#fff0b0'), bri * 0.5 * (1 - d / 16)); }
  for (let k = 0; k < 20; k++) { const v = (t * 0.15 + k / 20) % 1; luz(40 + (k * 53 % 240) + Math.sin(t + k) * 4, 140 - v * 120, hex('#ffe0a0'), 0.4 * Math.sin(v * Math.PI)); }
  const vuelven = t > ⟨22.2⟩, alzan = t > ⟨23.0⟩;
  // Stilgar y Paul, a la izquierda; Paul se enciende como la figura
  R.actor(DR.stilgarDR, 30, 160, t, { dir: 1, sonrisa: alzan });
  const filo = vuelven ? tramo(t, ⟨22.2⟩, ⟨22.6⟩) * (1 - tramo(t, ⟨23.6⟩, ⟨24.3⟩)) : 0;
  conFilo(PA.paul, 54, 162, t, { dir: 1, sorpresa: vuelven && t < ⟨23.0⟩ }, hex('#ffe890'), filo);
  // los Fremen con sus lámparas y la anciana que señala el mural
  [[PA.fremen, 128, 158], [PA.fremenMujer, 150, 160], [PA.fremen, 176, 158], [PA.fremen, 204, 160]].forEach(([d, x, s], k) => {
    const dir = vuelven && t > ⟨22.2⟩ + k * 0.12 ? -1 : 1, r = R.actor(d, x, s, t, { dir, sostiene: alzan ? [x + (dir > 0 ? 14 : 0), s - 26] : true, sonrisa: alzan });
    lampara(r.mano[0], r.mano[1] - 1, t); });
  R.actor(VIEJA, 246, 160, t, { dir: vuelven && t > ⟨22.5⟩ ? -1 : -1, dedo: t > ⟨20.9⟩ && t < ⟨22.3⟩, brazos: alzan, habla: t > ⟨20.0⟩ && t < ⟨21.0⟩ && Math.sin(t * 8) > 0 });
};

// ═══ 6 · EL PASO SIN RITMO (planeta desierto general, ocaso): Stilgar cruza la cresta con pasos desiguales (paradas,
//     saltitos); Paul le sigue al paso de siempre y deja huellas regulares; en «without rhythm» Stilgar se vuelve y le
//     corrige con el dedo; en «uneven steps» Paul lo prueba y sus huellas nuevas salen desiguales (y se iluminan) ═══
const SALTOS_S = [0, 5, 7, 15, 17, 26, 34, 35, 43, 50, 51, 61, 64, 72, 80, 82, 91, 97, 106, 108, 117, 126, 129, 136, 146, 149, 158, 166, 167, 176, 186, 188];
const f6 = (t) => {
  const o = { encuadre: 'desierto', hora: 'ocaso', t0: F6, silueta: 0 };
  T.planeta(R, t, o);
  // Stilgar: tramos a distinto paso, con paradas
  const kS = [[F6, 44], [⟨24.9⟩, 58], [⟨25.2⟩, 58], [⟨25.45⟩, 70], [⟨26.1⟩, 80], [⟨26.35⟩, 80], [⟨26.6⟩, 96], [⟨26.95⟩, 104], [⟨27.9⟩, 104], [⟨28.15⟩, 116], [⟨28.5⟩, 120], [⟨28.65⟩, 120], [⟨29.0⟩, 140], [F7, 150]];
  const s = ruta(t, kS.map(([a, x]) => [a, x, 150]), false);
  const corrige = t > ⟨26.98⟩ && t < ⟨27.9⟩;
  // Paul: al paso hasta «without rhythm»; desde «uneven steps», a saltos desiguales
  const kP = [[⟨24.6⟩, 4, 150], [⟨26.9⟩, 62, 150], [⟨27.95⟩, 62, 150], [⟨28.2⟩, 70, 150], [⟨28.35⟩, 70, 150], [⟨28.5⟩, 80, 150], [⟨28.9⟩, 84, 150], [⟨29.05⟩, 84, 150], [F7, 100, 150]];
  const p = ruta(t, kP, false);
  // las huellas: las de Stilgar desiguales; las de Paul, regulares primero y desiguales después
  const huella = (x, y, a = 0.6) => { for (const [dx, dy] of [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]) luz(x + dx, y + dy, hex('#3a1a10'), a); luz(x, y + 2, hex('#ffe0b0'), 0.5); luz(x + 1, y + 2, hex('#ffe0b0'), 0.5); };
  for (const dx of SALTOS_S) { const x = 44 + dx; if (x < s.x) huella(x + 6, 151 + (dx % 2)); }
  for (let x = 4; x < Math.min(p.x, 62); x += 6) huella(x + 6, 155 + ((x / 6) % 2));
  const brilla = tramo(t, ⟨28.1⟩, ⟨28.4⟩) * (1 - tramo(t, ⟨28.9⟩, ⟨29.4⟩));
  for (const x of [66, 70, 78, 80, 84, 92, 95]) if (x < p.x) { huella(x + 6, 155 + (x % 2)); if (brilla > 0) for (let a = 0; a < 6.28; a += 0.5) luz(x + 7 + Math.cos(a) * 3, 156 + Math.sin(a) * 1.5, hex('#fff6d0'), brilla * 0.9); }
  R.actor(DR.stilgarDR, s.x, 150, t, { dir: corrige ? -1 : 1, anda: s.mv, salto: s.mv && Math.sin(t * 7) > 0.6 ? 2 : 0, dedo: corrige, habla: corrige && Math.sin(t * 9) > 0, enfado: corrige && t < ⟨27.4⟩ });
  R.actor(PA.paul, p.x, 150, t, { dir: 1, anda: p.mv, sorpresa: t > ⟨26.98⟩ && t < ⟨27.5⟩, sonrisa: t > ⟨28.6⟩, salto: p.mv && t > ⟨27.95⟩ && Math.sin(t * 9) > 0.5 ? 1 : 0 });
  T.planetaDelante(R, t, o);
};

// ═══ 7 · LA DUNA EN CORTE (fondo local): arriba, la superficie al atardecer; abajo, las capas de arena, una veta de
//     especia y, muy hondo, el gusano dormido enroscado. Los pasos desiguales de Paul hacen ondas que se apagan antes de
//     llegar («won't hear him»); en «plant a thumper» Stilgar clava el martilleador; en «pounds» golpea y sus ondas bajan
//     hasta el gusano, que se despierta y empieza a subir ═══
const sup7 = (x) => 60 + 3 * Math.sin(x * 0.03) + 2 * Math.sin(x * 0.09);
const gusanoPts = (t, u) => { const P = []; for (let i = 0; i <= 60; i++) { const s = i / 60, x = lerp(150, 306, s), y = 158 + Math.sin(s * 7 + 0.6) * 8 - Math.sin(s * 3.1) * 4;
  const hx0 = lerp(x, x + 30 * (1 - s) ** 2, u), hy0 = lerp(y, y - 60 * (1 - s) ** 3, u); P.push([hx0, hy0 + Math.sin(t * 2 + s * 8) * 0.8]); } return P; };
const CORTE = capaB(() => {
  for (let y = 0; y < 66; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(hx(['#4a3a7a', '#7a4a7a', '#b05a5a', '#d87a4a', '#f0a050', '#f8c878']), 0.4 + y / 62 * 4.4 + (H(x >> 2, y >> 2, 120) - 0.5) * 0.3, x, y));
  R.disco(70, 52, 8, hex('#fff0c0')); for (let x = 0; x < 320; x++) { const c = 52 + Math.round(3 * Math.sin(x * 0.05) + 2 * Math.sin(x * 0.12)); for (let y = c; y < 62; y++) R.pset(x, y, rampa(hx(['#8a4a3a', '#a85e40', '#c87a4e']), 1.4 + (y - c < 1 ? 0.8 : 0), x, y)); }
  for (let x = 0; x < 320; x++) { const c = Math.round(sup7(x)); for (let y = c; y < 180; y++) { const d = y - c, ond = Math.sin(x * 0.05 + d * 0.02) * 4, banda = Math.floor((d + ond) / 14), veta = Math.abs(d + ond - 46) < 2.5 + Math.sin(x * 0.2);
    R.pset(x, y, veta ? rampa(hx(['#8a2a10', '#c8502a', '#e8803a']), 1.2 + Math.sin(x * 0.5) * 0.8, x, y) : rampa(ARN, 4.4 - Math.min(4, banda * 0.6 + d * 0.012) + (d < 2 ? 0.6 : 0) + (((d + ond) % 14) < 1 ? -0.5 : 0) + (H(x, y, 121) - 0.5) * 0.7, x, y)); } }
  for (let k = 0; k < 40; k++) { const x = Math.round(H(k, 1, 122) * 319), y = 74 + Math.round(H(k, 2, 122) * 100), r = 1 + Math.round(H(k, 3, 122) * 2); R.disco(x, y, r, hex('#6a5040')); R.pset(x - 1, y - 1, hex('#a88a6a')); }
  // la cueva del gusano, más oscura
  for (let y = 128; y < 180; y++) for (let x = 130; x < 320; x++) { const e = ((x - 228) / 96) ** 2 + ((y - 158) / 26) ** 2; if (e < 1) luz(x, y, hex('#2a1a10'), 0.45 * (1 - e)); }
});
const PASOS7 = [⟨29.7⟩, ⟨30.05⟩, ⟨30.2⟩, ⟨30.75⟩, ⟨31.0⟩, ⟨31.45⟩];
const f7 = (t) => {
  CORTE();
  for (const [y, v, w, ph] of [[30, 3, 40, 0], [38, 5, 30, 170]]) { const cx = ((t * v + ph) % 300) - 40; if (cx > 70 && cx < 230) nubeT(cx, y, w, hx(['#b06a6a', '#d88a7a', '#f0b098'])); }
  ave(120 + Math.cos(t * 0.6) * 30, 30 + Math.sin(t * 0.6) * 5, t, hex('#3a2030'));
  // el gusano: se despierta con los golpes y la cabeza sube hacia el martilleador
  const despierta = tramo(t, ⟨34.55⟩, F8 - 0.1), G = gusanoPts(t, despierta * 0.8);
  for (let i = G.length - 1; i >= 0; i--) { const [x, y] = G[i], r = 9 - (i < 6 ? (6 - i) * 0.6 : 0) - (i > 54 ? (i - 54) * 1.2 : 0), seg = ((i * 0.9 - t * (1 + despierta * 6)) % 1 + 1) % 1;
    R.disco(Math.round(x), Math.round(y), Math.max(2, r) + 1, GUS[0]); R.disco(Math.round(x), Math.round(y), Math.max(2, r), seg < 0.18 ? GUS[1] : GUS[3]); R.disco(Math.round(x - 1), Math.round(y - 2), Math.max(1, r * 0.45), seg < 0.18 ? GUS[2] : GUS[4]); }
  if (despierta > 0) for (let k = 0; k < 14; k++) { const a = H(k, 1, 123) * 6.28 + t * 2, r = 10 + ((t * 20 + k * 4) % 18); luz(G[0][0] + Math.cos(a) * r, G[0][1] + Math.sin(a) * r * 0.6, ARN[5], 0.5 * despierta); }
  // Paul camina con pasos desiguales a la izquierda; cada paso, una onda chica que se apaga
  const p = ruta(t, [[F7, 18, 60], [⟨30.1⟩, 34, 60], [⟨30.35⟩, 34, 60], [⟨30.8⟩, 52, 60], [⟨31.1⟩, 56, 60], [⟨31.5⟩, 70, 60], [⟨32.0⟩, 76, 60]], false);
  for (const tp of PASOS7) { const v = (t - tp) / 0.8; if (v > 0 && v < 1) { const cx = lerp(18, 76, (tp - F7) / 2.5) + 7, cy = sup7(cx); for (let a = 0.15; a < 3.0; a += 0.12) { luz(cx + Math.cos(a) * v * 16, cy + 2 + Math.sin(a) * v * 12, hex('#fffbe8'), 0.85 * (1 - v)); luz(cx + Math.cos(a) * v * 16, cy + 3 + Math.sin(a) * v * 12, hex('#fffbe8'), 0.5 * (1 - v)); } } }
  R.actor(PA.paul, p.x, Math.round(sup7(p.x + 7)), t, { dir: 1, anda: p.mv, sonrisa: t > ⟨30.4⟩ && t < ⟨31.6⟩ });
  // Stilgar clava el martilleador y lo deja golpeando
  const sx = 214, sy = Math.round(sup7(sx + 7)), clava = tramo(t, ⟨31.9⟩, ⟨32.35⟩), mx = 236;
  const rs = R.actor(DR.stilgarDR, sx, sy, t, { dir: 1, sostiene: t > ⟨31.7⟩ && t < ⟨32.6⟩ ? [mx - 1, sy - 16 + Math.round(clava * 8)] : undefined, dedo: t > ⟨33.0⟩ && t < ⟨33.7⟩ });
  const golpea = t > ⟨33.74⟩, ph = golpea ? ((t - ⟨33.74⟩) / 0.55) % 1 : 0, top = Math.round(sy - 20 + clava * 8);
  if (t > ⟨31.6⟩) { R.rect(mx - 1, top, mx + 1, sy + 8, K); R.linea(mx, top, mx, sy + 8, hex('#a8844a')); R.rect(mx - 3, top - 6, mx + 3, top, K); R.rect(mx - 2, top - 5, mx + 2, top - 1, hex('#6a6e7a'));
    const pz = golpea ? Math.round(Math.abs(Math.sin(ph * Math.PI)) * 4) : 0; R.rect(mx - 2, top - 9 - pz, mx + 2, top - 7 - pz, hex('#c8ccd8')); R.pset(mx, top - 10 - pz, K); }
  if (golpea) for (let n = 0; n < 3; n++) { const v = ((t - ⟨33.74⟩) / 0.55 - n) / 2.6; if (v < 0 || v > 1) continue; for (let a = 0.05; a < 3.1; a += 0.02) { const x = mx + Math.cos(a) * v * 200, y = sy + 2 + Math.sin(a) * v * 120; if (y > sup7(x) + 1 && dz(Math.round(x), Math.round(y), 1 - v * 0.7)) { luz(x, y, hex('#fffbe8'), 0.9); luz(x, y + 1, hex('#fff4d0'), 0.6); } } }
  if (golpea && ph < 0.2) for (let k = 0; k < 6; k++) luz(mx - 6 + k * 2.4, sy - 2 - (k % 2) * 2, ARN[5], 0.7);
};

// ═══ 8 · EL MARTILLEADOR DE CERCA (fondo local), al atardecer: el martilleador clavado golpea la arena a compás (salta la
//     arena, se abren anillos); a lo lejos asoma la loma del gusano que viene «from far away» y crece; Stilgar la señala;
//     en «escape it» Paul echa a correr, y en «ride it» Stilgar alza los garfios y sonríe ═══
const MART = capaB(() => {
  for (let y = 0; y < 112; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(hx(['#3a2e6a', '#6a3e7a', '#a85a6a', '#d8784a', '#f0a050', '#f8cc80']), 0.3 + y / 110 * 4.8 + (H(x >> 2, y >> 2, 130) - 0.5) * 0.3, x, y));
  R.disco(96, 100, 12, hex('#fff2c8')); R.disco(96, 100, 10, hex('#ffffff'));
  for (let x = 0; x < 320; x++) { const m = 98 - (x > 180 && x < 240 ? 9 + (x > 192 && x < 226 ? 3 : 0) : 0) - (x > 20 && x < 60 ? 6 : 0); for (let y = m; y < 112; y++) R.pset(x, y, rampa(hx(['#5a2e3a', '#7a3e44', '#9a5a50']), 1.4 + (y - m < 1 ? 0.8 : 0) + ((y - m) % 4 === 0 ? -0.4 : 0), x, y)); }
  for (const [y0, amp, f, fi, base] of [[112, 4, 0.04, 1, 2.6], [124, 6, 0.028, 2.4, 3.0], [138, 5, 0.02, 0.4, 3.4]]) for (let x = 0; x < 320; x++) { const c = Math.round(y0 - amp * (0.5 + 0.5 * Math.sin(x * f + fi))), sl = Math.sin((x + 1) * f + fi) - Math.sin(x * f + fi);
    for (let y = c; y < 180; y++) { const riz = Math.sin(x * 0.18 + (y - c) * 0.9 + Math.sin(x * 0.05) * 3); R.pset(x, y, rampa(ARN, base + (y - c < 1 ? 1.2 : 0) - sl * 40 - (y - c) * 0.02 + (riz > 0.8 ? -0.8 : 0) + (H(x, y, 131) - 0.5) * 0.4, x, y)); } }
  for (let x = 0; x < 320; x++) { const c = 152 + Math.round(3 * Math.sin(x * 0.03)); for (let y = c; y < 180; y++) { const dd = y - c, riz = Math.sin(x * 0.11 + dd * 0.55 + Math.sin(x * 0.03) * 4);
    R.pset(x, y, rampa(ARN, 3.8 + (riz > 0.72 ? -1.3 : riz > 0.45 ? -0.5 : riz < -0.85 ? 0.6 : 0) + (dd < 1 ? 0.8 : 0) + (H(x, y, 132) - 0.5) * 0.5, x, y)); } }
  for (const [x, y, r] of [[40, 170, 4], [150, 174, 3], [300, 166, 5]]) { R.disco(x + 1, y + 1, r, ARN[0]); R.disco(x, y, r, ROCA[3]); R.pset(x - 1, y - 1, ROCA[5]); }
});
const f8 = (t) => {
  MART();
  for (const [y, v, w, ph] of [[34, 2, 54, 0], [48, 4, 40, 120], [66, 7, 32, 260]]) { const cx = ((t * v + ph) % 360) - 40; if (cx < 236 && !(y < 40 && cx < 200)) nubeT(cx, y, w, hx(['#a85a6a', '#d87a6a', '#f8b090'])); }
  { const a = t * 0.5; ave(150 + Math.cos(a) * 30, 44 + Math.sin(a) * 6, t, hex('#2a1a2a')); ave(60 + Math.cos(a * 0.8) * 20, 60 + Math.sin(a) * 4, t + 0.5, hex('#2a1a2a')); }
  // la loma del gusano que se acerca desde el horizonte
  const lu = tramo(t, ⟨35.7⟩, F8 + 5.8), lx = lerp(318, 190, lu), ly = lerp(114, 138, lu), rx = lerp(12, 48, lu), al = lerp(4, 19, lu);
  if (lu > 0) { for (let x = Math.round(lx - rx); x <= lx + rx; x++) { const u = (x - lx) / rx, hh = al * Math.max(0, 1 - u * u) ** 0.7; for (let y = Math.round(ly - hh); y <= ly + 1; y++) R.pset(x, y, rampa(ARN, 3.6 - u * 1.4 + (((x * 3 + y * 5 + Math.floor(t * 12)) % 9) === 0 ? -0.8 : 0), x, y)); }
    for (let k = 0; k < 50; k++) { const v = (t * 1.5 + k / 50) % 1; R.disco(Math.round(lx - rx * 0.2 + v * rx * 1.6 + Math.sin(k) * 5), Math.round(ly - al - v * 22 - (k % 6)), 1 + Math.round(v * 3), (x, y) => mez(R.pget(x, y), hex('#f8d8a8'), 0.45 * (1 - v))); }
    for (let x = Math.round(lx - rx); x <= lx + rx; x++) { const u = (x - lx) / rx; if (u < -0.2) continue; const hh = al * Math.max(0, 1 - u * u) ** 0.7; for (let y = Math.round(ly - hh); y <= ly + 1; y++) luz(x, y, ARN[0], 0.35 * (u + 0.2)); }
    for (let x = Math.round(lx + rx * 0.6); x < Math.min(320, lx + rx + 90); x++) { const v = 1 - (x - lx - rx * 0.6) / (rx * 0.4 + 90); luz(x, ly, ARN[0], 0.6 * v); luz(x, ly + 1, ARN[0], 0.4 * v); luz(x, ly - 1, ARN[5], 0.4 * v); }
    for (let x = Math.round(lx - rx); x <= lx + rx; x++) { const u = (x - lx) / rx, hh = al * Math.max(0, 1 - u * u) ** 0.7; if (hh > 0.5) R.pset(x, Math.round(ly - hh), u < 0 ? ARN[5] : ARN[1]); }
    for (let n = 1; n <= 3; n++) { const d = n * 7 + ((t * 14) % 7); for (let a = 1.75; a < 4.5; a += 0.04) { const x = lx - rx * 0.5 + Math.cos(a) * (rx * 0.6 + d), y = ly + Math.sin(a) * (3 + d * 0.25); if (y > ly - 3) luz(x, y, ARN[5], 0.7 * (1 - n / 4)); } } }
  // Paul y Stilgar en la duna del medio
  const huye = ruta(t, [[⟨39.45⟩, 112, 140], [⟨40.1⟩, 96, 140]], false), garfios = t > ⟨40.38⟩;
  R.actor(PA.paul, huye.x, 140, t, { dir: huye.mv || (t > ⟨39.4⟩ && t < ⟨40.4⟩) ? -1 : 1, anda: huye.mv, sorpresa: (t > ⟨36.3⟩ && t < ⟨37.2⟩) || (t > ⟨40.4⟩ && t < ⟨40.8⟩), dedo: t > ⟨39.42⟩ && t < ⟨39.8⟩, sonrisa: t > ⟨40.8⟩ });
  const rs = R.actor(DR.stilgarDR, 134, 140, t, { dir: 1, dedo: t > ⟨37.4⟩ && t < ⟨38.6⟩, sonrisa: garfios, sostiene: garfios ? [152, 112 - Math.round(tramo(t, ⟨40.38⟩, ⟨40.6⟩) * 4)] : undefined });
  if (garfios) for (const dx of [0, 6]) { const [hx0, hy0] = rs.mano; R.linea(hx0 + dx - 3, hy0 + 12, hx0 + dx + 1, hy0 - 16, K); R.linea(hx0 + dx - 2, hy0 + 12, hx0 + dx + 2, hy0 - 16, hex('#a8844a')); for (const [ax, ay, bx, by] of [[1, -16, 5, -19], [5, -19, 8, -17], [8, -17, 7, -13]]) { R.linea(hx0 + dx + ax, hy0 + ay, hx0 + dx + bx, hy0 + by, hex('#d8dce4')); R.linea(hx0 + dx + ax, hy0 + ay + 1, hx0 + dx + bx, hy0 + by + 1, hex('#6a6e7a')); } if (Math.sin(t * 8 + dx) > 0.3) { R.pset(hx0 + dx + 5, hy0 - 20, hex('#ffffff')); R.pset(hx0 + dx + 4, hy0 - 20, hex('#ffffff')); R.pset(hx0 + dx + 5, hy0 - 21, hex('#ffffff')); } }
  // EL MARTILLEADOR, grande, a la derecha: el pistón golpea a compás, salta la arena y se abren anillos
  const ph = ((t - F8) / 0.55) % 1, pz = Math.round(Math.max(0, Math.cos(ph * Math.PI * 2)) * 9), base = 164, mx = 246;
  for (let n = 0; n < 3; n++) { const v = ((t - F8) / 0.55 - n) % 3 / 3; for (let a = 0; a < 6.28; a += 0.03) { const x = mx + Math.cos(a) * v * 70, y = base + Math.sin(a) * v * 12; if (y > 152 && dz(Math.round(x), Math.round(y), 1 - v)) luz(x, y, ARN[5], 0.6); } }
  for (let i = 0; i < 40; i++) luz(mx - 8 - i * 1.6, base + 1 + i * 0.12, ARN[0], 0.35 * (1 - i / 40));
  R.rect(mx - 5, 84, mx + 5, base + 2, K); for (let y = 85; y < base + 2; y++) R.linea(mx - 4, y, mx + 4, y, (y % 12) < 2 ? hex('#6a6e7a') : rampa(hx(['#4a2e1a', '#7a4e2a', '#a8703e', '#c8905a']), 1.6 + ((y * 7) % 3) * 0.2, mx, y)); R.rect(mx - 4, 85, mx - 3, base + 1, hex('#c8905a')); for (let y = 92; y < base; y += 12) { R.rect(mx - 5, y, mx + 5, y + 1, hex('#8a8e9a')); R.pset(mx - 3, y, hex('#d8dce4')); }
  R.poligono([[mx - 5, base + 1], [mx - 14, base + 6], [mx + 14, base + 6], [mx + 5, base + 1]], (x, y) => rampa(ARN, 2.6 + (y - base) * 0.2, x, y));
  R.rect(mx - 8, 66, mx + 8, 86, K); R.rect(mx - 7, 67, mx + 7, 85, hex('#5a5e6a')); R.rect(mx - 7, 67, mx - 5, 85, hex('#8a8e9a')); R.rect(mx - 7, 76, mx + 7, 77, hex('#3a3e4a')); for (let y = 70; y < 84; y += 3) R.pset(mx + 5, y, hex('#3a3e4a'));
  R.rect(mx - 6, 58 - pz, mx + 6, 66 - pz, K); R.rect(mx - 5, 59 - pz, mx + 5, 65 - pz, hex('#a8acb8')); R.rect(mx - 5, 59 - pz, mx - 3, 65 - pz, hex('#d8dce4')); R.rect(mx - 1, 66 - pz, mx + 1, 66, hex('#c8ccd8'));
  for (let k = 0; k < 4; k++) { R.linea(mx - 6, 67 + k * 4, mx - 10, 65 + k * 4, hex('#6a6e7a')); }
  if (ph < 0.25) for (let k = 0; k < 14; k++) { const a = Math.PI + k / 13 * Math.PI, r = 4 + ph * 50; luz(mx + Math.cos(a) * r * 1.4, base - 1 + Math.sin(a) * r * 0.5, ARN[5], 0.8 * (1 - ph * 4)); }
  for (let k = 0; k < 20; k++) { const v = (t * 0.9 + k / 20) % 1; luz((k * 59 % 320) + v * 40, 176 - (k % 5) - v * 2, ARN[5], 0.5 * (1 - v)); }
};

const efectos = [[0.2, 'pasos'], [⟨1.0⟩, 'whoosh'], [⟨2.9⟩, 'golpecito'], [⟨5.75⟩, 'whoosh'], [⟨6.8⟩, 'brillo'], [⟨12.6⟩, 'toc'], [⟨13.35⟩, 'toc'], [⟨14.15⟩, 'publico'],
  [⟨15.5⟩, 'brillo'], [⟨16.4⟩, 'brillo'], [⟨21.3⟩, 'brillo'], [⟨22.25⟩, 'publico'], [F6 + 0.2, 'pasos'], [⟨28.0⟩, 'pasos'], [⟨32.3⟩, 'golpecito'], [⟨33.75⟩, 'golpecito'], [⟨34.3⟩, 'golpecito'],
  [⟨34.8⟩, 'trueno'], [F8 + 0.1, 'golpecito'], [⟨36.8⟩, 'golpecito'], [⟨37.3⟩, 'trueno'], [⟨38.5⟩, 'golpecito'], [⟨40.4⟩, 'whoosh']];
T.rodar(E, R, [[0, f1], [F2, f2], [F3, f3], [F4, f4], [F5, f5], [F6, f6], [F7, f7], [F8, f8]], { efectos, año: 0 });
'''

E['dr-traicion'] = ('La traición', '''// DR-TRAICION (frases 11–13), sin cartela, año 0. Quince planos; cortan en la palabra de la voz inglesa:
// 1. el pasillo del escudo (interior pasillo general): Yueh entra; el guardia le saluda y se va; mira atrás en «because» y saca
//    la foto de su mujer en «doctor»;
// 2. las habitaciones (ciudadela aposentos), corta en «a man»: Leto le pone la mano en el hombro («trust completely»); en
//    «betrays» se van él y Paul; Yueh mira la foto y la ventana se vuelve la visión de su mujer tras las rejas;
// 3. el panel (interior pasillo panel), corta en «and one night»: la mano baja la palanca en «switches off»; 100 → 0;
// 4. Arrakeen desde el adarve (fondo local), corta en «and in comes»: el escudo se deshace; bajan las naves negras; en
//    «Sardaukar» las grises; un centinela las señala y el otro toca la campana;
// 5. el patio del palacio (fondo local), corta en «the most feared»: desfilan los Sardaukar; en «who supposedly» el
//    abanderado da la vuelta al estandarte: la corona se vuelve el triángulo negro;
// 6. la sala del barón (giedi mesa general), corta en «The duke»: traen a Leto atado y lo sientan al otro extremo; el criado se
//    aparta junto a la silla del fondo; el barón, a doble escala en primer término (desborda su sillón), se eleva flotando en «Baron» con su sombra
//    y los chorros de los suspensores, y brinda;
// 7. la silla (giedi mesa silla), corta en «a huge man»: el barón, a doble escala y delante de la mesa, entra flotando con su
//    sombra y sus suspensores; un guardia se aparta;
//    el bocadillo del diente, verde en «poison gas»;
// 8. la mesa de cerca (fondo local), corta en «so he can»: las manos atadas; en «bites down» tiembla todo y entra el gas;
// 9. la bóveda (fondo local), corta en «the Baron rises»: el barón, enorme, sube y sale por el óculo; la niebla se traga a los
//    guardias;
// 10. la torre desde fuera (fondo local), corta en «and Leto dies»: baja el estandarte, se apagan las ventanas verdes, el
//     halcón vuela hacia las lunas en «the planet»;
// 11. el desierto profundo de noche (fondo local: Arrakeen arde en el horizonte), corta en «Paul and his mother»: el
//     ornitóptero los deja y vuelve a la ciudad; se sueltan en «escape» y corren hacia la izquierda;
// 12. la estación (interior estacion general), corta en «and the next day»: alarma en «find them»; Duncan desenvaina;
// 13. la puerta (interior estacion puerta), corta en «who had been»: Duncan y Paul («older brother»); Jessica se lo lleva;
// 14. la arena de cerca (fondo local), corta en «So in one night»: la luz pasa de la noche al día; la mano coge el anillo en «heir»;
// 15. al amanecer junto a la peña (fondo local), corta en «his father»: Paul sale de la destiltienda; el halcón, el castillo y
//     los estandartes se deshacen en el cielo; Jessica sale, llega y le pone la mano en el hombro en «his mother».''', W('dr-traicion', COMUN + TRAICION))

E['dr-fremen'] = ('Los Fremen', '''// DR-FREMEN (frases 14–15), sin cartela, año 0. Ocho planos; cortan en la palabra de la voz inglesa:
// 1. el cañón de roca (fondo local): asoman los Fremen por los bordes en «find them»; Stilgar salta a la peña en «Stilgar»;
// 2. la peña alta (fondo local), corta en «and among»: Chani se baja el velo en «Chani»; el bocadillo del sueño de Paul;
// 3. la sala común (sietch sala general), corta en «and to be accepted»: el corro del duelo de lejos; chocan en «Jamis» y
//    «knife»; en «he wins» Jamis sale por detrás de la columna; todos alzan los brazos;
// 4. la cresta de noche (fondo local), corta en «And that night»: Paul sube solo a la cresta (la hoguera Fremen lejos);
//    saca el cuchillo en «understands»; el ratoncito; la lágrima en «kill a man»; guarda el cuchillo y mira atrás;
// 5. la cueva del mural (fondo local), corta en «while the Fremen»: la anciana señala la figura del mural; en «for him» se
//    vuelven todos hacia Paul, que se enciende como ella;
// 6. el paso sin ritmo (planeta desierto general, ocaso), corta en «The Fremen teach»: Stilgar camina a saltos; le corrige
//    en «without rhythm»; las huellas de Paul salen desiguales en «uneven steps»;
// 7. la duna en corte (fondo local), corta en «so the worms»: las ondas de los pasos no llegan al gusano; el martilleador
//    se clava en «plant a thumper», golpea en «pounds» y el gusano se despierta;
// 8. el martilleador de cerca (fondo local), corta en «and calls a worm»: la loma llega de lejos; Paul corre en «escape it»
//    y Stilgar alza los garfios en «ride it».''', W('dr-fremen', COMUN + FREMEN))
