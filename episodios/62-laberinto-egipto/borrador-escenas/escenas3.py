E = {}

COMUN = r'''
import { figura } from '/atomo/plato/escenas/mini-chibi.js';
const K = T.C.k, C = T.C, clamp = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v)), suave = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
const mz = (p, q, u) => { u = clamp(u); const f = (d) => Math.round(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], by = (x, y) => (BY[((y & 3) << 2) | (x & 3)] + 0.5) / 16;
const hs = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const mezcla = (x, y, c, u) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < 320 && y < 180) R.pset(x, y, mz(R.pget(x, y), c, u)); };
// quien habla abre y cierra la boca entre los instantes p y q
const hab = (t, p, q) => t > p && t < q && Math.sin(t * 21) + Math.sin(t * 12.7) > -0.2;
// un salto de a píxeles que empieza en t0 y dura d
const bote = (t, t0, d = 0.32, a = 5) => { const u = (t - t0) / d; return u > 0 && u < 1 ? Math.sin(u * Math.PI) * a : 0; };
// la sombra de contacto, pegada a los pies: (x, y) el centro y el suelo; w, medio ancho; al, lo que ha saltado
const sombra = (x, y, w = 8, al = 0, f = 0.42) => { x = Math.round(x); y = Math.round(y); const n = w * (1 - Math.min(0.5, al * 0.02)); for (let j = -1; j <= 1; j++) for (let i = -Math.ceil(n); i <= n; i++) if ((i / n) ** 2 + j * j * 0.45 < 1) mezcla(x + i, y + j, K, f / (1 + al * 0.05)); };
const act = (def, x, y, t, o = {}) => { x = Math.round(x); y = Math.round(y); if (o.sombra !== false) sombra(x + 7, y, 8, o.salto ?? 0); return R.actor(def, x, y, t, o); };
// la cabeza gacha (una reverencia): el mismo personaje con la cabeza n píxeles más hundida
const GA = new Map(), gacha = (def, n = 2) => { if (n < 1) return def; if (!GA.has(def)) GA.set(def, {}); return (GA.get(def)[n] ??= { ...def, altoCab: def.altoCab - n }); };
// de rodillas (u 0–1): se hunde tras la línea del suelo, que le tapa las piernas, y baja la cabeza
const postra = (def, x, y, t, u, o = {}) => { const n = Math.round(u * 5); sombra(x + 7, y, 8 + u * 2); R.recorte([0, 0, 319, Math.round(y)]); const r = R.actor(gacha(def, Math.round(u * 2)), Math.round(x), Math.round(y) + n, t, o); R.recorte(null); return r; };
// polvo que salta de los pies
const polvo = (x, y, t, t0, n = 10, k = 0, f = 1, col = ['#f0dcb0', '#c8a878']) => { const u = (t - t0) / 0.6; if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const an = hs(i, k, 3) * 3.14, l = (5 + hs(i, k, 4) * 12) * f * Math.sqrt(u), X = x + Math.cos(an) * l * 1.6, Y = y - Math.sin(an) * l * 0.5 + u * 2, r = (1 - u) * 1.7 * f; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) if (a * a + b * b <= r * r) R.pset(Math.round(X + a), Math.round(Y + b), hex(col[i & 1])); } };
// una luz tibia que late en (x, y), de radio r, SIEMPRE antes de pintar a los personajes
const luz = (x, y, r, t, f = 0.5, c = C.fuegoL) => { r += Math.sin(t * 9) * 0.8; for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) { const d = Math.hypot(i, j) / r; if (d < 1 && (1 - d) * 1.3 > by(x + i, y + j) * 0.6) mezcla(x + i, y + j, c, (1 - d) * f); } };
// un destello de cuatro puntas entre t0 y t0 + 0,6
const destello = (x, y, t, t0, n = 5) => { const u = (t - t0) / 0.6; if (u <= 0 || u >= 1) return; const r = Math.sin(u * Math.PI) * n; x = Math.round(x); y = Math.round(y); for (let i = -Math.floor(r); i <= r; i++) { R.pset(x + i, y, Math.abs(i) < r * 0.6 ? C.blanco : C.oroL); R.pset(x, y + i, Math.abs(i) < r * 0.6 ? C.blanco : C.oroL); } if (r > 2) for (const [i, j] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) R.pset(x + i, y + j, C.oroL); };
'''

