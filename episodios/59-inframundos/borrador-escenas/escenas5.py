# Ep59, grupo S5: in-pared (Derinkuyu, 1963 y hacia el 900) e in-refugio (el mismo refugio en 1909).
E = {}

# piezas que usan las dos escenas
COMUN = r'''
const K = hex('#1a1424'), AT = T.AT;
const lim = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const lin = (t, a, b) => lim((t - a) / (b - a));
const suave = (t, a, b) => { const u = lin(t, a, b); return u * u * (3 - 2 * u); };
const ruido = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const mez = (a, b, u) => { const f = (d) => Math.round(((a >> d) & 255) + (((b >> d) & 255) - ((a >> d) & 255)) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
// el camino de un personaje: [[t, x, suelo], …] → dónde está, si anda y hacia dónde mira
const va = (pts, t, dir0 = 1) => {
  let dir = dir0; if (t <= pts[0][0]) return { x: pts[0][1], y: pts[0][2], anda: false, dir };
  for (let k = 1; k < pts.length; k++) { const [t0, x0, y0] = pts[k - 1], [t1, x1, y1] = pts[k]; if (x1 !== x0) dir = Math.sign(x1 - x0);
    if (t < t1) { const u = (t - t0) / (t1 - t0); return { x: Math.round(lerp(x0, x1, u)), y: Math.round(lerp(y0, y1, u)), anda: x1 !== x0 || y1 !== y0, dir }; } }
  const f = pts[pts.length - 1]; return { x: f[1], y: f[2], anda: false, dir };
};
const farolito = (x, y, t, o = {}) => T.c_gagIN(R, x, y, t, { tipo: 'farol', cuelga: true, escala: 0.55, radio: 26, ...o });
// Atom con su farol en la mano de delante; andando, las piernas de «camina» con el brazo del farol en alto
const atomFarol = (x, y, t, o = {}) => {
  const dir = o.dir ?? 1; let r;
  if (o.anda) {
    R.recorte([0, 0, 319, y - 6]); r = AT.atom(R, x, y, t, { ...o, pose: 'senala' });
    R.recorte([x - 5, y - 5, x + 5, y]); AT.atom(R, x, y, t, { ...o, pose: 'camina' }); R.recorte(null);
  } else r = AT.atom(R, x, y, t, { ...o, pose: 'senala' });
  if (o.farol !== false) farolito(r.mano[0], r.mano[1] - 1, t, { encendido: o.luz ?? 1 });
  return r;
};
const sombra = (x, y, w = 7) => { for (let i = -w; i <= w; i++) { const c = R.pget(x + i, y); if (c != null) R.pset(x + i, y, mez(c, K, 0.4)); if (Math.abs(i) < w - 2) R.pset(x + i, y + 1, mez(R.pget(x + i, y + 1) ?? K, K, 0.3)); } };
// una herramienta de mango con su cabeza: de la mano (x, y) hacia el ángulo a, largo l; tipo 'mazo' o 'pico'
const herramienta = (x, y, a, l, tipo = 'mazo') => {
  const c = Math.cos(a), s = Math.sin(a), M = hex('#a8743c'), ML = hex('#d8a868'), H = hex('#6a7480'), HL = hex('#b8c4d0'), HS = hex('#444c58');
  for (const b of [1, 0]) for (let i = -4; i <= l; i += 0.5) for (let j = -b - 0.5; j <= b + 0.5; j += 0.5) R.pset(Math.round(x + c * i - s * j), Math.round(y + s * i + c * j), b ? K : j < 0 ? ML : M);
  const w = tipo === 'mazo' ? 6 : 8, g = tipo === 'mazo' ? 3 : 1.4;
  for (const b of [1, 0]) for (let j = -w - b; j <= w + b; j += 0.5) { const e = tipo === 'mazo' ? g : g * (1 - Math.abs(j) / w * 0.6), cur = tipo === 'mazo' ? 0 : -Math.abs(j) * Math.abs(j) * 0.05; for (let i = -e - b; i <= e + b; i += 0.5) R.pset(Math.round(x + c * (l + i + cur) - s * j), Math.round(y + s * (l + i + cur) + c * j), b ? K : i > e * 0.3 ? HL : i < -e * 0.4 ? HS : H); }
  return [x + c * l, y + s * l];
};
'''

