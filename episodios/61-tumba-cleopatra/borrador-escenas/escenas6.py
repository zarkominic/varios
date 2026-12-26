E = {}

COMUN = r'''
const K = T.C.k, ri = Math.round, clamp = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v)), suave = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
const li = (t, p, q) => clamp((t - p) / (q - p)), sv = (t, p, q) => suave(li(t, p, q)), entre = (t, p, q) => t >= p && t < q;
const mz = (p, q, u) => { u = clamp(u); const f = (d) => Math.round(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const H = (...v) => v.map((q) => hex(q)), ORO = H('#8a5a1a', '#d89a30', '#ffd860', '#fff6c0'), CREMA = H('#fbf0cc', '#e0c890', '#b08a50');
const golpe = (t, e, d = 0.3) => { const u = (t - e) / d; return u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0; };
// la sombra de contacto, pegada a los pies: (x, y), el centro y el suelo
const sombra = (x, y, w = 8, al = 0) => { x = ri(x); y = ri(y); const n = w * (1 - Math.min(0.5, al * 0.02)); for (let j = -1; j <= 1; j++) for (let i = -Math.ceil(n); i <= n; i++) if ((i / n) ** 2 + j * j * 0.45 < 1) R.pset(x + i, y + j, mz(R.pget(x + i, y + j), K, 0.36)); };
const act = (def, x, y, t, o = {}) => { x = ri(x); y = ri(y); if (o.sombra !== false) sombra(x + 7, y, 8, o.salto ?? 0); return R.actor(def, x, y, t, o); };
const atom = (x, y, t, o = {}) => { const s = o.s ?? 1; if (o.sombra !== false) sombra(x, y, 7 * s, o.salto ?? 0); return T.AT.atom(R, x, y - (o.salto ?? 0), t, o); };
const dormido = (t) => 0.02 - ((t * 0.37) % 1);   // o.fase con la que Atom tiene los ojos cerrados
// motas que saltan de (x, y) en t0 y caen
const salta = (x, y, t, t0, n, C2, k = 0, o = {}) => { const d = o.dura ?? 0.8, u = (t - t0) / d; if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const vx = (hs(i, k, 3) - 0.5) * (o.ancho ?? 40), vy = (o.alto ?? 14) * (0.5 + hs(i, k, 4) * 0.7), X = ri(x + vx * u), Y = ri(y - vy * 4 * u * (1 - u)); R.pset(X, Y, C2[i % C2.length]); if (i % 3 === 0) R.pset(X + 1, Y, C2[i % C2.length]); } };
// un halo tramado de luz
const halo = (x, y, rx, ry, c, al = 0.42) => { for (let j = -Math.ceil(ry); j <= ry; j++) for (let i = -Math.ceil(rx); i <= rx; i++) { const e = 1 - Math.hypot(i / rx, j / ry), X = ri(x + i), Y = ri(y + j); if (e > 0 && e * 1.4 > by(X & 255, Y & 255)) R.pset(X, Y, mz(R.pget(X, Y), c, al)); } };
// una chispa de cuatro puntas que se abre y se cierra (u 0–1)
const chispa = (x, y, u, r = 4, c = 0xffffffff) => { if (u <= 0 || u >= 1) return; x = ri(x); y = ri(y); const n = ri(Math.sin(u * Math.PI) * r); for (let q = -n; q <= n; q++) { R.pset(x + q, y, c); R.pset(x, y + q, c); } if (n > 2) for (const [i, j] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) R.pset(x + i, y + j, ORO[2]); };
const copia = (x0, y0, x1, y1) => { const v = []; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) v.push(R.pget(x, y)); return v; };
// una rejilla de letras a escala entera s, girada 180° o no
const rej = (g, x, y, P, s = 1, lado = 1) => g.forEach((f, j) => { for (let i = 0; i < f.length; i++) { const c = P[f[lado > 0 ? i : f.length - 1 - i]]; if (c != null) for (let p = 0; p < s; p++) for (let q = 0; q < s; q++) R.pset(ri(x) + i * s + p, ri(y) + j * s + q, c); } });
// un trazo grueso con contorno
const palo = (x0, y0, x1, y1, C2, g = 2) => { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5)); for (const bo of [1, 0]) for (let i = 0; i <= n; i++) { const x = ri(x0 + (x1 - x0) * i / n), y = ri(y0 + (y1 - y0) * i / n); if (bo) R.rect(x - 1, y - 1, x + g, y + g, K); else for (let q = 0; q < g; q++) for (let p = 0; p < g; p++) R.pset(x + p, y + q, C2[q === 0 ? 0 : 1]); } };
// un personaje a escala entera (los gigantes del sueño), con recorte [x0, y0, x1, y1]
const grande = (def, x, y, t, o, s, rec = null) => { const m = {}; R.recorte(null); const B = R.buf, antes = B.slice(), W = 40, HH = 46; const MA = 0xff00ff03 >>> 0; for (let j = 0; j < HH; j++) for (let i = 0; i < W; i++) B[j * 320 + i] = MA; const r = R.actor(def, 12, 42, t, o), px = []; for (let j = 0; j < HH; j++) for (let i = 0; i < W; i++) { const c = B[j * 320 + i]; if (c !== MA) px.push(i, j, c); } B.set(antes); if (rec) R.recorte(rec); for (let k = 0; k < px.length; k += 3) for (let q = 0; q < s; q++) for (let p = 0; p < s; p++) R.pset(ri(x) + (px[k] - 12) * s + p, ri(y) + (px[k + 1] - 42) * s + q, px[k + 2]); R.recorte(null); m.mano = [x + (r.mano[0] - 12) * s, y + (r.mano[1] - 42) * s]; m.cabeza = [x + (r.cabeza[0] - 12) * s, y + (r.cabeza[1] - 42) * s]; return m; };
// POLVO DE ORO: lo que pinta «pinta» se deshace (u 0 → 1) en motas que se van hacia (dx, dy); con u 1 → 0 se vuelve a formar
let PB = null; const polvo = (pinta, t, u, [x0, y0, x1, y1], dx = 0, dy = -30) => { if (u <= 0) { pinta(); return; } if (u >= 1) return; PB = PB ?? R.nuevo(); const B = R.buf; PB.set(B); const prev = R.usar(PB); pinta(); R.usar(prev); const L = []; for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const i = y * 320 + x, c = PB[i]; if (c === B[i]) continue; const h = hs(x, y, 5) * 0.45 + (y - y0) / (y1 - y0) * 0.25, e = (u - h) / 0.3; if (e <= 0) L.push(x, y, e > -0.18 ? mz(c, ORO[2], 0.55) : c); else if (e < 1 && ((x + y) & 1)) L.push(ri(x + dx * e * e + Math.sin(t * 5 + x) * 4 * e), ri(y + dy * e + Math.sin(e * 5 + y) * 3 * e), ORO[1 + ((x * 3 + y) % 3)]); } for (let k = 0; k < L.length; k += 3) R.pset(L[k], L[k + 1], L[k + 2]); };
// toda la imagen baja o se corre un píxel (el golpe en la mesa)
const sacude = (dy) => { if (!dy) return; const B = R.buf, C2 = B.slice(0, 57600); for (let y = 0; y < 180; y++) { const q = clamp(y - dy, 0, 179); B.set(C2.subarray(q * 320, q * 320 + 320), y * 320); } };
// un rollo de papiro con su cinta roja, girado
const rollo = (x, y, an, s = 1) => { const c = Math.cos(an), q = Math.sin(an), L = 8 * s, G = 3 * s; for (let j = -13 * s; j <= 13 * s; j++) for (let i = -13 * s; i <= 13 * s; i++) { const u = i * c + j * q, v = -i * q + j * c, a = Math.abs(u), b = Math.abs(v), g = a > L - 2 * s ? G + 1 : G; if (a > L + 1 || b > g + 1) continue; const col = a > L || b > g ? K : a < 1.6 * s ? H('#c8262e', '#7a1620')[v > 0.5 ? 1 : 0] : a > L - 2 * s ? (b < 1.4 ? CREMA[2] : CREMA[1]) : v < -1 ? 0xffffffff : v > 1 ? CREMA[1] : CREMA[0]; R.pset(ri(x + i), ri(y + j), col); } };
const PG = { k: K, O: ORO[2], o: ORO[1], s: ORO[0], W: 0xffffffff, w: hex('#d8d8e8'), R: hex('#e8483a'), r: hex('#ff9a7a'), V: hex('#3a9a6a'), v: hex('#236a48'), B: hex('#2a5ad0'), b: hex('#7aa8ff') };
const DISCO = ['kk...........kk', 'kOk..kkkkk..kOk', 'kOk.kRRRRRk.kOk', 'kOk.kRrRRRk.kOk', 'kOOkkRRRRRkkOok', '.kOOkRRRRRkOok.', '.kOOOkRRRkOook.', '..kOOOkkkOook..', '...kOOOOOook...', '....kkkkkkk....'];
const ATEF = ['.....kk.....', '....kOOk....', '..kkWWWWkk..', '.kVkWWwWkVk.', 'kVVkWWwWkVVk', 'kVvkWWwWkVvk', 'kVvkWWwWkVvk', '.kVkWWwWkVk.', '.kOOOOOOOOk.', '..kkkkkkkk..'];
const CORONA = ['.k...k...k.', 'kOk.kOk.kOk', 'kOOkOROkOOk', 'kOOOOOOOOok', 'koRoOWOoRok', '.kkkkkkkkk.'];
'''

