E = {}

COMUN = r'''
import { figura } from '/atomo/plato/escenas/mini-chibi.js';
import { TOCADOS } from '/atomo/plato/kits/pixel-chibi.js';
const K = hex('#1a1424'), C = T.C, clamp = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v)), suave = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
const mz = (p, q, u) => { u = clamp(u); const f = (d) => Math.round(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const en1 = (x, y) => x >= 0 && y >= 0 && x < 320 && y < 180;
const pon = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (en1(x, y)) R.pset(x, y, c); };
const mezcla = (x, y, c, u) => { x = Math.round(x); y = Math.round(y); if (en1(x, y)) R.pset(x, y, mz(R.pget(x, y), c, u)); };
// quien habla abre y cierra la boca entre los instantes p y q
const hab = (t, p, q) => t > p && t < q && Math.sin(t * 21) + Math.sin(t * 12.7) > -0.2;
// un salto de a píxeles que empieza en t0 y dura d
const bote = (t, t0, d = 0.32, a = 5) => { const u = (t - t0) / d; return u > 0 && u < 1 ? Math.sin(u * Math.PI) * a : 0; };
// la sombra de contacto, pegada a los pies: (x, y) el centro y el suelo; w, medio ancho; al, lo que ha saltado
const sombra = (x, y, w = 8, al = 0, f = 0.42) => { x = Math.round(x); y = Math.round(y); const n = w * (1 - Math.min(0.5, al * 0.02)); for (let j = -1; j <= 1; j++) for (let i = -Math.ceil(n); i <= n; i++) if ((i / n) ** 2 + j * j * 0.45 < 1) mezcla(x + i, y + 1 + j, K, f / (1 + al * 0.05)); };
const act = (def, x, y, t, o = {}) => { x = Math.round(x); y = Math.round(y); if (o.sombra !== false) sombra(x + 7, y, 8, o.salto ?? 0); return R.actor(def, x, y, t, o); };
// la figura al doble: o.hacia [x, y], en la pantalla: adónde va la mano (como sostiene); devuelve la mano en la pantalla
const doble = (def, x, y, t, o = {}) => { x = Math.round(x); y = Math.round(y); sombra(x + 15, y, 16, o.salto ?? 0, 0.46); const q = { quieto: false, ...o, salto: Math.round((o.salto ?? 0) / 2) }; if (o.hacia) q.sostiene = [60 + (o.hacia[0] - x) / 2, 90 + (o.hacia[1] - y) / 2]; return figura(R, def, x, y, t, q, 2); };
// la cabeza gacha: el mismo personaje con la cabeza n píxeles más hundida
const GA = new Map(), gacha = (def, n = 2) => { n = Math.round(n); if (n < 1) return def; if (!GA.has(def)) GA.set(def, {}); return (GA.get(def)[n] ??= { ...def, altoCab: def.altoCab - n }); };
// polvo que salta de un golpe
const polvo = (x, y, t, t0, n = 10, k = 0, f = 1, col = ['#f0dcb0', '#c8a878']) => { const u = (t - t0) / 0.6; if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const an = hs(i, k, 3) * 3.14, l = (5 + hs(i, k, 4) * 12) * f * Math.sqrt(u), X = x + Math.cos(an) * l * 1.6, Y = y - Math.sin(an) * l * 0.5 + u * 2, r = (1 - u) * 1.7 * f; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) if (a * a + b * b <= r * r) mezcla(X + a, Y + b, hex(col[i % 2]), 0.85); } };
// una luz tibia en (x, y), de radio r, SIEMPRE antes de pintar a los personajes
const luz = (x, y, r, t, f = 0.5, c = C.fuegoL) => { r += Math.sin(t * 9) * 0.8; for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) { const d = Math.hypot(i, j) / r; if (d < 1 && (1 - d) * 1.3 > by(Math.round(x + i), Math.round(y + j)) * 0.6) mezcla(x + i, y + j, c, (1 - d) * f); } };
// un destello de cuatro puntas entre t0 y t0 + 0,6
const destello = (x, y, t, t0, n = 5) => { const u = (t - t0) / 0.6; if (u <= 0 || u >= 1) return; const r = Math.sin(u * Math.PI) * n; for (let i = -Math.floor(r); i <= r; i++) { const c = Math.abs(i) < r * 0.6 ? C.calL : C.oroL; pon(x + i, y, c); pon(x, y + i, c); } if (r > 2) for (const [i, j] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) pon(x + i, y + j, C.oroL); };
// un dibujito de filas de letras (P: letra → color), con su esquina de arriba a la izquierda en (x, y); s, la escala; dir −1 lo voltea; vuelca, boca abajo
const pinta = (F, x, y, P, s = 1, dir = 1, vuelca = false) => { x = Math.round(x); y = Math.round(y); const n = F.length; F.forEach((f, j0) => { const j = vuelca ? n - 1 - j0 : j0; for (let i = 0; i < f.length; i++) { const c = P[f[i]]; if (c === undefined) continue; const q = dir > 0 ? i : f.length - 1 - i; for (let b = 0; b < s; b++) for (let a = 0; a < s; a++) pon(x + q * s + a, y + j * s + b, c); } }); };
const cols = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'string' ? hex(v) : v]));
const VAC = 0x01020304;
'''