E['in-pared'] = ('La pared', r'''// IN-PARED (frases 17–18), cartela «1963». De la pared rota a la ciudad entera. Nueve planos:
// 1. «So far…»: tres arcos tallados en la roca, uno por cada lugar que ya hemos visto; por cada uno baja alguien con su luz
//    y Atom pasa por delante con el farol, encendiéndolos («gods», «dead»);
// 2. «But in 1963…»: la llanura con el tendido eléctrico; el vecino vuelve al pueblo con la carretilla y Atom lo sigue;
// 3. «…a man fixing up his house»: dos mazazos de prueba y el bueno: la pared se viene abajo («knocked down a wall»);
// 4. «…and found a room behind it»: desde dentro; el vecino se asoma con el farol, Atom salta y corre hacia el pasillo;
// 5. «…a staircase that kept going down»: GAG 7: escalón tras escalón, un ratón lo adelanta y él se sienta a medio bajar;
// 6. «…was a city»: la ciudad en corte se enciende piso a piso mientras Atom baja volando por el pozo («dug», picos);
// 7. «…stables, cellars and even a church»: cada sala actúa cuando la voz la nombra; un niño llega con sus cabras;
// 8. «No one knows…»: una figura a oscuras pica la roca («?»); con los cristianos se encienden los candiles y agrandan;
// 9. «…to hide from the armies»: el patio: la familia baja por la trampilla mientras el polvo cruza la llanura.''', COMUN + r'''
const a = (f) => en('pared', f), b = (f) => en('ciudad', f);
const P2 = a(0.249), P3 = a(0.48), P4 = a(0.656), P5 = a(0.824), P6 = b(0.0525), P7 = b(0.255), P8 = b(0.522), P9 = b(0.807), FIN = E.duracion;

// ── 1 · los tres arcos (fondo local) ─────────────────────────────────────────────────────────────────────────────
const ARCOS = [0, 1, 2].map((k) => ({ x0: 14 + k * 102, x1: 100 + k * 102, top: 40, base: 142 }));
const enArco = (A, x, y, m = 0) => { const r = (A.x1 - A.x0) / 2, cx = (A.x0 + A.x1) / 2, cy = A.top + r; if (y > A.base || x < A.x0 - m || x > A.x1 + m) return false; return y >= cy || Math.hypot(x - cx, y - cy) <= r + m; };
const TOBA = ['#2a1f22', '#40302c', '#5a4438', '#785c48', '#96765a', '#b4926e', '#d0b088', '#e8cea4'].map(hex);
const vn = (x, y, k) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, s = u * u * (3 - 2 * u), q = v * v * (3 - 2 * v); return lerp(lerp(ruido(i, j, k), ruido(i + 1, j, k), s), lerp(ruido(i, j + 1, k), ruido(i + 1, j + 1, k), s), q); };
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16), bay = (x, y) => BAY[(y & 3) * 4 + (x & 3)];
const tono = (v, x, y) => TOBA[lim(Math.floor(v + bay(x, y)), 0, 7)];
let muro = null;
const pintaMuro = () => {   // la roca tallada, a plena luz; se guarda una vez
  const B = R.nuevo(), prev = R.usar(B);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    let v = 3.6 + (vn(x / 24, y / 15, 1) - 0.5) * 2 + (vn(x / 6, y / 5, 2) - 0.5) * 1.1;
    const f = Math.floor(y / 7), g = (x + (f & 1) * 6 + Math.floor(ruido(f, 1, 3) * 5)) % 12; if (g < 3 && Math.abs((y % 7) - 2 - g) < 1 && ruido(Math.floor((x + (f & 1) * 6) / 12), f, 4) > 0.45) v -= 1.3;   // golpes de pico
    if (y > 154) { const w = 26 + (y - 154) * 0.6, c = (x - 160) / w + 40; v = 4.6 - (y - 154) * 0.05 + (vn(x / 9, y / 3, 6) - 0.5) * 1.4; if (c - Math.floor(c) < 0.05 || y === 163 || y === 173) v -= 1.8; if (y < 157) v = 6.4; }
    R.pset(x, y, tono(v, x, y));
  }
  // el friso tallado de encima: una greca sencilla entre dos molduras, y las bandas verticales entre arcos
  for (let x = 0; x < 320; x++) { for (const [y, v] of [[26, 6.6], [27, 5], [28, 1.4], [37, 6.4], [38, 1.2]]) if (x < 274 || y > 45) R.pset(x, y, tono(v, x, y)); const z = Math.abs((x % 12) - 6); if (x < 274) { R.pset(x, 30 + Math.round(z * 0.8), TOBA[1]); R.pset(x, 31 + Math.round(z * 0.8), TOBA[6]); } }
  for (const A of ARCOS) {
    for (let y = A.top - 8; y <= A.base + 12; y++) for (let x = A.x0 - 8; x <= A.x1 + 8; x++) {
      if (x < 0 || x > 319) continue; const r = (A.x1 - A.x0) / 2, cx = (A.x0 + A.x1) / 2, cy = A.top + r, an = Math.atan2(y - cy, x - cx);
      if (!enArco(A, x, y) && enArco(A, x, y, 6)) { const j = y < cy ? Math.floor((an + 7) * 7.4) : Math.floor(y / 9) + 90, fr = y < cy ? ((an + 7) * 7.4) % 1 : (y / 9) % 1; R.pset(x, y, fr < 0.13 ? TOBA[1] : tono(5.6 + (ruido(j, A.x0, 5) - 0.5) * 1.6 - (enArco(A, x, y, 1.4) ? 1.6 : 0) + (x < cx ? 0.5 : -0.5), x, y)); }
      if (!enArco(A, x, y, 6) && enArco(A, x, y, 7.4) && y <= A.base) R.pset(x, y, TOBA[0]);
    }
    R.rect(A.x0 - 8, A.base + 1, A.x1 + 8, A.base + 8, K); for (let x = A.x0 - 7; x <= A.x1 + 7; x++) for (let y = A.base + 1; y <= A.base + 7; y++) R.pset(x, y, y < A.base + 3 ? TOBA[7] : tono(4.6 - (y - A.base) * 0.3 - ((x - A.x0) % 22 === 0 ? 2 : 0), x, y));
  }
  // en las enjutas, un disco tallado
  for (const cx of [108, 210]) { R.disco(cx, 52, 7, TOBA[1]); R.disco(cx - 1, 51, 6, TOBA[5]); R.disco(cx, 52, 4, TOBA[2]); R.disco(cx, 52, 2, TOBA[6]); }
  R.usar(prev); return B;
};
// cada lugar, en su búfer, a 8 fotogramas por segundo (tres decorados enteros por fotograma serían demasiado)
const lugares = [
  { dx: 170, dy: 34, f: (q) => T.teotihuacan(R, q, { encuadre: 'paisaje', camara: 'general', hg: 1 }), c: 0, b: null },
  { dx: 86, dy: 20, f: (q) => T.qin(R, q, { encuadre: 'sala', camara: 'general' }), b: null },
  { dx: 118, dy: 30, f: (q) => T.malta(R, q, { encuadre: 'espirales', camara: 'general' }), b: null },
];
const verLugar = (k, t) => { const L = lugares[k], q = Math.floor(t * 8 + k / 3) / 8; if (L.q !== q) { L.b = L.b ?? R.nuevo(); const prev = R.usar(L.b); try { L.f(Math.max(0, q)); } finally { R.recorte(null); R.usar(prev); } L.q = q; } return L.b; };
const ESC = 8;   // los escalones de cada arco: 4 de 8 × 8, por la izquierda
const sueloArco = (A, x) => { const n = Math.floor((x - A.x0) / ESC); return n >= 4 ? A.base : A.base - (4 - Math.max(0, n)) * ESC; };
const p1 = (t) => {
  muro = muro ?? pintaMuro(); const B = R.buf, ax = Math.round(lerp(-14, 150, suave(t, 1.2, 4.3)) + 184 * suave(t, 5, 7.6)), quieto = t > 4.3 && t < 5;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, d = Math.hypot(x - ax - 10, (y - 160) * 1.15), l = 0.42 + 0.62 * Math.max(0, 1 - d / 105); B[i] = mez(hex('#1c1626'), muro[i], lim(Math.floor(l * 9 + bay(x, y)) / 9)); }
  ARCOS.forEach((A, k) => {
    const S = verLugar(k, t), L = lugares[k], luz = [suave(t, 1.5, 2.6), suave(t, 2.3, 3.6), suave(t, 3.2, 4.6)][k];
    for (let y = A.top; y <= A.base; y++) for (let x = A.x0; x <= A.x1; x++) { if (!enArco(A, x, y)) continue; const c = S[(y - A.top + L.dy) * 320 + (x - A.x0 + L.dx)], som = !enArco(A, x - 3, y - 4) ? 0.5 : 1; R.pset(x, y, mez(hex('#1a1626'), c, (0.35 + 0.65 * luz) * som)); }
    // los escalones por los que se baja
    for (let n = 0; n < 4; n++) { const x0 = A.x0 + n * ESC, y0 = A.base - (4 - n) * ESC; for (let y = y0; y <= A.base; y++) for (let x = x0; x < x0 + ESC; x++) R.pset(x, y, y === y0 ? TOBA[7] : x === x0 + ESC - 1 ? TOBA[1] : tono(4.3 - (y - y0) * 0.07 + (vn(x / 3, y / 3, 9) - 0.5) * 1.4, x, y)); }
    for (let x = A.x0 + 32; x <= A.x1; x++) for (let j = 0; j < 3; j++) R.pset(x, A.base - j, j === 2 ? TOBA[6] : TOBA[3]);
  });
  // los que bajan, cada uno con su luz
  const baja = (k, t0, t1, hasta) => { const A = ARCOS[k], u = lin(t, t0, t1), x = Math.round(lerp(A.x0 - 20, A.x0 + hasta, u)); return { A, x, y: sueloArco(A, x + 7) - (x + 7 >= A.x0 + 32 ? 2 : 0), anda: u > 0 && u < 1 }; };
  const dioses = en('pared', 0.142), muertos = en('pared', 0.178);
  { const m = baja(0, 1.5, 4.1, 42), alza = t > dioses; R.recorte([m.A.x0, m.A.top + 14, m.A.x1, m.A.base]); const r = R.actor(EL.sacerdoteIN, m.x, m.y, t, { dir: 1, anda: m.anda, sostiene: [m.x + 24, m.y - (alza ? 21 : 14)], sonrisa: alza }); T.a_antorchaMano(R, r.mano[0], r.mano[1], t); R.recorte(null); }
  { const m = baja(1, 2, 4.7, 44), inc = t > muertos ? 1 : 0; R.recorte([m.A.x0, m.A.top, m.A.x1, m.A.base]); const r = R.actor(EL.medicoQin2IN, m.x, m.y, t, { dir: 1, anda: m.anda, sostiene: [m.x + 20, m.y - (inc ? 12 : 17)], parpadea: inc && t < muertos + 1.3 ? true : undefined }); T.a_farolMano(R, r.mano[0], r.mano[1], t); R.recorte(null); }
  { const m = baja(2, 2.6, 5.2, 40); R.recorte([m.A.x0, m.A.top, m.A.x1, m.A.base]); const r = R.actor(EL.neoliticaIN, m.x, m.y, t, { dir: 1, anda: m.anda, sostiene: true, sonrisa: t > 5.3 }), [mx, my] = r.mano; R.rect(mx - 4, my - 3, mx + 5, my, K); R.rect(mx - 3, my - 2, mx + 4, my - 1, hex('#c8784a')); T.a_llama(R, mx + 0.5, my - 3, t, 0.8); R.recorte(null); }
  // Atom, por delante, con el farol
  sombra(ax, 171); atomFarol(ax, 170, t, { dir: 1, anda: !quieto && t > 1.2, cara: quieto ? 'sorpresa' : 'sonrisa' });
};

// ── 2 · la llanura, 1963 ─────────────────────────────────────────────────────────────────────────────────────────
const poste = (x, y, h) => { R.rect(x - 1, y - h, x + 1, y, K); R.rect(x, y - h, x, y, hex('#a07a50')); const w = Math.max(3, Math.round(h * 0.16)); R.rect(x - w - 1, y - h + 3, x + w + 1, y - h + 5, K); R.rect(x - w, y - h + 4, x + w, y - h + 4, hex('#8a6440')); for (const s of [-w, w]) { R.rect(x + s - 1, y - h + 1, x + s, y - h + 2, hex('#d8e8e8')); } sombra(x + 1, y + 1, 4); return [[x - w, y - h + 1], [x + w, y - h + 1]]; };
const cable = (p, q, t, k) => { const n = Math.abs(q[0] - p[0]); for (let i = 0; i <= n; i++) { const u = i / Math.max(1, n); R.pset(Math.round(lerp(p[0], q[0], u)), Math.round(lerp(p[1], q[1], u) + Math.sin(u * Math.PI) * (n * 0.075 + Math.sin(t * 1.3 + k) * 0.5)), hex('#4a4250')); } };
const carretilla = (x, y, t, mx, my) => {   // (x, y): donde toca la rueda; va hacia la izquierda y las varas llegan a la mano
  sombra(x + 9, y, 14); const M = hex('#8a5a30'), ML = hex('#c08a50'), gira = -x / 4;
  for (const d of [0, 1]) R.linea(x + 2, y - 5 + d, mx, my + d, d ? K : ML);
  R.linea(x + 17, y - 8, x + 18, y, K); R.linea(x + 16, y - 8, x + 17, y, ML);
  R.poligono([[x + 1, y - 15], [x + 22, y - 15], [x + 18, y - 6], [x + 5, y - 6]], K); R.poligono([[x + 2, y - 14], [x + 21, y - 14], [x + 17, y - 7], [x + 6, y - 7]], hex('#3a7a8a')); R.linea(x + 3, y - 14, x + 20, y - 14, hex('#7ab8c4')); R.linea(x + 7, y - 8, x + 16, y - 8, hex('#265460'));
  R.disco(x + 9, y - 18, 5, K); R.disco(x + 9, y - 18, 4, hex('#ece4d0')); R.disco(x + 8, y - 19, 2, hex('#ffffff')); R.rect(x + 7, y - 24, x + 11, y - 22, K); R.rect(x + 8, y - 23, x + 10, y - 23, hex('#c8bca0'));   // el saco de cal
  herramienta(x + 14, y - 14, -1.15, 12, 'mazo');
  R.disco(x, y - 4, 4.4, K); R.disco(x, y - 4, 3, hex('#6a6470')); R.disco(x, y - 4, 1.6, K); for (let q = 0; q < 3; q++) { const A = gira + q * 1.05; R.linea(x - Math.cos(A) * 3, y - 4 - Math.sin(A) * 3, x + Math.cos(A) * 3, y - 4 + Math.sin(A) * 3, hex('#c8c0c8')); }
};
const p2 = (t) => {
  T.derinkuyu(R, t, { encuadre: 'llanura', camara: 'general', ejercito: 0 });
  const p = [poste(312, 176, 98), poste(238, 142, 60), poste(186, 130, 38), poste(150, 124, 24)]; for (let k = 0; k < 3; k++) for (const s of [0, 1]) cable(p[k][s], p[k + 1][s], t, k + s);
  const pueblo = a(0.41), v = va([[P2 - 0.4, 262, 161], [pueblo - 0.1, 168, 161]], t, -1), señala = t > pueblo && t < pueblo + 1.5;
  const u = va([[P2 - 0.4, 326, 168], [pueblo + 0.5, 214, 168]], t, -1), salta = t > pueblo + 0.9 && t < pueblo + 1.5 ? Math.round(Math.abs(Math.sin((t - pueblo - 0.9) * 5.2)) * 6) : 0;
  const mano = [v.x - 3, v.y - 8]; carretilla(v.x - 32, v.y, t, mano[0], mano[1]);
  R.actor(EL.vecinoIN, v.x, v.y, t, señala ? { dir: -1, dedo: true, habla: Math.sin(t * 11) > 0 } : { dir: -1, anda: v.anda, sostiene: mano, sonrisa: true });
  if (salta) { sombra(u.x, 168, 5); AT.atom(R, u.x, 168 - salta, t, { dir: -1, pose: 'brazos', cara: 'sorpresa' }); T.c_gagIN(R, u.x + 14, 169, t, { tipo: 'farol', escala: 0.55, encendido: 0, halo: false }); } else { sombra(u.x, 169, 6); atomFarol(u.x, 168, t, { dir: -1, anda: u.anda, cara: 'sonrisa', luz: 0.0 }); }
  if (v.anda) for (let k = 0; k < 6; k++) { const f = (t * 1.5 + k / 6) % 1; R.disco(v.x + 6 + f * 22 + k * 2, v.y - 1 - f * 5, 1 + f * 2, mez(hex('#e8cc98'), hex('#d8b880'), f)); }
  T.derinkuyuDelante(R, t, { encuadre: 'llanura', camara: 'general' });
};

// ── 3 · la casa: el mazo ─────────────────────────────────────────────────────────────────────────────────────────
const G1 = a(0.533), G2 = a(0.572), G3 = a(0.602), cae = a(0.639);
const p3 = (t) => {
  const g = Math.max(...[G1, G2, G3].map((q) => (t >= q && t < q + 0.4 ? 1 - (t - q) / 0.4 : 0))), rot = t < G1 ? 0 : t < G2 ? 0.05 : t < G3 ? 0.13 : 0.13 + 0.87 * lin(t, G3, cae);
  const o = { encuadre: 'casa', camara: 'general', rotura: rot, golpe: g }; T.derinkuyu(R, t, o);
  const huye = t > G3 + 0.18, v = huye ? va([[G3 + 0.18, 170, 160], [G3 + 0.6, 146, 160]], t, 1) : { x: 170, y: 160 };
  // el ángulo del mazo: atrás y arriba, y el golpe seco
  const atras = -2.5, da = -1.12, ang = (() => { for (const q of [G1, G2, G3]) { if (t < q - 0.09) return lerp(da, atras, suave(t, q - 0.5, q - 0.16)); if (t < q + 0.12) return lerp(atras, da, lin(t, q - 0.09, q)); } return da; })();
  if (!huye) { const r = R.actor(EL.vecinoIN, v.x, 160, t, { dir: 1, sostiene: [v.x + 22, 160 - 20], enfado: t < G1 - 0.1 ? false : ang < -1.6 }); herramienta(r.mano[0], r.mano[1], ang, 22); }
  else { const r = R.actor(EL.vecinoIN, v.x, 160, t, { dir: 1, sorpresa: true, sostiene: [v.x + 20, 152] }); herramienta(r.mano[0], r.mano[1] + 2, 1.35, 9); }
  // Atom sostiene el cubo y, con cada golpe, da un bote; al caer la pared se cubre de cal
  const bote = g > 0.4 ? Math.round((g - 0.4) * 9) : 0, blanco = t > G3 + 0.5;
  sombra(112, 171, 6); const r = AT.atom(R, 112, 170 - bote, t, { dir: 1, pose: huye ? 'brazos' : 'sostiene', cara: huye || g > 0.3 ? 'sorpresa' : 'sonrisa' }); if (!huye) farolito(r.mano[0] + 1, r.mano[1] - 3, t, { escala: 0.5, encendido: 0, halo: false }); else T.c_gagIN(R, 94, 171, t, { tipo: 'farol', escala: 0.55, encendido: 0, halo: false });
  if (blanco) for (let k = 0; k < 26; k++) { const x = 106 + Math.floor(ruido(k, 1, 5) * 13), y = 150 + Math.floor(ruido(k, 2, 5) * 12); if (lin(t, G3 + 0.5, G3 + 0.9) > ruido(k, 3, 5)) R.pset(x, y, hex('#fbf4e4')); }
  T.derinkuyuDelante(R, t, o);
};

// ── 4 · la habitación escondida ──────────────────────────────────────────────────────────────────────────────────
const p4 = (t) => {
  const salta = P4 + 1.15, cae4 = salta + 0.5, corre = a(0.79);
  // Atom: asoma por el hueco, salta a este lado y corre al pasillo
  const A = t < salta ? { x: Math.round(lerp(196, 176, suave(t, P4 + 0.35, salta - 0.1))), y: 155, s: 0 } : t < cae4 ? { x: Math.round(lerp(176, 134, lin(t, salta, cae4))), y: Math.round(lerp(155, 168, lin(t, salta, cae4)) - Math.sin(lin(t, salta, cae4) * Math.PI) * 14), s: 1 } : { ...va([[cae4 + 0.15, 134, 168], [P5 - 0.75, 78, 162]], t, -1), s: 2 };
  const mete = suave(t, P5 - 1.1, P5 - 0.5), vx = Math.round(lerp(176, 142, suave(t, P4 - 0.2, P4 + 0.7))), L0 = [vx - 6, 143], L1 = [A.x - 11, A.y - 8], u = suave(t, salta, cae4 + 0.3), F = [lerp(L0[0], L1[0], u) - mete * 4, lerp(L0[1], L1[1], u) - mete * 14];
  const o = { encuadre: 'casa', camara: 'cerca', farol: F, polvo: 0.9 * (1 - lin(t, P4 + 0.2, P4 + 1.6)) }; T.derinkuyu(R, t, o);
  const señala = t > a(0.755);
  if (A.s === 0) { R.recorte([126, 84, 196, 158]); AT.atom(R, A.x, A.y, t, { dir: -1, pose: 'camina', cara: 'sorpresa' }); R.recorte(null); }
  R.recorte([126, 84, 196, 158]); const r = R.actor(EL.vecinoIN, vx, 155, t, señala ? { dir: -1, dedo: true, habla: Math.sin(t * 10) > 0 } : { dir: -1, anda: t < P4 + 0.7, sostiene: true, sorpresa: t > P4 + 0.7 }); if (!señala) farolito(r.mano[0] - 1, r.mano[1] - 5, t); R.recorte(null);
  T.derinkuyuDelante(R, t, o);
  if (A.s > 0) { sombra(A.x, A.y + 1, 6); if (A.s === 1) { const q = AT.atom(R, A.x, A.y, t, { dir: -1, pose: 'brazos', cara: 'sonrisa' }); farolito(q.mano[0], q.mano[1], t); } else atomFarol(A.x, A.y, t, { dir: -1, anda: A.anda, cara: 'sorpresa' }); }
};

// ── 5 · GAG 7: la escalera que sigue bajando ─────────────────────────────────────────────────────────────────────
const p5 = (t) => {
  const PX = 13, g0 = P5 + 0.1, sienta = a(0.952), sigue = b(0.018);
  const x = Math.round(lerp(26, 154, lin(t, g0, sienta - 0.25))), piso = (v) => (v < 30 ? 60 : Math.round(60 + 5.5 * (Math.floor((v - 30) / PX) + 1)));
  const sentado = t > sienta, y = piso(x), alza = suave(t, sigue, sigue + 0.6);
  const Fx = x + (sentado ? 13 : 11), Fy = sentado ? y + 2 - alza * 12 : y - 8;
  T.derinkuyu(R, t, { encuadre: 'escalera', camara: 'general', farol: [Fx, Fy], alcance: 70 + alza * 34 });
  // el vecino se queda arriba, mirando por el hueco
  R.actor(EL.vecinoIN, 6, 60, t, { dir: 1, dedo: t > P5 + 0.8 && t < P5 + 2.2, habla: t > P5 + 0.8 && t < P5 + 2.2 && Math.sin(t * 10) > 0, sorpresa: t > sienta });
  // el ratón: baja a saltitos, lo adelanta y sigue
  { const u = lin(t, P5 + 1.6, P6 + 0.4), mx = Math.round(lerp(34, 268, u)), my = piso(mx), s = Math.floor(t * 9) % 2; R.rect(mx - 4, my - 4, mx + 4, my - 1, K); R.rect(mx - 3, my - 4, mx + 3, my - 1, hex('#b8aab0')); R.rect(mx + 3, my - 3, mx + 5, my - 2, hex('#d8ccd0')); R.pset(mx + 6, my - 2, hex('#f0a0a0')); R.pset(mx + 4, my - 3, K); R.rect(mx + 1, my - 6, mx + 2, my - 4, hex('#e8a8b0')); R.linea(mx - 5, my - 2, mx - 9, my - 4 - s, hex('#d08890')); R.pset(mx - 2 + s, my, K); R.pset(mx + 2 - s, my, K); }
  if (!sentado) { sombra(x, y, 5); atomFarol(x, y, t, { dir: 1, anda: t > g0, cara: 'sonrisa' }); }
  else {   // sentado en el escalón: el cuerpo detrás del canto y las piernas colgando
    R.recorte([0, 0, 319, y - 1]); AT.atom(R, x, y + 4, t, { dir: 1, pose: alza > 0.3 ? 'senala' : 'quieto', cara: alza > 0.3 ? 'sorpresa' : 'triste' }); R.recorte(null);
    const col = Math.round(Math.sin(t * 5)); for (const [d, q] of [[3, 0], [6, col]]) { R.rect(x + d - 1, y - 3, x + d + 1, y + 2, K); R.rect(x + d, y - 2, x + d, y + 1, hex('#f4ecd8')); R.rect(x + d - 1, y + 2, x + d + 4, y + 4, K); R.rect(x + d, y + 3, x + d + 3, y + 3, hex('#d83a2a')); if (q > 0) R.pset(x + d + 4, y + 2, K); }
    if (alza <= 0.02) { T.c_gagIN(R, x + 13, piso(x + 13) + 1, t, { tipo: 'farol', escala: 0.55, radio: 26 }); for (let k = 0; k < 3; k++) { const f = (t * 1.1 + k / 3) % 1; R.rect(Math.round(x - 8 - f * 6 + k * 8), Math.round(y - 14 - f * 8), Math.round(x - 8 - f * 6 + k * 8), Math.round(y - 13 - f * 8), hex('#a8d8f0')); } }
    else farolito(x + 11, y - 6 - alza * 3, t);
  }
};

// ── 6 · la ciudad en corte ───────────────────────────────────────────────────────────────────────────────────────
const cava = (x, y, t, k, dir) => {   // un picador de 10 px, a la escala de la gente de la ciudad, que muerde la roca
  const u = (t * 2.1 + k * 0.4) % 1, da = u < 0.2; const c = [hex('#c83a3a'), hex('#3a6ab0'), hex('#d8a030')][k % 3];
  R.rect(x - 2, y - 9, x + 1, y - 1, K); R.rect(x - 1, y - 9, x, y - 7, hex('#e0a878')); R.rect(x - 1, y - 6, x, y - 3, c); R.pset(x - 1, y - 1, hex('#5a3a2a')); R.pset(x - 1, y - 10, hex('#3a2418')); R.pset(x, y - 10, hex('#3a2418'));
  const A = da ? 0.1 : -1.5; R.linea(x + dir, y - 5, x + dir * Math.round(1 + Math.cos(A) * 6), y - 5 + Math.round(Math.sin(A) * 6), hex('#c89058')); const hx = x + dir * Math.round(1 + Math.cos(A) * 6), hy = y - 5 + Math.round(Math.sin(A) * 6); R.rect(hx, hy - 1, hx, hy + 1, hex('#c8d0d8'));
  if (u < 0.5) for (let q = 0; q < 5; q++) R.pset(Math.round(x + dir * 7 - dir * u * 8 * ruido(q, k, 1)), Math.round(y - 5 - 6 * u + 24 * u * u + q % 2), hex('#f0dcb8'));
};
const p6 = (t) => {
  const u = lin(t, P6 + 0.25, b(0.2)), roca = b(0.155);
  const g = T.derinkuyu(R, t, { encuadre: 'ciudad', camara: 'general', pisos: u, bajan: 14 });
  // «dug into volcanic rock so soft…»: a la derecha del telar, dos picadores abren una sala nueva
  { const w = Math.round(4 + 27 * lin(t, roca - 0.2, b(0.25))), x0 = 267; for (let x = x0; x <= x0 + w; x++) for (let y = 41; y <= 54; y++) { const e = x - x0 > w - 4 ? (x - x0 - w + 4) * 1.4 + ruido(x, 1) * 2 : 0, te = 41 + e + (y < 44 ? ruido(x >> 1, 2) * 2 : 0); if (y < te) continue; R.pset(x, y, y < te + 1.2 || y === 54 || x === x0 + w ? K : y === 53 ? hex('#fff0cc') : ruido(x, y, 3) > 0.86 ? hex('#d0b48c') : u > 0.15 ? hex('#ecd8b0') : hex('#5a5058')); }
    if (u > 0.15) { cava(x0 + w - 8, 53, t, 0, 1); if (w > 17) cava(x0 + w - 19, 53, t, 1, 1); for (let k = 0; k < w / 3; k++) R.pset(x0 + w - 6 + Math.floor(ruido(k, 5) * 6), 52 - Math.floor(ruido(k, 6) * 3), k % 2 ? hex('#c8a878') : hex('#a08058')); } }
  // Atom baja por el pozo, encendiendo cada piso; al fondo se queda mirando los picos
  const y = Math.round(lerp(22, 158, u)); AT.luciernaga(R, 190, y, t, { brillo: 1, cara: u < 1 ? 'sorpresa' : 'sonrisa', dir: Math.sin(t * 2) > 0 ? 1 : -1 });
};

// ── 7 · establo, bodega, cocina e iglesia ────────────────────────────────────────────────────────────────────────
const cantaro = (x, y) => { R.rect(x - 1, y - 8, x + 2, y - 7, K); R.disco(x + 0.5, y - 3, 4, K); R.disco(x + 0.5, y - 3, 3, hex('#c8784a')); R.rect(x - 1, y - 5, x, y - 3, hex('#f0a878')); R.rect(x, y - 7, x + 1, y - 7, hex('#c8784a')); };
const heno = (x, y) => { R.disco(x, y, 5, K); R.disco(x, y, 4, hex('#e0b850')); for (let k = 0; k < 7; k++) { const A = k * 0.9; R.linea(x, y, Math.round(x + Math.cos(A) * 5), Math.round(y + Math.sin(A) * 4), k % 2 ? hex('#f8dc88') : hex('#a87c28')); } };
const cabrita = (x, y, t, c, dir = 1) => { const L = hex(c), S = mez(L, K, 0.35), px = (i, j, w, h2, col) => { const x0 = dir > 0 ? x + i : x - i - w + 1; R.rect(x0, y - j, x0 + w - 1, y - j + h2 - 1, col); }, s = Math.floor(t * 7) % 2; sombra(x + 5 * dir, y, 7);
  px(-1, 10, 13, 7, K); px(0, 9, 11, 5, L); px(0, 6, 11, 2, S); for (const [i, q] of [[1, s], [3, 1 - s], [8, s], [10, 1 - s]]) { px(i - 1, 4, 3, 4, K); px(i, 4, 1, 3 + q * 0, q ? L : S); } px(10, 15, 8, 7, K); px(11, 14, 6, 5, L); px(15, 12, 1, 1, K); px(12, 17, 1, 3, hex('#8a7a5a')); px(14, 17, 1, 3, hex('#8a7a5a')); px(15, 9, 1, 2, L); px(-2, 11, 2, 3, K); };
const p7 = (t) => {
  const o = { encuadre: 'ciudad', camara: 'cerca' }; T.derinkuyu(R, t, o);
  const est = b(0.265), bod = b(0.3), igl = b(0.344), miles = b(0.383), anim = b(0.452);
  // establo: él lleva un brazado de heno al burro
  { const v = va([[P7 - 0.3, 124, 84], [est + 0.6, 96, 84]], t, -1), r = R.actor(EL.capadocioIN, v.x, 84, t, { dir: -1, anda: v.anda, sostiene: true, sonrisa: t > est + 0.6 }); if (t < est + 1.7) heno(r.mano[0] - 1, r.mano[1] - 2); else for (let k = 0; k < 8; k++) R.linea(84 + k * 2, 84, 85 + k * 2 + k % 3, 81, hex(k % 2 ? '#e0b850' : '#f8dc88')); }
  // bodega: ella llena su cántaro y se vuelve
  { const v = va([[P7, 196, 84], [bod, 226, 84], [igl + 0.2, 226, 84], [miles + 0.6, 200, 84]], t, 1), r = R.actor(EL.capadociaIN, v.x, 84, t, { dir: v.dir, anda: v.anda, sostiene: true, sonrisa: t > bod + 0.5 }); cantaro(r.mano[0], r.mano[1] - 2); }
  // iglesia: una vela que se enciende delante de la cruz
  { const v = va([[P7 + 0.6, 176, 168], [igl, 194, 168]], t, 1), q = { ...EL.capadociaIN, pal: { ...EL.capadociaIN.pal, C: hex('#4a7a5a'), c: hex('#345a42'), F: hex('#4a7a5a') } }, r = R.actor(q, v.x, 168, t, { dir: 1, anda: v.anda, sostiene: [v.x + 20, 152] }), [mx, my] = r.mano; R.rect(mx - 1, my - 7, mx + 1, my, K); R.rect(mx, my - 6, mx, my, hex('#f8f0d8')); if (t > igl) T.a_llama(R, mx + 0.5, my - 7, t, 0.7); }
  { const v = va([[igl + 0.5, 262, 168], [miles, 240, 168]], t, -1); if (t > igl + 0.5) R.actor({ ...EL.capadocioIN, pal: { ...EL.capadocioIN.pal, C: hex('#8a6a3a'), c: hex('#6a4e28'), Q: hex('#3a5a6a'), q: hex('#2a424e') } }, v.x, 168, t, { dir: -1, anda: v.anda, parpadea: t > miles + 0.3 ? Math.sin(t * 0.9) > -0.4 : undefined }); }
  [[EL.capadocioNinoIN, 0.9, 222, 171, null], [EL.capadociaIN, 1.5, 256, 171, ['#8a5a8a', '#6a4068']]].forEach(([d, q, xf, y, c]) => { const v = va([[miles + q - 1, 290, y], [miles + q + (290 - xf) / 45 - 0.6, xf, y]], t, -1); if (v.x > 283) return; R.recorte([0, 0, 278, 179]); R.actor(c ? { ...d, pal: { ...d.pal, C: hex(c[0]), c: hex(c[1]), F: hex(c[0]) } } : d, v.x, y, t, { dir: -1, anda: v.anda, sonrisa: !v.anda }); R.recorte(null); });
  // cocina: llegan el niño y sus cabras («with their animals»), y Atom, que ya estaba junto al fuego, les hace sitio
  const n = va([[miles - 0.5, -26, 168], [anim + 0.3, 62, 168]], t, 1); const ax = Math.round(lerp(100, 124, suave(t, anim - 0.5, anim + 0.4)));
  sombra(ax, 169, 6); atomFarol(ax, 168, t, { dir: -1, anda: t > anim - 0.5 && t < anim + 0.4, cara: t > anim ? 'sorpresa' : 'sonrisa' });
  if (t > miles - 0.5) { cabrita(n.x - 24, 168, n.anda ? t : 0, '#f0e4cc'); cabrita(n.x - 48, 169, n.anda ? t + 0.07 : 0, '#a87448'); R.actor(EL.capadocioNinoIN, n.x, 168, t, { dir: 1, anda: n.anda, brazos: !n.anda && t > anim + 0.4 && t < anim + 1.2, sonrisa: true }); }
  T.derinkuyuDelante(R, t, o);
};

// ── 8 · quién cavó ───────────────────────────────────────────────────────────────────────────────────────────────
const cristianos = b(0.725), agranda = b(0.782);
const p8 = (t) => {
  const hay = suave(t, cristianos - 0.5, cristianos + 0.8), ritmo = 0.82, f = ((t - P8) % ritmo) / ritmo, n = Math.floor((t - P8) / ritmo);
  const o = { encuadre: 'escalera', camara: 'cerca', farol: hay > 0.05 ? [lerp(140, 160, hay), lerp(166, 120, hay)] : [140, 166], alcance: 1.6 + hay * 7.4, lamparas: hay }; T.derinkuyu(R, t, o);
  const da = f < 0.12 ? lin(f, 0, 0.12) : f < 0.3 ? 1 : 1 - suave(f, 0.3, 0.9), ang = lerp(-2.2, -0.35, da);
  // la figura desconocida: de espaldas a la luz, casi una sombra
  const osc = (def) => { const p = {}; for (const [k, c] of Object.entries(def.pal)) p[k] = mez(c, hex('#241a24'), 0.72 * (1 - hay)); return { ...def, pal: { ...p, S: mez(hex('#d89a68'), hex('#241a24'), 0.72 * (1 - hay)), s: mez(hex('#a86c44'), hex('#241a24'), 0.72 * (1 - hay)) } }; };
  const r = R.actor(osc(EL.capadocioIN), 174, 166, t, { dir: 1, sostiene: [196, 150] }); herramienta(r.mano[0], r.mano[1], ang, 15, 'pico');
  const [ix, iy] = [211, 142]; if (f < 0.5 && t > P8 + 0.1) for (let k = 0; k < 14; k++) { const v = f * 2, x = ix - v * 22 * (0.3 + ruido(k, n, 1)), y = iy - 14 * v * ruido(k, n, 2) + 30 * v * v; if (y < 175) R.rect(Math.round(x), Math.round(y), Math.round(x) + (k % 3 === 0 ? 1 : 0), Math.round(y) + (k % 3 === 0 ? 1 : 0), k % 2 ? hex('#f0dcb8') : hex('#b89468')); }
  for (let q = 0; q < Math.min(17, 6 + n * 2); q++) { const [px, py, pr] = [[196, 172, 3], [206, 173, 2.4], [189, 174, 2], [201, 169, 2.4], [212, 174, 2], [193, 169, 2], [185, 175, 1.5], [207, 169, 2], [198, 166, 2], [216, 172, 1.6], [181, 173, 1.4], [203, 165, 1.6], [190, 166, 1.4], [210, 166, 1.5], [199, 163, 1.4], [178, 175, 1.2], [219, 175, 1.3]][q]; const pc = lerp(0.45, 1, hay); R.disco(px, py, pr + 1.2, mez(K, hex('#4a382e'), pc)); R.disco(px, py, pr + 0.4, mez(K, hex('#a88c6c'), pc)); R.disco(px - 0.6, py - 0.9, pr * 0.7, mez(K, hex('#e8d6b4'), pc)); }
  // Atom, en primer término, se pregunta; luego alza el farol
  const quien = en('ciudad', 0.6); sombra(122, 175, 6);
  if (hay < 0.3) { T.c_gagIN(R, 140, 175, t, { tipo: 'farol', escala: 0.6, radio: 30 }); AT.atom(R, 122, 174, t, { dir: 1, pose: 'piensa', cara: 'normal' }); } else atomFarol(122, 174, t, { dir: 1, cara: 'sonrisa' });
  if (t > quien && hay < 0.3) { const s = Math.round(Math.sin(t * 3) * 1.4); R.disco(122, 143 + s, 8, K); R.disco(122, 143 + s, 7, hex('#f8f0dc')); R.icono('?', 119, 139 + s, K); }
  // los que la agrandaron: una mujer sube con la cesta de cascotes
  if (hay > 0) { const u = lin(t, cristianos - 0.1, P9 + 0.3), y = Math.round(lerp(134, 172, u)), x = Math.round(lerp(150, 147, u)), q = R.actor(EL.capadociaIN, x, y, t, { dir: -1, anda: true, sostiene: true }); R.rect(q.mano[0] - 6, q.mano[1] - 4, q.mano[0] + 4, q.mano[1] + 2, K); R.rect(q.mano[0] - 5, q.mano[1] - 3, q.mano[0] + 3, q.mano[1] + 1, hex('#b8843c')); for (let k = 0; k < 4; k++) R.rect(q.mano[0] - 5 + k * 2, q.mano[1] - 6 + k % 2, q.mano[0] - 4 + k * 2, q.mano[1] - 4, k % 2 ? hex('#e8d4b0') : hex('#b89468')); }
  T.derinkuyuDelante(R, t, o);
};

// ── 9 · esconderse ───────────────────────────────────────────────────────────────────────────────────────────────
const hato = (x, y, c) => { R.disco(x, y, 6, K); R.disco(x, y, 5, hex(c)); R.disco(x - 1, y - 2, 2.4, mez(hex(c), 0xffffffff, 0.35)); R.rect(x - 1, y - 8, x + 1, y - 5, K); R.pset(x, y - 7, hex(c)); };
const p9 = (t) => {
  const o = { encuadre: 'llanura', camara: 'cerca', ejercito: suave(t, P9, FIN) }; const g = T.derinkuyu(R, t, o), ejer = b(0.93);
  const familia = [
    { d: EL.capadociaIN, x0: 112, c: '#c84a3a' }, { d: EL.capadocioNinoIN, x0: 86 }, { cabra: '#f0e4cc', x0: 60 }, { d: { ...EL.capadociaIN, pal: { ...EL.capadociaIN.pal, C: hex('#4a7a5a'), c: hex('#345a42'), F: hex('#4a7a5a') } }, x0: 30, c: '#4a7ab0' }];
  const ACT = (def, x, t, op, hatillo) => { const y = g.baja(x); const r = R.actor(def, x - 7, y, t, op); if (hatillo) hato(r.mano[0], r.mano[1] - 1, hatillo); return r; };
  const bajan = familia.map((f) => ({ ...f, x: Math.round(f.x0 + (t - P9) * 42) })).filter((f) => f.x < 204);
  // el último: mira a la llanura, llama a los demás y baja detrás
  const ido = ejer + 0.75, pa = va([[P9 + 0.4, -20, 168], [P9 + 2.9, 100, 168], [ido, 100, 168], [ido + 1.7, 172, 168]], t, 1);
  if (pa.x > 124) bajan.push({ d: EL.capadocioIN, x: pa.x + 7 });
  for (const f of bajan.sort((p, q) => p.x - q.x)) { if (f.cabra) cabrita(f.x - 7, g.baja(f.x), t, f.cabra); else ACT(f.d, f.x, t, { dir: 1, anda: true, sostiene: f.c ? true : undefined }, f.c); }
  T.derinkuyuDelante(R, t, o);
  if (pa.x <= 124) R.actor(EL.capadocioIN, pa.x, pa.y, t, pa.anda ? { dir: 1, anda: true } : { dir: 1, dedo: t > ejer - 0.5, sorpresa: t > ejer && t < ejer + 0.6, habla: Math.sin(t * 10) > 0 });
  // Atom, al otro lado de la trampilla, les alumbra los peldaños
  sombra(222, 174, 6); atomFarol(222, 173, t, { dir: t > ejer && t < ejer + 0.8 ? 1 : -1, cara: t > ejer ? 'sorpresa' : 'sonrisa' });
};
const año = (t) => (t < P2 ? null : t < P6 ? 1963 : t < P8 ? 900 : t < P9 ? 700 : 900);
const efectos = [[1.7, 'pasos'], [en('pared', 0.142), 'brillo'], [P2 + 0.3, 'carro'], [a(0.45), 'pop'], [G1, 'golpecito'], [G2, 'golpecito'], [G3, 'avalancha'], [P4 + 1.6, 'toc'], [a(0.79), 'pasos'], [P5 + 0.4, 'pasos'], [a(0.952), 'boing'], [P6 + 0.3, 'whoosh'], [b(0.2), 'brillo'], [b(0.3), 'burbujas'], [b(0.344), 'arranque'], [P8 + 0.1, 'golpecito'], [P8 + 1.74, 'golpecito'], [P8 + 3.38, 'golpecito'], [b(0.725), 'arranque'], [P9 + 0.3, 'pasos'], [b(0.92), 'carro']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9]], { cartela: '1963', efectos, año });
''')

