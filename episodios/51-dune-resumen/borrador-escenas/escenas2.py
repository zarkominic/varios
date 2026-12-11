# Borrador de escenas del ep51 (grupo S2): dr-arrakis y dr-agua, con el movimiento ya hecho.
# Los instantes se escriben como ⟨segundos de la escena⟩ y se traducen aquí a en('marca', fracción) con las marcas reales.
import re

MARCAS = {
    'dr-arrakis': [('arrakis', 0.5, 27.663), ('llegada', 28.063, 55.298), ('traje', 55.698, 76.192)],
    'dr-agua': [('fijate2', 0.2, 29.644)],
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


# ── lo común a las dos escenas: utilidades de dibujo ─────────────────────────────────────────────────────────────────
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
'''

# ── el plano final de dr-arrakis (la sala común del sietch): lo usa también dr-agua para congelarlo ──
SALA15 = r'''
// ═══ 15 · LA SALA COMÚN (sietch sala general): Stilgar vierte el agua de la tribu en la alberca; todos alzan las manos ═══
const sala15 = (t, Q) => {
  const o = { encuadre: 'sala' }, g = T.sietch(R, t, o), S = g.suelo ?? 152;
  const u = tramo(t, Q.p + 0.1, Q.llega), x = Math.round(lerp(28, 150, u)), anda = u > 0 && u < 1;
  const alza = tramo(t, Q.alza - 0.5, Q.alza), vierte = tramo(t, Q.alza + 0.1, Q.alza + 0.9) - tramo(t, Q.muertos + 0.5, Q.muertos + 0.9);
  const triste = t > Q.muertos && t < Q.tribu, arriba = t > Q.tribu;
  // la tribu alrededor de la alberca, en corro (los de los lados miran al centro)
  R.actor(DR.kynesDR, 40, S, t, { dir: 1, triste, brazos: arriba });
  R.actor(PA.fremen, 70, S - 2, t, { dir: 1, triste, brazos: arriba && t > Q.tribu + 0.15, habla: t < Q.p + 1.5 && Math.sin(t * 8) > 0 });
  R.actor(DR.jamisDR, 100, S, t, { dir: 1, triste, brazos: arriba && t > Q.tribu + 0.3 });
  R.actor(PA.fremenMujer, 196, S - 1, t, { dir: -1, triste, brazos: arriba && t > Q.tribu + 0.1, sonrisa: arriba });
  R.actor(PA.fremen, 224, S, t, { dir: -1, triste, brazos: arriba && t > Q.tribu + 0.25, pal: pl({ H: '#5a4a3a' }) });
  // Stilgar llega hasta la alberca con el frasco, lo alza y vierte el agua
  const s = R.actor(DR.stilgarDR, x, S, t, { dir: 1, anda, sostiene: u >= 1 ? [x + 17, Math.round(132 - 16 * alza)] : true, triste: triste && vierte <= 0, brazos: arriba && vierte <= 0.05 });
  if (!(arriba && vierte <= 0.05)) { const [mx, my] = s.mano, inc = vierte;
    // el frasco de cuero con su tapón de latón, que se inclina al verter
    const fx = mx + Math.round(inc * 2), fy = my - 3;
    R.rect(fx - 2, fy - 3, fx + 2, fy + 3, K); R.rect(fx - 1, fy - 2, fx + 1, fy + 2, hex('#8a5a30')); R.pset(fx - 1, fy - 2, hex('#c8904a'));
    R.rect(fx + (inc > 0.3 ? 2 : 0), fy - 5, fx + (inc > 0.3 ? 3 : 1), fy - 4, hex('#d8b040'));
    if (inc > 0.3) for (let k = 0; k < 9; k++) { const py = fy - 4 + k, px = fx + 4 + Math.round(k * 0.5); R.pset(px, py, ((k + Math.floor(t * 20)) % 3) ? hex('#6ab4f0') : hex('#d8f0ff')); }
    if (inc > 0.3) for (let a = 0; a < 6.28; a += 0.3) { const r = 2 + ((t * 6) % 4); luz(fx + 8 + Math.cos(a) * r * 1.8, 118 + Math.sin(a) * r * 0.5, hex('#d8f4ff'), 0.7); } }
  // los anillos de agua que tintinean en la cuerda de Stilgar
  if (arriba) for (let k = 0; k < 3; k++) luz(x + 6 + k * 2, S - 9 + ((Math.floor(t * 12) + k) % 2), hex('#ffe080'), 0.9);
  T.sietchDelante(R, t, o);
};
'''

ARRAKIS = r'''
const P2 = ⟨6.20⟩, P3 = ⟨10.36⟩, P4 = ⟨16.36⟩, P5 = ⟨21.50⟩, P6 = ⟨28.06⟩, P7 = ⟨32.40⟩, P8 = ⟨37.34⟩, P9 = ⟨41.80⟩, P10 = ⟨47.14⟩, P11 = ⟨51.72⟩, P12 = ⟨55.70⟩, P13 = ⟨61.42⟩, P14 = ⟨67.98⟩, P15 = ⟨71.80⟩;
const FIN = E.duracion;

// ═══ 1 · EL SALÓN DEL EMPERADOR (fondo local): Shaddam en silueta contra el ventanal; Irulan baja con el pergamino ═══
const P1C = hx(['#0a070c', '#140c14', '#1e141c', '#2a1c24', '#38262c', '#4c3436', '#664642', '#865e50', '#aa7c60', '#d0a274', '#f0cc98']);
const MARM = hx(['#1a1218', '#281c22', '#36262c', '#463238', '#5a4044', '#74544e', '#967058', '#bc9264', '#e0b878']);
const ALF = hx(['#2a080c', '#4a1014', '#6a1a1e', '#8a2628', '#a83a30']);
const VENT = hx(['#c87a4a', '#e09a5a', '#f2bc78', '#fadca4', '#fff2d4', '#fffaf0']);
const ORO = hex('#c8a040'), OROL = hex('#f0d070'), OROS = hex('#7a5a24');
const enVentana = (x, y) => (y >= 56 && y <= 100 && x >= 122 && x <= 198) || (y < 56 && (x - 160) ** 2 + (y - 56) ** 2 <= 38 * 38);
const SALON = capa(() => {
  const topL = (x) => 10 * x / 80, botL = (x) => 180 - 72 * x / 80;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const xs = x < 160 ? x : 319 - x, lado = xs < 80, tex = (H(x >> 1, y >> 1, 5) - 0.5) * 0.6;
    const luzV = 3.4 * Math.exp(-(((x - 160) / 70) ** 2 + ((y - 60) / 60) ** 2));
    let c;
    if (!lado && y >= 10 && y <= 108) {   // muro del fondo
      if (enVentana(x, y)) { const v = (y - 18) / 82 * 4.6; c = rampa(VENT, 5 - v + (H(x >> 2, y >> 2, 3) - 0.5) * 0.4, x, y); }
      else { const fila = Math.floor((y - 10) / 7), j = (y - 10) % 7 === 0 || (x + fila * 9) % 18 === 0; c = rampa(P1C, 2.6 + luzV + tex - (j ? 1.2 : 0), x, y); }
    } else if (lado && y >= topL(xs) && y <= botL(xs)) {   // muros laterales en perspectiva
      const v = (y - topL(xs)) / (botL(xs) - topL(xs)), d = 80 / (90 - xs), j = (v * 13) % 1 < 0.08 * d || ((d * 6) % 1) < 0.05;
      c = rampa(P1C, 1.3 + xs / 80 * 1.6 + luzV * 0.6 + tex - (j ? 0.9 : 0), x, y);
    } else if (y < 12 || (lado && y < topL(xs))) {   // techo artesonado
      const cof = ((x >> 4) + (y >> 2)) & 1; c = rampa(P1C, 0.6 + cof * 0.5 + luzV * 0.3, x, y);
    } else {   // suelo de mármol en perspectiva (fuga 160, 36) con la alfombra y el reflejo del ventanal
      const dy = y - 36, u = (x - 160) / dy * 40, w = 2400 / dy, ch = ((Math.floor(u / 9) + Math.floor(w / 2.2)) & 1);
      const vena = Math.sin(u * 0.4 + w * 1.3 + H(x >> 2, y >> 1, 2) * 3) > 0.92 ? 0.8 : 0;
      if (Math.abs(u) < 9.5) { const borde = Math.abs(u) > 8.2, rombo = (Math.abs((u * 2) % 6) + Math.abs((w * 3) % 6)) < 3.2;
        c = borde ? (dz(x, y, 0.5) ? ORO : OROS) : rampa(ALF, 2.2 + (rombo ? 1.2 : 0) + Math.exp(-(((y - 120) / 50) ** 2)) * 0.8 + tex, x, y); }
      else c = rampa(MARM, 2.2 + ch * 1.1 + vena + 2.4 * Math.exp(-((u / 16) ** 2)) * (1 - (y - 108) / 140) + tex, x, y);
    }
    R.pset(x, y, c);
  }
  // el ventanal: el cielo de Kaitain con un gigante gaseoso, y la tracería
  discoT(184, 40, 12, (X, Y) => rampa(hx(['#b89ab8', '#d0b4c8', '#e8d0d8', '#fff0f0']), 3 - Math.hypot(X - 180, Y - 36) / 6 + (((Y + 2) >> 2) & 1) * 0.5, X, Y));
  for (let x = 166; x <= 202; x++) { if (enVentana(x, 42)) R.pset(x, 42 + Math.round((x - 184) * 0.12), hex('#f8e8e0')); }
  for (const x of [141, 160, 179]) R.rect(x - 1, 18, x, 100, hex('#1a1016'));
  for (const y of [64, 82]) R.rect(122, y, 198, y + 1, hex('#1a1016'));
  for (let a = Math.PI; a <= Math.PI * 2; a += 0.004) for (const r of [38, 37, 26]) R.pset(Math.round(160 + Math.cos(a) * r), Math.round(56 + Math.sin(a) * r), hex('#1a1016'));
  // dos estandartes del emperador a los lados del ventanal: rojo oscuro con un león de oro (un símbolo)
  for (const bx of [92, 212]) { R.rect(bx - 1, 18, bx + 17, 19, OROS); R.poligono([[bx, 20], [bx + 16, 20], [bx + 16, 84], [bx + 8, 78], [bx, 84]], (X, Y) => rampa(hx(['#3a1012', '#5a1a1c', '#7a2a2a', '#9a3a34']), 1.6 + ((X - bx) % 6 < 2 ? 0.8 : 0) + (H(X, Y, 1) - 0.5) * 0.4, X, Y));
    discoT(bx + 8, 44, 4, ORO); R.rect(bx + 5, 48, bx + 11, 56, ORO); R.rect(bx + 6, 56, bx + 7, 60, ORO); R.rect(bx + 10, 56, bx + 11, 60, ORO); R.pset(bx + 7, 43, OROS); R.pset(bx + 12, 47, OROL); R.rect(bx, 66, bx + 16, 66, ORO); }
  // la tarima: tres escalones con canto de oro
  for (const [x0, x1, y0] of [[104, 216, 112], [114, 206, 106], [124, 196, 100]]) { R.rect(x0, y0, x1, y0 + 5, MARM[2]); R.rect(x0, y0, x1, y0, ORO); R.rect(x0, y0 + 1, x1, y0 + 1, MARM[5]); for (let x = x0; x <= x1; x += 9) R.pset(x, y0 + 3, MARM[1]); }
  // el trono: dos postes y un arco de puntas (abierto: se ve el ventanal por detrás), el asiento y los brazos
  for (const px of [143, 174]) { R.rect(px, 52, px + 3, 100, hex('#140a10')); R.rect(px, 52, px, 100, OROS); }
  R.poligono([[143, 54], [150, 46], [154, 52], [160, 40], [166, 52], [170, 46], [177, 54], [177, 57], [143, 57]], hex('#140a10'));
  R.linea(143, 54, 150, 46, OROS); R.linea(150, 46, 154, 52, OROS); R.linea(154, 52, 160, 40, ORO); R.linea(160, 40, 166, 52, ORO); R.linea(166, 52, 170, 46, OROS); R.linea(170, 46, 177, 54, OROS);
  R.rect(140, 90, 180, 99, hex('#140a10')); R.rect(140, 90, 180, 90, OROS); R.rect(138, 84, 142, 99, hex('#1e1018')); R.rect(178, 84, 182, 99, hex('#1e1018'));
  // las columnas del salón (dos cercanas a contraluz, dos medias y dos lejanas con estrías y capitel de oro)
  const col = (cx, w, y0, y1, lejos) => { for (let y = y0; y <= y1; y++) for (let x = cx - w; x <= cx + w; x++) { const s = (x - cx) / w, estria = Math.abs(((x - cx + w) % 3)) === 0;
    R.pset(x, y, lejos ? rampa(MARM, 3.2 + (s > 0 ? -s : 0) * 1.6 + (estria ? -0.7 : 0) + Math.exp(-(((x - 160) / 60) ** 2)) * 1.2, x, y) : rampa(P1C, 0.8 + (s < -0.6 ? 1 : 0), x, y)); }
    if (lejos) { R.rect(cx - w - 2, y0, cx + w + 2, y0 + 3, ORO); R.rect(cx - w - 2, y0 + 3, cx + w + 2, y0 + 3, OROS); R.rect(cx - w - 2, y1 - 3, cx + w + 2, y1, OROS); R.rect(cx - w - 2, y1 - 3, cx + w + 2, y1 - 3, ORO); } };
  col(68, 3, 16, 120, true); col(252, 3, 16, 120, true); col(42, 6, 8, 146, true); col(278, 6, 50, 146, true); col(9, 9, 0, 179, false); col(311, 9, 0, 179, false);
  R.rect(270, 46, 286, 50, OROS);
  // los braseros de bronce junto a la tarima
  for (const bx of [96, 224]) { R.linea(bx - 4, 112, bx, 100, OROS); R.linea(bx + 4, 112, bx, 100, OROS); R.linea(bx, 112, bx, 100, OROS); R.poligono([[bx - 7, 96], [bx + 7, 96], [bx + 4, 101], [bx - 4, 101]], ORO); R.rect(bx - 7, 96, bx + 7, 96, OROL); }
});
const cortesano = (x, y, t, c, k) => { const b = Math.sin(t * 2 + k) > 0.6 ? 1 : 0; R.rect(x, y - 6 + b, x + 2, y, c); R.rect(x, y - 8 + b, x + 2, y - 7 + b, hex('#d8b090')); R.pset(x + (Math.sin(t * 1.3 + k) > 0 ? 2 : 0), y - 8 + b, K); };
const llama = (x, y, t, s = 1) => { for (let k = 0; k < 9 * s; k++) { const a = H(k, Math.floor(t * 12), 4), hgt = (3 + a * 5) * s; R.pset(Math.round(x + (a - 0.5) * 5 * s), Math.round(y - hgt * ((k % 3) / 3 + 0.3)), k % 3 === 0 ? hex('#fff0a0') : k % 3 === 1 ? hex('#ffb040') : hex('#e8602a')); }
  for (let a = 0; a < 6.28; a += 0.4) luz(x + Math.cos(a) * 9 * s, y - 3 + Math.sin(a) * 6 * s, hex('#ffb060'), 0.18); };
const p1 = (t) => {
  SALON();
  // el haz de luz del ventanal sobre el suelo, con polvo
  R.poligono([[124, 101], [196, 101], [238, 179], [84, 179]], (x, y) => { const c = R.pget(x, y); return dz(x, y, 0.35 - (y - 100) / 300) ? mez(c, hex('#ffe0a0'), 0.3) : c; });
  for (let k = 0; k < 26; k++) { const x = 100 + H(k, 1, 7) * 120 + Math.sin(t * 0.7 + k) * 6, y = 40 + ((H(k, 2, 7) * 130 + t * 4) % 130); if (y > 60 && Math.abs(x - 160) < 30 + (y - 60) * 0.5) luz(x, y, hex('#fff4c0'), 0.7); }
  // los estandartes laterales que se mecen con la corriente
  for (const [bx, k] of [[52, 0], [256, 1]]) { const sw = Math.sin(t * 1.4 + k * 2) * 1.5; R.rect(bx - 1, 58, bx + 13, 59, OROS);
    R.poligono([[bx, 60], [bx + 12, 60], [bx + 12 + sw, 104], [bx + 6 + sw, 99], [bx + sw, 104]], (X, Y) => rampa(hx(['#2a0a0c', '#4a1418', '#6a2024', '#8a302e']), 1.4 + ((X - bx) % 5 < 2 ? 0.7 : 0), X, Y));
    discoT(bx + 6 + sw * 0.4, 76, 3, ORO); }
  for (const bx of [96, 224]) llama(bx, 95, t);
  // los cortesanos diminutos que cuchichean junto a los muros
  [[74, 118], [80, 116], [238, 117], [244, 119], [62, 126]].forEach(([x, y], k) => cortesano(x, y, t, k % 2 ? hex('#5a3a6a') : hex('#3a4a6a'), k));
  // la guardia Sardaukar al pie de la tarima, con sus lanzas
  for (const [x, d] of [[98, 1], [208, -1]]) { R.linea(x + (d > 0 ? 13 : 1), 88, x + (d > 0 ? 13 : 1), 120, hex('#8a8a94')); R.rect(x + (d > 0 ? 12 : 0), 85, x + (d > 0 ? 14 : 2), 88, hex('#d8d8e0')); R.actor(DR.sardaukarDR, x, 121, t, { dir: d, sorpresa: false }); }
  // Shaddam IV, en silueta contra la luz, en lo alto del trono: con la mano manda bajar a su hija y al final ríe
  const manda = t > 0.5 && t < 1.8, ojos = tramo(t, ⟨5.38⟩, ⟨5.6⟩);
  silueta(() => R.actor(PA.shaddam, 153, 100, t, { dir: -1, dedo: manda || t > ⟨5.20⟩ }), 138, 66, 182, 101, hex('#160a12'), hex('#ffe0a0'));
  if (ojos > 0) { R.pset(156, 81, hex('#ff3a2a')); R.pset(159, 81, hex('#ff3a2a')); }
  // Irulan baja de la tarima con el pergamino, se lo da a Leto en «gives», se inclina y vuelve
  const baja = tramo(t, 0.4, ⟨2.90⟩), vuelve = tramo(t, ⟨4.30⟩, P2 + 0.2), da = ⟨3.00⟩;
  const ix = Math.round(lerp(lerp(166, 128, baja), 160, vuelve)), iy = Math.round(lerp(lerp(118, 160, baja), 126, vuelve));
  const ir = R.actor(PA.irulan, ix, iy, t, { dir: vuelve > 0 ? 1 : -1, anda: (baja > 0 && baja < 1) || (vuelve > 0 && vuelve < 1), sostiene: t < da + 0.1 ? true : undefined, sonrisa: t > da && t < ⟨4.4⟩ });
  if (t < da + 0.1) rollo(ir.mano[0] - 2, ir.mano[1]);
  // Gurney detrás de Leto; Leto recibe el pergamino, lo mira y en «trap» el sello se enciende
  R.actor(DR.gurneyDR, 76, 168, t, { dir: 1, enfado: t > ⟨5.5⟩, habla: t > ⟨1.0⟩ && t < ⟨1.8⟩ });
  const tiene = t >= da + 0.1, trampa = tramo(t, ⟨5.38⟩, ⟨5.7⟩);
  const le = R.actor(PA.leto, 102, 164, t, { dir: 1, sostiene: t > da - 0.3 ? true : undefined, sorpresa: t > ⟨5.38⟩, sonrisa: t > da + 0.2 && t < ⟨5.2⟩ });
  if (tiene) rollo(le.mano[0] + 2, le.mano[1] - Math.round(trampa * 2), trampa);
  // dos guardias cercanos a contraluz, a los lados
  R.actor(DR.sardaukarDR, 18, 180, t, { dir: 1 }); R.actor(DR.sardaukarDR, 288, 180, t, { dir: -1 });
};

