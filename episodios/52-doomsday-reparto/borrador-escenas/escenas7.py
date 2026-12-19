import json
import os
import re

# Borrador de escenas del ep52, grupo 7: qe-mutantes (Bestia, Gambito, Mística y Rondador, frases 23–24) y qe-teleporte
# (la PAUSA del teletransporte cuántico, frase 25). Los instantes se escriben ⟨s⟩ (segundos de la escena, de la voz
# inglesa, sacados de linea.json) y se pasan a en('marca', fracción). Además de qe-comun.js usa del 19 (do-comun.js) el
# Vacío y del 41 (dd-comun.js) el plató. Fondos locales: el laboratorio de Bestia (qe-mutantes 1), la calle de noche
# (3), el pasillo de camerinos (6), la caravana de 2003 por fuera (7) y por dentro (8), el rincón de las pelucas
# (11; qe-teleporte 1 lo congela), la mesa óptica (qe-teleporte 4), el detector (5) y las dos cabinas (6).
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
// los tatuajes de Rondador (curvas finas de color índigo) sobre la cabeza de un chibi: cab = .cabeza de R.actor, n cuántos
const TATUS = [[-4, 2], [3, 2], [-5, 4], [4, 4], [-1, 1], [1, 1], [-5, 7], [5, 7], [-3, 9], [3, 9]];
const tatuar = (cab, n) => { const c = hex('#262a6e'), [x, y] = cab; for (let k = 0; k < Math.min(n, TATUS.length); k++) { const [i, j] = TATUS[k]; R.pset(x + i, y + j, c); R.pset(x + i + (i < 0 ? -1 : 1), y + j + 1, c); } };
// el tatuaje único de Atom, en la frente (centro: .centro de AT.atom; s su escala)
const tatuajeAtom = (centro, s = 1) => { const [x, y] = centro, c = hex('#262a6e'); for (const [i, j] of [[-2, -3], [-1, -4], [0, -4], [1, -3]]) R.rect(ri(x + i * s), ri(y + j * s), ri(x + i * s + s - 1), ri(y + j * s + s - 1), c); };
// la carta de Gambito girando (f: fase), con su brillo rosa
const carta = (x, y, f, brillo = 1) => { x = ri(x); y = ri(y); const RO = hex('#ff6ad0'), RL = hex('#ffd0f0');
  if (brillo > 0) for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2 + f; if (dz(x + k, y, brillo * 0.7)) R.pset(ri(x + Math.cos(a) * 5), ri(y + Math.sin(a) * 4), RO); }
  if (Math.floor(f) % 2) { R.rect(x - 3, y - 2, x + 3, y + 2, K); R.rect(x - 2, y - 1, x + 2, y + 1, RL); R.pset(x, y, hex('#e83a6a')); }
  else { R.rect(x - 2, y - 3, x + 2, y + 3, K); R.rect(x - 1, y - 2, x + 1, y + 2, RL); R.pset(x, y, hex('#e83a6a')); } };
// el texto de una pantalla, una hoja o un tablón: rayas sin letras
const rayas = (x0, y0, x1, y1, col, sep = 2) => { for (let y = y0; y <= y1; y += sep) { const l = ri((x1 - x0) * (0.5 + H(x0, y) * 0.5)); R.linea(x0, y, x0 + l, y, col); } };
'''

# ═══ el rincón de las pelucas (qe-mutantes 11): qe-teleporte lo congela en su plano 1 ═══
RINCON = r'''
// el rincón de las pelucas, a otra hora del rodaje: pared de azulejo verde, balda de cabezas con peluca, el reloj grande,
// el espejo redondo de bombillas, el carrito de toallas y suelo de terrazo; dos sillones de perfil
const pintaRincon = () => {
  // techo y pared de azulejo
  for (let y = 0; y < 12; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y === 11 ? hex('#141c1c') : (x + (y >> 1) * 7) % 40 === 0 ? hex('#262e2e') : hex('#2e3636'));
  for (let y = 12; y < 112; y++) for (let x = 0; x < 320; x++) { const fy = (y - 12) % 7, fx = (x + ((((y - 12) / 7) | 0) % 2) * 7) % 14; let c = fy === 0 || fx === 0 ? hex('#1e4444') : fy === 1 ? hex('#4a8686') : H(x >> 3, y >> 3, 6) < 0.2 ? hex('#367272') : hex('#3c7a7a');
    if (fy > 1 && fx > 0 && fx === 13 - fy) c = hex('#58a0a0'); R.pset(x, y, c); }
  // la esquina de Atom: pared tranquila (el azulejo se apaga)
  for (let y = 12; y < 50; y++) for (let x = 272; x < 320; x++) R.pset(x, y, mez(R.pget(x, y), hex('#2e6262'), 0.55));
  // friso y zócalo
  R.rect(0, 92, 319, 95, hex('#c8b890')); R.rect(0, 92, 319, 92, hex('#f0e4c0')); R.rect(0, 95, 319, 95, hex('#6a5a40'));
  R.rect(0, 108, 319, 112, hex('#1e2e2e')); R.rect(0, 108, 319, 108, hex('#4a6a6a'));
  // suelo de terrazo en perspectiva
  for (let y = 113; y < 180; y++) for (let x = 0; x < 320; x++) { const h1 = H(x, y, 21); let c = h1 < 0.06 ? hex('#8a6a5a') : h1 < 0.11 ? hex('#3a3a3a') : h1 < 0.15 ? hex('#e8e0d0') : (y & 1) ? hex('#c8bea8') : hex('#c2b8a2');
    const z = (y - 100) / 80, u = (x - 160) / z; if (Math.abs(((u / 46) % 1 + 1) % 1 - 0.5) > 0.48 || (y - 113) % ri(6 + (y - 113) * 0.35) === 0) c = hex('#a8a08a'); R.pset(x, y, c); }
  // la balda con las cabezas de porexpán y sus pelucas
  R.rect(12, 62, 132, 65, hex('#6a4a2a')); R.rect(12, 62, 132, 62, hex('#a07a4a')); R.rect(12, 66, 132, 66, hex('#1e2e2e'));
  for (const [x, p, p2] of [[22, '#f0d070', '#c8a040'], [46, '#2a2a3a', '#4a4a6a'], [70, '#c83a2a', '#e8603a'], [94, '#e8e8f0', '#b8b8c8'], [118, '#7a4a2a', '#a06a3a']]) {
    R.rect(x - 2, 55, x + 2, 61, hex('#d8d4cc')); R.disco(x, 50, 6, K); R.disco(x, 50, 5, hex('#eeeae0')); R.disco(x - 1, 49, 2, BLANCO);
    R.disco(x, 46, 6, K); R.disco(x, 46, 5, hex(p)); R.rect(x - 6, 46, x - 4, 56, hex(p)); R.rect(x + 4, 46, x + 6, 54, hex(p)); for (let k = -4; k <= 4; k += 2) R.pset(x + k, 44, hex(p2)); R.pset(x - 2, 42, hex(p2)); }
  // el espejo redondo de bombillas
  R.disco(254, 70, 21, K); R.disco(254, 70, 20, hex('#c8a040')); R.disco(254, 70, 16, K); R.disco(254, 70, 15, hex('#8aa8b8'));
  for (let y = 56; y < 86; y++) for (let x = 240; x < 270; x++) if ((x - 254) ** 2 + (y - 70) ** 2 < 220 && ((x + y) % 11 === 0 || (x + y) % 11 === 1)) R.pset(x, y, hex('#c0d8e4'));
  // el carrito de las toallas
  caja(226, 112, 312, 152, hex('#8a8a96')); R.rect(228, 114, 310, 116, hex('#b8b8c4'));
  for (let k = 0; k < 4; k++) { const x = 232 + k * 20; for (let j = 0; j < 3; j++) { const c = [hex('#f0f0f4'), hex('#e8c8d8'), hex('#c8e0e8'), hex('#f0e0c0')][(k + j) % 4]; R.rect(x, 120 + j * 9, x + 16, 127 + j * 9, K); R.rect(x + 1, 121 + j * 9, x + 15, 126 + j * 9, c); R.linea(x + 1, 123 + j * 9, x + 15, 123 + j * 9, mez(c, K, 0.15)); } }
  for (const x of [232, 306]) { R.disco(x, 156, 3, K); R.disco(x, 156, 1, hex('#8a8a96')); }
  // una lámpara de pie (abajo a la izquierda, junto al sillón de Mística)
  R.rect(10, 74, 12, 152, hex('#3a3a44')); R.poligono([[2, 74], [20, 74], [16, 64], [6, 64]], hex('#e8d8a8')); R.linea(2, 74, 20, 74, K); R.linea(6, 64, 16, 64, K); R.rect(4, 151, 18, 153, K);
};
// un sillón de maquillaje de perfil (mira a la derecha): respaldo detrás, brazo delante; x el centro del asiento
const sillonDetras = (x, y) => { R.rect(x - 14, y - 34, x - 8, y, K); R.rect(x - 13, y - 33, x - 9, y - 1, hex('#2a2a32')); R.rect(x - 13, y - 33, x - 12, y - 1, hex('#4a4a58')); R.rect(x - 15, y - 40, x - 6, y - 34, K); R.rect(x - 14, y - 39, x - 7, y - 35, hex('#3a3a46'));
  R.rect(x - 14, y, x + 12, y + 6, K); R.rect(x - 13, y + 1, x + 11, y + 5, hex('#2a2a32')); R.rect(x - 13, y + 1, x + 11, y + 1, hex('#5a5a68'));
  R.rect(x - 2, y + 6, x + 2, y + 18, K); R.rect(x - 1, y + 6, x + 1, y + 17, hex('#c8c8d4')); R.rect(x - 10, y + 17, x + 10, y + 20, K); R.rect(x - 9, y + 18, x + 9, y + 19, hex('#8a8a96')); R.linea(x + 4, y + 14, x + 12, y + 16, K); };
const sillonDelante = (x, y) => { R.rect(x - 10, y - 10, x + 8, y - 7, K); R.rect(x - 9, y - 9, x + 7, y - 8, hex('#3a3a46')); R.rect(x + 4, y - 7, x + 6, y, K); R.pset(x + 5, y - 6, hex('#8a8a96')); };
// el rincón: Z = { sienta, gira, cinco, pinta, baja, rabia } (los instantes, en el tiempo de qe-mutantes); o.sinAtom
const rincon = (t, Z, o = {}) => {
  R.copiar(fijo('rincon', pintaRincon));
  // el reloj grande de la pared: anda a su paso y, con Atom en el sillón, da cinco vueltas
  const g = tramo(t, Z.gira, Z.cinco), giro = 5 * (g < 0.5 ? 2 * g * g : 1 - (-2 * g + 2) ** 2 / 2);
  reloj(190, 50, 20, 0.62 + giro + (t - Z.gira) * 0.004, { prisa: g > 0 && g < 1 ? Math.min(1, Math.sin(g * Math.PI) * 1.6) : 0, seg: t * 0.6, aro: hex('#3a2a1a') });
  // las bombillas del espejo (una parpadea)
  for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2, x = ri(254 + Math.cos(a) * 18), y = ri(70 + Math.sin(a) * 18), on = !(k === 3 && Math.sin(t * 13) > 0.6); R.rect(x - 1, y - 1, x + 1, y + 1, K); R.pset(x, y, on ? hex('#fff6c0') : hex('#8a7a50')); if (on && k % 3 === 0) R.pset(x, y - 1, BLANCO); }
  luz(11, 80, 26, hex('#fff0c0'), 0.22, 30);
  // el vapor de la plancha del pelo que humea sobre el carrito
  R.rect(284, 106, 300, 111, K); R.rect(285, 107, 299, 110, hex('#c83a5a')); vapor(292, 104, t, 3, 16);
  // los dos sillones: Mística a la izquierda, el de Atom en el centro
  sillonDetras(64, 136); sillonDetras(166, 136);
  const rab = tramo(t, Z.rabia - 0.25, Z.rabia + 0.1);
  R.actor(EL.mistica, 58, 137, t, { dir: 1, triste: t < Z.rabia - 0.3, enfado: rab > 0, habla: rab > 0 && Math.sin(t * 14) > 0 });
  if (rab > 0) { // la rabia: los ojos amarillos que brillan y el humo de las orejas
    const on = Math.floor(t * 8) % 2 === 0; R.pset(67, 118, on ? hex('#ffe040') : hex('#ffb020')); R.pset(70, 118, on ? hex('#ffe040') : hex('#ffb020'));
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const u = (t * 1.4 + k / 3) % 1; if (dz(k, ri(u * 9), 1 - u)) bola(65 + s * (8 + u * 5), 116 - u * 12, 1.4 + u, hex('#e8e8f0'), 1); }
    aros(65, 120, rab, 4, 18, hex('#e84a3a'), 2, 0.8); }
  sillonDelante(64, 136);
  // la maquilladora con su pincel, a la derecha del sillón de Atom
  const pin = tramo(t, Z.pinta - 0.35, Z.pinta) - tramo(t, Z.pinta + 0.15, Z.pinta + 0.5);
  const m = R.actor(QE.maquilladoraQE, 194, 152, t, { dir: -1, sostiene: [ri(lerp(190, 178, pin)), ri(lerp(130, 121, pin))], sonrisa: t > Z.baja, sorpresa: t > Z.gira && t < Z.cinco });
  const [mx, my] = m.mano; R.linea(mx, my, mx - 5, my - 3, hex('#8a5a2a')); R.rect(mx - 7, my - 5, mx - 5, my - 3, K); R.pset(mx - 6, my - 4, hex('#3a4ae8'));
  // Atom: entra por la derecha, se sube al sillón, el reloj gira, un toque de pincel y se baja con un solo tatuaje
  if (!o.sinAtom) {
    let ax, ay, pose = 'camina', cara = 'normal', dir = -1;
    if (t < Z.sienta) { const u = tramo(t, Z.sienta - 0.8, Z.sienta); ax = lerp(330, 182, u); ay = 156; }
    else if (t < Z.baja) { const u = tramo(t, Z.sienta, Z.sienta + 0.3); ax = lerp(182, 168, u); ay = lerp(156, 136, u) - Math.sin(u * Math.PI) * 8; pose = u < 1 ? 'camina' : t < Z.gira ? 'saluda' : 'quieto'; cara = t > Z.gira ? 'sorpresa' : 'sonrisa'; dir = 1; }
    else { const u = tramo(t, Z.baja, Z.baja + 0.35), w = tramo(t, Z.baja + 0.4, Z.baja + 1.1); ax = lerp(168, 214, u) + w * 34; ay = lerp(136, 158, u) - Math.sin(u * Math.PI) * 10; pose = w > 0 && w < 1 ? 'camina' : u < 1 ? 'quieto' : 'brazos'; cara = 'sonrisa'; dir = 1; }
    const a = AT.atom(R, ax, ay, t, { pose, dir, cara, habla: 0 });
    if (t > Z.pinta) tatuajeAtom(a.centro, 1);
    if (t > Z.gira && t < Z.cinco) for (let k = 0; k < 3; k++) { const u = (t * 2 + k / 3) % 1; R.pset(ri(a.centro[0] + 8 + u * 3), ri(a.centro[1] - 6 - u * 6), hex('#8ac8f0')); }   // el sudor de la espera
  }
  sillonDelante(166, 136);
  // el pincel que toca la frente: un destello azul
  const toque = tramo(t, Z.pinta, Z.pinta + 0.3); if (toque > 0 && toque < 1) destello(170, 117, ri(4 * (1 - toque)) + 1, hex('#6a8ae8'));
};
'''

MUT = r'''
const P2 = ⟨5.75⟩, P3 = ⟨9.85⟩, P4 = ⟨14.38⟩, P5 = ⟨19.70⟩, P6 = ⟨25.40⟩, P7 = ⟨30.42⟩, P8 = ⟨35.20⟩, P9 = ⟨40.22⟩, P10 = ⟨45.86⟩, P11 = ⟨51.16⟩;

