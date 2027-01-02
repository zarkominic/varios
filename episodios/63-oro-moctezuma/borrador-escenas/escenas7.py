E = {}

COMUN = r'''
const K = T.C.k, ri = Math.round, clamp = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v)), suave = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
const mz = (p, q, u) => { u = clamp(u); const f = (d) => Math.round(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const H = (...v) => v.map((q) => hex(q));
// la curva de un valor por sus puntos [[t, v], …]: kf, con entrada y salida suaves; kl, en línea recta; seMueve: si cambia ahora
const curva = (t, P, f) => { if (t <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (t <= P[i][0]) return P[i - 1][1] + (P[i][1] - P[i - 1][1]) * f((t - P[i - 1][0]) / Math.max(1e-6, P[i][0] - P[i - 1][0])); return P[P.length - 1][1]; };
const kf = (t, P) => curva(t, P, suave), kl = (t, P) => curva(t, P, (u) => u), seMueve = (t, P) => Math.abs(kl(t + 0.04, P) - kl(t - 0.04, P)) > 0.25;
const entre = (t, p, q) => t >= p && t < q;
// la sombra de contacto, pegada a los pies: (x, y), el centro y el suelo
const sombra = (x, y, w = 8, al = 0) => { x = ri(x); y = ri(y); const n = w * (1 - Math.min(0.5, al * 0.02)); for (let j = -1; j <= 1; j++) for (let i = -Math.ceil(n); i <= n; i++) if ((i / n) ** 2 + j * j * 0.45 < 1) R.pset(x + i, y + j, mz(R.pget(x + i, y + j), K, 0.36)); };
const act = (def, x, y, t, o = {}) => { x = ri(x); y = ri(y); if (o.sombra !== false) sombra(x + 7, y, 8, o.salto ?? 0); return R.actor(def, x, y, t, o); };
const atom = (x, y, t, o = {}) => { x = ri(x); y = ri(y); if (o.sombra !== false) sombra(x, y, 7, o.salto ?? 0); return T.AT.atom(R, x, y - (o.salto ?? 0), t, o); };
// un salto corto que empieza en t0
const brinco = (t, t0, alto = 5, d = 0.34) => { const u = (t - t0) / d; return u > 0 && u < 1 ? ri(Math.sin(u * Math.PI) * alto) : 0; };
// granos que saltan de (x, y) en t0 y caen
const salta = (x, y, t, t0, n, C2, k = 0, o = {}) => { const d = o.dura ?? 0.7, u = (t - t0) / d; if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const vx = (hs(i, k, 3) - 0.5) * (o.ancho ?? 40), vy = (o.alto ?? 14) * (0.5 + hs(i, k, 4) * 0.7), X = ri(x + vx * u), Y = ri(y - vy * 4 * u * (1 - u)); R.pset(X, Y, C2[i % C2.length]); if (i % 3 === 0) R.pset(X + 1, Y, C2[i % C2.length]); } };
// una nube de polvo tramada, de radio r y fuerza f
const polvo = (x, y, r, f, c) => { if (f <= 0) return; for (let j = -ri(r * 0.75); j <= r * 0.75; j++) for (let i = -ri(r); i <= r; i++) { const X = ri(x) + i, Y = ri(y) + j, d = Math.hypot(i, j * 1.35) / r; if (d < 1 && by(X, Y) < (1 - d * 0.6) * f) R.pset(X, Y, mz(R.pget(X, Y), c, 0.6)); } };
// el destello de cuatro puntas, con su núcleo blanco: r, el largo de las puntas
const estrella = (x, y, r, c = T.C.oroL) => { x = ri(x); y = ri(y); r = ri(r); if (r < 1) return; for (let q = -r; q <= r; q++) { const w = Math.max(0, ri((1 - Math.abs(q) / r) ** 2 * r * 0.13)); for (let e = -w; e <= w; e++) { const b = Math.abs(q) < r * 0.55 ? 0xffffffff : c; R.pset(x + q, y + e, b); R.pset(x + e, y + q, b); } } };
// un aro que se abre
const aro = (x, y, rx, ry, c, a) => { if (a <= 0) return; const n = Math.ceil((rx + ry) * 3.4); for (let k = 0; k < n; k++) { const w = k / n * 6.2832, X = ri(x + Math.cos(w) * rx), Y = ri(y + Math.sin(w) * ry); R.pset(X, Y, mz(R.pget(X, Y), c, a)); } };
// un símbolo ('?' o '!') que brota encima de una cabeza: x, el centro; y, su borde de abajo
const SIGNOS = { '?': ['..#####..', '.#######.', '###...###', '##.....##', '......###', '....####.', '...###...', '...###...', '.........', '...###...', '...###...'], '!': ['####', '####', '####', '####', '####', '.##.', '.##.', '....', '....', '####', '####'] };
const signo = (s, x, y, t, t0, t1, c) => { if (t < t0 || t > t1) return; const u = clamp((t - t0) / 0.18), al = ri((1 - u) * 5 - Math.sin(u * Math.PI) * 3 + Math.sin(t * 5) * 0.8), G = SIGNOS[s], X = ri(x - G[0].length / 2), Y = ri(y) - G.length + al, f = c ?? H('#fff0b8')[0], ve = (i, j) => G[j]?.[i] === '#'; for (let j = -1; j <= G.length; j++) for (let i = -1; i <= G[0].length; i++) { if (ve(i, j)) R.pset(X + i, Y + j, j > G.length / 2 ? mz(f, H('#e08a3a')[0], 0.25) : f); else if ([[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [-1, -1], [1, -1], [-1, 1]].some(([a2, b2]) => ve(i + a2, j + b2))) R.pset(X + i, Y + j, K); } };
// un casco de obra suelto, de 15 px (en la mano, por el aire o en la cabeza de Atom): x, el centro; y, la fila del ala
const CASCO = ['....kkkkkk.....', '...kJJJJJJk....', '..kJJjJJJJJk...', '..kJJJJJJJJk...', '.kkkkkkkkkkkkk.'];
const casco = (x, y, c, dir = 1) => R.dibujo(CASCO, ri(x) - 7, ri(y) - 4, dir, c === 'blanco' ? { k: K, J: hex('#f6f6f6'), j: 0xffffffff } : { k: K, J: hex('#f6c030'), j: hex('#fff0a0') });
const LODO = H('#3a4a3a', '#54664c', '#6e8060', '#8a9a74');
'''

