# in-emperador e in-mercurio (borrador con el movimiento hecho). En los cuerpos, ‹s› es un segundo de la escena (el de la
# palabra en linea.json) y se escribe en el html como la fracción de su frase: a() o b(), en('marca', f).
import re

E = {}


def tiempos(cuerpo, m):   # m = [(función, inicio, fin, hasta)]
    def cambia(k):
        s = float(k.group(1))
        for fn, i, f, hasta in m:
            if s < hasta:
                return f'{fn}({(s - i) / (f - i):.4f})'
    return re.sub(r'‹([\d.]+)›', cambia, cuerpo)


COMUN = r'''
// ── piezas de estas escenas ──
const h = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), su = (u) => { u = cl(u); return u * u * (3 - 2 * u); }, bi = (v) => Math.round(v);
const mz = (p, q, u) => { const r = (p & 255) + ((q & 255) - (p & 255)) * u, g = ((p >> 8) & 255) + (((q >> 8) & 255) - ((p >> 8) & 255)) * u, l = ((p >> 16) & 255) + (((q >> 16) & 255) - ((p >> 16) & 255)) * u; return (0xff000000 | (bi(l) << 16) | (bi(g) << 8) | bi(r)) >>> 0; };
const D4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], dit = (x, y) => (D4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const rampa = (...c) => c.map((v) => hex(v)), tono = (P, v, x, y) => P[cl(Math.floor(v + dit(x, y)), 0, P.length - 1)];
const K = hex('#1a1424');
// una luz (o una sombra, con col oscuro) que se funde con lo que hay debajo, en tres escalones tramados
const luz = (cx, cy, rx, ry, col, f, caja) => { const [x0, y0, x1, y1] = caja ?? [0, 0, 319, 179]; for (let y = Math.max(y0, Math.floor(cy - ry)); y <= Math.min(y1, cy + ry); y++) for (let x = Math.max(x0, Math.floor(cx - rx)); x <= Math.min(x1, cx + rx); x++) { const g = 1 - Math.hypot((x - cx) / rx, (y - cy) / ry); if (g <= 0) continue; const q = Math.floor(g * 5 + dit(x, y)) / 5; if (q > 0) R.pset(x, y, mz(R.pget(x, y), col, Math.min(1, q * f))); } };
const pinta = (g, x, y, p) => g.forEach((fila, j) => { for (let i = 0; i < fila.length; i++) if (p[fila[i]]) R.pset(bi(x) + i, bi(y) + j, p[fila[i]]); });
const FONDOS = {}, fijo = (k, f) => { if (!FONDOS[k]) { const n = R.nuevo(), prev = R.usar(n); try { f(); } finally { R.usar(prev); } FONDOS[k] = n; } return FONDOS[k]; };
// un personaje pintado aparte y pegado: ap(px, py) → [x, y] de origen, o null (la reverencia, el cambio de edad)
const NADA = hex('#010203'), TMP = R.nuevo(), aparte = (f) => { TMP.fill(NADA); const prev = R.usar(TMP); try { f(); } finally { R.usar(prev); } return TMP; };
const reverencia = (def, x, suelo, t, o, k) => {
  if (k <= 0) return R.actor(def, x, suelo, t, o);
  x = bi(x); const g = aparte(() => R.actor(def, x, suelo, t, o)), cad = suelo - 7, dir = o.dir ?? 1;
  for (let y = suelo - 44; y <= suelo + 1; y++) for (let X = Math.max(0, x - 26); X <= Math.min(319, x + 40); X++) {
    const arr = cad - y, sy = arr > 0 ? bi(cad - arr / (1 - 0.24 * k)) : y, sx = arr > 0 ? bi(X - dir * k * (0.35 * arr + 0.012 * arr * arr)) : X; if (sx < 0 || sx > 319 || sy < 0) continue;
    const c = g[sy * 320 + sx]; if (c !== NADA) R.pset(X, y, c);
  }
};
// el frasco de los remedios (7 × 10, (x, y) = la base) con su humo de color
const frasco = (x, y, t, col, humo = 1) => {
  const c = hex(col), p = { k: K, V: c, v: mz(c, K, 0.35), L: mz(c, hex('#ffffff'), 0.6), T: hex('#d8c088') };
  pinta(['..kTk..', '..kTk..', '..kVk..', '.kLVvk.', 'kLLVVvk', 'kLVVVvk', 'kVVVvvk', 'kVVVvvk', '.kkkkk.'], x - 3, y - 8, p);
  for (let k = 0; k < 9 * humo; k++) { const f = (t * 0.55 + k / 9) % 1, X = x + Math.sin(f * 5 + t * 1.6 + k) * (1 + f * 3.2), Y = y - 10 - f * 15; if (dit(bi(X), bi(Y)) < 1.05 - f) { R.pset(bi(X), bi(Y), mz(c, hex('#ffffff'), 0.45)); if (f > 0.3) R.pset(bi(X) + 1, bi(Y), mz(c, hex('#ffffff'), 0.2)); } }
};
const farol = (m, t, s = 1) => { const [x, y] = m; T.c_gagIN(R, bi(x), bi(y), t, { tipo: 'farol', cuelga: true, escala: 0.5 * s }); };
const chispa = (x, y, n, c = hex('#ffffff')) => { x = bi(x); y = bi(y); for (let i = -n; i <= n; i++) { R.pset(x + i, y, c); R.pset(x, y + i, c); } };
const voz = (t) => E.energia(t);
'''