// ═══ 2 · CALADAN (castillo general): Leto lee la orden bajo la lluvia; en «leave Caladan» despegan las fragatas de la casa ═══
const P2N = [[132, 84, -1], [106, 86, -1], [150, 88, -1]];
const p2 = (t) => {
  const o = {}, g = T.caladan(R, t, o), S = g.suelo ?? 152;
  // las fragatas despegan del puerto de la bahía, detrás del islote, y se van entre las nubes
  P2N.forEach(([x0, y0], k) => { const a = ⟨7.42⟩ - 0.6 + k * 0.6, v = (t - a) / 2.4; if (v <= 0) return;
    const vv = v * v * 0.5 + v * 0.5, x = x0 - 82 * vv, y = y0 - 44 * vv; if (x < -40 || y < 24) return;
    for (let j = 1; j < 9; j++) { const w = vv - j * 0.05; if (w < 0) break; luz(x0 - 82 * w + 6, y0 - 44 * w + 3, hex('#d8e0e0'), 0.5 - j * 0.05); }
    naveAt(x, y, 0.42 + 0.3 * Math.min(1, v), t, -1, { empuje: 1 }); });
  // Duncan pasa con una caja para la mudanza y la deja junto al barril
  const d = tramo(t, P2 + 0.1, ⟨8.6⟩), dx = Math.round(lerp(236, 170, d));
  if (d < 1) { const r = R.actor(PA.duncan, dx, S, t, { dir: -1, anda: d > 0, sostiene: true }); const [mx, my] = r.mano; R.rect(mx - 6, my - 6, mx + 3, my + 2, K); R.rect(mx - 5, my - 5, mx + 2, my + 1, hex('#9a6a3a')); R.rect(mx - 5, my - 2, mx + 2, my - 2, hex('#6a4424')); }
  else { R.rect(186, S - 8, 195, S, K); R.rect(187, S - 7, 194, S - 1, hex('#9a6a3a')); R.rect(187, S - 4, 194, S - 4, hex('#6a4424')); R.actor(PA.duncan, 170, S, t, { dir: -1, dedo: t > ⟨9.28⟩ && t < ⟨9.9⟩, sonrisa: true }); }
  // la familia en el paseo: Paul mira las naves (sorpresa), Jessica pregunta, Leto lee y en «Arrakis» señala el cielo
  R.actor(PA.paul, 52, S, t, { dir: t > ⟨7.2⟩ ? -1 : 1, sorpresa: t > ⟨7.6⟩ && t < ⟨9.0⟩, dedo: t > ⟨8.1⟩ && t < ⟨8.9⟩ });
  R.actor(PA.jessica, 80, S, t, { dir: t > ⟨7.7⟩ ? -1 : 1, habla: t > ⟨6.82⟩ && t < ⟨7.6⟩ && Math.sin(t * 9) > 0 });
  const se = t > ⟨9.28⟩ - 0.1; const le = R.actor(PA.leto, 112, S, t, { dir: -1, sostiene: se ? undefined : true, dedo: se, habla: se && t < ⟨10.0⟩ && Math.sin(t * 8) > 0 });
  if (!se) rollo(le.mano[0] - 3, le.mano[1] - 1);
  T.caladanDelante(R, t, o);
};

// ═══ 3 · EL GLOBO (planeta orbita globo): en «sand» el globo se vuelve de arena; «never rains», la gota tachada; la mano
//     de Leto toca el globo en «spice» y brilla la especia ═══
const p3 = (t) => {
  const toca = ⟨14.98⟩, gira = 0.5 + 0.22 * (t - P3) + 2.2 * tramo(t, toca, toca + 0.9);
  const o = { encuadre: 'orbita', camara: 'globo', arena: tramo(t, ⟨10.90⟩, ⟨11.88⟩), t0: P3, giro: gira };
  T.planeta(R, t, o);
  // «where it never rains»: una gota que cae y una cruz roja encima
  const lg = tramo(t, ⟨12.18⟩ - 0.15, ⟨12.18⟩ + 0.2), lx = tramo(t, ⟨12.66⟩, ⟨12.92⟩);
  if (lg > 0) { const gy = 108 - Math.round((1 - lg) * 8);
    discoT(236, 108, 15, (x, y, d) => (d > 0.88 ? K : rampa(hx(['#2e2018', '#4a3628', '#5e4836']), 2.2 - d * 2, x, y)));
    R.poligono([[236, gy - 11], [242, gy - 1], [243, gy + 3], [240, gy + 7], [232, gy + 7], [229, gy + 3], [230, gy - 1]], K);
    R.poligono([[236, gy - 9], [241, gy - 1], [242, gy + 3], [239, gy + 6], [233, gy + 6], [230, gy + 3], [231, gy - 1]], (x, y) => rampa(hx(['#1e5aa8', '#3a86d8', '#6ab4f0', '#bce4ff']), 2.6 - (x - 231) * 0.18 - (y - gy) * 0.08, x, y));
    R.pset(233, gy + 1, hex('#ffffff')); R.pset(233, gy + 2, hex('#e0f4ff')); R.pset(234, gy - 1, hex('#e0f4ff')); }
  if (lx > 0) { for (let k = -2; k <= 2; k++) for (let a = 0; a < 6.28; a += 0.03) R.pset(Math.round(236 + Math.cos(a) * (13 + k * 0.5)), Math.round(108 + Math.sin(a) * (13 + k * 0.5)), Math.abs(k) === 2 ? K : hex('#e83a2a'));
    const n = Math.round(lx * 11); for (let i = -n; i <= n; i++) for (let w = -1; w <= 1; w++) R.pset(Math.round(236 + i * 0.7 + w), Math.round(108 + i * 0.7 - w), Math.abs(w) === 1 && Math.abs(i) > n - 1 ? K : hex('#e83a2a')); }
  // la especia: un brillo naranja y azul en la arena del globo, con motas que suben
  const sp = tramo(t, toca, toca + 0.3);
  if (sp > 0) { const px = 150, py = 92; for (let a = 0; a < 6.28; a += 0.2) { const r = 2 + sp * 4 + Math.sin(t * 6) * 1; luz(px + Math.cos(a) * r, py + Math.sin(a) * r * 0.8, hex('#ff9a3a'), 0.7); }
    discoT(px, py, 2, hex('#ffd080')); R.pset(px, py, hex('#ffffff'));
    for (let k = 0; k < 10; k++) { const v = ((t - toca) * 0.6 + H(k, 1, 3)) % 1; luz(px + Math.sin(k * 2 + t * 2) * 6, py - v * 26, k % 3 ? hex('#ffb050') : hex('#7ab0ff'), 0.9 * (1 - v)); } }
  // la mano de Leto baja desde arriba y toca el pivote del globo en «spice»
  const baja = tramo(t, ⟨13.30⟩, toca - 0.05) - tramo(t, FIN, FIN), sube = tramo(t, ⟨15.9⟩, P4 + 0.3), off = Math.round(46 * (1 - baja) + 30 * sube);
  if (off < 44) T.brazo(R, 199, -2 - off, 190, 39 - off, '#2e6a4a', -1, { codo: [198, 18 - off] });
  T.planetaDelante(R, t, o);
};

// ═══ 4 · LA ESPECIA (fondo local): la flota entra en la bodega de una nave de la Cofradía envuelta en polvo naranja, y en
//     «travel between the stars» la nave pliega el espacio y desaparece en un anillo de luz ═══
const NEB = hx(['#05040a', '#0a0816', '#141024', '#24142c', '#3e1c2e', '#62282a', '#8e3e28', '#c0642c', '#e89a46', '#ffd080']);
const ESPACIO = capa(() => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const n = H(x >> 2, y >> 2, 11) * 0.45 + H(x >> 3, y >> 3, 12) * 0.35 + H(x >> 4, y >> 4, 13) * 0.2;
    const banda = Math.exp(-(((y - 30 - x * 0.42) / 46) ** 2)), nube2 = Math.exp(-(((x - 250) / 60) ** 2 + ((y - 150) / 30) ** 2));
    R.pset(x, y, rampa(NEB, 1.2 + banda * (2.6 + n * 4.4) + nube2 * 2.2 * n, x, y));
  }
  for (let k = 0; k < 260; k++) { const x = Math.floor(H(k, 1, 21) * 320), y = Math.floor(H(k, 2, 21) * 180); R.pset(x, y, k % 5 ? hex('#a8a8c8') : hex('#ffffff')); }
  // Arrakis pequeño y lejos, abajo a la izquierda
  discoT(44, 142, 15, (X, Y, r) => rampa(hx(['#3a2014', '#6a3a1e', '#a8683a', '#d8a060', '#f0c88a']), 3.6 - (X - 38) * 0.08 - (Y - 136) * 0.07 - r * 1.2 + (((Y * 3 + X) >> 3) & 1) * 0.3, X, Y));
  for (let a = 0; a < 6.28; a += 0.03) luz(44 + Math.cos(a) * 16, 142 + Math.sin(a) * 16, hex('#f0b070'), 0.25);
});
const CASCO = hx(['#141012', '#241e1e', '#3a302c', '#54463c', '#76624e', '#9c8464', '#c4aa80']);
const nodriza = (x0, y, t, salto) => {   // la nave de la Cofradía: un casco largo de bronce viejo con costillas y ventanas
  const L = 180, rr = 15, x1 = x0 + L;
  for (let x = Math.round(x0); x <= x1; x++) { const u = x - x0, cap = u < rr ? Math.sqrt(Math.max(0, rr * rr - (rr - u) ** 2)) : u > L - rr * 1.6 ? Math.sqrt(Math.max(0, 1 - ((u - (L - rr * 1.6)) / (rr * 1.6)) ** 2)) * rr : rr;
    for (let dy = -Math.round(cap); dy <= Math.round(cap); dy++) { const yy = Math.round(y + dy), s = dy / rr; let v = 4.6 - (s + 0.3) * 2.2 - Math.abs(s) ** 3 * 1.5 + (H(x >> 1, yy, 31) - 0.5) * 0.5;
      if (u % 14 === 0) v -= 1.4; if (u % 14 === 1) v += 0.8; v += (H(Math.floor(u / 7), Math.floor((dy + 20) / 5), 32) - 0.5) * 0.9; if (dy > 5 && dy < 9) v -= 0.7; if (Math.abs(dy) === Math.round(cap)) v = 0; R.pset(x, yy, rampa(CASCO, v, x, yy)); } }
  // el lomo con sus torretas y antenas
  for (let u = 30; u < L - 30; u += 26) { caja(x0 + u, y - rr - 3, x0 + u + 9, y - rr, CASCO[2]); R.pset(Math.round(x0 + u + 1), y - rr - 3, CASCO[5]); R.linea(Math.round(x0 + u + 5), y - rr - 3, Math.round(x0 + u + 5), y - rr - 8, CASCO[4]); R.pset(Math.round(x0 + u + 5), y - rr - 9, Math.floor(t * 2 + u) % 2 ? hex('#ff6a3a') : hex('#6a2a1a')); }
  // la boca de la bodega (a la izquierda) con sus luces, y las hileras de ventanas
  discoT(x0 + 6, y, 9, (X, Y) => ((X - x0 - 6) * (X - x0 - 6) / 30 + ((Y - y) ** 2) / 81 <= 1 ? (dz(X, Y, 0.3) ? hex('#1a2a3a') : hex('#06080e')) : null));
  for (let k = 0; k < 4; k++) R.pset(x0 + 4 + k, y - 6 + k * 4, Math.floor(t * 4 + k) % 2 ? hex('#7ac8ff') : hex('#2a5a8a'));
  for (let u = 22; u < L - 20; u += 4) for (const dy of [-6, 4]) R.pset(Math.round(x0 + u), y + dy, H(u, dy, 3) > 0.25 ? (Math.sin(t * 2 + u) > -0.8 ? hex('#ffd07a') : hex('#a8702a')) : CASCO[1]);
  // el halo de especia que lo envuelve (late)
  const p = 0.5 + 0.5 * Math.sin(t * 3) + salto * 2;
  for (let k = 0; k < 140; k++) { const u = H(k, 1, 41) * L, a = H(k, 2, 41) * 6.28, d = rr + 2 + H(k, 3, 41) * 5 * p; luz(x0 + u, y + Math.sin(a) * d, k % 4 ? hex('#ff9a3a') : hex('#ffe0a0'), 0.45 + 0.2 * Math.sin(t * 5 + k)); }
};
const p4 = (t) => {
  ESPACIO();
  estrellas(t, 40, 0, 0, 320, 180, 77, hx(['#5a5a7a', '#b8b8d8', '#ffffff']));
  const pliega = tramo(t, ⟨19.84⟩, ⟨20.42⟩), anillo = tramo(t, ⟨19.36⟩, ⟨20.0⟩) * (1 - tramo(t, ⟨20.6⟩, ⟨21.1⟩)), destello = Math.max(0, 1 - Math.abs(t - ⟨20.42⟩) / 0.25);
  const ax = 294, ay = 98, x0 = 64 + 250 * pliega * pliega;
  // el anillo del pliegue: se abre delante de la nave
  if (anillo > 0) for (let r = 1; r < 22 * anillo; r++) for (let a = 0; a < 6.28; a += 1.2 / r) { const x = Math.round(ax + Math.cos(a) * r * 0.55), y = Math.round(ay + Math.sin(a) * r);
    const borde = r > 22 * anillo - 3; if (borde || dz(x, y, 0.25 + 0.4 * (1 - r / 22))) R.pset(x, y, borde ? (((x + y + Math.floor(t * 20)) & 3) ? hex('#ffb050') : hex('#ffffff')) : hex('#fff0c0')); }
  // la flota entra en la bodega (antes de «ships»)
  for (let k = 0; k < 3; k++) { const a = P4 - 0.3 + k * 0.75, v = tramo(t, a, a + 1.7); if (v <= 0 || v >= 1 || pliega > 0) continue; naveAt(lerp(-24 + k * 12, x0 + 6, v), lerp(156 - k * 14, 98, v), 0.62 - v * 0.38, t, 1); }
  if (pliega < 1) { R.recorte([0, 0, ax - 1, 179]); nodriza(x0, 98, t, pliega); R.recorte(null);
    if (pliega > 0) for (let k = 0; k < 18; k++) { const y = 84 + H(k, 1, 9) * 28, l = 20 + H(k, 2, 9) * 60 * pliega; R.linea(Math.round(x0 - l), Math.round(y), Math.round(x0 - 4), Math.round(y), (px) => (dz(px, Math.round(y), 0.6) ? hex('#ffd090') : null)); } }
  if (destello > 0) discoT(ax, ay, 8 + destello * 30, (x, y) => (dz(x, y, destello) ? hex('#ffffff') : null));
  // y reaparece lejos, junto a Arrakis, por otro anillo pequeño
  const sale = tramo(t, ⟨20.70⟩, ⟨21.30⟩), an2 = tramo(t, ⟨20.55⟩, ⟨20.8⟩) * (1 - tramo(t, ⟨21.2⟩, P5));
  if (an2 > 0) for (let a = 0; a < 6.28; a += 0.08) { const r = 9 * an2; R.pset(Math.round(72 + Math.cos(a) * r * 0.5), Math.round(124 + Math.sin(a) * r), ((a * 10 + t * 20) | 0) % 3 ? hex('#ffb050') : hex('#ffffff')); }
  if (sale > 0) { const x = Math.round(72 + sale * 26); for (let u = -18; u <= 18; u++) { const hh = Math.round(Math.sqrt(Math.max(0, 1 - (u / 18) ** 2)) * 3.2); for (let dy = -hh; dy <= hh; dy++) R.pset(x + u, 124 + dy, rampa(CASCO, 4 - (dy + 2) * 0.7 + (u % 5 === 0 ? -0.8 : 0), x + u, 124 + dy)); }
    for (let k = 0; k < 24; k++) luz(x + (H(k, 1, 3) - 0.5) * 40, 124 + (H(k, 2, 3) - 0.5) * 12, hex('#ff9a3a'), 0.5); }
  // después: las estrellas se estiran un instante
  const est = tramo(t, ⟨20.5⟩, ⟨20.9⟩) * (1 - tramo(t, ⟨21.0⟩, P5));
  if (est > 0) for (let k = 0; k < 30; k++) { const y = Math.round(H(k, 3, 5) * 180), x = Math.round(H(k, 4, 5) * 320); R.linea(x, y, x + Math.round(est * 14), y, hex('#c8c8f0')); }
};