E['cl-biblioteca'] = ('La biblioteca del papá', r'''// CL-BIBLIOTECA (frases 15 a 17), cartela «1990». Catorce planos; la barra: 1990, null en lo soñado y 1995 de madrugada:
//  1. el mapa: Atom cruza el océano de pie sobre LA CARTA, como en una alfombra voladora, detrás de la línea roja; aterriza
//     en «Santo Domingo», el fuerte se enciende y en «the capital» clava la bandera con una estrella;
//  2. («a 24-year-old») la calle: Kathleen se despide de la florista con su flor, cruza y entra por la puerta de su papá
//     en «library»; pasa el coche rojo;
//  3. («one day») la biblioteca: se desliza en la escalera de ruedas, ve brillar el libro azul, salta y lo saca en «a book»;
//     el papá, detrás del periódico, pasa la hoja y baja el papel para mirar;
//  4. («Her name») el libro sale del hueco con la mano de ella; Atom, en la balda, recibe la nube de polvo y en
//     «Cleopatra» el perfil de oro suelta rayos;
//  5. («and her father») el papá tira el periódico y habla mal de la reina: un bocadillo con Cleopatra entre rayos y cruces;
//     la espanta como a una mosca, a la tercera se le cae la corona y Kathleen la caza; la cotorra se tapa la cara;
//  6. («Kathleen didn't») ella planta libros en la mesa, uno por golpe (el de «lawyer», con la balanza de oro); el café y el
//     papá saltan; en «evidence» tiende la mano y él abre su carpeta: sale una polilla;
//  7. («They argued») desde fuera cae la noche; las dos sombras discuten; en «admitted» él se quita los lentes y asiente
//     tres veces; Atom se ha dormido en la mecedora, con su pompa;
//  8. («because much») el tribunal soñado: Octavio le tira a Cleopatra rollo tras rollo desde el jurado; en «beat her» cae
//     de la tribuna el estandarte con el laurel;
//  9. («In other words») dos mil años pasan volando sobre la silla vacía del defensor, donde teje una araña; en «nobody» Atom la
//     señala; en «defend» Kathleen se sienta y Cleopatra levanta la cabeza;
// 10. (1995, «Kathleen read») lee de madrugada entre pilas que crecen; Atom llega con más libros; en «one thing» sale del libro el
//     disco de Isis y le revolotea por la cabeza, sin dejarla en paz;
// 11. («Cleopatra presented») del libro suben, enormes, Cleopatra y Antonio; en «Isis» y en «Osiris» cambian de ropa con un destello, ante
//     su gente pequeñita;
// 12. («the husband») en «dies» Osiris se deshace en polvo de oro; Isis lo busca con la lámpara, aparta los juncos, encuentra su corona y
//     en «gets him back» él vuelve a formarse;
// 13. («So she figured») Kathleen ata cabos en la barca y señala; Cleopatra-Isis alza los brazos y el templo de los dos dioses se enciende
//     delante de la luna;
// 14. («and that») los sacerdotes llevan las andas tapadas a espaldas de dos legionarios; uno se vuelve y todos se quedan de piedra;
//     Atom, el último, barre las huellas.''', COMUN + r'''
const a = (f) => en('papa', f), b = (f) => en('pruebas', f), c = (f) => en('isis', f);
// los cortes, en la palabra: «a 24-year-old», «one day», «Her name», «and her father», «Kathleen didn't», «They argued»,
// «because much», «In other words», «Kathleen read», «Cleopatra presented», «the husband», «So she figured», «and that»
const P2 = a(0.215), P3 = a(0.3719), P4 = a(0.5631), P5 = a(0.742), P6 = b(-0.0007), P7 = b(0.2867), P8 = b(0.5142), P9 = b(0.7782), P10 = c(-0.0008), P11 = c(0.1804), P12 = c(0.403), P13 = c(0.6276), P14 = c(0.8502);
const CL = T.CL, KJ = CL.kathleenJovenCL, PAPA = CL.papaCL;
// el libro azul de Cleopatra, en la mano: 9 × 12 px
const LIBRO = ['kkkkkkkkk', 'kbBBBBBOk', 'kbBBOBBBk', 'kbBOOOBBk', 'kbBBOBBBk', 'kbBOOOBBk', 'kbBOBOBBk', 'kbBBBBBBk', 'kbOBBBBOk', 'kWwWwWwWk', 'kkkkkkkkk'];

// ── 1 ── el mapa
const LLEGA = a(0.0903), POSA = a(0.1079), CLAVA = a(0.1375);
const p1 = (t) => {
  const u = sv(t, a(-0.0066), LLEGA), g = T.mapa(R, t, { vista: 'atlantico', ruta: lerp(0.04, 1, u), alejandria: 1 - li(t, a(0.0308), a(0.0661)), santoDomingo: sv(t, a(0.0837), a(0.1013)) });
  const [px, py] = g.punta, v = sv(t, LLEGA - 0.25, POSA), alto = 13 * (1 - v) + golpe(t, POSA, 0.22) * 3;
  // LA CARTA vuela sobre el mapa, con su sombra en el papel
  const X = lerp(px + 6, 82, v), Y = lerp(py + 6, 138, v), bz = Math.sin(t * 6) * 1.6 * (1 - v);
  for (let j = -3; j <= 3; j++) for (let i = -15; i <= 15; i++) if ((i / 15) ** 2 + (j / 3) ** 2 < 1 && by(X + i & 255, Y + j & 255) < 0.75) { const p = [ri(X + i + alto * 0.3), ri(Y + j)]; R.pset(...p, mz(R.pget(...p), K, 0.4)); }
  if (v < 1) for (let k = 0; k < 7; k++) { const q = (t * 2.2 + k / 7) % 1; R.pset(ri(X + 14 + q * 26), ri(Y - alto - 12 + (k % 4) * 5 + bz), k % 2 ? 0xffffffff : ORO[3]); R.pset(ri(X + 15 + q * 26), ri(Y - alto - 12 + (k % 4) * 5 + bz), 0xffffffff); }
  T.c_carta(R, ri(X), ri(Y - alto + bz), t, { sinSombra: true, brilla: 0.35 + 0.65 * sv(t, POSA, POSA + 0.4) });
  // la bandera, que Atom clava en «the capital»
  const cl = li(t, CLAVA - 0.12, CLAVA), hay = t > CLAVA - 0.45, baja = t < POSA + 0.05;
  const ax = baja ? X : lerp(82, 62, sv(t, POSA + 0.05, POSA + 0.4)), sal = baja ? 0 : golpe(t, POSA + 0.05, 0.36) * 9 + golpe(t, CLAVA, 0.3) * 4 + (t > a(0.1586) ? Math.abs(Math.sin((t - a(0.1586)) * 7)) * 5 * (1 - li(t, a(0.1939), a(0.2071))) : 0);
  const ay = baja ? Y - alto + bz - 17 : lerp(121, 131, sv(t, POSA + 0.05, POSA + 0.4));
  const r = atom(ax, ay, t, { s: 1.5, dir: -1, sombra: !baja, salto: sal, pose: baja ? (t < a(0.0617) ? 'saluda' : 'senala') : t < CLAVA ? 'sostiene' : 'brazos', cara: baja && t < a(0.0441) ? 'sonrisa' : baja ? 'sorpresa' : 'sonrisa' });
  if (hay) { const bx = lerp(r.mano[0], 50, cl), y1 = lerp(r.mano[1] + 1, 121, cl), al = 38; R.rect(ri(bx) - 1, ri(y1) - al, ri(bx) + 2, ri(y1), K); R.rect(ri(bx), ri(y1) - al, ri(bx) + 1, ri(y1) - 1, H('#e8c890')[0]); R.pset(ri(bx), ri(y1) - al - 1, ORO[2]);
    const F = H('#1e4aa8', '#d8283a', '#ffffff', '#153a80', '#a01c2c'); for (let i = 0; i <= 25; i++) { const w = ri(Math.sin(t * 7 - i * 0.35) * 1.6 * (i / 14)), yy = ri(y1) - al + 1 + w; for (let j = -1; j <= 16; j++) { const cr = Math.abs(i - 13) < 2 || Math.abs(j - 7.5) < 2, m = (i < 13) === (j < 8) ? 0 : 1, som = Math.sin(t * 7 - i * 0.35) < -0.5; R.pset(ri(bx) + 2 + i, yy + j, j < 0 || j > 15 || i > 24 ? K : cr ? (som ? hex('#d0d0e0') : F[2]) : F[som ? m + 3 : m]); } } }
  salta(50, 121, t, CLAVA, 16, H('#e8d8a8', '#c8a868', '#fff4d0'), 1, { ancho: 44, alto: 12 });
  chispa(40, 96, li(t, CLAVA + 0.05, CLAVA + 0.7), 7); chispa(28, 106, li(t, CLAVA + 0.3, CLAVA + 0.8), 4); salta(82, 138, t, POSA, 12, H('#e8d8a8', '#c8a868'), 2, { ancho: 50, alto: 6 });
};

// ── 2 ── la calle: se despide de la florista, cruza y entra
const ANDA2 = a(0.2489), CRUZA = a(0.2996), UMBRAL = a(0.3393), ENTRA = a(0.3578);
const FLO = { J: hex('#e84a6a'), j: hex('#a82c4a'), C: hex('#f8d45a'), c: hex('#cc9c34'), o: hex('#ffffff'), u: hex('#cc9c34'), F: hex('#3a7ab8'), G: hex('#8a4a2a') };
const flor = (x, y) => { x = ri(x); y = ri(y); R.rect(x, y - 1, x, y + 4, H('#2c7a3a')[0]); R.disco(x + 0.5, y - 3, 3, K); R.disco(x + 0.5, y - 3, 2, H('#ff5a8a')[0]); R.pset(x, y - 3, ORO[3]); };
const p2 = (t) => {
  T.biblioteca(R, t - a(0.1322), { encuadre: 'ciudad', camara: 'general', florista: false });
  R.actor(CL.excavadora3CL, 289, 160, t, { pal: FLO, dir: -1, dedo: t < a(0.2688), habla: t < a(0.2423) && Math.sin(t * 18) > 0, sonrisa: true });
  // la puerta: la hoja se abre hacia dentro y sale la luz de la casa
  const ab = sv(t, UMBRAL - 0.25, UMBRAL + 0.02);
  if (ab > 0) { const D = [138, 103, 149, 133], v = copia(...D), w = D[2] - D[0] + 1; for (let y = D[1]; y <= D[3]; y++) for (let x = D[0]; x <= D[2]; x++) { const f = (y - D[1]) / 30; R.pset(x, y, y > 128 ? H('#a86a3a')[0] : (x > 140 && x < 148 && y > 107 && y < 124) ? (y % 6 === 0 ? H('#8a4a28')[0] : H('#c84a3a', '#3a6aa8', '#e0a840', '#4a8a5a')[(x + (y / 6 | 0)) & 3]) : mz(H('#ffe8a0')[0], H('#e09a48')[0], f + (by(x, y) - 0.5) * 0.3)); }
    const n = Math.max(3, ri(w * (1 - 0.74 * ab))); for (let y = D[1]; y <= D[3]; y++) for (let i = 0; i < n; i++) R.pset(D[0] + i, y, i === n - 1 ? K : mz(v[(y - D[1]) * w + Math.floor(i / n * w)], K, 0.3 * ab)); for (let y = 134; y < 141; y++) for (let x = 138 - (y - 134); x <= 150 + (y - 134); x++) if (by(x, y) < 0.7 * ab) R.pset(x, y, mz(R.pget(x, y), H('#ffd880')[0], 0.5)); }
  // Kathleen
  const q = sv(t, ANDA2, CRUZA), z = li(t, CRUZA, UMBRAL), en2 = li(t, UMBRAL + 0.06, ENTRA), x = t < CRUZA ? lerp(220, 172, li(t, ANDA2, CRUZA)) : lerp(172, 137, z), y = t < CRUZA ? 158 : lerp(158, 137, z) - en2 * 4, anda = t > ANDA2 && en2 < 1;
  if (en2 > 0) R.recorte([137, 100, 150, 180]);
  if (t < ENTRA + 0.02) { const r = act(KJ, x, y, t, { dir: t < ANDA2 ? 1 : -1, anda, sonrisa: true, habla: t < a(0.2401) && Math.sin(t * 16) > 0, sostiene: true, sombra: en2 < 0.3 }); flor(r.mano[0], r.mano[1] - 2); }
  R.recorte(null);
  if (en2 > 0.4) for (let y2 = 103; y2 <= 133; y2++) for (let x2 = 141; x2 <= 149; x2++) if (by(x2, y2) < (en2 - 0.4) * 1.3) R.pset(x2, y2, mz(R.pget(x2, y2), H('#ffd070')[0], 0.5));
  // las palomas que levantan el vuelo a su paso
  for (let k = 0; k < 4; k++) { const e = a(0.2754) + k * 0.09, u = (t - e) / 1.5; if (u <= 0 || u >= 1) { if (u <= 0) { const pi = Math.sin(t * 9 + k * 2) > 0.4 ? 1 : 0, X = 174 + k * 11, Y = 166 + (k & 1) * 4, PP = { k: K, v: H('#5a6a90')[0], g: H('#8a94b0', '#b0b8d0')[k & 1], c: H('#c8d0e4')[0], w: 0xffffffff, r: H('#e86a5a')[0], n: H('#e8b060')[0] }; sombra(X + 4, Y + 6, 4); rej(['..ggggkk', '.gcgggggk', '..gggg...', '...r.r...'], X + 1, Y + 3, PP); rej(['.vv.', 'nwvv', '.vvv'], X - 1, Y + 1 + pi * 2, PP); } continue; }
    const X = 176 + k * 9 + u * (60 + k * 14), Y = 168 - Math.pow(u, 0.8) * (120 + k * 9), al = Math.sin(t * 26 + k) > 0; R.rect(ri(X) - 2, ri(Y), ri(X) + 2, ri(Y) + 1, H('#b0b8d0')[0]); R.pset(ri(X) + 3, ri(Y), H('#5a6a90')[0]); for (let i = 1; i < 5; i++) { R.pset(ri(X) - 1 - (i >> 1), ri(Y) + (al ? -i : i), 0xffffffff); R.pset(ri(X) - (i >> 1), ri(Y) + (al ? -i : i), H('#8a94b0')[0]); } }
};

// ── 3 ── la biblioteca: la escalera de ruedas
const RUEDA = a(0.3811), PARA = a(0.4318), BAJA3 = a(0.445), SACA = a(0.4825), FUERA = a(0.5045);
const ESC = (() => { const S = new Set(), L = [], pon = (x, y) => { const k = y * 320 + x; if (!S.has(k)) { S.add(k); L.push([x, y]); } }; for (let y = 26; y < 151; y++) { const x = Math.round(24 + (y - 26) * 0.13); for (const d of [0, 15]) for (let i = -1; i <= 3; i++) pon(x + d + i, y); if ((y - 26) % 13 === 9) for (let j = 0; j < 3; j++) for (let i = 3; i <= 14; i++) pon(x + i, y + j); } for (const cx of [41, 56]) for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (Math.hypot(i, j) < 3.2) pon(cx + i, 152 + j); return L; })();
const periodico = (x, y, t, pasa = 0) => { x = ri(x); y = ri(y); const w = 17, h2 = 21; for (let j = -1; j <= h2; j++) for (let i = -1; i <= w; i++) { const o2 = ri(Math.sin(i * 0.5 + t * 2) * 0.6), X = x + i, Y = y + j + o2 + (i < 8 ? ri((8 - i) * 0.25) : 0), bo = i < 0 || j < 0 || i === w || j === h2; R.pset(X, Y, bo ? K : i === 8 ? H('#b8b0a0')[0] : j > 1 && j < 4 && i > 1 && i < 16 && i !== 8 ? H('#3a3a4a')[0] : i > 9 && i < 16 && j > 5 && j < 12 ? H('#8a9ab0', '#6a7a92')[(i + j) & 1] : j > 5 && j % 2 === 0 && i > 0 && i < 16 && i !== 8 ? H('#8a8478')[0] : H('#fbf6e8', '#e8e0cc')[i < 8 ? 0 : 1]); }
  if (pasa > 0 && pasa < 1) { const cs = Math.cos(pasa * Math.PI), n = Math.abs(cs) * 8; for (let j = 0; j < h2; j++) for (let i = 0; i <= n; i++) R.pset(ri(x + 8 + Math.sign(cs) * i), y + j - ri(Math.sin(pasa * Math.PI) * 3), i >= n - 1 ? K : j % 3 === 1 ? H('#a8a294')[0] : 0xffffffff); } };
const p3 = (t) => {
  const o = { encuadre: 'sala', camara: 'general', hora: 'tarde', saca: li(t, SACA, FUERA) }; T.biblioteca(R, t, o);
  // la escalera de verdad se despega de su sitio y rueda con Kathleen
  const u = li(t, RUEDA, PARA), dx = ri(-19 + 39 * (1 - Math.pow(1 - u, 2.2)) + golpe(t, PARA, 0.25) * -1.5), col = ESC.map(([x, y]) => R.pget(x, y)), tapa = ESC.map(([x, y]) => (y > 148 ? R.pget(x + (x < 50 ? -12 : 9), y) : x <= 51 ? R.pget(x + (y > 108 ? 40 : 50), y) : y < 139 ? R.pget(x, y - 60) : R.pget(x + 40, y)));
  ESC.forEach(([x, y], k) => R.pset(x, y, tapa[k])); ESC.forEach(([x, y]) => { if (y < 146) R.pset(x + dx + 4, y, mz(R.pget(x + dx + 4, y), K, 0.3)); }); ESC.forEach(([x, y], k) => R.pset(x + dx, y, col[k]));
  if (u > 0.05 && u < 0.95) for (const [cx, k] of [[41, 0], [56, 1]]) { const an = t * 18 + k; R.pset(ri(cx + dx + Math.cos(an) * 1.5), ri(152 + Math.sin(an) * 1.5), 0xffffffff); for (let q = 0; q < 5; q++) R.pset(cx + dx - 4 - q * 3 - (ri(t * 30) % 3), 153 - (q % 2) * 2, H('#e8d8b8')[0]); }
  // el papá en su sillón, con el periódico
  const mira = t > a(0.5089), bajaP = sv(t, a(0.5067), a(0.5199));
  R.actor(PAPA, 209, 150, t, { dir: -1, sorpresa: entre(t, a(0.5155), a(0.5375)), sonrisa: t > a(0.5375), sostiene: [200, 138] }); T.bibliotecaDelante(R, t, o);
  periodico(191, 122 + bajaP * 9, t, li(t, a(0.4142), a(0.434)) + (t > a(0.4626) ? 0 : 0));
  // Kathleen: rueda, mira, salta, busca y saca el libro
  const cae = li(t, BAJA3, BAJA3 + 0.32), enEsc = t < BAJA3, x = enEsc ? 37 + dx : lerp(57, 64, cae), y = enEsc ? 113 : lerp(113, 156, cae * cae), busca = entre(t, BAJA3 + 0.4, SACA), tiene = t > FUERA - 0.05, sube = sv(t, FUERA + 0.1, FUERA + 0.4);
  const mano = enEsc ? [x + 24, y - 14] : busca ? [x + 24 , 128 + Math.sin(t * 9) * 5] : entre(t, SACA - 0.02, FUERA) ? [x + 24, 132] : tiene ? [x + 22, lerp(144, 129, sube)] : null;
  const r = act(KJ, x, y, t, { dir: 1, sombra: !enEsc && cae >= 1, sonrisa: enEsc ? u > 0 : t > FUERA + 0.15, sorpresa: entre(t, PARA + 0.05, BAJA3 + 0.1), habla: false, sostiene: mano ?? undefined, quieto: enEsc });
  if (tiene) { const [mx, my] = r.mano; rej(LIBRO, mx - 1, my - 9, PG); chispa(mx + 4, my - 12, li(t, FUERA + 0.35, FUERA + 0.95), 6); }
  // el libro azul que la llama desde el estante
  if (t < SACA) { const p = 0.5 + 0.5 * Math.sin(t * 6); if (t > PARA - 0.1) { for (const [i, j] of [[-1, 0], [1, 0], [-1, -1], [1, -1]]) R.linea(85 + i * 4, 113 + j, 85 + i * (7 + ri(p * 3)), 113 + j * 5, ORO[3]); R.linea(85, 111, 85, 107 - ri(p * 2), ORO[3]); } chispa(85, 121, li(t, PARA - 0.05, PARA + 0.5), 7); chispa(85, 118, li(t, BAJA3 + 0.35, SACA), 5); }
  salta(64 + 7, 156, t, BAJA3 + 0.32, 10, H('#f0e4c8', '#c8b48c'), 3, { ancho: 34, alto: 5, dura: 0.5 });
};

// ── 4 ── el libro en grande
const TIRA = a(0.5838), SALE4 = a(0.6455), ORO4 = a(0.6962);
const p4 = (t) => {
  const s = li(t, TIRA, SALE4); T.rincon(R, t, { encuadre: 'estante', camara: 'general', saca: s });
  const g = clamp((s - 0.35) / 0.65), e = suave(g);
  // el perfil de oro se enciende y suelta rayos
  const v = sv(t, ORO4 - 0.1, ORO4 + 0.35); if (v > 0) for (let y = 16; y < 146; y++) for (let x = 44; x < 262; x++) { if (x > 104 && x < 200 && y > 40) continue; const dx = x - 152, dy = (y - 92) * 0.86, d = Math.hypot(dx, dy), an = Math.atan2(dy, dx) + t * 0.16, w = Math.abs(((an * 22 / 6.283) % 1 + 1) % 1 - 0.5) * 2, L = 50 + 62 * v; if (d < L && w > 0.42 && by(x, y) < 1.25 * (1 - (d - 46) / (L - 46)) * (w > 0.62 ? 1 : 0.45)) R.pset(x, y, mz(R.pget(x, y), w > 0.8 ? ORO[3] : ORO[2], 0.5)); }
  if (v > 0) { chispa(178, 70, li(t, ORO4, ORO4 + 0.6), 7); chispa(133, 60, li(t, ORO4 + 0.25, ORO4 + 0.8), 5); chispa(170, 128, li(t, ORO4 + 0.45, ORO4 + 1), 5); }
  // Atom, en la balda: tira de la cinta, recibe el polvo y se queda con la boca abierta
  const pol = entre(t, SALE4, SALE4 + 0.55), ax = 72 - sv(t, SALE4, SALE4 + 0.25) * 12;
  atom(ax, 169, t, { s: 1.5, dir: 1, salto: golpe(t, SALE4, 0.3) * 6 + golpe(t, ORO4 + 0.05, 0.35) * 7, pose: pol ? 'piensa' : v > 0 ? 'brazos' : t < SALE4 ? 'senala' : 'quieto', cara: pol ? 'triste' : v > 0 || t < a(0.5904) ? 'sorpresa' : 'sonrisa' });
  for (let k = 0; k < 34; k++) { const q = (t - SALE4) / (0.7 + hs(k, 1) * 0.6); if (q <= 0 || q >= 1) continue; const X = ri(153 + (hs(k, 2) - 0.5) * 100 + (hs(k, 2) - 0.5) * 60 * q), Y = ri(151 - q * 12 * hs(k, 3) - hs(k, 4) * 4), rr = 1 + q * 3 * hs(k, 5); for (let j = -3; j <= 3; j++) for (let i = -4; i <= 4; i++) if (Math.hypot(i, j * 1.3) < rr && by(X + i & 255, Y + j & 255) < 1 - q) R.pset(X + i, Y + j, mz(R.pget(X + i, Y + j), H('#e8d8b8')[0], 0.6)); }
  // la mano de Kathleen: entra, tira del libro y se retira
  const en1 = sv(t, P4 + 0.05, TIRA - 0.05), va = sv(t, SALE4 + 0.15, SALE4 + 0.75), hx = lerp(lerp(256, 233, en1), 200, e) + va * 40, hy = lerp(lerp(182, 139, en1), 144, e) + va * 52;
  if (va < 1) T.brazo(R, hx + 38, hy + 46, hx, hy, '#e8705a', -1, { codo: [hx + 25, hy + 21], puno: '#f6f0e6' });
};
''' + r'''
// ── 5 ── el papá habla mal de la reina
const TIRAP = a(0.7689), ABRE5 = a(0.7953), REINA = a(0.857), ESP = [a(0.9187), a(0.9451), a(0.9671)], CAZA = a(0.9967);
const p5 = (t) => {
  const o = { encuadre: 'estante', camara: 'cerca', cotorra: sv(t, a(0.9297), a(0.9451)) }; T.rincon(R, t, o);
  // el techo, más tranquilo detrás de las cifras del año
  for (let y = 5; y <= 18; y++) for (let x = 138; x <= 192; x++) { const e = Math.min(1, Math.min(x - 137, 193 - x) / 10, (19.5 - y) / 3); R.pset(x, y, mz(R.pget(x, y), H('#4a3024')[0], 0.78 * e)); }
  const swat = ESP.reduce((s, e) => s + golpe(t, e - 0.1, 0.36), 0), espanta = t > ESP[0] - 0.25 && t < a(0.9892);
  // el papá, sentado
  const hm = espanta ? [184 - swat * 3, 116 + Math.cos((t - ESP[0]) * 11) * 9] : t < TIRAP ? [186, 134] : null;
  R.actor(PAPA, 195, 149, t, { dir: -1, dedo: !hm && t > a(0.7887) && t < a(0.9892), sostiene: hm ?? undefined, habla: t > a(0.7733) && t < a(0.9958) && Math.sin(t * 17) > -0.1, enfado: t > REINA && t < a(0.9914), sorpresa: t > CAZA - 0.1 });
  T.rinconDelante(R, t, o);
  if (t < TIRAP) periodico(174, 118, t); else { const u = li(t, TIRAP, TIRAP + 0.4); if (u < 1) periodico(lerp(174, 148, u), lerp(118, 152, u * u), t); }
  // el bocadillo: Cleopatra entre rayos, cruces y espirales; cada manotazo la empuja
  const ap = clamp(li(t, ABRE5, ABRE5 + 0.18) * 1.12), des = ESP.reduce((s, e) => s + sv(t, e, e + 0.12), 0), X = 152 - des * 5 + Math.sin(t * 2.2), Y = 80 - golpe(t, ESP[0], 0.3) * 4 - golpe(t, ESP[1], 0.3) * 4 - golpe(t, ESP[2], 0.3) * 5, w = 31 * ap, h2 = 21 * ap;
  if (ap > 0) { const f = (x, y, r) => { const q = Math.pow(Math.abs((x - X) / (w + r)), 3) + Math.pow(Math.abs((y - Y) / (h2 + r)), 3); return q < 1; };
    const cola = [[X + w * 0.35, Y + h2 * 0.8], [X + w * 0.75, Y + h2 * 0.6], [194, 124]]; R.poligono(cola.map(([p, q], i) => [p + (i === 1 ? 2 : i === 0 ? -2 : 1), q + (i === 2 ? 2 : 0)]), K); for (let y = ri(Y - h2 - 2); y <= Y + h2 + 2; y++) for (let x = ri(X - w - 2); x <= X + w + 2; x++) if (f(x, y, 1.4)) R.pset(x, y, f(x, y, 0) ? (y > Y + h2 * 0.62 && by(x, y) < 0.5 ? H('#d8dcec')[0] : H('#fdfdff')[0]) : K); R.poligono(cola, H('#fdfdff')[0]);
    R.recorte([X - w + 1, Y - h2 + 1, X + w - 1, Y + h2 - 1]);
    // los garabatos de enfado: rayo, cruz, espiral, exclamación
    const M = [['..kk', '.kk.', 'kkkk', '.kk.', 'kk..', 'k...'], ['k...k', '.k.k.', '..k..', '.k.k.', 'k...k'], ['.kkk.', 'k...k', 'k.k.k', 'k.kk.', '.k...'], ['kk', 'kk', 'kk', '..', 'kk']], CC = H('#d8483a', '#7a2a8a', '#3a3a5a', '#e08a20');
    for (let k = 0; k < 8; k++) { const e = ABRE5 + 0.2 + k * 0.16; if (t < e) continue; const col = [-1, 1, -1, 1, 1, -1, 1, -1][k], bx = X - 2 + col * (k < 4 ? 23 : 15), yy = Y - 3 + (k % 4 < 2 ? -8 : 6) + (k < 4 ? 0 : col * 2) + Math.sin(t * 9 + k * 2) * 1.2 - golpe(t, e, 0.2) * 3; rej(M[(k * 3) % 4], bx, yy, { k: CC[(k + (k >> 2)) % 4] }); }
    if (t > REINA - 0.05) { const cc = t > ESP[2] + 0.02, gi = golpe(t, ESP[0], 0.3) + golpe(t, ESP[1], 0.3) + golpe(t, ESP[2], 0.3); R.rect(ri(X) - 9, ri(Y) - 15, ri(X) + 9, ri(Y) + 21, H('#fdfdff')[0]); R.actor(CL.cleopatraCL, X - 7 - gi * 5, Y + 14 + (1 - li(t, REINA - 0.05, REINA + 0.15)) * 24, t, { dir: 1, triste: t > ESP[0], sorpresa: gi > 0.2, tocado: cc ? '' : undefined, salto: 0 }); }
    R.recorte(null); }
  // la corona que se le cae, y Kathleen que la caza
  const u5 = li(t, ESP[2] + 0.02, CAZA), kx = lerp(96, 108, sv(t, a(0.8724), a(0.8944))), caza = t > ESP[2] + 0.1;
  const r = act(KJ, kx, 158, t, { dir: 1, anda: entre(t, a(0.8724), a(0.8944)), sonrisa: t < a(0.8019), sorpresa: entre(t, a(0.8614), a(0.89)) || entre(t, ESP[2], CAZA), enfado: entre(t, a(0.89), ESP[2]) || t > CAZA, sostiene: caza ? [kx + 24, 140 - (1 - li(t, CAZA, CAZA + 0.2)) * 6] : [kx + 20, t < a(0.8019) ? 143 : 146] });
  if (!caza) rej(LIBRO, r.mano[0] - 2, r.mano[1] - 8, PG); else { rej(LIBRO, kx + 1, 146, PG); if (t < CAZA) rej(CORONA, lerp(X - 5, kx + 15, u5), lerp(Y - 12, 128, u5) - Math.sin(u5 * Math.PI) * 26, PG); else { rej(CORONA, r.mano[0] - 5, r.mano[1] - 7, PG); chispa(r.mano[0] + 3, r.mano[1] - 9, li(t, CAZA, CAZA + 0.45), 6); } }
  for (const e of ESP) if (t > e - 0.05 && t < e + 0.25) for (let k = 0; k < 3; k++) R.linea(ri(180 - k * 2), 104 + k * 8, ri(174 - (t - e) * 40 - k * 2), 103 + k * 8, 0xffffffff);
};

// ── 6 ── las pruebas: libro tras libro sobre la mesa
const GOL = [b(0.0343), b(0.0593), b(0.126), b(0.198)], PIDE = b(0.2334), NADA = b(0.2509);
const LOM = [['#2a5ad0', '#7aa8ff', '#16347e'], ['#3a8a5a', '#7ac890', '#1e5434'], ['#b8302e', '#f0705a', '#6e1a1c'], ['#8a5aa8', '#c090e0', '#523068']].map((q) => H(...q));
const tomo = (x, y, k) => { x = ri(x); y = ri(y); const [M, L, S] = LOM[k]; R.rect(x - 15, y - 7, x + 15, y, K); R.rect(x - 14, y - 6, x + 14, y - 1, M); R.rect(x - 14, y - 6, x + 14, y - 6, L); R.rect(x - 14, y - 1, x + 14, y - 1, S); for (const i of [-10, 10]) { R.rect(x + i, y - 6, x + i + 1, y - 1, ORO[2]); R.pset(x + i, y - 1, ORO[0]); } R.rect(x - 3, y - 4, x + 3, y - 3, ORO[1]); R.pset(x, y - 5, ORO[2]); };
// el de leyes, de cara: la balanza de oro
const leyes = (x, y) => { x = ri(x); y = ri(y); R.rect(x - 11, y - 26, x + 11, y, K); const [M, L, S] = LOM[2]; for (let j = 1; j < 26; j++) for (let i = -10; i <= 10; i++) R.pset(x + i, y - 26 + j, i < -8 ? S : i === -8 ? L : j === 24 || j === 25 ? (i % 2 ? CREMA[1] : 0xffffffff) : (i + j * 3) % 11 === 0 ? mz(M, S, 0.5) : M); const O = ORO[2]; R.rect(x + 1, y - 22, x + 1, y - 8, O); R.rect(x - 5, y - 20, x + 7, y - 20, O); R.rect(x - 3, y - 7, x + 5, y - 7, O); for (const d of [-5, 7]) { R.linea(x + d, y - 19, x + d - 2, y - 14, ORO[1]); R.linea(x + d, y - 19, x + d + 2, y - 14, ORO[1]); R.rect(x + d - 2, y - 13, x + d + 2, y - 13, O); R.rect(x + d - 1, y - 12, x + d + 1, y - 12, ORO[1]); } R.pset(x + 1, y - 23, ORO[3]); };
const taza = (x, y, t, al) => { x = ri(x); y = ri(y); R.rect(x - 6, y, x + 6, y + 1, K); R.rect(x - 5, y, x + 5, y, 0xffffffff); const Y = ri(y - al); R.rect(x - 4, Y - 7, x + 3, Y, K); R.rect(x - 3, Y - 6, x + 2, Y - 1, H('#fdf6e8')[0]); R.rect(x + 1, Y - 6, x + 2, Y - 1, H('#d0c4b0')[0]); R.rect(x - 3, Y - 6, x + 2, Y - 6, H('#5a3018')[0]); R.rect(x + 4, Y - 5, x + 5, Y - 2, K); R.pset(x + 4, Y - 4, H('#fdf6e8')[0]); };
const p6 = (t) => {
  const o = { encuadre: 'sala', camara: 'cerca', hora: 'tarde', libros: 0, papeles: 0.2 }; T.biblioteca(R, t, o);
  const gol = GOL.reduce((s, e) => s + golpe(t, e, 0.26), 0), n = GOL.filter((e) => t >= e).length, sig = GOL[n], falta = sig != null ? sig - t : 9, kx = 112;
  // cada libro: lo saca de detrás de la mesa, lo sube por encima de la cabeza y lo planta
  const alza = sig != null ? 1 - li(falta, 0.14, n === 2 ? 0.95 : 0.42) : 0, cae = sig != null && falta < 0.12, bx = kx + 7, ensena = n === 2 && falta < 0.95 && falta > 0.12;
  const pide = t > PIDE;
  // el papá: da un brinco con cada golpe, quiere hablar y no le dejan; al final abre su carpeta
  const carp = sv(t, b(0.2272), b(0.2438));
  R.actor(PAPA, 200, 134, t, { dir: -1, salto: gol * 5, sorpresa: gol > 0.05 || entre(t, NADA, b(0.2709)), sostiene: carp > 0 ? [224, 128] : undefined, dedo: entre(t, b(0.0793), GOL[2]) || entre(t, b(0.146), GOL[3]), habla: (entre(t, b(0.0793), GOL[2]) || entre(t, b(0.146), GOL[3])) && Math.sin(t * 17) > 0, triste: t > b(0.2709) });
  const r = R.actor(KJ, kx, 134, t, { dir: 1, enfado: true, habla: entre(t, b(0.2084), b(0.2667)) && Math.sin(t * 16) > 0, brazos: !pide && alza > 0.25 && !ensena, sostiene: ensena ? [kx + 22, 122] : pide ? [kx + 26, 118 + Math.sin(t * 5)] : !cae && alza <= 0.25 ? [kx + 22, 128] : [kx + 24, 130], salto: gol * 2 });
  T.bibliotecaDelante(R, t, o);
  // la pila crece
  for (let k = 0; k < n; k++) tomo(144 + [0, 2, -2, 1][k], 149 - k * 7 - golpe(t, GOL[k], 0.16) * 1.5, k);
  if (sig != null && alza > 0) { const y1 = lerp(134, 105, suave(alza * 1.2)); if (ensena || (n === 2 && cae)) { const q = cae ? 1 - falta / 0.12 : 0; if (q < 0.5) leyes(lerp(142, 144, q), lerp(lerp(136, 124, suave(alza * 2)), 140, q)); else tomo(144, 142, 2); if (ensena) { halo(143, 112, 22, 20, ORO[3], 0.12); chispa(150, 100, li(falta, 0.3, 0.8), 6); } } else { const q = cae ? 1 - falta / 0.12 : 0; if (alza > 0.25 || cae) tomo(lerp(bx + 4, 144, q), lerp(y1, 149 - n * 7, q), n); } }
  for (const [k, e] of GOL.entries()) { salta(144, 148 - k * 7, t, e, 18, H('#fff4d8', '#e0c890', '#ffffff'), k, { ancho: 74, alto: 10, dura: 0.55 }); const u = (t - e) / 0.22; if (u > 0 && u < 1) for (const d of [-1, 1]) for (let q = 0; q < 3; q++) R.linea(ri(144 + d * (18 + u * 10)), 146 - k * 7 - q * 5, ri(144 + d * (22 + u * 14)), 145 - k * 7 - q * 6, 0xffffffff); }
  // el café, que salta
  taza(187, 149, t, gol * 9); for (const [k, e] of GOL.entries()) salta(187, 141, t, e + 0.04, 9, H('#6a3818', '#a86a38'), 20 + k, { ancho: 22, alto: 16, dura: 0.6 });
  // «evidence»: la mano tendida con su interrogación, y la carpeta vacía: una polilla
  if (carp > 0) { const X = 235, Y = ri(lerp(154, 146, carp)), ab = sv(t, NADA - 0.1, NADA + 0.15), CA = H('#e8c078', '#c8984c', '#8a6028'); R.rect(X - 15, Y - 13, X + 15, Y + 1, K); R.rect(X - 14, Y - 12, X + 14, Y, CA[1]); for (let y = Y - 11; y < Y; y++) for (let x = X - 13; x <= X + 13; x++) R.pset(x, y, (x + y * 3) % 9 === 0 ? CA[1] : CA[0]); if (ab > 0) { R.rect(X - 12, Y - 10, X + 12, Y - 1, H('#6a4a28')[0]); R.linea(X - 11, Y - 10, X - 5, Y - 6, H('#b89a78')[0]); R.linea(X - 12, Y - 6, X - 5, Y - 6, H('#b89a78')[0]); R.linea(X - 5, Y - 10, X - 5, Y - 6, H('#b89a78')[0]); const a2 = ri(17 * ab); R.rect(X - 15, Y - 13 - a2, X + 15, Y - 12, K); R.rect(X - 14, Y - 12 - a2, X + 14, Y - 13, CA[0]); R.rect(X - 14, Y - 12 - a2, X + 14, Y - 12 - a2, H('#fff0c8')[0]); }
    if (t > NADA) { const u = t - NADA, mx = 232 + Math.sin(u * 5) * 10 - u * 26, my = Y - 14 - u * 46 + Math.sin(u * 11) * 4, al = Math.sin(t * 30) > 0; for (const d of [-1, 1]) { const w2 = al ? 6 : 3; R.poligono([[mx + d, my - 1], [mx + d * w2, my - 6], [mx + d * (w2 + 1), my], [mx + d * 2, my + 4]], K); R.poligono([[mx + d, my], [mx + d * (w2 - 1), my - 4], [mx + d * w2, my - 1], [mx + d * 2, my + 2]], H('#e8dcc0')[0]); R.pset(ri(mx + d * (w2 - 2)), ri(my - 1), H('#a87a4a')[0]); } R.rect(ri(mx), ri(my) - 2, ri(mx), ri(my) + 3, H('#5a4030')[0]); } }
  if (pide) { const q = li(t, PIDE, PIDE + 0.16), X = 132, Y = ri(92 - Math.sin(t * 4) - (1 - q) * 6); R.rect(X - 11, Y - 12, X + 11, Y + 11, K); R.rect(X - 10, Y - 11, X + 10, Y + 10, H('#fdfdff')[0]); R.poligono([[X - 8, Y + 11], [X, Y + 11], [X - 8, Y + 17]], K); R.poligono([[X - 7, Y + 10], [X - 2, Y + 10], [X - 7, Y + 15]], H('#fdfdff')[0]); R.icono('?', X - 7, Y - 10, H('#c8262e')[0], H('#f0c0b8')[0], 3); }
  if (gol > 0.55) sacude(1);
};

// ── 7 ── por la ventana: discuten hasta que cae la noche
const QUITA = b(0.3896), ASI = [b(0.4354), b(0.4583), b(0.48)];
const p7 = (t) => {
  T.biblioteca(R, t, { encuadre: 'ciudad', camara: 'cerca', noche: sv(t, b(0.2959), b(0.3792)), siluetas: false });
  const [x0, y0, x1, y1] = [122, 56, 212, 118], S = hex('#3a1a1c'), BO = hex('#7a3c24'), REJA = hex('#2a2430'), antes = copia(x0, y0, x1, y1), W = x1 - x0 + 1;
  R.recorte([x0, y0, x1, y1]);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (by(x, y) < 0.5) R.pset(x, y, mz(R.pget(x, y), hex('#ffe0a0'), 0.5));
  const riñen = t < b(0.3688), m = (f, v = 7) => Math.sin(t * v + f), brazo = (ax, ay, hx, hy) => { for (const w of [0, 1, 2, 3]) R.linea(ri(ax), ri(ay + w), ri(hx), ri(hy + w * 0.8), S); R.disco(ri(hx), ri(hy + 1), 2.6, S); };
  const cuerpo = (cx, cy, d) => { R.poligono([[cx - 9, cy + 13], [cx - 5, cy + 9], [cx + 5, cy + 9], [cx + 9, cy + 13], [cx + 11, y1 + 2], [cx - 11, y1 + 2]], S); R.disco(cx, cy, 8.6, S); R.rect(ri(cx + d * 8), ri(cy + 1), ri(cx + d * 9), ri(cy + 2), S); R.linea(ri(cx - d * 9), ri(cy + 14), ri(cx - d * 11), y1, BO); };
  // Kathleen, a la izquierda, con su melena
  const kb = riñen ? Math.max(0, m(0, 6)) * 2 : 0, kx = 144 + (riñen ? m(1, 3) * 2 : 0) + sv(t, ASI[2] + 0.1, ASI[2] + 0.5) * 12, ky = 84 - kb; cuerpo(kx, ky, 1); R.disco(kx - 5, ky + 4, 7, S); R.rect(ri(kx - 12), ri(ky + 3), ri(kx - 4), ri(ky + 19), S);
  if (riñen) { brazo(kx + 7, ky + 14, kx + 17 + m(0, 9) * 2, ky + 9 + m(1, 9) * 7); brazo(kx - 6, ky + 14, kx + 10, ky + 24 + m(2, 9) * 4); } else if (t > ASI[2] + 0.1) brazo(kx + 7, ky + 15, lerp(kx + 14, 182, sv(t, ASI[2] + 0.1, ASI[2] + 0.5)), ky + 15); else { brazo(kx + 8, ky + 14, kx + 14, ky + 21); brazo(kx + 14, ky + 21, kx + 8, ky + 26); }
  // el papá: los lentes brillan; en «admitted» se los quita, y asiente
  const as = ASI.reduce((s, e) => s + golpe(t, e, 0.42), 0), q = sv(t, QUITA, QUITA + 0.55), pb = riñen ? Math.max(0, m(3.4, 6)) * 2 : 0, dx = 192 + (riñen ? m(2.4, 3) * 2 : 0) - as * 2, dy = 84 - pb + as * 4 + sv(t, b(0.3709), b(0.3917)) * 1.5; cuerpo(dx, dy, -1); R.rect(ri(dx - 9), ri(dy - 4), ri(dx - 7), ri(dy - 3), S);
  const lx = lerp(dx - 5, dx - 13, q), ly = lerp(dy - 1, dy + 19, q), sube7 = sv(t, QUITA - 0.35, QUITA), LZ = hex('#fff2b8');
  if (riñen) { brazo(dx - 7, dy + 14, dx - 17 + m(4, 9) * 2, dy + 8 + m(3, 9) * 7); } else brazo(dx - 7, dy + 14, lerp(dx - 13, lerp(dx - 9, lx - 1, q), sube7), lerp(dy + 24, lerp(dy + 2, ly + 1, q), sube7));
  for (const i of [-4, 1]) { R.rect(ri(lx + i) - 1, ri(ly) - 1, ri(lx + i) + 2, ri(ly) + 2, S); R.rect(ri(lx + i), ri(ly), ri(lx + i) + 1, ri(ly) + 1, LZ); } R.pset(ri(lx) - 1, ri(ly), LZ); if (q > 0) chispa(lx, ly - 2, li(t, QUITA + 0.3, QUITA + 0.85), 6);
  // las palabras que se tiran: rayas y rayos
  if (riñen) for (let k = 0; k < 4; k++) { const f = (t * 1.8 + k / 4) % 1, d = k % 2 ? 1 : -1, X = 168 - d * 9 + d * f * 18, Y = 72 + (k >> 1) * 7 + Math.sin(f * 5) * 2, cc = H('#c8262e', '#7a2a8a')[k % 2]; if (k < 2) rej(['..kk', '.kk.', 'kkkk', '.kk.', 'kk..'], X - 2, Y - 2, { k: cc }); else rej(['kk', 'kk', 'kk', '..', 'kk'], X - 1, Y - 2, { k: cc }); }
  R.recorte(null);
  { let i = 0; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++, i++) if (antes[i] === REJA) R.pset(x, y, REJA); }
  // Atom, dormido en la mecedora, y la pompa que respira con él
  const ro = Math.sin(t * 1.7) * 0.07, zz = t > b(0.3251), r = atom(ri(226 + Math.sin(ro) * -14), 150, t, { dir: 1, sombra: false, pose: zz ? 'quieto' : 'piensa', fase: zz ? dormido(t) : 0, cara: 'normal' }); if (zz) { const p = 1.5 + (0.5 + 0.5 * Math.sin(t * 2.2)) * 4, [cx, cy] = r.centro.map(ri); R.disco(cx + 3 + p, cy + 1 - p * 0.4, p + 0.8, H('#4a7ab0')[0]); R.disco(cx + 3 + p, cy + 1 - p * 0.4, p, H('#c0e4ff')[0]); R.pset(ri(cx + 2 + p * 0.7), ri(cy - p * 0.8), 0xffffffff); }
};
''' + r'''
// ── 8 ── el tribunal soñado: los que le ganaron tiran rollo tras rollo
const TIROS = [b(0.525), b(0.5521), b(0.5771), b(0.6), b(0.6229), b(0.6437), b(0.6624), b(0.6979), b(0.7228), b(0.7437)], CAE8 = [[132, 161], [84, 161], [117, 162], [101, 161], [138, 156], [92, 156], [125, 156], [109, 156], [84, 152], [130, 151]], VENCE = b(0.6866);
const p8 = (t) => {
  const o = { encuadre: 'tribunal', camara: 'general', foco: 'banquillo' }; T.sueno(R, t, o);
  // la luz también cae sobre el jurado cuando la voz lo nombra
  const luz = sv(t, b(0.6208), b(0.6458)); if (luz > 0) { for (let y = 20; y < 112; y++) { const e = 8 + (y / 112) * 26; for (let x = ri(272 - e); x <= 272 + e; x++) if (by(x, y) < 0.42 * luz * (1 - Math.abs(x - 272) / e) + 0.08) R.pset(x, y, mz(R.pget(x, y), H('#fff0c0')[0], 0.42)); } }
  const brinca = TIROS.reduce((s, e) => s + golpe(t, e - 0.16, 0.3), 0), prox = TIROS.find((e) => e > t), carga = prox != null && prox - t < 0.3, venc = t > VENCE;
  const oc = R.actor(venc ? CL.octavioLaurelCL : CL.octavioCL, 265, 118, t, { dir: -1, habla: Math.sin(t * 15) > 0.1, sonrisa: venc, brazos: entre(t, VENCE, VENCE + 0.28), sostiene: entre(t, VENCE, VENCE + 0.28) ? undefined : carga ? [270, 92] : [256, 102], salto: brinca * 3 + golpe(t, VENCE, 0.4) * 5 });
  if (carga) rollo(oc.mano[0] + 2, oc.mano[1] - 3, 0.5);
  // Cleopatra en el banquillo: mira caer cada rollo, dice que no y se encoge
  const ult = TIROS.filter((e) => e + 0.75 < t).length, no = entre(t, b(0.6145), b(0.6541)), dir8 = no ? (Math.sin(t * 13) > 0 ? 1 : -1) : ult % 2 ? -1 : 1;
  act(CL.cleopatraCL, 93, 157, t, { dir: dir8, sombra: false, sorpresa: TIROS.some((e) => entre(t, e + 0.55, e + 0.8)) && !no, triste: t > b(0.5541), salto: TIROS.slice(0, 5).reduce((s, e) => s + golpe(t, e + 0.72, 0.2), 0) * 2 });
  T.suenoDelante(R, t, o);
  // el estandarte de la victoria, que se desenrolla del parapeto
  const de = sv(t, VENCE, VENCE + 0.4); if (de > 0) { const L = ri(44 * de), ST = H('#7a2a8a', '#a04ab0', '#561c64'); R.rect(248, 110, 298, 113, K); R.rect(249, 111, 297, 112, ORO[2]); for (let j = 0; j <= L; j++) for (let i = 0; i <= 42; i++) { const on = Math.sin(t * 3 + i * 0.3 + j * 0.1), bo = i === 0 || i === 42 || j === L; if (j > L - 5 && Math.abs((i % 14) - 7) < 7 - (L - j) * 1.5 - 1 && de >= 1) continue; R.pset(252 + i, 113 + j, bo ? K : i < 3 || i > 39 ? ORO[2] : ST[on > 0.5 ? 1 : on < -0.6 ? 2 : 0]); }
    if (de > 0.75) for (const d of [-1, 1]) for (let k = 0; k < 9; k++) { const an = 1.45 - k * 0.3, X = 273 + d * Math.cos(an) * 12 * (k === 8 ? 0.8 : 1), Y = 133 + Math.sin(an) * 12; R.disco(X, Y, 2.2, ORO[1]); R.pset(ri(X), ri(Y) - 1, ORO[3]); R.pset(ri(X + d), ri(Y), ORO[2]); } chispa(273, 121, li(t, VENCE + 0.45, VENCE + 1), 6); }
  // los rollos que vuelan y se amontonan
  TIROS.forEach((e, k) => { const u = (t - e) / 0.75, [X, Y] = CAE8[k]; if (u < 0) return; if (u < 1) { const x = lerp(262, X, u), y = lerp(92, Y, u) - Math.sin(u * Math.PI) * (52 + (k % 3) * 6); for (let q = 1; q < 6; q++) { const v = Math.max(0, u - q * 0.022), xx = ri(lerp(262, X, v)), yy = ri(lerp(92, Y, v) - Math.sin(v * Math.PI) * (52 + (k % 3) * 6)); if (q > 2) { R.pset(xx, yy, ORO[3]); R.pset(xx, yy + 1, ORO[2]); } } rollo(x, y, t * 11 + k); } else rollo(X, Y - golpe(t, e + 0.75, 0.2) * 3, (hs(k, 7) - 0.5) * 0.7); });
  TIROS.forEach((e, k) => salta(CAE8[k][0], CAE8[k][1], t, e + 0.75, 8, H('#fff4d0', '#c8a868', '#c8a0ff'), k, { ancho: 30, alto: 6, dura: 0.45 }));
  T.sueno_(R, t, 1);
};

// ── 9 ── la silla vacía del defensor
const SIENTA = b(0.9632), NADIE = b(0.9478);
const p9 = (t) => {
  const si = li(t, SIENTA, SIENTA + 0.85), o = { encuadre: 'silla', sienta: si }; T.rincon(R, t, o);
  // «two thousand years»: el sol y la noche pasan volando, cada vez más deprisa
  const v = li(t, b(0.8457), b(0.9374)), corre = v > 0 && v < 1 ? v * v * 7 : 0;
  if (v > 0 && v < 1) { const f = corre % 1, sx = lerp(48, 270, f), sy = 74 - Math.sin(f * Math.PI) * 48; R.recorte([76, 24, 256, 96]); const TAP = (x, y) => (x > 150 && x < 164) || x > 243 || x < 82 || y > 88; for (let j = -9; j <= 9; j++) for (let i = -9; i <= 9; i++) { const d = Math.hypot(i, j), X = ri(sx + i), Y = ri(sy + j); if (d < 9 && !TAP(X, Y)) R.pset(X, Y, d < 6 ? ORO[3] : by(X, Y) < 1.6 - d * 0.16 ? ORO[2] : R.pget(X, Y)); } R.recorte(null);
    const cl = Math.sin(f * Math.PI); for (let y = 24; y < 180; y++) for (let x = 0; x < 320; x++) { const b2 = 1 - Math.abs(x - sx - (y - 60) * (sx - 160) * -0.006) / 46; if (b2 > 0 && by(x, y) < b2 * 0.5 * cl) R.pset(x, y, mz(R.pget(x, y), H('#ffd890')[0], 0.34)); } }
  const alza = t > SIENTA + 0.55;
  act(CL.cleopatraCL, 207, 132, t, { dir: -1, triste: !alza, sonrisa: alza, sorpresa: entre(t, SIENTA + 0.2, SIENTA + 0.55), sombra: false, salto: golpe(t, SIENTA + 0.55, 0.3) * 4 });
  T.rinconDelante(R, t, o);
  // la tela de araña que crece en la silla vacía, y su dueña
  const te = li(t, b(0.854), b(0.9332)), ro9 = li(t, SIENTA + 0.1, SIENTA + 0.45); if (te > 0 && ro9 < 1) { const HB = hex('#e8e4ff'), OX = 100, OY = 86, RR = 30; for (let k = 0; k < 6; k++) { const an = 0.05 + k * 0.3, L = RR * Math.min(1, te * 2.4 - k * 0.12) * (1 - ro9 * 0.6); for (let q = 0; q < L; q++) if (q % 5 !== 4) R.pset(ri(OX + Math.cos(an) * q), ri(OY + Math.sin(an) * q + ro9 * q * 0.8), mz(R.pget(ri(OX + Math.cos(an) * q), ri(OY + Math.sin(an) * q)), HB, 0.8)); } for (let m2 = 1; m2 < 5; m2++) { if (te < 0.3 + m2 * 0.13) continue; const r = m2 * 6; for (let k = 0; k < 5; k++) { const a0 = 0.05 + k * 0.3, a1 = a0 + 0.3; for (let q = 0; q <= 8; q++) { const u = q / 8, an = a0 + (a1 - a0) * u, rr = r - Math.sin(u * Math.PI) * 1.6; R.pset(ri(OX + Math.cos(an) * rr), ri(OY + Math.sin(an) * rr + ro9 * 12), HB); } } }
    const ax = 126 + Math.sin(t * 1.4) * 1.5, ay = 88 + te * 26 + Math.sin(t * 3) * 2 + ro9 * 40; R.linea(126, 86, ri(ax), ri(ay) - 3, HB); R.disco(ax, ay, 3, K); R.disco(ax, ay - 0.5, 2, hex('#6a4a9a')); for (const d of [-1, 1]) for (let q = 0; q < 3; q++) { R.pset(ri(ax + d * 4), ri(ay - 2 + q * 2 + Math.sin(t * 12 + q) * 0.7), K); R.pset(ri(ax + d * 5), ri(ay - 1 + q * 2), K); } R.pset(ri(ax) - 1, ri(ay), 0xffffffff); R.pset(ri(ax) + 1, ri(ay), 0xffffffff); }
  // Atom: espera, señala la silla vacía y da un brinco cuando alguien se sienta
  const baila = t > SIENTA + 0.45, vi = sv(t, P9 + 0.1, P9 + 1.1), ax = lerp(262, 214, vi);
  atom(ax, 173, t, { s: 1.5, dir: -1, pose: vi < 1 ? 'camina' : baila ? 'brazos' : t > NADIE - 0.05 ? 'senala' : 'piensa', cara: baila ? 'sonrisa' : t > NADIE - 0.05 ? 'sorpresa' : v > 0.15 ? 'triste' : 'normal', salto: baila ? Math.abs(Math.sin((t - SIENTA - 0.45) * 8)) * 7 : 0 });
  if (si > 0.3 && si < 1) { chispa(110, 60, li(si, 0.35, 0.8), 5, ORO[3]); chispa(158, 50, li(si, 0.5, 0.95), 5, ORO[3]); }
  T.sueno_(R, t, 1);
};

// ── 10 ── de madrugada: una cosa que no la deja en paz
const SUELTA = c(0.0509), BROTA = c(0.097), POSA10 = c(0.1596);
const p10 = (t) => {
  const o = { encuadre: 'madrugada', camara: 'general', libros: lerp(0.1, 1, li(t, P10, c(0.0855))) }; T.rincon(R, t, o);
  // el disco de Isis sale del libro y le da vueltas a la cabeza
  const u = t - BROTA, an = u * 4.6 - 1.2, po = sv(t, POSA10 - 0.3, POSA10), r0 = Math.min(1, u * 2), gx = lerp(161 + Math.cos(an) * 36 * r0, 161, po), gy = lerp(lerp(146, 96 + Math.sin(an) * 9 - Math.sin(u * 9) * 1.5, sv(t, BROTA, BROTA + 0.45)), 92 + Math.sin(t * 5) * 1.5, po), det = Math.sin(an) < 0 && po < 0.5 && u > 0.45;
  const isis = () => { halo(gx, gy, 27, 21, H('#ffb040')[0], 0.34); const al = Math.sin(t * 24) > 0 ? 0 : 1; rej(DISCO, gx - 15, gy - 10 - al, PG, 2); for (let k = 0; k < 6; k++) { const q = (t * 1.6 + k / 6) % 1, ab = an - q * 1.1; if (po < 1) R.pset(ri(161 + Math.cos(ab) * 36), ri(96 + Math.sin(ab) * 9 + q * 7), k % 2 ? ORO[3] : ORO[2]); } };
  if (u > 0 && det) isis();
  const mir = u > 0.3 ? (gx > 162 ? 1 : -1) : Math.floor(t * 1.4) % 2 ? 1 : -1, man = entre(t, c(0.1316), c(0.153));
  R.actor(KJ, 153, 146, t, { dir: po > 0 ? 1 : mir, sorpresa: entre(t, BROTA + 0.05, c(0.1283)), enfado: man, sonrisa: t > POSA10, dedo: man, habla: false });
  T.rinconDelante(R, t, o);
  if (u > 0 && !det) isis();
  // las hojas que pasa: una tras otra mientras lee
  if (t < BROTA) { const f = (t * 1.9) % 1, cs = Math.cos(f * Math.PI), n = Math.abs(cs) * 15; for (let j = 0; j < 9; j++) for (let i = 0; i <= n; i++) R.pset(ri(161 + Math.sign(cs) * i + j * 0.2), ri(142 + j - Math.sin(f * Math.PI) * 11 * (i / 15)), i >= n - 0.6 || j === 0 ? H('#8a6a3a')[0] : j % 3 === 1 && i > 2 ? H('#b89a68')[0] : H('#fff2cc')[0]); }
  // Atom trae otra torre de libros, más alta que él
  const an2 = li(t, P10, SUELTA - 0.1), ax = lerp(58, 104, an2), deja = sv(t, SUELTA - 0.05, SUELTA + 0.15), libre = t > SUELTA + 0.15, sal = libre && u > 0.6 ? golpe(t, c(0.1217), 0.45) * 12 + golpe(t, c(0.1398), 0.45) * 14 : 0;
  const r = atom(ax, 168, t, { s: 1.5, dir: 1, pose: an2 < 1 ? 'sostiene' : libre ? (u > 0.5 ? 'brazos' : 'quieto') : 'sostiene', cara: u > 0.1 ? 'sorpresa' : an2 < 1 ? 'normal' : 'sonrisa', salto: sal + (an2 < 1 ? Math.floor(t * 6) % 2 : 0), sombra: true });
  for (let k = 0; k < 6; k++) { const bam = Math.sin(t * 7) * k * 0.5 * (1 - deja), X = lerp(r.mano[0] + 4, 124, deja) + bam + (k % 2) * 2 - 1, Y = lerp(r.mano[1] + 3, 158, deja) - k * 5, q = LOM[(k * 3 + 1) % 4]; R.rect(ri(X) - 9, ri(Y) - 5, ri(X) + 9, ri(Y), K); R.rect(ri(X) - 8, ri(Y) - 4, ri(X) + 8, ri(Y) - 1, mz(q[0], K, 0.2)); R.rect(ri(X) - 8, ri(Y) - 4, ri(X) + 8, ri(Y) - 4, mz(q[1], K, 0.15)); R.rect(ri(X) - 5, ri(Y) - 4, ri(X) - 4, ri(Y) - 1, ORO[1]); R.rect(ri(X) + 4, ri(Y) - 4, ri(X) + 5, ri(Y) - 1, ORO[1]); }
  salta(124, 158, t, SUELTA + 0.15, 12, H('#e8d8a8', '#a88a58'), 9, { ancho: 40, alto: 8, dura: 0.6 });
};

// ── 11 ── del libro suben los dos, enormes
const SUBE1 = c(0.1991), ISIS = c(0.2818), SUBE2 = c(0.3358), OSI = c(0.3648);
const GENTE = [['vecina2CL', 76, 137, 1], ['ninoCL', 96, 141, 1], ['vecino3CL', 112, 135, 1], ['sacerdotisaCL', 211, 135, -1], ['vecina4CL', 229, 141, -1], ['vecino1CL', 246, 137, -1]];
const p11 = (t) => {
  T.biblioteca(R, t, { encuadre: 'libro', camara: 'general', sale: lerp(0.25, 1, sv(t, P11, c(0.2172))) });
  const RE = [0, 0, 319, 116], s1 = sv(t, SUBE1, SUBE1 + 0.8), s2 = sv(t, SUBE2, SUBE2 + 0.6), junta = sv(t, c(0.377), c(0.3934));
  const luz = (x, u) => { if (u <= 0 || u >= 1) return; for (let y = 40; y < 117; y++) { const e = 17 * Math.sin(u * Math.PI) + 3; for (let x2 = ri(x - e); x2 <= x + e; x2++) if (by(x2 & 255, y) < 0.75 * (1 - Math.abs(x2 - x) / e)) R.pset(x2, y, mz(R.pget(x2, y), ORO[3], 0.7)); } };
  const es1 = t > ISIS, es2 = t > OSI, xi = lerp(126, 131, junta), xo = lerp(181, 176, junta);
  luz(xi + 15, li(t, SUBE1 - 0.1, SUBE1 + 1)); if (s1 > 0) grande(es1 ? CL.cleopatraIsisCL : CL.cleopatraCL, xi, 116 + (1 - s1) * 62 - golpe(t, ISIS, 0.35) * 6, t, { dir: t > SUBE2 ? 1 : t < ISIS && s1 >= 1 ? (Math.sin(t * 2.2) > 0 ? 1 : -1) : 1, brazos: entre(t, ISIS - 0.02, ISIS + 1), sonrisa: true, sostiene: junta > 0 ? true : undefined, dedo: entre(t, c(0.2354), c(0.2699)) }, 2, RE);
  luz(xo + 15, li(t, SUBE2 - 0.1, SUBE2 + 0.8)); if (s2 > 0) grande(es2 ? CL.antonioOsirisCL : CL.antonioCL, xo, 116 + (1 - s2) * 62 - golpe(t, OSI, 0.35) * 6, t, { dir: -1, sonrisa: true, sostiene: junta > 0 ? true : undefined }, 2, RE);
  for (const [e, x] of [[ISIS, xi + 15], [OSI, xo + 15]]) { const u = li(t, e - 0.08, e + 0.55); if (u > 0 && u < 1) { for (let k = 0; k < 40; k++) { const an = k / 40 * 6.283, r = 10 + u * 44; if (by(k, ri(r)) < 1.1 - u) { R.pset(ri(x + Math.cos(an) * r), ri(84 + Math.sin(an) * r * 0.9), ORO[3]); R.pset(ri(x + Math.cos(an) * (r - 1.5)), ri(84 + Math.sin(an) * (r - 1.5) * 0.9), ORO[2]); } } chispa(x - 14, 60, li(u, 0.05, 0.7), 8); chispa(x + 16, 74, li(u, 0.2, 0.9), 6); } }
  // su gente, pequeñita, en las páginas
  GENTE.forEach(([k, x, y, d], i) => { const e = c(0.2337) + i * 0.09, u = li(t, e, e + 0.3); if (u <= 0) return; const fie = entre(t, ISIS + i * 0.04, ISIS + 1.3) || entre(t, OSI + i * 0.04, P12 + 1); act(CL[k], x, y + 0, t, { dir: d, salto: golpe(t, e, 0.3) * 9 + (fie ? Math.abs(Math.sin(t * 7 + i)) * 4 : 0), brazos: fie, sonrisa: true }); });
  T.sueno_(R, t, 1);
};
''' + r'''
// ── 12 ── Isis lo busca
const MUERE = c(0.4593), ANDA12 = c(0.5104), LLEGA12 = c(0.5598), HALLA = c(0.5637), VUELVE = c(0.5729);
const LAMP = ['.....y....', '....yYy...', '....yYy...', '.....y....', 'kk..kkkkk.', 'kck.kLLLck', '.kccccccck', '..kcccck..', '...kkkk...'], PL = { k: K, c: hex('#c8783a'), L: hex('#ffb86a'), y: hex('#ffd048'), Y: hex('#fffbd0') };
const p12 = (t) => {
  const u = sv(t, ANDA12, LLEGA12), xI = lerp(78, 172, u), anda = u > 0 && u < 1, OX = 216, mira = entre(t, c(0.4857), c(0.5005)), hx = xI + (mira ? -12 : 38), o = { encuadre: 'nilo', camara: 'general', lampara: [ri(hx + 4), 146], dibujaLampara: false }; T.sueno(R, t, o);
  const m = li(t, MUERE, MUERE + 1.2), v = li(t, VUELVE, VUELVE + 0.85), osi = (x, op) => { sombra(x + 15, 157, 16); grande(CL.antonioOsirisCL, x, 157, t, op, 2); };
  // Osiris, al lado de Isis, se deshace en polvo de oro que se va hacia los juncos
  if (m < 1) polvo(() => osi(124, { dir: -1, sonrisa: t < MUERE - 0.25, triste: t > MUERE - 0.1, sostiene: t < MUERE }), t, m, [108, 88, 166, 160], 60, -34);
  const es = li(t, MUERE + 0.35, MUERE + 2.2); if (es > 0 && es < 1) for (let k = 0; k < 80; k++) { const q = es * 1.35 - hs(k, 1) * 0.35; if (q <= 0 || q >= 1) continue; const X = lerp(140, OX + 15, q) + Math.sin(q * 9 + k) * 4, Y = lerp(124, 146, q) - Math.sin(q * Math.PI) * (32 + hs(k, 2) * 18); R.pset(ri(X), ri(Y), ORO[1 + k % 3]); if (k % 2 === 0) { R.pset(ri(X) + 1, ri(Y), ORO[3]); R.pset(ri(X), ri(Y) + 1, ORO[2]); } }
  // la corona que queda entre los juncos; al hallarla sube y él se forma debajo
  const sube = sv(t, HALLA, HALLA + 0.35); if (t > HALLA && v < 1) halo(OX + 15, 124, 34, 40, ORO[2], 0.36 * sube);
  if (v > 0) polvo(() => osi(OX, { dir: -1, sonrisa: true, sostiene: t > c(0.6059) ? true : undefined }), t, 1 - v, [OX - 18, 88, OX + 46, 160], 0, -40);
  if (v < 0.8 && t > MUERE + 1.6) { const cy = lerp(134, 92, sube); rej(ATEF, OX + 3, cy, PG, 2); chispa(OX + 15, cy + 2, (t * 1.1) % 1, 6); }
  // Isis: se asusta, lo busca a un lado y a otro, aparta los juncos y le tiende la mano
  sombra(xI + 15, 157, 16); const r = grande(CL.cleopatraIsisCL, xI, 157, t, { dir: mira ? -1 : 1, anda, sonrisa: t < MUERE || t > VUELVE + 0.3, sorpresa: entre(t, MUERE + 0.05, c(0.4857)) || entre(t, HALLA, VUELVE + 0.3), triste: entre(t, c(0.4857), HALLA), sostiene: true }, 2);
  { const X = r.mano[0] + (mira ? -13 : -5), Y = r.mano[1] - 14; halo(X + 10, Y + 4, 20, 20, H('#ffe090')[0], 0.42); rej(LAMP, X, Y + (Math.sin(t * 12) > 0 ? 0 : 0), PL, 2); }
  T.suenoDelante(R, t, o);
  // los juncos, delante: se abren y se tumban cuando ella llega
  const ab = sv(t, LLEGA12 - 0.1, HALLA + 0.22); for (let k = 0; k < 27; k++) { const bx = 206 + k * 1.95, d = k < 13 ? -1 : 1, L = (34 + (k * 7) % 17) * (1 - ab * 0.62), inc = d * (2 + ab * (20 + (k * 5) % 9)) + Math.sin(t * 2 + k) * 2, V = H('#2c6a5a', '#4a9a74', '#7ac890'); let X = bx, Y = 164; for (let q = 0; q < L; q++) { const f = q / L; X = bx + inc * f * f; Y = 164 - q; R.pset(ri(X) + 1, ri(Y), H('#12304a')[0]); R.pset(ri(X), ri(Y), V[q > L * 0.7 ? 2 : k % 2]); } for (let j = -3; j <= 3; j++) { R.pset(ri(X) + j, ri(Y) - 3 + Math.abs(j), V[2]); R.pset(ri(X) + j, ri(Y) - 2 + Math.abs(j), V[1]); } if (k % 4 === 0) R.rect(ri(X), ri(Y) - 5, ri(X) + 1, ri(Y) - 2, H('#a87a4a')[0]); }
  chispa(209, 124, li(t, c(0.6026), c(0.6256)), 8);
  T.sueno_(R, t, 1);
};

// ── 13 ── la barca hacia el templo de los dos dioses
const CAE13 = c(0.6569), TEMP = c(0.7985), DIOS = c(0.8249);
const p13 = (t) => {
  const o = { encuadre: 'nilo', camara: 'cerca', vela: lerp(0.2, 1, sv(t, P13, c(0.6915))) }, g = T.sueno(R, t, o), en3 = sv(t, c(0.7541), TEMP), cx = ri(lerp(133, 126, li(t, P13, P14))), LU = H('#2c2a5a', '#ffe8a0', '#e0a848', '#fff8d8'), PI = H('#3a3868', '#4c4a80', '#26244e');
  // lo del barco que va por delante del templo: el camarín, el farol y el cabo
  const barco = copia(60, 96, 122, 134);
  // el templo en su isla, delante de la luna: oscuro primero; en «temple» se enciende
  R.recorte([54, 30, 169, 131]);
  if (en3 > 0) halo(cx, 86, 66 * en3, 56 * en3, ORO[2], 0.3 * en3);
  const muro = (x0, x1, y0, y1, tal) => { for (let y = y0; y <= y1; y++) { const f = (y - y0) / (y1 - y0), a0 = ri(lerp(x0 + tal, x0, f)), a1 = ri(lerp(x1 - tal, x1, f)); for (let x = a0; x <= a1; x++) { const bo = x === a0 || x === a1 || y === y0, fila = (y - y0) / 7 | 0, jun = (y - y0) % 7 === 6 || (x - x0 + fila * 6) % 13 === 0, base = mz(PI[jun ? 2 : x < (a0 + a1) / 2 ? 1 : 0], jun ? LU[2] : by(x, y) < 0.86 - f * 0.55 ? H('#ffdc8c')[0] : H('#dca860')[0], en3); R.pset(x, y, bo ? mz(K, H('#8a5a28')[0], en3 * 0.6) : base); } } };
  for (let i = -44; i <= 44; i++) { const h2 = 6 * Math.sqrt(Math.max(0, 1 - (i / 44) ** 2)); for (let j2 = 0; j2 <= h2 + 6; j2++) R.pset(cx + i, ri(124 - h2 + j2), mz(PI[2], j2 < 2 ? LU[2] : H('#6a4a48')[0], en3 * 0.7)); }
  muro(cx - 13, cx + 13, 80, 121, 0); muro(cx - 38, cx - 11, 62, 121, 4); muro(cx + 11, cx + 38, 62, 121, 4);
  for (const d of [-1, 1]) { const px = cx + d * 24; R.rect(px - 12, 57, px + 12, 62, K); R.rect(px - 11, 58, px + 11, 61, mz(PI[1], ORO[2], en3)); for (let q = -10; q <= 10; q += 3) R.pset(px + q, 60, mz(PI[2], ORO[0], en3));
    // los estandartes de los pilonos
    const mx = px + d * 7; R.rect(mx, 68, mx + 1, 118, mz(PI[2], H('#8a4a28')[0], en3)); for (let q = 0; q < 8; q++) R.pset(ri(mx + 2 + q), ri(69 + Math.sin(t * 5 - q * 0.6) * 1 + (q >> 2)), mz(PI[1], hex(d < 0 ? '#e8483a' : '#3a9a6a'), 0.3 + en3 * 0.7)); for (let q = 0; q < 8; q++) R.pset(ri(mx + 2 + q), ri(70 + Math.sin(t * 5 - q * 0.6) * 1 + (q >> 2)), mz(PI[1], hex(d < 0 ? '#e8483a' : '#3a9a6a'), 0.3 + en3 * 0.7)); }
  R.rect(cx - 14, 76, cx + 14, 81, K); R.rect(cx - 13, 77, cx + 13, 80, mz(PI[1], ORO[1], en3)); R.disco(cx + 0.5, 78.5, 2.4, mz(PI[0], hex('#e8483a'), en3));
  for (let y = 90; y <= 122; y++) for (let x = cx - 7; x <= cx + 7; x++) R.pset(x, y, x === cx - 7 || x === cx + 7 || y === 90 ? K : mz(K, by(x, y) < 0.35 + (y - 90) / 50 ? LU[3] : ORO[2], 0.15 + en3 * 0.85));
  // los dos dioses, encima de los pilonos: el disco de Isis y la corona de Osiris
  for (const [d, G] of [[-1, DISCO], [1, ATEF]]) { const u = sv(t, DIOS - 0.4 + (d > 0 ? 0.22 : 0), DIOS + (d > 0 ? 0.22 : 0)), px = cx + d * 24; if (u <= 0) continue; halo(px, 45, 24 * u, 18 * u, H('#ff9a30')[0], 0.5); R.recorte([54, ri(56 - 24 * u), 169, 56]); rej(G, px - (d < 0 ? 15 : 12), 36 + (1 - u) * 22, PG, 2); R.recorte([54, 24, 169, 131]); chispa(px, 40, li(t, DIOS - 0.1 + (d > 0 ? 0.22 : 0), DIOS + 0.6), 8); }
  if (en3 > 0) for (let k = 0; k < 26; k++) { const q = (t * 0.5 + hs(k, 1)) % 1; if (q < en3) R.pset(ri(cx + (hs(k, 2) - 0.5) * 90), ri(118 - q * 74), k % 2 ? ORO[3] : ORO[2]); }
  R.recorte(null);
  { let i = 0; const yb = g.suelo - 138; for (let y = 96; y <= 134; y++) for (let x = 60; x <= 122; x++, i++) { const f = (x - 74) / 36; if ((x >= 74 && x <= 111 && y >= 100 + yb) || (x > 111 && x <= 121 && y >= 110 + yb && y <= 126 + yb)) R.pset(x, y, barco[i]); } }
  R.linea(170, ri(28 + g.suelo - 138 + (206 - 170) / 150 * 90), 112, ri(28 + g.suelo - 138 + (206 - 112) / 150 * 90), hex('#6a6aa0'));
  // Kathleen ata cabos: piensa, cae en la cuenta y señala; Cleopatra-Isis mira el templo y alza los brazos
  const cae = t > CAE13, bri = golpe(t, c(0.7327), 0.8);
  act(KJ, 146, g.suelo, t, { dir: -1, sorpresa: entre(t, CAE13, CAE13 + 0.6), sonrisa: t > CAE13 + 0.6, dedo: cae && t < c(0.8035), habla: entre(t, c(0.6783), c(0.7244)) && Math.sin(t * 15) > 0, sostiene: !cae ? [150, g.suelo - 12] : undefined, salto: golpe(t, CAE13, 0.3) * 4 + (t > c(0.8035) ? golpe(t, c(0.8051), 0.3) * 4 : 0) });
  if (entre(t, CAE13 - 0.05, CAE13 + 1.2)) { const X = 154, Y = ri(g.suelo - 39 - golpe(t, CAE13, 0.3) * 4); R.rect(X - 7, Y - 10, X + 7, Y + 8, K); R.rect(X - 6, Y - 9, X + 6, Y + 7, H('#fdfdff')[0]); R.rect(X - 1, Y - 7, X + 1, Y + 2, H('#e08a20')[0]); R.rect(X - 1, Y + 4, X + 1, Y + 5, H('#e08a20')[0]); R.rect(X - 1, Y + 9, X, Y + 10, K); }
  if (bri > 0) halo(188, g.suelo - 14, 26, 28, ORO[2], 0.55 * bri);
  act(CL.cleopatraIsisCL, 181, g.suelo, t, { dir: t < c(0.7244) ? 1 : -1, brazos: entre(t, c(0.759), c(0.8397)), sonrisa: t > c(0.7244), triste: t < c(0.6981), salto: golpe(t, TEMP, 0.3) * 3 });
  T.suenoDelante(R, t, o);
  // un pez que salta en la estela
  { const u = li(t, c(0.6948), c(0.7178)); if (u > 0 && u < 1) { const X = 262 - u * 26, Y = 166 - Math.sin(u * Math.PI) * 26, d = Math.cos(u * Math.PI) > 0 ? -1 : 1; R.poligono([[X - 6, Y - d * 2], [X, Y - 3], [X + 5, Y + d], [X, Y + 3]], K); R.poligono([[X - 5, Y - d * 2], [X, Y - 2], [X + 4, Y + d], [X, Y + 2]], H('#a8c8f0')[0]); R.pset(ri(X - 3), ri(Y - d), K); R.linea(ri(X + 5), ri(Y + d - 2), ri(X + 7), ri(Y + d * 3), H('#6a8ac0')[0]); } salta(262, 166, t, c(0.6948), 10, H('#dce8ff', '#8ab0e0'), 4, { ancho: 24, alto: 9, dura: 0.5 }); salta(236, 166, t, c(0.7178), 12, H('#dce8ff', '#8ab0e0'), 5, { ancho: 30, alto: 10, dura: 0.5 }); }
  T.sueno_(R, t, 1);
};

// ── 14 ── a espaldas de los romanos
const OJO = c(0.9583), YA = c(0.983);
const p14 = (t) => {
  const quieto = entre(t, OJO, YA), tp = Math.min(t, OJO) + Math.max(0, t - YA), av = (tp - P14) * 27, X = 88 + av, paso = quieto ? 0 : Math.abs(Math.sin(tp * 5.2)) * 1.6, ax = X - 66, luzT = sv(t, c(0.9056), c(0.9352));
  const hasta = X + 52, o = { encuadre: 'andas', camara: 'general', hasta: ri(hasta), huellas: 1 - (ax + 6 - 8) / (hasta - 8), luzTemplo: luzT }; T.sueno(R, t, o);
  const pr = { dir: 1, anda: !quieto, quieto, sorpresa: quieto, sombra: false };
  R.actor(CL.sacerdote2CL, X + 28, 140 - paso, tp, pr);
  T.c_andas(R, ri(X), ri(138 - paso), quieto ? OJO : t, { tapadas: true });
  R.actor(CL.sacerdote1CL, X - 44, 140 - paso, tp, { ...pr, dedo: false });
  // Atom, el último, barre las huellas; cuando el romano se vuelve, se esconde detrás de la escoba
  const ba = Math.sin(tp * 9), r = atom(ax, 142, tp, { s: 1.25, dir: quieto ? 1 : -1, sombra: false, pose: 'sostiene', cara: quieto ? 'sorpresa' : 'sonrisa' });
  T.c_gagCL(R, ri(r.mano[0] - (quieto ? 2 : 1)), 147, t, { pieza: 'escoba', ang: quieto ? 0 : -0.25 + ba * 0.35, sinSombra: true });
  if (!quieto) for (let k = 0; k < 9; k++) { const q = (tp * 2.4 + k / 9) % 1; R.pset(ri(r.mano[0] - 4 - q * 16), ri(146 - Math.sin(q * 3) * 6 * hs(k, 1)), H('#e8d0b8', '#a890a0')[k & 1]); }
  // los dos legionarios, junto a su fuego, de espaldas a todo: las lanzas clavadas y los escudos
  const SU = 169, F = [258, 170]; halo(F[0], F[1] - 6, 46 + Math.sin(t * 9) * 2, 22, H('#ff9a48')[0], 0.3);
  const lanza = (x, y) => { R.rect(x - 1, y - 40, x + 1, y, K); R.rect(x, y - 39, x, y, H('#b88a54')[0]); R.poligono([[x - 3, y - 40], [x, y - 48], [x + 3, y - 40]], K); R.rect(x, y - 46, x, y - 40, H('#e0e4f0')[0]); R.rect(x - 1, y - 43, x + 1, y - 40, H('#e0e4f0')[0]); };
  const escudo = (x, y) => { sombra(x, y, 9); R.poligono([[x - 8, y - 19], [x - 4, y - 22], [x + 4, y - 22], [x + 8, y - 19], [x + 8, y - 2], [x + 4, y], [x - 4, y], [x - 8, y - 2]], K); R.poligono([[x - 7, y - 18], [x - 4, y - 21], [x + 4, y - 21], [x + 7, y - 18], [x + 7, y - 3], [x + 4, y - 1], [x - 4, y - 1], [x - 7, y - 3]], H('#b8282e')[0]); R.rect(x - 6, y - 18, x - 5, y - 4, H('#e0584a')[0]); R.disco(x + 0.5, y - 10, 3.4, K); R.disco(x + 0.5, y - 10, 2.4, ORO[2]); R.pset(x - 1, y - 12, ORO[3]); for (const [i, j] of [[-3, -17], [3, -17], [-3, -4], [3, -4], [0, -17], [0, -4]]) R.pset(x + i, y + j, ORO[2]); };
  lanza(284, SU - 1); lanza(290, SU - 2); escudo(279, SU + 1);
  for (const d of [-1, 1]) palo(F[0] - 7 * d, F[1], F[0] + 6 * d, F[1] - 3, H('#8a5a34', '#4a2c1c')); for (let j = 0; j < 15; j++) { const v = j / 15, w = (1 - v) * 5 * (0.8 + 0.2 * Math.sin(t * 13 + j)); for (let i = -Math.round(w); i <= w; i++) R.pset(ri(F[0] + i + Math.sin(t * 9 + j * 0.5) * v * 3), F[1] - 3 - j, Math.abs(i) < w * 0.4 && v < 0.6 ? ORO[3] : v < 0.7 ? H('#ffb038')[0] : H('#ff6a2a')[0]); } for (let k = 0; k < 6; k++) { const q = (t * 0.8 + k / 6) % 1; R.pset(ri(F[0] + Math.sin(q * 6 + k) * 5), ri(F[1] - 14 - q * 26), H('#ffb038')[0]); }
  const vuelve = entre(t, OJO - 0.12, YA);
  act(CL.legionarioCL, 208, SU, t, { dir: vuelve ? -1 : 1, enfado: vuelve, habla: t < c(0.9418) && Math.sin(t * 13) > 0.2, dedo: entre(t, c(0.8759), c(0.9155)) });
  act(CL.legionarioCL, 228, SU + 1, t, { dir: 1, sonrisa: true, sostiene: [246, SU - 8] });
  if (vuelve) { const Xb = 237, Yb = 130 - ri(golpe(t, OJO - 0.12, 0.25) * 3); R.rect(Xb - 8, Yb - 10, Xb + 8, Yb + 8, K); R.rect(Xb - 7, Yb - 9, Xb + 7, Yb + 7, H('#fdfdff')[0]); R.icono('?', Xb - 5, Yb - 8, H('#c8262e')[0], H('#f0c0b8')[0], 2); R.poligono([[Xb - 7, Yb + 8], [Xb - 1, Yb + 8], [Xb - 13, Yb + 15]], K); R.poligono([[Xb - 6, Yb + 7], [Xb - 3, Yb + 7], [Xb - 11, Yb + 13]], H('#fdfdff')[0]); }
  T.sueno_(R, t, 1);
};

const efectos = [
  [a(0), 'viento'], [POSA, 'papel'], [CLAVA, 'toc'],
  [a(0.2754), 'rafaga'], [UMBRAL - 0.2, 'puerta'],
  [RUEDA, 'carro'], 
  [SALE4 - 0.05, 'golpecito'], [ORO4, 'brillo'],
  [TIRAP, 'papel'], [ESP[2], 'whoosh'], [CAZA, 'palmada'],
  ...GOL.map((e) => [e, 'golpecito']), [NADA, 'pop'],
  [b(0.375), 'interruptor'],
  [TIROS[0] + 0.75, 'papel'], [TIROS[4] + 0.75, 'papel'], [VENCE, 'rafaga'],
  [b(0.8499), 'tic'], [b(0.9124), 'tic'], [SIENTA + 0.5, 'boom'],
  [SUELTA + 0.12, 'golpecito'], [BROTA, 'brillo'],
  [ISIS, 'brillo'], [OSI, 'campana'],
  [MUERE, 'rafaga'], [VUELVE, 'brillo'],
  [c(0.6948), 'chof'], [TEMP - 0.3, 'campana'],
  [P14 + 0.2, 'pasos'],
];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13], [P14, p14]], {
  efectos, cartela: '1990', año: (t) => (t < P8 ? 1990 : t < P10 ? null : t < P11 ? 1995 : null),
});
''')