E['mz-barra'] = ('La barra', r'''// MZ-BARRA (frase 15): de los siglos a 1981, sin cartela. Cinco planos:
//  1. (ciudad, los siglos) Atom rema en su canoa por el lago; con «drained» el agua baja y la canoa con ella: salta a la orilla, la mira
//     hundirse en el lodo (y ahí se queda, enterrada) y echa a andar por los siglos: cada época le cambia el sombrero; con «streets», un claxon
//     le hace brincar y el bombín se va volando;
//  2. (obra) 1981: la excavadora vuelca, vuelve y cava; Félix cruza con la carretilla cargada de tierra; el ingeniero, con el plano, guía la
//     pala; Atom se cuela por la puerta de la valla; con «Alameda Park» al globero se le escapa un globo rojo;
//  3. (el corte) la pala abre la zanja y el ingeniero va soltando la cinta de medir, que baja con ella; una tuza se asoma a su túnel y se
//     esconde; con «in the mud», la barra brilla abajo y Atom, arriba, se asoma;
//  4. (la cuchara) sube chorreando; en «a curved bar» (el golpe de música) destella la barra entre los dientes; Atom, en el tablón, alza los brazos;
//  5. (la hoja) la barra cae sobre la hoja y casi la tapa; una mano le quita el lodo con la brocha.''', COMUN + r'''
// s(x): el segundo x de la voz (medido en la toma real), llevado a su sitio de la frase
const s = (x) => en('barra', (x - 0.5) / 25.822);
const P2 = s(7.10), P3 = s(12.80), P4 = s(18.40), P5 = s(21.95), GOLPE = s(19.92);

// los sombreros de Atom, uno por siglo: el de ala ancha y el bombín (x, el centro de la cabeza; y, la fila del ala)
const ALA = ['.....kkkkkk.....', '....kNNNNNNk....', '....kNnNNNNk....', '....kRRRRRRk....', '.kkkkNNNNNNkkkk.', 'kNNnNNNNNNNNNNNk', '.kkkkkkkkkkkkkk.'];
const BOMBIN = ['....kkkkk....', '...kNnNNNk...', '..kNnNNNNNk..', '..kNNNNNNNk..', '..kRRRRRRRk..', 'kkNNNNNNNNNkk', '.kkkkkkkkkkk.'];
const sombrero = (que, x, y, dir = 1) => { const G = que === 'ala' ? ALA : BOMBIN; R.dibujo(G, ri(x - G[0].length / 2), ri(y) - G.length + 2, dir, que === 'ala' ? { k: K, N: hex('#4a3a5a'), n: hex('#8474a0'), R: hex('#c8303a') } : { k: K, N: hex('#3a3450'), n: hex('#8a84a8'), R: hex('#f0c050') }); };
// la canoa de Atom: 46 px, de tablas; (x, y), el centro y la línea del agua; tapa 0–1: el lodo que se la come
const canoa = (x, y, tapa = 0) => { const M = H('#4a2c1a', '#7a4c2a', '#a06a3c', '#c89458'), lo = hex('#4a4238'); x = ri(x); y = ri(y); for (let i = -23; i <= 23; i++) { const q = Math.abs(i) / 23, a = ri(-5 - q ** 4 * 5), b = ri(3 - q ** 3 * 7); for (let j = a; j <= b; j++) { const filo = j === a || j === b || Math.abs(i) === 23, c = filo ? K : j === a + 1 ? M[3] : j === a + 3 ? M[0] : M[(i + 40) % 9 === 0 ? 1 : j > 0 ? 1 : 2]; if (tapa > 0 && by(x + i, y + j) < (tapa - 0.62) * 1.6) continue; R.pset(x + i, y + j, tapa > 0 ? mz(c, lo, tapa * 0.72) : c); } } };

// ── 1 ── los siglos pasan sobre el lago, y Atom los cruza a pie
const PASO = [[s(0.3), 0], [s(1.1), 0.07], [s(2.9), 0.34], [s(4.0), 0.5], [s(4.7), 0.64], [s(5.3), 0.77], [s(6.1), 0.91], [s(6.75), 1]];
const SALTA = s(1.86), PISA = s(2.26), CLAXON = s(5.78);
const p1 = (t) => {
  const p = kl(t, PASO), g = T.ciudad(R, t, { encuadre: 'siglos', paso: p }), agua = Math.min(167, g.agua + 1);
  const CX = [[0, 44], [s(1.8), 104], [s(2.4), 110]], cx = kf(t, CX), tapa = tramo(t, s(2.5), s(4.2));
  // Atom rema de pie; salta; se vuelve a mirar su canoa; y anda
  const dentro = t < SALTA, vuelo = tramo(t, SALTA, PISA), X = [[s(3.0), 128], [s(5.7), 214], [s(6.0), 214], [s(7.0), 246]];
  if (!dentro) canoa(cx, agua, tapa);
  if (dentro) {
    const y = agua - 3 + ri(Math.sin(t * 3) * 0.6), r = Math.sin(t * 5.2), a = atom(cx, y, t, { dir: 1, sombra: false, pose: 'sostiene', cara: t > s(1.2) ? 'sorpresa' : 'sonrisa' });
    const [mx, my] = a.mano, px = mx - 2 - r * 5, py = agua + 7; for (const [d, c] of [[1, K], [0, hex('#c89458')]]) { R.linea(ri(mx + 3 + r * 3) + d, my - 12, ri(px) + d, py, c); R.linea(ri(mx + 3 + r * 3) - d, my - 12, ri(px) - d, py, c); } R.rect(px - 2, py, px + 2, py + 6, K); R.rect(px - 1, py, px + 1, py + 5, hex('#a06a3c'));
    canoa(cx, agua, 0); for (let k = 0; k < 3; k++) { const u = (t * 1.6 + k / 3) % 1; for (let i = 0; i < 5; i++) R.pset(ri(cx - 24 - u * 16 + i), agua + (k % 2), hex('#d8f4f0')); }
  } else {
    const x = vuelo < 1 ? lerp(cx + 2, 128, vuelo) : kl(t, X), y = vuelo < 1 ? lerp(agua - 3, 139, vuelo) - Math.sin(vuelo * Math.PI) * 20 : 139, mira = entre(t, PISA, s(3.0)), an = vuelo >= 1 && seMueve(t, X), al = brinco(t, CLAXON, 9, 0.4), dir = mira ? -1 : 1;
    const a = atom(x, y, t, { dir, sombra: vuelo >= 1, salto: al, pose: vuelo < 1 ? 'brazos' : mira ? 'senala' : an ? 'camina' : entre(t, CLAXON, s(6.3)) ? 'brazos' : 'quieto', cara: vuelo < 1 || entre(t, CLAXON, s(6.4)) ? 'sorpresa' : mira ? 'triste' : 'sonrisa' }), [hx, hy] = a.centro;
    if (entre(t, s(3.35), s(4.62))) sombrero('ala', hx, hy - 4 - ri((1 - clamp((t - s(3.35)) / 0.16)) * 12), dir);
    if (entre(t, s(4.62), CLAXON)) sombrero('bombin', hx, hy - 4 - ri((1 - clamp((t - s(4.62)) / 0.16)) * 12), dir);
    if (t >= CLAXON) { const u = clamp((t - CLAXON) / (s(6.62) - CLAXON)), v = 1 - u, q = brinco(t, s(6.62), 3, 0.2); sombrero('bombin', v * v * 214 + 2 * u * v * 196 + u * u * 166, v * v * 124 + 2 * u * v * 10 + u * u * 81 - q, u < 1 && Math.floor(u * 7) % 2 ? -1 : 1); }
    if (t > SALTA && t < SALTA + 0.5) for (const [q, C2] of [[0, H('#e8fbf8', '#9cd8d8')]]) salta(cx, agua - 2, t, SALTA, 16, C2, q, { alto: 10, ancho: 46, dura: 0.5 });
  }
};

// ── 2 ── la obra: vuelca, vuelve y cava
const PLANO = H('#f6f0e0', '#9ac0d8', '#4a88b0', '#c8c0ac');
const carretilla = (x, y, t, anda) => { // la rueda en (x, y) y las varas hacia la derecha
  const A = H('#2a5a7a', '#3a7aa0', '#5a9ec0', '#9ad0e4'), TI = H('#4a3626', '#6e523a', '#94724e', '#b8946a'), v = anda ? Math.floor(t * 9) % 2 : 0; x = ri(x); y = ri(y) - 0;
  for (let i = -5; i <= 24; i++) R.pset(x + i, y + 1, mz(R.pget(x + i, y + 1), K, 0.4));
  for (let q = 0; q < 2; q++) R.linea(x + 2, y - 5 - q, x + 27, y - 10 - q, q ? hex('#c89458') : K); R.linea(x + 17, y - 7, x + 19, y - 1, K); R.linea(x + 18, y - 7, x + 20, y - 1, hex('#6a7480'));
  for (let i = 0; i < 17; i++) { const m = ri(6 * Math.sqrt(Math.max(0, 1 - ((i - 8) / 9) ** 2)) + hs(i, 3) * 2); for (let j = 0; j <= m; j++) R.pset(x + 3 + i, y - 15 - v - j, j === m ? K : TI[clamp(ri(1 + j / 3 + (hs(i, j) - 0.5) * 2 - i * 0.05), 0, 3)]); }
  for (let j = 0; j <= 8; j++) { const a = x + 2 + ri(j * 0.5), b = x + 21 - ri(j * 0.6); R.rect(a, y - 15 - v + j, b, y - 15 - v + j, K); if (j < 8) R.rect(a + 1, y - 15 - v + j, b - 1, y - 15 - v + j, j === 0 ? A[3] : j < 4 ? A[2] : j < 6 ? A[1] : A[0]); }
  R.disco(x + 1, y - 4, 4.4, K); R.disco(x + 1, y - 4, 2.4, hex('#8a94a0')); const a = -t * 6; if (anda) R.pset(ri(x + 1 + Math.cos(a) * 2), ri(y - 4 + Math.sin(a) * 2), K); };
const p2 = (t) => {
  // la máquina, dos segundos antes en su ciclo: vuelca nada más empezar, vuelve y clava la cuchara con «Alameda Park»
  const o = { encuadre: 'obra' }; T.alameda(R, t - P2 + 5.05, o);
  // Atom asoma detrás de la hoja de la valla, entra y se para en seco
  const XA = [[s(7.5), 92], [s(8.7), 118], [s(10.2), 118], [s(10.9), 104]], xa = kl(t, XA), ya = kl(t, [[s(7.5), 136], [s(8.7), 143], [s(10.2), 143], [s(10.9), 149]]), an = seMueve(t, XA), globo = t > s(11.3);
  atom(xa, ya, t, { dir: entre(t, s(10.2), s(10.9)) ? -1 : 1, pose: globo ? 'saluda' : an ? 'camina' : entre(t, s(9.0), s(9.9)) ? 'brazos' : 'quieto', cara: globo || entre(t, s(8.9), s(9.9)) ? 'sorpresa' : 'sonrisa', salto: brinco(t, s(9.0), 5) + brinco(t, s(11.4), 7) });
  // el ingeniero, con el plano abierto: marca con el brazo el vaivén de la pala
  const i1 = act(EL.ingeniero1MZ, 52, 160, t, { dir: 1, dedo: Math.sin(t * 4.2) > -0.2, habla: Math.sin(t * 8) > 0 });
  { const x = 60, y = 143 + ri(Math.sin(t * 2.1) * 0.7); R.rect(x, y, x + 19, y + 11, K); R.rect(x + 1, y + 1, x + 18, y + 10, PLANO[0]); for (let i = 0; i < 15; i++) { R.pset(x + 3 + i, y + 8 - ri(i * 0.36), PLANO[2]); R.pset(x + 3 + i, y + 7 - ri(i * 0.36), PLANO[1]); } R.rect(x + 9, y + 3, x + 12, y + 5, hex('#e8782a')); R.rect(x + 1, y + 10, x + 18, y + 10, PLANO[3]); }
  // Félix empuja la carretilla llena, del hoyo hacia la puerta
  const XF = [[P2 - 0.2, 236], [s(12.8), 130]], xf = kl(t, XF); act(EL.felixMZ, xf, 169, t, { dir: -1, anda: true, sostiene: [ri(xf) - 6, 158], enfado: false }); carretilla(xf - 29, 170, t, true); R.base(ri(xf) - 33, 152, ri(xf) - 4, 170, 'la carretilla');
  T.alamedaDelante(R, t - P2 + 5.05, o);
  // el globo rojo que se le escapa al vendedor: sube por delante del palacio y se va
  if (globo) { const u = t - s(11.3), x = 104 + u * 62 + Math.sin(u * 5) * 3, y = 90 - u * 36, G = H('#a82420', '#e8483a', '#ff8a70'); for (let q = 0; q < 14; q++) R.pset(ri(x + Math.sin(q * 0.6 + t * 6) * 1.6), ri(y + 7 + q), hex('#f4f0e4')); R.disco(x, y, 6.4, K); R.disco(x, y, 5.4, G[1]); R.disco(x + 1.4, y + 2.4, 2.4, G[0]); R.disco(x, y, 3.6, G[1]); R.rect(x - 3, y - 3, x - 2, y - 2, G[2]); R.pset(ri(x - 3), ri(y - 4), 0xffffffff); R.rect(x - 1, y + 6, x + 1, y + 7, G[0]); }
};

// ── 3 ── hacia abajo: la zanja, la cinta de medir y la tuza
const TUZA = ['......kkkkkk....', '....kkBBBBBBkk..', '..kkBBbBBBBBBBk.', '.kBBBBBBBBBBBBBk', '.kBkWBBBbBBBBBBk', 'kNNkBBBBBbBBBBbk', 'kNBBBBBBBBBBBbbk', '.kWWBBBBBBBBbbk.', '.kWWkBBBBBBbbk..', '..kkPPkBBkPPk...', '....kk.kk.kk....'];
const p3 = (t) => {
  const baja = kf(t, [[s(13.0), 0], [s(14.1), 0.3], [s(14.5), 0.32], [s(15.5), 0.66], [s(15.8), 0.68], [s(16.9), 1]]), brilla = tramo(t, s(17.3), s(17.75)), o = { encuadre: 'corte', baja, brilla };
  T.alameda(R, t, o);
  // la tuza: su túnel queda abierto cuando pasa la pala; se asoma, mira a los dos lados y se vuelve a meter
  const ab = tramo(t, s(15.0), s(15.2)); if (ab > 0) { for (let j = -9; j <= 9; j++) for (let i = -13; i <= 20; i++) { const d = i > 8 ? Math.hypot((i - 8) / 12, j / 9) : Math.abs(j) / 9; if (d < ab) R.pset(224 + i, 90 + j, d > 0.8 ? hex('#2a1c14') : by(i & 3, j & 3) < 0.3 ? hex('#22160f') : hex('#18100c')); }
    const sale = kf(t, [[s(15.2), 0], [s(15.55), 1], [s(16.75), 1], [s(16.95), 0]]), x = lerp(244, 212, sale); R.recorte([208, 78, 243, 100]); if (sale > 0) R.dibujo(TUZA, ri(x), 86 + (Math.floor(t * 6) % 2 && sale < 1 ? 1 : 0), entre(t, s(16.0), s(16.35)) ? -1 : 1, { k: K, B: hex('#b8804a'), b: hex('#8a5a30'), W: 0xffffffff, N: hex('#f08a8a'), P: hex('#f0b0a0') }); R.recorte(null); }
  // la cinta de medir: sale rígida de la mano del ingeniero, dobla y baja con la pala, con su pesita
  const w = act(EL.ingeniero1MZ, 121, 47, t, { dir: 1, sostiene: [146, 32], habla: t < s(16.2) && Math.sin(t * 9) > 0.2, sorpresa: t > s(17.4), sonrisa: entre(t, s(16.2), s(17.4)) }), [mx, my] = w.mano;
  { const A = H('#ffe25a', '#f0b820'), yb = 48 + baja * 100, XT = 165; if (baja > 0.02) { for (let x = mx; x <= XT; x++) { const y = my - 2 - ri(Math.sin((x - mx) / (XT - mx) * 1.8) * 3); R.pset(x, y - 1, K); R.pset(x, y, A[0]); R.pset(x, y + 1, A[1]); R.pset(x, y + 2, K); } const bam = Math.sin(t * 3) * 0.8; for (let y = my - 3; y <= yb; y++) { const x = ri(XT + bam * (y - my) / 60); R.pset(x - 1, y, K); R.pset(x, y, Math.floor(y / 4) % 2 ? K : A[0]); R.pset(x + 1, y, Math.floor(y / 4) % 2 ? A[1] : A[0]); R.pset(x + 2, y, K); } const x = ri(XT + bam * (yb - my) / 60); R.rect(x - 2, yb, x + 3, yb + 5, K); R.rect(x - 1, yb + 1, x + 2, yb + 4, hex('#c8d0dc')); R.pset(x - 1, ri(yb) + 1, 0xffffffff); } R.rect(mx - 3, my - 4, mx + 3, my + 3, K); R.rect(mx - 2, my - 3, mx + 2, my + 2, hex('#e8483a')); R.pset(mx, my, 0xffffffff); }
  // Félix, junto a Atom: los dos se asoman
  act(EL.felixMZ, 78, 47, t, { dir: 1, sonrisa: t > s(17.4), dedo: entre(t, s(15.2), s(16.4)), habla: entre(t, s(15.2), s(16.4)) && Math.sin(t * 8) > 0 });
  atom(108, 47, t, { dir: 1, pose: t > s(17.4) ? 'senala' : entre(t, s(14.2), s(15.0)) ? 'saluda' : 'quieto', cara: t > s(17.4) ? 'sorpresa' : 'normal', salto: brinco(t, s(17.45), 6) });
  // la barra late en el lodo del canal
  if (t > s(17.35)) { const u = t - s(17.35); aro(176, 156, 8 + u * 34, 4 + u * 17, T.C.oroL, 0.7 - u * 0.7); estrella(176, 154, Math.sin(clamp(u / 0.5) * Math.PI) * 13); }
};

// ── 4 ── la cuchara sube y, entre los dientes, la barra
const p4 = (t) => {
  const sube = kf(t, [[s(18.45), 0.06], [s(19.84), 1]]), brilla = tramo(t, GOLPE - 0.03, GOLPE + 0.22), o = { encuadre: 'pala', sube, brilla }, g = T.alameda(R, t, o);
  T.alamedaDelante(R, t, o); const u = t - GOLPE, [bx, b0] = g.barra;
  // Atom, de pie en el tablón, a la derecha
  const oro = u > 0; atom(281, 120, t, { dir: -1, pose: oro ? 'brazos' : 'piensa', cara: oro ? 'sorpresa' : 'normal', salto: brinco(t, GOLPE + 0.05, 9) + brinco(t, GOLPE + 0.62, 7) + brinco(t, GOLPE + 1.2, 6) });
  if (oro) { // el golpe: los aros y el destello grande, y luego uno pequeño que la recorre
    for (let k = 0; k < 2; k++) { const v = u - k * 0.12; if (v > 0 && v < 0.7) aro(bx, b0, 14 + v * 120, 12 + v * 84, T.C.oroL, 0.85 - v * 1.2); }
    if (u < 0.55) estrella(bx - 9, b0 - 21, Math.sin(clamp(u / 0.55) ** 0.55 * Math.PI) * 30); const q = clamp((u - 0.75) / 0.9); if (q > 0 && q < 1) estrella(bx - 7 + q * 16, b0 - 18 + q * 36, 3 + Math.sin(q * Math.PI) * 6);
    salta(bx, b0 + 20, t, GOLPE, 18, LODO, 5, { alto: 12, ancho: 60, dura: 0.8 });
  }
};

// ── 5 ── la barra sobre la hoja
const SUELTA5 = s(22.36), CAE = s(22.64);
const p5 = (t) => {
  const v = clamp((t - SUELTA5) / (CAE - SUELTA5)), rb = entre(t, CAE, CAE + 0.2) ? Math.sin((t - CAE) / 0.2 * Math.PI) * 4 : 0, yb = lerp(-34, 98, v * v) - rb, br = tramo(t, s(23.1), s(26.15));
  const g = T.inserto(R, t, { encuadre: 'hoja', lodo: 1, brocha: br, by: yb });
  // el golpe en la mesa: tiembla un instante, y saltan el lodo y el polvo
  const q = t - CAE; if (q > 0 && q < 0.7) { for (const d of [-1, 1]) for (let k = 0; k < 3; k++) polvo(160 + d * (70 + q * 46 + k * 7), 112 - k * 3, 7 + q * 9, 0.6 - q * 0.85, hex('#e8d8b8')); salta(160, 104, t, CAE, 26, LODO, 9, { alto: 15, ancho: 190, dura: 0.62 }); }
  if (g.mano) T.brazo(R, ...g.hombro, ...g.mano, '#4a7ab8', -1, { codo: g.codo });
  if (q > 0 && q < 0.26) { const d = Math.floor(q * 30) % 2 ? 1 : -1, B = R.buf, c = B.slice(); for (let y = 0; y < 180; y++) { const f = Math.max(0, Math.min(179, y + d)); B.set(c.subarray(f * 320, f * 320 + 320), y * 320); } }
  if (t > s(26.0)) estrella(118, 88, Math.sin(clamp((t - s(26.0)) / 0.5) * Math.PI) * 9);
};
const efectos = [[0.35, 'burbujas'], [s(1.86), 'chof'], [s(4.62), 'pop'], [CLAXON, 'claxon'], [P2 + 0.25, 'motor'], [s(7.9), 'avalancha'], [s(9.4), 'carro'], [s(11.35), 'golpecito'], [s(13.1), 'maquina'], [s(15.2), 'tic'], [s(17.35), 'brillo'], [s(18.5), 'motor'], [s(19.1), 'burbujas'], [GOLPE + 0.5, 'chof'], [CAE, 'sello'], [s(23.4), 'lapiz'], [s(24.9), 'lapiz'], [s(26.0), 'brillo']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5]], { efectos, año: (t) => (t < P2 ? null : 1981) });
''')