// ═══ 5 · LA ÓRBITA (planeta orbita general): las naves negras de los Harkonnen se van; las verdes de los Atreides
//     bajan hacia el planeta; en «enemies» se cruzan con las luces de alarma y el escudo encendido ═══
const p5 = (t) => {
  T.planeta(R, t, { encuadre: 'orbita', t0: P5 });
  const enem = t > ⟨26.66⟩ && t < ⟨27.6⟩;
  // las negras despegan del filo del planeta y se van hacia la derecha
  [[176, 70, 0], [186, 92, 0.8], [168, 120, 1.8]].forEach(([x0, y0, d], k) => { const a = ⟨21.86⟩ + d, v = (t - a) / 4.2; if (v <= 0) return;
    const x = x0 + 170 * v * v + 40 * v, y = y0 - 10 * v; if (x > 340) return; naveHk(x, y, 0.45 + 0.55 * Math.min(1, v * 1.4) + (k === 2 ? 0.2 : 0), t, 1, { alarma: enem, emblema: k === 2 && t > ⟨24.56⟩ && t < ⟨25.6⟩ }); });
  // las verdes llegan desde la izquierda y bajan hacia el planeta
  [[-30, 34, 0], [-40, 58, 0.6], [-30, 84, 1.3]].forEach(([x0, y0, d], k) => { const a = ⟨22.9⟩ + d, v = Math.min(1, (t - a) / 4.6); if (v <= 0) return;
    const x = lerp(x0, 104 + k * 6, v), y = lerp(y0, 72 + k * 12, v * v); naveAt(x, y, 1.15 - v * 0.55, t, 1, { escudo: enem ? 0.6 + 0.3 * Math.sin(t * 30) : 0, empuje: 1 - v * 0.6 }); });
};

// ═══ 6 · EL BALCÓN DE ARRAKEEN (ciudadela balcon general): la familia llega a la logia; en «Arrakeen» Leto saluda y la
//     ciudad responde; un criado iza el estandarte del halcón; Paul se vuelve a mirar el palacio ═══
const p6 = (t) => {
  const ac = (tt) => 0.12 + 0.7 * tramo(tt, ⟨30.00⟩, ⟨30.6⟩) - 0.45 * tramo(tt, ⟨31.4⟩, ⟨32.3⟩);
  const o = { encuadre: 'balcon', aclaman: ac }, g = T.ciudadela(R, t, o), S = 132;
  // el mástil con el estandarte verde del halcón, que sube por la driza
  const iza = tramo(t, P6 + 0.2, ⟨30.0⟩), by = Math.round(lerp(118, 60, iza)), sw = Math.sin(t * 3) * 1.5;
  R.rect(236, 50, 237, S, K); R.rect(236, 50, 236, S, hex('#d8b040')); discoT(236.5, 49, 1.6, hex('#f0d070'));
  R.poligono([[238, by], [258 + sw, by + 1], [258 - sw, by + 14], [238, by + 15]], (x, y) => rampa(VERDE, 1.8 + ((x - 238) % 6 < 2 ? 0.8 : 0), x, y));
  R.poligono([[244, by + 9], [248, by + 3], [252, by + 9], [248, by + 7]], K); R.pset(248, by + 5, K);
  const cr = R.actor(PA.fremenMujer, 240, S, t, { dir: -1, sostiene: [238, Math.round(lerp(98, 116, (Math.sin(t * 7) + 1) / 2))], sonrisa: iza >= 1 });
  // la familia entra desde la logia: Leto delante, saluda en «Arrakeen»; Jessica sonríe; Paul se vuelve en «palace»
  const u = tramo(t, P6 + 0.05, ⟨29.7⟩), an = u > 0 && u < 1;
  R.actor(PA.paul, Math.round(lerp(-20, 104, u)), S, t, { dir: t > ⟨31.30⟩ ? -1 : 1, anda: an, sorpresa: t > ⟨31.4⟩ && t < ⟨32.2⟩ });
  R.actor(PA.jessica, Math.round(lerp(4, 128, u)), S, t, { dir: 1, anda: an, sonrisa: t > ⟨30.2⟩, habla: t > ⟨31.0⟩ && t < ⟨31.6⟩ && Math.sin(t * 8) > 0 });
  R.actor(PA.leto, Math.round(lerp(28, 154, u)), S, t, { dir: 1, anda: an, dedo: t > ⟨30.00⟩ - 0.1 && t < ⟨31.2⟩, sonrisa: t > ⟨30.0⟩ });
  R.actor(DR.gurneyDR, 202, S, t, { dir: -1, dedo: t > ⟨30.1⟩ && t < ⟨30.8⟩ });
  T.ciudadelaDelante(R, t, o);
};

// ═══ 7 · LOS APOSENTOS (ciudadela aposentos general): todavía huele a Harkonnen: Paul arruga la nariz; Jessica arranca el
//     estandarte negro; en «spy», una criada se asoma a la puerta y se esconde cuando Paul se vuelve ═══
const p7 = (t) => {
  const o = { encuadre: 'aposentos' }, g = T.ciudadela(R, t, o), S = 150;
  // el estandarte negro de los Harkonnen sobre el tapiz, con su triángulo de bronce, y el olor que sale de él
  const cae = tramo(t, ⟨33.80⟩, ⟨34.25⟩), top = Math.round(26 + cae * 118), alto = Math.round(96 - cae * 84);
  if (alto > 4) { R.poligono([[188, top], [226, top], [226, top + alto], [207, top + alto - 6], [188, top + alto]], (x, y) => rampa(NEGRO, 1.6 + ((x - 188) % 7 < 2 ? 0.8 : 0) + (H(x, y, 2) - 0.5) * 0.5, x, y));
    if (alto > 30) { const cx = 207, cy = top + 30; R.poligono([[cx - 8, cy + 6], [cx + 8, cy + 6], [cx, cy - 8]], hex('#b88a3a')); R.poligono([[cx - 4, cy + 3], [cx + 4, cy + 3], [cx, cy - 4]], NEGRO[1]); } }
  else { R.poligono([[184, 146], [230, 145], [234, 151], [180, 151]], NEGRO[2]); R.linea(186, 147, 228, 146, NEGRO[4]); }
  if (t < ⟨34.5⟩) for (let k = 0; k < 5; k++) { const v = ((t * 0.5 + k / 5) % 1), x = 196 + k * 7 + Math.sin(v * 9 + k) * 3, y = 120 - v * 60; if (cae < 1) luz(x, y, hex('#9ab870'), 0.75 * (1 - v)); luz(x + 1, y - 1, hex('#9ab870'), 0.5 * (1 - v)); }
  // la criada que espía desde el pasillo (recortada al hueco de la puerta)
  const asoma = tramo(t, ⟨35.10⟩, ⟨35.6⟩) - tramo(t, ⟨36.20⟩, ⟨36.6⟩);
  if (asoma > 0) { R.recorte([252, 96, 281, 150]); R.actor(PA.fremenMujer, Math.round(lerp(284, 262, asoma)), S, t, { dir: -1, sorpresa: t > ⟨36.0⟩ }); R.recorte(null); }
  // Jessica va al estandarte y lo arranca; Paul olfatea y en «spy» se vuelve hacia la puerta
  const va = tramo(t, P7 + 0.1, ⟨33.4⟩), jx = Math.round(lerp(60, 172, va));
  R.actor(PA.jessica, jx, S, t, { dir: 1, anda: va > 0 && va < 1, sostiene: t > ⟨33.4⟩ && t < ⟨34.3⟩ ? [204, Math.round(lerp(118, 134, cae))] : undefined, enfado: t > ⟨34.3⟩ });
  const vuelve = t > ⟨35.76⟩;
  R.actor(PA.paul, 112, S, t, { dir: vuelve ? 1 : -1, triste: t > ⟨32.5⟩ && t < ⟨33.8⟩, sorpresa: vuelve && t < ⟨36.9⟩, dedo: t > ⟨36.3⟩ && t < ⟨37.0⟩ });
  if (t > ⟨32.5⟩ && t < ⟨33.6⟩) { R.pset(112 + 2, 128, hex('#9ab870')); R.pset(111, 126, hex('#9ab870')); R.pset(112, 124, hex('#9ab870')); }
  T.ciudadelaDelante(R, t, o);
};

// ═══ 8 · EL JARDÍN DEL PALACIO (fondo local): palmeras, la fuente y los aspersores que se encienden en «drinks water»;
//     por la verja, la cola de la gente de la ciudad con sus cántaros vacíos ═══
const CJ = hx(['#5a86c0', '#7aa0d0', '#9cb8d8', '#c0cad0', '#e2d2b0', '#ecc898']);
const AREN = hx(['#4a3222', '#6e4c32', '#926a46', '#b48a5c', '#d0a874', '#e6c490', '#f6e0b4']);
const VER = hx(['#163218', '#22481e', '#326428', '#468232', '#62a03e', '#86bc54', '#b0d878']);
const AGUA = hx(['#1a4270', '#28609e', '#3e84c8', '#6aacea', '#b8e0ff', '#f0faff']);
const JARDIN = capa(() => {
  grad(0, 0, 319, 64, CJ);
  // torres de la ciudadela al fondo (bajas a la derecha: la esquina de Atom queda en cielo)
  for (const [x0, x1, y0, cup] of [[0, 18, 24, 0], [40, 70, 34, 1], [104, 118, 26, 0], [150, 196, 40, 1], [214, 230, 30, 0], [250, 320, 52, 0]]) {
    for (let y = y0; y < 64; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, rampa(AREN, 3.6 + (x - x0 < 3 ? 1 : 0) - (x1 - x < 3 ? 1 : 0) + (y % 9 === 0 ? -0.5 : 0) + (H(x, y, 4) - 0.5) * 0.4, x, y));
    if (cup) discoT((x0 + x1) / 2, y0, (x1 - x0) / 2, (x, y) => (y <= y0 ? rampa(AREN, 4.2 - (x - x0) / (x1 - x0) * 1.6, x, y) : null));
    for (let y = y0 + 6; y < 60; y += 10) for (let x = x0 + 4; x < x1 - 3; x += 8) { R.rect(x, y, x + 2, y + 4, AREN[1]); R.pset(x, y, AREN[0]); } }
  // el muro del jardín, de sillares con la luz del sol por la izquierda, con su albardilla
  for (let y = 60; y <= 124; y++) for (let x = 0; x < 320; x++) { const f = Math.floor((y - 60) / 8), j = (y - 60) % 8 === 0 || (x + f * 11) % 22 === 0;
    R.pset(x, y, rampa(AREN, (y < 64 ? 5.4 : 3.4) - (x / 320) * 0.8 + (H(x >> 1, y >> 1, 6) - 0.5) * 0.7 - (j ? 1.1 : 0), x, y)); }
  for (let x = 0; x < 320; x++) { R.pset(x, 64, AREN[2]); R.pset(x, 125, AREN[1]); }
  // enredaderas en el muro
  for (const [cx, w] of [[60, 26], [180, 22]]) for (let k = 0; k < 90; k++) { const x = Math.round(cx + (H(k, 1, cx) - 0.5) * w * 2), y = Math.round(66 + H(k, 2, cx) * 40 * (1 - Math.abs(x - cx) / w * 0.5)); R.pset(x, y, VER[2 + (k % 3)]); if (k % 9 === 0) R.pset(x, y, hex('#e84a8a')); }
  // dos faroles de bronce en el muro y una hornacina con un cántaro
  for (const fx of [132, 172]) { R.rect(fx - 1, 74, fx + 1, 78, hex('#5a3a1a')); R.rect(fx - 3, 78, fx + 3, 88, K); R.rect(fx - 2, 79, fx + 2, 87, hex('#ffd890')); R.pset(fx - 2, 79, hex('#fff4d0')); R.rect(fx - 4, 88, fx + 4, 89, hex('#7a5224')); R.rect(fx - 3, 77, fx + 3, 77, hex('#c8903a')); }
  R.poligono([[104, 106], [104, 88], [110, 82], [116, 88], [116, 106]], AREN[0]); R.rect(107, 96, 113, 105, hex('#a85a30')); R.rect(108, 94, 112, 95, hex('#7a3e1e')); R.pset(108, 97, hex('#d8884a'));
  // el arco de la verja y el hueco (la calle se pinta encima, en vivo)
  for (let y = 64; y <= 128; y++) for (let x = 224; x <= 292; x++) { const dentro = x >= 228 && x <= 288 && (y >= 76 || (x - 258) ** 2 / 900 + (y - 76) ** 2 / 100 <= 1); const marco = !dentro && ((x - 258) ** 2 / 1156 + (y - 76) ** 2 / 196 <= 1 || (y >= 76 && x >= 224 && x <= 292));
    if (marco) R.pset(x, y, rampa(AREN, 5 - (x - 224) / 68 + (H(x, y, 8) - 0.5) * 0.4, x, y)); }
  // el césped segado a rayas, los macizos de flores, el camino de losas y la acequia
  for (let y = 126; y < 180; y++) for (let x = 0; x < 320; x++) { const raya = (Math.floor((x + (y - 126) * 0.6) / 16) & 1), cam = Math.abs(x - 150) < 10 + (y - 126) * 0.5;
    if (cam) { const lj = ((Math.floor((y - 126) / 6) + Math.floor((x - 150) / (8 + (y - 126) * 0.2))) & 1); R.pset(x, y, rampa(AREN, 4.2 + lj * 0.6 + (H(x, y, 3) - 0.5) * 0.5 - ((y - 126) % 6 === 0 ? 1 : 0), x, y)); }
    else R.pset(x, y, rampa(VER, 3.2 + raya * 0.7 + (y - 126) / 54 * 1.2 + (H(x, y, 2) - 0.5) * 1.1, x, y)); }
  for (const [x0, x1] of [[0, 128], [172, 319]]) for (let x = x0; x <= x1; x++) { R.pset(x, 158, AREN[2]); for (let y = 159; y <= 161; y++) R.pset(x, y, rampa(AGUA, 2.2 + (H(x, y, 5) > 0.8 ? 1.5 : 0), x, y)); R.pset(x, 162, AREN[1]); }
  for (const [cx, cy, w, cols] of [[30, 136, 26, ['#e84a4a', '#f0c040', '#ffffff']], [92, 134, 18, ['#c84ae8', '#f0c040', '#ff8ab0']], [214, 136, 22, ['#e84a4a', '#ff9a3a', '#f0e060']], [300, 140, 18, ['#c84ae8', '#ffffff', '#e84a4a']]]) {
    for (let y = cy - 5; y <= cy + 5; y++) for (let x = cx - w; x <= cx + w; x++) if (((x - cx) / w) ** 2 + ((y - cy) / 5) ** 2 <= 1) R.pset(x, y, rampa(VER, 1.6 + (y < cy ? 1.2 : 0) + H(x, y, 9), x, y));
    for (let k = 0; k < w * 1.6; k++) R.pset(Math.round(cx + (H(k, 1, cx) - 0.5) * w * 1.8), Math.round(cy - 4 + H(k, 2, cx) * 7), hex(cols[k % 3])); }
  // la fuente: el pilón de piedra con el agua, el fuste y la taza de arriba
  for (let y = 132; y <= 152; y++) for (let x = 104; x <= 176; x++) { const e = ((x - 140) / 36) ** 2 + ((y - 142) / 9) ** 2, e2 = ((x - 140) / 31) ** 2 + ((y - 141) / 6) ** 2;
    if (e <= 1) R.pset(x, y, e2 <= 1 ? rampa(AGUA, 2.6 + (y - 135) / 12 + (H(x, y, 1) > 0.85 ? 1.2 : 0), x, y) : rampa(AREN, 5 - (y - 132) / 10 - (x > 150 ? 0.6 : 0), x, y)); }
  R.rect(137, 118, 143, 140, AREN[3]); R.rect(137, 118, 138, 140, AREN[5]); R.rect(143, 118, 143, 140, AREN[1]);
  for (let x = 128; x <= 152; x++) for (let y = 116; y <= 121; y++) if (((x - 140) / 12) ** 2 + ((y - 118) / 3) ** 2 <= 1) R.pset(x, y, y < 118 ? AGUA[3] : AREN[4]);
  // los troncos de las palmeras (las copas se mecen en vivo)
  for (const [bx, by, tx, ty] of PALMAS) for (let k = 0; k <= by - ty; k++) { const u = k / (by - ty), x = Math.round(lerp(bx, tx, u) + Math.sin(u * 3) * 2), y = by - k, w = Math.round(3 - u * 1.2);
    for (let i = -w; i <= w; i++) R.pset(x + i, y, rampa(hx(['#2e2014', '#4e3622', '#7a5636', '#a07a4e']), 2.2 + i / w * 0.9 - (k % 4 === 0 ? 1.2 : 0), x + i, y)); }
});
const PALMAS = [[22, 140, 26, 66], [96, 132, 92, 72], [200, 136, 206, 66], [304, 146, 300, 74]];
const copa = (x, y, t, k) => { for (let f = 0; f < 11; f++) { const a = -Math.PI * 0.95 + f / 10 * Math.PI * 0.9 + Math.sin(t * 1.6 + k + f) * 0.06, len = 18 + (f % 3) * 4;
  for (let s = 0; s < len; s++) { const u = s / len, px = x + Math.cos(a) * s, py = y + Math.sin(a) * s * 0.8 + u * u * 12; R.pset(Math.round(px), Math.round(py), VER[u < 0.3 ? 2 : 3 + (f % 2)]);
    if (s % 2 === 0 && s > 3) { R.pset(Math.round(px), Math.round(py + 2), VER[1]); R.pset(Math.round(px + Math.cos(a) * 0.5), Math.round(py + 1), VER[2]); } } }
  for (let d = 0; d < 6; d++) R.pset(x - 2 + (d % 3) * 2, y + 2 + (d > 2 ? 2 : 0), hex('#e8902a')); };
