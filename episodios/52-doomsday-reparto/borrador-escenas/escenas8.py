import json
import os
import re

# Borrador de escenas del ep52, grupo 8: qe-dudas (frases 26–28: Hulk y Wanda; la escena tras los créditos de Brand New
# Day, «según quienes la han visto»; Lobezno y Deadpool) y qe-cierre (frases 29–31: las fechas, el chico del jardín y
# la despedida de Atom a cámara con la máscara reflejada un instante en la ventana). Los instantes se escriben ⟨s⟩
# (segundos de la escena, de la voz inglesa, sacados de linea.json) y se pasan a en('marca', fracción).
# Además de qe-comun.js usa del 19 (do-comun.js) Nueva York nevada y la rueda de prensa, del 41 (dd-comun.js) el cine,
# el estudio de Atom, el plató y la sala de calificación, y del 45 (vd-comun.js) Battleworld.
# Fondos locales: la sala de guionistas (qe-dudas 15), la papelera de los rumores (qe-dudas 16), la plataforma de
# lanzamiento (qe-cierre 6), la casa desde el camino (8), el jardín desde el porche (11), el recibidor (12), el columpio
# de noche (13) y la ventana (14).
RAIZ = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..'))
MAR = json.load(open(os.path.join(RAIZ, 'atomo/plato/escenas/marcas-ep52.json'), encoding='utf-8'))


def W(id_, cuerpo):
    m = MAR[id_]['marcas']
    frs = sorted([(k, v, m[k + '_fin']) for k, v in m.items() if not k.endswith('_fin')], key=lambda x: x[1])

    def rep(mo):
        s = float(mo.group(1))
        k, a, b = frs[0]
        for (k2, a2, b2) in frs:
            if s >= a2 - 0.25:
                k, a, b = k2, a2, b2
        return f"en('{k}', {(s - a) / (b - a):.4f})"
    return re.sub(r'⟨([0-9.]+)⟩', rep, cuerpo)


IMPORTS = r'''
import * as D19 from '/atomo/plato/escenas/do-comun.js';
import * as DD from '/atomo/plato/escenas/dd-comun.js';
import * as VD from '/atomo/plato/escenas/vd-comun.js';
'''

COMUN = r'''
const AT = T.AT, K = hex('#1a1424'), QE = T.QE, BLANCO = hex('#ffffff');
const H = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const dz = (x, y, u) => u * 16 > B4[((y & 3) << 2) | (x & 3)] + 0.5;   // trama ordenada
const mez = (c1, c2, a) => { a = a < 0 ? 0 : a > 1 ? 1 : a; const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0; };
const ease = (u) => u * u * (3 - 2 * u);
const voz = (t) => Math.min(1, (E.energia(t) || 0) * 1.4);
const labios = (t) => voz(t) > 0.3 && Math.sin(t * 17) > -0.2;   // la boca de un chibi que habla con la voz
const ri = Math.round;
// un fondo fijo en su búfer (se pinta una vez, con R.usar(prev) para no romper los fundidos)
const CAPAS = {};
const fijo = (k, f) => { if (!CAPAS[k]) { const b = R.nuevo(); const prev = R.usar(b); f(); R.usar(prev); CAPAS[k] = b; } return CAPAS[k]; };
// lo que se dibuja dentro de f queda recortado a r (pset, linea, poligono, disco y los chibis; R.rect no)
const dentro = (r, f) => { R.recorte(r); f(); R.recorte(null); };
const luz = (cx, cy, rx, col, a, ry = rx) => { for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(179, cy + ry); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(319, cx + rx); x++) { const d = Math.hypot((x - cx) / rx, (y - cy) / ry); if (d < 1) R.pset(x, y, mez(R.pget(x, y), col, (1 - d) * (1 - d) * a)); } };
const tinta = (x0, y0, x1, y1, col, a) => { for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) R.pset(x, y, mez(R.pget(x, y), col, a)); };
const caja = (x0, y0, x1, y1, c, b = K) => { R.rect(x0, y0, x1, y1, b); R.rect(x0 + 1, y0 + 1, x1 - 1, y1 - 1, c); };
// una bola tramada (a: cuánto se ve, 0–1)
const bola = (cx, cy, r, col, a = 1) => { for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r && (a >= 1 || dz(x, y, a))) R.pset(x, y, col); };
// nube de tres tonos, solo donde la máscara del cielo deja (m: Uint8Array 320×180, o null)
const nubeM = (m, cx, cy, w, c) => { const bs = [[0, 0, 0.3], [-0.3, 0.06, 0.22], [0.3, 0.05, 0.24], [-0.1, -0.12, 0.24], [0.14, -0.08, 0.2]];
  const d = (x0, y0, r, col) => { for (let y = Math.floor(y0 - r); y <= y0 + r; y++) for (let x = Math.floor(x0 - r); x <= x0 + r; x++) if ((x - x0) ** 2 + (y - y0) ** 2 <= r * r && x >= 0 && x < 320 && y >= 0 && y < 180 && (!m || m[y * 320 + x])) R.pset(x, y, col); };
  for (const [dx, dy, r] of bs) d(cx + dx * w, cy + dy * w + 1, r * w, c[0]);
  for (const [dx, dy, r] of bs) d(cx + dx * w, cy + dy * w, r * w * 0.9, c[1]);
  for (const [dx, dy, r] of bs) if (dy < 0.02) d(cx + dx * w - 1, cy + dy * w - 2, r * w * 0.55, c[2]); };
const pajaro = (x, y, t, k, c) => { const a = Math.sin(t * 9 + k) > 0; x = ri(x); y = ri(y); R.pset(x, y, c); R.pset(x - 1, y - (a ? 1 : 0), c); R.pset(x - 2, y - (a ? 2 : 0), c); R.pset(x + 1, y - (a ? 1 : 0), c); R.pset(x + 2, y - (a ? 2 : 0), c); };
const sombra = (x, y, w = 7, a = 0.3) => { for (let i = -w; i <= w; i++) for (const dy of [0, 1]) { if (dy && Math.abs(i) > w - 2) continue; R.pset(ri(x + i), ri(y + dy), mez(R.pget(ri(x + i), ri(y + dy)), K, a)); } };
const destello = (x, y, r, c, c2 = BLANCO) => { x = ri(x); y = ri(y); for (let k = -r; k <= r; k++) { R.pset(x + k, y, Math.abs(k) < r / 2 ? c2 : c); R.pset(x, y + k, Math.abs(k) < r / 2 ? c2 : c); } if (r > 3) { R.pset(x - 1, y - 1, c); R.pset(x + 1, y + 1, c); R.pset(x + 1, y - 1, c); R.pset(x - 1, y + 1, c); } };
const aros = (x, y, u, r0, r1, col, n = 2, ry = 0.9) => { for (let k = 0; k < n; k++) { const v = u - k * 0.18; if (v <= 0 || v >= 1) continue; const r = r0 + (r1 - r0) * v, m = ri(r * 6.3); for (let a = 0; a < m; a++) if ((a + k) % 2 === 0) { const p = a / m * Math.PI * 2; R.pset(ri(x + Math.cos(p) * r), ri(y + Math.sin(p) * r * ry), col); } } };
const corazon = (x, y, c = hex('#e8405a')) => { const F = ['.kk.kk.', 'kRRkRRk', 'kRRRRRk', '.kRRRk.', '..kRk..', '...k...']; R.dibujo(F, ri(x - 3), ri(y - 3), 1, { k: K, R: c }); R.pset(ri(x - 2), ri(y - 2), hex('#ffd0d8')); };
// vapor que sube (de una taza, un vaso o una tetera)
const vapor = (x, y, t, n = 3, alto = 14, col = hex('#e8e8f0')) => { for (let k = 0; k < n; k++) { const u = (t * 0.55 + k / n) % 1, px = x + Math.sin(t * 2.2 + k * 2) * 2 * u, py = y - u * alto; if (dz(ri(px), ri(py), 1 - u)) { R.pset(ri(px), ri(py), col); if (u < 0.6) R.pset(ri(px) + 1, ri(py), col); } } };
// el «bamf» de Rondador: humo morado oscuro que se abre y se deshace (u 0–1)
const bamf = (x, y, u, s = 1) => { if (u <= 0 || u >= 1) return; const a = u < 0.45 ? 1 : 1 - (u - 0.45) / 0.55, cols = [hex('#22142e'), hex('#3e2452'), hex('#6a4282')];
  for (let k = 0; k < 10; k++) { const p = k * 0.63 + 0.4, d = (3 + 11 * ease(Math.min(1, u * 1.6))) * s * (0.5 + H(k, 3) * 0.7), r = (4 + 3 * H(k, 5)) * s * (1 - u * 0.4);
    const cx = x + Math.cos(p) * d, cy = y + Math.sin(p) * d * 0.7 - u * 6 * s; bola(cx, cy + 1, r, cols[0], a); bola(cx, cy, r * 0.8, cols[1], a); bola(cx - 1, cy - 1, r * 0.45, cols[2], a); }
  if (u < 0.3) destello(x, y, ri(6 * s * (1 - u / 0.3)), hex('#c88ae8')); };
// garabatos (renglones sin letras): recto 0 = una maraña, 1 = rayas limpias
const garabatos = (x0, y0, w, filas, recto, col, sep = 6) => { for (let f = 0; f < filas; f++) { const y = y0 + f * sep, ww = w - (f === filas - 1 ? ri(w * 0.35) : 0); let px = x0, py = y;
  for (let i = 1; i <= ww; i++) { const amp = 1 - recto, yy = y + ri(amp * (Math.sin(i * 0.9 + f * 2.1) * 2.2 + Math.sin(i * 2.3 + f) * 1.3 + (H(i, f, 7) - 0.5) * 2.2)); R.linea(px, py, x0 + i, yy, col); px = x0 + i; py = yy; }
  if (recto < 0.5) for (let k = 0; k < 2; k++) { const lx = x0 + 6 + ri(H(f, k, 3) * (ww - 12)); for (let a = 0; a < 10; a++) R.pset(ri(lx + Math.cos(a * 0.63) * 2), ri(y + Math.sin(a * 0.63) * 2 * (1 - recto)), col); } } };
// un bocadillo grande (x0, y0, x1, y1) con su cola hacia (cx, cy)
const bocadillo = (x0, y0, x1, y1, cx, cy) => { R.poligono([[cx - 6, y1 - 1], [cx + 2, y1 - 1], [cx - 3, cy]], K); R.rect(x0 + 1, y0, x1 - 1, y1, K); R.rect(x0, y0 + 1, x1, y1 - 1, K);
  R.rect(x0 + 2, y0 + 1, x1 - 2, y1 - 1, hex('#fbf8ee')); R.rect(x0 + 1, y0 + 2, x1 - 1, y1 - 2, hex('#fbf8ee')); R.poligono([[cx - 5, y1 - 2], [cx + 1, y1 - 2], [cx - 3, cy - 2]], hex('#fbf8ee'));
  R.rect(x0 + 2, y1 - 2, x1 - 2, y1 - 1, hex('#d8d0c0')); };
// un reloj de pared: v = vueltas de la aguja larga; o.prisa 0–1 = estela y rayas de movimiento; o.aro el color del aro
const reloj = (cx, cy, r, v, o = {}) => { const TAU = Math.PI * 2, FA = hex('#f6efdc'), pr = o.prisa ?? 0;
  bola(cx + 2, cy + 2, r + 1, mez(R.pget(cx + r + 3, cy), K, 0.5)); R.disco(cx, cy, r + 1, K); R.disco(cx, cy, r, o.aro ?? hex('#5a3a22')); R.disco(cx, cy, r - 1, mez(o.aro ?? hex('#5a3a22'), BLANCO, 0.25)); R.disco(cx, cy, r - 3, FA);
  for (let k = 0; k < 60; k++) { const a = k / 60 * TAU, l = k % 15 === 0 ? 4 : k % 5 === 0 ? 2 : 1; if (l === 1 && r < 14) continue; for (let q = 0; q < l; q++) R.pset(ri(cx + Math.cos(a) * (r - 4 - q)), ri(cy + Math.sin(a) * (r - 4 - q)), l > 1 ? K : hex('#a89a80')); }
  const al = v * TAU - Math.PI / 2, ac = v / 12 * TAU - Math.PI / 2 + (o.corta ?? 0);
  if (pr > 0) for (let i = 1; i <= 7; i++) { const a = al - i * 0.22 * pr; R.linea(cx, cy, ri(cx + Math.cos(a) * (r - 5)), ri(cy + Math.sin(a) * (r - 5)), mez(FA, hex('#8a8aa8'), 0.7 - i * 0.08)); }
  const mano = (a, l, c, g) => { R.linea(cx, cy, ri(cx + Math.cos(a) * l), ri(cy + Math.sin(a) * l), c); if (g) R.linea(cx + 1, cy, ri(cx + 1 + Math.cos(a) * l), ri(cy + Math.sin(a) * l), c); };
  mano(ac, (r - 4) * 0.55, K, true); mano(al, r - 5, K, r > 12);
  const as = (o.seg ?? 0) * TAU - Math.PI / 2; R.linea(cx, cy, ri(cx + Math.cos(as) * (r - 5)), ri(cy + Math.sin(as) * (r - 5)), hex('#d83a3a'));
  R.rect(cx - 1, cy - 1, cx + 1, cy + 1, K); R.pset(cx, cy, hex('#c8a040'));
  R.pset(cx - ri(r * 0.5), cy - ri(r * 0.62), BLANCO); R.pset(cx - ri(r * 0.5) + 1, cy - ri(r * 0.62) - 1, BLANCO);
  if (pr > 0.2) for (let k = 0; k < 6; k++) { const a = (k / 6 + v * 0.05) * TAU; for (let q = 0; q < 3; q++) { const b = a + q * 0.06; if (dz(k, q, pr)) R.pset(ri(cx + Math.cos(b) * (r + 4)), ri(cy + Math.sin(b) * (r + 4)), hex('#f8f8ff')); } } };
// una taza de café de cartón (x: centro, y: base) con su vapor
const taza = (x, y, t, c = hex('#f2ece0')) => { R.rect(x - 3, y - 7, x + 3, y, K); R.rect(x - 2, y - 6, x + 2, y - 1, c); R.rect(x - 2, y - 4, x + 2, y - 3, hex('#8a5a34')); R.rect(x - 3, y - 8, x + 3, y - 7, hex('#3a3a44')); vapor(x, y - 9, t + x * 0.1, 2, 9); };
// el texto de una pantalla, una hoja o un tablón: rayas sin letras
const rayas = (x0, y0, x1, y1, col, sep = 2) => { for (let y = y0; y <= y1; y += sep) { const l = ri((x1 - x0) * (0.5 + H(x0, y) * 0.5)); R.linea(x0, y, x0 + l, y, col); } };
// ── piezas del grupo 8 ──
// un dibujo de letras a escala s (respeta R.recorte: va con pset)
const spr = (F, x, y, pal, s = 1) => { x = ri(x); y = ri(y); for (let j = 0; j < F.length; j++) for (let i = 0; i < F[j].length; i++) { const c = pal[F[j][i]]; if (c == null) continue; for (let a = 0; a < s; a++) for (let b = 0; b < s; b++) R.pset(x + i * s + a, y + j * s + b, c); } };
// Atom con la mano en x = mx: calcula dónde van sus pies (la pose y la escala cambian dónde queda la mano)
const OFF = {};
const atomMano = (mx, suelo, t, o) => { const k = `${o.pose}|${o.dir ?? 1}|${o.s ?? 1}`;
  if (OFF[k] == null) { const b = R.nuevo(); const prev = R.usar(b); const r = AT.atom(R, 100, 100, 0, { ...o, habla: 0 }); R.usar(prev); OFF[k] = [r.mano[0] - 100, r.mano[1] - 100]; }
  return AT.atom(R, mx - OFF[k][0], suelo, t, o); };
// la libreta de Atom (quién es quién): abierta, con renglones y n marcas verdes; (x, y) la mano
const libreta = (x, y, n = 0, s = 1) => { x = ri(x); y = ri(y); const w = 6 * s, h = 8 * s;
  R.rect(x - w - 1, y - h - 1, x + w + 1, y + 1, K); R.rect(x - w, y - h, x - 1, y, hex('#f6f0de')); R.rect(x + 1, y - h, x + w, y, hex('#ece4cc')); R.rect(x, y - h, x, y, hex('#b83a3a'));
  for (let k = 0; k < 3; k++) { const yy = y - h + 2 * s + k * 2 * s; R.linea(x - w + 1, yy, x - 2, yy, hex('#8a94b8')); R.linea(x + 2, yy, x + w - 1, yy, hex('#8a94b8')); }
  for (let k = 0; k < Math.min(n, 6); k++) { const xx = k < 3 ? x - w + 2 : x + 2, yy = y - h + 1 * s + (k % 3) * 2 * s; R.pset(xx, yy + 1, hex('#2a9a4a')); R.pset(xx + 1, yy + 2, hex('#2a9a4a')); R.pset(xx + 2, yy + 1, hex('#2a9a4a')); R.pset(xx + 3, yy, hex('#2a9a4a')); } };
// el cubo de palomitas (x: centro, y: base)
const cubo = (x, y, s = 1) => { x = ri(x); y = ri(y); const w = 4 * s, h = 9 * s;
  R.poligono([[x - w - 1, y - h], [x + w + 1, y - h], [x + w - s, y], [x - w + s, y]], K);
  for (let yy = y - h + 1; yy < y; yy++) { const ww = w - Math.round((yy - (y - h)) / h * s); for (let xx = x - ww; xx <= x + ww; xx++) R.pset(xx, yy, ((xx - x + 40) >> (s > 1 ? 1 : 0)) % 3 === 0 ? hex('#d83a3a') : hex('#f6f0e6')); }
  for (let k = -w; k <= w; k += 2) { R.disco(x + k, y - h - 1, s, hex('#f8e8b0')); R.pset(x + k, y - h - 2, hex('#fffbe8')); } };
// pictogramas (sin letras): el puño verde (Hulk), la estrella dorada (la Capitana), la ventana redonda (Strange)
const PUNO = ['.kkkkkk.', 'kGgGgGgk', 'kGGGGGGk', 'kGGGGGGk', 'kgGGGGGk', '.kGGGGk.', '.kGLGGk.', '..kkkk..'];
const puno = (x, y, s = 1) => spr(PUNO, x, y, { k: K, G: hex('#5aa83a'), g: hex('#3a7a2a'), L: hex('#9ad86a') }, s);
const ESTRELLA = ['....k....', '...kYk...', 'kkkkYkkkk', 'kYYYYYYYk', '.kYYWYYk.', '..kYYYk..', '.kYYkYYk.', 'kYkk.kkYk', 'kk.....kk'];
const estrella = (x, y, s = 1) => spr(ESTRELLA, x, y, { k: K, Y: hex('#f0c030'), W: hex('#fff4b0') }, s);
const ventanaRedonda = (cx, cy, r, luz, col = hex('#f0a040')) => { R.disco(cx, cy, r + 1, K); R.disco(cx, cy, r, mez(hex('#2a2a3a'), col, luz));
  for (let k = 0; k < 7; k++) { const a = Math.PI + k / 6 * Math.PI; R.linea(cx, cy + ri(r * 0.4), ri(cx + Math.cos(a) * r), ri(cy + Math.sin(a) * r), K); }
  R.linea(cx - r, cy + ri(r * 0.4), cx + r, cy + ri(r * 0.4), K); R.anillo(cx, cy, r, K); };
// un rumor: papelito arrugado con un garabato y un «?» o un «!»
const papelito = (x, y, k, rot = 0) => { x = ri(x); y = ri(y); const c = [hex('#f4eedc'), hex('#f8e890'), hex('#e8f0f8')][k % 3];
  R.poligono([[x - 4, y - 3 + rot], [x + 3, y - 4], [x + 5, y + 1 - rot], [x + 1, y + 4], [x - 4, y + 2]], K); R.poligono([[x - 3, y - 2 + rot], [x + 2, y - 3], [x + 4, y + 1 - rot], [x + 1, y + 3], [x - 3, y + 1]], c);
  R.pset(x - 1, y - 1, hex('#c8c0a8')); R.pset(x + 1, y + 1, hex('#c8c0a8')); R.pset(x, y, k % 2 ? hex('#d83a3a') : hex('#3a5ac8')); R.pset(x, y - 2, k % 2 ? hex('#d83a3a') : hex('#3a5ac8')); };
// la luz verde de Doom de bolsillo (un halo que late, con chispas)
const verdeHalo = (x, y, r, a, t) => { if (a <= 0) return; luz(x, y, r, hex('#7aff6a'), Math.min(1, a) * 0.8); for (let k = 0; k < 8; k++) { const u = (t * 0.9 + k / 8) % 1, ang = k * 2.4; if (dz(k, ri(t * 9), a)) R.pset(ri(x + Math.cos(ang) * r * u), ri(y + Math.sin(ang) * r * u * 0.7), hex('#c8ffb0')); } };
// una onda de sonido (la voz de Doom: «sin llegar a verlo»)
const ondaVoz = (x0, x1, y, amp, t, col) => { let py = y; for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0), env = Math.sin(u * Math.PI);
  const yy = ri(y + env * amp * (Math.sin(x * 0.45 - t * 14) * 0.6 + Math.sin(x * 0.13 + t * 5) * 0.4)); R.linea(x - 1, py, x, yy, col); R.pset(x, yy - 1, mez(col, BLANCO, 0.5)); py = yy; } };
const BUF = {};
const buf = (k) => (BUF[k] ??= R.nuevo());
// la película del reestreno de Endgame (dentro de la pantalla del cine): un cielo de ocaso tramado sobre la ciudad en
// ruinas, humo, y siluetas diminutas de héroes que corren con destellos (la gran batalla, sin nadie reconocible)
const peliEndgame = (x0, y0, x1, y1, t) => {
  const hor = y1 - 16;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const u = (y - y0) / (hor - y0); let c = u < 0.35 ? (dz(x, y, u / 0.35) ? hex('#5a2a4a') : hex('#2a1a3a')) : u < 0.7 ? (dz(x, y, (u - 0.35) / 0.35) ? hex('#c8503a') : hex('#5a2a4a')) : (dz(x, y, (u - 0.7) / 0.3) ? hex('#f0a050') : hex('#c8503a')); R.pset(x, y, c); }
  R.disco(150, hor - 4, 9, hex('#f8d070')); R.disco(150, hor - 4, 7, hex('#fff0b0'));
  for (let k = 0; k < 4; k++) { const sx = 50 + k * 58, w = 10 + k % 2 * 6; for (let y = y0; y < hor; y++) { const d = Math.sin(y * 0.15 + t * 0.8 + k) * 4 * (1 - (y - y0) / (hor - y0)); for (let x = -w; x <= w; x++) if (dz(sx + x, y, 0.45 * (1 - Math.abs(x) / w))) R.pset(ri(sx + x + d), y, hex('#3a2a34')); } }
  for (let x = x0; x <= x1; x++) { const h = 6 + ri(H(x >> 3, 1) * 14) + ((x >> 3) % 5 === 0 ? 8 : 0); for (let y = hor - h; y <= hor; y++) R.pset(x, y, (x >> 3) % 2 ? hex('#1a1220') : hex('#221828')); }
  for (let y = hor + 1; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, H(x, y, 4) < 0.2 ? hex('#3a2a2a') : hex('#24181c'));
  for (let k = 0; k < 9; k++) { const x = x0 + ((k * 31 + t * (18 + k * 3)) % (x1 - x0)), y = hor + 6 + (k % 3) * 3, p = Math.floor(t * 8 + k) % 2;
    R.rect(ri(x), y - 6, ri(x) + 2, y - 2, K); R.rect(ri(x), y - 8, ri(x) + 2, y - 7, K); R.pset(ri(x) + (p ? 0 : 2), y - 1, K); if (k % 3 === 0 && Math.sin(t * 5 + k) > 0.8) destello(ri(x) + 1, y - 9, 3, hex('#fff0a0')); }
};
// dónde queda la mano (y el centro) de Atom con una pose, respecto a (x, suelo)
const OFF3 = {};
const offAtom = (o) => { const k = `${o.pose}|${o.dir ?? 1}|${o.s ?? 1}`;
  if (!OFF3[k]) { const b = R.nuevo(); const prev = R.usar(b); const r = AT.atom(R, 100, 100, 0, { ...o, habla: 0 }); R.usar(prev); OFF3[k] = { mx: r.mano[0] - 100, my: r.mano[1] - 100, cx: (r.centro ? r.centro[0] : 100) - 100 }; }
  return OFF3[k]; };
// un taburete de madera (cx, asiento en top, patas hasta bot)
const taburete = (cx, top, bot) => { cx = ri(cx); top = ri(top); const w = 13;
  for (const s of [-1, 1]) { const x0 = cx + s * (w - 4), x1 = cx + s * (w + 1); R.linea(x0, top + 3, x1, bot, K); R.linea(x0 - s, top + 3, x1 - s, bot, hex('#8a5a30')); R.linea(x0 - 2 * s, top + 3, x1 - 2 * s, bot, K); }
  const my = ri((top + bot) / 2) + 2; R.linea(cx - w + 3, my, cx + w - 3, my, K); R.linea(cx - w + 3, my + 1, cx + w - 3, my + 1, hex('#6a4220'));
  R.rect(cx - w, top, cx + w, top + 4, K); R.rect(cx - w + 1, top + 1, cx + w - 1, top + 3, hex('#b8844a')); R.linea(cx - w + 1, top + 1, cx + w - 1, top + 1, hex('#d8a46a')); R.linea(cx - w + 1, top + 3, cx + w - 1, top + 3, hex('#8a5a30'));
  sombra(cx, bot + 1, w + 2, 0.3); };
// una pila de libros (cx, de bot hasta top)
const libros = (cx, top, bot) => { const cols = ['#b83a3a', '#3a6ab8', '#e8b040', '#4a8a4a', '#8a4ab8', '#d86a2a']; let y = ri(bot), k = 0; cx = ri(cx);
  sombra(cx, y + 1, 22, 0.3);
  while (y > top + 1) { const h = Math.min(y - ri(top), 5 + (k % 3)), w = 15 + (k * 7) % 6, dx = ((k * 3) % 5) - 2, c = hex(cols[k % 6]);
    caja(cx - w + dx, y - h, cx + w + dx, y, c); R.linea(cx - w + dx + 1, y - h + 1, cx + w + dx - 1, y - h + 1, mez(c, BLANCO, 0.35));
    R.rect(cx + w + dx - 4, y - h + 1, cx + w + dx - 1, y - 1, hex('#f0e8d0')); R.linea(cx - w + dx + 3, y - 2, cx - w + dx + 8, y - 2, hex('#f0d080')); y -= h; k++; } };
// el rotulador rojo en la mano, con la punta hacia (dx, dy)
const rotu = (x, y, dx, dy) => { for (let k = 0; k <= 6; k++) { const px = ri(x + dx * k * 0.75), py = ri(y + dy * k * 0.75); R.rect(px, py, px + 1, py + 1, k >= 5 ? K : k < 2 ? hex('#f0f0f0') : hex('#d83a3a')); } };
// el escudo redondo pequeño (rojo, blanco y azul, la estrella blanca)
const escudoMini = (cx, cy, r) => { cx = ri(cx); cy = ri(cy); R.disco(cx, cy, r + 1, K); R.disco(cx, cy, r, hex('#c83a3a')); R.disco(cx, cy, r * 0.74, hex('#f0f0f0')); R.disco(cx, cy, r * 0.5, hex('#c83a3a')); R.disco(cx, cy, r * 0.32, hex('#2a4ab0'));
  const q = Math.max(1, ri(r * 0.2)); R.linea(cx - q, cy, cx + q, cy, BLANCO); R.linea(cx, cy - q, cx, cy + q, BLANCO); R.pset(cx - ri(r * 0.5), cy - ri(r * 0.6), hex('#ffd0d0')); };
// un cielo de noche tramado (de y0 a y1) con estrellas; en un búfer fijo
const cieloNoche = (y0, y1, cols = ['#0c1030', '#141a44', '#1e2858', '#2a386a', '#3a4878']) => { const C = cols.map(hex);
  for (let y = y0; y <= y1; y++) { const u = (y - y0) / Math.max(1, y1 - y0) * (C.length - 1), i = Math.min(C.length - 2, u | 0), f = u - i; for (let x = 0; x < 320; x++) R.pset(x, y, dz(x, y, f) ? C[i + 1] : C[i]); }
  for (let k = 0; k < 90; k++) { const x = ri(H(k, 11) * 319), y = ri(y0 + H(k, 12) * (y1 - y0) * 0.8); if (y < 16 && x > 15 && x < 175) continue; R.pset(x, y, mez(R.pget(x, y), BLANCO, 0.35 + H(k, 13) * 0.5)); if (H(k, 14) < 0.12) { R.pset(x + 1, y, mez(R.pget(x + 1, y), BLANCO, 0.3)); R.pset(x, y + 1, mez(R.pget(x, y + 1), BLANCO, 0.3)); } } };
// estrellas que titilan y luciérnagas (vivo)
const titilan = (t, n, y0, y1, k0 = 0) => { for (let k = 0; k < n; k++) { const x = ri(H(k, 21 + k0) * 319), y = ri(y0 + H(k, 22 + k0) * (y1 - y0)); if (y < 16 && x > 15 && x < 175) continue; if (x > 276 && y < 46) continue; const b = Math.sin(t * (2 + H(k, 23) * 3) + k * 1.7); if (b > 0.6) { R.pset(x, y, BLANCO); if (b > 0.9) { R.pset(x - 1, y, hex('#8a9ad8')); R.pset(x + 1, y, hex('#8a9ad8')); R.pset(x, y - 1, hex('#8a9ad8')); R.pset(x, y + 1, hex('#8a9ad8')); } } } };
const luciernagas = (t, n, x0, x1, y0, y1, k0 = 0) => { for (let k = 0; k < n; k++) { const x = x0 + (H(k, 31 + k0) * (x1 - x0) + Math.sin(t * 0.7 + k) * 8), y = y0 + (H(k, 32 + k0) * (y1 - y0) + Math.sin(t * 0.9 + k * 2) * 5), b = Math.sin(t * 2.3 + k * 1.3);
  if (b > 0.1) { R.pset(ri(x), ri(y), b > 0.6 ? hex('#f8ff9a') : hex('#b8d84a')); if (b > 0.7) luz(ri(x), ri(y), 4, hex('#d8ff6a'), 0.25); } } };
// copia un rectángulo de un búfer fijo (R.copiar copia el cuadro entero)
const pegaRect = (b, x0, y0, x1, y1) => { for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) R.pset(x, y, b[y * 320 + x]); };
'''

