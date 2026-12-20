"""Ep57 · escenas del grupo 1: af-gancho (primer borrador, con el movimiento hecho).

Los instantes se escriben como en('marca', fracción). Para no equivocarse al pasar de los tiempos de la voz inglesa
(atomo/build/largo/ep57/linea.json, relativos a la escena) a fracciones de frase, el cuerpo usa la marca «⟨t⟩»
(segundos de escena) y este módulo la sustituye por en('marca', fracción) con las marcas de marcas-ep57.json.
"""
import json
import os
import re

_RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
_MARCAS = json.load(open(os.path.join(_RAIZ, 'atomo/plato/escenas/marcas-ep57.json')))


def _en(id_, cuerpo):
    m = _MARCAS[id_]['marcas']
    frases = sorted([(v, k) for k, v in m.items() if not k.endswith('_fin')])

    def rep(mo):
        t = float(mo.group(1))
        cand = [f for f in frases if f[0] <= t + 1e-6]
        a, k = cand[-1] if cand else frases[0]
        b = m[k + '_fin']
        return "en('%s', %s)" % (k, ('%.4f' % ((t - a) / (b - a))).rstrip('0').rstrip('.'))
    return re.sub(r'⟨([0-9.]+)⟩', rep, cuerpo)


COMUN = r'''
// ── ayudas ──────────────────────────────────────────────────────────────────────────────────────────────────────
const hh = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x, y, k = 0) => { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy); const p = hh(xi, yi, k), q = hh(xi + 1, yi, k), r = hh(xi, yi + 1, k), s = hh(xi + 1, yi + 1, k); return p + (q - p) * sx + (r - p) * sy + (p - q - r + s) * sx * sy; };
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const tr = (x, y, u) => u * 16 > B4[((y & 3) << 2) | (x & 3)] + 0.5;
const mez = (c1, c2, u) => (0xff000000 | (Math.round(((c1 >> 16) & 255) * (1 - u) + ((c2 >> 16) & 255) * u) << 16) | (Math.round(((c1 >> 8) & 255) * (1 - u) + ((c2 >> 8) & 255) * u) << 8) | Math.round((c1 & 255) * (1 - u) + (c2 & 255) * u)) >>> 0;
const NEGRO = 0xff000000 >>> 0, BLANCO = 0xffffffff >>> 0;
const osc = (c, f) => mez(c, NEGRO, 1 - f);
const K = hex('#14101a');
const P = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, c); };
const PM = (x, y, c, u) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, mez(R.pget(x, y), c, u)); };
const BF = {};
const horno = (k, f) => { if (!BF[k]) { const bb = R.nuevo(), prev = R.usar(bb); f(); R.usar(prev); BF[k] = bb; } R.copiar(BF[k]); };
const ease = (u) => u * u * (3 - 2 * u);
const tw = (t, a, b) => ease(tramo(t, a, b));
const voz = (t) => { const e = E.energia ? E.energia(t) : 0; return e > 0.08 ? Math.min(1, e * 2.5) : 0; };
// la sombra pegada a los pies (fallo 9): una elipse oscura y tramada en la línea de suelo
const sombra = (cx, y, w = 6) => { for (let dy = -1; dy <= 1; dy++) for (let dx = -w; dx <= w; dx++) { if ((dx * dx) / (w * w) + (dy * dy) / 2.4 > 1) continue; PM(cx + dx, y + dy, NEGRO, dy === 0 ? 0.4 : 0.24); } };
const actor = (def, x, s, t, o = {}) => { sombra(x + 7, s, 6); return R.actor(def, x, s, t, o); };
const atom = (x, s, t, o = {}) => { sombra(x, s, Math.round(6 * (o.s ?? 1))); return T.AT.atom(R, x, s, t, { habla: voz(t), ...o }); };
// el borde de sueño de la leyenda (como el viñeteado dorado de ciudad()): las orillas se doran y oscurecen en trama
// fina, con motas de oro que flotan (nunca en la zona de Atom ni en la barra del año)
const ORO_OSC = hex('#3a2410'), ORO = hex('#e8b830'), ORO_L = hex('#fff0a0');
function vineta(t) {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const d = Math.min(x, 319 - x, y * 1.4, (179 - y) * 1.4); if (d > 30) { x = Math.max(x, 289); continue; }
    const u = Math.pow(1 - d / 30, 1.7) * 0.85; R.pset(x, y, mez(R.pget(x, y), ORO_OSC, u * 0.8)); if (u > 0.4 && hh(x, y, 9) < 0.04) R.pset(x, y, mez(R.pget(x, y), ORO, 0.4));
  }
  for (let k = 0; k < 14; k++) { const a = hh(k, 1, 3) * 6.28 + t * 0.15, x = 160 + Math.cos(a) * 168, y = 90 + Math.sin(a) * 96 + Math.sin(t * 1.3 + k) * 3;
    if ((x > 270 && y < 50) || (x < 176 && y < 24) || Math.sin(t * 3 + k * 2) < -0.3) continue; P(x, y, ORO_L); if (Math.sin(t * 5 + k) > 0.6) { P(x + 1, y, ORO); P(x - 1, y, ORO); P(x, y + 1, ORO); P(x, y - 1, ORO); } }
}
// nubes de tres tonos a una velocidad (capa): manchas redondeadas con su luz arriba y su sombra abajo
function nubes(t, y0, y1, n, vel, cs, k0, ancho = 26) {
  for (let k = 0; k < n; k++) { const w = ancho * (0.6 + hh(k, k0, 1) * 0.8), cx = ((hh(k, k0, 2) * 400 + t * vel) % 400) - 40, cy = y0 + hh(k, k0, 3) * (y1 - y0);
    for (let j = 0; j < 4; j++) { const bx = cx + (j - 1.5) * w * 0.32, by = cy - (j === 1 || j === 2 ? 3 : 0), r = w * (j === 1 || j === 2 ? 0.3 : 0.22);
      for (let y = Math.floor(by - r * 0.6); y <= by + r * 0.5; y++) for (let x = Math.floor(bx - r); x <= bx + r; x++) { const q = ((x - bx) / r) ** 2 + ((y - by) / (r * 0.6)) ** 2; if (q > 1) continue;
        if ((x > 276 && y < 46) || (x < 172 && y < 22)) continue; const lado = (y - by) / (r * 0.6); P(x, y, lado < -0.35 ? cs[2] : lado > 0.35 ? cs[0] : cs[1]); } } }
}
// gaviotas o golondrinas lejanas: «v» muy abiertas que aletean
function aves(t, n, x0, x1, y0, y1, c, k0 = 0) {
  for (let k = 0; k < n; k++) { const x = x0 + ((hh(k, k0, 4) * (x1 - x0) + t * (8 + hh(k, k0, 5) * 10)) % (x1 - x0)), y = y0 + hh(k, k0, 6) * (y1 - y0) + Math.sin(t * 1.5 + k) * 3, a = Math.sin(t * 9 + k * 2) > 0 ? 1 : 0;
    P(x, y, c); P(x - 1, y - a, c); P(x - 2, y - 1 + a, c); P(x + 1, y - a, c); P(x + 2, y - 1 + a, c); }
}
'''

E = {}