const p8 = (t) => {
  JARDIN();
  // nubes de polvo en el cielo (tres tonos, tres velocidades; fuera de la esquina de Atom) y pájaros
  for (const [x0, y, w, v] of [[30, 50, 44, 3], [160, 54, 36, 5], [250, 48, 30, 2]]) { const x = ((x0 + t * v) % 300) - 20; if (x < 250) nubeT(x, y, w, hx(['#d8c8b0', '#ece0cc', '#fff8ec'])); }
  ave(60 + t * 9 % 200, 36, t, hex('#3a2a20')); ave(70 + t * 9 % 200, 40, t + 0.3, hex('#3a2a20'));
  // la calle, vista por la verja (recortada a su hueco): las casas de enfrente al sol y la cola de gente con cántaros vacíos
  R.recorte([228, 76, 288, 126]); R.poligono([[228, 60], [289, 60], [289, 127], [228, 127]], (x, y) => (y < 108 ? rampa(AREN, 4.4 + ((x - 228) % 18 < 2 ? -1 : 0) + (y % 8 === 0 ? -0.5 : 0) + (H(x, y, 3) - 0.5) * 0.6, x, y) : rampa(AREN, 3.4 + (H(x, y, 4) - 0.5) * 0.8, x, y)));
  R.poligono([[240, 90], [250, 90], [250, 108], [240, 108]], AREN[1]); R.poligono([[264, 84], [272, 84], [272, 92], [264, 92]], AREN[0]);
  const paso = tramo(t, ⟨39.46⟩, ⟨39.9⟩) * 6;
  [[PA.fremenMujer, 230], [DR.campesinaDR, 246], [PA.fremen, 262], [DR.recolectoraDR, 278]].forEach(([def, x0], k) => { const x = Math.round(x0 - paso); const r = R.actor(def, x, 128, t, { dir: -1, sostiene: true, anda: paso > 0 && paso < 6, triste: t > ⟨39.5⟩ && k === 0, sorpresa: t > ⟨38.0⟩ && t < ⟨39.0⟩ && k === 1 });
    const [mx, my] = r.mano; R.poligono([[mx - 3, my - 4], [mx + 1, my - 4], [mx + 2, my + 1], [mx - 4, my + 1]], hex('#a85a30')); R.pset(mx - 2, my - 3, hex('#d8884a')); });
  R.recorte(null);
  // la reja de hierro por delante
  for (let x = 230; x <= 286; x += 6) { R.rect(x, 74, x + 1, 127, K); R.pset(x, 75, hex('#5a5a66')); R.poligono([[x - 1, 76], [x + 2, 76], [x + 0.5, 71]], K); }
  for (const y of [84, 118]) { R.rect(228, y, 288, y + 1, K); R.rect(228, y, 288, y, hex('#4a4a56')); }
  // las copas de las palmeras que se mecen
  PALMAS.forEach(([, , tx, ty], k) => copa(tx, ty, t, k));
  // la fuente: el surtidor y las gotas que caen al pilón
  for (let k = 0; k < 40; k++) { const v = ((t * 1.2 + k / 40) % 1), a = (k % 8) / 8 * 6.28, r = v * 14, x = 140 + Math.cos(a) * r, y = 116 - Math.sin(v * Math.PI) * 14 + v * 18; R.pset(Math.round(x), Math.round(y), k % 3 ? AGUA[4] : AGUA[5]); }
  for (let a = 0; a < 6.28; a += 0.25) { const r = 4 + ((t * 8) % 14); luz(140 + Math.cos(a) * r * 1.8, 141 + Math.sin(a) * r * 0.35, AGUA[5], 0.4); }
  // los aspersores que se encienden en «drinks water»: arcos de agua que giran
  const asp = tramo(t, ⟨37.96⟩ - 0.1, ⟨38.2⟩);
  if (asp > 0) for (const [sx, sy, fa] of [[62, 156, 0], [236, 160, 1.7]]) { R.rect(sx - 1, sy - 2, sx + 1, sy, hex('#6a6a74'));
    for (let k = 0; k < 30; k++) { const a = Math.sin(t * 2 + fa) * 1.2 + (k % 5 - 2) * 0.12, v = ((t * 1.5 + k / 30) % 1) * asp, x = sx + Math.sin(a) * v * 34, y = sy - 2 - Math.sin(v * Math.PI) * 14 + v * 4; R.pset(Math.round(x), Math.round(y), k % 2 ? AGUA[4] : AGUA[3]); } }
  // el jardinero riega un macizo; Jessica entra, se para junto a la fuente y en «village» mira hacia la verja
  const ja = R.actor(PA.fremen, 52, 170, t, { dir: 1, sostiene: true }); { const [mx, my] = ja.mano; R.rect(mx - 1, my - 3, mx + 5, my + 2, K); R.rect(mx, my - 2, mx + 4, my + 1, hex('#8a9098')); R.linea(mx + 5, my - 1, mx + 9, my - 4, K);
    for (let k = 0; k < 6; k++) { const v = ((t * 2 + k / 6) % 1); R.pset(mx + 10 + Math.round(v * 3), my - 3 + Math.round(v * 14), AGUA[4]); } }
  const ju = tramo(t, P8, ⟨39.0⟩);
  R.actor(PA.jessica, Math.round(lerp(-18, 160, ju)), 174, t, { dir: 1, anda: ju > 0 && ju < 1, triste: t > ⟨39.6⟩, sorpresa: t > ⟨39.0⟩ && t < ⟨39.6⟩ });
  // un pájaro que bebe en el borde del pilón
  { const b = Math.floor(t * 3) % 4 === 0 ? 1 : 0; R.rect(170, 134 + b, 173, 136 + b, hex('#7a5a3a')); R.pset(174, 134 + b * 2, hex('#e8a040')); R.pset(172, 134 + b, K); }
};

// ═══ 9 · LA COSECHADORA (planeta desierto general, día): Leto saca a los trabajadores en su ornitóptero; la arena tiembla,
//     la ola del gusano llega en «worm» y se traga entera la cosechadora en «whole»; Paul, Gurney y Kynes lo ven desde la cresta ═══
const COS = hx(['#1e1612', '#3a2a20', '#5e4430', '#86603e', '#ac8050', '#d0a468']);
const GUS = hx(['#22180f', '#3e2e22', '#5e4a38', '#7e664e', '#a08664', '#c4aa84']);
const ARN = hx(['#6a4426', '#94643a', '#bc8a52', '#d8aa6c', '#ecc890', '#fae6c0']);
const cosechadora = (x, y, t, o = {}) => {
  const tb = o.tiembla ? Math.round(Math.sin(t * 43) * o.tiembla) : 0; x = Math.round(x + tb); y = Math.round(y + (o.hunde ?? 0) * 58);
  R.recorte([0, 0, 319, o.corte ?? 179]);
  // la nube de especia que echa por la chimenea
  for (let k = 0; k < 26; k++) { const v = ((t * 0.35 + k / 26) % 1), px = x + 18 - v * 40 + Math.sin(k + t) * 3, py = y - 50 - v * 26, r = 2 + v * 5; discoT(px, py, r, (X, Y) => (dz(X, Y, 0.55 * (1 - v)) ? (Y < py ? hex('#f0a860') : hex('#c87840')) : null)); }
  for (const ox of [-24, -9, 6, 21]) { caja(x + ox - 6, y - 7, x + ox + 6, y, K); caja(x + ox - 5, y - 6, x + ox + 5, y - 1, COS[2]); for (let k = 0; k < 4; k++) R.pset(x + ox - 5 + ((k * 3 + Math.floor(t * 8)) % 11), y - 1, COS[0]); R.pset(x + ox, y - 4, COS[4]); }
  R.poligono([[x - 34, y - 31], [x + 30, y - 31], [x + 32, y - 7], [x - 36, y - 7]], K);
  R.poligono([[x - 33, y - 30], [x + 29, y - 30], [x + 31, y - 8], [x - 35, y - 8]], (X, Y) => rampa(COS, 4.2 - (Y - y + 30) / 22 * 2.4 + ((X - x) % 12 === 0 ? -0.8 : 0) + (H(X, Y, 3) - 0.5) * 0.4, X, Y));
  for (let X = x - 30; X < x + 28; X += 6) R.pset(X, y - 27, COS[1]);
  caja(x - 14, y - 41, x + 6, y - 31, K); caja(x - 13, y - 40, x + 5, y - 32, COS[3]); for (let X = x - 11; X < x + 4; X += 4) caja(X, y - 38, X + 2, y - 35, Math.sin(t * 3 + X) > -0.7 ? hex('#ffe08a') : hex('#4a3a2a'));
  caja(x + 14, y - 50, x + 20, y - 31, K); caja(x + 15, y - 49, x + 19, y - 32, COS[2]); caja(x + 15, y - 49, x + 16, y - 32, COS[4]);
  R.poligono([[x - 44, y - 6], [x - 34, y - 20], [x - 34, y - 8]], COS[1]);
  for (const [lx, ly] of [[x - 30, y - 29], [x + 28, y - 29]]) R.pset(lx, ly, Math.floor(t * 3) % 2 ? hex('#ff5a2a') : hex('#ffd060'));
  R.recorte(null);
};
const lomoArco = (cx, base, rx, ry, g, t) => {   // el lomo anillado del gusano (NUESTRO): asoma en arco por encima de la arena
  if (ry < 2) return;
  for (let y = Math.round(base - ry - 1); y < base; y++) for (let x = Math.round(cx - rx - 1); x <= cx + rx + 1; x++) {
    const nx = (x - cx) / rx, ny = (base - y) / ry, rho = Math.sqrt(nx * nx + ny * ny), di = 1 - g / Math.max(ry, 1);
    if (rho > 1 || rho < di) continue;
    const th = Math.atan2(ny, nx), s = (rho - di) / (1 - di), seg = (((th * 9 + t * 2.2) % 1) + 1) % 1, borde = rho > 0.985 || rho < di + 0.025;
    R.pset(x, y, borde ? GUS[0] : seg < 0.13 ? GUS[0] : seg < 0.22 ? GUS[5] : rampa(GUS, 1.2 + s * 2.8 + (H(x, y, 4) - 0.5) * 0.5, x, y)); }
};
const monticulo = (cx, base, rx, alto, t) => { for (let x = Math.round(cx - rx); x <= cx + rx; x++) { const u = (x - cx) / rx, hh = alto * Math.max(0, 1 - u * u) ** 0.7; if (hh < 0.5) continue;
  for (let y = Math.round(base - hh); y <= base + 2; y++) R.pset(x, y, rampa(ARN, 3.8 - u * 1.2 - (y - (base - hh)) / Math.max(1, hh) * 1.2 + (((x * 3 + y * 5 + Math.floor(t * 12)) % 9) === 0 ? -0.8 : 0), x, y)); } };
const p9 = (t) => {
  const oa = (tt) => lerp(320, 200, tramo(tt, ⟨43.0⟩, ⟨44.6⟩));
  const o = { encuadre: 'desierto', hora: 'dia', t0: P9, silueta: tramo(t, ⟨42.9⟩, ⟨43.5⟩) * (1 - tramo(t, ⟨44.6⟩, ⟨45.0⟩)), lomaX: oa(t), lomaEscala: 1.2 };
  const g = T.planeta(R, t, o), S = g.suelo ?? 150, B = 132, CX = 170;
  const sale = tramo(t, ⟨44.70⟩, ⟨45.30⟩), cae = tramo(t, ⟨46.30⟩, ⟨47.0⟩), arco = sale * (1 - cae);
  const hunde = tramo(t, ⟨45.40⟩, ⟨46.30⟩), tiembla = t > ⟨42.6⟩ ? 1 + tramo(t, ⟨43.9⟩, ⟨44.7⟩) : 0;
  // la arena tiembla: anillos alrededor de la cosechadora
  if (t > ⟨43.92⟩ && cae < 1) for (let k = 0; k < 3; k++) { const r = ((t * 16 + k * 10) % 30) + 34; for (let a = 0; a < 6.28; a += 0.04) luz(CX + Math.cos(a) * r, B + Math.sin(a) * r * 0.16, ARN[0], 0.45); }
  // el lomo anillado asoma en arco por detrás y por encima de la cosechadora
  lomoArco(CX, B + 2, 58 * (0.6 + 0.4 * sale), 46 * arco, 13, t);
  if (hunde < 1) cosechadora(CX, B, t, { tiembla, hunde, corte: B + 1 });
  // el montículo de arena que la envuelve y la arena que cae del lomo
  const mon = sale * (1 - tramo(t, ⟨46.6⟩, ⟨47.2⟩));
  if (mon > 0) { monticulo(CX - 52, B + 2, 26, 12 * mon, t); monticulo(CX + 54, B + 2, 30, 14 * mon, t); monticulo(CX, B + 2, 46, 18 * hunde * mon, t);
    for (let k = 0; k < 60; k++) { const v = (t * 1.3 + k / 60) % 1, a = H(k, 1, 6) * Math.PI, px = CX + Math.cos(a) * 58 * (0.6 + 0.4 * sale), py = B - Math.sin(a) * 46 * arco + v * 30; if (py < B + 2) luz(px + (H(k, 2, 6) - 0.5) * 6, py, k % 3 ? ARN[4] : ARN[5], 0.85 * (1 - v)); } }
  // la polvareda cuando se la traga
  if (hunde > 0) for (let k = 0; k < 26; k++) { const v = (t * 0.7 + k / 26) % 1; discoT(CX + (H(k, 1, 4) - 0.5) * 110, B - 4 - v * 40 * hunde, 3 + v * 6, (X, Y) => (dz(X, Y, 0.5 * (1 - v) * (1 - cae * 0.6)) ? (Y % 3 ? ARN[4] : ARN[3]) : null)); }
  // el ornitóptero de Leto: posado, suben los trabajadores, despega antes de que asome el lomo
  const sube = tramo(t, ⟨43.6⟩, ⟨46.9⟩), ox = lerp(116, 40, sube), oy = lerp(B - 6, 32, sube * sube * 0.4 + sube * 0.6);
  for (let k = 0; k < 4; k++) { const a = P9 + 0.1 + k * 0.38, v = tramo(t, a, a + 0.9); if (v > 0 && v < 1) peon(lerp(138, 120, v), B, t, hex('#c8a060')); }
  orni(ox, oy, t, -1, { quieto: t < ⟨43.2⟩, polvo: sube < 0.3 ? B + 2 : 0, puerta: t < ⟨43.5⟩ });
  // en la cresta: Gurney señala, Paul se sorprende y salta, Kynes explica y luego calla
  R.actor(DR.gurneyDR, 34, S, t, { dir: 1, dedo: t > ⟨44.3⟩ && t < ⟨45.8⟩, sorpresa: t > ⟨45.6⟩ });
  R.actor(PA.paul, 60, S, t, { dir: 1, sorpresa: t > ⟨43.92⟩, salto: t > ⟨45.0⟩ && t < ⟨45.35⟩ ? 2 : 0 });
  R.actor(DR.kynesDR, 262, S, t, { dir: -1, habla: t > P9 && t < ⟨43.4⟩ && Math.sin(t * 8) > 0, dedo: t > ⟨42.2⟩ && t < ⟨43.0⟩, sonrisa: t > ⟨46.6⟩ });
  T.planetaDelante(R, t, o);
};
// ═══ 10 · DESDE LA ROCA (planeta desierto roca, día): el ornitóptero llega cargado y se posa en la repisa; bajan los
//     trabajadores en «save the workers» y Leto detrás; al fondo, la loma del gusano se aleja y el polvo se asienta ═══
const p10 = (t) => {
  const o = { encuadre: 'desierto', camara: 'roca', hora: 'dia', t0: P10, silueta: 0.9 - tramo(t, P10, ⟨51.0⟩) * 0.6, lomaX: lerp(200, 96, tramo(t, P10, ⟨51.6⟩)) };
  const g = T.planeta(R, t, o), S = g.suelo ?? 131;
  // el polvo que se asienta donde estaba la cosechadora
  for (let k = 0; k < 20; k++) { const v = (t * 0.3 + k / 20) % 1; discoT(232 + (H(k, 1, 4) - 0.5) * 30, 102 - v * 12, 2 + v * 3, (X, Y) => (dz(X, Y, 0.45 * (1 - v) * (1 - tramo(t, P10, P11) * 0.5)) ? ARN[4] : null)); }
  // el ornitóptero entra desde la derecha y se posa en «ship»
  const vu = tramo(t, P10, ⟨48.90⟩), x = lerp(360, 124, vu), y = lerp(70, S - 6, vu) - Math.sin(vu * Math.PI) * 10, posado = vu >= 1;
  orni(x, y, t, -1, { quieto: t > ⟨49.6⟩, polvo: vu > 0.7 && t < ⟨49.6⟩ ? S + 1 : 0, puerta: posado });
  // bajan los trabajadores y se alejan hacia la izquierda; uno se vuelve y aplaude; Leto baja el último y sonríe
  const W = [[EL.obrero, 0], [EL.obrera, 0.35], [EL.obrero, 0.7]];
  W.forEach(([def, d], k) => { const a = ⟨49.40⟩ + d, v = tramo(t, a, a + 1.0); if (v <= 0) return; const xx = Math.round(lerp(118, 46 + k * 18, v));
    R.actor(def, xx, S, t, { dir: v < 1 ? -1 : 1, anda: v < 1, brazos: v >= 1 && t > ⟨51.0⟩ + k * 0.1, sonrisa: v >= 1, pal: k === 2 ? pl({ C: '#8a5a3a', H: '#2a1a14' }) : undefined }); });
  if (t > ⟨50.4⟩) R.actor(PA.leto, Math.round(lerp(118, 102, tramo(t, ⟨50.4⟩, ⟨51.0⟩))), S, t, { dir: -1, anda: t < ⟨51.0⟩, sonrisa: true, dedo: t > ⟨51.1⟩ && t < ⟨51.6⟩ });
  T.planetaDelante(R, t, o);
};