# ═══ QE-DUDAS ═══
DUD = r'''
const P2 = ⟨4.94⟩, P3 = ⟨9.40⟩, P4 = ⟨13.14⟩, P5 = ⟨16.94⟩, P6 = ⟨21.45⟩, P7 = ⟨26.40⟩, P8 = ⟨32.92⟩, P9 = ⟨37.60⟩,
  P10 = ⟨44.56⟩, P11 = ⟨49.50⟩, P12 = ⟨53.30⟩, P13 = ⟨57.62⟩, P14 = ⟨61.42⟩, P15 = ⟨66.96⟩, P16 = ⟨72.90⟩;
// 1. la tira de fotogramas: Atom recorre los fotogramas con la lupa («every frame») y el sello «?» cae sobre el búnker y
// las ruinas en «says nothing»
const SELLO = ⟨4.10⟩;
const p1 = (t) => {
  const ida = tramo(t, ⟨1.50⟩, ⟨3.30⟩), vuelta = tramo(t, ⟨3.40⟩, ⟨4.70⟩), lu = 0.04 + 0.92 * ida - 0.6 * vuelta;
  const g = T.tablon(R, t, { camara: 'tira', lupa: lu, sello: tramo(t, SELLO - 0.3, SELLO), selloEn: 0 });
  const anda = (t > ⟨1.50⟩ && t < ⟨3.30⟩) || (t > ⟨3.40⟩ && t < ⟨4.70⟩), dir = t > ⟨3.40⟩ ? -1 : 1;
  const [mx] = g.mango;
  atomMano(mx + (dir > 0 ? -2 : 2), 160 - (anda && Math.sin(t * 16) > 0 ? 1 : 0), t, { s: 2, pose: 'sostiene', dir, cara: t > SELLO && t < SELLO + 1 ? 'sorpresa' : 'normal', habla: 0 });
};
// 2. el reestreno de Endgame en septiembre: la sala IMAX; Atom baja por el pasillo con sus palomitas; la imagen se va a
// negro y solo queda la VOZ de Doom (una onda verde): en «Doom» el público y Atom dan un respingo y saltan palomitas
const VOZ = ⟨8.74⟩;
const p2 = (t) => {
  const g = DD.cine(R, t, { encuadre: 'imax', camara: 'sala', peli: 'doom' }), [x0, y0, x1, y1] = g.pantalla;
  dentro([x0 + 2, y0 + 2, x1 - 2, y1 - 2], () => peliEndgame(x0 + 2, y0 + 2, x1 - 2, y1 - 2, t));
  const negro = tramo(t, ⟨7.70⟩, ⟨8.40⟩);
  if (negro > 0) dentro([x0 + 2, y0 + 2, x1 - 2, y1 - 2], () => { tinta(x0 + 2, y0 + 2, x1 - 2, y1 - 2, hex('#04060a'), negro * 0.92);
    const a = tramo(t, ⟨8.30⟩, VOZ); if (a > 0) { ondaVoz(70, 230, 62, 4 + 18 * a * (0.4 + voz(t) * 0.6), t, hex('#5aff4a')); luz(150, 62, 60, hex('#3aff3a'), a * 0.25, 30); } });
  const u = tramo(t, P2 + 0.2, ⟨7.4⟩), x = lerp(292, 196, u), brinco = t > VOZ && t < VOZ + 0.5 ? ri(Math.sin((t - VOZ) / 0.5 * Math.PI) * 7) : 0;
  const a = AT.atom(R, x, 175 - brinco - (u > 0 && u < 1 && Math.sin(t * 16) > 0 ? 1 : 0), t, { pose: 'sostiene', dir: -1, cara: t > VOZ ? 'sorpresa' : 'sonrisa', habla: 0 });
  cubo(a.mano[0], a.mano[1] + 6);
  for (let k = 0; k < 7; k++) { const v = (t - VOZ - k * 0.04) / 0.9; if (v <= 0 || v >= 1) continue; const px = a.mano[0] + (k - 3) * 4 * v, py = a.mano[1] - 4 - 26 * v + 34 * v * v; R.rect(ri(px), ri(py), ri(px) + 1, ri(py) + 1, hex('#fff4c8')); }
  if (t > VOZ && t < VOZ + 1.4) for (const [hx, hy] of [[96, 118], [160, 122], [226, 116]]) R.icono('!', hx, hy - ri(tramo(t, VOZ, VOZ + 0.3) * 4), hex('#f0e030'), K);
};
// 3. lo que graba la cámara del búnker: la silla vacía; Atom entra de puntillas, busca a Banner («without ever seeing
// him»), oye la voz (ondas verdes desde la derecha) y en «collect Bruce Banner» la luz verde lo llena todo y huye
const LLENA = ⟨11.78⟩;
const p3 = (t) => {
  const v = tramo(t, LLENA, LLENA + 0.7), ru = tramo(t, LLENA + 0.2, LLENA + 0.6) * (1 - tramo(t, ⟨12.9⟩, ⟨13.3⟩));
  const o = { encuadre: 'bunker', camara: 'camara', verde: v, ruge: ru, foco: [230, 120] }, g = T.bunker(R, t, o);
  const ent = tramo(t, P3 + 0.1, ⟨10.2⟩), sale = tramo(t, LLENA + 0.15, LLENA + 0.95);
  const x = sale > 0 ? lerp(124, 340, sale) : lerp(100, 124, ent), mira = t > ⟨10.2⟩ && t < ⟨10.8⟩ ? (Math.floor(t * 3) % 2 ? 1 : -1) : 1;
  const oye = t > ⟨10.80⟩ && t < LLENA;
  if (oye) for (let k = 0; k < 3; k++) { const u = ((t - ⟨10.80⟩) * 1.1 + k / 3) % 1; for (let a = -0.8; a <= 0.8; a += 0.05) if (dz(ri(a * 40), k, 1 - u)) R.pset(ri(250 - Math.cos(a) * u * 70), ri(120 + Math.sin(a) * u * 50), hex('#7aff6a')); }
  AT.atom(R, x, 168 - ((ent > 0 && ent < 1) || sale > 0 ? (Math.sin(t * 18) > 0 ? 1 : 0) : 0), t, { pose: sale > 0 ? 'camina' : oye ? 'brazos' : ent < 1 ? 'camina' : 'piensa', dir: mira, cara: oye || sale > 0 ? 'sorpresa' : 'normal', habla: 0 });
  T.bunkerDelante(R, t, o);
};
// 4. Nueva York nevada, en enero: la reportera le acerca el micro al actor del abrigo, que niega con la cabeza; en
// «wasn't in Doomsday» su bocadillo enseña el puño verde tachado. El cámara graba con su pilotito rojo
const NIEGA = ⟨15.66⟩;
const p4 = (t) => {
  const g = D19.multiverso(R, t, { encuadre: 'nieve' }), s = 160;
  const cam = R.actor(EL.agente, 58, s, t, { dir: 1, sostiene: [80, s - 17] });
  caja(cam.mano[0] - 3, cam.mano[1] - 6, cam.mano[0] + 9, cam.mano[1] + 1, hex('#3a3a44')); R.rect(cam.mano[0] + 9, cam.mano[1] - 4, cam.mano[0] + 11, cam.mano[1] - 1, K); R.pset(cam.mano[0] - 1, cam.mano[1] - 4, Math.sin(t * 6) > 0 ? hex('#ff3a3a') : hex('#6a1a1a'));
  const lleg = tramo(t, P4 + 0.1, ⟨14.2⟩);
  const rep = R.actor(EL.periodista, ri(lerp(96, 112, lleg)), s, t, { dir: 1, anda: lleg > 0 && lleg < 1, sostiene: [ri(lerp(96, 112, lleg)) + 22, s - 16], habla: t < ⟨14.3⟩ && labios(t) });
  R.rect(rep.mano[0], rep.mano[1] - 5, rep.mano[0] + 1, rep.mano[1], K); R.disco(rep.mano[0], rep.mano[1] - 6, 2, hex('#2a2a34')); R.pset(rep.mano[0] - 1, rep.mano[1] - 7, hex('#6a6a78'));
  const niega = t > NIEGA - 0.3 && t < NIEGA + 1.0;
  R.actor(EL.padreDD, 138, s, t, { dir: niega ? (Math.floor(t * 7) % 2 ? 1 : -1) : -1, barba: true, habla: t > ⟨14.4⟩ && labios(t), sonrisa: t > NIEGA + 1.0 });
  const b = tramo(t, NIEGA - 0.2, NIEGA + 0.1);
  if (b > 0) { const y0 = ri(lerp(118, 104, b)); bocadillo(150, y0, 186, y0 + 24, 150, 132); puno(158, y0 + 5, 2); const x = tramo(t, NIEGA + 0.3, NIEGA + 0.5); if (x > 0) R.icono('X', 166, y0 + 6, hex('#e83a3a'), K, 2); }
  D19.multiversoDelante(R, t, { encuadre: 'nieve' });
};
// 5. la rueda de prensa: los dos directores en el atril; en «asked» saltan los flashes y los micros; en «neither
// confirm nor deny» uno asiente con el dedo, el otro se encoge de hombros y aparece un «?» entre los dos
const NI = ⟨19.32⟩;
const p5 = (t) => {
  const o = { encuadre: 'prensa', camara: 'general', flashes: (0.3 + 0.7 * tramo(t, ⟨17.6⟩, ⟨18.0⟩) * (1 - tramo(t, ⟨18.8⟩, ⟨19.4⟩) * 0.6)) * (1 - tramo(t, ⟨20.5⟩, ⟨20.8⟩)) };
  const g = D19.escenario(R, t, o);
  R.actor(EL.russoJoeDD, 140, 122, t, { dir: 1, habla: t > ⟨18.3⟩ && t < ⟨20.5⟩ && labios(t), dedo: t > NI && t < NI + 0.6, sonrisa: t > ⟨20.4⟩ });
  R.actor(EL.russoAnthonyDD, 178, 122, t, { dir: -1, brazos: t > ⟨19.9⟩ && t < ⟨20.8⟩, sonrisa: t > ⟨20.4⟩ });
  D19.escenarioDelante(R, t, o);
  const q = tramo(t, ⟨20.2⟩, ⟨20.5⟩); if (q > 0) R.icono('?', 156, ri(lerp(84, 70, q)), hex('#f0d040'), K, 3);
};
// 6. las ruinas de Wundagore: Atom entra con su libreta; en «Wanda» un resplandor rojo late bajo las piedras; en «hasn't
// announced her in the cast» repasa la lista y no está: «?»
const WANDA = ⟨22.64⟩, LISTA = ⟨24.70⟩;
const p6 = (t) => {
  const o = { encuadre: 'ruinas', rayo: [WANDA - 0.1] }, g = T.wundagore(R, t, o);
  const u = tramo(t, P6 + 0.1, ⟨22.4⟩), x = lerp(-30, 70, u);
  const lee = t > LISTA;
  const a = AT.atom(R, x, 168 - (u > 0 && u < 1 && Math.sin(t * 16) > 0 ? 1 : 0), t, { s: 2, pose: 'sostiene', dir: 1, cara: lee && t > ⟨25.7⟩ ? 'triste' : t > WANDA && t < WANDA + 1.4 ? 'sorpresa' : 'normal', habla: 0 });
  libreta(a.mano[0] + 4, a.mano[1] + 4, lee ? Math.min(6, ri((t - LISTA) * 5)) : 2, 2);
  const q = tramo(t, ⟨25.7⟩, ⟨25.95⟩); if (q > 0) R.icono('?', ri(x - 6), ri(lerp(106, 96, q)), hex('#f0d040'), K, 3);
  T.wundagoreDelante(R, t, o);
  const rojo = tramo(t, WANDA, WANDA + 0.4) * (0.7 + 0.3 * Math.sin(t * 5)) * (1 - tramo(t, ⟨25.6⟩, ⟨26.3⟩) * 0.5);
  if (rojo > 0) { luz(204, 146, 44, hex('#ff3a5a'), rojo * 0.9, 24); for (let k = 0; k < 5; k++) { const ang = -Math.PI / 2 + (k - 2) * 0.32 + Math.sin(t * 2 + k) * 0.05; for (let r = 6; r < 30 + 8 * rojo; r++) if (dz(r, k, rojo * (1 - r / 40))) R.pset(ri(204 + Math.cos(ang) * r), ri(146 + Math.sin(ang) * r), hex('#ff7a8a')); } for (let k = 0; k < 6; k++) { const v = (t * 0.7 + k / 6) % 1; if (dz(k, ri(t * 7), rojo)) R.pset(ri(190 + k * 6 + Math.sin(t * 3 + k) * 3), ri(150 - v * 30), hex('#ff8aa0')); } }
};
// 7. el salón de Atom en noviembre (el calendario, con los días tachados): en la tele, el final de VisionQuest: Doom
// levanta la mano y en «waking her» las piedras suben envueltas en luz verde y Wanda se levanta; Atom, de pie en el
// sofá, se lleva las manos a la cabeza
const DESPIERTA = ⟨29.14⟩;
const p7 = (t) => {
  const lev = tramo(t, DESPIERTA - 0.2, ⟨30.8⟩);
  const imagen = (R2, t2, [x0, y0, x1, y1]) => {
    const tmp = buf('tv'), prev = R.usar(tmp), o = { encuadre: 'ruinas', levanta: lev, verde: 0.3 + 0.7 * tramo(t, ⟨28.6⟩, DESPIERTA) };
    T.wundagore(R, t, o);
    if (lev > 0.25) R.actor(T.QE.brujaQE, 196, ri(lerp(166, 152, tramo(t, DESPIERTA + 0.4, ⟨30.6⟩))), t, { dir: -1, sorpresa: t > ⟨30.4⟩ });
    R.actor(EL.doom, 128, 160, t, { dir: 1, dedo: t > ⟨28.6⟩ });
    if (t > ⟨28.6⟩) verdeHalo(147, 126, 12, tramo(t, ⟨28.6⟩, ⟨28.9⟩), t);
    T.wundagoreDelante(R, t, o); R.usar(prev);
    const sx = 2.28, ox = 22;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const X = Math.min(319, ri(ox + (x - x0) * sx)), Y = Math.min(179, ri((y - y0) * sx)); R.pset(x, y, tmp[Y * 320 + X]); }
  };
  const tach = []; for (let d = 1; d <= 9; d++) tach.push(d);
  const g = DD.estudio(R, t, { encuadre: 'estudio', camara: 'tele', mes: 11, inicio: 0, diasMes: 30, tachados: t > ⟨28.2⟩ ? [...tach, 10] : tach, imagen });
  const sus = t > DESPIERTA + 0.1;
  AT.atom(R, 92, 134 - (sus && t < DESPIERTA + 0.5 ? ri(Math.sin((t - DESPIERTA - 0.1) / 0.4 * Math.PI) * 5) : 0), t, { pose: sus ? 'brazos' : t > ⟨27.6⟩ ? 'senala' : 'quieto', dir: 1, cara: sus ? 'sorpresa' : 'normal', habla: 0 });
  DD.estudioDelante(R, t, { encuadre: 'estudio', camara: 'tele' });
};
// 8. el vestíbulo del cine: Atom llega al mostrador; en «one more clue» una palomita vuela del cubo a su mano; en
// «December 4th» la pantalla de venta enseña 12 4 con la entrada, y en «Spider-Man» se enciende el cartel de la máscara
// roja de telaraña
const DIA4 = ⟨34.94⟩, ARANA = ⟨36.30⟩;
const p8 = (t) => {
  const o = { encuadre: 'vestibulo', palomita: tramo(t, ⟨33.40⟩, ⟨34.30⟩), ventas: 0.7 + 0.3 * tramo(t, ⟨36.5⟩, ⟨37.4⟩) };
  const g = DD.cine(R, t, o);
  R.actor(EL.tecnica, 52, 140, t, { dir: 1, habla: t > ⟨33.0⟩ && t < ⟨34.2⟩ && labios(t), sonrisa: t > ⟨34.2⟩ });
  const u = tramo(t, P8 + 0.05, ⟨33.30⟩), x = lerp(250, 150, u);
  AT.atom(R, x, 160 - (u > 0 && u < 1 && Math.sin(t * 16) > 0 ? 1 : 0), t, { pose: t > ⟨34.2⟩ ? 'senala' : 'quieto', dir: -1, cara: t > DIA4 ? 'sonrisa' : 'normal', habla: 0 });
  const [a0, b0, a1, b1] = g.pantalla, f = tramo(t, DIA4 - 0.2, DIA4 + 0.1);
  if (f > 0) { R.rect(a0, b0, a1, b1, hex('#0e1020')); for (let y = b0; y <= b1; y += 3) R.linea(a0, y, a1, y, hex('#161a30'));
    const sy = ri(lerp(b1, b0 + 10, f)); caja(a0 + 12, sy, a1 - 12, sy + 62, hex('#f4ecd4')); R.rect(a0 + 13, sy + 1, a1 - 13, sy + 12, hex('#c83a3a')); R.rect(a0 + 38, sy, a0 + 38, sy + 62, K);
    for (let y = sy + 3; y < sy + 60; y += 4) R.pset(a0 + 38, y, hex('#f4ecd4'));
    R.numero('12', a0 + 68, sy + 36, { tam: 16, centro: true }); R.numero('4', a0 + 68, sy + 56, { tam: 16, centro: true });
    spr(['..kkk..', '.kRRRk.', 'kRWRWRk', 'kRRRRRk', '.kRkRk.', '..kkk..'], a0 + 18, sy + 26, { k: K, R: hex('#d82a3a'), W: BLANCO }, 2);
    if (f < 1) for (let k = 0; k < 6; k++) R.pset(ri(a0 + 20 + H(k, ri(t * 9)) * 60), ri(sy - 2 - H(k, 3) * 6), hex('#fff0b0')); }
  const c = tramo(t, ARANA, ARANA + 0.3); const [c0, d0, c1, d1] = g.carteles[0];
  if (c > 0) { R.rect(c0 + 2, d0 + 2, c1 - 2, d1 - 2, mez(hex('#1a1a3a'), hex('#2a3a8a'), c)); const cx = (c0 + c1) >> 1, cy = (d0 + d1) >> 1;
    R.disco(cx, cy, 9, K); R.disco(cx, cy, 8, hex('#d82a3a')); for (let k = 0; k < 8; k++) { const ang = k / 8 * Math.PI * 2; R.linea(cx, cy, ri(cx + Math.cos(ang) * 8), ri(cy + Math.sin(ang) * 8), hex('#7a1020')); }
    R.anillo(cx, cy, 5, hex('#7a1020')); R.poligono([[cx - 6, cy - 3], [cx - 2, cy - 2], [cx - 3, cy + 1]], BLANCO); R.poligono([[cx + 6, cy - 3], [cx + 2, cy - 2], [cx + 3, cy + 1]], BLANCO);
    if (Math.floor(t * 6) % 3) for (let y = d0; y <= d1; y++) { R.pset(c0, y, hex('#ffe0a0')); R.pset(c1, y, hex('#ffe0a0')); } }
  DD.cineDelante(R, t, o);
};
// 9. las puertas de las salas: acaban los créditos y el público sale; en «post-credits» la mirilla de la puerta se
// enciende y todos vuelven corriendo; en «people who've already seen it» dos que salen se lo cuentan a Atom al oído
const POST = ⟨39.78⟩, CUENTAN = ⟨42.06⟩;
const p9 = (t) => {
  const o = { encuadre: 'imax' }, g = DD.cine(R, t, o), [d0, e0, d1, e1] = g.puerta;
  const gente = [[EL.sudadera, 0], [EL.clienta, 0.35], [EL.publico, 0.7], [EL.espectador, 1.05]];
  gente.forEach(([def, k], i) => { const sal = tramo(t, P9 + 0.1 + k, P9 + 1.4 + k), vuelve = tramo(t, POST + 0.15 + i * 0.12, POST + 1.0 + i * 0.12);
    const x = vuelve > 0 ? lerp(lerp(d0 + 4, 262 + i * 4, sal), d0 + 6, vuelve) : lerp(d0 + 4, 262 + i * 4, sal);
    if (sal <= 0 || vuelve >= 1) return;
    dentro([d0 + 2, 0, 319, 179], () => R.actor(def, ri(x), 160, t, { dir: vuelve > 0 ? -1 : 1, anda: (sal > 0 && sal < 1) || vuelve > 0, sorpresa: vuelve > 0 && vuelve < 0.3 })); });
  const fl = tramo(t, POST, POST + 0.2) * (1 - tramo(t, POST + 1.3, POST + 1.8));
  if (fl > 0) { luz((d0 + d1) >> 1, e0 + 20, 22, hex('#fff2c0'), fl * 0.8, 14); destello((d0 + d1) >> 1, e0 + 18, 5, hex('#fff2c0')); }
  const at = AT.atom(R, 196, 160, t, { pose: t > CUENTAN ? 'sostiene' : 'quieto', dir: 1, cara: t > CUENTAN + 1.2 ? 'sorpresa' : 'normal', habla: 0 });
  if (t > CUENTAN) libreta(at.mano[0] + 2, at.mano[1] + 2, Math.min(6, ri((t - CUENTAN) * 2)));
  for (const [def, k, xf] of [[EL.agenta, 0, 214], [EL.oficinista, 0.4, 230]]) { const v = tramo(t, CUENTAN - 1.2 + k, CUENTAN + k), x = lerp(d0 + 4, xf, v);
    if (v <= 0) continue; dentro([d0 + 2, 0, 319, 179], () => R.actor(def, ri(x), 160, t, { dir: v < 1 ? 1 : -1, anda: v > 0 && v < 1, habla: v >= 1 && labios(t + k), sonrisa: v >= 1 }));
    if (v >= 1 && Math.floor(t * 2 + k * 3) % 3 === 0) R.icono('!', xf + 3, 118, hex('#f0e030'), K); }
  DD.cineDelante(R, t, o);
};
// 10. el corcho de cerca: la máscara de Doom en la primera foto; en «him», «Banner» y «Captain Marvel» un hilo rojo
// corre hasta la ventana redonda de Strange, el puño verde y, en el recuadro del «?», una mano pincha la estrella dorada
const EL1 = ⟨46.80⟩, EL2 = ⟨47.54⟩, EL3 = ⟨48.80⟩;
const p10 = (t) => {
  const o = { encuadre: 'pared' }, g = DD.estudio(R, t, o), F = g.fotos;
  const cen = (r) => [(r[0] + r[2]) >> 1, (r[1] + r[3]) >> 1];
  dentro(F[0], () => { R.rect(F[0][0], F[0][1], F[0][2], F[0][3], hex('#14301e')); luz(...cen(F[0]), 26, hex('#3aff5a'), 0.35); T.e_mascara(R, cen(F[0])[0], cen(F[0])[1] + 2, 3, { capucha: true, brillo: ((t * 0.35) % 1.6) - 0.3, ojos: 0.6 + 0.4 * Math.sin(t * 3) }); });
  dentro(F[1], () => { const [cx, cy] = cen(F[1]); for (let y = F[1][1]; y <= F[1][3]; y++) for (let x = F[1][0]; x <= F[1][2]; x++) R.pset(x, y, (y - F[1][1]) % 6 === 0 || (x + ((y / 6) | 0) * 5) % 11 === 0 ? hex('#5a5048') : H(x, y) < 0.2 ? hex('#8a7e70') : hex('#7a6e62'));
    ventanaRedonda(cx, cy - 2, 15, 0.6 + 0.4 * tramo(t, EL1, EL1 + 0.3)); R.rect(F[1][0], F[1][3] - 6, F[1][2], F[1][3], hex('#3a3430')); });
  dentro(F[2], () => { const [cx, cy] = cen(F[2]); R.rect(F[2][0], F[2][1], F[2][2], F[2][3], hex('#3a3a46')); for (let y = F[2][1]; y <= F[2][3]; y += 5) R.linea(F[2][0], y, F[2][2], y, hex('#2e2e3a'));
    luz(cx, cy, 24, hex('#6aff4a'), 0.2 + 0.3 * tramo(t, EL2, EL2 + 0.3)); puno(cx - 12, cy - 12, 3); });
  const hilo = (a, b, u) => { if (u <= 0) return; const [x0, y0] = a, [x1, y1] = b, x = lerp(x0, x1, u), y = lerp(y0, y1, u) + Math.sin(u * Math.PI) * 6; R.linea(ri(x0), ri(y0), ri(x), ri(y), hex('#c82a2a')); R.linea(ri(x0), ri(y0) + 1, ri(x), ri(y) + 1, hex('#7a1414')); };
  const d = [F[0][2] - 4, F[0][1] + 10];
  hilo(d, [F[1][0] + 6, F[1][1] + 8], tramo(t, EL1 - 0.3, EL1 + 0.15)); hilo(d, [F[2][0] + 6, F[2][1] + 8], tramo(t, EL2 - 0.3, EL2 + 0.15)); hilo([F[0][2] - 10, F[0][3] - 4], [F[3][0] + 10, F[3][1] + 6], tramo(t, EL3 - 0.3, EL3 + 0.15));
  // la mano que pincha la estrella sobre el recuadro del «?»
  const m = tramo(t, EL3 - 0.8, EL3 - 0.1), q = tramo(t, EL3 + 0.6, ⟨49.9⟩);
  const [ex, ey] = [ri(lerp(300, (F[3][0] + F[3][2]) / 2, m) + q * 140), ri(lerp(176, (F[3][1] + F[3][3]) / 2, m) + q * 40)];
  if (m > 0) { caja(ex - 20, ey - 20, ex + 20, ey + 20, hex('#f4f0e4')); R.rect(ex - 17, ey - 17, ex + 17, ey + 12, hex('#1a2a5a')); estrella(ex - 9, ey - 13, 2); }
  if (m > 0 && q < 1) T.brazo(R, 340, 196, ex + 14, ey + 12, '#3a4a6a', -1, { codo: [ex + 50, ey + 40] });
  DD.estudioDelante(R, t, o);
  for (const [i, tt] of [[1, EL1], [2, EL2]]) { const u = tramo(t, tt, tt + 0.25) * (1 - tramo(t, tt + 0.6, tt + 0.9)); if (u > 0) destello(...cen(F[i]), ri(4 + 6 * u), hex('#fff2a0')); }
};
// 11. el fotograma del sanctum de cerca: en «a green light floods his house» la ventana redonda se llena de luz verde;
// Atom aparta la lupa y le pega encima su etiqueta (la de «según quienes la han visto»)
const INUNDA = ⟨50.78⟩, PEGA = ⟨52.20⟩;
const p11 = (t) => {
  const g = T.tablon(R, t, { camara: 'fotograma', luzVerde: tramo(t, INUNDA, INUNDA + 1.1), etiqueta: tramo(t, PEGA, PEGA + 0.35) });
  const va = tramo(t, ⟨51.30⟩, ⟨52.0⟩), x = lerp(112, 176, va);
  const lupaYa = t < ⟨51.30⟩;
  const a = AT.atom(R, x, 160 - (va > 0 && va < 1 && Math.sin(t * 16) > 0 ? 1 : 0), t, { s: 2, pose: lupaYa ? 'sostiene' : t > PEGA - 0.2 && t < PEGA + 0.5 ? 'senala' : 'quieto', dir: 1, cara: t > INUNDA && t < ⟨51.8⟩ ? 'sorpresa' : t > PEGA + 0.4 ? 'guino' : 'normal', habla: 0 });
  if (lupaYa) AT.lupa(R, a.mano[0], a.mano[1], 2, 1); else { AT.lupa(R, 96, 157, 2, -1); }
};
// 12. el tablón general: en «Wolverine» asoman las garras por el borde de la cartulina y en «Deadpool» las dos espadas;
// Atom las señala desde el suelo y luego vuela (de luciérnaga) a pegar una etiqueta «?» en cada una («Jackman», «Reynolds»)
const GARRAS = ⟨53.52⟩, ESPADAS = ⟨54.44⟩, ET1 = ⟨55.58⟩, ET2 = ⟨56.70⟩;
const p12 = (t) => {
  const o = { encuadre: 'tablon', etiquetas: tramo(t, ET1 - 0.1, ET2 + 0.1), papeles: 0.3 }, g = T.tablon(R, t, o);
  if (t > GARRAS && t < GARRAS + 0.8) destello(116, 56, ri(4 + 7 * Math.sin((t - GARRAS) / 0.8 * Math.PI)), hex('#e8f0ff'));
  if (t > ESPADAS && t < ESPADAS + 0.8) destello(209, 33, ri(4 + 7 * Math.sin((t - ESPADAS) / 0.8 * Math.PI)), hex('#ffe0e0'));
  const vuela = tramo(t, ⟨55.00⟩, ⟨55.50⟩), salta = tramo(t, ⟨55.80⟩, ⟨56.55⟩), baja = tramo(t, ⟨56.90⟩, ⟨57.50⟩);
  if (vuela > 0 && baja < 1) { const x = vuela < 1 ? lerp(160, 96, vuela) : salta < 1 ? lerp(96, 216, salta) : lerp(216, 170, baja), y = vuela < 1 ? lerp(150, 78, vuela) : salta < 1 ? 78 - Math.sin(salta * Math.PI) * 10 : lerp(78, 150, baja);
    AT.luciernaga(R, x, y, t, { cara: 'sonrisa', dir: salta > 0 && salta < 1 ? 1 : -1 }); }
  else AT.atom(R, baja >= 1 ? 166 : 160, 168, t, { pose: t > GARRAS && t < ⟨55.0⟩ ? 'senala' : 'quieto', dir: t > ESPADAS ? 1 : -1, cara: baja >= 1 ? 'sonrisa' : 'normal', habla: 0 });
  T.tablonDelante(R, t, o);
};
// 13. el plató: la foto oficial del reparto ante el croma (dos filas de héroes); en «official cast» salta el flash; Atom
// pasa la lupa fila por fila buscando garras o un traje rojo y en «any trailer» niega: no están
const FLASH = ⟨58.80⟩, NADA = ⟨60.40⟩;
const ATRAS = [EL.thor, EL.steve, EL.reed, EL.cosa, EL.xavier, EL.magneto, EL.namor, EL.loki];
const DELANTE = [EL.sam, EL.sue, EL.johnny, EL.ciclope, EL.shuri, EL.bucky, EL.yelena];
const p13 = (t) => {
  const o = { encuadre: 'plato', grua: 0.3 + 0.2 * Math.sin(t * 0.6) }, g = DD.plato(R, t, o);
  ATRAS.forEach((d, i) => R.actor(d, 66 + i * 20, 146, t, { dir: i < 4 ? 1 : -1, sonrisa: t > FLASH - 0.3 && t < FLASH + 1.2 }));
  DELANTE.forEach((d, i) => R.actor(d, 74 + i * 21, 160, t, { dir: i < 3 ? 1 : -1, sonrisa: t > FLASH - 0.3 && t < FLASH + 1.2, salto: i === 2 && t > FLASH && t < FLASH + 0.4 ? 2 : 0 }));
  const fo = R.actor(EL.periodista, 24, 172, t, { dir: 1, sostiene: [44, 152] });
  caja(fo.mano[0] - 2, fo.mano[1] - 5, fo.mano[0] + 8, fo.mano[1] + 2, hex('#2a2a30')); R.disco(fo.mano[0] + 8, fo.mano[1] - 1, 2, hex('#4a6a8a'));
  const fl = tramo(t, FLASH, FLASH + 0.08) * (1 - tramo(t, FLASH + 0.12, FLASH + 0.5)); if (fl > 0) { luz(fo.mano[0] + 4, fo.mano[1] - 8, 120, BLANCO, fl * 0.7, 60); destello(fo.mano[0] + 4, fo.mano[1] - 8, 7, BLANCO); }
  const u = tramo(t, ⟨59.0⟩, ⟨60.3⟩), ax = lerp(240, 120, u);
  const a = AT.atom(R, ax, 176, t, { pose: 'sostiene', dir: -1, cara: t > NADA ? 'triste' : 'normal', habla: 0 });
  if (t < NADA) AT.lupa(R, a.mano[0], a.mano[1], 1, -1); else { R.icono('X', ri(ax) - 4, 140, hex('#e83a3a'), K, 2); }
  DD.platoDelante(R, t, o);
};
// 14. la mesa desde arriba: la hoja con las dos firmas; en «credits them» una mano estampa el sello dorado del pliego
// de guionistas (una pluma, sin letras) y en «additional literary material» junto a cada firma aparece su marca: tres
// arañazos y una máscara roja
const SELLA = ⟨63.20⟩, MATERIAL = ⟨64.52⟩;
const p14 = (t) => {
  const o = { encuadre: 'pared', camara: 'escritorio' }, g = DD.estudio(R, t, o), [hx, hy] = g.hoja;
  const baja = tramo(t, SELLA - 0.5, SELLA), sube = tramo(t, SELLA + 0.25, SELLA + 0.9);
  if (t > SELLA) { R.disco(hx + 24, hy + 22, 9, hex('#a87a1a')); R.disco(hx + 24, hy + 22, 8, hex('#e8b83a')); R.anillo(hx + 24, hy + 22, 6, hex('#a87a1a'));
    R.linea(hx + 20, hy + 26, hx + 28, hy + 17, hex('#5a3a0a')); R.linea(hx + 21, hy + 26, hx + 29, hy + 17, hex('#fff0b0')); R.pset(hx + 19, hy + 27, hex('#5a3a0a')); }
  const mx = ri(lerp(330, hx + 24, baja) + sube * 80), my = ri(lerp(120, hy + 8, baja) - sube * 30);
  if (baja > 0 && sube < 1) { caja(mx - 6, my + 4, mx + 6, my + 12, hex('#5a3a22')); R.rect(mx - 5, my + 11, mx + 5, my + 12, hex('#c83a3a')); T.brazo(R, 352, 70, mx + 8, my + 4, '#3a4a6a', -1, { codo: [mx + 50, my - 10] }); }
  const m = tramo(t, MATERIAL, MATERIAL + 0.4), n = tramo(t, MATERIAL + 0.7, MATERIAL + 1.1);
  if (m > 0) for (let k = 0; k < 3; k++) { R.linea(hx - 18 + k * 4, hy + 6, hx - 18 + k * 4 + ri(m * 4), hy + 6 + ri(m * 10), hex('#7a8296')); R.linea(hx - 17 + k * 4, hy + 6, hx - 17 + k * 4 + ri(m * 4), hy + 6 + ri(m * 10), hex('#c8d0e0')); }
  if (n > 0) { R.disco(hx + 10, hy + 10, 5, K); R.disco(hx + 10, hy + 10, 4, hex('#d82a2a')); R.poligono([[hx + 6, hy + 8], [hx + 9, hy + 8], [hx + 8, hy + 11]], BLANCO); R.poligono([[hx + 14, hy + 8], [hx + 11, hy + 8], [hx + 12, hy + 11]], BLANCO); R.linea(hx + 10, hy + 5, hx + 10, hy + 15, K); }
  for (const [x, y, u] of [[hx - 14, hy + 11, m], [hx + 10, hy + 10, n]]) if (u > 0 && u < 1) aros(x, y, u, 4, 12, hex('#f0e060'));
  if (t > SELLA && t < SELLA + 0.5) aros(hx + 24, hy + 22, tramo(t, SELLA, SELLA + 0.5), 8, 18, hex('#f0d060'));
};
'''