E['mz-fundir'] = ('Las joyas que se funden', '''// MZ-FUNDIR (frase 7), 1520. Cinco planos:
//  1. el cuarto de Moctezuma: se levanta y echa a andar hacia la puerta; en «prisoner» los dos guardias le cruzan las lanzas
//     delante y se vuelve a sentar, tan digno; una sirvienta trae el chocolate, un guardia lo prueba antes (pica) y se lo
//     pasa en «handed over», mientras por delante cruza un soldado con la canasta del tesoro;
//  2. la entrega: los soldados enseñan el oro bajo el banderín de la corona; en «well aware» Moctezuma señala la pared
//     tapada, que en «opened» suelta un rayo de oro y un cascote; hay huellas de cal desde la puerta hasta las botas de
//     todos: en «door» se miran los zapatos y Cortés tose;
//  3. tres días en el patio: el sol gira tres veces, los orfebres arrancan plumas y chapas, el montón de oro crece y el
//     soldado que vigila se duerme cada noche de pie;
//  4. el crisol: un orfebre suelta la cuerda del pájaro de oro; en «hurts» el otro aparta la cara y Atom se tapa los ojos;
//     en «melted» se ablanda y se deshace, y Atom mira entre los dedos;
//  5. la mesa de los moldes: las barras saltan a la pila, dos soldados se las reparten en «divide», y en «finest jewels» el
//     orfebre mete cuatro joyas en la caja y el soldado baja la tapa en «whole».''', COMUN + r'''
// los instantes, en segundos de esta escena según linea.json; a() los convierte en la fracción de su frase
const a = (s) => en('fundir', (s - 0.5) / 26.279);
// los cortes: «for the king of Spain», «They spent», «and then they did», «which were easier»
const P2 = a(5.32), P3 = a(12.2), P4 = a(15.98), P5 = a(22.0);

// una lanza de (x0, y0), el regatón, a (x1, y1), la punta
const lanza = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1), ux = (x1 - x0) / n, uy = (y1 - y0) / n, v = Math.abs(uy) > Math.abs(ux); for (const q of [-1, 2]) for (let i = 0; i <= n; i++) pon(x0 + ux * i + (v ? q : 0), y0 + uy * i + (v ? 0 : q), K); for (let i = 0; i <= n; i++) for (const q of [0, 1]) pon(x0 + ux * i + (v ? q : 0), y0 + uy * i + (v ? 0 : q), i % 11 < 2 ? C.maderaS : q ? C.madera : C.maderaL);
  const L = Math.hypot(x1 - x0, y1 - y0), dx = (x1 - x0) / L, dy = (y1 - y0) / L; for (const bo of [1, 0]) for (let i = -1 - bo; i <= 8 + bo; i += 0.5) { const w = (i < 2 ? 2.2 : 2.6 * (1 - (i - 2) / 6.5)) + bo; for (let s = -w; s <= w; s += 0.5) if (w > 0) pon(x1 + 0.5 + dx * i - dy * s, y1 + 0.5 + dy * i + dx * s, bo ? K : s < 0 ? hex('#e4ecf6') : hex('#8a96ac')); } };
// una jícara de chocolate con espuma y su vapor, con la base en (x, y)
const jicara = (x, y, t, humo = 1) => { pinta(['.kkkkkkk.', 'kfFfFfFfk', 'kRrRrRrRk', '.kRRRRRk.', '..kkkkk..'], x - 4, y - 5, cols({ k: K, f: '#8a4a2a', F: '#d89868', R: '#d86a3a', r: '#f4e0b0' })); for (let q = 0; q < 3 * humo; q++) { const u = (t * 0.9 + q / 3) % 1; mezcla(x - 1 + q + Math.sin(u * 6 + q * 2) * 1.6, y - 6 - u * 9, C.calL, 0.75 * (1 - u)); mezcla(x + q + Math.sin(u * 6 + q * 2) * 1.6, y - 6 - u * 9, C.calL, 0.45 * (1 - u)); } };
// una canasta con oro hasta arriba, con la base en (x, y) y w de ancho: discos, cuentas de jade, una barra y una copa
const canasta = (x, y, w, t, k = 0) => { const h2 = Math.round(w * 0.42), m = w / 2, ro = (cx, cy, r) => { for (let j = -r - 1; j <= r + 1; j++) for (let i = -r - 1; i <= r + 1; i++) { const d = Math.hypot(i, j); if (d <= r + 0.7) pon(cx + i, cy + j, d > r - 0.2 ? K : d > r - 1.3 ? (i + j < 0 ? C.oroLL : C.oroS) : d < r * 0.35 ? C.oroSS : i + j < 0 ? C.oroL : C.oro); } };
  T.barraOro(R, x + m * 0.25, y - h2 - 4, w * 0.62, t, { alto: 5, ang: -0.62 }); ro(x - m * 0.5, y - h2 - 2, w * 0.17); ro(x + m * 0.05, y - h2 - 4, w * 0.19); ro(x + m * 0.58, y - h2 - 1, w * 0.15); for (let i = 0; i < 6; i++) { const X = x - m * 0.8 + i * 2.4, Y = y - h2 + 1 + Math.sin(i * 0.9) * 2; pon(X, Y, C.jadeL); pon(X + 1, Y, C.jade); pon(X, Y + 1, C.jadeS); }
  for (let j = 0; j <= h2; j++) { const n = Math.round(m * (1 - 0.18 * j / h2)); for (let i = -n; i <= n; i++) pon(x + i, y - h2 + j, Math.abs(i) === n || j === h2 || j === 0 ? K : j < 3 ? (i % 3 ? C.petate : C.rojo) : ((i + 60) >> 1) % 2 ^ (j >> 1) % 2 ? C.petate : C.petateS); } destello(x, y - h2 - w * 0.24, t % 1.1, 0.1, 4); };

// ── 1 ── el rey preso: las lanzas y el chocolate
const CRUZA = a(2.08), SIENTA = a(2.95), PRUEBA = a(3.36), PICA = a(3.74), DA = a(4.2);
const p1 = (t) => {
  const vuelve = tramo(t, a(2.45), SIENTA), sent = t >= SIENTA, O = { encuadre: 'aposento', camara: 'general', sentado: sent };
  T.aposentos(R, t, O);
  // el rey: se levanta, da unos pasos hacia la puerta y le cierran el paso
  const u = suave(tramo(t, 0.1, a(1.85))), rx = sent ? 153 : lerp(lerp(146, 160, u), 153, vuelve), ry = sent ? 147 : lerp(158, 147, suave(tramo(vuelve, 0.5, 1)));
  const toma = t > DA + 0.26, bebe = suave(tramo(t, a(4.72), a(4.95)));
  const rey = act(EL.moctezumaDiademaMZ, rx, ry, t, { dir: 1, anda: (u > 0 && u < 1) || (vuelve > 0 && vuelve < 1), sorpresa: t > CRUZA - 0.06 && t < a(2.42), enfado: t >= a(2.42) && t < a(3.5), sonrisa: t > a(5.05), sombra: !sent, sostiene: t > a(4.0) ? (toma ? [rx + 17 - bebe * 5, ry - 7 - bebe * 5] : [rx + 22, ry - 7]) : undefined });
  T.aposentosDelante(R, t, O);
  if (toma) jicara(rey.mano[0] + 1, rey.mano[1] - 1, t);
  // los guardias se le echan encima y cruzan las lanzas; luego las vuelven a poner de pie
  const v = suave(tramo(t, a(0.95), a(1.85))), baja = suave(tramo(t, a(1.86), CRUZA)) - suave(tramo(t, a(2.6), a(2.95))), re = suave(tramo(t, a(2.6), a(3.1)));
  const ga = lerp(lerp(88, 131, v), 116, re), gol = bote(t, CRUZA, 0.2, 2);
  const cede = suave(tramo(t, a(3.92), DA)), gb = lerp(lerp(lerp(244, 189, v), 194, re), 184, cede);
  if (baja < 0.5) lanza(ga + 16, 159, ga + 16, 112);
  act(EL.soldado1MZ, ga, 158, t, { dir: 1, anda: (v > 0 && v < 1) || (re > 0 && re < 1), enfado: t > a(1.7) && t < a(3.0), sostiene: baja < 0.5 ? [ga + 17, 149] : [ga + 20, 150 - gol] });
  const pica = t > PICA && t < a(4.08), sip = t > PRUEBA && t < PICA, tiene = t > a(3.24) && !toma;
  const gd = t < a(2.95) || t > a(3.9) ? -1 : 1, lx = tiene || sip || (t > a(2.95) && t < a(3.9)) ? (gd > 0 ? gb - 1 : gb + 15) : gb - 3; if (baja < 0.5) lanza(lx, 159, lx, 112);
  // la sirvienta trae la jícara desde la derecha
  const w = suave(tramo(t, a(1.7), a(3.1))), sx = lerp(338, 216, w) + suave(tramo(t, a(4.4), a(5.6))) * 3;
  const si = act(EL.vecina2MZ, sx, 160, t, { dir: -1, anda: w > 0 && w < 1, sorpresa: pica, sonrisa: t > a(4.5), sostiene: t < a(3.24) ? [sx - 6, 150] : undefined });
  const gm = act(EL.soldado3MZ, gb, 158, t, { dir: gd, anda: (v > 0 && v < 1) || (cede > 0 && cede < 1), enfado: t > a(1.7) && t < a(2.9), sorpresa: pica, salto: bote(t, PICA, 0.3, 4), sostiene: sip ? [gb + 14, 142] : t > a(2.95) && t < a(3.9) ? [gb + 20, 149] : tiene || (t > a(3.9) && t < a(4.62)) ? [gb - 8, 146] : baja < 0.5 ? [gb - 3, 149] : [gb - 6, 150 - gol] });
  if (t < a(3.24)) jicara(si.mano[0], si.mano[1] - 1, t); else if (tiene) { const q = clamp((t - DA) / 0.26); jicara(lerp(gm.mano[0], rey.mano[0] + 1, q) + (sip ? 2 : 0), lerp(gm.mano[1], rey.mano[1], q) - 1 - Math.sin(q * Math.PI) * 3, t); }
  // pica: el chile le sale por las orejas
  if (pica) for (let k = 0; k < 10; k++) { const q = ((t - PICA) * 2.6 + k * 0.1) % 1, l = k % 2 ? 1 : -1; mezcla(gb + 7 + l * (8 + q * 9), 139 - q * 6 + Math.sin(k + t * 9), k % 3 ? C.calL : hex('#ff8a5a'), 0.95 * (1 - q)); mezcla(gb + 7 + l * (9 + q * 9), 139 - q * 6 + Math.sin(k + t * 9), C.calL, 0.8 * (1 - q)); }
  if (baja >= 0.5) { const z = Math.round((1 - baja) * 8); lanza(121, 156 - z, 177, 145 - z * 2); lanza(207, 156 - z, 152, 145 - z * 2); }
  if (t > CRUZA) for (let k = 0; k < 8; k++) { const q = (t - CRUZA) / 0.35; if (q < 1) pon(164 + Math.cos(k * 0.785) * (3 + q * 9), 149 + Math.sin(k * 0.785) * (2 + q * 6), q < 0.5 ? C.calL : C.oroL); }
  // el tesoro sale por delante, a hombros
  const px = lerp(-26, 236, tramo(t, a(3.3), a(5.75)));
  if (t > a(3.3)) { const b = Math.floor(t * 5 + 1) % 2; act(EL.soldado2MZ, px, 178, t, { dir: 1, anda: true, sonrisa: true, sostiene: [px + 20, 172] }); canasta(px + 17, 175 - b, 26, t, 1); }
};

// ── 2 ── la entrega: la pared, las huellas de cal y los zapatos
const SENALA = a(8.86), RAYO = a(10.06), MIRA = a(10.72), TOSE = [a(11.12), a(11.56)];
const HUELLA = []; for (const [x1, y1] of [[186, 165], [212, 167], [238, 166], [266, 167]]) for (let k = 0; k < 5; k++) { const u = 0.1 + k / 5.2; HUELLA.push([lerp(238, x1, u ** 0.8) + (k % 2 ? 2 : -2), lerp(137, y1, u), u]); }
const PUERTA = [218, 52, 260, 133];
const p2 = (t) => {
  const O = { encuadre: 'aposento', camara: 'cerca' }; T.aposentos(R, t, O);
  // las huellas blancas que salen de la puerta y llegan a cada par de botas
  for (const [x, y, u] of HUELLA) { const w = Math.round(1.6 + u * 1.2); for (let i = -w; i <= w; i++) { mezcla(x + i, y, C.calL, 0.95); if (Math.abs(i) < w) { mezcla(x + i, y - 1, C.calL, 0.85); if (u > 0.5) mezcla(x + i, y + 1, C.calS, 0.8); } } for (const i of [0, 1]) { mezcla(x + i, y - 3 - Math.round(u), C.calL, 0.9); mezcla(x + i - 1, y - 3 - Math.round(u), C.cal, 0.8); } }
  // por la raya de cal nueva se escapa la luz, y cae un cascote
  const r = suave(tramo(t, RAYO, RAYO + 0.35)), cae = tramo(t, a(10.45), a(10.75));
  if (r > 0) { R.recorte(PUERTA); const f = r * (0.75 + 0.2 * Math.sin(t * 8)); for (let y = 72; y <= 126; y++) for (const x of [224, 252]) for (let i = -3; i <= 3; i++) mezcla(x + i, y, C.oroL, f * (1 - Math.abs(i) / 4)); for (let x = 224; x <= 252; x++) for (let i = -3; i <= 3; i++) mezcla(x, 73 + i, C.oroL, f * (1 - Math.abs(i) / 4));
    if (cae > 0) { luz(240, 92, 24, t, 0.75, C.oroL); const H = ['....kkkkkk....', '..kkLLLLLLkk..', '.kLLYYYYYYLLk.', 'kLYYYYYYYYYLk.', 'kLYYYYYYYYYYLk', '.kLYYYYYYYYYLk', '.kLYYYYYYYYLk.', '..kkLYYYYYLk..', '....kkLLLkk...', '......kkk.....']; pinta(H, 233, 85, { k: K, L: C.oroS, Y: C.oroL }); for (const [i, j, c] of [[3, 3, C.oroLL], [4, 3, C.oroLL], [3, 4, C.oro], [7, 5, C.oroLL], [8, 5, C.oro], [8, 6, C.oro], [6, 2, C.jadeL], [5, 6, C.oroSS], [9, 3, C.oroLL], [9, 4, C.oroS]]) pon(233 + i, 85 + j, c); for (const [x0, y0, x1, y1] of [[246, 87, 250, 82], [234, 92, 228, 95], [239, 95, 236, 103], [250, 82, 249, 78]]) R.linea(x0, y0, x1, y1, C.maderaSS); for (const [i, j] of [[0, 0], [5, 3], [-3, 5]]) { const Y = Math.min(130, 92 + j + 60 * cae * cae); R.disco(Math.round(238 + i), Math.round(Y), 3, K); R.disco(Math.round(238 + i), Math.round(Y), 2, C.calS); pon(237 + i, Y - 1, C.calL); } } R.recorte(null);
    if (cae > 0) for (let y = 93; y < 164; y++) { const u = (y - 93) / 71, c = 240 - u * 48, m = 5 + u * 13; for (let x = Math.round(c - m); x <= c + m; x++) if (by(x, y) < 0.62) mezcla(x, y, C.oroL, cae * 0.42 * (1 - Math.abs(x - c) / m) * (1.1 - u * 0.6)); }
    polvo(240, 130, t, a(10.72), 12, 3, 0.9, ['#f2ead8', '#c4b49a']); }
  // quien lleva el banderín del rey, y los otros dos: se vuelven uno a uno y después bajan la cabeza
  const gira = (k) => t > a(9.35) + k * 0.16 && t < MIRA + k * 0.09, baja = (k) => suave(tramo(t, MIRA + k * 0.09, MIRA + 0.2 + k * 0.09)) * 3, bota = (k) => (t > a(11.0) + k * 0.2 ? bote((t - k * 0.2) % 0.62, 0.05, 0.25, 1.4) : 0);
  const bx = 262, ond = (i) => Math.round(Math.sin(t * 4.2 - i * 0.42) * 1.6 * (i / 20)), arr = suave(tramo(t, a(5.6), a(6.05)));
  { const x = bx + 17, y0 = Math.round(112 + (1 - arr) * 10); for (let y = y0 - 4; y <= 165; y++) { pon(x - 1, y, K); pon(x + 2, y, K); pon(x, y, C.maderaL); pon(x + 1, y, C.maderaS); } R.disco(x + 1, y0 - 6, 2, C.oro); pon(x, y0 - 7, C.oroLL); for (let i = 0; i <= 22; i++) for (let j = 0; j <= 16; j++) { const bo = i === 22 || j === 0 || j === 16, X = x - 2 - i, Y = y0 + j + ond(i); if (i > 16 && Math.abs(j - 8) < (i - 16) * 0.9) continue; pon(X, Y, bo ? K : j === 2 || j === 14 ? C.oro : (i + ond(i)) % 7 < 2 ? C.rojoS : C.rojo); } for (const [i, j] of [[4, 5], [7, 5], [10, 5], [13, 5]].concat(Array.from({ length: 10 }, (_, q) => [4 + q, 8]), Array.from({ length: 10 }, (_, q) => [4 + q, 9]), Array.from({ length: 10 }, (_, q) => [4 + q, 10]), [[4, 6], [4, 7], [5, 7], [7, 6], [7, 7], [6, 7], [8, 7], [10, 6], [10, 7], [9, 7], [11, 7], [13, 6], [13, 7], [12, 7]])) pon(x - 2 - i, y0 + j + ond(i), C.oroL); }
  for (const [k, d, x] of [[2, EL.soldado3MZ, bx], [1, EL.soldado2MZ, 234]]) { const g = gira(k); act(gacha(d, baja(k)), x, 165, t, { dir: g ? 1 : -1, sorpresa: g, triste: t > MIRA + k * 0.09, sonrisa: t < a(8.6), salto: bota(k), sostiene: k === 2 ? [x + 17, 152] : t < a(8.7) ? [x - 7, 148] : undefined }); }
  { const g = gira(0), m = act(gacha(EL.soldado1MZ, baja(0)), 208, 166, t, { dir: g ? 1 : -1, sorpresa: g, triste: t > MIRA, sonrisa: t < a(8.6), salto: bota(0), sostiene: t < a(9.2) ? [202, 149] : undefined }); if (t < a(9.2)) canasta(199, 157, 17, t, 4); }
  // Cortés: levanta un disco de oro para el rey, y luego tose
  const alza = suave(tramo(t, a(5.7), a(6.2))) - suave(tramo(t, a(7.3), a(7.7))), tos = TOSE.reduce((s, q) => s + bote(t, q, 0.24, 2.4), 0), gc = t > a(9.5) && t < a(10.8), enTos = t > TOSE[0] - 0.2;
  const co = act(gacha(EL.cortesMZ, enTos ? 1 + tos : 0), 178 - tos, 163, t, { dir: gc ? 1 : -1, sorpresa: gc, sonrisa: alza > 0.3, habla: hab(t, a(5.7), a(6.9)), triste: enTos, sostiene: enTos ? [181 - tos, 148] : t < a(9.0) ? [171, 150 - alza * 12] : undefined });
  if (t < a(9.0)) { const [x, y] = co.mano; for (let j = -7; j <= 7; j++) for (let i = -7; i <= 7; i++) { const d = Math.hypot(i, j); if (d < 7.4) pon(x - 1 + i, y - 6 + j, d > 6.3 ? K : d > 5.1 ? C.oroL : d > 4.2 ? C.oroS : d > 2 ? (Math.floor(Math.atan2(j, i) * 2.6 + 9) % 2 ? C.oroL : C.oro) : d > 1.2 ? C.oroSS : C.oroLL); } destello(x - 4, y - 9, t, a(6.1), 6); }
  for (const q of TOSE) { const u = (t - q) / 0.4; if (u > 0 && u < 1) for (let k = 0; k < 6; k++) mezcla(174 - u * 11 - (k % 3) * 2, 148 - (k - 3) * u * 2.4, C.calL, 0.9 * (1 - u)); }
  // la cal en las botas
  for (const [x, y, k] of [[208, 166, 0], [234, 165, 1], [bx, 165, 2]]) for (const i of [2, 3, 5, 9, 10, 12]) pon(x + i, y - Math.round(bota(k)) - (i % 2), C.calL); for (const i of [3, 4, 9, 11]) pon(178 + i, 162 + (i % 2), C.calL);
  // Moctezuma: da un paso, lo cuenta con calma y señala la pared
  const v = suave(tramo(t, a(7.1), a(7.8))), mx = lerp(68, 88, v), se = suave(tramo(t, SENALA - 0.2, SENALA)) - suave(tramo(t, a(11.0), a(11.3)));
  const mo = act(EL.moctezumaDiademaMZ, mx, 162, t, { dir: 1, anda: v > 0 && v < 1, habla: hab(t, a(7.35), a(10.75)), sonrisa: t > a(10.75), sostiene: se > 0.05 ? [mx + 12 + 14 * se, 151 - 15 * se] : undefined });
  if (se > 0.6) { const [x, y] = mo.mano; for (let i = 1; i <= 4; i++) { pon(x + 1 + i, y - 1 - (i >> 1), hex('#b87848')); pon(x + 1 + i, y - 2 - (i >> 1), K); pon(x + 1 + i, y - (i >> 1), K); } pon(x + 6, y - 3, K); }
  T.aposentosDelante(R, t, O);
};

// ── 3 ── tres días arrancando el oro
const D0 = a(12.4), D1 = a(15.72), DIA = (D1 - D0) / 3;
const p3 = (t) => {
  const dias = 3 * clamp((t - D0) / (D1 - D0)), f = dias % 1, noche = f > 0.7 && f < 0.93 && dias < 3, O = { encuadre: 'patio', dias }; T.orfebres(R, t, O);
  // cada tirón arranca algo: las plumas a la izquierda, las chapas al montón de la derecha
  const c = (t - P3) / 0.36, q = c % 1, n = Math.floor(c), tira = noche ? 0 : Math.sin(clamp(q * 1.6) * Math.PI);
  // el escudo que pelan entre los dos, de pie sobre el petate del centro: cada día le quedan menos plumas
  const quedan = Math.max(0, 14 - Math.floor(dias * 5)), ex = 151, ey = 141, tie = Math.round(tira * 1.2 * (n % 2 ? 1 : -1));
  sombra(ex, 159, 15); R.base(ex - 15, 126, ex + 15, 159, 'el escudo de plumas');
  for (let k = 0; k < 14; k++) { const an = -Math.PI * 0.98 + k / 13 * Math.PI * 0.96, L = 15 + (k % 2) * 2; if ((k * 5) % 14 >= quedan) continue; for (let r = 13; r < 13 + L; r++) { const X = ex + tie + Math.cos(an) * r, Y = ey + Math.sin(an) * r, w = r > 11 + L ? 0 : 1; for (let i = -w - 1; i <= w + 1; i++) pon(X - Math.sin(an) * i, Y + Math.cos(an) * i, Math.abs(i) > w ? K : [C.jade, C.rojoL, C.azulM][k % 3]); } }
  const oro = clamp(1 - dias / 3); for (let j = -16; j <= 16; j++) for (let i = -16; i <= 16; i++) { const d = Math.hypot(i, j); if (d > 16.4) continue; const an = Math.atan2(j, i), pel = hs(Math.floor(an * 2.6 + 9), Math.floor(d / 5), 77) > oro; pon(ex + tie + i, ey + 1 + j, d > 15.2 ? K : pel ? ((i + j + 40) % 5 === 0 ? C.maderaS : (i + 40) % 3 ? C.petate : C.petateS) : d > 12.4 ? (Math.floor(an * 7 + 30) % 2 ? C.oroL : C.oro) : d > 11.2 ? C.oroSS : Math.abs(j) < 3 && Math.abs(((i + 24) % 8) - 4) < 3 - Math.abs(j) + 1 ? C.oroLL : Math.abs(j) < 4 ? C.rojo : Math.abs(j) < 5 ? C.oroSS : hs(i >> 1, j >> 1, 31) > 0.6 ? C.jadeL : hs(i >> 1, j >> 1, 31) > 0.3 ? C.jade : C.azulM); }
  const m1 = act(EL.orfebre1MZ, 112 - tira * 3, 160, t, { dir: 1, enfado: tira > 0.5, triste: tira <= 0.5, sostiene: [131 - tira * 9, 150 - tira * 4] });
  const m2 = act(EL.orfebre2MZ, 175 + tira * 3, 160, t, { dir: -1, triste: true, sostiene: [170 + tira * 9, 150 - tira * 4] });
  if (!noche && dias < 3) for (let k = 0; k < 2; k++) { const u = (q + k) / 2; if (n - k < 0) continue; const X = lerp(126, 48, u), Y = lerp(124, 146, u) - Math.sin(u * Math.PI) * 26, g = u * 9 + n; for (let i = -6; i <= 6; i++) for (const w of [-1, 0, 1]) pon(X + Math.cos(g) * i - Math.sin(g) * w, Y + Math.sin(g) * i * 0.7 + Math.cos(g) * w, Math.abs(i) > 5 ? K : [C.jadeL, C.rojoL, C.azulM][(n - k) % 3]);
    const Z = lerp(178, 262, u), W = lerp(124, 142 - dias * 8, u) - Math.sin(u * Math.PI) * 26, an = Math.abs(Math.cos(u * 14)); for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const d = Math.hypot(i / Math.max(0.25, an), j); if (d < 5.2) pon(Z + i, W + j, d > 4 ? K : i + j < 0 ? C.oroLL : C.oro); } }
  // el soldado que vigila: se duerme de pie cada noche y da un brinco al amanecer
  const desp = [1, 2, 3].reduce((s, k) => s + bote(t, D0 + DIA * (k - 0.06), 0.26, 7), 0), du = noche ? 3 : f > 0.55 && dias < 3 ? 1 : 0;
  lanza(233, 172, 233 + (noche ? 3 : 0), 128); const s = act(gacha(EL.soldado1MZ, du), 216 + (noche ? Math.sin(t * 5) : 0), 171, t, { dir: 1, salto: desp, sorpresa: desp > 1, parpadea: noche, sostiene: [231, 160 - desp], habla: noche });
  if (noche) { const u = (t * 1.6) % 1; R.disco(Math.round(232 + 1), Math.round(153 - 1), Math.round(1 + u * 2.4), hex('#c8dcf0')); pon(232, 151, C.calL); }
  T.orfebresDelante(R, t, O);
};

// ── 4 ── el pájaro que se derrite
const DUELE = a(17.72), TOCA = a(19.2), FIN = a(21.5);
// Atom, al doble, con los guantes en los ojos: ab 0 = tapados del todo, 1 = mira entre los dedos; sube 0–1: las manos arriba
// (el brazo es el de atom-personaje.js; los guantes, los suyos vistos por el dorso, con los dedos marcados)
let TMP = null;
const atomTapado = (x, suelo, t, sube, ab, o) => {
  if (sube <= 0.02) return T.AT.atom(R, x, suelo, t, { s: 2, dir: -1, pose: 'quieto', ...o });
  TMP ??= R.nuevo(); const prev = R.usar(TMP); TMP.fill(VAC); const [cx, cy] = T.AT.atom(R, 160, 100, t, { dir: -1, pose: 'quieto', ...o }).centro, G = hex('#ffffff'), CR = hex('#f4e6c8');
  for (let y = cy + 3; y <= cy + 7; y++) for (let i = -9; i <= 9; i++) if (i <= -5 || i >= 4) { const c = R.pget(cx + i, y) >>> 0; if (c === K >>> 0 || c === G >>> 0 || c === CR >>> 0) R.pset(cx + i, y, VAC); }
  const br = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1), p = (X, Y, c) => R.pset(Math.round(X), Math.round(Y), c); for (let k = 0; k <= n; k++) { const X = x0 + (x1 - x0) * k / n, Y = y0 + (y1 - y0) * k / n; p(X, Y - 1, K); p(X, Y + 1, K); p(X - 1, Y, K); p(X + 1, Y, K); } for (let k = 0; k <= n; k++) p(x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n, CR); };
  const ba = (1 - sube) * 5; br(cx - 5, cy + 3, cx - 4, cy + 2 + ba); br(cx + 4, cy + 3, cx + 3, cy + 2 + ba);
  R.usar(prev); for (let y = 78; y <= 101; y++) for (let i = 145; i <= 175; i++) { const c = TMP[y * 320 + i] >>> 0; if (c !== VAC) R.rect(x + (i - 160) * 2, suelo + (y - 100) * 2, x + (i - 160) * 2 + 1, suelo + (y - 100) * 2 + 1, c); }
  const GU = ['.kkkkkkkk.', 'kGGSGGSGGk', 'kGGSGGSGGk', 'kGGSGGSGGk', 'kGGSGGSGGk', 'kGGGGGGGGk', 'kGGGGGGGSk', 'kSGGGGGSSk', '.kSSSSSSk.', '..kkkkkk..'], AB = ['.kkk..kkk.', 'kGGGkkGGGk', 'kGGkYYkGGk', 'kGGkEEkGGk', 'kGGkEEkGGk', 'kGGkYYkGGk', 'kGGGkkGGSk', 'kSGGGGGSSk', '.kSSSSSSk.', '..kkkkkk..'], P = { k: K, G, S: hex('#b4bcd6'), Y: hex('#ffd34a'), E: K }, X = x + (cx - 160) * 2, Y = suelo + (cy - 100) * 2 - 7 + Math.round(ba * 2.4);
  pinta(GU, X - 10, Y, P); pinta(ab > 0.5 && sube > 0.9 ? AB : GU, X, Y, P);
};
const p4 = (t) => {
  const pj = t < TOCA ? 0.06 * tramo(t, a(16.3), a(17.3)) + 0.4 * suave(tramo(t, a(17.3), TOCA)) : 0.46 + 0.24 * tramo(t, TOCA, a(20.55)) + 0.3 * tramo(t, a(20.55), FIN), O = { encuadre: 'crisol', pajaro: pj };
  const g = T.orfebres(R, t, O);
  // la cuerda: de las manos del orfebre a la viga, y de la viga al pájaro
  const suelta = t > a(16.3) && t < a(19.9), jal = suelta ? (t * 2.4) % 1 : 0, hy = 126 + jal * 9, flo = tramo(t, a(20.6), FIN);
  const cu = (x0, y0, x1, y1, com) => { for (let i = 0; i <= 60; i++) { const u = i / 60, X = lerp(x0, x1, u) + Math.sin(u * Math.PI) * com, Y = lerp(y0, y1, u); pon(X, Y, i % 3 ? hex('#e8d8b0') : hex('#a08860')); pon(X + 1, Y, i % 3 ? hex('#a08860') : hex('#6a5438')); } };
  const o1 = doble(gacha(EL.orfebre1MZ, t > a(21.2) ? 2 : 0), 56, 162, t, { dir: 1, triste: true, enfado: false, hacia: [92, t < FIN ? hy : 146] });
  if (t < FIN + 0.1) { cu(o1.mano[0], o1.mano[1], 118, 27, Math.sin(t * 5) * 0.8 - 5 * flo); R.linea(118, 27, 151, 27, hex('#a08860')); R.disco(118, 27, 3, K); R.disco(118, 27, 2, C.maderaL); cu(o1.mano[0], o1.mano[1], o1.mano[0] - 6, 150, Math.sin(t * 7) * 2); }
  // el otro atiza las brasas y, en «hurts», aparta la cara
  const ap = t > DUELE - 0.1, ati = Math.sin(t * 5) * 4;
  const o2 = doble(gacha(EL.orfebre2MZ, ap ? 1 : 0), 234 + (ap ? 3 : 0), 162, t, { dir: ap ? 1 : -1, triste: true, hacia: ap ? [262, 124 + Math.sin(t * 8) * 1.2] : [222 + ati, 140] });
  if (!ap) { const [mx, my] = o2.mano; for (const [i, c] of [[-1, K], [2, K], [0, C.maderaL], [1, C.maderaS]]) R.linea(Math.round(mx + 6), Math.round(my - 5) + i, Math.round(212 + ati), 157 + i, c); }
  // Atom, detrás del cántaro: lo admira, se tapa los ojos y mira entre los dedos
  const sube = suave(tramo(t, DUELE - 0.25, DUELE)) - suave(tramo(t, a(21.1), a(21.35))), ab = suave(tramo(t, a(19.6), a(19.9)));
  sombra(287, 166, 14); atomTapado(287, 166 , t, sube, ab, { cara: t < DUELE - 0.25 ? 'sonrisa' : ab > 0.5 && t < a(21.0) ? 'sorpresa' : 'triste' });
  // la salpicadura al tocar el oro, y las gotas que levanta mientras se deshace
  for (let k = 0; k < 18; k++) { const u = (t - TOCA - (k % 3) * 0.06) / (0.55 + hs(k, 1, 3) * 0.3); if (u <= 0 || u >= 1) continue; const l = (hs(k, 2, 3) - 0.5) * 84, X = 160 + l * u, Y = 84 - Math.sin(u * Math.PI) * (14 + hs(k, 3, 3) * 20) + u * 3; for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) pon(X + i, Y + j, u < 0.5 ? C.oroLL : C.fuegoL); pon(X, Y + 2, C.fuego); }
  if (t > TOCA && t < a(21.2)) for (let k = 0; k < 7; k++) { const u = ((t - TOCA) * 0.9 + k / 7) % 1; for (let i = 0; i < 3; i++) mezcla(134 + k * 9 + Math.sin(u * 5 + k) * 4 + i, 74 - u * 34, C.oroLL, 0.5 * (1 - u)); }
  T.orfebresDelante(R, t, O);
};

// ── 5 ── las barras, el reparto y la caja
const PARTE = a(22.75), DIVIDE = a(23.2), JOYA = [a(24.35), a(24.72), a(25.1), a(25.48)], CIERRA = a(26.08);
// la tapa abierta con las cuatro joyas, sacada del decorado: cada joya suelta, el forro vacío y el suelo que hay detrás
const CASCO = TOCADOS.capaceteMZ[0];
let CAJA = null; const RAN = [[131, 146], [147, 158], [159, 172], [173, 186]], FORRO = ['#c6b898', '#dccfb0', '#f4ecd8', '#fffaf0'].map(hex);
const caja = () => { if (CAJA) return CAJA; const b = R.nuevo(), prev = R.usar(b); T.orfebres(R, 0, { encuadre: 'barras', joyas: 0, barras: 0 }); R.usar(prev); const F = new Set(FORRO), at = (x, y) => b[y * 320 + x];
  const lisa = (x, y) => FORRO[clamp(Math.floor((0.62 + Math.sin(x * 0.5 + y * 0.2) * 0.14 - (y < 122 ? 0.3 : 0)) * 3 + by(x, y) - 0.1), 0, 3)];
  const J = RAN.map(([p, q]) => { const L = []; for (let y = 120; y <= 137; y++) for (let x = p; x <= Math.min(q, 184); x++) if (!F.has(at(x, y))) L.push([x, y, at(x, y)]); return L; });
  return (CAJA = { at, lisa, J, detras: (x, y) => at(203 + ((x - 124) % 66), y) }); };
const p5 = (t) => {
  const Q = caja(), bar = 2 + 7 * tramo(t, P5 + 0.1, a(24.4)) + 1.999 * tramo(t, a(24.4), a(27.0)), joy = 1 - 0.72 * tramo(t, P5, a(24.2)), O = { encuadre: 'barras', joyas: joy, barras: Math.min(10.99, bar) };
  T.orfebres(R, t, O);
  const k = JOYA.findIndex((q) => t < q + 0.3), enJ = t > JOYA[0] - 0.3 && k >= 0, sal = enJ ? clamp((t - JOYA[k]) / 0.3) : 0, echa = (t * 2.6) % 1;
  // el orfebre: primero echa joyas al molde; después guarda las cuatro mejores
  const antesJ = t < a(24.0), coge = enJ && sal <= 0;
  const m1 = doble(EL.orfebre1MZ, 90, 152, t, { dir: antesJ || (coge && t < JOYA[k] - 0.16) ? -1 : 1, triste: antesJ, sonrisa: t > CIERRA, hacia: antesJ ? [84 - echa * 6, 134 - Math.sin(echa * Math.PI) * 8] : t < a(25.8) ? [122, 126 - sal * 6] : [118, 138] });
  // los dos soldados: una para ti y otra para mí
  const pasa = tramo(t, PARTE, DIVIDE), g1 = t > a(23.95), baja = suave(tramo(t, a(25.72), CIERRA)), hop = bote(t, DIVIDE, 0.3, 4);
  const m2 = doble(EL.soldado1MZ, 192, 152, t, { dir: g1 ? -1 : 1, sonrisa: true, habla: hab(t, a(22.3), a(23.1)), salto: bote(t, CIERRA, 0.24, 3), hacia: g1 ? [178, 122 + baja * 18] : [222, 130] });
  // el segundo la mira, da un brinco para que el casco salte y la esconde debajo
  const SUBE = a(24.25), quita = Math.sin(tramo(t, SUBE, a(24.98)) * Math.PI), mete = suave(tramo(t, a(24.32), a(24.62))), puesto = t > a(24.62), brin = bote(t, SUBE - 0.14, 0.3, 6), sin = t > SUBE, disim = t > a(25.3);
  const m3 = doble(EL.soldado2MZ, 252, 152, t, { dir: disim ? (Math.floor((t - a(25.3)) / 0.5) % 2 ? -1 : 1) : -1, tocado: sin ? '' : undefined, sonrisa: true, salto: hop + brin, hacia: sin ? (t < a(25.2) ? [248, 108] : undefined) : pasa < 1 ? [246, 128] : [244, 124 + Math.sin(t * 7)] });
  const bam = puesto ? Math.sin(t * 9) * 0.05 * clamp(a(25.8) - t) : 0;
  if (t > PARTE - 0.45 && pasa < 1) { const x0 = m2.mano[0] + 2, x1 = m3.mano[0]; T.barraOro(R, lerp(x0, x1, pasa), lerp(m2.mano[1], m3.mano[1], pasa) - 4 - Math.sin(pasa * Math.PI) * 9, 30, t, { alto: 8, brillo: 1, ang: -0.3 + pasa * 0.3 }); }
  else if (pasa >= 1) T.barraOro(R, lerp(m3.mano[0] - 1, 267, mete), lerp(m3.mano[1] - 5, 107, mete) - Math.sin(mete * Math.PI) * 5, 30 + mete * 10, t, { alto: 8, brillo: 1, curva: 1 - mete, ang: 0.1 * mete + bam });
  if (sin) pinta(CASCO, 252 + quita * 3, 94 - brin - (puesto ? 5 : 0) * (1 - quita) - quita * 21 - bote(t, CIERRA, 0.24, 3), { k: K, X: hex('#a8b0c0'), x: hex('#6a7488'), w: hex('#eef4fc') }, 2, -1);
  if (!g1 && t > DIVIDE) T.barraOro(R, m2.mano[0] + 1, m2.mano[1] - 4, 26, t, { alto: 8, brillo: 1, ang: -0.2 });
  T.orfebresDelante(R, t, O);
  // las joyas feas caen al molde
  if (antesJ && t > P5 + 0.2) for (let i = 0; i < 2; i++) { const u = (echa + i) / 2, X = lerp(72, 126, u), Y = lerp(138, 151, u) - Math.sin(u * Math.PI) * 13, an = Math.max(0.3, Math.abs(Math.cos(u * 9 + i))); for (let j = -4; j <= 4; j++) for (let q = -4; q <= 4; q++) { const d = Math.hypot(q / an, j); if (d < 4.4) pon(X + q, Y + j, d > 3.2 ? K : q + j < 0 ? C.oroLL : C.oro); } }
  // la caja: el forro vacío, las joyas que van llegando y la tapa que baja
  if (baja < 1) { const al = Math.round(22 * (1 - suave(baja))), pone = (x, y, c) => { if (baja > 0) { const Y = 138 - Math.round((138 - y) * al / 22); pon(x, Y, c); } else pon(x, y, c); };
    if (baja > 0) { for (let y = 116; y <= 137; y++) for (let x = 124; x <= 190; x++) if (x >= 126 && x <= 188) pon(x, y, Q.detras(x, y)); for (let y = 116; y <= 137; y++) for (let x = 126; x <= 188; x++) pone(x, y, Q.at(x, y)); if (al < 3) for (let x = 126; x <= 188; x++) pon(x, 137, K); }
    Q.J.forEach((L, j) => { const u = clamp((t - JOYA[j]) / 0.3); if (u >= 1) return; for (const [x, y] of L) pon(x, y, Q.lisa(x, y)); if (u > 0) { const [p, q] = RAN[j], cx = (p + q) / 2, dx = lerp(m1.mano[0] + 4 - cx, 0, u), dy = lerp(m1.mano[1] - 6 - 129, 0, u) - Math.sin(u * Math.PI) * 14; for (const [x, y, c] of L) pon(x + dx, y + dy, c); } });
    // la que tiene en la mano, antes de guardarla
    if (enJ && sal <= 0 && t > JOYA[k] - 0.16) { const [p, q] = RAN[k], cx = (p + q) / 2; for (const [x, y, c] of Q.J[k]) pon(x + m1.mano[0] + 4 - cx, y + m1.mano[1] - 6 - 129, c); } }
  else { for (let y = 116; y <= 137; y++) for (let x = 126; x <= 188; x++) pon(x, y, Q.detras(x, y)); for (let y = 132; y <= 139; y++) for (let x = 123; x <= 191; x++) { const bo = y === 132 || y === 139 || x === 123 || x === 191; if ((y === 132 || y === 139) && (x < 125 || x > 189)) continue; const ve = hs(Math.floor(x / 7), y, 9); pon(x, y, bo ? K : (x - 124) % 22 < 3 ? (y < 134 ? hex('#c8d0dc') : hex('#6a7488')) : y === 133 ? C.maderaL : ve > 0.6 ? C.madera : ve > 0.2 ? C.maderaS : C.madera); } R.rect(153, 136, 161, 143, K); R.rect(154, 137, 160, 142, C.oro); R.rect(154, 137, 160, 137, C.oroLL); R.rect(157, 139, 157, 141, K); polvo(130, 138, t, CIERRA, 8, 4, 0.8); polvo(184, 138, t, CIERRA, 8, 5, 0.8); }
  JOYA.forEach((q, j) => destello((RAN[j][0] + RAN[j][1]) / 2 + 3, 124, t, q + 0.28, 6)); destello(157, 134, t, CIERRA + 0.05, 7);
};
const efectos = [[a(1.0), 'pasos'], [CRUZA, 'golpecito'], [DA + 0.1, 'toc'], [a(6.1), 'brillo'], [a(10.74), 'golpecito'], [a(12.6), 'papel'], [a(13.6), 'tic'], [a(14.7), 'papel'], [a(16.9), 'carro'], [TOCA, 'chof'], [a(20.3), 'burbujas'], [a(22.3), 'toc'], [DIVIDE, 'toc'], [JOYA[0] + 0.28, 'tic'], [CIERRA, 'cerrojo']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5]], { efectos, año: 1520 });
''')