// ═══ 11 · EL SIETCH AL ATARDECER (sietch sala, cámara entrada): los Fremen ven pasar de lejos la nave del duque con los
//     trabajadores; en «lord» Jamis la señala y Stilgar, en la repisa, alza la mano ═══
const p11 = (t) => {
  const o = { encuadre: 'sala', camara: 'entrada' }, g = T.sietch(R, t, o), S = 152;
  const v = tramo(t, P11, P12 + 0.3), ox = lerp(-10, 210, v), oy = 60 - Math.sin(v * Math.PI) * 6;
  orni(ox, oy, t, 1, {});
  R.actor(DR.stilgarDR, 212, 70, t, { dir: -1, dedo: t > ⟨54.60⟩ && t < ⟨55.5⟩ });
  const mira = (x) => (ox > x + 7 ? 1 : -1);
  R.actor(PA.fremen, 60, S, t, { dir: mira(60), sorpresa: t > ⟨53.5⟩ && t < ⟨54.5⟩ });
  R.actor(PA.fremenMujer, 86, S, t, { dir: t > ⟨54.40⟩ ? -1 : mira(86), habla: t > ⟨54.4⟩ && t < ⟨55.3⟩ && Math.sin(t * 9) > 0, sonrisa: t > ⟨55.3⟩ });
  R.actor(DR.jamisDR, 132, S, t, { dir: mira(132), dedo: t > ⟨54.30⟩ - 0.1 && t < ⟨55.2⟩ });
  // un Fremen que sale de la boca con un cántaro y se para a mirar
  const s = tramo(t, P11 + 0.2, ⟨53.0⟩); const r = R.actor(PA.fremen, Math.round(lerp(244, 196, s)), S, t, { dir: s < 1 ? -1 : mira(196), anda: s > 0 && s < 1, sostiene: true, pal: pl({ C: '#6a5a44' }) });
  { const [mx, my] = r.mano; R.poligono([[mx - 3, my - 4], [mx + 2, my - 4], [mx + 3, my + 2], [mx - 4, my + 2]], hex('#9a5a2a')); R.pset(mx - 2, my - 3, hex('#d08a4a')); }
  T.sietchDelante(R, t, o);
};

// ═══ 12 · EL DESIERTO A MEDIODÍA (fondo local): tres Fremen con su destiltraje cruzan la cresta; en «stillsuit» el traje se
//     enciende con un filo azul; en «sweat» les salen gotas de sudor que el traje se bebe ═══
const CMD = hx(['#c8783a', '#d8904a', '#e6aa60', '#f0c47e', '#f8dca0', '#fff0cc', '#fffaf0']);
const MEDIODIA = capa(() => {
  for (let y = 0; y < 112; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot(x - 236, y - 58); R.pset(x, y, rampa(CMD, 0.6 + y / 112 * 3.6 + Math.max(0, 2.4 - d / 24) + (H(x >> 2, y >> 2, 1) - 0.5) * 0.25, x, y)); }
  discoT(236, 58, 9, hex('#fffef8'));
  // las mesas lejanas en la calima (perfil con escalones y estratos)
  const mesa = (x) => 98 - (x > 20 && x < 96 ? 12 + (x > 34 && x < 80 ? 4 : 0) : 0) - (x > 150 && x < 200 ? 7 : 0) - (x > 196 && x < 214 ? 3 : 0);
  for (let x = 0; x < 320; x++) { const m = mesa(x); for (let y = m; y < 112; y++) R.pset(x, y, rampa(hx(['#b08670', '#c09884', '#d2ac94', '#e2c2a6']), 2.6 - (y - m) * 0.06 + (y - m < 2 ? 0.6 : 0) + ((y - m) % 5 === 0 ? -0.4 : 0), x, y)); }
  // dos términos de dunas: la cara al sol (derecha) clara, la de sombra oscura, el filo de la cresta encendido, rizaduras
  const capaD = (y0, amp, f, fi, base, hasta) => { const cr = (x) => y0 - amp * (0.5 + 0.5 * Math.sin(x * f + fi) + 0.35 * Math.sin(x * f * 2.3 + fi * 1.7));
    for (let x = 0; x < 320; x++) { const c0 = cr(x), sl = cr(x + 1) - c0; for (let y = Math.round(c0); y < hasta; y++) { const dd = y - c0;
      R.pset(x, y, rampa(ARN, base + Math.max(-1.6, Math.min(1.4, sl * 2.4)) - dd * 0.04 + (dd < 1.5 ? 0.9 : 0) + (Math.sin(x * 0.35 + y * 1.4 + Math.sin(x * 0.05) * 4) > 0.86 ? -0.5 : 0), x, y)); } } };
  capaD(110, 8, 0.03, 0.4, 2.8, 140); capaD(126, 12, 0.022, 2.2, 3.0, 165);
  // las agujas de roca a la derecha (cara al sol, cara de sombra, estratos)
  for (const [cx, top, w] of [[274, 70, 16], [300, 88, 18], [252, 110, 10]]) for (let y = top; y < 152; y++) { const half = w * Math.min(1, (y - top + 4) / (152 - top) * 1.6) + Math.sin(y * 0.4 + cx) * 1.2;
    for (let x = Math.round(cx - half); x <= cx + half; x++) { const s = (x - cx) / Math.max(1, half); R.pset(x, y, Math.abs(s) > 0.92 ? hex('#2a160e') : rampa(hx(['#3a2016', '#5a3422', '#7e4c30', '#a86a42', '#cc8e5c', '#e8b07a']), 2.4 + s * 1.6 + ((y + Math.round(s * 3)) % 7 === 0 ? -0.9 : 0) + (H(x, y, 5) - 0.5) * 0.6, x, y)); } }
  // la cresta de delante, en diagonal, con su cara iluminada y rizaduras
  for (let x = 0; x < 320; x++) { const cr = 154 - 22 * x / 320 + Math.sin(x * 0.05) * 2; for (let y = Math.round(cr) - 1; y < 180; y++) { const dd = y - cr, riz = Math.sin(x * 0.16 + dd * 0.9 + Math.sin(x * 0.04) * 3);
    R.pset(x, y, dd < 0 ? ARN[5] : rampa(ARN, 4.0 - dd * 0.035 + (riz > 0.62 ? -1.3 : riz > 0.4 ? -0.5 : riz < -0.8 ? 0.6 : 0) + (dd < 2 ? 0.7 : 0) - Math.max(0, (dd - 14) * 0.03), x, y)); } }
  // matas secas con su sombra
  for (const [x, y] of [[58, 160], [128, 172], [186, 158], [240, 170], [300, 164]]) { for (let k = 0; k < 9; k++) { const a = -Math.PI / 2 + (k - 4) * 0.28; R.linea(x, y, Math.round(x + Math.cos(a) * (5 + k % 3)), Math.round(y + Math.sin(a) * (5 + k % 3)), k % 2 ? hex('#7a6a3a') : hex('#a8945a')); } for (let k = 2; k < 10; k++) luz(x + k, y + 1, ARN[1], 0.5); }
  // piedras con su sombra en la cara de delante
  for (const [x, y] of [[30, 172], [96, 168], [212, 174], [268, 162], [150, 176]]) { discoT(x, y, 3, hex('#6a4a34')); R.pset(x - 1, y - 2, hex('#a8805a')); R.pset(x, y - 2, hex('#8a6446')); for (let k = 4; k < 12; k++) luz(x + k, y + 2, ARN[1], 0.4); }
});
const p12 = (t) => {
  MEDIODIA();
  // el resplandor del sol, los velos de polvo (tres tonos, tres velocidades) y un halcón que planea
  for (let a = 0; a < 6.28; a += 0.26) { const r = 13 + Math.sin(t * 2 + a * 3) * 2; luz(236 + Math.cos(a) * r, 58 + Math.sin(a) * r, hex('#ffffff'), 0.5); }
  for (const [y, v, w, c] of [[26, 3, 150, '#f8dcb4'], [40, 6, 100, '#e8bc8c'], [68, 9, 130, '#fae6c8'], [84, 4, 90, '#d8a878']]) { const x0 = ((t * v + y * 7) % 470) - 150;
    for (let x = Math.round(x0); x < x0 + w; x++) { if (x < 0 || x > 319 || (x > 250 && y < 48)) continue; const u = (x - x0) / w, hh = Math.sin(u * Math.PI) * 3; for (let yy = Math.round(y - hh); yy <= y + hh; yy++) if (dz(x, yy, 0.5 * Math.sin(u * Math.PI))) luz(x, yy, hex(c), 0.8); } }
  { const a = t * 0.6; ave(120 + Math.cos(a) * 30, 46 + Math.sin(a) * 8, t, hex('#3a2418')); ave(60 + Math.cos(a * 0.8) * 20, 60 + Math.sin(a) * 4, t + 0.4, hex('#4a3020')); }
  // la calima: brillos que tiemblan sobre el horizonte
  for (let k = 0; k < 50; k++) { const x = (k * 37 + Math.floor(t * 20) * 3) % 320, y = 104 + (k % 6); luz(x, y + Math.round(Math.sin(t * 9 + k)), hex('#fff4d8'), 0.55); }
  // los tres Fremen cruzan la cresta (el paso sin ritmo del desierto); huellas detrás
  const cr = (x) => Math.round(154 - 22 * (x + 7) / 320 + Math.sin((x + 7) * 0.05) * 2);
  const u = (t - P12) / (P13 - P12), base = 14 + u * 150 + Math.sin(t * 3.1) * 2 + Math.sin(t * 1.7) * 1.5;
  for (let k = 0; k < 30; k++) { const hx0 = base - 52 - k * 6; if (hx0 > -6) { R.pset(Math.round(hx0) + 7, cr(Math.round(hx0)) + 1, ARN[1]); R.pset(Math.round(hx0) + 8, cr(Math.round(hx0)) + 1, ARN[2]); } }
  const filo = (k) => Math.max(0, 1 - Math.abs(t - (⟨57.40⟩ + k * 0.35)) / 0.45);
  const sudor = tramo(t, ⟨59.96⟩, ⟨60.3⟩) * (1 - tramo(t, ⟨60.9⟩, ⟨61.3⟩));
  [[DR.stilgarDR, 0], [PA.fremen, 24], [PA.fremenMujer, 46]].forEach(([def, d], k) => { const x = Math.round(base - d), s = cr(x);
    conFilo(def, x, s, t, { dir: 1, anda: true }, hex('#7ad8ff'), filo(k));
    if (sudor > 0) { const v = ((t - ⟨59.96⟩) * 1.4 + k * 0.2) % 1; for (const [dx, dy] of [[4, -22], [10, -20]]) { R.pset(x + dx, s + dy + Math.round(v * 6), hex('#8ad0ff')); R.pset(x + dx, s + dy + Math.round(v * 6) - 1, hex('#e0f6ff')); } if (v > 0.8) for (let a = 0; a < 6.28; a += 0.8) luz(x + 7 + Math.cos(a) * 4, s - 14 + Math.sin(a) * 3, hex('#c8f0ff'), 0.9); } });
  // la arena que el viento arranca de la cresta
  for (let k = 0; k < 34; k++) { const v = (t * 0.9 + k / 34) % 1, x = (k * 41 % 320) + v * 30; luz(x, cr(Math.round(x)) - 1 - v * 4, ARN[5], 0.7 * (1 - v)); }
};
// ═══ 13 · LA LÁMINA DEL DESTILTRAJE (fondo local): en el cuarto de trabajo de Kynes, la lámina clavada en la pared; las
//     gotas bajan a los talones, la bomba las limpia en «turns them back», suben por los tubos y llegan a la boca en «mouth» ═══
const MAD = hx(['#2a1a10', '#3e2818', '#563822', '#704a2e', '#8c5e3a', '#aa7a4e']);
const TINTA = hex('#5a3e2a'), TUBO = hex('#3a7ad8'), TUBOL = hex('#8ac4ff');
const LAMINA = capa(() => {
  // la pared de tablas con vetas y la luz de la vela
  for (let y = 0; y < 150; y++) for (let x = 0; x < 320; x++) { const tabla = Math.floor(x / 22), j = x % 22 === 0, veta = Math.sin(y * 0.15 + tabla * 2 + Math.sin(y * 0.05 + tabla) * 2 + x * 0.3) > 0.85;
    const l = 1.4 * Math.exp(-(((x - 40) / 90) ** 2 + ((y - 140) / 90) ** 2)) + 0.8 * Math.exp(-(((x - 170) / 120) ** 2));
    R.pset(x, y, rampa(MAD, 1.6 + l + (H(tabla, 1, 2) - 0.5) * 0.8 + (veta ? -0.6 : 0) - (j ? 1.4 : 0), x, y)); }
  // la estantería de la izquierda con tarros, libros y un frasco de agua
  for (const y of [70, 108]) { R.rect(0, y, 64, y + 3, MAD[4]); R.rect(0, y + 3, 64, y + 4, MAD[0]); }
  [[4, 58, '#3a5a8a'], [10, 56, '#8a3a2a'], [16, 60, '#5a7a3a'], [22, 54, '#a8843a'], [40, 60, '#4a6aa8'], [50, 62, '#c8b48a']].forEach(([x, y, c]) => { R.rect(x, y, x + 5, 69, K); R.rect(x + 1, y + 1, x + 4, 69, hex(c)); R.pset(x + 1, y + 2, hex('#ffffff')); });
  for (let k = 0; k < 7; k++) { const x = 4 + k * 7, hh = 18 + (k % 3) * 3; R.rect(x, 107 - hh, x + 5, 107, K); R.rect(x + 1, 108 - hh, x + 4, 107, hex(['#6a2a2a', '#2a4a6a', '#5a5a2a', '#4a2a5a', '#2a5a4a', '#7a5a2a', '#3a3a5a'][k])); R.rect(x + 1, 112 - hh, x + 4, 112 - hh, hex('#e8c060')); }
  // el destiltraje colgado de una percha a la derecha (vacío, como una prenda)
  R.rect(286, 50, 300, 51, MAD[5]); R.linea(293, 46, 293, 50, K);
  R.poligono([[282, 53], [304, 53], [306, 92], [300, 94], [300, 140], [295, 140], [293, 100], [291, 140], [286, 140], [286, 94], [280, 92]], (x, y) => rampa(hx(['#2e241c', '#4a3a2c', '#6a5640', '#8a7456']), 2 + ((y % 6) === 0 ? -0.7 : 0) + (x < 288 ? 0.6 : 0), x, y));
  for (let y = 58; y < 136; y += 4) R.pset(293, y, TUBO);
  // la lámina: papel viejo con su doble filete y chinchetas
  for (let y = 22; y <= 146; y++) for (let x = 86; x <= 262; x++) { const borde = (x - 86) < 2 || (262 - x) < 2 || (y - 22) < 2 || (146 - y) < 2; R.pset(x, y, borde ? hex('#a8905e') : rampa(hx(['#c8b088', '#dccaa0', '#ecdcb4', '#f6ead0']), 2.6 - Math.hypot(x - 174, y - 84) / 110 + (H(x >> 1, y >> 1, 4) > 0.93 ? -0.8 : 0), x, y)); }
  for (const [x0, y0, x1, y1] of [[92, 28, 256, 140]]) { R.rect(x0, y0, x1, y0, TINTA); R.rect(x0, y1, x1, y1, TINTA); R.rect(x0, y0, x0, y1, TINTA); R.rect(x1, y0, x1, y1, TINTA); }
  for (const [x, y] of [[89, 25], [259, 25], [89, 143], [259, 143]]) { discoT(x, y, 2, hex('#d8b040')); R.pset(x - 1, y - 1, hex('#fff0a0')); }
  // la figura de frente (contorno a tinta) con el traje: la mitad izquierda, el tejido; la derecha, el corte en capas
  const cuerpo = (x, y) => { const cx = 164, dx = x - cx, ax = Math.abs(dx);
    if (dx * dx + (y - 41) ** 2 <= 70) return 'cab'; if (y > 49 && y <= 55 && ax <= 3) return 'cue';
    const hombro = y > 54 && y <= 60 ? 12 + (y - 54) * 0.8 : 0, ancho = y > 60 && y <= 92 ? 16 - Math.max(0, (y - 64)) * 0.14 + Math.max(0, y - 84) * 0.25 : hombro;
    if (y > 54 && y <= 92 && ax <= ancho) return 'tor';
    if (y > 58 && y <= 100) { const c = 18 + (y - 58) * 0.16, w = 3.6 - (y - 58) * 0.03; if (Math.abs(ax - c) <= w) return 'bra'; }
    if (y > 100 && y <= 104 && Math.abs(ax - 25) <= 2.5) return 'man';
    if (y > 90 && y <= 132) { const w = 5 - (y - 90) * 0.035; if (Math.abs(ax - 6.5) <= w && ax >= 1) return 'pie'; }
    if (y > 132 && y <= 137 && ax >= 1 && ax <= 12) return 'tal'; return null; };
  for (let y = 30; y < 140; y++) for (let x = 130; x < 200; x++) { const z = cuerpo(x, y); if (!z) continue;
    const bord = !cuerpo(x - 1, y) || !cuerpo(x + 1, y) || !cuerpo(x, y - 1) || !cuerpo(x, y + 1);
    let c; if (bord) c = TINTA; else if (z === 'cab') c = (x - 164) ** 2 + (y - 44) ** 2 < 12 ? hex('#e0b898') : hex('#7a6448');
    else if (z === 'man') c = hex('#e0b898'); else if (z === 'tor' && x > 164) { const capa = (x - 164) % 6; c = capa < 2 ? hex('#e8b8a0') : capa < 4 ? (((x + y) & 1) ? hex('#d8d0c0') : hex('#b8b0a0')) : hex('#7a6448'); }
    else c = rampa(hx(['#5a4834', '#7a6448', '#9a8260']), 1.2 + ((y % 5) === 0 ? -0.6 : 0) + (x < 164 ? 0.4 : 0), x, y);
    R.pset(x, y, c); }
  // los bolsillos de los talones (con su bomba) y la boquilla
  for (const cx of [158, 170]) { R.rect(cx - 4, 132, cx + 4, 138, TINTA); R.rect(cx - 3, 133, cx + 3, 137, hex('#a88a62')); discoT(cx, 135, 1.5, hex('#c8c0a8')); }
  R.rect(166, 46, 172, 48, TINTA); R.rect(167, 47, 171, 47, hex('#a8a090'));
  // la lupa de las capas: un círculo a la derecha unido al torso por una línea de puntos
  discoT(228, 64, 20, (x, y, r) => (r > 0.93 ? TINTA : rampa(hx(['#e8b8a0', '#d8d0c0', '#7a6448']), Math.floor((x - 208) / 13.5) + 0.01, x, y)));
  for (let x = 208; x < 249; x++) for (let y = 45; y < 84; y++) if (Math.hypot(x - 228, y - 64) < 19 && Math.floor((x - 208) / 13.5) === 1 && ((x + y) % 4 === 0)) R.pset(x, y, hex('#9a9080'));
  R.linea(180, 70, 208, 64, (x, y, k) => (k % 3 === 0 ? TINTA : null));
  // la mesa de trabajo con la vela, la mascarilla, el calibre, un rollo de tubo y el cuaderno
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, rampa(MAD, (y < 153 ? 5 : 3.2 - (y - 153) * 0.05) + (Math.sin(x * 0.07 + y * 0.6 + Math.sin(x * 0.02) * 2) > 0.8 ? -0.6 : 0) + 1.2 * Math.exp(-(((x - 40) / 70) ** 2)), x, y));
  R.rect(0, 152, 319, 152, MAD[5]);
  R.rect(42, 140, 47, 151, K); R.rect(43, 141, 46, 151, hex('#efe2c4')); R.rect(38, 150, 51, 152, hex('#8a6a3a'));
  R.poligono([[92, 158], [112, 156], [116, 162], [96, 166]], hex('#5a4834')); discoT(102, 160, 2, hex('#2a201a')); discoT(108, 159, 2, hex('#2a201a'));
  for (let a = 0; a < 6.28; a += 0.08) for (const r of [5, 7]) R.pset(Math.round(246 + Math.cos(a) * r * 1.6), Math.round(164 + Math.sin(a) * r * 0.6), TUBO);
  R.rect(196, 160, 222, 161, hex('#a8a8b0')); R.rect(196, 160, 197, 168, hex('#a8a8b0')); R.rect(214, 160, 215, 166, hex('#a8a8b0'));
  R.rect(130, 162, 170, 172, K); R.rect(131, 163, 169, 171, hex('#e8dcc0')); R.rect(150, 163, 150, 171, hex('#a89870')); for (let y = 165; y < 171; y += 2) { R.rect(133, y, 147, y, hex('#b8a888')); R.rect(153, y, 167, y, hex('#b8a888')); }
  R.rect(286, 150, 300, 166, K); R.rect(287, 151, 299, 165, hex('#4a6a8a')); R.rect(290, 146, 296, 150, K); R.rect(291, 147, 295, 150, hex('#8a6a3a'));
});
// el camino de las gotas: torso → bajan por la pierna izquierda al talón → suben por el tubo de la pierna derecha → boca
const CAM1 = [[160, 70], [159, 92], [158, 112], [158, 134]], CAM2 = [[170, 134], [170, 112], [168, 92], [166, 70], [169, 56], [169, 47]];
const enCamino = (C, v) => { const L = []; let tot = 0; for (let i = 1; i < C.length; i++) { const d = Math.hypot(C[i][0] - C[i - 1][0], C[i][1] - C[i - 1][1]); L.push(d); tot += d; }
  let q = v * tot; for (let i = 1; i < C.length; i++) { if (q <= L[i - 1]) { const f = q / L[i - 1]; return [C[i - 1][0] + (C[i][0] - C[i - 1][0]) * f, C[i - 1][1] + (C[i][1] - C[i - 1][1]) * f]; } q -= L[i - 1]; } return C[C.length - 1]; };
