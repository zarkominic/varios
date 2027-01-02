E = {}

# ── ayudas comunes de las tres escenas (se pegan delante de cada cuerpo) ─────────────────────────────────────────────
HJS = r'''
const AT = T.AT, K = hex('#1a1424');
const voz = (t) => Math.min(1, (E.energia(t) || 0) * 1.4);
// un fondo fijo en su búfer (se pinta una vez); nunca R.usar() a secas
const capa = (f) => { let b = null; return () => { if (!b) { b = R.nuevo(); const prev = R.usar(b); f(); R.usar(prev); } return b; }; };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const bz = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const HX = (a) => a.map(hex);
const tn = (rp, v, x, y) => { let l = Math.floor(v); if (v - l > bz(x, y)) l++; return rp[l < 0 ? 0 : l >= rp.length ? rp.length - 1 : l]; };
const rgb = (c) => [c & 255, (c >>> 8) & 255, (c >>> 16) & 255];
const mez = (a, b, u) => { if (u <= 0) return a; if (u >= 1) return b; const A = rgb(a), B = rgb(b); return (0xff000000 | (Math.round(A[2] + (B[2] - A[2]) * u) << 16) | (Math.round(A[1] + (B[1] - A[1]) * u) << 8) | Math.round(A[0] + (B[0] - A[0]) * u)) >>> 0; };
const luz = (cx, cy, rx, col, a, ry = rx) => { for (let y = Math.max(0, Math.floor(cy - ry)); y <= Math.min(179, cy + ry); y++) for (let x = Math.max(0, Math.floor(cx - rx)); x <= Math.min(319, cx + rx); x++) { const d = Math.hypot((x - cx) / rx, (y - cy) / ry); if (d < 1) R.pset(x, y, mez(R.pget(x, y), col, (1 - d) * (1 - d) * a)); } };
const velo = (x0, y0, x1, y1, col, a) => { for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) R.pset(x, y, mez(R.pget(x, y), col, a)); };
const caja = (x0, y0, x1, y1, c, b = K) => { R.rect(x0, y0, x1, y1, b); R.rect(x0 + 1, y0 + 1, x1 - 1, y1 - 1, c); };
// la sombra de contacto bajo los pies (o las ruedas): pegada al suelo
const sombra = (cx, y, rx, a = 0.5) => { cx = Math.round(cx); y = Math.round(y); for (let x = -rx; x <= rx; x++) { const f = 1 - (x / (rx + 1)) ** 2; R.pset(cx + x, y, mez(R.pget(cx + x, y), K, a * f)); if (Math.abs(x) < rx * 0.75) R.pset(cx + x, y + 1, mez(R.pget(cx + x, y + 1), K, a * 0.45 * f)); } };
// un personaje del reparto con su sombra
const act = (def, x, s, t, o = {}) => { sombra(x + 7, s, 7); return R.actor(def, Math.round(x), Math.round(s), t, o); };
// un fondo en dos capas: el cielo (detrás de las nubes) y lo demás (delante), con un hueco marcado donde se ve el cielo
const HUECO = 0xff02fd01 >>> 0;
const capa2 = (fc, fr) => { let a = null, b = null; return { cielo: () => { if (!a) { a = R.nuevo(); const prev = R.usar(a); fc(); R.usar(prev); } return a; }, resto: () => { if (!b) { b = R.nuevo(); b.fill(HUECO); const prev = R.usar(b); fr(); R.usar(prev); } return b; } }; };
const pegar = (b) => { const D = R.buf; for (let i = 0; i < 57600; i++) { const c = b[i]; if (c !== HUECO) D[i] = c; } };
// las zonas tranquilas (Atom y la barra del año): las nubes y los pájaros no pasan por ellas
const enZona = (x, y) => (x >= 272 && y <= 48) || (y <= 22 && x >= 14 && x <= 176);
const discoZ = (cx, cy, r, c) => { for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r && !enZona(x, y)) R.pset(x, y, c); };
// cielo tramado (cols de arriba abajo) con un sol opcional [x, y, r]
const cielo = (y1, cols, o = {}) => { const rp = HX(cols), n = rp.length - 1; for (let y = 0; y <= y1; y++) for (let x = 0; x < 320; x++) { let v = (y / y1) * n + (hs(x >> 3, y >> 2, 3) - 0.5) * 0.25; if (o.sol) v += 1.6 * Math.exp(-Math.hypot(x - o.sol[0], (y - o.sol[1]) * 1.2) / 34); R.pset(x, y, tn(rp, v, x, y)); } if (o.sol) { R.disco(o.sol[0], o.sol[1], o.sol[2] + 2, hex(o.halo ?? '#ffe6a0')); R.disco(o.sol[0], o.sol[1], o.sol[2], hex(o.disco ?? '#fff8d8')); } };
// una nube de tres tonos (sombra, cuerpo, luz)
const nube = (cx, cy, w, c3) => { const n = Math.max(3, Math.round(w / 7)), P = []; for (let k = 0; k < n; k++) P.push([cx - w / 2 + (k + 0.5) * w / n, 2.5 + 3.5 * Math.sin((k + 0.5) / n * Math.PI) + hs(k, w) * 1.5]); for (const [x, r] of P) discoZ(x, cy + 1, r, c3[0]); for (const [x, r] of P) discoZ(x - 0.5, cy, r - 0.8, c3[1]); for (const [x, r] of P) discoZ(x - 1.5, cy - 1.5, r - 2.6, c3[2]); };
// tres capas de nubes a tres velocidades entre y0 e y1
const nubes = (t, y0, y1, c3, o = {}) => { const v = o.v ?? [2, 4.5, 8]; for (let c = 0; c < 3; c++) for (let k = 0; k < (o.n ?? 2); k++) { const w = 22 + c * 9 + hs(k, c) * 14, x = ((hs(k, c, 9) * 420 + t * v[c] * (o.dir ?? 1)) % 420 + 420) % 420 - 50, y = Math.round(y0 + (y1 - y0) * ((c + hs(k, c, 5)) / 3.2)); nube(Math.round(x), y, w, c3.map((q) => mez(q, hex(o.lejos ?? '#9ab8e0'), (2 - c) * 0.18))); } };
// pájaros (una uve que aletea) que cruzan
const pajaros = (t, n, y, c = K, o = {}) => { for (let k = 0; k < n; k++) { const x = ((t * (o.v ?? 14) + k * 23 + (o.x ?? 0)) % 400 + 400) % 400 - 40, yy = Math.round(y + Math.sin(t * 0.7 + k * 2) * 3 + (k % 2) * 5), a = Math.floor(t * 6 + k) % 2, X = Math.round(o.dir === -1 ? 319 - x : x); if (enZona(X, yy)) continue; R.pset(X, yy, c); R.pset(X - 1, yy - a, c); R.pset(X + 1, yy - a, c); R.pset(X - 2, yy - 1 + a, c); R.pset(X + 2, yy - 1 + a, c); } };
// sillares con juntas, vetas y desconchones (rp oscuro → claro)
const sillares = (x0, y0, x1, y1, rp, hF = 8, wF = 16, k = 0) => { for (let y = y0; y <= y1; y++) { const fi = Math.floor((y - y0) / hF), off = (fi & 1) * (wF >> 1), dy = (y - y0) % hF; for (let x = x0; x <= x1; x++) { const co = Math.floor((x - x0 + off) / wF), dx = (x - x0 + off) % wF; let v = 2.2 + (hs(co, fi, k) - 0.5) * 1.1 + (hs(x, y, k) - 0.5) * 0.7; if (dy === 1) v += 0.7; if (dx === 1) v += 0.35; if (dy === hF - 1 || dx === wF - 1) v -= 0.6; if (dy === 0 || dx === 0) v = 0.3; if (hs(x >> 1, y >> 1, k + 7) > 0.985) v -= 1; R.pset(x, y, tn(rp, v, x, y)); } } };
// losas en perspectiva (fuga en (cx, yf))
const losas = (y0, y1, cx, yf, rp, k = 0) => { for (let y = y0; y <= y1; y++) { const p = (y - yf) / (y1 - yf), fila = Math.floor(Math.log(y - yf) * 7.5); for (let x = 0; x < 320; x++) { const u = (x - cx) / p / 22, co = Math.floor(u + (fila & 1) * 0.5); let v = 2 + (hs(co, fila, k) - 0.5) * 1 + (hs(x, y, k) - 0.5) * 0.6 + (y - y0) / (y1 - y0) * 0.5; const fr = Math.abs(u + (fila & 1) * 0.5 - Math.round(u + (fila & 1) * 0.5)) * 22 * p; if (fr < 0.7 || Math.floor(Math.log(y + 1 - yf) * 7.5) !== fila) v = 0.4; R.pset(x, y, tn(rp, v, x, y)); } } };
// una palmera que se mece (tronco anillado, siete palmas)
const palmera = (x, s, h, t, o = {}) => { const tr = HX(o.tronco ?? ['#3a2a1c', '#6a4e30', '#8e6c44']), ho = HX(o.hoja ?? ['#1e3a1c', '#2e5a26', '#4a8a34', '#7ab84a']), b = Math.sin(t * 1.3 + x) * 1.6; for (let j = 0; j < h; j++) { const xx = Math.round(x + Math.sin(j / h * 1.4) * 4 + b * (j / h) ** 2); R.rect(xx - 2, s - j, xx + 2, s - j, j % 4 === 0 ? tr[0] : tr[1]); R.pset(xx - 1, s - j, tr[2]); R.pset(xx + 2, s - j, tr[0]); } const cx = Math.round(x + Math.sin(1.4) * 4 + b), cy = s - h; for (let k = 0; k < 7; k++) { const a = -Math.PI + k / 6 * Math.PI + Math.sin(t * 1.8 + k) * 0.08, L = (o.palma ?? 16) * (k === 3 ? 0.7 : 1); for (let i = 0; i <= L; i++) { const px = cx + Math.cos(a) * i, py = cy + Math.sin(a) * i * 0.55 + (i / L) ** 2 * 7; R.pset(Math.round(px), Math.round(py), ho[1]); R.pset(Math.round(px), Math.round(py) + 1, ho[0]); if (i % 2 === 0 && i > 2) { R.pset(Math.round(px), Math.round(py) + 2, ho[0]); R.pset(Math.round(px), Math.round(py) - 1, ho[2]); } } } R.disco(cx, cy + 1, 2, ho[3]); R.pset(cx - 1, cy + 3, hex('#8a5a2a')); R.pset(cx + 1, cy + 3, hex('#8a5a2a')); };
// una llama pequeña que tiembla (lámparas, antorchas) con su halo
const llama = (x, y, t, s = 1, halo = 18) => { x = Math.round(x); y = Math.round(y); const f = Math.sin(t * 17 + x) > 0 ? 1 : 0; if (halo) luz(x, y - 2, halo, hex('#ffb850'), 0.42); R.rect(x - s, y - 2 * s - f, x + s, y, hex('#e06a1c')); R.rect(x - s + 1, y - 2 * s - 1 - f, x + s - 1, y, hex('#ffb040')); R.pset(x, y - 3 * s - f, hex('#fff0a0')); R.pset(x, y - 1, hex('#fff6d0')); };
// figuras lejanas de 11 px (vida de fondo): túnica, cabeza, piernas que andan
const fig = (x, s, t, ropa, o = {}) => { x = Math.round(x); s = Math.round(s); const h = o.h ?? 11, an = o.anda ? Math.floor(t * 6 + x * 0.3) % 2 : 0, piel = o.piel ?? hex('#c48a5a'), pelo = o.pelo ?? hex('#2a1c14'); if (!o.sinSombra) sombra(x, s, 3, 0.4); R.rect(x - 1, s - 3, x - 1, s - an, K); R.rect(x + 1, s - 3, x + 1, s - 1 + an, K); R.rect(x - 2, s - h + 4, x + 2, s - 3, K); R.rect(x - 1, s - h + 5, x + 1, s - 4, ropa); R.pset(x - 1, s - h + 5, mez(ropa, hex('#ffffff'), 0.3)); R.rect(x - 2, s - h, x + 2, s - h + 3, K); R.rect(x - 1, s - h + 1, x + 1, s - h + 3, piel); R.rect(x - 1, s - h + 1, x + 1, s - h + 1, pelo); if (o.carga) { R.rect(x - 2 + (o.dir ?? 1) * 2, s - h - 3, x + 2 + (o.dir ?? 1) * 2, s - h - 1, o.carga); } if (o.farol) { const fx = x + 3 * (o.dir ?? 1), fy = s - 6; R.pset(fx, fy - 1, K); R.rect(fx - 1, fy, fx + 1, fy + 2, hex('#ffd060')); luz(fx, fy + 1, 10, hex('#ffc860'), 0.45); } };
// una guirnalda de flores (lo que llevan los visitantes)
const guirnalda = (x, y, r = 3) => { x = Math.round(x); y = Math.round(y); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2, px = Math.round(x + Math.cos(a) * r), py = Math.round(y + Math.sin(a) * r * 0.8); R.pset(px, py, k % 3 === 0 ? hex('#e83a4a') : k % 3 === 1 ? hex('#f0c840') : hex('#3a8a3a')); } };
// la corona de oro de laurel
const coronaOro = (x, y, br = 0) => { x = Math.round(x); y = Math.round(y); const P = []; for (let k = 0; k < 20; k++) { const a = k / 20 * Math.PI * 2; P.push([Math.round(x + Math.cos(a) * 6), Math.round(y + Math.sin(a) * 2.6)]); } for (const [px, py] of P) R.rect(px - 1, py - 1, px + 1, py + 1, K); P.forEach(([px, py], k) => { R.pset(px, py, k % 2 ? hex('#c8962a') : hex('#e0b440')); if (py <= y) R.pset(px, py - 1, hex('#f8e08a')); }); R.pset(x, y - 3, hex('#e83a4a')); if (br > 0) { const c = hex('#fff6c0'); for (const [dx, dy] of [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1]]) { R.pset(x - 4 + dx, y - 6 + dy, c); R.pset(x + 5 + dx, y - 8 + dy, c); } } };
// un ramo de flores
const flores = (x, y) => { x = Math.round(x); y = Math.round(y); R.linea(x - 3, y, x + 4, y - 1, hex('#2e5a26')); R.linea(x - 2, y + 1, x + 3, y, hex('#3a7a2a')); for (const [dx, dy, c] of [[4, -2, '#e83a4a'], [5, 0, '#f6f0e0'], [3, -3, '#f0c840'], [6, -1, '#e86ab0'], [4, 1, '#e83a4a']]) { R.pset(x + dx, y + dy, hex(c)); } };
// una estatua: el chibi a escala s con los colores de mármol o bronce (por su luz), sin la página de color
const MARCA = 0xff01fe02 >>> 0;
const estatua = (def, X, suelo, t, s, rp, o = {}) => { const Bf = R.buf, copia = Bf.slice(), W = 30, Hh = 40; for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) Bf[y * 320 + x] = MARCA; R.actor(def, 6, 36, 0, { quieto: true, ...o }); const px = []; for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { const c = Bf[y * 320 + x]; if (c !== MARCA) { const [r, g, b] = rgb(c); px.push([x, y, (0.3 * r + 0.59 * g + 0.11 * b) / 255]); } } Bf.set(copia); for (const [x, y, l] of px) { const X0 = Math.round(X + (x - 13) * s), Y0 = Math.round(suelo + (y - 36) * s); const c = l < 0.12 ? rp[0] : rp[Math.min(rp.length - 1, 1 + Math.floor(l * (rp.length - 1.2)))]; R.rect(X0, Y0, X0 + s - 1, Y0 + s - 1, c); } };
'''

# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
E['am-sema'] = ('La tumba perdida', '''// AM-SEMA (frases 34–35), cartela «30» (30 a. C.); la barra del año: −30, 40 (Calígula), los siglos hasta 2026.
// 1. (hasta «Picture») EL SEMA POR FUERA (fondo local): el mausoleo de tejado escalonado con su recinto, el faro al fondo;
//    una cola de visitantes avanza hacia la puerta y una vecina compra una guirnalda al florista.
// 2. (hasta «going») EL PUERTO (fondo local): la trirreme de Augusto atraca bajo el faro y él salta al muelle en
//    «arrived in Egypt»; dos legionarios saludan, gaviotas.
// 3. (hasta «They») sema cripta general: Augusto baja por la escalera, sube el podio y deja la corona de oro en «crown» y
//    las flores en «flowers»; un legionario espera en la puerta.
// 4. (hasta «replies») LA GALERÍA DE LOS PTOLOMEOS (fondo local): el sacerdote entra con la antorcha y señala los
//    sarcófagos (cerrados) de los Ptolomeos en sus nichos; un ratón cruza.
// 5. (hasta «That's») sema cripta cerca: Augusto niega con la cabeza y en «king» señala el sarcófago con la corona, que
//    brilla; en «not corpses» vuelve a negar; el sacerdote baja la antorcha.
// 6. (hasta «so great») LA PLAZA DE LA ESTATUA (fondo local): la estatua de Alejandro en su pedestal; una madre se la
//    señala a su hijo, un vecino cuelga una guirnalda; «300» en «300 years».
// 7. (hasta el final de la frase) EL TESORO DEL SEMA (fondo local): Calígula entra en «Caligula», coge la coraza de oro
//    del soporte en «took» y se la pone delante en «wear it»; el guardia se queda boquiabierto; Calígula se va.
// 8. (hasta «and even») ALEJANDRÍA EN GUERRA, DE NOCHE (fondo local): incendios en los tejados en «fires», una fila de
//    lanzas que pasa por la muralla en «wars»; la cúpula del Sema a contraluz.
// 9. (hasta «and around») sema siglos general: la ola del 365 entra en la ciudad; un pescador en la peña se asusta.
// 10. (hasta «was already») LA BASÍLICA DE ANTIOQUÍA (fondo local, de lejos): los fieles de espaldas, Crisóstomo en el
//    ambón con las lámparas; en «John Chrysostom» levanta el dedo.
// 11. (hasta «Since») EL AMBÓN DE CERCA (fondo local): Crisóstomo abre los brazos en «where», sube un «?»; en «nobody
//    knew» los fieles se miran y niegan.
// 12. (hasta «for») LOS BUSCADORES DE NOCHE (fondo local): entre ruinas, un arqueólogo cava en «archaeologists», una
//    aventurera alza el farol en «adventurers» y un curioso hurga en «curious»: nada.
// 13. (hasta el final) EL PLANO VIEJO DE ALEJANDRÍA (fondo local): chinchetas en «churches», «mosques» y «cemeteries»;
//    la estrella del Sema se apaga en «nobody has found it» y queda un «?».''', HJS + r'''
const A = (f) => en('augusto', f), B = (f) => en('rastro', f);
const P2 = A(0.195), P3 = A(0.372), P4 = A(0.496), P5 = A(0.601), P6 = A(0.724), P7 = A(0.868), P8 = B(0), P9 = B(0.162), P10 = B(0.320), P11 = B(0.469), P12 = B(0.654), P13 = B(0.832);

// ═══ 1 · EL SEMA POR FUERA ═══
const MAR = HX(['#173f75', '#1f5294', '#2c68b0', '#3c80c8', '#8cbce0']);
const CAL = HX(['#5e4a34', '#8a6e4e', '#b8966a', '#d8bc8e', '#efdcb4']);
const MAR2 = HX(['#6e6658', '#9a917f', '#c4baa4', '#e2d9c4', '#f6f0e2']);
const TEJA = HX(['#5a2418', '#8a3a24', '#b45a34', '#d8804a']);
const ORO = HX(['#7a5418', '#a8822a', '#e0b440', '#f8e08a']);
const faro = (x, base, s = 1, t = 0) => {   // el faro de tres cuerpos con su fuego
  const q = (v) => Math.round(v * s);
  caja(x - q(11), base - q(30), x + q(11), base, MAR2[3]); sillares(x - q(10), base - q(29), x + q(10), base - 1, MAR2, 4, 6, 3);
  for (let k = 0; k < 3; k++) R.rect(x - q(6) + k * q(5), base - q(24), x - q(5) + k * q(5), base - q(20), K);
  caja(x - q(8), base - q(46), x + q(8), base - q(30), MAR2[3]); R.rect(x + q(4), base - q(45), x + q(7), base - q(31), MAR2[1]);
  caja(x - q(5), base - q(56), x + q(5), base - q(46), MAR2[4]); R.rect(x + q(2), base - q(55), x + q(4), base - q(47), MAR2[2]);
  R.rect(x - q(6), base - q(31), x + q(6), base - q(30), MAR2[0]); R.rect(x - q(9), base - q(47), x + q(9), base - q(46), MAR2[0]);
  if (t >= 0) llama(x, base - q(57), t, Math.max(1, Math.round(2 * s)), 0);
};
const fondo1 = capa2(() => cielo(96, ['#4f7fcf', '#6a98da', '#8cb4e6', '#b4d0f0', '#dce8f4']), () => {
  for (let y = 78; y <= 96; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tn(MAR, 1.5 + (y - 78) / 9 + (hs(x >> 2, y, 1) - 0.5) * 0.6, x, y));
  // la isla del faro y el dique
  R.poligono([[196, 80], [282, 80], [292, 86], [186, 86]], CAL[2]); R.linea(186, 86, 292, 86, CAL[0]);
  faro(244, 82, 0.7);
  // la ciudad de enfrente: suelo de tierra y casas encaladas con tejados, en dos filas
  for (let y = 96; y <= 134; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tn(CAL, 1.4 + (hs(x >> 1, y >> 1, 4) - 0.5) * 0.8, x, y));
  for (let k = 0; k < 26; k++) { const x0 = 2 + k * 12 + Math.round(hs(k, 6) * 5), b = 112 + (k % 3) * 3, hg = 6 + Math.round(hs(k, 7) * 6); caja(x0, b - hg, x0 + 9, b, hs(k, 8) > 0.4 ? CAL[3] : MAR2[2]); R.rect(x0 + 1, b - hg - 1, x0 + 8, b - hg, TEJA[1 + (k & 1)]); R.rect(x0 + 3, b - 4, x0 + 4, b - 1, K); }
  for (let k = 0; k < 30; k++) { const x0 = -6 + k * 11 + Math.round(hs(k, 1) * 4), hgt = 8 + Math.round(hs(k, 2) * 10), b = 100 + (k % 2) * 4; caja(x0, b - hgt, x0 + 10, b, hs(k, 3) > 0.5 ? CAL[4] : MAR2[3]); R.rect(x0 + 1, b - hgt - 2, x0 + 9, b - hgt, TEJA[2 + (k & 1)]); R.rect(x0, b - hgt - 1, x0 + 10, b - hgt - 1, TEJA[0]); for (let j = b - hgt + 3; j < b - 2; j += 4) R.rect(x0 + 3, j, x0 + 4, j + 1, K); if (hs(k, 9) > 0.6) R.rect(x0 + 7, b - 5, x0 + 8, b - 1, K); }
  // EL SEMA: recinto, podio, columnata, tejado escalonado de oro
  sillares(40, 112, 214, 134, CAL, 6, 12, 4); R.rect(40, 111, 214, 112, CAL[0]); R.rect(40, 110, 214, 110, CAL[4]);
  for (let x = 44; x < 214; x += 14) { R.rect(x, 106, x + 6, 110, CAL[3]); R.rect(x, 106, x + 6, 106, CAL[4]); R.rect(x, 110, x + 6, 110, CAL[0]); }
  caja(116, 110, 140, 134, hex('#2a1c14')); R.rect(117, 111, 139, 116, hex('#3e2a1e')); R.rect(113, 106, 143, 110, MAR2[4]); R.rect(113, 109, 143, 110, MAR2[1]);
  caja(84, 84, 172, 104, MAR2[3]); sillares(85, 85, 171, 103, MAR2, 5, 10, 5);
  for (let k = 0; k < 3; k++) R.rect(80 - k * 2, 104 + k * 2, 176 + k * 2, 105 + k * 2, MAR2[3 - (k & 1)]);
  R.rect(88, 58, 168, 84, hex('#5a4a3a'));
  for (let k = 0; k < 9; k++) { const cx = 92 + k * 9.5; for (let y = 60; y < 84; y++) { R.pset(Math.round(cx) - 2, y, K); R.pset(Math.round(cx) - 1, y, MAR2[4]); R.pset(Math.round(cx), y, MAR2[3]); R.pset(Math.round(cx) + 1, y, MAR2[1]); R.pset(Math.round(cx) + 2, y, K); } R.rect(Math.round(cx) - 3, 58, Math.round(cx) + 3, 60, MAR2[4]); R.rect(Math.round(cx) - 3, 82, Math.round(cx) + 3, 84, MAR2[2]); }
  caja(84, 52, 172, 58, MAR2[4]); for (let x = 86; x < 172; x += 4) R.rect(x, 55, x + 1, 57, MAR2[1]); R.rect(85, 53, 171, 53, hex('#3a6ac8'));
  for (let k = 0; k < 5; k++) { const w = 40 - k * 8, y = 52 - k * 3; caja(128 - w, y - 3, 128 + w, y, ORO[2]); R.rect(128 - w + 1, y - 2, 128 + w - 1, y - 2, ORO[3]); R.rect(128 + w - 6, y - 2, 128 + w - 1, y - 1, ORO[1]); }
  caja(125, 28, 131, 37, ORO[2]); R.disco(128, 26, 3, ORO[3]); R.pset(127, 25, hex('#fff8d8'));
  // la calle de losas
  losas(134, 179, 128, 60, HX(['#5e4e3e', '#8a7860', '#b8a688', '#d8c8a8', '#ece0c4']), 2);
  for (let x = 0; x < 320; x++) { R.pset(x, 134, CAL[0]); R.pset(x, 135, mez(R.pget(x, 135), K, 0.3)); }
  // ánforas apoyadas en la muralla y un carro de mano
  for (let k = 0; k < 4; k++) { const x = 168 + k * 7; R.disco(x, 129, 3, K); R.disco(x, 129, 2, TEJA[2]); R.rect(x - 1, 122, x + 1, 127, K); R.pset(x, 123, TEJA[3]); R.pset(x - 1, 130, TEJA[3]); }
  caja(56, 124, 84, 131, hex('#8a5a30')); R.disco(62, 133, 3, K); R.disco(62, 133, 2, hex('#6a4020')); R.disco(78, 133, 3, K); R.disco(78, 133, 2, hex('#6a4020')); R.linea(84, 127, 98, 132, K); for (let k = 0; k < 4; k++) R.disco(60 + k * 6, 122, 3, [hex('#d8a03a'), hex('#a83a2a'), hex('#4a8a3a'), hex('#e0c060')][k]);
  // el puesto del florista: toldo a rayas, mesa con guirnaldas y cestas
  for (let x = 228; x <= 300; x++) for (let y = 116; y <= 123 + ((x >> 2) & 1); y++) R.pset(x, y, ((x - 228) >> 3) & 1 ? hex('#e8e0d0') : hex('#2a7a8a'));
  R.rect(228, 116, 300, 116, K); R.rect(230, 124, 231, 150, K); R.rect(297, 124, 298, 150, K);
  // pared del fondo del puesto con cestas colgadas
  for (let k = 0; k < 4; k++) { const x = 238 + k * 16; R.disco(x, 132, 5, K); R.disco(x, 132, 4, hex('#b88a4a')); R.rect(x - 4, 131, x + 4, 131, hex('#8a6030')); guirnalda(x, 130, 3); }
  // un perro dormido a la sombra de la muralla
  R.rect(18, 138, 34, 143, K); R.rect(19, 139, 33, 142, hex('#b8844a')); R.rect(30, 136, 36, 141, K); R.rect(31, 137, 35, 140, hex('#c8945a')); R.pset(33, 138, K); R.rect(19, 139, 22, 139, hex('#d8a86a'));
});
const mesaFlorista = () => {   // la mesa del florista, delante de él
  caja(234, 146, 296, 155, hex('#8a5a30')); R.rect(235, 147, 295, 147, hex('#b8844a')); for (let x = 238; x < 294; x += 6) R.rect(x, 149, x, 154, hex('#6a4020'));
  R.rect(236, 155, 237, 162, K); R.rect(293, 155, 294, 162, K); sombra(265, 163, 30, 0.35);
  for (let k = 0; k < 3; k++) guirnalda(240 + k * 9, 143, 4);
  for (let k = 0; k < 2; k++) { const x = 276 + k * 12; R.rect(x - 4, 140, x + 4, 145, K); R.rect(x - 3, 141, x + 3, 144, hex('#c8a060')); flores(x - 3, 139); }
};
const p1 = (t) => {
  R.copiar(fondo1.cielo());
  nubes(t, 26, 62, HX(['#a8bcd8', '#e8eef6', '#ffffff']), { n: 2 });
  pajaros(t, 3, 40, hex('#f4f4f0'), { v: 10, x: 60 });
  pegar(fondo1.resto());
  llama(244, Math.round(82 - 57 * 0.7), t, 1, 9);
  // velas lejanas en el mar
  for (let k = 0; k < 3; k++) { const x = Math.round((k * 113 + t * (3 + k)) % 340) - 10, y = 84 + k * 3; if (x > 186 && x < 292 && y < 87) continue; R.rect(x, y - 5, x + 3, y - 1, hex('#f4ecdc')); R.rect(x - 2, y, x + 5, y, hex('#5a3a20')); }
  palmera(26, 134, 52, t); palmera(206, 134, 44, t + 2, { palma: 14 });
  // gente lejana en las escaleras del podio y en la puerta
  for (let k = 0; k < 4; k++) { const u = ((t * 0.18 + k / 4) % 1), x = lerp(196, 132, u); fig(x, 133, t, [hex('#e8e0d0'), hex('#c8303a'), hex('#3a6ac8'), hex('#6a8a3a')][k], { anda: true, dir: -1 }); }
  // la cola de visitantes: dan un paso cada poco hacia la puerta
  const cola = [EL.romanoPileo, EL.egipcia, EL.romanoPileo2, EL.escriba1];
  const paso = (k) => { const ciclo = 1.7, n = Math.floor((t + k * 0.12) / ciclo), f = Math.min(1, ((t + k * 0.12) % ciclo) / 0.55); return { dx: -(n + f) * 9, anda: f < 1 }; };
  cola.forEach((d, k) => { const p = paso(k), x = 132 + k * 20 + p.dx + 30; if (x < 104) return; const sy = 154 + (k & 1) * 2, r = act(d, x, sy, t, { dir: -1, anda: p.anda, sostiene: k === 1 ? [x - 2, sy - 11] : undefined }); if (k === 1) guirnalda(r.mano[0], r.mano[1], 3); });
  // la compradora: coge la guirnalda que le da el florista y se pone a la cola
  const fl = act(EL.comercianteAM, 256, 151, t, { dir: -1, sonrisa: true, sostiene: t > 3.2 && t < 4.6 ? [246, 137] : undefined, habla: t > 2.4 && t < 3.4 && Math.sin(t * 9) > 0 });
  if (t > 3.2 && t < 4.6) guirnalda(fl.mano[0], fl.mano[1], 4);
  mesaFlorista();
  const u = tramo(t, 4.8, 7.2), cx = lerp(216, 184, u);
  const cl = act(EL.egipcia2024 ? EL.romanoPileo2 : EL.romanoPileo2, cx, 166, t, { dir: -1, anda: u > 0 && u < 1, sostiene: t > 4.5 ? [cx - 1, 155] : undefined, sonrisa: t > 4.6 });
  if (t > 4.5) guirnalda(cl.mano[0], cl.mano[1], 4);
  // palomas que picotean en primer término
  for (let k = 0; k < 3; k++) { const x = 60 + k * 14 + Math.round(Math.sin(t * 0.8 + k) * 3), y = 170 + (k & 1) * 3, pi = Math.sin(t * 6 + k * 2) > 0.5 ? 1 : 0; R.rect(x - 2, y - 2, x + 2, y, hex('#8a8e9a')); R.rect(x + 2, y - 3 + pi, x + 3, y - 2 + pi, hex('#a8acb8')); R.pset(x + 4, y - 2 + pi, hex('#e0a040')); R.pset(x + 3, y - 3 + pi, K); R.pset(x - 1, y + 1, hex('#e0a040')); R.pset(x + 1, y + 1, hex('#e0a040')); }
};

// ═══ 2 · EL PUERTO: la trirreme de Augusto atraca bajo el faro ═══
const fondo2 = capa2(() => cielo(84, ['#4a78c8', '#6a94d6', '#92b4e4', '#c4d8ee', '#f0e6d4'], { sol: [70, 58, 7] }), () => {
  for (let y = 80; y <= 146; y++) for (let x = 0; x < 320; x++) { const v = 1.2 + (y - 80) / 22 + (hs(x >> 3, y, 2) - 0.5) * 0.7 + (Math.sin(x * 0.21 + y * 1.7) > 0.93 ? 1.4 : 0); R.pset(x, y, tn(MAR, 4.2 - v, x, y)); }
  // la costa lejana y el dique (Heptastadio) hasta la isla del faro
  for (let k = 0; k < 18; k++) { const x0 = k * 11 - 4, hg = 3 + Math.round(hs(k, 3) * 5); R.rect(x0, 80 - hg, x0 + 9, 81, hs(k, 4) > 0.5 ? hex('#d8c8a8') : hex('#c8b490')); R.rect(x0 + 1, 80 - hg, x0 + 8, 80 - hg, TEJA[1]); }
  R.rect(0, 81, 198, 83, CAL[2]); R.rect(0, 83, 198, 83, CAL[0]); for (let x = 4; x < 198; x += 9) { R.rect(x, 84, x + 1, 86, CAL[1]); }
  // la isla del faro: roca con espuma
  R.poligono([[196, 116], [210, 100], [236, 96], [276, 96], [300, 102], [316, 116]], (x, y) => tn(HX(['#3a3446', '#5c5062', '#807280', '#a89cb0']), 2.6 - (y - 96) / 9 + (hs(x >> 1, y >> 1, 5) - 0.5), x, y));
  faro(256, 100, 1.15, -1);
  // el muelle de piedra: sillares grandes, bolardos, cuerdas, ánforas y cajas
  sillares(0, 146, 319, 179, CAL, 9, 22, 6); R.rect(0, 144, 319, 146, CAL[4]); R.rect(0, 147, 319, 147, CAL[0]);
  for (let x = 0; x < 320; x++) R.pset(x, 143, mez(MAR[0], K, 0.3));
  for (const bx of [36, 286]) { R.rect(bx - 4, 132, bx + 4, 147, K); R.rect(bx - 3, 133, bx + 3, 146, hex('#5a5a62')); R.rect(bx - 3, 133, bx - 2, 146, hex('#8a8a94')); R.rect(bx - 5, 132, bx + 5, 134, K); R.rect(bx - 4, 133, bx + 4, 133, hex('#9a9aa4')); }
  for (let k = 0; k < 5; k++) R.disco(52, 152 + k * 0, 6 - k, k & 1 ? hex('#b8945a') : hex('#8a6a3a'));
  for (let k = 0; k < 6; k++) { const x = 262 + (k % 3) * 8, y = 166 - Math.floor(k / 3) * 9; R.disco(x, y, 4, K); R.disco(x, y, 3, TEJA[2]); R.rect(x - 1, y - 8, x + 1, y - 4, K); R.pset(x, y - 7, TEJA[3]); R.pset(x - 1, y - 1, TEJA[3]); }
  caja(10, 158, 30, 172, hex('#8a5a30')); R.rect(11, 164, 29, 164, hex('#6a4020')); caja(14, 150, 28, 158, hex('#a06a38'));
});
const ola = (t) => { for (let k = 0; k < 40; k++) { const x = Math.round((hs(k, 1) * 320 + t * (4 + hs(k, 2) * 6)) % 320), y = 90 + Math.round(hs(k, 3) * 50); if (Math.sin(t * 3 + k) > 0.3) R.rect(x, y, x + 2 + (k % 3), y, hex('#cfe6f6')); } for (let x = 0; x < 320; x++) if (Math.sin(x * 0.4 - t * 3) > 0.6) R.pset(x, 142, hex('#eaf6ff')); };
const p2 = (t) => {
  R.copiar(fondo2.cielo()); nubes(t, 30, 66, HX(['#b4a8b8', '#f0e6e8', '#ffffff']), { n: 2, lejos: '#c4d8ee' }); pajaros(t, 4, 50, hex('#f8f8f4'), { v: 12 });
  pegar(fondo2.resto()); ola(t);
  llama(256, Math.round(100 - 57 * 1.15), t, 2, 14);
  // barcas que cruzan a lo lejos
  for (let k = 0; k < 2; k++) { const x = Math.round((k * 170 + t * 6) % 360) - 20, y = 96 + k * 6; R.rect(x, y, x + 10, y + 1, hex('#5a3a20')); R.rect(x + 4, y - 7, x + 8, y - 1, hex('#f4ecdc')); R.rect(x + 3, y - 8, x + 3, y, K); }
  // la trirreme: llega frenando y se arrima al muelle
  const u = tramo(t, P2, A(0.30)), cx = Math.round(lerp(-70, 116, 1 - (1 - u) ** 2));
  R.trirreme(cx, 132, t, { esc: 2, dir: 1, vela: R.PALA.PURPURA });
  for (let k = 0; k < 4; k++) { const x = cx - 40 + k * 22; if (u < 1) R.rect(x, 135, x + 6, 135, hex('#eaf6ff')); }
  // Augusto en cubierta; en «arrived in Egypt» salta al muelle
  const sa = tramo(t, A(0.326), A(0.345)), ax = lerp(cx - 8, cx + 34, sa), ay = lerp(117, 157, sa) - Math.sin(sa * Math.PI) * 14;
  const ya = t > A(0.345);
  // los legionarios del muelle y el funcionario egipcio
  act(EL.soldadoAM, 196, 160, t, { dir: -1, dedo: ya, sonrisa: ya });
  act(EL.soldadoAM, 222, 158, t, { dir: -1, dedo: ya && t > A(0.35), quieto: false });
  const fx = Math.round(lerp(300, 246, tramo(t, A(0.28), A(0.33))));
  act(EL.escriba1, fx, 162, t, { dir: -1, anda: t > A(0.28) && t < A(0.33), sonrisa: ya, habla: ya && Math.sin(t * 8) > 0 });
  if (sa > 0 && sa < 1) R.actor(EL.augustoAM, Math.round(ax), Math.round(ay), t, { dir: 1, salto: 0, sorpresa: false, sonrisa: true });
  else act(EL.augustoAM, Math.round(ya ? lerp(cx + 34, cx + 46, tramo(t, A(0.35), A(0.37))) : ax), ya ? 157 : 117, t, { dir: 1, anda: ya && t < A(0.37), sonrisa: true, dedo: !ya && t > A(0.26) && t < A(0.30) });
  if (sa >= 1 && t < A(0.345) + 0.25) for (let k = 0; k < 5; k++) R.pset(cx + 40 + k * 3, 157 - (k & 1), hex('#e8dcc0'));
};

// ═══ 3 · LA CRIPTA: Augusto baja y deja la corona de oro y las flores ═══
const p3 = (t) => {
  const g = T.sema(R, t, { encuadre: 'cripta', camara: 'general' });
  const corona = A(0.432) + 0.25, flor = A(0.465) + 0.1;
  if (t > corona) { coronaOro(g.corona[0], g.corona[1] - 1, Math.max(0, 1 - (t - corona) / 0.6)); }
  if (t > flor) flores(g.corona[0] - 18, g.corona[1] + 4);
  // el sacerdote de la tumba espera a la derecha
  act(EL.sacerdoteAmonAM, 246, 152, t, { dir: -1, sonrisa: t > corona });
  // el legionario baja detrás y se queda en la puerta
  const sv = tramo(t, P3 + 0.9, P3 + 1.9); act(EL.soldadoAM, Math.round(lerp(10, 46, sv)), Math.round(lerp(146, 156, Math.min(1, sv * 1.6))), t, { dir: 1, anda: sv > 0 && sv < 1 });
  // Augusto: la escalera, el suelo, los escalones del podio y la corona
  const k1 = tramo(t, P3, P3 + 0.5), k2 = tramo(t, P3 + 0.5, A(0.405)), k3 = tramo(t, A(0.405), A(0.425)), k4 = tramo(t, flor + 0.4, P4 - 0.3);
  let x = lerp(14, 26, k1), y = lerp(140, 152, k1);
  if (k2 > 0) x = lerp(26, 106, k2);
  if (k3 > 0) { x = lerp(106, 134, k3); y = lerp(152, 140, k3); }
  if (k4 > 0) { x = lerp(134, 116, k4); y = lerp(140, 152, k4); }
  const anda = (k1 > 0 && k1 < 1) || (k2 > 0 && k2 < 1) || (k3 > 0 && k3 < 1) || (k4 > 0 && k4 < 1);
  const lleva = t < corona ? 'corona' : t < flor ? 'flores' : null;
  const a = act(EL.augustoAM, x, y, t, { dir: k4 > 0 && k4 < 1 ? -1 : 1, anda, sostiene: lleva ? (t > corona - 0.5 && t < corona ? [g.corona[0] - 6, g.corona[1] - 2] : t > flor - 0.4 && lleva === 'flores' ? [g.corona[0] - 14, g.corona[1] + 2] : true) : undefined, sonrisa: t > corona && t < flor + 0.5 });
  if (lleva === 'corona') coronaOro(a.mano[0] + 2, a.mano[1] + 1, 0); else if (lleva === 'flores') flores(a.mano[0] - 3, a.mano[1]);
  T.semaDelante(R, t, { encuadre: 'cripta', camara: 'general' });
};

// ═══ 4 · LA GALERÍA DE LOS PTOLOMEOS: el sacerdote enseña los sarcófagos (cerrados) en sus nichos ═══
const VF = [150, 86], FAR = [118, 62, 182, 108];
const PIED = HX(['#2a2230', '#4a3e44', '#6e5e58', '#94806e', '#b8a488']);
const fondo4 = capa(() => {
  losas(108, 179, VF[0], VF[1] - 30, HX(['#2a2028', '#4a3a36', '#6e5a4a', '#8e7862', '#a8927a']), 8);
  // paredes en perspectiva: juntas que se acercan al punto de fuga
  const pared = (lado) => { const xa = lado < 0 ? 0 : 182, xb = lado < 0 ? 118 : 319; for (let x = xa; x <= xb; x++) { const f = lado < 0 ? x / 118 : (319 - x) / 137, top = Math.round(lerp(0, 62, f)), bot = Math.round(lerp(150, 108, f)), z = lado < 0 ? 150 - x : x - 150, cz = Math.floor(240 / Math.max(8, z)); for (let y = top; y <= bot; y++) { const v = (y - top) / Math.max(1, bot - top), fila = Math.floor(v * 7), jy = Math.abs(v * 7 - Math.round(v * 7)) * (bot - top) / 7 < 0.6, jx = Math.floor(240 / Math.max(8, z - 1)) !== cz; let c = 2.2 + (hs(cz, fila, lado + 3) - 0.5) * 0.9 + (hs(x, y, 9) - 0.5) * 0.5 - (1 - f) * 0.0 - f * 1.3; if (jy || jx) c = 0.3; R.pset(x, y, tn(PIED, c, x, y)); } } };
  pared(-1); pared(1);
  // techo de casetones
  R.poligono([[0, 0], [320, 0], [182, 62], [118, 62]], (x, y) => tn(PIED, 0.6 + (Math.floor(y / 8) % 2 === 0 && Math.floor((x - 160) / (14 - y * 0.15)) % 2 === 0 ? 0.9 : 0.2) + (hs(x >> 1, y >> 1, 2) - 0.5) * 0.4, x, y));
  // la pared del fondo con la puerta en arco a otra cámara
  sillares(118, 62, 182, 108, PIED.map((c) => mez(c, K, 0.35)), 6, 10, 4);
  R.rect(140, 78, 160, 108, K); R.disco(150, 78, 10, K); R.rect(142, 80, 158, 108, hex('#120e14')); R.disco(150, 80, 8, hex('#120e14'));
  // los nichos con los sarcófagos cerrados de los Ptolomeos (bandas azules y oro, el sol en la tapa)
  const nicho = (lado, f0, f1) => { const X = (f) => lado < 0 ? Math.round(118 * f) : Math.round(319 - 137 * f), T0 = (f) => lerp(0, 62, f), B0 = (f) => lerp(150, 108, f); const x0 = X(f0), x1 = X(f1), yt0 = Math.round(lerp(T0(f0), B0(f0), 0.38)), yb0 = Math.round(lerp(T0(f0), B0(f0), 0.82)), yt1 = Math.round(lerp(T0(f1), B0(f1), 0.38)), yb1 = Math.round(lerp(T0(f1), B0(f1), 0.82)); R.poligono([[x0, yt0], [x1, yt1], [x1, yb1], [x0, yb0]], K); R.poligono([[x0 + lado * -1, yt0 + 1], [x1, yt1 + 1], [x1, yb1 - 1], [x0 - lado * -1, yb0 - 1]], hex('#1c1620'));
    const sx0 = Math.round(lerp(x0, x1, 0.12)), sx1 = Math.round(lerp(x0, x1, 0.88)), st0 = Math.round(lerp(yt0, yb0, 0.45)), sb0 = yb0 - 2, st1 = Math.round(lerp(yt1, yb1, 0.45)), sb1 = yb1 - 2;
    R.poligono([[sx0, st0], [sx1, st1], [sx1, sb1], [sx0, sb0]], (x, y) => tn(HX(['#4a3a2e', '#7a6648', '#a8946e', '#c8b48a']), 2 + (hs(x, y, 1) - 0.5) * 0.6 - (y - st0) / 20, x, y));
    R.poligono([[sx0, st0 - 2], [sx1, st1 - 1], [sx1, st1 + 1], [sx0, st0 + 1]], hex('#e0b440'));
    { const x = Math.round(lerp(sx0, sx1, 0.5)), y0 = Math.round(lerp(st0, st1, 0.5)), y1 = Math.round(lerp(sb0, sb1, 0.5)); R.linea(sx0, Math.round((st0 + sb0) / 2) + 1, sx1, Math.round((st1 + sb1) / 2) + 1, hex('#2a5aa8')); R.linea(x, y0 + 2, x, y1 - 1, hex('#2a5aa8')); }
    const cx = Math.round((sx0 + sx1) / 2), cy = Math.round((st0 + sb0 + st1 + sb1) / 4); R.pset(cx, cy, hex('#f8e08a')); R.pset(cx - 1, cy, hex('#e0b440')); R.pset(cx + 1, cy, hex('#e0b440')); R.pset(cx, cy - 1, hex('#e0b440')); R.pset(cx, cy + 1, hex('#e0b440'));
  };
  for (const [a, b] of [[0.06, 0.34], [0.46, 0.68], [0.76, 0.92]]) { nicho(-1, a, b); nicho(1, a, b); }
  // telarañas en las esquinas de arriba
  for (let k = 0; k < 6; k++) { R.linea(0, k * 4, k * 5, 0, hex('#6a6470')); R.linea(319, k * 4, 319 - k * 5, 0, hex('#6a6470')); }
});
const LAMP4 = [[20, 46], [74, 58], [104, 62], [300, 46], [246, 58], [214, 62]];
const p4 = (t) => {
  R.copiar(fondo4());
  for (const [x, y] of LAMP4) { R.rect(x - 2, y + 2, x + 2, y + 3, hex('#7a5424')); R.rect(x - 1, y + 4, x + 1, y + 5, hex('#5a3a18')); llama(x, y + 1, t + x, 1, 14); }
  // la luz de la puerta del fondo, que viene de otra lámpara
  luz(150, 96, 12, hex('#ff9a40'), 0.35);
  // el ratón que cruza el suelo
  const rx = Math.round(lerp(60, 250, tramo(t, P4 + 0.8, P4 + 2.6))); if (t > P4 + 0.8 && t < P4 + 2.6) { R.rect(rx - 3, 168, rx + 2, 170, hex('#6a6070')); R.rect(rx + 2, 167, rx + 4, 169, hex('#7a7080')); R.pset(rx + 4, 168, K); R.linea(rx - 3, 170, rx - 8, 168 + (Math.floor(t * 12) & 1), hex('#8a7a8a')); R.pset(rx - 2, 171, K); R.pset(rx + 1, 171, K); }
  // el sacerdote entra con la antorcha y la levanta hacia los nichos en «tombs of the Ptolemies»
  const u = tramo(t, P4, P4 + 1.3), x = Math.round(lerp(330, 232, u)), alto = t > A(0.53) && t < A(0.585);
  const mano = alto ? [x - 6, 132] : true;
  const s = act(EL.sacerdoteAmonAM, x, 164, t, { dir: -1, anda: u > 0 && u < 1, sostiene: mano, habla: t > A(0.56) && Math.sin(t * 9) > 0, sonrisa: t > A(0.56) });
  const [mx, my] = s.mano; R.linea(mx, my + 3, mx + 1, my - 6, K); R.linea(mx + 1, my + 3, mx + 2, my - 6, hex('#7a4a20')); R.rect(mx - 1, my - 8, mx + 3, my - 6, hex('#5a3a18'));
  llama(mx + 1, my - 8, t, 2, 34); for (let k = 0; k < 8; k++) { const a = t * 0.6 + k, px = Math.round(mx + Math.sin(a * 1.3) * 16), py = Math.round(my - 6 + Math.cos(a) * 12); R.pset(px, py, hex('#ffe0a0')); }
};

// ═══ 5 · LA CRIPTA DE CERCA: «he venido a ver a un rey, no a unos muertos» ═══
const p5 = (t) => {
  const g = T.sema(R, t, { encuadre: 'cripta', camara: 'cerca' });
  const rey = A(0.644), no = A(0.672);
  coronaOro(g.corona[0], g.corona[1] - 2, t > rey && t < rey + 0.9 ? 1 : 0); flores(g.corona[0] - 22, g.corona[1] + 2); flores(g.corona[0] + 12, g.corona[1] + 2);
  if (t > rey && t < rey + 1.2) { const r = 10 + (t - rey) * 22; for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; R.pset(Math.round(g.corona[0] + Math.cos(a) * r), Math.round(g.corona[1] - 2 + Math.sin(a) * r * 0.5), hex('#fff6c0')); } }
  // Augusto niega con la cabeza (gira a un lado y a otro), señala al rey y vuelve a negar
  const niega = (a, b) => t > a && t < b && Math.floor((t - a) * 6) % 2 === 1;
  const dirA = niega(P5 + 0.1, P5 + 0.9) || niega(no, no + 0.7) ? -1 : 1;
  act(EL.augustoAM, 46, 166, t, { dir: dirA, dedo: t > rey - 0.1 && t < no, enfado: t < P5 + 0.9, sonrisa: t > rey && t < no, habla: t > P5 + 0.2 && t < no + 0.6 && Math.sin(t * 9) > 0 });
  // el sacerdote ofrece la otra galería con la antorcha y luego la baja
  const baja = t > no + 0.3;
  const s = act(EL.sacerdoteAmonAM, 254, 166, t, { dir: baja ? -1 : 1, sostiene: baja ? [258, 156] : [272, 136], sorpresa: t > rey && t < no + 0.3, sonrisa: baja });
  const [mx, my] = s.mano; R.linea(mx, my + 3, mx + 1, my - 6, K); R.linea(mx + 1, my + 3, mx + 2, my - 6, hex('#7a4a20')); R.rect(mx - 1, my - 8, mx + 3, my - 6, hex('#5a3a18')); llama(mx + 1, my - 8, t, 2, 30);
  T.semaDelante(R, t, { encuadre: 'cripta', camara: 'cerca' });
};

// ═══ 6 · LA PLAZA DE LA ESTATUA: casi trescientos años después ═══
const BRONCE = HX(['#1e1a14', '#3a3020', '#5a4a2a', '#7e6a38', '#a88a48', '#d0b064']);
const fondo6 = capa2(() => cielo(100, ['#4a78c8', '#6890d4', '#8eb0e2', '#b8d0ee', '#e4ecf2']), () => {
  // el templo del fondo con frontón y la stoa de columnas
  R.poligono([[38, 66], [102, 40], [166, 66]], (x, y) => tn(MAR2, 3.2 - (y - 40) / 30, x, y)); R.linea(38, 66, 102, 40, MAR2[0]); R.linea(102, 40, 166, 66, MAR2[0]);
  R.poligono([[54, 64], [102, 46], [150, 64]], MAR2[2]); for (let k = 0; k < 5; k++) R.disco(72 + k * 15, 58, 2, MAR2[1]);
  caja(36, 66, 168, 72, MAR2[4]); for (let x = 40; x < 166; x += 6) R.rect(x, 68, x + 2, 70, MAR2[1]);
  for (let y = 72; y <= 118; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tn(HX(['#4a3a2e', '#6e5a46', '#8a7258']), 1 + (y - 72) / 40 + (hs(x >> 2, y >> 2) - 0.5) * 0.4, x, y));
  caja(0, 72, 319, 78, MAR2[3]); for (let x = 2; x < 320; x += 5) R.rect(x, 74, x + 2, 76, MAR2[1]); R.rect(0, 70, 319, 71, TEJA[1]);
  for (let k = 0; k < 17; k++) { const cx = 8 + k * 19; for (let y = 79; y < 116; y++) { R.pset(cx - 3, y, K); R.pset(cx - 2, y, MAR2[4]); R.pset(cx - 1, y, MAR2[3]); R.pset(cx, y, MAR2[3]); R.pset(cx + 1, y, MAR2[2]); R.pset(cx + 2, y, MAR2[1]); R.pset(cx + 3, y, K); } R.rect(cx - 4, 78, cx + 4, 80, MAR2[4]); R.rect(cx - 4, 115, cx + 4, 118, MAR2[2]); }
  // puestos y tiendas dentro de la stoa: telas colgadas, ánforas
  for (let k = 0; k < 16; k++) { const x = 14 + k * 19; if (k % 3 === 0) { for (let y = 84; y < 100; y++) R.rect(x, y, x + 8, y, y % 4 < 2 ? hex('#c8303a') : hex('#e8c860')); } else if (k % 3 === 1) { R.disco(x + 4, 110, 3, K); R.disco(x + 4, 110, 2, TEJA[2]); R.rect(x + 3, 104, x + 5, 108, K); } }
  losas(118, 179, 160, 40, HX(['#6e6052', '#968672', '#bcac92', '#d8caae', '#ece2ca']), 4);
  // el pedestal de mármol con su moldura y relieves
  caja(178, 120, 240, 158, MAR2[3]); sillares(179, 121, 239, 157, MAR2, 12, 20, 6); caja(174, 116, 244, 122, MAR2[4]); caja(172, 156, 246, 162, MAR2[2]); R.rect(173, 157, 245, 157, MAR2[4]);
  R.rect(196, 132, 222, 146, MAR2[1]); R.rect(197, 133, 221, 145, MAR2[2]); R.disco(209, 139, 4, MAR2[4]); R.disco(209, 139, 2, MAR2[1]);
  sombra(209, 163, 40, 0.35);
  // fuente a la izquierda
  R.disco(60, 150, 18, K); R.disco(60, 150, 17, MAR2[2]); R.disco(60, 148, 15, hex('#3c80c8')); R.rect(57, 120, 63, 148, K); R.rect(58, 121, 62, 148, MAR2[3]); R.disco(60, 120, 5, K); R.disco(60, 120, 4, MAR2[4]);
});
const p6 = (t) => {
  R.copiar(fondo6.cielo()); nubes(t, 24, 40, HX(['#a8bcd8', '#e8eef6', '#ffffff']), { n: 2 }); pajaros(t, 3, 30, hex('#2a2a36'), { v: 9 });
  pegar(fondo6.resto());
  palmera(14, 118, 46, t); palmera(290, 118, 50, t + 1.5);
  // el agua de la fuente
  for (let k = 0; k < 6; k++) { const u = ((t * 1.4 + k / 6) % 1), x = Math.round(60 + (k - 2.5) * 3 * u * 2), y = Math.round(116 + u * 30 - Math.sin(u * Math.PI) * 8); R.pset(x, y, hex('#cfe6f6')); R.pset(x, y + 1, hex('#8cbce0')); }
  for (let x = 46; x < 76; x++) if (Math.sin(x * 0.7 - t * 4) > 0.7) R.pset(x, 146, hex('#eaf6ff'));
  // LA ESTATUA de Alejandro en bronce, con una paloma que se le posa en la cabeza en «Alexander»
  estatua(EL.alejandroAM, 209, 116, t, 3, MAR2, { dir: -1, dedo: true });
  for (let k = 0; k < 5; k++) R.pset(200 + k * 3, 60 + k, hex('#f8e8a0'));
  const pal = tramo(t, A(0.74), A(0.76)), px = Math.round(lerp(300, 212, pal)), py = Math.round(lerp(40, 44, pal) - Math.sin(pal * Math.PI) * 8);
  R.rect(px - 2, py - 2, px + 2, py, hex('#8a8e9a')); R.rect(px + 2, py - 3, px + 3, py - 2, hex('#a8acb8')); R.pset(px + 4, py - 2, hex('#e0a040')); if (pal < 1) { R.pset(px - 3, py - 3 - (Math.floor(t * 10) & 1), hex('#a8acb8')); R.pset(px + 1, py - 4 + (Math.floor(t * 10) & 1), hex('#a8acb8')); }
  // un vecino cuelga una guirnalda en el pedestal
  const gu = tramo(t, P6 + 0.6, P6 + 1.8), gx = Math.round(lerp(262, 236, gu)), puesta = t > P6 + 2.2;
  const v = act(EL.romanoPileo, gx, 168, t, { dir: -1, anda: gu > 0 && gu < 1, sostiene: !puesta ? (t > P6 + 1.8 ? [234, 140] : true) : undefined, sonrisa: puesta });
  if (!puesta) guirnalda(v.mano[0], v.mano[1], 4); else { for (let k = 0; k < 3; k++) guirnalda(196 + k * 13, 125, 4); }
  if (puesta) for (let k = 0; k < 3; k++) guirnalda(196 + k * 13, 125, 4);
  // una madre le enseña la estatua a su hijo
  act(EL.egipcia, 116, 170, t, { dir: 1, dedo: t > A(0.75) && t < A(0.82), habla: t > A(0.75) && t < A(0.82) && Math.sin(t * 9) > 0 });
  act(EL.ninoEN, 136, 172, t, { dir: 1, sorpresa: t > A(0.77), salto: t > A(0.80) && t < A(0.83) ? 2 : 0 });
  // gente que pasa por la stoa
  for (let k = 0; k < 3; k++) { const x = ((t * 10 + k * 110) % 360) - 20; fig(x, 117, t, [hex('#e8e0d0'), hex('#3a6ac8'), hex('#c8303a')][k], { anda: true }); }
  // el número: 300 años
  const n = tramo(t, A(0.809), A(0.83)); if (n > 0) R.numero('300', 112, Math.round(lerp(46, 36, n)), { tam: 16, centro: true });
};

// ═══ 7 · EL TESORO DEL SEMA: Calígula se lleva la coraza ═══
const coraza = (x, y, s = 1) => { const q = (v) => Math.round(v * s); x = Math.round(x); y = Math.round(y);
  R.poligono([[x - q(9), y], [x + q(9), y], [x + q(10), y + q(6)], [x + q(8), y + q(16)], [x - q(8), y + q(16)], [x - q(10), y + q(6)]], K);
  R.poligono([[x - q(8), y + 1], [x + q(8), y + 1], [x + q(9), y + q(6)], [x + q(7), y + q(15)], [x - q(7), y + q(15)], [x - q(9), y + q(6)]], (px, py) => tn(ORO, 2.6 - (px - x) / (8 * s) - (py - y) / (16 * s), px, py));
  R.linea(x, y + q(3), x, y + q(13), ORO[1]); R.linea(x - q(6), y + q(7), x - q(1), y + q(8), ORO[1]); R.linea(x + q(1), y + q(8), x + q(6), y + q(7), ORO[1]);
  R.disco(x - q(4), y + q(5), Math.max(1, q(2)), ORO[3]); R.pset(x, y + q(1), hex('#e83a4a'));
  for (let k = -3; k <= 3; k++) { const px = x + q(k * 2.4); R.rect(px - Math.max(0, q(1) - 1), y + q(16), px + q(1), y + q(21), K); R.rect(px - Math.max(0, q(1) - 1), y + q(16), px, y + q(20), hex('#8a5a30')); }
  R.rect(x - q(9), y - q(2), x - q(6), y, K); R.rect(x + q(6), y - q(2), x + q(9), y, K); };
const fondo7 = capa(() => {
  // la pared: zócalo de mármoles de colores, estuco con un friso pintado y nichos con tesoros
  for (let y = 0; y < 150; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tn(HX(['#5a3a2a', '#8a5a3a', '#b87e52', '#d8a070']), 2 - y / 160 + (hs(x >> 2, y >> 2, 3) - 0.5) * 0.35, x, y));
  R.rect(0, 26, 319, 34, hex('#2a5aa8')); for (let x = 0; x < 320; x += 12) { R.rect(x + 2, 28, x + 8, 32, hex('#e0b440')); R.rect(x + 4, 29, x + 6, 31, hex('#a83a2a')); }
  R.rect(0, 25, 319, 25, K); R.rect(0, 35, 319, 35, K);
  for (let k = 0; k < 8; k++) { const x0 = k * 40, c = [hex('#7a1e2a'), hex('#2a5a4a'), hex('#c8a040'), hex('#5a2a6a')][k % 4]; for (let y = 100; y < 150; y++) for (let x = x0; x < x0 + 40; x++) R.pset(x, y, mez(c, (hs(x >> 1, y, k) > 0.7 ? hex('#ffffff') : K), Math.abs(Math.sin(x * 0.2 + y * 0.12 + k)) * 0.25)); R.rect(x0, 100, x0, 150, K); }
  R.rect(0, 98, 319, 100, K); R.rect(0, 99, 319, 99, hex('#e8dcc0'));
  // estantes con escudos redondos, cascos y vasos de oro
  for (const [x0, x1, y] of [[10, 110, 60], [10, 110, 88], [214, 254, 60]]) { R.rect(x0, y, x1, y + 3, K); R.rect(x0 + 1, y + 1, x1 - 1, y + 2, hex('#8a5a30')); }
  for (let k = 0; k < 4; k++) { const x = 22 + k * 25; R.disco(x, 50, 8, K); R.disco(x, 50, 7, ORO[k & 1 ? 1 : 2]); R.disco(x, 50, 4, ORO[3]); R.disco(x, 50, 2, k & 1 ? hex('#a83a2a') : hex('#2a5aa8')); }
  for (let k = 0; k < 4; k++) { const x = 20 + k * 26; R.disco(x, 82, 5, K); R.disco(x, 82, 4, ORO[2]); R.rect(x - 5, 82, x + 5, 87, K); R.rect(x - 4, 82, x + 4, 86, ORO[1]); R.rect(x - 1, 76, x + 1, 78, hex('#c8303a')); }
  for (let k = 0; k < 3; k++) { const x = 222 + k * 13; R.rect(x - 3, 48, x + 3, 59, K); R.rect(x - 2, 49, x + 2, 58, ORO[2 + (k & 1)]); R.rect(x - 4, 47, x + 4, 48, K); }
  // un fresco enmarcado en el centro: el mar con barcos y el faro
  caja(130, 42, 236, 92, hex('#c8a040')); R.rect(133, 45, 233, 89, K); for (let y = 46; y < 89; y++) for (let x = 134; x < 233; x++) R.pset(x, y, y < 66 ? tn(HX(['#8ab4d8', '#b8d0e8', '#e0e8f0']), 2 - (y - 46) / 12, x, y) : tn(MAR, 3 - (y - 66) / 10 + (hs(x >> 2, y) - 0.5) * 0.6, x, y));
  for (const [x, y] of [[156, 72], [196, 78]]) { R.rect(x - 8, y, x + 8, y + 2, hex('#5a3a20')); R.rect(x - 3, y - 9, x + 3, y - 1, hex('#e8dcc0')); R.rect(x, y - 10, x, y, K); }
  caja(214, 56, 222, 66, MAR2[3]); caja(216, 50, 220, 56, MAR2[4]); R.pset(218, 48, hex('#ffb040'));
  for (let x = 130; x <= 236; x += 2) R.pset(x, 42 + ((x >> 1) & 1), hex('#f8e08a'));
  // guirnaldas colgadas del friso
  for (let k = 0; k < 6; k++) { const x0 = 8 + k * 52; for (let i = 0; i <= 40; i++) { const y = 36 + Math.round(Math.sin(i / 40 * Math.PI) * 7); R.pset(x0 + i, y, i % 3 ? hex('#3a7a2a') : hex('#e83a4a')); R.pset(x0 + i, y + 1, hex('#2a5a1e')); } }
  // la puerta de la derecha con la luz de fuera
  R.rect(262, 52, 306, 150, K); R.rect(264, 54, 304, 150, hex('#f4e6c0')); for (let y = 54; y < 150; y++) for (let x = 264; x < 305; x++) R.pset(x, y, tn(HX(['#c8a870', '#e8d4a0', '#f8ecc8', '#fffbe8']), 3 - (y - 54) / 70 + (x > 290 ? -0.6 : 0), x, y));
  for (let y = 60; y < 150; y++) { R.pset(294, y, MAR2[1]); R.rect(295, y, 300, y, MAR2[3]); R.pset(301, y, MAR2[1]); }
  R.rect(258, 48, 310, 52, MAR2[4]); R.rect(258, 52, 310, 52, MAR2[1]);
  // el suelo de mosaico
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const m = ((x >> 3) + (y >> 3)) & 1; R.pset(x, y, tn(HX(['#5a4a3a', '#8a7a64', '#c8b896', '#e8dcc0']), (m ? 2.2 : 1.4) + (y - 150) / 40 + (hs(x, y) - 0.5) * 0.5, x, y)); }
  for (let x = 0; x < 320; x++) { R.pset(x, 150, K); R.pset(x, 151, hex('#3a2a20')); }
  R.poligono([[264, 150], [305, 150], [330, 180], [250, 180]], (x, y) => mez(R.pget(x, y), hex('#fff4d0'), 0.35));
  // el soporte de la coraza: un maniquí de madera en su peana
  R.rect(158, 102, 162, 146, K); R.rect(159, 103, 161, 146, hex('#8a5a30')); caja(148, 144, 172, 150, hex('#6a4020')); R.rect(150, 101, 170, 104, K); R.rect(151, 102, 169, 103, hex('#a06a38'));
});
const p7 = (t) => {
  R.copiar(fondo7());
  for (const x of [128, 196]) { R.rect(x - 1, 112, x + 1, 150, K); R.rect(x, 113, x, 149, hex('#b8823a')); R.rect(x - 4, 148, x + 4, 150, K); R.rect(x - 4, 108, x + 4, 112, K); R.rect(x - 3, 109, x + 3, 111, hex('#e0b440')); llama(x, 107, t + x, 1, 20); }
  for (let k = 0; k < 6; k++) { const a = t * 0.4 + k * 1.1, x = Math.round(284 + Math.sin(a) * 14), y = Math.round(90 + Math.cos(a * 0.7) * 30); R.pset(x, y, hex('#fff8e0')); }
  const coge = A(0.923), pone = A(0.969), entra = tramo(t, A(0.89), coge - 0.15), sale = tramo(t, pone + 0.5, P8 - 0.1);
  const lleva = t > coge;
  if (!lleva) coraza(160, 100, 1.4);
  const x = sale > 0 ? lerp(166, 300, sale) : lerp(300, 166, entra);
  const enPecho = t > pone && sale === 0;
  const c = act(EL.caligulaAM, x, 160, t, { dir: sale > 0 ? 1 : -1, anda: (entra > 0 && entra < 1) || (sale > 0 && sale < 1), sostiene: lleva ? (enPecho ? [x + 7, 146] : true) : (t > coge - 0.3 ? [162, 112] : undefined), sonrisa: lleva, salto: enPecho && t < pone + 0.3 ? 2 : 0 });
  if (lleva) coraza(enPecho ? x + 7 : c.mano[0], enPecho ? 136 : c.mano[1] - 8, enPecho ? 0.8 : 0.8);
  act(EL.soldadoAM, 72, 164, t, { dir: 1, sorpresa: t > coge && t < pone + 0.8, dedo: t > coge + 0.3 && t < coge + 1.2 });
};

// ═══ 8 · ALEJANDRÍA EN GUERRA, DE NOCHE ═══
const fondo8 = capa2(() => { cielo(120, ['#0c0f24', '#161a3a', '#2a1e44', '#5a2a3a', '#a8442a', '#e07a3a']); for (let k = 0; k < 40; k++) { const x = Math.floor(hs(k, 1) * 320), y = Math.floor(hs(k, 2) * 60); if (!enZona(x, y)) R.pset(x, y, hex('#e8e0ff')); } }, () => {
  // la ciudad a contraluz: bloques, tejados y la cúpula escalonada del Sema
  for (let k = 0; k < 22; k++) { const x0 = -6 + k * 15 + Math.round(hs(k, 1) * 6), hg = 18 + Math.round(hs(k, 2) * 26), b = 132; R.rect(x0, b - hg, x0 + 13, b, hex('#1c1424')); R.rect(x0 + 12, b - hg, x0 + 13, b, hex('#2a1c2a')); for (let j = b - hg + 4; j < b - 4; j += 6) for (let i = x0 + 3; i < x0 + 11; i += 4) if (hs(i, j) > 0.55) R.rect(i, j, i + 1, j + 2, hex('#ffb850')); }
  for (let kk = 0; kk < 5; kk++) { const w = 30 - kk * 6, y = 86 - kk * 4; R.rect(150 - w, y - 4, 150 + w, y, hex('#3a2a20')); R.rect(150 - w, y - 4, 150 + w, y - 4, hex('#a8822a')); }
  R.rect(120, 86, 180, 132, hex('#241a20')); for (let k = 0; k < 6; k++) R.rect(124 + k * 10, 90, 126 + k * 10, 124, hex('#3a2a28'));
  // la muralla del primer término con almenas
  sillares(0, 138, 319, 162, HX(['#1a141c', '#2e2430', '#443640', '#5a4a52']), 6, 14, 3);
  for (let x = 0; x < 320; x += 14) R.rect(x, 132, x + 8, 138, hex('#2e2430'));
  for (let y = 162; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tn(HX(['#120e14', '#22181e', '#34262a']), 1.2 + (hs(x >> 1, y >> 1) - 0.5) * 0.9, x, y));
});
const p8 = (t) => {
  R.copiar(fondo8.cielo());
  // las columnas de humo que suben
  for (const [fx, f0] of [[60, 0], [200, 0.4], [262, 1]]) { const on = f0 < 1 ? 1 : tramo(t, B(0.135), B(0.15)); if (!on) continue; for (let y = 20; y < 110; y += 2) { const u = (110 - y) / 90, cx = fx + u * 24 + Math.sin(y * 0.1 - t * 1.6) * 4, r = 3 + u * 9; for (let x = Math.round(cx - r); x <= cx + r; x++) if (bz(x, y) < 0.55 - Math.abs(x - cx) / r * 0.4 && !enZona(x, y)) { R.pset(x, y, hex('#4a3a40')); R.pset(x, y + 1, hex('#3a2c34')); } } }
  pegar(fondo8.resto());
  // fuegos en los tejados (el de la derecha prende en «fires»)
  for (const [fx, fy, f0] of [[60, 104, 0], [200, 98, 0], [262, 110, 1]]) { const on = f0 < 1 ? 1 : tramo(t, B(0.135), B(0.15)); if (!on) continue; luz(fx, fy, 26, hex('#ff8a30'), 0.45 * on); for (let k = 0; k < 9; k++) { const hh = (3 + 8 * hs(k, Math.floor(t * 12))) * on; R.linea(fx - 5 + k, fy, fx - 5 + k, Math.round(fy - hh * (1 - Math.abs(k - 4) / 6)), k % 2 ? hex('#ffd060') : hex('#ff7a20')); } for (let k = 0; k < 4; k++) { const u = (t * 0.8 + k / 4) % 1; R.pset(Math.round(fx + Math.sin(k * 3 + t) * 6), Math.round(fy - 6 - u * 30), hex('#ffb040')); } }
  // la fila de lanzas por la muralla en «wars»
  const w = tramo(t, B(0.09), B(0.25));
  for (let k = 0; k < 9; k++) { const x = Math.round(lerp(-120, 330, w) - k * 16), y = 132 - (Math.floor(t * 5 + k) % 2); if (x < -10 || x > 330) continue; R.rect(x - 2, y - 10, x + 2, y, hex('#0c0a10')); R.disco(x, y - 12, 2, hex('#0c0a10')); R.linea(x + 3, y - 2, x + 3, y - 22, hex('#0c0a10')); R.pset(x + 3, y - 23, hex('#ffd890')); if (k % 3 === 0) { R.linea(x - 3, y - 4, x - 3, y - 20, hex('#0c0a10')); R.rect(x - 9, y - 20, x - 4, y - 15, hex('#6a1a1a')); } }
  // pavesas
  for (let k = 0; k < 14; k++) { const u = (t * 0.25 + hs(k, 5)) % 1, x = Math.round((hs(k, 6) * 320 + t * 8) % 320), y = Math.round(170 - u * 150); if (!enZona(x, y)) R.pset(x, y, u < 0.5 ? hex('#ffb040') : hex('#a84a2a')); }
  // un gato que cruza la calle de abajo
  const gx = Math.round(lerp(-10, 330, tramo(t, P8 + 0.5, P8 + 3.5))); R.rect(gx - 4, 170, gx + 3, 173, hex('#0c0a10')); R.rect(gx + 3, 168, gx + 6, 171, hex('#0c0a10')); R.pset(gx + 4, 167, hex('#0c0a10')); R.pset(gx + 6, 167, hex('#0c0a10')); R.pset(gx + 5, 169, hex('#ffd060')); R.linea(gx - 4, 170, gx - 8, 166, hex('#0c0a10'));
};

// ═══ 9 · LOS SIGLOS: la ola del 365 ═══
const p9 = (t) => {
  const sg = lerp(0.21, 0.45, tramo(t, P9, P10));
  T.sema(R, t, { encuadre: 'siglos', siglo: sg });
  const ola = sg > 0.265 && sg < 0.37;
  act(EL.comercianteAM, 40, 172, t, { dir: 1, sorpresa: ola, dedo: sg > 0.3 && sg < 0.36, triste: sg > 0.37 });
  T.semaDelante(R, t, { encuadre: 'siglos' });
};

// ═══ 10 · LA BASÍLICA DE ANTIOQUÍA, de lejos ═══
const MOS = HX(['#7a5418', '#b8862a', '#e0b440', '#f8d870']);
const fondo10 = capa(() => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tn(HX(['#2a2028', '#4a3a3a', '#6e5a50', '#94806a']), 1.6 + (hs(x >> 2, y >> 2, 6) - 0.5) * 0.5 - y / 400, x, y));
  // el techo de vigas
  for (let y = 0; y < 34; y++) for (let x = 0; x < 320; x++) R.pset(x, y, ((x + Math.round((160 - x) * y / 60)) % 18 < 3) ? hex('#2a1810') : tn(HX(['#3a2418', '#5a3a24', '#7a5030']), 1.4 + (hs(x >> 3, y) - 0.5) * 0.5, x, y));
  R.rect(0, 34, 319, 37, hex('#1c1210'));
  // las ventanas altas con su luz
  for (let k = 0; k < 6; k++) { const x = 18 + k * 56; if (x > 120 && x < 200) continue; caja(x, 42, x + 14, 64, hex('#d8e4f0')); R.disco(x + 7, 42, 7, K); R.disco(x + 7, 42, 6, hex('#e8f0f8')); R.rect(x + 7, 36, x + 7, 64, hex('#8a9ab0')); }
  // el ábside con el mosaico de oro: el cielo de estrellas y la cruz
  R.disco(160, 92, 56, K); R.rect(104, 92, 216, 140, K);
  for (let y = 36; y < 140; y++) for (let x = 105; x < 216; x++) { const d = Math.hypot(x - 160, y - 92); if (y < 92 && d > 55) continue; R.pset(x, y, y < 92 && d > 46 ? tn(HX(['#2a5aa8', '#3a6ac8', '#5a8ad8']), 1 + bz(x, y), x, y) : tn(MOS, 1.6 + (hs(x >> 1, y >> 1, 2) - 0.5) * 1.2 - (y - 50) / 120, x, y)); }
  for (let k = 0; k < 14; k++) { const a = Math.PI + k / 13 * Math.PI, x = Math.round(160 + Math.cos(a) * 51), y = Math.round(92 + Math.sin(a) * 51); R.pset(x, y, hex('#fff8d8')); }
  R.rect(157, 52, 163, 84, hex('#a83a2a')); R.rect(148, 60, 172, 65, hex('#a83a2a')); R.rect(158, 53, 162, 83, hex('#e85a3a')); R.rect(149, 61, 171, 64, hex('#e85a3a'));
  for (let k = 0; k < 10; k++) { const x = 118 + k * 9 + (k > 4 ? 6 : 0), y = 100 + (k % 2) * 4; R.pset(x, y, hex('#fff8d8')); R.pset(x + 1, y, hex('#fff8d8')); }
  for (let k = 0; k < 6; k++) { const x = 114 + k * 18; R.rect(x, 112, x + 8, 138, hex('#e8e0d0')); R.disco(x + 4, 110, 4, hex('#c8946a')); R.rect(x + 1, 112, x + 1, 138, hex('#b8b0a0')); }
  // el altar con su mantel
  caja(140, 126, 180, 140, hex('#e8e0d0')); R.rect(141, 127, 179, 129, hex('#a83a2a'));
  // las columnatas en perspectiva con sus arcos
  for (let k = 0; k < 5; k++) { const f = k / 4, xL = Math.round(lerp(14, 100, f)), xR = Math.round(lerp(306, 220, f)), top = Math.round(lerp(40, 70, f)), bot = Math.round(lerp(178, 140, f)), w = Math.round(lerp(8, 3, f));
    for (const cx of [xL, xR]) { for (let y = top; y < bot; y++) { R.rect(cx - w, y, cx + w, y, MAR2[2]); R.pset(cx - w, y, K); R.pset(cx + w, y, K); R.rect(cx - w + 1, y, cx - w + 1 + Math.max(0, w - 3), y, MAR2[4]); R.pset(cx + w - 1, y, MAR2[1]); } R.rect(cx - w - 2, top - 3, cx + w + 2, top, MAR2[4]); R.rect(cx - w - 2, top, cx + w + 2, top, K); } }
  // el suelo de mármol en perspectiva
  losas(140, 179, 160, 92, HX(['#4a3e38', '#6e6052', '#968672', '#bcac92', '#d8caae']), 12);
  for (let x = 0; x < 320; x++) R.pset(x, 140, K);
  // los rayos de luz de las ventanas
  for (let k = 0; k < 4; k++) { const x0 = [25, 81, 249, 305][k]; R.poligono([[x0 - 4, 64], [x0 + 8, 64], [x0 + 40 * (x0 < 160 ? 1 : -1) + 10, 170], [x0 + 40 * (x0 < 160 ? 1 : -1) - 8, 170]], (x, y) => mez(R.pget(x, y), hex('#fff4d0'), bz(x, y) < 0.3 ? 0.35 : 0.12)); }
});
const ambon = (x, s, esc = 1) => { const q = (v) => Math.round(v * esc); caja(x - q(4), s - q(2), x + q(26), s + q(16), MAR2[3]); sillares(x - q(3), s - q(1), x + q(25), s + q(15), MAR2, q(5), q(9), 7); caja(x - q(6), s - q(4), x + q(28), s - q(1), MAR2[4]); R.rect(x + q(6), s + q(4), x + q(16), s + q(10), hex('#a83a2a')); R.rect(x + q(7), s + q(5), x + q(15), s + q(9), hex('#e0b440')); for (let k = 0; k < 3; k++) R.rect(x + q(26) + k * q(4), s + q(4) + k * q(4), x + q(30) + k * q(4), s + q(16), MAR2[2 - (k & 1)]); };
const fieles = (t, y0, n, esc, sem) => { for (let r = 0; r < n; r++) { const y = y0 + r * 10 * esc, w = 13 * esc; for (let k = 0; k < 320 / w + 1; k++) { const x = Math.round(k * w + (r & 1) * w / 2 + Math.sin(t * 0.8 + k + r) * 0.6), c = [hex('#6a2a3a'), hex('#2a4a6a'), hex('#5a5a3a'), hex('#7a4a2a'), hex('#3a3a4a')][Math.floor(hs(k, r, sem) * 5)], pelo = hs(k, r, sem + 1) > 0.3 ? hex('#2a1c14') : hex('#c8c0b0'); const hr = Math.round(4 * esc), sw = Math.round(6 * esc); R.disco(x, y + hr * 2 + 2, sw + 1, K); R.disco(x, y + hr * 2 + 2, sw, c); R.rect(x - sw, y + hr * 2 + 2, x + sw, y + hr * 3 + 6, c); R.disco(x, y + hr, hr + 1, K); R.disco(x, y + hr, hr, pelo); if (hs(k, r, sem + 2) > 0.7) { R.disco(x, y + hr - 1, hr, hex('#e8e0d0')); } } } };
const p10 = (t) => {
  R.copiar(fondo10());
  // las lámparas colgadas (polícandelas) con sus llamas
  for (let k = 0; k < 4; k++) { const x = [70, 120, 200, 250][k], y = 70 + (k === 1 || k === 2 ? -8 : 0), sw = Math.round(Math.sin(t * 1.1 + k) * 1); R.linea(x, 37, x + sw, y - 4, hex('#5a4a3a')); R.rect(x - 9 + sw, y - 3, x + 9 + sw, y - 2, hex('#a8822a')); for (let j = -2; j <= 2; j++) llama(x + j * 4 + sw, y - 4, t + j, 1, j === 0 ? 14 : 0); }
  for (let k = 0; k < 10; k++) { const a = t * 0.3 + k * 0.9, x = Math.round(60 + (k * 23) % 200 + Math.sin(a) * 6), y = Math.round(80 + Math.cos(a * 1.3) * 30); R.pset(x, y, hex('#fff4d0')); }
  // Crisóstomo en el ambón; en «John Chrysostom» levanta el dedo
  const cr = act(EL.crisostomoAM, 114, 120, t, { dir: 1, dedo: t > B(0.425), habla: Math.sin(t * 8) > -0.2 && voz(t) > 0.2 });
  ambon(108, 120, 1);
  fieles(t, 132, 4, 1.15, 3);
};

// ═══ 11 · EL AMBÓN DE CERCA: «¿dónde está la tumba de Alejandro?» ═══
const fondo11 = capa(() => {
  sillares(0, 0, 319, 179, HX(['#3a2e30', '#5a4a46', '#7e6a5e', '#a08a76', '#c0aa92']), 10, 24, 8);
  // el friso de mosaico y una ventana con su vidrio
  for (let y = 30; y < 44; y++) for (let x = 0; x < 320; x++) R.pset(x, y, ((x >> 2) + (y >> 2)) % 3 === 0 ? MOS[2] : tn(HX(['#1a3a6a', '#2a5aa8']), 1 + bz(x, y), x, y));
  R.rect(0, 29, 319, 29, K); R.rect(0, 44, 319, 44, K);
  caja(196, 54, 236, 110, hex('#c8d8e8')); R.disco(216, 54, 20, K); R.disco(216, 54, 19, hex('#d8e4f0')); for (let y = 36; y < 110; y += 8) R.rect(198, y, 234, y, hex('#8a9ab0')); for (let x = 204; x < 236; x += 8) R.rect(x, 40, x, 109, hex('#8a9ab0'));
  // columnas de mármol con capitel
  for (const cx of [40, 270, 310]) { for (let y = 46; y < 150; y++) { R.rect(cx - 7, y, cx + 7, y, MAR2[2]); R.pset(cx - 7, y, K); R.pset(cx + 7, y, K); R.rect(cx - 5, y, cx - 3, y, MAR2[4]); R.rect(cx + 4, y, cx + 6, y, MAR2[1]); } R.rect(cx - 10, 44, cx + 10, 50, MAR2[4]); R.rect(cx - 10, 50, cx + 10, 50, K); R.rect(cx - 9, 148, cx + 9, 152, MAR2[3]); }
  // un tapiz rojo colgado y candelabros
  for (let y = 56; y < 120; y++) for (let x = 120; x < 160; x++) R.pset(x, y, tn(HX(['#5a1420', '#8a2030', '#b83040']), 1.6 + Math.sin(x * 0.6) * 0.5, x, y)); R.rect(118, 54, 162, 56, hex('#a8822a')); for (let x = 122; x < 160; x += 4) R.rect(x, 120, x + 1, 124, hex('#e0b440'));
  R.disco(140, 86, 8, hex('#e0b440')); R.disco(140, 86, 6, hex('#8a2030')); R.rect(139, 80, 141, 92, hex('#e0b440')); R.rect(134, 85, 146, 87, hex('#e0b440'));
  // el suelo
  losas(150, 179, 160, 60, HX(['#4a3e38', '#6e6052', '#968672', '#bcac92', '#d8caae']), 13); for (let x = 0; x < 320; x++) R.pset(x, 150, K);
});
const p11 = (t) => {
  R.copiar(fondo11());
  for (const x of [176, 252]) { R.rect(x - 1, 118, x + 1, 158, K); R.rect(x, 119, x, 157, hex('#b8823a')); R.rect(x - 5, 156, x + 5, 158, K); R.rect(x - 4, 114, x + 4, 118, K); R.rect(x - 3, 115, x + 3, 117, hex('#e0b440')); R.rect(x - 1, 108, x + 1, 114, hex('#f4ecd8')); llama(x, 107, t + x, 1, 18); }
  const donde = B(0.517), nadie = B(0.596);
  // Crisóstomo en el ambón: abre los brazos en «where» y sube el «?»
  act(EL.crisostomoAM, 70, 100, t, { dir: 1, brazos: t > donde && t < nadie, dedo: t < donde && t > P11 + 0.4, habla: voz(t) > 0.2 && Math.sin(t * 8) > -0.2, sorpresa: t > donde && t < donde + 1 });
  ambon(64, 104, 1.4);
  const q = tramo(t, donde, donde + 0.5); if (q > 0) R.icono('?', 72, Math.round(lerp(76, 60, q)), hex('#f8e08a'), K, 3);
  // los fieles: miran arriba; en «nobody knew» se miran y niegan
  const D = [[EL.romanoPileo, 150], [EL.egipcia, 178], [EL.escriba1, 206], [EL.romanoPileo2, 234], [EL.monje, 262]];
  D.forEach(([d, x], k) => { const ng = t > nadie + k * 0.1 && t < nadie + 1.2 && Math.floor((t - nadie) * 6 + k) % 2 === 1; const ll = tramo(t, P11 + k * 0.15, P11 + 1.3 + k * 0.15), xx = Math.round(x + (1 - ll) * 110); act(d, xx, 168 + (k & 1) * 3, t, { dir: ng ? 1 : -1, anda: ll > 0 && ll < 1, triste: t > nadie, sorpresa: t > donde && t < donde + 0.8 }); if (t > nadie + 0.2 + k * 0.12) R.icono('?', x + 5, 136 + (k & 1) * 3, hex('#e8e0d0'), K, 1); });
};

// ═══ 12 · LOS BUSCADORES DE NOCHE ═══
const fondo12 = capa2(() => { cielo(110, ['#080a1c', '#10163a', '#1c2456', '#2c366e', '#4a4a7a']); for (let k = 0; k < 60; k++) { const x = Math.floor(hs(k, 11) * 320), y = Math.floor(hs(k, 12) * 90); if (!enZona(x, y)) R.pset(x, y, k % 5 ? hex('#c8ccf0') : hex('#ffffff')); } R.disco(232, 58, 8, hex('#3a3e6a')); R.disco(232, 58, 7, hex('#f4f0d8')); R.disco(235, 56, 2, hex('#d8d4bc')); R.disco(229, 61, 1, hex('#d8d4bc')); }, () => {
  // la ciudad lejana del siglo XIX: cúpulas, alminares, casas bajas con luces
  for (let k = 0; k < 28; k++) { const x0 = k * 12 - 4, hg = 6 + Math.round(hs(k, 3) * 10); R.rect(x0, 100 - hg, x0 + 11, 104, hex('#141428')); if (hs(k, 4) > 0.6) R.pset(x0 + 4, 100 - hg + 3, hex('#ffd890')); }
  for (const [x, h] of [[40, 30], [118, 24], [276, 34]]) { R.rect(x - 2, 104 - h, x + 2, 104, hex('#141428')); R.rect(x - 3, 104 - h + 6, x + 3, 104 - h + 7, hex('#141428')); R.poligono([[x - 2, 104 - h], [x, 104 - h - 5], [x + 2, 104 - h]], hex('#141428')); }
  for (const [x, r] of [[80, 9], [170, 12], [210, 7]]) { R.disco(x, 98, r, hex('#141428')); R.rect(x, 98 - r - 4, x, 98 - r, hex('#141428')); }
  // el suelo de arena con montones de tierra y hoyos
  for (let y = 104; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tn(HX(['#1a1620', '#2e2630', '#463a3e', '#5e4e4a', '#7a6658']), 1.4 + (y - 104) / 40 + (hs(x >> 1, y >> 1, 2) - 0.5) * 0.7, x, y));
  for (const [x, y, w] of [[98, 150, 22], [176, 158, 18], [250, 140, 16]]) { R.disco(x, y, w * 0.5, hex('#0c0a10')); R.poligono([[x + w * 0.4, y], [x + w * 0.9, y - 8], [x + w * 1.4, y]], hex('#5a4a44')); }
  // ruinas: tambores de columna caídos, un capitel, la columna solitaria
  for (const [x, y] of [[20, 132], [44, 136], [290, 160]]) { R.rect(x - 9, y - 6, x + 9, y, K); R.rect(x - 8, y - 5, x + 8, y - 1, hex('#6e6672')); R.rect(x - 8, y - 5, x + 8, y - 5, hex('#8e8694')); R.disco(x + 9, y - 3, 3, hex('#4a4450')); }
  for (let y = 52; y < 128; y++) { R.rect(296, y, 310, y, hex('#3a3646')); R.pset(296, y, K); R.pset(310, y, K); R.rect(298, y, 300, y, hex('#6e6880')); }
  R.rect(292, 46, 314, 52, hex('#4a4656')); R.rect(290, 126, 316, 132, hex('#4a4656'));
});
const p12 = (t) => {
  R.copiar(fondo12.cielo()); nubes(t, 30, 70, HX(['#1c2240', '#2e3660', '#465080']), { n: 2, lejos: '#1c2456' });
  pegar(fondo12.resto());
  const ar = B(0.703), av = B(0.744), cu = B(0.791);
  // el arqueólogo cava en «archaeologists»: la pala sube y baja y salta la tierra
  const cav = t > ar - 0.2 && t < ar + 1.6, pz = cav ? Math.abs(Math.sin((t - ar) * 6)) : 0;
  const a = act(EL.arqueologo, 70, 158, t, { dir: 1, sostiene: [88, 146 + Math.round(pz * 6)], sonrisa: t < ar });
  const [mx, my] = a.mano; R.linea(mx - 4, my - 6, mx + 3, my + 6, hex('#5a3a20')); R.poligono([[mx + 1, my + 5], [mx + 6, my + 4], [mx + 7, my + 9], [mx + 3, my + 10]], hex('#9aa0ae')); R.linea(mx + 1, my + 5, mx + 3, my + 10, K);
  if (cav) for (let k = 0; k < 5; k++) { const u = ((t - ar) * 1.6 + k / 5) % 1; R.pset(Math.round(96 + u * 20 + k), Math.round(150 - Math.sin(u * Math.PI) * 14), hex('#7a6658')); }
  luz(64, 150, 12, hex('#ffc860'), 0.4); R.rect(61, 152, 65, 157, K); R.rect(62, 153, 64, 156, hex('#ffd060'));
  // la aventurera alza el farol en «adventurers» y se asoma al hoyo
  const alza = t > av;
  const b = act(EL.aventureraJM, 150, 166, t, { dir: 1, sostiene: alza ? [168, 136] : true, sorpresa: alza && t < av + 1, triste: t > cu + 0.8 });
  { const [fx, fy] = b.mano; R.linea(fx, fy - 4, fx, fy, K); R.rect(fx - 2, fy, fx + 2, fy + 5, K); R.rect(fx - 1, fy + 1, fx + 1, fy + 4, hex('#ffd060')); luz(fx, fy + 2, alza ? 30 : 18, hex('#ffc860'), 0.5); }
  // el curioso hurga con un palo en «curious»: nada
  const hu = t > cu && t < cu + 1.2;
  const c = act(EL.turista, 226, 152, t, { dir: -1, sostiene: [214 - (hu ? Math.round(Math.sin(t * 12) * 2) : 0), 146], sorpresa: hu, triste: t > cu + 1.2 });
  R.linea(c.mano[0], c.mano[1], c.mano[0] - 12, c.mano[1] + 10, hex('#8a6a3a'));
  if (t > cu + 1.2) R.icono('?', 228, 116, hex('#e8e0d0'), K, 2);
  // polillas alrededor de los faroles
  for (let k = 0; k < 4; k++) { const a2 = t * 3 + k * 1.7; R.pset(Math.round(b.mano[0] + Math.cos(a2) * 8), Math.round(b.mano[1] + Math.sin(a2 * 1.3) * 6), hex('#e8e0d0')); }
};

// ═══ 13 · EL PLANO VIEJO DE ALEJANDRÍA: iglesias, mezquitas, cementerios… y nada ═══
const PAP = HX(['#6a5032', '#9a7a4e', '#c8a870', '#e0c894', '#f0e0b8']);
const MX = [24, 24, 296, 170];
const fondo13 = capa(() => {
  // la mesa de madera con vetas
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tn(HX(['#2a1810', '#4a2c18', '#6a4024', '#8a5a34']), 1.6 + Math.sin(y * 0.35 + Math.sin(x * 0.02) * 3) * 0.6 + (hs(x >> 3, y, 1) - 0.5) * 0.4, x, y));
  // el papel, con su sombra y bordes gastados
  R.rect(MX[0] + 3, MX[1] + 3, MX[2] + 3, MX[3] + 3, hex('#1a0e08'));
  for (let y = MX[1]; y <= MX[3]; y++) for (let x = MX[0]; x <= MX[2]; x++) { const bd = Math.min(x - MX[0], MX[2] - x, y - MX[1], MX[3] - y); R.pset(x, y, tn(PAP, 3.3 - (bd < 4 ? (4 - bd) * 0.4 : 0) + (hs(x >> 2, y >> 2, 4) - 0.5) * 0.6, x, y)); }
  R.recorte([MX[0] + 2, MX[1] + 2, MX[2] - 2, MX[3] - 2]);
  // el mar arriba (con rayado) y la costa; la isla de Faros y el dique
  const costa = (x) => 70 + Math.round(Math.sin(x * 0.05) * 4 + Math.sin(x * 0.13) * 2);
  for (let x = MX[0]; x <= MX[2]; x++) for (let y = MX[1]; y < costa(x); y++) R.pset(x, y, (x + y * 2) % 6 === 0 ? hex('#5a7a8a') : tn(HX(['#8aa0a0', '#a8b8ac', '#c8d0b8']), 2 - (costa(x) - y < 4 ? 1 : 0), x, y));
  for (let x = MX[0]; x <= MX[2]; x++) { R.pset(x, costa(x), hex('#3a2a1a')); R.pset(x, costa(x) + 1, PAP[2]); }
  R.poligono([[120, 46], [150, 42], [196, 44], [210, 50], [190, 54], [130, 54]], PAP[3]); R.linea(120, 46, 150, 42, hex('#3a2a1a')); R.linea(150, 42, 196, 44, hex('#3a2a1a')); R.linea(196, 44, 210, 50, hex('#3a2a1a')); R.linea(210, 50, 190, 54, hex('#3a2a1a')); R.linea(190, 54, 130, 54, hex('#3a2a1a')); R.linea(130, 54, 120, 46, hex('#3a2a1a'));
  R.rect(158, 54, 162, 70, PAP[3]); R.linea(158, 54, 158, 70, hex('#3a2a1a')); R.linea(162, 54, 162, 70, hex('#3a2a1a'));
  R.rect(204, 47, 208, 51, hex('#3a2a1a')); R.pset(206, 45, hex('#a83a2a'));
  // las calles en cuadrícula y la Vía Canópica
  for (let y = 80; y < 136; y += 9) R.linea(40, y, 280, y, hex('#8a6a44'));
  for (let x = 44; x < 280; x += 14) R.linea(x, 76, x + 6, 136, hex('#8a6a44'));
  R.linea(30, 98, 290, 98, hex('#5a3a20')); R.linea(30, 99, 290, 99, hex('#5a3a20'));
  for (let k = 0; k < 40; k++) { const x = 46 + Math.floor(hs(k, 1) * 228), y = 80 + Math.floor(hs(k, 2) * 52); R.rect(x, y, x + 4, y + 3, hex('#b89466')); }
  // la muralla punteada y el lago Mareotis abajo
  for (let x = 34; x < 286; x += 3) { R.pset(x, 74, hex('#5a3a20')); R.pset(x, 138, hex('#5a3a20')); }
  for (let y = 74; y < 138; y += 3) { R.pset(34, y, hex('#5a3a20')); R.pset(286, y, hex('#5a3a20')); }
  for (let x = MX[0]; x <= MX[2]; x++) for (let y = 146 + Math.round(Math.sin(x * 0.07) * 3); y <= MX[3]; y++) R.pset(x, y, (x + y * 2) % 6 === 0 ? hex('#5a7a8a') : hex('#a8b8ac'));
  // la rosa de los vientos
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2, r = k % 2 ? 5 : 10; R.linea(262, 154, Math.round(262 + Math.cos(a) * r), Math.round(154 + Math.sin(a) * r), hex('#5a3a20')); } R.disco(262, 154, 2, hex('#a83a2a'));
  R.recorte(null);
  // sobre la mesa: un compás, un tintero y una pluma
  R.linea(4, 120, 16, 168, hex('#c8c8d0')); R.linea(8, 120, 22, 166, hex('#9a9aa4')); R.disco(6, 118, 2, hex('#e0b440'));
  R.disco(306, 120, 6, K); R.disco(306, 120, 5, hex('#1a1a2a')); R.rect(303, 113, 309, 115, K);
  R.linea(298, 90, 316, 60, hex('#e8e0d0')); R.linea(299, 90, 317, 61, hex('#c8c0b0'));
});
const chincheta = (x, y, c, tipo, u) => { if (u <= 0) return; const yy = Math.round(y - (1 - u) * 10); sombra(x + 2, y + 1, 3, 0.4); R.linea(x, yy, x, yy + 5, hex('#9aa0ae')); R.disco(x, yy - 1, 4, K); R.disco(x, yy - 1, 3, c); R.pset(x - 1, yy - 2, hex('#ffffff'));
  const ix = x + 6, iy = yy - 12; caja(ix - 4, iy - 5, ix + 4, iy + 4, hex('#f4ecd8'));
  if (tipo === 'iglesia') { R.rect(ix, iy - 4, ix, iy + 3, hex('#a83a2a')); R.rect(ix - 2, iy - 2, ix + 2, iy - 2, hex('#a83a2a')); }
  else if (tipo === 'mezquita') { R.disco(ix, iy, 3, hex('#2a8a5a')); R.disco(ix + 1, iy - 1, 3, hex('#f4ecd8')); R.pset(ix + 2, iy - 2, hex('#2a8a5a')); }
  else { R.rect(ix - 2, iy - 2, ix + 2, iy + 3, hex('#6a6a74')); R.disco(ix, iy - 2, 2, hex('#6a6a74')); R.rect(ix - 3, iy + 3, ix + 3, iy + 3, hex('#3a3a44')); } };
const p13 = (t) => {
  R.copiar(fondo13());
  const ig = B(0.854), me = B(0.891), ce = B(0.915), na = B(0.957);
  // la luz de la lámpara que oscila sobre el papel
  luz(160 + Math.round(Math.sin(t * 0.8) * 10), 100, 120, hex('#ffe0a0'), 0.18, 80);
  // los círculos de búsqueda punteados y las chinchetas que se clavan en su palabra
  const P = [[72, 88, 'iglesia', ig, hex('#c83a3a')], [118, 120, 'iglesia', ig + 0.15, hex('#c83a3a')], [236, 84, 'iglesia', ig + 0.3, hex('#c83a3a')], [96, 108, 'mezquita', me, hex('#2a9a5a')], [206, 116, 'mezquita', me + 0.15, hex('#2a9a5a')], [258, 104, 'mezquita', me + 0.3, hex('#2a9a5a')], [52, 128, 'cementerio', ce, hex('#7a7a8a')], [180, 132, 'cementerio', ce + 0.15, hex('#7a7a8a')], [144, 86, 'cementerio', ce + 0.3, hex('#7a7a8a')]];
  for (const [x, y, , a] of P) { const u = tramo(t, a, a + 0.5); if (u > 0) R.anillo(x, y, 6 + u * 6, hex('#5a3a20'), 4); }
  // la estrella del Sema: late y se apaga en «nobody has found it»
  const ap = tramo(t, na, na + 0.6), sx = 160, sy = 100;
  if (ap < 1) luz(sx, sy, 16, hex('#fff0a0'), (0.55 + 0.25 * Math.sin(t * 5)) * (1 - ap));
  const cs = ap < 0.5 ? [hex('#a8822a'), hex('#e0b440'), hex('#fff6c0')] : [hex('#4a4044'), hex('#7a6e68'), hex('#9a8e84')];
  const est = (r, c) => { const pts = []; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k / 10 * Math.PI * 2, rr = k % 2 ? r * 0.45 : r; pts.push([sx + Math.cos(a) * rr, sy + Math.sin(a) * rr]); } R.poligono(pts, c); };
  est(8, K); est(7, cs[0]); est(5, cs[1]); R.pset(sx, sy - 2, cs[2]);
  if (ap > 0.6) R.icono('?', sx + 6, sy - 30, hex('#a83a2a'), K, 3);
  for (const [x, y, tipo, a, c] of P) chincheta(x, y, c, tipo, tramo(t, a, a + 0.18));
};

const año = (t) => t < P7 ? -30 : t < P8 ? 40 : t < P9 ? Math.round(lerp(40, 300, tramo(t, P8, P9))) : t < P10 ? 365 : t < P12 ? 390 : t < P13 ? Math.round(lerp(1798, 1990, tramo(t, P12, P13))) : Math.round(lerp(1990, 2026, tramo(t, P13, B(0.96))));
const efectos = [[A(0.30), 'ola'], [A(0.345), 'golpecito'], [A(0.432) + 0.25, 'brillo'], [P4 + 0.4, 'pasos'], [A(0.644), 'brillo'], [A(0.75), 'pajaros'], [A(0.809), 'pop'], [A(0.923), 'golpecito'], [B(0.09), 'pasos'], [B(0.135), 'whoosh'], [B(0.198), 'ola'], [B(0.517), 'pop'], [B(0.703), 'toc'], [B(0.854), 'toc'], [B(0.891), 'toc'], [B(0.915), 'toc'], [B(0.957), 'tapestop']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10], [P11, p11], [P12, p12], [P13, p13]], { cartela: '30', efectos, año });
''')

# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
E['am-prueba'] = ('Lo que falta', '''// AM-PRUEBA (frase 36), PAUSA «And notice this», cartela «2026». Ocho planos:
// 1. (hasta «To prove») shallalat parque cerca CONGELADO en gris (⏸): Atom entra volando y aterriza; en «ancient
//    building» los cimientos vuelven a color; en «isn't enough» niega con la cabeza.
// 2. (hasta «and none») estudio general (ESTADO: tres casillas en la pizarra): Atom señala y en su palabra aparecen la
//    piedra con inscripción («inscription»), el objeto («name») y la caja de restos («remains»); un «?» en «studied».
// 3. (hasta «which») LA PIZARRA DE CERCA (fondo local): Atom, de pie en la repisa, borra las tres casillas en «none of
//    that» y escribe un 0 en cada una en «Shallalat».
// 4. (hasta «An Egyptian») estudio mesa (ESTADO: el informe sin revisar): el portátil sube el estudio en «published
//    online»; Atom acerca el sello al círculo vacío en «reviewed» y lo retira sin sellar en «yet».
// 5. (hasta «that it could») LA COMISIÓN (fondo local): tres expertos tras la mesa con micrófonos; el del centro habla
//    en «says» y sube una nube con «?» en «hypothesis»; dos fotógrafos disparan el flash.
// 6. (hasta «And the curious») EL MURO DE LOS CIMIENTOS (fondo local): Atom recorre los sillares con el farol y en
//    «royal tomb» descubre el sol de los Ptolomeos tallado, que brilla; corona y «4» en «Ptolemy IV»; en «without
//    mentioning Alexander» alumbra el sillar liso del cartucho vacío.
// 7. (hasta «precisely») EL AUTOR ANTIGUO (fondo local): de noche, entre estantes de rollos, escribe en un papiro que
//    se desenrolla en «ancient writer»; el gato duerme.
// 8. (hasta el final) EL MAUSOLEO EN CORTE (fondo local): los sarcófagos (cerrados) de los antepasados entran en sus
//    nichos uno a uno desde «gathered»; en «together with Alexander» brilla el de oro del centro.''', HJS + r'''
const F = (f) => en('fijate', f);
const Q2 = F(0.118), Q3 = F(0.274), Q4 = F(0.365), Q5 = F(0.509), Q6 = F(0.603), Q7 = F(0.745), Q8 = F(0.843);
const MAR2 = HX(['#6e6658', '#9a917f', '#c4baa4', '#e2d9c4', '#f6f0e2']);
const ORO = HX(['#7a5418', '#a8822a', '#e0b440', '#f8e08a']);
const TIZA = hex('#eef2ea'), TIZA2 = hex('#b8c8b8');
// los tres objetos que harían falta, en tiza (cx, cy, esc, u = cuánto se ve, de arriba abajo)
const tizaObj = (k, cx, cy, e, u, col = TIZA) => {
  if (u <= 0) return; const y1 = Math.round(cy - 10 * e + 22 * e * u), L = (a, b, c, d) => { if (Math.min(b, d) <= y1) R.linea(Math.round(cx + a * e), Math.round(cy + b * e), Math.round(cx + c * e), Math.round(Math.min(cy + d * e, y1)), col); };
  if (k === 0) { L(-6, -9, 6, -9); L(-6, -9, -7, 9); L(6, -9, 7, 9); L(-8, 9, 8, 9); L(-6, -9, -3, -11); L(3, -11, 6, -9); L(-3, -11, 3, -11); for (let j = -5; j <= 5; j += 3) for (let i = -4; i <= 2; i += 3) L(i, j, i + 2, j + (i & 1)); }
  else if (k === 1) { L(-7, 2, 7, 2); L(-7, 2, -8, -4); L(7, 2, 8, -4); L(-8, -4, -4, -1); L(-4, -1, 0, -7); L(0, -7, 4, -1); L(4, -1, 8, -4); L(-6, 5, 6, 5); L(-6, 5, -7, 2); L(6, 5, 7, 2); }
  else { L(-9, -4, 9, -4); L(-9, -4, -9, 8); L(9, -4, 9, 8); L(-9, 8, 9, 8); L(-10, -7, 10, -7); L(-10, -7, -9, -4); L(10, -7, 9, -4); L(-2, 1, 2, 1); L(0, -1, 0, 3); }
};
const casilla = (cx, cy, w, col = TIZA) => { for (let i = -w; i <= w; i++) { if (((i + 99) >> 1) % 2) continue; R.pset(cx + i, cy - w, col); R.pset(cx + i, cy + w, col); R.pset(cx - w, cy + i, col); R.pset(cx + w, cy + i, col); } };

// ═══ 1 · LA PAUSA: el fondo del pozo congelado; los cimientos vuelven a color en «ancient building» ═══
const TF = 1.9;
const vivo = (tt) => { T.shallalat(R, tt, { encuadre: 'parque', camara: 'cerca' }); act(EL.calliopeAM, 86, 160, tt, { dir: 1, sostiene: true }); T.shallalatDelante(R, tt, { encuadre: 'parque', camara: 'cerca' }); };
const congelado = capa(() => vivo(TF));
const q1 = (t) => {
  if (t < TF) { vivo(t); return; }
  R.copiar(congelado());
  const color = R.buf.slice();
  AT.pausa(R, tramo(t, TF, TF + 0.3));
  // los cimientos vuelven a color desde el hueco, en un círculo que crece
  const c = tramo(t, F(0.046), F(0.06));
  if (c > 0) { const r = c * 120, D = R.buf; for (let y = 20; y < 170; y++) for (let x = 0; x < 320; x++) if (Math.hypot(x - 178, (y - 104) * 1.25) < r) D[y * 320 + x] = color[y * 320 + x]; }
  if (c > 0 && c < 1) AT.anillo(R, 180, 110, 20 + c * 60, 10 + c * 30, t, 1);
  // Atom entra volando y aterriza; señala; en «isn't enough» niega
  const v = tramo(t, 2.1, 3.0);
  if (v < 1) { AT.luciernaga(R, lerp(318, 128, v), lerp(40, 140, v) + Math.sin(t * 6) * 2, t, { dir: -1, cara: 'sorpresa' }); return; }
  const cae = t < 3.2 ? (1 - tramo(t, 3.0, 3.2)) * 6 : 0;
  const no = t > F(0.065) && t < F(0.09), dir = no && Math.floor(t * 6) % 2 ? -1 : 1;
  sombra(128, 160, 10);
  AT.atom(R, 128, 160 - cae, t, { s: 2, dir, pose: t > F(0.04) && t < F(0.065) ? 'senala' : no ? 'quieto' : t > F(0.09) ? 'piensa' : 'quieto', cara: no ? 'triste' : t > F(0.04) ? 'sorpresa' : 'normal', habla: voz(t) });
};

// ═══ 2 · LA PIZARRA DEL ESTUDIO: las tres casillas ═══
const ins = F(0.185), nom = F(0.208), res = F(0.223), est = F(0.252);
const q2 = (t) => {
  const pz = (R2, tt, [x0, y0, x1, y1]) => {
    const cy = 64, X = [136, 158, 180];
    // arriba, el edificio de tiza (los cimientos) con su marca
    for (let k = 0; k < 4; k++) R.linea(146 + k * 4, 38, 146 + k * 4, 48, TIZA2); R.linea(142, 38, 172, 38, TIZA2); R.linea(140, 48, 174, 48, TIZA2); R.linea(140, 36, 157, 33, TIZA2); R.linea(157, 33, 174, 36, TIZA2);
    X.forEach((x, k) => { casilla(x, cy, 9); tizaObj(k, x, cy, 0.75, tramo(t, [ins, nom, res][k], [ins, nom, res][k] + 0.4)); if (t > est + k * 0.15) R.icono('?', x - 2, cy + 13, TIZA, hex('#2a4a3a'), 1); });
    for (let k = 0; k < 6; k++) R.pset(118 + k * 13, 88 - (k & 1), TIZA2);
  };
  const g = T.estudio(R, t, { pizarra: pz });
  const quien = t < nom ? 0 : t < res ? 1 : 2, apunta = t > ins - 0.2 && t < est;
  sombra(228, 160, 10);
  AT.atom(R, 228, 160, t, { s: 2, dir: -1, pose: apunta ? 'senala' : t > est ? 'piensa' : 'quieto', cara: t > est ? 'normal' : 'sonrisa', habla: voz(t) });
  if (apunta) { const x = [136, 158, 180][quien]; for (let k = 0; k < 3; k++) R.pset(x + 8 + k * 2, 76 + k, hex('#fff8d8')); }
  T.estudioDelante(R, t, {});
};

// ═══ 3 · LA PIZARRA DE CERCA: borra las tres casillas y escribe un 0 en cada una ═══
const fondo3 = capa(() => {
  // la pared de ladrillo de arriba y abajo
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const f = Math.floor(y / 7), off = (f & 1) * 9, j = (y % 7 === 0) || ((x + off) % 18 === 0); R.pset(x, y, j ? hex('#5a3a2e') : tn(HX(['#6a3a2a', '#8a4a34', '#a85e40', '#c07450']), 1.8 + (hs((x + off) / 18 | 0, f, 3) - 0.5) * 1.2 + (hs(x, y) - 0.5) * 0.5, x, y)); }
  // el marco de roble
  R.rect(14, 24, 306, 158, K); for (let y = 25; y < 158; y++) for (let x = 15; x < 306; x++) R.pset(x, y, tn(HX(['#4a2c18', '#6a4024', '#8a5a34', '#a8743e']), 2 + Math.sin(x * 0.3 + y * 0.05) * 0.5 + (hs(x >> 2, y, 5) - 0.5) * 0.6, x, y));
  // la pizarra verde con restos de borrador
  R.rect(24, 32, 296, 146, K); for (let y = 33; y < 146; y++) for (let x = 25; x < 296; x++) R.pset(x, y, tn(HX(['#1e3a2e', '#2a4a3a', '#36584a', '#4a6a5a']), 1.4 + (Math.sin(x * 0.05 + y * 0.09) > 0.6 ? 0.8 : 0) + (hs(x >> 3, y >> 3, 2) - 0.5) * 0.6, x, y));
  // la repisa con tizas y el borrador
  R.rect(10, 146, 310, 154, K); R.rect(11, 147, 309, 152, hex('#8a5a34')); R.rect(11, 147, 309, 147, hex('#b8844a'));
  for (const [x, c] of [[40, '#f4f4ea'], [52, '#f0c840'], [60, '#e86a6a'], [276, '#8ac0e8']]) { R.rect(x, 143, x + 7, 145, K); R.rect(x + 1, 144, x + 6, 144, hex(c)); }
  // abajo, el borde de la mesa del estudio
  for (let y = 160; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tn(HX(['#3a2414', '#5a3a20', '#7a5230', '#9a6a3e']), 2 + Math.sin(y * 0.6 + x * 0.01) * 0.6, x, y));
  R.rect(0, 159, 319, 160, K);
});
const BX = [70, 160, 250];
const q3 = (t) => {
  R.copiar(fondo3());
  const borra = [F(0.278), F(0.29), F(0.302)], cero = F(0.315);
  BX.forEach((x, k) => {
    casilla(x, 88, 34);
    const b = tramo(t, borra[k], borra[k] + 0.35);
    if (b < 1) { tizaObj(k, x, 88, 2.4, 1); if (b > 0) { const w = Math.round(lerp(-34, 34, b)); R.poligono([[x - 34, 54], [x + w, 54], [x + w, 122], [x - 34, 122]], (px, py) => tn(HX(['#2a4a3a', '#36584a', '#5a7a6a']), 1 + bz(px, py) * 1.2, px, py)); } }
    if (t > cero + k * 0.25) R.numero('0', x, 104, { tam: 16, centro: true, rampa: [TIZA, TIZA, TIZA2, TIZA2] });
  });
  // el polvo de tiza que cae
  for (let k = 0; k < 10; k++) { const u = ((t * 0.7 + k / 10) % 1), x = 60 + k * 21; R.pset(x, Math.round(122 + u * 22), TIZA2); }
  // Atom, de pie en la repisa, va de casilla en casilla con el borrador
  const k = t < borra[1] - 0.1 ? 0 : t < borra[2] - 0.1 ? 1 : 2, xA = lerp(BX[0] + 46, BX[2] + 44, tramo(t, borra[0], borra[2] + 0.3)), fin = t > cero + 0.9;
  const a = AT.atom(R, Math.round(xA), 146, t, { s: 2, dir: -1, pose: fin ? 'brazos' : 'sostiene', cara: fin ? 'triste' : 'normal', habla: voz(t) });
  if (!fin) { const [mx, my] = a.mano; caja(Math.round(mx) - 7, Math.round(my) - 4, Math.round(mx) + 7, Math.round(my) + 3, hex('#8a5a34')); R.rect(Math.round(mx) - 6, Math.round(my) + 1, Math.round(mx) + 6, Math.round(my) + 2, hex('#e8e0d0')); }
};

// ═══ 4 · LA MESA DEL ESTUDIO: el informe sin revisar ═══
const q4 = (t) => {
  const g = T.estudio(R, t, { camara: 'mesa' });
  const pub = F(0.376), rev = F(0.435), ya = F(0.47);
  // el portátil abierto con el estudio en pantalla y la flecha de subir
  const lx = 118, ly = 140;
  R.poligono([[lx - 4, ly], [lx + 44, ly], [lx + 48, ly + 6], [lx - 8, ly + 6]], K); R.poligono([[lx - 3, ly + 1], [lx + 43, ly + 1], [lx + 46, ly + 5], [lx - 6, ly + 5]], hex('#9aa0ae'));
  caja(lx, ly - 34, lx + 40, ly, hex('#3a3e4a')); R.rect(lx + 3, ly - 31, lx + 37, ly - 3, hex('#e8f0f8'));
  R.rect(lx + 6, ly - 28, lx + 22, ly - 6, hex('#ffffff')); for (let y = ly - 26; y < ly - 8; y += 3) R.rect(lx + 8, y, lx + 20, y, hex('#9aa0b0'));
  const sube = tramo(t, pub - 0.2, pub + 1.2);
  R.icono('globo', lx + 26, ly - 26, hex('#3a8ae8'), K, 1);
  if (sube > 0) { R.rect(lx + 25, ly - 14, lx + 35, ly - 12, hex('#c8ccd8')); R.rect(lx + 25, ly - 14, lx + 25 + Math.round(10 * sube), ly - 12, hex('#3ac85a')); const ay = ly - 6 - Math.round((sube * 3) % 1 * 4); R.pset(lx + 30, ay - 2, hex('#3ac85a')); R.rect(lx + 29, ay - 1, lx + 31, ay - 1, hex('#3ac85a')); R.rect(lx + 30, ay, lx + 30, ay + 2, hex('#3ac85a')); }
  // la pila de hojas del estudio con el sello vacío
  for (let k = 0; k < 5; k++) caja(168 + k, 132 - k * 2, 204 + k, 144 - k * 2, hex('#f4f0e6'));
  for (let y = 126; y < 134; y += 2) R.rect(176, y - 2, 196, y - 2, hex('#b8b8c0'));
  R.anillo(196, 128, 5, hex('#c83a3a'), 3);
  // Atom con el sello: lo acerca en «reviewed», duda y lo retira en «yet»
  const acerca = tramo(t, rev - 0.4, rev), retira = tramo(t, ya - 0.2, ya + 0.4);
  const ax = Math.round(lerp(lerp(214, 206, acerca), 214, retira));
  const a = AT.atom(R, ax, 150, t, { s: 2, dir: -1, pose: retira >= 1 ? 'brazos' : 'sostiene', cara: retira > 0 ? 'triste' : acerca > 0 ? 'sorpresa' : 'normal', habla: voz(t) });
  const sx = retira >= 1 ? 228 : Math.round(lerp(lerp(a.mano[0], 196, acerca), a.mano[0], retira)), sy = retira >= 1 ? 144 : Math.round(lerp(lerp(a.mano[1] - 4, 116, acerca), a.mano[1] - 4, retira));
  caja(sx - 3, sy - 10, sx + 3, sy - 2, hex('#8a5a34')); R.disco(sx, sy - 12, 3, K); R.disco(sx, sy - 12, 2, hex('#a8743e')); caja(sx - 6, sy - 2, sx + 6, sy + 2, hex('#c83a3a'));
  if (t > rev && t < ya) R.icono('?', 204, 96, hex('#f8e08a'), K, 2);
};

// ═══ 5 · LA COMISIÓN: «solo como hipótesis» ═══
const fondo5 = capa(() => {
  // la pared: friso de madera abajo, estuco claro arriba con moldura; la foto enmarcada de las pirámides
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y < 98 ? tn(HX(['#a89a80', '#c8b898', '#ddd0b2', '#ece2c8']), 2.3 - y / 140 + (hs(x >> 2, y >> 2) - 0.5) * 0.3, x, y) : tn(HX(['#3a2414', '#5a3a20', '#7a5230', '#9a6a3e']), 1.8 + Math.sin(x * 0.4) * 0.3 + ((x % 40) < 2 ? -1 : 0), x, y));
  R.rect(0, 96, 319, 98, hex('#2a1810')); R.rect(0, 30, 319, 32, hex('#9a8a6a')); R.rect(0, 33, 319, 33, hex('#f4ecd8'));
  caja(120, 42, 200, 88, hex('#c8a040')); R.rect(124, 46, 196, 84, K); for (let y = 47; y < 84; y++) for (let x = 125; x < 196; x++) R.pset(x, y, y < 70 ? tn(HX(['#7ab0e0', '#a8cce8', '#e8d8b8']), (y - 47) / 9, x, y) : tn(HX(['#b8904a', '#d8b06a', '#e8c88a']), 1.5 + bz(x, y), x, y));
  for (const [cx, w] of [[148, 16], [172, 11]]) R.poligono([[cx - w, 74], [cx, 74 - w], [cx + w, 74]], (x, y) => x < cx ? hex('#e8c88a') : hex('#a87a3a'));
  // apliques de pared con su abanico de luz, dos retratos pequeños y un reloj
  for (const x of [96, 224]) { for (let y = 44; y < 92; y++) for (let k = -Math.round((y - 44) * 0.4); k <= Math.round((y - 44) * 0.4); k++) { const px = x + k; R.pset(px, y, mez(R.pget(px, y), hex('#fff4d0'), 0.22 * (1 - (y - 44) / 48))); } caja(x - 4, 40, x + 4, 46, hex('#c8a040')); R.rect(x - 2, 46, x + 2, 47, hex('#fff0b0')); }
  for (const [x, c] of [[248, '#6a8aa8'], [284, '#8a6a5a']]) { caja(x - 9, 46, x + 9, 70, hex('#5a3a20')); R.rect(x - 7, 48, x + 7, 68, hex(c)); R.disco(x, 55, 3, hex('#e8c8a0')); R.rect(x - 4, 59, x + 4, 68, hex('#2a2a3a')); }
  R.disco(84, 60, 7, K); R.disco(84, 60, 6, hex('#f4f0e6')); R.linea(84, 60, 84, 56, K); R.linea(84, 60, 87, 61, K);
  // la bandera de Egipto en su mástil y una planta
  R.rect(34, 30, 35, 128, hex('#8a8a94')); R.disco(34, 29, 2, hex('#e0b440'));
  for (let y = 34; y < 64; y++) for (let x = 36; x < 72; x++) { const ondula = Math.round(Math.sin(x * 0.2) * 1.5); const yy = y + ondula; R.pset(x, yy, y < 44 ? hex('#c8303a') : y < 54 ? hex('#f4f4f0') : hex('#1c1c24')); } R.disco(54, 49, 2, hex('#c8a040'));
  R.rect(272, 104, 288, 128, K); R.rect(273, 105, 287, 127, hex('#b8784a')); for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.4; R.linea(280, 104, Math.round(280 + Math.cos(a) * 16), Math.round(104 + Math.sin(a) * 18), hex('#3a7a2a')); }
  // el suelo de moqueta
  for (let y = 158; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tn(HX(['#3a2a3a', '#5a3a4a', '#6e4a5a']), 1.4 + bz(x, y) * 0.8, x, y));
});
const mesa5 = (t) => {
  // la mesa larga con su faldón verde; micrófonos, botellas, carpetas y placas sin letras
  caja(36, 126, 284, 132, hex('#6a4024')); R.rect(37, 127, 283, 127, hex('#9a6a3e'));
  for (let y = 132; y < 160; y++) for (let x = 38; x < 283; x++) R.pset(x, y, tn(HX(['#1e4a32', '#2a5e40', '#3a7a52']), 1.6 + Math.sin(x * 0.5) * 0.6, x, y));
  R.rect(38, 132, 282, 133, K); sombra(160, 160, 120, 0.3);
  for (const x of [100, 160, 220]) { R.linea(x + 8, 126, x + 4, 112, K); R.disco(x + 4, 111, 2, K); R.rect(x + 4, 124, x + 12, 126, K); R.pset(x + 4, 110, hex('#3ac85a')); caja(x - 6, 120, x + 4, 126, hex('#f4f4f0')); R.rect(x - 16, 117, x - 13, 126, hex('#8ac0e8')); R.rect(x - 16, 117, x - 13, 118, hex('#2a5aa8')); }
  for (const x of [60, 254]) { caja(x - 10, 122, x + 10, 126, hex('#c8a040')); R.rect(x - 8, 120, x + 6, 122, hex('#f4f0e6')); }
};
const q5 = (t) => {
  R.copiar(fondo5());
  const dice = F(0.538), hip = F(0.574);
  act(EL.tecnicoEgipcio, 92, 130, t, { dir: 1, sonrisa: t > hip + 0.4, salto: t > hip + 0.3 && t < hip + 0.5 ? 1 : 0 });
  act(EL.ministro2023, 152, 129, t, { dir: 1, habla: t > dice - 0.2 && voz(t) > 0.2 && Math.sin(t * 9) > -0.3, dedo: t > dice && t < hip + 0.6 });
  act(EL.egipcia2024, 212, 130, t, { dir: -1, sonrisa: t > hip + 0.4, salto: t > hip + 0.5 && t < hip + 0.7 ? 1 : 0 });
  mesa5(t);
  // la nube del «quizá» con su «?»
  const n = tramo(t, hip, hip + 0.5); if (n > 0) { const y = Math.round(lerp(104, 74, n)); for (const [dx, dy, r] of [[0, 0, 9], [-9, 3, 6], [9, 3, 6], [-4, -5, 6], [5, -5, 6]]) R.disco(160 + dx, y + dy, r + 1, K); for (const [dx, dy, r] of [[0, 0, 9], [-9, 3, 6], [9, 3, 6], [-4, -5, 6], [5, -5, 6]]) R.disco(160 + dx, y + dy, r, hex('#f8f8f4')); R.disco(154, y + 14, 2, hex('#f8f8f4')); R.disco(156, y + 19, 1, hex('#f8f8f4')); R.icono('?', 154, y - 9, hex('#3a6ac8'), hex('#c8d0e0'), 2); }
  // los fotógrafos de primer término con su flash
  for (const [x, d, f0] of [[8, 1, dice + 0.3], [292, -1, hip + 0.2]]) { const fl = t > f0 && t < f0 + 0.12; const p = act(EL.periodista2025, x, 182, t, { dir: d, sostiene: [x + 7 + d * 8, 160] }); caja(p.mano[0] - 4, p.mano[1] - 3, p.mano[0] + 4, p.mano[1] + 3, hex('#2a2a32')); R.disco(p.mano[0] + d * 2, p.mano[1], 2, hex('#5a6a8a')); if (fl) { luz(p.mano[0], p.mano[1] - 4, 60, hex('#ffffff'), 0.7); } }
};

// ═══ 6 · EL MURO DE LOS CIMIENTOS: el sol de los Ptolomeos ═══
const CIM = HX(['#1e1a1c', '#3a3230', '#5e5248', '#8a7a66', '#b8a688', '#d8c8a8']);
const solTallado = (cx, cy, r, c1, c2) => { for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, L = k % 2 ? r * 0.7 : r; R.poligono([[cx + Math.cos(a - 0.12) * r * 0.32, cy + Math.sin(a - 0.12) * r * 0.32], [cx + Math.cos(a) * L, cy + Math.sin(a) * L], [cx + Math.cos(a + 0.12) * r * 0.32, cy + Math.sin(a + 0.12) * r * 0.32]], c1); } R.disco(cx, cy, r * 0.34, c2); R.disco(cx, cy, r * 0.22, c1); };
const fondo6 = capa(() => {
  sillares(0, 0, 319, 162, CIM, 30, 58, 11);
  // marcas de cincel y conchas fósiles
  for (let k = 0; k < 120; k++) { const x = Math.floor(hs(k, 1) * 320), y = Math.floor(hs(k, 2) * 160); R.linea(x, y, x + 2, y + 1, CIM[1]); }
  for (let k = 0; k < 14; k++) { const x = Math.floor(hs(k, 3) * 300) + 10, y = Math.floor(hs(k, 4) * 140) + 10; R.disco(x, y, 2, CIM[4]); R.pset(x, y, CIM[2]); }
  // el sol tallado en el sillar del centro y, a la derecha, el cartucho liso
  solTallado(112, 74, 24, CIM[2], CIM[3]);
  R.rect(212, 56, 262, 96, CIM[1]); R.rect(214, 58, 260, 94, CIM[3]); R.disco(214, 76, 6, CIM[1]); R.disco(260, 76, 6, CIM[1]);
  // el suelo de tierra con herramientas y charcos
  for (let y = 162; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tn(HX(['#2a2018', '#4a3a2a', '#6a5440']), 1.4 + (hs(x >> 1, y >> 1, 3) - 0.5) * 1, x, y));
  R.rect(0, 162, 319, 162, K);
  R.linea(30, 176, 56, 168, hex('#6a4a2a')); R.poligono([[54, 166], [62, 164], [60, 170]], hex('#9aa0ae'));
  R.disco(290, 172, 8, hex('#2a3a4a')); R.disco(290, 172, 6, hex('#3a5a6a'));
});
const q6 = (t) => {
  R.copiar(fondo6());
  // todo en penumbra salvo el círculo del farol
  const roy = F(0.62), pto = F(0.636), sin = F(0.673);
  const xa = t < roy ? lerp(40, 100, tramo(t, Q6, roy)) : t < sin ? 100 : lerp(100, 208, tramo(t, sin, sin + 0.9));
  const alto = tramo(t, roy - 0.3, roy + 0.2) * (1 - tramo(t, sin, sin + 0.5));
  const D = R.buf, fx = xa + 20, fy = lerp(140, 100, alto), r0 = lerp(40, 62, alto);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot(x - fx, (y - fy) * 1.1); const a = Math.min(0.82, Math.max(0, (d - r0) / 90)); if (a > 0) D[y * 320 + x] = mez(D[y * 320 + x], hex('#0a080e'), a); else D[y * 320 + x] = mez(D[y * 320 + x], hex('#ffd890'), 0.12); }
  // el sol se ilumina en «royal tomb» y brilla en oro en «Ptolemy IV»
  const br = tramo(t, roy, roy + 0.4), oro = tramo(t, pto, pto + 0.4);
  if (oro > 0) { solTallado(112, 74, 24, mez(CIM[2], ORO[1], oro), mez(CIM[3], ORO[3], oro)); luz(112, 74, 34, hex('#ffe08a'), 0.45 * oro); }
  if (t > pto + 0.3) { R.icono('corona', 146, 44, ORO[3], K, 3); R.numero('4', 156, 76, { tam: 16, centro: true }); }
  // en «without mentioning Alexander» el cartucho sigue liso: «?»
  if (t > sin + 0.9) R.icono('?', 232, 66, hex('#f8e08a'), K, 3);
  // gotas que caen del techo
  for (let k = 0; k < 3; k++) { const u = ((t * 0.9 + k / 3) % 1), x = 60 + k * 100; R.pset(x, Math.round(u * 160), hex('#8ac0e8')); }
  // Atom con el farol
  const a = AT.atom(R, Math.round(xa), 172, t, { s: 2, dir: 1, pose: alto > 0.5 ? 'senala' : 'sostiene', cara: t > sin + 0.9 ? 'triste' : t > roy ? 'sorpresa' : 'normal', habla: voz(t) });
  const [mx, my] = a.mano;
  R.linea(Math.round(mx), Math.round(my) - 6, Math.round(mx), Math.round(my), K); caja(Math.round(mx) - 4, Math.round(my), Math.round(mx) + 4, Math.round(my) + 9, hex('#3a3040')); R.rect(Math.round(mx) - 2, Math.round(my) + 2, Math.round(mx) + 2, Math.round(my) + 7, hex('#ffd060'));
};

// ═══ 7 · EL AUTOR ANTIGUO escribe en su papiro ═══
const fondo7 = capa(() => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tn(HX(['#1c1418', '#2e2026', '#4a3434', '#6a4c44']), 1.5 + (hs(x >> 2, y >> 2) - 0.5) * 0.5, x, y));
  // las estanterías de nichos con rollos
  R.rect(8, 30, 104, 140, K); for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { const x0 = 11 + c * 23, y0 = 33 + r * 21; R.rect(x0, y0, x0 + 20, y0 + 18, hex('#2a1810')); for (let k = 0; k < 4; k++) { const cx = x0 + 4 + (k % 2) * 10, cy = y0 + 6 + Math.floor(k / 2) * 7; R.disco(cx, cy, 3, K); R.disco(cx, cy, 2, hs(r, c * 4 + k) > 0.5 ? hex('#e8d8b0') : hex('#c8b088')); R.pset(cx, cy, hex('#8a6a3a')); } }
  for (let x = 8; x <= 104; x += 23) R.rect(x, 30, x + 2, 140, hex('#5a3a20'));
  // la ventana con la noche y la luna
  R.rect(196, 34, 252, 96, K); for (let y = 35; y < 96; y++) for (let x = 197; x < 252; x++) R.pset(x, y, tn(HX(['#0c1028', '#141a3e', '#1e2650']), (y - 35) / 30, x, y));
  R.disco(236, 50, 6, hex('#f4f0d8')); for (let k = 0; k < 8; k++) R.pset(200 + Math.floor(hs(k, 1) * 48), 38 + Math.floor(hs(k, 2) * 50), hex('#e8e0ff'));
  for (let k = 0; k < 6; k++) { const x0 = 198 + k * 9; R.rect(x0, 84 - (k % 3) * 4, x0 + 7, 96, hex('#0a0a18')); }
  R.rect(224, 35, 225, 95, K); R.rect(197, 64, 251, 65, K); R.rect(192, 96, 256, 99, hex('#6a5a4a'));
  // un mapa en papiro clavado en la pared, un busto en su pedestal y un ánfora
  caja(118, 40, 178, 84, hex('#d8c498')); for (let y = 42; y < 83; y++) for (let x = 119; x < 178; x++) R.pset(x, y, tn(HX(['#a88a5a', '#c8ae7a', '#e0cc98']), 1.4 + bz(x, y) * 0.8, x, y));
  R.poligono([[124, 60], [136, 50], [150, 54], [160, 48], [172, 58], [166, 74], [148, 78], [130, 72]], hex('#9aa06a')); R.linea(136, 64, 160, 60, hex('#6a3a1a')); R.disco(148, 62, 2, hex('#c83a3a')); for (const [x, y] of [[121, 42], [175, 42], [121, 81], [175, 81]]) R.pset(x, y, K);
  R.rect(270, 110, 286, 116, K); R.rect(272, 116, 284, 150, hex('#c8baa4')); R.rect(272, 116, 273, 150, hex('#f0e6d4')); R.disco(278, 100, 7, hex('#d8ccb8')); R.rect(272, 106, 284, 110, hex('#c8baa4')); R.pset(276, 99, K); R.pset(280, 99, K);
  R.disco(300, 140, 7, K); R.disco(300, 140, 6, hex('#b8683a')); R.rect(297, 128, 303, 134, hex('#b8683a')); R.rect(296, 127, 304, 128, K); R.rect(298, 142, 302, 142, hex('#e0a070'));
  // el suelo de tablas
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, ((y - 150) % 7 === 0) ? hex('#1a100a') : tn(HX(['#3a2414', '#5a3a20', '#7a5230']), 1.6 + Math.sin(x * 0.2 + y) * 0.3, x, y));
  // un taburete con el gato
  R.rect(262, 136, 290, 139, K); R.rect(263, 137, 289, 138, hex('#8a5a34')); R.rect(265, 139, 266, 150, K); R.rect(286, 139, 287, 150, K);
});
const q7 = (t) => {
  const esc = F(0.80);
  const llega = tramo(t, Q7 + 0.1, Q7 + 1.6), puesta = t > Q7 + 1.8;
  R.copiar(fondo7()); velo(0, 0, 319, 179, hex('#08060c'), puesta ? 0.12 * (1 - tramo(t, Q7 + 1.8, Q7 + 2.4)) + 0 : 0.45);
  if (puesta) luz(222, 120, 110, hex('#ffb860'), (0.22 + 0.03 * Math.sin(t * 9)) * tramo(t, Q7 + 1.8, Q7 + 2.4), 80);
  // el gato que duerme (respira) en el taburete
  const res = Math.sin(t * 2) > 0 ? 1 : 0; R.rect(266, 129 - res, 286, 136, K); R.rect(267, 130 - res, 285, 135, hex('#8a6a4a')); R.disco(284, 130, 4, hex('#8a6a4a')); R.pset(282, 126, hex('#8a6a4a')); R.pset(286, 126, hex('#8a6a4a')); R.linea(266, 134, 262, 132 + res, hex('#8a6a4a'));
  // el autor, de pie tras su mesa, escribe
  const wx = Math.round(lerp(-12, 150, llega));
  const w = act(EL.herodoto, wx, 141, t, { dir: 1, anda: llega > 0 && llega < 1, sostiene: puesta ? [176 + Math.round(Math.sin(t * 7) * 2) * (t > esc - 0.4 ? 1 : 0), 130] : [wx + 16, 124], sonrisa: t > esc + 0.8, habla: false });
  if (!puesta) { const [lx, ly] = w.mano; R.rect(lx - 4, ly, lx + 4, ly + 4, K); R.rect(lx - 3, ly + 1, lx + 3, ly + 3, hex('#b8784a')); llama(lx + 4, ly - 1, t, 1, 40); luz(lx, ly, 60, hex('#ffb860'), 0.25, 44); }
  // la mesa delante de él, con el papiro que se desenrolla, el tintero y la lámpara
  caja(110, 132, 230, 138, hex('#7a4a2a')); R.rect(111, 133, 229, 133, hex('#a8743e')); R.rect(116, 138, 120, 160, K); R.rect(220, 138, 224, 160, K); sombra(170, 160, 60, 0.3);
  const u = tramo(t, esc - 0.5, Q8 - 0.2), largo = Math.round(lerp(14, 30, u));
  R.rect(158, 128, 200, 132, hex('#e8d8b0')); R.rect(200, 128, 204, 132 + largo, hex('#e0d0a8')); R.disco(204, 133 + largo, 3, hex('#c8b088'));
  for (let k = 0; k < Math.floor(u * 6); k++) R.linea(162 + k * 6, 129, 166 + k * 6, 131, hex('#3a2a1a'));
  R.disco(130, 129, 3, K); R.disco(130, 129, 2, hex('#2a2a3a'));
  if (puesta) { R.rect(212, 126, 222, 131, K); R.rect(213, 127, 221, 130, hex('#b8784a')); llama(222, 125, t, 1, 40); }
  R.linea(w.mano[0], w.mano[1], w.mano[0] + 4, w.mano[1] - 8, hex('#f4ecd8'));
  for (let k = 0; k < 3; k++) { const a = t * 4 + k * 2; R.pset(Math.round(222 + Math.cos(a) * 9), Math.round(120 + Math.sin(a * 1.4) * 6), hex('#e8e0d0')); }
};

// ═══ 8 · EL MAUSOLEO EN CORTE: los antepasados y Alejandro ═══
const fondo8 = capa(() => {
  cielo(80, ['#3a2a5a', '#6a3a6a', '#a84a5a', '#e07a4a', '#f8b060']);
  for (let y = 80; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tn(HX(['#4a3424', '#6a4c30', '#8a6a44', '#a8865a']), 2 - (y - 80) / 70 + (hs(x >> 1, y >> 1, 4) - 0.5) * 0.7, x, y));
  // el edificio en corte: muros gruesos, tejado escalonado, la cámara central y cuatro nichos
  R.poligono([[52, 70], [268, 70], [232, 34], [88, 34]], (x, y) => tn(HX(['#6e5a40', '#9a8058', '#c4a878', '#e0c898']), 2.4 - (y - 34) / 30 + ((y - 34) % 6 === 0 ? -1 : 0), x, y));
  for (let k = 0; k < 6; k++) R.rect(88 + k * 6, 34 - k * 0, 232 - k * 6, 34, K);
  caja(46, 70, 274, 166, hex('#b8a080')); sillares(47, 71, 273, 165, HX(['#5a4a3a', '#8a7a60', '#b8a080', '#d8c4a0']), 8, 16, 21);
  // el hueco del corte
  R.rect(64, 84, 256, 156, K); for (let y = 85; y < 156; y++) for (let x = 65; x < 256; x++) R.pset(x, y, tn(HX(['#1a141c', '#2a2028', '#3e3034']), 1.2 + (y - 85) / 90 + (hs(x >> 2, y >> 2) - 0.5) * 0.4, x, y));
  for (const x of [112, 208]) { R.rect(x - 3, 84, x + 3, 156, K); R.rect(x - 2, 84, x + 2, 156, hex('#8a7a60')); R.rect(x - 2, 84, x - 1, 156, hex('#b8a080')); }
  // los nichos de los lados (dos arriba, dos abajo)
  for (const [x0, y0] of [[70, 92], [70, 124], [214, 92], [214, 124]]) { R.rect(x0, y0, x0 + 36, y0 + 26, hex('#0e0a10')); R.rect(x0, y0 + 26, x0 + 36, y0 + 27, hex('#5a4a3a')); }
  // el podio del centro
  caja(124, 136, 196, 156, hex('#c8b898')); R.rect(125, 137, 195, 137, hex('#e8dcc0')); caja(132, 130, 188, 137, hex('#d8c8a8'));
  palmera(20, 166, 50, 1); palmera(300, 166, 44, 2);
  for (let x = 0; x < 320; x++) R.pset(x, 166, hex('#2a1c14'));
});
const sarco = (cx, base, w, oro, br = 0) => { const h = Math.round(w * 0.42); caja(cx - w / 2, base - h, cx + w / 2, base, oro ? hex('#e0b440') : hex('#c8b490')); R.poligono([[cx - w / 2 - 1, base - h], [cx, base - h - 4], [cx + w / 2 + 1, base - h]], oro ? hex('#f8e08a') : hex('#e0d0b0')); R.linea(cx - w / 2 - 1, base - h, cx, base - h - 4, K); R.linea(cx, base - h - 4, cx + w / 2 + 1, base - h, K); R.rect(cx - w / 2 + 2, base - h + 3, cx + w / 2 - 2, base - h + 3, oro ? hex('#a8822a') : hex('#2a5aa8')); R.disco(cx, base - h / 2, 2, oro ? hex('#fff6c0') : hex('#e0b440')); if (br > 0) luz(cx, base - h / 2, 30, hex('#ffe08a'), 0.5 * br); };
const q8 = (t) => {
  R.copiar(fondo8());
  nubes(t, 22, 44, HX(['#7a3a5a', '#c86a6a', '#f0a080']), { n: 1, lejos: '#a84a5a' });
  pajaros(t, 3, 50, hex('#2a1424'), { v: 8 });
  const gat = [F(0.893), F(0.908) + 0.3, F(0.924) + 0.4, F(0.938) + 0.3], ale = F(0.982);
  // Alejandro, en el centro: el sarcófago de oro, siempre cerrado; brilla en «together with Alexander»
  sarco(160, 130, 40, true, tramo(t, F(0.958), ale) * (0.7 + 0.3 * Math.sin(t * 5)));
  // los antepasados entran en sus nichos, uno a uno, sobre rodillos
  const N = [[88, 117], [88, 149], [232, 117], [232, 149]];
  N.forEach(([x, b], k) => { const u = tramo(t, gat[k] - 0.6, gat[k]), dx = (x < 160 ? -1 : 1) * (1 - u) * 40, xx = Math.round(x + (x < 160 ? 1 : -1) * (1 - u) * 34); if (u <= 0) return; sarco(xx, b, 26, false); if (u < 1) for (let r = 0; r < 3; r++) R.disco(xx - 8 + r * 8, b + 1, 1, hex('#8a5a30')); });
  // el arquitecto del rey dirige con el plano; dos operarios empujan
  act(EL.arquitectoAM, 140, 174, t, { dir: 1, dedo: Math.floor(t * 0.8) % 2 === 0, habla: Math.sin(t * 6) > 0.5 });
  const quien = gat.findIndex((g) => t < g), qx = quien < 0 ? 266 : [100, 100, 220, 220][quien];
  act(EL.artesanoAM, Math.round(lerp(40, qx - 30, 0.5 + 0.5 * Math.sin(t * 0.6))) , 176, t, { dir: 1, anda: true });
  act(EL.artesanoAM, 250, 176, t, { dir: -1, sostiene: true });
  // los hilos de familia que unen los nichos con el centro en «together»
  if (t > F(0.958)) for (const [x, b] of N) { const u = tramo(t, F(0.958), ale); R.linea(x, b - 6, Math.round(lerp(x, 160, u)), Math.round(lerp(b - 6, 120, u)), hex('#f8e08a'), 2); }
};

const efectos = [[2.1, 'whoosh'], [F(0.05), 'brillo'], [F(0.185), 'lapiz'], [F(0.208), 'lapiz'], [F(0.223), 'lapiz'], [F(0.278), 'papel'], [F(0.315), 'lapiz'], [F(0.38), 'tecleo'], [F(0.47), 'golpecito'], [F(0.538) + 0.3, 'flash'], [F(0.574), 'pop'], [F(0.636), 'brillo'], [F(0.80), 'lapiz'], [F(0.893), 'toc'], [F(0.938) + 0.3, 'toc'], [F(0.982), 'brillo']];
T.rodar(E, R, [[0, q1], [Q2, q2], [Q3, q3], [Q4, q4], [Q5, q5], [Q6, q6], [Q7, q7], [Q8, q8]], { cartela: '2026', efectos, año: 2026 });
''')

