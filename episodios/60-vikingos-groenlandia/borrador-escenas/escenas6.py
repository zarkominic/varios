E = {}
E['vg-egede'] = ('La que nunca estuvo al este', '''// VG-EGEDE (frases 17–19), cartela «1721». Quince planos; Egede, siempre de negro con golilla; Atom, con su capucha:
//  1. Noruega: Egede, a la luz de la vela, habla de ellos; la nube de lo que piensa crece (la iglesia y dos que saludan) y
//     Gertrud le deja una taza que no mira;
//  2. el mapa: su dedo baja por la costa y rodea el este; en «still there» la tinta pinta allí dos casitas con humo y en
//     «cut off» las cierra una barrera de hielo;
//  3. 1721: la familia salta del bote, uno tras otro; en «to find them» él busca con el catalejo;
//  4. el campamento: el cazador inuit señala los muros viejos y ellos se vuelven; el niño inuit le da un pez al hijo; en
//     «ruins» la luz recorre las piedras y vuelve a dibujar el tejado que tuvieron;
//  5. 1723: el bote baja hacia el sur; Egede coteja su mapa y señala; Atom, vigía en la proa, saluda a la foca;
//  6. la iglesia sin techo: en «the wedding» se ven un momento los novios en la puerta; Egede llega y toca el muro;
//  7. dentro, donde estuvieron los novios: mira la luz, mira el mapa y marca una cruz en el oeste; Atom mira la hierba;
//  8. GAG 8: Egede señala las montañas de hielo (allí late una luz fantasma) y Atom, detrás, señala el suelo a saltos;
//     nadie lo mira;
//  9. lo que imagina: colonos que le saludan en un valle verde; en «until the day he died» se deshacen en vaho;
// 10. los caballos: uno baja de la barcaza, ve la pared, se da la vuelta y se lleva al soldado; otro mira a Atom;
// 11. arriba: tres hombres contra el viento; llegan, miran a un lado y a otro, y a uno se le vuela el sombrero;
// 12. 1829: Graah en el umiak; las remeras reman y él busca con el catalejo a lo largo de los acantilados;
// 13. la playa vacía: Graah barre la costa y baja el catalejo; Atom levanta una piedra y solo sale un cangrejo;
// 14. la maqueta: en «mistake» la luz fantasma del este se apaga; en «both colonies» brillan las dos del oeste (golpe);
// 15. Atom señala: los dos meridianos y la flecha; la Oriental, solo un poco más a la derecha. Se da una palmada y la
//     capucha le cae sobre los ojos.''', r'''
import { TIERRA } from '/atomo/plato/escenas/geo-ov.js';
const COSTA = TIERRA.find((v) => v.length === 82);
const AJ_T = {"pastor": [[0.0, 0.0], [0.041, 0.0223], [0.074, 0.0742], [0.092, 0.0808], [0.104, 0.1245], [0.109, 0.1319], [0.135, 0.1459], [0.165, 0.1921], [0.178, 0.2028], [0.211, 0.2506], [0.285, 0.3017], [0.324, 0.3586], [0.332, 0.3833], [0.37, 0.4081], [0.384, 0.4229], [0.414, 0.4394], [0.445, 0.4707], [0.492, 0.5004], [0.53, 0.5458], [0.559, 0.568], [0.58, 0.5911], [0.604, 0.6068], [0.652, 0.6472], [0.7, 0.6991], [0.729, 0.7172], [0.753, 0.7428], [0.807, 0.7865], [0.836, 0.8178], [0.887, 0.8549], [0.903, 0.8796], [0.917, 0.906], [0.938, 0.9192], [0.981, 0.9662], [1.0, 1.0]], "ruinas": [[0.0, 0.0], [0.025, 0.017], [0.048, 0.0459], [0.071, 0.0637], [0.086, 0.0841], [0.094, 0.1011], [0.107, 0.1164], [0.117, 0.1368], [0.181, 0.1776], [0.237, 0.2362], [0.286, 0.2966], [0.354, 0.3323], [0.361, 0.3467], [0.391, 0.3705], [0.421, 0.4147], [0.449, 0.4427], [0.489, 0.4716], [0.527, 0.5549], [0.538, 0.5719], [0.559, 0.5864], [0.583, 0.6178], [0.604, 0.6356], [0.628, 0.6654], [0.689, 0.7028], [0.755, 0.7665], [0.79, 0.809], [0.86, 0.8625], [0.907, 0.9144], [0.93, 0.9288], [0.979, 0.9713], [0.987, 0.979], [1.0, 1.0]], "fijate": [[0.0, 0.0], [0.048, 0.0257], [0.06, 0.0417], [0.11, 0.0862], [0.174, 0.1509], [0.215, 0.1794], [0.229, 0.1947], [0.237, 0.2121], [0.278, 0.2406], [0.29, 0.258], [0.313, 0.2802], [0.327, 0.3038], [0.347, 0.324], [0.374, 0.3803], [0.379, 0.4012], [0.429, 0.438], [0.505, 0.5145], [0.512, 0.5291], [0.529, 0.5451], [0.575, 0.5778], [0.582, 0.5896], [0.638, 0.6341], [0.647, 0.648], [0.672, 0.6647], [0.719, 0.7141], [0.801, 0.7787], [0.826, 0.8086], [0.835, 0.8316], [0.862, 0.8531], [0.879, 0.8802], [0.906, 0.9011], [0.935, 0.9393], [0.955, 0.9567], [0.971, 0.9616], [0.989, 0.9741], [1.0, 1.0]]}, AJ = (m, x) => { const t = AJ_T[m], n = t.length - 1; if (x <= t[0][0]) return t[0][1] + x - t[0][0]; for (let i = 0; i < n; i++) if (x <= t[i + 1][0]) return t[i][1] + (t[i + 1][1] - t[i][1]) * (x - t[i][0]) / (t[i + 1][0] - t[i][0]); return t[n][1] + x - t[n][0]; };   // estimado → voz real (ajustar-cortes.py)
const a = (f) => en('pastor', AJ('pastor', f)), b = (f) => en('ruinas', AJ('ruinas', f)), c = (f) => en('fijate', AJ('fijate', f));
const P2 = a(0.285), P3 = a(0.522), P4 = a(0.745), P5 = a(1.003), P6 = b(0.137), P7 = b(0.296), P8 = b(0.527), P9 = b(0.79), P10 = c(-0.006), P11 = c(0.229), P12 = c(0.374), P13 = c(0.505), P14 = c(0.638), P15 = c(0.826), FIN = E.duracion;
const K = T.C.k, RD = Math.round, cl = (v, i = 0, s = 1) => Math.max(i, Math.min(s, v));
const suave = (t, i, f) => { const u = cl((t - i) / (f - i)); return u * u * (3 - 2 * u); };
const mez = (p, q, u) => { const f = (d) => RD(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return ((255 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const pon = (x, y, col, u = 1) => { x = RD(x); y = RD(y); if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, u >= 1 ? col : mez(R.pget(x, y), col, u)); };
const azar = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], um = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const sombra = (x, y, w = 7, u = 0.36) => { for (let i = -w; i <= w; i++) for (let j = 0; j < 2; j++) if (Math.abs(i) < w - j * 2) pon(x + i, y + j, K, u); };
const charla = (t, v = 7) => Math.sin(t * v) > 0;
// un actor quieto en su sitio, con la sombra pegada a los pies
const act = (def, x, y, t, o = {}) => { x = RD(x); y = RD(y); if (o.sombra !== false) sombra(x + 7, y, 7, o.salto ? 0.2 : 0.36); return R.actor(def, x, y, t, o); };
// alguien que recorre un camino [[t, x], …] y mira hacia donde va; parado, hace lo que digan las opciones
const va = (def, cam, y, t, o = {}) => {
  let x = cam[0][1], anda = false, dir = o.dir ?? 1;
  for (let k = 1; k < cam.length; k++) { const [t0, x0] = cam[k - 1], [t1, x1] = cam[k]; if (t >= t1) x = x1; else if (t > t0) { x = lerp(x0, x1, (t - t0) / (t1 - t0)); if (x1 !== x0) { anda = true; dir = o.atras ? -Math.sign(x1 - x0) : Math.sign(x1 - x0); } break; } else break; }
  x = RD(x); const Y = RD(typeof y === 'function' ? y(x) : y); if (x < -20 || x > 322) return { x, y: Y, dir, anda, mano: [x, Y - 9] };
  const r = act(def, x, Y, t, { ...o, dir, anda, salto: anda ? 0 : o.salto, dedo: anda ? false : o.dedo });
  return { x, y: Y, dir, anda, mano: r.mano };
};
const atom = (x, y, t, o = {}) => { if (o.sombra !== false) sombra(x, y, 6 * (o.s ?? 1), o.alto ? 0.2 : 0.36); return T.j_atomCapucha(R, x, y - (o.alto ?? 0), t, o); };
const gag = (pieza, x, y, t, o = {}) => T.c_gagVG(R, RD(x), RD(y), t, { pieza, ...o });
// lo que pinta() pone, a medias con el fondo y teñido: un recuerdo
const fantasma = (pinta, u, col, tinte = 0.55) => { if (u <= 0) return; const antes = R.buf.slice(); pinta(); const B = R.buf; for (let i = 0; i < 57600; i++) if (B[i] !== antes[i]) B[i] = mez(antes[i], mez(B[i], col, tinte), u); };
const destello = (x, y, u, col = hex('#fff4c0'), L = 5) => { if (u <= 0 || u >= 1) return; const l = Math.sin(u * Math.PI) * L; for (let r = 0; r <= l; r++) for (const [i, j] of [[r, 0], [-r, 0], [0, r], [0, -r]]) pon(x + i, y + j, col, 1 - r / (L + 2)); };
const ORO = hex('#ffd76a'), OROL = hex('#fff4c0');

// ── 1 · el despacho: lo que piensa ──
const nube1 = (t, u) => {
  if (u <= 0) return; const cx = 158, cy = 64, B0 = [[-27, 4, 15], [-13, -8, 17], [8, -9, 18], [26, 1, 16], [12, 9, 16], [-12, 10, 16]], sw = (k) => Math.sin(t * 1.3 + k * 1.7) * 1.1;
  const den = (x, y, m) => B0.some(([i, j, r], k) => Math.hypot(x - cx - i * u, y - cy - j * u - sw(k)) < r * u + m);
  for (let y = 34; y < 96; y++) for (let x = 108; x < 208; x++) {
    if (!den(x, y, 1)) continue; if (!den(x, y, 0)) { pon(x, y, K); continue; }
    if (!den(x, y, -3)) { pon(x, y, hex(y > cy + 8 ? '#a8b4d0' : y > cy - 6 ? '#d4dcee' : '#ffffff')); continue; }
    const v = y - (cy - 20) + um(x, y) * 5; pon(x, y, y < cy + 4 ? hex(v < 8 ? '#7ec0ea' : v < 17 ? '#a4d6f2' : '#cfecf8') : y < cy + 8 ? hex((x + RD(t * 5)) % 7 < 2 ? '#8ad0ec' : '#4a94c4') : hex((x * 5 + y * 3) % 11 < 2 ? '#a4d468' : (x + y * 2) % 7 < 2 ? '#5a9444' : '#76b454')); }
  if (u < 0.75) return;
  // los montes, la iglesia con su tejado y su ventana encendida
  for (const [mx, h0] of [[134, 9], [176, 12], [188, 8]]) for (let j = 0; j < h0; j++) for (let i = -j; i <= j; i++) if (den(mx + i, cy + 4 - h0 + j, -4)) pon(mx + i, cy + 4 - h0 + j, hex(j < 3 ? '#ffffff' : i < 0 ? '#8c9cc0' : '#6a7aa4'));
  const X = 148, Y = 78; for (let j = 0; j < 12; j++) for (let i = 0; i < 24; i++) pon(X + i, Y - 11 + j, i === 0 || i === 23 || j === 11 ? K : hex((i + (j >> 1) * 3) % 6 === 0 || j % 4 === 3 ? '#7c7e90' : '#b4b6c4'));
  for (let j = 0; j < 9; j++) for (let i = -1 - j * 0.15; i < 25 + j * 0.15; i++) { const w = 6 - j * 0.7; if (i > w - 1 && i < 24 - w + 1) pon(X + i, Y - 20 + j, i < w || i > 24 - w || j === 0 ? K : hex(j % 3 === 2 ? '#5a7a3a' : '#7ca44c')); }
  R.rect(X + 10, Y - 7, X + 14, Y - 1, K); R.rect(X + 11, Y - 6, X + 13, Y - 1, hex(Math.sin(t * 5) > -0.4 ? '#ffd76a' : '#ffb84a'));
  // dos que saludan
  for (const [x, C1, H1, k] of [[136, '#4a78c0', '#e0a050', 0], [180, '#d04a3a', '#8a4a24', 1]]) { const y = Y + 3, up = Math.sin(t * 7 + k * 2) > 0; R.rect(x - 1, y - 12, x + 5, y, K); R.rect(x, y - 11, x + 4, y - 9, hex(H1)); R.rect(x, y - 9, x + 4, y - 7, hex('#f6c290')); pon(x + 1, y - 8, K); pon(x + 3, y - 8, K); R.rect(x, y - 6, x + 4, y - 2, hex(C1)); pon(x + 1, y - 1, hex('#5a3820')); pon(x + 3, y - 1, hex('#5a3820')); for (const s of [-1, 1]) { const q = x + 2 + s * 4; for (let j = 0; j < 4; j++) pon(q + (up ? s : 0), y - 6 - j, j > 2 ? hex('#f6c290') : hex(C1)); } }
};
const piensa1 = a(0.115), taza1 = a(0.2);
const p1 = (t) => {
  const o = { encuadre: 'gabinete' }, g = T.egede(R, t, o);
  const u = suave(t, piensa1, piensa1 + 0.9);
  nube1(t, u);
  for (const [x, y, r, q] of [[166, 104, 2, 0.1], [163, 97, 3, 0.35]]) if (u > q) { R.disco(x, RD(y + Math.sin(t * 2 + r)), r + 1, K); R.disco(x, RD(y + Math.sin(t * 2 + r)), r, hex('#eef2fa')); }
  const habla = t > a(0.212);
  R.actor(EL.egedeVG, g.detras[0], g.detras[1], t, { dir: habla || t < a(0.06) ? -1 : 1, habla: habla && charla(t, 8), sonrisa: t > piensa1 && !habla, dedo: t > a(0.05) && t < a(0.16) || habla });
  T.egedeDelante(R, t, o);
  const m = va(EL.gertrudVG, [[a(0.02), -16], [a(0.165), 97], [a(0.262), 97], [a(0.36), 60]], 158, t, { dir: 1, sostiene: t < taza1 ? [118, 143] : false, habla: t > taza1 + 0.1 && !habla && charla(t), sonrisa: habla });
  const [tx, ty] = t < taza1 - 0.3 ? [m.mano[0] + 3, m.mano[1] + 2] : [lerp(m.mano[0] + 3, 128, suave(t, taza1 - 0.3, taza1)), lerp(m.mano[1] + 2, 139, suave(t, taza1 - 0.3, taza1))];
  const x = RD(tx), y = RD(ty); if (x > -4) { R.rect(x - 4, y - 7, x + 3, y, K); R.rect(x - 3, y - 6, x + 2, y - 1, hex('#e8eef6')); R.rect(x - 3, y - 4, x + 2, y - 3, hex('#4a78c0')); R.rect(x + 1, y - 6, x + 2, y - 1, hex('#b8c4d8')); pon(x + 4, y - 5, K); pon(x + 5, y - 4, K); pon(x + 4, y - 2, K);
    for (let k = 0; k < 9; k++) { const v = (t * 0.7 + k / 9) % 1; pon(x - 1 + Math.sin(v * 7 + t * 2) * 1.8, y - 8 - v * 12, hex('#ffffff'), 0.65 * (1 - v)); } }
};

// ── 2 · el mapa y su dedo ──
const alli = a(0.378), hielo2 = a(0.445);
const p2 = (t) => {
  const e = suave(t, a(0.345), a(0.4)), o = { encuadre: 'gabinete', camara: 'cerca', oeste: 1, este: e }, g = T.egede(R, t, o);
  const TI = hex('#6a1c22'), TS = hex('#3a1420'), CR = hex('#fff0c0');
  // las casitas de tinta con su humo y dos que saludan, dentro de la costa
  const casa = (x, y, u) => { if (u <= 0) return; const n = RD(19 * u); for (let i = 0; i < n; i++) for (let j = 0; j < 13; j++) { const tj = Math.abs(i - 9) - 2 - j * 1.35; if (j < 6 && tj > 0) continue; const bo = j === 12 || j === 6 || (j > 6 && (i === 1 || i === 17)) || (j < 6 && tj > -1.4) || j === 0; if (j > 6 && (i < 1 || i > 17)) continue; pon(x + i, y - 12 + j, bo ? TS : j < 6 ? hex((i + j) % 4 ? '#c8685a' : '#a84a44') : i > 6 && i < 12 && j > 7 ? hex(Math.sin(t * 6 + x) > -0.5 ? '#ffb83a' : '#ff9a2a') : CR); }
    if (u > 0.9) for (let k = 0; k < 22; k++) { const v = (t * 0.45 + k / 22) % 1; for (const q of [0, 1]) pon(x + 13 + Math.sin(v * 8 + x) * 2.4 + v * 5 + q, y - 13 - v * 17, TS, 0.8 * (1 - v)); } };
  const c1 = suave(t, alli, alli + 0.5), c2 = suave(t, alli + 0.35, alli + 0.85);
  casa(152, 103, c1); casa(176, 90, c2);
  for (const [x, y, k, col] of [[158, 117, 0, '#3e6a9a'], [180, 106, 1, '#a8433a']]) if (c2 > 0.6) { const up = Math.sin(t * 8 + k * 2) > 0 ? 1 : 0; R.rect(x - 2, y - 11, x + 2, y - 7, TS); R.rect(x - 1, y - 10, x + 1, y - 8, CR); R.rect(x - 2, y - 6, x + 2, y - 2, TS); R.rect(x - 1, y - 6, x + 1, y - 3, hex(col)); R.rect(x - 1, y - 1, x - 1, y, TS); R.rect(x + 1, y - 1, x + 1, y, TS); for (const q of [-1, 1]) { pon(x + q * 3, y - 6 - up, TS); pon(x + q * 4, y - 7 - up * 2, TS); pon(x + q * 4, y - 8 - up * 2, TS); } }
  // la barrera de hielo que las cierra por el mar, témpano a témpano
  for (let k = 0; k < 9; k++) { const q = k / 8, x = 221 - 38 * q ** 1.7 + (k % 2 ? 4 : -3), y = 60 + 100 * q, u = suave(t, hielo2 + k * 0.11, hielo2 + k * 0.11 + 0.28); if (u <= 0) continue; const W = 8 + azar(k) * 4, H1 = RD((6 + azar(k, 1) * 5) * u), inc = (azar(k, 2) - 0.5) * 6;
    for (let j = 0; j <= H1; j++) { const v = j / H1, iz = -W * (0.55 + 0.45 * v) + inc * (1 - v) + (azar(k, j >> 1) - 0.5), de = W * (0.4 + 0.55 * v) + inc * (1 - v) + (azar(k + 40, j >> 1) - 0.5); for (let i = Math.ceil(iz); i <= de; i++) { const bo = i - iz < 1 || de - i < 1 || j === 0 || j === H1; pon(x + i, y - H1 + j + 3, bo ? hex('#24486a') : i < inc * (1 - v) - W * 0.05 ? hex('#ffffff') : i < W * 0.3 ? hex('#cfeaf2') : hex('#8ac4dc')); } }
    for (let i = -W - 2; i <= W + 2; i++) if ((RD(i) + RD(t * 3) + k) % 4 < 2) pon(x + i, y + 5, hex('#4a86a8'), 0.8); }
  // el dedo: sube desde el sur, pasa de largo por la marca buena, rodea la del este y luego deja ver
  const q = suave(t, P2 + 0.1, a(0.345)), s = suave(t, a(0.41), a(0.45)), gol = t > a(0.352) && t < a(0.41) ? Math.abs(Math.sin((t - a(0.352)) * 9)) * 3 : 0;
  const mx = lerp(lerp(182, 197, q), 232, s) + gol + Math.sin(q * 3.14) * 6, my = lerp(lerp(160, 138, q), 164, s) + Math.sin(t * 1.7) * 0.8;
  T.brazo(R, mx + 26, 192, mx, my, '#2c2a36', -1, { codo: [mx + 17, my + (190 - my) * 0.45] });
};

// ── 3 · saltan del bote ──
const salta = (t, t0, x0, x1) => { const u = cl((t - t0) / 0.5); return [lerp(x0, x1, u), lerp(150, 157, u) - Math.sin(u * Math.PI) * 9, u > 0 && u < 1]; };
const p3 = (t) => {
  const o = { encuadre: 'desembarco' }; T.egede(R, t, o);
  const gente = [[EL.egedeVG, 50, P3 + 0.25, 172, 1.35], [EL.gertrudVG, 38, P3 + 0.85, 142, 1.25], [EL.hijo1VG, 26, P3 + 1.45, 116, 1.05], [EL.hija2VG, 14, P3 + 2.05, 90, 0.9]];
  const mira = a(0.655), fuera = [];
  R.actor(EL.remeroVG, 1, 151, t, { dir: 1, dedo: t > P3 + 2.9, sonrisa: true, pal: { J: hex('#7a2e34'), j: hex('#a04a50') } });
  gente.forEach(([d, x0, t0, x1, dur], k) => { const [x, y, aire] = salta(t, t0, x0, 70);
    if (t < t0) { R.actor(d, x0, 151, t, { dir: 1, sorpresa: k > 1, sonrisa: k < 2 }); return; }
    fuera.push([d, t0, x1, dur, x, y, aire, k]); });
  T.egedeDelante(R, t, o);
  for (const [d, t0, x1, dur, x, y, aire, k] of fuera.reverse()) {
    const op = { dir: 1, sonrisa: k > 0, sostiene: k === 0 ? (t > mira ? [x1 + 20, 146] : true) : k === 1, salto: 0 };
    if (aire) { sombra(x + 7, 158, 5, 0.25); const r = R.actor(d, RD(x), RD(y), t, { ...op, sorpresa: k > 1, brazos: k > 1 }); if (k === 1) gag('cesta', r.mano[0], r.mano[1] + 8, t, { con: 'lana', escala: 0.8 }); continue; }
    const r = va(d, [[t0 + 0.5, 70], [t0 + 0.5 + dur, x1]], 158, t, { ...op, dedo: k > 1 && t > t0 + 0.8 + dur, salto: k === 2 && t > t0 + 0.6 + dur ? RD(Math.abs(Math.sin(t * 8)) * 3) : 0 });
    if (k === 1) gag('cesta', r.mano[0], r.mano[1] + 8, t, { con: 'lana', escala: 0.8 });
    if (k === 0 && t > mira) gag('catalejo', r.mano[0] - 1, r.mano[1], t, { ang: -0.12 + Math.sin((t - mira) * 2.2) * 0.14 }); else if (k === 0) gag('mapa', r.mano[0] + 2, r.mano[1] + 3, t, { escala: 0.55 });
  }
  // las salpicaduras de cada salto en la orilla
  for (const [, , t0] of gente) for (let k = 0; k < 12; k++) { const u = (t - t0 - 0.42) / 0.5; if (u > 0 && u < 1) pon(76 + (azar(k, 1) - 0.5) * 34 * u, 158 - (6 + azar(k, 2) * 10) * u + 15 * u * u, hex(k % 2 ? '#ffffff' : '#a8dcf0')); }
};

// ── 4 · los inuit y los muros viejos ──
const ruina = a(0.87), otro = a(0.915);
const p4 = (t) => {
  const o = { encuadre: 'tiendas' }; T.vecinos(R, t, o);
  // la luz recorre las piedras y vuelve a dibujar el tejado que tuvieron
  const u = tramo(t, ruina, ruina + 0.9), v = tramo(t, otro, otro + 0.8), lat = 0.72 + 0.28 * Math.sin(t * 6);
  const traza = (P, q) => { let L = 0; const S = []; for (let k = 1; k < P.length; k++) { const l = Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]); S.push(l); L += l; } let h = L * q; for (let k = 1; k < P.length && h > 0; k++) { const f = Math.min(1, h / S[k - 1]), n = Math.ceil(S[k - 1] * f); for (let i = 0; i <= n; i++) { const w = i / Math.max(1, S[k - 1]), x = lerp(P[k - 1][0], P[k][0], w), y = lerp(P[k - 1][1], P[k][1], w); for (const [p, r] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) pon(x + p, y + r, ORO, 0.45 * lat); pon(x, y, OROL, lat); } h -= S[k - 1]; } };
  if (u > 0) traza([[24, 94], [24, 73], [37, 54], [50, 70], [66, 69], [97, 82], [97, 93]], u);
  if (v > 0) { traza([[37, 52], [84, 52], [97, 74]], v); traza([[50, 70], [97, 74]], v); for (let k = 0; k < 5; k++) traza([[41 + k * 10, 53], [53 + k * 10, 71]], cl(v * 2 - k * 0.2)); }
  if (u > 0.9) for (let k = 0; k < 7; k++) destello(26 + azar(k, 1) * 70, 56 + azar(k, 2) * 36, (t * 0.8 + k * 0.37) % 1, OROL, 3);
  const senala = t > a(0.835), mira = t > ruina - 0.15;
  act(EL.hija2VG, 26, 154, t, { dir: mira ? -1 : 1, sorpresa: t < a(0.8) });
  act(EL.gertrudVG, 66, 156, t, { dir: mira ? -1 : 1, sonrisa: !mira, sorpresa: mira && t < ruina + 1, dedo: t > a(0.955) });
  va(EL.egedeVG, [[P4 - 0.2, 38], [a(0.79), 46]], 158, t, { dir: mira ? -1 : 1, habla: t > a(0.8) && t < a(0.835) && charla(t), sorpresa: mira && t < ruina + 0.9, dedo: t > a(0.8) && t < a(0.835) });
  act(EL.inuit2VG, 162, 155, t, { dir: -1, sonrisa: true, habla: t > a(0.78) && !senala && charla(t, 6), dedo: t > a(0.93) });
  act(EL.inuit1VG, 139, 157, t, { dir: -1, sostiene: senala ? [122, 137] : false, habla: senala && charla(t, 7) });
  // los niños se acercan, y el pez cambia de manos
  const da = a(0.89), n1 = va(EL.hijo1VG, [[a(0.79), 76], [a(0.85), 85]], 166, t, { dir: 1, sostiene: t > da - 0.3, sonrisa: t > da }), n2 = va(EL.inuitNinoVG, [[P4 + 0.4, 180], [a(0.86), 111]], 166, t, { dir: -1, sonrisa: true, sostiene: t < da + 0.1, salto: t > da + 0.3 ? RD(Math.abs(Math.sin(t * 8)) * 3) : 0 });
  const q = suave(t, da - 0.2, da + 0.1), px = RD(lerp(n2.mano[0], n1.mano[0], q)), py = RD(lerp(n2.mano[1], n1.mano[1], q));
  for (let i = -5; i <= 5; i++) for (let j = -2; j <= 2; j++) { const d = Math.hypot(i / 5, j / 2.4); if (d <= 1) pon(px + j * 0.8, py - 2 + i, d > 0.72 ? K : hex(j < 0 ? '#e8f0f4' : '#e08a6a')); } R.linea(px - 2, py + 5, px + 2, py + 5, K); R.linea(px - 2, py + 4, px + 2, py + 4, hex('#a8543a'));
  T.vecinosDelante(R, t, o);
};

// ── 5 · en bote hacia el sur ──
const p5 = (t) => {
  const o = { encuadre: 'desembarco', camara: 'cerca' }, g = T.egede(R, t, o), S = g.asientos, sur = b(0.066);
  const e = R.actor(EL.egedeVG, RD(S[0][0] - 7), RD(S[0][1]), t, { dir: 1, sostiene: t < sur, dedo: t > sur, habla: t > sur && charla(t) });
  if (t < sur) gag('mapa', e.mano[0] + 5, e.mano[1] + 3, t, { escala: 0.55, abierto: 1 });
  [[EL.remeroVG, {}], [EL.remero2VG, {}], [EL.inuit1VG, {}], [EL.remeroVG, { J: hex('#4a6a3a'), j: hex('#7a9a5a'), C: hex('#7a5a4a'), c: hex('#5a4034'), H: hex('#3a2418'), h: hex('#5a3c28') }]].forEach(([d, pal], i) => R.actor(d, RD(S[i + 1][0] - 7), RD(S[i + 1][1]), t, { dir: -1, quieto: true, sostiene: g.manos[i], pal, sonrisa: i === 2 }));
  const ola = t > b(0.05), r = atom(RD(S[5][0] + 2), RD(S[5][1]) - 8, t, { sombra: false, dir: 1, pose: ola ? 'saluda' : 'sostiene', cara: 'sonrisa', habla: ola ? 1 : 0 });
  if (!ola) gag('catalejo', r.mano[0], r.mano[1], t, { ang: -0.1 });
  T.egedeDelante(R, t, o);
  // témpanos pequeños que se quedan atrás: el bote avanza
  for (const [k, y, w, v] of [[0, 160, 15, 34], [1, 171, 22, 48], [2, 152, 9, 26]]) { const x = 330 - ((t - P5 + 0.6) * v * 1.6 + k * 118) % 380, yy = y + Math.sin(t * 2 + k) * 1; for (let j = 0; j < 7; j++) for (let i = -w; i <= w; i++) { const L = w * (0.55 + j * 0.075) + Math.sin(i * 1.7 + k) * 1.2; if (Math.abs(i) > L) continue; const bo = j === 0 || Math.abs(i) > L - 1.2; pon(x + i, yy - 4 + j, j > 4 ? hex('#5aa8c8') : bo ? hex('#a8d8ea') : (i + j * 3 + 40) % 9 === 0 ? hex('#cfeaf2') : hex('#ffffff')); } for (let i = -w - 5; i <= w + 5; i++) if ((i + RD(t * 9)) % 5 < 3) pon(x + i + 4, yy + 4, hex('#cfeaf2'), 0.7); }
};

// ── 6 · la iglesia de la boda ──
const boda6 = b(0.172), muro6 = b(0.225);
const p6 = (t) => {
  const o = { encuadre: 'fuera', epoca: '1723' }; T.iglesia(R, t, o);
  // los novios, un instante, en la puerta
  const u = suave(t, boda6, boda6 + 0.35) - suave(t, muro6 + 0.5, muro6 + 1.1);
  if (u > 0) { for (let y = 98; y < 134; y++) for (let x = 60; x < 104; x++) { const d = Math.hypot((x - 81) / 22, (y - 118) / 19); if (d < 1) pon(x, y, ORO, 0.5 * u * (1 - d)); } fantasma(() => { R.actor(EL.thorsteinVG, 67, 137, t, { dir: 1, sonrisa: true, sostiene: [82, 128] }); R.actor(EL.sigridVG, 82, 137, t, { dir: -1, sonrisa: true, sostiene: [83, 128] }); }, 0.9 * u, ORO, 0.28); }
  // el brillo que recorre los muros en pie
  for (let k = 0; k < 12; k++) destello([38, 50, 62, 75, 92, 108, 124, 142, 160, 176, 192, 212][k], [96, 72, 52, 40, 52, 70, 84, 84, 72, 52, 66, 92][k], (t - muro6 + 0.15 - k * 0.07) / 0.8, OROL, 10);
  act(EL.inuit1VG, 238, 152, t, { dir: -1, sostiene: t < muro6 ? [222, 134] : false, sonrisa: true, habla: t < boda6 && charla(t, 6) });
  va(EL.remero2VG, [[P6 - 0.2, 196], [b(0.2), 212]], 160, t, { dir: -1, sorpresa: t > muro6, dedo: t > muro6 + 0.5 });
  const toca = t > b(0.238), e = va(EL.egedeVG, [[P6 - 0.3, 192], [b(0.23), 129]], (x) => lerp(146, 158, cl((x - 129) / 56)), t, { dir: -1, sorpresa: t > b(0.23) && t < b(0.262), sonrisa: t > b(0.262), sostiene: toca ? [118, 131] : false });
  if (toca) for (let k = 0; k < 14; k++) { const v = ((t - b(0.238)) * 1.1 + azar(k)) % 1; pon(e.mano[0] - 2 + (azar(k, 1) - 0.5) * 10, e.mano[1] - 2 + v * 16, hex(k % 2 ? '#d8d4c4' : '#9a988c'), 1 - v); }
};

// ── 7 · donde estuvieron los novios ──
const cruz7 = b(0.372), oeste7 = b(0.452);
const p7 = (t) => {
  const o = { encuadre: 'dentro', epoca: 'ruina' }; T.iglesia(R, t, o);
  // un claro entre las nubes: el rayo que entra desde arriba a la izquierda y le cae a los pies
  const lz = suave(t, P7 + 0.1, P7 + 1) * (0.85 + 0.15 * Math.sin(t * 1.1));
  for (let y = 22; y < 158; y++) { const x0 = 84 + (y - 22) * 0.38, w = 12 + (y - 22) * 0.22; for (let x = RD(x0); x < x0 + w * 2; x++) { const d = Math.abs(x - x0 - w) / w; if (um(x, y) < (1 - d) * 1.5) pon(x, y, hex('#ffeeb0'), 0.24 * lz * (1 - d * 0.6)); } }
  for (let k = 0; k < 24; k++) { const v = (t * 0.07 + azar(k)) % 1, y = 40 + v * 110, x = 84 + (y - 22) * 0.38 + azar(k, 1) * (24 + (y - 22) * 0.4); if (Math.sin(t * 2 + k) > 0) pon(x, y, OROL, 0.8 * lz); }
  const sol = t < b(0.352), marca = t > cruz7 - 0.35;
  act(EL.remeroVG, 216, 146, t, { dir: -1, sostiene: true, habla: t > oeste7 && charla(t, 6), sonrisa: t > oeste7 });
  gag('farol', 215, 137, t, { mano: true });
  act(EL.egedeVG, 153, 136, t, { dir: sol ? -1 : t > oeste7 ? 1 : -1, sorpresa: false, sostiene: sol && t > P7 + 0.6 ? [146, 113] : marca && t < oeste7 ? [146, 140] : false, dedo: t > oeste7 + 0.5, habla: t > b(0.4) && charla(t, 7), sonrisa: t > oeste7 });
  // el mapa abierto sobre la hierba, delante de él, con la cruz que marca
  gag('mapa', 160, 172, t, { abierto: tramo(t, P7 - 0.4, P7 + 0.4), escala: 1.15, oeste: suave(t, cruz7, cruz7 + 0.25) * (t > cruz7 ? 1.6 : 0) });
  const w = (t - oeste7) / 0.9; if (w > 0 && w < 1) for (let k = 0; k < 40; k++) { const q = k / 40 * 6.283; pon(154 + Math.cos(q) * (4 + w * 11), 154 + Math.sin(q) * (4 + w * 11), hex('#ff6a4a'), 1 - w); }
  // Atom llega mirando la hierba: entre las briznas quedan huellas doradas
  [[120, 150], [112, 156], [104, 151], [96, 157], [88, 152], [80, 158]].forEach(([x, y], k) => { const v = suave(t, b(0.43) + k * 0.09, b(0.43) + k * 0.09 + 0.3); if (v > 0) { for (const [i, j] of [[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [4, 1], [5, 1]]) pon(x + i, y + j, ORO, v * (0.75 + 0.25 * Math.sin(t * 5 + k))); destello(x + 2, y - 1, (t * 0.7 + k * 0.29) % 1, OROL, 4); } });
  const ax = lerp(38, 72, suave(t, P7 + 0.4, b(0.42))), ve = t > b(0.45);
  atom(RD(ax), 164, t, { dir: 1, pose: t < b(0.42) ? 'camina' : t > b(0.49) ? 'senala' : 'quieto', cara: ve ? 'sorpresa' : 'normal' });
  T.iglesiaDelante(R, t, o);
};

// ── 8 · GAG 8: al otro lado, dice él; aquí abajo, dice Atom ──
const flecha = (x, y, u, col = ORO) => { x = RD(x); y = RD(y); const F = []; for (let j = 0; j < 7; j++) for (let i = -1; i <= 1; i++) F.push([i, j]); for (let j = 0; j < 5; j++) for (let i = -4 + j; i <= 4 - j; i++) F.push([i, 7 + j]); for (const [i, j] of F) for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) pon(x + i + p, y + j + q, K, u); for (const [i, j] of F) pon(x + i, y + j, i < 0 || j < 2 ? OROL : col, u); };
const senala8 = b(0.636), harto = b(0.752);
const p8 = (t) => {
  const o = { encuadre: 'fuera', camara: 'cerca', epoca: '1723' }; T.iglesia(R, t, o);
  // la luz fantasma detrás del hielo, donde él la imagina
  const f = suave(t, b(0.665), b(0.71)) * (0.7 + 0.3 * Math.sin(t * 7)); if (f > 0) { for (let y = 46; y < 100; y++) for (let x = 226; x < 291; x++) { const d = Math.hypot(x - 258, y - 67) / 32; if (d < 1 && um(x, y) < (1 - d) * 1.6) pon(x, y, hex('#9ae8ff'), 0.85 * f * (1 - d)); } destello(258, 67, 0.5, hex('#ffffff'), 10); }
  const pt = t > senala8;
  va(EL.remero2VG, [[P8 - 0.2, 214], [b(0.6), 196]], 161, t, { dir: 1, sorpresa: t > b(0.675), dedo: t > b(0.71), habla: false });
  const e = act(EL.egedeVG, 166, 160, t, { dir: pt ? 1 : t < b(0.575) ? -1 : 1, sostiene: pt ? [186, 140] : true, habla: charla(t, 7), sonrisa: t > b(0.7) });
  if (!pt) gag('mapa', e.mano[0] + (t < b(0.575) ? -8 : 9), e.mano[1] + 9, t, { escala: 0.62, abierto: 1, oeste: 1.6 });
  // el suelo brilla debajo de Atom: las flechas, los saltos, y nadie se vuelve
  const g0 = suave(t, b(0.55), b(0.58)), cansa = t > harto, X = 104, sal = cansa || t < b(0.55) ? 0 : RD(Math.abs(Math.sin((t - b(0.55)) * 6.2)) * 8);
  for (let y = 158; y < 174; y++) for (let x = X - 34; x < X + 34; x++) { const d = Math.hypot((x - X) / 32, (y - 165) / 7.5); if (d < 1 && um(x, y) < (1.15 - d) * 1.4) pon(x, y, ORO, g0 * (0.42 + 0.2 * Math.sin(t * 6 - d * 5))); }
  const baja = sal < 4; atom(X, 165, t, { dir: 1, alto: sal, pose: cansa ? 'quieto' : t < b(0.55) ? 'senala' : baja ? 'quieto' : 'brazos', cara: cansa ? 'triste' : 'sorpresa', habla: cansa ? 0 : 1 });
  if (g0 > 0) for (const s of [-1, 1]) flecha(X + s * 21, 143 + (cansa ? 3 : Math.abs(Math.sin(t * 6.2)) * 5), g0 * (cansa ? 0.6 : 1));
  T.iglesiaDelante(R, t, o);
};

// ── 9 · lo que él imagina ──
const adios9 = b(0.905);
const p9 = (t) => {
  const o = { encuadre: 'verde', hielo: false }; T.fiordo(R, t, o);
  const u = 0.68 * tramo(t, adios9, FIN9), solo = t > adios9 + 0.9;
  T.vaho(R, () => {
    const s = (k) => Math.floor(t * 3.4 + k * 0.4) % 2 === 0;
    T.c_vaca(R, 236, 146, t, { dir: -1, mastica: true }); 
    act(EL.vecino3VG, 208, 149, t, { dir: -1, brazos: s(1), sonrisa: true });
    act(EL.ancianaVG, 186, 148, t, { dir: -1, dedo: s(2), sonrisa: true });
    act(EL.vecino1VG, 166, 152, t, { dir: -1, brazos: s(3), sonrisa: true, habla: charla(t) });
    const m = act(EL.vecino2VG, 144, 155, t, { dir: -1, sostiene: true, sonrisa: true }); gag('cesta', m.mano[0] - 2, m.mano[1] + 8, t, { con: 'pan', escala: 0.8 });
    va(EL.ninaVG, [[P9, 196], [P9 + 1.7, 124]], 163, t, { dir: -1, sonrisa: true, brazos: t > P9 + 1.7 && s(5), salto: RD(Math.abs(Math.sin(t * 7)) * 5) });
    va(EL.ninoVG, [[P9 + 0.3, 222], [P9 + 2.1, 184]], 164, t, { dir: -1, sonrisa: true, brazos: s(6), salto: RD(Math.abs(Math.sin(t * 7 + 1)) * 4) });
  }, t, u, { grano: 2 });
  va(EL.egedeVG, [[P9 - 0.3, 34], [P9 + 1.9, 90]], 160, t, { dir: 1, sonrisa: !solo, brazos: t > P9 + 1.9 && t < adios9 - 0.1, triste: solo, sostiene: solo && t < FIN9 - 0.5 ? [112, 146] : false });
  T.fiordoDelante(R, t, o);
  T.sueno(R, t, 1);
};
const FIN9 = P10 - 0.35;

// ── 10 · los caballos y la pared ──
const cae10 = c(0.128), gira10 = c(0.172);
const p10 = (t) => {
  const o = { encuadre: 'caballos', cae: cae10 }; T.egede(R, t, o);
  const rampa = (x) => x < 52 ? 146 : x < 93 ? lerp(146, 156, (x - 52) / 41) : 157, susto = t > cae10 + 0.55 && t < cae10 + 1.3;
  gag('cesta', 203, 153, t, { con: 'heno' });
  // el que mira a Atom: come, el hielo cae y vuelve la cabeza
  const at = t > c(0.176);
  sombra(222, 152, 14); T.c_caballo(R, 222 + (susto ? 4 : 0), 152 - (susto ? RD(Math.abs(Math.sin(t * 12)) * 2) : 0), t, { dir: -1, pal: 1, mantaCol: 1, come: t < c(0.1), mira: at, resopla: at, frio: susto });
  act(EL.soldado2VG, 246, 153, t, { dir: -1, sorpresa: susto, habla: at && charla(t, 5) });
  // el que baja de la barcaza, ve la pared y se vuelve por donde ha venido, con el soldado detrás
  const ida = [[P10 - 0.2, 34], [c(0.105), 124]], vuelve = t > gira10, hx = vuelve ? lerp(124, 84, tramo(t, gira10 + 0.25, P11 + 0.3)) : lerp(34, 124, tramo(t, ida[0][0], ida[1][0]));
  const an = t < ida[1][0] || t > gira10 + 0.25, hy = rampa(hx), dirC = vuelve ? -1 : 1, sx = vuelve ? Math.max(hx + 17, 116) + 2 : hx + 26;
  const sy = rampa(sx + 4), s = act(EL.soldado1VG, sx, sy, t, { dir: vuelve ? -1 : t < ida[1][0] ? 1 : -1, anda: an, sostiene: true, sorpresa: vuelve || susto, habla: !an && !vuelve && charla(t, 8) });
  T.c_caballo(R, RD(hx), RD(hy), t, { dir: dirC, pal: 0, anda: an, resopla: t > ida[1][0] && !vuelve, ronzal: s.mano, frio: susto });
  const mira = t > c(0.176), r = atom(178, 163, t, { dir: mira ? 1 : -1, pose: susto ? 'brazos' : mira ? 'sostiene' : 'quieto', cara: susto ? 'sorpresa' : mira ? 'sonrisa' : 'normal' });
  if (mira) gag('hierba', r.mano[0], r.mano[1], t, { escala: 0.8 });
  T.egedeDelante(R, t, o);
};

// ── 11 · el desierto de hielo ──
const vuela = c(0.336);
const p11 = (t) => {
  const o = { encuadre: 'blanco' }; T.egede(R, t, o);
  const para = c(0.302), G = [[EL.soldado1VG, 172, 151], [EL.remeroVG, 138, 151], [EL.soldado2VG, 104, 151]], pos = [];
  G.forEach(([d, x1, y], k) => { const x = lerp(x1 - 74, x1, tramo(t, P11 - 0.2, para + k * 0.12)); pos.push([x + 7, y - 9]); });
  const cuerda = (p, q) => { for (let i = 0; i <= 30; i++) { const u = i / 30, x = lerp(p[0], q[0], u), y = lerp(p[1], q[1], u) + Math.sin(u * Math.PI) * (4 + Math.sin(t * 3)); pon(x, y - 1, K); pon(x, y, hex(i % 3 ? '#e0b878' : '#9a6a3a')); pon(x, y + 1, K); } };
  G.forEach(([d, x1, y], k) => { const an = t < para + k * 0.12, x = pos[k][0] - 7;
    // las pisadas que van dejando
    for (let q = 0; q < 14; q++) { const X = x1 - 78 + q * 6; if (X < x - 2 && k === 2) { pon(X, y + (q % 2) * 2, hex('#6aa0c4')); pon(X + 1, y + (q % 2) * 2, hex('#6aa0c4')); pon(X + 2, y + (q % 2) * 2, hex('#8ac4dc')); } }
    const sin = k === 2 && t > vuela, lado = Math.floor((t - para) * 1.5 + k * 0.7) % 2 ? -1 : 1;
    act(d, x, y, t, { dir: an ? 1 : sin ? 1 : lado, anda: an, sostiene: !an && k === 0 ? [x + 7 + lado * 12, y - 20] : false, brazos: sin && Math.floor(t * 6) % 2 === 0, sorpresa: !an && (sin || k === 1), triste: !an && k === 0, tocado: sin ? '' : undefined }); });
  cuerda(pos[2], pos[1]); cuerda(pos[1], pos[0]);
  // el tricornio que se lleva el viento
  if (t > vuela) { const u = (t - vuela) / 1.1, x = 111 + u * 150, y = 126 - Math.sin(Math.min(1, u) * 2.4) * 40 + Math.sin(u * 14) * 3, f = Math.floor(t * 9) % 2; for (const [i, j, L] of f ? [[-6, 0, 12], [-4, -1, 8], [-3, -2, 6], [-2, -3, 4]] : [[-5, -1, 10], [-6, 0, 5], [1, 0, 5], [-3, -2, 6], [-1, -3, 3]]) R.rect(RD(x + i), RD(y + j), RD(x + i + L), RD(y + j), K); R.rect(RD(x - 3), RD(y - 1), RD(x + 3), RD(y - 1), hex('#e8c860')); }
  // las rachas: hilos de nieve que cruzan a ras de suelo y más arriba
  for (let k = 0; k < 26; k++) { const v = 120 + azar(k) * 130, L = 16 + azar(k, 1) * 40, x = ((azar(k, 2) * 420 + t * v) % 420) - 60, y = 92 + azar(k, 3) * 78; for (let i = 0; i < L; i++) pon(x + i, y + Math.sin((x + i) * 0.06 + k) * 2.4, hex(k % 2 ? '#ffffff' : '#86b4d0'), 0.8 * Math.sin(i / L * 3.14)); }
  T.egedeDelante(R, t, o);
};

// ── 12 · 1829: la costa este en umiak ──
const OSO = ['....................kkk.....', '..................kkWWWkk...', '......kkkkkkkkk..kWWWWWWWkk.', '....kkWWWWWWWWWkkWWWWkWWWWnk', '...kWWWWWWWWWWWWWWWWWWWWWkk.', '..kWWWWWWWWWWWWWWWWWWSkkk...', '..kWWWWWWWWWWWWWWWSSSk......', '..kWWWWWWWWWWWWWWSSSk.......', '..kSWWWWWWWWWWWWSSSk........', '...kSSWWSSSSSWWWSSk.........', '...kWWSkkkkkkkWWSk..........', '...kWWSk.....kWWSk..........', '...kWWSk.....kWWSk..........', '...kWWWkk....kWWWkk.........', '...kkkkkk....kkkkkk.........'];
const OSO2 = [...OSO.slice(0, 10), '....kWWSkkkkkWWSk...........', '....kWWSk...kWWSk...........', '.....kWWSk...kWWSk..........', '.....kWWWkk..kWWWkk.........', '.....kkkkkk..kkkkkk.........'];
const p12 = (t0) => {
  // el reloj del decorado, puesto donde las placas de primer término no dan la vuelta
  const t = t0 - P12 + 56.6, o = { encuadre: 'este' }, g = T.egede(R, t, o), S = g.asientos, baja = t0 > c(0.482);
  const Q = [{}, {}, { C: hex('#c8a468'), c: hex('#9a7a44'), Q: hex('#d8443a') }, { C: hex('#7a5a8a'), c: hex('#5a4068') }, { C: hex('#4a7a78'), c: hex('#345a58'), Q: hex('#f0c040') }];
  [EL.remeraVG, EL.remera2VG, EL.remeraVG, EL.remera2VG, EL.remeraVG].forEach((d, i) => R.actor(d, RD(S[i + 1][0] - 7), RD(S[i + 1][1]), t, { dir: -1, quieto: true, sostiene: g.manos[i], pal: Q[i], sonrisa: i % 2 === 0, habla: i % 2 === 1 && charla(t + i, 5) }));
  // Graah, de pie a popa: recorre los acantilados con el catalejo y luego señala costa arriba
  const e = R.actor(EL.exploradorVG, RD(S[0][0] - 9), RD(S[0][1]) - 7, t, { dir: 1, sostiene: !baja ? [S[0][0] + 12, S[0][1] - 24] : false, dedo: baja, habla: baja && charla(t) });
  if (!baja) gag('catalejo', e.mano[0] + 1, e.mano[1] - 1, t, { ang: -0.5 + Math.sin((t0 - P12) * 1.9) * 0.28 });
  T.egedeDelante(R, t, o);
  // una osa en la placa de delante los ve pasar
  const an = t0 < P12 + 1.6, ox = RD(74 - ((t * 5) % 40) - 14 + lerp(-22, 0, tramo(t0, P12 - 0.3, P12 + 1.6))), oy = RD(152 + Math.sin(t * 1.1));
  R.dibujo(an && Math.floor(t * 5) % 2 ? OSO2 : OSO, ox, oy, 1, { k: K, W: hex('#f8f4e6'), S: hex('#cdc6ae'), n: hex('#2a2430') });
  if (!an) for (let k = 0; k < 8; k++) { const v = (t * 0.8 + k / 8) % 1; pon(ox + 29 + v * 9, oy + 3 - v * 4 + Math.sin(k + t) * 1.5, hex('#ffffff'), 0.8 * (1 - v)); }
};

// ── 13 · la playa sin nadie ──
const alza13 = c(0.565);
const p13 = (t) => {
  const o = { encuadre: 'este', camara: 'cerca' }; T.egede(R, t, o);
  const nada = t > c(0.585), e = act(EL.exploradorVG, 114, 158, t, { dir: nada ? (Math.floor((t - c(0.585)) * 3.2) % 2 ? -1 : 1) : 1, sostiene: nada ? true : [134, 143], triste: nada });
  if (!nada) gag('catalejo', e.mano[0], e.mano[1] - 1, t, { ang: -0.1 + Math.sin((t - P13) * 2.4) * 0.22 }); else gag('catalejo', e.mano[0], e.mano[1], t, { dir: e.mano[0] < 121 ? -1 : 1, ang: 0.9 });
  act(EL.remera2VG, 166, 156, t, { dir: nada ? -1 : 1, dedo: t > c(0.52) && !nada, brazos: false, habla: nada && charla(t, 6) });
  // Atom levanta la piedra: debajo, un cangrejo que se va
  const u = suave(t, alza13 - 0.35, alza13), X = 214, r = atom(X, 163, t, { dir: 1, pose: u > 0.1 ? 'brazos' : 'sostiene', cara: t > alza13 + 0.2 ? 'sorpresa' : 'normal' });
  sombra(X + 21, 163, 9, 0.5);
  const cx = X + 21 + Math.max(0, t - alza13 - 0.35) * 26, cy = 162; if (t > alza13 - 0.2) { const p = Math.floor(t * 12) % 2; for (const s of [-1, 1]) { for (let q = 0; q < 3; q++) { pon(cx + s * (4 + q % 2), cy - 1 + q - p * (q % 2), K); pon(cx + s * 5, cy + q - 1, hex('#c8442a')); } R.rect(RD(cx + s * 6 - 1), RD(cy - 6 - p), RD(cx + s * 6 + 1), RD(cy - 4 - p), K); pon(cx + s * 6, cy - 5 - p, hex('#ff8a5a')); } for (let i = -4; i <= 4; i++) for (let j = -4; j <= 1; j++) { const d = Math.hypot(i / 4.4, (j + 1.5) / 2.9); if (d < 1) pon(cx + i, cy + j, d > 0.75 ? K : hex(j < -2 ? '#ff8a5a' : '#e0522e')); } pon(cx - 1, cy - 5, K); pon(cx + 1, cy - 5, K); }
  const px = lerp(X + 21, X + 1, u), py = lerp(163, 140, u); for (let j = -10; j <= 0; j++) for (let i = -12; i <= 12; i++) { const d = Math.hypot(i / (11.5 + Math.sin(i) * 0.6), (j + 5) / 5.6); if (d > 1) continue; pon(px + i, py + j, d > 0.86 ? K : hex(j < -7 ? '#b4b8c8' : (i * 3 + j * 5) % 11 === 0 ? '#c0a850' : i < 2 ? '#8a8ea2' : '#5e6276')); }
  if (t > alza13 + 0.3) { const y = RD(108 - Math.abs(Math.sin(t * 4)) * 2), x = X + 1; R.disco(x, y, 11, K); R.disco(x, y, 10, hex('#ffffff')); for (let k = 0; k < 4; k++) R.rect(x - 2 + (k >> 1), y + 10 + k, x + 2 - (k >> 1), y + 10 + k, k === 3 ? K : hex('#ffffff')); pon(x - 3, y + 11, K); pon(x + 3, y + 11, K); pon(x - 2, y + 12, K); pon(x + 2, y + 12, K); R.icono('?', x - 5, y - 7, hex('#c8442a'), hex('#e8dcd8'), 2); }
  T.egedeDelante(R, t, o);
};

// ── 14 · el error, en la maqueta ──
const apaga = c(0.665), ambas = c(0.722), oeste14 = c(0.79);
const p14 = (t) => {
  T.estudio(R, t, { encuadre: 'estudio', camara: 'mesa', sin: ['cerebro', 'reloj', 'cesta', 'lupa'] });
  const err = t < apaga ? 0.85 + 0.15 * Math.sin(t * 9) : cl(1 - (t - apaga) / 0.28) * (Math.floor(t * 18) % 2 ? 1 : 0.4), L = 0.12 + 0.88 * suave(t, ambas, ambas + 0.35);
  const m = T.c_groenlandia(R, 172, 172, t, { escala: 1.8, luces: { oeste: L, este: L }, error: err, late: t > oeste14 ? (Math.floor((t - oeste14) * 2) % 2 ? 'este' : 'oeste') : null });
  // la luz fantasma: un halo frío que se deshace; las dos del oeste: dos ondas doradas
  const halo = ([x, y], r, col, u) => { if (u <= 0) return; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j) / r; if (d < 1 && um(x + i, y + j) < (1 - d) * 1.7) pon(x + i, y + j, col, 0.62 * u * (1 - d)); } };
  const onda = ([x, y], u, col, R0 = 30) => { if (u <= 0 || u >= 1) return; for (let k = 0; k < 120; k++) { const q = k / 120 * 6.283; for (const r of [u * R0, u * R0 + 1]) pon(x + Math.cos(q) * r, y + Math.sin(q) * r, col, 1 - u); } };
  if (t < apaga) { halo(m.error, 27, hex('#b8f4ff'), 1.35 + 0.15 * Math.sin(t * 9)); destello(...m.error, 0.5, hex('#ffffff'), 11 + Math.sin(t * 9) * 2); R.disco(RD(m.error[0]), RD(m.error[1]), 3, hex('#ffffff')); onda(m.error, ((t - P14) * 1.1) % 1, hex('#e8fcff'), 26); } else { onda(m.error, (t - apaga) / 0.7, hex('#8ae0ff'), 22); for (let k = 0; k < 10; k++) { const u = (t - apaga) / 1.2; if (u < 1) pon(m.error[0] + (azar(k) - 0.5) * 12 + Math.sin(u * 6 + k) * 3, m.error[1] - u * 26 * (0.5 + azar(k, 1)), hex('#c8e0ec'), 0.8 * (1 - u)); } }
  // la tacha roja que cae donde estaba el error
  const ta = suave(t, apaga + 0.2, apaga + 0.32), tb = 1 - suave(t, ambas + 0.2, ambas + 0.6); if (ta > 0 && tb > 0.5) { const es = ta < 1 ? 5 : 4; R.icono('X', RD(m.error[0] - 2.5 * es), RD(m.error[1] - 2.5 * es), hex('#ff5a48'), K, es); }
  for (const [p, k] of [[m.oeste, 0], [m.este, 1]]) { const u = suave(t, ambas, ambas + 0.3); halo(p, 14, hex('#ffc85a'), u * (0.8 + 0.2 * Math.sin(t * 5 + k * 2))); destello(...p, u > 0 ? 0.5 : 0, hex('#fffbe0'), 7); onda(p, (t - ambas - k * 0.18) / 0.9, ORO, 26); onda(p, (t - oeste14 - k * 0.15) / 0.8, ORO, 22); }
  const X = 52, ya = t > ambas; atom(X, 168, t, { s: 2, dir: 1, pose: t < apaga - 0.35 ? 'piensa' : t < apaga + 0.5 ? 'senala' : ya ? 'senala' : 'quieto', cara: t < apaga ? 'normal' : ya ? 'sonrisa' : 'sorpresa', habla: t < apaga - 0.4 || t > ambas + 0.2 ? 1 : 0 });
};

// ── 15 · solo un poco más al este ──
const gira15 = c(0.862), poco = c(0.95), palma = c(1.0);
const p15 = (t) => {
  const g = suave(t, gira15, gira15 + 1), q = suave(t, poco - 0.3, poco + 0.5), TZ = hex('#e8f0e4'), TZ2 = hex('#ffd76a');
  const o = { encuadre: 'estudio', mesaDelante: true, sin: ['cerebro', 'reloj', 'cesta', 'lupa'], pizarra: (R2, t2, r) => {
    // con tiza: la mitad sur de Groenlandia, las dos con su raya hacia abajo y la flechita que las separa
    const ES = 6, cx = 150, y1 = 77, pr = (lo, la) => { const z = 90 - la, w = (lo + 41) * 0.955 * Math.PI / 180; return [cx + Math.sin(w) * z * ES, y1 + (Math.cos(w) * z - 30.2) * ES]; }, tz = (x, y, col) => { x = RD(x); y = RD(y); if (y > r[1] + 1 && x < 178) R2.pset(x, y, col); };
    const P = COSTA.map(([lo, la]) => pr(lo, la)); for (let k = 1; k < P.length; k++) { const [x0, y0] = P[k - 1], [x2, y2] = P[k], n = Math.ceil(Math.hypot(x2 - x0, y2 - y0)); for (let i = 0; i <= n; i++) { const x = lerp(x0, x2, i / n), y = lerp(y0, y2, i / n); if (azar(k, i) < 0.9) { tz(x, y, TZ); tz(x + 1, y, hex('#9ab4a4')); } } }
    const O = pr(-52, 64.9).map(RD), S2 = pr(-45.6, 60.9).map(RD), yb = 84;
    for (const [x, y] of [O, S2]) { for (let j = 0; j < g * (yb - y); j++) if ((y + j) % 4 < 2) { tz(x, y + j, TZ2); tz(x + 1, y + j, TZ2); } R2.disco(x, y, 3, K); R2.disco(x, y, 2, TZ2); }
    if (q > 0) { const y = yb + 1, L = RD((S2[0] - O[0]) * q); for (let i = 0; i <= L; i++) { tz(O[0] + i, y, TZ); tz(O[0] + i, y + 1, TZ); } for (let i = 0; i < 5; i++) for (const w of [0, 1]) { tz(O[0] + L - i - w, y - i, TZ); tz(O[0] + L - i - w, y + 1 + i, TZ); } }
  } };
  T.estudio(R, t, o);
  T.estudioDelante(R, t, o);
  T.c_groenlandia(R, 222, 134, t, { luces: { oeste: 1, este: 1 }, late: t < gira15 ? 'este' : null, gira: g });
  const pl = t > palma, X = lerp(130, 146, suave(t, P15 - 0.2, P15 + 0.7));
  atom(RD(X), 166, t, { s: 2, dir: 1, pose: t < P15 + 0.7 ? 'camina' : pl ? 'saluda' : 'senala', cara: pl ? 'triste' : t > poco ? 'sorpresa' : 'normal', habla: t > P15 + 0.5 && !pl ? 1 : 0, caida: pl ? suave(t, palma, palma + 0.18) : 0 });
};

const año = (t) => t < P5 ? 1721 : t < P9 ? 1723 : t < P10 ? null : t < c(0.14) ? 1728 : t < P12 ? 1729 : t < P14 ? 1829 : null;
const efectos = [[a(0.02), 'pasos'], [taza1, 'toc'], [piensa1, 'pop'], [a(0.3), 'papel'], [a(0.352), 'lapiz'], [hielo2, 'avalancha'], [P3 + 0.67, 'chof'], [P3 + 1.27, 'chof'], [P3 + 1.87, 'chof'], [P3 + 2.47, 'chof'], [P4 + 0.3, 'guau'], [ruina, 'brillo'], [otro, 'viento'],
  [P5 + 0.3, 'ola'], [b(0.066), 'ola'], [boda6, 'campana'], [b(0.238), 'golpecito'], [P7, 'papel'], [cruz7, 'lapiz'], [b(0.43), 'brillo'], [b(0.55), 'boing'], [b(0.63), 'boing'], [b(0.7), 'viento'], [P9 + 0.4, 'pajaros'], [P9 + 1.7, 'publico'], [adios9, 'rafaga'],
  [P10 + 0.4, 'pasos'], [cae10 + 0.5, 'avalancha'], [gira10 + 0.25, 'pasos'], [P11 + 0.1, 'viento'], [vuela, 'rafaga'], [P12 + 0.2, 'ola'], [P12 + 2, 'ola'], [alza13, 'toc'], [alza13 + 0.4, 'tic'], [apaga, 'interruptor'], [ambas, 'boom'], [ambas + 0.1, 'brillo'], [gira15, 'lapiz'], [palma, 'palmada']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13], [P14, p14], [P15, p15]], { cartela: '1721', efectos, año });
''')