const p13 = (t) => {
  LAMINA();
  // la llama de la vela, su halo, polvo en la luz y una polilla
  llama(44, 139, t, 0.8); for (let k = 0; k < 8; k++) { const a = t * (1 + k * 0.1) + k; luz(44 + Math.cos(a) * 30, 110 + Math.sin(a * 1.3) * 20, hex('#ffe8b0'), 0.6); }
  { const a = t * 3; R.pset(Math.round(56 + Math.cos(a) * 6), Math.round(128 + Math.sin(a * 2) * 4), hex('#d8c8a8')); }
  // el tubo azul que sube por la pierna derecha hasta la boca (se enciende con «tubes»)
  const tubos = tramo(t, ⟨64.04⟩, ⟨64.6⟩);
  for (let i = 1; i < CAM2.length; i++) R.linea(CAM2[i - 1][0], CAM2[i - 1][1], CAM2[i][0], CAM2[i][1], tubos > 0.5 && Math.floor(t * 6) % 2 ? TUBOL : TUBO);
  for (let i = 1; i < CAM1.length; i++) R.linea(CAM1[i - 1][0], CAM1[i - 1][1], CAM1[i][0], CAM1[i][1], (x, y, k) => (k % 2 ? hex('#c8a040') : null));
  // las gotas: amarillentas mientras bajan; en los talones la bomba las limpia («turns them back»); azules suben a la boca
  const limpia = t > ⟨62.22⟩, sube = t > ⟨64.04⟩;
  for (let k = 0; k < 5; k++) { const v = ((t - P13) * 0.45 + k / 5) % 1; const [x, y] = enCamino(CAM1, v); discoT(x, y, 1.6, hex('#d8b040')); R.pset(Math.round(x) - 1, Math.round(y) - 1, hex('#fff0a0')); }
  if (limpia) for (const cx of [158, 170]) for (let a = 0; a < 6.28; a += 0.5) luz(cx + Math.cos(a + t * 6) * 6, 135 + Math.sin(a + t * 6) * 4, hex('#a8e0ff'), 0.8);
  if (sube) for (let k = 0; k < 6; k++) { const v = Math.min((t - ⟨64.04⟩) * 0.65 - k * 0.17, ((t - ⟨64.04⟩) * 0.45 + k / 6) % 1 + (t > ⟨65.64⟩ ? 0 : 9)); if (v < 0 || v > 1) continue; const [x, y] = enCamino(CAM2, v); discoT(x, y, 1.7, hex('#4a9aff')); R.pset(Math.round(x) - 1, Math.round(y) - 1, hex('#d8f0ff')); }
  // en «mouth» la gota llega a la boquilla: un destello
  const boca = Math.max(0, 1 - Math.abs(t - ⟨65.64⟩) / 0.4); if (boca > 0) for (let a = 0; a < 6.28; a += 0.4) luz(169 + Math.cos(a) * (3 + boca * 5), 47 + Math.sin(a) * (3 + boca * 5), hex('#c8ecff'), 0.9);
  // en la lupa de las capas: el sudor pasa de la piel a la malla (gotitas que se mueven)
  for (let k = 0; k < 7; k++) { const v = ((t * 0.5 + k / 7) % 1), x = 212 + v * 22, y = 52 + ((k * 7) % 24) + Math.sin(v * 6 + k) * 2; if (Math.hypot(x - 228, y - 64) < 17) { R.pset(Math.round(x), Math.round(y), hex('#4a9aff')); R.pset(Math.round(x) + 1, Math.round(y), hex('#b8e0ff')); } }
  // la mano de Kynes entra por abajo con un puntero: toca la bomba del talón en «turns them back», sube por el tubo en
  // «tubes» y sigue hasta el pecho en «Because on Arrakis»
  const en1 = tramo(t, ⟨61.80⟩, ⟨62.20⟩), tap = Math.max(0, Math.sin((t - ⟨62.22⟩) * 9)) * (t > ⟨62.22⟩ && t < ⟨63.4⟩ ? 1 : 0);
  const sub = tramo(t, ⟨64.04⟩, ⟨64.48⟩), sub2 = tramo(t, ⟨66.58⟩, ⟨67.5⟩);
  if (en1 > 0) { const wx = 212, wy = Math.round(lerp(196, 166, en1) - 14 * sub - 10 * sub2 + tap * 2), tx = Math.round(lerp(lerp(172, 172, sub), 170, sub2)), ty = Math.round(lerp(lerp(137, 112, sub), 94, sub2) + tap);
    T.brazo(R, 234, wy + 34, wx, wy, '#b89a6a', -1, { codo: [228, wy + 18] });
    R.linea(wx - 12, wy - 2, tx, ty, hex('#4a2a14')); R.linea(wx - 12, wy - 3, tx, ty - 1, hex('#8a5a30')); R.pset(tx, ty, hex('#e8c060')); }
};

// ═══ 14 · EL PASILLO DEL AGUA (sietch cuarto, cámara puerta): la trampa de rocío gotea; en «single drop» la Fremen recoge
//     la gota en su cuenco sin dejar caer ni una; otro Fremen sale por la puerta y asiente ═══
const p14 = (t) => {
  const o = { encuadre: 'cuarto', camara: 'puerta' }, g = T.sietch(R, t, o), S = 150;
  // la gota grande que se forma en el extremo de la tubería y cae en «drop»
  const gx = 296, gy0 = 128, cae = tramo(t, ⟨69.28⟩ - 0.2, ⟨69.28⟩ + 0.1), crece = Math.min(1, (t - P14) / (⟨69.28⟩ - 0.25 - P14));
  // un haz de luz cálida del candil sobre el rincón del goteo
  R.poligono([[276, 100], [306, 100], [318, 170], [262, 170]], (x, y) => { const c = R.pget(x, y); return dz(x, y, 0.2) ? mez(c, hex('#ffd890'), 0.22) : c; });
  // la Fremen sostiene el cuenco bajo el goteo
  const fm = R.actor(PA.fremenMujer, 266, 172, t, { dir: 1, sostiene: [292, 160], sonrisa: t > ⟨69.4⟩, sorpresa: t > ⟨68.9⟩ && t < ⟨69.4⟩ });
  R.poligono([[285, 158], [299, 158], [297, 163], [287, 163]], K); R.poligono([[286, 159], [298, 159], [296, 162], [288, 162]], hex('#8a5a30')); R.linea(287, 159, 297, 159, t > ⟨69.28⟩ ? hex('#6ab4f0') : hex('#3a2a1a'));
  if (cae <= 0) { const r = 1.4 + crece * 2.6; discoT(gx, gy0 + r, r, hex('#6ab4f0')); R.pset(gx - 1, Math.round(gy0 + r - 1), hex('#e0f4ff')); for (let a = 0; a < 6.28; a += 0.5) luz(gx + Math.cos(a) * (r + 3), gy0 + r + Math.sin(a) * (r + 3), hex('#c8ecff'), 0.5 * crece); }
  else if (cae < 1) { const y = lerp(gy0 + 3, 158, cae); for (let a = 0; a < 6.28; a += 0.4) luz(gx - 3 * cae + Math.cos(a) * 6, y + Math.sin(a) * 6, hex('#c8ecff'), 0.6); discoT(gx - 3 * cae, y, 3.2, hex('#6ab4f0')); R.pset(Math.round(gx - 3 * cae - 1), Math.round(y - 1), hex('#e0f4ff')); }
  else { const v = tramo(t, ⟨69.3⟩, ⟨69.9⟩); for (let a = 0; a < 6.28; a += 0.3) luz(292 + Math.cos(a) * (2 + v * 14), 158 + Math.sin(a) * (1 + v * 4), hex('#d8f4ff'), 0.95 * (1 - v));
    if (v < 1) { const L = Math.round(3 + 4 * (1 - v)); for (let k = -L; k <= L; k++) { luz(292 + k, 150, hex('#ffffff'), 0.9); luz(292, 150 + k, hex('#ffffff'), 0.9); } } }
  // el Fremen que aparta la cortina, sale por la puerta y asiente en «freemen»
  const sale = tramo(t, ⟨69.6⟩, ⟨70.9⟩); const fx = Math.round(lerp(150, 196, sale));
  if (t > ⟨69.4⟩) R.actor(PA.fremen, fx, S, t, { dir: 1, anda: sale > 0 && sale < 1, sonrisa: t > ⟨70.6⟩, dedo: t > ⟨70.9⟩ && t < ⟨71.5⟩ });
  // un niño Fremen al fondo, en la puerta, que mira (respira)
  R.actor(PA.paulNino, 140, 148, t, { dir: 1, pal: pl({ H: '#2a1a14', C: '#7a6448', c: '#5a4834' }), sorpresa: t > ⟨69.3⟩ && t < ⟨69.9⟩ });
  T.sietchDelante(R, t, o);
};

''' + SALA15 + r'''
const Q15 = { p: P15, llega: ⟨73.2⟩, alza: ⟨74.14⟩, muertos: ⟨74.82⟩, tribu: ⟨75.42⟩ };
const p15 = (t) => sala15(t, Q15);

const efectos = [[⟨3.00⟩, 'papel'], [⟨5.38⟩, 'aviso'], [⟨7.0⟩, 'jet'], [⟨9.28⟩, 'whoosh'], [⟨10.95⟩, 'avalancha'], [⟨12.70⟩, 'pop'], [⟨14.98⟩, 'brillo'],
  [⟨18.6⟩, 'motor'], [⟨20.42⟩, 'flash'], [⟨22.2⟩, 'jet'], [⟨26.70⟩, 'aviso'], [⟨30.05⟩, 'publico'], [⟨33.85⟩, 'papel'], [⟨35.40⟩, 'puerta'],
  [⟨37.96⟩, 'burbujas'], [⟨43.4⟩, 'motor'], [⟨44.32⟩, 'avalancha'], [⟨45.9⟩, 'trueno'], [⟨48.8⟩, 'motor'], [⟨51.05⟩, 'palmada'], [⟨54.3⟩, 'viento'],
  [⟨57.40⟩, 'brillo'], [⟨59.96⟩, 'pop'], [⟨62.22⟩, 'maquina'], [⟨65.64⟩, 'burbujas'], [⟨69.30⟩, 'chof'], [⟨74.25⟩, 'burbujas'], [⟨75.45⟩, 'campana']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13], [P14, p14], [P15, p15]], { efectos, año: 0 });
'''

# los instantes de dr-arrakis en segundos, para congelar su último fotograma en dr-agua
def num_arrakis(s):
    for nombre, a, b in MARCAS['dr-arrakis']:
        pass
    return f'{s:.3f}'

AGUA = r'''
const FIN = E.duracion;
const Q1 = (s) => s;   // los instantes de dr-arrakis ya vienen en segundos de dr-arrakis
const QA = { p: 71.80, llega: 73.2, alza: 74.14, muertos: 74.82, tribu: 75.42 }, TA = 76.40;
const P2 = ⟨4.00⟩, P3 = ⟨9.48⟩, P4 = ⟨15.76⟩, P5 = ⟨22.75⟩;
const habla = (t) => (t > ⟨0.2⟩ && t < ⟨29.64⟩ ? Math.max(0, Math.sin(t * 11)) : 0);

// ═══ 1 · PAUSA: la sala común del sietch congelada (el último fotograma de dr-arrakis) en gris azulado; la alberca sigue a
//     color; Atom llega volando, se planta a su lado y en «notice this» la señala; en «science fiction» niega con el dedo ═══
let HEL = null, HELC = null;
const helado = () => { if (!HEL) { HELC = R.nuevo(); const prev = R.usar(HELC); sala15(TA, QA); R.usar(prev); HEL = HELC.slice(); } R.copiar(HEL); };
const p1 = (t) => {
  helado(); AT.pausa(R, tramo(t, 0.04, 0.34));
  // el agua de la alberca vuelve a color en «this»
  const u = tramo(t, ⟨0.58⟩, ⟨1.0⟩); if (u > 0) for (let y = 110; y <= 137; y++) for (let x = 100; x <= 220; x++) { const c = HELC[y * 320 + x], b = (c >> 16) & 255, r = c & 255; if (b > r + 20 && dz(x, y, u)) R.pset(x, y, c); }
  if (u > 0) AT.anillo(R, 160, 124, 64, 16, t, u);
  if (t < 0.8) { const v = tramo(t, 0.05, 0.8); AT.luciernaga(R, lerp(300, 262, v), lerp(70, 118, v) + Math.sin(t * 6) * 2, t, { dir: -1, cara: 'sorpresa' }); return; }
  const niega = t > ⟨1.62⟩ && t < ⟨2.6⟩;
  AT.atom(R, 262 + (niega ? Math.round(Math.sin(t * 14)) : 0), 156 - (t < 1.0 ? (1 - tramo(t, 0.8, 1.0)) * 6 : 0), t, { s: 2, dir: -1, pose: niega ? 'saluda' : t > ⟨0.3⟩ && t < ⟨1.6⟩ ? 'senala' : t > ⟨3.5⟩ ? 'saluda' : 'quieto', cara: niega ? 'guino' : t > ⟨3.0⟩ ? 'sonrisa' : 'sorpresa', habla: habla(t) });
};