E['mz-rayos'] = ('Los rayos equis', r'''// MZ-RAYOS (frase 16): 1981, luego 2020, y el mapa de la huida, sin cartela. Seis planos:
//  1. (el fondo de la fosa) Félix baja la escalera, cruza el lodo y jala de la barra atascada hasta que sale con un «plop» que salpica a Atom;
//     la limpia con la manga y la levanta: la fosa se llena de luz de oro;
//  2. (arriba, en el borde) dos ingenieros jalan de la barra, uno de cada lado, y Atom mueve la cabeza como en el tenis; con «he wouldn't let
//     go», Félix da un tirón, los dos salen hacia atrás sin casco, y él la abraza y dice que no con la cabeza;
//  3. (la caseta) le pasa la barra a la arqueóloga, que la deja en el paño azul; se quita el casco; ella le da la mano; el jefe sacude el
//     perchero, atrapa el casco blanco nuevo y se lo lanza: con «job» le cae puesto, y Atom se queda con el amarillo;
//  4. (el laboratorio, 2020) la científica aprieta la tecla y baja el rayo; el oro, la plata y el cobre contestan uno tras otro;
//  5. (la comparación) suben los tres brillos de la barra y los tres de la joya, a la misma altura; Atom va de una a otra con la lupa;
//  6. (el mapa de la huida) tres soldados cruzan el lago pintado, con el botín en alto; en el canal de en medio al último se le cae la barra,
//     se hunde, se hace de noche y se enciende el punto de oro.''', COMUN + r'''
// s(x): el segundo x de la voz (medido en la toma real), llevado a su sitio de la frase
const s = (x) => en('rayos', (x - 0.2) / 31.944);
const P2 = s(5.94), P3 = s(9.82), P4 = s(15.96), P5 = s(22.24), P6 = s(26.50);
const barra = (x, y, w, t, o = {}) => T.barraOro(R, x, y, w, t, o);
// los mismos, sin casco; y una mano por delante de lo que agarra (la de los chibis: 3 px con su contorno)
const SIN = (d) => ({ ...d, tocado: undefined }), FELIX_SIN = SIN(EL.felixMZ), ING1_SIN = SIN(EL.ingeniero1MZ), ING2_SIN = SIN(EL.ingeniero2MZ);
const puno = (x, y, c = '#c88a5a') => { x = ri(x); y = ri(y); R.disco(x, y, 2.3, K); R.disco(x, y, 1.4, hex(c)); };

// ── 1 ── Félix baja, saca la barra del lodo, la limpia y la levanta
const PLOP = s(3.86), ALZA = s(5.2);
const p1 = (t) => {
  const YE = [[0, 88], [s(1.36), 150]], X = [[s(1.5), 64], [s(3.0), 192]], escalera = t < s(1.42), fx = kl(t, X), tira = entre(t, s(3.08), PLOP), jala = tira ? Math.max(0, Math.sin((t - s(3.08)) * 15)) : 0;
  const saca = tramo(t, PLOP, PLOP + 0.2), limpia = tramo(t, s(4.15), s(5.05)), alza = suave(tramo(t, s(5.08), ALZA)), bota = brinco(t, ALZA + 0.05, 5);
  const xf = ri(fx - jala * 3), bx = t < PLOP ? 215 - jala * 3 : lerp(212, xf + 7, alza), yb = t < PLOP ? 160 - jala * 3 : lerp(153, 133 - bota, alza), ang = t < PLOP ? -0.6 : lerp(-0.6, 0, saca), luz = t < PLOP ? 0.12 : 0.22 + limpia * 0.78;
  const o = { encuadre: 'fosa', camara: 'general', luz, luzEn: [ri(bx), ri(yb)] }; T.alameda(R, t, o);
  if (escalera) { const fy = kl(t, YE), k = Math.floor(t * 5) % 2; act(EL.felixMZ, 58, fy, t, { dir: 1, sombra: false, anda: true, sostiene: [71, ri(fy) - 16 - k * 5] }); }
  if (t < PLOP) { barra(bx, yb, 32, t, { ang, lodo: 0.4, brillo: 0.6 }); for (let j = 0; j < 11; j++) for (let i = -20; i <= 20; i++) { const d = Math.hypot(i / 20, (j - 5) / 6) + (hs(i >> 1, j >> 1) - 0.5) * 0.12; if (d < 1 && j > 3) R.pset(214 + i, 161 + j, d > 0.86 || j === 4 ? LODO[0] : LODO[ri(clamp(hs(i, j) * 1.3 + (j < 7 ? 0.7 : 0), 0, 3))]); } }
  if (!escalera) {
    if (alza > 0.4) { act(EL.felixMZ, xf, 166, t, { dir: 1, brazos: true, sonrisa: true, salto: bota }); barra(xf + 7, yb, 34, t, { brillo: 1 }); }
    else if (t < PLOP) act(EL.felixMZ, xf, 166, t, { dir: 1, anda: seMueve(t, X), sostiene: t > s(2.9) ? [ri(bx) - 9, ri(yb) + 3] : null, enfado: tira });
    else { act(EL.felixMZ, xf, 166, t, { dir: 1, sostiene: [xf + 20, 155], sonrisa: limpia > 0, sorpresa: limpia <= 0 }); barra(bx, yb, 34, t, { ang, lodo: 0.6 * (1 - limpia), brillo: limpia }); puno(bx - 5 + (limpia > 0 && limpia < 1 ? Math.sin(t * 16) * 8 : 0), yb + 1); }
    if (limpia > 0 && limpia < 1) for (let k = 0; k < 7; k++) { const u = (t * 2.4 + k / 7) % 1, X2 = ri(bx - 14 + k * 4.8), Y2 = ri(yb + 4 + u * 11); R.rect(X2, Y2, X2 + 1, Y2 + 1, LODO[k % 3]); }
  }
  salta(214, 162, t, PLOP, 30, LODO, 3, { alto: 26, ancho: 80, dura: 0.7 });
  // Atom, al otro lado: señala dónde, le salpica el lodo y lo celebra
  const xa = 252, a = atom(xa, 168, t, { dir: -1, pose: t > ALZA ? 'brazos' : t < s(3.0) ? 'senala' : 'quieto', cara: entre(t, PLOP, s(4.5)) ? 'sorpresa' : 'sonrisa', salto: brinco(t, PLOP, 8) + brinco(t, ALZA + 0.1, 7) + brinco(t, ALZA + 0.46, 6) });
  if (t > PLOP + 0.16) for (const [i, j] of [[-5, -2], [-3, 3], [3, -3], [2, 4], [4, 1]]) { R.rect(a.centro[0] + i, a.centro[1] + j, a.centro[0] + i + 1, a.centro[1] + j + 1, LODO[1]); R.pset(a.centro[0] + i, a.centro[1] + j, LODO[3]); }
  if (t > ALZA) { const u = t - ALZA; aro(xf + 7, yb, 20 + u * 110, 12 + u * 66, T.C.oroL, 0.85 - u * 1.4); estrella(xf + 16, yb - 2, Math.sin(clamp(u / 0.55) * Math.PI) * 13); }
  T.alamedaDelante(R, t, o);
};

// ── 2 ── el jaloneo
const TIRON = s(8.62);
const p2 = (t) => {
  const o = { encuadre: 'fosa', camara: 'cerca' }; T.alameda(R, t, o);
  const llega = tramo(t, P2 - 0.2, s(6.5)), lucha = entre(t, s(6.5), TIRON), w = (t - s(6.5)), d = lucha ? Math.sin(w * 6.2) * (5 + w * 2.2) : 0, sale = suave(tramo(t, TIRON, TIRON + 0.32)), libre = t >= TIRON, al = brinco(t, TIRON, 8, 0.32);
  const fx = 152 + d, x1 = lerp(lerp(88, 116, llega) + d, 88, sale), x2 = lerp(lerp(226, 188, llega) + d, 219, sale), pies = lucha && Math.abs(Math.cos(w * 6.2)) > 0.35;
  // los dos ingenieros: llegan, agarran, jalan y salen hacia atrás
  act(libre ? ING1_SIN : EL.ingeniero1MZ, x1, 161, t, { dir: 1, anda: llega < 1 || pies, sostiene: !libre && llega > 0.7 ? [ri(x1) + 22, 150] : null, brazos: libre && sale < 1, salto: al, enfado: lucha, sorpresa: libre, habla: lucha && Math.sin(t * 9) > 0.3 });
  act(libre ? ING2_SIN : EL.ingeniero2MZ, x2, 161, t, { dir: -1, anda: llega < 1 || pies, sostiene: !libre && llega > 0.7 ? [ri(x2) - 7, 150] : null, brazos: libre && sale < 1, salto: al, enfado: lucha, sorpresa: libre, habla: lucha && Math.sin(t * 9) < -0.3 });
  // Félix: aguanta, da el tirón y la abraza; que no
  const no = t > TIRON + 0.3, dir = no ? (Math.floor((t - TIRON - 0.3) / 0.2) % 2 ? 1 : -1) : 1, F = ri(fx);
  act(EL.felixMZ, F, 163, t, { dir, anda: pies, enfado: true, salto: libre ? brinco(t, TIRON, 4) : 0 });
  if (!libre) { const a = llega < 1 ? F - 10 : ri(x1) + 20, b = llega < 1 ? F + 25 : ri(x2) - 5; barra((a + b) / 2, 151, b - a, t, { alto: 7, ang: Math.sin(w * 6.2) * 0.05 * (lucha ? 1 : 0), brillo: 0.8 }); puno(F + 2, 151); puno(F + 12, 151); if (llega >= 1) { puno(x1 + 21, 151, '#d8a070'); puno(x2 - 6, 151, '#e0ac7c'); } }
  else { barra(F + 7, 154, 36, t, { alto: 7, ang: -0.22, brillo: 1 }); puno(F + 2, 156); puno(F + 12, 153); }
  // el sudor del esfuerzo, el polvo de los pies y los dos cascos blancos por el aire
  if (lucha) for (const [q, X] of [[0, x1 + 7], [1, F + 7], [2, x2 + 7]]) { const u = (t * 1.7 + q * 0.33) % 1; if (u < 0.6) for (const e of [-1, 1]) { const a = ri(X + e * (7 + u * 9)), b = ri(134 - Math.sin(u * 4) * 5 + u * 8); R.rect(a, b, a, b + 1, hex('#8ad0f0')); R.pset(a, b, 0xffffffff); } }
  if (lucha && pies) for (const X of [x1 + 2, x2 + 12]) polvo(X, 161, 5, 0.5, hex('#d8c09a'));
  if (libre) { const u = clamp((t - TIRON) / 0.62), v = (t - TIRON); casco(lerp(100, 112, u), 136 - Math.sin(u * Math.PI) * 34 + u * 33, 'blanco', Math.floor(u * 8) % 2 && u < 1 ? -1 : 1); casco(lerp(222, 208, u), 136 - Math.sin(u * Math.PI) * 28 + u * 34, 'blanco', Math.floor(u * 8) % 2 && u < 1 ? -1 : 1); if (v < 0.5) for (const [X, q] of [[96, 1], [226, -1]]) polvo(X + q * 6, 160, 8, 0.7 - v * 1.4, hex('#d8c09a')); if (v < 0.4) estrella(F + 14, 150, Math.sin(v / 0.4 * Math.PI) * 9); }
  // Atom, de público: la cabeza a un lado y a otro, como en el tenis
  atom(62, 170, t, { dir: libre ? 1 : d > 0 ? 1 : -1, pose: libre ? 'brazos' : 'quieto', cara: libre ? 'sonrisa' : 'sorpresa', salto: brinco(t, TIRON + 0.1, 7) + brinco(t, TIRON + 0.5, 6) });
  T.alamedaDelante(R, t, o);
};

// ── 3 ── la entrega y el casco nuevo
const COGE = s(13.22), LANZA = s(13.52), CASCO_ = s(14.42);
const p3 = (t) => {
  const o = { encuadre: 'caseta', casco: t < s(12.98) }; T.alameda(R, t, o);
  // los jefes, detrás de la mesa: ella recibe la barra y rodea la mesa; él va por el casco
  const XA = [[s(11.95), 146], [s(12.6), 121]], xa = kl(t, XA), daMano = entre(t, s(12.72), s(13.9)), my = 141 + ri(Math.sin((t - s(12.86)) * 13) * (t > s(12.86) && t < s(13.75) ? 2 : 0));
  const XJ = [[s(12.15), 184], [s(12.9), 238]], xj = kl(t, XJ), pasa = tramo(t, s(10.85), s(11.3)), posa = tramo(t, s(11.45), s(11.8));
  act(EL.arqueologaMZ, xa, 152, t, { dir: seMueve(t, XA) || t < s(12.6) || true ? -1 : 1, anda: seMueve(t, XA), sostiene: daMano ? [116, my] : entre(t, s(10.7), s(11.8)) ? [ri(xa) - 6, 144] : null, sorpresa: entre(t, s(10.9), s(11.6)), sonrisa: t >= s(11.6), habla: daMano && Math.sin(t * 9) > 0, salto: brinco(t, CASCO_ + 0.1, 4) });
  // el perchero se sacude, cae el casco, lo atrapa y lo lanza
  const cae = clamp((t - s(12.98)) / (COGE - s(12.98))), enMano = entre(t, COGE, LANZA), echa = entre(t, LANZA - 0.1, LANZA + 0.3);
  const j = act(EL.arqueologoMZ, xj, 152, t, { dir: t > COGE || t < s(12.1) ? -1 : 1, anda: seMueve(t, XJ), sostiene: enMano ? [ri(xj) - 4, 134] : echa ? [ri(xj) - 5, 128] : entre(t, s(12.9), COGE) ? [ri(xj) + 22, 136] : null, sorpresa: entre(t, s(10.9), s(11.9)), sonrisa: t > s(11.9), brazos: t > s(15.0) && Math.sin(t * 13) > 0 });
  if (t >= s(12.98) && t < COGE) casco(262 - cae * 10, 88 + cae * cae * 44, 'blanco');
  T.alamedaDelante(R, t, o);
  if (enMano) casco(j.mano[0] - 1, j.mano[1] - 1, 'blanco');
  // Félix llega con la barra, se la pasa, se quita el casco, saluda y estrena el blanco
  const XF = [[P3 - 0.15, 18], [s(10.62), 95]], xf = ri(kl(t, XF)), quita = t > s(12.05), nuevo = t >= CASCO_, def = nuevo ? EL.felixNuevoMZ : quita ? FELIX_SIN : EL.felixMZ, conCasco = entre(t, s(12.05), s(12.55));
  // Atom entra detrás, y se queda con el casco viejo
  const XT = [[s(9.9), 6], [s(11.0), 70]], pone = s(14.85), at = atom(kl(t, XT), 168, t, { dir: 1, pose: seMueve(t, XT) ? 'camina' : entre(t, s(12.5), pone) ? 'sostiene' : t > pone ? 'brazos' : 'quieto', cara: entre(t, pone, pone + 0.35) ? 'sorpresa' : 'sonrisa', salto: brinco(t, pone, 5) + brinco(t, pone + 0.5, 6) });
  if (entre(t, s(12.8), pone)) casco(at.mano[0] + 1, at.mano[1] - 1, 'amarillo'); else if (entre(t, s(12.55), s(12.8))) { const u = (t - s(12.55)) / (s(12.8) - s(12.55)); casco(lerp(xf + 18, at.mano[0] + 1, u), lerp(140, at.mano[1] - 1, u) - Math.sin(u * Math.PI) * 9, 'amarillo'); } else if (t >= pone) casco(at.centro[0], at.centro[1] - 4 - ri((1 - clamp((t - pone) / 0.12)) * 6), 'amarillo');
  const w = act(def, xf, 160, t, { dir: 1, anda: seMueve(t, XF), sostiene: daMano ? [118, my] : conCasco ? [xf + 20, 147] : t < s(11.4) ? [xf + 21, 148] : null, sonrisa: t > s(11.4), sorpresa: entre(t, CASCO_, CASCO_ + 0.4), brazos: t > CASCO_ + 0.4, salto: brinco(t, CASCO_ + 0.42, 6) + brinco(t, CASCO_ + 0.95, 5) });
  if (conCasco) casco(w.mano[0] + 1, w.mano[1] - 1, 'amarillo');
  // la barra: en las manos de Félix, a las de ella, y al paño
  const bx = lerp(lerp(xf + 25, 140, pasa), 171, posa), yb = lerp(lerp(146, 141, pasa), 145, posa) - Math.sin(posa * Math.PI) * 5; barra(bx, yb, 34, t, { brillo: 1, alto: 7 }); if (pasa < 1) puno(xf + 21, 147); if (pasa > 0 && posa < 1) puno(lerp(142, 160, posa), yb, '#c88a5a');
  // el casco blanco por el aire, por delante de todos
  if (entre(t, LANZA, CASCO_)) { const u = (t - LANZA) / (CASCO_ - LANZA), x = lerp(236, xf + 7, u), y = lerp(132, 139, u) - Math.sin(u * Math.PI) * 30; for (let k = 0; k < 3; k++) for (let i = 0; i < 9 - k * 2; i++) if ((i + k) % 3) { const X = ri(x + 10 + i + k * 3), Y = ri(y - 3 + k * 2 - Math.sin(u * Math.PI) * 0); R.pset(X, Y, mz(R.pget(X, Y), 0xffffffff, 0.6)); } casco(x, y, 'blanco', Math.floor(u * 9) % 2 ? -1 : 1); }
  if (t > CASCO_) { const u = t - CASCO_; aro(xf + 7, 136, 10 + u * 46, 7 + u * 30, 0xffffffff, 0.8 - u * 1.6); if (u > 0.3) estrella(xf + 3, 135 - brinco(t, CASCO_ + 0.42, 6) - brinco(t, CASCO_ + 0.95, 5), Math.sin(clamp((u - 0.3) / 0.5) * Math.PI) * 6, 0xffffffff); }
};

// ── 4 ── los rayos equis: cada metal contesta con su brillo
const TECLA = s(17.62), BR = [s(19.3), s(19.98), s(20.75)];
const p4 = (t) => {
  const brillos = BR.map((e) => suave(tramo(t, e, e + 0.5))), o = { encuadre: 'mesa', baja: kf(t, [[s(16.15), 0], [s(17.3), 1]]), rayo: tramo(t, s(17.74), s(18.1)), brillos }; T.laboratorio(R, t, o);
  // ella teclea, aprieta y se vuelve a mirar; él entra con la tableta y apunta
  const XC = [[s(18.2), 64], [s(18.9), 88]], xc = kl(t, XC), aprieta = entre(t, TECLA - 0.12, TECLA + 0.14), n = BR.filter((e) => t > e).length;
  act(EL.cientificaMZ, xc, 148, t, { dir: t < s(18.1) ? -1 : 1, anda: seMueve(t, XC), sostiene: t < s(18.1) ? [ri(xc) - 6, 138 + (aprieta ? 5 : Math.floor(t * 9) % 2 ? 1 : 3)] : null, dedo: entre(t, BR[0], BR[0] + 0.7) || entre(t, BR[2], BR[2] + 0.8), sorpresa: entre(t, BR[0] + 0.05, BR[1]), sonrisa: t > BR[1] });
  const XD = [[P4 - 0.2, 300], [s(17.4), 246]], xd = kl(t, XD), dw = act(EL.cientificoMZ, xd, 148, t, { dir: -1, anda: seMueve(t, XD), sostiene: [ri(xd) - 5, 138], sorpresa: entre(t, BR[2], BR[2] + 0.7), sonrisa: t > BR[2] + 0.7, habla: entre(t, s(18.9), BR[0]) && Math.sin(t * 9) > 0 });
  { const [x, y] = dw.mano; R.rect(x - 9, y - 9, x + 3, y + 5, K); R.rect(x - 8, y - 8, x + 2, y + 4, hex('#16324a')); for (let k = 0; k < 3; k++) if (t > BR[k]) { const c = H('#ffd84a', '#f4f8ff', '#ff8a3a')[k], q = ri(8 * clamp((t - BR[k]) / 0.5) * [1, 0.7, 0.5][k]); R.rect(x - 7 + k * 3, y + 3 - q, x - 6 + k * 3, y + 3, c); } }
  T.laboratorioDelante(R, t, o);
  // Atom, encima de la mesa: se pone las gafas oscuras justo a tiempo
  const gafas = t > s(17.0), da = BR.some((e) => t > e && t < e + 0.45), a = atom(112, 154, t, { dir: 1, pose: da ? 'brazos' : entre(t, s(16.7), s(17.2)) ? 'piensa' : t > s(18.2) && n === 0 ? 'senala' : 'quieto', cara: da ? 'sorpresa' : 'sonrisa', salto: BR.reduce((q, e) => q + brinco(t, e, 6), 0) });
  if (gafas) { const [x, y] = a.centro, q = ri((1 - clamp((t - s(17.0)) / 0.15)) * 5); R.rect(x - 4, y - 2 - q, x + 4, y - 2 - q, K); R.rect(x - 4, y - 2 - q, x - 1, y - q, K); R.rect(x + 1, y - 2 - q, x + 4, y - q, K); R.pset(x - 3, y - 2 - q, hex('#9ad0ff')); R.pset(x + 2, y - 2 - q, hex('#9ad0ff')); }
  for (let k = 0; k < 3; k++) { const u = t - BR[k] - 0.45, [x, y] = [[98, 38], [140, 33], [252, 50]][k]; if (u > 0 && u < 0.6) { aro(x, y, 9 + u * 26, 9 + u * 26, H('#ffd84a', '#f4f8ff', '#ff8a3a')[k], 0.8 - u * 1.3); estrella(x, y, Math.sin(u / 0.6 * Math.PI) * 12, H('#ffd84a', '#dce8ff', '#ff9a4a')[k]); } }
};

// ── 5 ── la barra y la joya, casi iguales
// la lupa de Atom, que aumenta de verdad lo que tiene detrás: (mx, my), la mano; dir, hacia dónde; dx, lo que se corre
const lupa = (mx, my, dir, dx = 0) => {
  const r = 12, cx = ri(mx + dir * 25 + dx), cy = my - 15, B = R.buf, c = B.slice();
  for (const [w, q] of [[2, K], [1, hex('#a8683a')]]) for (let k = 0; k <= 16; k++) { const u = k / 16, X = ri(lerp(mx, cx - dir * 8, u)), Y = ri(lerp(my, cy + 9, u)); R.rect(X - (w > 1 ? 2 : 1), Y - (w > 1 ? 2 : 1), X + (w > 1 ? 1 : 0), Y + (w > 1 ? 1 : 0), q); }
  for (let j = -r - 2; j <= r + 2; j++) for (let i = -r - 2; i <= r + 2; i++) { const d = Math.hypot(i, j), X = cx + i, Y = cy + j; if (d > r + 1.6 || X < 0 || X > 319 || Y < 0 || Y > 179) continue; if (d > r + 0.6 || (d > r - 1.6 && d <= r - 0.7)) { R.pset(X, Y, K); continue; } if (d > r - 0.7) { R.pset(X, Y, i + j < -4 ? 0xffffffff : i + j > 8 ? hex('#7a8494') : hex('#c4ccd8')); continue; } const q = c[ri(cy + j * 0.5) * 320 + ri(cx + i * 0.5)]; R.pset(X, Y, mz(q, 0xffffffff, Math.abs(i + j * 0.8 + 8) < 1.6 && d < r - 3 ? 0.5 : 0.1)); }
  puno(mx, my, '#ffffff');
};
const p5 = (t) => {
  const o = { encuadre: 'comparacion', a: suave(tramo(t, s(22.4), s(23.1))), b: suave(tramo(t, s(22.85), s(23.55))), une: tramo(t, s(23.5), s(24.2)) }; T.laboratorio(R, t, o);
  const X = [[s(23.75), 154], [s(24.45), 180], [s(25.45), 180], [s(25.85), 164]], x = kl(t, X), an = seMueve(t, X), izq = t < s(23.75), fin = t > s(25.45), dir = izq || (an && fin) ? -1 : 1;
  const a = atom(x, 137, t, { dir, pose: an ? 'camina' : fin ? 'brazos' : 'sostiene', cara: entre(t, s(24.5), s(25.2)) ? 'sorpresa' : 'sonrisa', salto: brinco(t, s(23.5), 4, 0.24) + brinco(t, s(26.0), 6) });
  if (!fin) lupa(ri(a.mano[0]), ri(a.mano[1]), dir, izq ? Math.sin(t * 1.6) * 3 : Math.sin(t * 2.2) * 3);
};

// ── 6 ── el mapa de la huida: la barra se cae en el canal de en medio
const SUELTA = s(30.4), HUNDE = s(30.86);
const p6 = (t) => {
  const U = [[P6 - 0.1, 0.3], [s(30.15), 0.9]], u = kl(t, U), noche = suave(tramo(t, s(30.9), s(31.6))), g = T.mapa(R, t, { encuadre: 'huida', ruta: clamp(u + 0.02), punto: tramo(t, s(31.0), s(31.45)) });
  if (noche > 0) { const B = R.buf, N = hex('#141a4a'); for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot(x - 96, (y - 92) * 1.2), i = y * 320 + x, f = noche * 0.62 * clamp((d - 14) / 46 + (by(x, y) - 0.5) * 0.2); if (f > 0.01) B[i] = mz(B[i], N, f); } }
  if (t > s(31.05)) { const q = t - s(31.05); estrella(96, 92, 7 + Math.sin(t * 5) * 2 + Math.sin(clamp(q / 0.6) * Math.PI) * 15); for (let k = 0; k < 3; k++) { const c = ((q * 0.7 + k / 3) % 1); aro(96, 92, 10 + c * 30, 8 + c * 22, T.C.oroL, (1 - c) * 0.6 * clamp(q * 2)); } }
  // los tres, en fila, con lo suyo en alto: el arcón, el saco y la barra
  const huye = tramo(t, s(30.95), s(32.3)), va = tramo(t, s(30.15), s(32.6));
  const F = [[EL.soldado1MZ, u + va * 0.1], [EL.soldado2MZ, u - 0.14 + va * 0.1], [EL.soldado3MZ, u - 0.28 + huye * 0.12]];
  // la barra que se cae al agua
  if (t > SUELTA) { const v = clamp((t - SUELTA) / 0.34), h = tramo(t, SUELTA + 0.34, s(31.12)); if (h < 1) { R.recorte([60, 30, 150, 98]); barra(lerp(86, 99, v), lerp(63, 86, v * v) + h * 27, 30, t, { ang: v * 0.8, alto: 7, apaga: h * 0.4, brillo: 1 - h }); R.recorte(null); } const q = t - SUELTA - 0.34; if (q > 0) { salta(99, 94, t, SUELTA + 0.34, 26, H('#e8fbff', '#9ae0f0', '#4ab8d0'), 7, { alto: 18, ancho: 54, dura: 0.6 }); salta(98, 94, t, SUELTA + 0.34, 20, H('#ffffff', '#c8f4ff'), 11, { alto: 30, ancho: 30, dura: 0.5 }); salta(99, 94, t, SUELTA + 0.34, 20, H('#ffffff', '#c8f4ff'), 12, { alto: 24, ancho: 44, dura: 0.5 }); for (let k = 0; k < 3; k++) { const c = q - k * 0.16; if (c > 0 && c < 0.8) aro(99, 96, 5 + c * 34, 3 + c * 17, 0xffffffff, 0.8 - c); } } }
  F.forEach(([def, f], k) => {
    const [x, y] = g.ruta(clamp(f)), anda = k < 2 ? true : t < s(30.15) || t > s(30.95), solto = k === 2 && t > SUELTA, X = ri(x) - 7, Y = ri(y) + 1;
    act(def, X, Y, t, { dir: k === 2 && entre(t, SUELTA, s(30.95)) ? 1 : -1, anda, brazos: !solto, sorpresa: solto, salto: k === 2 ? brinco(t, SUELTA - 0.12, 4) : 0 });
    const yy = Y - 30 - (anda && Math.floor(t * 5) % 2 ? 1 : 0);
    if (k === 0) { R.rect(X - 1, yy - 7, X + 15, yy + 3, K); R.rect(X, yy - 6, X + 14, yy - 3, hex('#a8683a')); R.rect(X, yy - 2, X + 14, yy + 2, hex('#7e4a28')); R.rect(X, yy - 6, X + 14, yy - 6, hex('#d0935a')); R.rect(X + 5, yy - 4, X + 9, yy, hex('#f0c040')); R.pset(X + 7, yy - 2, K); }
    if (k === 1) { R.disco(X + 7, yy - 2, 6.6, K); R.disco(X + 7, yy - 2, 5.6, hex('#c8a870')); R.disco(X + 5, yy - 4, 2.6, hex('#e8d0a0')); R.rect(X + 5, yy - 10, X + 9, yy - 7, K); R.rect(X + 6, yy - 10, X + 8, yy - 8, hex('#a88850')); for (const [i, j] of [[9, -8], [11, -6]]) { R.disco(X + i, yy + j, 1.8, T.C.oroS); R.pset(X + i, yy + j, T.C.oroL); } }
    if (k === 2 && !solto) barra(X + 7, yy, 30, t, { alto: 7, brillo: 1 });
  });
};
const efectos = [[s(0.3), 'pasos'], [s(1.6), 'chof'], [PLOP, 'pop'], [s(4.3), 'lapiz'], [ALZA, 'brillo'], [s(6.55), 'golpecito'], [s(7.6), 'golpecito'], [TIRON, 'whoosh'], [TIRON + 0.6, 'toc'], [s(10.0), 'pasos'], [s(11.75), 'golpecito'], [s(13.0), 'toc'], [LANZA, 'whoosh'], [CASCO_, 'boing'], [s(15.05), 'palmada'], [s(16.2), 'tecleo'], [s(17.74), 'zumbido'], [BR[0], 'bip'], [BR[1], 'bip'], [BR[2], 'bip'], [s(23.58), 'brillo'], [s(26.8), 'pasos'], [SUELTA + 0.34, 'chof'], [s(31.05), 'burbujas']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6]], { efectos, año: (t) => (t < P4 ? 1981 : t < P6 ? 2020 : null) });
''')