// ═══ 1 · EL LABORATORIO DE BESTIA (fondo local, de noche): estantería de libros con su escalera, pizarra de tiza, el
//     ventanal con la luna y el árbol, el banco de química, la lámpara de banquero y el modelo de ADN que gira. Bestia,
//     encaramado en la escalera leyendo, salta al suelo en «Beast»; va al carrito y en «scientist» levanta el matraz, que
//     burbujea y cambia de color en «Grammer»; en «X-Men movies» sonríe y le brillan las gafas ═══
const LIBROS = ['#8a2a2a', '#2a4a8a', '#2a6a3a', '#c8a040', '#5a2a6a', '#8a5a2a', '#3a3a4a', '#a83a5a', '#2a6a6a'].map(hex);
const pintaLab = () => {
  for (let y = 0; y < 14; y++) for (let x = 0; x < 320; x++) { const v = (x % 64) < 10; R.pset(x, y, v ? (y === 13 || x % 64 === 0 || x % 64 === 9 ? hex('#1e120a') : hex('#4a3020')) : (y % 4 === 3 ? hex('#24160c') : H(x >> 2, y, 3) < 0.1 ? hex('#3a2616') : hex('#2e1c10'))); }
  R.rect(0, 14, 319, 17, hex('#8a6038')); R.rect(0, 14, 319, 14, hex('#c08a50')); R.rect(0, 17, 319, 17, hex('#4e2e18')); for (let x = 2; x < 320; x += 6) R.pset(x, 16, hex('#6a4426'));
  // papel pintado de damasco verde
  for (let y = 18; y < 99; y++) for (let x = 0; x < 268; x++) { let c = hex('#2e4a3a'); const cx = x % 16, cy = (y - 18 + ((x >> 4) & 1) * 10) % 20, d = Math.abs(cx - 8) + Math.abs(cy - 10) * 0.8;
    if (d < 5 && d > 3.2) c = hex('#3e6048'); else if (d < 1.5) c = hex('#456a4e'); else if (cx === 8 && (cy < 3 || cy > 17)) c = hex('#3a5a44'); if (H(x, y, 9) < 0.05) c = hex('#26402f'); R.pset(x, y, c); }
  // la pilastra lisa de la derecha (la esquina de Atom queda tranquila)
  for (let y = 18; y < 99; y++) for (let x = 268; x < 320; x++) R.pset(x, y, x === 268 ? hex('#1e3026') : x === 269 ? hex('#4a6a54') : H(x >> 1, y >> 1, 4) < 0.06 ? hex('#2a4234') : hex('#304c3c'));
  // friso de cuarterones
  R.rect(0, 99, 319, 101, hex('#8a5a32')); R.rect(0, 99, 319, 99, hex('#b07a44')); R.rect(0, 101, 319, 101, hex('#3a2212'));
  for (let y = 102; y < 132; y++) for (let x = 0; x < 320; x++) R.pset(x, y, H(x, y >> 2, 11) < 0.15 ? hex('#5e3820') : hex('#6a4024'));
  for (let x0 = 2; x0 < 320; x0 += 34) { R.rect(x0, 105, x0 + 28, 126, hex('#4e2e18')); R.rect(x0 + 1, 106, x0 + 28, 126, hex('#7e5030')); R.rect(x0 + 2, 107, x0 + 27, 125, hex('#70462a')); for (let y = 109; y < 125; y += 3) R.linea(x0 + 3, y, x0 + 26, y, hex('#66402a')); }
  R.rect(0, 128, 319, 131, hex('#3a2212')); R.rect(0, 128, 319, 128, hex('#7a4a2a'));
  // el suelo de tablas en perspectiva, con vetas
  for (let y = 132; y < 180; y++) { const z = (y - 112) / 60; for (let x = 0; x < 320; x++) { const u = (x - 160) / z / 14, tab = Math.floor(u + 100), f = ((u % 1) + 1) % 1, fila = Math.floor((y - 132) / (3 + (y - 132) * 0.18) + H(tab, 1) * 3);
    let c = [hex('#8a5a34'), hex('#9a6640'), hex('#7e5230')][(tab + fila) % 3]; if (f < 0.05) c = hex('#4e2e18'); else if (H(tab * 7 + fila, y >> 1, 2) < 0.1) c = hex('#a8744a'); else if (H(x >> 2, tab, 5) < 0.05) c = hex('#6e4426');
    if ((y - 132) % ri(3 + (y - 132) * 0.18) === 0 && H(tab, fila, 8) < 0.3) c = hex('#5a3a20'); R.pset(x, y, c); } }
  // la alfombra persa
  for (let y = 146; y < 176; y++) for (let x = 70; x < 250; x++) { const dx = (x - 160) / 88, dy = (y - 161) / 14, d = dx * dx + dy * dy; if (d > 1) continue;
    const borde = d > 0.72, mot = (Math.abs(x - 160) % 12 < 2 && Math.abs(y - 161) % 6 < 2); R.pset(x, y, d > 0.94 ? hex('#4a1414') : borde ? ((x + y) % 4 < 2 ? hex('#d8a040') : hex('#a87828')) : mot ? hex('#2a3a6a') : H(x >> 1, y, 4) < 0.1 ? hex('#a83a3a') : hex('#8a2a2a')); }
  // la estantería de libros
  caja(6, 20, 80, 131, hex('#5a3418')); R.rect(9, 22, 77, 129, hex('#24140a'));
  for (let s = 0; s < 5; s++) { const y1 = 40 + s * 22; R.rect(8, y1, 78, y1 + 2, hex('#7a4a26')); R.rect(8, y1, 78, y1, hex('#a06a3a'));
    let x = 10, k = s * 31; while (x < 76) { const w = 3 + Math.floor(H(k, s, 1) * 4), h = 11 + Math.floor(H(k, s, 2) * 7); if (x + w > 77) break; if (H(k, s, 4) < 0.08) { x += w + 2; k++; continue; }
      const col = LIBROS[Math.floor(H(k, s, 3) * LIBROS.length)]; R.rect(x, y1 - h, x + w - 1, y1 - 1, K); R.rect(x + 1, y1 - h + 1, x + w - 2, y1 - 1, col); R.rect(x + 1, y1 - h + 3, x + w - 2, y1 - h + 3, mez(col, hex('#f0d070'), 0.6)); R.rect(x + 1, y1 - 4, x + w - 2, y1 - 4, mez(col, hex('#f0d070'), 0.6)); x += w; k++; } }
  R.disco(64, 103, 5, K); R.disco(64, 103, 4, hex('#3a7ac8')); R.pset(62, 101, hex('#5ab06a')); R.pset(65, 104, hex('#5ab06a'));   // un globo terráqueo pequeño en la balda
  // la barra de latón y la escalera de biblioteca
  R.rect(8, 24, 78, 25, hex('#c8a040')); R.linea(50, 25, 62, 150, K); R.linea(51, 25, 63, 150, hex('#8a5a2a')); R.linea(60, 25, 72, 150, K); R.linea(61, 25, 73, 150, hex('#8a5a2a'));
  for (let y = 34; y < 148; y += 11) { const a = 50 + (y - 25) * 12 / 125; R.linea(ri(a), y, ri(a) + 10, y, hex('#a06a3a')); R.linea(ri(a), y + 1, ri(a) + 10, y + 1, K); }
  // la pizarra con tiza: la hélice, una molécula, cifras y flechas
  caja(96, 26, 200, 88, hex('#7a4a26')); R.rect(99, 29, 197, 85, hex('#2a3a32')); for (let y = 29; y < 86; y++) for (let x = 99; x < 198; x++) if (H(x, y, 13) < 0.07) R.pset(x, y, hex('#34463c'));
  const TZ = hex('#d8dcd0'); for (let y = 34; y < 80; y++) { const a = Math.sin(y * 0.3) * 7; R.pset(ri(118 + a), y, TZ); R.pset(ri(118 - a), y, TZ); if (y % 4 === 0) R.linea(ri(118 - a), y, ri(118 + a), y, hex('#9aa89a')); }
  for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2, b = (k + 1) / 6 * Math.PI * 2; R.linea(ri(150 + Math.cos(a) * 8), ri(46 + Math.sin(a) * 8), ri(150 + Math.cos(b) * 8), ri(46 + Math.sin(b) * 8), TZ); }
  R.linea(158, 46, 170, 40, TZ); R.disco(172, 39, 2, TZ);
  R.numero('23', 140, 72, { color: TZ, sombra: false }); R.linea(160, 68, 172, 68, TZ); R.linea(170, 66, 172, 68, TZ); R.linea(170, 70, 172, 68, TZ); R.numero('46', 178, 72, { color: hex('#e8c860'), sombra: false });
  R.linea(178, 54, 192, 54, TZ); R.linea(178, 57, 188, 57, TZ); R.linea(178, 60, 194, 60, TZ);
  R.rect(96, 88, 200, 91, hex('#5a3418')); R.rect(110, 87, 116, 88, BLANCO); R.rect(124, 87, 128, 88, hex('#e8c860')); R.rect(180, 86, 192, 88, hex('#8a6a4a')); R.rect(180, 86, 192, 86, hex('#3a3a4a'));
  // el ventanal (el hueco lo pinta el plano: la noche se mueve) y las cortinas de terciopelo
  caja(210, 24, 262, 90, hex('#6a4024')); R.rect(213, 27, 259, 87, 0);
  for (const [x0, x1] of [[202, 214], [258, 270]]) for (let y = 20; y < 104; y++) for (let x = x0; x <= x1; x++) { const p = Math.sin(x * 1.3 + y * 0.04) > 0.4; R.pset(x, y, x === x0 || x === x1 ? K : p ? hex('#a8303a') : hex('#7a1e28')); }
  R.rect(200, 19, 272, 21, hex('#c8a040')); R.rect(200, 21, 272, 21, K);
  // el banco de química con su armario
  caja(196, 110, 318, 131, hex('#5a3418')); R.rect(196, 110, 318, 113, hex('#2a2a32')); R.rect(196, 110, 318, 110, hex('#5a5a68'));
  for (let x = 202; x < 316; x += 29) { R.rect(x, 116, x + 25, 128, hex('#4a2a14')); R.rect(x + 1, 117, x + 24, 127, hex('#6a4024')); R.rect(x + 11, 121, x + 14, 122, hex('#c8a040')); }
  // un helecho en su maceta y la papelera
  R.rect(180, 120, 192, 131, K); R.rect(181, 121, 191, 130, hex('#a85a3a')); for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.4; R.linea(186, 120, ri(186 + Math.cos(a) * 12), ri(120 + Math.sin(a) * 12), hex('#3a7a3a')); R.pset(ri(186 + Math.cos(a) * 9), ri(120 + Math.sin(a) * 9) - 1, hex('#5aa84a')); }
};
// el carrito de laboratorio (delante de la pared, x 184–214, tablero y 128) con el matraz si aún no lo cogió
const carrito = (t, conMatraz) => { caja(184, 126, 216, 130, hex('#c8c8d4')); R.rect(186, 130, 187, 147, K); R.rect(213, 130, 214, 147, K); caja(186, 140, 214, 142, hex('#a8a8b4')); R.disco(187, 149, 2, K); R.disco(213, 149, 2, K);
  R.rect(198, 120, 204, 125, K); R.rect(199, 121, 203, 125, hex('#5ac8e8')); R.rect(206, 122, 212, 125, hex('#f2ece0')); R.linea(207, 123, 211, 123, hex('#8a8a96'));   // un vaso y la libreta
  R.rect(190, 137, 198, 139, hex('#3a6ac8'));   // libros abajo
  if (conMatraz) { R.poligono([[187, 125], [195, 125], [192, 117], [190, 117]], K); R.poligono([[188, 124], [194, 124], [191, 119]], hex('#9a4ae8')); R.rect(190, 113, 192, 117, K); } };
const matraz = (x, y, t, col, hierve) => { x = ri(x); y = ri(y); R.poligono([[x - 5, y + 4], [x + 5, y + 4], [x + 1, y - 4], [x - 1, y - 4]], K); R.poligono([[x - 4, y + 3], [x + 4, y + 3], [x, y - 2]], col); R.rect(x - 1, y - 8, x + 1, y - 4, K); R.pset(x, y - 7, hex('#cfe8ff'));
  if (hierve > 0) for (let k = 0; k < 5; k++) { const u = (t * 1.8 + k / 5) % 1; R.pset(ri(x - 2 + k + Math.sin(t * 9 + k)), ri(y - 8 - u * 12 * hierve), u < 0.5 ? col : hex('#e8e8f0')); } };
const b1 = (t) => {
  R.copiar(fijo('lab', pintaLab));
  // la noche por el ventanal: cielo tramado, estrellas, la luna, nubes y el roble que se mece; un murciélago
  for (let y = 27; y <= 87; y++) for (let x = 213; x <= 259; x++) R.pset(x, y, dz(x, y, (y - 27) / 70) ? hex('#2a3a6a') : hex('#18224a'));
  for (let k = 0; k < 12; k++) { const x = 214 + ri(H(k, 1) * 44), y = 28 + ri(H(k, 2) * 40); if (Math.sin(t * 3 + k) > -0.3) R.pset(x, y, hex('#e8e8ff')); }
  R.disco(246, 38, 6, hex('#f4f0d0')); R.disco(249, 36, 5, hex('#18224a')); R.pset(243, 40, hex('#d8d0b0'));
  dentro([213, 27, 259, 87], () => { nubeM(null, 220 + ((t * 2) % 60), 50, 16, [hex('#2a3460'), hex('#3a4478'), hex('#4a5690')]);
    const s = Math.sin(t * 1.2) * 2; R.rect(222, 64, 225, 87, hex('#1a1424')); for (const [dx, dy, r] of [[0, 0, 11], [-8, 6, 8], [9, 5, 9], [2, -8, 8]]) R.disco(224 + dx + s, 62 + dy, r, hex('#142a20')); for (let k = 0; k < 6; k++) R.pset(ri(216 + k * 6 + s), 58 + (k % 3) * 5, hex('#2a4a34'));
    const bx = 270 - ((t * 22) % 80); if (bx > 210) { const a = Math.sin(t * 20) > 0; R.pset(ri(bx), 44, K); R.pset(ri(bx) - 1, a ? 43 : 45, K); R.pset(ri(bx) + 1, a ? 43 : 45, K); R.pset(ri(bx) - 2, 44, K); R.pset(ri(bx) + 2, 44, K); } });
  R.rect(235, 27, 236, 87, hex('#6a4024')); R.rect(213, 56, 259, 57, hex('#6a4024'));
  // el banco: matraces, el mechero con su llama, la gradilla y el microscopio
  matraz(206, 104, t, hex('#5ae87a'), 1); matraz(222, 104, t + 0.4, hex('#e8a040'), 0.4);
  R.rect(242, 92, 243, 108, K); R.rect(236, 108, 250, 109, K); R.disco(244, 98, 5, K); R.disco(244, 98, 4, hex('#e85a8a')); R.rect(238, 104, 250, 105, hex('#8a8a96'));
  const fl = Math.sin(t * 23) > 0; R.rect(242, 105, 246, 109, hex('#5a5a68')); R.pset(244, 104 - (fl ? 1 : 0), hex('#5ab0ff')); R.pset(244, 103 - (fl ? 1 : 0), hex('#aaf0ff')); R.pset(243 + (fl ? 1 : 0), 104, hex('#3a7ae8'));
  for (let k = 0; k < 4; k++) { const u = (t * 2 + k / 4) % 1; R.pset(ri(244 + Math.sin(t * 7 + k) * 2), ri(92 - u * 10), dz(k, ri(u * 8), 1 - u) ? hex('#e8e8f0') : hex('#b8b8c8')); }
  R.rect(258, 100, 282, 109, K); R.rect(259, 101, 281, 108, hex('#8a5a2a')); for (let k = 0; k < 5; k++) { const x = 261 + k * 4, c = [hex('#e84a4a'), hex('#5ae87a'), hex('#5ac8e8'), hex('#e8c840'), hex('#c84ae8')][k]; R.rect(x, 94, x + 2, 106, K); R.rect(x + 1, 99 - (k % 2) * 2, x + 1, 105, c); }
  R.rect(296, 92, 304, 109, K); R.rect(297, 93, 303, 96, hex('#3a3a4a')); R.rect(299, 96, 301, 104, hex('#5a5a68')); R.rect(294, 105, 306, 109, hex('#3a3a4a')); R.pset(300, 102, hex('#5ae8e8'));
  // el modelo de ADN que gira junto a la pizarra
  R.rect(86, 92, 87, 131, K); R.rect(80, 129, 93, 131, hex('#5a5a68'));
  for (let y = 94; y < 126; y++) { const a = y * 0.38 + t * 2.4, x1 = 87 + Math.sin(a) * 6, x2 = 87 - Math.sin(a) * 6, d = Math.cos(a) > 0;
    if (y % 4 === 0) R.linea(ri(x1), y, ri(x2), y, hex('#c8c8d4')); R.pset(ri(x1), y, d ? hex('#e84a4a') : hex('#8a2a2a')); R.pset(ri(x2), y, d ? hex('#3a6ae8') : hex('#2a3a8a')); }
  // la lámpara de banquero colgada, con su cono de luz y las polillas
  R.rect(150, 18, 150, 26, K); R.poligono([[141, 32], [159, 32], [155, 26], [145, 26]], hex('#2a7a4a')); R.linea(141, 32, 159, 32, K); R.linea(145, 26, 155, 26, hex('#5ab07a')); R.rect(147, 33, 153, 34, hex('#fff0c0'));
  luz(150, 70, 80, hex('#ffe8b0'), 0.2, 70);
  for (let k = 0; k < 3; k++) { const a = t * (3 + k) + k * 2; R.pset(ri(150 + Math.cos(a) * (8 + k * 3)), ri(38 + Math.sin(a * 1.3) * 4), hex('#e8e0c0')); }
  // Bestia: lee en la escalera, salta en «Beast», va al carrito, coge el matraz y lo levanta; sonríe y le brillan las gafas
  const SALTA = ⟨0.92⟩, CAE = ⟨1.55⟩, COGE = ⟨2.62⟩, BURBUJA = ⟨3.24⟩, CAMBIA = ⟨3.66⟩, SONRIE = ⟨4.24⟩;
  let bx, by, o = { dir: 1 };
  if (t < SALTA) { bx = 52; by = 81; o.sostiene = true; o.quieto = false; }
  else if (t < CAE) { const u = tramo(t, SALTA, CAE); bx = lerp(52, 118, u); by = lerp(81, 152, u) - Math.sin(u * Math.PI) * 26; o.sorpresa = u < 0.6; o.brazos = u > 0.2 && u < 0.8; }
  else if (t < COGE - 0.1) { const u = tramo(t, CAE + 0.25, COGE - 0.1); bx = lerp(118, 166, u); by = 152; o.anda = u > 0 && u < 1; }
  else { bx = 166; by = 152; o.sostiene = true; o.sonrisa = t > SONRIE; o.habla = t > CAMBIA && t < SONRIE && labios(t); o.dir = t > SONRIE + 0.4 ? -1 : 1; }
  if (t >= CAE && t < CAE + 0.4) for (let k = 0; k < 6; k++) { const u = tramo(t, CAE, CAE + 0.4); bola(126 + (k - 2.5) * 4 * (0.6 + u), 151 - u * 3, 1.5, hex('#c8a888'), 1 - u); }
  sombra(bx + 8, by, 8, 0.28);
  carrito(t, t < COGE);
  const B = R.actor(EL.bestia, ri(bx), ri(by), t, o);
  if (t < SALTA) { const [mx, my] = B.mano; R.rect(mx - 3, my - 4, mx + 3, my + 1, K); R.rect(mx - 2, my - 3, mx, my, hex('#f2ece0')); R.rect(mx + 1, my - 3, mx + 2, my, hex('#e8e0d0')); }   // el libro abierto
  if (t >= COGE) { const [mx, my] = B.mano, col = t < CAMBIA ? hex('#9a4ae8') : hex('#5ae87a'); matraz(mx + (o.dir > 0 ? 2 : -2), my - 4, t, col, tramo(t, BURBUJA - 0.2, BURBUJA + 0.3));
    const c = tramo(t, CAMBIA, CAMBIA + 0.5); if (c > 0 && c < 1) { destello(mx, my - 10, ri(6 * (1 - c)) + 1, hex('#5ae87a')); aros(mx, my - 6, c, 3, 14, hex('#aaf0c0'), 2); } }
  if (t > SONRIE + 0.5 && t < SONRIE + 0.9) { const [cx, cy] = B.cabeza; R.pset(cx - 3, cy + 6, BLANCO); R.pset(cx + 2, cy + 6, BLANCO); destello(cx + 3, cy + 5, 2, hex('#cfe8ff')); }   // las gafas brillan
};