// ═══ 2 · LA ESTACIÓN ESPACIAL (pausas estacion general): una astronauta entra flotando por la escotilla con su bolsa y la
//     conecta al reciclador; en «distilled» el tambor gira y sale una gota limpia; Atom flota y señala ═══
const p2 = (t) => {
  const o = { encuadre: 'estacion', cifra: 94 }, g = T.pausas(R, t, o);
  const v = tramo(t, P2 + 0.1, ⟨7.20⟩), ax = Math.round(lerp(222, 120, v)), ay = Math.round(lerp(104, 128, v) + Math.sin(t * 2) * 2);
  const destila = tramo(t, ⟨8.44⟩, ⟨8.8⟩);
  if (destila > 0) { for (let a = 0; a < 6.28; a += 0.3) luz(103 + Math.cos(a + t * 12) * 9, 52 + Math.sin(a + t * 12) * 9, hex('#c8f0ff'), 0.8);
    const gv = tramo(t, ⟨8.6⟩, ⟨9.3⟩); discoT(103, 64 + gv * 24, 2, hex('#4a9aff')); R.pset(102, Math.round(63 + gv * 24), hex('#e0f4ff')); }
  const r = R.actor(DR.astronautaDR, ax, ay, t, { dir: -1, sostiene: t < ⟨7.32⟩ ? true : [116, 112], sonrisa: t > ⟨8.5⟩ });
  { const [mx, my] = r.mano; R.rect(mx - 4, my - 3, mx + 1, my + 3, K); R.rect(mx - 3, my - 2, mx, my + 2, hex('#e8e0a0')); R.pset(mx - 3, my - 2, hex('#ffffff')); if (t > ⟨7.32⟩) R.linea(mx - 4, my, 112, 106, hex('#a8b0c0')); }
  const bob = Math.sin(t * 1.6) * 3;
  AT.atom(R, 190, 152 + bob, t, { s: 2, dir: -1, pose: t > ⟨8.2⟩ && t < ⟨9.3⟩ ? 'senala' : t > ⟨5.3⟩ && t < ⟨6.5⟩ ? 'saluda' : 'quieto', cara: t > ⟨8.6⟩ ? 'sonrisa' : 'normal', habla: habla(t) });
  T.pausasDelante(R, t, o);
};

// ═══ 3 · EL MÓDULO DEL EJERCICIO (fondo local): la astronauta corre en la cinta; el vaho y el sudor flotan hasta la rejilla
//     del aire en «air system», el ventilador las condensa en gotas que se van por el tubo; en «2023» la pantallita pasa
//     de 2022 a 2023; Atom corre en el aire a su lado ═══
const PAN = hx(['#4a5262', '#6e7888', '#98a2b2', '#c0c8d4', '#e0e6ee', '#f6f8fa']);
const MODULO = capa(() => {
  // paneles de la pared en dos tonos, con tornillos, juntas y la curva del módulo
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const px = x % 40, py = (y - 4) % 34, j = px === 0 || py === 0, curva = Math.abs(y - 90) / 90, tono = ((Math.floor(x / 40) + Math.floor((y - 4) / 34)) % 3 === 0) ? -0.5 : 0;
    R.pset(x, y, rampa(PAN, 4.2 - curva * 2.2 + tono + (px < 2 ? 0.5 : 0) - (j ? 1.4 : 0) + (H(x >> 2, y >> 2, 4) - 0.5) * 0.3, x, y));
    if ((px === 3 || px === 37) && (py === 3 || py === 31)) R.pset(x, y, PAN[0]); }
  // el suelo y el techo con sus raíles azules
  for (const y of [22, 150]) { R.rect(0, y, 319, y + 3, PAN[1]); R.rect(0, y, 319, y, PAN[3]); for (let x = 6; x < 320; x += 24) { R.rect(x, y - 4, x + 10, y - 3, hex('#3a6ac8')); R.pset(x, y - 4, hex('#8ab0ff')); } }
  // la ventanita (la Tierra va en vivo)
  R.rect(26, 34, 72, 66, K); R.rect(27, 35, 71, 65, PAN[1]); R.rect(30, 38, 68, 62, hex('#0a0e1c')); for (const [x, y] of [[28, 36], [70, 36], [28, 64], [70, 64]]) R.pset(x, y, PAN[4]);
  // la rejilla del aire y el intercambiador que condensa (el ventilador gira en vivo)
  R.rect(222, 46, 270, 94, K); R.rect(223, 47, 269, 93, PAN[2]); R.rect(226, 50, 266, 90, hex('#2a2e38'));
  R.rect(222, 96, 270, 112, K); R.rect(223, 97, 269, 111, PAN[3]); for (let x = 226; x < 268; x += 3) R.rect(x, 99, x, 109, PAN[1]);
  R.rect(270, 102, 319, 107, K); R.rect(270, 103, 319, 106, hex('#b8d8f0')); R.rect(270, 103, 319, 103, hex('#ffffff')); for (const x of [284, 304]) R.rect(x - 1, 100, x + 1, 109, PAN[0]);
  // la pantallita del año
  R.rect(170, 30, 210, 46, K); R.rect(171, 31, 209, 45, hex('#0e2a1a'));
  // un bastidor de equipos: cajones con asas, mandos, interruptores, y un mazo de cables que cuelga
  R.rect(76, 60, 168, 122, K); R.rect(77, 61, 167, 121, PAN[1]);
  for (let y = 63; y < 116; y += 14) for (let x = 79; x < 160; x += 22) { const c = PAN[3 + (((x >> 3) + (y >> 3)) % 2)]; R.rect(x, y, x + 19, y + 11, K); R.rect(x + 1, y + 1, x + 18, y + 10, c); R.rect(x + 1, y + 1, x + 18, y + 1, PAN[5]); R.rect(x + 7, y + 7, x + 12, y + 8, PAN[0]);
    discoT(x + 4, y + 4, 1.6, PAN[0]); R.pset(x + 4, y + 3, PAN[5]); R.rect(x + 14, y + 3, x + 16, y + 5, hex(['#e84a3a', '#3a8ae8', '#e8c040', '#4ac87a'][((x + y) >> 2) % 4])); }
  for (let k = 0; k < 3; k++) for (let x = 78; x < 168; x++) R.pset(x, 124 + k * 2 + Math.round(Math.sin((x - 78) / 90 * Math.PI) * (6 + k * 2)), ['#3a3a46', '#e8c040', '#3a6ac8'].map(hex)[k]);
  // bolsas de tela blanca con cintas y velcro; un portátil con su gráfica; herramientas pegadas con velcro
  for (const [x, y, w, h, c] of [[80, 30, 24, 18, '#f0ece0'], [110, 28, 18, 24, '#e8e4d0'], [282, 122, 28, 22, '#f0ece0'], [6, 100, 30, 22, '#e8e0cc'], [136, 30, 22, 16, '#dcd8c4']]) {
    R.rect(x, y, x + w, y + h, K); R.rect(x + 1, y + 1, x + w - 1, y + h - 1, hex(c)); R.rect(x + 1, y + 4, x + w - 1, y + 5, hex('#3a6ac8')); R.rect(x + 2, y + h - 4, x + 5, y + h - 2, hex('#c8c0a8')); R.pset(x + w - 3, y + 2, PAN[1]); }
  R.rect(34, 74, 70, 94, K); R.rect(35, 75, 69, 93, hex('#2a2e38')); R.rect(37, 77, 67, 91, hex('#12283e')); R.rect(32, 95, 72, 98, PAN[1]);
  for (let x = 38; x < 66; x++) R.pset(x, 86 - Math.round(Math.abs(Math.sin(x * 0.4)) * 6), hex('#4ae07a'));
  R.rect(244, 120, 266, 124, K); R.rect(245, 121, 265, 123, hex('#2a2a2a')); R.linea(246, 130, 256, 126, hex('#c84a3a')); R.linea(246, 131, 256, 134, hex('#c84a3a')); R.rect(256, 128, 262, 132, hex('#a8a8b0'));
  R.rect(176, 64, 206, 88, K); R.rect(177, 65, 205, 87, PAN[2]); for (let x = 180; x < 204; x += 4) R.rect(x, 68, x + 1, 84, PAN[1]); R.rect(186, 60, 196, 64, PAN[0]);
  for (let x = 0; x < 320; x += 1) R.pset(x, 27 + Math.round(Math.sin(x * 0.05) * 2), x % 60 < 30 ? hex('#e8c040') : hex('#3a3a46'));
  // la cinta de correr (T2): la base, los laterales, la barra y las presillas del suelo
  R.rect(96, 150, 206, 168, K); R.rect(97, 151, 205, 167, PAN[2]); R.rect(97, 151, 205, 152, PAN[4]); for (let x = 102; x < 204; x += 12) R.rect(x, 158, x + 6, 160, PAN[1]);
  R.rect(92, 128, 96, 168, K); R.rect(93, 129, 95, 167, PAN[1]);
  R.rect(206, 126, 210, 168, K); R.rect(207, 127, 209, 167, PAN[1]); R.rect(196, 124, 214, 127, K); R.rect(197, 125, 213, 126, hex('#e8c040'));
  for (const x of [20, 46, 240, 272, 300]) { R.rect(x, 152, x + 12, 156, K); R.rect(x + 1, 153, x + 11, 155, hex('#3a6ac8')); }
});
const p3 = (t) => {
  MODULO();
  // la Tierra por la ventanita
  R.recorte([30, 38, 68, 62]); discoT(60, 120, 70, (x, y) => rampa(hx(['#0a2a5a', '#1a4a8a', '#2a6ab8', '#4a8ad8']), 2.4 - Math.hypot(x - 60, y - 120) / 70 * 1.4, x, y));
  for (let k = 0; k < 10; k++) { const x = ((k * 13 + t * 3) % 60) + 20, y = 52 + (k % 4) * 3; discoT(x, y, 2, hex('#f0f4fa')); }
  R.recorte(null);
  // la cinta que corre (rayas que se desplazan)
  for (let x = 98; x < 205; x++) if ((x + Math.floor(t * 40)) % 8 < 2) R.pset(x, 151, PAN[1]);
  // el ventilador detrás de la rejilla: gira más deprisa desde «air system»
  const ven = t > ⟨11.66⟩ ? 14 : 4, ang = t * ven;
  for (let k = 0; k < 4; k++) { const a = ang + k * 1.571; for (let r = 2; r < 18; r++) R.pset(Math.round(246 + Math.cos(a) * r), Math.round(70 + Math.sin(a) * r), PAN[3]); }
  discoT(246, 70, 3, PAN[4]); for (let y = 52; y < 90; y += 4) R.rect(226, y, 266, y, PAN[1]);
  // la astronauta corre, sujeta por los arneses a los lados de la cinta
  const S = 151, cx = 140, r = R.actor(DR.astronautaDR, cx, S, t, { dir: 1, anda: true, sonrisa: t > ⟨14.2⟩ });
  R.linea(cx + 4, S - 12, 96, 150, hex('#3a3a46')); R.linea(cx + 10, S - 12, 206, 150, hex('#3a3a46'));
  // el vaho y el sudor que flotan hasta la rejilla
  for (let k = 0; k < 8; k++) { const a = ⟨9.56⟩ + k * 0.35, v = (t - a) / 2.2; if (v < 0 || v > 1) continue; const x = lerp(cx + 13, 236 + (k % 3) * 8, v), y = lerp(S - 20, 64 + (k % 4) * 6, v) - Math.sin(v * 3.14) * 10;
    if (k % 2) discoT(x, y, 2 + v * 1.5, (X, Y) => (dz(X, Y, 0.5) ? hex('#ffffff') : null)); else { discoT(x, y, 1.3, hex('#6ab4f0')); R.pset(Math.round(x), Math.round(y) - 1, hex('#e0f4ff')); } }
  // las gotas condensadas que se van por el tubo transparente (desde «caught by the air system»)
  if (t > ⟨12.0⟩) for (let k = 0; k < 6; k++) { const v = ((t - ⟨12.0⟩) * 0.6 + k / 6) % 1; discoT(266 + v * 56, 104.5, 1.2, hex('#3a8ae8')); }
  if (t > ⟨11.66⟩) for (let k = 0; k < 4; k++) { const v = ((t * 1.5 + k / 4) % 1); R.pset(230 + k * 10, 111 + Math.round(v * 3), hex('#4a9aff')); }
  // la pantallita: 2022 y en «2023», 2023 (con un destello)
  const nuevo = t > ⟨14.00⟩; R.numero(nuevo ? '2023' : '2022', 174, 42, { rampa: hx(['#2a8a4a', '#4ae07a', '#a8ffc0', '#4ae07a']), sombra: false });
  if (nuevo && t < ⟨14.6⟩) for (let a = 0; a < 6.28; a += 0.4) luz(190 + Math.cos(a) * 24, 38 + Math.sin(a) * 10, hex('#a8ffc0'), 0.6);
  // un boli y una libreta que flotan
  { const x = 120 + Math.sin(t * 0.7) * 6, y = 70 + Math.cos(t * 0.5) * 4; R.linea(Math.round(x), Math.round(y), Math.round(x + 6), Math.round(y - 2), hex('#3a6ac8')); R.rect(Math.round(x + 14), Math.round(y + 6), Math.round(x + 20), Math.round(y + 14), hex('#f0d060')); }
  // Atom corre en el aire a su lado; en «air system» señala la rejilla; en «2023» mira la pantalla
  const bob = Math.sin(t * 2) * 3, pose = t > ⟨11.9⟩ && t < ⟨13.3⟩ ? 'senala' : t > ⟨14.0⟩ ? 'brazos' : 'camina';
  AT.atom(R, 64, 146 + bob, t, { s: 2, dir: 1, pose, cara: t > ⟨14.0⟩ ? 'sorpresa' : 'sonrisa', habla: habla(t) });
};

// ═══ 4 · EL RECICLADOR (pausas estacion reciclador): la bolsa de salmuera se exprime en «squeezes», las gotas suben a los
//     depósitos (las mirillas se llenan) y la pantalla cuenta hasta 98 en «98»; luego, «de cada 100»; la astronauta entra
//     flotando, llena su bolsa mientras sube la cuenta y la alza y sonríe en «98»; una llave inglesa gira en el aire ═══
const p4 = (t) => {
  const ex = tramo(t, ⟨16.82⟩, ⟨20.6⟩), cifra = Math.round(lerp(93, 98, tramo(t, ⟨17.4⟩, ⟨20.82⟩)));
  const o = { encuadre: 'estacion', camara: 'reciclador', agua: 0.45 + 0.55 * ex, cifra }, g = T.pausas(R, t, o);
  // la bolsa de salmuera que se exprime (dos placas que aprietan) y las gotas que suben al depósito
  const ap = t > ⟨16.82⟩ ? (Math.sin((t - ⟨16.82⟩) * 4) * 0.5 + 0.5) : 0;
  for (const s of [-1, 1]) { const x = 169 + s * Math.round(34 - ap * 5); R.rect(x - 2, 92, x + 2, 130, K); R.rect(x - 1, 93, x + 1, 129, hex('#a8b0c0')); R.rect(x - 1, 93, x - 1, 129, hex('#e0e6ee')); }
  if (t > ⟨16.82⟩) for (let k = 0; k < 7; k++) { const v = ((t - ⟨16.82⟩) * 0.5 + k / 7) % 1, x = lerp(169, 102, v), y = lerp(94, 70, v) - Math.sin(v * 3.14) * 22; discoT(x, y, 1.5, hex('#4a9aff')); R.pset(Math.round(x) - 1, Math.round(y) - 1, hex('#e0f4ff')); }
  // «98» en grande sobre la pantalla, y debajo «100»
  const n98 = tramo(t, ⟨20.82⟩, ⟨21.1⟩), n100 = tramo(t, ⟨22.0⟩, ⟨22.2⟩);
  if (n98 > 0) { R.rect(216, 34, 266, 62, K); R.rect(217, 35, 265, 61, hex('#0e2a1a')); R.numero('98', 241, 58 - Math.round((1 - n98) * 4), { tam: 16, centro: true, rampa: hx(['#a8ffc0', '#4ae07a', '#2a8a4a', '#1a5a2a']) });
    for (let a = 0; a < 6.28; a += 0.3) luz(241 + Math.cos(a) * (28 + n98 * 4), 48 + Math.sin(a) * 18, hex('#a8ffc0'), 0.4 * (1 - tramo(t, ⟨21.2⟩, ⟨21.8⟩))); }
  if (n100 > 0) { R.rect(222, 64, 260, 76, K); R.rect(223, 65, 259, 75, hex('#0e2a1a')); R.rect(226, 63, 256, 63, hex('#4ae07a')); R.numero('100', 241, 74, { centro: true, rampa: hx(['#4ae07a', '#a8ffc0', '#4ae07a']) }); }
  // la astronauta entra flotando por la derecha con su bolsa vacía, la llena en el grifo del reciclador mientras sube la
  // cuenta y en «98» la alza, sonríe y bebe; una llave inglesa suelta gira despacio en el aire
  { const v = tramo(t, ⟨16.2⟩, ⟨18.0⟩), vs = v * v * (3 - 2 * v), ax = Math.round(lerp(340, 290, vs)), ay = Math.round(140 + Math.sin(t * 1.3) * 2), alza = t > ⟨20.82⟩;
    const r = R.actor(DR.astronautaDR, ax, ay, t, { dir: -1, sostiene: alza ? [ax - 1, ay - 19] : [ax - 7, ay - 12], sonrisa: alza, anda: v > 0 && v < 1 });
    if (r && r.mano) { const [mx, my] = r.mano, ll = tramo(t, ⟨18.0⟩, ⟨20.82⟩); R.rect(mx - 3, my - 7, mx + 3, my + 1, K); R.rect(mx - 2, my - 6, mx + 2, my, hex('#e8f4ff'));
      const nv = Math.round(ll * 5); if (nv > 0) R.rect(mx - 2, my + 1 - nv, mx + 2, my, hex('#4a9aff')); R.pset(mx - 2, my - 6, hex('#ffffff')); R.linea(mx, my - 8, mx + 1, my - 11, hex('#e84a3a'));
      if (ll > 0 && ll < 1) for (let k = 0; k < 3; k++) { const u = ((t * 1.6 + k / 3) % 1); discoT(lerp(mx - 18, mx, u), my - 8 - Math.sin(u * 3.14) * 6, 1, hex('#4a9aff')); } }
    const wx = 300 + Math.sin(t * 0.4) * 7, wy = 64 + Math.cos(t * 0.5) * 4, wa = t * 0.9;
    for (let i = -5; i <= 5; i++) R.pset(Math.round(wx + Math.cos(wa) * i), Math.round(wy + Math.sin(wa) * i), i > 3 ? hex('#6a6e78') : hex('#a8acb8'));
    for (const s2 of [-1, 1]) R.pset(Math.round(wx + Math.cos(wa) * 6 + Math.cos(wa + s2 * 1.2) * 2), Math.round(wy + Math.sin(wa) * 6 + Math.sin(wa + s2 * 1.2) * 2), hex('#a8acb8')); }
  // Atom flota delante de los depósitos: señala la bolsa en «squeezes» y celebra en «98»
  const bob = Math.sin(t * 1.7) * 3;
  AT.atom(R, 120, 166 + bob, t, { s: 2, dir: 1, pose: t > ⟨20.82⟩ && t < ⟨21.9⟩ ? 'brazos' : t > ⟨16.6⟩ && t < ⟨18.6⟩ ? 'senala' : t > ⟨21.9⟩ ? 'senala' : 'quieto', cara: t > ⟨20.82⟩ ? 'sonrisa' : 'normal', habla: habla(t) });
  T.pausasDelante(R, t, o);
};

