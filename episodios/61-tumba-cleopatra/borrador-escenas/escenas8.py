E = {}

# lo que comparten los planos: apoyo (sombra pegada), el casco de obra de Atom, la oscuridad que se retira y las gotas
COMUN = r'''
const C = T.C, K = hex('#141020'), BL = hex('#ffffff'), clamp = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v)), suave = (u) => { u = clamp(u); return u * u * (3 - 2 * u); }, pul = (t, p, q, d = 0.2) => tramo(t, p, p + d) - tramo(t, q - d, q);
const mz = (p, q, u) => { u = clamp(u); const f = (d) => Math.round(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const H = (...v) => v.map((q) => hex(q)), ton = (r, v, x, y) => r[clamp(Math.floor(v + by(x, y)), 0, r.length - 1)];
// la sombra de contacto: (x, y) el centro y el suelo; w, medio ancho; al, lo que ha saltado
const sombra = (x, y, w = 8, al = 0) => { x = Math.round(x); y = Math.round(y); const n = w * (1 - Math.min(0.5, al * 0.02)); for (let j = -1; j <= 1; j++) for (let i = -Math.ceil(n); i <= n; i++) if ((i / n) ** 2 + j * j * 0.45 < 1 && y + j < 180) R.pset(x + i, y + j, mz(R.pget(x + i, y + j), K, 0.42 / (1 + al * 0.05))); };
const act = (def, x, y, t, o = {}) => { x = Math.round(x); y = Math.round(y); if (o.sombra !== false) sombra(x + 7, y, 8, o.salto ?? 0); return R.actor(def, x, y, t, o); };
// de x0 a x1 entre t0 y t1: devuelve [x, si anda]
const paseo = (t, t0, t1, x0, x1) => [lerp(x0, x1, tramo(t, t0, t1)), t > t0 && t < t1];
// el casco amarillo de obra con su lucecita, sobre la bola de Atom
const AMA = H('#8a5a12', '#c8921a', '#f4c030', '#ffe890');
const casco = (c, dir = 1, t = 0, s = 1) => { if (s !== 1) { T.AT.escalado(R, () => casco([14, 14], dir, t), 28, 14, Math.round(c[0] - 14 * s), Math.round(c[1] - 14 * s), s); return; } const [x, y] = c.map(Math.round), F = [[-9, 2], [-8, 4], [-7, 5], [-6, 5], [-5, 5]]; for (const [j, w] of F) { R.rect(x - w - 1, y + j, x + w + 1, y + j, K); } R.rect(x - 2, y - 10, x + 2, y - 10, K); for (const [j, w] of F) for (let i = -w; i <= w; i++) R.pset(x + i, y + j, AMA[j === -5 ? 1 : i * dir < -2 ? 1 : j < -7 || (i * dir === 1 && j < -5) ? 3 : 2]); R.rect(x - 7 + (dir > 0 ? 0 : -1), y - 4, x + 7 + (dir > 0 ? 1 : 0), y - 4, K); R.rect(x - 6, y - 4, x + 6, y - 4, AMA[2]); R.rect(x + dir * 4 - 1, y - 8, x + dir * 4 + 1, y - 6, K); R.pset(x + dir * 4, y - 7, hex('#fffbe0')); R.pset(x + dir * 5, y - 7, hex('#fff6c8')); };
const atom = (x, y, t, o = {}) => { const al = o.salto ?? 0, s = o.s ?? 1; if (o.sombra !== false) sombra(x, y, 7 * s, al); const r = T.AT.atom(R, x, y - al, t, o); if (o.casco) casco(r.centro, o.dir ?? 1, t, s); if (o.buzo) T.c_gagCL(R, r.centro[0], r.centro[1] - 8 * s, t, { pieza: 'cascoBuzo', escala: s, sinSombra: true, burbujas: true }); return r; };
// salpicadura: gotas que saltan en abanico desde (x, y) a partir de t0
const splash = (x, y, t, t0, n = 16, f = 1, col = H('#eafcff', '#a8e0f0', '#5ab4d8')) => { const u = (t - t0) / 0.55; if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const a = -Math.PI * (0.12 + 0.76 * hs(i, n, 5)), v = (10 + hs(i, n, 6) * 16) * f, X = x + Math.cos(a) * v * u * 1.3, Y = y + Math.sin(a) * v * u * 1.8 + 34 * f * u * u; if (Y <= y + 1) { R.pset(X, Y, col[i % 3]); if (i % 2) R.pset(X + 1, Y, col[(i + 1) % 3]); } } for (let i = -1; i <= 1; i += 2) { const r = 5 + u * 18 * f; for (let q = 0; q < 5; q++) R.pset(x + i * (r + q), y + (q > 2 ? 0 : 1), col[u < 0.6 ? 0 : 1]); } };
// un resplandor tramado que tiñe lo que hay debajo
const brillo = (x, y, rr, c, k0) => { x = Math.round(x); y = Math.round(y); for (let j = -rr; j <= rr; j++) for (let i = -rr; i <= rr; i++) { const d = Math.hypot(i, j) / rr, k = (1 - d) * k0, X = Math.round(x + i), Y = Math.round(y + j); if (d < 1 && X >= 0 && X < 320 && Y >= 0 && Y < 180 && k > by(X, Y) * 0.3) R.pset(X, Y, mz(R.pget(X, Y), c, k)); } };
// un destello en cruz que titila
const chispa = (x, y, r = 3, c = BL) => { x = Math.round(x); y = Math.round(y); for (let i = -r; i <= r; i++) { R.pset(x + i, y, mz(R.pget(x + i, y), c, 1 - Math.abs(i) / (r + 1))); R.pset(x, y + i, mz(R.pget(x, y + i), c, 1 - Math.abs(i) / (r + 1))); } R.pset(x, y, BL); };
// estrellitas del golpe, que giran alrededor de (x, y)
const mareo = (x, y, t, n = 4) => { for (let i = 0; i < n; i++) { const a = t * 7 + i * 6.283 / n, X = Math.round(x + Math.cos(a) * 11), Y = Math.round(y + Math.sin(a) * 3.4); R.rect(X - 1, Y, X + 1, Y, C.oro); R.rect(X, Y - 1, X, Y + 1, C.oro); R.pset(X, Y, BL); } };
'''