// ═══ 2 · EL PASILLO DE NOCHE (universidad, cámara 'pasillo', o.noche): el conserje friega; en «peeked» la puerta 214
//     se entreabre y Bestia se asoma con la mano en el canto; el conserje se vuelve con sorpresa, Bestia le saluda y en
//     «2023» salta el año sobre la puerta ═══
const b2 = (t) => {
  const ABRE = ⟨6.40⟩, ASOMA = ⟨6.78⟩, SALUDA = ⟨8.08⟩, ANO = ⟨8.80⟩;
  T.universidad(R, t, { encuadre: 'campus', camara: 'pasillo', noche: true, maleta: false });
  // la puerta 214 (x 196–222, y 54–138): se abre hacia dentro y deja ver el laboratorio morado de Bestia
  const a = tramo(t, ABRE, ABRE + 0.6) * 0.62, lw = ri(26 * (1 - 0.8 * a));
  if (a > 0) {
    for (let y = 55; y <= 137; y++) for (let x = 197 + lw; x <= 221; x++) R.pset(x, y, y > 126 ? hex('#3a2a4a') : dz(x, y, (y - 55) / 120) ? hex('#5a3a7a') : hex('#4a2e6a'));
    for (let y = 62; y < 120; y += 14) R.rect(197 + lw, y, 221, y + 1, hex('#2a1a3a'));
    for (let k = 0; k < 4; k++) { const x = 206 + k * 4; if (x > 197 + lw) R.rect(x, 58 + k * 2 + (k % 2) * 14 + 4, x + 2, 61 + k * 2 + (k % 2) * 14 + 4, [hex('#5ae87a'), hex('#e8a040'), hex('#5ac8e8'), hex('#e85a8a')][k]); }
    luz(214, 96, 18, hex('#c89aff'), 0.25, 40);
    const s = tramo(t, ASOMA, ASOMA + 0.5);
    dentro([197 + lw, 54, 221, 138], () => { const B = R.actor(EL.bestia, ri(lerp(222, 205, ease(s))), 138, t, { dir: -1, dedo: t > SALUDA && t < SALUDA + 1.2, sonrisa: t > SALUDA, sorpresa: s > 0.5 && t < SALUDA });
      if (t > ASOMA + 0.8 && t < ASOMA + 1.1) { const [cx, cy] = B.cabeza; destello(cx - 2, cy + 6, 2, hex('#cfe8ff')); } });
    // la hoja de la puerta, en escorzo
    const y0 = 54 + ri(a * 4), y1 = 138 - ri(a * 3);
    R.poligono([[196, 54], [196 + lw, y0], [196 + lw, y1], [196, 138]], hex('#7a4a28')); R.linea(196 + lw, y0, 196 + lw, y1, K); R.linea(196, 54, 196 + lw, y0, K);
    if (lw > 8) { R.rect(198, 66, 196 + lw - 3, 92, hex('#6a3e20')); R.rect(198, 100, 196 + lw - 3, 128, hex('#6a3e20')); R.rect(196 + lw - 3, 98, 196 + lw - 2, 100, hex('#e8c860')); }
    luz(214, 152, 26, hex('#c89aff'), 0.18, 6);
  }
  // el conserje friega por delante (de izquierda a derecha) y se vuelve en «peeked»
  const u = tramo(t, P2 + 0.1, ASOMA - 0.1), cxp = ri(lerp(78, 132, u)), mira = t > ASOMA + 0.3;
  for (let x = 70; x < cxp + 6; x++) if ((x + ri(t * 6)) % 7 < 2) R.pset(x, 162 + (x % 3), hex('#8aa8c8'));   // el suelo mojado brilla
  R.rect(cxp - 18, 150, cxp - 6, 161, K); R.rect(cxp - 17, 151, cxp - 7, 160, hex('#e8c030')); R.rect(cxp - 17, 151, cxp - 7, 152, hex('#f8e060')); R.disco(cxp - 16, 162, 1, K); R.disco(cxp - 8, 162, 1, K);   // el cubo
  const fr = Math.sin(t * 7) * 3 * (mira ? 0.2 : 1);
  const C = R.actor(EL.conserje, cxp, 162, t, { dir: 1, anda: u > 0 && u < 1, sostiene: [cxp + 15, 147], sorpresa: mira && t < SALUDA + 0.3, sonrisa: t > SALUDA + 0.6 });
  const [mx, my] = C.mano; R.linea(mx, my, ri(mx + 6 + fr), 162, hex('#a87a4a')); R.rect(ri(mx + 2 + fr), 161, ri(mx + 11 + fr), 163, hex('#d8d0c0')); R.rect(ri(mx + 2 + fr), 163, ri(mx + 11 + fr), 163, hex('#a8a090'));
  if (mira && t < SALUDA + 0.3) { const [hx0, hy] = C.cabeza; R.icono('!', hx0 - 1, hy - 10, hex('#f8d040'), K); }
  // el año
  const e = tramo(t, ANO, ANO + 0.3); if (e > 0) { R.numero('2023', 209, ri(lerp(56, 46, ease(e))), { tam: 16, centro: true }); if (e < 1) destello(232, 36, 4, hex('#f8d040')); }
  T.universidadDelante(R, t, { encuadre: 'campus', camara: 'pasillo', noche: true });
};

// ═══ 3 · LA CALLE DE NOCHE (fondo local, otra ciudad del sur): balcones de hierro, farolas de gas, el club con su luz,
//     un trompetista y un gato en el barril. Gambito llega en «Gambit», en «throws» lanza la carta que brilla rosa, que
//     vuela girando hasta la pila de latas y en «charged» estalla en rosa y las tira; en «energy» él sonríe y saca otra ═══
const CALLE = { m: null };
const pintaCalle = () => {
  const m = new Uint8Array(320 * 180); CALLE.m = m;
  for (let y = 0; y < 140; y++) for (let x = 0; x < 320; x++) { m[y * 320 + x] = 1; const u = y / 110; R.pset(x, y, dz(x, y, (u * 3) % 1) ? [hex('#1a1a40'), hex('#262656'), hex('#3a2e62'), hex('#4a3a6a')][Math.min(3, Math.floor(u * 3) + 1)] : [hex('#1a1a40'), hex('#262656'), hex('#3a2e62'), hex('#4a3a6a')][Math.min(3, Math.floor(u * 3))]); }
  for (let y = 0; y < 48; y++) for (let x = 268; x < 320; x++) m[y * 320 + x] = 0;   // la esquina de Atom: sin nubes ni estrellas
  R.disco(196, 24, 9, hex('#f4f0d8')); R.disco(193, 22, 2, hex('#dcd6b8')); R.disco(199, 27, 1, hex('#dcd6b8')); R.disco(200, 21, 1, hex('#dcd6b8'));
  // los edificios: estuco de colores, cornisas, contraventanas, balcones de hierro con macetas
  const edif = (x0, x1, top, base, cl, cs) => { for (let y = top; y < 142; y++) for (let x = x0; x <= x1; x++) { m[y * 320 + x] = 0; R.pset(x, y, H(x >> 1, y >> 1, 5) < 0.12 ? cs : H(x, y, 6) < 0.03 ? mez(cl, BLANCO, 0.2) : cl); }
    R.rect(x0 - 2, top, x1 + 2, top + 3, hex('#e8dcc0')); R.rect(x0 - 2, top + 3, x1 + 2, top + 4, mez(cs, K, 0.4)); for (let x = x0; x < x1; x += 5) R.pset(x, top + 5, mez(cs, K, 0.3)); };
  edif(0, 104, 34, 142, hex('#c87a7a'), hex('#b06868')); edif(106, 196, 48, 142, hex('#d8b060'), hex('#c09a4c')); edif(198, 270, 58, 142, hex('#5a9a9a'), hex('#4a8686')); edif(272, 319, 66, 142, hex('#9a7ac8'), hex('#8668b2'));
  const ventana = (x, y, w, h, encendida) => { R.rect(x - 4, y, x - 1, y + h, hex('#2a5a3a')); R.rect(x + w + 1, y, x + w + 4, y + h, hex('#2a5a3a')); for (let j = y + 2; j < y + h; j += 3) { R.linea(x - 4, j, x - 1, j, hex('#1e4a2e')); R.linea(x + w + 1, j, x + w + 4, j, hex('#1e4a2e')); }
    caja(x, y, x + w, y + h, encendida ? hex('#f8d890') : hex('#2a3048')); if (encendida) { R.rect(x + 1, y + 1, x + w - 1, y + 3, hex('#fff0c0')); R.linea(x + ri(w / 2), y, x + ri(w / 2), y + h, hex('#8a6a3a')); } else R.linea(x + 1, y + 1, x + 4, y + 4, hex('#4a5478')); R.rect(x - 2, y - 2, x + w + 2, y - 1, hex('#e8dcc0')); };
  for (const [x, y, w, h, e] of [[14, 46, 12, 22, 1], [44, 46, 12, 22, 0], [76, 46, 12, 22, 1], [122, 60, 12, 20, 0], [166, 60, 12, 20, 1], [212, 70, 10, 18, 1], [242, 70, 10, 18, 0], [284, 78, 10, 16, 1], [14, 98, 12, 26, 0], [80, 98, 12, 26, 1], [212, 100, 12, 24, 0], [246, 100, 12, 24, 1], [292, 104, 10, 22, 0]]) ventana(x, y, w, h, e);
  // balcones con barandilla de encaje de hierro
  const balcon = (x0, x1, y) => { R.rect(x0, y, x1, y + 2, hex('#2a2a32')); R.rect(x0, y - 12, x1, y - 11, hex('#2a2a32')); for (let x = x0; x <= x1; x += 4) { R.linea(x, y - 11, x, y, hex('#1a1a22')); R.pset(x + 2, y - 6, hex('#1a1a22')); R.pset(x + 1, y - 5, hex('#1a1a22')); R.pset(x + 3, y - 5, hex('#1a1a22')); R.pset(x + 2, y - 4, hex('#1a1a22')); }
    for (let x = x0 + 6; x < x1 - 6; x += 18) { R.rect(x, y - 16, x + 5, y - 12, hex('#a85a3a')); R.disco(x + 2, y - 18, 3, hex('#3a8a3a')); R.pset(x + 1, y - 19, hex('#e84a6a')); R.pset(x + 4, y - 18, hex('#f8d040')); } };
  balcon(4, 100, 82); balcon(200, 268, 98);
  // el club de jazz: puerta con luz cálida y su letrero con una trompeta (sin letras)
  R.rect(132, 100, 166, 142, hex('#4a2a1a')); R.rect(136, 104, 162, 142, hex('#f8c870')); R.rect(136, 104, 162, 107, hex('#fff0c0')); for (let k = 0; k < 4; k++) R.rect(139 + k * 6, 112, 141 + k * 6, 142, hex('#e8a850'));
  R.rect(128, 86, 170, 96, K); R.rect(129, 87, 169, 95, hex('#8a2a3a')); R.linea(140, 91, 154, 91, hex('#f8d040')); R.poligono([[154, 87], [160, 91], [154, 95]], hex('#f8d040')); R.disco(142, 91, 2, hex('#f8d040'));
  // la acera de ladrillo y el bordillo; la calzada de adoquines
  for (let y = 142; y < 160; y++) for (let x = 0; x < 320; x++) { const off = ((y - 142) >> 2) % 2 ? 4 : 0, j = (y - 142) % 4 === 0 || (x + off) % 8 === 0; R.pset(x, y, j ? hex('#5a3a32') : H(x >> 3, y >> 2, 4) < 0.2 ? hex('#8a5a48') : hex('#9a6450')); }
  R.rect(0, 158, 319, 160, hex('#8a8a8a')); R.rect(0, 158, 319, 158, hex('#b8b8b8'));
  for (let y = 161; y < 180; y++) for (let x = 0; x < 320; x++) { const r = (y - 161) / 6 | 0, off = r % 2 ? 5 : 0, j = (y - 161) % 6 === 0 || (x + off) % 10 === 0; R.pset(x, y, j ? hex('#1e1e26') : H(x >> 2, y >> 1, 9) < 0.15 ? hex('#3e3e4a') : hex('#34343e')); }
  // la caja con las latas va en el plano; el barril del gato
  R.rect(300, 120, 318, 150, K); R.rect(301, 121, 317, 149, hex('#7a4a2a')); for (const y of [126, 143]) R.rect(301, y, 317, y + 1, hex('#5a5a68')); R.linea(305, 121, 305, 149, hex('#6a3e20')); R.linea(311, 121, 311, 149, hex('#6a3e20'));
  caja(258, 132, 298, 150, hex('#a8784a')); R.linea(259, 141, 297, 141, hex('#7a5030')); R.linea(268, 133, 268, 149, hex('#7a5030')); R.linea(288, 133, 288, 149, hex('#7a5030'));
};
const LATAS = [[266, 0], [278, 0], [290, 0], [272, 1], [284, 1], [278, 2]];
const lata = (x, y, rot, c) => { x = ri(x); y = ri(y); if (Math.floor(rot) % 2) { R.rect(x - 4, y - 3, x + 4, y + 1, K); R.rect(x - 3, y - 2, x + 3, y, c); R.rect(x - 1, y - 2, x, y, hex('#e8e8f0')); } else { R.rect(x - 3, y - 8, x + 3, y, K); R.rect(x - 2, y - 7, x + 2, y - 1, c); R.rect(x - 2, y - 5, x + 2, y - 4, hex('#e8e8f0')); R.pset(x - 2, y - 7, hex('#d8d8e0')); } };
const farola = (x, t) => { R.rect(x - 1, 96, x + 1, 158, K); R.rect(x - 3, 154, x + 3, 158, K); R.poligono([[x - 5, 82], [x + 5, 82], [x + 3, 94], [x - 3, 94]], K); const f = 0.85 + Math.sin(t * 11 + x) * 0.1; R.rect(x - 3, 84, x + 3, 92, mez(hex('#f8c860'), BLANCO, f - 0.75)); R.rect(x - 6, 80, x + 6, 82, K); R.pset(x, 79, K);
  luz(x, 88, 30, hex('#ffd890'), 0.3 * f, 30); for (let k = 0; k < 6; k++) R.pset(x - 3 + k, 172 + (k % 2), dz(x + k, 172, 0.6 + Math.sin(t * 3 + k) * 0.3) ? hex('#a88a5a') : hex('#4a4450')); };
