# Episodio 63, grupo 8: mz-kanab (frases 17 y 18). Once planos: del museo a la leyenda, y de la leyenda a Kanab.
E = {}
E['mz-kanab'] = ('Kanab', '''// MZ-KANAB (frases 17–18; marcas leyenda y pueblo). Once planos; la barra del año: 2026, nada (la leyenda), 1914, 1922 y 1924.
// 1. EL MUSEO, hoy: la barra brilla en su vitrina; Atom se sube a un banquito y pega la nariz al cristal, enfrente del niño; la gente pasa de largo;
// 2. LA LEYENDA, de noche: los cargadores suben la loma con el sol de oro en andas; se les cae un cascabel, rueda cuesta abajo y Atom, el último, lo caza;
// 3. la fila se deshace en polvo de oro («north») y del polvo sale un hombre en bicicleta («a man named Freddy Crystal»);
// 4. EL CAMINO, 1914: Crystal pedalea entre las rocas rojas; una liebre lo adelanta, se sienta a esperarlo y sale corriendo cuando él toca el timbre;
// 5. LA CALLE: entra en Kanab, la gente sale a mirar; el viento le quita la gorra, cae en una gallina y la gallina se la lleva, con el niño detrás;
// 6. EL PORCHE, 1922: Crystal vuelve con su mapa; Atom lo desenrolla empujando el rollo; los vecinos se inclinan todos a la vez y un niño se para de cabeza: lo mira al revés;
// 7. EL CAÑÓN: sube los escalones, hace palanca, la piedra cae y rueda, sale polvo viejo y estornuda: el sombrero le salta;
// 8. KANAB VACÍO: el último se va corriendo calle arriba con su pala; la mecedora se mueve sola y se cae la escoba («empty»);
// 9. EL CAMPAMENTO, al caer la noche: el vigía barre el valle con el catalejo, el niño lo imita con las manos, y los dos nos mandan callar;
// 10. GAG 4, LA MULTA: Atom abre la boca para decir la palabra; todos, el dedo en los labios; el multador ya la tenía escrita y se la planta en la cara;
// 11. LA PARTIDA, 1924: vuelcan la última carretilla y solo son piedras; Crystal cierra la maleta, se monta y se va por donde vino.''', r'''
// los instantes, en fracciones de la frase: a(s) y b(s) pasan un segundo de la voz medida a en('marca', fracción)
const a = (s) => en('leyenda', (s - 0.5) / 26.019), b = (s) => en('pueblo', (s - 26.919) / 27.925);
const P2 = a(4.98), P3 = a(11.36), P4 = a(17.2), P5 = a(21.68), P6 = b(26.8), P7 = b(32.38), P8 = b(39.4), P9 = b(42.95), P10 = b(46.5), P11 = b(50.54);
const lin = (t, x, y) => Math.max(0, Math.min(1, (t - x) / (y - x))), K = hex('#1c1216'), S1 = hex('#f6c290'), S2 = hex('#d48a5a'), PI = Math.PI, RD = Math.round;
const mez = (c, d, f) => { const q = (s) => RD(((c >>> s) & 255) * (1 - f) + ((d >>> s) & 255) * f); return (0xff000000 | (q(16) << 16) | (q(8) << 8) | q(0)) >>> 0; };
const tiñe = (x, y, c, f) => { x = RD(x); y = RD(y); if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, mez(R.pget(x, y), c, f)); };
const azar = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
const sombra = (x, y, rx, f = 0.42, ry = 1) => { for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) if ((i / rx) ** 2 + (j / (ry + 0.4)) ** 2 <= 1) tiñe(x + i, y + j, K, f); };
// un dibujo aparte: calco(f, cx, cy) lo pinta fuera de la pantalla y devuelve sus píxeles [dx, dy, color]; pega lo pone donde toque
const TMP = R.nuevo();
const calco = (f, cx, cy) => { TMP.fill(0); const antes = R.usar(TMP); f(); R.usar(antes); const P = []; for (let i = 0; i < 57600; i++) if (TMP[i]) P.push([i % 320 - cx, Math.floor(i / 320) - cy, TMP[i]]); return P; };
const pega = (P, x, y, o = {}) => { x = RD(x); y = RD(y); const d = o.dir ?? 1, z = o.boca ? -1 : 1; for (const [i, j, c] of P) R.pset(x + i * d, y + j * z, c); };
const filas = (F, x, y, d, pal) => { x = RD(x); y = RD(y); F.forEach((f, j) => { for (let i = 0; i < f.length; i++) { const c = pal[f[i]]; if (c) R.pset(x + d * (i - (f.length >> 1)), y - F.length + 1 + j, c); } }); };
// el sombrero de un personaje, suelto (lo que cambia entre llevarlo y no): su centro de abajo en (0, 0)
const suelto = (def) => { const con = calco(() => R.actor(def, 100, 100, 0, { quieto: true }), 107, 0), sin = new Map(calco(() => R.actor(def, 100, 100, 0, { quieto: true, tocado: false }), 107, 0).map(([i, j, c]) => [i + j * 999, c])), P = con.filter(([i, j, c]) => sin.get(i + j * 999) !== c), y1 = Math.max(...P.map((p) => p[1])); return P.map(([i, j, c]) => [i, j - y1, c]); };
const GORRA = suelto(EL.crystalMZ), FEDORA = suelto(EL.crystal22MZ);
const gira = (P, x, y, g) => { const c = Math.cos(g), s = Math.sin(g); for (const [i, j, k] of P) { const X = x + i * c - (j + 3) * s, Y = y + i * s + (j + 3) * c - 3; R.pset(RD(X), RD(Y), k); if (Math.abs(s) > 0.2) R.pset(RD(X + 0.5), RD(Y), k); } };
// un vecino que se inclina k px hacia donde mira (el cuerpo se dobla desde los pies)
const inclina = (def, x, suelo, t, o, k) => { if (Math.abs(k) < 0.6) return R.actor(def, x, suelo, t, o); for (const [i, j, c] of calco(() => R.actor(def, 100, 150, t, o), 100, 150)) { const u = Math.min(1.1, Math.max(0, -j) / 27); R.pset(RD(x + i + k * u * u), RD(suelo + j + Math.abs(k) * 0.32 * u), c); } };
// el dedo en los labios
const calla = (def, x, suelo, t, d, o = {}) => { const yC = suelo - def.altoCuerpo, yH = yC - def.altoCab, X = (i) => (d > 0 ? x + i : x + 14 - i); R.actor(def, x, suelo, t, { dir: d, ...o, sostiene: [X(15), yC] }); const bx = 11, by = yH + (def.bocaY ?? 9) - (o.salto ?? 0);
  // el índice, en el borde del puño (los otros dedos, recogidos), con su filo oscuro, que cruza la boca; y dos rayitas de «chis»
  for (let j = -2; j <= 7; j++) for (let i = -1; i <= 5; i++) { const dedo = j < 3, F = dedo ? 1 : 5; if (i > F || (j === 7 && (i === -1 || i === 5))) continue; const filo = i === -1 || i === F || j === -2 || j === 7 || (j === 3 && i > 1); R.pset(X(bx + i), by + j, filo ? K : (j > 5 || (j === 5 && i === 3)) && i > 0 ? S2 : S1); }
  if (Math.sin(t * 9) > -0.4) for (const [i, j] of [[17, -2], [18, -3], [19, -3], [17, 1], [18, 1], [19, 1], [20, 1], [17, 4], [18, 5], [19, 5]]) R.pset(X(i), by + j, hex('#fffbe8')); };
const destello = (x, y, u, r = 5) => { if (u <= 0 || u >= 1) return; const q = Math.sin(u * PI) * r; for (let i = 0; i <= q; i++) { const c = i < q * 0.5 ? hex('#fffdf0') : hex('#ffe07a'); for (const [m, n] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R.pset(RD(x + m * i), RD(y + n * i), c); if (i < q * 0.45) for (const [m, n] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) R.pset(RD(x + m * i), RD(y + n * i), hex('#ffe07a')); } };
const polvo = (x, y, u, n, o = {}) => { if (u <= 0 || u >= 1) return; for (let k = 0; k < n; k++) { const g = azar(k, 3) * PI * (o.abre ?? 1) + (o.desde ?? 0), L = (6 + azar(k, 4) * (o.lejos ?? 14)) * Math.sqrt(u), px = x + Math.cos(g) * L, py = y - Math.sin(g) * L * (o.alto ?? 0.6), r = 1 + azar(k, 5) * 2.4 * (0.5 + u); for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (Math.hypot(i, j) <= r) tiñe(px + i, py + j, j < 0 ? o.c ?? hex('#f4dcb0') : o.s ?? hex('#c89a68'), (1 - u) * 0.75); } };

// gira un dibujo suelto g radianes alrededor de (cx, cy) de su propio sistema, y lo deja en (x, y)
const rota = (P, x, y, g, cx = 0, cy = 0) => { const m = new Map(P.map(([i, j, c]) => [i + j * 999, c])), c = Math.cos(g), s = Math.sin(g); for (let j = -34; j <= 34; j++) for (let i = -34; i <= 34; i++) { const q = m.get(RD(cx + i * c + j * s) + RD(cy - i * s + j * c) * 999); if (q) R.pset(RD(x + i), RD(y + j), q); } };
// un animal hecho de cápsulas: [x0, y0, x1, y1, r, color, luz, sombra], con su contorno por fuera; (x, y) los pies, d hacia dónde mira, z el tamaño
const animal = (L, x, y, d, z = 1) => { for (const borde of [1, 0]) for (const [x0, y0, x1, y1, r0, c, l = c, o = c] of L) { const r = r0 * z + (borde ? 1 : 0), A = [x0 * z, y0 * z], B = [x1 * z, y1 * z], dx = B[0] - A[0], dy = B[1] - A[1], q = dx * dx + dy * dy || 1; for (let j = Math.floor(Math.min(A[1], B[1]) - r); j <= Math.max(A[1], B[1]) + r; j++) for (let i = Math.floor(Math.min(A[0], B[0]) - r); i <= Math.max(A[0], B[0]) + r; i++) { const u = Math.max(0, Math.min(1, ((i - A[0]) * dx + (j - A[1]) * dy) / q)), v = j - A[1] - dy * u; if (Math.hypot(i - A[0] - dx * u, v) <= r + 0.2) R.pset(RD(x) + i * d, RD(y) + j, borde ? K : v < -r * 0.35 ? l : v > r * 0.45 ? o : c); } } };

// ── 1 · el museo ──
const p1 = (t) => {
  const o = { encuadre: 'museo' }, sube = lin(t, 1.25, 1.6), nariz = tramo(t, 1.75, 2.1), ve = a(4.06);
  T.laboratorio(R, t, o);
  // la señora del fondo solo tiene ojos para la maqueta
  R.actor(EL.hoy2MZ, 268, 166, t, { dir: -1, dedo: Math.sin(t * 1.1) > 0.2, sonrisa: true, habla: Math.sin(t * 6) > 0.3 });
  R.actor(EL.hoy3MZ, RD(lerp(74, 40, lin(t, 0, 1.5))), 162, t, { dir: -1, anda: t < 1.5, dedo: t > 1.9 && t < 3.6, habla: t > 1.9 && Math.sin(t * 6) > 0 });
  T.laboratorioDelante(R, t, o);
  // el resplandor de la barra
  destello(136, 97, lin(t, a(0.66), a(1.3)), 7); destello(182, 99, lin(t, a(1.36), a(1.95)), 6); destello(160, 95, lin(t, ve, ve + 0.7), 8);
  // el banquito y Atom, que se sube y pega la nariz al cristal
  { const bx = 216, M = [hex('#5a3420'), hex('#8e5c34'), hex('#c08850')]; sombra(bx, 169, 11, 0.5); for (const i of [-8, 7]) { R.rect(bx + i - 1, 157, bx + i + 2, 168, K); R.rect(bx + i, 157, bx + i + 1, 167, M[1]); R.pset(bx + i, 160, M[2]); } R.rect(bx - 7, 163, bx + 7, 164, K); R.rect(bx - 11, 153, bx + 11, 157, K); R.rect(bx - 10, 154, bx + 10, 156, M[1]); R.rect(bx - 10, 154, bx + 10, 154, M[2]); for (let i = -8; i < 10; i += 5) R.pset(bx + i, 155, M[0]); R.base(bx - 10, 153, bx + 10, 168, 'el banquito'); }
  const cam = lin(t, 0, 1.25), ax = sube < 1 ? lerp(lerp(262, 232, cam), 217, sube) : lerp(217, 211, nariz), ay = sube < 1 ? 169 - (sube > 0 ? lerp(0, 16, sube) + Math.sin(sube * PI) * 9 : 0) : 153;
  if (sube <= 0) sombra(ax, 170, 7);
  // el vaho de su nariz en el cristal
  if (nariz >= 1) { const v = 0.5 + 0.5 * Math.sin((t - 2.1) * 3.2); for (let j = -7; j <= 7; j++) for (let i = -5; i <= 0; i++) if (Math.hypot(i / 5, j / 7) < 0.6 + v * 0.4 && (i + j) & 1) tiñe(201 + i, 144 + j, hex('#e8f4ff'), 0.5); }
  T.AT.atom(R, ax, ay, t, { dir: -1, pose: sube <= 0 ? 'camina' : sube < 1 ? 'brazos' : t > ve ? 'senala' : 'brazos', cara: t > ve - 0.2 ? 'sonrisa' : nariz >= 1 ? 'sorpresa' : 'normal' });
  // el que pasa de largo, con los ojos en el teléfono
  { const x = RD(lerp(10, 240, lin(t, 0, P2))), m = R.actor(EL.hoy1MZ, x, 177, t, { dir: 1, anda: true, sostiene: true }).mano; R.rect(m[0] - 1, m[1] - 5, m[0] + 3, m[1] + 1, K); R.rect(m[0], m[1] - 4, m[0] + 2, m[1], hex('#8adcf8')); R.pset(m[0] + 1, m[1] - 3, hex('#ffffff')); }
};

// ── 2 · la leyenda ──
const suelta = a(8.54), caza = a(9.56);
const p2 = (t) => {
  const o = { encuadre: 'cargadores', pasan: lin(t, P2 - 0.2, P3 + 0.2) }, g = T.norte(R, t, o), [ax, ay] = g.cola, ya = t >= caza;
  sombra(ax, ay + 1, 7, 0.5);
  const c = T.AT.atom(R, ax, ay, t, { dir: -1, pose: t > caza - 0.35 && t < caza + 0.9 ? 'sostiene' : 'camina', cara: ya && t < caza + 1.4 ? 'sonrisa' : t > suelta && !ya ? 'sorpresa' : 'normal' });
  // el bultito en su palo, al hombro
  { const y = c.centro[1] + 3, bo = Math.floor(t * 6) % 2; R.linea(ax - 5, y + 2, ax + 13, y - 7, K); R.linea(ax - 5, y + 1, ax + 13, y - 8, hex('#a8723c')); const bx = ax + 13, by = y - 3 + bo; R.disco(bx, by, 5.4, K); R.disco(bx, by, 4.4, hex('#c2412e')); R.disco(bx - 1, by - 1, 2.4, hex('#e8705a')); for (const [i, j] of [[-2, 1], [1, -2], [2, 2]]) R.pset(bx + i, by + j, hex('#ffe9b0')); R.rect(bx - 1, by - 7, bx + 1, by - 5, hex('#7e2420')); if (ya) { destello(bx + 1, by - 6, lin(t, caza + 0.9, caza + 1.6), 5); R.disco(bx + 2, by - 5, 1.6, hex('#ffe07a')); } }
  // el cascabel de oro que se cae de las andas y rueda cuesta abajo hasta él
  const u = lin(t, suelta, caza); if (u > 0 && t < caza + 0.9) { const x0 = g.sol[0] + 30, x = ya ? c.mano[0] : lerp(x0, ax - 9, u), y = ya ? c.mano[1] - 2 : u < 0.22 ? lerp(g.sol[1] + 24, g.sueloEn(x) - 2, (u / 0.22) ** 2) : g.sueloEn(x) - 2 - Math.abs(Math.sin((u - 0.22) / 0.78 * PI * 3)) * 9 * (1.1 - u); R.disco(x, y - 1, 5, K); R.disco(x, y - 1, 4, hex('#f6bc36')); R.disco(x - 1, y - 2, 2, hex('#ffe07a')); R.pset(RD(x) - 2, RD(y) - 3, hex('#fffdf0')); R.rect(RD(x) - 2, RD(y) + 1, RD(x) + 2, RD(y) + 1, hex('#7a4614')); destello(x, y - 1, (t * 2.4) % 1, 8); }
  T.norteDelante(R, t, o);
};

// ── 3 · del polvo sale un hombre en bicicleta ──
const barre = a(12.4), barrido = a(15.7), sale = a(13.85);
const p3 = (t) => {
  const o = { encuadre: 'polvo', deshace: lin(t, barre, barrido), paso: (t - P3) * 9 };
  T.norte(R, t, o);
  if (t > sale) { const x = 226 - (t - sale) * 35, v = (1 - lin(t, a(14.5), a(16.1))) * lin(t, sale - 0.1, sale + 0.35), nace = lin(t, sale, sale + 0.6); if (nace >= 1) T.j_bici(R, x, 150, t, { dir: -1, v: 40, actor: { sonrisa: t > a(16.62) } });
    // el polvo de oro que se le va soltando
    for (let k = 0; k < 70; k++) { const w = (t * 0.9 + azar(k, 1)) % 1, px = x + 10 + w * 46 + azar(k, 2) * 14, py = 150 - azar(k, 3) * 40 + Math.sin(w * 5 + k) * 4 - w * 8, f = (1 - w) * (0.35 + v * 0.65); if (f > 0.12) { tiñe(px, py, hex('#ffe07a'), f); if (f > 0.45) { tiñe(px + 1, py, hex('#f6bc36'), f); tiñe(px, py + 1, hex('#c47e1e'), f * 0.7); } } }
    for (const [cx, cy, c] of v > 0 ? calco(() => T.j_bici(R, 160, 150, t, { dir: -1, v: 40, polvo: false }), 160, 150) : []) if (cy < 0 && azar(cx * 7 + cy, 9) < (nace < 1 ? nace * nace : v)) R.pset(RD(x) + cx, 150 + cy, azar(cx, cy) > 0.5 ? hex('#ffe07a') : hex('#f6bc36')); }
  T.norteDelante(R, t, o);
};

// ── 4 · el camino y la liebre ──
const PELO = ['#c0905c', '#e4bc88', '#8e6238'].map((c) => hex(c)), CREMA = hex('#fff6e4'), ROSA = hex('#e8a08a');
const liebre = (x, y, d, t, z = 1) => { const g = t * 2.7 * PI * 2, s = Math.sin(g), c = Math.cos(g), al = 3 + 2.6 * c, e = 1.2 * s, P = (...q) => [...q, ...PELO];   // galopa: se estira y se encoge
  sombra(x, y + 1, RD(12 * z), 0.4); animal([[-15, -11 - al - e, -15, -11 - al - e, 1.8, CREMA], P(-9, -9 - al, -9 - 9 * s, -2 - (s > 0 ? 3 * s : 0) - al * 0.4, 1.6), P(8, -9 - al, 9 + 9 * s, -2 - (s > 0 ? 2 * s : 0) - al * 0.4, 1.4), P(9, -18 - al + e, 0, -21 - al + e, 1.5), P(-9, -10 - al - e, 6, -11 - al + e, 4.8), P(-10, -7 - al, -10 - 6 * s, -1 - al * 0.2, 2), P(10, -8 - al, 12 + 7 * s, -1 - al * 0.2, 1.4), P(12, -15 - al + e, 15, -14 - al + e, 3.4), [10, -19 - al + e, 3, -22 - al + e, 0.5, ROSA], [-4, -7.5 - al, 4, -8 - al, 1.2, hex('#ead2a8')]], x, y, d, z); const ex = RD(x + 14 * z * d), ey = RD(y + (-14.4 - al + e) * z); R.rect(Math.min(ex, ex - d), ey - 1, Math.max(ex, ex - d), ey, K); R.pset(ex + d, ey - 1, CREMA); R.pset(RD(x + 18.4 * z * d), RD(y + (-14 - al + e) * z), K); };
const sentada = (x, y, d, t, z = 1, alerta = 0) => { const o = Math.sin(t * 5) > 0.7 ? 1.4 : 0, P = (...q) => [...q, ...PELO], n = Math.sin(t * 11) > 0 ? 0.4 : 0;
  sombra(x, y + 1, RD(9 * z), 0.45); animal([[-7, -3, -7, -3, 2, CREMA], P(3, -21, 1 - o - alerta, -30, 1.6), P(0, -6, 2, -9, 5.6), P(3, -12, 4, -13, 4), P(6, -21, 7 + alerta, -31, 1.6), P(6, -10, 7, -1.6, 1.4), P(-3, -1.8, 4, -1.6, 1.6), P(5, -18, 8, -17, 3.6), [3, -22, 1 - o - alerta, -28, 0.4, ROSA], [6, -22, 7 + alerta, -29, 0.4, ROSA], [5, -10, 5, -7, 1.4, hex('#ead2a8')]], x, y, d, z); const ex = RD(x + 7 * z * d), ey = RD(y - 19 * z); R.rect(ex, ey - 1, ex, ey, K); R.pset(ex + d, ey - 1, CREMA); R.pset(RD(x + (11.4 + n) * z * d), RD(y - 17 * z), K); };
const pasa = a(17.94), sienta = a(19.36), timbre = a(20.2), huye = a(20.55);
const p4 = (t) => {
  const o = { encuadre: 'camino', desde: P4, v: 30, liebre: false }; T.kanab(R, t, o);
  const x = lerp(196, 150, lin(t, P4, P5)); T.j_bici(R, x, 156, t, { dir: -1, v: 46, actor: { sorpresa: t > pasa + 0.35 && t < sienta, sonrisa: t > sienta, habla: false } });
  // los aros del timbre
  for (const r0 of [0, 0.22, 0.44]) { const u = lin(t, timbre + r0, timbre + r0 + 0.5); if (u > 0 && u < 1) for (let g = 0; g < 24; g++) { const q = g / 24 * PI * 2; if (Math.cos(q) < 0.2) tiñe(x - 16 + Math.cos(q) * (4 + u * 11), 131 + Math.sin(q) * (4 + u * 9), hex('#fff6c0'), 1 - u * 0.6); } }
  T.kanabDelante(R, t, o);
  // la liebre: lo adelanta por el borde del camino, se sienta a esperarlo y sale disparada
  const SX = 62, SY = 172, h1 = lin(t, pasa, sienta), h2 = lin(t, huye, P5 + 0.1);
  if (h1 > 0 && (h1 < 1 || h2 > 0)) { const hx = h1 < 1 ? lerp(342, SX, h1) : lerp(SX, -60, h2 * h2 * 0.4 + h2 * 0.6); for (let k = 0; k < 4; k++) { const u = (t * 2.4 + k / 4) % 1; polvo(hx + 14 + u * 16, SY, 0.2 + u * 0.75, 5, { lejos: 6 }); } liebre(hx, SY, -1, t); }
  else if (h1 >= 1) sentada(SX, SY - (t > timbre && t < timbre + 0.2 ? 4 : 0), t > timbre - 0.55 && t < huye ? 1 : -1, t, 1, t > timbre ? 1.5 : 0);
};

// ── 5 · Kanab: la gorra y la gallina ──
const PLUMA = ['#fbf2e0', '#ffffff', '#d4bfa2'].map((c) => hex(c)), GRANA = hex('#d83a2e'), PICO = hex('#f0b030');
const gallina = (x, y, d, t, z, o = {}) => { const f = o.anda ? Math.sin(t * 16) : 0, p = o.pica ? 1 : 0, P = (...q) => [...q, ...PLUMA], cx = 7 + p * 4, cy = -18 + p * 12, b = Math.abs(f) * 1.2;
  sombra(x, y + 1, RD(8 * z), 0.45); for (const [i, s] of [[-2, 1], [3, -1]]) { const fx = x + (i + f * 3 * s) * z * d, fy = y - Math.max(0, f * s) * 2.4; R.linea(RD(x + i * z * d), RD(y - 5 * z), RD(fx), RD(fy), hex('#8a5a14')); R.linea(RD(x + i * z * d) + 1, RD(y - 5 * z), RD(fx) + 1, RD(fy), PICO); R.rect(Math.min(RD(fx), RD(fx + 3 * d)), RD(fy), Math.max(RD(fx), RD(fx + 3 * d)), RD(fy), PICO); }
  animal([P(-7, -12 - b, -12, -18 - b, 1.8), P(-6, -11 - b, -13, -14 - b, 1.7), P(-4, -9 - b, 3, -9 - b, 5), P(4, -12 - b, cx - 1, cy + 3 - b, 2.7), ...(o.gorra ? [] : [[cx - 1, cy - 4 - b, cx - 1, cy - 4 - b, 1.3, GRANA], [cx + 2, cy - 4 - b, cx + 2, cy - 4 - b, 1.3, GRANA]]), P(cx, cy - b, cx + 1, cy - b, 3), [cx + 4, cy + 0.6 - b, cx + 5.6, cy + 1 - b, 0.7, PICO], [cx + 3, cy + 4 - b, cx + 3, cy + 4.6 - b, 0.9, GRANA], P(-5, -9.5 - b, 0, -8 - b, 2.4)], x, y, d, z);
  const ex = RD(x + (cx + 1.4) * z * d), ey = RD(y + (cy - 0.6 - b) * z); R.rect(ex, ey, ex, ey + 1, K); return [x + (cx + 0.4) * z * d, y + (cy - 2.4 - b) * z]; };
const vuela = a(23.16), cae5 = a(24.44), llega = a(23.5);
const p5 = (t) => {
  const o = { encuadre: 'calle', salen: lin(t, P5 - 0.2, a(23.6)) }; T.kanab(R, t, o);
  // los vecinos que salen: la señora de la tienda, el viejo, el del peto
  R.actor(EL.kanab1MZ, RD(lerp(18, 40, lin(t, P5 + 0.2, a(22.7)))), 150, t, { dir: 1, anda: t > P5 + 0.2 && t < a(22.7), sorpresa: t > a(22.9) && t < a(23.9), dedo: t > a(24.6) && t < a(26), sonrisa: t > cae5 });
  R.actor(EL.kanab2MZ, RD(lerp(246, 226, lin(t, P5 + 0.1, a(22.9)))), 146, t, { dir: -1, anda: t > P5 + 0.1 && t < a(22.9), sonrisa: t > cae5, brazos: t > cae5 + 0.1 && t < cae5 + 0.9 });
  // la bicicleta viene del fondo: pequeña primero, a su tamaño cuando llega
  const q = tramo(t, P5 - 0.4, llega), y = lerp(112, 160, q), s = Math.min(1, (y - 88) / 72), x = lerp(212, 166, q ** 1.15), sinG = t > vuela, ac = { tocado: sinG ? false : undefined, sorpresa: t > vuela + 0.1 && t < cae5 + 0.5, sonrisa: t < vuela || t > cae5 + 0.5, dedo: t > cae5 + 0.5 && t < cae5 + 1.7 };
  if (s < 0.985) { const P = calco(() => T.j_bici(R, 160, 150, t, { dir: -1, v: 36, polvo: false, actor: ac }), 0, 0), m = new Map(P.filter(([, j]) => j < 150).map(([i, j, c]) => [i + j * 320, c])); sombra(x, y, RD(22 * s), 0.4); for (let Y = RD(y - 50 * s); Y <= y; Y++) for (let X = RD(x - 30 * s); X <= x + 30 * s; X++) { const c = m.get(RD(160 + (X - x) / s) + RD(149 + (Y - y) / s) * 320); if (c) R.pset(X, Y, c); } polvo(x + 14 * s, y, (t * 1.6) % 1, 7, { lejos: 10 * s }); }
  else T.j_bici(R, x, 160, t, { dir: -1, anda: t < llega + 0.1, rueda: t < llega + 0.1 ? undefined : 2.4, actor: ac });
  T.kanabDelante(R, t, o);
  // la gallina: picotea, le cae la gorra y se la lleva muy digna; el niño, detrás
  const corre = lin(t, cae5 + 0.55, P6 + 0.5), gx = 122 - corre * 128, gy = 175, an = corre > 0 && corre < 1;
  { const nx = lerp(196, 40, lin(t, cae5 + 0.2, P6 + 0.6)); if (t > cae5 + 0.2) R.actor(EL.kanabNinoMZ, RD(nx), 172, t, { dir: -1, anda: true, brazos: true, sonrisa: true }); else R.actor(EL.kanabNinoMZ, 196, 172, t, { dir: -1, sorpresa: t > vuela, dedo: t > vuela }); }
  const cg = gallina(gx, gy, -1, t, 0.95, { anda: an, pica: t < vuela && Math.sin(t * 5) > 0, gorra: t > cae5 });
  const hu = lin(t, vuela, cae5); if (hu > 0) { if (hu < 1) { const hx = lerp(x - 7, cg[0], hu) - Math.sin(hu * PI) * 8, hy = lerp(121, cg[1] + 1, hu * hu) - Math.sin(hu * PI) * 26; gira(GORRA, hx, hy, Math.sin(hu * 9) * 0.9); for (let k = 0; k < 5; k++) tiñe(hx + 10 + k * 3, hy - 2 + Math.sin(k + t * 9) * 2, hex('#fff6e4'), 0.6 - k * 0.1); } else pega(GORRA, cg[0], cg[1] + 1 + (t < cae5 + 0.15 ? 2 : 0), { dir: -1 }); }
};

// ── 6 · el mapa ──
const abre0 = b(27.9), abre1 = b(29.3), todos = b(30.5), voltea = b(31.05), ALTO_N = EL.kanabNinoMZ.altoCuerpo + EL.kanabNinoMZ.altoCab + 1;
const p6 = (t) => {
  const o = { encuadre: 'porche', abre: tramo(t, abre0, abre1) }; T.kanab(R, t, o);
  const k = tramo(t, todos, todos + 0.35) * 9;
  R.actor(EL.crystal22MZ, 163, 140, t, { dir: t < abre1 ? 1 : Math.sin(t * 1.7) > 0 ? 1 : -1, habla: t > abre1 && Math.sin(t * 9) > 0, dedo: t > b(29.32) && t < b(30.4), sonrisa: t > todos, brazos: t > todos + 0.4 && t < todos + 1.3 });
  const v = (def, x, d, i, suelo = 160) => inclina(def, x, suelo, t, { dir: d, sorpresa: t > todos + 0.15 && t < todos + 1, habla: t < abre0 && Math.sin(t * 7 + i) > 0.2, sonrisa: t > todos + 1 }, k * d);
  v(EL.kanab4MZ, 134, 1, 2, 140); v(EL.kanab2MZ, 80, 1, 0); v(EL.kanab1MZ, 236, -1, 1); v(EL.kanab3MZ, 262, -1, 3);
  T.kanabDelante(R, t, o);
  // Atom, encima de la mesa, empuja el rollo para abrirlo
  const u = o.abre, ax = lerp(131, 212, u), an = u > 0 && u < 1; sombra(ax, 149, 6, 0.4); T.AT.atom(R, ax, 148, t, { dir: u < 1 ? 1 : -1, pose: an ? (Math.floor(t * 8) % 2 ? 'sostiene' : 'camina') : t > b(31.18) ? 'senala' : 'quieto', cara: t > todos ? 'sorpresa' : u >= 1 ? 'sonrisa' : 'normal' });
  if (t > b(31.18)) destello(190, 151, (t * 1.3) % 1, 6);
  // el niño llega corriendo y se para de cabeza para verlo del derecho: lo mira al revés
  { const c = lin(t, abre1, voltea - 0.1), g = lin(t, voltea, voltea + 0.35), x = 107, s = 171; if (g <= 0) { const nx = RD(lerp(28, x - 7, c)); sombra(nx + 7, s + 1, 8, 0.45); R.actor(EL.kanabNinoMZ, nx, s, t, { dir: 1, anda: c < 1, sonrisa: true, brazos: c >= 1 }); } else { const w = g >= 1 ? Math.sin((t - voltea) * 7) * 0.1 : 0, P = calco(() => R.actor(EL.kanabNinoMZ, 100, 100, t, { dir: -1, brazos: true, anda: g >= 1, quieto: true, sonrisa: g >= 1, sorpresa: g < 1 }), 107, 100); sombra(x, s + 1, 8, 0.45); rota(P, x, s - ALTO_N / 2 - Math.sin(g * PI) * 7, PI * g + w, 0, -ALTO_N / 2); } }
};

// ── 7 · el túnel tapado ──
const PASOS = [[P7 - 0.2, 26, 160], [b(33.4), 62, 158], [b(33.72), 81, 155], [b(34.04), 100, 152], [b(34.36), 119, 149], [b(34.7), 137, 146]];
const palanca = b(35.6), salta = b(37.06), achis = b(38.56);
const p7 = (t) => {
  const ca = t < salta ? 0.16 * lin(t, b(35.9), salta) : 0.16 + 0.3 * lin(t, salta, salta + 0.85) + 0.12 * lin(t, salta + 0.85, P8 + 0.4), o = { encuadre: 'tapia', cae: ca }; T.canon(R, t, o);
  // Crystal: por los peldaños, a la palanca y al estornudo
  let n = 0; while (n < 4 && t > PASOS[n + 1][0]) n++; const [t0, x0, y0] = PASOS[n], [t1, x1, y1] = PASOS[n + 1], u = lin(t, t0, t1), sube = t < PASOS[5][0], cx = lerp(x0, x1, u), sy = RD(lerp(y0, y1, n ? Math.min(1, u * 2) : u) - (n && u < 1 ? Math.sin(u * PI) * 3 : 0));
  const tira = t > palanca && t < salta ? Math.sin((t - palanca) * 7) * 2 - 1 : 0, atras = t > salta ? -5 * lin(t, salta, salta + 0.2) : 0, coge = lin(t, b(38.0), achis - 0.05), es = lin(t, achis, achis + 0.5), X = RD(cx - 7 + tira + atras - (coge > 0 && es <= 0 ? 2 : 0) + (es > 0 && es < 1 ? 5 * Math.sin(es * PI) : 0)), jala = t > palanca && t < salta + 0.25;
  const m = R.actor(EL.crystal22MZ, X, sy, t, { dir: 1, anda: sube, sostiene: !sube && t < salta + 0.5 ? [X + 22, sy - 14] : sube, sorpresa: (t > b(34.84) && t < palanca) || (t > salta && t < b(38.0)), enfado: jala && t < salta, triste: coge > 0 && es <= 0, habla: es > 0 && es < 1, tocado: t > achis && t < achis + 0.55 ? false : undefined, salto: t > salta && t < salta + 0.3 ? RD(Math.sin(lin(t, salta, salta + 0.3) * PI) * 4) : 0 }).mano;
  // la barra de hierro con la que hace palanca
  if (t < salta + 0.6) { const [px, py] = !sube && t > b(34.9) ? [161, 117 + tira * 0.4] : [m[0] + 11, m[1] - 13], q = t > salta ? lin(t, salta, salta + 0.6) : 0, ex = lerp(px, m[0] + 16, q), ey = lerp(py, m[1] + 10, q), bx = m[0] - (ex - m[0]) * 0.35, by = m[1] - (ey - m[1]) * 0.35; for (const [i, j] of [[0, -1], [0, 1], [1, 0], [-1, 0]]) R.linea(RD(bx + i), RD(by + j), RD(ex + i), RD(ey + j), K); R.linea(RD(bx), RD(by), RD(ex), RD(ey), hex('#c8ccd8')); R.disco(m[0], m[1], 1.6, S1); }
  // el estornudo: el sombrero salta y el polvo sale despedido
  if (es > 0) { const hu = lin(t, achis, achis + 0.55); if (hu < 1) pega(FEDORA, X + 7, sy - 21 - Math.sin(hu * PI) * 15); for (const [q, n] of [[0, 20], [0.12, 14]]) polvo(X + 16, sy - 15, lin(t, achis + q, achis + q + 0.62), n, { lejos: 38, alto: 0.9, abre: 0.42, desde: -0.5, c: hex('#ffffff'), s: hex('#a8bccc') }); }
  // Atom, abajo, con el farol: la piedra le rueda a los pies
  const sa = lin(t, salta + 0.45, salta + 0.8), sx = 204 + 8 * sa, A = T.AT.atom(R, sx, 167 - Math.sin(sa * PI) * 7, t, { dir: -1, pose: t > salta + 0.8 ? 'brazos' : 'sostiene', cara: t > salta && t < salta + 1.2 ? 'sorpresa' : t > achis ? 'sonrisa' : 'normal' }); sombra(sx, 168, 7, 0.35);
  { const [fx, fy] = [RD(A.mano[0]) - 1, RD(A.mano[1]) + 2]; R.rect(fx - 3, fy, fx + 3, fy + 8, K); R.rect(fx - 2, fy + 2, fx + 2, fy + 6, hex('#ffd34a')); R.rect(fx - 1, fy + 3, fx + 1, fy + 5, Math.sin(t * 13) > 0 ? hex('#fffbe0') : hex('#ffe890')); R.rect(fx - 2, fy + 1, fx + 2, fy + 1, hex('#b8442e')); R.rect(fx - 2, fy + 7, fx + 2, fy + 7, hex('#b8442e')); R.linea(fx - 2, fy - 1, fx, fy - 3, K); R.linea(fx + 2, fy - 1, fx, fy - 3, K); }
  T.canonDelante(R, t, o);
};

// ── 8 · el pueblo vacío ──
const caeE = b(41.6);
const p8 = (t) => {
  const o = { encuadre: 'vacio', escoba: tramo(t, caeE - 0.45, caeE), mece: 1 + 0.6 * (1 - lin(t, P8, P9)), rueda: lerp(0.47, 0.85, lin(t, P8, P9)) - t * 0.13 }; T.kanab(R, t, o);
  // el último del pueblo se va corriendo calle arriba, hacia el cañón, con la pala al hombro: cada vez más pequeño
  const u = lin(t, P8 - 0.2, b(41.75)); if (u < 1) { const y = lerp(148, 90, 1 - Math.pow(1 - u, 1.25)), s = Math.max(0.14, (y - 80) / 64), x = lerp(98, 150, 1 - Math.pow(1 - u, 1.5)) + Math.sin(t * 5) * 2 * s;
    const P = calco(() => { const m = R.actor(EL.kanab2MZ, 100, 150, t * 1.8, { dir: 1, anda: true, sostiene: [116, 138] }).mano; R.linea(m[0] + 8, m[1] + 6, m[0] - 20, m[1] - 9, K); R.linea(m[0] + 8, m[1] + 5, m[0] - 20, m[1] - 10, hex('#c08a48')); R.linea(m[0] + 8, m[1] + 4, m[0] - 20, m[1] - 11, K); R.poligono([[m[0] - 18, m[1] - 15], [m[0] - 27, m[1] - 18], [m[0] - 30, m[1] - 12], [m[0] - 21, m[1] - 6]], K); R.poligono([[m[0] - 19, m[1] - 13], [m[0] - 27, m[1] - 16], [m[0] - 28, m[1] - 12], [m[0] - 21, m[1] - 8]], hex('#b8c0d0')); }, 107, 150), M = new Map(P.map(([i, j, c]) => [i + j * 999, c]));
    sombra(x, y, Math.max(1, RD(8 * s)), 0.4); for (let k = 0; k < 3; k++) polvo(x - (6 + k * 7) * s, y, (t * 1.8 + k / 3) % 1, RD(6 * s), { lejos: 8 * s });
    for (let j = RD(-46 * s); j <= 0; j++) for (let i = RD(-34 * s); i <= 26 * s; i++) { const c = M.get(RD(i / s) + RD(j / s) * 999); if (c) R.pset(RD(x) + i, RD(y) + j, c); } }
  T.kanabDelante(R, t, o);
};

// ── 9 · el campamento ──
const p9 = (t) => {
  const o = { encuadre: 'tiendas' }; T.canon(R, t, o);
  const calló = t > b(45.55), d = t > b(43.9) && t < b(44.8) ? -1 : 1, x = 54, s = 151, yH = s - EL.kanab2MZ.altoCuerpo - EL.kanab2MZ.altoCab, X = (i) => (d > 0 ? x + i : x + 14 - i), inc = Math.sin(t * 1.9) * 1.6;
  const tubo = (Q) => { for (let i = 0; i < 19; i++) { const g = i < 7 ? 1.2 : i < 12 ? 2 : 2.8, [cx, cy] = Q(i); for (let j = -4; j <= 4; j++) if (Math.abs(j) <= g + 0.9) { const c = Math.abs(j) > g || i === 0 || i === 18 ? K : i === 6 || i === 11 || i === 17 ? hex('#ffd34a') : j < 0 ? hex('#f4f8ff') : hex('#8ea0ba'); R.pset(RD(cx[0]), RD(cy + j), c); } } };
  sombra(x + 7, s + 1, 9, 0.5);
  if (!calló) { R.actor(EL.kanab2MZ, x, s, t, { dir: d, sostiene: [X(23), yH + 7] }); tubo((i) => [[X(12 + i)], yH + 5 - i * (0.14 + inc * 0.05)]); destello(X(31), yH + 2 - inc, (t * 0.9) % 1, 6); }
  else { const h0 = lin(t, b(45.55), b(45.55) + 0.24); calla(EL.kanab2MZ, x, s, t, 1, { enfado: true, salto: h0 < 1 ? RD(Math.sin(h0 * PI) * 4) : 0 }); R.rect(x - 3, s - 13, x + 1, s - 2, K); R.rect(x - 2, s - 12, x, s - 3, hex('#8ea0ba')); R.rect(x - 2, s - 12, x - 2, s - 3, hex('#f4f8ff')); for (const j of [-12, -8, -4]) R.rect(x - 2, s + j, x, s + j, hex('#ffd34a')); R.disco(x, s - 8, 1.8, K); R.disco(x, s - 8, 1, S1); }
  { const nx = 26, ns = 153, D = EL.kanabNinoMZ, y0 = ns - D.altoCuerpo - D.altoCab, tarde = t > b(45.85); sombra(nx + 7, ns + 1, 8, 0.5); if (tarde) calla(D, nx, ns, t, 1, { enfado: true }); else { R.actor(D, nx, ns, t, { dir: d, sonrisa: true }); for (const i of [9, 13]) { const q = d > 0 ? nx + i : nx + 14 - i; R.disco(q, y0 + 6, 2.4, K); R.disco(q, y0 + 6, 1.5, S1); R.pset(q, y0 + 6, K); } } }
  T.canonDelante(R, t, o);
};

// ── 10 · la multa ──
const boca = b(47.66), palabra = b(48.1), multa = b(49.3);
const papel = (x, y, o = {}) => { x = RD(x); y = RD(y); const z = o.z ?? 0, w = RD(13 + 7 * z), h = RD(17 + 10 * z), L = o.lineas ?? 1, n = z > 0.5 ? 6 : 4; R.rect(x - 1, y - 1, x + w, y + h, K); R.rect(x, y, x + w - 1, y + h - 1, hex('#fff8e2')); R.rect(x + w - 1, y + 2, x + w - 1, y + h - 1, hex('#d8c8a0')); R.rect(x, y + h - 1, x + w - 1, y + h - 1, hex('#d8c8a0')); R.rect(x, y, x + w - 1, y + 2, hex('#d83a2e')); R.rect(x, y, x + w - 1, y, hex('#f47a5e'));
  for (let k = 0; k < n; k++) { const f = Math.max(0, Math.min(1, L * n - k)); if (f > 0) for (let i = 0; i < (w - 5) * f * (k === n - 1 ? 0.5 : 1); i++) R.pset(x + 2 + i, y + 5 + k * (z > 0.5 ? 3 : 2) + (i % 3 === 1 ? 1 : 0), hex('#5a6078')); }
  if (L >= 1) { const q = 3 + 1.4 * z, X = x + w - 5 - z, Y = y + h - 5 - z; for (let g = 0; g < 8; g++) R.disco(X + Math.cos(g * PI / 4) * q, Y + Math.sin(g * PI / 4) * q, 0.8, hex('#a8241e')); R.disco(X, Y, q - 0.4, hex('#d83a2e')); R.disco(X - 0.8, Y - 0.8, q * 0.35, hex('#ff9a8a')); } };
const p10 = (t) => {
  const o = { encuadre: 'tiendas', camara: 'cerca' }; T.canon(R, t, o);
  const V = [[EL.kanab1MZ, 60, 1], [EL.kanab3MZ, 98, 1], [EL.kanab2MZ, 232, -1], [EL.kanab4MZ, 268, -1]], shh = t > palabra;
  V.forEach(([d, x, dir], k) => { sombra(x + 7, 163, 8); const en1 = palabra + k * 0.05; if (t > en1 && t < b(50.0)) calla(d, x, 162, t, dir, { enfado: true, salto: t < en1 + 0.24 ? RD(Math.sin(lin(t, en1, en1 + 0.24) * PI) * 4) : 0 }); else R.actor(d, x, 162, t, { dir, habla: !shh && Math.sin(t * 7 + k * 2) > 0, sonrisa: true, dedo: !shh && k === 2 && t < boca }); });
  // Atom, junto al fuego, coge aire para decirlo
  const pega1 = lin(t, multa, multa + 0.12), baja = lin(t, multa + 0.45, multa + 0.75), coge = lin(t, boca, palabra);
  sombra(173, 165, 8); const A = T.AT.atom(R, 173, 164 - (coge > 0 && coge < 1 ? RD(Math.sin(coge * PI) * 3) : 0), t, { dir: shh ? -1 : 1, pose: baja > 0 ? 'sostiene' : t > boca && !shh ? 'brazos' : 'quieto', cara: baja > 0 ? 'triste' : t > boca ? 'sorpresa' : 'sonrisa' });
  // el multador llega corriendo, y ya la trae a medio escribir
  const v = lin(t, b(46.9), b(47.85)), mx = RD(lerp(-22, 119, v)), an = v < 1; sombra(mx + 7, 165, 8); const m = R.actor(EL.multadorMZ, mx, 164, t, { dir: 1, anda: an, sostiene: true, enfado: t > palabra && t < multa, sonrisa: t > multa + 0.2 }).mano;
  if (an) for (let k = 0; k < 3; k++) polvo(mx - 4 - k * 7, 164, (t * 2 + k / 3) % 1, 5, { lejos: 6 });
  if (t < multa) { papel(m[0] - 2, m[1] - 13, { lineas: lin(t, b(46.9), multa - 0.25) }); const f = Math.sin(t * 24), lx = m[0] + 4 + f * 3, ly = m[1] - 5 + Math.sin(t * 5) * 3; R.linea(RD(lx), RD(ly), RD(lx + 6), RD(ly - 8), K); R.linea(RD(lx + 1), RD(ly), RD(lx + 7), RD(ly - 8), hex('#f0b030')); R.pset(RD(lx), RD(ly), hex('#ffffff')); }
  else { R.disco(m[0], m[1], 1.6, S1); const [cx, cy] = A.centro; papel(lerp(lerp(m[0], cx - 11, pega1), cx - 29, baja), lerp(lerp(m[1] - 13, cy - 14, pega1), 137, baja) + (baja >= 1 ? RD(Math.sin(t * 3) * 0.6) : 0), { z: tramo(t, multa, multa + 0.2) }); if (baja > 0) R.disco(A.mano[0], A.mano[1] + 1, 1.5, hex('#ffffff')); }
  T.canonDelante(R, t, o);
};

// ── 11 · se va por donde vino ──
const cierra = b(51.4), vuelca = b(51.8), monta = b(53.0), parte = b(53.45);
const maleta = (x, y, ab) => { x = RD(x); y = RD(y); const C1 = hex('#a8602e'), C2 = hex('#d89050'), C3 = hex('#6a3418'); R.rect(x - 9, y - 9, x + 9, y, K); R.rect(x - 8, y - 8, x + 8, y - 1, C1); R.rect(x - 8, y - 8, x + 8, y - 8, C2); for (const i of [-5, 4]) { R.rect(x + i, y - 8, x + i + 1, y - 1, C3); R.pset(x + i, y - 5, hex('#f6bc36')); }
  if (ab > 0.02) { const g = ab * 1.3, c = Math.cos(g), s = Math.sin(g), P = (u, v) => [x + 9 - u * c - v * s, y - 9 - u * s + v * c]; R.poligono([P(0, 1), P(18, 1), P(18, -3), P(0, -3)], K); R.poligono([P(1, 0), P(17, 0), P(17, -2), P(1, -2)], C2); R.rect(x - 7, y - 11, x + 5, y - 9, hex('#f4ead4')); R.rect(x - 4, y - 12, x + 1, y - 10, hex('#4a7a9a')); } else { R.rect(x - 9, y - 11, x + 9, y - 9, K); R.rect(x - 8, y - 11, x + 8, y - 10, C2); R.rect(x - 2, y - 13, x + 2, y - 12, K); } };
const PIEDRA = [['#3a2432', '#6e505a', '#9a7a7c', '#c4a49c', '#ecccb8'], ['#3a2432', '#7a3a34', '#b05a44', '#d88460', '#f4b48c']].map((L) => L.map((c) => hex(c)));
const piedra = (x, y, r, k, g = 0) => { const P = PIEDRA[k % 4 === 1 ? 1 : 0]; for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const d = Math.hypot(i, j), q = Math.atan2(j, i) + g, R0 = r * (0.88 + 0.16 * Math.sin(q * 3 + k) + 0.1 * Math.sin(q * 5 + k * 2)); if (d > R0 + 1) continue; const l = (-i - j * 1.3) / (r * 1.7); R.pset(RD(x) + i, RD(y) + j, d > R0 ? P[0] : l > 0.42 ? P[4] : l > 0.05 ? P[3] : l > -0.4 ? P[2] : P[1]); } };
const p11 = (t) => {
  const o = { encuadre: 'partida' }; T.canon(R, t, o);
  // arriba, en la escombrera: la última carretilla; solo son piedras
  const ang = tramo(t, vuelca - 0.35, vuelca + 0.1) * 0.95, hx = 222, hs = 99, tr = t > vuelca + 0.7;
  { const m = R.actor(EL.kanab4MZ, hx, hs, t, { dir: -1, sostiene: !tr, triste: tr, brazos: tr && t < vuelca + 1.7 }).mano, ex = 204, ey = 100, c = Math.cos(-ang), s = Math.sin(-ang), P = (u, v) => [ex + u * c - v * s, ey - 4 + u * s + v * c]; const M = hex('#8e5c34'), M2 = hex('#c08850'); const pol = (L, k) => R.poligono(L.map(([u, v]) => P(u, v)), k);
    pol([[-5, -12], [16, -11], [12, -1], [-1, -1]], K); pol([[-4, -11], [15, -10], [11, -2], [0, -2]], M); pol([[-4, -11], [15, -10], [15, -9], [-4, -10]], M2); { const [a1, b1] = P(11, -3), [a2, b2] = P(21, -6); R.linea(RD(a1), RD(b1), RD(a2), RD(b2), K); R.linea(RD(a1), RD(b1) - 1, RD(a2), RD(b2) - 1, M2); } R.disco(ex, ey - 3, 3.6, K); R.disco(ex, ey - 3, 2.2, hex('#a8a0ac')); R.pset(ex, ey - 3, K); if (t < vuelca) for (const [i, j] of [[1, -13], [6, -14], [11, -12]]) { const [q, w] = P(i, j); piedra(q, w, 2.8, i); } }
  // las piedras saltan por la ladera, cada una por su lado, y se quedan entre las otras
  for (let k = 0; k < 14; k++) { const t0 = vuelca + azar(k, 7) * 0.5, u = lin(t, t0, t0 + 1.1 + azar(k, 8) * 0.8); if (u <= 0) continue; const x = lerp(200, 160 + k * 4.2, u), cae = Math.pow(Math.max(0, 1 - Math.abs((x - 226) / 54)), 0.86) * 56, base = Math.min(154, 151 - cae + (8 + azar(k, 2) * 40) * u), y = base - 2 - Math.abs(Math.sin(u * PI * (2 + k % 3))) * 15 * (1 - u * 0.8), r = 2.6 + azar(k, 3) * 1.8; if (u >= 1) sombra(x + 1, y + r, 4, 0.4); piedra(x, y, r, k, u < 1 ? u * -14 : k); if (u < 1 && u > 0.15) polvo(x + 2, base, (t * 2.6 + azar(k, 5)) % 1, 3, { lejos: 5, c: hex('#f4c8a8'), s: hex('#c88870') }); }
  // Crystal: cierra la maleta en la parrilla, mira atrás, se monta y se va
  const mo = lin(t, monta, monta + 0.35), va = Math.max(0, t - parte), bx = 74 - (va < 0.5 ? va * va * 60 : 15 + (va - 0.5) * 62), ab = 1 - tramo(t, cierra - 0.5, cierra);
  if (mo < 1) { T.j_bici(R, bx, 160, t, { dir: -1, anda: false, sinJinete: true, pata: true, carga: false }); maleta(92, 139, ab); R.base(52, 128, 98, 160, 'la bicicleta');
    const e = tramo(t, monta, monta + 0.35), X = RD(lerp(98, 74, e)), Y = 160; if (mo <= 0) sombra(106, 161, 8); R.actor(EL.crystal22MZ, X, Y, t, { dir: t > cierra + 0.35 && t < b(52.75) ? 1 : -1, sostiene: t < cierra + 0.15 ? [97, lerp(121, 131, 1 - ab)] : false, triste: t > vuelca + 0.4, sorpresa: t > cierra + 0.35 && t < vuelca + 0.4, salto: mo > 0 ? RD(Math.sin(mo * PI * 0.75) * 24) : 0 }); }
  else { T.j_bici(R, bx, 160, t, { dir: -1, jinete: EL.crystal22MZ, carga: false, anda: va > 0, v: 62, actor: { triste: true } }); maleta(bx + 18, 139, 0); }
  // Atom le dice adiós
  sombra(168, 156, 7, 0.4); T.AT.atom(R, 168, 155, t, { dir: -1, pose: t > parte ? 'saluda' : t > vuelca + 0.6 && t < monta ? 'piensa' : 'quieto', cara: t > vuelca + 0.4 ? 'triste' : 'normal' });
  T.canonDelante(R, t, o);
};

const efectos = [[a(0.66), 'brillo'], [1.4, 'golpecito'], [P2 + 0.3, 'pasos'], [suelta, 'tic'], [caza, 'pop'], [barre, 'viento'], [sale, 'brillo'], [pasa, 'whoosh'], [timbre, 'timbre'], [P5 + 0.5, 'puerta'], [vuela, 'viento'], [cae5, 'boing'], [cae5 + 1, 'oca'],
  [abre0 + 0.1, 'papel'], [todos, 'publico'], [voltea, 'boing'], [P7 + 0.4, 'pasos'], [palanca + 0.1, 'toc'], [salta + 0.45, 'golpecito'], [achis, 'vapor'], [P8 + 0.2, 'pasos'], [caeE, 'golpecito'], [P9 + 0.4, 'carro'], [palabra, 'aviso'], [b(47.2), 'lapiz'], [multa, 'papel'], [cierra, 'cerrojo'], [vuelca, 'avalancha'], [parte + 0.2, 'timbre']];
const año = (t) => (t < P2 ? 2026 : t < a(14.14) ? null : t < P6 ? 1914 : t < P11 ? 1922 : 1924);
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11]], { efectos, año });
''')
