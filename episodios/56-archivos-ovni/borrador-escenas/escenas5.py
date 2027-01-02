E = {}

# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
E['uf-sensores'] = ('Lo que ven hoy los sensores', '''// UF-SENSORES (frases 19–20), 2025, cartela «2025». Ocho planos:
// 1. INSERTO: la panza del dron militar de cerca, sobre el desierto que corre allá abajo; la bola del sensor gira hacia
//    nosotros y destella en «sensors»;  2. el desierto de Oriente Medio al atardecer (fondo local): el dron cruza el
//    cielo, una camioneta levanta polvo, una caravana de camellos, el pueblo y el palmeral; corta en «in»;
// 3. G2: la pantalla infrarroja llena el cuadro; la mano del operador en el mando; en «six» entran las seis esferas
//    blancas y la caja de la mira se engancha al grupo; corta en «a» (U.S.);
// 4. INSERTO: el informe en su tablilla sobre la consola; la mano con el lápiz dibuja el zigzag («again and again»), las
//    seis bolitas («reported») y una flecha larga con rayas de velocidad («estimated … moving»); corta en «direction»;
// 5. G1: la estación de tierra; en la pantalla las esferas salen disparadas; el operador se inclina y la piloto señala;
//    corta en «at»;  6. la duna al anochecer (fondo local): Atom se pone las gafas térmicas en «infrared» y en «heat» todo
//    pasa a grises: el camello brilla tibio y la nariz de Atom, blanca; Atom se toca la nariz;
// 7. INSERTO: lo que ven las gafas (dos círculos): un reactor cruza y su motor brilla como una brasa en «glows»; un globo
//    sube y en «vanish» casi desaparece contra el cielo gris;  8. H2: la sala del AARO, el vídeo gris con las seis manchas
//    en la pantalla grande; el analista se acerca; Atom, sobre la mesa con las gafas en la mano, se encoge de hombros y
//    sale un «?» en «hard to read».''', r'''
const a = (f) => en('esferas', f), b = (f) => en('infrarrojo', f);
// cortes y golpes (fracción de la frase en la palabra inglesa: linea.json)
const P2 = a(0.1936), P3 = a(0.375), P4 = a(0.6354), P5 = a(0.849), P6 = b(0), P7 = b(0.3079), P8 = b(0.66);
const SENSORS = a(0.033), DESERT = a(0.2986), SIX = a(0.4957), SPHERES = a(0.5417), CHANGING = a(0.619);
const REPORTED = a(0.7569), ESTIMATED = a(0.7951), MOVING = a(0.8377), N480 = a(0.8672), HOUR = a(0.9774);
const INFRARED = b(0.0067), LIGHT = b(0.1173), HEAT = b(0.1846), SCREEN = b(0.2663), GLOWS = b(0.328), EMBER = b(0.3939);
const BALLOON = b(0.4436), VANISH = b(0.5216), GRAY = b(0.8419), HARD = b(0.9306);
const h = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const bay = (x, y) => (BY[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
const mez = (c1, c2, u) => { const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * u) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * u) << 8) | Math.round(r1 + ((c2 & 255) - r1) * u)) >>> 0; };
const gris = (v) => { v = Math.max(0, Math.min(255, Math.round(v))); return (0xff000000 | (v << 16) | (v << 8) | v) >>> 0; };
const lum = (c) => ((c & 255) * 0.3 + ((c >>> 8) & 255) * 0.59 + ((c >>> 16) & 255) * 0.11);
const pal = (v, P) => { v = Math.max(0, Math.min(P.length - 1.001, v)); return P[Math.floor(v)]; };
const tramado = (x, y, v, P) => { v = Math.max(0, Math.min(P.length - 1.001, v)); const i = Math.floor(v); return v - i > bay(x, y) ? P[i + 1] : P[i]; };
const vedado = (x, y) => (x >= 272 && y <= 48) || (y <= 22 && x >= 16 && x <= 174);   // la zona de Atom y la barra del año
const fijo = {};
const capa = (k, f) => { if (!fijo[k]) { const buf = R.nuevo(); const prev = R.usar(buf); f(); R.usar(prev); fijo[k] = buf; } R.copiar(fijo[k]); };

// ── paletas ──
const CIELO = ['#18163a', '#201c48', '#2c2456', '#3a2c62', '#4c326c', '#623a72', '#7c4474', '#984e70', '#b45a68', '#cc6a5c', '#e08254', '#ec9e56', '#f4ba66', '#f8d27e'].map(hex);
const ARENA = ['#8a5a4e', '#9e6a56', '#b07a5e', '#c08a64', '#cc986a', '#d6a670', '#e0b47a', '#e8c288', '#f0d29c'].map(hex);
const K = hex('#1a1a22');

// ── el cielo del atardecer, tramado, con el sol y su halo ──
const cieloFijo = (y1, sx, sy, sube = 0) => {
  for (let y = 0; y <= y1; y++) for (let x = 0; x < 320; x++) {
    const d = Math.hypot(x - sx, (y - sy) * 1.6), halo = Math.max(0, 1 - d / 120);
    R.pset(x, y, tramado(x, y, (y / y1) * (CIELO.length - 1) * (1 - sube) + halo * halo * 3.2 + sube * 2, CIELO));
  }
};
// nubes: tres capas a tres velocidades (los cirros arriba, los altocúmulos con el vientre naranja, las bajas moradas)
const NUBES = [
  { y: [26, 40], v: 0.7, n: 4, w: [38, 70], g: 3, col: ['#7a5a8a', '#a07a9a', '#d0a0a8'] },
  { y: [44, 66], v: 1.8, n: 4, w: [26, 44], g: 6, col: ['#6a4072', '#b86a72', '#f0a26a'] },
  { y: [72, 92], v: 3.4, n: 3, w: [30, 52], g: 5, col: ['#4a2e5a', '#6e4268', '#a2626a'] },
];
const nubes = (t, ymax = 200, hacia = 1, dx0 = 0) => {
  for (const [li, L] of NUBES.entries()) for (let k = 0; k < L.n; k++) {
    const w = L.w[0] + h(k, li, 3) * (L.w[1] - L.w[0]), cy = Math.round(L.y[0] + h(k, li, 4) * (L.y[1] - L.y[0]));
    if (cy > ymax) continue;
    const span = 320 + w * 2, cx = Math.round((((k * 97 + li * 53 + hacia * t * L.v + dx0) % span) + span) % span - w);
    for (let y = cy - L.g; y <= cy + L.g; y++) for (let x = Math.round(cx - w / 2); x <= cx + w / 2; x++) {
      if (x < 0 || x > 319 || vedado(x, y) || y > ymax) continue;
      const u = (x - cx) / (w / 2), vv = (y - cy) / L.g, bulto = 1 - u * u - vv * vv * (vv < 0 ? 1.3 : 2.2) + (h(x >> 2, y >> 1, k + li * 7) - 0.5) * 0.5;
      if (bulto < 0.05 || (bulto < 0.25 && bay(x, y) > bulto * 4)) continue;
      R.pset(x, y, pal(vv > 0.35 ? 2 : vv < -0.2 ? 0 : 1, L.col.map(hex)));
    }
  }
};
const pajaros = (t, n, y0, v, x0 = 0) => { for (let k = 0; k < n; k++) {
  const x = Math.round(((x0 + k * 11 + t * v) % 400 + 400) % 400 - 40), y = Math.round(y0 + Math.sin(k * 2.1) * 5 + Math.sin(t * 1.3 + k) * 1.5), f = Math.floor(t * 6 + k) % 2;
  if (x < 0 || x > 316 || vedado(x, y)) continue; const c = hex('#2a1a2e'); R.pset(x, y, c); R.pset(x - 1, y - f, c); R.pset(x + 1, y - f, c); R.pset(x - 2, y - 1 + f, c); R.pset(x + 2, y - 1 + f, c); } };

// ── el dron (de lado, el morro a la derecha): x el centro del fuselaje, y su eje; s la escala; o.giro: hacia dónde mira
// el cristal de la bola (0, a nosotros; ±π/2, de lado); o.destello 0–1; o.rt el radio de la bola
const DR = { k: hex('#1a1e24'), d: hex('#3e4650'), s: hex('#6e7884'), b: hex('#9aa4b0'), l: hex('#c4ccd6'), w: hex('#e8eef4'), cr: hex('#10141a'), az: hex('#3a5a8a'), rojo: hex('#f04a3a'), verde: hex('#5af08a'), amar: hex('#f0d070') };
const dron = (x, y, t, s, o = {}) => {
  const L = 32 * s, P = (pts) => pts.map(([u, v]) => [Math.round(x + u * s), Math.round(y + v * s)]);
  const sol = o.sol ?? hex('#f0a060');
  // el ala del otro lado y el timón de arriba, por detrás
  R.poligono(P([[-5, -1], [6, -1], [-5, -9], [-10, -9]]), DR.d); R.linea(Math.round(x - 10 * s), Math.round(y - 9 * s), Math.round(x - 5 * s), Math.round(y - 9 * s), DR.s);
  R.poligono(P([[-27, -1], [-22, -1], [-29, -10], [-32, -10]]), DR.s); R.linea(Math.round(x - 32 * s), Math.round(y - 10 * s), Math.round(x - 29 * s), Math.round(y - 10 * s), DR.l);
  // el fuselaje, columna a columna: cola fina, lomo, la joroba del morro con la antena del satélite
  const topF = (u) => u < 0.1 ? 1.4 + u * 14 : u < 0.6 ? 2.8 : u < 0.86 ? 2.8 + (u - 0.6) / 0.26 * 3.4 : 6.2 - ((u - 0.86) / 0.14) ** 2 * 5.6;
  const botF = (u) => u < 0.1 ? 1.1 + u * 13 : u < 0.9 ? 2.4 : 2.4 - ((u - 0.9) / 0.1) ** 2 * 2.3;
  for (let i = -Math.round(L); i <= Math.round(L); i++) {
    const u = (i + L) / (2 * L), y0 = Math.round(y - topF(u) * s), y1 = Math.round(y + botF(u) * s), xx = Math.round(x + i);
    for (let yy = y0; yy <= y1; yy++) {
      const f = (yy - y0) / Math.max(1, y1 - y0), borde = yy === y0 || yy === y1 || i === -Math.round(L) || i === Math.round(L);
      let c = borde ? DR.k : f < 0.14 ? DR.w : f < 0.42 ? DR.l : f < 0.72 ? DR.b : f < 0.88 ? DR.s : mez(DR.s, sol, 0.35);
      if (!borde && s >= 2 && [0.3, 0.52, 0.74, 0.9].some((p) => Math.abs(u - p) < 0.5 / L)) c = mez(c, DR.d, 0.55);   // juntas
      if (!borde && s >= 2 && Math.abs(f - 0.3) < 0.5 / (y1 - y0) && (i & 3) === 0) c = DR.s;   // remaches
      R.pset(xx, yy, c);
    }
  }
  if (s >= 2) {   // la trampilla, la antena de pala y la toma de aire
    const tx = Math.round(x - 6 * s), ty = Math.round(y - 1 * s); R.rect(tx, ty, tx + Math.round(5 * s), ty + Math.round(1.6 * s), DR.s); R.rect(tx, ty, tx + Math.round(5 * s), ty, DR.d);
    R.poligono(P([[2, -2.8], [3, -2.8], [1.5, -5], [1, -5]]), DR.d);
    R.rect(Math.round(x - 20 * s), Math.round(y - 2 * s), Math.round(x - 16 * s), Math.round(y - 1.2 * s), DR.k);
  }
  // el ala de este lado y el timón de abajo, por delante
  R.poligono(P([[-6, 1], [5, 1], [-14, 12], [-20, 12]]), DR.b); R.linea(Math.round(x + 5 * s), Math.round(y + 1 * s), Math.round(x - 14 * s), Math.round(y + 12 * s), DR.l);
  R.linea(Math.round(x - 6 * s), Math.round(y + 1 * s), Math.round(x - 20 * s), Math.round(y + 12 * s), DR.s); R.linea(Math.round(x - 20 * s), Math.round(y + 12 * s), Math.round(x - 14 * s), Math.round(y + 12 * s), DR.k);
  R.poligono(P([[-27, 1], [-23, 1], [-30, 8], [-32, 8]]), DR.b);
  // la hélice de atrás (empujadora), borrosa
  const hx = Math.round(x - L - 2); for (let yy = Math.round(y - 7 * s); yy <= Math.round(y + 7 * s); yy++) if ((yy + Math.floor(t * 30)) % 3 !== 0) R.pset(hx, yy, (yy & 1) ? DR.l : DR.s);
  R.disco(hx + 1, Math.round(y), Math.max(1, Math.round(0.9 * s)), DR.d);
  // las luces de navegación
  if (Math.floor(t * 1.6) % 2) R.pset(Math.round(x - 10 * s), Math.round(y - 9 * s) - 1, DR.rojo);
  if ((t % 1.3) < 0.12) { const lx = Math.round(x - 32 * s), ly = Math.round(y - 10 * s) - 1; R.pset(lx, ly, DR.w); R.pset(lx - 1, ly, DR.w); R.pset(lx + 1, ly, DR.w); R.pset(lx, ly - 1, DR.w); }
  // la bola del sensor bajo el morro, con su ventana que gira
  const rt = o.rt ?? 2.6 * s, bx = Math.round(x + 0.66 * L), by = Math.round(y + 2.4 * s + rt + 1);
  R.rect(bx - Math.round(rt * 0.35), Math.round(y + 2 * s), bx + Math.round(rt * 0.35), by - Math.round(rt * 0.8), DR.s);
  R.rect(bx - Math.round(rt * 0.35), Math.round(y + 2 * s), bx - Math.round(rt * 0.35), by - Math.round(rt * 0.8), DR.k); R.rect(bx + Math.round(rt * 0.35), Math.round(y + 2 * s), bx + Math.round(rt * 0.35), by - Math.round(rt * 0.8), DR.k);
  const R2 = Math.round(rt);
  for (let yy = -R2 - 1; yy <= R2 + 1; yy++) for (let xx = -R2 - 1; xx <= R2 + 1; xx++) {
    const d = Math.hypot(xx, yy); if (d > rt + 0.6) continue;
    const luz = (-xx * 0.5 - yy * 0.7) / rt;
    R.pset(bx + xx, by + yy, d > rt - 0.6 ? DR.k : luz > 0.45 ? DR.w : luz > 0.05 ? DR.l : luz > -0.4 ? DR.b : DR.s);
  }
  const g = o.giro ?? 0.6, cg = Math.cos(g);
  if (cg > -0.1) {
    const ox = Math.round(Math.sin(g) * rt * 0.55), ww = Math.max(1, rt * 0.62 * Math.max(0.15, cg)), hh = rt * 0.62;
    for (let yy = -Math.round(hh); yy <= Math.round(hh); yy++) for (let xx = -Math.round(ww); xx <= Math.round(ww); xx++) {
      const e = (xx / ww) ** 2 + (yy / hh) ** 2; if (e > 1.05) continue;
      R.pset(bx + ox + xx, by + 1 + yy, e > 0.7 ? DR.k : (xx + yy < -ww * 0.3) ? DR.az : DR.cr);
    }
    if (rt >= 6) { R.disco(bx + ox - Math.round(ww * 0.25), by + 1, Math.max(1, Math.round(rt * 0.22 * Math.max(0.3, cg))), hex('#2a3a5a')); R.pset(bx + ox - Math.round(ww * 0.35), by, DR.w); R.pset(bx + ox + Math.round(ww * 0.45), by + Math.round(hh * 0.5), hex('#5a2a6a')); }
    const de = o.destello ?? 0;
    if (de > 0) { const cx = bx + ox - Math.round(ww * 0.3), cy = by - 1, l = Math.round(de * (rt * 0.9 + 3));
      R.linea(cx - l, cy, cx + l, cy, DR.w); R.linea(cx, cy - l, cx, cy + l, DR.w); R.linea(cx - Math.round(l / 2), cy - Math.round(l / 2), cx + Math.round(l / 2), cy + Math.round(l / 2), DR.amar); R.disco(cx, cy, Math.max(1, Math.round(de * 2)), DR.w); }
  }
  return { bola: [bx, by] };
};

// ── los camellos, la camioneta y la gente lejana ──
const CAMELLO = ['...kk.............', '..kHHk............', '.kHHHk............', '..kkHk......kkk...', '....kHk....kHHHk..', '....kHHk..kHHHHHk.', '.....kHHkkHHHHHHHk', '.....kHHHHHHHHHHHk', '......kHHHHHHHHHkk', '......kHHkkkkHHk.k', '......kHk...kHk...', '......kHk...kHk...', '......kHk...kHk...', '......kkk...kkk...'];
const camello = (x, suelo, t, o = {}) => {
  const dir = o.dir ?? -1, sent = o.sentado, P0 = o.pal ?? { k: hex('#3a2418'), H: hex('#c08a5a'), L: hex('#e0b07a') }, pasoF = o.anda ? Math.floor(t * 4 + x) % 2 : 0;
  const filas = sent ? CAMELLO.slice(0, 10) : CAMELLO, y0 = Math.round(suelo - filas.length - (sent ? 2 : 0)), mastica = sent && Math.floor(t * 3) % 2;
  R.rect(Math.round(x) + 3, Math.round(suelo), Math.round(x) + 16, Math.round(suelo), hex('#6a4030'));   // la sombra
  filas.forEach((f, j) => { for (let i = 0; i < f.length; i++) { const ch = f[i]; if (ch === '.') continue;
    let ii = i; if (o.anda && j >= 10) ii = i + ((i < 9) === (pasoF === 0) ? 1 : -1);
    const xx = dir < 0 ? Math.round(x) + ii : Math.round(x) + 17 - ii, yy = y0 + j + (mastica && j <= 3 && i <= 4 ? 1 : 0);
    R.pset(xx, yy, ch === 'k' ? P0.k : (j < 7 && i > 8 && j > 3) || i < 4 ? P0.L : P0.H); } });
  if (sent) { const yb = y0 + 10; R.rect(Math.round(x) + 5, yb, Math.round(x) + 16, yb + 1, P0.H); R.rect(Math.round(x) + 4, yb + 2, Math.round(x) + 17, yb + 2, P0.k); R.rect(Math.round(x) + 3, yb + 1, Math.round(x) + 4, yb + 1, P0.H); }
  // la cola que espanta moscas
  if (Math.floor(t * 1.3 + x) % 3 === 0) { const tx = dir < 0 ? Math.round(x) + 18 : Math.round(x) - 1; R.pset(tx, y0 + 9, P0.k); R.pset(tx, y0 + 10, P0.k); }
};
const persona = (x, suelo, t, col = '#e8e0d0', anda = true) => { const f = anda ? Math.floor(t * 4 + x) % 2 : 0, X = Math.round(x), Y = Math.round(suelo);
  R.rect(X, Y - 7, X + 2, Y - 2, hex(col)); R.rect(X, Y - 7, X, Y - 2, hex('#a89880')); R.pset(X + 1, Y - 8, hex('#8a5a3a')); R.rect(X, Y - 9, X + 2, Y - 9, hex('#f0f0f0'));
  R.pset(X + f, Y - 1, hex('#4a3a30')); R.pset(X + 2 - f, Y - 1, hex('#4a3a30')); R.pset(X + 3, Y - 5, hex('#6a4a30')); R.pset(X + 4, Y - 4 - f, hex('#6a4a30')); };
const PICK = ['....kkkkk.......', '...kWWWWk.......', 'kkkkCCCCkkkkkkkk', 'kCCCCCCCCLLLLCCk', 'kSSSSSSSSSSSSSSk', 'kkkOOkkkkkkOOkkk', '...kk......kk...'];
const camioneta = (x, y, t) => PICK.forEach((f, j) => { for (let i = 0; i < 16; i++) { const ch = f[i]; if (ch === '.') continue;
  R.pset(Math.round(x) + i, Math.round(y) + j, { k: hex('#22202a'), W: hex('#8ab0c8'), C: hex('#e8e2d4'), L: hex('#c8c0b0'), S: hex('#a09888'), O: Math.floor(t * 8) % 2 ? hex('#3a3a3a') : hex('#5a5a5a') }[ch]); } });

// ── EL DESIERTO DE ORIENTE MEDIO al atardecer (fondo local, dos vistas): 'lejos' (la llanura con el pueblo, el palmeral,
// la carretera y las mesetas; para el dron) y 'duna' (a ras de la arena: la cresta de una duna grande, la acacia)
const montes = (x, base, amp, k) => base - amp * (0.55 + 0.25 * Math.sin(x * 0.031 + k) + 0.15 * Math.sin(x * 0.083 + k * 2) + 0.1 * h(x >> 2, k, 9));
const lejosFijo = () => {
  cieloFijo(112, 66, 106);
  R.disco(66, 106, 9, hex('#ffd890')); R.disco(66, 106, 7, hex('#ffecb0')); R.disco(65, 105, 4, hex('#fff8dc'));
  // la sierra lejana, lila, con las caras que miran al sol encendidas
  for (let x = 0; x < 320; x++) { const yr = Math.round(montes(x, 112, 16, 1)), yl = montes(x - 1, 112, 16, 1);
    for (let y = yr; y <= 113; y++) { const neb = (y - yr) / 14; R.pset(x, y, y === yr ? (yl > yr ? hex('#b07484') : hex('#6a4a72')) : tramado(x, y, 1 + neb * 2 + (yl > yr && y - yr < 4 ? -1 : 0), [hex('#5e4268'), hex('#7a5478'), hex('#94627c'), hex('#b07478')])); } }
  // las mesetas de la derecha, con sus estratos
  for (let x = 196; x < 320; x++) { const top = x < 206 ? 104 + (206 - x) * 0.9 : x > 300 ? 104 + (x - 300) * 1.1 : 104 + Math.round(h(x >> 3, 2) * 1.5);
    for (let y = Math.round(top); y <= 114; y++) R.pset(x, y, y === Math.round(top) ? hex('#c27a6e') : (y - Math.round(top)) % 3 === 0 ? hex('#5a3a52') : x < 206 ? hex('#7a4a5e') : hex('#6a4458')); }
  // la llanura de arena, con dunas que se repiten cada vez más grandes, el rizado del viento y las sombras
  for (let y = 112; y < 180; y++) for (let x = 0; x < 320; x++) {
    const prof = (y - 112) / 68, onda = Math.sin(x * (0.06 - prof * 0.035) + y * (0.2 - prof * 0.1) + 0.9 * Math.sin(x * 0.013 + y * 0.05));
    let v = 1.2 + prof * 5.2 + (onda > 0.55 ? 1.3 * prof + 0.4 : onda < -0.6 ? -1.4 * prof - 0.3 : 0);
    if (prof > 0.45 && ((x + 2 * y) % 6 === 0)) v -= 0.6;
    if (h(x, y, 5) > 0.985) v -= 1.5;
    R.pset(x, y, tramado(x, y, v, ARENA));
  }
  // los campos circulares del regadío (verde oscuro) y las huertas junto al palmeral
  for (const [cx, cy, r] of [[246, 128, 10], [276, 132, 12], [300, 124, 8]]) for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r * 2; x <= cx + r * 2; x++) {
    const d = Math.hypot((x - cx) / 2, (y - cy) * 1.4); if (d > r) continue; R.pset(x, y, d > r - 0.8 ? hex('#4a5a2e') : ((x + y) % 3 === 0 ? hex('#5a7a34') : hex('#6a8a3a'))); }
  for (let y = 118; y < 124; y++) for (let x = 112; x < 176; x++) if ((x >> 3) % 2 === (y >> 1) % 2) R.pset(x, y, (x + y) % 2 ? hex('#6a7a38') : hex('#8a8a44'));
  // la carretera que viene del primer término y se va hacia el pueblo, con la raya del centro
  for (let x = 0; x <= 178; x++) { const u = (178 - x) / 178, yc = 121 + 50 * u ** 1.6, w = 1 + 7 * u;
    for (let y = Math.round(yc - w / 2); y <= Math.round(yc + w / 2); y++) R.pset(x, y, Math.abs(y - yc) > w / 2 - 0.8 ? hex('#4a3a3a') : h(x, y, 8) > 0.9 ? hex('#7a6460') : hex('#6a5452'));
    if (w > 3 && (x % 9) < 4) R.pset(x, Math.round(yc), hex('#e8d8a0')); }
  // postes del teléfono a lo largo de la carretera, con su cable
  let ant = null; for (const x of [18, 52, 82, 108, 130, 148]) { const u = (178 - x) / 178, yb = Math.round(121 + 50 * u ** 1.6 - 4 - 6 * u), alto = Math.round(4 + 14 * u);
    R.rect(x, yb - alto, x, yb, hex('#4a3428')); R.rect(x - 1, yb - alto + 1, x + 1, yb - alto + 1, hex('#4a3428'));
    if (ant) R.linea(ant[0], ant[1], x, yb - alto + 1, hex('#3a2a2a')); ant = [x, yb - alto + 1]; }
  // EL PUEBLO de azoteas: casas de adobe con su cara al sol, ventanas, puertas, parapetos, el depósito de agua y antenas
  const casas = [[180, 10, 8], [191, 8, 11], [200, 12, 7], [213, 9, 9], [223, 14, 6], [238, 8, 10], [247, 12, 8], [186, 7, 5], [230, 7, 4]];
  for (const [x0, w, hc] of casas) { const yb = 123, yt = yb - hc;
    R.rect(x0, yt, x0 + w, yb, hex('#dcc09a')); R.rect(x0, yt, x0 + 1, yb, hex('#f2dab2')); R.rect(x0 + w - 2, yt, x0 + w, yb, hex('#a8866a'));
    R.rect(x0, yt - 1, x0 + w, yt - 1, hex('#f8e4c0')); R.rect(x0 + w + 1, yt + 1, x0 + w + 3, yb, hex('#9a7a68'));
    for (let wx = x0 + 2; wx < x0 + w - 2; wx += 4) R.rect(wx, yt + 2, wx, yt + 3, hex('#3a2a2a'));
    if (w > 9) R.rect(x0 + 4, yb - 3, x0 + 5, yb, hex('#5a3a2a')); }
  R.rect(232, 100, 240, 106, hex('#b8a088')); R.rect(232, 100, 240, 100, hex('#e0c8a8')); R.rect(233, 107, 233, 117, hex('#5a4a40')); R.rect(239, 107, 239, 117, hex('#5a4a40')); R.linea(233, 112, 239, 107, hex('#5a4a40'));
  R.linea(196, 112, 196, 104, hex('#3a3a3a')); R.linea(194, 106, 198, 106, hex('#3a3a3a')); R.linea(218, 114, 218, 106, hex('#3a3a3a')); R.disco(252, 113, 2, hex('#e8e8e8')); R.pset(253, 112, hex('#8a8a8a'));
  // rocas y matas secas del primer término
  for (let k = 0; k < 14; k++) { const x = Math.round(190 + h(k, 1, 21) * 128), y = Math.round(150 + h(k, 2, 21) * 28);
    if (k % 2) { R.disco(x, y, 2, hex('#7a5a4a')); R.pset(x - 1, y - 1, hex('#c89a7a')); R.rect(x - 2, y + 2, x + 3, y + 2, hex('#a8704e')); }
    else for (let j = 0; j < 5; j++) R.linea(x, y, x - 3 + j * 1.5, y - 3 - (j % 2), hex('#6a5a3a')); }
};
const PALMERAS = [[118, 120, 12], [126, 121, 15], [136, 119, 11], [146, 122, 14], [158, 120, 12], [168, 121, 10], [176, 120, 9]];
const palmera = (x, yb, alto, t, k, P0) => {
  const sx = Math.round(Math.sin(t * 1.1 + k) * 1.2), top = [x + 2 + sx, yb - alto];
  R.linea(x, yb, top[0], top[1], P0.tronco); R.linea(x + 1, yb, top[0] + 1, top[1], P0.troncoS);
  for (let j = 0; j < 6; j++) { const ang = -Math.PI / 2 + (j - 2.5) * 0.6 + Math.sin(t * 1.4 + k + j) * 0.08, l = 5 + (j % 2) * 2;
    const ex = top[0] + Math.cos(ang) * l, ey = top[1] + Math.sin(ang) * l * 0.6 + 2.5; R.linea(top[0], top[1], Math.round(ex), Math.round(ey), j < 3 ? P0.hoja : P0.hojaS); R.pset(Math.round(ex), Math.round(ey) + 1, P0.hojaS); }
};
const PALMA = { tronco: hex('#6a4a30'), troncoS: hex('#4a3020'), hoja: hex('#5a8a3a'), hojaS: hex('#2e5a2a') };
const lejosVivo = (t, o = {}) => {
  nubes(t, 100, -1);
  pajaros(t, 4, 82, 9, 30);
  // el temblor del calor sobre la llanura: las filas del horizonte se desplazan un píxel
  for (let y = 111; y < 118; y++) { const d = Math.round(Math.sin(t * 7 + y * 1.7) * 0.8); if (!d) continue; const fila = []; for (let x = 0; x < 320; x++) fila.push(R.pget(x, y)); for (let x = 0; x < 320; x++) R.pset(x, y, fila[Math.min(319, Math.max(0, x + d))]); }
  PALMERAS.forEach(([x, yb, al], k) => palmera(x, yb, al, t, k, PALMA));
  // el humo de una chimenea del pueblo y las ventanas que se encienden
  for (let k = 0; k < 6; k++) { const u = ((t * 0.35 + k / 6) % 1), x = Math.round(206 + u * 6 + Math.sin(t + k) * 1), y = Math.round(114 - u * 18);
    if (bay(x, y) < 1 - u) R.pset(x, y, hex('#d8c8c8')); if (u < 0.5) R.pset(x + 1, y, hex('#b8a8b0')); }
  for (const [x, y, f] of [[183, 117, 0.4], [204, 118, 1.3], [215, 116, 2.1], [249, 117, 0.9], [241, 115, 3.0]]) if ((t + f) % 4 < 3) R.pset(x, y, hex('#ffd870'));
  // la caravana de camellos con el pastor, hacia la izquierda, y una cabra
  const cx = 262 - t * 3.2; [0, 21, 42].forEach((dx, k) => camello(cx + dx, 141 + k, t, { anda: true, dir: -1 })); persona(cx - 6, 142, t, '#e8e0d0');
  // la camioneta que se aleja por la carretera levantando polvo
  const u = tramo(t, o.camion0 ?? 0, (o.camion0 ?? 0) + 7), x = 26 + u * 120, yc = 121 + 50 * ((178 - x) / 178) ** 1.6;
  for (let k = 0; k < 18; k++) { const d = k * 2.2, px = Math.round(x - d - 2 + Math.sin(t * 3 + k) * 1.5), py = Math.round(yc - 3 - k * 0.35 - h(k, 1, 31) * 2), r = 1 + Math.floor(k / 6);
    if (bay(px, py) < 0.8 - k / 24) R.disco(px, py, r, k < 6 ? hex('#e8c89a') : hex('#d8b890')); }
  camioneta(x - 6, yc - 6, t);
};
const dunaFijo = () => {
  cieloFijo(124, 56, 132, 0.06);
  // las estrellas que ya salen, arriba
  for (let k = 0; k < 40; k++) { const x = Math.round(h(k, 1, 41) * 319), y = Math.round(h(k, 2, 41) * 50); if (!vedado(x, y)) R.pset(x, y, hex('#8a86b8')); }
  for (let x = 0; x < 320; x++) { const yr = Math.round(montes(x, 124, 12, 4));
    for (let y = yr; y <= 126; y++) R.pset(x, y, tramado(x, y, (y - yr) / 6, [hex('#4e3a60'), hex('#5e4468'), hex('#6e4e6c')])); }
  // la cresta de la duna grande: cara al resplandor (izquierda, encendida) y cara en sombra (derecha, morada)
  const cresta = (x) => x < 168 ? 140 + ((168 - x) / 168) ** 1.2 * 16 : 140 + ((x - 168) / 152) ** 1.3 * 12, arista = (y) => 168 - (y - 140) * 1.4;
  for (let y = 124; y < 180; y++) for (let x = 0; x < 320; x++) {
    const yc = 128 + Math.sin(x * 0.02) * 3 + (x > 200 ? (x - 200) * 0.02 : 0);
    if (y < yc) continue;
    const lado = y > cresta(x) ? (x < arista(y) ? 'sombra' : 'luz') : 'lejos';
    let v;
    if (lado === 'lejos') v = 2.2 + (y - yc) / 12 + (Math.sin(x * 0.09 + y * 0.4) > 0.6 ? 0.8 : 0);
    else if (lado === 'luz') v = 4.6 + (y - 140) / 40 + (Math.sin(x * 0.15 + y * 0.55 + Math.sin(x * 0.03)) > 0.4 ? 1.2 : 0) - (h(x, y, 2) > 0.97 ? 1 : 0);
    else v = 1.4 + (y - 140) / 50 + (Math.sin(x * 0.16 - y * 0.45 + Math.sin(y * 0.07 + x * 0.01) * 2) > 0.3 ? 1.1 : 0) + (h(x, y, 6) > 0.96 ? -0.8 : 0) + (Math.sin(x * 0.05 + y * 0.12) > 0.85 ? 0.7 : 0);
    R.pset(x, y, tramado(x, y, v, ARENA));
  }
  for (let x = 0; x < 320; x++) { const y = Math.round(cresta(x)); R.pset(x, y, x < 168 ? hex('#c89a7a') : hex('#f6dcaa')); R.pset(x, y + 1, hex('#e8c28c')); }
  for (let y = 140; y < 180; y++) { const x = Math.round(arista(y)); R.pset(x, y, hex('#fae4b4')); R.pset(x + 1, y, hex('#f0d0a0')); R.pset(x - 1, y, hex('#8a5a48')); }
  // las huellas que suben por la duna hasta la cresta
  for (let k = 0; k < 9; k++) { const y = 178 - k * 3, x = Math.round(arista(y)) - 8 + (k % 2) * 5 - k; R.rect(x, y, x + 2, y + 1, hex('#a8785a')); R.pset(x, y - 1, hex('#f0cc94')); }
  // la acacia de copa plana a la izquierda, a contraluz
  R.linea(30, 132, 33, 116, hex('#3a2430')); R.linea(31, 132, 34, 116, hex('#2a1a24')); R.linea(33, 118, 26, 112, hex('#3a2430')); R.linea(33, 117, 41, 111, hex('#3a2430'));
  for (let x = 14; x <= 54; x++) for (let y = 104; y <= 112; y++) { const e = ((x - 34) / 20) ** 2 + ((y - 108) / 4.5) ** 2; if (e < 1 && h(x, y, 44) > e * 0.5) R.pset(x, y, y < 107 ? hex('#4a3a4a') : hex('#2e2232')); }
  // matas secas y piedras sobre la cara encendida
  for (let k = 0; k < 10; k++) { const x = Math.round(190 + h(k, 7, 51) * 125), y = Math.round(152 + h(k, 8, 51) * 24); for (let j = 0; j < 5; j++) R.linea(x, y, x - 3 + j * 1.5, y - 3 - (j % 2), hex('#7a5a3a')); R.pset(x, y + 1, hex('#a8784e')); }
};
const dunaVivo = (t) => {
  nubes(t, 110, -1, 140);
  pajaros(t, 3, 70, -7, 200);
  // la arena que el viento levanta de la cresta
  for (let k = 0; k < 22; k++) { const u = (t * 0.6 + k / 22) % 1, x0 = 40 + h(k, 3, 61) * 260, x = Math.round(x0 + u * 26), cr = x < 168 ? 140 + ((168 - Math.max(0, x)) / 168) ** 1.2 * 16 : 140 + ((x - 168) / 152) ** 1.3 * 12, y = Math.round(cr - u * 4 - Math.sin(u * 6 + k) * 1.5);
    if (u < 0.85 && x < 320) R.pset(x, y, hex('#f6dcaa')); }
  // el dron, muy alto y pequeño, que cruza
  dron(lerp(-30, 340, (t - P6) / 9), 48, t, 0.35, { rt: 1 });
};

// ── LA PANTALLA TÉRMICA de las gafas (inserto: dos círculos): cielo gris con nubes tibias, el reactor con los motores
// blancos como brasas y su estela caliente, y el globo que casi desaparece
const VIS = [[116, 94], [204, 94]], VR = 78;
const dentro = (x, y) => VIS.some(([cx, cy]) => (x - cx) ** 2 + (y - cy) ** 2 <= VR * VR);
const yLoma = (x) => 140 + 4 * Math.sin(x * 0.04) + 3 * Math.sin(x * 0.11 + 1) + 2 * Math.sin(x * 0.27);
const CASAS_T = [[64, 10, 6], [78, 8, 8], [90, 12, 5], [118, 9, 7], [130, 14, 6], [168, 8, 9], [180, 12, 6], [206, 10, 7], [222, 8, 5], [240, 12, 8]];
const termicoCielo = (t) => {
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    if (!dentro(x, y)) { const d = Math.min(...VIS.map(([cx, cy]) => Math.hypot(x - cx, y - cy))) - VR;
      R.pset(x, y, d < 2 ? hex('#3a3e44') : d < 4 ? hex('#22262a') : (x + y * 3) % 7 === 0 ? hex('#141618') : hex('#0c0e10')); continue; }
    let g = 58 + y * 0.16 + (h(x, y, Math.floor(t * 15)) - 0.5) * 9;
    // las nubes, algo más tibias que el cielo: dos capas que se mueven a distinta velocidad, con su borde claro
    const n1 = Math.sin(x * 0.032 + t * 0.5 + Math.sin(y * 0.07) * 1.8) + Math.sin(x * 0.014 - y * 0.06 + t * 0.2) + (h(x >> 3, y >> 2, 7) - 0.5) * 0.7;
    if (y < 132 && n1 > 0.7) g += (n1 < 0.8 ? 22 : 14) + (n1 - 0.7) * 10;
    const n2 = Math.sin(x * 0.05 - t * 0.9 + y * 0.02) + Math.sin(y * 0.2 + x * 0.01);
    if (y > 20 && y < 60 && n2 > 1.4) g += 8;
    const yl = yLoma(x);
    if (y >= yl) g = 98 + (y - yl) * 0.8 + (Math.sin(x * 0.3 + y) > 0.7 ? 8 : 0) + (h(x >> 1, y, 3) - 0.5) * 10;   // las lomas, tibias
    if (y >= 152) g = 126 + (y - 152) * 1.1 + (Math.sin(x * 0.22 + y * 0.12) > 0.7 ? 12 : 0) + (h(x >> 1, y, 4) - 0.5) * 14;   // la tierra, caliente
    R.pset(x, y, gris(g));
  }
  // el pueblo: azoteas calientes con ventanas frías, palmeras frías (oscuras), la carretera tibia y un coche con el motor
  for (const [x0, w, hc] of CASAS_T) { const yb = Math.round(yLoma(x0) + 14); R.rect(x0, yb - hc, x0 + w, yb, gris(178)); R.rect(x0, yb - hc, x0 + w, yb - hc, gris(222)); R.rect(x0 + w - 1, yb - hc, x0 + w, yb, gris(150));
    for (let wx = x0 + 2; wx < x0 + w - 1; wx += 3) R.pset(wx, yb - hc + 2, gris(96)); }
  for (const [x, yb] of [[104, 158], [112, 160], [154, 157], [196, 160], [258, 158]]) { R.linea(x, yb, x + 1, yb - 12, gris(70)); for (let j = 0; j < 5; j++) R.linea(x + 1, yb - 12, x + 1 + (j - 2) * 3, yb - 14 + Math.abs(j - 2), gris(62)); }
  for (let x = 40; x < 290; x++) { const y = Math.round(178 - (x - 40) * 0.1); R.pset(x, y, gris(176)); R.pset(x, y + 1, gris(160)); }
  const cx = Math.round(60 + ((t * 9) % 200)), cy = Math.round(178 - (cx - 40) * 0.1) - 3; R.rect(cx, cy, cx + 9, cy + 3, gris(150)); R.rect(cx + 7, cy + 1, cx + 9, cy + 3, gris(250)); R.rect(cx + 2, cy - 2, cx + 6, cy, gris(120));
  // la línea del barrido y la cruz del centro, sin cifras
  const fil = Math.floor((t * 40) % 180); for (let x = 0; x < 320; x++) if (dentro(x, fil)) R.pset(x, fil, gris(lum(R.pget(x, fil)) + 10));
  const [cx0, cy0] = [160, 94]; R.linea(cx0 - 8, cy0, cx0 - 3, cy0, gris(230)); R.linea(cx0 + 3, cy0, cx0 + 8, cy0, gris(230)); R.linea(cx0, cy0 - 8, cx0, cy0 - 3, gris(230)); R.linea(cx0, cy0 + 3, cx0, cy0 + 8, gris(230));
};
const reactor = (x, y, t, brasa, s = 1.7) => {
  // el avión de línea de lado: el fuselaje a la temperatura del aire (gris medio); los dos motores, blancos como brasas
  const S = (v) => Math.round(v * s), cuerpo = gris(126), luz = gris(150), osc = gris(98);
  R.poligono([[x - S(4), y], [x + S(6), y], [x - S(8), y + S(9)], [x - S(14), y + S(9)]].map(([a, b]) => [a, b]), gris(108));   // el ala del otro lado
  for (let i = -S(26); i <= S(26); i++) { const u = (i + S(26)) / S(52), top = (u > 0.9 ? 3 - (u - 0.9) * 22 : 3) * s, bot = (u > 0.92 ? 2 - (u - 0.92) * 20 : u < 0.08 ? 1 : 2) * s;
    for (let yy = Math.round(y - top); yy <= Math.round(y + bot); yy++) R.pset(x + i, yy, yy === Math.round(y - top) ? luz : yy >= Math.round(y + bot) - 1 ? osc : cuerpo); }
  for (let i = -S(18); i < S(20); i += 4) R.pset(x + i, y - S(1), gris(104));   // las ventanillas (frías)
  R.poligono([[x - S(26), y - S(2)], [x - S(20), y - S(2)], [x - S(26), y - S(12)], [x - S(29), y - S(12)]], cuerpo); R.linea(x - S(29), y - S(12), x - S(26), y - S(12), luz);
  R.poligono([[x - S(4), y + S(1)], [x + S(6), y + S(1)], [x - S(10), y + S(11)], [x - S(16), y + S(11)]], osc);
  for (const [ex, ey] of [[x - S(5), y + S(5)], [x + S(1), y + S(3)]]) {
    // la estela caliente: un penacho blanco que se enfría hacia gris y ondula
    for (let d = 0; d < 90; d++) { const yy = ey + Math.round(Math.sin(d * 0.22 + t * 6) * (d / 30)), g = 250 - d * (1.4 + (1 - brasa) * 0.8);
      for (const dy of [0, d > 20 ? 1 : 0, d > 45 ? -1 : 0]) if (h(d, yy + dy, Math.floor(t * 12)) < 1 - d / 100) R.pset(ex - S(4) - d, yy + dy, gris(Math.max(lum(R.pget(ex - S(4) - d, yy + dy)), g))); }
    R.rect(ex - S(4), ey - S(1), ex + S(2), ey + S(1), gris(84)); R.rect(ex - S(4), ey - S(1), ex + S(2), ey - S(1), gris(120));
    const late = 0.75 + 0.25 * Math.sin(t * 9);
    R.rect(ex - S(5), ey - S(1), ex - S(4), ey + S(1), gris(200 + 55 * late));
    if (brasa > 0) for (let r = 2; r <= 2 + Math.round(brasa * 7); r++) for (let a2 = 0; a2 < 6.28; a2 += 0.35) { const px = Math.round(ex - S(4) + Math.cos(a2) * r), py = Math.round(ey + Math.sin(a2) * r * 0.75); if (bay(px, py) < brasa * late * (1 - (r - 2) / 10)) R.pset(px, py, gris(r < 4 ? 255 : 225)); }
  }
};
const globoTermico = (x, y, t, u) => {
  // el globo de látex está a la temperatura del cielo: al principio se le ve el borde, el nudo y el cordel; luego se funde
  const fondo = 58 + y * 0.16, dif = 40 * (1 - u) + 3, cx = Math.round(x + Math.sin(t * 1.2) * 2), cy = Math.round(y);
  for (let yy = -13; yy <= 13; yy++) for (let xx = -11; xx <= 11; xx++) { const e = (xx / 10.5) ** 2 + ((yy + (yy > 0 ? yy * 0.15 : 0)) / 12.5) ** 2; if (e > 1) continue;
    const borde = e > 0.72; if (u > 0.85 && !borde && bay(cx + xx, cy + yy) > 0.2) continue;
    R.pset(cx + xx, cy + yy, gris(fondo + (borde ? dif : dif * 0.5) + (xx < -4 && yy < -4 && xx > -8 ? dif * 0.4 : 0))); }
  R.rect(cx - 1, cy + 13, cx + 1, cy + 14, gris(fondo + dif)); for (let k = 0; k < 22; k++) if (u < 0.7 || k % 2) R.pset(cx + Math.round(Math.sin(k * 0.5 + t * 2) * 2), cy + 15 + k, gris(fondo + dif * 0.8));
};

// ── el informe en su tablilla sobre la consola (inserto, de arriba) ──
const informeFijo = () => {
  // la consola gris verdosa, con el cepillado del metal, rayones y huellas de taza
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    let v = 2 + (h(x >> 5, y >> 3, 71) - 0.5) * 0.6 + (Math.sin(y * 1.7 + h(0, y, 72) * 6) > 0.85 ? 0.6 : 0) - x / 640;
    R.pset(x, y, tramado(x, y, v, [hex('#1e2428'), hex('#283036'), hex('#323c42'), hex('#3c474e'), hex('#4a565e')]));
  }
  for (let k = 0; k < 14; k++) { const x = Math.round(h(k, 1, 73) * 300), y = Math.round(h(k, 2, 73) * 170); R.linea(x, y, x + 6 + Math.round(h(k, 3, 73) * 14), y + Math.round(h(k, 4, 73) * 4) - 2, hex('#56626a')); }
  for (let a2 = 0; a2 < 6.28; a2 += 0.05) { const px = Math.round(272 + Math.cos(a2) * 13), py = Math.round(44 + Math.sin(a2) * 12); if (a2 % 1.2 < 0.9) R.pset(px, py, hex('#2a2420')); }
  // el teclado arriba a la izquierda (el canto, con teclas), fuera de la barra del año: empieza en y 24
  R.rect(0, 26, 70, 52, hex('#14181c')); R.rect(0, 26, 70, 26, hex('#4a545c'));
  for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) { const x = 2 + c * 7 + (r % 2) * 2, y = 29 + r * 6; R.rect(x, y, x + 5, y + 4, hex('#2e363c')); R.rect(x, y, x + 5, y, hex('#5a646c')); R.rect(x + 5, y, x + 5, y + 4, hex('#1a1e22')); }
  R.rect(44, 47, 62, 50, hex('#2e363c'));
  // el walkie a la izquierda, con su antena y la rejilla
  R.rect(14, 74, 34, 118, hex('#1a1e20')); R.rect(15, 75, 33, 117, hex('#2e3436')); R.rect(15, 75, 16, 117, hex('#4a5254')); R.rect(20, 60, 22, 74, hex('#1a1e20'));
  for (let y = 96; y < 114; y += 2) R.linea(18, y, 30, y, hex('#1a1e20')); R.rect(18, 80, 30, 90, hex('#3a5a4a')); R.rect(18, 80, 30, 80, hex('#5a8a6a'));
  // la nota adhesiva amarilla (garabatos sin letras) y el bolígrafo
  R.rect(28, 136, 60, 166, hex('#e8d060')); R.rect(28, 136, 60, 137, hex('#f8e888')); R.rect(30, 167, 62, 167, hex('#1e2428'));
  for (let k = 0; k < 4; k++) for (let x = 32; x < 54 - k * 3; x++) R.pset(x, 142 + k * 6 + Math.round(Math.sin(x * 0.9 + k) * 1), hex('#7a6a2a'));
  for (let a2 = 3.3; a2 < 6.1; a2 += 0.02) { const px = Math.round(282 + Math.cos(a2) * 26), py = Math.round(150 + Math.sin(a2) * 20); R.pset(px, py, hex('#14181c')); R.pset(px, py + 1, hex('#4a545c')); R.pset(px, py + 2, hex('#14181c')); }
  for (const cx of [256, 306]) { R.disco(cx, 152, 9, hex('#101418')); R.disco(cx, 152, 7, hex('#2a3238')); R.disco(cx - 2, 150, 3, hex('#4a565e')); }
  R.linea(256, 160, 244, 172, hex('#14181c')); R.linea(257, 160, 245, 172, hex('#3a444c')); R.disco(243, 173, 2, hex('#101418'));
  R.linea(250, 112, 296, 98, hex('#1a2a6a')); R.linea(250, 113, 296, 99, hex('#3a4a9a')); R.linea(244, 114, 250, 112, hex('#c8c8c8'));
  // la tablilla (masonita con su veta) y la pinza de metal
  for (let y = 28; y < 184; y++) for (let x = 84; x < 236; x++) { const e = x === 84 || x === 235 || y === 28;
    R.pset(x, y, e ? hex('#3a2418') : tramado(x, y, 1.5 + Math.sin(y * 0.4 + Math.sin(x * 0.05) * 2) * 0.5 + (x > 230 ? -0.8 : 0) + (y > 172 ? -0.8 : 0), [hex('#5a3a26'), hex('#7a5034'), hex('#8e6040'), hex('#a0704a')])); }
  R.rect(236, 30, 238, 179, hex('#14181a'));   // la sombra en la consola
  // la hoja del informe
  R.rect(94, 42, 226, 179, hex('#f0ece0')); R.rect(94, 42, 94, 179, hex('#ffffff')); R.rect(226, 42, 226, 179, hex('#c8c2b0'));
  // el grano del papel, el pautado tenue de la mitad de abajo y el margen
  for (let y = 43; y < 180; y++) for (let x = 95; x < 226; x++) { const g = h(x, y, 76); if (g > 0.9) R.pset(x, y, g > 0.97 ? hex('#d8d2c2') : hex('#e6e0d2')); if (y > 114 && (y - 114) % 7 === 0 && (x & 1)) R.pset(x, y, hex('#d4dce4')); }
  for (let y = 114; y < 180; y++) R.pset(100, y, hex('#e8b4b4'));
  // la foto del vídeo, en grises, con las seis manchas
  for (let y = 50; y <= 88; y++) for (let x = 102; x <= 162; x++) R.pset(x, y, (x === 102 || x === 162 || y === 50 || y === 88) ? hex('#2a2a2e') : gris(70 + (y - 50) * 1.2 + (h(x, y, 74) - 0.5) * 16 + (y > 78 ? 30 : 0)));
  [[118, 64], [124, 61], [129, 66], [134, 62], [139, 67], [123, 69]].forEach(([x, y]) => { R.disco(x, y, 2, gris(170)); R.pset(x, y, gris(250)); });
  R.linea(150, 56, 156, 56, gris(220)); R.linea(150, 56, 150, 60, gris(220)); R.linea(156, 82, 150, 82, gris(220)); R.linea(156, 82, 156, 78, gris(220));
  // los renglones (trazos grises, sin letras) y UNA FRANJA NEGRA: el nombre de quien lo reportó
  for (let k = 0; k < 6; k++) { const y = 52 + k * 6; R.rect(168, y, 168 + 18 + Math.round(h(k, 1, 75) * 32), y, hex('#9a9aa2')); }
  R.rect(168, 88, 214, 91, hex('#16161a')); R.rect(168, 88, 214, 88, hex('#3a3a40'));
  for (let k = 0; k < 3; k++) { const y = 98 + k * 6; R.rect(102, y, 160 + Math.round(h(k, 2, 75) * 50), y, hex('#9a9aa2')); }
  // el sello de greca, pequeño, arriba a la derecha
  R.rect(204, 46, 220, 54, hex('#c83a3a')); R.rect(205, 47, 219, 53, hex('#f0ece0')); R.rect(206, 48, 218, 52, hex('#c83a3a')); R.pset(212, 50, hex('#f0ece0')); R.pset(211, 50, hex('#f0ece0')); R.pset(213, 50, hex('#f0ece0')); R.pset(212, 49, hex('#f0ece0')); R.pset(212, 51, hex('#f0ece0'));
  // la pinza
  R.rect(132, 24, 188, 40, hex('#5a6068')); R.rect(134, 24, 186, 26, hex('#c8d0d8')); R.rect(132, 39, 188, 40, hex('#2a2e34')); R.rect(150, 32, 170, 36, hex('#8a929a')); R.rect(150, 32, 170, 32, hex('#e8eef4'));
  R.disco(136, 32, 2, hex('#8a929a')); R.disco(184, 32, 2, hex('#8a929a'));
};
const GRAF = hex('#3a3a46');
const trazo = (pts, u) => {   // dibuja la polilínea hasta la fracción u; devuelve la punta
  const L = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
  let falta = tot * u, punta = pts[0];
  for (let i = 1; i < pts.length && falta > 0; i++) { const f = Math.min(1, falta / L[i - 1]), x = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, y = pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f;
    R.linea(Math.round(pts[i - 1][0]), Math.round(pts[i - 1][1]), Math.round(x), Math.round(y), GRAF); punta = [x, y]; falta -= L[i - 1]; }
  return punta;
};
const circulito = (cx, cy, u) => { const n = Math.round(u * 16); for (let k = 0; k < n; k++) { const a2 = k / 16 * 6.28; R.pset(Math.round(cx + Math.cos(a2) * 2.6), Math.round(cy + Math.sin(a2) * 2.6), GRAF); }
  return [cx + Math.cos(n / 16 * 6.28) * 2.6, cy + Math.sin(n / 16 * 6.28) * 2.6]; };
const ZIG = [[106, 142], [124, 128], [136, 146], [150, 128], [162, 146], [176, 132], [186, 140]];
const BOLAS = [[196, 130], [203, 127], [209, 132], [201, 135], [214, 128], [208, 138]];
const FLECHA = [[106, 166], [214, 166]];
const lapizEnMano = (tx, ty) => {
  // el lápiz amarillo con la goma y la punta de grafito; la mano lo coge por encima (la mano se pinta después)
  const x0 = tx, y0 = ty, x1 = tx + 13, y1 = ty - 15;
  R.linea(x0, y0, x0 + 2, y0 - 3, hex('#3a3a46')); R.linea(x0 + 2, y0 - 3, x0 + 4, y0 - 5, hex('#e8c8a0'));
  for (const [d, c] of [[0, hex('#f0c030')], [1, hex('#c8901a')], [-1, hex('#f8e070')]]) R.linea(x0 + 4 + d, y0 - 5, x1 + d, y1, c);
  R.linea(x1, y1, x1 + 2, y1 - 3, hex('#e87a8a')); R.pset(x1 + 1, y1 - 1, hex('#a8a8b0'));
};

// ── el vídeo gris en la pantalla grande del AARO ──
const videoGris = (t, [x0, y0, x1, y1]) => {
  R.recorte([x0, y0, x1, y1]);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    let g = 64 + (y - y0) * 0.35 + (h(x, y, Math.floor(t * 12)) - 0.5) * 18;
    if (y > y0 + 74) g = 104 + (Math.sin(x * 0.08 + y * 0.3) > 0.5 ? 10 : 0) + (h(x >> 1, y, 5) - 0.5) * 14;
    if ((y + Math.floor(t * 20)) % 4 === 0) g -= 6;
    R.pset(x, y, gris(g));
  }
  // las seis manchas, borrosas, que zigzaguean despacio
  const u = (t * 0.06) % 1;
  for (let i = 0; i < 6; i++) { const v = u - i * 0.02, px = x0 + 20 + v * 170, py = y0 + 34 + Math.sin(v * 22) * 12 + [0, 4, -4, 2, -2, 5][i];
    for (let r = 4; r >= 0; r--) { const c = gris(110 + (4 - r) * 32); for (let a2 = 0; a2 < 6.28; a2 += 0.4) if (r === 0 || bay(Math.round(px + Math.cos(a2) * r), Math.round(py + Math.sin(a2) * r)) < 0.5) R.pset(Math.round(px + Math.cos(a2) * r), Math.round(py + Math.sin(a2) * r), c); } R.pset(Math.round(px), Math.round(py), gris(250)); }
  // la barra de reproducción sin cifras y la retícula
  R.linea(x0 + 6, y1 - 5, x1 - 6, y1 - 5, gris(60)); R.linea(x0 + 6, y1 - 5, x0 + 6 + Math.round((x1 - x0 - 12) * ((t * 0.08) % 1)), y1 - 5, gris(230));
  const cx = (x0 + x1) >> 1, cy = (y0 + y1) >> 1; R.linea(cx - 6, cy, cx - 2, cy, gris(220)); R.linea(cx + 2, cy, cx + 6, cy, gris(220)); R.linea(cx, cy - 6, cx, cy - 2, gris(220)); R.linea(cx, cy + 2, cx, cy + 6, gris(220));
  R.recorte(null);
};

// las esferas: entran en «six» y cruzan la pantalla de cerca; en la general salen disparadas («480 miles an hour»)
const esf = (t) => t < P4 ? lerp(0.2, 0.56, tramo(t, SIX - 0.35, P4)) : lerp(0.6, 1, tramo(t, P5, HOUR - 0.3));
// ── los planos ──
const p1 = (t) => {   // INSERTO: la panza del dron y la bola del sensor, sobre el desierto que corre allá abajo
  capa('cieloAlto', () => {
    cieloFijo(124, 40, 140, 0.0);
    for (let x = 0; x < 320; x++) { const yr = Math.round(montes(x, 128, 8, 7)); for (let y = yr; y <= 130; y++) R.pset(x, y, y === yr ? hex('#a87088') : hex('#6e4c70')); }
  });
  // el suelo de allá abajo, que corre hacia la izquierda: regadíos, dunas, una carretera, aldeas
  const off = t * 16;
  for (let y = 130; y < 180; y++) { const prof = (y - 130) / 50, esc = 0.35 + prof * 0.9;
    for (let x = 0; x < 320; x++) { const X = (x + off * esc) / esc, Y = (y - 130) / esc;
      let v = 2 + prof * 3 + (Math.sin(X * 0.09 + Y * 0.3) > 0.6 ? 1 : 0) + (h(Math.floor(X / 9), Math.floor(Y / 5), 81) > 0.86 ? -2.2 : 0);
      const campo = (Math.floor(X / 40) + Math.floor(Y / 18)) % 5 === 0 && h(Math.floor(X / 40), Math.floor(Y / 18), 82) > 0.4;
      let c = tramado(x, y, v - (1 - prof) * 1.2, ARENA);
      if (campo) c = ((x + y) % 2) ? hex('#4e6a34') : hex('#5e7a3a');
      if (h(Math.floor(X / 7), Math.floor(Y / 4), 83) > 0.972) c = (X % 7) < 2 ? hex('#a8806a') : hex('#ecd8b4');
      if (Math.abs(Math.sin(X * 0.012 + Y * 0.2) * 30 + 15 - (Y % 50)) < 0.9) c = hex('#7a5a4a');
      if (Math.abs(((X * 0.35 + Y * 1.3) % 60) - 30) < 0.6 + prof) c = hex('#6a5452');
      R.pset(x, y, mez(c, hex('#b07c84'), (1 - prof) * 0.45)); } }
  nubes(t * 6, 118, -1);
  // jirones de nube baja que pasan rápido por delante y por detrás
  for (let k = 0; k < 5; k++) { const w = 50 + k * 12, x = Math.round(((360 - (t * (60 + k * 14) + k * 90)) % 440 + 440) % 440 - 60), y = 104 + k * 13;
    for (let yy = y - 2; yy <= y + 2; yy++) for (let xx = x; xx < x + w; xx++) { const e = Math.abs(yy - y) / 2.5 + Math.abs((xx - x) / w - 0.5) * 1.6; if (e < 1 && bay(xx, yy) > e && !vedado(xx, yy)) R.pset(xx, yy, yy < y ? hex('#e8b0a0') : hex('#b87a8a')); } }
  // el dron de cerca: la bola gira hacia nosotros y destella en «sensors»
  const giro = t < SENSORS - 0.6 ? 1.5 : t < SENSORS + 0.05 ? lerp(1.5, 0, tramo(t, SENSORS - 0.6, SENSORS + 0.05)) : t < P2 - 2.2 ? Math.sin((t - SENSORS) * 3) * 0.08 : lerp(0, -0.9, tramo(t, P2 - 2.2, P2 - 1.0));
  const bob = Math.round(Math.sin(t * 1.2) * 1.5);
  dron(126, 60 + bob, t, 4, { giro, destello: tramo(t, SENSORS, SENSORS + 0.15) * (1 - tramo(t, SENSORS + 0.4, SENSORS + 1.0)), rt: 16, sol: hex('#f0905a') });
};
const p2 = (t) => {   // el desierto de Oriente Medio al atardecer: el dron cruza
  capa('lejos', lejosFijo);
  lejosVivo(t, { camion0: P2 - 0.5 });
  const u = tramo(t, P2 - 0.3, P3 + 0.2);
  dron(lerp(52, 214, u), 54 + Math.round(Math.sin(t * 1.1) * 1.5) - Math.round(u * 6), t, 1.5, { giro: -0.6, rt: 4 });
};
const p3 = (t) => {   // G2: la pantalla infrarroja; en «six» entran las seis esferas y la mira se engancha
  const r = T.sensor(R, t, { camara: 'cerca', esferas: esf(t) });
  T.sensorDelante(R, t, { camara: 'cerca' });
  // la mano del operador en el mando: lo empuja para seguir al grupo
  const sigue = r.mira ? (r.mira[0] - 160) / 150 : 0, dx = Math.round(t > SIX ? sigue * 3 : Math.sin(t * 1.7) * 1), dy = Math.round(t > SIX ? 1 : 0);
  T.brazo(R, -8, 196, 22 + dx, 150 + dy, '#6e7a52', 1, { codo: [4, 176] });
  if (t > SIX - 0.1 && t < SIX + 0.9 && r.mira) { const [mx, my] = r.mira, k = Math.round(14 - tramo(t, SIX - 0.1, SIX + 0.4) * 8);
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { R.linea(mx + sx * k, my + sy * k, mx + sx * (k - 4), my + sy * k, hex('#ffffff')); R.linea(mx + sx * k, my + sy * k, mx + sx * k, my + sy * (k - 4), hex('#ffffff')); } }
};
const p4 = (t) => {   // INSERTO: el informe; la mano dibuja el zigzag, las seis bolitas y la flecha de la velocidad
  capa('informe', informeFijo);
  // la taza que humea (de arriba) y su vapor
  R.disco(272, 44, 11, hex('#e8e4dc')); R.disco(272, 44, 9, hex('#c8c0b4')); R.disco(272, 44, 8, hex('#4a2a1a')); R.disco(270, 42, 3, hex('#6a3a22')); R.rect(283, 41, 287, 47, hex('#e8e4dc')); R.rect(284, 43, 286, 45, hex('#323c42'));
  for (let k = 0; k < 8; k++) { const u = (t * 0.5 + k / 8) % 1, x = Math.round(268 + Math.sin(u * 6 + k) * 4 + u * 8), y = Math.round(40 - u * 22); if (!vedado(x, y) && bay(x, y) < 1 - u) R.pset(x, y, hex('#a8b4bc')); }
  // el piloto del walkie
  if (Math.floor(t * 2) % 2) R.pset(31, 77, hex('#5af07a')); else R.pset(31, 77, hex('#1a4a2a'));
  // los trazos, por orden: el zigzag, las seis bolitas y la flecha larga con las rayas de velocidad
  const uz = tramo(t, P4 + 0.3, REPORTED - 1.0);
  let punta = trazo(ZIG, uz);
  BOLAS.forEach(([x, y], i) => { const u = tramo(t, REPORTED - 0.9 + i * 0.25, REPORTED - 0.7 + i * 0.25); if (u > 0) punta = circulito(x, y, u); });
  const uf = tramo(t, ESTIMATED - 0.3, MOVING - 0.4);
  if (uf > 0) { punta = trazo(FLECHA, uf);
    if (uf >= 1) { const v = tramo(t, MOVING - 0.4, MOVING + 0.1); R.linea(214, 166, 206, 161, GRAF); R.linea(214, 166, 206, 171, GRAF); R.linea(213, 166, 206, 162, GRAF);
      for (let k = 0; k < 3; k++) if (v > k / 3) { R.linea(116 + k * 30, 161, 130 + k * 30, 161, GRAF); R.linea(124 + k * 30, 171, 138 + k * 30, 171, GRAF); } } }
  // golpecitos con el lápiz en «reported»
  const tap = t > REPORTED + 0.6 && t < ESTIMATED ? Math.round(Math.abs(Math.sin((t - REPORTED) * 14)) * 2) : 0;
  const entra = tramo(t, P4 - 0.2, P4 + 0.3), sale = tramo(t, P5 - 0.45, P5 + 0.1);
  const tx = Math.round(punta[0] + (1 - entra) * 80 + sale * 90), ty = Math.round(punta[1] - tap + (1 - entra) * 50 + sale * 40);
  lapizEnMano(tx, ty);
  T.brazo(R, tx + 34, 214, tx + 16, ty - 8, '#6e7a52', -1);
};
const p5 = (t) => {   // G1: la estación; las esferas salen disparadas, el operador se inclina y la piloto señala
  const r = T.sensor(R, t, { esferas: esf(t) });
  const se = t > N480 - 0.2, pi = t > N480 + 0.4, ue = tramo(t, P5 - 0.2, N480 + 0.4);
  R.actor(EL.agente1UF, Math.round(lerp(-18, 30, ue)), 156, t, { dir: 1, anda: ue > 0 && ue < 1, sorpresa: ue >= 1 && t < N480 + 1.8, sostiene: ue < 1 ? true : false });
  R.actor(EL.agente3UF, r.puestos.piloto, 156, t, { dir: 1, dedo: pi && t < HOUR, sorpresa: pi && t < N480 + 1.6, habla: t > N480 + 1.6 && Math.sin(t * 8) > 0 });
  R.actor(EL.operadorUF, r.puestos.sensor + (se ? 2 : 0), 156 - (se ? 0 : 0), t, { dir: 1, sorpresa: se && t < N480 + 1.4, sostiene: !se ? [150, 128] : false, habla: t > N480 + 1.5 && t < HOUR && Math.sin(t * 9) > 0 });
  // la luz de la pantalla que parpadea en sus caras cuando pasan las esferas
  if (se && t < N480 + 1.2 && Math.floor(t * 10) % 2) for (let y = 128; y < 156; y++) for (let x = 150; x < 200; x++) if (((x + y) & 3) === 0) R.pset(x, y, mez(R.pget(x, y), hex('#e8eef4'), 0.25));
  T.sensorDelante(R, t, {});
};
const atomP6 = (t) => {
  const pone = tramo(t, INFRARED + 0.25, INFRARED + 0.85), toca = t > SCREEN - 0.2 && t < P7 - 0.3;
  const ax = Math.round(lerp(120, 150, tramo(t, P6 - 0.2, P6 + 0.6)));
  const r = T.AT.atom(R, ax, 152, t, { s: 2, dir: 1, pose: t < P6 + 0.6 ? 'camina' : toca ? 'piensa' : pone < 1 ? 'sostiene' : 'quieto', cara: t > HEAT + 0.2 ? 'sorpresa' : 'sonrisa', habla: false });
  const [mx, my] = r.mano, [cx, cy] = r.centro;
  T.c_gagUF(R, Math.round(lerp(mx + 2, cx, pone)), Math.round(lerp(my - 2, cy - 1, pone)), t, { tipo: 'gafas', escala: lerp(0.8, 1.1, pone), encendidas: pone >= 1 });
  return r;
};
const p6 = (t) => {   // la duna: Atom se pone las gafas; en «heat», todo a grises: el camello tibio y la nariz de Atom, blanca
  capa('duna', dunaFijo);
  dunaVivo(t);
  camello(238, 158, t, { sentado: true, dir: -1 });
  const r = atomP6(t);
  const k = tramo(t, HEAT - 0.3, HEAT + 0.1);
  if (k > 0) {
    const buf = R.buf;
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, c = buf[i], L = lum(c) / 255;
      const g = y < 127 ? 36 + L * 84 : 64 + L * 128; buf[i] = mez(c, gris(g + (h(x, y, Math.floor(t * 15)) - 0.5) * 8), k); }
    if (k >= 1) {
      // lo caliente: el camello (tibio) y la nariz de Atom (blanca), con su halo; las gafas, oscuras y frías
      camello(238, 158, t, { sentado: true, dir: -1, pal: { k: gris(120), H: gris(196), L: gris(226) } });
      const [cx, cy] = r.centro, nx = cx, ny = cy + 6, late = 0.5 + 0.5 * Math.sin(t * 6);
      for (let rr = 6; rr >= 0; rr--) for (let a2 = 0; a2 < 6.28; a2 += 0.3) { const px = Math.round(nx + Math.cos(a2) * rr), py = Math.round(ny + Math.sin(a2) * rr * 0.8); if (rr < 2 || bay(px, py) < (1 - rr / 7) * (0.7 + 0.3 * late)) R.pset(px, py, gris(rr < 2 ? 255 : 220)); }
      R.rect(nx - 1, ny - 1, nx + 1, ny + 1, gris(255));
    }
  }
};
const p7 = (t) => {   // INSERTO: lo que ven las gafas: el motor brilla como una brasa; el globo casi desaparece
  termicoCielo(t);
  R.recorte([0, 0, 319, 179]);
  const ur = tramo(t, P7 - 0.3, P8 + 0.3), rx = Math.round(lerp(30, 330, ur)), ry = Math.round(66 - ur * 12);
  // el globo sube desde abajo a la derecha; en «vanish» se funde con el cielo
  const ug = tramo(t, BALLOON - 0.4, P8), gx = 200 + Math.round(ug * 10), gy = Math.round(132 - ug * 40);
  // lo que no cae dentro de los dos círculos de las gafas, fuera
  reactor(rx, ry, t, tramo(t, GLOWS - 0.1, GLOWS + 0.3) * (1 - 0.4 * tramo(t, BALLOON, BALLOON + 1)) + 0.4 * tramo(t, EMBER - 0.2, EMBER + 0.2) * (1 - tramo(t, BALLOON, BALLOON + 0.8)));
  if (t > BALLOON - 0.4) globoTermico(gx, gy, t, tramo(t, VANISH - 0.4, VANISH + 0.5));
  // la caja de la mira: persigue al reactor y luego busca el globo, sin encontrarlo
  const mira = t < BALLOON ? [rx - 6, ry + 2] : [lerp(rx - 6, gx, tramo(t, BALLOON, BALLOON + 0.8)) + (t > VANISH ? Math.sin(t * 5) * 6 : 0), lerp(ry + 2, gy, tramo(t, BALLOON, BALLOON + 0.8))];
  const [mx, my] = mira.map(Math.round), kk = t < BALLOON ? 14 : 18;
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { R.linea(mx + sx * kk, my + sy * kk, mx + sx * (kk - 3), my + sy * kk, gris(240)); R.linea(mx + sx * kk, my + sy * kk, mx + sx * kk, my + sy * (kk - 3), gris(240)); }
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) if (!dentro(x, y)) { const d = Math.min(...VIS.map(([cx, cy]) => Math.hypot(x - cx, y - cy))) - VR;
    R.pset(x, y, d < 2 ? hex('#3a3e44') : d < 4 ? hex('#22262a') : (x + y * 3) % 7 === 0 ? hex('#141618') : hex('#0c0e10')); }
  // los dos aros de las gafas, con su brillo
  for (const [cx, cy] of VIS) for (let a2 = 0; a2 < 6.283; a2 += 0.006) { const px = Math.round(cx + Math.cos(a2) * (VR + 1)), py = Math.round(cy + Math.sin(a2) * (VR + 1)); if (!dentro(px, py)) R.pset(px, py, a2 > 3.6 && a2 < 4.6 ? hex('#8a9aa8') : hex('#4a525a')); }
  R.recorte(null);
};
const p8 = (t) => {   // H2: la sala del AARO: el vídeo gris; Atom, con las gafas en la mano, se encoge de hombros: «?»
  const r = T.analisis(R, t, { camara: 'cerca' });
  videoGris(t, [60, 20, 260, 120]);
  const se = t > GRAY - 0.2;
  R.actor(EL.analistaAaroUF, 146 + Math.round(tramo(t, GRAY - 0.4, GRAY + 0.2) * 6), 176, t, { dir: 1, dedo: t > P8 + 0.6 && t < GRAY - 0.5, habla: t > P8 + 0.6 && t < GRAY - 0.5 && Math.sin(t * 8) > 0, enfado: se && t < HARD });
  const encoge = t > HARD - 0.1;
  const a2 = T.AT.atom(R, 204, 137, t, { s: 2, dir: -1, pose: encoge ? 'brazos' : t > P8 + 0.4 ? 'senala' : 'sostiene', cara: encoge ? 'triste' : 'normal', habla: t > P8 + 0.4 && t < GRAY && Math.sin(t * 7) > 0 });
  if (!encoge) T.c_gagUF(R, Math.round(a2.mano1[0]), Math.round(a2.mano1[1]) - 1, t, { tipo: 'gafas', escala: 0.7, encendidas: false });
  else T.c_gagUF(R, 222, 130, t, { tipo: 'gafas', escala: 0.7, encendidas: false });
  T.analisisDelante(R, t, { camara: 'cerca' });
  const q = tramo(t, HARD, HARD + 0.25); if (q > 0) R.icono('?', 154, Math.round(60 - q * 8), hex('#ffffff'), hex('#1a1a22'), 4);
};
const efectos = [[1.4, 'motor'], [SENSORS - 0.3, 'zumbido'], [P2 + 0.8, 'motor'], [SIX, 'bip'], [CHANGING, 'bip'], [P4 + 0.4, 'lapiz'], [REPORTED - 0.8, 'lapiz'], [ESTIMATED, 'lapiz'],
  [N480, 'aviso'], [INFRARED + 0.8, 'interruptor'], [HEAT, 'zumbido'], [SCREEN, 'toc'], [GLOWS, 'jet'], [P8 + 0.6, 'tecleo'], [HARD, 'pop']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8]], { cartela: '2025', efectos, año: 2025 });
''')

# ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
E['uf-humo'] = ('La forma de humo', '''// UF-HUMO (frase 21), cartela «2005». Cuatro planos:
// 1. A2 (el archivo de cerca, luz encendida, 2026): la caja de la última tanda en la mesa; Atom llega por detrás del
//    canto, levanta la tapa en «holds» y de la caja sale un hilo de humo gris; se sorprende en «closed»; corta en «In»;
// 2. I1 (el lugar sensible al atardecer, 2005): los focos se encienden; los dos empleados cruzan el aparcamiento, se
//    paran en «saw» y miran arriba; la forma de humo se condensa en «smoke» sobre los tejados; corta en «hanging»;
// 3. I2 (contrapicado): el humo grande, quieto y en silencio sobre la cúpula; él lo señala, ella da un paso atrás;
//    nada suena; corta en «Their»;  4. INSERTO: la carpeta del informe abierta sobre la mesa con la foto del humo; en
//    «blacked out» aparecen las franjas negras; en «investigation» la mano baja el sello rojo de greca: golpe.''', r'''
const a = (f) => en('humo', f);
const P2 = a(0.24), P3 = a(0.4534), P4 = a(0.7063);
const LATEST = a(0.0095), HOLDS = a(0.1325), CLOSED = a(0.2004), SAW = a(0.3794), SMOKE = a(0.4061), SILENCE = a(0.5024), SITE = a(0.6237);
const NAMES = a(0.7165), LOCATION = a(0.7562), BLACKED = a(0.7907), REPORT = a(0.8494), INVESTIGATION = a(0.9725);
const h = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const bay = (x, y) => (BY[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
const tramado = (x, y, v, P) => { v = Math.max(0, Math.min(P.length - 1.001, v)); const i = Math.floor(v); return v - i > bay(x, y) ? P[i + 1] : P[i]; };
const fijo = {};
const capa = (k, f) => { if (!fijo[k]) { const buf = R.nuevo(); const prev = R.usar(buf); f(); R.usar(prev); fijo[k] = buf; } R.copiar(fijo[k]); };

const p1 = (t) => {   // A2: la caja de la última tanda; Atom levanta la tapa y sale un hilo de humo
  const abre = tramo(t, HOLDS - 0.3, HOLDS + 0.6);
  const r = T.archivo(R, t, { camara: 'cerca', luz: 'encendida', caja: abre });
  // el hilo de humo gris que sale de la caja abierta (sin luces, despacio)
  const sube = tramo(t, HOLDS + 0.5, CLOSED + 0.6);
  if (sube > 0) for (let k = 0; k < 48; k++) { const u = (k / 48) * sube, x = Math.round(160 + Math.sin(u * 8 + t * 0.7) * (3 + u * 10) + u * 8), y = Math.round(80 - u * 52), rr = 2 + Math.round(u * 4);
    if (x > 268 || (y < 22 && x < 176)) continue;
    for (let yy = -rr; yy <= rr; yy++) for (let xx = -rr; xx <= rr; xx++) { const d = xx * xx + yy * yy; if (d > rr * rr || bay(x + xx, y + yy) > 0.92 - u * 0.35) continue;
      R.pset(x + xx, y + yy, d > (rr - 1) * (rr - 1) ? hex('#6e6e76') : yy < 0 && xx < 0 ? hex('#d4d4d8') : hex('#a8a8ae')); } }
  // Atom llega por detrás del canto de la mesa, coge la tapa y se sorprende
  const llega = tramo(t, LATEST + 0.4, HOLDS - 0.5), ax = Math.round(lerp(262, 206, llega));
  const sorpresa = t > CLOSED - 0.1;
  R.rect(ax - 12, 146, ax + 12, 147, hex('#4a2e1a')); R.rect(ax - 8, 148, ax + 8, 148, hex('#4a2e1a'));
  T.AT.atom(R, ax, 146, t, { s: 2, dir: -1, pose: llega < 1 ? 'camina' : sorpresa ? 'brazos' : t > HOLDS - 0.4 && t < HOLDS + 0.7 ? 'sostiene' : 'senala', cara: sorpresa ? 'sorpresa' : 'sonrisa' });
  T.archivoDelante(R, t, { camara: 'cerca', luz: 'encendida' });
};
const p2 = (t) => {   // I1: el aparcamiento al atardecer; los empleados se paran en «saw»; el humo se condensa en «smoke»
  const r = T.lugar(R, t, { focos: tramo(t, P2 + 0.3, P2 + 1.4), humo: tramo(t, SMOKE - 0.4, P3 - 0.2) });
  const u1 = tramo(t, P2 + 0.1, SAW), u2 = tramo(t, P2 + 0.4, SAW + 0.2);
  const x1 = Math.round(lerp(34, 112, u1)), x2 = Math.round(lerp(18, 84, u2));
  const mira = t > SAW;
  R.actor(EL.empleada2005UF, x2, 156, t, { dir: 1, anda: u2 > 0 && u2 < 1, sostiene: true, sorpresa: t > SMOKE + 0.2 });
  const c = R.actor(EL.empleado2005UF, x1, 156, t, { dir: 1, anda: u1 > 0 && u1 < 1, dedo: mira && t > SAW + 0.3, sorpresa: mira && t < SAW + 0.3 });
  T.lugarDelante(R, t, {});
};
const p3 = (t) => {   // I2: el humo grande y quieto sobre la cúpula; él lo señala, ella retrocede; silencio
  T.lugar(R, t, { camara: 'cerca', humo: 1 });
  const atras = tramo(t, SILENCE, SILENCE + 0.8);
  R.actor(EL.empleado2005UF, 130, 172, t, { dir: 1, dedo: t < SITE + 0.4, habla: t > SITE + 0.6 && Math.sin(t * 7) > 0.3 });
  R.actor(EL.empleada2005UF, 176 + Math.round(atras * 14), 172, t, { dir: -1, anda: atras > 0 && atras < 1, sorpresa: t > SILENCE - 0.4, sostiene: true });
  T.lugarDelante(R, t, { camara: 'cerca' });
};
const mesaFijo = () => {
  // la mesa de nogal del archivo, con su veta, la luz del flexo y lo que hay encima
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const veta = Math.sin(y * 0.55 + Math.sin(x * 0.02 + y * 0.03) * 3 + h(0, y >> 2, 3) * 2), luz = Math.max(0, 1 - Math.hypot(x - 70, (y - 50) * 1.2) / 220);
    R.pset(x, y, tramado(x, y, 1.2 + luz * 2.6 + (veta > 0.7 ? 0.6 : veta < -0.8 ? -0.5 : 0) - (x > 280 && y < 50 ? 0.8 : 0), [hex('#2a1812'), hex('#3e2418'), hex('#54321e'), hex('#6a4026'), hex('#82522e'), hex('#9a6436')]));
  }
  // el secante de cuero verde con sus cantoneras bajo la carpeta
  for (let y = 70; y < 172; y++) for (let x = 76; x < 316; x++) { const e = x === 76 || x === 315 || y === 70 || y === 171;
    R.pset(x, y, e ? hex('#14281c') : tramado(x, y, 1.4 + (h(x >> 1, y >> 1, 12) - 0.5) * 0.9 + (Math.sin(x * 0.07 + y * 0.11) > 0.8 ? 0.6 : 0) - (y > 160 ? 0.6 : 0), [hex('#1e3a2a'), hex('#2a4e38'), hex('#346044'), hex('#40704e')])); }
  for (const [x0, y0, dx, dy] of [[76, 70, 1, 1], [315, 70, -1, 1], [76, 171, 1, -1], [315, 171, -1, -1]]) for (let k = 0; k < 12; k++) { R.linea(x0, y0 + dy * k, x0 + dx * (12 - k), y0 + dy * k, k === 0 ? hex('#8a5a30') : hex('#5a3418')); }
  // el tampón de tinta roja, abierto, a la derecha
  R.rect(14, 124, 50, 150, hex('#1a1a22')); R.rect(16, 126, 48, 148, hex('#2a2a36')); R.rect(18, 128, 46, 146, hex('#9a2a2a'));
  for (let y = 129; y < 146; y += 2) for (let x = 19; x < 46; x++) if (h(x, y, 14) > 0.6) R.pset(x, y, hex('#c83a3a'));
  R.rect(14, 112, 50, 122, hex('#2a2a36')); R.rect(14, 112, 50, 112, hex('#4a4a5a'));
  // un lápiz y una goma
  R.linea(22, 160, 52, 172, hex('#f0c030')); R.linea(22, 161, 52, 173, hex('#c8901a')); R.linea(18, 158, 22, 160, hex('#3a3a46')); R.rect(52, 172, 56, 175, hex('#e87a8a'));
  R.rect(8, 92, 26, 100, hex('#e8e0d8')); R.rect(8, 92, 16, 100, hex('#3a5aa8')); R.rect(8, 100, 26, 100, hex('#8a8078'));
  // la foto del sitio (de 2005): la cúpula, la valla y la forma gris, sujeta con un clip
  for (let y = 26; y <= 62; y++) for (let x = 20; x <= 66; x++) {
    let c = y < 48 ? tramado(x, y, (y - 26) / 6, [hex('#3a2a5a'), hex('#7a4a6a'), hex('#c87a6a'), hex('#f0a870')]) : hex('#5a4a48');
    if (Math.hypot(x - 44, (y - 48) * 1.3) < 8 && y <= 48) c = hex('#d8d4dc');
    if (y >= 46 && y <= 49 && x % 3 === 0) c = hex('#2a2a30');
    if (Math.hypot((x - 48) / 9, (y - 35) / 5) < 1 && h(x, y, 9) > 0.2) c = hex('#8a8a92');
    R.pset(x, y, (x < 22 || x > 64 || y < 28 || y > 60) ? hex('#f4f0e6') : c);
  }
  R.rect(22, 63, 68, 64, hex('#1a100c')); R.linea(50, 22, 50, 32, hex('#c8ccd4')); R.linea(54, 22, 54, 30, hex('#c8ccd4')); R.linea(50, 22, 54, 22, hex('#c8ccd4'));
  // el flexo (la base) y el cable; un bolígrafo; unos clips; la taza con su cerco
  R.disco(250, 34, 14, hex('#1a1e22')); R.disco(250, 34, 12, hex('#2e3a34')); R.disco(247, 31, 4, hex('#5a6a60')); R.rect(248, 20, 252, 26, hex('#3a4a42'));
  R.linea(236, 40, 200, 66, hex('#14100c'));
  R.linea(110, 40, 150, 56, hex('#1a1a40')); R.linea(110, 41, 150, 57, hex('#3a3a8a')); R.linea(106, 38, 110, 40, hex('#d0c040'));
  for (const [x, y] of [[20, 120], [30, 132], [24, 146]]) { R.rect(x, y, x + 7, y + 2, hex('#a8acb4')); R.rect(x + 1, y + 1, x + 6, y + 1, hex('#5a3a26')); }
  for (let a2 = 0; a2 < 6.28; a2 += 0.06) R.pset(Math.round(48 + Math.cos(a2) * 11), Math.round(92 + Math.sin(a2) * 10), hex('#3a2014'));
};
const p4 = (t) => {   // INSERTO: el informe abierto; las franjas negras en «blacked out»; el sello rojo en «investigation»
  capa('mesa', mesaFijo);
  const sella = t >= INVESTIGATION;
  // la sombra y la carpeta abierta, grande
  R.rect(92, 160, 308, 164, hex('#14241a'));
  T.c_carpeta(R, 196, 158, t, { abierta: true, escala: 9, tachado: 0.12, sello: sella, semilla: 3 });
  // las dos franjas negras, a mano: los nombres y el lugar (en «names» y en «location»)
  for (const [x0, y0, w, t0] of [[100, 100, 74, NAMES], [108, 118, 58, LOCATION], [210, 136, 64, LOCATION + 0.3]]) { const u = tramo(t, t0 - 0.1, t0 + 0.45), x1 = Math.round(x0 + w * u);
    if (u <= 0) continue; R.rect(x0, y0, x1, y0 + 5, hex('#141418')); R.rect(x0, y0, x1, y0, hex('#3a3a44'));
    for (let x = x0; x <= x1; x += 3) { R.pset(x, y0 - 1 + (h(x, y0, 5) > 0.5 ? 0 : 1), hex('#141418')); R.pset(x + 1, y0 + 6, hex('#141418')); } }
  // la mano con el sello de goma: entra desde arriba a la derecha, baja en «investigation» y se va
  const baja = tramo(t, INVESTIGATION - 0.9, INVESTIGATION), sube = tramo(t, INVESTIGATION + 0.35, INVESTIGATION + 1.0);
  const golpe = t >= INVESTIGATION && t < INVESTIGATION + 0.12 ? 2 : 0;
  const sx = Math.round(lerp(330, 268, baja) + sube * 60), sy = Math.round(lerp(70, 92, baja) - sube * 30 + golpe);
  if (baja > 0 && sube < 1) {
    // el sello: la base roja, el cuerpo de madera y el pomo
    R.rect(sx - 10, sy + 6, sx + 10, sy + 10, hex('#1a100c')); R.rect(sx - 9, sy + 9, sx + 9, sy + 10, hex('#b8322a'));
    R.rect(sx - 9, sy + 6, sx + 9, sy + 8, hex('#8a5a30')); R.rect(sx - 9, sy + 6, sx + 9, sy + 6, hex('#b8844a'));
    R.rect(sx - 2, sy - 6, sx + 2, sy + 5, hex('#6a4220')); R.rect(sx - 2, sy - 6, sx - 2, sy + 5, hex('#a8743a'));
    R.disco(sx, sy - 9, 5, hex('#5a3418')); R.disco(sx - 1, sy - 10, 3, hex('#8a5a2a')); R.pset(sx - 2, sy - 11, hex('#c89a5a'));
    T.brazo(R, sx + 56, Math.round(sy - 34), sx + 4, sy - 2, '#6a6e78', -1);
  }
  // el polvo del golpe
  if (t >= INVESTIGATION && t < INVESTIGATION + 0.5) { const u = tramo(t, INVESTIGATION, INVESTIGATION + 0.5); for (let k = 0; k < 10; k++) { const a2 = k * 0.63, r = 10 + u * 12; const px = Math.round(268 + Math.cos(a2) * r), py = Math.round(104 + Math.sin(a2) * r * 0.5); if (bay(px, py) > u) R.pset(px, py, hex('#f0e8d8')); } }
};
const año = (t) => t < P2 || t >= P4 ? 2026 : 2005;
const efectos = [[HOLDS, 'papel'], [P2 + 0.4, 'interruptor'], [SAW, 'pasos'], [NAMES, 'lapiz'], [LOCATION, 'lapiz'], [INVESTIGATION, 'sello']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4]], { cartela: '2005', efectos, año });
''')