const b3 = (t) => {
  const LLEGA = ⟨10.54⟩, LANZA = ⟨11.82⟩, CHOCA = ⟨12.58⟩, ENERGIA = ⟨13.60⟩;
  R.copiar(fijo('calle', pintaCalle));
  // estrellas y nubes a tres velocidades por el cielo (solo donde se ve el cielo); un murciélago
  for (let k = 0; k < 26; k++) { const x = ri(H(k, 4) * 270), y = ri(H(k, 5) * 60) + 18; if (CALLE.m[y * 320 + x] && Math.sin(t * 2.5 + k * 1.7) > -0.2) R.pset(x, y, hex('#e8e8ff')); }
  for (const [x0, y, w, v, c] of [[30, 30, 22, 1.2, [hex('#2a2a5a'), hex('#363670'), hex('#46467e')]], [150, 18, 16, 2.1, [hex('#2e2a58'), hex('#3a346a'), hex('#4a4280')]], [240, 44, 18, 3.4, [hex('#32305e'), hex('#403c74'), hex('#524c88')]]]) nubeM(CALLE.m, ((x0 + t * v) % 380) - 30, y, w, c);
  // las farolas, el trompetista con sus notas
  farola(34, t); farola(228, t);
  const LAT = [hex('#e84a3a'), hex('#3a8ae8'), hex('#5ac85a'), hex('#e8c040'), hex('#c84ae8'), hex('#e87a3a')];
  const susto = t > CHOCA && t < CHOCA + 0.9;
  const M = R.actor(EL.musico, 168, 150, t, { dir: -1, sostiene: susto ? undefined : [160, 133], sorpresa: susto });
  if (!susto) { const [mx, my] = M.mano; R.linea(mx, my, mx - 9, my - 1, hex('#e8c040')); R.linea(mx, my + 1, mx - 9, my, hex('#c8a030')); R.poligono([[mx - 9, my - 3], [mx - 14, my - 5], [mx - 14, my + 4], [mx - 9, my + 2]], hex('#f8d040')); R.linea(mx - 14, my - 5, mx - 14, my + 4, K);
    for (let k = 0; k < 3; k++) { const u = (t * 0.7 + k / 3) % 1, nx = ri(mx - 16 - u * 20 + Math.sin(t * 3 + k) * 3), ny = ri(my - 4 - u * 22); if (dz(k, ri(u * 5), 1 - u * 0.8)) { R.rect(nx, ny, nx + 1, ny + 1, hex('#f8e8a0')); R.linea(nx + 1, ny - 5, nx + 1, ny, hex('#f8e8a0')); R.pset(nx + 2, ny - 5, hex('#f8e8a0')); } } }
  // el gato en el barril: salta en el estallido y vuelve
  const g = tramo(t, CHOCA + 0.05, CHOCA + 0.7), gy = 119 - Math.sin(g * Math.PI) * 14, GA = hex('#2a2a32');
  R.rect(304, ri(gy) - 6, 314, ri(gy), GA); R.rect(312, ri(gy) - 9, 316, ri(gy) - 5, GA); R.pset(312, ri(gy) - 10, GA); R.pset(316, ri(gy) - 10, GA); R.pset(313, ri(gy) - 7, g > 0 && g < 1 ? hex('#f8f040') : hex('#a8c840')); R.linea(304, ri(gy) - 4, 300, ri(gy) - 8 + ri(Math.sin(t * 3) * 2), GA);
  // las latas: en su pila hasta el choque, luego vuelan y ruedan
  const ch = t - CHOCA;
  LATAS.forEach(([x, f], i) => { const y0 = 131 - f * 9, c = LAT[i];
    if (ch < 0) { lata(x, y0, 0, c); return; }
    const vx = (x - 270) * 2.2 + 18 + i * 5, vy = -40 - f * 12 - H(i, 3) * 20, tt = Math.min(ch, 1.6), y = y0 + vy * tt + 120 * tt * tt;
    const suelo = 156 + (i % 3) * 3; lata(Math.min(318, x + vx * tt), Math.min(suelo, y), ch * (6 + i), c); });
  // Gambito: entra, se planta, lanza en «throws»; la carta gira y vuela; el estallido rosa en «charged»
  const u = tramo(t, P3 + 0.1, LLEGA), gx = ri(lerp(-14, 52, u)), lanza = t > LANZA - 0.25 && t < LANZA + 0.35;
  sombra(gx + 8, 158, 8, 0.3);
  R.actor(EL.gambito, gx, 158, t, { dir: 1, anda: u > 0 && u < 1, dedo: lanza, sonrisa: t > ENERGIA, habla: t > LLEGA && t < LANZA - 0.3 && labios(t) });
  const v = tramo(t, LANZA, CHOCA);
  if (v > 0 && v < 1) { const x = lerp(66, 278, v), y = lerp(132, 116, v) - Math.sin(v * Math.PI) * 20;
    for (let k = 1; k < 9; k++) { const w = v - k * 0.025; if (w < 0) break; const tx = lerp(66, 278, w), ty = lerp(132, 116, w) - Math.sin(w * Math.PI) * 20; if (dz(ri(tx), ri(ty), 1 - k / 9)) { R.pset(ri(tx), ri(ty), hex('#ff6ad0')); R.pset(ri(tx), ri(ty) + 1, hex('#e83aa8')); } }
    luz(x, y, 18, hex('#ff8ad8'), 0.35, 14); carta(x, y, t * 14, 1); }
  const e = tramo(t, CHOCA, CHOCA + 0.7); if (e > 0 && e < 1) { luz(278, 122, 50, hex('#ff6ad0'), 0.55 * (1 - e), 40); aros(278, 122, e, 4, 34, hex('#ff8ad8'), 3, 0.8); destello(278, 122, ri(10 * (1 - e)) + 2, hex('#ff6ad0'));
    for (let k = 0; k < 10; k++) { const a = k * 0.63, r = 6 + e * 26; R.pset(ri(278 + Math.cos(a) * r), ri(122 + Math.sin(a) * r * 0.8), k % 2 ? hex('#ffd0f0') : hex('#ff6ad0')); } }
  // en «energy», la carta nueva en la mano, que late
  if (t > ENERGIA) { const pl = tramo(t, ENERGIA, ENERGIA + 0.3); destello(gx + 17, 136, ri(3 * pl) + 1, hex('#ff8ad8')); }
};

// ═══ 4 · EL VACÍO (del 19, 'vacio' general): Gambito, Deadpool y Lobezno; el portal se cierra detrás; en «2024» el año;
//     Deadpool saluda en «Deadpool», Lobezno saca las garras en «Wolverine»; en «accent» Gambito habla y le sale un
//     bocadillo de garabatos enredados; en «thick» a los otros dos les sale un «?» ═══
const b4 = (t) => {
  const ANO = ⟨15.14⟩, DP = ⟨16.26⟩, LOB = ⟨17.18⟩, ACENTO = ⟨18.02⟩, ESPESO = ⟨19.24⟩;
  D19.vacio(R, t, { camara: 'general', portal: 1 - tramo(t, P4 + 0.5, P4 + 1.3), portalEn: [196, 136] });
  const u = tramo(t, P4, P4 + 0.8);
  R.actor(EL.gambito, 112, 160, t, { dir: 1, habla: t > ACENTO && labios(t), sonrisa: t < ACENTO, dedo: t > ACENTO && t < ACENTO + 0.8 });
  R.actor(EL.deadpool, ri(lerp(188, 146, u)), 160, t, { dir: -1, anda: u > 0 && u < 1, dedo: t > DP && t < DP + 0.9, salto: t > DP && t < DP + 0.5 ? ri(Math.sin(tramo(t, DP, DP + 0.5) * Math.PI) * 5) : 0 });
  R.actor(EL.lobezno, ri(lerp(196, 172, tramo(t, P4 + 0.2, P4 + 1))), 160, t, { dir: -1, anda: t > P4 + 0.2 && t < P4 + 1, enfado: t > LOB });
  if (t > LOB && t < LOB + 0.4) destello(176, 146, 3, hex('#e8e8f0'));
  // el bocadillo de garabatos enredados (sin letras)
  const b = tramo(t, ACENTO, ACENTO + 0.35); if (b > 0) { const w = ri(58 * ease(b)), x0 = 120 - ri(w / 2) + 8; bocadillo(x0, 78, x0 + w, 114, 124, 128); if (b > 0.6) { garabatos(x0 + 5, 86, w - 10, 4, 0, hex('#3a3a4a')); for (let k = 0; k < 3; k++) R.pset(x0 + 8 + k * 17, 84 + (k % 2) * 18, hex('#e84a6a')); } }
  if (t > ESPESO) { R.bocadillo(155, 134, { icono: '?' }); if (t > ESPESO + 0.25) R.bocadillo(181, 134, { icono: '?' }); }
  const e = tramo(t, ANO, ANO + 0.3); if (e > 0) { R.numero('2024', 226, ri(lerp(70, 60, ease(e))), { tam: 16, centro: true }); if (e < 1) destello(250, 50, 4, hex('#f8d040')); }
};

// ═══ 5 · EL PLATÓ (del 41, 'plato' general): un técnico enseña a Gambito el cartel de garabatos y se ríe en «joke»; en
//     «directors» el director se levanta y señala; en «serious» los garabatos se enderezan en rayas limpias y Gambito
//     se pone serio; en «tone» la claqueta da el golpe ═══
const b5 = (t) => {
  const RIE = ⟨20.22⟩, DIRECTOR = ⟨21.72⟩, SERIO = ⟨24.00⟩, TONO = ⟨24.44⟩;
  DD.plato(R, t, {});
  // el cartel de garabatos, en su palo; el técnico lo sostiene
  const rie = t > RIE && t < RIE + 1.1, rec = tramo(t, ⟨23.36⟩, SERIO);
  const C = R.actor(EL.tecnico, 98, 162, t, { dir: 1, sostiene: [116, 138], sonrisa: rie || t < RIE, salto: rie && Math.floor(t * 8) % 2 ? 1 : 0, sorpresa: rec > 0 && rec < 1 });
  const [mx, my] = C.mano; R.rect(mx, my - 22, mx + 1, my, hex('#8a6a4a'));
  caja(mx - 18, my - 44, mx + 20, my - 20, hex('#fbf8ee')); R.rect(mx - 17, my - 43, mx + 19, my - 43, hex('#d8d0c0'));
  garabatos(mx - 14, my - 38, 30, 3, rec, rec < 1 ? hex('#4a4a5a') : hex('#2a2a3a'), 6); if (rec > 0 && rec < 1) destello(mx + 1, my - 32, ri(5 * Math.sin(rec * Math.PI)) + 1, hex('#f8e070'));
  // el director (en la silla, se levanta y señala)
  const lev = tramo(t, DIRECTOR, DIRECTOR + 0.4);
  R.actor(EL.directorCine, 150, ri(lerp(156, 162, lev)), t, { dir: 1, dedo: t > ⟨22.08⟩ && t < SERIO + 0.4, habla: lev > 0 && labios(t), enfado: t > ⟨23.36⟩ && t < TONO });
  // Gambito en su marca
  R.rect(186, 161, 204, 161, hex('#e8c040')); R.linea(190, 159, 200, 163, hex('#e8c040')); R.linea(190, 163, 200, 159, hex('#e8c040'));
  R.actor(EL.gambito, 188, 160, t, { dir: -1, sonrisa: t < SERIO - 0.2, enfado: t > SERIO, sorpresa: t > SERIO - 0.2 && t < SERIO });
  // el claquetista: la claqueta en la mano, se cierra en «tone»
  const K2 = R.actor(EL.camarografo, 58, 170, t, { dir: 1, sostiene: [76, 150] }); const [cx, cy] = K2.mano;
  const cierra = t < TONO - 0.5 ? 0 : t < TONO ? tramo(t, TONO - 0.5, TONO - 0.4) : 1 - tramo(t, TONO, TONO + 0.05);
  caja(cx - 1, cy - 8, cx + 15, cy + 2, hex('#2a2a32')); for (let k = 0; k < 3; k++) R.linea(cx + 2, cy - 4 + k * 2, cx + 12, cy - 4 + k * 2, hex('#e8e8f0'));
  const ang = cierra > 0 ? -0.5 : 0; for (let i = 0; i <= 16; i++) { const x = cx + Math.cos(ang) * i, y = cy - 9 + Math.sin(ang) * i; R.rect(ri(x), ri(y) - 1, ri(x), ri(y) + 1, Math.floor(i / 3) % 2 ? BLANCO : K); }
  if (t > TONO && t < TONO + 0.25) destello(cx + 8, cy - 10, 5, hex('#f8f0a0'));
  DD.platoDelante(R, t, {});
};

// ═══ 6 · EL PASILLO DE CAMERINOS (fondo local): Mística camina hacia la puerta de la estrella; en «Nightcrawler» Rondador
//     aparece a su lado en una nube morada; van juntos y en «makeup chair» la puerta se abre con su luz y entran ═══
const pintaCamerinos = () => {
  // techo con tuberías y bandejas de cables
  for (let y = 0; y < 22; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y === 21 ? hex('#101418') : H(x >> 3, y >> 1, 3) < 0.15 ? hex('#22282e') : hex('#1c2228'));
  R.rect(0, 6, 270, 8, hex('#5a6470')); R.rect(0, 6, 270, 6, hex('#8a94a0')); for (let x = 20; x < 270; x += 40) R.rect(x, 4, x + 2, 9, hex('#3a4450'));
  R.rect(0, 13, 250, 15, hex('#8a4a3a')); R.rect(0, 13, 250, 13, hex('#b06a5a')); for (let x = 10; x < 250; x += 50) { R.rect(x, 11, x + 1, 16, K); }
  for (const x of [60, 160]) { caja(x - 14, 17, x + 14, 21, hex('#e8eef4')); }
  // pared de bloques pintados, con el zócalo oscuro
  for (let y = 22; y < 136; y++) for (let x = 0; x < 320; x++) { const fy = (y - 22) % 8, fx = (x + (((y - 22) >> 3) % 2) * 8) % 16; let c = fy === 0 || fx === 0 ? hex('#4a5866') : H(x >> 2, y >> 2, 5) < 0.12 ? hex('#647484') : hex('#6a7a8a');
    if (y >= 112) c = fy === 0 || fx === 0 ? hex('#26303a') : hex('#34404c'); if (y === 111) c = hex('#c8a040'); R.pset(x, y, c); }
  for (let y = 22; y < 60; y++) for (let x = 274; x < 320; x++) R.pset(x, y, mez(R.pget(x, y), hex('#5e6e7e'), 0.6));   // la esquina de Atom, lisa
  // tres puertas de camerino con su estrella y la tira de bombillas encima
  const puerta = (x0, grande) => { caja(x0 - 2, 66, x0 + 30, 136, hex('#2a2a32')); R.rect(x0, 68, x0 + 28, 136, hex('#8a4a3a')); R.rect(x0 + 3, 72, x0 + 25, 98, hex('#7a3e30')); R.rect(x0 + 3, 104, x0 + 25, 132, hex('#7a3e30')); R.rect(x0 + 24, 100, x0 + 26, 102, hex('#e8c860'));
    const cx = x0 + 14, cy = 85, r = grande ? 7 : 5, P = []; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.45 : r; P.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
    R.poligono(P.map(([x, y]) => [x + 1, y + 1]), K); R.poligono(P, hex('#f8d040')); R.pset(cx - 1, cy - 2, hex('#fff6c0')); R.rect(x0 - 2, 58, x0 + 30, 61, K); };
  puerta(30, false); puerta(132, false); puerta(238, true);
  // el tablón, el extintor, el burro de vestuario, las cajas de transporte y la fuente de agua
  caja(76, 52, 120, 88, hex('#b08a5a')); for (const [x, y, w, h, c] of [[80, 56, 12, 14, '#f2ece0'], [96, 58, 10, 12, '#f8e8a0'], [108, 55, 9, 15, '#d8e8f8'], [82, 74, 16, 10, '#f8d0d8'], [102, 74, 14, 11, '#f2ece0']]) { R.rect(x, y, x + w, y + h, hex(c)); rayas(x + 2, y + 3, x + w - 2, y + h - 2, hex('#8a8a96')); R.pset(x + ri(w / 2), y + 1, hex('#e84a4a')); }
  R.rect(124, 96, 129, 112, K); R.rect(125, 97, 128, 111, hex('#d83a3a')); R.rect(125, 99, 128, 100, hex('#f2ece0')); R.rect(126, 93, 127, 96, K);
  R.rect(176, 72, 228, 73, hex('#8a8a96')); R.rect(178, 73, 179, 136, hex('#8a8a96')); R.rect(225, 73, 226, 136, hex('#8a8a96')); R.rect(174, 134, 230, 136, K);
  for (let k = 0; k < 9; k++) { const x = 181 + k * 5, c = [hex('#3a5a9a'), hex('#9a3a5a'), hex('#e8e0d0'), hex('#2a2a32'), hex('#5a8a5a'), hex('#c8a040'), hex('#6a4a8a'), hex('#a8a8b8'), hex('#8a2a2a')][k]; R.linea(x + 2, 74, x + 2, 76, K); R.rect(x, 77, x + 4, 108 + (k % 3) * 6, K); R.rect(x + 1, 78, x + 3, 107 + (k % 3) * 6, c); }
  for (const [x, y, w, h] of [[278, 104, 40, 32], [284, 80, 32, 24]]) { caja(x, y, x + w, y + h, hex('#2a2a32')); R.rect(x + 1, y + 1, x + w - 1, y + 2, hex('#5a5a68')); for (const cx of [x + 2, x + w - 4]) R.rect(cx, y + 2, cx + 2, y + h - 2, hex('#8a8a96')); R.numero(String(x === 278 ? 7 : 12), x + ri(w / 2), y + ri(h / 2) + 4, { centro: true, color: hex('#e8e8f0'), sombra: false }); }
  // el suelo de hormigón pulido con cinta en el suelo y un cable
  for (let y = 136; y < 180; y++) for (let x = 0; x < 320; x++) { let c = H(x >> 2, y >> 1, 7) < 0.15 ? hex('#5a5e66') : hex('#62666e'); if (((x * 3 + y * 5) % 97) < 2) c = hex('#787c84'); R.pset(x, y, c); }
  for (const [x0, y0] of [[40, 150], [150, 162], [250, 148]]) { R.rect(x0, y0, x0 + 8, y0 + 1, hex('#e8c040')); R.rect(x0, y0, x0 + 1, y0 + 5, hex('#e8c040')); }
  R.linea(0, 170, 120, 166, K); R.linea(120, 166, 320, 172, K); for (let x = 30; x < 320; x += 60) R.rect(x, 166 + ri((x - 120) * 0.02), x + 5, 170 + ri((x - 120) * 0.02), hex('#3a3a44'));
};
const b6 = (t) => {
  const RON = ⟨26.20⟩, SILLA = ⟨29.26⟩;
  R.copiar(fijo('camerinos', pintaCamerinos));
  // los reflejos de las bombillas encima de las puertas, que titilan; y en el suelo
  for (const x0 of [30, 132, 238]) for (let k = 0; k < 6; k++) { const x = x0 + 2 + k * 5, on = Math.sin(t * 5 + k * 1.7 + x0) > -0.7; R.rect(x, 62, x + 2, 64, K); R.pset(x + 1, 63, on ? hex('#fff6c0') : hex('#8a7a50')); if (on) R.pset(x + 1, 140 + (k % 2), hex('#7e8088')); }
  for (const x of [60, 160]) luz(x, 30, 50, hex('#e8f4ff'), 0.12, 20);
  // un técnico pasa al fondo con un rollo de cable (por detrás)
  const ex = ri(lerp(34, 196, tramo(t, P6, P7))), Tc = R.actor(EL.tecnico, ex, 140, t, { dir: 1, anda: true, sostiene: true }); { const [hx, hy] = Tc.mano; R.disco(hx + 2, hy, 4, K); R.disco(hx + 2, hy, 3, hex('#e8a030')); R.disco(hx + 2, hy, 1, K); R.pset(hx, hy - 2, hex('#f8c860')); }
  // la puerta grande se abre en «makeup chair»: el camerino con su espejo de bombillas
  const a = tramo(t, SILLA - 0.2, SILLA + 0.4), lw = ri(28 * (1 - 0.8 * a));
  if (a > 0) { for (let y = 69; y <= 135; y++) for (let x = 239 + lw; x <= 265; x++) R.pset(x, y, y > 124 ? hex('#c8b090') : hex('#f2e2b8')); for (let x = 242 + lw; x < 264; x += 4) { R.rect(x, 78, x + 1, 79, hex('#fff6c0')); }
    R.rect(244, 82, 262, 104, hex('#a8c0d0')); R.rect(250, 108, 258, 128, hex('#2a2a32')); luz(252, 150, 30, hex('#ffe0a0'), 0.3, 12); }
  // Mística camina; Rondador aparece en su nube morada y camina a su lado; los dos entran por la puerta
  const mu = tramo(t, P6 + 0.1, SILLA + 0.3), mx = lerp(18, 236, mu), ent = tramo(t, SILLA + 0.3, SILLA + 0.9);
  const ru = tramo(t, RON + 0.15, SILLA + 0.5), rx = lerp(92, 226, ru), en2 = tramo(t, SILLA + 0.5, SILLA + 1.0);
  const dibR = () => { if (t > RON + 0.12) R.actor(EL.rondador, ri(rx), ri(152 - en2 * 14), t, { dir: 1, anda: (ru > 0 && ru < 1) || (en2 > 0 && en2 < 1), sonrisa: t > RON + 0.5, sorpresa: t < RON + 0.5 }); };
  const dibM = () => R.actor(EL.mistica, ri(mx + ent * 8), ri(156 - ent * 18), t, { dir: 1, anda: (mu > 0 && mu < 1) || (ent > 0 && ent < 1), habla: t > RON + 0.7 && t < SILLA - 0.6 && labios(t), sonrisa: t > RON + 0.4 });
  if (en2 > 0) dentro([239 + lw, 0, 265, 136], dibR); else dibR();
  if (ent > 0) dentro([239 + lw, 0, 265, 137], dibM); else dibM();
  if (a > 0) { R.poligono([[238, 68], [238 + lw, 68 + ri(a * 4)], [238 + lw, 136 - ri(a * 3)], [238, 136]], hex('#8a4a3a')); R.linea(238 + lw, 68 + ri(a * 4), 238 + lw, 136 - ri(a * 3), K); if (lw > 10) R.rect(241, 74, 238 + lw - 3, 98, hex('#7a3e30')); }
  bamf(104, 140, tramo(t, RON, RON + 1.1), 1);
  // un rodapié de luz en el suelo, delante: un carrito de vestuario pasa al final (de derecha a izquierda)
  const cv = tramo(t, P7 - 1.6, P7 + 0.2); if (cv > 0 && cv < 1) { const x = ri(lerp(330, 150, cv)); R.rect(x, 128, x + 44, 129, hex('#8a8a96')); for (let k = 0; k < 7; k++) { R.rect(x + 3 + k * 6, 130, x + 7 + k * 6, 164, K); R.rect(x + 4 + k * 6, 131, x + 6 + k * 6, 163, [hex('#8a2a3a'), hex('#2a4a8a'), hex('#e8e0d0'), hex('#3a6a3a'), hex('#c8a040'), hex('#5a3a7a'), hex('#2a2a32')][k]); } R.rect(x, 166, x + 44, 168, K); R.disco(x + 4, 172, 3, K); R.disco(x + 40, 172, 3, K); }
};

