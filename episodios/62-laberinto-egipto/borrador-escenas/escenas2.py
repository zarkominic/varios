import re

E = {}


# H<s> y P<s>: el segundo s de la escena (medido en linea.json), escrito como fracción de la frase «hawara» o «patios»
def _marcas(js):
    js = re.sub(r'H<([\d.]+)>', lambda m: "a(%.4f)" % ((float(m[1]) - 1.5) / 23.654), js)
    return re.sub(r'P<([\d.]+)>', lambda m: "b(%.4f)" % ((float(m[1]) - 25.554) / 23.461), js)


E['lb-patios'] = ('Los patios que no se acaban', '''// LB-PATIOS (frases 4 y 5), hacia el 450 a. C., cartela «450 BC». Diez planos. La barra: sin año en lo que no es de ese día (el mapa,
// la obra, los siglos y Grecia) y −450 en lo demás.
//  1. el mapa: Atom baja corriendo desde El Cairo con la punta del hilo rojo; en «Hawara» llega al laberinto, que se enciende, y baja de un salto;
//     un destello recorre el hilo hacia el norte y en «Cairo» se enciende la ciudad;
//  2. el oasis: Atom, volando, enciende el laberinto en la puerta («entrance») y rodea entero el oasis con una raya de luz («huge oasis»); aterriza a su lado;
//  3. la obra: cuatro empujones y la última losa encaja en «beside»; Amenemhat señala su pirámide («his own pyramid») y los obreros lo celebran;
//  4. la puerta: Heródoto llega al trote en su burro, salta en «there», mira hacia arriba, y más arriba, hasta que se cae sentado;
//  5. los siglos: Heródoto y un turista de hoy, a la vez y en espejo: llegan, tocan la piedra vieja, miran arriba, se vuelven y se saludan; en medio, un «=»;
//  6. el patio de columnas: el guía va delante; Heródoto se queda dando vueltas en «white stone columns»; Atom ata su hilo a una columna y los sigue;
//  7. los cuartos: Heródoto cruza las puertas una tras otra («rooms») y sale a la galería («gallery»); Atom va detrás soltando hilo;
//  8. GAG 1: Heródoto sale por una puerta, cruza y entra por otra; Atom sigue el hilo muy seguro, da vueltas a la columna y en «left him» queda colgado de ella por los pies,
//     debajo de su propio lazo; Heródoto vuelve a salir por la puerta de al lado, más boquiabierto; el ovillo se escapa rodando hasta el gato;
//  9. Grecia: Heródoto saluda a los templos, que van saliendo en las islas; en «he wrote» abre el rollo y apunta;
// 10. la balanza: caen templos uno tras otro («all of them put together») y el plato no se mueve; ni con el último, ni empujando con la mano.''', _marcas(r'''
const a = (f) => en('hawara', f), b = (f) => en('patios', f), C = T.C, K = C.k;
const P2 = H<5.86>, P3 = H<10.1>, P4 = H<16.36>, P5 = H<20.6>, P6 = P<25.4>, P7 = P<29.08>, P8 = P<33.9>, P9 = P<40.76>, P10 = P<44.33>;

// ── piezas locales ──────────────────────────────────────────────────────────────────────────────────────────────
const clamp = (v, p = 0, q = 1) => Math.max(p, Math.min(q, v)), lin = (t, p, q) => clamp((t - p) / (q - p));
const mz = (p, q, u) => { u = clamp(u); const f = (d) => Math.round(((p >> d) & 255) + (((q >> d) & 255) - ((p >> d) & 255)) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };
const hs = (x, y = 0, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
// un camino [[t, x, y?], …]: dónde está algo en el instante t (recto entre paradas) y si anda en ese momento
const camino = (t, L) => { if (t <= L[0][0]) return { x: L[0][1], y: L[0][2], anda: false, dir: 0 }; for (let i = 1; i < L.length; i++) if (t < L[i][0]) { const u = (t - L[i - 1][0]) / (L[i][0] - L[i - 1][0]), d = L[i][1] - L[i - 1][1]; return { x: lerp(L[i - 1][1], L[i][1], u), y: lerp(L[i - 1][2] ?? 0, L[i][2] ?? 0, u), anda: Math.abs(d) + Math.abs((L[i][2] ?? 0) - (L[i - 1][2] ?? 0)) > 1, dir: Math.sign(d) }; } const f = L[L.length - 1]; return { x: f[1], y: f[2], anda: false, dir: 0 }; };
const hab = (t, p, q) => t > p && t < q && Math.sin(t * 21) + Math.sin(t * 12.7) > -0.2;
// la sombra de contacto, pegada a los pies: (x, y) el centro y el suelo; w, medio ancho; al, lo que ha saltado
const sombra = (x, y, w = 8, al = 0) => { x = Math.round(x); y = Math.round(y); const n = w * (1 - Math.min(0.5, al * 0.02)); for (let j = -1; j <= 1; j++) for (let i = -Math.ceil(n); i <= n; i++) if ((i / n) ** 2 + j * j * 0.45 < 1 && y + j < 180) R.pset(x + i, y + j, mz(R.pget(x + i, y + j), K, 0.42 / (1 + al * 0.05))); };
const act = (def, x, y, t, o = {}) => { x = Math.round(x); y = Math.round(y); sombra(x + 7, y, 8, o.salto ?? 0); return R.actor(def, x, y, t, o); };
const atom = (x, y, t, o = {}) => { sombra(x, y, 7 * (o.s ?? 1), o.alto ?? 0); return T.AT.atom(R, x, y - (o.alto ?? 0), t, o); };
// echado hacia atrás para mirar arriba: el mismo personaje con la cabeza n píxeles más atrás que los pies
const APARTE = R.nuevo(), PALO = 26;
const mirarArriba = (def, x, y, t, n, o = {}) => {
  if (n < 0.5) return act(def, x, y, t, o); x = Math.round(x); y = Math.round(y); sombra(x + 7 - (o.dir ?? 1), y, 8);
  const x0 = Math.max(0, x - 12), x1 = Math.min(319, x + 27), y0 = Math.max(0, y - 36); for (let j = y0; j <= Math.min(179, y + 1); j++) APARTE.fill(0, j * 320 + x0, j * 320 + x1 + 1);
  const antes = R.usar(APARTE), r = R.actor(def, x, y, t, o); R.usar(antes);
  for (let j = y0; j <= Math.min(179, y + 1); j++) { const d = Math.round(-(o.dir ?? 1) * n * clamp((y - 5 - j) / PALO)); for (let i = x0; i <= x1; i++) { const c = APARTE[j * 320 + i]; if (c) R.pset(i + d, j, c); } }
  return r;
};
const polvo = (x, y, t, t0, n = 10, k = 0, f = 1, col = ['#f4e6c0', '#c8b48c']) => { const u = (t - t0) / 0.7; if (u <= 0 || u >= 1) return; for (let i = 0; i < n; i++) { const an = hs(i, k, 3) * 3.14, l = (6 + hs(i, k, 4) * 14) * f * Math.sqrt(u), X = x + Math.cos(an) * l * 1.6, Y = y - Math.sin(an) * l * 0.5 + u * 2, r = (1 - u) * 1.8; for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) if (p * p + q * q <= r * r) R.pset(Math.round(X + p), Math.round(Y + q), hex(col[i & 1])); } };
const sudor = (x, y, t, t0, dir = 1) => { const u = (t - t0) / 0.5; if (u <= 0 || u >= 1) return; for (let i = 0; i < 3; i++) { const X = x + dir * (4 + i * 3) * u * 2, Y = y - (6 + i * 3) * u * 1.6 + 16 * u * u; R.pset(Math.round(X), Math.round(Y), hex('#ffffff')); R.pset(Math.round(X), Math.round(Y) + 1, hex('#7ac4ea')); } };
const chispa = (x, y, r, c = C.oroL) => { x = Math.round(x); y = Math.round(y); for (let i = -r; i <= r; i++) { R.pset(x + i, y, c); R.pset(x, y + i, c); } R.pset(x, y, hex('#ffffff')); };
// el lazo rojo de Atom, con sus dos orejas y sus cabos; m: cuánto se mueven
const LAZO = ['.kkk.....kkk.', 'kRrRk...kRrRk', 'kRkkRk.kRkkRk', 'kRRkRRkRRkRRk', '.kRRRrRrRRRk.', '..kkkRrRkkk..', '...kRkkkRk...', '..kRk...kRk..', '..kk.....kk..'];
const lazo = (x, y, t, u = 1) => { const n = u < 1 ? Math.floor(LAZO.length * u) : LAZO.length, m = Math.sin(t * 3) > 0.4 ? 1 : 0; for (let j = 0; j < n; j++) for (let i = 0; i < 13; i++) { const q = LAZO[j][i]; if (q !== '.') R.pset(x - 6 + i + (j > 6 ? (i < 6 ? -m : m) : 0), y - 4 + j, q === 'k' ? hex('#5a0f1a') : q === 'r' ? C.hiloL : C.hilo); } };
// una vuelta de hilo que abraza algo redondo por delante: de x0 a x1 a la altura y, con su panza
const vuelta = (x0, x1, y, pan = 3, hasta = 1, tiembla = 0) => { const n = x1 - x0; for (let i = 0; i <= n * hasta; i++) { const u = i / n, Y = Math.round(y + Math.sqrt(Math.max(0, 1 - (u * 2 - 1) ** 2)) * pan + (tiembla ? Math.sin(tiembla * 40 + i * 0.7) * 0.6 : 0)); R.pset(x0 + i, Y + 1, C.hiloS); R.pset(x0 + i, Y, i % 5 === 2 ? C.hiloL : C.hilo); R.pset(x0 + i, Y - 1, i % 5 === 2 ? C.hiloL : C.hilo); } };
// un papiro abierto en la mano (x, y su esquina de abajo), con el dibujo d: 'plano' (la planta) o 'notas'; u: cuánto lleva escrito
const papiro = (x, y, t, d, u = 1, dir = 1) => { const w = 15, al = 12, x0 = dir > 0 ? x : x - w; for (let j = -1; j <= al; j++) for (let i = -1; i <= w; i++) { const bo = j < 0 || j === al || i < 0 || i === w; R.pset(x0 + i, y - al + j, bo ? hex('#5a3a20') : j === 0 || j === al - 1 ? C.papiroS : j === 1 ? hex('#fff6d8') : C.papiro); }
  const tin = hex('#6a3a24'); if (d === 'plano') { R.rect(x0 + 2, y - 4, x0 + 12, y - 4, tin); R.rect(x0 + 2, y - 7, x0 + 12, y - 7, tin); for (const i of [2, 5, 8, 12]) R.rect(x0 + i, y - 7, x0 + i, y - 4, tin); for (let j = 0; j < 3; j++) { R.pset(x0 + 10 - j, y - 10 + j, C.rojoE); R.pset(x0 + 10 + j, y - 10 + j, C.rojoE); } }
  else for (let q = 0; q < 4; q++) { const l = clamp(u * 4 - q) * 11; for (let i = 0; i < l; i++) if (hs(i >> 1, q, 9) > 0.22) R.pset(x0 + 2 + i, y - 9 + q * 2 + (i % 3 === 1 ? 1 : 0), tin); } };

// el hilo de Atom, de 2 px, para que se lea desde lejos
const cabo = (pts, t, o = {}) => { T.hilo(R, pts.map(([x, y]) => [x, y - 1]), t, o); return T.hilo(R, pts, t, o); };
// un círculo de luz que se enciende alrededor de algo del mapa: el papel se aclara y dos anillos de oro laten
const enciende = (cx, cy, rx, ry, t, u) => { if (u <= 0) return; for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) { const d = Math.hypot(i / rx, j / ry); if (d < 1) { const x = cx + i, y = cy + j; R.pset(x, y, mz(R.pget(x, y), hex('#fff0b0'), (1 - d) * (0.42 + 0.14 * Math.sin(t * 4)) * u)); } } for (const [e, g] of [[1, 1], [1.16 + 0.1 * ((t * 1.2) % 1), 0]]) for (let q = 0; q < 220 * u; q++) { const an = q / 220 * 6.2832 - 1.57, x = Math.round(cx + Math.cos(an) * rx * e), y = Math.round(cy + Math.sin(an) * ry * e); if (!g && q % 8 > 3) continue; R.pset(x, y + 1, hex('#7a4a1a')); R.pset(x, y, g ? C.oroL : C.oro); if (g) { R.pset(x + 1, y, C.oro); } } };

// ── 1 · el mapa: el hilo rojo de El Cairo a Hawara ──
const corre0 = H<1.45>, llegaL = H<2.44>, cae = llegaL + 0.62, mide = H<4.3>, cairo = H<5.12>;
const p1 = (t) => {
  const ruta = 0.02 + 0.98 * lin(t, corre0, llegaL + 0.14), g = T.mapa(R, t, { encuadre: 'egipto', ruta }), pts = g.hilo;
  if (t < llegaL) {   // corre con la punta del hilo en la mano
    const [px, py] = g.punta ?? pts[0], r = atom(px - 9, py + 6, t, { pose: t < corre0 ? 'saluda' : 'camina', dir: -1, cara: 'sonrisa' }); cabo([[px, py], r.mano1], t, { comba: 1 });
  } else {   // deja el hilo en el laberinto, que se enciende, y baja de un salto; luego señala hacia El Cairo
    const u = lin(t, llegaL, cae), al = Math.sin(u * Math.PI) * 34;
    for (let q = 0; q < 14; q++) { const v = lin(t, llegaL, llegaL + 0.6), an = q / 14 * 6.283, l = 26 + v * 22; if (v > 0 && v < 1) for (const e of [0, 3]) R.pset(Math.round(165 + Math.cos(an) * (l + e)), Math.round(120 + Math.sin(an) * (l + e) * 0.8), e ? hex('#ffffff') : C.oro); }
    const fest = t < cae + 0.7 || t > cairo + 0.12, bote = fest && u >= 1 ? Math.abs(Math.sin((t - (t > cairo ? cairo : cae)) * 7)) * 5 : 0;
    atom(lerp(168, 122, u), lerp(126, 143, u), t, { alto: al + bote, pose: fest ? 'brazos' : 'senala', dir: 1, cara: 'sonrisa' }); polvo(122, 143, t, cae, 10, 2);
  }
  // la distancia: un destello sube por el hilo del laberinto a El Cairo y enciende la ciudad
  const m = lin(t, mide, cairo); if (m > 0 && m < 1) for (let q = 5; q >= 0; q--) { const v = clamp(1 - m + q * 0.045) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(v)), x = lerp(pts[i][0], pts[i + 1][0], v - i), y = lerp(pts[i][1], pts[i + 1][1], v - i); if (q) R.disco(x, y, 2.4 - q * 0.2, C.oroL); else { R.disco(x, y, 5, C.oro); R.disco(x, y, 3.4, hex('#ffffff')); } }
  enciende(219, 66, 31, 21, t, lin(t, cairo - 0.05, cairo + 0.35));
};

// ── 2 · el oasis: Atom le da la vuelta entera con una raya de luz ──
const entra = H<6.12>, vuela = H<6.72>, cierra = H<9.05>, posa = H<9.45>;
const HOJA = [[262, 118], [226, 88], [190, 68], [151, 57], [107, 54], [66, 62], [38, 80], [42, 107], [73, 130], [127, 145], [180, 147], [206, 142]];
const curva = (P, u) => { const n = P.length - 1, s = clamp(u) * n, i = Math.min(n - 1, Math.floor(s)), f = s - i, q = (k) => P[clamp(k, 0, n)], c = (k) => { const p0 = q(i - 1)[k], p1 = q(i)[k], p2 = q(i + 1)[k], p3 = q(i + 2)[k]; return 0.5 * (2 * p1 + (p2 - p0) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (3 * p1 - p0 - 3 * p2 + p3) * f ** 3); }; return [c(0), c(1)]; };
const p2 = (t) => {
  const g = T.mapa(R, t, { encuadre: 'fayun', brilla: tramo(t, entra - 0.1, entra + 0.4) }), [lx, ly] = g.laberinto;
  const u = lin(t, vuela, cierra), N = 300;
  for (let k = 0; k < N * u; k++) { const [x, y] = curva(HOJA, k / N), fr = u * N - k, br = fr < 40 ? 1 : 0.5 + 0.5 * Math.sin(t * 5 - k * 0.22); if (k % 9 > 6) continue; const X = Math.round(x), Y = Math.round(y), cl = br > 0.6 ? hex('#ffffff') : hex('#fff2a8'); for (const i of [0, 1, 2]) { R.pset(X + i, Y + 2, hex('#8a5a24')); R.pset(X + i, Y + 1, C.oro); R.pset(X + i, Y, cl); R.pset(X + i, Y - 1, br > 0.6 ? hex('#fff2a8') : C.oroL); } }
  if (t < posa) {
    const llega = lin(t, P2 - 0.1, entra), [hx, hy] = u > 0 ? curva(HOJA, u) : [0, 0]; let x, y;
    if (t < entra) [x, y] = curva([[322, 168], [292, 142], [272, 126], [246, 98], [lx + 1, ly - 42]], llega); else if (t < vuela) { const v = tramo(t, vuela - 0.35, vuela); x = lerp(lx + 1, HOJA[0][0], v); y = lerp(ly - 42 + Math.sin(t * 8) * 2, HOJA[0][1], v) - Math.sin(v * Math.PI) * 14; } else if (t < cierra) [x, y] = [hx, hy - 3]; else { const v = lin(t, cierra, posa); x = lerp(HOJA[11][0], 200, v); y = lerp(HOJA[11][1] - 3, 144, v) - Math.sin(v * Math.PI) * 12; }
    for (let q = 1; q < 7; q++) R.pset(Math.round(x + (hs(q, Math.floor(t * 12)) - 0.5) * 16), Math.round(y + 8 + hs(q, 3, Math.floor(t * 12)) * 10), q % 2 ? C.oroL : hex('#ffffff'));
    T.AT.luciernaga(R, x, y, t, { brillo: 2, cara: t < vuela ? 'normal' : 'sonrisa', dir: u > 0 && u < 0.55 ? -1 : 1 });
  } else { const s = lin(t, posa, posa + 0.9), al = Math.abs(Math.sin(s * Math.PI * 2)) * 7 * (s < 1 ? 1 : 0); atom(200, 154, t, { alto: al, pose: 'brazos', dir: 1, cara: 'sonrisa' }); polvo(200, 154, t, posa, 9, 3); }
};

// ── 3 · la obra: la última losa, pegada a la pirámide ──
const golpes = [H<10.42>, H<11.26>, H<12.36>, H<13.14>], ultimo = H<14.02>, encaja = H<14.62>, suya = H<15.05>;
const EMPUJE = [0, 0.2, 0.41, 0.61, 0.8, 1];
const losaEn = (t) => { let u = 0; golpes.forEach((g, i) => { u = Math.max(u, lerp(EMPUJE[i], EMPUJE[i + 1], tramo(t, g, g + 0.55))); }); return Math.max(u, lerp(0.8, 1, lin(t, ultimo, encaja) ** 1.6)); };
const empujando = (t) => golpes.some((g) => t > g && t < g + 0.55) || (t > ultimo && t < encaja);
const p3 = (t) => {
  const o = { encuadre: 'obra', losa: losaEn(t) }, g = T.fuera(R, t, o), va = empujando(t), x = g.empuja, listo = t > encaja + 0.15;
  // el arquitecto, con el plano en la mano: mira el plano, mira la pirámide
  { const r = act(EL.guiaLB, 27, 162, t, { dir: 1, sostiene: true, habla: hab(t, golpes[0], golpes[2]), sonrisa: listo }); papiro(r.mano[0] - 1, r.mano[1] + 3, t, 'plano'); }
  // el faraón, en su estrado: manda («ordered») y luego señala su pirámide («his own pyramid»)
  const manda = t > golpes[2] && t < encaja; R.actor(EL.amenemhatLB, 80, g.estrado, t, { dir: t > suya && t < suya + 1.4 ? -1 : 1, dedo: manda || t > suya, habla: hab(t, golpes[2], ultimo) || hab(t, suya, suya + 0.6), sonrisa: listo && t < suya });
  // los dos obreros empujan; descansan, se secan el sudor; al encajar, saltan
  const sal = (k) => (listo && t < encaja + 1.5 ? Math.abs(Math.sin((t - encaja - 0.15 + k) * 5.2)) * 6 : 0);
  if (!listo) { act(EL.obreroAntiguo1LB, x - (va ? 2 : 0), 158, t, { dir: -1, anda: va, sostiene: [x - 9, 144], enfado: va }); act(EL.obreroAntiguo2LB, x + 17 - (va ? 2 : 0), 160, t, { dir: -1, anda: va, sostiene: [x + 8, 146], enfado: va }); for (const q of golpes) sudor(x + 22, 134, t, q + 0.5, 1); }
  else { act(EL.obreroAntiguo1LB, x + 4, 158, t, { dir: -1, salto: sal(0), brazos: sal(0) > 0, sonrisa: true }); act(EL.obreroAntiguo2LB, x + 24, 160, t, { dir: -1, salto: sal(0.3), brazos: sal(0.3) > 0, sonrisa: true }); }
  T.fueraDelante(R, t, o);
  // el aguador, por delante, con su cántaro
  { const w = lerp(-24, 158, lin(t, P3 + 0.3, P4 + 0.3)), r = act(EL.obreroAntiguo1LB, w, 176, t, { dir: 1, anda: true, sostiene: true, pal: { T: hex('#d86a4a'), t: hex('#a04430') } }), [mx, my] = r.mano; for (let j = 0; j < 10; j++) { const an = [2, 1, 2, 3, 4, 4, 4, 3, 3, 2][j]; for (let i = -an - 1; i <= an + 1; i++) R.pset(mx + 2 + i, my - 8 + j, Math.abs(i) > an ? K : i < -an + 2 ? hex('#e8a070') : i > an - 2 ? hex('#8a4428') : hex('#c46a40')); } R.rect(mx - 1, my - 9, mx + 5, my - 9, K); R.rect(mx - 1, my + 2, mx + 5, my + 2, K); }
};

// ── 4 · la llegada en burro: mirar hacia arriba no se acaba ──
const para = H<17.95>, salta = H<18.12>, pisa = H<18.5>, atras = H<18.9>, sienta = H<19.62>, saleG = H<18.6>;
const p4 = (t) => {
  const o = { encuadre: 'entrada', camara: 'cerca' }; T.fuera(R, t, o);
  // el guía sale de la puerta a recibirlo
  { const c = camino(t, [[saleG, 172, 160], [saleG + 1.1, 150, 166]]); if (t > saleG - 0.2) act(EL.guiaLB, c.x, c.y, t, { dir: -1, anda: c.anda, sonrisa: true, dedo: t > sienta + 0.25 }); }
  const bx = lerp(-34, 72, lin(t, P4 - 0.2, para)), anda = t < para, by = 172, tr = anda ? Math.abs(Math.sin(t * 9)) * 1.4 : 0;
  sombra(bx + 12, by, 15); T.burroViaje(R, bx, by, t, { dir: 1, anda, carga: 'silla', masca: !anda });
  if (t < salta) R.actor(EL.herodotoRolloLB, Math.round(bx + 5), Math.round(by - 13 - tr), t, { dir: 1, quieto: true, sorpresa: t > para - 0.7 });
  else if (t < pisa) { const u = lin(t, salta, pisa); act(EL.herodotoRolloLB, lerp(bx + 5, 118, u), 172, t, { dir: 1, salto: lerp(13, 0, u) + Math.sin(u * Math.PI) * 9, sorpresa: true }); }
  else if (t < sienta) { const v = lin(t, atras, sienta), c = lerp(118, 111, v); mirarArriba(EL.herodotoRolloLB, c, 172, t, lin(t, pisa + 0.1, sienta) * 7, { dir: 1, anda: v > 0 && v < 1, sorpresa: true }); }
  else {   // sentado en el suelo, con las piernas por delante, sin dejar de mirar
    const q = t - sienta, r = Math.max(0, 1 - q * 5) * 3; sombra(116, 173, 11); R.recorte([0, 0, 319, 172]); R.actor(EL.herodotoRolloLB, 108, Math.round(177 - r), t, { dir: 1, sorpresa: true, quieto: true }); R.recorte(null);
    for (let i = 0; i < 9; i++) { R.pset(119 + i, 168, K); R.pset(119 + i, 172, K); for (let j = 169; j < 172; j++) R.pset(119 + i, j, i > 5 ? hex('#6a4020') : i > 3 ? hex('#d8a070') : hex('#f6eed8')); } for (let j = 167; j < 173; j++) R.pset(128, j, K); R.rect(125, 166, 127, 168, hex('#6a4020')); R.rect(125, 165, 128, 165, K);
  }
  polvo(126, 172, t, pisa, 9, 4); polvo(114, 172, t, sienta, 14, 5, 1.2);
  T.fueraDelante(R, t, o);
};

// ── 5 · los siglos: el mismo gesto a la vez ──
const toca = H<21.8>, suelta = H<23.2>, igual = H<22.9>, arriba = H<23.52>, vuelve = H<24.4>;
const medalla = (t) => { const u = lin(t, igual, igual + 0.22); if (u <= 0) return; const r = Math.round(14 * (u < 1 ? u * 1.15 : 1 + Math.sin(t * 4) * 0.02)), x = 160, y = 58; for (let j = -r - 1; j <= r + 1; j++) for (let i = -r - 1; i <= r + 1; i++) { const d = Math.hypot(i, j); if (d > r + 0.6) continue; R.pset(x + i, y + j, d > r - 0.6 ? K : d > r - 2.6 ? (i + j < 0 ? C.oroL : C.oroS) : i + j < -r * 0.7 ? C.oroL : C.oro); } if (u >= 1) for (const s of [-4, 2]) { R.rect(x - 7, y + s - 1, x + 7, y + s + 2, K); R.rect(x - 6, y + s, x + 6, y + s + 1, hex('#fffbe0')); } const v = lin(t, igual + 0.1, igual + 0.6); if (v > 0 && v < 1) for (let q = 0; q < 12; q++) { const an = q / 12 * 6.283, l = 16 + v * 12; R.pset(Math.round(x + Math.cos(an) * l), Math.round(y + Math.sin(an) * l), C.oroL); R.pset(Math.round(x + Math.cos(an) * (l - 2)), Math.round(y + Math.sin(an) * (l - 2)), C.oro); } };
const p5 = (t) => {
  const o = { encuadre: 'siglos' }; T.fuera(R, t, o);
  const lleg = lin(t, P5 + 0.1, toca - 0.1), anda = lleg > 0 && lleg < 1, toc = t > toca && t < suelta, mir = lin(t, arriba, arriba + 0.35) * 5 * (t < vuelve ? 1 : 0), sal = t > vuelve + 0.1, bra = sal && Math.sin(t * 11) > -0.3;
  // los dos hacen lo mismo en espejo: d = −1, Heródoto ante el coloso; d = 1, el turista ante la columna rota
  for (const [def, d, x0, x1, pared] of [[EL.herodotoRolloLB, -1, 138, 106, 100], [EL.turistaHoyLB, 1, 176, 224, 245]]) {
    const x = lerp(x0, x1, lleg), dir = sal ? -d : d, ob = { dir, anda, sorpresa: t > suelta && !sal, sonrisa: sal || toc, dedo: bra, ...(toc ? { sostiene: [pared, 148] } : {}) };
    if (mir > 0.5) mirarArriba(def, x, 160, t, mir, ob); else act(def, x, 160, t, ob);
    if (toc) { const u = (t - toca); for (let q = 0; q < 7; q++) { const f = (u * 1.4 + hs(q, d, 6)) % 1; R.pset(Math.round(pared + d * 1 - d * f * 5), Math.round(148 + f * 11 - hs(q, 2, 6) * 3), d < 0 ? hex('#f4d898') : hex('#ffffff')); } if (u < 0.25) chispa(pared, 146, 3, hex('#fffbe0')); }
  }
  T.fueraDelante(R, t, o); medalla(t);
};

// ── 6 · el patio de columnas blancas ──
const ata = P<26.15>, sigueA = P<27.1>, columnas = P<27.55>;
const p6 = (t) => {
  const o = { encuadre: 'patio' }; T.patios(R, t, o);
  const gu = camino(t, [[P6 - 0.3, 118, 158], [columnas, 196, 159], [P7 - 0.55, 200, 159], [P7 + 0.3, 214, 138]]), h1 = camino(t, [[P6 - 0.3, 62, 161], [columnas - 0.1, 142, 162]]);
  act(EL.guiaLB, gu.x, gu.y, t, { dir: t < columnas || gu.anda ? 1 : -1, anda: gu.anda, sonrisa: true, dedo: !gu.anda, habla: hab(t, P6, columnas) });
  // Heródoto se para en medio y da la vuelta entera mirando los capiteles
  { const gi = t > columnas, d = !gi ? 1 : Math.floor((t - columnas) / 0.42) % 2 ? 1 : -1; if (gi) mirarArriba(EL.herodotoLB, h1.x, 162, t, 5, { dir: d, sorpresa: true }); else act(EL.herodotoLB, h1.x, h1.y, t, { dir: 1, anda: h1.anda, sorpresa: t > P<26.7> }); }
  // un brillo recorre las columnas cuando las nombra
  { const v = lin(t, columnas - 0.1, columnas + 0.9); if (v > 0 && v < 1) [[64, 58, 146], [86, 66, 138], [266, 66, 138], [105, 70, 126], [136, 70, 126], [168, 70, 126], [200, 70, 126]].forEach(([x, y0, y1], k) => { const w = clamp(v * 1.9 - k * 0.12); if (w > 0 && w < 1) chispa(x, lerp(y1, y0, w), 3, hex('#fffbe0')); }); }
  T.patiosDelante(R, t, o);
  // Atom ata la punta de su hilo a la columna de delante y sale detrás de ellos
  const an = lin(t, P6 - 0.2, ata), at = camino(t, [[ata, 68, 172], [sigueA, 68, 172], [P7 + 0.4, 122, 172]]);
  for (let k = 0; k < 3; k++) { const v = clamp(an * 3 - k); if (v > 0) vuelta(27, 53, 144 + k * 4, 4, v); }
  if (t > ata) lazo(40, 151, t, lin(t, ata, ata + 0.25));
  const r = atom(at.x, 172, t, { pose: at.anda ? 'camina' : t < ata + 0.25 ? 'senala' : t < sigueA - 0.4 ? 'brazos' : 'sostiene', dir: at.anda || t > sigueA - 0.4 ? 1 : -1, cara: 'sonrisa' }), [mx, my] = at.anda ? [at.x + 8, 166] : r.mano;
  cabo(t < ata ? [[53, 150], [mx, my]] : [[46, 156], [54, 173], [Math.max(56, at.x - 8), 174], [mx, my]], t, { comba: t < ata ? 1 : 2 }); if (t > ata + 0.25) T.ovillo(R, mx + 1, my + 1, t, { r: 5, sombra: false, gira: at.x * 0.25 });
};

// ── 7 · los cuartos en fila: entra por una puerta y sale por la siguiente ──
const galeria = P<32.5>, vuelveG = P<33.1>;
const p7 = (t) => {
  const o = { encuadre: 'cuartos' }; T.patios(R, t, o);
  const h = camino(t, [[P7 - 0.3, 12], [galeria, 252]]), gu = camino(t, [[P7 - 0.3, 62], [P<32.35>, 288]]), at = camino(t, [[P<29.7>, -14], [P8 + 0.3, 158]]);
  act(EL.guiaLB, gu.x, 152, t, { dir: gu.anda ? 1 : -1, anda: gu.anda, sonrisa: true, dedo: !gu.anda, habla: hab(t, P<32.3>, P<33.2>) });
  // el hilo por el suelo, del patio de antes hasta las manos de Atom
  if (at.x > 0) { T.hilo(R, [[0, 152], [Math.max(1, at.x - 8), 152]], t, { comba: 0 }); }
  if (t > galeria) mirarArriba(EL.herodotoLB, h.x, 152, t, 5 * lin(t, galeria, galeria + 0.3), { dir: t > vuelveG && t < vuelveG + 0.45 ? -1 : 1, sorpresa: true });
  else act(EL.herodotoLB, h.x, 152, t, { dir: 1, anda: h.anda, sorpresa: true });
  if (at.x > -10) { const r = atom(at.x, 152, t, { pose: 'camina', dir: 1, cara: 'sonrisa' }); cabo([[at.x - 8, 152], [at.x + 6, 147]], t, { comba: 1 }); T.ovillo(R, at.x + 8, 146, t, { r: 4, sombra: false, gira: at.x * 0.3 }); }
  T.patiosDelante(R, t, o);
};

// ── 8 · GAG 1: la misma columna ──
const cruza = P<37.31>, rodea = P<36.95>, atado = P<38.4>, asoma = P<38.7>, escapa = P<39.35>, llegaGato = P<39.95>;
// Atom colgado por los pies: los pies en (x, y), la cabeza hacia abajo; osc: cuánto se aparta la cabeza de la vertical. Devuelve la x de la cabeza
const cabezaAbajo = (x, y, t, osc, o) => {
  const x0 = x - 30, x1 = x + 30, base = 130; for (let j = 80; j <= base + 2; j++) APARTE.fill(0, j * 320 + x0, j * 320 + x1 + 1);
  const antes = R.usar(APARTE); T.AT.atom(R, x, base, t, { ...o, s: S8 }); R.usar(antes);
  for (let j = 80; j <= base + 2; j++) { const h = base - j, d = Math.round(osc * clamp(h / 24)); for (let i = x0; i <= x1; i++) { const c = APARTE[j * 320 + i]; if (c && y + h < 180) R.pset(i + d, y + h, c); } }
  return x + Math.round(osc);
};
const PISO = [[-14, 172], [40, 169], [96, 172], [150, 169], [177, 165]], CX = 191, S8 = 1.5;
const p8 = (t) => {
  const o = { encuadre: 'patio', camara: 'cerca' }; T.patios(R, t, o);
  // la penumbra del techo, más honda a la izquierda: ahí va el año
  for (let y = 13; y <= 23; y++) for (let x = 0; x < 150; x++) R.pset(x, y, mz(R.pget(x, y), hex('#141a38'), 0.66 * clamp((150 - x) / 70) * (y > 21 ? 0.5 : 1)));
  // Heródoto, por detrás: sale de una puerta, cruza boquiabierto, entra por otra… y vuelve a salir por la de al lado
  const porPuerta = (cx, u, dir, dib) => { R.recorte([cx - 10, 97, cx + 10, 142]); dib(cx - 7 - dir * (1 - u) * 20); R.recorte(null); };
  const h1 = camino(t, [[P8 + 0.25, 42, 141], [P8 + 0.6, 56, 146], [cruza - 0.3, 238, 146], [cruza, 254, 142]]), ob = { dir: 1, sorpresa: true };
  if (t < P8 + 0.25) porPuerta(49, lin(t, P8 - 0.15, P8 + 0.25), 1, (x) => R.actor(EL.herodotoLB, Math.round(x), 141, t, { ...ob, anda: true }));
  else if (t < cruza) act(EL.herodotoLB, h1.x, h1.y, t, { ...ob, anda: true });
  else if (t < cruza + 0.4) porPuerta(261, 1, 1, (x) => R.actor(EL.herodotoLB, Math.round(x + (t - cruza) * 52), 141, t, { ...ob, anda: true }));
  if (t > asoma && t < asoma + 0.35) porPuerta(118, lin(t, asoma, asoma + 0.35), 1, (x) => R.actor(EL.herodotoLB, Math.round(x), 141, t, { ...ob, anda: true }));
  else if (t >= asoma + 0.35) { const h2 = camino(t, [[asoma + 0.35, 111, 141], [asoma + 0.75, 126, 146]]); if (h2.anda) act(EL.herodotoLB, h2.x, h2.y, t, { ...ob, anda: true }); else mirarArriba(EL.herodotoLB, 126, 146, t, 6 * lin(t, asoma + 0.75, asoma + 1.1), ob); }
  // Atom: por dónde va en su vuelta a la columna (fi: el ángulo; delante si el seno es positivo)
  const w = lin(t, rodea, atado) ** 1.15, fi = Math.PI - w * Math.PI * 2.5, gira = t >= rodea && t < atado, ax = CX + Math.cos(fi) * 34, detras = gira && Math.sin(fi) < -0.05, ay = 166 + Math.min(0, Math.sin(fi)) * 14;
  if (detras) atom(ax, ay, t, { pose: 'camina', dir: 1, cara: 'sonrisa', s: S8 });
  T.c_columnaOvillo(R, t, o);
  // el lazo de siempre en la columna, y las vueltas de hilo que se van sumando
  vuelta(176, 206, 118, 3); vuelta(176, 206, 122, 3); lazo(CX, 122, t);
  const vueltas = w * 2.5; [[0, 0.5, 139], [2, 2.5, 143]].forEach(([p, q, y]) => { const v = lin(vueltas, p, q); if (v > 0 && t < atado) vuelta(176, 206, y, 4, v); });
  // el hilo por el suelo: desde la mano de Atom, que lo va recogiendo, hasta la columna
  const L = [[P<34.55>, -14], [rodea, 157]], c = camino(t, L), suelo = (x) => { for (let i = 1; i < PISO.length; i++) if (x <= PISO[i][0]) return lerp(PISO[i - 1][1], PISO[i][1], (x - PISO[i - 1][0]) / (PISO[i][0] - PISO[i - 1][0])); return 165; };
  if (t < rodea) { const pts = [[Math.max(0, c.x + 12), suelo(Math.max(0, c.x + 12))], ...PISO.filter(([x]) => x > c.x + 14), [178, 150], [184, 124]]; if (c.x > -12) pts.unshift([c.x + 11, 158]); cabo(pts, t, { comba: 1.5 }); }
  const rO = 4 + 3 * lin(t, L[0][0], rodea);
  if (t < rodea) { if (c.x > -12) { atom(c.x, 170, t, { pose: 'camina', dir: 1, cara: Math.sin(t * 2.2) > 0.6 ? 'guino' : 'sonrisa', s: S8 }); T.ovillo(R, c.x + 12, 160, t, { r: Math.round(rO), sombra: false, gira: -t * 9 }); } }
  else if (t < atado) { if (!detras) { atom(ax, ay + 4, t, { pose: 'camina', dir: -Math.sin(fi) * 0 + 1, cara: w > 0.6 ? 'normal' : 'sonrisa', s: S8 }); T.ovillo(R, ax + 12, ay - 6, t, { r: 6, sombra: false, gira: -t * 9 }); } }
  else {   // atado: el hilo se tensa, lo levanta por los pies y lo deja colgado cabeza abajo, justo debajo de su lazo
    const q = t - atado, sube = Math.min(1, q / 0.22), bot = q < 0.22 ? 0 : Math.sin((q - 0.22) * 15) * 7 * Math.exp(-(q - 0.22) * 4.5), py = Math.round(lerp(168, 141, sube) + bot), osc = q < 0.22 ? 0 : Math.sin((q - 0.22) * 3.1) * 5 * Math.exp(-q * 0.35);
    sombra(CX, 169, 10); const sx = cabezaAbajo(CX, py, t, osc, { pose: q < 1.5 ? 'brazos' : 'saluda', dir: 1, cara: q < 0.9 ? 'sorpresa' : 'normal' });
    if (sube >= 1) for (const y of [127, 131]) vuelta(175, 207, y, 4, 1, q < 0.6 ? t : 0); cabo([[CX - 3, 127], [CX - 2, py + 1]], t, { comba: 0 }); cabo([[CX + 3, 127], [CX + 3, py + 1]], t, { comba: 0 });
    // el ovillo se le escapa y rueda hasta el gato
    const v = lin(t, escapa, llegaGato), gol = t > llegaGato ? Math.max(0, Math.sin((t - llegaGato) * 9)) * 3 : 0, ox = t < escapa ? sx + 13 : lerp(sx + 13, 223, v) - gol, oy = t < escapa ? Math.min(168, py + 24) : lerp(165, 167, Math.min(1, v * 2.4)); if (sube >= 1) cabo([[207, 132], [ox + 3, oy - 3]], t, { comba: 1 }); T.ovillo(R, ox, oy, t, { r: 6, gira: v * 5 + gol * 0.4, sombra: v > 0.4 });
  }
  if (t > atado && t < atado + 0.5) for (let q = 0; q < 10; q++) { const an = q / 10 * 6.283, l = 20 + (t - atado) * 34; R.pset(Math.round(CX + Math.cos(an) * l), Math.round(154 + Math.sin(an) * l * 0.8), C.oroL); R.pset(Math.round(CX + Math.cos(an) * (l + 2)), Math.round(154 + Math.sin(an) * (l + 2) * 0.8), hex('#ffffff')); }
};

// ── 9 · de recuerdo: la tierra de los templos ──
const saluda = P<41.85>, brotan = P<42.0>, escribe = P<43.97>;
const p9 = (t) => {
  const o = { encuadre: 'grecia', mas: lin(t, brotan, P<43.9>) }; T.fuera(R, t, o);
  const h = camino(t, [[P9 - 0.3, 22], [saluda, 58]]), agita = t > saluda && t < escribe - 0.15;
  { const g1 = camino(t, [[P9 - 0.3, 108, 154], [saluda + 0.4, 98, 156]]); act(EL.griego1LB, g1.x, g1.y, t, { dir: -1, anda: g1.anda, sonrisa: true, dedo: t > saluda + 0.4 && t < escribe && Math.sin(t * 10) > -0.2 }); }
  // el rollo, apoyado en el otro brazo, se pinta antes: la mano que escribe va por encima, con su caña
  const nota = t > escribe - 0.15, w = Math.sin(t * 22) * 2.4 + 2; if (nota) papiro(h.x + 12, 158, t, 'notas', lin(t, escribe, P10));
  const r = act(EL.herodotoLB, h.x, 163, t, { dir: 1, anda: h.anda, sonrisa: true, dedo: agita && Math.sin(t * 10) > -0.3, ...(nota ? { sostiene: [h.x + 19 + w, 152 + Math.sin(t * 5)] } : {}) });
  if (nota) { const [mx, my] = r.mano; for (let k = 0; k < 11; k++) { const X = mx + 1 + Math.round(k * 0.6), Y = my - 2 - k; R.pset(X - 1, Y, K); R.pset(X + 2, Y, K); R.pset(X, Y, hex('#e8c060')); R.pset(X + 1, Y, hex('#a87430')); } }
  T.fueraDelante(R, t, o);
};

// ── 10 · la balanza que no sube ──
const LLUVIA = [[P<44.4>, 2], [P<44.75>, 3], [P<45.1>, 4], [P<45.5>, 5]], ultimoT = P<46.75>, empuja = P<47.62>, obra = P<48.41>;
const templosEn = (t) => { let n = 2; for (const [t0, k] of LLUVIA) if (t > t0) n = k + lin(t, t0, t0 + 0.62) * 0.9999; if (t > LLUVIA[3][0] + 0.62) n = 6; if (t > ultimoT) n = 6 + lin(t, ultimoT, ultimoT + 0.9) * 0.9999; if (t > ultimoT + 0.9) n = 7; return n; };
const p10 = (t) => {
  // los templos caen solapados de uno en uno; la mano, al final, empuja el plato y rebota
  const emp = lin(t, empuja, empuja + 0.25), sol = lin(t, obra + 0.15, obra + 0.4), fu = t > empuja + 0.25 && t < obra + 0.2; let n = templosEn(t); if (fu) n = 6.56 + 0.43 * ((t - empuja - 0.25) * 1.7 % 1);
  const g = T.inserto(R, t, { encuadre: 'balanza', templos: n }), [px, py] = g.platos[0], [lx, ly] = g.platos[1];
  if (emp > 0) { const x = lerp(-14, 42, emp) - sol * 64, y = py - 30 + (fu ? 3 : 0); T.brazo(R, -9 - sol * 40, y + 34, x - 5, y + 2, '#d8743a', 1, { codo: [Math.min(17, x - 18), y + 25], sombra: false }); }
  // «that one building»: el laberinto, tan pequeñito, brilla en su plato
  if (t > obra - 0.25) { const u = lin(t, obra - 0.25, obra + 0.1); for (let j = -34; j <= 26; j++) for (let i = -44; i <= 44; i++) { const d = Math.hypot(i / 44, (j < 0 ? j / 34 : j / 26)); if (d < 1 && lx + i < 320) R.pset(lx + i, ly - 12 + j, mz(R.pget(lx + i, ly - 12 + j), hex('#fff0a8'), (1 - d) * (0.5 + 0.12 * Math.sin(t * 6)) * u)); } for (let q = 0; q < 7; q++) { const f = (t * 0.9 + q / 7) % 1; chispa(lx - 32 + hs(q, 1, 8) * 64, ly - 2 - f * 40, f < 0.6 ? 3 : 1, C.oro); } }
};

const lluviaS = LLUVIA.map(([t0], i) => [t0 + 0.34, i % 2 ? 'toc' : 'golpecito']);
T.rodar(E, R, [[0, p1], [P2, p2], [P3, p3], [P4, p4], [P5, p5], [P6, p6], [P7, p7], [P8, p8], [P9, p9], [P10, p10]], {
  cartela: '450 BC', año: (t) => (t < P2 || (t >= P3 && t < P4) || (t >= P5 && t < P6) || (t >= P9 && t < P10) ? null : -450),
  efectos: [[llegaL, 'brillo'], [cae, 'golpecito'], [cairo, 'campana'], [entra, 'brillo'], [vuela, 'whoosh'], ...golpes.slice(1).map((g) => [g, 'carro']), [encaja, 'boom'], [P4 + 0.05, 'pasos'], [pisa, 'golpecito'], [sienta, 'chof'], [toca, 'toc'], [igual, 'pop'], [ata + 0.2, 'toc'], [P7 + 0.1, 'pasos'], [rodea, 'whoosh'], [atado, 'boing'], [llegaGato, 'miau'], [brotan + 0.4, 'pop'], [escribe, 'lapiz'], ...lluviaS, [ultimoT + 0.5, 'golpecito'], [obra, 'brillo']],
});
'''))