# ═════════════════════════════════════════════════════════════════════════════════════════════════════════════════════
E['am-cierre'] = ('La pregunta', '''// AM-CIERRE, sin cartela (año 2026). Siete planos:
// 1. (hasta «If») shallalat parque general, luz atardecer: los niños juegan a la pelota encima de la excavación («kids
//    playing»); abajo, calliopeAM cepilla los cimientos junto al farol («dig»).
// 2. (hasta «for centuries») EL CORTE VERTICAL (fondo local): arriba los niños en el césped, abajo las capas de tierra y la
//    cámara con el perfil a trazos del sarcófago cerrado y un «?»; una flecha de puntos baja en «right above».
// 3. (hasta «who made») pela llanura cerca, luz tarde, en recuerdo (tono sepia): alejandroNinoAM con Bucéfalo, que se
//    encabrita ante su sombra en «tamed»; en «turning» le gira la cabeza hacia el sol y en «sun» monta.
// 4. (hasta «as it has») EL MAPA DE LA RUTA (fondo local, un mapa en relieve, otro estilo que el de am-sema): la línea
//    dorada llega a la India en «India»; en «search will go on» la lupa de Atom pasa sobre Alejandría.
// 5. (hasta «And») caminoSiria camino cerca, luz día: ptolomeoAM levanta la mano en «Ptolemy» y señala el sur en
//    «decided»; el carro de oro entra en «body»; en «army» pasa por delante una fila de soldados.
// 6. (hasta «ask») GAG DE LA PALA (fondo local): en el césped al atardecer Atom cava con su pala de playa, baja al hoyo
//    en «climb down» y en «dig» saca… una chapa de refresco; la mira y la tira.
// 7. (hasta el final) EL BORDE DEL POZO (fondo local): Atom, sentado en el borde con las piernas colgando, mira los
//    cimientos con el farol; sube un «?» en «question»; se gira a cámara con una sonrisa en «what would you ask him» y
//    saluda en «I'll read you in the comments».''', HJS + r'''
const C = (f) => en('acuerdas', f), D = (f) => en('pregunta', f);
const cAt = (s) => C((s - 0.5) / 27.069), dAt = (s) => D((s - 27.969) / 10.341);
const K2 = cAt(5.74), K3 = cAt(10.94), K4 = cAt(16.42), K5 = cAt(21.26), K6 = D(0), K7 = dAt(32.61);
const PIEL = hex('#e8b48a');
// la pelota de los niños (blanca y negra no: roja con una franja), x, y
const pelota = (x, y, r = 2) => { R.disco(Math.round(x), Math.round(y), r + 1, K); R.disco(Math.round(x), Math.round(y), r, hex('#e83a3a')); R.pset(Math.round(x) - 1, Math.round(y) - 1, hex('#fff4f0')); R.linea(Math.round(x) - r, Math.round(y), Math.round(x) + r, Math.round(y), hex('#f4f0e6')); };
// un caballo con su jinete (el niño recortado por el lomo)
const jinete = (def, x, suelo, t, o = {}) => { const d = o.dir ?? 1, X = Math.round(x), S = Math.round(suelo), g = o.galopa ? Math.floor(t * 8) % 2 : 0;
  R.caballo(X, S - (o.alza ?? 0), t, { dir: d, galopa: o.galopa, color: o.color ?? hex('#2a2228') });
  const ax = X + (d > 0 ? 3 : 8), lomo = S - 9 - g - (o.alza ?? 0);
  R.recorte([0, 0, 319, lomo]); const r = R.actor(def, ax, lomo + 6, t, { dir: d, quieto: true, ...(o.a ?? {}) }); R.recorte(null);
  const lx = ax + 7; for (let j = 1; j <= 5; j++) { R.pset(lx, lomo + j, j > 4 ? K : PIEL); R.pset(lx - d, lomo + j, K); }
  return r; };

// ═══ 1 · EL PARQUE AL ATARDECER: los niños juegan encima; abajo, la arqueóloga ═══
const k1 = (t) => {
  const g = T.shallalat(R, t, { encuadre: 'parque', camara: 'general', luz: 'atardecer' });
  const juega = cAt(2.9), cava = cAt(4.14);
  // la pelota va y viene entre los dos niños; en «kids playing» el niño chuta alto
  const per = 1.6, u = (t % per) / per, ida = Math.floor(t / per) % 2 === 0, alto = t > juega && t < juega + per ? 26 : 9;
  const x0 = 226, x1 = 278, bx = ida ? lerp(x0 + 10, x1 - 2, u) : lerp(x1 - 2, x0 + 10, u), by = 88 - Math.sin(u * Math.PI) * alto;
  sombra(Math.round(bx), 92, 3, 0.3);
  act(EL.ninoParqueAM, x0 - 8, 92, t, { dir: 1, salto: ida && u < 0.15 ? 1 : 0, sonrisa: true });
  act(EL.ninaParqueAM, x1, 92, t, { dir: -1, salto: !ida && u < 0.15 ? 1 : 0, sonrisa: t > juega });
  pelota(bx, by);
  // abajo, la arqueóloga cepilla el bloque junto al farol: en «dig» se agacha y sale polvo
  const ag = t > cava && Math.sin(t * 10) > 0;
  const a = act(EL.calliopeAM, 120, 168 + (ag ? 1 : 0), t, { dir: 1, sostiene: [138, 158 + (ag ? 3 : 0)] });
  R.linea(a.mano[0], a.mano[1], a.mano[0] + 4, a.mano[1] + 3, hex('#8a5a30')); R.rect(a.mano[0] + 4, a.mano[1] + 3, a.mano[0] + 6, a.mano[1] + 4, hex('#e0c080'));
  if (t > cava) for (let k = 0; k < 5; k++) { const v = (t * 1.3 + k / 5) % 1; R.pset(Math.round(a.mano[0] + 6 + v * 8 + Math.sin(k * 3) * 2), Math.round(a.mano[1] + 2 - v * 10), mez(hex('#e8d0a0'), R.pget(a.mano[0] + 6, a.mano[1] - 6), v)); }
  T.shallalatDelante(R, t, { encuadre: 'parque', camara: 'general', luz: 'atardecer' });
};

// ═══ 2 · EL CORTE VERTICAL: justo encima ═══
const CAP = [['#3a6a2a', '#4e8a34', '#6aa844'], ['#6a4a30', '#7e5a3a', '#94704a'], ['#7a5a44', '#8e6a50', '#a8826a'], ['#b8986a', '#ccae80', '#e0c898'], ['#6a5a4a', '#80705c', '#9a8a72'], ['#4a3a34', '#5e4c44', '#74625a']];
const fondo2 = capa(() => {
  cielo(40, ['#3a2a5a', '#7a3a6a', '#c8585a', '#f08a4a', '#f8c070'], { sol: [60, 34, 9], halo: '#ffd890' });
  // la ciudad lejos, en silueta, con ventanas
  for (let k = 0; k < 22; k++) { const x0 = k * 15 - 6, w = 10 + Math.floor(hs(k, 6) * 8), h = 8 + Math.floor(hs(k, 7) * 18), c = k % 2 ? hex('#5a3050') : hex('#4a2848');
    R.rect(x0, 40 - h, x0 + w, 40, c); R.rect(x0 + w, 40 - h + 1, x0 + w, 40, hex('#38203a')); R.rect(x0, 40 - h, x0 + w, 40 - h, hex('#7a4a6a'));
    for (let j = 0; j < Math.floor(h / 4); j++) for (let i = 0; i < Math.floor(w / 4); i++) if (hs(k * 9 + j, i, 2) > 0.55) R.pset(x0 + 2 + i * 4, 40 - h + 3 + j * 4, hex('#f8d070'));
    if (hs(k, 3) > 0.6) { R.rect(x0 + 2, 40 - h - 4, x0 + 5, 40 - h - 1, hex('#38203a')); } if (hs(k, 4) > 0.7) R.linea(x0 + w - 2, 40 - h, x0 + w - 2, 40 - h - 6, hex('#38203a')); }
  R.rect(236, 6, 238, 26, hex('#38203a')); R.disco(237, 6, 2, hex('#38203a')); R.rect(235, 14, 239, 15, hex('#38203a'));
  palmera(12, 41, 22, 1); palmera(308, 41, 20, 2);
  // las capas, onduladas, con su textura
  const borde = [40, 50, 74, 100, 124, 148, 180];
  for (let y = 41; y < 180; y++) for (let x = 0; x < 320; x++) { let k = 0; while (k < 5 && y >= borde[k + 1] + Math.round(Math.sin(x * 0.04 + k) * 3)) k++; R.pset(x, y, tn(HX(CAP[k]), 1 + (hs(x >> 1, y >> 1, k) - 0.5) * 1.6 + (k === 0 && y < 44 ? 1 : 0), x, y)); }
  R.rect(0, 41, 319, 41, hex('#8ac85a'));
  // raíces, la tubería y el cable de hoy, ladrillos rotos, conchas, un tambor de columna y un ánfora
  for (let k = 0; k < 9; k++) { const x = 12 + k * 36; let px = x, py = 46; for (let j = 0; j < 10; j++) { const nx = px + Math.round(Math.sin(k + j) * 2), ny = py + 2; R.linea(px, py, nx, ny, hex('#c8a070')); px = nx; py = ny; } }
  R.rect(0, 60, 319, 63, K); R.rect(0, 61, 319, 62, hex('#7a8a94')); R.rect(0, 61, 319, 61, hex('#aab8c0')); for (let x = 30; x < 320; x += 60) R.rect(x, 59, x + 3, 64, hex('#5a6a74'));
  R.linea(0, 68, 319, 70, hex('#2a2a2a'));
  for (let k = 0; k < 10; k++) { const x = Math.floor(hs(k, 11) * 300) + 10, y = 80 + Math.floor(hs(k, 12) * 16); caja(x, y, x + 7, y + 3, hex('#a8503a')); }
  for (let k = 0; k < 16; k++) { const x = Math.floor(hs(k, 13) * 310) + 5, y = 104 + Math.floor(hs(k, 14) * 16); R.disco(x, y, 1, hex('#f4e8d8')); R.pset(x, y + 1, hex('#c8a888')); }
  caja(34, 130, 62, 142, hex('#c8baa4')); for (let x = 37; x < 62; x += 4) R.rect(x, 131, x, 141, hex('#9a8c78'));
  R.disco(276, 136, 6, K); R.disco(276, 136, 5, hex('#b8683a')); R.rect(274, 126, 278, 131, hex('#b8683a')); R.rect(273, 125, 279, 126, K); R.linea(282, 140, 290, 146, hex('#b8683a'));
  // la cámara de los cimientos: sillares alrededor del hueco oscuro
  sillares(98, 132, 222, 179, HX(['#5a4a3a', '#8a7a60', '#b8a080', '#d8c4a0']), 8, 16, 31);
  R.rect(116, 140, 204, 179, K); for (let y = 141; y < 180; y++) for (let x = 117; x < 204; x++) R.pset(x, y, tn(HX(['#0e0a10', '#1a1418', '#2a2026']), 0.6 + (y - 141) / 60 + bz(x, y) * 0.4, x, y));
});
const k2 = (t) => {
  R.copiar(fondo2());
  const enc = cAt(9.22), enc2 = cAt(9.52);
  // los niños, pequeños, juegan arriba
  const u = (t % 1.4) / 1.4, ida = Math.floor(t / 1.4) % 2 === 0, bx = ida ? lerp(146, 178, u) : lerp(178, 146, u);
  act(EL.ninoParqueAM, 128, 42, t, { dir: 1, sonrisa: true, salto: ida && u < 0.15 ? 1 : 0 });
  act(EL.ninaParqueAM, 184, 42, t, { dir: -1, sonrisa: true, salto: !ida && u < 0.15 ? 1 : 0 });
  pelota(bx, 38 - Math.sin(u * Math.PI) * 8);
  // una lombriz que se mueve en la tierra, gotas en la arcilla
  const lx = Math.round(240 + Math.sin(t * 0.8) * 20); for (let k = 0; k < 6; k++) R.pset(lx + k, 88 + Math.round(Math.sin(t * 4 + k) * 1), hex('#e88a8a'));
  for (let k = 0; k < 3; k++) { const v = (t * 0.8 + k / 3) % 1; R.pset(130 + k * 30, Math.round(141 + v * 30), hex('#6a9ac8')); }
  // dentro de la cámara, el perfil a trazos del sarcófago cerrado, que late; un «?»
  const pul = 0.5 + 0.5 * Math.sin(t * 3), col = mez(hex('#a8822a'), hex('#f8e08a'), pul);
  const tr = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) if ((i >> 1) % 2 === 0) R.pset(Math.round(lerp(x0, x1, i / n)), Math.round(lerp(y0, y1, i / n)), col); };
  tr(132, 176, 188, 176); tr(132, 176, 132, 160); tr(188, 176, 188, 160); tr(130, 160, 160, 152); tr(160, 152, 190, 160); tr(130, 160, 190, 160);
  if (t > enc2) { luz(160, 164, 40, hex('#ffe08a'), 0.35 * tramo(t, enc2, enc2 + 0.4)); R.icono('?', 154, 158, hex('#f8e08a'), K, 2); }
  // la flecha de puntos que baja de los niños a la cámara en «right above»
  const f = tramo(t, enc - 0.3, enc2);
  if (f > 0 && t < enc2 + 1.2) { const y1 = Math.round(lerp(50, 138, f)); for (let y = 50; y < y1; y += 4) { R.rect(159, y, 161, y + 1, hex('#fff4c0')); R.pset(158, y, K); } if (f < 1 || true) { R.poligono([[154, y1 - 2], [166, y1 - 2], [160, y1 + 5]], hex('#fff4c0')); R.linea(154, y1 - 2, 160, y1 + 5, K); R.linea(166, y1 - 2, 160, y1 + 5, K); } }
};

// ═══ 3 · EL RECUERDO: el niño gira a Bucéfalo hacia el sol ═══
const SOL3 = [70, 64];
const k3 = (t) => {
  const g = T.pela(R, t, { encuadre: 'llanura', camara: 'cerca', luz: 'tarde', sol: SOL3 });
  const dom = cAt(13.04), gira = cAt(14.64), sol = cAt(15.56);
  // Bucéfalo: mira a la derecha (la sombra delante le asusta) y se encabrita; luego mira al sol (sombra detrás) y el niño monta
  const hx = 168, sue = 156, mirando = t > gira, monta = t > sol;
  const alza = !mirando && t > dom - 0.3 ? Math.max(0, Math.round(Math.sin((t - dom + 0.3) * 7) * 3)) : 0;
  // la sombra larga del caballo, al lado contrario del sol
  for (let k = 0; k < 46; k++) for (let j = -2; j <= 2; j++) { const x = hx + 14 + k, y = sue + j; if (Math.abs(j) < 2 - k / 40 + 1) R.pset(x, y, mez(R.pget(x, y), hex('#3a2a20'), 0.45)); }
  sombra(hx + 13, sue + 1, 12, 0.4);
  if (monta) jinete(EL.alejandroNinoAM, hx, sue, t, { dir: -1, a: { sonrisa: true } });
  else {
    R.caballo(hx, sue - alza, t, { dir: mirando ? -1 : 1, color: hex('#2a2228') });
    // el niño, a la cabeza del caballo, con la mano en la brida
    const nx = mirando ? hx - 14 : hx + 26;
    sombra(nx + 7, sue, 7);
    R.actor(EL.alejandroNinoAM, nx, sue, t, { dir: mirando ? 1 : -1, sostiene: mirando ? [hx + 2, sue - 14] : [hx + 24, sue - 14], sorpresa: alza > 0, sonrisa: mirando, habla: mirando && Math.sin(t * 8) > 0 });
    if (alza > 0) R.icono('!', hx + 10, sue - 40, hex('#f8e08a'), K, 2);
  }
  if (t > gira && t < gira + 0.5) AT.anillo(R, hx + 12, sue - 10, 26, 14, t, tramo(t, gira, gira + 0.4));
  T.pelaDelante(R, t, { encuadre: 'llanura', camara: 'cerca', luz: 'tarde', sol: SOL3 });
  // el tono del recuerdo: sepia suave y viñeta
  const D2 = R.buf; for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const v = Math.hypot((x - 160) / 180, (y - 90) / 110); D2[y * 320 + x] = mez(D2[y * 320 + x], hex('#c89a5a'), 0.16); if (v > 0.8) D2[y * 320 + x] = mez(D2[y * 320 + x], hex('#2a1a10'), Math.min(0.5, (v - 0.8) * 1.4)); }
};

// ═══ 4 · EL MAPA EN RELIEVE: hasta la India; la búsqueda sigue ═══
const PUN = [[40, 62], [62, 84], [96, 118], [132, 96], [170, 104], [204, 82], [240, 78], [282, 92]]; // Macedonia … India
const ALE = [96, 118];
const tierra3 = (x, y) => { const n = Math.sin(x * 0.045) * 14 + Math.sin(x * 0.11 + 1) * 6 + Math.sin(y * 0.07) * 8; return (y > 52 + n * 0.5 && y < 152 - n * 0.6 && !(x < 128 && y > 98 + n * 0.3 && y < 112 + n * 0.2 && x > 50)) || (x > 120 && y > 120 + n * 0.3); };
const fondo4 = capa(() => {
  // la mesa de madera bajo el mapa y el mapa en relieve, con su borde de pergamino
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tn(HX(['#3a2414', '#5a3a20', '#7a5230']), 1.4 + Math.sin(y * 0.4 + x * 0.02) * 0.5, x, y));
  caja(8, 22, 312, 176, hex('#d8c498'));
  for (let y = 24; y < 175; y++) for (let x = 10; x < 311; x++) {
    const tie = tierra3(x, y);
    if (!tie) { const ola = (x + y * 2) % 14 === 0; R.pset(x, y, ola ? hex('#8ac0d8') : tn(HX(['#3a7a9a', '#4a8aa8', '#6aa8c0']), 1.2 + (hs(x >> 2, y >> 2) - 0.5) * 0.5, x, y)); continue; }
    const alt = Math.sin(x * 0.09) * Math.sin(y * 0.12) + Math.sin(x * 0.03 + y * 0.05);
    R.pset(x, y, false ? 0 : tn(HX(['#7a9a4a', '#b8a860', '#d8b878', '#e8cc90']), 1.2 + alt * 0.8 + (hs(x >> 1, y >> 1, 4) - 0.5) * 0.4, x, y));
  }
  // la costa sombreada, ríos y una rosa de los vientos
  for (let y = 25; y < 174; y++) for (let x = 11; x < 310; x++) if (tierra3(x, y) && !tierra3(x, y + 1)) R.pset(x, y + 1, hex('#2a5a74'));
  R.linea(104, 120, 112, 150, hex('#4a8aa8')); R.linea(160, 100, 178, 114, hex('#4a8aa8')); R.linea(166, 96, 186, 112, hex('#4a8aa8')); R.linea(262, 80, 276, 104, hex('#4a8aa8'));
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, L = k % 2 ? 6 : 11; R.linea(40, 150, Math.round(40 + Math.cos(a) * L), Math.round(150 + Math.sin(a) * L), k % 2 ? hex('#8a6a4a') : hex('#c83a3a')); } R.disco(40, 150, 2, hex('#e0b440'));
  // las cordilleras: montañitas en relieve con su lado de sombra y nieve en la punta
  for (const [x0, y0, n] of [[150, 70, 3], [196, 62, 4], [236, 60, 4], [120, 132, 2], [268, 120, 3], [60, 58, 2]]) for (let k = 0; k < n; k++) { const cx = x0 + k * 10 + (k & 1) * 2, cy = y0 + (k & 1) * 4, h = 7 + ((k * 3 + x0) % 4);
    R.poligono([[cx - 6, cy], [cx, cy - h], [cx + 6, cy]], (x, y) => x < cx ? hex('#b89a6a') : hex('#7a5a3a')); R.linea(cx - 6, cy, cx, cy - h, hex('#5a4028')); R.linea(cx, cy - h, cx + 6, cy, hex('#5a4028')); R.pset(cx, cy - h + 1, hex('#f4f0e6')); R.pset(cx - 1, cy - h + 2, hex('#f4f0e6')); }
  // las esquinas del pergamino enrolladas
  for (const [x, y] of [[8, 22], [312, 22], [8, 176], [312, 176]]) { R.disco(x, y, 6, K); R.disco(x, y, 5, hex('#c8ae7a')); R.disco(x, y, 2, hex('#a88a5a')); }
});
const k4 = (t) => {
  R.copiar(fondo4());
  const ind = cAt(17.56), bus = cAt(19.84), sig = cAt(20.36);
  // la línea dorada de la ruta se dibuja hasta la India
  const tot = tramo(t, K4 + 0.1, ind), n = PUN.length - 1, hasta = tot * n;
  let fin = PUN[0];
  for (let k = 0; k < n; k++) { const v = Math.min(1, Math.max(0, hasta - k)); if (v <= 0) break; const [ax, ay] = PUN[k], [bx, by] = PUN[k + 1]; const ex = lerp(ax, bx, v), ey = lerp(ay, by, v); const m = Math.max(Math.abs(bx - ax), Math.abs(by - ay)) * v; for (let i = 0; i <= m; i++) { const x = Math.round(lerp(ax, ex, i / Math.max(1, m))), y = Math.round(lerp(ay, ey, i / Math.max(1, m))); R.pset(x, y + 1, hex('#5a3a10')); R.pset(x, y, hex('#f8d040')); } fin = [ex, ey]; }
  PUN.forEach(([x, y], k) => { if (hasta >= k - 0.01) { R.disco(x, y, 2, K); R.disco(x, y, 1, hex('#f8e08a')); } });
  // la ficha del jinete que recorre la ruta (un caballito dorado)
  const [fx, fy] = fin; R.disco(Math.round(fx), Math.round(fy) - 3, 4, K); R.disco(Math.round(fx), Math.round(fy) - 3, 3, hex('#e0b440')); R.pset(Math.round(fx) + 1, Math.round(fy) - 4, hex('#7a5418')); R.pset(Math.round(fx) - 1, Math.round(fy) - 5, hex('#fff6c0'));
  if (t > ind) { const p = tramo(t, ind, ind + 0.5); R.anillo(282, 92, Math.round(4 + p * 8), hex('#f8e08a'), 2); if (p >= 1) R.icono('estrella', 276, 70, hex('#f8e08a'), K, 2); }
  // Atom con la lupa: entra por abajo y la pasa sobre Alejandría en «search will go on»
  const lx = t < bus ? lerp(330, 190, tramo(t, ind + 0.3, bus)) : lerp(190, 132, tramo(t, bus, sig + 0.3));
  const a = AT.atom(R, Math.round(lx), 178, t, { s: 2, dir: -1, pose: 'sostiene', cara: t > sig ? 'sorpresa' : 'normal', habla: voz(t) });
  const cx = t < bus ? a.mano[0] - 8 : Math.round(lerp(a.mano[0] - 8, ALE[0] + Math.sin(t * 3) * 6, tramo(t, bus, sig))), cy = t < bus ? a.mano[1] - 14 : Math.round(lerp(a.mano[1] - 14, ALE[1] + Math.cos(t * 3) * 3, tramo(t, bus, sig)));
  // dentro de la lente, Alejandría aumentada: el puerto, el faro y el pozo con su «?»
  R.recorte([cx - 13, cy - 13, cx + 13, cy + 13]);
  R.disco(cx, cy, 13, hex('#4a8aa8'));
  R.poligono([[cx - 14, cy + 2], [cx + 14, cy - 2], [cx + 14, cy + 14], [cx - 14, cy + 14]], hex('#d8b878'));
  for (let k = -3; k <= 3; k++) R.rect(cx + k * 4 - 1, cy + 4 + (k & 1), cx + k * 4 + 1, cy + 7 + (k & 1), hex('#e8dcc0'));
  R.disco(cx + 2, cy + 9, 3, K); R.icono('?', cx - 1, cy - 10, hex('#f8e08a'), K, 1);
  R.recorte(null);
  R.anillo(cx, cy, 13, K); R.anillo(cx, cy, 14, hex('#c8a040')); R.anillo(cx, cy, 12, hex('#e8f0f8'), 3);
  R.linea(cx + 10, cy + 10, a.mano[0], a.mano[1], K); R.linea(cx + 11, cy + 10, a.mano[0] + 1, a.mano[1], hex('#8a5a30'));
};

// ═══ 5 · EL CAMINO: Ptolomeo decide; el carro y el ejército ═══
const k5 = (t) => {
  const g = T.caminoSiria(R, t, { encuadre: 'camino', camara: 'cerca', luz: 'dia', vida: false });
  const pto = cAt(23.26), dec = cAt(23.8), cue = cAt(25.1), ejer = cAt(27.04);
  // el carro de oro entra por la derecha y avanza hacia la izquierda (al sur, a Egipto)
  const cx = Math.round(lerp(380, 214, tramo(t, cue - 0.6, cue + 1.4)));
  T.c_carroOro(R, cx, 164, t, { dir: -1, anda: t > cue - 0.6 && t < cue + 1.4, mulas: 4, brillo: 0.6 });
  // Ptolomeo, a la izquierda, delante de la casa: levanta la mano y señala el sur
  sombra(52, 166, 9);
  act(EL.ptolomeoAM, 44, 166, t, { dir: 1, dedo: t > pto, habla: t > pto - 0.2 && t < dec + 1.2 && Math.sin(t * 9) > -0.2, sonrisa: t > cue });
  if (t > dec && t < dec + 1.6) { const v = tramo(t, dec, dec + 0.6); for (let k = 0; k < 3; k++) R.pset(Math.round(70 + v * 20 + k * 3), 140, hex('#fff4c0')); R.poligono([[96, 137], [100, 140], [96, 143]], hex('#fff4c0')); }
  act(EL.soldadoAM, 74, 166, t, { dir: 1, quieto: true });
  T.caminoSiriaDelante(R, t, { encuadre: 'camino', camara: 'cerca', luz: 'dia' });
  // la fila de soldados que pasa por delante en «army»
  const s0 = tramo(t, ejer - 0.6, K6 + 0.1);
  if (s0 > 0) for (let k = 0; k < 4; k++) { const x = Math.round(340 - s0 * 260 + k * 26); if (x > 330 || x < -20) continue; sombra(x + 7, 180, 8); const p = act(EL.soldadoAM, x, 182, t + k * 0.2, { dir: -1, anda: true, sostiene: true }); R.linea(p.mano[0], p.mano[1] + 6, p.mano[0], p.mano[1] - 22, hex('#6a4a2a')); R.poligono([[p.mano[0] - 2, p.mano[1] - 22], [p.mano[0], p.mano[1] - 28], [p.mano[0] + 2, p.mano[1] - 22]], hex('#c8ccd8')); }
};

// ═══ 6 · EL GAG DE LA PALA ═══
const fondo6 = capa2(() => {
  cielo(110, ['#4a2a5a', '#8a3a6a', '#d0585a', '#f08a4a', '#f8c070'], { sol: [232, 92, 14], halo: '#ffd890' });
}, () => {
  // la ciudad a contraluz con ventanas que se encienden (fijas aquí), la verja del parque, palmeras, el césped
  for (let k = 0; k < 16; k++) { const x0 = k * 21 - 6, h = 16 + Math.floor(hs(k, 5) * 30); R.rect(x0, 104 - h, x0 + 18, 104, hex('#3a2240')); for (let j = 0; j < 6; j++) for (let i = 0; i < 3; i++) if (hs(k * 7 + j, i, 9) > 0.62) R.rect(x0 + 3 + i * 5, 104 - h + 4 + j * 5, x0 + 4 + i * 5, 104 - h + 5 + j * 5, hex('#f8c860')); }
  R.rect(280, 62, 282, 104, hex('#3a2240')); R.disco(281, 62, 3, hex('#3a2240'));
  for (let y = 100; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tn(HX(['#2a4a24', '#3a6a2a', '#4e8a34', '#6aa844']), 2.6 - (y - 100) / 50 + (((x + (y >> 2) * 3) % 9) < 2 ? -0.5 : 0) + (hs(x >> 1, y, 2) - 0.5) * 0.4, x, y));
  for (let x = 0; x < 320; x += 6) { R.rect(x, 90, x + 1, 104, hex('#1a1424')); R.pset(x, 89, hex('#1a1424')); } R.rect(0, 94, 319, 95, hex('#1a1424')); R.rect(0, 102, 319, 104, hex('#5a4a5a'));
  palmera(26, 104, 60, 1); palmera(300, 104, 50, 2);
  // las vallas de obra del pozo al fondo con su baliza, y un banco
  for (let k = 0; k < 4; k++) { const x0 = 168 + k * 22; R.rect(x0, 98, x0 + 20, 112, K); for (let x = x0 + 1; x < x0 + 20; x++) R.rect(x, 99, x, 111, ((x >> 2) & 1) ? hex('#e8e8e0') : hex('#e85a2a')); R.rect(x0 + 2, 112, x0 + 3, 116, K); }
  caja(60, 112, 100, 116, hex('#8a5a34')); R.rect(62, 116, 63, 122, K); R.rect(96, 116, 97, 122, K); caja(60, 104, 100, 107, hex('#8a5a34'));
  // el hoyo de Atom con su montón de tierra (el hoyo se dibuja en la escena)
  for (let k = 0; k < 40; k++) R.pset(110 + Math.floor(hs(k, 3) * 120), 150 + Math.floor(hs(k, 4) * 26), hex('#fff0a0'));
}, );
const k6 = (t) => {
  R.copiar(fondo6.cielo());
  nubes(t, 18, 46, HX(['#8a3a6a', '#d06a6a', '#f8a888']), { n: 2, lejos: '#c8585a' });
  pajaros(t, 3, 56, hex('#2a1424'), { v: 10, x: 40 });
  pegar(fondo6.resto());
  const baja = dAt(30.01), cava = dAt(31.75), tira = cava + 0.5;
  // la baliza parpadea
  if (Math.floor(t * 2) % 2) { R.disco(212, 96, 2, hex('#f8a020')); luz(212, 96, 8, hex('#ffd060'), 0.5); }
  // el hoyo crece y el montón de tierra también
  const h = tramo(t, K6, cava);
  const hx = 166, hy = 150, hw = Math.round(14 + h * 10);
  for (let k = 0; k < 2; k++) R.disco(hx + 34 + k * 8, hy + 2, Math.round(4 + h * 8) - k * 3, hex('#6a4a30'));
  R.disco(hx + 34, hy - 2, Math.round(2 + h * 6), hex('#8a6a44'));
  for (let x = -hw; x <= hw; x++) { const d = Math.sqrt(1 - (x / (hw + 1)) ** 2); for (let y = -Math.round(5 * d); y <= Math.round(5 * d); y++) R.pset(hx + x, hy + y, y < -2 ? hex('#4a3020') : hex('#1e140e')); }
  // el cubo de playa rojo y un castillito de tierra
  R.rect(76, 146, 90, 152, hex('#8a6a44')); R.rect(78, 140, 82, 146, hex('#8a6a44')); R.rect(84, 140, 88, 146, hex('#8a6a44')); R.rect(76, 152, 90, 152, hex('#5a4028')); R.pset(80, 139, hex('#e83a3a')); R.linea(80, 139, 80, 134, K); R.rect(81, 134, 83, 136, hex('#e83a3a'));
  caja(96, 140, 106, 152, hex('#e83a3a')); R.rect(97, 141, 105, 141, hex('#f87a6a')); R.linea(96, 140, 101, 134, K); R.linea(106, 140, 101, 134, K);
  sombra(101, 152, 7, 0.3);
  // Atom: cava fuera del hoyo; en «climb down» salta dentro (se le ve hasta la cintura) y en «dig» saca la chapa
  const dentro = t > baja + 0.3, s1 = Math.floor(t * 5) % 2;
  const ay = dentro ? hy + 16 : hy - 4, ax = dentro ? hx - 10 : hx - 36;
  if (!dentro) sombra(ax + 10, hy - 4, 10);
  if (dentro) R.recorte([0, 0, 319, hy]);
  const salto = t > baja - 0.2 && t < baja + 0.3 ? -Math.sin(tramo(t, baja - 0.2, baja + 0.3) * Math.PI) * 14 : 0;
  const saca = t > cava && t < tira + 0.4, mira = t > cava + 0.25 && t < tira;
  const a = AT.atom(R, Math.round(lerp(ax, hx - 10, tramo(t, baja - 0.2, baja + 0.3))), Math.round(ay + salto), t, { s: 2, dir: 1, pose: saca ? 'saluda' : 'sostiene', cara: mira ? 'sorpresa' : t > tira ? 'triste' : 'sonrisa', habla: voz(t) });
  // la pala de playa (roja) en la mano: sube y baja al cavar
  if (!saca) { const [mx, my] = a.mano, b = s1 ? 6 : 1; const px = mx + 6, py = my + 8 + b; R.linea(mx, my, px, py, hex('#f4d040')); R.linea(mx + 1, my, px + 1, py, hex('#c8a020')); R.poligono([[px - 3, py], [px + 4, py], [px + 3, py + 6], [px - 2, py + 6]], hex('#e83a3a')); R.linea(px - 3, py, px - 2, py + 6, K); R.linea(px + 4, py, px + 3, py + 6, K); R.linea(px - 2, py + 6, px + 3, py + 6, K);
    // la tierra que salta
    if (t < cava) for (let k = 0; k < 4; k++) { const v = (t * 2.5 + k / 4) % 1; R.disco(Math.round(hx + 6 + v * 26), Math.round(hy - 4 - Math.sin(v * Math.PI) * 22), 1, hex('#6a4a30')); } }
  R.recorte(null);
  if (dentro) { const B = fondo6.resto(), D = R.buf; for (let x = hx - hw - 2; x <= hx + hw + 2; x++) { const d = Math.abs(x - hx) <= hw ? Math.sqrt(1 - ((x - hx) / (hw + 1)) ** 2) : 0, lab = hy + Math.round(5 * d); for (let y = lab + 1; y < 180; y++) { const c = B[y * 320 + x]; if (c !== HUECO) D[y * 320 + x] = c; } R.pset(x, lab, hex('#2e5428')); R.pset(x, lab + 1, hex('#6aa844')); } }
  // flores en primer término, que se mecen
  for (let k = 0; k < 7; k++) { const x = k < 4 ? 8 + k * 14 : 250 + (k - 4) * 22, y = 176 + (k & 1) * 2, m = Math.round(Math.sin(t * 2 + k) * 1); R.linea(x, y, x + m, y - 8, hex('#2e5428')); R.disco(x + m, y - 9, 2, [hex('#f4e040'), hex('#e85a6a'), hex('#f4f0f8')][k % 3]); R.pset(x + m, y - 9, hex('#e88a2a')); R.pset(x + 2, y - 4, hex('#4e8a34')); }
  // la chapa: sale brillando, Atom la mira, y la tira por encima del hombro
  if (saca || t > tira) {
    const v = tramo(t, tira, tira + 0.5); const cx = saca && t < tira ? a.mano[0] : Math.round(lerp(a.mano[0], a.mano[0] - 50, v)), cy = saca && t < tira ? a.mano[1] - 4 : Math.round(a.mano[1] - 4 - Math.sin(v * Math.PI) * 30 + v * 20);
    if (v < 1) { R.disco(cx, cy, 5, K); R.disco(cx, cy, 4, hex('#c8ccd8')); R.disco(cx, cy, 2, hex('#e83a3a')); R.pset(cx - 2, cy - 3, hex('#ffffff')); for (let k = 0; k < 12; k++) { const ang = k * Math.PI / 6; R.pset(cx + Math.round(Math.cos(ang) * 5), cy + Math.round(Math.sin(ang) * 5), hex('#8a8a94')); }
      if (t < tira) { const br = Math.floor(t * 8) % 2; R.pset(cx - 4 - br, cy - 4, hex('#ffffff')); R.pset(cx + 4 + br, cy - 4, hex('#ffffff')); R.pset(cx, cy - 6 - br, hex('#ffffff')); } }
    if (mira) R.icono('!', a.mano[0] + 8, a.mano[1] - 22, hex('#f8e08a'), K, 2);
  }
};

// ═══ 7 · EL BORDE DEL POZO: la pregunta ═══
const EDGE = 100;
const fondo7 = capa2(() => {
  cielo(EDGE, ['#2a1e4a', '#5a2a5a', '#a8485a', '#e07a4a', '#f8b060'], { sol: [58, 82, 10], halo: '#ffc880' });
}, () => {
  // la ciudad a contraluz con sus ventanas, alminar y depósitos; la avenida; la verja; el césped del borde de atrás
  for (let k = 0; k < 24; k++) { const x0 = k * 14 - 6, w = 9 + Math.floor(hs(k, 16) * 8), h = 12 + Math.floor(hs(k, 8) * 26), c = k % 2 ? hex('#34203e') : hex('#2a1a36');
    R.rect(x0, 76 - h, x0 + w, 76, c); R.rect(x0, 76 - h, x0 + w, 76 - h, hex('#5a3a5a'));
    for (let j = 0; j < Math.floor(h / 5); j++) for (let i = 0; i < Math.floor(w / 4); i++) if (hs(k * 5 + j, i, 7) > 0.58) R.pset(x0 + 2 + i * 4, 76 - h + 3 + j * 5, hex('#f8c860'));
    if (hs(k, 3) > 0.6) R.rect(x0 + 2, 76 - h - 4, x0 + 5, 76 - h - 1, c); }
  R.rect(176, 26, 178, 50, hex('#2a1a36')); R.disco(177, 26, 2, hex('#2a1a36')); R.rect(174, 34, 180, 35, hex('#2a1a36'));
  R.rect(0, 76, 319, 82, hex('#3a2a3a')); for (let x = 0; x < 320; x += 6) R.rect(x, 79, x + 2, 79, hex('#6a5a50'));
  for (let x = 0; x < 320; x += 5) R.rect(x, 70, x, 86, hex('#1a1424')); R.rect(0, 73, 319, 73, hex('#1a1424')); R.rect(0, 84, 319, 86, hex('#4a3a44'));
  palmera(250, 88, 46, 1); palmera(98, 88, 38, 2);
  for (let y = 86; y <= EDGE; y++) for (let x = 0; x < 320; x++) R.pset(x, y, tn(HX(['#24401e', '#2e5428', '#3a6a2a', '#4e8a34']), 1.2 + (y - 86) / 8 + (((x + (y >> 1) * 3) % 11) < 2 ? -0.4 : 0) + (hs(x >> 1, y, 1) - 0.5) * 0.6, x, y));
  for (let x = 0; x < 320; x++) { R.pset(x, EDGE, hex('#6aa844')); if (hs(x, 1) > 0.6) R.pset(x, EDGE - 1, hex('#7ab854')); }
  // la pared del pozo en corte: césped y raíces, tierra con piedras y un tubo cortado que gotea, la capa antigua
  for (let y = EDGE + 1; y < 140; y++) for (let x = 0; x < 320; x++) { const k = y < EDGE + 5 ? 0 : y < 118 + Math.round(Math.sin(x * 0.05) * 3) ? 1 : 2; R.pset(x, y, tn(HX(CAP[[1, 2, 4][k]]), 1 + (hs(x >> 1, y >> 1, k) - 0.5) * 1.4 + (k === 1 && hs(x >> 2, y >> 2, 9) > 0.86 ? 0.9 : 0), x, y)); }
  for (let k = 0; k < 10; k++) { let px = 12 + k * 32, py = EDGE + 2; for (let j = 0; j < 6; j++) { const nx = px + Math.round(Math.sin(k + j) * 2); R.linea(px, py, nx, py + 2, hex('#c8a070')); px = nx; py += 2; } }
  for (let k = 0; k < 14; k++) { const x = Math.floor(hs(k, 21) * 300) + 10, y = 120 + Math.floor(hs(k, 22) * 16); R.disco(x, y, 2, hex('#9a8a72')); R.pset(x - 1, y - 1, hex('#c8b898')); }
  R.disco(268, 112, 4, K); R.disco(268, 112, 3, hex('#7a8a94')); R.disco(268, 112, 1, hex('#1a1a1a'));
  // el apuntalamiento: tablones y riostras; banderines de obra
  for (const x of [52, 282]) { R.rect(x, EDGE - 4, x + 5, 140, K); R.rect(x + 1, EDGE - 4, x + 4, 140, hex('#9a6a3a')); R.rect(x + 1, EDGE - 4, x + 1, 140, hex('#c8944a')); }
  R.rect(57, 112, 282, 115, K); R.rect(57, 113, 282, 114, hex('#8a5a30')); R.rect(57, 113, 282, 113, hex('#b8844a'));
  for (let x = 0; x < 320; x++) { const y = EDGE + 6 + Math.round(Math.sin((x % 64) / 64 * Math.PI) * 4); if (x % 64 > 2 && x % 64 < 62) R.pset(x, y, hex('#1a1424')); if (x % 12 === 6) R.poligono([[x - 2, y], [x + 2, y], [x, y + 4]], (x >> 3) % 2 ? hex('#e85a2a') : hex('#f4e040')); }
  // los cimientos al fondo, con el hueco
  sillares(0, 140, 319, 172, HX(['#3a3028', '#6a5a46', '#9a8668', '#c8b490']), 11, 26, 41);
  R.rect(140, 144, 184, 172, K); for (let y = 145; y < 172; y++) for (let x = 141; x < 184; x++) R.pset(x, y, tn(HX(['#0e0a10', '#1a1418', '#2a2026']), 0.6 + bz(x, y) * 0.4, x, y));
  // el borde de este lado, en primer término: el césped que cuelga sobre el pozo y dos postes de valla
  for (let x = 0; x < 320; x++) { const y0 = 172 + Math.round(Math.sin(x * 0.07) * 2 + (hs(x >> 2, 3) - 0.5) * 2); for (let y = y0; y < 180; y++) R.pset(x, y, y === y0 ? hex('#7ab854') : tn(HX(['#1e3418', '#2e5428', '#3a6a2a']), 1 + (y - y0) / 6 + (hs(x, y, 2) - 0.5) * 0.6, x, y)); if (hs(x, 8) > 0.7) { R.pset(x, y0 - 1, hex('#5a9a3a')); R.pset(x, y0 - 2, hex('#7ab854')); } }
  for (const x of [8, 306]) { R.rect(x, 140, x + 6, 179, K); R.rect(x + 1, 140, x + 5, 179, hex('#e8e8e0')); for (let y = 142; y < 180; y += 8) R.rect(x + 1, y, x + 5, y + 3, hex('#e85a2a')); }
});
const k7 = (t) => {
  R.copiar(fondo7.cielo());
  nubes(t, 26, 52, HX(['#5a2a5a', '#a8485a', '#e88a6a']), { n: 2, lejos: '#a8485a' });
  pajaros(t, 4, 48, hex('#1a1024'), { v: 6, x: 60 });
  pegar(fondo7.resto());
  const pre = dAt(34.39), cam = dAt(35.31), lee = dAt(36.77);
  // las farolas de la avenida se encienden una a una
  for (let k = 0; k < 5; k++) { const x = 30 + k * 64, on = t > K7 + 0.3 + k * 0.5; R.rect(x, 58, x, 76, hex('#1a1424')); R.rect(x - 2, 57, x + 2, 58, hex('#1a1424')); if (on) { R.disco(x, 60, 1, hex('#fff0b0')); luz(x, 64, 10, hex('#ffd890'), 0.35); } }
  // un tranvía pequeño que pasa por la avenida, por detrás de la verja
  const cx = Math.round(((t * 22) % 420) - 60); caja(cx, 75, cx + 28, 82, hex('#e0b440')); for (let k = 0; k < 4; k++) R.rect(cx + 3 + k * 6, 77, cx + 6 + k * 6, 79, hex('#f8e8a8')); R.linea(cx + 14, 75, cx + 18, 70, K);
  // el gotero del tubo cortado
  { const v = (t * 1.1) % 1; R.pset(268, Math.round(116 + v * 22), hex('#8ac0e8')); }
  // el farol que cuelga de su cuerda sobre los cimientos, con su luz que oscila
  const fx = 206 + Math.round(Math.sin(t * 1.6) * 2), fy = 136;
  R.linea(206, 114, fx, fy - 6, K); luz(fx, fy + 12, 74, hex('#ffcc70'), 0.4 + 0.04 * Math.sin(t * 11), 40);
  caja(fx - 3, fy - 5, fx + 3, fy + 4, hex('#3a3040')); R.rect(fx - 1, fy - 3, fx + 1, fy + 2, hex('#ffd060'));
  for (let k = 0; k < 6; k++) { const v = (t * 0.25 + k / 6) % 1; R.pset(Math.round(fx - 22 + k * 8 + Math.sin(t + k) * 3), Math.round(170 - v * 36), mez(hex('#fff0c0'), hex('#6a5a46'), v)); }
  // dos niños que se van a casa por el césped de atrás con la pelota
  const ni = tramo(t, K7, K7 + 6); act(EL.ninoParqueAM, Math.round(lerp(236, 300, ni)), EDGE - 6, t, { dir: 1, anda: true }); act(EL.ninaParqueAM, Math.round(lerp(256, 318, ni)), EDGE - 6, t, { dir: 1, anda: true }); pelota(lerp(256, 318, ni) - 4, EDGE - 9 - Math.abs(Math.sin(t * 6)) * 5);
  // Atom, de pie en el borde, mira abajo a los cimientos; sube la pregunta; se gira a cámara y saluda
  const ax = 128, gira = t > cam;
  sombra(ax + 10, EDGE, 11, 0.4);
  AT.atom(R, ax, EDGE, t, { s: 2, dir: gira ? 1 : -1, pose: t > lee ? 'saluda' : gira ? 'quieto' : t > pre - 0.4 ? 'piensa' : 'senala', cara: gira ? 'sonrisa' : t > pre - 0.4 ? 'normal' : 'sorpresa', habla: voz(t) });
  const q = tramo(t, pre, pre + 0.6); if (q > 0 && t < lee + 0.3) R.icono('?', ax + 24, Math.round(lerp(EDGE - 34, EDGE - 50, q)), hex('#f8e08a'), K, 3);
};

const efectos = [[cAt(1.06), 'pajaros'], [cAt(2.95), 'boing'], [cAt(4.14), 'pasos'], [cAt(9.22), 'whoosh'], [cAt(9.6), 'brillo'], [cAt(13.04), 'caballo' ], [cAt(15.56), 'brillo'], [cAt(17.56), 'brillo'], [cAt(19.84), 'whoosh'], [cAt(23.8), 'palmada'], [cAt(25.1), 'carro'], [cAt(27.04), 'pasos'], [dAt(30.2), 'chof'], [dAt(31.75), 'brillo'], [dAt(32.3), 'boing'], [dAt(34.39), 'pop'], [dAt(36.77), 'campana']];
T.rodar(E, R, [[0, k1], [K2, k2], [K3, k3], [K4, k4], [K5, k5], [K6, k6], [K7, k7]], { efectos: efectos.filter(([, n]) => n !== 'caballo'), año: 2026 });
''')