# ═══ QE-DUDAS (2): los dos fondos locales y el rodaje ═══
DUD2 = r'''
// 15. FONDO LOCAL: la sala de guionistas, de noche. Lobezno escribe a máquina con las garras (cada tecla, un zarpazo) y
// Deadpool garabatea en su bloc y encesta una bola de papel en la papelera («they wrote something for it»); en «until
// the premiere Marvel hasn't said anything more» baja la persiana, Deadpool se lleva el dedo a los labios y en la
// puerta aparece un candado
const pintaGuionistas = () => {
  const PA = hex('#3e5a52'), PB = hex('#466a5e'), PC = hex('#35504a');
  for (let y = 0; y < 124; y++) for (let x = 0; x < 320; x++) { let c = (x % 12) < 6 ? PA : PB; if (((x + y * 2) % 12 === 0 || (x - y * 2 + 600) % 12 === 0) && (x % 12) >= 6) c = PC; if (H(x, y, 2) < 0.04) c = PC; R.pset(x, y, c); }
  for (let y = 0; y < 52; y++) for (let x = 268; x < 320; x++) R.pset(x, y, mez(R.pget(x, y), hex('#2e4440'), 0.6));
  R.rect(0, 0, 319, 7, hex('#2a2a2e')); for (let x = 0; x < 320; x += 40) R.rect(x, 0, x + 2, 7, hex('#3a3a40')); R.rect(0, 7, 319, 8, hex('#1a1a1e'));
  R.rect(0, 112, 319, 123, hex('#5a3e2a')); R.rect(0, 112, 319, 112, hex('#8a6440')); R.rect(0, 123, 319, 123, hex('#2a1c12'));
  // la moqueta
  for (let y = 124; y < 180; y++) for (let x = 0; x < 320; x++) { const h1 = H(x, y, 9); R.pset(x, y, h1 < 0.12 ? hex('#2a3044') : (x + y) % 7 === 0 ? hex('#3a4258') : hex('#323a50')); }
  for (let y = 162; y < 180; y++) for (let x = 20; x < 300; x++) if ((x + y) % 4 !== 0) R.pset(x, y, (x >> 3) % 2 ? hex('#7a3a2a') : hex('#8a4a32'));
  for (let x = 20; x < 300; x += 3) R.pset(x, 161, hex('#c8a070'));
  // la ventana (cristal x 16–68, y 26–90) con la ciudad de noche
  caja(12, 22, 72, 94, hex('#6a4a30')); R.rect(14, 24, 70, 92, hex('#8a6440'));
  dentro([16, 26, 68, 90], () => { for (let y = 26; y <= 90; y++) for (let x = 16; x <= 68; x++) R.pset(x, y, dz(x, y, (y - 26) / 70) ? hex('#1e2a5a') : hex('#121a3e'));
    for (let k = 0; k < 12; k++) R.pset(16 + ri(H(k, 1) * 52), 28 + ri(H(k, 2) * 26), hex('#e8e8ff'));
    for (const [x0, w, h] of [[16, 10, 34], [27, 8, 46], [36, 12, 28], [49, 9, 52], [59, 10, 38]]) { for (let y = 90 - h; y <= 90; y++) for (let x = x0; x < x0 + w; x++) R.pset(x, y, hex('#0a0e22'));
      for (let y = 92 - h; y < 88; y += 4) for (let x = x0 + 1; x < x0 + w - 1; x += 3) if (H(x, y, 3) < 0.45) R.pset(x, y, hex('#f0d070')); }
    R.disco(58, 34, 4, hex('#f0ecd8')); R.disco(59, 33, 3, hex('#fffbe8')); });
  R.rect(41, 24, 43, 92, hex('#6a4a30')); R.rect(14, 57, 70, 59, hex('#6a4a30')); R.rect(10, 94, 74, 97, hex('#a07a50')); R.rect(10, 97, 74, 98, hex('#4a3420'));
  // la pizarra blanca con garabatos, un dibujo de tres arañazos, una máscara roja y notas
  caja(86, 20, 198, 84, hex('#f2f4f0'), hex('#8a8e96')); R.rect(86, 20, 198, 21, hex('#c8ccd4'));
  garabatos(94, 30, 40, 4, 0.2, hex('#2a4ab8'), 7); garabatos(146, 52, 44, 3, 0.25, hex('#2a2a30'), 7);
  for (let k = 0; k < 3; k++) { R.linea(150 + k * 5, 26, 158 + k * 5, 44, hex('#8a8e9a')); R.linea(151 + k * 5, 26, 159 + k * 5, 44, hex('#b8bcc8')); }
  R.disco(110, 68, 9, hex('#c82a2a')); R.disco(110, 68, 8, hex('#e83a3a')); R.poligono([[104, 65], [108, 64], [107, 69]], BLANCO); R.poligono([[116, 65], [112, 64], [113, 69]], BLANCO); R.linea(110, 59, 110, 77, K);
  for (const [x, y, c] of [[180, 26, '#f8e070'], [186, 66, '#f0a0c0'], [128, 70, '#a0e0f0']]) { R.rect(x, y, x + 9, y + 9, hex(c)); R.rect(x, y + 9, x + 9, y + 9, mez(hex(c), K, 0.3)); R.linea(x + 2, y + 3, x + 7, y + 3, hex('#5a5a6a')); R.linea(x + 2, y + 5, x + 6, y + 5, hex('#5a5a6a')); }
  R.rect(92, 84, 192, 86, hex('#a8acb4')); for (const [x, c] of [[100, '#2a4ab8'], [108, '#c82a2a'], [116, '#2a2a30'], [124, '#2a9a4a']]) { R.rect(x, 82, x + 6, 84, hex(c)); R.rect(x + 6, 83, x + 7, 83, hex('#e8e8e8')); }
  // la estantería con libros y la puerta con cristal esmerilado
  caja(214, 44, 260, 112, hex('#6a4a30')); for (const y of [64, 86, 108]) R.rect(216, y, 258, y + 2, hex('#4a3420'));
  for (const y0 of [46, 68, 90]) { let x = 217; while (x < 256) { const w = 3 + ri(H(x, y0) * 3), h = 12 + ri(H(y0, x) * 6), c = ['#a83a3a', '#3a6aa8', '#d8b040', '#3a8a5a', '#8a5aa8', '#e8e0d0'][ri(H(x, y0, 4) * 5)]; R.rect(x, y0 + 18 - h, x + w - 1, y0 + 17, hex(c)); R.pset(x, y0 + 18 - h + 2, mez(hex(c), BLANCO, 0.4)); x += w + 1; } }
  caja(270, 54, 306, 124, hex('#7a5638')); R.rect(274, 58, 302, 96, hex('#b8c8c4')); for (let y = 58; y < 96; y++) for (let x = 274; x < 302; x++) if (H(x, y, 5) < 0.3) R.pset(x, y, hex('#a8b8b4'));
  R.rect(274, 100, 302, 120, hex('#6a4a30')); R.rect(276, 102, 300, 118, hex('#5a3e28')); R.disco(298, 92, 2, hex('#e8c060'));
  // la papelera
  R.poligono([[240, 148], [260, 148], [257, 170], [243, 170]], K); R.poligono([[241, 149], [259, 149], [256, 169], [244, 169]], hex('#5a5a66'));
  for (let x = 243; x < 258; x += 3) R.linea(x, 149, x + (x < 250 ? 1 : -1), 169, hex('#3a3a44'));
  for (const [x, y] of [[246, 147], [253, 146], [249, 144]]) { R.disco(x, y, 3, K); R.disco(x, y, 2, hex('#f0ecdc')); }
};
const SUELTA = ⟨68.20⟩, CALLA = ⟨70.78⟩;
const p15 = (t) => {
  R.copiar(fijo('guionistas', pintaGuionistas));
  // la persiana que baja en «hasn't said anything more»
  const per = 30 + ri(60 * tramo(t, ⟨70.0⟩, CALLA));
  for (let y = 26; y < per; y++) if ((y - 26) % 4 !== 3) R.rect(16, y, 68, y, (y - 26) % 4 === 0 ? hex('#e8e0c8') : hex('#cfc6ac')); R.rect(16, per, 68, per + 1, hex('#8a7a5a'));
  R.linea(66, 26, 66, per + 8, hex('#e8e0c8'));
  // la lámpara que se mece, con su cono
  const ox = ri(Math.sin(t * 1.1) * 2); R.linea(150, 8, 150 + ox, 20, K); R.poligono([[142 + ox, 28], [158 + ox, 28], [154 + ox, 20], [146 + ox, 20]], hex('#2a5a4a')); R.rect(146 + ox, 28, 154 + ox, 29, hex('#fff0b0'));
  luz(150 + ox, 70, 90, hex('#ffe8a8'), 0.22, 60);
  reloj(222, 30, 8, t / 12, {});
  // los dos guionistas detrás de la mesa
  const tec = t > P15 + 0.2 && t < CALLA - 0.3, golpe = tec && Math.floor(t * 6) % 2 === 0;
  R.actor(EL.lobezno, 62, 143, t, { dir: 1, sostiene: golpe ? [90, 128] : undefined, enfado: tec && Math.floor(t * 3) % 4 === 0, sonrisa: t > CALLA + 0.6 });
  const lanza = tramo(t, SUELTA - 0.5, SUELTA);
  const dp = R.actor(EL.deadpool, 196, 143, t, { dir: -1, sostiene: t < SUELTA - 0.5 ? true : undefined, dedo: (t > SUELTA - 0.5 && t < SUELTA) || (t > CALLA - 0.1 && t < CALLA + 1.3), habla: t < SUELTA - 0.5 && labios(t) });
  if (t < SUELTA - 0.5) { caja(dp.mano[0] - 6, dp.mano[1] - 6, dp.mano[0], dp.mano[1] + 2, hex('#f8f0c0')); R.linea(dp.mano[0] - 5, dp.mano[1] - 3 + (Math.floor(t * 5) % 3), dp.mano[0] - 1, dp.mano[1] - 3, hex('#3a3aa8')); }
  // la mesa (por delante de los dos): tablero con vetas, la máquina de escribir, el flexo, tazas y el montón del guion
  R.rect(30, 134, 240, 139, hex('#7a5232')); for (let x = 30; x < 240; x++) if (H(x, 1, 6) < 0.25) R.pset(x, 136, hex('#5e3e24')); R.rect(30, 134, 240, 134, hex('#a87a4a'));
  R.rect(34, 140, 236, 166, hex('#6a4428')); for (const x0 of [42, 94, 150, 200]) { caja(x0, 143, x0 + 30, 162, hex('#7a5232'), hex('#4a2e1a')); R.rect(x0 + 12, 151, x0 + 18, 152, hex('#d8b870')); }
  R.rect(34, 166, 38, 174, hex('#4a2e1a')); R.rect(232, 166, 236, 174, hex('#4a2e1a'));
  caja(82, 122, 118, 134, hex('#2a3a34')); R.rect(84, 124, 116, 126, hex('#3e5a50')); for (let x = 85; x < 116; x += 3) { R.pset(x, 129, hex('#d8d8c8')); R.pset(x + 1, 131, hex('#d8d8c8')); }
  const lin = Math.min(5, ri(Math.max(0, t - P15) * 1.2)), carro = ri((t * 3) % 1 * 10) * (tec ? 1 : 0);
  caja(88 - carro, 108 - lin * 2, 114 - carro, 122, hex('#f8f4e8'), hex('#a8a090')); for (let k = 0; k < lin; k++) R.linea(91 - carro, 112 - lin * 2 + k * 2 + 2, 108 - carro - (k % 2) * 4, 112 - lin * 2 + k * 2 + 2, hex('#5a5a6a'));
  R.rect(80 - carro, 118, 122 - carro, 120, hex('#4a4a50'));
  if (golpe) { R.pset(90, 128, BLANCO); R.pset(102, 127, BLANCO); destello(92, 126, 2, hex('#e8f0ff')); }
  R.linea(226, 134, 222, 118, K); R.linea(222, 118, 212, 112, K); R.poligono([[216, 108], [204, 112], [208, 118], [218, 114]], hex('#c8a040')); luz(208, 124, 18, hex('#fff0b0'), 0.35, 10);
  taza(136, 133, t); taza(70, 133, t + 1.3, hex('#c83a3a'));
  for (let k = 0; k < 5; k++) caja(146 - k, 128 - k * 2, 168 - k, 133 - k * 2, hex('#f4f0e4'), hex('#b0a890'));
  for (const [x, y] of [[124, 131], [184, 132], [40, 132]]) { R.disco(x, y, 3, K); R.disco(x, y, 2, hex('#f0ecdc')); }
  // la bola de papel que vuela a la papelera
  const v = tramo(t, SUELTA, SUELTA + 0.8); if (v > 0 && v < 1) { const x = lerp(196, 250, v), y = lerp(118, 146, v) - Math.sin(v * Math.PI) * 30; R.disco(ri(x), ri(y), 3, K); R.disco(ri(x), ri(y), 2, hex('#f0ecdc')); }
  if (v >= 1 && t < SUELTA + 1.4) destello(250, 144, 3, hex('#f0ecdc'));
  // el candado en la puerta
  const c = tramo(t, CALLA, CALLA + 0.3); if (c > 0) { R.icono('candado', 282, ri(lerp(64, 72, c)), hex('#e8c040'), K, 2); }
};
// 16. FONDO LOCAL: el rincón de la papelera, al pie del tablón: Atom empuja el montón de papelitos de rumores (con «?» y
// «!») hasta la papelera de rejilla, que se los traga uno a uno («the rumors… we're leaving out»); el ratón asoma por
// su agujero a mirar; en «on purpose» Atom guiña a cámara y se sacude las manos
const pintaRincon = () => {
  // arriba, el canto de abajo del tablón: el marco de roble, la repisa con la caja de chinchetas, el carrete y los rotuladores
  for (let y = 0; y < 90; y++) for (let x = 0; x < 320; x++) { const f = (y / 8) | 0, of = f % 2 ? 11 : 0, jx = (x + of) % 22, jy = y % 8;
    let c = jy === 7 || jx === 21 ? hex('#5a463a') : [hex('#8a4a36'), hex('#7a4030'), hex('#94523a'), hex('#80462e')][ri(H(((x + of) / 22) | 0, f, 3) * 3)]; if (jy === 0 && jx !== 21) c = mez(c, BLANCO, 0.12); if (H(x, y, 8) < 0.05) c = mez(c, K, 0.25); R.pset(x, y, c); }
  for (let y = 0; y < 22; y++) for (let x = 20; x < 262; x++) R.pset(x, y, H(x, y, 5) < 0.3 ? hex('#a87a4a') : H(x, y, 6) < 0.5 ? hex('#b8884e') : hex('#c4945a'));
  R.rect(14, 18, 268, 25, hex('#8a5a30')); R.rect(14, 18, 268, 18, hex('#c8945a')); for (let x = 14; x < 268; x++) if (H(x, 9) < 0.3) R.pset(x, 21, hex('#6a4220'));
  R.rect(14, 26, 268, 31, hex('#6a4220')); R.rect(14, 26, 268, 26, hex('#a87040')); R.rect(18, 32, 264, 33, hex('#3a2414'));
  caja(40, 14, 62, 25, hex('#d8c8a8')); for (let k = 0; k < 5; k++) R.pset(43 + k * 4, 18, [hex('#d83a3a'), hex('#3a7ad8'), hex('#f0c030'), hex('#3aa84a'), hex('#d83a3a')][k]);
  R.disco(90, 20, 5, K); R.disco(90, 20, 4, hex('#c82a2a')); R.disco(90, 20, 1, hex('#e8d8b8'));
  for (const [x, c] of [[190, '#2a4ab8'], [200, '#c82a2a'], [210, '#2a2a30']]) { R.rect(x, 21, x + 8, 24, hex(c)); R.rect(x + 8, 22, x + 9, 23, hex('#e8e8e8')); }
  for (let y = 0; y < 60; y++) for (let x = 270; x < 320; x++) R.pset(x, y, mez(R.pget(x, y), hex('#4a2a22'), 0.55));
  // zócalo con el agujero del ratón y el enchufe
  R.rect(0, 84, 319, 97, hex('#5a3820')); R.rect(0, 84, 319, 84, hex('#8a5e38')); for (let x = 0; x < 320; x++) if (H(x, 3, 4) < 0.3) R.pset(x, 90, hex('#4a2c18')); R.rect(0, 97, 319, 98, hex('#2a1a10'));
  R.poligono([[40, 97], [40, 88], [44, 84], [54, 84], [58, 88], [58, 97]], hex('#120a08'));
  caja(110, 70, 124, 82, hex('#e8e0cc')); R.rect(115, 74, 115, 77, K); R.rect(119, 74, 119, 77, K); R.linea(117, 83, 117, 97, K); R.linea(117, 97, 160, 99, K);
  // el suelo de tablas
  for (let y = 99; y < 180; y++) { const pl = ((y - 99) / ri(5 + (y - 99) * 0.14)) | 0; for (let x = 0; x < 320; x++) { const jx = (x + pl * 37) % 70; let c = pl % 2 ? hex('#9a6a40') : hex('#8a5e38'); if (jx === 0) c = hex('#4a2e18'); if (H(x >> 2, y, pl) < 0.18) c = mez(c, hex('#6a4426'), 0.6); if (H(x, y, 3) < 0.01) c = hex('#c89a60'); R.pset(x, y, c); } }
  for (let y = 150; y < 180; y++) for (let x = 0; x < 84 - (y - 150); x++) R.pset(x, y, (x + y) % 6 < 3 ? hex('#3a5a8a') : hex('#c8b890'));
  // la ratonera y una pata de la mesa de nogal a la izquierda
  caja(70, 92, 90, 99, hex('#c8a070')); R.rect(72, 94, 88, 94, hex('#8a8a96')); R.rect(80, 90, 82, 92, hex('#f0d040'));
  R.rect(0, 40, 9, 180, hex('#4a2c18')); R.rect(9, 40, 11, 180, hex('#2a1a10')); R.rect(0, 40, 6, 180, hex('#5e3a20'));
  luz(10, 50, 160, hex('#ffd890'), 0.28, 120);
};
const PAPELES = [[100, 140, 0], [118, 134, 1], [112, 152, 2], [134, 146, 3], [126, 128, 4], [146, 136, 5], [150, 154, 0], [96, 158, 1]];
const papelGrande = (x, y, k, rot) => { x = ri(x); y = ri(y); const c = [hex('#f4eedc'), hex('#f8e890'), hex('#e8f0f8')][k % 3];
  R.poligono([[x - 8, y - 6 + rot], [x + 6, y - 8], [x + 9, y + 2 - rot], [x + 2, y + 8], [x - 8, y + 4]], K); R.poligono([[x - 7, y - 5 + rot], [x + 5, y - 7], [x + 8, y + 2 - rot], [x + 2, y + 7], [x - 7, y + 3]], c);
  R.linea(x - 5, y - 2, x + 4, y - 4, hex('#c8c0a8')); R.linea(x - 4, y + 3, x + 5, y + 1, hex('#c8c0a8'));
  R.icono(k % 2 ? '!' : '?', x - 2, y - 4, k % 2 ? hex('#d83a3a') : hex('#3a5ac8'), mez(c, K, 0.3)); };
const p16 = (t) => {
  R.copiar(fijo('rincon', pintaRincon));
  // la araña que baja del tablón y la nota que cuelga de un hilo
  const ay = 34 + ri(10 + Math.sin(t * 0.9) * 10); R.linea(236, 33, 236, ay, hex('#d8d8d8')); R.disco(236, ay + 1, 2, K); for (const d of [-3, 3]) { R.pset(236 + d, ay, K); R.pset(236 + d, ay + 2, K); }
  const nx = 182 + ri(Math.sin(t * 1.4) * 3); R.linea(180, 33, nx, 46, hex('#c82a2a')); caja(nx - 7, 46, nx + 7, 60, hex('#f8e890')); R.linea(nx - 4, 50, nx + 4, 50, hex('#8a8a96')); R.linea(nx - 4, 53, nx + 2, 53, hex('#8a8a96'));
  // la papelera de rejilla (detrás de los papeles que entran)
  const bx = 232, by = 94;
  R.poligono([[bx - 26, by], [bx + 26, by], [bx + 20, 170], [bx - 20, 170]], K); R.poligono([[bx - 25, by + 1], [bx + 25, by + 1], [bx + 19, 169], [bx - 19, 169]], hex('#2a2a30'));
  sombra(bx, 171, 24, 0.35);
  const empuja = tramo(t, P16 + 0.2, ⟨74.0⟩), cae = (k) => tramo(t, ⟨73.5⟩ + k * 0.33, ⟨74.1⟩ + k * 0.33), roba = tramo(t, ⟨74.3⟩, ⟨75.0⟩), lleva = tramo(t, ⟨75.0⟩, ⟨75.6⟩);
  let dentroN = 0;
  PAPELES.forEach(([x, y, k], i) => { if (i === 7) return; const c = cae(i), x1 = x + empuja * 40;
    if (c <= 0) papelGrande(x1, y, k, i % 2); else if (c < 1) papelGrande(lerp(x1, bx + (i % 3 - 1) * 8, c), lerp(y, by + 2, c) - Math.sin(c * Math.PI) * 34, k, i % 2); else dentroN++; });
  for (let k = 0; k < dentroN; k++) papelGrande(bx - 14 + (k % 3) * 14, by + 4 - (k / 3 | 0) * 5, k + 1, 0);
  for (let x = bx - 24; x <= bx + 24; x += 4) R.linea(x, by + 1, ri(bx + (x - bx) * 0.78), 169, hex('#8a8a96'));
  for (let y = by + 8; y < 170; y += 8) { const w = 25 - (y - by) * 6 / 76; R.linea(ri(bx - w), y, ri(bx + w), y, hex('#8a8a96')); }
  R.rect(bx - 26, by - 2, bx + 26, by + 1, hex('#b8b8c4')); R.rect(bx - 26, by - 2, bx + 26, by - 2, BLANCO);
  // el ratón se lleva el último rumor a su agujero
  const [px, py] = [PAPELES[7][0] + empuja * 40, PAPELES[7][1]];
  const mx = roba < 1 ? lerp(46, px - 6, roba) : lerp(px - 6, 46, lleva), my = roba < 1 ? lerp(96, py + 2, roba) : lerp(py + 2, 96, lleva), ve = t > ⟨74.3⟩ && lleva < 1;
  if (lleva < 1) papelGrande(roba >= 1 ? mx + 6 : px, roba >= 1 ? my - 2 : py, 1, 1);
  if (ve) { const d = roba < 1 ? 1 : -1; R.disco(ri(mx), ri(my), 4, hex('#8a8a96')); R.disco(ri(mx + 4 * d), ri(my - 1), 3, hex('#9a9aa6')); R.pset(ri(mx + 6 * d), ri(my - 2), K); R.pset(ri(mx + 2 * d), ri(my - 5), hex('#e8a0b0')); R.pset(ri(mx + 7 * d), ri(my - 1), hex('#e8a0b0')); R.linea(ri(mx - 4 * d), ri(my), ri(mx - 9 * d), ri(my - 3 + Math.sin(t * 12) * 2), hex('#e8a0b0')); }
  // Atom (al doble) empuja el montón
  const x = lerp(30, 76, empuja), guino = t > ⟨75.8⟩;
  AT.atom(R, x, 176, t, { s: 2, pose: empuja > 0 && empuja < 1 ? 'senala' : t > ⟨74.6⟩ && t < ⟨75.6⟩ ? 'brazos' : guino ? 'saluda' : 'quieto', dir: 1, cara: guino ? 'guino' : t > ⟨74.6⟩ && t < ⟨75.6⟩ ? 'sorpresa' : 'normal', habla: voz(t) * 0.6 });
  if (guino && t < ⟨76.6⟩) destello(ri(x) + 34, 116, 3, hex('#f0e8c0'));
};
const efectos = [[⟨1.6⟩, 'whoosh'], [SELLO, 'sello'], [⟨5.6⟩, 'pasos'], [VOZ, 'trueno'], [VOZ + 0.1, 'pop'], [⟨10.8⟩, 'zumbido'], [LLENA, 'rafaga'],
  [⟨13.9⟩, 'viento'], [NIEGA, 'boing'], [⟨17.7⟩, 'flash'], [⟨20.3⟩, 'pop'], [WANDA - 0.1, 'trueno'], [⟨25.7⟩, 'papel'],
  [⟨28.4⟩, 'interruptor'], [DESPIERTA, 'zumbido'], [⟨33.45⟩, 'pop'], [DIA4, 'bip'], [ARANA, 'brillo'], [⟨38.0⟩, 'pasos'], [POST, 'publico'],
  [CUENTAN, 'golpecito'], [EL1, 'golpecito'], [EL2, 'golpecito'], [EL3, 'golpecito'], [INUNDA, 'zumbido'], [PEGA, 'papel'],
  [GARRAS, 'golpecito'], [ET1, 'papel'], [ET2, 'papel'], [FLASH, 'flash'], [NADA, 'boing'], [SELLA, 'sello'], [P15 + 0.3, 'tecleo'],
  [SUELTA + 0.8, 'papel'], [CALLA + 0.25, 'cerrojo'], [⟨73.8⟩, 'papel'], [⟨74.8⟩, 'papel'], [⟨75.9⟩, 'palmada']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12],
  [P13, p13], [P14, p14], [P15, p15], [P16, p16]], { efectos, año: 2026 });
'''

