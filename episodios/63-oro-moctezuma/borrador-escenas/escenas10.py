E = {}

E['mz-cierre'] = ('Dónde está', r'''// MZ-CIERRE (frases 21 y 22), sin cartela. Doce planos; cada uno corta en la palabra que toca:
//  1. (2026) «To this day nobody has found»: el desierto de Utah: Atom corre detrás de los cargadores transparentes y cada uno se deshace en
//     polvo de oro cuando va a tocarlo; el último en irse es el sol («took anything»); un coyote cruza la carretera, huele el rastro y se queda mirando a Atom;
//  2. (2026) «and you don't need a hiding place»: Atom hace fuerza, levanta la piedra («hiding place») y una lagartija lo mira con cara de «¿qué?»;
//     la vuelve a bajar con cuidado («where the gold went»);
//  3. (sin año) «A French privateer»: el corsario llega colgado de una cuerda, cae detrás del arca y la abre («stole»): la luz le da en la cara; un
//     marinero levanta las manos y el otro, que se iba de puntitas con una barra, la suelta («attacked»); Atom se asoma por un barril;
//  4. (sin año) «since gold doesn't rust»: Atom le limpia el polvo a una corona y brilla como nueva; el casco de hierro de al lado se deshace en
//     óxido («rust»); tira la corona al crisol («people kept melting»), el orfebre jala la cadena y sale una barra («use it again»);
//  5. (sin año) «Cortés's bars ended up as coins»: Atom empuja el oro por una mesa que cruza las épocas: la barra se hace monedas («coins») y las
//     monedas, cadena («chains»); la mano de cada época la deja, la toca y la levanta;
//  6. (2026) «by now there's hardly any way»: Atom compara el dibujo de la barra con el escaparate; una ola de brillos lo enciende todo («hardly any
//     way») y ya no sabe cuál es («recognize»);
//  7. (2026, de noche) «Some of it is probably still»: en corte: el obrero levanta la tapa; abajo las barras se encienden («under the streets»); a una
//     señora se le cae el monedero («waiting») y él corre a devolvérselo («honest»); el oro del lodo contesta («Félix»);
//  8. (sin año) «scattered around the world»: de México salen volando una moneda, una cadena, un anillo, una copa, un reloj y una barrita, y donde caen
//     se encienden luces; Atom no sabe a cuál seguir («without anyone knowing it») y se le ocurre algo;
//  9. (2026) «Ever since I started»: GAG 6: Atom le da la mano a todo el que pasa y no la suelta hasta mirarle el anillo con la lupa; la tercera se va
//     de espaldas y se lo lleva a rastras («rings»);
// 10. (2026) «because a little bit»: la lupa llega al anillo y dentro del destello gira el sol de oro («Montezuma's gold»);
// 11. (2026) «on anybody's hand right now»: Atom mira a cámara, baja los ojos a nuestra mano («hand»), le llega el brillo de nuestro anillo, lo mira con
//     la lupa y se la pone en el ojo, que se ve enorme y nos busca («So where do you think»);
// 12. (sin año) «under the city, in Utah, or in a ring like yours?»: una chispa enciende la ciudad («city»), la laguna («Utah») y el anillo («ring»);
//     se quedan los tres encendidos y vivos.''', r'''
const C = T.C, K = hex('#141020'), BL = hex('#ffffff'), ri = Math.round, clamp = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v)), suave = (u) => { u = clamp(u); return u * u * (3 - 2 * u); }, lin = (t, p, q) => clamp((t - p) / Math.max(1e-6, q - p));
const mz = (p, q, u) => { u = clamp(u); const f = (d) => Math.round(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const H = (...v) => v.map((q) => hex(q));
// los instantes, en segundos de la escena con la voz de hoy, pasados a fracciones de su frase (s: la frase 21; z: la 22)
const s = (x) => en('fundido', (x - 0.5) / 27.62), z = (x) => en('anillo', (x - 28.52) / 27.919);
// un valor que va por tramos: [[instante, valor], …]
const tramos = (t, L) => { if (t <= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (t < L[i][0]) return lerp(L[i - 1][1], L[i][1], (t - L[i - 1][0]) / (L[i][0] - L[i - 1][0])); return L[L.length - 1][1]; };
const px = (x, y, c, a = 1) => { x = ri(x); y = ri(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, a >= 1 ? c : mz(R.pget(x, y), c, a)); };
// la sombra de contacto: (x, y) el centro y el suelo; w, medio ancho; al, lo que ha saltado
const sombra = (x, y, w = 8, al = 0) => { x = ri(x); y = ri(y); const n = w * (1 - Math.min(0.5, al * 0.02)); for (let j = -1; j <= 1; j++) for (let i = -Math.ceil(n); i <= n; i++) if ((i / n) ** 2 + j * j * 0.45 < 1 && y + j < 180) px(x + i, y + j, K, 0.42 / (1 + al * 0.05)); };
const act = (def, x, y, t, o = {}) => { x = ri(x); y = ri(y); if (o.sombra !== false) sombra(x + 7, y, 8, o.salto ?? 0); return R.actor(def, x, y, t, o); };
const atom = (x, y, t, o = {}) => { x = ri(x); y = ri(y); const al = ri(o.salto ?? 0); if (o.sombra !== false) sombra(x, y, 7 * (o.s ?? 1), al); return T.AT.atom(R, x, y - al, t, o); };
const chispa = (x, y, r = 3, c = C.oroLL) => { for (let i = -r; i <= r; i++) { px(x + i, y, c, 1 - Math.abs(i) / (r + 1)); px(x, y + i, c, 1 - Math.abs(i) / (r + 1)); } px(x, y, BL); };
// un destello que nace en t0, crece y se va
const destello = (x, y, t, t0, r = 7, c = C.oroLL, dura = 0.5) => { const u = (t - t0) / dura; if (u > 0 && u < 1) chispa(ri(x), ri(y), Math.max(1, ri(Math.sin(u * Math.PI) * r)), c); };
// granos que saltan de (x, y) en t0 y caen
const salta = (x, y, t, t0, n, C2, k = 0, o = {}) => { const d = o.dura ?? 0.8, u = (t - t0) / d; if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const vx = (hs(i, k, 3) - 0.5) * (o.ancho ?? 40) + (o.va ?? 0), vy = (o.alto ?? 14) * (0.5 + hs(i, k, 4) * 0.7), X = x + vx * u, Y = y - vy * 4 * u * (1 - u); px(X, Y, C2[i % C2.length]); if (i % 3 === 0) px(X + 1, Y, C2[i % C2.length]); } };
// una nubecita de polvo: bolitas que crecen, suben un poco y se encogen
const polvo = (x, y, t, t0, c, o = {}) => { const u = (t - t0) / (o.dura ?? 0.9), rr = o.r ?? 12, n = o.n ?? 5; if (u <= 0 || u >= 1) return; for (let k = 0; k < n; k++) { const a = ((k + (hs(k, 9) - 0.5) * 0.9) / (n - 1) - 0.5) * 2, X = x + a * rr * (0.45 + Math.sqrt(u) * 0.9), Y = y - 2 - hs(k, 10) * 3 - u * (3 + hs(k, 8) * 9) * (1 - Math.abs(a) * 0.4), r = (1 + hs(k, 7) ** 2 * 4.4) * Math.sin(Math.min(1, u * 1.1 + 0.18) * Math.PI) + 0.4; for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) if (Math.hypot(i, j) <= r && Y + j <= y + 1) px(X + i, Y + j, j + i * 0.4 < -r * 0.25 ? mz(c, BL, 0.4) : c, 0.7 - 0.25 * u); } };
// algo que se deshace en granos de oro: nacen repartidos por su bulto (x0–x1, y0–y1) y el viento se los lleva
const deshace = (x0, y0, x1, y1, t, t0, n, k = 0, o = {}) => { for (let i = 0; i < n; i++) { const d = hs(i, k, 11) * 0.35, u = (t - t0 - d) / (o.dura ?? 1.1); if (u <= 0 || u >= 1) continue; const r0 = hs(i, k, 12), r1 = hs(i, k, 13), re = o.redondo ? Math.sqrt(r0) : 1, X0 = o.redondo ? (x0 + x1) / 2 + Math.cos(r1 * 6.283) * re * (x1 - x0) / 2 : lerp(x0, x1, r0), Y0 = o.redondo ? (y0 + y1) / 2 + Math.sin(r1 * 6.283) * re * (y1 - y0) / 2 : lerp(y0, y1, r1), X = X0 - (12 + hs(i, k, 14) * 34) * u * u - 3 * u, Y = Y0 - Math.sin(u * 3) * 5 * hs(i, k, 15) + u * u * 5, c = [C.oroLL, C.oroL, C.oro][i % 3]; px(X, Y, c, u < 0.6 ? 1 : (1 - u) / 0.4); if (i % 4 === 0) { px(X + 1, Y, c, 1 - u); px(X, Y + 1, C.oroS, 1 - u); } } };
// una luz redonda, tramada
const luz = (x, y, rx, ry, c, f) => { if (f <= 0) return; for (let Y = Math.max(0, Math.floor(y - ry)); Y <= Math.min(179, y + ry); Y++) for (let X = Math.max(0, Math.floor(x - rx)); X <= Math.min(319, x + rx); X++) { const d = 1 - Math.hypot((X - x) / rx, (Y - y) / ry); if (d > 0) { const a = d * f + (by(X, Y) - 0.5) * 0.1; if (a > 0.03) px(X, Y, c, Math.min(0.85, a)); } } };
// una rejilla de caracteres con su centro en (x, y), a escala n
const pon = (g, x, y, P2, n = 1, a = 1) => { const w = g[0].length, x0 = ri(x - w * n / 2), y0 = ri(y - g.length * n / 2); g.forEach((f, j) => { for (let i = 0; i < w; i++) { const c = P2[f[i]]; if (c == null) continue; for (let q = 0; q < n; q++) for (let p = 0; p < n; p++) px(x0 + i * n + p, y0 + j * n + q, c, a); } }); };
// lo que va detrás de una pieza del decorado: guarda esos rectángulos, dibuja y los repone encima
const detras = (rects, dibuja) => { const g = rects.map(([x0, y0, x1, y1]) => { const v = []; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) v.push(R.pget(x, y)); return v; }); const r = dibuja(); rects.forEach(([x0, y0, x1, y1], k) => { let i = 0; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, g[k][i++]); }); return r; };
// un globo blanco con su símbolo: la punta, en (x, y)
const globo = (n, x, y, t, t0, dura) => { const u = (t - t0) / dura; if (u <= 0 || u >= 1) return; const g = R.ICONOS[n], iw = g[0].length * 2, ih = g.length * 2, w = Math.ceil(iw / 2) + 4, h = ih + 7, b = u < 0.1 ? ri((1 - u / 0.1) * 5) : ri(Math.sin(t * 5) * 0.8), X = ri(x), Y = ri(y) + b; for (let j = -h - 3; j <= 0; j++) for (let i = -w; i <= w; i++) { const caja = j <= -3 && !((Math.abs(i) > w - 2) && (j < -h - 1 || j > -5)) && !(Math.abs(i) > w - 1 && (j < -h || j > -6)), punta = j > -4 && Math.abs(i + (j + 3) * 0.6) <= 1 - j * 0.5 - 0.4; if (!caja && !punta) continue; const borde = caja && (Math.abs(i) === w || j === -h - 3 || (j === -3 && Math.abs(i) > 2) || (Math.abs(i) === w - 1 && (j < -h - 1 || j > -5))); px(X + i, Y + j, borde || (punta && !caja && Math.abs(i + (j + 3) * 0.6) > 0.8 - j * 0.35) ? K : j > -6 ? hex('#dfe4f2') : BL); } R.icono(n, X - ri(iw / 2) + 1, Y - h, n === '!' ? hex('#d8323a') : K, null, 2); };
const POR = { k: K, O: C.oro, L: C.oroLL, l: C.oroL, S: C.oroS, R: hex('#c2303e'), J: C.jade, j: C.jadeL, W: hex('#fffaf0'), w: hex('#d8d0c0') };
const parla = (t) => Math.sin(t * 10) > 0;

const P2 = s(4.94), P3 = s(9.84), P4 = s(13.4), P5 = s(20.34), P6 = s(24.86), P7 = z(28.42), P8 = z(35.38), P9 = z(41.14), P10 = z(45.8), P11 = z(48.6), P12 = z(52.77);

// ── 1 · el desierto se queda sin cargadores ──
const u1 = s(1.2), d1 = s(2.05), t1 = s(3.1), sol1 = s(3.72), fin1 = s(4.35);
const p1 = (t) => {
  const quedan = tramos(t, [[s(0.55), 1], [s(0.85), 7 / 8], [u1 - 0.12, 7 / 8], [u1 + 0.28, 6 / 8], [s(1.65), 5 / 8], [s(1.9), 4 / 8], [d1, 4 / 8], [d1 + 0.35, 3 / 8], [s(2.75), 2 / 8], [t1 - 0.08, 2 / 8], [t1 + 0.32, 1 / 8], [sol1, 1 / 8], [sol1 + 0.75, 0]]);
  const O = { encuadre: 'desierto', quedan, corre: 6 + t * 7, coyote: 13 - (t % 13) };   // el coyote del decorado, fuera de cuadro: el de la escena va delante de Atom
  T.norte(R, t, O);
  // Atom corre de uno a otro: cuando va a tocarlo, se deshace
  const x = tramos(t, [[0, 292], [s(0.95), 247], [s(1.5), 247], [d1 - 0.05, 205], [s(2.45), 205], [t1 - 0.12, 250], [s(3.5), 250]]), quieto = (t > s(0.95) && t < s(1.5)) || (t > d1 - 0.05 && t < s(2.45)) || t > t1 - 0.12, dir = t > s(2.45) && t < s(3.5) ? 1 : -1;
  const puf = (t > u1 && t < s(1.5)) || (t > d1 + 0.1 && t < s(2.45)) || (t > t1 + 0.05 && t < s(3.55)), adios = t > sol1 + 0.25 && t < fin1, sa = puf ? Math.abs(Math.sin((t - u1) * 9)) * 2 : 0;
  atom(x, 146, t, { dir, pose: t > fin1 ? 'brazos' : puf ? 'brazos' : adios ? 'saluda' : quieto ? 'senala' : 'camina', cara: t > fin1 ? 'triste' : puf || adios ? 'sorpresa' : 'normal', salto: sa });
  // lo que queda de cada uno: un puñado de polvo de oro que el viento se lleva
  deshace(223, 114, 239, 137, t, u1 - 0.08, 70, 1); deshace(180, 114, 196, 137, t, d1 - 0.02, 70, 2); deshace(258, 114, 274, 137, t, t1 - 0.06, 70, 3);
  deshace(103, 74, 135, 106, t, sol1 + 0.12, 190, 4, { redondo: true, dura: 1.5 }); deshace(96, 112, 146, 136, t, sol1 + 0.1, 110, 5, { dura: 1.2 }); destello(118, 90, t, sol1 + 0.05, 16, BL, 0.6);
  // el coyote cruza la carretera, huele el rastro, ve irse el sol y se queda mirando a Atom
  const cx = tramos(t, [[s(0.7), -20], [s(3.15), 158]]), anda = t < s(3.15), mira = t > s(4.0); T.j_coyote(R, cx, 158, t, { dir: 1, anda, fase: cx * 0.42, huele: !anda && t < sol1 + 0.05, mira });
  T.norteDelante(R, t, O);
};

// ── 2 · debajo de la piedra ──
const alza = s(6.45), ve2 = s(7.0), baja = s(8.0), posa = s(8.9);
const p2 = (t) => {
  const le = tramos(t, [[s(5.3), 0], [s(5.5), 0.13], [s(5.72), 0.03], [s(5.95), 0.17], [s(6.15), 0.07], [alza, 0.3], [alza + 0.42, 1], [baja, 1], [posa - 0.3, 0.16], [posa, 0]]), O = { encuadre: 'desierto', camara: 'cerca', levanta: le };
  const g = T.norte(R, t, O), fuerza = t > s(5.3) && t < alza + 0.4;
  const viene = t < s(5.28), cerca2 = !viene && t < posa + 0.08, ax = g.atom[0] + (viene ? ri((1 - lin(t, P2 - 0.3, s(5.28))) * 34) : fuerza ? ri(Math.sin(t * 34)) : 0);
  // al acabar, le da dos palmaditas a la piedra
  const pal = t > posa + 0.12 && Math.sin((t - posa) * 13) > 0;
  atom(ax, g.atom[1], t, { s: 2, dir: -1, pose: viene ? 'camina' : cerca2 ? 'brazos' : pal ? 'senala' : 'sostiene', cara: t > ve2 - 0.1 && t < baja ? 'sorpresa' : t > posa ? 'guino' : t > baja ? 'sonrisa' : 'normal' });
  if (fuerza) for (let k = 0; k < 3; k++) { const u = (t * 1.7 + k / 3) % 1; px(222 + k * 4 + u * 8, 126 - u * 9 + u * u * 12, hex('#bfe8ff')); px(222 + k * 4 + u * 8, 127 - u * 9 + u * u * 12, hex('#7ab8e0')); }   // el sudor
  polvo(196, 152, t, alza + 0.05, C.arenaL, { r: 16, n: 6 }); salta(180, 150, t, alza + 0.05, 14, [C.arenaL, C.rocaL, C.roca], 6, { ancho: 80, alto: 9 });
  polvo(152, 153, t, posa - 0.02, C.arenaL, { r: 62, n: 15, dura: 0.8 }); salta(170, 151, t, posa - 0.02, 14, [C.arenaL, C.rocaL], 7, { ancho: 120, alto: 6, dura: 0.6 });
  T.norteDelante(R, t, O);
  globo('?', g.lagartija[0] - 3, g.lagartija[1] - 9, t, ve2, 1.05);
};

// ── 3 · el abordaje ──
const cae3 = s(10.62), abre3 = s(10.98), ataca = s(12.1), suelta3 = s(12.3);
const p3 = (t) => {
  const ab = lin(t, abre3, abre3 + 0.5), O = { encuadre: 'abordaje', abre: ab }; T.mar(R, t, O);
  // la cuerda del corsario: viene colgado de su barco, se suelta detrás del arca y la cuerda se queda meciéndose
  const u = lin(t, P3 - 0.25, cae3), cx = lerp(268, 160, suave(u)), cy = u < 1 ? 134 - 24 * (1 - u) ** 1.4 - Math.sin(u * Math.PI) * 5 : 134, bota = t > cae3 && t < cae3 + 0.25 ? Math.sin((t - cae3) / 0.25 * Math.PI) * 3 : 0;
  const barra = t > s(11.5), seniala = t > ataca - 0.05 && t < s(12.75);
  // el marinero de la izquierda retrocede y levanta las manos
  const m1x = tramos(t, [[cae3 - 0.1, 92], [cae3 + 0.25, 84]]); const friega = t < cae3 - 0.05, bx = Math.sin(t * 9) * 5, m1 = act(EL.marineroMZ, m1x, 160, t, { dir: 1, anda: t > cae3 - 0.1 && t < cae3 + 0.25, sostiene: friega ? [ri(m1x) + 16, 149] : false, sorpresa: t > s(10.2), brazos: t > cae3 + 0.15 });
  // su lampazo: friega con él y, del susto, se le cae
  { const q = lin(t, cae3 - 0.05, cae3 + 0.3), e0 = friega ? [m1.mano[0] - 3, m1.mano[1] - 12] : [lerp(105, 134, q * q), lerp(137, 166, q * q)], e1 = friega ? [m1.mano[0] + 8 + bx, 161] : [lerp(116, 112, q), lerp(161, 168, q)]; for (let i = 0; i <= 40; i++) { const f = i / 40; px(lerp(e0[0], e1[0], f), lerp(e0[1], e1[1], f), C.maderaL); px(lerp(e0[0], e1[0], f) + 1, lerp(e0[1], e1[1], f) + (friega ? 0 : 1), K); } for (let i = -5; i <= 5; i++) for (let j = -3; j <= 1; j++) if (Math.abs(i) < 6 + j) px(e1[0] + i, e1[1] + j, (i + j) & 1 ? hex('#d8d0bc') : hex('#a89c88')); if (friega) for (let i = -9; i <= 9; i++) px(e1[0] + i - bx * 0.6, 163, hex('#bfe0f0'), 0.4); }
  // el de la derecha se va de puntitas con una barra; lo pillan y la suelta
  const huye = t > s(10.9) && t < ataca, m2x = tramos(t, [[s(10.9), 226], [ataca, 250]]), m2 = act(EL.marineroMZ, m2x, 160, t, { dir: t > ataca + 0.05 ? -1 : huye ? 1 : -1, anda: huye, sostiene: t < suelta3 ? [ri(m2x) + (huye ? 16 : -2), 148] : false, brazos: t > suelta3, sorpresa: t > ataca || (t > s(10.2) && t < s(10.8)), pal: { K: hex('#2a4a6a') } });
  const RC = [138, 86, 202, 131], foto = () => { const v = []; for (let y = RC[1]; y <= RC[3]; y++) for (let x = RC[0]; x <= RC[2]; x++) v.push(R.pget(x, y)); return v; }, f0 = foto();
  const r = act(EL.corsarioMZ, cx, cy, t, { dir: seniala ? 1 : t > cae3 && t < s(11.45) ? 1 : -1, sombra: false, salto: bota, sostiene: u < 1 ? [cx + 2, cy - 24] : seniala ? [184, 119] : barra ? [152, 114 + Math.sin(t * 6)] : t < abre3 + 0.2 ? [172, 128] : false, sorpresa: t > abre3 + 0.15 && t < s(11.5), sonrisa: barra, habla: seniala && parla(t) });
  { const cu = hex('#d8bc84'), cs = hex('#7a5a38'), a0 = 212, b0 = 10; let e = u < 1 ? r.mano : [212 + Math.sin((t - cae3) * 3.4 + 4) * 34 * Math.exp(-(t - cae3) * 0.5), 98]; for (let i = 0; i <= 100; i++) { const f = i / 100, X = lerp(a0, e[0], f), Y = lerp(b0, e[1], f) + Math.sin(f * Math.PI) * 2; px(X, Y, i % 5 < 3 ? cu : cs); px(X + 1, Y, K, 0.75); } }
  const f1 = foto(); T.marDelante(R, t, O);
  // Atom se asoma por el barril de la derecha y se esconde
  const as = tramos(t, [[s(10.1), 0], [s(10.4), 1], [ataca, 1], [ataca + 0.15, 0.1], [s(12.75), 0.1], [s(12.95), 0.85]]);
  detras([[293, 131, 317, 158]], () => T.AT.atom(R, 305, 158 - ri(as * 19), t, { dir: -1, cara: 'sorpresa', pose: 'quieto' }));
  // el resplandor del arca se lo comía: donde está él, se queda más suave
  { const k = 0.8 * lin(t, abre3 + 0.4, abre3 + 0.6); if (k > 0) { let i = 0; for (let y = RC[1]; y <= RC[3]; y++) for (let x = RC[0]; x <= RC[2]; x++, i++) if (f1[i] !== f0[i]) R.pset(x, y, mz(R.pget(x, y), mz(f1[i], C.oroL, 0.1 + 0.2 * lin(y, 108, 131)), k)); } }
  if (barra && !seniala) T.barraOro(R, r.mano[0] - 3, r.mano[1] - 4, 26, t, { ang: -0.18, brillo: 1 }); else if (seniala) T.barraOro(R, 156, 128, 24, t, { ang: 0.2, brillo: 1 });
  // la barra del marinero
  if (t < suelta3) T.barraOro(R, m2.mano[0], m2.mano[1] - 3, 20, t, { ang: 0.1, brillo: 0.6 }); else { const q = lin(t, suelta3, suelta3 + 0.28), bo = t > suelta3 + 0.28 ? Math.abs(Math.sin((t - suelta3 - 0.28) * 12)) * 4 * Math.exp(-(t - suelta3 - 0.28) * 6) : 0; T.barraOro(R, 262, lerp(146, 164, q * q) - bo, 20, t, { ang: 0.1 - q * 0.16, brillo: 1 }); }
  if (t > abre3 + 0.1) destello(168, 130, t, abre3 + 0.12, 12, BL, 0.5); salta(262, 162, t, suelta3 + 0.27, 8, [C.maderaL, C.oroL], 9, { ancho: 26, alto: 5, dura: 0.4 });
};

// ── 4 · la fragua ──
const CORONA = ['.k.....k.....k.', 'kRk...kJk...kRk', 'kOk..klOOk..kOk', 'kOOk.klOOk.kOOk', 'klOOkOlOOOkOOSk', 'klOOOOlOOOOOOSk', 'klOOOllOOOOOSSk', 'kSSSSSSSSSSSSSk', 'klJOOROOOJOORSk', 'kOOOOOOOOOOOSSk', '.kkkkkkkkkkkkk.'];
const CASCO = ['..........kkk..........', '.........kLMmk.........', '........kLLMMmk........', '.......kLLMRMMmk.......', '......kLLMMMMMmmk......', '.....kLLMMRMMMMmmk.....', '.....kLMMMMMRMMMmk.....', '....kLLMRMMMMMMMmmk....', '....kLMMMMMMRMMMmmk....', 'kk..kSRSSSSSSSRSSSk..kk', 'kLkkkkkkkkkkkkkkkkkkkmk', '.kLLMMRMMMMMMMRMMMMmmk.', '..kkkkkkkkkkkkkkkkkkk..'];
const limpia = s(14.55), oxido = s(15.06), tira = s(16.62), cae4 = s(17.16), jala = s(17.24), hecha = s(19.3);
const p4 = (t) => {
  const vi = tramos(t, [[jala, 0], [jala + 0.42, 0.28], [hecha - 0.2, 0.955], [hecha, 1]]), O = { encuadre: 'fragua', vierte: vi }, g = T.oro(R, t, O);
  // el casco de hierro, en el yunque: el óxido se lo come entero y se cae a pedazos
  { const P0 = { k: hex('#1c1a26'), L: hex('#c8d0dc'), M: hex('#8a92a6'), m: hex('#545c72'), S: hex('#3c4256'), R: hex('#a8542c') }, OX = { k: hex('#2a1610'), L: hex('#d88a50'), M: hex('#a8542c'), m: hex('#6e3420'), S: hex('#4a2418'), R: hex('#c87038') }; CASCO.forEach((f, j) => { for (let i = 0; i < f.length; i++) { if (P0[f[i]] == null) continue; const ox = t > oxido - 0.75 + (hs(i >> 1, j >> 1, 9) * 0.6 + Math.abs(i - 11) * 0.012), c = (ox ? OX : P0)[f[i]], v = (t - oxido - hs(i, j, 5) * 0.55 - j * 0.02) / 0.6, X = 274 + i, Y = 120 + j; if (v <= 0) { px(X, Y, c); continue; } const y2 = Y + v * v * 40, x2 = X + (hs(i, j, 6) - 0.5) * 18 * v; if (y2 < 159) px(x2, y2, c); else if (hs(i, j, 7) < 0.6) px(X + (hs(i, j, 6) - 0.5) * 30, 161 - Math.floor(hs(i, j, 8) * 3), c); } }); }
  // el orfebre: atiza el fuego, llama a Atom con la mano y jala la cadena
  const atiza = t < s(15.55), llama = t > s(15.7) && t < tira, tiraC = t > jala - 0.12 && t < hecha + 0.05, va = Math.sin(t * 6);
  const pa = act(EL.padreDureroMZ, 94, 160, t, { dir: atiza ? -1 : 1, dedo: llama, sostiene: atiza ? [87 - va * 2, 146] : tiraC ? [g.cadena[0], g.cadena[1]] : false, brazos: t > hecha + 0.05, habla: llama && parla(t), sonrisa: t > hecha });
  if (atiza) { const [mx, my] = pa.mano, ex = 52 - va * 5, ey = 147 + va; R.linea(ri(mx + 3), ri(my), ri(ex), ri(ey) + 1, K); R.linea(ri(mx + 3), ri(my) - 1, ri(ex), ri(ey), hex('#b8c0d0')); px(ex, ey, C.fuegoL); px(ex - 1, ey, C.fuegoL); px(ex - 1, ey + 1, C.fuego); for (let k = 0; k < 8; k++) { const u = (t * 1.6 + k / 8) % 1; px(ex + (hs(k, Math.floor(t * 1.6 + k / 8)) - 0.5) * 24 * u, ey - u * 26, u < 0.5 ? C.fuegoL : C.fuego, 1 - u); } }
  T.oroDelante(R, t, O);
  // Atom: limpia la corona, mira cómo se deshace el hierro, y la tira al crisol
  const x = tramos(t, [[s(15.75), 252], [s(16.4), 224], [s(17.5), 224], [s(17.95), 232]]), va4 = t > s(15.75) && t < s(16.4), lo = t > tira, sa = t > hecha ? Math.abs(Math.sin((t - hecha) * 6)) * 6 : t > tira - 0.1 && t < tira + 0.3 ? Math.sin((t - tira + 0.1) / 0.4 * Math.PI) * 5 : 0;
  const r = atom(x, 162, t, { dir: t < s(15.7) ? 1 : -1, pose: va4 ? 'sostiene' : t < tira - 0.05 ? 'sostiene' : t < tira + 0.35 || t > hecha ? 'brazos' : 'quieto', cara: t > oxido + 0.1 && t < s(15.7) ? 'sorpresa' : t > limpia || lo ? 'sonrisa' : 'normal', salto: sa });
  // el polvo de siglos se va de un soplido y la corona brilla
  const su = 1 - lin(t, limpia, limpia + 0.35), PC = Object.fromEntries(Object.entries(POR).map(([k, c]) => [k, k === 'k' ? c : mz(c, hex('#6e6456'), su * 0.72)]));
  if (t < cae4) { const q = lin(t, tira, cae4), frota = t > s(13.9) && t < limpia ? Math.sin(t * 22) : 0, X = q > 0 ? lerp(x - 8, 147, q) : r.mano[0] + (t < s(15.7) ? 2 : -2) + frota, Y = q > 0 ? lerp(140, 78, q) - Math.sin(q * Math.PI) * 34 : r.mano[1] - 8 - (t > limpia && t < s(15.0) ? 4 : 0); pon(CORONA, X, Y, PC); if (su < 1 && q === 0) { destello(X - 4, Y - 3, t, limpia + 0.3, 8, BL); destello(X + 5, Y + 1, t, limpia + 0.75, 5, C.oroLL); } }
  if (t > limpia - 0.05) { const X = r.mano[0] + 2, Y = r.mano[1] - 10; if (t < limpia + 0.8) { polvo(X + 10, Y + 6, t, limpia, hex('#8a7e6e'), { r: 13, n: 7, dura: 0.7 }); salta(X, Y, t, limpia, 18, H('#8a7e6e', '#b0a490', '#6e6456'), 11, { ancho: 40, va: 14, alto: 8, dura: 0.7 }); } }
  // al caer, el crisol salpica
  salta(148, 72, t, cae4, 22, [C.fuegoL, C.oroLL, C.oro, C.fuego], 12, { ancho: 46, alto: 18, dura: 0.7 }); destello(148, 70, t, cae4 - 0.02, 12, C.oroLL, 0.4);
  destello(171, 134, t, hecha - 0.02, 12, BL, 0.6); destello(182, 136, t, hecha + 0.45, 7, C.oroLL, 0.5);
};

// ── 5 · la mesa que cruza las épocas ──
const sale5 = s(21.35), mon5 = s(22.72), sale5b = s(23.3), cad5 = s(24.36);
const cam5 = (p) => { const n = Math.min(2, Math.floor(p)), f = p - n; return Math.round((n + suave((f - 0.2) / 0.62)) * 320); };
const p5 = (t) => {
  const paso = t < sale5b ? lin(t, sale5, mon5) : 1 + lin(t, sale5b, cad5), O = { encuadre: 'metamorfosis', paso }, g = T.oro(R, t, O), cam = cam5(paso), dx = (e) => e * 320 - cam;
  // Atom, encima de la mesa, empuja el oro de una época a la otra
  const mueve = (paso > 0.03 && paso < 0.97) || (paso > 1.03 && paso < 1.97), llega = lin(t, P5 - 0.2, s(20.95)), emp = t < sale5 ? lerp(86, 118, suave(llega)) : 118, fest = (t > mon5 && t < sale5b) || t > cad5;
  const r = atom(emp, 155, t, { dir: 1, pose: mueve || llega < 1 ? 'camina' : fest ? 'brazos' : 'senala', cara: fest ? 'sorpresa' : 'sonrisa', salto: fest ? Math.abs(Math.sin((t - mon5) * 7)) * 3 : 0 });
  if (mueve) for (let k = 0; k < 4; k++) { const u = (t * 2.6 + k / 4) % 1; px(emp - 8 - u * 14, 154 - u * 4 - k % 2, hex('#e8d8b8'), 0.7 * (1 - u)); }
  // las manos: la de guantelete la deja, la de encaje coge una moneda, la de levita levanta la cadena
  const mano5 = (e, x0, y0, x1, y1, col, puno) => { const d = dx(e); if (Math.abs(d) > 250) return; T.brazo(R, x0 + d, y0, x1 + d, y1, col, -1, { codo: [x0 + d - 6, lerp(y0, y1, 0.55)], puno }); };
  const e0 = tramos(t, [[P5, 0], [s(21.05), 0], [s(21.4), 1]]), e1 = tramos(t, [[mon5 - 0.35, 1], [mon5, 0], [sale5b - 0.05, 0], [sale5b + 0.3, 1]]), e2 = tramos(t, [[cad5 - 0.2, 1], [cad5 + 0.08, 0]]), tap = Math.sin(t * 11) * (t < s(21.0) ? 1.5 : 0);
  if (e0 < 1 && paso < 0.3) mano5(0, 236 + e0 * 20, 186 + e0 * 34, 194 + e0 * 20, 148 + tap + e0 * 40, '#8e2a34', '#e8c25a');
  if (e1 < 1 && paso > 0.6) { const co = suave(lin(t, mon5 + 0.05, mon5 + 0.32)) * 14, y = 146 - co + e1 * 40; mano5(1, 238, 188 + e1 * 20, 196, y, '#2a5a4a', '#fffaf0'); pon(['..kkkkk..', '.kLLOOOk.', 'kLLOOOOSk', 'kLOLLSOSk', 'kOOLOSOSk', 'kOOSSSOSk', 'kOOOOOSSk', '.kOSSSSk.', '..kkkkk..'], 184 + dx(1), y - 4, POR); if (co > 8 && t < sale5b) destello(182 + dx(1), y - 7, t, mon5 + 0.24, 7, BL); }
  if (e2 < 1 && paso > 1.6) mano5(2, 238 + e2 * 10, 190 + e2 * 20, 200, 142 + e2 * 44 - lin(t, cad5, cad5 + 0.3) * 4, '#23263a', '#ffffff');
};

// ── 6 · el escaparate ──
const ola = s(26.15), rec = s(27.3);
const hoja6 = (x, y, t, a = 0) => { const w = 17, h = 12, ca = Math.cos(a), sa = Math.sin(a); for (let j = -h - 1; j <= h + 1; j++) for (let i = -w - 1; i <= w + 1; i++) { const X = x + i * ca - j * sa, Y = y + i * sa + j * ca, b = Math.abs(i) > w || Math.abs(j) > h; px(X, Y, b ? K : Math.abs(i) === w || j === h ? hex('#cdbb92') : i === 0 || (i + 40) % 17 === 0 && j % 3 === 0 ? hex('#e4d6b0') : hex('#f8efd6')); } T.barraOro(R, x, y - 1, 26, t, { ang: a, brillo: 0 }); for (const [i0, i1, j] of [[-12, -4, 7], [-1, 9, 7], [-12, 3, 9]]) for (let i = i0; i <= i1; i++) px(x + i * ca - j * sa, y + i * sa + j * ca, hex('#a08a64')); };
const p6 = (t) => {
  const O = { encuadre: 'joyeria', destella: Math.max(0, lin(t, ola, ola + 0.85) - 0.45 * lin(t, rec + 0.1, P7)) }; T.calle(R, t, O);
  const x = tramos(t, [[P6 - 0.2, 62], [s(25.55), 100], [s(26.0), 100], [s(26.6), 134], [s(28.4), 134]]), anda = t < s(25.55) || (t > s(26.0) && t < s(26.6)), duda = t > rec;
  const r = atom(x, 173, t, { s: 2, dir: 1, pose: anda ? 'camina' : duda ? 'brazos' : 'senala', cara: duda ? 'triste' : t > ola ? 'sorpresa' : 'normal' });
  // el dibujo de la barra: lo arrima al cristal, lo compara con una cosa y con otra, y al final se le cae el brazo
  const cmp = t > s(25.55) ? Math.floor((t - s(25.55)) / 0.3) % 2 : 0, m = duda ? r.mano : [r.mano[0] + 2, r.mano[1]]; hoja6(m[0] + 17, m[1] - (duda ? 2 : 8 + cmp * 5), t, duda ? 0.16 + Math.sin(t * 5) * 0.05 : -0.06 + cmp * 0.1);
  T.calleDelante(R, t, O);
  globo('?', x - 2, 134, t, rec, 1.6);
};

// ── 7 · la calle en corte, de noche ──
const MONEDERO = ['...kOkOk...', '..kkOOOkk..', '.kOOOOOOOk.', 'kRRRRRRRRRk', 'kRpRRRRRRrk', 'kRpRRRRRrrk', 'kRRRRRRrrrk', '.kkkkkkkkk.'], PM = { ...POR, R: hex('#e83a6a'), p: hex('#ff9ab8'), r: hex('#a01e48') };
const abre7 = z(28.75), bajo = z(30.2), cae7 = z(32.05), salta7 = z(32.45), coge7 = z(33.12), da7 = z(33.95), felix = z(34.52);
const p7 = (t) => {
  const O = { encuadre: 'corte', hora: 'noche', brilla: clamp(0.1 + 0.9 * suave(lin(t, bajo - 0.1, bajo + 0.7)) - 0.25 * Math.max(0, Math.sin((t - bajo) * 3)) * (t < felix ? 1 : 0)), metro: 9 - (z(29.0) % 9) - 9.3 }; T.calle(R, t + 9.3, O);   // + 9.3: la bici del decorado, fuera del sitio donde pasa todo
  // el pozo de la coladera, de ladrillo, con sus peldaños, del suelo al tubo
  const ab = lin(t, abre7, abre7 + 0.45); for (let y = 75; y <= 85; y++) for (let x = 114; x <= 131; x++) { const b = x < 116 || x > 129; px(x, y, b ? (y % 4 === 0 ? hex('#4a2a22') : hex('#8a4a36')) : ab < 0.1 && y < 77 ? hex('#5a5e6a') : hex('#0e1424')); if (!b && y % 4 === 2 && x > 119 && x < 126) px(x, y, hex('#8a92a4')); }
  // la linterna del obrero, hacia dentro del pozo
  const en7 = t > abre7 + 0.5 && t < cae7 + 0.15; if (en7) for (let y = 66; y <= 97; y++) { const c0 = lerp(116, 123, clamp((y - 66) / 11)), w = 1.6 + (y - 66) * 0.2; for (let x = Math.floor(c0 - w); x <= c0 + w; x++) { if (y > 74 && (x < 116 || x > 129)) continue; px(x, y, hex('#fff2b0'), 0.5 * (1 - 0.5 * Math.abs(x - c0) / w) * (1 - (y - 66) / 44)); } }
  // la tapa de hierro, que levanta con el gancho y apoya a un lado
  { const a = suave(ab) * 1.28, L = 15; for (let i = 0; i <= L; i++) for (let w = 0; w < 3; w++) px(114 - 0 + i * Math.cos(a), 74 - i * Math.sin(a) + w - 1, w === 0 ? hex('#b8c0d0') : w === 1 ? hex('#6a7284') : K); }
  // la señora espera con el monedero en la mano; echa a andar y se le cae
  const sx = tramos(t, [[z(31.4), 146], [z(33.35), 211]]), sAnda = t > z(31.4) && t < z(33.35), llaman = t > z(33.4);
  const se = act(EL.hoy2MZ, sx, 74, t, { dir: llaman ? -1 : 1, anda: sAnda, sostiene: t < cae7 || t > da7 ? [ri(sx) + (llaman ? -3 : 18), 64 + (t < z(31.4) ? Math.sin(t * 4) * 1.5 : 0)] : false, sorpresa: llaman && t < da7, sonrisa: t > da7 || t < z(31.4), habla: t > da7 + 0.25 && parla(t) });
  // el obrero: abre, alumbra, oye el golpe, salta el pozo, lo recoge, corre a dárselo y se toca el casco
  const ox = tramos(t, [[salta7, 93], [salta7 + 0.36, 134], [coge7 - 0.02, 150], [coge7 + 0.16, 150], [da7 - 0.08, 188]]), sal = t > salta7 && t < salta7 + 0.36 ? Math.sin((t - salta7) / 0.36 * Math.PI) * 12 : 0, oAnda = (t > salta7 + 0.36 && t < coge7) || (t > coge7 + 0.16 && t < da7 - 0.08);
  const pal7 = { J: hex('#f6c030'), j: hex('#fff0a0') }, ob = act(EL.maquinistaMZ, ox, 74, t, { dir: 1, salto: sal, anda: oAnda, sostiene: t < abre7 + 0.5 ? [112, lerp(70, 60, ab)] : t < cae7 + 0.15 ? [110, 65] : t > coge7 && t < da7 ? [ri(ox) + 18, 64] : false, sorpresa: t > cae7 + 0.12 && t < salta7, dedo: t > felix - 0.05, sonrisa: t > da7, habla: t > coge7 + 0.3 && t < da7 && parla(t), pal: pal7 });
  if (t < abre7 + 0.5) { R.linea(ob.mano[0], ob.mano[1], 116, ri(lerp(75, 62, ab)), hex('#c8d0dc')); R.linea(ob.mano[0], ob.mano[1] + 1, 116, ri(lerp(76, 63, ab)), K); }   // el gancho
  else if (t < cae7 + 0.15) { const [mx, my] = ob.mano; R.rect(mx - 1, my - 2, mx + 4, my + 2, K); R.rect(mx, my - 1, mx + 3, my + 1, hex('#e8c040')); R.rect(mx + 3, my - 1, mx + 4, my + 1, BL); }   // la linterna
  // el monedero: en la mano de ella, en el suelo, en la de él y otra vez en la de ella
  { const q = lin(t, cae7, cae7 + 0.26), bo = t > cae7 + 0.26 ? Math.abs(Math.sin((t - cae7 - 0.26) * 13)) * 5 * Math.exp(-(t - cae7 - 0.26) * 6) : 0, da = suave(lin(t, da7 - 0.05, da7 + 0.12)), e7 = t < cae7 ? se.mano : t < coge7 ? [172, lerp(64, 71, q * q) - bo] : [lerp(ob.mano[0], se.mano[0], da), lerp(ob.mano[1], se.mano[1], da)]; pon(MONEDERO, e7[0] + (t < cae7 ? 3 : t < coge7 ? 0 : lerp(3, -3, da)), e7[1] - 1, PM); if (t > cae7 + 0.26 && t < coge7) destello(177, 67, t, cae7 + 0.32, 5, BL); destello(se.mano[0] - 3, se.mano[1] - 6, t, da7 + 0.08, 7, BL); }
  if (t > felix) { destello(158, 160, t, felix, 9, BL, 0.55); destello(186, 162, t, felix + 0.22, 8, C.oroLL, 0.5); destello(172, 154, t, felix + 0.44, 10, BL, 0.45); }
};

// ── 8 · el mundo ──
const COSAS = {
  moneda: ['..kkkkk..', '.kLLOOOk.', 'kLLOOOOSk', 'kLOLLSOSk', 'kOOLOSOSk', 'kOOSSSOSk', 'kOOOOOSSk', '.kOSSSSk.', '..kkkkk..'],
  cadena: ['.kkkk..kkkk..kkkk.', 'kLlOOkklLOOkkLlOOk', 'kOkkOOOOkkOOOOkkSk', 'kOkkOOOOkkOOOOkkSk', 'kOSSSkkOSSSkkOSSSk', '.kkkk..kkkk..kkkk.'],
  anillo: ['...kkk...', '..kjJJk..', '..kJJJk..', '..kkkkk..', '.kLlOOSk.', 'kLk...kSk', 'kOk...kSk', 'kOk...kSk', '.kOOOSSk.', '..kkkkk..'],
  copa: ['kkkkkkkkk', 'kLlOOOOSk', 'kkLOOOSkk', '.kLlOOSk.', '.klOOOSk.', '..kOOSk..', '...kOk...', '..kOOSk..', '.klOOSSk.', '.kkkkkkk.'],
  reloj: ['...kkk...', '...kOk...', '..kkkkk..', '.kLlOOOk.', 'kLWWWWWSk', 'kOWWkWWSk', 'kOWWkkWSk', 'kOWWWWWSk', '.kOSSSSk.', '..kkkkk..'],
};
const VUELOS = [['moneda', [2.35, 48.9], 0], ['cadena', [77.2, 24], 0.3], ['copa', [-58.4, -30], 0.6], ['anillo', [139.7, 35.7], 0.9], ['reloj', [20, -30], 1.2], ['barra', [146, -32], 1.5], ['moneda', [-95, 47], 1.75]];
const sale8 = z(36.3), nadie = z(38.75), idea = z(40.1);
const p8 = (t) => {
  const g = T.mapa(R, t, { encuadre: 'mundo', luces: tramos(t, [[P8 - 0.3, 0.03], [sale8, 0.08], [z(38.3), 0.9], [z(39.6), 1]]) }), A = g.mexico;
  luz(A[0], A[1], 26, 20, C.oroL, 0.5 * (1 - lin(t, z(37.6), z(38.6))) * (0.8 + 0.2 * Math.sin(t * 6)));
  for (const [q, ll, d] of VUELOS) { const t0 = sale8 + d, B = g.pos(...ll), D = Math.hypot(B[0] - A[0], B[1] - A[1]), du = 0.75 + D / 260, u = (t - t0) / du, alto = 14 + D * 0.24, P = (v) => [lerp(A[0], B[0], v), lerp(A[1], B[1], v) - Math.sin(v * Math.PI) * alto]; if (u <= 0) continue;
    // la estela de puntos de oro, que se queda un rato
    const ve = clamp(1.6 - (t - t0 - du) / 1.6); for (let k = 0; k < D / 4; k++) { const v = k / (D / 4); if (v > u - 0.05) break; const [X, Y] = P(v); if (!(X > 274 && Y < 46)) { px(X, Y, C.oroL, ve * (0.55 + 0.45 * Math.sin(t * 8 - k * 0.7))); px(X, Y + 1, C.oroS, ve * 0.5); } }
    if (u < 1) { const [X, Y] = P(suave(u) * 0.35 + u * 0.65), n = u > 0.1 && u < 0.93 ? 2 : 1; luz(X, Y, 15 * n / 2 + 4, 12 * n / 2 + 4, C.oroL, 0.5); if (q === 'barra') T.barraOro(R, X, Y, 15 * n, t, { ang: Math.sin(t * 5) * 0.4, brillo: 1 }); else pon(COSAS[q], X, Y, POR, n); }
    else { destello(B[0], B[1], t, t0 + du - 0.02, 12, BL, 0.55); const w = (t - t0 - du) / 0.7; if (w < 1) for (let a = 0; a < 40; a++) px(B[0] + Math.cos(a * 0.157) * w * 16, B[1] + Math.sin(a * 0.157) * w * 9, C.oroLL, (1 - w) * 0.9); } }
  // Atom, volando: despide a la primera, quiere seguir a otra y a otra, y se queda en medio del mar sin saber; luego se le ocurre algo
  const ax = tramos(t, [[P8, 84], [sale8 + 0.2, 92], [sale8 + 1.0, 132], [sale8 + 1.7, 114], [sale8 + 2.3, 136], [nadie, 126]]), ay = tramos(t, [[P8, 104], [sale8 + 0.2, 100], [sale8 + 1.0, 92], [sale8 + 1.7, 124], [sale8 + 2.3, 104], [nadie, 112]]) + Math.sin(t * 2.4) * 2 - (t > idea ? Math.abs(Math.sin((t - idea) * 6)) * 5 * Math.exp(-(t - idea) * 1.4) : 0);
  const dir = t > nadie ? (Math.floor((t - nadie) / 0.36) % 2 && t < idea - 0.2 ? -1 : 1) : t > sale8 + 1.0 && t < sale8 + 1.7 ? -1 : 1;
  T.AT.luciernaga(R, ax, ay, t, { dir, cara: t > idea ? 'sonrisa' : t > nadie ? 'triste' : t > sale8 ? 'sorpresa' : 'normal' });
  globo('?', ax, ay - 12, t, nadie + 0.1, 1.2); globo('!', ax, ay - 12, t, idea, 1.1);
};

// ── 9 · GAG 6: los anillos ──
const VIS = [{ d: 'hoy1MZ', l: 1, llega: 41.62, lupa: 42.05, suelta: 42.72 }, { d: 'hoy3MZ', l: -1, llega: 42.98, lupa: 43.3, suelta: 43.9 }, { d: 'hoy2MZ', l: 1, llega: 44.2, lupa: 44.5, suelta: 46.4, pal: { C: hex('#3a6ab0'), c: hex('#28488a'), o: hex('#28488a') } }].map((v) => ({ ...v, llega: z(v.llega), lupa: z(v.lupa), suelta: z(v.suelta) }));
const anillos = z(45.55), lista9 = z(44.7);
const p9 = (t) => {
  const O = { encuadre: 'acera', cruza: false }, jalon = t > z(44.95) ? suave(lin(t, z(44.95), z(46.1)) * 0.5) * 2 * 26 : 0, X0 = 151 + jalon, Y0 = 164; T.calle(R, t, O);   // jalon: la tercera se va de espaldas y se lo lleva a rastras
  // la que lo ha visto todo: esconde la mano a la espalda y se va de puntitas por detrás
  const hx9 = tramos(t, [[z(43.2), 262], [lista9 - 0.25, 206], [lista9 + 0.1, 206], [z(46), 250]]), da = t > lista9; if (t > z(43.2)) act(EL.hoy4MZ, hx9, 156, t, { dir: da ? 1 : -1, anda: t < lista9 - 0.25 || t > lista9 + 0.1, sorpresa: t > lista9 - 0.25 && t < lista9 + 0.35 });
  let dir = 1, pose = 'camina', cara = 'sonrisa', lu = null, mano = null;
  const pinta = [];
  for (const v of VIS) {
    if (t < v.llega - 1.15) continue; const quieto9 = v.l > 0 ? 163 : 124, x = t < v.llega ? quieto9 + v.l * (v.llega - t) * 52 : t < v.suelta ? quieto9 : quieto9 + v.l * (t - v.suelta) * 60;
    const YV = Y0 - (t > v.suelta && v.l > 0 ? 5 * lin(t, v.suelta, v.suelta + 0.3) : 0), co = t > v.llega && t < v.suelta, mira = t > v.lupa && t < v.suelta, tira = mira && t > v.lupa + 0.22 ? (Math.sin(t * 26) > 0 ? v.l : 0) : 0;
    if (co) { dir = v.l; pose = mira ? 'sostiene' : Math.sin(t * 20) > 0 ? 'senala' : 'sostiene'; cara = mira ? 'sorpresa' : 'sonrisa'; }
    const ob = co ? (mira ? [X0 + v.l * 12, Y0 - 13] : [X0 + v.l * 10, Y0 - (Math.sin(t * 20) > 0 ? 10 : 7)]) : null;
    pinta.push(() => { const r = act(EL[v.d], x + tira + (v.d === 'hoy2MZ' ? jalon : 0), YV, t, { ...(v.pal ? { pal: v.pal } : {}), dir: co || t < v.llega ? -v.l : v.l, anda: t < v.llega || t > v.suelta || (co && jalon > 0), sostiene: ob ?? false, sonrisa: t < v.lupa, sorpresa: mira, enfado: t > v.suelta }); if (co) { mano = r.mano; if (mira) lu = v; } });
  }
  const entre = VIS.some((v) => t > v.llega && t < v.suelta); if (!entre) { const sig = VIS.find((v) => t <= v.llega); dir = sig ? sig.l : 1; pose = 'saluda'; }
  for (const f of pinta) f();
  if (jalon > 0) { for (let k = 0; k < 3; k++) polvo(X0 - 4 - k * 3, Y0, t, z(44.95) + k * 0.28, hex('#cfc6b6'), { r: 6, n: 4, dura: 0.55 }); for (let i = 0; i < jalon; i++) px(148 + i, Y0, hex('#7a7280'), 0.35); }   // los talones, que derrapan
  atom(X0, Y0, t, { dir, pose, cara, salto: !entre ? Math.abs(Math.sin(t * 9)) * 2 : 0 });
  // la mano que tiene cogida, con su anillo, y la lupa encima
  if (mano) { R.rect(mano[0] - 1, mano[1] - 1, mano[0] + 1, mano[1] + 1, hex('#e0a070')); px(mano[0], mano[1] - 1, C.oroLL); px(mano[0], mano[1], C.oro); px(mano[0], mano[1] + 1, C.oroS); }
  if (lu) { const c = T.AT.lupa(R, mano[0] - dir * 9, mano[1] + 9, 1, dir); R.disco(c[0] + 0.5, c[1] + 0.5, 3.4, hex('#e8b088')); R.rect(c[0] - 1, c[1] - 3, c[0] + 1, c[1] + 3, C.oroS); R.rect(c[0] - 1, c[1] - 3, c[0], c[1] + 3, C.oroL); px(c[0], c[1] - 1, BL); destello(c[0], c[1], t, lu.lupa + 0.2, 6, BL, 0.35); if (t > anillos - 0.1) destello(c[0], c[1], t, anillos - 0.05, 16, C.oroLL, 0.6); }
  T.calleDelante(R, t, O);
};

// ── 10 · el sol dentro del anillo ──
const pizca = z(46.55), oro10 = z(47.75);
const p10 = (t) => {
  const g = T.inserto(R, t, { encuadre: 'anillo', lupa: lin(t, P10 - 0.15, P10 + 0.55), destello: lin(t, pizca, oro10) });
  T.AT.atom(R, g.atom[0], g.atom[1], t, { s: 2, dir: 1, pose: 'sostiene', cara: t > pizca + 0.1 ? 'sorpresa' : 'normal' });
  if (t > pizca) { const f = lin(t, pizca, oro10) * 0.4; luz(g.atom[0] + 8, g.atom[1] - 26, 26, 24, C.oroL, f); }
};

// ── 11 · nuestra mano ──
const baja11 = z(49.25), brilla11 = z(49.5), lupa11 = z(50.15), sube11 = z(51.05), guino11 = z(52.3);
const p11 = (t) => {
  const O = { encuadre: 'acera', camara: 'cerca' }; T.calle(R, t, O);
  const mira = t > baja11 && t < sube11, conL = suave(lin(t, lupa11, lupa11 + 0.4)), f = suave(lin(t, brilla11, brilla11 + 0.5)) * (0.75 + 0.25 * Math.sin(t * 5));
  // la luz de nuestro anillo, que le llega desde abajo
  luz(160, 188, 130, 66, C.oroL, 0.75 * f);
  if (f > 0) for (let y = 110; y < 180; y++) for (let x = 40; x < 280; x++) { const dx = x - 160, dy = 196 - y, D = Math.hypot(dx, dy), an = Math.atan2(dx, dy), q = Math.sin(an * 11 + t * 0.9) * 0.6 + Math.sin(an * 17 - t * 0.6) * 0.4, v = (q - 0.3) * 1.6 * (1 - D / 100); if (D < 96 && q > 0.3) px(x, y, C.oroLL, Math.min(0.6, v) * f); }   // sus rayos
  const paso = lin(t, P11 - 0.2, z(49.0)), r = atom(160, 176, t, { s: 3, dir: 1, pose: conL > 0.2 ? 'sostiene' : paso < 1 ? 'saluda' : 'quieto', cara: t > guino11 ? 'guino' : t > sube11 ? 'sonrisa' : mira && t > brilla11 ? 'sorpresa' : 'sonrisa', salto: t > sube11 && t < sube11 + 0.3 ? Math.sin((t - sube11) / 0.3 * Math.PI) * 4 : 0 });
  // los ojos, que bajan a nuestra mano
  if (mira) { const [cx, cy] = r.centro, p = (i, j, c) => R.rect(cx + i * 3, cy + j * 3, cx + i * 3 + 2, cy + j * 3 + 2, c), Y = R.PAL.ATOM[1]; for (let i = -2; i <= 2; i++) for (let j = -1; j <= 0; j++) p(i, j, Y); for (const e of [-2, 1]) { p(e, 0, K); p(e, 1, K); } }
  luz(160, 172, 46, 40, C.oroL, 0.3 * f);
  // el brillo de nuestro anillo, que sube desde el borde de abajo
  if (f > 0) for (let k = 0; k < 26; k++) { const u = (t * (0.5 + hs(k, 3) * 0.4) + hs(k, 4)) % 1, X = 160 + (hs(k, 5) - 0.5) * 120 * (1 - u * 0.4) + Math.sin(t * 3 + k) * 2, Y = 180 - u * (34 + hs(k, 6) * 40), al = f * Math.min(1, (1 - u) * 1.6); px(X, Y, BL, al); px(X + 1, Y, C.oroLL, al); px(X, Y + 1, C.oroL, al); px(X + 1, Y + 1, C.oro, al); if (k % 3 === 0) { px(X - 1, Y, C.oroL, al * 0.7); px(X, Y - 1, C.oroL, al * 0.7); } }
  // la lupa: primero, hacia nuestro anillo; luego, delante de su ojo, que se ve enorme y nos busca
  if (conL > 0) { const [mx, my] = r.mano, [ox, oy] = r.centro, cara11 = suave(lin(t, sube11, sube11 + 0.32)), X = ri(lerp(mx + 26, ox + 11, cara11)), Y = ri(lerp(my - 25 + (1 - conL) * 44, oy - 1, cara11)), RR = 13, AZ = R.PAL.ATOM[7];
    for (let w = -1; w <= 2; w++) R.linea(ri(mx) + (w > 1 ? 1 : 0), ri(my) + w, X + (cara11 > 0.5 ? 6 : -6), Y + 9 + w, w === -1 || w === 2 ? K : w ? hex('#8a5a30') : hex('#c08a4a'));
    R.rect(ri(mx) - 3, ri(my) - 3, ri(mx) + 3, ri(my) + 3, K); R.rect(ri(mx) - 2, ri(my) - 2, ri(mx) + 2, ri(my) + 2, BL);
    for (let j = -RR; j <= RR; j++) for (let i = -RR; i <= RR; i++) { const d = Math.hypot(i, j); if (d > RR + 0.3) continue; px(X + i, Y + j, d > RR - 0.9 ? K : d > RR - 2.8 ? (i + j < 0 ? mz(AZ, BL, 0.45) : AZ) : d > RR - 3.7 ? K : cara11 > 0.8 ? (i + j < -9 ? R.PAL.ATOM[2] : R.PAL.ATOM[1]) : j < -2 - i * 0.4 ? hex('#fff6dc') : hex('#ffe2a4')); }
    if (cara11 > 0.8) { const q = ri(tramos(t, [[sube11 + 0.35, 0], [sube11 + 0.45, -4], [sube11 + 0.65, -4], [sube11 + 0.75, 4], [sube11 + 0.98, 4], [sube11 + 1.08, 0]])), cierra = t > guino11 || (t > sube11 + 0.66 && t < sube11 + 0.73); if (cierra) { for (let i = -6; i <= 6; i++) { const y0 = Y + 1 - ri(Math.cos(i / 6 * 1.5) * 3); R.rect(X + i, y0, X + i, y0 + 2, K); } } else { R.rect(X - 3 + q, Y - 7, X + 3 + q, Y + 7, K); R.rect(X - 4 + q, Y - 5, X + 4 + q, Y + 5, K); R.rect(X - 2 + q, Y - 5, X + q, Y - 2, BL); px(X + 2 + q, Y + 4, hex('#6a6480')); } }
    else { for (let a = 0; a < 200; a++) { const q = a / 200 * 6.283; for (let w = 0; w < 4; w++) px(X + Math.cos(q) * (7.4 - w * 0.8), Y + 1 + Math.sin(q) * (5.6 - w * 0.8), w === 0 ? C.oroSS : Math.sin(q) < -0.2 ? C.oroL : w === 1 ? C.oro : C.oroS); } chispa(X - 4, Y - 4, 2 + ri((Math.sin(t * 6) * 0.5 + 0.5) * 3), BL); }
    for (let k = 0; k < 5; k++) { px(X - 7 + k, Y - 3 - k, BL, 0.55); px(X - 6 + k, Y - 3 - k, BL, 0.35); } }
  T.calleDelante(R, t, O);
};

// ── 12 · las tres ventanas ──
const ciudad = z(53.3), utah = z(54.22), aro = z(55.4), tuyo = z(55.95);
const p12 = (t) => {
  const O = { encuadre: 'tres', luz: [suave(lin(t, ciudad - 0.2, ciudad + 0.2)), suave(lin(t, utah - 0.2, utah + 0.2)), suave(lin(t, aro - 0.2, aro + 0.2))] }; T.oro(R, t, O);
  const fin = t > tuyo, dir = t < utah - 0.2 ? -1 : 1, sa = fin ? Math.abs(Math.sin((t - tuyo) * 7)) * 5 : 0;
  atom(160, 178, t, { dir, pose: fin ? 'brazos' : t < P12 + 0.25 ? 'quieto' : t > utah - 0.3 && t < aro - 0.45 ? 'saluda' : 'senala', cara: fin ? 'sonrisa' : t > ciudad ? 'sorpresa' : 'normal', salto: sa });
  // la chispa que va de la mano de Atom a la barra, de la barra al símbolo y del símbolo al anillo, encendiéndolo todo
  const PT = [[P12 + 0.25, [150, 166]], [ciudad, [60, 156]], [utah - 0.42, [60, 156]], [utah, [176, 66]], [aro - 0.6, [176, 66]], [aro, [274, 98]]], pos = (T0) => { for (let i = 1; i < PT.length; i++) if (T0 < PT[i][0]) { const [a, A] = PT[i - 1], [b, B] = PT[i], u = suave(lin(T0, a, b)); return [lerp(A[0], B[0], u), lerp(A[1], B[1], u) - Math.sin(u * Math.PI) * 20]; } return PT[PT.length - 1][1]; };
  if (t > P12 + 0.25 && t < aro + 0.1) { for (let k = 12; k > 0; k--) { const [X, Y] = pos(t - k * 0.02); px(X, Y, C.oroL, 1 - k / 13); px(X, Y + 1, C.oro, 0.8 - k / 16); } const [X, Y] = pos(t); luz(X, Y, 14, 12, C.oroL, 0.7); chispa(ri(X), ri(Y), 4, C.oroLL); }
  for (const [x, y, d] of [[60, 154, 0], [176, 66, 0.12], [276, 98, 0.24], [48, 158, 0.42], [150, 128, 0.5], [284, 92, 0.58]]) destello(x, y, t, tuyo + d, 11, BL, 0.5);
  destello(60, 154, t, ciudad - 0.05, 16, BL, 0.6); destello(176, 66, t, utah - 0.05, 16, BL, 0.6); destello(276, 98, t, aro - 0.05, 18, BL, 0.6);
};

T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12]], {
  año: (t) => (t < P3 || (t >= P6 && t < P8) || (t >= P9 && t < P12) ? 2026 : null),
  efectos: [[0.3, 'viento', { dur: 3.6 }], [u1, 'pop'], [sol1 + 0.15, 'brillo'], [alza + 0.1, 'golpecito'], [posa, 'toc'],
    [P3 + 0.15, 'whoosh'], [cae3, 'toc'], [abre3, 'puerta'], [suelta3 + 0.27, 'golpecito'],
    [limpia, 'rafaga', { dur: 0.6 }], [oxido + 0.25, 'papel'], [cae4, 'chof'], [jala + 0.3, 'vapor', { dur: 1.8 }], [hecha, 'brillo'],
    [sale5 + 0.2, 'burbujas', { dur: 1 }], [mon5, 'golpecito'], [cad5, 'toc'], [ola, 'brillo'], [rec, 'pop'],
    [abre7, 'cerrojo'], [z(29.5), 'maquina', { dur: 2.6 }], [cae7 + 0.26, 'golpecito'], [salta7, 'boing'], [da7, 'palmada'],
    [sale8, 'whoosh'], [idea, 'pop'], [VIS[0].llega, 'palmada'], [VIS[1].llega, 'palmada'], [VIS[2].llega, 'palmada'],
    [pizca, 'brillo'], [lupa11, 'golpecito'], [ciudad, 'interruptor'], [utah, 'interruptor'], [aro, 'interruptor'], [tuyo, 'campana']],
});
''')
