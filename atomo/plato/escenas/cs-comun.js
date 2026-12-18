// Fontanería y decorados del episodio 55 (Ching Shih: la pirata que le ganó a un imperio y se retiró rica), con el canon
// del 43 (relato hablado, ATOM EN ESCENA con atom-personaje.js y PAUSAS «fíjate» en el estudio del 43), al nivel de
// episodios/ESTANDAR.md: el detalle de siempre. Reutiliza, tal cual y con su cabecera, el estudio de las pausas del 43
// (hm-comun.js: estudio, estudioDelante, c_relojArena, c_lupa) y añade los decorados de la tabla del guion:
//   E la carta de la costa, el ancla visual (carta, con c_ficha y c_balanzaCS); A Cantón (canton: el río de los barcos
//   de flores y el puerto); B el junco de la Bandera Roja (junco: la popa, la cubierta, la cámara y el corte); C la costa
//   de las mil islas (costa: las islas, la flota, la aldea y la playa cerrada); D Vietnam (vietnam) y la biblioteca de
//   Buenos Aires (biblioteca); F el barco inglés (barcoIngles, con c_lancha); G la bahía de Lantau (lantau); H la
//   residencia del virrey (residencia); I después (despues: la casa de Fujian, la casa de juego y la calle de Cantón);
//   los barcos (c_junco, c_barcoImperial, c_barcoPortugues, c_sampan) y los objetos de los gags (c_gagCS); J las pausas
//   (el estudio del 43).
// NADA MORBOSO: las batallas se ven SIEMPRE DE LEJOS, como fogonazos, humo y columnas de agua, sin nadie herido; los
// castigos del código no se enseñan; de los barcos de flores solo farolillos, música y té. SIN LETRAS Y SIN NÚMEROS EN
// PANTALLA salvo el año de la barra (regla del usuario, 17/12/2026): ni cifras en carteles, ni fichas o barcos numerados;
// los papeles con sellos rojos y trazos de pincel, sin caracteres legibles. Las banderas son colores lisos o con un
// dibujo simple (la imperial, con su borde dentado), y valen.
// FALLO 9 (apoyo, profundidad y escala): todo lo que está en el suelo apoya en él con su sombra; lo que está más cerca va
// más abajo y es más grande; nada flota sin querer. ESCALA: un junco de guerra grande mide diez chibis o más de largo y
// su vela, tres o cuatro chibis de alto; un sampán, lo justo para dos o tres chibis; una puerta, 1,3 chibis.
// Personajes: ELENCO_CS (atomo/plato/kits/pixel-chibi.js) por su clave en ELENCO_CHIBI (o T.CS).
// CADA ENCUADRE TRAE DOS CÁMARAS, 'general' y 'cerca' (algunos, otra que dice su cabecera), y LA 'cerca' ES OTRA
// COMPOSICIÓN DESDE EL PRINCIPIO, no un zoom de la general. Lo que va delante de los personajes, en <x>Delante, que la
// escena llama DESPUÉS de los actores. La barra del año (x 20–170, y 0–14; las cifras bajan hasta y ≈ 20 bajo x 20–45) y
// la zona de Atom (x 278–318, y 4–44) quedan tranquilas: ni mástiles, ni banderas, ni faroles, ni picos de montaña ahí;
// si un mástil sube, que sea a la izquierda de x 270 o se corte antes.
// Esqueletos del 18/12/2026: la primera versión de verdad la hace hacer-video-borrador.
//
//   import * as T from '/atomo/plato/escenas/cs-comun.js';
//   const { E, R, M } = await T.preparar('cs-gancho');
//   T.rodar(E, R, [[0, (t) => T.junco(R, t, { encuadre: 'popa' })]], { año: 1809 });
import { escena } from '/atomo/plato/escena.js';
import { crearRoma } from '/atomo/plato/kits/pixel-roma.js';
import * as CHIBI from '/atomo/plato/kits/pixel-chibi.js';
import { hex } from '/atomo/plato/kits/pixel-retro.js';
import { C as COV, rodar as rodarOv, primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, motas, fugaz, halcon } from '/atomo/plato/escenas/ov-comun.js';
import * as AT from '/atomo/plato/escenas/atom-personaje.js';

const { conChibi, ELENCO_CHIBI, tela } = CHIBI;
// el reparto por su nombre (ELENCO_CHIBI lo pisan las uniones posteriores: lo aprendido en el 43); por el espacio de
// nombres, para que este archivo cargue también mientras ELENCO_CS no está escrito en pixel-chibi.js
export const CS = CHIBI.ELENCO_CS ?? {};
export { primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, motas, fugaz, halcon, tela, ELENCO_CHIBI, AT };
// I · el estudio de las pausas (del 43)
export { estudio, estudioDelante, c_relojArena, c_lupa } from '/atomo/plato/escenas/hm-comun.js';

const pal = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, hex(v)]));
export const C = {
  ...COV,
  ...pal({
    // Cantón: la madera lacada roja y negra, el dorado, el papel de los farolillos, la teja gris verdosa, el ladrillo gris,
    // el río de las Perlas turbio y verde, el jade
    laca: '#a8282a', lacaS: '#6a161a', lacaN: '#1e1a1e', dorado: '#d8a838', doradoL: '#f4d878', farol: '#f04a2a', farolL: '#ffc860',
    tejaG: '#5a6a62', tejaGS: '#36423c', ladrilloG: '#8a8a88', ladrilloGS: '#5a5a5a', rio: '#4a7a6a', rioS: '#2a4a40', rioL: '#8ab8a0', jade: '#4aa07a',
    // el junco: la madera de teca y su brea, la vela roja de estera con los listones de bambú, el cáñamo, el hierro
    teca: '#7a5032', tecaS: '#4a2e1a', tecaL: '#a87a4e', velaRoja: '#b8382a', velaRojaS: '#7a2018', velaRojaL: '#d86a4a', bambu: '#c8a868', bambuS: '#8a7040',
    // las banderas de las seis flotas y la imperial
    bRoja: '#c8202a', bNegra: '#1e1e24', bBlanca: '#f0ece0', bVerde: '#2a8a4a', bAzul: '#2a4aa8', bAmarilla: '#f0c020', imperial: '#e8c030',
    // el mar del sur de China: el verde azulado de la costa, el azul de mar abierto, la niebla, las islas verdes y su roca
    marC: '#2a7a8a', marCS: '#1a4e62', marCL: '#7ac0c0', niebla: '#c8d4d4', isla: '#3a7a3a', islaS: '#1e4a26', roca: '#8a8270', rocaS: '#5a5444',
    // el cielo: el atardecer, la noche; la arena; el papel de arroz, la tinta china, el sello rojo
    atardecer: '#f08a3a', atardecerL: '#f8c870', noche: '#141a36', nocheL: '#2a3462', arena: '#e0cc98', arenaS: '#b09a64',
    papelArroz: '#f0e8d0', papelArrozS: '#c8b890', tinta: '#2a2420', sello: '#c02a2a', fuego: '#ff8a2a', fuegoL: '#ffd070',
  }),
};

export async function preparar(id) {
  const E = await escena(id, 'ep55');
  const R = conChibi(await crearRoma(document.getElementById('lienzo')));
  // la barra del año: los barcos de flores y la flota (1775–1807, la flor), la viuda al mando y la guerra con el imperio
  // (1807–1810, la bandera), la vida en tierra (1810–1844, la casa) y la leyenda (1844 a hoy, el libro)
  Object.assign(R.ICONOS, {
    flor: ['...#...', '.#.#.#.', '..###..', '###.###', '..###..', '.#.#.#.', '...#...'],
    bandera: ['#......', '#####..', '######.', '#####..', '#......', '#......', '#......'],
    casa: ['...#...', '..###..', '.#####.', '#######', '.#...#.', '.#.#.#.', '.#####.'],
    libro: ['.......', '###.###', '#.#.#.#', '###.###', '#.#.#.#', '###.###', '.......'],
  });
  R.tramosTiempo([[1775, 1807, R.PALA.ROJO, 'flor'], [1807, 1810, R.PALA.ORO ?? R.PALA.ROJO, 'bandera'], [1810, 1844, R.PALA.AZUL ?? R.PALA.ROJO, 'casa'], [1844, 1936, R.PALA.TURQUESA ?? R.PALA.AZUL ?? R.PALA.ROJO, 'libro']]);
  R.companero = () => {};   // canon del 43: Atom no vive en la esquina, actúa en la escena (T.AT)
  return { E, R, M: (k, d) => E.marca(k, d) };
}
export const rodar = rodarOv;

const h = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
export function lerp(a, b, u) { return a + (b - a) * u; }
// un instante dentro de la frase de la marca k: f = 0 su comienzo, f = 1 su final
export const momento = (M, k, f) => { const a = M(k, 0), b = M(k + '_fin', a + 12); return a + (b - a) * f; };
// ── Esqueletos (los sustituye el decorado de verdad) ────────────────────────────────────────────────────────────
// relleno provisional: un degradado tramado con los dos colores de la vista y la línea de suelo punteada, para que la
// página pinte y las escenas se puedan escribir contra la geometría
const provisional = (R, t, c0, c1) => { for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, (y / 180 + h(x >> 2, y >> 2) * 0.15) > 0.55 ? c1 : c0); };
// V = { encuadre: { camara: { col: ['#…', '#…'], geo: {…} } } }: pinta la vista pedida (o la general del encuadre, o la
// del encuadre por omisión) y devuelve { encuadre, camara, suelo, libre, …geo }
function esqueleto(R, t, V, o, encDef) {
  const enc = V[o.encuadre] ? o.encuadre : encDef, cam = o.camara ?? 'general', v = V[enc][cam] ?? V[enc].general;
  provisional(R, t, hex(v.col[0]), hex(v.col[1]));
  const g = { suelo: 156, libre: [40, 260], ...v.geo };
  if (g.suelo < 180) for (let x = 0; x < 320; x += 4) R.pset(x, g.suelo, hex('#ffffff'));
  return { encuadre: enc, camara: cam, ...g };
}
// un junco provisional (casco, dos o tres palos y velas rojas de listones) a escala s; lo usan los esqueletos
function juncoProvisional(R, x, agua, s, dir, cCasco, cVela) {
  const L = 100 * s, hc = 16 * s, d = dir < 0 ? -1 : 1, X = (u) => x + u * d;
  R.poligono([[X(-L / 2), agua - hc * 1.8], [X(L / 2), agua - hc * 1.2], [X(L / 2 - 8 * s), agua + 3 * s], [X(-L / 2 + 6 * s), agua + 3 * s]], cCasco);
  const palos = [[-0.22, 62], [0.12, 80]].map(([u, a]) => [X(u * L), agua - hc - a * s]);
  for (const [px, top] of palos) { R.linea(px, agua - hc, px, top, cCasco); R.poligono([[px - 3 * s, top + 4 * s], [px + 22 * s * d, top + 8 * s], [px + 24 * s * d, top + 56 * s], [px - 3 * s, top + 56 * s]], cVela); }
  return { proa: [X(L / 2), agua - hc * 1.2], popa: [X(-L / 2 + 6 * s), agua - hc * 1.8], tope: palos[1], centro: [x, agua - hc], cubierta: agua - hc * 1.3 };
}

// ── E · La carta de la costa (el ancla visual) ─────────────────────────────────────────────────────────────────
// carta(R, t, o): LA CARTA DE LA COSTA DEL SUR DE CHINA, un rollo de papel de arroz montado en seda verde azulada con sus
// dos varillas de madera y pomos de jade, extendido sobre la mesa de nogal del estudio de Atom. Es una carta NUESTRA,
// pintada a la manera de los mapas chinos antiguos y SIN LETRAS NI NÚMEROS: la tierra arriba y el mar abajo; montes en
// azul verdoso con su contorno de tinta, sus rayas y la bruma del pie; los ríos a doble trazo (el río de las Perlas que
// baja a Cantón y se abre en el estuario, el Rojo de Vietnam, el Min de Fujian); el mar en escamas de olas (rizos de
// tinta azul); ciudades amuralladas (Cantón grande con su puerta roja y su pagoda, Macao con su fuerte y su iglesia
// blanca, Fujian, el puerto de Vietnam con su muelle), aldeas de pescadores, arboledas de puntos, Hainan, Lantau y las
// mil islas; dos sellos rojos (sin caracteres), manchas de té, dobleces y fibras del papel.
// Vida: la llama de la lámpara y su luz que tiembla, el vapor del té, el polvo en la luz, una polilla; sobre la carta,
// juncos pintados que navegan y cabecean, nubes de tinta que pasan sobre los montes a distintas velocidades, una bandada
// de ánsares y el brillo que corre por las olas.
// LO QUE SE DIBUJA SOBRE LA CARTA (en las dos cámaras; las fichas con c_ficha, a escala 1 en la general y 1,6·escala(y)
// en la cerca):
//   o.flotas 0–1 (si no se da, no hay fichas): las seis FICHAS DE COLORES (roja, negra, blanca, verde, azul, amarilla):
//     con 0 están amontonadas en r.lugares.mar y CHOCAN (tiemblan y dan saltitos); al subir salen una tras otra hacia su
//     tramo de costa (r.tramos[color]); con 1, cada una en el suyo, meciéndose.
//   o.cerco 0–1: una LÍNEA DE FICHAS IMPERIALES (vela amarilla con dragón rojo y bandera dentada) que van cayendo de
//     izquierda a derecha a lo largo de toda la orilla (r.cerco, 11 puntos), unidas por una raya amarilla de tinta a trazos.
//   o.negra 0–1: la ficha negra se separa (da un saltito) y se va en arco hasta r.negraVa, junto a las imperiales (si no
//     se da o.flotas, las seis se pintan en su tramo).
//   o.balanza 0–1: la BALANZA china (c_balanzaCS) baja del cielo sobre el mar con su sombra (0–0,35), se asienta con un
//     botecito y desde 0,45 se inclina hacia el rollo sellado (o.inclina −1..1 la fija). En r.balanza [x, y]: general (244, 163), cerca (250, 158).
//   o.luz 'lampara' (por omisión: la lámpara de aceite, la luz cálida que tiembla) | 'dia' (luz plena, sin charco).
// o.camara (encuadre único 'carta'):
//   'general' (por omisión): LA CARTA ENTERA desde arriba. La pared de tablas de nogal (y 0–23) y el fondo de la mesa
//     (y 24–33) con sus cosas: el reposapinceles de porcelana con tres pinceles (x 34–60), la piedra de tinta con su barra
//     (x 70–92), un rollo atado con cinta roja (x 104–140), el incensario de bronce con su humo (x 150–162), la lámpara de
//     latón (x 194–224, y 2–33) y la taza de té con su platillo (x 236–252). El rollo: las varillas x 8–15 y 305–312, la
//     seda x 14–306, y 34–174, el papel x 23–297, y 42–166. La tierra arriba (hasta la costa, y ≈ 64–110), el mar abajo;
//     lo más despejado para los pies, el mar x 120–300, y 120–160. Un león de bronce pisa la esquina de arriba a la
//     izquierda (22, 38) y un pisapapeles de jade la de abajo a la derecha (288, 171). CONVENCIÓN DEL ANCLA: Atom y los
//     chibis pueden estar DE PIE SOBRE LA CARTA, a su escala, con su sombra en el papel: cualquier y del papel es suelo
//     (r.suelo 160 por omisión).
//   'cerca': EL DELTA AL DOBLE Y RASANTE (otra composición): el papel en perspectiva de y 28 (lejos) a y 168 (cerca); al
//     fondo, la pared y un estante con rollos en sus casillas y un jarrón azul y blanco (x 178–266); la lámpara de latón a
//     la izquierda (x 0–24, el pie en y 100–108) con su haz y su charco de luz. Arriba, Cantón amurallada con su pagoda y
//     los almacenes de los extranjeros con sus banderitas en la orilla; el estuario que se abre hacia nosotros, Macao a la
//     izquierda de la boca, Lantau y las islas a la derecha; montes que se achican hacia el fondo; el mar grande delante.
//     Suelo y 150 (de pie sobre el mar pintado, x 30–300 libres); r.escala(y) da el tamaño a esa altura (1 abajo).
// Devuelve { encuadre: 'carta', camara, suelo, libre, papel [x0, y0, x1, y1], lugares { canton, macao, lantau, fujian,
// vietnam, islas, costaEste, mar }, tramos { roja, negra, blanca, verde, azul, amarilla }, cerco [[x, y] ×11], negraVa,
// balanza, luz(x, y) (0,3–1, para sombrear lo que la escena ponga encima), escala(y) }.
export function carta(R, t, o = {}) {
  const cerca = o.camara === 'cerca', dia = o.luz === 'dia';
  const F = cerca ? a_ccCercaFijo(R, dia) : a_ccGeneralFijo(R, dia), k = a_ccTiembla(t);
  a_ccAlumbra(R, F, k); a_ccUltima = { R, t, F };
  if (cerca) a_ccVidaCerca(R, t, F, k); else a_ccVidaGeneral(R, t, F, k);
  const G = cerca ? a_ccGeoCerca(F) : a_ccGeoGeneral(F);
  a_ccSobre(R, t, o, G, cerca);
  return G;
}
const V_CARTA = { carta: { general: { col: ['#e8dcb8', '#b8a478'], geo: { suelo: 160, libre: [30, 290] } }, cerca: { col: ['#ecdcb4', '#a89068'], geo: { suelo: 150, libre: [30, 290] } } } };
// cartaDelante(R, t, o): lo que va POR DELANTE de los personajes (mismas opciones que carta); LLAMAR DESPUÉS DE LOS
// ACTORES. General: el pincel grande tumbado sobre la esquina de abajo a la izquierda, con su punta mojada y su sombra
// (x 4–70, y 168–179). Cerca: el canto de la mesa (y 168–179) con el reposapinceles de porcelana y un pincel (x 18–100,
// y 156–179), la piedra de tinta (x 118–152, y 160–179) y el catalejo de latón y piel tumbado con el brillo del ocular
// (x 200–319, y 154–179): los pies en y 150 quedan libres.
export function cartaDelante(R, t, o = {}) {
  if (o.camara === 'cerca') a_ccDelanteCerca(R, t); else a_ccDelanteGeneral(R, t);
}
// c_ficha(R, x, y, t, o): UNA FICHA DE FLOTA para la carta: un juncito de madera tallada (casco de popa alta, palo, vela
// de listones del color de la flota y su gallardete) sobre una peana redonda, con contorno de tinta, luz, sombra y su
// sombra en el papel; x = el centro, y = la base de la peana. o.color 'roja' | 'negra' | 'blanca' | 'verde' | 'azul' |
// 'amarilla' | 'imperial' (vela amarilla ribeteada de negro con un dragón rojo y la bandera triangular dentada).
// o.escala (1 = unos 17 px de alto y 12 de ancho; la carta usa 1 en la general y 1,6·escala(y) en la cerca); o.dir 1 (proa a la derecha) | −1;
// o.salto 0–1 (la ficha se levanta, la sombra se queda en el papel y se encoge); o.brillo 0–1 (un destello encima);
// o.luz 0,3–1 (por omisión, la luz de la carta en ese punto en este fotograma, o 1). Devuelve { tope, base }.
export function c_ficha(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, dir = (o.dir ?? 1) < 0 ? -1 : 1, imp = o.color === 'imperial';
  const col = A_CC_FLOTA[o.color] ?? A_CC_FLOTA.roja, luz = o.luz ?? a_ccLuzAuto(x, y), sal = Math.sin(a_cc01(o.salto) * Math.PI) * 6 * s;
  // la sombra en el papel (se encoge al saltar)
  const rs = 6 * s * (1 - sal / (14 * s)), X = Math.round(x), Y = Math.round(y);
  for (let j = -2 * s; j <= 2 * s; j++) for (let i = -Math.ceil(rs + 1); i <= rs + 1; i++) if (((i - 1) / (rs + 1)) ** 2 + (j / (1.8 * s)) ** 2 < 1) a_ccVela(R, X + i + 1, Y + Math.round(j) + 1, A_CC_NOCHE, 0.36);
  const L = a_ccFichaLienzo(s, col, imp);
  L.pinta(R, X, Math.round(y - sal), dir, luz);
  const br = a_cc01(o.brillo);
  if (br > 0) { const bx = X + 3 * dir, by = Math.round(y - sal - 19 * s), r = Math.round((1 + 3 * br) * (0.75 + 0.25 * Math.sin(t * 7))); R.pset(bx, by, hex('#ffffff'));
    for (let q = 1; q <= r; q++) { const c = q < r ? hex('#fff4c0') : hex('#f0c060'); R.pset(bx + q, by, c); R.pset(bx - q, by, c); R.pset(bx, by + q, c); R.pset(bx, by - q, c); } }
  return { tope: [X, Math.round(y - sal - 17 * s)], base: [X, Y] };
}
// c_balanzaCS(R, x, y, t, o): UNA BALANZA china de latón sobre su peana de palo de rosa: la columna con anillos y el
// remate, el astil que bascula sobre su eje y dos platillos que cuelgan de tres cadenillas y se mecen. En el platillo
// izquierdo, un montón de cañoncitos de bronce y tablas rotas de un barco con un jirón de vela roja; en el derecho, un
// rollo de papel atado con un sello rojo (sin caracteres). o.inclina −1..1 (positivo: baja el platillo derecho, el del
// rollo); o.escala (1 = unos 44 px de ancho y 40 de alto); o.luz 0,3–1 como en c_ficha. x el pie, y el suelo.
// Devuelve { platoI: [x, y], platoD: [x, y], tope: [x, y] }.
export function c_balanzaCS(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, inc = Math.max(-1, Math.min(1, o.inclina ?? 0)), luz = o.luz ?? a_ccLuzAuto(x, y), P = (c) => a_ccLuz(c, luz);
  const lat = P(hex('#c8a040')), latL = P(hex('#f4dc90')), latS = P(hex('#8a6a2a')), latK = P(hex('#4a3414')), ros = P(hex('#6a2a1a')), rosL = P(hex('#9a4a2a')), rosS = P(hex('#3a140c')), k = P(hex('#1e120a'));
  const X = Math.round(x), Y = Math.round(y), S = (v) => Math.round(v * s);
  // la sombra en el papel
  for (let j = -3; j <= 3; j++) for (let i = -S(24); i <= S(24); i++) if ((i / S(24)) ** 2 + (j / 3) ** 2 < 1) a_ccVela(R, X + i + 2, Y + j, A_CC_NOCHE, 0.32);
  // la peana: un zócalo de palo de rosa de dos escalones con sus vetas
  R.rect(X - S(12), Y - S(4), X + S(12), Y, ros); R.rect(X - S(12), Y - S(4), X + S(12), Y - S(4), rosL); R.rect(X - S(12), Y, X + S(12), Y, rosS);
  R.rect(X - S(8), Y - S(7), X + S(8), Y - S(5), ros); R.rect(X - S(8), Y - S(7), X + S(8), Y - S(7), rosL); R.rect(X + S(8), Y - S(7), X + S(8), Y - S(5), rosS);
  for (let i = -S(11); i <= S(11); i += 3) R.pset(X + i, Y - S(2) + ((i >> 2) & 1), rosS);
  R.pset(X - S(10), Y - S(3), rosL); R.linea(X - S(12) - 1, Y - S(4), X - S(12) - 1, Y, k); R.linea(X + S(12) + 1, Y - S(4), X + S(12) + 1, Y, k);
  // la columna de latón con sus anillos y el remate
  const yT = Y - S(36);
  R.rect(X - 1, yT, X + 1, Y - S(8), lat); R.linea(X - 1, yT, X - 1, Y - S(8), latL); R.linea(X + 1, yT, X + 1, Y - S(8), latS);
  for (const v of [10, 20, 29]) { R.rect(X - 2, Y - S(v), X + 2, Y - S(v) + 1, lat); R.pset(X - 2, Y - S(v), latL); R.pset(X + 2, Y - S(v) + 1, latK); }
  R.disco(X, yT - 2, 2, lat); R.pset(X - 1, yT - 3, latL); R.pset(X, yT - 5, latS); R.pset(X, yT - 4, lat);
  // el astil: bascula con la inclinación (y un vaivén muy pequeño)
  const ang = inc * 0.3 + Math.sin(t * 1.6) * 0.025, L = S(20), ca = Math.cos(ang), sa = Math.sin(ang);
  const ex = (d) => [X + d * L * ca, yT + d * L * sa];
  const [ix, iy] = ex(-1), [dx, dy] = ex(1);
  R.linea(ix, iy + 1, dx, dy + 1, latK); R.linea(ix, iy, dx, dy, lat); R.linea(ix + 2, iy - 1, X - 3, yT - 1 - sa * 3, latL);
  R.disco(ix, iy, 1.5, latS); R.disco(dx, dy, 1.5, latS); R.disco(X, yT, 2, latS); R.pset(X, yT, latL);
  // los dos platillos, colgados de tres cadenillas, que se mecen
  const plato = (px, py, lado) => {
    const sw = Math.sin(t * 2.1 + lado) * 0.8, cx = Math.round(px + sw), cy = Math.round(py + S(15)), rx = S(9);
    for (const d of [-rx + 1, 0, rx - 1]) R.linea(px, py + 1, cx + d, cy - 1, (qx, qy) => ((qx + qy) & 1 ? latS : latL));
    // el cuenco: un elipse aplanado con el borde brillante y la panza en sombra
    for (let j = 0; j <= S(3); j++) for (let i = -rx; i <= rx; i++) { const e = (i / rx) ** 2 + (j / (S(3) + 0.5)) ** 2; if (e > 1) continue; R.pset(cx + i, cy + j, j === 0 ? latL : i < -rx * 0.4 ? lat : i > rx * 0.5 ? latK : latS); }
    R.linea(cx - rx, cy - 1, cx + rx, cy - 1, latK); R.pset(cx - rx + 2, cy + 1, latL);
    return [cx, cy - 1];
  };
  const pI = plato(ix, iy, 0), pD = plato(dx, dy, 2);
  // en el platillo izquierdo: tablas rotas, un jirón de vela roja y tres cañoncitos de bronce
  { const [cx, cy] = pI, br = P(hex('#5a4a2a')), brL = P(hex('#9a8a5a')), tab = P(hex('#8a5a32')), tabS = P(hex('#4a2e1a')), vr = P(hex('#b8382a'));
    R.linea(cx - S(7), cy - 1, cx + S(2), cy - S(4), tab); R.linea(cx - S(7), cy, cx + S(2), cy - S(3), tabS); R.pset(cx + S(2) + 1, cy - S(4) - 1, tab);
    R.poligono([[cx + S(1), cy - S(5)], [cx + S(6), cy - S(3)], [cx + S(4), cy]], vr); R.pset(cx + S(5), cy - S(3), P(hex('#7a2018')));
    for (const [a, b, l] of [[-5, -2, 6], [-1, -3, 7], [-4, -5, 5]]) { const x0 = cx + S(a), y0 = cy + S(b); R.rect(x0, y0 - 1, x0 + S(l) - 1, y0, br); R.linea(x0, y0 - 1, x0 + S(l) - 2, y0 - 1, brL); R.pset(x0 + S(l), y0, k); R.pset(x0 - 1, y0, br); R.pset(x0 - 1, y0 - 1, brL); }
    R.disco(cx + S(6), cy - 1, 1, P(hex('#2a2a2a'))); R.pset(cx + S(6), cy - 2, P(hex('#6a6a6a'))); }
  // en el derecho: el rollo de papel atado, con su sello rojo
  { const [cx, cy] = pD, pa = P(hex('#f0e8d0')), paS = P(hex('#c8b890')), se = P(hex('#c02a2a'));
    R.rect(cx - S(6), cy - S(4), cx + S(6), cy - 1, pa); R.linea(cx - S(6), cy - 1, cx + S(6), cy - 1, paS); R.linea(cx - S(6), cy - S(4), cx + S(6), cy - S(4), P(hex('#fff8e8')));
    R.rect(cx + S(6), cy - S(4), cx + S(6) + 1, cy - 1, paS); R.pset(cx + S(6) + 1, cy - S(3), P(hex('#a89870')));
    R.rect(cx - 1, cy - S(4), cx, cy - 1, se); R.rect(cx - S(4), cy - S(3), cx - S(2), cy - S(2), se); R.pset(cx - S(3), cy - S(3), pa); }
  return { platoI: pI, platoD: pD, tope: [X, yT - 5] };
}
// ── A · Cantón ─────────────────────────────────────────────────────────────────────────────────────────────────
// canton(R, t, o): CANTÓN hacia 1800, en el río de las Perlas. o.encuadre:
//   'rio' (por omisión): LOS BARCOS DE FLORES DE NOCHE: el río ancho y oscuro con los reflejos temblorosos de los
//     farolillos rojos y amarillos; dos o tres barcos de flores grandes amarrados (casas flotantes de dos pisos, techos
//     curvos de teja, balcones de madera tallada y lacada, celosías, faroles colgados, flores en macetas, cortinas); al
//     fondo, la orilla con almacenes, pagodas y tejados curvos, y sampanes con farolillo que pasan. Cámara 'general':
//     desde el agua, la cubierta de un barco de flores ocupa el tercio de abajo (suelo y 150 para los chibis: ella
//     sirviendo té, comerciantes sentados, el músico), una pasarela de tablas a la izquierda desde el muelle (x 10–70)
//     por la que se sube; libre x 80–250. Cámara 'cerca': DENTRO DEL SALÓN del barco de flores, otra composición: mesas
//     bajas con tazas y teteras, cojines, biombos pintados con pájaros, faroles de seda, la ventana redonda abierta al
//     río con sus luces; suelo y 158.
//   'puerto': EL MUELLE DE DÍA: el río verde y turbio, juncos mercantes con velas pardas, sampanes, estibadores chibi con
//     balancines al hombro, sacos de arroz y de sal apilados, almacenes con tejas, banderas de tela; la ciudad amurallada
//     al fondo con una pagoda. Cámara 'general': el muelle ocupa el tercio de abajo, suelo 154, libre 30–260. Cámara
//     'cerca': un rincón del muelle con un puesto de té y una balanza de comerciante, cestas; suelo 160.
// o.hora 'noche' | 'dia' | 'atardecer' (por omisión la de su encuadre). Vida: farolillos que se mecen, reflejos que
// tiemblan, humo de cocinas, sampanes que pasan, una garza.
// cantonDelante(R, t, o): lo que va delante de los actores: en 'rio' general, la barandilla tallada de la cubierta y una
// maceta; en 'puerto', sacos y cestas en primer plano.
export function canton(R, t, o = {}) { return esqueleto(R, t, V_CANTON, o, 'rio'); }
const V_CANTON = { rio: { general: { col: ['#141a36', '#4a2a2a'], geo: { suelo: 150, libre: [80, 250], pasarela: [10, 70] } }, cerca: { col: ['#4a1e1e', '#8a4a2a'], geo: { suelo: 158, libre: [40, 260] } } },
  puerto: { general: { col: ['#9ab8b0', '#6a6a4a'], geo: { suelo: 154, libre: [30, 260] } }, cerca: { col: ['#a8b8a0', '#7a6a4a'], geo: { suelo: 160, libre: [40, 260] } } } };
export function cantonDelante(R, t, o = {}) {}

// ── B · El junco de la Bandera Roja ────────────────────────────────────────────────────────────────────────────
// junco(R, t, o): EL GRAN JUNCO DE GUERRA de ella, a bordo. Pinta los 320 × 180 px; lo fijo va en búferes de R.nuevo()
// (b_capa) y lo vivo se pinta cada fotograma. Devuelve { encuadre, camara, hora, suelo, libre, … } con la geometría de
// cada vista (abajo). o.encuadre:
//   'popa' (por omisión): LA POPA ALTA, el puesto de mando. Cámara 'general' (EL PRIMER PLANO DEL EPISODIO, el de la
//     miniatura): a la izquierda el ala alta y curva de la popa, tallada, con su panel lacado y el sol dorado, y el farol
//     grande colgado de su brazo; la cubierta de popa (y 124–136, x 40–188) con la balaustrada del fondo, la cabeza del
//     timón y su caña larga (la empuñadura en [110, 121]), el asta (x 57, perilla en y 20) con LA BANDERA ROJA ENORME que
//     ondea (x 58–120, y 24–56); la fachada de la popa con su moldura dorada, la banda lacada con celosía, tres ventanas
//     encendidas y la puerta lacada de la cámara (x 100–126); la escalera a la cubierta baja y la cubierta baja a la
//     derecha (x 186–320) con su borda, la porta con el cañón, un rollo de cabo, tinajas, un barril y la escotilla. Por
//     encima de la borda, EL MAR LLENO DE VELAS ROJAS: decenas de velas diminutas en el horizonte (y 70), once juncos
//     (c_junco) a media distancia y cerca, con su estela y gente pequeña en las cubiertas cercanas, tres botes de remos
//     que bogan y, en el horizonte (x ≈ 250–280), dos barcos imperiales (c_barcoImperial) que viran para alejarse
//     (o.imperiales false los quita). Cielo tramado con cirros, nubes de tres tonos a tres velocidades, gaviotas, el sol
//     bajo en (212, 60) con su camino de luz en el mar. Cámara 'cerca': OTRA COMPOSICIÓN, desde lo alto del palo mayor
//     mirando abajo: la cubierta en escorzo (las tablas convergen hacia la proa, arriba), escotillas, cañones que asoman
//     por las bordas, barriles, rollos, el trinquete con su vela vista desde arriba, la espuma a lo largo del casco, gente
//     pequeña trabajando; alrededor EL CÍRCULO DE JUNCOS (c_junco, 18 en elipse, más grandes cuanto más cerca) que se
//     cierra con o.cierra 0–1 (0,4 por omisión), botes de remos que corren hacia el centro, el horizonte (y 28) cuajado
//     de velas y, lejos, dos barcos imperiales con humo y fogonazos (o.humo 0–1, 0,6 por omisión; 0 los quita); en la
//     esquina de abajo a la izquierda, el penol de nuestra verga con sus cabos.
//   'cubierta': LA VIDA A BORDO (o.hora 'dia' por omisión). Cámara 'general': las dos velas de listones (palo mayor x 104,
//     trinquete x 236, que respiran; o.pliega 0–1 las recoge) cortadas por debajo del año y antes de la zona de Atom,
//     obenques con flechastes, gallardetes, la ropa tendida que se mece; la borda (regala en y 104) con candeleros,
//     portas, imbornales y las redes con corchos colgadas; delante de ella, de izquierda a derecha, el fogón con su
//     fuego, su wok y su vapor (x 8–42), cestas de arroz y tinajas, el altar pequeño al pie del palo con naranjas e
//     incienso que humea, un rollo de cabo, un cañón en su cureña (x 170), cubos y dos jaulas de gallinas que picotean
//     (x 250–300); detrás de la borda, el mar con juncos y velas lejanas. Cámara 'cerca' (o.hora 'noche' por omisión): el
//     rincón junto a la borda: la borda alta de cerca, la luna y los farolillos de los juncos fondeados que titilan, el
//     fogón con su resplandor, la estera de la familia que duerme (dos bultos con colcha azul que respiran), LA ESTERA
//     VACÍA del centro (x 132–206, para Glasspoole), la jaula grande de gallinas a su lado (x 222–300, la gallina del
//     gag), un cañón amarrado, un rollo de cabo y el farol colgado que se mece y alumbra.
//   'camara': LA CÁMARA DE POPA, el despacho de ella (luz de faroles; por la ventana, o.hora 'atardecer' por omisión).
//     Cámara 'general': la pared de paneles de teca, vigas, friso lacado, pilares rojos con anillos dorados, la gran
//     ventana de popa con celosía (x 114–206, y 30–92) por la que se ve el mar que sube y baja con el balanceo y tres
//     juncos que nos siguen; en el alféizar una brújula y un bonsái; el mapa de la costa colgado (sin letras, con sellos),
//     el armario lacado con las cajas del dinero, el baúl, la alfombra roja y dorada con la luz de la ventana que se mece,
//     la mesa baja (tablero y 132, x 118–202) con el ábaco, la caja de plata y un rollo; dos faroles colgados e incienso.
//     Cámara 'cerca': la mesa de cerca (tablero y 158–168, canto y 168–180) con EL ÁBACO GRANDE (x 16–112) cuyas cuentas
//     se mueven (o.cuenta false las para), el tintero, el pincel, el rollo con sellos rojos, pilas de monedas de plata que
//     brillan y la caja del dinero abierta con lingotes; detrás, la ventana de popa (x 22–92), un rollo colgado con un
//     paisaje de pincel y el farol que se mece.
//   'corte': EL JUNCO EN CORTE como una maqueta de museo en el estudio (pared cálida, balda con libros y una maqueta,
//     un cuadro de olas, zócalo, suelo de tablas), sobre su peana (y 146–158) con un bloque de agua de resina (superficie
//     y 120, dos peces que nadan): el casco abierto de lado, con LOS SIETE TABIQUES MACIZOS (x 84, 112, 140, 168, 196, 224,
//     250) que lo dividen en bodegas con sacos de arroz, tinajas, cajas, balas y barriles, la cámara de popa con sus
//     ventanas, la cubierta, los ojos de la proa y la línea de flotación. o.inunda 0–1: entra agua por una vía en la
//     bodega de proa (x 254–276, la única vacía) con su chorro y sus burbujas, el agua sube y un barril flota, mientras
//     los demás siguen secos y el barco sigue a flote, apenas más hundido y metido de proa. o.pliega 0–1: las dos velas
//     de listones se recogen listón a listón, como una persiana. Atom de pie delante de la peana, suelo 160.
// o.hora 'atardecer' | 'dia' | 'noche' | 'gris' (mar gris, nublado: la madera y la gente pierden color) en todos;
// o.bandera 'roja' (por omisión) | 'negra' | 'blanca' | 'verde' | 'azul' | 'amarilla' | 'imperial' (la bandera grande de
// la popa, los gallardetes y la bandera de la maqueta); o.mediaAsta (popa general: la bandera baja a y 64). Vida siempre:
// las velas que respiran, el agua que brilla, nubes, gaviotas, faroles que se mecen, humo del fogón, gallinas.
// GEOMETRÍA (también en lo que devuelve): popa general, suelo de la popa y 132 (x 60–180; ella, en x 110–150), cubierta
//   baja suelo 150 (x 204–300); popa cerca, suelo 160 (x 80–240); cubierta general, suelo 152 (libre 30–270); cubierta
//   cerca, suelo 158 (estera libre x 132–206); camara general, suelo 156 (x 40–110 y 205–270, la mesa en medio); camara
//   cerca, suelo 160 detrás de la mesa (x 118–250: asoman cabeza, hombros y pecho); corte, suelo 160.
export function junco(R, t, o = {}) {
  const enc = B_ENC[o.encuadre] ? o.encuadre : 'popa', cam = o.camara === 'cerca' && enc !== 'corte' ? 'cerca' : 'general';
  const horaDef = enc === 'cubierta' ? (cam === 'cerca' ? 'noche' : 'dia') : enc === 'camara' ? 'atardecer' : enc === 'corte' ? 'dia' : 'atardecer';
  const hora = B_HORAS[o.hora] ? o.hora : horaDef;
  const g = B_ENC[enc][cam](R, t, o, hora);
  return { encuadre: enc, camara: cam, hora, ...g };
}
const V_JUNCO = { popa: { general: { col: ['#f08a3a', '#7a2018'], geo: { suelo: 150, popa: [60, 180], sueloPopa: 132, libre: [40, 260] } }, cerca: { col: ['#2a7a8a', '#7a5032'], geo: { suelo: 160, libre: [40, 260] } } },
  cubierta: { general: { col: ['#c8b890', '#7a5032'], geo: { suelo: 152, libre: [30, 270] } }, cerca: { col: ['#2a3462', '#4a2e1a'], geo: { suelo: 158, libre: [40, 260] } } },
  camara: { general: { col: ['#6a3a2a', '#3a2418'], geo: { suelo: 156, libre: [40, 260] } }, cerca: { col: ['#7a4a2a', '#3a2418'], geo: { suelo: 164, libre: [40, 260] } } },
  corte: { general: { col: ['#3a3030', '#7a5032'], geo: { suelo: 160, libre: [30, 280] } } } };
// juncoDelante(R, t, o): lo que va POR DELANTE de los personajes, con las mismas opciones que junco (la escena lo llama
// después de los actores): 'popa' general, la balaustrada tallada del borde de la popa (y 125–137, x 52–186: tapa los
// pies de quien está en la popa, que asoma entero de las rodillas arriba); 'popa' cerca, el penol de la verga y sus
// cabos en la esquina de abajo a la izquierda (x 0–70, y 148–180); 'cubierta' general, la regala de la borda de delante
// (y 170–180) y el cañón de la esquina (x 0–40); 'cubierta' cerca, el cubo, la cesta y el cabo de la esquina de abajo a
// la derecha (x 268–320, y 160–180); 'camara' general, el pilar lacado de la derecha y el farol de pie (x 298–320);
// 'camara' cerca, LA MESA ENTERA con el ábaco, las monedas, el tintero, el pincel y el rollo con sellos (tablero y 158–168,
// canto y 168–180): quien está detrás, en el suelo y 160, asoma cabeza, hombros y pecho por encima del tablero; 'corte',
// nada (Atom está delante de la peana).
export function juncoDelante(R, t, o = {}) {
  const enc = B_ENC[o.encuadre] ? o.encuadre : 'popa', cam = o.camara === 'cerca' && enc !== 'corte' ? 'cerca' : 'general';
  const horaDef = enc === 'cubierta' ? (cam === 'cerca' ? 'noche' : 'dia') : enc === 'camara' ? 'atardecer' : enc === 'corte' ? 'dia' : 'atardecer';
  const hora = B_HORAS[o.hora] ? o.hora : horaDef, f = B_DELANTE[enc + '|' + cam];
  if (f) f(R, t, o, hora);
}
// ── C · La costa de las mil islas ──────────────────────────────────────────────────────────────────────────────
// costa(R, t, o): LA COSTA DE GUANGDONG hacia 1805, en cuatro encuadres (o.encuadre) y, en tres de ellos, dos cámaras
// (o.camara 'general' | 'cerca'). o.hora 'dia' (por omisión) | 'atardecer' | 'gris' | 'noche' vale en todos: cambia el
// cielo (degradado tramado, sol, sol poniente o luna con estrellas), el mar y la luz de todo lo demás. Siempre: nubes de
// tres tonos en tres alturas y velocidades, gaviotas, el mar con brillos que rielan y olas que se mueven.
//   'islas' (por omisión), 'general': VISTA ALTA de las mil islas: horizonte en y 40, cuatro términos de islas verdes y
//     escarpadas (roca con estratos, bosque en manchas, playitas y calas), la bruma que corre entre ellas, una aldea de
//     pescadores sobre pilotes en la orilla de la isla grande de la izquierda (humo de las cocinas, sampanes que van y
//     vienen) y, abajo a la derecha, un promontorio con un pino (el mirador). o.barco (por omisión true): el barco
//     imperial solo y lento (c_barcoImperial a escala 0,32) que avanza hacia la derecha por la calle de agua y 112 y se
//     mete en la bruma; o.barcoX fija su x (si no, x = 96 + 2·t). 'cerca': UNA CALA: dos acantilados enmarcan el mar
//     abierto, el agua clara deja ver la arena del fondo, la ola rompe y se retira en la orilla, rocas, cangrejos,
//     conchas y un tronco; un junco (c_junco, escala 0,5) escondido detrás de la roca grande de la izquierda (la roca va
//     por delante); o.junco false lo quita, o.hora 'atardecer' para la cala de la confederación (cs-banderas).
//   'flota', 'general': MAR ABIERTO CON LA FLOTA que pasa hacia la derecha: juncos de velas rojas (c_junco) en tres
//     distancias (8 lejos, 5 medios, 3 cerca) y botes de remos entre ellos, la costa azul al fondo a la izquierda;
//     o.humo 0–1: fogonazos y humo de cañones en el horizonte; o.muelle: un muelle de pescadores en primer plano a la
//     izquierda (suelo 158) desde donde se ve pasar la flota; o.n 0–1: cuántos juncos (1 todos). 'cerca': UN JUNCO GRANDE
//     de costado (c_junco escala 1 en o.x, 160 por omisión; o.dir) que pasa a media distancia, con la flota detrás; su
//     cubierta en r.cubierta (la y donde se plantan los pies) y r.junco (lo que devuelve c_junco).
//   'aldea', 'general': UNA ALDEA DE PESCADORES sobre pilotes: seis casas de estera y tabla con tejados de teja y paja,
//     pasarelas, ropa tendida, la colina con bancales y una pagoda al fondo; delante, el muelle de tablas (suelo 150) con
//     la red secándose en su bastidor, cestos y tinaja, sampanes amarrados entre los pilotes, y a la derecha LA OFICINA DE
//     LOS PASES: caseta de tablas con toldo de estera, farol, el banderín rojo de la flota y el mostrador (el mostrador lo
//     pinta costaDelante, por delante del escribiente). 'cerca': EL MOSTRADOR de la oficina: la pared de estera con la
//     ventana al mar (un junco pasa, recortado al hueco), estantes con cajas y rollos, el pergamino de montañas, el
//     banderín y el farol; el mostrador con la balanza, el sello y su tinta, los pases apilados, el ábaco y las monedas
//     (todo en costaDelante), el cofre de las cuotas y las tinajas; suelo 164 delante, el escribiente detrás con los pies en 148.
//   'playa': LA PLAYA CERRADA: el mar con islas al fondo, la orilla con su ola, una barrera de estacas cruzadas con
//     cuerdas a lo largo de la playa y del arranque de un embarcadero, soldados imperiales pequeños que clavan estacas y
//     montan guardia con lanza, la torre de guardia de bambú con su bandera amarilla dentada, dos barcas varadas boca
//     abajo, y campesinos con sacos de arroz al hombro que se van tierra adentro por el camino de la derecha. Suelo 152.
// Devuelve { encuadre, camara, hora, suelo, libre, hor, agua, … } con la geometría de cada vista (ver la cabecera de
// costaDelante y la entrega).
export function costa(R, t, o = {}) {
  const enc = D_VISTAS[o.encuadre + '|general'] ? o.encuadre : 'islas';
  const cam = o.camara === 'cerca' && D_VISTAS[enc + '|cerca'] ? 'cerca' : 'general';
  const hora = D_HORAS[o.hora] ? o.hora : 'dia';
  return { encuadre: enc, camara: cam, hora, ...D_VISTAS[enc + '|' + cam](R, t, o, hora) };
}
const V_COSTA = { islas: { general: { col: ['#7ac0c0', '#3a7a3a'], geo: { suelo: 180, agua: 110, libre: [20, 270] } }, cerca: { col: ['#7ac0c0', '#e0cc98'], geo: { suelo: 156, libre: [40, 260] } } },
  flota: { general: { col: ['#f8c870', '#2a7a8a'], geo: { suelo: 180, agua: 120, libre: [20, 270] } }, cerca: { col: ['#f8c870', '#1a4e62'], geo: { suelo: 180, agua: 130, cubierta: 120, libre: [40, 260] } } },
  aldea: { general: { col: ['#9ac8c8', '#7a5032'], geo: { suelo: 150, libre: [30, 260] } }, cerca: { col: ['#c8d4d4', '#7a5032'], geo: { suelo: 160, libre: [40, 260] } } },
  playa: { general: { col: ['#9ac8c8', '#e0cc98'], geo: { suelo: 152, libre: [30, 260] } } } };
// costaDelante(R, t, o): lo que va POR DELANTE DE LOS PERSONAJES, con las mismas o.encuadre, o.camara y o.hora que costa:
// 'islas' general: ramas del pino del mirador que asoman abajo a la derecha; 'islas' cerca: la roca grande que esconde el
// junco y las piedras con algas de las dos esquinas de abajo; 'flota' general con muelle: el poste de amarre de delante;
// 'flota' cerca: la espuma que salta delante; 'aldea' general: EL MOSTRADOR de la oficina (x 236–292, tablero en y 133;
// tapa al escribiente hasta los hombros) con su balanza y sus pases, y la cesta de pescado de la esquina; 'aldea' cerca:
// EL MOSTRADOR grande (x 112–272, tablero en y 136; tapa al escribiente hasta el cuello) con la balanza, el sello y su tinta, los pases, el ábaco y las
// monedas; 'playa': la hierba de la duna y un tramo de estacas en la esquina de abajo a la izquierda.
export function costaDelante(R, t, o = {}) {
  const enc = D_VISTAS[o.encuadre + '|general'] ? o.encuadre : 'islas';
  const cam = o.camara === 'cerca' && D_VISTAS[enc + '|cerca'] ? 'cerca' : 'general';
  const hora = D_HORAS[o.hora] ? o.hora : 'dia', tn = d_tono(hora);
  if (enc === 'islas' && cam === 'general') d_pieza(R, 'pinoDel|' + hora, hora, () => d_ramasPino(R));
  else if (enc === 'islas') d_pieza(R, 'calaDel|' + hora, hora, () => d_rocasCala(R));
  else if (enc === 'flota' && cam === 'general' && o.muelle) d_pieza(R, 'norayDel|' + hora, hora, () => d_noray(R, 132, 180));
  else if (enc === 'flota' && cam === 'cerca') d_espuma(R, t, o.x ?? 160, o.dir ?? 1, tn);
  else if (enc === 'aldea' && cam === 'general') { d_pieza(R, 'mostradorG|' + hora, hora, () => d_mostradorPeq(R)); d_farolito(R, t, 264, 112, tn); }
  else if (enc === 'aldea') d_pieza(R, 'mostradorC|' + hora, hora, () => d_mostradorGrande(R));
  else if (enc === 'playa') { d_pieza(R, 'playaDel|' + hora, hora, () => d_playaDelante(R)); d_hierbaViento(R, t, tn); }
}
// ── D · Vietnam y la biblioteca de Buenos Aires ────────────────────────────────────────────────────────────────
// vietnam(R, t, o): UN PUERTO DE LOS TÂY SƠN hacia 1795: un muelle de piedra, juncos con banderas amarillas (sin
// letras), almacenes de madera con tejados de dos aguas, palmeras, montañas verdes detrás, mercaderes pesando el botín en
// una balanza grande, cestas, un estandarte de mando. o.bajan 0–1: las banderas amarillas bajan de los mástiles y una
// hilera de juncos pone rumbo al norte, saliendo del puerto. Cámara 'general': el muelle, suelo 152, libre 30–260;
// cámara 'cerca': otra composición: la balanza y el estandarte de cerca, con el puerto detrás, suelo 160.
export function vietnam(R, t, o = {}) { return esqueleto(R, t, V_VIETNAM, o, 'puerto'); }
const V_VIETNAM = { puerto: { general: { col: ['#8ac8d8', '#8a8270'], geo: { suelo: 152, libre: [30, 260] } }, cerca: { col: ['#8ac8d8', '#7a5032'], geo: { suelo: 160, libre: [40, 260] } } } };
export function vietnamDelante(R, t, o = {}) {}
// biblioteca(R, t, o): UNA BIBLIOTECA DE BUENOS AIRES hacia 1935, de noche: estanterías altas de madera oscura llenas de
// libros de lomos de colores (sin letras), una escalera de biblioteca, una mesa con lámpara verde de banquero, un cuaderno
// abierto, un tintero, un globo terráqueo, una ventana alta con la noche y una farola; o.flota 0–1: de las páginas del
// cuaderno sale, como un humo, una FLOTA DE VELAS ROJAS diminuta que crece y llena la habitación (juncos de humo rojo
// translúcido que navegan entre las estanterías). Cámara 'general': suelo 156, libre 40–250 (el escritor, en la mesa);
// cámara 'cerca': la mesa con el cuaderno de cerca y la flota saliendo, suelo 164.
export function biblioteca(R, t, o = {}) { return esqueleto(R, t, V_BIBLIO, o, 'sala'); }
const V_BIBLIO = { sala: { general: { col: ['#3a2a1e', '#1e1612'], geo: { suelo: 156, libre: [40, 250] } }, cerca: { col: ['#4a3424', '#2a1e14'], geo: { suelo: 164, libre: [40, 260] } } } };
export function bibliotecaDelante(R, t, o = {}) {}

// ── F · El barco inglés ───────────────────────────────────────────────────────────────────────────────────────
// barcoIngles(R, t, o): EL MARQUIS OF ELY, un mercante armado de la Compañía de las Indias (casco negro con la franja de
// portas pintada, tres palos, velas recogidas, la enseña roja de la Compañía con sus rayas), fondeado frente a Macao.
// o.encuadre:
//   'fondeado' (por omisión): de día: el barco grande a la derecha, la lancha con Glasspoole y siete marineros
//     (c_lancha) que se aparta del costado; al fondo, Macao: casas blancas y de colores en las colinas, una iglesia con su
//     fachada (sin letras), la fortaleza; juncos y sampanes. Cámara 'general': agua 130, libre 20–200; cámara 'cerca':
//     la cubierta del barco inglés junto a la borda, otra composición, suelo 150 (la tripulación mira hacia el mar).
//   'niebla': LA LANCHA EN LA NIEBLA: mar gris, niebla espesa en capas, la lancha sola en el centro; o.juncos 0–1: tres
//     juncos de velas rojas salen de la niebla y la rodean. agua 140.
// barcoInglesDelante(R, t, o): la borda en primer plano (cerca).
export function barcoIngles(R, t, o = {}) { return esqueleto(R, t, V_INGLES, o, 'fondeado'); }
const V_INGLES = { fondeado: { general: { col: ['#9ac8d8', '#2a7a8a'], geo: { suelo: 180, agua: 130, libre: [20, 200] } }, cerca: { col: ['#9ac8d8', '#4a3a2a'], geo: { suelo: 150, libre: [40, 260] } } },
  niebla: { general: { col: ['#c8d4d4', '#6a7a7a'], geo: { suelo: 180, agua: 140, libre: [40, 260] } } } };
export function barcoInglesDelante(R, t, o = {}) {}
// c_lancha(R, x, agua, t, o): LA LANCHA DE UN BARCO INGLÉS de remos, con o.remeros (0–8) chibis remando (los remos
// suben y bajan con t) y o.oficial (un chibi de pie en la popa); o.dir; o.escala (1 = 50 px de eslora). Devuelve
// { asientos: [[x, y]…], popa: [x, y] } para que la escena siente a los chibis.
export function c_lancha(R, x, agua, t, o = {}) { const s = o.escala ?? 1; R.poligono([[x - 25 * s, agua - 6 * s], [x + 25 * s, agua - 6 * s], [x + 20 * s, agua + 2], [x - 20 * s, agua + 2]], C.teca); return { asientos: [], popa: [x - 20 * s, agua - 6 * s] }; }

// ── G · La bahía de Lantau ─────────────────────────────────────────────────────────────────────────────────────
// lantau(R, t, o): LA BAHÍA DE TUNG CHUNG en la isla de Lantau, finales de 1809: una bahía cerrada por montañas altas y
// verdes (picos con jirones de nube que se arrastran), una playa con su aldea y, en la boca, la armada que la cierra. EL
// COMBATE SIEMPRE DE LEJOS: fogonazos, humo que se arrastra con el viento y columnas de agua que no aciertan a nadie.
// Usa c_junco (la flota de velas rojas), c_barcoImperial y c_barcoPortugues: los lejanos se pintan en un búfer aparte y
// se tiñen de bruma (de día) o de silueta (de noche). Cielo tramado con nubes de tres tonos a tres velocidades y gaviotas;
// agua con reflejos de las montañas y rizos que corren. o.encuadre:
//   'bahia' (por omisión), DE DÍA. o.fuego 0–1 (0 por omisión): cuántos cañones disparan desde la boca (fogonazos, humo y
//     columnas de agua entre los juncos, sin tocar a ninguno).
//     Cámara 'general': DESDE LA PLAYA DE DENTRO: al fondo el macizo de Lantau (el pico grande en x≈92, y≈28) que baja
//     hasta la orilla del fondo (y≈104) con la aldea (casas, templo, redes, barcas varadas y vecinos que pasan); a la
//     derecha el cabo (x 252–320, hasta y≈66) y entre los dos LA BOCA (x 222–252, horizonte 97) con la armada: juncos
//     imperiales y un bergantín portugués. Dentro, la flota apretada (juncos lejanos en agua 110–118, medianos en 128–140)
//     y un junco grande cerca a la derecha (x 262, agua 170). En primer plano, a la izquierda, LA PLAYA DE ARENA: suelo de
//     los chibis y 170, libre x 34–128 (más a la derecha ya es agua); un sampán varado en x≈14, cesta y cuerdas.
//     Cámara 'cerca': DESDE LA CUBIERTA DE UN JUNCO PIRATA dentro de la bahía, mirando a la boca: la borda de atrás (y
//     116–136, con su porta, el cañón en su cureña x 140–176, escudos de mimbre), la cubierta de tablas en perspectiva,
//     el palo en x≈250 con sus jarcias, barriles; por encima de la borda, dos juncos amigos (solo sus velas) y, en la boca
//     (x 128–205, horizonte 100), la armada con su humo y las columnas de agua. Suelo 152, libre 34–238.
//   'noche': LA HUIDA, noche oscura con viento. o.viento 0–1 (0,7 por omisión: las nubes corren, la espuma sube, las velas
//     se hinchan, el banderín flamea), o.salen 0–1 (0 por omisión: la flota entera sale en fila por la boca, sin luces,
//     siluetas negras sobre el mar algo más claro y sobre el reguero de la luna), o.fuego 0–1 (0,5 por omisión): los
//     enemigos disparan a ciegas, fogonazos aislados que caen lejos de la fila.
//     Cámara 'general': DESDE FUERA, mirando a la boca: los dos cabos oscuros (izquierda x 0–118, derecha x 214–320), la
//     bahía y sus montes al fondo, la luna entre nubes en (64, 36) con su reguero en el agua; la fila sale de la boca
//     (x≈178, y≈100) y viene hacia abajo a la izquierda (x≈40, y≈160), cada vez más grande; el bergantín en (204, 118) y
//     un junco imperial en (262, 132) disparan al aire. En primer plano, a la derecha, LAS ROCAS DEL CABO: suelo 168,
//     libre x 236–312 (un vigía imperial que mira a otro lado, por ejemplo).
//     Cámara 'cerca': LA POPA DE UN JUNCO: la cubierta alta con su barandilla calada (y 120–140), la caña del timón (de
//     x 120 a x 64, a la altura y 138, para la mano de quien gobierna), un farol apagado, la vela roja hinchada a la
//     izquierda, y LA VELETA GRANDE en su asta (x 206, de la cubierta a y 46): el brazo gira con o.veleta (ángulo en
//     radianes; por omisión se mece con el viento) y su banderín flamea. Detrás, la fila de juncos que sale y fogonazos
//     a lo lejos. Suelo 150, libre 30–250. r.veleta = { base, tope, punta } (la punta del brazo, donde se agarra Atom).
// Devuelve { encuadre, camara, suelo, libre, agua, hor, …, flota: [[x, agua, escala], …] (los juncos pirata pintados),
// enemigos: [[x, agua], …] }. lantauDelante(R, t, o) va DESPUÉS de los actores, con las mismas o.encuadre y o.camara.
export function lantau(R, t, o = {}) {
  const enc = o.encuadre === 'noche' ? 'noche' : 'bahia', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  if (enc === 'bahia') return cam === 'cerca' ? g_bahiaCerca(R, t, o) : g_bahiaGeneral(R, t, o);
  return cam === 'cerca' ? g_popaNoche(R, t, o) : g_bocaNoche(R, t, o);
}
const V_LANTAU = { bahia: { general: { col: ['#9ac8d8', '#2a6a4a'], geo: { suelo: 180, agua: 118, libre: [20, 270] } }, cerca: { col: ['#9ac8d8', '#7a5032'], geo: { suelo: 152, libre: [40, 260] } } },
  noche: { general: { col: ['#0e1430', '#1a2a4a'], geo: { suelo: 180, agua: 120, libre: [20, 270] } }, cerca: { col: ['#141a36', '#4a2e1a'], geo: { suelo: 150, libre: [40, 260] } } } };
// lantauDelante(R, t, o): lo que va POR DELANTE de los personajes, según o.encuadre y o.camara: en la bahía general, unas
// matas de juncia que se mecen en el borde izquierdo (x 0–14); en la cubierta de día, un cabo que cuelga a la izquierda
// (x < 26) y dos barriles en la esquina de abajo a la derecha (x ≥ 288); en la boca de noche, la espuma que salta en las
// rocas de delante (x ≥ 290); en la popa de noche, el canto de la borda de popa abajo (y ≥ 170) y un rollo de cabo en la
// esquina izquierda. Nada tapa la franja libre de cada encuadre por encima de su suelo.
export function lantauDelante(R, t, o = {}) {
  const enc = o.encuadre === 'noche' ? 'noche' : 'bahia', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  const vi = o.viento ?? (enc === 'noche' ? 0.7 : 0.25);
  if (enc === 'bahia' && cam === 'general') {
    for (let k = 0; k < 7; k++) { const x0 = 1 + k * 2, alto = 14 + ((k * 7) % 9), osc = Math.sin(t * 1.6 + k * 0.9) * (1.5 + vi * 2);
      for (let j = 0; j < alto; j++) { const u = j / alto, x = Math.round(x0 + osc * u * u), y = 180 - j; R.pset(x, y, u > 0.75 ? hex('#a8b860') : k % 2 ? hex('#4a6a2a') : hex('#62843a')); }
      R.pset(Math.round(x0 + osc), 180 - alto - 1, hex('#8a6a3a')); }
    return;
  }
  if (enc === 'bahia') {
    // el cabo que cuelga de la verga, con su vaivén, y los dos barriles de agua dulce
    const sw = Math.sin(t * 1.1) * 3;
    for (let y = 0; y < 180; y++) { const u = y / 180, x = Math.round(6 + u * 12 + Math.sin(u * Math.PI) * sw); R.pset(x, y, (y >> 1) % 2 ? hex('#b89a64') : hex('#8a7048')); R.pset(x + 1, y, hex('#5a4428')); }
    for (const [bx, by] of [[300, 168], [316, 176]]) g_barril(R, bx, by, 12, false);
    return;
  }
  if (cam === 'general') {
    // las salpicaduras de las olas contra las rocas de delante
    for (let k = 0; k < 3; k++) { const ciclo = 2.6 + k * 0.7, u = ((t + k * 1.3) % ciclo) / ciclo; if (u > 0.45) continue; const a = 1 - u / 0.45, bx = 296 + k * 9, by = 172;
      for (let i = 0; i < 10; i++) { const ang = -Math.PI / 2 + (h(i, k, 801) - 0.5) * 1.6, d = u * (8 + vi * 10) * (0.6 + h(i, k, 802)), x = Math.round(bx + Math.cos(ang) * d - vi * u * 8), y = Math.round(by + Math.sin(ang) * d + u * u * 10);
        if (h(i, k, 803) < a) R.pset(x, y, i % 3 ? hex('#a8b8d0') : hex('#e0e8f0')); } }
    return;
  }
  // la popa: el canto de la borda de abajo, de teca oscura con su ribete rojo, y un rollo de cabo
  for (let y = 170; y < 180; y++) for (let x = 0; x < 320; x++) { const c = y === 170 ? hex('#6a2a26') : y === 171 ? hex('#4a1c1a') : (h(x >> 3, y >> 1, 805) < 0.2 ? hex('#1e1612') : (x + (y >> 1) * 7) % 37 === 0 ? hex('#140e0c') : hex('#2a1e18')); R.pset(x, y, c); }
  g_rolloCabo(R, 22, 172, 12, true);
}
// ── H · La residencia del virrey ───────────────────────────────────────────────────────────────────────────────
// residencia(R, t, o): EL YAMEN DEL VIRREY en Cantón, 1810. o.encuadre:
//   'patio' (por omisión): el patio de piedra con la PUERTA ROJA grande (dos hojas con clavos dorados; o.abre 0–1 las
//     abre y entra la luz), columnas rojas, faroles colgados, leones de piedra, un árbol, guardias (los pone la escena).
//     Cámara 'general': suelo 154, la puerta en x 130–190, libre 30–270; cámara 'cerca': desde dentro, mirando a la
//     puerta abierta a contraluz, otra composición, suelo 160.
//   'salon': EL SALÓN DE AUDIENCIAS: el estrado con la mesa del virrey (el pincel, la piedra de tinta, el sello), el
//     biombo pintado detrás, columnas, alfombra, incensarios; la luz que entra por celosías. Cámara 'general': suelo
//     154, el estrado x 120–200 (su suelo en r.estrado = 140); cámara 'cerca': la mesa con el documento y los sellos
//     rojos de cerca (o.sellos 0–1, los sellos caen uno a uno), suelo 164.
// residenciaDelante(R, t, o): las columnas o la barandilla del estrado en primer plano.
export function residencia(R, t, o = {}) { return esqueleto(R, t, V_RESID, o, 'patio'); }
const V_RESID = { patio: { general: { col: ['#c8b8a0', '#8a8a88'], geo: { suelo: 154, puerta: [130, 190], libre: [30, 270] } }, cerca: { col: ['#f0d8a0', '#6a3a2a'], geo: { suelo: 160, libre: [40, 260] } } },
  salon: { general: { col: ['#6a2a2a', '#3a2418'], geo: { suelo: 154, estrado: 140, libre: [40, 260] } }, cerca: { col: ['#8a3a2a', '#3a2418'], geo: { suelo: 164, libre: [40, 260] } } } };
export function residenciaDelante(R, t, o = {}) {}

// ── I · Después: Fujian y Cantón ───────────────────────────────────────────────────────────────────────────────
// despues(R, t, o): LA VIDA EN TIERRA. o.encuadre:
//   'casa' (por omisión): UNA CASA TRANQUILA EN FUJIAN hacia 1815: patio con un árbol (un ciprés o un ficus), una
//     puerta redonda, tejados curvos, macetas, una jaula de pájaro, y el mar que se ve más allá del muro; o.hora 'dia' |
//     'atardecer'. Cámara 'general': suelo 154, libre 30–260; cámara 'cerca': la puerta de la casa con el mar detrás,
//     suelo 160.
//   'juego': LA CASA DE JUEGO DE CANTÓN hacia 1835, por dentro: mesas con tapete, fichas de madera, dados, cartas de
//     juego chinas (sin letras), faroles, humo, gente jugando (los pone la escena); al fondo, una mesa elevada donde se
//     cuentan las fichas. Cámara 'general': suelo 156; cámara 'cerca': la mesa del fondo, con su ábaco y sus fichas,
//     suelo 164.
//   'calle': UNA CALLE DE CANTÓN de noche, con faroles, tiendas y la fachada de la casa de juego, gente que pasa; suelo 152.
export function despues(R, t, o = {}) { return esqueleto(R, t, V_DESPUES, o, 'casa'); }
const V_DESPUES = { casa: { general: { col: ['#c8d8c8', '#8a7a6a'], geo: { suelo: 154, libre: [30, 260] } }, cerca: { col: ['#c8d8c8', '#6a4a3a'], geo: { suelo: 160, libre: [40, 260] } } },
  juego: { general: { col: ['#6a3a2a', '#2a1e14'], geo: { suelo: 156, libre: [40, 260] } }, cerca: { col: ['#7a4a2a', '#2a1e14'], geo: { suelo: 164, libre: [40, 260] } } },
  calle: { general: { col: ['#141a36', '#5a3a2a'], geo: { suelo: 152, libre: [30, 270] } } } };
export function despuesDelante(R, t, o = {}) {}

// ── Los barcos y las piezas ────────────────────────────────────────────────────────────────────────────────────
// c_junco(R, x, agua, t, o): UN JUNCO DE GUERRA PIRATA, el icono del episodio, de costado, para cualquier decorado y a
// cualquier escala (0,1–1,5). x es el centro del casco y agua la y de la línea de flotación. Se ve: el casco de teca a
// tracas que siguen el arrufo, con la cinta oscura, la regala con su luz y la obra viva encalada (blanca, con verdín en
// la flotación); la PROA CUADRADA lacada y LOS OJOS pintados a proa (blanco, pupila negra mirando adelante, aro rojo); la
// POPA ALTA Y CURVA con su toldilla (barandilla roja de balaustres), las ventanas enrejadas de la cámara del capitán
// (encendidas de noche), los dos cuernos de popa que se curvan hacia atrás con su filo dorado y EL TIMÓN grande y
// calado colgado detrás; las PORTAS con su tapa roja levantada y la boca del cañón; la caseta de techo curvo en el
// combés; TRES PALOS (trinquete inclinado a proa, mayor y mesana sobre la toldilla) con sus ligadas y VELAS DE ESTERA
// ROJAS EN ABANICO, armadas con LISTONES DE BAMBÚ (el filo claro de cada listón y su sombra debajo, cada paño abombado
// con luz y sombra, la trama de la estera, remiendos, la relinga oscura, las puntas de los listones que asoman y LAS
// ESCOTAS EN ABANICO que bajan a cubierta); el gallardete largo en el tope del mayor y LA BANDERA DE LA FLOTA en el asta
// de popa, que ondean; faroles rojos de papel en los cuernos y en el mayor. Vida: las velas respiran y la baluma tiembla,
// las banderas ondean, cabecea (o.cabecea), la espuma lame el casco y, entre las escalas 0,18 y 0,62, tripulantes
// pequeños (de 22 × escala px) van y vienen por cubierta y uno lleva el timón (o.gente false los quita; a escala ≥ 0,63 no
// salen: a esa escala la gente son los chibis de la escena).
// o.escala: 1 = 100 px de eslora (el casco de x − 57 a x + 48 con la proa a la derecha; cuernos, faroles y bandera de popa
//   hasta x − 66) y 100 de alto desde la flotación hasta el
//   pico de la vela mayor; o.dir (1: proa a la derecha); o.tipo 'guerra' (por omisión) | 'mercante' (velas de estera
//   parda, el casco más alto y panzudo, la franja verde, sin portas, fardos en cubierta) | 'pequeno' (de 0,74: dos palos y
//   tres portas por banda); o.bandera: el color de su flota, 'roja' (por omisión) | 'negra' | 'blanca' | 'verde' | 'azul' |
//   'amarilla' (o un color del lienzo); o.arria 0–1: la bandera de popa baja por el asta (0,5: a media asta; 1: arriada,
//   ya no se ve); o.velas 'llenas' (por omisión) | 'medias' | 'plegadas', u o.pliega 0–1 (las velas se pliegan LISTÓN A
//   LISTÓN, de arriba abajo, como una persiana: los paños se van amontonando sobre la botavara); o.luz 'dia' (por omisión)
//   | 'tarde' | 'atardecer' | 'anochecer' | 'noche' | 'niebla' | 'gris' (lo tiñe; de 'anochecer' y 'noche', faroles y
//   ventanas encendidos, o.faroles true/false para mandarlo); o.lejos 0–1 (lo funde con el color del mar lejano);
//   o.cabecea (true por omisión; false lo para, un número es su amplitud); o.inclina (radianes, escora fija); o.estela 0–1
//   (el bigote de proa y la estela); o.reflejo (el reflejo roto debajo); o.espuma (true por omisión); o.viento (1 o −1:
//   hacia dónde ondean las banderas en la pantalla; por omisión, hacia popa); o.fogonazos 0–1 (de lejos: destellos en
//   las portas y bocanadas de humo que crecen y se van con el viento; nunca nadie herido); o.gente; o.k (semilla).
// Devuelve, en píxeles del lienzo y ya con el cabeceo: { proa, popa, tope (el tope del mayor), centro, cubierta (la y de
// la cubierta en el centro), sueloEn(xPantalla) (la y de la cubierta en esa x: ahí se plantan los pies de los chibis),
// libre: [x0, x1] (el combés despejado, entre el mayor y el trinquete, para los chibis), popaAlta: [x, y] (el centro de
// la toldilla, donde manda Ching), timon: [x, y] (la caña), ojo, portas, escala }. Solo pset, linea, poligono, disco y
// halo (respeta R.recorte). La línea de la cubierta es la regala: el chibi se planta en sueloEn(x) y queda delante de las
// velas y de la caseta.
export function c_junco(R, x, agua, t, o = {}) {
  const tipo = ['mercante', 'pequeno', 'imperial'].includes(o.tipo) ? o.tipo : 'guerra';
  const oo = tipo === 'pequeno' ? { ...o, escala: (o.escala ?? 1) * 0.74 } : o;
  return j_barco(R, x, agua, t, oo, [-64, 54, -106, 6], (K) => j_juncoPinta(K, tipo));
}
// c_barcoImperial(R, x, agua, t, o): UN JUNCO DE GUERRA DE LA ARMADA QING, con la misma silueta y escala que c_junco
// para que se lean como rivales: el casco más oscuro con la banda de la borda pintada en franjas (blanca con marcas
// negras, roja y negra), las VELAS PARDAS de estera con sus listones, BANDERAS AMARILLAS TRIANGULARES con el borde dentado
// rojo en cada tope y en el asta de popa, ESCUDOS REDONDOS de mimbre colgados a lo largo de la borda (amarillos con el aro
// rojo y una cara de tigre insinuada con dos puntos), las portas con su tapa roja. Las mismas opciones (escala, dir,
// velas, pliega, luz, lejos, cabecea, estela, reflejo, fogonazos, arria, viento, gente…) y lo mismo devuelto que c_junco.
export function c_barcoImperial(R, x, agua, t, o = {}) {
  return j_barco(R, x, agua, t, o, [-64, 54, -106, 6], (K) => { const r = j_juncoPinta(K, 'imperial'); j_escudos(K); return r; });
}
// c_barcoPortugues(R, x, agua, t, o): UN BERGANTÍN PORTUGUÉS de Macao de 1809, de costado: el casco negro con la FRANJA
// CLARA de las portas (ocho portas negras con su boca), la regala de madera, el forro de cobre en la flotación con su
// cardenillo, las ventanas de popa con el marco dorado, la barandilla del alcázar; el bauprés con su botalón y DOS FOQUES;
// DOS PALOS con sus cofas, crucetas y obenques con flechastes, TRES VELAS CUADRADAS BLANCAS por palo (trinquete y mayor,
// gavias, juanetes) hinchadas por el viento con sus costuras y su sombra, la cangreja a popa; LA BANDERA de entonces,
// simplificada (blanca con el escudo azul y un punto de oro, sin letras) en el pico de la cangreja y un gallardete azul y
// blanco en el tope del mayor; marineros pequeños de lejos. Se distingue del junco de un vistazo: velas blancas y
// cuadradas, casco negro y franja clara. o.escala (1 = 80 px de eslora del casco; con el bauprés, de x − 42 a x + 60 y
// 92 de alto), o.dir, o.velas 'llenas' | 'recogidas' (aferradas en sus vergas), o.luz, o.lejos, o.cabecea, o.estela,
// o.reflejo, o.fogonazos 0–1, o.viento, o.gente. Devuelve { proa, popa, centro, tope, cubierta, sueloEn, portas,
// escala }.
export function c_barcoPortugues(R, x, agua, t, o = {}) {
  return j_barco(R, x, agua, t, o, [-50, 64, -96, 6], (K) => j_bergantinPinta(K));
}
// c_sampan(R, x, agua, t, o): UN SAMPÁN a escala de los chibis, de costado: el casco bajo de tablas curtidas con la
// popa más alta, la regala, la franja de brea en la flotación; EL TOLDO CURVO DE ESTERA (aros de bambú, la trama de la
// estera con luz arriba y sombra abajo, la boca oscura del lado de proa) y el toldillo corredizo detrás; una tinaja de
// agua y un cesto; EL REMO DE POPA (el yuloh) que se mueve solo: la caña sube y baja, la pala entra en el agua y deja
// ondas; su cabo a cubierta; o.farol (por omisión true): un farolillo rojo en su pértiga a proa, que se mece y de noche
// se enciende con su halo. o.escala (1 = 36 px de eslora, de x − 19 a x + 19 con la proa a la derecha: lo justo para
// dos o tres chibis), o.dir, o.luz, o.lejos, o.cabecea, o.reflejo, o.estela 0–1, o.rema (por omisión true: el remo se
// mueve; false, quieto). o.remero: a escala < 0,6, una figurita pequeña rema de pie en la popa; a escala mayor el
// remero es un chibi de la escena (R.actor en r.popa, mirando a proa, con o.sostiene: r.remo).
// Devuelve { popa: [x, y] (los pies del remero: x es el centro, el x de R.actor es popa[0] − 7), centro (un pasajero,
// delante del toldo), proa, remo: [x, y] (la caña, a la altura del pecho del chibi), sitios: [[x, y]…] (los tres
// sitios de pie, de popa a proa, a 12 px), sueloEn, escala }.
export function c_sampan(R, x, agua, t, o = {}) {
  return j_barco(R, x, agua, t, { ...o, cabecea: o.cabecea ?? 0.8 }, [-36, 22, -22, 6], (K) => j_sampanPinta(K));
}
// c_gagCS(R, x, y, t, o): LOS OBJETOS DE LOS GAGS, a escala de los chibis (o.escala para agrandarlos en un inserto), con
// o.tipo. x es el centro y y el suelo (donde se apoya), salvo donde se dice:
//   'abanico': un abanico plegable de papel pintado (paño crema con la rama de ciruelo en tinta, flores rosas, el filo
//     rojo, los pliegues en luz y sombra, las varillas de bambú y el clavillo dorado); (x, y) es el CLAVILLO (donde lo
//     coge la mano); o.abre 0–1 (cerrado: un palito; abierto: 150°), o.angulo (radianes, hacia dónde apunta; −π/2 arriba,
//     por omisión), o.cierra 0–1 (el golpe: se cierra de golpe y deja líneas de movimiento). Devuelve { pivote, punta }.
//   'persiana': una persiana de bambú en su ventana con marco lacado (por el hueco, el cielo y el mar con una vela roja
//     lejana, que se mueven): las tablillas con sus nudos y los cordeles, el rollo arriba y el cordón con su borla;
//     o.baja 0–1 (0 recogida arriba, 1 bajada del todo). Ocupa x − 17…x + 17, y − 42…y. Devuelve { cordon: [x, y] (la
//     borla, para la mano), borde (la y de la tablilla de abajo) }.
//   'sello': el sello de piedra de jade con el león tallado en el mango y la tinta roja en la cara; o.estampa 0–1 (baja,
//     estampa a 0,5 y sube: deja LA MARCA roja cuadrada con su greca blanca, sin letras, en (x, y)); o.alto (px sobre el
//     suelo, para llevarlo pegado a la mano: o.pegado true no deja marca nueva). Devuelve { mango: [x, y] }.
//   'pase': un papel de arroz con trazos de pincel en columnas (sin caracteres legibles) y el sello rojo; 16 × 20 px.
//   'abaco': el ábaco grande de madera (54 × 34 px) con nueve varillas, dos cuentas arriba y cinco abajo; o.cuentas: array
//     de 0–1 por varilla (las cuentas de abajo que suben hasta la barra); o.vuelan 0–1: las cuentas salen volando en
//     parábola, girando. Devuelve { centro, varillas: [x…] }.
//   'veleta': la veleta de un junco: el asta (34 px) con su pomo dorado y el banderín de tela roja y amarilla en su
//     bastidor, que ondea; o.angulo (radianes: el giro alrededor del asta; de canto se acorta y cambia de lado; por
//     omisión se mece con t). Devuelve { asta: [x, y] (el tope), punta }.
//   'catalejo': de latón, con sus tres tramos y sus aros, el brillo de la lente; (x, y) es EL CENTRO; o.angulo, o.dir,
//     o.extiende 0–1. Devuelve { ocular, objetivo }.
//   'gallina': una gallina blanca y parda (cresta roja, pico amarillo); o.dir, o.anda (las patas y el cabeceo), o.picotea
//     (baja la cabeza al suelo a ratos), o.sentada (echada, sin patas: para encima de una cabeza). Devuelve { cabeza }.
//   'jaula': la jaula de bambú (24 × 18 px) con dos gallinas dentro que se mueven y picotean, y el asa arriba.
//   'te': la bandeja lacada con la tetera de barro y dos tazas de porcelana azul y blanca, y el vapor que sube. Devuelve
//     { tetera }.
//   'moneda': una moneda de plata con su agujero cuadrado, el canto, el relieve y el destello; (x, y) es EL CENTRO;
//     o.gira (true: gira sobre sí misma con t; o un número 0–1, la fase), o.escala.
export function c_gagCS(R, x, y, t, o = {}) {
  const e = o.escala ?? 1, tipo = o.tipo ?? 'moneda', X = Math.round(x), Y = Math.round(y);
  const ps = (px, py, c) => R.pset(Math.round(px), Math.round(py), c);
  const caja = (x0, y0, x1, y1, c) => { for (let yy = Math.round(y0); yy <= Math.round(y1); yy++) for (let xx = Math.round(x0); xx <= Math.round(x1); xx++) R.pset(xx, yy, c); };
  const k = hex, oro = [k('#8a5a1e'), k('#d8a838'), k('#f4d878')], roj = [k('#5a1214'), k('#b02a24'), k('#e05a3a')], bam = [k('#6a5430'), k('#a88a50'), k('#c8a868'), k('#ecd49a')];
  const sombra = (cx, cy, rx) => { for (let i = -rx; i <= rx; i++) { const q = 1 - (i / rx) ** 2; for (let j = 0; j <= 1; j++) if (q > 0.3 * j && j_umbral(Math.round(cx + i), cy + j) < 0.55 * q) R.pset(Math.round(cx + i), cy + j, j_mezcla(R.pget(Math.round(cx + i), cy + j), k('#000000'), 0.35)); } };
  if (tipo === 'abanico') { const r = 14 * e, A = 0.12 + 2.5 * j_01(o.abre ?? 1) * (1 - j_01(o.cierra ?? 0)), a0 = (o.angulo ?? -Math.PI / 2) - A / 2, nv = 12;
    const papel = [k('#c8b898'), k('#e8dcbe'), k('#f6eeda')], tinta = k('#3a2a24'), flor = k('#e888a0');
    for (let rr = 1; rr <= r; rr += 0.5) for (let a = a0; a <= a0 + A; a += 0.45 / rr) { const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr, sec = Math.floor((a - a0) / (A / nv)), fr = (a - a0) / (A / nv) - sec;
      let c;
      if (rr < r * 0.38) { c = fr < 0.3 ? bam[2] : null; if (!c) continue; }
      else { c = sec % 2 ? papel[1] : papel[2]; if (fr < 0.12) c = papel[0];
        if (rr > r - 2.2) c = rr > r - 1 ? roj[0] : roj[1];
        else if (A > 1) { const u = (a - a0) / A, ramo = 0.55 + Math.sin(u * 5.5) * 0.14; if (Math.abs(rr / r - ramo) < 0.05 && u > 0.12 && u < 0.85) c = tinta; else if (h(Math.floor(px), Math.floor(py), 7) > 0.85 && Math.abs(rr / r - ramo) < 0.14 && Math.abs(rr / r - ramo) > 0.05) c = flor; } }
      ps(px, py, c); }
    for (const a of [a0, a0 + A]) R.linea(x, y, x + Math.cos(a) * r, y + Math.sin(a) * r, bam[0]);
    R.pset(X, Y, oro[2]); R.pset(X + 1, Y, oro[0]);
    const ci = j_01(o.cierra ?? 0); if (ci > 0.4 && ci < 1) for (let l = 0; l < 3; l++) { const a = a0 + A + 0.3 + l * 0.25, r0 = r * 0.6, r1 = r * (1.1 + l * 0.12); R.linea(x + Math.cos(a) * r0, y + Math.sin(a) * r0, x + Math.cos(a) * r1, y + Math.sin(a) * r1, (xx, yy) => ((xx + yy) % 2 ? k('#ffffff') : null)); }
    return { pivote: [X, Y], punta: [Math.round(x + Math.cos(a0 + A / 2) * r), Math.round(y + Math.sin(a0 + A / 2) * r)] };
  }
  if (tipo === 'persiana') { const x0 = X - 17, x1 = X + 17, y0 = Y - 42, hx0 = x0 + 3, hx1 = x1 - 3, hy0 = y0 + 3, hy1 = Y - 3, baja = j_01(o.baja ?? 0);
    // el hueco: el cielo tramado con una nube, el mar que brilla y una vela roja lejana que pasa
    for (let yy = hy0; yy <= hy1; yy++) for (let xx = hx0; xx <= hx1; xx++) { const v = (yy - hy0) / (hy1 - hy0); let c;
      if (v < 0.62) { c = j_umbral(xx, yy) < v * 1.3 ? k('#a8d0e4') : k('#6aa4d0'); const nx = ((xx - hx0 + t * 3) % 40 + 40) % 40; if (Math.abs(yy - hy0 - 7) < 2 && nx > 8 && nx < 19) c = yy < hy0 + 6 ? k('#ffffff') : k('#d8e6f0'); }
      else { c = (yy + Math.floor(xx / 5 + t * 2)) % 3 ? k('#2a7a8a') : k('#4a9aa8'); if (h(xx, yy, Math.floor(t * 3)) > 0.93) c = k('#cfeeee'); }
      R.pset(xx, yy, c); }
    { const vx = hx0 + ((t * 2) % 34), vy = hy0 + 0.62 * (hy1 - hy0); for (let j = 0; j < 5; j++) for (let i = 0; i < 4 - j * 0.4; i++) if (vx + i <= hx1) R.pset(Math.round(vx + i), Math.round(vy - 1 - j), roj[1]); if (vx <= hx1) R.pset(Math.round(vx), Math.round(vy), k('#3a2a20')); }
    // el marco lacado con sus vetas y el alféizar
    for (let yy = y0; yy <= Y; yy++) for (let xx = x0; xx <= x1; xx++) { if (xx >= hx0 && xx <= hx1 && yy >= hy0 && yy <= hy1) continue; const borde = xx === x0 || xx === x1 || yy === y0 || yy === Y;
      R.pset(xx, yy, borde ? roj[0] : (yy === y0 + 1 || xx === x0 + 1) ? roj[2] : h(xx >> 1, yy, 3) > 0.85 ? roj[0] : roj[1]); }
    caja(x0 - 2, Y - 1, x1 + 2, Y, k('#4a2a1a')); caja(x0 - 2, Y - 2, x1 + 2, Y - 2, k('#7a4a2a'));
    // la persiana: las tablillas de bambú con sus nudos, los cordeles, la tablilla de abajo y el rollo de arriba
    const yb = Math.round(hy0 + 2 + baja * (hy1 - hy0 - 2)), rollo = Math.round(2 + (1 - baja) * 3);
    for (let yy = hy0 + rollo; yy <= yb; yy++) for (let xx = hx0 - 1; xx <= hx1 + 1; xx++) { const f = (yy - hy0) % 2; let c = f ? bam[2] : bam[1]; if (h(xx >> 2, yy, 4) > 0.82) c = bam[0]; if (!f && (xx + yy * 3) % 9 === 0) c = bam[0]; R.pset(xx, yy, c); }
    for (const cx of [hx0 + 5, hx1 - 5]) for (let yy = hy0; yy <= yb + 1; yy++) R.pset(cx, yy, k('#4a3020'));
    caja(hx0 - 1, yb, hx1 + 1, yb + 1, bam[0]); caja(hx0 - 1, yb, hx1 + 1, yb, bam[3]);
    for (let yy = hy0 - 1; yy < hy0 + rollo; yy++) for (let xx = hx0 - 2; xx <= hx1 + 2; xx++) R.pset(xx, yy, yy === hy0 - 1 ? bam[3] : (yy - hy0) % 2 ? bam[1] : bam[2]);
    const by = Math.round(hy0 + 14 + (1 - baja) * 10 + Math.sin(t * 2) * 0.6);
    R.linea(hx1 + 1, hy0, hx1 + 1, by, k('#4a3020'));
    for (let j = 0; j < 4; j++) for (let i = -1; i <= 1; i++) if (Math.abs(i) <= j * 0.5) R.pset(hx1 + 1 + i, by + 1 + j, j === 3 ? roj[0] : roj[1]);
    R.pset(hx1 + 1, by, oro[1]);
    return { cordon: [hx1 + 1, by + 2], borde: yb };
  }
  if (tipo === 'sello') { const es = j_01(o.estampa ?? 0), alto = o.alto ?? (es < 0.5 ? (1 - es / 0.5) * 12 : ((es - 0.5) / 0.5) * 12), marca = !o.pegado && es >= 0.5;
    const jade = [k('#1e5a40'), k('#2e7a56'), k('#4aa07a'), k('#8ad0a8')];
    if (marca) { for (let j = -3; j <= 2; j++) for (let i = -3; i <= 2; i++) { const b = i === -3 || i === 2 || j === -3 || j === 2, g = (i === -1 && j < 1) || (j === -1 && i > -2) || (i === 1 && j === 0);
      R.pset(X + i, Y - 1 + j, b ? roj[1] : g ? k('#f4ead8') : roj[1]); } R.pset(X - 2, Y - 3, roj[2]); }
    if (alto > 2) sombra(x, Y, 3);
    const by = Math.round(Y - alto);
    for (let j = 0; j < 8; j++) for (let i = -3; i <= 3; i++) R.pset(X + i, by - j, j === 0 ? roj[1] : i === -3 ? jade[0] : i === 3 ? jade[1] : (h(X + i, by - j, 5) > 0.8 ? jade[3] : jade[2]));
    for (const [i, j, c] of [[-2, 8, 1], [-1, 8, 2], [0, 8, 2], [1, 8, 2], [2, 8, 1], [-2, 9, 1], [-1, 9, 3], [0, 9, 2], [1, 9, 2], [2, 9, 0], [-1, 10, 2], [0, 10, 3], [1, 11, 1], [2, 10, 1], [-2, 10, 0]]) R.pset(X + i, by - j, jade[c]);
    R.pset(X + 1, by - 10, k('#141414'));
    return { mango: [X, by - 10] };
  }
  if (tipo === 'pase') { const papel = [k('#c8b890'), k('#e8dcbc'), k('#f4ecd8')], tinta = k('#2a2420');
    sombra(x, Y, 9);
    for (let j = 0; j < 20; j++) for (let i = -8; i <= 7; i++) { let c = h(X + i, j, 8) > 0.86 ? papel[1] : papel[2]; if (i === 7 || j === 0) c = papel[0]; R.pset(X + i, Y - 1 - j, c); }
    for (let col = 0; col < 4; col++) { const cx = X + 4 - col * 3; let yy = Y - 18; while (yy < Y - 4 - (col === 3 ? 6 : 0)) { const n = 1 + Math.floor(h(col, yy, 9) * 3); for (let q = 0; q < n; q++) R.pset(cx + (h(col, yy + q, 10) > 0.6 ? 1 : 0), yy + q, tinta); if (h(col, yy, 11) > 0.5) R.pset(cx - 1, yy + 1, tinta); yy += n + 1 + (h(col, yy, 12) > 0.7 ? 1 : 0); } }
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) R.pset(X - 7 + i, Y - 6 + j, (i === 1 && j > 0 && j < 3) || (j === 1 && i === 2) ? papel[2] : roj[1]);
    return {};
  }
  if (tipo === 'abaco') { const x0 = X - 27, x1 = X + 27, y0 = Y - 34, yv = Y - 22, cu = o.cuentas ?? [], vu = j_01(o.vuelan ?? 0);
    const md = [k('#2a160c'), k('#5a3420'), k('#7a4a2a'), k('#a8703e')], cuenta = [k('#3a120c'), k('#7a2a1a'), k('#b0502e'), k('#e8906a')];
    sombra(x, Y, 28);
    caja(x0 + 2, y0 + 3, x1 - 2, Y - 3, k('#3a2418'));
    for (let yy = y0 + 3; yy <= Y - 3; yy++) for (let xx = x0 + 3; xx <= x1 - 3; xx++) if (h(xx >> 2, yy, 13) > 0.8) R.pset(xx, yy, k('#2a1810'));
    const varillas = []; for (let i = 0; i < 9; i++) { const vx = x0 + 5 + Math.round(i * 5.5); varillas.push(vx); R.linea(vx, y0 + 3, vx, Y - 3, k('#c8b490')); }
    for (const [ya, yb] of [[y0, y0 + 2], [Y - 2, Y], [yv - 1, yv]]) for (let yy = ya; yy <= yb; yy++) for (let xx = x0; xx <= x1; xx++) R.pset(xx, yy, yy === ya ? md[3] : yy === yb ? md[0] : (h(xx >> 1, yy, 14) > 0.75 ? md[1] : md[2]));
    for (const xx0 of [x0, x1 - 2]) for (let yy = y0; yy <= Y; yy++) for (let xx = xx0; xx <= xx0 + 2; xx++) R.pset(xx, yy, xx === xx0 ? md[3] : xx === xx0 + 2 ? md[0] : md[2]);
    caja(x0 + 1, Y + 1, x0 + 3, Y + 1, md[0]); caja(x1 - 3, Y + 1, x1 - 1, Y + 1, md[0]);
    const bola = (bx, by, gira = 0) => { const g = Math.round(gira) % 2; for (let j = -1; j <= 1; j++) for (let i = -2; i <= 2; i++) { if (Math.abs(i) === 2 && j !== 0) continue; R.pset(Math.round(bx + i), Math.round(by + j), j === -1 ? cuenta[g ? 2 : 3] : j === 1 ? cuenta[0] : (i < 0) !== !!g ? cuenta[2] : cuenta[1]); } };
    varillas.forEach((vx, i) => { const n = Math.round(j_01(cu[i] ?? 0) * 5);
      const sitios = [[vx, y0 + 4], [vx, y0 + 7]];
      for (let b = 0; b < n; b++) sitios.push([vx, yv + 2 + b * 3]);
      for (let b = 0; b < 5 - n; b++) sitios.push([vx, Y - 4 - b * 3]);
      sitios.forEach(([bx, by], b) => { const sale = h(i, b, 15) * 0.5, u = j_01((vu - sale) / 0.5);
        if (u <= 0) return bola(bx, by);
        const vx2 = (h(i, b, 16) - 0.5) * 120, vy2 = -40 - h(i, b, 17) * 50; bola(bx + vx2 * u, by + vy2 * u + 140 * u * u, t * 12 + b); }); });
    return { centro: [X, Y - 17], varillas };
  }
  if (tipo === 'veleta') { const top = Y - 34, ang = o.angulo ?? Math.sin(t * 0.9) * 0.5, cA = Math.cos(ang), L = 15 * cA, sg = Math.sign(L) || 1;
    for (let yy = top; yy <= Y; yy++) { R.pset(X, yy, k('#5a3a24')); R.pset(X + 1, yy, k('#8a6038')); }
    R.pset(X, top - 1, oro[1]); R.pset(X + 1, top - 1, oro[2]); R.pset(X, top - 2, oro[0]); R.pset(X + 1, top - 2, oro[1]);
    R.linea(X, top + 1, X + L, top + 1, k('#3a2414'));
    const larg = Math.abs(L);
    for (let i = 0; i <= larg + 8; i++) { const u = i / (larg + 8), ond = Math.sin(t * 6 - i * 0.5) * u * 1.6, alto = Math.round(7 * (1 - u * 0.5));
      for (let j = 0; j < alto; j++) { if (u > 0.82 && Math.abs(j - alto / 2) < 1.2) continue; R.pset(Math.round(X + sg * i), Math.round(top + 2 + j + ond), j < 2 ? k('#f0c020') : j === alto - 1 ? roj[0] : (ond > 0.4 ? roj[2] : roj[1])); } }
    return { asta: [X, top], punta: [Math.round(X + sg * (larg + 8)), top + 4] };
  }
  if (tipo === 'catalejo') { const d = o.dir ?? 1, a = o.angulo ?? 0, ex = 0.55 + 0.45 * j_01(o.extiende ?? 1), L = 24 * e * ex, ca = Math.cos(a) * d, sa = Math.sin(a);
    const la = [k('#5a3a14'), k('#a8742a'), k('#d8a840'), k('#f8e090')], pt = (u, v) => [x + d * (Math.cos(a) * u - sa * v), y + sa * u + Math.cos(a) * v];
    for (let u = -L / 2; u <= L / 2; u += 0.5) { const f = (u + L / 2) / L, r = f < 0.3 ? 1.2 : f < 0.62 ? 1.8 : 2.4, aro = Math.abs(f - 0.3) < 0.03 || Math.abs(f - 0.62) < 0.03 || f > 0.96 || f < 0.03;
      for (let v = -r; v <= r; v += 0.5) { const [px, py] = pt(u, v); ps(px, py, aro ? la[0] : v < -r * 0.4 ? la[3] : v > r * 0.4 ? la[1] : la[2]); } }
    const ob = pt(L / 2 + 0.5, 0); if (Math.sin(t * 3) > 0.6) ps(ob[0], ob[1] - 1, k('#ffffff'));
    return { ocular: pt(-L / 2, 0).map(Math.round), objetivo: ob.map(Math.round) };
  }
  if (tipo === 'gallina' || tipo === 'jaula') {
    const gallina = (gx, gy, gd, anda, pic, sentada, sem) => { const fase = t * 5 + sem, paso = anda ? Math.floor(fase) % 2 : 0, bob = anda ? Math.abs(Math.sin(fase * Math.PI / 2)) * 0.8 : 0;
      const baja = pic && ((t * 0.7 + sem * 0.3) % 1) < 0.25, by = Math.round(gy - (sentada ? 2 : 4) - bob), cb = [k('#f4f0e6'), k('#d0c8b6'), k('#8a5a2a'), k('#b07a40')];
      if (!sentada) for (const [lx, lp] of [[-1, paso], [1, 1 - paso]]) { R.pset(gx + lx * gd, gy - 1 - lp, k('#d8a030')); R.pset(gx + lx * gd, gy - 2, k('#d8a030')); R.pset(gx + lx * gd + gd, gy - lp * 0, k('#c89020')); }
      for (let j = -3; j <= 2; j++) for (let i = -4; i <= 3; i++) { const dd = (i / 4.2) ** 2 + (j / 3.2) ** 2; if (dd > 1) continue; let c = j > 0.8 ? cb[1] : cb[0];
        if (i <= 0 && i >= -3 && j >= -1 && j <= 1) c = (i + j) % 2 ? cb[2] : cb[3]; R.pset(gx + i * gd, by + j, c); }
      for (const [i, j, c] of [[-5, -3, 2], [-5, -2, 3], [-4, -4, 2], [-6, -4, 3], [-5, -4, 0]]) R.pset(gx + i * gd, by + j, cb[c]);
      const hx = gx + (baja ? 5 : 3) * gd, hy = baja ? gy - 2 : by - 4;
      if (!baja) { R.pset(gx + 2 * gd, by - 3, cb[0]); R.pset(gx + 3 * gd, by - 2, cb[0]); }
      for (const [i, j, c] of [[0, 0, cb[0]], [1, 0, cb[0]], [0, -1, cb[0]], [1, -1, cb[0]], [0, -2, roj[1]], [1, -2, roj[2]], [-1, -1, roj[1]], [2, 0, k('#f0b020')], [2, 1, k('#d89018')], [1, 1, roj[1]], [1, -1, k('#141414')]]) R.pset(hx + i * gd, hy + j, c);
      return [hx, hy - 2]; };
    if (tipo === 'gallina') { const cab = gallina(X, Y, o.dir ?? 1, o.anda, o.picotea, o.sentada, 0); if (!o.sentada) sombra(x, Y, 5); return { cabeza: cab }; }
    // la jaula: la base, las dos gallinas, los barrotes de bambú con nudos, el techo curvo y el asa
    const x0 = X - 12, x1 = X + 12, y0 = Y - 16; sombra(x, Y, 13);
    for (let yy = y0; yy <= Y; yy++) for (let xx = x0; xx <= x1; xx++) if (yy > y0 + 1) R.pset(xx, yy, j_mezcla(R.pget(xx, yy), k('#1a1008'), 0.45));
    for (let xx = x0 + 3; xx < x1 - 2; xx += 3) if (h(xx, Math.floor(t * 2), 18) > 0.6) R.pset(xx, Y - 2, k('#e8d090'));
    gallina(X - 5, Y - 2, 1, false, true, false, 0.3); gallina(X + 6, Y - 2, -1, false, true, false, 1.7);
    for (let xx = x0; xx <= x1; xx += 2) for (let yy = y0 + 1; yy <= Y - 2; yy++) R.pset(xx, yy, (yy - y0) % 6 === 0 ? bam[0] : xx % 4 ? bam[2] : bam[1]);
    for (let xx = x0 - 1; xx <= x1 + 1; xx++) { const u = (xx - X) / 13, ty = Math.round(y0 - 2 + u * u * 2); R.pset(xx, ty, bam[3]); R.pset(xx, ty + 1, bam[1]); }
    caja(x0 - 1, Y - 1, x1 + 1, Y, bam[0]); caja(x0 - 1, Y - 1, x1 + 1, Y - 1, bam[2]);
    for (let a = 0; a <= Math.PI; a += 0.2) R.pset(Math.round(X + Math.cos(a) * 3), Math.round(y0 - 3 - Math.sin(a) * 3), bam[1]);
    return { centro: [X, Y - 8] };
  }
  if (tipo === 'te') { const bd = [k('#5a1214'), k('#a8282a'), k('#d04a3a')], barro = [k('#3a2018'), k('#6a3a28'), k('#9a5a3a'), k('#c88a60')], porc = [k('#b8c0c8'), k('#f0f2f4'), k('#2a4aa8')];
    sombra(x, Y, 12);
    for (let i = -12; i <= 12; i++) { const w = Math.abs(i) > 10 ? 0 : 1; R.pset(X + i, Y - 1, bd[0]); R.pset(X + i, Y - 2, w ? bd[1] : bd[0]); R.pset(X + i, Y - 3, Math.abs(i) < 11 ? bd[2] : bd[0]); }
    const tx = X - 4;
    for (let j = 0; j < 7; j++) for (let i = -4; i <= 4; i++) { const dd = (i / 4.5) ** 2 + ((j - 3) / 3.6) ** 2; if (dd > 1) continue; R.pset(tx + i, Y - 4 - j, i > 1 ? barro[1] : j > 4 && i < -1 ? barro[3] : barro[2]); }
    for (const [i, j] of [[5, 2], [6, 3], [7, 4], [8, 5]]) R.pset(tx + i, Y - 4 - j, barro[1]);
    for (const [i, j] of [[-5, 2], [-6, 3], [-6, 4], [-5, 5]]) R.pset(tx + i, Y - 4 - j, barro[0]);
    R.pset(tx, Y - 11, barro[3]); R.pset(tx - 1, Y - 11, barro[2]); R.pset(tx + 1, Y - 11, barro[1]); R.pset(tx, Y - 12, barro[0]);
    for (const cx of [X + 4, X + 9]) { for (let i = -2; i <= 2; i++) { R.pset(cx + i, Y - 4, porc[Math.abs(i) === 2 ? 0 : 1]); R.pset(cx + i, Y - 6, porc[1]); } for (let i = -1; i <= 1; i++) R.pset(cx + i, Y - 5, porc[2]); R.pset(cx - 2, Y - 5, porc[0]); R.pset(cx + 2, Y - 5, porc[0]); R.pset(cx, Y - 7, k('#8a5a2a')); }
    // el vapor que sube del pico y de las tazas, tramado y mecido
    for (const [vx, vy, sem] of [[tx + 8, Y - 10, 0], [X + 4, Y - 8, 1], [X + 9, Y - 8, 2]]) for (let q = 0; q < 10; q++) { const u = ((t * 0.5 + q / 10 + sem * 0.3) % 1), yy = vy - u * 14, xx = vx + Math.sin(u * 6 + t * 2 + sem) * (1 + u * 2);
      if (j_umbral(Math.round(xx), Math.round(yy)) < 0.9 - u) R.pset(Math.round(xx), Math.round(yy), u < 0.4 ? k('#ffffff') : k('#e0e6ea')); }
    return { tetera: [tx, Y - 6] };
  }
  // 'moneda': la plata con su agujero cuadrado, que gira y destella
  const r = 5 * e, fase = o.gira === true ? t * 3.2 : typeof o.gira === 'number' ? o.gira * Math.PI * 2 : 0, ancho = Math.abs(Math.cos(fase)), cara = Math.cos(fase) >= 0;
  const pl = [k('#3a4450'), k('#7a8894'), k('#b8c4cc'), k('#eef2f6')];
  for (let j = -r; j <= r; j += 0.5) for (let i = -r; i <= r; i += 0.5) { const d = Math.hypot(i, j); if (d > r) continue; const ix = i * Math.max(0.12, ancho);
    if (Math.abs(i) < r * 0.2 && Math.abs(j) < r * 0.2 && ancho > 0.3) continue;
    let c = d > r - 1 ? pl[1] : (i + j < -r * 0.4 ? pl[3] : i + j > r * 0.5 ? pl[1] : pl[2]);
    if (d > r * 0.45 && d < r * 0.62 && ancho > 0.5 && (Math.abs(i) < 0.6 || Math.abs(j) < 0.6)) c = cara ? pl[1] : pl[3];
    if (Math.abs(i) < r * 0.28 && Math.abs(j) < r * 0.28 && ancho > 0.3) c = pl[0];
    ps(x + ix, y + j, c); }
  if (ancho < 0.35) for (let j = -r; j <= r; j += 0.5) ps(x, y + j, pl[2]);
  const brillo = (Math.sin(t * 2.5) + 1) / 2; if (brillo > 0.75) { const bx = X - Math.round(r * 0.4 * ancho), by = Math.round(y - r * 0.5); R.pset(bx, by, k('#ffffff')); if (brillo > 0.9) { R.pset(bx - 1, by, k('#ffffff')); R.pset(bx + 1, by, k('#ffffff')); R.pset(bx, by - 1, k('#ffffff')); R.pset(bx, by + 1, k('#ffffff')); } }
  return { centro: [X, Y] };
}

// la trama de Bayer 4 × 4 y la mezcla de dos colores (a = 0 el primero, 1 el segundo), copias de las de sj-comun.js
const J_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const j_umbral = (x, y) => J_BAYER[((y & 3) << 2) | (x & 3)];

function j_mezcla(c1, c2, a) {
  const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0;
}

const j_01 = (u) => (u > 1 ? 1 : u < 0 ? 0 : u);

// interpola una polilínea [[x, y], …] ordenada en x
function j_pol(Pp, x) {
  if (x <= Pp[0][0]) return Pp[0][1];
  for (let i = 1; i < Pp.length; i++) if (x <= Pp[i][0]) { const [a, b] = Pp[i - 1], [c, d] = Pp[i]; return b + (d - b) * (x - a) / (c - a); }
  return Pp[Pp.length - 1][1];
}

// las luces de los barcos: el tinte que les da la luz del decorado, el color del mar lejano con el que se funden
// (o.lejos), la espuma (esp, br), el humo de los cañones y si es de noche (faroles y ventanas encendidos)
const J_LUZ = {
  dia: { tinte: null, lejos: '#9cc4c8', esp: '#e4f2ee', br: '#ffffff', humo: ['#7e8084', '#b0b2b0', '#e6e6e0'], noche: false },
  tarde: { tinte: ['#e0a060', 0.1], lejos: '#b8c0b0', esp: '#f0ece0', br: '#fffef0', humo: ['#8a847e', '#bab2a8', '#e6dccc'], noche: false },
  atardecer: { tinte: ['#e8844c', 0.2], lejos: '#c88a7a', esp: '#f0caa4', br: '#fff0c8', humo: ['#6a4a50', '#9a7068', '#d09c80'], noche: false },
  anochecer: { tinte: ['#3a2a5a', 0.32], lejos: '#5a4672', esp: '#c8a0b2', br: '#f0d0d4', humo: ['#2a2238', '#463a52', '#6a5a70'], noche: true },
  noche: { tinte: ['#141c44', 0.5], lejos: '#24365a', esp: '#8698c0', br: '#dce6f6', humo: ['#1c2234', '#2e3448', '#4a5066'], noche: true },
  niebla: { tinte: ['#c8d4d4', 0.24], lejos: '#c4d0d0', esp: '#eef2f0', br: '#ffffff', humo: ['#9aa0a0', '#bcc4c4', '#e4eaea'], noche: false },
  gris: { tinte: ['#7a8a90', 0.2], lejos: '#8a9aa0', esp: '#d8e0e0', br: '#f4f8f8', humo: ['#6a7074', '#9aa0a4', '#cdd2d4'], noche: false },
};

const j_pals = new Map();

function j_pal(luz) {
  let p = j_pals.get(luz);
  if (!p) { const L = J_LUZ[luz]; p = { ...L, lejos: hex(L.lejos), esp: hex(L.esp), br: hex(L.br), humo: L.humo.map(hex), tc: L.tinte ? hex(L.tinte[0]) : 0, ta: L.tinte ? L.tinte[1] : 0 }; j_pals.set(luz, p); }
  return p;
}

// tn(c): el color de un objeto con la luz y la lejanía (con caché por luz y lejanía redondeada)
const j_tns = new Map();

function j_tinte(luz, lejos) {
  const q = Math.round(lejos * 20) / 20, clave = luz + q;
  let f = j_tns.get(clave);
  if (!f) { const Pl = j_pal(luz), m = new Map();
    f = (c) => { let v = m.get(c); if (v === undefined) { v = Pl.ta ? j_mezcla(c, Pl.tc, Pl.ta) : c; if (q > 0) v = j_mezcla(v, Pl.lejos, q * 0.58); m.set(c, v); } return v; };
    j_tns.set(clave, f); }
  return f;
}

// el búfer de trabajo de los barcos (uno por lienzo): el barco se pinta ahí y se copia con su reflejo
const j_tmps = new WeakMap();

function j_tmp(R) { let b = j_tmps.get(R); if (!b) { b = R.nuevo(); j_tmps.set(R, b); } return b; }

// j_barco: prepara la transformación del barco (escala, dirección, cabeceo), le da a pinta(K) un búfer limpio donde
// pintar en unidades del barco (dx a proa, dy hacia arriba negativo; 0 la flotación), lo copia al lienzo cortando lo que
// queda bajo el agua y añade el reflejo, la sombra y la espuma de la flotación, la estela y los fogonazos. caja: [dx0,
// dx1, dy0, dy1] el recuadro del barco en sus unidades.
function j_barco(R, x, agua, t, o, caja, pinta) {
  const s = Math.max(0.05, o.escala ?? 1), dir = (o.dir ?? 1) < 0 ? -1 : 1, luz = J_LUZ[o.luz] ? o.luz : 'dia', Pl = j_pal(luz), lejos = j_01(o.lejos ?? 0);
  const tn = j_tinte(luz, lejos), k = o.k ?? (((Math.round(x * 7.3) % 97) + 97) % 97);
  const amp = o.cabecea === false ? 0 : typeof o.cabecea === 'number' ? o.cabecea : 1, m = Math.sin(t * 1.25 + k) * amp;
  const yw = agua + m * 0.9 * Math.max(0.6, s), th = (0.018 * m + (o.inclina ?? 0)) * dir, cs = Math.cos(th), sn = Math.sin(th);
  const P = (dx, dy) => { const u = dx * dir; return [x + s * (u * cs + dy * sn), yw + s * (-u * sn + dy * cs)]; };
  const ps = (dx, dy, c) => { const u = dx * dir; R.pset(Math.round(x + s * (u * cs + dy * sn)), Math.round(yw + s * (-u * sn + dy * cs)), c); };
  const ln = (a, b, c) => { const p = P(a[0], a[1]), q = P(b[0], b[1]); R.linea(p[0], p[1], q[0], q[1], c); };
  const st = Math.min(0.7, 0.6 / s);
  const esq = [P(caja[0], caja[2]), P(caja[1], caja[2]), P(caja[0], caja[3]), P(caja[1], caja[3])];
  const bx0 = Math.max(0, Math.floor(Math.min(...esq.map((p) => p[0]))) - 3), bx1 = Math.min(319, Math.ceil(Math.max(...esq.map((p) => p[0]))) + 3);
  const by0 = Math.max(0, Math.floor(Math.min(...esq.map((p) => p[1]))) - 3), by1 = Math.min(179, Math.ceil(Math.max(...esq.map((p) => p[1]))) + 3);
  const T = j_tmp(R);
  if (bx1 < bx0 || by1 < by0) return { escala: s, proa: [x, agua], popa: [x, agua], centro: [x, agua], tope: [x, agua], cubierta: agua, sueloEn: () => agua, portas: [] };
  for (let y = by0; y <= by1; y++) T.fill(0, y * 320 + bx0, y * 320 + bx1 + 1);
  const K = { R, P, ps, ln, s, dir, st, tn, Pl, t, k, x, yw, agua, o, lejos, noche: o.faroles ?? Pl.noche, viento: o.viento ? Math.sign(o.viento) : -dir };
  const prev = R.usar(T);
  const info = pinta(K) || {};
  R.usar(prev);
  // la copia: lo que queda bajo el agua no se ve
  const corte = Math.min(by1, Math.round(agua));
  for (let y = by0; y <= corte; y++) { const f = y * 320; for (let xx = bx0; xx <= bx1; xx++) { const c = T[f + xx]; if (c) R.pset(xx, y, c); } }
  // el reflejo, roto por las olas y tramado
  if (o.reflejo) { const ya = Math.round(agua) + 1, alto = Math.min(46, Math.max(4, 50 * s));
    for (let y = ya; y <= Math.min(179, ya + alto); y++) { const dd = y - ya, sy = ya - 2 - Math.round(dd * 1.1), fade = 1 - dd / alto; if (sy < by0) break;
      if ((y + Math.floor(t * 4)) % 5 === 0 && dd > 2) continue;
      const ofs = Math.round(Math.sin(y * 0.9 + t * 3.1) * (0.6 + dd * 0.05) + Math.sin(y * 0.37 - t * 1.7) * 0.8);
      for (let xx = bx0; xx <= bx1; xx++) { const sx = xx - ofs; if (sx < bx0 || sx > bx1) continue; const c = T[sy * 320 + sx]; if (!c || j_umbral(xx, y) > 0.3 + fade * 0.6) continue; R.pset(xx, y, j_mezcla(R.pget(xx, y), c, 0.4 * fade + 0.1)); } } }
  // la flotación: la sombra en el agua pegada al casco y la espuma que lo lame
  const ya = Math.round(agua);
  if (info.flot && o.espuma !== false) { const [d0, d1] = info.flot, osc = hex('#0c1420'), n = Math.max(1, Math.round(3 * s));
    for (let dx = d0; dx <= d1; dx += 0.6 / s) { const X = Math.round(P(dx, 0)[0]);
      for (let j = 1; j <= n; j++) R.pset(X, ya + j, j_mezcla(R.pget(X, ya + j), osc, 0.4 - (j - 1) / n * 0.28));
      if (h(X, Math.floor(t * 6), 860 + k) < 0.42) R.pset(X, ya + (h(X, 3, Math.floor(t * 5)) > 0.75 ? 1 : 0), h(X, 1, Math.floor(t * 5)) > 0.5 ? Pl.esp : Pl.br); } }
  // la estela: el bigote de proa y las dos franjas de espuma que se abren detrás
  const est = o.estela === true ? 1 : j_01(o.estela ?? 0);
  if (est > 0 && info.flot) { const [d0, d1] = info.flot, pr = P(d1, 0), pp = P(d0, 0);
    for (let i = 0; i < 14 * s * est + 3; i++) { const a = h(i, Math.floor(t * 8), 870 + k), u = i / (14 * s * est + 3); R.pset(Math.round(pr[0] - dir * i * 1.2 + (a - 0.5) * 2), Math.round(ya - (1 - u) * 2.5 * s * est + a), a > 0.5 ? Pl.esp : Pl.br); }
    const Lw = 80 * s * est + 6;
    for (let i = 0; i < Lw; i++) { const u = i / Lw, xw = Math.round(pp[0] - dir * i), ab = 1 + u * 7 * s;
      for (const sg of [-1, 1]) { const yy = ya + 1 + Math.round(sg * ab * 0.35 + ab * 0.35 + Math.sin(i * 0.5 + t * 3) * 0.6); if (h(Math.floor((i + t * 12) / 2), sg + 2, 871 + k) > 0.3 + u * 0.55) R.pset(xw, yy, u < 0.3 ? Pl.br : Pl.esp); }
      if (u < 0.5 && h(i, Math.floor(t * 7), 872 + k) > 0.6) R.pset(xw, ya + 1 + Math.round(h(i, 5, Math.floor(t * 7)) * ab * 0.7), Pl.esp); } }
  // lo que pasa en el agua (la pala del remo del sampán)
  if (info.despues) info.despues();
  // los fogonazos, siempre de lejos: el destello en la porta y la bocanada de humo que crece y se va con el viento
  const fog = j_01(o.fogonazos ?? 0);
  if (fog > 0 && info.portas && info.portas.length) j_fogonazos(R, t, info.portas, s, fog, Pl, k, K.viento);
  return { ...info, escala: s };
}

// los fogonazos de un barco: cada porta dispara en su ciclo (con fog, más portas); destello tramado con sus rayos y
// una bocanada de humo de tres tonos que crece, sube y se va con el viento
function j_fogonazos(R, t, portas, s, fog, Pl, k, viento) {
  const H = Pl.humo, fl = [hex('#a8401a'), hex('#ff9a3a'), hex('#ffe08a'), hex('#fffbe8')];
  portas.forEach(([px, py], i) => {
    if (h(i, 0, 880 + k) > fog * 1.15) return;
    const per = 2.6 + h(i, 1, 881 + k) * 1.6, u = ((t + h(i, 2, 882 + k) * per) % per + per) % per;
    // el humo de este disparo (y la cola del anterior)
    for (const age of [u, u + per]) { if (age > 3.4) continue; const a = age / 3.4, r = (1.2 + age * 2.6) * Math.max(0.5, s) + 0.8;
      const cx = px + viento * age * 4.5 * Math.max(0.5, s) + Math.sin(age * 2 + i) * 0.8, cy = py - age * 3 * Math.max(0.5, s) - 1, dens = 0.95 - a * 0.85;
      for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let xx = Math.floor(cx - r); xx <= cx + r; xx++) { const d = Math.hypot(xx - cx, (y - cy) * 1.15) / r; if (d > 1) continue;
        const bul = d + h(xx, y, 883 + i) * 0.25; if (j_umbral(xx, y) > dens * (1.1 - bul * 0.6)) continue;
        R.pset(xx, y, (y - cy) < -r * 0.35 + (xx - cx) * 0.2 ? H[2] : bul > 0.85 ? H[0] : H[1]); } }
    if (u < 0.16) { const e = Math.sin(u / 0.16 * Math.PI), rr = (3 + 7 * e) * Math.max(0.45, s) + 1.5;
      R.halo(px, py, rr, fl, 1 + e * 0.5);
      for (let r = 0; r < 6; r++) { const an = r * Math.PI / 3 + 0.4, l = (3 + 9 * e) * Math.max(0.45, s); R.linea(px, py, px + Math.cos(an) * l, py + Math.sin(an) * l * 0.7, (xx, yy) => ((xx + yy) % 2 ? fl[3] : null)); } }
  });
}

// j_juncoPinta: el junco en el búfer de trabajo (lo usan c_junco y c_barcoImperial); tipo 'guerra' | 'mercante' |
// 'pequeno' | 'imperial'
function j_juncoPinta(K, tipo) {
  const { R, P, ps, ln, s, dir, st, tn, t, k, o, noche, viento } = K;
  const imp = tipo === 'imperial', merc = tipo === 'mercante', peq = tipo === 'pequeno', guerra = !merc;
  const T4 = (a) => a.map((q) => tn(hex(q)));
  // la madera del casco: [junta, sombra, base, luz, brillo]
  const Hd = T4(imp ? ['#1e140c', '#3a2618', '#56381f', '#7a5232', '#a07450'] : merc ? ['#2a1a0e', '#5a3c22', '#80583a', '#a87e54', '#c8a070'] : ['#24160c', '#4a2e1a', '#6e4630', '#94643e', '#bc8a5a']);
  const cal = T4(['#e2dac4', '#c4baa0', '#8a8a6a', '#4a6a3a']), oro = T4(['#8a5a1e', '#d8a838', '#f4d878']), roj = T4(['#5a1214', '#a8282a', '#d04a3a']);
  const negro = T4(['#141016', '#2a2428', '#4a4248']), blanco = T4(['#c8c0aa', '#ece6d4']), verde = T4(['#1e4a3e', '#2e6a56']);
  const V = merc ? T4(['#3a2a18', '#5a4430', '#7a6040', '#9a7c52', '#bea06e']) : imp ? T4(['#2e2014', '#4e3622', '#6e5034', '#8e6c48', '#b08c62']) : T4(['#4a1410', '#7a2018', '#a42e22', '#b8382a', '#d86a4a']);
  const BAT = T4(['#6a5430', '#c8a868', '#ecd49a']), cuerda = tn(hex('#2a2018')), ventana = tn(hex('#22160e'));
  const luzF = hex('#ffe08a'), luzF2 = hex('#f0a040');
  const chico = s < 0.3, medio = s >= 0.45;
  const SH = merc ? [[-58, -33], [-50, -31], [-37, -30.5], [-32, -27.5], [-24, -20.5], [-10, -18.2], [12, -17.8], [30, -18.8], [42, -21.5], [48, -23.5]]
    : [[-58, -34.5], [-51, -32], [-38, -31], [-33, -28], [-25, -19.5], [-12, -16], [12, -15.5], [30, -16.5], [42, -19], [48, -21]];
  const sheer = (dx) => j_pol(SH, dx);
  const popa = (dy) => (dy >= 0 ? -42 + dy * 1.6 : -42 - 15 * Math.pow(Math.min(1, -dy / 34), 1.35));
  // la línea de arriba de las tracas: sigue la borda y, en la popa, sube poco (encima, el costado lacado de la toldilla)
  const tR = (dx) => (dx < -25 ? sheer(-25) + 4.6 - (-25 - dx) * 0.2 : sheer(dx) + 4.6);
  const proa = (dy) => (dy >= 0 ? 37 - dy * 2 : 37 + 11 * Math.min(1, -dy / (merc ? 23.5 : 21)));
  // EL TIMÓN, detrás del codaste: la pala grande calada con sus rombos, la mecha que sube a la toldilla
  for (let dy = -16; dy <= 4; dy += st) for (let dx = -50.5; dx <= -43; dx += st) { const borde = -50.5 + (dy < -10 ? (-10 - dy) * 0.6 : 0) + (dy > 1 ? (dy - 1) * 1.2 : 0); if (dx < borde) continue;
    const hue = medio && Math.abs((((dx * 0.8 + dy * 0.45) % 2.6) + 2.6) % 2.6 - 1.3) + Math.abs((((dy * 0.8 - dx * 0.45) % 2.6) + 2.6) % 2.6 - 1.3) < 0.75 && dx > borde + 1.1 && dy > -14 && dx < -44.4;
    ps(dx, dy, hue ? Hd[0] : dx < borde + 0.8 || dy < -15.3 ? Hd[0] : dx > -44.2 ? Hd[3] : (Math.floor(dy * 1.3) % 4 === 0 ? Hd[1] : Hd[2])); }
  ln([-44.2, -16], [-45.5, -33], Hd[0]); ln([-43.4, -16], [-44.7, -33], Hd[3]);
  // LOS CUERNOS DE POPA: dos maderos que suben y se curvan hacia atrás, rojos con el filo dorado (el de atrás, en sombra)
  for (const [off, c0, c1] of [[2.4, roj[0], oro[0]], [0, roj[1], oro[1]]]) for (let a = 0; a <= 1; a += st / 18) { const cx = -53 + off - 8 * a - 2 * a * a, cy = -32 - 14 * a + 6 * a * a * a;
    for (let w = -1; w <= 1; w += st) ps(cx + w, cy, w > 0.4 ? c1 : c0); if (a > 0.95) ps(cx - 1.4, cy + 0.6, c1); }
  // EL CASCO, fila a fila: la proa cuadrada, la regala, la banda pintada, las tracas que siguen el arrufo con sus
  // juntas y topes, la cinta, la obra viva encalada con verdín en la flotación; las puntas, en sombra
  for (let dy = -35; dy <= 3.5; dy += st) {
    const x0 = popa(dy), x1 = proa(dy);
    for (let dx = x0; dx <= x1; dx += st) {
      const tp = sheer(dx); if (dy < tp) continue;
      const rel = dy - tp, yi = Math.floor(dy), xi = Math.floor(dx), e = Math.min(dx - x0, x1 - dx);
      let c;
      if (dx > x1 - 2.8 && dy < -1.2) c = dx > x1 - 0.8 ? Hd[0] : rel < 1.1 ? oro[1] : (Math.floor(dy * 0.8) % 5 === 0 ? oro[0] : (dx > x1 - 1.6 ? roj[0] : roj[1]));
      else if (dx < x0 + 2.4 && dy < -5) c = dx < x0 + 0.8 ? Hd[0] : (Math.floor(dy) % 6 === 0 ? oro[1] : roj[dy < -20 ? 1 : 0]);
      else if (rel < 1.1) c = rel < 0.55 ? Hd[4] : Hd[3];
      else if (rel < 4.6) {
        if (imp) { c = rel < 2.3 ? (Math.floor(dx * 0.5) % 2 === 0 && rel > 1.5 ? negro[1] : blanco[1]) : rel < 3.4 ? roj[1] : negro[0]; }
        else if (merc) { c = rel < 1.6 || rel > 4.1 ? blanco[0] : (Math.floor(dx) % 7 === 0 ? verde[0] : verde[1]); }
        else { c = rel < 1.6 || rel > 4 ? roj[1] : (medio && Math.abs(((dx % 6) + 6) % 6 - 3) < 0.7 && Math.abs(rel - 2.8) < 0.7 ? oro[1] : (rel < 2.1 ? negro[2] : negro[1])); }
      } else if (dy > -3) { c = yi % 2 ? cal[1] : cal[0]; if (h(xi >> 1, yi, 50 + k) > 0.86) c = cal[2]; if (dy > -1 && h(xi, yi, 51 + k) > 0.45) c = cal[3]; if (dy < -2.4) c = Hd[0]; }
      else if (dx < -25 && dy < tR(dx) - 0.3) { // EL COSTADO DE LA TOLDILLA: tablones verticales lacados con su moldura dorada
        const pr = tR(dx) - dy; c = pr < 1 || rel < 5.4 ? oro[pr < 0.5 || rel < 4.9 ? 0 : 1] : (Math.floor((dx + 60) / 1.6) % 2 ? roj[1] : roj[0]); if (h(Math.floor(dx), Math.floor(dy * 0.5), 53 + k) > 0.9 && c === roj[1]) c = roj[2]; }
      else { const rr = dy - tR(dx), si = Math.floor(rr / 2.6), fr = rr / 2.6 - si;
        c = fr < 0.22 ? Hd[3] : fr > 0.8 ? Hd[0] : (h(Math.floor((dx + si * 5) / 3), si, 52 + k) > 0.78 ? Hd[1] : Hd[2]);
        if (si === 1 || si === 4) c = fr < 0.25 ? Hd[3] : fr > 0.7 ? Hd[0] : Hd[1];
        if (fr > 0.22 && fr < 0.8 && Math.abs((((dx + si * 13.7) % 11) + 11) % 11) < st * 1.1) c = Hd[0];
        if (si === 0 && fr < 0.5) c = c === Hd[2] ? Hd[3] : c; }
      if (e < 3 && c !== Hd[0] && dy >= -1.2) c = Hd[1];
      ps(dx, dy, c);
    }
  }
  // LAS VENTANAS DE LA CÁMARA en la popa alta: marco dorado, celosía en cruz, de noche la luz que tiembla
  if (!chico) for (const wx of [-49, -44.5, -40]) for (let dy = -28.4; dy <= -23; dy += st) for (let dx = wx - 1.7; dx <= wx + 1.7; dx += st) {
    const borde = Math.abs(dx - wx) > 1.2 || dy < -27.9 || dy > -23.5, cruz = Math.abs(dx - wx) < 0.35 || Math.abs(dy + 25.7) < 0.35;
    ps(dx, dy, borde ? oro[1] : cruz ? oro[0] : noche ? (Math.sin(t * 5 + wx + dy) > -0.6 ? luzF : luzF2) : ventana); }
  else if (noche) ps(-44, -26, luzF);
  // LOS OJOS de proa: aro rojo, el blanco y la pupila negra que mira adelante, con su brillo
  { const ex = 34.5, ey = merc ? -12 : -10.6, r = chico ? 3.4 : 2.9;
    for (let j = -r; j <= r; j += st) for (let i = -r * 1.25; i <= r * 1.25; i += st) { const d = Math.hypot(i / 1.25, j); if (d > r) continue;
      const pd = Math.hypot(i - 0.7, j); let c = d > r - 0.75 ? roj[1] : pd < r * 0.42 ? negro[0] : blanco[1];
      if (medio && Math.abs(i - 0.2) < 0.4 && Math.abs(j + 0.6) < 0.4) c = blanco[1]; if (d > r - 0.75 && j < -r * 0.5) c = oro[1]; ps(ex + i, ey + j, c); } }
  // LAS PORTAS: el hueco, la boca del cañón y la tapa roja levantada (de lejos, un punto)
  const portas = [];
  if (guerra) { const n = peq ? 3 : 6, py = -8.8;
    for (let i = 0; i < n; i++) { const px = -24 + i * (52 / (n - 1)); portas.push(P(px, py).map(Math.round));
      if (chico) { ps(px, py, negro[0]); continue; }
      for (let a = -1.4; a <= 1.4; a += st) for (let b = -1.3; b <= 1.3; b += st) { const r = Math.hypot(a, b); ps(px + a, py + b, r < 0.75 ? negro[0] : r < 1.2 && medio ? oro[0] : negro[1]); }
      for (let a = -1.6; a <= 1.6; a += st) for (let b = -3.6; b <= -1.8; b += st) ps(px + a - (b + 1.8) * 0.4, py + b, b < -3.2 ? roj[0] : a > 0.8 ? roj[2] : roj[1]); } }
  // LA TOLDILLA: la barandilla roja de balaustres con el pasamanos dorado
  if (s >= 0.3) { for (let dx = -55; dx <= -33; dx += 2.2) ln([dx, sheer(dx) - 0.2], [dx, sheer(dx) - 3.2], roj[medio ? 1 : 0]);
    for (let dx = -55; dx <= -33; dx += st) { ps(dx, sheer(dx) - 3.4, oro[1]); if (medio) ps(dx, sheer(dx) - 2.8, roj[0]); } }
  // LA CASETA del combés: tablas, una puerta de celosía y el tejadillo curvo con las puntas hacia arriba
  { const c0 = -22, c1 = -10.5, techo = merc ? -27 : -25.5;
    for (let dx = c0; dx <= c1; dx += st) { const base = sheer(dx); for (let dy = techo + 1.5; dy < base; dy += st) { let c = Math.floor((dx - c0) / 1.8) % 2 ? Hd[2] : Hd[3];
      if (Math.abs(dx - (c0 + c1) / 2) < 1.8 && dy > techo + 2.6) c = Math.abs(dx - (c0 + c1) / 2) > 1.3 || dy < techo + 3 ? oro[0] : ((Math.floor(dx * 1.4) + Math.floor(dy * 1.4)) % 2 ? Hd[0] : (noche ? luzF2 : Hd[1]));
      if (dy > base - 1) c = Hd[1]; ps(dx, dy, c); } }
    for (let dx = c0 - 2.4; dx <= c1 + 2.4; dx += st) { const u = (dx - c0 + 2.4) / (c1 - c0 + 4.8), alza = Math.pow(Math.abs(u - 0.5) * 2, 4) * 2.2;
      for (let dy = techo - alza - 0.3; dy <= techo + 1.6 - alza * 0.3; dy += st) ps(dx, dy, dy < techo - alza + 0.4 ? negro[2] : (Math.floor(dx * 1.2) % 2 ? negro[1] : negro[0])); } }
  // LOS FARDOS del mercante en cubierta
  if (merc && !chico) for (const [fx, fr] of [[8, 2.6], [13.5, 3], [19, 2.4], [24, 2.8]]) { const b = sheer(fx); for (let j = -fr; j <= fr; j += st) for (let i = -fr; i <= fr; i += st) if (i * i + j * j < fr * fr) ps(fx + i, b - fr + j, Math.abs(i) < 0.4 ? cuerda : j < -fr * 0.3 ? cal[0] : cal[1]); }
  // LOS PALOS: el mayor, el trinquete inclinado a proa y la mesana sobre la toldilla, con sus ligadas de cuerda
  const PALOS = peq ? [{ mx: -2, pie: -15.5, top: -90, ra: 0 }, { mx: 31, pie: -16.5, top: -70, ra: 0.1 }]
    : [{ mx: -2, pie: -16, top: -92, ra: 0 }, { mx: 31, pie: -16.5, top: -72, ra: 0.1 }, { mx: -40, pie: -31, top: -66, ra: -0.04 }];
  const xm = (p, dy) => p.mx + p.ra * (p.pie - dy);
  for (const p of PALOS) for (let dy = p.top; dy <= p.pie; dy += st) { const cx = xm(p, dy); for (let w = -1; w <= 1; w += st) ps(cx + w, dy, Math.floor(dy) % 9 === 0 && medio ? cuerda : w > 0.35 ? Hd[4] : w < -0.4 ? Hd[0] : Hd[2]); }
  // LAS VELAS: de estera en abanico con sus listones; la mesana, el mayor y por delante el trinquete
  const pl = o.pliega != null ? j_01(o.pliega) : o.velas === 'plegadas' ? 1 : o.velas === 'medias' ? 0.5 : 0;
  const VELAS = peq ? [[0, -88, -27, 44, 8, 1], [1, -68, -25, 30, 6, 2]] : [[2, -63, -36, 21, 5, 3], [0, -88, -27, 46, 9, 1], [1, -69, -25, 31, 7, 2]];
  const escotas = [];
  for (const [pi, top, foot, W, N, ki] of VELAS) {
    const p = PALOS[pi], H = foot - top, Np = Math.max(1, Math.round(N * (1 - pl * 0.9))), nb = N - Np, bh = nb * 1.25, Hv = Math.max(H / N, (H - bh) * (Np / N)), t2 = foot - bh - Hv;
    const luffX = (yy) => xm(p, yy) + 0.2 * W, ancho = (u) => W * (0.55 + 0.45 * Math.sin(Math.PI * (0.2 + 0.65 * u)));
    const Le = (u) => { const yl = t2 + u * Hv; return [luffX(yl) - ancho(u) + Math.sin(t * 2.2 + u * 5 + ki) * 0.6 * u, t2 + u * Hv * 1.12 - 0.18 * Hv]; };
    const du = st / (Hv * 1.25);
    for (let u = 0; u <= 1; u += du) { const yl = t2 + u * Hv, xl = luffX(yl), [xe, ye] = Le(u), len = Math.hypot(xe - xl, ye - yl), dv = st / len * 0.9;
      const pu = u * Np, pj = Math.floor(pu), fr = pu - pj, frPx = fr * (Hv / Np) * s, resp = Math.sin(t * 1.7 + pj + ki) * 0.25, salta = Math.ceil(2.6 / ((Hv / Np) * s)), conL = pj > 0 && pj % salta === 0;
      for (let v = 0; v <= 1; v += dv) { const dx = xl + (xe - xl) * v, dy = yl + (ye - yl) * v + Math.sin(v * Math.PI) * (0.5 + resp) * (fr > 0.2 ? 1 : 0);
        let c;
        if (frPx < 0.95 && conL) c = salta > 1 ? V[4] : BAT[1]; else if (frPx < 1.9 && conL && salta === 1) c = V[0];
        else { c = fr < 0.42 ? V[4] : fr < 0.75 ? V[3] : V[2]; if (v > 0.85) c = c === V[4] ? V[3] : V[2];
          if ((c === V[3] || c === V[4]) && (Math.floor(dx * 1.4) + pj) % 4 === 0) c = c === V[4] ? V[3] : V[2];
          if (medio && h(Math.floor(v * 5), pj, 60 + ki + k) > 0.93 && fr > 0.3 && fr < 0.85 && v > 0.25 && v < 0.8) c = merc ? V[1] : (pj % 2 ? T4(['#8a5a3a'])[0] : V[1]); }
        if (v * len * s > len * s - 1 || v * len * s < 0.9) c = V[0];
        ps(dx, dy, c); }
      if (frPx < 0.95 && conL && medio) { ps(xe - 0.6, ye, BAT[2]); ps(xe - 1.4, ye - 0.15, BAT[1]); if (pj > Np / 2) escotas.push(P(xe - 1.4, ye)); } }
    // la verga y la botavara de bambú, más gruesas; el haz de listones plegados sobre la botavara
    const v0 = [luffX(t2) + 1.5, t2], v1 = Le(0), b0 = [luffX(t2 + Hv) + 1.5, t2 + Hv], b1 = Le(1);
    ln(v0, [v1[0] - 2, v1[1] - 0.2], BAT[0]); ln([v0[0], v0[1] - 0.6], [v1[0] - 2, v1[1] - 0.8], BAT[2]);
    for (let j = 0; j <= nb; j++) { const yo = j * 1.25; ln([b0[0], b0[1] + yo], [b1[0] - 1.5, b1[1] + yo], j === nb ? BAT[0] : BAT[1]); if (j < nb) ln([b0[0] - 0.5, b0[1] + yo + 0.65], [b1[0] - 1, b1[1] + yo + 0.65], j % 2 ? V[1] : V[2]); }
    // la driza del tope a la verga
    ln([xm(p, p.top), p.top + 1], [luffX(t2) - 2, t2], cuerda);
    if (pi === 0 && !chico) for (const e of escotas.slice(-4)) { const q = P(-30, sheer(-30) - 1); R.linea(e[0], e[1], q[0], q[1], cuerda); }
    escotas.length = 0;
  }
  // el estay del trinquete a la proa
  if (!chico) { const f = PALOS[1]; ln([xm(f, f.top + 2), f.top + 2], [46, sheer(46) - 0.5], cuerda); }
  // LAS BANDERAS: el gallardete del mayor y la bandera de la flota en el asta de popa (las imperiales, triángulos
  // amarillos con el borde dentado rojo en cada tope)
  const col = { roja: C.bRoja, negra: C.bNegra, blanca: C.bBlanca, verde: C.bVerde, azul: C.bAzul, amarilla: C.bAmarilla };
  const cb = imp ? C.imperial : typeof o.bandera === 'number' ? o.bandera : col[o.bandera] ?? C.bRoja, cB = tn(cb), cBs = tn(j_mezcla(cb, hex('#000000'), 0.35)), cBl = tn(j_mezcla(cb, hex('#ffffff'), 0.3));
  const ribete = tn(cb === C.bBlanca ? C.bRoja : cb === C.bNegra ? C.bBlanca : hex('#f0e6c8'));
  const sx = viento * dir;   // hacia dónde va la tela, en unidades del barco
  const tela = (ax, ay, L, Hh, pinta) => { for (let i = 0; i <= L; i += st) for (let j = 0; j <= Hh; j += st) { const u = i / L, on = Math.sin(t * 6 - i * 0.5 + k) * u * 1.6;
    const c = pinta(u, j / Hh, i, on); if (c) ps(ax + sx * i, ay + j + on, c); } };
  for (let pi = 0; pi < PALOS.length; pi++) { const p = PALOS[pi], tx = xm(p, p.top), ty = p.top;
    if (imp) tela(tx, ty, pi === 0 ? 13 : 9, pi === 0 ? 8 : 6, (u, v, i, on) => { const lim = 1 - u; if (Math.abs(v - 0.5) * 2 > lim) return 0; const bord = Math.abs(v - 0.5) * 2 > lim - 0.28 || u < 0.08; return bord ? (Math.floor(i * 0.8) % 2 ? roj[1] : 0) : on > 0.3 ? cBl : on < -0.3 ? cBs : cB; });
    else if (pi === 0) tela(tx, ty, 20, 3, (u, v, i, on) => (Math.abs(v - 0.5) * 2 > 1 - u * 0.85 ? 0 : on > 0.3 ? cBl : v > 0.6 ? cBs : cB));
    else if (pi === 1 && !chico) tela(tx, ty, 8, 1.6, (u, v) => (u > 0.9 && v > 0.5 ? 0 : cBs)); }
  // la bandera de la flota en el asta de popa, que se arría con o.arria
  const arr = j_01(o.arria ?? 0), asx = -57.5, asT = -55, asB = -34;
  ln([asx, asB], [asx, asT], Hd[0]); if (medio) ps(asx, asT - 0.8, oro[1]);
  if (arr < 0.98) { const fy = asT + (asB - asT - 9) * arr;
    tela(asx, fy, 14, 9, (u, v, i, on) => { if (imp) { const lim = 1 - u; if (Math.abs(v - 0.5) * 2 > lim) return 0; return Math.abs(v - 0.5) * 2 > lim - 0.25 ? (Math.floor(i * 0.8) % 2 ? roj[1] : 0) : on > 0.3 ? cBl : cB; }
      if (u > 0.93 || v < 0.1 || v > 0.9) return ribete; return on > 0.35 ? cBl : on < -0.35 ? cBs : cB; }); }
  // LOS FAROLES de papel rojo: en las puntas de los cuernos y en el mayor; de noche, encendidos con su halo
  const farol = (dx, dy) => { const fx = dx + Math.sin(t * 1.8 + dx) * 0.4, top = dy;
    ln([dx, top - 2.5], [fx, top], cuerda);
    if (noche && !chico) { const p = P(fx, top + 2); R.halo(p[0], p[1], 5 * s + 2.5, [hex('#5a2a20'), hex('#a8502a'), hex('#e09040')], 0.9); }
    for (let j = 0; j <= 4; j += st) for (let i = -1.5; i <= 1.5; i += st) { const w = 1.5 * Math.sin((j + 0.5) / 5 * Math.PI); if (Math.abs(i) > w) continue;
      ps(fx + i, top + j, j < 0.6 || j > 3.6 ? oro[0] : noche ? (Math.sin(t * 7 + dx) > -0.5 ? luzF : luzF2) : (i > 0.5 ? roj[2] : Math.floor(j * 1.2) % 2 ? roj[1] : roj[0])); } };
  if (!chico || noche) { farol(-63, -38.5); farol(-60.6, -37.5); farol(xm(PALOS[0], -48) + 1.6, -46); }
  // GENTE PEQUEÑA en cubierta (solo de lejos): van y vienen por el combés y uno lleva la caña en la toldilla
  if ((o.gente ?? true) && s >= 0.18 && s <= 0.62 && K.lejos < 0.9) { const piel = tn(hex('#d8a878')), pelo = tn(hex('#1a1414')), ropas = T4(['#2a2e48', '#7a2a22', '#3a3a3a', '#8a6a3a', '#2a4a5a']), som = tn(hex('#c8b070'));
    const figura = (fx, base, i, alt = 22) => { const paso = Math.floor(t * 4 + i) % 2;
      for (let j = 0; j < alt; j += st) { const f = j / alt; let w, c;
        if (f < 0.32) { w = paso && j < alt * 0.15 ? 1.4 : 2.2; c = ropas[(i + 2) % 5]; }
        else if (f < 0.7) { w = 2.8; c = ropas[i % 5]; } else if (f < 0.9) { w = 2; c = piel; } else { w = i % 3 === 0 ? 3.6 : 2.2; c = i % 3 === 0 ? som : pelo; }
        for (let a = -w; a <= w; a += st) if (!(f < 0.32 && Math.abs(a) < 0.6)) ps(fx + a, base - j, c); } };
    for (let i = 0; i < (peq ? 2 : 4); i++) { const fx = -4 + i * 8.5 + Math.sin(t * 0.55 + i * 2.1 + k) * 3.5; figura(fx, sheer(fx), i); }
    figura(-47.5, sheer(-47.5), 4); }
  // lo que la escena necesita
  const tp = (dx) => P(dx, sheer(dx)).map(Math.round);
  const sueloEn = (xs) => { const dx = ((xs - K.x) / s) * dir; return Math.round(P(Math.max(-56, Math.min(46, dx)), sheer(Math.max(-56, Math.min(46, dx))))[1]); };
  const l0 = tp(-22)[0], l1 = tp(40)[0];
  return { flot: [popa(0), proa(0)], portas, proa: tp(46), popa: tp(-55), tope: P(xm(PALOS[0], PALOS[0].top), PALOS[0].top).map(Math.round), centro: tp(0), cubierta: tp(0)[1], sueloEn, libre: [Math.min(l0, l1), Math.max(l0, l1)], popaAlta: tp(-44), timon: P(-46, -30).map(Math.round), ojo: P(34.5, -10.6).map(Math.round) };
}

// los escudos redondos de mimbre del barco imperial, a lo largo de la borda del combés
function j_escudos(K) {
  const { ps, s, st, tn } = K; if (s < 0.25) return;
  const SH = [[-33, -28], [-25, -19.5], [-12, -16], [12, -15.5], [30, -16.5], [42, -19]], am = tn(C.imperial), amS = tn(hex('#b08a20')), rj = tn(hex('#a8282a')), ng = tn(hex('#1e1a1e'));
  for (let ex = -18; ex <= 38; ex += 5.2) { if (ex > -13 && ex < -5) continue; const ey = j_pol(SH, ex) + 1.6;
    for (let j = -2.4; j <= 2.4; j += st) for (let i = -2.4; i <= 2.4; i += st) { const d = Math.hypot(i, j); if (d > 2.4) continue;
      ps(ex + i, ey + j, d > 1.8 ? rj : (s >= 0.6 && Math.abs(j + 0.5) < 0.4 && Math.abs(Math.abs(i) - 0.9) < 0.4) ? ng : (i + j > 0.8 ? amS : am)); } }
}

// j_bergantinPinta: el bergantín portugués en el búfer de trabajo
function j_bergantinPinta(K) {
  const { R, P, ps, ln, s, dir, st, tn, t, k, o, noche, viento } = K;
  const T4 = (a) => a.map((q) => tn(hex(q)));
  const N = T4(['#0e0c10', '#1e1a1e', '#2e2a30', '#4a444c']), F = T4(['#8a7e5e', '#c8b890', '#e8dcb8']), Cu = T4(['#3a5a4a', '#7a4428', '#a8643a', '#c8865a']);
  const Md = T4(['#2a1a10', '#5a3c22', '#80583a', '#a87e54']), L = T4(['#8a8270', '#b8ae98', '#d8d0bc', '#f2eee0']), oro = T4(['#8a5a1e', '#d8a838']), cj = tn(hex('#2a2420'));
  const az = T4(['#1a3a8a', '#2a5ab0']), blanco = tn(hex('#f4f0e4')), luzF = hex('#ffe08a');
  const chico = s < 0.3, medio = s >= 0.45;
  const SH = [[-41, -17], [-36, -16], [-24, -13.5], [0, -12.5], [24, -12.8], [36, -14], [41, -15.5]];
  const sheer = (dx) => j_pol(SH, dx);
  const popa = (dy) => (dy >= 0 ? -36 + dy * 1.5 : -36 - 5 * Math.min(1, -dy / 17));
  const proa = (dy) => (dy >= 0 ? 34 - dy * 2.5 : 34 + 7 * Math.pow(Math.min(1, -dy / 15.5), 0.8));
  const PALOS = [{ mx: 14, pie: -13, top: -82 }, { mx: -12, pie: -13, top: -90 }];
  // LA JARCIA de detrás: obenques con flechastes y estays
  for (const p of PALOS) { for (const d of [-7, -4, 4, 7]) ln([p.mx + d, sheer(p.mx + d)], [p.mx + d * 0.12, -50], cj);
    if (medio) for (let yy = -16; yy > -48; yy -= 3) { const f = (yy + 50) / 37; ln([p.mx - 7 * f, yy], [p.mx + 7 * f, yy], cj); } }
  ln([14, -80], [58, -22], cj); ln([-12, -88], [14, -78], cj); ln([-12, -60], [14, -50], cj);
  // EL BAUPRÉS y su botalón
  ln([34, -15], [60, -24], Md[1]); ln([34, -16], [60, -25], Md[3]);
  // EL CASCO: la regala, la obra muerta negra con la franja clara de las portas, el cobre en la flotación
  for (let dy = -18; dy <= 3.5; dy += st) { const x0 = popa(dy), x1 = proa(dy);
    for (let dx = x0; dx <= x1; dx += st) { const tp = sheer(dx); if (dy < tp) continue; const rel = dy - tp, yi = Math.floor(dy), e = Math.min(dx - x0, x1 - dx);
      let c;
      if (rel < 1) c = rel < 0.5 ? Md[3] : Md[2];
      else if (dy > 3.2 - 5.3) { c = dy > -1.2 && h(Math.floor(dx), yi, 70 + k) > 0.6 ? Cu[0] : (Math.floor(dx * 0.5) + yi) % 3 === 0 ? Cu[1] : Cu[2]; if (dy < -1.6) c = Cu[3]; }
      else if (dy > -9.2 && dy < -6) c = dy < -8.8 || dy > -6.4 ? F[0] : (h(Math.floor(dx / 3), yi, 71) > 0.85 ? F[1] : F[2]);
      else c = yi % 2 ? N[1] : (h(Math.floor(dx / 4), yi, 72 + k) > 0.8 ? N[2] : N[1]);
      if (e < 2.2 && rel > 1) c = c === F[2] ? F[0] : N[0];
      ps(dx, dy, c); } }
  // las portas en la franja
  const portas = [];
  for (let i = 0; i < 8; i++) { const px = -27 + i * 8, py = -7.6; portas.push(P(px, py).map(Math.round));
    if (chico) { ps(px, py, N[0]); continue; }
    for (let a = -1.1; a <= 1.1; a += st) for (let b = -1; b <= 1; b += st) ps(px + a, py + b, Math.hypot(a, b) < 0.55 && medio ? oro[0] : N[0]); }
  // las ventanas de popa y la barandilla del alcázar
  if (!chico) { for (let dy = -15.5; dy <= -11; dy += st) for (let dx = -40.5; dx <= -36.5; dx += st) { const bd = dx < -40 || dx > -37 || dy < -15 || dy > -11.5 || Math.abs(dx + 38.7) < 0.35; ps(dx, dy, bd ? oro[1] : noche ? luzF : N[0]); }
    for (let dx = -40; dx <= -22; dx += 2) ln([dx, sheer(dx)], [dx, sheer(dx) - 2.6], Md[2]); for (let dx = -40; dx <= -22; dx += st) ps(dx, sheer(dx) - 2.8, Md[3]); }
  // LOS PALOS con sus cofas y crucetas
  for (const p of PALOS) { for (let dy = p.top; dy <= p.pie; dy += st) { const w = dy > -50 ? 0.9 : dy > -72 ? 0.6 : 0.4; for (let a = -w; a <= w; a += st) ps(p.mx + a, dy, a > 0.2 ? Md[3] : Md[1]); }
    for (const [cy, cw] of [[-50, 4], [-72, 2.6]]) for (let a = -cw; a <= cw; a += st) { ps(p.mx + a, cy, Md[0]); ps(p.mx + a, cy - 0.7, Md[2]); } }
  // LAS VELAS CUADRADAS: hinchadas, con costuras, la panza en luz y la caída en sombra; o.velas 'recogidas', aferradas
  const recog = o.velas === 'recogidas' || o.velas === 'plegadas';
  const vela = (cx, y0, y1, w0, w1, ki) => {
    ln([cx - w0 / 2 - 1.5, y0], [cx + w0 / 2 + 1.5, y0], Md[0]);
    if (recog) { for (let i = -w0 / 2; i <= w0 / 2; i += st) { ps(cx + i, y0 + 0.7, L[2]); ps(cx + i, y0 + 1.4, Math.floor(i) % 3 ? L[1] : cj); } return; }
    const fl = Math.sin(t * 2.3 + ki * 1.7 + k) * 0.5;
    for (let dy = y0; dy <= y1; dy += st) { const v = (dy - y0) / (y1 - y0), w = w0 + (w1 - w0) * v, panza = Math.sin(v * Math.PI) * 2.6 + fl * v;
      for (let i = -w / 2; i <= w / 2; i += st) { const u = (i + w / 2) / w, cur = Math.sin(u * Math.PI); if (v > 0.93 && dy > y1 - (1 - cur) * 2) continue;
        let c = u < 0.07 || u > 0.94 ? L[0] : u > 0.62 ? L[1] : u > 0.25 ? L[3] : L[2]; if (v < 0.05) c = L[0];
        else if (Math.floor(i + 40) % 4 === 0 && c !== L[0] && medio) c = c === L[3] ? L[2] : L[1];
        if (Math.abs(v - 0.28) < 0.03 && Math.floor(i) % 2 === 0) c = L[0];
        ps(cx + i - panza * cur * 0.6 * viento * dir, dy, c); } } };
  for (const [pi, f] of [[0, 0.92], [1, 1]]) { const cx = PALOS[pi].mx;
    vela(cx, -48 * f, -19, 26 * f, 30 * f, pi * 3); vela(cx, -69 * f, -51 * f, 21 * f, 25 * f, pi * 3 + 1); vela(cx, -81 * f + (pi ? -2 : 0), -71 * f, 14 * f, 18 * f, pi * 3 + 2); }
  // los foques, triángulos del trinquete al bauprés
  if (!recog) for (const [a, b, c, ki] of [[[14.5, -76], [56, -23], [30, -17], 0], [[14.5, -62], [46, -19.5], [24, -16], 1]]) {
    for (let p = 0; p <= 1; p += st / 50) for (let q = 0; q <= 1 - p; q += st / 22) { const dx = a[0] + (b[0] - a[0]) * p + (c[0] - a[0]) * q, dy = a[1] + (b[1] - a[1]) * p + (c[1] - a[1]) * q + Math.sin(q * Math.PI) * 1.2;
      ps(dx, dy, q < 0.04 || p + q > 0.96 ? L[0] : (q > 0.5 ? L[1] : ki ? L[2] : L[3])); } }
  // la cangreja a popa: el pico, la botavara y la vela entre los dos
  { const m0 = [-12.5, -58], m1 = [-12.5, -21], g1 = [-34, -63], b1 = [-42, -23];
    ln(m0, g1, Md[1]); ln(m1, b1, Md[1]);
    if (!recog) for (let u = 0; u <= 1; u += st / 30) for (let v = 0; v <= 1; v += st / 38) { const top = [m0[0] + (g1[0] - m0[0]) * u, m0[1] + (g1[1] - m0[1]) * u], bot = [m1[0] + (b1[0] - m1[0]) * u, m1[1] + (b1[1] - m1[1]) * u];
      ps(top[0] + (bot[0] - top[0]) * v + Math.sin(v * Math.PI) * 1.4 * u, top[1] + (bot[1] - top[1]) * v, u > 0.95 || v < 0.03 ? L[0] : u > 0.6 ? L[1] : (Math.floor(u * 9) % 2 ? L[2] : L[3])); } }
  // LAS BANDERAS: la de Portugal de entonces simplificada en el pico de la cangreja y el gallardete en el tope del mayor
  const sx = viento * dir;
  { const ax = -34, ay = -63; for (let i = 0; i <= 13; i += st) for (let j = 0; j <= 9; j += st) { const u = i / 13, on = Math.sin(t * 6 - i * 0.5 + k) * u * 1.5, v = j / 9;
      const esc = Math.abs(u - 0.45) < 0.17 && Math.abs(v - 0.5) < 0.3; let c = esc ? (Math.abs(u - 0.45) < 0.07 && Math.abs(v - 0.55) < 0.09 ? tn(C.dorado) : az[on > 0.3 ? 1 : 0]) : on > 0.3 ? blanco : on < -0.35 ? L[1] : L[2];
      if (u > 0.95) c = L[1]; ps(ax + sx * i, ay + j + on, c); } }
  { const p = PALOS[1]; for (let i = 0; i <= 18; i += st) for (let j = 0; j <= 2.4 * (1 - i / 20); j += st) ps(p.mx + sx * i, p.top + j + Math.sin(t * 7 - i * 0.6 + k) * i / 18 * 1.4, Math.floor(i / 4) % 2 ? blanco : az[1]); }
  // marineros pequeños, de lejos
  if ((o.gente ?? true) && s >= 0.18 && s <= 0.65 && K.lejos < 0.9) { const piel = tn(hex('#e0b088')), ropa = T4(['#2a3a6a', '#e8e0d0', '#6a2a22']);
    for (let i = 0; i < 3; i++) { const fx = -20 + i * 14 + Math.sin(t * 0.6 + i * 2 + k) * 4, b = sheer(fx);
      for (let j = 0; j < 20; j += st) { const f = j / 20, w = f < 0.35 ? 1.6 : f < 0.72 ? 2.4 : 1.8, c = f < 0.35 ? ropa[0] : f < 0.72 ? ropa[(i % 2) + 1] : f < 0.9 ? piel : ropa[0]; for (let a = -w; a <= w; a += st) if (!(f < 0.33 && Math.abs(a) < 0.5)) ps(fx + a, b - j, c); } } }
  const tp = (dx) => P(dx, sheer(dx)).map(Math.round);
  const sueloEn = (xs) => { const dx = Math.max(-38, Math.min(38, ((xs - K.x) / s) * dir)); return Math.round(P(dx, sheer(dx))[1]); };
  return { flot: [popa(0), proa(0)], portas, proa: P(60, -24).map(Math.round), popa: tp(-38), centro: tp(0), tope: P(-12, -90).map(Math.round), cubierta: tp(0)[1], sueloEn };
}

// j_sampanPinta: el sampán en el búfer de trabajo
function j_sampanPinta(K) {
  const { R, P, ps, ln, s, dir, st, tn, t, k, o, noche, agua } = K;
  const T4 = (a) => a.map((q) => tn(hex(q)));
  const Md = T4(['#2a1a10', '#5a4028', '#7a5a3a', '#9a7a52', '#bc9c70']), Es = T4(['#24180e', '#4e3a22', '#6e5432', '#8e7044', '#b4945c']), BAT = T4(['#6a5430', '#c8a868']);
  const roj = T4(['#5a1214', '#b02a24', '#e05a3a']), oro = T4(['#8a5a1e', '#d8a838']), cj = tn(hex('#2a2018')), brea = tn(hex('#1e1814')), luzF = hex('#ffe08a'), luzF2 = hex('#f0a040');
  const medio = s >= 0.45;
  const SH = [[-19.5, -8.6], [-16, -6.6], [-10, -5], [0, -4.5], [10, -4.8], [15, -6], [19, -7.8]];
  const sheer = (dx) => j_pol(SH, dx);
  const popa = (dy) => (dy >= 0 ? -15 + dy * 1.6 : -15 - 4.5 * Math.pow(Math.min(1, -dy / 8.6), 1.2));
  const proa = (dy) => (dy >= 0 ? 14 - dy * 2 : 14 + 5 * Math.pow(Math.min(1, -dy / 7.8), 1.1));
  // EL REMO DE POPA: el yuloh que bate (la pala detrás, en el agua; la caña dentro, a la altura del pecho)
  const rema = o.rema !== false, f = rema ? t * 2.6 : 0, piv = [-16.5, -8];
  const caña = [-10.5 + Math.sin(f) * 1.6, -16.5 + Math.cos(f * 2) * 0.5], pala = [-33 - Math.sin(f) * 1.2, 2.5 + Math.cos(f) * 0.8];
  ln(caña, pala, Md[1]); ln([caña[0], caña[1] - 0.6], [pala[0], pala[1] - 0.6], Md[4]);
  ln(caña, [-11.5, sheer(-11.5)], cj);
  // EL CASCO de tablas curtidas, con la regala, las juntas y la brea en la flotación
  for (let dy = -9; dy <= 3.5; dy += st) { const x0 = popa(dy), x1 = proa(dy);
    for (let dx = x0; dx <= x1; dx += st) { const tp = sheer(dx); if (dy < tp) continue; const rel = dy - tp, e = Math.min(dx - x0, x1 - dx), si = Math.floor((rel - 0.9) / 1.6), fr = (rel - 0.9) / 1.6 - si;
      let c = rel < 0.9 ? (rel < 0.45 ? Md[4] : Md[3]) : dy > -1.2 ? (h(Math.floor(dx), Math.floor(dy), 90 + k) > 0.7 ? Md[0] : brea) : fr < 0.22 ? Md[3] : fr > 0.8 ? Md[0] : (h(Math.floor((dx + si * 4) / 3), si, 91 + k) > 0.75 ? Md[1] : Md[2]);
      if (e < 1.6 && rel > 0.9) c = Md[0];
      ps(dx, dy, c); } }
  // la tinaja y el cesto bajo el toldo, a la vista por la boca
  for (let j = 0; j <= 3; j += st) for (let i = -1.4; i <= 1.4; i += st) ps(11 + i * (j < 2.6 ? 1 : 0.6), sheer(11) - j, i > 0.4 ? tn(hex('#7a5a4a')) : tn(hex('#4a3028')));
  // EL TOLDO DE ESTERA: aros de bambú, la trama, luz arriba y sombra abajo, la boca oscura a proa; el toldillo de detrás
  const toldo = (c0, c1, alto, boca) => { for (let dx = c0; dx <= c1; dx += st) { const u = (dx - c0) / (c1 - c0), hh = alto * Math.pow(Math.sin(Math.PI * (0.05 + u * 0.9)), 0.5), base = sheer(dx);
    for (let dy = base - hh; dy < base; dy += st) { const v = (dy - (base - hh)) / hh, filo = (dy - (base - hh)) * s < 1.1;
      let c = v < 0.22 ? Es[4] : v < 0.55 ? Es[3] : v < 0.85 ? Es[2] : Es[1];
      if ((Math.floor(dx * 1.5) + Math.floor(dy * 1.5)) % 2 && medio) c = c === Es[4] ? Es[3] : c === Es[3] ? Es[2] : Es[1];
      if ((((dx - c0) % 2.3) + 2.3) % 2.3 < 0.75) c = v < 0.3 ? BAT[1] : Es[1];
      if (filo || u < 0.04) c = Es[0];
      if (boca && u > 0.8) c = u > 0.95 ? Es[2] : v < 0.12 ? Es[1] : Es[0];
      ps(dx, dy, c); } } };
  toldo(-7.5, -3.5, 6.5, false); toldo(-4, 9.5, 11, true);
  // EL FAROLILLO en su pértiga a proa, que se mece (de noche, encendido)
  if (o.farol !== false) { const pt = [17.5, -6.8], pa = [19.5, -16], fx = 21.3 + Math.sin(t * 1.6) * 0.5, fy = -14;
    ln(pt, pa, Md[1]); ln(pa, [fx, fy - 1], cj);
    if (noche) { const p = P(fx, fy + 1.5); R.halo(p[0], p[1], 5 * s + 3, [hex('#5a2a20'), hex('#a8502a'), hex('#e09040')], 0.9); }
    for (let j = 0; j <= 3.2; j += st) for (let i = -1.3; i <= 1.3; i += st) { const w = 1.3 * Math.sin((j + 0.4) / 4 * Math.PI); if (Math.abs(i) > w) continue; ps(fx + i, fy + j, j < 0.5 || j > 2.8 ? oro[0] : noche ? (Math.sin(t * 7) > -0.5 ? luzF : luzF2) : i > 0.4 ? roj[2] : roj[1]); } }
  // la figurita del remero (de lejos)
  if (o.remero && s < 0.6) { const piel = tn(hex('#d8a878')), ropa = tn(hex('#3a4a6a')), som = tn(hex('#c8b070')), b = sheer(-12.5);
    for (let j = 0; j < 22; j += st) { const fj = j / 22, w = fj < 0.32 ? 2 : fj < 0.7 ? 2.6 : fj < 0.88 ? 1.9 : 3.6, c = fj < 0.32 ? brea : fj < 0.7 ? ropa : fj < 0.88 ? piel : som; for (let a = -w; a <= w; a += st) if (!(fj < 0.3 && Math.abs(a) < 0.5)) ps(-12.5 + a + (fj > 0.4 ? Math.sin(f) * 0.6 : 0), b - j, c); }
    ln([-12.5 + Math.sin(f) * 0.6, b - 13], caña, ropa); }
  const tp = (dx) => P(dx, sheer(dx)).map(Math.round);
  const sueloEn = (xs) => { const dx = Math.max(-16, Math.min(16, ((xs - K.x) / s) * dir)); return Math.round(P(dx, sheer(dx))[1]); };
  // las ondas donde la pala entra en el agua (se pintan en el lienzo, después del barco)
  const despues = () => { if (!rema) return; const pp = P(-29 - Math.sin(f) * 1.1, 0), ya = Math.round(agua), esp = K.Pl.esp, br = K.Pl.br;
    for (let r = 1; r < 3; r++) { const ph = ((t * 1.3 + r * 0.5) % 1), rx = (2 + ph * 6) * Math.max(0.5, s); for (let a = 0; a < Math.PI * 2; a += 0.7 / rx) { const xx = Math.round(pp[0] + Math.cos(a) * rx), yy = ya + 1 + Math.round(Math.sin(a) * rx * 0.25); if (h(xx, yy, Math.floor(t * 6)) > 0.3 + ph * 0.5) R.pset(xx, yy, ph < 0.4 ? br : esp); } } };
  return { flot: [popa(0), proa(0)], despues, popa: tp(-12.5), centro: tp(1.5), proa: tp(13), remo: P(caña[0], caña[1]).map(Math.round), sitios: [tp(-12.5), tp(-0.5), tp(11.5)], sueloEn };
}

// el color «vacío» de las capas que se pegan encima de otras (b_pegar no lo copia)
const B_VACIO = 0x01020304;

// mezcla dos colores: a = 0 deja c, a = 1 da d
function b_mez(c, d, a) {
  const r = c & 255, g = (c >>> 8) & 255, b = (c >>> 16) & 255;
  return (0xff000000 | (Math.round(b + (((d >>> 16) & 255) - b) * a) << 16) | (Math.round(g + (((d >>> 8) & 255) - g) * a) << 8) | Math.round(r + ((d & 255) - r) * a)) >>> 0;
}

// las capas fijas: se pintan una vez en un búfer de R.nuevo() y se copian (R.copiar) o se pegan (b_pegar) cada fotograma
const b_capas = new Map();

function b_capa(R, clave, dibuja, vacio = false) {
  let b = b_capas.get(clave);
  if (!b) { b = R.nuevo(); if (vacio) b.fill(B_VACIO); const prev = R.usar(b); dibuja(); R.usar(prev); b_capas.set(clave, b); }
  return b;
}

// pega una capa hecha con vacio = true encima de lo pintado (un recorrido de la pantalla)
function b_pegar(R, b) { const B = R.buf; for (let i = 0; i < 57600; i++) { const c = b[i]; if (c !== B_VACIO) B[i] = c; } }

// la luz de cada hora sobre la madera, la tela y la gente pequeña: atardecer cálido, noche azul y oscura, gris apagado
const B_TINTE = { dia: null, atardecer: ['#ff8a4a', 0.13], noche: ['#121a3e', 0.52], gris: ['#5e6670', 0.32] };

function b_tn(hora) {
  const v = B_TINTE[hora]; if (!v) return (c) => c;
  const m = new Map(), d = hex(v[0]);
  return (c) => { let r = m.get(c); if (r === undefined) { r = b_mez(c, d, v[1]); m.set(c, r); } return r; };
}

const B_HX = (a) => a.map(hex);

// cielo (de arriba al horizonte), mar (del horizonte hacia nosotros), nubes (sombra, cuerpo, luz), brillos del agua, y el
// astro de cada hora
const B_HORAS = {
  atardecer: { cielo: B_HX(['#2e2a5e', '#4a3070', '#7a3a70', '#b8506a', '#e47a5a', '#f6aa62', '#fcc878']), mar: B_HX(['#e89a6a', '#b4646a', '#84485e', '#5e3656', '#42294a', '#33223e']),
    nube: B_HX(['#7a3a64', '#cc6268', '#ffbe86']), brillo: B_HX(['#ffe0a0', '#f49a6a']), astro: 'sol' },
  dia: { cielo: B_HX(['#3a72c2', '#4c86d0', '#62a0de', '#80b8e8', '#a4d0f0', '#c8e4f6']), mar: B_HX(['#8ac4d4', '#4a9ab0', '#2e7e98', '#226a84', '#1a5872', '#144a62']),
    nube: B_HX(['#9cacc8', '#dae4f2', '#ffffff']), brillo: B_HX(['#f4fcff', '#a8dcec']), astro: 'sol' },
  noche: { cielo: B_HX(['#070a1e', '#0b1028', '#101834', '#162242', '#1e2c52', '#283a64']), mar: B_HX(['#2e3c64', '#1e2a4c', '#16203c', '#101830', '#0c1226', '#090e1e']),
    nube: B_HX(['#121a36', '#1e2a4e', '#34446e']), brillo: B_HX(['#c8d0f0', '#5a6a9a']), astro: 'luna' },
  gris: { cielo: B_HX(['#525a64', '#5e6670', '#6a727c', '#788088', '#868e94', '#969ca0']), mar: B_HX(['#8e989a', '#6e7c80', '#5a686c', '#4c5a5e', '#404c50', '#364246']),
    nube: B_HX(['#565e68', '#727a84', '#8e969e']), brillo: B_HX(['#b8c0c4', '#8a9498']), astro: null },
};

const B_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

// degradado tramado (Bayer 4 × 4) de arriba abajo entre y0 e y1 con los colores cols, de x0 a x1
function b_degradado(R, x0, x1, y0, y1, cols) {
  const n = cols.length - 1;
  for (let y = y0; y < y1; y++) { const u = (y - y0) / Math.max(1, y1 - y0 - 1) * n, i = Math.min(n - 1, Math.floor(u)), f = u - i;
    for (let x = x0; x < x1; x++) R.pset(x, y, f * 16 > B_BAYER[(y & 3) * 4 + (x & 3)] + 0.5 ? cols[i + 1] : cols[i]); }
}

// el cielo fijo de una hora hasta el horizonte hor: el degradado tramado, cirros finos, el halo del sol o la luna (en
// [ax, ay]) y, de noche, las estrellas (nunca en la zona de Atom)
function b_cieloFijo(R, hor, hora, ax, ay) {
  const P = B_HORAS[hora];
  b_degradado(R, 0, 320, 0, hor, P.cielo);
  // cirros: rayas finas y largas, del color de la luz, con huecos
  for (let k = 0; k < 7; k++) { const y = Math.round(18 + h(k, 1, 901) * (hor - 30)), x0 = Math.round(h(k, 2, 901) * 300) - 40, w = 40 + Math.round(h(k, 3, 901) * 70);
    for (let i = 0; i < w; i++) { const x = x0 + i, yy = y + Math.round(Math.sin(i / w * Math.PI) * -2); if (x > 266 && yy < 50) continue; if (h(i >> 2, k, 902) < 0.3) continue; R.pset(x, yy, b_mez(R.pget(x, yy), P.nube[2], 0.35)); if (i % 5 === 0) R.pset(x + 1, yy + 1, b_mez(R.pget(x + 1, yy + 1), P.nube[1], 0.3)); } }
  if (P.astro === 'sol') { const cs = hora === 'dia' ? hex('#fff6d8') : hex('#ffe8a8');
    for (let y = Math.max(0, ay - 30); y < Math.min(hor, ay + 30); y++) for (let x = ax - 40; x <= ax + 40; x++) { const d = Math.hypot(x - ax, (y - ay) * 1.2); if (d < 34 && (d < 16 || B_BAYER[(y & 3) * 4 + (x & 3)] < 16 - (d - 16) * 0.9)) R.pset(x, y, b_mez(R.pget(x, y), cs, d < 14 ? 0.45 : 0.22)); }
    R.recorte([0, 0, 319, hor - 1]); R.disco(ax, ay, 9, cs); R.disco(ax - 2, ay - 2, 5, hex('#fffbea')); R.recorte(null); }
  if (P.astro === 'luna') {
    for (let k = 0; k < 90; k++) { const x = Math.round(h(k, 1, 905) * 319), y = Math.round(h(k, 2, 905) ** 1.4 * (hor - 6)); if ((x > 270 && y < 48) || (x > 16 && x < 174 && y < 22)) continue; R.pset(x, y, h(k, 3, 905) > 0.8 ? hex('#ffffff') : hex('#8a94c0')); }
    for (let y = ay - 22; y <= ay + 22; y++) for (let x = ax - 22; x <= ax + 22; x++) { const d = Math.hypot(x - ax, y - ay); if (d < 22 && d > 7 && B_BAYER[(y & 3) * 4 + (x & 3)] < 9 - d * 0.35) R.pset(x, y, b_mez(R.pget(x, y), hex('#8a98c8'), 0.3)); }
    R.disco(ax, ay, 6, hex('#f0ecd8')); R.disco(ax + 2, ay - 1, 5, P.cielo[2]); R.pset(ax - 3, ay + 1, hex('#c8c4b0')); R.pset(ax - 4, ay - 2, hex('#d8d4c0')); }
}

// el mar fijo de hor a y1: el degradado tramado y su textura de rizos (rayitas claras y oscuras que se alargan cerca)
function b_marFijo(R, hor, y1, hora, x0 = 0, x1 = 320) {
  const P = B_HORAS[hora];
  b_degradado(R, x0, x1, hor, y1, P.mar);
  for (let y = hor + 1; y < y1; y++) { const p = (y - hor) / Math.max(1, y1 - hor), L = 2 + Math.round(p * 9), paso = 5 + Math.round(p * 10);
    for (let x = x0 + Math.round(h(y, 3, 907) * paso); x < x1; x += paso + Math.round(h(x, y, 908) * paso)) { const osc = h(x, y, 909) < 0.5;
      for (let i = 0; i < L; i++) { const c = R.pget(x + i, y); R.pset(x + i, y, b_mez(c, osc ? P.mar[P.mar.length - 1] : P.mar[0], osc ? 0.28 : 0.18)); } } }
}

// la vida del mar en cada fotograma: rizos que brillan y corren, el camino de luz del sol o la luna bajo [sx] (que
// titila), entre hor e y1, solo donde todavía hay mar (mascara(x, y) = true)
function b_marVivo(R, t, hor, y1, hora, sx, x0 = 0, x1 = 320) {
  const P = B_HORAS[hora], B = R.buf;
  const pon = (x, y, c) => { x |= 0; y |= 0; if (x < x0 || x >= x1 || y < 0 || y > 179) return; B[y * 320 + x] = c; };
  for (let k = 0; k < 170; k++) { const p = (h(k, 1, 911) ** 1.6), y = Math.round(hor + 1 + p * (y1 - hor - 2)), L = 1 + Math.round(p * 6), v = 2 + p * 9, x = ((h(k, 2, 911) * 360 + t * v * (k % 2 ? 1 : -0.6)) % 360 + 360) % 360 - 20;
    const fase = Math.sin(t * (1.5 + h(k, 3, 911) * 2) + k); if (fase < -0.2) continue;
    for (let i = 0; i < L; i++) pon(x + i, y, fase > 0.6 ? P.brillo[0] : P.brillo[1]); if (L > 3 && fase > 0.3) pon(x + 1, y + 1, P.mar[Math.min(P.mar.length - 1, 3)]); }
  if (sx != null && P.astro) for (let y = hor + 1; y < y1; y += 1) { const p = (y - hor) / Math.max(1, y1 - hor), w = 4 + p * 26, n = 1 + Math.round(p * 3);
    for (let j = 0; j < n; j++) { const u = h(y, j, Math.floor(t * 4) + 913) - 0.5; if (Math.abs(u) > 0.45) continue; const x = sx + u * w * 2, L = 1 + Math.round(p * 4 * h(y, j, 914)); for (let i = 0; i < L; i++) pon(x + i, y, (j + y) % 3 ? P.brillo[0] : P.brillo[1]); } }
}

// las nubes en tres alturas a distinta velocidad (las de cerca del horizonte, pequeñas y lentas; las altas, grandes y
// más deprisa), de tres tonos con la base plana, solo por encima del horizonte hor
function b_nubes(R, t, hor, hora, viento = 1) {
  const P = B_HORAS[hora], c = P.nube; R.recorte([0, 0, 319, hor - 1]);
  const cum = (cx, cy, w, sem) => { const n = 3 + Math.round(w / 12), bolas = [];
    for (let i = 0; i < n; i++) { const u = (i + 0.5) / n - 0.5, r = w * (0.13 + 0.15 * Math.cos(u * Math.PI) + 0.06 * h(i, sem, 921)); bolas.push([cx + u * w * 0.85, cy - r * 0.45, r]); }
    for (const [x, y, r] of bolas) R.disco(x, y + 1, r, c[0]); for (const [x, y, r] of bolas) R.disco(x, y - 0.5, r * 0.92, c[1]); for (const [x, y, r] of bolas) R.disco(x - 1, y - 2, r * 0.6, c[2]);
    R.linea(cx - w * 0.46, cy + w * 0.08, cx + w * 0.46, cy + w * 0.08, c[0]); };
  // con poco cielo (horizonte alto), solo la capa baja de nubes pequeñas; las altas nunca suben a la barra del año
  const capas = hor < 50 ? [[7, 0.9, 8, 14, hor - 6]] : [[6, 0.9, 12, 20, hor - 8], [4, 2.2, 20, 30, Math.round(hor * 0.62)], [3, 4.4, 26, 38, Math.max(32, Math.round(hor * 0.36))]];
  capas.forEach(([n, v, w0, w1, y], ci) => { for (let k = 0; k < n; k++) { const w = w0 + h(k, ci, 922) * (w1 - w0), x = ((h(k, ci, 923) * 420 + t * v * viento) % 460 + 460) % 460 - 70, yy = y + (h(k, ci, 924) - 0.5) * 10; cum(x, yy, w, k * 7 + ci); } });
  R.recorte(null);
}

// gaviotas (o pájaros) que planean y aletean, fuera de la zona de Atom y de la barra del año
function b_gaviotas(R, t, n, y0, y1, c, cS, sem = 0) {
  for (let k = 0; k < n; k++) { const v = 8 + h(k, 1, 931 + sem) * 10, x = ((h(k, 2, 931 + sem) * 380 + t * v) % 380) - 30, y = y0 + h(k, 3, 931 + sem) * (y1 - y0) + Math.sin(t * 0.8 + k) * 4;
    if ((x > 266 && y < 50) || (x < 176 && y < 24)) continue; const a = Math.sin(t * (5 + k) + k * 2) > 0 ? -1 : 1, X = Math.round(x), Y = Math.round(y);
    R.pset(X, Y, c); R.pset(X - 1, Y + a, cS); R.pset(X + 1, Y + a, cS); R.pset(X - 2, Y + (a > 0 ? 1 : -2), cS); R.pset(X + 2, Y + (a > 0 ? 1 : -2), cS); }
}

// un junco lejano diminuto (de 5 a 12 px): el casco, dos velas rojas de listones (o del color cv) con su sombra, que
// cabecea; s 1–3 (el tamaño); velado hacia vel con la fuerza a (la bruma de la distancia)
function b_velita(R, x, y, s, t, k, cv, vel, a) {
  const m = (c) => (a > 0 ? b_mez(c, vel, a) : c), X = Math.round(x), Y = Math.round(y + (Math.sin(t * 1.4 + k) > 0.6 ? 1 : 0)), L = 3 + s * 2;
  R.linea(X - L, Y, X + L, Y, m(C.tecaS)); R.linea(X - L + 1, Y + 1, X + L - 1, Y + 1, m(C.tecaS)); R.pset(X - L, Y - 1, m(C.teca));
  const vela = (px, alto, ancho) => { for (let j = 0; j < alto; j++) for (let i = 0; i <= ancho; i++) R.pset(px + i, Y - 2 - j, m(j % 2 === 0 && alto > 3 ? C.velaRojaS : i === 0 ? C.velaRojaL : cv)); R.pset(px - 1, Y - 2 - alto, m(C.tecaS)); };
  vela(X - Math.round(L * 0.5), 2 + s * 2, 1 + s); vela(X + Math.round(L * 0.2), 3 + s * 2, 1 + s);
}

// un bote de remos visto de lado, con dos o tres remeros pequeños que bogan (los remos suben y bajan) y la espuma
function b_bote(R, x, y, t, dir, k, tn, vel = null, a = 0) {
  const m = (c) => { const v = tn(c); return a > 0 ? b_mez(v, vel, a) : v; }, X = Math.round(x), Y = Math.round(y), d = dir < 0 ? -1 : 1, fase = t * 3.2 + k;
  R.poligono([[X - 9, Y - 3], [X + 9, Y - 3], [X + 7 * 1, Y], [X - 7, Y]], m(C.teca)); R.linea(X - 9, Y - 3, X + 9, Y - 3, m(C.tecaL)); R.linea(X - 7, Y, X + 7, Y, m(C.tecaS));
  for (let i = 0; i < 3; i++) { const px = X - 5 + i * 5, cuerpo = [hex('#3a4a6a'), hex('#6a4a2a'), hex('#4a5a4a')][(i + k) % 3], incl = Math.round(Math.sin(fase) * 1) * d;
    R.pset(px + incl, Y - 6, m(hex('#e0b48a'))); R.pset(px + incl, Y - 7, m(hex('#1a1414'))); R.pset(px, Y - 5, m(cuerpo)); R.pset(px, Y - 4, m(cuerpo));
    const rx = px - d * Math.round(4 + Math.cos(fase) * 2), ry = Y + Math.round(Math.sin(fase) > 0 ? 2 : 0); R.linea(px, Y - 4, rx, ry, m(C.bambuS)); if (Math.sin(fase) > 0.3) R.pset(rx, ry + 1, m(hex('#e8f0f0'))); }
  R.pset(X + 9 * d, Y - 1, m(hex('#e8f0f0'))); R.pset(X + 10 * d, Y, m(hex('#c8dce0'))); R.pset(X - 9 * d - d, Y, m(hex('#c8dce0')));
}

// una bandera que ondea: el asta va en x (sale hacia la derecha con dir 1), arriba en y, de w × alto px; col es el
// color de la tela; las ondas van del asta a la punta, con luz y sombra, el dobladillo y la punta deshilachada
function b_bandera(R, x, y, w, alto, t, col, dir = 1, fuerza = 1) {
  const cL = b_mez(col, hex('#fff0d0'), 0.28), cS = b_mez(col, hex('#1a0a10'), 0.32), cSS = b_mez(col, hex('#1a0a10'), 0.55);
  for (let i = 0; i < w; i++) { const u = i / w, fase = t * 4.6 - i * 0.15, dy = Math.round(Math.sin(fase) * (1 + u * 4) * fuerza), cae = Math.round(u * u * 3 * (1.3 - fuerza)), a = alto - Math.round(u * 3);
    const sh = Math.cos(fase + 0.6), X = x + (i + 1) * dir;
    if (u > 0.93 && h(i, Math.floor(t * 6), 941) < 0.4) continue;
    for (let j = 0; j < a; j++) { const b = B_BAYER[((y + j) & 3) * 4 + (X & 3)] / 16, Y = y + dy + cae + j;
      let c = sh > 0.25 ? (sh - 0.25) * 1.6 > b ? cL : col : sh < -0.25 ? (-sh - 0.25) * 1.6 > b ? (sh < -0.85 ? cSS : cS) : col : col;
      if (j === 0 || j === a - 1) c = cS; if (j === 1 && sh > 0) c = cL; R.pset(X, Y, c); } }
}

// un farolillo rojo de papel colgado de su cordel (desde [x, y0]) que se mece; enc: encendido (de tarde y de noche da un
// halo tramado alrededor); devuelve el centro
function b_farol(R, x, y0, largo, t, tn, enc = true, k = 0, tam = 1) {
  const bal = Math.sin(t * 1.3 + k) * 1.5, X = Math.round(x + bal), Y = Math.round(y0 + largo), rx = 4 * tam, ry = 5 * tam;
  R.linea(x, y0, X, Y - ry, tn(hex('#2a1e18')));
  if (enc) for (let j = -ry * 3; j <= ry * 3; j++) for (let i = -rx * 4; i <= rx * 4; i++) { const d = Math.hypot(i / (rx * 4), j / (ry * 3)); if (d < 1 && B_BAYER[((Y + j) & 3) * 4 + ((X + i) & 3)] < (1 - d) * 9) R.pset(X + i, Y + j, b_mez(R.pget(X + i, Y + j), C.farolL, 0.35)); }
  R.rect(X - rx + 1, Y - ry - 1, X + rx - 1, Y - ry, tn(C.dorado));
  for (let j = -ry + 1; j < ry; j++) { const w = Math.round(rx * Math.sqrt(1 - (j / ry) ** 2)); for (let i = -w; i <= w; i++) { const c = enc ? (Math.abs(i) < w * 0.45 && j < ry * 0.4 ? C.farolL : i % 2 === 0 && Math.abs(i) > 0 ? C.lacaS : C.farol) : (i < 0 ? C.laca : C.lacaS); R.pset(X + i, Y + j, tn(c)); } }
  R.rect(X - rx + 1, Y + ry, X + rx - 1, Y + ry, tn(C.dorado)); R.linea(X, Y + ry + 1, X, Y + ry + 3 + tam, tn(C.laca)); R.pset(X - 1, Y + ry + 3 + tam, tn(C.lacaS)); R.pset(X + 1, Y + ry + 3 + tam, tn(C.lacaS));
  return [X, Y];
}

// humo (o vapor): bocanadas que suben desde [x, y], derivan con el viento, crecen y se deshacen tramadas
function b_humo(R, x, y, t, n, c, cL, alto = 40, viento = 0.5, k = 0) {
  for (let i = 0; i < n; i++) { const u = ((t * 0.35 + i / n + k * 0.13) % 1), X = x + u * alto * viento + Math.sin(t * 1.7 + i) * 2 * u, Y = y - u * alto, r = 1.5 + u * 4.5;
    for (let j = -Math.ceil(r); j <= r; j++) for (let ii = -Math.ceil(r); ii <= r; ii++) { if (ii * ii + j * j > r * r) continue; const xx = Math.round(X + ii), yy = Math.round(Y + j); if (B_BAYER[(yy & 3) * 4 + (xx & 3)] > (1 - u) * 15) continue; R.pset(xx, yy, j < -r * 0.3 ? cL : c); } }
}

// tablas de madera en hileras horizontales de alto px (de y0 a y1, de x0 a x1): juntas oscuras, testas al tresbolillo,
// vetas con h(), clavos, el canto de arriba con luz; cols = [luz, cuerpo, sombra]; crece: cuánto crecen las hileras hacia
// abajo (perspectiva de un suelo)
function b_tablas(R, x0, y0, x1, y1, cols, sem, alto = 4, crece = 0) {
  let y = y0, fila = 0;
  while (y < y1) { const a = Math.max(2, Math.round(alto + fila * crece)), ye = Math.min(y1, y + a);
    let x = x0 - Math.round(h(fila, 1, sem) * 30);
    while (x < x1) { const L = 22 + Math.round(h(x, fila, sem + 1) * 30), tono = h(x, fila, sem + 2);
      for (let yy = y; yy < ye; yy++) for (let xx = Math.max(x0, x); xx < Math.min(x1, x + L); xx++) {
        let c = yy === ye - 1 ? cols[2] : yy === y ? cols[0] : tono > 0.66 ? b_mez(cols[1], cols[0], 0.18) : tono < 0.25 ? b_mez(cols[1], cols[2], 0.2) : cols[1];
        if (yy > y && yy < ye - 1 && h(xx >> 2, yy, sem + 3) < 0.14) c = b_mez(c, cols[2], 0.45);
        if (xx === x) c = cols[2]; R.pset(xx, yy, c); }
      if (a >= 3 && x + 2 >= x0) { R.pset(x + 2, y + 1, cols[2]); R.pset(x + L - 3, y + 1, cols[2]); }
      x += L; }
    y = ye; fila++; }
}

// una vela de estera roja armada con listones de bambú (la vela al tercio de los juncos), en el palo xm: de yTop (el
// penol de arriba) a yBot (la botavara); aI/aD cuánto sale a cada lado del palo; d 1 o -1 (hacia dónde va la baluma);
// pliega 0–1 (los listones bajan y se apilan sobre la botavara, como una persiana); respira con t; cols opcional
// [cuerpo, sombra, luz]; tn tiñe con la luz de la hora. Devuelve las y de los listones
function b_vela(R, xm, yTop, yBot, aI, aD, t, o = {}) {
  const tn = o.tn ?? ((c) => c), N = o.listones ?? 7, p = o.pliega ?? 0, d = o.dir ?? 1;
  const [cv, cS, cL] = (o.cols ?? [C.velaRoja, C.velaRojaS, C.velaRojaL]).map(tn), cB = tn(C.bambu), cBS = tn(C.bambuS), cT = tn(C.tecaS), cE = tn(hex('#4a2a1e'));
  const ys = []; for (let i = 0; i <= N; i++) { const abierta = yTop + (yBot - yTop) * i / N, recogida = yBot - (N - i) * 1.6; ys.push(abierta + (recogida - abierta) * p); }
  const resp = Math.sin(t * 1.1 + xm) * 0.04;
  // cada listón: del grátil (a un lado del palo) a la baluma, que se abre en abanico hacia arriba
  const ext = (i) => { const u = i / N, I = aI * (0.82 + 0.18 * u), D = aD * (1.12 - 0.2 * u) * (1 + resp), alzaD = (1 - u) * (yBot - yTop) * 0.16 * (1 - p);
    return [[xm - I * d, ys[i]], [xm + D * d, ys[i] - alzaD]]; };
  for (let i = 0; i < N; i++) { const [a0, b0] = ext(i), [a1, b1] = ext(i + 1), panza = (1 - p) * (1.5 + Math.sin(t * 1.3 + i) * 0.6);
    R.poligono([a0, b0, b1, a1], (x, y) => { const v = (y - (a0[1] + (b0[1] - a0[1]) * ((x - a0[0]) / ((b0[0] - a0[0]) || 1)))) / Math.max(1, (a1[1] - a0[1])); const est = (x + y * 2) % 4 === 0 || (x * 3 + y) % 7 === 0;
      return v > 0.78 - panza * 0.05 ? cS : v < 0.16 ? cL : est ? b_mez(cv, cS, 0.4) : cv; });
    if (i % 3 === 1 && p < 0.6) R.linea((a0[0] + a1[0]) / 2 + (b0[0] - a0[0]) * 0.4, (a0[1] + a1[1]) / 2 + (b0[1] - a0[1]) * 0.4 + 1, (a0[0] + a1[0]) / 2 + (b0[0] - a0[0]) * 0.55, (a0[1] + a1[1]) / 2 + (b0[1] - a0[1]) * 0.55 + 1, cS); }
  for (let i = 0; i <= N; i++) { const [a, b] = ext(i); R.linea(a[0], a[1] + 1, b[0], b[1] + 1, cBS); R.linea(a[0], a[1], b[0], b[1], i === 0 || i === N ? cT : cB); }
  // las escotas: de la punta de cada listón a un punto bajo la baluma (el abanico de cabos de los juncos)
  const [, bN] = ext(N), px = bN[0] + 6 * d, py = yBot + 12; if (o.escotas !== false) for (let i = 2; i <= N; i += 2) { const [, b] = ext(i); R.linea(b[0], b[1], px, py, cE, 2); }
  return ys;
}

// un cañón sobre su cureña de madera (de largo ~26 px; la boca hacia dir), apoyado en y (el suelo): ruedas, el tubo de
// hierro con sus anillos y su brillo, el cabo de retenida
function b_canon(R, x, y, dir, tn, esc = 1) {
  const d = dir < 0 ? -1 : 1, X = (u) => Math.round(x + u * d * esc), Y = (v) => Math.round(y - v * esc), hi = tn(hex('#2a2a30')), hiL = tn(hex('#6a6e7a')), hiS = tn(hex('#141418'));
  R.poligono([[X(-10), Y(0)], [X(8), Y(0)], [X(8), Y(5)], [X(-10), Y(7)]], tn(C.teca)); R.linea(X(-10), Y(7), X(8), Y(5), tn(C.tecaL)); R.linea(X(-10), Y(0), X(8), Y(0), tn(C.tecaS));
  for (const u of [-6, 4]) { R.disco(X(u), Y(1), 2.6 * esc, tn(C.tecaS)); R.pset(X(u), Y(1), tn(C.tecaL)); }
  for (let i = -12; i <= 16; i++) { const r = (i < -8 ? 3.4 : 3 - (i + 8) * 0.04) * esc, cx = X(i), cy = Y(8 + i * 0.05); for (let j = -Math.round(r); j <= Math.round(r); j++) R.pset(cx, cy + j, j < -r * 0.35 ? hiL : j > r * 0.5 ? hiS : hi); }
  for (const i of [-8, 2, 12]) { const r = Math.round(3.5 * esc); R.linea(X(i), Y(8) - r, X(i), Y(8) + r, hiS); }
  R.disco(X(-13), Y(8), 1.6 * esc, hi); R.pset(X(17), Y(8), hiS); R.pset(X(17), Y(9), tn(hex('#08080a')));
  R.linea(X(-10), Y(4), X(-16), Y(0), tn(hex('#b8986a')), 2);
}

// un rollo de cabo de cáñamo en el suelo (elipse de vueltas con luz y sombra)
function b_rollo(R, x, y, tn, r = 6) {
  const cL = tn(hex('#e0c48c')), c = tn(hex('#b0945e')), cS = tn(hex('#6a5030')), cSS = tn(hex('#3a2a18'));
  for (let k = 0; k < 4; k++) { const rr = r - k * 1.5; for (let a = 0; a < 6.28; a += 0.08) { const px = Math.round(x + Math.cos(a) * rr), py = Math.round(y - 2 + Math.sin(a) * rr * 0.45);
    R.pset(px, py, Math.sin(a) < -0.4 ? cL : Math.sin(a) > 0.5 ? cS : c); } const ri = rr - 0.75; for (let a = 0; a < 6.28; a += 0.1) R.pset(Math.round(x + Math.cos(a) * ri), Math.round(y - 2 + Math.sin(a) * ri * 0.45), cSS); }
  R.disco(x, y - 2, Math.max(1, r - 5.5), cSS); R.linea(x + r, y - 1, x + r + 5, y, c); R.pset(x + r + 5, y, cL);
}

// una jaula de bambú (de x0 a x1, de yT a yS) con gallinas dentro que picotean, se mueven y cacarean; los barrotes van
// por delante de las gallinas. salta: la gallina k se sube encima (de 0 a 1). Devuelve dónde está cada gallina
function b_jaula(R, x0, yT, x1, yS, t, n, tn, k0 = 0) {
  R.rect(x0, yT, x1, yS, tn(hex('#3a2a1a'))); for (let y = yT + 1; y < yS; y++) for (let x = x0 + 1; x < x1; x++) if ((x + y) % 5 === 0) R.pset(x, y, tn(hex('#4a3620')));
  R.rect(x0 + 1, yS - 2, x1 - 1, yS - 1, tn(hex('#c8b070'))); for (let x = x0 + 2; x < x1; x += 3) R.pset(x, yS - 2, tn(hex('#e0cc90')));
  const pos = [];
  for (let i = 0; i < n; i++) { const w = x1 - x0 - 8, fase = t * (0.6 + 0.2 * i) + i * 2 + k0, X = Math.round(x0 + 4 + ((Math.sin(fase) * 0.5 + 0.5) * w * 0.7 + i * w / n * 0.5) % w), Y = yS - 3, dir = Math.cos(fase) > 0 ? 1 : -1;
    const pica = Math.sin(t * 6 + i * 3) > 0.7 ? 1 : 0, blanca = (i + k0) % 2 === 0, cu = tn(blanca ? hex('#f0ece0') : hex('#b0683a')), cuS = tn(blanca ? hex('#c8c0b0') : hex('#7a4422'));
    R.rect(X - 2, Y - 3, X + 2, Y - 1, cu); R.rect(X - 2, Y - 1, X + 1, Y - 1, cuS); R.pset(X - 3 * dir, Y - 4, cu); R.pset(X - 3 * dir, Y - 3, cuS);
    const hx = X + 3 * dir, hy = Y - 5 + pica * 2; R.pset(hx, hy, cu); R.pset(hx, hy + 1, cu); R.pset(hx, hy - 1, tn(hex('#e02a2a'))); R.pset(hx + dir, hy + 1, tn(hex('#f0b030'))); R.pset(hx, hy, tn(hex('#1a1414')));
    R.pset(X - 1, Y, tn(hex('#e0a030'))); R.pset(X + 1, Y, tn(hex('#e0a030'))); pos.push([X, Y]); }
  for (let x = x0; x <= x1; x += 3) R.linea(x, yT, x, yS, tn(x === x0 || x >= x1 - 1 ? C.bambuS : C.bambu));
  R.linea(x0, yT, x1, yT, tn(C.bambuS)); R.linea(x0, yT + 1, x1, yT + 1, tn(C.bambu)); R.linea(x0, Math.round((yT + yS) / 2), x1, Math.round((yT + yS) / 2), tn(C.bambuS));
  return pos;
}

// el fogón de a bordo: un cajón de ladrillo y barro sobre una losa de arena (de x a x + 34, con su base en y), la boca
// del fuego que titila, el wok con su tapa y el vapor, y la leña al lado; noche: el resplandor del fuego en el suelo
function b_fogon(R, x, y, t, tn, noche = false) {
  const bri = tn(hex('#9a5a3a')), briS = tn(hex('#6a3a26')), briL = tn(hex('#c47a52'));
  if (noche) for (let j = -10; j <= 8; j++) for (let i = -30; i <= 60; i++) { const d = Math.hypot((i - 15) / 42, j / 10); if (d < 1 && B_BAYER[((y + j) & 3) * 4 + ((x + i) & 3)] < (1 - d) * 10) R.pset(x + i, y + j, b_mez(R.pget(x + i, y + j), hex('#ff9a4a'), 0.28)); }
  R.rect(x - 2, y - 2, x + 36, y, tn(C.arenaS)); R.rect(x - 1, y - 2, x + 35, y - 2, tn(C.arena));
  R.rect(x, y - 18, x + 34, y - 3, bri);
  for (let j = 0; j < 15; j += 3) for (let i = (j / 3) % 2 ? 0 : 3; i < 34; i += 6) { R.linea(x + i, y - 18 + j, x + i, y - 16 + j, briS); }
  for (let j = 2; j < 15; j += 3) R.linea(x, y - 18 + j, x + 34, y - 18 + j, briS);
  R.rect(x, y - 18, x + 34, y - 18, briL); R.rect(x, y - 18, x, y - 3, briL);
  const fl = Math.sin(t * 13) * 0.5 + Math.sin(t * 7.3) * 0.5; R.rect(x + 8, y - 11, x + 18, y - 3, tn(hex('#1a0c08')));
  for (let i = 0; i < 9; i++) { const a = 2 + Math.round((Math.sin(t * 9 + i * 1.7) * 0.5 + 0.5) * 4 + fl); R.linea(x + 9 + i, y - 4, x + 9 + i, y - 4 - a, i % 3 === 0 ? C.fuegoL : C.fuego); }
  R.linea(x + 9, y - 4, x + 17, y - 4, C.fuegoL);
  // el wok y su tapa de madera; el vapor
  R.poligono([[x + 4, y - 19], [x + 30, y - 19], [x + 26, y - 23], [x + 8, y - 23]], tn(hex('#2a2a2e'))); R.linea(x + 8, y - 23, x + 26, y - 23, tn(hex('#5a5e66')));
  R.poligono([[x + 9, y - 24], [x + 25, y - 24], [x + 21, y - 28], [x + 13, y - 28]], tn(C.tecaL)); R.rect(x + 16, y - 30, x + 18, y - 29, tn(C.tecaS));
  R.pset(x + 3, y - 21, tn(hex('#2a2a2e'))); R.pset(x + 31, y - 21, tn(hex('#2a2a2e')));
  b_humo(R, x + 17, y - 31, t, 6, tn(hex('#d8d4cc')), tn(hex('#f4f2ee')), 26, 0.4);
  // la leña
  for (let i = 0; i < 4; i++) { R.linea(x + 38 + i * 2, y - 1, x + 46 + i * 2, y - 1 - (i % 2) * 2, tn(i % 2 ? C.tecaL : C.teca)); R.pset(x + 46 + i * 2, y - 1 - (i % 2) * 2, tn(C.bambu)); }
}

// gente pequeña de fondo (8–10 px), que trabaja: 'tira' (tira de un cabo), 'anda' (va y viene entre xa y xb),
// 'sube' (trepa por los obenques entre y y y − 20), 'remienda' (sentado, cose una red), 'sentado'
function b_persona(R, x, suelo, t, k, tipo, tn, xa = 0, xb = 0) {
  const ropa = [hex('#3a4a7a'), hex('#7a4a2a'), hex('#4a6a5a'), hex('#8a3a3a'), hex('#5a5a62')][k % 5], ropaS = b_mez(ropa, hex('#000000'), 0.35), piel = hex('#e0b088'), pelo = hex('#1a1414');
  let X = x, Y = suelo, paso = 0, brazo = 0;
  if (tipo === 'anda') { const L = Math.max(1, xb - xa), u = ((t * 9 + k * 37) % (2 * L)); X = xa + (u < L ? u : 2 * L - u); paso = Math.floor(t * 6 + k) % 2; }
  if (tipo === 'tira') brazo = Math.sin(t * 3 + k) > 0 ? 1 : 0;
  if (tipo === 'sube') { Y = suelo - Math.round((Math.sin(t * 0.7 + k) * 0.5 + 0.5) * 20); paso = Math.floor(t * 4) % 2; }
  X = Math.round(X); const sent = tipo === 'remienda' || tipo === 'sentado';
  if (sent) { R.rect(X - 1, Y - 5, X + 1, Y - 2, tn(ropa)); R.rect(X - 1, Y - 1, X + 3, Y - 1, tn(ropaS)); R.rect(X - 1, Y - 7, X + 1, Y - 6, tn(piel)); R.rect(X - 1, Y - 8, X + 1, Y - 8, tn(pelo));
    if (tipo === 'remienda') { const m = Math.sin(t * 4 + k) > 0 ? 1 : 0; R.pset(X + 2, Y - 4 + m, tn(piel)); } return; }
  R.pset(X - 1 + paso, Y, tn(hex('#2a2018'))); R.pset(X + 1 - paso, Y, tn(hex('#2a2018'))); R.rect(X - 1, Y - 2, X + 1, Y - 1, tn(ropaS));
  R.rect(X - 1, Y - 6, X + 1, Y - 3, tn(ropa)); R.pset(X + 1, Y - 6, tn(b_mez(ropa, hex('#ffffff'), 0.2)));
  R.rect(X - 1, Y - 8, X + 1, Y - 7, tn(piel)); R.rect(X - 1, Y - 9, X + 1, Y - 9, tn(pelo)); R.pset(X - 2, Y - 8, tn(pelo));
  if (tipo === 'tira') { R.pset(X + 2, Y - 6 - brazo, tn(piel)); R.pset(X + 3, Y - 7 - brazo, tn(piel)); }
  else if (tipo === 'sube') { R.pset(X - 2, Y - 7 - paso, tn(piel)); R.pset(X + 2, Y - 6 + paso, tn(piel)); }
}

// los colores de la madera, con la luz de la hora
const b_mad = (tn) => [tn(C.tecaL), tn(C.teca), tn(C.tecaS)];

const B_BANDERAS = { roja: 'bRoja', negra: 'bNegra', blanca: 'bBlanca', verde: 'bVerde', azul: 'bAzul', amarilla: 'bAmarilla', imperial: 'imperial' };

const b_colBandera = (o) => C[B_BANDERAS[o.bandera] ?? 'bRoja'] ?? C.bRoja;

// la parte fija de delante: la popa con su ala tallada, la balaustrada del fondo, el timón, el asta, la fachada de la
// popa con sus ventanas encendidas y la puerta de la cámara, la escalera y la cubierta baja con su borda
function b_popaFrente(R, hora) {
  const tn = b_tn(hora), M = b_mad(tn), oro = tn(C.dorado), oroL = tn(C.doradoL), laca = tn(C.laca), lacaS = tn(C.lacaS), negro = tn(hex('#1a120c')), luz = hora === 'dia' ? null : hex('#f8c46a');
  // la cubierta baja (a la derecha): la borda vista por dentro, con sus candeleros, los imbornales y la tapa de la porta
  R.rect(186, 112, 319, 112, M[0]); R.rect(186, 113, 319, 114, M[1]); R.rect(186, 115, 319, 115, M[2]);
  b_tablas(R, 186, 116, 320, 140, [b_mez(M[1], M[0], 0.3), b_mez(M[1], M[2], 0.25), M[2]], 31, 4);
  for (let x = 186; x < 320; x++) { R.pset(x, 116, b_mez(R.pget(x, 116), negro, 0.5)); R.pset(x, 117, b_mez(R.pget(x, 117), negro, 0.25)); }
  for (let x = 196; x < 320; x += 26) { R.rect(x, 113, x + 2, 140, M[2]); R.pset(x, 114, M[0]); R.rect(x, 113, x + 2, 113, M[0]); }
  for (let x = 210; x < 320; x += 26) { R.rect(x, 137, x + 4, 139, negro); }
  R.rect(236, 119, 252, 131, negro); R.rect(236, 119, 252, 119, M[2]); R.linea(236, 118, 252, 118, laca); R.linea(237, 117, 251, 117, lacaS);
  R.disco(244, 125, 3, tn(hex('#2a2a30'))); R.disco(244, 125, 1.5, tn(hex('#0a0a0c'))); R.pset(243, 123, tn(hex('#6a6e7a')));
  // la cubierta baja, en perspectiva, con la escotilla enrejada y la sombra de la borda
  b_tablas(R, 186, 140, 320, 180, [b_mez(M[0], M[1], 0.3), M[1], M[2]], 33, 2, 0.45);
  for (let x = 186; x < 320; x++) for (let y = 140; y < 145; y++) if (B_BAYER[(y & 3) * 4 + (x & 3)] < (145 - y) * 3) R.pset(x, y, b_mez(R.pget(x, y), negro, 0.45));
  R.rect(256, 158, 308, 172, M[2]); R.rect(257, 158, 307, 158, M[0]); for (let y = 160; y < 171; y += 2) for (let x = 259; x < 306; x += 2) { R.pset(x, y, negro); R.pset(x + 1, y, M[1]); }
  R.rect(256, 172, 308, 173, b_mez(M[2], negro, 0.5));
  b_rollo(R, 206, 146, tn, 7);
  // un barril de agua y dos tinajas junto a la borda
  for (let j = 0; j < 14; j++) { const w = 6 + Math.round(Math.sin(j / 13 * Math.PI) * 1.5); for (let i = -w; i <= w; i++) R.pset(300 + i, 132 + j, i < -w + 2 ? M[2] : i > w - 3 ? M[2] : i < 0 ? M[0] : M[1]); }
  for (const y of [134, 143]) R.linea(293, y, 307, y, tn(hex('#3a3a40')));
  for (const [x, c] of [[226, hex('#8a6a4a')], [278, hex('#6a7a6a')]]) { R.disco(x, 139, 4, tn(c)); R.disco(x - 1, 138, 2, tn(b_mez(c, hex('#ffffff'), 0.25))); R.rect(x - 2, 134, x + 2, 135, tn(b_mez(c, hex('#000000'), 0.4))); R.linea(x - 3, 143, x + 3, 143, b_mez(M[2], negro, 0.5)); }
  // la escalera de la popa a la cubierta baja
  R.linea(188, 126, 200, 150, M[2]); R.linea(189, 126, 201, 150, M[1]); for (let k = 0; k < 5; k++) { const y = 130 + k * 5, x = 190 + k * 2.4; R.linea(x - 4, y, x + 3, y, M[0]); R.linea(x - 4, y + 1, x + 3, y + 1, M[2]); }
  // la fachada de la popa: la moldura dorada, la banda tallada y lacada con su celosía, el tablazón, las ventanas y la puerta
  R.rect(0, 136, 188, 136, oroL); R.rect(0, 137, 188, 138, oro); R.rect(0, 139, 188, 139, lacaS);
  for (let y = 140; y < 148; y++) for (let x = 0; x < 188; x++) { const u = x % 10, v = y - 140, rombo = Math.abs(u - 5) + Math.abs(v - 3.5) < 3.2 && Math.abs(u - 5) + Math.abs(v - 3.5) > 2;
    R.pset(x, y, rombo ? oro : v === 7 ? lacaS : (u === 0 ? lacaS : laca)); }
  R.rect(0, 148, 188, 148, oro);
  b_tablas(R, 0, 149, 188, 180, M, 37, 5);
  for (const wx of [14, 60, 148]) {
    R.rect(wx - 2, 151, wx + 25, 168, oro); R.rect(wx - 1, 152, wx + 24, 167, M[2]);
    for (let y = 153; y < 167; y++) for (let x = wx; x < wx + 24; x++) R.pset(x, y, luz ? b_mez(luz, hex('#e0783a'), (y - 153) / 16) : (y < 158 ? tn(hex('#4a3a30')) : tn(hex('#2a1e18'))));
    for (let x = wx + 3; x < wx + 24; x += 4) R.linea(x, 153, x, 166, M[2]); for (let y = 156; y < 167; y += 4) R.linea(wx, y, wx + 23, y, M[2]);
    R.rect(wx - 3, 168, wx + 26, 169, M[0]); R.rect(wx - 3, 170, wx + 26, 170, M[2]); }
  // la puerta de la cámara de popa: dos hojas lacadas con clavos dorados, el dintel y el umbral
  R.rect(98, 149, 128, 151, oro); R.rect(100, 152, 126, 180, lacaS); R.rect(101, 153, 112, 180, laca); R.rect(114, 153, 125, 180, laca); R.linea(113, 153, 113, 180, negro);
  for (let y = 157; y < 180; y += 5) for (const x of [104, 108, 117, 121]) R.pset(x, y, oroL);
  R.rect(110, 165, 111, 168, oro); R.rect(115, 165, 116, 168, oro); R.rect(101, 153, 125, 153, b_mez(laca, hex('#ffffff'), 0.2));
  // la cubierta de la popa (y 124–136) en hileras finas, con la luz en el canto de delante
  b_tablas(R, 40, 124, 188, 136, [b_mez(M[0], M[1], 0.2), M[1], M[2]], 35, 2, 0.35);
  R.rect(40, 135, 188, 135, M[0]);
  // la balaustrada del fondo de la popa (por detrás de los personajes)
  R.rect(52, 115, 186, 115, M[0]); R.rect(52, 116, 186, 116, M[1]); R.rect(52, 123, 186, 123, M[2]);
  for (let x = 54; x < 186; x += 6) { R.rect(x, 117, x + 1, 122, M[1]); R.pset(x + 1, 118, M[2]); R.pset(x, 117, M[0]); }
  for (let x = 52; x < 187; x += 24) { R.rect(x, 113, x + 2, 123, M[2]); R.rect(x, 112, x + 2, 112, oro); }
  // el ala alta y curva de la popa, tallada, con su panel lacado y el sol dorado
  const ala = [[0, 82], [8, 80], [20, 84], [32, 94], [42, 106], [50, 118], [56, 124], [56, 136], [0, 136]];
  R.poligono(ala, (x, y) => { const v = h(x >> 1, y, 961); return v < 0.12 ? M[2] : (y + Math.round(x * 0.35)) % 7 === 0 ? M[2] : x > 44 ? M[2] : M[1]; });
  for (let i = 0; i + 1 < ala.length - 2; i++) { R.linea(ala[i][0], ala[i][1], ala[i + 1][0], ala[i + 1][1], oroL); R.linea(ala[i][0], ala[i][1] + 1, ala[i + 1][0], ala[i + 1][1] + 1, oro); R.linea(ala[i][0], ala[i][1] + 2, ala[i + 1][0], ala[i + 1][1] + 2, M[2]); }
  R.poligono([[2, 92], [14, 92], [28, 104], [38, 118], [38, 130], [2, 130]], laca);
  R.linea(2, 92, 14, 92, oro); R.linea(14, 92, 28, 104, oro); R.linea(28, 104, 38, 118, oro); R.linea(38, 118, 38, 130, oro); R.linea(2, 130, 38, 130, oro);
  R.disco(16, 112, 6, oro); R.disco(16, 112, 4, oroL); R.disco(15, 111, 1.5, tn(hex('#fff4c0')));
  for (let a = 0; a < 6.28; a += 0.785) R.linea(16 + Math.cos(a) * 7, 112 + Math.sin(a) * 7, 16 + Math.cos(a) * 9, 112 + Math.sin(a) * 9, oro);
  for (const [cx, cy] of [[6, 124], [28, 124]]) { R.pset(cx, cy, oroL); R.pset(cx + 1, cy - 1, oro); R.pset(cx + 2, cy, oro); R.pset(cx + 3, cy - 1, oro); R.pset(cx + 4, cy, oroL); }
  // el brazo del farol de popa
  R.linea(10, 84, 4, 76, M[2]); R.linea(4, 76, 14, 74, M[2]); R.pset(14, 75, oro);
  // el timón: la cabeza de la caña del timón con sus zunchos y la caña larga, a la altura de la mano
  R.rect(68, 110, 73, 130, M[1]); R.rect(68, 110, 69, 130, M[0]); R.rect(72, 110, 73, 130, M[2]); R.rect(67, 109, 74, 109, oro);
  for (const y of [114, 122, 128]) R.rect(67, y, 74, y, tn(hex('#2a2a30')));
  R.linea(73, 116, 110, 121, M[0]); R.linea(73, 117, 110, 122, M[1]); R.linea(73, 118, 110, 123, M[2]); R.rect(110, 120, 113, 123, M[2]); R.rect(110, 120, 112, 121, M[0]);
  // el asta de la bandera, con su perilla dorada y la driza
  R.rect(57, 22, 58, 130, M[1]); R.linea(57, 22, 57, 130, M[0]); R.rect(56, 128, 59, 130, M[2]); R.disco(57.5, 20.5, 1.8, oro); R.pset(57, 19, oroL);
  R.linea(60, 24, 62, 127, tn(hex('#b89868'))); R.rect(61, 126, 63, 127, M[2]);
}

function b_popaGeneral(R, t, o, hora) {
  const HOR = 70, P = B_HORAS[hora], tn = b_tn(hora), sol = hora === 'dia' ? [236, 52] : hora === 'noche' ? [226, 34] : [212, 60];
  R.copiar(b_capa(R, 'popaG|fondo|' + hora, () => { b_cieloFijo(R, HOR, hora, sol[0], sol[1]); b_marFijo(R, HOR, 180, hora); }));
  b_nubes(R, t, HOR, hora, hora === 'gris' ? 1.6 : 1);
  b_marVivo(R, t, HOR, 180, hora, P.astro ? sol[0] : null);
  b_gaviotas(R, t, 5, 26, 62, hora === 'noche' ? hex('#3a4a6a') : hex('#f4f0e8'), hora === 'noche' ? hex('#2a3452') : hex('#3a3440'));
  const vel = P.mar[0], luz = hora;
  // en el horizonte, decenas de velas rojas diminutas (y dos barcos imperiales que viran para no acercarse)
  for (let k = 0; k < 34; k++) { const x = ((h(k, 1, 951) * 360 + t * (0.5 + h(k, 2, 951) * 0.6)) % 360) - 20, y = HOR + Math.round(h(k, 3, 951) * 7), s = y > HOR + 4 ? 2 : 1;
    if (x < 46 || (x > 220 && x < 300 && y < HOR + 3)) continue; b_velita(R, x, y, s, t, k, C.velaRoja, vel, 0.5 - (y - HOR) * 0.05); }
  if (o.imperiales !== false) for (let i = 0; i < 2; i++) { const vira = Math.min(1, Math.max(0, (t - 1.2 - i * 0.8) / 2)), x = 250 + i * 24 + vira * 6;
    c_barcoImperial(R, x, HOR + 2, t, { escala: 0.12, dir: vira > 0.5 ? 1 : -1, lejos: 0.6, luz }); }
  // a media distancia y cerca, los juncos de la flota con sus velas rojas de listones, sus estelas y sus botes
  const flota = [[118, 78, 0.15], [236, 79, 0.16], [72, 81, 0.17], [300, 82, 0.18], [168, 84, 0.2], [96, 90, 0.23], [200, 92, 0.25], [262, 97, 0.28], [150, 99, 0.3], [206, 108, 0.38], [292, 114, 0.5]];
  const botes = [[64, 101, 1], [128, 106, -1], [244, 104, 1]];
  let bi = 0;
  for (let k = 0; k < flota.length; k++) { const [bx, ag, s] = flota[k], x = bx + t * (0.4 + s) + Math.sin(t * 0.3 + k) * 2, cab = Math.sin(t * 1.2 + k * 1.7) * s * 2;
    while (bi < botes.length && botes[bi][1] < ag) { const [x0, y0, d] = botes[bi]; b_bote(R, x0 + t * 3 * d, y0, t, d, bi, tn, vel, 0.25); bi++; }
    const r = c_junco(R, x, ag + cab, t, { escala: s, dir: 1, bandera: 'roja', lejos: Math.max(0, 0.5 - s), luz, estela: true, reflejo: true, cabecea: true, faroles: hora === 'noche' });
    if (s >= 0.35 && r && r.cubierta) { b_persona(R, x - 6, r.cubierta, t, k, 'tira', tn); b_persona(R, x + 8, r.cubierta, t, k + 2, 'anda', tn, x + 2, x + 14); } }
  while (bi < botes.length) { const [x0, y0, d] = botes[bi]; b_bote(R, x0 + t * 3 * d, y0, t, d, bi, tn, vel, 0.2); bi++; }
  b_pegar(R, b_capa(R, 'popaG|frente|' + hora, () => b_popaFrente(R, hora), true));
  // la bandera roja enorme en su asta (o a media asta), y los faroles
  const yb = o.mediaAsta ? 64 : 24;
  b_bandera(R, 58, yb, 62, 32, t, b_colBandera(o), 1, hora === 'gris' ? 0.6 : 1);
  const enc = hora !== 'dia';
  b_farol(R, 14, 76, 10, t, tn, enc, 0, 1.3); b_farol(R, 186, 137, 6, t, tn, enc, 2, 0.8); b_farol(R, 0, 137, 6, t, tn, enc, 4, 0.8);
  return { suelo: 150, sueloPopa: 132, popa: [60, 180], libre: [40, 260], cubiertaBaja: [204, 300], horizonte: HOR, sol: P.astro ? sol : null,
    timon: [110, 121], asta: [57, 22], bandera: [58, yb, 120, yb + 32], puertaCamara: [100, 126, 180], escalera: [[200, 150], [188, 126]], borda: 112 };
}

// la balaustrada tallada del borde de la popa, por delante de quien está en ella
function b_popaGeneralDelante(R, t, o, hora) {
  const tn = b_tn(hora), M = b_mad(tn), oro = tn(C.dorado), oroL = tn(C.doradoL);
  R.rect(52, 127, 186, 127, M[0]); R.rect(52, 128, 186, 128, M[1]); R.rect(52, 129, 186, 129, M[2]);
  for (let x = 55; x < 186; x += 5) { R.rect(x, 130, x + 1, 135, M[1]); R.pset(x, 130, M[0]); R.pset(x + 1, 133, M[2]); R.pset(x, 132, M[0]); }
  for (let x = 52; x < 188; x += 24) { R.rect(x, 125, x + 2, 135, M[2]); R.pset(x, 126, M[0]); R.rect(x - 1, 124, x + 3, 124, oro); R.pset(x + 1, 123, oroL); }
}

// el casco visto desde arriba: la regala, la cubierta de tablas que convergen hacia la proa, las escotillas, los
// cañones asomando por las bordas, los rollos de cabo, los barriles; el trinquete con su vela vista desde arriba
function b_cascoArriba(R, hora) {
  const tn = b_tn(hora), M = b_mad(tn), negro = tn(hex('#1a120c'));
  const bordes = (y) => { const u = (y - 68) / 112; return [130 - u * 72, 190 + u * 72]; };
  // el casco por fuera (la tablazón que asoma) y la regala
  for (let y = 66; y < 180; y++) { const [l, r] = bordes(y), sobra = 4 + (y - 66) * 0.04;
    for (let x = Math.floor(l - sobra); x <= Math.ceil(r + sobra); x++) { const fuera = x < l || x > r; R.pset(x, y, fuera ? ((y + (x < 160 ? x : -x)) % 5 === 0 ? M[2] : b_mez(M[1], negro, 0.25)) : M[1]); } }
  R.rect(126, 64, 194, 67, M[2]); R.rect(128, 64, 192, 64, M[0]);
  // la cubierta: tablas que convergen hacia un punto de fuga por delante de la proa
  for (let y = 72; y < 180; y++) { const [l, r] = bordes(y), l2 = l + 4, r2 = r - 4;
    for (let x = Math.ceil(l2); x <= Math.floor(r2); x++) { const u = (x - 160) / (y + 60) * 26, f = u - Math.floor(u), tab = Math.floor(u), corte = (y + tab * 13) % 37 === 0;
      let c = f < 0.12 || corte ? M[2] : (tab & 1) ? b_mez(M[1], M[0], 0.25) : M[1]; if (h(x >> 1, y >> 1, 971) < 0.08) c = b_mez(c, M[2], 0.5); R.pset(x, y, c); }
    for (const [a, b] of [[l, l2], [r2, r]]) for (let x = Math.round(a); x <= Math.round(b); x++) R.pset(x, y, x === Math.round(a) || x === Math.round(b) ? M[2] : M[0]); }
  // la sombra de la regala de babor sobre la cubierta
  for (let y = 72; y < 180; y++) { const [l] = bordes(y); for (let i = 5; i < 9; i++) if (B_BAYER[(y & 3) * 4 + ((Math.round(l) + i) & 3)] < (9 - i) * 3) R.pset(Math.round(l) + i, y, b_mez(R.pget(Math.round(l) + i, y), negro, 0.4)); }
  // escotillas enrejadas y un tambucho
  const escot = (x0, y0, x1, y1) => { R.rect(x0 - 1, y0 - 1, x1 + 1, y1 + 2, negro); R.rect(x0 - 1, y0 - 1, x1 + 1, y0 - 1, M[0]); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, (x + y) % 3 === 0 ? negro : (x % 3 === 0 || y % 3 === 0) ? M[2] : M[1]); };
  escot(146, 102, 174, 114); escot(150, 124, 170, 132);
  // los cañones de las dos bordas, asomando hacia fuera
  for (const y of [86, 112, 138]) { const [l, r] = bordes(y); for (const [x0, d] of [[l + 6, -1], [r - 6, 1]]) { R.rect(Math.min(x0, x0 - d * 8), y - 2, Math.max(x0, x0 - d * 8), y + 2, M[2]); for (let i = -2; i < 14; i++) { const X = Math.round(x0 + d * (i - 6)); R.pset(X, y - 1, tn(hex('#5a5e68'))); R.pset(X, y, tn(hex('#2a2a30'))); R.pset(X, y + 1, tn(hex('#16161a'))); } } }
  // barriles y rollos de cabo vistos desde arriba
  for (const [x, y, r] of [[140, 92, 4], [180, 94, 4], [136, 146, 5], [190, 150, 3]]) { R.disco(x, y, r, M[2]); R.disco(x, y, r - 1, M[0]); R.disco(x, y, r - 2, M[1]); R.pset(x, y, M[2]); }
  for (const [x, y] of [[176, 138], [120, 170], [204, 170]]) for (let k = 0; k < 3; k++) for (let a = 0; a < 6.28; a += 0.2) R.pset(Math.round(x + Math.cos(a) * (5 - k * 1.5)), Math.round(y + Math.sin(a) * (4 - k)), tn(k % 2 ? hex('#8a7048') : hex('#c8aa74')));
  // el trinquete visto desde arriba: el palo, la vela recogida en abanico hacia estribor y sus listones
  R.poligono([[160, 82], [214, 72], [222, 78], [162, 90]], (x, y) => ((x * 2 + y) % 6 === 0 ? tn(C.velaRojaS) : y < 78 ? tn(C.velaRojaL) : tn(C.velaRoja)));
  for (let i = 0; i < 6; i++) R.linea(161, 84 + i, 214 + i * 1.4, 72 + i * 1.2, tn(C.bambu));
  R.disco(160, 86, 3, M[2]); R.disco(160, 86, 2, M[1]); R.pset(159, 85, M[0]);
  // los ojos pintados de la proa, que asoman por los lados del frontal
  for (const x of [130, 186]) { R.disco(x + 2, 69, 2, tn(hex('#f0ece0'))); R.pset(x + 2, 69, tn(hex('#1a1414'))); }
}

function b_popaCerca(R, t, o, hora) {
  const HOR = 28, P = B_HORAS[hora], tn = b_tn(hora), sol = hora === 'dia' ? [236, 52] : [204, 22], cierra = Math.min(1, Math.max(0, o.cierra ?? 0.4)), humo = o.humo ?? 0.6, vel = P.mar[0];
  R.copiar(b_capa(R, 'popaC|fondo|' + hora, () => { b_cieloFijo(R, HOR, hora, sol[0], hora === 'dia' ? 12 : 20); b_marFijo(R, HOR, 180, hora); }));
  b_nubes(R, t, HOR, hora, 0.8);
  b_marVivo(R, t, HOR, 180, hora, null);
  // el horizonte cuajado de velas, y lejos, humo y fogonazos de una armada que no consigue acercarse
  for (let k = 0; k < 46; k++) { const x = ((h(k, 1, 981) * 340 + t * 0.4) % 340) - 10, y = HOR + 1 + Math.round(h(k, 2, 981) * 8); if (x > 266 && y < 46) continue; b_velita(R, x, y, y > HOR + 5 ? 2 : 1, t, k, C.velaRoja, vel, 0.4); }
  if (humo > 0) for (const [x, k] of [[56, 0], [236, 1]]) { c_barcoImperial(R, x, HOR + 2, t, { escala: 0.1, dir: k ? -1 : 1, lejos: 0.6, luz: hora });
    b_humo(R, x + 3, HOR - 1, t, Math.round(4 * humo), b_mez(P.cielo[4], hex('#d8d0c8'), 0.6), b_mez(P.cielo[4], hex('#f8f0e8'), 0.6), 14, 0.6, k);
    if (Math.sin(t * 2.3 + k * 2) > 0.92) { R.pset(x + 5, HOR - 2, C.fuegoL); R.pset(x + 6, HOR - 2, C.fuego); } }
  // el círculo de juncos alrededor (los de arriba, lejos y pequeños; los de los lados, grandes), que se cierra con o.cierra
  const f = 1 - 0.28 * cierra, barcos = [];
  for (let k = 0; k < 18; k++) { const a = k / 18 * Math.PI * 2 + 0.17 + t * 0.012, X = 160 + Math.cos(a) * 172 * f, Y = 104 + Math.sin(a) * 74 * f;
    if (Y < HOR + 6 || Y > 176) continue; const s = 0.12 + (Y - 30) / 150 * 0.42, mitad = 34 + (Y - 68) * 0.66 + s * 60; if (Math.abs(X - 160) < mitad) continue; barcos.push([Y, X, s, Math.sin(a) > 0 ? -1 : 1, k]); }
  barcos.sort((a, b) => a[0] - b[0]);
  for (const [Y, X, s, d, k] of barcos) { const r = c_junco(R, X, Y + Math.sin(t * 1.3 + k) * s * 2, t, { escala: s, dir: d, bandera: 'roja', lejos: Math.max(0, 0.4 - s), luz: hora, estela: true, cabecea: true });
    if (s > 0.3 && r && r.cubierta) b_persona(R, X, r.cubierta, t, k, 'tira', tn); }
  // los botes de remos que corren entre los juncos hacia el centro
  for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + 0.6, u = ((t * 0.06 + k * 0.37) % 1), rr = 1 - 0.45 * u, X = 160 + Math.cos(a) * 140 * f * rr, Y = 104 + Math.sin(a) * 64 * f * rr;
    if (Y < HOR + 8 || Math.abs(X - 160) < 40 + (Y - 68) * 0.66) continue; b_bote(R, X, Y, t, Math.cos(a) > 0 ? -1 : 1, k, tn, vel, Math.max(0, 0.3 - (Y - 30) / 300)); }
  // la estela y la espuma a lo largo de nuestro casco
  for (let k = 0; k < 40; k++) { const y = 70 + ((k * 9 + t * 30) % 112), lado = k % 2 ? 1 : -1, x = 160 + lado * (32 + (y - 68) * 0.66 + 4 + h(k, 1, 983) * 3); R.pset(x, y, P.brillo[0]); R.pset(x + lado, y + 1, P.brillo[1]); }
  b_pegar(R, b_capa(R, 'popaC|casco|' + hora, () => b_cascoArriba(R, hora), true));
  // la gente pequeña de la cubierta, lejos de nosotros, que trabaja
  b_persona(R, 142, 100, t, 1, 'tira', tn); b_persona(R, 178, 104, t, 2, 'anda', tn, 172, 186); b_persona(R, 166, 122, t, 3, 'tira', tn);
  b_bandera(R, 160, 74, 14, 6, t, b_colBandera(o), 1, 1);
  b_vergaArriba(R, t, hora);
  return { suelo: 160, libre: [80, 240], horizonte: HOR, cubierta: [[130, 68], [190, 68], [262, 180], [58, 180]], escotilla: [146, 102, 174, 114], trinquete: [160, 86], verga: [0, 146, 70, 180] };
}

// el penol de nuestra verga y sus cabos, en la esquina de abajo a la izquierda (estamos en lo alto del palo)
function b_vergaArriba(R, t, hora) {
  const tn = b_tn(hora), M = b_mad(tn);
  R.poligono([[-2, 140], [6, 138], [74, 176], [70, 182], [-2, 150]], (x, y) => ((x + y * 2) % 9 === 0 ? M[2] : y > 0.55 * x + 143 ? M[2] : M[0]));
  for (const x of [14, 40, 58]) { const y = 140 + x * 0.55; R.linea(x, y - 2, x + 2, y + 5, tn(hex('#c8aa74'))); R.linea(x + 1, y - 2, x + 3, y + 5, tn(hex('#8a7048'))); }
  const s = Math.sin(t * 1.6) * 2; R.linea(30, 157, 34 + s, 180, tn(hex('#b89868'))); R.linea(52, 168, 48 + s, 180, tn(hex('#8a7048')));
}

function b_cubiertaFrente(R, hora) {
  const tn = b_tn(hora), M = b_mad(tn), negro = tn(hex('#1a120c')), oro = tn(C.dorado), laca = tn(C.laca);
  // los palos: el mayor (x 104) y el trinquete (x 236), con sus zunchos y sus gallardetes (debajo de la barra del año)
  for (const [x, y0, w] of [[102, 18, 4], [235, 30, 3]]) { R.rect(x, y0, x + w - 1, 140, M[1]); R.linea(x, y0, x, 140, M[0]); R.linea(x + w - 1, y0, x + w - 1, 140, M[2]); for (let y = y0 + 12; y < 136; y += 18) R.rect(x - 1, y, x + w, y + 1, tn(hex('#2a2a30'))); R.rect(x - 1, y0 - 1, x + w, y0, oro); }
  // los obenques con sus flechastes
  for (const [xs, top, xm] of [[[82, 90], 42, 102], [[116, 124], 42, 105], [[220], 52, 235], [[252], 52, 237]]) { for (const x of xs) R.linea(x, 104, xm, top, tn(hex('#5a4630')));
    if (xs.length > 1) for (let y = 98; y > top + 6; y -= 5) { const u = (104 - y) / (104 - top), a = xs[0] + (xm - xs[0]) * u, b = xs[1] + (xm - xs[1]) * u; R.linea(a, y, b, y, tn(hex('#7a6448'))); } }
  // la borda vista por dentro: la regala, las tablas, los candeleros, las portas y los imbornales
  R.rect(0, 104, 319, 104, M[0]); R.rect(0, 105, 319, 106, M[1]); R.rect(0, 107, 319, 107, M[2]);
  b_tablas(R, 0, 108, 320, 130, [b_mez(M[1], M[0], 0.3), b_mez(M[1], M[2], 0.2), M[2]], 41, 4);
  for (let x = 0; x < 320; x++) { R.pset(x, 108, b_mez(R.pget(x, 108), negro, 0.5)); R.pset(x, 109, b_mez(R.pget(x, 109), negro, 0.25)); }
  for (let x = 8; x < 320; x += 28) { R.rect(x, 105, x + 2, 130, M[2]); R.pset(x, 106, M[0]); }
  for (const x of [150, 268]) { R.rect(x, 113, x + 14, 123, negro); R.linea(x, 112, x + 14, 112, laca); }
  for (let x = 20; x < 320; x += 34) R.rect(x, 127, x + 4, 129, negro);
  // la cubierta en perspectiva, con la sombra de la borda y una escotilla enrejada
  b_tablas(R, 0, 130, 320, 180, [b_mez(M[0], M[1], 0.3), M[1], M[2]], 43, 2, 0.4);
  for (let x = 0; x < 320; x++) for (let y = 130; y < 136; y++) if (B_BAYER[(y & 3) * 4 + (x & 3)] < (136 - y) * 2.6) R.pset(x, y, b_mez(R.pget(x, y), negro, 0.45));
  R.rect(184, 160, 248, 172, M[2]); R.rect(185, 160, 247, 160, M[0]); for (let y = 162; y < 171; y += 2) for (let x = 187; x < 246; x += 2) { R.pset(x, y, negro); R.pset(x + 1, y, M[1]); } R.rect(184, 173, 248, 174, b_mez(M[2], negro, 0.5));
  // cestas de arroz y tinajas
  for (const [x, w] of [[50, 9], [66, 8]]) { for (let j = 0; j < 12; j++) for (let i = -w; i <= w; i++) R.pset(x + i, 130 + j, (i + j) % 3 === 0 ? tn(hex('#8a6a3a')) : i < -w + 2 ? tn(hex('#9a7a44')) : tn(hex('#c8a464'))); R.rect(x - w + 1, 129, x + w - 1, 130, tn(hex('#f0ece0'))); for (let i = -w + 2; i < w; i += 2) R.pset(x + i, 129, tn(hex('#d8d0c0'))); R.linea(x - w, 142, x + w, 142, negro); }
  for (const [x, c] of [[82, hex('#5a7a6a')], [91, hex('#8a5a3a')]]) { R.disco(x, 136, 4.5, tn(c)); R.disco(x - 1, 135, 2.2, tn(b_mez(c, hex('#ffffff'), 0.3))); R.rect(x - 2, 130, x + 2, 131, tn(b_mez(c, hex('#000000'), 0.4))); R.linea(x - 4, 141, x + 4, 141, negro); }
  // el altar pequeño al pie del palo mayor: la hornacina lacada con su tejadillo, las naranjas y el incensario
  R.rect(110, 124, 128, 141, tn(C.lacaS)); R.rect(111, 125, 127, 140, laca); R.rect(113, 128, 125, 137, tn(hex('#2a1010'))); R.poligono([[107, 124], [131, 124], [127, 119], [111, 119]], tn(hex('#2a4a3a'))); R.linea(107, 124, 131, 124, oro); R.linea(111, 119, 127, 119, oro);
  R.disco(116, 135, 1.6, tn(hex('#f08a2a'))); R.disco(120, 135, 1.6, tn(hex('#f08a2a'))); R.disco(118, 133, 1.6, tn(hex('#f8a83a'))); R.rect(121, 131, 124, 136, tn(hex('#8a7a5a'))); R.linea(122, 126, 122, 131, tn(hex('#c84a2a'))); R.linea(124, 127, 124, 131, tn(hex('#c84a2a')));
  b_rollo(R, 140, 142, tn, 7);
  b_canon(R, 170, 141, 1, tn);
  // las redes colgadas de la borda, con sus corchos
  for (let y = 104; y < 128; y++) for (let x = 192; x < 218; x++) { const w = 26 - (y - 104) * 0.3; if (x - 192 > w) continue; if ((x + y) % 4 === 0 || (x - y + 400) % 4 === 0) R.pset(x, y, tn(hex('#8a7a5a'))); }
  for (const x of [194, 202, 210]) { R.rect(x, 104, x + 2, 106, tn(hex('#e0a83a'))); R.pset(x, 104, tn(hex('#f8d070'))); }
  // los cubos
  for (const x of [222, 232]) { R.poligono([[x - 4, 132], [x + 4, 132], [x + 3, 141], [x - 3, 141]], M[1]); R.linea(x - 4, 132, x + 4, 132, M[0]); R.linea(x - 4, 135, x + 4, 135, tn(hex('#3a3a40'))); R.linea(x - 3, 139, x + 3, 139, tn(hex('#3a3a40'))); R.linea(x - 4, 131, x, 127, M[2]); R.linea(x, 127, x + 4, 131, M[2]); }
}

function b_cubiertaGeneral(R, t, o, hora) {
  const HOR = 84, P = B_HORAS[hora], tn = b_tn(hora), sol = hora === 'noche' ? [196, 26] : hora === 'atardecer' ? [180, 74] : [196, 22], vel = P.mar[0];
  R.copiar(b_capa(R, 'cubG|fondo|' + hora, () => { b_cieloFijo(R, HOR, hora, sol[0], sol[1]); b_marFijo(R, HOR, 110, hora); }));
  b_nubes(R, t, HOR, hora, 1.2);
  b_marVivo(R, t, HOR, 104, hora, P.astro ? sol[0] : null);
  b_gaviotas(R, t, 4, 30, 70, hora === 'noche' ? hex('#3a4a6a') : hex('#f4f0e8'), hex('#3a3440'), 7);
  for (let k = 0; k < 18; k++) { const x = ((h(k, 1, 991) * 340 + t * 0.6) % 340) - 10, y = HOR + Math.round(h(k, 2, 991) * 6); b_velita(R, x, y, y > HOR + 3 ? 2 : 1, t, k, C.velaRoja, vel, 0.4); }
  for (const [x, ag, s] of [[30, 96, 0.22], [178, 98, 0.26], [292, 100, 0.3]]) c_junco(R, x + t * 0.8, ag + Math.sin(t * 1.2 + x) * 0.6, t, { escala: s, dir: 1, lejos: 0.2, luz: hora, estela: true, cabecea: true, faroles: hora === 'noche' });
  // las dos velas de listones, que respiran con el viento (cortadas antes de la zona de Atom y por debajo del año)
  const pl = o.pliega ?? 0;
  b_vela(R, 104, 30, 94, 46, 52, t, { tn, pliega: pl });
  b_vela(R, 236, 42, 96, 28, 30, t, { tn, pliega: pl, listones: 6 });
  b_pegar(R, b_capa(R, 'cubG|frente|' + hora, () => b_cubiertaFrente(R, hora), true));
  // gallardetes en los topes
  b_bandera(R, 105, 19, 12, 3, t, b_colBandera(o), 1, 0.8); b_bandera(R, 237, 31, 9, 3, t, b_colBandera(o), 1, 0.8);
  // la ropa tendida entre los obenques, que se mece
  const tend = (x) => 96 + Math.round(Math.sin((x - 126) / (224 - 126) * Math.PI) * 5);
  R.linea(126, 96, 175, tend(175), tn(hex('#b89868'))); R.linea(175, tend(175), 224, 97, tn(hex('#b89868')));
  for (const [x, c, w] of [[134, hex('#3a5a9a'), 7], [148, hex('#e8e0d0'), 5], [160, hex('#b8382a'), 8], [176, hex('#4a6a4a'), 6], [190, hex('#d8c8a0'), 7], [205, hex('#3a3a5a'), 5]]) {
    const y = tend(x), sw = Math.round(Math.sin(t * 2.4 + x * 0.3) * 1.4); for (let j = 0; j < w + 2; j++) for (let i = 0; i < w; i++) R.pset(x + i + Math.round(sw * j / (w + 2)), y + j, tn(j === 0 ? b_mez(c, hex('#ffffff'), 0.2) : i === w - 1 ? b_mez(c, hex('#000000'), 0.3) : c));
    R.pset(x, y, tn(hex('#d8c8a0'))); R.pset(x + w - 1, y, tn(hex('#d8c8a0'))); }
  // el fogón con su humo, el incienso del altar y las gallinas en sus jaulas
  b_fogon(R, 8, 142, t, tn, hora === 'noche');
  b_humo(R, 122, 125, t, 4, tn(hex('#c8c0b8')), tn(hex('#e8e4e0')), 16, 0.3, 3);
  const g1 = b_jaula(R, 250, 120, 300, 141, t, 3, tn, 0); b_jaula(R, 258, 106, 292, 119, t, 2, tn, 3);
  return { suelo: 152, libre: [30, 270], horizonte: HOR, borda: 104, fogon: [8, 142, 42], jaulas: [[250, 120, 300, 141], [258, 106, 292, 119]], gallinas: g1, altar: [119, 141], canon: [170, 141],
    palos: [104, 236], ropa: [126, 224, 96], escotilla: [184, 160, 248, 172] };
}

function b_cubiertaGeneralDelante(R, t, o, hora) {
  const tn = b_tn(hora), M = b_mad(tn);
  R.rect(0, 170, 319, 170, M[0]); R.rect(0, 171, 319, 172, M[1]); R.rect(0, 173, 319, 173, M[2]);
  b_tablas(R, 0, 174, 320, 180, [M[1], b_mez(M[1], M[2], 0.3), M[2]], 47, 3);
  for (let x = 40; x < 320; x += 46) { R.rect(x, 168, x + 3, 180, M[2]); R.rect(x, 167, x + 3, 167, tn(C.dorado)); }
  b_canon(R, 24, 170, -1, tn, 1.25);
}

// la noche junto a la borda: el fogón, las jaulas, el farol y las esteras donde duerme la gente
function b_rinconFijo(R, hora) {
  const tn = b_tn(hora), M = b_mad(tn), negro = tn(hex('#1a120c')), P = B_HORAS[hora], HOR = 62;
  b_cieloFijo(R, HOR, hora, 214, 30); b_marFijo(R, HOR, 80, hora);
  // la borda de cerca: la regala gruesa, el tablazón y los candeleros
  R.rect(0, 78, 319, 79, M[0]); R.rect(0, 80, 319, 82, M[1]); R.rect(0, 83, 319, 83, M[2]);
  b_tablas(R, 0, 84, 320, 128, [b_mez(M[1], M[0], 0.3), b_mez(M[1], M[2], 0.2), M[2]], 51, 6);
  for (let x = 0; x < 320; x++) for (let y = 84; y < 88; y++) R.pset(x, y, b_mez(R.pget(x, y), negro, 0.4 - (y - 84) * 0.1));
  for (let x = 24; x < 320; x += 44) { R.rect(x, 80, x + 4, 128, M[2]); R.rect(x, 80, x + 1, 128, M[1]); R.rect(x - 1, 78, x + 5, 78, M[0]); }
  R.rect(140, 96, 160, 110, negro); R.linea(140, 95, 160, 95, tn(C.laca));
  // la cubierta
  b_tablas(R, 0, 128, 320, 180, [b_mez(M[0], M[1], 0.3), M[1], M[2]], 53, 3, 0.45);
  for (let x = 0; x < 320; x++) for (let y = 128; y < 134; y++) if (B_BAYER[(y & 3) * 4 + (x & 3)] < (134 - y) * 2.6) R.pset(x, y, b_mez(R.pget(x, y), negro, 0.5));
  // las esteras: la de la familia que duerme (a la izquierda), la vacía del centro y una más a la derecha
  const estera = (x0, x1, y0, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0 + (y1 - y) * 0.3; x <= x1 - (y1 - y) * 0.3; x++) R.pset(x, y, (Math.round(x) + y) % 3 === 0 ? tn(hex('#a88a4a')) : (y - y0) % 2 ? tn(hex('#d8bc78')) : tn(hex('#c8aa68'))); R.linea(x0, y1 + 1, x1, y1 + 1, tn(hex('#6a5a30'))); };
  estera(44, 116, 146, 158); estera(132, 206, 150, 162);
  // la familia que duerme: dos bultos tapados con una colcha azul y una almohada
  R.rect(50, 147, 58, 151, tn(hex('#d8d0c0'))); for (const [x, w] of [[58, 22], [84, 18]]) { for (let j = 0; j < 7; j++) for (let i = 0; i < w; i++) R.pset(x + i, 145 + j + Math.round(Math.sin(i / w * Math.PI) * -2), tn(j < 2 ? hex('#5a7ab8') : (i + j) % 5 === 0 ? hex('#2a3a6a') : hex('#3a5a9a'))); }
  R.rect(54, 144, 58, 147, tn(hex('#1a1414'))); R.rect(80, 145, 84, 148, tn(hex('#1a1414')));
  // un cañón amarrado a la borda
  b_canon(R, 112, 132, -1, tn, 1.1);
  // un rollo de cabo
  b_rollo(R, 224, 140, tn, 8);
  // el palo de mesana delante de la borda (del que cuelga el farol), con sus zunchos y la cabilla
  R.rect(184, 0, 189, 134, M[1]); R.linea(184, 0, 184, 134, M[0]); R.linea(189, 0, 189, 134, M[2]); for (let y = 12; y < 130; y += 22) R.rect(183, y, 190, y + 1, tn(hex('#2a2a30')));
  R.rect(190, 42, 197, 43, M[2]); R.pset(197, 41, M[0]); R.rect(182, 134, 191, 136, M[2]);
  for (let y = 100; y < 124; y += 4) { R.linea(178, y, 183, y, tn(hex('#b89868'))); R.pset(178, y + 1, tn(hex('#8a7048'))); }
  // pescado secándose en un cordel sobre la borda, y una red colgada con sus corchos
  R.linea(52, 90, 92, 93, tn(hex('#b89868'))); R.linea(92, 93, 132, 90, tn(hex('#b89868')));
  for (let k = 0; k < 7; k++) { const x = 58 + k * 11, y = 92 + (k > 3 ? 6 - k : k) * 0.4; R.linea(x, y, x, y + 2, tn(hex('#8a7048'))); R.poligono([[x - 2, y + 3], [x + 2, y + 3], [x + 1, y + 11], [x - 1, y + 11]], tn(hex('#a8a090'))); R.pset(x - 1, y + 4, tn(hex('#d8d4c8'))); R.pset(x, y + 12, tn(hex('#6a6458'))); R.pset(x - 1, y + 12, tn(hex('#6a6458'))); R.pset(x + 1, y + 12, tn(hex('#6a6458'))); }
  for (let y = 84; y < 112; y++) for (let x = 250; x < 300; x++) { const w = 50 - (y - 84) * 0.9; if (x - 250 > w) continue; if ((x + y) % 4 === 0 || (x - y + 400) % 4 === 0) R.pset(x, y, tn(hex('#8a7a5a'))); }
  for (const x of [254, 266, 278, 290]) { R.rect(x, 82, x + 3, 84, tn(hex('#e0a83a'))); R.pset(x, 82, tn(hex('#f8d070'))); }
}

// la luz cálida de un farol sobre lo ya pintado: un óvalo tramado (rx × ry) que aclara hacia col
function b_luzFarol(R, cx, cy, rx, ry, col, a = 0.4) {
  const B = R.buf, x0 = Math.max(0, Math.round(cx - rx)), x1 = Math.min(319, Math.round(cx + rx)), y0 = Math.max(0, Math.round(cy - ry)), y1 = Math.min(179, Math.round(cy + ry));
  // tres bandas de luz con el borde tramado (no una trama de puntos en todo el óvalo)
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const d = Math.hypot((x - cx) / rx, (y - cy) / ry); if (d >= 1) continue; const lev = Math.floor((1 - d) * 3 + B_BAYER[(y & 3) * 4 + (x & 3)] / 16); if (lev > 0) B[y * 320 + x] = b_mez(B[y * 320 + x], col, a * lev / 3); }
}

function b_cubiertaCerca(R, t, o, hora) {
  const HOR = 62, P = B_HORAS[hora], tn = b_tn(hora), noche = hora === 'noche';
  R.copiar(b_capa(R, 'cubC|fondo|' + hora, () => b_rinconFijo(R, hora)));
  b_nubes(R, t, HOR, hora, 0.6);
  b_marVivo(R, t, HOR, 78, hora, P.astro ? 214 : null);
  // los otros juncos de la flota fondeados: siluetas con sus farolillos que titilan
  for (const [x, s] of [[40, 0.2], [120, 0.16], [262, 0.24]]) { const r = c_junco(R, x, 70 + Math.sin(t + x) * 0.5, t, { escala: s, dir: x > 160 ? -1 : 1, lejos: 0.5, luz: hora, faroles: noche, cabecea: true });
    if (noche) for (let k = 0; k < 3; k++) { const fx = x - 10 + k * 9, on = Math.sin(t * 2 + k + x) > -0.6; R.pset(fx, 66, on ? C.farolL : C.farol); if (on) R.pset(fx, 67, b_mez(P.mar[1], C.farolL, 0.5)); } }
  // el fogón (con su resplandor de noche), las jaulas de gallinas junto a la estera vacía
  b_fogon(R, 8, 136, t, tn, noche);
  const gal = b_jaula(R, 222, 110, 300, 136, t, 4, tn, 1);
  // el farol colgado que se mece y alumbra
  if (noche || hora === 'atardecer') { const fl = 0.36 + Math.sin(t * 7) * 0.02 + Math.sin(t * 2.3) * 0.02; b_luzFarol(R, 196 + Math.sin(t * 1.3 + 1) * 1.5, 120, 110, 64, hex('#ffb060'), fl); }
  const [fx, fy] = b_farol(R, 196, 43, 22, t, tn, noche || hora === 'atardecer', 1, 1.4);
  // la respiración de los que duermen
  if (Math.sin(t * 1.4) > 0) { R.pset(70, 143, tn(hex('#5a7ab8'))); R.pset(71, 143, tn(hex('#5a7ab8'))); }
  if (Math.sin(t * 1.1 + 2) > 0) { R.pset(92, 143, tn(hex('#5a7ab8'))); }
  b_gaviotas(R, t, 2, 20, 50, noche ? hex('#2a3452') : hex('#f4f0e8'), hex('#3a3440'), 11);
  return { suelo: 158, libre: [40, 260], horizonte: HOR, borda: 78, estera: [132, 206, 158], esteraFamilia: [44, 116], fogon: [8, 136, 42], jaula: [222, 110, 300, 136], gallinas: gal, farol: [fx, fy] };
}

function b_cubiertaCercaDelante(R, t, o, hora) {
  const tn = b_tn(hora), M = b_mad(tn);
  for (let j = 0; j < 16; j++) for (let i = -12; i <= 12; i++) R.pset(292 + i, 164 + j, (i + j) % 3 === 0 ? tn(hex('#8a6a3a')) : Math.abs(i) > 10 ? tn(hex('#9a7a44')) : tn(hex('#c8a464')));
  R.rect(281, 163, 303, 164, tn(hex('#f0ece0')));
  R.poligono([[264, 168], [278, 168], [276, 180], [266, 180]], M[1]); R.linea(264, 168, 278, 168, M[0]); R.linea(265, 172, 277, 172, tn(hex('#3a3a40'))); R.linea(265, 177, 277, 177, tn(hex('#3a3a40')));
  R.linea(266, 167, 271, 162, M[2]); R.linea(271, 162, 276, 167, M[2]);
}

// la pared con sus paneles y el friso, las vigas del techo, los pilares lacados, el mapa colgado, el armario con las
// cajas del dinero, el baúl, el suelo con su alfombra y la mesa baja con el ábaco
function b_camaraFija(R, hora, cerca) {
  const tn = (c) => c, M = [C.tecaL, C.teca, C.tecaS], negro = hex('#1a120c'), oro = C.dorado, oroL = C.doradoL, laca = C.laca, lacaS = C.lacaS, lacaN = C.lacaN;
  // la pared: paneles enmarcados de teca, con su veta y la luz cálida de los faroles de arriba
  for (let y = 0; y < 132; y++) for (let x = 0; x < 320; x++) { const u = x % 40, v = (y - 20) % 50, marco = u < 3 || v < 3 || y < 20, vet = h(x, y >> 2, 1001) < 0.12 || h(x >> 3, y, 1002) < 0.05;
    let c = marco ? (u === 0 || v === 0 ? M[0] : M[2]) : (vet ? b_mez(M[1], M[2], 0.4) : b_mez(M[1], hex('#5a3420'), 0.25)); if (!marco && (u === 3 || v === 3)) c = negro; R.pset(x, y, c); }
  // las vigas del techo (oscuras, tranquilas bajo el año y Atom) y el friso lacado
  R.rect(0, 0, 319, 9, b_mez(M[2], negro, 0.4)); for (let x = 6; x < 320; x += 32) { R.rect(x, 0, x + 8, 13, b_mez(M[2], negro, 0.25)); R.rect(x, 13, x + 8, 13, negro); R.pset(x, 10, M[1]); }
  R.rect(0, 14, 319, 14, oro); R.rect(0, 15, 319, 18, laca); for (let x = 0; x < 268; x += 6) { R.pset(x + 2, 16, oro); R.pset(x + 3, 17, oro); } R.rect(0, 19, 319, 19, lacaS);
  // los pilares lacados de los lados
  for (const x of [4, 302]) { R.rect(x, 0, x + 13, 132, laca); R.rect(x, 0, x + 2, 132, b_mez(laca, hex('#ffffff'), 0.2)); R.rect(x + 10, 0, x + 13, 132, lacaS); for (const y of [40, 112]) { R.rect(x - 1, y, x + 14, y + 3, oro); R.rect(x - 1, y, x + 14, y, oroL); } }
  // el suelo de tablas y la alfombra roja y dorada con su medallón
  b_tablas(R, 0, 132, 320, 180, [b_mez(M[0], M[1], 0.3), M[1], M[2]], 61, 2, 0.4);
  for (let x = 0; x < 320; x++) for (let y = 132; y < 137; y++) if (B_BAYER[(y & 3) * 4 + (x & 3)] < (137 - y) * 3) R.pset(x, y, b_mez(R.pget(x, y), negro, 0.5));
  const ay0 = cerca ? 150 : 146, ay1 = 176;
  for (let y = ay0; y <= ay1; y++) { const ins = (ay1 - y) * 0.5; for (let x = Math.round(58 + ins); x <= Math.round(264 - ins); x++) { const bx = Math.min(x - 58 - ins, 264 - ins - x, y - ay0, ay1 - y);
    let c = bx < 2 ? hex('#5a1414') : bx < 5 ? ((x + y) % 4 < 2 ? oro : hex('#7a1e1a')) : hex('#9a2a24'); const d = Math.hypot((x - 161) / 30, (y - 161) / 9); if (bx >= 5 && d < 1) c = d > 0.8 ? oro : d < 0.4 ? oroL : hex('#2a3a6a'); else if (bx >= 5 && h(x >> 1, y, 1003) < 0.1) c = hex('#8a2420'); R.pset(x, y, c); } }
  if (!cerca) {
    // el mapa de la costa colgado (sin letras): las varillas, el papel, la costa de pincel, las islas y los sellos
    R.rect(32, 24, 88, 25, M[2]); R.rect(30, 24, 31, 26, oro); R.rect(89, 24, 90, 26, oro); R.linea(60, 21, 34, 24, negro); R.linea(60, 21, 86, 24, negro); R.pset(60, 20, oro);
    for (let y = 26; y < 90; y++) for (let x = 34; x < 87; x++) R.pset(x, y, h(x >> 1, y >> 1, 1004) < 0.08 ? C.papelArrozS : b_mez(C.papelArroz, C.papelArrozS, (y - 26) / 160));
    let cy = 30; for (let x = 36; x < 85; x++) { cy += (h(x, 1, 1005) - 0.45) * 3; cy = Math.max(30, Math.min(60, cy)); R.pset(x, Math.round(cy) + 10, C.tinta); R.pset(x, Math.round(cy) + 11, b_mez(C.tinta, C.papelArroz, 0.5)); }
    for (let k = 0; k < 9; k++) { const ix = 40 + h(k, 1, 1006) * 42, iy = 66 + h(k, 2, 1006) * 16; R.disco(ix, iy, 1 + h(k, 3, 1006) * 1.5, b_mez(C.tinta, C.papelArroz, 0.3)); }
    for (let k = 0; k < 4; k++) { const x = 42 + k * 11, y = 74 + (k % 2) * 6; for (let i = -2; i < 3; i++) R.pset(x + i, y, b_mez(C.tinta, C.papelArroz, 0.5)); R.pset(x, y - 1, C.velaRoja); R.pset(x, y - 2, C.velaRoja); }
    R.rect(76, 80, 80, 84, C.sello); R.rect(77, 81, 79, 83, b_mez(C.sello, C.papelArroz, 0.4)); R.rect(40, 30, 43, 33, C.sello);
    R.rect(32, 89, 88, 91, M[2]); R.rect(30, 89, 31, 91, oro); R.rect(89, 89, 90, 91, oro);
    // el armario lacado con sus cajones y argollas, y encima las cajas del dinero
    R.rect(226, 64, 286, 132, lacaN); R.rect(226, 64, 286, 65, b_mez(lacaN, hex('#ffffff'), 0.2));
    for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) { const x = 229 + i * 19, y = 68 + j * 15; R.rect(x, y, x + 16, y + 12, hex('#2a2428')); R.rect(x, y, x + 16, y, hex('#3a343a')); R.disco(x + 8, y + 6, 1.6, oro); R.pset(x + 8, y + 7, lacaN); }
    R.rect(226, 128, 286, 132, negro);
    for (const [x, y, w, hh, c] of [[230, 52, 22, 12, laca], [254, 54, 18, 10, hex('#2a3a5a')], [236, 44, 14, 8, laca]]) { R.rect(x, y, x + w, y + hh, c); R.rect(x, y, x + w, y + 1, b_mez(c, hex('#ffffff'), 0.25)); R.rect(x, y + hh, x + w, y + hh, negro); R.rect(x + w / 2 - 1, y + 3, x + w / 2 + 1, y + 5, oro); R.pset(x, y, oro); R.pset(x + w, y, oro); }
    // el baúl lacado con sus cantoneras de latón
    R.rect(24, 128, 74, 150, laca); R.rect(24, 128, 74, 131, b_mez(laca, hex('#ffffff'), 0.2)); R.rect(24, 136, 74, 136, lacaS); R.rect(24, 150, 74, 151, negro);
    for (const [x, y] of [[24, 128], [70, 128], [24, 146], [70, 146]]) R.rect(x, y, x + 4, y + 4, oro); R.rect(47, 134, 51, 140, oro); R.pset(49, 138, negro);
    // la mesa baja: el tablero, el faldón tallado y las patas curvas; encima el ábaco grande, la caja del dinero y un rollo
    R.rect(118, 132, 202, 135, M[0]); R.rect(118, 136, 202, 137, M[2]); R.rect(122, 138, 198, 141, laca); for (let x = 124; x < 197; x += 6) R.pset(x, 139, oro);
    for (const x of [122, 194]) { R.rect(x, 142, x + 4, 149, M[1]); R.rect(x + (x < 160 ? -1 : 3), 149, x + (x < 160 ? 2 : 6), 150, M[2]); }
    R.rect(118, 150, 202, 151, b_mez(hex('#000000'), M[2], 0.4));
    b_abaco(R, 124, 116, 48, 16, 0, (c) => c);
    R.rect(176, 122, 196, 131, laca); R.rect(176, 118, 196, 121, b_mez(laca, hex('#000000'), 0.3)); for (let i = 0; i < 4; i++) { R.rect(178 + i * 4, 124, 181 + i * 4, 127, hex('#c8ccd4')); R.pset(178 + i * 4, 124, hex('#ffffff')); }
    R.rect(150, 128, 170, 131, C.papelArroz); R.rect(150, 127, 152, 131, M[2]); R.rect(166, 128, 168, 130, C.sello);
  }
}

// un ábaco chino (suanpan) inclinado sobre la mesa, en (x, y) de w × hh: el marco, la viga, las varillas y las cuentas
// (2 arriba, 5 abajo); mueve 0–1 hace que unas cuentas se desplacen (alguien cuenta)
function b_abaco(R, x, y, w, hh, mueve, tn) {
  const M = [tn(C.tecaL), tn(C.teca), tn(C.tecaS)], viga = y + Math.round(hh * 0.3), n = Math.max(4, Math.floor((w - 6) / 7)), paso = (w - 8) / (n - 1);
  const cu = [tn(hex('#d88a5a')), tn(hex('#9a4a2a')), tn(hex('#5a2414'))];
  R.rect(x, y, x + w, y + hh, M[2]); R.rect(x + 3, y + 3, x + w - 3, y + hh - 3, tn(hex('#2a1810')));
  R.rect(x, y, x + w, y + 1, M[0]); R.rect(x, y + 2, x + w, y + 2, M[1]); R.rect(x, y + hh - 2, x + w, y + hh, M[1]); R.rect(x, y + hh, x + w, y + hh, M[2]);
  R.rect(x, y, x + 2, y + hh, M[1]); R.rect(x + w - 2, y, x + w, y + hh, M[2]); R.rect(x + 3, viga, x + w - 3, viga + 1, M[0]); R.rect(x + 3, viga + 2, x + w - 3, viga + 2, M[2]);
  const cuenta = (cx, cy) => { R.rect(cx - 2, cy, cx + 2, cy + 1, cu[1]); R.pset(cx - 3, cy + 1, cu[2]); R.pset(cx + 3, cy + 1, cu[2]); R.pset(cx - 3, cy, cu[1]); R.pset(cx + 3, cy, cu[2]); R.rect(cx - 2, cy, cx, cy, cu[0]); R.rect(cx - 2, cy + 2, cx + 2, cy + 2, cu[2]); };
  for (let i = 0; i < n; i++) { const vx = Math.round(x + 4 + i * paso); R.linea(vx, y + 3, vx, y + hh - 3, tn(C.bambuS));
    const sube = mueve > 0 && (i * 5 + Math.floor(mueve * 7)) % 4 === 0 ? 1 : 0, arriba = (i * 3) % 5 === 0 ? 1 : 0;
    // arriba, dos cuentas (una baja a la viga si cuenta cinco); abajo, cinco apiladas al fondo (las que cuentan suben a la viga)
    cuenta(vx, y + 3); cuenta(vx, arriba ? viga - 3 : y + 6);
    const fondo = y + hh - 3 - 15; for (let k = 0; k < 5; k++) cuenta(vx, k < sube ? viga + 3 + k * 3 : fondo + k * 3); }
}

// lo que se ve por la ventana de popa: el cielo, el mar que sube y baja con el balanceo, los juncos que nos siguen
function b_ventanaPopa(R, t, hora, x0, y0, x1, y1) {
  const P = B_HORAS[hora], tn = b_tn(hora), bal = Math.sin(t * 0.6) * 2.5, incl = Math.sin(t * 0.6 + 0.8) * 0.03, hz = (x) => (y0 + y1) / 2 + 2 + bal + (x - (x0 + x1) / 2) * incl;
  const nC = P.cielo.length, nM = P.mar.length;
  for (let x = x0; x <= x1; x++) { const H = hz(x); for (let y = y0; y <= y1; y++) { let c;
    if (y < H) { const u = (y - y0) / Math.max(1, H - y0) * (nC - 1), i = Math.min(nC - 2, Math.floor(u)); c = (u - i) * 16 > B_BAYER[(y & 3) * 4 + (x & 3)] ? P.cielo[i + 1] : P.cielo[i]; }
    else { const u = (y - H) / Math.max(1, y1 - H) * (nM - 1), i = Math.min(nM - 2, Math.floor(u)); c = (u - i) * 16 > B_BAYER[(y & 3) * 4 + (x & 3)] ? P.mar[i + 1] : P.mar[i]; if (h(x + Math.floor(t * 3), y, 1011) < 0.06) c = P.brillo[1]; }
    R.pset(x, y, c); } }
  R.recorte([x0, y0, x1, y1]);
  if (P.astro === 'sol' && hora !== 'dia') { R.disco((x0 + x1) / 2 + 14, hz((x0 + x1) / 2 + 14) - 4, 5, hex('#ffe6a0')); for (let y = Math.ceil(hz(x0)); y <= y1; y += 2) R.linea((x0 + x1) / 2 + 12, y, (x0 + x1) / 2 + 16, y, P.brillo[0]); }
  if (P.astro === 'luna') R.disco(x0 + 18, y0 + 10, 3, hex('#f0ecd8'));
  for (const [dx, s, k] of [[0.22, 0.16, 0], [0.62, 0.22, 1], [0.86, 0.12, 2]]) { const x = x0 + (x1 - x0) * dx + Math.sin(t * 0.2 + k) * 3; c_junco(R, x, hz(x) + 6 + s * 30, t, { escala: s, dir: -1, lejos: 0.3, luz: hora, cabecea: true, faroles: hora === 'noche', reflejo: true }); }
  b_gaviotas(R, t, 2, y0 + 4, y0 + 20, hex('#f4f0e8'), hex('#3a3440'), 13);
  R.recorte(null);
}

// el marco de la ventana de popa con su celosía, por encima del paisaje
function b_marcoVentana(R, x0, y0, x1, y1) {
  const M = [C.tecaL, C.teca, C.tecaS], oro = C.dorado;
  R.rect(x0 - 5, y0 - 5, x1 + 5, y0 - 1, M[1]); R.rect(x0 - 5, y1 + 1, x1 + 5, y1 + 5, M[1]); R.rect(x0 - 5, y0 - 5, x0 - 1, y1 + 5, M[1]); R.rect(x1 + 1, y0 - 5, x1 + 5, y1 + 5, M[1]);
  R.rect(x0 - 6, y0 - 6, x1 + 6, y0 - 6, oro); R.rect(x0 - 6, y0 - 6, x0 - 6, y1 + 6, oro); R.rect(x1 + 6, y0 - 6, x1 + 6, y1 + 6, M[2]); R.rect(x0 - 6, y1 + 6, x1 + 6, y1 + 7, M[2]);
  R.rect(x0 - 1, y0 - 1, x1 + 1, y0 - 1, M[2]); R.rect(x0 - 1, y0, x0 - 1, y1, M[2]);
  for (let x = x0 + 15; x < x1; x += 16) R.rect(x, y0, x + 1, y1, M[2]); for (let y = y0 + 15; y < y1; y += 16) R.rect(x0, y, x1, y + 1, M[2]);
  for (let x = x0 + 15; x < x1; x += 16) for (let y = y0 + 15; y < y1; y += 16) { R.rect(x - 1, y - 1, x + 2, y + 2, M[1]); R.pset(x, y, oro); }
  R.rect(x0 - 8, y1 + 6, x1 + 8, y1 + 9, M[0]); R.rect(x0 - 8, y1 + 10, x1 + 8, y1 + 10, M[2]);
}

function b_camaraGeneral(R, t, o, hora) {
  R.copiar(b_capa(R, 'camG|fijo', () => b_camaraFija(R, hora, false)));
  const W = [114, 30, 206, 92];
  b_ventanaPopa(R, t, hora, ...W); b_marcoVentana(R, ...W);
  // en el alféizar, una brújula de latón y un bonsái
  R.disco(132, 99, 4, C.dorado); R.disco(132, 99, 3, hex('#f0e0b0')); R.linea(132, 97, 132 + Math.round(Math.sin(t * 0.8) * 2), 101, C.sello);
  R.rect(180, 98, 190, 101, hex('#3a5a7a')); R.rect(184, 94, 186, 97, C.tecaS); R.disco(181, 92, 3, hex('#3a6a3a')); R.disco(189, 91, 3, hex('#4a7a3a')); R.disco(185, 89, 3, hex('#5a8a4a'));
  // la luz de la ventana en el suelo (se mece con el barco)
  const lx = Math.round(Math.sin(t * 0.6) * 3);
  for (let y = 152; y < 178; y++) for (let x = 120 + lx + (y - 152); x < 204 + lx + (y - 152) * 1.4; x++) if (B_BAYER[(y & 3) * 4 + (x & 3)] < 4) R.pset(x, y, b_mez(R.pget(x, y), hora === 'noche' ? hex('#8a9ac8') : hex('#ffd8a0'), 0.35));
  // los faroles colgados del techo y el humo del incienso sobre el armario
  b_farol(R, 96, 14, 14, t, (c) => c, true, 0, 1.2); b_farol(R, 224, 14, 12, t, (c) => c, true, 2, 1.2);
  b_humo(R, 278, 60, t, 3, hex('#b8a898'), hex('#d8ccc0'), 12, 0.2, 5); R.rect(276, 58, 280, 62, C.dorado);
  return { suelo: 156, libre: [40, 270], ventana: W, mesa: [118, 202, 132], abaco: [124, 116, 172, 132], cajaDinero: [176, 118, 196, 131], mapa: [32, 24, 90, 91], armario: [226, 64, 286, 132], baul: [24, 128, 74, 150], alfombra: [58, 146, 264, 176] };
}

function b_camaraGeneralDelante(R, t, o, hora) {
  // el farol de pie en primer plano, a la derecha, con su luz
  b_farol(R, 312, 104, 4, t * 0.2, (c) => c, true, 3, 1.6); R.rect(311, 118, 313, 180, C.tecaS); R.rect(311, 118, 311, 180, C.teca); R.rect(306, 176, 318, 180, C.tecaS);
}

// la mesa de cerca: el tablero brillante y el canto tallado, el ábaco, las monedas, la caja abierta, el tintero, el
// pincel y el rollo con sellos (se pinta en junco y otra vez, por delante de los personajes, en juncoDelante)
function b_mesaCerca(R, t, o) {
  const M = [C.tecaL, C.teca, C.tecaS], oro = C.dorado, oroL = C.doradoL, negro = hex('#1a120c'), Y = 158;
  // el tablero brillante (y 158–168) con el reflejo del farol, y el canto tallado con su filete dorado
  for (let y = Y; y < Y + 10; y++) for (let x = 0; x < 320; x++) { const v = h(x >> 2, y, 1021); let c = v < 0.1 ? M[2] : b_mez(M[1], hex('#5a3420'), 0.2); if (y === Y) c = M[0]; if (Math.abs(x - 160 - (y - Y) * 2) < 14 && B_BAYER[(y & 3) * 4 + (x & 3)] < 5) c = b_mez(c, hex('#ffd8a0'), 0.35); R.pset(x, y, c); }
  R.rect(0, Y + 10, 319, Y + 11, M[0]); R.rect(0, Y + 12, 319, 179, b_mez(M[2], negro, 0.15)); R.rect(0, Y + 13, 319, Y + 13, oro);
  for (let x = 4; x < 320; x += 20) { R.rect(x, Y + 15, x + 12, 178, M[1]); R.rect(x, Y + 15, x + 12, Y + 15, M[0]); R.pset(x + 6, Y + 17, oroL); }
  // el ábaco grande, tumbado en la mesa
  b_abaco(R, 12, Y - 34, 100, 36, o.cuenta === false ? 0 : (t * 0.5) % 1, (c) => c);
  R.rect(12, Y + 2, 112, Y + 3, b_mez(negro, M[2], 0.3));
  // el tintero con la barra de tinta, el pincel en su soporte
  R.rect(122, Y - 4, 142, Y + 4, hex('#2a2a30')); R.rect(124, Y - 3, 140, Y + 2, hex('#14141a')); R.pset(126, Y - 2, hex('#4a4a5a')); R.rect(132, Y - 6, 136, Y, hex('#3a3040'));
  R.rect(146, Y + 1, 154, Y + 3, M[2]); R.linea(144, Y - 2, 170, Y - 6, C.bambu); R.linea(144, Y - 1, 170, Y - 5, C.bambuS); R.linea(140, Y - 1, 144, Y - 1, C.tinta); R.pset(139, Y, C.tinta);
  // el rollo abierto con trazos de pincel y sellos rojos (sin letras)
  R.poligono([[172, Y - 2], [208, Y - 4], [212, Y + 6], [174, Y + 8]], C.papelArroz); R.rect(170, Y - 3, 173, Y + 9, M[2]); R.rect(208, Y - 5, 211, Y + 7, M[2]);
  for (let k = 0; k < 5; k++) { const x = 178 + k * 6; for (let j = 0; j < 7; j++) if (h(k, j, 1022) > 0.3) R.pset(x + (j % 2), Y - 1 + j, C.tinta); }
  R.rect(200, Y, 204, Y + 4, C.sello); R.pset(202, Y + 2, b_mez(C.sello, C.papelArroz, 0.5));
  // las pilas de monedas de plata que brillan, y la caja del dinero abierta con lingotes
  for (const [x, n] of [[222, 6], [232, 9], [242, 4]]) for (let i = 0; i < n; i++) { const y = Y + 2 - i * 2; R.rect(x - 4, y, x + 4, y + 1, hex('#9aa0ac')); R.rect(x - 4, y, x + 4, y, hex('#d8dce4')); if ((i + Math.floor(t * 2 + x)) % 7 === 0) R.pset(x - 2, y, hex('#ffffff')); }
  R.rect(252, Y - 26, 306, Y - 18, C.lacaS); R.rect(252, Y - 18, 306, Y + 6, C.laca); R.rect(252, Y - 18, 306, Y - 17, b_mez(C.laca, hex('#ffffff'), 0.2)); R.rect(254, Y - 16, 304, Y - 8, hex('#2a1010'));
  for (let i = 0; i < 6; i++) { const x = 257 + i * 8, y = Y - 14 - (i % 2); R.poligono([[x, y + 4], [x + 6, y + 4], [x + 5, y], [x + 1, y]], hex('#c8ccd4')); R.pset(x + 2, y, hex('#ffffff')); if ((i + Math.floor(t * 1.5)) % 5 === 0) R.pset(x + 3, y + 1, hex('#ffffff')); }
  for (const x of [252, 302]) { R.rect(x, Y - 18, x + 4, Y - 14, oro); R.rect(x, Y + 2, x + 4, Y + 6, oro); } R.rect(277, Y - 7, 281, Y - 2, oro);
}

function b_camaraCerca(R, t, o, hora) {
  R.copiar(b_capa(R, 'camC|fijo', () => b_camaraFija(R, hora, true)));
  const W = [22, 28, 92, 116];
  b_ventanaPopa(R, t, hora, ...W); b_marcoVentana(R, ...W);
  // a la derecha, un rollo colgado con un paisaje de pincel (montañas y un junco, sin letras) y un sello
  R.rect(198, 30, 246, 31, C.tecaS); R.linea(222, 26, 200, 30, hex('#1a120c')); R.linea(222, 26, 244, 30, hex('#1a120c'));
  for (let y = 32; y < 104; y++) for (let x = 202; x < 243; x++) R.pset(x, y, b_mez(C.papelArroz, C.papelArrozS, (y - 32) / 120 + (h(x >> 1, y >> 1, 1023) < 0.06 ? 0.3 : 0)));
  for (let x = 204; x < 241; x++) { const m = 62 - Math.abs(Math.sin((x - 204) / 37 * 3.2)) * 18 - (x > 220 ? 6 : 0); for (let y = Math.round(m); y < 70; y++) if (h(x, y, 1024) < 0.25 + (y - m) * 0.03) R.pset(x, y, b_mez(C.tinta, C.papelArroz, 0.35 + (y - m) * 0.02)); }
  for (let x = 208; x < 238; x += 2) R.pset(x, 82 + ((x >> 1) % 2), b_mez(C.tinta, C.papelArroz, 0.5)); R.poligono([[214, 78], [222, 78], [221, 80], [215, 80]], C.tinta); R.linea(218, 70, 218, 78, C.tinta); R.poligono([[219, 71], [224, 72], [224, 77], [219, 77]], C.velaRoja);
  R.rect(236, 92, 240, 96, C.sello); R.rect(198, 104, 246, 106, C.tecaS);
  // la balda lacada del centro: jarrones de porcelana azul y blanca, un cesto de cartas enrolladas y una cajita
  R.rect(104, 64, 180, 66, C.lacaS); R.rect(104, 64, 180, 64, C.laca); R.rect(104, 98, 180, 100, C.lacaS); R.rect(104, 98, 180, 98, C.laca); R.rect(104, 64, 106, 104, C.lacaS); R.rect(178, 64, 180, 104, C.lacaS);
  for (const [x, w, hh] of [[114, 5, 14], [128, 4, 10]]) { for (let j = 0; j < hh; j++) { const ww = Math.round(w * (0.5 + 0.5 * Math.sin((j + 1) / hh * Math.PI))); for (let i = -ww; i <= ww; i++) R.pset(x + i, 97 - j, (j + i) % 4 === 0 ? hex('#2a4aa8') : i < 0 ? hex('#f4f2ec') : hex('#d0d4dc')); } R.rect(x - 1, 97 - hh - 1, x + 1, 97 - hh, hex('#2a4aa8')); }
  R.rect(140, 88, 158, 97, hex('#8a6a3a')); for (let x = 141; x < 158; x += 2) R.linea(x, 89, x, 96, hex('#6a4a2a')); for (const [x, c] of [[143, C.papelArroz], [148, C.papelArrozS], [153, C.papelArroz]]) { R.rect(x, 80, x + 3, 88, c); R.rect(x, 80, x + 3, 80, C.sello); }
  R.rect(162, 90, 174, 97, C.laca); R.rect(162, 90, 174, 91, C.dorado); R.pset(168, 94, C.dorado);
  R.rect(112, 56, 120, 63, hex('#3a5a3a')); R.disco(116, 54, 4, hex('#4a7a4a')); R.disco(113, 52, 2, hex('#5a8a5a'));
  b_farol(R, 150, 12, 22, t, (c) => c, true, 1, 1.5);
  b_mesaCerca(R, t, o);
  return { suelo: 160, libre: [118, 250], ventana: W, mesa: [0, 319, 158], abaco: [12, 124, 112, 160], monedas: [218, 142, 246, 162], cajaDinero: [252, 132, 306, 164], tintero: [122, 152, 142, 162], pincel: [144, 152, 170, 157], rollo: [170, 153, 212, 167], cuadro: [198, 30, 246, 106], balda: [104, 64, 180, 100] };
}

const B_BODEGA = 0xff20344a >>> 0;   // el color del fondo de la bodega (abgr), único: marca dónde puede entrar el agua

function b_estudioCorte(R) {
  const M = [C.tecaL, C.teca, C.tecaS], negro = hex('#1a120c');
  // la pared de yeso cálido con su textura, el zócalo de madera, una balda con maquetas y un cuadro de olas
  for (let y = 0; y < 112; y++) for (let x = 0; x < 320; x++) { const v = h(x >> 1, y >> 1, 1031), luz = Math.max(0, 1 - Math.hypot((x - 160) / 200, (y - 40) / 120)); let c = b_mez(b_mez(hex('#7a6a5a'), hex('#a8947a'), luz), v < 0.2 ? hex('#6a5a4a') : hex('#b8a488'), 0.15); if (x % 14 === 0 || (x % 14 === 7 && (y >> 1) % 2 === 0)) c = b_mez(c, hex('#5a4a3a'), 0.12); R.pset(x, y, c); }
  R.rect(0, 104, 319, 106, hex('#8a6a4a')); R.rect(0, 104, 319, 104, hex('#b8946a'));
  R.rect(0, 110, 319, 111, M[0]); b_tablas(R, 0, 112, 320, 150, [b_mez(M[1], M[0], 0.2), M[1], M[2]], 71, 6);
  for (let x = 0; x < 320; x += 40) { R.rect(x, 114, x + 1, 148, M[2]); }
  R.rect(8, 56, 70, 58, M[1]); R.rect(8, 56, 70, 56, M[0]); R.rect(8, 59, 70, 59, negro); R.rect(12, 59, 14, 64, M[2]); R.rect(64, 59, 66, 64, M[2]);
  for (const [x, c, hh] of [[12, hex('#6a3a2a'), 14], [16, hex('#2a4a6a'), 12], [20, hex('#5a5a2a'), 15], [24, hex('#7a2a2a'), 13]]) { R.rect(x, 56 - hh, x + 3, 55, c); R.rect(x, 56 - hh, x + 3, 56 - hh, b_mez(c, hex('#ffffff'), 0.3)); }
  R.disco(38, 51, 4, hex('#3a6a8a')); R.rect(36, 44, 40, 47, hex('#3a6a8a'));
  R.linea(46, 54, 66, 54, M[2]); R.linea(48, 55, 64, 55, M[1]); R.linea(52, 54, 52, 42, M[2]); R.poligono([[53, 43], [60, 45], [60, 52], [53, 52]], C.velaRoja); R.linea(58, 54, 58, 46, M[2]); R.poligono([[59, 47], [64, 48], [64, 53], [59, 53]], C.velaRoja);
  R.rect(226, 50, 268, 80, M[2]); R.rect(228, 52, 266, 78, C.dorado); R.rect(230, 54, 264, 76, hex('#dce8e8'));
  for (let x = 230; x <= 264; x++) { const y = 66 + Math.round(Math.sin(x * 0.3) * 3); for (let yy = y; yy <= 76; yy++) R.pset(x, yy, yy === y ? hex('#ffffff') : hex('#3a7a9a')); }
  // dos apliques de latón con su luz en la pared
  for (const x of [100, 210]) { for (let j = -16; j <= 16; j++) for (let i = -20; i <= 20; i++) { const d = Math.hypot(i / 20, j / 16); if (d < 1 && B_BAYER[((30 + j) & 3) * 4 + ((x + i) & 3)] < (1 - d) * 11) R.pset(x + i, 30 + j, b_mez(R.pget(x + i, 30 + j), hex('#ffe0a8'), 0.35)); }
    R.rect(x - 1, 34, x + 1, 40, C.dorado); R.rect(x - 3, 40, x + 3, 41, C.dorado); R.poligono([[x - 4, 33], [x + 4, 33], [x + 2, 26], [x - 2, 26]], hex('#f8e8b8')); R.linea(x - 4, 33, x + 4, 33, C.dorado); R.pset(x, 29, hex('#ffffff')); }
  // el suelo
  b_tablas(R, 0, 150, 320, 180, [b_mez(M[0], M[1], 0.3), M[1], M[2]], 73, 2, 0.45);
  // la peana de la maqueta: el tablero y su canto
  R.rect(16, 146, 304, 147, M[0]); R.rect(16, 148, 304, 151, M[1]); R.rect(16, 152, 304, 157, M[2]); R.rect(16, 152, 304, 152, C.dorado); R.rect(16, 158, 304, 158, negro);
  for (let x = 16; x < 305; x++) for (let y = 159; y < 163; y++) if (B_BAYER[(y & 3) * 4 + (x & 3)] < (163 - y) * 3) R.pset(x, y, b_mez(R.pget(x, y), negro, 0.4));
  // el bloque de agua de resina, cortado de frente: más oscuro hacia abajo, con cáusticas
  for (let y = 120; y < 146; y++) for (let x = 20; x < 301; x++) { const u = (y - 120) / 26; let c = b_mez(hex('#5ab4cc'), hex('#1a4a6a'), u); if (h(x >> 2, y >> 1, 1032) < 0.06) c = b_mez(c, hex('#a8e4f0'), 0.5); R.pset(x, y, c); }
  R.rect(20, 120, 20, 145, hex('#a8e4f0')); R.rect(300, 120, 300, 145, hex('#14385a'));
}

// el casco en corte (sin inclinar): la tablazón, los tabiques macizos, las bodegas con su carga, la cubierta, la cámara
// de popa, los palos; la bodega de proa vacía (B_BODEGA) para que entre el agua
const B_TABLAB = 0xff1c2e42 >>> 0;   // las tablas del forro de dentro de la bodega (el agua las cubre)

const B_TABIQUES = [84, 112, 140, 168, 196, 224, 250];

function b_cascoCorte(R) {
  const M = [C.tecaL, C.teca, C.tecaS], negro = hex('#1a120c'), oro = C.dorado;
  const fuera = [[36, 80], [46, 80], [52, 90], [90, 98], [200, 98], [284, 94], [282, 108], [276, 124], [262, 140], [248, 146], [74, 146], [56, 136], [44, 116]];
  R.poligono(fuera, M[2]);
  const dentro = [[52, 102], [278, 102], [274, 122], [260, 138], [246, 142], [76, 142], [60, 132], [52, 116]];
  R.poligono(dentro, B_BODEGA);
  const dentro0 = new Uint8Array(57600); { const Bf = R.buf; for (let i = 0; i < 57600; i++) if (Bf[i] === B_BODEGA) dentro0[i] = 1; }
  // las tracas del forro, con su luz
  for (let i = 0; i + 1 < fuera.length; i++) R.linea(fuera[i][0], fuera[i][1], fuera[i + 1][0], fuera[i + 1][1], M[1]);
  for (let x = 60; x < 280; x += 2) { const y = 144 - (x > 248 ? (x - 248) * 0.9 : 0); if (x > 74) R.pset(x, Math.round(y), M[0]); }
  // las cuadernas de la bodega (finas) y su tablazón interior
  for (let y = 104; y < 142; y += 4) for (let x = 54; x < 278; x++) if (R.pget(x, y) === B_BODEGA) R.pset(x, y, B_TABLAB);
  // la carga: sacos de arroz, tinajas, cajas, balas de cañón, barriles (la bodega de proa, vacía)
  const carga = [[56, 84, 'cajas'], [88, 112, 'sacos'], [116, 140, 'tinajas'], [144, 168, 'balas'], [172, 196, 'sacos'], [200, 224, 'barriles'], [228, 250, 'tinajas']];
  for (const [a, b, tipo] of carga) { const m = (a + b) / 2;
    if (tipo === 'sacos') for (let k = 0; k < 5; k++) { const x = a + 4 + (k % 3) * 7, y = 138 - Math.floor(k / 3) * 7; R.disco(x, y, 3.6, hex('#d8c898')); R.disco(x - 1, y - 1, 1.8, hex('#f0e4c0')); R.pset(x + 2, y + 2, hex('#9a8a5a')); }
    if (tipo === 'tinajas') for (let k = 0; k < 3; k++) { const x = a + 5 + k * 7; R.disco(x, 136, 3.6, hex('#6a5a3a')); R.disco(x - 1, 135, 1.6, hex('#9a8a5a')); R.rect(x - 1, 130, x + 1, 132, hex('#3a3020')); }
    if (tipo === 'cajas') for (let k = 0; k < 3; k++) { const x = a + 4 + (k % 2) * 10, y = 132 - Math.floor(k / 2) * 9; R.rect(x, y, x + 9, y + 8, M[1]); R.rect(x, y, x + 9, y, M[0]); R.linea(x, y, x + 9, y + 8, M[2]); }
    if (tipo === 'balas') for (let k = 0; k < 9; k++) { const x = a + 5 + (k % 5) * 4 + (k > 4 ? 2 : 0), y = 139 - (k > 4 ? 3 : 0); R.disco(x, y, 1.8, hex('#2a2a30')); R.pset(x - 1, y - 1, hex('#6a6e7a')); }
    if (tipo === 'barriles') for (let k = 0; k < 2; k++) { const x = a + 6 + k * 10; R.rect(x - 4, 128, x + 4, 141, M[1]); R.rect(x - 4, 128, x - 3, 141, M[0]); R.linea(x - 4, 131, x + 4, 131, hex('#3a3a40')); R.linea(x - 4, 138, x + 4, 138, hex('#3a3a40')); } }
  // LOS TABIQUES MACIZOS: gruesos, con su veta vertical, la luz en un canto y la sombra en el otro (solo dentro del casco)
  for (const x of B_TABIQUES) for (let y = 102; y < 146; y++) for (let i = 0; i < 4; i++) { const X = x + i; if (!dentro0[y * 320 + X]) continue;
    R.pset(X, y, i === 0 ? M[0] : i === 3 ? negro : h(X, y >> 2, 1041) < 0.2 ? M[2] : M[1]); }
  // la cubierta y la regala
  R.rect(50, 98, 286, 101, M[1]); R.rect(50, 98, 286, 98, M[0]); for (let x = 52; x < 286; x += 9) R.pset(x, 100, M[2]);
  R.rect(90, 92, 284, 93, M[1]); R.rect(90, 92, 284, 92, M[0]); for (let x = 94; x < 284; x += 8) R.rect(x, 94, x + 1, 97, M[2]);
  // la cámara de popa sobre la cubierta, con sus ventanas encendidas, y el ala de popa
  R.rect(46, 82, 88, 97, M[1]); R.rect(46, 82, 88, 83, M[0]); for (const x of [52, 64, 76]) { R.rect(x, 87, x + 7, 93, hex('#f0c070')); R.linea(x + 3, 87, x + 3, 93, M[2]); }
  R.rect(40, 76, 52, 80, C.laca); R.rect(40, 75, 52, 75, oro);
  // los ojos pintados de la proa
  R.disco(276, 100, 3, hex('#f0ece0')); R.disco(277, 100, 1.5, negro); R.linea(272, 97, 280, 96, C.laca);
  // los palos (los zunchos), que la vela acompaña
  R.rect(149, 24, 151, 97, M[1]); R.linea(149, 24, 149, 97, M[0]); R.linea(151, 24, 151, 97, M[2]); for (let y = 36; y < 96; y += 14) R.rect(148, y, 152, y, hex('#2a2a30')); R.rect(148, 22, 152, 23, oro);
  R.rect(235, 46, 236, 91, M[1]); R.linea(235, 46, 235, 91, M[0]); R.rect(234, 45, 237, 45, oro);
  R.rect(60, 62, 61, 81, M[1]); R.pset(60, 61, oro);
}

function b_corte(R, t, o, hora) {
  const inunda = Math.min(1, Math.max(0, o.inunda ?? 0)), pl = Math.min(1, Math.max(0, o.pliega ?? 0)), k = 0.028 * inunda, dy0 = Math.round(inunda * 3);
  const off = (x) => Math.round((x - 160) * k) + dy0;
  R.copiar(b_capa(R, 'corte|estudio', () => b_estudioCorte(R)));
  // la superficie del agua de la maqueta, que ondula, y dos peces de resina que nadan
  const B = R.buf;
  for (let x = 20; x < 301; x++) { const y = 120 + Math.round(Math.sin(x * 0.18 + t * 2.2) * 0.8); B[y * 320 + x] = hex('#c8f0f8'); B[(y - 1) * 320 + x] = b_mez(B[(y - 1) * 320 + x], hex('#a8e4f0'), 0.5); }
  for (let f = 0; f < 2; f++) { const x = Math.round(30 + ((t * (8 + f * 3) + f * 120) % 270)), y = 132 + f * 7 + Math.round(Math.sin(t * 2 + f) * 1); R.pset(x, y, hex('#f08a3a')); R.pset(x + 1, y, hex('#f08a3a')); R.pset(x - 1, y - 1, hex('#c86a2a')); R.pset(x - 1, y + 1, hex('#c86a2a')); R.pset(x + 1, y - 1, hex('#1a1a1a')); }
  // el casco en corte, inclinado de proa según lo que se inunda (y un poco más hundido), recortado sobre la peana
  const casco = b_capa(R, 'corte|casco', () => b_cascoCorte(R), true), agua = Math.round(144 - inunda * 32);
  for (let x = 30; x < 290; x++) { const d = off(x); for (let y = 18; y < 148; y++) { const c = casco[y * 320 + x]; if (c === B_VACIO) continue; const Y = y + d; if (Y > 147 || Y < 0) continue;
    B[Y * 320 + x] = (c === B_BODEGA || c === B_TABLAB) ? (x > 253 && y >= agua ? ((x + y + Math.floor(t * 6)) % 7 === 0 ? hex('#8ad0e0') : hex('#3a8aaa')) : c) : c; } }
  // la línea del agua de fuera, de diagrama, por encima del casco (el barco flota)
  for (let x = 40; x < 290; x += 3) { const y = 121; R.pset(x, y, hex('#a8e4f0')); R.pset(x + 1, y, hex('#a8e4f0')); }
  // en la bodega de proa: la superficie del agua que sube, un barril que flota, el chorro por la vía de agua y burbujas
  if (inunda > 0) { for (let x = 254; x < 276; x++) { const Y = agua + off(x) + (Math.sin(x * 0.7 + t * 5) > 0.6 ? -1 : 0); if (B[Y * 320 + x] !== undefined && (B[Y * 320 + x] === hex('#3a8aaa') || B[Y * 320 + x] === hex('#8ad0e0'))) B[Y * 320 + x] = hex('#c8f0f8'); }
    const bx = 262, by = agua + off(bx) - 4 + Math.round(Math.sin(t * 2.5)); R.rect(bx - 3, by, bx + 3, by + 5, C.teca); R.rect(bx - 3, by, bx + 3, by, C.tecaL); R.linea(bx - 3, by + 2, bx + 3, by + 2, hex('#3a3a40'));
    if (inunda < 1) { const hx = 272, hy = 130 + off(272); R.pset(hx, hy, hex('#0a0a0c')); for (let i = 0; i < 6; i++) { const u = ((t * 3 + i / 6) % 1); R.pset(Math.round(hx - u * 8), Math.round(hy + u * u * 6), hex('#c8f0f8')); }
      for (let i = 0; i < 4; i++) { const u = ((t * 0.8 + i / 4) % 1); R.pset(hx + 2 + (i % 2), Math.round(hy - u * (hy - 122)), hex('#e8fcff')); } } }
  // las velas de listones, que se pliegan como una persiana con o.pliega
  b_vela(R, 150, 30 + off(150), 94 + off(150), 34, 50, t, { pliega: pl, escotas: false });
  b_vela(R, 236, 50 + off(236), 90 + off(236), 18, 28, t, { pliega: pl, listones: 5, escotas: false });
  b_bandera(R, 61, 62 + off(61), 14, 7, t, b_colBandera(o), 1, 0.9);
  return { suelo: 160, libre: [30, 290], peana: [16, 146, 304, 158], aguaMaqueta: 120, quilla: 146, cubierta: 98, tabiques: B_TABIQUES.map((x) => [x + 2, 104 + off(x), 142 + off(x)]), proa: [254, 276], nivelProa: agua, palo: [150, 24 + off(150)], vela: [116, 30, 200, 94] };
}

const B_ENC = { popa: { general: b_popaGeneral, cerca: b_popaCerca }, cubierta: { general: b_cubiertaGeneral, cerca: b_cubiertaCerca }, camara: { general: b_camaraGeneral, cerca: b_camaraCerca }, corte: { general: b_corte } };

const B_DELANTE = { 'popa|general': b_popaGeneralDelante, 'popa|cerca': (R, t, o, hora) => b_vergaArriba(R, t, hora), 'cubierta|general': b_cubiertaGeneralDelante, 'cubierta|cerca': b_cubiertaCercaDelante,
  'camara|general': b_camaraGeneralDelante, 'camara|cerca': (R, t, o) => b_mesaCerca(R, t, o) };

// los búferes fijos de la carta, uno por clave y por R (se pintan una vez y se copian en cada fotograma)
const a_ccCapas = new WeakMap();

function a_ccCapa(R, clave, dibuja) {
  let m = a_ccCapas.get(R); if (!m) { m = new Map(); a_ccCapas.set(R, m); }
  let c = m.get(clave);
  if (!c) { const b = R.nuevo(), prev = R.usar(b), info = dibuja(b) || {}; R.usar(prev); c = { b, ...info }; m.set(clave, c); }
  return c;
}

// mezcla de dos colores (a = 0 el primero, 1 el segundo)
function a_ccMez(c1, c2, a) {
  if (a <= 0) return c1; if (a >= 1) return c2;
  const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0;
}

const a_cc01 = (v) => Math.max(0, Math.min(1, +v || 0));

const a_ccSuave = (v) => { v = a_cc01(v); return v * v * (3 - 2 * v); };

const a_ccTr = (u, a, b) => a_cc01((u - a) / (b - a));

// mezcla sobre lo que ya hay en el lienzo (tintas transparentes)
const a_ccVela = (R, x, y, c, a) => { x = Math.round(x); y = Math.round(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, a_ccMez(R.pget(x, y), c, a)); };

// polígono relleno en una máscara de 320×180
function a_ccRellena(M, pts, v) {
  let y0 = Infinity, y1 = -Infinity; for (const p of pts) { if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; }
  for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(179, Math.ceil(y1)); y++) {
    const yc = y + 0.5, xs = [];
    for (let i = 0, n = pts.length; i < n; i++) { const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % n]; if ((ay <= yc && by > yc) || (by <= yc && ay > yc)) xs.push(ax + (yc - ay) / (by - ay) * (bx - ax)); }
    xs.sort((a, b) => a - b);
    for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.max(0, Math.round(xs[k])); x < Math.min(320, Math.round(xs[k + 1])); x++) M[y * 320 + x] = v;
  }
}

// distancia (chaflán) de cada píxel al más cercano que cumple objetivo(valor de la máscara)
function a_ccDistancia(T, objetivo) {
  const D = new Float32Array(57600), r2 = 1.4142;
  for (let i = 0; i < 57600; i++) D[i] = objetivo(T[i]) ? 0 : 999;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x; let d = D[i]; if (!d) continue;
    if (x > 0) d = Math.min(d, D[i - 1] + 1); if (y > 0) { d = Math.min(d, D[i - 320] + 1); if (x > 0) d = Math.min(d, D[i - 321] + r2); if (x < 319) d = Math.min(d, D[i - 319] + r2); } D[i] = d; }
  for (let y = 179; y >= 0; y--) for (let x = 319; x >= 0; x--) { const i = y * 320 + x; let d = D[i]; if (!d) continue;
    if (x < 319) d = Math.min(d, D[i + 1] + 1); if (y < 179) { d = Math.min(d, D[i + 320] + 1); if (x < 319) d = Math.min(d, D[i + 321] + r2); if (x > 0) d = Math.min(d, D[i + 319] + r2); } D[i] = d; }
  return D;
}

// recorre una polilínea [[x, y], …] píxel a píxel y llama a f(x, y, u) (u = 0–1 a lo largo)
function a_ccTrazo(P, f) {
  let L = 0; const tr = []; for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); tr.push(l); L += l; }
  let acc = 0; for (let i = 1; i < P.length; i++) { const n = Math.max(1, Math.ceil(tr[i - 1] * 1.5)); for (let s = 0; s < n; s++) { const u = s / n; f(P[i - 1][0] + (P[i][0] - P[i - 1][0]) * u, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * u, (acc + tr[i - 1] * u) / L); } acc += tr[i - 1]; }
}

// la luz: el color con la luz L (0,3 rincón en sombra – 1 bajo la lámpara)
const A_CC_NOCHE = hex('#1a0f08'), A_CC_CALIDA = hex('#fff0c8');

const a_ccLuz = (c, L) => (L >= 0.999 ? c : a_ccMez(a_ccMez(c, A_CC_NOCHE, (1 - L) * 0.66), A_CC_CALIDA, Math.max(0, L - 0.8) * 0.35));

function a_ccIlumina(R, base, D, Lf, dia) {
  const b = R.nuevo();
  for (let i = 0; i < 57600; i++) b[i] = dia ? a_ccMez(base[i], A_CC_CALIDA, 0.05) : a_ccLuz(base[i], Math.max(0.3, Math.min(1, Math.max(1.12 - 0.9 * D[i], Lf[i]))));
  return b;
}

// compone el fotograma: el búfer alumbrado y la luz que tiembla con la llama (k ≈ 1), más cuanto más cerca
function a_ccAlumbra(R, F, k = 1) {
  const B = R.buf; B.set(F.lit);
  if (F.dia) return;
  const D = F.D, f = (k - 1) * 1.6; if (Math.abs(f) < 0.004) return;
  for (let i = 0; i < 57600; i++) { const a = f * (1 - D[i]); if (a > 0.008) B[i] = a_ccMez(B[i], A_CC_CALIDA, a); else if (a < -0.008) B[i] = a_ccMez(B[i], A_CC_NOCHE, -a); }
}

const a_ccL = (F, x, y) => { if (F.dia) return 1; x = Math.max(0, Math.min(319, Math.round(x))); y = Math.max(0, Math.min(179, Math.round(y))); const i = y * 320 + x; return Math.max(0.3, Math.min(1, Math.max(1.12 - 0.9 * F.D[i], F.Lf[i]))); };

const a_ccPon = (R, F, x, y, c) => R.pset(Math.round(x), Math.round(y), a_ccLuz(c, a_ccL(F, x, y)));

const a_ccTiembla = (t) => 1 + 0.016 * Math.sin(t * 7.3) + 0.009 * Math.sin(t * 13.9 + 1.3) + 0.008 * Math.sin(t * 3.1 + 0.4);

// la última carta pintada (para que c_ficha y c_balanzaCS tomen su luz sin pedirla)
let a_ccUltima = null;

const a_ccLuzAuto = (x, y) => (a_ccUltima ? a_ccL(a_ccUltima.F, x, y) : 1);

// las zonas tranquilas: la de Atom y la barra del año
const a_ccQuieta = (x, y) => (x >= 266 && y <= 50) || (x >= 18 && x <= 172 && y <= 22);

// los colores de las flotas (vela, vela en sombra, gallardete)
const A_CC_FLOTA = {
  roja: [hex('#c8202a'), hex('#8a1418'), hex('#f05a4a')], negra: [hex('#2a2a32'), hex('#141418'), hex('#5a5a66')], blanca: [hex('#f4f0e4'), hex('#c0bca8'), hex('#ffffff')],
  verde: [hex('#2a9a4a'), hex('#1a6430'), hex('#6ac87a')], azul: [hex('#2a50b8'), hex('#1a3274'), hex('#6a8ae0')], amarilla: [hex('#f0c020'), hex('#b08a10'), hex('#ffe070')],
  imperial: [hex('#f0c828'), hex('#b8901a'), hex('#ffe880')],
};

// el dibujo de una ficha en un lienzo pequeño (se guarda por escala y color): devuelve { pinta(R, x, y, dir, luz) }
const a_ccFichas = new Map();

function a_ccFichaLienzo(s, col, imp) {
  const clave = s.toFixed(2) + col[0] + (imp ? 'i' : '');
  let L = a_ccFichas.get(clave); if (L) return L;
  const px = new Map(), put = (x, y, c) => px.set(Math.round(x) + ',' + Math.round(y), [Math.round(x), Math.round(y), c]);
  const poli = (pts, fc) => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [a, b] of pts) { x0 = Math.min(x0, a); x1 = Math.max(x1, a); y0 = Math.min(y0, b); y1 = Math.max(y1, b); }
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) for (let x = Math.floor(x0); x <= Math.ceil(x1); x++) { const xc = x + 0.5, yc = y + 0.5; let d = false; for (let i = 0, n = pts.length; i < n; i++) { const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % n]; if ((ay <= yc && by > yc) || (by <= yc && ay > yc)) if (xc < ax + (yc - ay) / (by - ay) * (bx - ax)) d = !d; } if (d) put(x, y, fc(x, y)); } };
  const elip = (cx, cy, rx, ry, fc) => { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) if (((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1) put(x, y, fc(x, y)); };
  const tk = hex('#7a5032'), tkL = hex('#b07c4a'), tkS = hex('#4a2e1a'), pe = hex('#5a3a22'), peL = hex('#a07040'), peS = hex('#2e1c10');
  // la peana: el canto en sombra y la cara de arriba con su brillo
  elip(0, -1.2 * s, 5.4 * s, 1.9 * s, (x) => (x > 2 * s ? peS : pe));
  elip(0, -2.2 * s, 5.4 * s, 1.6 * s, (x, y) => (y < -2.6 * s && x < 0 ? peL : hex('#7a5232')));
  // el casco del junco: popa alta a la izquierda, proa más baja, la regala clara y la panza en sombra
  poli([[-6 * s, -8.2 * s], [-3.6 * s, -6.2 * s], [3.6 * s, -6.2 * s], [6 * s, -7.4 * s], [4.2 * s, -3.2 * s], [-4.4 * s, -3.2 * s]], (x, y) => (y <= -6.6 * s + 0.5 ? tkL : y >= -4.3 * s ? tkS : tk));
  if (s >= 1.5) for (let x = -3 * s; x <= 3 * s; x += 2 * s) put(x, -5 * s, tkS);
  // el palo
  for (let y = -16 * s; y <= -6 * s; y++) { put(0, y, hex('#4a2e1a')); if (s >= 1.8) put(1, y, hex('#6a4428')); }
  // la vela de listones, del color de la flota
  const [cv, cvS, cvL] = col;
  poli([[-3.4 * s, -15 * s], [3.2 * s, -14 * s], [4.6 * s, -7 * s], [-3.8 * s, -7 * s]], (x, y) => { const lis = Math.round((y + 15 * s) / (1.8 * s)); const enL = Math.abs(y + 15 * s - lis * 1.8 * s) < 0.6;
    if (imp && (x <= -3.2 * s + 0.6 || y >= -7.6 * s)) return hex('#1e1a1e');
    return enL ? cvS : x > 1.6 * s ? a_ccMez(cv, cvS, 0.45) : x < -1.8 * s ? a_ccMez(cv, cvL, 0.3) : cv; });
  if (imp) { const r = hex('#c02a2a'); for (const [a, b] of [[-1, -12], [0, -11], [1, -12], [2, -11], [1, -10], [0, -9], [-1, -10]]) put(a * s * 0.8, b * s, r); }
  // el gallardete (en la imperial, la bandera triangular con el borde dentado)
  if (imp) { poli([[0.5, -19 * s], [5.4 * s, -16.6 * s], [0.5, -14.4 * s]], (x, y) => ((x + y) & 1 && (y <= -18.4 * s || y >= -15 * s || x >= 4.6 * s) ? hex('#1e1a1e') : cv)); for (let y = -19 * s; y <= -14.4 * s; y++) put(0, y, hex('#4a2e1a')); }
  else poli([[0.5, -18.4 * s], [4.6 * s, -17.2 * s], [0.5, -15.8 * s]], () => cvL);
  // el contorno de tinta
  const borde = new Map(), k = hex('#1e140c');
  for (const [, [x, y]] of px) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const q = (x + dx) + ',' + (y + dy); if (!px.has(q)) borde.set(q, [x + dx, y + dy]); }
  const lista = [...px.values()], bl = [...borde.values()];
  L = { pinta(R, X, Y, dir, luz) {
    for (const [x, y] of bl) R.pset(X + x * dir, Y + y, a_ccLuz(k, luz));
    for (const [x, y, c] of lista) R.pset(X + x * dir, Y + y, a_ccLuz(c, luz));
  } };
  a_ccFichas.set(clave, L); return L;
}

// lo que se pinta sobre la carta: las seis fichas, el cerco imperial, la ficha negra que se va y la balanza
const A_CC_ORDEN = ['verde', 'blanca', 'negra', 'roja', 'azul', 'amarilla'];

function a_ccSobre(R, t, o, G, cerca) {
  const esc = (y) => (cerca ? 1.6 * G.escala(y) : 1), lista = [];
  // el cerco: las fichas imperiales que caen de izquierda a derecha, unidas por la raya amarilla a trazos
  const ce = a_cc01(o.cerco);
  if (ce > 0) { const n = G.cerco.length, amarillo = hex('#e8b820');
    for (let i = 0; i < n; i++) { const u = a_ccTr(ce * (n + 1.5) - i, 0, 1.5); if (u <= 0) continue; const [x, y] = G.cerco[i];
      if (i > 0 && u > 0.5) { const [x0, y0] = G.cerco[i - 1], f = a_ccSuave((u - 0.5) / 0.5); a_ccTrazo([[x0, y0 + 1], [x0 + (x - x0) * f, y0 + 1 + (y - y0) * f]], (px, py, v) => { if (Math.floor(v * 14) % 2 === 0) a_ccVela(R, px, py, amarillo, 0.8); }); }
      const cae = 1 - a_ccSuave(u / 0.6), bote = u > 0.6 && u < 1 ? Math.sin((u - 0.6) / 0.4 * Math.PI) * 0.25 : 0;
      lista.push({ x, y, col: 'imperial', yv: y - cae * 26 - bote * 4, dir: -1 }); } }
  // las seis flotas: del montón (chocando) a su tramo; la negra se va junto a las imperiales
  const fl = o.flotas, ng = a_cc01(o.negra);
  if (fl != null || ng > 0) { const f = fl == null ? 1 : a_cc01(fl), [mx, my] = G.lugares.mar;
    A_CC_ORDEN.forEach((c, i) => { const a = i / 6 * Math.PI * 2 + 0.4, r = cerca ? 14 : 8, ax = mx + Math.cos(a) * r * 1.3, ay = my + Math.sin(a) * r * 0.55;
      const u = a_ccSuave(a_ccTr(f, i * 0.1, i * 0.1 + 0.5)), [bx, by] = G.tramos[c];
      let x = ax + (bx - ax) * u, y = ay + (by - ay) * u, salto = 0;
      const choca = (1 - a_ccTr(f, 0, 0.12)) * (1 - u); if (choca > 0) { x += Math.sin(t * 9 + i * 2.1) * 1.6 * choca; salto = Math.max(0, Math.sin(t * 6 + i * 1.7)) * 0.35 * choca; }
      if (u > 0 && u < 1) salto = Math.max(salto, Math.sin(u * Math.PI) * 0.5);
      if (c === 'negra' && ng > 0) { const v = a_ccSuave(a_ccTr(ng, 0.15, 1)), [nx, ny] = G.negraVa; x += (nx - x) * v; y += (ny - y) * v; salto = Math.max(salto, Math.sin(a_ccTr(ng, 0, 0.15) * Math.PI) * 0.6, Math.sin(v * Math.PI) * 0.8); }
      lista.push({ x, y, col: c, salto, dir: bx > ax ? 1 : -1, mece: u >= 1 }); }); }
  lista.sort((a, b) => a.y - b.y);
  for (const p of lista) { const s = esc(p.y), mx = p.mece ? Math.round(Math.sin(t * 1.4 + p.x) * 0.6) : 0;
    if (p.yv != null && p.yv < p.y - 0.5) { // la imperial que cae: su sombra en el papel y la ficha encima
      const L = a_ccFichaLienzo(s, A_CC_FLOTA.imperial, true), X = Math.round(p.x), al = (p.y - p.yv) / 26;
      for (let i = -5; i <= 5; i++) a_ccVela(R, X + Math.round(i * s * (1 - al * 0.5)), Math.round(p.y), A_CC_NOCHE, 0.3 * (1 - al));
      L.pinta(R, X, Math.round(p.yv), p.dir, a_ccLuzAuto(p.x, p.y)); continue; }
    c_ficha(R, p.x + mx, p.y, t, { color: p.col, escala: s, dir: p.dir, salto: p.salto }); }
  // la balanza que baja sobre el mar y se inclina hacia el rollo
  const ba = a_cc01(o.balanza);
  if (ba > 0) { const [x, y] = G.balanza, d = a_ccSuave(ba / 0.35), bo = ba > 0.35 && ba < 0.45 ? Math.sin((ba - 0.35) / 0.1 * Math.PI) * 2 : 0, s = cerca ? 1.25 * G.escala(y) : 1;
    const inc = o.inclina ?? 0.85 * a_ccSuave(a_ccTr(ba, 0.45, 1));
    if (d < 1) for (let i = -20; i <= 20; i++) a_ccVela(R, x + i * d, y, A_CC_NOCHE, 0.25 * d);
    c_balanzaCS(R, x, Math.round(y - (1 - d) * 120 - bo), t, { inclina: inc, escala: s }); }
}

const A_CC_MONTA = [14, 34, 306, 174], A_CC_MARCO = [23, 42, 297, 166];

// la tierra (en pantalla): Vietnam abajo a la izquierda, el golfo de Tonkín, la península de Leizhou, el estuario del
// río de las Perlas con Cantón al fondo, y la costa que sube hacia Fujian a la derecha
const A_CC_G_TIERRA = [[10, 172], [26, 164], [34, 150], [40, 138], [47, 127], [55, 117], [64, 109], [72, 105], [80, 106], [86, 112], [90, 121], [94, 127], [98, 126], [101, 118], [106, 110], [114, 106], [124, 104], [132, 103], [136, 106], [140, 107], [143, 103], [145, 95], [148, 86], [151, 79], [153, 76], [157, 77], [158, 84], [159, 92], [161, 99], [168, 101], [176, 99], [186, 97], [196, 95], [206, 93], [214, 90], [224, 86], [233, 83], [242, 80], [250, 77], [258, 73], [265, 69], [272, 66], [281, 63], [290, 60], [310, 57], [310, 30], [10, 30]];

// Hainan, Lantau, Hong Kong y las islas (x, y, rx, ry)
const A_CC_G_ISLAS = [[92, 143, 15, 8.5], [164, 108, 4.5, 2.5], [171, 105, 2.5, 1.6], [137, 111, 2.2, 1.4], [143, 113, 1.8, 1.2], [150, 110, 2, 1.3], [178, 108, 2, 1.3], [183, 111, 2.6, 1.5], [189, 107, 1.8, 1.2], [194, 112, 2.2, 1.4], [186, 117, 1.6, 1.1], [199, 108, 1.6, 1.1], [158, 114, 1.6, 1], [205, 102, 1.8, 1.2], [226, 92, 2, 1.3], [246, 86, 1.8, 1.2], [262, 80, 2.4, 1.5], [278, 72, 2.2, 1.4], [286, 70, 1.6, 1.1], [116, 113, 1.6, 1], [60, 124, 1.8, 1.2], [66, 128, 1.4, 1], [52, 132, 1.5, 1]];

// los ríos: el del Oeste, el del Norte y el del Este que se juntan en Cantón; el Rojo de Vietnam; el Min de Fujian
const A_CC_G_RIOS = [[[30, 62], [52, 70], [78, 74], [104, 76], [126, 79], [142, 78], [153, 77]], [[124, 46], [134, 56], [143, 66], [150, 74], [153, 77]], [[214, 54], [200, 64], [184, 72], [168, 76], [156, 78]], [[24, 74], [36, 88], [46, 100], [56, 112]], [[252, 48], [256, 58], [262, 66], [266, 69]], [[104, 82], [110, 92], [112, 104]]];

// las ciudades: [x, y, tipo]
const A_CC_G_CIUDADES = [[154, 70, 'canton'], [134, 101, 'macao'], [262, 60, 'fujian'], [42, 131, 'vietnam'], [94, 101, 'ciudad'], [206, 84, 'ciudad']];

const A_CC_G_ALDEAS = [[70, 102], [118, 100], [176, 95], [196, 91], [232, 79], [250, 73], [58, 112], [33, 155], [100, 137]];

function a_ccGeneralFijo(R, dia) {
  return a_ccCapa(R, 'cc-general-' + (dia ? 'dia' : 'lampara'), () => {
    const B = R.buf, base = a_ccGeneralAlbedo(R);
    B.set(base.b);
    // la luz: el charco de la lámpara sobre el centro de la carta y las esquinas en sombra; la pared a oscuras salvo junto
    // a la pantalla de la lámpara
    const D = new Float32Array(57600), Lf = new Float32Array(57600);
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x;
      D[i] = y < 24 ? 9 : Math.hypot((x - 172) / 200, (y - 100) / 120);
      Lf[i] = y < 24 ? Math.max(0.3, 0.98 - Math.hypot((x - 209) / 1.4, y - 9) / 62) : 0.3; }
    return { D, Lf, lit: a_ccIlumina(R, base.b, D, Lf, dia), dia, olas: base.olas, mar: base.mar };
  });
}

function a_ccGeneralAlbedo(R) {
  return a_ccCapa(R, 'cc-general-albedo', () => {
    const B = R.buf;
    // la pared del estudio: tablas de nogal oscuro con sus molduras y el zócalo
    for (let y = 0; y < 24; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, tab = Math.floor((x + 3) / 13), lx = (x + 3) % 13, n = Math.sin(y * 0.9 + tab * 2.1) * 0.5 + h(x, y >> 1, 503) * 0.6;
      let c = n > 0.75 ? hex('#3a2416') : n < -0.25 ? hex('#22140c') : hex('#2c1a10'); if (lx === 0) c = hex('#160c06'); else if (lx === 1) c = hex('#3e281a');
      if (y === 17) c = hex('#4a3020'); else if (y === 18) c = hex('#3a2618'); else if (y === 19) c = hex('#120a06');
      if (y < 16 && (y === 3 || y === 14) && lx > 2 && lx < 12) c = hex('#1a0e08'); if (y < 16 && y > 3 && y < 14 && (lx === 3 || lx === 11)) c = hex('#1a0e08');
      B[i] = c; }
    // la mesa: tablas de nogal con sus vetas
    for (let y = 24; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, v = Math.sin(x * 0.045 + Math.sin(y * 0.33 + x * 0.01) * 2.2) + h(x >> 3, y, 504) * 0.7;
      B[i] = y === 24 ? hex('#8a5e3a') : y === 25 ? hex('#6a4428') : (y - 26) % 17 === 16 ? hex('#2a160c') : v > 1.15 ? hex('#7a5232') : v < -0.75 ? hex('#3e2616') : (x + y) & 1 ? hex('#5e3c24') : hex('#523420'); }
    a_ccCosasMesa(R);
    // la sombra del rollo en la mesa (abajo y a la derecha)
    for (let y = 36; y < 180; y++) for (let x = 10; x < 316; x++) { const d = (x >= 16 && x <= 310 && y >= 36 && y <= 177) && !(x >= 8 && x <= 312 && y >= 30 && y <= 175); if (d) B[y * 320 + x] = a_ccMez(B[y * 320 + x], hex('#140a04'), 0.5); }
    // el papel con la seda, la tierra, el mar, los ríos, los montes y las ciudades
    const info = a_ccMapa(R, { tierra: A_CC_G_TIERRA, islas: A_CC_G_ISLAS, rios: A_CC_G_RIOS, ciudades: A_CC_G_CIUDADES, aldeas: A_CC_G_ALDEAS, uv: (x, y) => [x, y, 1],
      enPapel: (x, y) => x >= A_CC_MARCO[0] && x <= A_CC_MARCO[2] && y >= A_CC_MARCO[1] && y <= A_CC_MARCO[3],
      enSeda: (x, y) => x >= A_CC_MONTA[0] && x <= A_CC_MONTA[2] && y >= A_CC_MONTA[1] && y <= A_CC_MONTA[3],
      montes: { n: 260, x0: 24, x1: 296, y0: 48, y1: 108, H: [6, 13] }, olas: { r: 5, paso: 3 }, sellos: [[284, 156, 5], [30, 50, 4]],
      manchas: [[60, 150, 9], [226, 132, 8], [120, 58, 6], [282, 120, 5]], pliegues: { x: [160], y: [104] }, juncos: [[214, 138, 1], [96, 160, 1], [252, 112, -1]] });
    // las varillas del rollo (palo de rosa con pomos de jade) a izquierda y derecha
    for (const x0 of [8, 305]) { for (let y = 30; y < 178; y++) for (let x = x0; x <= x0 + 7; x++) { const u = (x - x0) / 7; B[y * 320 + x] = u < 0.15 ? hex('#3a140c') : u < 0.4 ? hex('#8a3a22') : u < 0.55 ? hex('#b4603a') : u < 0.85 ? hex('#6a2a1a') : hex('#2a0e08'); if ((y * 7 + x) % 23 === 0) B[y * 320 + x] = hex('#4a1c10'); }
      for (const [yc, d] of [[28, -1], [178, 1]]) for (let j = -2; j <= 2; j++) for (let x = x0 - 1; x <= x0 + 8; x++) { const u = (x - x0 + 1) / 9, y = yc + j; if (y < 0 || y > 179) continue; B[y * 320 + x] = j === -2 ? hex('#a8d8b8') : u < 0.3 ? hex('#8ac8a0') : u < 0.7 ? hex('#5aa07a') : hex('#2e6a4a'); if (d < 0 && j === -2 && u < 0.5) B[y * 320 + x] = hex('#d8f0e0'); } }
    // los pisapapeles: un león de bronce arriba a la izquierda y una barra de jade abajo a la derecha
    a_ccLeon(R, 22, 40); a_ccJade(R, 288, 171);
    return info;
  });
}

// las cosas del fondo de la mesa (y ≤ 33): el reposapinceles con tres pinceles, la piedra de tinta, un rollo atado, el
// incensario de bronce, la lámpara de latón y la taza de té; la zona de Atom (x ≥ 266) queda libre
function a_ccCosasMesa(R) {
  const { rect, pset, linea, disco } = R, lat = hex('#c8a040'), latL = hex('#f0d890'), latS = hex('#8a6a2a'), k = hex('#160c06'), por = hex('#e8eef0'), porS = hex('#a8b8c8'), az = hex('#2a4a9a');
  // el reposapinceles de porcelana en forma de montes y tres pinceles apoyados
  for (const [x, a] of [[36, 3], [42, 5], [48, 4], [54, 6], [58, 3]]) for (let j = 0; j < a; j++) for (let i = -2 + (j >> 1); i <= 2 - (j >> 1); i++) pset(x + i, 32 - j, j === a - 1 ? por : i > 0 ? porS : por);
  rect(34, 32, 61, 33, porS); rect(34, 33, 61, 33, k); pset(42, 30, az); pset(54, 29, az); pset(48, 31, az);
  for (const [y, c, cL] of [[27, '#8a4a22', '#b06a32'], [25, '#3a2a1a', '#5a4428'], [29, '#9a7a3a', '#c8a05a']]) { linea(30, y + 2, 66, y - 1, hex(c)); pset(31, y + 2, hex(cL)); linea(66, y - 1, 70, y - 1, hex('#1e1a16')); pset(71, y - 1, hex('#2a2420')); }
  // la piedra de tinta con su charco negro brillante y la barra de tinta
  rect(72, 27, 92, 33, hex('#2a2a2e')); rect(72, 27, 92, 27, hex('#4a4a52')); rect(74, 29, 84, 31, hex('#0a0a0e')); pset(76, 29, hex('#5a6a7a')); rect(92, 28, 92, 33, hex('#18181c')); rect(71, 33, 93, 33, k);
  rect(86, 23, 89, 28, hex('#1a1a1e')); rect(86, 23, 86, 28, hex('#3a3a44')); pset(88, 24, hex('#c8a040'));
  // un rollo atado con su cinta roja y su pomo
  rect(104, 28, 138, 31, hex('#e8dcc0')); rect(104, 28, 138, 28, hex('#fff4dc')); rect(104, 31, 138, 31, hex('#b8a478')); rect(118, 28, 119, 31, hex('#b02a2a')); rect(102, 28, 103, 31, hex('#6a2a1a')); rect(139, 28, 140, 31, hex('#6a2a1a')); pset(101, 29, hex('#5aa07a')); pset(141, 29, hex('#5aa07a')); rect(101, 32, 141, 33, k);
  // el incensario de bronce con tres patas y su tapa calada (el humo lo pinta cada fotograma)
  const br = hex('#6a5a32'), brL = hex('#a8925a'), brS = hex('#3a3018');
  disco(156, 28, 4.5, br); rect(151, 28, 161, 30, br); rect(152, 26, 154, 26, brL); pset(151, 27, brL); rect(160, 28, 161, 30, brS); pset(152, 31, brS); pset(156, 32, brS); pset(160, 31, brS); rect(154, 22, 158, 23, brS); pset(156, 21, brL); pset(155, 24, brS); pset(157, 24, brS); rect(150, 33, 162, 33, k);
  // la lámpara de latón: el pie, la columna, el depósito, el tubo de cristal y la pantalla opalina
  rect(199, 30, 217, 32, latS); rect(200, 29, 216, 29, lat); rect(202, 29, 205, 29, latL); rect(198, 33, 218, 33, k);
  rect(207, 17, 209, 28, lat); pset(207, 20, latL); pset(207, 25, latL); rect(205, 22, 211, 23, latS);
  disco(208, 15, 4, lat); rect(205, 13, 207, 14, latL); rect(210, 15, 212, 17, latS);
  rect(206, 6, 210, 11, hex('#e8f0f0'));
  for (let j = 0; j < 7; j++) { const w = 7 + j * 1.6; for (let i = -Math.round(w); i <= Math.round(w); i++) pset(208 + i, 3 + j, j === 6 ? hex('#a8b8a8') : i < -w * 0.5 ? hex('#c8d8c0') : i > w * 0.5 ? hex('#8aa088') : hex('#dce8d4')); }
  rect(202, 2, 214, 2, latS);
  // la taza de té de porcelana azul y blanca en su platillo
  rect(236, 31, 252, 32, por); rect(236, 32, 252, 32, porS); rect(235, 33, 253, 33, k);
  rect(239, 25, 249, 30, por); rect(246, 25, 249, 30, porS); rect(239, 25, 249, 25, hex('#c8a060')); rect(240, 25, 248, 25, hex('#8a6a2a')); pset(241, 27, az); pset(243, 28, az); pset(245, 27, az); pset(240, 29, az); rect(250, 26, 251, 28, porS);
}

// un pisapapeles de bronce: una barra con un leoncito echado encima (la melena en bucles, la pata sobre una bola), con
// su brillo y su sombra; (x, y) el centro de la base
function a_ccLeon(R, x, y) {
  const br = hex('#7a6232'), brL = hex('#c8a860'), brS = hex('#3e3018'), k = hex('#1a1208');
  for (let j = -3; j <= 3; j++) for (let i = -11; i <= 11; i++) if ((i / 11) ** 2 + (j / 3) ** 2 <= 1) a_ccVela(R, x + i + 2, y + j + 2, hex('#140a04'), 0.45);
  R.rect(x - 9, y - 2, x + 9, y + 1, br); R.rect(x - 9, y - 2, x + 9, y - 2, brL); R.rect(x - 9, y + 1, x + 9, y + 1, brS); R.rect(x + 9, y - 2, x + 9, y + 1, brS);
  // el cuerpo echado y la cola enroscada
  R.rect(x - 5, y - 5, x + 2, y - 3, br); R.rect(x - 5, y - 5, x + 1, y - 5, brL); R.pset(x - 7, y - 4, br); R.pset(x - 8, y - 5, brL); R.pset(x - 7, y - 6, br);
  // la cabeza con la melena en bucles
  R.disco(x + 4, y - 5, 2.5, br); R.pset(x + 3, y - 7, brL); R.pset(x + 5, y - 8, brL); R.pset(x + 2, y - 6, brS); R.pset(x + 6, y - 5, k); R.pset(x + 6, y - 3, brS);
  // la pata delantera sobre la bola
  R.disco(x + 7, y - 3, 1.2, brS); R.pset(x + 7, y - 4, brL);
  R.linea(x - 10, y - 2, x - 10, y + 1, k); R.linea(x - 9, y + 2, x + 9, y + 2, k);
}

// un pisapapeles de jade (una barra verde con su veta, su brillo y su sombra)
function a_ccJade(R, x, y) {
  for (let i = -15; i <= 15; i++) for (let j = 1; j <= 3; j++) a_ccVela(R, x + i + 2, y + j, hex('#140a04'), 0.4);
  R.rect(x - 14, y - 3, x + 14, y + 1, hex('#4a9a72')); R.rect(x - 14, y - 3, x + 14, y - 3, hex('#9ad8b4')); R.rect(x - 14, y + 1, x + 14, y + 1, hex('#2a6a4a'));
  R.rect(x + 13, y - 3, x + 14, y + 1, hex('#2a6a4a')); for (let i = -12; i < 12; i += 1) if (h(i, 1, 520) > 0.6) R.pset(x + i, y - 1 + (i & 1), hex('#6ab890')); R.rect(x - 11, y - 2, x - 7, y - 2, hex('#c8f0d8'));
}

// EL MAPA sobre el papel (lo comparten la general y la cerca). cfg: tierra (polígono en pantalla), islas [x, y, rx, ry],
// rios (polilíneas), ciudades, aldeas, uv(x, y) → [U, V, s] (las coordenadas del papel y la escala), enPapel, enSeda,
// montes { n, x0, x1, y0, y1, H }, olas { r, paso }, sellos, manchas, pliegues, juncos. Devuelve { T, olas, mar }.
function a_ccMapa(R, cfg) {
  const B = R.buf, T = new Uint8Array(57600), RV = new Uint8Array(57600);
  a_ccRellena(T, cfg.tierra, 1);
  for (const [cx, cy, rx, ry] of cfg.islas) for (let y = Math.floor(cy - ry - 1); y <= cy + ry + 1; y++) for (let x = Math.floor(cx - rx - 1); x <= cx + rx + 1; x++) { if (x < 0 || x > 319 || y < 0 || y > 179) continue; if (((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 + (h(x, y, 530) - 0.5) * 0.35 < 1) T[y * 320 + x] = 2; }
  for (const P of cfg.rios) { const ancho = P.ancho ?? 1; a_ccTrazo(P, (x, y, u) => { const r = (0.6 + u * 0.9) * ancho * cfg.uv(x, y)[2]; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (Math.hypot(i, j) <= r) { const X = Math.round(x + i), Y = Math.round(y + j); if (X >= 0 && X < 320 && Y >= 0 && Y < 180) RV[Y * 320 + X] = 1; } }); }
  const dM = a_ccDistancia(T, (v) => v > 0), dT = a_ccDistancia(T, (v) => v === 0), dR = a_ccDistancia(RV, (v) => v > 0);
  const tinta = hex('#2a2420'), papel = [hex('#f6eed8'), hex('#efe5c8'), hex('#e4d8b4'), hex('#d4c49c')], marL = hex('#cfe0d4'), olaC = hex('#5a8a9a'), verdeC = hex('#a8c49a'), tierraL = hex('#e6dab0'), rioC = hex('#a8ccd4');
  const { r: rO, paso } = cfg.olas, olas = [], mar = [];
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x;
    if (!cfg.enSeda(x, y)) continue;
    const [U, V, s] = cfg.uv(x, y);
    // la seda del montaje: brocado verde azulado con su rombo claro y un puntito dorado; el filete dorado junto al papel
    if (!cfg.enPapel(x, y)) { const q = Math.floor(U / 4) + Math.floor(V / 4), du = ((U % 4) + 4) % 4, dv = ((V % 4) + 4) % 4;
      let c = (q & 1) ? hex('#3a6a72') : hex('#33606a'); if (Math.abs(du - 2) + Math.abs(dv - 2) < 0.9 * (1 / s + 0.2)) c = hex('#5a8e8e'); if (du < 0.6 / s && dv < 0.6 / s && (q & 3) === 0) c = hex('#c8a860');
      if (cfg.enPapel(x - 1, y) || cfg.enPapel(x + 1, y) || cfg.enPapel(x, y - 1) || cfg.enPapel(x, y + 1)) c = hex('#c8a050');
      if (!cfg.enSeda(x - 1, y) || !cfg.enSeda(x + 1, y) || !cfg.enSeda(x, y - 1) || !cfg.enSeda(x, y + 1)) c = hex('#1e3a40');
      B[i] = c; continue; }
    // el papel de arroz: fibras largas, motas y un tono que envejece hacia los bordes
    const n = Math.sin(U * 0.06 + V * 0.04) * 0.4 + Math.sin(U * 0.021 - V * 0.07 + 1) * 0.4 + h(Math.floor(U / 3), Math.floor(V / 2), 531) * 0.5;
    let c = n > 0.8 ? papel[0] : n < -0.35 ? papel[2] : papel[1];
    const fib = h(Math.floor(U / 7), Math.floor(V), 532); if (fib > 0.93) c = a_ccMez(c, papel[0], 0.8); else if (fib < 0.04) c = a_ccMez(c, papel[2], 0.6);
    if (h(x, y, 533) > 0.992) c = papel[3];
    const t = T[i];
    if (t === 0) { // el mar: una aguada verde azulada, más intensa junto a la costa, y las escamas de las olas
      const d = dM[i]; c = a_ccMez(c, marL, 0.42 + (d < 6 ? (6 - d) / 6 * 0.25 : 0));
      if (d >= 1 && d < 2) c = a_ccMez(c, olaC, 0.45); else if (d >= 3 && d < 4 && ((x + y) & 1)) c = a_ccMez(c, olaC, 0.3);
      else if (d > 5) { const o = a_ccOla(U, V, rO, paso, s); if (o) { c = a_ccMez(c, olaC, (o === 2 ? 0.5 : 0.26) * (d < 26 ? 1 : 0.75)); if (o === 2 && h(x, y, 534) > 0.6) olas.push(i); } else if (d < 30) mar.push(i); }
    } else { // la tierra: lavado ocre, una banda verde en la orilla y la costa a tinta
      const d = dT[i]; c = a_ccMez(c, tierraL, 0.35); if (d < 1.2) c = a_ccMez(c, tinta, 0.85); else if (d < 3.5) c = a_ccMez(c, verdeC, 0.6); else if (d < 5) c = a_ccMez(c, verdeC, 0.25);
      if (dR[i] === 0) c = rioC; else if (dR[i] < 1.5) c = a_ccMez(c, tinta, 0.7); }
    B[i] = c; }
  // las manchas de té y los dobleces
  for (const [mx, my, mr] of cfg.manchas) for (let y = my - mr; y <= my + mr; y++) for (let x = mx - mr; x <= mx + mr; x++) { const dd = Math.hypot(x - mx, (y - my) * 1.2) / mr; if (!cfg.enPapel(x, y)) continue; const i = y * 320 + x; if (dd < 1 && h(x >> 1, y >> 1, 535) < (1 - dd) * 0.6) B[i] = a_ccMez(B[i], hex('#b08a58'), 0.2); if (dd > 0.85 && dd < 1 && h(x, y, 538) > 0.35) B[i] = a_ccMez(B[i], hex('#a07a4a'), 0.14); }
  for (const px of cfg.pliegues.x) for (let y = 0; y < 180; y++) if (cfg.enPapel(px, y) && !a_ccQuieta(px, y)) { B[y * 320 + px] = a_ccMez(B[y * 320 + px], hex('#8a7048'), 0.22); B[y * 320 + px + 1] = a_ccMez(B[y * 320 + px + 1], hex('#fff8e0'), 0.25); }
  for (const py of cfg.pliegues.y) for (let x = 0; x < 320; x++) if (cfg.enPapel(x, py) && !a_ccQuieta(x, py)) { B[py * 320 + x] = a_ccMez(B[py * 320 + x], hex('#8a7048'), 0.2); B[(py + 1) * 320 + x] = a_ccMez(B[(py + 1) * 320 + x], hex('#fff8e0'), 0.2); }
  // las arboledas de puntos en la tierra baja
  const S = (y) => cfg.uv(160, y)[2];
  for (let n = 0; n < 220; n++) { const x = Math.round(cfg.montes.x0 + h(n, 1, 536) * (cfg.montes.x1 - cfg.montes.x0)), y = Math.round(cfg.montes.y0 + h(n, 2, 536) * (cfg.montes.y1 - cfg.montes.y0 + 10)), i = y * 320 + x;
    if (x < 0 || x > 319 || y < 0 || y > 179 || !T[i] || dT[i] < 2 || dT[i] > 9 || dR[i] < 2 || a_ccQuieta(x, y) || !cfg.enPapel(x, y - 3)) continue; a_ccArboleda(R, x, y, S(y), n); }
  // los montes, de atrás adelante (nunca sobre un río, una ciudad ni la zona de Atom)
  const M = cfg.montes, picos = [];
  for (let n = 0; n < M.n; n++) { const x = M.x0 + h(n, 3, 537) * (M.x1 - M.x0), y = M.y0 + h(n, 4, 537) ** 0.8 * (M.y1 - M.y0), X = Math.round(x), Y = Math.round(y), i = Y * 320 + X; if (X < 0 || X > 319 || Y < 0 || Y > 179) continue;
    const s = S(y), H = (M.H[0] + h(n, 5, 537) * (M.H[1] - M.H[0])) * s, W = H * (0.7 + h(n, 6, 537) * 0.35);
    if (!T[i] || dT[i] < 2 + W * 0.3 || dR[i] < 2.5 || a_ccQuieta(X, Y - H) || a_ccQuieta(X + W, Y - H) || !cfg.enPapel(X, Y - H - 1) || !cfg.enPapel(X - W, Y) || !cfg.enPapel(X + W, Y)) continue;
    if (cfg.ciudades.some(([cx, cy]) => Math.abs(cx - x) < 11 * s + W && y > cy - 4 * s && y < cy + H + 6 * s)) continue;
    if (picos.some(([px, py, pH]) => Math.abs(px - x) < W * 0.55 && Math.abs(py - y) < 2.2 * s)) continue;
    picos.push([x, y, H, W, n]); }
  picos.sort((a, b) => a[1] - b[1]);
  for (const [x, y, H, W, n] of picos) a_ccMonte(R, x, y, H, W, n, (X, Y) => cfg.enPapel(X, Y) && !a_ccQuieta(X, Y) && (T[Y * 320 + X] > 0 || Y > y - 1) && dR[Y * 320 + X] >= 1.5);
  // las islas: cada una con su monte (Hainan y Lantau con varios), a tinta y azul verdoso
  for (const [cx, cy, rx, ry] of cfg.islas) { const s = S(cy), np = rx > 9 ? 4 : rx > 4.5 ? 3 : 1;
    for (let q = 0; q < np; q++) { const px = cx + (np > 1 ? (q / (np - 1) - 0.5) * rx * 1.1 : 0), py = cy + ry * 0.45 - (q & 1) * 0.6, H = Math.max(3, (np > 1 ? rx * 0.75 : rx * 1.5) + 1.5 * s * (q === 1)), W = Math.max(2, np > 1 ? rx * 0.42 : rx * 1.05);
      a_ccMonte(R, px, py, H, W, 900 + q + Math.round(cx), (X, Y) => cfg.enPapel(X, Y) && !a_ccQuieta(X, Y) && (Y < py - 0.5 || T[Y * 320 + X] > 0)); } }
  // las aldeas de pescadores en la orilla y las ciudades
  for (const [x, y] of cfg.aldeas) a_ccAldea(R, x, y, S(y));
  for (const [x, y, tipo, f] of cfg.ciudades) a_ccCiudad(R, x, y, S(y) * (f ?? 1), tipo);
  // los juncos pintados quietos (los que navegan son vida)
  for (const [x, y, d] of cfg.juncos) a_ccJuncoTinta(R, null, x, y, 0, d, S(y), true);
  // los sellos rojos (sin caracteres): un cuadro de bermellón con su trama blanca de trazos rectos
  for (const [x, y, r] of cfg.sellos) a_ccSello(R, x, y, r);
  return { T, olas, mar, dT, dM };
}

// las escamas de las olas (rizos concéntricos de las cartas chinas) en las coordenadas del papel: 2 la cresta, 1 el rizo
// de dentro, 0 nada
function a_ccOla(U, V, r, paso, s) {
  const g = 0.55 / s, f0 = Math.floor(V / paso);
  for (let f = f0 + Math.ceil(r / paso); f >= f0 - 1; f--) { const cy = f * paso, of = (f & 1) * r, cx = Math.round((U + of) / (2 * r)) * 2 * r - of, d = Math.hypot(U - cx, (V - cy) * 1.25);
    if (d < r + g) { if (V > cy + 0.2) continue; if (Math.abs(d - r) < g) return 2; if (Math.abs(d - r * 0.5) < g * 0.8) return 1; return 0; } }
  return 0;
}

// un monte a la manera de las cartas chinas: la cumbre azul verdosa, el pie verde que se funde en bruma, la ladera de la
// luz más clara, el contorno de tinta, las rayas de textura y los puntitos de musgo en la cresta; base (x, y), alto H,
// semiancho W, n la semilla; puede(X, Y) dice dónde se pinta
function a_ccMonte(R, x, y, H, W, n, puede) {
  const az = hex('#4a8a8a'), azL = hex('#86b8a8'), azS = hex('#2e6670'), ve = hex('#9ab884'), tinta = hex('#2a2a26'), ap = 0.25 + h(n, 7, 540) * 0.5;
  const wl = (u) => W * (1 - u) ** (0.75 + ap * 0.5) * (0.92 + 0.12 * Math.sin(u * 8 + n)), wr = (u) => W * (1 - u) ** (1.25 - ap * 0.5) * (0.92 + 0.12 * Math.cos(u * 7 + n * 1.3));
  const Hh = Math.max(3, Math.round(H)), filas = [];
  for (let j = 0; j <= Hh; j++) { const u = j / Hh, a = Math.round(x - wl(u)), b = Math.round(x + wr(u)); filas.push([a, b]); }
  for (let j = 0; j <= Hh; j++) { const [a, b] = filas[j], Y = Math.round(y) - j, u = j / Hh, [pa, pb] = j < Hh ? filas[j + 1] : [1e9, -1e9];
    for (let X = a; X <= b; X++) { if (!puede(X, Y)) continue;
      const lado = (X - x) / Math.max(1, X < x ? x - a : b - x), cresta = X < pa || X > pb || X === a || X === b;
      let c = u > 0.55 ? (lado < -0.3 ? azL : lado > 0.4 ? azS : az) : u > 0.25 ? a_ccMez(lado < -0.3 ? azL : lado > 0.4 ? azS : az, ve, (0.55 - u) / 0.3) : ve;
      if (cresta) c = tinta; else if (h(X, Math.floor(Y / 2), 541 + n) > 0.84 && u > 0.15) c = a_ccMez(c, azS, 0.6);
      if (u < 0.25 && !cresta) { R.pset(X, Y, a_ccMez(R.pget(X, Y), c, u / 0.25 * 0.85)); continue; }
      if (u < 0.12 && cresta) { R.pset(X, Y, a_ccMez(R.pget(X, Y), tinta, 0.4)); continue; }
      R.pset(X, Y, c); }
    if (j > Hh * 0.5 && h(j, n, 542) > 0.6 && puede(a - 1, Y - 1)) R.pset(a - 1, Y - 1, tinta); }
}

// una arboleda de tres árboles de puntos (tronco de tinta, copa verde con su luz)
function a_ccArboleda(R, x, y, s, n) {
  const ve = [hex('#5a7a44'), hex('#3e5a32'), hex('#8aa860')];
  for (let k = 0; k < 3; k++) { const X = Math.round(x + (k - 1) * 3 * s + (h(n, k, 543) - 0.5) * 2), Y = Math.round(y + (k === 1 ? -1 : 0));
    R.pset(X, Y, hex('#3a2a1a')); R.pset(X, Y - 1, ve[1]); R.pset(X - 1, Y - 2, ve[0]); R.pset(X, Y - 2, ve[0]); R.pset(X + 1, Y - 2, ve[1]); R.pset(X, Y - 3, ve[2]);
    if (s > 1.2) { R.pset(X - 1, Y - 3, ve[2]); R.pset(X + 1, Y - 3, ve[0]); R.pset(X, Y - 4, ve[2]); } }
}

// una aldea de pescadores: tres casitas de tejado gris y una barca en la orilla
function a_ccAldea(R, x, y, s) {
  for (let k = 0; k < 3; k++) { const X = Math.round(x + (k - 1) * 4 * s), Y = Math.round(y - (k & 1)), w = Math.max(1, Math.round(1.4 * s));
    R.rect(X - w, Y - 1, X + w, Y, hex('#e8dcc0')); R.linea(X - w - 1, Y - 2, X + w + 1, Y - 2, hex('#4a5a5a')); R.pset(X - w - 1, Y - 3, hex('#4a5a5a')); R.pset(X, Y, hex('#3a2a1a'));
    if (s > 1.3) { R.linea(X - w - 1, Y - 3, X + w + 1, Y - 3, hex('#6a7a72')); R.pset(X + w + 2, Y - 3, hex('#2a2a26')); R.pset(X - w - 2, Y - 3, hex('#2a2a26')); } }
}

// una ciudad: Cantón (amurallada, grande, con su puerta roja de dos tejados, los tejados de dentro y la pagoda), Macao (la
// colina con el fuerte y la fachada blanca de la iglesia), Fujian (amurallada, mediana), el puerto de Vietnam (muralla
// baja y su muelle) o una ciudad cualquiera (un cuadradito amurallado)
function a_ccCiudad(R, x, y, s, tipo) {
  const mu = hex('#c8beaa'), muS = hex('#8a8270'), tinta = hex('#2a2420'), rojo = hex('#b8302a'), teja = hex('#4a5a58'), tejaL = hex('#7a8a82');
  const S = (v) => Math.round(v * s), X = Math.round(x), Y = Math.round(y);
  const muralla = (w, hh) => { R.rect(X - w, Y - hh, X + w, Y, mu); R.rect(X - w, Y - 1, X + w, Y, muS); for (let i = -w; i <= w; i += 2) R.pset(X + i, Y - hh - 1, mu); R.linea(X - w, Y - hh, X + w, Y - hh, tinta); R.linea(X - w - 1, Y - hh, X - w - 1, Y, tinta); R.linea(X + w + 1, Y - hh, X + w + 1, Y, tinta); R.linea(X - w, Y + 1, X + w, Y + 1, tinta);
    for (let i = -w + 1; i < w; i += 3) for (let j = 2; j < hh - 1; j += 2) R.pset(X + i + ((j >> 1) & 1), Y - j, muS); };
  const puerta = (px, hh, w) => { R.rect(px - w, Y - hh - 1, px + w, Y, rojo); R.rect(px - 1, Y - 2, px + 1, Y, tinta); R.linea(px - w - 2, Y - hh - 2, px + w + 2, Y - hh - 2, teja); R.linea(px - w - 1, Y - hh - 3, px + w + 1, Y - hh - 3, tejaL); R.pset(px - w - 3, Y - hh - 3, teja); R.pset(px + w + 3, Y - hh - 3, teja); };
  if (tipo === 'canton') { const w = S(9), hh = S(5);
    // los tejados de dentro asoman por encima de la muralla
    for (let k = -2; k <= 2; k++) { const rx = X + k * S(3.5), ry = Y - hh - S(2) - (k & 1); R.linea(rx - S(1.5), ry, rx + S(1.5), ry, teja); R.pset(rx, ry - 1, tejaL); }
    muralla(w, hh); puerta(X, S(3), Math.max(1, S(1.5)));
    // la pagoda de nueve pisos en su colina, a la derecha
    const px = X + w + S(5); for (let k = 0; k < 5; k++) { const yy = Y - S(1) - k * S(2.2), ww = Math.max(1, S(2.2 - k * 0.3)); R.rect(px - ww + 1, yy - S(1.4), px + ww - 1, yy, hex('#d8c8a8')); R.linea(px - ww - 1, yy - S(1.6), px + ww + 1, yy - S(1.6), teja); }
    R.pset(px, Y - S(12.5), tinta); return; }
  if (tipo === 'macao') { // la colina, el fuerte y la fachada blanca de la iglesia
    for (let j = 0; j < S(4); j++) R.linea(X - S(6) + j, Y - j, X + S(6) - j, Y - j, a_ccMez(hex('#9ab884'), hex('#4a8a8a'), j / S(4)));
    R.rect(X - S(5), Y - S(6), X - S(1), Y - S(4), mu); R.linea(X - S(5), Y - S(6), X - S(1), Y - S(6), tinta); for (let i = X - S(5); i <= X - S(1); i += 2) R.pset(i, Y - S(7), mu);
    R.rect(X + S(1), Y - S(8), X + S(4), Y - S(4), hex('#f4f0e8')); R.pset(X + S(2.5), Y - S(9), hex('#f4f0e8')); R.pset(X + S(2.5), Y - S(10), tinta); R.linea(X + S(1), Y - S(8), X + S(4), Y - S(8), tinta); R.pset(X + S(2.5), Y - S(5), tinta); return; }
  if (tipo === 'fujian') { const w = S(6), hh = S(4); for (let k = -1; k <= 1; k++) R.linea(X + k * S(3) - S(1), Y - hh - S(2), X + k * S(3) + S(1), Y - hh - S(2), teja); muralla(w, hh); puerta(X, S(2.5), 1); return; }
  if (tipo === 'vietnam') { const w = S(5), hh = S(3); muralla(w, hh); puerta(X - S(1), S(2), 1); for (let i = 0; i < S(7); i++) { R.pset(X + w + 2 + i, Y + 2, hex('#7a5032')); if (i % 2 === 0) R.pset(X + w + 2 + i, Y + 3, hex('#3a2416')); } return; }
  const w = S(3), hh = S(3); muralla(w, hh); R.pset(X, Y - 1, rojo); R.pset(X, Y, rojo);
}

// un sello rojo de bermellón (sin caracteres): el cuadro con el borde gastado y una trama de trazos rectos en blanco
function a_ccSello(R, x, y, r) {
  const ro = hex('#c02a2a'), roS = hex('#9a1e1e');
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const X = x + i, Y = y + j; if (h(X, Y, 545) > 0.9 && (Math.abs(i) === r || Math.abs(j) === r)) continue;
    const borde = Math.abs(i) >= r - 1 || Math.abs(j) >= r - 1, dentro = (i === 0 && Math.abs(j) < r - 2) || (j === -2 && Math.abs(i) < r - 2) || (j === 2 && i > -r + 2 && i < 1) || (i === -2 && j > 0 && j < r - 1) || (i === 2 && j < -2 && j > -r + 1);
    const c = borde ? ro : dentro ? hex('#f0e0d0') : roS;
    R.pset(X, Y, a_ccMez(R.pget(X, Y), c, h(X, Y, 546) > 0.85 ? 0.55 : 0.88)); }
}

// un junco pintado a tinta (casco con la popa alta, dos velas rojas de listones y su estela); F la carta (para la luz;
// null en el búfer fijo); s la escala; d 1 a la derecha | −1
function a_ccJuncoTinta(R, F, x, y, t, d, s, fijo = false) {
  const P = (X, Y, c) => (F ? a_ccPon(R, F, X, Y, c) : R.pset(Math.round(X), Math.round(Y), c)), tinta = hex('#2a2420'), vr = hex('#b8382a'), vrS = hex('#7a2018'), ma = hex('#7a5032');
  const cab = fijo ? 0 : Math.sin(t * 1.6 + x * 0.1) * 0.6, X = Math.round(x), Y = Math.round(y + (fijo ? 0 : Math.sin(t * 1.2 + x) * 0.5)), S = (v) => Math.round(v * s);
  for (let i = -S(5); i <= S(5); i++) { const yy = Y - (i * d < -S(3) ? 1 : 0) + Math.round(cab * i / S(5) * 0.6); P(X + i, yy, ma); P(X + i, yy + 1, tinta); }
  P(X - S(5) * d, Y - 2, tinta); P(X - S(5) * d, Y - 1, ma);
  for (const [px, hh, w] of [[-1, 7, 3], [2, 5, 2]]) { const mx = X + S(px) * d; for (let j = 1; j <= S(hh); j++) P(mx, Y - j, tinta);
    for (let j = 2; j <= S(hh); j++) for (let i = 1; i <= S(w); i++) P(mx + i * d, Y - j, (j % 2 === 0 && s >= 1.5) ? vrS : (i === S(w) ? vrS : vr)); }
  // la estela de tinta clara detrás
  if (!fijo) for (let i = 1; i <= S(4); i++) if ((i + Math.floor(t * 3)) % 2) P(X - (S(6) + i) * d, Y + 1, hex('#e8f0ec'));
}

// la vida de la carta general: la mesa (la llama y su brillo, el vapor del té, el humo del incienso, el polvo, la polilla)
// y la carta (juncos que navegan, nubes de tinta que pasan, ánsares, el brillo que corre por las olas)
function a_ccVidaGeneral(R, t, F, k) {
  const fl = Math.sin(t * 17) > 0.2 ? 1 : 0;
  R.rect(207, 7, 209, 10, hex('#ffe8a0')); R.pset(208, 8 - fl, hex('#fffbe8')); R.pset(208, 10, hex('#ff9a3a'));
  if (!F.dia) for (let x = 196; x <= 220; x++) a_ccVela(R, x, 9, hex('#fff8d8'), Math.max(0, 0.25 + (k - 1) * 4));
  a_ccHumo(R, t, 244, 24, 0, 0.5); a_ccHumo(R, t, 156, 20, 3, 0.35);
  for (let n = 0; n < 16; n++) { const x = 110 + ((h(n, 1, 550) * 130 + t * (1.5 + n % 3)) % 130), y = 52 + ((h(n, 2, 550) * 90 + Math.sin(t * 0.4 + n) * 6 - t * 1.2) % 90 + 90) % 90; if (!a_ccQuieta(x, y)) a_ccVela(R, x, y, hex('#fff8e0'), 0.45); }
  { const a = t * 2.3, X = Math.round(208 + Math.cos(a) * 15 + Math.sin(a * 2.7) * 3), Y = Math.round(12 + Math.sin(a * 1.3) * 7), ala = Math.sin(t * 30) > 0 ? 1 : 0;
    R.pset(X, Y, hex('#6a5a48')); R.pset(X - 1, Y - ala, hex('#a89880')); R.pset(X + 1, Y - ala, hex('#a89880')); R.pset(X, Y + 1, hex('#4a3a2a')); }
  const [mx0, my0, mx1, my1] = A_CC_MARCO;
  R.recorte([mx0, my0, mx1, my1]);
  a_ccBrilloOlas(R, t, F);
  // los juncos pintados que navegan despacio a lo largo de la costa
  for (const [x0, y0, v, d] of [[120, 128, 1.1, 1], [300, 128, 0.8, -1], [40, 160, 0.9, 1]]) { const x = x0 + ((t * v * d) % 60); a_ccJuncoTinta(R, F, x, y0 + Math.sin(x * 0.05) * 2, t, d, 1); }
  // las nubes de tinta que pasan sobre los montes, a tres velocidades
  for (const [y, v, s, f] of [[50, 2.2, 1, 0], [62, 3.4, 1.2, 0.4], [76, 1.4, 0.8, 0.75]]) { const x = 24 + (((f * 280 + t * v) % 280) + 280) % 280; a_ccNube(R, F, x, y, s, (X, Y) => !a_ccQuieta(X, Y)); }
  // una bandada de ánsares que cruza la tierra
  a_ccAnsares(R, F, t, 30, 270, 58, 9);
  R.recorte(null);
}

// el vapor (o el humo) que sube en volutas desde (x, y), recortado bajo la barra del año
function a_ccHumo(R, t, x, y, k, a) {
  for (let n = 0; n < 14; n++) { const u = ((t * 0.45 + n / 14 + k * 0.13) % 1), Y = y - u * 16, X = x + Math.sin(u * 7 + t * 1.3 + k) * (1 + u * 3); if (Y < 15 && X < 172) continue; a_ccVela(R, X, Y, hex('#f4f0e8'), a * (1 - u) * (n & 1 ? 1 : 0.6)); }
}

// el brillo que corre por las crestas de las olas pintadas (como la luz que resbala por el papel)
function a_ccBrilloOlas(R, t, F) {
  const O = F.olas; for (let k = 0; k < O.length; k += 2) { const i = O[k], x = i % 320, y = (i / 320) | 0, v = Math.sin(t * 1.1 - x * 0.045 + y * 0.03); if (v > 0.82) R.pset(x, y, a_ccLuz(hex('#f4fbf8'), a_ccL(F, x, y))); }
}

// una nube de tinta a la manera china (volutas blancas con su contorno azul claro) en (x, y)
function a_ccNube(R, F, x, y, s, puede) {
  const bl = hex('#fbf8f0'), bo = hex('#8ab0b8');
  const lob = [[-5, 0, 3], [-1, -2, 3.4], [3, -1, 3], [6, 1, 2]];
  for (let Y = Math.floor(y - 6 * s); Y <= y + 2 * s; Y++) for (let X = Math.floor(x - 10 * s); X <= x + 10 * s; X++) { if (!puede(X, Y)) continue; const i = (X - x) / s, j = (Y - y) / s; let dmin = 9;
    for (const [a, b, r] of lob) dmin = Math.min(dmin, Math.hypot(i - a, j - b) - r); if (j > 2) continue;
    if (dmin < -0.6 / s) a_ccVela(R, X, Y, bl, 0.75); else if (dmin < 0.6 / s) a_ccVela(R, X, Y, bo, 0.7); }
  // las volutas: un rizo en cada lóbulo
  for (const [a, b] of [[-5, 0], [-1, -2]]) { const X = Math.round(x + a * s), Y = Math.round(y + b * s); if (puede(X, Y)) { a_ccVela(R, X, Y, bo, 0.6); a_ccVela(R, X + 1, Y, bo, 0.6); a_ccVela(R, X + 1, Y + 1, bo, 0.5); } }
}

// una bandada de ánsares (uves de tinta que aletean) que cruza de x0 a x1 a la altura y
function a_ccAnsares(R, F, t, x0, x1, y, k) {
  const u = ((t * 0.04 + k * 0.1) % 1), X = x0 + (x1 - x0) * u;
  for (let n = 0; n < 5; n++) { const bx = Math.round(X - Math.abs(n - 2) * 4), by = Math.round(y + (n - 2) * 2 + Math.sin(t * 2 + n) * 0.5), ala = Math.sin(t * 9 + n) > 0 ? 1 : 0; if (a_ccQuieta(bx, by)) continue;
    a_ccPon(R, F, bx, by, hex('#3a3026')); a_ccPon(R, F, bx - 1, by - ala, hex('#3a3026')); a_ccPon(R, F, bx + 1, by - ala, hex('#3a3026')); }
}

function a_ccGeoGeneral(F) {
  return { encuadre: 'carta', camara: 'general', suelo: 160, libre: [30, 290], papel: [...A_CC_MARCO],
    lugares: { canton: [154, 72], macao: [136, 106], lantau: [164, 110], fujian: [262, 70], vietnam: [42, 133], islas: [188, 114], costaEste: [216, 96], mar: [176, 146] },
    tramos: { verde: [64, 136], blanca: [116, 156], negra: [128, 124], roja: [170, 126], azul: [218, 116], amarilla: [262, 96] },
    cerco: [[50, 136], [70, 118], [104, 126], [124, 112], [148, 116], [174, 114], [198, 104], [222, 98], [244, 92], [266, 84], [288, 76]],
    negraVa: [186, 116], balanza: [244, 163],
    luz: (x, y) => a_ccL(F, x, y), escala: () => 1 };
}

// lo de delante en la general: el pincel grande tumbado sobre la esquina de abajo a la izquierda
function a_ccDelanteGeneral(R, t) {
  for (let k = 0; k < 64; k++) a_ccVela(R, 6 + k + 2, 177 - Math.round(k * 0.12) + 2, hex('#140a04'), 0.4);
  for (let k = 0; k < 52; k++) { const x = 18 + k, y = 176 - Math.round(k * 0.12); R.pset(x, y - 1, hex('#c89a5a')); R.pset(x, y, hex('#a87a3a')); R.pset(x, y + 1, hex('#6a4a22')); if (k % 9 === 0) { R.pset(x, y - 1, hex('#8a6a3a')); R.pset(x, y, hex('#5a3a1a')); } }
  R.rect(66, 168, 70, 171, hex('#2a2420')); R.pset(70, 168, hex('#1a1612'));
  for (let k = 0; k < 12; k++) { const x = 6 + k, y = 178 - Math.round(k * 0.12), w = k < 3 ? 0 : 1; R.pset(x, y - w, hex('#e8dcc0')); R.pset(x, y, k < 5 ? hex('#1a1614') : hex('#d8c8a8')); R.pset(x, y + 1, hex('#a89878')); }
  R.pset(12, 177, hex('#4a4a52'));
}

const A_CC_P = { yH: -110, yN: 168, Z0: 420, xc: 160 };

const a_ccS = (y) => (y - A_CC_P.yH) / (A_CC_P.yN - A_CC_P.yH);

const a_ccUV = (x, y) => { const s = a_ccS(y); return [A_CC_P.xc + (x - A_CC_P.xc) / s, A_CC_P.Z0 / s - A_CC_P.Z0, s]; };

const A_CC_C_TIERRA = [[-4, 20], [324, 20], [324, 80], [304, 84], [284, 89], [266, 95], [250, 100], [234, 105], [220, 108], [208, 110], [200, 106], [194, 96], [188, 84], [182, 72], [178, 62], [174, 55], [166, 55], [163, 62], [158, 74], [151, 88], [143, 101], [137, 111], [132, 118], [126, 122], [119, 120], [110, 115], [96, 111], [80, 107], [60, 105], [40, 104], [20, 104], [-4, 104]];

const A_CC_C_ISLAS = [[206, 128, 13, 5], [226, 119, 6, 2.6], [124, 128, 4, 2], [113, 134, 5, 2.2], [244, 124, 3, 1.4], [254, 116, 4, 1.8], [262, 128, 5, 2], [276, 120, 3, 1.3], [288, 112, 4, 1.6], [298, 126, 3.5, 1.5], [236, 134, 2.6, 1.2], [190, 118, 2.4, 1.1], [182, 128, 2, 1], [96, 124, 3, 1.3], [306, 104, 3, 1.2], [270, 106, 2.4, 1], [148, 134, 3, 1.4], [222, 142, 2.4, 1.2]];

const A_CC_C_RIOS = [[[60, 36], [96, 44], [130, 50], [156, 55], [170, 56]], [[150, 26], [160, 38], [166, 48], [170, 56]], [[250, 34], [222, 44], [196, 52], [176, 57]], [[300, 52], [306, 66], [312, 82]], [[18, 52], [30, 70], [36, 88], [40, 104]]];

const A_CC_C_CIUDADES = [[170, 47, 'canton', 1.9], [126, 117, 'macao', 1.3], [90, 98, 'ciudad', 1.3], [238, 92, 'ciudad', 1.3]];

const A_CC_C_ALDEAS = [[60, 101], [104, 108], [212, 104], [262, 92], [288, 85], [146, 96]];

function a_ccCercaFijo(R, dia) {
  return a_ccCapa(R, 'cc-cerca-' + (dia ? 'dia' : 'lampara'), () => {
    const B = R.buf, base = a_ccCercaAlbedo(R);
    B.set(base.b);
    // la luz: la lámpara a la izquierda; su charco en el papel junto al pie, que se apaga hacia la derecha y el fondo
    const D = new Float32Array(57600), Lf = new Float32Array(57600);
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x;
      D[i] = y < 22 ? 9 : Math.hypot((x - 60) / 320, (y - 110) / 170) + (y < 60 ? (60 - y) / 170 : 0);
      Lf[i] = Math.max(0.3, 0.98 - Math.hypot(x - 8, (y - 34) * 1.4) / 46, y < 22 ? 0.8 - Math.hypot(x - 8, y - 30) / 120 : 0); }
    return { D, Lf, lit: a_ccIlumina(R, base.b, D, Lf, dia), dia, olas: base.olas, mar: base.mar };
  });
}

function a_ccCercaAlbedo(R) {
  return a_ccCapa(R, 'cc-cerca-albedo', () => {
    const B = R.buf;
    // el fondo del cuarto: la pared en penumbra, el estante con los rollos en sus casillas y el jarrón azul y blanco
    for (let y = 0; y < 22; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, tab = Math.floor(x / 16), lx = x % 16, n = Math.sin(y * 0.7 + tab * 1.7) * 0.4 + h(x >> 1, y >> 1, 560) * 0.5;
      B[i] = lx === 0 ? hex('#140a06') : n > 0.6 ? hex('#2e1c12') : hex('#24150c'); if (y === 18) B[i] = hex('#3a2618'); if (y === 19) B[i] = hex('#100804'); }
    for (let y = 1; y < 19; y++) for (let x = 196; x < 264; x++) { const i = y * 320 + x, cx = (x - 196) % 9, cy = (y - 1) % 6, col = Math.floor((x - 196) / 9), fil = Math.floor((y - 1) / 6);
      if (cx === 0 || cy === 0) { B[i] = hex('#4a2c1a'); continue; } const hay = h(col, fil, 561) > 0.15, rr = Math.hypot(cx - 4.5, cy - 3);
      B[i] = !hay ? hex('#0e0806') : rr < 1.2 ? [hex('#c8a060'), hex('#5aa07a'), hex('#b0402a'), hex('#e8dcc0')][Math.floor(h(col, fil, 562) * 4)] : rr < 2.6 ? hex('#e0d4b8') : hex('#1a0e08'); }
    for (let y = 0; y < 20; y++) { B[y * 320 + 195] = hex('#5a3a22'); B[y * 320 + 264] = hex('#2a1a10'); }
    for (let y = 4; y < 20; y++) for (let x = 178; x < 192; x++) { const u = (y - 4) / 15, w = u < 0.2 ? 2 : u < 0.35 ? 3 + (u - 0.2) * 20 : 6 - (u - 0.35) * 3; if (Math.abs(x - 185) > w) continue; const lx = (x - 185) / w;
      B[y * 320 + x] = lx < -0.5 ? hex('#f0f4f8') : lx > 0.5 ? hex('#9aa8b8') : hex('#dce4ec'); if ((y === 9 || y === 14) || ((x + y) % 4 === 0 && y > 9 && y < 14)) B[y * 320 + x] = lx > 0.5 ? hex('#1a2a5a') : hex('#2a4a9a'); }
    // la mesa más allá del papel (una franja de nogal en sombra)
    for (let y = 20; y < 30; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, v = Math.sin(x * 0.03 + Math.sin(y * 0.8) * 1.5) + h(x >> 3, y, 563) * 0.6; B[i] = y === 20 ? hex('#7a5232') : v > 1 ? hex('#7a5232') : v < -0.6 ? hex('#3e2616') : hex('#5e3c24'); }
    const info = a_ccMapa(R, { tierra: A_CC_C_TIERRA, islas: A_CC_C_ISLAS, rios: A_CC_C_RIOS.map((P) => Object.assign(P, { ancho: 1.6 })), ciudades: A_CC_C_CIUDADES, aldeas: A_CC_C_ALDEAS, uv: a_ccUV,
      enPapel: (x, y) => y >= 32 && y <= 166, enSeda: (x, y) => y >= 27 && y <= 167,
      montes: { n: 340, x0: 10, x1: 318, y0: 34, y1: 104, H: [14, 26] }, olas: { r: 9, paso: 5 }, sellos: [[296, 152, 6]],
      manchas: [[92, 150, 11], [262, 160, 8], [44, 120, 6]], pliegues: { x: [], y: [140] }, juncos: [[280, 140, -1], [70, 132, 1]] });
    // los almacenes de los extranjeros en la orilla de Cantón, con sus banderitas de colores lisos
    for (let k = 0; k < 6; k++) { const x = 152 + k * 4, y = 55; R.rect(x, y - 2, x + 2, y, hex('#f0ece0')); R.pset(x + 1, y, hex('#3a2a1a')); R.linea(x, y - 3, x + 2, y - 3, hex('#6a7a72')); if (k % 2 === 0) { R.linea(x + 1, y - 7, x + 1, y - 3, hex('#3a2a1a')); R.rect(x + 2, y - 7, x + 3, y - 6, [hex('#c02a2a'), hex('#2a4aa8'), hex('#f0c020')][k / 2]); } }
    // el borde de cerca del papel: el canto claro y la mesa debajo
    for (let x = 0; x < 320; x++) { B[167 * 320 + x] = hex('#f8f0dc'); for (let y = 168; y < 180; y++) B[y * 320 + x] = y === 168 ? hex('#2a160c') : (y + Math.round(Math.sin(x * 0.05) * 2)) % 5 === 0 ? hex('#4a2e1c') : hex('#6a4428'); }
    a_ccLamparaCerca(R);
    return info;
  });
}

// la lámpara de latón de cerca (el pie, la columna con anillos, el depósito, el tubo de cristal y la pantalla) con su haz
function a_ccLamparaCerca(R) {
  const lat = hex('#c8a040'), latL = hex('#f0d890'), latS = hex('#8a6a2a'), latK = hex('#4a3414');
  R.poligono([[-6, 35], [24, 35], [132, 132], [-30, 140]], (x, y) => { const p = R.pget(x, y), a = 0.13 * Math.max(0, 1 - (y - 35) / 105) * (0.8 + 0.2 * h(x >> 1, y >> 1, 566)); return a_ccMez(p, hex('#ffe8b0'), a); });
  for (let j = -4; j <= 4; j++) for (let i = -14; i <= 16; i++) if ((i / 15) ** 2 + (j / 4) ** 2 < 1) a_ccVela(R, 11 + i, 106 + j, hex('#2a1808'), 0.35);
  for (let j = -4; j <= 4; j++) for (let i = -12; i <= 12; i++) { const e = (i / 12) ** 2 + (j / 3.6) ** 2; if (e > 1) continue; R.pset(9 + i, 104 + j, j > 1 ? latS : j < -2 ? latL : i < -5 ? latL : i > 6 ? latS : lat); }
  R.linea(-2, 107, 20, 107, latK); R.rect(3, 101, 15, 101, latS);
  R.rect(7, 54, 11, 100, lat); R.rect(7, 54, 7, 100, latL); R.rect(10, 54, 11, 100, latS);
  for (const y of [60, 74, 90, 97]) { R.rect(5, y, 13, y + 1, lat); R.rect(5, y, 6, y + 1, latL); R.rect(12, y, 13, y + 1, latS); R.rect(5, y + 2, 13, y + 2, latK); }
  R.disco(9, 48, 7.5, latS); R.disco(8, 47, 6.5, lat); R.disco(6, 45, 2.5, latL); R.pset(5, 44, hex('#fff8d8'));
  R.rect(4, 39, 14, 41, lat); R.rect(4, 39, 14, 39, latL); R.rect(4, 41, 14, 41, latS);
  R.rect(6, 33, 12, 38, hex('#e8f0e8')); R.rect(11, 33, 12, 38, hex('#c0d0c8'));
  for (let j = 0; j <= 13; j++) { const w = 7 + j * 1.25, y = 21 + j; for (let i = -Math.round(w); i <= Math.round(w); i++) { const x = 9 + i; R.pset(x, y, j === 13 ? hex('#fff0b0') : j === 12 ? hex('#ffd070') : i < -w * 0.45 ? latL : i > w * 0.4 ? latS : lat); } }
  R.rect(2, 20, 16, 20, latS); R.rect(5, 19, 13, 19, latK);
}

// la vida de la carta de cerca: la llama y el polvo en el haz, la polilla, juncos y sampanes que navegan por el estuario,
// nubes que pasan sobre los montes, ánsares y el brillo de las olas
function a_ccVidaCerca(R, t, F, k) {
  const fl = Math.sin(t * 17) > 0.2 ? 1 : 0, fx = Math.round(Math.sin(t * 7.3) * 0.6);
  if (!F.dia) { R.rect(8 + fx, 33 - fl, 10 + fx, 37, hex('#ffd070')); R.pset(9 + fx, 34, hex('#fffbe8')); R.pset(9 + fx, 35, hex('#fff4c0')); R.pset(9, 37, hex('#ff8a2a'));
    for (let i = -16; i <= 18; i++) a_ccVela(R, 9 + i, 34, hex('#fff4c0'), Math.max(0, 0.3 + (k - 1) * 5));
    for (let n = 0; n < 22; n++) { const u = (h(n, 3, 570) + t * (0.02 + (n % 4) * 0.006)) % 1, y = 40 + u * 90, x = 4 + h(n, 1, 570) * (12 + (y - 35) * 1.05) + Math.sin(t * 0.7 + n) * 3; if (x < 0 || x > 319) continue; a_ccVela(R, x, y, hex('#fff8e0'), 0.55 * (1 - u)); } }
  { const a = t * 2.1, X = Math.round(10 + Math.cos(a) * 9 + Math.sin(a * 2.9) * 2), Y = Math.round(28 + Math.sin(a * 1.4) * 5), ala = Math.sin(t * 31) > 0 ? 1 : 0;
    R.pset(X, Y, hex('#6a5a48')); R.pset(X - 1, Y - ala, hex('#b8a890')); R.pset(X + 1, Y - ala, hex('#b8a890')); R.pset(X, Y + 1, hex('#4a3a2a')); }
  R.recorte([0, 32, 319, 166]);
  a_ccBrilloOlas(R, t, F);
  // juncos que suben y bajan por el estuario y uno que cruza el mar a lo lejos
  { const v = (t * 0.05) % 2, u = v < 1 ? v : 2 - v, y = 70 + u * 40, x = 170 - (y - 70) * 0.2 + 4; a_ccJuncoTinta(R, F, x, y, t, v < 1 ? 1 : -1, 0.8 + u * 0.4); }
  { const x = 330 - ((t * 3) % 360); a_ccJuncoTinta(R, F, x, 112 + Math.sin(t * 0.3), t, -1, 1.1); }
  { const x = -20 + ((t * 2.2 + 140) % 360); a_ccJuncoTinta(R, F, x, 146, t, 1, 1.6); }
  for (const [y, v, s, f] of [[38, 2, 1.1, 0], [50, 3.1, 1.5, 0.45], [64, 1.3, 1.9, 0.8]]) { const x = 30 + (((f * 300 + t * v) % 300) + 300) % 300; a_ccNube(R, F, x, y, s, (X, Y) => !a_ccQuieta(X, Y) && X > 26); }
  a_ccAnsares(R, F, t, 40, 260, 52, 3);
  R.recorte(null);
}

function a_ccGeoCerca(F) {
  return { encuadre: 'carta', camara: 'cerca', suelo: 150, libre: [30, 300], papel: [0, 32, 320, 166],
    lugares: { canton: [170, 50], macao: [126, 120], lantau: [206, 128], fujian: [306, 84], vietnam: [12, 108], islas: [262, 124], costaEste: [262, 98], mar: [176, 150] },
    tramos: { verde: [34, 122], blanca: [80, 142], negra: [108, 128], roja: [168, 124], azul: [240, 146], amarilla: [292, 134] },
    cerco: [[14, 112], [42, 112], [70, 114], [98, 118], [140, 116], [164, 110], [190, 112], [222, 112], [250, 108], [278, 100], [308, 92]],
    negraVa: [176, 120], balanza: [250, 158],
    luz: (x, y) => a_ccL(F, x, y), escala: (y) => a_ccS(y) };
}

// lo de delante en la cerca: el canto de la mesa con el reposapinceles y un pincel, la piedra de tinta y el catalejo
function a_ccDelanteCerca(R, t) {
  const L = a_ccUltima && a_ccUltima.R === R ? (x, y) => a_ccL(a_ccUltima.F, x, y) : () => 1, P = (x, y, c) => R.pset(x, y, a_ccLuz(c, L(x, y)));
  const por = hex('#eef2f4'), porS = hex('#a8b8c8'), az = hex('#2a4a9a'), k = hex('#1a120a');
  // el reposapinceles de porcelana (tres montes) con un pincel apoyado
  for (let i = -26; i <= 26; i++) for (let j = 1; j <= 3; j++) a_ccVela(R, 60 + i + 3, 174 + j, hex('#140a04'), 0.4);
  for (const [x, a] of [[40, 8], [52, 13], [64, 10], [76, 14], [86, 7]]) for (let j = 0; j < a; j++) for (let i = -5 + (j >> 1); i <= 5 - (j >> 1); i++) P(x + i, 174 - j, j === a - 1 || i === -5 + (j >> 1) ? (j === a - 1 ? por : porS) : i > 1 ? porS : por);
  for (let x = 35; x <= 91; x++) { P(x, 175, porS); P(x, 176, k); } for (const [x, y] of [[52, 168], [76, 166], [64, 170]]) { P(x, y, az); P(x + 1, y, az); P(x, y + 1, az); }
  for (let q = 0; q < 92; q++) { const x = 18 + q, y = 166 - Math.round(q * 0.1); P(x, y - 1, q < 14 ? hex('#e8dcc0') : hex('#c89a5a')); P(x, y, q < 14 ? (q < 6 ? hex('#1a1614') : hex('#d8c8a8')) : hex('#a87a3a')); P(x, y + 1, q < 14 ? hex('#a89878') : hex('#6a4a22')); if (q % 11 === 0 && q > 14) P(x, y, hex('#5a3a1a')); }
  // la piedra de tinta con su charco que brilla
  for (let x = 118; x <= 152; x++) for (let y = 160; y <= 175; y++) { const c = y === 160 ? hex('#5a5a62') : x === 152 || y === 175 ? hex('#141418') : x === 118 ? hex('#3a3a44') : hex('#2a2a30'); P(x, y, c); }
  for (let x = 122; x <= 144; x++) for (let y = 163; y <= 171; y++) if (((x - 133) / 11) ** 2 + ((y - 167) / 4) ** 2 <= 1) P(x, y, hex('#08080c'));
  P(127, 165, hex('#8a9aaa')); P(128, 165, hex('#5a6a7a')); P(126 + Math.round(Math.sin(t * 0.8) * 2), 166, hex('#3a4a5a'));
  // el catalejo de latón y piel, tumbado con su sombra, con el ocular que brilla
  for (let x = 200; x < 320; x++) for (let j = 1; j <= 3; j++) a_ccVela(R, x + 2, 175 + j, hex('#140a04'), 0.42);
  const tramo = (x0, x1, r, c, cL, cS) => { for (let x = x0; x <= x1; x++) for (let j = -r; j <= r; j++) P(x, 168 + j - Math.round((x - 200) * 0.08), j < -r * 0.4 ? cL : j > r * 0.45 ? cS : c); };
  tramo(204, 234, 4, hex('#c8a040'), hex('#f4dc90'), hex('#8a6a2a')); tramo(235, 280, 5, hex('#6a3a22'), hex('#9a5a32'), hex('#3a1c10')); tramo(281, 290, 6, hex('#c8a040'), hex('#f4dc90'), hex('#8a6a2a')); tramo(291, 319, 7, hex('#6a3a22'), hex('#9a5a32'), hex('#3a1c10'));
  for (const x of [234, 281, 290]) for (let j = -7; j <= 7; j++) P(x, 168 + j - Math.round((x - 200) * 0.08), x === 234 ? hex('#4a3414') : hex('#f0d890'));
  for (let j = -3; j <= 3; j++) P(201, 168 + j, hex('#4a3414')); for (let j = -2; j <= 2; j++) P(202, 168 + j, hex('#2a3a4a'));
  { const b = Math.sin(t * 1.3) > 0.6; P(202, 167, b ? hex('#ffffff') : hex('#8ab0d0')); if (b) P(203, 166, hex('#fff8d8')); }
}

// las luces de las cuatro horas: el cielo (cuatro paradas de arriba al horizonte), las nubes (sombra, cuerpo, luz), el
// mar (horizonte → cerca), sus brillos, la bruma, el astro y el velo que tiñe lo demás
const D_HORAS = {
  dia: { cielo: ['#3f86cc', '#69ade0', '#a4d2ea', '#d8ecef'], nube: ['#9ab6d2', '#d8e6f0', '#ffffff'], mar: ['#86c2cc', '#3a92a2', '#22707f', '#17546a'], marL: '#bfe8ec', marB: '#f6ffff', bruma: '#dfeaea', astro: 'sol' },
  atardecer: { cielo: ['#3c3e7e', '#a6627a', '#ee8e5e', '#fbd08c'], nube: ['#7e4462', '#de8670', '#ffd39c'], mar: ['#e6a67a', '#9a6a7c', '#55507a', '#2e3456'], marL: '#ffcf8c', marB: '#fff2c4', bruma: '#f0c0a2', astro: 'ocaso' },
  gris: { cielo: ['#6c7884', '#8a949c', '#a4acb2', '#bcc2c4'], nube: ['#646e78', '#8a9298', '#acb2b6'], mar: ['#9aa6a8', '#687a7c', '#4c5e64', '#3a4a52'], marL: '#c4ced0', marB: '#e2e8e8', bruma: '#c4caca', astro: null },
  noche: { cielo: ['#0a1030', '#141c46', '#202c5c', '#30406e'], nube: ['#141a38', '#242c50', '#3e4872'], mar: ['#2e3c64', '#1a2650', '#111b3e', '#0a1230'], marL: '#5a6ca4', marB: '#c8d6f4', bruma: '#36426a', astro: 'luna' },
};

const d_palC = new Map();

// la paleta de una hora en colores del lienzo (se convierte una vez)
function d_pal(hora) {
  let p = d_palC.get(hora);
  if (!p) { const P = D_HORAS[hora]; p = { ...P, cielo: P.cielo.map(hex), nube: P.nube.map(hex), mar: P.mar.map(hex), marL: hex(P.marL), marB: hex(P.marB), bruma: hex(P.bruma) }; d_palC.set(hora, p); }
  return p;
}

// mezcla de dos colores del lienzo (0 = c1, 1 = c2)
function d_mez(c1, c2, a) {
  const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0;
}

// el color de noche de un color de día
function d_nocturno(c) {
  const r = c & 255, g = (c >>> 8) & 255, b = (c >>> 16) & 255;
  return (0xff000000 | (Math.min(255, Math.round(b * 0.44 + 34)) << 16) | (Math.min(255, Math.round(g * 0.32 + 18)) << 8) | Math.min(255, Math.round(r * 0.28 + 14))) >>> 0;
}

// los colores que no tiñe la hora (las luces de los faroles y las ventanas encendidas)
const D_LUCES = new Set(['#ffc860', '#ffe8a0', '#ff9a3a', '#fff4c8'].map(hex));

const d_tonoC = new Map();

// el tinte de la hora para un color de día (memorizado): atardecer cálido, gris apagado, noche azul oscura
function d_tono(hora) {
  let f = d_tonoC.get(hora);
  if (!f) {
    const cache = new Map(), cal = hex('#f08a50'), gr = hex('#7a848c');
    const base = hora === 'atardecer' ? (c) => d_mez(d_mez(c, cal, 0.2), 0, 0.1) : hora === 'gris' ? (c) => d_mez(c, gr, 0.32) : hora === 'noche' ? d_nocturno : null;
    f = base ? (c) => { if (D_LUCES.has(c)) return c; let v = cache.get(c); if (v === undefined) { v = base(c); cache.set(c, v); } return v; } : (c) => c;
    d_tonoC.set(hora, f);
  }
  return f;
}

// ruido de valor suave en una dimensión (0–1)
function d_vn(x, k) { const i = Math.floor(x), f = x - i, s = f * f * (3 - 2 * f); return h(i, 0, k) * (1 - s) + h(i + 1, 0, k) * s; }

const D_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

// oscurece (a > 0) o aclara hacia c un píxel ya pintado
function d_osc(R, x, y, a, c = 0xff000000) { x = Math.round(x); y = Math.round(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, d_mez(R.pget(x, y), c, a)); }

const d_capas = new Map();

// capa fija: dibuja(k) pinta una vez en un búfer de R.nuevo(); k (0 otro, 1 cielo, 2 agua) dice dónde pueden ir nubes y
// brillos; se copia en cada fotograma
function d_capa(R, clave, dibuja) {
  let c = d_capas.get(clave);
  if (!c) { const b = R.nuevo(), prev = R.usar(b), k = new Uint8Array(57600); const info = dibuja(k) || {}; R.usar(prev); c = { b, k, info }; d_capas.set(clave, c); }
  R.copiar(c.b);
  return c;
}

// tras pintar el cielo y el mar (foto), marca lo que sigue siendo cielo (y < hor) o agua; lo demás queda 0
function d_marca(R, foto, k, hor) { const B = R.buf, lim = hor * 320; for (let i = 0; i < 57600; i++) k[i] = B[i] === foto[i] ? (i < lim ? 1 : 2) : 0; }

// tiñe con la luz de la hora lo que no es cielo ni agua (eso ya va en su paleta)
function d_luz(R, k, hora) { if (hora === 'dia') return; const B = R.buf, tn = d_tono(hora); for (let i = 0; i < 57600; i++) if (!k[i]) B[i] = tn(B[i]); }

const D_VACIO = 0x01020304;

// pieza fija que va por delante (o por encima) de otras cosas: se pinta una vez en un búfer vacío y se copian solo sus
// píxeles; se tiñe con la hora
function d_pieza(R, clave, hora, dibuja) {
  let p = d_capas.get('~' + clave);
  if (!p) {
    const b = R.nuevo(); b.fill(D_VACIO); const prev = R.usar(b); dibuja(); R.usar(prev);
    const tn = d_tono(hora), idx = []; for (let i = 0; i < 57600; i++) if (b[i] !== D_VACIO) { idx.push(i); b[i] = tn(b[i]); }
    p = { b, idx: Int32Array.from(idx) }; d_capas.set('~' + clave, p);
  }
  const B = R.buf; for (const i of p.idx) B[i] = p.b[i];
}

// el cielo fijo: degradado tramado en doce pasos entre las cuatro paradas de la hora, y el astro (sol con su halo, el sol
// poniente medio hundido en el horizonte, o la luna con estrellas)
function d_cieloFijo(R, hor, P, astro = [236, 22]) {
  const B = R.buf, cs = P.cielo, pasos = [];
  for (let i = 0; i < 12; i++) { const u = i / 11 * 3, j = Math.min(2, Math.floor(u)); pasos.push(d_mez(cs[j], cs[j + 1], u - j)); }
  for (let y = 0; y < hor; y++) { const u = Math.pow(y / Math.max(1, hor - 1), 0.85) * 11, j = Math.min(10, Math.floor(u)), f = u - j;
    for (let x = 0; x < 320; x++) B[y * 320 + x] = f * 16 > D_BAYER[(y & 3) * 4 + (x & 3)] ? pasos[j + 1] : pasos[j]; }
  const [sx, sy] = astro, halo = (r, c, a) => { for (let y = Math.max(0, sy - r); y <= Math.min(hor - 1, sy + r); y++) for (let x = Math.max(0, sx - r); x <= Math.min(319, sx + r); x++) { const d = Math.hypot(x - sx, y - sy); if (d < r) B[y * 320 + x] = d_mez(B[y * 320 + x], c, a * (1 - d / r) ** 1.5); } };
  if (P.astro === 'sol') { halo(22, hex('#fff6d8'), 0.55); R.disco(sx, sy, 6, hex('#fff2c0')); R.disco(sx, sy, 5, hex('#fffbe6')); R.disco(sx - 1, sy - 1, 2, hex('#ffffff')); }
  else if (P.astro === 'ocaso') { const oy = hor - 3; halo(40, hex('#ffd890'), 0.6); for (let y = oy - 10; y < hor; y++) for (let x = sx - 10; x <= sx + 10; x++) { const d = Math.hypot(x - sx, y - oy); if (d < 10 && y >= 0) B[y * 320 + x] = d < 6 ? hex('#fff0c0') : d < 8.5 ? hex('#ffd890') : hex('#ffb066'); }
    for (const yy of [oy - 4, oy - 1, oy + 1]) for (let x = sx - 12; x <= sx + 12; x++) if (yy >= 0 && yy < hor && (x + yy) % 5) B[yy * 320 + x] = d_mez(B[yy * 320 + x], hex('#c86a6a'), 0.5); }
  else if (P.astro === 'luna') {
    for (let k = 0; k < 90; k++) { const x = Math.round(h(k, 1, 700) * 319), y = Math.round(h(k, 2, 700) ** 1.2 * (hor - 6)); if ((x > 270 && y < 48) || (y < 22 && x < 176)) continue; B[y * 320 + x] = k % 7 ? hex('#8a96c8') : hex('#e8ecff'); }
    halo(18, hex('#5a6aa0'), 0.6); R.disco(sx, sy, 5, hex('#e8e4c8')); R.disco(sx + 2, sy - 1, 4, pasos[1]); R.pset(sx - 3, sy + 1, hex('#c8c4a8')); R.pset(sx - 2, sy - 2, hex('#c8c4a8'));
  }
}

// el mar fijo entre y0 e y1: degradado tramado del horizonte a lo de cerca, con rayas de ola más largas cuanto más cerca
function d_marFijo(R, y0, y1, P, sem) {
  const B = R.buf, m = P.mar, pasos = [];
  for (let i = 0; i < 10; i++) { const u = i / 9 * 3, j = Math.min(2, Math.floor(u)); pasos.push(d_mez(m[j], m[j + 1], u - j)); }
  for (let y = Math.max(0, y0); y < Math.min(180, y1); y++) { const v = (y - y0) / Math.max(1, y1 - y0), u = Math.pow(v, 0.55) * 9, j = Math.min(8, Math.floor(u)), f = u - j, L = 2 + Math.round(v * 9);
    for (let x = 0; x < 320; x++) { let c = f * 16 > D_BAYER[(y & 3) * 4 + (x & 3)] ? pasos[j + 1] : pasos[j]; const n = h(Math.floor((x + y * 7.3) / L), y, sem);
      if (n > 0.9) c = pasos[Math.max(0, j - 1)]; else if (n < 0.1) c = pasos[Math.min(9, j + 2)]; B[y * 320 + x] = c; } }
}

// disco de nube solo sobre el cielo (k = 1)
function d_discoK(B, k, cx, cy, r, c) {
  const y0 = Math.max(0, Math.floor(cy - r)), y1 = Math.min(179, Math.ceil(cy + r)), x0 = Math.max(0, Math.floor(cx - r)), x1 = Math.min(319, Math.ceil(cx + r)), r2 = r * r;
  for (let y = y0; y <= y1; y++) { const dy = y + 0.5 - cy, f = y * 320; for (let x = x0; x <= x1; x++) { const dx = x + 0.5 - cx; if (dx * dx + dy * dy <= r2 && k[f + x] === 1) B[f + x] = c; } }
}

// cúmulo de tres tonos con la base plana; ap < 1 lo aplasta
function d_nube(B, k, cx, cy, w, sem, c, ap = 1) {
  const n = 3 + Math.round(w / 12), bolas = [];
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n - 0.5, r = w * (0.13 + 0.15 * Math.cos(u * Math.PI) + 0.07 * h(i, sem, 611)) * ap; bolas.push([cx + u * w * 0.86, cy - r * 0.45 + (h(i, sem, 612) - 0.5) * w * 0.06, r]); }
  for (const [x, y, r] of bolas) d_discoK(B, k, x, y + 1, r, c[0]);
  for (const [x, y, r] of bolas) d_discoK(B, k, x, y, r, c[1]);
  for (const [x, y, r] of bolas) d_discoK(B, k, x - 1, y - 2, r * 0.62, c[2]);
  const yb = Math.round(cy + w * 0.07 * ap); for (let x = Math.round(cx - w * 0.46); x <= Math.round(cx + w * 0.46); x++) if (x >= 0 && x < 320 && yb >= 0 && yb < 180 && k[yb * 320 + x] === 1) B[yb * 320 + x] = c[0];
}

// las nubes que se mueven: tres alturas (las bajas, pequeñas y lentas; las altas, grandes y más deprisa); con gris, más
function d_nubes(R, t, k, hor, P, sem = 0) {
  const B = R.buf, gris = P.astro === null, capas = [[0.8, 1.1, 0.32, 4], [0.52, 2.3, 0.55, 3], [0.2, 4, 0.9, 3]];
  capas.forEach(([fy, v, fw, n], ci) => { const nn = gris ? n + 2 : n; for (let j = 0; j < nn; j++) {
    const w = Math.max(10, hor * fw * (0.7 + h(j, ci, sem + 40) * 0.6)), x = ((h(j, ci + 5, sem + 40) * 560 + t * v) % 560) - 120, y = hor * fy + (h(j, ci + 9, sem + 40) - 0.5) * hor * 0.16;
    d_nube(B, k, x, y, w, sem + j * 7 + ci, P.nube, ci === 0 ? 0.5 : gris ? 0.6 : 0.85); } });
}

// gaviotas que cruzan aleteando (no entran en la zona de Atom)
function d_aves(R, t, n, y0, y1, sem, c) {
  for (let i = 0; i < n; i++) { const x = Math.round(((h(i, 1, sem) * 440 + t * (7 + h(i, 2, sem) * 7)) % 440) - 60), y = Math.round(y0 + h(i, 3, sem) * (y1 - y0) + Math.sin(t * 1.3 + i) * 2); if (x > 268 && y < 50) continue;
    const up = Math.sin(t * 8 + i * 1.7) > 0, d = up ? -1 : 0; R.pset(x, y, c); R.pset(x - 1, y + d, c); R.pset(x + 1, y + d, c); R.pset(x - 2, y + d * 2 + (up ? 0 : 1), c); R.pset(x + 2, y + d * 2 + (up ? 0 : 1), c); }
}

// los brillos del agua (solo sobre k = 2): rayas que aparecen y se apagan, más largas cuanto más cerca, con su seno de
// ola debajo; sol: [x, y] del astro bajo para su reguero de luz
function d_brillos(R, t, k, hor, P, n = 200, sem = 1, sol = null) {
  const B = R.buf;
  const raya = (x, y, L, c) => { if (y < 0 || y > 179) return; for (let j = 0; j < L; j++) { const xx = x + j; if (xx >= 0 && xx < 320 && k[y * 320 + xx] === 2) B[y * 320 + xx] = c; } };
  for (let i = 0; i < n; i++) {
    const v = h(i, 2, sem) ** 1.5, y = Math.round(hor + 1 + v * (179 - hor)), L = 1 + Math.round(v * 6), s = Math.sin(t * (1.1 + h(i, 3, sem) * 1.4) + i * 2.1);
    if (s < 0.3) continue; const x = Math.round(h(i, 1, sem) * 340 - 10 + Math.sin(t * 0.6 + i) * (1 + v * 3));
    raya(x, y, L, s > 0.8 ? P.marB : P.marL); if (v > 0.35) raya(x + 1, y + 1, L - 1, P.mar[3]);
  }
  if (sol) for (let i = 0; i < 70; i++) { const v = h(i, 5, sem), y = Math.round(sol[1] + 2 + v * v * (179 - sol[1])), w = 3 + (y - sol[1]) * 0.35, x = Math.round(sol[0] + (h(i, 6, sem) - 0.5) * w * 2 + Math.sin(t * 0.8 + i) * 2);
    if (Math.sin(t * 2.2 + i * 1.9) > 0) raya(x, y, 1 + Math.round(v * 5), i % 3 ? P.marL : P.marB); }
}

// la bruma que corre (velo que entra y sale entre y0 e y1, sin tocar el cielo)
function d_bruma(R, t, k, y0, y1, c, a, vel, sem) {
  const B = R.buf;
  for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) { const e = Math.sin((y - y0 + 0.5) / (y1 - y0 + 1) * Math.PI);
    for (let x = 0; x < 320; x++) { const i = y * 320 + x; if (k[i] === 1) continue; const n = d_vn((x + t * vel) / 34 + y * 0.09, sem) * 0.7 + d_vn((x - t * vel * 0.5) / 13 + y * 0.2, sem + 1) * 0.3, al = a * e * (n * 1.7 - 0.45);
      if (al > 0.03) B[i] = d_mez(B[i], c, Math.min(0.82, al)); } }
}

// bocanada translúcida (humo, polvo, vapor)
function d_bocanada(R, cx, cy, r, c, a) {
  const B = R.buf; for (let y = Math.max(0, Math.floor(cy - r)); y <= Math.min(179, Math.ceil(cy + r)); y++) for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(319, Math.ceil(cx + r)); x++) { const d = Math.hypot(x - cx, y - cy) / r; if (d < 1) B[y * 320 + x] = d_mez(B[y * 320 + x], c, a * (d < 0.6 ? 1 : (1 - d) * 2.5)); }
}

// el humo de una cocina: bocanadas que suben, crecen y se van con el viento
function d_humo(R, x, y, t, tn, n = 5, sem = 0) { for (let j = 0; j < n; j++) { const u = ((t * 0.35 + j / n + h(j, sem, 9)) % 1); d_bocanada(R, x + u * 9 + Math.sin(t + j) * 1.2, y - u * 22, 1 + u * 3.5, tn(hex('#d8d4cc')), 0.55 * (1 - u)); } }

const D_VEG = ['#173e22', '#24592e', '#357a38', '#56a046', '#8ac45c'].map(hex);

const D_ROCA = ['#3e3c38', '#5e5a50', '#7e7868', '#a29a84', '#c6bea4'].map(hex);

const D_ARENA = ['#a48c5a', '#c8b07c', '#e2d0a0', '#f2e6c4'].map(hex);

// una isla escarpada de x0 a x1 con su orilla en base: perfil de montaña (o.pico 0–1, dónde cae la cumbre), bosque en
// manchas con luz por la izquierda, roca con estratos en los cortados y en la orilla, playitas (o.playas [[xa, xb]]), la
// espuma de la orilla y su reflejo; o.lejos 0–1 la funde con la neblina azul de la distancia
function d_isla(R, x0, x1, base, alto, sem, o = {}) {
  const B = R.buf, lejos = o.lejos ?? 0, nb = hex('#9cbcc8'), pico = o.pico ?? 0.5, W = x1 - x0;
  const V = D_VEG.map((c) => d_mez(c, nb, lejos)), Rk = D_ROCA.map((c) => d_mez(c, nb, lejos)), A = D_ARENA.map((c) => d_mez(c, nb, lejos));
  const prof = (i) => { const u = Math.min(1, Math.max(0, i / W)), up = Math.pow(u, Math.log(0.5) / Math.log(pico)), env = Math.pow(Math.sin(Math.PI * up), 0.55); return base - alto * env * (0.74 + 0.26 * d_vn(i / 8, sem) + 0.14 * (d_vn(i / 3, sem + 3) - 0.5)); };
  const playa = (x) => (o.playas ?? []).some(([a, b]) => x >= a && x <= b), cel = lejos > 0.55 ? 2 : lejos > 0.25 ? 3 : 4;
  for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) {
    const i = x - x0, top = Math.round(prof(i)), lit = Math.max(-1, Math.min(1, (prof(i - 2) - prof(i + 2)) / 3)), steep = Math.abs(prof(i - 1) - prof(i + 1)) > 2.2;
    const rocaH = 1 + alto * 0.1 + 3 * d_vn(x / 5, sem + 7) * (1 - lejos * 0.6);
    for (let y = Math.max(0, top); y < Math.min(180, base); y++) {
      const dz = y - top; let c;
      if (playa(x) && base - y <= 2 + (x % 3 === 0 ? 1 : 0)) c = A[base - y <= 1 ? 2 : 1 + (h(x, y, sem) > 0.6 ? 1 : 0)];
      else if (base - y < rocaH || (steep && dz < 5 && h(x >> 1, y >> 1, sem + 4) > 0.3) || h(x >> 2, y >> 1, sem + 5) > 0.93) {
        let v = 2 + lit * 1.1 - (base - y < rocaH ? (rocaH - (base - y)) * 0.18 : 0); if ((y + (x >> 3)) % 3 === 0) v -= 0.9; if (h(x, y >> 2, sem + 6) > 0.9) v = 0.2; if (dz === 0) v += 0.8;
        c = Rk[Math.max(0, Math.min(4, Math.round(v)))];
      } else {
        // copas en celdas escalonadas: arriba con luz, abajo en sombra (el bosque se lee como bolas de árboles)
        const cx = Math.floor(x / cel), off = cx & 1 ? cel >> 1 : 0, cy = Math.floor((y + off) / cel), fy = (y + off) % cel, fx = x % cel;
        let v = 2.1 + lit * 1.0 - dz / (alto + 6) * 1.2 + (h(cx, cy, sem) - 0.5) * 1.3; if (fy === 0 && fx > 0) v += 0.9; else if (fy === cel - 1) v -= 0.8; if (fx === cel - 1 && fy > 0) v -= 0.4;
        if (dz === 0 && lit > -0.3) v = 4; else if (dz === 1 && lit > 0.2) v += 0.5;
        c = V[Math.max(0, Math.min(4, Math.round(v)))];
      }
      B[y * 320 + x] = c;
    }
    if (base < 180 && lejos < 0.7) { if (h(x, base, sem) > 0.4) B[base * 320 + x] = d_mez(hex('#f0f8f8'), nb, lejos); const rf = Math.round(alto * 0.28 * (1 - lejos)) + 1;
      for (let r = 1; r <= rf && base + r < 180; r++) if (r < 2 || (r + x) % 2 === 0) { const p = (base + r) * 320 + x; if (top < base) B[p] = d_mez(B[p], V[0], 0.4 * (1 - r / (rf + 1))); } }
  }
}

// un pino de costa (de los de pintura de tinta): tronco torcido con su luz y copas en pisos planos
function d_pino(R, x, base, alto, sem, esc = 1) {
  const tr = hex('#5a3a26'), trL = hex('#8a6040'), trS = hex('#3a2418');
  let px = x, pts = [];
  for (let y = base; y >= base - alto; y--) { px += (d_vn(y / 9, sem) - 0.5) * 1.1; pts.push([px, y]); }
  for (const [x1, y1] of pts) { const w = Math.max(1, Math.round((2.2 - (base - y1) / alto) * esc)); R.linea(x1 - w, y1, x1 + w, y1, tr); R.pset(x1 - w, y1, trL); R.pset(x1 + w, y1, trS); }
  for (let k = 0; k < 5; k++) { const [cx, cy] = pts[Math.min(pts.length - 1, Math.round(alto * (0.45 + k * 0.13)))], ww = (16 - k * 2.2) * esc, lado = k % 2 ? 1 : -1, ox = cx + lado * (4 + h(k, sem) * 6) * esc;
    R.linea(cx, cy, ox, cy - 2, trS);
    for (let j = -3; j <= 3; j++) for (let i = -ww; i <= ww; i++) { const e = (i / ww) ** 2 + (j / 3.2) ** 2 + (h(Math.round(ox + i) >> 1, cy + j, sem) - 0.5) * 0.5; if (e > 1) continue; R.pset(ox + i, cy + j - 2, j < -1 ? (h(ox + i, cy, sem + 1) > 0.4 ? D_VEG[3] : D_VEG[2]) : j < 1 ? D_VEG[1] : D_VEG[0]); }
  }
}

// casa de pescadores sobre pilotes a cualquier escala: pilotes hasta el agua, el piso de tablas, la pared de estera o de
// tablas, la puerta, la ventana de celosía y el tejado (o.tejado 'teja' | 'paja') con los aleros que se levantan
function d_casaP(R, x, piso, w, alto, agua, sem, o = {}) {
  const pil = hex('#3a281a'), pilL = hex('#6a4a30'), paso = Math.max(3, Math.round(w / 5));
  for (let px = x + 1; px <= x + w - 1; px += paso) { R.linea(px, piso + 1, px, agua, pil); if (w > 20) R.linea(px + 1, piso + 1, px + 1, agua, pilL); R.pset(px, agua, hex('#e8f4f4')); }
  if (w > 24) for (let px = x + 1; px + paso <= x + w - 1; px += paso) R.linea(px, piso + 2, px + paso, agua - 2, pil);
  R.rect(x - 2, piso - 1, x + w + 2, piso, hex('#5a3a22')); R.linea(x - 2, piso - 1, x + w + 2, piso - 1, hex('#94683e'));
  const hp = Math.round(alto * 0.55), yp = piso - 2 - hp, tabla = o.pared === 'tabla';
  for (let y = yp; y <= piso - 2; y++) for (let xx = x; xx <= x + w; xx++) {
    let c; if (tabla) { c = (xx - x) % 3 === 0 ? hex('#5a3c24') : h(xx, y >> 2, sem) > 0.85 ? hex('#7a5434') : hex('#8a6440'); }
    else { const tr = ((xx >> 1) + (y >> 1)) & 1; c = tr ? hex('#b89a62') : hex('#9e8250'); if ((y - yp) % 4 === 0) c = hex('#8a7044'); }
    R.pset(xx, y, c);
  }
  R.linea(x, yp, x, piso - 2, hex('#4a3020')); R.linea(x + w, yp, x + w, piso - 2, hex('#4a3020')); if (w > 14) R.linea(x + (w >> 1), yp, x + (w >> 1), piso - 2, hex('#4a3020'));
  for (let y = yp; y <= piso - 2; y++) R.pset(x + w - 1, y, d_mez(R.pget(x + w - 1, y), 0, 0.3));
  const dw = Math.max(2, Math.round(w * 0.18)), dx = x + Math.round(w * (o.puerta ?? 0.3));
  R.rect(dx, piso - 2 - Math.round(hp * 0.75), dx + dw, piso - 2, hex('#2a1c14')); if (w > 18) R.linea(dx, piso - 2 - Math.round(hp * 0.75), dx + dw, piso - 2 - Math.round(hp * 0.75), hex('#5a3a22'));
  if (w > 16) { const vx = x + Math.round(w * 0.66), vy = yp + Math.round(hp * 0.25), vw = Math.max(3, Math.round(w * 0.16)), vh = Math.max(3, Math.round(hp * 0.35));
    R.rect(vx, vy, vx + vw, vy + vh, o.luz ? hex('#ffc860') : hex('#3a2a20')); for (let i = vx + 1; i < vx + vw; i += 2) R.linea(i, vy, i, vy + vh, hex('#6a4a30')); R.linea(vx, vy + (vh >> 1), vx + vw, vy + (vh >> 1), hex('#6a4a30')); }
  // el tejado: trapecio con aleros, filas de teja (o de paja) y la cumbrera con las puntas hacia arriba
  const yt = piso - alto, al = Math.max(2, Math.round(w * 0.12)), paja = o.tejado === 'paja';
  const cT = paja ? [hex('#5e4c2e'), hex('#8a7246'), hex('#b09868')] : [hex('#34403a'), hex('#56665e'), hex('#7a8a80')];
  for (let y = yt; y <= yp; y++) { const u = (y - yt) / Math.max(1, yp - yt), ext = Math.round(al * u + 1); for (let xx = x - ext; xx <= x + w + ext; xx++) {
    let c = cT[1]; if (paja) { if (h(xx, y, sem) > 0.7) c = cT[2]; if ((y - yt) % 3 === 2 || h(xx >> 1, y, sem + 2) < 0.12) c = cT[0]; } else { if ((y - yt) % 2 === 1) c = cT[0]; else if ((xx + (y >> 1)) % 3 === 0) c = cT[2]; }
    if (xx > x + w - 2) c = d_mez(c, 0, 0.25); R.pset(xx, y, c); } }
  R.linea(x - 1, yt - 1, x + w + 1, yt - 1, paja ? cT[0] : hex('#26302c')); R.pset(x - 2, yt - 2, cT[0]); R.pset(x + w + 2, yt - 2, cT[0]);
  R.linea(x - al - 1, yp + 1, x + w + al + 1, yp + 1, d_mez(cT[0], 0, 0.4));
  for (let xx = x; xx <= x + w; xx++) R.pset(xx, yp + 2, d_mez(R.pget(xx, yp + 2), 0, 0.35));
}

// gente pequeña de fondo (unos 11 px): o.accion 'anda' | 'carga' (saco al hombro) | 'martillo' (clava una estaca) |
// 'red' (agachado, remienda) | 'lanza' (de guardia) | 'quieto'; o.dir, o.ropa, o.sombrero 'conico' | 'soldado'; tn tiñe
function d_gente(R, x, y, t, o = {}) {
  x = Math.round(x); y = Math.round(y);
  const tn = o.tn ?? ((c) => c), d = o.dir ?? 1, ac = o.accion ?? 'quieto', f = t * (o.vel ?? 5) + (o.k ?? 0);
  const piel = tn(hex('#d89a68')), ropa = tn(hex(o.ropa ?? '#4a6a9a')), ropaS = d_mez(ropa, 0, 0.35), pie = tn(hex(o.pierna ?? '#2a2a32'));
  const sold = o.sombrero === 'soldado', sb = tn(hex(sold ? '#3a3036' : '#d2b06a')), sbS = tn(hex(sold ? '#1e1a1e' : '#9a7a42'));
  const ag = ac === 'red' ? 3 : 0, anda = ac === 'anda' || ac === 'carga', p = anda ? Math.floor(f) & 1 : 0, yy = y - ag;
  for (let i = -2; i <= 2; i++) d_osc(R, x + i, y + 1, 0.3);
  if (ac !== 'red') { R.linea(x - 1, yy - 3, x - 1 + (p ? -1 : 0), yy, pie); R.linea(x + 1, yy - 3, x + 1 + (p ? 1 : 0), yy, pie); }
  else { R.linea(x - 2, y, x + 2, y, pie); }
  R.rect(x - 1, yy - 7, x + 1, yy - 4, ropa); R.linea(x + (d > 0 ? -1 : 1), yy - 7, x + (d > 0 ? -1 : 1), yy - 4, ropaS); R.linea(x - 2, yy - 4, x + 2, yy - 4, ropaS);
  if (sold) { R.pset(x, yy - 6, tn(hex('#f0e8d0'))); R.pset(x, yy - 5, tn(hex('#c8302a'))); }
  R.rect(x - 1, yy - 9, x + 1, yy - 8, piel); R.pset(x + d, yy - 9, piel);
  R.linea(x - 2, yy - 10, x + 2, yy - 10, sb); R.linea(x - 1, yy - 11, x + 1, yy - 11, sb); R.pset(x, yy - 12, sold ? tn(hex('#d83a2a')) : sb); R.pset(x + 2, yy - 10, sbS); R.pset(x - 3, yy - 10, sbS); R.pset(x + 3, yy - 10, sbS);
  if (ac === 'carga') { const s = tn(hex('#d8c08a')), sS = tn(hex('#a88a58')); R.rect(x - d * 2 - 1, yy - 11, x - d * 2 + 2, yy - 8, s); R.linea(x - d * 2 - 1, yy - 8, x - d * 2 + 2, yy - 8, sS); R.pset(x - d * 2, yy - 12, sS); R.pset(x + d * 2, yy - 6, piel); }
  else if (ac === 'martillo') { const g = Math.sin(t * 7 + (o.k ?? 0)), hx = x + d * 3, hy = yy - 6 - Math.round(g * 3); R.linea(x + d, yy - 6, hx, hy, piel); R.linea(hx, hy, hx + d * 2, hy - 1, tn(hex('#6a4a30'))); R.rect(hx + d * 2, hy - 2, hx + d * 3, hy, tn(hex('#8a8a88'))); }
  else if (ac === 'lanza') { const lx = x + d * 2; R.linea(lx, yy - 17, lx, y, tn(hex('#6a4a30'))); R.linea(lx, yy - 20, lx, yy - 17, tn(hex('#c8ccd0'))); R.pset(lx - 1, yy - 16, tn(hex('#c8302a'))); R.pset(lx + 1, yy - 16, tn(hex('#c8302a'))); R.pset(lx - d, yy - 7, piel); }
  else if (ac === 'red') { R.pset(x + d * 2, yy - 5 + (Math.sin(t * 4 + (o.k ?? 0)) > 0 ? 0 : 1), piel); }
  else R.pset(x + d * 2, yy - 5, piel);
}

// un bote de remos pequeño con dos o tres remeros que bogan (los remos suben y bajan)
function d_bote(R, x, agua, t, s, tn, k = 0, dir = 1) {
  const L = Math.round(14 * s), cs = tn(hex('#6a4428')), cL = tn(hex('#9a6c40')), g = Math.sin(t * 3 + k);
  R.poligono([[x - L, agua - 2 * s], [x + L, agua - 3 * s], [x + L - 2 * s, agua + 1], [x - L + 2 * s, agua + 1]], cs); R.linea(x - L, agua - 2 * s, x + L, agua - 3 * s, cL);
  const n = s > 0.7 ? 3 : 2; for (let j = 0; j < n; j++) { const px = Math.round(x + (j - (n - 1) / 2) * 7 * s), py = Math.round(agua - 3 * s);
    R.rect(px - 1, py - Math.round(3 * s), px, py - 1, tn(hex('#4a4a5a'))); R.pset(px, py - Math.round(4 * s), tn(hex('#d89a68')));
    R.linea(px, py - 1, px - Math.round(dir * (5 + g * 2) * s), agua + 2, tn(hex('#a88050'))); }
  for (let i = 0; i < 3; i++) R.pset(x - dir * (L + 2 + i * 2), agua + (i & 1), tn(hex('#e8f4f4')));
}

function d_islasFijo(R, k, hora) {
  const P = d_pal(hora), hor = 40;
  d_cieloFijo(R, hor, P, [236, 22]); d_marFijo(R, hor, 180, P, 3);
  const foto = R.buf.slice();
  // lejos: la costa del continente y las islas más lejanas, casi azules
  d_isla(R, -40, 110, hor + 1, 10, 11, { lejos: 0.84, pico: 0.6 }); d_isla(R, 96, 150, hor + 2, 5, 12, { lejos: 0.82 }); d_isla(R, 168, 250, hor + 1, 8, 13, { lejos: 0.84, pico: 0.3 }); d_isla(R, 290, 360, hor + 2, 6, 33, { lejos: 0.84 });
  d_isla(R, 4, 62, 52, 11, 14, { lejos: 0.66, playas: [[28, 38]] }); d_isla(R, 112, 196, 56, 16, 15, { lejos: 0.64, pico: 0.35 }); d_isla(R, 232, 296, 51, 9, 16, { lejos: 0.68 });
  d_isla(R, 70, 108, 62, 8, 21, { lejos: 0.55, playas: [[80, 90]] });
  // medio: islas con cortados, calas y playitas
  d_isla(R, 150, 252, 86, 26, 17, { lejos: 0.36, pico: 0.42, playas: [[166, 182]] }); d_isla(R, 246, 340, 80, 21, 18, { lejos: 0.4, pico: 0.6, playas: [[300, 312]] });
  d_isla(R, 74, 136, 94, 20, 19, { lejos: 0.3, playas: [[104, 116]] }); d_isla(R, 200, 232, 98, 9, 22, { lejos: 0.25 });
  // cerca, a la izquierda: la isla grande con su aldea sobre pilotes en la cala
  d_isla(R, -70, 120, 140, 44, 20, { lejos: 0.04, pico: 0.6, playas: [[78, 100]] });
  for (const [x, w, al, sm, te] of [[86, 12, 11, 1, 'teja'], [100, 10, 10, 2, 'paja'], [113, 13, 12, 3, 'teja'], [128, 9, 9, 4, 'paja']]) d_casaP(R, x, 132, w, al, 138, sm, { tejado: te, pared: sm % 2 ? 'estera' : 'tabla', luz: hora === 'noche' });
  // dos farallones de roca en el agua de abajo a la izquierda, con su espuma
  for (const [x0, x1, al, sm] of [[8, 34, 22, 23], [38, 52, 12, 24], [150, 166, 7, 25]]) d_isla(R, x0, x1, x0 < 100 ? 176 : 150, al, sm, { lejos: 0, pico: 0.45 });
  // un corral de pesca: dos hileras de estacas en uve con la red entre ellas
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const x = 196 + s * i * 4, y = 150 - i * 1.2; R.linea(x, y - 4, x, y + 1, hex('#4a3424')); R.pset(x, y + 2, hex('#e8f4f4')); if (i % 2) R.pset(x + s * 2, y - 2, hex('#7a6a58')); }
  R.linea(84, 133, 140, 133, hex('#7a5a3a')); for (let x = 140; x < 150; x++) R.pset(x, 133, hex('#6a4a30')); R.linea(149, 133, 149, 138, hex('#3a281a'));
  // la red colgada y el secadero de pescado junto a las casas
  for (let x = 72; x < 84; x++) for (let y = 124; y < 132; y++) if ((x + y) % 3 === 0) R.pset(x, y, hex('#5a4a3a'));
  R.linea(71, 122, 71, 132, hex('#4a3020')); R.linea(84, 122, 84, 132, hex('#4a3020')); R.linea(71, 122, 84, 122, hex('#6a4a30'));
  // abajo a la derecha: el promontorio del mirador, con hierba, roca y su pino
  for (let x = 190; x < 320; x++) { const top = Math.round(x < 236 ? 180 - (x - 190) * 0.48 - Math.sin((x - 190) / 46 * Math.PI) * 4 : 158 + Math.sin(x / 9) * 0.8 + (h(x >> 2, 0, 8) - 0.5) * 2);
    for (let y = Math.max(0, top); y < 180; y++) { const dz = y - top; let c;
      if (dz < 3 + (h(x, 1, 8) > 0.5 ? 1 : 0)) c = dz === 0 ? D_VEG[4] : h(x, y, 8) > 0.5 ? D_VEG[3] : D_VEG[2];
      else { let v = 2.2 - (x < 236 ? 0.5 : 0) - dz * 0.05; if ((y + (x >> 3)) % 4 === 0) v -= 1; if (h(x >> 1, y >> 2, 9) > 0.86) v = 0.5; if (h(x >> 2, y >> 1, 10) > 0.8) v += 1; c = D_ROCA[Math.max(0, Math.min(4, Math.round(v)))]; }
      R.pset(x, y, c); } }
  for (let x = 200; x < 236; x += 2) R.pset(x, Math.round(180 - (x - 190) * 0.48 - Math.sin((x - 190) / 46 * Math.PI) * 4) + 1, hex('#f0f8f8'));
  for (let i = 0; i < 26; i++) { const x = 238 + Math.round(h(i, 1, 30) * 78), y = 157 + Math.round(h(i, 2, 30) * 2); R.pset(x, y - 1, D_VEG[3]); R.pset(x + 1, y - 2, D_VEG[4]); if (i % 5 === 0) { R.pset(x, y - 2, hex('#f0d040')); } }
  d_pino(R, 300, 158, 46, 5);
  // un sendero de tierra y un hito de piedra en el mirador
  for (let x = 246; x < 292; x++) if (h(x >> 1, 3, 31) > 0.3) R.pset(x, 162 + Math.round(Math.sin(x / 12) * 1.5), hex('#b09a64'));
  R.rect(252, 150, 255, 158, D_ROCA[2]); R.linea(252, 150, 252, 158, D_ROCA[3]); R.linea(255, 150, 255, 158, D_ROCA[1]); R.linea(251, 149, 256, 149, D_ROCA[3]);
  d_marca(R, foto, k, hor); d_luz(R, k, hora);
}

function d_vIslas(R, t, o, hora) {
  const P = d_pal(hora), tn = d_tono(hora), c = d_capa(R, 'islas|' + hora, (k) => d_islasFijo(R, k, hora));
  d_nubes(R, t, c.k, 40, P, 3); d_brillos(R, t, c.k, 40, P, 260, 4, P.astro === 'ocaso' ? [236, 37] : null);
  d_aves(R, t, 5, 50, 100, 2, tn(hex('#f4f4f0')));
  // sampanes diminutos que van y vienen entre las islas, y los de la aldea
  for (const [x0, y, v, s] of [[40, 104, 3, 0.35], [260, 124, -2.2, 0.45], [160, 70, 1.4, 0.25]]) { const x = ((x0 + t * v) % 360 + 360) % 360 - 20; d_bote(R, x, y, t, s, tn, x0, v > 0 ? 1 : -1); }
  d_humo(R, 92, 120, t, tn, 4, 1); d_humo(R, 119, 119, t, tn, 4, 2);
  for (let j = 0; j < 3; j++) d_gente(R, 96 + j * 15 + Math.round(Math.sin(t * 0.7 + j) * 2), 132, t, { tn, accion: j === 1 ? 'red' : 'anda', dir: j % 2 ? -1 : 1, k: j, vel: 3, ropa: ['#4a6a9a', '#7a5a3a', '#5a7a5a'][j] });
  // el barco imperial, solo y lento, que se mete en la bruma
  let barco = null; if (o.barco !== false) { const bx = o.barcoX ?? 96 + t * 2; barco = c_barcoImperial(R, bx, 112, t, { escala: 0.32, dir: 1, luz: hora, lejos: 0.2 }); for (let i = 0; i < 6; i++) R.pset(Math.round(bx - 18 - i * 3), 113 + (i & 1), tn(hex('#e8f4f4'))); }
  d_bruma(R, t, c.k, 58, 70, P.bruma, 0.55, 3, 5); d_bruma(R, t, c.k, 100, 120, P.bruma, 0.6, 4.5, 6);
  return { suelo: 158, libre: [238, 292], hor: 40, agua: 112, mirador: { x0: 238, x1: 292, suelo: 158 }, aldea: [84, 140, 132], barco, sol: P.astro ? [236, P.astro === 'ocaso' ? 37 : 22] : null };
}

// las ramas del pino del mirador por delante
function d_ramasPino(R) {
  for (let k = 0; k < 2; k++) { const cx = 312 - k * 14, cy = 172 + k * 4, ww = 18 - k * 4;
    for (let j = -3; j <= 3; j++) for (let i = -ww; i <= ww; i++) { const e = (i / ww) ** 2 + (j / 3.5) ** 2 + (h((cx + i) >> 1, cy + j, 77) - 0.5) * 0.5; if (e > 1) continue; R.pset(cx + i, cy + j, j < -1 ? D_VEG[2] : j < 1 ? D_VEG[1] : D_VEG[0]); } }
  R.linea(320, 168, 300, 172, hex('#3a2418'));
}

function d_calaFijo(R, k, hora) {
  const P = d_pal(hora), hor = 70, B = R.buf;
  d_cieloFijo(R, hor, P, [196, 30]); d_marFijo(R, hor, 146, P, 7);
  // el agua clara de la cala: deja ver la arena y las piedras del fondo cerca de la orilla
  for (let y = 112; y < 146; y++) { const u = (y - 112) / 34; for (let x = 0; x < 320; x++) { const i = y * 320 + x, rizo = Math.sin(x / 5 + Math.sin(y / 3) * 2 + y * 0.7) > 0.6 ? 0.1 : 0;
    B[i] = d_mez(B[i], hex('#7ad0c4'), Math.min(0.85, u * 0.9 + rizo)); if (u > 0.4 && h(x >> 1, y, 12) > 0.93) B[i] = d_mez(B[i], hex('#5a8a7a'), 0.6); } }
  const foto = R.buf.slice();
  d_isla(R, 120, 220, hor + 1, 7, 41, { lejos: 0.8 });
  // los dos acantilados que cierran la cala
  const acant = (x0, x1, perfil, sem, luzIzq) => { for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const top = Math.round(perfil(x)), bot = 150 - Math.round(Math.abs(x - (x0 + x1) / 2) * 0.05);
    for (let y = top; y < bot; y++) { const dz = y - top, borde = luzIzq ? (x1 - x) : (x - x0); let c;
      if (dz < 4 + Math.round(h(x, 2, sem) * 4)) { let v = 2 + (h(x >> 1, y >> 1, sem) - 0.5) * 2 + (dz === 0 ? 1.4 : 0); c = D_VEG[Math.max(0, Math.min(4, Math.round(v)))]; }
      else { let v = 2.4 + (borde < 14 ? 1 : 0) - (y - top) / 60 + (h(x >> 2, y >> 1, sem + 1) - 0.5) * 1.2; if ((y + Math.round(Math.sin(x / 11) * 3)) % 5 === 0) v -= 1.1; if (h(x, y >> 2, sem + 2) > 0.92) v = 0; if (h(x >> 2, y >> 2, sem + 3) > 0.88) c = D_VEG[1 + (h(x, y, sem) > 0.5 ? 1 : 0)];
        c = c ?? D_ROCA[Math.max(0, Math.min(4, Math.round(v)))]; }
      R.pset(x, y, c); } } };
  acant(-4, 132, (x) => 26 + Math.pow(Math.max(0, x - 40) / 92, 1.8) * 92 + (d_vn(x / 7, 41) - 0.5) * 8, 42, true);
  acant(206, 324, (x) => 52 + Math.pow(Math.max(0, 262 - x) / 56, 2) * 66 + (d_vn(x / 6, 43) - 0.5) * 6, 44, false);
  // matas y un pino pequeño colgados del acantilado izquierdo
  d_pino(R, 52, 34, 22, 9, 0.7); for (let i = 0; i < 16; i++) { const x = 4 + Math.round(h(i, 1, 46) * 110), y = 36 + Math.round(h(i, 2, 46) * 80); R.disco(x, y, 2, D_VEG[1]); R.pset(x - 1, y - 1, D_VEG[3]); }
  // la playa: arena con rizos de viento, la franja mojada, conchas, guijarros y un tronco
  for (let y = 140; y < 180; y++) { const orilla = 141 + Math.round(Math.sin(y) * 0); for (let x = 0; x < 320; x++) { const yb = orilla + Math.round(Math.sin(x / 23) * 2 + (h(x >> 3, 0, 47) - 0.5) * 2); if (y < yb) continue;
    let v = 1.6 + (y - yb) * 0.03 + (h(x >> 1, y, 48) - 0.5) * 0.9; if (Math.sin(x / 4 + y * 1.3 + Math.sin(x / 17) * 2) > 0.8) v -= 0.8; if (y - yb < 5) v -= 1.2;
    R.pset(x, y, D_ARENA[Math.max(0, Math.min(3, Math.round(v)))]); } }
  for (let i = 0; i < 30; i++) { const x = Math.round(h(i, 1, 49) * 318), y = 150 + Math.round(h(i, 2, 49) * 28); if (i % 3 === 0) { R.pset(x, y, hex('#f4ece0')); R.pset(x + 1, y, hex('#e8b8a8')); } else { R.pset(x, y, D_ROCA[2]); R.pset(x + 1, y, D_ROCA[1]); } }
  R.rect(262, 166, 300, 169, hex('#8a7a62')); R.linea(262, 166, 300, 166, hex('#b8a888')); R.linea(262, 169, 300, 169, hex('#5a4a3a')); R.linea(298, 164, 304, 160, hex('#8a7a62')); for (let x = 264; x < 298; x += 5) R.pset(x, 167, hex('#6a5a46'));
  // rocas en el agua y en la arena, con su luz
  for (const [x, y, r, s] of [[150, 124, 6, 1], [168, 128, 4, 2], [228, 132, 7, 3], [118, 150, 5, 4], [246, 146, 4, 5]]) { R.disco(x, y, r, D_ROCA[1]); R.disco(x - 1, y - 1, r - 1, D_ROCA[2]); R.disco(x - 2, y - 2, Math.max(1, r - 3), D_ROCA[3]); R.linea(x - r, y + 1, x + r, y + 1, D_ROCA[0]); for (let i = -r; i <= r; i += 2) R.pset(x + i, y + r - 1, hex('#e8f8f4')); }
  d_marca(R, foto, k, hor); d_luz(R, k, hora);
}

function d_vCala(R, t, o, hora) {
  const P = d_pal(hora), tn = d_tono(hora), c = d_capa(R, 'cala|' + hora, (k) => d_calaFijo(R, k, hora));
  d_nubes(R, t, c.k, 70, P, 9); d_brillos(R, t, c.k, 70, P, 170, 8, P.astro === 'ocaso' ? [196, 67] : null);
  d_aves(R, t, 4, 30, 80, 6, tn(hex('#f4f4f0')));
  let junco = null; if (o.junco !== false) junco = c_junco(R, 70, 120, t, { escala: 0.5, dir: 1, velas: 'plegadas', luz: hora });
  // la ola que sube y se retira en la orilla: la franja de espuma y la arena mojada que brilla
  const B = R.buf, s = Math.sin(t * 1.1), ys = 142 + Math.round(s * 3);
  for (let x = 0; x < 320; x++) { const yb = 141 + Math.round(Math.sin(x / 23) * 2 + (h(x >> 3, 0, 47) - 0.5) * 2), yf = Math.max(yb - 1, ys + Math.round(Math.sin(x / 9 + t) * 1.5));
    for (let y = yb - 2; y <= yf; y++) if (y >= 0 && y < 180) B[y * 320 + x] = d_mez(B[y * 320 + x], P.mar[1], 0.35);
    if (yf < 180) B[yf * 320 + x] = h(x, Math.floor(t * 4), 3) > 0.25 ? tn(hex('#f4fcfa')) : tn(hex('#c8e8e4'));
    if (s < 0 && yf + 2 < 180 && h(x, 7, 2) > 0.7) B[(yf + 2) * 320 + x] = tn(hex('#e0d8b8')); }
  // dos cangrejos que van de lado por la arena
  for (let j = 0; j < 2; j++) { const x = Math.round(160 + j * 70 + Math.sin(t * 0.8 + j * 2) * 14), y = 160 + j * 8, p = Math.floor(t * 6) & 1, cr = tn(hex('#c84a2a'));
    R.rect(x - 2, y - 2, x + 2, y - 1, cr); R.pset(x - 3, y - 3, cr); R.pset(x + 3, y - 3, cr); R.pset(x - 1, y - 3, tn(hex('#1e1e1e'))); R.pset(x + 1, y - 3, tn(hex('#1e1e1e'))); R.pset(x - 3, y - p, cr); R.pset(x + 3, y - 1 + p, cr); R.pset(x - 2, y, cr); R.pset(x + 2, y, cr); }
  return { suelo: 156, libre: [124, 300], hor: 70, agua: 140, orilla: 142, junco, roca: [16, 110, 100, 132] };
}

// la roca grande que esconde el junco y las piedras con algas de las esquinas
function d_rocasCala(R) {
  const roca = (cx, cy, rx, ry, sem) => { for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const dx = (x - cx) / rx, dy = (y - cy) / ry, e = dx * dx + dy * dy + (h(x >> 2, y >> 2, sem) - 0.5) * 0.3; if (e > 1 || y > 179 || x < 0 || x > 319) continue;
    let v = 2.2 - dx * 0.9 - dy * 0.9; if ((y + (x >> 3)) % 4 === 0) v -= 1; if (h(x, y >> 1, sem + 1) > 0.9) v = 0.3; if (e > 0.8) v -= 0.8; let c = D_ROCA[Math.max(0, Math.min(4, Math.round(v)))]; if (dy > 0.5 && h(x >> 1, y, sem + 2) > 0.5) c = hex('#3a5a32'); R.pset(x, y, c); } };
  roca(58, 132, 44, 18, 51); roca(28, 120, 22, 14, 52); for (let x = 16; x < 104; x++) if (h(x, 3, 53) > 0.3) R.pset(x, 145 + Math.round(Math.sin(x / 5) * 1.2), hex('#eef8f6'));
  roca(12, 178, 26, 12, 54); roca(312, 176, 24, 14, 55);
}

function d_flotaFijo(R, k, hora, hor) {
  const P = d_pal(hora); d_cieloFijo(R, hor, P, [214, 26]); d_marFijo(R, hor, 180, P, 13);
  const foto = R.buf.slice();
  d_isla(R, -30, 96, hor + 1, 14, 61, { lejos: 0.78, pico: 0.4 }); d_isla(R, 80, 130, hor + 1, 6, 62, { lejos: 0.82 }); d_isla(R, 284, 360, hor + 1, 5, 63, { lejos: 0.84 });
  d_marca(R, foto, k, hor); d_luz(R, k, hora);
}

// los cañonazos lejanos: fogonazo y bocanada de humo que crece y se va con el viento
function d_canonazos(R, t, hor, f, tn) {
  for (let j = 0; j < 5; j++) { const x = 150 + j * 28 + Math.round(h(j, 1, 70) * 12), per = 2.2 + h(j, 2, 70) * 1.6, u = ((t + h(j, 3, 70) * per) % per) / per;
    if (u < 0.08 * f + 0.02) { R.disco(x, hor - 2, 2, hex('#fff4c8')); R.pset(x + 3, hor - 2, hex('#ffc860')); }
    for (let i = 0; i < 3; i++) { const v = Math.min(1, u * 1.4 + i * 0.12); d_bocanada(R, x + v * 16 + i * 3, hor - 4 - v * 8 - i * 2, (2.5 + v * 7) * (0.5 + f * 0.5), tn(hex(i ? '#d8d4cc' : '#b8b4ac')), 0.85 * f * (1 - v * 0.6)); } }
}

function d_vFlota(R, t, o, hora) {
  const hor = 72, P = d_pal(hora), tn = d_tono(hora), c = d_capa(R, 'flota|' + hora, (k) => d_flotaFijo(R, k, hora, hor));
  d_nubes(R, t, c.k, hor, P, 13); d_brillos(R, t, c.k, hor, P, 240, 14, P.astro === 'ocaso' ? [214, 69] : null);
  d_aves(R, t, 5, 26, 66, 9, tn(hex('#f4f4f0')));
  if ((o.humo ?? 0) > 0) d_canonazos(R, t, hor, o.humo, tn);
  const n = o.n ?? 1, pasa = (x0, v) => ((x0 + t * v) % 420 + 420) % 420 - 50;
  const lejos = [[0, 78, 0.13], [44, 80, 0.15], [92, 77, 0.12], [140, 81, 0.16], [190, 78, 0.13], [236, 80, 0.15], [290, 77, 0.12], [340, 79, 0.14]];
  lejos.forEach(([x0, a, s], i) => { if (i / lejos.length < n) c_junco(R, pasa(x0, 1.2), a + Math.sin(t + i) * 0.4, t, { escala: s, dir: 1, lejos: 0.7, luz: hora }); });
  d_bote(R, pasa(70, 2), 90, t, 0.5, tn, 1); d_bote(R, pasa(250, 2.1), 92, t, 0.5, tn, 2);
  const medios = [[10, 100, 0.3], [96, 103, 0.34], [176, 99, 0.29], [262, 104, 0.33], [350, 101, 0.3]];
  medios.forEach(([x0, a, s], i) => { if (i / medios.length < n) c_junco(R, pasa(x0, 2.6), a + Math.sin(t * 0.9 + i) * 0.6, t, { escala: s, dir: 1, lejos: 0.35, luz: hora, estela: true }); });
  d_bote(R, pasa(140, 3.5), 112, t, 0.8, tn, 3); d_bote(R, pasa(320, 3.4), 114, t, 0.8, tn, 4);
  const muelle = !!o.muelle, cerca = muelle ? [[150, 124, 0.56], [300, 128, 0.6]] : [[30, 122, 0.55], [180, 127, 0.62], [330, 124, 0.5]];
  const juncos = cerca.map(([x0, a, s], i) => c_junco(R, pasa(x0, 4.2), a + Math.sin(t * 0.8 + i) * 0.8, t, { escala: s, dir: 1, luz: hora, estela: true }));
  if (muelle) d_muelleFlota(R, t, tn);
  return { suelo: muelle ? 158 : 180, libre: muelle ? [14, 124] : [20, 270], hor, agua: 120, juncos, muelle: muelle ? { x0: 0, x1: 128, suelo: 158 } : null };
}

// el muelle de pescadores de primer plano (flota general con o.muelle): tablas, pilotes, una nasa, cestos y pescadores
// pequeños que miran
function d_muelleFlota(R, t, tn) {
  for (let y = 150; y < 166; y++) { const x1 = 128 - Math.round((y - 150) * 0.3); for (let x = 0; x <= x1; x++) { let c = hex(((y - 150) >> 2) % 2 ? '#8a6440' : '#9a7048'); if ((y - 150) % 4 === 0) c = hex('#5a3c24'); if (h((x + y * 13) >> 4, y >> 2, 71) > 0.85 && (x + (y >> 2) * 7) % 16 === 0) c = hex('#4a3020'); if (h(x, y, 72) > 0.94) c = hex('#b08a5a'); R.pset(x, y, tn(c)); } }
  R.rect(0, 166, 124, 169, tn(hex('#4a3020'))); R.linea(0, 166, 124, 166, tn(hex('#7a5a38')));
  for (const x of [8, 48, 88, 120]) { R.rect(x - 2, 169, x + 2, 180, tn(hex('#3a281a'))); R.linea(x - 2, 169, x - 2, 180, tn(hex('#6a4a30'))); for (let y = 172; y < 180; y += 3) R.pset(x + 1, y, tn(hex('#2a5a3a'))); }
  for (const [x, w] of [[20, 7], [34, 6]]) { R.rect(x - w / 2, 152, x + w / 2, 157, tn(hex('#b8945a'))); for (let i = x - w / 2; i <= x + w / 2; i += 2) R.linea(i, 152, i, 157, tn(hex('#8a6a3a'))); R.linea(x - w / 2, 151, x + w / 2, 151, tn(hex('#d8b878'))); }
  // la caña de pescar apoyada, con el sedal que se mece; el rollo de cuerda y la red amontonada
  const ss = Math.sin(t * 1.5) * 2; R.linea(112, 158, 150, 128, tn(hex('#a88050'))); R.linea(150, 128, 152 + ss, 150, tn(hex('#d8d8d0')));
  for (let r = 4; r >= 1; r--) { R.disco(64, 160, r, tn(hex(r & 1 ? '#c8a868' : '#a08048'))); } R.pset(64, 160, tn(hex('#6a5030')));
  for (let y = 154; y < 160; y++) for (let x = 90; x < 106 - (y - 154); x++) if ((x + y) % 2 === 0) R.pset(x + ((y - 154) >> 1), y, tn(hex(y < 156 ? '#7a6a58' : '#5a4a3a')));
}

// el noray de delante (flota general con muelle)
function d_noray(R, x, y) { R.rect(x - 4, y - 20, x + 4, y, hex('#3a281a')); R.linea(x - 4, y - 20, x - 4, y, hex('#6a4a30')); R.linea(x - 2, y - 20, x - 2, y, hex('#5a3c26')); R.rect(x - 5, y - 22, x + 5, y - 20, hex('#4a3020')); for (let i = -4; i <= 4; i++) R.pset(x + i, y - 14 + (i & 1), hex('#c8a868')); }

function d_vFlotaCerca(R, t, o, hora) {
  const hor = 70, P = d_pal(hora), tn = d_tono(hora), c = d_capa(R, 'flotaC|' + hora, (k) => d_flotaFijo(R, k, hora, hor));
  d_nubes(R, t, c.k, hor, P, 15); d_brillos(R, t, c.k, hor, P, 260, 16, P.astro === 'ocaso' ? [214, 67] : null);
  d_aves(R, t, 4, 24, 62, 11, tn(hex('#f4f4f0')));
  if ((o.humo ?? 0) > 0) d_canonazos(R, t, hor, o.humo, tn);
  const pasa = (x0, v) => ((x0 + t * v) % 420 + 420) % 420 - 50;
  for (let i = 0; i < 6; i++) c_junco(R, pasa(i * 70, 1.4), 78 + (i % 2) * 2, t, { escala: 0.15, dir: 1, lejos: 0.7, luz: hora });
  for (let i = 0; i < 4; i++) c_junco(R, pasa(30 + i * 105, 2.4), 96 + (i % 2) * 3, t, { escala: 0.3, dir: 1, lejos: 0.35, luz: hora });
  d_bote(R, pasa(200, 3), 112, t, 0.8, tn, 5);
  const x = o.x ?? 160, dir = o.dir ?? 1, agua = 136 + Math.round(Math.sin(t * 0.9) * 1);
  const junco = c_junco(R, x, agua, t, { escala: 1, dir, luz: hora, estela: true, cabecea: true });
  // la estela y las olas grandes del primer término
  const B = R.buf; for (let i = 0; i < 40; i++) { const u = i / 40, xx = Math.round(x - dir * (50 + u * 150)), yy = agua + 2 + Math.round(u * 8 + Math.sin(t * 2 + i) * 1.5); if (xx >= 0 && xx < 320 && yy < 180 && h(i, Math.floor(t * 3), 17) > 0.35) { B[yy * 320 + xx] = tn(hex('#eef8f8')); if (xx + 1 < 320) B[yy * 320 + xx + 1] = tn(hex('#c8e4e8')); } }
  return { suelo: junco?.cubierta ?? 115, cubierta: junco?.cubierta ?? 115, libre: [x - 40, x + 40], hor, agua, junco };
}

// la espuma que salta por delante del junco grande (flota cerca)
function d_espuma(R, t, x, dir, tn) { for (let j = 0; j < 7; j++) { const u = ((t * 0.9 + j / 7) % 1), px = x + dir * (46 + j * 2) + u * dir * 6, py = 140 - Math.sin(u * Math.PI) * 9; d_bocanada(R, px, py, 1.2 + u * 1.5, tn(hex('#f4fcfc')), 0.8 * (1 - u)); } }

function d_aldeaFijo(R, k, hora) {
  const P = d_pal(hora), hor = 64, noche = hora === 'noche';
  d_cieloFijo(R, hor, P, [150, 24]); d_marFijo(R, hor, 180, P, 21);
  const foto = R.buf.slice();
  d_isla(R, -20, 80, hor + 1, 9, 81, { lejos: 0.8 });
  // la colina de atrás con bancales y una pagoda
  d_isla(R, 96, 360, 92, 46, 82, { lejos: 0.38, pico: 0.42 });
  for (let j = 0; j < 7; j++) { const y = 70 + j * 3; for (let x = 150; x < 270; x++) { const p = R.pget(x, y); if (p === R.pget(x, y - 1) || h(x >> 3, j, 83) > 0.8) continue; R.pset(x, y, d_mez(p, hex('#c8d890'), 0.35)); } }
  { const px = 200, py = 50; for (let j = 0; j < 4; j++) { const w = 6 - j, y = py - j * 4; R.rect(px - w + 1, y - 2, px + w - 1, y, hex('#c8b898')); R.linea(px - w - 1, y - 3, px + w + 1, y - 3, hex('#4a3a36')); R.pset(px - w - 2, y - 4, hex('#4a3a36')); R.pset(px + w + 2, y - 4, hex('#4a3a36')); } R.linea(px, py - 18, px, py - 15, hex('#4a3a36')); }
  // la fila de casas sobre pilotes (y casas más pequeñas detrás) con pasarelas entre ellas
  for (const [x, w, al, sm] of [[60, 16, 14, 11], [118, 14, 13, 12], [188, 16, 14, 13], [250, 14, 12, 14]]) d_casaP(R, x, 98, w, al, 108, sm, { tejado: sm % 2 ? 'paja' : 'teja', luz: noche && sm % 2 });
  const casas = [[6, 36, 32, 108, 1, 'teja', 'estera'], [52, 30, 28, 110, 2, 'paja', 'tabla'], [92, 42, 36, 106, 3, 'teja', 'estera'], [146, 30, 28, 109, 4, 'paja', 'estera'], [184, 38, 34, 107, 5, 'teja', 'tabla']];
  for (const [x, w, al, piso, sm, te, pa] of casas) d_casaP(R, x, piso, w, al, 124, sm, { tejado: te, pared: pa, luz: noche && sm % 2, puerta: 0.2 + (sm % 3) * 0.2 });
  for (const [a, b, y] of [[42, 52, 109], [82, 92, 108], [134, 146, 108], [176, 184, 108], [222, 236, 108]]) { R.linea(a, y, b, y, hex('#7a5a3a')); R.linea(a, y + 1, b, y + 1, hex('#4a3020')); for (let x = a; x <= b; x += 4) R.linea(x, y + 2, x, 124, hex('#3a281a')); }
  // un secadero de pescado en la pasarela, nasas y cestos en los porches
  R.linea(134, 96, 146, 96, hex('#6a4a30')); for (let x = 135; x < 146; x += 2) { R.linea(x, 97, x, 100, hex('#b0a080')); R.pset(x, 101, hex('#8a7a5a')); }
  for (const [x, y] of [[30, 106], [118, 104], [214, 105]]) { R.rect(x - 2, y - 3, x + 2, y, hex('#b8945a')); R.linea(x - 2, y - 3, x + 2, y - 3, hex('#d8b878')); R.pset(x, y - 2, hex('#8a6a3a')); }
  // el muelle de delante: tablas, la viga del borde, pilotes con riostras y el agua entre ellos
  for (let y = 142; y < 157; y++) for (let x = 0; x < 320; x++) { const fila = (y - 142) >> 2; let c = hex(fila % 2 ? '#8a6440' : '#987046'); if ((y - 142) % 4 === 0) c = hex('#5a3c24');
    else if ((x + fila * 23) % 37 === 0) c = hex('#4a3020'); else if (h(x >> 3, y, 84) > 0.86) c = hex('#a88050'); else if (h(x, y, 85) > 0.95) c = hex('#6a4a30'); if ((x + fila * 23) % 37 === 3 && (y - 142) % 4 === 2) c = hex('#2a1c14'); R.pset(x, y, c); }
  R.rect(0, 157, 319, 160, hex('#4a3020')); R.linea(0, 157, 319, 157, hex('#7a5a38')); for (let x = 6; x < 320; x += 37) { R.pset(x, 158, hex('#c8a868')); }
  for (let x = 10; x < 320; x += 44) { R.rect(x - 3, 160, x + 3, 180, hex('#3a281a')); R.linea(x - 3, 160, x - 3, 180, hex('#6a4a30')); R.linea(x - 2, 160, x - 2, 180, hex('#54402a')); for (let y = 170; y < 180; y++) if (h(x, y, 86) > 0.4) R.pset(x + 2, y, hex('#2a5a3a')); if (x + 44 < 320) R.linea(x + 3, 161, x + 41, 176, hex('#3a281a')); }
  // el bastidor de la red: dos postes y la cuerda (la red se mueve aparte)
  for (const x of [14, 70]) { R.rect(x - 1, 100, x + 1, 146, hex('#5a3c26')); R.linea(x - 1, 100, x - 1, 146, hex('#8a6440')); }
  R.linea(10, 101, 74, 101, hex('#8a7a5a'));
  // cestos de pesca y una tinaja
  for (const [x, w, al] of [[80, 9, 8], [92, 7, 6], [216, 8, 11]]) { for (let y = 148 - al; y <= 148; y++) for (let i = -w / 2; i <= w / 2; i++) { const tj = x === 216; let c = tj ? hex(i < 0 ? '#a8603a' : '#7a4028') : ((i + y) & 1) ? hex('#b8945a') : hex('#9a7844'); if (tj && y === 148 - al) c = hex('#4a2418'); if (tj && i === Math.floor(-w / 2) + 1) c = hex('#c8805a'); R.pset(x + i, y, c); } }
  for (let i = 0; i < 3; i++) R.pset(79 + i * 2, 140, hex('#c8d0d8'));
  // LA OFICINA DE LOS PASES: la caseta de tablas, su tejado de teja con los aleros, el toldo de estera y los estantes
  d_casaP(R, 230, 142, 74, 54, 142, 91, { tejado: 'teja', pared: 'tabla', puerta: 0.78 });
  for (let y = 102; y < 108; y++) for (let x = 222; x < 312; x++) R.pset(x, y, ((x >> 1) + y) & 1 ? hex('#c8a868') : hex('#a88a52'));
  R.linea(222, 108, 312, 108, hex('#7a6038')); for (let x = 223; x < 312; x += 3) R.pset(x, 109, hex('#8a6a40'));
  for (const x of [226, 308]) { R.linea(x, 108, x, 150, hex('#c8b070')); R.linea(x + 1, 108, x + 1, 150, hex('#8a7040')); for (let y = 112; y < 150; y += 7) R.pset(x, y, hex('#6a5030')); }
  R.rect(244, 114, 286, 116, hex('#5a3c24')); for (const [x, c] of [[247, '#c8302a'], [253, '#d8c8a0'], [259, '#c8a050'], [266, '#d8c8a0'], [272, '#5a6a8a'], [279, '#c8302a']]) R.rect(x, 110, x + 4, 113, hex(c));
  R.rect(244, 124, 286, 125, hex('#5a3c24'));
  for (let i = 0; i < 6; i++) R.rect(246 + i * 7, 120, 250 + i * 7, 123, hex(i % 2 ? '#e8dcb8' : '#d8c8a0'));
  // el tablero de la oficina: una tabla con el sello pintado (un cuadro rojo con su trama, sin letras)
  R.rect(258, 86, 276, 97, hex('#3a2418')); R.rect(259, 87, 275, 96, hex('#e8d8b0')); R.rect(262, 89, 272, 94, hex('#c02a2a')); R.rect(264, 90, 270, 93, hex('#e8d8b0')); R.rect(266, 91, 268, 92, hex('#c02a2a'));
  d_marca(R, foto, k, hor); d_luz(R, k, hora);
}

// la red que se seca en su bastidor, y se mece con el viento
function d_red(R, t, x0, x1, y0, y1, tn) {
  const c = tn(hex('#4a4038')), cL = tn(hex('#8a7a62')), w = x1 - x0;
  for (let i = 0; i <= w; i += 3) { const u = i / w, sw = Math.sin(t * 1.4 + u * 3) * 2 * Math.sin(u * Math.PI); for (let y = y0; y <= y1 - Math.round(Math.sin(u * Math.PI) * 6); y++) { const x = Math.round(x0 + i + sw * (y - y0) / (y1 - y0)); R.pset(x, y, (y & 3) === 0 ? cL : c); } }
  for (let y = y0 + 3; y <= y1; y += 4) for (let i = 0; i <= w; i++) { const u = i / w, sw = Math.sin(t * 1.4 + u * 3) * 2 * Math.sin(u * Math.PI); if (y > y1 - Math.sin(u * Math.PI) * 6) continue; if ((i + (y >> 2)) % 3 !== 1) R.pset(Math.round(x0 + i + sw * (y - y0) / (y1 - y0)), y, c); }
  for (let i = 0; i < 5; i++) { const x = x0 + 6 + i * 11, y = y1 - 4 - Math.round(Math.sin((x - x0) / w * Math.PI) * 6); R.disco(x, y, 1, tn(hex('#d8c070'))); }
}

// el farolillo de papel que se mece colgado del toldo
function d_farolito(R, t, x, y, tn) { const a = Math.sin(t * 1.6) * 1.5, fx = Math.round(x + a); R.linea(x, y - 6, fx, y - 2, tn(hex('#3a2418'))); R.rect(fx - 2, y - 2, fx + 2, y + 4, hex('#ff9a3a')); R.rect(fx - 1, y - 1, fx + 1, y + 3, hex('#ffc860')); R.linea(fx - 2, y - 2, fx + 2, y - 2, tn(hex('#3a2418'))); R.linea(fx - 2, y + 4, fx + 2, y + 4, tn(hex('#3a2418'))); R.pset(fx, y + 5, tn(hex('#c8302a'))); R.pset(fx, y + 6, tn(hex('#c8302a'))); }

// el banderín rojo de la flota que ondea (triángulo con su borde dentado, sin letras)
function d_banderin(R, t, x, y, largo, tn, c = '#c8202a') {
  const cR = tn(hex(c)), cS = d_mez(cR, 0, 0.3), cL = d_mez(cR, hex('#ffffff'), 0.2);
  for (let i = 0; i < largo; i++) { const u = i / largo, ond = Math.round(Math.sin(t * 5 - i * 0.5) * 1.5 * u), al = Math.round((1 - u) * largo * 0.45) + 1;
    for (let j = 0; j < al; j++) R.pset(x + i, y + j + ond, j === 0 ? cL : (i + Math.floor(t * 5)) % 6 < 3 ? cR : cS); if (i % 3 === 0) R.pset(x + i, y + al + ond, tn(hex('#f0c020'))); }
}

function d_vAldea(R, t, o, hora) {
  const P = d_pal(hora), tn = d_tono(hora), c = d_capa(R, 'aldea|' + hora, (k) => d_aldeaFijo(R, k, hora));
  d_nubes(R, t, c.k, 64, P, 21); d_brillos(R, t, c.k, 64, P, 220, 22, P.astro === 'ocaso' ? [150, 61] : null);
  d_aves(R, t, 5, 20, 60, 13, tn(hex('#f4f4f0')));
  d_humo(R, 20, 74, t, tn, 5, 3); d_humo(R, 112, 68, t, tn, 5, 4); d_humo(R, 202, 71, t, tn, 4, 5);
  // la ropa tendida entre dos casas, que ondea
  R.linea(42, 86, 52, 90, tn(hex('#5a4a3a'))); for (const [x, cc] of [[44, '#4a6a9a'], [48, '#e8dcc0']]) { const w = Math.round(Math.sin(t * 3 + x) * 1); R.rect(x + w, 87 + (x - 42) / 3, x + 2 + w, 92 + (x - 42) / 3, tn(hex(cc))); }
  // gente pequeña en las pasarelas y un sampán con su remero en el agua del medio; patos
  d_gente(R, 100 + Math.round(((t * 4) % 40)), 106, t, { tn, accion: 'anda', dir: 1, ropa: '#5a7a5a', vel: 4 });
  d_gente(R, 160, 109, t, { tn, accion: 'red', dir: -1, ropa: '#7a5a3a', k: 1 });
  d_gente(R, 24, 108, t, { tn, accion: 'quieto', dir: 1, ropa: '#9a4a3a' });
  const sx = ((40 + t * 5) % 380) - 30; c_sampan(R, sx, 134, t, { escala: 0.6, dir: 1, luz: hora }); d_gente(R, sx - 8, 131, t, { tn, accion: 'quieto', dir: 1, ropa: '#4a5a7a' });
  for (let j = 0; j < 3; j++) { const x = Math.round(250 + j * 7 + Math.sin(t * 0.6 + j) * 6), y = 130 + (j & 1) * 2; R.rect(x - 2, y - 1, x + 1, y, tn(hex('#f0ece0'))); R.pset(x + 1, y - 2, tn(hex('#f0ece0'))); R.pset(x + 2, y - 2, tn(hex('#f0a020'))); for (let i = 1; i < 4; i++) if ((i + Math.floor(t * 2)) & 1) R.pset(x - 2 - i * 2, y + 1, tn(hex('#d8ecee'))); }
  d_red(R, t, 15, 69, 102, 138, tn);
  // los sampanes amarrados entre los pilotes de delante, que cabecean
  c_sampan(R, 76 + Math.sin(t * 0.8) * 1.5, 174, t, { escala: 0.8, dir: -1, luz: hora }); c_sampan(R, 190 + Math.sin(t * 0.7 + 1) * 1.5, 176, t, { escala: 0.9, dir: 1, luz: hora });
  R.linea(92, 160, 84 + Math.round(Math.sin(t * 0.8) * 1.5), 168, tn(hex('#a89070'))); R.linea(186, 160, 176 + Math.round(Math.sin(t * 0.7 + 1) * 1.5), 170, tn(hex('#a89070')));
  d_banderin(R, t, 309, 82, 14, tn); R.linea(308, 78, 308, 108, tn(hex('#6a4a30')));
  return { suelo: 150, libre: [80, 222], hor: 64, agua: 160, oficina: { x0: 230, x1: 304, mostrador: [236, 292, 133], escribiente: [264, 145], cliente: [222, 150], farol: [264, 112] }, red: [15, 69], cestos: [80, 92], tinaja: 216 };
}

// el mostrador de la oficina en el plano general (por delante del escribiente): tablas, tablero, balanza y pases
function d_mostradorPeq(R) {
  R.rect(236, 133, 292, 148, hex('#7a5232')); for (let x = 236; x <= 292; x += 4) R.linea(x, 135, x, 148, hex('#5a3a22')); R.linea(237, 136, 237, 147, hex('#a07448'));
  R.rect(234, 131, 294, 133, hex('#9a6a40')); R.linea(234, 131, 294, 131, hex('#c8945a')); R.linea(234, 134, 294, 134, hex('#3a2418'));
  for (let x = 237; x <= 291; x++) if (h(x, 1, 88) > 0.4) R.pset(x, 149, hex('#3a2a1a'));
  R.rect(238, 138, 290, 139, hex('#c02a2a')); for (let x = 240; x < 290; x += 6) R.pset(x, 141, hex('#c02a2a'));
  R.linea(244, 122, 244, 130, hex('#3a2a1a')); R.linea(239, 124, 249, 124, hex('#3a2a1a')); R.linea(240, 125, 240, 128, hex('#8a8a88')); R.linea(248, 125, 248, 128, hex('#8a8a88')); R.linea(238, 129, 242, 129, hex('#c8a050')); R.linea(246, 129, 250, 129, hex('#c8a050'));
  for (let i = 0; i < 3; i++) { R.rect(276, 128 - i, 284, 129 - i, hex(i === 2 ? '#f0e6c8' : '#d8ccaa')); } R.pset(280, 126, hex('#c02a2a'));
  R.rect(286, 127, 289, 130, hex('#c02a2a')); R.linea(286, 127, 289, 127, hex('#e05a4a'));
  // la cesta de pescado en la esquina de abajo a la izquierda
  for (let y = 166; y < 180; y++) for (let x = -2; x < 22; x++) { const e = ((x - 10) / 12) ** 2 + ((y - 174) / 8) ** 2; if (e > 1) continue; R.pset(x, y, ((x + y) & 1) ? hex('#b8945a') : hex('#8a6a3a')); }
  for (let i = 0; i < 4; i++) { const x = 2 + i * 5, y = 167 + (i & 1); R.linea(x, y, x + 4, y - 1, hex('#a8b8c0')); R.pset(x + 4, y - 2, hex('#e8f0f4')); }
}

function d_oficinaFijo(R, k, hora) {
  const P = d_pal(hora), B = R.buf;
  // fondo: el mar que se ve por la ventana (para la máscara del agua y el cielo de la ventana)
  d_cieloFijo(R, 70, P, [60, 52]); d_marFijo(R, 70, 180, P, 31);
  const foto = R.buf.slice();
  // la pared de estera con postes y travesaños
  for (let y = 22; y < 150; y++) for (let x = 0; x < 320; x++) { if (x >= 22 && x <= 86 && y >= 44 && y <= 94) continue; const tr = ((x >> 1) + (y >> 1)) & 1; let c = tr ? hex('#c0a26a') : hex('#a88a56'); if ((y - 22) % 6 === 0) c = hex('#8e7446'); if (h(x >> 3, y >> 3, 32) > 0.9) c = d_mez(c, hex('#6a5434'), 0.3); c = d_mez(c, hex('#2a1c14'), Math.max(0, (y - 120) / 30) * 0.25); B[y * 320 + x] = c; }
  for (const x of [8, 100, 196, 300]) { R.rect(x, 22, x + 6, 150, hex('#6a4428')); R.linea(x, 22, x, 150, hex('#9a6c40')); R.linea(x + 6, 22, x + 6, 150, hex('#3a2418')); for (let y = 30; y < 150; y += 11) R.pset(x + 3, y, hex('#4a3020')); }
  R.rect(0, 100, 319, 103, hex('#6a4428')); R.linea(0, 100, 319, 100, hex('#9a6c40')); R.linea(0, 103, 319, 103, hex('#3a2418'));
  // la ventana con su marco y la celosía (la celosía va por encima de lo que se vea por ella: se pinta en cada fotograma)
  R.rect(18, 40, 90, 43, hex('#5a3a22')); R.rect(18, 95, 90, 98, hex('#5a3a22')); R.rect(18, 40, 21, 98, hex('#5a3a22')); R.rect(87, 40, 90, 98, hex('#5a3a22')); R.linea(18, 40, 90, 40, hex('#8a6440'));
  d_isla(R, 22, 86, 70, 10, 33, { lejos: 0.6 });
  // el techo del toldo: la cara de abajo de la estera con sus cañas, tranquila (barra del año y zona de Atom)
  for (let y = 0; y < 22; y++) for (let x = 0; x < 320; x++) { let c = ((x >> 1) + y) & 1 ? hex('#7a6444') : hex('#6e5a3c'); if (y % 5 === 0) c = hex('#5a4a30'); B[y * 320 + x] = c; }
  for (let x = 4; x < 320; x += 26) { R.linea(x, 0, x, 21, hex('#9a8450')); }
  R.rect(0, 20, 319, 23, hex('#4a3020')); R.linea(0, 20, 319, 20, hex('#7a5a38'));
  // estantes con cajas de cuentas, rollos y una tetera
  for (const [x0, y, x1] of [[110, 58, 190], [206, 58, 292], [206, 82, 292]]) { R.rect(x0, y, x1, y + 2, hex('#7a5232')); R.linea(x0, y, x1, y, hex('#a87a4e')); R.linea(x0, y + 3, x1, y + 3, hex('#3a2418')); }
  for (let i = 0; i < 8; i++) { const x = 112 + i * 10; if (i === 5) continue; R.rect(x, 47, x + 7, 57, hex(['#8a3a2a', '#5a4a3a', '#3a4a5a', '#8a6a3a'][i % 4])); R.linea(x, 47, x + 7, 47, hex('#c8b090')); R.rect(x + 2, 50, x + 5, 52, hex('#e8dcb8')); }
  for (let i = 0; i < 6; i++) { const x = 210 + i * 7, y = 55; R.rect(x, y - 3, x + 5, y, hex('#e8dcb8')); R.disco(x, y - 2, 2, hex('#f0e6c8')); R.pset(x, y - 2, hex('#b8a888')); R.pset(x + 5, y - 2, hex('#c02a2a')); }
  R.disco(270, 53, 4, hex('#4a5a4a')); R.rect(266, 53, 274, 57, hex('#4a5a4a')); R.linea(275, 52, 278, 50, hex('#4a5a4a')); R.rect(268, 48, 272, 49, hex('#3a4a3a')); R.pset(268, 52, hex('#8aa08a'));
  for (let i = 0; i < 5; i++) { const x = 210 + i * 16; R.rect(x, 70, x + 11, 81, hex(['#6a4428', '#3a3a44', '#8a3a2a', '#5a4a3a', '#6a4428'][i])); R.linea(x, 70, x + 11, 70, hex('#a87a4e')); R.pset(x + 5, 75, hex('#d8a838')); R.pset(x + 6, 75, hex('#d8a838')); }
  // el pergamino colgado con montañas y un pino de tinta (sin letras) y el sello rojo
  R.rect(140, 64, 172, 96, hex('#efe6cc')); R.rect(138, 62, 174, 64, hex('#6a4428')); R.rect(138, 96, 174, 98, hex('#6a4428')); R.linea(156, 58, 140, 62, hex('#3a2418')); R.linea(156, 58, 172, 62, hex('#3a2418'));
  for (let x = 142; x < 171; x++) { const y = Math.round(84 - Math.max(0, 10 - Math.abs(x - 152) * 0.9) - Math.max(0, 7 - Math.abs(x - 165) * 0.8) + Math.sin(x) * 0.4); for (let yy = y; yy < 92; yy++) if (yy === y || (h(x, yy, 34) > 0.75 && yy < y + 4)) R.pset(x, yy, hex('#3a3430')); }
  for (let x = 142; x < 171; x += 2) R.pset(x, 90, hex('#8a8478')); R.rect(166, 69, 168, 71, hex('#c02a2a'));
  // el suelo de tablas, en perspectiva
  for (let y = 150; y < 180; y++) { const fila = Math.floor(Math.pow((y - 150) / 30, 0.8) * 7); for (let x = 0; x < 320; x++) { let c = hex(fila % 2 ? '#8a6440' : '#9a7048'); const yy = 150 + Math.round(Math.pow(fila / 7, 1.25) * 30); if (y === yy) c = hex('#5a3c24'); else if (h((x + fila * 31) >> 5, fila, 35) > 0.7 && ((x + fila * 31) & 31) === 0) c = hex('#4a3020'); else if (h(x >> 2, y, 36) > 0.9) c = hex('#a88050'); B[y * 320 + x] = c; } }
  R.rect(0, 148, 319, 150, hex('#4a3020'));
  // el cofre de las cuotas con sus flejes de hierro, a la derecha, y dos tinajas de arroz a la izquierda
  R.rect(280, 136, 304, 152, hex('#6a3a22')); R.rect(280, 132, 304, 136, hex('#8a4a2a')); R.linea(280, 132, 304, 132, hex('#b0683a')); for (const x of [284, 300]) R.rect(x, 132, x + 1, 152, hex('#4a4a50')); R.rect(290, 138, 294, 142, hex('#d8a838')); R.pset(292, 140, hex('#3a2418'));
  for (let x = 278; x < 307; x++) R.pset(x, 153, hex('#3a2616'));
  for (const [x, r] of [[26, 9], [46, 7]]) { for (let y = -r; y <= r; y++) for (let i = -r; i <= r; i++) { if (i * i + y * y * 1.4 > r * r) continue; R.pset(x + i, 152 - r + y, i < -r / 3 ? hex('#b86a3a') : i > r / 2 ? hex('#6a3420') : hex('#8a4a2a')); } R.rect(x - 3, 152 - r * 2 + 2, x + 3, 152 - r * 2 + 3, hex('#4a2418')); R.linea(x - r + 1, 152 - r, x + r - 1, 152 - r, hex('#5a2a18')); for (let i = -r + 2; i < r - 1; i++) R.pset(x + i, 153, hex('#3a2616')); }
  d_marca(R, foto, k, 70); d_luz(R, k, hora);
}

function d_vOficina(R, t, o, hora) {
  const P = d_pal(hora), tn = d_tono(hora), c = d_capa(R, 'oficina|' + hora, (k) => d_oficinaFijo(R, k, hora));
  // por la ventana: nubes, brillos, una gaviota y un junco que pasa, recortados al hueco
  R.recorte([22, 44, 86, 94]);
  d_nubes(R, t, c.k, 70, P, 31); d_brillos(R, t, c.k, 70, P, 80, 32);
  c_junco(R, ((t * 4) % 140) - 30, 84, t, { escala: 0.28, dir: 1, luz: hora, lejos: 0.2 });
  d_aves(R, t, 2, 50, 64, 33, tn(hex('#f4f4f0')));
  R.recorte(null);
  for (let x = 30; x < 86; x += 8) R.linea(x, 44, x, 94, tn(hex('#5a3a22'))); R.linea(22, 69, 86, 69, tn(hex('#5a3a22')));
  for (const [x, y] of [[50, 60], [70, 82]]) d_osc(R, x, y, 0);
  // la luz del sol que entra por la ventana y cae en la pared, y el polvo en el haz
  for (let i = 0; i < 10; i++) { const u = ((t * 0.05 + i / 10) % 1), x = Math.round(96 + u * 30 + Math.sin(t + i) * 3), y = Math.round(60 + h(i, 1, 37) * 60 - u * 8); d_osc(R, x, y, 0.5, tn(hex('#fff4c8'))); }
  d_farolito(R, t, 208, 30, tn); d_farolito(R, t + 1, 110, 30, tn);
  d_banderin(R, t, 302, 34, 16, tn); R.linea(301, 30, 301, 60, tn(hex('#6a4a30')));
  return { suelo: 164, libre: [60, 108], hor: 70, ventana: [22, 44, 86, 94], mostrador: [112, 272, 136], escribiente: [190, 148], cliente: [90, 164], balanza: [138, 134], sello: [222, 134], pases: [196, 134], abaco: [252, 134], cofre: [292, 152] };
}

// el mostrador grande de la oficina (aldea cerca), por delante de todos: tablero de teca, frente de tablas con su
// cuarterón, la balanza de dos platos con su pesa, el sello sobre su tinta roja, los pases, el ábaco y las monedas
function d_mostradorGrande(R) {
  const T0 = 136, Y = (v) => v + 16;
  R.rect(112, T0 + 5, 272, 160, hex('#7a5232')); for (let x = 112; x <= 272; x += 5) R.linea(x, T0 + 6, x, 160, hex('#5a3a22')); R.linea(113, T0 + 6, 113, 160, hex('#a07448'));
  for (const [a, b] of [[124, 186], [198, 260]]) { R.rect(a, T0 + 9, b, 157, hex('#6a4428')); R.linea(a, T0 + 9, b, T0 + 9, hex('#3a2418')); R.linea(a, 157, b, 157, hex('#a07448')); R.rect(a + 4, T0 + 12, b - 4, 154, hex('#8a5a36')); R.linea(a + 4, 154, b - 4, 154, hex('#b08050')); R.disco((a + b) >> 1, T0 + 16, 1, hex('#d8a838')); }
  R.rect(108, T0, 276, T0 + 4, hex('#9a6a40')); R.linea(108, T0, 276, T0, hex('#d0a070')); R.linea(108, T0 + 5, 276, T0 + 5, hex('#2a1810')); for (let x = 110; x < 276; x += 13) R.linea(x, T0 + 2, x + 6, T0 + 2, hex('#b07c4c'));
  for (let x = 112; x <= 272; x++) R.pset(x, 161, hex('#3a2616'));
  R.rect(140, T0 + 6, 150, T0 + 20, hex('#c02a2a')); R.linea(140, T0 + 20, 150, T0 + 20, hex('#8a1a1a')); for (let x = 141; x < 150; x += 2) R.pset(x, T0 + 21, hex('#d8a838'));
  // la balanza: columna, brazo, dos platos con cadenas, una pesa y un lingote de plata
  R.rect(137, Y(104), 139, Y(120), hex('#6a4428')); R.rect(133, Y(118), 143, Y(120), hex('#4a3020')); R.linea(126, Y(104), 150, Y(102), hex('#3a2a1a')); R.disco(138, Y(103), 1, hex('#d8a838'));
  for (const [x, y] of [[126, Y(104)], [150, Y(102)]]) { R.linea(x, y, x - 4, y + 9, hex('#8a8a88')); R.linea(x, y, x + 4, y + 9, hex('#8a8a88')); R.linea(x - 5, y + 10, x + 5, y + 10, hex('#d8a838')); R.linea(x - 4, y + 11, x + 4, y + 11, hex('#a87a28')); }
  R.rect(124, Y(111), 127, Y(113), hex('#5a5a5a')); R.rect(147, Y(109), 153, Y(111), hex('#e0e4ec')); R.linea(147, Y(109), 153, Y(109), hex('#ffffff'));
  // los pases apilados (papel de arroz con el sello rojo) y uno suelto
  for (let i = 0; i < 4; i++) R.rect(188, Y(117) - i, 204, Y(118) - i, hex(i === 3 ? '#f2eada' : '#d8ccaa')); R.rect(198, Y(114), 201, Y(115), hex('#c02a2a'));
  R.poligono([[160, Y(119)], [176, Y(117)], [178, Y(120)], [162, Y(121)]], hex('#f2eada')); R.rect(170, Y(118), 172, Y(119), hex('#c02a2a'));
  // el sello de piedra con su mango y el tarro de tinta roja
  R.rect(218, Y(110), 224, Y(118), hex('#8a9a8a')); R.linea(218, Y(110), 218, Y(118), hex('#b8c8b8')); R.rect(219, Y(106), 223, Y(109), hex('#6a7a6a')); R.disco(221, Y(105), 2, hex('#6a7a6a')); R.rect(218, Y(118), 224, Y(119), hex('#c02a2a'));
  R.disco(232, Y(116), 4, hex('#3a3430')); R.disco(232, Y(115), 3, hex('#c02a2a')); R.pset(231, Y(114), hex('#e86a5a'));
  // el ábaco y las monedas de plata con su agujero cuadrado
  R.rect(242, Y(106), 266, Y(119), hex('#5a3a22')); R.rect(244, Y(108), 264, Y(117), hex('#3a2418')); R.linea(244, Y(110), 264, Y(110), hex('#7a5232'));
  for (let i = 0; i < 6; i++) { const x = 246 + i * 3; R.linea(x, Y(108), x, Y(117), hex('#a87a4e')); R.pset(x, Y(109), hex('#c8a060')); for (let j = 0; j < 3; j++) R.pset(x, Y(112) + j + (i % 2), hex('#c8a060')); }
  for (let i = 0; i < 5; i++) { const x = 182 + (i % 3) * 5, y = Y(118) - Math.floor(i / 3) * 2; R.disco(x, y, 2, hex('#c8ccd0')); R.pset(x, y, hex('#5a5a5a')); R.pset(x - 1, y - 1, hex('#ffffff')); }
}

function d_playaFijo(R, k, hora) {
  const P = d_pal(hora), hor = 62, B = R.buf;
  d_cieloFijo(R, hor, P, [110, 24]); d_marFijo(R, hor, 180, P, 41);
  const foto = R.buf.slice();
  d_isla(R, -20, 70, hor + 1, 7, 91, { lejos: 0.8 }); d_isla(R, 120, 210, hor + 1, 12, 92, { lejos: 0.78, pico: 0.4 }); d_isla(R, 40, 110, 76, 12, 93, { lejos: 0.5, playas: [[60, 72]] });
  // la costa de la derecha: colinas con pinos y el camino que se va tierra adentro
  d_isla(R, 200, 380, 112, 52, 94, { lejos: 0.15, pico: 0.62 });
  // la playa: la orilla en curva, la arena mojada, las huellas, la arena seca con rizos y matas
  const orilla = (x) => 104 + Math.round(Math.sin(x / 40) * 3 + x * 0.04);
  for (let x = 0; x < 320; x++) { const yo = orilla(x); for (let y = yo; y < 180; y++) { let v = 1.7 + (y - yo) * 0.012 + (h(x >> 1, y, 95) - 0.5) * 0.8; if (Math.sin(x / 5 + y * 1.1 + Math.sin(x / 19) * 2) > 0.85) v -= 0.7; if (y - yo < 6) v -= 1.3; B[y * 320 + x] = D_ARENA[Math.max(0, Math.min(3, Math.round(v)))]; } }
  // la línea de algas y restos que dejó la marea, huellas que bajan de la barrera y un haz de estacas por clavar
  for (let x = 0; x < 320; x++) { const y = 113 + Math.round(Math.sin(x / 40) * 3 + x * 0.04 + Math.sin(x / 7) * 1.2); if (h(x >> 1, 4, 101) > 0.35) R.pset(x, y, h(x, 5, 101) > 0.5 ? hex('#5a6a3a') : hex('#7a6a48')); }
  for (let i = 0; i < 16; i++) { const y = 130 + i * 3, x = 150 + Math.round(Math.sin(i * 0.5) * 6) + (i & 1) * 3; R.pset(x, y, D_ARENA[0]); R.pset(x + 1, y, D_ARENA[0]); }
  for (let i = 0; i < 16; i++) { const y = 128 + i * 3, x = 112 - Math.round(i * 1.5) + (i & 1) * 3; R.pset(x, y, D_ARENA[0]); }
  for (let j = 0; j < 6; j++) { const y = 168 + j; R.linea(46 - j, y, 86 - j, y - 3, j % 2 ? hex('#8a6440') : hex('#b08050')); } R.linea(58, 166, 58, 174, hex('#c8b080')); R.linea(74, 164, 74, 172, hex('#c8b080'));
  for (let i = 40; i < 92; i++) d_osc(R, i, 175 + ((i - 40) >> 4), 0.25);
  // un montón de sacos de arroz requisados junto a la barrera, con su sombra
  for (const [x, y] of [[204, 136], [212, 136], [208, 131]]) { R.rect(x - 4, y - 5, x + 4, y, hex('#d8c08a')); R.linea(x - 4, y, x + 4, y, hex('#a88a58')); R.linea(x + 4, y - 5, x + 4, y, hex('#b89a68')); R.pset(x, y - 6, hex('#a88a58')); R.pset(x - 1, y - 3, hex('#c02a2a')); }
  for (let i = 198; i < 220; i++) d_osc(R, i, 137, 0.3);
  // el camino de tierra apisonada hacia la derecha, con roderas
  for (let y = 110; y < 180; y++) { const xc = 262 - (y - 112) * 0.75, w = 3 + (y - 110) * 0.24; for (let x = Math.round(xc - w); x <= Math.round(xc + w); x++) if (x >= 0 && x < 320) { let c = hex('#b89a68'); if (Math.abs(x - xc) > w - 1.5) c = hex('#a08458'); if (Math.abs(Math.abs(x - xc) - w * 0.45) < 0.8) c = hex('#9a7c50'); if (h(x, y, 96) > 0.94) c = hex('#8a7048'); B[y * 320 + x] = c; } }
  // matas de la duna
  for (let i = 0; i < 40; i++) { const x = 160 + Math.round(h(i, 1, 97) * 160), y = 112 + Math.round(h(i, 2, 97) * 66); if (Math.abs(x - (262 - (y - 112) * 0.75)) < 6 + (y - 110) * 0.3) continue; R.pset(x, y, D_VEG[2]); R.pset(x - 1, y - 1, D_VEG[3]); R.pset(x + 1, y - 2, D_VEG[2]); R.pset(x, y - 3, D_VEG[3]); }
  // el arranque del embarcadero, cortado por una puerta de estacas
  for (let y = 88; y <= 108; y++) { const u = (y - 88) / 20, xa = Math.round(133 - u * 7), xb = Math.round(142 + u * 5);
    for (let x = xa; x <= xb; x++) R.pset(x, y, (y & 1) ? hex('#8a6440') : (x + y * 3) % 9 === 0 ? hex('#5a3c24') : hex('#a07448'));
    R.pset(xa, y, hex('#c09060')); R.pset(xb, y, hex('#4a3020')); if (y % 4 === 0) { R.linea(xa, y + 1, xa, y + 3 + Math.round(u * 2), hex('#3a281a')); R.linea(xb, y + 1, xb, y + 3 + Math.round(u * 2), hex('#3a281a')); R.pset(xb, y + 4 + Math.round(u * 2), hex('#e8f4f4')); } }
  R.linea(132, 87, 143, 87, hex('#5a3c24')); for (const x of [133, 142]) R.linea(x, 80, x, 87, hex('#4a3020'));
  // las barcas varadas boca abajo con su sombra, y una nasa
  for (const [x, y, w] of [[44, 140, 22], [78, 150, 18]]) { for (let i = -w; i <= w; i++) d_osc(R, x + i + 3, y + 2, 0.3); R.poligono([[x - w, y], [x + w, y], [x + w - 4, y - 7], [x - w + 4, y - 7]], hex('#6a4428')); R.linea(x - w + 4, y - 7, x + w - 4, y - 7, hex('#9a6c40')); for (let i = x - w + 6; i < x + w - 4; i += 5) R.linea(i, y - 6, i - 1, y - 1, hex('#4a3020')); R.linea(x - w, y, x + w, y, hex('#3a2418')); }
  R.disco(104, 160, 4, hex('#a88a52')); R.disco(104, 160, 2, hex('#6a5030')); for (let i = -4; i <= 4; i += 2) R.pset(104 + i, 158, hex('#c8a868'));
  // la torre de guardia de bambú con su tejadillo de paja
  const tx = 296, tb = 128; for (const dx of [-12, 12]) { R.linea(tx + dx, tb, tx + dx * 0.7, tb - 52, hex('#c8b070')); R.linea(tx + dx + 1, tb, tx + dx * 0.7 + 1, tb - 52, hex('#8a7040')); }
  for (let y = tb - 6; y > tb - 50; y -= 10) { R.linea(tx - 12, y, tx + 12, y - 8, hex('#a89058')); R.linea(tx - 12, y - 8, tx + 12, y, hex('#a89058')); }
  R.rect(tx - 13, tb - 54, tx + 13, tb - 50, hex('#7a5a38')); R.linea(tx - 13, tb - 54, tx + 13, tb - 54, hex('#a87a4e')); for (let x = tx - 12; x <= tx + 12; x += 3) R.linea(x, tb - 62, x, tb - 55, hex('#c8b070'));
  for (let y = tb - 76; y < tb - 62; y++) { const w = Math.round((y - (tb - 76)) * 1.25) + 2; for (let x = tx - w; x <= tx + w; x++) R.pset(x, y, h(x, y, 98) > 0.7 ? hex('#c8a868') : (y & 1) ? hex('#a08450') : hex('#8a7040')); }
  R.linea(tx - 19, tb - 62, tx + 19, tb - 62, hex('#5a4a30'));
  d_marca(R, foto, k, hor); d_luz(R, k, hora);
}

// una barrera de estacas cruzadas en aspa, con la cuerda que las une (x0 → x1 sobre la línea de suelo y)
function d_estacas(R, x0, x1, y, al, tn, sem = 0) {
  const cM = tn(hex('#8a6440')), cL = tn(hex('#c09060')), cS = tn(hex('#4a3020')), cu = tn(hex('#c8b080'));
  for (let x = x0; x <= x1; x += 12) { const a = Math.round((h(x, 1, sem) - 0.5) * 2); for (let i = 0; i < 3; i++) d_osc(R, x - 1 + i, y + 1, 0.35); R.linea(x - 5, y, x + 5 + a, y - al, cM); R.linea(x - 4, y, x + 6 + a, y - al, cS); R.linea(x + 5, y, x - 5 + a, y - al, cM); R.linea(x + 6, y, x - 4 + a, y - al, cL); R.pset(x + 5 + a, y - al - 1, cL); R.pset(x - 5 + a, y - al - 1, cL); }
  for (let x = x0; x < x1; x++) { const u = ((x - x0) % 12) / 12; R.pset(x, y - Math.round(al * 0.55) + Math.round(Math.sin(u * Math.PI) * 2), cu); }
}

function d_vPlaya(R, t, o, hora) {
  const P = d_pal(hora), tn = d_tono(hora), c = d_capa(R, 'playa|' + hora, (k) => d_playaFijo(R, k, hora));
  d_nubes(R, t, c.k, 62, P, 41); d_brillos(R, t, c.k, 62, P, 160, 42);
  d_aves(R, t, 4, 22, 58, 17, tn(hex('#f4f4f0')));
  // la ola que sube y se retira por la orilla
  const B = R.buf, s = Math.sin(t * 1.2); for (let x = 0; x < 320; x++) { const yo = 104 + Math.round(Math.sin(x / 40) * 3 + x * 0.04), yf = yo + 1 + Math.round((s + 1) * 1.5 + Math.sin(x / 11 + t * 0.8)); for (let y = yo; y < yf && y < 180; y++) B[y * 320 + x] = d_mez(B[y * 320 + x], P.mar[1], 0.45); if (yf < 180) B[yf * 320 + x] = h(x, Math.floor(t * 4), 5) > 0.3 ? tn(hex('#f4fcfa')) : tn(hex('#d0ece8')); }
  // soldados pequeños al fondo que clavan estacas y montan guardia; un oficial en la puerta del embarcadero
  d_estacas(R, 4, 196, 124, 10, tn, 1);
  for (const [x, ac, d] of [[30, 'martillo', 1], [74, 'lanza', 1], [128, 'lanza', -1], [170, 'martillo', -1], [190, 'anda', 1]]) d_gente(R, ac === 'anda' ? x + Math.round(Math.sin(t * 0.5) * 10) : x, 121, t, { tn, accion: ac, dir: d, sombrero: 'soldado', ropa: '#2a4a8a', k: x });
  // la bandera amarilla dentada de la torre y el soldado vigía
  d_gente(R, 292, 74, t, { tn, accion: 'lanza', dir: -1, sombrero: 'soldado', ropa: '#2a4a8a' });
  R.linea(312, 52, 312, 76, tn(hex('#6a4a30'))); d_banderin(R, t, 313, 52, 7, tn, '#e8c030');
  // los campesinos con sacos de arroz que se van tierra adentro por el camino (hacia la derecha y hacia delante)
  for (let j = 0; j < 4; j++) { const u = ((t * 0.04 + j / 4) % 1), y = 136 - u * 26, x = 262 - (y - 112) * 0.75 + (j % 2 ? 2 : -2); if (u > 0.92) continue; d_gente(R, x, y, t, { tn, accion: 'carga', dir: 1, ropa: ['#6a5a3a', '#4a6a8a', '#8a6a4a', '#5a6a4a'][j], k: j * 3, vel: 4 }); }
  return { suelo: 152, libre: [90, 200], hor: 62, agua: 104, orilla: 106, barrera: [4, 196, 124], torre: [296, 128], embarcadero: [126, 146, 108], camino: [[211, 180], [262, 112]] };
}

// la hierba de la duna de delante y un tramo de estacas en la esquina
function d_playaDelante(R) {
  for (let x = 0; x < 72; x++) { const al = Math.round(4 + h(x >> 1, 0, 99) * 8); for (let y = 180 - al; y < 180; y++) R.pset(x + Math.round((180 - y) * 0.1), y, y < 180 - al + 2 ? D_VEG[3] : (x & 1) ? D_VEG[2] : D_VEG[1]); }
  const c = hex('#7a5632'), cL = hex('#b08050'); R.linea(12, 180, 40, 150, c); R.linea(13, 180, 41, 150, cL); R.linea(44, 180, 16, 152, c); R.linea(45, 180, 17, 152, cL); R.linea(0, 164, 56, 166, hex('#c8b080'));
}

// la hierba alta de la esquina de la derecha, que se mece (playa)
function d_hierbaViento(R, t, tn) { for (let i = 0; i < 18; i++) { const x = 290 + i * 2, al = 10 + (i * 7) % 9, sw = Math.sin(t * 2 + i * 0.6) * 2; for (let j = 0; j < al; j++) R.pset(Math.round(x + sw * j / al), 179 - j, tn(j > al - 3 ? D_VEG[4] : D_VEG[2])); } }

const D_VISTAS = { 'islas|general': d_vIslas, 'islas|cerca': d_vCala, 'flota|general': d_vFlota, 'flota|cerca': d_vFlotaCerca, 'aldea|general': d_vAldea, 'aldea|cerca': d_vOficina, 'playa|general': d_vPlaya };

// trama de Bayer 4 × 4 (umbral 0–1 por píxel) para degradados y transparencias tramadas
const g_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const g_b4 = (x, y) => g_B4[(y & 3) * 4 + (x & 3)];

// mezcla de dos colores ABGR (a = 0: c1; a = 1: c2)
function g_mez(c1, c2, a) {
  const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0;
}

// ruido de valor en una dimensión, suave (esc: tamaño del grano en píxeles)
const g_r1 = (x, esc, sem) => { const u = x / esc, i = Math.floor(u), f = u - i, s = f * f * (3 - 2 * f); return h(i, 7, sem) * (1 - s) + h(i + 1, 7, sem) * s; };

// las capas fijas de cada vista: se pintan una vez en un búfer de R.nuevo() y se copian en cada fotograma
const g_capasL = new Map();

function g_capaL(R, clave, dibuja) {
  let c = g_capasL.get(clave);
  if (!c) { const b = R.nuevo(), prev = R.usar(b); const info = dibuja(b) || {}; R.usar(prev); c = { b, ...info }; g_capasL.set(clave, c); }
  return c;
}

// degradado tramado de arriba abajo entre y0 e y1 con la lista de colores cols (repartidos por igual)
function g_degradado(R, y0, y1, cols) {
  const B = R.buf, n = cols.length - 1;
  for (let y = Math.max(0, y0); y < Math.min(180, y1); y++) { const f = (y - y0) / Math.max(1, y1 - y0 - 1) * n, i = Math.min(n - 1, Math.floor(f)), fr = f - i;
    for (let x = 0; x < 320; x++) B[y * 320 + x] = fr > g_b4(x, y) ? cols[i + 1] : cols[i]; }
}

// el perfil de una sierra: picos [x, y, pendiente, radio de la cumbre] y un ruido que la quiebra (rugo px)
function g_perfil(picos, sem, rugo = 6) {
  return (x) => { let y = 999; for (const [px, py, pend, r = 10] of picos) { const d = Math.abs(x - px), v = py + (d < r ? d * d / (2 * r) : d - r / 2) * pend; if (v < y) y = v; }
    return y + (g_r1(x, 11, sem) - 0.5) * rugo + (g_r1(x, 3, sem + 1) - 0.5) * rugo * 0.3; };
}

// una montaña de x0 a x1, de su perfil(x) hasta base(x): laderas con luz o sombra según miran a la luz (ld 1: viene de
// la derecha), torrenteras que bajan, la trama de los árboles, el filo de la cresta y, con niebla [color, fuerza], la
// bruma de la distancia (más fuerte abajo, donde se arrastra la humedad de la bahía). P = [osc, som, med, luz, arbol]
function g_monte(R, x0, x1, perfil, base, P, sem, ld = 1, niebla = null) {
  const top = [];
  for (let x = x0 - 2; x <= x1 + 2; x++) top.push(perfil(x));
  const cache = new Map(), tn = (c, a) => { if (!niebla || a <= 0) return c; const k = c * 16 + Math.round(a * 15); let v = cache.get(k); if (v === undefined) { v = g_mez(c, niebla[0], Math.round(a * 15) / 15); cache.set(k, v); } return v; };
  for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) {
    const i = x - x0 + 2, ty = Math.round(top[i]), yb = Math.round(base(x)), pend = (top[i + 1] - top[i - 1]) * ld, sg = top[i + 1] - top[i - 1] > 0 ? 1 : -1;
    for (let y = Math.max(0, ty); y <= Math.min(179, yb); y++) {
      const dy = y - ty, tor = g_r1(x + dy * 0.55 * sg, 5, sem + 3), tor2 = g_r1(x - dy * 0.3 * sg, 13, sem + 4);
      let v = 1.55 + Math.max(-1, Math.min(1, pend * 0.9)) * 0.9 + (tor - 0.5) * 1.3 + (tor2 - 0.5) * 0.7 - Math.min(1, dy / 70) * 0.25;
      const ar = h(x, y, sem + 5);
      let c;
      if (dy === 0) c = pend > 0 ? P[3] : P[2];
      else if (ar < 0.07) c = P[0];
      else if (ar > 0.94 && v > 1.4) c = P[4];
      else if (P[5] && tor2 > 0.74 && dy > 3 && h(x >> 1, y >> 1, sem + 6) < 0.85) c = v > 1.7 ? P[6] : v > 1.1 ? P[5] : P[7];
      else { const k = Math.max(0, Math.min(3, Math.floor(v + g_b4(x, y) - 0.5))); c = P[k]; }
      const a = niebla ? niebla[1] * (0.45 + 0.55 * Math.min(1, dy / Math.max(8, yb - ty))) : 0;
      R.pset(x, y, tn(c, a));
    }
  }
}

// las nubes (cúmulos de tres tonos con la base plana), pintadas solo donde la máscara m dice cielo
function g_discoM(B, m, cx, cy, r, c) {
  const y0 = Math.max(0, Math.floor(cy - r)), y1 = Math.min(179, Math.ceil(cy + r)), x0 = Math.max(0, Math.floor(cx - r)), x1 = Math.min(319, Math.ceil(cx + r)), r2 = r * r;
  for (let y = y0; y <= y1; y++) { const dy = y + 0.5 - cy, f = y * 320; for (let x = x0; x <= x1; x++) { const dx = x + 0.5 - cx; if (dx * dx + dy * dy <= r2 && m[f + x]) B[f + x] = c; } }
}

function g_nubeM(B, m, cx, cy, w, sem, c, ap = 1) {
  const n = 4 + Math.round(w / 14), bolas = [];
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n - 0.5, r = w * (0.14 + 0.16 * Math.cos(u * Math.PI) + 0.07 * h(i, sem, 611)) * ap; bolas.push([cx + u * w * 0.86, cy - r * 0.45 + (h(i, sem, 612) - 0.5) * w * 0.06 * ap, r]); }
  for (const [x, y, r] of bolas) g_discoM(B, m, x, y + 1, r, c[0]);
  for (const [x, y, r] of bolas) g_discoM(B, m, x, y, r, c[1]);
  for (const [x, y, r] of bolas) g_discoM(B, m, x - 1, y - 2, r * 0.66, c[2]);
}

// el cielo que se mueve: estratos altos casi quietos, cúmulos medianos y nubes bajas y rápidas (tres capas, tres
// velocidades), en los tonos P = [sombra, cuerpo, luz]; v: velocidad del viento; las nubes no entran en la zona de Atom
function g_nubesL(R, t, m, P, v, sem, alto = 60) {
  const B = R.buf;
  for (let k = 0; k < 4; k++) { const w = 46 + Math.round(h(k, 5, sem) * 40), x0 = ((h(k, 6, sem) * 460 + t * (0.8 + k * 0.3) * v) % 520) - 100, y = 20 + k * 8 + Math.round(h(k, 7, sem) * 4);
    for (let i = 0; i < w; i++) { const x = Math.round(x0 + i), e = Math.sin(i / w * Math.PI); if (x > 270 && y < 48) continue; if (h(i >> 2, k, sem + 1) < 0.25) continue; const f = y * 320 + x; if (x >= 0 && x < 320 && m[f]) B[f] = e > 0.5 ? P[1] : P[0]; if (e > 0.7 && i % 2 && x >= 1 && m[f - 321]) B[f - 321] = P[2]; } }
  for (let k = 0; k < 5; k++) { const cerca = k < 2, w = cerca ? 38 + k * 12 : 18 + ((k * 7) % 11), vv = (cerca ? 3.4 + k : 1.3 + k * 0.35) * v, y = cerca ? alto - 22 + k * 12 : alto - 8 + (k - 2) * 6, x = ((h(k, 8, sem) * 470 + t * vv) % 560) - 120;
    if (x + w / 2 > 266 && y - w * 0.3 < 48) continue;
    g_nubeM(B, m, x, y, w, k + sem, P); }
}

// jirones de nube que se arrastran por las laderas (por encima de la montaña, tramados: dejan ver la ladera)
function g_jirones(R, t, J, c1, c2, v = 1) {
  for (const [cx0, cy, rx, ry, a, vel] of J) { const cx = cx0 + Math.sin(t * 0.13 * vel + cx0) * 8 * v + t * 0.6 * vel * v % 1;
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { if (x < 0 || x > 319 || y < 0 || (x > 272 && y < 48)) continue;
      const e = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 + (g_r1(x + t * 2 * vel, 6, 777 + cy) - 0.5) * 0.7; if (e >= 1) continue;
      if (g_b4(x, y) < a * (1 - e)) R.pset(x, y, y < cy - ry * 0.3 ? c2 : c1); } }
}

// gaviotas (o murciélagos de noche): una uve que bate las alas y cruza despacio; nunca en la zona de Atom
function g_pajaros(R, t, n, y0, y1, c, sem, vel = 6) {
  for (let k = 0; k < n; k++) { const x = Math.round(((h(k, 1, sem) * 400 + t * (vel + k)) % 400) - 40), y = Math.round(y0 + h(k, 2, sem) * (y1 - y0) + Math.sin(t * 0.8 + k) * 3); if (x > 266 && y < 50) continue;
    const ala = Math.sin(t * 7 + k * 2) > 0 ? -1 : 1; R.pset(x, y, c); R.pset(x - 1, y + ala, c); R.pset(x + 1, y + ala, c); R.pset(x - 2, y + ala * 2 - (ala > 0 ? 1 : 0), c); R.pset(x + 2, y + ala * 2 - (ala > 0 ? 1 : 0), c); }
}

// el agua que se mueve: sobre lo que la máscara mW dice agua (fila hor en adelante), rizos de luz y de sombra que se
// alargan y corren más deprisa cuanto más cerca; espuma (0–1) añade crestas blancas (el viento de la noche)
function g_rizos(R, t, mW, hor, P, espuma = 0, dir = 1) {
  const B = R.buf, luz = P[0], som = P[1], esp = P[2];
  for (let y = Math.max(0, hor); y < 180; y++) { const p = (y - hor) / (180 - hor), L = 3 + p * 9, o = t * (1.5 + p * 7) * dir + y * 13.7, f = y * 320;
    for (let x = 0; x < 320; x++) { if (!mW[f + x]) continue; const k = Math.floor((x + o) / L), v = h(k, y, 31);
      if (espuma > 0 && v > 1 - espuma * 0.06 && h(k, y >> 1, 32) < 0.6) B[f + x] = esp;
      else if (v > 0.93 - p * 0.03 && (y & 1)) B[f + x] = luz; else if (v < 0.035 + p * 0.03) B[f + x] = som; } }
}

// lo lejano o lo nocturno: dibuja() pinta en un búfer aparte (filas y0–y1) y se copia encima teñido con tinte(c)
let g_bufGrupo = null;

function g_grupo(R, y0, y1, dibuja, tinte) {
  if (!g_bufGrupo) g_bufGrupo = R.nuevo();
  const G = g_bufGrupo; G.fill(0, y0 * 320, y1 * 320);
  const prev = R.usar(G); R.recorte([0, y0, 319, y1 - 1]); const r = dibuja(); R.recorte(null); R.usar(prev);
  const B = R.buf, cache = new Map();
  for (let i = y0 * 320; i < y1 * 320; i++) { const c = G[i]; if (!c) continue; let v = cache.get(c); if (v === undefined) { v = tinte(c); cache.set(c, v); } B[i] = v; }
  return r;
}

// humo de cañón: una bola tramada (a 0–1: lo densa que es) en tres tonos P = [sombra, cuerpo, luz]
function g_humo(R, cx, cy, r, a, P) {
  for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy) / r; if (d > 1) continue;
    if (g_b4(x, y) > a * (1.2 - d * 0.6)) continue; if (x > 272 && y < 48) continue; R.pset(x, y, dx + dy < -r * 0.45 ? P[2] : dy > r * 0.3 ? P[0] : P[1]); }
}

// EL COMBATE DE LEJOS: cada cañón [x, y, dir, periodo, fase, tamaño] dispara a su ritmo si toca (f 0–1: cuántos
// disparan); fogonazo, humo que sube y se arrastra con el viento (vx) y, 0,9 s después, una columna de agua en un punto de
// la zona Z = [x0, x1, y0, y1] (escala de la columna según su y: ez(y)). P: los tonos del humo; noche: fogonazos más
// grandes que alumbran su humo. Devuelve los fogonazos encendidos [[x, y, fuerza], …].
function g_combate(R, t, canones, f, Z, ez, P, vx = -3, noche = false) {
  const luces = [], cols = [];
  if (f <= 0) return luces;
  canones.forEach(([gx, gy, dir, per, fase, s], k) => {
    const n0 = Math.floor((t + fase) / per);
    for (let n = n0; n >= n0 - 3; n--) {
      if (h(n, k, 701) > f) continue;
      const ts = n * per - fase + h(n, k, 702) * per * 0.4, age = t - ts; if (age < 0) continue;
      // el humo, de varias bocanadas que se juntan
      if (age < 5.5) for (let b = 0; b < 3; b++) { const ab = age - b * 0.08; if (ab < 0) continue; const rr = Math.min(11, 2 + ab * 2.2) * s, a = Math.min(1, (1 - ab / 5.5) * 1.25);
        g_humo(R, gx + dir * (3 + b * 3) * s + vx * ab * s + b * 2 * s, gy - ab * 1.6 * s - b * 1.5 * s, rr, a, P); }
      if (age < 0.2) { const u = age / 0.2, r = (noche ? 4 : 2.6) * s * (1 - u * 0.5); R.disco(gx + dir * 2 * s, gy, r + 1, hex('#ff9a30')); R.disco(gx + dir * 2 * s, gy, r, hex('#fff2b0')); luces.push([gx, gy, 1 - u]); }
      const ai = age - 0.9; if (ai >= 0 && ai < 1.6) cols.push([n, k, ai]);
    }
  });
  // las columnas de agua: suben de golpe, se abren en lluvia y dejan un anillo de espuma
  for (const [n, k, ai] of cols) {
    const ix = Math.round(Z[0] + h(n, k, 703) * (Z[1] - Z[0])), iy = Math.round(Z[2] + h(n, k, 704) * (Z[3] - Z[2])), s = ez(iy), H = 26 * s;
    const alto = ai < 0.22 ? (ai / 0.22) * H : Math.max(0, H * (1 - (ai - 0.22) / 0.9)), w = Math.max(1, Math.round(2.2 * s + ai * 2 * s));
    const cB = noche ? hex('#8a9ab8') : hex('#f4fbfc'), cS = noche ? hex('#4a5a7a') : hex('#a8d0dc'), cL = noche ? hex('#c8d4e8') : hex('#ffffff');
    for (let j = 0; j < alto; j++) { const ww = Math.round(w * (0.6 + j / Math.max(1, alto) * 0.6)); for (let i = -ww; i <= ww; i++) { if (h(i, j + n, 705) < (j > alto * 0.7 ? 0.45 : 0.08)) continue; R.pset(ix + i, iy - j, i > ww * 0.4 ? cS : i < -ww * 0.3 ? cL : cB); } }
    if (ai > 0.15) for (let g = 0; g < 8 * s; g++) { const u = Math.min(1, (ai - 0.15) / 1.2), dx = (h(g, n, 706) - 0.5) * 2 * (4 + u * 6) * s, dy = -H * 0.9 * (1 - u) + u * u * H * 0.8; if (u < 1) R.pset(ix + dx, iy + dy - h(g, n, 707) * 3, cB); }
    const ra = Math.round((2 + ai * 5) * s); if (ai > 0.05) for (let i = -ra; i <= ra; i++) if (h(i, n, 708) < 0.7) R.pset(ix + i, iy + (Math.abs(i) > ra * 0.6 ? 0 : 1), ai > 1 ? cS : cB);
  }
  return luces;
}

// el banco de humo de la pólvora que se queda en la boca: una franja tramada que se deshilacha y deriva con el viento
// (x0–x1, centrada en y, alto a; f 0–1 lo espesa)
function g_bancoHumo(R, t, x0, x1, y, a, f, P, vx = -2) {
  if (f <= 0) return;
  for (let yy = Math.round(y - a); yy <= y + a; yy++) for (let x = x0; x <= x1; x++) { if (x > 272 && yy < 48) continue;
    const e = Math.abs(yy - y) / a + (g_r1(x - t * vx * 2, 9, 790 + (yy >> 1)) - 0.5) * 0.9, d = Math.min(1, Math.min(x - x0, x1 - x) / 14); if (e >= 1) continue;
    if (g_b4(x, yy) < f * 0.75 * (1 - e) * d) R.pset(x, yy, yy < y - a * 0.3 ? P[2] : yy > y + a * 0.3 ? P[0] : P[1]); }
}

// un barril de madera con sus aros de hierro, de pie (x centro, y su base); alto a, de noche más oscuro
function g_barril(R, x, y, a, noche) {
  const w = Math.round(a * 0.4), P = noche ? [hex('#1e1612'), hex('#2e2218'), hex('#3e2e20')] : [hex('#5a3a20'), hex('#8a6038'), hex('#b08450')];
  for (let j = 0; j < a; j++) { const ww = Math.round(w * (0.88 + Math.sin(j / a * Math.PI) * 0.14)); for (let i = -ww; i <= ww; i++) { const u = i / ww; R.pset(x + i, y - j, u < -0.55 ? P[2] : u > 0.45 ? P[0] : (i + 40) % 3 === 0 ? P[0] : P[1]); } }
  for (const jj of [2, Math.round(a / 2), a - 3]) for (let i = -w - 1; i <= w + 1; i++) R.pset(x + i, y - jj, noche ? hex('#1a1a20') : i < -w * 0.4 ? hex('#8a8a90') : hex('#3a3a42'));
  for (let i = -w + 1; i < w; i++) R.pset(x + i, y - a, noche ? hex('#3a2a1e') : hex('#c89a60'));
}

// un rollo de cabo de cáñamo en la cubierta (x centro, y su base, r radio)
function g_rolloCabo(R, x, y, r, noche) {
  const P = noche ? [hex('#2a2218'), hex('#4a3e2a'), hex('#5e4e36')] : [hex('#6a5432'), hex('#a88a5a'), hex('#d0b47c')];
  for (let k = r; k >= 2; k -= 2) for (let a = 0; a < Math.PI * 2; a += 0.6 / k) { const px = Math.round(x + Math.cos(a) * k), py = Math.round(y - r * 0.4 + Math.sin(a) * k * 0.4); R.pset(px, py, Math.sin(a) < -0.3 ? P[2] : (Math.floor(a * k) % 2 ? P[1] : P[0])); }
  R.disco(x, y - r * 0.4, 1.5, P[0]);
}

// un escudo redondo de mimbre colgado de la borda (anillos tejidos y su bollo)
function g_escudo(R, x, y, r) {
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j); if (d > r + 0.3) continue; const anillo = Math.floor(d * 1.3) % 2;
    R.pset(x + i, y + j, d > r - 0.8 ? hex('#5a3a1a') : i + j < -r * 0.5 ? hex('#e8c878') : anillo ? hex('#c8a050') : hex('#a07a38')); }
  R.disco(x, y, 1.6, hex('#a8282a')); R.pset(x - 1, y - 1, hex('#e86a4a'));
}

function g_bahiaGeneral(R, t, o) {
  const hor = 97, f = o.fuego ?? 0;
  const capa = g_capaL(R, 'bahiaG', (b) => {
    g_degradado(R, 0, hor + 1, [hex('#4e8ccc'), hex('#6aa4d8'), hex('#8cbce0'), hex('#b4d4e4'), hex('#d4e6e8')]);
    // el sol sobre el mar de la boca, con su halo tramado
    for (let y = 10; y < 52; y++) for (let x = 212; x < 262; x++) { const d = Math.hypot(x - 236, y - 30); if (d < 7) R.pset(x, y, d < 5 ? hex('#fffbe8') : hex('#fff0c0')); else if (d < 20 && g_b4(x, y) < (1 - d / 20) * 0.7) R.pset(x, y, hex('#e8f0e0')); }
    const foto = b.slice();
    // la sierra lejana, azul de bruma
    g_monte(R, 0, 224, g_perfil([[40, 56, 0.6, 14], [140, 60, 0.5], [212, 70, 0.6]], 21, 8), () => 104, [hex('#6a88a8'), hex('#7a98b4'), hex('#8aa8c0'), hex('#a0bccc'), hex('#7a98b4')], 21, 1, [hex('#b4cede'), 0.35]);
    // el macizo de Lantau, al fondo de la bahía: el pico grande y las lomas que bajan a la boca
    const P = [hex('#1e4028'), hex('#2e5a34'), hex('#4a8040'), hex('#6aa04a'), hex('#8ab85a'), hex('#8a8a7a'), hex('#b4b0a0'), hex('#5a5a50')];
    g_monte(R, 0, 228, g_perfil([[22, 44, 0.9, 12], [92, 28, 0.85, 16], [150, 46, 0.8, 10], [196, 74, 0.75, 8], [10, 52, 0.7]], 22, 7), () => 106, P, 22, 1, [hex('#a4c4c8'), 0.22]);
    // el cabo de la derecha (bajo, para dejar tranquila la zona de Atom)
    g_monte(R, 250, 319, g_perfil([[300, 66, 0.9, 14], [268, 84, 0.8]], 23, 5), () => 103, P, 23, 1, [hex('#a4c4c8'), 0.15]);
    const m = new Uint8Array(57600); for (let i = 0; i < hor * 320; i++) m[i] = b[i] === foto[i] ? 1 : 0;
    // islotes lejanos en el horizonte de la boca
    for (const [ix, w, a] of [[226, 6, 3], [240, 4, 2], [258, 7, 2]]) for (let i = -w; i <= w; i++) { const hh = Math.round(a * (1 - (i / w) ** 2)); for (let j = 0; j <= hh; j++) R.pset(ix + i, hor - j, j === hh ? hex('#9ab4c0') : hex('#7a98aa')); }
    // el agua de la bahía: degradado y reflejos de las montañas (un espejo tramado y oscuro)
    const yAgua = (x) => (x < 229 ? 104 : x < 252 ? hor + 1 : 102);
    for (let x = 0; x < 320; x++) { const ya = yAgua(x);
      for (let y = ya; y < 180; y++) { const p = (y - hor) / (180 - hor); let c = p < 0.12 ? hex('#8ac4cc') : p < 0.3 ? hex('#5aa4b0') : p < 0.6 ? hex('#3a8a9a') : hex('#2a7488');
        if (p >= 0.12 && p < 0.3 && g_b4(x, y) < (p - 0.12) / 0.18) c = hex('#3a8a9a'); else if (p < 0.12 && g_b4(x, y) < p / 0.12) c = hex('#5aa4b0');
        const yr = 2 * ya - y - 2; if (yr > 0 && y - ya < 44) { const cr = b[yr * 320 + x]; if (!m[yr * 320 + x] && cr) c = g_mez(c, g_mez(cr, hex('#1a4a50'), 0.35), 0.55 * (1 - (y - ya) / 44)); }
        if ((y - ya) % 3 === 1 && h(x >> 3, y, 41) < 0.3) c = g_mez(c, hex('#d8f0f0'), 0.25);
        R.pset(x, y, c); } }
    const foto2 = b.slice();
    // la orilla del fondo: arena, rocas y la aldea al pie del macizo
    for (let x = 14; x < 222; x++) { const y0 = 103 + Math.round(Math.sin(x * 0.09) * 1.2); for (let y = y0; y <= 106; y++) R.pset(x, y, y === 106 ? hex('#c8b484') : h(x, y, 42) < 0.2 ? hex('#c8b080') : hex('#e4d0a0')); }
    for (let x = 14; x < 222; x += 1) if (h(x, 0, 43) < 0.08) R.disco(x, 105, 1.4, hex('#6a6458'));
    // árboles redondos detrás de las casas
    for (let k = 0; k < 16; k++) { const tx = 26 + k * 7 + Math.round(h(k, 1, 44) * 4), ty = 99 + Math.round(h(k, 2, 44) * 2); R.disco(tx, ty, 3.2, hex('#2a5a2e')); R.disco(tx - 1, ty - 1, 2, hex('#4a8a3e')); R.pset(tx - 2, ty - 2, hex('#7ab05a')); }
    // las casas: muro encalado, tejado gris verdoso a dos aguas, puerta oscura; y el templo de tejado curvo
    for (const [cx, w] of [[34, 7], [46, 6], [58, 8], [86, 6], [98, 7], [110, 6], [124, 7]]) { const y = 104;
      R.rect(cx - w / 2, y - 5, cx + w / 2, y, hex('#ece6d6')); R.rect(cx - w / 2, y - 5, cx - w / 2, y, hex('#c8c0ac')); R.pset(cx, y - 1, hex('#3a2a20')); R.pset(cx, y - 2, hex('#3a2a20'));
      R.poligono([[cx - w / 2 - 2, y - 5], [cx + w / 2 + 2, y - 5], [cx + w / 2, y - 8], [cx - w / 2, y - 8]], hex('#5a6a62')); R.linea(cx - w / 2 - 1, y - 6, cx + w / 2 + 1, y - 6, hex('#36423c')); R.linea(cx - w / 2, y - 8, cx + w / 2, y - 8, hex('#7a8a80')); }
    R.rect(68, 96, 78, 104, hex('#a8282a')); R.rect(70, 98, 76, 104, hex('#6a161a')); R.rect(72, 100, 74, 104, hex('#2a1a14'));
    R.poligono([[64, 96], [82, 96], [79, 92], [67, 92]], hex('#3a4a44')); R.pset(63, 95, hex('#3a4a44')); R.pset(83, 95, hex('#3a4a44')); R.linea(67, 92, 79, 92, hex('#6a7a70')); R.pset(73, 91, hex('#d8a838'));
    // las redes tendidas en sus palos y las barcas varadas
    for (const nx of [140, 156]) { R.linea(nx, 97, nx, 104, hex('#5a4030')); R.linea(nx + 10, 97, nx + 10, 104, hex('#5a4030')); for (let y = 98; y < 103; y++) for (let x = nx + 1; x < nx + 10; x++) if ((x + y) % 2 === 0) R.pset(x, y, hex('#6a5a48')); }
    for (const bx of [180, 196]) { R.poligono([[bx - 6, 104], [bx + 6, 104], [bx + 4, 106], [bx - 4, 106]], hex('#7a5032')); R.linea(bx - 5, 104, bx + 5, 104, hex('#a87a4e')); }
    // LA PLAYA DE DELANTE (izquierda): arena con guijarros, la franja mojada y las algas; el sampán varado, la cesta
    const yb = (x) => 146 + (x / 178) ** 2 * 34;
    for (let x = 0; x < 178; x++) { const y0 = Math.round(yb(x)); for (let y = y0; y < 180; y++) { const d = y - y0, n = h(x, y, 45);
      let c = d < 3 ? hex('#a8946a') : d < 6 ? hex('#c8b082') : n < 0.08 ? hex('#b8a070') : n > 0.95 ? hex('#f4e6c0') : (h(x >> 2, y >> 1, 46) < 0.3 ? hex('#d4c090') : hex('#e2cea0'));
      if (d < 3 && n < 0.3) c = hex('#8a7a58'); if (d >= 3 && h(x >> 1, y >> 1, 47) < 0.025) c = hex('#6a6458'); R.pset(x, y, c); } }
    for (let k = 0; k < 18; k++) { const x = 20 + Math.round(h(k, 1, 48) * 130), y = Math.round(yb(x)) + 6 + Math.round(h(k, 2, 48) * (180 - yb(x) - 8)); if (y > 179) continue; R.disco(x, y, 1 + h(k, 3, 48), hex('#8a8070')); R.pset(x - 1, y - 1, hex('#c8c0b0')); }
    for (let k = 0; k < 10; k++) { const x = 30 + k * 13 + Math.round(h(k, 4, 48) * 6), y = Math.round(yb(x)) + 4; R.linea(x, y, x + 4, y + 1, hex('#4a5a2a')); R.pset(x + 2, y, hex('#6a7a3a')); }
    // matas en la duna de la izquierda
    for (let k = 0; k < 14; k++) { const x = Math.round(h(k, 5, 48) * 40), y = Math.round(yb(x)) + 1; for (let j = 0; j < 4 + k % 3; j++) R.pset(x + (j > 2 ? (k % 2 ? 1 : -1) : 0), y - j, j > 2 ? hex('#8aa050') : hex('#5a7a32')); }
    c_sampan(R, 14, 162, 0, { escala: 0.9, dir: 1 });
    // la cesta de pescado y un cabo enrollado
    for (let j = 0; j < 6; j++) for (let i = -4; i <= 4; i++) R.pset(30 + i, 178 - j, (i + j) % 2 ? hex('#a07a38') : hex('#c8a050'));
    R.linea(26, 172, 34, 172, hex('#5a3a1a')); R.pset(28, 171, hex('#9ab0b8')); R.pset(31, 171, hex('#c0d0d8'));
    const mW = new Uint8Array(57600); for (let i = hor * 320; i < 57600; i++) mW[i] = b[i] === foto2[i] ? 1 : 0;
    return { m, mW };
  });
  R.copiar(capa.b);
  const B = R.buf;
  g_nubesL(R, t, capa.m, [hex('#b8cee0'), hex('#e4eef4'), hex('#ffffff')], 1, 51);
  g_pajaros(R, t, 5, 30, 70, hex('#f4f4f0'), 52);
  // la cascada que baja por la ladera del macizo, con su espuma al pie
  for (let y = 62; y < 102; y++) { const x = 121 + Math.round(Math.sin(y * 0.4) * 0.6 + (y - 62) * 0.05); if (R.pget(x, y) === hex('#ffffff')) continue; const v = ((y - t * 18) % 6 + 6) % 6; R.pset(x, y, v < 2 ? hex('#ffffff') : hex('#b4dce4')); if (y % 3 === 0) R.pset(x + 1, y, hex('#d8eef0')); }
  for (let i = -3; i <= 3; i++) if (h(i, Math.floor(t * 5), 59) < 0.7) R.pset(122 + i, 102 + (Math.abs(i) > 1 ? 0 : 1), hex('#f4fbfc'));
  g_jirones(R, t, [[92, 40, 26, 4, 0.75, 1], [40, 56, 22, 3, 0.6, 1.3], [150, 52, 18, 3, 0.6, 0.8], [300, 74, 14, 3, 0.5, 1.1]], hex('#dce8ec'), hex('#ffffff'), 1);
  // el humo de la aldea y los vecinos que pasan por la orilla
  for (let k = 0; k < 6; k++) { const u = ((t * 0.35 + k / 6) % 1), x = Math.round(58 + Math.sin(u * 5 + k) * 1.5 - u * 6), y = Math.round(95 - u * 16); if (g_b4(x, y) < 1 - u) R.pset(x, y, u < 0.5 ? hex('#d8dcd8') : hex('#c0c8cc')); }
  for (let k = 0; k < 4; k++) { const x = Math.round(30 + ((h(k, 1, 53) * 160 + t * (2 + k) * (k % 2 ? 1 : -1)) % 160 + 160) % 160), y = 104; R.pset(x, y - 3, hex('#e8c8a0')); R.pset(x, y - 2, k % 2 ? hex('#2a4a8a') : hex('#4a3a2a')); R.pset(x, y - 1, hex('#2a2a30')); if (Math.floor(t * 4 + k) % 2) R.pset(x + 1, y, hex('#2a2a30')); else R.pset(x - 1, y, hex('#2a2a30')); }
  g_rizos(R, t, capa.mW, hor + 1, [hex('#c4e6ea'), hex('#1e5a6a'), hex('#ffffff')], 0, 1);
  // la espuma que lame la playa de delante
  const ola = Math.sin(t * 1.3) * 1.5;
  for (let x = 0; x < 178; x++) { const y = Math.round(146 + (x / 178) ** 2 * 34 - 1 + ola * (0.5 + 0.5 * Math.sin(x * 0.1))); if (h(x >> 1, Math.floor(t * 3), 54) < 0.8) R.pset(x, y, hex('#f4fbfa')); if (h(x, 1, 55) < 0.5) R.pset(x, y + 1, hex('#bfe0dc')); }
  // vida en la playa: un cangrejo que corre de lado y se para, y una gaviota posada en el sampán que picotea
  const cu = (t * 0.25) % 2, cx = Math.round(cu < 1 ? 60 + Math.min(1, cu * 1.6) * 60 : 120 - Math.min(1, (cu - 1) * 1.6) * 60), cpa = Math.floor(t * 8) % 2;
  R.rect(cx - 2, 175, cx + 2, 176, hex('#c8502a')); R.pset(cx - 1, 174, hex('#e87a4a')); R.pset(cx + 1, 174, hex('#e87a4a')); R.pset(cx - 1, 173, hex('#1a1a1a')); R.pset(cx + 1, 173, hex('#1a1a1a'));
  R.pset(cx - 3, 174, hex('#c8502a')); R.pset(cx + 3, 174, hex('#c8502a')); for (const d of [-3, -2, 2, 3]) R.pset(cx + d, 177, (d + cpa) % 2 ? hex('#8a3a1a') : hex('#c8502a'));
  for (let i = -3; i <= 3; i++) R.pset(cx + i, 178, hex('#b8a070'));
  const gp = Math.sin(t * 2.2) > 0.6 ? 1 : 0, gx = 22, gy = 152;
  R.rect(gx - 2, gy - 3, gx + 2, gy - 1, hex('#f4f4f0')); R.rect(gx - 2, gy - 2, gx + 1, gy - 2, hex('#a8acb0')); R.pset(gx + 3, gy - 4 + gp, hex('#f4f4f0')); R.pset(gx + 4, gy - 4 + gp, hex('#f0c040')); R.pset(gx - 3, gy - 2, hex('#2a2a2a')); R.pset(gx, gy, hex('#e8a040')); R.pset(gx - 1, gy, hex('#e8a040'));
  // la armada en la boca, en bruma
  const enem = [[226, 99, 0.17, 'imp', 1], [246, 100, 0.2, 'imp', -1], [237, 102, 0.27, 'por', -1], [272, 103, 0.21, 'imp', -1]];
  g_grupo(R, 62, 106, () => { for (const [x, a, s, tp, d] of enem) { const ag = a + Math.round(Math.sin(t * 1.1 + x) * 0.4); if (tp === 'por') c_barcoPortugues(R, x, ag, t, { escala: s, dir: d, lejos: 0.6 }); else c_barcoImperial(R, x, ag, t, { escala: s, dir: d, lejos: 0.6 }); } }, (c) => g_mez(c, hex('#a8c4cc'), 0.42));
  // la flota de dentro: los lejanos con algo de bruma, los medianos y el grande de cerca
  const lejos = [[30, 112, 0.21, 1], [58, 114, 0.24, 1], [92, 111, 0.22, -1], [124, 115, 0.26, 1], [156, 112, 0.23, -1], [188, 116, 0.25, 1], [76, 118, 0.27, 1]];
  const medios = [[118, 130, 0.36, 1], [160, 134, 0.4, -1], [204, 138, 0.42, 1], [146, 141, 0.38, 1]];
  const flota = [];
  g_grupo(R, 70, 122, () => { for (const [x, a, s, d] of lejos) { c_junco(R, x, a + Math.round(Math.sin(t * 1.2 + x) * 0.5), t, { escala: s, dir: d, velas: 'plegadas', lejos: 0.4 }); flota.push([x, a, s]); } }, (c) => g_mez(c, hex('#9cc0c8'), 0.25));
  g_bancoHumo(R, t, 206, 290, 92, 6, f, [hex('#a8b0b4'), hex('#c8ccd0'), hex('#e4e8ea')]);
  const luces = g_combate(R, t, [[230, 97, -1, 1.7, 0.2, 0.6], [244, 98, -1, 2.3, 1.1, 0.7], [237, 99, -1, 1.9, 0.6, 0.8], [270, 100, -1, 2.6, 1.7, 0.7]], f, [96, 214, 120, 146], (y) => 0.5 + (y - 110) / 40, [hex('#9aa2a8'), hex('#c8ccd0'), hex('#eceef0')], -2.5);
  for (const [x, a, s, d] of medios) { c_junco(R, x, a + Math.round(Math.sin(t * 1.1 + x) * 0.6), t, { escala: s, dir: d, velas: 'plegadas', cabecea: true }); flota.push([x, a, s]); }
  const ac = 172 + Math.round(Math.sin(t * 0.9) * 0.8);
  c_junco(R, 264, ac, t, { escala: 0.62, dir: -1, velas: 'medias', cabecea: true, reflejo: true }); flota.push([264, 172, 0.62]);
  return { encuadre: 'bahia', camara: 'general', suelo: 170, libre: [34, 128], agua: 118, hor, playa: [0, 178], boca: [222, 252], sol: [236, 30], flota, enemigos: enem.map(([x, a]) => [x, a]), fogonazos: luces };
}

function g_bahiaCerca(R, t, o) {
  const hor = 100, f = o.fuego ?? 0;
  const capa = g_capaL(R, 'bahiaC', (b) => {
    g_degradado(R, 0, hor + 1, [hex('#5090cc'), hex('#70a8d8'), hex('#98c4e2'), hex('#c4dce6'), hex('#d8e8e8')]);
    const foto = b.slice();
    const P = [hex('#1e4028'), hex('#2e5a34'), hex('#4a8040'), hex('#6aa04a'), hex('#8ab85a'), hex('#8a8a7a'), hex('#b4b0a0'), hex('#5a5a50')];
    g_monte(R, 130, 210, g_perfil([[170, 84, 0.6, 12]], 31, 4), () => 102, [hex('#6a88a8'), hex('#7a98b4'), hex('#8aa8c0'), hex('#a0bccc'), hex('#7a98b4')], 31, 1, [hex('#b4cede'), 0.45]);
    g_monte(R, 0, 136, g_perfil([[34, 38, 0.8, 14], [96, 60, 0.7, 10], [0, 50, 0.6]], 32, 7), () => 108, P, 32, 1, [hex('#a4c4c8'), 0.12]);
    g_monte(R, 200, 319, g_perfil([[292, 58, 0.75, 14], [236, 82, 0.7, 8]], 33, 6), () => 106, P, 33, 1, [hex('#a4c4c8'), 0.15]);
    const m = new Uint8Array(57600); for (let i = 0; i < hor * 320; i++) m[i] = b[i] === foto[i] ? 1 : 0;
    for (let y = hor; y < 120; y++) for (let x = 0; x < 320; x++) { if (b[y * 320 + x] !== foto[y * 320 + x] && y < 108 && !(x > 132 && x < 206)) continue; const p = (y - hor) / 20; R.pset(x, y, p < 0.25 ? hex('#8ac4cc') : p < 0.6 ? (g_b4(x, y) < (p - 0.25) / 0.35 ? hex('#5aa4b0') : hex('#8ac4cc')) : hex('#5aa4b0')); }
    // al pie de los cabos, rocas y una franja de espuma
    for (let x = 0; x < 320; x++) { if (x > 134 && x < 204) continue; const y = x < 134 ? 107 + Math.round(h(x >> 2, 0, 34) * 2) : 105 + Math.round(h(x >> 2, 0, 35) * 2); R.pset(x, y, hex('#6a6458')); R.pset(x, y + 1, hex('#e8f4f4')); }
    const foto2 = b.slice();
    // LA BORDA DE ATRÁS: tablas de teca con su veta, el remate lacado en rojo, los montantes, la porta y los escudos
    for (let y = 116; y < 136; y++) for (let x = 0; x < 320; x++) { let c;
      if (y < 119) c = y === 116 ? hex('#d86a4a') : y === 117 ? hex('#a8282a') : hex('#6a161a');
      else { const tabla = Math.floor((y - 119) / 4), j = (y - 119) % 4, v = g_r1(x + tabla * 57, 9, 36 + tabla); c = j === 0 ? hex('#4a2e1a') : v > 0.62 ? hex('#a87a4e') : v < 0.3 ? hex('#6a4428') : hex('#8a5e3a'); if (h(x >> 4, tabla, 37) < 0.15 && j === 2 && h(x, y, 38) < 0.5) c = hex('#5a3a22'); }
      R.pset(x, y, c); }
    for (let x = 8; x < 320; x += 46) { R.rect(x, 117, x + 3, 136, hex('#7a5032')); R.linea(x, 117, x, 136, hex('#b08458')); R.linea(x + 3, 117, x + 3, 136, hex('#4a2e1a')); R.rect(x - 1, 115, x + 4, 116, hex('#d8a838')); }
    // la sombra de la borda sobre la cubierta y LA CUBIERTA: tablas en perspectiva, con juntas y clavos
    for (let y = 136; y < 180; y++) { const z = 400 / (y - 40), z1 = 400 / (y - 39);
      for (let x = 0; x < 320; x++) { const u = (x - 160) / (y - 40), q = u / 0.16 + 200, idx = Math.floor(q), fr = q - idx, pw = 0.16 * (y - 40);
        const junta = Math.floor((z + h(idx, 1, 39) * 4) / 4) !== Math.floor((z1 + h(idx, 1, 39) * 4) / 4);
        const v = g_r1(y * 2 + idx * 31, 5, 40 + (idx % 5)) + (h(idx, 2, 39) - 0.5) * 0.4;
        let c = fr * pw < 1 ? hex('#4a2e1a') : junta ? hex('#5a3a22') : v > 0.66 ? hex('#c49a68') : v < 0.3 ? hex('#8a6440') : hex('#a87e52');
        if (junta && (fr * pw > 2 && fr * pw < 3.2)) c = hex('#2a2a2e');
        if (y < 142 && g_b4(x, y) < (142 - y) / 7) c = g_mez(c, hex('#3a2414'), 0.45);
        R.pset(x, y, c); } }
    for (const [sx, sy] of [[60, 128], [104, 128], [212, 128]]) g_escudo(R, sx, sy, 5);
    // la porta con el cañón de hierro en su cureña de madera, y las balas apiladas
    R.rect(134, 121, 156, 133, hex('#1e140e')); R.rect(134, 121, 156, 121, hex('#4a2e1a'));
    for (let x = 134; x <= 174; x++) { const y0 = 124 + Math.round((x - 134) * 0.08); for (let j = 0; j < 6; j++) R.pset(x, y0 + j, j === 0 ? hex('#6a6a74') : j === 1 ? hex('#4a4a54') : j < 5 ? hex('#2a2a32') : hex('#18181e')); }
    R.disco(176, 127, 3, hex('#2a2a32')); R.pset(175, 125, hex('#6a6a74')); R.rect(131, 124, 134, 130, hex('#2a2a32')); R.pset(132, 125, hex('#6a6a74'));
    R.poligono([[148, 131], [180, 131], [182, 144], [146, 144]], hex('#8a5e3a')); R.linea(148, 131, 180, 131, hex('#b08458')); R.linea(146, 144, 182, 144, hex('#4a2e1a'));
    for (const wx of [152, 176]) { R.disco(wx, 145, 3.4, hex('#4a2e1a')); R.disco(wx, 145, 2.4, hex('#7a5032')); R.pset(wx, 145, hex('#2a2a32')); }
    for (let x = 140; x < 190; x++) if (h(x, 2, 41) < 0.8) R.pset(x, 149, hex('#5a3a22'));
    for (const [bx, by] of [[192, 146], [198, 146], [204, 146], [195, 142], [201, 142], [198, 138]]) { R.disco(bx, by, 2.6, hex('#2a2a32')); R.pset(bx - 1, by - 1, hex('#6a6a74')); }
    // EL PALO MAYOR: teca con aros de hierro y su calzo; las jarcias a la borda
    for (let y = 0; y < 152; y++) for (let x = 246; x < 254; x++) { const u = (x - 246) / 8; R.pset(x, y, u < 0.25 ? hex('#c49a68') : u > 0.75 ? hex('#5a3a22') : h(x, y >> 2, 42) < 0.2 ? hex('#7a5032') : hex('#9a7048')); }
    for (let y = 18; y < 140; y += 22) for (let x = 245; x < 255; x++) R.pset(x, y, x < 248 ? hex('#9a9aa4') : hex('#3a3a42'));
    R.poligono([[240, 152], [260, 152], [257, 140], [243, 140]], hex('#6a4428')); R.linea(243, 140, 257, 140, hex('#a87a4e'));
    R.linea(250, 8, 312, 116, hex('#3a2e22')); R.linea(250, 26, 196, 116, hex('#3a2e22')); R.linea(250, 50, 298, 116, hex('#4a3a2a'));
    for (const [bx, by] of [[24, 148], [36, 150]]) g_barril(R, bx, by, 14, false);
    g_rolloCabo(R, 220, 150, 8, false);
    // el cubo de baldear
    R.poligono([[92, 140], [102, 140], [101, 148], [93, 148]], hex('#8a6038')); R.linea(92, 142, 102, 142, hex('#3a3a42')); R.linea(92, 140, 102, 140, hex('#b08450')); R.linea(93, 139, 97, 135, hex('#3a3a42')); R.linea(97, 135, 101, 139, hex('#3a3a42'));
    const mW = new Uint8Array(57600); for (let i = hor * 320; i < 116 * 320; i++) mW[i] = b[i] === foto2[i] ? 1 : 0;
    return { m, mW };
  });
  R.copiar(capa.b);
  g_nubesL(R, t, capa.m, [hex('#b8cee0'), hex('#e4eef4'), hex('#ffffff')], 1, 61, 64);
  g_pajaros(R, t, 4, 26, 64, hex('#f4f4f0'), 62);
  g_jirones(R, t, [[40, 46, 24, 4, 0.7, 1], [286, 66, 14, 3, 0.5, 1.2], [110, 66, 16, 3, 0.55, 0.9]], hex('#dce8ec'), hex('#ffffff'), 1);
  g_rizos(R, t, capa.mW, hor + 1, [hex('#c4e6ea'), hex('#2a7488'), hex('#ffffff')], 0, 1);
  const enem = [[146, 103, 0.3, 'imp', -1], [174, 104, 0.42, 'por', -1], [198, 103, 0.26, 'imp', -1]];
  // los juncos y la armada se recortan a la borda (lo que queda detrás de ella no se ve)
  g_grupo(R, 40, 116, () => { for (const [x, a, s, tp, d] of enem) { const ag = a + Math.round(Math.sin(t * 1.1 + x) * 0.4); if (tp === 'por') c_barcoPortugues(R, x, ag, t, { escala: s, dir: d, lejos: 0.5 }); else c_barcoImperial(R, x, ag, t, { escala: s, dir: d, lejos: 0.5 }); } }, (c) => g_mez(c, hex('#a8c4cc'), 0.35));
  g_bancoHumo(R, t, 126, 214, 95, 6, f, [hex('#a8b0b4'), hex('#c8ccd0'), hex('#e4e8ea')]);
  const luces = g_combate(R, t, [[150, 100, -1, 1.8, 0.3, 0.9], [178, 101, -1, 2.2, 1.0, 1.1], [200, 100, -1, 2.0, 1.5, 0.8]], f, [112, 222, 106, 114], () => 0.9, [hex('#9aa2a8'), hex('#c8ccd0'), hex('#eceef0')], -2.5);
  // los juncos amigos de al lado: solo sus velas asoman por encima de la borda
  const flota = [];
  R.recorte([0, 0, 319, 115]);
  for (const [x, a, s, d] of [[40, 128, 0.6, 1], [286, 124, 0.45, -1]]) { c_junco(R, x, a + Math.round(Math.sin(t * 1.0 + x) * 0.8), t, { escala: s, dir: d, velas: 'medias', cabecea: true }); flota.push([x, a, s]); }
  R.recorte(null);
  return { encuadre: 'bahia', camara: 'cerca', suelo: 152, libre: [34, 238], hor, agua: 104, borda: [116, 136], canon: [134, 176, 146], palo: 250, boca: [128, 205], flota, enemigos: enem.map(([x, a]) => [x, a]), fogonazos: luces };
}

// el tinte de silueta de noche: casi negro azulado, con un poco del color propio (rojo de las velas, teca)
const g_silueta = (c) => g_mez(c, hex('#070a16'), 0.8);

function g_bocaNoche(R, t, o) {
  const hor = 100, vi = o.viento ?? 0.7, sal = o.salen ?? 0, f = o.fuego ?? 0.5, luna = [64, 36];
  const capa = g_capaL(R, 'bocaN', (b) => {
    g_degradado(R, 0, hor + 1, [hex('#04071a'), hex('#0a1028'), hex('#121a3a'), hex('#1c2850'), hex('#24305a')]);
    for (let k = 0; k < 90; k++) { const x = Math.round(h(k, 1, 71) * 319), y = Math.round(h(k, 2, 71) ** 1.4 * 80); if ((x > 270 && y < 48) || (x < 172 && y < 21) || Math.hypot(x - luna[0], y - luna[1]) < 12) continue; R.pset(x, y, k % 7 ? hex('#6a74a0') : hex('#c8d0f0')); }
    // la luna, con su halo
    for (let y = 16; y < 58; y++) for (let x = 40; x < 90; x++) { const d = Math.hypot(x - luna[0], y - luna[1]); if (d < 6) R.pset(x, y, d < 4.5 ? (h(x, y, 72) < 0.2 ? hex('#d8dcc8') : hex('#f4f2e0')) : hex('#c8ccc0')); else if (d < 20 && g_b4(x, y) < (1 - d / 20) * 0.6) R.pset(x, y, hex('#2c3a66')); }
    const foto = b.slice();
    const PL = [hex('#0e1628'), hex('#141e34'), hex('#1a2640'), hex('#24324e'), hex('#1a2640')];
    g_monte(R, 96, 240, g_perfil([[150, 52, 0.7, 14], [204, 62, 0.65, 10], [118, 64, 0.6]], 73, 6), () => 104, PL, 73, -1, [hex('#22304e'), 0.35]);
    const PC = [hex('#05080c'), hex('#0a1018'), hex('#101a22'), hex('#1e2c3a'), hex('#0a1018')];
    g_monte(R, 0, 122, g_perfil([[30, 58, 0.9, 12], [84, 82, 0.8, 8]], 74, 6), () => 112, PC, 74, -1);
    g_monte(R, 210, 319, g_perfil([[292, 64, 0.8, 14], [238, 88, 0.8, 8]], 75, 6), () => 110, PC, 75, -1);
    const m = new Uint8Array(57600); for (let i = 0; i < hor * 320; i++) m[i] = b[i] === foto[i] ? 1 : 0;
    // el agua: más clara que las siluetas, con el reguero de la luna
    for (let y = 96; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x; if (y < 112 && b[i] !== foto[i]) continue; if (y < hor) continue;
      const p = (y - hor) / 80; let c = p < 0.15 ? hex('#2a3a62') : p < 0.45 ? (g_b4(x, y) < (p - 0.15) / 0.3 ? hex('#1e2c50') : hex('#2a3a62')) : hex('#1e2c50');
      if (p > 0.7 && g_b4(x, y) < (p - 0.7) / 0.3) c = hex('#16223e');
      const dl = Math.abs(x - luna[0]) / (8 + p * 34); if (dl < 1 && h(x >> 1, y, 76) < (1 - dl) * 0.7) c = (y + x) % 3 ? hex('#4a5a86') : hex('#8a98c0');
      R.pset(x, y, c); }
    // la espuma al pie de los cabos
    for (let x = 0; x < 320; x++) { if (x > 122 && x < 210) continue; const y = (x <= 122 ? 112 : 110) + Math.round(h(x >> 2, 0, 77) * 2); R.pset(x, y, hex('#5a6a90')); }
    const foto2 = b.slice();
    // LAS ROCAS DEL CABO, delante a la derecha: peñas oscuras con el filo de luna, grietas, algas y charcos
    const yr = (x) => 160 + Math.round((g_r1(x, 14, 78) - 0.5) * 8) + (x < 232 ? (232 - x) * 0.9 : 0);
    for (let x = 214; x < 320; x++) { const y0 = yr(x); for (let y = Math.max(0, y0); y < 180; y++) { const d = y - y0, n = g_r1(x + d * 0.8, 6, 79), cr = h(x >> 1, y >> 2, 80);
      let c = d === 0 ? hex('#5a6a8a') : d < 2 ? hex('#3a4660') : n > 0.62 ? hex('#2a3246') : n < 0.3 ? hex('#10141e') : hex('#1c2230');
      if (cr < 0.05) c = hex('#06080e'); if (d > 9 && h(x, y, 81) < 0.08) c = hex('#1a2a22'); R.pset(x, y, c); } }
    for (const [px, py, w] of [[262, 170, 6], [292, 174, 5]]) for (let i = -w; i <= w; i++) { R.pset(px + i, py, hex('#3a4a72')); if (Math.abs(i) < w - 1) R.pset(px + i, py + 1, hex('#2a3658')); }
    const mW = new Uint8Array(57600); for (let i = hor * 320; i < 57600; i++) mW[i] = b[i] === foto2[i] ? 1 : 0;
    return { m, mW };
  });
  R.copiar(capa.b);
  const B = R.buf;
  // nubes de noche que corren con el viento, con el canto de plata cerca de la luna
  g_nubesL(R, t, capa.m, [hex('#0c1226'), hex('#18203c'), hex('#3a4670')], 1 + vi * 4, 82, 58);
  g_nubesL(R, t + 40, capa.m, [hex('#080c1c'), hex('#121a32'), hex('#28345a')], 1.6 + vi * 5, 84, 40);
  g_bancoHumo(R, t, 160, 320, 104, 5, f * 0.8, [hex('#141a30'), hex('#1e2640'), hex('#2a3452')], -2 - vi * 4);
  g_jirones(R, t, [[150, 56, 20, 3, 0.45, 2 + vi * 3], [36, 66, 18, 3, 0.4, 2 + vi * 3]], hex('#1c2646'), hex('#2a3660'), 1 + vi);
  g_rizos(R, t, capa.mW, hor, [hex('#4a5a88'), hex('#0e1630'), hex('#a8b4d4')], vi, -1);
  // LA FILA: los juncos salen de la bahía (dentro, x≈178, y≈100) y vienen hacia abajo a la izquierda, sin luces
  const N = 8, paso = 0.13, camino = (u) => { const x = u < 0.25 ? lerp(178, 156, u / 0.25) : lerp(156, -50, (u - 0.25) / 0.75) + Math.sin(u * 4) * 6, y = u < 0.25 ? lerp(101, 112, u / 0.25) : lerp(112, 176, ((u - 0.25) / 0.75) ** 1.25); return [x, y]; };
  const dentro = (k) => [150 + (k % 4) * 16 + (k >> 2) * 6, 100 + (k >> 2)];
  const flota = [], enem = [[204, 118, 0.4, 'por', 1], [262, 132, 0.42, 'imp', -1]];
  g_grupo(R, 44, 180, () => {
    for (const [x, a, s, tp, d] of enem) { const ag = a + Math.round(Math.sin(t * 1.3 + x) * 0.8); if (tp === 'por') c_barcoPortugues(R, x, ag, t, { escala: s, dir: d, luz: 'noche' }); else c_barcoImperial(R, x, ag, t, { escala: s, dir: d, luz: 'noche' }); }
    const lista = [];
    for (let k = N - 1; k >= 0; k--) { const u = sal * (1 + (N - 1) * paso + 0.05) - k * paso; let x, y, s;
      if (u <= -0.2) { [x, y] = dentro(k); s = 0.1; } else if (u <= 0) { const [ax, ay] = dentro(k), [bx, by] = camino(0), v = (u + 0.2) / 0.2; x = lerp(ax, bx, v); y = lerp(ay, by, v); s = 0.1 + v * 0.02; }
      else if (u < 1) { [x, y] = camino(u); s = 0.12 + u ** 1.3 * 0.5; } else continue;
      lista.push([x, y, s]); }
    lista.sort((a, b) => a[1] - b[1]);
    for (const [x, y, s] of lista) { const ag = Math.round(y + Math.sin(t * 1.5 + x * 0.1) * s * 2); c_junco(R, Math.round(x), ag, t, { escala: s, dir: -1, velas: 'llenas', viento: vi, luz: 'noche', faroles: false, cabecea: true }); flota.push([Math.round(x), ag, s]); }
  }, g_silueta);
  // la estela pálida de los que ya están fuera
  for (const [x, a, s] of flota) if (s > 0.2) for (let i = 0; i < 30 * s; i++) { const xx = Math.round(x + 40 * s + i * 1.2), yy = a + 1 + Math.round(Math.sin(i * 0.7 + t * 4) * 0.6); if (h(i, Math.floor(t * 6), 83) < 0.6) R.pset(xx, yy, hex('#6a7aa4')); }
  // disparan a ciegas: fogonazos aislados que levantan agua lejos de la fila
  const luces = g_combate(R, t, [[212, 114, 1, 3.1, 0.4, 1.0], [254, 127, -1, 3.7, 2.1, 1.1], [196, 115, -1, 4.3, 1.3, 0.9]], f, [226, 316, 104, 118], () => 0.8, [hex('#2a3048'), hex('#4a5270'), hex('#7a84a8')], -2 - vi * 4, true);
  for (const [lx, ly, a] of luces) for (let y = ly - 14; y < ly + 10; y++) for (let x = lx - 18; x < lx + 18; x++) { const d = Math.hypot(x - lx, (y - ly) * 1.4) / 18; if (d < 1 && x >= 0 && x < 320 && y >= 0 && y < 180 && g_b4(x, y) < (1 - d) * a * 0.5) B[y * 320 + x] = g_mez(B[y * 320 + x], hex('#ffb060'), 0.35); }
  return { encuadre: 'noche', camara: 'general', suelo: 168, libre: [236, 312], agua: 120, hor, luna, boca: [122, 210], rocas: [214, 320], flota, enemigos: enem.map(([x, a]) => [x, a]), fogonazos: luces };
}

function g_popaNoche(R, t, o) {
  const hor = 104, vi = o.viento ?? 0.7, f = o.fuego ?? 0.5, sal = o.salen ?? 0.5, luna = [232, 30];
  const capa = g_capaL(R, 'popaN', (b) => {
    g_degradado(R, 0, hor + 1, [hex('#04071a'), hex('#0a1028'), hex('#121a3a'), hex('#1c2850'), hex('#26325c')]);
    for (let k = 0; k < 70; k++) { const x = Math.round(h(k, 1, 91) * 319), y = Math.round(h(k, 2, 91) ** 1.4 * 80); if ((x > 270 && y < 48) || (x < 172 && y < 21) || Math.hypot(x - luna[0], y - luna[1]) < 11) continue; R.pset(x, y, k % 6 ? hex('#5a6494') : hex('#c8d0f0')); }
    for (let y = 12; y < 50; y++) for (let x = 210; x < 256; x++) { const d = Math.hypot(x - luna[0], y - luna[1]); if (d < 5) R.pset(x, y, d < 3.5 ? hex('#f4f2e0') : hex('#c8ccc0')); else if (d < 17 && g_b4(x, y) < (1 - d / 17) * 0.6) R.pset(x, y, hex('#2c3a66')); }
    const foto = b.slice();
    const PC = [hex('#06090e'), hex('#0c121c'), hex('#121c28'), hex('#22304a'), hex('#0c121c')];
    g_monte(R, 0, 170, g_perfil([[96, 64, 0.7, 14], [30, 76, 0.7, 10]], 92, 6), () => 106, PC, 92, 1, [hex('#1c2846'), 0.3]);
    g_monte(R, 236, 319, g_perfil([[300, 80, 0.7, 12]], 93, 5), () => 106, PC, 93, 1, [hex('#1c2846'), 0.2]);
    const m = new Uint8Array(57600); for (let i = 0; i < hor * 320; i++) m[i] = b[i] === foto[i] ? 1 : 0;
    for (let y = hor; y < 124; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x; if (b[i] !== foto[i] && y < 107) continue; const p = (y - hor) / 20; let c = p < 0.3 ? hex('#2a3a62') : g_b4(x, y) < p ? hex('#1e2c50') : hex('#2a3a62'); const dl = Math.abs(x - luna[0]) / (6 + p * 14); if (dl < 1 && h(x >> 1, y, 94) < (1 - dl) * 0.7) c = (x + y) % 3 ? hex('#4a5a86') : hex('#8a98c0'); R.pset(x, y, c); }
    const foto2 = b.slice();
    // la cubierta de popa: tablas de teca a la luz de la luna, en perspectiva
    for (let y = 138; y < 180; y++) { const z = 400 / (y - 50), z1 = 400 / (y - 49);
      for (let x = 0; x < 320; x++) { const u = (x - 170) / (y - 50), q = u / 0.18 + 200, idx = Math.floor(q), fr = q - idx, pw = 0.18 * (y - 50);
        const junta = Math.floor((z + h(idx, 1, 95) * 4) / 4) !== Math.floor((z1 + h(idx, 1, 95) * 4) / 4), v = g_r1(y * 2 + idx * 31, 5, 96 + (idx % 5)) + (h(idx, 2, 95) - 0.5) * 0.4;
        let c = fr * pw < 1 ? hex('#120e0e') : junta ? hex('#221a16') : v > 0.66 ? hex('#5a4c4a') : v < 0.3 ? hex('#30282a') : hex('#443a38');
        if (h(idx, Math.floor(z * 2), 95) < 0.04 && fr * pw > 2) c = hex('#6a5e5c');
        if (y < 144 && g_b4(x, y) < (144 - y) / 7) c = hex('#160f0e'); R.pset(x, y, c); } }
    // la base de la veleta: su calzo y sus abrazaderas; el poste del timón; un cofre y un cubo
    R.poligono([[199, 152], [213, 152], [211, 140], [201, 140]], hex('#2a1e18')); R.linea(201, 140, 211, 140, hex('#4a3a30'));
    R.rect(116, 120, 125, 150, hex('#2a1e18')); R.linea(116, 120, 116, 150, hex('#4a3e3a')); R.rect(114, 118, 127, 121, hex('#3a2a22')); R.linea(114, 118, 127, 118, hex('#5a4a44'));
    for (let y = 126; y < 150; y += 8) R.linea(116, y, 125, y, hex('#141418'));
    R.rect(262, 136, 290, 150, hex('#2a1a16')); R.rect(262, 136, 290, 138, hex('#4a2a22')); R.linea(262, 143, 290, 143, hex('#141014')); R.rect(274, 141, 277, 145, hex('#6a5a3a'));
    const mW = new Uint8Array(57600); for (let i = hor * 320; i < 124 * 320; i++) mW[i] = b[i] === foto2[i] ? 1 : 0;
    return { m, mW };
  });
  R.copiar(capa.b);
  g_nubesL(R, t, capa.m, [hex('#0c1226'), hex('#18203c'), hex('#3a4670')], 1 + vi * 4, 97, 56);
  g_nubesL(R, t + 40, capa.m, [hex('#080c1c'), hex('#121a32'), hex('#28345a')], 1.6 + vi * 5, 98, 36);
  g_rizos(R, t, capa.mW, hor, [hex('#4a5a88'), hex('#0e1630'), hex('#a8b4d4')], vi, -1);
  // la fila de juncos que sale, al fondo, de derecha a izquierda (siluetas)
  const flota = [];
  g_grupo(R, 40, 122, () => { for (let k = 0; k < 6; k++) { const x = Math.round(((320 + k * 64 - sal * 260 - t * 3) % 420 + 420) % 420 - 50), s = 0.22 + (k % 2) * 0.05, a = 112 + (k % 2) * 3 + Math.round(Math.sin(t * 1.4 + k) * 0.6); c_junco(R, x, a, t, { escala: s, dir: -1, velas: 'llenas', viento: vi, luz: 'noche', cabecea: true }); flota.push([x, a, s]); } }, g_silueta);
  const luces = g_combate(R, t, [[300, 104, -1, 3.3, 0.7, 0.7], [270, 105, -1, 4.1, 2.2, 0.6]], f, [244, 316, 106, 112], () => 0.6, [hex('#2a3048'), hex('#4a5270'), hex('#7a84a8')], -2 - vi * 4, true);
  // LA BARANDILLA CALADA DE POPA: el pasamanos lacado, los balaustres torneados y los huecos por los que se ve el mar
  for (let x = 0; x < 320; x++) { for (let y = 120; y < 124; y++) R.pset(x, y, y === 120 ? hex('#6a2a26') : y === 121 ? hex('#4a1c1a') : hex('#2a1210')); for (let y = 134; y < 140; y++) R.pset(x, y, y === 134 ? hex('#4a1c1a') : h(x >> 3, y, 98) < 0.2 ? hex('#1a1210') : hex('#24180f')); }
  for (let x = 2; x < 320; x += 7) for (let y = 124; y < 134; y++) { const w = y === 128 || y === 129 ? 2 : 1; for (let i = 0; i <= w; i++) R.pset(x + i, y, i === 0 ? hex('#4a2e26') : hex('#24160f')); }
  for (let x = 0; x < 320; x += 56) { R.rect(x, 116, x + 4, 140, hex('#2a1210')); R.linea(x, 116, x, 140, hex('#6a2a26')); R.disco(x + 2, 115, 2.4, hex('#4a1c1a')); R.pset(x + 1, 114, hex('#8a4a3a')); }
  // LA VELA ROJA HINCHADA a la izquierda: el palo, la verga, los paños de estera entre los listones de bambú que se
  // abomban con el viento (luz en el centro del paño, sombra junto a los listones y en la baluma) y el abanico de escotas
  for (let y = 0; y < 152; y++) for (let x = 8; x < 13; x++) R.pset(x, y, x === 8 ? hex('#3a2a22') : x > 11 ? hex('#0e0a08') : hex('#1e1612'));
  const bomba = 4 + vi * 9 + Math.sin(t * 2.3) * (0.8 + vi * 1.6), NL = 7, yL = (k) => 30 + k * 13, xL = (k) => 70 + k * 3;
  const baluma = (y) => { const u = (y - 26) / 90; return 70 + u * 22 + Math.sin(u * Math.PI) * bomba; };
  for (let y = 24; y < 117; y++) { const k = Math.max(0, Math.min(NL - 1, Math.floor((y - 30) / 13))), y0 = y < 30 ? 24 : yL(k), y1 = y < 30 ? 30 : yL(k + 1), u = (y - y0) / (y1 - y0), xr = Math.round(baluma(y));
    for (let x = 13; x <= xr; x++) { const v = (x - 13) / (xr - 13), panza = Math.sin(u * Math.PI) * (0.6 + 0.4 * Math.sin(v * Math.PI));
      let c = panza > 0.75 ? hex('#9a3a2a') : panza > 0.45 ? hex('#7a2a22') : panza > 0.2 ? hex('#5a1c18') : hex('#3a1210');
      if (v > 0.9) c = hex('#2a0e0c'); if ((x + (y >> 1)) % 5 === 0 && panza > 0.3) c = g_mez(c, hex('#2a0e0c'), 0.4); if (h(x >> 2, y, 99) < 0.03) c = hex('#c8a060');
      R.pset(x, y, c); } }
  for (let k = 0; k <= NL; k++) { const y = k === 0 ? 24 : yL(k - 1) + 13, xr = Math.round(baluma(y)); for (let x = 13; x <= xr + 2; x++) { const cae = Math.round(Math.sin((x - 13) / (xr - 13) * Math.PI) * 1.2); R.pset(x, y + cae, hex('#8a7048')); R.pset(x, y + cae + 1, hex('#2a1e14')); }
    if (k > 0) R.linea(xr + 2, y, 112, 146, (x, yy) => ((x + yy) % 2 ? hex('#3a3026') : null)); }
  R.disco(112, 146, 1.8, hex('#3a3026'));
  // EL FAROL APAGADO colgado de su pescante, que se mece
  const sw = Math.sin(t * 1.7) * (1 + vi * 2), fx = 156 + Math.round(sw), fy = 102;
  R.linea(150, 84, 150, 120, hex('#2a1e18')); R.linea(150, 84, 160, 84, hex('#2a1e18')); R.linea(158, 84, fx, fy - 6, hex('#3a3a40'));
  for (let j = -5; j <= 5; j++) { const w = Math.round(4 * Math.sqrt(1 - (j / 6) ** 2)); for (let i = -w; i <= w; i++) R.pset(fx + i, fy + j, i < -w + 1 ? hex('#6a2a26') : (j + 10) % 3 === 0 ? hex('#2a0e0c') : hex('#4a1a16')); }
  R.rect(fx - 2, fy - 7, fx + 2, fy - 6, hex('#1a1210')); R.rect(fx - 2, fy + 6, fx + 2, fy + 6, hex('#1a1210')); R.linea(fx, fy + 7, fx, fy + 10, hex('#6a2a26'));
  // LA CAÑA DEL TIMÓN: de la cabeza del timón a la mano de quien gobierna
  R.linea(64, 137, 120, 130, hex('#4a3a30')); R.linea(64, 138, 120, 131, hex('#2a1e18')); R.linea(64, 139, 120, 132, hex('#1a1210')); R.disco(64, 138, 2, hex('#3a2a22'));
  // LA VELETA: el asta con su remate y el brazo que gira; el banderín flamea al viento
  const base = [206, 150], tope = [206, 46];
  for (let y = tope[1]; y < base[1]; y++) { R.pset(205, y, hex('#3a2e26')); R.pset(206, y, hex('#1e1612')); R.pset(207, y, hex('#100c0a')); }
  R.disco(206, 44, 2.2, hex('#8a6a30')); R.pset(205, 43, hex('#d8a838'));
  const ang = o.veleta ?? Math.sin(t * 0.7) * 0.5 + Math.sin(t * 2.9) * 0.08 * vi, L = 30, dx = Math.cos(ang) * L, dz = Math.sin(ang);
  const px = Math.round(206 + dx), py = 52 + Math.round(dz * 3);
  R.linea(206, 52, px, py, hex('#3a2e26')); R.linea(206, 53, px, py + 1, hex('#100c0a')); R.linea(Math.round(206 - dx * 0.25), 52 - Math.round(dz), 206, 52, hex('#3a2e26'));
  R.disco(Math.round(206 - dx * 0.28), 52 - Math.round(dz), 1.6, hex('#2a2a30'));
  // el banderín: tela en tiras que ondean hacia donde sopla (hacia la izquierda), más largo y suelto con viento
  const lt = 18 + vi * 10;
  for (let i = 0; i < lt; i++) { const u = i / lt, ond = Math.sin(i * 0.5 - t * (8 + vi * 8)) * (1 + u * 2), ancho = Math.round(7 * (1 - u) + 2);
    const x = Math.round(px - i * 0.9), y0 = py - 1 + Math.round(ond);
    for (let j = 0; j < ancho; j++) { const y = y0 + j - (ancho >> 1); if (x > 272 && y < 48) continue; R.pset(x, y, j === 0 ? hex('#c85a3a') : (i >> 2) % 2 ? hex('#8a2a20') : hex('#5a1812')); } }
  return { encuadre: 'noche', camara: 'cerca', suelo: 150, libre: [30, 250], hor, agua: 112, luna, timon: [64, 138], farol: [fx, fy], veleta: { base, tope, punta: [px, py], angulo: ang }, flota, fogonazos: luces };
}
