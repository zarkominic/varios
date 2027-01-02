# vg-morsas (borrador con el movimiento hecho). Todos los cortes y las acciones van con a() y b(): la fracción de su frase.
E = {}

E['vg-morsas'] = ('Las morsas y el marfil', '''// VG-MORSAS (frases 6 y 7), sin cartela. Diez planos:
// 1. la barca de seis remos entre témpanos: Atom, a popa, boga al revés que los demás y la barca da una vuelta entera (GAG 3); los
//    remeros se quedan mirándolo;  2. la playa del norte: los hombres asoman uno a uno detrás de las rocas, las morsas se desperezan y
//    una cría cruza por delante; Atom la saluda y ella le contesta;  3. la vuelta, con la barca llena: un colmillo resbala del montón
//    y Atom, metido entre ellos, lo atrapa;  4. el taller de Europa: el mercader trae un colmillo, se lo lanza por encima del
//    banco y el tallista, que para de tallar, lo coge;  5. la reina de ajedrez sale del colmillo, brilla el báculo y Atom, en miniatura, la imita;  6. el estudio: Atom
//    coloca los colmillos del más grande al más pequeño;  7. Bergen, un siglo en un plano (la barra, de 1200 a 1300): tres hombres dejan en el muelle tres
//    colmillos, cada vez más pequeños, y Atom los mira con la lupa;  8. una hembra con su cría pasa junto a la morsa enorme, que
//    bosteza y le baja a Atom la capucha hasta los ojos;  9. la maqueta: la barquita sube cada vez más al norte y vuelve con menos;
//    10. la balanza: baja el colmillo de elefante, el plato cae y al de morsa le salta un colmillo que acaba en brazos de Atom.''', r'''
const AJ_T = {"morsas": [[0.0, 0.0], [0.013, 0.0046], [0.031, 0.0201], [0.131, 0.1169], [0.184, 0.1562], [0.262, 0.2247], [0.285, 0.2566], [0.32, 0.3142], [0.354, 0.3361], [0.409, 0.3836], [0.455, 0.4694], [0.483, 0.5005], [0.514, 0.5224], [0.549, 0.559], [0.609, 0.5973], [0.647, 0.6393], [0.668, 0.6539], [0.676, 0.6658], [0.719, 0.706], [0.746, 0.7471], [0.778, 0.7873], [0.8, 0.8065], [0.824, 0.8193], [0.84, 0.8412], [0.898, 0.8823], [0.946, 0.9261], [0.955, 0.9517], [0.981, 0.969], [1.0, 1.0]], "fijate": [[0.0, 0.0], [0.07, 0.0518], [0.104, 0.0954], [0.154, 0.1308], [0.167, 0.1481], [0.207, 0.1785], [0.264, 0.232], [0.275, 0.2385], [0.318, 0.2797], [0.385, 0.3356], [0.412, 0.3701], [0.44, 0.417], [0.468, 0.4433], [0.495, 0.4919], [0.531, 0.5223], [0.563, 0.5906], [0.576, 0.6111], [0.586, 0.6169], [0.604, 0.6391], [0.637, 0.6613], [0.67, 0.7], [0.698, 0.7255], [0.782, 0.7905], [0.808, 0.8267], [0.839, 0.8464], [0.88, 0.8892], [0.905, 0.904], [0.939, 0.9476], [0.964, 0.9607], [0.983, 0.9788], [1.0, 1.0]]}, AJ = (m, x) => { const t = AJ_T[m], n = t.length - 1; if (x <= t[0][0]) return t[0][1] + x - t[0][0]; for (let i = 0; i < n; i++) if (x <= t[i + 1][0]) return t[i][1] + (t[i + 1][1] - t[i][1]) * (x - t[i][0]) / (t[i + 1][0] - t[i][0]); return t[n][1] + x - t[n][0]; };   // estimado → voz real (ajustar-cortes.py)
const a = (f) => en('morsas', AJ('morsas', f)), b = (f) => en('fijate', AJ('fijate', f));
const P2 = a(0.262), P3 = a(0.455), P4 = a(0.647), P5 = a(0.84), P6 = b(0), P7 = b(0.167), P8 = b(0.372), P9 = b(0.563), P10 = b(0.808);

// ── piezas de esta escena ──
const cl = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v)), su = (u) => { u = cl(u); return u * u * (3 - 2 * u); }, bi = Math.round, li = (t, p, q) => cl((t - p) / Math.max(1e-6, q - p));   // li: el tramo lineal (el del kit ya va suavizado)
const K = hex('#1c1420'), MARFIL = ['#6e5438', '#a08258', '#ccb080', '#ead6a6', '#f8eecc', '#fffdf0'].map((c) => hex(c));
const TINTA = hex('#e8f0e4'), B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], dit = (x, y) => (B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
// un colmillo de morsa: (x, y) la raíz, an hacia dónde va, l el largo, cu cuánto se curva, r el grosor en la raíz
const colmillo = (x, y, an, l, cu, r) => {
  const M = new Map(), N = bi(l * 1.6); let px = x, py = y;
  for (let k = 0; k <= N; k++) {
    const v = k / N, q = an + cu * v, rr = r * (1 - v * 0.72) + 0.35;
    for (let j = Math.floor(-rr - 1); j <= rr + 1; j++) for (let i = Math.floor(-rr - 1); i <= rr + 1; i++) {
      const X = bi(px + i), Y = bi(py + j), dx = X - px, dy = Y - py, d = Math.hypot(dx, dy), id = Y * 1000 + X; if (d > rr + 0.95) continue;
      const lu = d <= rr ? 3.1 - (dx * 0.45 + dy * 0.85) / rr * 1.9 - (v < 0.12 ? 1.5 : 0) : -9; if (!(M.get(id) >= lu)) M.set(id, lu);
    }
    px += Math.cos(q) * l / N; py += Math.sin(q) * l / N;
  }
  for (const [id, lu] of M) { const X = id % 1000, Y = (id - X) / 1000; if (X >= 0 && X < 320 && Y >= 0 && Y < 180) R.pset(X, Y, lu < -5 ? K : MARFIL[cl(Math.floor(lu + dit(X, Y)), 0, 5)]); }
  return [px, py];
};
const sombra = (x, y, w, f = 0.45) => { for (let j = -2; j <= 2; j++) for (let i = -w; i <= w; i++) if ((i / w) ** 2 + (j / 2.4) ** 2 < 1 && dit(bi(x + i), y + j) < f + 0.25) R.pset(bi(x + i), y + j, hex('#2a2228')); };
const chispa = (x, y, n) => { x = bi(x); y = bi(y); for (let i = -n; i <= n; i++) { R.pset(x + i, y, hex('#ffffff')); R.pset(x, y + i, hex('#ffffff')); } };
const atom = (x, s, t, o) => T.j_atomCapucha(R, bi(x), bi(s), t, o);
const habla = (t, v = 7, f = 0) => Math.sin(t * v + f) > 0;

// ── 1 · al norte: Atom rema al revés ──
const gira0 = a(0.08), gira1 = a(0.205);
const p1 = (t) => {
  const q0 = li(t, gira0, gira1), g0 = q0 * 0.55 + su(q0) * 0.45, para = li(t, gira1, gira1 + 0.3), o = { encuadre: 'barca', giro: g0 >= 1 ? 0 : g0, remos: (t < gira1 ? t : gira1) * 0.62 };
  const g = T.morsas(R, t, o), gir = g0 > 0 && g0 < 1, DEF = [EL.remeroVG, EL.vecino5VG, EL.remero2VG, EL.vecino3VG, EL.remeroVG, EL.vecino1VG];
  for (const i of g.orden) {
    if (i < 0) atom(...g.atom, t, { pose: para > 0 ? 'brazos' : 'sostiene', dir: g.atomDir, cara: gir ? 'sorpresa' : para > 0 ? 'sonrisa' : 'normal' });
    else R.actor(DEF[i], ...g.asientos[i], t, { dir: g.dirs[i], sostiene: i === 0 && para > 0 ? undefined : g.manos[i], dedo: i === 0 && para > 0, quieto: true, sorpresa: gir, enfado: para > 0, habla: !gir && para === 0 && habla(t, 4) });
  }
  T.morsasDelante(R, t, o);
  if (t > gira0 - 0.9 && t < gira0 + 0.15) R.icono('?', g.asientos[0][0] + 2, g.asientos[0][1] - 44, hex('#fff6d0'), K, 2);
};

// ── 2 · la playa: asoman uno a uno ──
const p2 = (t) => {
  const o = { encuadre: 'playa' }, g = T.morsas(R, t, o), sube = (k) => bi((1 - su(li(t, P2 + 0.05 + k * 0.28, P2 + 0.45 + k * 0.28))) * 26);
  const cruza = li(t, P2 - 0.2, P3 - 1.3), cx = lerp(92, 135, cruza), cy = lerp(121, 141, cruza), sal = t > a(0.36) && t < a(0.445);
  // la cría que cruza los guijarros hasta su madre, se vuelve hacia las rocas y le contesta a Atom
  const llega = cruza >= 1; T.c_morsa(R, cx, cy, t, { escala: 0.62, dir: llega ? -1 : 1, anda: !llega, levanta: llega ? 1 : 0, bosteza: llega ? su(li(t, P3 - 1, P3 - 0.7)) - su(li(t, P3 - 0.35, P3 - 0.1)) : 0, vaho: llega });
  R.actor(EL.remeroVG, 13, 158 + sube(0), t, { dir: 1, dedo: t > a(0.4), habla: t > a(0.4) && habla(t) });
  R.actor(EL.remero2VG, 40, 159 + sube(1), t, { dir: 1, sonrisa: true });
  atom(73, 152 + sube(2), t, { pose: sal ? 'saluda' : 'quieto', dir: 1, cara: sal ? 'sonrisa' : 'sorpresa' });
  R.actor(EL.vecino5VG, 91, 160 + sube(3), t, { dir: 1, sorpresa: true });
  T.morsasDelante(R, t, o);
};

// ── 3 · la vuelta con la carga ──
const cae0 = a(0.545), cae1 = a(0.6);
const p3 = (t) => {
  const o = { encuadre: 'barca', camara: 'cerca' }, g = T.morsas(R, t, o), me = g.suelo - 129, u = li(t, cae0, cae1), coge = u >= 1, reb = coge ? Math.max(0, 1 - (t - cae1) / 0.4) : 0;
  [EL.remeroVG, EL.remero2VG].forEach((d, i) => R.actor(d, ...g.remeros[i], t, { dir: coge && i ? 1 : 1, sostiene: g.manos[i], quieto: true, sonrisa: true, habla: habla(t, 5, i * 2) }));
  const r = atom(g.atom[0] + 2 - reb * 3, g.atom[1] - 6, t, { pose: coge ? 'sostiene' : t > cae0 - 0.25 ? 'brazos' : 'quieto', dir: 1, cara: coge ? 'sonrisa' : t > cae0 - 0.25 ? 'sorpresa' : 'normal' });
  if (!coge && u > 0) colmillo(lerp(214, 150, u), lerp(94, 112, u * u) - Math.sin(u * 3.14) * 12 + me, Math.PI - 0.2 - u * 1.1, 30, 0.7, 3.4);
  else if (coge) colmillo(r.mano[0] - 1, r.mano[1] + 6, -1.75, 30, 0.7, 3.4);
  // los colmillos entre los que va sentado
  colmillo(116, 125 + me, -0.75, 20, -0.6, 2.8); colmillo(160, 124 + me, Math.PI + 0.1, 26, 0.5, 3); colmillo(120, 128 + me, -0.05, 32, -0.4, 3.2);
  T.morsasDelante(R, t, o);
};

// ── 4 · el taller: llega el colmillo ──
const deja = a(0.785);
const p4 = (t) => {
  const o = { encuadre: 'taller', pieza: true }, g = T.morsas(R, t, o), u = li(t, P4 + 0.1, a(0.755)), puesto = t > deja, mira = t > a(0.735);
  const vuela = li(t, deja, deja + 0.42), tiene = vuela >= 1, ta = R.actor(EL.tallistaVG, ...g.tallista, t, { dir: 1, sostiene: mira ? (tiene ? true : undefined) : [g.manos[0], g.manos[1] + bi(Math.sin(t * 9) * 1.5)], brazos: puesto && !tiene, sorpresa: mira && !tiene, sonrisa: tiene, quieto: !mira });
  if (tiene) colmillo(ta.mano[0] + 1, ta.mano[1] + 7, -1.75, 28, 0.5, 3);
  T.morsasDelante(R, t, o);
    const m = R.actor(EL.comercianteVG, bi(lerp(298, 238, u)), 162, t, { dir: -1, anda: u < 1, sostiene: !puesto, habla: u >= 1 && habla(t), sonrisa: true });
  if (!puesto) colmillo(m.mano[0] - 1, m.mano[1] + 3, -1.4, 28, -0.5, 3); else if (!tiene) colmillo(lerp(236, 172, vuela), lerp(150, 138, vuela) - Math.sin(vuela * 3.14) * 24, -1.4 - vuela * 6.6, 28, 0.5, 3);
};

// ── 5 · la reina sale del colmillo ──
const p5 = (t) => {
  const g = T.morsas(R, t, { encuadre: 'taller', camara: 'cerca', talla: lerp(0.3, 1, li(t, P5, a(0.975))), mano: true }), fin = t > a(0.985);
  const bri = li(t, a(0.897), a(0.945)); if (bri > 0 && bri < 1) chispa(234 + Math.sin(bri * 6) * 10, lerp(82, 112, bri), 1 + bi(Math.sin(bri * 12.6) ** 2 * 3));
  atom(lerp(60, 100, su(li(t, P5 + 0.2, P5 + 1.4))), 172, t, { dir: 1, pose: t < P5 + 1.4 ? 'camina' : fin ? 'piensa' : 'senala', cara: fin ? 'sonrisa' : 'sorpresa' });
};

// ── 6 · el estudio: del más grande al más pequeño ──
const SIN = ['cerebro', 'reloj', 'cesta', 'lupa'];
const p6 = (t) => {
  const pizarra = (R2, t2, [x0, y0]) => { const v = li(t, P6 + 0.2, P7 - 0.6); for (let k = 0; k < 5; k++) { const al = 34 - k * 6, n = cl(v * 5 - k); if (n > 0) for (let i = 0; i <= al * n; i++) { const q = i / al, x = x0 + 12 + k * 16 + Math.sin(q * 2.4) * al * 0.16, w = (4.6 - k * 0.5) * Math.sqrt(1 - q); for (let d = -Math.ceil(w); d <= w; d++) if (i === 0 || Math.abs(d) > w - 1 || (d + i) % 4 === 0) R2.pset(bi(x + d), y0 + 48 - i, TINTA); } } };
  const o = { sin: SIN, pizarra }; T.estudio(R, t, o);
  const n = lerp(0.3, 1, li(t, P6 + 0.15, P7 - 0.55)), s = T.c_colmillos(R, 222, 134, t, { n, pano: false }).sitios, k = cl(n * 9 - 0.5, 0, 8), i = Math.floor(k), x = lerp(s[i][0], s[Math.min(8, i + 1)][0], k - i);
  const fin = n >= 1, quedan = Math.max(0, 8 - Math.floor(n * 9)), pone = (n * 9) % 1 < 0.45;
  const r = atom(x - 4, 161, t, { dir: 1, pose: fin ? 'brazos' : pone ? 'senala' : 'sostiene', cara: fin ? 'sonrisa' : 'normal', habla: E.energia(t) });
  for (let q = Math.min(3, quedan) - 1; q >= 0 && !fin; q--) colmillo(r.mano[0] + q * 4 + 3, r.mano[1] + 5, -1.35 + q * 0.18, 13 - q * 2, 0.5, 2.2);
  T.estudioDelante(R, t, o);
};

// ── 7 · Bergen: tres viajes, tres tamaños ──
const LLEVA = [[EL.vecino3VG, 62, 156, -0.9, 0.9, 40, 4.6], [EL.remero2VG, 120, 236, -0.6, 1.9, 26, 3.4], [EL.vecino5VG, 176, 318, -0.2, 3, 14, 2.4]];
const p7 = (t) => {
  const o = { encuadre: 'puerto' }; T.morsas(R, t, o);
  LLEVA.forEach(([d, x1, x0, t0, t1, l, r], i) => {
    const u = li(t, P7 + t0, P7 + t1), en0 = u >= 1, x = bi(lerp(x0, x1, u));
    const m = R.actor(d, x, 158, t, { dir: en0 ? 1 : -1, anda: u < 1, sostiene: !en0, sonrisa: en0 && i === 0, triste: en0 && i === 2, sorpresa: en0 && i === 1 });
    if (en0) { sombra(x + 26, 159, 6); colmillo(x + 24, 157, -1.75, l, 0.6, r); } else colmillo(m.mano[0] + 4, m.mano[1] + l * 0.3, -1.9, l, -0.5, r);
  });
  const v = li(t, P7 + 1.9, P7 + 3.6), r = atom(lerp(332, 224, v), 163, t, { dir: -1, pose: v < 1 ? 'camina' : 'senala', cara: v < 1 ? 'normal' : 'sorpresa' }); if (v > 0) T.AT.lupa(R, r.mano[0] - 2, r.mano[1] + 6, 1, -1);
  T.morsasDelante(R, t, o);
};

// ── 8 · la hembra con su cría y el bostezo ──
const p8 = (t) => {
  const bo = su(li(t, b(0.462), b(0.49))) - su(li(t, b(0.53), b(0.555))), g = T.morsas(R, t, { encuadre: 'playa', camara: 'cerca', bosteza: bo });
  const u = li(t, P8, b(0.45)), v = li(t, P8, b(0.465)), so = su(li(t, b(0.476), b(0.496)));
  atom(104 - so * 9, 161, t, { dir: so > 0.05 ? 1 : -1, pose: so > 0.3 ? 'brazos' : 'senala', cara: so > 0.1 ? 'sorpresa' : 'sonrisa', caida: so });
  T.c_morsa(R, lerp(-6, 62, u), 172, t, { escala: 1, dir: 1, pal: 1, anda: u < 1 }); T.c_morsa(R, lerp(-40, 32, v), 177, t, { escala: 0.55, dir: 1, anda: v < 1, vaho: true });
};

// ── 9 · la maqueta: cada año más lejos, con menos ──
const VIAJES = [[0, 0.24, 0.36, 3], [0.26, 0.56, 0.66, 2], [0.58, 0.95, 1, 1]];
const p9 = (t) => {
  const o = { camara: 'mesa', sin: SIN }, u = li(t, P9 + 0.1, P10 - 0.35); T.estudio(R, t, o);
  let ba = 0; for (const [i, f, l] of VIAJES) if (u >= i && u <= f) ba = l * Math.sin(li(u, i, f) * Math.PI);
  const m = T.c_groenlandia(R, 164, 170, t, { escala: 1.8, luces: { oeste: 1, este: 1 }, barca: ba });
  let ult = -1; VIAJES.forEach(([, f, , n], k) => {
    const v = li(u, f - 0.035, f + 0.045); if (v <= 0) return; ult = k; const l = 30 - k * 6;
    for (let q = 0; q < n; q++) { const X = 252 + (q % 2) * 3, Y = 141 + k * 15 - q * 5; if (v >= 1 && q === 0) sombra(X + l / 2, Y + 3, l * 0.55 + 2, 0.6); colmillo(lerp(m.oeste[0], X, v), lerp(m.oeste[1], Y, v) - Math.sin(v * 3.14) * 26, -0.22, l, 0.44, 3); }
  });
  atom(60, 168, t, { s: 2, dir: 1, pose: ult === 2 ? 'brazos' : ult === 1 && li(t, P9 + 3.3, P9 + 4.2) < 1 ? 'piensa' : 'senala', cara: ult === 2 ? 'triste' : ult === 1 ? 'sorpresa' : 'normal', habla: E.energia(t) });
};

// ── 10 · la balanza ──
const salta = b(0.925);
const p10 = (t) => {
  const e = t < b(0.905) ? 0.45 * li(t, P10, b(0.905)) : lerp(0.45, 1, li(t, b(0.905), b(0.985))), o = { encuadre: 'puerto', camara: 'cerca', elefante: e }, g = T.morsas(R, t, o), pesa = e > 0.47;
  R.actor(EL.comercianteVG, ...g.comerciante, t, { dir: 1, dedo: !pesa, habla: habla(t), sonrisa: pesa });
  R.actor(EL.clienteVG, g.cliente[0] + 9, g.cliente[1], t, { dir: -1, sorpresa: !pesa, brazos: pesa, sonrisa: pesa });
  T.morsasDelante(R, t, o);
  const v = li(t, salta, salta + 0.55), en0 = li(t, P10, P10 + 1.1), r = atom(lerp(-8, 36, en0), 172, t, { dir: 1, pose: v >= 1 ? 'sostiene' : v > 0 ? 'brazos' : en0 < 1 ? 'camina' : t > P10 + 1.8 ? 'senala' : 'quieto', cara: v >= 1 ? 'triste' : 'sorpresa' });
  if (v > 0 && v < 1) colmillo(lerp(112, 44, v), lerp(112, 160, v * v) - Math.sin(v * 3.14) * 40, -1.7 - v * 6.28, 22, 0.6, 2.6); else if (v >= 1) colmillo(r.mano[0], r.mano[1] + 5, -1.75, 22, 0.6, 2.6);
};

const año = (t) => t < P4 ? 1150 : t < P6 ? 1200 : t < P7 ? null : t < P8 ? bi(lerp(1200, 1300, li(t, P7 + 0.4, b(0.34))) / 10) * 10 : t < P9 ? 1300 : t < P10 ? null : 1300;
const efectos = [[0.4, 'chof'], [gira0 + 0.1, 'burbujas'], [gira1, 'boing'], [P2 + 0.2, 'ola'], [a(0.36), 'pajaros'], [P3 + 0.4, 'chof'], [cae0, 'whoosh'], [cae1, 'golpecito'], [P4 + 0.3, 'pasos'], [deja + 0.42, 'golpecito'], [P5 + 0.3, 'lapiz'], [a(0.9), 'brillo'],
  [P6 + 0.4, 'golpecito'], [P6 + 1.5, 'golpecito'], [P7 - 0.6, 'palmada'], [P7 + 0.9, 'golpecito'], [P7 + 1.9, 'golpecito'], [P7 + 3, 'toc'], [P8 + 0.4, 'pasos'], [b(0.478), 'viento'], [P9 + 0.3, 'ola'], [P9 + 1.6, 'golpecito'], [P9 + 3.3, 'golpecito'], [P10 - 0.4, 'toc'], [P10 + 0.3, 'cuelga'], [b(0.91), 'golpecito'], [salta + 0.55, 'pop']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10]], { efectos, año });
''')