E['in-refugio'] = ('El refugio', r'''// IN-REFUGIO (frases 19–20), cartela «1909». La ternura del episodio: luz cálida, calma, nadie en peligro. Nueve planos:
// 1. «And notice…» (sin año, como el 2): la maqueta entera; Atom, colgado de la cuerda junto al pozo, suelta una pluma y baja mirándola («breathe»);
// 2. «very deep shafts…»: 1909, el corte del pozo: la pluma llega a la cocina y la anciana la atrapa; Atom sube en el cubo;
// 3. «…rolled a round stone»: dos vecinos la empujan y cierra («sealed»); Atom, que bajaba por fuera, no llega a tiempo;
// 4. «…impossible to open from outside»: GAG 8: llama con los nudillos, empuja, resbala y dos ojos se asoman al agujero;
// 5. «And it wasn't so long ago…»: la boca del pozo: baja el cubo, una mujer lo coge y otros llegan con mantas y farol;
// 6. «…an English scholar…»: llega, se sienta en el banco con la anciana y apunta lo que ella le cuenta («learned that»);
// 7. «…when news came…»: un vecino trae la noticia, las caras se apagan y las familias entran con mantas y faroles;
// 8. «…into the rooms underground»: la sala: extienden una colcha, los niños se tapan; «above»: miran al techo;
// 9. «…the safest place in the world»: la madre arropa a los dos niños y la lámpara baja.''', COMUN + r'''
const a = (f) => en('fijate', f), b = (f) => en('noche', f);
const P2 = a(0.199), P3 = a(0.5154), P4 = a(0.828), P5 = b(0), P6 = b(0.187), P7 = b(0.379), P8 = b(0.6175), P9 = b(0.8355), FIN = E.duracion;
const con = (def, pal, extra = {}) => ({ ...def, ...extra, pal: { ...def.pal, ...Object.fromEntries(Object.entries(pal).map(([k, c]) => [k, hex(c)])) } });
// los vecinos de 1909: el fez, la faja y el chaleco de la época; las mujeres, con su pañuelo
const HOMBRE = con(EL.obreroMalta2IN, { D: '#a83038', d: '#7a1e26', J: '#1c1820', C: '#e8dcc0', F: '#4a4e5a' }, { tocado: 'tarbusTU', delante: EL.obreroMaltaIN.delante });
const HOMBRE2 = con(EL.obreroMaltaIN, { D: '#f4ecd8', J: '#f0e6d0', j: '#c8bc9c', C: '#3a5a6a', c: '#2a4452', F: '#6a5a4a' }, { tocado: 'casqueteCS' });
const HOMBRE3 = con(EL.obreroMalta2IN, { D: '#8a2a30', d: '#641a22', J: '#1c1820', C: '#c8b088', c: '#a08a62', u: '#3a6a8a', F: '#5a4a3a' }, { tocado: 'tarbusTU' });
const MUJER2 = con(EL.madreIN, { J: '#e8dcc0', y: '#b84a3a', C: '#8a4a5a', c: '#683444', V: '#3a5a4a' });
// una manta enrollada con sus rayas; y el hatillo
const manta = (x, y, c1 = '#c84a3a', c2 = '#f0d890') => { const A = hex(c1), B = hex(c2); R.rect(x - 8, y - 3, x + 8, y + 3, K); R.rect(x - 9, y - 2, x + 9, y + 2, K); R.rect(x - 8, y - 2, x + 7, y + 2, A); for (const q of [-6, -2, 2]) R.rect(x + q, y - 2, x + q + 1, y + 2, B); R.rect(x - 8, y - 2, x + 7, y - 2, mez(A, 0xffffffff, 0.3)); R.rect(x - 8, y + 2, x + 7, y + 2, mez(A, K, 0.35)); R.rect(x + 5, y - 2, x + 8, y + 2, mez(A, K, 0.25)); R.pset(x + 7, y, B); };
// los que llevan cosas: actor + objeto en la mano
const lleva = (def, x, y, t, op, cosa, c1, c2) => { const d = op.dir ?? 1, r = R.actor(def, x, y, t, { ...op, sostiene: [x + 7 + d * 13, y - (cosa === 'manta' ? 12 : 10)] }); if (cosa === 'farol') farolito(r.mano[0] + d, r.mano[1] - 3, t, { radio: 22 }); if (cosa === 'manta') manta(r.mano[0] + d * 2, r.mano[1], c1, c2); return r; };

// ── 1 · la pluma en la maqueta ───────────────────────────────────────────────────────────────────────────────────
const suelta = a(0.055);
const p1 = (t) => {
  T.estudio(R, t, { camara: 'mesa', sin: ['cerebro', 'reloj', 'cesta', 'lupa'] });
  const pu = lin(t, suelta + 0.25, P2 + 0.35); 
  T.c_gagIN(R, 66, 161, t, { tipo: 'farol', escala: 1.4 });
  const m = T.c_tierra(R, 165, 152, t, { escala: 1.6, pisos: 4, pluma: pu, puertecita: 0 });
  const y = lerp(58, 112, suave(t, suelta + 0.5, a(0.125))), x = 258 + Math.sin(t * 1.5) * 1.5, vel = t > suelta + 0.5 && t < a(0.125) ? 0.2 : 0;
  T.c_gagIN(R, x, y, t, { tipo: 'cuerda', escala: 1.4, giro: Math.PI, vel: 0, parte: 'detras', desde: [260, -4] });
  const mira = pu > 0.1, r = AT.atom(R, x, y + 14, t, { s: 1.4, dir: -1, pose: 'senala', cara: t > a(0.1) && t < a(0.14) ? 'sorpresa' : 'sonrisa' });
  T.c_gagIN(R, x, y, t, { tipo: 'cuerda', escala: 1.4, giro: Math.PI, vel, parte: 'delante', desde: [260, -4] });
  if (pu <= 0) { const u = suave(t, suelta - 0.05, suelta + 0.25); T.c_gagIN(R, lerp(r.mano[0] - 3, m.pozo[0], u), lerp(r.mano[1] - 6, m.pozo[1] - 6, u), t, { tipo: 'pluma', escala: 1.1 }); }
};

// ── 2 · el pozo del aire ─────────────────────────────────────────────────────────────────────────────────────────
const llega = a(0.352), saca = a(0.402);
const p2 = (t) => {
  const cubo = suave(t, saca, P3 + 0.15) * 0.93, g = T.refugio(R, t, { encuadre: 'pozo', camara: 'general', aire: 0.35 + 0.65 * suave(t, P2, a(0.27)), cubo });
  const fin = 0.63, u = lin(t, P2 - 0.1, llega) * fin, cogida = t > llega;
  // la cocina: la anciana la ve venir y la atrapa
  const an = R.actor(EL.ancianaIN, 100, 88, t, { dir: 1, sostiene: cogida ? [120, 70] : t > llega - 1 ? [124, 72] : undefined, sorpresa: t > llega - 1 && t < llega, sonrisa: cogida, habla: cogida && t > llega + 1 && Math.sin(t * 9) > 0 });
  const [px, py] = cogida ? [an.mano[0] + 2, an.mano[1] - 6] : g.caminoAire(0, u, 0);
  T.c_gagIN(R, px, py, t, { tipo: 'pluma', escala: 1, quieta: cogida });
  // el telar, el establo y el dormitorio: a cada uno le llega su soplo
  R.actor(MUJER2, 210, 104, t, { dir: 1, sostiene: [230, 92 + Math.round(Math.sin(t * 2.4) * 2)], sonrisa: t > a(0.29) });
  R.actor(EL.nino09IN, 104, 154, t, { dir: Math.sin(t * 0.8) > -0.3 ? 1 : -1, sostiene: true, sonrisa: true });
  R.actor(EL.madreIN, 240, 166, t, { dir: 1, sostiene: [260 + Math.round(Math.sin(t * 1.2) * 2), 150], sonrisa: true });
  // GAG: Atom sube dentro del cubo
  const cy = g.cubo[1], ax = 160 + Math.round(Math.sin(t * 1.5) * (1.6 - cubo)); R.recorte([148, 28, 172, cy - 3]); AT.atom(R, ax, cy + 3, t, { dir: Math.sin(t * 1.1) > 0 ? 1 : -1, pose: t > saca + 0.3 ? 'brazos' : 'quieto', cara: t > saca && t < saca + 0.9 ? 'sorpresa' : 'sonrisa' }); R.recorte(null);
};

// ── 3 · la piedra redonda ────────────────────────────────────────────────────────────────────────────────────────
const alguien = a(0.537), rueda = a(0.62), sella = a(0.793);
const p3 = (t) => {
  const c = t < rueda ? 0 : Math.min(1, 0.12 * suave(t, rueda, rueda + 0.6) + 0.88 * Math.pow(lin(t, rueda + 0.3, sella), 1.25)), tope = t > sella ? t - sella : null, temb = tope != null && tope < 0.3 ? Math.round(Math.sin(t * 60)) : 0;
  const g = T.refugio(R, t, { encuadre: 'pasillo', camara: 'general', cierre: c, tope }), [ex, ey] = g.piedra.empuje;
  // dentro: escuchan, se ponen a empujar y, al encajar, respiran
  const emp = t > rueda - 0.2 && t < sella;
  R.actor(HOMBRE, Math.round(ex) - 1 + (tope != null ? Math.round(4 * suave(t, sella, sella + 0.4)) : 0), 160, t, { dir: -1, anda: emp, sostiene: t > rueda - 0.4 && t < sella + 0.2 ? [ex - 4, ey] : undefined, sorpresa: t > alguien && t < rueda - 0.4, enfado: emp, sonrisa: tope != null && tope > 0.3 });
  R.actor(HOMBRE2, Math.round(ex) + 15 + (tope != null ? Math.round(5 * suave(t, sella, sella + 0.4)) : 0), 161, t + 0.1, { dir: -1, anda: emp, dedo: t > alguien + 0.2 && t < rueda - 0.4, sostiene: emp ? [ex + 10, ey + 1] : undefined, enfado: emp, sonrisa: tope != null && tope > 0.5 });
  R.actor(EL.nina09IN, Math.round(lerp(276, 262, suave(t, sella - 1, sella))), 164, t, { dir: -1, anda: t > sella - 1 && t < sella, brazos: tope != null && tope > 0.15, sonrisa: tope != null });
  // fuera: Atom baja distraído, ve rodar la piedra y corre
  const ve = a(0.7), v = va([[P3 - 0.2, 6, 107], [P3 + 1.7, 62, 160], [ve - 0.4, 92, 160], [ve + 0.35, 92, 160], [sella - 0.15, 129, 160], [sella + 0.02, 129, 160], [sella + 0.25, 118, 160]], t, 1);
  const esc = v.x < 62 ? 107 + Math.min(53, 8 * Math.floor((v.x + 3) / 9)) : 160, bote = tope != null && tope < 0.3 ? Math.round(Math.sin(tope / 0.3 * Math.PI) * 6) : 0;
  sombra(v.x, esc + 1, 5); if (bote || (tope != null && tope < 0.5)) { const q = AT.atom(R, v.x, esc - bote + temb, t, { dir: 1, pose: 'brazos', cara: 'sorpresa' }); farolito(q.mano[0], q.mano[1], t); } else atomFarol(v.x, esc, t, { dir: 1, anda: v.anda, cara: t > ve - 0.4 ? (tope != null ? 'triste' : 'sorpresa') : 'sonrisa' });
};

// ── 4 · GAG 8: los nudillos ──────────────────────────────────────────────────────────────────────────────────────
const N1 = P4 + 0.5, N2 = P4 + 0.8, N3 = P4 + 1.1, empuja = a(0.901), cae4 = a(0.94), ojos = a(0.952);
const p4 = (t) => {
  const g = Math.max(-1, ...[N1, N2, N3].map((n) => (t >= n && t < n + 0.55 ? (t - n) / 0.55 : -1))), golpe = g < 0 ? 0 : Math.max(0.02, g);
  T.refugio(R, t, { encuadre: 'pasillo', camara: 'cerca', cierre: 1, golpe });
  // unos ojos se asoman al agujero de la piedra
  if (t > ojos) { const u = suave(t, ojos, ojos + 0.2), pes = ((t - ojos) % 0.9) < 0.1; R.disco(160.5, 122.5, 6, mez(hex('#ffd07a'), hex('#3a241c'), u)); if (u > 0.6) for (const q of [-3, 2]) { if (pes) R.rect(160 + q - 1, 122, 160 + q + 1, 122, hex('#d8a078')); else { R.rect(160 + q - 1, 120, 160 + q + 1, 123, hex('#ffffff')); R.rect(160 + q - 1, 122, 160 + q, 123, K); } } }
  T.c_gagIN(R, 84, 169, t, { tipo: 'farol', escala: 0.9, radio: 30 });
  const toca = [N1, N2, N3].some((n) => t > n - 0.1 && t < n + 0.06), hace = t > empuja && t < cae4, sentado = t > cae4;
  let x = 111; if (t < N1 - 0.12) x = Math.round(lerp(96, 111, lin(t, P4, N1 - 0.2))); if (!toca && t > N1 - 0.12 && t < N3 + 0.4) x = 109; if (hace) x = 113 + Math.round(Math.sin(t * 34) * 0.8); if (sentado) x = Math.round(lerp(112, 98, suave(t, cae4, cae4 + 0.25)));
  if (hace) for (let k = 0; k < 6; k++) { const f = (t * 3 + k / 6) % 1; R.disco(x - 8 - f * 12, 167 - f * 5, 1 + f * 1.6, hex(k % 2 ? '#d8bc98' : '#b89470')); }
  for (let i = -10; i <= 10; i++) R.pset(x + i, 169, mez(R.pget(x + i, 169), K, 0.45));
  const hola = t > ojos + 0.45;
  AT.atom(R, x, 168 + (sentado && !hola ? 2 : 0), t, { s: 1.5, dir: 1, pose: hola ? 'saluda' : sentado ? 'brazos' : hace ? 'sostiene' : t < N1 - 0.2 ? 'camina' : 'senala', cara: hola ? 'sonrisa' : sentado ? 'sorpresa' : hace ? 'triste' : 'normal' });
  if (hace) for (let k = 0; k < 3; k++) { const f = (t * 1.6 + k / 3) % 1; R.rect(Math.round(x - 10 - f * 6), Math.round(148 - f * 9 + k * 4), Math.round(x - 9 - f * 6), Math.round(150 - f * 9 + k * 4), hex('#a8d8f0')); }
};

// ── 5 · la boca del pozo, 1909 ───────────────────────────────────────────────────────────────────────────────────
const jarra = (x, y, s = 1) => { R.disco(x, y - 4, 5, K); R.disco(x, y - 4, 4, hex('#b8683a')); R.disco(x - 1, y - 5, 2, hex('#e89868')); R.rect(x - 3, y - 11, x + 2, y - 7, K); R.rect(x - 2, y - 10, x + 1, y - 7, hex('#c87848')); R.rect(x + 3, y - 9, x + 5, y - 4, K); R.pset(x + 4, y - 7, hex('#e89868')); };
const p5 = (t) => {
  const baja = b(0.075), g = T.refugio(R, t, { encuadre: 'pozo', camara: 'cerca', cubo: 1 - suave(t, P5 - 0.3, baja), aire: 0.8 });
  // la mujer, subida al pretil, espera el cubo, lo coge por el borde y lo inclina sobre el cántaro de la niña
  const m = va([[P5 - 0.3, 104, 141], [baja - 0.9, 118, 141], [baja - 0.1, 130, 141]], t, 1), n = va([[P5, 224, 172], [baja + 0.2, 182, 172]], t, -1), cae = t > baja + 0.55 && t < b(0.172);
  for (let i = 0; i < 13; i++) R.pset(m.x + 1 + i, 141, K);
  R.actor(MUJER2, m.x, 140, t, { dir: 1, anda: m.anda, sostiene: t > baja - 0.5 ? [152, 121 + (cae ? 2 : 0)] : undefined, dedo: t < baja - 0.9 && !m.anda, sonrisa: t > baja });
  const nr = R.actor(EL.nina09IN, n.x, 172, t, { dir: -1, anda: n.anda, sostiene: [n.x - 4, 158], sonrisa: true, habla: t > b(0.172) && Math.sin(t * 9) > 0 }); jarra(nr.mano[0] - 2, nr.mano[1] + 2);
  if (cae) for (let k = 0; k < 16; k++) { const f = (t * 2.2 + k / 16) % 1, x0 = 165, x1 = nr.mano[0] - 2, X = lerp(x0, x1, Math.min(1, f * 1.3)), Y = 127 + f * f * (nr.mano[1] - 9 - 127); R.rect(Math.round(X), Math.round(Y), Math.round(X) + 1, Math.round(Y) + 2, hex(k % 3 ? '#8ad0f0' : '#e8f8ff')); }
  // los que llegan con lo suyo, por los dos lados
  const h = va([[P5 - 0.4, 326, 175], [b(0.16), 236, 175]], t, -1); lleva(HOMBRE, h.x, 175, t, { dir: -1, anda: h.anda, sonrisa: !h.anda }, 'manta', '#3a6a9a', '#f0d890');
  const q = va([[P5 + 0.5, 340, 174], [b(0.187), 264, 174]], t, -1); lleva(EL.nino09IN, q.x, 174, t, { dir: -1, anda: q.anda }, 'farol');
  const w = va([[P5 + 0.1, -20, 176], [b(0.13), 48, 176]], t, 1); lleva(EL.ancianaIN, w.x, 176, t, { dir: 1, anda: w.anda }, 'manta', '#7a4a8a', '#f0e0c0');
};

// ── 6 · el estudioso inglés ──────────────────────────────────────────────────────────────────────────────────────
const p6 = (t) => {
  T.refugio(R, t, { encuadre: 'puerta', camara: 'cerca' });
  const sienta = b(0.262), apunta = b(0.325), v = va([[P6 - 0.3, 306, 169], [sienta, 192, 169]], t, -1), ya = t > sienta;
  const cuenta = t > sienta - 0.2;
  R.actor(EL.ancianaIN, 138, 160, t, { dir: 1, habla: cuenta && Math.sin(t * 9.5) > -0.2, dedo: t > apunta - 0.6 && t < apunta + 1, sonrisa: t < sienta - 0.2 });
  // Atom, sentado entre los dos, mira al que habla
  const q = AT.atom(R, 168, 161, t, { dir: ya && t > apunta && Math.sin(t * 2.2) > 0 ? 1 : -1, pose: 'quieto', cara: 'sonrisa' }); 
  if (!ya) { const r = R.actor(EL.estudiosoIN, v.x, 169, t, { dir: -1, anda: true, sostiene: true }); R.rect(r.mano[0] - 6, r.mano[1] - 1, r.mano[0] + 3, r.mano[1] + 6, K); R.rect(r.mano[0] - 5, r.mano[1], r.mano[0] + 2, r.mano[1] + 5, hex('#8a4a28')); R.rect(r.mano[0] - 5, r.mano[1] + 2, r.mano[0] + 2, r.mano[1] + 2, hex('#e0b050')); }
  else {
    const r = R.actor(EL.estudiosoIN, 193, 160, t, { dir: -1, sostiene: [189, 153], sorpresa: t > apunta - 0.35 && t < apunta + 0.3, sonrisa: t > apunta + 0.3 });
    T.c_gagIN(R, 190, 160, t, { tipo: 'cuaderno', escala: 0.72, escribe: lin(t, sienta + 0.3, P7) });
    R.rect(214, 161, 226, 169, K); R.rect(215, 162, 225, 168, hex('#8a4a28')); R.rect(215, 164, 225, 164, hex('#e0b050')); R.rect(218, 159, 222, 161, K);
  }
  T.c_gagIN(R, 160, 173, t, { tipo: 'farol', escala: 0.65, radio: 28 });
  // unos niños cruzan jugando con un aro
  { const n = va([[P6 + 0.4, -30, 175], [P7 + 0.2, 92, 175]], t, 1), ar = n.x + 24, gi = ar / 7; sombra(ar, 176, 5); for (const [ra, c] of [[8, 0], [5.6, 0], [7, 1], [6.4, 1]]) for (let k = 0; k < 60; k++) { const A = k / 60 * 6.283; R.pset(Math.round(ar + Math.cos(A) * ra), Math.round(167 + Math.sin(A) * ra), !c ? K : Math.cos(A - gi) > 0.8 ? hex('#fff0c0') : hex('#d89a58')); } R.actor(EL.nino09IN, n.x, 175, t, { dir: 1, anda: n.anda, sostiene: [ar - 7, 163], sonrisa: true }); }
};

// ── 7 · la noticia ───────────────────────────────────────────────────────────────────────────────────────────────
const noticia = b(0.462), van = b(0.527);
const p7 = (t) => {
  const g = T.refugio(R, t, { encuadre: 'puerta', camara: 'general' }), oye = t > noticia - 0.15;
  // el que trae la noticia: llega corriendo, habla, y se queda con el sombrero de todos en silencio
  const m = va([[P7 - 0.3, -10, 168], [noticia - 0.35, 92, 168], [van + 1, 92, 168], [van + 3.4, 180, 166]], t, 1);
  // los que entran: esperan en su sitio, oyen, y van hacia la puerta con lo suyo
  const gente = [
    { d: EL.nina09IN, x: 160, y: 163, a: van + 0.55, c: null }, { d: EL.madreIN, x: 142, y: 164, a: van + 1.1, c: 'manta', c1: '#c84a3a', c2: '#f0d890' },
    { d: EL.nino09IN, x: 122, y: 166, a: van + 2.2, c: 'farol' }, { d: EL.ancianaIN, x: 234, y: 163, a: van + 1.65, c: 'manta', c1: '#7a4a8a', c2: '#f0e0c0' },
    { d: HOMBRE2, x: 254, y: 165, a: van + 2.75, c: 'farol' }, { d: MUJER2, x: 326, y: 166, a: van + 3.3, c: 'manta', c1: '#3a6a9a', c2: '#f0d890' }, { d: HOMBRE3, x: 346, y: 168, a: van + 3.85, c: 'farol' }];
  const ent = [], fue = [];
  for (const p of gente) {
    const dir0 = p.x < 193 ? 1 : -1, d = Math.abs(193 - p.x), tl = p.a; p.s = tl - d / 44;
    if (t < tl) { const u = lin(t, p.s, tl); fue.push({ ...p, X: Math.round(lerp(p.x, 193, u)), Y: Math.round(lerp(p.y, 160, u * u)), anda: t > p.s, dir: t > p.s ? dir0 : p.x < 200 ? -1 : -1 }); }
    else if (t < tl + 0.9) ent.push({ ...p, X: 193, Y: Math.round(lerp(158, 178, lin(t, tl, tl + 0.9))), anda: true, dir: dir0 });
  }
  for (const p of ent) { R.recorte([190, 119, 210, 157]); if (p.c) lleva(p.d, p.X, p.Y, t, { dir: p.dir, anda: true }, p.c, p.c1, p.c2); else R.actor(p.d, p.X, p.Y, t, { dir: p.dir, anda: true }); R.recorte(null); }
  fue.push({ d: HOMBRE, X: m.x, Y: m.y, anda: m.anda, dir: m.dir, m: true });
  for (const p of fue.sort((q, w) => q.Y - w.Y)) {
    const op = { dir: p.dir, anda: p.anda, triste: oye && !p.m, habla: p.m && t > noticia - 0.35 && t < van && Math.sin(t * 10) > 0, sorpresa: !p.m && t > noticia - 0.1 && t < noticia + 0.5 };
    if (p.m) { if (p.anda) R.actor(p.d, p.X, p.Y, t, op); else R.actor(p.d, p.X, p.Y, t, { ...op, dedo: t < noticia + 0.8, triste: t > van }); }
    else if (p.c && t > p.s - 0.5) lleva(p.d, p.X, p.Y, t, op, p.c, p.c1, p.c2); else R.actor(p.d, p.X, p.Y, t, op);
  }
  // Atom, junto a la jamba, les alumbra
  sombra(228, 173, 6); atomFarol(228, 172, t, { dir: -1, cara: oye && t < van + 0.5 ? 'triste' : 'normal' });
};

// ── 8 · la sala ──────────────────────────────────────────────────────────────────────────────────────────────────
const colcha = (x0, y0, w, h2, u, t) => { const cs = ['#c84a3a', '#e8c060', '#3a7a9a', '#f0e4cc', '#6a8a4a', '#a85a8a'].map(hex), n = Math.round(w * u); if (n < 4) return; for (let j = 0; j <= h2; j++) for (let i = 0; i <= n; i++) { const sx = Math.round(x0 + i - j * 0.5), sy = Math.round(y0 + j + (u < 1 && i > n - 5 ? -Math.sin((i - n + 5) * 0.6) * 3 : 0)), q = Math.floor(i / 9), r = Math.floor(j / 5), bd = i === 0 || j === 0 || i === n || j === h2; R.pset(sx, sy, bd ? K : (i % 9 === 0 || j % 5 === 0) ? mez(cs[(q * 2 + r * 3) % 6], hex('#3a2420'), 0.5) : (i + j) % 9 === 4 ? hex('#e8c890') : mez(cs[(q * 2 + r * 3) % 6], hex('#8a5a3a'), 0.38)); } };
const p8 = (t) => {
  const arriba = b(0.796), noches = b(0.735), tiende = b(0.652);
  T.refugio(R, t, { encuadre: 'sala', camara: 'general', lampara: 1 - 0.45 * suave(t, noches, arriba) });
  // el vecino comprueba la piedra encajada con una palmada; la anciana reparte el té
  const h = va([[P8 - 0.4, 200, 160], [P8 + 0.5, 216, 160]], t, 1); R.actor(HOMBRE2, h.x, 160, t, { dir: 1, anda: h.anda, sostiene: !h.anda && Math.sin(t * 5) > 0 && t < tiende + 1 ? [236, 146] : undefined, sonrisa: t > tiende + 1 });
  R.actor(EL.ancianaIN, 250, 166, t, { dir: 1, sostiene: [266, 154], sonrisa: true });
  // la madre extiende la colcha y los niños se meten debajo
  const u = suave(t, tiende - 0.2, tiende + 0.9), m = va([[P8 - 0.5, 60, 170], [tiende - 0.2, 88, 170], [tiende + 1, 82, 170], [tiende + 1.6, 84, 170]], t, 1);
  colcha(112, 156, 62, 15, u, t);
  const n1 = va([[P8 - 0.3, 24, 163], [tiende + 1.6, 118, 163]], t, 1), n2 = va([[P8 + 0.2, 4, 165], [tiende + 2.0, 142, 165]], t, 1), dentro = suave(t, tiende + 2.1, tiende + 2.7);
  const mira = t > arriba - 0.2;
  const nin = (d, v, k) => { const y = v.y + Math.round(dentro * 6); R.actor(d, v.x, y, t, { dir: k ? -1 : 1, anda: v.anda, sonrisa: dentro > 0.5 && !mira, dedo: k === 0 && mira && t < arriba + 0.8 }); };
  if (dentro > 0) { nin(EL.nina09IN, n1, 0); nin(EL.nino09IN, n2, 1); R.recorte([100, Math.round(lerp(174, 161, dentro)), 180, 174]); colcha(112, 156, 62, 15, 1, t); R.recorte(null); for (let x = 108; x <= 170; x++) R.pset(x, Math.round(lerp(171, 160, dentro)) + Math.round(Math.sin(x * 0.4) * 0.6), K); }
  else { nin(EL.nina09IN, n1, 0); nin(EL.nino09IN, n2, 1); }
  if (u < 1) lleva(EL.madreIN, m.x, 172, t, { dir: 1, anda: m.anda }, u <= 0 ? 'manta' : null, '#c84a3a', '#f0d890'); else R.actor(EL.madreIN, m.x, 172, t, { dir: 1, anda: m.anda, sonrisa: true, habla: t > noches && t < arriba - 0.3 && Math.sin(t * 8) > 0.2 });
  // el que faltaba entra con su farol, y Atom deja el suyo en el suelo
  const w = va([[P8 + 0.3, -16, 176], [noches, 44, 176]], t, 1); lleva(HOMBRE, w.x, 176, t, { dir: 1, anda: w.anda }, 'farol');
  sombra(192, 172, 6); atomFarol(192, 171, t, { dir: -1, cara: mira ? 'normal' : 'sonrisa' });
};

// ── 9 · el sitio más seguro del mundo ────────────────────────────────────────────────────────────────────────────
const p9 = (t) => {
  const sube = suave(t, b(0.868), b(0.915)), baja = suave(t, b(0.945), b(0.99)), o = { encuadre: 'sala', camara: 'cerca', manta: sube, lampara: 1 - 0.62 * baja };
  const g = T.refugio(R, t, o), duerme = t > b(0.94);
  R.actor(EL.nina09IN, g.ninos[0][0], g.ninos[0][1], t, { dir: 1, quieto: duerme, sonrisa: !duerme, parpadea: duerme ? true : undefined });
  R.actor(EL.nino09IN, g.ninos[1][0], g.ninos[1][1], t, { dir: 1, quieto: duerme, sonrisa: !duerme, parpadea: t > b(0.925) ? true : undefined });
  T.refugioDelante(R, t, o);
  const tira = t > b(0.86) && t < b(0.925), mx = Math.round(lerp(212, 203, suave(t, P9, b(0.865))));
  R.actor(EL.madreIN, mx, 173, t, { dir: -1, anda: t < b(0.865), sostiene: tira ? [mx - 8, lerp(166, 154, sube)] : undefined, sonrisa: true, parpadea: t > b(0.975) ? true : undefined });
  // Atom, al pie de la lámpara, baja también la suya
  sombra(98, 175, 6); atomFarol(98, 174, t, { dir: -1, cara: 'sonrisa', luz: 1 - 0.5 * baja });
};
const año = (t) => (t < P3 ? null : 1909);   // en el corte del pozo, las cifras caerían encima del torno
const efectos = [[suelta, 'whoosh'], [P2 + 0.2, 'viento'], [llega, 'pop'], [saca + 0.2, 'carro'], [rueda, 'carro'], [rueda + 1.7, 'carro'], [sella, 'boom'], [N1, 'toc'], [N2, 'toc'], [N3, 'toc'], [cae4, 'boing'], [ojos + 0.45, 'pop'], [b(0.075), 'chof'], [b(0.1), 'burbujas'], [b(0.262), 'golpecito'], [b(0.325), 'lapiz'], [P7 + 0.4, 'pasos'], [van + 0.3, 'pasos'], [b(0.652), 'papel'], [b(0.89), 'papel'], [b(0.96), 'brillo']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9]], { cartela: '1909', efectos, año });
''')