// ═══ 7 · LA CARAVANA DE MAQUILLAJE DE 2003, POR FUERA, AL AMANECER (fondo local): Rondador cruza el aparcamiento del
//     rodaje y sube los escalones; la maquilladora abre y le hace pasar en «X2»; en «2003» sale el año sobre la caravana;
//     él entra y la puerta se cierra ═══
const ALBA = { m: null };
const pintaAlba = () => {
  const m = new Uint8Array(320 * 180); ALBA.m = m; const CS = [hex('#3a4a8a'), hex('#6a5a9a'), hex('#c87a8a'), hex('#f0a070'), hex('#f8c890')];
  for (let y = 0; y < 106; y++) for (let x = 0; x < 320; x++) { m[y * 320 + x] = 1; const v = y / 106 * 4, i = Math.min(3, Math.floor(v)); R.pset(x, y, dz(x, y, v - i) ? CS[i + 1] : CS[i]); }
  for (let y = 0; y < 48; y++) for (let x = 268; x < 320; x++) m[y * 320 + x] = 0;   // la esquina de Atom: sin nubes
  R.disco(244, 100, 10, hex('#fff0c0')); for (let k = 0; k < 6; k++) R.linea(244 + ri(Math.cos(k) * 12), 100 + ri(Math.sin(k) * 12), 244 + ri(Math.cos(k) * 16), 100 + ri(Math.sin(k) * 16), hex('#f8d8a0'));
  // los platós al fondo: naves grandes de tejado curvo con el portón numerado
  const nave = (x0, x1, top, c, cs) => { for (let y = top; y < 112; y++) for (let x = x0; x <= x1; x++) { const curva = top + ((x - (x0 + x1) / 2) / ((x1 - x0) / 2)) ** 2 * 10; if (y < curva) continue; m[y * 320 + x] = 0; R.pset(x, y, x % 6 === 0 ? cs : c); } };
  nave(0, 92, 62, hex('#8a8aa0'), hex('#7a7a90')); nave(96, 200, 70, hex('#9a96a8'), hex('#8a8698')); nave(204, 319, 76, hex('#8a8aa0'), hex('#7a7a90'));
  for (const [x, n] of [[30, 7], [134, 8], [250, 9]]) { caja(x, 84, x + 30, 111, hex('#6a6a7a')); for (let y = 87; y < 111; y += 3) R.linea(x + 1, y, x + 29, y, hex('#5a5a6a')); R.numero(String(n), x + 15, 80, { centro: true, color: hex('#f8e8c0'), sombra: false }); }
  // la torre de luces (a la izquierda) y el asfalto del aparcamiento con charcos
  for (let y = 40; y < 112; y++) { R.pset(10, y, K); R.pset(18, y, K); if (y % 6 === 0) R.linea(10, y, 18, y + 6, K); } R.rect(6, 34, 22, 40, K); for (let k = 0; k < 3; k++) R.rect(8 + k * 5, 35, 10 + k * 5, 38, hex('#fff0c0'));
  for (let y = 112; y < 180; y++) for (let x = 0; x < 320; x++) { let c = H(x >> 1, y >> 1, 3) < 0.12 ? hex('#4a4a54') : hex('#54545e'); if (H(x >> 4, y >> 2, 8) < 0.05) c = hex('#3e3e48'); R.pset(x, y, c); }
  for (const [cx, cy, rx] of [[60, 168, 26], [290, 160, 18]]) for (let y = cy - 4; y <= cy + 4; y++) for (let x = cx - rx; x <= cx + rx; x++) if (((x - cx) / rx) ** 2 + ((y - cy) / 4) ** 2 < 1) R.pset(x, y, dz(x, y, 0.5) ? hex('#d8a090') : hex('#8a7aa0'));
  for (let x = 0; x < 320; x += 40) R.rect(x, 176, x + 24, 177, hex('#d8d0b0'));
  // la caravana: aluminio blanco con nervios, ventanas con estor, el tejadillo y el aire acondicionado
  R.rect(92, 64, 262, 140, K); R.rect(94, 66, 260, 138, hex('#eeeae0')); for (let x = 98; x < 260; x += 6) R.linea(x, 70, x, 132, hex('#d8d4c8')); R.rect(94, 66, 260, 68, BLANCO); R.rect(94, 130, 260, 138, hex('#c8c4b8'));
  R.rect(94, 100, 260, 103, hex('#3a6ac8')); R.rect(94, 104, 260, 105, hex('#c83a3a'));
  caja(150, 56, 178, 66, hex('#c8c8d0')); for (let x = 154; x < 176; x += 3) R.linea(x, 58, x, 64, hex('#8a8a96'));
  for (const x of [104, 128, 206, 232]) { caja(x, 76, x + 18, 94, hex('#f8d890')); for (let y = 78; y < 90; y += 2) R.linea(x + 1, y, x + 17, y, hex('#e8c070')); }
  R.rect(80, 120, 92, 132, K); R.linea(70, 132, 92, 122, hex('#5a5a68')); R.linea(70, 132, 92, 130, hex('#5a5a68'));   // el enganche
  R.rect(110, 136, 128, 146, K); R.disco(119, 144, 6, K); R.disco(119, 144, 3, hex('#5a5a68')); R.rect(222, 136, 240, 146, K); R.disco(231, 144, 6, K); R.disco(231, 144, 3, hex('#5a5a68'));
  // la puerta (hueco x 166–186, y 80–134) y los escalones de chapa
  R.rect(165, 79, 187, 135, K); R.rect(166, 80, 186, 134, hex('#e2ded2')); R.rect(169, 84, 183, 98, hex('#a8c8d8')); R.rect(184, 106, 185, 108, hex('#8a8a96'));
  for (let k = 0; k < 3; k++) { R.rect(162 - k * 2, 135 + k * 5, 190 + k * 2, 137 + k * 5, hex('#a8a8b4')); R.rect(162 - k * 2, 137 + k * 5, 190 + k * 2, 137 + k * 5, K); }
  // el generador y la mesa del catering con la cafetera
  caja(24, 124, 70, 150, hex('#e8c040')); R.rect(28, 128, 52, 140, hex('#3a3a44')); for (let y = 130; y < 140; y += 2) R.linea(29, y, 51, y, hex('#5a5a68')); R.rect(58, 116, 62, 124, K); R.disco(32, 152, 3, K); R.disco(62, 152, 3, K);
  caja(266, 128, 318, 132, hex('#f2ece0')); R.rect(268, 132, 269, 152, K); R.rect(315, 132, 316, 152, K); caja(276, 110, 288, 128, hex('#c8c8d4')); R.rect(286, 120, 290, 121, K);
  for (let k = 0; k < 3; k++) taza(298 + k * 6, 128, 0); R.rect(304, 122, 316, 128, hex('#f8e0a0')); for (let k = 0; k < 3; k++) R.disco(307 + k * 4, 124, 1, hex('#c87a4a'));
  R.linea(70, 140, 92, 150, K); R.linea(92, 150, 160, 152, K);   // el cable
};
const b7 = (t) => {
  const SUBE = ⟨32.10⟩, ABRE = ⟨32.70⟩, X2 = ⟨33.06⟩, ANO = ⟨33.80⟩, ENTRA = ⟨34.30⟩;
  R.copiar(fijo('alba', pintaAlba));
  for (const [x0, y, w, v, c] of [[20, 26, 24, 1.4, [hex('#b86a7a'), hex('#d88a8a'), hex('#f8b8a0')]], [150, 14, 18, 2.4, [hex('#8a6a9a'), hex('#a87aa0'), hex('#c89ab0')]], [250, 40, 20, 3.4, [hex('#c87a7a'), hex('#e89a8a'), hex('#f8c0a0')]]]) nubeM(ALBA.m, ((x0 + t * v) % 380) - 30, y, w, c);
  for (let k = 0; k < 4; k++) pajaro(((k * 70 + t * (14 + k * 3)) % 360) - 20, 50 + k * 6 + Math.sin(t + k) * 2, t, k, hex('#3a2a4a'));
  // el humo del generador, el vapor de la cafetera, la luz de la torre que parpadea
  for (let k = 0; k < 5; k++) { const u = (t * 0.4 + k / 5) % 1; bola(60 + u * 10 + Math.sin(t + k) * 2, 112 - u * 30, 2 + u * 3, hex('#9a9aa8'), 1 - u); }
  vapor(282, 108, t, 3, 14);
  if (Math.sin(t * 6) > 0) R.rect(20, 35, 21, 37, hex('#ff5a5a'));
  // la puerta se abre; la maquilladora asoma y le hace pasar
  const a = tramo(t, ABRE, ABRE + 0.4) - tramo(t, ENTRA + 0.6, ENTRA + 0.9);
  if (a > 0) { R.rect(166, 80, 186, 134, hex('#f8d890')); R.rect(166, 80, 186, 82, hex('#fff0c0')); luz(176, 140, 22, hex('#ffe0a0'), 0.35, 10);
    dentro([166, 80, 186, 134], () => R.actor(QE.maquilladoraQE, 172, 134, t, { dir: -1, dedo: t > X2 && t < X2 + 1, sonrisa: true })); }
  // Rondador: cruza el aparcamiento, sube los escalones y entra
  const u = tramo(t, P7 + 0.1, SUBE), s = tramo(t, SUBE, ENTRA), ent = tramo(t, ENTRA, ENTRA + 0.5);
  const rx = s > 0 ? lerp(208, 174, s) : lerp(330, 208, u), ry = s > 0 ? 152 - Math.floor(s * 3) * 5 - (Math.sin(s * 3 * Math.PI) > 0.4 ? 2 : 0) : 152;
  const dib = () => R.actor(EL.rondador, ri(rx - ent * 2), ri(ry - ent * 2), t, { dir: -1, anda: (u > 0 && u < 1) || (s > 0 && s < 1), sonrisa: t > X2 });
  if (ent > 0 && ent < 1) dentro([166, 0, 186, 134], dib); else if (ent === 0) { sombra(rx + 8, ry, 7, 0.25); dib(); }
  if (a > 0 && a < 1) { const lw = ri(20 * (1 - a)); R.rect(166, 80, 166 + lw, 134, hex('#e2ded2')); R.linea(166 + lw, 80, 166 + lw, 134, K); }
  const e = tramo(t, ANO, ANO + 0.3); if (e > 0) { R.numero('2003', 176, ri(lerp(54, 46, ease(e))), { tam: 16, centro: true }); if (e < 1) destello(200, 34, 4, hex('#f8d040')); }
};

// ═══ 8 · DENTRO DE LA CARAVANA, 2003 (fondo local): Rondador en el sillón y la maquilladora le pinta a mano; el reloj de
//     la pared da cinco vueltas deprisa, la ventana pasa del día a la noche y de vuelta, se amontonan los vasos de café;
//     en «five hours» salta el 5; desde «tattoos» los tatuajes aparecen uno a uno con cada toque del pincel ═══
const pintaCaravana = () => {
  for (let y = 0; y < 10; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y === 9 ? hex('#a8a090') : (x % 40) < 2 ? hex('#c8c0b0') : hex('#e0d8c8'));
  for (let y = 10; y < 118; y++) for (let x = 0; x < 320; x++) { const g = x % 12; R.pset(x, y, g === 0 ? hex('#5a3e24') : g === 1 ? hex('#a07a54') : H(x >> 1, y >> 3, 4) < 0.15 ? hex('#7e5a3a') : hex('#8a6644')); }
  for (let y = 10; y < 50; y++) for (let x = 274; x < 320; x++) R.pset(x, y, mez(R.pget(x, y), hex('#86623e'), 0.7));   // la esquina de Atom, tranquila
  // el espejo de bombillas
  caja(36, 26, 198, 98, hex('#c8a040')); R.rect(42, 32, 192, 92, hex('#7a8a9a')); for (let y = 32; y < 93; y++) for (let x = 42; x < 193; x++) if ((x + y) % 23 < 2) R.pset(x, y, hex('#9aaaba'));
  R.rect(60, 50, 96, 92, hex('#6a7888')); R.rect(150, 40, 170, 92, hex('#5a6878'));
  for (let x = 44; x < 192; x += 12) { R.disco(x, 29, 2, K); R.disco(x, 29, 1, hex('#fff6c0')); }
  for (let y = 40; y < 92; y += 12) for (const x of [39, 195]) { R.disco(x, y, 2, K); R.disco(x, y, 1, hex('#fff6c0')); }
  for (const [x, y, c] of [[48, 36, '#f8d0d8'], [176, 36, '#d8e8f8']]) { R.rect(x, y, x + 10, y + 13, K); R.rect(x + 1, y + 1, x + 9, y + 12, hex(c)); R.rect(x + 2, y + 6, x + 8, y + 11, hex('#8ab07a')); R.disco(x + 5, y + 4, 2, hex('#f8e070')); }   // dos postales en el marco
  // la encimera con los botes de pintura azul, las brochas y la cabeza de porexpán
  R.rect(30, 98, 206, 104, hex('#e8e0d0')); R.rect(30, 104, 206, 117, hex('#6a4a2a')); R.rect(30, 98, 206, 98, BLANCO); for (let x = 34; x < 204; x += 34) R.rect(x, 107, x + 30, 115, hex('#5a3e24'));
  for (const [x, c] of [[120, '#2a3a8a'], [128, '#3a4ab0'], [136, '#1e2a6a']]) { R.rect(x, 91, x + 5, 98, K); R.rect(x + 1, 92, x + 4, 97, hex(c)); R.rect(x, 90, x + 5, 91, hex('#e8e8f0')); }
  R.rect(146, 86, 149, 98, K); R.rect(147, 82, 148, 86, hex('#c8a060')); R.rect(152, 84, 155, 98, K); R.rect(153, 80, 154, 84, hex('#2a2a32'));
  R.disco(180, 88, 6, K); R.disco(180, 88, 5, hex('#eeeae0')); R.rect(178, 94, 182, 98, hex('#d8d4cc')); R.disco(180, 84, 5, hex('#2a2a3a'));
  // el teléfono de tapa de 2003 y un discman
  R.rect(102, 94, 110, 98, K); R.rect(103, 95, 109, 97, hex('#8a8a96')); R.pset(104, 95, hex('#5ac8e8')); R.disco(194, 95, 3, K); R.disco(194, 95, 2, hex('#c8c8d4'));
  // la plantilla de tatuajes en la pared (las curvas se tachan en el plano) y la ventana (el hueco lo pinta el plano)
  caja(206, 22, 236, 62, hex('#f8f4e8')); R.rect(219, 19, 223, 23, hex('#e84a4a'));
  caja(282, 54, 316, 98, hex('#d8d0c0')); R.rect(285, 57, 313, 95, 0);
  // la tele de tubo en su soporte
  caja(240, 86, 276, 114, hex('#3a3a44')); R.rect(244, 90, 266, 108, hex('#1e2a3a')); R.disco(270, 96, 1, hex('#8a8a96')); R.disco(270, 102, 1, hex('#8a8a96')); R.rect(254, 114, 262, 118, K);
  // el suelo de linóleo a cuadritos
  for (let y = 118; y < 180; y++) for (let x = 0; x < 320; x++) { const z = (y - 100) / 70, u = Math.floor((x - 160) / z / 10 + 100), v = Math.floor((y - 118) / (3 + (y - 118) * 0.16)); let c = (u + v) % 2 ? hex('#c8b490') : hex('#8a6a4a'); if (H(x >> 2, y >> 1, 9) < 0.06) c = mez(c, K, 0.2); R.pset(x, y, c); }
};
const sillonCaravana = (x, delante) => { if (!delante) { caja(x - 12, 112, x + 12, 132, hex('#8a2a2a')); R.rect(x - 10, 114, x + 10, 116, hex('#b04a4a')); caja(x - 8, 104, x + 8, 112, hex('#7a2222')); R.rect(x - 2, 150, x + 2, 162, K); R.rect(x - 12, 160, x + 12, 164, hex('#5a5a68')); }
  else { caja(x - 16, 140, x - 10, 154, hex('#7a2222')); caja(x + 10, 140, x + 16, 154, hex('#7a2222')); caja(x - 14, 148, x + 14, 156, hex('#8a2a2a')); R.rect(x - 13, 149, x + 13, 150, hex('#b04a4a')); } };