E['lb-guardias'] = ('El piso que no enseñan', '''// LB-GUARDIAS (frases 6 y 7). Nueve planos, en el año −450 (el 3, sin año: es lo que se imagina Heródoto):
//  1. el patio de arena: el guía dibuja con la vara el laberinto en corte; en «upstairs» se llenan los cuartos de arriba y en
//     «underground» los de abajo; Heródoto llega, da un brinco en «three thousand» y en «asked» señala los de abajo con su bastón;
//  2. la puerta de la escalera, desde dentro: Heródoto entra con la lámpara; en «looked after» los dos guardias se juntan
//     hombro con hombro, él brinca para ver por encima y en «wouldn't hear of it» dicen que no a la vez y clavan las lanzas;
//  3. sueño: Heródoto se imagina entre los reyes de piedra dormidos; en «sacred crocodiles» una cola le barre la espalda y se
//     mete detrás de la columna;
//  4. el rollo: la mano dibuja el edificio y, en «hadn't seen it», deja abajo unos puntos y los tacha con una raya roja;
//  5. GAG 2: desde lo oscuro, la puerta de luz: Atom entra de puntitas entre los guardias; en «anyone» bajan las lanzas a la
//     vez, sin mirarlo, y sube de espaldas; las sombras, larguísimas, caen por los peldaños;
//  6. el muelle: en «crocodiles» asoman dos ojos; los dos griegos se esconden uno detrás del otro, por turnos;
//  7. la estatua de Sobek al amanecer: los niños le ponen lotos en las garras en «god» y todos se inclinan en «seriously»;
//  8. el cocodrilo manso en su estera: una niña le acaricia el morro, el sacerdote le lima una uña y Atom lo abanica; brillan
//     los aretes en «earrings» y las pulseras en «bracelets»;
//  9. la tumbita: el sacerdote deja la lámpara en el escalón en «buried» y se inclina en «sacred tomb».''', COMUN + r'''
// los instantes van en segundos de ESTA escena según linea.json, y a() y b() los convierten en la fracción de su frase
const a = (s) => en('guardias', (s - 0.2) / 28.969), b = (s) => en('sobek', (s - 29.669) / 20.271);
// los cortes: «to see the ones below», «the kings», «Herodotus wrote», «and to this day», «The part», «But in that region»,
// «Herodotus says», «and that when it died»
const P2 = a(6.72), P3 = a(13.12), P4 = a(19.95), P5 = a(25.05), P6 = b(29.67), P7 = b(34.25), P8 = b(40.3), P9 = b(46.55);

// ── 1 ── el dibujo en la arena
const p1 = (t) => {
  const d = 0.13 + 0.18 * tramo(t, 0, a(2.4)) + 0.32 * tramo(t, a(2.7), a(4.0)) + 0.37 * tramo(t, a(4.3), a(5.5)), O = { encuadre: 'arena', camara: 'general', dibuja: d }, g = T.patios(R, t, O);
  // los de abajo se encienden cuando Heródoto los señala
  const s = tramo(t, a(5.55), a(5.95)); if (s > 0) for (let y = 114; y <= 146; y++) for (let x = 68; x <= 252; x++) { const bo = x < 70 || x > 250 || y < 116 || y > 144; if (bo) { if (((x + y + Math.floor(t * 14)) & 3) < 2) mezcla(x, y, C.oroL, s * 0.95); } else if (by(x, y) < 0.5) mezcla(x, y, C.fuegoL, s * (0.2 + 0.12 * Math.sin(t * 9))); }
  // el guía, que dibuja y cuenta
  const m = act(EL.guiaLB, g.guia[0], g.guia[1], t, { dir: 1, habla: hab(t, 0.2, a(5.5)), sostiene: [g.punta[0], Math.min(g.punta[1], 72)], sonrisa: t > a(5.0) && t < a(5.9), sorpresa: t > a(5.95) });
  T.c_vara(R, m.mano, g.punta, t);
  // Heródoto: llega, brinca y señala con el bastón
  const v = suave(tramo(t, 0, a(1.0))), sal = bote(t, a(1.12), 0.36, 6) + bote(t, a(3.55), 0.26, 3), se = suave(tramo(t, a(5.35), a(5.75))), x = lerp(306, 270, v) - se * 4;
  const h = act(EL.herodotoLB, x, 162, t, { dir: -1, anda: v < 1, salto: sal, sorpresa: t > a(1.1) && t < a(2.9), sonrisa: t > a(3.5) && t < a(5.3), habla: hab(t, a(5.9), 9), sostiene: [x - 4, 150 - se * 4] });
  const [hx, hy] = h.mano, px = lerp(hx - 3, 236, se), py = lerp(162 - sal, 138, se); for (const [i, c] of [[1, K], [-1, K], [0, 0]]) R.linea(Math.round(hx + (hx - px) * 0.35 * (1 - se * 0.6)), Math.round(hy + (hy - py) * (0.9 - se * 0.6)) + (se > 0.5 ? i : 0), Math.round(px) + (se > 0.5 ? 0 : i), Math.round(py) + (se > 0.5 ? i : 0), c || hex('#b87a40'));
  if (se >= 1) polvo(236, 140, t, a(5.75), 8, 2, 0.7);
  polvo(278, 162, t, a(1.46), 10, 1, 0.8);
  T.patiosDelante(R, t, O);
};

// ── 2 ── la puerta, desde dentro: los dos, a la vez
const JUNTA = a(8.75), PLANTA = JUNTA + 0.62, NO = a(10.62), GOLPES = [PLANTA, a(11.16), a(11.64)];
const VAC = 0x01020304, capas = [], capaN = (k) => { const c = (capas[k] ??= R.nuevo()); c.fill(VAC); return c; };
const fig = (def, x, y, t, o = {}) => { sombra(x + 14, y, 15, o.salto ?? 0, 0.46); return figura(R, def, Math.round(x), y, t, { quieto: false, ...o }, 2); };
// la hoja de bronce de la lanza y su cinta, sobre el asta: (x, y) la punta del asta; cin, el color de la cinta
const punta = (x, y, cin, t) => { ['..k..', '.kYk.', '.kYk.', 'kYOok', 'kYOok', 'kYOok', '.kok.', '.kKk.'].forEach((f, j) => { for (let i = 0; i < 5; i++) { const c = { k: K, K: hex(cin), Y: C.oroL, O: C.oro, o: C.oroS }[f[i]]; if (c) R.pset(x - 2 + i, y - 7 + j, c); } }); for (let q = 0; q < 6; q++) { const v = Math.round(Math.sin(t * 5 - q * 0.9) * 0.8 * (q / 5)); R.pset(x + 2 + q, y + 1 + (q >> 1) + v, hex(cin)); if (q < 4) R.pset(x + 2 + q, y + 2 + (q >> 1) + v, mz(hex(cin), K, 0.35)); } };
// un guardia al doble, con la lanza de pie en la mano: o.cab −1 vuelve solo la cabeza; o.alza, lo que levanta la lanza
const guardia = (def, x, y, t, cin, o = {}) => {
  const A = capaN(0), q = { ...o, dir: 1, sinObjeto: true, salto: 0 }, prev = R.usar(A), m = R.actor(def, 60, 90, t, { ...q, sostiene: [79, 80] }).mano;
  if (o.cab < 0) { const B = capaN(1); R.usar(B); R.actor(def, 60, 90, t, { ...q, dir: -1 }); R.usar(A); const nu = 90 - def.altoCuerpo; for (let r = 40; r < nu; r++) for (let i = 50; i < 88; i++) A[r * 320 + i] = B[r * 320 + i]; }
  const al = Math.round(o.alza ?? 0); for (let r = 50; r <= 90; r++) { const Y = r - al; R.pset(m[0] - 1, Y, K); R.pset(m[0] + 2, Y, K); R.pset(m[0], Y, r % 9 === 0 ? C.maderaS : C.maderaL); R.pset(m[0] + 1, Y, r % 9 === 0 ? C.maderaS : C.madera); }
  punta(m[0], 50 - al, cin, t); for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1], [0, -1], [1, -1]]) R.pset(m[0] + i, m[1] + j, def.pal.S); for (const i of [-1, 2]) for (const j of [-1, 0, 1]) R.pset(m[0] + i, m[1] + j, K); R.usar(prev);
  sombra(x + 14, y, 16, 0, 0.46); const X = Math.round(x) - 120, Yo = y - 180; for (let r = 34; r <= 90; r++) for (let i = 50; i < 100; i++) { const c = A[r * 320 + i]; if (c !== VAC) R.rect(X + i * 2, Yo + r * 2, X + i * 2 + 1, Yo + r * 2 + 1, c); }
};
const p2 = (t) => {
  T.escalera(R, t, { encuadre: 'guardias', camara: 'cerca' });
  const e = suave(tramo(t, P2, P2 + 0.9)), w = suave(tramo(t, a(7.55), a(8.0))), r = suave(tramo(t, JUNTA + 0.2, PLANTA + 0.1)), asoma = suave(tramo(t, a(9.75), a(10.0))) - suave(tramo(t, a(10.6), a(10.8)));
  const xh = lerp(306, 260, e) - w * 7 + r * 11 - asoma * 5, sh = bote(t, a(10.05), 0.3, 7) + bote(t, a(10.36), 0.3, 7);
  // la lámpara alumbra el muro y los peldaños
  luz(Math.round(xh) - 2, 128 - sh * 2, 30, t, 0.42);
  // los dos guardias: el mismo gesto en el mismo fotograma
  const u = suave(tramo(t, JUNTA, PLANTA)), an = u > 0 && u < 1, sube = GOLPES.reduce((s, q) => s + bote(t, q - 0.2, 0.22, 4), 0), no = t > NO && t < a(12.0) ? (Math.floor((t - NO) / 0.2) % 2 ? 1 : -1) : 1, adel = suave(tramo(t, a(12.1), a(12.4))) * 4;
  const q = { cab: no, anda: an, enfado: t > PLANTA, alza: sube, habla: hab(t, a(12.4), a(13.4)) || (t > NO && t < a(11.9) && Math.floor(t * 8) % 2 === 0) };
  guardia(EL.guardia1LB, lerp(106, 154, u) + adel, 160, t, '#3a6ad0', q); guardia(EL.guardia2LB, lerp(199, 194, u) + adel, 160, t, '#d83a3a', q);
  for (const [k, z] of GOLPES.entries()) { polvo(192, 161, t, z, 12, k, 1.3); polvo(232, 161, t, z, 12, k + 5, 1.3); }
  fig(EL.herodotoLamparaLB, xh, 162, t, { dir: -1, anda: e < 1 || (r > 0 && r < 1), salto: sh, habla: hab(t, a(6.9), a(8.2)), sorpresa: (t > JUNTA + 0.15 && t < a(9.7)) || t > a(12.5), triste: t > a(11.1) && t < a(12.5) });
};

// ── 3 ── el sueño: los reyes dormidos y la cola
const SALE = a(16.55), VUELVE = a(18.15);
const p3 = (t) => {
  const cola = 1 - suave(tramo(t, SALE, SALE + 0.75)) + suave(tramo(t, VUELVE, VUELVE + 1.1)), O = { encuadre: 'reyes', camara: 'general', cola };
  T.debajo(R, t, O);
  const v = tramo(t, P3, a(15.6)), x = lerp(228, 183, v), da = t > a(17.3) ? 1 : -1, sal = bote(t, a(17.98), 0.36, 7);
  luz(Math.round(x) + (da < 0 ? 0 : 15), 148 - sal, 40, t, 0.5);
  act(EL.herodotoLamparaLB, x, 168, t, { dir: da, anda: v < 1, salto: sal, sorpresa: t > a(17.6), sonrisa: v < 1, habla: hab(t, a(15.7), a(16.4)) });
  T.debajoDelante(R, t, O); T.sueno_(R, t, 1);
};

// el vuelo del manto recogido en el codo, por detrás del brazo
const manto = (x, y, t) => { const P = ['#6e2c14', '#a04c22', '#d8743a', '#f29a5c'].map((q) => hex(q)), m = Math.sin(t * 5) * 0.8; for (let j = -7; j <= 13; j++) { const w = j < 0 ? 7 * Math.sqrt(1 - (j / 7.5) ** 2) : 7 - j * 0.32 + Math.sin(j * 0.7) * 0.6; for (let i = -Math.ceil(w) - 1; i <= Math.ceil(w) + 1; i++) { const X = Math.round(x + 3 + i + m * j / 13), Y = Math.round(y + j), bo = Math.abs(i) > w || j === 13 || j === -7; if (j === 13 && (i & 3) > 1) continue; if (!bo) mezcla(X + 3, Y + 4, K, 0.12); R.pset(X, Y, bo ? K : P[clamp(Math.floor(1.9 - i / w * 0.8 + Math.sin(i * 1.3 + j * 0.16) * 0.9 + by(X, Y)), 0, 3)]); if (j === 11 && !bo && i % 3) R.pset(X, Y, hex('#f6eed8')); } } };

// ── 4 ── el rollo: lo de arriba, a tinta; lo de abajo, con puntos y tachado
const p4 = (t) => {
  const O = { encuadre: 'rollo', dibuja: tramo(t, P4 - 0.2, a(22.35)), tacha: 0.68 * tramo(t, a(22.6), a(23.95)) + 0.32 * tramo(t, a(24.02), a(24.6)) }, g = T.inserto(R, t, O);
  const [hx, hy] = g.pluma; manto(hx + 42, hy + 26, t); T.brazo(R, hx + 42, hy + 26, hx, hy, '#d8743a', -1, { codo: [hx + 26, hy + 9], puno: '#f6eed8' });
};

// ── 5 ── gag 2: Atom de puntitas, las dos lanzas a la vez
const BAJA = a(26.96), HUYE = a(27.75), SUBE = a(28.75);
// una lanza a contraluz desde la mano (x, y), girada an radianes hacia di: asta de dos píxeles con el filo de sol, hoja de bronce y cinta
const lanzaL = (x, y, an, di, cin, t) => { const ux = Math.sin(an) * di, uy = -Math.cos(an), pon = (q, w, c) => R.pset(Math.round(x + ux * q - uy * w * di), Math.round(y + uy * q + ux * w * di), c), BR = hex('#ffc860'), BO = hex('#c8702a');
  for (let q = -7; q < 31; q += 0.5) { pon(q, 1.4, K); pon(q, -1.4, K); pon(q, 0, q % 8 < 1 ? C.maderaS : C.maderaL); pon(q, 0.6, C.madera); }
  for (let q = 0; q < 6; q++) for (const w of [0, 1]) R.pset(Math.round(x + ux * 29 - di * q * 0.9), Math.round(y + uy * 29 + q * 0.7 + w + Math.sin(t * 6 - q) * 0.7), hex(cin));
  for (let q = 31; q <= 40; q += 0.5) { const w = q < 33 ? 1 + (q - 31) * 0.8 : (40 - q) * 0.38; for (let v = -w - 1.2; v <= w + 1.2; v += 0.5) pon(q, v, Math.abs(v) > w ? K : v < 0 ? BR : BO); } };
const p5 = (t) => {
  const O = { encuadre: 'paso', camara: 'cerca' }, g = T.escalera(R, t, O); const capa = capaN(2);
  // Atom: sube desde el patio, pasa entre los dos, pisa el primer peldaño; las lanzas; y para atrás
  const en1 = tramo(t, P5, a(25.75)), en2 = suave(tramo(t, a(25.95), a(26.3))), en3 = suave(tramo(t, a(26.5), a(26.8))), sal = suave(tramo(t, HUYE, a(28.2))), fue = suave(tramo(t, a(28.2), a(28.7)));
  const ya = 108 - 16 * en1 + (en2 * 1 + en3 * 2) * (1 - sal) + fue * 24, dentro = en1 < 1 || fue > 0, anda = (en1 < 1) || (en2 > 0 && en2 < 1) || (en3 > 0 && en3 < 1) || (t > HUYE && fue < 1), susto = t > BAJA && t < HUYE;
  const baja = suave(tramo(t, BAJA - 0.16, BAJA)) - suave(tramo(t, SUBE, SUBE + 0.2)), ang = lerp(0.03, 1.83, baja) + (t > BAJA && t < BAJA + 0.4 ? Math.sin((t - BAJA) * 50) * 0.05 * (1 - (t - BAJA) / 0.4) : 0);
  const pinta = () => {
    if (dentro) R.recorte([120, 20, 199, 92]);
    T.AT.atom(R, 160, ya, t, { pose: susto ? 'brazos' : anda ? 'camina' : 'piensa', dir: susto ? (Math.floor((t - BAJA) / 0.28) % 2 ? 1 : -1) : 1, cara: susto ? 'sorpresa' : t >= HUYE ? 'sonrisa' : 'guino' });
    R.recorte(null);
  };
  const guardias = () => { const hy = Math.round(lerp(82, 84, baja)), uno = (def, x, dir, cin) => { const m = T.a_contraluz(R, def, x, 91, t, { dir, sostiene: [dir > 0 ? x + 18 : x - 4, hy], sinObjeto: true, quieto: true }); for (let i = 5; i <= 12; i++) R.pset(dir > 0 ? x + i : x + 14 - i, m.cabeza[1] + 3, mz(hex(cin), C.hondo1, i === 12 ? 0 : 0.3)); return m; };
    const m1 = uno(EL.guardia1LB, 121, 1, '#4a8af0'), m2 = uno(EL.guardia2LB, 184, -1, '#f04a4a'); lanzaL(m1.mano[0], m1.mano[1], ang, 1, '#3a6ad0', t); lanzaL(m2.mano[0], m2.mano[1], ang, -1, '#d83a3a', t); };
  // las sombras: lo mismo que tapa la luz, estirado peldaños abajo
  const prev = R.usar(capa); pinta(); guardias(); R.usar(prev);
  for (let y = 98; y < 176; y++) { const d = (y - 92) / 84, sy = Math.round(91 - d * 38), es = 1 + d * 1.35; for (let x = 60; x < 290; x++) { const sx = Math.round(160 + (x - 160 - d * 30) / es); if (sx > 118 && sx < 204 && sy > 20 && capa[sy * 320 + sx] !== VAC) mezcla(x, y, C.hondo0, 0.62 - d * 0.22); } }
  sombra(136 - 7, 92, 8); sombra(191, 92, 8);
  if (dentro) { pinta(); guardias(); } else { sombra(160, ya, 8); pinta(); guardias(); }
  if (t > BAJA) { polvo(160, 94, t, BAJA, 9, 1, 0.8); destello(146, 93, t, BAJA - 0.02, 5); destello(175, 93, t, BAJA - 0.02, 5); }
  T.escaleraDelante(R, t, O);
};

// ── 6 ── el muelle: se esconden uno detrás del otro
const p6 = (t) => {
  const O = { encuadre: 'orilla', camara: 'general', ojos: 0.42 * suave(tramo(t, b(30.45), b(30.95))) + 0.58 * suave(tramo(t, b(32.35), b(33.0))), mira: lerp(-0.7, 0.9, suave(tramo(t, b(31.0), b(31.5)))) };
  T.lago(R, t, O);
  // van saltando el uno por detrás del otro, siempre lejos del agua: [instante, quién, desde, hasta]
  const J = [[b(31.15), 0, 178, 214], [b(31.95), 1, 196, 232], [b(32.75), 0, 214, 243]], pos = [178, 196], mov = [0, 0], est = [0, 0];
  for (const [t0, q, x0, x1] of J) { const u = tramo(t, t0, t0 + 0.45); if (t >= t0) { pos[q] = lerp(x0, x1, suave(u)); mov[q] = u < 1 ? 1 : 0; est[q] = u < 1 ? bote(t, t0, 0.45, 5) : 0; } }
  const ve = t > b(30.75), tiem = t > b(33.2) ? Math.round(Math.sin(t * 40) * 0.6) : 0, D = [EL.griego2LB, EL.griego1LB], or = mov[0] ? [1, 0] : [0, 1];
  for (const q of or) act(D[q], pos[q] + tiem * (q ? 1 : -1), mov[q] ? 139 : 134, t, { dir: mov[q] ? 1 : -1, anda: !!mov[q], salto: est[q], sorpresa: ve, dedo: !ve && q === 0 && t > b(29.95), habla: hab(t, b(29.75), b(30.7)) && q === 0, sonrisa: !ve });
  T.lagoDelante(R, t, O);
};

// ── 7 ── Sobek al amanecer
const FL = [b(36.0), b(36.62)];
const p7 = (t) => {
  const O = { encuadre: 'santuario', camara: 'general', flores: 0.5 * tramo(t, FL[0], FL[0] + 0.3) + 0.5 * tramo(t, FL[1], FL[1] + 0.3) }, g = T.lago(R, t, O);
  // los fieles: el sacerdote y la vecina alzan los brazos y se postran; los dos turistas se miran y copian, tarde
  const re = suave(tramo(t, b(38.45), b(38.8))), nt = suave(tramo(t, b(39.15), b(39.4))), v = tramo(t, P7, b(36.2)), w = tramo(t, P7, b(37.3)), al = t > b(37.5) && re === 0, duda = t > b(38.6) && nt === 0;
  postra(EL.sacerdote2LB, lerp(-14, 24, v), 170, t, re, { dir: 1, anda: v < 1, brazos: al }); postra(EL.sacerdote1LB, lerp(34, 80, v), 174, t, re, { dir: 1, anda: v < 1, brazos: al });
  postra(EL.griego2LB, lerp(330, 236, w), 171, t, nt, { dir: duda ? 1 : -1, anda: w < 1, sorpresa: duda }); postra(EL.griego1LB, lerp(354, 258, w), 176, t, nt, { dir: -1, anda: w < 1, sorpresa: duda });
  // los niños: se empinan, dejan los lotos y se inclinan
  [[EL.ninoLB, g.ninos[0], 1, FL[0]], [EL.ninaLB, g.ninos[1], -1, FL[1]]].forEach(([def, x, dir, f], q) => { const sal = bote(t, f - 0.22, 0.44, 9), dada = t > f; postra(def, x, 150 - sal, t + q * 0.4, re, { dir, sonrisa: true, sinObjeto: dada, brazos: dada && t < f + 0.7 }); });
  for (const [q, f] of FL.entries()) destello(g.garras[q][0], g.garras[q][1] - 4, t, f + 0.1, 5);
};

// ── 8 ── el cocodrilo manso
// el abanico: una hoja de palma con su mango desde la mano (x, y), girada an radianes
const hoja = (x, y, an) => { const ux = Math.sin(an), uy = -Math.cos(an); for (let q = -4; q < 12; q++) for (const w of [-1, 0, 1]) R.pset(Math.round(x + ux * q - uy * w), Math.round(y + uy * q + ux * w), w ? K : hex('#b88050')); const cx = x + ux * 22, cy = y + uy * 22; for (let j = -14; j <= 14; j++) for (let i = -14; i <= 14; i++) { const p = i * ux + j * uy, q = -i * uy + j * ux, r = 11.5 * Math.sqrt(clamp(1 - (q / 9.5) ** 2)); if (Math.abs(q) > 9.5 || Math.abs(p) > r) continue; const e = Math.abs(q) > 8.4 || Math.abs(p) > r - 1.1, an2 = Math.atan2(q, p + 13), ner = Math.abs(((an2 * 9) % 1 + 1) % 1 - 0.5) < 0.17; R.pset(Math.round(cx + i), Math.round(cy + j), e ? hex('#1c4a2a') : ner ? hex('#2c6a38') : q < 0 ? hex('#a0d060') : hex('#6aa84a')); } };
const p8 = (t) => {
  const baja = suave(tramo(t, b(41.25), b(41.8))) - suave(tramo(t, b(42.65), b(43.1))), mimo = t > b(41.6) && t < b(42.7), O = { encuadre: 'cocodrilo', camara: 'general', croco: { ojo: t < b(41.5) ? 1 : mimo ? 0.3 : 0.75, alza: 1 - 0.66 * baja, cola: 0.7, cabecea: mimo ? Math.sin(t * 5) * 0.03 : 0 } }, g = T.lago(R, t, O), c = g.croco;
  // Atom, detrás de la cola, con la hoja de palma
  const vai = Math.sin(t * 4.2), [ax, ay] = g.atom, m = T.AT.atom(R, ax, ay, t, { pose: 'sostiene', dir: 1, cara: 'sonrisa' }); hoja(m.mano[0], m.mano[1], 0.55 + vai * 0.38);
  // el sacerdote, que le lima la uña con mucho cuidado; la niña, que le rasca el morro
  const li = Math.sin(t * 13) * 2, [sx, sy, sd] = [...g.sacerdote, -1], h = act(EL.sacerdote1LB, sx, sy, t, { dir: sd, sostiene: [c.garra[0] + 3 + li, c.garra[1] - 3], sonrisa: true, habla: hab(t, b(42.9), b(44.4)) });
  R.linea(h.mano[0], h.mano[1] - 1, h.mano[0] - 7, h.mano[1] + 1, K); R.linea(h.mano[0], h.mano[1], h.mano[0] - 7, h.mano[1] + 2, hex('#d8dce8')); R.linea(h.mano[0], h.mano[1] + 1, h.mano[0] - 7, h.mano[1] + 3, K);
  const w = tramo(t, P8, b(41.3)), toca = baja > 0.5, gu = t > b(43.0); act(EL.ninaLB, lerp(300, 234, w), lerp(172, 152, clamp((w - 0.25) / 0.75)), t, { dir: -1, anda: w < 1, sinObjeto: w === 1, sonrisa: true, sorpresa: gu && t < b(43.9), brazos: gu && t < b(43.9), sostiene: toca ? [c.quijada[0] + 2, c.quijada[1] + 5 + Math.round(Math.sin(t * 10) * 1.2)] : false });
  destello(c.arete[0], c.arete[1], t, b(43.4), 9); destello(c.arete[0] + 6, c.arete[1] - 7, t, b(43.75), 6); destello(c.pulsera[0], c.pulsera[1], t, b(44.5), 9); destello(c.pulsera2[0], c.pulsera2[1], t, b(44.85), 7); destello(c.pulsera[0] - 3, c.pulsera[1] - 6, t, b(45.9), 6);
  T.lagoDelante(R, t, O);
};

// ── 9 ── la tumbita
const DEJA = b(47.95);
const p9 = (t) => {
  const u = suave(tramo(t, DEJA - 0.05, DEJA + 0.2)), O = { encuadre: 'tumba', camara: 'general', lampara: u }, g = T.lago(R, t, O);
  const v = tramo(t, P9, b(47.45)), re = suave(tramo(t, b(48.75), b(49.15))), at = suave(tramo(t, b(48.25), b(48.65))), x = lerp(106, 146, v) - at * 10, xn = lerp(76, 112, v);
  if (u === 0) luz(Math.round(x) + 20, 146, 22, t, 0.5);
  const m = postra(EL.sacerdote1LB, x, 164, t, re, { dir: 1, anda: v < 1 || (at > 0 && at < 1), triste: re > 0, sostiene: u < 1 ? [x + 22, lerp(150, 156, tramo(t, b(47.5), DEJA))] : false });
  if (u === 0) lamparita(lerp(m.mano[0] + 3, g.lampara[0], tramo(t, b(47.5), DEJA)), lerp(m.mano[1] - 1, g.lampara[1], tramo(t, b(47.5), DEJA)), t);
  // la niña deja su flor y se postra con él
  const fl = t > b(48.2), mn = postra(EL.ninaLB, xn, 172, t, re, { dir: 1, anda: v < 1, sinObjeto: fl, sostiene: t > b(47.9) && t < b(48.5) ? [xn + 20, 168] : false }).mano; if (t > b(47.9) && !fl) T.c_ofrenda(R, 'flores', mn[0] + 2, mn[1] + 2); if (fl) T.c_ofrenda(R, 'flores', Math.round(xn) + 21, 173);
};
// la lamparita de barro encendida, con su base en (x, y)
const lamparita = (x, y, t) => { x = Math.round(x); y = Math.round(y); ['..kkkkkkk...', '.kOOooooookk', 'kOOoooooooOk', '.kOooooorkk.', '..kkkkkkk...'].forEach((f, j) => { for (let i = 0; i < 12; i++) { const c = { k: hex('#4a2414'), O: hex('#f0a872'), o: hex('#c07040'), r: hex('#8e4a28') }[f[i]]; if (c) R.pset(x - 7 + i, y - 5 + j, c); } }); for (let j = 0; j < 9; j++) { const w = j < 3 ? 1 + j * 0.4 : 2 * (1 - (j - 3) / 6), d = Math.sin(t * 11 + j * 0.7) * j * 0.12; for (let i = -Math.round(w); i <= w; i++) R.pset(Math.round(x + 4 + i + d), y - 6 - j, j < 2 ? hex('#ff8a2a') : Math.abs(i) < 1 ? hex('#fff0a8') : hex('#ffb648')); } };

T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9]], {
  año: (t) => (t >= P3 && t < P4 ? null : -450),
  efectos: [[0.3, 'pasos'], [a(1.12), 'pop'], [a(2.75), 'lapiz'], [a(4.35), 'lapiz'], [a(5.75), 'golpecito'],
    [P2 + 0.15, 'pasos'], [JUNTA, 'pasos'], [PLANTA, 'toc'], [a(10.05), 'boing'], [GOLPES[1], 'toc'], [GOLPES[2], 'toc'],
    [P3 + 0.4, 'pasos'], [SALE, 'whoosh'], [a(18.0), 'boing'], [P4 + 0.3, 'lapiz'], [a(22.6), 'tic'], [a(24.05), 'lapiz'],
    [a(25.95), 'tic'], [a(26.5), 'tic'], [BAJA, 'cerrojo'], [HUYE + 0.1, 'pasos'], [SUBE + 0.18, 'toc'],
    [b(30.5), 'burbujas'], [b(31.15), 'boing'], [b(32.4), 'chof'], [b(32.75), 'pasos'], [P7 + 0.1, 'pajaros'], [FL[0], 'pop'], [FL[1], 'pop'], [b(38.5), 'palmada'],
    [P8 + 0.5, 'lapiz'], [b(41.7), 'golpecito'], [b(43.4), 'brillo'], [b(44.5), 'brillo'], [P9 + 0.1, 'pasos'], [DEJA + 0.05, 'toc'], [b(48.9), 'campana']],
});
''')