// ═══ 5 · LA COCINA DE LA ESTACIÓN (fondo local): por el tubo de la pared un vaso de agua da la vuelta entera; en «drink»
//     Atom prueba la pajita del destiltraje, pone cara de asco en «once inside» y se encoge de hombros en «someone»;
//     la astronauta, que bebe de su bolsa, se ríe ═══
const COCINA = capa(() => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const px = x % 46, py = y % 38, j = px === 0 || py === 0, tono = ((Math.floor(x / 46) + Math.floor(y / 38)) % 3 === 1) ? -0.45 : 0;
    R.pset(x, y, rampa(PAN, 4 - Math.abs(y - 86) / 90 * 1.8 + tono + (py < 2 ? 0.4 : 0) - (j ? 1.3 : 0) + (H(x >> 2, y >> 2, 6) - 0.5) * 0.3, x, y));
    if ((px === 3 || px === 43) && (py === 3 || py === 35)) R.pset(x, y, PAN[0]); }
  // taquillas con asas y etiquetas de colores
  for (let x = 150; x < 228; x += 26) for (const y of [30, 70]) { if (x > 200 && y === 30) continue; R.rect(x, y, x + 22, y + 34, K); R.rect(x + 1, y + 1, x + 21, y + 33, PAN[4]); R.rect(x + 1, y + 1, x + 21, y + 2, PAN[5]); R.rect(x + 9, y + 14, x + 13, y + 16, PAN[1]); R.rect(x + 3, y + 4, x + 8, y + 6, hex(['#e84a3a', '#3a8ae8', '#e8c040'][((x + y) >> 3) % 3])); R.rect(x + 3, y + 24, x + 18, y + 25, PAN[2]); }
  // el dispensador de agua potable con su boquilla, botones y pantallita
  R.rect(60, 46, 108, 112, K); R.rect(61, 47, 107, 111, PAN[3]); R.rect(61, 47, 107, 49, PAN[5]); R.rect(66, 54, 102, 66, K); R.rect(67, 55, 101, 65, hex('#0e2a1a'));
  for (let k = 0; k < 4; k++) { R.rect(68 + k * 9, 72, 74 + k * 9, 77, K); R.rect(69 + k * 9, 73, 73 + k * 9, 76, hex(['#3a8ae8', '#e84a3a', '#4ac87a', '#e8c040'][k])); R.pset(69 + k * 9, 73, hex('#ffffff')); }
  R.rect(80, 84, 88, 98, K); R.rect(81, 85, 87, 97, PAN[1]); R.rect(83, 98, 85, 102, K); R.rect(64, 104, 104, 108, PAN[1]); for (let x = 66; x < 104; x += 4) R.pset(x, 106, PAN[0]);
  // el calentador de comida abierto, con sobres, y debajo el huerto de lechugas con su luz rosa
  R.rect(112, 66, 146, 92, K); R.rect(113, 67, 145, 91, hex('#8a8e98')); for (let k = 0; k < 4; k++) { R.rect(116 + k * 7, 70, 121 + k * 7, 88, K); R.rect(117 + k * 7, 71, 120 + k * 7, 87, hex(['#c84a3a', '#e8a040', '#4a8a4a', '#a83a8a'][k])); R.rect(117 + k * 7, 73, 120 + k * 7, 74, hex('#ffffff')); }
  R.rect(112, 96, 146, 120, K); R.rect(113, 97, 145, 119, hex('#3a1a3a')); R.rect(113, 97, 145, 99, hex('#ff6ad8'));
  for (let k = 0; k < 5; k++) { const cx = 118 + k * 6; for (let a = 0; a < 7; a++) { R.linea(cx, 116, cx + Math.round(Math.cos(a * 0.45 + 0.5) * 4) * (a % 2 ? 1 : -1), 116 - 3 - (a % 3) * 2, hex(['#4ac84a', '#7ae05a', '#2e8a2e'][a % 3])); } }
  R.rect(113, 117, 145, 119, hex('#6a4a2a'));
  // bolsas de bebida pegadas con velcro junto al dispensador, con sus pajitas de colores
  for (let k = 0; k < 3; k++) { const x = 30 + k * 9; R.rect(x, 50 + k * 4, x + 6, 62 + k * 4, K); R.rect(x + 1, 51 + k * 4, x + 5, 61 + k * 4, hex('#e8f4ff')); R.rect(x + 1, 57 + k * 4, x + 5, 61 + k * 4, hex(['#e8a040', '#c84a3a', '#6ab4f0'][k])); R.linea(x + 3, 50 + k * 4, x + 4, 45 + k * 4, hex(['#e84a3a', '#3a8ae8', '#e8c040'][k])); }
  R.rect(28, 70, 54, 74, hex('#d8d0b8')); R.rect(30, 78, 52, 96, K); R.rect(31, 79, 51, 95, hex('#e8e0cc')); R.rect(31, 82, 51, 83, hex('#3a6ac8')); R.linea(34, 90, 44, 86, hex('#a8a8b0')); R.linea(34, 91, 44, 94, hex('#a8a8b0'));
  // la mesa con su bandeja de velcro y sobres de comida
  R.rect(150, 122, 272, 128, K); R.rect(151, 123, 271, 127, PAN[2]); R.rect(151, 123, 271, 123, PAN[4]); R.rect(206, 128, 210, 150, K); R.rect(207, 128, 209, 150, PAN[1]);
  for (let k = 0; k < 6; k++) { const x = 158 + k * 18; R.rect(x, 114, x + 12, 122, K); R.rect(x + 1, 115, x + 11, 121, hex(['#e8e0c0', '#c84a3a', '#e8c040', '#4a8ac8', '#e8e0c0', '#8a5a3a'][k])); R.rect(x + 3, 116, x + 9, 117, hex('#ffffff')); }
  // la ventanita (la Tierra va en vivo), una toalla colgada y un saco de carga a la derecha
  R.rect(230, 30, 268, 62, K); R.rect(231, 31, 267, 61, PAN[1]); R.rect(234, 34, 264, 58, hex('#0a0e1c'));
  R.rect(232, 78, 250, 104, K); R.rect(233, 79, 249, 103, hex('#6a9ad8')); for (let y = 82; y < 103; y += 4) R.rect(233, y, 249, y, hex('#4a7ab8')); R.rect(238, 74, 244, 78, PAN[0]);
  R.rect(254, 84, 276, 116, K); R.rect(255, 85, 275, 115, hex('#c8c0a0')); R.rect(255, 98, 275, 100, hex('#8a8264')); R.rect(262, 88, 268, 92, hex('#e8c040'));
  R.rect(0, 158, 319, 179, PAN[1]); for (let x = 0; x < 320; x += 20) R.rect(x, 158, x, 179, PAN[0]); R.rect(0, 158, 319, 158, PAN[3]); for (let x = 6; x < 320; x += 40) { R.rect(x, 164, x + 14, 167, K); R.rect(x + 1, 165, x + 13, 166, hex('#3a6ac8')); }
  // el tubo del agua que rodea la pared (el circuito): de cristal, con abrazaderas
  const tubo = (x0, y0, x1, y1) => { R.rect(x0 - 2, y0 - 2, x1 + 2, y1 + 2, K); R.rect(x0 - 1, y0 - 1, x1 + 1, y1 + 1, hex('#b8d8f0')); R.rect(x0 - 1, y0 - 1, x1 + 1, y0 - 1, hex('#ffffff')); };
  tubo(18, 26, 222, 26); tubo(18, 26, 18, 148); tubo(18, 148, 280, 148); tubo(280, 70, 280, 148); tubo(222, 26, 222, 70); tubo(222, 70, 280, 70);
  for (const [x, y] of [[60, 26], [120, 26], [18, 80], [100, 148], [200, 148], [280, 110]]) R.rect(x - 3, y - 3, x + 3, y + 3, PAN[0]);
  // el recicladorcito del circuito (abajo a la izquierda)
  R.rect(24, 122, 50, 146, K); R.rect(25, 123, 49, 145, PAN[2]); discoT(37, 134, 6, PAN[0]); discoT(37, 134, 4, hex('#3a8ae8')); R.pset(35, 132, hex('#e0f4ff'));
});
const CIRC = [[18, 26], [222, 26], [222, 70], [280, 70], [280, 148], [18, 148], [18, 26]];
const p5 = (t) => {
  COCINA();
  R.recorte([234, 34, 264, 58]); discoT(250, 110, 60, (x, y) => rampa(hx(['#0a2a5a', '#1a4a8a', '#2a6ab8', '#4a8ad8']), 2.4 - Math.hypot(x - 250, y - 110) / 60 * 1.4, x, y)); for (let k = 0; k < 8; k++) discoT(((k * 11 + t * 3) % 50) + 226, 52 + (k % 3) * 3, 2, hex('#f0f4fa')); R.recorte(null);
  // el agua que corre por el tubo y el vaso que da la vuelta entera
  for (let k = 0; k < 30; k++) { const [x, y] = enCamino(CIRC, ((t * 0.08 + k / 30) % 1)); R.pset(Math.round(x), Math.round(y), hex('#3a8ae8')); }
  const vv = tramo(t, P5 + 0.2, FIN - 0.4), [vx, vy] = enCamino(CIRC, vv);
  { const x = Math.round(vx), y = Math.round(vy); R.rect(x - 4, y - 6, x + 4, y + 5, K); R.rect(x - 3, y - 5, x + 3, y + 4, hex('#e8f4ff')); R.rect(x - 3, y - 1, x + 3, y + 4, hex('#4a9aff')); R.pset(x - 2, y - 4, hex('#ffffff')); }
  // la pantallita del dispensador con su número de litros que baja
  { const nv = 0.35 + 0.6 * (0.5 + 0.5 * Math.sin((t - P5) * 0.9)); R.rect(69, 58, 69 + Math.round(30 * nv), 62, hex('#4ae07a')); R.rect(69, 58, 69 + Math.round(30 * nv), 58, hex('#a8ffc0')); for (let x = 70; x < 100; x += 6) R.pset(x, 63, hex('#2a8a4a')); }
  // la astronauta bebe de su bolsa flotando y se ríe de Atom
  const ab = Math.sin(t * 1.4) * 2, ar = R.actor(DR.astronautaDR, 232, Math.round(116 + ab), t, { dir: -1, sostiene: true, sonrisa: t > ⟨27.9⟩, habla: t > ⟨28.0⟩ && t < ⟨28.9⟩ && Math.sin(t * 10) > 0 });
  { const [mx, my] = ar.mano; R.rect(mx - 3, my - 4, mx + 2, my + 3, K); R.rect(mx - 2, my - 3, mx + 1, my + 2, hex('#e8f4ff')); R.rect(mx - 2, my, mx + 1, my + 2, hex('#6ab4f0')); R.linea(mx, my - 4, mx + 2, my - 9, hex('#e84a3a')); }
  // Atom con la bolsita del destiltraje y su tubo: lo prueba en «drink», asco en «once inside», hombros en «someone»
  const bob = Math.sin(t * 1.6) * 3, prueba = t > ⟨27.08⟩ && t < ⟨28.6⟩, asco = t > ⟨27.72⟩ && t < ⟨28.94⟩, hombros = t > ⟨28.94⟩;
  const a = AT.atom(R, 140, 160 + bob, t, { s: 2, dir: 1, pose: hombros ? 'brazos' : 'sostiene', cara: asco ? 'triste' : hombros ? 'normal' : t > ⟨25.4⟩ ? 'sonrisa' : 'normal', habla: asco || prueba ? 0 : habla(t) });
  if (!hombros) { const [mx, my] = a.mano, [cx, cy] = a.centro;
    R.rect(mx - 4, my - 3, mx + 4, my + 5, K); R.rect(mx - 3, my - 2, mx + 3, my + 4, hex('#6a5640')); R.rect(mx - 3, my - 2, mx + 3, my - 1, hex('#8a7456'));
    const bx = prueba ? cx + 6 : mx + 8, by = prueba ? cy + 6 : my - 10; R.linea(mx + 3, my - 2, bx, by, hex('#3a7ad8')); R.linea(mx + 4, my - 2, bx + 1, by, hex('#8ac4ff')); R.rect(bx, by - 1, bx + 2, by + 1, K);
    if (asco) { const [hx0, hy0] = a.centro; for (let k = 0; k < 9; k++) R.pset(Math.round(hx0 - 10 + k * 2.5), Math.round(hy0 - 24 + Math.sin(k + t * 12) * 1.5), hex('#7ac84a')); } }
  else { const [cx, cy] = a.centro; R.icono('?', Math.round(cx + 14), Math.round(cy - 34), hex('#ffd34a'), K, 2); }
};

const efectos = [[0.1, 'tapestop'], [0.85, 'pop'], [⟨0.6⟩, 'brillo'], [⟨7.32⟩, 'interruptor'], [⟨8.44⟩, 'maquina'], [⟨10.0⟩, 'pasos'], [⟨11.70⟩, 'viento'], [⟨14.00⟩, 'bip'],
  [⟨16.82⟩, 'burbujas'], [⟨20.82⟩, 'brillo'], [⟨22.0⟩, 'bip'], [⟨27.08⟩, 'burbujas'], [⟨27.75⟩, 'boing'], [⟨28.94⟩, 'pop']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5]], { efectos, año: 0 });
'''

# las utilidades de la escena del jardín y la lámina (llama, enCamino) se usan en las dos escenas
E = {}
E['dr-arrakis'] = ('Arrakis', '''// DR-ARRAKIS (frases 7–9): el regalo envenenado, la llegada a Arrakeen, el gusano y el destiltraje. Quince planos:
// 1. el salón del emperador (fondo local): Shaddam en silueta contra el ventanal; Irulan baja con el pergamino y se lo da a
//    Leto en «gives»; en «trap» se enciende el sello y brillan los ojos del emperador;  2. Caladan (castillo general): Leto lee
//    la orden bajo la lluvia, despegan las fragatas en «leave Caladan», en «Arrakis» señala el cielo;  3. el globo (orbita
//    globo): se vuelve de arena en «sand», la gota tachada en «never rains», la mano de Leto toca el globo en «spice»;
// 4. la nave de la Cofradía (fondo local): la flota entra en su bodega y en «between the stars» pliega el espacio;
// 5. la órbita (orbita general): se van las naves negras de los Harkonnen y bajan las verdes; alarma en «enemies»;
// 6. el balcón de Arrakeen (balcon general): la familia llega, Leto saluda en «Arrakeen», se iza el halcón;  7. los
//    aposentos (aposentos general): huele a Harkonnen, Jessica arranca su estandarte, una criada espía en «spy»;
// 8. el jardín (fondo local): palmeras, fuente y aspersores en «drinks water»; por la verja, la cola de los cántaros;
// 9. la cosechadora (desierto general, día): el ornitóptero saca a los trabajadores, la ola del gusano se la traga en
//    «whole»;  10. desde la roca (desierto roca): el ornitóptero se posa y bajan los trabajadores en «save the workers»;
// 11. el sietch al atardecer (sala entrada): los Fremen ven pasar la nave del duque; Stilgar alza la mano en «lord»;
// 12. el desierto a mediodía (fondo local): tres Fremen con destiltraje; el filo azul en «stillsuit», el sudor en «sweat»;
// 13. la lámina del destiltraje (fondo local): las gotas bajan, se limpian en «turns them back» y llegan a la boca en «mouth»;
// 14. el pasillo del agua (cuarto puerta): la gota de la trampa de rocío cae en el cuenco en «single drop»;
// 15. la sala común (sala general): Stilgar vierte el agua de la tribu en la alberca; todos alzan las manos en «tribe».''',
    W('dr-arrakis', COMUN + ARRAKIS))

E['dr-agua'] = ('El agua', '''// DR-AGUA (frase 10), PAUSA «fíjate»: la Estación Espacial recicla el agua. Cinco planos:
// 1. la sala común del sietch congelada (el último fotograma de dr-arrakis) en gris azulado; la alberca vuelve a color y
//    Atom llega volando y la señala;  2. la Estación (pausas estacion general): la astronauta conecta su bolsa al
//    reciclador, en «distilled» gira el tambor;  3. el módulo del ejercicio (fondo local): el vaho y el sudor van a la
//    rejilla del aire en «air system», la pantallita pasa a 2023 en «2023»;  4. el reciclador (pausas estacion
//    reciclador): la salmuera se exprime en «squeezes», la pantalla cuenta hasta 98 en «98» y luego «100»; la astronauta
//    entra flotando, llena su bolsa mientras sube la cuenta y la alza sonriendo en «98»;  5. la cocina
//    de la estación (fondo local): el vaso da la vuelta entera al circuito; gag de la pajita del destiltraje.''',
    W('dr-agua', COMUN + r'''
const llama = (x, y, t, s = 1) => {};
const enCamino = (C, v) => { const L = []; let tot = 0; for (let i = 1; i < C.length; i++) { const d = Math.hypot(C[i][0] - C[i - 1][0], C[i][1] - C[i - 1][1]); L.push(d); tot += d; }
  let q = v * tot; for (let i = 1; i < C.length; i++) { if (q <= L[i - 1]) { const f = q / L[i - 1]; return [C[i - 1][0] + (C[i][0] - C[i - 1][0]) * f, C[i - 1][1] + (C[i][1] - C[i - 1][1]) * f]; } q -= L[i - 1]; } return C[C.length - 1]; };
''' + SALA15 + AGUA))