const b8 = (t) => {
  const GIRA = ⟨35.60⟩, CINCO = ⟨36.46⟩, TATU = ⟨38.10⟩, MANO = ⟨39.42⟩, FIN = ⟨39.90⟩;
  R.copiar(fijo('caravana', pintaCaravana));
  const g = tramo(t, GIRA, FIN), v = 5 * g, vuelta = Math.floor(v);
  // la ventana: día y noche a cada vuelta
  const dia = Math.cos(v * Math.PI * 2) * 0.5 + 0.5;
  for (let y = 57; y <= 95; y++) for (let x = 285; x <= 313; x++) R.pset(x, y, mez(hex('#18224a'), y < 80 ? hex('#8ac0f0') : hex('#c8d8e8'), dia));
  const sx = 288 + ((v % 1) * 26), sy = 84 - Math.sin((v % 1) * Math.PI) * 22; bola(sx, sy, 3, dia > 0.5 ? hex('#fff0a0') : hex('#e8e8d0'));
  for (let x = 285; x <= 313; x++) R.pset(x, 90 + (x % 3), mez(hex('#2a3a2a'), hex('#5a8a5a'), dia));
  R.rect(298, 57, 299, 95, hex('#d8d0c0')); R.rect(285, 76, 313, 77, hex('#d8d0c0'));
  // la tele con colores que cambian
  const tv = Math.floor(t * 2) % 3; R.rect(244, 90, 266, 108, [hex('#3a6a9a'), hex('#5a8a4a'), hex('#8a4a6a')][tv]); for (let y = 90; y < 108; y += 2) R.linea(244, y, 266, y, hex('#1e2a3a'));
  // el reloj grande da cinco vueltas
  reloj(254, 46, 18, 0.15 + v, { prisa: g > 0 && g < 1 ? 1 : 0, seg: t * 4, aro: hex('#3a3a44') });
  const c5 = tramo(t, CINCO, CINCO + 0.3); if (c5 > 0) { R.numero('5', 254, ri(lerp(84, 78, ease(c5))), { tam: 16, centro: true }); if (c5 < 1) destello(268, 70, 3, hex('#f8d040')); }
  // los vasos de café: uno por vuelta
  for (let k = 0; k < Math.min(5, vuelta + (g > 0 ? 1 : 0)); k++) taza(48 + k * 9, 98, t);
  // la plantilla: las curvas se tachan según se pintan
  const n = Math.floor(tramo(t, TATU, MANO + 0.3) * 10);
  for (let k = 0; k < 10; k++) { const x = 210 + (k % 3) * 9, y = 28 + Math.floor(k / 3) * 8; R.pset(x, y + 2, hex('#262a6e')); R.pset(x + 1, y + 1, hex('#262a6e')); R.pset(x + 2, y, hex('#262a6e')); R.pset(x + 3, y + 1, hex('#262a6e')); if (k < n) { R.pset(x + 4, y + 3, hex('#3aa84a')); R.pset(x + 5, y + 2, hex('#3aa84a')); R.pset(x + 6, y + 1, hex('#3aa84a')); } }
  // Rondador en el sillón: se aburre y bosteza; los tatuajes aparecen uno a uno
  // su reflejo en el espejo (más apagado)
  dentro([42, 32, 192, 92], () => { const rr = R.actor(EL.rondador, 117, 96, t, { dir: -1, triste: true }); tatuar(rr.cabeza, n); R.actor(QE.maquilladoraQE, 96, 98, t, { dir: 1 }); });
  for (let y = 60; y <= 92; y++) for (let x = 80; x <= 140; x++) if ((x + y) % 2 === 0) R.pset(x, y, mez(R.pget(x, y), hex('#9aaaba'), 0.4));
  for (let k = 0; k < 13; k++) if (Math.sin(t * 2 + k * 2.3) > 0.85) R.pset(44 + k * 12, 29, BLANCO);
  sillonCaravana(124, false);
  const bost = t > ⟨37.00⟩ && t < ⟨37.60⟩;
  const Rd = R.actor(EL.rondador, 117, 150, t, { dir: 1, triste: !bost, sorpresa: bost });
  tatuar(Rd.cabeza, n);
  // la maquilladora con el pincel: un toque por tatuaje
  const k = Math.min(9, n), [ti, tj] = TATUS[k], pul = (t * 3) % 1, toca = t > TATU && t < MANO + 0.3 && pul < 0.5;
  const tx = Rd.cabeza[0] + ti, ty = Rd.cabeza[1] + tj;
  const Mq = R.actor(QE.maquilladoraQE, 140, 152, t, { dir: -1, sostiene: t > GIRA ? [ri(toca ? tx + 4 : tx + 7), ri(toca ? ty + 1 : ty + 3)] : true, sonrisa: t < GIRA });
  if (t > GIRA) { const [mx, my] = Mq.mano; R.linea(mx, my, mx - 4, my - 1, hex('#8a5a2a')); R.rect(mx - 6, my - 2, mx - 4, my, K); R.pset(mx - 5, my - 1, hex('#3a4ae8')); if (toca) R.pset(tx, ty, hex('#8a9aff')); }
  sillonCaravana(124, true);
};

// ═══ 9 · LA SALA DE MAQUILLAJE HOY (escuela 'maquillaje' general): Rondador en el sillón de la izquierda y Mística en el
//     de la derecha; la maquilladora le pone los tatuajes de calcomanía de un golpe; el reloj grande da solo vuelta y
//     media en «an hour and a half» (sale el 1.5); en «healed» Rondador salta del sillón feliz con un corazón y en
//     «memory» le sale el recuerdo del reloj loco, que se deshace ═══
const b9 = (t) => {
  const HORA = ⟨41.24⟩, MEDIA = ⟨41.98⟩, CURA = ⟨44.22⟩, RECUERDO = ⟨45.04⟩;
  const g = tramo(t, P9 + 0.3, MEDIA), v = 1.5 * ease(g);
  T.escuela(R, t, { encuadre: 'maquillaje', reloj: 0.1 + v, prisa: g > 0 && g < 1 ? 0.4 : 0 });
  const c = tramo(t, MEDIA, MEDIA + 0.3); if (c > 0) { R.numero('1.5', 160, ri(lerp(76, 70, ease(c))), { tam: 16, centro: true }); if (c < 1) destello(182, 60, 3, hex('#f8d040')); }
  // Mística espera en el sillón de la derecha y charla
  R.actor(EL.mistica, 208, 150, t, { dir: -1, habla: t < HORA && labios(t), sonrisa: t > CURA });
  // Rondador: los tatuajes de calcomanía aparecen de golpe; en «healed» salta del sillón
  const s = tramo(t, CURA, CURA + 0.45), cal = tramo(t, P9 + 0.6, HORA);
  const rx = lerp(98, 76, s), ry = lerp(150, 160, s) - Math.sin(s * Math.PI) * 14;
  const Rd = R.actor(EL.rondador, ri(rx), ri(ry), t, { dir: 1, sonrisa: t > MEDIA, brazos: s > 0.2 && s < 1.6 && t < CURA + 1.2, sorpresa: t < P9 + 0.8 });
  tatuar(Rd.cabeza, cal >= 1 ? 10 : Math.floor(cal * 10));
  if (cal > 0.3 && cal < 1) destello(Rd.cabeza[0], Rd.cabeza[1] + 5, 3, hex('#8a9aff'));
  if (t > CURA + 0.2 && t < RECUERDO + 0.8) corazon(Rd.cabeza[0] + 10, Rd.cabeza[1] - 4 - ri(tramo(t, CURA + 0.2, CURA + 0.8) * 4));
  // la maquilladora entre los dos sillones: aplica las calcomanías con la esponja
  const pul = Math.sin(t * 10) > 0 && t < HORA;
  const Mq = R.actor(QE.maquilladoraQE, 126, 150, t, { dir: -1, sostiene: s === 0 ? [pul ? 116 : 119, 131] : true, sonrisa: t > MEDIA });
  const [mx, my] = Mq.mano; R.rect(mx - 3, my - 2, mx + 1, my + 1, K); R.rect(mx - 2, my - 1, mx, my, hex('#f8e0a0'));
  T.escuelaDelante(R, t, { encuadre: 'maquillaje' });
  // el recuerdo: una nube de pensamiento con el reloj loco que se deshace
  const r = tramo(t, RECUERDO, RECUERDO + 0.35), d = tramo(t, P10 - 0.5, P10 - 0.1);
  if (r > 0 && d < 1) { const bx = Rd.cabeza[0] + 22, by = Rd.cabeza[1] - 26; bola(Rd.cabeza[0] + 8, Rd.cabeza[1] - 6, 2, hex('#f8f4ee'), 1 - d); bola(Rd.cabeza[0] + 13, Rd.cabeza[1] - 13, 3, hex('#f8f4ee'), 1 - d);
    bola(bx, by, 13 * ease(r), K, 1 - d); bola(bx, by, 12 * ease(r), hex('#f8f4ee'), 1 - d); if (r >= 1 && d < 0.5) reloj(bx, by, 8, t * 3, { prisa: 1, aro: hex('#3a3a44') }); if (d > 0) aros(bx, by, d, 4, 18, hex('#c8c8d8'), 2); }
};

// ═══ 10 · EL ESPEJO (escuela 'maquillaje' 'espejo'): Mística en el sillón, con su reflejo; en «Mystique» se vuelve; la
//     maquilladora llega con el traje nuevo en su percha en «new suit»; en «saved her hours» el reloj apenas se mueve; en
//     «missed them» Mística mira el reloj con nostalgia, suspira y señala la aguja ═══
const b10 = (t) => {
  const MIS = ⟨47.60⟩, TRAJE = ⟨48.48⟩, AHORRA = ⟨49.16⟩, ECHA = ⟨50.60⟩;
  const g = T.escuela(R, t, { encuadre: 'maquillaje', camara: 'espejo', reloj: 0.3 + (t - P10) * 0.02 });
  const [rx0, ry0, rx1, ry1] = g.reflejo ?? [41, 31, 261, 115];
  // el reflejo de Mística y de la maquilladora en el cristal (más pálidos, recortados)
  const mu = tramo(t, P10 + 0.3, TRAJE), mqx = ri(lerp(330, 196, mu));
  dentro([rx0, ry0, rx1, ry1], () => { R.actor(EL.mistica, 153, 108, t, { dir: t > MIS ? -1 : 1 }); R.actor(QE.maquilladoraQE, mqx - 4, 108, t, { dir: -1 }); });
  for (let y = 86; y <= 110; y++) for (let x = Math.max(rx0, 120); x <= Math.min(rx1, 240); x++) if ((x + y) % 2 === 0) R.pset(x, y, mez(R.pget(x, y), hex('#a8b8c8'), 0.35));
  // Mística en el sillón; mira el reloj con nostalgia
  const nost = t > ECHA - 0.3;
  R.actor(EL.mistica, 153, 156, t, { dir: t > MIS && t < ECHA - 0.3 ? -1 : 1, habla: t > TRAJE + 0.3 && t < ECHA - 0.5 && labios(t), sonrisa: t > TRAJE && t < AHORRA + 0.6, triste: nost, dedo: t > ECHA + 0.3 });
  if (nost) { const u = (t - ECHA) % 1.4 / 1.4; bola(178 + u * 8, 128 - u * 10, 2 + u * 2, hex('#e8eef4'), 1 - u); }
  // la maquilladora entra con el traje nuevo (azul de escamas) en su percha
  const Mq = R.actor(QE.maquilladoraQE, mqx, 156, t, { dir: -1, anda: mu > 0 && mu < 1, sostiene: true, sonrisa: true });
  const [hx0, hy0] = Mq.mano; R.linea(hx0 - 1, hy0 - 2, hx0 - 1, hy0 - 6, K); R.linea(hx0 - 8, hy0, hx0 - 1, hy0 - 5, K); R.linea(hx0 + 6, hy0, hx0 - 1, hy0 - 5, K);
  const TR = (d) => [[hx0 - 7 - d, hy0 + 1 - d], [hx0 + 5 + d, hy0 + 1 - d], [hx0 + 3 + d, hy0 + 12], [hx0 + 4 + d, hy0 + 23 + d], [hx0 - 0, hy0 + 23 + d], [hx0 - 1, hy0 + 15], [hx0 - 2, hy0 + 23 + d], [hx0 - 6 - d, hy0 + 23 + d], [hx0 - 5 - d, hy0 + 12]]; R.poligono(TR(1), K); R.poligono(TR(0), hex('#2a4ab0')); R.linea(hx0 - 4, hy0 + 2, hx0 + 2, hy0 + 2, hex('#e8c040')); for (let y = hy0 + 2; y < hy0 + 21; y += 3) for (let x = hx0 - 5 + (y % 2); x < hx0 + 4; x += 3) R.pset(x, y, hex('#4a6ad8'));
  if (t > TRAJE && t < TRAJE + 0.4) destello(hx0 + 6, hy0 + 4, 3, hex('#8ab0ff'));
  T.escuelaDelante(R, t, { encuadre: 'maquillaje', camara: 'espejo' });
  // el reloj de la pared (296, 80) se marca con un aro en «saved her hours»
  const a = tramo(t, AHORRA, AHORRA + 0.5); if (a > 0 && t < ECHA + 1) AT.anillo(R, 296, 80, 18, 18, t, a);
};

// ═══ 11 · EL RINCÓN DE LAS PELUCAS (fondo local; GAG): Mística sentada a la izquierda; Atom entra, se sube al sillón y el
//     reloj grande da cinco vueltas; un toque de pincel y Atom se baja con un solo tatuaje en la frente y se encoge de
//     hombros; en «rage» Mística se enfada con los ojos amarillos ═══
const ZR = { sienta: ⟨51.80⟩, gira: ⟨52.30⟩, cinco: ⟨53.80⟩, pinta: ⟨53.95⟩, baja: ⟨54.25⟩, rabia: ⟨54.76⟩ };
const b11 = (t) => rincon(t, ZR);

const efectos = [[⟨0.95⟩, 'whoosh'], [⟨1.55⟩, 'golpecito'], [⟨3.30⟩, 'burbujas'], [⟨3.66⟩, 'brillo'],
  [⟨6.40⟩, 'puerta'], [⟨8.80⟩, 'pop'],
  [⟨11.85⟩, 'whoosh'], [⟨12.58⟩, 'pop'], [⟨12.75⟩, 'miau'],
  [⟨15.14⟩, 'brillo'], [⟨18.05⟩, 'pop'], [⟨19.26⟩, 'boing'],
  [⟨23.60⟩, 'brillo'], [⟨24.44⟩, 'toc'],
  [⟨26.20⟩, 'whoosh'], [⟨29.20⟩, 'puerta'],
  [⟨32.70⟩, 'puerta'], [⟨33.80⟩, 'brillo'],
  [⟨35.65⟩, 'tic'], [⟨36.46⟩, 'pop'], [⟨38.20⟩, 'lapiz'],
  [⟨40.60⟩, 'tic'], [⟨41.98⟩, 'brillo'], [⟨44.25⟩, 'boing'], [⟨45.06⟩, 'pop'],
  [⟨48.48⟩, 'whoosh'], [⟨49.20⟩, 'tic'],
  [⟨51.80⟩, 'boing'], [⟨52.35⟩, 'tic'], [⟨53.95⟩, 'lapiz'], [⟨54.76⟩, 'vapor']];
T.rodar(E, R, [[0, b1], [P2, b2], [P3, b3], [P4, b4], [P5, b5], [P6, b6], [P7, b7], [P8, b8], [P9, b9], [P10, b10], [P11, b11]],
  { efectos, año: (t) => (t < P2 ? 2026 : t < P3 ? 2023 : t < P5 ? 2024 : t < P7 ? 2026 : t < P9 ? 2003 : 2026) });
'''

TEL = r'''
const T2 = ⟨5.90⟩, T3 = ⟨11.12⟩, T4 = ⟨15.94⟩, T5 = ⟨21.36⟩, T6 = ⟨25.55⟩;
// los instantes del rincón de qe-mutantes (en su tiempo) y su último fotograma, para congelarlo
const ZF = { sienta: 51.80, gira: 52.30, cinco: 53.80, pinta: 53.95, baja: 54.25, rabia: 54.76 };
const TF = 55.511 - 1 / 30;
const congelado = () => fijo('congelado', () => rincon(TF, ZF));
const sinAtom = () => fijo('sinAtom', () => rincon(TF, ZF, { sinAtom: true }));
// el Atom pequeño del rincón congelado: dónde está (su sitio final en el rincón)
const AX = 248, AY = 158;