E['af-gancho'] = ('Gancho', '''// AF-GANCHO (frases 1–4), sin cartela. Nueve planos (año: −360 en la leyenda y en Atenas; 2026 en el estudio):
// 1. LA MINIATURA: la ciudad de los anillos desde lo alto al atardecer; la ola se levanta en el horizonte; dos reyes
//    llegan al mirador, el joven señala el mar y en «upside down» cae el rayo y los dos se sobresaltan;
// 2. (corta en «Picture») el patio de la Academia: Platón escribe en el banco, dos atenienses charlan bajo el olivo y
//    Atom entra por la derecha, saluda y señala la Acrópolis en «360 BC»;
// 3. (corta en «courtyard») la mesa de mármol, por encima del hombro: la mano de Platón escribe con el cálamo los
//    renglones del rollo y Atom se asoma por la derecha y señala en «shoulder»;
// 4. (corta en «The philosopher») INSERTO del rollo de cerca, sobre la mesa con la lámpara, el tintero y los higos: los
//    renglones se escriben solos con una chispa de oro y en «huge island» se dibuja sola la isla enorme; un gorrión
//    picotea en el canto;
// 5. (corta en «a city») INSERTO (fondo local): la isla vista desde el mar al atardecer; los anillos destellan uno a uno
//    en «rings of water and land»; en «a single day and night» el sol cruza y llega la noche, y en «sank» la isla se
//    hunde de lejos con su espuma; queda el mar con la luna;
// 6. (corta en «Since then») INSERTO: el globo terráqueo grande sobre la mesa del estudio gira hasta el Atlántico y se
//    encienden Suecia, las Bahamas y el Sahara cuando la voz los nombra;
// 7. (corta en «and on a Greek island») la mesa del estudio: la pecera con la maqueta (la «isla griega»); Atom la
//    señala, la mira con la lupa en «looking for it» y en «a new mystery turns up» la maqueta baja un poco con
//    burbujas (GAG 7, o.hunde 0 → 0,1) y Atom da un respingo;
// 8. (corta en «So let's go») INSERTO (fondo local): la ciudad de los anillos de noche desde la colina; las luces se
//    encienden una a una y en «for the end» se apagan todas menos una, la del templo;
// 9. (corta en «How can») el estudio entero: Atom va de la pizarra a la pecera (hunde 0,1), se encoge de hombros en
//    «never have existed», en la pizarra aparecen las pistas alrededor de la isla y en «behind?» un «?» sobre Atom.''', _en('af-gancho', COMUN + r'''
const P2 = ⟨4.83⟩, P3 = ⟨9.25⟩, P4 = ⟨15.89⟩, P5 = ⟨21.11⟩, P6 = ⟨27.30⟩, P7 = ⟨33.22⟩, P8 = ⟨39.81⟩, P9 = ⟨44.45⟩;
const PROFECIA = ⟨1.16⟩, VERDAD = ⟨2.08⟩, UPSIDE = ⟨3.52⟩;
const ATENAS = ⟨5.71⟩, BC = ⟨6.93⟩;
const HOMBRO = ⟨12.39⟩, ESCRIBE = ⟨14.37⟩;
const PLATON = ⟨16.49⟩, HISTORIA = ⟨18.49⟩, ISLA = ⟨19.63⟩;
const ANILLOS = ⟨22.07⟩, AGUA = ⟨22.55⟩, TIERRA = ⟨23.17⟩, DIA = ⟨24.37⟩, NOCHE = ⟨25.39⟩, HUNDE = ⟨25.65⟩, MAR = ⟨26.47⟩;
const SUECIA = ⟨29.66⟩, BAHAMAS = ⟨30.84⟩, SAHARA = ⟨32.68⟩;
const GRIEGA = ⟨33.88⟩, BUSCA = ⟨36.40⟩, MISTERIO = ⟨38.12⟩;
const UNA = ⟨40.79⟩, PREGUNTA = ⟨42.81⟩, FINAL = ⟨43.69⟩;
const NUNCA = ⟨45.75⟩, EXISTIO = ⟨46.45⟩, DEJA = ⟨47.09⟩, PISTAS = ⟨48.15⟩, DETRAS = ⟨48.53⟩;

// ── 1 · LA MINIATURA: la ciudad de los anillos al atardecer y la ola que se levanta ──────────────────────────────
const p1 = (t) => {
  T.ciudad(R, t, { encuadre: 'anillos', ola: 0.03 + 0.27 * tw(t, 0.3, UPSIDE + 0.2) });
  const fl = t - UPSIDE;
  if (fl > 0 && fl < 0.5) {   // el rayo sobre la ola, en «upside down»
    const a = 1 - fl / 0.5; T.tinte(R, 0, 110, [255, 238, 214], 0.3 * a);
    let x = 232, y = 20; const pts = [[x, y]]; for (let k = 0; k < 7; k++) { x += (hh(k, 3) - 0.5) * 12; y += 4; pts.push([x, y]); }
    if (a > 0.3) for (let k = 0; k < pts.length - 1; k++) { R.linea(Math.round(pts[k][0]) + 1, pts[k][1], Math.round(pts[k + 1][0]) + 1, pts[k + 1][1], hex('#ffd870')); R.linea(Math.round(pts[k][0]), pts[k][1], Math.round(pts[k + 1][0]), pts[k + 1][1], BLANCO); }
  }
  const u = tw(t, 0.15, 1.3), x2 = Math.round(lerp(-16, 30, u)), sorp = t > UPSIDE;
  actor(EL.reyAtlante2AF, x2, 172, t, { dir: 1, anda: u > 0 && u < 1, dedo: t > PROFECIA && !sorp, habla: t > PROFECIA && t < VERDAD + 0.4, sorpresa: sorp, salto: fl > 0 && fl < 0.3 ? 2 : 0 });
  actor(EL.reyAtlanteAF, 62, 172, t, { dir: t < 1.25 ? -1 : 1, sonrisa: t < 1.25, sorpresa: t > VERDAD + 0.3, brazos: sorp && fl < 1 });
  T.ciudadDelante(R, t, {});
};

// ── 2 · el patio de la Academia: Platón escribe, Atom llega ────────────────────────────────────────────────────
const p2 = (t) => {
  T.atenas(R, t, { encuadre: 'academia' });
  // los dos atenienses charlan bajo el olivo; el del quitón verde se ríe y explica con el dedo
  const turno = Math.sin(t * 1.6) > 0;
  actor(EL.atenienseAF, 58, 156, t, { dir: 1, habla: turno, sonrisa: t > BC + 0.3 });
  actor(EL.ateniense2AF, 76, 156, t, { dir: -1, habla: !turno, dedo: t > ATENAS && t < BC + 0.6, sonrisa: t > BC + 0.3 });
  // Platón, sentado en el banco, escribe en el rollo que sostiene; mira a Atom cuando llega
  const xp = 150, mov = Math.round(Math.sin(t * 5) * 1), pl = actor(EL.platonAF, xp, 144, t, { dir: 1, sostiene: [xp + 17 + mov, 136], sonrisa: t > P3 - 1.2 });
  const [mx, my] = pl.mano; R.rect(mx - 2, my - 4, mx + 9, my + 2, K); R.rect(mx - 1, my - 3, mx + 8, my + 1, hex('#e8d8a8'));
  R.rect(mx - 2, my - 4, mx - 1, my + 2, hex('#b89868')); R.rect(mx + 8, my - 4, mx + 9, my + 2, hex('#b89868'));
  for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) if ((i + k + Math.floor(t * 3)) % 4) P(mx + 1 + i, my - 2 + k * 2, hex('#3a2a1a'));
  // Atom entra por la derecha, se para delante del pórtico, saluda y señala la Acrópolis en «360 BC»
  const ua = tw(t, P2 + 0.15, BC - 0.3), xa = Math.round(lerp(340, 272, ua));
  atom(xa, 156, t, { dir: -1, pose: ua > 0 && ua < 1 ? 'camina' : t > BC && t < BC + 1.6 ? 'senala' : t > BC + 1.6 ? 'saluda' : 'quieto', cara: t > BC + 1.6 ? 'sonrisa' : t > BC ? 'sorpresa' : 'normal' });
  T.atenasDelante(R, t, { encuadre: 'academia' });
};

// ── 3 · por encima del hombro: la mano de Platón escribe ────────────────────────────────────────────────────────
const p3 = (t) => {
  const tz = 0.14 + 0.36 * tramo(t, P3 + 0.4, P4 - 0.5);
  const g = T.atenas(R, t, { encuadre: 'academia', camara: 'cerca', rollo: 'anillos', trazo: tz });
  // la punta del cálamo va donde sale la tinta (dos columnas de seis renglones, cada uno de 4 px)
  const [ix0, iy0] = g.rollo, n = Math.min(11.99, (tz / 0.55) * 12), c = Math.floor(n / 6), f = Math.floor(n % 6), hecho = n - Math.floor(n);
  const px = ix0 + 2 + c * 30 + Math.round(22 * hecho), py = iy0 + 2 + f * 4 + Math.round(Math.sin(t * 22) * 0.8);
  // el cálamo (caña) entre los dedos, inclinado hacia atrás, y el brazo canónico desde el borde de abajo
  R.linea(px - 1, py - 1, px - 10, py - 12, K); R.linea(px, py - 1, px - 9, py - 12, hex('#a07a40')); R.linea(px, py, px - 1, py - 1, hex('#2a1a10'));
  T.brazo(R, px + 6, 202, px - 12, py + 2, '#c8bc9c', 1, { codo: [px - 20, 172] });
  // Atom se asoma por la derecha y señala el rollo en «shoulder»
  const ua = tw(t, P3 + 0.2, P3 + 1.6), xa = Math.round(lerp(338, 300, ua));
  atom(xa, 176, t, { dir: -1, pose: ua > 0 && ua < 1 ? 'camina' : t > HOMBRO && t < ESCRIBE ? 'senala' : t > ESCRIBE + 0.4 ? 'piensa' : 'quieto', cara: t > HOMBRO - 0.2 && t < HOMBRO + 0.8 ? 'sorpresa' : 'sonrisa' });
  T.atenasDelante(R, t, { encuadre: 'academia', camara: 'cerca' });
};

// ── 4 · INSERTO: el rollo de cerca; los renglones y la isla se dibujan solos ─────────────────────────────────────
const PAP = hex('#e8d8a8'), PAP_S = hex('#c8b484'), PAP_L = hex('#f6ead0'), TINTA = hex('#2a1e18');
function mesaRollo() {
  // el tablero de mármol, con vetas grises y doradas, visto desde arriba
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const v = vn(x * 0.03 + Math.sin(y * 0.05) * 0.8, y * 0.05, 3), w = Math.abs(Math.sin((x * 0.06 + y * 0.11) + v * 6));
    let c = mez(hex('#e6ded0'), hex('#d4cab8'), vn(x * 0.08, y * 0.08, 5) * 0.8);
    if (w < 0.05) c = mez(c, hex('#9a9080'), 0.6); else if (w < 0.12) c = mez(c, hex('#b8ae98'), 0.4);
    if (hh(x, y, 7) < 0.02) c = mez(c, hex('#c8a060'), 0.4);
    R.pset(x, y, c);
  }
  // el rollo con sus dos cilindros de cedro y sus pomos
  R.rect(40, 44, 268, 152, mez(hex('#b8ae98'), NEGRO, 0.3));
  for (let y = 42; y <= 150; y++) for (let x = 38; x <= 266; x++) { const fh = hh(0, y, 541) < 0.3, fv = hh(x, 0, 542) < 0.12, q = hh(x >> 1, y >> 1, 543);
    R.pset(x, y, y === 42 ? PAP_L : (fh && fv) ? PAP_S : fh || fv ? mez(PAP, PAP_S, 0.35) : q < 0.06 ? PAP_S : q > 0.94 ? PAP_L : PAP); }
  for (const cx of [32, 272]) { for (let x = cx - 6; x <= cx + 6; x++) { const d = (x - cx) / 6.5; R.rect(x, 38, x, 154, d > 0.45 ? PAP_S : d < -0.55 ? mez(PAP_S, NEGRO, 0.3) : Math.abs(d) < 0.15 ? PAP_L : PAP); }
    for (let y = 40; y <= 152; y += 6) R.linea(cx - 5, y, cx + 5, y + 1, PAP_S);
    for (const [yy, s] of [[33, 1], [159, -1]]) { R.disco(cx, yy, 4, K); R.disco(cx, yy, 3, hex('#7a4a2a')); P(cx - 1, yy - 1, hex('#b07a4a')); } }
  // cuatro columnas de renglones ya escritas (trazos ondulados, nunca letras)
  for (let c = 0; c < 3; c++) for (let f = 0; f < 15; f++) { const xs = 50 + c * 34, y = 52 + f * 6, largo = 28 - (f === 14 ? 12 : Math.floor(hh(f, c, 544) * 6));
    for (let i = 0; i < largo; i++) { const hu = hh(i >> 1, f * 7 + c, 545); if (hu < 0.14) continue; P(xs + i, y + Math.round(Math.sin(i * 1.1 + f) * 0.8), TINTA); if (hu > 0.8) P(xs + i, y - 1, TINTA); } }
  // los objetos de la mesa: la lámpara de barro (abajo a la izquierda), el tintero y el cálamo (abajo a la derecha),
  // un plato de higos y aceitunas, una tablilla de cera con su punzón, un rollo cerrado y una ramita de olivo
  const barro = hex('#b8603a'), barroS = hex('#7a3a22');
  R.disco(24, 170, 13, K); R.disco(24, 169, 12, barro); R.disco(22, 166, 7, mez(barro, BLANCO, 0.2)); R.disco(24, 169, 4, barroS); R.rect(34, 166, 44, 172, K); R.rect(35, 167, 43, 171, barro);
  R.disco(300, 168, 11, K); R.disco(300, 167, 10, hex('#3a3046')); R.disco(300, 166, 6, hex('#14101a')); R.disco(297, 163, 2, hex('#6a6080'));
  R.linea(284, 176, 312, 150, K); R.linea(285, 176, 313, 150, hex('#a07a40')); R.linea(312, 150, 314, 148, TINTA);
  R.disco(96, 171, 13, K); R.disco(96, 170, 12, hex('#d8c8a8')); R.disco(96, 170, 9, hex('#c8b890'));
  for (const [dx, dy, c] of [[-4, -3, '#6a2a4a'], [2, -4, '#7a3a5a'], [5, 2, '#5a2a3a'], [-3, 4, '#3a4a22'], [0, 1, '#4a5a2a'], [-7, 1, '#3a4a22']]) { R.disco(96 + dx, 170 + dy, 3, K); R.disco(96 + dx, 170 + dy, 2, hex(c)); P(96 + dx - 1, 169 + dy, hex('#e8d0e0')); }
  R.rect(186, 6, 254, 34, K); R.rect(187, 7, 253, 33, hex('#8a5a30')); R.rect(190, 10, 250, 30, hex('#3a2a1e'));
  for (let k = 0; k < 4; k++) for (let i = 0; i < 48; i++) if (hh(i, k, 51) > 0.25) P(196 + i, 14 + k * 4 + Math.round(Math.sin(i * 0.9 + k)), hex('#c8a878'));
  R.linea(170, 30, 188, 12, K); R.linea(171, 30, 189, 12, hex('#c8c0b0'));
  R.rect(110, 160, 160, 170, K); for (let x = 111; x < 160; x++) R.rect(x, 161, x, 169, (x % 7) === 0 ? PAP_S : PAP); R.disco(110, 165, 5, K); R.disco(110, 165, 4, hex('#7a4a2a')); R.disco(160, 165, 5, K); R.disco(160, 165, 4, hex('#7a4a2a'));
  for (let k = 0; k < 7; k++) { const x = 226 + k * 7, y = 168 - k * 2; R.linea(x - 4, y + 2, x + 3, y - 2, hex('#3e4a22')); R.disco(x, y - 3 + (k % 2) * 6, 2, hex(k % 2 ? '#6a7a3a' : '#8a9a5a')); }
}
const p4 = (t) => {
  horno('mesaRollo', mesaRollo);
  // manchas de sol de las hojas del olivo que se mueven sobre la mesa
  for (let k = 0; k < 9; k++) { const cx = (hh(k, 1, 61) * 320 + Math.sin(t * 0.6 + k) * 6) | 0, cy = (hh(k, 2, 61) * 180 + Math.cos(t * 0.5 + k) * 4) | 0, r = 5 + hh(k, 3, 61) * 7;
    for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) if ((x - cx) ** 2 + (y - cy) ** 2 < r * r && tr(x, y, 0.45) && !(x > 276 && y < 46)) PM(x, y, hex('#fff4d0'), 0.25); }
  // la llama de la lámpara y su humo
  const fl = Math.sin(t * 17) * 0.8; R.disco(46, 165 + fl, 3, hex('#ff8a2a')); R.disco(46, 165, 2, hex('#ffd070')); P(46, 162 + fl, BLANCO);
  for (let k = 0; k < 6; k++) { const v = (t * 0.5 + k / 6) % 1; if (tr(k, k * 3, 1 - v)) P(46 + Math.sin(t * 2 + k + v * 5) * (1 + v * 3), 160 - v * 18, hex('#c8c0b8')); }
  // la quinta columna se escribe sola (con la chispa de oro en la punta) mientras la voz dice quién es y qué cuenta
  const pc = tramo(t, P4 + 0.3, ISLA - 0.1), tot = 15 * pc; let chispa = null;
  for (let f = 0; f < 15; f++) { const hecho = Math.max(0, Math.min(1, tot - f)); if (hecho <= 0) break; const y = 52 + f * 6, largo = Math.round((f === 14 ? 14 : 26) * hecho);
    for (let i = 0; i < largo; i++) { const hu = hh(i >> 1, f * 7 + 9, 545); if (hu < 0.14) continue; P(152 + i, y + Math.round(Math.sin(i * 1.1 + f) * 0.8), TINTA); }
    if (hecho < 1) chispa = [152 + largo, y]; }
  // LA ISLA ENORME se dibuja sola en «huge island»: la costa (trazada por ángulos), los montes, los ríos y la ciudad de
  // anillos en la orilla del sur, con su canal
  const ui = tramo(t, ISLA, ISLA + 1.1), cx = 226, cy = 96;
  const rad = (a) => 1 + 0.13 * Math.sin(a * 3 + 1) + 0.08 * Math.sin(a * 5 + 2) + 0.05 * Math.sin(a * 9);
  if (ui > 0) {
    const n = Math.round(240 * ui); for (let k = 0; k <= n; k++) { const a = -Math.PI / 2 + k / 240 * Math.PI * 2, r = rad(a), x = cx + Math.cos(a) * 34 * r, y = cy + Math.sin(a) * 40 * r; P(x, y, TINTA); P(x + 1, y, TINTA); if (k === n && ui < 1) chispa = [x, y]; }
    // las olas alrededor, por fuera de la costa
    if (ui > 0.5) for (let k = 0; k < 10; k++) { const a = k / 10 * 6.28 + 0.3, r = rad(a) + 0.22, x = cx + Math.cos(a) * 34 * r, y = cy + Math.sin(a) * 40 * r; if (x > 262 || x < 166) continue; for (let i = -3; i <= 3; i++) if (tr(i + 4, k, (ui - 0.5) * 2)) P(x + i, y + Math.round(Math.sin(i * 1.2) * 1), hex('#4a6a8a')); }
  }
  const um = tramo(t, ISLA + 0.7, P5 - 0.1);
  if (um > 0) {
    // los montes: lomas rellenas y sombreadas con tinta aguada (nada que se lea como letra)
    for (const [mx, my] of [[212, 72], [226, 66], [240, 74], [218, 86], [236, 88]]) { if (hh(mx, my, 2) > um * 1.3) continue;
      for (let j = 0; j < 6; j++) for (let i = -6 + j; i <= 6 - j; i++) P(mx + i, my + 3 - j, i < 0 ? hex('#8a7a5a') : (i + j) % 2 ? hex('#b8a47a') : hex('#a8946a')); P(mx, my - 3, TINTA); }
    for (let i = 0; i < 26 * um; i++) { P(214 + Math.sin(i * 0.4) * 3, 90 + i, hex('#4a6a8a')); }
    // la ciudad de anillos, pequeña, en la orilla sur
    for (const [r, c] of [[11, TINTA], [8, hex('#4a6a8a')], [5, TINTA], [2, hex('#b8603a')]]) { const m = Math.round(r * 7 * um); for (let k = 0; k <= m; k++) { const a = k / (r * 7) * 6.28; P(232 + Math.cos(a) * r, 120 + Math.sin(a) * r * 0.75, c); } }
  }
  if (chispa) { const [x, y] = chispa, b = Math.sin(t * 30) > 0; P(x, y, ORO_L); P(x + 1, y - 1, ORO); P(x - 1, y + 1, ORO); if (b) { P(x + 2, y, ORO); P(x - 2, y, ORO); P(x, y - 2, ORO); P(x, y + 2, ORO); } }
  // el resplandor de la leyenda sobre la isla recién dibujada
  if (ui > 0) for (let k = 0; k < 10; k++) { const a = hh(k, 2, 77) * 6.28 + t * 0.4, r = 30 + hh(k, 3, 77) * 20; if (Math.sin(t * 4 + k * 1.7) > 0.3) P(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 1.1, ORO_L); }
  // un gorrión entra a saltos por abajo y picotea migas de higo en el canto
  const ug = tramo(t, P4 + 1.2, P4 + 2.6), gx = Math.round(lerp(330, 186, ug) + (ug >= 1 ? Math.sin(t * 0.8) * 4 : 0)), gy = 172 - (ug > 0 && ug < 1 ? Math.abs(Math.sin(t * 12)) * 4 : 0), pica = ug >= 1 && Math.sin(t * 7) > 0.4 ? 1 : 0;
  sombra(gx + 3, 176, 4);
  R.rect(gx, gy - 4, gx + 7, gy, K); R.rect(gx + 1, gy - 3, gx + 6, gy - 1, hex('#8a6a4a')); R.rect(gx + 1, gy - 3, gx + 3, gy - 3, hex('#5a4030')); R.rect(gx - 1 - pica, gy - 5 + pica * 2, gx + 1 - pica, gy - 3 + pica * 2, K); P(gx - 1 - pica, gy - 4 + pica * 2, hex('#c8a060')); P(gx, gy - 4 + pica * 2, hex('#e8e0d0'));
  P(gx + 8, gy - 3, K); P(gx + 9, gy - 4, K); P(gx + 2, gy + 1, K); P(gx + 4, gy + 1, K);
};

// ── 5 · INSERTO (fondo local): la isla desde el mar; los anillos destellan; un día y una noche; se hunde ──────────
const H5 = 112;
function islaPerfil() {
  // la isla de perfil, de x 60 a 262, con la base en y = H5 (en un búfer transparente: 0 = nada)
  const sP = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < 320 && y >= 0 && y < H5) R.pset(x, y, c); };
  // los montes del norte, detrás (con su nieve y sus bosques)
  for (let x = 60; x <= 262; x++) { const m = 30 * Math.max(0, Math.sin((x - 60) / 202 * Math.PI)) * (0.7 + 0.3 * Math.sin(x * 0.09)) + 6 * Math.sin(x * 0.21) * Math.sin(x * 0.05);
    const top = Math.round(H5 - 12 - Math.max(0, m)); for (let y = top; y < H5; y++) sP(x, y, y < top + 2 ? hex('#a88a9a') : hh(x >> 1, y >> 1, 11) < 0.25 ? hex('#4a5a4a') : hex('#5a6a5a')); }
  // la llanura de los anillos: de delante hacia atrás, una muralla de bronce, el agua, la de estaño, el agua, la de oricalco
  const bandas = [[H5 - 6, H5, '#b07a3a', '#e0a85a'], [H5 - 13, H5 - 9, '#a8acb4', '#d8dce4'], [H5 - 19, H5 - 16, '#d8603a', '#ffb070']];
  for (let x = 72; x <= 250; x++) { const lado = Math.abs(x - 161) / 89; sP(x, H5 - 8, hex('#2a6aa8')); sP(x, H5 - 7, hex('#7ab8e8')); if (lado < 0.8) { sP(x, H5 - 15, hex('#2a6aa8')); sP(x, H5 - 14, hex('#7ab8e8')); } }
  bandas.forEach(([y0, y1, c, cl], i) => { const w = 89 - i * 22; for (let x = 161 - w; x <= 161 + w; x++) for (let y = y0; y < y1; y++) sP(x, y, y === y0 ? hex(cl) : (x % 9 === 0 ? hex('#5a3a22') : hex(c)));
    for (let x = 161 - w; x <= 161 + w; x += 14) { sP(x, y0 - 1, hex(c)); sP(x + 1, y0 - 1, hex(c)); sP(x, y0 - 2, hex(cl)); } });
  // casas blancas, rojas y oscuras entre las murallas
  for (let k = 0; k < 60; k++) { const x = 80 + hh(k, 1, 21) * 162, fila = Math.floor(hh(k, 2, 21) * 2), y = fila ? H5 - 16 : H5 - 9, w = 3 + Math.floor(hh(k, 3, 21) * 3);
    if (Math.abs(x - 161) > (fila ? 66 : 86)) continue; const col = ['#f0ece0', '#e8e0cc', '#c86a4a', '#8a6a5a'][k % 4]; for (let i = 0; i < w; i++) { sP(x + i, y - 3, hex(col)); sP(x + i, y - 2, hex(col)); sP(x + i, y - 4, hex('#b8603a')); } sP(x + 1, y - 2, hex('#3a2a2a')); }
  // la colina del centro con el templo de plata y oro
  for (let x = 136; x <= 186; x++) { const m = 12 * Math.cos((x - 161) / 25 * Math.PI / 2); for (let y = Math.round(H5 - 20 - m); y < H5 - 19; y++) sP(x, y, hh(x, y, 5) < 0.3 ? hex('#4a6a3a') : hex('#5a7a42')); }
  const ty = H5 - 32; for (let x = 150; x <= 172; x++) { sP(x, ty + 9, hex('#d8dce4')); sP(x, ty + 10, hex('#a8acb4')); }
  for (let cxx = 151; cxx <= 171; cxx += 4) for (let y = ty; y < ty + 9; y++) { sP(cxx, y, hex('#ece6d8')); sP(cxx + 1, y, hex('#b8ae9a')); }
  for (let j = 0; j < 7; j++) for (let x = 149 + j; x <= 173 - j; x++) sP(x, ty - 1 - j, j === 0 ? hex('#fff0a0') : hex('#e8b830'));
  sP(161, ty - 8, hex('#fff0a0'));
}
const p5 = (t) => {
  // el día y la noche: u = 0 atardecer, 1 noche cerrada (se va en «a single day and night»)
  const dia = tramo(t, DIA, NOCHE + 0.2), u = dia < 0.5 ? 0 : (dia - 0.5) * 2, hu = tw(t, HUNDE, MAR + 0.3);
  const top = mez(hex('#5a4a8a'), hex('#0c1230'), u), mid = mez(hex('#e8885a'), hex('#1c2850'), u), hor = mez(hex('#ffd08a'), hex('#34446e'), u);
  for (let y = 0; y < H5; y++) { const v = y / H5, a = v < 0.6 ? top : mid, b = v < 0.6 ? mid : hor, w = v < 0.6 ? v / 0.6 : (v - 0.6) / 0.4;
    const c0 = mez(a, b, Math.max(0, w - 0.07)), c1 = mez(a, b, Math.min(1, w + 0.07)), f = (w * 8) % 1; for (let x = 0; x < 320; x++) R.pset(x, y, tr(x, y, f) ? c1 : c0); }
  // el sol cruza deprisa el cielo en el día del hundimiento y se pone; luego la luna
  const sa = dia < 0.5 ? (dia > 0 ? dia * 2 : 0) : 1, sx = lerp(214, 250, Math.min(1, sa)), sy = lerp(78, 118, Math.min(1, sa)) - (dia > 0 && dia < 0.5 ? Math.sin(dia * 2 * Math.PI) * 50 : 0);
  if (u < 1) { R.disco(Math.round(sx), Math.round(sy), 11, mez(hex('#ffe0a0'), hor, 0.6)); R.disco(Math.round(sx), Math.round(sy), 8, hex('#fff0c0')); }
  if (u > 0) { for (let k = 0; k < 70; k++) { const x = hh(k, 1, 31) * 320, y = hh(k, 2, 31) * (H5 - 10); if ((x > 276 && y < 46) || (x < 172 && y < 22)) continue; if (tr(k, k * 7, u) && Math.sin(t * 3 + k) > -0.6) P(x, y, hex('#e8ecff')); }
    const mx = 92, my = lerp(110, 46, u); R.disco(mx, Math.round(my), 7, hex('#e8e4d0')); R.disco(mx - 2, Math.round(my) - 1, 2, hex('#c8c4b0')); R.disco(mx + 2, Math.round(my) + 2, 1, hex('#c8c4b0')); }
  const cn = (c) => mez(hex(c), hex('#2a3458'), u * 0.85);
  nubes(t, 26, 50, 4, 3, [cn('#a86a6a'), cn('#e8a07a'), cn('#ffd8a8')], 1, 30); nubes(t, 50, 70, 5, 6, [cn('#8a5a6a'), cn('#c8806a'), cn('#f0b890')], 2, 22); nubes(t, 70, 92, 4, 10, [cn('#6a4a5a'), cn('#a86a5a'), cn('#e09a7a')], 3, 18);
  if (u < 0.6) aves(t, 4, 30, 290, 40, 80, mez(hex('#3a2a3a'), top, 0.2));
  // la isla (en su búfer, se hunde: baja hu × 40 px y lo de debajo del mar no se ve)
  if (!BF.isla) { const bb = R.nuevo(), prev = R.usar(bb); islaPerfil(); R.usar(prev); BF.isla = bb; }
  const caida = Math.round(hu * 58), luzI = mez(hex('#ffd8a0'), hex('#3a4a78'), u), B = BF.isla, Bp = R.buf;
  for (let y = 60; y < H5; y++) { const ys = y - caida; if (ys < 0) continue; for (let x = 60; x <= 262; x++) { const c = B[ys * 320 + x]; if (!c) continue; Bp[y * 320 + x] = mez(c, luzI, 0.18 + u * 0.45); } }
  // los anillos destellan uno a uno en «rings of water and land» (el agua azul clara, la tierra en oro)
  if (hu < 0.2) for (const [ti, y, w] of [[ANILLOS, H5 - 3, 89], [AGUA, H5 - 8, 89], [TIERRA, H5 - 11, 72], [TIERRA + 0.3, H5 - 17, 50]]) { const v = tramo(t, ti, ti + 0.7); if (v <= 0 || v >= 1) continue; const xc = 161 - w + v * w * 2;
    for (let x = xc - 8; x <= xc + 8; x++) { const yy = y + caida; if (yy < H5 && Math.abs(x - 161) <= w) PM(x, yy, BLANCO, 0.7 * (1 - Math.abs(x - xc) / 9)); } }
  // las ventanas de la ciudad se encienden al anochecer
  if (u > 0.3 && hu < 0.6) for (let k = 0; k < 30; k++) { const x = 84 + hh(k, 5, 22) * 154, y = H5 - 10 - (k % 2) * 7 + caida; if (y < H5 && Math.abs(x - 161) < 80 && Math.sin(t * 2 + k) > -0.7) P(x, y, hex('#ffd070')); }
  // el mar: tramado de olas que se mueven y el camino del sol o de la luna
  const m0 = mez(hex('#2a5a8a'), hex('#0c1c3a'), u), m1 = mez(hex('#3a7aa8'), hex('#1a2e58'), u), m2 = mez(hex('#ffc890'), hex('#c8d0e8'), u);
  for (let y = H5; y < 180; y++) { const p = (y - H5) / 68; for (let x = 0; x < 320; x++) { const w = Math.sin(x * (0.18 - p * 0.1) + y * 0.9 + t * 1.6) + Math.sin(x * 0.05 - t * 0.7 + y * 0.3);
    let c = w > 1.1 ? m1 : m0; const lx = u > 0.5 ? 92 : sx; if (Math.abs(x - lx) < 6 + p * 26 && w > 0.3 && tr(x, y, 0.6 - p * 0.3)) c = m2; if (w > 1.7 && hh(x, y, 4) < 0.3) c = mez(c, BLANCO, 0.5); R.pset(x, y, c); } }
  // la espuma blanca y las olas que se levantan cuando la isla se hunde (de lejos, sin nadie en el agua)
  if (hu > 0 && hu < 1) for (let x = 54; x <= 268; x++) { const a = Math.sin(hu * Math.PI), alto = Math.round(a * (6 + 6 * Math.abs(Math.sin(x * 0.13 + t * 4)))); for (let y = H5 - alto; y < H5 + 3; y++) if (tr(x, y, 0.85)) P(x, y, mez(hex('#e8f0f8'), m1, (y - (H5 - alto)) / (alto + 3) * 0.6)); }
  if (hu >= 1) for (let k = 0; k < 4; k++) { const r = ((t - MAR - 0.3) * 18 + k * 12) % 48; for (let i = -r; i <= r; i += 2) if (tr(i | 0, k, 1 - r / 48)) P(161 + i, H5 + 3 + Math.round(Math.sqrt(Math.max(0, r * r - i * i)) * 0.1), hex('#8aa8d0')); }
  // dos barcos lejanos que se alejan a vela (los que se salvan, de lejos)
  for (const [k, x0] of [[0, 40], [1, 286]]) { const x = Math.round(x0 + (k ? 1 : -1) * t * 1.2 % 40), y = H5 + 6 + k * 4; R.rect(x - 4, y, x + 4, y + 1, K); R.rect(x - 3, y, x + 3, y, hex('#6a4a2a')); R.linea(x, y - 1, x, y - 9, K); R.poligono([[x + 1, y - 9], [x + 6, y - 3], [x + 1, y - 2]], mez(hex('#f0e8d8'), hex('#8090b0'), u)); }
  vineta(t);
};

// ── 6 · INSERTO: el globo terráqueo grande; se encienden Suecia, las Bahamas y el Sahara ─────────────────────────
const CONT = [
  [[-165, 65], [-150, 71], [-120, 72], [-95, 72], [-80, 73], [-65, 62], [-56, 52], [-66, 45], [-70, 42], [-76, 35], [-81, 31], [-80, 26], [-82, 25], [-84, 30], [-90, 29], [-97, 27], [-97, 21], [-92, 18], [-87, 21], [-88, 16], [-83, 10], [-79, 9], [-80, 8], [-85, 11], [-92, 15], [-105, 20], [-110, 24], [-112, 31], [-117, 32], [-122, 37], [-124, 42], [-124, 48], [-130, 55], [-140, 59], [-152, 58], [-165, 62]],
  [[-50, 60], [-42, 60], [-22, 70], [-20, 80], [-40, 83], [-60, 80], [-70, 77], [-55, 70]],
  [[-79, 9], [-75, 11], [-62, 11], [-50, 0], [-35, -5], [-39, -15], [-41, -22], [-48, -26], [-53, -34], [-58, -38], [-65, -42], [-68, -52], [-72, -50], [-75, -40], [-72, -30], [-70, -18], [-76, -14], [-81, -5], [-80, 0], [-77, 7]],
  [[-10, 36], [-9, 43], [-2, 43], [-5, 48], [2, 51], [5, 53], [8, 57], [10, 54], [14, 54], [20, 55], [24, 58], [30, 60], [30, 65], [40, 68], [45, 65], [60, 68], [60, 45], [48, 42], [40, 41], [30, 41], [26, 40], [23, 36], [22, 40], [19, 42], [13, 45], [16, 41], [18, 40], [16, 38], [12, 44], [8, 44], [3, 43], [0, 39], [-2, 37], [-6, 36]],
  [[5, 58], [8, 63], [14, 68], [20, 70], [30, 71], [28, 66], [22, 65], [18, 61], [18, 58], [16, 56], [12, 56], [11, 59]],
  [[-17, 15], [-17, 21], [-13, 27], [-10, 30], [-6, 36], [10, 37], [11, 33], [20, 31], [30, 31], [32, 30], [35, 28], [43, 12], [51, 12], [42, 0], [40, -10], [40, -16], [35, -24], [33, -26], [28, -33], [20, -35], [18, -30], [12, -17], [13, -6], [9, -1], [9, 4], [5, 5], [-3, 5], [-8, 4], [-13, 8], [-17, 12]],
  [[-5, 50], [1, 51], [2, 53], [-2, 56], [-4, 59], [-6, 57], [-5, 54], [-3, 54], [-5, 51]],
  [[-24, 64], [-14, 64], [-14, 66], [-22, 66]],
  [[-85, 22], [-80, 23], [-74, 20], [-78, 20]],
  [[60, 68], [100, 75], [140, 72], [180, 66], [160, 60], [140, 50], [130, 35], [120, 25], [105, 10], [100, 5], [95, 15], [80, 10], [72, 20], [60, 25], [55, 27], [50, 30], [48, 30], [44, 38], [36, 36], [30, 41], [40, 41], [48, 42], [60, 45]],
  [[35, 28], [43, 12], [52, 16], [58, 22], [50, 30], [48, 30]],
];
let TIERRA_G = null;
const dentro = (lon, lat, pol) => { let c = false; for (let i = 0, j = pol.length - 1; i < pol.length; j = i++) { const [xi, yi] = pol[i], [xj, yj] = pol[j]; if ((yi > lat) !== (yj > lat) && lon < (xj - xi) * (lat - yi) / (yj - yi) + xi) c = !c; } return c; };
function tierraG() { const m = new Uint8Array(360 * 180); for (let la = 0; la < 180; la++) for (let lo = 0; lo < 360; lo++) { const lon = lo - 180 + 0.5, lat = 89.5 - la; if (CONT.some((p) => dentro(lon, lat, p))) m[la * 360 + lo] = 1; } return m; }
function despacho() {
  // la pared del estudio de noche (ladrillo con su luz cálida) y la mesa de nogal con sus cosas
  for (let y = 0; y < 128; y++) for (let x = 0; x < 320; x++) { const fila = Math.floor(y / 6), off = fila % 2 ? 6 : 0, junta = y % 6 === 5 || (x + off) % 12 === 11;
    const luz = Math.max(0, 1 - Math.hypot((x - 150) / 190, (y - 90) / 120)), b = mez(hex('#5a2e24'), hex('#8a4a32'), luz * 0.8 + (hh((x + off) / 12 | 0, fila, 3) - 0.5) * 0.2);
    let c = junta ? mez(b, hex('#2a1610'), 0.5) : b; if (x > 268 && y < 50) c = mez(hex('#4a2a22'), c, 0.4); R.pset(x, y, c); }
  // un cuadro con un mapa antiguo (costas, rosa de los vientos, un barquito), sin letras
  R.rect(14, 26, 74, 74, K); R.rect(15, 27, 73, 73, hex('#8a5a30')); R.rect(18, 30, 70, 70, hex('#d8c898'));
  for (let x = 18; x <= 70; x++) for (let y = 30; y <= 70; y++) if (vn(x * 0.12, y * 0.12, 8) > 0.58) R.pset(x, y, hex('#a8b878')); else if (hh(x, y, 2) < 0.05) R.pset(x, y, hex('#c8b888'));
  R.disco(56, 58, 6, hex('#8a6a4a')); R.linea(56, 50, 56, 66, hex('#5a3a22')); R.linea(48, 58, 64, 58, hex('#5a3a22')); R.disco(56, 58, 1, hex('#c84a3a'));
  // la estantería con libros (lomos sin letras, bandas doradas) y una lechuza de barro
  R.rect(250, 66, 320, 70, K); R.rect(250, 67, 320, 69, hex('#6a4026'));
  for (let k = 0; k < 9; k++) { const x = 254 + k * 7, h0 = 14 + (k * 5) % 6, col = ['#8a2a2a', '#2a4a6a', '#3a5a32', '#6a4a2a', '#5a2a4a'][k % 5]; R.rect(x, 66 - h0, x + 5, 65, K); R.rect(x + 1, 67 - h0, x + 4, 65, hex(col)); R.rect(x + 1, 70 - h0, x + 4, 70 - h0, hex('#e8b830')); }
  R.rect(250, 96, 320, 100, K); R.rect(250, 97, 320, 99, hex('#6a4026'));
  R.disco(268, 88, 7, K); R.disco(268, 88, 6, hex('#a8704a')); R.disco(265, 86, 2, hex('#f0e0a0')); R.disco(271, 86, 2, hex('#f0e0a0')); P(265, 86, K); P(271, 86, K);
  for (let k = 0; k < 5; k++) { const x = 284 + k * 7; R.rect(x, 80, x + 5, 95, K); R.rect(x + 1, 81, x + 4, 95, hex(['#2a4a6a', '#6a2a2a', '#c8a040', '#3a5a32', '#4a3a6a'][k])); }
  // la mesa de nogal en perspectiva, con vetas
  for (let y = 128; y < 180; y++) { const p = (y - 128) / 52; for (let x = 0; x < 320; x++) { const g = vn(x * 0.03, (y - 128) * 0.9 / (0.3 + p), 7), c = g > 0.62 ? hex('#6a4630') : g > 0.36 ? hex('#5a3a26') : hex('#4a2e1e'); R.pset(x, y, c); } }
  R.rect(0, 128, 319, 129, hex('#7a5638')); R.rect(0, 130, 319, 130, hex('#34200f'));
  // en la mesa: un cuaderno abierto con trazos, lápices, una lupa, papeles sueltos y la taza (su vapor se anima aparte)
  R.poligono([[18, 150], [96, 146], [100, 172], [14, 176]], K); R.poligono([[20, 151], [56, 149], [58, 173], [17, 174]], hex('#f0ece0')); R.poligono([[58, 149], [95, 147], [98, 171], [60, 173]], hex('#e8e4d8'));
  for (let k = 0; k < 6; k++) { R.linea(24, 155 + k * 3, 52, 154 + k * 3, hex('#8a8aa0')); R.linea(63, 154 + k * 3, 92, 153 + k * 3, hex('#8a8aa0')); }
  for (const [x, c] of [[108, '#d8b030'], [114, '#c84a3a'], [120, '#3a6ab8']]) { R.linea(x, 168, x + 16, 160, K); R.linea(x, 167, x + 16, 159, hex(c)); P(x + 16, 159, hex('#f0d0a0')); }
  R.poligono([[226, 150], [262, 146], [266, 160], [230, 164]], hex('#e8e0c8')); R.poligono([[236, 156], [276, 152], [278, 168], [240, 172]], hex('#f2ecdc'));
  for (let k = 0; k < 4; k++) R.linea(242, 158 + k * 3, 270, 155 + k * 3, hex('#9a9aa8'));
  R.disco(294, 164, 9, K); R.rect(285, 152, 303, 166, K); R.rect(286, 153, 302, 165, hex('#2a6a8a')); R.rect(286, 153, 302, 155, hex('#4a3020')); R.rect(303, 156, 307, 162, K); R.rect(304, 157, 306, 161, hex('#2a6a8a'));
}
const p6 = (t) => {
  horno('despacho', despacho);
  if (!TIERRA_G) TIERRA_G = tierraG();
  // el vapor de la taza
  for (let k = 0; k < 7; k++) { const v = (t * 0.45 + k / 7) % 1, x = 294 + Math.sin(t * 1.7 + k * 1.3 + v * 5) * (1 + v * 3), y = 150 - v * 18; if (tr(Math.round(x), Math.round(y), 1 - v)) P(x, y, hex('#e8e4dc')); }
  // el globo: soporte de latón, el meridiano y la esfera; gira hasta el Atlántico (λ0 de 30° E a −32°)
  const cx = 160, cy = 80, Rg = 52, l0 = (30 - 62 * tw(t, P6, SUECIA - 0.3) - 1.5 * Math.max(0, t - SUECIA)) * Math.PI / 180, f0 = 28 * Math.PI / 180;
  const LAT = hex('#c8a040'), LATS = hex('#7a5a20'), LATL = hex('#f0d080');
  sombra(cx, 148, 30); R.poligono([[cx - 26, 148], [cx + 26, 148], [cx + 18, 140], [cx - 18, 140]], K); R.poligono([[cx - 24, 147], [cx + 24, 147], [cx + 17, 141], [cx - 17, 141]], LATS); R.rect(cx - 17, 141, cx + 17, 142, LAT);
  R.rect(cx - 3, 128, cx + 3, 141, K); R.rect(cx - 2, 128, cx + 2, 140, LAT); P(cx - 1, 132, LATL);
  const sf = Math.sin(f0), cf = Math.cos(f0);
  for (let y = cy - Rg; y <= cy + Rg; y++) for (let x = cx - Rg; x <= cx + Rg; x++) {
    const X = (x - cx) / Rg, Y = (cy - y) / Rg, q = X * X + Y * Y; if (q > 1) continue; const Z = Math.sqrt(1 - q);
    const lat = Math.asin(Y * cf + Z * sf), lon = l0 + Math.atan2(X, Z * cf - Y * sf);
    let lo = ((lon * 180 / Math.PI + 540) % 360), la = 90 - lat * 180 / Math.PI; const land = TIERRA_G[Math.min(179, la | 0) * 360 + (lo | 0)];
    const latd = lat * 180 / Math.PI, lond = lo - 180;
    let c = land ? (latd > 14 && latd < 32 && lond > -17 && lond < 34 ? hex('#d8b878') : latd > 68 ? hex('#e8ecf0') : hh(lo | 0, la | 0, 3) < 0.3 ? hex('#6a9a4a') : hex('#7aa858')) : (hh(x, y, 5) < 0.12 ? hex('#3a7ab8') : hex('#2a6aa8'));
    if (!land && Math.abs(latd) > 72) c = hex('#c8d8e8');
    if (Math.abs((latd + 90) % 30) < 0.9 || Math.abs((lo + 0.5) % 30) < 0.7 * Math.min(2, 1 / Math.max(0.3, Math.cos(lat)))) c = mez(c, hex('#e8e0c0'), 0.3);
    const luz = X * -0.45 + Y * 0.45 + Z * 0.8; c = mez(c, NEGRO, Math.max(0, 0.55 - luz * 0.6)); if (luz > 0.9) c = mez(c, BLANCO, Math.min(0.3, (luz - 0.9) * 2.5));
    R.pset(x, y, c);
  }
  for (let a = 0; a < 6.3; a += 0.008) { P(cx + Math.cos(a) * (Rg + 1), cy + Math.sin(a) * (Rg + 1), K); }
  // el meridiano de latón (media vuelta por detrás a la derecha) con su eje
  for (let a = -1.9; a < 1.9; a += 0.006) { const x = cx + Math.sin(a + 0.1) * (Rg + 5), y = cy - Math.cos(a + 0.1) * (Rg + 5); P(x, y, K); P(x + 1, y, LAT); P(x + 2, y, LATS); P(x + 3, y, K); }
  // el punto de cada sitio: se enciende cuando la voz lo nombra (rojo, con su halo y una onda que se abre)
  const proy = (lon, lat) => { const l = lon * Math.PI / 180 - l0, f = lat * Math.PI / 180, cc = sf * Math.sin(f) + cf * Math.cos(f) * Math.cos(l); return cc < 0.1 ? null : [cx + Rg * Math.cos(f) * Math.sin(l), cy - Rg * (cf * Math.sin(f) - sf * Math.cos(f) * Math.cos(l))]; };
  for (const [lon, lat, ti] of [[17.6, 59.9, SUECIA], [-79.3, 25.7, BAHAMAS], [-11.4, 21.1, SAHARA]]) { const v = t - ti; if (v < 0) continue; const p = proy(lon, lat); if (!p) continue; const [x, y] = p.map(Math.round);
    const r = (v * 22) % 22; if (v < 2.2) for (let a = 0; a < 6.3; a += 0.1) if (tr(Math.round(a * 10), 1, 1 - r / 22)) P(x + Math.cos(a) * r, y + Math.sin(a) * r, hex('#ffd070'));
    const pul = Math.sin(t * 6 + ti) > 0; R.disco(x, y, 4, K); R.disco(x, y, 3, pul ? hex('#ff4a3a') : hex('#d82a2a')); P(x - 1, y - 1, hex('#ffd0c0')); }
};

// ── 7 · la mesa del estudio: la pecera; la maqueta baja un poco (GAG 7) ───────────────────────────────────────
const p7 = (t) => {
  const o = { camara: 'mesa', sin: ['lupa'] }; T.estudio(R, t, o);
  const hunde = 0.1 * tw(t, MISTERIO, MISTERIO + 1.1);
  T.c_pecera(R, 142, 146, t, { escala: 2, hunde, glu: t > MISTERIO && t < MISTERIO + 1.6 ? 1 : 0 });
  const lupa = t > BUSCA - 0.5 && t < MISTERIO - 0.1, sorp = t > MISTERIO && t < MISTERIO + 1.4;
  const a = atom(218, 150, t, { s: 2, dir: -1, pose: lupa ? 'sostiene' : sorp ? 'brazos' : t > GRIEGA - 0.2 && t < BUSCA - 0.5 ? 'senala' : t > MISTERIO + 1.4 ? 'piensa' : 'quieto', cara: sorp ? 'sorpresa' : lupa ? 'normal' : 'sonrisa' });
  if (lupa && a && a.mano) T.AT.lupa(R, a.mano[0], a.mano[1], 2, -1);
  else T.c_lupa(R, 250, 162, 2);
};

// ── 8 · INSERTO (fondo local): la ciudad de los anillos de noche desde la colina; queda una luz ──────────────────
const C8 = [166, 130], RX8 = [146, 126, 112, 90, 76, 52, 40, 18], FL8 = 0.3, HOR8 = 90;
// el anillo de cada distancia d (0 la isla del centro; impares, agua)
const anillo8 = (d) => { for (let k = RX8.length - 1; k >= 0; k--) if (d <= RX8[k]) return RX8.length - 1 - k; return -1; };
function noche8() {
  const [cx, cy] = C8;
  // el cielo de noche tramado y la vía láctea en diagonal
  for (let y = 0; y < HOR8; y++) for (let x = 0; x < 320; x++) { const v = y / HOR8, a = mez(hex('#0a0e24'), hex('#1a2448'), v), b = mez(hex('#141a3a'), hex('#2a3460'), v), vl = Math.exp(-(((x * 0.4 - y + 10) / 24) ** 2)) * vn(x * 0.06, y * 0.06, 4);
    let c = tr(x, y, v) ? b : a; if (vl > 0.25 && tr(x, y, vl) && !(x > 270 && y < 50)) c = mez(c, hex('#6a6a98'), 0.35); R.pset(x, y, c); }
  // los montes del norte en silueta, con el filo que toca la luna
  for (let x = 0; x < 320; x++) { const m = 16 * Math.max(0, Math.sin(x / 210 * Math.PI)) + 5 * Math.sin(x * 0.11) * Math.sin(x * 0.037) + (x > 230 ? 3 : 0); const top = Math.round(HOR8 - 2 - Math.max(0, m));
    for (let y = top; y < HOR8; y++) R.pset(x, y, y === top ? hex('#3a4670') : hh(x >> 1, y >> 1, 12) < 0.3 ? hex('#141a30') : hex('#10162a')); }
  // la llanura y la costa; el mar se ve detrás de la ciudad, a los lados
  for (let y = HOR8; y < 180; y++) for (let x = 0; x < 320; x++) { const mar = y < 104 && (x < 40 || x > 292); R.pset(x, y, mar ? (tr(x, y, 0.4) ? hex('#1a2a4a') : hex('#14223e')) : hh(x >> 1, y >> 1, 6) < 0.3 ? hex('#1e2a24') : hh(x, y, 16) < 0.05 ? hex('#2e3a30') : hex('#18221c')); }
  // los anillos: tierra con casas (tejados claros a la luna, lados oscuros, árboles) y agua con su trama
  for (let y = 80; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot(x - cx, (y - cy) / FL8), i = anillo8(d); if (i < 0) continue;
    let c;
    if (i % 2 === 1) c = hh(x, y, 7) < 0.15 ? hex('#2a4a78') : tr(x, y, 0.3) ? hex('#1e3a64') : hex('#1a3458');
    else { const q = hh(x >> 1, y, 8 + i), arb = vn(x * 0.2, y * 0.5, i) > 0.72; c = arb ? hex('#1a2e22') : q < 0.28 ? hex('#6a6878') : q < 0.42 ? hex('#3a3846') : q < 0.5 ? hex('#7a5a4a') : hex('#24242e'); }
    R.pset(x, y, c); }
  // las murallas en el filo de cada anillo de tierra: bronce fuera, estaño en medio, oricalco dentro
  for (const [r, col] of [[RX8[0], '#8a6a3a'], [RX8[2], '#8a6a3a'], [RX8[3], '#8a8c94'], [RX8[4], '#8a8c94'], [RX8[5], '#b0583a'], [RX8[6], '#b0583a']]) for (let a = 0; a < 6.283; a += 0.004) { const x = Math.round(cx + Math.cos(a) * r), y = Math.round(cy + Math.sin(a) * r * FL8); if (y >= 80) { R.pset(x, y, hex(col)); if (Math.sin(a) > 0) R.pset(x, y + 1, mez(hex(col), NEGRO, 0.5)); } }
  // el canal recto hasta el mar, por detrás (hacia el norte), con su puente
  for (let y = cy - 6; y >= 100; y--) for (let x = cx - 2; x <= cx + 2; x++) R.pset(x, y, Math.abs(x - cx) === 2 ? hex('#5a5a6a') : hex('#22406a'));
  // la colina de delante con su hierba, y dos cipreses en silueta a la izquierda y un pino a la derecha
  for (let x = 0; x < 320; x++) { const top = Math.round(170 - 26 * Math.exp(-(((x - 20) / 70) ** 2)) - 20 * Math.exp(-(((x - 320) / 60) ** 2))); for (let y = top; y < 180; y++) R.pset(x, y, hh(x, y, 9) < 0.2 ? hex('#0e1612') : hex('#0a100c')); }
  for (const [x0, alto, base] of [[16, 70, 150], [32, 52, 154]]) for (let y = 0; y < alto; y++) { const w = Math.round(6 * Math.sin((y + 3) / alto * Math.PI * 0.92)); for (let x = -w; x <= w; x++) R.pset(x0 + x, base - y, x === -w ? hex('#1e2a26') : hh(x, y, 3) < 0.2 ? hex('#141e18') : hex('#0a120e')); }
  R.rect(300, 120, 303, 160, hex('#0a0f0c')); for (let k = 0; k < 40; k++) { const a = hh(k, 1, 33) * 3.14, r = hh(k, 2, 33) * 22; R.disco(Math.round(300 + Math.cos(a) * r * 1.2 - 4), Math.round(116 - Math.sin(a) * r * 0.5), 3, hex('#0c140f')); }
}
const p8 = (t) => {
  horno('noche8', noche8);
  const [cx, cy] = C8;
  // las estrellas que titilan, la luna con su halo y su camino en el mar, nubes que le pasan por delante; una fugaz
  for (let k = 0; k < 90; k++) { const x = hh(k, 1, 41) * 320, y = hh(k, 2, 41) * 74; if ((x > 276 && y < 46) || (x < 172 && y < 22)) continue; const b = Math.sin(t * (1.5 + hh(k, 3, 41) * 3) + k); if (b > -0.4) P(x, y, b > 0.7 ? BLANCO : hex('#a8b0d8')); }
  for (let r = 15; r > 8; r--) for (let a = 0; a < 6.3; a += 0.05) if (tr(Math.round(a * 20), r, 0.25)) P(236 + Math.cos(a) * r, 46 + Math.sin(a) * r, hex('#4a5a8a'));
  R.disco(236, 46, 7, hex('#f0ecd8')); R.disco(234, 44, 2, hex('#d0ccb8')); R.disco(239, 49, 1, hex('#d0ccb8'));
  for (let y = 92; y < 104; y++) for (let x = 293; x < 320; x++) if (Math.sin(x * 0.7 + y * 2 + t * 3) > 0.5) P(x, y, hex('#8a9ac8'));
  nubes(t, 40, 52, 2, 4, [hex('#1a2040'), hex('#2a3458'), hex('#4a5478')], 7, 34); nubes(t, 58, 74, 3, 7, [hex('#141a34'), hex('#222a4a'), hex('#38406a')], 8, 24);
  const fz = tramo(t, P8 + 1.6, P8 + 2.3); if (fz > 0 && fz < 1) for (let i = 0; i < 10; i++) P(180 + fz * 60 - i * 2, 28 + fz * 16 - i, mez(hex('#e8ecff'), hex('#1a2448'), i / 10));
  // el agua de los anillos refleja la luna con destellos que tiemblan
  for (let k = 0; k < 40; k++) { const a = hh(k, 1, 81) * 6.28, ring = [1, 3, 5][k % 3], r = (RX8[RX8.length - 1 - ring] + RX8[RX8.length - 2 - ring]) / 2 + (hh(k, 2, 81) - 0.5) * 6; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * FL8; if (Math.sin(t * 3 + k * 1.7) > 0.5) { P(x, y, hex('#8a9ac8')); P(x + 1, y, hex('#5a6a98')); } }
  // LAS LUCES de las casas: se encienden una a una (de fuera adentro) mientras dice «one by one» y se apagan en «for the
  // end», todas menos la del templo
  const N = 64;
  for (let k = 0; k < N; k++) { const ring = [0, 2, 4][k % 3], r0 = RX8[RX8.length - 1 - ring], r1 = RX8[RX8.length - 2 - ring], r = r1 + 2 + hh(k, 1, 51) * (r0 - r1 - 4), a = hh(k, 2, 51) * 6.28, x = Math.round(cx + Math.cos(a) * r), y = Math.round(cy + Math.sin(a) * r * FL8);
    const ord = (k % 3) * (N / 3) + Math.floor(k / 3), on = P8 + 0.2 + (ord / N) * (UNA + 0.9 - P8), off = PREGUNTA + (1 - (k % 3) / 3) * 0.25 + hh(k, 3, 51) * (FINAL - PREGUNTA - 0.35); if (t < on || t > off) continue;
    const c = Math.sin(t * 4 + k) > 0.85 ? hex('#fff0a0') : hex('#ffc860'); P(x, y, c); P(x + 1, y, c); PM(x, y - 1, hex('#ffc860'), 0.45); PM(x + 1, y - 1, hex('#ffc860'), 0.3); PM(x, y + 1, hex('#ffc860'), 0.3); }
  // el templo en su isla, con su luz que nunca se apaga (más fuerte al final)
  const tx = cx, ty = cy - 3, fuerte = 0.45 + 0.55 * tw(t, FINAL - 0.3, FINAL + 0.4);
  for (let r = Math.round(6 + fuerte * 12); r > 0; r--) for (let a = 0; a < 6.3; a += 0.08) if (tr(Math.round(a * 12), r, (1 - r / 19) * fuerte * 0.9)) P(tx + Math.cos(a) * r * 1.3, ty - 2 + Math.sin(a) * r * 0.7, hex('#ffd070'));
  R.rect(tx - 9, ty, tx + 9, ty + 2, hex('#8a8494')); for (let c = -8; c <= 8; c += 4) R.rect(tx + c, ty - 6, tx + c, ty - 1, hex('#c8c4d0')); R.rect(tx - 9, ty - 7, tx + 9, ty - 7, hex('#e8b830'));
  R.poligono([[tx - 10, ty - 7], [tx + 10, ty - 7], [tx, ty - 13]], hex('#c89a30')); R.linea(tx - 10, ty - 7, tx, ty - 13, hex('#fff0a0'));
  R.rect(tx - 2, ty - 5, tx + 1, ty - 1, hex('#fff0a0')); P(tx, ty - 3, BLANCO);
  // una barca con su farol da la vuelta por el anillo de agua de en medio
  const ab = 1.2 + t * 0.35, rb = (RX8[3] + RX8[4]) / 2, bx = Math.round(cx + Math.cos(ab) * rb), by = Math.round(cy + Math.sin(ab) * rb * FL8); R.rect(bx - 3, by, bx + 3, by + 1, K); P(bx, by - 1, hex('#6a4a2a')); if (Math.sin(t * 8) > -0.5) P(bx, by - 2, hex('#ffd070'));
  // la hierba de la colina se mece; la lechuza del pino parpadea y gira la cabeza; luciérnagas
  for (let x = 0; x < 320; x += 3) { const top = Math.round(170 - 26 * Math.exp(-(((x - 20) / 70) ** 2)) - 20 * Math.exp(-(((x - 320) / 60) ** 2))), s = Math.round(Math.sin(t * 2 + x * 0.2) * 1.5); R.linea(x, top, x + s, top - 3 - (x % 2), hex('#16221a')); }
  const ox = 290, oy = 118; R.rect(ox - 3, oy - 7, ox + 3, oy, K); R.rect(ox - 2, oy - 6, ox + 2, oy - 1, hex('#4a3a2a')); P(ox - 3, oy - 8, K); P(ox + 3, oy - 8, K);
  const mira = Math.sin(t * 0.8) > 0 ? 0 : 1, parp = (t % 3.2) < 0.15; for (const ex of [ox - 1 + mira, ox + 1 + mira]) P(ex, oy - 5, parp ? hex('#4a3a2a') : hex('#ffd040'));
  for (let k = 0; k < 7; k++) { const x = 20 + hh(k, 1, 71) * 110 + Math.sin(t * 0.7 + k) * 10, y = 148 + hh(k, 2, 71) * 26 + Math.cos(t * 0.9 + k) * 4; if (Math.sin(t * 3 + k * 2) > 0.2) { P(x, y, hex('#d8f070')); PM(x + 1, y, hex('#d8f070'), 0.4); } }
  vineta(t);
};

// ── 9 · el estudio: Atom junto a la pecera con la pregunta; las pistas en la pizarra ────────────────────────────
const TIZA = hex('#e8ecdc');
const tiza = (x0, y0, x1, y1) => { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0))); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; if (hh(Math.round(x), Math.round(y), 13) > 0.18) R.pset(Math.round(x), Math.round(y), TIZA); } };
const elipseT = (cx, cy, rx, ry, p = 1) => { const n = Math.round((rx + ry) * 4 * p); for (let k = 0; k <= n; k++) { const a = k / ((rx + ry) * 4) * 6.28; const x = Math.round(cx + Math.cos(a) * rx), y = Math.round(cy + Math.sin(a) * ry); if (hh(x, y, 13) > 0.18) R.pset(x, y, TIZA); } };
const pizarra9 = (t) => (R2, t2, r) => {
  // la isla de los anillos en el centro (ya estaba), y las pistas que salen alrededor, una a una, unidas con una raya
  elipseT(158, 54, 14, 9); elipseT(158, 54, 9, 6); elipseT(158, 54, 4, 2.5); tiza(172, 54, 180, 54);
  const pista = [
    [DEJA, 128, 40, () => { tiza(124, 34, 132, 34); tiza(124, 34, 122, 42); tiza(132, 34, 134, 42); tiza(122, 42, 134, 42); tiza(126, 34, 128, 30); tiza(130, 34, 128, 30); }],        // el cristal
    [DEJA + 0.35, 188, 40, () => { elipseT(188, 42, 5, 4); tiza(185, 36, 191, 36); tiza(186, 36, 186, 38); tiza(190, 36, 190, 38); tiza(184, 46, 192, 46); }],                        // la vasija
    [DEJA + 0.7, 128, 76, () => { tiza(122, 78, 134, 78); tiza(124, 74, 136, 74); tiza(122, 78, 124, 74); tiza(134, 78, 136, 74); tiza(122, 78, 122, 80); tiza(134, 78, 134, 80); tiza(122, 80, 134, 80); }],   // el lingote
    [PISTAS, 188, 76, () => { tiza(181, 70, 195, 70); tiza(181, 82, 195, 82); tiza(181, 70, 181, 82); tiza(195, 70, 195, 82); elipseT(188, 76, 4, 3); tiza(188, 79, 188, 84); tiza(186, 82, 188, 84); tiza(190, 82, 188, 84); }],   // el mapa al revés
  ];
  for (const [ti, x, y, dib] of pista) { if (t < ti) continue; dib(); const u = tramo(t, ti, ti + 0.3); tiza(158 + (x - 158) * 0.3, 54 + (y - 54) * 0.3, 158 + (x - 158) * (0.3 + 0.4 * u), 54 + (y - 54) * (0.3 + 0.4 * u)); }
};
const p9 = (t) => {
  const o = { sin: ['cerebro', 'cesta'], pizarra: pizarra9(t) }; T.estudio(R, t, o);
  T.c_pecera(R, 245, 134, t, { escala: 0.8, hunde: 0.1 });
  // Atom va de la pizarra a la pecera, se encoge de hombros en «never have existed» y se queda pensando
  const ua = tw(t, P9 + 0.1, NUNCA - 0.1), xa = Math.round(lerp(150, 214, ua)), encoge = t > NUNCA && t < EXISTIO + 0.6;
  atom(xa, 160, t, { s: 1.3, dir: ua < 1 ? 1 : t > DETRAS ? -1 : 1, pose: ua > 0 && ua < 1 ? 'camina' : encoge ? 'brazos' : t > DEJA && t < PISTAS ? 'senala' : t > PISTAS ? 'piensa' : 'quieto', cara: encoge ? 'sorpresa' : t > DETRAS ? 'guino' : 'normal' });
  if (t > DETRAS) { const s = Math.min(1, (t - DETRAS) / 0.2), y = Math.round(110 - 6 * s); R.icono('?', xa - 7, y, hex('#ffd040'), K, 3); }
  T.estudioDelante(R, t, o);
};

T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9]], {
  año: (t) => (t < P6 ? -360 : 2026),
  efectos: [
    [⟨2.0⟩, 'ola'], [UPSIDE, 'trueno'], [P2 + 0.3, 'pajaros'], [BC, 'pasos'], [P3 + 0.6, 'lapiz'],
    [P4 + 0.4, 'lapiz'], [ISLA + 0.05, 'brillo'], [ANILLOS, 'brillo'], [HUNDE, 'ola'],
    [SUECIA, 'pop'], [BAHAMAS, 'pop'], [SAHARA, 'pop'], [MISTERIO + 0.05, 'burbujas'],
    [FINAL, 'campana'], [DEJA, 'lapiz'], [DETRAS + 0.05, 'pop'],
  ],
});
'''))