E['in-emperador'] = ('El primer emperador', '''// IN-EMPERADOR (frases 7 y 8), hacia el 210 a. C., cartela «210». Nueve planos:
// 1. el mapa de seda del Pacífico: Atom cruza en su barquita de papel con el farol, una ballena se asoma a mirarlo, y salta a
//    tierra en China cuando la voz la nombra;  2. el trono vacío, con la corona en el asiento: los médicos llegan, se inclinan
//    y se retiran, y las luces bajan;  3. unos años antes: la fila de médicos con sus frascos, el emperador huele uno y lo
//    rechaza, y Atom, el último, ofrece un vaso de agua (GAG 2);  4. el taller de los guerreros: Atom empuja el carro que se
//    lleva uno;  5. la colina crece de noche mientras el niño rey se hace mayor;  6. Sima Qian escribe y de sus tiras sube la
//    sala;  7. la sala: las estrellas se encienden arriba y luego los ríos abajo;  8. la rueda vierte la plata y Atom esquiva una
//    gota;  9. el pincel escribe, Atom se rasca la cabeza, y pasan dos mil años de polvo sobre las tiras.''', tiempos(r'''
const a = (f) => en('emperador', f), b = (f) => en('cronista', f);
''' + COMUN + r'''
const P2 = ‹7.70›, P3 = ‹12.25›, P4 = ‹18.22›, P5 = ‹22.45›, P6 = ‹26.92›, P7 = ‹32.15›, P8 = ‹38.75›, P9 = ‹45.30›;

// 1 · EL PACÍFICO en la barquita de papel
const barca = (x, y, t, delante) => {
  const W = hex('#fbf6e8'), S = hex('#d8cdb4'), D = hex('#a89a80');
  if (!delante) { R.poligono([[x + 1, y - 7], [x + 11, y - 30], [x + 21, y - 7]], K); R.poligono([[x + 3, y - 8], [x + 11, y - 27], [x + 11, y - 8]], W); R.poligono([[x + 11, y - 8], [x + 11, y - 27], [x + 19, y - 8]], S); return; }
  R.poligono([[x - 28, y - 13], [x + 28, y - 13], [x + 17, y + 6], [x - 17, y + 6]], K);
  R.poligono([[x - 25, y - 11], [x, y - 7], [x + 25, y - 11], [x + 16, y + 4], [x - 16, y + 4]], W);
  R.poligono([[x, y - 7], [x + 25, y - 11], [x + 16, y + 4], [x + 4, y + 4]], S); R.linea(x, y - 6, x + 4, y + 4, D); R.linea(x - 16, y + 4, x + 16, y + 4, D); R.linea(x - 23, y - 10, x, y - 6, D);
};
const p1 = (t) => {
  const k = su(tramo(t, ‹1.45›, ‹5.05›)) * 0.775, O = T.oceano(R, t, { u: Math.max(0.02, k) }), [bx, by0] = O.camino(k), by = by0 + Math.sin(t * 2.6) * 1.6;
  // la ballena que se asoma a mirarlo pasar, resopla y se hunde
  const w = su(tramo(t, ‹2.30›, ‹2.90›)) - su(tramo(t, ‹4.60›, ‹5.30›)), wx = 176 - (t - 2) * 3, wy = 154;
  if (w > 0) {
    R.recorte([20, 100, 300, wy]); const y = wy + 13 - w * 13;
    for (let j = -11; j <= 0; j++) { const an = 19 * Math.sqrt(1 - (j / 12) ** 2); for (let i = -bi(an) - 1; i <= an + 1; i++) R.pset(bi(wx + i), bi(y + j), Math.abs(i) >= an - 0.5 || j < -10 ? K : i < -9 && j > -4 ? hex('#d8e4e0') : j < -7 ? hex('#6a90a8') : hex('#466c88')); }
    R.rect(bi(wx - 12), bi(y - 6), bi(wx - 11), bi(y - 5), K); R.pset(bi(wx - 12), bi(y - 6), hex('#ffffff'));
    const co = Math.sin(t * 2.2) * 2; R.poligono([[wx + 24, y + 1], [wx + 23, y - 9], [wx + 15, y - 15 + co], [wx + 27, y - 12], [wx + 37, y - 16 - co], [wx + 29, y - 7], [wx + 29, y + 1]], K); R.poligono([[wx + 25, y], [wx + 25, y - 9], [wx + 19, y - 13 + co], [wx + 27, y - 10], [wx + 34, y - 14 - co], [wx + 27, y - 7], [wx + 27, y]], hex('#466c88'));
    const so = tramo(t, ‹3.00›, ‹4.40›); if (so > 0 && so < 1) for (let i = 0; i < 22; i++) { const f = (t * 1.5 + i / 22) % 1, X = wx - 4 + (i % 2 ? 1 : -1) * f * f * 9, Y = y - 12 - Math.sin(f * 2.4) * 16; R.pset(bi(X), bi(Y), hex(i % 3 ? '#eaf6f4' : '#8ab4c0')); R.pset(bi(X) + 1, bi(Y), hex('#eaf6f4')); }
    R.recorte(null); for (let i = -26; i <= 38; i++) if ((i + bi(t * 6)) % 5) R.pset(bi(wx + i), wy + (i % 3 ? 0 : 1), hex('#e4f0ea'));
  }
  // la estela, el farol que alumbra el agua y la barca
  for (let i = 0; i < 26; i++) { const d = 26 + i * 2.2, r = (t * 14 + i * 5) % 9; if (k > 0.03 && k < 0.765) { R.pset(bi(bx + d), bi(by0 + 3 + i * 0.22 + Math.sin(i + t * 5)), hex('#e4f0ea')); if (r < 5) R.pset(bi(bx + d), bi(by0 + 7 + i * 0.42), hex('#bcd4cc')); } }
  for (let i = -27; i <= 27; i++) if ((i + bi(t * 8)) % 4) { R.pset(bi(bx + i), bi(by0 + 8), hex('#e4f0ea')); if (Math.abs(i) < 19) R.pset(bi(bx + i), bi(by0 + 7), hex('#5a7c80')); }
  // Atom: de pie en la proa; al llegar salta a tierra y levanta el farol junto a la colina
  const sl = tramo(t, ‹5.15›, ‹5.75›), enT = sl >= 1, tx = 64, ty = 107;
  const lz = lerp(0, 1, sl); luz(lerp(bx - 24, tx - 12, lz), lerp(by - 20, ty - 12, lz), 34, 28, hex('#ffd878'), 0.5);
  barca(bi(bx), bi(by), t, false);
  if (sl <= 0) { const A = T.AT.atom(R, bx - 9, by - 8, t, { dir: -1, s: 1.3, pose: 'senala', cara: 'sonrisa', habla: voz(t) }); barca(bi(bx), bi(by), t, true); farol(A.mano, t, 1.3); }
  else {
    barca(bi(bx), bi(by), t, true); const x = lerp(bx - 9, tx, sl), y = lerp(by - 8, ty, sl) - Math.sin(sl * Math.PI) * 20;
    if (enT) { R.disco(tx, ty, 0, K); for (let i = -9; i <= 9; i++) for (let j = -1; j <= 1; j++) if (Math.hypot(i / 9, j / 1.6) < 1) R.pset(tx + i, ty + 1 + j, mz(R.pget(tx + i, ty + 1 + j), K, 0.4)); }
    const A = T.AT.atom(R, x, y, t, { dir: -1, s: 1.3, pose: enT ? (t > ‹6.20› ? 'saluda' : 'senala') : 'brazos', cara: enT ? 'sonrisa' : 'sorpresa', habla: voz(t) }); farol(A.mano, t, 1.3);
  }
  const an = tramo(t, ‹6.00›, ‹7.20›); if (an > 0) for (let q = 0; q < 2; q++) { const f = (an * 1.6 + q * 0.5) % 1, [cx, cy] = O.china; for (let i = 0; i < 60; i++) { const g = i / 60 * 6.283, X = cx + Math.cos(g) * (10 + f * 16), Y = cy - 4 + Math.sin(g) * (7 + f * 11); if (dit(bi(X), bi(Y)) < 1.1 - f) R.pset(bi(X), bi(Y), hex('#c83020')); } }
};

// 2 · EL TRONO VACÍO: la corona en el asiento, la reverencia y las luces que bajan
const corona = (x, y, t) => {
  pinta(['kkkkkkkkkkkkkkkkkkkkkkk', 'kGLLLLLLLLLLLLLLLLLLLGk', 'kkkkkkkkkkkkkkkkkkkkkkk', '.....kRRRRRRRRRRRk.....', '.....kNNNNNYNNNNNk.....', '.....kNNNNYYYNNNNk.....', '.....kNNNNNYNNNNNk.....', '.....kRRRRRRRRRRRk.....', '.....kkkkkkkkkkkkk.....'], x - 11, y - 9, { k: K, G: hex('#e8b848'), L: hex('#8a80a4'), R: hex('#c03028'), N: hex('#463c58'), Y: hex('#ffd860') });
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j += 2) R.pset(bi(x + s * (7 + i * 2) + Math.sin(t * 1.7 + i) * (j > 2 ? 0.7 : 0)), y - 6 + j, hex(j % 4 ? '#ffffff' : '#7ae0c0'));
};
const p2 = (t) => {
  T.qin(R, t, { encuadre: 'palacio', camara: 'cerca', bandeja: false });
  const fin = su(tramo(t, ‹10.40›, ‹11.60›)); luz(160, 84, 52, 34, hex('#ffd890'), 0.3 + fin * 0.25); corona(160, 93, t);
  
  if (fin > 0) for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot((x - 160) / 120, (y - 100) / 82), q = Math.floor(cl(d - 0.5, 0, 0.6) * 6 + dit(x, y)) / 6; if (q > 0) R.pset(x, y, mz(R.pget(x, y), hex('#140e24'), q * fin)); }
  T.qinDelante(R, t, { encuadre: 'palacio', camara: 'cerca', bandeja: false });
  // llegan por los dos lados, miran el trono, se inclinan a la vez y se retiran
  const G = [[EL.medicoQin2IN, -20, 42, 173, 1, 0], [EL.medicoQin3IN, -44, 14, 176, 1, 0.12], [EL.medicoQinIN, 326, 264, 173, -1, 0.06], [EL.simaIN, 350, 292, 176, -1, 0.2, { C: hex('#6a5a78'), c: hex('#4c4058') }]];
  for (const [def, x0, x1, s, dir, re, pal] of G) {
    const u = su(tramo(t, ‹7.70› + re - 0.5, ‹9.00› + re)), v = tramo(t, ‹11.55› + re, ‹13.10› + re), x = lerp(lerp(x0, x1, u), x0, v), k = su(tramo(t, ‹10.35› + re, ‹10.80› + re)) - su(tramo(t, ‹11.20› + re, ‹11.50› + re));
    for (let i = -8; i <= 8; i++) R.pset(bi(x) + 7 + i, s + 1, mz(R.pget(cl(bi(x) + 7 + i, 0, 319), s + 1), K, 0.45));
    reverencia(def, x, s, t, { dir: v > 0 ? -dir : dir, anda: (u > 0 && u < 1) || v > 0, triste: t > ‹10.40›, pal }, k);
  }
};

// 3 · LA FILA DE LOS REMEDIOS (GAG 2)
const REM = ['#38b0a0', '#d85a3a', '#8a6ad8', '#d8a838'];
const p3 = (t) => {
  T.qin(R, t, { encuadre: 'palacio' });
  const paso = su(tramo(t, ‹16.50›, ‹17.12›)), ve = tramo(t, ‹16.05›, ‹18.10›), entra = su(tramo(t, ‹12.10›, ‹13.60›));
  const coge = t > ‹15.05› && t < ‹16.05›, huele = t > ‹15.35› && t < ‹16.05›, no = t > ‹15.62› && t < ‹16.45›;
  // el emperador baja de su asiento al borde del estrado
  const ex = lerp(63, 86, su(tramo(t, ‹12.60›, ‹13.50›))); luz(ex + 7, 128, 34, 30, hex('#ffc878'), 0.42); const eA = R.actor(EL.emperadorIN, bi(ex), 148, t, { dir: no && Math.floor(t * 6) % 2 ? -1 : 1, anda: t > ‹12.60› && t < ‹13.50›, enfado: no, sorpresa: t > ‹17.45›, sostiene: coge ? [ex + 21, 131] : t > ‹14.10› && t < ‹15.05› ? [ex + 23, 137] : undefined, dedo: t > ‹12.25› && t < ‹12.60› });
  if (coge) { frasco(eA.mano[0] + 1, eA.mano[1] + 1, t, REM[0], 1.2); if (huele) for (let i = 0; i < 14; i++) { const f = (t * 1.3 + i / 14) % 1; R.disco(eA.mano[0] - f * 12 + Math.sin(i * 3) * 3, eA.mano[1] - 10 - f * 9, 1, hex(i % 2 ? '#7ae0c8' : '#c0f4e8')); } }
  // la fila: avanza, y el primero ofrece su frasco
  const S = [118, 146, 173, 200], M = [EL.medicoQinIN, EL.medicoQin2IN, EL.medicoQin3IN, EL.medicoQin2IN];
  { const x = ve > 0 ? lerp(118, -24, ve) : lerp(S[0] + 46, S[0], entra), y = ve > 0 ? bi(lerp(164, 175, su(tramo(ve, 0, 0.22)))) : 164, A = R.actor(EL.medicoQinIN, bi(x), y, t, { dir: -1, anda: entra < 1 || ve > 0, triste: ve > 0, sonrisa: t > ‹13.90› && t < ‹15.60›, sostiene: ve > 0 ? undefined : [bi(x) - 7, t > ‹14.20› && t < ‹15.05› ? 140 : 146] });
    if (!coge && ve <= 0) frasco(A.mano[0], A.mano[1] + 1, t, REM[0]); if (ve > 0) frasco(bi(x) - 1, y - 6, t, REM[0], 0.6); }
  for (let i = 1; i < 4; i++) {
    const x = lerp(S[i] + 46, S[i], entra) - paso * 27, mira = i === 3 && t > ‹17.20›, alza = i === 1 && t > ‹17.05›;
    const A = R.actor(M[i], bi(x), 164, t + i * 0.4, { dir: mira ? 1 : -1, anda: entra < 1 || (paso > 0 && paso < 1), sorpresa: mira, habla: i === 2 && t > ‹13.80› && t < ‹15.60› && Math.sin(t * 9) > 0, sostiene: [bi(x) - 5 + (mira ? 24 : 0), alza ? 141 : 146], pal: i === 3 ? { C: hex('#5a78a8'), c: hex('#42587e') } : undefined });
    frasco(A.mano[0], A.mano[1] + 1, t + i, REM[i]);
  }
  // Atom, el último, con su vaso de agua corriente
  const ax = lerp(286, 238, entra) - paso * 24, alza = t > ‹17.15›, an = entra < 1 || (paso > 0 && paso < 1);
  const A = T.AT.atom(R, ax, 166 - (an ? bi(Math.abs(Math.sin(t * 9)) * 2) : 0), t, { dir: -1, s: 1.2, pose: alza ? 'saluda' : 'sostiene', cara: alza ? 'sonrisa' : 'normal', habla: voz(t) * (alza ? 0 : 1) }), vy = alza ? A.mano[1] + 4 : A.mano[1] + 5;
  T.c_gagIN(R, bi(A.mano[0] - 2), bi(vy), t, { tipo: 'vaso', escala: 0.95 });
  if (alza) { const f = (t * 1.3) % 1, n = bi(Math.sin(f * Math.PI) * 4); chispa(A.mano[0] - 8, vy - 13, n); chispa(A.mano[0] + 5, vy - 9, Math.max(0, n - 2), hex('#a8e4ff')); }
  T.qinDelante(R, t, { encuadre: 'palacio' });
};

// 4 · EL TALLER: el carro que se lleva un guerrero; tira un artesano y empuja Atom
const OBR = { C: hex('#a07848'), c: hex('#7c5a34') };
const carro = (x, y, t, u) => {
  const M = rampa('#4a2e1c', '#6e4629', '#94623a', '#b8824e');
  for (let i = -21; i <= 21; i++) for (let j = 0; j < 5; j++) R.pset(bi(x + i), y - 13 + j, Math.abs(i) === 21 || j === 0 || j === 4 ? K : tono(M, 2.6 - j * 0.5 + (h(i >> 2, j) - 0.5), i, j));
  luz(x, y - 28, 25, 27, hex('#f0dcb0'), 0.75); T.c_guerrero(R, bi(x), y - 13, t, { escala: 1.15, color: 0 });
  for (const s of [-1, 1]) { R.linea(x + s * 19, y - 14, x + s * 5, y - 32, hex('#d8c088')); R.linea(x + s * 19, y - 13, x + s * 4, y - 22, hex('#a88c58')); }
  for (const s of [-13, 13]) { R.disco(x + s, y - 6, 6, (X, Y, d) => (d > 0.8 ? K : d > 0.55 ? M[2] : M[0])); for (let k = 0; k < 3; k++) { const g = u + k * 1.047; R.linea(x + s - Math.cos(g) * 4, y - 6 - Math.sin(g) * 4, x + s + Math.cos(g) * 4, y - 6 + Math.sin(g) * 4, M[3]); } R.pset(bi(x + s), y - 6, K); }
  R.linea(x + 21, y - 11, x + 40, y - 13, hex('#e0c890')); R.linea(x + 21, y - 10, x + 40, y - 12, K);
};
const p4 = (t) => {
  T.qin(R, t, { encuadre: 'obras', camara: 'cerca', pinta: tramo(t, P4, ‹22.00›) });
  // el maestro que señala con su rollo de tiras y la muchacha que trae un brazo de barro
  const x = lerp(34, 176, tramo(t, ‹18.00›, ‹21.90›)), va = t < ‹21.90›;
  const m = R.actor(EL.medicoQin3IN, 262, 166, t, { dir: -1, pal: { C: hex('#7a6a8a'), c: hex('#58496a') }, sostiene: t > ‹19.00› ? [250, 147] : true, habla: Math.sin(t * 8) > 0.1 }); R.rect(m.mano[0] - 8, m.mano[1] - 3, m.mano[0] + 1, m.mano[1] + 2, K); for (let i = -7; i <= 0; i++) R.linea(m.mano[0] + i, m.mano[1] - 2, m.mano[0] + i, m.mano[1] + 1, hex(i % 2 ? '#d8c088' : '#b89a5c'));
  R.actor(EL.campesino2IN, bi(x + 36), 172, t, { dir: 1, anda: va, pal: OBR, sostiene: va ? [x + 36, 158] : undefined, sonrisa: !va, habla: !va });
  for (let i = -30; i <= 24; i++) R.pset(bi(x + i), 173, mz(R.pget(cl(bi(x + i), 0, 319), 173), K, 0.4));
  carro(bi(x), 172, t, x / 6);
  T.AT.atom(R, x - 32, 172, t, { dir: 1, s: 1.2, pose: va ? 'camina' : (t > ‹22.05› ? 'saluda' : 'sostiene'), cara: va ? 'normal' : 'sonrisa', habla: voz(t) });
  if (va) for (let k = 0; k < 10; k++) { const f = (t * 1.8 + k / 10) % 1; R.pset(bi(x - 18 - f * 16 + h(k, 3) * 4), bi(172 - f * 6 - h(k, 5) * 3), hex(k % 2 ? '#e8d0a0' : '#c8a870')); }
  T.qinDelante(R, t, { encuadre: 'obras', camara: 'cerca' });
};

// 5 · LA COLINA CRECE y el niño rey se hace mayor
const REYN = { C: hex('#443c50'), c: hex('#2c2636'), H: hex('#1c1424'), h: hex('#443a50') };
const p5 = (t) => {
  const cr = lerp(0.12, 1, su(tramo(t, ‹22.60›, ‹26.30›))); T.qin(R, t, { encuadre: 'obras', crece: cr });
  // los porteadores que traen la tierra, en fila por delante de la colina
  for (let k = 0; k < 5; k++) { const x = ((330 - (t - 20) * 21 + k * 52) % 300 + 300) % 300 + 20, y = 160; if (x > 300) continue; R.actor(k % 2 ? EL.campesino1IN : EL.campesino2IN, bi(x), y, t + k, { dir: -1, anda: true, pal: OBR }); const c = bi(x) + 15; R.linea(c - 21, y - 13, c + 7, y - 13, hex('#c8a060')); for (const q of [-21, 6]) { R.linea(c + q, y - 12, c + q, y - 7, hex('#8a6a3c')); R.rect(c + q - 3, y - 7, c + q + 3, y - 2, K); R.rect(c + q - 2, y - 6, c + q + 2, y - 3, hex('#a8763c')); R.rect(c + q - 2, y - 7, c + q + 2, y - 7, hex('#d0a868')); } }
  const ed = tramo(t, ‹24.55›, ‹25.15›), px = 92, s = 173; luz(px + 7, 152, 42, 34, hex('#ffc870'), 0.55);
  for (let i = -13; i <= 13; i++) R.pset(px + 7 + i, s + 1, mz(R.pget(px + 7 + i, s + 1), K, 0.5));
  const nino = () => { const A = R.actor(EL.capadocioNinoIN, px, s, t, { dir: 1, dedo: t > ‹23.30›, sonrisa: true, pal: REYN }); const [cx, cy] = A.cabeza; pinta(['kkkkkkkkkkkkkkk', 'kYYYYYYYYYYYYYk', 'kkkkkkkkkkkkkkk', '..kRRRRRRRRRk..'], cx - 7, cy - 2, { k: K, Y: hex('#e8b848'), R: hex('#c03028') }); for (const q of [-6, 6]) for (let j = 0; j < 4; j++) R.pset(cx + q, cy + 1 + j, hex(j % 2 ? '#7ae0c0' : '#ffffff')); };
  const mayor = () => R.actor(EL.emperadorIN, px, s, t, { dir: 1, dedo: t > ‹25.60›, sonrisa: t > ‹25.60› });
  if (ed <= 0) nino(); else if (ed >= 1) mayor(); else { for (const [f, q] of [[nino, 0], [mayor, 1]]) { const g = aparte(f); for (let y = 100; y < 176; y++) for (let x = 60; x < 140; x++) { const c = g[y * 320 + x]; if (c !== NADA && (q ? dit(x, y) < ed : dit(x, y) >= ed)) R.pset(x, y, c); } } for (let k = 0; k < 16; k++) { const g = k / 16 * 6.28, r = 12 + ed * 14; R.pset(bi(px + 7 + Math.cos(g) * r), bi(156 + Math.sin(g) * r), hex('#ffe8a0')); } }
  // el maestro de obras, que le enseña el plano
  const m = R.actor(EL.medicoQin3IN, 132, 172, t, { dir: -1, pal: { C: hex('#7a6a8a'), c: hex('#58496a') }, sostiene: [122, 158], habla: Math.sin(t * 7) > 0.2 && t < ‹25.40› }); pinta(['kkkkkkkkkkk', 'kSSSSSSSSSk', 'kSSSbSSSSSk', 'kSSbbbSSSSk', 'kSbbbbbSSSk', 'kSSSSSSSSSk', 'kkkkkkkkkkk'], m.mano[0] - 7, m.mano[1] - 5, { k: K, S: hex('#f0e4c4'), b: hex('#b06a3a') });
  T.qinDelante(R, t, { encuadre: 'obras' });
};

// 6 · SIMA QIAN escribe y la sala sube de las tiras
const p6 = (t) => {
  const o = { encuadre: 'escritorio', escribe: lerp(0.15, 0.8, tramo(t, P6, P7)), sueno: su(tramo(t, ‹29.20›, ‹30.60›)) }; T.qin(R, t, o);
  const esc = Math.sin(t * 7) * 2, A = R.actor(EL.simaIN, 65, 149, t, { dir: 1, sostiene: [84 + esc, 135 + Math.abs(Math.sin(t * 3.5))], sonrisa: t > ‹30.30› });
  T.qinDelante(R, t, o); { const [x, y] = A.mano; for (let j = -7; j <= 7; j++) { R.pset(x + 2 + bi(j * -0.3), y + j, j > 4 ? K : hex('#d8c088')); R.pset(x + 3 + bi(j * -0.3), y + j, j > 4 ? K : hex('#8a6a3c')); } }
  // Atom llega de puntillas con el farol y se queda mirando la nube
  const u = tramo(t, ‹27.10›, ‹29.00›), an = u < 1, x = lerp(300, 214, u), ve = t > ‹29.55›;
  luz(x - 8, 146, 44, 34, hex('#ffd070'), 0.32); for (let i = -9; i <= 9; i++) R.pset(bi(x) + i, 162, mz(R.pget(bi(x) + i, 162), K, 0.45));
  const At = T.AT.atom(R, x, 161, t, { dir: -1, s: 1.3, pose: an ? 'camina' : ve ? 'brazos' : 'senala', cara: ve ? 'sorpresa' : 'normal', habla: voz(t) * (ve ? 0 : 1) }); farol(an ? [At.mano[0] - 2, At.mano[1] - 7] : At.mano, t, 1.3);
};

// 7 · LA SALA: arriba las estrellas, abajo los ríos
const EST = [[60, 34], [84, 24], [108, 32], [126, 50], [150, 40], [172, 28], [196, 36], [206, 56], [230, 60], [252, 48], [44, 56], [74, 62], [178, 60], [262, 66]];
const p7 = (t) => {
  const os = 0.45 * (1 - su(tramo(t, ‹35.75›, ‹37.00›))); T.qin(R, t, { encuadre: 'sala', oscuro: os });
  EST.forEach(([x, y], k) => { const c = tramo(t, ‹33.30› + k * 0.11, ‹33.55› + k * 0.11); if (c <= 0) return; const n = c < 1 ? bi(5 * Math.sin(c * Math.PI)) + 1 : 1 + (Math.sin(t * 2.4 + k * 1.7) > 0.3 ? 1 : 0); chispa(x, y, n, hex('#ffffff')); R.pset(x + 1, y + 1, hex('#b8ccff')); R.pset(x - 1, y - 1, hex('#b8ccff')); if (k && k < 10 && c >= 1) R.linea(EST[k - 1][0], EST[k - 1][1], x, y, hex('#7a94d8'), 3); });
  // Atom entra por la pasarela, mira hacia arriba y luego se asoma a los ríos
  const u = tramo(t, ‹32.10›, ‹33.20›), x = lerp(8, 44, u) + 26 * su(tramo(t, ‹35.30›, ‹36.20›)), an = u < 1 || (t > ‹35.30› && t < ‹36.20›), arriba = t > ‹33.20› && t < ‹35.30›;
  luz(x + 10, 138, 40, 34, hex('#ffd070'), 0.42); for (let i = -9; i <= 9; i++) R.pset(bi(x) + i, 152, mz(R.pget(cl(bi(x) + i, 0, 319), 152), K, 0.5));
  const A = T.AT.atom(R, x, 151, t, { dir: 1, s: 1.3, pose: an ? 'camina' : arriba ? 'saluda' : 'senala', cara: arriba || t > ‹38.30› ? 'sorpresa' : 'sonrisa', habla: voz(t) }); farol(an ? [A.mano[0] + 2, A.mano[1] - 7] : A.mano, t, 1.3);
  T.qinDelante(R, t, { encuadre: 'sala', oscuro: os });
};

// 8 · LA RUEDA vierte la plata; Atom esquiva la gota
const gota = (x, y, r, t) => { R.disco(x, y, r + 1, K); R.disco(x, y, r, (X, Y, d) => { const v = (X - x) * -0.5 + (Y - y) * -0.8; return d > 0.8 && v < 0 ? hex('#6a7688') : v > r * 0.45 ? hex('#ffffff') : v > -r * 0.2 ? hex('#c8d4de') : hex('#8a98aa'); }); if (r > 2) R.pset(bi(x - r * 0.4), bi(y - r * 0.5), hex('#ffffff')); };
const p8 = (t) => {
  T.qin(R, t, { encuadre: 'sala', camara: 'cerca' });
  // el golpe de plata que cae del canalón con cada cangilón
  for (let k = 0; k < 16; k++) { const f = (t * 1.1 + k / 16) % 1, X = 148 + Math.sin(k * 5) * 3 + (k % 2 ? 1 : -1) * Math.max(0, f - 0.7) * 26, Y = f < 0.7 ? lerp(80, 124, (f / 0.7) ** 1.6) : 124 - Math.sin((f - 0.7) / 0.3 * Math.PI) * 7; R.disco(X, Y, k % 3 ? 0 : 1, hex(k % 2 ? '#ffffff' : '#c8d4de')); }
  const ll = tramo(t, ‹38.60›, ‹40.20›), sal = tramo(t, ‹40.80›, ‹41.28›), ax = lerp(292, 212, ll) + 26 * su(sal), ay = 167 - Math.sin(sal * Math.PI) * 11, an = ll < 1;
  const g = tramo(t, ‹40.45›, ‹41.30›);
  luz(ax - 10, 152, 40, 30, hex('#ffd070'), 0.34); for (let i = -9; i <= 9; i++) R.pset(bi(ax) + i, 168, mz(R.pget(cl(bi(ax) + i, 0, 319), 168), K, 0.45));
  const mira = t > ‹41.45› && t < ‹43.10›, A = T.AT.atom(R, ax, ay, t, { dir: -1, s: 1.3, pose: an ? 'camina' : sal > 0 && sal < 1 ? 'brazos' : t > ‹43.60› ? 'saluda' : 'senala', cara: g > 0.25 && !mira && t < ‹41.60› ? 'sorpresa' : 'sonrisa', habla: voz(t) * (g > 0 && t < ‹42.10› ? 0 : 1) }); farol(an ? [A.mano[0] - 2, A.mano[1] - 7] : A.mano, t, 1.3);
  if (g > 0 && g < 1) { const x = lerp(152, 204, g), y = lerp(112, 166, g * g) - Math.sin(g * Math.PI) * 40; for (let q = 1; q < 4; q++) { const e = Math.max(0, g - q * 0.05); R.disco(lerp(152, 204, e), lerp(112, 166, e * e) - Math.sin(e * Math.PI) * 40, 1, hex('#9aa8b8')); } gota(x, y, 5, t); }
  // al caer se parte en bolitas que ruedan de vuelta al río
  const r = tramo(t, ‹41.30›, ‹43.60›); if (r > 0 && r < 1) for (let k = 0; k < 6; k++) { const d = h(k, 7), f = cl(r * 1.25 - k * 0.04), x = 204 + (k - 2.5) * 11 * Math.min(1, f * 3) - f * 22, y = lerp(167 + (k % 2) * 4, 155, su((f - 0.35) / 0.65)) - Math.abs(Math.sin(f * 9)) * 5 * (1 - f); if (f < 1) gota(x, y, 1.6 + d * 1.5, t); }
  T.qinDelante(R, t, { encuadre: 'sala', camara: 'cerca' });
};

// 9 · EL PINCEL, la duda de Atom y dos mil años de polvo
const POLVO = Array.from({ length: 900 }, (_, k) => [62 + h(k, 1, 8) * 196, 50 + h(k, 2, 8) * 106, h(k, 3, 8)]);
const p9 = (t) => {
  const sig = tramo(t, ‹49.00›, ‹51.70›), para = t > ‹48.05›, ido = su(tramo(t, ‹48.45›, ‹49.10›)), G = T.qin(R, t, { encuadre: 'escritorio', camara: 'cerca', escribe: lerp(0.22, 0.42, tramo(t, P9, ‹48.05›)), pincel: false, sueno: 0.5 * (1 - tramo(t, ‹46.50›, ‹48.60›)) });
if (ido < 1) {
    const mx = G.punta[0] + ido * 60, my = G.punta[1] + ido * 90 - (para ? 7 : 0), [hx, hy] = T.c_qPincel(R, mx, my) ?? [mx + 8, my - 26], cx = hx + 37, cy = hy + 34, hom = [cx + Math.max(20, 192 - cy) * 0.5, 192];
    // la manga ancha de seda que cuelga del antebrazo, con sus pliegues y su ribete, y el brazo canónico doblado por el codo
    const caida = Math.sin(t * 3) * 1.5, P = [[hx + 9, hy + 5], [cx + 4, cy - 2], [hom[0] + 8, hom[1]], [hom[0] - 26, hom[1] + caida], [hx + 26 + caida, cy + 30], [hx + 12 + caida, hy + 30]];
    R.poligono(P.map(([x, y]) => [x + 4, y + 6]), hex('#5a3a28')); R.poligono(P, K); const Q = P.map(([x, y], i) => [x + (i > 2 ? 1.5 : 0), y + (i > 2 ? -1.5 : 1.5)]); R.poligono(Q, hex('#2e4a74'));
    for (let k = 0; k < 4; k++) R.linea(hx + 14 + k * 8, hy + 12 + k * 8, hx + 17 + k * 8 + caida, hy + 28 + k * 9, hex(k % 2 ? '#1e3252' : '#48689a'));
    R.linea(P[4][0] + 1, P[4][1] - 3, P[5][0] + 1, P[5][1] - 3, hex('#d8a838')); R.linea(P[3][0], P[3][1] - 3, P[4][0] + 1, P[4][1] - 3, hex('#d8a838'));
    T.brazo(R, hom[0], hom[1], hx, hy, '#3a5a8a', -1, { codo: [cx, cy], sombra: false });
  }
  // los siglos: días y noches que pasan, polvo que se posa y la telaraña de la esquina
  if (sig > 0) {
    // la lámpara se apaga, la madera se agrisa, los cordones ceden y algunas tiras se descuelgan
    for (let y = 40; y < 58; y++) for (let x = 281; x < 296; x++) R.pset(x, y, R.pget(x - 16, y));
    for (const [i, d0, f0] of [[2, 7, 0.35], [5, 4, 0.55], [9, 9, 0.45], [12, 5, 0.7]]) { const d = bi(d0 * tramo(sig, f0, f0 + 0.04)); if (d > 0) for (let y = 158 + d; y >= 48; y--) for (let x = 62 + i * 13; x < 75 + i * 13; x++) R.pset(x, y, y - d >= 48 ? R.pget(x, y - d) : hex('#4a2e22')); }
    for (let y = 50; y < 158; y++) for (let x = 62; x < 257; x++) if (dit(x, y) < sig * 0.9) R.pset(x, y, mz(R.pget(x, y), hex('#8f8a84'), 0.42));
    const no = 0.5 - 0.5 * Math.cos(sig * Math.PI * 2 * 7); for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { if ((x + y) & 1 && no < 0.5) continue; const i = y * 320 + x; R.buf[i] = mz(R.buf[i], no < 0.5 ? hex('#ffe8b0') : hex('#1a2048'), no < 0.5 ? 0.12 * (1 - no * 2) : 0.42 * (no * 2 - 1)); }
    const n = bi(POLVO.length * sig); for (let k = 0; k < n; k++) { const [x, y, q] = POLVO[k]; R.pset(bi(x), bi(y), mz(R.pget(bi(x), bi(y)), hex('#cfc8bc'), 0.75)); if (q > 0.4) R.pset(bi(x) + 1, bi(y), mz(R.pget(bi(x) + 1, bi(y)), hex('#b8b0a4'), 0.7)); if (q > 0.75) R.pset(bi(x), bi(y) + 1, mz(R.pget(bi(x), bi(y) + 1), hex('#a49c92'), 0.6)); }
    const L = 62 * su(sig * 1.2), W = hex('#e8eaf4'); for (let k = 0; k < 6; k++) { const g = k / 5 * Math.PI / 2; R.linea(62, 50, 62 + Math.cos(g) * L, 50 + Math.sin(g) * L, W); for (let q = 1; q < 6; q++) { if (k < 5) { const g2 = (k + 1) / 5 * Math.PI / 2, r = L * q / 5.6, gm = (g + g2) / 2; R.linea(62 + Math.cos(g) * r, 50 + Math.sin(g) * r, 62 + Math.cos(gm) * r * 0.9, 50 + Math.sin(gm) * r * 0.9, W); R.linea(62 + Math.cos(gm) * r * 0.9, 50 + Math.sin(gm) * r * 0.9, 62 + Math.cos(g2) * r, 50 + Math.sin(g2) * r, W); } } }
    if (sig > 0.3) { const y = 70 + Math.sin(t * 2.2) * 10 + tramo(sig, 0.3, 0.6) * 22, x = 104; R.linea(x, 52, x, y, W); R.disco(x, y, 2, K); for (const s of [-1, 1]) for (let j = -1; j <= 1; j++) R.linea(x, y, x + s * 4, y + j * 3 + (Math.floor(t * 8) % 2), K); }
  }
  // Atom, de pie sobre las tiras: se acerca a leer, se rasca la cabeza y se queda esperando
  const u = tramo(t, P9, ‹46.60›), x = lerp(48, 96, u), an = u < 1, duda = t > ‹46.60› && t < ‹49.20›; luz(x + 12, 152, 48, 38, hex('#ffd070'), 0.3);
  for (let i = -12; i <= 12; i++) for (let j = 0; j < 2; j++) R.pset(bi(x) + i, 171 + j, mz(R.pget(bi(x) + i, 171 + j), K, 0.4));
  const A = T.AT.atom(R, x, 171, t, { dir: 1, s: 1.8, pose: an ? 'camina' : duda ? 'piensa' : 'senala', cara: duda ? 'normal' : sig > 0.85 ? 'triste' : 'normal', habla: voz(t) });
  if (sig > 0.45) for (let k = 0; k < 16; k++) R.pset(bi(A.centro[0] - 7 + k * 0.9), bi(A.centro[1] - 9 - Math.sin(k / 15 * 3.14) * 2), hex(k % 3 ? '#cfc8bc' : '#f0ece4'));
  if (duda) { const c = A.centro, q = Math.floor(t * 5) % 2; R.linea(c[0] - 12, c[1] - 2, c[0] - 12 + q, c[1] - 13, K); R.linea(c[0] - 11, c[1] - 2, c[0] - 11 + q, c[1] - 13, hex('#f4e6c8')); R.rect(c[0] - 13 + q, c[1] - 16, c[0] - 9 + q, c[1] - 12, K); R.rect(c[0] - 12 + q, c[1] - 15, c[0] - 10 + q, c[1] - 13, hex('#ffffff')); R.icono('?', bi(c[0]) + 15, bi(c[1]) - 27 + bi(Math.sin(t * 4)), hex('#d83a28'), K, 2); }
  else farol(an ? [A.mano[0] + 2, A.mano[1] - 10] : A.mano, t, 1.8);
};
const efectos = [[‹1.50›, 'ola'], [‹3.05›, 'chof'], [‹5.20›, 'boing'], [‹7.90›, 'pasos'], [‹10.45›, 'campana'], [‹15.20›, 'vapor'], [‹17.25›, 'brillo'], [‹18.40›, 'carro'], [‹22.90›, 'toc'], [‹23.90›, 'toc'], [‹24.60›, 'whoosh'], [‹27.50›, 'lapiz'], [‹29.30›, 'viento'], [‹33.40›, 'brillo'], [‹36.20›, 'burbujas'], [‹39.00›, 'maquina'], [‹40.80›, 'boing'], [‹41.35›, 'chof'], [‹45.60›, 'lapiz'], [‹49.10›, 'rafaga'], [‹50.60›, 'tic']];
const año = (t) => t < P3 ? -210 : t < P4 ? -211 : t < P5 ? -215 : t < P6 ? bi(lerp(-246, -211, su(tramo(t, ‹22.60›, ‹26.30›)))) : t < P7 ? -100 : t < P9 ? null : bi(lerp(-100, 1973, su(tramo(t, ‹49.00›, ‹51.70›))));
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9]], { cartela: '210', efectos, año });
''', [('a', 1.5, 26.692, 26.89), ('b', 27.092, 52.004, 99)]))