// ═══ 1 · PAUSA: el rincón congelado en gris azulado; en «puff of smoke» el Atom pequeño se deshace en una nube morada y
//     aparece al doble, con su tatuaje, a la derecha; en «comic book» enseña un tebeo; en «stranger form» lo cierra y
//     señala hacia arriba ═══
const q1 = (t) => {
  const PUF = ⟨2.90⟩, TEBEO = ⟨4.70⟩, RARO = ⟨7.40⟩;
  const p = tramo(t, PUF - 0.1, PUF + 0.1);
  R.copiar(p > 0.5 ? sinAtom() : congelado());
  AT.pausa(R, tramo(t, 0.04, 0.34));
  bamf(AX, AY - 10, tramo(t, PUF - 0.15, PUF + 0.9), 1);
  bamf(232, 150, tramo(t, PUF + 0.1, PUF + 1.1), 1.8);
  if (t > PUF + 0.25) {
    const teb = t > TEBEO - 0.2 && t < T2 - 0.4, pose = teb ? 'sostiene' : t < TEBEO - 0.2 ? 'saluda' : 'senala';
    const a = AT.atom(R, 232, 176, t, { s: 2, dir: -1, pose, cara: teb ? 'sonrisa' : t < PUF + 1 ? 'sorpresa' : 'guino', habla: voz(t) });
    tatuajeAtom(a.centro, 2);
    if (teb) { const [mx, my] = a.mano, ab = tramo(t, TEBEO - 0.2, TEBEO + 0.1); // el tebeo, abierto: portada roja con una estrella
      const w = ri(lerp(8, 18, ab)); caja(mx - w, my - 22, mx, my, hex('#e84a3a')); R.rect(mx - w + 2, my - 20, mx - 2, my - 14, hex('#f8d040'));
      if (ab > 0.5) { caja(mx - w, my - 22, mx - ri(w / 2), my, hex('#f8f4e8')); rayas(mx - w + 2, my - 18, mx - ri(w / 2) - 2, my - 3, hex('#8a8a96'), 3); }
      const P = []; for (let k = 0; k < 10; k++) { const an = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? 2 : 5; P.push([mx - 4 + Math.cos(an) * rr, my - 8 + Math.sin(an) * rr]); } R.poligono(P, hex('#3a6ae8')); }
  }
};

// ═══ 2 · LA ESTACIÓN DEL TÍBET (pausas 'tibet' general): Atom al doble en la loma; la cúpula se abre en «exist»; el
//     satélite cruza; en «2017» sale el año; en «Chinese team» salen tres técnicos con linternas; en «pulled it off» sube
//     el haz verde azulado hasta el satélite ═══
const q2 = (t) => {
  const ABRE = ⟨6.54⟩, ANO = ⟨9.02⟩, EQUIPO = ⟨9.94⟩, HAZ = ⟨10.56⟩;
  const sat = lerp(0.12, 0.62, tramo(t, T2, T3));
  T.pausas(R, t, { encuadre: 'tibet', sat, haz: t > HAZ, abre: tramo(t, ABRE, ABRE + 1.2) });
  // los técnicos diminutos que salen de la estación con linternas
  const sal = tramo(t, EQUIPO - 0.3, EQUIPO + 1.4);
  for (let k = 0; k < 3; k++) { const u = Math.max(0, sal - k * 0.15); if (u <= 0) continue; const x = ri(236 - u * (30 + k * 16)), y = 130 + k;
    R.rect(x, y - 6, x + 2, y - 1, hex('#c83a3a')); R.pset(x + 1, y - 7, hex('#f0c8a0')); R.pset(x, y, K); R.pset(x + 2, y, K); if (Math.floor(t * 6 + k) % 2) R.pset(x + (u < 1 ? 1 : 0), y, hex('#3a3a44'));
    R.linea(x - 1, y - 4, x - 6, y - 2, hex('#fff0a0')); luz(x - 8, y - 1, 6, hex('#fff0a0'), 0.4, 3); }
  const e = tramo(t, ANO, ANO + 0.3); if (e > 0) { R.numero('2017', 211, ri(lerp(82, 76, ease(e))), { tam: 16, centro: true }); if (e < 1) destello(234, 66, 4, hex('#f8d040')); }
  const pose = t < ABRE ? 'quieto' : t < ANO - 0.3 ? 'senala' : t < HAZ ? 'piensa' : 'brazos';
  AT.atom(R, 84, 170, t, { s: 2, dir: 1, pose, cara: t > HAZ ? 'sorpresa' : 'normal', habla: voz(t) });
  T.pausasDelante(R, t, { encuadre: 'tibet' });
};

// ═══ 3 · EL SATÉLITE (pausas 'tibet' 'cielo'): el haz llega desde la estación; en «satellite» se enciende el receptor;
//     en «1,400 kilometers» se dibuja la cota con el 1400; Atom flota al doble y señala arriba en «far» ═══
const q3 = (t) => {
  const SAT = ⟨12.56⟩, LEJOS = ⟨13.60⟩, KM = ⟨13.84⟩;
  T.pausas(R, t, { encuadre: 'tibet', camara: 'cielo', haz: true });
  const s = tramo(t, SAT, SAT + 0.4); if (s > 0) { luz(190, 98, 16, hex('#5ad8ff'), 0.6 * (0.7 + Math.sin(t * 8) * 0.3), 16); aros(190, 98, (t - SAT) % 1, 3, 14, hex('#aaf0ff'), 2); }
  // la cota: de la Tierra al satélite, con sus flechas, y el 1400
  const c = tramo(t, KM - 0.2, KM + 0.5);
  if (c > 0) { const y1 = ri(lerp(146, 84, c)); for (let y = y1; y <= 146; y += 2) R.pset(300, y, hex('#f8d040')); R.linea(296, 146, 304, 146, hex('#f8d040'));
    if (c >= 1) { R.linea(296, 84, 304, 84, hex('#f8d040')); R.linea(300, 84, 297, 88, hex('#f8d040')); R.linea(300, 84, 303, 88, hex('#f8d040')); R.linea(300, 146, 297, 142, hex('#f8d040')); R.linea(300, 146, 303, 142, hex('#f8d040')); R.numero('1400', 270, 120, { centro: true }); } }
  const fl = Math.sin(t * 2) * 3;
  AT.atom(R, 58, 158 + fl, t, { s: 2, dir: 1, pose: t > LEJOS ? 'senala' : 'saluda', cara: t > KM ? 'sorpresa' : 'sonrisa', habla: voz(t) });
};

// ═══ 4 · LA MESA ÓPTICA (fondo local gris): la partícula original en su celda sobre la mesa y, por la rendija de la
//     cúpula, el satélite con la suya apagada. En «original particle» un aro la rodea; en «never left the ground» salta
//     y la cadenita la devuelve al suelo; en «its state» la flechita de su estado sube por el hilo; en «rebuilt» la de
//     arriba se enciende igual ═══
const pintaOptica = () => {
  // la cúpula por dentro: nervios de acero y la rendija abierta al cielo
  for (let y = 0; y < 110; y++) for (let x = 0; x < 320; x++) { const a = Math.atan2(y - 120, x - 160), nerv = Math.abs(((a * 8 / Math.PI) % 1 + 1) % 1 - 0.5) > 0.46; R.pset(x, y, nerv ? hex('#5a6070') : H(x >> 2, y >> 2, 3) < 0.15 ? hex('#3e4450') : hex('#444a56')); }
  for (let y = 0; y < 80; y++) for (let x = 150; x < 250; x++) R.pset(x, y, dz(x, y, y / 80) ? hex('#1e2a5a') : hex('#121a3e'));
  for (let k = 0; k < 30; k++) R.pset(152 + ri(H(k, 1) * 96), ri(H(k, 2) * 76), hex('#e8e8ff'));
  R.rect(146, 0, 149, 82, hex('#2a2e38')); R.rect(250, 0, 253, 82, hex('#2a2e38')); R.rect(146, 80, 253, 83, hex('#2a2e38'));
  // el satélite pequeño arriba, con su celda
  R.rect(176, 26, 196, 32, hex('#3a5ac8')); R.rect(214, 26, 234, 32, hex('#3a5ac8')); caja(197, 20, 213, 38, hex('#d8b040')); R.rect(203, 38, 207, 44, K); R.disco(205, 46, 4, K); R.disco(205, 46, 3, hex('#cfe8ff'));
  // la pared baja con el bastidor de aparatos y la mesa óptica de agujeros
  for (let y = 84; y < 128; y++) for (let x = 0; x < 320; x++) R.pset(x, y, (y - 84) % 10 === 0 ? hex('#3a3e48') : hex('#50545e'));
  caja(4, 88, 40, 128, hex('#2a2e38')); for (let k = 0; k < 4; k++) { R.rect(8, 92 + k * 9, 36, 98 + k * 9, hex('#3e4250')); for (let j = 0; j < 3; j++) R.pset(30 + j * 2, 95 + k * 9, hex('#8a8a96')); }
  caja(16, 128, 260, 136, hex('#8a8e98')); for (let y = 130; y < 135; y += 2) for (let x = 20; x < 258; x += 4) R.pset(x, y, hex('#5a5e68'));
  for (const x of [26, 246]) { R.rect(x, 136, x + 6, 176, K); R.rect(x + 1, 136, x + 5, 175, hex('#6a6e78')); }
  // el láser, los espejos en sus postes y el periscopio que sube a la rendija
  caja(24, 114, 58, 128, hex('#3a3e48')); R.rect(54, 119, 60, 122, K);
  for (const x of [84, 150]) { R.rect(x, 112, x + 1, 128, K); R.linea(x - 3, 108, x + 4, 115, hex('#c8d8e8')); R.linea(x - 3, 109, x + 4, 116, K); }
  R.rect(196, 84, 214, 92, hex('#3a3e48')); R.rect(200, 92, 210, 128, hex('#5a5e68')); R.rect(200, 92, 201, 128, hex('#7a7e88'));
  // el suelo de chapa
  for (let y = 137; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, (x + (y >> 3) * 8) % 24 === 0 || (y - 137) % 12 === 0 ? hex('#3a3e48') : H(x >> 2, y >> 2, 6) < 0.1 ? hex('#5a5e68') : hex('#62666e'));
  // bajo la mesa: dos armarios de cajones, la caja de herramientas y los cables por el suelo
  for (const [x0, x1] of [[52, 104], [150, 224]]) { caja(x0, 140, x1, 172, hex('#4a4e58')); for (let y = 143; y < 170; y += 9) { R.rect(x0 + 3, y, x1 - 3, y + 6, hex('#5a5e68')); R.rect(ri((x0 + x1) / 2) - 4, y + 2, ri((x0 + x1) / 2) + 4, y + 3, hex('#8a8e98')); } }
  caja(114, 162, 142, 174, hex('#a83a3a')); R.rect(115, 163, 141, 165, hex('#c85a4a')); R.rect(124, 158, 132, 159, K); R.rect(123, 159, 123, 162, K); R.rect(133, 159, 133, 162, K);
  R.linea(24, 176, 60, 174, K); R.linea(60, 174, 110, 178, K); R.linea(140, 177, 240, 175, hex('#2a2e38')); for (let x = 30; x < 240; x += 40) R.rect(x, 175, x + 3, 177, hex('#e8c040'));
  for (let x = 236; x < 262; x++) for (let y = 168; y < 180; y++) if ((x + y) % 8 < 4) R.pset(x, y, hex('#a89a3a'));   // la franja de aviso
};
const celda = (x, y, col, on, s = 1) => { R.rect(x - 7 * s, y + 6 * s, x + 7 * s, y + 9 * s, hex('#4a4e58')); R.disco(x, y, 7 * s, K); R.disco(x, y, 6 * s, hex('#3a4458')); for (let k = -4; k <= 4; k++) R.pset(x - 4 * s + 1, y + k, hex('#8aa0b8'));
  if (on > 0) { luz(x, y, 12 * s, col, 0.5 * on, 12 * s); bola(x, y, 2.6 * s, col, on); R.pset(x - 1, y - 1, BLANCO); } };
const flechita = (x, y, ang, c) => { x = ri(x); y = ri(y); R.disco(x, y, 4, K); R.disco(x, y, 3, hex('#e8f8ff')); const dx = Math.cos(ang), dy = Math.sin(ang); R.linea(ri(x - dx * 2), ri(y - dy * 2), ri(x + dx * 2), ri(y + dy * 2), c); R.pset(ri(x + dx * 2 - dy), ri(y + dy * 2 + dx), c); R.pset(ri(x + dx * 2 + dy), ri(y + dy * 2 - dx), c); };
const q4 = (t) => {
  const ORIG = ⟨16.26⟩, SUELO = ⟨17.26⟩, ESTADO = ⟨19.20⟩, LLEGA = ⟨20.60⟩, REHECHA = ⟨20.74⟩;
  R.copiar(fijo('optica', pintaOptica)); AT.pausa(R, 1, false);
  for (let k = 0; k < 8; k++) if (Math.sin(t * 3 + k * 1.3) > 0) R.pset(30 + (k % 3) * 2, 95 + (k >> 1) * 9, k % 2 ? hex('#5ae87a') : hex('#e85a5a'));   // los pilotos
  // el haz del láser por los espejos y por el periscopio, que late
  const hz = hex('#5ad8ff'); R.linea(60, 120, 84, 112, hz); R.linea(84, 112, 150, 112, hz); R.linea(150, 112, 205, 92, hz);
  for (let k = 0; k < 4; k++) { const u = (t * 1.5 + k / 4) % 1; R.pset(ri(lerp(84, 150, u)), 112, BLANCO); }
  // el hilo de información entre las dos celdas
  const hilo = (u) => [lerp(118, 205, u) + Math.sin(u * 14 + t * 4) * 3 * (1 - u), lerp(116, 46, u)];
  for (let i = 0; i <= 60; i++) { const [x, y] = hilo(i / 60); if ((i + Math.floor(t * 10)) % 3 !== 0) R.pset(ri(x), ri(y), hex('#8ad8ff')); }
  // la celda de abajo con la partícula: el aro en «original», los saltos que la cadena devuelve
  const sal = tramo(t, SUELO, SUELO + 1), salto = Math.abs(Math.sin(sal * Math.PI * 2)) * 6 * (sal > 0 && sal < 1 ? 1 : 0);
  celda(118, 116, hex('#5ad8ff'), 1, 1);
  R.linea(118, 123, 118, ri(118 - salto), hex('#c8c8d4')); bola(118, 117 - salto, 2.6, hex('#5ad8ff')); R.pset(117, ri(116 - salto), BLANCO);
  const a = tramo(t, ORIG, ORIG + 0.6); if (a > 0) AT.anillo(R, 118, 116, 12, 10, t, a);
  if (sal > 0 && sal < 1) { R.icono('!', 126, ri(96 - salto), hex('#f8d040'), K); }
  // la flechita del estado sube por el hilo; arriba se enciende la partícula gemela
  const v = tramo(t, ESTADO, LLEGA), ang = t * 3;
  if (v > 0 && v < 1) { const [x, y] = hilo(v); flechita(x, y, ang, hex('#e84a8a')); luz(x, y, 10, hex('#8ad8ff'), 0.4, 10); }
  if (t < ESTADO) flechita(132, 108, ang, hex('#e84a8a'));
  const r = tramo(t, REHECHA, REHECHA + 0.4); if (r > 0) { celda(205, 46, hex('#5ad8ff'), r, 0.6); flechita(218, 40, ang, hex('#e84a8a')); if (r < 1) destello(205, 46, 6, hex('#aaf0ff')); }
  const pose = t < ORIG ? 'quieto' : t < ESTADO ? 'senala' : 'saluda';
  AT.atom(R, 284, 176, t, { s: 2, dir: -1, pose, cara: t > REHECHA ? 'sonrisa' : t > SUELO && t < SUELO + 1 ? 'sorpresa' : 'normal', habla: voz(t) });
};