E['mz-durero'] = ('El sol que vio Durero', """// MZ-DURERO (frase 8), cartela «1520». Cinco planos:
//  1. el barco del rey: Atom, mareado y verde, abrazado al sol atado en la cubierta; una gaviota se posa encima; en
//     «Europe» el vigía baja el catalejo y señala a proa;
//  2. el salón de Bruselas: Durero entra con su sombrero rojo; en «seen» ve el sol y el sombrero se le cae; el galgo
//     blanco se levanta, trota y lo huele, y él se acerca sin enterarse;
//  3. el taller del padre, sin año: el niño, subido al cajón, dibuja en su caballete la copa que el padre martilla; en
//     «goldsmith's son» el padre la levanta, echa rayos y el niño alarga la mano;
//  4. muy cerca del sol: el mismo gesto, ya de mayor: en «seen» un aro de brillo recorre el canto; en «heart», el
//     corazón; y saca la libreta y dibuja sin mirar el papel; el galgo lleva puesto el sombrero;
//  5. el salón vacío, sin año: Atom arrima un banquito y pone la mano en la marca redonda; vuelve un momento el sol, y en
//     «melted» se escurre por la pared y se apaga el aro de luz del suelo.""", COMUN + r"""
// los instantes, en segundos de esta escena según linea.json; d() los convierte en la fracción de su frase
const d = (s) => en('durero', (s - 1.5) / 27.518);
// los cortes: «and in August», «the most famous painter», «that in all his life», «That sun was never»
const P2 = d(5.38), P3 = d(11.0), P4 = d(17.68), P5 = d(23.8);

// el sombrero rojo de Durero, con su pluma: mira a la derecha; (x, y), su esquina de arriba (16 × 8)
const SOMB = ['...kkkkkk..kkk..', '..kRLLLRRkkWWWk.', '.kRLRRRRRRkWWwk.', '.kRRRRRRRrkwwk..', '.kNNNNNNNNkkk...', 'kkRRRRRRRRRkkkk.', 'kLLLRRRRRRRRRRrk', '.kkkkkkkkkkkkkk.'];
const PS = cols({ k: K, R: '#c0303a', L: '#e8606a', r: '#8a1e2c', N: '#e8c060', W: '#fbf8f0', w: '#c8c4d0' });
// el galgo: echado, de pie (dos pasos) y oliendo el suelo; todos miran a la derecha
const GECHA = ['...................kk....', '..................kGGkk..', '.................kgGGkGk.', '.................kGGGGGGk', '................kGGGkkkk.', '....kkkkkkkk...krrrk.....', '..kkGGGGGGGGkkkGGgk......', '.kGGGGGGGGGGGGGGGgk......', '.kGgGGGGGgGGGGGGgk.......', 'kGGgkGGGGgkkGGGgkkkkk....', 'kGGGkkkkkkkkkGGGGGGGGk...', '.kkkk.......kkkkkkkkk....'];
const GDUER = ['....kkkkkkkk.............', '..kkGGGGGGGGkkk..........', '.kGGGGGGGGGGGGGkkk.......', '.kGgGGGGGgGGGGrGGkkk.....', 'kGGgkGGGGgkkGrGGgGGGkkk..', 'kGGGkkkkkkkkkGGGkkGGGGGk.', '.kkkk.......kkkkkkkkkkk..'];
const GPIE = ['....................kk....', '...................kGGkk..', '..................kgGGkGk.', '..................kGGGGGGk', '..................kGGGkkk.', '......kkkk.......krrrk....', '....kkGGGGkkkkkkkGGgk.....', '...kGGGGGGGGGGGGGGGgk.....', '...kGGGGGGGGGGGGGGGk......', '...kGGGkkGGGGGGGGGgk......', '...kGGk..kkkkkGGGGgk......'];
const GHUE = ['..........................', '..........................', '..........................', '..........................', '......kkkk................', '....kkGGGGkkkkkkkkk.......', '...kGGGGGGGGGGGGGGGkk.....', '...kGGGGGGGGGGGGGGGrrk....', '...kGGGGGGGGGGGGGGkGGGk...', '...kGGGkkGGGGGGGGGgkGGGkk.', '...kGGk..kkkkkGGGGgkkGGkGk'];
const GPAT = [['..kGGk........kGkGGk......', '..kGk.........kGk.kGk.....', '..kGk.........kGk.kGk.....', '..kGGk........kGGkkGGk....', '...kk..........kk..kk.....'], ['...kGGk......kGk..kGGk....', '....kGk.....kGk....kGk....', '...kGk......kGk....kGk....', '...kGGk.....kGGk...kGGk...', '....kk.......kk.....kk....']];
const PG = (can) => cols({ k: K, G: can ? '#c8a47a' : '#d0ccd0', g: can ? '#94704a' : '#8a8694', r: '#b83a3a' });
const cola = (x, y, t, v, c, s = 1) => { for (let i = 0; i < 8; i++) { const Y = y - i * 0.9 * s + Math.sin(t * v - i * 0.35) * i * 0.32 * s; for (let q = 0; q < s; q++) for (let z = 0; z < s; z++) { pon(x - i * s - q, Y + z, c); pon(x - i * s - q, Y + s + z, K); pon(x - i * s - q, Y - 1, K); } } };

// ── 1 ── el barco del rey
const p1 = (t) => {
  const O = { encuadre: 'barco' }, g = T.mar(R, t, O), cu = (x) => g.cubierta(t, x), incl = cu(200) - cu(130);
  // un marinero iza el cabo de la vela, mano sobre mano
  const tir = Math.abs(Math.sin(t * 3.4)), yc = cu(119), m1 = act(EL.marineroMZ, 113, yc + 2, t, { dir: 1, sombra: false, enfado: tir > 0.6, sostiene: [131, yc - 17 + tir * 9] });
  { const [tx, ty] = g.enNave(t, 131, 60); R.linea(m1.mano[0], m1.mano[1], tx, ty, hex('#8a6a3a')); R.linea(m1.mano[0] + 1, m1.mano[1], tx + 1, ty, K); R.linea(m1.mano[0], m1.mano[1], m1.mano[0] - 3, Math.round(yc), hex('#8a6a3a')); }
  // Atom, verde, abrazado al borde del sol: se le van los pies con cada bandazo
  const van = incl * 0.5, sus = Math.abs(incl) > 5, ax = 143 + van * 0.25, ay = cu(143) - 7 - Math.abs(Math.sin(t * 1.9)) * 2.2, ra = T.AT.atom(R, ax, ay, t, { pose: 'sostiene', dir: 1, cara: sus ? 'sorpresa' : 'triste' });
  { const [cx, cy] = ra.centro; for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) if (Math.hypot(i + 0.5, j + 0.5) < 5) { const c = R.pget(cx + i, cy + j); if ((c & 255) > 120) mezcla(cx + i, cy + j, hex('#7ac85a'), 0.62); }
    for (let k = 0; k < 3; k++) { const an = t * 5 + k * 2.1, X = cx + Math.cos(an) * 9, Y = cy - 10 + Math.sin(an) * 2.6; for (const [i, j] of [[0, 0], [1, 0], [0, 1], [-1, 0], [0, -1]]) pon(X + i, Y + j, i || j ? hex('#9ae06a') : C.calL); }
    // un goterón de sudor
    const u = (t * 1.1) % 1; pon(cx - 6 - u * 3, cy - 4 + u * 8, hex('#a8e4f4')); pon(cx - 6 - u * 3, cy - 3 + u * 8, hex('#5ab0d0')); }
  // la gaviota se posa en lo alto del sol, lo mira y le da un picotazo
  { const lle = suave(tramo(t, d(2.2), d(3.1))), va = suave(tramo(t, d(4.75), d(5.9))), [sx, sy] = g.enNave(t, 166, 69), X = lerp(lerp(250, sx, lle), 90, va), Y = lerp(lerp(50, sy, lle), 40, va) - Math.sin(va * Math.PI) * 6, vuela = lle < 1 || va > 0, pic = !vuela && (t % 0.9) < 0.22 ? 2 : 0, al = Math.sin(t * 16) > 0;
    if (vuela) pinta(al ? ['.kk.......kk.', 'kWWk.....kWWk', '.kWWk...kWWk.', '..kWWkkkWWk..', '...kWWWWWkok.', '....kkkkkk...'] : ['.............', '.............', '...kkkkkkk...', '.kkWWWWWWWko.', 'kWWWkkkkWWWk.', '.kkk....kkk..'], X - 6, Y - 9, cols({ k: K, W: '#f6f8fc', o: '#f0a030' }), 1, va > 0 ? -1 : -1);
    else { pinta(['....kkk...', '...kWWWk..', '...kWkWkk.', '...kWWWook', '.kkWWWWkk.', 'kgGWWWWk..', '.kgGWWWk..', '..kkkkk...', '...o.o....'], X - 5, Y - 8 + pic, cols({ k: K, W: '#f6f8fc', G: '#c8d0dc', g: '#8a94a8', o: '#f0a030' }), 1, Math.floor(t * 0.9) % 2 ? 1 : -1); } }
  // el vigía de proa: mira por el catalejo y, en «Europe», señala
  { const ve = t > d(4.62), yv = cu(214) + 2, hop = bote(t, d(4.7), 0.3, 4) + bote(t, d(5.1), 0.3, 4), m = act(EL.marineroMZ, 210, yv, t, { dir: ve && t < d(4.95) ? -1 : 1, sombra: false, salto: hop, sorpresa: ve && t < d(4.8), sonrisa: t >= d(4.8), habla: hab(t, d(4.62), d(5.5)), sostiene: t > d(4.95) ? [232, yv - 17 - hop] : ve ? undefined : [226, yv - 15 + Math.sin(t * 1.3)], pal: cols({ J: '#3a6ac8', j: '#26468a', G: '#3a6ac8' }) });
    if (!ve) { const [x, y] = m.mano; R.rect(x - 4, y - 3, x + 11, y + 1, K); R.rect(x - 3, y - 2, x + 3, y, hex('#a06a34')); R.rect(x + 4, y - 2, x + 9, y, C.oro); R.rect(x + 4, y - 2, x + 9, y - 2, C.oroLL); R.rect(x + 10, y - 2, x + 10, y, hex('#a8d8e8')); pon(x, y + 1, hex('#e8b48c')); pon(x + 1, y + 1, hex('#e8b48c')); destello(x + 11, y - 1, t, d(3.0), 5); } }
  T.marDelante(R, t, O);
};

// ── 2 ── el salón: el sombrero
const VE = d(8.5), CAE = VE + 0.5;
const p2 = (t) => {
  const O = { encuadre: 'salon', camara: 'general', galgos: false }, g = T.bruselas(R, t, O);
  // un aro de luz sale del sol cuando lo ve
  { const u = tramo(t, VE - 0.05, VE + 1.1); if (u > 0 && u < 1) for (let q = 0; q < 2; q++) { const r = 36 + (u - q * 0.16) * 90; if (r < 36) continue; for (let an = 0; an < 6.283; an += 0.012) for (let w = 0; w < 3; w++) { const X = 196 + Math.cos(an) * (r - w), Y = 74 + Math.sin(an) * (r - w); if (Y < 150 && !(X > 274 && Y < 46) && !(X < 172 && Y < 22)) mezcla(X, Y, C.oroL, (1 - u) * 0.6 * (1 - w / 4)); } } }
  // el galgo canela duerme; el blanco se levanta y va a ver qué ha caído
  R.base(6, 143, 32, 150, 'el galgo canela'); { const w = Math.sin(t * 1.7) > 0.3 ? 1 : 0; sombra(20, 149, 12); pinta(GDUER, 9, 143 - w, PG(1)); if (w) R.rect(12, 149, 20, 149, hex('#94704a')); }
  const lev = t > d(9.1), tr = suave(tramo(t, d(9.25), d(10.1))), gx = lerp(35, 56, tr), gy = lerp(146, 160, tr), hue = t > d(10.1);
  // Durero: entra, se queda con la boca abierta y se acerca paso a paso
  const e = tramo(t, P2 + 0.05, d(8.3)), ace = suave(tramo(t, d(9.55), d(10.75))), x = lerp(-12, 110, e) + ace * 30, sal = bote(t, VE, 0.34, 6), pie = 163;
  const dibD = () => act(EL.dureroMZ, x, pie, t, { dir: 1, anda: e < 1 || (ace > 0 && ace < 1), salto: sal, sorpresa: t > VE - 0.02 && t < d(10.1), sonrisa: t < d(8.3) || t >= d(10.1), sostiene: t > d(10.3) ? [x + 19, 146] : undefined });
  const hx0 = lerp(-12, 110, e), so = t < VE ? null : clamp((t - VE) / (CAE - VE)), hx = so === null ? x - 1 : lerp(109, 88, so) - 6 * suave(tramo(t, CAE, CAE + 0.35)), hy = so === null ? 0 : lerp(134, 155, so * so) - Math.sin(so * Math.PI) * 16 - bote(t, CAE, 0.24, 4);
  if (lev) { sombra(gx + 11, gy, 11); const F = (hue ? GHUE : GPIE).concat(GPAT[tr > 0 && tr < 1 ? Math.floor(t * 9) % 2 : 0]); cola(gx + 4, gy - (hue ? 10 : 9), t, 14, hex('#8a8694')); pinta(F, gx, gy - F.length + 1 + (hue && Math.sin(t * 13) > 0 ? 1 : 0) * 0, PG(0)); }
  else { const w = Math.sin(t * 1.7) > 0.3 ? 1 : 0; sombra(46, 146, 12); pinta(GECHA, 35, 135, PG(0)); if (w) pinta(['kkkkkkkk'], 39, 139, PG(0)); cola(37, 145, t, 3, hex('#8a8694')); }
  if (so !== null) { sombra(hx + 8, 162, 8 * (0.5 + so * 0.5), 0, 0.4 * so); pinta(SOMB, hx + (hue ? Math.sin(t * 13) * 0.8 : 0), hy, PS, 1, 1, so > 0.25 && so < 0.75); polvo(hx + 8, 162, t, CAE, 9, 2, 0.7, ['#d8d0c0', '#a89c88']); }
  const m = dibD(); if (so === null) pinta(SOMB, m.cabeza[0] - 9, m.cabeza[1] - 4, PS);
  // dos señores detrás de la mesa: se vuelven al oír el sombrero
  const oye = t > CAE && t < d(10.5); act(EL.bruselas1MZ, 249, 160, t, { dir: -1, sombra: false, habla: hab(t, P2, d(7.6)) || hab(t, d(9.6), 99), sorpresa: oye && t < CAE + 0.6, dedo: t > P2 + 0.4 && t < d(7.4) }); act(EL.bruselas2MZ, 271, 159, t, { dir: t < d(7.2) ? -1 : oye ? -1 : 1, sombra: false, sonrisa: true, habla: hab(t, d(7.6), d(8.4)) });
  T.bruselasDelante(R, t, O);
};

// ── 3 ── el taller: el niño, la copa y la mano
const ALZA = d(15.5), DEJA = d(16.95);
// la copa del dibujo, trazo a trazo (en una hoja de 20 × 23), y los rayos que le añade al final
const TRAZO = []; { const L = [[4, 4], [15, 4], [14, 9], [12, 12], [10, 13], [10, 17], [6, 19], [13, 19], [9, 17], [9, 13], [7, 12], [5, 9], [4, 4], [6, 7], [13, 7]]; for (let k = 0; k < L.length - 1; k++) { const [x0, y0] = L[k], [x1, y1] = L[k + 1], n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i < n; i++) TRAZO.push([x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n]); } }
const NCOPA = TRAZO.length; for (const [x0, y0, x1, y1] of [[9, 2, 9, 0], [3, 2, 1, 1], [16, 2, 18, 1], [2, 6, 0, 6], [17, 6, 19, 6], [3, 11, 1, 13], [16, 11, 18, 13]]) for (let i = 0; i <= 2; i++) TRAZO.push([x0 + (x1 - x0) * i / 2, y0 + (y1 - y0) * i / 2]);
const p3 = (t) => {
  const O = { encuadre: 'taller' }, g = T.bruselas(R, t, O);
  // el caballete, junto a la chimenea, con la hoja a medio dibujar
  R.base(212, 118, 236, 149, 'el caballete'); sombra(224, 149, 12);
  for (const [x0, y0, x1, y1] of [[219, 116, 213, 149], [230, 116, 236, 149], [224, 114, 224, 147]]) for (const [i, c] of [[-1, K], [2, K], [0, C.maderaL], [1, C.madera]]) R.linea(x0 + i, y0, x1 + i, y1, c);
  R.rect(212, 118, 236, 145, K); R.rect(213, 119, 235, 144, C.maderaS); R.rect(214, 120, 234, 143, hex('#f4ead0')); R.rect(214, 142, 234, 143, hex('#d8c8a4')); R.rect(233, 120, 234, 143, hex('#d8c8a4')); R.rect(210, 145, 238, 147, K); R.rect(211, 146, 237, 146, C.maderaL); for (const x of [217, 231]) pon(x, 120, C.rojo);
  const n = Math.floor(t < ALZA ? NCOPA * (0.16 + 0.84 * tramo(t, P3, d(15.1))) : NCOPA + (TRAZO.length - NCOPA) * tramo(t, d(17.05), d(17.85))); for (let k = 0; k < n; k++) { pon(214 + TRAZO[k][0], 120 + TRAZO[k][1], hex('#4a2e24')); if (k < NCOPA) pon(215 + TRAZO[k][0], 120 + TRAZO[k][1], hex('#7a5440')); }
  // el padre martilla la copa y, en «goldsmith's son», la levanta
  const sube = suave(tramo(t, ALZA, d(16.1))), mar = t < d(15.25), gol = mar ? Math.pow(Math.max(0, Math.sin(t * 6.4)), 3) : 0, br = suave(tramo(t, d(15.7), d(16.2)));
  const foto = () => { const L = []; for (let y = 112; y <= 147; y++) for (let x = 108; x <= 131; x++) L.push(R.pget(x, y)); return L; }, antes = br > 0 ? foto() : null, pa = act(EL.padreDureroMZ, 114, 157, t, { dir: 1, sombra: false, sonrisa: sube > 0, enfado: false, habla: hab(t, d(13.2), d(14.3)), sostiene: mar ? [133, 137 + gol * 9] : [135 - sube * 2, 147 - sube * 20] }), padre = br > 0 ? foto() : null;
  O.brilla = br; O.copa = [Math.round(lerp(139, pa.mano[0] + 3, clamp(sube * 3))), Math.round(lerp(149, pa.mano[1] + 1, sube))];
  // el niño, en su cajón
  const gira = (t > d(12.9) && t < d(13.45)) || (t > d(14.56) && t < d(14.95)) || (t > ALZA + 0.12 && t < DEJA), k = Math.max(0, Math.min(TRAZO.length - 1, n - 1)), punta = [214 + TRAZO[k][0], 120 + TRAZO[k][1]], alarga = suave(tramo(t, d(16.15), d(16.45)));
  const ni = act(EL.dureroNinoMZ, 196, 150, t, { dir: gira ? -1 : 1, sombra: false, sorpresa: t > ALZA + 0.12 && t < d(16.5), sonrisa: t >= d(16.5) || (gira && t < ALZA), salto: bote(t, d(15.75), 0.32, 5), sostiene: gira ? (t > ALZA && alarga > 0 ? [186, 138 - alarga * 3] : undefined) : punta });
  if (!gira) { const [x, y] = ni.mano, L = Math.hypot(punta[0] - x, punta[1] - y) || 1, m = Math.min(L, 11); for (const [i, c] of [[-1, K], [1, K], [0, hex('#d8903a')]]) R.linea(x, y + i, Math.round(x + (punta[0] - x) / L * m), Math.round(y + (punta[1] - y) / L * m) + i, c); pon(x + (punta[0] - x) / L * m, y + (punta[1] - y) / L * m, K); }
  T.bruselasDelante(R, t, O);
  if (br > 0) padre.forEach((c, i) => { if (c !== antes[i]) pon(108 + i % 24, 112 + Math.floor(i / 24), mz(c, C.oroL, 0.1)); });   // la luz sale de la copa y queda detrás del padre
  if (br <= 0) T.g_copa(R, O.copa[0], O.copa[1], t, {});
  if (mar) { const [x, y] = pa.mano; for (const [i, c] of [[-1, K], [1, K], [0, C.maderaL]]) R.linea(x - 3, y + 2 + i, x + 5, y - 3 + i, c); R.rect(x + 4, y - 7, x + 9, y - 1, K); R.rect(x + 5, y - 6, x + 8, y - 2, hex('#98a2b4')); R.rect(x + 5, y - 6, x + 8, y - 6, hex('#e4ecf6')); if (gol > 0.85) for (let q = 0; q < 6; q++) pon(141 + Math.cos(q * 1.05) * 6, 137 + Math.sin(q * 1.05) * 5, q % 2 ? C.oroLL : C.fuegoL); }
  else { const [x, y] = pa.mano; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 2; i++) pon(x + 1 + i, y - 1 + j, Math.abs(j) === 1 && (i === -1 || i === 2) ? K : hex('#f0b890')); }
};

// ── 4 ── casi lo toca
const TOCA = d(19.72), LATE = d(20.94), SACA = d(21.95);
const CORA = ['.kkk.kkk.', 'kRLRkRRRk', 'kLLRRRRRk', 'kRLRRRRrk', '.kRRRRrk.', '..kRRrk..', '...krk...', '....k....'];
const p4 = (t) => {
  const O = { encuadre: 'salon', camara: 'cerca', toca: tramo(t, TOCA, d(21.4)), dedo: [216, 138] }; T.bruselas(R, t, O);
  // el galgo, con el sombrero puesto
  const con = t > LATE; R.base(10, 150, 62, 177, 'el galgo'); sombra(34, 177, 26); cola(12, 172, t, con ? 17 : 5, hex('#8a8694'), 2); const w = Math.sin(t * 1.7) > 0.3 ? 1 : 0; pinta(GECHA, 10, 154, PG(0), 2); if (w) R.rect(18, 162, 33, 163, K); pinta(SOMB, 34, 140 + (t % 3.1 < 0.25 ? 2 : 0), PS, 2);
  // Durero se acerca despacio, alarga la mano, se la lleva al pecho y saca la libreta
  const v = tramo(t, P4 - 0.2, d(19.25)), x = lerp(78, 142, 1 - (1 - v) ** 1.6), al = suave(tramo(t, d(19.3), TOCA)), pe = suave(tramo(t, d(20.7), LATE)), lib = suave(tramo(t, SACA, d(22.2))), dib = tramo(t, d(22.2), d(23.75)), sal = bote(t, d(21.6), 0.34, 6);
  const hx = x + 38, hy = 166 - 24 * lib;   // la libreta: 30 × 22, abierta hacia nosotros
  let pt = null; if (lib > 0) { const X = Math.round(hx - 14), Y = Math.round(hy - 2); R.rect(X - 1, Y - 1, X + 31, Y + 23, K); R.rect(X, Y, X + 30, Y + 22, hex('#7a4a24')); R.rect(X + 1, Y + 1, X + 14, Y + 20, hex('#e4d6b4')); R.rect(X + 16, Y + 1, X + 29, Y + 20, hex('#f6eed8')); R.rect(X + 15, Y + 1, X + 15, Y + 20, hex('#a89674')); for (const [i, j, l] of [[3, 4, 8], [3, 7, 9], [3, 10, 6], [3, 13, 9]]) for (let q = 0; q < l; q++) pon(X + i + q, Y + j + (Math.sin(q * 1.7 + j) > 0.3 ? 1 : 0), hex('#8a7458'));
    const P = [], cx = X + 22.5, cy = Y + 10.5; for (let an = 0; an < 6.4; an += 0.16) P.push([cx + Math.cos(an) * 6.2, cy + Math.sin(an) * 6.2]); for (let an = 0; an < 6.4; an += 0.36) P.push([cx + Math.cos(an) * 2.4, cy + Math.sin(an) * 2.4]); for (let k = 0; k < 8; k++) for (let r = 3; r < 6; r++) P.push([cx + Math.cos(k * 0.785) * r, cy + Math.sin(k * 0.785) * r]);
    const n = Math.floor(P.length * dib); for (let k = 0; k < n; k++) pon(P[k][0], P[k][1], hex('#5a3420')); pt = P[Math.min(P.length - 1, n)]; }
  const m = doble(EL.dureroMZ, x, 174, t, { dir: 1, anda: v < 1, salto: sal, sorpresa: t > d(19.35) && t < d(20.6), sonrisa: t > d(20.7), mejillas: true, hacia: lib > 0.3 ? [pt[0] - 3, pt[1] + 10 + Math.sin(t * 24) * 1.2] : pe > 0.05 ? [lerp(x + 40, x + 17, pe), lerp(148, 157, pe)] : al > 0 ? [lerp(x + 28, 216, al), lerp(160, 138, al)] : undefined });
  if (lib > 0.3 && pt) { const [a0, b0] = m.mano; for (const [i, c] of [[-1, K], [2, K], [0, hex('#d8903a')], [1, hex('#a06224')]]) R.linea(Math.round(a0 + 5), Math.round(b0 + 1) + i, Math.round(pt[0]), Math.round(pt[1]) + i, c);
    // la otra mano, sujetando la libreta por la esquina
    pinta(['.kkkk.', 'kPPPPk', 'kPPPpk', 'kPPPPk', 'kpPPpk', '.kkkk.'], hx - 18, hy + 12, cols({ k: K, P: '#f4c49a', p: '#d89a70' })); }
  // del canto a la mano saltan chispas de oro
  if (al > 0.5 && pe < 0.5) for (let k = 0; k < 12; k++) { const u = (t * 1.5 + k / 12) % 1, X = lerp(219, m.mano[0] + 4, u), Y = lerp(138, m.mano[1], u) - Math.sin(u * Math.PI) * (6 + (k % 4) * 4) * (k % 2 ? 1 : -0.6); pon(X, Y, C.oroLL); pon(X + 1, Y, C.oroL); if (k % 3 === 0) { pon(X, Y - 1, C.calL); pon(X - 1, Y, C.oroL); pon(X, Y + 1, C.oro); } }
  // el corazón: dos latidos y sus aros
  const co = tramo(t, LATE - 0.1, LATE + 0.06) - tramo(t, d(21.75), d(21.9)); if (co > 0) { const la = [0, 0.38, 0.76].reduce((s, q) => s + bote(t, LATE + q, 0.2, 1), 0), cx = x + 15, cy = 120 - sal - (1 - co) * 8; for (let q = 0; q < 3; q++) { const u = (t - LATE - q * 0.38) / 0.7; if (u > 0 && u < 1) for (let an = 0; an < 6.283; an += 0.05) { mezcla(cx + Math.cos(an) * (10 + u * 24), cy - 14 + Math.sin(an) * (10 + u * 24) * 0.8, C.oroL, (1 - u) * 0.9); mezcla(cx + Math.cos(an) * (9 + u * 24), cy - 14 + Math.sin(an) * (9 + u * 24) * 0.8, C.rojoL, (1 - u) * 0.6); } } const s = la > 0.5 ? 3 : 2; pinta(CORA, cx - 4.5 * s, cy - 14 - 4 * s, cols({ k: K, R: '#e0384a', L: '#ff9aa0', r: '#9a1e34' }), s); }
  T.bruselasDelante(R, t, O);
};

// ── 5 ── la marca en la pared
const SUBEB = d(25.25), MANO = d(25.75), DERR = d(28.14);
let SOL = null;
const p5 = (t) => {
  const der = tramo(t, DERR - 0.08, d(29.27)), O = { encuadre: 'vacio', apaga: suave(tramo(t, DERR, d(28.95))) }; T.bruselas(R, t, O);
  // vuelve el sol, como un recuerdo, donde estuvo; en «melted» se escurre pared abajo
  const vis = suave(tramo(t, MANO, MANO + 0.7)) * (0.74 + 0.08 * Math.sin(t * 3));
  if (vis > 0) { SOL ??= R.nuevo(); const prev = R.usar(SOL); SOL.fill(VAC); T.solOro(R, 196, 74, 33, t, { brillo: 1 }); R.usar(prev);
    luz(196, 78, 62, t, 0.42 * vis * (1 - der), C.oroL);
    const f = vis * (1 - der ** 3 * 0.8); for (let x = 163; x <= 229; x++) { const cae = der * (12 + hs(x >> 2, 5, 9) * 46 + 8 * Math.sin(x * 0.9)), est = 1 + der * 0.9, corte = 38 + suave(der) * 74 * (0.72 + 0.28 * hs(x >> 1, 2, 4)); for (let y = 41; y < 136; y++) { const q = Math.round(41 + (y - 41 - cae * 0.35) / est), c = q >= 41 && q <= 107 ? SOL[q * 320 + x] : VAC; if (c === VAC || y < corte - 4) continue; const u = f * clamp((y - corte + 4) / 8); if (u > 0.04 && (der < 0.05 || by(x, y) < 1.3 - der * 0.8)) mezcla(x, y, c, u); } }
    if (der > 0.05) for (let k = 0; k < 13; k++) { const X = 170 + k * 4.4, u = clamp(der * 1.5 - hs(k, 3, 8) * 0.4), Y = 92 + u * 34 + hs(k, 1, 8) * 6; if (u > 0 && u < 1) for (let j = 0; j < 7; j++) { mezcla(X, Y - j, j < 2 ? C.oroLL : C.oro, (1 - j / 8) * (1 - u * 0.5)); if (j < 3) mezcla(X + 1, Y - j, C.oroS, 0.9 * (1 - u * 0.5)); } } }
  // Atom: cruza con su banquito, lo pone en la tarima, se sube y toca la marca
  const u1 = tramo(t, P5 - 0.3, d(24.75)), u2 = tramo(t, d(24.75), d(25.0)), u3 = tramo(t, SUBEB, SUBEB + 0.26), pues = t > d(25.12), pb = suave((t - d(25.0)) / (d(25.12) - d(25.0)));
  const brin = u1 < 1 ? Math.abs(Math.sin(t * 13)) * 3 : 0;   // cruza a saltitos, con el banquito en alto
  const x = lerp(lerp(lerp(306, 184, u1), 173, u2), 192, u3), pie = lerp(lerp(lerp(166, 141, u1), 129, u2), 117, u3) - brin - Math.sin(u2 * Math.PI) * 6 - Math.sin(u3 * Math.PI) * 7;
  const banco = (X, Y, inv = false) => { const q = (x0, y0, x1, y1, c) => inv ? R.rect(X + x0, Y - 12 - y1, X + x1, Y - 12 - y0, c) : R.rect(X + x0, Y + y0, X + x1, Y + y1, c); q(-8, -12, 8, -8, K); q(-7, -11, 7, -9, C.madera); q(-7, inv ? -9 : -11, 7, inv ? -9 : -11, C.maderaL); for (const l of [-1, 1]) { q(l * 5 - 1, -8, l * 5 + 1, 0, K); q(l * 5, -8, l * 5, -1, C.maderaL); } q(-4, -5, 4, -3, K); q(-4, -4, 4, -4, C.maderaS); };
  if (pues) { R.base(184, 117, 200, 129, 'el banquito'); sombra(192, 129, 9); banco(192, 129); polvo(192, 129, t, d(25.12), 8, 6, 0.7, ['#a8b0c8', '#6a7490']); }
  const toca = t > MANO - 0.12, tri = t > DERR + 0.15; if (u3 < 1) sombra(x, pie + brin + Math.sin(u2 * Math.PI) * 6 + Math.sin(u3 * Math.PI) * 7, 6);
  const at = T.AT.atom(R, x, pie, t, { pose: pb <= 0 ? 'brazos' : pb > 0 && !pues ? 'sostiene' : tri && t > d(28.7) ? 'quieto' : toca ? 'saluda' : 'quieto', dir: u2 >= 1 ? 1 : -1, cara: tri ? 'triste' : t > MANO + 0.25 ? 'sonrisa' : t > MANO ? 'sorpresa' : 'normal' });
  if (!pues) banco(Math.round(lerp(at.centro[0], 192, pb)), Math.round(lerp(at.centro[1] - 6, 129, pb) - Math.sin(pb * Math.PI) * 3), pb < 0.5);   // patas arriba sobre la cabeza; al dejarlo, se da la vuelta
  if (toca && !tri) for (let q = 0; q < 2; q++) { const u = ((t - MANO) * 1.1 + q * 0.5) % 1; if (t > MANO) for (let an = 0; an < 6.283; an += 0.12) mezcla(at.mano[0] + Math.cos(an) * (3 + u * 12), at.mano[1] + Math.sin(an) * (3 + u * 12), C.oroLL, (1 - u) * 0.8); }
};
const efectos = [[1.5, 'ola'], [d(4.7), 'silbato'], [P2 + 0.4, 'pasos'], [CAE, 'golpecito'], [d(10.2), 'guau'], [d(11.35), 'lapiz'], [d(12.34), 'toc'], [d(13.99), 'toc'], [d(15.75), 'brillo'], [d(17.1), 'lapiz'], [TOCA + 0.05, 'brillo'], [LATE, 'pop'], [SACA + 0.05, 'papel'], [d(23.05), 'lapiz'], [P5 + 0.3, 'pasos'], [d(25.12), 'golpecito'], [MANO + 0.4, 'brillo'], [DERR + 0.05, 'burbujas']];
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5]], { cartela: '1520', efectos, año: (t) => (t >= P5 || (t >= P3 && t < P4) ? null : 1520) });
""")
