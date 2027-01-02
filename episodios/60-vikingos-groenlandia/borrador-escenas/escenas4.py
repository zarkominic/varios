E = {}
E['vg-boda'] = ('La última boda', '''// VG-BODA (frases 14–16), cartela «1406». Doce planos; Thorstein, siempre de azul, y Sigrid, siempre de rojo:
// 1. la loma: la niña coge flores; en «sail» ve la vela en el horizonte, salta y corre a avisar a los vecinos;
// 2. a bordo del barco maltrecho, entre témpanos: Thorstein al timón, uno achica el agua y el de proa señala tierra;
// 3. bajan por la pasarela (Thorstein le da la mano a Sigrid) y Atom, con su capucha, les ofrece una cesta de pan;
// 4. 1407: pasean junto al agua con un cordero detrás; él coge una flor y se la da en «Sigrid»;
// 5. 1408: desde el altar, se dan la mano y el cura los bendice; en «Hvalsey» los vecinos lo celebran;
// 6. fuera: Atom, subido a una caja y un barril, mira por la ventana encendida, se vuelve y saluda («I invited you»);
// 7. el estudio: Atom desenrolla la carta en la pizarra; no acaba en un final, acaba en una pareja que baila;
// 8. 1409: las manos de los dos curas aprietan sus sellos; los días pasan por la mesa (el año corre hasta 1424);
// 9. Islandia, 1424: los testigos sellan uno tras otro, y a Atom se le pega la cera a la capucha (GAG 7);
// 10. la fiesta por dentro: el corro gira alrededor de los novios, y el pan y las jarras van de mano en mano;
// 11. 1410: el barco suelta amarras; los novios, en la popa, saludan a la orilla que se encoge;
// 12. la cámara se queda en la orilla: el barco se hace pequeño, cae la noche, nieva, la gente se va y las ventanas se
// apagan una a una; la niña y su madre, las últimas.''', r'''
const AJ_T = {"vela": [[0.0, 0.0], [0.065, 0.0339], [0.122, 0.0714], [0.18, 0.1182], [0.194, 0.1227], [0.221, 0.1447], [0.231, 0.1557], [0.288, 0.3069], [0.321, 0.3298], [0.376, 0.3746], [0.385, 0.3856], [0.409, 0.4012], [0.424, 0.4278], [0.436, 0.4333], [0.46, 0.4534], [0.472, 0.4699], [0.542, 0.5276], [0.594, 0.556], [0.625, 0.5908], [0.68, 0.6302], [0.738, 0.6989], [0.775, 0.7209], [0.809, 0.7539], [0.816, 0.7759], [0.857, 0.829], [0.894, 0.8858], [0.928, 0.9105], [0.935, 0.9325], [0.976, 0.9618], [1.0, 1.0]], "fijate": [[0.0, 0.0], [0.025, 0.0109], [0.089, 0.0568], [0.125, 0.105], [0.19, 0.1579], [0.245, 0.2131], [0.249, 0.2248], [0.266, 0.2427], [0.293, 0.3158], [0.302, 0.3267], [0.317, 0.3368], [0.326, 0.3531], [0.357, 0.3772], [0.374, 0.4021], [0.392, 0.4122], [0.399, 0.4254], [0.427, 0.4457], [0.447, 0.469], [0.469, 0.4853], [0.5, 0.5203], [0.527, 0.5413], [0.55, 0.5662], [0.557, 0.581], [0.578, 0.5934], [0.596, 0.6168], [0.635, 0.6541], [0.651, 0.6634], [0.704, 0.7116], [0.729, 0.7435], [0.748, 0.7575], [0.78, 0.7933], [0.797, 0.8034], [0.831, 0.8353], [0.865, 0.8532], [0.891, 0.8828], [0.91, 0.8983], [0.969, 0.9652], [0.986, 0.9769], [1.0, 1.0]], "adios": [[0.0, -0.0], [0.027, 0.0133], [0.062, 0.0432], [0.086, 0.0509], [0.095, 0.0598], [0.131, 0.1096], [0.152, 0.1473], [0.172, 0.1683], [0.202, 0.2149], [0.217, 0.2248], [0.223, 0.2348], [0.247, 0.2459], [0.318, 0.3234], [0.341, 0.3367], [0.374, 0.3965], [0.381, 0.3987], [0.397, 0.4153], [0.414, 0.4363], [0.427, 0.4596], [0.464, 0.5006], [0.48, 0.5238], [0.526, 0.5615], [0.566, 0.6257], [0.626, 0.6612], [0.655, 0.6944], [0.703, 0.7199], [0.742, 0.7608], [0.815, 0.8085], [0.86, 0.845], [0.878, 0.8661], [0.923, 0.9037], [0.937, 0.938], [0.965, 0.9602], [1.0, 1.0]]}, AJ = (m, x) => { const t = AJ_T[m], n = t.length - 1; if (x <= t[0][0]) return t[0][1] + x - t[0][0]; for (let i = 0; i < n; i++) if (x <= t[i + 1][0]) return t[i][1] + (t[i + 1][1] - t[i][1]) * (x - t[i][0]) / (t[i + 1][0] - t[i][0]); return t[n][1] + x - t[n][0]; };   // estimado → voz real (ajustar-cortes.py)
const a = (f) => en('vela', AJ('vela', f)), b = (f) => en('fijate', AJ('fijate', f)), c = (f) => en('adios', AJ('adios', f));
const P2 = a(0.279), P3 = a(0.53), P4 = a(0.738), P5 = a(1), P6 = b(0.125), P7 = b(0.293), P8 = b(0.5), P9 = b(0.729), P10 = b(1.005), P11 = c(0.318), P12 = c(0.672), FIN = E.duracion;
const K = T.C.k, RD = Math.round, cl = (v, i = 0, s = 1) => Math.max(i, Math.min(s, v));
const suave = (t, i, f) => { const u = cl((t - i) / (f - i)); return u * u * (3 - 2 * u); };
const mez = (p, q, u) => { const f = (d) => RD(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return ((255 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const pon = (x, y, col, u = 1) => { x = RD(x); y = RD(y); if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, u >= 1 ? col : mez(R.pget(x, y), col, u)); };
const azar = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
const sombra = (x, y, w = 7, u = 0.34) => { for (let i = -w; i <= w; i++) for (let j = 0; j < 2; j++) if (Math.abs(i) < w - j * 2) pon(x + i, y + j, K, u); };
// alguien que recorre un camino [[t, x], …] y mira hacia donde va; parado, hace lo que digan las opciones
const va = (def, cam, y, t, o = {}) => {
  let x = cam[0][1], anda = false, dir = o.dir ?? 1;
  for (let k = 1; k < cam.length; k++) { const [t0, x0] = cam[k - 1], [t1, x1] = cam[k]; if (t >= t1) x = x1; else if (t > t0) { x = lerp(x0, x1, (t - t0) / (t1 - t0)); if (x1 !== x0) { anda = true; dir = Math.sign(x1 - x0); } break; } else break; }
  x = RD(x); const Y = RD(typeof y === 'function' ? y(x) : y); if (x < -20 || x > 322) return { x, y: Y, dir, anda, mano: [x, Y - 9] };
  if (o.sombra !== false) sombra(x + 7, Y, 7);
  const r = R.actor(def, x, Y, t, { ...o, dir, anda, habla: anda && !o.hablaAndando ? false : o.habla, brazos: o.brazos, dedo: anda ? false : o.dedo });
  return { x, y: Y, dir, anda, mano: r.mano };
};
const charla = (t, v = 7) => Math.sin(t * v) > 0;
// una flor en la mano: el tallo y la corola rosa
const flor = (x, y, e = 1) => { for (let j = 0; j < 5; j++) pon(x, y - j, hex('#3e7a34')); pon(x + 1, y - 2, hex('#7ab84a'));
  for (const [i, j] of [[-2, -6], [2, -6], [0, -8], [0, -4], [-1, -8], [1, -8], [-2, -7], [2, -7], [-1, -4], [1, -4], [-2, -5], [2, -5]]) pon(x + i, y + j, K); for (const [i, j] of [[-1, -6], [1, -6], [0, -7], [0, -5], [-1, -7], [1, -7], [-1, -5], [1, -5]]) pon(x + i, y + j, hex((i + j) % 2 ? '#ff8ac0' : '#ffd0e4')); pon(x, y - 6, hex('#ffe060')); };
// una nota de música que sube
const nota = (x, y, u) => { const q = u > 0.75 ? (1 - u) * 4 : 1; if (q <= 0) return; const O = hex('#ffe08a'); for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1], [2, 0], [2, -1], [2, -2], [2, -3], [2, -4], [3, -4], [4, -3]]) for (const [m, n] of [[-1, 0], [1, 0], [0, 1], [0, -1]]) pon(x + i + m, y + j + n, K, q * 0.8); for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1], [2, 0], [2, -1], [2, -2], [2, -3], [2, -4], [3, -4], [4, -3]]) pon(x + i, y + j, O, q); };
const atom = (x, y, t, o = {}) => { sombra(x, y, 6 * (o.s ?? 1)); return T.j_atomCapucha(R, x, y, t, o); };
const cesta = (m, t, o = {}) => T.c_gagVG(R, m[0], m[1] + 8, t, { pieza: 'cesta', con: 'pan', escala: 0.8, ...o });

// ── 1 · la vela en el horizonte ──
const ve = a(0.142), corre = a(0.178), avisa = a(0.222);
const p1 = (t) => {
  const o = { encuadre: 'vela', camara: 'general', u: 0.06 + 0.1 * tramo(t, 1.4, ve) + 0.42 * suave(t, ve, P2 + 0.4) }, g = T.barco(R, t, o);
  // el destello de la vela cuando la voz la nombra
  const d = tramo(t, ve - 0.1, ve + 0.9); if (d > 0 && d < 1) for (let k = 0; k < 4; k++) for (let r = 4 + d * 5; r < 8 + d * 8; r++) pon(g.vela[0] + [1, -1, 0, 0][k] * r, g.vela[1] + [0, 0, 1, -1][k] * r, hex('#fff6c8'), 1 - d);
  const ya = t > avisa;
  va(EL.vecino4VG, [[avisa + 0.1, 62], [avisa + 0.7, 78]], 154, t, { dir: 1, sorpresa: t > corre + 0.4 && t < avisa + 0.8, dedo: t > avisa + 0.8, sonrisa: ya });
  const v3 = va(EL.vecino3VG, [[1.2, 14], [corre, 34]], 160, t, { dir: 1, sostiene: t < avisa, sorpresa: ya, brazos: t > avisa + 0.5 && Math.floor(t * 4) % 2 === 0 });
  if (t < avisa) cesta(v3.mano, t, { con: 'hierba' }); else T.c_gagVG(R, 58, 164, t, { pieza: 'cesta', con: 'hierba', escala: 0.8 });
  const n = va(EL.ninaVG, [[1.2, 122], [2.5, 156], [corre, 156], [avisa, 104]], 158, t, { dir: 1, sorpresa: t > ve && t < corre, salto: t > ve && t < corre ? RD(Math.abs(Math.sin((t - ve) * 8.5)) * 5) : 0, sostiene: t < ve, dedo: t > ve && t < corre || ya, habla: t > avisa && charla(t, 11) });
  if (t < ve) flor(n.mano[0], n.mano[1], 1);
};

// ── 2 · el barco maltrecho ──
const p2 = (t) => {
  const o = { encuadre: 'vela', camara: 'cerca', entra: 0.72 + 0.28 * suave(t, P2 - 0.3, P2 + 2.4) }, g = T.barco(R, t, o), X = (x) => RD(x + g.dx), s = RD(g.suelo), tierra = a(0.464);
  // lleva el timón mirando atrás, a la estela; al oír «tierra» se vuelve
  R.actor(EL.thorsteinVG, X(111), s, t, { dir: t > tierra ? 1 : -1, sostiene: t < tierra ? [X(106), s - 12] : false, sorpresa: t > tierra && t < tierra + 0.7, sonrisa: t > tierra + 0.7 });
  R.actor(EL.sigridVG, X(131), s, t, { dir: t > tierra ? 1 : -1, triste: t < P2 + 1.6, habla: t > P2 + 1.6 && t < tierra && charla(t), sonrisa: t > tierra });
  // el que achica: llena el cubo abajo y lo vacía por la borda
  const q = ((t - P2) / 1.25) % 1, alza = q < 0.45 ? suave(q, 0.05, 0.4) : 1 - suave(q, 0.6, 0.95), ax = X(174), ec = t < tierra + 0.3;
  const r = R.actor(EL.testigo1VG, ax, s, t, { dir: 1, sostiene: ec ? [ax + 20, s - 6 - alza * 12] : false, sorpresa: !ec && t < tierra + 0.9, sonrisa: t > tierra + 0.9, dedo: !ec });
  const px = X(214); R.actor(EL.testigo2VG, px, s, t, { dir: t > tierra - 0.5 && t < tierra + 0.5 ? -1 : 1, dedo: t > a(0.4), habla: t > a(0.4) && charla(t, 9), salto: t > tierra && t < tierra + 0.6 ? RD(Math.abs(Math.sin((t - tierra) * 10)) * 3) : 0 });
  T.barcoDelante(R, t, o);
  if (ec) { const [x, y] = r.mano; if (alza > 0.25) { R.rect(x - 2, y, x + 7, y + 8, K); R.rect(x - 1, y + 1, x + 6, y + 7, hex('#8a5a30')); R.rect(x - 1, y + 1, x + 1, y + 7, hex('#b88048')); R.rect(x - 1, y + 4, x + 6, y + 4, hex('#5a6270')); R.rect(x - 1, y + 1, x + 6, y + 1, hex('#8ac4dc')); }
    if (q > 0.42 && q < 0.95) for (let k = 0; k < 16; k++) { const u = (q - 0.42) * 1.9 - k * 0.018; if (u > 0) { const yy = y + 2 - 16 * u + 74 * u * u; if (yy < 142) { pon(x + 8 + u * (14 + k * 0.5), yy, hex(k % 3 ? '#a8dcf0' : '#ffffff')); pon(x + 9 + u * (14 + k * 0.5), yy, hex('#5aa0c8')); } } } }
};

// ── 3 · bajan por la pasarela ──
const pasarela = (x) => { const cx = x + 7; return cx < 90 ? 128 : cx > 150 ? 156 : 128 + (cx - 90) * 28 / 60; };
const p3 = (t) => {
  const o = { encuadre: 'playa', camara: 'general' }; T.barco(R, t, o);
  R.actor(EL.testigo3VG, 14, 128, t, { dir: 1, sonrisa: true, brazos: t > a(0.6) && Math.floor(t * 3.5) % 2 === 0 });
  R.actor(EL.testigo2VG, 48, 128, t, { dir: 1, habla: charla(t, 6), dedo: t > a(0.63) });
  T.barcoDelante(R, t, o);
  // los vecinos que esperan
  va(EL.vecino2VG, [[P3, 276], [P3 + 1.7, 226]], 150, t, { dir: -1, sonrisa: true, dedo: t > a(0.62) });
  va(EL.ninoVG, [[P3 + 0.2, 296], [P3 + 1.6, 244]], 154, t, { dir: -1, sonrisa: true, salto: t > P3 + 1.6 ? RD(Math.abs(Math.sin(t * 7)) * 4) : 0 });
  // Sigrid baja de su mano; él, delante y vuelto hacia ella a mitad de la tabla
  const u = (x0, x1) => [[P3 + 0.1, x0], [P3 + 2.7, x1]];
  const s = va(EL.sigridVG, u(92, 140), pasarela, t, { dir: 1, sonrisa: true, sombra: false, sostiene: t < P3 + 2.8 }), th = va(EL.thorsteinVG, u(114, 164), pasarela, t, { dir: 1, sonrisa: true, sombra: false, sostiene: t > P3 + 2.9 });
  sombra(th.x + 7, th.y, 6); sombra(s.x + 7, s.y, 6);
  if (t < P3 + 2.8) for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1], [-1, 0], [-1, 1]]) pon((s.x + th.x) / 2 + 8 + i, (s.y + th.y) / 2 - 9 + j, hex(j ? '#d89a70' : '#f4c8a0'));
  const da = t > a(0.62), mx = lerp(222, 200, suave(t, P3 + 0.8, a(0.62)));
  const r = atom(mx, 158, t, { pose: da ? 'sostiene' : 'camina', dir: -1, cara: 'sonrisa', habla: da ? 1 : 0 });
  const toma = suave(t, a(0.685), a(0.71)); cesta([lerp(r.mano[0] - 2, th.mano[0], toma), lerp(r.mano[1], th.mano[1], toma)], t);
};

// ── 4 · el paseo, 1407 ──
const coge = a(0.84), da4 = a(0.925);
const p4 = (t) => {
  const o = { encuadre: 'playa', camara: 'cerca' }; T.barco(R, t, o);
  va(EL.ancianaVG, [[P4, 286], [P4 + 3.2, 256]], 147, t, { dir: -1, sonrisa: true, dedo: t > da4 + 0.2 });
  const tx = [[P4 - 0.2, 74], [coge - 0.4, 128]], sx = [[P4 - 0.2, 102], [coge - 0.1, 162]], para = t > coge - 0.1;
  // el cordero va detrás a saltitos y al final se come la otra flor
  const lx = RD(lerp(34, 100, tramo(t, P4 + 0.3, coge + 0.5))), brinca = t > P4 + 0.3 && t < coge + 0.5;
  T.c_oveja(R, lx, 162 - (brinca ? RD(Math.abs(Math.sin(t * 9)) * 4) : 0), t, { escala: 0.8, dir: 1, anda: brinca, bala: t > coge + 0.6 && t < coge + 1.2, mira: t > da4 });
  const baja = suave(t, coge - 0.3, coge) - suave(t, coge + 0.25, coge + 0.7), ofrece = t > da4 - 0.25, suya = t > da4 + 0.45;
  const th = va(EL.thorsteinVG, tx, 160, t, { dir: 1, sonrisa: true, habla: t < a(0.83) && charla(t, 6), hablaAndando: true, sostiene: t > coge - 0.4 && !suya ? [128 + 24, 160 - 11 + baja * 9] : false });
  const s = va(EL.sigridVG, sx, 160, t, { dir: para ? (t > a(0.9) ? -1 : 1) : 1, sonrisa: true, sorpresa: ofrece && !suya, sostiene: suya });
  if (t > coge && !suya) flor(th.mano[0] + 1, th.mano[1]); if (suya) flor(s.mano[0] - 1, s.mano[1]);
  if (suya) { const v = tramo(t, da4 + 0.5, da4 + 1.7); if (v < 1) { R.icono('corazon', 148, RD(lerp(130, 110, v)), hex('#ff5a7a'), K); if (v > 0.25) R.icono('corazon', 157, RD(lerp(134, 118, v)), hex('#ffa0b4'), K); } }
  T.barcoDelante(R, t, o);
};

// ── 5 · la boda, desde el altar ──
const p5 = (t) => {
  const o = { encuadre: 'dentro', camara: 'cerca', epoca: '1408' }; T.iglesia(R, t, o);
  const junta = suave(t, P5 + 0.5, b(0.02)), hurra = t > b(0.062);
  [[EL.vecino5VG, 74, 128], [EL.vecino2VG, 98, 128], [EL.testigo1VG, 206, 128], [EL.vecino4VG, 230, 128], [EL.ancianoVG, 58, 141], [EL.vecino1VG, 84, 141], [EL.testigo2VG, 222, 141], [EL.vecino6VG, 248, 141]].forEach(([d, x, y], k) => { sombra(x + 7, y, 6);
    R.actor(d, x, y, t, { dir: x < 150 ? 1 : -1, sonrisa: true, habla: !hurra && k % 3 === 0 && charla(t + k, 5), brazos: hurra && Math.floor(t * 4 + k * 0.6) % 2 === 0, salto: hurra && k % 2 ? RD(Math.abs(Math.sin(t * 8 + k)) * 3) : 0 }); });
  sombra(168, 140, 7); R.actor(EL.curaVG, 161, 140, t, { dir: hurra ? -1 : 1, brazos: t > b(0.01), habla: t < b(0.05) && charla(t), sonrisa: hurra });
  const x1 = RD(lerp(134, 144, junta)), x2 = RD(lerp(188, 177, junta));
  sombra(x1 + 7, 160, 7); sombra(x2 + 7, 160, 7);
  R.actor(EL.thorsteinVG, x1, 160, t, { dir: 1, sonrisa: true, sostiene: junta > 0.1 ? [167, 150] : false }); R.actor(EL.sigridVG, x2, 160, t, { dir: -1, sonrisa: true, sostiene: junta > 0.1 ? [168, 150] : false });
  // los pétalos de brezo que les echan
  if (hurra) for (let k = 0; k < 80; k++) { const v = t - b(0.062) - azar(k, 1) * 0.55; if (v < 0) continue; const lado = k % 2 ? 1 : -1, x = 168 + lado * (74 - v * 46 * (0.5 + azar(k, 2))) + Math.sin(v * 5 + k) * 3, y = 122 - 34 * v + 30 * v * v + azar(k, 3) * 14; if (y < 164) { const w = Math.sin(t * 9 + k) > 0 ? 1 : 0; pon(x, y, hex(['#ff9ad0', '#fff0f8', '#f070b0'][k % 3])); pon(x + 1, y - w, hex(['#ffc8e4', '#ffd0e8', '#ff9ad0'][k % 3])); pon(x + w, y + 1, hex(['#c858a0', '#e08ab8', '#a04488'][k % 3])); } }
  T.iglesiaDelante(R, t, o);
};

// ── 6 · fuera, asomado a la ventana ──
const caja = (x, y, w, H) => { sombra(x + w / 2, y + 1, w / 2 + 3); R.rect(x, y - H, x + w, y, K); for (let j = 1; j < H; j++) for (let i = 1; i < w; i++) R.pset(x + i, y - H + j, hex(j % 5 === 0 ? '#5a3a1c' : (i * 7 + j * 3) % 17 === 0 ? '#7a4e28' : j % 5 === 1 ? '#c08a50' : '#a06e3a')); for (const i of [2, w - 3]) { R.rect(x + i - 1, y - H + 1, x + i + 1, y - 1, hex('#6e4622')); R.pset(x + i, y - H + 3, hex('#d8dce4')); R.pset(x + i, y - 3, hex('#d8dce4')); } };
const barril = (cx, y, w, H, gira = 0) => { for (let j = 0; j <= H; j++) { const hw = RD(w / 2 - 1.6 + Math.sin(Math.PI * j / H) * 1.8); for (let i = -hw; i <= hw; i++) { const e = Math.abs(i) === hw || j === 0 || j === H, aro = j === 2 || j === H - 2 || j === RD(H / 2); pon(cx + i + gira * (1 - j / H), y - H + j, e ? K : aro ? hex(i < 0 ? '#8a929e' : '#565e6a') : hex(i < -hw * 0.4 ? '#c08a50' : (i + 20) % 4 === 0 ? '#5a3a1c' : i > hw * 0.5 ? '#7a4e28' : '#a06e3a')); } } };
const mira6 = b(0.224);
const p6 = (t) => {
  const o = { encuadre: 'fuera', camara: 'cerca', epoca: '1408' }; T.iglesia(R, t, o);
  // la música que sale por la ventana
  for (let k = 0; k < 4; k++) { const u = ((t - P6) * 0.42 + k / 4) % 1; nota(RD(146 + k * 5 + u * 34 + Math.sin(u * 9 + k) * 4), RD(100 - u * 46), u); }
  // dos vecinos llegan tarde, con una cesta, y se van a la puerta
  const v1 = va(EL.vecino6VG, [[P6 - 0.2, -8], [b(0.27), 58]], 164, t, { dir: 1, sonrisa: true, sostiene: true }); cesta([v1.mano[0] + 2, v1.mano[1]], t);
  va(EL.vecino3VG, [[P6 - 0.2, -34], [b(0.27), 32]], 164, t, { dir: 1, sonrisa: true, habla: charla(t), hablaAndando: true });
  T.c_oveja(R, 214, 168, t, { escala: 1, dir: -1, mira: t > mira6 && t < b(0.29), bala: t > b(0.262) });
  // la caja, el barril y Atom encima, de puntillas; al volverse, el barril se tambalea
  const vuelto = t > mira6, tam = vuelto ? Math.sin((t - mira6) * 11) * 1.6 * Math.max(0, 1 - (t - mira6) * 0.9) : 0;
  caja(124, 160, 28, 11); sombra(138, 149, 8, 0.3); barril(138, 148, 17, 13, tam);
  const pt = vuelto ? 0 : Math.abs(Math.sin(t * 3)) > 0.6 ? 1 : 0;
  T.j_atomCapucha(R, 138 + RD(tam), 135 - pt, t, { pose: vuelto ? 'saluda' : 'brazos', dir: 1, cara: vuelto ? 'guino' : 'sorpresa', habla: vuelto && t < b(0.275) ? 1 : 0 });
  T.iglesiaDelante(R, t, o);
};

// ── 7 · por qué lo sabemos: la carta ──
// una pareja que baila, dibujada con tinta y color en la carta
const pareja = (x, y, t) => { const s = Math.floor(t * 3) % 2; const fig = (X, d, c1, c2, pelo) => { R.disco(X, y - 12, 2, hex(pelo)); R.pset(X + d, y - 12, hex('#f0c090')); R.pset(X + d, y - 11, hex('#f0c090')); for (let j = 0; j < 8; j++) { const w = 1 + (j >> 1); R.linea(X - w, y - 9 + j, X + w, y - 9 + j, hex(j % 3 === 2 ? c2 : c1)); } R.linea(X + d * 2, y - 8, X + d * 5, y - 10 - s, hex('#5a3a24')); };
  fig(x - 6, 1, '#2a62c0', '#1c448c', '#7a4a28'); fig(x + 6, -1, '#d4303a', '#9c1e2a', '#eabc50'); };
const cae7 = b(0.305), abre7 = b(0.413), dib = b(0.456);
const p7 = (t) => {
  const o = { encuadre: 'estudio', camara: 'general', pizarra: (R2, t2) => {
    const u = suave(t, cae7, cae7 + 0.9) * 0.62 + suave(t, abre7, dib) * 0.38, y1 = RD(lerp(35, 91, u)), x0 = 126, x1 = 192, PE = ['#f4e6c0', '#e4d0a0', '#c8ac74'].map(hex);
    for (let y = 30; y <= y1; y++) for (let x = x0; x <= x1; x++) { const borde = (x === x0 || x === x1), q = (x * 13 + y * 29) % 37; R2.pset(x, y, borde ? hex('#6a4a2a') : x < x0 + 3 || x > x1 - 3 ? PE[1] : q === 0 ? PE[2] : q < 5 ? PE[1] : PE[0]); }
    for (let y = 30; y <= y1 + 3; y++) { R2.pset(x1 + 1, y, hex('#16241e')); R2.pset(x1 + 2, y, hex('#1c2e26')); }
    const ve = (y) => y < y1 - 2;
    for (let y = 36; y <= 50; y++) for (let x = 130; x <= 146; x++) if (ve(y)) R2.pset(x, y, y === 36 || y === 50 || x === 130 || x === 146 ? hex('#c89a3c') : hex('#9c2a2a'));
    for (let k = 0; k < 40; k++) { const an = k / 40 * Math.PI * 2; for (const cx of [135.5, 140.5]) { const y = RD(43 + Math.sin(an) * 4); if (ve(y)) R2.pset(RD(cx + Math.cos(an) * 4), y, hex('#ffd860')); } }
    for (let n = 0; n < 9; n++) { const y = 37 + n * 4; if (!ve(y)) break; for (let x = n < 4 ? 150 : 130; x < 188 - (n === 8 ? 26 : 0); x++) if (azar(n, Math.floor(x / 7)) > 0.12 && (x + n * 3) % 8 !== 0) R2.pset(x, y, hex('#6a4a34')); }
    if (y1 > 86) pareja(159, 88, t);
    // el rulo de abajo y la varilla de arriba
    for (let j = 0; j < 5; j++) for (let x = x0 - 3; x <= x1 + 3; x++) { R2.pset(x, y1 + j, j === 0 || j === 4 || x === x0 - 3 || x === x1 + 3 ? K : x < x0 || x > x1 ? hex('#a06e3a') : PE[j === 1 ? 0 : j === 2 ? 1 : 2]); if (j < 4) R2.pset(x, 28 + j, j === 0 || j === 3 || x === x0 - 3 || x === x1 + 3 ? K : hex(j === 1 ? '#c08a50' : '#8a5a30')); }
  } };
  T.estudio(R, t, o);
  const tira = t < cae7 + 0.15, duda = t > b(0.319) && t < abre7, x = 96;
  const r = atom(x, 166, t, { s: 2, dir: 1, pose: tira ? 'saluda' : duda ? 'piensa' : t < dib ? 'senala' : 'brazos', cara: tira ? 'normal' : duda ? 'normal' : 'sonrisa', habla: duda || tira ? 0 : 1 });
  // la cinta de la que tira
  if (t < cae7 + 0.4) { const tx = r.mano[0], ty = r.mano[1]; for (let k = 0; k <= 80; k++) { const v = k / 80; const X = lerp(tx, 126, v) , Y = lerp(ty, 38, v) + Math.sin(v * Math.PI) * (tira ? 1 : 10); for (const [i, j] of [[-1, 0], [2, 0], [0, -1], [0, 1]]) pon(X + i, Y + j, K); pon(X, Y, hex('#f0505a')); pon(X + 1, Y, hex('#a8202c')); } }
  if (duda && t > b(0.319)) { const v = suave(t, b(0.319), b(0.33)); R.icono('?', 118, RD(lerp(118, 110, v)), hex('#fff6c8'), K, 2); }
  T.estudioDelante(R, t, o);
};

// ── 8 · las manos de los dos curas ──
const s1 = b(0.545), s2 = b(0.627);
const p8 = (t) => {
  // cada sello: la gota cae, se extiende y se aprieta en la palabra (0,55 de su vida)
  const vida = (s) => t < s ? 0.55 * tramo(t, s - 0.95, s) : 0.55 + 0.45 * tramo(t, s, s + 0.7), q = t < s2 - 0.95 ? Math.min(0.999, vida(s1)) : 1 + Math.min(1, vida(s2));
  T.barco(R, t, { encuadre: 'cartas', camara: 'cerca', sellos: q / 5 });
  const mano = (s, x, dir, manga, lado) => { const e = suave(t, s - 0.8, s - 0.12), f = suave(t, s + 0.35, s + 1.1), v = e * (1 - f); if (v <= 0.01) return; const ap = t > s - 0.12 && t < s + 0.12 ? 2 : 0, x1 = lerp(x + lado * 62, x + lado * 12, v), y1 = lerp(206, 163, v) + ap; T.brazo(R, x1 + lado * 44, y1 + 27, x1, y1, manga, dir, { codo: [x1 + lado * 24, y1 + 10] }); };
  mano(s1, 84, 1, '#d8ccb0', -1); mano(s2, 122, -1, '#4a3a4e', 1);
  // los días que pasan por la mesa: el sol y la sombra, cada vez más deprisa
  const v = tramo(t, b(0.683), P9); if (v > 0) { const n = (Math.sin(v * Math.PI * 6 - Math.PI / 2) + 1) / 2; T.tinte(R, 0, 179, n > 0.5 ? [22, 22, 62] : [255, 206, 120], n > 0.5 ? (n - 0.5) * 0.9 : (0.5 - n) * 0.34 * Math.min(1, v * 6)); }
};

// ── 9 · los testigos, en Islandia ──
const t1 = b(0.791), t2 = b(0.857), pega = b(0.934);
const p9 = (t) => {
  const o = { encuadre: 'cartas', camara: 'general', sellos: 0.4 + 0.2 * tramo(t, t1, t1 + 0.2) + 0.2 * tramo(t, t2, t2 + 0.2) }, g = T.barco(R, t, o);
  // los dos por los que declaran, ya con canas, esperan junto a la puerta
  sombra(247, 146, 7); R.actor(EL.sigridMayorVG, 240, 146, t, { dir: -1, sonrisa: t > t1 }); sombra(267, 146, 7); R.actor(EL.thorsteinMayorVG, 260, 146, t, { dir: -1, sonrisa: t > t2, dedo: t > t2 && t < t2 + 0.8 });
  sombra(172, 138, 7); R.actor(EL.escribanoVG, 165, g.sueloDetras, t, { dir: -1, habla: t < t1 && charla(t), sorpresa: t > pega && t < pega + 1.2 });
  T.barcoDelante(R, t, o);
  // la matriz de sellar en la mano, y el golpe
  const sella = (r, s) => { const [x, y] = r.mano; R.rect(x - 1, y - 2, x + 2, y + 3, K); R.rect(x, y - 1, x + 1, y + 1, hex('#e0b050')); R.rect(x, y + 2, x + 1, y + 2, hex('#c0282e')); if (t > s && t < s + 0.3) for (const [i, j] of [[-5, -2], [7, -2], [-4, -5], [6, -5], [1, -7]]) pon(x + i, y + j, hex('#ffe8a0')); };
  const golpe = (s) => [108, 128 - 8 * (1 - suave(t, s - 0.12, s)) + 0];
  // el primero sella y se va por delante de la mesa; el segundo ocupa su sitio; detrás, Atom
  const c3 = va(EL.testigo3VG, [[t2 + 0.6, 22], [t2 + 1.3, 40]], 153, t, { dir: 1, habla: t > t2 && charla(t, 5), sorpresa: t > pega && t < pega + 1, sonrisa: t > pega + 1 }); void c3;
  const c2 = va(EL.testigo2VG, [[t1 + 0.5, 62], [t1 + 0.95, 84], [t2 + 0.35, 84], [t2 + 1.9, 192]], (x) => 154 + 16 * suave(x, 84, 112), t, { dir: 1, sostiene: t > t1 + 0.95 && t < t2 + 0.35 ? golpe(t2) : false, sonrisa: true }); if (t > t1 + 0.95 && t < t2 + 0.35) sella(c2, t2);
  const c1 = va(EL.testigo1VG, [[t1 + 0.35, 84], [t1 + 2.1, 212]], (x) => 154 + 14 * suave(x, 84, 112), t, { dir: t > t1 + 2.1 ? -1 : 1, sostiene: t < t1 + 0.35 ? golpe(t1) : false, habla: t > P9 + 0.3 && t < t1 && charla(t), sonrisa: t > t1 }); if (t < t1 + 0.35) sella(c1, t1);
  // GAG 7: Atom coge la cera, se seca la frente y el pegote se le queda en la capucha
  const ax = lerp(8, 94, suave(t, t2 + 0.1, t2 + 1.2)), quieto = t > t2 + 1.2, pe = t > pega;
  if (t > t2) { const r = atom(ax, 158, t, { pose: !quieto ? 'camina' : pe ? (Math.floor((t - pega) * 3) % 2 ? 'brazos' : 'saluda') : 'saluda', dir: 1, cera: pe, cara: pe ? 'sorpresa' : 'sonrisa' });
    if (quieto && !pe) { const [x, y] = r.mano; R.disco(RD(x), RD(y) - 3, 3, K); R.disco(RD(x), RD(y) - 3, 2, hex('#e03a3a')); pon(x - 1, y - 4, hex('#ffb0a8')); }
    // el hilo de cera, de la mano al pegote, que se estira y se rompe
    if (pe) { const hx = r.centro[0] - 1, hy = r.centro[1] - 11, [mx, my] = r.mano, v = tramo(t, pega + 0.9, pega + 1.3); for (let k = 0; k <= 16; k++) { const q = k / 16; if (v > 0 && Math.abs(q - 0.5) < v * 0.5) continue; const X = lerp(hx, mx, q), Y = lerp(hy, my, q) + Math.sin(q * Math.PI) * 3; pon(X, Y + 1, hex('#7a1218')); pon(X, Y, hex('#e03a3a')); }
      R.disco(hx, hy, 4, K); R.disco(hx, hy, 3, hex('#d02a30')); for (const [i, j] of [[-3, 4], [-3, 5], [2, 4]]) { pon(hx + i, hy + j, hex('#d02a30')); pon(hx + i - 1, hy + j, K); pon(hx + i + 1, hy + j, K); } for (const [i, j] of [[-2, -1], [-1, -2]]) pon(hx + i, hy + j, hex('#ffb0a8')); R.disco(hx, hy, 1, hex('#8e161e')); }
    if (pe) for (let k = 0; k < 8; k++) { const v = (t - pega) * 1.6; if (v < 1) pon(r.centro[0] + Math.cos(k * 0.8) * (8 + v * 12), r.centro[1] - 8 + Math.sin(k * 0.8) * (6 + v * 9), hex(k % 2 ? '#e03a3a' : '#ffe08a'), 1 - v); } }
};

// ── 10 · la fiesta, por dentro ──
const CORRO = ['vecino1VG', 'vecino4VG', 'testigo1VG', 'vecino2VG', 'vecino5VG', 'vecino6VG', 'testigo2VG', 'ninaVG'];
const p10 = (t) => {
  const o = { encuadre: 'dentro', camara: 'general', epoca: '1408', copos: 0.9 }; T.iglesia(R, t, o);
  sombra(250, 133, 6); R.actor(EL.curaVG, 243, 133, t, { dir: -1, sonrisa: true, brazos: Math.floor(t * 4) % 2 === 0 });
  // el viejo ofrece el pan a los que pasan
  sombra(57, 141, 6); const v = R.actor(EL.ancianoVG, 50, 141, t, { dir: 1, sonrisa: true, habla: charla(t, 5), sostiene: [66, 131 - RD(Math.abs(Math.sin(t * 3)) * 3)] }); cesta(v.mano, t);
  // el corro, de atrás adelante, y los novios en medio
  const w = t * 0.62, L = CORRO.map((d, k) => { const an = w + k * Math.PI / 4; return { d, x: 153 + Math.cos(an) * 74, y: 153 + Math.sin(an) * 18, dir: Math.sin(an) > 0 ? -1 : 1, k }; });
  // la guirnalda de brezo que llevan entre todos: un tramo de cada mano a la siguiente
  const manos = L.map((p) => [p.x + 7 + p.dir * 12, p.y - 9]);
  const G = L.map((p, k) => { const s = L[(k + 1) % 8]; return { y: Math.max(p.y, s.y) + 0.1, a: manos[k], b: manos[(k + 1) % 8] }; });
  const novios = { y: 152, novios: true }; const cu = Math.floor((t - P10) * 1.1) % 2, br = RD(Math.abs(Math.sin(t * 5.5)) * 3), xs = cu ? [166, 143] : [143, 166];
  for (const p of [...L, ...G, novios].sort((m, n) => m.y - n.y)) {
    if (p.a) { const n = RD(Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1])); for (const borde of [1, 0]) for (let i = 0; i <= n; i++) { const q = i / n, X = lerp(p.a[0], p.b[0], q), Y = lerp(p.a[1], p.b[1], q) + Math.sin(q * Math.PI) * 5; if (borde) { for (const [m, j] of [[0, -1], [0, 2], [-1, 0], [1, 1]]) pon(X + m, Y + j, K); } else { pon(X, Y, hex(i % 6 === 0 ? '#ff7a8a' : i % 2 ? '#6aa84a' : '#4a8a3a')); pon(X, Y + 1, hex(i % 6 === 3 ? '#e8a0d0' : '#2e5e2c')); } } continue; }
    if (p.novios) { sombra(xs[0] + 7, 152, 6); sombra(xs[1] + 7, 152, 6); const g1 = R.actor(EL.thorsteinVG, xs[0], 152, t, { dir: cu ? -1 : 1, sonrisa: true, salto: br, sostiene: [162, 140 - br] }); void g1; R.actor(EL.sigridVG, xs[1], 152, t, { dir: cu ? 1 : -1, sonrisa: true, salto: br, sostiene: [162, 140 - br] }); continue; }
    sombra(p.x + 7, p.y, 6); R.actor(EL[p.d], RD(p.x), RD(p.y), t, { dir: p.dir, anda: true, sonrisa: p.k % 2 === 0, habla: p.k % 2 === 1 && charla(t + p.k, 6), sostiene: [p.x + 7 + p.dir * 14, p.y - 11] });
  }
  const r = atom(262, 168, t, { pose: Math.floor(t * 2.6) % 2 ? 'brazos' : 'saluda', dir: -1, cara: 'sonrisa', habla: 1 }); void r;
  for (let k = 0; k < 4; k++) { const u = (t * 0.3 + k / 4) % 1; nota(RD([84, 132, 108, 196][k] + Math.sin(u * 8 + k) * 5), RD(116 - u * 30), u); }
  T.iglesiaDelante(R, t, o);
};

// ── 11 · los novios en la popa, 1410 ──
const suelta = c(0.408), alguien = c(0.603);
const p11 = (t) => {
  const o = { encuadre: 'adios', camara: 'cerca', u: 0.5 * suave(t, suelta - 0.2, P12 + 1.6) }, g = T.barco(R, t, o), s = RD(g.suelo);
  R.actor(EL.testigo3VG, 178, s, t, { dir: -1, brazos: t > suelta && t < suelta + 1.4 && Math.floor(t * 4) % 2 === 0, sonrisa: true });
  R.actor(EL.sigridVG, 157, s, t, { dir: -1, brazos: false, sostiene: [152, s - 22 + RD(Math.sin(t * 5) * 2)], triste: t < alguien, sonrisa: t > alguien });
  { const q = Math.sin(t * 5), x = 152, y = s - 20 + RD(q * 2); for (let j = 0; j < 10; j++) for (let i = -3; i <= 3; i++) { const X = x + i + RD(Math.cos(t * 5 - j * 0.25) * j * 0.45), e = Math.abs(i) === 3 || j === 9; pon(X, y + j, e ? K : hex((i + j) % 4 ? '#fffaf0' : '#d8d0c8')); } }   // el pañuelo
  R.actor(EL.thorsteinVG, 130, s, t, { dir: -1, dedo: t > alguien && Math.floor(t * 3.4) % 2 === 0, habla: t > c(0.52) && t < alguien && charla(t), sonrisa: t > alguien });
  T.barcoDelante(R, t, o);
  // la amarra: tirante hasta la orilla; en «cast off» se suelta, cae al agua y se va
  const f = tramo(t, suelta, suelta + 1.5); if (f < 1) for (let k = 0; k <= 90; k++) { const q = k / 90, X = 82 - q * 84 - f * 24 * q, Y = lerp(112 + g.dy, lerp(136, 172, cl(f * 1.6)), q) + Math.sin(q * Math.PI) * (3 + 22 * f); if (Y < 166 && X >= 0) { pon(X, Y - 1, K); pon(X, Y + 2, K); pon(X, Y, hex(k % 4 ? '#e8c088' : '#a87a4a')); pon(X, Y + 1, hex('#8a5e38')); } }
};

// ── 12 · la cámara se queda en la orilla ──
const p12 = (t) => {
  const D = FIN - P12, q = (f) => P12 + D * f, noche = suave(t, q(0.2), q(0.72));
  const o = { encuadre: 'adios', camara: 'general', u: 0.12 + 0.88 * tramo(t, P12 - 0.3, q(0.86)), noche, luces: 1 - 0.84 * tramo(t, q(0.68), q(0.97)) }; T.barco(R, t, o);
  const antes = R.buf.slice(), saluda = (k) => Math.floor(t * 2.6 + k * 0.37) % 2 === 0;
  // se van de uno en uno hacia las casas; la madre y la niña se quedan mirando el mar
  va(EL.vecino3VG, [[q(0.36), 30], [q(0.62), -24]], 154, t, { dir: 1, brazos: t < q(0.33) && saluda(0) });
  va(EL.vecino5VG, [[q(0.46), 58], [q(0.84), -24]], 156, t, { dir: 1, dedo: t < q(0.43) && saluda(1) });
  va(EL.ancianaVG, [[q(0.4), 86], [q(0.92), -24]], 164, t, { dir: 1, dedo: t < q(0.36) && saluda(2), triste: true });
  sombra(122, 156, 7); R.actor(EL.vecino4VG, 115, 156, t, { dir: 1, dedo: t < q(0.52) && saluda(3), sostiene: t > q(0.74) ? [134, 148] : false });
  sombra(143, 158, 6); R.actor(EL.ninaVG, 136, 158, t, { dir: 1, brazos: t < q(0.68) && saluda(4), salto: t < q(0.3) ? RD(Math.abs(Math.sin(t * 6)) * 3) : 0 });
  if (noche > 0) { const B = R.buf, N = hex('#16224e'); for (let i = 0; i < 57600; i++) if (B[i] !== antes[i]) B[i] = mez(B[i], N, noche * 0.52); }
  T.barcoDelante(R, t, o);
};

const año = (t) => t < P4 ? 1406 : t < P5 ? 1407 : t < P7 ? 1408 : t < P8 ? null : t < P9 ? RD(lerp(1409, 1424, tramo(t, b(0.683), P9 - 0.2))) : t < P10 ? 1424 : t < P11 ? 1408 : 1410;
const efectos = [[1.5, 'pajaros'], [ve + 0.1, 'brillo'], [corre, 'pasos'], [P2 + 0.2, 'ola'], [P2 + 1.9, 'chof'], [a(0.464), 'viento'], [P3 + 0.2, 'pasos'], [P3 + 1.6, 'ola'], [P4 + 0.4, 'pajaros'], [coge, 'pop'],
  [P5 + 0.2, 'campana'], [b(0.07), 'publico'], [mira6, 'boing'], [cae7, 'papel'], [abre7, 'papel'], [s1, 'sello'], [s2, 'sello'], [b(0.69), 'rafaga'], [t1, 'sello'], [t2, 'sello'], [pega, 'boing'], [P10 + 0.3, 'palmada'], [P10 + 2.4, 'publico'],
  [suelta, 'ola'], [c(0.5), 'viento'], [P12 + 0.3, 'ola'], [P12 + 3, 'viento']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12]], { cartela: '1406', efectos, año });
''')
