import re

E = {}

# Los instantes se escriben en el cuerpo como @(s), en segundos desde el principio de la escena (de linea.json), y aquí se
# convierten en en('marca', fracción) con las marcas reales de la voz (marcas-ep57.json).
MARCAS = {
    'af-cristales': [('cristales', 1.5, 11.985), ('triangulo', 12.385, 35.379)],
    'af-sahara': [('richat', 1.5, 23.158), ('fijate', 23.558, 45.79)],
}


def marcar(id_, cuerpo):
    ms = MARCAS[id_]

    def sub(m):
        s = float(m.group(1))
        k, a, b = ms[0]
        for (k2, a2, b2) in ms:
            if s >= a2 - 0.25:
                k, a, b = k2, a2, b2
        return "en('%s', %.4f)" % (k, (s - a) / (b - a))
    return re.sub(r'@\(([0-9.]+)\)', sub, cuerpo)


# ── lo común: sombras, búferes, tramas, cielo, madera, corazones y el borde de sueño ────────────────────────────────
COMUN = r'''
const rd = Math.round, ease = (u) => u * u * (3 - 2 * u), cl = (v) => Math.max(0, Math.min(1, v));
const hh = (a, b, c) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); };
const C = T.C, K = hex('#141018'), BL = hex('#ffffff');
const mez = (c1, c2, a) => { const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0; };
const dentro = (x, y) => x >= 0 && x <= 319 && y >= 0 && y <= 179;
const osc = (x, y, a) => { x = rd(x); y = rd(y); if (!dentro(x, y)) return; R.pset(x, y, mez(R.pget(x, y), K, a)); };
const aclara = (x, y, c, a) => { x = rd(x); y = rd(y); if (!dentro(x, y)) return; R.pset(x, y, mez(R.pget(x, y), c, a)); };
const sombra = (cx, y, w = 7, a = 0.42) => { for (let i = -w; i <= w; i++) { osc(cx + i, y, a); if (Math.abs(i) < w - 2) osc(cx + i, y + 1, a * 0.7); } };
// un chibi por su CENTRO, con la sombra pegada a los pies
const act = (def, cx, suelo, t, o = {}, conSombra = true) => { if (conSombra) sombra(cx, suelo, 7); return R.actor(def, rd(cx - 7), rd(suelo), t, o); };
// Atom en escena, por su centro, con su sombra
const atom = (cx, suelo, t, o = {}, conSombra = true) => { if (conSombra) sombra(cx, suelo, rd(7 * (o.s ?? 1)), 0.4); return T.AT.atom(R, rd(cx), rd(suelo), t, o); };
const CACHE = new Map();
const horno = (k, f) => { if (!CACHE.has(k)) { const b = R.nuevo(), prev = R.usar(b); f(); R.usar(prev); CACHE.set(k, b); } return CACHE.get(k); };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const trama = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
// degradado tramado de franjas (cols de arriba abajo) entre y0 e y1, de x0 a x1
const grad = (y0, y1, cols, x0 = 0, x1 = 319) => { const n = cols.length - 1;
  for (let y = y0; y <= y1; y++) { const u = (y - y0) / Math.max(1, y1 - y0) * n, k = Math.min(n - 1, Math.floor(u)), f = u - k;
    for (let x = x0; x <= x1; x++) R.pset(x, y, f > trama(x, y) ? cols[k + 1] : cols[k]); } };
// una nube de tres tonos (sombra abajo, cuerpo, luz arriba) en (cx, cy)
const nube = (cx, cy, w, c) => { const h = Math.max(3, rd(w * 0.32));
  for (let j = -h; j <= h; j++) for (let i = -w; i <= w; i++) { const bul = Math.sin((i / w + 1) * 4.1 + cx * 0.01) * 0.25 + 0.75, e = (i / w) ** 2 + (j / (h * bul)) ** 2;
    if (e > 1 || j > h * 0.55) continue; const x = rd(cx + i), y = rd(cy + j); if (!dentro(x, y)) continue; if (x >= 274 && y <= 46) continue;
    R.pset(x, y, j > h * 0.18 ? c[0] : j < -h * 0.35 && i < w * 0.4 ? c[2] : c[1]); } };
// tres capas de nubes a tres velocidades (lejos lentas y pequeñas), en la banda y0…y0+18
const nubes = (t, c, y0 = 50, k0 = 0, n = 6) => { for (let k = 0; k < n; k++) { const capa = k % 3, v = [0.8, 1.8, 3.2][capa], w = [9, 14, 20][capa], y = y0 + [10, 4, -2][capa] + rd(hh(k, k0, 2) * 14);
  const W = 320 + 2 * w + 40, x = ((hh(k, k0, 1) * W + t * v) % W) - w - 20; nube(x, y, w + rd(hh(k, k0, 3) * 5), c); } };
// estrellas que titilan en un recuadro (fuera de la zona de Atom y de la barra del año)
const estrellas = (t, x0, y0, x1, y1, n, k0 = 0) => { for (let k = 0; k < n; k++) { const x = rd(x0 + hh(k, k0, 21) * (x1 - x0)), y = rd(y0 + hh(k, k0, 22) * (y1 - y0));
  if ((x >= 274 && y <= 46) || (x >= 18 && x <= 172 && y <= 21)) continue; const b = Math.sin(t * (1.5 + hh(k, k0, 23) * 3) + k); const c = b > 0.6 ? hex('#ffffff') : b > -0.2 ? hex('#c8d0f0') : hex('#6a70a0');
  R.pset(x, y, c); if (k % 9 === 0 && b > 0.7) { aclara(x - 1, y, c, 0.5); aclara(x + 1, y, c, 0.5); aclara(x, y - 1, c, 0.5); aclara(x, y + 1, c, 0.5); } } };
// madera con vetas: cols = [sombra, base, luz]
const madera = (x0, y0, x1, y1, cols, sem = 0) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
  const v = Math.sin(x * 0.045 + Math.sin(y * 0.21 + sem) * 2.2 + y * 0.9 + sem) + (hh(x >> 3, y, sem) - 0.5) * 0.5;
  R.pset(x, y, v > 0.82 ? cols[2] : v < -0.75 ? cols[0] : ((x * 3 + y * 7) % 13 === 0 && v < 0) ? cols[0] : cols[1]); }
  for (let k = 0; k < 6; k++) { const nx = rd(x0 + hh(k, sem, 41) * (x1 - x0)), ny = rd(y0 + hh(k, sem, 42) * (y1 - y0)); for (let a = -2; a <= 2; a++) { R.pset(nx + a, ny, cols[0]); if (Math.abs(a) < 2) R.pset(nx + a, ny - 1, cols[0]); } } };
// tablas verticales con junta y vetas (los paneles de madera de los setenta)
const tablas = (x0, y0, x1, y1, cols, paso = 14, sem = 3) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const k = Math.floor((x - x0) / paso), lx = (x - x0) % paso;
  const v = Math.sin(y * 0.09 + k * 2.1 + Math.sin(y * 0.031 + k) * 2.5 + lx * 0.5) + (hh(x >> 1, y >> 2, sem + k) - 0.5) * 0.6;
  R.pset(x, y, lx === 0 ? cols[0] : lx === 1 ? cols[3] : v > 0.9 ? cols[2] : v < -0.85 ? cols[0] : cols[1]); } };
// un corazón de 7×6 (los «me gusta»)
const CORA = ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'];
const corazon = (x, y, c, cs, s = 1) => { for (let j = 0; j < 6; j++) for (let i = 0; i < 7; i++) if (CORA[j][i] === '#') { const col = j === 0 || (j === 1 && i < 3) ? mez(c, BL, 0.45) : j >= 4 ? cs : c;
  for (let a = 0; a < s; a++) for (let b = 0; b < s; b++) { const px = rd(x + i * s + a), py = rd(y + j * s + b); if (dentro(px, py)) R.pset(px, py, col); } } };
// el borde de sueño de la leyenda (viñeteado tramado de oro y turquesa con motas), fuera de la barra y de la zona de Atom
const ORO = hex('#f8d870'), TURQ = hex('#7ae0d8');
const sueno = (t, f = 1, ys = 0) => { const W = 30;
  for (let y = ys; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.min(x, 319 - x, y * 1.5, (179 - y) * 1.5); if (d >= W) { if (x < W) continue; x = 319 - W; continue; }
    if ((x >= 274 && y <= 48) || (x >= 16 && x <= 176 && y <= 22)) continue; const a = (1 - d / W) ** 2 * 0.62 * f;
    if (a > trama(x, y)) aclara(x, y, (x + y + rd(t * 6)) % 23 < 11 ? ORO : TURQ, 0.42); }
  for (let k = 0; k < 16; k++) { const u = (t * 0.15 + hh(k, 1, 77)) % 1, ang = hh(k, 2, 77) * 6.283, x = 160 + Math.cos(ang) * (150 + u * 10), y = 90 + Math.sin(ang) * (84 + u * 6);
    if ((x >= 274 && y <= 48) || (x >= 16 && x <= 176 && y <= 22) || y < ys) continue; const b = Math.sin(u * Math.PI); aclara(x, y, ORO, 0.8 * b); if (b > 0.7) { aclara(x + 1, y, ORO, 0.4); aclara(x - 1, y, ORO, 0.4); aclara(x, y - 1, ORO, 0.4); aclara(x, y + 1, ORO, 0.4); } } };
// un anillo de luz que se abre (destello) en (cx, cy) hasta r, con u 0–1
const destello = (cx, cy, r, u, c = ORO) => { if (u <= 0 || u >= 1) return; const rr = r * ease(u); for (let a = 0; a < 6.283; a += 1 / Math.max(6, rr)) { aclara(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.8, c, 0.8 * (1 - u)); aclara(cx + Math.cos(a) * (rr - 1), cy + Math.sin(a) * (rr - 1) * 0.8, c, 0.4 * (1 - u)); } };
// motas de polvo o arena que bailan en un recuadro
const motas = (t, x0, y0, x1, y1, n, c, k0 = 0, a = 0.6) => { for (let k = 0; k < n; k++) { const x = x0 + ((hh(k, k0, 51) * (x1 - x0) + t * (2 + hh(k, k0, 52) * 4)) % (x1 - x0)), y = y0 + ((hh(k, k0, 53) * (y1 - y0) + Math.sin(t * 0.7 + k) * 4) % (y1 - y0) + (y1 - y0)) % (y1 - y0);
  if (Math.sin(t * 2 + k * 1.3) > -0.3) aclara(x, y, c, a); } };
'''

# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
E['af-cristales'] = ('Los cristales del abismo', '''// AF-CRISTALES (frases 19–20), 1974, cartela «1974». Ocho planos:
// 1. EL ABISMO (triangulo 'abismo' general, la leyenda con su borde de sueño): Atom baja nadando entre las ruinas, se posa en
//    la arena y, en «legend», el cristal destella; él lo señala, asombrado.
// 2. EL TEMPLO DE POSEIDÓN (ciudad 'templo' general, segundo uso; la leyenda): delante de la estatua, el cristal enorme;
//    en «draw power from the sun» un haz de sol entra en diagonal y lo carga, y destella en «sun»; un rey lo señala, el
//    otro llega y alza los brazos, y un sirviente trae una ofrenda.
// 3. EL CRISTAL DE CERCA, YA EN EL FONDO (triangulo 'abismo' cerca): «which supposedly sank»: un tambor de columna y un
//    ánfora bajan por el agua; el tambor cae en la arena con su nube y el cristal parpadea; Atom se cubre y luego lo señala.
// 4. EL TRIÁNGULO DE NOCHE (triangulo 'noche' general): Atom y una turista en la barquita; en «Bermuda Triangle» una línea
//    de puntos de oro une los tres faros, que destellan; en «craze» la turista hace dos fotos con flash; el carguero pasa.
// 5. EL DESPACHO DE BERLITZ, 1974 (fondo pintado por la escena): Berlitz, detrás de su mesa, coge el cristal pequeño de
//    pisapapeles y lo pone sobre la carta del mar con el triángulo en «put the two together»; en «born», brilla y «!».
// 6. EL CORTE DEL MAR (fondo pintado: cielo de noche arriba, el abismo de la leyenda abajo, con borde de sueño): el cristal
//    brilla en el fondo en «still glowing» y su rayo sube; el barco que pasa por encima se deshace en «ships» y el avión
//    en «planes»; Atom, de luciérnaga, lo mira y le sale un «?».
// 7. DESDE DENTRO DE LA BARCA (triangulo 'noche' cerca): GAG 6, la brújula de Atom gira cada vez más deprisa y, en
//    «insurers», sale volando de su mano; en «Coast Guard» pasa una patrullera blanca con su foco, tranquila.
// 8. LA CARTA DE NAVEGACIÓN (inserto en la mesa): barquitos que cruzan el Triángulo, el canal de la Mancha, el
//    Mediterráneo, el golfo de México y el golfo Pérsico, todos igual de llenos; una mano con un lápiz rodea cada mar.''', r'''
const P2 = @(4.85), P3 = @(9.25), P4 = @(13.6), P5 = @(17.4), P6 = @(21.4), P7 = @(27.6), P8 = @(31.7);
const LEGEND = @(3.48), CRYST = @(4.92), POWER = @(7.66), SUN = @(8.46), SANK = @(10.02), ISLAND = @(11.5);
const BERMUDA = @(14.84), TRIANGLE = @(15.22), CRAZE = @(16.36), BERLITZ = @(17.7), TOGETHER = @(19.08), BORN = @(21.1);
const THOSE = @(21.9), FLOOR = @(24.22), SHIPS = @(25.44), PLANES = @(26.16), INSURERS = @(28.88), COAST = @(30.0);
const AREA = @(32.58), OTHER = @(33.66), SEAS = @(33.9), BUSY = @(34.86);

// ── 1 · el abismo: Atom baja nadando y descubre el cristal ─────────────────────────────────────────────────────
const p1 = (t) => {
  const brillo = 0.5 + 0.45 * ease(tramo(t, LEGEND - 0.5, LEGEND + 0.2));
  const r = T.triangulo(R, t, { encuadre: 'abismo', brillo });
  destello(r.cristal[0], r.cristal[1] - 30, 46, tramo(t, LEGEND - 0.1, LEGEND + 1.1), hex('#c8fff4'));
  const u = ease(tramo(t, 0.2, 2.8)), x = lerp(40, 72, u), y = lerp(92, 164, u) + (u < 1 ? Math.sin(t * 5) * 1.5 : 0);
  // burbujas que suben de Atom mientras baja; la nube de arena al posarse
  for (let k = 0; k < 6; k++) { const b = (t * 0.8 + k * 0.17) % 1; if (t < 3.4) aclara(x + 3 + Math.sin(t * 3 + k * 2) * 2, y - 28 - b * 50, hex('#e0f8ff'), 0.8 * (1 - b)); }
  const pu = tramo(t, 2.8, 3.9); if (pu > 0 && pu < 1) for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI, rr = 4 + pu * 12; aclara(x + Math.cos(a) * rr * (k % 2 ? 1 : -1), 163 - Math.sin(a) * rr * 0.4, hex('#e8d8a8'), 0.7 * (1 - pu)); }
  atom(x, y, t, { pose: u < 1 ? 'brazos' : t > LEGEND ? 'senala' : 'quieto', dir: 1, cara: t > LEGEND ? 'sorpresa' : 'normal' }, u >= 1);
  T.trianguloDelante(R, t, { encuadre: 'abismo' });
};

// ── 2 · el templo de la leyenda: el cristal bebe del sol ───────────────────────────────────────────────────────
const p2 = (t) => {
  const r = T.ciudad(R, t, { encuadre: 'templo' });
  const CX = 160, CY = 150, carga = ease(tramo(t, POWER - 0.2, SUN + 0.1));
  // el haz de sol que entra en diagonal desde lo alto (fuera de la barra del año y de la zona de Atom) y crece hasta el cristal
  const g = ease(tramo(t, POWER - 0.7, POWER + 0.1)), X0 = 250, Y0 = 0, X1 = CX + 4, Y1 = CY - 40;
  for (let s = 0; s <= g; s += 0.004) { const x = lerp(X0, X1, s), y = lerp(Y0, Y1, s), w = 3 + s * 5, p = Math.max(0, Math.sin(s * 40 - t * 12)) ** 3;
    for (let i = -w; i <= w; i++) { const xx = x + i, f = 1 - Math.abs(i) / (w + 1); if ((xx >= 274 && y <= 48) || (xx <= 174 && y <= 22)) continue; if (trama(rd(xx), rd(y)) < 0.35 + f * 0.65) aclara(xx, y, Math.abs(i) < 2 ? hex('#fff8d0') : ORO, (Math.abs(i) < 2 ? 0.7 : 0.4) * (0.6 + 0.4 * f) + p * 0.2); } }
  // motas de polvo que brillan dentro del haz
  if (g > 0.3) for (let k = 0; k < 14; k++) { const s = ((t * 0.12 + hh(k, 1, 21)) % 1) * g, x = lerp(X0, X1, s) + (hh(k, 2, 21) - 0.5) * 8, y = lerp(Y0, Y1, s); if (y > 24) aclara(x, y, BL, 0.8); }
  T.c_cristal(R, CX, CY, t, { escala: 1.5, brillo: 0.35 + 0.65 * carga, rayo: false, racimo: true });
  destello(CX, CY - 16, 46, tramo(t, SUN - 0.05, SUN + 1.0));
  // con la energía, las antorchas se avivan y el oricalco de los muros centellea
  if (t > SUN) for (let k = 0; k < 20; k++) { const x = 10 + hh(k, 3, 9) * 300, y = 60 + hh(k, 4, 9) * 60; if (Math.sin(t * 6 + k * 2.3) > 0.5) aclara(x, y, ORO, 0.9); }
  // los reyes: uno señala el cristal; el otro llega y alza los brazos al sol; un sirviente trae una ofrenda de fruta
  const v = ease(tramo(t, P2 + 0.2, P2 + 2.0)), x2 = lerp(20, 112, v);
  act(EL.reyAtlanteAF, 214, 158, t, { dir: -1, dedo: t > CRYST, sorpresa: t > SUN && t < SUN + 1.2, habla: t < CRYST + 0.6 && Math.sin(t * 7) > 0 });
  act(EL.reyAtlante2AF, x2, 160, t, { dir: 1, anda: v > 0 && v < 1, brazos: t > POWER && t < SUN + 1.4, sonrisa: t > SUN });
  const w = ease(tramo(t, P2 + 0.8, P3 - 0.4)), x3 = lerp(330, 262, w), rs = act(EL.ateniense2AF, x3, 164, t, { dir: -1, anda: w > 0 && w < 1, sostiene: true, sorpresa: t > SUN && t < SUN + 0.9 });
  const [mx, my] = rs.mano; R.disco(rd(mx), rd(my) + 1, 4, K); R.rect(rd(mx) - 4, rd(my), rd(mx) + 4, rd(my) + 2, hex('#c8a040')); R.disco(rd(mx) - 2, rd(my) - 1, 2, hex('#d84a3a')); R.disco(rd(mx) + 2, rd(my) - 1, 2, hex('#7ab83a'));
  T.ciudadDelante(R, t, { encuadre: 'templo' });
};

// ── 3 · se hundió con la isla: el cristal, ya en el fondo, y lo que cae ─────────────────────────────────────────
// un tambor de columna estriado, tumbado: el fuste con sus estrías horizontales, luz arriba y sombra abajo, la cara del
// corte a la derecha con sus anillos, algas y percebes
const tambor = (cx, cy) => { cx = rd(cx); cy = rd(cy);
  for (let j = -7; j <= 7; j++) { const f = Math.sqrt(1 - (j / 7.6) ** 2); for (let i = -12; i <= 8; i++) { const est = ((j + 7) % 3 === 0), c = Math.abs(j) === 7 ? hex('#3a4a4a') : j < -3 ? (est ? hex('#c8c4b0') : hex('#ece6d4')) : j > 3 ? (est ? hex('#7a8078') : hex('#a8a898')) : (est ? hex('#a8a494') : hex('#d4cebc'));
    R.pset(cx + i, cy + j, i === -12 ? hex('#3a4a4a') : c); } }
  for (let j = -7; j <= 7; j++) for (let i = 0; i <= 4; i++) { const e = (i / 4.5) ** 2 + (j / 7.5) ** 2; if (e > 1) continue; R.pset(cx + 9 + i, cy + j, e > 0.75 ? hex('#4a5a5a') : e > 0.4 ? hex('#d8d4c4') : e > 0.15 ? hex('#bcb8a8') : hex('#e8e4d4')); }
  for (let k = 0; k < 6; k++) { R.pset(cx - 10 + k * 3, cy + 5 + (k % 2), hex('#3a7a4a')); R.pset(cx - 10 + k * 3, cy + 6, hex('#2a5a3a')); } R.pset(cx - 4, cy - 2, hex('#e8a080')); R.pset(cx + 2, cy + 1, hex('#e8a080')); };
const anfora = (cx, cy) => { R.disco(rd(cx), rd(cy), 5, K); R.disco(rd(cx), rd(cy), 4, hex('#c06a3a')); R.rect(rd(cx) - 1, rd(cy) - 9, rd(cx) + 1, rd(cy) - 4, hex('#a85a30')); R.rect(rd(cx) - 3, rd(cy) - 9, rd(cx) + 3, rd(cy) - 9, K);
  R.pset(rd(cx) - 2, rd(cy) - 2, hex('#e8a070')); R.pset(rd(cx) - 3, rd(cy) - 6, K); R.pset(rd(cx) + 3, rd(cy) - 6, K); R.linea(rd(cx) - 3, rd(cy) + 1, rd(cx) + 3, rd(cy) + 1, hex('#2a1a10')); };
const p3 = (t) => {
  const golpe = SANK + 0.5, tiembla = t > golpe ? Math.exp(-(t - golpe) * 2.5) : 0;
  const r = T.triangulo(R, t, { encuadre: 'abismo', camara: 'cerca', brillo: 0.85 - 0.4 * tiembla * (Math.sin(t * 40) > 0 ? 1 : 0.3) });
  // el tambor de columna cae despacio, girando un poco, y se posa en la arena (libre x 110–156)
  const c = tramo(t, P3, golpe), ty = lerp(-12, 166, c * c);
  tambor(132 + Math.sin(c * 5) * 3, ty);
  const pu = tramo(t, golpe, golpe + 1.4); if (pu > 0 && pu < 1) for (let k = 0; k < 22; k++) { const a = hh(k, 1, 3) * Math.PI, rr = 6 + pu * (14 + hh(k, 2, 3) * 10); aclara(132 + Math.cos(a) * rr, 168 - Math.sin(a) * rr * 0.6, hex('#efe0b0'), 0.75 * (1 - pu)); }
  // el ánfora baja más despacio, de lado, con su hilo de burbujas
  const a2 = tramo(t, P3 + 0.6, P4 + 0.6), ay = lerp(-10, 150, a2);
  anfora(262 + Math.sin(t * 1.7) * 4, ay); for (let k = 0; k < 4; k++) { const b = (t * 1.1 + k * 0.25) % 1; aclara(262 + Math.sin(t * 1.7) * 4 + Math.sin(k + t * 4), ay - 12 - b * 30, hex('#e0f8ff'), 0.8 * (1 - b)); }
  // Atom se cubre cuando cae y luego señala el cristal, que sigue brillando
  atom(48, 172, t, { dir: 1, pose: t > golpe - 0.3 && t < golpe + 0.9 ? 'brazos' : t > ISLAND - 0.3 ? 'senala' : 'quieto', cara: t > golpe - 0.3 && t < golpe + 1.4 ? 'sorpresa' : t > ISLAND ? 'triste' : 'normal' });
  T.trianguloDelante(R, t, { encuadre: 'abismo', camara: 'cerca' });
};

// ── 4 · el Triángulo de noche: los tres faros y las fotos de los turistas ──────────────────────────────────────
const p4 = (t) => {
  const r = T.triangulo(R, t, { encuadre: 'noche', barcoX: rd(150 + (t - P4) * 6) });
  // la línea de puntos de oro que une los tres faros, tramo a tramo
  const F = r.faros, u = tramo(t, BERMUDA - 0.15, TRIANGLE + 0.6) * 3;
  for (let s = 0; s < 3; s++) { const a = F[[0, 2, 1][s]], b = F[[2, 1, 0][s]], f = cl(u - s); if (f <= 0) continue; const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    for (let d = 0; d <= L * f; d += 4) { const x = a[0] + (b[0] - a[0]) * d / L, y = a[1] + (b[1] - a[1]) * d / L, p = 0.7 + 0.3 * Math.sin(d * 0.3 - t * 6); aclara(x, y, hex('#fff4c0'), p); aclara(x + 1, y, ORO, p); aclara(x, y + 1, ORO, p * 0.8); aclara(x + 1, y + 1, hex('#c8902a'), p * 0.6); } }
  F.forEach((f, k) => destello(f[0], f[1], 24, tramo(t, BERMUDA - 0.2 + [0, 0.8, 0.4][k], BERMUDA + 0.8 + [0, 0.8, 0.4][k]), hex('#fff4c0')));
  // en la barca: Atom señala los faros; la turista hace dos fotos con flash
  const s = r.suelo, foto = (t > CRAZE && t < CRAZE + 0.12) || (t > CRAZE + 0.7 && t < CRAZE + 0.82);
  atom(194, s, t, { dir: -1, pose: t > BERMUDA - 0.3 ? 'senala' : 'quieto', cara: t > TRIANGLE ? 'sorpresa' : 'normal', habla: t < BERMUDA - 0.3 && Math.sin(t * 8) > 0 }, false);
  const tu = act(EL.turistaLF, 224, s, t, { dir: -1, sostiene: [214, s - 17], sonrisa: t > CRAZE }, false);
  const [mx, my] = tu.mano; R.rect(rd(mx) - 5, rd(my) - 3, rd(mx) + 1, rd(my) + 1, K); R.rect(rd(mx) - 4, rd(my) - 2, rd(mx), rd(my), hex('#3a3a46')); R.pset(rd(mx) - 5, rd(my) - 1, hex('#8ab0d8')); R.rect(rd(mx) - 2, rd(my) - 4, rd(mx) - 1, rd(my) - 4, hex('#c8c8d0'));
  if (foto) { for (let k = 0; k < 8; k++) { const a = k * 0.785; R.linea(rd(mx) - 5, rd(my) - 1, rd(mx - 5 + Math.cos(a) * 7), rd(my - 1 + Math.sin(a) * 7), BL); } R.disco(rd(mx) - 5, rd(my) - 1, 3, BL); }
  T.trianguloDelante(R, t, { encuadre: 'noche' });
  if (foto) for (let y = 0; y < 180; y += 1) for (let x = (y & 1); x < 320; x += 2) aclara(x, y, BL, 0.18);
};

// ── 5 · el despacho de Berlitz (1974): junta el cristal y el triángulo ───────────────────────────────────────
const fondoBerlitz = () => horno('berlitz', () => {
  // la pared: yeso crema con su grano arriba (tranquilo bajo la barra del año y en la esquina de Atom), moldura y friso
  for (let y = 0; y < 80; y++) for (let x = 0; x < 320; x++) { const n = hh(x >> 1, y >> 1, 5), m = hh(x >> 3, y >> 2, 6);
    R.pset(x, y, n > 0.9 ? hex('#d6c69e') : n < 0.08 ? hex('#efe2c0') : m > 0.75 ? hex('#e0d0aa') : hex('#e6d6b2')); }
  for (let x = 0; x < 320; x++) { R.pset(x, 0, hex('#b8a47a')); R.pset(x, 1, hex('#f4ead0')); R.pset(x, 2, hex('#c8b48a')); }
  R.rect(0, 78, 319, 81, hex('#6a4626')); R.rect(0, 78, 319, 78, hex('#b8885a')); R.rect(0, 81, 319, 81, hex('#3a2412'));
  tablas(0, 82, 319, 150, [hex('#4a2e18'), hex('#6e4626'), hex('#86582e'), hex('#9a6a3a')], 13, 8);
  // la ventana de noche: la ciudad con sus ventanas, el cielo y la persiana recogida
  R.rect(12, 28, 78, 102, hex('#5a3a1e')); R.rect(14, 30, 76, 100, hex('#0e1430'));
  grad(30, 76, [hex('#0e1430'), hex('#1a2250'), hex('#2a2a5a'), hex('#4a3a6a')], 14, 76);
  for (let k = 0; k < 8; k++) { const x0 = 14 + k * 8, h = 18 + rd(hh(k, 1, 6) * 34); R.rect(x0, 100 - h, x0 + 7, 100, k % 2 ? hex('#1a1e34') : hex('#22263e'));
    for (let j = 100 - h + 3; j < 98; j += 4) for (let i = x0 + 1; i < x0 + 7; i += 2) if (hh(i, j, 7) > 0.55) R.pset(i, j, hh(i, j, 8) > 0.5 ? hex('#f8d878') : hex('#e8b858')); }
  R.rect(44, 30, 45, 100, hex('#5a3a1e')); R.rect(14, 64, 76, 65, hex('#5a3a1e'));
  for (let y = 30; y < 38; y++) R.rect(14, y, 76, y, y % 2 ? hex('#c8b890') : hex('#a89870'));
  R.rect(10, 102, 80, 105, hex('#8a6a3a')); R.rect(10, 102, 80, 102, hex('#c09a62'));
  // el cuadro del velero y el corcho con los recortes (sin letras: dibujos, mapas y fotos), bajo la barra del año
  R.rect(92, 30, 128, 58, hex('#c09a52')); R.rect(94, 32, 126, 56, hex('#7aa8c8')); R.rect(94, 48, 126, 56, hex('#2a5a8a')); for (let x = 95; x < 126; x += 3) R.pset(x, 50 + (x % 2), hex('#8ac0e0'));
  R.poligono([[110, 34], [110, 47], [121, 47]], hex('#f4f0e8')); R.poligono([[108, 36], [108, 47], [99, 47]], hex('#e8e0d0')); R.rect(101, 48, 120, 50, hex('#6a3a1e'));
  R.rect(140, 28, 236, 72, hex('#6a4626')); for (let y = 30; y <= 70; y++) for (let x = 142; x <= 234; x++) { const n = hh(x, y, 9); R.pset(x, y, n > 0.8 ? hex('#a8784a') : n < 0.2 ? hex('#c8986a') : hex('#b88a5a')); }
  const papel = (x0, y0, x1, y1, c, pin) => { R.rect(x0 + 1, y0 + 1, x1 + 1, y1 + 1, hex('#7a5232')); R.rect(x0, y0, x1, y1, c); R.disco(rd((x0 + x1) / 2), y0 + 1, 1, pin); R.pset(rd((x0 + x1) / 2) - 1, y0, BL); };
  papel(146, 34, 166, 56, hex('#f4ecd8'), hex('#d83a3a')); R.poligono([[151, 52], [156, 38], [161, 52]], hex('#8ac8e8')); R.linea(156, 38, 156, 52, hex('#4a8ab8')); R.linea(149, 53, 163, 53, hex('#6a6a6a'));
  papel(172, 36, 198, 56, hex('#9ac0d8'), hex('#3a7ad8')); for (let x = 173; x < 198; x += 3) R.pset(x, 47 + rd(Math.sin(x)), hex('#e8f4ff')); R.rect(179, 42, 191, 44, hex('#3a3a46')); R.rect(183, 39, 185, 41, hex('#3a3a46'));
  papel(204, 32, 228, 50, hex('#f4ecd8'), hex('#e8c83a')); R.linea(207, 41, 225, 41, hex('#6a6a7a')); R.linea(214, 37, 216, 45, hex('#6a6a7a')); R.linea(221, 39, 223, 43, hex('#6a6a7a'));
  papel(176, 58, 196, 70, hex('#e8d8b8'), hex('#3ab85a')); for (let j = 0; j < 2; j++) R.linea(179, 62 + j * 4, 193, 62 + j * 4 + (j % 2 ? 1 : -1), hex('#5a8ab8'));
  papel(208, 54, 230, 69, hex('#d8e8d0'), hex('#d83a3a')); R.disco(219, 62, 4, hex('#3a6a3a')); R.disco(218, 61, 2, hex('#6a9a5a'));
  // el reloj de pared (sin números: puntos)
  R.disco(256, 44, 11, hex('#5a3a1e')); R.disco(256, 44, 9, hex('#f4ecd8')); for (let k = 0; k < 12; k++) R.pset(rd(256 + Math.cos(k * 0.5236) * 7), rd(44 + Math.sin(k * 0.5236) * 7), hex('#3a3a46'));
  // la estantería baja con libros (lomos sin letras) y la planta grande del rincón
  R.rect(0, 108, 44, 150, hex('#3a2412')); for (let s = 0; s < 2; s++) { const y = 110 + s * 20; for (let x = 2; x < 42; x += 4) { const c = [hex('#a83a2a'), hex('#2a5a8a'), hex('#c8a040'), hex('#3a7a4a'), hex('#6a3a6a')][rd(hh(x, s, 4) * 4)]; R.rect(x, y + rd(hh(x, s, 5) * 4), x + 3, y + 17, c); R.pset(x + 1, y + 7, hex('#f0d890')); } R.rect(0, y + 18, 44, y + 19, hex('#6a4626')); }
  R.rect(286, 128, 310, 150, hex('#c06a3a')); R.rect(284, 126, 312, 129, hex('#a85a30'));
  for (let k = 0; k < 9; k++) { const a = -2.6 + k * 0.28, L = 22 + (k % 3) * 6; R.linea(298, 126, rd(298 + Math.cos(a) * L), rd(126 + Math.sin(a) * L), hex('#2a6a3a')); R.linea(299, 126, rd(299 + Math.cos(a) * L), rd(127 + Math.sin(a) * L), hex('#3a8a4a')); R.disco(rd(298 + Math.cos(a) * L), rd(126 + Math.sin(a) * L), 2, hex('#4a9a5a')); }
  // el suelo: moqueta de pelo largo naranja de los setenta
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const n = hh(x, y, 12), m = Math.sin(x * 0.7 + y * 1.3) > 0.6; R.pset(x, y, n > 0.85 ? hex('#e8a050') : n < 0.15 ? hex('#8a4a1e') : m ? hex('#b86a2a') : hex('#c87a34')); }
  for (let x = 0; x < 320; x++) R.pset(x, 150, hex('#3a2412'));
  // la papelera con bolas de papel
  R.poligono([[56, 154], [58, 172], [72, 172], [74, 154]], hex('#5a6a4a')); R.linea(56, 154, 74, 154, hex('#8a9a7a')); for (let k = 0; k < 4; k++) R.disco(60 + k * 4, 153, 2, hex('#f0ece0'));
});
const mesaBerlitz = () => {
  // la mesa de nogal (tablero y 140, frente hasta 166), con cajones y tiradores de latón, apoyada en el suelo
  sombra(166, 167, 70, 0.4);
  R.rect(96, 139, 236, 142, hex('#3a2412')); R.rect(96, 139, 236, 139, hex('#c8966a')); madera(98, 140, 234, 141, [hex('#6a4022'), hex('#8a5630'), hex('#a8703e')], 2);
  R.rect(100, 143, 232, 166, hex('#4a2c16')); madera(102, 144, 230, 165, [hex('#4a2c16'), hex('#6a4022'), hex('#7a4c2a')], 5);
  for (const x of [106, 190]) { R.rect(x, 147, x + 34, 157, hex('#3a2412')); R.rect(x + 1, 148, x + 33, 156, hex('#6a4022')); R.rect(x + 14, 151, x + 20, 152, hex('#e8c860')); R.pset(x + 15, 151, hex('#fff0a0')); }
};
const p5 = (t) => {
  R.copiar(fondoBerlitz());
  // vida: el reloj que anda, ventanas que se encienden, un coche con sus faros por la calle de la ventana
  const a = t * 1.0; R.linea(256, 44, rd(256 + Math.cos(a) * 7), rd(44 + Math.sin(a) * 7), hex('#d83a3a')); R.linea(256, 44, rd(256 + Math.cos(a / 12) * 5), rd(44 + Math.sin(a / 12) * 5), K);
  for (let k = 0; k < 4; k++) if (Math.sin(t * 0.8 + k * 2) > 0.3) R.pset(18 + k * 15, 78 + k * 4, hex('#f8e8a0'));
  const cx = ((t * 18) % 100) + 4; if (cx < 74) { R.rect(rd(cx), 97, rd(cx) + 6, 99, hex('#2a2a3a')); aclara(cx + 8, 98, hex('#fff0a0'), 0.9); aclara(cx + 9, 98, hex('#fff0a0'), 0.6); }
  // Berlitz, detrás de la mesa (asoman la cabeza y los hombros): coge el cristal de la pila de libros y lo pone delante de
  // la carta del mar con el triángulo, en «put the two together»
  const coge = tramo(t, BERLITZ + 0.1, TOGETHER - 0.5), pone = tramo(t, TOGETHER - 0.5, TOGETHER + 0.2);
  const A = [142, 133], B2 = [196, 139];
  let px = A[0], py = A[1]; if (coge >= 1) { const e = ease(pone); px = lerp(A[0], B2[0], e); py = lerp(A[1], B2[1], e) - Math.sin(e * Math.PI) * 10; }
  const lleva = coge >= 0.6 && pone < 1, sx = 168;
  const ber = act(EL.berlitzAF, sx, 147, t, { dir: coge < 1 ? -1 : pone < 1 ? 1 : 1, sostiene: lleva ? [rd(px), rd(py) - 6] : coge > 0.2 && coge < 0.6 ? [A[0] + 3, A[1] - 6] : false,
    habla: (t < BERLITZ + 0.1 || (t > TOGETHER + 0.4 && t < BORN - 0.2)) && Math.sin(t * 7) > 0, sorpresa: t > BORN && t < BORN + 0.8, sonrisa: t > BORN + 0.8, dedo: t > BORN + 0.2 }, false);
  mesaBerlitz();
  // sobre la mesa: la máquina de escribir con su hoja, la pila de libros, la carta del mar de pie en su atril
  R.rect(104, 125, 132, 139, K); R.rect(105, 126, 131, 138, hex('#3a6a5a')); R.rect(107, 134, 129, 137, hex('#2a2a30')); for (let i = 108; i < 129; i += 2) R.pset(i, 135, hex('#d0d0c8'));
  R.rect(108, 113, 128, 126, hex('#f8f4e8')); for (let j = 116; j < 125; j += 2) R.linea(110, j, 110 + rd(hh(j, 1, 2) * 12) + 3, j, hex('#9a9a9a'));
  for (let k = 0; k < 3; k++) { R.rect(134 - k, 135 - k * 2, 150 + k, 136 - k * 2, K); R.rect(135 - k, 135 - k * 2, 149 + k, 135 - k * 2, [hex('#2a4a8a'), hex('#a83a2a'), hex('#2a4a8a')][k]); R.rect(135 - k, 136 - k * 2, 149 + k, 136 - k * 2, hex('#f0e8d0')); }
  const CX0 = 182, CY0 = 110, CX1 = 226, CY1 = 136;
  R.rect(CX0 - 2, CY0 - 2, CX1 + 2, CY1 + 2, hex('#5a3a1e')); R.rect(CX0, CY0, CX1, CY1, hex('#8ab8d8'));
  for (let y = CY0; y <= CY1; y += 3) for (let x = CX0 + ((y / 3) % 2 ? 1 : 3); x < CX1; x += 5) R.pset(x, y, hex('#c8e4f4'));
  R.poligono([[CX0, CY0], [CX0 + 12, CY0], [CX0 + 8, CY0 + 10], [CX0, CY0 + 14]], hex('#d8c08a')); R.poligono([[CX1, CY1 - 8], [CX1 - 6, CY1], [CX1, CY1]], hex('#d8c08a'));
  const tri = [[192, 128], [206, 116], [218, 130]], luz = ease(tramo(t, TOGETHER + 0.2, BORN));
  for (let s = 0; s < 3; s++) { const a2 = tri[s], b = tri[(s + 1) % 3]; for (let d = 0; d <= 1; d += 0.07) { const x = rd(lerp(a2[0], b[0], d)), y = rd(lerp(a2[1], b[1], d)); R.pset(x, y, luz > 0.5 && Math.sin(d * 20 - t * 8) > 0 ? ORO : hex('#2a4a7a')); } }
  tri.forEach(([x, y]) => R.disco(x, y, 1, hex('#d83a3a')));
  R.linea(CX0 + 6, CY1 + 2, CX0 + 2, 139, hex('#3a2412')); R.linea(CX1 - 6, CY1 + 2, CX1 - 2, 139, hex('#3a2412'));
  // el cristal (pisapapeles): sobre los libros, en la mano, o delante de la carta, donde se enciende
  const sobre = pone >= 1, cxr = lleva ? ber.mano[0] : sobre ? B2[0] : A[0], cyr = lleva ? ber.mano[1] + 8 : sobre ? B2[1] : A[1];
  T.c_cristal(R, rd(cxr), rd(cyr), t, { escala: 0.55, brillo: sobre ? 0.5 + 0.45 * luz : 0.3, rayo: sobre && t > BORN - 0.3, rayoHasta: 96, racimo: false });
  if (sobre) for (const [x, y] of tri) { const f = luz * (0.6 + 0.4 * Math.sin(t * 5 + x)); for (let d = 0; d <= 1; d += 0.05) if (trama(rd(lerp(B2[0], x, d)), rd(lerp(B2[1] - 6, y, d))) < f * 0.6) aclara(lerp(B2[0], x, d), lerp(B2[1] - 6, y, d), hex('#c8fff4'), 0.6); }
  // «the idea was born»: la luz del cristal inunda el despacho, cada vez más
  const nace = ease(tramo(t, TOGETHER + 0.2, BORN + 0.3)); if (nace > 0) for (let yy = 24; yy < 166; yy++) for (let xx = 60; xx < 300; xx++) { const d = Math.hypot((xx - B2[0]) / 120, (yy - B2[1] + 14) / 80); if (d < 1 && trama(xx, yy) < (1 - d) * nace * 0.75) aclara(xx, yy, hex('#a8fff0'), 0.32); }
  destello(B2[0], B2[1] - 8, 26, tramo(t, BORN - 0.1, BORN + 0.9), hex('#c8fff4'));
  if (t > BORN + 0.15) R.icono('!', sx - 2, 104 - rd(Math.min(1, (t - BORN - 0.15) * 4) * 4), hex('#f8d040'), K, 2);
  // la taza que humea, el ventilador de mesa que gira y el flexo verde con su cono de luz
  R.rect(236 - 6, 130, 236 + 1, 139, K); R.rect(236 - 5, 131, 236, 138, hex('#e86a2a')); R.rect(237, 133, 239, 136, K); for (let k = 0; k < 3; k++) { const b = (t * 0.6 + k / 3) % 1; aclara(233 + Math.sin(t * 2 + k * 2) * 2, 127 - b * 14, BL, 0.5 * (1 - b)); }
  R.rect(259, 140, 261, 150, hex('#3a3a46')); R.rect(254, 149, 266, 151, hex('#3a3a46')); R.disco(260, 133, 8, hex('#7a8a96')); R.disco(260, 133, 7, hex('#c8d4dc'));
  for (let k = 0; k < 3; k++) { const a3 = t * 14 + k * 2.094; R.linea(260, 133, rd(260 + Math.cos(a3) * 6), rd(133 + Math.sin(a3) * 6), hex('#5a6a76')); } R.disco(260, 133, 1, K); sombra(260, 152, 8, 0.3);
  R.rect(96, 136, 104, 138, hex('#2a5a3a')); R.linea(100, 136, 94, 112, hex('#2a5a3a')); R.poligono([[88, 110], [102, 106], [104, 114], [92, 118]], hex('#3a7a4a'));
  for (let y = 116; y < 139; y++) for (let x = 92; x < 150; x++) { const u = (y - 116) / 23, w = 5 + u * 22; if (Math.abs(x - (98 + u * 18)) < w && trama(x, y) < 0.22) aclara(x, y, hex('#fff0b0'), 0.22); }
};

// ── 6 · el corte del mar: el cristal brilla en el fondo y el barco y el avión se deshacen (la idea de Berlitz) ──
const p6 = (t) => {
  // el abismo de la leyenda, pintado en un búfer y copiado abajo (bajo la superficie, desplazado 42 px)
  const AB = CACHE.get('abBuf') ?? (() => { const b = R.nuevo(); CACHE.set('abBuf', b); return b; })();
  const brillo = 0.6 + 0.35 * ease(tramo(t, THOSE - 0.3, THOSE + 0.4)) + 0.05 * Math.sin(t * 3);
  const prev = R.usar(AB); T.triangulo(R, t, { encuadre: 'abismo', brillo, borde: false }); R.usar(prev);
  // arriba, la noche: cielo tramado, estrellas, la luna con su halo, nubes de tres tonos a tres velocidades
  grad(0, 100, [hex('#060a1e'), hex('#0c1430'), hex('#142048'), hex('#1e2c5a'), hex('#2a3a6a')]);
  estrellas(t, 0, 0, 320, 80, 70, 3);
  R.disco(64, 34, 9, hex('#e8ecf4')); R.disco(62, 32, 7, hex('#f8faff')); R.pset(66, 36, hex('#c8ccd8')); R.pset(60, 37, hex('#d0d4e0'));
  for (let j = -20; j <= 20; j++) for (let i = -24; i <= 24; i++) { const d = Math.hypot(i, j) / 24; if (d > 0.4 && d < 1 && trama(64 + i, 34 + j) < (1 - d) * 0.5) aclara(64 + i, 34 + j, hex('#8aa0d0'), 0.3); }
  nubes(t, [hex('#1a2448'), hex('#2a3660'), hex('#46557e')], 46, 4, 6);
  // la superficie del mar: ondas tramadas y el reguero de la luna
  const WL = (x) => 104 + rd(Math.sin(x * 0.11 + t * 2) * 1.2 + Math.sin(x * 0.037 - t) * 0.8);
  for (let x = 0; x < 320; x++) { const w = WL(x); for (let y = 90; y < w; y++) { const u = (y - 90) / 14, o = Math.sin(x * 0.3 + y * 2.1 - t * 3); R.pset(x, y, o > 0.75 ? hex('#4a6a9a') : u < 0.5 ? hex('#1a2c54') : hex('#22366a')); }
    if (Math.abs(x - 64) < 6 - (w - 92) * 0.1 && Math.sin(x * 1.7 + t * 5) > 0) R.pset(x, 96 + (x % 5), hex('#d0dcf0')); }
  // abajo, el abismo: filas 62… del búfer bajo la línea del agua
  const B = R.buf; for (let x = 0; x < 320; x++) { const w = WL(x); for (let y = w; y < 180; y++) B[y * 320 + x] = AB[(y - 42) * 320 + x]; R.pset(x, w, hex('#8ad0e8')); if ((x + rd(t * 8)) % 7 < 3) R.pset(x, w + 1, hex('#5ab0c8')); }
  // el rayo del cristal (190, 85 la punta) atraviesa la superficie
  const CX = 190, sube = ease(tramo(t, THOSE, FLOOR));
  for (let y = 84; y > 84 - 70 * sube; y--) { const w = 2 + (84 - y) * 0.05; for (let i = -w; i <= w; i++) aclara(CX + i, y, Math.abs(i) < 1 ? hex('#e0fff8') : TURQ, (1 - Math.abs(i) / (w + 1)) * 0.55 * (0.7 + 0.3 * Math.sin(y * 0.3 + t * 8))); }
  // el barco que pasa por encima y se deshace (tramado) al entrar en el rayo
  const bx = lerp(-40, 230, tramo(t, P6, SHIPS + 1.0)), fb = tramo(t, SHIPS - 0.2, SHIPS + 0.8);
  const barco = () => { R.poligono([[bx - 22, 96], [bx + 24, 96], [bx + 18, 104], [bx - 18, 104]], hex('#2a2e3a')); R.rect(rd(bx) - 18, 99, rd(bx) + 18, 100, hex('#8a3a2a'));
    for (let k = 0; k < 5; k++) R.rect(rd(bx) - 16 + k * 6, 91, rd(bx) - 12 + k * 6, 95, [hex('#c84a3a'), hex('#3a7ab8'), hex('#d8a83a'), hex('#4a9a5a'), hex('#c84a3a')][k]);
    R.rect(rd(bx) + 12, 84, rd(bx) + 20, 95, hex('#e8e4dc')); R.rect(rd(bx) + 13, 86, rd(bx) + 19, 87, hex('#f8d878')); R.rect(rd(bx) + 15, 79, rd(bx) + 17, 83, hex('#3a3a46')); R.pset(rd(bx) + 21, 84, hex('#d83a3a')); };
  if (fb < 1) { const ant = R.buf.slice(); barco(); if (fb > 0) { const B2 = R.buf; for (let y = 76; y < 106; y++) for (let x = rd(bx) - 24; x < rd(bx) + 26; x++) { if (!dentro(x, y)) continue; const i = y * 320 + x; if (B2[i] !== ant[i]) { if (trama(x, y) < fb) B2[i] = ant[i]; else if (trama(x, y) < fb + 0.25) B2[i] = mez(B2[i], TURQ, 0.6); } } } }
  // la estela del barco y el humo
  if (fb < 0.6) for (let k = 0; k < 10; k++) { const x = bx - 24 - k * 5; aclara(x, 104 + (k % 2), hex('#c8e0f0'), 0.6 - k * 0.05); aclara(bx + 16 - k * 3, 76 - k * 2 + Math.sin(t * 3 + k), hex('#7a8096'), 0.5 - k * 0.04); }
  // el avión que cruza con sus luces y también se deshace
  const ax = lerp(320, 120, tramo(t, P6 + 1.0, PLANES + 0.6)), ay = 62 + (ax - 190) * 0.05, fa = tramo(t, PLANES - 0.1, PLANES + 0.7);
  if (fa < 1) { const ant = R.buf.slice(); R.rect(rd(ax) - 8, rd(ay), rd(ax) + 8, rd(ay) + 1, hex('#c8ccd8')); R.poligono([[rd(ax) - 2, rd(ay)], [rd(ax) + 3, rd(ay)], [rd(ax) + 6, rd(ay) + 5], [rd(ax) + 3, rd(ay) + 5]], hex('#a8acb8')); R.rect(rd(ax) + 6, rd(ay) - 3, rd(ax) + 8, rd(ay), hex('#a8acb8'));
    if (Math.sin(t * 9) > 0) R.pset(rd(ax) - 8, rd(ay), hex('#ff4a4a')); if (Math.sin(t * 9 + 2) > 0) R.pset(rd(ax) + 1, rd(ay) + 5, hex('#4aff6a'));
    if (fa > 0) { const B2 = R.buf; for (let y = rd(ay) - 5; y < rd(ay) + 8; y++) for (let x = rd(ax) - 10; x < rd(ax) + 10; x++) { if (!dentro(x, y)) continue; const i = y * 320 + x; if (B2[i] !== ant[i] && trama(x, y) < fa) B2[i] = ant[i]; } } }
  // Atom, de luciérnaga bajo el agua a la izquierda, mira y le sale un «?»
  T.AT.luciernaga(R, rd(44 + Math.sin(t * 1.3) * 4), rd(138 + Math.sin(t * 2.1) * 3), t, { cara: t > SHIPS ? 'sorpresa' : 'normal', dir: 1, brillo: 0.7 });
  if (t > PLANES + 0.5) R.icono('?', rd(44 + Math.sin(t * 1.3) * 4) - 2, 120, hex('#f8f0c0'), K);
  sueno(t, 1.1, 106);
};

// ── 7 · gag 6: la brújula que se vuelve loca y sale volando; pasa la patrullera ─────────────────────────────────
const p7 = (t) => {
  const r = T.triangulo(R, t, { encuadre: 'noche', camara: 'cerca' });
  // la patrullera blanca que cruza tranquila por el horizonte con su foco (sin letras ni escudos)
  const gx = lerp(330, 100, tramo(t, COAST - 0.9, P8 + 0.2)), gy = 99;
  if (gx < 330) { R.poligono([[gx - 14, gy - 3], [gx + 16, gy - 3], [gx + 12, gy + 2], [gx - 12, gy + 2]], hex('#e8ecf0')); R.rect(rd(gx) - 12, gy, rd(gx) + 12, gy + 1, hex('#e86a2a'));
    R.rect(rd(gx) - 4, gy - 8, rd(gx) + 6, gy - 4, hex('#f4f6f8')); R.rect(rd(gx) - 3, gy - 7, rd(gx) + 5, gy - 6, hex('#3a4a6a')); R.rect(rd(gx), gy - 12, rd(gx) + 1, gy - 9, hex('#9aa0aa'));
    if (Math.sin(t * 7) > 0) R.pset(rd(gx), gy - 13, hex('#5a9aff'));
    const fa = Math.sin(t * 1.4) * 0.5 - 0.3; for (let d = 4; d < 70; d++) { const x = gx - 4 + Math.cos(Math.PI + fa) * d, y = gy - 6 + Math.sin(Math.PI + fa) * d * 0.25; aclara(x, y, hex('#f8f4d0'), 0.45 * (1 - d / 70)); aclara(x, y + 1, hex('#f8f4d0'), 0.25 * (1 - d / 70)); }
    for (let k = 0; k < 6; k++) aclara(gx + 14 + k * 4, gy + 2, hex('#c8e0f0'), 0.6 - k * 0.09); }
  const SALE = INSURERS - 0.25, s = r.suelo, vuela = tramo(t, SALE, SALE + 0.9);
  const a = atom(150, s, t, { s: 1.6, dir: 1, pose: vuela > 0 && vuela < 1 ? 'brazos' : t > SALE ? 'piensa' : 'sostiene', cara: t > SALE - 0.5 && t < SALE + 1.6 ? 'sorpresa' : t > SALE + 1.6 ? 'triste' : 'normal' }, true);
  const giro = 4 + 30 * tramo(t, P7 + 0.3, SALE) ** 2;
  if (t <= SALE) { const tiembla = tramo(t, SALE - 1.2, SALE) * (Math.sin(t * 50) > 0 ? 1 : -1); T.g_brujula(R, rd(a.mano[0] + 3 + tiembla), rd(a.mano[1] - 5), t, { giro, escala: 1.6 }); }
  else if (vuela < 1) { const x = lerp(a.mano[0] + 2, 40, vuela), y = lerp(a.mano[1] - 3, 60, vuela) - Math.sin(vuela * Math.PI) * 40;
    for (let k = 1; k < 6; k++) { aclara(x + k * 5, y + k * 3, BL, 0.6 - k * 0.1); aclara(x + k * 5, y + k * 3 + 4, BL, 0.4 - k * 0.07); } T.g_brujula(R, rd(x), rd(y), t, { giro: 40, escala: 1.6 - vuela * 0.6 }); }
  else { const c = tramo(t, SALE + 0.9, SALE + 1.6); if (c < 1) for (let k = 0; k < 10; k++) { const ang = Math.PI + k * 0.31; aclara(40 + Math.cos(ang) * 6 * c * 2, 104 + Math.sin(ang) * 6 * c, BL, 0.8 * (1 - c)); } }
  T.trianguloDelante(R, t, { encuadre: 'noche', camara: 'cerca' });
};

// ── 8 · la carta de navegación: otros mares igual de llenos ──────────────────────────────────────────────────
const MX0 = 14, MY0 = 28, MX1 = 266, MY1 = 170;
const PM = MAPAS.equirect([MX0, MY0, MX1, MY1], [-100, 62, -2, 66]);
const RUTAS = [
  { pts: [[-80, 25], [-74, 30], [-68, 34], [-60, 38]], zona: [-71, 26, 13, 8], t: AREA },
  { pts: [[-6, 48], [-2, 50], [2, 51], [6, 53], [8, 55]], zona: [0, 51, 8, 5], t: SEAS },
  { pts: [[-5, 36], [5, 37.5], [15, 36], [25, 34], [32, 32]], zona: [14, 36, 15, 5], t: OTHER },
  { pts: [[-96, 27], [-90, 26], [-84, 24], [-80, 25]], zona: [-89, 25, 8, 4], t: BUSY - 0.3 },
  { pts: [[48, 29], [52, 26], [56, 25], [58, 22], [60, 18]], zona: [53, 25, 7, 5], t: BUSY + 0.2 }];
const fondoCarta = () => horno('carta', () => {
  // la mesa de caoba con el canto, el papel de la carta encima con su sombra
  madera(0, 0, 319, 179, [hex('#3a1e10'), hex('#5a2e18'), hex('#6a3a20')], 9);
  for (let y = 0; y < 52; y++) for (let x = 268; x < 320; x++) R.pset(x, y, mez(R.pget(x, y), hex('#3a2014'), 0.6));
  R.rect(MX0 + 3, MY0 + 3, MX1 + 3, MY1 + 3, hex('#24120a'));
  for (let y = MY0; y <= MY1; y++) for (let x = MX0; x <= MX1; x++) { const n = hh(x >> 1, y >> 1, 31); R.pset(x, y, n > 0.92 ? hex('#a8c4c8') : n < 0.06 ? hex('#cce0dc') : hex('#bcd4d4')); }
  // las líneas de agua que siguen la costa y la retícula punteada
  R.recorte([MX0, MY0, MX1, MY1]);
  for (const pol of Object.values(CONTINENTES)) { const P2 = pol.map(PM).map(([x, y]) => [rd(x), rd(y)]); for (const [dx, dy] of [[-3, 0], [3, 0], [0, -3], [0, 3]]) R.poligono(P2.map(([x, y]) => [x + dx, y + dy]), hex('#a8c8cc')); }
  MAPAS.pintar(R, PM, Object.values(CONTINENTES), (x, y) => (hh(x >> 1, y, 33) < 0.1 ? hex('#d8c08a') : hh(x, y >> 1, 34) < 0.04 ? hex('#b8a070') : hex('#e8d4a0')), { borde: hex('#7a5a3a') });
  for (let lon = -90; lon <= 60; lon += 15) { const [x] = PM([lon, 0]); for (let y = MY0; y <= MY1; y += 3) R.pset(rd(x), y, hex('#8aa8b0')); }
  for (let lat = 0; lat <= 60; lat += 15) { const [, y] = PM([0, lat]); for (let x = MX0; x <= MX1; x += 3) R.pset(x, rd(y), hex('#8aa8b0')); }
  R.recorte(null);
  R.rect(MX0, MY0, MX1, MY0, hex('#5a4a3a')); R.rect(MX0, MY1, MX1, MY1, hex('#5a4a3a')); R.rect(MX0, MY0, MX0, MY1, hex('#5a4a3a')); R.rect(MX1, MY0, MX1, MY1, hex('#5a4a3a'));
  MAPAS.rosa(R, 226, 140, 0);
  // en la mesa, a la derecha: el compás de puntas, un catalejo, la taza y un barquito de madera
  R.linea(280, 70, 300, 120, hex('#c8c8d0')); R.linea(281, 70, 312, 116, hex('#a8a8b0')); R.disco(281, 69, 2, hex('#e8c860'));
  R.rect(274, 140, 314, 145, K); R.rect(275, 141, 313, 144, hex('#c8a040')); R.rect(275, 141, 313, 141, hex('#f0d880')); R.rect(300, 139, 314, 146, hex('#8a6a2a'));
  R.poligono([[280, 160], [304, 160], [300, 168], [284, 168]], hex('#8a5a2a')); R.rect(291, 146, 292, 160, hex('#5a3a1a')); R.poligono([[293, 148], [293, 158], [302, 158]], hex('#f4f0e8'));
});
const barquito = (x, y, d, c) => { R.rect(rd(x) - 2, rd(y), rd(x) + 2, rd(y), K); R.rect(rd(x) - 1, rd(y) - 1, rd(x) + 1, rd(y) - 1, c); R.pset(rd(x) - 3 * d, rd(y), hex('#e8f4f8')); R.pset(rd(x) - 4 * d, rd(y) + (d > 0 ? 0 : 0), hex('#d0e4ec')); };
const p8 = (t) => {
  R.copiar(fondoCarta());
  R.recorte([MX0 + 1, MY0 + 1, MX1 - 1, MY1 - 1]);
  // los barquitos que recorren cada ruta, igual de llenas (ida y vuelta)
  RUTAS.forEach((ru, k) => { const P2 = ru.pts.map(PM); const L = P2.length - 1;
    for (let n = 0; n < 7; n++) { const ida = n % 2 === 0, u = ((t * 0.05 + n / 7 + hh(k, n, 61) * 0.1) % 1), f = (ida ? u : 1 - u) * L, i = Math.min(L - 1, Math.floor(f)), fr = f - i;
      const x = lerp(P2[i][0], P2[i + 1][0], fr) + (n % 3 - 1) * 2, y = lerp(P2[i][1], P2[i + 1][1], fr) + (n % 3 - 1);
      barquito(x, y, (P2[i + 1][0] - P2[i][0]) * (ida ? 1 : -1) >= 0 ? 1 : -1, [hex('#c83a2a'), hex('#2a4a8a'), hex('#3a6a3a')][n % 3]); } });
  // el Triángulo, un poco marcado, y los círculos de lápiz que la mano traza en cada mar
  let lapiz = null;
  RUTAS.forEach((ru) => { const [cx, cy] = PM([ru.zona[0], ru.zona[1]]), [ex] = PM([ru.zona[0] + ru.zona[2], ru.zona[1]]), [, ey] = PM([ru.zona[0], ru.zona[1] + ru.zona[3]]);
    const rx = Math.abs(ex - cx), ry = Math.abs(ey - cy), u = tramo(t, ru.t - 0.45, ru.t + 0.05); if (u <= 0) return;
    for (let a = 0; a <= u * 6.283; a += 0.06) { R.pset(rd(cx + Math.cos(a - 1.2) * rx), rd(cy + Math.sin(a - 1.2) * ry), hex('#c8402a')); R.pset(rd(cx + Math.cos(a - 1.2) * rx) + 1, rd(cy + Math.sin(a - 1.2) * ry), hex('#e86a4a')); }
    if (u < 1) lapiz = [cx + Math.cos(u * 6.283 - 1.2) * rx, cy + Math.sin(u * 6.283 - 1.2) * ry]; });
  R.recorte(null);
  // la mano con el lápiz rojo (brazo canónico desde abajo a la derecha)
  const reposo = [236, 160], [lx, ly] = lapiz ?? (t < AREA - 0.45 ? [lerp(300, 236, tramo(t, P8, AREA - 0.45)), lerp(190, 160, tramo(t, P8, AREA - 0.45))] : reposo);
  R.linea(rd(lx), rd(ly), rd(lx) + 9, rd(ly) - 12, hex('#c8402a')); R.linea(rd(lx) + 1, rd(ly), rd(lx) + 10, rd(ly) - 12, hex('#e86a4a')); R.pset(rd(lx), rd(ly), K);
  T.brazo(R, 330, 200, rd(lx) + 10, rd(ly) - 6, '#3a4a6a', -1, { codo: [rd(lx) + 46, rd(ly) + 30] });
};

const efectos = [[0.6, 'burbujas'], [LEGEND, 'brillo'], [POWER - 0.3, 'zumbido'], [SUN, 'brillo'], [SANK + 0.5, 'chof'], [BERMUDA, 'brillo'], [CRAZE, 'flash'], [CRAZE + 0.7, 'flash'],
  [TOGETHER + 0.25, 'toc'], [BORN, 'brillo'], [THOSE, 'zumbido'], [SHIPS + 0.1, 'whoosh'], [PLANES + 0.1, 'whoosh'], [P7 + 0.4, 'tic'], [INSURERS - 0.25, 'boing'], [INSURERS + 0.7, 'chof'],
  [COAST, 'motor'], [AREA - 0.3, 'lapiz'], [OTHER - 0.3, 'lapiz']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8]], { cartela: '1974', efectos, año: 1974 });
''')

# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════
E['af-sahara'] = ('El Ojo del Sahara', '''// AF-SAHARA (frases 21–22), 2026, cartela «2026». Ocho planos:
// 1. EL DESIERTO A RAS DE SUELO (sahara 'espacio' cerca): una turista levanta el móvil buscando cobertura y en «Internet»
//    la encuentra; Atom llega con la cantimplora y en «far from the sea» le da la vuelta: cae una sola gota; la caravana.
// 2. DESDE LA ÓRBITA (sahara 'espacio' general): el satélite cruza; en «Mauritania… Sahara» una órbita de Atom rodea los
//    anillos y en «almost perfect rock rings» las crestas se encienden en oro; Atom flota abajo a la izquierda y señala.
// 3. EL MÓVIL (inserto, sobre la colcha): dos manos sostienen el móvil con el vídeo del Ojo (sin texto); el pulgar da a
//    «me gusta» y suben corazones; en «from space» el vídeo se aleja hasta el borde de la Tierra.
// 4. EL CUARTO DEL «YOUTUBER» (fondo pintado): un chico graba delante de la cámara y el aro de luz; en la pantalla, el Ojo;
//    en «millions of views» suben corazones y él alza los brazos; en «Plato's Ring City» el Ojo se vuelve la ciudad de oro.
// 5. LA MESA DEL ESTUDIO (estudio 'mesa', pecera o.hunde 0,7): «fíjate»: Atom señala la maqueta, que se hunde un poco más
//    con sus burbujas; en «no city is needed», una «X» sobre la ciudad.
// 6. LA CÚPULA (sahara con o.cupula, inserto): sube del suelo en «pushed upward» (Atom da un brinco), la lluvia la gasta en
//    «water» (Atom abre el paraguas) y en «wind» el viento le da la vuelta al paraguas.
// 7. EL ESTUDIO (estudio 'general', pecera o.hunde 0,7): Atom va a la pizarra y señala el corte de la cúpula en capas; en
//    «harder» destellan las duras, en «softer» las blandas se borran y quedan los anillos.
// 8. LA CEBOLLA (inserto en la mesa): el cuchillo corta la cebolla en «slicing», se abre en «half» y enseña sus anillos;
//    la lupa la recorre en «wall, tool or trace» y no encuentra nada: «?».''', r'''
const P2 = @(6.9), P3 = @(13.0), P4 = @(17.25), P5 = @(23.45), P6 = @(27.6), P7 = @(33.9), P8 = @(38.9);
const INTERNET = @(3.0), FAR = @(4.8), SEA = @(5.5), MAURI = @(7.44), SAHARA = @(9.52), PERFECT = @(11.5), RINGS = @(12.44);
const KM = @(13.68), SPACE = @(16.48), VIDEOS = @(18.72), MILLIONS = @(19.4), CLAIMED = @(20.72), CITY = @(21.82);
const NOTICE = @(23.68), NOCITY = @(26.28), DOME = @(27.86), UPWARD = @(29.32), WATER = @(31.96), WIND = @(33.14);
const HARDER = @(35.4), SOFTER = @(36.06), LEFT = @(38.58), SLICE = @(39.6), HALF = @(41.04), WALL = @(43.8), TOOL = @(44.46), TRACE = @(45.28);

// ── 1 · a ras de suelo: la cobertura y la cantimplora vacía ───────────────────────────────────────────────────
const p1 = (t) => {
  const r = T.sahara(R, t, { camara: 'cerca' });
  // la turista busca cobertura con el móvil en alto y la encuentra en «Internet»
  const busca = t < INTERNET, mx = busca ? Math.sin(t * 2.2) * 4 : 0;
  const tu = act(EL.turistaLF, 136, 156, t, { dir: 1, sostiene: [rd(146 + mx), busca ? 132 : 136], sonrisa: !busca, sorpresa: t > INTERNET && t < INTERNET + 0.6 });
  const [px, py] = tu.mano; R.rect(rd(px) - 1, rd(py) - 6, rd(px) + 3, rd(py) + 1, K); R.rect(rd(px), rd(py) - 5, rd(px) + 2, rd(py), busca ? hex('#3a4a6a') : hex('#8ad0ff'));
  // las ondas de la señal (símbolo), grises mientras busca y verdes cuando llega
  for (let k = 1; k <= 3; k++) { const on = busca ? (Math.floor(t * 3) % 4) >= k : true, c = on ? (busca ? hex('#c8c8c8') : hex('#5ae07a')) : null; if (!c) continue;
    for (let a = -0.8; a <= 0.8; a += 0.12) R.pset(rd(px + 1 + Math.sin(a) * (k * 3 + 1)), rd(py - 8 - Math.cos(a) * (k * 3 + 1)), c); }
  // Atom llega andando con la cantimplora; en «far from the sea» le da la vuelta y cae una gota
  const v = ease(tramo(t, 0.3, FAR - 1.0)), ax = lerp(330, 232, v), vuelca = ease(tramo(t, FAR, SEA));
  const a = atom(ax, 168, t, { dir: -1, pose: v < 1 ? 'camina' : 'sostiene', cara: t > SEA + 0.6 ? 'triste' : t > FAR ? 'sorpresa' : 'normal' });
  if (v >= 1) { const [hx, hy] = a.mano, dy = vuelca > 0.5 ? -4 : 0; const cy = hy + 2 + dy;
    // la cantimplora redonda de metal con su correa; boca abajo al volcarla
    R.disco(rd(hx), rd(cy), 4, K); R.disco(rd(hx), rd(cy), 3, hex('#7a8a6a')); R.pset(rd(hx) - 1, rd(cy) - 2, hex('#b0c09a'));
    const by = vuelca > 0.5 ? cy + 5 : cy - 5; R.rect(rd(hx) - 1, rd(Math.min(by, by + 1)), rd(hx) + 1, rd(Math.min(by, by + 1)) + 1, hex('#3a3a3a'));
    const g = tramo(t, SEA, SEA + 0.6); if (g > 0 && g < 1) { const gy = lerp(by + 2, 168, g * g); R.pset(rd(hx), rd(gy), hex('#8ad8ff')); R.pset(rd(hx), rd(gy) - 1, hex('#c8f0ff')); }
    const pf = tramo(t, SEA + 0.6, SEA + 1.4); if (pf > 0 && pf < 1) for (let k = 0; k < 4; k++) aclara(hx + Math.sin(t * 6 + k) * 2, 166 - pf * 10 - k * 2, BL, 0.5 * (1 - pf)); }
  T.saharaDelante(R, t, { camara: 'cerca' });
};

// ── 2 · desde la órbita: el satélite y los anillos que se encienden ──────────────────────────────────────────
const p2 = (t) => {
  const r = T.sahara(R, t, { satelite: tramo(t, P2 - 0.5, P3 + 0.3), resalta: ease(tramo(t, PERFECT - 0.2, RINGS + 0.2)) });
  T.AT.anillo(R, 161, 110, 118, 64, t, ease(tramo(t, MAURI, SAHARA + 0.2)));
  destello(161, 110, 60, tramo(t, RINGS, RINGS + 0.9), hex('#fff0b0'));
  const y = 172 + rd(Math.sin(t * 1.6) * 2);
  atom(26, y, t, { dir: 1, pose: t > MAURI - 0.2 ? 'senala' : 'quieto', cara: t > PERFECT ? 'sorpresa' : 'sonrisa' }, false);
  for (let k = 0; k < 3; k++) { const b = (t * 0.4 + k / 3) % 1; aclara(26 + Math.sin(k * 2 + t) * 6, y - 30 - b * 12, hex('#c8d8ff'), 0.4 * (1 - b)); }
};

// el vídeo del Ojo: el decorado de la órbita, pintado en un búfer y muestreado en un recuadro (zoom z, centro c)
const VB = { b: null };
const video = (t, x0, y0, x1, y1, z, cx, cy, o = {}) => {
  if (!VB.b) VB.b = R.nuevo(); const prev = R.usar(VB.b); T.sahara(R, t, { satelite: (t * 0.08) % 1, resalta: o.resalta ?? 0 }); R.usar(prev);
  const B = R.buf, S = VB.b, w = x1 - x0, h = y1 - y0;
  for (let j = 0; j <= h; j++) for (let i = 0; i <= w; i++) { const sx = rd(cx + (i - w / 2) * (320 / w) * z), sy = rd(cy + (j - h / 2) * (180 / h) * z);
    if (dentro(x0 + i, y0 + j)) B[(y0 + j) * 320 + x0 + i] = sx >= 0 && sx < 320 && sy >= 0 && sy < 180 ? S[sy * 320 + sx] : hex('#05060e'); } };
// la ciudad de los anillos dibujada encima del vídeo (la fantasía), con u 0–1
const ciudadOro = (cx, cy, rx, ry, u, t) => { if (u <= 0) return;
  for (let k = 0; k < 3; k++) { const f = 1 - k * 0.3; for (let a = 0; a < 6.283; a += 0.04) { const x = cx + Math.cos(a) * rx * f, y = cy + Math.sin(a) * ry * f; if (trama(rd(x), rd(y)) < u) { aclara(x, y, ORO, 0.85); aclara(x, y + 1, hex('#c88a30'), 0.6); } } }
  for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283, x = cx + Math.cos(a) * rx * 0.85, y = cy + Math.sin(a) * ry * 0.85; if (hh(k, 1, 4) < u) { aclara(x, y - 1, BL, 0.9); aclara(x + 1, y - 1, hex('#d84a3a'), 0.7); } }
  if (u > 0.5) { R.poligono([[rd(cx) - 4, rd(cy)], [rd(cx), rd(cy) - 4], [rd(cx) + 4, rd(cy)]], ORO); R.rect(rd(cx) - 3, rd(cy) + 1, rd(cx) + 3, rd(cy) + 2, BL); }
  destello(cx, cy, rx, (t * 0.7) % 1); };

// ── 3 · el móvil: el vídeo del Ojo y los corazones ──────────────────────────────────────────────────────────
const fondoColcha = () => horno('colcha', () => {
  // la colcha de retales con sus pespuntes, la almohada y el cabecero (oscuro y tranquilo arriba a la derecha)
  const cols = [hex('#3a4a7a'), hex('#7a3a4a'), hex('#4a6a4a'), hex('#8a6a3a'), hex('#5a4a7a'), hex('#3a5a6a')];
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = Math.floor((x + 6) / 18), j = Math.floor((y + 4) / 16), c = cols[(i * 3 + j * 5) % 6], lx = (x + 6) % 18, ly = (y + 4) % 16;
    const n = hh(x, y, 41); let col = (i + j) % 3 === 0 ? (Math.floor(x / 3) + Math.floor(y / 3)) % 2 ? c : mez(c, K, 0.2) : (i + j) % 3 === 1 ? ((x + y) % 6 < 2 ? mez(c, BL, 0.15) : c) : c;
    if (lx === 0 || ly === 0) col = mez(c, K, 0.45); else if ((lx === 2 || ly === 2) && (x + y) % 3 === 0) col = mez(c, BL, 0.35); else if (n > 0.93) col = mez(col, K, 0.2);
    const pl = Math.sin(x * 0.03 + y * 0.05) + Math.sin(x * 0.011 - y * 0.04) * 0.8; R.pset(x, y, mez(col, K, pl > 1.1 ? 0.62 : pl < -1.1 ? 0.38 : 0.5)); }
  for (let y = 0; y < 22; y++) for (let x = 0; x < 320; x++) { const n = hh(x >> 1, y, 43), v = Math.sin(x * 0.08 + y * 0.6) > 0.8; R.pset(x, y, y === 21 ? hex('#140c08') : n > 0.92 || v ? hex('#2e2016') : hex('#24180e')); }
  for (let y = 18; y < 60; y++) for (let x = 0; x < 130; x++) { const e = Math.max(Math.abs(x - 62) / 66, Math.abs(y - 38) / 20); if (e > 1 || (e > 0.86 && Math.abs(x - 62) / 66 > 0.86 && Math.abs(y - 38) / 20 > 0.7)) continue;
    const lu = (y - 18) / 42 + Math.abs(x - 62) / 200; R.pset(x, y, e > 0.94 ? hex('#6a6a84') : lu < 0.3 ? hex('#e8e8f4') : lu < 0.65 ? hex('#c8c8dc') : hex('#a4a4bc')); }
  for (let x = 6; x < 122; x += 2) R.pset(x, 21, hex('#8a8aa4')); R.linea(30, 30, 46, 44, hex('#9a9ab4')); R.linea(80, 26, 92, 40, hex('#9a9ab4'));
});
const p3 = (t) => {
  R.copiar(fondoColcha());
  // el gato dormido en la colcha (respira y mueve la cola)
  const gy = 150 + (Math.sin(t * 2) > 0.6 ? 0 : 1); R.disco(32, gy, 12, K); R.disco(32, gy, 11, hex('#d88a3a')); R.disco(22, gy - 4, 6, hex('#d88a3a')); R.pset(19, gy - 5, K); R.pset(23, gy - 5, K);
  R.poligono([[17, gy - 8], [19, gy - 13], [21, gy - 8]], hex('#d88a3a')); R.poligono([[23, gy - 8], [26, gy - 12], [27, gy - 7]], hex('#d88a3a')); for (let k = 0; k < 4; k++) R.linea(30 + k * 4, gy - 9, 32 + k * 4, gy - 4, hex('#b86a2a'));
  const ca = Math.sin(t * 1.5) * 4; R.linea(43, gy + 4, 52, rd(gy + 2 + ca), hex('#d88a3a')); R.linea(43, gy + 5, 52, rd(gy + 3 + ca), hex('#b86a2a'));
  // el móvil apaisado y su luz sobre la colcha
  for (let y = 60; y < 170; y++) for (let x = 60; x < 260; x++) { const d = ((x - 160) / 110) ** 2 + ((y - 112) / 58) ** 2; if (d < 1 && trama(x, y) < (1 - d) * 0.5) aclara(x, y, hex('#8ab0e0'), 0.25); }
  R.rect(80, 70, 240, 152, K); R.rect(82, 72, 238, 150, hex('#1a1a22')); R.rect(83, 73, 237, 74, hex('#3a3a46')); R.disco(231, 111, 1, hex('#3a3a46'));
  // el cable del cargador que serpentea por la colcha
  for (let x = 0; x < 80; x++) { const y = 140 + rd(Math.sin(x * 0.09) * 8 + x * 0.1); R.pset(x, y, hex('#e8e8f0')); R.pset(x, y + 1, hex('#8a8a96')); }
  const z = lerp(0.5, 1.0, ease(tramo(t, SPACE - 0.6, SPACE + 0.5))), cy = lerp(104, 92, ease(tramo(t, SPACE - 0.6, SPACE + 0.5)));
  video(t, 88, 76, 226, 146, z, 160, cy, { resalta: 0.4 + 0.3 * Math.sin(t * 2) });
  // la barra de avance (roja), el corazón de «me gusta» y los corazones que suben (sin texto, sin cifras)
  const prog = tramo(t, P3 - 2, P4 + 1); R.rect(90, 142, 224, 142, hex('#5a5a66')); R.rect(90, 142, rd(lerp(90, 224, prog)), 142, hex('#e83a3a')); R.disco(rd(lerp(90, 224, prog)), 142, 1, hex('#ff6a6a'));
  const TAP = KM + 0.3, toca = t > TAP && t < TAP + 0.25;
  corazon(212, 131, t > TAP ? hex('#ff3a5a') : hex('#d8d8e0'), t > TAP ? hex('#a81a3a') : hex('#8a8a96'), toca ? 2 : 1);
  for (let k = 0; k < 14; k++) { const t0 = TAP + k * 0.22, u = (t - t0) / 2.2; if (u <= 0 || u >= 1) continue; const x = 214 + Math.sin(u * 8 + k) * 6 - u * 10 * (k % 3), y = 130 - u * 90;
    corazon(x, y, [hex('#ff3a5a'), hex('#ff7a9a'), hex('#e82a6a')][k % 3], hex('#a81a3a'), u < 0.15 ? 1 : k % 4 === 0 ? 2 : 1); }
  // las dos manos que lo sostienen (brazos canónicos desde abajo) y el pulgar que va al corazón
  const pul = toca ? 1 : ease(tramo(t, TAP - 0.5, TAP)) * (1 - ease(tramo(t, TAP + 0.3, TAP + 0.8)));
  T.brazo(R, 70, 196, 84, 138, '#4a5a8a', 1, { codo: [66, 168] });
  T.brazo(R, 250, 196, rd(lerp(238, 222, pul)), rd(lerp(138, 134, pul)), '#4a5a8a', -1, { codo: [254, 168] });
};

// ── 4 · el cuarto del chico que graba su vídeo ─────────────────────────────────────────────────────────────
const fondoCuarto = () => horno('cuarto', () => {
  // la pared morada con su grano; arriba a la derecha (la esquina de Atom) lisa y en penumbra
  for (let y = 0; y < 134; y++) for (let x = 0; x < 320; x++) { const n = hh(x >> 1, y >> 1, 51), m = hh(x >> 3, y >> 3, 52); R.pset(x, y, n > 0.9 ? hex('#2a1e3e') : n < 0.08 ? hex('#3e2e58') : m > 0.7 ? hex('#2e2246') : hex('#33264c')); }
  for (let y = 0; y < 50; y++) for (let x = 270; x < 320; x++) R.pset(x, y, mez(R.pget(x, y), hex('#22183a'), 0.5));
  // los paneles de espuma acústica (huevera, en damero de dos sentidos) detrás de la mesa
  for (let pY = 0; pY < 2; pY++) for (let pX = 0; pX < 5; pX++) { const x0 = 166 + pX * 20, y0 = 44 + pY * 20;
    for (let y = y0; y < y0 + 19; y++) for (let x = x0; x < x0 + 19; x++) { const v = (pX + pY) % 2 ? Math.sin((x - x0) * 1.2) : Math.sin((y - y0) * 1.2); R.pset(x, y, v > 0.5 ? hex('#4a3a6a') : v < -0.5 ? hex('#22183a') : hex('#3a2c56')); } }
  // el póster enmarcado (una montaña y un sol, sin letras) y la ventana con la persiana de noche
  R.rect(28, 36, 70, 72, hex('#1a1a22')); R.rect(30, 38, 68, 70, hex('#e88a5a')); R.disco(56, 48, 5, hex('#f8e8a0')); R.poligono([[30, 70], [46, 50], [58, 62], [68, 54], [68, 70]], hex('#5a3a6a')); R.poligono([[30, 70], [40, 60], [52, 70]], hex('#3a2a4a'));
  R.rect(84, 32, 140, 86, hex('#2a2030')); R.rect(86, 34, 138, 84, hex('#141a38')); for (let y = 36; y < 84; y += 3) R.rect(86, y, 138, y, hex('#3a3a54'));
  for (let k = 0; k < 6; k++) R.pset(90 + k * 8, 40 + (k * 13) % 30, hex('#f8f0c0'));
  // la estantería con figuritas, una planta y libros (lomos sin letras)
  R.rect(270, 70, 318, 72, hex('#7a5a3a')); R.rect(270, 100, 318, 102, hex('#7a5a3a'));
  for (let k = 0; k < 5; k++) { const x = 274 + k * 9; R.rect(x, 60 + (k % 2) * 3, x + 5, 69, [hex('#d84a3a'), hex('#3a8ad8'), hex('#e8c83a'), hex('#4ac86a'), hex('#c84ad8')][k]); R.rect(x + 1, 58 + (k % 2) * 3, x + 4, 61 + (k % 2) * 3, hex('#f0c8a0')); }
  for (let x = 274; x < 300; x += 4) R.rect(x, 86 + (x % 3), x + 3, 99, [hex('#a83a2a'), hex('#2a5a8a'), hex('#c8a040'), hex('#3a7a4a')][(x >> 2) % 4]);
  R.rect(302, 90, 312, 99, hex('#a85a3a')); for (let k = 0; k < 6; k++) R.linea(307, 90, 300 + k * 3, 78 + (k % 2) * 3, hex('#3a8a4a'));
  // el zócalo y el suelo de tarima con la alfombra redonda
  R.rect(0, 130, 319, 133, hex('#22182e')); R.rect(0, 130, 319, 130, hex('#4a3a5a'));
  for (let y = 134; y < 180; y++) for (let x = 0; x < 320; x++) { const k = Math.floor(y / 6), lx = (x + k * 37) % 48; R.pset(x, y, y % 6 === 0 || lx === 0 ? hex('#4a3020') : hh(x >> 2, y, 53) > 0.85 ? hex('#8a5e3a') : hex('#7a5232')); }
  for (let y = 146; y < 180; y++) for (let x = 40; x < 280; x++) { const d = ((x - 160) / 116) ** 2 + ((y - 168) / 20) ** 2; if (d < 1) R.pset(x, y, d > 0.82 ? hex('#3a6a7a') : (Math.floor(d * 8) % 2) ? hex('#4a8a9a') : hex('#5a9aaa')); }
  // el puf en el rincón, aplastado, con su pliegue y su sombra
  for (let j = -10; j <= 8; j++) for (let i = -16; i <= 16; i++) { const e = (i / 16) ** 2 + (j / (j < 0 ? 10 : 8)) ** 2; if (e > 1) continue; R.pset(24 + i, 162 + j, e > 0.85 ? hex('#8a2a3a') : j < -4 && i < 0 ? hex('#f07a8a') : hex('#d84a5a')); }
  R.linea(14, 158, 30, 164, hex('#a83a4a')); for (let i = -14; i <= 14; i++) osc(24 + i, 171, 0.4);
  // la mesa con el teclado y el micro en su brazo; la silla de juego
  R.rect(176, 122, 262, 125, hex('#2a2a30')); R.rect(176, 122, 262, 122, hex('#6a6a76')); R.rect(180, 126, 182, 150, hex('#2a2a30')); R.rect(256, 126, 258, 150, hex('#2a2a30'));
  R.rect(196, 118, 232, 121, hex('#1a1a22')); for (let x = 198; x < 231; x += 3) R.pset(x, 119, hex('#8a6ad8'));
  R.linea(258, 122, 250, 96, hex('#2a2a30')); R.linea(250, 96, 244, 86, hex('#2a2a30')); R.rect(238, 80, 244, 90, hex('#3a3a46')); R.rect(239, 81, 243, 89, hex('#6a6a76'));
  R.rect(266, 104, 290, 140, hex('#1a1a22')); R.rect(268, 106, 288, 138, hex('#c83a4a')); R.rect(272, 110, 284, 132, hex('#2a2a30')); R.rect(276, 140, 278, 150, hex('#2a2a30')); R.rect(268, 150, 286, 152, hex('#2a2a30'));
  for (const x of [182, 258, 277]) sombra(x, 151, 4, 0.35);
});
const p4 = (t) => {
  R.copiar(fondoCuarto());
  // la tira de luces del techo que cambia de color (fuera de la barra del año) y su reflejo en la pared
  for (let x = 50; x < 268; x += 2) { const h2 = (x * 0.02 + t * 0.6) % 1, c = h2 < 0.33 ? hex('#5ae0f0') : h2 < 0.66 ? hex('#e05af0') : hex('#5a7af0'); R.pset(x, 25, c); aclara(x, 26, c, 0.4); aclara(x + 1, 27, c, 0.2); }
  // el monitor grande con el vídeo del Ojo; en «Plato's Ring City» se vuelve la ciudad de oro
  R.rect(186, 82, 246, 118, K); R.rect(188, 84, 244, 116, hex('#0a0a12')); R.rect(212, 118, 220, 121, hex('#2a2a30'));
  video(t, 190, 86, 242, 114, 0.75, 160, 104, { resalta: 0.5 });
  R.recorte([190, 86, 242, 114]); ciudadOro(216, 100, 19, 9, ease(tramo(t, CITY - 0.3, CITY + 0.8)), t); R.recorte(null);
  for (let y = 80; y < 130; y++) for (let x = 170; x < 262; x++) if (trama(x, y) < 0.06) aclara(x, y, hex('#a0b8ff'), 0.25);
  // los corazones de «me gusta» que suben de la pantalla, cada vez más en «millions of views»
  const n = 3 + rd(14 * tramo(t, VIDEOS, MILLIONS + 0.8));
  for (let k = 0; k < n; k++) { const u = ((t * 0.45 + hh(k, 2, 7)) % 1), x = 196 + hh(k, 3, 7) * 44 + Math.sin(u * 7 + k) * 4, y = 80 - u * 48;
    if (y < 30) continue; corazon(x, y, [hex('#ff3a5a'), hex('#ff7a9a'), hex('#ffb03a')][k % 3], hex('#a81a3a'), 1); }
  // el aro de luz encendido en su pie y la cámara en su trípode, con el piloto rojo que parpadea; los dos apoyan con su sombra
  for (let a = 0; a < 6.283; a += 0.05) { R.pset(rd(66 + Math.cos(a) * 11), rd(112 + Math.sin(a) * 11), hex('#f8f8ff')); R.pset(rd(66 + Math.cos(a) * 10), rd(112 + Math.sin(a) * 10), hex('#d8d8f0')); R.pset(rd(66 + Math.cos(a) * 12), rd(112 + Math.sin(a) * 12), hex('#8a8aa0')); }
  for (let j = -22; j <= 22; j++) for (let i = -22; i <= 22; i++) { const d = Math.hypot(i, j); if (d > 12 && d < 22 && trama(66 + i, 112 + j) < (22 - d) / 16) aclara(66 + i, 112 + j, BL, 0.3); }
  R.linea(66, 123, 66, 166, hex('#2a2a30')); R.linea(66, 158, 58, 168, hex('#2a2a30')); R.linea(66, 158, 74, 168, hex('#2a2a30')); sombra(66, 169, 9, 0.35);
  R.linea(98, 136, 90, 168, hex('#2a2a30')); R.linea(98, 136, 106, 168, hex('#2a2a30')); R.linea(98, 136, 98, 168, hex('#2a2a30')); sombra(98, 169, 9, 0.35);
  R.rect(90, 126, 106, 136, K); R.rect(91, 127, 105, 135, hex('#3a3a46')); R.rect(106, 128, 110, 134, K); R.disco(108, 131, 2, hex('#6a8ad8')); if (Math.sin(t * 5) > 0) R.disco(93, 129, 1, hex('#ff3a3a'));
  // el chico, delante de la mesa: habla a la cámara, señala la pantalla, alza los brazos en «millions» y sonríe con la ciudad
  act(EL.chicoHoy, 146, 166, t, { dir: -1, habla: Math.sin(t * 8) > -0.2 && !(t > CITY && t < CITY + 0.8), dedo: (t > VIDEOS - 0.4 && t < MILLIONS) || t > CITY + 0.8, brazos: t > MILLIONS && t < CLAIMED, sonrisa: t > CITY, sorpresa: t > CITY && t < CITY + 0.8 });
  // el gato que cruza por delante, por la alfombra
  const gx = lerp(330, -30, tramo(t, P4 + 0.5, P5 + 0.5)), gy = 177; if (gx > -30 && gx < 330) { const p = Math.floor(t * 8) % 2;
    sombra(rd(gx) - 1, gy + 1, 8, 0.3); R.rect(rd(gx) - 7, gy - 7, rd(gx) + 5, gy - 3, hex('#3a3a3a')); R.disco(rd(gx) - 8, gy - 8, 3, hex('#3a3a3a')); R.pset(rd(gx) - 10, gy - 12, hex('#3a3a3a')); R.pset(rd(gx) - 7, gy - 12, hex('#3a3a3a')); R.pset(rd(gx) - 9, gy - 8, hex('#e8d83a'));
    R.rect(rd(gx) - 6 + p, gy - 3, rd(gx) - 5 + p, gy, hex('#3a3a3a')); R.rect(rd(gx) + 3 - p, gy - 3, rd(gx) + 4 - p, gy, hex('#3a3a3a')); R.linea(rd(gx) + 5, gy - 6, rd(gx) + 9, gy - 10 + p, hex('#3a3a3a')); }
};

// ── 5 · la mesa del estudio: la pecera, la maqueta que se hunde y la «X» ───────────────────────────────────────
const pizarraAnillos = (R2, t2, rc) => { const [x0, y0, x1, y1] = rc, cx = (x0 + x1) / 2 + 6, cy = (y0 + y1) / 2 + 1;
  for (let k = 1; k <= 3; k++) for (let a = 0; a < 6.283; a += 0.06) if (hh(rd(a * 20), k, 2) > 0.15) R2.pset(rd(cx + Math.cos(a) * k * 7), rd(cy + Math.sin(a) * k * 3.5), hex('#e8ece4')); };
const p5 = (t) => {
  const r = T.estudio(R, t, { camara: 'mesa', pizarra: pizarraAnillos });
  const baja = ease(tramo(t, NOTICE + 0.3, NOCITY - 0.4));
  const pe = T.c_pecera(R, 142, 146, t, { escala: 2, hunde: lerp(0.62, 0.7, baja), glu: baja > 0 && baja < 1 ? 1 : 0 });
  // Atom, de pie en la mesa, señala la maqueta, toca el cristal y luego niega con los brazos
  const toca = t > NOTICE + 0.2 && t < NOTICE + 0.9;
  T.AT.atom(R, toca ? 206 : 218, 150, t, { s: 2, dir: -1, pose: t > NOCITY ? 'brazos' : t > NOTICE ? 'senala' : 'quieto', cara: t > NOCITY ? 'sonrisa' : t > NOTICE ? 'sorpresa' : 'normal', habla: Math.sin(t * 8) > 0 ? 0.6 : 0 });
  sombra(toca ? 206 : 218, 150, 12, 0.3);
  if (toca) for (let k = 0; k < 6; k++) aclara(184 + Math.cos(k) * (2 + (t * 20 % 4)), 118 + Math.sin(k) * (2 + (t * 20 % 4)), BL, 0.5);
  const xa = tramo(t, NOCITY, NOCITY + 0.25); if (xa > 0) R.icono('X', rd(pe.templo[0]) - 10, rd(pe.templo[1]) - 30 + rd((1 - xa) * 6), hex('#ff4a3a'), K, 3);
};

// ── 6 · la cúpula que sube y se gasta ──────────────────────────────────────────────────────────────────────
const p6 = (t) => {
  const cu = t < WATER - 0.4 ? 0.3 * ease(tramo(t, DOME - 0.4, UPWARD + 0.5)) : lerp(0.3, 0.62, tramo(t, WATER - 0.4, P7));
  const r = T.sahara(R, t, { cupula: cu });
  const brinco = tramo(t, UPWARD, UPWARD + 0.45), sy = 172 - rd(Math.sin(brinco * Math.PI) * 5);
  const abre = t > WATER, vuelta = t > WIND;
  const a = atom(46, sy, t, { s: 1.5, dir: 1, pose: abre ? 'sostiene' : t > DOME ? 'senala' : 'quieto', cara: (brinco > 0 && brinco < 1) || (vuelta && t < WIND + 1) ? 'sorpresa' : abre ? 'sonrisa' : 'normal' }, brinco <= 0 || brinco >= 1);
  if (brinco > 0 && brinco < 1) sombra(46, 172, 9, 0.3);
  if (abre) { const [hx, hy] = a.mano, ab = ease(tramo(t, WATER, WATER + 0.4)), w = 5 + ab * 12, top = hy - 20;
    R.linea(rd(hx), rd(hy), rd(hx), rd(top), hex('#3a3a3a'));
    if (!vuelta) { for (let i = -w; i <= w; i++) { const hgt = Math.sqrt(Math.max(0, 1 - (i / (w + 0.5)) ** 2)) * 6 * (0.4 + ab * 0.6); R.linea(rd(hx + i), rd(top + 1), rd(hx + i), rd(top + 1 - hgt), Math.floor((i + w) / 4) % 2 ? hex('#e84a3a') : hex('#f4f0e8')); } }
    else { const f = ease(tramo(t, WIND, WIND + 0.3)); for (let i = -w; i <= w; i++) { const hgt = Math.sqrt(Math.max(0, 1 - (i / (w + 0.5)) ** 2)) * 6 * f; R.linea(rd(hx + i), rd(top - 1), rd(hx + i), rd(top - 1 + hgt * -1 + 12 * f * Math.abs(i / w)), Math.floor((i + w) / 4) % 2 ? hex('#e84a3a') : hex('#f4f0e8')); }
      for (let k = 0; k < 6; k++) { const u = (t * 2 + k / 6) % 1; aclara(10 + u * 120, 150 - k * 6 + Math.sin(u * 9) * 2, hex('#f8f0d8'), 0.6 * (1 - u)); } }
    for (let k = 0; k < 8; k++) { const u = (t * 2.5 + k / 8) % 1; R.pset(rd(hx - 10 + k * 3), rd(top - 12 + u * 10), hex('#a8c8f0')); } }
  T.saharaDelante(R, t, { cupula: cu });
};

// ── 7 · el estudio: la pizarra con las capas duras y blandas ─────────────────────────────────────────────────
const capas = (R2, t2, rc) => { const [x0, y0, x1, y1] = rc, cx = 158, base = 86, tH = tramo(t2, HARDER - 0.2, HARDER + 0.6), er = ease(tramo(t2, SOFTER - 0.2, LEFT));
  const nivel = lerp(54, 68, ease(tramo(t2, P7 + 0.3, LEFT)));   // el corte de la erosión que baja
  for (let k = 0; k < 6; k++) { const rx = 40 - k * 6.5, ry = 30 - k * 5, dura = k % 2 === 0;
    for (let a = Math.PI; a <= 2 * Math.PI; a += 0.025) { const x = rd(cx + Math.cos(a) * rx), y = rd(base + Math.sin(a) * ry); if (y < nivel - (dura ? 2 : 0)) continue;
      if (!dura && er > 0 && hh(x, y, 7) < er * 0.9 && y < base - 2) continue; const c = dura ? (tH > 0 && tH < 1 && Math.sin(t2 * 20) > 0 ? hex('#ffffff') : hex('#e8ece4')) : hex('#e8d88a'); R2.pset(x, y, c); if (dura) R2.pset(x, y + 1, hex('#b8c0b4')); }
    // relleno tramado de cada capa: rayas para las duras, puntos para las blandas
    for (let y = base - ry; y < base; y++) for (let x = rd(cx - rx); x <= rd(cx + rx); x++) { const e = ((x - cx) / rx) ** 2 + ((y - base) / ry) ** 2, e2 = k < 5 ? ((x - cx) / (rx - 6.5)) ** 2 + ((y - base) / (ry - 5)) ** 2 : 2;
      if (e > 1 || e2 < 1 || y < nivel) continue; if (dura ? (x + y) % 4 === 0 : (x * 3 + y) % 7 === 0 && hh(x, y, 9) > er) R2.pset(x, y, dura ? hex('#a8b4a8') : hex('#c8b870')); } }
  R2.linea(cx - 46, base, cx + 46, base, hex('#e8ece4'));
  // la línea del corte, con su flecha hacia abajo, y los anillos vistos desde arriba cuando quedan solos
  for (let x = cx - 44; x <= cx + 44; x += 3) R2.pset(x, rd(nivel) - 1, hex('#f8a070'));
  const ve = tramo(t2, LEFT - 0.3, LEFT + 0.4); if (ve > 0) for (let k = 1; k <= 3; k++) for (let a = 0; a < 6.283; a += 0.05) if (hh(rd(a * 30), k, 5) < ve) R2.pset(rd(x0 + 18 + Math.cos(a) * k * 4.5), rd(y0 + 16 + Math.sin(a) * k * 3), hex('#f8e8a0')); };
const p7 = (t) => {
  const r = T.estudio(R, t, { pizarra: capas, sin: ['cerebro', 'cesta'] });
  T.c_pecera(R, 245, 134, t, { escala: 0.8, hunde: 0.7 });
  // Atom llega desde la derecha, se planta bajo la pizarra y la señala; polvo de tiza que cae de las capas blandas
  const v = ease(tramo(t, P7 + 0.1, P7 + 1.6)), ax = lerp(214, 104, v);
  atom(ax, 160, t, { dir: v < 1 ? -1 : 1, pose: v < 1 ? 'camina' : t > HARDER - 0.3 ? 'senala' : 'quieto', cara: t > LEFT ? 'sonrisa' : t > SOFTER ? 'sorpresa' : 'normal', habla: v >= 1 && Math.sin(t * 8) > 0 ? 0.6 : 0 });
  if (t > SOFTER && t < LEFT + 0.4) for (let k = 0; k < 10; k++) { const u = (t * 0.9 + k / 10) % 1; aclara(130 + hh(k, 1, 5) * 56, 80 + u * 14, hex('#e8e0b0'), 0.7 * (1 - u)); }
  T.estudioDelante(R, t, {});
};

// ── 8 · la cebolla y la lupa: Atom, en la mesa del estudio, corta la cebolla y la mira ───────────────────────
const fondoMesa = () => horno('mesaCebolla', () => {
  // la pared de ladrillo del estudio, con su luz cálida; la esquina de Atom apagada y lisa
  for (let y = 0; y < 66; y++) for (let x = 0; x < 320; x++) { const fila = Math.floor(y / 6), lx = (x + (fila % 2) * 9) % 18, ly = y % 6, n = hh(x >> 1, y, 81);
    let c = lx === 0 || ly === 0 ? hex('#5a3a2a') : n > 0.85 ? hex('#a85a3a') : n < 0.12 ? hex('#7a3a26') : hh(Math.floor((x + (fila % 2) * 9) / 18), fila, 82) > 0.6 ? hex('#9a4e32') : hex('#8a442c');
    const q = cl(1 - Math.hypot((x - 300) / 50, (y - 18) / 40)); if (q > 0) c = mez(c, hex('#6a3a28'), Math.min(0.8, q * 1.6)); R.pset(x, y, c); }
  for (let y = 0; y < 66; y++) for (let x = 0; x < 264; x++) { const d = Math.hypot((x - 150) / 140, (y - 66) / 70); if (d < 1 && trama(x, y) < (1 - d) * 0.5) R.pset(x, y, mez(R.pget(x, y), hex('#f0c070'), 0.25)); }
  // la ventana de noche a la izquierda (bajo la barra del año) con la luna
  R.rect(10, 24, 58, 60, hex('#4a2a16')); R.rect(12, 26, 56, 58, hex('#141a38')); R.disco(42, 36, 5, hex('#f4f0d8')); R.disco(41, 35, 4, hex('#fffbe8'));
  for (let k = 0; k < 7; k++) R.pset(16 + k * 6, 30 + (k * 11) % 24, hex('#c8d0f0')); R.rect(33, 26, 34, 58, hex('#4a2a16')); R.rect(12, 42, 56, 43, hex('#4a2a16'));
  // la balda con tarros, libros y un barco en una botella
  R.rect(76, 40, 250, 42, hex('#6a3e22')); R.rect(76, 40, 250, 40, hex('#a8703e')); R.rect(80, 43, 82, 48, hex('#4a2a16')); R.rect(244, 43, 246, 48, hex('#4a2a16'));
  for (let k = 0; k < 5; k++) { const x = 84 + k * 13; R.rect(x, 28, x + 9, 39, K); R.rect(x + 1, 29, x + 8, 38, [hex('#c8a060'), hex('#a83a2a'), hex('#e8d8a0'), hex('#6a8a3a'), hex('#d8a040')][k]); R.rect(x + 1, 26, x + 8, 28, hex('#8a6a4a')); R.pset(x + 2, 31, BL); }
  for (let x = 156; x < 196; x += 5) R.rect(x, 24 + (x % 3), x + 4, 39, [hex('#2a4a8a'), hex('#a83a2a'), hex('#3a7a4a'), hex('#c8a040')][Math.floor(x / 5) % 4]); R.rect(156, 39, 196, 39, hex('#4a2a16'));
  R.rect(204, 30, 240, 39, hex('#9ad0d8')); R.rect(205, 31, 239, 38, hex('#c8eef0')); R.rect(214, 34, 232, 37, hex('#6a3a1e')); R.poligono([[222, 26], [222, 34], [230, 34]], hex('#f4f0e8')); R.rect(240, 33, 244, 36, hex('#8a6a4a'));
  // el canto y el tablero de nogal (vetas), y la tabla de cortar grande con su veta clara
  R.rect(0, 64, 319, 66, hex('#2a160a')); R.rect(0, 67, 319, 67, hex('#a8703e'));
  madera(0, 68, 319, 179, [hex('#4a2a16'), hex('#6a3e22'), hex('#8a5430')], 11);
  for (let y = 112; y < 168; y++) for (let x = 54; x < 254; x++) { const e = Math.max(Math.abs(x - 154) / 100, Math.abs(y - 140) / 28); if (e > 1) continue; R.pset(x, y, e > 0.96 ? hex('#8a5a2a') : Math.sin(x * 0.12 + y * 0.5) > 0.88 ? hex('#e8c890') : hh(x >> 2, y, 83) > 0.92 ? hex('#c8a060') : hex('#d8b070')); }
  for (let x = 58; x < 254; x++) { osc(x, 168, 0.45); osc(x, 169, 0.25); } R.disco(244, 140, 3, hex('#6a3e22'));
  // al fondo del tablero: un cuenco de barro con dos cebollas y una cabeza de ajo, y un salero
  for (let j = 0; j <= 9; j++) for (let i = -16; i <= 16; i++) { const e = (i / 16) ** 2 + (j / 10) ** 2; if (e > 1) continue; R.pset(212 + i, 92 + j, e > 0.85 ? hex('#5a2a14') : j < 3 ? hex('#c8703a') : hex('#a85a2a')); }
  R.disco(205, 89, 6, hex('#4a1a3a')); R.disco(205, 89, 5, hex('#9a3a7a')); R.pset(203, 87, hex('#d07ab0')); R.disco(217, 88, 6, hex('#4a1a3a')); R.disco(217, 88, 5, hex('#b8862a')); R.pset(215, 86, hex('#e8c060')); R.disco(226, 90, 4, hex('#d8d0c0')); R.pset(225, 88, BL);
  for (let i = -15; i <= 15; i++) osc(212 + i, 102, 0.4); R.rect(240, 84, 246, 100, K); R.rect(241, 85, 245, 99, hex('#e8eef0')); R.rect(241, 82, 245, 85, hex('#a8a8b0')); for (let i = -4; i <= 4; i++) osc(243 + i, 101, 0.35);
  // las pieles y una raíz sueltas en la tabla
  R.pset(84, 150, hex('#c86aa8')); R.pset(85, 150, hex('#9a3a7a')); R.pset(90, 156, hex('#e8d8b0')); R.linea(222, 158, 228, 160, hex('#e8d8b0'));
});
const p8 = (t) => {
  R.copiar(fondoMesa());
  // al fondo, en la mesa: la pecera pequeña (o.hunde 0,7), el reloj de arena que corre y la taza que humea
  T.c_pecera(R, 30, 96, t, { escala: 1, hunde: 0.7, bomba: false });
  T.c_relojArena(R, 290, 104, 1, t);
  R.rect(266, 90, 276, 102, K); R.rect(267, 91, 275, 101, hex('#f0ece0')); R.rect(276, 93, 279, 98, K); for (let k = 0; k < 3; k++) { const b = (t * 0.6 + k / 3) % 1; aclara(270 + Math.sin(t * 2 + k * 2) * 2, 87 - b * 16, BL, 0.5 * (1 - b)); }
  // la cebolla entera; en «slicing» el cuchillo la parte; en «half» se abre y enseña sus anillos
  const OX = 118, OY = 136, corta = ease(tramo(t, SLICE - 0.2, SLICE + 0.3)), abierta = t > HALF - 0.1;
  if (!abierta) { const sep = rd(ease(tramo(t, SLICE + 0.4, HALF - 0.1)) * 4);
    for (let i = -24; i <= 24; i++) osc(OX + i, OY + 17, 0.35);
    for (const [lado, dx] of [[-1, -sep], [1, sep]]) for (let j = -24; j <= 16; j++) for (let i = -24; i <= 24; i++) { if (Math.sign(i + 0.5) !== lado) continue; const e = (i / 24) ** 2 + (j / (j < 0 ? 24 : 16)) ** 2; if (e > 1) continue;
      const v = Math.sin(i * 0.42 + j * 0.05) > 0.72; R.pset(OX + i + dx, OY + j, e > 0.9 ? hex('#4a1a3a') : i < -8 && j < -6 && e < 0.6 ? hex('#d07ab0') : v ? hex('#7a2a5a') : hex('#9a3a7a')); }
    R.linea(OX, OY - 24, OX - 2, OY - 31, hex('#c8a86a')); R.linea(OX + 1, OY - 24, OX + 2, OY - 30, hex('#a8885a')); for (let k = -4; k <= 4; k++) R.linea(OX + k, OY + 15, OX + k * 2, OY + 19, hex('#e8d8b0'));
    if (sep > 0) for (let y = OY - 23; y < OY + 15; y++) { R.pset(OX - sep, y, hex('#f4f0f4')); R.pset(OX + sep, y, hex('#f4f0f4')); } }
  else { // la mitad del corte, de cara (los anillos, como el Ojo) y la otra tumbada a la derecha
    T.c_gagAF(R, OX + 8, OY + 18, t, { tipo: 'cebolla', escala: 3.6, tabla: false });
    for (let i = -16; i <= 16; i++) osc(OX - 36 + i, OY + 17, 0.35);
    for (let j = -14; j <= 0; j++) for (let i = -16; i <= 16; i++) { const e = (i / 16) ** 2 + (j / 14) ** 2; if (e > 1) continue; R.pset(OX - 36 + i, OY + 16 + j, e > 0.86 ? hex('#4a1a3a') : Math.sin(i * 0.5) > 0.7 ? hex('#7a2a5a') : hex('#9a3a7a')); }
    R.rect(OX - 52, OY + 16, OX - 20, OY + 17, hex('#f0e4f0')); }
  destello(OX + 8, OY + 6, 44, tramo(t, HALF - 0.1, HALF + 0.9), hex('#f8f0ff'));
  // Atom, de pie en la tabla (a escala 2): levanta el cuchillo, corta, lo deja y coge la lupa; la pasa por los anillos
  const deja = t > HALF + 0.5, anda = tramo(t, HALF + 0.7, WALL - 0.5), busca = tramo(t, WALL - 0.4, TRACE);
  const ax = deja ? lerp(186, 176, ease(anda)) : 186, scan = busca > 0 && busca < 1 ? Math.sin(busca * 10) * 6 : 0;
  const a = atom(ax, 160, t, { s: 2, dir: -1, pose: anda > 0 && anda < 1 ? 'camina' : 'sostiene', cara: t > TRACE ? 'sorpresa' : abierta ? 'sonrisa' : 'normal', habla: Math.sin(t * 8) > 0.2 ? 0.5 : 0 });
  if (!deja) { // el cuchillo: el mango en la mano y la hoja que baja por el centro de la cebolla
    const [mx, my] = a.mano, ang = lerp(-0.55, 0.42, corta) - (t > SLICE + 0.4 ? ease(tramo(t, SLICE + 0.4, HALF)) * 0.9 : 0), L = 60;
    const tx = mx - Math.cos(ang) * L, ty = my + Math.sin(ang) * L;
    R.linea(rd(mx), rd(my), rd(mx) + 7, rd(my) - 2, hex('#3a2416')); R.linea(rd(mx), rd(my) + 1, rd(mx) + 7, rd(my) - 1, hex('#5a3a22'));
    R.poligono([[rd(mx) - 1, rd(my) - 1], [rd(mx) - 1, rd(my) + 3], [rd(tx), rd(ty) + 1], [rd(tx), rd(ty) - 1]], hex('#c8ccd8')); R.linea(rd(mx) - 1, rd(my) - 1, rd(tx), rd(ty) - 1, BL); R.linea(rd(mx) - 1, rd(my) + 3, rd(tx), rd(ty) + 1, hex('#7a7e8a')); }
  else { // la lupa: el mango en la mano y el aro sobre los anillos, que se ven más grandes por el cristal
    const [mx, my] = a.mano, lx = rd(mx - 22 + scan), ly = rd(my - 2 + Math.cos(busca * 7) * 2);
    R.linea(rd(mx), rd(my), lx + 8, ly + 2, hex('#5a3a1a')); R.linea(rd(mx), rd(my) + 1, lx + 8, ly + 3, hex('#7a5a2a'));
    for (let j = -10; j <= 10; j++) for (let i = -10; i <= 10; i++) { const d = Math.hypot(i, j); if (d > 10) continue; const x = lx + i, y = ly + j;
      if (d > 8.4) R.pset(x, y, d > 9.4 ? K : hex('#d8b040')); else { const r2 = Math.hypot(i, j * 1.4) + scan * 0.5; R.pset(x, y, Math.floor(r2 / 2) % 2 ? hex('#f4eef6') : hex('#c89ad0')); } }
    aclara(lx - 4, ly - 5, BL, 0.8); aclara(lx - 3, ly - 6, BL, 0.6); }
  if (t > TRACE - 0.1) R.icono('?', rd(ax) - 6, rd(96 - Math.min(1, (t - TRACE + 0.1) * 4) * 4), hex('#f8e8a0'), K, 2);
  // el cuchillo dejado en la tabla, a la derecha, cuando coge la lupa
  if (deja) { R.poligono([[200, 162], [236, 158], [236, 161], [200, 164]], hex('#c8ccd8')); R.rect(236, 157, 248, 161, hex('#3a2416')); R.linea(202, 162, 234, 158, BL); }
};

const efectos = [[0.5, 'pasos'], [INTERNET, 'bip'], [SEA + 0.6, 'vapor'], [MAURI, 'zumbido'], [RINGS, 'brillo'], [KM + 0.3, 'pop'], [SPACE, 'whoosh'],
  [P4 + 0.2, 'bip'], [MILLIONS, 'pop'], [CITY, 'brillo'], [NOTICE + 0.3, 'burbujas'], [NOCITY, 'pop'], [UPWARD - 0.3, 'avalancha'], [WATER, 'lluvia'], [WIND, 'viento'],
  [P7 + 0.2, 'pasos'], [SOFTER, 'lapiz'], [LEFT, 'brillo'], [SLICE, 'golpecito'], [HALF, 'pop'], [TRACE, 'tic']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8]], { cartela: '2026', efectos, año: 2026 });
''')

# el común delante de cada cuerpo, los imports de los mapas en la cristales, y las marcas
for _id in list(E):
    _t, _c, _b = E[_id]
    extra = ''
    if _id == 'af-cristales':
        extra = "import * as MAPAS from '/atomo/plato/escenas/ov-mapas.js';\nimport { CONTINENTES } from '/atomo/plato/kits/pixel-retro.js';\n"
    E[_id] = (_t, _c, extra + COMUN + marcar(_id, _b))