E['cl-tunel'] = ('El túnel y el puerto hundido', '''// CL-TUNEL (frases 21 y 22), 2022 y 2025, cartela «2022». Diez planos:
//  1. (2022) la roca en corte, de cerca: Kathleen baja por la escalera del pozo, y Atom detrás; pisa el agua en «nobody»,
//     y su luz va barriendo la oscuridad hasta descubrir el túnel entero («expected»);
//  2. (2022) el corte general: los tres caminan de pie bajo el templo, las bombillas se encienden a su paso y Atom va
//     soltando una cinta que no se acaba nunca; arriba, las cabras no se enteran;
//  3. (2022) por dentro: Kathleen camina erguida y alumbra el techo, altísimo; Atom va encogido con las manos en la
//     cabeza hasta que mira hacia arriba, se endereza («standing up») y salta sin llegar;
//  4. (sin año) el de los griegos: en «carry water» el obrero jala la cuerda, la compuerta sube y el agua corre por el
//     canal seco, del que Atom, que había llamado a la compuerta, sale de un brinco; en «maybe» los dos griegos se dan la mano;
//  5. (2022) el final del túnel: la aguja de la brújula da vueltas y se para en la ola («straight»); Atom, que va delante
//     de espaldas mirándola, choca con la pared en «sea», y la grieta le escupe un chorrito;
//  6. (2025) el barco: los buzos saltan en «underwater»; Bob Ballard sale, saluda con la gorra y cuenta lo del Titanic;
//  7. (2025) la cabina: el sonar dibuja filas rectas; los periodistas graban («told the world»), Ballard se quita la gorra
//     y Atom se queda con el café a medio camino;
//  8. (2025) el puerto: la luz del buzo sube por la piedra y a su lado se dibuja, en luz, una casa de dos pisos igual de
//     alta («two-story house»); Atom, abajo del todo, mira hacia arriba y da un brinco;
//  9. (2025) el piso y el ancla: el buzo barre la arena y se ve reflejado en el piso pulido; en «anchors» alumbra el ancla,
//     que Atom no consigue mover ni con una cuerda, y en «Cleopatra's» brilla sobre ella una corona de luz;
// 10. (2025) la revelación: el puerto entero y, en «the tunnel», la línea de luz que corre hasta la boca y la enciende en
//     «right at it»; el pez curioso, que había entrado, sale disparado.''', COMUN + r'''
const a = (f) => en('tunel', f), b = (f) => en('puerto', f);
// los cortes, en la palabra: «because», «tall enough», «It looks», «but Kathleen», «So they», «In 2025», «rows», «columns», «It was a»
const P2 = a(0.1735), P3 = a(0.4285), P4 = a(0.5872), P5 = a(0.8415), P6 = b(-0.004), P7 = b(0.2375), P8 = b(0.3862), P9 = b(0.5318), P10 = b(0.794);

// ── 1 ── el pozo: bajan y la luz descubre el túnel
const pisa1 = a(0.075), abre1 = a(0.098), nadie = a(0.118);
const p1 = (t) => {
  const xK = 67 + 46 * suave(tramo(t, pisa1, pisa1 + 0.95)), yK = lerp(80, 148, tramo(t, 1.1, pisa1)), O = { encuadre: 'corte', camara: 'cerca', pies: t > pisa1 ? [[xK + 7, 148]] : [] };
  const salta = pisa1 + 0.45, cae = salta + 0.42, xA = t < salta ? 74 : lerp(74, 92, tramo(t, salta, cae)), u = tramo(t, salta, cae), yA = t < salta ? lerp(36, 106, tramo(t, 1.3, salta)) : lerp(106, 148, u * u) - Math.sin(u * Math.PI) * 9;
  if (t > cae) O.pies.push([92, 148]);
  T.tunel(R, t, O);
  // la oscuridad, que se retira hacia la derecha delante de la luz del casco
  const w = suave(tramo(t, abre1, nadie + 0.55)), fr = lerp(98, 372, w), B = R.buf, osc = hex('#0a0c1e');
  if (w < 1) for (let y = 90; y < 152; y++) { const v = clamp((y - 90) / 9); for (let x = 96; x < 320; x++) { const m = clamp((x - fr) / 34 + 0.5) * v; if (m > by(x, y) * 0.35) { const i = y * 320 + x; B[i] = mz(B[i], osc, 0.9 * m); } } }
  // piedrecitas que se sueltan al bajar
  for (let k = 0; k < 6; k++) { const q = (t - 1.4 - k * 0.27) / 0.6; if (q > 0 && q < 1) { const y = 60 + k * 9 + q * q * 70; if (y < 146) R.rect(Math.round(64 + hs(k, 3) * 26), Math.round(y), Math.round(64 + hs(k, 3) * 26) + 1, Math.round(y), C.calizaS); } }
  const alum = t > pisa1 + 0.2, ang = lerp(0.5, -0.06, w);
  if (t < pisa1 + 0.2) T.a_linterna(R, xK + 13, yK - 21, 1.2, 46, 0.34, 0.42, t); else T.a_linterna(R, xK + 14, yK - 21, ang, 60 + 130 * w, 0.3, 0.6, t);
  const andaK = t > pisa1 && t < pisa1 + 0.95, baja = t < pisa1;
  const aA = () => atom(xA, yA, t, { sombra: t > cae, casco: true, pose: t < salta ? 'brazos' : t < cae + 0.35 ? 'brazos' : t > nadie + 0.2 ? 'senala' : 'quieto', cara: t > nadie ? 'sorpresa' : t < salta ? 'normal' : 'sonrisa', dir: 1 });
  aA();
  act(EL.kathleenCascoCL, xK, yK, t, { sombra: !baja, dir: 1, anda: andaK || baja, dedo: baja ? Math.floor(t * 4) % 2 === 0 : t > nadie + 0.5, sorpresa: t > nadie && t < nadie + 1, sonrisa: t > nadie + 1 });
  T.tunelDelante(R, t, O);
  splash(74, 146, t, pisa1, 14, 0.8); splash(92, 146, t, cae, 20, 1.1);
};

// ── 2 ── el túnel entero bajo el templo: la cinta que no se acaba
const p2 = (t) => {
  const av = tramo(t, P2 - 0.5, P3 - 0.1), lx = lerp(10, 240, av), O = { encuadre: 'corte', camara: 'general', avanza: av, pies: [[lx - 3, 142], [lx - 27, 142], [lx - 54, 142]] };
  T.tunel(R, t, O);
  // la cinta métrica amarilla, clavada en la pared con estacas, desde la entrada hasta la mano de Atom
  const xM = lx - 27, yM = (x) => 128 + Math.round(Math.sin(((x + 4) % 46) / 46 * Math.PI) * 2.2);
  const ate = Math.max(0, Math.floor((xM - 14 + 4) / 46) * 46 - 4);
  const pinta = (x, y) => { R.pset(x, y - 1, K); R.pset(x, y, x % 6 === 0 ? K : hex('#ffd23c')); R.pset(x, y + 1, x % 6 === 0 ? K : hex('#e8a020')); R.pset(x, y + 2, K); };
  for (let x = 0; x < ate; x++) pinta(x, yM(x));
  const A0 = [xM - 5, 134]; for (let x = ate; x <= A0[0]; x++) pinta(x, Math.round(lerp(128, A0[1], (x - ate) / Math.max(1, A0[0] - ate)) + Math.sin((x - ate) / Math.max(1, A0[0] - ate) * Math.PI) * 1.6));
  for (let x = 42; x < xM - 14; x += 46) { R.rect(x - 1, 125, x + 1, 131, K); R.rect(x, 126, x, 130, C.rojoR); }
  act(EL.excavador1CL, lx - 61, 142, t, { dir: 1, anda: true });
  atom(xM, 142, t, { casco: true, dir: 1, pose: 'camina', cara: t > a(0.33) ? 'sorpresa' : 'sonrisa' });
  // el carrete, a su espalda
  { const x = Math.round(xM - 7), y = 134; R.disco(x + 0.5, y + 0.5, 4.4, K); R.disco(x + 0.5, y + 0.5, 3.4, hex('#e8503a')); R.disco(x + 0.5, y + 0.5, 1.6, hex('#ffd23c')); const g = t * 14; R.pset(x + Math.round(Math.cos(g) * 2.4), y + Math.round(Math.sin(g) * 2.4), BL); }
  const mira = t > a(0.345) && t < a(0.4);
  act(EL.kathleenCascoCL, lx - 10, 142, t, { dir: 1, anda: true, dedo: mira, sonrisa: true });
  T.tunelDelante(R, t, O);
};

// ── 3 ── por dentro: se puede ir de pie
const mira3 = a(0.485), recto = a(0.503), arriba = a(0.522);
const p3 = (t) => {
  const v = tramo(t, P3 - 0.4, P4 + 0.1), xK = lerp(98, 134, v), yK = lerp(170, 157, v), sube = suave(tramo(t, P3 - 0.1, P3 + 0.7)), baja = suave(tramo(t, arriba + 0.6, P4 - 0.1));
  const xA = lerp(200, 232, tramo(t, P3 - 0.4, recto - 0.1)), luz = [lerp(lerp(150, 168, sube), 160, baja), lerp(lerp(120, 58, sube), 86, baja) + Math.sin(t * 1.7) * 2];
  const O = { encuadre: 'dentro', camara: 'general', luz, desde: [xK + 14, yK - 23], pies: [[xK + 7, yK], [180 - 9 * v, 144 - 6 * v]] };
  T.tunel(R, t, O);
  // la excavadora que va delante, con su farol
  { const x = 173 - 9 * v, y = Math.round(144 - 6 * v), m = act(EL.excavadora3CL, x, y, t, { tocado: 'cascoFrontalGZ', pal: { J: hex('#f2f2ee'), j: hex('#b8b8b4'), z: hex('#4a4e5a'), E: hex('#fff6c8') }, dir: 1, anda: true, sostiene: true }).mano.map(Math.round); R.linea(m[0], m[1], m[0], m[1] + 3, K); R.rect(m[0] - 3, m[1] + 3, m[0] + 3, m[1] + 10, K); R.rect(m[0] - 2, m[1] + 4, m[0] + 2, m[1] + 9, hex('#ffd878')); R.rect(m[0] - 1, m[1] + 5, m[0] + 1, m[1] + 8, hex('#fffbe0')); brillo(m[0], m[1] + 6, 20, hex('#ffd890'), 0.6); }
  act(EL.kathleenCascoCL, xK, yK, t, { dir: 1, anda: true, dedo: t > P3 + 0.3 && t < arriba + 0.9, sonrisa: true });
  // Atom, más cerca: encogido con las manos en la cabeza; mira arriba, se endereza y salta hacia el techo
  const S = 1.5, enc = 1 - suave(tramo(t, recto, recto + 0.2)), sal = [arriba, arriba + 0.66].map((q) => tramo(t, q, q + 0.52)), h = sal.reduce((q, u) => q + Math.sin(u * Math.PI) * 30, 0), anA = t < recto - 0.1;
  R.recorte([0, 0, 319, 175]); if (h < 0.5) sombra(xA, 174, 13);
  atom(xA, 174 + Math.round(enc * 9) - (anA && Math.floor(t * 5) % 2 ? 1 : 0), t, { s: S, casco: true, dir: anA ? 1 : -1, sombra: false, salto: h, pose: enc > 0.5 || h > 1 ? 'brazos' : 'saluda', cara: enc > 0.5 ? (t > mira3 ? 'sorpresa' : 'triste') : 'sonrisa' });
  R.recorte(null);
  T.tunelDelante(R, t, O);
  splash(xA, 174, t, arriba + 0.52, 18, 1.1); splash(xA, 174, t, arriba + 1.18, 18, 1.1);
};

// ── 4 ── el túnel de los griegos: la compuerta sube y el agua corre
const abre4 = a(0.703), corre4 = a(0.713), mano4 = a(0.79);
const SECO = H('#2e1a1c', '#4a2c28', '#6a4234', '#8a5a42', '#a87654');
const canal = (y) => { const s = (y - 70) / 84; return [226 - 36 * s, 226 + 14 * s, s]; };
const p4 = (t) => {
  const O = { encuadre: 'griegos', camara: 'general' }, B = R.buf; T.tunel(R, t, O);
  const alza = suave(tramo(t, abre4 - 0.25, abre4 + 0.5)), fr = lerp(134, 186, Math.pow(tramo(t, corre4, corre4 + 0.62), 1.25));
  // el canal, seco por delante del agua: losas con sus juntas, tierra y dos hojas
  for (let y = 132; y < 180; y++) { const [x0, x1, s] = canal(y), z = 1 / s * 26; for (let x = Math.floor(x0) - 2; x <= Math.ceil(x1) + 2; x++) { const on = 3.4 * Math.abs(Math.sin(x * 0.21 + Math.sin(t * 7))) + (hs(x >> 1, Math.floor(t * 15), 33) - 0.5) * 1.6, df = fr + on - y; if (df > 0) { if (df < 7 && fr < 184 && fr > 134.5 && df / 7 < by(x, y) + 0.35) B[y * 320 + x] = df < 2.5 || hs(x, y, Math.floor(t * 12)) > 0.4 ? hex('#f4fcff') : hex('#a8e0f0'); continue; } const i = y * 320 + x, q = B[i], r = q & 255, bb = (q >> 16) & 255; if (x < x0 + 1 || x > x1 - 1) { if (bb < r) continue; } const u = (x - x0) / (x1 - x0), j = Math.abs((z % 5) - 2.5) < 0.24 / s || Math.abs(u - 0.5 - 0.02 * Math.sin(z)) < 0.012; B[i] = ton(SECO, 2.1 + (hs(x >> 1, y, 3) - 0.5) * 1.3 - (u < 0.16 ? 1.3 : 0) + (u > 0.86 ? 0.9 : 0) - (j ? 1.4 : 0) - (y < 140 ? 0.9 : 0), x, y); } }
  if (fr > 134.5 && fr < 184) for (let k = 0; k < 14; k++) { const [x0, x1] = canal(fr), q = hs(k, Math.floor(t * 9), 35), X = lerp(x0, x1, hs(k, 2, 36)); R.rect(Math.round(X), Math.round(fr + 2 - q * 12), Math.round(X) + (k % 2), Math.round(fr + 2 - q * 12), k % 3 ? hex('#f4fcff') : hex('#8ad0e8')); }
  // la compuerta: dos postes, el travesaño con la polea y la hoja de tablas, que sube con el agua chorreando
  const gx0 = 198, gx1 = 237, gy = 134, sb = Math.round(alza * 27);
  if (alza > 0.02) for (let y = gy - sb; y < gy + 2; y++) for (let x = gx0 + 1; x < gx1; x++) { const c0 = hs(x, 0, 31), q = (y * (0.05 + 0.03 * hs(x >> 1, 1, 31)) - t * (2.4 + c0) + c0 * 9) % 1, f = q < 0 ? q + 1 : q; B[y * 320 + x] = f < 0.14 || (y > gy - 3 && (x + Math.floor(t * 14)) % 3) ? hex('#f4fcff') : f < 0.42 ? hex('#a8e0f0') : f < 0.74 ? hex('#5ab4d8') : c0 > 0.7 ? hex('#1c5a7e') : hex('#2a86b4'); }
  R.rect(gx0, gy - 29 - sb, gx1, gy - sb, K); for (let x = gx0 + 1; x < gx1; x++) for (let y = gy - 28 - sb; y < gy - sb; y++) { const v = (x - gx0) % 7, c = ton(H('#4a2c1c', '#6e4428', '#946038', '#b8824e', '#d8a468'), v === 0 ? 0 : 2.4 + (hs(x, (y + sb) >> 2, 9) - 0.5) * 1.6 + (v === 1 ? 1 : 0), x, y); R.pset(x, y, c); }
  for (const j of [-24, -8]) { R.rect(gx0, gy + j - sb - 1, gx1, gy + j - sb + 2, K); R.rect(gx0 + 1, gy + j - sb, gx1 - 1, gy + j - sb, hex('#d8a24a')); R.rect(gx0 + 1, gy + j - sb + 1, gx1 - 1, gy + j - sb + 1, hex('#8a5e22')); for (let x = gx0 + 4; x < gx1; x += 10) R.pset(x, gy + j - sb, hex('#ffe8a8')); }
  for (const x of [gx0 - 5, gx1]) { R.rect(x, 74, x + 5, gy + 3, K); for (let y = 75; y < gy + 3; y++) for (let i = 1; i < 5; i++) R.pset(x + i, y, ton(H('#5a3820', '#8a5a34', '#b88050', '#e0b078'), 2.6 - i * 0.5 + (hs(i, y >> 2, 11) - 0.5), x + i, y)); }
  R.rect(gx0 - 9, 70, gx1 + 9, 76, K); for (let x = gx0 - 8; x < gx1 + 9; x++) for (let y = 71; y < 76; y++) R.pset(x, y, ton(H('#5a3820', '#8a5a34', '#b88050', '#e0b078'), 3.2 - (y - 71) * 0.6 + (hs(x >> 3, y, 12) - 0.5), x, y));
  R.disco(217.5, 79.5, 4.6, K); R.disco(217.5, 79.5, 3.6, hex('#d8a24a')); R.disco(217.5, 79.5, 1.3, K);
  R.linea(217, 82, 217, gy - 29 - sb, C.papiro); R.linea(218, 82, 218, gy - 29 - sb, C.papiroS);
  // el que manda, con su rollo, y el que jala la cuerda; luego se dan la mano
  const jx = 170 - 7 * alza, saluda = t > mano4, [xi, ai] = paseo(t, corre4 + 0.9, mano4, 118, 146), hz = saluda ? Math.round(Math.sin((t - mano4) * 15)) : 0, grieta = tramo(t, corre4 + 1.0, corre4 + 1.4);
  const mj = t < corre4 + 0.9 ? [jx + 17, 128 + 9 * alza + Math.sin(t * 9) * (alza < 0.05 ? 1 : 0)] : null;
  // la cuerda: de la polea a sus manos; al final queda atada al poste
  { const p = mj ?? [193, 126]; R.linea(213, 79, p[0], p[1], K); R.linea(213, 78, p[0], p[1] - 1, C.papiro); }
  const q1 = act(EL.cantero1CL, saluda || t > corre4 + 1 ? 163 : jx, 146, t, { pal: { A: hex('#c8603a'), Q: hex('#94401f'), C: hex('#c8603a'), c: hex('#94401f') }, dir: t > corre4 + 0.9 ? -1 : 1, sostiene: mj ?? (saluda ? [160, 134 + hz] : undefined), brazos: t > corre4 + 0.9 && !saluda, enfado: alza > 0.02 && alza < 0.98, sonrisa: t > corre4 + 0.6 });
  const q2 = act(EL.historiadorCL, xi, 146, t, { pal: { A: hex('#2a8aa0') }, dir: 1, anda: ai, dedo: t > abre4 - 0.9 && t < abre4 + 0.4, habla: t < abre4 && Math.sin(t * 8) > -0.2, sonrisa: t > corre4 + 0.4, sostiene: saluda ? [160, 134 + hz] : undefined, sorpresa: t > corre4 && t < corre4 + 0.5 });
  if (saluda && t > mano4 + 0.1) { R.rect(158, 132 + hz, 162, 136 + hz, K); R.rect(159, 133 + hz, 160, 135 + hz, hex('#d8a27a')); R.pset(161, 133 + hz, hex('#b87a54')); R.pset(161, 134 + hz, hex('#d8a27a')); }
  // Atom entra andando por el canal seco, llama a la compuerta, oye el agua y sale de un brinco
  const v = tramo(t, corre4 + 0.06, corre4 + 0.58), lle = P4 + 0.95, xE = lerp(212, 216, tramo(t, P4 - 0.4, lle)), yE = lerp(184, 154, tramo(t, P4 - 0.4, lle)), xA = lerp(xE, 176, v), yA = lerp(yE, 168, v), dentro = v <= 0, toca = t > lle + 0.1 && t < lle + 0.75, oye = t > abre4 + 0.05;
  atom(xA, yA, t, { dir: v > 0 && v < 1 ? -1 : t < abre4 ? 1 : t < corre4 ? -1 : 1, salto: Math.sin(v * Math.PI) * 26 + (dentro && oye ? Math.abs(Math.sin(t * 16)) * 3 : 0), sombra: v === 0 || v === 1, pose: dentro ? (oye ? 'brazos' : t < lle ? 'camina' : toca ? (Math.sin(t * 22) > 0 ? 'senala' : 'saluda') : 'piensa') : v < 1 || t < corre4 + 1.4 ? 'brazos' : 'saluda', cara: oye && v < 1 ? 'sorpresa' : dentro ? 'normal' : 'sonrisa' });
  T.tunelDelante(R, t, O);
  splash(214, 164, t, corre4 + 0.34, 24, 1.3);
};

// ── 5 ── la brújula y la pared
const para5 = a(0.945), choca5 = a(0.985);
const p5 = (t) => {
  const xK = lerp(52, 70, tramo(t, P5 - 0.3, P5 + 0.7)), andaK = t < P5 + 0.7, xA = lerp(150, 241, tramo(t, P5 + 0.1, choca5)), reb = tramo(t, choca5, choca5 + 0.35), xB = xA - Math.sin(reb * Math.PI / 2) * 9, gol = t > choca5;
  const O = { encuadre: 'dentro', camara: 'cerca', luz: [lerp(150, 250, tramo(t, P5, choca5)), 116], pies: [[xK + 7, 160], [xB, 164]] };
  T.tunel(R, t, O);
  const sube = suave(tramo(t, P5 + 0.15, P5 + 0.75)), gira = 1 - suave(tramo(t, para5 - 0.75, para5)), alza = lerp(9, 0, sube);
  const bx = xK + 37, byy = 150 + alza, an = gira * 9.5 * (1 + 0.2 * Math.sin(t * 3)) + (t > para5 ? Math.sin((t - para5) * 22) * 0.5 * Math.exp(-(t - para5) * 5) : 0);
  // la luz que sale de la ola y va derecha a la grieta
  const hz = tramo(t, para5, choca5 - 0.05);
  if (t > para5) { const q = 0.6 + 0.4 * Math.sin((t - para5) * 9); brillo(bx, byy - 22, 32, hex('#8ae4ff'), 0.6 * q); }
  act(EL.kathleenCascoCL, xK, 160, t, { dir: 1, anda: andaK, sostiene: [xK + 17, 146 + alza], sorpresa: t > para5 && t < para5 + 0.7, sonrisa: t > para5 + 0.7 });
  const g = T.c_brujula(R, bx, byy, t, { escala: 1.9, angulo: an, sinSombra: true });
  // la mano, por delante del borde de la brújula
  R.rect(Math.round(xK + 17), Math.round(143 + alza), Math.round(xK + 21), Math.round(147 + alza), K); R.rect(Math.round(xK + 18), Math.round(144 + alza), Math.round(xK + 20), Math.round(146 + alza), hex('#d8a47a'));
  if (hz > 0) for (let k = 0; k < 13; k++) { const u = (k + 1) / 13; if (u > hz * 1.05) break; const X = Math.round(lerp(bx + 16, 262, u)), Y = Math.round(lerp(byy - 30, 104, u) - Math.sin(u * Math.PI) * 14), on = Math.sin(t * 12 - k) > -0.3; R.rect(X - 1, Y - 1, X + 1, Y + 1, on ? hex('#eafcff') : hex('#5ac4e8')); R.pset(X + 2, Y, hex('#5ac4e8')); R.pset(X - 2, Y, hex('#5ac4e8')); }
  if (t > para5 && t < para5 + 0.5) chispa(g.centro[0], g.centro[1] - 12, 6, hex('#bff4ff'));
  // Atom, de espaldas al camino, mirando la brújula
  const sh = gol && t < choca5 + 0.2 ? Math.round(Math.sin(t * 60) * 1.5) : 0, A = atom(xB + sh, 164, t, { casco: true, dir: -1, salto: gol ? Math.sin(tramo(t, choca5, choca5 + 0.3) * Math.PI) * 6 : 0, pose: gol ? 'brazos' : t < P5 + 1 ? 'camina' : Math.floor(t * 2.2) % 3 === 0 ? 'senala' : 'camina', cara: gol ? 'sorpresa' : 'sonrisa' });
  T.tunelDelante(R, t, O);
  if (gol) { splash(xB + 6, 158, t, choca5, 18, 1); for (let k = 0; k < 7; k++) { const u = (t - choca5) / 0.7, X = 250 + (hs(k, 4) - 0.6) * 34 * u, Y = 118 + hs(k, 5) * 12 + 46 * u * u; if (u < 1 && Y < 162) { R.rect(Math.round(X), Math.round(Y), Math.round(X) + 1, Math.round(Y) + 1, hs(k, 6) > 0.5 ? C.calizaS : C.calizaL); } } if (t > choca5 + 0.12) mareo(A.centro[0], A.centro[1] - 13, t); }
};

// ── 6 ── el barco de Ballard
const cae6 = b(0.0345), ball = b(0.1), titan = b(0.142), salta2 = b(0.205);
// EL TITANIC en el fondo, dentro de la nube del recuerdo: cuatro chimeneas, la luz del submarino que lo recorre
const NUB = [[0, 0, 21], [-21, 3, 17], [21, 3, 17], [-37, 7, 10], [37, 7, 10], [-11, -6, 16], [12, -7, 16], [0, 9, 17]];
const recuerdo = (cx, cy, t, u) => { if (u <= 0) return; const k = u < 1 ? suave(u) * (1 + Math.sin(u * Math.PI) * 0.12) : 1, dis = (d, c) => { for (const [x, y, r] of NUB) if (r * k + d > 0.5) R.disco(cx + x * k + 0.5, cy + y * k + 0.5, r * k + d, c); };
  dis(3, K); dis(2, BL); dis(0.4, hex('#b8dcea')); dis(-1, (x, y) => ton(H('#0e2440', '#143456', '#1c4a74', '#2a6694'), 2.9 - (y - cy + 24) * 0.06 + Math.sin(x * 0.1 + t * 0.8) * 0.4, x, y));
  if (k < 0.92) return; const X = cx - 1, Y = cy + 14, lz = X - 34 + ((t - titan) * 26) % 78;
  R.rect(X - 38, Y + 3, X + 38, Y + 6, hex('#2e4a50')); for (let i = -38; i <= 38; i++) R.pset(X + i, Y + 2 + (hs(i, 8) > 0.6 ? 1 : 0), hex('#4a6a68'));
  const L = (x) => clamp(1 - Math.abs(x - lz) / 15), tz = (o, c) => (x) => mz(o, c, 0.3 + 0.7 * L(x)), ob = (x0, y0, x1, y1, f) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, f(x)); };
  const cas = tz(hex('#0a1020'), hex('#3a3440')), roj = tz(hex('#3a1c24'), hex('#b8443a')), bla = tz(hex('#5a7a90'), hex('#fffbea')), chi = tz(hex('#6a5a48'), hex('#ffb850')), neg = tz(hex('#0a1020'), hex('#2a2430'));
  for (let j = 0; j < 10; j++) { const x0 = X - 33 + Math.round(j * 0.35), x1 = X + 33 - Math.round(j * 0.75); for (let x = x0; x <= x1; x++) R.pset(x, Y - 7 + j, j === 0 ? bla(x) : j > 7 ? roj(x) : j === 3 && x % 3 === 0 ? mz(hex('#1c3450'), hex('#ffe89a'), L(x)) : cas(x)); }
  ob(X - 22, Y - 11, X + 20, Y - 8, bla); for (let x = X - 21; x < X + 20; x += 2) R.pset(x, Y - 10, hex('#1c3450')); ob(X - 18, Y - 13, X + 15, Y - 12, bla);
  for (const i of [-15, -6, 3, 12]) { ob(X + i, Y - 22, X + i + 3, Y - 14, chi); ob(X + i, Y - 23, X + i + 3, Y - 21, neg); ob(X + i + 3, Y - 20, X + i + 3, Y - 14, (x) => mz(chi(x), K, 0.3)); }
  R.linea(X - 27, Y - 8, X - 27, Y - 24, hex('#8aa0a8')); R.linea(X + 25, Y - 8, X + 25, Y - 24, hex('#8aa0a8')); R.linea(X - 27, Y - 24, X + 25, Y - 24, hex('#4a6a80'));
  // el submarino amarillo con su foco
  { const x = Math.round(lz), y = Y - 27 + Math.round(Math.sin(t * 3)); for (let j = 3; j < 24; j++) for (let i = -Math.round(j * 0.5); i <= j * 0.5; i++) if ((1 - j / 30) * 0.55 > by(x + i, y + j)) R.pset(x + i, y + j, mz(R.pget(x + i, y + j), hex('#fff2b0'), 0.4)); R.rect(x - 5, y - 2, x + 4, y + 2, K); R.rect(x - 4, y - 1, x + 3, y + 1, hex('#f4c030')); R.rect(x - 4, y - 1, x + 3, y - 1, hex('#fff0a0')); R.rect(x - 1, y - 4, x + 1, y - 2, K); R.pset(x + 2, y, hex('#a8f0ff')); R.rect(x - 7, y - 1, x - 6, y + 1, K); }
};
const p6 = (t) => {
  const s = t < b(0.092) ? clamp(0.42 + (t - cae6) * 0.34) : clamp(0.42 + (t - salta2) * 0.34, 0.02, 0.999), O = { encuadre: 'barco', camara: 'general', salta: Math.max(0.001, s) };
  T.hundido(R, t, O);
  const [xB, ab] = paseo(t, ball - 0.75, ball + 0.25, 184, 128), mira = t > ball - 0.2, gorra = t > ball + 0.3 && t < titan - 0.15;
  act(EL.kathleenHoyCL, 100, 108, t, { sombra: false, dir: mira ? 1 : -1, dedo: t < ball - 0.4, habla: t < ball - 0.6 && Math.sin(t * 9) > 0, sonrisa: mira, sorpresa: t > titan + 0.35 && t < titan + 1.1 });
  if (t > ball - 0.75) act(EL.ballardCL, xB, 108, t, { sombra: false, dir: -1, anda: ab, dedo: gorra, habla: t > titan - 0.1 && Math.sin(t * 8.5) > -0.1, sonrisa: true });
  atom(86, 108, t, { sombra: false, dir: t > titan ? 1 : -1, pose: t < cae6 + 0.4 ? 'saluda' : t > titan + 0.4 ? 'brazos' : 'saluda', cara: Math.abs(t - cae6 - 0.2) < 0.35 || t > titan + 0.4 ? 'sorpresa' : 'sonrisa' });
  T.hundidoDelante(R, t, O);
  // la nube del recuerdo, que nace de la cabeza de Ballard
  const u = tramo(t, titan, titan + 0.45); if (u > 0) { const cc = [[134, 80, 1.6], [131, 75, 2.4]]; for (const [x, y, r] of cc) { R.disco(x + 0.5, y + 0.5, r + 1, K); R.disco(x + 0.5, y + 0.5, r, BL); } }
  recuerdo(112, 47, t, u);
};

// ── 7 ── la cabina: el sonar dibuja las filas y se lo cuentan al mundo
const mundo = b(0.31), abajo = b(0.351);
const p7 = (t) => {
  const O = { encuadre: 'barco', camara: 'cerca', sonar: tramo(t, P7 - 0.1, abajo) }; T.hundido(R, t, O);
  // el soporte del monitor, liso y oscuro, detrás de las cifras del año
  R.rect(144, 0, 192, 21, hex('#0c1020')); for (let y = 0; y < 21; y++) for (let x = 145; x < 192; x++) R.pset(x, y, ton(H('#141a2e', '#1a2138', '#222a44'), 1.2 - (y - 10) * 0.05, x, y)); for (const x of [147, 189]) for (const y of [3, 18]) R.pset(x, y, hex('#5a6684'));
  // Atom, sentado en la consola con su café
  const pas = t > abajo - 0.5; const A = atom(78, 101, t, { dir: 1, pose: 'sostiene', cara: pas ? 'sorpresa' : 'sonrisa' });
  { const sb = pas ? 0 : Math.sin((t - P7) * 4) > 0.2 ? 3 : 0, [mx, my] = [Math.round(A.mano[0]) + 1, Math.round(A.mano[1]) - 2 - sb]; R.rect(mx - 1, my - 4, mx + 5, my + 2, K); R.rect(mx, my - 3, mx + 4, my + 1, hex('#e8503a')); R.rect(mx, my - 3, mx + 4, my - 3, hex('#6a3a20')); R.pset(mx, my - 1, hex('#ff9a80')); R.rect(mx + 6, my - 2, mx + 6, my, K); if (pas) for (let k = 0; k < 2; k++) { const f = (t * 1.4 + k * 0.5) % 1; R.pset(mx + 5, my - 1 + Math.round(f * 12), hex('#8a5030')); } }
  // los periodistas: ella con el micrófono, él con la cámara
  const fl = [mundo + 0.1, mundo + 0.75, mundo + 1.35], dest = Math.max(...fl.map((q) => (t > q ? 1 - (t - q) / 0.22 : 0)), 0);
  const [x2, a2] = paseo(t, P7 - 0.3, P7 + 0.55, 26, 62), m2 = act(EL.periodista1CL, x2, 162, t, { dir: 1, anda: a2, sostiene: a2 ? true : [x2 + 19, 147] }).mano; { const [x, y] = m2.map(Math.round); for (let i = -1; i < 6; i++) R.rect(x + i - 1, y - i - 1, x + i + 2, y - i + 2, K); for (let i = -1; i < 6; i++) R.rect(x + i, y - i, x + i + 1, y - i, hex('#8a94aa')); R.disco(x + 7.5, y - 7.5, 3.6, K); R.disco(x + 7.5, y - 7.5, 2.6, hex('#c8d0dc')); R.pset(x + 6, y - 9, BL); R.pset(x + 8, y - 7, hex('#8a94aa')); R.rect(x + 3, y - 5, x + 6, y - 2, K); R.rect(x + 4, y - 4, x + 5, y - 3, hex('#ffd23c')); }
  const [x1, a1] = paseo(t, P7 - 0.3, P7 + 0.7, 236, 196), m1 = act(EL.periodista2CL, x1, 162, t, { dir: -1, anda: a1, sostiene: [x1 - 3, 145] }).mano;
  { const [x, y] = m1.map(Math.round); R.rect(x - 7, y - 7, x + 3, y + 1, K); R.rect(x - 6, y - 6, x + 2, y, hex('#3a4256')); R.rect(x - 6, y - 6, x + 2, y - 6, hex('#6a7690')); R.disco(x - 6.5, y - 2.5, 3, K); R.disco(x - 6.5, y - 2.5, 1.8, hex('#8ad0f0')); R.rect(x - 2, y - 10, x + 2, y - 7, K); R.rect(x - 1, y - 9, x + 1, y - 8, dest > 0 ? BL : hex('#d8e0ea')); }
  const des = t > abajo - 0.2;
  act(EL.kathleenHoyCL, 100, 160, t, { dir: t < mundo + 0.2 ? -1 : 1, habla: Math.sin(t * 9) > -0.1, dedo: t > mundo, sonrisa: t > abajo });
  const B0 = act(EL.ballardCL, 146, 160, t, { dir: t < mundo + 0.2 ? -1 : t < abajo - 0.3 ? 1 : -1, tocado: des ? '' : undefined, dedo: des || (t > P7 + 0.4 && t < mundo - 0.2), sorpresa: des && t < abajo + 0.4, sonrisa: true });
  // la gorra, en alto
  if (des) { const x = Math.round(B0.mano[0]) - 1, y = Math.round(B0.mano[1]) - 1 + Math.round(Math.sin(t * 9)); R.rect(x - 5, y - 6, x + 5, y, K); R.rect(x - 3, y - 7, x + 3, y - 6, K); R.rect(x - 4, y - 5, x + 4, y - 1, hex('#3a62b0')); R.rect(x - 2, y - 6, x + 2, y - 6, hex('#6a92e0')); R.rect(x - 4, y - 5, x - 1, y - 5, hex('#6a92e0')); R.rect(x - 1, y - 4, x + 1, y - 2, hex('#f0c040')); R.rect(x - 11, y - 1, x - 3, y + 1, K); R.rect(x - 10, y, x - 3, y, hex('#2a4a86')); }
  T.hundidoDelante(R, t, O);
  // los flashes
  if (dest > 0) { const B = R.buf, [x, y] = [m1[0] - 1, m1[1] - 9]; for (let j = -70; j <= 40; j++) for (let i = -110; i <= 40; i++) { const X = Math.round(x + i), Y = Math.round(y + j), d = Math.hypot(i, j * 1.3) / 110; if (X < 0 || X > 319 || Y < 0 || Y > 179 || d > 1) continue; const k = (1 - d) * dest * 0.75; if (k > by(X, Y) * 0.3) B[Y * 320 + X] = mz(B[Y * 320 + X], hex('#f4faff'), k); } chispa(x, y, 9); }
};

// ── 8 ── tan altas como una casa de dos pisos
const alta = b(0.422), casa = b(0.46), pisos = b(0.476), cae8 = b(0.49);
// la casa de luz: se traza de abajo arriba (u 0–1), con sus dos filas de ventanas, su puerta y su tejado
const casaLuz = (x0, x1, base, alto, t, u) => { const top = base - alto, al = Math.round((x1 - x0) * 0.17), B = R.buf, muro = top + al, lim = base - (alto + 2) * u, or = C.oroL, os = C.oro;
  const p = (x, y, c = or) => { x = Math.round(x); y = Math.round(y); if (y >= lim) { for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) R.pset(x + i, y + j, mz(R.pget(x + i, y + j), os, 0.3)); R.pset(x, y, c); } };
  for (let y = Math.max(top, Math.floor(lim)); y <= base; y++) for (let x = x0 - 6; x <= x1 + 6; x++) { const m = (x0 + x1) / 2, w = y < muro ? (y - top) / al * ((x1 - x0) / 2 + 6) : (x1 - x0) / 2; if (Math.abs(x - m) < w && by(x, y) < 0.5) B[y * 320 + x] = mz(B[y * 320 + x], os, 0.17); }
  const L = (xa, ya, xb, yb, c) => { const n = Math.ceil(Math.max(Math.abs(xb - xa), Math.abs(yb - ya))); for (let i = 0; i <= n; i++) if ((i + Math.floor(t * 7)) % 6 < 5) p(lerp(xa, xb, i / n), lerp(ya, yb, i / n), c); };
  const caja = (xa, ya, xb, yb) => { L(xa, ya, xb, ya); L(xb, ya, xb, yb); L(xb, yb, xa, yb); L(xa, yb, xa, ya); };
  L(x0, base, x1, base); L(x0, muro, x0, base); L(x1, muro, x1, base); L(x0 - 6, muro, x1 + 6, muro); L(x0 - 6, muro, (x0 + x1) / 2, top); L(x1 + 6, muro, (x0 + x1) / 2, top); const pi = Math.round((base + muro) / 2); L(x0, pi, x1, pi); L(x0, pi + 2, x1, pi + 2, os);
  const W = x1 - x0, ven = (x, y) => { if (y + 24 < lim) return; for (let j = 1; j < 24; j++) for (let i = 1; i < 16; i++) if (y + j >= lim) R.pset(Math.round(x + i), Math.round(y + j), mz(R.pget(Math.round(x + i), Math.round(y + j)), hex('#ffd860'), 0.42 + 0.1 * Math.sin(t * 3 + x))); caja(x, y, x + 16, y + 24); L(x + 8, y, x + 8, y + 24); L(x, y + 11, x + 16, y + 11); };
  for (const q of [0.12, 0.42, 0.72]) ven(Math.round(x0 + W * q), muro + 14); for (const q of [0.12, 0.72]) ven(Math.round(x0 + W * q), pi + 14); caja(Math.round(x0 + W * 0.42), pi + 18, Math.round(x0 + W * 0.42) + 17, base);
};
const p8 = (t) => {
  const d = lerp(0.2, 0.52, suave(tramo(t, P8 - 0.3, P8 + 0.9))), O = { encuadre: 'puerto', camara: 'general', descubre: d }; T.hundido(R, t, O);
  // la casa, al lado de la piedra y de su misma altura, y la raya de luz que las iguala
  const u = 0.52 * suave(tramo(t, alta - 0.1, alta + 0.5)) + 0.48 * suave(tramo(t, casa, pisos + 0.25)); if (u > 0) casaLuz(176, 262, 170, 142, t, u);
  if (t > pisos) { const w = suave(tramo(t, pisos, pisos + 0.4)); for (let i = 0; i < 130 * w; i++) if ((i + Math.floor(t * 10)) % 7 < 4) { R.pset(88 + i, 28, C.oroL); R.pset(88 + i, 29, C.oro); } }
  // el buzo sube pegado a la piedra y la va alumbrando
  const s = suave(tramo(t, P8 - 0.2, pisos + 0.2)), y = lerp(146, 44, s), x = 118 + Math.sin(t * 1.3) * 3; T.a_linterna(R, x - 14, y + 5, Math.PI - 0.25 - 0.2 * Math.sin(t * 2), 104, 0.34, 0.72, t);
  T.a_buzoNada(R, EL.buzoCL, x, y, t, { dir: -1, cae: 0.75, sorpresa: s > 0.9 });
  // el otro, a media altura, y Atom abajo del todo, que mira hacia arriba y se cae de espaldas
  const c = tramo(t, cae8, cae8 + 0.5), ax = 156 + lerp(12, 0, tramo(t, P8 - 0.2, P8 + 0.7)) , bot = t < P8 + 0.7 ? Math.abs(Math.sin((t - P8) * 4.5)) * 5 : Math.sin(c * Math.PI) * 13; atom(ax, 171, t, { buzo: true, dir: t > pisos && t < cae8 ? 1 : -1, salto: bot, pose: c > 0 ? 'brazos' : t < P8 + 0.7 ? 'camina' : t > casa ? 'senala' : 'piensa', cara: c > 0 || t > alta ? 'sorpresa' : 'normal' });
  T.burbujas(R, ax, 152, t, tramo(t, cae8, cae8 + 1.1), 12);
  T.hundidoDelante(R, t, O);
};

// ── 9 ── el piso pulido y el ancla
const barre = b(0.565), limpia = b(0.6), ancl = b(0.64), fami = b(0.7);
const ESP = 158, ZON = (x, y) => { const v = (y - 156) / 24; return v < 0 || v > 1 ? 9 : Math.abs(x - 209 + v * 3) / (38 + v * 13) + Math.max(0, (hs(x >> 2, y >> 1, 21) - 0.5) * 0.12); };
// una corona de luz de 38 × 24 px: cinco puntas con su bola, la banda y las piedras; (cx, cy) el centro, u cuánto ha salido
const corona = (cx, cy, u, t) => { brillo(cx, cy, Math.round(38 * u), C.oro, 0.6 * u); const P = [[-18, 8], [-20, -6], [-10, 2], [-9, -9], [0, -1], [0, -13], [0, -13]], iz = [[-17, 9], [-19, -7], [-9, 1], [-8, -10], [-1, 0], [0, -14], [1, 0], [8, -10], [9, 1], [19, -7], [17, 9]];
  const g = (d) => iz.map(([x, y]) => [cx + (x + Math.sign(x) * d) * u, cy + (y + (y < 0 ? -d : d)) * u]); R.poligono(g(1.6), hex('#6a3a10')); R.poligono(g(0), (x, y) => ton([C.oroS, C.oro, C.oroL, hex('#fffbe0')], 2.3 - (y - cy) * 0.05 - (x - cx) * 0.05 + (Math.abs(((x - cx) + (y - cy) - t * 22) % 60) < 3 ? 2 : 0), x, y));
  if (u < 0.9) return; R.rect(cx - 17, cy + 5, cx + 17, cy + 10, hex('#6a3a10')); R.rect(cx - 16, cy + 6, cx + 16, cy + 9, C.oro); R.rect(cx - 16, cy + 6, cx + 16, cy + 6, hex('#fffbe0')); for (const [i, c] of [[-11, '#2aa8a0'], [0, '#e8403a'], [11, '#2aa8a0']]) { R.rect(cx + i - 2, cy + 6, cx + i + 2, cy + 9, hex(c)); R.pset(cx + i - 1, cy + 7, BL); }
  for (const [x, y] of [[-19, -8], [-8, -11], [0, -15], [8, -11], [19, -8]]) { R.disco(cx + x + 0.5, cy + y + 0.5, 2.6, hex('#6a3a10')); R.disco(cx + x + 0.5, cy + y + 0.5, 1.7, C.oroL); } if (Math.sin(t * 6) > 0) chispa(cx - 8, cy - 11, 4); else chispa(cx + 19, cy - 8, 4); };
const p9 = (t) => {
  const O = { encuadre: 'puerto', camara: 'cerca' }; T.hundido(R, t, O); const B = R.buf;
  // el buzo: entra alumbrando las columnas, baja al piso, barre la arena y luego apunta al ancla
  const ent = suave(tramo(t, P9 - 0.4, barre)), va = tramo(t, barre, limpia), fin = suave(tramo(t, ancl - 0.15, ancl + 0.35)), ba = va > 0 && va < 1 ? Math.sin(va * Math.PI * 4) * 9 : 0;
  const x = lerp(lerp(302, 242, ent), 212, va) + ba * 0.6, y = lerp(lerp(84, 137, ent), 130, fin), ang = lerp(lerp(Math.PI + 0.12, Math.PI - 1.05, ent), Math.PI + 0.12, fin), frente = lerp(262, 150, clamp(va * 1.1));
  // el piso: pulido y con reflejo donde ya ha pasado la mano; arena donde todavía no
  const pinta = () => T.a_buzoNada(R, EL.buzoCL, x, y, t, { dir: -1, cae: 0.12, sorpresa: t > limpia - 0.2 && t < ancl + 0.2, sonrisa: t > ancl + 0.3 });
  const cop = B.slice(); pinta(); const con = B.slice(); B.set(cop);
  for (let yy = 156; yy < 180; yy++) for (let xx = 140; xx < 286; xx++) { const z = ZON(xx, yy); if (z > 1.12) continue; const i = yy * 320 + xx, lim = frente + Math.sin(yy * 0.7 + t * 5) * 4;
    if (xx > lim && va > 0) { const off = Math.round(Math.sin(yy * 0.8 + t * 2.2) * 1.2), sy = Math.round(ESP - 6 - (yy - ESP) * 1.9), q = con[clamp(sy, 0, 179) * 320 + clamp(xx + off, 0, 319)], es = q !== cop[clamp(sy, 0, 179) * 320 + clamp(xx + off, 0, 319)], k = z > 0.94 ? 0.3 : 1; B[i] = es ? mz(cop[i], mz(q, hex('#bfeee6'), 0.1), 0.86 * k) : mz(cop[i], hex('#d8fbf4'), k * (0.3 + 0.16 * Math.max(0, Math.sin((xx + yy * 1.6) * 0.09 - t * 1.6)) ** 6 * 4)); }
    else if (z < 1 || by(xx, yy) < (1.12 - z) * 8) { const on = Math.sin(xx * 0.22 + yy * 0.9 + Math.sin(xx * 0.06) * 3); B[i] = ton(H('#5a7e78', '#7a9a88', '#a0b494', '#c8cca0', '#e4dcb0'), 2.3 + on * 0.8 + (hs(xx, yy, 22) - 0.5) * 1.1 - (z > 0.9 ? 1 : 0), xx, yy); } }
  if (va > 0.1) for (let k = 0; k < 4; k++) { const q = (t * 0.9 + k * 0.27) % 1, X = 188 + hs(k, Math.floor(t * 0.9 + k * 0.27), 7) * 66, Y = 160 + hs(k, Math.floor(t * 0.9 + k * 0.27), 8) * 16; if (X > frente + 6 && q < 0.6) chispa(X, Y, Math.round(1 + Math.sin(q / 0.6 * Math.PI) * 2.4)); }
  // la nube de arena que levanta la mano
  if (va > 0 && t < limpia + 0.8) for (let k = 0; k < 46; k++) { const q = ((t - barre) * 1.1 + hs(k, 1)) % 1, X = frente + 6 + (hs(k, 2) - 0.6) * 56 * q, Y = 164 + hs(k, 3) * 12 - q * (14 + hs(k, 4) * 22), r = 1 + q * 3; if (t - barre < q / 1.1) continue; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r && (1 - q) * 0.6 > by(Math.round(X + i), Math.round(Y + j))) R.pset(X + i, Y + j, k % 3 ? hex('#c8cca0') : hex('#a0b494')); }
  // la luz: primero las columnas, luego el piso, y en «anchors» el ancla
  T.a_linterna(R, x - 14, y + 5, ang, lerp(120, 170, fin), lerp(0.24, 0.3, fin), 0.62, t);
  if (fin > 0) { for (let k = 0; k < 5; k++) { const [X, Y] = [[60, 80], [104, 96], [88, 150], [134, 122], [48, 71]][k]; if (Math.sin(t * 5 + k * 1.7) > 0.45) chispa(X, Y, 3, C.oroL); } }
  // la corona de los suyos, dibujada en luz sobre el ancla
  const co = suave(tramo(t, fami, fami + 0.45)); if (co > 0) corona(92, Math.round(50 - 8 * co + Math.sin(t * 2) * 1.5), co, t);
  // Atom jala del ancla con una cuerda: ni se mueve; la cuerda se suelta y él sale rebotado
  const T0 = ancl + 0.5, T1 = b(0.735), ti = t > T0 && t < T1, sl = tramo(t, T1, T1 + 0.5), xt = t < T0 ? lerp(150, 159, tramo(t, ancl - 0.5, T0)) : 159 + (ti ? Math.sin(t * 24) * 1.4 + 3 * tramo(t, T0, T1) : 3) + sl * 8, nu = [117, 113], pA = () => atom(xt, 176, t, { s: 1.5, buzo: true, salto: Math.sin(sl * Math.PI) * 9, dir: -1, pose: ti ? 'senala' : sl > 0 && sl < 1 ? 'brazos' : t < T0 ? 'sostiene' : 'piensa', cara: ti || t < T0 ? 'normal' : 'sorpresa' }), pv = R.usar(R.BUF61 ??= R.nuevo()), A = pA(); R.usar(pv);
  { const [mx, my] = A.mano, fl = ti ? 0 : t < T0 ? 14 * (1 - tramo(t, ancl, T0)) : 0, sue = t > T1; const x0 = sue ? lerp(nu[0], mx - 16, tramo(t, T1, T1 + 0.25)) : nu[0], y0 = sue ? lerp(nu[1], 170, tramo(t, T1, T1 + 0.45)) : nu[1]; for (const q of [1, 0]) for (let k = 0; k <= 60; k++) { const u = k / 60, X = Math.round(lerp(x0, mx, u)), Y = Math.round(lerp(y0, my, u) + Math.sin(u * Math.PI) * (sue ? 5 : fl) + (ti ? Math.sin(t * 40 + k) * 0.5 : 0)); if (q) { R.rect(X - 1, Y - 1, X + 1, Y + 2, K); } else { R.pset(X, Y, k % 4 < 2 ? hex('#f0dca0') : hex('#c89a5a')); R.pset(X, Y + 1, hex('#a87a40')); } } if (!sue) { R.rect(nu[0] - 3, nu[1] - 2, nu[0] + 3, nu[1] + 3, K); R.rect(nu[0] - 2, nu[1] - 1, nu[0] + 2, nu[1] + 2, hex('#e8c880')); R.rect(nu[0] - 2, nu[1], nu[0] + 2, nu[1], hex('#a87a40')); } }
  pA();
  T.burbujas(R, A.centro[0], A.centro[1] - 12, t, tramo(t, T1, T1 + 1.2), 16);
  pinta();
  T.hundidoDelante(R, t, O);
};

// ── 10 ── la revelación: la línea de luz hasta la boca
const linea0 = b(0.914), llega = b(0.968);
const p10 = (t) => {
  const li = suave(tramo(t, linea0, llega)), entra = tramo(t, P10 + 0.2, P10 + 1.7) * 0.46, sale = tramo(t, llega - 0.05, llega + 0.75) * 0.46, O = { encuadre: 'boca', camara: 'general', linea: li, pez: t < llega - 0.05 ? (entra <= 0 ? 0.001 : Math.min(0.5, entra)) : 0.54 + sale };
  T.hundido(R, t, O);
  // dos buzos: uno recorre las piedras con su luz y el otro se vuelve hacia la boca
  const s = suave(tramo(t, P10 - 0.3, linea0 - 0.3)), vuelve = t > linea0 + 0.2, x = lerp(150, 92, s) + (vuelve ? 14 * suave(tramo(t, linea0 + 0.2, llega)) : 0), y = lerp(58, 84, s) - (vuelve ? 6 : 0), dr = vuelve ? 1 : -1;
  T.a_linterna(R, x + dr * 14, y + 5, vuelve ? 0.3 : Math.PI - 0.32 + 0.22 * Math.sin(t * 1.6), vuelve ? 90 : 84, 0.3, 0.6, t); T.a_buzoNada(R, EL.buzoCL, x, y, t, { dir: dr, cae: 0.2, sorpresa: vuelve });
  // Atom llega flotando a saltitos, mira el puerto y, cuando la luz le pasa por los pies, la sigue con la mano
  const [xa, an] = paseo(t, P10 - 0.4, P10 + 1.5, 86, 132), pas = t > linea0 + 0.35, bo = an ? Math.abs(Math.sin((t - P10) * 3.6)) * 7 : pas ? Math.sin(tramo(t, linea0 + 0.35, linea0 + 0.9) * Math.PI) * 12 : 0;
  atom(xa, 174, t, { s: 1.5, buzo: true, dir: an || pas ? 1 : -1, salto: bo, pose: an ? 'camina' : pas ? (t > llega ? 'brazos' : 'senala') : 'piensa', cara: pas ? (t > llega + 0.2 ? 'sonrisa' : 'sorpresa') : t > P10 + 1.5 ? 'sorpresa' : 'normal' });
  // la boca se enciende: rayos de oro que salen de ella y motas
  const f = tramo(t, llega - 0.05, llega + 0.3); if (f > 0) { const B = R.buf, kk = f * (0.8 + 0.2 * Math.sin(t * 5)); for (let y2 = 40; y2 < 176; y2++) for (let x2 = 120; x2 < 278; x2++) { const dx = x2 - 215, dy = y2 - 116, r = Math.hypot(dx, dy); if (r < 38 || r > 38 + 58 * f) continue; const g = Math.max(0, Math.sin(Math.atan2(dy, dx) * 9 + t * 0.7)) ** 3 * (1 - (r - 38) / (58 * f + 1)) * 0.5 * kk; if (g > by(x2, y2) * 0.3) B[y2 * 320 + x2] = mz(B[y2 * 320 + x2], C.oroL, g); } for (let k = 0; k < 9; k++) { const q = (t * 0.8 + hs(k, 5)) % 1, an2 = hs(k, 6) * 6.28; if (Math.sin(t * 6 + k) > 0) chispa(215 + Math.cos(an2) * (20 + q * 44), 112 + Math.sin(an2) * (16 + q * 34), 2, C.oroL); } }
  T.hundidoDelante(R, t, O);
};

T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10]], {
  cartela: '2022', año: (t) => (t < P4 ? 2022 : t < P5 ? null : t < P6 ? 2022 : 2025),
  efectos: [[pisa1, 'chof'], [pisa1 + 0.87, 'chof'], [abre1 + 0.2, 'interruptor'],
    [P2 + 0.6, 'pasos'], [P2 + 2.4, 'tic'], [P2 + 3.4, 'tic'],
    [arriba, 'boing'], [arriba + 0.55, 'chof'],
    [P4 + 1.1, 'toc'], [abre4 - 0.2, 'cerrojo'], [corre4, 'ola'], [mano4 + 0.1, 'palmada'],
    [para5, 'bip'], [choca5, 'golpecito'], [choca5 + 0.12, 'chof'],
    [cae6, 'chof'], [ball - 0.6, 'pasos'], [titan, 'pop'], [salta2, 'chof'],
    [P7 + 0.6, 'bip'], [mundo + 0.1, 'flash'], [mundo + 0.75, 'flash'],
    [P8 + 0.2, 'burbujas'], [pisos + 0.1, 'brillo'], [cae8 + 0.1, 'burbujas'],
    [barre + 0.1, 'whoosh'], [ancl, 'campana'], [b(0.735), 'burbujas'],
    [P10 + 1.3, 'burbujas'], [linea0, 'whoosh'], [llega, 'campana']] });
''')