E['in-mercurio'] = ('Por qué mercurio', '''// IN-MERCURIO (frases 12 y 13). Nueve planos (el reparto traía ocho; el quinto se parte en dos porque la voz dura 12,6 s):
// 1. el manantial: una mujer de Teotihuacán saca del agua su cántaro;  2. el taller: la artesana echa el cinabrio al cuenco, aviva
//    el fuego y enseña otra piedra, roja como la sangre;  3. la tapa: las gotas ruedan, se juntan y devuelven la cara de Atom;
// 4. la gruta a oscuras: un charco de agua se seca, la plata espera, y una luz que entra por el fondo la enciende;  5. la lupa sobre
//    la gota: Atom se señala y luego descubre los átomos;  6. la pizarra: los átomos del hierro sueltan sus electrones, se pegan en
//    una reja y el mazo rebota;  7. dentro de la gota: cada átomo abraza los suyos y resbala; Atom pide uno y no se lo dan;
// 8. la torre de gotas que se escurre (GAG 5);  9. el emperador coge un frasco y Atom, junto a su tarro cerrado, dice que no.''', tiempos(r'''
const c = (f) => en('cinabrio', f), d = (f) => en('fijate', f);
''' + COMUN + r'''
const P2 = ‹3.55›, P3 = ‹9.36›, P4 = ‹16.50›, P5 = ‹23.62›, P6 = ‹29.05›, P7 = ‹36.22›, P8 = ‹41.40›, P9 = ‹46.88›;

// 1 · EL MANANTIAL: el agua de verdad
const cantaro = (x, y, inc = 0) => { const B = rampa('#7a3a22', '#a8522e', '#c86a3c', '#e08a54', '#f4b07a'), F = [2, 3, 3, 2, 2, 4, 6, 7, 8, 8, 8, 7, 6, 4]; F.forEach((w, j) => { for (let i = -w - 1; i <= w + 1; i++) R.pset(bi(x + i + inc * (13 - j) * 0.35), y - 13 + j, Math.abs(i) > w || j === 0 ? K : j === 7 || j === 9 ? hex((i + 30) % 4 < 2 ? '#f4ead0' : '#c8303a') : tono(B, 3 - (i + w) / (2 * w + 1) * 2.6, i, j)); }); for (let i = -4; i <= 4; i++) R.pset(bi(x + i), y + 1, K); };
const p1 = (t) => {
  T.gruta(R, t, { encuadre: 'manantial', camara: 'cerca' });
  const sube = su(tramo(t, ‹1.75›, ‹2.50›)), mete = su(tramo(t, 0, ‹0.70›)) - sube, cy = 158 + bi(mete * 9) - bi(sube * 6), cx = 119 - bi(sube * 7);
  if (mete > 0.3) { const agua = []; for (let y = 161; y < 174; y++) for (let x = 105; x < 135; x++) { const q = R.pget(x, y), rr = q & 255, gg = (q >> 8) & 255, bb = (q >> 16) & 255; if (bb > rr + 24 && bb > gg + 6) agua.push([x, y]); }
    cantaro(cx, cy, 0.5); for (const [x, y] of agua) if ((x + y) % 2 || y > 163) { const q = R.pget(x, y); R.pset(x, y, mz(q, hex(Math.sin(y * 1.3 + x * 0.3 + t * 5) > 0.2 ? '#8ad0ec' : '#3a86b4'), 0.72)); } for (let k = 0; k < 12; k++) { const f = (t * 1.6 + k / 12) % 1; R.pset(bi(cx + (k % 2 ? 1 : -1) * (6 + f * 9)), bi(161 + (k % 3) - f * 2), hex('#e8faff')); } }
  T.AT.atom(R, 64, 172, t, { dir: 1, s: 1.3, pose: t < ‹2.30› ? 'senala' : 'brazos', cara: t < ‹2.30› ? 'normal' : 'sonrisa', habla: voz(t) });
  R.actor(EL.teotihuacanaIN, 88, 174, t, { dir: 1, sostiene: [cx - 8, cy - 6], sonrisa: sube > 0.3 });
  if (mete <= 0.3) { cantaro(cx, cy, 0); if (sube > 0) for (let k = 0; k < 14; k++) { const f = (t * 1.8 + k / 14) % 1; R.pset(cx - 6 + (k * 5) % 13, bi(cy + 1 + f * f * 12), hex(k % 3 ? '#8ad8f4' : '#ffffff')); } }
  T.grutaDelante(R, t, { encuadre: 'manantial', camara: 'cerca' });
};

// 2 · EL TALLER: la piedra roja
const piedra = (x, y, s, t, brilla = 0) => {
  if (brilla > 0) { for (let k = 0; k < 8; k++) { const g = k * 0.785 + t * 0.5, r0 = 9 * s, r1 = r0 + (3 + Math.sin(t * 6 + k) * 1.5) * brilla * s; R.linea(x + Math.cos(g) * r0, y + Math.sin(g) * r0, x + Math.cos(g) * r1, y + Math.sin(g) * r1, hex(k % 2 ? '#ff9a6a' : '#ffd0a0')); } }
  R.poligono([[-6, 1], [-4, -4], [1, -6], [5, -3], [6, 2], [2, 5], [-4, 4]].map(([i, j]) => [x + i * s, y + j * s]), K);
  R.poligono([[-5, 1], [-3, -3], [1, -5], [4, -2], [5, 2], [2, 4], [-3, 3]].map(([i, j]) => [x + i * s, y + j * s]), hex('#c42018')); R.poligono([[-4, 0], [-3, -3], [1, -5], [2, -1]].map(([i, j]) => [x + i * s, y + j * s]), hex('#f05038')); R.poligono([[2, -1], [4, -2], [5, 2], [2, 4]].map(([i, j]) => [x + i * s, y + j * s]), hex('#8a1014')); R.linea(x - 3 * s, y - 2 * s, x, y - 4 * s, hex('#ffb090'));
};
const p2 = (t) => {
  const cal = lerp(0.35, 1, su(tramo(t, ‹5.40›, ‹6.80›))), o = { encuadre: 'taller', calor: cal }; T.gruta(R, t, o);
  const echa = tramo(t, ‹4.80›, ‹5.35›), abre = su(tramo(t, ‹4.20›, ‹4.70›)) - su(tramo(t, ‹5.45›, ‹5.75›)), sopla = t > ‹5.75› && t < ‹6.80›, ens = su(tramo(t, ‹6.90›, ‹7.40›));
  // la tapa del cuenco se levanta con su asa, la piedra cae dentro, saltan las chispas y se vuelve a cerrar
  const tapa = []; if (abre > 0) {
    for (let y = 102; y <= 110; y++) for (let x = 91; x <= 119; x++) { const j = y - 102, m = x - 105, den = y === 102 || y === 103 ? Math.abs(m) < 3 : y < 106 ? Math.abs(m) < 10 : Math.abs(m) < 14; if (den) tapa.push([x, y, R.pget(x, y)]); void j; }
    for (const [x, y] of tapa) R.pset(x, y, R.pget(x, y - 10)); for (let x = 92; x <= 118; x++) for (let y = 107; y <= 110; y++) if (Math.hypot((x - 105) / 13.5, (y - 109) / 2.6) < 1) R.pset(x, y, y === 107 ? K : tono(rampa('#5a1014', '#a82018', '#e04028', '#ff9a5a'), 1.4 + Math.sin(x * 1.7) + Math.sin(t * 9 + x) * 0.4, x, y));
  }
  if (echa > 0 && echa < 1) piedra(lerp(126, 104, echa), lerp(138, 108, echa) - Math.sin(echa * Math.PI) * 13, 0.9, t);
  for (let x = 92; echa > 0 && x <= 118; x++) if (Math.abs(x - 105) < 13) { R.pset(x, 111, hex(x < 98 ? '#c8c0c4' : '#a49ca4')); }
  for (const [x, y, q] of tapa) R.pset(x, bi(y - abre * (9 + (119 - x) * 0.32)), q);
  if (sopla || (t > ‹5.30› && t < ‹5.80›)) for (let k = 0; k < 18; k++) { const f = (t * 1.3 + k / 18) % 1; R.pset(bi(104 + Math.sin(k * 7 + f * 5) * (6 + f * 14)), bi(140 - f * 46), hex(k % 3 ? '#ffb04a' : '#ffe8a0')); }
  luz(170, 132, 60, 44, hex('#ff7a3a'), 0.1 + ens * 0.2);
  const ax = 142, m = R.actor(EL.artesanaIN, ax, 164, t, { dir: ens > 0 ? 1 : -1, sostiene: ens > 0 ? [ax + 24, 140] : echa < 1 ? [ax - 9, lerp(150, 141, abre)] : [ax - 9, 146 + (sopla ? bi(Math.sin(t * 16) * 3) : 0)], sonrisa: ens > 0, habla: ens > 0.9 && Math.sin(t * 8) > 0.2 });
  if (echa <= 0) piedra(m.mano[0] - 4, m.mano[1] - 3, 0.9, t);
  // el abanico de paja con el que aviva las brasas
  if (sopla) { const q = Math.sin(t * 16) * 0.5, [x, y] = m.mano; for (let g = -0.75; g <= 0.75; g += 0.09) R.linea(x, y, x - Math.cos(g + q) * 13, y + Math.sin(g + q) * 13, hex(bi(g * 11) % 2 ? '#e0c078' : '#a88440')); R.disco(x, y, 1, K); }
  if (ens > 0) piedra(m.mano[0] + 7, m.mano[1] - 5 - ens * 3, 1.5, t, ens);
  // Atom, que mira de cerca: se acerca cuando ella le enseña la piedra
  const ax2 = lerp(226, 203, su(tramo(t, ‹6.60›, ‹7.50›))), an = t > ‹6.60› && t < ‹7.50›; T.AT.atom(R, ax2, 165, t, { dir: -1, s: 1.4, pose: an ? 'camina' : ens > 0.9 ? 'brazos' : t < ‹5.40› ? 'senala' : 'sostiene', cara: ens > 0.9 ? 'sorpresa' : 'normal', habla: voz(t) });
  T.grutaDelante(R, t, o);
};

// 3 · LA TAPA: las gotas y el espejo
const p3 = (t) => {
  const g = t < ‹11.60› ? lerp(0.02, 0.45, su(tramo(t, ‹9.90›, ‹11.60›))) : lerp(0.45, 1, su(tramo(t, ‹11.60›, ‹13.30›))), G = T.gruta(R, t, { encuadre: 'taller', camara: 'cerca', gotas: g, espejo: su(tramo(t, ‹13.70›, ‹14.70›)), calor: 0.8 });
  const ve = t > ‹14.40›, sal = ve && t > ‹15.50› ? 'saluda' : ve ? 'brazos' : t > ‹12.40› ? 'sostiene' : 'senala';
  luz(300, 160, 30, 26, hex('#dfe8f0'), 0.28 * su(tramo(t, ‹12.80›, ‹14.00›)));
  T.AT.atom(R, 299, 172 - (t > ‹14.45› && t < ‹14.85› ? bi(Math.sin((t - ‹14.45›) / 0.4 * Math.PI) * 6) : 0), t, { dir: -1, s: 1.4, pose: sal, cara: ve ? (t > ‹15.50› ? (t > ‹16.00› ? 'guino' : 'sonrisa') : 'sorpresa') : 'normal', habla: ve ? 0 : voz(t) });
  // el destello que recorre la gota al decir «mirror»
  const q = tramo(t, ‹15.70›, ‹16.30›); if (q > 0 && q < 1 && G.gota) { const [x, y] = G.gota; chispa(x - 20 + q * 40, y - 12, bi(Math.sin(q * Math.PI) * 6)); }
};

// 4 · LA GRUTA A OSCURAS: el agua se seca y la plata espera
const p4 = (t) => {
  const lu = su(tramo(t, ‹22.35›, ‹23.25›)), o = { encuadre: 'rio', oscuro: 1, luz: lu }; T.gruta(R, t, o);
  // la penumbra azul que deja ver la roca, y la claridad que devuelve el agua del charco
  if (lu < 1) for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, q = R.buf[i], m = Math.max(q & 255, (q >> 8) & 255, (q >> 16) & 255), g = (1 - lu) * (0.34 - Math.hypot((x - 160) / 330, (y - 120) / 210) * 0.24); if (g > 0) R.buf[i] = mz(q, m > 60 ? hex('#a4b8e4') : hex('#4a5690'), g * (m > 34 ? 1.35 : 0.8)); }
  // el charco de agua, en la orilla izquierda, que mengua y se va en vaho; queda el barro cuarteado
  const s = 1 - su(tramo(t, ‹17.10›, ‹19.00›)), cx = 74, cy = 133;
  for (let y = -7; y <= 7; y++) for (let x = -30; x <= 30; x++) {
    const e = 0.94 + Math.sin(Math.atan2(y * 4, x) * 5) * 0.05, dd = Math.hypot(x / 30, y / 7) / e; if (dd > 1) continue; const X = cx + x, Y = cy + y, gr = Math.abs(Math.sin(x * 0.42 + Math.sin(y * 1.1) * 1.4)) < 0.16 || Math.abs(Math.sin(y * 0.9 + x * 0.16)) < 0.13;
    let q = dd > 0.92 ? hex('#1e1a2c') : gr ? hex('#221c2c') : tono(rampa('#4a3e4a', '#5c4c52', '#6e5a5a'), 1.4 - y * 0.12, x, y);
    if (dd < s) { const on = Math.sin(dd * 16 - t * 3.4); q = dd > s - 0.1 ? hex('#8adcf4') : on > 0.75 ? hex('#6ac4ea') : tono(rampa('#164a78', '#1e64a0', '#2a82c0'), 1.6 - y * 0.13, x, y); }
    R.pset(X, Y, mz(q, hex('#9ab0d0'), lu * 0.12));
  }
  if (s > 0.02 && t > ‹17.10›) for (let k = 0; k < 34; k++) { const f = (t * 0.5 + k / 34) % 1, X = cx + (h(k, 3) - 0.5) * 50 * s + Math.sin(f * 6 + k) * 4, Y = cy - 3 - f * 44; if (dit(bi(X), bi(Y)) < 1.1 - f) { R.pset(bi(X), bi(Y), hex('#9ad0ec')); R.pset(bi(X) + 1, bi(Y), hex('#6a9cc4')); } }
  // la gota que cae del techo cada cierto tiempo y abre un anillo en la plata: los siglos que pasan
  for (const [x, y, t0] of [[238, 158, ‹18.30›], [128, 166, ‹19.45›], [206, 150, ‹20.30›], [96, 160, ‹21.05›], [250, 168, ‹21.70›]]) { const f = tramo(t, t0 - 0.45, t0), r = tramo(t, t0, t0 + 1.3); if (f > 0 && f < 1) { const Y = lerp(30, y, f * f); R.linea(x, Y - 9, x, Y, hex('#e8f0fa')); R.disco(x, Y, 2, hex('#ffffff')); }
    if (r > 0 && r < 1) for (let q = 0; q < 2; q++) { const rr = r * 46 - q * 10; if (rr > 1) for (let i = 0; i < 90; i++) { const g = i / 90 * 6.283, X = bi(x + Math.cos(g) * rr), Y = bi(y + Math.sin(g) * rr * 0.26); if (Y > 142 && Y < 180 && X >= 0 && X < 320 && dit(X, Y) < 1.15 - r) R.pset(X, Y, hex(q ? '#7a90b4' : '#dce8f6')); } } }
  // el brillo que recorre el filo de la plata, esperando la luz
  for (const [t0, dur] of [[‹17.60›, 2.2], [‹19.90›, 1.9], [‹21.20›, 1.4]]) { const f = tramo(t, t0, t0 + dur); if (f > 0 && f < 1) for (let i = 0; i < 34; i++) { const x = bi(f * 380 - i - 10), a = 1 - i / 34; if (x < 0 || x > 319) continue; for (const [y0, k] of [[142, 1], [152, 0.7], [167, 0.8]]) { const y = bi(y0 + Math.sin(x * 0.03 + k * 4) * (y0 > 145 ? 4 : 0)); if (dit(x, y) < a) { R.pset(x, y, mz(R.pget(x, y), hex('#f0f6ff'), 0.85 * k)); if (i < 12) R.pset(x, y + 1, mz(R.pget(x, y + 1), hex('#a8bcd8'), 0.7 * k)); } } if (i === 0) chispa(x, 142, 3); } }
  // la luz que entra por la boca del fondo: el farol de Atom
  const v = tramo(t, ‹21.75›, ‹23.60›); if (v > 0) { const x = 168 - Math.sin(v * 3) * 10, y = lerp(84, 101, su(v)); luz(x, y, 14 + 44 * v, 10 + 32 * v, hex('#ffd890'), 0.65); if (v < 0.35) chispa(x, y, 1 + bi(v * 10), hex('#fff4c8')); else T.AT.luciernaga(R, x, y + Math.sin(t * 4), t, { cara: 'sorpresa', brillo: 1, dir: 1 }); }
  T.grutaDelante(R, t, o);
};

// 5 · LA LUPA SOBRE LA GOTA (fondo local entero)
// un átomo del mercurio visto de cerca: bola de plata con los brazos cerrados sobre sus dos electrones (sin cara)
const atomoHg = (x, y, r, t, k, o = {}) => {
  const ap = o.aprieta ?? 0, dirx = o.gira ?? 0; x = bi(x); y = bi(y); o = { ...o }; const P = o.pal ?? rampa('#3a4660', '#56657e', '#76879e', '#98a9bc', '#bccad8', '#dfe8f0');
  R.disco(x, y, r + 1, K); R.disco(x, y, r, (X, Y) => { const a = (X - x) / r, b2 = (Y - y) / r, dd = Math.hypot(a, b2), l = 2.6 - a * 1.7 - b2 * 2.2 - Math.max(0, dd - 0.72) * 3 + (dd > 0.86 && a + b2 > 0.7 ? 2.6 : 0) + Math.sin((a * 0.6 + b2) * 9 + t * 1.4 + k) * 0.28; return tono(P, l, X, Y); });
  R.disco(x - r * 0.42, y - r * 0.5, Math.max(1, r * 0.17), hex('#ffffff')); if (r > 9) R.linea(x - r * 0.66, y - r * 0.2, x - r * 0.62, y - r * 0.02, hex('#f4f8fc'));
  // los electrones, apretados contra la tripa, y los dos brazos que los rodean
const ex = x + dirx * r * 0.2, ey = y + r * 0.1, re = r * 0.19, rg = r * (0.56 - ap * 0.05), sep = r * (0.25 - ap * 0.03), S = o.suelta ?? [0, 0], g0 = t * (1.6 + ap) + k * 1.7, gb = Math.max(1, r * 0.105);
  if (r > 9) { R.disco(ex, ey, rg, hex('#2c3852')); luz(ex, ey, rg * 1.05, rg * 1.05, hex('#ffdf70'), 0.5 + ap * 0.35); }
  for (const s of [-1, 1]) { const libre = s === 1 && (S[0] || S[1]), X = ex + s * Math.cos(g0) * sep + (libre ? S[0] : 0), Y = ey + s * Math.sin(g0) * sep + (libre ? S[1] : 0); if (libre) o.despues = () => { R.linea(ex, ey, X, Y, K); R.linea(ex, ey - 1, X, Y - 1, hex('#ffe88a')); el(X, Y); }; else el(X, Y); }
  function el(X, Y) { R.disco(X, Y, re + 1, hex('#8a5a10')); R.disco(X, Y, re, hex('#ffd23a')); R.disco(X - re * 0.3, Y - re * 0.35, Math.max(0, re * 0.4), hex('#fffbe0')); }
  // un brazo pasa por debajo y el otro por encima, hasta cerrarse en un anillo
  for (const paso of [1, 0]) for (const s of [-1, 1]) for (let m = 0; m <= 30; m++) { const q = m / 30, A = (s < 0 ? Math.PI : 0) - q * 3.5, rr = lerp(r * 0.97, rg, su(q * 2.6)), X = ex + Math.cos(A) * rr, Y = ey + Math.sin(A) * rr; R.disco(X, Y, (m > 27 ? gb * 1.5 : gb) + paso, paso ? K : m > 27 ? hex('#ffffff') : Math.sin(A) < 0 ? hex('#eaf0f6') : hex('#bccad8')); }
  o.despues?.();
};
const madera = (x0, y0, x1, y1, P, s) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const tb = Math.floor(y / 26), yy = y % 26, v = 2.3 + (h((x + tb * 40) >> 4, y, s) - 0.5) * 1.1 + Math.sin(x * 0.045 + Math.sin(y * 0.33 + tb) * 2.2 + tb * 2) * 0.6 + (yy === 0 ? -2 : yy === 1 ? 0.9 : 0) + (h(x, y, s + 1) - 0.5) * 0.4; R.pset(x, y, tono(P, v, x, y)); } };
const LUPA = { r: 41 };
const p5 = (t) => {
  R.copiar(fijo('lupa', () => {
    madera(0, 0, 319, 179, rampa('#2e1a14', '#44281c', '#5a3626', '#704632', '#865840', '#9c6c4e'), 11);
    // el cartapacio de cuero verde con su filete de oro y sus grietas
    const V = rampa('#12302c', '#1a413a', '#235248', '#2f6658', '#3f7a68'); R.rect(24, 28, 262, 178, hex('#1c1014')); R.rect(20, 24, 258, 175, K);
    for (let y = 25; y <= 174; y++) for (let x = 21; x <= 257; x++) { const q = Math.min(x - 21, 257 - x, y - 25, 174 - y); R.pset(x, y, q < 5 ? tono(rampa('#4a2418', '#6e3a24', '#8e5030'), 1.5 + (h(x >> 1, y >> 1, 21) - 0.5) * 1.4, x, y) : q === 7 || q === 9 ? hex((x + y) % 7 < 5 ? '#c89a40' : '#7a5a24') : tono(V, 2.1 + (h(x >> 1, y >> 1, 22) - 0.5) * 1.3 - Math.hypot(x - 170, y - 70) / 120 + (Math.abs(Math.sin(x * 0.11 + Math.sin(y * 0.09) * 3)) < 0.03 ? -0.9 : 0), x, y)); }
    for (const [x, y, sx, sy] of [[21, 25, 1, 1], [257, 25, -1, 1], [21, 174, 1, -1], [257, 174, -1, -1]]) for (let i = 0; i < 17; i++) for (let j = 0; j < 17 - i; j++) R.pset(x + i * sx, y + j * sy, i + j > 14 ? K : hex(i + j < 3 ? '#f0cc70' : (i * 3 + j) % 5 ? '#c89a40' : '#a07830'));
    // el cuaderno abierto con dibujos: una gota, un átomo, el hilo de la maqueta
    const cu = [[34, 108], [104, 100], [112, 158], [42, 167]]; R.poligono(cu.map(([x, y]) => [x + 4, y + 5]), hex('#0c1c1a')); R.poligono(cu.map(([x, y]) => [x, y]), K); R.poligono([[36, 109], [103, 102], [110, 157], [43, 165]], hex('#f0e6cc')); R.poligono([[70, 105], [103, 102], [110, 157], [77, 161]], hex('#e2d4b2')); R.linea(69, 106, 76, 161, hex('#a8946c'));
    for (let k = 0; k < 7; k++) R.linea(42 + k, 115 + k * 6, 64 + k, 113 + k * 6, hex(k === 0 || k > 4 ? '#b8a888' : '#dccfae')); const TI = hex('#4a5a8a');
    for (let i = 0; i < 40; i++) { const g = i / 40 * 6.283; R.pset(bi(56 + Math.cos(g) * 9), bi(133 + Math.sin(g) * 6), TI); R.pset(bi(90 + Math.cos(g) * 12), bi(126 + Math.sin(g) * 4), TI); R.pset(bi(90 + Math.cos(g) * 4 - Math.sin(g) * 6), bi(126 + Math.cos(g) * 9 + Math.sin(g) * 3), TI); } R.disco(90, 126, 2, hex('#e8a020')); R.linea(51, 130, 54, 129, TI); for (let i = 0; i < 5; i++) { R.disco(84 + i * 5, 147 - (i % 2) * 2, 1, TI); }
    { const x = 62, y = 60; R.poligono([[x - 15, y - 4], [x + 19, y - 4], [x + 13, y + 9], [x - 9, y + 9]], hex('#12302c')); R.poligono([[x - 6, y - 5], [x + 1, y - 19], [x + 8, y - 5]], K); R.poligono([[x - 4, y - 6], [x + 1, y - 17], [x + 1, y - 6]], hex('#fbf6e8')); R.poligono([[x + 1, y - 6], [x + 1, y - 17], [x + 6, y - 6]], hex('#d8cdb4')); R.poligono([[x - 18, y - 8], [x + 19, y - 8], [x + 11, y + 6], [x - 10, y + 6]], K); R.poligono([[x - 16, y - 7], [x, y - 4], [x + 17, y - 7], [x + 10, y + 5], [x - 9, y + 5]], hex('#fbf6e8')); R.poligono([[x, y - 4], [x + 17, y - 7], [x + 10, y + 5], [x + 2, y + 5]], hex('#d8cdb4')); }   // la barquita de papel del viaje
    for (const q of [0, 1]) { R.linea(128, 162 - q * 2, 180, 152 + q * 7 - 3, hex('#0e2420')); R.linea(126, 159 - q * 2, 178, 149 + q * 7 - 3, K); R.linea(126, 160 - q * 2, 178, 150 + q * 7 - 3, hex('#c8d4de')); R.linea(126, 161 - q * 2, 178, 151 + q * 7 - 3, hex('#6a7688')); } R.disco(125, 159, 3, K); R.disco(125, 159, 2, hex('#9aa8b8'));   // las pinzas
    // lápiz, sello, piedra de cinabrio de muestra y un reloj de bolsillo sobre la madera
    for (let i = 0; i < 44; i++) for (let j = -2; j <= 2; j++) R.pset(48 + i, 90 - bi(i * 0.32) + j, Math.abs(j) === 2 ? K : i < 5 ? hex('#e8c8a0') : i > 38 ? hex('#e07a80') : j < 0 ? hex('#f0c040') : hex('#c08a20')); R.disco(47, 90, 1, K);
    piedra(280, 62, 1.7, 0); R.disco(296, 72, 3, K); R.disco(296, 72, 2, hex('#a81a18')); R.disco(272, 78, 2, hex('#7a1014'));
    R.disco(298, 109, 13, hex('#1c1014')); R.disco(296, 106, 12, K); R.disco(296, 106, 11, (x, y, q) => (q > 0.82 ? tono(rampa('#8a5a1c', '#c8902e', '#f0c860', '#fff0b0'), 2.4 - (x - 296 + y - 106) * 0.12, x, y) : tono(rampa('#cfc4a8', '#ece2c8', '#fbf4e0'), 1.8 - (y - 106) * 0.07, x, y))); for (let k = 0; k < 12; k++) { const g = k * 0.5236; R.pset(bi(296 + Math.cos(g) * 7), bi(106 + Math.sin(g) * 7), K); } R.rect(294, 91, 298, 94, K); R.rect(295, 91, 297, 93, hex('#f0c860')); for (let i = 0; i < 26; i++) R.pset(bi(298 + i * 0.8), bi(91 - Math.sin(i * 0.3) * 4 - i * 0.3), hex(i % 2 ? '#f0c860' : '#8a5a1c'));
    // el platillo de porcelana
    R.disco(141, 88, 36, hex('#0e2420')); R.disco(138, 84, 36, K); R.disco(138, 84, 35, (x, y, q) => (q > 0.9 ? hex('#4a6ab0') : q > 0.84 ? hex('#f4f4ee') : q > 0.78 ? (Math.floor((Math.atan2(y - 84, x - 138) + 3.2) * 9) % 2 ? hex('#6a8ad0') : hex('#e8ecee')) : tono(rampa('#b8c0ca', '#d2d8dc', '#e8ebe8', '#f8f6ee'), 2.2 - (x - 138 + (y - 84) * 1.3) * -0.03, x, y)));
    luz(150, 70, 190, 130, hex('#ffd890'), 0.2); for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const q = cl((Math.hypot((x - 150) / 190, (y - 80) / 125) - 0.72) * 1.1); if (q > 0) R.pset(x, y, mz(R.pget(x, y), hex('#120a14'), Math.floor(q * 5 + dit(x, y)) / 6)); }
  }));
  // las manecillas y la gota grande con sus hijas, que ruedan por el platillo
  R.linea(296, 106, 296 + Math.cos(t * 1.05) * 6, 106 + Math.sin(t * 1.05) * 6, hex('#c83020')); R.linea(296, 106, 299, 102, K);
  const dr = 15, gx = 138 + Math.sin(t * 1.1) * 2.4, gy = 85 + Math.sin(t * 1.7) * 1.2; for (let j = 0; j < 7; j++) for (let i = -17; i <= 17; i++) if (Math.hypot(i / 17, (j - 1) / 6) < 1) R.pset(bi(gx + i + 2), bi(gy + 11 + j), mz(R.pget(bi(gx + i + 2), bi(gy + 11 + j)), hex('#4a5670'), 0.6));
  for (const [k, w] of [[0, 1.1], [1, -0.8], [2, 0.7]]) { const g = k * 2.1 + Math.sin(t * w) * 0.9; gota(138 + Math.cos(g) * 25, 84 + Math.sin(g) * 19, 3 + k * 0.6, t); }
  plata(gx, gy, dr, t);
  // la lupa: Atom la empuja por el mango hasta ponerla sobre la gota
  const u = su(tramo(t, ‹26.75›, ‹27.75›)), lx = lerp(212, 141, u), ly = lerp(78, 82, u), ab = su(tramo(t, ‹27.45›, ‹28.05›)), r = LUPA.r, hx = lx + 63, hy = ly + 58;
  for (let i = 0; i < 40; i++) { const g = i / 39, X = lerp(lx + 30, hx, g) + 5, Y = lerp(ly + 30, hy, g) + 7; R.disco(X, Y, 4, hex('#0e2420')); }
  for (let i = 0; i < 30; i++) { const g = i / 29, X = lerp(lx + 30, hx, g), Y = lerp(ly + 30, hy, g); R.disco(X, Y, 5, K); } for (let i = 0; i < 30; i++) { const g = i / 29, X = lerp(lx + 30, hx, g), Y = lerp(ly + 30, hy, g); R.disco(X, Y, 4, g < 0.25 ? hex('#d8a840') : hex('#5a2e1e')); R.disco(X - 1, Y - 1, 1, g < 0.25 ? hex('#fff0b0') : hex('#a8623c')); }
  for (let j = -r - 4; j <= r + 4; j++) for (let i = -r - 4; i <= r + 4; i++) { const q = Math.hypot(i, j); if (q > r + 4 || q <= r) continue; const v = (i + j) / (r * 1.4); R.pset(bi(lx + i), bi(ly + j), q > r + 3 || q < r + 0.8 ? K : tono(rampa('#7a4e18', '#b8822a', '#e8b84a', '#fff0b0'), 1.7 - v * 2, i, j)); }
  // lo que se ve por el cristal: primero la plata de cerca; luego, los átomos que resbalan
  const copia = R.buf.slice(); const px = []; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const q = Math.hypot(i, j); if (q > r) continue; const f = 0.5 + (q / r) ** 3 * 0.22, sx = cl(bi(lx + i * f), 0, 319), sy = cl(bi(ly + j * f), 0, 179); px.push([bi(lx + i), bi(ly + j), copia[sy * 320 + sx], q]); }
  for (const [X, Y, q] of px) R.pset(X, Y, q);
  if (ab > 0) {
    const g = aparte(() => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (Math.hypot(i, j) <= r) R.pset(bi(lx + i), bi(ly + j), tono(rampa('#141c30', '#202c44', '#304058', '#465872'), 1.6 + Math.sin(i * 0.12 + Math.sin(j * 0.15 + t) * 1.5) * 0.9, i, j));
      for (let f = -1; f <= 1; f++) for (let k = -3; k <= 3; k++) { const X = ((k * 27 + (f ? 13 : 0) + t * (f === 0 ? -15 : 11 + f * 3)) % 189 + 189) % 189 - 94; if (Math.hypot(X, f * 26) < r + 13) atomoHg(lx + X, ly + f * 25 + Math.sin(t * 2 + k * 2 + f) * 2, 12, t, k + f * 7); } });
    for (const [X, Y, , q] of px) if (q / r < ab * 1.02 + (dit(X, Y) - 0.5) * 0.12 * (1 - ab)) { const v = g[Y * 320 + X]; if (v !== NADA) R.pset(X, Y, v); }
  }
  for (const [X, Y, , q] of px) { const i = X - lx, j = Y - ly; if (q > r - 3) R.pset(X, Y, mz(R.pget(X, Y), K, 0.35)); else if (Math.abs(Math.hypot(i + 4, j + 4) - (r - 9)) < 1.6 && i + j < -r * 0.75) R.pset(X, Y, mz(R.pget(X, Y), hex('#ffffff'), 0.7)); }
  // Atom
  const an = t > ‹26.75› && t < ‹27.75›, mi = t > ‹25.75› && t < ‹26.75›, ax = hx + 15; for (let i = -12; i <= 12; i++) for (let j = 0; j < 2; j++) R.pset(cl(bi(ax) + i, 0, 319), hy + 23 + j, mz(R.pget(cl(bi(ax) + i, 0, 319), hy + 23 + j), K, 0.45));
  if (mi) { const f = su(tramo(t, ‹25.75›, ‹26.10›)); luz(ax, hy + 5, 30 * f, 28 * f, hex('#fff0a8'), 0.55); T.AT.anillo?.(R, bi(ax), bi(hy + 5), 21, 21, t, f); }
  T.AT.atom(R, ax, hy + 23, t, { dir: -1, s: 1.8, pose: an ? 'camina' : mi ? 'piensa' : t < ‹24.90› ? 'saluda' : 'senala', cara: mi || t > ‹28.00› ? 'sonrisa' : 'normal', habla: voz(t) });
};
// la gota de plata de cerca, con la ventana y la madera reflejadas
const plata = (x, y, r, t) => { R.disco(x, y, r + 1, K); R.disco(x, y, r, (X, Y, q) => { const a = (X - x) / r, b2 = (Y - y) / r, v = b2 + Math.sin(a * 3 + t * 1.3) * 0.08; return q > 0.9 ? (a + b2 > 0.5 ? hex('#dfe8f0') : hex('#56657e')) : v > 0.3 ? tono(rampa('#4a566e', '#6a7890', '#8c9bb0'), 1 + a, X, Y) : v > 0.16 ? hex('#2e3850') : v > 0.06 ? hex('#ffffff') : tono(rampa('#98a9bc', '#b8c6d4', '#dbe5ee', '#f6fafc'), 1.8 - a * 1.2 - b2 * 1.4, X, Y); }); R.rect(bi(x - r * 0.5), bi(y - r * 0.62), bi(x - r * 0.18), bi(y - r * 0.3), hex('#ffffff')); };
const gota = (x, y, r, t) => { R.disco(x, y, r + 1, K); R.disco(x, y, r, (X, Y) => { const v = (X - x) * -0.5 + (Y - y) * -0.8; return v > r * 0.45 ? hex('#ffffff') : v > -r * 0.2 ? hex('#c8d4de') : hex('#8a98aa'); }); };

// 6 · LA PIZARRA DE CERCA (fondo local entero): el hierro
const TIZ = { b: hex('#eef2e8'), am: hex('#ffe070'), az: hex('#8cccf4'), ro: hex('#f49a88'), ve: hex('#a8e08a') };
const tz = (x, y, col, f = 1) => { x = bi(x); y = bi(y); if (h(x, y, 33) < 0.14) return; R.pset(x, y, mz(R.pget(x, y), col, (0.72 + h(x, y, 34) * 0.28) * f)); };
const tzL = (x0, y0, x1, y1, col, u = 1, w = 2, f = 1) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)) + 1; for (let k = 0; k <= n * u; k++) for (let a = 0; a < w; a++) for (let q = 0; q < w; q++) tz(lerp(x0, x1, k / n) + a, lerp(y0, y1, k / n) + q, col, f); };
const tzA = (cx, cy, r, u, col, w = 2, f = 1, a0 = -1.6) => { const n = Math.ceil(r * 7), v = new Set(); for (let k = 0; k <= n * u; k++) { const g = a0 + k / n * 6.283; for (let q = 0; q < w; q += 0.7) { const X = bi(cx + Math.cos(g) * (r - q)), Y = bi(cy + Math.sin(g) * (r - q)), i = X * 1000 + Y; if (!v.has(i)) { v.add(i); tz(X, Y, col, f); } } } };
const p6 = (t) => {
  R.copiar(fijo('pizarra', () => {
    const V = rampa('#16302a', '#1c3a32', '#23463b', '#2b5246', '#356052');
    for (let y = 0; y < 150; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tono(V, 1.75 + (h(x >> 2, y >> 1, 41) - 0.5) * 0.7 + Math.sin((x * 0.6 + y) * 0.05) * 0.35 + (h(x, y, 42) > 0.93 ? 0.8 : 0) - Math.hypot((x - 176) / 230, (y - 74) / 150), x, y));
    // las pasadas del borrador, con su polvo de tiza, y los dibujos medio borrados de otras veces
    for (const [x0, y0, x1, y1, w] of [[14, 60, 96, 24, 11], [96, 142, 210, 132, 8], [196, 20, 262, 14, 9], [242, 134, 310, 96, 13], [20, 128, 70, 100, 9]]) for (let k = 0; k < 420; k++) { const f = h(k, x0), a = (h(k, y0) - 0.5) * 2, X = lerp(x0, x1, f) + (h(k, 5) - 0.5) * 8, Y = lerp(y0, y1, f) + a * w; if (bi(a * 6) % 2 === 0) for (let i = 0; i < 5; i++) R.pset(bi(X + i), bi(Y - i * (y0 - y1) / (x1 - x0 + 0.1)), mz(R.pget(cl(bi(X + i), 0, 319), cl(bi(Y), 0, 149)), TIZ.b, 0.13)); }
    for (let k = 0; k < 70; k++) { const g = k * 0.22, r = 2 + k * 0.2; tz(42 + Math.cos(g) * r, 54 + Math.sin(g) * r, TIZ.ro, 0.55); }   // la espiral de Malta
{ const W = [[16, 116], [22, 116], [22, 108], [28, 108], [28, 100], [34, 100], [34, 92], [52, 92], [52, 100], [58, 100], [58, 108], [64, 108], [64, 116], [70, 116]]; for (let k = 1; k < W.length; k++) tzL(...W[k - 1], ...W[k], TIZ.am, 1, 1, 0.72); tzL(40, 92, 38, 116, TIZ.am, 1, 1, 0.5); tzL(46, 92, 48, 116, TIZ.am, 1, 1, 0.5); tzL(14, 118, 72, 118, TIZ.b, 1, 1, 0.5); }   // la pirámide
    for (let k = 0; k < 9; k++) tz(24 + k * 5, 24 + (k * 7) % 5, TIZ.b, 0.8);
    tzA(286, 116, 10, 1, TIZ.b, 1, 0.55, -1.2); tzL(280, 108, 286, 98, TIZ.b, 1, 1, 0.55); tzL(292, 108, 286, 98, TIZ.b, 1, 1, 0.55); tzL(281, 117, 283, 121, TIZ.b, 1, 1, 0.5);   // la gota que viene después
    // el marco de roble, la repisa con su canto y la pared de debajo
    const Q = rampa('#4a2a18', '#6a4024', '#8a5832', '#a87244', '#c48e5c', '#dcae7c'); for (let x = 0; x < 320; x++) { for (let y = 144; y < 153; y++) R.pset(x, y, y === 144 || y === 152 ? K : tono(Q, 3.4 - (y - 145) * 0.35 + (h(x >> 3, y, 43) - 0.5) * 1.1, x, y)); for (let y = 153; y < 170; y++) R.pset(x, y, y === 169 ? K : y < 165 ? tono(Q, 4.3 - (y - 153) * 0.1 + (h(x >> 4, y, 44) - 0.5) * 1.2 + (Math.sin(x * 0.07 + Math.sin(y) * 1.5) > 0.93 ? -1 : 0), x, y) : y === 165 ? hex('#f4d0a0') : tono(Q, 1.8 - (y - 166) * 0.3, x, y)); for (let y = 170; y < 180; y++) R.pset(x, y, tono(rampa('#2a1c22', '#3a262a', '#4c3234', '#5e4040'), 1.4 + (x % 24 < 2 ? -1 : x % 24 === 2 ? 0.8 : 0) - (174 - y < 0 ? 0 : 0.9) + (h(x >> 1, y, 45) - 0.5) * 0.5, x, y)); }
    for (let y = 0; y < 152; y++) for (let x = 0; x < 9; x++) R.pset(x, y, x === 8 ? K : tono(Q, 3.2 - x * 0.28 + (h(x, y >> 3, 46) - 0.5) * 1.1, x, y)); for (const y of [40, 110]) { R.disco(4, y, 2, K); R.disco(4, y, 1, hex('#f0d080')); }
    // en la repisa: tizas, borrador, esponja, bote con reglas y pinceles, y polvo
    for (let k = 0; k < 260; k++) R.pset(bi(90 + h(k, 47) * 220), bi(156 + h(k, 48) * 8), mz(R.pget(bi(90 + h(k, 47) * 220), bi(156 + h(k, 48) * 8)), TIZ.b, 0.45));
    for (const [x, y, w, q, dy] of [[104, 160, 17, '#f4f4ec', 0], [128, 162, 12, '#ffe070', 0.12], [146, 159, 15, '#8cccf4', -0.1], [168, 161, 9, '#f49a88', 0]]) for (let i = 0; i < w; i++) for (let j = -2; j <= 2; j++) R.pset(x + i, bi(y + i * dy) + j, Math.abs(j) === 2 || i === 0 || i === w - 1 ? K : j < 0 ? hex(q) : mz(hex(q), K, 0.28));
    R.rect(190, 150, 224, 163, K); for (let i = 1; i < 34; i++) for (let j = 1; j < 13; j++) R.pset(190 + i, 150 + j, j < 7 ? tono(Q, 3.6 - j * 0.3 + (h(i >> 2, j, 49) - 0.5), i, j) : tono(rampa('#8a8a94', '#b0b0b8', '#d8d8dc'), 1.6 + (h(i, j, 50) - 0.5) * 1.8, i, j));
    R.rect(272, 138, 292, 164, K); for (let i = 1; i < 20; i++) for (let j = 1; j < 26; j++) R.pset(272 + i, 138 + j, j < 3 ? hex('#e8eef4') : i < 5 && i > 2 ? hex('#a8d0f0') : tono(rampa('#22406a', '#2e5688', '#3e6ea8', '#5a8ac4'), 2.8 - i * 0.13, i, j)); for (const [x, y, q] of [[276, 120, '#e0c080'], [281, 114, '#c8503a'], [287, 122, '#f4f4ec']]) { R.linea(x, y, x + 1, 138, K); R.linea(x + 1, y, x + 2, 138, hex(q)); R.linea(x + 2, y, x + 3, 138, K); }
    R.disco(248, 158, 8, K); R.disco(248, 158, 7, (x, y) => (h(x, y, 51) > 0.8 ? hex('#b88a20') : tono(rampa('#c89a2c', '#e8bc48', '#f8dc80'), 1.8 - (y - 158) * 0.15, x, y))); R.rect(238, 159, 258, 164, K); for (let i = 239; i < 258; i++) for (let j = 159; j < 164; j++) R.pset(i, j, h(i, j, 51) > 0.8 ? hex('#a87a18') : tono(rampa('#a87a20', '#d0a038', '#e8bc48'), 1.8 - (j - 159) * 0.3, i, j));
    luz(196, 60, 170, 120, hex('#fff0c0'), 0.14);
  }));
  // la sombra de las hojas que se mece sobre la pizarra y el polvo de tiza en la luz
  for (let k = 0; k < 9; k++) { const x = 232 + k * 11 + Math.sin(t * 0.9 + k) * 4, y = 60 + ((k * 23) % 40); for (let i = 0; i < 12; i++) for (let j = -2; j <= 2; j++) { const X = bi(x + i), Y = bi(y + j + i * 0.5); if (X < 320 && X < 278 && Math.abs(j) < 2.6 - Math.abs(i - 6) * 0.38) R.pset(X, Y, mz(R.pget(X, Y), hex('#0c1c18'), 0.35)); } }
  for (let k = 0; k < 26; k++) { const x = 80 + h(k, 61) * 190 + Math.sin(t * 0.7 + k) * 6, y = (h(k, 62) * 140 + t * (4 + h(k, 63) * 6)) % 142; R.pset(bi(x), bi(y), mz(R.pget(bi(x), bi(y)), TIZ.b, 0.5)); }
  // LA REJA: doce átomos sueltos; sueltan sus electrones, que corren por todos, y eso los pega de golpe
  const pega = su(tramo(t, ‹33.45›, ‹33.95›)), pas = su(tramo(t, ‹31.25›, ‹32.20›)), gol = t > ‹35.00› ? Math.exp(-(t - ‹35.00›) * 5) : 0, gol2 = t > ‹35.45› ? Math.exp(-(t - ‹35.45›) * 5) : 0, tie = Math.max(gol, gol2);
  const r = 14, X0 = 186, Y0 = 78, dx = lerp(42, 31, pega), dy = lerp(42, 31, pega), pos = (i, j) => [X0 + (i - 1.5) * dx + (1 - pega) * Math.sin(t * 1.4 + i * 2 + j) * 1.6 + tie * Math.sin(t * 70) * 1.6, Y0 + (j - 1) * dy + (1 - pega) * Math.sin(t * 1.7 + j * 3 + i) * 1.4];
  if (pega > 0) for (let y = bi(Y0 - 52); y <= Y0 + 52; y++) for (let x = bi(X0 - 68); x <= X0 + 68; x++) if ((x + y + bi(t * 5)) % 5 === 0 && dit(x, y) < pega * 0.8) tz(x, y, TIZ.az, 0.4);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { const n = j * 4 + i, u = tramo(t, ‹29.20› + n * 0.115, ‹29.42› + n * 0.115); if (u <= 0) continue; const [x, y] = pos(i, j); for (let b2 = -r + 3; b2 <= r - 3; b2 += 1) { const w = Math.sqrt((r - 3) ** 2 - b2 * b2); for (let a = -w; a <= w; a++) if ((bi(a) - bi(b2) + 60) % 4 === 0 && u >= 1) tz(x + a, y + b2, TIZ.b, 0.34); } tzA(x, y, r, u, TIZ.b, 2.4); if (u >= 1) { tzA(x, y, 4, 1, TIZ.ro, 4, 0.95); } }
  // los nudos entre vecinos cuando ya están pegados
  if (pega > 0.7) for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { const [x, y] = pos(i, j); if (i < 3) tzL(x + dx / 2 - 3, y - 1, x + dx / 2 + 3, y - 1, TIZ.b, 1, 3); if (j < 2) tzL(x - 1, y + dy / 2 - 3, x - 1, y + dy / 2 + 3, TIZ.b, 1, 3); }
  // los electrones: dos por átomo, en su órbita; al compartirlos, corren por las calles de la reja
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) for (const s of [0, 1]) {
    const n = j * 4 + i; if (t < ‹29.45› + n * 0.115) continue; const [x, y] = pos(i, j), g = t * 3 + n * 1.3 + s * Math.PI, ox = x + Math.cos(g) * (r + 4), oy = y + Math.sin(g) * (r + 4);
    const fila = (n + s) % 4, ida = (n + s * 3) % 2 ? 1 : -1, L = dx * 4 + 16, q = ((t * 0.2 + h(n, s, 64)) % 1), vert = (n * 2 + s) % 3 === 0, L2 = dy * 3 + 14, w = 1.6 * Math.sin(q * 24 + n), qx = vert ? X0 + (n % 5 - 2) * dx + w : X0 + ida * (q - 0.5) * L, qy = vert ? Y0 + ida * (q - 0.5) * L2 : Y0 + (fila - 1.5) * dy + w;
    const ex = lerp(ox, qx, pas), ey = lerp(oy, qy, pas); for (let k = 3; k > 0; k--) { const b2 = pas > 0.9 ? (vert ? [0, -ida * k * 2.4] : [-ida * k * 2.4, 0]) : [0, 0]; tz(ex + b2[0], ey + b2[1], TIZ.am, 0.6 - k * 0.13); } R.disco(ex, ey, 3, mz(R.pget(bi(ex), bi(ey)), K, 0.5)); R.disco(ex, ey, 2, TIZ.am); R.pset(bi(ex) - 1, bi(ey) - 1, hex('#ffffff'));
  }
  // el marco que se cierra: algo duro
  const m = tramo(t, ‹34.15›, ‹34.95›); if (m > 0) { const a = 2 * dx - 0, b2 = 1.5 * dy + 3, C = [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]]; for (let k = 0; k < 4; k++) { const u = cl(m * 4 - k); if (u > 0) tzL(X0 + C[k][0] * (a + 3) + tie * Math.sin(t * 70), Y0 + C[k][1] * b2, X0 + C[k + 1][0] * (a + 3) + tie * Math.sin(t * 70), Y0 + C[k + 1][1] * b2, TIZ.b, u, 2); } }
  // Atom en la repisa: dibuja con la tiza, señala y golpea la reja con un mazo, que rebota
  const dib = t < ‹30.75›, maz = t > ‹34.55›, ax = 74, s = 1.8, A = T.AT.atom(R, ax, 163, t, { dir: 1, s, pose: dib ? 'saluda' : maz ? 'sostiene' : t > ‹33.45› && t < ‹34.40› ? 'brazos' : 'senala', cara: t > ‹33.45› && t < ‹34.40› ? 'sorpresa' : t > ‹35.55› ? 'sonrisa' : 'normal', habla: voz(t) });
  if (dib) { void A; const n = cl(Math.floor((t - ‹29.20›) / 0.115), 0, 11), [px, py] = pos(n % 4, Math.floor(n / 4)), g = -1.6 + cl((t - ‹29.20› - n * 0.115) / 0.22) * 6.283, X = px + Math.cos(g) * r, Y = py + Math.sin(g) * r; for (const [w, q] of [[2.4, K], [1.4, hex('#ffffff')]]) for (let k = 0; k < 13; k++) R.disco(X + k * 0.7, Y - k * 0.75, w, q); chispa(X - 3, Y - 4, 2, TIZ.am); for (let k = 0; k < 8; k++) { const f = (t * 3 + k / 8) % 1; R.pset(bi(px - 10 + h(k, n) * 20), bi(py + 8 + f * 16), mz(TIZ.b, hex('#23463b'), f)); } }
  if (maz) {
    const c1 = tramo(t, ‹34.60›, ‹34.88›), c2 = tramo(t, ‹35.10›, ‹35.36›), g = t < ‹35.00› ? lerp(-0.9, -1.9, c1) + (t > ‹34.88› ? (t - ‹34.88›) / (‹35.00› - ‹34.88›) * 1.75 : 0) : t < ‹35.45› ? lerp(-0.15, -1.9, c2) + (t > ‹35.36› ? (t - ‹35.36›) / (‹35.45› - ‹35.36›) * 1.75 : 0) : -0.15 - 0.9 * su(tramo(t, ‹35.45›, ‹35.80›)), [x, y] = [A.mano[0], A.mano[1] - 6], X = x + Math.cos(g) * 25, Y = y + Math.sin(g) * 25;
    for (const [w, q] of [[2, K], [1, hex('#c89058')]]) for (let k = 0; k <= 26; k++) R.disco(lerp(x - Math.cos(g) * 4, X, k / 26), lerp(y - Math.sin(g) * 4, Y, k / 26), w, q); const nx = -Math.sin(g), ny = Math.cos(g); for (const [w, q] of [[7, K], [6, hex('#a8683a')]]) for (let k = -8; k <= 8; k++) R.disco(X + nx * k * 0.8, Y + ny * k * 0.8, w * 0.72, q); for (let k = -7; k <= 7; k++) R.disco(X + nx * k * 0.8 - 1.5, Y + ny * k * 0.8 - 1.5, 1, hex('#dca070')); R.disco(x, y + 3, 3, K); R.disco(x, y + 3, 2, hex('#ffffff'));
    if (tie > 0.12) for (let k = 0; k < 9; k++) { const q = k / 9 * 6.28, l = 6 + (1 - tie) * 14; R.linea(116 + Math.cos(q) * l * 0.6, 108 + Math.sin(q) * l * 0.6, 116 + Math.cos(q) * l, 108 + Math.sin(q) * l, TIZ.am); }
  }
};

// 7 · DENTRO DE LA GOTA (fondo local entero)
const p7 = (t) => {
  R.copiar(fijo('gota', () => {
    const P = rampa('#18203a', '#222e4a', '#304060', '#425676', '#58708e', '#728ca6', '#94abc0', '#bccbd8');
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const v = 5 - Math.hypot((x - 110) / 130, (y - 20) / 90) * 1.7 + Math.sin(x * 0.03 + Math.sin(y * 0.045) * 2.4) * 0.7 + Math.sin((x * 0.5 - y) * 0.06) * 0.4; R.pset(x, y, tono(P, cl(v, 0.2, 7), x, y)); }
  }));
  // las ondas de plata que corren por el fondo, los haces de luz y los átomos lejanos, desenfocados
  for (let k = 0; k < 9; k++) for (let x = 0; x < 320; x++) { const y = bi(14 + k * 21 + Math.sin(x * 0.028 + t * 0.7 + k * 1.7) * 9 + Math.sin(x * 0.07 - t * 0.5 + k) * 3); if (y > 179 || y < 0 || (x > 262 && y < 50)) continue; const f = 0.5 + 0.5 * Math.sin(x * 0.04 + k * 2 - t); if (f > dit(x, y)) { R.pset(x, y, mz(R.pget(x, y), hex('#eef4fa'), 0.5)); if (y < 179) R.pset(x, y + 1, mz(R.pget(x, y + 1), hex('#141c34'), 0.35)); } }
  for (let k = 0; k < 4; k++) { const x0 = 40 + k * 52 + Math.sin(t * 0.4 + k) * 8; for (let y = 0; y < 150; y++) for (let i = 0; i < 12 + k * 3; i++) { const X = bi(x0 + i - y * 0.42); if (X >= 0 && X < 320 && dit(X, y) < 0.42 * (1 - y / 150)) R.pset(X, y, mz(R.pget(X, y), hex('#ffffff'), 0.4)); } }
  const LEJ = rampa('#263350', '#33446a', '#455a80', '#5a7296', '#7490ae', '#93acc4');
  for (let k = 0; k < 22; k++) { const q = h(k, 71), r = 7 + q * 5, v = (k % 2 ? 1 : -1) * (5 + q * 6), x = ((h(k, 72) * 380 + t * v) % 380 + 380) % 380 - 30, y = 12 + (k % 6) * 31 + Math.sin(t * 0.8 + k) * 4; if (x > 258 && y < 56) continue; R.disco(x, y, r, (X, Y, d2) => (d2 > 0.88 && dit(X, Y) > 0.4 ? R.pget(X, Y) : tono(LEJ, 2.8 - (X - x) / r * 1.4 - (Y - y) / r * 1.8, X, Y))); }
  // la pared de la gota: por fuera se adivina el taller, curvado
  for (let y = 0; y < 180; y++) for (const lado of [0, 1]) for (let i = 0; i < 46; i++) { const x = lado ? 319 - i : i, q = Math.hypot((x - 160) / 206, (y - 82) / 128) + Math.sin(y * 0.07 + t * 1.2 + lado * 2) * 0.006; if (q < 0.965) continue; if (lado && y < 50 && q < 1) continue; R.pset(x, y, q > 1.0 ? tono(rampa('#2e1a16', '#4a2a1e', '#6e3e26', '#96562e', '#c87a3a'), 1.8 + Math.sin(y * 0.09 + i * 0.05) * 1.3 + (h(x >> 1, y >> 1, 73) - 0.5) * 0.6, x, y) : q > 0.988 ? hex('#ffffff') : mz(R.pget(x, y), hex('#e4eef6'), 0.5)); }
  // Atom, en medio de la corriente: los átomos se apartan y resbalan a su alrededor
  const ap = su(tramo(t, ‹38.40›, ‹39.00›)), pide = su(tramo(t, ‹38.90›, ‹39.60›)), sue = su(tramo(t, ‹39.85›, ‹40.30›)) * (t < ‹40.55› ? 1 : Math.max(0, 1 - (t - ‹40.55›) / 0.12)), reb = t > ‹40.60› ? Math.exp(-(t - ‹40.60›) * 4) : 0;
  const ax = lerp(96, 142, su(tramo(t, P7, ‹38.70›))) + Math.sin(t * 1.1) * 3 - reb * 9, ay = 104 + Math.sin(t * 1.9) * 3, r = 23, L = [];
  for (const [f, y0, v, n] of [[0, 30, 13, 7], [1, 82, -17, 7], [2, 134, 15, 7], [3, 184, -12, 7]]) for (let k = 0; k < n; k++) { const W = n * 60; let x = ((k * 60 + (f % 2) * 30 + t * v) % W + W) % W - 60, y = y0 + Math.sin(x * 0.075 + f * 2) * 5 + Math.sin(t * 1.7 + k * 2 + f) * 1.6; const ddx = x - ax, ddy = (y - (ay - 16)) * 1.15, dd = Math.hypot(ddx, ddy) || 1, hu = 50; if (dd < hu) { const e = (hu - dd) * 0.95; x += ddx / dd * e; y += ddy / dd * e / 1.15; } if (x < 344 && x > -26) L.push([x, y, k + f * 7]); }
  // el vecino al que Atom le pide un electrón: fijo a su derecha, y se lo quita de la mano
  const vx = 214 - pide * 12 + reb * 10 + Math.sin(t * 1.3) * 2, vy = 92 + Math.sin(t * 1.7) * 2;
  for (const q of L) { const ddx = q[0] - vx, ddy = q[1] - vy, dd = Math.hypot(ddx, ddy) || 1; if (dd < 50) { q[0] += ddx / dd * (50 - dd); q[1] += ddy / dd * (50 - dd); } }
const FIJ = [[vx, vy, 51], [ax, ay - 16, 44], [304, 8, 70]];   // el vecino, Atom y su esquina tranquila
  for (let v = 0; v < 12; v++) { for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const p = L[i], q = L[j], ex = q[0] - p[0], ey = q[1] - p[1], dd = Math.hypot(ex, ey) || 1; if (dd < 48) { const e = (48 - dd) * 0.5; p[0] -= ex / dd * e; p[1] -= ey / dd * e; q[0] += ex / dd * e; q[1] += ey / dd * e; } } for (const q of L) for (const [fx, fy, fd] of FIJ) { const ex = q[0] - fx, ey = q[1] - fy, dd = Math.hypot(ex, ey) || 1; if (dd < fd) { q[0] += ex / dd * (fd - dd); q[1] += ey / dd * (fd - dd); } } }
  L.sort((p, q) => p[1] - q[1]); for (const [x, y, k] of L) { atomoHg(x, y, r, t, k, { aprieta: ap * (0.6 + 0.4 * Math.sin(t * 9 + k)) }); }
  const am = [ax + 26, ay - 20]; atomoHg(vx, vy, 27, t, 50, { aprieta: ap, gira: reb * 0.8, lado: -1, suelta: [lerp(0, am[0] - vx - 2, sue), -sue * 3] });
  luz(ax, ay - 16, 34, 32, hex('#ffe08a'), 0.4);
  T.AT.atom(R, ax, ay, t, { dir: 1, s: 1.8, pose: t > ‹40.60› ? 'brazos' : t > ‹38.70› ? 'senala' : t < ‹37.20› ? 'brazos' : 'saluda', cara: t > ‹40.60› ? 'sorpresa' : t > ‹39.80› ? 'sonrisa' : 'normal', habla: voz(t) });
  for (let k = 0; k < 16; k++) { const x = (h(k, 74) * 320 + t * (6 + k % 5)) % 320, y = 20 + h(k, 75) * 150; if (x > 262 && y < 50) continue; if (Math.sin(t * 3 + k * 2) > 0.4) chispa(x, y, 1 + k % 2); }
};

// 8 · LA TORRE DE GOTAS (GAG 5)
const p8 = (t) => {
  T.estudio(R, t, { camara: 'mesa', sin: ['cerebro', 'reloj', 'cesta', 'lupa'] });
  T.c_tierra(R, 212, 150, t, { escala: 1.2, pisos: 2 });
  const to = t < ‹43.35› ? 0.56 * tramo(t, ‹41.45›, ‹43.20›) : lerp(0.56, 1, tramo(t, ‹43.45›, ‹44.90›)), cae = t > ‹43.60›, no = t > ‹45.50›;
  T.c_gagIN(R, 158, 166, t, { tipo: 'tarro', escala: 1.35 });
  // la cuchara de madera con la que las va poniendo, sin tocarlas
  const n = Math.min(5, Math.floor(tramo(t, ‹41.45›, ‹43.20›) * 0.56 / 0.09 * 1)), ax = no ? lerp(44, 34, tramo(t, ‹45.50›, ‹45.80›)) : 44;
  T.c_mercurio(R, 92, 166, t, { torre: Math.max(0.03, to), escala: 3 });
  for (let i = -13; i <= 13; i++) for (let j = 0; j < 2; j++) R.pset(bi(ax) + i, 167 + j, mz(R.pget(bi(ax) + i, 167 + j), K, 0.45));
  const A = T.AT.atom(R, ax, 167, t, { dir: 1, s: 1.8, pose: no ? (t > ‹46.10› ? 'senala' : 'brazos') : cae ? 'brazos' : 'senala', cara: no ? 'normal' : cae ? 'sorpresa' : 'sonrisa', habla: voz(t) * (cae && !no ? 0 : 1) });
  if (!cae) { const [x, y] = A.mano, b2 = Math.sin(t * 9) * 3, X = 92 + (n % 3 - 1) * 9, Y = 150 - Math.floor(n / 2) * 7 + b2; for (const [w, q] of [[1.6, K], [0.8, hex('#c89058')]]) for (let k = 0; k <= 30; k++) R.disco(lerp(x - 4, X, k / 30), lerp(y + 1, Y, k / 30), w, q); R.disco(X, Y, 4, K); R.disco(X, Y, 3, hex('#a8683a')); R.disco(X - 1, Y - 1, 1, hex('#e0a878')); }
  { const f = tramo(t, ‹46.15›, ‹46.35›); if (f > 0) { const q = f < 1 ? 4 : 3; R.icono('X', bi(92 - q * 3.5), bi(142 - q * 3.5 + Math.sin(t * 5)), hex('#e8382c'), K, q); } }
  T.estudioDelante(R, t, { camara: 'mesa' });
};

// 9 · LA BANDEJA: el emperador coge un frasco y Atom dice que no
const p9 = (t) => {
  const o = { encuadre: 'palacio', camara: 'cerca' }; T.qin(R, t, o);
const coge = tramo(t, ‹49.55›, ‹49.95›), alza = su(tramo(t, ‹50.80›, ‹51.70›)), px = 145, sy = 123, mano = coge <= 0 ? undefined : [px + 25, lerp(sy - 9, sy - 22, alza)];
  luz(162, 100, 56, 40, hex('#ffe0a0'), 0.35); for (const x of [px + 7, 193]) for (let i = -10; i <= 10; i++) R.pset(x + i, sy + 1, mz(R.pget(x + i, sy + 1), K, 0.5));
  // el médico le acerca la bandeja; él coge el frasco de plata y lo alza
  const me = R.actor(EL.medicoQinIN, 188, sy + 1, t, { dir: -1, sostiene: [182, sy - 7], sonrisa: true, habla: t > ‹47.60› && t < ‹49.20› && Math.sin(t * 9) > 0 }), [mx, my] = me.mano;
  R.rect(mx - 17, my, mx + 3, my + 3, K); R.rect(mx - 16, my + 1, mx + 2, my + 1, hex('#e04a38')); R.rect(mx - 16, my + 2, mx + 2, my + 2, hex('#8a1c1c')); if (coge <= 0) frasco(mx - 12, my, t, '#c8d8e8', 1.6); frasco(mx - 3, my, t + 2, '#d8a838', 0.8);
  const A = R.actor(EL.emperadorIN, px, sy, t, { dir: 1, sostiene: mano, dedo: t > ‹48.60› && t < ‹49.50›, sonrisa: t > ‹49.95› });
  if (coge > 0) { frasco(A.mano[0] + 2, A.mano[1] + 1, t, '#c8d8e8', 1.8); const q = alza * (0.5 + 0.5 * Math.sin(t * 5)); if (q > 0.1) chispa(A.mano[0] + 7, A.mano[1] - 9, bi(q * 3)); }
  T.qinDelante(R, t, o);
  // el vaho de los frascos, que se enrosca y sube al nombrar el veneno
  const v = su(tramo(t, ‹47.30›, ‹48.40›)); if (v > 0) for (let k = 0; k < 6; k++) { const x0 = [118, 134, 152, 171, 189, 205][k], la = x0 < 160 ? -1 : 1; for (let i = 0; i < 60 * v; i++) { const f = i / 60, X = x0 + la * f * (20 + (k % 3) * 9) + Math.sin(f * 8 - t * 2.4 + k) * (1.5 + f * 7), Y = 134 - f * 40; for (let q = 0; q < 2 + bi(f * 2); q++) for (let w = 0; w < 2; w++) { const a = bi(X) + q, b2 = bi(Y) + w; if (dit(a, b2) < 0.95 - f * 0.75) R.pset(a, b2, mz(R.pget(a, b2), hex(k % 2 ? '#c8b4f0' : '#b8c8dc'), 0.6)); } } }
  R.actor(EL.medicoQin2IN, 26, 173, t, { dir: 1, sonrisa: t > ‹49.80›, dedo: t > ‹50.60› && t < ‹52.00›, habla: t > ‹50.60› && t < ‹52.00› && Math.sin(t * 9) > 0 });
  // Atom, junto a su tarro cerrado
  T.c_gagIN(R, 304, 175, t, { tipo: 'tarro', escala: 1 });
  const nie = t > ‹47.20› && Math.floor(t * 4.5) % 2, B = T.AT.atom(R, 278, 175, t, { dir: nie ? 1 : -1, s: 1.4, pose: t > ‹49.60› ? 'brazos' : 'senala', cara: t > ‹50.60› ? 'sorpresa' : 'triste', habla: voz(t) }); void B;
};
const efectos = [[‹0.60›, 'burbujas'], [‹1.90›, 'chof'], [‹5.30›, 'toc'], [‹5.90›, 'vapor'], [‹7.05›, 'brillo'], [‹10.60›, 'burbujas'], [‹12.75›, 'pop'], [‹15.75›, 'brillo'], [‹17.40›, 'vapor'], [‹19.45›, 'golpecito'], [‹21.05›, 'golpecito'], [‹22.40›, 'whoosh'], [‹26.85›, 'cuelga'], [‹27.60›, 'zumbido'], [‹29.20›, 'lapiz'], [‹31.50›, 'whoosh'], [‹33.80›, 'cerrojo'], [‹35.00›, 'toc'], [‹35.45›, 'toc'], [‹38.50›, 'burbujas'], [‹40.60›, 'boing'], [‹41.60›, 'pop'], [‹42.60›, 'pop'], [‹43.80›, 'chof'], [‹47.40›, 'vapor'], [‹49.90›, 'golpecito']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9]], { efectos, año: (t) => (t >= P9 ? -211 : null) });
''', [('c', 0.5, 23.486, 23.68), ('d', 23.886, 53.688, 99)]))