# ═══ QE-CIERRE ═══
CIE = r'''
const C2 = ⟨4.40⟩, C3 = ⟨10.24⟩, C4 = ⟨15.90⟩, C5 = ⟨21.00⟩, C6 = ⟨26.10⟩, C7 = ⟨30.50⟩, C8 = ⟨36.30⟩, C9 = ⟨40.20⟩,
  C10 = ⟨45.50⟩, C11 = ⟨52.60⟩, C12 = ⟨57.50⟩, C13 = ⟨63.05⟩, C14 = ⟨68.00⟩;
// 1. el calendario de diciembre: Atom, al doble y subido a un taburete, rodea el 18 en «December 18» y el 17 en «a day
// earlier»
const R18 = ⟨1.30⟩, R17 = ⟨3.70⟩;
const c1 = (t) => {
  const u18 = tramo(t, R18, R18 + 0.6), u17 = tramo(t, R17, R17 + 0.55);
  const o = { encuadre: 'calendario', camara: 'general', circulos: [18, 17], trazo: 0.5 * u18 + 0.5 * u17, planeta: 0 };
  const g = T.tablon(R, t, o), [ax, ay] = g.dia(18), [bx, by] = g.dia(17);
  const mv = ease(tramo(t, ⟨3.0⟩, R17 - 0.05)), circ = (u, cx, cy) => { const a = -Math.PI / 2 - u * Math.PI * 2.1; return [cx + Math.cos(a) * 8, cy + Math.sin(a) * 6]; };
  let tx = lerp(ax + 8, bx + 8, mv), ty = lerp(ay + 6, by + 6, mv) + (t < R18 ? 4 * (1 - tramo(t, 0.3, R18)) : 0);
  if (u18 > 0 && u18 < 1) [tx, ty] = circ(u18, ax, ay); else if (u17 > 0 && u17 < 1) [tx, ty] = circ(u17, bx, by);
  // el cuerpo se queda donde lo pide la punta en reposo; la mano sigue a la punta
  const ao = { s: 2, pose: 'senala', dir: -1, cara: t > ⟨1.95⟩ && t < ⟨3.1⟩ ? 'sonrisa' : 'normal', habla: voz(t) * 0.5 }, of = offAtom(ao);
  const rx = lerp(ax + 8, bx + 8, mv), ry = lerp(ay + 6, by + 6, mv), x = rx + 4 - of.mx, suelo = ry + 3 - of.my;
  taburete(x + of.cx, suelo + 1, 168);
  const a = AT.atom(R, ri(x + (tx - rx) * 0.15), ri(suelo), t, ao);
  rotu(tx + 4, ty + 3, -0.8, -0.55);
  T.tablonDelante(R, t, o);
};
// 2. el panel del mundo del cine: Atom, luciérnaga, salta de chincheta en chincheta dejando la ruta de puntos: España,
// México, Latinoamérica y, en «United Kingdom», la de dos días antes
const ES = ⟨4.52⟩, MX = ⟨5.32⟩, LA = ⟨6.24⟩, UK = ⟨9.48⟩;
const c2 = (t) => {
  const g = DD.cine(R, t, { encuadre: 'vestibulo', camara: 'mapa', fechas: 1, horas: 0 });
  const pin = (k, d) => (g.pines && g.pines[k]) || d;
  const us = pin('eeuu', [36, 64]), es = pin('espana', [107, 62]), mx = pin('mexico', [32, 79]), uk = pin('reinoUnido', [101, 51]), la = [58, 112];
  const rutas = [[us, es, C2 - 0.25, ES], [es, mx, ES + 0.12, MX], [mx, la, MX + 0.12, LA], [la, uk, ⟨8.55⟩, UK]];
  const arco = (A, B, s) => [lerp(A[0], B[0], s), lerp(A[1], B[1], s) - Math.sin(s * Math.PI) * Math.hypot(B[0] - A[0], B[1] - A[1]) * 0.3];
  let pos = us, mov = false;
  for (const [A, B, a, b] of rutas) { const u = tramo(t, a, b); if (u <= 0) break; for (let s = 0; s <= u; s += 0.012) if (((s * 80) | 0) % 2 === 0) { const [px, py] = arco(A, B, s); R.pset(ri(px), ri(py), hex('#fff2a0')); R.pset(ri(px), ri(py) + 1, hex('#8a6a2a')); } pos = arco(A, B, ease(u)); mov = u < 1; }
  luz(la[0], la[1], 22, hex('#ffe070'), 0.28 * tramo(t, LA, LA + 0.4), 16);
  for (const [p, T0] of [[es, ES], [mx, MX], [la, LA], [uk, UK]]) aros(p[0], p[1], tramo(t, T0, T0 + 0.9), 3, 15, hex('#ffe070'), 2);
  const [lx, ly] = pos, bob = mov ? 0 : Math.sin(t * 4) * 1.5;
  AT.luciernaga(R, ri(lx), ri(ly - 8 + bob), t, { brillo: 1, cara: t > UK && t < UK + 0.8 ? 'sorpresa' : 'sonrisa', dir: t > MX && t < ⟨8.55⟩ ? -1 : 1 });
};
// 3. la sala de proyección de la clasificación: el público mira la película; Atom levanta la ficha «151» en «a hundred
// and fifty-one» y en «two and a half hours» el reloj da dos vueltas y media; dos espectadores bostezan
const CAL = ⟨10.96⟩, M151 = ⟨12.06⟩, DOS = ⟨14.42⟩;
const c3 = (t) => {
  const o = { encuadre: 'calificacion', sello: 0 }, g = T.sala(R, t, o);
  const AS = g.asientos || [[92, 126], [118, 126], [144, 126], [170, 126], [196, 126], [80, 158], [108, 158], [136, 158], [164, 158], [192, 158]];
  const quien = [EL.publico, EL.espectador, null, EL.clienta, EL.tecnico, EL.sudadera, null, EL.enfermera, EL.oficinista, EL.agenta];
  AS.forEach(([x, s], i) => { const d = quien[i]; if (!d) return; const bost = t > DOS + 0.75 && (i === 1 || i === 7);
    R.actor(d, x, s, t, { dir: -1, brazos: bost, sorpresa: t > DOS && t < DOS + 0.6 && i % 3 === 0, triste: bost }); });
  T.salaDelante(R, t, o);
  const sube = ease(tramo(t, M151 - 0.35, M151)), baja = tramo(t, DOS - 0.3, DOS);
  const a = AT.atom(R, 250, 160, t, { pose: sube > 0 && baja < 1 ? 'brazos' : 'sostiene', dir: -1, cara: t > DOS ? 'sorpresa' : t > M151 ? 'sonrisa' : 'normal', habla: voz(t) * 0.5 });
  const [cx, cy] = a.centro || [250, 140], fy = ri(lerp(lerp(cy + 2, cy - 30, sube), cy + 2, baja));
  caja(cx - 17, fy - 9, cx + 17, fy + 9, hex('#2a3a5a')); R.rect(cx - 15, fy - 7, cx + 15, fy - 7, hex('#4a5a7a'));
  if (t > CAL) R.numero('151', cx, fy + 5, { centro: true });
  if (t > CAL - 0.1 && t < M151) for (let k = 0; k < 3; k++) R.pset(cx - 4 + k * 4, fy + 1, hex('#8a9ab8'));
  // el reloj en su bocadillo: dos vueltas y media
  const r = tramo(t, DOS - 0.25, DOS);
  if (r > 0) { const y0 = ri(lerp(98, 70, ease(r))); bocadillo(214, y0 - 20, 262, y0 + 20, 244, y0 + 34); reloj(238, y0, 16, 2.5 * ease(tramo(t, DOS, DOS + 0.75)), { prisa: tramo(t, DOS, DOS + 0.2) * (1 - tramo(t, DOS + 0.7, DOS + 1.0)), seg: t * 0.7 }); }
};
// 4. Battleworld desde el mirador: Atom llega, en «the next one» traza con el dedo la ruta hasta el planeta y en «Secret
// Wars» las costuras se encienden de verde
const SIG = ⟨18.02⟩, SW = ⟨19.96⟩;
const c4 = (t) => {
  const o = { encuadre: 'planeta' }; VD.battleworld(R, t, o);
  const sw = tramo(t, SW - 0.1, SW + 0.4) * (1 - 0.6 * tramo(t, SW + 1.4, SW + 2.6));
  if (sw > 0) { luz(160, 82, 64, hex('#7aff6a'), 0.32 * sw); for (let k = 0; k < 10; k++) { const ang = k * 0.63 + t * 0.4, rr = 14 + (k * 7) % 30; if (Math.sin(t * 9 + k) > 0.2) destello(ri(160 + Math.cos(ang) * rr), ri(82 + Math.sin(ang) * rr * 0.9), 2 + (k % 2), hex('#9aff8a')); } }
  aros(160, 82, tramo(t, SW, SW + 1.1), 50, 96, hex('#9aff8a'), 3);
  const anda = tramo(t, C4 + 0.1, ⟨17.5⟩), x = lerp(30, 96, ease(anda));
  const a = AT.atom(R, ri(x), 158 - (anda > 0 && anda < 1 && Math.sin(t * 16) > 0 ? 1 : 0), t, { s: 2, pose: t > SIG - 0.2 && t < SW + 0.2 ? 'senala' : anda > 0 && anda < 1 ? 'camina' : t > SW ? 'brazos' : 'quieto', dir: 1, cara: t > SW ? 'sorpresa' : 'normal', habla: voz(t) * 0.5 });
  const u = tramo(t, SIG, SIG + 0.9);
  if (u > 0) for (let s = 0; s <= u; s += 0.012) if (((s * 70) | 0) % 2 === 0) { const px = lerp(a.mano[0] + 3, 128, s), py = lerp(a.mano[1] - 2, 110, s) - Math.sin(s * Math.PI) * 26; R.rect(ri(px), ri(py), ri(px) + 1, ri(py) + 1, hex('#fff27a')); R.rect(ri(px), ri(py) + 2, ri(px) + 1, ri(py) + 2, hex('#8a6a2a')); }
  if (u > 0 && u < 1) destello(ri(lerp(a.mano[0] + 3, 128, u)), ri(lerp(a.mano[1] - 2, 110, u) - Math.sin(u * Math.PI) * 26), 4, hex('#fff6a0'));
  VD.battleworldDelante(R, t, o);
};
// 5. el calendario de cerca: Atom, en lo alto de una pila de libros, rodea el 17 en «December 17» y pega debajo el
// papelito «2027» en «2027»; en «Kevin Feige» se vuelve y señala hacia lo que viene
const R17b = ⟨21.45⟩, N27 = ⟨23.14⟩, FEIGE = ⟨24.80⟩;
const c5 = (t) => {
  const u = tramo(t, R17b, R17b + 0.6), o = { encuadre: 'calendario', camara: 'dias', circulos: [17], trazo: u };
  const g = T.tablon(R, t, o), [cx, cy] = g.dia(17);
  const pega = tramo(t, N27 - 0.35, N27), notaX = cx, notaY = cy + 21;
  let tx = cx + 16, ty = cy + 8;
  if (u > 0 && u < 1) { const a = -Math.PI / 2 - u * Math.PI * 2.1; tx = cx + Math.cos(a) * 16; ty = cy + Math.sin(a) * 9; }
  else if (t > R17b + 0.6) { tx = lerp(cx + 16, notaX + 14, pega); ty = lerp(cy + 8, notaY, pega); }
  if (t > N27 + 0.1) { tx = cx + 16; ty = cy + 10; }
  const vuelta = t > FEIGE - 0.1;
  const ao = { s: 2, pose: 'senala', dir: -1, cara: vuelta ? 'guino' : t > N27 ? 'sonrisa' : 'normal', habla: voz(t) * 0.5 }, of = offAtom(ao);
  const x = cx + 16 + 4 - of.mx, suelo = cy + 8 + 3 - of.my;
  libros(x + of.cx, suelo, 172);
  if (t > N27) { caja(notaX - 17, notaY - 8, notaX + 17, notaY + 8, hex('#2a3a5a')); R.rect(notaX - 16, notaY - 7, notaX + 16, notaY - 7, hex('#4a5a7a')); R.rect(notaX - 4, notaY - 10, notaX + 4, notaY - 7, hex('#e8e0c8')); R.numero('2027', notaX, notaY + 4, { centro: true }); }
  AT.atom(R, ri(x + (tx - cx - 16) * 0.15), ri(suelo), t, vuelta ? { ...ao, pose: 'saluda', dir: 1 } : ao);
  if (!vuelta) rotu(tx + 4, ty + 3, -0.8, -0.55);
  if (t > N27 - 0.35 && t < N27) { caja(tx - 17, ty - 8, tx + 17, ty + 8, hex('#2a3a5a')); }
  if (t > N27 && t < N27 + 0.5) for (let k = 0; k < 4; k++) R.pset(ri(notaX - 18 + k * 12), ri(notaY - 10 - tramo(t, N27, N27 + 0.5) * 4), hex('#fff6c0'));
};
// 6. la rampa de lanzamiento al amanecer (FONDO LOCAL): el cohete con «2028» en la placa; humea, se enciende y en «2028»
// despega entre nubes de humo naranja; Atom lo mira con los prismáticos desde la duna
const IGN = ⟨27.70⟩, LIFT = ⟨28.70⟩;
const pintaRampa = () => {
  const cols = [hex('#161a44'), hex('#262a60'), hex('#443872'), hex('#744878'), hex('#b0586a'), hex('#e0845a'), hex('#f4b46a'), hex('#fad690')];
  for (let y = 0; y < 121; y++) { const u = y / 120 * (cols.length - 1), i = Math.min(cols.length - 2, u | 0), f = u - i; for (let x = 0; x < 320; x++) R.pset(x, y, dz(x, y, f) ? cols[i + 1] : cols[i]); }
  for (let k = 0; k < 40; k++) { const x = ri(H(k, 1) * 319), y = ri(H(k, 2) * 46); if (y < 16 && x > 15 && x < 175) continue; R.pset(x, y, mez(R.pget(x, y), BLANCO, 0.3 + H(k, 3) * 0.5 * (1 - y / 46))); }
  for (const [cx, cy, w] of [[52, 66, 46], [262, 54, 64], [150, 90, 70], [300, 84, 30]]) for (let x = -w; x <= w; x++) { const h = ri(3.2 * Math.sqrt(1 - (x / w) ** 2) + H(x, cy) * 0.8); for (let y = -h; y <= h; y++) R.pset(cx + x, cy + y, y > 0 ? (dz(x, y, 0.5) ? hex('#f8a87a') : hex('#e88a6a')) : y === -h ? hex('#6a4a7a') : hex('#8a5a86')); }
  R.disco(96, 121, 13, hex('#ffd890')); R.disco(96, 121, 10, hex('#ffecb8')); R.disco(96, 121, 7, hex('#fffbe8'));
  for (let x = 176; x < 320; x++) { const h = ri(5 + Math.sin(x * 0.045) * 3 + H(x >> 2, 1) * 2); for (let y = 121 - h; y < 122; y++) R.pset(x, y, y < 121 - h + 1 ? hex('#4a3a5a') : hex('#2e2848')); }
  for (let y = 121; y < 136; y++) for (let x = 0; x < 320; x++) { const gl = Math.abs(x - 96) < 16 - (y - 121) * 0.4 && H(x >> 1, y, 3) < 0.55; R.pset(x, y, gl ? (y % 2 ? hex('#ffd890') : hex('#f8b870')) : ((y + ((x + y * 3) >> 4)) % 5 === 0 ? hex('#6a5a8a') : hex('#3e3c6c'))); }
  for (let y = 136; y < 180; y++) for (let x = 0; x < 320; x++) { const v = H(x >> 1, y >> 1, 4); R.pset(x, y, v < 0.18 ? hex('#3a3828') : y < 142 ? hex('#4e4a3a') : v < 0.6 ? hex('#5e5a3e') : hex('#686440')); }
  for (const [cx, cy, w] of [[40, 172, 26], [130, 166, 18], [292, 170, 22]]) for (let x = -w; x <= w; x++) { const h = ri(3 * Math.sqrt(1 - (x / w) ** 2)); for (let y = -h; y <= h; y++) R.pset(cx + x, cy + y, y < 0 ? hex('#e8a070') : hex('#8a5a6a')); }
  for (let k = 0; k < 70; k++) { const x = ri(H(k, 41) * 319), y = 140 + ri(H(k, 42) * 38), h = 3 + ri(H(k, 43) * 6); if (x > 150 && x < 292 && y < 160) continue; R.linea(x, y, x + (k % 3) - 1, y - h, hex('#3a3a22')); R.pset(x + (k % 3) - 1, y - h, hex('#8a7a4a')); }
  // la duna de la izquierda (donde mira Atom)
  for (let x = 0; x < 110; x++) { const top = ri(150 + ((x - 46) / 64) ** 2 * 14); for (let y = top; y < 180; y++) R.pset(x, y, y === top ? hex('#d8b07a') : dz(x, y, 0.4) ? hex('#a88456') : hex('#9a7a4e')); }
  // la plataforma de hormigón y el foso de las llamas
  R.poligono([[150, 142], [286, 142], [300, 158], [138, 158]], K); R.poligono([[151, 143], [285, 143], [298, 157], [139, 157]], hex('#8a8a92'));
  R.rect(140, 150, 298, 151, hex('#6a6a74')); for (let x = 154; x < 290; x += 12) R.linea(x, 143, x - 2, 157, hex('#6a6a74'));
  R.rect(190, 143, 226, 149, hex('#1a1a22')); R.rect(192, 144, 224, 145, hex('#3a2a2a'));
  // la torre de servicio: celosía roja
  for (const x of [234, 248]) { R.rect(x, 30, x + 1, 142, K); R.pset(x, 30, hex('#c84a3a')); }
  R.rect(235, 30, 235, 142, hex('#c84a3a')); R.rect(249, 30, 249, 142, hex('#c84a3a'));
  for (let y = 30; y < 140; y += 10) { R.linea(236, y, 247, y + 10, hex('#a83a2e')); R.linea(247, y, 236, y + 10, hex('#a83a2e')); R.linea(234, y, 249, y, K); }
  R.rect(230, 24, 254, 30, K); R.rect(231, 25, 253, 29, hex('#8a8a92')); R.pset(242, 22, hex('#ff3a3a')); R.linea(242, 22, 242, 24, K);
  // los focos y la verja
  for (const fx of [164, 296]) { R.rect(fx, 96, fx + 1, 158, K); R.rect(fx - 4, 92, fx + 5, 96, K); for (let i = -3; i <= 4; i += 2) R.pset(fx + i, 94, hex('#fff6c0')); }
  for (let x = 120; x < 320; x += 6) { R.linea(x, 160, x, 168, hex('#5a5a64')); } R.linea(120, 161, 319, 161, hex('#6a6a74')); R.linea(120, 165, 319, 165, hex('#6a6a74'));
  // la placa del año
  R.rect(170, 162, 171, 176, K); R.rect(206, 162, 207, 176, K); caja(164, 152, 212, 166, hex('#2a3a5a')); R.numero('2028', 188, 163, { centro: true });
};
const cohete = (x, y, t) => { // x: centro, y: base
  x = ri(x); y = ri(y);
  for (const s of [-1, 1]) R.poligono([[x + s * 7, y - 22], [x + s * 15, y - 4], [x + s * 15, y + 1], [x + s * 7, y - 6]], K), R.poligono([[x + s * 7, y - 20], [x + s * 14, y - 4], [x + s * 14, y], [x + s * 7, y - 6]], hex('#c83a3a'));
  R.rect(x - 8, y - 86, x + 8, y, K); R.rect(x - 7, y - 85, x + 7, y - 1, hex('#e8e8ee'));
  for (let yy = y - 85; yy < y; yy++) { R.pset(x - 7, yy, hex('#b8b8c8')); R.pset(x - 6, yy, hex('#d0d0dc')); R.pset(x + 6, yy, hex('#c8c8d4')); R.pset(x + 7, yy, hex('#a8a8b8')); R.pset(x - 2, yy, hex('#f8f8ff')); }
  R.rect(x - 7, y - 30, x + 7, y - 27, hex('#c83a3a')); R.rect(x - 7, y - 64, x + 7, y - 63, hex('#3a3a4a')); R.rect(x - 7, y - 12, x + 7, y - 11, hex('#8a8a9a'));
  R.poligono([[x - 8, y - 86], [x, y - 108], [x + 8, y - 86]], K); R.poligono([[x - 7, y - 86], [x, y - 106], [x + 7, y - 86]], hex('#c83a3a')); R.linea(x - 2, y - 99, x - 4, y - 88, hex('#f08070'));
  R.disco(x, y - 74, 3, K); R.disco(x, y - 74, 2, hex('#3a6ab8')); R.pset(x - 1, y - 75, hex('#bfe0ff'));
  R.rect(x - 5, y, x + 5, y + 3, K); R.rect(x - 4, y + 1, x + 4, y + 2, hex('#5a5a64'));
};
const c6 = (t) => {
  R.copiar(fijo('rampa', pintaRampa));
  const ign = tramo(t, IGN, IGN + 0.5), sube = Math.max(0, t - LIFT), dy = sube * sube * 34 + sube * 6, ry = 141 - dy;
  if (ign > 0) luz(208, 140, 110, hex('#ffb04a'), 0.3 * ign * (0.85 + 0.15 * Math.sin(t * 30)), 70);
  // los brazos de la torre se retiran
  const br = tramo(t, IGN - 0.4, LIFT - 0.1);
  for (const [yy, k] of [[60, 0], [96, 1]]) { const ang = br * 1.2, ex = ri(234 - Math.cos(ang) * 18), ey = ri(yy - Math.sin(ang) * 18 * (k ? -1 : 1) * 0.4); R.linea(234, yy, ex, ey, K); R.linea(234, yy + 1, ex, ey + 1, hex('#c84a3a')); R.linea(234, yy + 2, ex, ey + 2, K); }
  // el vapor antes del encendido
  if (t < IGN + 0.3) { vapor(204, ry - 40, t, 3, 12, hex('#f0f0f8')); vapor(214, ry - 8, t + 1, 2, 10, hex('#f0f0f8')); }
  // la llama
  if (ign > 0) { const L = 12 + ign * 14 + Math.min(40, sube * 30) + Math.sin(t * 40) * 3;
    for (let k = 0; k < 3; k++) R.poligono([[208 - 6 + k * 2, ry + 3], [208 + 6 - k * 2, ry + 3], [208 + Math.sin(t * 50 + k) * 2, ry + 3 + L * (1 - k * 0.28)]], [hex('#f0603a'), hex('#ffc04a'), hex('#fff8d0')][k]); }
  cohete(208, ry, t);
  // el humo: nubes que salen a los lados y se hinchan
  for (let k = 0; k < 16; k++) { const u = tramo(t, IGN + k * 0.04, IGN + 1.9 + k * 0.04); if (u <= 0) continue; const s = k % 2 ? 1 : -1, d = (14 + H(k, 51) * 70) * ease(u), x = 208 + s * d, y = 150 - u * (6 + H(k, 52) * 12) - (k % 4) * 2, r = 5 + u * (8 + H(k, 53) * 6);
    bola(x + 1, y + 2, r, hex('#8a7a7a')); bola(x, y, r * 0.85, hex('#c8b8b0')); bola(x - r * 0.3, y - r * 0.3, r * 0.45, hex('#ffe0c0')); }
  if (sube > 0) for (let k = 0; k < 8; k++) { const yy = ry + 30 + k * 12; if (yy > 150) continue; const r = 4 + k * 1.2 + Math.sin(t * 3 + k) * 1; bola(208 + Math.sin(k * 1.7 + t) * 2, yy, r, hex('#d8ccc4'), 0.8); bola(207, yy - 1, r * 0.5, hex('#fff0e0'), 0.8); }
  // los pájaros de la marisma salen volando al encenderse
  for (let k = 0; k < 5; k++) { const u = tramo(t, IGN + 0.1 + k * 0.08, IGN + 2.6); if (u > 0) pajaro(ri(140 - k * 14 - u * 90), ri(150 - k * 3 - u * 60), t, k, hex('#2a2a3a')); else pajaro(140 - k * 14, 154 - (k % 2) * 2, 0, k, hex('#2a2a3a')); }
  // Atom con los prismáticos en la duna
  const a = AT.atom(R, 42, 152, t, { pose: 'sostiene', dir: 1, cara: t > LIFT ? 'sorpresa' : 'normal', habla: 0 });
  const [hx, hy] = [a.mano[0], a.mano[1] - 3 - ri(tramo(t, ⟨26.6⟩, ⟨27.2⟩) * 6)]; R.rect(hx - 3, hy - 3, hx + 5, hy + 1, K); R.rect(hx - 2, hy - 2, hx, hy, hex('#3a3a4a')); R.rect(hx + 2, hy - 2, hx + 4, hy, hex('#3a3a4a')); R.pset(hx + 4, hy - 2, hex('#bfe0ff'));
  if (t > LIFT && t < LIFT + 1.2) R.icono('!', 48, 108, hex('#f0e030'), K);
};
// 7. el porche de noche: el chico en el porche; las siluetas esperan en la ventana; en «his father» se abre la puerta y
// sale el padre, y en «was a hero» al chico se le aparece el escudo en un bocadillo
const PADRE = ⟨34.85⟩, HEROE = ⟨35.51⟩;
const c7 = (t) => {
  const ab = tramo(t, PADRE - 0.6, PADRE);
  const o = { encuadre: 'jardin', camara: 'porche', luz: 'noche', ventana: true, puerta: ab };
  const g = T.casa(R, t, o);
  const sale = tramo(t, PADRE + 0.15, ⟨35.9⟩), sx = ri(lerp(154, 144, sale)), ss = ri(lerp(132, 148, sale));
  if (ab > 0.35) { const so = { dir: -1, anda: sale > 0 && sale < 1, sonrisa: t > HEROE }; if (sale < 0.25) dentro(g.hueco, () => R.actor(QE.steveCasaQE, sx, ss, t, so)); else R.actor(QE.steveCasaQE, sx, ss, t, so); }
  const ve = t > ⟨32.40⟩ && t < ⟨34.2⟩;
  R.actor(QE.hijoRogersQE, 106, 152, t, { dir: ve ? -1 : 1, sorpresa: t > HEROE && t < HEROE + 1.0, sonrisa: t > HEROE + 1.0 });
  if (ve && t > ⟨32.7⟩) R.icono('?', 108, 112 - ri(tramo(t, ⟨32.7⟩, ⟨33.0⟩) * 3), hex('#f0e030'), K);
  const b = tramo(t, HEROE - 0.15, HEROE + 0.1);
  if (b > 0) { const y0 = ri(lerp(98, 84, ease(b))); bocadillo(92, y0, 130, y0 + 30, 112, y0 + 40); escudoMini(111, y0 + 15, ri(lerp(4, 11, ease(b)))); if (t > HEROE + 0.1 && t < HEROE + 0.6) destello(120, y0 + 7, 3, hex('#fff6c0')); }
  T.casaDelante(R, t, o);
};
'''
CIE2 = r'''
// 8. la casa desde el camino (FONDO LOCAL): de noche, el soldado del brazo de metal sube por el camino y llama a la puerta
// en «knocking»; en «door» se enciende la luz del recibidor
const LLAMA = ⟨38.43⟩, PUERTA = ⟨39.11⟩;
const pintaFachada = () => {
  cieloNoche(0, 118);
  R.disco(262, 58, 10, hex('#e8e4c8')); R.disco(262, 58, 9, hex('#f8f4dc')); R.disco(259, 55, 2, hex('#e0dcc0')); R.disco(265, 61, 1, hex('#e0dcc0'));
  for (let x = 0; x < 320; x++) { const h = ri(16 + Math.sin(x * 0.07) * 6 + H(x >> 2, 7) * 6 + (x < 50 || x > 270 ? 14 : 0)); for (let y = 112 - h; y < 114; y++) R.pset(x, y, dz(x, y, 0.3) ? hex('#141a30') : hex('#0e1426')); }
  for (let y = 112; y < 180; y++) for (let x = 0; x < 320; x++) { const v = H(x >> 1, y, 2); R.pset(x, y, v < 0.12 ? hex('#16281e') : ((x >> 4) + (y >> 3)) % 2 ? hex('#1e3a28') : hex('#22402c')); }
  // el tejado a dos aguas con tejas
  R.poligono([[46, 68], [165, 20], [284, 68]], K);
  for (let y = 22; y < 68; y++) { const w = (y - 20) / 48 * 119; for (let x = ri(165 - w) + 1; x < ri(165 + w); x++) R.pset(x, y, (y % 4 === 0) ? hex('#1a1424') : ((x + (y >> 2) * 3) % 7 === 0 ? hex('#241c30') : hex('#3a2e46'))); }
  R.rect(218, 26, 232, 50, K); R.rect(219, 27, 231, 50, hex('#6a3a2e')); for (let y = 29; y < 50; y += 3) R.linea(219, y, 231, y, hex('#4a2a22')); R.rect(216, 24, 234, 27, K);
  // las paredes de tablas
  for (let y = 68; y < 134; y++) for (let x = 60; x < 271; x++) R.pset(x, y, y % 5 === 0 ? hex('#34405e') : y % 5 === 1 ? hex('#5a6a8e') : hex('#4a5a7e'));
  R.rect(58, 66, 272, 68, K); R.rect(60, 68, 62, 134, hex('#e0dccc')); R.rect(268, 68, 270, 134, hex('#e0dccc'));
  R.disco(165, 46, 7, K); R.disco(165, 46, 6, hex('#e8c070')); R.linea(159, 46, 171, 46, K); R.linea(165, 40, 165, 52, K);
  // las ventanas de abajo, encendidas, con cortinas
  for (const wx of [76, 222]) { caja(wx - 2, 80, wx + 34, 110, hex('#e0dccc')); R.rect(wx, 82, wx + 32, 108, hex('#f8d890'));
    for (let y = 82; y < 109; y++) for (let x = wx; x < wx + 33; x++) if (dz(x, y, (y - 82) / 40)) R.pset(x, y, hex('#f0c070'));
    for (const s of [0, 1]) for (let y = 82; y < 109; y++) { const w = 7 - ri((y - 82) / 9); for (let i = 0; i < w; i++) R.pset(s ? wx + 32 - i : wx + i, y, (i + y) % 3 ? hex('#b84a4a') : hex('#8a3434')); }
    R.rect(wx + 15, 82, wx + 17, 108, hex('#e0dccc')); R.rect(wx, 94, wx + 32, 95, hex('#e0dccc')); R.rect(wx - 4, 110, wx + 36, 112, K); R.rect(wx - 3, 110, wx + 35, 111, hex('#e0dccc'));
    for (let k = 0; k < 6; k++) { R.disco(wx + 2 + k * 6, 114, 3, hex('#1a3a22')); R.pset(wx + 2 + k * 6, 113, [hex('#e84a6a'), hex('#f0d040'), hex('#f0f0f0')][k % 3]); } }
  // el porche: tejadillo, postes, barandilla, suelo, celosía
  R.rect(108, 70, 222, 76, K); R.rect(110, 71, 220, 75, hex('#e0dccc')); R.rect(110, 75, 220, 75, hex('#a8a498'));
  for (const px of [114, 214]) { R.rect(px, 76, px + 3, 134, K); R.rect(px + 1, 76, px + 2, 134, hex('#e8e4d8')); }
  for (const [x0, x1] of [[118, 146], [182, 213]]) { R.rect(x0, 112, x1, 114, K); R.rect(x0, 112, x1, 112, hex('#e8e4d8')); for (let x = x0 + 2; x < x1; x += 4) R.rect(x, 114, x + 1, 133, hex('#d8d4c8')); }
  R.rect(104, 134, 226, 137, K); R.rect(105, 134, 225, 135, hex('#8a7a6a'));
  for (let y = 138; y < 150; y++) for (let x = 106; x < 225; x++) R.pset(x, y, ((x + y) % 6 === 0 || (x - y + 300) % 6 === 0) ? hex('#d8d4c8') : hex('#1a1a22'));
  // la puerta, el montante y el farol
  caja(150, 84, 178, 134, hex('#6a2a26')); R.rect(152, 86, 176, 92, hex('#3a2a2a'));
  for (const [x0, y0] of [[154, 96], [166, 96], [154, 114], [166, 114]]) { R.rect(x0, y0, x0 + 8, y0 + 14, hex('#5a2220')); R.rect(x0, y0, x0 + 8, y0, hex('#8a3a34')); }
  R.disco(173, 112, 1, hex('#e8c060'));
  R.rect(184, 92, 189, 100, K); R.rect(185, 93, 188, 99, hex('#f8e8a0'));
  // los escalones y el camino de losas
  for (let k = 0; k < 3; k++) { const y = 137 + k * 7, w = 16 + k * 3; R.rect(164 - w, y, 164 + w, y + 6, K); R.rect(164 - w + 1, y + 1, 164 + w - 1, y + 2, hex('#9a9aa2')); R.rect(164 - w + 1, y + 3, 164 + w - 1, y + 5, hex('#6a6a74')); }
  for (let y = 158; y < 180; y++) { const w = 20 + (y - 158) * 1.6; for (let x = ri(164 - w); x <= ri(164 + w); x++) { const jx = (x + ((y / 6) | 0) * 7) % 14, jy = y % 6; R.pset(x, y, jx === 0 || jy === 0 ? hex('#3a3a44') : H(x >> 2, y >> 2, 5) < 0.3 ? hex('#7a7a86') : hex('#8a8a96')); } }
  // los setos al pie del porche y la valla blanca delante
  for (let k = 0; k < 16; k++) { const x = 66 + k * 13 + (k > 6 ? 46 : 0); if (x > 266) break; R.disco(x, 140, 7, hex('#14301e')); R.disco(x - 1, 138, 5, hex('#1e4a2a')); R.pset(x - 2, 136, hex('#3a6a3a')); }
  for (const [x0, x1] of [[0, 118], [212, 320]]) { R.rect(x0, 156, x1, 158, hex('#a8a8b0')); R.rect(x0, 164, x1, 166, hex('#a8a8b0')); for (let x = x0 + 2; x < x1 - 2; x += 8) { R.rect(x, 150, x + 4, 172, K); R.rect(x + 1, 151, x + 3, 171, hex('#d8d8e0')); R.pset(x + 2, 149, K); } }
  R.rect(232, 140, 234, 172, K); caja(226, 132, 246, 142, hex('#3a5a8a')); R.rect(244, 128, 245, 134, hex('#d83a3a'));
};
const c8 = (t) => {
  R.copiar(fijo('fachada', pintaFachada));
  titilan(t, 30, 0, 100, 3);
  const encendida = tramo(t, PUERTA, PUERTA + 0.3);
  luz(186, 96, 30, hex('#ffe0a0'), 0.18 + 0.12 * encendida);
  if (encendida > 0) { R.rect(152, 86, 176, 92, mez(hex('#3a2a2a'), hex('#f8d890'), encendida)); luz(164, 120, 26, hex('#ffd890'), 0.18 * encendida, 30); }
  for (let k = 0; k < 3; k++) { const a = t * (3 + k) + k * 2; R.pset(ri(186 + Math.cos(a) * (6 + k * 2)), ri(94 + Math.sin(a * 1.3) * 4), hex('#e8e0c8')); }
  vapor(225, 22, t, 3, 16, hex('#5a6078'));
  luciernagas(t, 10, 10, 310, 120, 176, 2);
  const sube = tramo(t, C8 + 0.05, ⟨38.05⟩), y = ri(lerp(184, 134, ease(sube))), x = ri(lerp(150, 140, sube));
  const toc = [LLAMA, LLAMA + 0.28, LLAMA + 0.56].some((k) => t > k && t < k + 0.14);
  R.actor(EL.bucky, x, y, t, { dir: 1, anda: sube > 0 && sube < 1, sostiene: t > LLAMA - 0.3 && t < LLAMA + 0.9 ? [toc ? 152 : 149, 108] : false });
  for (const k of [LLAMA, LLAMA + 0.28, LLAMA + 0.56]) aros(153, 108, tramo(t, k, k + 0.4), 2, 8, hex('#f0e8c0'), 1);
  // la valla de delante tapa los pies cuando sube por el camino
  if (y > 150) for (const [x0, x1] of [[0, 118], [212, 320]]) { R.rect(x0, 164, x1, 166, hex('#a8a8b0')); }
};
// 9. la sala de reuniones de noche: los héroes llegan por los dos lados y se saludan con el padre; en «reunion» todos
// juntos, abrazos y corazones
const REU = ⟨42.73⟩, OVER = ⟨45.33⟩;
const c9 = (t) => {
  const o = { encuadre: 'reunion', tele: 0 }; T.sala(R, t, o);
  const va = (x0, x1, a, b) => ri(lerp(x0, x1, ease(tramo(t, a, b)))), an = (a, b) => t > a && t < b;
  const s = 160, abr = t > REU && t < REU + 1.4;
  R.actor(EL.shuri, va(300, 214, ⟨40.9⟩, ⟨42.6⟩), 126, t, { dir: -1, anda: an(⟨40.9⟩, ⟨42.6⟩), sonrisa: abr });
  R.actor(EL.sue, va(96, 120, ⟨40.6⟩, ⟨41.8⟩), 126, t, { dir: 1, anda: an(⟨40.6⟩, ⟨41.8⟩), sonrisa: true });
  R.actor(QE.steveCasaQE, 152, s, t, { dir: t < ⟨41.6⟩ ? 1 : -1, sostiene: abr ? [146, s - 16] : false, sonrisa: t > ⟨41.0⟩ && t < OVER, triste: t > OVER });
  R.actor(EL.thor, va(-20, 128, C9 + 0.1, ⟨42.3⟩), s, t, { dir: 1, anda: an(C9 + 0.1, ⟨42.3⟩), sostiene: abr ? [150, s - 16] : false, sonrisa: true });
  R.actor(EL.sam, va(-50, 92, C9 + 0.3, ⟨42.5⟩), s, t, { dir: 1, anda: an(C9 + 0.3, ⟨42.5⟩), brazos: abr });
  R.actor(EL.reed, va(330, 178, C9 + 0.2, ⟨42.2⟩), s, t, { dir: -1, anda: an(C9 + 0.2, ⟨42.2⟩), dedo: t > ⟨43.6⟩ && t < ⟨44.8⟩, habla: t > ⟨43.6⟩ && t < ⟨44.8⟩ && Math.sin(t * 15) > 0 });
  R.actor(EL.cosa, va(360, 206, C9 + 0.5, ⟨42.7⟩), s, t, { dir: -1, anda: an(C9 + 0.5, ⟨42.7⟩), brazos: abr });
  if (t > REU) for (let k = 0; k < 4; k++) { const u = (t - REU - k * 0.25) / 1.6; if (u > 0 && u < 1) corazon(116 + k * 30, ri(128 - u * 22), [hex('#e8405a'), hex('#f0c040'), hex('#4a8ae8'), hex('#e8405a')][k]); }
  T.salaDelante(R, t, o);
};
// 10. el desván: el chico sube con la linterna; en «nothing ever quite ends» la manta se abre y asoma el escudo; brilla en
// «the good they did» y en «unfinished» un resplandor verde tiembla en el ventanuco
const NADA = ⟨46.65⟩, TERMINA = ⟨47.67⟩, BUENO = ⟨49.07⟩, MEDIAS = ⟨51.33⟩;
const c10 = (t) => {
  const o = { encuadre: 'interior', camara: 'desvan', manta: tramo(t, NADA, TERMINA) };
  const g = T.casa(R, t, o), [ex, ey] = g.escudo || [160, 130], [vx, vy] = g.ventanuco || [160, 74];
  const ve = tramo(t, MEDIAS - 0.1, MEDIAS + 0.4), verde = ve * (0.55 + 0.45 * Math.sin(t * 13) * Math.sin(t * 7.3));
  if (ve > 0) { luz(vx, vy, 18, hex('#7aff6a'), 0.55 * verde); luz(vx, vy + 50, 60, hex('#3aff3a'), 0.08 * ve, 40); }
  const anda = tramo(t, C10 + 0.05, NADA - 0.1), x = ri(lerp(62, 122, ease(anda)));
  const [hx, hy] = [x + 19, 138], ax = lerp(ex, vx, ve), ay = lerp(ey, vy, ve);
  // el haz de la linterna (aclara lo que toca)
  const dxh = ax - hx, dyh = ay - hy, L = Math.hypot(dxh, dyh), nx = -dyh / L, ny = dxh / L;
  for (let s = 0.05; s <= 1.05; s += 0.01) { const w = 2 + s * 14, cxp = hx + dxh * s, cyp = hy + dyh * s; for (let q = -w; q <= w; q += 1) { const px = ri(cxp + nx * q), py = ri(cyp + ny * q); if (px >= 0 && px < 320 && py >= 0 && py < 180 && dz(px, py, 0.55 - s * 0.25)) R.pset(px, py, mez(R.pget(px, py), hex('#fff0c0'), 0.32)); } }
  luz(ri(ax), ri(ay), 14, hex('#fff0c0'), 0.3);
  const bueno = tramo(t, BUENO - 0.1, BUENO + 0.3) * (1 - tramo(t, BUENO + 1.4, BUENO + 2.2));
  if (bueno > 0) { luz(ex, ey - 4, 30, hex('#ffe08a'), 0.35 * bueno); destello(ex + 6, ey - 8, ri(2 + 4 * bueno), hex('#fff6c0')); }
  R.actor(QE.hijoRogersQE, x, 156, t, { dir: 1, anda: anda > 0 && anda < 1, sostiene: [hx, hy], sorpresa: (t > NADA + 0.3 && t < BUENO - 0.2) || t > MEDIAS + 0.1, sonrisa: t > BUENO - 0.2 && t < MEDIAS });
  R.rect(hx - 2, hy - 2, hx + 3, hy + 1, K); R.rect(hx - 1, hy - 1, hx + 2, hy, hex('#c8c8d0')); R.pset(hx + 3, hy - 1, hex('#fff6c0'));
  if (t > MEDIAS + 0.2 && t < MEDIAS + 1.1) R.icono('!', x + 4, 108, hex('#7aff6a'), K);
  T.casaDelante(R, t, o);
};
// 11. el jardín de noche (FONDO LOCAL): el chico en el porche; llegan Reed y la Cosa andando, el dios del trueno baja con
// su rayo en «saw», el de la llama cruza el cielo y el del ala aterriza en «show up»; en «yard» todos saludan
const VIO = ⟨54.89⟩, APA = ⟨56.01⟩, PATIO = ⟨56.83⟩;
const pintaPatio = () => {
  cieloNoche(0, 104);
  R.disco(132, 36, 11, hex('#d8d4b8')); R.disco(132, 36, 10, hex('#f4f0d8')); R.disco(129, 33, 2, hex('#dcd8c0')); R.disco(136, 39, 2, hex('#dcd8c0'));
  for (const [cx, cy, w] of [[70, 50, 30], [210, 62, 40]]) nubeM(null, cx, cy, w, [hex('#1a2048'), hex('#283060'), hex('#3a4474')]);
  for (let x = 0; x < 320; x++) { const h = ri(6 + Math.sin(x * 0.03) * 3 + H(x >> 3, 4) * 4); for (let y = 100 - h; y < 102; y++) R.pset(x, y, hex('#141a30')); }
  R.rect(196, 80, 232, 100, hex('#2a1a24')); R.poligono([[192, 82], [214, 66], [236, 82]], hex('#2a1a24')); R.rect(210, 86, 216, 92, hex('#f0c060')); R.rect(240, 70, 248, 100, hex('#22161e')); R.disco(244, 70, 4, hex('#22161e'));
  R.rect(262, 62, 263, 100, hex('#1a1220'));
  for (let y = 100; y < 180; y++) for (let x = 0; x < 320; x++) { const v = H(x >> 1, y, 6); R.pset(x, y, v < 0.1 ? hex('#16281e') : (((x + (y - 100) * 0.4) / 20) | 0) % 2 ? hex('#1e3a28') : hex('#244630')); }
  for (let x = 0; x < 320; x++) if (H(x, 77) < 0.6) R.pset(x, 100 + ri(H(x, 78) * 3), hex('#3a6a4a'));
  // la valla blanca a la luz de la luna
  R.rect(0, 106, 250, 107, hex('#8a8aa0')); R.rect(0, 111, 250, 112, hex('#8a8aa0')); for (let x = 2; x < 250; x += 7) { R.rect(x, 102, x + 3, 116, K); R.rect(x + 1, 103, x + 2, 115, hex('#c8c8d8')); }
  // el roble con el columpio
  for (let y = 40; y < 156; y++) { const w = 7 + ri(Math.max(0, (y - 130) / 6)); for (let x = 22 - w; x <= 22 + w; x++) R.pset(x, y, Math.abs(x - 22) === w ? K : H(x, y >> 1, 8) < 0.3 ? hex('#2a1e18') : hex('#3a2a22')); }
  R.poligono([[22, 54], [96, 48], [98, 52], [24, 60]], K); R.poligono([[23, 55], [95, 49], [96, 51], [24, 58]], hex('#3a2a22'));
  for (const [cx, cy, r] of [[10, 34, 22], [46, 26, 20], [78, 34, 18], [30, 50, 16], [96, 42, 12]]) { bola(cx + 2, cy + 3, r, hex('#0c1a12')); bola(cx, cy, r * 0.9, hex('#14281c')); bola(cx - 3, cy - 4, r * 0.5, hex('#1e3a26'), 0.7); }
  // el porche a la derecha: suelo, poste, escalones
  R.rect(270, 132, 319, 180, hex('#3a3440')); R.rect(268, 130, 319, 133, K); R.rect(270, 131, 319, 131, hex('#8a7a6a'));
  for (let y = 134; y < 180; y += 4) R.linea(270, y, 319, y, hex('#2a2430'));
  R.rect(282, 54, 286, 130, K); R.rect(283, 54, 285, 130, hex('#d8d4c8')); R.rect(282, 50, 319, 54, K); R.rect(283, 51, 319, 53, hex('#c8c4b8'));
  for (let x = 290; x < 320; x += 5) R.rect(x, 112, x + 1, 129, hex('#c8c4b8')); R.rect(286, 110, 319, 112, hex('#d8d4c8'));
  for (let k = 0; k < 4; k++) { const y = 132 + k * 7; R.rect(254 - k * 3, y, 270, y + 6, K); R.rect(255 - k * 3, y + 1, 269, y + 2, hex('#8a8a96')); R.rect(255 - k * 3, y + 3, 269, y + 5, hex('#5a5a66')); }
  luz(300, 100, 40, hex('#ffd890'), 0.22, 50);
};
const c11 = (t) => {
  R.copiar(fijo('patio', pintaPatio));
  titilan(t, 30, 0, 96, 5);
  const ang = t * 1.4; for (let k = 0; k < 4; k++) { const a = ang + k * Math.PI / 2; R.linea(262, 62, ri(262 + Math.cos(a) * 12), ri(62 + Math.sin(a) * 12), hex('#1a1220')); }
  const cs = Math.sin(t * 1.1) * 3; R.linea(76, 51, ri(70 + cs), 128, hex('#8a7a5a')); R.linea(92, 50, ri(86 + cs), 128, hex('#8a7a5a')); R.rect(ri(66 + cs), 128, ri(90 + cs), 130, K); R.rect(ri(67 + cs), 128, ri(89 + cs), 129, hex('#9a6a3a'));
  luciernagas(t, 14, 30, 260, 110, 170, 4);
  const an = (a, b) => t > a && t < b, todos = t > PATIO;
  // Reed y la Cosa llegan andando por la izquierda
  R.actor(EL.cosa, ri(lerp(-40, 64, ease(tramo(t, C11, ⟨55.8⟩)))), 162, t, { dir: 1, anda: an(C11, ⟨55.8⟩), brazos: todos });
  R.actor(EL.reed, ri(lerp(-20, 96, ease(tramo(t, C11 + 0.3, ⟨55.6⟩)))), 158, t, { dir: 1, anda: an(C11 + 0.3, ⟨55.6⟩), dedo: todos });
  // el del trueno baja con el rayo
  const th = tramo(t, VIO - 0.35, VIO), ty = ri(lerp(-30, 160, th * th));
  if (t > VIO - 0.05 && t < VIO + 0.3) { let px = 150, py = 0; for (let y = 8; y <= 150; y += 8) { const nx = 146 + ri(H(y, ri(t * 20)) * 10); R.linea(px, py, nx, y, BLANCO); R.linea(px + 1, py, nx + 1, y, hex('#9ad8ff')); px = nx; py = y; } luz(150, 150, 60, hex('#bfe8ff'), 0.4 * (1 - tramo(t, VIO, VIO + 0.3))); }
  if (th > 0) R.actor(EL.thor, 142, ty, t, { dir: 1, brazos: todos || th < 1, sonrisa: true });
  aros(150, 161, tramo(t, VIO, VIO + 0.6), 6, 26, hex('#bfe8ff'), 2, 0.3);
  // el de la llama cruza y aterriza
  const jf = tramo(t, ⟨55.0⟩, ⟨55.9⟩), jx = lerp(330, 206, ease(jf)), jy = ri(lerp(40, 164, ease(jf)) - Math.sin(jf * Math.PI) * 30), arde = 1 - tramo(t, ⟨56.0⟩, ⟨56.8⟩);
  if (jf > 0) { if (arde > 0) for (let k = 0; k < 10; k++) { const u = ((t * 3 + k / 10) % 1), px = jx + 8 + u * 22 * (jf < 1 ? 1 : 0.2), py = jy - 14 - u * (jf < 1 ? -6 : 10); if (dz(k, ri(t * 9), arde * (1 - u))) bola(px, py, 3 - u * 2, k % 2 ? hex('#ffb03a') : hex('#ff6a2a')); }
    if (arde > 0) luz(jx + 8, jy - 14, 18, hex('#ffa040'), 0.3 * arde); R.actor(EL.johnny, ri(jx), jy, t, { dir: -1, brazos: todos, sonrisa: true }); }
  // el del ala planea desde la izquierda arriba
  const sf = tramo(t, ⟨55.3⟩, APA), sxp = lerp(-10, 118, ease(sf)), syp = ri(lerp(30, 166, ease(sf)));
  if (sf > 0) { const ab = sf < 1 ? 1 : 1 - tramo(t, APA, APA + 0.4);
    if (ab > 0) for (const sd of [-1, 1]) { const bx = sxp + 7, by = syp - 18; R.poligono([[bx, by], [bx + sd * 16 * ab, by - 6 * ab], [bx + sd * 20 * ab, by - 2], [bx + sd * 6, by + 4]], K); R.poligono([[bx, by + 1], [bx + sd * 15 * ab, by - 5 * ab], [bx + sd * 18 * ab, by - 2], [bx + sd * 6, by + 3]], hex('#b8b8c8')); }
    R.actor(EL.sam, ri(sxp), syp, t, { dir: 1, brazos: todos, sonrisa: true }); }
  // el chico en el porche
  R.actor(QE.hijoRogersQE, 290, 132, t, { dir: -1, sorpresa: t > VIO && t < PATIO, sonrisa: todos, brazos: t > PATIO + 0.3 });
};
// 12. el recibidor (FONDO LOCAL): el chico abre la puerta; fuera, el del trueno con un corazón en «meet»; cierra, vuelve a
// abrir y es Doom: portazo en «shut the door on» y cerrojo; la luz verde se cuela por debajo
const QUIERE = ⟨59.03⟩, PORTAZO = ⟨61.25⟩;
const DX0 = 136, DX1 = 182, DY0 = 46, DY1 = 150;
const pintaRecibidor = () => {
  for (let y = 0; y < 150; y++) for (let x = 0; x < 320; x++) { const sx = x % 16; let c = sx < 2 ? hex('#7a5a4a') : (((y + (sx > 8 ? 6 : 0)) % 12) < 2 && (sx === 5 || sx === 11)) ? hex('#a87a5a') : hex('#8a6a52'); if (y > 104) c = (x % 22 === 0 || y === 105) ? hex('#3a2418') : y % 9 === 0 ? hex('#4a2e1e') : hex('#5a3a26'); if (H(x, y, 9) < 0.04) c = mez(c, K, 0.2); R.pset(x, y, c); }
  R.rect(0, 102, 319, 105, K); R.rect(0, 102, 319, 103, hex('#8a5a36')); R.rect(0, 10, 319, 12, hex('#5a3a26')); R.rect(0, 0, 319, 9, hex('#e8dcc4')); R.rect(0, 9, 319, 9, hex('#c8bca4'));
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, ((x + ((y - 150) >> 2) * 9) % 26 === 0 || (y - 150) % 7 === 0) ? hex('#3a2416') : H(x >> 3, y >> 2, 3) < 0.3 ? hex('#7a4e2e') : hex('#8a5a34'));
  R.rect(0, 148, 319, 150, K); R.rect(0, 147, 319, 147, hex('#d8ccb4'));
  // la alfombra hasta la puerta
  R.poligono([[128, 150], [190, 150], [214, 180], [104, 180]], K); R.poligono([[130, 151], [188, 151], [211, 179], [107, 179]], hex('#8a2a2a'));
  for (let y = 153; y < 179; y += 4) { const w = 28 + (y - 150) * 0.8; for (let x = ri(159 - w + 6); x < ri(159 + w - 6); x += 3) R.pset(x, y, hex('#d8a84a')); }
  // el marco de la puerta
  R.rect(DX0 - 6, DY0 - 6, DX1 + 6, DY1, K); R.rect(DX0 - 5, DY0 - 5, DX1 + 5, DY1, hex('#e8e0cc')); R.rect(DX0 - 1, DY0 - 1, DX1 + 1, DY1, K);
  // el perchero con abrigos y sombrero, a la izquierda
  R.rect(56, 40, 58, 148, K); R.rect(57, 40, 57, 148, hex('#8a5a34')); R.rect(48, 146, 66, 148, K);
  for (const [dx, c] of [[-6, '#4a5a3a'], [5, '#8a3a2a']]) R.poligono([[57 + dx, 46], [57 + dx * 2 + (dx < 0 ? -6 : 6), 54], [57 + dx * 2 + (dx < 0 ? -8 : 8), 96], [57 + dx * 0.5, 96]], hex(c));
  R.disco(57, 38, 6, hex('#5a3a2a')); R.rect(49, 40, 65, 41, hex('#3a2418'));
  R.rect(40, 130, 50, 147, K); R.rect(41, 131, 49, 146, hex('#6a6a74')); R.linea(43, 120, 44, 131, hex('#2a2a3a')); R.linea(47, 118, 46, 131, hex('#2a2a3a'));
  // la mesita con la lámpara, el teléfono y las llaves, a la derecha
  R.rect(218, 112, 262, 116, K); R.rect(219, 113, 261, 114, hex('#8a5a34')); for (const lx of [222, 256]) R.rect(lx, 116, lx + 2, 148, K);
  R.rect(228, 88, 232, 112, K); R.poligono([[220, 88], [240, 88], [236, 72], [224, 72]], K); R.poligono([[221, 87], [239, 87], [235, 73], [225, 73]], hex('#f0d890'));
  caja(244, 104, 256, 112, hex('#2a2a34')); R.rect(246, 102, 254, 104, K); R.pset(251, 110, hex('#d8d8e0'));
  // los cuadros del pasillo y la barandilla de la escalera
  for (const [x0, y0] of [[84, 34], [200, 30]]) { caja(x0, y0, x0 + 22, y0 + 28, hex('#d8c098'), hex('#4a2e1e')); R.rect(x0 + 3, y0 + 3, x0 + 19, y0 + 25, hex('#b89a70')); R.disco(x0 + 11, y0 + 12, 4, hex('#7a5a3a')); R.rect(x0 + 6, y0 + 17, x0 + 16, y0 + 25, hex('#7a5a3a')); }
  R.linea(276, 150, 319, 70, K); R.linea(276, 148, 319, 68, hex('#8a5a34')); R.linea(276, 146, 319, 66, K);
  for (let k = 0; k < 6; k++) { const x = 280 + k * 7, y = 146 - (x - 276) * 1.86; R.rect(x, y, x + 1, y + 26, hex('#e8e0cc')); }
  R.rect(274, 120, 278, 150, K); R.rect(275, 121, 277, 150, hex('#6a3a22')); R.disco(276, 118, 3, hex('#8a5a34'));
};
const pintaFuera = () => {
  cieloNoche(DY0, DY1, ['#0c1030', '#141a44', '#1e2858', '#2a386a']);
  for (let y = 122; y < 151; y++) for (let x = DX0; x <= DX1; x++) R.pset(x, y, y % 5 === 0 ? hex('#2a2430') : hex('#4a4250'));
  R.rect(DX0, 106, DX1, 108, hex('#c8c4b8')); for (let x = DX0 + 2; x < DX1; x += 5) R.rect(x, 108, x + 1, 122, hex('#a8a498'));
  for (let x = DX0; x <= DX1; x++) { const h = ri(4 + H(x >> 2, 9) * 6); for (let y = 104 - h; y < 105; y++) R.pset(x, y, hex('#141a30')); }
};
const c12 = (t) => {
  R.copiar(fijo('recibidor', pintaRecibidor));
  luz(230, 80, 40, hex('#ffe0a0'), 0.22, 30);
  const abre1 = tramo(t, ⟨58.25⟩, ⟨58.75⟩), cierra1 = tramo(t, ⟨59.85⟩, ⟨60.2⟩), abre2 = tramo(t, ⟨60.45⟩, ⟨60.8⟩), cierra2 = tramo(t, PORTAZO - 0.12, PORTAZO);
  const f = t < ⟨60.3⟩ ? ease(abre1) * (1 - ease(cierra1)) : ease(abre2) * (1 - cierra2);
  const quien = t < ⟨60.3⟩ ? 'thor' : 'doom', ab = Math.max(0, DX1 - DX0) * (1 - 0.72 * f), fx = ri(DX0 + ab);
  if (f > 0.02) dentro([fx, DY0, DX1, DY1 - 1], () => { pegaRect(fijo('fuera', pintaFuera), fx, DY0, DX1, DY1 - 1); titilan(t, 12, DY0, 100, 7);
    if (quien === 'thor') { luz(170, 96, 24, hex('#ffe0a0'), 0.2); R.actor(EL.thor, 150, 150, t, { dir: -1, sonrisa: true, dedo: t > QUIERE - 0.2 && t < QUIERE + 0.6 }); }
    else { luz(158, 110, 36, hex('#4aff4a'), 0.35 * (0.8 + 0.2 * Math.sin(t * 9))); R.actor(EL.doom, 150, 150, t, { dir: -1 }); } });
  // la hoja de la puerta (gira hacia dentro, a la izquierda)
  R.rect(DX0, DY0, fx, DY1 - 1, K); if (fx - DX0 > 3) { R.rect(DX0 + 1, DY0 + 1, fx - 1, DY1 - 2, hex('#6a2a26')); const w = fx - DX0;
    for (const [a, b, c, d] of [[0.15, 0.08, 0.45, 0.45], [0.55, 0.08, 0.85, 0.45], [0.15, 0.52, 0.45, 0.92], [0.55, 0.52, 0.85, 0.92]]) { R.rect(ri(DX0 + w * a), ri(DY0 + 104 * b), ri(DX0 + w * c), ri(DY0 + 104 * d), hex('#5a2220')); R.linea(ri(DX0 + w * a), ri(DY0 + 104 * b), ri(DX0 + w * c), ri(DY0 + 104 * b), hex('#8a3a34')); }
    R.disco(fx - 4, 100, 2, K); R.disco(fx - 4, 100, 1, hex('#e8c060')); }
  const cerrojo = tramo(t, ⟨61.80⟩, ⟨62.0⟩); R.rect(DX1 - 12 + ri(cerrojo * 8), 84, DX1 - 2 + ri(cerrojo * 8), 87, K); R.rect(DX1 - 11 + ri(cerrojo * 8), 85, DX1 - 3 + ri(cerrojo * 8), 86, hex('#c8c8d0'));
  if (t > PORTAZO) { const v = 0.6 + 0.4 * Math.sin(t * 11) * Math.sin(t * 4.3); for (let x = DX0; x <= DX1; x++) { R.pset(x, DY1 - 1, mez(hex('#2a6a2a'), hex('#9aff8a'), v)); R.pset(x, DY1, mez(R.pget(x, DY1), hex('#7aff6a'), 0.5 * v)); } luz(159, 152, 30, hex('#5aff4a'), 0.12 * v, 6); }
  // el chico: va a la puerta, abre, cierra; después del portazo se apoya de espaldas
  const llega = tramo(t, C12 + 0.05, ⟨58.2⟩), kx = fx - 4, bx = t > PORTAZO ? 156 : ri(Math.min(lerp(70, kx - 30, ease(llega)), kx - 30));
  const sost = t < PORTAZO && llega >= 1 ? [kx, 100] : false;
  R.actor(QE.hijoRogersQE, bx, 166, t, { dir: t > PORTAZO + 0.2 ? -1 : 1, anda: llega > 0 && llega < 1, sostiene: sost, sonrisa: t > QUIERE - 0.2 && t < ⟨60.4⟩, sorpresa: t > ⟨60.7⟩ });
  if (t > QUIERE && t < QUIERE + 1.0) { const u = (t - QUIERE) / 1.0; corazon(ri(lerp(fx + 10, 166, 0.5)), ri(104 - u * 18)); }
  if (t > PORTAZO && t < PORTAZO + 0.4) { for (let k = 0; k < 6; k++) { const a = k * 1.05; R.linea(ri(159 + Math.cos(a) * 30), ri(98 + Math.sin(a) * 50), ri(159 + Math.cos(a) * 38), ri(98 + Math.sin(a) * 60), hex('#f0e8c0')); } }
  if (t > PORTAZO + 0.3) { R.icono('!', 164, 120 - ri(tramo(t, PORTAZO + 0.3, PORTAZO + 0.5) * 3), hex('#f0e030'), K); if (t > ⟨62.1⟩) { R.pset(176, 136, hex('#9ad8ff')); R.pset(176, 137, hex('#9ad8ff')); R.pset(175, 138, hex('#9ad8ff')); } }
};
// 13. el columpio de noche (FONDO LOCAL): Atom, al doble, con la libreta llena; en «tell me in the comments» señala abajo
// y suben bocadillos con dibujos (un corazón, el escudo, el martillo, la estrella...); en «the villain» sale la máscara y
// Atom tiembla
const COM = ⟨63.15⟩, VILLANO = ⟨66.45⟩;
const pintaColumpio = () => {
  cieloNoche(0, 120, ['#0a0e2a', '#121842', '#1c2656', '#283666', '#36466e']);
  R.disco(236, 66, 17, hex('#d8d4b8')); R.disco(236, 66, 16, hex('#f6f2dc')); for (const [dx, dy, r] of [[-5, -4, 3], [6, 3, 4], [-2, 8, 2], [8, -7, 2]]) R.disco(236 + dx, 66 + dy, r, hex('#e0dcc2'));
  for (let x = 0; x < 320; x++) { const h = ri(10 + Math.sin(x * 0.04) * 4 + H(x >> 3, 5) * 5); for (let y = 118 - h; y < 120; y++) R.pset(x, y, hex('#121830')); }
  R.rect(276, 100, 312, 118, hex('#1a1424')); R.poligono([[272, 102], [294, 86], [316, 102]], hex('#1a1424')); R.rect(282, 106, 288, 112, hex('#f0c060')); R.rect(298, 106, 304, 112, hex('#f0c060'));
  for (let y = 118; y < 180; y++) for (let x = 0; x < 320; x++) { const v = H(x >> 1, y, 7); R.pset(x, y, v < 0.1 ? hex('#14261c') : y < 130 ? hex('#1a3424') : (((x + (y - 118) * 0.6) / 24) | 0) % 2 ? hex('#1e3a28') : hex('#22422c')); }
  for (let k = 0; k < 90; k++) { const x = ri(H(k, 61) * 319), y = 126 + ri(H(k, 62) * 52), h = 2 + ri(H(k, 63) * 4); R.linea(x, y, x + (k % 3) - 1, y - h, hex('#3a6a4a')); if (k % 9 === 0) { R.pset(x, y - h - 1, [hex('#f0f0f8'), hex('#f0d040'), hex('#c8a0e8')][k % 3]); } }
  // el tronco del roble y la rama
  for (let y = 0; y < 180; y++) { const w = 20 + ri(Math.max(0, (y - 140) / 3)) + ri(Math.sin(y * 0.08) * 2); for (let x = 0; x <= w; x++) { const v = H(x >> 1, y >> 2, 4); R.pset(x, y, x === w ? K : v < 0.25 ? hex('#22180f') : (x + (y >> 3)) % 5 === 0 ? hex('#2a1e14') : hex('#3e2c1e')); } }
  for (let x = 18; x < 214; x++) { const yc = 26 + ri(Math.sin(x * 0.03) * 3) + ri((x - 18) * 0.02), w = ri(6 - (x - 18) / 60); for (let y = yc - w; y <= yc + w; y++) R.pset(x, y, y === yc - w || y === yc + w ? K : y < yc - w / 2 ? hex('#5a4630') : hex('#3e2c1e')); }
  for (const [cx, cy, r] of [[70, 34, 10], [130, 36, 12], [190, 32, 9], [104, 40, 7], [160, 42, 8]]) { bola(cx + 1, cy + 3, r, hex('#0c1a12')); bola(cx, cy + 1, r * 0.85, hex('#14281c')); bola(cx - 2, cy - 1, r * 0.45, hex('#1e3a26'), 0.7); }
};
const BOCAS = [[40, 0, 'corazon'], [96, 0.35, 'escudo'], [148, 0.7, 'estrella'], [70, 1.05, 'puno'], [126, 1.4, 'pregunta']];
const c13 = (t) => {
  R.copiar(fijo('columpio', pintaColumpio));
  titilan(t, 26, 0, 110, 9); luciernagas(t, 12, 40, 300, 124, 172, 6);
  const cs = Math.sin(t * 1.3) * 4; for (const rx of [118, 168]) R.linea(rx, 32, ri(rx + cs), 132, hex('#a8946a')); R.rect(ri(112 + cs), 132, ri(174 + cs), 135, K); R.rect(ri(113 + cs), 132, ri(173 + cs), 133, hex('#b07a46')); R.rect(ri(113 + cs), 134, ri(173 + cs), 134, hex('#7a4a26'));
  // los bocadillos de los comentarios suben desde abajo
  for (const [bx, d, k] of BOCAS) { const u = tramo(t, COM + 0.5 + d, COM + 3.3 + d); if (u <= 0 || u >= 1) continue; const y = ri(lerp(196, 58, u)), x = bx + ri(Math.sin(t * 2 + bx) * 3);
    bocadillo(x - 13, y - 10, x + 13, y + 10, x - 4, y + 16);
    if (k === 'corazon') corazon(x, y); else if (k === 'escudo') escudoMini(x, y, 6); else if (k === 'estrella') estrella(x - 4, y - 4); else if (k === 'puno') puno(x - 4, y - 4); else R.icono('?', x - 3, y - 4, hex('#3a5ac8'), K); }
  const vm = tramo(t, VILLANO - 0.15, VILLANO + 0.15);
  if (vm > 0) { const y = ri(lerp(150, 92, ease(Math.min(1, (t - VILLANO + 0.15) / 0.6)))); bocadillo(160, y - 15, 196, y + 15, 172, y + 22); T.e_mascara(R, 178, y, 3, { capucha: true, ojos: 0.8 }); }
  // la flecha hacia abajo
  const fl = tramo(t, COM - 0.1, COM + 0.2) * (1 - tramo(t, ⟨66.2⟩, ⟨66.5⟩));
  if (fl > 0) { const y = 150 + ri(Math.sin(t * 8) * 3); R.poligono([[150, y - 10], [170, y - 10], [170, y + 2], [178, y + 2], [160, y + 16], [142, y + 2], [150, y + 2]], K); R.poligono([[151, y - 9], [169, y - 9], [169, y + 3], [175, y + 3], [160, y + 14], [145, y + 3], [151, y + 3]], hex('#f0d040')); R.linea(152, y - 8, 152, y + 2, hex('#fff6a0')); }
  const tiembla = t > VILLANO && t < VILLANO + 1.0 ? (Math.floor(t * 30) % 2 ? 1 : -1) : 0;
  const a = AT.atom(R, 232 + tiembla, 172, t, { s: 2, pose: t > COM - 0.1 && t < ⟨66.2⟩ ? 'senala' : 'sostiene', dir: -1, cara: t > VILLANO ? 'sorpresa' : 'sonrisa', habla: voz(t) });
  if (!(t > COM - 0.1 && t < ⟨66.2⟩)) libreta(a.mano[0], a.mano[1], 6, 2);
};
// 14. la ventana del salón de noche (FONDO LOCAL): Atom a cámara; en «the channel» se enciende la tele (el castillo de
// Doom en la tormenta); en «Victor von Doom» la máscara se refleja un instante en el cristal; Atom se vuelve, no hay nada,
// se encoge de hombros y se despide en «beginning»
const CANAL = ⟨68.07⟩, VVD = ⟨69.41⟩, VVD2 = ⟨70.11⟩, PRINC = ⟨71.99⟩;
const WX0 = 62, WX1 = 194, WY0 = 26, WY1 = 126, WMX = 128, WMY = 74;
const pintaSalon = () => {
  for (let y = 0; y < 160; y++) for (let x = 0; x < 320; x++) { const sx = x % 12; let c = sx < 6 ? hex('#4a3a5a') : hex('#544264'); if (sx === 3 && (y % 14) < 3) c = hex('#6a5a7a'); if (H(x, y, 3) < 0.03) c = mez(c, K, 0.2); R.pset(x, y, c); }
  R.rect(0, 16, 319, 18, hex('#3a2a22')); R.rect(0, 16, 319, 16, hex('#6a4a36'));
  R.rect(0, 156, 319, 162, K); R.rect(0, 157, 319, 160, hex('#5a3a26')); R.rect(0, 157, 319, 157, hex('#8a5a36'));
  for (let y = 162; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, ((x + ((y - 162) >> 2) * 13) % 30 === 0 || (y - 162) % 6 === 0) ? hex('#2a1a12') : H(x >> 3, y >> 1, 2) < 0.3 ? hex('#6a4224') : hex('#7a4e2a'));
  R.poligono([[40, 170], [230, 170], [244, 180], [26, 180]], hex('#5a2a3a')); for (let x = 44; x < 228; x += 4) R.pset(x, 172, hex('#d8a84a'));
  // la ventana: marco, travesaños, alféizar; el exterior se pinta aparte
  R.rect(WX0 - 6, WY0 - 6, WX1 + 6, WY1 + 4, K); R.rect(WX0 - 5, WY0 - 5, WX1 + 5, WY1 + 3, hex('#e8e0cc')); R.rect(WX0 - 5, WY0 - 5, WX1 + 5, WY0 - 5, BLANCO);
  R.rect(WX0 - 10, WY1 + 4, WX1 + 10, WY1 + 9, K); R.rect(WX0 - 9, WY1 + 5, WX1 + 9, WY1 + 7, hex('#d8d0bc')); R.rect(WX0 - 9, WY1 + 5, WX1 + 9, WY1 + 5, BLANCO);
  // las cortinas
  for (const [x0, s] of [[WX0 - 22, 1], [WX1 + 8, -1]]) for (let y = WY0 - 10; y < 150; y++) { const tie = y > 96 && y < 102, w = tie ? 8 : 14 - ri(Math.max(0, 12 - Math.abs(y - 99)) * 0.5); for (let i = 0; i < w; i++) { const x = s > 0 ? x0 + i : x0 + 14 - i; R.pset(x, y, tie ? hex('#d8a84a') : (i + (y >> 3)) % 4 === 0 ? hex('#6a2a3a') : hex('#8a3a4a')); } }
  R.rect(WX0 - 26, WY0 - 12, WX1 + 26, WY0 - 10, K); R.rect(WX0 - 25, WY0 - 12, WX1 + 25, WY0 - 11, hex('#c8a04a'));
  // la mesita con la tele vieja, a la derecha
  R.rect(232, 124, 290, 128, K); R.rect(233, 125, 289, 126, hex('#8a5a34')); for (const lx of [236, 284]) R.rect(lx, 128, lx + 2, 158, K);
  caja(238, 86, 284, 124, hex('#6a4a2e')); R.rect(242, 90, 274, 118, K); for (let k = 0; k < 2; k++) R.disco(279, 98 + k * 9, 2, hex('#c8c0a8'));
  R.linea(256, 86, 248, 66, K); R.linea(266, 86, 276, 68, K); R.disco(248, 66, 1, hex('#c8c8d0')); R.disco(276, 68, 1, hex('#c8c8d0'));
  // la lámpara de pie a la izquierda
  R.rect(22, 60, 23, 156, K); R.rect(14, 154, 31, 156, K); R.poligono([[12, 60], [34, 60], [30, 42], [16, 42]], K); R.poligono([[13, 59], [33, 59], [29, 43], [17, 43]], hex('#f0d890'));
  // en el alféizar, la maceta y el cohete de juguete
  R.rect(WX0 + 4, WY1 - 2, WX0 + 16, WY1 + 4, K); R.rect(WX0 + 5, WY1 - 1, WX0 + 15, WY1 + 4, hex('#b85a3a')); for (let k = 0; k < 5; k++) R.linea(WX0 + 10, WY1 - 2, WX0 + 4 + k * 3, WY1 - 12 + (k % 2) * 3, hex('#3a8a4a'));
  R.rect(WX1 - 14, WY1 - 14, WX1 - 10, WY1 + 4, K); R.rect(WX1 - 13, WY1 - 13, WX1 - 11, WY1 + 4, BLANCO); R.pset(WX1 - 12, WY1 - 15, hex('#c83a3a')); R.pset(WX1 - 15, WY1 + 3, hex('#c83a3a')); R.pset(WX1 - 9, WY1 + 3, hex('#c83a3a'));
};
const pintaNocheVentana = () => {
  cieloNoche(WY0, WY1, ['#0a0e2a', '#141a44', '#1e2858', '#2a386a']);
  R.disco(112, 38, 5, hex('#f6f2dc')); R.disco(111, 37, 1, hex('#e0dcc2'));
  for (let x = WX0; x <= WX1; x++) { const h = ri(8 + Math.sin(x * 0.05) * 3 + H(x >> 3, 6) * 4); for (let y = 108 - h; y < 109; y++) R.pset(x, y, hex('#121830')); }
  for (let y = 108; y <= WY1; y++) for (let x = WX0; x <= WX1; x++) R.pset(x, y, ((x >> 3) + (y >> 2)) % 2 ? hex('#1a3424') : hex('#1e3a28'));
  for (let y = 60; y < 120; y++) { const w = 3 + ri(Math.max(0, (y - 110) / 3)); for (let x = 82 - w; x <= 82 + w; x++) R.pset(x, y, hex('#22180f')); }
  for (const [cx, cy, r] of [[78, 56, 16], [96, 50, 12], [66, 64, 10]]) { bola(cx, cy, r, hex('#0c1a12')); bola(cx - 2, cy - 2, r * 0.5, hex('#14281c'), 0.6); }
  R.linea(92, 60, 92, 98, hex('#4a3e2e')); R.linea(104, 58, 104, 98, hex('#4a3e2e')); R.rect(90, 98, 106, 99, hex('#5a3e26'));
};
const c14 = (t) => {
  const reflejo = buf('reflejo');
  R.copiar(fijo('salon', pintaSalon));
  luz(23, 64, 40, hex('#ffe0a0'), 0.2, 50);
  dentro([WX0, WY0, WX1, WY1], () => { pegaRect(fijo('nocheVentana', pintaNocheVentana), WX0, WY0, WX1, WY1); titilan(t, 14, WY0, 100, 11); luciernagas(t, 6, WX0 + 4, WX1 - 4, 102, 122, 8);
    // el reflejo de la máscara, un instante, en el cristal de arriba a la derecha
    const rf = tramo(t, VVD - 0.05, VVD + 0.12) * (1 - tramo(t, VVD2 - 0.15, VVD2 + 0.05));
    if (rf > 0) { reflejo.fill(0); const prev = R.usar(reflejo); T.e_mascara(R, 162, 52, 5, { capucha: true, ojos: 1 }); R.usar(prev);
      for (let y = WY0; y < WMY - 1; y++) for (let x = WMX + 2; x <= WX1; x++) { const v = reflejo[y * 320 + x]; if (v && dz(x, y, rf)) R.pset(x, y, mez(R.pget(x, y), mez(v, hex('#7aff6a'), 0.25), 0.78)); } } });
  // los travesaños y el brillo del cristal (por encima del exterior)
  R.rect(WMX - 2, WY0, WMX + 2, WY1, K); R.rect(WMX - 1, WY0, WMX + 1, WY1, hex('#e8e0cc')); R.rect(WX0, WMY - 2, WX1, WMY + 2, K); R.rect(WX0, WMY - 1, WX1, WMY + 1, hex('#e8e0cc'));
  for (const [x0, y0] of [[WX0 + 6, WY0 + 4], [WMX + 6, WY0 + 4], [WX0 + 6, WMY + 6], [WMX + 6, WMY + 6]]) for (let i = 0; i < 9; i++) { R.pset(x0 + i, y0 + 8 - i, mez(R.pget(x0 + i, y0 + 8 - i), BLANCO, 0.25)); R.pset(x0 + i + 3, y0 + 8 - i, mez(R.pget(x0 + i + 3, y0 + 8 - i), BLANCO, 0.15)); }
  // la tele: se enciende en «the channel» con el castillo en la tormenta
  const on = tramo(t, CANAL - 0.05, CANAL + 0.25);
  if (on <= 0) { R.rect(243, 91, 273, 117, hex('#1e2a24')); R.linea(246, 94, 252, 94, hex('#3a4a40')); }
  else { const TV = [243, 91, 273, 117]; dentro(TV, () => { for (let y = 91; y <= 117; y++) for (let x = 243; x <= 273; x++) R.pset(x, y, y < 108 ? (dz(x, y, (y - 91) / 20) ? hex('#2a5a32') : hex('#14301e')) : hex('#0a160e'));
      R.poligono([[248, 108], [252, 96], [256, 108]], K); R.rect(254, 100, 266, 108, K); R.rect(256, 96, 259, 100, K); R.rect(262, 94, 265, 100, K); R.pset(258, 103, hex('#7aff6a')); R.pset(263, 102, hex('#7aff6a'));
      if (Math.sin(t * 3.1) > 0.92) R.linea(250, 92, 254, 99, hex('#c8ffc0'));
      for (let y = 91; y <= 117; y += 2) for (let x = 243; x <= 273; x++) R.pset(x, y, mez(R.pget(x, y), K, 0.25)); });
    if (on < 1) R.rect(243, 103, 273, 104, BLANCO); luz(258, 104, 30, hex('#5aff6a'), 0.12 * on, 24); }
  // Atom a cámara; se vuelve a mirar el cristal, no hay nada, se encoge y se despide
  const mira = t > ⟨70.35⟩ && t < ⟨71.15⟩, enco = t > ⟨71.15⟩ && t < PRINC - 0.1, adios = t > PRINC - 0.1;
  const a = AT.atom(R, 128, 176, t, { s: 2, pose: adios ? 'saluda' : enco ? 'brazos' : t > CANAL && t < CANAL + 1.0 ? 'senala' : 'quieto', dir: mira ? -1 : 1, cara: adios ? 'guino' : mira ? 'sorpresa' : 'sonrisa', habla: mira ? 0 : voz(t) });
  if (mira && t > ⟨70.6⟩) R.icono('?', 150, 92 - ri(tramo(t, ⟨70.6⟩, ⟨70.85⟩) * 3), hex('#f0e030'), K);
};
const efectos = [[R18, 'lapiz'], [R17, 'lapiz'], [ES, 'bip'], [MX, 'bip'], [LA, 'brillo'], [UK, 'bip'], [M151 - 0.3, 'papel'], [DOS, 'tic'],
  [⟨16.4⟩, 'pasos'], [SIG, 'whoosh'], [SW, 'zumbido'], [R17b, 'lapiz'], [N27 - 0.05, 'papel'], [IGN, 'motor'], [LIFT, 'jet'],
  [PADRE - 0.6, 'puerta'], [HEROE, 'brillo'], [⟨36.6⟩, 'pasos'], [LLAMA, 'toc'], [PUERTA + 0.05, 'interruptor'], [⟨40.6⟩, 'pasos'], [REU, 'palmada'],
  [NADA, 'whoosh'], [BUENO, 'brillo'], [MEDIAS, 'zumbido'], [VIO - 0.05, 'trueno'], [⟨55.4⟩, 'rafaga'], [APA, 'whoosh'],
  [⟨58.25⟩, 'puerta'], [QUIERE, 'pop'], [PORTAZO, 'puerta'], [⟨61.8⟩, 'cerrojo'], [COM + 0.6, 'pop'], [⟨64.6⟩, 'pop'], [VILLANO, 'boing'],
  [CANAL, 'interruptor'], [VVD, 'zumbido'], [PRINC, 'palmada']];
T.rodar(E, R, [[0, c1], [C2, c2], [C3, c3], [C4, c4], [C5, c5], [C6, c6], [C7, c7], [C8, c8], [C9, c9], [C10, c10], [C11, c11], [C12, c12],
  [C13, c13], [C14, c14]], { efectos, año: (t) => (t < SW ? 2026 : t < C6 ? 2027 : t < C7 ? 2028 : 2026) });
'''

