import re

E = {}


# S<s>: el segundo s de la escena (medido en linea.json), escrito como fracción de la frase en la que cae
def _marcas(js):
    F = [('sol', 1.5, 26.352), ('pared', 26.752, 48.613), ('tesoro', 49.013, 75.579)]

    def f(m):
        s = float(m[1])
        k, a, b = F[0] if s < 26.6 else F[1] if s < 48.8 else F[2]
        return "en('%s', %.4f)" % (k, (s - a) / (b - a))
    return re.sub(r'S<([\d.]+)>', f, js)


E['mz-puerta'] = ('La puerta tapada', '''// MZ-PUERTA (frases 4–6), 1519, cartela «1519». Dieciséis planos (los de los albañiles y Bernal viejo, sin año en la barra):
//  1. la calzada: Cortés, a caballo, llega ante la gran pirámide y saluda en «Cortés»; un niño le da flores al caballo; el soldado que mira arriba tropieza y su casco rueda hasta los pies de Atom, el del tambor;
//  2. la columna de lado, en marcha: Cortés, los soldados y, desde «thousands», los aliados con sus estandartes, que no se acaban; Atom, que cerraba la marcha de los soldados, se vuelve y da un brinco;
//  3. la playa: los enviados dan un collar y una manta; Cortés se pone el collar y un soldado corre con todo al baúl; en «go home» los dos señalan los barcos;
//  4. el enviado tira de la manta en «gold sun»: la luz le llena la cara a Cortés; un aro de luz pasa del sol a la rueda de la carreta en «wagon wheel»: miden lo mismo;
//  5. GAG 1: el sol se le escapa a un soldado y baja rodando; Atom salta, el sol le plancha el sombrero y Cortés lo para con los brazos y ya no lo suelta;
//  6. el patio: Moctezuma enseña el palacio en «palace»; Cortés mira arriba y a un soldado la flor le da un estornudo;
//  7. dos soldados pasean el altar: ahí no, ahí tampoco; en «altar» lo apoyan contra la pared y cae un poco de cal;
//  8. Yáñez golpea con los nudillos: primero suena macizo y en «odd» y en «wall», a hueco; arrima la oreja;
//  9. el dedo empieza la raya de luz en «used to be a door» y la raya sigue sola hasta dibujar la puerta entera; Atom arrima el ojo;
// 10. años atrás, de noche: los dos albañiles ponen la última piedra, la alisan bajando la escalera y en «nobody would notice» se van de puntitas;
// 11. a la tercera, el pico tira la primera piedra («opened»); Cortés pide silencio en «secret» y el oro cruza el salón;
// 12. LA REVELACIÓN (golpe en 52,2, entre «was» y «a room»): la luz llena el cuarto de abajo arriba; entran; Cortés levanta una plancha en «sheets»; Atom se tira de cabeza a un cofre y solo se le ven los pies;
// 13. Bernal se asoma, se le cae la mandíbula en «Bernal» y el casco se le resbala;
// 14. Bernal viejo moja la pluma y del papel sale en tinta de oro el cuarto entero;
// 15. el montón se mueve y sale Atom cubierto de collares, con un cuenco de sombrero; en «that much wealth» vuelve a hundirse;
// 16. GAG 2: tapan de prisa; Atom alisa lo de arriba subido a un soldado, el soldado se va y él se queda colgado de su sombrero, pegado en la pared.
import { figura } from '/atomo/plato/escenas/mini-chibi.js';''', _marcas(r'''
const C = T.C, K = hex('#1a1220'), BL = hex('#ffffff');
const P2 = S<6.75>, P3 = S<13.9>, P4 = S<18.38>, P5 = S<21.9>, P6 = S<26.63>, P7 = S<30.17>, P8 = S<34.23>, P9 = S<40.33>, P10 = S<44.13>, P11 = S<48.36>, P12 = S<51.87>, P13 = S<58.03>, P14 = S<62.39>, P15 = S<66.25>, P16 = S<70.95>;

// ── piezas locales ──────────────────────────────────────────────────────────────────────────────────────────────
const clamp = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v)), lin = (t, p, q) => clamp((t - p) / (q - p)), suave = (u) => u * u * (3 - 2 * u), su = (t, p, q) => suave(lin(t, p, q)), ri = Math.round;
const mz = (p, q, u) => { u = clamp(u); const f = (d) => ri(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const hs = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BAY[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
const hab = (t, p, q) => t > p && t < q && Math.sin(t * 21) + Math.sin(t * 12.7) > -0.2;
const bote = (t, t0, d, al) => { const u = (t - t0) / d; return u > 0 && u < 1 ? Math.sin(u * Math.PI) * al : 0; };
const px = (x, y, c) => { x = ri(x); y = ri(y); if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, c); };
const mezcla = (x, y, c, f) => { x = ri(x); y = ri(y); if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, mz(R.pget(x, y), c, f)); };
// la sombra de contacto, pegada a los pies: (x, y) el centro y el suelo; w, medio ancho; al, lo que ha saltado
const sombra = (x, y, w = 8, al = 0, f = 0.42) => { x = ri(x); y = ri(y); const n = w * (1 - Math.min(0.5, al * 0.012)), m = w > 12 ? 2 : 1; for (let j = -m; j <= m; j++) for (let i = -Math.ceil(n); i <= n; i++) if ((i / n) ** 2 + (j / (m + 0.5)) ** 2 < 1) mezcla(x + i, y + j, K, f / (1 + al * 0.03)); };
const act = (def, x, y, t, o = {}) => { x = ri(x); y = ri(y); sombra(x + 7, y, 8, o.salto ?? 0); return R.actor(def, x, y, t, o); };
// un personaje al doble: x, su borde izquierdo; o.sost [dx, dy]: dónde pone la mano, en px de su rejilla desde (x, suelo); o.cosa, lo que lleva
const par = (v) => ri(v / 2) * 2;
const fig = (def, x, y, t, o = {}) => { x = par(x); y = par(y); if (o.som !== false) sombra(x + 15, y, 16, (o.salto ?? 0) * 2, 0.46); return figura(R, def, x, y, t, { quieto: false, ...o, sostiene: o.sost ? [60 + o.sost[0], 90 + o.sost[1]] : o.sostiene }, 2); };
// Atom, siempre con su sombrero de paja en esta escena (o.sombrero false: sin él); o.alto: lo que ha saltado; o.sube: lo que se le levanta el sombrero
const SOMB = ['......kkkkkkk......', '.....kLLPPPPpk.....', '.....kLPPPPPpk.....', '.....kRRRRRrrk.....', '.kkkkLPPPPPPppkkkk.', 'kLLLLLLPPPPPPPppppk', '.kkkkkkkkkkkkkkkkk.'], SPAL = { k: hex('#3a2a18'), L: hex('#f2d898'), P: hex('#d8b46c'), p: hex('#a07c44'), R: hex('#cc4430'), r: hex('#8e2620') };
const rej = (G, P, x, y, s, ang, cx, cy) => { const c = Math.cos(ang), n = Math.sin(ang), m = Math.ceil(Math.hypot(G[0].length, G.length) * s); for (let j = -m; j <= m; j++) for (let i = -m; i <= m; i++) { const u = Math.floor((i * c + j * n + 0.01) / s + cx), v = Math.floor((-i * n + j * c + 0.01) / s + cy), q = G[v]?.[u]; if (q && q !== '.') px(x + i, y + j, P[q]); } };
const sombrero = (x, y, s = 1, ang = 0) => rej(SOMB, SPAL, ri(x), ri(y), s, ang, 9.5, 5);
const atom = (x, y, t, o = {}) => { const s = o.s ?? 1, al = o.alto ?? 0; if (o.som !== false) sombra(x, y, 7 * s, al, 0.46); const a = T.AT.atom(R, x, y - al, t, o); if (o.sombrero !== false) sombrero(a.centro[0] + (s > 1 ? 1 : 0), a.centro[1] - 4 * s - (o.sube ?? 0), s, o.lad ?? 0); return a; };
// el casco de hierro suelto; (x, y), el centro del ala
const CASCO = ['......kk.......', '....kkXXkk.....', '...kXwXXXXk....', '..kXwXXXXXxk...', '..kXXXXXXXxk...', 'kkkXxxxxxxxkkk.', 'kXXXXXXXXXXXXXk', '.kkkkkkkkkkkkk.'], CPAL = { k: K, X: hex('#a8b0c0'), x: hex('#6a7488'), w: hex('#eef4fc') };
const casco = (x, y, s = 1, ang = 0) => rej(CASCO, CPAL, ri(x), ri(y), s, ang, 7.5, 5);
const SOLDADO_PELO = { ...EL.soldado2MZ, tocado: null };
// un personaje que se cae: girado ang radianes sobre sus pies (x, el centro)
const APARTE = R.nuevo(), APARTE2 = R.nuevo(), VAC = 0x01020304;
const girado = (def, x, y, t, ang, o = {}) => { x = ri(x); y = ri(y); const prev = R.usar(APARTE); APARTE.fill(VAC); R.actor(def, 153, 140, t, { quieto: true, ...o }); R.usar(prev); const c = Math.cos(ang), n = Math.sin(ang); for (let j = -40; j <= 20; j++) for (let i = -42; i <= 42; i++) { const X = ri(160 + i * c + j * n), Y = ri(140 - i * n + j * c), q = Y > 90 && Y < 150 ? APARTE[Y * 320 + X] : VAC; if (q !== VAC) px(x + i, y + j, q); } };
const polvo = (x, y, t, t0, n = 10, k = 0, f = 1, col = ['#fbe8c0', '#d0a068']) => { const u = (t - t0) / 0.7; if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const an = hs(i, k, 3) * 3.14, l = (6 + hs(i, k, 4) * 14) * f * Math.sqrt(u), X = x + Math.cos(an) * l * 1.6, Y = y - Math.sin(an) * l * 0.5 + u * 2, r = (1 - u) * 1.8 * Math.max(1, f * 0.8); for (let q = -3; q <= 3; q++) for (let p = -3; p <= 3; p++) if (p * p + q * q <= r * r) px(X + p, Y + q, hex(col[i & 1])); } };
const destello = (x, y, t, t0, n = 6) => { const u = (t - t0) / 0.6; if (u <= 0 || u >= 1) return; const r = Math.sin(u * Math.PI) * n; x = ri(x); y = ri(y); for (let i = -Math.floor(r); i <= r; i++) { px(x + i, y, Math.abs(i) < r * 0.6 ? BL : C.oroL); px(x, y + i, Math.abs(i) < r * 0.6 ? BL : C.oroL); } if (r > 2) for (const [i, j] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) px(x + i, y + j, C.oroL); };
// una pica: de la mano (x, y) hacia arriba
const pica = (x, y, al = 26, ab = 10) => { x = ri(x); y = ri(y); R.rect(x - 1, y - al, x + 1, y + ab, K); R.rect(x, y - al, x, y + ab, C.maderaL); R.rect(x - 1, y - al - 5, x + 1, y - al, K); R.pset(x, y - al - 6, K); R.rect(x, y - al - 5, x, y - al - 1, BL); };
// el pico, con la mano en (x, y); ang, hacia dónde apunta el mango (0, arriba)
const pico = (x, y, ang, L = 20) => { const sx = Math.sin(ang), sy = -Math.cos(ang); for (let k = -5; k <= L; k += 0.5) for (const [i, c] of [[-1.5, K], [1.5, K], [0, C.maderaL], [0.8, C.madera]]) px(x + sx * k - sy * i, y + sy * k + sx * i, c); const hx = x + sx * L, hy = y + sy * L; for (const pasa of [1, 0]) for (let q = -10; q <= 10; q += 0.5) { const w = (pasa ? 2.4 : 1.2) * (1 - Math.abs(q) / 13), b = -(q * q) * 0.03; for (let i = -w; i <= w; i += 0.5) px(hx - sy * q + sx * (b + i), hy + sx * q + sy * (b + i), pasa ? K : i < 0 ? C.piedraL : C.piedra); } };
// un collar de cuentas que cuelga entre dos puntos
const collar = (x0, y0, x1, y1, h) => { const n = 14; for (const q of [1, 0]) for (let i = 0; i <= n; i++) { const u = i / n, X = lerp(x0, x1, u), Y = lerp(y0, y1, u) + Math.sin(u * Math.PI) * h; if (q) R.disco(X, Y, 2, K); else R.disco(X, Y, 1, i % 3 === 0 ? C.jadeL : i % 3 === 1 ? C.oroL : C.oro); } const X = (x0 + x1) / 2, Y = (y0 + y1) / 2 + h + 3; R.disco(X, Y, 3, K); R.disco(X, Y, 2, C.oroL); };
// una manta tejida, extendida: (x, y) su esquina de arriba, w de ancho y h de alto
const manta = (x, y, w, h, t) => { const P = ['#c8303a', '#f6ead0', '#2f86b8'].map(hex); for (let j = 0; j <= h; j++) for (let i = 0; i <= w; i++) { const o = ri(Math.sin(i * 0.5 + t * 6) * 0.7 * (j / h)), b = i === 0 || j === 0 || i === w || j === h, f = j % 9; px(x + i, y + j + o, b ? K : f < 2 ? P[1] : f < 4 ? P[2] : (i + j) % 6 < 2 && f > 5 ? P[1] : P[0]); } };
// el toldo de la playa lleva colgado un paño con un sol: se tapa con la lona de al lado para no adelantar la sorpresa del sol de oro
const sinPano = () => { for (let y = 89; y <= 122; y++) for (let x = 255; x <= 281; x++) R.pset(x, y, R.pget(x - 29, y)); };

// ── 1 · la calzada: llega Cortés ──
const saluda = S<3.62>, llega = S<4.48>, cae = S<4.95>, levanta = S<5.95>;
const jinete1 = (def, x, y, t, o = {}) => {   // el jinete se pinta antes que el caballo, que le tapa las piernas; la pierna de este lado, después
  const an = o.anda, bo = an ? Math.abs(Math.sin(t * 7)) * 0.8 : 0;
  R.actor(def, ri(x + 13), ri(y - 24 - bo), t, { ...o, anda: false, quieto: true }); T.caballoCortes(R, x, y, t, { dir: 1, anda: an, k: o.k ?? 0, cabecea: o.cabecea ?? 1 });
  const X = ri(x + 19), Y = ri(y - 28 - bo); R.rect(X - 1, Y, X + 4, Y + 13, K); R.rect(X, Y, X + 3, Y + 7, hex('#7e2420')); R.rect(X, Y + 7, X + 3, Y + 11, hex('#4a2e1c')); R.rect(X, Y + 11, X + 6, Y + 13, K); R.rect(X, Y + 11, X + 5, Y + 12, hex('#6a4428'));
};
// a caballo y al doble de tamaño: se pinta aparte y se copia con cada píxel de 2 × 2
const jinete2 = (def, x, y, t, o = {}) => { x = par(x); y = par(y); sombra(x + 44, y, 44); const prev = R.usar(APARTE); APARTE.fill(VAC); jinete1(def, 120, 150, t, o); R.usar(prev); for (let j = 70; j < 152; j++) for (let i = 110; i < 190; i++) { const c = APARTE[j * 320 + i]; if (c === VAC || (j > 147 && (c & 255) + ((c >> 8) & 255) + ((c >> 16) & 255) < 60)) continue; const X = x + (i - 120) * 2, Y = y + (j - 150) * 2; px(X, Y, c); px(X + 1, Y, c); px(X, Y + 1, c); px(X + 1, Y + 1, c); } };
const p1 = (t) => {
  const O = { encuadre: 'calzada' }; T.llegada(R, t, O);
  const u = lin(t, 0.4, llega), anda = u < 1, x = lerp(74, 148, u), y = lerp(166, 148, u);
  // quienes lo esperan: una mujer con los brazos en alto, un vecino que habla y el niño, que corre con flores hasta el caballo
  const n = su(t, llega - 0.5, llega + 0.45), nx = lerp(236, 200, n), fiesta = t > S<2.3> && t < S<4.6>;
  act(EL.vecina2MZ, 232, 146, t, { dir: -1, sonrisa: true, brazos: fiesta, salto: fiesta ? bote(t % 0.8, 0, 0.5, 3) : 0 });
  act(EL.vecino1MZ, 252, 152, t, { dir: -1, dedo: t > saluda && t < saluda + 1.4, habla: hab(t, S<5.3>, S<6.4>), sonrisa: true });
  // Cortés, a caballo; saluda y se para delante de la pirámide
  sombra(x + 22, y, 22); jinete1(EL.cortesMZ, x, y, t, { anda, dedo: t > saluda && t < saluda + 1, sonrisa: t > saluda, sorpresa: t > S<5.24> && t < S<6.1>, cabecea: 1 + 4 * su(t, llega + 0.5, llega + 1) });
  const m = act(EL.ninoMZ, nx, 156, t, { dir: -1, anda: n > 0 && n < 1, sonrisa: true, salto: bote(t, llega + 0.55, 0.3, 4) + bote(t, llega + 1.5, 0.3, 4), sostiene: [nx - 4, 140] }).mano;
  for (let k = 0; k < 5; k++) { const X = m[0] - 3 + k * 1.6, Y = m[1] - 4 - (k % 2) * 3; R.linea(ri(m[0]), ri(m[1]), ri(X), ri(Y), C.verdeS); R.disco(X, Y, 1.6, hex(['#ff8a2c', '#f6d84a', '#ff5a7a', '#ffb03a', '#f6f0e0'][k])); }
  // los que van detrás: el que mira la pirámide, tropieza y pierde el casco; y Bernal
  const mx = lerp(38, 118, lin(t, 0.4, cae)), my = lerp(170, 156, lin(t, 0.4, cae)), g = su(t, cae, cae + 0.22) * (1 - su(t, levanta - 0.1, levanta + 0.25)), conCasco = t < cae + 0.12;
  const bu = lin(t, 0.4, S<4.9>), w = act(EL.bernalMZ, lerp(4, 92, bu), lerp(174, 163, bu), t, { dir: 1, anda: bu < 1, sorpresa: t > cae + 0.1 && t < cae + 0.9, sonrisa: t > cae + 0.9, sostiene: true }); pica(w.mano[0], w.mano[1], 24, 14);
  const d2 = conCasco ? EL.soldado2MZ : SOLDADO_PELO;
  if (g < 0.03) act(d2, mx, my, t, { dir: 1, anda: t < cae, sorpresa: t > S<2.6> && t < cae + 0.4, triste: t > levanta }); else { sombra(mx + 7 + g * 10, my, 9 + g * 6); girado(d2, mx + 7, my, t, g * 1.42, { sorpresa: true }); }
  if (!conCasco) { const q = lin(t, cae + 0.12, cae + 1.15), e = 1 - (1 - q) ** 2, X = lerp(mx + 24, 163, e), Y = my + 3 - Math.abs(Math.sin(q * 9)) * 12 * (1 - q); sombra(X, my + 5, 7); casco(X, Y, 1, e * 12.566); }
  polvo(mx + 20, my, t, cae + 0.2, 10, 1, 0.8);
  // Atom, con el tambor, al lado del caballo: llega, mira la pirámide y luego el casco que le rueda hasta los pies
  { const a = atom(lerp(112, 178, u), lerp(174, 165, u), t, { dir: t > cae + 0.6 ? -1 : 1, pose: anda ? 'camina' : 'quieto', cara: t > S<5.24> && t < S<6.1> ? 'sorpresa' : 'sonrisa', alto: bote(t, cae + 0.95, 0.3, 5), sube: bote(t, cae + 0.95, 0.35, 4) }), X = ri(a.centro[0]), Y = ri(a.centro[1] + 5); R.rect(X - 5, Y, X + 5, Y + 7, K); R.rect(X - 4, Y + 1, X + 4, Y + 1, hex('#fbf4e0')); R.rect(X - 4, Y + 2, X + 4, Y + 6, C.rojo); for (let q = -4; q <= 4; q += 2) px(X + q, Y + 4, hex('#fbf4e0')); if (anda) for (const q of [-1, 1]) { const g2 = Math.sin(t * 12 + q * 1.57) > 0 ? 3 : 0; R.linea(X + q * 2, Y - 1 - g2, X + q * 7, Y - 4 - g2, K); } }
  T.llegadaDelante(R, t, O);
};

// ── 2 · la columna, de lado: los soldados y los miles de aliados ──
const miles = S<10.76>, V2 = 60;
const estandarte = (x, y, t, k) => { const c = [['#d8382e', '#f8f0dc'], ['#f8f0dc', '#d8382e'], ['#2f86b8', '#f6d84a']][k].map(hex); R.rect(x - 1, y - 62, x + 2, y + 14, K); R.rect(x, y - 62, x + 1, y + 14, C.maderaL); for (let i = 0; i < 30; i++) { const o = Math.sin(t * 6 - i * 0.28) * (1 + i * 0.09), h = 24 - (i > 22 ? Math.abs((i - 22) * 1.2) : 0); for (let j = 0; j <= h; j++) { const X = x - 2 - i, Y = y - 60 + j + o, b = j === 0 || j >= h || i === 29, e = Math.hypot(i - 13, j - 12); px(X, Y, b ? K : e < 4 ? c[1] : e < 7 && e > 5.4 ? c[1] : j < 4 || j > h - 4 ? c[1] : c[0]); } } for (let q = 0; q < 5; q++) R.linea(x, y - 63, x - 6 + q * 3, y - 74 + Math.abs(q - 2) * 2, hex(['#2fa457', '#58e0b4', '#f6c842', '#58e0b4', '#2fa457'][q])); };
const tambor = (x, y) => { for (let j = 0; j < 14; j++) for (let i = -9; i <= 9; i++) { const b = Math.abs(i) === 9 || j === 0 || j === 13; px(x + i, y + j, b ? K : j < 3 ? hex('#fbf4e0') : j === 3 || j === 11 ? C.oro : (i + j * 2 + 40) % 8 < 2 ? hex('#fbf4e0') : i < -3 ? C.rojoL : i > 4 ? C.rojoS : C.rojo); } };
const tilma = (d, M, m) => ({ ...d, pal: { ...d.pal, M: hex(M), m: hex(m) } }), ALIADOS = [EL.aliado1MZ, EL.aliado2MZ, tilma(EL.aliado1MZ, '#5a9ac0', '#33668a'), tilma(EL.aliado2MZ, '#e08a4a', '#a4552a'), tilma(EL.aliado1MZ, '#f0b84a', '#b07a26'), tilma(EL.aliado2MZ, '#f2e6cc', '#b8a27c'), tilma(EL.aliado1MZ, '#6cb07a', '#3c7a4a')];
const fardo = (Q) => { Q.rect(50, 70, 62, 85, K); for (let j = 71; j < 85; j++) for (let i = 51; i < 62; i++) Q.pset(i, j, (i + j) % 4 === 0 ? C.petateS : (i - j + 40) % 4 === 0 ? C.petateL : C.petate); for (const [i, c] of [[52, '#e8483a'], [55, '#f6c842'], [58, '#3aa85a'], [61, '#e8483a']]) { Q.disco(i, 69, 2, K); Q.disco(i, 69, 1, hex(c)); } Q.rect(60, 68, 70, 69, C.petateS); };
const p2 = (t) => {
  const O = { encuadre: 'calzada', camara: 'cerca' }; T.llegada(R, t, O); const d = (t - P2) * V2, y = 168;
  const F = [];   // [x en el arranque, qué]
  F.push([210, (x) => jinete2(EL.cortesMZ, x, y, t, { anda: true, sonrisa: true, dedo: t < P2 + 1.5 })]);
  const sold = (def, k) => (x) => fig(def, x, y, t + k * 0.13, { anda: true, dir: 1, sost: [15, -11], cosa: (Q, m) => { const X = m[0], Y = m[1]; Q.rect(X - 1, Y - 24, X + 1, Y + 11, K); Q.rect(X, Y - 24, X, Y + 11, C.maderaL); Q.rect(X - 1, Y - 28, X + 1, Y - 24, K); Q.pset(X, Y - 29, K); Q.rect(X, Y - 28, X, Y - 25, BL); }, habla: hab(t + k, 8, 13) });
  F.push([160, sold(EL.bernalMZ, 0)], [112, sold(EL.soldado1MZ, 1)], [64, sold(EL.soldado2MZ, 2)], [18, sold(EL.soldado3MZ, 3)]);
  F.push([-76, (x) => jinete2(EL.soldado1MZ, x, y, t + 0.3, { anda: true, k: 1 })]);
  // Atom, el del tambor, cierra la columna de los soldados; en «thousands of native allies» se vuelve y ve lo que viene detrás
  F.push([-128, (x) => { const v = t > S<10.95> && t < S<12.1>, a = atom(x + 15, y, t, { s: 2, dir: v ? -1 : 1, pose: v ? 'brazos' : 'camina', cara: v ? 'sorpresa' : 'sonrisa', alto: bote(t, S<11.0>, 0.4, 14) + bote(t, S<11.52>, 0.4, 14) }), X = a.centro[0] + 2, Y = a.centro[1] + 9; tambor(X, Y); if (!v) for (const q of [-1, 1]) { const al = Math.sin(t * 12 + q * 1.57) > 0 ? 9 : 2; R.linea(ri(X + q * 4), ri(Y - al), ri(X + q * 13), ri(Y - al - 5), K); R.linea(ri(X + q * 4), ri(Y - al - 1), ri(X + q * 13), ri(Y - al - 6), hex('#fbf4e0')); R.disco(X + q * 4, Y - al, 1.5, hex('#fbf4e0')); } }]);
  // los aliados: unos con el escudo, otros con el estandarte y otros con el fardo a la espalda; detrás, otra fila
  const ali = (k, y2) => (x) => { const q = k % 4, def = ALIADOS[k % ALIADOS.length], r = fig(def, x, y2, t + hs(k, 7), { anda: true, dir: 1, sost: q === 1 ? [15, -11] : null, sonrisa: k % 2 === 0, habla: hab(t + k * 0.6, 10, 15), cosa: q === 3 ? fardo : null }); if (q === 1 && r) estandarte(ri(r.mano[0]), ri(r.mano[1]), t + k, Math.floor(k / 4) % 3); };
  for (let k = 0; k < 9; k++) F.unshift([-190 - k * 43, ali(k * 2 + 5, 158)]);
  for (let k = 0; k < 8; k++) F.push([-168 - k * 45, ali(k, y)]);
  for (const [x0, f] of F) { const x = x0 + d; if (x > -100 && x < 330) f(x); }
  T.llegadaDelante(R, t, O);
};

// ── 3 · la playa: los regalos, para que se vaya ──
const da = S<15.1>, desdobla = S<15.5>, corre = S<16.3>, vete = S<17.22>;
const p3 = (t) => {
  const O = { encuadre: 'regalos', regalos: 'delante' }; T.costa(R, t, O); sinPano();
  const mar = t > vete;
  // el soldado se lleva la manta al baúl y vuelve por más
  const s0 = lin(t, S<15.2>, S<15.95>), s = lin(t, corre, S<17.15>), s2 = lin(t, S<17.3>, S<18.1>), sx = s2 > 0 ? lerp(238, 226, s2) : s > 0 ? lerp(184, 238, s) : lerp(236, 184, s0), carga = s > 0 && s < 1;
  const Sd = act(EL.soldado2MZ, sx, 151, t, { dir: carga ? 1 : -1, anda: carga || (s2 > 0 && s2 < 1) || (s0 > 0 && s0 < 1), sonrisa: true, sostiene: carga ? [sx + 18, 134] : s0 >= 1 && s === 0 ? [sx - 5, 136] : null });
  if (carga) manta(ri(Sd.mano[0] - 4), ri(Sd.mano[1] - 9), 15, 13, t);
  // los dos enviados, detrás de los petates: dan, y luego señalan el mar con mucha educación
  act(EL.enviado1MZ, 104, 144, t, { dir: mar ? -1 : 1, dedo: mar, habla: hab(t, P3 + 0.3, S<15.3>) || hab(t, vete, 19), sonrisa: !mar, sostiene: t < da ? [122, 128] : null, salto: bote(t, vete + 0.05, 0.3, 4) + bote(t, S<17.75>, 0.3, 4) });
  if (t < da) { const u = su(t, P3 + 0.3, da), Y = 128 - Math.sin(u * Math.PI) * 14; collar(lerp(120, 188, u), Y, lerp(132, 200, u), Y, 8); }
  act(EL.enviado2MZ, 142, 144, t, { dir: mar ? -1 : 1, dedo: mar && t > vete + 0.15, sonrisa: true, habla: hab(t, desdobla, corre) || hab(t, vete + 0.2, 19), sostiene: t > desdobla && t < corre ? [160, 126] : null, salto: bote(t, vete + 0.25, 0.3, 4) });
  if (t > desdobla && t < corre) { const u = su(t, desdobla, desdobla + 0.35); manta(159, 124, ri(4 + 22 * u), ri(5 + 15 * u), t); }
  // Cortés: se pone el collar y dice que sí a todo, sin moverse del sitio
  const nod = (t > S<16.0> && t < S<17.1>) || t > vete + 0.3, ca = su(t, P3 + 0.1, S<14.9>), cx = lerp(222, 206, ca), co = act(EL.cortesMZ, cx, 162, t, { dir: -1, anda: ca > 0 && ca < 1, sonrisa: true, sostiene: ca >= 1 && t < da ? [cx - 6, 144] : null, brazos: t > da + 0.05 && t < da + 0.45, salto: nod && Math.sin(t * 13) > 0.3 ? 1 : 0 });
  if (t > da) { const Y = lerp(co.cabeza[1] - 6, co.cabeza[1] + 12, su(t, da + 0.05, da + 0.4)); collar(cx + 1, Y, cx + 12, Y, 5); }
  destello(cx + 7, 150, t, da + 0.4, 6);
  T.costaDelante(R, t, O);
};

// ── 4 · el sol se destapa; mide lo mismo que la rueda de la carreta ──
const tira = S<19.3>, abre = S<19.98>, pasa = S<20.5>, encaja = S<20.95>;
const rueda = (cx, cy, r, a) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j) / r; if (d > 1) continue; let c = 0; const an = Math.atan2(j, i) - a, s10 = Math.abs(((an / (Math.PI / 5)) % 1 + 1.5) % 1 - 0.5), e = s10 * d * r * (Math.PI / 5), v = (-i - j) / (r * 2.4) + (by(cx + i, cy + j) - 0.5) * 0.16 + (hs(ri(an * 9), ri(d * 7), 5) - 0.5) * 0.22; if (d > 0.965) c = K; else if (d > 0.92) c = v > 0.1 ? C.piedraL : C.piedra; else if (d > 0.9) c = K; else if (d > 0.77) c = v > 0.14 ? C.maderaL : v > -0.14 ? C.madera : C.maderaS; else if (d > 0.745) c = K; else if (d < 0.2) c = d > 0.17 ? K : d < 0.07 ? C.maderaSS : v > 0 ? C.maderaL : C.madera; else if (e < 2.1) c = e > 1.3 ? K : v > 0.02 ? C.maderaL : C.madera; if (c) px(cx + i, cy + j, c); } };
const carreta = () => {   // la caja de la carreta de los barcos, con sus varales; la rueda va delante
  R.poligono([[0, 74], [92, 84], [92, 96], [0, 92]], K); R.poligono([[0, 76], [90, 86], [90, 94], [0, 90]], (x, y) => (ri(y - x * 0.1) % 5 < 1 ? C.maderaS : hs(x >> 3, y, 7) > 0.6 ? C.maderaL : C.madera));
  for (const X of [8, 34, 62, 86]) { const Y = ri(X * 0.1); R.rect(X, 52 + Y, X + 4, 86 + Y, K); R.rect(X + 1, 53 + Y, X + 3, 85 + Y, C.madera); R.rect(X + 1, 53 + Y, X + 1, 85 + Y, C.maderaL); }
  R.poligono([[0, 56], [94, 65], [94, 70], [0, 61]], K); R.poligono([[0, 57], [93, 66], [93, 69], [0, 60]], C.maderaL);
};
const p4 = (t) => {
  const de = su(t, tira, abre), O = { encuadre: 'regalos', camara: 'cerca', destapa: de }, g = T.costa(R, t, O), [sx, sy, sr] = g.sol, RX = 40, RY = 118;
  sombra(RX, 161, 40); carreta(); rueda(RX, RY, sr, 0.2); R.base(0, 76, 82, 160, 'la rueda de la carreta');
  // el enviado tira de la manta hacia él
  const j = su(t, tira - 0.35, tira), k = su(t, tira, abre - 0.2);
  fig(EL.enviado2MZ, lerp(92, 84, k) + j * 4 * (1 - k), 166, t, { dir: 1, sost: [lerp(18, 13, k), lerp(-15, -4, k)], sonrisa: t > abre, habla: hab(t, P4 + 0.2, tira - 0.2), salto: bote(t, tira, 0.35, 3) });
  // Cortés: al salir el sol se le abren los ojos y la boca, y se acerca
  const v = su(t, S<19.7>, S<20.4>); fig(EL.cortesMZ, lerp(244, 232, v), 166, t, { dir: -1, sorpresa: t > S<19.55> && t < S<20.6>, sonrisa: t >= S<20.6>, brazos: t > S<19.6> && t < S<20.3>, anda: v > 0 && v < 1, dedo: t < tira - 0.2 && t > P4 + 0.3 });
  T.costaDelante(R, t, O);
  // Atom, subido al baúl para ver mejor
  const s = t > pasa; atom(304, 158, t, { s: 2, dir: -1, pose: s ? 'senala' : t > S<19.6> ? 'brazos' : 'quieto', cara: t > S<19.55> && !s ? 'sorpresa' : 'sonrisa', alto: bote(t, S<19.62>, 0.4, 9), sube: bote(t, S<19.62>, 0.5, 9) });
  // el aro de luz: rodea el sol y pasa a la rueda, que mide lo mismo
  if (t > S<20.05>) { const u = su(t, pasa, encaja), X = lerp(sx, RX, u), Y = lerp(sy, RY, u) - Math.sin(u * Math.PI) * 26, n = lin(t, S<20.05>, S<20.3>); for (let q = 0; q < 300 * n; q++) { const a = q / 300 * 6.2832 - 1.57; for (const [e, c] of [[3, K], [2, C.oroL], [0, C.oroL], [1, BL]]) if (e !== 1 || Math.sin(q * 0.2 - t * 12) > -0.3) px(X + Math.cos(a) * (sr + e), Y + Math.sin(a) * (sr + e), c); } }
  for (const [X, Y, q] of [[12, 88, 0], [70, 90, 0.08], [40, 118, 0.04]]) destello(X, Y, t, encaja + q, 9);
};

// ── 5 · GAG 1: el sol se escapa y le plancha el sombrero a Atom ──
const suelta = S<22.46>, para = S<24.02>, salta = S<23.36>, plancha = S<23.74>, cae5 = S<24.2>, tironea = S<24.62>, despega = S<25.3>, seLoPone = S<25.95>;
// el sombrero planchado: un disco con la cinta en medio y la cara del sol marcada; rx, ry: visto de canto o de frente; dob: cuánto se le caen los bordes
const planchado = (x, y, rx, ry, dob = 0) => { for (let j = -Math.ceil(ry) - 1; j <= ry + 1; j++) for (let i = -rx; i <= rx; i++) { const d = Math.hypot(i / rx, j / (ry + 0.5)); if (d > 1) continue; const a = Math.atan2(j / ry, i / rx), Y = y + j + dob * (i / rx) ** 2; let c = d > 0.9 ? SPAL.k : d > 0.52 && d < 0.64 ? SPAL.R : Math.abs(((a / 0.7854) % 1 + 1.5) % 1 - 0.5) < 0.1 && d > 0.66 ? SPAL.p : (ri(x + i) + ri(j)) % 3 === 0 ? SPAL.L : SPAL.P; if (ry > 8 && d < 0.5) { const u = i / rx, w = j / ry; if ((Math.abs(w + 0.1) < 0.05 && Math.abs(Math.abs(u) - 0.18) < 0.1) || (Math.abs(w - 0.2) < 0.05 && Math.abs(u) < 0.16)) c = SPAL.p; } px(x + i, Y, c); } };
const p5 = (t) => {
  const O = { encuadre: 'barcos' }; T.costa(R, t, O);
  const r = 32, u = lin(t, suelta, para), X = 258 - 146 * u * u, Y = lerp(102, 150, (258 - X) / 146), fr = t > para ? Math.exp(-(t - para) * 4) * Math.sin((t - para) * 16) : 0;
  // el soldado que lo llevaba: se le va de las manos y baja corriendo detrás
  const b = lin(t, S<23.0>, S<24.7>); fig(EL.soldado3MZ, lerp(276, 226, b), lerp(106, 124, b), t, { dir: -1, anda: b > 0 && b < 1, sorpresa: t > suelta && t < para, brazos: t > suelta + 0.1 && t < S<23.0>, triste: t > para + 0.4 });
  // el surco que deja en la arena
  for (let x = 258; x > X; x--) { const y = lerp(102, 150, (258 - x) / 146); mezcla(x, y, hex('#a87a4c'), 0.6); mezcla(x, y + 1, hex('#a87a4c'), 0.4); mezcla(x, y - 1, hex('#fbe8c0'), 0.5); }
  const ax = 160, ay = 136;
  // el sombrero, mientras está en la arena, se queda debajo del sol
  if (t >= salta && t < plancha) { const q = lin(t, salta, plancha - 0.06); sombrero(ax, lerp(ay - 30, ay - 2, q * q), 2, Math.sin(q * 5) * 0.2); } else if (t >= plancha && t < tironea) planchado(ax, ay + 1, 24, 4);
  if (t < salta) { const ve = t > S<23.02>; atom(ax, ay, t, { s: 2, dir: ve ? 1 : -1, pose: ve ? 'brazos' : 'saluda', cara: ve ? 'sorpresa' : 'sonrisa' }); }
  // el sol rueda cuesta abajo
  sombra(X + 4, Y, r * 0.9, 0, 0.4); T.solOro(R, X + fr * 2, Y - r, r, t, { gira: -(258 - X) / r + fr * 0.06, brillo: 0.9, luz: 0.35 }); R.base(ri(X - r * 0.4), ri(Y - r), ri(X + r * 0.4), ri(Y), 'el sol de oro');
  for (let k = 0; k < 3; k++) if (u > 0.2 && u < 1) polvo(X + 14 + k * 10, Y, t, t - 0.12 - k * 0.14, 5, ri(t * 9) + k, 0.8);
  // Atom salta por encima, cae, y despega el sombrero de la arena: ha quedado como una tortilla
  if (t >= salta) {
    const a = atom(ax, ay, t, { s: 2, dir: t < cae5 ? -1 : 1, sombrero: false, alto: bote(t, salta, cae5 - salta, 70), pose: t < cae5 ? 'brazos' : t < tironea ? 'piensa' : t < seLoPone ? 'sostiene' : 'quieto', cara: t < cae5 + 0.25 ? 'sorpresa' : t < tironea ? 'triste' : t < despega ? 'normal' : t < seLoPone ? 'sorpresa' : 'sonrisa' });
    if (t >= seLoPone) planchado(a.centro[0], a.centro[1] - 9, 24, 3, 3 + Math.sin((t - seLoPone) * 18) * 5 * Math.exp(-(t - seLoPone) * 3));
    else if (t >= despega) { const q = lin(t, despega, despega + 0.16), v = su(t, seLoPone - 0.18, seLoPone); planchado(lerp(ax + 34, ax, v), lerp(lerp(ay - 8, ay - 26, q), ay - 32, v), 24, lerp(lerp(11, 22, q), 4, v)); }
    else if (t >= tironea) { const q = lin(t, tironea, despega); planchado(ax + 28 + Math.sin(t * 50) * q, ay + 1 - q * 9, 24, 4 + q * 7); }
  }
  polvo(ax, ay, t, cae5, 12, 4, 1); polvo(ax + 18, ay, t, despega, 14, 6, 1.1);
  // Cortés, de espaldas a los barcos, lo para con los brazos y ya no lo suelta
  const abz = t > para, emp = abz ? 7 * (1 - Math.exp(-(t - para) * 7)) : 0, fz = t > S<24.5> ? Math.sin(t * 11) : 0, va = su(t, S<22.9>, S<23.7>), cx = lerp(34, 56, va) - emp;
  fig(EL.cortesMZ, cx, 158, t, { dir: 1, anda: va > 0 && va < 1, brazos: t > S<23.1> && !abz, sost: abz ? [17, -11 + fz * 2.4] : null, sorpresa: t > suelta && t < S<23.1>, sonrisa: t >= S<23.1>, salto: bote(t, S<25.1>, 0.32, 4) + bote(t, S<25.7>, 0.32, 4) });
  polvo(cx + 26, 158, t, para, 14, 8, 1.2); destello(X - 12, Y - 48, t, S<24.5>, 9); destello(X + 14, Y - 22, t, S<25.12>, 8); destello(X - 18, Y - 26, t, S<25.7>, 9);
  T.costaDelante(R, t, O);
};

// ── 6 · el patio del palacio ──
const casa = S<28.35>, achis = S<29.0>;
const mirarArriba = (def, x, y, t, n, o = {}) => { if (n < 0.5) return act(def, x, y, t, o); x = ri(x); y = ri(y); sombra(x + 7, y, 8); const prev = R.usar(APARTE); APARTE.fill(VAC); const r = R.actor(def, x, y, t, o); R.usar(prev); for (let j = Math.max(0, y - 40); j <= Math.min(179, y + 1); j++) { const d = ri(-(o.dir ?? 1) * n * clamp((y - 5 - j) / 26)); for (let i = Math.max(0, x - 14); i <= Math.min(319, x + 28); i++) { const c = APARTE[j * 320 + i]; if (c !== VAC) px(i + d, j, c); } } return r; };
const flor = (x, y, r, c, c2) => { for (let q = 0; q < 6; q++) R.disco(x + Math.cos(q * 1.05) * r, y + Math.sin(q * 1.05) * r, r * 0.55, hex(c)); R.disco(x, y, r * 0.5, hex(c2)); };
const p6 = (t) => {
  const O = { encuadre: 'patio' }; T.aposentos(R, t, O);
  const m = su(t, P6, S<27.6>), mx = lerp(178, 122, m), vuelto = t > S<27.75>, ya = t > achis;
  // dos soldados huelen las flores del árbol; una le hace cosquillas al segundo
  const s1 = act(EL.soldado1MZ, 30, 160, t, { dir: -1, sonrisa: !ya, sorpresa: ya && t < achis + 0.6, sostiene: [25, 141] }); R.linea(ri(s1.mano[0]), ri(s1.mano[1]), ri(s1.mano[0]), ri(s1.mano[1] - 4), C.verdeS); flor(s1.mano[0], s1.mano[1] - 5, 3, '#fff0f4', '#f6c842');
  const pica_ = t > S<27.9> && !ya, w = act(EL.soldado2MZ, 80 + 9 * su(t, achis, achis + 0.2), 164, t, { dir: -1, sostiene: ya ? null : [75, 145 - (pica_ ? 2 : 0)], triste: pica_ && Math.sin(t * 20) > 0, sorpresa: ya, salto: bote(t, achis, 0.35, 7) });
  if (!ya) { R.linea(ri(w.mano[0]), ri(w.mano[1]), ri(w.mano[0] - 1), ri(w.mano[1] - 4), C.verdeS); flor(w.mano[0] - 1, w.mano[1] - 6, 3.6, '#ff5aa0', '#ffe07a'); }
  else for (let k = 0; k < 16; k++) { const q = (t - achis) / 1.1; if (q > 1) break; R.disco(78 - (8 + hs(k, 1, 31) * 52) * Math.sqrt(q), 142 - 14 * hs(k, 2, 31) * Math.sin(q * 3.1) + q * 16 * hs(k, 3, 31), 1.5 - q * 0.6, hex(k % 3 ? '#ff5aa0' : '#ffd86a')); }
  // Moctezuma va delante, se vuelve y enseña la casa con la mano; Cortés, con la cabeza echada hacia atrás, sigue el friso y los pilares
  const c = su(t, P6 + 0.1, S<27.9>), cx = lerp(252, 192, c); mirarArriba(EL.cortesMZ, cx, 158, t, 4 * su(t, S<28.1>, S<28.4>), { dir: -1, anda: c < 1, sorpresa: t > S<28.3> && t < S<29.3>, sonrisa: t >= S<29.3> });
  act(EL.moctezumaMZ, mx, 158, t, { dir: vuelto ? 1 : -1, anda: m < 1, dedo: t > casa - 0.15 && t < S<29.75>, habla: hab(t, S<27.8>, S<29.9>), sonrisa: true });
  // los pájaros del árbol se asustan con el estornudo
  if (ya) for (let k = 0; k < 7; k++) { const q = t - achis - 0.1 - k * 0.05; if (q < 0) continue; const X = 60 - k * 7 + q * (22 + k * 8), Y = 60 + (k % 3) * 9 - q * (26 + hs(k, 4) * 26), f = Math.sin(t * 22 + k) > 0 ? -2 : 1, col = hex(['#e8483a', '#f6c842', '#3aa85a'][k % 3]); for (const s of [-1, 1]) { px(X + s * 2, Y + f, K); px(X + s, Y + f / 2, col); } px(X, Y, K); px(X, Y + 1, col); }
  T.aposentosDelante(R, t, O);
};

// ── 7 · dónde se pone el altar ──
const baja1 = S<30.62>, sale1 = S<31.15>, baja2 = S<32.4>, sale2 = S<32.95>, baja3 = S<33.86>;
const p7 = (t) => {
  const O = { encuadre: 'pared', traza: 0.22 * su(t, baja3, baja3 + 0.3) }; T.palacio(R, t, O);
  const X = t < sale1 ? 108 : t < sale2 ? lerp(108, 226, su(t, sale1, baja2 - 0.12)) : lerp(226, 176, su(t, sale2, baja3 - 0.12)), anda = (t > sale1 && t < baja2 - 0.12) || (t > sale2 && t < baja3 - 0.12);
  const alza = 9 * (t < baja1 ? 1 - lin(t, baja1 - 0.15, baja1) : t < baja2 ? lin(t, sale1 - 0.15, sale1) * (1 - lin(t, baja2 - 0.12, baja2)) : lin(t, sale2 - 0.15, sale2) * (1 - lin(t, baja3 - 0.12, baja3))), y = 154, ang = anda ? Math.sin(t * 15) * 0.07 : 0;
  const no = (t > baja1 + 0.12 && t < sale1) || (t > baja2 + 0.12 && t < sale2), ya = t > baja3 + 0.1;
  sombra(X - 24, 154, 8); sombra(X + 23, 154, 8);
  R.actor(EL.soldado1MZ, ri(X - 31), 154, t, { dir: 1, anda, sostiene: [X - 13, y - 9 - alza], triste: no, sonrisa: ya }); R.actor(EL.soldado3MZ, ri(X + 16), 154, t, { dir: -1, anda, sostiene: [X + 13, y - 9 - alza], sorpresa: no, sonrisa: ya });
  T.d_altar(R, ri(X), ri(y + 1 - alza), t, { ang, sombra: alza < 4 }); R.base(ri(X - 13), ri(y - 27), ri(X + 13), 155, 'el altar');
  for (const [q, xx] of [[baja1, 108], [baja2, 226], [baja3, 176]]) polvo(xx, 155, t, q, 10, ri(xx), 0.8);
  // un poco de cal que se desprende del borde de arriba en cuanto lo apoyan
  if (t > baja3) for (let k = 0; k < 22; k++) { const q = t - baja3 - hs(k, 1, 41) * 0.12, Y = 57 + 270 * q * q + hs(k, 2, 41) * 6; if (q > 0 && Y < 146) { px(146 + hs(k, 3, 41) * 60, Y, C.calL); px(147 + hs(k, 3, 41) * 60, Y, C.calS); } }
  // Cortés dirige desde un lado: ahí no, ahí tampoco, ahí sí
  act(EL.cortesMZ, 50, 166, t, { dir: 1, dedo: no || (t > sale1 && t < baja2) || t > S<33.3>, enfado: no, habla: hab(t, sale1 - 0.4, sale1 + 0.6) || hab(t, sale2 - 0.4, baja3), sonrisa: ya, salto: no ? Math.floor(t * 9) % 2 : 0 });
  // Atom, con el cordel y la plomada, mira si está derecho
  const a = atom(268, 166, t, { dir: -1, pose: 'sostiene', cara: no ? 'triste' : 'sonrisa' }), sw = Math.sin(t * 3) * 2; R.linea(ri(a.mano[0]), ri(a.mano[1]), ri(a.mano[0] + sw * 0.6), ri(a.mano[1] + 7), C.petate); R.disco(a.mano[0] + sw * 0.6, a.mano[1] + 8, 1.6, C.oroS);
  T.palacioDelante(R, t, O);
};

// ── 8 · Yáñez oye algo raro ──
const golpes = [[S<35.2>, 0], [S<36.3>, 0], [S<37.62>, 1], [S<38.98>, 1]];
const p8 = (t) => {
  let hu = 0; for (const [q, h] of golpes) if (h && t >= q) hu = clamp((t - q) / 1.05); if (hu >= 1) hu = 0;
  const O = { encuadre: 'pared', camara: 'cerca', hueco: hu, traza: 0 }; T.palacio(R, t, O);
  const toca = golpes.some(([q]) => t > q - 0.05 && t < q + 0.14), alza = golpes.some(([q]) => t > q - 0.32 && t <= q - 0.05), oreja = su(t, S<38.15>, S<38.45>) * (1 - su(t, S<39.55>, S<39.75>)), entra = su(t, P8 + 0.1, S<34.95>);
  const x = lerp(104, 118, entra) + (toca ? 2 : alza ? -2 : 0) + oreja * 4, so = (t > S<37.65> && t < S<38.15>) || (t > S<39.2> && t < S<39.8>);
  // los golpes macizos: solo un poco de polvo
  for (const [q, h] of golpes) if (!h) polvo(158, 126, t, q, 8, ri(q), 0.7, ['#fffaf0', '#c4b49a']);
  fig(EL.yanezMZ, x, 164, t, { dir: 1, dedo: oreja > 0.5, sost: entra < 1 || oreja > 0.5 || t > S<39.55> ? null : toca ? [20, -19] : alza ? [13, -18] : [17, -17], anda: entra < 1, sorpresa: so, sonrisa: t > S<39.8>, habla: hab(t, S<39.8>, S<40.3>), parpadea: oreja > 0.6 && !toca });
  // un soldado se acerca a ver qué pasa
  const v = su(t, S<37.9>, S<39.0>); if (v > 0) fig(EL.soldado2MZ, lerp(-34, 66, v), 178, t, { dir: 1, anda: v < 1, sorpresa: t > S<39.1> });
  // Atom escucha por el otro lado, con la oreja en la pared
  const sj = bote(t, S<37.7>, 0.34, 10) + bote(t, S<39.06>, 0.34, 12); atom(224, 172, t, { s: 2, dir: -1, pose: sj > 0 ? 'brazos' : 'piensa', cara: sj > 0 || (t > S<37.7> && t < S<38.3>) ? 'sorpresa' : t > S<39.3> ? 'sonrisa' : 'normal', alto: sj, sube: sj * 0.7 });
  T.palacioDelante(R, t, O);
};

// ── 9 · la puerta que hubo: la raya de luz ──
const sola = S<41.62>, cierra9 = S<43.75>;
const p9 = (t) => {
  const u = 0.115 * su(t, P9 + 0.25, sola) + 0.885 * su(t, sola, cierra9), O = { encuadre: 'borde', sigue: u }, g = T.palacio(R, t, O), [ux, uy] = g.punta;
  // la chispa que va delante, abriendo la raya
  if (t > sola && u < 0.995) { for (let q = 0; q < 12; q++) { const an = hs(q, ri(t * 15), 51) * 6.283, l = 2 + hs(q, ri(t * 15), 52) * 9; px(ux + Math.cos(an) * l, uy + Math.sin(an) * l, q % 3 ? C.oroL : BL); } R.disco(ux, uy, 3, C.oroLL); }
  // el dedo de Yáñez, que empieza la raya desde abajo, se aparta de golpe cuando la luz se va sola y sale
  const re = su(t, sola + 0.05, sola + 0.35), ti = Math.sin(t * 30) * (1 - lin(t, sola + 0.3, sola + 1)) * re, va = su(t, S<42.7>, S<43.3>), [hx, hy] = t < sola ? [ux + 2, uy] : [lerp(94, 116, re) + ti + 20 * va, lerp(122, 140, re) + 62 * va];
  if (va < 1) T.brazo(R, hx + 44, 198 + 40 * va, hx + 14, hy + 3, '#d8c8a4', -1, { codo: [hx + 38, hy + 20], puno: '#a89870' });
  // Atom asoma por abajo y arrima el ojo a la rendija de la derecha
  const s = su(t, S<42.3>, S<42.85>), pe = su(t, S<43.55>, S<43.8>);
  if (s > 0) { const a = atom(lerp(196, 206, pe), lerp(226, 184, s), t, { s: 2, dir: 1, som: false, pose: pe > 0.5 ? 'brazos' : 'saluda', cara: pe > 0.2 ? 'sorpresa' : 'sonrisa' }); if (pe > 0) for (let j = -9; j <= 9; j++) for (let i = -2; i <= 10; i++) if (Math.hypot(i, j) < 10 && by(a.centro[0] + i, a.centro[1] + j) < 0.5 * pe) mezcla(a.centro[0] + i, a.centro[1] + j, C.oroLL, 0.4); }
  T.palacioDelante(R, t, O);
};

// ── 10 · años atrás: la tapan ──
const ultima = S<44.85>, abajo = S<46.75>, mira10 = S<47.15>, van = S<47.55>;
const llana = (x, y, dir) => { const a = dir < 0 ? x - 11 : x + 1; R.rect(ri(a), ri(y - 3), ri(a + 10), ri(y), K); R.rect(ri(a + 1), ri(y - 2), ri(a + 9), ri(y - 1), C.piedraL); };
const p10 = (t) => {
  const tapa = 0.5 + 0.08 * lin(t, ultima - 0.1, ultima) + 0.24 * lin(t, S<45.0>, S<45.75>) + 0.18 * lin(t, S<45.75>, S<46.95>);
  const u = su(t, S<45.35>, abajo), v = su(t, van, P11 + 0.3), v2 = su(t, van + 0.15, P11 + 0.5), salto = (q) => (q > 0 ? Math.abs(Math.sin(t * 9)) * 2 : 0);
  const ex = v2 > 0 ? lerp(196, 60, v2) : lerp(203, 196, u), ey = lerp(106, 158, u), vx = v > 0 ? lerp(124, 8, v) : 124 + (t > S<45.0> && t < mira10 ? Math.sin(t * 4.5) * 3 : 0);
  const O = { encuadre: 'tapia', tapa, sombras: [ri(vx), ri(ex)] }; T.palacio(R, t, O);
  // el de la escalera: pone la última piedra y baja alisando
  if (u > 0.98) sombra(ex + 7, 158, 8);
  const e1 = R.actor(EL.orfebre1MZ, ri(ex), ri(ey), t, { dir: -1, anda: (u > 0 && u < 1) || (v2 > 0 && v2 < 1), sostiene: t < mira10 ? [ex - 7, ey - 15 + (t < ultima ? 0 : Math.sin(t * 9) * 5)] : null, dedo: t > mira10 + 0.05 && t < van, sonrisa: t > mira10, salto: salto(v2) });
  if (t < ultima) { const q = su(t, P10 + 0.3, ultima), X = lerp(e1.mano[0] - 4, 182, q), Y = lerp(e1.mano[1] - 3, 70, q); R.rect(ri(X - 7), ri(Y - 5), ri(X + 7), ri(Y + 4), K); R.rect(ri(X - 6), ri(Y - 4), ri(X + 6), ri(Y + 3), hex('#a4553c')); R.rect(ri(X - 6), ri(Y - 4), ri(X + 6), ri(Y - 3), hex('#c8785a')); } else if (t < mira10) llana(...e1.mano, -1);
  // el de abajo: alisa a dos alturas, comprueba con la mano y se va de puntitas
  const e2 = act(EL.vecino1MZ, vx, 158, t, { dir: v > 0 ? -1 : 1, anda: v > 0 && v < 1, sostiene: t < mira10 ? [vx + 20, 140 + Math.cos(t * 8) * 6] : null, sonrisa: t > mira10, dedo: t > mira10 && t < van, salto: salto(v) }); if (t < mira10) llana(...e2.mano, 1);
  T.palacioDelante(R, t, O);
  destello(176, 100, t, S<47.0>, 9);
};

// ── 11 · la abren en secreto ──
const picos = [S<48.75>, S<49.3>, S<49.87>], chito = S<50.37>;
const p11 = (t) => {
  const abre_ = t < picos[2] ? 0 : 0.02 + 0.1 * su(t, picos[2], S<50.3>) + 0.88 * su(t, S<50.35>, S<51.8>), at = su(t, S<50.1>, S<50.75>), x0 = lerp(178, 238, at);
  const O = { encuadre: 'hueco', abre: abre_, sombras: [58, 88, ri(x0)], silueta: su(t, S<50.4>, S<51.2>) * 0.8 + 0.2, salvo: [[262, 126, 290, 166]] }; T.palacio(R, t, O);
  // Cortés, con el dedo en los labios, y Bernal, que se acerca
  const ch = t > chito - 0.1 && t < S<51.3>, cx = 58; act(EL.cortesMZ, cx, 160, t, { dir: 1, sostiene: ch ? [cx + 13, 145] : null, enfado: ch, sorpresa: t > S<51.35>, salto: bote(t, chito - 0.1, 0.25, 3) });
  const b = su(t, S<50.6>, S<51.5>); act(EL.bernalMZ, lerp(84, 98, b), 163, t, { dir: 1, anda: b > 0 && b < 1, sorpresa: t > picos[2], salto: bote(t, picos[2], 0.25, 3) });
  // el del pico: dos golpes, y a la tercera cae la piedra
  let an = -0.9; for (const q of picos) { if (t > q - 0.3 && t < q) an = lerp(-0.9, 0.55, ((t - q + 0.3) / 0.3) ** 2); else if (t >= q && t < q + 0.22) an = lerp(0.55, -0.9, (t - q) / 0.22); }
  // el del pico, subido a un sillar para llegar; en cuanto cae la piedra se baja
  R.rect(170, 147, 198, 159, K); R.rect(171, 148, 197, 158, C.piedra); R.rect(171, 148, 197, 150, C.piedraL); R.rect(171, 156, 197, 158, mz(C.piedra, K, 0.35)); for (let q = 0; q < 14; q++) px(172 + hs(q, 1, 91) * 24, 151 + hs(q, 2, 91) * 6, mz(C.piedra, K, 0.3)); R.base(170, 147, 198, 159, 'el sillar');
  const y0 = lerp(148, 160, at) - bote(t, S<50.1>, 0.4, 5); sombra(x0 + 7, y0, 8); const s = R.actor(EL.soldado1MZ, ri(x0), ri(y0), t, { dir: -1, anda: at > 0 && at < 1, sostiene: [x0 - 5, y0 - 17], sorpresa: t > picos[2] && t < S<51.0>, sonrisa: t > S<51.0> }); pico(s.mano[0], s.mano[1], at > 0 ? 0.3 : -an - 0.1, 26);
  T.palacioDelante(R, t, O);
  for (const [k, q] of picos.entries()) polvo(162, 104, t, q, 10, k, 0.8, ['#c4b49a', '#8a7a66']);
  // Atom se baja el sombrero: tanta luz deslumbra
  atom(272, 163, t, { dir: -1, pose: t > S<50.9> ? 'brazos' : 'quieto', cara: t > picos[2] ? 'sorpresa' : 'normal', alto: bote(t, picos[2], 0.25, 4), sube: t > S<50.9> ? -3 : 0 });
};

// ── 12 · LA REVELACIÓN ──
// Atom, girado ang radianes alrededor de su centro (x, y); no se pinta por debajo de abajo
const atomGirado = (x, y, t, ang, abajo) => { x = ri(x); y = ri(y); const prev = R.usar(APARTE); APARTE.fill(VAC); const a = T.AT.atom(R, 160, 120, t, { dir: -1, pose: 'camina', cara: 'sonrisa' }), cx = ri(a.centro[0]), cy = ri(a.centro[1]); R.usar(prev); const c = Math.cos(ang), n = Math.sin(ang); for (let j = -20; j <= 20; j++) for (let i = -20; i <= 20; i++) { const X = ri(cx + i * c + j * n), Y = ri(cy - i * n + j * c), q = Y > 90 && Y < 130 ? APARTE[Y * 320 + X] : VAC; if (q !== VAC && y + j <= abajo) px(x + i, y + j, q); } };
const GOLPE = S<52.2>, planchas = S<53.62>, clavado = S<56.5>;
const p12 = (t) => {
  const luz = t < GOLPE ? 0.05 : 0.05 + 0.95 * (1 - (1 - lin(t, GOLPE, GOLPE + 0.42)) ** 2), O = { encuadre: 'cuarto', luz }; T.tesoro(R, t, O);
  // el golpe de luz: una ola de oro que sube y chispas por todo el cuarto
  { const q = (t - GOLPE) / 0.7; if (q > 0 && q < 1) { const yo = 178 - q * 190; for (let y = Math.max(20, ri(yo)); y < Math.min(180, yo + 46); y++) for (let x = 0; x < 320; x++) if (by(x, y) < (1 - Math.abs(y - yo - 23) / 23) * 0.8) mezcla(x, y, C.oroLL, 0.5 * (1 - q)); } for (let k = 0; k < 14; k++) destello(20 + hs(k, 1, 61) * 280, 62 + hs(k, 2, 61) * 100, t, GOLPE + 0.1 + hs(k, 3, 61) * 0.9, 5 + hs(k, 4, 61) * 5); }
  // el tesoro del padre: el pájaro del altar resplandece
  for (const q of [S<55.3>, S<55.9>, S<56.5>]) destello(160, 88, t, q, 12);
  // Cortés entra por el petate y levanta una plancha de oro
  const e = su(t, S<52.75>, S<53.6>), va = su(t, S<55.3>, S<55.95>), cy = lerp(lerp(214, 160, e), 146, va), h = su(t, planchas - 0.1, planchas + 0.35) * (1 - su(t, S<54.95>, S<55.25>)), cx = 152;
  if (e > 0) { act(EL.cortesMZ, cx, cy, t, { dir: 1, anda: e < 1 || (va > 0 && va < 1), brazos: h > 0.05 || t > S<56.0>, sorpresa: t < planchas, sonrisa: t >= planchas });
    if (h > 0) { const Y = lerp(cy - 10, cy - 38, h), w = 17; R.rect(cx + 7 - w, ri(Y) - 8, cx + 7 + w, ri(Y) + 8, K); for (let j = -7; j <= 7; j++) for (let i = -w + 1; i < w; i++) { const d = Math.hypot(i, j * 1.2), v = 0.5 - (i + j) * 0.012 + (Math.abs(d - 5) < 0.8 ? -0.3 : 0) + (Math.abs(i) > w - 4 && (j + 20) % 4 < 2 ? -0.25 : 0) + (Math.abs((i + j * 0.6 + 40 - (t * 40 % 90)) / 6) < 1 ? 0.4 : 0) + (by(i + 40, j + 40) - 0.5) * 0.2; px(cx + 7 + i, ri(Y) + j, v > 0.75 ? C.oroLL : v > 0.52 ? C.oroL : v > 0.3 ? C.oro : C.oroS); } } }
  // un soldado, a la derecha, se mide un collar; Bernal, a la izquierda, no cierra la boca
  const s2 = su(t, S<53.0>, S<54.0>); if (s2 > 0) { const x = lerp(196, 214, s2), c = act(EL.soldado2MZ, x, lerp(212, 163, s2), t, { dir: 1, anda: s2 < 1, sonrisa: true, brazos: t > S<54.6> && t < S<55.3>, salto: bote(t, S<55.3>, 0.3, 4) + bote(t, S<55.7>, 0.3, 4) }); if (t > S<54.4>) { const Y = lerp(c.cabeza[1] - 6, c.cabeza[1] + 13, su(t, S<54.6>, S<55.1>)); collar(x + 2, Y, x + 13, Y, 5); } }
  const b = su(t, S<53.3>, S<54.4>); if (b > 0) act(EL.bernalMZ, lerp(112, 104, b), lerp(216, 166, b), t, { dir: t > S<55.4> ? 1 : -1, anda: b < 1, sorpresa: true, salto: bote(t, S<54.5>, 0.3, 3) });
  // Atom entra corriendo y se tira de cabeza al cofre abierto: solo se le ven los pies, pataleando
  const q = su(t, S<55.4>, clavado), z = lin(t, clavado, S<57.05>);
  if (q > 0 && z === 0) atom(lerp(134, 126, q), lerp(214, 146, q), t, { dir: -1, pose: 'camina', cara: 'sonrisa' });
  else if (z > 0) { atomGirado(lerp(126, 90, z), z < 1 ? lerp(136, 116, z) - Math.sin(z * Math.PI) * 26 : 115.5 + Math.sin(t * 14), t, -z * Math.PI + (z < 1 ? 0 : Math.sin(t * 11) * 0.3), z < 1 ? 180 : 114); const v = lin(t, clavado, S<57.4>); sombrero(lerp(126, 107, v), lerp(128, 114, v) - Math.sin(v * Math.PI) * 34, 1, v * 6.2832); }
  { const f = (t - S<57.0>) / 0.75; if (f > 0 && f < 1) for (let k = 0; k < 26; k++) { const an = -0.3 - hs(k, 1, 71) * 2.5, l = (18 + hs(k, 2, 71) * 30) * f, X = 90 + Math.cos(an) * l, Y = 115 + Math.sin(an) * l * 1.3 + 60 * f * f, r = 1 + (k % 2); R.disco(X, Y, r + 0.7, K); R.disco(X, Y, r, k % 4 === 0 ? C.jade : k % 2 ? C.oroL : C.oro); } }
  T.tesoroDelante(R, t, O);
};

// ── 13 · Bernal se asoma ──
const asoma1 = S<58.45>, mira13 = S<59.33>, nombre = S<60.17>, resbala = S<60.95>, sube13 = S<61.75>;
const p13 = (t) => {
  const O = { encuadre: 'umbral' }; T.tesoro(R, t, O);
  // sube desde detrás del umbral: primero el casco y los ojos, se agacha, y luego entero
  const e = t < S<59.1> ? 0.64 * su(t, asoma1 - 0.25, asoma1 + 0.1) * (1 - su(t, S<58.85>, S<59.05>)) : su(t, S<59.1>, S<59.5>), y = par(lerp(226, 172, e)), bx = par(132 + (t > nombre ? Math.sin(t * 34) * 0.8 * (1 - lin(t, nombre, nombre + 0.5)) : 0));
  APARTE2.set(R.buf);   // lo que el muro y el umbral tapan se repone después
  // el compañero, que empuja por detrás para ver
  const v = su(t, S<60.7>, S<61.2>); if (v > 0) fig(EL.soldado3MZ, lerp(216, 176, v), 166, t, { dir: -1, anda: v < 1, sorpresa: t > S<61.2>, som: false });
  const boca = su(t, nombre, nombre + 0.22), ca = su(t, resbala, resbala + 0.3) * (1 - su(t, sube13, sube13 + 0.2)), sub = t > sube13 - 0.25 && t < sube13 + 0.5;
  fig(EL.bernalSinCascoMZ, bx, y, t, { dir: 1, som: false, sorpresa: t > mira13, quieto: true, sost: sub ? [15, -20] : null });
  // la mandíbula se le cae: la barba de abajo se desplaza y entre medias queda la boca abierta de par en par
  if (boca > 0) { const h = par(boca * 8), Y = y - 30, X0 = bx + 2, X1 = bx + 28, G = []; for (let q = 0; q < 7; q++) for (let x = X0; x <= X1; x++) G.push(R.pget(x, Y + q)); const en_ = (x, q) => G[q * (X1 - X0 + 1) + x - X0], fondo = (x, q) => en_(x, q) === APARTE2[(Y + q) * 320 + x];
    for (let q = 0; q < h; q++) for (let x = X0; x <= X1; x++) { if (fondo(x, 0)) continue; const u = x - bx; R.pset(x, Y + q, u >= 12 && u <= 23 ? (u < 14 || q < 1 ? K : q < 3 ? BL : q >= h - 4 && u >= 14 && u < 22 && (q >= h - 2 || (u >= 16 && u < 20)) ? hex('#e8707a') : hex('#6a1626')) : u > 23 ? K : en_(Math.min(x, bx + 11), 0)); }
    for (let q = 0; q < 7; q++) for (let x = X0; x <= X1; x++) if (!fondo(x, q)) R.pset(x, Y + h + q, x - bx >= 18 && x - bx <= 23 && q < 2 ? en_(bx + 14, 2) : en_(x, q)); }
  casco(bx + 15 + ca * 5, y - 42 + ca * 9 - boca * 6 * (1 - lin(t, nombre + 0.22, nombre + 0.5)), 2, ca * 0.42);
  for (let j = 30; j < 180; j++) for (let i = 90; i < 260; i++) if (i < 110 || i > 211 || j > 163) R.pset(i, j, APARTE2[j * 320 + i]);
  // la luz del oro les sube por la cara: solo a ellos
  const lz = su(t, mira13, nombre); if (lz > 0) for (let j = 70; j < 164; j++) for (let i = 112; i < 211; i++) { const c = R.pget(i, j); if (c !== APARTE2[j * 320 + i] && ((c >> 16) & 255) + ((c >> 8) & 255) + (c & 255) > 200) R.pset(i, j, mz(c, C.oroL, lz * (0.06 + 0.22 * lin(j, 112, 163)))); }
  T.tesoroDelante(R, t, O);
  destello(120, 150, t, mira13 + 0.2, 8); destello(206, 146, t, nombre + 0.1, 8); destello(66, 140, t, S<61.4>, 9);
};

// ── 14 · y de viejo lo escribió ──
const p14 = (t) => {
  const O = { encuadre: 'casa', dibuja: su(t, S<63.35>, S<65.75>) }; T.escritorio(R, t, O);
  const moja = su(t, P14 + 0.2, S<62.85>) * (1 - su(t, S<62.95>, S<63.25>)), esc = t > S<63.25> && t < S<65.75>, x = 160;
  const m = act(EL.bernalViejoMZ, x, 154, t, { dir: 1, sostiene: [lerp(x + 17, x + 24, moja) + (esc ? Math.sin(t * 13) * 2 : 0), lerp(147, 143, moja) - 6 * su(t, S<65.8>, S<66.0>)], habla: hab(t, S<63.9>, S<65.4>), sonrisa: t > S<65.3> }).mano;
  T.escritorioDelante(R, t, O);
  // la pluma, en la mano, por encima de la mesa
  for (let k = 0; k < 15; k++) { const w = k > 4 ? Math.min(2, (k - 3) / 3) * (k > 12 ? 0.6 : 1) : 0; for (let i = -w - 1; i <= w + 1; i++) px(m[0] + 1 + k * 0.55 + i, m[1] + 2 - k, Math.abs(i) > w ? K : i < 0 ? BL : hex('#c8c0b0')); }
};

// ── 15 · Atom sale del montón ──
const sale15 = S<66.95>, pesa = S<69.75>;
const p15 = (t) => {
  const b = clamp(0.42 * su(t, P15 + 0.1, sale15) + 0.58 * su(t, sale15, S<67.6>)) - 0.2 * su(t, pesa, S<70.6>), O = { encuadre: 'cuarto', camara: 'cerca', bulto: b }, g = T.tesoro(R, t, O);
  if (g.asoma > 0) {
    const abre15 = t > S<68.37> && t < pesa, po = t > S<67.5> && t < S<68.35> ? 'brazos' : abre15 ? (Math.floor((t - S<68.37>) / 0.7) % 2 ? 'senala' : 'brazos') : t >= pesa ? 'brazos' : 'saluda';
    const a = T.AT.atom(R, g.bulto[0] + Math.sin(t * 2.2) * 2, g.bulto[1] - bote(t, S<67.62>, 0.3, 7), t, { s: 2, dir: abre15 && t > S<69.05> ? -1 : 1, pose: po, cara: t >= pesa ? 'sorpresa' : 'sonrisa' });
    T.f_colgado(R, a.centro, t, su(t, sale15, S<67.4>), 2);
  }
  T.tesoroDelante(R, t, O);
  // lo que le llueve encima en «that much wealth»: un plato de oro que le da en el casco, y cuentas
  { const q = lin(t, S<69.3>, pesa - 0.1), v = lin(t, pesa - 0.1, pesa + 0.45), top = g.bulto[1] - 34; if (q > 0 && v < 1) { const X = 160 + v * 34, Y = v > 0 ? top - 6 - Math.sin(v * Math.PI) * 14 + v * v * 60 : lerp(-14, top - 6, q * q), rx = 13, ry = 4 + Math.abs(Math.sin(v * 9)) * 6; for (let j = -14; j <= 14; j++) for (let i = -14; i <= 14; i++) { const d = Math.hypot(i / rx, j / ry); if (d < 1.12) px(X + i, Y + j, d > 1 ? K : d > 0.8 ? C.oroL : d > 0.66 ? C.oroS : d < 0.25 ? C.oroLL : (i - j) % 7 === 0 ? C.oroL : C.oro); } } }
  for (let k = 0; k < 18; k++) { const q = t - S<69.2> - k * 0.05; if (q < 0 || q > 0.9) continue; const X = 122 + hs(k, 1, 81) * 78 + (hs(k, 3, 81) - 0.5) * 30 * q, Y = Math.min(-8 + 210 * q * q, 104 + hs(k, 2, 81) * 14), r = 2 + (k % 3); R.disco(X, Y, r + 1, K); R.disco(X, Y, r, k % 4 === 1 ? C.jadeL : k % 2 ? C.oroL : C.oro); px(X - 1, Y - 1, BL); }
  destello(214, 70, t, S<67.5>, 9); destello(96, 128, t, S<68.4>, 9); destello(228, 132, t, S<69.1>, 9);
};

// ── 16 · GAG 2: el sombrero tapiado ──
const listo = S<72.2>, seVa = S<72.5>, trato = S<73.21>, silba = S<74.3>;
const nota = (x, y, c) => { R.rect(x + 2, y, x + 2, y + 6, c); R.rect(x + 3, y, x + 5, y + 1, c); R.disco(x + 1, y + 7, 1.6, c); };
const p16 = (t) => {
  const O = { encuadre: 'tapia', camara: 'cerca', tapa: 0.35 + 0.65 * su(t, P16, listo), sombrero: su(t, listo, listo + 0.35) }; T.palacio(R, t, O);
  const w = su(t, seVa, S<73.1>), ax = lerp(199, 96, w), cu = Math.sin(t * 11), sh = t > trato && t < S<74.1>, sil = t > silba, risa = t > listo && t < trato;
  // el que lleva a Atom en los hombros, que luego se va, y el que alisa por la derecha
  fig(EL.soldado1MZ, ax, 166, t, { dir: (w > 0 && w < 1) || sil ? -1 : 1, anda: w > 0 && w < 1, brazos: t < seVa - 0.1, sost: sh ? [13, -15] : null, sonrisa: risa, habla: sil && Math.floor(t * 4) % 2 === 0 });
  const e2 = fig(EL.soldado3MZ, 256, 168, t, { dir: sil ? 1 : -1, sost: t < listo ? [-5, -14 + cu * 5] : sh ? [2, -15] : null, sonrisa: risa, habla: sil && Math.floor(t * 4 + 1) % 2 === 0 });
  if (t < listo && e2) { const [X, Y] = e2.mano; R.rect(ri(X - 14), ri(Y - 3), ri(X), ri(Y + 2), K); R.rect(ri(X - 13), ri(Y - 2), ri(X - 1), ri(Y + 1), C.piedraL); }
  // Atom, primero subido a los hombros del soldado; después, colgado de su propio sombrero, del que tira
  const bal = t > seVa ? Math.sin((t - seVa) * 5.2) * 6 : 0, tir = t > S<73.6> ? Math.max(0, Math.sin((t - S<73.6>) * 7)) * 5 : 0;
  const a = atom(214 + bal, lerp(118, 116, su(t, seVa, seVa + 0.22)) + tir, t, { s: 2, dir: -1, som: false, sombrero: t <= listo, pose: t < listo ? 'saluda' : 'brazos', cara: t < seVa ? 'sonrisa' : t < S<73.5> ? 'sorpresa' : t < S<74.9> ? 'normal' : 'triste' });
  if (t < listo) { const [X, Y] = a.mano; R.rect(ri(X - 10), ri(Y - 3), ri(X + 3), ri(Y + 2), K); R.rect(ri(X - 9), ri(Y - 2), ri(X + 2), ri(Y + 1), C.piedraL); }
  T.palacioDelante(R, t, O);
  if (sil) for (const [x0, k] of [[132, 0], [140, 0.5], [292, 0.25]]) { const q = ((t - silba) * 0.9 + k) % 1; nota(ri(x0 + Math.sin(q * 6) * 3), ri(112 - q * 26), mz(C.oroL, hex('#8a6a5a'), q)); }
};

const efectos = [[1.5, 'publico'], [saluda, 'campana'], [cae + 0.15, 'golpecito'], [cae + 0.5, 'toc'], [P2 + 0.2, 'pasos'], [S<8.6>, 'toc'], [S<9.5>, 'toc'], [miles + 0.2, 'publico'], [S<11.0>, 'boing'],
  [P3 + 0.2, 'ola'], [da + 0.35, 'brillo'], [desdobla, 'papel'], [S<17.1>, 'cerrojo'], [tira, 'whoosh'], [S<19.6>, 'campana'], [encaja, 'brillo'], [suelta + 0.1, 'carro'], [salta, 'boing'], [plancha, 'sello'], [para, 'golpecito'], [despega, 'pop'], [seLoPone, 'boing'],
  [P6 + 0.2, 'pajaros'], [achis, 'chof'], [baja1, 'toc'], [baja2, 'toc'], [baja3, 'golpecito'], [golpes[0][0], 'toc'], [golpes[1][0], 'toc'], [golpes[2][0], 'golpecito'], [golpes[2][0] + 0.3, 'avalancha'], [golpes[3][0], 'golpecito'], [sola, 'brillo'], [S<43.8>, 'golpecito'],
  [ultima, 'toc'], [S<45.3>, 'papel'], [S<46.3>, 'papel'], [van + 0.1, 'pasos'], [picos[0], 'toc'], [picos[1], 'toc'], [picos[2], 'golpecito'], [S<50.6>, 'avalancha'], [GOLPE, 'brillo'], [planchas + 0.2, 'whoosh'], [S<57.0>, 'avalancha'],
  [nombre, 'pop'], [resbala, 'golpecito'], [S<62.85>, 'burbujas'], [S<63.4>, 'lapiz'], [S<64.8>, 'lapiz'], [sale15, 'avalancha'], [S<69.4>, 'golpecito'], [S<71.3>, 'papel'], [seVa + 0.15, 'boing'], [silba, 'silbato'], [S<74.9>, 'boing']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13], [P14, p14], [P15, p15], [P16, p16]],
  { cartela: '1519', efectos, año: (t) => ((t >= P10 && t < P11) || (t >= P14 && t < P15) ? null : 1519) });
'''))