// ═══ 5 · EL DETECTOR (fondo local gris, inserto): la celda con la partícula original junto al medidor de aguja. Atom
//     acerca la lupa en «while the original»; en «destroyed» la aguja salta y la partícula se deshace en puntitos; en
//     «measured» el medidor marca y Atom se queda mirando la lupa vacía ═══
const pintaDetector = () => {
  for (let y = 0; y < 120; y++) for (let x = 0; x < 320; x++) R.pset(x, y, (x % 40) === 0 ? hex('#3a3e48') : (y % 30) === 0 ? hex('#3e424c') : H(x >> 2, y >> 2, 4) < 0.1 ? hex('#4a4e58') : hex('#52565f'));
  for (let y = 4; y < 44; y++) for (let x = 276; x < 320; x++) R.pset(x, y, hex('#4e525c'));   // la esquina de Atom, lisa
  // la bandeja de cables del techo y un bastidor con aparatos
  R.rect(0, 14, 260, 18, hex('#2a2e38')); for (let x = 4; x < 260; x += 8) R.linea(x, 18, x + 3, 22 + (x % 3), [hex('#c83a3a'), hex('#3a6ac8'), hex('#e8c040')][x % 3]);
  caja(258, 50, 316, 128, hex('#2a2e38')); for (let k = 0; k < 6; k++) { R.rect(262, 54 + k * 12, 312, 62 + k * 12, hex('#3e4250')); rayas(266, 56 + k * 12, 290, 60 + k * 12, hex('#6a6e78')); }
  // la mesa
  // la pizarra blanca con la onda y la partícula dibujadas (sin letras), y una balda con cajas
  caja(10, 30, 96, 98, hex('#c8c8d4')); R.rect(13, 33, 93, 95, hex('#eeeef2')); for (let x = 16; x < 90; x++) R.pset(x, ri(56 + Math.sin(x * 0.25) * 10 * Math.exp(-(((x - 52) / 22) ** 2))), hex('#3a6ac8'));
  R.disco(52, 80, 5, hex('#3a6ac8')); R.disco(52, 80, 3, hex('#eeeef2')); R.linea(58, 80, 76, 80, hex('#c83a3a')); R.linea(72, 77, 76, 80, hex('#c83a3a')); R.linea(72, 83, 76, 80, hex('#c83a3a')); R.disco(84, 80, 3, hex('#c83a3a'));
  R.rect(14, 96, 40, 97, hex('#8a8a96')); R.rect(18, 94, 22, 96, hex('#3a6ac8')); R.rect(25, 94, 28, 96, hex('#c83a3a'));
  R.rect(104, 40, 150, 42, hex('#6a6e78')); for (const [x, w, h, c] of [[106, 12, 10, '#a8784a'], [120, 10, 14, '#8a8e98'], [132, 14, 8, '#a8784a']]) { R.rect(x, 40 - h, x + w, 39, K); R.rect(x + 1, 41 - h, x + w - 1, 39, hex(c)); }
  caja(0, 128, 319, 136, hex('#7a7e88')); R.rect(0, 136, 319, 179, hex('#3a3e48')); for (let x = 20; x < 320; x += 50) { caja(x, 140, x + 30, 176, hex('#42464f')); R.rect(x + 11, 150, x + 19, 151, hex('#8a8e98')); R.rect(x + 11, 164, x + 19, 165, hex('#8a8e98')); }
  caja(20, 120, 56, 128, hex('#e8e0d0')); R.linea(38, 121, 38, 127, hex('#8a8a96')); rayas(22, 122, 36, 126, hex('#8a8a96')); rayas(40, 122, 54, 126, hex('#8a8a96'));   // el cuaderno abierto
  R.rect(144, 118, 152, 128, K); R.rect(145, 119, 151, 127, hex('#e8e8f0')); R.rect(152, 121, 154, 125, K);   // la taza

  // el medidor de aguja grande
  caja(160, 52, 252, 124, hex('#2a2e38')); caja(166, 58, 246, 104, hex('#f2ece0'));
  for (let k = 0; k <= 10; k++) { const a = Math.PI + k / 10 * Math.PI, l = k % 5 === 0 ? 6 : 3; R.linea(ri(206 + Math.cos(a) * 34), ri(100 + Math.sin(a) * 34), ri(206 + Math.cos(a) * (34 - l)), ri(100 + Math.sin(a) * (34 - l)), K); }
  for (let k = 0; k < 20; k++) { const a = Math.PI * 1.7 + k / 20 * Math.PI * 0.3; R.pset(ri(206 + Math.cos(a) * 30), ri(100 + Math.sin(a) * 30), hex('#e84a3a')); }
  R.numero('0', 176, 98, { color: K, sombra: false }); R.numero('1', 236, 98, { color: K, sombra: false });
  for (const x of [176, 196, 216, 236]) { R.disco(x, 114, 4, K); R.disco(x, 114, 3, hex('#5a5e68')); }
  // el cable de la celda al medidor
  R.linea(130, 126, 160, 116, K); R.linea(130, 127, 160, 117, hex('#c83a3a'));
};
const q5 = (t) => {
  const ACERCA = ⟨22.50⟩, ROTA = ⟨23.36⟩, MIDE = ⟨24.78⟩;
  R.copiar(fijo('detector', pintaDetector)); AT.pausa(R, 1, false);
  for (let k = 0; k < 6; k++) if (Math.sin(t * 4 + k) > 0.2) R.pset(306, 57 + k * 12, k % 2 ? hex('#5ae87a') : hex('#e8c040'));
  // la aguja: tiembla, salta en «destroyed» y se queda marcando
  const sa = tramo(t, ROTA, ROTA + 0.25), ang = Math.PI * (1.08 + 0.75 * sa) + (sa < 1 ? Math.sin(t * 25) * 0.03 : Math.sin(t * 9) * 0.01);
  R.linea(206, 100, ri(206 + Math.cos(ang) * 32), ri(100 + Math.sin(ang) * 32), hex('#c83a3a')); R.disco(206, 100, 3, K);
  if (t > MIDE) { R.rect(232, 62, 242, 70, hex('#5ae87a')); R.pset(235, 66, K); R.pset(236, 67, K); R.pset(237, 66, K); R.pset(238, 65, K); R.pset(239, 64, K); }
  // la celda grande con la partícula, que se deshace en puntitos
  const d = tramo(t, ROTA, ROTA + 0.9);
  R.rect(98, 124, 136, 128, hex('#4a4e58')); R.disco(116, 106, 18, K); R.disco(116, 106, 17, hex('#3a4458')); for (let k = -10; k <= 10; k++) R.pset(105, 106 + k, hex('#8aa0b8'));
  if (d < 1) { const on = 1 - d; luz(116, 106, 26, hex('#5ad8ff'), 0.6 * on, 26); bola(116, 106, 6 * (1 - d * 0.5), hex('#5ad8ff'), on); R.pset(114, 104, BLANCO); }
  if (d > 0 && d < 1) for (let k = 0; k < 18; k++) { const a = k * 0.35, r = 4 + d * 18; if (dz(k, ri(d * 9), 1 - d)) R.pset(ri(116 + Math.cos(a) * r), ri(106 + Math.sin(a) * r - d * 6), k % 2 ? hex('#5ad8ff') : BLANCO); }
  if (d > 0 && d < 0.3) destello(116, 106, 9, hex('#aaf0ff'));
  if (t > ROTA + 0.9) R.icono('X', 114, 103, hex('#e84a3a'), K, 1);
  // Atom con la lupa: la acerca y se queda mirándola
  const ac = tramo(t, ACERCA - 0.3, ACERCA + 0.3);
  const a = AT.atom(R, ri(lerp(40, 58, ac)), 176, t, { s: 2, dir: 1, pose: 'sostiene', cara: t > ROTA && t < MIDE ? 'sorpresa' : t > MIDE ? 'triste' : 'normal', habla: voz(t) });
  const [mx, my] = a.mano; AT.lupa(R, mx, my, 2, 1);
};

// ═══ 6 · GAG: LAS DOS CABINAS (fondo local gris): Atom entra en la cabina de la izquierda en «So what arrives»; el rayo
//     cruza y en «copy» aparece la copia en la de la derecha; el Atom de la izquierda se deshace en una nubecita; la copia
//     sale y se encoge de hombros en «keep anyone up»; en «machine like that» mira la cabina con un sudor y se aparta ═══
const pintaCabinas = () => {
  for (let y = 0; y < 128; y++) for (let x = 0; x < 320; x++) { const px = x % 32, py = y % 26; R.pset(x, y, px === 0 || py === 0 ? hex('#3a3e48') : px === 1 || py === 1 ? hex('#6a6e78') : H(x >> 3, y >> 3, 5) < 0.1 ? hex('#4e525c') : hex('#555963')); }
  for (let y = 4; y < 46; y++) for (let x = 276; x < 320; x++) R.pset(x, y, hex('#50545e'));
  R.rect(0, 20, 270, 22, hex('#2a2e38')); for (let x = 10; x < 270; x += 30) R.rect(x, 22, x + 1, 26, K);
  caja(120, 40, 200, 84, hex('#2a2e38')); R.rect(124, 44, 196, 80, hex('#1e2a3a')); rayas(128, 48, 170, 76, hex('#3a6a8a'), 4);   // la pantalla grande
  for (let y = 128; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, (x + (y >> 2) * 3) % 20 === 0 || (y - 128) % 10 === 0 ? hex('#3a3e48') : hex('#5e626b'));
  // las dos cabinas: base, cilindro de cristal y tapa
  for (const cx of [72, 248]) { caja(cx - 30, 138, cx + 30, 150, hex('#6a6e78')); R.rect(cx - 26, 136, cx + 26, 138, hex('#8a8e98')); caja(cx - 30, 44, cx + 30, 58, hex('#6a6e78')); R.rect(cx - 24, 40, cx + 24, 44, hex('#4a4e58'));
    for (let y = 58; y < 136; y++) for (let x = cx - 26; x <= cx + 26; x++) R.pset(x, y, Math.abs(x - cx) > 24 ? hex('#8a8e98') : mez(R.pget(x, y), hex('#a8c8d8'), 0.18)); R.rect(cx - 20, 60, cx - 18, 132, hex('#c8d8e8')); }
  // las tuberías, el manómetro, la caja de fusibles y la franja de aviso al pie de las cabinas
  R.rect(14, 26, 18, 128, hex('#6a6e78')); R.rect(14, 26, 14, 128, hex('#8a8e98')); R.rect(24, 30, 28, 128, hex('#6a6e78')); R.disco(21, 70, 7, K); R.disco(21, 70, 6, hex('#e8e8f0')); R.linea(21, 70, 25, 66, hex('#c83a3a'));
  for (const y of [40, 100]) R.rect(12, y, 30, y + 2, hex('#4a4e58'));
  caja(286, 64, 314, 112, hex('#6a6e78')); for (let k = 0; k < 3; k++) for (let j = 0; j < 4; j++) R.rect(290 + k * 8, 68 + j * 10, 294 + k * 8, 74 + j * 10, hex('#3a3e48'));
  for (const cx of [72, 248]) for (let x = cx - 34; x <= cx + 34; x++) for (let y = 151; y <= 155; y++) R.pset(x, y, (x + y) % 8 < 4 ? hex('#a89a3a') : hex('#2a2e38'));
  // los cables entre las dos y la consola de la palanca
  R.linea(102, 146, 218, 146, K); R.linea(102, 148, 218, 150, hex('#3a3e48'));
  caja(144, 116, 176, 150, hex('#4a4e58')); R.rect(148, 120, 172, 130, hex('#1e2a3a')); R.rect(158, 104, 160, 116, K); R.disco(159, 104, 3, hex('#c83a3a'));
};
const q6 = (t) => {
  const ENTRA = ⟨25.72⟩, CRUZA = ⟨26.40⟩, LADO = ⟨26.72⟩, COPIA = ⟨27.26⟩, NUBE = ⟨27.70⟩, NOCHE = ⟨28.42⟩, MAQUINA = ⟨30.00⟩;
  R.copiar(fijo('cabinas', pintaCabinas)); AT.pausa(R, 1, false);
  if (Math.sin(t * 3) > 0) R.rect(150, 122, 152, 124, hex('#5ae87a'));
  for (const [cx, on] of [[72, t > ⟨25.90⟩ && t < ⟨28.30⟩], [248, t > ⟨26.72⟩]]) { R.disco(cx, 38, 3, K); R.disco(cx, 38, 2, on ? (Math.floor(t * 6) % 2 ? hex('#ff5a3a') : hex('#ffb03a')) : hex('#6a3a3a')); if (on) luz(cx, 38, 10, hex('#ff8a3a'), 0.4, 6); }   // las balizas
  // los pads de las cabinas que se encienden
  const on1 = tramo(t, ENTRA + 0.4, CRUZA) - tramo(t, NUBE, NUBE + 0.4), on2 = tramo(t, LADO, LADO + 0.3);
  if (on1 > 0) { luz(72, 136, 30, hex('#5ad8ff'), 0.6 * on1, 8); for (let y = 60; y < 136; y += 3) if (dz(y, ri(t * 30), on1)) R.linea(48, y, 96, y, mez(hex('#5ad8ff'), BLANCO, 0.3)); }
  if (on2 > 0) luz(248, 136, 30, hex('#5ad8ff'), 0.6 * on2, 8);
  // el rayo que cruza de una cabina a otra
  const v = tramo(t, CRUZA, LADO); if (v > 0 && v < 1) { for (let i = 0; i < 30; i++) { const u = i / 30 * v, x = lerp(80, 240, u), y = 70 - Math.sin(u * Math.PI) * 30 + Math.sin(i * 1.3 + t * 30) * 2; R.pset(ri(x), ri(y), i % 3 ? hex('#aaf0ff') : BLANCO); } destello(lerp(80, 240, v), 70 - Math.sin(v * Math.PI) * 30, 4, hex('#aaf0ff')); }
  // el Atom original: entra, se queda en la cabina y se deshace en una nubecita que sube
  const ent = tramo(t, T6, ENTRA), nb = tramo(t, NUBE, NUBE + 0.4);
  if (nb < 0.5) AT.atom(R, ri(lerp(30, 72, ent)), 168, t, { s: 2, dir: 1, pose: ent > 0 && ent < 1 ? 'camina' : 'quieto', cara: t > CRUZA ? 'sorpresa' : 'sonrisa', habla: voz(t) });
  if (nb > 0) { const sb = tramo(t, NUBE, NUBE + 1.8), y = 120 - sb * 40; bola(72, y + 1, 9, hex('#a8acb8'), 1 - sb * 0.6); bola(68, y, 7, hex('#d8dce4'), 1 - sb * 0.6); bola(77, y - 2, 6, hex('#e8ecf2'), 1 - sb * 0.6); if (nb < 1) destello(72, 120, 6, hex('#aaf0ff')); }
  // la copia: aparece en «copy», sale, se encoge de hombros; mira la cabina con sudor y se aparta
  const ap = tramo(t, COPIA - 0.2, COPIA + 0.3), sale = tramo(t, NUBE + 0.2, NUBE + 0.8), aparta = tramo(t, MAQUINA + 0.2, MAQUINA + 1.2);
  if (ap > 0) { const x = ri(lerp(248, 212, sale) + aparta * 30), pose = sale > 0 && sale < 1 ? 'camina' : aparta > 0 && aparta < 1 ? 'camina' : t > NOCHE && t < MAQUINA ? 'brazos' : 'quieto';
    if (ap < 1) { for (let y = 100; y < 170; y += 2) if (dz(y, 3, ap)) R.linea(222, y, 274, y, hex('#aaf0ff')); }
    if (ap > 0.4) { const a = AT.atom(R, x, 168, t, { s: 2, dir: t > MAQUINA ? -1 : 1, pose, cara: t > MAQUINA ? 'sorpresa' : t > NOCHE ? 'triste' : 'sorpresa', habla: voz(t) });
      if (t > MAQUINA) for (let k = 0; k < 2; k++) { const u = (t * 1.5 + k / 2) % 1; R.rect(ri(a.centro[0] - 14 - k * 4), ri(a.centro[1] - 8 + u * 10), ri(a.centro[0] - 13 - k * 4), ri(a.centro[1] - 6 + u * 10), hex('#8ac8f0')); }
      if (t > NOCHE && t < MAQUINA) { R.disco(a.centro[0] + 20, a.centro[1] - 22, 5, hex('#f4f0c8')); R.disco(a.centro[0] + 22, a.centro[1] - 24, 4, hex('#555963')); }   // la luna de las noches sin dormir
      if (t > MAQUINA + 0.4) R.icono('!', ri(a.centro[0] - 2), ri(a.centro[1] - 34), hex('#f8d040'), K, 2); } }
};

const efectos = [[⟨2.90⟩, 'whoosh'], [⟨3.05⟩, 'pop'], [⟨4.70⟩, 'papel'],
  [⟨6.54⟩, 'maquina'], [⟨9.02⟩, 'brillo'], [⟨10.56⟩, 'zumbido'],
  [⟨12.56⟩, 'bip'], [⟨13.84⟩, 'pop'],
  [⟨16.26⟩, 'bip'], [⟨17.30⟩, 'boing'], [⟨19.20⟩, 'whoosh'], [⟨20.74⟩, 'brillo'],
  [⟨22.50⟩, 'bip'], [⟨23.36⟩, 'pop'], [⟨24.78⟩, 'tic'],
  [⟨25.90⟩, 'puerta'], [⟨26.40⟩, 'zumbido'], [⟨27.26⟩, 'brillo'], [⟨27.70⟩, 'pop'], [⟨30.20⟩, 'pasos']];
T.rodar(E, R, [[0, q1], [T2, q2], [T3, q3], [T4, q4], [T5, q5], [T6, q6]],
  { efectos, año: (t) => (t < T2 || t >= T6 ? 2026 : 2017) });
'''

E = {}
E['qe-mutantes'] = ('Los mutantes que vuelven', '''// QE-MUTANTES (frases 23–24): Bestia, Gambito, Mística y Rondador. Once planos:
// 1. el laboratorio de Bestia de noche: salta de la escalera en «Beast», levanta el matraz que burbujea y cambia de color
// en «scientist»/«Grammer»;  2. el pasillo de la universidad de noche: la puerta 214 se entreabre en «peeked» y Bestia se
// asoma; el conserje se vuelve; «2023»;  3. la calle de noche: Gambito lanza la carta rosa en «throws» y tira la pila de
// latas en «charged»; el gato salta;  4. el Vacío: Gambito con Deadpool y Lobezno, «2024»; en «accent» un bocadillo de
// garabatos y dos «?»;  5. el plató: el cartel de garabatos; en «serious» se endereza y Gambito se pone serio; la
// claqueta en «tone»;  6. el pasillo de camerinos: Mística camina, Rondador aparece en su nube morada en
// «Nightcrawler», entran por la puerta de la estrella en «makeup chair»;  7. la caravana de 2003 al amanecer: Rondador
// sube y entra, «2003»;  8. dentro de la caravana: el reloj da cinco vueltas, «5», los vasos de café, los tatuajes uno a
// uno;  9. la sala de maquillaje hoy: vuelta y media, «1.5»; en «healed» Rondador salta feliz y el recuerdo del reloj se
// deshace;  10. el espejo: Mística, el traje nuevo en su percha en «new suit», mira el reloj con nostalgia en «missed
// them»;  11. GAG en el rincón de las pelucas: Atom se sube al sillón, el reloj da cinco vueltas, sale con un solo
// tatuaje; Mística se enfada en «rage».''', IMPORTS + W('qe-mutantes', COMUN + RINCON + MUT))

E['qe-teleporte'] = ('El teletransporte de verdad', '''// QE-TELEPORTE (frase 25), PAUSA «fíjate»: en 2017 se teletransportó el ESTADO de un fotón del Tíbet a un satélite;
// la partícula original nunca salió del suelo. Seis planos:  1. el rincón de qe-mutantes congelado en gris azulado:
// el Atom pequeño se deshace en una nube morada en «puff of smoke» y aparece al doble; enseña un tebeo en «comic book»;
// 2. la estación del Tíbet: la cúpula se abre, «2017», salen los técnicos, sube el haz en «pulled it off»;  3. el
// satélite: se enciende el receptor en «satellite», la cota con 1400 en «kilometers»;  4. la mesa óptica: la partícula
// salta y la cadenita la retiene en «never left the ground», la flechita del estado sube y la de arriba se enciende en
// «rebuilt»;  5. el detector: en «destroyed» la aguja salta y la partícula se deshace; Atom mira la lupa;  6. GAG de las
// cabinas: Atom entra, la copia aparece en «copy», el original se deshace en una nubecita, la copia se encoge de hombros
// y se aparta de la máquina.''', IMPORTS + W('qe-teleporte', COMUN + RINCON + TEL))