E = {}
E['qe-dudas'] = ('Los que nadie confirma', '''// QE-DUDAS (frases 26–28): Hulk, Wanda, la escena tras los créditos de Brand New Day («según quienes la han visto»),
// Lobezno y Deadpool; nada se da por confirmado. Dieciséis planos:  1. la tira de fotogramas: Atom la recorre con la lupa
// en «every frame» y el sello «?» cae en «says nothing»;  2. la sala IMAX del reestreno de Endgame: la imagen se va a
// negro y solo queda la voz de Doom, una onda verde; respingo en «Doom»;  3. lo que graba la cámara del búnker: la
// silla vacía, Atom busca a Banner y en «collect Bruce Banner» la luz verde lo llena;  4. Nueva York nevada (enero): el
// actor niega ante el micro y su bocadillo tacha el puño verde;  5. la rueda de prensa: los directores, en «neither
// confirm nor deny», un dedo, un encogerse de hombros y un «?»;  6. las ruinas de Wundagore: el resplandor rojo bajo
// las piedras en «Wanda»; Atom no la encuentra en su lista;  7. el salón de Atom en noviembre: en la tele, el final de
// VisionQuest, las piedras suben y Wanda se levanta en «waking her»;  8. el vestíbulo del cine: 12 4 en la pantalla de
// venta en «December 4th» y el cartel de la máscara de telaraña en «Spider-Man»;  9. las puertas de las salas: el
// público sale, vuelve corriendo en «post-credits» y dos se lo cuentan a Atom;  10. el corcho: hilos rojos de la máscara
// a la ventana redonda, al puño verde y a la estrella en «him», «Banner» y «Captain Marvel»;  11. el fotograma del
// sanctum: la luz verde lo inunda en «green light floods» y Atom le pega la etiqueta;  12. el tablón: garras y espadas
// asoman; Atom vuela a pegar las dos etiquetas «?»;  13. el plató: la foto oficial del reparto, flash en «official
// cast»; Atom no encuentra garras ni traje rojo;  14. la mesa desde arriba: el sello de los guionistas junto a las dos
// firmas;  15. la sala de guionistas: Lobezno teclea con las garras, Deadpool encesta; persiana, silencio y candado en
// «hasn't said anything more»;  16. la papelera: Atom tira los rumores y guiña en «on purpose».''', IMPORTS + W('qe-dudas', COMUN + DUD + DUD2))
E['qe-cierre'] = ('Lo que viene', '''// QE-CIERRE (frases 29–31): las fechas, el chico del jardín y la despedida. Catorce planos:  1. el calendario de
// diciembre: Atom, subido a un taburete, rodea el 18 y el 17;  2. el panel del mundo del cine: Atom luciérnaga salta de
// chincheta en chincheta (España, México, Latinoamérica, Reino Unido);  3. la sala de la clasificación: la ficha «151» y
// el reloj que da dos vueltas y media;  4. Battleworld desde el mirador: la ruta del dedo de Atom y las costuras verdes en
// «Secret Wars»;  5. el calendario de cerca: el 17 rodeado y el papelito «2027»;  6. la rampa al amanecer: el cohete de
// «2028» despega;  7. el porche de noche: sale el padre en «his father» y el escudo en el bocadillo del chico en «hero»;
// 8. la casa desde el camino: el soldado del brazo de metal llama en «knocking»;  9. la sala de reuniones: los héroes
// llegan y se saludan en «reunion»;  10. el desván: la manta se abre, el escudo brilla en «good» y un verde tiembla en el
// ventanuco en «unfinished»;  11. el jardín: llegan todos en «show up» y saludan en «yard»;  12. el recibidor: el del
// trueno con un corazón en «meet»; Doom, portazo y cerrojo;  13. el columpio: Atom señala los comentarios y suben los
// bocadillos; la máscara en «villain»;  14. la ventana: la tele del canal; la máscara reflejada un instante en «Victor von
// Doom»; Atom se vuelve, nada, y se despide.''', IMPORTS + W('qe-cierre', COMUN + CIE + CIE2))
