# Ep63, grupo S6: mz-buzos (frases 13-14). Borrador con el movimiento hecho.
E = {}
E['mz-buzos'] = ('El oro que nadie encuentra', '''// MZ-BUZOS (frases 13–14), 1520 y 1521. Nueve planos, cada uno cortado en su palabra:
// 1. «The next day the Aztecs…»: el muelle al amanecer: un hombre echa al montón una barra que chorrea, lo celebra y vuelve por
//    otra; el montón crece; un niño se prueba un collar; una mujer le da la vuelta a un casco y lo estrena de olla en el brasero;
// 2. «and when Cortés came back…»: Cortés sube al cerro y señala la ciudad; con «army», los aliados saltan y llega el ejército;
// 3. «who were fed up with them…»: en la terraza, un aliado harto señala el palacio; un soldado empuja un cofre y lo abre: sale
//    una polilla; con «wanted it back» le deja a Cortés en la mano… un collarcito;
// 4. «The last emperor, Cuauhtémoc…»: de pie y sereno entre dos soldados (el tormento no se enseña), da un paso al frente;
//    Cortés se lo reclama; con «ordered» se vuelve y señala el lago; allí se abren las ondas y un soldado se asoma al pretil;
// 5. «Bernal Díaz was one of the men…»: tres buzos bajan uno tras otro y sacan una olla, un zapato y un acocil que se defiende;
// 6. «and all he ever brought up…»: Bernal saca la cabeza, escupe el agua y enseña una joyita; con «or two», otra que cuelga;
// 7. «although in the pool…»: uno se zambulle y sale con cara de haber tocado algo; con «did find another gold sun» levantan
//    otro sol de oro, con un lirio de peluca y su rana, que lo abandona; Cortés y Atom saltan;
// 8. «The soldiers ended up thinking…»: de noche, tres soldados pintan la pared con carbón y se aguantan la risa mientras Atom
//    vigila; con «Cortés» se enciende la ventanita, sueltan las cañas y se quedan helados;
// 9. «and every morning the white walls…»: Cortés abre la ventana en camisa, mira la pared llena y se pone rojo; los tres silban
//    con las manos negras; Atom encala una franja y uno, sin mirar, le pinta encima otra corona.''', r'''
import { figura } from '/atomo/plato/escenas/mini-chibi.js';
const C = T.C, K = hex('#1a1220'), a = (f) => en('lago', f), b = (f) => en('buzos', f);
const P2 = a(0.1938), P3 = a(0.4277), P4 = a(0.7059), P5 = a(0.9965), P6 = b(0.1284), P7 = b(0.2767), P8 = b(0.5263), P9 = b(0.7178);
const voz = (t, v = 7) => Math.sin(t * v) > -0.1, lin = (t, x, y) => Math.max(0, Math.min(1, (t - x) / (y - x))), entre = (t, x, y) => t >= x && t < y;
const mez = (c, d, u) => { const f = (s) => Math.round(((c >>> s) & 255) * (1 - u) + ((d >>> s) & 255) * u); return ((255 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const sombra = (x0, x1, y, u = 0.4) => { for (let x = x0; x <= x1; x++) R.pset(x, y, mez(R.pget(x, y), K, u)); };
// lo que vuela de una mano a otro sitio: de p a q, con su arco
const vuela = (p, q, u, alto = 14) => [Math.round(lerp(p[0], q[0], u)), Math.round(lerp(p[1], q[1], u) - Math.sin(u * Math.PI) * alto)];
// la pica del soldado, en la mano m y con el cuento en el suelo
const pica = (m, suelo, alto = 46) => { R.rect(m[0] - 1, suelo - alto, m[0] + 1, suelo, K); R.rect(m[0], suelo - alto, m[0], suelo - 1, C.maderaL); R.poligono([[m[0] - 3, suelo - alto], [m[0] + 3, suelo - alto], [m[0], suelo - alto - 9]], () => hex('#c8d4e4')); R.linea(m[0], suelo - alto - 9, m[0] - 3, suelo - alto, K); R.linea(m[0], suelo - alto - 9, m[0] + 3, suelo - alto, K); R.rect(m[0] - 1, m[1] - 1, m[0] + 1, m[1] + 1, hex('#f0bc90')); };

// ── 1 · el oro sale de los canales ──
const suelta = a(0.075), olla = a(0.115);
const brasero = (x, y, t) => { for (let j = 0; j < 11; j++) { const w = j < 3 ? 8 : j < 7 ? 6 - (j - 3) * 0.6 : 4 + (j - 7) * 0.9; for (let i = -Math.round(w); i <= w; i++) R.pset(x + i, y - 10 + j, Math.abs(i) >= w - 0.7 || j === 10 ? K : i < -2 ? hex('#d8845a') : i < 3 ? hex('#b0593a') : hex('#7c3a28')); }
  for (let i = -5; i <= 5; i++) { const q = 2 + Math.abs(Math.sin(t * 9 + i * 1.7)) * 3; for (let j = 0; j < q; j++) R.pset(x + i, y - 11 - j, j < 1 ? C.fuegoL : j < 3 ? C.fuego : C.brasa); } sombra(x - 9, x + 10, y + 1); R.base(x - 8, y - 11, x + 8, y, 'el brasero'); };
const p1 = (t) => {
  const g = T.orilla(R, t, { encuadre: 'rescate', monton: lin(t, 0.4, 4.1) });
  // el niño se prueba un collar
  const col = t > a(0.09), n = R.actor(EL.ninoMZ, 62, 158, t, { dir: 1, sostiene: !col, sorpresa: t < 0.9, sonrisa: t >= 0.9, brazos: entre(t, a(0.105), a(0.165)), salto: entre(t, a(0.105), a(0.165)) ? Math.round(Math.abs(Math.sin(t * 9)) * 3) : 0 });
  if (col) { for (let i = -5; i <= 5; i++) R.pset(69 + i, n.cabeza[1] + 17 - Math.round(i * i * 0.13), i % 2 ? C.oroLL : C.oro); R.disco(69, n.cabeza[1] + 19, 2, C.oro); R.pset(68, n.cabeza[1] + 18, C.oroLL); } else T.j_joya(R, 'collar', n.mano[0] + 1, n.mano[1] + 7, t);
  brasero(240, 163, t);
  // la mujer: le da la vuelta al casco, lo pone en el brasero y mueve el guiso
  const pone = tramo(t, 1.3, olla), w = R.actor(EL.vecina2MZ, Math.round(lerp(202, 214, tramo(t, 1.0, 1.7))), 163, t, { dir: 1, anda: entre(t, 1.0, 1.7), sostiene: pone < 1 ? [232, 146] : [234, 140 + Math.round(Math.sin(t * 7) * 1.5)], sorpresa: t < 0.8, sonrisa: t > olla });
  const [cx, cy] = vuela([w.mano[0] + 5, w.mano[1] + 3], [240, 152], pone, 6); T.j_joya(R, 'casco', cx, cy, t, { vuelta: t > 0.85 });
  if (pone >= 1) { const m = Math.sin(t * 7) * 3; R.linea(w.mano[0] - 1, w.mano[1], Math.round(239 + m), 146, K); R.linea(w.mano[0] + 2, w.mano[1], Math.round(242 + m), 146, K); R.linea(w.mano[0], w.mano[1], Math.round(240 + m), 146, C.maderaL); R.linea(w.mano[0] + 1, w.mano[1], Math.round(241 + m), 146, C.maderaL);
    for (let k = 0; k < 11; k++) { const q = (t * 0.8 + k / 11) % 1, X = 242 + Math.sin(q * 6 + k * 2) * (2 + q * 6) + q * 5, Y = 141 - q * 34; R.disco(Math.round(X), Math.round(Y), 1.4 + q * 3.2, (i, j) => mez(R.pget(i, j), C.calL, 0.62 * (1 - q) ** 0.8)); } }
  // el que saca las barras: de la canoa al montón, lo celebra y vuelve por otra
  const u = tramo(t, 0.35, suelta - 0.2), r = tramo(t, suelta + 1.35, a(0.19)), echa = lin(t, suelta - 0.1, suelta + 0.35), x = Math.round(lerp(lerp(84, 107, u), 86, r));
  const v = R.actor(EL.vecino1MZ, x, 163, t, { dir: r > 0 ? -1 : 1, anda: (u > 0 && u < 1) || (r > 0 && r < 1), sostiene: echa < 1 ? [x + 20, 149 - Math.round(echa * 6)] : undefined, sonrisa: t > suelta + 0.3, brazos: entre(t, suelta + 0.4, suelta + 1.3), salto: entre(t, suelta + 0.4, suelta + 1.3) ? Math.round(Math.abs(Math.sin((t - suelta) * 7)) * 3) : 0 });
  if (echa <= 0) { T.barraOro(R, v.mano[0] + 3, v.mano[1], 28, t, { lodo: 0.4, ang: 0.05 }); for (let k = 0; k < 6; k++) { const q = (t * 1.7 + k / 6) % 1; R.rect(v.mano[0] - 6 + k * 4, Math.round(v.mano[1] + 3 + q * q * 13), v.mano[0] - 6 + k * 4, Math.round(v.mano[1] + 4 + q * q * 13), C.gota); } }
  else if (echa < 1) { const [X, Y] = vuela([v.mano[0] + 3, v.mano[1]], [152, 144], echa, 12); T.barraOro(R, X, Y, 28, t, { lodo: 0.3, ang: echa * 6.3 }); }
  T.orillaDelante(R, t, { encuadre: 'rescate' });
};

// ── 2 · el ejército ──
const llega = a(0.255), ejer = a(0.355);
const p2 = (t) => {
  T.orilla(R, t, { encuadre: 'ejercito', avanza: lin(t, P2 - 0.4, a(0.41)) });
  const u = tramo(t, P2 - 0.2, llega), x = Math.round(lerp(4, 54, u)), viva = t > ejer;
  const s = (k) => viva ? Math.round(Math.abs(Math.sin((t - ejer) * 6 + k)) * 4) : 0;
  R.actor(EL.aliado2MZ, 116, 160, t, { dir: t < llega ? -1 : 1, habla: t < llega && voz(t), brazos: viva, salto: s(1.1), sonrisa: viva });
  R.actor(EL.aliado1MZ, 87, 161, t, { dir: t < llega + 0.2 ? -1 : 1, sonrisa: t > llega, dedo: entre(t, llega + 0.4, ejer), brazos: viva, salto: s(0) });
  R.actor(EL.cortesMZ, x, 163, t, { dir: 1, anda: u < 1, dedo: t > llega + 0.1 && t < ejer + 0.4, habla: t > llega && t < ejer && voz(t), sonrisa: t >= ejer, sostiene: t > ejer + 0.4 ? [x + 20, 143 + Math.round(Math.sin(t * 5))] : undefined });
  T.orillaDelante(R, t, { encuadre: 'ejercito', avanza: lin(t, P2 - 0.4, a(0.41)) });
};

// ── 3 · la ciudad callada y el cofre ──
const topa = a(0.52), abre = a(0.555), mano = a(0.595), deja = a(0.625);
const cofre = (x, y, u) => {   // 36 × 18 px, con la tapa que se levanta hacia atrás
  const M = [C.maderaSS, C.maderaS, C.madera, C.maderaL], h = Math.round(9 - u * 1), ty = y - 17;
  sombra(x - 1, x + 38, y + 1, 0.5); sombra(x + 1, x + 36, y + 2, 0.3);
  if (u > 0.05) { const H = Math.round(lerp(8, 15, u)); R.rect(x + 1, ty - H, x + 35, ty, K); for (let j = 1; j < H; j++) for (let i = 2; i < 35; i++) R.pset(x + i, ty - H + j, i < 4 || i > 32 || j < 3 ? M[2] : hex(j % 4 ? '#4a2a1e' : '#3a2018')); for (const i of [8, 27]) R.rect(x + i, ty - H + 1, x + i + 2, ty - 1, C.oroS); }
  else { R.rect(x, ty - 8, x + 36, ty, K); for (let j = 1; j < 8; j++) for (let i = 1; i < 36; i++) R.pset(x + i, ty - 8 + j, M[j < 3 ? 3 : (i * 7 + j * 3) % 11 < 2 ? 1 : 2]); for (const i of [7, 27]) R.rect(x + i, ty - 7, x + i + 2, ty - 1, C.oro); }
  R.rect(x, ty, x + 36, y, K); for (let j = 1; j < 17; j++) for (let i = 1; i < 36; i++) R.pset(x + i, ty + j, j % 6 === 0 ? M[0] : M[(i * 5 + Math.floor(j / 6) * 13 + (i >> 3)) % 17 < 3 ? 1 : j % 6 === 1 ? 3 : 2]);
  if (u > 0.05) R.rect(x + 2, ty, x + 34, ty + 2, hex('#2a1620'));
  for (const i of [7, 27]) { R.rect(x + i, ty + 1, x + i + 2, y - 1, C.oro); R.rect(x + i, ty + 1, x + i, y - 1, C.oroL); R.pset(x + i + 1, ty + 4, C.oroSS); R.pset(x + i + 1, y - 4, C.oroSS); }
  R.rect(x + 16, ty + 2, x + 21, ty + 8, K); R.rect(x + 17, ty + 3, x + 20, ty + 7, C.oro); R.rect(x + 18, ty + 4, x + 19, ty + 6, K);
  R.base(x, ty, x + 36, y, 'el cofre');
};
// el collarcito que cuelga de (x, y), con su destello f 0–1
const colgante = (x, y, t, f = 0) => { const m = Math.sin(t * 5) * 1.2; for (let i = 0; i <= 26; i++) { const q = i / 26 * Math.PI * 2, X = Math.round(x + Math.sin(q) * 4.4 + (1 - Math.cos(q)) * m * 0.5), Y = Math.round(y + 7.5 - Math.cos(q) * 7.5); R.pset(X, Y, i % 2 ? C.oroLL : C.oro); R.pset(X + (Math.sin(q) >= 0 ? 1 : -1), Y, C.oroSS); }
  R.disco(Math.round(x + m), Math.round(y + 17), 2.6, C.oroSS); R.disco(Math.round(x + m), Math.round(y + 17), 1.7, C.jade); R.pset(Math.round(x + m) - 1, Math.round(y + 16), C.jadeL);
  if (f > 0) { const l = Math.round(7 * Math.sin(Math.min(1, f) * Math.PI)); for (let i = -l; i <= l; i++) { const c = Math.abs(i) < l * 0.5 ? C.calL : C.oroLL; R.pset(Math.round(x + 5 + i), Math.round(y + 4), c); R.pset(Math.round(x + 5), Math.round(y + 4 + i), c); } } };
const p3 = (t) => {
  T.ciudad(R, t, { encuadre: 'caida' });
  const u = tramo(t, P3 - 0.1, topa), cx = Math.round(lerp(188, 154, u)), ab = tramo(t, abre, abre + 0.35), da = lin(t, deja - 0.45, deja), visto = t > deja + 0.45;
  R.actor(EL.aliado1MZ, 60, 160, t, { dir: 1, enfado: t < topa + 0.3, habla: t < topa && voz(t, 9), dedo: entre(t, P3 + 0.2, topa), sorpresa: t > deja + 0.2 });
  const paso = tramo(t, topa, topa + 0.7), c = R.actor(EL.cortesMZ, Math.round(lerp(94, 110, paso)), 162, t, { dir: 1, anda: paso > 0 && paso < 1, sostiene: t > mano ? [133, 142] : undefined, dedo: entre(t, abre - 0.1, mano), habla: entre(t, abre, mano) && voz(t), sonrisa: entre(t, topa, deja), sorpresa: entre(t, deja, deja + 0.45), enfado: visto });
  cofre(cx, 162, ab);
  const busca = entre(t, abre + 0.3, deja - 0.45), s = R.actor(EL.soldado1MZ, cx + 38, 162, t, { dir: -1, anda: u > 0 && u < 1, sostiene: u < 1 ? [cx + 34, 150] : busca || (da > 0 && da < 1) ? [cx + 30, 139 + Math.round(busca ? Math.sin(t * 12) * 2 : 0)] : undefined, triste: t > abre + 0.6, enfado: u < 1, brazos: t > deja + 0.15 && t < deja + 1.0 });
  if (t > abre + 0.75) { const de = [s.mano[0], s.mano[1]], [X, Y] = da <= 0 ? de : da < 1 ? vuela([cx + 30, 139], [c.mano[0], c.mano[1]], da, 12) : [c.mano[0], c.mano[1]]; colgante(X, Y, t, da >= 1 ? lin(t, deja, deja + 0.6) : 0); }
  // la polilla que vivía en el cofre
  if (t > abre + 0.2) { const q = t - abre - 0.2, X = Math.round(cx + 18 + Math.sin(q * 4) * 12 + q * 9), Y = Math.round(138 - q * 15 + Math.sin(q * 11) * 3), al = Math.sin(t * 22) > 0 ? 6 : 3; for (const d of [-1, 1]) { R.poligono([[X, Y - 2], [X + d * al, Y - 6], [X + d * (al + 1), Y - 1], [X, Y + 2]], () => K); R.poligono([[X, Y - 1], [X + d * (al - 1), Y - 5], [X + d * al, Y - 2], [X, Y + 1]], () => C.calL); R.poligono([[X, Y + 1], [X + d * (al - 1), Y + 1], [X + d * (al - 2), Y + 5]], () => C.cal); } R.rect(X, Y - 3, X, Y + 4, K); R.pset(X - 1, Y - 5, K); R.pset(X + 1, Y - 5, K); }
  T.ciudadDelante(R, t, { encuadre: 'caida' });
};

// ── 4 · Cuauhtémoc señala el lago ──
const vuelve = a(0.895), senala = a(0.925), onda = a(0.945);
const p4 = (t) => {
  const o = { encuadre: 'terraza', onda: tramo(t, onda, a(1.03)) };
  T.llegada(R, t, o);
  // donde señala, el agua se abre en ondas, y debajo tiembla lo que se fue al fondo
  const br = tramo(t, onda + 0.1, a(0.985)); if (br > 0) { R.recorte([204, 98, 268, 128]);
    for (let j = -8; j <= 8; j++) for (let i = -20; i <= 20; i++) { const d = Math.hypot(i / 20, j / 7.5); if (d < 1 && Math.sin(i * 0.7 + t * 5 + Math.sin(j * 1.3 + t * 3) * 1.6) > d * 1.6 - 0.7) R.pset(236 + i, 114 + j, mez(R.pget(236 + i, 114 + j), d < 0.45 ? C.oroL : C.oro, 0.85 * br * (1 - d * 0.55))); }
    for (let k = 0; k < 4; k++) { const q = (t * 0.75 + k / 4) % 1, rx = (6 + q * 24) * br, ry = rx * 0.27; for (let n = 0; n < 110; n++) { const an = n / 110 * Math.PI * 2, X = Math.round(236 + Math.cos(an) * rx), Y = Math.round(114 + Math.sin(an) * ry); R.pset(X, Y, mez(R.pget(X, Y), C.calL, 0.95 * (1 - q * q))); R.pset(X, Y + 1, mez(R.pget(X, Y + 1), hex('#5a2458'), 0.5 * (1 - q))); } } R.recorte(null); }
  // Cortés llega y se lo reclama, con la mano abierta
  const u = tramo(t, P4 - 0.2, a(0.775)), xc = Math.round(lerp(30, 57, u));
  const s1 = R.actor(EL.soldado1MZ, 112, 159, t, { dir: 1, sostiene: [128, 147], sorpresa: t > onda + 0.35 });
  pica(s1.mano, 159);
  R.actor(EL.cortesMZ, xc, 163, t, { dir: 1, anda: u > 0 && u < 1, sostiene: entre(t, a(0.775), onda + 0.2) ? [xc + 22, 148 + Math.round(Math.sin(t * 5) * 1.5)] : undefined, habla: entre(t, a(0.775), a(0.85)) && voz(t), enfado: t < onda + 0.2, sorpresa: t > onda + 0.35 });
  // Cuauhtémoc da un paso al frente cuando la voz lo nombra; sereno, sin mirar a Cortés
  const pc = tramo(t, a(0.775), a(0.808));
  R.actor(EL.cuauhtemocMZ, Math.round(lerp(156, 150, pc)), Math.round(lerp(157, 161, pc)), t, { dir: t < vuelve ? -1 : 1, anda: pc > 0 && pc < 1, dedo: t > senala, habla: entre(t, a(0.845), a(0.925)) && voz(t, 6) });
  const corre = tramo(t, onda + 0.25, a(0.992)), x2 = Math.round(lerp(190, 208, corre));
  R.actor(EL.soldado2MZ, x2, 159, t, { dir: t < onda + 0.1 ? -1 : 1, anda: corre > 0 && corre < 1, enfado: t < vuelve, sorpresa: t > onda + 0.15 });
  T.llegadaDelante(R, t, o);
};

// ── 5 · los que bucean ──
const pica5 = b(0.108);
const p5 = (t) => {
  const s = [tramo(t, b(0.035), b(0.055)), tramo(t, b(0.062), b(0.085)), tramo(t, b(0.088), b(0.1)) * (t < pica5 ? 1 : 0)];
  const o = { encuadre: 'buceo', turbia: 0.15 + 0.7 * lin(t, P5 + 0.6, P6), saca: s };
  const g = T.fondo(R, t, o);
  [['soldado1MZ', P5 - 1.1, b(0.022)], ['bernalSinCascoMZ', P5 - 0.35, b(0.05)], ['soldado3MZ', P5 - 0.7, b(0.045)]].forEach(([d, t0, t1], k) => {
    const u = lin(t, t0, t1), p = g.baja(k, u), m = g.manos[k], hurga = Math.sin(t * 9 + k * 2) * 3;
    const huye = k === 2 ? tramo(t, pica5, pica5 + 0.45) : 0, tira5 = huye * (3 + Math.sin(t * 30) * 1.5);
    const r = T.i_nada(R, EL[d], p.x - Math.round(huye * 16), p.y - Math.round(huye * 9), t, { dir: p.dir, ang: p.ang * (1 - huye * 0.9), prisa: huye ? 16 : 7, calzones: true, cachetes: huye === 0, sorpresa: huye > 0, brazos: u > 0.75 ? [m[0] + (huye ? 6 : hurga), m[1] - (huye ? 16 + tira5 : s[k] > 0.3 ? 8 : 0)] : true });
    if (huye > 0) { T.i_acocil(R, r.mano[0] + 9, r.mano[1] + 3, t * 2, { dir: -1 }); for (let i = 0; i < 9; i++) { const q = (t * 1.1 + i / 9) % 1; T.i_burbuja(R, r.boca[0] + Math.sin(q * 9 + i) * 5, r.boca[1] - 4 - q * 46, 1.4 + (i % 3), hex('#eafcd8')); } }
  });
  T.fondoDelante(R, t, o);
};

// ── 6 · la joyita ──
const saca = b(0.165), alza = b(0.19), joya = b(0.205), otra = b(0.236);
const p6 = (t) => {
  const g = T.fondo(R, t, { encuadre: 'superficie' });
  const u = tramo(t, P6 + 0.1, saca), y = Math.round(lerp(236, 180, u)), al = tramo(t, alza, joya);
  if (u < 1) for (let k = 0; k < 16; k++) { const q = (t * 1.6 + k / 16) % 1; T.i_burbuja(R, 135 + Math.sin(k * 2.7) * 15, 173 - q * 9 + Math.cos(k * 1.9) * 4, 1 + (k % 3) * 0.9, C.calL); }
  const f = figura(R, EL.bernalSinCascoMZ, g.buzo[0], y, t, { dir: 1, sostiene: al > 0 ? [g.brazo[0] - Math.round((1 - al) * 6), g.brazo[1] + Math.round((1 - al) * 16)] : undefined, sorpresa: entre(t, saca - 0.1, alza), sonrisa: t > joya });
  if (f?.mano && al > 0) { const jx = f.mano[0] + 2, jy = f.mano[1] - 8, bri = tramo(t, joya, joya + 0.3), o2 = tramo(t, otra, otra + 0.3);
    if (bri > 0) for (let k = 0; k < 8; k++) { const an = k * Math.PI / 4 + t * 0.7, r0 = 9 + Math.sin(t * 4 + k * 3) * 1.2, r1 = r0 + (k % 2 ? 3 : 6) * bri; R.linea(Math.round(jx + Math.cos(an) * r0), Math.round(jy + Math.sin(an) * r0), Math.round(jx + Math.cos(an) * r1), Math.round(jy + Math.sin(an) * r1), k % 2 ? C.oroL : C.oroLL); }
    T.i_joyita(R, jx, jy, t, { s: 1 });
    if (o2 > 0) { const m = Math.sin(t * 6) * 1.6, X0 = f.mano[0] + 6, Y0 = f.mano[1] + 1, L = Math.round(11 * o2), X = Math.round(X0 + 1 + m), Y = Y0 + L; R.linea(X0, Y0, X, Y - 2, K); R.linea(X0 + 1, Y0, X + 1, Y - 2, C.grana); R.disco(X, Y + 1, 4.2, C.oroSS); R.disco(X, Y + 1, 3.2, C.oro); R.disco(X, Y + 1, 1.4, C.jade); R.pset(X - 2, Y - 1, C.oroLL); R.pset(X - 1, Y - 1, C.oroLL); R.pset(X - 2, Y, C.oroLL); } }
  // el chorro de agua que escupe
  if (entre(t, saca, alza + 0.2)) for (let k = 0; k < 56; k++) { const q = ((t - saca) * 1.8 + k / 56) % 1; if (q > (t - saca) * 2.2) continue; const X = 150 + q * 30, Y = y - 34 - Math.sin(q * 2.4) * 9 + q * q * 34; R.rect(Math.round(X), Math.round(Y + (k % 3) - 1), Math.round(X) + 1, Math.round(Y + (k % 3)) + (q > 0.6 ? 0 : 1), k % 3 ? C.lago3 : C.calL); }
  T.fondoDelante(R, t, { encuadre: 'superficie' });
};

// ── 7 · otro sol en el estanque ──
const tira = b(0.40), fuera = b(0.462), brinca = b(0.482);
const rana = (x, y, t, u) => { const c = [hex('#2e6a2c'), hex('#6cc048'), hex('#b8ec78')], est = u > 0 && u < 1; for (let j = 0; j < 6; j++) { const w = [2, 3, 4, 5, 5, 4][j]; for (let i = -w; i <= w; i++) R.pset(x + i, y - 5 + j, Math.abs(i) === w || j === 5 ? K : j < 2 ? c[2] : c[1]); } for (const d of [-1, 1]) { R.rect(x + d * 3 - 2, y - 9, x + d * 3 + 1, y - 5, K); R.rect(x + d * 3 - 1, y - 8, x + d * 3, y - 5, C.calL); R.rect(x + d * 3 - (d > 0 ? 0 : 1), y - 7, x + d * 3 - (d > 0 ? 0 : 1), y - 6, K); if (est) { R.linea(x + d * 4, y, x + d * 8, y + 5, K); R.linea(x + d * 4, y - 1, x + d * 8, y + 4, c[1]); } } R.rect(x - 1, y - 3, x + 1, y - 3, c[0]); };
const p7 = (t) => {
  const s = tramo(t, tira, fuera), o = { encuadre: 'estanque', sale: s };
  const g = T.fondo(R, t, o), busca = t < tira, sx = g.sol.x, sy = g.sol.y - g.sol.r;
  // el lirio que se queda de peluca, con su rana, que salta al agua
  { const y = Math.min(130, sy + 2), hoja = [hex('#1e5a30'), hex('#3c8c40'), hex('#74bc50'), hex('#a8dc78')]; for (let j = -5; j <= 9; j++) for (let i = -21; i <= 21; i++) { const cae = Math.abs(i) > 9 ? (Math.abs(i) - 9) ** 1.5 * 0.2 * s : 0, d = Math.hypot(i / 20, (j - cae) / 4.4); if (d > 1 || (Math.abs(i - 4) < 1.4 && j > 0)) continue; R.pset(sx + i, Math.round(y + j), d > 0.87 ? K : (i * 3 + j * 5) % 9 === 0 ? hoja[1] : j - cae < -1 ? hoja[3] : hoja[2]); }
    ['......k......', '..kk.kWk.kk..', '.kWWkWWWkWWk.', '.kpWWWpWWWpk.', 'kWkpWWYWWpkWk', 'kWWWpYYYpWWWk', '.kpWWWYWWWpk.', '..kkkkkkkkk..'].forEach((f, j) => { for (let i = 0; i < 13; i++) if (f[i] !== '.') R.pset(sx - 17 + i, Math.round(y - 9 + j), { k: hex('#8a4a6a'), W: C.calL, p: hex('#f2b4cc'), Y: C.oro }[f[i]]); });
    const sal = lin(t, brinca, brinca + 0.55), [X, Y] = vuela([sx + 9, y - 1], [148, 144], sal, 26); if (sal < 1) rana(X, Y, t, sal); else for (let k = 0; k < 3; k++) { const q = (t - brinca - 0.55) * 1.4 - k * 0.22; if (q > 0 && q < 1) for (let n = 0; n < 40; n++) { const an = n / 40 * Math.PI * 2; R.pset(Math.round(148 + Math.cos(an) * q * 17), Math.round(143 + Math.sin(an) * q * 3.4), C.calL); } } }
  // al sacarlo, el agua salpica
  if (entre(t, tira + 0.2, fuera + 0.5)) for (let k = 0; k < 34; k++) { const q = ((t - tira) * 1.5 + k / 34) % 1, d = k % 2 ? 1 : -1, X = 170 + d * (22 + q * (10 + (k % 5) * 7)), Y = 134 - Math.sin(q * Math.PI) * (10 + (k * 7) % 22); R.rect(Math.round(X), Math.round(Y), Math.round(X), Math.round(Y) + 1, k % 3 ? C.lago3 : C.calL); }
  // buscan a tientas; el de la izquierda se zambulle, sale con cara de haber tocado algo y tiran los dos a la vez
  const zam = tramo(t, b(0.312), b(0.327)) - tramo(t, b(0.352), b(0.367));
  if (zam > 0.5) for (let k = 0; k < 12; k++) { const q = (t * 1.5 + k / 12) % 1; T.i_burbuja(R, 131 + Math.sin(k * 2.3) * 9, 134 - q * 7, 1 + (k % 3) * 0.8, C.calL); }
  R.recorte([0, 0, 319, 147]);
  g.soldados.forEach(([x, y], k) => R.actor(EL[k ? 'soldado2MZ' : 'soldado1MZ'], x, y + (k ? 0 : Math.round(zam * 24)), t, { dir: k ? -1 : 1, tocado: '', sostiene: busca ? [k ? 190 + Math.sin(t * 6) * 5 : 150 + Math.sin(t * 5) * 5, 136] : g.manos[k], habla: k === 1 && entre(t, P7 + 0.3, b(0.31)) && voz(t), enfado: entre(t, tira, fuera), sorpresa: k === 0 ? entre(t, b(0.352), tira) : entre(t, b(0.372), tira), sonrisa: t > fuera }));
  R.recorte(null);
  T.fondoDelante(R, t, o);
  const v = t > b(0.45), sa = v ? Math.round(Math.abs(Math.sin((t - b(0.45)) * 6)) * 4) : 0, ca = tramo(t, P7 + 0.1, b(0.355));
  R.actor(EL.cortesMZ, Math.round(lerp(318, 268, ca)), 174, t, { dir: -1, anda: ca > 0 && ca < 1, dedo: entre(t, b(0.355), b(0.42)), habla: entre(t, b(0.355), b(0.41)) && voz(t), brazos: v, sonrisa: v, salto: sa });
  T.AT.atom(R, 92, 172 - (v ? Math.round(Math.abs(Math.sin((t - b(0.45)) * 7)) * 4) : 0), t, { dir: 1, pose: v ? 'brazos' : 'piensa', cara: v ? 'sonrisa' : entre(t, tira, b(0.45)) ? 'sorpresa' : 'normal' });
};

// ── 8 · la pared de noche ──
const luz = b(0.68);
const p8 = (t) => {
  const pinta = lin(t, P8 - 0.1, b(0.684)), g = T.casa(R, t, { encuadre: 'noche', pinta }), pilla = t > luz + 0.12;
  // se enciende la ventanita: detrás de la reja, la sombra de una gorra con pluma
  const l = tramo(t, luz, luz + 0.12); if (l > 0) { const f = 0.85 + Math.sin(t * 17) * 0.08; for (let y = 88; y <= 108; y++) for (let x = 80; x <= 97; x++) { const c = R.pget(x, y), osc = ((c & 255) + ((c >> 8) & 255) + ((c >> 16) & 255)) < 165; const gorra = (y > 97 && Math.hypot((x - 89) / 5, (y - 103) / 6) < 1) || (y >= 95 && y <= 98 && Math.abs(x - 88) < 6) || (y < 96 && y > 89 && Math.abs(x - 92 - (96 - y) * 0.35) < 1.2); if (x === 80 || x === 97 || y === 88 || y === 108 || (x - 80) % 4 === 0) continue; if (osc) R.pset(x, y, gorra ? hex('#5a2c14') : mez(c, y > 102 ? hex('#ffb84a') : hex('#ffe89a'), l * f)); }
    for (let y = 84; y < 162; y++) for (let x = 64; x < 124; x++) { const d = Math.hypot((x - 88) / 30, (y - 104) / 46); if (d < 1 && !(x >= 80 && x <= 97 && y >= 88 && y <= 108) && ((x + y) & 1)) R.pset(x, y, mez(R.pget(x, y), C.fuegoL, 0.3 * (1 - d) * l * f)); } }
  T.AT.atom(R, 84, 161, t, { dir: pilla ? 1 : Math.sin(t * 1.9) > 0 ? 1 : -1, pose: pilla ? 'brazos' : 'piensa', cara: pilla ? 'sorpresa' : 'normal' });
  const manos = ['soldado1MZ', 'soldado2MZ', 'soldado3MZ'].map((d, k) => { const x = [110, 170, 236][k], q = g.puntas[k], ri = !pilla && Math.sin(t * 15 + k * 2) > 0 && Math.sin(t * 2.3 + k * 2.1) > -0.3; return R.actor(EL[d], x, 160, t, { dir: pilla ? -1 : 1, sostiene: pilla ? undefined : [x + 22, Math.round(lerp(146, 134, (150 - q[1]) / 60))], sonrisa: !pilla, sorpresa: pilla, salto: ri ? 1 : 0 }).mano; });
  T.casaDelante(R, t, { encuadre: 'noche', pinta, puntas: g.puntas, manos: pilla ? undefined : manos });
  if (pilla) { const q = Math.min(1, (t - luz - 0.12) / 0.28) ** 2; [110, 170, 236].forEach((x, k) => { const [X, Y] = g.puntas[k]; T.g_cana(R, x + 18, Math.round(lerp(144, 165, q)), Math.round(lerp(X, x + 47, q)), Math.round(lerp(Y, 164 + k % 2, q))); }); }
};

// ── 9 · la pared de día ──
const mira = b(0.79), arde = b(0.905), sale = b(0.945);
// por dónde va el carbón de la corona nueva (u 0–1), con el mismo recorrido que pinta el decorado (87, 93, ×1,16)
const arco = (cx, cy, rx, ry) => Array.from({ length: 13 }, (_, k) => [cx + Math.cos(k / 12 * Math.PI * 2) * rx, cy + Math.sin(k / 12 * Math.PI * 2) * ry]);
const COR = [[[2, 2], [32, 2], [31, 8], [3, 8], [2, 2]], [[3, 8], [5, 21], [11, 12], [17, 25], [23, 12], [29, 21], [31, 8]], arco(5, 23.5, 2.2, 2.2), arco(17, 27.5, 2.2, 2.2), arco(29, 23.5, 2.2, 2.2), arco(9, 5, 1.2, 1.2), arco(17, 5, 1.2, 1.2), arco(25, 5, 1.2, 1.2), arco(10, 33, 3.4, 2), arco(23, 36, 3.4, 2)]
  .flatMap((p) => p.slice(1).map((q, k) => [p[k], q, Math.hypot(q[0] - p[k][0], q[1] - p[k][1])])), LCOR = COR.reduce((n, q) => n + q[2], 0) + 12;
const enCor = (u) => { let q = u * LCOR; for (const [p0, p1, l] of COR) { if (q <= l) return [Math.round(87 + lerp(p0[0], p1[0], q / l) * 1.16), Math.round(93 + lerp(p0[1], p1[1], q / l) * 1.16)]; q -= l; } return [115, 135]; };
const nota = (x, y, c0) => { for (const [a1, b1, c] of [[-1, 0, C.calL], [1, 0, C.calL], [0, -1, C.calL], [0, 1, C.calL], [0, 0, c0]]) nota1(x + a1, y + b1, c); };
const nota1 = (x, y, c) => { R.rect(x + 2, y - 7, x + 2, y, c); R.rect(x + 2, y - 7, x + 5, y - 6, c); R.rect(x + 5, y - 6, x + 5, y - 4, c); R.disco(x + 1, y, 1.4, c); };
const p9 = (t) => {
  const cal = lin(t, b(0.775), b(0.975)), o = { encuadre: 'manana', abre: tramo(t, P9 + 0.2, b(0.76)), cal };
  const g = T.casa(R, t, o), rojo = tramo(t, arde, arde + 0.5);
  R.recorte(g.ventana);
  const sube = tramo(t, b(0.735), b(0.765)), cd = t < b(0.80) || entre(t, b(0.84), b(0.87)) ? 1 : -1;
  R.actor(EL.cortesCamisaMZ, 221, Math.round(lerp(100, 87, sube)), t, { dir: cd, sorpresa: entre(t, mira, arde), enfado: t > arde, pal: rojo > 0 ? { S: mez(hex('#f6c290'), hex('#ee5a3c'), rojo), s: mez(hex('#d48a5a'), hex('#b02c24'), rojo) } : undefined });
  R.recorte(null);
  // el vapor de las orejas
  if (t > arde + 0.35) for (const d of [-1, 1]) for (let k = 0; k < 6; k++) { const q = (t * 1.5 + k / 6) % 1; R.disco(Math.round(228 + d * (9 + q * 13)), Math.round(68 - q * 13 + Math.sin(k + t * 5)), 1.2 + q * 2.2, (i, j) => mez(R.pget(i, j), C.calL, 0.85 * (1 - q))); }
  // los tres vuelven a su sitio de puntillas y silban, con las manos negras
  const van = tramo(t, P9 - 0.1, b(0.755));
  [['soldado1MZ', 155, 141, 163], ['soldado2MZ', 175, 191, 164], ['soldado3MZ', 250, 270, 163]].forEach(([d, x0, x1, y], k) => {
    const x = Math.round(lerp(x0, x1, van)), anda = van < 1, dir = anda ? Math.sign(x1 - x0) : k === 0 ? (cal > 0.72 ? 1 : -1) : k === 1 ? 1 : -1, silba = !anda && Math.sin(t * 5 + k * 1.7) > -0.5, pinta = k === 0 && cal > 0.74 && cal < 0.985;
    if (pinta) { const [X, Y] = enCor((cal - 0.74) / 0.24); T.g_cana(R, x + 1, 153, X, Y); }
    const ac = R.actor(EL[d], x, y, t, { dir, anda, habla: silba, sostiene: pinta ? [x + (dir > 0 ? 20 : -6), y - 12] : [x + 7 + dir * 9, y - 4 - Math.round(Math.sin(t * 5 + k))] });
    // las manos, negras de carbón, y un tizne en la mejilla
    { const [X, Y] = ac.mano; for (let a1 = -1; a1 <= 1; a1++) for (let b1 = -1; b1 <= 1; b1++) R.pset(X + a1, Y + b1, hex('#332c3a')); R.pset(X, Y - 1, hex('#7c7688')); R.pset(X - 1, Y, hex('#5a5464')); const o1 = x + (dir > 0 ? 2 : 12); R.rect(o1 - 1, y - 8, o1 + 1, y - 6, hex('#241e2a')); R.rect(ac.cabeza[0] + dir - 1, ac.cabeza[1] + 8, ac.cabeza[0] + dir, ac.cabeza[1] + 8, hex('#4a3a3a')); }
    if (silba || !anda) for (let n = 0; n < 2; n++) { const q = (t * 0.7 + n / 2 + k * 0.3) % 1; if (q < 0.85) nota(Math.round(x + 7 + dir * (9 + q * 7) + Math.sin(q * 7) * 2), Math.round(y - 20 - q * 20), k === 1 ? C.anil : C.grana); }
  });
  const ve = t > sale, m = T.AT.atom(R, 66, 165 - (ve ? Math.round(Math.abs(Math.sin((t - sale) * 9)) * 3) : 0), t, { dir: ve || cal < 0.72 ? 1 : -1, pose: cal < 0.72 ? 'sostiene' : ve ? 'brazos' : 'quieto', cara: ve ? 'sorpresa' : cal > 0.72 ? 'sonrisa' : 'normal' });
  T.casaDelante(R, t, { ...o, mano: [Math.round(m.mano[0]), Math.round(m.mano[1])] });
};

const año = (t) => (t < P2 ? 1520 : 1521);
const efectos = [
  [0.45, 'chof'], [suelta + 0.33, 'golpecito'], [olla, 'toc'], [olla + 0.25, 'burbujas', { dur: 1.4 }],
  [P2 + 0.1, 'pasos'], [ejer, 'boom'], [ejer + 0.1, 'publico', { dur: 1.5 }],
  [P3 + 0.2, 'carro', { largo: 1.4 }], [abre - 0.12, 'cerrojo'], [abre + 0.05, 'puerta'], [deja, 'brillo'],
  [onda, 'ola'],
  [P5 + 0.1, 'chof'], [P5 + 0.5, 'burbujas', { dur: 2 }], [pica5, 'boing'],
  [P6 + 0.25, 'chof'], [b(0.313), 'chof'], [joya, 'brillo'], [otra, 'pop'],
  [tira, 'ola'], [fuera, 'brillo'], [brinca, 'boing'], [brinca + 0.55, 'chof'],
  [P8 + 0.3, 'lapiz'], [b(0.6), 'lapiz'], [luz, 'miau'],
  [P9 + 0.3, 'puerta'], [b(0.775), 'papel'], [b(0.85), 'papel'], [arde, 'vapor'], [sale, 'lapiz']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9]], { efectos, año });
''')
