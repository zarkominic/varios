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
// SELLOS Y MARCAS (18/12/2026): la trama blanca de los sellos rojos es SIEMPRE una greca simétrica (rombo con punto,
// punto en un cuadro, puntos en las esquinas), nunca trazos que formen una letra («J», «h») ni el cuadro en cuadro (回).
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
export { estudioDelante, c_relojArena, c_lupa } from '/atomo/plato/escenas/hm-comun.js';
import { estudio as estudioHM } from '/atomo/plato/escenas/hm-comun.js';
// el estudio del 43, sin el «palote olvidado» de tiza de la pizarra (cuatro rayas y una cruzada, x 117–130, y 34–39):
// en el 55 se leía como una cuenta, y la regla del usuario (17/12/2026) es que no haya números en pantalla salvo el año.
// Se borra con el verde de la pizarra antes de lo que la escena dibuje en ella (o.pizarra); el resto, igual.
export function estudio(R, t, o = {}) {
  const pizarra = o.pizarra;
  return estudioHM(R, t, { ...o, pizarra: (R2, t2, r) => {
    if ((o.camara ?? 'general') === 'general') for (let y = 33; y <= 40; y++) for (let x = 116; x <= 131; x++) R2.pset(x, y, ((x * 7 + y * 13) % 11) < 1 ? hex('#223a2e') : hex('#2c4a3a'));
    if (pizarra) pizarra(R2, t2, r);
  } });
}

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
// o.luz 0,3–1 (por omisión, la luz de la carta en ese punto en este fotograma, o 1); o.inclina (grados, −30..30; 0 por
// omisión): la ficha se ladea apoyada en el canto de la peana del lado al que cae (positivo, el palo hacia la derecha de
// la pantalla; el otro canto se levanta del papel), y su sombra se alarga hacia ese lado con el canto que toca más
// oscuro. Devuelve { tope, base }.
export function c_ficha(R, x, y, t, o = {}) {
  const inc = Math.max(-30, Math.min(30, o.inclina ?? 0));
  if (inc !== 0) return p_fichaLadeada(R, x, y, t, o, inc * Math.PI / 180);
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
export function canton(R, t, o = {}) {
  const enc = o.encuadre === 'puerto' ? 'puerto' : 'rio', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  const hora = ['noche', 'dia', 'atardecer'].includes(o.hora) ? o.hora : enc === 'rio' ? 'noche' : 'dia';
  const def = c_VISTAS[enc + '_' + cam], clave = enc + cam + hora;
  let V = c_CACHE.get(clave);
  if (!V) { V = c_construir(R, def, hora); c_CACHE.set(clave, V); }
  R.buf.set(V.img);
  def.vida(R, t, V, o);
  return { encuadre: enc, camara: cam, hora, ...def.geo };
}
const V_CANTON = { rio: { general: { col: ['#141a36', '#4a2a2a'], geo: { suelo: 150, libre: [80, 250], pasarela: [10, 70] } }, cerca: { col: ['#4a1e1e', '#8a4a2a'], geo: { suelo: 158, libre: [40, 260] } } },
  puerto: { general: { col: ['#9ab8b0', '#6a6a4a'], geo: { suelo: 154, libre: [30, 260] } }, cerca: { col: ['#a8b8a0', '#7a6a4a'], geo: { suelo: 160, libre: [40, 260] } } } };
// cantonDelante(R, t, o): lo que va DELANTE de los actores (se llama después de ellos, con las mismas o.encuadre,
// o.camara y o.hora). En 'rio' general, la barandilla tallada y lacada del borde de la cubierta (y 160–180, por debajo
// de los pies: no tapa a nadie) con dos macetas de flores (x 92 y 292) y su farolillo; en 'rio' cerca, la mesa baja de
// delante (x 108–178, tablero y 153, hasta y 174) con la tetera de porcelana que humea y las tazas (o.mesa false la
// quita); en 'puerto' general, sacos y cestas de primer plano en las esquinas (x 0–44 y 276–320, y 158–180); en
// 'puerto' cerca, una cesta de té y una caja en las esquinas (x 0–40 y 282–320, y 164–180).
export function cantonDelante(R, t, o = {}) {
  const enc = o.encuadre === 'puerto' ? 'puerto' : 'rio', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  const hora = ['noche', 'dia', 'atardecer'].includes(o.hora) ? o.hora : enc === 'rio' ? 'noche' : 'dia';
  c_VISTAS[enc + '_' + cam].delante(R, t, hora, o);
}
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
//   'corte': EL JUNCO EN CORTE como una maqueta de museo en el estudio (yeso cálido con textura de llana, manchas y grietas,
//     cornisa, moldura y arrimadero de cuarterones de madera lacada con su veta; la balda con libros y una maqueta, un rollo
//     con un bambú de tinta, un cuadro de olas, el mapa de la costa colgado a la derecha, dos apliques que bañan la pared en
//     V con la sombra de su brazo y polvo que flota en su luz; zócalo, suelo de tablas), sobre su peana (y 146–158) con un bloque de agua de resina (superficie
//     y 120, dos peces que nadan): el casco abierto de lado, con LOS SIETE TABIQUES MACIZOS (x 84, 112, 140, 168, 196, 224,
//     250) que lo dividen en bodegas con sacos de arroz, tinajas, cajas, balas y barriles, la cámara de popa con sus
//     ventanas, la cubierta, los ojos de la proa y la línea de flotación. o.inunda 0–1: entra agua por una vía en la
//     bodega de proa (x 254–276, la única vacía) con su chorro y sus burbujas, el agua sube y un barril flota, mientras
//     los demás siguen secos y el barco sigue a flote, apenas más hundido y metido de proa. o.pliega 0–1: las dos velas
//     de listones se recogen listón a listón, como una persiana. Atom de pie delante de la peana, suelo 160.
// o.hora 'atardecer' | 'dia' | 'noche' | 'gris' (mar gris, nublado: la madera y la gente pierden color) en todos;
// o.bandera 'roja' (por omisión) | 'negra' | 'blanca' | 'verde' | 'azul' | 'amarilla' | 'imperial' (la bandera grande de
// la popa, los gallardetes y la bandera de la maqueta); o.mediaAsta (popa general: la bandera baja a y 64); o.zarpa 0–1
// (popa general, si se pasa: la flota del fondo zarpa, avanza despacio hacia la derecha y sus velas, a medio izar al
// principio, suben y se hinchan; detrás de la toldilla, x 90–160 e y 70–132, no hay barcos: es el aire de ella). Vida siempre:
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
//     de costado (c_junco escala 1 en o.x, 160 por omisión; o.dir; o.pliega 0–1 y o.velas pasan a sus velas) que pasa a
//     media distancia, con la flota detrás; su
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
// vietnam(R, t, o): UN PUERTO DE LOS TÂY SƠN hacia 1795, de día, con el sol tropical. o.encuadre 'puerto' (el único).
// Cámara 'general' (por omisión): al fondo, las torres de caliza de la costa (karst azulado) y un promontorio de selva a
// la izquierda con su atalaya; en el centro, la boca del puerto abierta al mar y al horizonte (y 84), con el sol (196, 28)
// y su reguero de brillos en el agua; a la derecha, el malecón de piedra con dos almacenes de madera de tejado de teja
// curvado (puertas abiertas con sacos, farolillos que se mecen), palmeras que se mueven y porteadores diminutos con su
// pértiga y dos cestas que van y vienen por el malecón. En el agua, el GRAN JUNCO DE LOS TÂY SƠN amarrado a la izquierda
// (x 60, velas de estera pardas, bandera amarilla en los topes), otro a la derecha (x 262), una hilera de CUATRO JUNCOS
// PIRATAS de velas rojas en el centro (con las velas recogidas) y un sampán que cruza remando; los cabos van de los
// norays del muelle a los juncos. En primer plano, EL MUELLE DE PIEDRA (losas en perspectiva con juntas, musgo, un charco
// que refleja el cielo, norays), el MÁSTIL DE LA BANDERA amarilla de los Tây Sơn a la izquierda (x 17), LA BALANZA GRANDE
// de trípode de bambú (x 206) con la plata en un plato y las pesas en el otro (el astil se mece), el ESTANDARTE DE MANDO
// en su soporte (x 252: asta lacada y gallardete amarillo con el borde rojo dentado) y cajas, sacos y cestas a la derecha.
// Al fondo del muelle, una red tendida a secar, tinajas y un rollo de cabo; dos gallinas que picotean junto a las cajas;
// las sombras de las nubes que barren el muelle. Nubes de tres tonos a tres velocidades y gaviotas. Suelo 152 (libre
// 30–240).
// Cámara 'cerca': otra composición, a pie de muelle: el casco del gran junco de cerca detrás (con su ojo pintado, las
// portas y la vela de estera), los almacenes con sus farolillos a la derecha, y delante la BALANZA (x 96) junto a una
// mesa baja con rollos de seda, tinajas de porcelana y un cofre de plata (x 140–176), y el ESTANDARTE DE MANDO en su
// soporte de piedra (x 238) con otros dos gallardetes en un armero. Suelo 160 (libre 40–260).
// o.bajan 0–1: las banderas amarillas BAJAN de los mástiles (de 0 a 0,4, en el mástil del muelle y en los juncos de los
// Tây Sơn) y, desde 0,25, los juncos piratas despliegan las velas rojas y salen en hilera hacia el horizonte (rumbo al
// norte), cada vez más pequeños; con 1 ya son puntitos en el horizonte. En 'cerca', las banderas del junco y del armero
// bajan y por detrás pasan, saliendo, dos juncos piratas.
// Devuelve { encuadre, camara, suelo, libre, balanza: { x, apice, platos: [[x, y], [x, y]] }, estandarte: { x, base,
// tope, mano: [x, y] }, mastil: [x, ySuelo, yTope] (general), horizonte, sol, flota: [[x, y], …] (la hilera que sale) }.
export function vietnam(R, t, o = {}) {
  const cam = o.camara === 'cerca' ? 'cerca' : 'general', baja = Math.max(0, Math.min(1, (o.bajan ?? 0) / 0.4)), sale = Math.max(0, Math.min(1, ((o.bajan ?? 0) - 0.25) / 0.75));
  return cam === 'cerca' ? e_vietnamCerca(R, t, baja, sale) : e_vietnamGeneral(R, t, baja, sale);
}
const V_VIETNAM = { puerto: { general: { col: ['#8ac8d8', '#8a8270'], geo: { suelo: 152, libre: [30, 260] } }, cerca: { col: ['#8ac8d8', '#7a5032'], geo: { suelo: 160, libre: [40, 260] } } } };
// vietnamDelante(R, t, o): lo que va POR DELANTE de los personajes en el puerto (la escena lo llama después de los
// actores): en 'general', abajo a la izquierda un rollo de cabo y dos sacos de arroz (x 0–30, y 160–180) y abajo a la
// derecha un cesto de pescado con una gaviota que picotea y una pila de cestas (x 270–320, y 156–180); en 'cerca', el
// canto del muelle con un noray y su cabo (x 0–40, y 168–180) y una tinaja de agua (x 290–316). Nunca por encima de
// y 156 (general) ni de y 164 (cerca) en la zona libre: no tapa caras.
export function vietnamDelante(R, t, o = {}) {
  const { rect, pset, disco, linea, poligono } = R;
  if (o.camara === 'cerca') {
    rect(0, 172, 44, 179, VN.pJ); rect(0, 171, 44, 171, VN.pL); for (let x = 0; x < 44; x += 11) rect(x, 172, x, 179, VN.pS);
    rect(10, 160, 18, 172, C.k); rect(11, 160, 17, 171, C.teca); rect(11, 160, 12, 171, C.tecaL); rect(16, 161, 17, 171, C.tecaS); rect(10, 158, 18, 160, C.tecaS);
    for (let k = 0; k < 4; k++) { const y = 163 + k * 2; linea(9, y, 19, y, k % 2 ? VN.cabo : VN.caboS); }
    linea(18, 164, 60, 182, VN.caboS); linea(18, 165, 60, 183, VN.cabo);
    e_tinaja(R, 302, 178, 12, t, true); return;
  }
  // el rollo de cabo y los sacos de arroz (izquierda)
  for (let r = 9; r >= 2; r -= 2) e_elipse(R, 16, 172, r + 3, Math.round((r + 3) * 0.45), r % 4 === 1 ? VN.caboS : VN.cabo, true);
  e_elipse(R, 16, 172, 3, 1, VN.caboS, true); pset(16, 172, C.k);
  for (const [sx, sy] of [[2, 170], [32, 175]]) e_saco(R, sx, sy, 9);
  // el cesto de pescado con la gaviota y la pila de cestas (derecha)
  e_cesto(R, 282, 179, 13, 10, true, t); e_cesto(R, 304, 172, 12, 14, false, t); e_cesto(R, 306, 158, 10, 12, false, t);
  e_gaviota(R, 282 + Math.round(Math.sin(t * 0.7) * 3), 166, t, true);
}
// biblioteca(R, t, o): UNA BIBLIOTECA DE BUENOS AIRES hacia 1935, DE NOCHE. o.encuadre 'sala' (el único).
// Cámara 'general' (por omisión): las paredes forradas de ESTANTERÍAS ALTAS de madera oscura (x 0–112 y 208–320) llenas
// de libros de lomos de colores con sus nervios dorados (sin letras: libros inclinados, pilas tumbadas, algún jarrón y
// un busto), con su cornisa; la ESCALERA de biblioteca apoyada en la estantería izquierda (x 64–86); en el centro, la
// VENTANA ALTA de medio punto (x 124–196, y 24–114) con las cortinas de terciopelo, y por ella la noche de Buenos Aires:
// el cielo tramado con estrellas que titilan, la luna creciente (176, 40) con nubes que la cruzan, los tejados y una
// cúpula con ventanas que se encienden, una FAROLA encendida con su halo y, abajo, un TRANVÍA iluminado que pasa (todo
// recortado al hueco). La MESA de escritorio (x 146–238, tablero y 140–144, patas hasta y 156) con la LÁMPARA VERDE de
// banquero (x 222) que da un charco de luz cálida (con motas de polvo y una polilla), el CUADERNO ABIERTO (x 150–170,
// y 139–142), el tintero con la pluma, una pila de libros; el GLOBO TERRÁQUEO en su pie (x 262, suelo 156), que gira
// despacio; el sillón de lectura con un gato que duerme y mueve la cola (x 6–38); el suelo de parqué en espiga con una
// alfombra; la luz de la luna entra en diagonal por la ventana y cae al suelo. Suelo 156 (libre 40–250; el escritor de
// pie a la izquierda de la mesa, en x ≈ 131–145 (R.actor en r.escritor), mirando a la derecha, con la mano junto al cuaderno).
// Cámara 'cerca': otra composición, junto a la mesa: el canto de la mesa grande abajo a la derecha (tablero y 146–152,
// frente con cajones hasta abajo), el CUADERNO ABIERTO grande (x 146–180) con trazos de tinta y el dibujito de un junco,
// el tintero y la pluma, una lupa, LA LÁMPARA VERDE grande (x 248) con su luz; detrás, la estantería (x 0–200), una
// ventana estrecha (x 212–262) con la luna y la farola, y una carta náutica antigua enmarcada (x 274–312, y 64–104).
// Suelo 164 (el escritor en x ≈ 112–128, a la izquierda del canto de la mesa; libre 30–130 para gente de pie).
// o.flota 0–1: del cuaderno sale, como un humo rojo translúcido, una FLOTA DE JUNCOS DE VELAS ROJAS diminuta que crece y
// se reparte por la habitación navegando entre las estanterías (con 0,1 asoma el primer hilo de humo; con 1, una docena
// de juncos de humo, los más grandes de 60 px, llenan la sala). Nunca entran en la zona de Atom ni en la barra del año.
// Devuelve { encuadre, camara, suelo, libre, cuaderno: [x, y], mesa: { x0, x1, y }, lampara: [x, y], globo: [x, y],
// ventana: [x0, y0, x1, y1], escritor: [x, suelo] (dónde poner a Borges), juncos: [[x, y, s], …] }.
export function biblioteca(R, t, o = {}) {
  const cam = o.camara === 'cerca' ? 'cerca' : 'general', fl = Math.max(0, Math.min(1, o.flota ?? 0));
  const r = cam === 'cerca' ? e_bibliotecaCerca(R, t) : e_bibliotecaGeneral(R, t);
  r.juncos = fl > 0 ? e_flotaHumo(R, t, fl, r.cuaderno, cam) : [];
  return r;
}
const V_BIBLIO = { sala: { general: { col: ['#3a2a1e', '#1e1612'], geo: { suelo: 156, libre: [40, 250] } }, cerca: { col: ['#4a3424', '#2a1e14'], geo: { suelo: 164, libre: [40, 260] } } } };
// bibliotecaDelante(R, t, o): lo que va POR DELANTE de los personajes en la biblioteca (después de los actores): en
// 'general', el canto de la alfombra con sus flecos y, en la esquina de abajo a la izquierda, una pila de libros en el
// suelo con una taza (x 0–30, y 164–180); en 'cerca', el respaldo de una silla de madera torneada en la esquina de abajo
// a la derecha (x 292–320, y 150–180) y los flecos de la alfombra. Nada por encima de y 158 en la zona libre.
export function bibliotecaDelante(R, t, o = {}) {
  const { rect, pset, linea } = R;
  if (o.camara === 'cerca') {
    for (let x = 0; x < 120; x += 2) pset(x, 178, BB.alfL);
    rect(296, 150, 300, 180, C.k); rect(297, 151, 299, 180, BB.madL); rect(312, 150, 316, 180, C.k); rect(313, 151, 315, 180, BB.mad); rect(296, 150, 320, 155, C.k); rect(297, 151, 320, 154, BB.mad); rect(297, 151, 320, 151, BB.madL);
    for (let y = 158; y < 180; y += 6) { rect(300, y, 312, y + 1, C.k); rect(301, y, 311, y, BB.madL); }
    return;
  }
  for (let x = 92; x < 252; x += 2) { pset(x, 177, BB.alfL); pset(x + 1, 178, BB.alfS); }
  for (const [bx, by, w, c] of [[2, 179, 20, BB.lib[0]], [4, 175, 17, BB.lib[3]], [3, 171, 19, BB.lib[5]], [6, 167, 14, BB.lib[1]]]) { rect(bx, by - 4, bx + w, by, C.k); rect(bx + 1, by - 3, bx + w - 1, by - 1, c); rect(bx + w - 2, by - 3, bx + w - 1, by - 1, BB.papel); rect(bx + 1, by - 3, bx + w - 3, by - 3, e_mezcla(c, C.blanco, 0.3)); }
  rect(10, 160, 16, 166, C.k); rect(11, 161, 15, 166, C.blanco); rect(16, 162, 17, 164, C.k); rect(11, 161, 15, 161, hex('#5a3a22'));
  for (let k = 0; k < 3; k++) { const u = ((t * 0.5 + k / 3) % 1), xx = Math.round(13 + Math.sin(u * 6 + k) * 1.5), yy = Math.round(159 - u * 9); if (u < 0.8) pset(xx, yy, (k + Math.floor(t * 3)) % 2 ? BB.humo : BB.papel); }
}
// ── F · El barco inglés ───────────────────────────────────────────────────────────────────────────────────────
// barcoIngles(R, t, o): EL MARQUIS OF ELY, un mercante armado de la Compañía de las Indias (1809), frente a Macao.
// o.encuadre:
//   'fondeado' (por omisión), cámara 'general': DE DÍA, cielo tramado con nubes de tres tonos a tres velocidades,
//     gaviotas y el sol (x 110, y 36) con su reguero de brillos en el agua. Al fondo, MACAO (x 0–200, la orilla en
//     y 110): la sierra lejana del continente, las colinas verdes con casas de colores (blancas, ocres, rosas, azules) y
//     casas chinas de tejado gris, la fachada de San Pablo con su escalinata (x 66–77, y 72–96), la fortaleza del Monte
//     con su bandera (x 82–104, y 68–77), la ermita y el fuerte de la Guía (x 140–160, y 58–70), la iglesia de la Peña
//     (x 24), la catedral de dos torres (x 118), la Praia Grande con sus casas de soportales, árboles y el malecón, y el
//     fuerte de Bom Parto (x 178–196). Vida: humo de cocinas, paseantes y una silla de manos por el malecón, un junco
//     que cruza, dos sampanes que reman y otro junco fondeado que cabecea. EL BARCO (o.barco 'cerca', por omisión) a la
//     derecha, proa a la izquierda: casco negro con la franja ocre de portas, el cobre en la flotación, la galería de
//     popa dorada, el mascarón, el ancla en su serviola con el cable al agua, la escala del portalón (x 214–218), las
//     cadenas y los obenques con sus flechastes, tres palos con las velas aferradas en las vergas, la cangreja, el
//     bauprés con su foque aferrado, las redes de coys y los botes en la cubierta; vida: la enseña de la Compañía (rayas
//     rojas y blancas con el cantón) que ondea en el pico de la cangreja, el gallardete del mayor, humo de la cocina,
//     marineros que asoman por la borda, uno en la verga del velacho, otro que sube por la jarcia y el vigía de la cofa;
//     cabecea un poco y se refleja en el agua. o.barco 'lejos': pequeño en el horizonte (x 236, y 112: el barco que
//     espera la vuelta) | 'no': no está.
//     Cámara 'cerca': LA CUBIERTA DEL BARCO junto a la borda (otra composición): la regala (y 118–120) y la borda roja
//     con sus barraganetes y dos portas con sus cañones vistos desde atrás (x 70 y 170), el palo mayor (x 248–256) con
//     su cabillero, cabos adujados y la verga mayor aferrada (y 52), los obenques que suben, el gallinero a la izquierda
//     (x 2–34, con gallinas que picotean), la pipa del agua, los baldes contra incendios a la derecha, la tablazón de
//     la cubierta con sus juntas y cabillas; por encima de la borda, el mar y Macao a lo lejos (horizonte y ≈ 86, que
//     sube y baja con el balanceo), un junco que pasa, otro indiamán fondeado y gaviotas; un gato del barco que pasea
//     por la regala. Suelo y 150 (los pies entre y 140 y 172).
//   'niebla': LA LANCHA EN LA NIEBLA ESPESA: mar gris con mar de fondo (crestas largas que llegan bajo la niebla) y brillos
//     pálidos bajo el sol tapado; islas que se adivinan (la grande a la izquierda con pinos y una torrecilla de vigía, la
//     lejana a la derecha y un islote); el sol como un disco pálido con halo y rayos que atraviesan la niebla; la niebla
//     tramada con relieve (luz arriba de cada banco, sombra debajo) en dos capas detrás y dos delante, a dos velocidades;
//     un junco fantasma a lo lejos (x ≈ 96, se borra cuando salen los de o.juncos), gaviotas pálidas, una tabla que flota
//     con una gaviota posada (x 238–252, y ≈ 162), una boya de bambú con su trapo (x ≈ 18, y 140–156) y algas.
//     o.estela [x, agua, dir] (opcional): la estela larga en V de una barca. o.juncos 0–1: TRES JUNCOS de
//     velas rojas salen de la niebla uno tras otro, se acercan y la rodean (a la izquierda, a la derecha y al fondo),
//     cada vez más nítidos. o.sombra 0–1: la silueta del Marquis, borrosa, a lo lejos (con 0 ya no está). La lancha la
//     pinta la escena (c_lancha) en x ≈ 160, agua 140.
// Devuelve { encuadre, camara, suelo, agua, horizonte, libre, …lo de cada vista (barco, macao, juncos…) }.
// barcoInglesDelante(R, t, o): lo que va DELANTE de los personajes: en la cubierta ('cerca'), una aduja de cabo abajo a
// la izquierda (x 0–34) y la guirnalda de balas con un balde abajo a la derecha (x 284–320); en la niebla, jirones bajos
// de niebla tramada con relieve que pasan por delante (y ≥ 150: tapan el casco de la lancha, nunca las caras). En la general, nada.
export function barcoIngles(R, t, o = {}) {
  if (o.encuadre === 'niebla') return f_biNiebla(R, t, o);
  if (o.camara === 'cerca') return f_biCubierta(R, t, o);
  return f_biFondeado(R, t, o);
}
const V_INGLES = { fondeado: { general: { col: ['#9ac8d8', '#2a7a8a'], geo: { suelo: 180, agua: 130, libre: [20, 200] } }, cerca: { col: ['#9ac8d8', '#4a3a2a'], geo: { suelo: 150, libre: [40, 260] } } },
  niebla: { general: { col: ['#c8d4d4', '#6a7a7a'], geo: { suelo: 180, agua: 140, libre: [40, 260] } } } };
export function barcoInglesDelante(R, t, o = {}) {
  if (o.encuadre === 'niebla') { t_nieblaTramada(R, t + 200, 150, 180, 11, 17, (y) => f_biCl((y - 150) / 30 * 0.55 - 0.1), (y) => f_biCl((y - 158) / 22 * 0.35)); return; }
  if (o.camara === 'cerca' && o.encuadre !== 'niebla') f_biCubiertaDelante(R, t);
}
// c_lancha(R, x, agua, t, o): LA LANCHA DE REMOS DEL MARQUIS, de costado, con el centro de la flotación en (x, agua): a
// o.escala 1 mide 110 px de eslora (de x − 55 a x + 55) y la regala queda 11 px sobre el agua (16 en la proa). Casco de
// tingladillo barnizado (tracas con su luz y su sombra), la traca blanca, la regala oscura, los toletes, el timón con su
// caña, la roda, el asta de popa con su enseña roja que ondea y la sombra y la espuma en el agua. o.bancadas (1–8, 7 por
// omisión) a 12 px; o.remeros (0–bancadas, por omisión todas): MARINEROS SENTADOS (marineroBritCS, o el que diga
// o.marinero) que miran a popa, con el remo de cada uno: o.remos 0–1 (1: bogan a compás, la pala entra con su
// salpicadura, empuja, sale y gotea; 0: palas quietas en el agua). o.oficial: un chibi de pie en la popa (true:
// glasspooleCS, o la definición que se pase); normalmente lo pinta la escena entre las capas. o.dir (1: proa a la
// derecha), o.cabecea (true por omisión), o.marcha 0–1 (la ola de proa y la estela; por omisión 0,6 si bogan), o.farol
// (un farol encendido en la proa, para la niebla), o.k (semilla). o.capa 'todo' (por omisión) | 'fondo' (el interior,
// los remeros y el oficial: la escena pinta después sus chibis en r.popa o r.asientos) | 'frente' (el costado de este
// lado, la regala, los remos y la espuma: se pinta DESPUÉS de los chibis de la escena). A escala < 0,75 los marineros
// son figuritas de 8–10 px (lancha lejana). Devuelve { asientos: [[x, suelo]…] (un chibi sentado, con los pies ahí: la
// cabeza y los hombros asoman sobre la regala), popa: [x, suelo] (de pie, tapado hasta las rodillas), proa: [x, y],
// regala (y), eslora, dir, escala, fase (0–1 del remo) }.
export function c_lancha(R, x, agua, t, o = {}) {
  const c = F_BC, s = o.escala ?? 1, d = (o.dir ?? 1) < 0 ? -1 : 1, capa = o.capa ?? 'todo', k = o.k ?? 0;
  const nB = Math.max(1, Math.min(8, Math.round(o.bancadas ?? 7))), nR = Math.max(0, Math.min(nB, Math.round(o.remeros ?? nB))), remos = f_biCl(o.remos ?? (nR > 0 ? 1 : 0));
  const yw = Math.round(agua + (o.cabecea === false ? 0 : Math.sin(t * 1.7 + k + x * 0.05) * 0.9)), marcha = f_biCl(o.marcha ?? (remos > 0 ? 0.6 : 0));
  const X = (U) => x + U * d * s, Y = (V) => yw + V * s;
  const top = (U) => -11 - 5 * Math.max(0, U / 55) ** 3 - 2 * Math.max(0, -U / 55) ** 3;
  const proa = (V) => 47 + 8 * Math.min(1, Math.max(0, -V) / 16), popa = (V) => -55 + 3 * (1 - Math.min(1, Math.max(0, -V) / 13));
  const regala = Math.round(Y(-11)), mini = s < 0.75;
  const bU = Array.from({ length: nB }, (_, i) => (nB === 1 ? 0 : 38 - i * Math.min(12, 76 / (nB - 1))));
  const fase = ((t * 0.42 * (0.5 + remos * 0.5)) % 1 + 1) % 1;
  const sueloSent = regala + Math.round(8 * Math.min(1, s)), sueloPie = regala + Math.round(2 * Math.min(1, s));
  const dib = (cp) => capa === 'todo' || capa === cp;
  // el remo de una bancada: la pala barre (en el agua al bogar, en el aire al volver), el guion pasa junto al remero
  const remo = (U) => { let off, vb; if (remos <= 0) { off = -13; vb = 3; } else if (fase < 0.55) { const q = fase / 0.55, e = q * q * (3 - 2 * q); off = (11 - 22 * e) * remos; vb = 6; } else { const q = (fase - 0.55) / 0.45; off = (-11 + 22 * q) * remos; vb = 6 - 6 * Math.sin(q * Math.PI) * remos; } return [U - 4 + off, vb, U - 4 - off * 0.3, top(U) - 4]; };
  if (dib('fondo')) {
    // la sombra del casco en el agua
    for (let yy = yw + 1; yy <= yw + 3; yy++) for (let xx = Math.round(Math.min(X(-52), X(50))); xx <= Math.round(Math.max(X(-52), X(50))); xx++) R.pset(xx, yy, f_biMez(R.pget(xx, yy), hex('#0e2a34'), 0.38 - (yy - yw) * 0.09));
    // el interior: la tapa de regala del otro costado y las tablas de dentro, con las bancadas
    for (let U = -54; U <= 54; U += 0.5 / s) { const xx = Math.round(X(U)), yt = Math.round(Y(top(U) - 2.2)); R.pset(xx, yt, c.regala); R.pset(xx, yt + 1, c.tablaS); R.pset(xx, yt + 2, f_biMez(c.tablaS, c.negro1, 0.4)); }
    for (const U of bU) { const p = X(U); R.linea(Math.round(p - 3 * s), Math.round(Y(top(U)) - 1), Math.round(p + 3 * s), Math.round(Y(top(U)) - 1), c.tablaL); }
    // el asta de popa con su enseña roja (ondea hacia popa)
    { const ax = Math.round(X(-53)), ay = Math.round(Y(top(-53))), H = Math.round(14 * s); R.linea(ax, ay, ax, ay - H, c.regala);
      const W = Math.max(4, Math.round(9 * s)), F = Math.max(3, Math.round(6 * s));
      for (let i = 1; i <= W; i++) { const f = i / W, oy = Math.round(Math.sin(i * 0.7 - t * 6) * f * 1.2); for (let j = 0; j < F; j++) { let col = c.rojo; if (i <= W * 0.45 && j < F * 0.5) col = (j === Math.floor(F * 0.25) || i === Math.ceil(W * 0.22)) ? c.blanco : c.azul; R.pset(ax - i * d, ay - H + j + oy, col); } } }
    // los remeros, sentados mirando a popa, que se echan atrás al bogar
    const def = o.marinero ?? (CS.marineroBritCS || ELENCO_CHIBI.marineroBritCS);
    for (let i = 0; i < nR; i++) { const U = bU[i], ech = remos > 0 ? Math.round((fase < 0.55 ? -1 + 2 * (fase / 0.55) : 1 - 2 * ((fase - 0.55) / 0.45)) * 1.2 * remos) : 0, xr = Math.round(X(U)) + ech * d;
      if (mini || !def) f_biFigurita(R, xr, regala + 1, s, -d, i); else R.actor(def, xr, sueloSent, t, { dir: -d, quieto: true }); }
    if (o.oficial) { const xo = Math.round(X(-45)); if (mini) f_biFigurita(R, xo, regala + 1, s * 1.2, d, 9); else R.actor(o.oficial === true ? (CS.glasspooleCS || ELENCO_CHIBI.glasspooleCS) : o.oficial, xo, sueloPie, t, { dir: d, quieto: true }); }
  }
  if (dib('frente')) {
    // el costado: tingladillo barnizado, la traca blanca y la regala
    const xa = Math.floor(Math.min(X(-56), X(56))), xb = Math.ceil(Math.max(X(-56), X(56))), ya = Math.floor(Y(-18)), yb = yw + 1;
    for (let sy = ya; sy <= yb; sy++) for (let sx = xa; sx <= xb; sx++) { const U = (sx + 0.5 - x) / s * d, V = (sy + 0.5 - yw) / s;
      if (V > 0.9 || U > proa(V) || U < popa(V)) continue; const tp = top(U); if (V < tp) continue; const dd = V - tp; let col;
      if (dd < 1.3) col = dd < 0.6 ? c.regalaL : c.negro1; else if (dd < 3.4) col = dd < 2 ? c.blanco : f_biMez(c.blanco, c.hamacaS, 0.5);
      else { const tr = (dd - 3.4) / 2.2, f = tr - Math.floor(tr); col = f < 0.3 ? hex('#c89058') : f > 0.72 ? hex('#7a5230') : hex('#a8743e'); if (V > -1.4) col = hex('#5a3a22'); if (U > 40 && f >= 0.3 && f <= 0.72) col = hex('#b4804a'); }
      R.pset(sx, sy, col); }
    // la roda que asoma y el timón con su caña
    { const p = [X(54), Y(top(54) - 2)]; R.linea(p[0], p[1], X(proa(-16)), Y(-14), c.negro1); }
    { const rx = X(-56), r0 = Y(top(-56)), r1 = Y(2); for (let i = 0; i < Math.max(1, Math.round(3 * s)); i++) R.linea(Math.round(rx - i * d), Math.round(r0), Math.round(rx - i * d), Math.round(r1), i === 0 ? c.regala : c.negro1);
      R.linea(Math.round(rx), Math.round(r0 - 1), Math.round(X(-47)), Math.round(Y(top(-47) - 3)), c.regalaL); }
    // los toletes y los remos de este costado, con la salpicadura y el goteo
    for (let i = 0; i < nR; i++) { const U = bU[i], [ub, vb, uh, vh] = remo(U), tx = Math.round(X(U - 4)), ty = Math.round(Y(top(U - 4)));
      R.pset(tx, ty - 1, c.negro1); R.pset(tx + d, ty - 1, c.negro1);
      const bx = Math.round(X(ub)), by = Math.round(Y(vb)), hx = Math.round(X(uh)), hy = Math.round(Y(vh));
      const remoC = hex('#f0e6c8'), remoS = hex('#7a5a36'), metida = remos <= 0 || fase < 0.55, bl = Math.max(2, Math.round(5 * s));
      R.linea(hx, hy, tx, ty - 1, remoC); R.linea(tx, ty - 1, bx, by - bl, remoC); R.linea(tx + d, ty, bx + d, by - bl + 1, remoS);
      for (let j = 0; j < bl; j++) { const yy = by - bl + j + 1; if (metida && yy > by - 2) { R.pset(bx, yy, f_biMez(R.pget(bx, yy), c.lonaL, 0.35)); continue; } R.pset(bx, yy, c.lonaL); R.pset(bx + d, yy, c.lonaS); }
      if (metida) for (let j = -2; j <= 3; j++) if ((j + Math.floor(t * 6) + i) % 3) R.pset(bx + j, by - 1 + (Math.abs(j) > 1 ? 1 : 0), c.espuma);
      if (!mini || s >= 0.5) R.pset(hx, hy, c.piel);
      if (remos > 0 && fase < 0.12) { for (let j = 0; j < 5; j++) R.pset(bx - 2 + j + Math.round(h(i, j, Math.floor(t * 8)) * 2 - 1), by - 2 - Math.round(h(j, i, Math.floor(t * 8)) * 4 * (1 - fase / 0.12)), c.espuma); }
      if (remos > 0 && fase > 0.55 && fase < 0.75) { const g = (fase - 0.55) / 0.2; R.pset(bx, by + Math.round(g * 5), c.espuma); }
      }
    // la espuma que lame la flotación, la ola de proa y la estela
    for (let U = -50; U <= 48; U += 3) if (h(Math.floor(U), Math.floor(t * 4), 620 + k) > 0.55) R.pset(Math.round(X(U)), yw + 1, c.espuma);
    if (marcha > 0) { for (let j = 0; j < 6; j++) { const u = j / 6, bx = Math.round(X(50 - u * 8)), by = yw + 1 + Math.round(u * 2); if ((j + Math.floor(t * 6)) % 3) R.pset(bx, by, c.espuma); }
      for (let j = 0; j < 30 * marcha; j++) { const u = j / 30, ex = X(-56 - j * 1.4), ey = yw + 1 + Math.round(u * 5); if (((j + Math.floor(t * 5)) % 4) !== 0) { R.pset(Math.round(ex), ey, c.espuma); R.pset(Math.round(ex), ey - Math.round(u * 6) + 1, f_biMez(c.espuma, R.pget(Math.round(ex), ey), 0.4)); } } }
    // el farol de proa (para la niebla)
    if (o.farol) { const fx = Math.round(X(50)), fy = Math.round(Y(top(50) - 7)), fl = 0.85 + Math.sin(t * 9) * 0.08 + Math.sin(t * 23) * 0.05;
      R.disco(fx, fy, 12, (XX, YY, r) => (f_biBay(XX, YY) < (1 - r) * 0.55 * fl ? f_biMez(R.pget(XX, YY), hex('#ffd890'), 0.35) : R.pget(XX, YY)));
      R.linea(fx, fy + 3, fx, Math.round(Y(top(50))), c.negro1); R.rect(fx - 1, fy - 1, fx + 1, fy + 2, c.oro); R.pset(fx, fy, hex('#fff0b0')); R.pset(fx, fy + 1, hex('#ffd060')); R.pset(fx, fy - 2, c.negro1); }
  }
  return { asientos: bU.map((U) => [Math.round(X(U)), sueloSent]), popa: [Math.round(X(-45)), sueloPie], proa: [Math.round(X(55)), Math.round(Y(-16))], regala, eslora: Math.round(110 * s), dir: d, escala: s, fase };
}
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
// residencia(R, t, o): EL YAMEN DEL VIRREY en Cantón, abril de 1810, de día. Devuelve la geometría del encuadre
// ({ encuadre, camara, suelo, libre, … }, ver abajo). o.encuadre:
//   'patio' (por omisión): cámara 'general': EL PATIO DE PIEDRA mirando a LA PUERTA: el pabellón de la puerta con su
//     tejado de teja verde gris (cumbrera con remates, la perla dorada, esquinas levantadas, palomas que picotean), las
//     ménsulas y la viga pintada de azul y verde con oro, la tablilla sin letras, cuatro columnas rojas, celosías, la
//     PUERTA ROJA de dos hojas con clavos dorados y aldabas de león (x 130–190, y 82–128, sobre un umbral alto), la
//     plataforma con tres escalones (de y 128 a 140), los dos LEONES de piedra en su pedestal (x 106 y 214, el macho con
//     la bola), dos galerías laterales con columnas rojas, celosías y faroles, el baniano detrás del muro a la izquierda,
//     los montes en la bruma y la pagoda lejana; el enlosado en perspectiva con el camino central, musgo en las juntas y
//     la sombra del pabellón; la tinaja de bronce contra incendios a la derecha (x 292) y el incensario de bronce
//     humeante delante a la izquierda (x 30). Vida: nubes de tres tonos a tres velocidades, pájaros, faroles que se mecen
//     y parpadean, un criado que barre en la galería izquierda, otro que pasa con una bandeja por la derecha, gorriones
//     que picotean en las losas, las palomas del tejado, hojas que caen, el humo del incienso y el agua de la tinaja.
//     o.abre 0–1: LAS HOJAS SE ABREN HACIA DENTRO (giran en perspectiva sobre sus goznes) y por el hueco se ve la calle a
//     contraluz (el muro pantalla de enfrente, gente que pasa, todo quemado de luz); el haz de luz baja por los escalones
//     y se abre sobre el enlosado, con motas de polvo, y un resplandor rodea el marco. Suelo 154; libre 30–270.
//     Cámara 'cerca': DESDE DENTRO DEL ZAGUÁN, MIRANDO A LA PUERTA ABIERTA A CONTRALUZ (otra composición): el gran hueco
//     (x 96–224, y 36–150) quemado de luz con la calle (muro pantalla, árboles, nubes, transeúntes, un porteador), el
//     umbral alto oscuro (y 142–150), las hojas abiertas hacia nosotros con sus travesaños y clavos (o.abre, por omisión
//     1), las vigas oscuras del techo, el bastidor de lanzas con borlas a la izquierda, el tambor en su soporte a la
//     derecha, dos faroles, las columnas oscuras en primer plano y el haz de luz que entra por el suelo con sus rayos y
//     sus motas. Suelo 160.
//   'salon': EL SALÓN DE AUDIENCIAS. Cámara 'general': el techo de casetones, la viga pintada, cuatro columnas rojas,
//     las celosías con la luz que entra en haces y motas, el BIOMBO pintado (mar, montes, sol rojo y grullas) detrás del
//     ESTRADO (x 112–208: su tapa y_suelo 132–140, frente lacado con oro, dos escalones en x 144–176), el sillón alto,
//     los dos abanicos ceremoniales, LA MESA DEL VIRREY con su paño de seda amarilla (x 134–186, tablero y 122): el bote
//     de las varillas de orden, el pincel en su soporte, la piedra de tinta, la caja de sellos y el rollo; el suelo de
//     losas oscuras pulidas con reflejos y la alfombra roja hasta los escalones; dos incensarios trípode humeantes, dos
//     faroles de palacio, la jaula con el pájaro que salta (izquierda), una mesita con un jarrón y el bastidor de
//     alabardas (derecha). Suelo 154.
//     Cámara 'cerca': LA MESA DE LA FIRMA DE CERCA (otra composición): el biombo grande detrás, la celosía con luz a la
//     izquierda, el candelero a la derecha, y LA MESA de palo rosa (x 64–256, tablero y 138–152) con EL DOCUMENTO de
//     papel de arroz (columnas de trazos de pincel, sin caracteres), la piedra de tinta con su brillo, la barra de tinta,
//     el pincel en su apoyo de jade, el bote de pinceles, la caja de bermellón, EL SELLO de jade con su león, la taza de
//     té humeante y el candil. o.sellos 0–1: los CUATRO SELLOS ROJOS aparecen uno a uno sobre el documento (cada uno
//     con su golpe: grande, se asienta y deja un cerco); o.selloEnMesa (true) deja el sello de jade sobre la mesa (false
//     si la escena lo lleva en la mano). Suelo 164.
// residenciaDelante(R, t, o): lo que va DELANTE de los personajes, con las mismas o.encuadre y o.camara (la escena lo
//   llama DESPUÉS de los actores; residencia() ya lo pinta, así que sin él el decorado está completo): patio general, el
//   incensario de bronce con su humo (x 14–46, abajo); patio cerca, las dos columnas oscuras del zaguán (x 0–13 y
//   307–319); salón general, la mesa del virrey con su paño y sus cosas (tapa al que está detrás: asoman cabeza y
//   hombros); salón cerca, la mesa de la firma con el documento y los sellos (o.sellos).
export function residencia(R, t, o = {}) {
  const enc = o.encuadre === 'salon' ? 'salon' : 'patio', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  const g = enc === 'patio' ? (cam === 'general' ? h_rPatio(R, t, o) : h_rZaguan(R, t, o)) : (cam === 'general' ? h_rSalon(R, t, o) : h_rMesaCerca(R, t, o));
  return { encuadre: enc, camara: cam, ...g };
}
const V_RESID = { patio: { general: { col: ['#c8b8a0', '#8a8a88'], geo: { suelo: 154, puerta: [130, 190], libre: [30, 270] } }, cerca: { col: ['#f0d8a0', '#6a3a2a'], geo: { suelo: 160, libre: [40, 260] } } },
  salon: { general: { col: ['#6a2a2a', '#3a2418'], geo: { suelo: 154, estrado: 140, libre: [40, 260] } }, cerca: { col: ['#8a3a2a', '#3a2418'], geo: { suelo: 164, libre: [40, 260] } } } };
export function residenciaDelante(R, t, o = {}) {
  const enc = o.encuadre === 'salon' ? 'salon' : 'patio', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  if (enc === 'patio' && cam === 'general') h_rIncensario(R, 30, 177, t, 1.4, 3);
  else if (enc === 'patio') h_rColumnasZaguan(R);
  else if (cam === 'general') h_rMesaVirrey(R, t);
  else h_rMesaSellos(R, t, o);
}
// ── I · Después: Fujian y Cantón ───────────────────────────────────────────────────────────────────────────────
// despues(R, t, o): LA VIDA EN TIERRA. Pinta los 320×180 en cada fotograma (lo fijo, en búferes de R.nuevo()) y devuelve
// { encuadre, camara, suelo, libre, … } con la geometría de cada vista. o.encuadre:
//   'casa' (por omisión): UNA CASA TRANQUILA EN FUJIAN hacia 1815; o.hora 'dia' (por omisión) | 'atardecer' (cielo
//     naranja y malva, el sol bajo sobre el mar con su reguero de brillos, los muros entibiados, el farol encendido).
//     Cámara 'general': EL PATIO. A la izquierda la casa (tejado curvo de teja gris con la cumbrera en cola de golondrina,
//     columnas rojas, ventana de celosía, la puerta abierta con la lámpara dentro, el humo de la cocina) sobre su
//     plataforma de piedra con escalón; al fondo el muro encalado con su albardilla de teja, manchas de humedad y zócalo
//     de piedra, y en él una PUERTA REDONDA (de luna) por la que se ven la playa, una barca varada y el mar; por encima
//     del muro, el mar con juncos que pasan, las islas y una pagoda lejana; a la derecha un ficus grande (copa que se
//     mueve, raíces aéreas) con una jaula de pájaro colgada (el pájaro salta); un pozo con su torno y su cubo; macetas
//     (un kumquat en una maceta azul y blanca, orquídeas); losas con musgo; dos gallinas que picotean, un gato en el
//     muro que mueve la cola, mariposas, gaviotas, nubes de tres tonos a tres velocidades. Suelo 154.
//     Cámara 'cerca': LA PUERTA DE LA CASA CON EL MAR DETRÁS. A la izquierda la fachada de cerca (alero de teja con sus
//     canecillos, la puerta abierta con marco oscuro, tiras rojas a los lados con trazos dorados, el interior en penumbra
//     con su mesa y su lámpara, la ventana de celosía, el farol colgado que se mece, un perro que duerme junto a la
//     puerta); a la derecha la terraza con su pretil de ladrillo y macetas, una mesita de té con la tetera humeante, y por
//     encima del pretil la ladera, la aldea de pescadores con su humo, la playa con las barcas, el mar con un junco que
//     navega y un sampán, las islas y el cielo. Suelo 160 (la puerta, en x 42–74).
//   'juego': LA CASA DE JUEGO DE CANTÓN hacia 1835, de noche, por dentro (sin números ni letras en fichas ni cartas).
//     Cámara 'general': techo de vigas, la viga de los faroles (que se mecen y dan luz), columnas rojas; al fondo a la
//     izquierda una ventana de celosía con la noche y faroles lejanos, y una mesa de fan-tan con jugadores pequeños que
//     se mueven; en el centro, el biombo lacado con nubes doradas y LA MESA ELEVADA DE CONTAR (tarima de dos escalones,
//     mostrador con ábaco, bandejas de fichas, balanza, cofre y lámpara); a la derecha el altar del dios de la riqueza
//     (velas que parpadean, incienso que humea, naranjas) con un fiel pequeño que se inclina; el suelo de tablones
//     encerados con la alfombra roja hasta la mesa, una escupidera de latón y un gato; humo que flota. Las dos mesas de
//     juego del primer término las pinta despuesDelante (por delante de los jugadores). Suelo 156.
//     Cámara 'cerca': LA MESA DEL FONDO de cerca: detrás, el biombo de tres hojas con una gran moneda de agujero cuadrado
//     y nubes doradas, la ventana con la luna, los estantes con cajas lacadas y tarros, dos faroles; la mitad de atrás
//     del mostrador (con un libro de cuentas y una caja). La mitad de delante, con el ábaco, las pilas de fichas, la
//     balanza, la tetera y la lámpara, la pinta despuesDelante. Suelo 158 (quien cuenta, detrás del mostrador: asoman cabeza y hombros).
//   'calle': UNA CALLE DE CANTÓN DE NOCHE (solo cámara 'general'): cielo nocturno tramado con estrellas que titilan,
//     luna creciente y nubes oscuras; una pagoda y tejados lejanos; la tienda de faroles (decenas de faroles de colores y
//     el farolero que pinta uno), LA FACHADA DE LA CASA DE JUEGO (tejado curvo con remates, ventanas de papel con sombras
//     que se mueven, rótulos negros con bordes dorados y solo barras, la puerta abierta con la luz y los jugadores
//     dentro, dos faroles grandes), un callejón con gente pequeña que cruza al fondo y ropa tendida, el puesto de fideos
//     (olla humeante, cocinero que remueve, taburetes); el empedrado mojado con los reflejos de los faroles que tiemblan,
//     polillas. Suelo 152.
// o.camara 'general' (por omisión) | 'cerca'; o.fichas 0–1 (juego 'cerca': lo que crecen las pilas de fichas al
// contar; por omisión 0,5).
export function despues(R, t, o = {}) {
  const enc = i_DESPUES[o.encuadre] ? o.encuadre : 'casa', cam = i_DESPUES[enc][o.camara] ? o.camara : 'general';
  return { encuadre: enc, camara: cam, ...i_DESPUES[enc][cam][0](R, t, o) };
}
const V_DESPUES = { casa: { general: { col: ['#c8d8c8', '#8a7a6a'], geo: { suelo: 154, libre: [30, 260] } }, cerca: { col: ['#c8d8c8', '#6a4a3a'], geo: { suelo: 160, libre: [40, 260] } } },
  juego: { general: { col: ['#6a3a2a', '#2a1e14'], geo: { suelo: 156, libre: [40, 260] } }, cerca: { col: ['#7a4a2a', '#2a1e14'], geo: { suelo: 164, libre: [40, 260] } } },
  calle: { general: { col: ['#141a36', '#5a3a2a'], geo: { suelo: 152, libre: [30, 270] } } } };
// despuesDelante(R, t, o): lo que va POR DELANTE de los personajes, con las mismas o.encuadre / o.camara / o.hora; la
// escena lo llama después de los actores. Casa 'general': la tinaja de agua con hojas de loto en la esquina de abajo a
// la izquierda (x 0–34, y 150–180). Casa 'cerca': dos cañas de bambú con sus hojas al viento en el borde derecho
// (x 294–320, y 50–180). Juego 'general': las dos mesas de juego (A, fan-tan, x 46–114; B, dados, x 206–274; tapete
// y 146–152, faldón 152–157, patas hasta 166) con monedas, cuenco, fichas de madera, cubilete, dados, taza humeante y
// vela. Juego 'cerca': la mitad de delante del mostrador (y 153–180, x 56–264) con el ábaco (sus cuentas se mueven), las
// pilas de fichas (o.fichas), la balanza que oscila, la tetera y la lámpara. Calle: un poste con farol en el borde
// izquierdo (x 2–20, y 70–180).
export function despuesDelante(R, t, o = {}) {
  const enc = i_DESPUES[o.encuadre] ? o.encuadre : 'casa', cam = i_DESPUES[enc][o.camara] ? o.camara : 'general';
  i_DESPUES[enc][cam][1](R, t, o);
}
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
//     estampa a 0,5 y sube: deja LA MARCA roja cuadrada con su greca blanca, un punto en medio, sin letras, en (x, y)); o.alto (px sobre el
//     suelo, para llevarlo pegado a la mano: o.pegado true no deja marca nueva). Devuelve { mango: [x, y] }.
//   'pase': un papel de arroz con trazos de pincel en columnas (sin caracteres legibles) y el sello rojo; 16 × 20 px;
//     o.sellado 0–1 (1 por omisión: el sello entero; 0 sin sello; en medio, la tinta roja a medio prender, a motas).
//     Devuelve { sello: [x, y] } (el centro del sello).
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
// o.escala vale para todos: el abanico, el catalejo y la moneda se dibujan a esa escala; el sello y el pase, a más o
// menos de 1, se dibujan a ese tamaño con más detalle (vetas del jade y el león tallado; fibras, barbas del papel, la
// esquina doblada y los trazos de pincel); los demás (persiana, ábaco, veleta, gallina, jaula, té), por encima de 1, se
// pintan a 1 y se agrandan píxel a píxel con su sombra (por debajo de 1 se quedan a 1: no se pueden achicar sin perder el
// dibujo). Los puntos que devuelven salen ya a la escala.
export function c_gagCS(R, x, y, t, o = {}) {
  const e = o.escala ?? 1, tipo = o.tipo ?? 'moneda', X = Math.round(x), Y = Math.round(y);
  if (e > 1 && !o.p_aUno && P_GAG_COPIA.has(tipo)) return p_gagEscala(R, x, y, t, o, e);
  if (e !== 1 && e > 0 && (tipo === 'sello' || tipo === 'pase')) return p_gagFino(R, X, Y, t, o, e, tipo);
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
    // la marca (6 × 6): el cuadro rojo con un punto blanco de 2 × 2 en medio y las cuatro esquinas de dentro en bermellón
    // claro, una greca simétrica (18/12/2026: el trazo de antes se leía como una «h»)
    if (marca) { for (let j = -3; j <= 2; j++) for (let i = -3; i <= 2; i++) { const b = i === -3 || i === 2 || j === -3 || j === 2, g = (i === -1 || i === 0) && (j === -1 || j === 0), q = (i === -2 || i === 1) && (j === -2 || j === 1);
      R.pset(X + i, Y - 1 + j, b ? roj[1] : g ? k('#f4ead8') : q ? roj[2] : roj[1]); } }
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
    const sel = j_01(o.sellado ?? 1);
    if (sel > 0) for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) if (sel >= 1 || h(X - 7 + i, Y - 6 + j, 21) < sel) R.pset(X - 7 + i, Y - 6 + j, (i === 1 && j > 0 && j < 3) || (j === 1 && i === 2) ? papel[2] : roj[1]);
    return { sello: [X - 5, Y - 4] };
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
  // o.zarpa 0–1 (si se pasa): la flota zarpa: avanza hacia la derecha (más deprisa cuanto más cerca, por la perspectiva)
  // y las velas, a medio izar al principio, suben y se hinchan; z null deja la flota al pairo, con las velas llenas
  const z = o.zarpa == null ? null : Math.min(1, Math.max(0, o.zarpa)), ze = z == null ? 0 : z * z * (3 - 2 * z);
  // en el horizonte, decenas de velas rojas diminutas (y dos barcos imperiales que viran para no acercarse); ninguna
  // detrás de la toldilla (x 84–166): ahí queda el aire alrededor de ella
  for (let k = 0; k < 34; k++) { const x = ((h(k, 1, 951) * 360 + t * (0.5 + h(k, 2, 951) * 0.6) + ze * 14) % 360) - 20, y = HOR + Math.round(h(k, 3, 951) * 7), s = y > HOR + 4 ? 2 : 1;
    if (x < 46 || (x > 84 && x < 166) || (x > 220 && x < 300 && y < HOR + 3)) continue; b_velita(R, x, y, s, t, k, C.velaRoja, vel, 0.5 - (y - HOR) * 0.05); }
  if (o.imperiales !== false) for (let i = 0; i < 2; i++) { const vira = Math.min(1, Math.max(0, (t - 1.2 - i * 0.8) / 2)), x = 250 + i * 24 + vira * 6;
    c_barcoImperial(R, x, HOR + 2, t, { escala: 0.12, dir: vira > 0.5 ? 1 : -1, lejos: 0.6, luz }); }
  // a media distancia y cerca, los juncos de la flota con sus velas rojas de listones, sus estelas y sus botes: todos a
  // la derecha de la toldilla (el casco empieza en x ≥ 160) menos uno pequeño entre el asta y ella, para que nada
  // compita con su figura en x 90–160, y 70–132
  const flota = [[176, 77, 0.13], [240, 78, 0.15], [74, 80, 0.13], [300, 81, 0.17], [206, 84, 0.19], [272, 88, 0.21], [222, 94, 0.25], [300, 99, 0.28], [196, 104, 0.33], [250, 109, 0.4], [304, 116, 0.5]];
  const botes = [[78, 103, -1], [232, 101, 1], [176, 112, 1]];
  let bi = 0;
  for (let k = 0; k < flota.length; k++) { const [bx, ag, s] = flota[k], x = bx + t * (0.4 + s) + Math.sin(t * 0.3 + k) * 2 + ze * 70 * s, cab = Math.sin(t * 1.2 + k * 1.7) * s * 2;
    while (bi < botes.length && botes[bi][1] < ag) { const [x0, y0, d] = botes[bi]; b_bote(R, x0 + t * 3 * d, y0, t, d, bi, tn, vel, 0.25); bi++; }
    const oz = z == null ? {} : { pliega: 0.6 * (1 - ze) * (0.8 + 0.2 * h(k, 4, 951)), estela: 0.3 + 0.7 * ze, inclina: -0.05 * ze * (0.6 + 0.4 * Math.sin(t * 0.8 + k)) };
    const r = c_junco(R, x, ag + cab, t, { escala: s, dir: 1, bandera: 'roja', lejos: Math.max(0, 0.5 - s), luz, estela: true, reflejo: true, cabecea: true, faroles: hora === 'noche', ...oz });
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
  // LA PARED DEL ESTUDIO (tranquila, para no competir con la maqueta): arriba, el yeso cálido con la textura de la llana,
  // manchas, una mancha de humedad en anillo y grietas finas; la cornisa del techo con sus dentículos; una moldura de
  // cuadros (y 56–59); abajo, el ARRIMADERO de paneles de madera lacada en celadón apagado (y 60–103) con montantes cada
  // 40 px, cuarterones en relieve con su bisel y la veta; el rollo con un bambú de tinta (x 70–92, y 15–54) y el mapa de la
  // costa colgado a la derecha (x 290–318, y 45–99, por debajo de la zona de Atom); dos apliques que bañan la pared en V
  // con la sombra de su brazo, y la sombra del rollo, del mapa, del cuadro y de la balda
  const sombra = (x0, y0, x1, y1, k) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (x >= 0 && x < 320 && B_BAYER[(y & 3) * 4 + (x & 3)] < 11) R.pset(x, y, b_mez(R.pget(x, y), negro, k)); };
  for (let y = 0; y < 60; y++) for (let x = 0; x < 320; x++) { const v = h(x >> 2, y >> 2, 1031), w = h(x >> 1, y >> 1, 1033), luz = Math.max(0, 1 - Math.hypot((x - 160) / 210, (y - 34) / 110));
    let c = b_mez(hex('#6e5e4e'), hex('#a8947a'), luz); c = b_mez(c, v < 0.3 ? hex('#5e4e40') : v > 0.75 ? hex('#c0ac90') : c, 0.12);
    if (w < 0.04) c = b_mez(c, hex('#4e4034'), 0.18); else if (w > 0.97) c = b_mez(c, hex('#d8c4a4'), 0.22);
    if ((x + y * 2 + Math.floor(h(x >> 3, y >> 3, 1034) * 9)) % 23 === 0) c = b_mez(c, hex('#d8c4a4'), 0.12);   // las pasadas de la llana
    R.pset(x, y, c); }
  // la mancha de humedad en anillo y las grietas finas (fuera de la barra del año y de la zona de Atom)
  for (let j = -10; j <= 10; j++) for (let i = -12; i <= 12; i++) { const d = Math.hypot(i / 12, j / 10); if (d < 1) R.pset(190 + i, 30 + j, b_mez(R.pget(190 + i, 30 + j), hex('#5a4a3a'), d > 0.8 ? 0.16 : 0.05)); }
  for (const [x0, y0, n, k] of [[182, 16, 16, 1038], [5, 24, 20, 1039], [274, 48, 9, 1040], [126, 18, 10, 1042]]) { let x = x0; for (let i = 0; i < n; i++) { const y = y0 + i; R.pset(x, y, b_mez(R.pget(x, y), hex('#3a2e24'), 0.45)); R.pset(x + 1, y, b_mez(R.pget(x + 1, y), hex('#d8c4a4'), 0.25)); const r = h(i, x0, k); x += r < 0.3 ? -1 : r > 0.7 ? 1 : 0; } }
  // la cornisa del techo, oscura y quieta
  R.rect(0, 0, 319, 2, hex('#3e3024')); R.rect(0, 3, 319, 3, hex('#7a6448')); for (let x = 1; x < 320; x += 6) { R.rect(x, 4, x + 2, 5, hex('#5a4836')); R.pset(x, 4, hex('#8a7456')); }
  // EL ARRIMADERO: cuarterones con bisel (luz arriba y a la izquierda, sombra abajo y a la derecha), veta ondulada
  // vertical en los cuarterones y montantes, horizontal en los peinazos, y dos nudos
  const P = [hex('#7c8a72'), hex('#5e6c58'), hex('#424e40'), hex('#2a3228')];
  for (let y = 60; y < 104; y++) for (let x = 0; x < 320; x++) { const px = x % 40, enPanel = px >= 5 && px <= 36 && y >= 65 && y <= 98, luz = Math.max(0, 1 - Math.hypot((x - 160) / 220, (y - 40) / 110));
    const g = Math.sin(x * 0.7 + Math.sin(y * 0.09 + (x >> 3)) * 2.4 + h(x, 7, 1035) * 5); let c = g > 0.82 ? P[2] : g < -0.9 ? P[0] : P[1];
    if (enPanel) { if (px === 5 || y === 65) c = P[0]; else if (px === 36 || y === 98) c = P[3]; else if (px === 6 || y === 66) c = b_mez(P[0], P[1], 0.5); else if (px === 35 || y === 97) c = P[2]; }
    else { if (y < 65 || y > 98) { const gh = Math.sin(y * 1.3 + Math.sin(x * 0.05) * 3 + h(3, y, 1036) * 4); c = gh > 0.75 ? P[2] : gh < -0.85 ? P[0] : P[1]; } if (px === 0) c = P[3]; else if (px === 1) c = P[0]; }
    if (y === 60) c = P[0]; else if (y === 103) c = P[3];
    R.pset(x, y, b_mez(c, hex('#ffe0a8'), luz * 0.18)); }
  for (const [x, y] of [[18, 80], [296, 86], [138, 74]]) { R.rect(x - 1, y - 2, x + 1, y + 2, P[2]); R.pset(x, y, P[3]); R.pset(x, y - 3, P[2]); R.pset(x, y + 3, P[2]); }
  // la moldura de los cuadros
  R.rect(0, 56, 319, 56, hex('#9a7a56')); R.rect(0, 57, 319, 58, hex('#6a4e34')); R.rect(0, 59, 319, 59, hex('#2e2218'));
  R.rect(0, 104, 319, 106, hex('#8a6a4a')); R.rect(0, 104, 319, 104, hex('#b8946a'));
  R.rect(0, 110, 319, 111, M[0]); b_tablas(R, 0, 112, 320, 150, [b_mez(M[1], M[0], 0.2), M[1], M[2]], 71, 6);
  for (let x = 0; x < 320; x += 40) { R.rect(x, 114, x + 1, 148, M[2]); }
  // la balda con sus libros, un jarrón y una maqueta pequeña, y su sombra
  sombra(10, 60, 72, 63, 0.3);
  R.rect(8, 56, 70, 58, M[1]); R.rect(8, 56, 70, 56, M[0]); R.rect(8, 59, 70, 59, negro); R.rect(12, 59, 14, 64, M[2]); R.rect(64, 59, 66, 64, M[2]);
  for (const [x, c, hh] of [[12, hex('#6a3a2a'), 14], [16, hex('#2a4a6a'), 12], [20, hex('#5a5a2a'), 15], [24, hex('#7a2a2a'), 13]]) { R.rect(x, 56 - hh, x + 3, 55, c); R.rect(x, 56 - hh, x + 3, 56 - hh, b_mez(c, hex('#ffffff'), 0.3)); R.linea(x + 1, 58 - hh, x + 1, 53, b_mez(c, hex('#ffffff'), 0.15)); R.pset(x + 2, 50, C.dorado); }
  R.disco(38, 51, 4, hex('#3a6a8a')); R.rect(36, 44, 40, 47, hex('#3a6a8a')); R.pset(36, 49, hex('#8ab4d0')); R.linea(35, 52, 41, 52, hex('#f0ece0'));
  R.linea(46, 54, 66, 54, M[2]); R.linea(48, 55, 64, 55, M[1]); R.linea(52, 54, 52, 42, M[2]); R.poligono([[53, 43], [60, 45], [60, 52], [53, 52]], C.velaRoja); R.linea(58, 54, 58, 46, M[2]); R.poligono([[59, 47], [64, 48], [64, 53], [59, 53]], C.velaRoja);
  // el rollo con el bambú de tinta, colgado de su clavo, con su sombra (x 72–96)
  { const X = (x) => x + 4;
  sombra(X(73), 21, X(93), 56, 0.28);
  R.linea(X(80), 15, X(71), 18, C.tinta); R.linea(X(80), 15, X(89), 18, C.tinta); R.pset(X(80), 15, C.dorado);
  R.rect(X(70), 18, X(90), 19, M[2]); R.rect(X(70), 18, X(90), 18, M[1]); R.pset(X(69), 18, negro); R.pset(X(91), 18, negro);
  R.rect(X(72), 20, X(88), 52, hex('#6a5a3a')); R.linea(X(72), 20, X(72), 52, hex('#8a7a52'));
  for (let y = 22; y < 51; y++) for (let x = X(74); x < X(87); x++) R.pset(x, y, b_mez(C.papelArroz, C.papelArrozS, (y - 22) / 60 + (h(x, y, 1037) < 0.08 ? 0.25 : 0)));
  for (const [bx, top] of [[78, 26], [82, 31]]) for (let y = top; y < 50; y++) R.pset(X(bx), y, (y - top) % 6 === 0 ? C.tinta : b_mez(C.tinta, C.papelArroz, 0.35));
  for (const [lx, ly, d] of [[79, 28, 1], [77, 33, -1], [83, 34, 1], [81, 40, -1], [79, 44, 1], [83, 46, 1]]) { R.pset(X(lx), ly, C.tinta); R.pset(X(lx + d), ly - 1, C.tinta); R.pset(X(lx + 2 * d), ly - 1, b_mez(C.tinta, C.papelArroz, 0.4)); R.pset(X(lx + 3 * d), ly - 2, b_mez(C.tinta, C.papelArroz, 0.6)); }
  R.rect(X(84), 47, X(85), 48, C.sello);
  R.rect(X(70), 52, X(90), 54, M[2]); R.rect(X(70), 52, X(90), 52, M[1]); R.rect(X(68), 53, X(69), 53, negro); R.rect(X(91), 53, X(92), 53, negro); }
  // el cuadro de olas, con su sombra
  sombra(229, 53, 270, 82, 0.3);
  R.rect(226, 50, 268, 80, M[2]); R.rect(228, 52, 266, 78, C.dorado); R.rect(230, 54, 264, 76, hex('#dce8e8'));
  for (let x = 230; x <= 264; x++) { const y = 66 + Math.round(Math.sin(x * 0.3) * 3); for (let yy = y; yy <= 76; yy++) R.pset(x, yy, yy === y ? hex('#ffffff') : yy > y + 5 ? hex('#2a6a8a') : hex('#3a7a9a')); }
  // EL MAPA DE LA COSTA colgado (sin letras): tierra ocre con montes de tinta, el mar lavado, islas, la ruta punteada
  // en rojo, una rosa de los vientos y el sello; varillas arriba y abajo, el cordón al clavo y su sombra
  sombra(293, 50, 319, 101, 0.3);
  R.linea(304, 45, 292, 48, C.tinta); R.linea(304, 45, 316, 48, C.tinta); R.pset(304, 45, C.dorado);
  R.rect(290, 48, 318, 49, M[2]); R.rect(290, 48, 318, 48, M[1]);
  for (let y = 50; y < 96; y++) for (let x = 292; x < 317; x++) { const costa = 300 + Math.sin(y * 0.28) * 3 + Math.sin(y * 0.11) * 2, n = h(x, y, 1043);
    let c = x < costa ? b_mez(hex('#c8b07a'), C.papelArroz, 0.35 + n * 0.2) : b_mez(hex('#8aa4a8'), C.papelArroz, 0.4 + n * 0.2);
    if (Math.abs(x - costa) < 0.8) c = C.tinta; R.pset(x, y, b_mez(c, C.papelArrozS, (y - 50) / 140)); }
  for (const [x, y] of [[294, 58], [297, 70], [294, 82], [296, 90]]) { R.pset(x, y, C.tinta); R.pset(x - 1, y + 1, C.tinta); R.pset(x + 1, y + 1, C.tinta); }
  for (const [x, y, r] of [[308, 62, 1.6], [312, 74, 1.2], [306, 84, 1.8], [313, 88, 1]]) { R.disco(x, y, r + 0.8, C.tinta); R.disco(x, y, r, hex('#c8b07a')); }
  for (let i = 0; i < 12; i++) { const u = i / 11, x = Math.round(303 + Math.sin(u * 5) * 4 + u * 6), y = Math.round(54 + u * 38); if (i % 2 === 0) R.pset(x, y, C.sello); }
  R.pset(312, 53, C.tinta); R.pset(312, 55, C.tinta); R.pset(311, 54, C.tinta); R.pset(313, 54, C.tinta); R.pset(312, 54, C.sello);
  R.rect(293, 91, 295, 93, C.sello);
  R.rect(290, 96, 318, 98, M[2]); R.rect(290, 96, 318, 96, M[1]); R.pset(289, 97, negro); R.pset(319, 97, negro);
  // dos apliques de latón: el baño de luz en V hacia arriba y hacia abajo, la sombra del brazo y de la tulipa en la pared
  for (const x of [106, 210]) { for (let j = -24; j <= 34; j++) { const w = 3 + Math.abs(j) * 0.55, a = 1 - Math.abs(j) / (j < 0 ? 24 : 34); if (30 + j < 6) continue;
      for (let i = -Math.ceil(w); i <= Math.ceil(w); i++) { const d = Math.abs(i) / w; if (d < 1) R.pset(x + i, 30 + j, b_mez(R.pget(x + i, 30 + j), hex('#ffe8b8'), (1 - d * d) * a * 0.45)); } }
    sombra(x + 1, 36, x + 4, 45, 0.35); sombra(x - 1, 29, x + 6, 38, 0.22);
    R.rect(x - 1, 34, x + 1, 40, C.dorado); R.rect(x - 3, 40, x + 3, 41, C.dorado); R.pset(x + 1, 35, hex('#8a6a2a')); R.poligono([[x - 4, 33], [x + 4, 33], [x + 2, 26], [x - 2, 26]], hex('#f8e8b8')); R.linea(x - 4, 33, x + 4, 33, C.dorado); R.pset(x, 29, hex('#ffffff')); }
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
  // el polvo que flota en el baño de luz de los dos apliques: motas que bajan despacio, se mecen y titilan
  for (const sx of [106, 210]) for (let i = 0; i < 9; i++) { const y = 16 + ((t * (2.2 + (i % 3) * 0.7) + i * 6.1) % 46), w = 3 + Math.abs(y - 30) * 0.6;
    const x = Math.round(sx + Math.sin(t * 0.5 + i * 1.7) * w * 0.75), Y = Math.round(y); if (Math.sin(t * 2.6 + i * 5.3) < -0.35) continue;
    R.pset(x, Y, b_mez(R.pget(x, Y), hex('#fff4d0'), i % 3 === 0 ? 0.75 : 0.45)); }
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
  },
  // girada un ángulo a (radianes, positivo: el palo hacia la derecha de la pantalla) sobre el punto (X + pv, Y): cada
  // píxel de destino toma el del dibujo que le cae debajo al deshacer el giro (sin huecos)
  pintaGira(R, X, Y, dir, luz, a, pv) {
    if (!this.g) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of [...bl, ...lista]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      const w = x1 - x0 + 1, hh = y1 - y0 + 1, arr = new Array(w * hh).fill(0);
      for (const [x, y] of bl) arr[(y - y0) * w + x - x0] = k; for (const [x, y, c] of lista) arr[(y - y0) * w + x - x0] = c;
      this.g = { x0, x1, y0, y1, w, hh, arr }; }
    const { x0, x1, y0, y1, w, hh, arr } = this.g, ca = Math.cos(a), sa = Math.sin(a);
    let mx0 = 1e9, mx1 = -1e9, my0 = 1e9, my1 = -1e9;
    for (const sx of [x0 * dir, x1 * dir]) for (const sy of [y0, y1]) { const gx = pv + (sx - pv) * ca - sy * sa, gy = (sx - pv) * sa + sy * ca; mx0 = Math.min(mx0, gx); mx1 = Math.max(mx1, gx); my0 = Math.min(my0, gy); my1 = Math.max(my1, gy); }
    for (let dy = Math.floor(my0) - 1; dy <= Math.ceil(my1) + 1; dy++) for (let dx = Math.floor(mx0) - 1; dx <= Math.ceil(mx1) + 1; dx++) {
      const qx = pv + (dx - pv) * ca + dy * sa, qy = -(dx - pv) * sa + dy * ca, sx = Math.round(qx) * dir, sy = Math.round(qy);
      if (sx < x0 || sx > x1 || sy < y0 || sy > y1) continue; const c = arr[(sy - y0) * w + sx - x0]; if (c) R.pset(X + dx, Y + dy, a_ccLuz(c, luz)); }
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

// un sello rojo de bermellón (sin caracteres): el cuadro con el borde gastado y, en blanco, una GRECA SIMÉTRICA que no
// forma ninguna letra (18/12/2026: la trama de trazos rectos de antes se leía como una «J»): un rombo con un punto en
// medio y, si el sello es grande (r ≥ 5), cuatro puntos en las esquinas, como una flor tallada
function a_ccSello(R, x, y, r) {
  const ro = hex('#c02a2a'), roS = hex('#9a1e1e');
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const X = x + i, Y = y + j; if (h(X, Y, 545) > 0.9 && (Math.abs(i) === r || Math.abs(j) === r)) continue;
    const ai = Math.abs(i), aj = Math.abs(j), borde = ai >= r - 1 || aj >= r - 1, dentro = ai + aj === r - 2 || (ai === 0 && aj === 0) || (r >= 5 && ai === r - 2 && aj === r - 2);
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
  const junco = c_junco(R, x, agua, t, { escala: 1, dir, luz: hora, estela: true, cabecea: true, ...(o.pliega != null ? { pliega: o.pliega } : {}), ...(o.velas ? { velas: o.velas } : {}) });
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
    // la porta (el cañón y su cureña se pintan en cada fotograma: giran con o.apunta), con su tapa alzada y sus
    // bisagras, las argollas de los bragueros y las balas apiladas
    // por la porta se ve el mar de fuera (para que el tubo se recorte contra él), con el marco oscuro y su sombra
    for (let y = 120; y <= 133; y++) for (let x = 150; x <= 174; x++) R.pset(x, y, y === 120 || x === 150 || x === 174 ? hex('#2a1c14') : y === 121 ? hex('#3a5a64') : g_b4(x, y) < (y - 121) / 14 ? hex('#4a94a4') : hex('#6ab0bc'));
    R.linea(150, 133, 174, 133, hex('#b08458'));
    R.poligono([[150, 119], [174, 119], [172, 110], [152, 110]], hex('#a8282a')); R.linea(152, 110, 172, 110, hex('#d86a4a')); R.linea(150, 119, 174, 119, hex('#4a1210'));
    for (const bx of [155, 169]) { R.linea(bx, 111, bx, 119, hex('#6a161a')); R.pset(bx, 118, hex('#d8a838')); }
    for (const ax of [143, 181]) { R.disco(ax, 131, 1.6, hex('#2a2a32')); R.pset(ax, 130, hex('#8a8a94')); }
    for (let x = 136; x < 190; x++) if (h(x, 2, 41) < 0.8) R.pset(x, 149, hex('#5a3a22'));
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
  // EL CAÑÓN en su cureña, que gira con o.apunta, y el botafuego con su mecha que humea
  for (let k = 0; k < 5; k++) { const x = 152 + Math.floor((h(k, 1, 46) * 22 + t * (2 + k)) % 21), y = 123 + k * 2; R.pset(x, y, hex('#c4e6ea')); R.pset(x + 1, y, hex('#c4e6ea')); }
  const cn = r_canonCurena(R, t, o.apunta ?? 0, f);
  r_botafuego(R, t, 118, 148, 123, 122);
  // los juncos amigos de al lado: solo sus velas asoman por encima de la borda
  const flota = [];
  R.recorte([0, 0, 319, 115]);
  for (const [x, a, s, d] of [[40, 128, 0.6, 1], [286, 124, 0.45, -1]]) { c_junco(R, x, a + Math.round(Math.sin(t * 1.0 + x) * 0.8), t, { escala: s, dir: d, velas: 'medias', cabecea: true }); flota.push([x, a, s]); }
  R.recorte(null);
  return { encuadre: 'bahia', camara: 'cerca', suelo: 152, libre: [34, 238], hor, agua: 104, borda: [116, 136], canon: cn.caja, canonBoca: cn.boca, canonCulata: cn.culata, palo: 250, boca: [128, 205], flota, enemigos: enem.map(([x, a]) => [x, a]), fogonazos: luces };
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
      // el canal por donde sale la fila: la luna lo platea (más claro, tramado), para que las siluetas se recorten
      { const vx = x - 156, vy = y - 112, L2 = 206 * 206 + 64 * 64, q = Math.max(0, Math.min(1, (vx * -206 + vy * 64) / L2)), dd = Math.hypot(vx + 206 * q, vy - 64 * q) / (14 + q * 22);
        if (y >= 104 && dd < 1) { const a = (1 - dd) * (0.75 - q * 0.2); if (g_b4(x, y) < a) c = c === hex('#16223e') ? hex('#24345e') : hex('#34467a'); else if (g_b4(x + 2, y) < a * 0.4) c = hex('#2e3e6c'); } }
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
  // los dos enemigos, en silueta como siempre
  g_grupo(R, 60, 140, () => { for (const [x, a, s, tp, d] of enem) { const ag = a + Math.round(Math.sin(t * 1.3 + x) * 0.8); if (tp === 'por') c_barcoPortugues(R, x, ag, t, { escala: s, dir: d, luz: 'noche' }); else c_barcoImperial(R, x, ag, t, { escala: s, dir: d, luz: 'noche' }); } }, g_silueta);
  const lista = [];
  for (let k = N - 1; k >= 0; k--) { const u = sal * (1 + (N - 1) * paso + 0.05) - k * paso; let x, y, s;
    if (u <= -0.2) { [x, y] = dentro(k); s = 0.1; } else if (u <= 0) { const [ax, ay] = dentro(k), [bx, by] = camino(0), v = (u + 0.2) / 0.2; x = lerp(ax, bx, v); y = lerp(ay, by, v); s = 0.1 + v * 0.02; }
    else if (u < 1) { [x, y] = camino(u); s = 0.12 + u ** 1.3 * 0.5; } else continue;
    lista.push([x, y, s, k]); }
  lista.sort((a, b) => a[1] - b[1]);
  if (lista.length) {
    // la fila va en su propio búfer: siluetas más negras que las de los enemigos, para que se recorten contra el mar claro
    const yA = Math.max(44, Math.floor(Math.min(...lista.map(([, y, s]) => y - 112 * s)))), yB = Math.min(180, Math.ceil(Math.max(...lista.map(([, y]) => y + 4))));
    const geo = [];
    g_grupo(R, yA, yB, () => { for (const [x, y, s, k] of lista) { const ag = Math.round(y + Math.sin(t * 1.5 + x * 0.1) * s * 2); const j = c_junco(R, Math.round(x), ag, t, { escala: s, dir: -1, velas: 'llenas', viento: vi, luz: 'noche', faroles: false, cabecea: true, k });
      flota.push([Math.round(x), ag, s]); geo.push([Math.round(x), ag, s, k, j]); } }, (c) => g_mez(c, hex('#04060c'), 0.86));
    // el filo de luna: la luna está arriba a la izquierda, así que se encienden el canto de arriba y el de la izquierda
    const G = g_bufGrupo, B = R.buf, filo = hex('#7a88b4'), filo2 = hex('#46547e');
    for (const [x, ag, s] of geo) { const x0 = Math.max(1, Math.round(x - 70 * s)), x1 = Math.min(319, Math.round(x + 70 * s)), y0 = Math.max(yA + 1, Math.round(ag - 112 * s)), y1 = Math.min(yB, ag + 2);
      for (let y = y0; y < y1; y++) for (let xx = x0; xx < x1; xx++) { const i = y * 320 + xx; if (!G[i]) continue;
        if (!G[i - 320]) B[i] = s > 0.3 && (xx + y) % 5 === 0 ? hex('#a8b4d8') : filo; else if (!G[i - 1] && (y & 1)) B[i] = filo2; } }
    for (const [x, ag, s, k, j] of geo) {
      // la espuma de proa: el bigote que abre el casco al avanzar y, al cabecear, un golpe de rocío
      const px = Math.round(j.proa?.[0] ?? x - 48 * s), n = Math.round(4 + 26 * s), cab = Math.sin(t * 1.5 + x * 0.1 + 1.2);
      for (let i = 0; i < n; i++) { const xx = px + 1 + i, yy = ag + 1 + Math.round(i * 0.18) - (i < 3 ? 1 : 0); if (xx < 0 || xx > 319 || yy > 179) continue; if (h(i, Math.floor(t * 7) + k, 86) < 0.75) R.pset(xx, yy, i < n * 0.3 ? hex('#d8e0f4') : hex('#8a9ac4')); if (s > 0.25 && i < n * 0.5 && (i & 1) && yy + 2 < 180) R.pset(xx, yy + 2, hex('#5a6a98')); }
      for (let i = 1; i <= 1 + Math.round(3 * s); i++) if (px - i >= 0 && h(i, Math.floor(t * 5) + k, 85) < 0.8) R.pset(px - i, ag + 1 + (i >> 1), i === 1 ? hex('#f0f4ff') : hex('#b8c4e4'));
      if (cab > 0.55 && s > 0.16) for (let i = 0; i < 4 + s * 10; i++) { const ang = -Math.PI / 2 - 0.5 - h(i, k, 87) * 0.9, d = (cab - 0.55) / 0.45 * (3 + 9 * s) * (0.5 + h(i, k, 88)); R.pset(Math.round(px + Math.cos(ang) * d), Math.round(ag + Math.sin(ang) * d), i % 3 ? hex('#a8b4d4') : hex('#e8ecf8')); }
      // la estela pálida que deja atrás, abriéndose
      if (s > 0.18) for (let i = 0; i < 36 * s; i++) { const xx = Math.round(x + 40 * s + i * 1.2), ab = Math.round(i * 0.12), yy = ag + 1 + Math.round(Math.sin(i * 0.7 + t * 4) * 0.6); if (xx > 319) break; if (h(i, Math.floor(t * 6), 83) < 0.6) { R.pset(xx, yy - ab, hex('#6a7aa4')); if (ab > 0 && yy + ab < 180) R.pset(xx, yy + ab, hex('#4a5a88')); } }
      // alguna luz tapada: un farolillo de popa con la tela echada; a ratos el viento la levanta y asoma un hilo de luz
      if (k % 3 === 1 && s > 0.14) { const [qx, qy] = j.popa || [x + 50 * s, ag - 16 * s], lx = Math.round(qx), ly = Math.round(qy - 3 - 4 * s), abre = h(k, Math.floor(t * 1.6), 89) > 0.55 && Math.sin(t * 11 + k) > -0.3;
        R.pset(lx, ly, abre ? hex('#ffb050') : hex('#6a3a1a')); if (s > 0.3) { R.pset(lx, ly - 1, hex('#1a1410')); R.pset(lx + 1, ly - 1, hex('#1a1410')); R.pset(lx + 1, ly, abre ? hex('#c06a28') : hex('#3a2414')); }
        if (abre) { for (let yy = ly - 2; yy <= ly + 2; yy++) for (let xx = lx - 3; xx <= lx + 3; xx++) if ((xx !== lx || yy !== ly) && g_b4(xx, yy) < 0.22 * (1 - Math.hypot(xx - lx, yy - ly) / 4)) R.pset(xx, yy, hex('#5a3a2a'));
          for (let q = 2; q < 4 + 6 * s; q += 2) R.pset(lx, ag + q, hex('#8a5a30')); } }
    }
  }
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

// canton(R, t, o): CANTÓN hacia 1800, en el río de las Perlas. Cada vista se pinta una vez en un búfer (por capas: cielo,
// fondo, agua, término medio y cerca; el agua guarda su reflejo de todo lo que tiene encima) y en cada fotograma se le
// añade la vida: nubes de tres tonos a tres velocidades, estrellas que titilan, el agua que riela y deforma los reflejos
// con rizos de luz que corren, los farolillos que se mecen (con su resplandor), siluetas que pasan tras las celosías,
// humo de cocinas, sampanes que cruzan, gente pequeña que trabaja y pájaros. o.encuadre:
//   'rio' (por omisión, de noche): LOS BARCOS DE FLORES. Cámara 'general': desde la cubierta de un barco de flores; al
//     fondo la orilla con almacenes, tejados curvos y ventanas encendidas, la pagoda (x 200–228, punta y 26) y los
//     mástiles del puerto; la luna (236, 18) entre nubes; dos barcos de flores amarrados en el agua (uno grande a la
//     izquierda, x 4–140, de dos pisos con balcones tallados, celosías encendidas, farolillos, flores; otro más lejos,
//     x 150–250); un sampán con farolillo que cruza (y 104–122, por detrás de la barandilla) y otro lejano. La cubierta
//     de tablas (y 138–180, suelo 150) con la barandilla tallada del fondo (y 124–138, POR DETRÁS de los actores), el
//     poste de la esquina (x 66–72) y una ristra de farolillos (y 70–90) hasta el camarote de la derecha (x 258–320: pared
//     lacada, celosía encendida, la PUERTA del salón x 286–310, y 108–150, con su cortina de cuentas). A la izquierda,
//     el muelle de granito (x 0–30, y 162–180) con su farol en poste y LA PASARELA de tablas desde el muelle (14, 164)
//     hasta la cubierta (74, 150): quien sube pisa en y = 164 − (x − 14)·14/60. Libre x 80–250.
//     Cámara 'cerca': DENTRO DEL SALÓN: paredes lacadas con marcos dorados y friso de celosía, la VENTANA REDONDA
//     (centro 160, 72, radio 28) abierta al río (el agua y la orilla con sus luces, un barco de flores fuera, un sampán
//     que pasa, recortado al hueco), el biombo pintado de cuatro hojas con ramas de ciruelo y pájaros (x 12–86), la pipa
//     colgada en la pared (x 100–112), el aparador con jarrones azules y el incensario que humea (x 278–316), la mesa
//     baja del fondo con tetera, tazas y dulces (x 206–270, tablero y 142) con cojines, faroles de seda que se mecen
//     (x 46 y 232), el suelo de tablas y la alfombra roja con greca. Suelo 158, libre x 40–260 (la mesa de delante, en
//     cantonDelante, x 108–178, tapa las piernas de quien esté detrás entre x 112 y 174).
//   'puerto' (por omisión, de día): EL MUELLE. Cámara 'general': el cielo con nubes y garzas; al fondo la ciudad
//     amurallada (la muralla de ladrillo gris con almenas y la torre de la puerta, x 120–170), tejados y la pagoda
//     (x 198–226, punta y 30) entre colinas; el río verde y turbio; el JUNCO MERCANTE grande amarrado (x 16–176, agua
//     126, velas pardas de listones, mástiles hasta y 28) con estibadores pequeños que bajan sacos con balancín por la
//     plancha hasta el muelle; otro junco más lejos (x 236–300) y sampanes; el muelle de losas de granito (borde y 134,
//     suelo 154) con norays y cabos, sacos de arroz y de sal apilados (x 4–56), una carretilla, un estandarte de tela
//     en su mástil (x 238) y el almacén de la derecha (x 258–320: ladrillo, tejado de teja, la puerta abierta con sacos,
//     x 276–304, y 112–150). Libre x 30–250. Cámara 'cerca': un rincón del muelle: el PUESTO DE TÉ (x 8–118: toldo de
//     rayas sobre cañas, mostrador y 132, el hornillo con la tetera que echa vapor, teteras, tazas, tarros y ladrillos de
//     té) y la MESA DEL COMERCIANTE (x 196–284, tablero y 134) con la BALANZA de dos platos (fiel x 240, platos en 222 y
//     258, y 128, que oscilan; o.balanza −1…1 la inclina), lingotes de plata y un ábaco; cestas; al fondo el río con
//     velas que pasan. Suelo 160, libre x 120–196 (y delante de las mesas).
// o.hora 'noche' | 'dia' | 'atardecer' (por omisión, la del encuadre): cambia el cielo (estrellas y luna; sol bajo y
// nubes rosadas; azul con nubes blancas), el tono de todo y si los farolillos y las ventanas están encendidos.
// o.sampan false quita los sampanes que pasan; o.gente false, la gente pequeña de fondo. Devuelve { encuadre, camara,
// hora, suelo, libre, horizonte, … } con las coordenadas de la cabecera (pasarela, puerta, mesa, balanza, ventana…).
const c_VISTAS = {};

const c_CACHE = new Map();
// las vistas de canton() (las capas y la vida de cada encuadre y cámara)
c_VISTAS.rio_general = {
  geo: { suelo: 150, libre: [80, 250], horizonte: 80, luna: [236, 18], pasarela: { de: [14, 164], a: [74, 150] }, muelle: [0, 30], puerta: [286, 310], poste: 69, barandilla: [124, 138] },
  capas: [
    (R, V, hora) => c_cielo(R, V, hora, 82, hora === 'noche' ? [236, 18] : hora === 'atardecer' ? [150, 62] : [230, 24]),
    (R, V, hora) => {
      const L = (c, f) => c_luz(c, hora, f), noche = hora === 'noche', ven = noche ? hex('#f0b850') : L('#3a3a4a');
      // colinas lejanas con su filo
      for (let x = 0; x < 320; x++) { const top = Math.round(50 + Math.sin(x * 0.03) * 4 + Math.sin(x * 0.011 + 2) * 6 + h(x >> 2, 0, 60) * 2); for (let y = top; y < 82; y++) R.pset(x, y, y === top ? L('#3a4a6a', 1.1) : L('#232c4c', 1.1)); }
      // los mástiles del puerto, a lo lejos
      for (const mx of [112, 126, 134, 250]) { R.linea(mx, 40, mx, 76, L('#1a1c30')); R.rect(mx - 1, 52, mx + 4, 66, L('#2a2a3c')); for (let y = 54; y < 66; y += 3) R.rect(mx - 1, y, mx + 4, y, L('#3a3a4a')); }
      // la ciudad de la orilla: almacenes con tejados curvos y ventanas
      for (let x = -4, k = 0; x < 320; k++) { const w = 14 + Math.floor(h(k, 1, 61) * 16), top = 60 + Math.floor(h(k, 2, 61) * 10);
        const pa = L(k & 1 ? '#4a4256' : '#3e3a4e'), paS = L('#2e2a3c'); R.rect(x, top, x + w - 1, 80, pa); R.rect(x + w - 2, top, x + w - 1, 80, paS);
        for (let wy = top + 3; wy < 77; wy += 5) for (let wx = x + 2; wx < x + w - 3; wx += 4) { const on = h(wx, wy, 62) < (noche ? 0.4 : 0.25); R.rect(wx, wy, wx + 1, wy + 2, on ? (h(wx, wy, 63) < 0.5 ? ven : noche ? hex('#e88a3a') : ven) : L('#24202e')); }
        c_tejado(R, x - 1, x + w, top, 4, L('#3a4440'), L('#262e2a'), L('#56625a'), L('#262e2a'));
        x += w + 1; }
      // la pagoda
      c_pagoda(R, 214, 80, 5, 26, L('#5a4a56'), L('#3a3040'), L('#3a4440'), L('#262e2a'), L('#56625a'), noche);
      // el malecón de piedra con sus farolitos
      R.rect(0, 79, 319, 82, L('#4a4650')); for (let x = 0; x < 320; x += 7) R.pset(x, 80, L('#2e2a36'));
      if (noche) for (let x = 6; x < 320; x += 23) { R.pset(x, 78, hex('#ffc060')); R.pset(x, 77, hex('#e8602a')); c_resplandor(R, x, 78, 6, hex('#f0a050'), 0.35); V.luces.push([x, 83]); }
    },
    (R, V, hora) => { c_degradado(R, 83, 179, c_AGUA[hora].map(hex), 2); },
    (R, V, hora) => {
      // los dos barcos de flores amarrados
      c_barcoFlores(R, V, 152, 248, 104, 0.72, hora, 1.05);
      c_barcoFlores(R, V, 6, 138, 118, 1, hora, 1);
    },
    (R, V, hora) => {
      const L = (c, f = 0.55) => c_luz(c, hora, f), noche = hora !== 'dia';
      const laca = L('#a8282a'), lacaS = L('#6a161a'), lacaL = L('#c84a3a'), oro = L('#d8a838'), madera = L('#8a5a36'), maderaS = L('#5a3a22'), maderaL = L('#b07a4a');
      // el muelle de granito y su farol en poste
      c_losas(R, 0, 162, 30, 179, L('#8a8a88', 0.8), L('#5a5a5a', 0.8), L('#aaaaa6', 0.8), 1);
      R.rect(0, 162, 30, 163, L('#b0b0aa', 0.8)); R.rect(18, 157, 22, 163, L('#4a4a48', 0.8)); R.rect(17, 156, 23, 157, L('#6a6a66', 0.8));
      c_columna(R, 6, 92, 9, 162, L('#3a2a22'), L('#2a1a16'), L('#5a4232'), L('#7a6a3a')); R.rect(6, 92, 20, 93, L('#3a2a22')); R.pset(20, 94, L('#2a1a16'));
      V.faroles.push({ x: 19, y: 94, l: 3, r: 4, col: 'rojo', fase: 1.3 });
      // el casco del barco cercano, que asoma por la izquierda bajo la cubierta
      R.poligono([[62, 140], [74, 140], [74, 180], [70, 180]], L('#2a1e22')); for (let y = 142; y < 180; y += 4) R.linea(64 + (y - 140) * 0.2, y, 74, y, L('#4a3a3a')); R.rect(66, 150, 74, 151, oro);
      // la cubierta de tablas, con la luz de los farolillos en charcos
      c_tablas(R, 70, 138, 319, 179, madera, maderaS, maderaL, 3, true);
      if (noche) for (const [cx, cy, rr] of [[120, 152, 34], [200, 150, 30], [290, 160, 26]]) c_resplandor(R, cx, cy, rr, hex('#f0a050'), 0.28);
      // la barandilla del fondo de la cubierta (por detrás de los actores) y el agua entre los balaustres
      c_barandilla(R, 72, 258, 124, 138, laca, lacaS, oro, L('#141e34', 0.9));
      // el poste de la esquina y la pasarela de tablas desde el muelle
      c_columna(R, 66, 66, 71, 150, laca, lacaS, lacaL, oro); R.rect(64, 64, 73, 66, oro); R.rect(64, 63, 73, 63, L('#f4d878'));
      V.faroles.push({ x: 69, y: 67, l: 4, r: 4, col: 'oro', fase: 0.4 });
      R.poligono([[12, 163], [74, 149], [76, 152], [14, 167]], madera); R.linea(12, 163, 74, 149, maderaL); R.linea(14, 167, 76, 152, maderaS);
      for (let k = 0; k < 9; k++) { const x = 18 + k * 7, y = 163 - Math.round((x - 12) * 14 / 62); R.linea(x, y, x + 1, y + 4, maderaS); }
      R.rect(10, 162, 16, 168, L('#3a3a38', 0.8));
      // el cabo de la barandilla de la pasarela (del poste del muelle al poste de la esquina)
      for (let x = 8; x <= 66; x++) { const u = (x - 8) / 58, y = Math.round(140 + u * -8 + Math.sin(u * Math.PI) * 6); R.pset(x, y, L('#c8b080')); if (x % 4 === 0) R.pset(x, y + 1, L('#8a7650')); }
      // el camarote de la derecha: pared lacada, celosía encendida, la puerta del salón con la cortina de cuentas
      R.rect(258, 64, 319, 150, lacaS); for (let y = 66; y < 150; y += 2) for (let x = 260; x < 320; x += 1) if (h(x >> 1, y, 64) < 0.08) R.pset(x, y, laca);
      for (const [x0, y0, x1, y1] of [[262, 76, 282, 92], [286, 76, 312, 100], [262, 122, 282, 146]]) { R.rect(x0, y0, x1, y1, oro); R.rect(x0 + 1, y0 + 1, x1 - 1, y1 - 1, laca); R.rect(x0 + 2, y0 + 2, x1 - 2, y1 - 2, lacaS); R.pset(x0 + 2, y0 + 2, oro); R.pset(x1 - 2, y0 + 2, oro); R.pset(x0 + 2, y1 - 2, oro); R.pset(x1 - 2, y1 - 2, oro); }
      c_celosia(R, V, 264, 96, 280, 118, oro, lacaS, noche ? hex('#f0a848') : L('#7a3a2a'), noche ? hex('#ffd078') : L('#9a4a32'));
      R.rect(284, 104, 312, 150, oro); R.rect(286, 106, 310, 150, noche ? hex('#f0b060') : L('#7a4a2a'));
      for (let x = 286; x <= 310; x++) { const caida = Math.round(30 - Math.abs(x - 298) * 0.0 + (x < 292 || x > 304 ? 14 : 0)); for (let y = 106; y < 106 + caida; y += 2) R.pset(x, y, (x & 1) ? L('#c83a3a', 0.4) : L('#f0d080', 0.4)); }
      R.rect(286, 106, 310, 108, laca); R.rect(286, 138, 310, 150, noche ? hex('#c8803a') : L('#5a3a22'));
      for (const x of [258, 316]) c_columna(R, x, 66, x + 3, 150, laca, lacaS, lacaL, oro);
      c_tejado(R, 250, 324, 66, 8, L('#5a6a62'), L('#36423c'), L('#7a8a80'), L('#36423c'));
      V.faroles.push({ x: 262, y: 68, l: 3, r: 4, col: 'rojo', fase: 2 }, { x: 298, y: 68, l: 3, r: 4, col: 'rojo', fase: 2.7 });
      // la ristra de farolillos del poste al camarote
      for (let x = 72; x <= 258; x++) { const u = (x - 72) / 186, y = Math.round(68 + u * 2 + Math.sin(u * Math.PI) * 12); R.pset(x, y, L('#2a1a1a', 0.3)); if (x > 76 && x < 254 && (x - 72) % 21 === 0) V.faroles.push({ x, y: y + 1, l: 2, r: 3, col: ((x - 72) / 21) & 1 ? 'oro' : 'rojo', fase: x * 0.13 }); }
      if (noche) for (const f of V.faroles) c_resplandor(R, f.x, f.y + f.l + f.r + 2, f.r * 4 + 2, hex('#f09048'), 0.32);
      // un rollo de cabo junto al camarote
      for (let k = 0; k < 3; k++) for (let a = 0; a < 6.3; a += 0.25) R.pset(250 + Math.cos(a) * (6 - k * 1.6), 148 + Math.sin(a) * (2 - k * 0.5) - k, L(k & 1 ? '#a88a58' : '#c8a878'));
    },
  ],
  vida(R, t, V, o) {
    const hora = V.hora, noche = hora === 'noche';
    if (noche) c_estrellas(R, V, t, 82);
    c_nubes(R, V, t, hora, 56, 7);
    if (!noche) c_aves(R, V, t, hora);
    // humo de cocinas en la orilla
    const Ph = c_pM(R, V, 1); c_humo(Ph, 60, 62, t, c_luz('#7a7a8a', hora, 0.6), 6, 22); c_humo(Ph, 172, 64, t + 3, c_luz('#7a7a8a', hora, 0.6), 6, 20);
    c_agua(R, V, t, hex(noche ? '#f0c070' : '#f8e0b0'), hex('#0a1020'));
    // reflejos de luz que tiemblan bajo las luces del agua
    const Pa = c_pM(R, V, 2); for (const [lx, ly] of V.luces) for (let k = 0; k < 6; k++) { const yy = ly + 2 + k * 3, w = Math.round(1 + Math.abs(Math.sin(t * 3 + k + lx)) * 2), dx = Math.round(Math.sin(t * 2 + k * 1.7) * 1.5); for (let i = -w; i <= w; i++) Pa(lx + dx + i, yy, hex(k < 2 ? '#ffd080' : '#c87840')); }
    // sampanes: uno lejano (por detrás de los barcos) y uno cerca (por delante de ellos, detrás de la barandilla)
    if (o.sampan !== false) { const u1 = ((t * 9 + 40) % 420) - 50, u2 = 340 - ((t * 13 + 120) % 420);
      c_sampanP(c_pM(R, V, 2), u1, 94, t, 1, hora, noche); c_sampanP(c_pM(R, V, 3), u2, 122, t, -1, hora, true); }
    c_siluetas(R, V, t);
    for (const f of V.faroles) c_farol(R, f, Math.sin(t * 1.4 + f.fase) * 0.22, hora, t);
    if (o.gente !== false) { const P = c_pM(R, V, 3); c_figurita(P, 30 + (t * 4) % 6, 110, t, { col: c_luz('#c84a5a', hora, 0.5), sombrero: false, s: 0.8 }); c_figurita(P, 100, 110, t, { col: c_luz('#3a5a8a', hora, 0.5), sombrero: false, s: 0.8 }); }
  },
  delante(R, t, hora, o) {
    const L = (c, f = 0.5) => c_luz(c, hora, f);
    c_barandilla(R, 74, 319, 162, 180, L('#a8282a'), L('#6a161a'), L('#d8a838'), null);
    c_maceta(R, 92, 162, hora, t, 0.5); c_maceta(R, 292, 162, hora, t, 0.5);
  },
};
c_VISTAS.rio_cerca = {
  geo: { suelo: 158, libre: [40, 260], ventana: { centro: [160, 72], radio: 28 }, biombo: [12, 86], mesaFondo: { x: [206, 270], tablero: 142 }, mesa: { x: [108, 178], tablero: 153 }, aparador: [278, 316], pipa: [104, 120] },
  capas: [
    (R, V, hora) => c_cielo(R, V, hora, 84, hora === 'noche' ? [146, 56] : [148, 64]),
    (R, V, hora) => { const L = (c) => c_luz(c, hora, 1.1), noche = hora === 'noche';
      for (let x = 120; x < 200; x++) { const top = Math.round(64 + Math.sin(x * 0.08) * 3); for (let y = top; y < 84; y++) R.pset(x, y, y === top ? L('#3a4a6a') : L('#232c4c')); }
      for (let x = 126, k = 0; x < 200; k++) { const w = 8 + Math.floor(h(k, 1, 70) * 8), top = 72 + Math.floor(h(k, 2, 70) * 6); R.rect(x, top, x + w - 1, 84, L('#3e3a4e')); for (let wy = top + 2; wy < 82; wy += 4) for (let wx = x + 2; wx < x + w - 2; wx += 3) if (h(wx, wy, 71) < 0.45) R.pset(wx, wy, noche ? hex('#f0b850') : L('#24202e')); c_tejado(R, x - 1, x + w, top, 3, L('#3a4440'), L('#262e2a'), L('#56625a'), L('#262e2a')); x += w + 1; }
      c_pagoda(R, 176, 84, 5, 12, L('#5a4a56'), L('#3a3040'), L('#3a4440'), L('#262e2a'), L('#56625a'), noche);
      R.rect(120, 84, 200, 85, L('#4a4650')); if (noche) for (let x = 128; x < 200; x += 13) { R.pset(x, 83, hex('#ffc060')); V.luces.push([x, 86]); } },
    (R, V, hora) => c_degradado(R, 86, 110, c_AGUA[hora].map(hex), 3),
    (R, V, hora) => { c_barcoFlores(R, V, 172, 226, 100, 0.5, hora, 1.1); V.ventanas.length = 0; V.faroles.length = 0; },
    (R, V, hora) => {
      const f = hora === 'dia' ? 0.4 : 0.32, L = (c, k = f) => c_luz(c, hora, k), noche = hora !== 'dia';
      const laca = L('#a8282a'), lacaS = L('#6a161a'), lacaL = L('#c84a3a'), oro = L('#d8a838'), oroS = L('#9a7024'), mad = L('#6a4028'), madS = L('#42261a'), madL = L('#8a5a36'), negro = L('#1e1a1e');
      const W = 160, Hh = 72, RV = 28, fuera = (x, y) => (x - W) ** 2 + (y - Hh) ** 2 > RV * RV;
      // el techo de vigas (tranquilo, bajo la barra del año) y el friso de celosía
      for (let y = 0; y < 30; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y < 16 ? ((x % 40 < 3) ? madS : (y % 5 === 0 ? madS : L('#4a2e1e'))) : y < 18 || y > 27 ? oroS : ((x + (y >> 1)) % 6 === 0 || (y - 18) % 4 === 0) ? L('#7a5a2a') : lacaS);
      // la pared lacada: paneles con marco dorado y nubes doradas pintadas
      for (let y = 30; y < 148; y++) for (let x = 0; x < 320; x++) if (fuera(x, y)) { const g = 0.5 + 0.5 * Math.sin(x * 0.045 + 0.8), b = R.b4(x, y);
        let c = g > 0.8 && b < (g - 0.8) * 3 ? lacaL : y > 128 && b < (y - 128) / 40 ? lacaS : laca; if (h(x, 0, 72) < 0.12 && (y & 3) !== 0) c = c_mez(c, lacaS, 0.35); if (h(x, y, 73) < 0.012) c = lacaL;
        const mx = (x + 8) % 16, my = (y + 6) % 16; if (!(x > 270 && y < 48) && Math.abs(mx - 8) + Math.abs(my - 8) === 2) c = c_mez(c, oroS, 0.45); R.pset(x, y, c); }
      for (const [x0, x1] of [[6, 96], [102, 218], [224, 314]]) { R.rect(x0 + 4, 34, x1 - 4, 35, oro); R.rect(x0 + 4, 142, x1 - 4, 143, oroS); R.rect(x0 + 4, 34, x0 + 5, 143, oro); R.rect(x1 - 5, 34, x1 - 4, 143, oroS);
        for (const [cx, cy] of [[x0 + 14, 44], [x1 - 14, 44], [x0 + 14, 132], [x1 - 14, 132]]) if (fuera(cx, cy)) { for (let a = 0; a < 5.5; a += 0.5) R.pset(cx + Math.cos(a) * (2 + a * 0.5), cy + Math.sin(a) * (2 + a * 0.4), oroS); } }
      for (const x of [0, 96, 218, 314]) c_columna(R, x, 30, x + 5, 147, lacaS, negro, laca, oro);
      // la ventana redonda: el marco de madera tallado, el aro dorado y las escuadras de celosía en las esquinas
      for (let y = Hh - RV - 5; y <= Hh + RV + 5; y++) for (let x = W - RV - 5; x <= W + RV + 5; x++) { const d = Math.hypot(x + 0.5 - W, y + 0.5 - Hh); if (d > RV && d <= RV + 5) R.pset(x, y, d < RV + 1.2 ? oro : d < RV + 2 ? madS : d > RV + 4 ? oroS : (Math.atan2(y - Hh, x - W) * 8 | 0) & 1 ? mad : madL); }
      for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) for (let k = 0; k < 9; k++) { R.pset(W + sx * (RV + 6 + k), Hh + sy * (RV - 2 - k), oro); R.pset(W + sx * (RV + 6), Hh + sy * (RV - 2 - k), oroS); R.pset(W + sx * (RV + 6 + k), Hh + sy * (RV - 2), oroS); }
      // el rollo colgado con un paisaje de montañas y un barco (sin letras: solo un sello rojo) y el abanico redondo pintado
      { const x0 = 248, x1 = 268, y0 = 40, y1 = 96; R.linea(258, 34, 249, 39, oroS); R.linea(258, 34, 267, 39, oroS); R.rect(x0 - 1, y0 - 1, x1 + 1, y0, madS); R.rect(x0 - 1, y1, x1 + 1, y1 + 2, madS);
        R.rect(x0, y0 + 1, x1, y1 - 1, L('#c8b088')); R.rect(x0 + 2, y0 + 4, x1 - 2, y1 - 4, L('#ece2c8'));
        for (let x = x0 + 2; x <= x1 - 2; x++) { const m1 = Math.round(62 - Math.sin((x - x0) / 20 * Math.PI) * 14), m2 = Math.round(74 - Math.sin((x - x0 + 6) / 12 * Math.PI) * 6); for (let y = m1; y < 78; y++) R.pset(x, y, y < m1 + 2 ? L('#4a5a5a') : (x + y) % 3 ? L('#8a9a94') : L('#a8b4ac')); for (let y = m2; y < 80; y++) R.pset(x, y, y === m2 ? L('#3a4a3a') : L('#6a7a6a')); }
        for (let x = x0 + 4; x < x1 - 3; x += 3) R.pset(x, 84 + ((x >> 1) & 1), L('#8aa0b0')); R.rect(255, 86, 260, 87, L('#5a3a22')); R.pset(257, 84, L('#5a3a22')); R.pset(257, 85, L('#e8dcc0'));
        R.rect(x1 - 4, y1 - 9, x1 - 3, y1 - 7, L('#c02a2a')); }
      { const cx = 66, cy = 64; R.disco(cx, cy, 10, madS); R.disco(cx, cy, 9, L('#efe4c8')); for (let a = -1; a < 1.2; a += 0.12) R.pset(cx - 6 + a * 5, cy + 3 - Math.sin(a * 2) * 3, L('#4a3428')); for (const [i, j] of [[-2, 0], [1, -2], [3, 1]]) { R.pset(cx + i, cy + j, L('#f07a9a')); R.pset(cx + i + 1, cy + j, L('#f8c8d8')); } R.rect(cx - 1, cy + 10, cx + 1, cy + 18, madS); R.pset(cx, cy + 19, L('#c8302a')); R.pset(cx, cy + 20, L('#c8302a')); }
      // la pipa colgada de un clavo
      { const px = 112; R.linea(px, 50, px, 56, oroS); R.rect(px - 1, 56, px + 1, 72, madS); R.rect(px - 1, 56, px - 1, 72, madL); for (let j = 0; j < 14; j++) { const w = Math.round(5 * Math.sin(Math.PI * (j + 1) / 15) + 1); for (let i = -w; i <= w; i++) R.pset(px + i, 72 + j, i > w - 2 ? madS : i < -w + 2 ? L('#c8925a') : L('#a8703e')); } for (const y of [60, 64, 68]) R.rect(px - 2, y, px + 2, y, L('#e8dcc0')); R.disco(px, 80, 1.5, madS); R.linea(px - 1, 56, px - 1, 84, L('#e8dcc0')); R.linea(px + 1, 56, px + 1, 84, L('#e8dcc0')); }
      // el suelo de tablas y la alfombra roja con greca dorada y su medallón
      c_tablas(R, 0, 148, 319, 179, mad, madS, madL, 5, true); R.rect(0, 147, 319, 148, negro);
      { const x0 = 28, x1 = 292, y0 = 160, y1 = 179; R.rect(x0, y0, x1, y1, L('#8a1e24')); R.rect(x0 + 3, y0 + 2, x1 - 3, y1, L('#a8282a'));
        for (let x = x0 + 4; x < x1 - 4; x++) { const p = (x - x0) % 8; R.pset(x, y0 + 3, p < 6 ? oro : L('#a8282a')); if (p === 0 || p === 5) R.pset(x, y0 + 4, oro); }
        for (let y = y0 + 6; y <= y1; y++) for (let x = x0 + 6; x < x1 - 6; x++) if (h(x >> 1, y, 74) < 0.06) R.pset(x, y, L('#c84a3a'));
        for (let a = 0; a < 6.3; a += 0.08) { R.pset(160 + Math.cos(a) * 26, 171 + Math.sin(a) * 6, oro); R.pset(160 + Math.cos(a) * 18, 171 + Math.sin(a) * 4, oroS); } }
      // el biombo de cuatro hojas: marcos de laca negra, seda con ramas de ciruelo en flor y pájaros
      for (let k = 0; k < 4; k++) { const x0 = 12 + k * 19, x1 = x0 + 17, y0 = 92 + (k & 1), y1 = 156;
        R.rect(x0, y0, x1, y1, negro); R.rect(x0 + 2, y0 + 2, x1 - 2, y1 - 6, L('#e8dcbc')); for (let y = y0 + 2; y < y1 - 6; y++) for (let x = x0 + 2; x <= x1 - 2; x++) if (h(x, y, 75) < 0.12) R.pset(x, y, L('#d8c8a4'));
        R.rect(x0 + 2, y1 - 5, x1 - 2, y1 - 2, L('#3a2a22')); R.pset(x0, y0, oro); R.pset(x1, y0, oro); R.rect(x0 + 1, y1 + 1, x0 + 3, y1 + 1, negro); R.rect(x1 - 3, y1 + 1, x1 - 1, y1 + 1, negro); }
      { let x = 16, y = 140; for (let k = 0; k < 40; k++) { x += 1.7; y -= 0.9 + Math.sin(k * 0.6) * 0.8; if ((Math.round(x) - 12) % 19 > 1 && (Math.round(x) - 12) % 19 < 17) { R.pset(x, y, L('#4a3428')); R.pset(x, y + 1, L('#4a3428')); if (k % 4 === 1) { R.pset(x + 1, y - 2, L('#f07a9a')); R.pset(x, y - 2, L('#f8c8d8')); R.pset(x + 2, y - 1, L('#f07a9a')); } } }
        for (const [bx, by] of [[36, 112], [64, 128]]) { R.rect(bx, by, bx + 3, by + 1, L('#3a5a8a')); R.pset(bx + 4, by, L('#e8a838')); R.pset(bx + 3, by - 1, L('#2a2a3a')); R.pset(bx - 1, by + 1, L('#3a5a8a')); } }
      // el aparador con jarrones de porcelana azul y blanca y el incensario de bronce encima
      { const x0 = 278, x1 = 316; R.rect(x0, 96, x1, 147, madS); R.rect(x0 + 2, 98, x1 - 2, 145, mad); for (const y of [112, 128]) R.rect(x0 + 2, y, x1 - 2, y + 1, madS);
        for (const [vx, vy, vh] of [[286, 111, 10], [300, 111, 7], [308, 111, 9], [290, 127, 9], [306, 127, 11]]) for (let j = 0; j < vh; j++) { const w = Math.round(2 + 2 * Math.sin(Math.PI * (j + 1) / (vh + 1))); for (let i = -w; i <= w; i++) R.pset(vx + i, vy - j, i === w ? L('#8a98b0') : (j % 3 === 1 && (i & 1)) ? L('#2a4aa8') : L('#eef0f4')); }
        R.rect(x0 + 4, 132, x1 - 4, 144, L('#5a3420')); R.pset(297, 138, oro); R.pset(297, 139, oro);
        R.rect(x0 - 2, 94, x1 + 2, 96, madL); R.rect(292, 88, 302, 93, L('#8a6a3a')); R.rect(293, 87, 301, 87, L('#c8a058')); R.rect(294, 93, 295, 94, L('#6a4a2a')); R.rect(299, 93, 300, 94, L('#6a4a2a')); R.pset(297, 86, L('#c8a058')); }
      // la mesa baja del fondo con la tetera, las tazas y el plato de dulces, y los cojines
      { R.rect(206, 142, 270, 144, madL); R.rect(206, 145, 270, 147, madS); R.rect(208, 147, 211, 157, madS); R.rect(265, 147, 268, 157, madS); for (let x = 214; x < 262; x += 4) R.pset(x, 146, oro);
        R.disco(224, 137, 4.5, L('#7a3a22')); R.rect(220, 132, 228, 133, L('#7a3a22')); R.pset(224, 131, L('#5a2a1a')); R.linea(229, 136, 232, 134, L('#7a3a22')); R.pset(222, 135, L('#a8603a'));
        for (const x of [238, 246, 254]) { R.rect(x - 2, 138, x + 2, 141, L('#f0f0f4')); R.rect(x - 2, 138, x + 2, 138, L('#2a4aa8')); }
        R.rect(258, 140, 268, 141, L('#e8e8ec')); for (const [i, c] of [[260, '#f0c040'], [263, '#e86a6a'], [266, '#f0c040']]) { R.pset(i, 139, L(c)); R.pset(i + 1, 139, L(c)); }
        for (const cx of [214, 258]) { for (let j = 0; j < 4; j++) for (let i = -7 + (j === 0 ? 1 : 0); i <= 7 - (j === 0 ? 1 : 0); i++) R.pset(cx + i, 157 - j, j === 3 ? L('#e85a4a') : L('#b8302a')); R.pset(cx - 7, 157, oro); R.pset(cx + 7, 157, oro); R.pset(cx, 155, oro); } }
      // los faroles de seda grandes que cuelgan del friso
      V.faroles.push({ x: 46, y: 30, l: 6, r: 6, col: 'rojo', fase: 0.5 }, { x: 232, y: 30, l: 10, r: 6, col: 'oro', fase: 2.1 });
      if (noche) { for (const fz of V.faroles) if (fz.r >= 6) c_resplandor(R, fz.x, fz.y + fz.l + 9, 40, hex('#f0a050'), 0.3); for (const [cx, cy, rr] of [[60, 168, 40], [230, 166, 44]]) c_resplandor(R, cx, cy, rr, hex('#f0a050'), 0.2); }
      else c_resplandor(R, 160, 120, 60, hex('#f8e0b0'), 0.12);
    },
  ],
  vida(R, t, V, o) {
    const hora = V.hora, noche = hora === 'noche';
    if (noche) c_estrellas(R, V, t, 84);
    c_nubes(R, V, t, hora, 70, 3);
    c_agua(R, V, t, hex(noche ? '#f0c070' : '#f8e0b0'), hex('#0a1020'));
    const Pa = c_pM(R, V, 2); for (const [lx, ly] of V.luces) for (let k = 0; k < 5; k++) { const yy = ly + 1 + k * 3, dx = Math.round(Math.sin(t * 2 + k * 1.7)); Pa(lx + dx, yy, hex(k < 2 ? '#ffd080' : '#c87840')); Pa(lx + dx + 1, yy, hex('#c87840')); }
    if (o.sampan !== false) c_sampanP(c_pM(R, V, 3), 220 - ((t * 7) % 140), 103, t, -1, hora, true);
    // el humo del incensario
    c_humo(c_pM(R, V, 4), 297, 84, t, c_luz('#d8ccc0', hora, 0.2), 8, 34);
    for (const f of V.faroles) c_farol(R, f, Math.sin(t * 1.1 + f.fase) * (f.r >= 6 ? 0.08 : 0.2), hora, t);
  },
  delante(R, t, hora, o) {
    if (o.mesa === false) return;
    const L = (c) => c_luz(c, hora, hora === 'dia' ? 0.4 : 0.3), mad = L('#6a4028'), madS = L('#42261a'), madL = L('#9a6a40'), oro = L('#d8a838');
    for (let i = 112; i <= 174; i++) R.pset(i, 175, c_mez(R.pget(i, 175), hex('#000000'), 0.4));
    R.rect(108, 153, 178, 156, madL); R.rect(108, 153, 178, 153, L('#c8945a')); R.rect(110, 157, 176, 160, madS); for (let x = 114; x < 174; x += 5) { R.pset(x, 159, oro); R.pset(x + 1, 158, oro); }
    for (const x of [111, 172]) { R.rect(x, 161, x + 3, 172, madS); R.rect(x, 161, x, 172, mad); R.rect(x - 1, 173, x + 4, 174, madS); }
    // la tetera de porcelana con su vapor y las tazas
    { const cx = 116, cy = 148; for (let j = -4; j <= 4; j++) { const w = Math.round(5.5 * Math.sqrt(1 - (j / 5) ** 2)); for (let i = -w; i <= w; i++) R.pset(cx + i, cy + j, i > w - 2 ? L('#a8b0c0') : (j === 0 || j === 1) && (i & 1) ? L('#2a4aa8') : L('#f0f2f6')); }
      R.rect(cx - 2, cy - 6, cx + 2, cy - 5, L('#2a4aa8')); R.pset(cx, cy - 7, L('#f0f2f6')); R.linea(cx + 6, cy, cx + 9, cy - 3, L('#e0e4ec')); for (let a = 0; a < 3.2; a += 0.3) R.pset(cx - 6 - Math.sin(a) * 2, cy - 2 + Math.cos(a) * 2.5, L('#2a4aa8'));
      const P = (x, y, c) => R.pset(x, y, c); for (let k = 0; k < 4; k++) { const u = ((t * 0.6 + k / 4) % 1), x = cx + 9 + Math.sin(u * 6 + t) * 1.5 + u * 3, y = cy - 4 - u * 14; if (u < 0.85) { P(x, y, c_mez(R.pget(x, y), hex('#ffffff'), 0.5 * (1 - u))); P(x + 1, y - 1, c_mez(R.pget(x + 1, y - 1), hex('#ffffff'), 0.35 * (1 - u))); } } }
    for (const x of [142, 152, 170]) { R.rect(x - 2, 149, x + 2, 152, L('#f0f2f6')); R.rect(x - 2, 149, x + 2, 149, L('#2a4aa8')); R.pset(x + 2, 151, L('#a8b0c0')); R.rect(x - 1, 149, x + 1, 149, L('#c8a058')); }
  },
};
c_VISTAS.puerto_general = {
  geo: { suelo: 154, libre: [30, 250], horizonte: 86, bordeMuelle: 134, junco: { x: [16, 176], cubierta: 114, plancha: [[150, 114], [178, 136]] }, sacos: [4, 56], almacen: [258, 320], puertaAlmacen: [276, 304], estandarte: 238, sol: [246, 40] },
  capas: [
    (R, V, hora) => c_cielo(R, V, hora, 86, hora === 'atardecer' ? [238, 40] : hora === 'noche' ? [240, 24] : [246, 40]),
    (R, V, hora) => c_orillaCiudad(R, V, hora, 84, { pagoda: 210, torre: 150 }),
    (R, V, hora) => c_degradado(R, 88, 136, c_AGUA[hora].map(hex), 4),
    (R, V, hora) => {
      c_juncoM(R, 192, 248, 100, 0.42, hora, { f: 1.1, mastiles: [[0.45, 1], [0.75, 0.8]] });
      for (const [x, a] of [[196, 128], [222, 130]]) c_sampanP((xx, yy, c) => R.pset(xx, yy, c), x, a, 0.3 + x, 1, hora, false);
      const j = c_juncoM(R, 16, 176, 126, 1.05, hora, { mastiles: [[0.16, 0.55], [0.44, 1], [0.72, 0.82]], bandera: '#c8302a' }); V.junco = j;
    },
    (R, V, hora) => {
      const L = (c, f = 1) => c_luz(c, hora, f), noche = hora === 'noche';
      // la plancha del junco al muelle
      R.poligono([[146, 112], [152, 112], [182, 136], [176, 136]], L('#8a5a36')); for (let k = 0; k < 6; k++) R.linea(148 + k * 5, 114 + k * 4, 152 + k * 5, 114 + k * 4, L('#5a3a22'));
      // el borde del muelle: sillares de granito con la marca del agua, norays y cabos al junco
      for (let x = 0; x < 320; x += 12) { R.rect(x, 134, x + 11, 141, L('#7a7a74')); R.rect(x, 134, x + 11, 134, L('#a8a8a0')); R.rect(x + 11, 134, x + 11, 141, L('#4a4a46')); for (let y = 138; y < 142; y++) if (h(x, y, 85) < 0.6) R.pset(x + Math.round(h(x, y, 86) * 10), y, L('#4a5a4a')); }
      c_losas(R, 0, 142, 319, 179, L('#9a968a'), L('#6a665c'), L('#b8b4a6'), 4);
      for (let k = 0; k < 60; k++) R.pset(30 + Math.round(h(k, 1, 87) * 200), 150 + Math.round(h(k, 2, 87) * 26), L('#f4f0e4'));
      for (const bx of [186, 120]) { R.rect(bx - 2, 136, bx + 2, 141, L('#3a3a3a')); R.rect(bx - 3, 135, bx + 3, 136, L('#5a5a5a')); }
      R.linea(186, 137, 150, 113, L('#c8b080')); R.linea(120, 137, 100, 116, L('#c8b080'));
      // un charco con el cielo
      for (let y = 168; y < 174; y++) for (let x = 96; x < 132; x++) if (((x - 114) / 18) ** 2 + ((y - 171) / 3) ** 2 < 1) R.pset(x, y, y < 171 ? L('#a8c8d8') : L('#8aaabb'));
      // los sacos de arroz y de sal apilados junto al borde
      for (const [x, y] of [[12, 148], [28, 148], [44, 148], [20, 139], [36, 139], [28, 130]]) c_saco(R, x, y, 7, 10, L(x === 28 && y === 130 ? '#f0ece0' : '#e0d2a8'), L('#a8986a'), L('#f4ead0'));
      // la carretilla de madera de una rueda
      { const x = 222, y = 152; R.poligono([[x - 10, y - 9], [x + 8, y - 9], [x + 6, y - 3], [x - 8, y - 3]], L('#8a5a36')); R.rect(x - 10, y - 9, x + 8, y - 9, L('#b07a4a')); c_saco(R, x - 2, y - 9, 5, 5, L('#e0d2a8'), L('#a8986a'), L('#f4ead0'));
        R.disco(x + 7, y - 2, 3.5, L('#3a2a1a')); R.disco(x + 7, y - 2, 1.5, L('#8a6a3a')); R.linea(x - 8, y - 4, x - 16, y - 1, L('#5a3a22')); R.linea(x - 6, y - 3, x - 6, y, L('#5a3a22')); for (let i = -10; i <= 10; i++) R.pset(x + i, y + 1, c_mez(L('#6a665c'), hex('#000000'), 0.3)); }
      // el almacén: ladrillo gris, ventanas de celosía, el tejado y la puerta abierta con los sacos dentro
      { const x0 = 258; R.rect(x0, 64, 319, 150, L('#8a8a88')); for (let y = 66; y < 150; y += 3) for (let x = x0 + ((y / 3) & 1) * 4; x < 320; x += 8) R.rect(x, y, x, y + 2, L('#6a6a6a')); for (let y = 66; y < 150; y += 3) R.rect(x0, y, 319, y, L('#7a7a78'));
        R.rect(x0, 64, x0 + 1, 150, L('#5a5a5a'));
        c_tejado(R, x0 - 8, 326, 66, 10, L('#5a6a62'), L('#36423c'), L('#7a8a80'), L('#36423c'));
        for (const wx of [266, 298]) c_celosia(R, V, wx, 76, wx + 14, 94, L('#5a3a22'), L('#3a2416'), hora !== 'dia' ? hex('#f0a848') : L('#2a2a2e'), hora !== 'dia' ? hex('#ffd078') : L('#3a3a3e'), false);
        R.rect(274, 110, 306, 150, L('#5a3a22')); R.rect(276, 112, 304, 150, L('#2a2420')); R.rect(276, 112, 304, 113, L('#1a1614'));
        for (const [x, y] of [[282, 150], [296, 150], [289, 142]]) c_saco(R, x, y, 6, 8, L('#c8bc98', 1.5), L('#8a8060', 1.5), L('#d8ccaa', 1.5));
        R.rect(272, 108, 308, 110, L('#a8282a')); R.rect(268, 112, 273, 150, L('#6a4a2a')); for (let y = 114; y < 150; y += 6) R.rect(268, y, 273, y, L('#4a3220')); }
      // el mástil del estandarte con su pie de piedra
      R.rect(234, 146, 243, 152, L('#7a7a74')); R.rect(234, 146, 243, 146, L('#a8a8a0'));
    },
  ],
  vida(R, t, V, o) {
    const hora = V.hora;
    if (hora === 'noche') c_estrellas(R, V, t, 70);
    c_nubes(R, V, t, hora, 64, 8); c_aves(R, V, t, hora);
    c_humo(c_pM(R, V, 1), 40, 66, t, c_luz('#c8ccd0', hora, 0.4), 6, 24); c_humo(c_pM(R, V, 1), 262, 64, t + 2, c_luz('#c8ccd0', hora, 0.4), 6, 22);
    c_agua(R, V, t, hex(hora === 'dia' ? '#d8ece0' : '#f8d090'), hex('#1e3a34'));
    // un junco que pasa a lo lejos, por detrás del grande, y un sampán que cruza
    const s = c_sprite(R, 'juncoPasa' + hora, (Rr) => c_juncoM(Rr, 0, 54, 100, 0.34, hora, { f: 1.2, vela: '#b0886a', mastiles: [[0.45, 1], [0.72, 0.8]] }));
    c_pegar(R, V, s, ((t * 5) % 420) - 60, -4, 2);
    if (o.sampan !== false) c_sampanP(c_pM(R, V, 3), 330 - ((t * 11 + 60) % 400), 132, t, -1, hora, false);
    c_estandarte(R, 238, 70, 146, t, hora);
    // los estibadores: bajan por la plancha con los sacos y suben de vacío; otro carga en la cubierta
    if (o.gente !== false) { const P = c_pM(R, V, 4);
      for (let k = 0; k < 3; k++) { const u = ((t / 9 + k / 3) % 1); let x, y, carga = 'balancin', dir = 1;
        if (u < 0.25) { x = 112 + u / 0.25 * 36; y = 114; } else if (u < 0.45) { const v = (u - 0.25) / 0.2; x = 150 + v * 28; y = 114 + v * 22; } else if (u < 0.6) { x = 178 + (u - 0.45) / 0.15 * 20; y = 138; carga = 'balancin'; } else { const v = (u - 0.6) / 0.4; x = 198 - v * 86; y = v < 0.3 ? 138 : 114; carga = null; dir = -1; if (v > 0.3 && v < 0.5) { x = 178 - (v - 0.3) / 0.2 * 28; y = 136 - (v - 0.3) / 0.2 * 22; } }
        c_figurita(P, x, y, t, { col: c_luz(['#3a4a7a', '#5a6a8a', '#4a5a4a'][k], hora), anda: true, carga, dir, s: 1.05 }); }
      c_figurita(P, 70, 114, t, { col: c_luz('#6a4a3a', hora), carga: Math.floor(t / 3) % 2 ? 'saco' : null, s: 1.05 });
      c_figurita(P, 292, 149, t, { col: c_luz('#3a4a6a', hora), carga: 'saco', anda: false, dir: -1, s: 1.15 }); }
  },
  delante(R, t, hora, o) {
    const L = (c) => c_luz(c, hora);
    for (const [x, y] of [[10, 180], [28, 181], [18, 170]]) c_saco(R, x, y, 9, 13, L('#e0d2a8'), L('#a8986a'), L('#f4ead0'));
    c_cesta(R, 296, 180, 12, 12, hora, L('#e8e0c8')); c_cesta(R, 314, 178, 9, 10, hora, L('#5a7a3a'));
  },
};
c_VISTAS.puerto_cerca = {
  geo: { suelo: 160, libre: [120, 196], horizonte: 78, puesto: { x: [8, 118], mostrador: 132, hornillo: [26, 124] }, mesa: { x: [196, 284], tablero: 134 }, balanza: { fiel: [240, 100], platos: [[222, 128], [258, 128]] } },
  capas: [
    (R, V, hora) => c_cielo(R, V, hora, 80, hora === 'atardecer' ? [180, 70] : hora === 'noche' ? [250, 26] : [252, 30]),
    (R, V, hora) => c_orillaCiudad(R, V, hora, 76, { pagoda: 204, torre: 60 }),
    (R, V, hora) => c_degradado(R, 80, 128, c_AGUA[hora].map(hex), 5),
    (R, V, hora) => c_sampanP((x, y, c) => R.pset(x, y, c), 262, 122, 0.4, -1, hora, false),
    (R, V, hora) => {
      const L = (c, f = 1) => c_luz(c, hora, f), noche = hora === 'noche';
      // el borde del muelle y las losas
      for (let x = 0; x < 320; x += 14) { R.rect(x, 126, x + 13, 133, L('#7a7a74')); R.rect(x, 126, x + 13, 126, L('#a8a8a0')); R.rect(x + 13, 126, x + 13, 133, L('#4a4a46')); }
      c_losas(R, 0, 134, 319, 179, L('#9a968a'), L('#6a665c'), L('#b8b4a6'), 6);
      // el puesto de té: las cañas, el estante de tarros, el mostrador con su frente de tablas
      for (const x of [10, 114]) { R.rect(x, 50, x + 2, 162, L('#c8a868')); for (let y = 56; y < 160; y += 9) R.rect(x, y, x + 2, y, L('#8a7040')); R.rect(x + 2, 50, x + 2, 162, L('#8a7040')); }
      for (let y = 64; y < 130; y++) for (let x = 13; x < 114; x++) { const tr = ((x >> 1) + (y >> 2)) & 1; R.pset(x, y, y % 4 === 0 ? L('#8a7046') : tr ? L('#c8a870') : L('#b8985e')); }
      for (let x = 13; x < 114; x += 25) R.rect(x, 64, x + 1, 130, L('#8a7040'));
      R.rect(54, 100, 76, 118, L('#5a3a22')); R.rect(55, 101, 75, 117, L('#efe4c8')); for (let x = 56; x < 75; x++) { const y = Math.round(113 - Math.sin((x - 56) / 18 * Math.PI) * 7 - (x > 66 ? (x - 66) * 0.3 : 0)); R.pset(x, y, L('#5a6a5a')); for (let yy = y + 1; yy < 117; yy++) if ((x + yy) % 3 === 0) R.pset(x, yy, L('#8a9a88')); } R.disco(70, 105, 1.5, L('#c8302a'));
      R.rect(14, 94, 112, 96, L('#8a5a36')); R.rect(14, 97, 112, 97, L('#5a3a22'));
      for (let k = 0; k < 9; k++) { const x = 20 + k * 10, hh = 7 + (k % 3) * 2, c = [L('#3a6a8a'), L('#c8b080'), L('#7a3a22'), L('#e8e4d8')][k % 4]; for (let j = 0; j < hh; j++) { const w = j === hh - 1 ? 2 : 3; for (let i = -w; i <= w; i++) R.pset(x + i, 93 - j, i === w ? c_mez(c, hex('#000000'), 0.3) : c); } R.rect(x - 2, 93 - hh, x + 2, 93 - hh, L('#a83a2a')); }
      for (let k = 0; k < 6; k++) { const x = 22 + k * 15; R.linea(x, 66, x, 74, L('#8a7040')); R.rect(x - 3, 75, x + 3, 80, L('#6a4a2a')); R.rect(x - 3, 75, x + 3, 75, L('#8a6a3a')); R.linea(x - 3, 77, x + 3, 77, L('#c83a2a')); }
      R.rect(10, 130, 116, 133, L('#b07a4a')); R.rect(10, 130, 116, 130, L('#d0a070')); c_tablas(R, 12, 134, 114, 160, L('#8a5a36'), L('#5a3a22'), L('#a87a4e'), 6, false);
      for (let i = 12; i <= 114; i++) R.pset(i, 161, c_mez(L('#6a665c'), hex('#000000'), 0.4));
      // el hornillo de barro con la tetera de hierro, las teteras de barro, las tazas y los ladrillos de té
      R.rect(18, 118, 34, 129, L('#a8603a')); R.rect(18, 118, 34, 119, L('#c87a4a')); R.rect(22, 123, 30, 127, L('#2a1a14')); R.rect(23, 125, 29, 127, noche || hora === 'atardecer' ? hex('#ff8a2a') : L('#e8602a')); R.rect(34, 118, 34, 129, L('#7a4026'));
      R.disco(26, 113, 5, L('#2a2a2e')); R.rect(21, 113, 31, 117, L('#2a2a2e')); R.pset(24, 110, L('#5a5a62')); R.linea(31, 112, 35, 109, L('#2a2a2e')); R.linea(22, 108, 30, 108, L('#4a4a4e')); R.pset(22, 109, L('#4a4a4e')); R.pset(30, 109, L('#4a4a4e'));
      for (const x of [48, 62]) { R.disco(x, 126, 3.5, L('#7a3a22')); R.rect(x - 1, 121, x + 1, 122, L('#5a2a1a')); R.linea(x + 3, 125, x + 6, 123, L('#7a3a22')); R.pset(x - 1, 124, L('#a8603a')); }
      for (const x of [74, 81, 88, 95]) { R.rect(x - 2, 126, x + 2, 129, L('#f0f0f4')); R.rect(x - 2, 126, x + 2, 126, L('#3a6a5a')); }
      for (let k = 0; k < 3; k++) { R.rect(100 + k * 3, 123 - k * 2, 110 - k * 2, 129 - k * 2, L('#5a3a22')); R.rect(100 + k * 3, 123 - k * 2, 110 - k * 2, 123 - k * 2, L('#7a5a3a')); }
      V.faroles.push({ x: 62, y: 66, l: 3, r: 4, col: 'rojo', fase: 0.8 });
      // la mesa del comerciante con la balanza, los lingotes de plata y el ábaco
      R.rect(196, 134, 284, 137, L('#8a5a36')); R.rect(196, 134, 284, 134, L('#b07a4a')); R.rect(198, 138, 282, 141, L('#5a3a22'));
      for (const x of [199, 279]) { R.rect(x, 141, x + 3, 160, L('#5a3a22')); R.rect(x, 141, x, 160, L('#8a5a36')); }
      for (let i = 196; i <= 286; i++) R.pset(i, 161, c_mez(L('#6a665c'), hex('#000000'), 0.35));
      R.rect(236, 130, 244, 133, L('#5a3a22')); R.rect(239, 100, 241, 130, L('#3a2a1a')); R.rect(238, 98, 242, 99, L('#d8a838'));
      for (const [x, y] of [[204, 133], [212, 133], [208, 130]]) { R.rect(x - 3, y - 2, x + 3, y, L('#c8ccd4')); R.rect(x - 4, y - 3, x - 3, y - 2, L('#e8ecf0')); R.rect(x + 3, y - 3, x + 4, y - 2, L('#e8ecf0')); R.pset(x, y - 2, L('#ffffff')); R.rect(x - 2, y, x + 2, y, L('#8a90a0')); }
      { const x0 = 262, x1 = 282, y0 = 122, y1 = 133; R.rect(x0, y0, x1, y1, L('#5a3a22')); R.rect(x0 + 1, y0 + 1, x1 - 1, y1 - 1, L('#2a1a14')); R.rect(x0 + 1, y0 + 4, x1 - 1, y0 + 4, L('#5a3a22'));
        for (let r = 0; r < 5; r++) { const y = r === 0 ? y0 + 2 : y0 + 5 + r * 2; R.rect(x0 + 1, y, x1 - 1, y, L('#4a3a2a')); for (let i = 0; i < 6; i++) R.pset(x0 + 3 + i * 3 + (h(r, i, 88) < 0.4 ? 1 : 0), y, L('#c84a2a')); } }
      // cestas de té y de mercancía al pie de la mesa
      c_cesta(R, 216, 160, 8, 9, hora, L('#4a6a2a')); c_cesta(R, 232, 160, 7, 7, hora, L('#c8a060'));
    },
  ],
  vida(R, t, V, o) {
    const hora = V.hora;
    if (hora === 'noche') c_estrellas(R, V, t, 70);
    c_nubes(R, V, t, hora, 60, 7); c_aves(R, V, t, hora);
    c_agua(R, V, t, hex(hora === 'dia' ? '#d8ece0' : '#f8d090'), hex('#1e3a34'));
    // un junco mercante que pasa por el río, por detrás del sampán amarrado y del muelle
    const s = c_sprite(R, 'juncoCerca' + hora, (Rr) => c_juncoM(Rr, 0, 90, 116, 0.62, hora, { mastiles: [[0.18, 0.6], [0.46, 1], [0.74, 0.8]] }));
    c_pegar(R, V, s, 340 - ((t * 9) % 520), 0, 2);
    // el toldo de rayas que ondea, el vapor del hornillo y la balanza que oscila
    const L = (c) => c_luz(c, hora);
    for (let x = 6; x <= 120; x++) { const sag = Math.sin((x - 6) / 114 * Math.PI) * 3, y0 = Math.round(50 + sag), y1 = Math.round(64 + sag + Math.sin(t * 3 + x * 0.3) * 0.8 + ((x - 6) % 10 < 5 ? 1 : 0)), roja = Math.floor((x - 6) / 6) % 2 === 0;
      for (let y = y0; y <= y1; y++) R.pset(x, y, y === y1 ? L(roja ? '#7a1a1a' : '#b8a888') : roja ? L(y < y0 + 3 ? '#e04a3a' : '#c8302a') : L(y < y0 + 3 ? '#fff4e0' : '#f0e4c8')); R.pset(x, y1 + 1, c_mez(R.pget(x, y1 + 1), hex('#000000'), 0.3)); }
    R.linea(6, 50, 120, 50, L('#5a3a22'));
    const P = (x, y, c) => { x = Math.round(x); y = Math.round(y); R.pset(x, y, c_mez(R.pget(x, y), c, 0.55)); };
    for (let k = 0; k < 7; k++) { const u = ((t * 0.45 + k / 7) % 1), x = 34 + Math.sin(u * 7 + t) * 2 + u * 4, y = 108 - u * 40; if (u < 0.9) { P(x, y, hex('#ffffff')); if (u > 0.2) { P(x + 1, y, hex('#f0f0f0')); P(x, y - 1, hex('#f0f0f0')); } } }
    { const inc = (o.balanza ?? 0) * 0.12 + Math.sin(t * 2.2) * 0.05 * Math.exp(-((t % 6) / 3)), c = Math.cos(inc), sn = Math.sin(inc), bx0 = 240 - 19 * c, by0 = 100 - 19 * sn, bx1 = 240 + 19 * c, by1 = 100 + 19 * sn;
      R.linea(bx0, by0, bx1, by1, L('#c8a058')); R.linea(bx0, by0 + 1, bx1, by1 + 1, L('#8a6a3a')); R.pset(240, 99, L('#f4d878'));
      for (const [px, py, k] of [[bx0, by0, 0], [bx1, by1, 1]]) { const py2 = py + 26; R.linea(px, py + 1, px - 5, py2, L('#8a7a5a')); R.linea(px, py + 1, px + 5, py2, L('#8a7a5a'));
        R.rect(px - 7, py2, px + 7, py2 + 1, L('#c8a058')); R.rect(px - 5, py2 + 2, px + 5, py2 + 2, L('#8a6a3a')); R.pset(px - 6, py2, L('#f4d878'));
        if (k === 0) { R.rect(px - 3, py2 - 2, px + 3, py2 - 1, L('#c8ccd4')); R.pset(px, py2 - 2, L('#ffffff')); } else for (let i = -4; i <= 4; i++) R.pset(px + i, py2 - 1 - (Math.abs(i) < 3 ? 1 : 0), L(i & 1 ? '#e8dcc0' : '#d8c8a0')); } }
    for (const f of V.faroles) c_farol(R, f, Math.sin(t * 1.6 + f.fase) * 0.25, hora, t);
  },
  delante(R, t, hora, o) {
    const L = (c) => c_luz(c, hora);
    c_cesta(R, 18, 180, 16, 13, hora, L('#3a5a2a'));
    R.rect(284, 164, 319, 180, L('#8a5a36')); for (let y = 166; y < 180; y += 4) R.rect(284, y, 319, y, L('#5a3a22')); R.rect(284, 164, 319, 164, L('#b07a4a')); R.rect(284, 164, 285, 180, L('#5a3a22')); R.linea(286, 166, 318, 178, L('#6a4a2a')); R.linea(286, 178, 318, 166, L('#6a4a2a'));
  },
};

// la mezcla de dos colores (k = 0 el primero, 1 el segundo)
const c_mez = (a, b, k) => { let r = 0; for (const s of [0, 8, 16]) r |= Math.round(((a >>> s) & 255) * (1 - k) + ((b >>> s) & 255) * k) << s; return (r | 0xff000000) >>> 0; };

// el color c bajo la luz de la hora; f es cuánta penumbra le llega (0 = lo alumbra un farol)
const c_HORA = { noche: ['#0c1030', 0.6], atardecer: ['#5a2a48', 0.3], dia: ['#000000', 0] };

const c_luz = (c, hora, f = 1) => { const [m, k] = c_HORA[hora] ?? c_HORA.dia; c = typeof c === 'string' ? hex(c) : c; return k ? c_mez(c, hex(m), Math.min(0.9, k * f)) : c; };

// pset que respeta la capa: solo pinta donde la capa del decorado es ≤ max (0 cielo, 1 fondo, 2 agua, 3 medio, 4 cerca)
const c_pM = (R, V, max) => (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; const i = y * 320 + x; if (V.capa[i] <= max) R.buf[i] = c; };

// construye la vista: pinta sus capas en un búfer de R.nuevo(), apunta la capa de cada píxel y calcula el reflejo del agua
// (cada píxel de agua refleja lo que tiene encima en su columna, cada vez más mezclado con el agua según se aleja)
function c_construir(R, def, hora) {
  const img = R.nuevo(), capa = new Uint8Array(320 * 180), V = { img, capa, hora, faroles: [], ventanas: [], luces: [], gente: [] };
  const prev = R.usar(img);
  let foto = img.slice();
  def.capas.forEach((pinta, n) => { pinta(R, V, hora); for (let i = 0; i < img.length; i++) if (img[i] !== foto[i]) capa[i] = n; foto = img.slice(); });
  // el reflejo: con los farolillos colgados en reposo, para que también se reflejen
  const tmp = img.slice(); R.usar(tmp); for (const f of V.faroles) c_farol(R, f, 0, hora, 0); R.usar(img);
  const refl = new Uint32Array(320 * 180); let ay0 = 180, ay1 = 0;
  for (let x = 0; x < 320; x++) { let yw = -1;
    for (let y = 0; y < 180; y++) { const i = y * 320 + x; if (capa[i] !== 2) { yw = y; continue; }
      ay0 = Math.min(ay0, y); ay1 = Math.max(ay1, y);
      const d = y - yw, sy = 2 * yw + 1 - y; let c = img[i];
      if (yw >= 0 && sy >= 0 && capa[sy * 320 + x] !== 2 && capa[yw * 320 + x] <= 3) c = c_mez(tmp[sy * 320 + x], c, Math.min(0.88, (V.reflK ?? 0.45) + d * 0.014));
      refl[i] = c; } }
  Object.assign(V, { refl, ay0, ay1 });
  R.usar(prev);
  return V;
}

// el agua de cada fotograma: los reflejos ondulan (más cuanto más cerca) y corren rizos de luz y de sombra
function c_agua(R, V, t, cL, cS) {
  const B = R.buf, { capa, refl } = V, n = Math.max(1, V.ay1 - V.ay0);
  for (let y = V.ay0; y <= V.ay1; y++) { const p = (y - V.ay0) / n, A = 0.5 + p * 1.8, v = (6 + p * 14) * ((y & 1) ? 1 : -0.7), f = y * 0.9 + t * 2.2;
    for (let x = 0; x < 320; x++) { const i = y * 320 + x; if (capa[i] !== 2) continue;
      const dx = Math.round(Math.sin(f + (x >> 4) * 0.8) * A), j = i + dx;
      let c = x + dx >= 0 && x + dx < 320 && capa[j] === 2 ? refl[j] : refl[i];
      const q = h(Math.floor((x + t * v) / (4 + p * 6)), y, 7);
      if (q > 0.94) c = c_mez(c, cL, 0.45); else if (q < 0.07) c = c_mez(c, cS, 0.4);
      B[i] = c; } }
}

// un degradado vertical tramado (Bayer 4×4) entre los colores cols, de y0 a y1, con motas sueltas de textura
function c_degradado(R, y0, y1, cols, k = 0) {
  const n = cols.length - 1;
  for (let y = y0; y <= y1; y++) { const u = (y - y0) / Math.max(1, y1 - y0) * n, i = Math.min(n - 1, Math.floor(u)), f = u - i;
    for (let x = 0; x < 320; x++) { let c = f > R.b4(x, y) ? cols[i + 1] : cols[i]; if (h(x, y, 40 + k) < 0.012) c = c_mez(c, cols[Math.min(n, i + 1)], 0.6); R.pset(x, y, c); } }
}

// el cielo de la hora (estático): degradado, estrellas y luna de noche, el sol bajo al atardecer
const c_CIELOS = { noche: ['#0a0e2a', '#10163a', '#18204a', '#242c5a', '#3a3462', '#4a3a5e'], atardecer: ['#3a3a72', '#6a4a7e', '#b85a72', '#e8784a', '#f8a850', '#f8d080'],
  dia: ['#4a8ad0', '#64a2dc', '#80b8e6', '#a2ccec', '#c4dcea', '#d8e4dc'] };

function c_cielo(R, V, hora, y1, sol = [236, 18]) {
  c_degradado(R, 0, y1, c_CIELOS[hora].map(hex), 1);
  if (hora === 'noche') {
    for (let k = 0; k < 70; k++) { const x = Math.round(h(k, 1, 41) * 319), y = Math.round(h(k, 2, 41) * y1 * 0.8); if (x > 276 && y < 46) continue; if (x > 18 && x < 172 && y < 22) continue; R.pset(x, y, h(k, 3, 41) < 0.3 ? hex('#c8ccf0') : hex('#6a70a8')); }
    const [mx, my] = sol; R.halo(mx, my, 16, [hex('#1e2650'), hex('#283062'), hex('#343c70')], 1.1);
    R.disco(mx, my, 6, hex('#f4ecd0')); R.disco(mx + 2, my - 1, 5, hex('#e0d8bc')); R.disco(mx + 3, my - 2, 4, hex('#f8f2dc'));
    for (const [dx, dy] of [[-2, 1], [-3, -1], [0, 3], [1, -3]]) R.pset(mx + dx, my + dy, hex('#cfc4a4'));
  } else if (hora === 'atardecer') { const [sx, sy] = sol; R.halo(sx, sy, 26, [hex('#f0905a'), hex('#f8b060'), hex('#fcd07a')], 1.0); R.disco(sx, sy, 9, hex('#fde8a0')); R.disco(sx, sy, 7, hex('#fff6d0')); }
  else { const [sx, sy] = sol; R.halo(sx, sy, 18, [hex('#a8d0ee'), hex('#c8e2f4'), hex('#e8f2f8')], 1.0); R.disco(sx, sy, 6, hex('#fff8dc')); R.disco(sx, sy, 4, hex('#ffffff')); }
}

// las nubes de cada fotograma (tres capas a tres velocidades, tres tonos: sombra, cuerpo y luz), solo sobre el cielo
const c_NUBES = { noche: ['#1a2046', '#262e5c', '#3e4678'], atardecer: ['#8a4a72', '#d07070', '#f8b878'], dia: ['#b4c8de', '#e4eef6', '#ffffff'] };

function c_nubes(R, V, t, hora, yMax, n = 7) {
  const [cS, c, cL] = c_NUBES[hora].map(hex), P = c_pM(R, V, 0);
  for (let k = 0; k < n; k++) { const capaN = k % 3, v = [0.6, 1.3, 2.4][capaN], w = [26, 34, 44][capaN] * (0.7 + h(k, 4, 43) * 0.6);
    const x = ((h(k, 1, 43) * 420 + t * v) % 420 + 420) % 420 - 50, y = 18 + h(k, 2, 43) * (yMax - 30) + capaN * 4;
    const bultos = [[-0.4, 0.15, 0.32], [-0.12, -0.1, 0.42], [0.18, -0.02, 0.38], [0.42, 0.18, 0.28]];
    for (const [tono, dy0, fr] of [[cS, 1.5, 1], [c, 0, 0.92], [cL, -1.4, 0.55]]) for (const [bx, by, br] of bultos) {
      const r = br * w * fr * 0.62, cx = x + bx * w + (tono === cL ? -1 : 0), cy = y + by * w * 0.5 + dy0;
      for (let yy = Math.floor(cy - r * 0.6); yy <= cy + r * 0.6; yy++) for (let xx = Math.floor(cx - r); xx <= cx + r; xx++) { const dx = xx + 0.5 - cx, dy = (yy + 0.5 - cy) * 1.7; if (dx * dx + dy * dy <= r * r && (tono !== cL || ((xx + yy) & 1) === 0 || dy < -r * 0.3)) P(xx, yy, tono); } } }
}

// estrellas que titilan (solo en el cielo libre)
function c_estrellas(R, V, t, y1) { const P = c_pM(R, V, 0); for (let k = 0; k < 22; k++) { const x = Math.round(h(k, 1, 41) * 319), y = Math.round(h(k, 2, 41) * y1 * 0.8); if ((x > 276 && y < 46) || (x > 18 && x < 172 && y < 22)) continue; const b = Math.sin(t * (1.1 + (k % 4) * 0.6) + k * 2.3); if (b > 0.75) { P(x, y, hex('#ffffff')); P(x + 1, y, hex('#8a90c8')); P(x - 1, y, hex('#8a90c8')); } else if (b < -0.6) P(x, y, hex('#3a4274')); } }

// un tejado chino de teja (x0–x1 el alero, y su línea, a la altura hasta la cumbrera): faldón cóncavo con las tejas en
// canal (luz y sombra), el alero que se levanta en las puntas, la cumbrera con sus remates enroscados
function c_tejado(R, x0, x1, y, a, cT, cTS, cTL, cC) {
  const vuelo = Math.max(2, Math.round(a * 0.45));
  for (let yy = y - a; yy <= y; yy++) { const u = (yy - (y - a)) / a, ins = Math.round((1 - u) * (1 - u) * a * 1.1) + 1;
    for (let x = x0 + ins; x <= x1 - ins; x++) { const m = (x - x0) % 3; R.pset(x, yy, m === 0 ? cTS : m === 1 && u < 0.85 ? cTL : cT); } }
  R.rect(x0 + 1, y, x1 - 1, y, cTS); R.rect(x0 + 2, y + 1, x1 - 2, y + 1, c_mez(cTS, hex('#000000'), 0.4));
  for (let k = 0; k <= vuelo; k++) { R.pset(x0 - k + 1, y - Math.round(k * k / vuelo) - 1, cT); R.pset(x1 + k - 1, y - Math.round(k * k / vuelo) - 1, cT); R.pset(x0 - k + 1, y - Math.round(k * k / vuelo), cTS); R.pset(x1 + k - 1, y - Math.round(k * k / vuelo), cTS); }
  const xc0 = x0 + Math.round(a * 1.1) + 1, xc1 = x1 - Math.round(a * 1.1) - 1;
  R.rect(xc0, y - a - 2, xc1, y - a, cC); R.rect(xc0, y - a - 2, xc1, y - a - 2, cTL);
  for (const [xe, d] of [[xc0, -1], [xc1, 1]]) { R.pset(xe, y - a - 3, cC); R.pset(xe + d, y - a - 4, cC); R.pset(xe + d * 2, y - a - 4, cC); R.pset(xe + d * 2, y - a - 3, cTL); }
}

// la pagoda de n pisos (x el eje, base su pie, w el ancho del piso de abajo): paredes con su ventana en arco, aleros
// curvos en cada piso y el remate en aguja; con luz, las ventanas encendidas y un farolillo en cada punta de alero
function c_pagoda(R, x, base, n, w, cP, cPS, cT, cTS, cTL, luz) {
  let y = base;
  for (let k = 0; k < n; k++) { const ww = Math.round(w * (1 - k * 0.09)), hh = Math.round(8 - k * 0.4);
    R.rect(x - (ww >> 1) + 2, y - hh, x + (ww >> 1) - 2, y, cP); R.rect(x + (ww >> 1) - 4, y - hh, x + (ww >> 1) - 2, y, cPS);
    R.rect(x - 1, y - hh + 2, x + 1, y - 1, luz && h(k, 1, 44) < 0.7 ? hex('#f0b850') : hex('#1a1a2a')); R.pset(x, y - hh + 1, luz ? hex('#c88a30') : hex('#1a1a2a'));
    c_tejado(R, x - (ww >> 1) - 2, x + (ww >> 1) + 2, y - hh, 3, cT, cTS, cTL, cTS);
    if (luz) { R.pset(x - (ww >> 1) - 3, y - hh - 1, hex('#ff7040')); R.pset(x + (ww >> 1) + 3, y - hh - 1, hex('#ff7040')); }
    y -= hh + 3; }
  R.linea(x, y, x, y - 7, cTS); for (const yy of [y - 2, y - 4]) R.rect(x - 1, yy, x + 1, yy, cTL); R.pset(x, y - 8, cTL);
  return y - 8;
}

// un farolillo colgado (f = { x, y ancla, l cordón, r radio, col 'rojo'|'oro', luz }) girado ang: el cordón, el cuerpo
// de papel o seda con sus costillas, la luz de dentro, las tapas de laca y la borla
const c_FAROL = { rojo: ['#5a1218', '#a82224', '#e84a2a', '#ffa850', '#fff0b0'], oro: ['#6a3e12', '#b8781e', '#f0b030', '#ffe080', '#fff8e0'] };

function c_farol(R, f, ang, hora, t) {
  const [cK, cS, c, cL, cN] = c_FAROL[f.col ?? 'rojo'].map(hex), enc = (f.luz ?? hora !== 'dia');
  const bx = f.x + Math.sin(ang) * f.l, by = f.y + Math.cos(ang) * f.l, r = f.r, ry = Math.round(r * 1.2), cx = Math.round(bx), cy = Math.round(by + ry + 1);
  R.linea(f.x, f.y, cx, cy - ry - 1, hex('#2a1a1a'));
  const parpa = enc ? 0.85 + 0.15 * Math.sin(t * 9 + f.x) : 0;
  for (let j = -ry; j <= ry; j++) { const wj = Math.round(r * Math.sqrt(1 - (j / (ry + 0.6)) ** 2));
    for (let i = -wj; i <= wj; i++) { const d = Math.hypot(i / (r + 0.5), j / (ry + 0.5));
      let col = d > 0.86 ? cK : i > wj * 0.4 ? cS : c;
      if (enc && d < 0.62 * parpa && i < wj * 0.4) col = d < 0.3 ? cN : cL;
      if (!enc && i < -wj * 0.3 && j < 0) col = cL;
      if ((j + ry) % 3 === 0 && d > 0.2 && Math.abs(j) < ry) col = c_mez(col, cK, 0.45);
      R.pset(cx + i, cy + j, col); } }
  R.rect(cx - Math.ceil(r * 0.5), cy - ry - 1, cx + Math.ceil(r * 0.5), cy - ry, hex('#1e1416')); R.rect(cx - Math.ceil(r * 0.5), cy + ry, cx + Math.ceil(r * 0.5), cy + ry + 1, hex('#1e1416'));
  R.pset(cx - 1, cy - ry - 1, hex('#d8a838'));
  const bl = Math.round(Math.sin(ang) * 2); R.linea(cx, cy + ry + 2, cx - bl, cy + ry + 4 + Math.round(r * 0.4), c); R.pset(cx - bl, cy + ry + 5 + Math.round(r * 0.4), hex('#d8a838'));
}

// el resplandor de una luz (aclara hacia col lo que ya hay, tramado): para farolillos y ventanas, al construir
function c_resplandor(R, cx, cy, rad, col, k = 0.5) {
  for (let y = Math.floor(cy - rad); y <= cy + rad; y++) for (let x = Math.floor(cx - rad); x <= cx + rad; x++) { const g = 1 - Math.hypot(x - cx, (y - cy) * 1.2) / rad; if (g > 0 && g * 1.4 > R.b4(x, y)) { const p = R.pget(x, y); if (p) R.pset(x, y, c_mez(p, col, k * g)); } }
}

// una celosía (x0, y0)–(x1, y1): el marco y la trama de listones en cuadrícula y rombos, sobre la luz de dentro
// (encendida: luz y luzL, las dos que las siluetas pueden tapar) o el papel apagado
function c_celosia(R, V, x0, y0, x1, y1, marco, listo, luz, luzL, silueta = true) {
  R.rect(x0, y0, x1, y1, marco);
  for (let y = y0 + 1; y < y1; y++) for (let x = x0 + 1; x < x1; x++) { const a = (x - x0) % 4, b = (y - y0) % 4, dg = ((x - x0) + (y - y0)) % 8;
    R.pset(x, y, a === 0 || b === 0 ? listo : dg === 4 && (x + y) % 2 ? listo : y - y0 < (y1 - y0) * 0.45 ? luzL : luz); }
  R.rect(x0, y1, x1, y1, c_mez(marco, hex('#000000'), 0.4));
  if (silueta) V.ventanas.push([x0 + 1, y0 + 1, x1 - 1, y1 - 1, luz, luzL]);
}

// las siluetas que pasan por detrás de las celosías encendidas (solo oscurecen la luz, no los listones)
function c_siluetas(R, V, t) {
  const B = R.buf;
  V.ventanas.forEach(([x0, y0, x1, y1, luz, luzL], k) => { const w = x1 - x0, per = 9 + (k % 4) * 3, u = ((t + k * 3.7) % per) / per; if (u > 0.55) return;
    const sx = x0 - 6 + u / 0.55 * (w + 12) * (k & 1 ? 1 : -1) + (k & 1 ? 0 : w + 12), hy = y0 + Math.max(2, Math.round((y1 - y0) * 0.25)), sh = c_mez(luz, hex('#3a1a1a'), 0.55);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = y * 320 + x; if (B[i] !== luz && B[i] !== luzL) continue;
      const dx = x - sx, dy = y - hy; if (dx * dx + dy * dy * 1.2 <= 6 || (y > hy + 2 && Math.abs(dx) <= 3 + (y - hy - 2) * 0.5)) B[i] = sh; } });
}

// una figurita de fondo (8–12 px): sombrero cónico o moño, cuerpo de algodón, piernas que andan; carga: 'balancin'
// (la pértiga al hombro con dos fardos que se mecen) o 'saco' (un saco a la espalda); P es el pset (con máscara)
function c_figurita(P, x, y, t, o = {}) {
  const s = o.s ?? 1, d = o.dir ?? 1, col = o.col ?? hex('#3a4a7a'), colS = c_mez(col, hex('#000000'), 0.35), piel = o.piel ?? hex('#d8a070'), H = Math.round(10 * s), paso = o.anda ? Math.floor(t * 6 + x) % 2 : 0;
  x = Math.round(x); y = Math.round(y);
  P(x - 1, y, colS); P(x + 1, y, colS); if (paso) { P(x - 2, y, colS); P(x + 1, y - 1, colS); } else { P(x - 1, y - 1, colS); P(x + 1, y - 1, colS); }
  for (let j = 2; j < Math.round(H * 0.65); j++) for (let i = -1; i <= 1; i++) P(x + i, y - j, i === d ? colS : col);
  const hy = y - Math.round(H * 0.65); P(x, hy, piel); P(x + d, hy, piel); P(x, hy - 1, piel);
  if (o.sombrero !== false) { for (let i = -2; i <= 2; i++) P(x + i, hy - 1, hex('#c8a868')); P(x, hy - 2, hex('#a8884a')); P(x - 1, hy - 2, hex('#d8bc7a')); }
  else { P(x, hy - 2, hex('#1c1424')); P(x - d, hy - 1, hex('#1c1424')); }
  if (o.carga === 'balancin') { const bal = Math.round(Math.sin(t * 6 + x) * 0.8); for (let i = -6; i <= 6; i++) P(x + i, hy + 2, hex('#a88a50'));
    for (const e of [-6, 6]) { P(x + e, hy + 3, hex('#5a4a3a')); for (let j = 0; j < 3; j++) for (let i = -1; i <= 1; i++) P(x + e + i + bal, hy + 5 + j, j === 0 ? hex('#e8dcc0') : hex('#c8b890')); } }
  else if (o.carga === 'saco') { for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) P(x - d * (2 + i) + d, hy + 1 + j, j === 0 ? hex('#f0e6cc') : i === 3 ? hex('#b8a87a') : hex('#e0d2a8')); }
}

// un barco de flores amarrado (x0–x1, agua su línea de flotación, s la escala): el casco lacado de negro con la franja
// dorada y la proa y la popa levantadas, el primer piso con columnas rojas, celosías y el balcón tallado con macetas de
// flores, su alero de teja, el segundo piso más estrecho con su tejado; apunta en V sus farolillos y sus ventanas
function c_barcoFlores(R, V, x0, x1, agua, s, hora, f = 1) {
  const L = (c) => c_luz(c, hora, f), noche = hora !== 'dia', luz = noche ? hex('#f0a848') : L('#7a3a2a'), luzL = noche ? hex('#ffd078') : L('#9a4a32');
  const cas = L('#2a1e22'), casL = L('#4a3a3a'), oro = L('#d8a838'), laca = L('#a8282a'), lacaS = L('#6a161a'), teja = L('#5a6a62'), tejaS = L('#36423c'), tejaL = L('#7a8a80');
  const hc = Math.round(9 * s), yd = agua - hc, w = x1 - x0;
  R.poligono([[x0 - 6 * s, yd - 4 * s], [x0 + 8 * s, yd], [x1 - 8 * s, yd], [x1 + 6 * s, yd - 5 * s], [x1 - 4 * s, agua + 1], [x0 + 4 * s, agua + 1]], cas);
  for (let y = yd + 2; y < agua; y += 3) R.linea(x0 + 4 * s, y, x1 - 4 * s, y, casL);
  R.rect(x0 + 2, yd + 1, x1 - 2, yd + 2, oro); R.rect(x0 + 2, agua - 1, x1 - 2, agua, L('#1a1216'));
  for (let x = x0 + 6; x < x1 - 6; x += 10) R.pset(x, yd + 1, L('#f4d878'));
  // primer piso
  const p1 = Math.round(18 * s), y1 = yd - p1, col = Math.max(10, Math.round(14 * s));
  R.rect(x0 + 2, y1, x1 - 2, yd, lacaS);
  for (let x = x0 + 4; x < x1 - 6; x += col) { const xa = x + 3, xb = Math.min(x1 - 4, x + col - 1); if (xb - xa > 3) c_celosia(R, V, xa, y1 + 3, xb, yd - Math.round(7 * s), oro, lacaS, luz, luzL, w > 70); }
  for (let x = x0 + 4; x < x1 - 2; x += col) { R.rect(x, y1, x + 1, yd, laca); R.pset(x, y1 + 1, oro); }
  // el balcón tallado con las macetas
  const yb = yd - Math.round(6 * s); R.rect(x0 - 2, yb, x1 + 2, yb, oro); R.rect(x0 - 2, yb + 1, x1 + 2, yb + 1, lacaS);
  for (let x = x0; x <= x1; x += 3) { R.linea(x, yb + 2, x, yd - 1, laca); if ((x - x0) % 6 === 0) R.pset(x, yb + 3, oro); }
  for (let x = x0 + 6; x < x1 - 4; x += Math.round(11 * s)) { R.rect(x, yb - 2, x + 2, yb - 1, L('#8a4a2a')); const fc = [L('#e84a6a'), L('#f0c040'), L('#f8f0f0'), L('#e86a3a')][Math.floor(h(x, 1, 45) * 4)]; R.pset(x, yb - 3, L('#3a7a3a')); R.pset(x + 2, yb - 3, L('#3a7a3a')); R.pset(x + 1, yb - 4, fc); R.pset(x, yb - 4, fc); R.pset(x + 2, yb - 5, fc); }
  // alero del primer piso
  const a1 = Math.max(4, Math.round(6 * s)); c_tejado(R, x0 - 4, x1 + 4, y1, a1, teja, tejaS, tejaL, tejaS);
  for (let x = x0 + 4; x < x1; x += col * 2) V.faroles.push({ x: x + 1, y: y1 + 1, l: 2, r: Math.max(2, Math.round(3 * s)), col: (x / col) & 1 ? 'oro' : 'rojo', fase: x * 0.3 });
  // segundo piso
  const m = Math.round(w * 0.2), p2 = Math.round(12 * s), y2 = y1 - a1 - p2 + 1;
  R.rect(x0 + m, y2, x1 - m, y1 - a1 + 1, lacaS);
  for (let x = x0 + m + 3; x < x1 - m - 6; x += col) c_celosia(R, V, x + 2, y2 + 2, Math.min(x1 - m - 3, x + col - 2), y1 - a1 - 1, oro, lacaS, luz, luzL, w > 70);
  for (let x = x0 + m; x <= x1 - m; x += col) R.rect(x, y2, x + 1, y1 - a1 + 1, laca);
  c_tejado(R, x0 + m - 5, x1 - m + 5, y2, Math.max(4, Math.round(7 * s)), teja, tejaS, tejaL, tejaS);
  V.faroles.push({ x: x0 + m - 3, y: y2 + 1, l: 2, r: Math.max(2, Math.round(3 * s)), col: 'rojo', fase: x0 }, { x: x1 - m + 3, y: y2 + 1, l: 2, r: Math.max(2, Math.round(3 * s)), col: 'rojo', fase: x1 });
  if (noche) { c_resplandor(R, (x0 + x1) / 2, yd - p1 / 2, w * 0.6, hex('#f08a3a'), 0.25); V.luces.push([x0 + w * 0.3, agua], [x0 + w * 0.7, agua]); }
  return { cubierta: yd, techo: y2 - 7 };
}

// un junco mercante (x0 popa – x1 proa, agua la flotación, s la escala): el casco de teca con la popa alta y el ojo
// pintado en la proa, las bordas, dos o tres mástiles con velas pardas de estera y sus listones de bambú, los cabos
function c_juncoM(R, x0, x1, agua, s, hora, o = {}) {
  const L = (c) => c_luz(c, hora, o.f ?? 1), te = L('#7a5032'), teS = L('#4a2e1a'), teL = L('#a87a4e'), vela = L(o.vela ?? '#a07850'), velaS = L('#6a4a30'), velaL = L('#c89a68'), bam = L('#d8c090');
  const hc = Math.round(12 * s), yd = agua - hc, w = x1 - x0;
  R.poligono([[x0 - 2 * s, yd - 12 * s], [x0 + 12 * s, yd - 9 * s], [x0 + 22 * s, yd], [x1 - 14 * s, yd], [x1 + 4 * s, yd - 6 * s], [x1 - 6 * s, agua + 1], [x0 + 8 * s, agua + 1]], te);
  for (let y = yd + 2; y < agua; y += 3) R.linea(x0 + 6 * s, y, x1 - 6 * s, y, teS);
  R.linea(x0 + 22 * s, yd, x1 - 14 * s, yd, teL); R.linea(x0 - 2 * s, yd - 12 * s, x0 + 22 * s, yd, teL);
  R.rect(x0 + 1, agua - 2, x1 - 6, agua, L('#2a2a22'));
  R.disco(x1 - 12 * s, yd + 4 * s, 1.6 * s, L('#e8e0cc')); R.disco(x1 - 11.5 * s, yd + 4 * s, 0.8 * s, L('#1e1e24')); R.pset(x1 - 14 * s, yd + 2 * s, L('#c8302a')); R.pset(x1 - 10 * s, yd + 2 * s, L('#c8302a'));
  R.rect(x0 + 4 * s, yd - 16 * s, x0 + 22 * s, yd - 9 * s, teS); R.rect(x0 + 6 * s, yd - 14 * s, x0 + 20 * s, yd - 10 * s, L('#5a3a22'));
  for (let x = x0 + 6 * s; x < x0 + 20 * s; x += 3) R.pset(x, yd - 12 * s, teL);
  c_tejado(R, x0 + 3 * s, x0 + 23 * s, yd - 16 * s, Math.max(2, Math.round(3 * s)), L('#5a4a3a'), L('#3a2e24'), L('#7a6a54'), L('#3a2e24'));
  const mast = o.mastiles ?? [[0.42, 1], [0.7, 0.78]], tops = [];
  for (const [u, a] of mast) { const mx = Math.round(x0 + w * u), top = Math.round(yd - 84 * s * a); tops.push([mx, top]);
    const vy0 = top + 4, vy1 = yd - 6 * s, vw = Math.round(30 * s * a);
    R.poligono([[mx - 3, vy0], [mx + vw * 0.55, vy0 - 2], [mx + vw, vy1 - (vy1 - vy0) * 0.1], [mx + vw * 0.85, vy1], [mx - 3, vy1]], vela);
    for (let y = vy0; y <= vy1; y++) for (let x = mx - 3; x <= mx + vw; x++) { const p = R.pget(x, y); if (p !== vela) continue; const u2 = (x - mx) / vw; if (u2 > 0.72) R.pset(x, y, velaS); else if (u2 < 0.12) R.pset(x, y, velaL); else if (h(x >> 1, y, 46) < 0.06) R.pset(x, y, velaS); }
    for (let y = vy0 + 5; y < vy1; y += Math.max(4, Math.round(7 * s))) R.linea(mx - 3, y, mx + vw * (0.55 + 0.4 * (y - vy0) / (vy1 - vy0)), y - 1, bam);
    R.linea(mx, top, mx, yd, teS); R.linea(mx + 1, top + 2, mx + 1, yd, teL);
    R.linea(mx - 1, top + 1, mx - Math.round(14 * s), yd - 1, c_mez(teS, vela, 0.4));
    for (let k = 0; k < 3; k++) { const yy = vy0 + (vy1 - vy0) * (0.3 + k * 0.25); R.linea(mx + vw * (0.6 + 0.12 * k), yy, mx + vw * 0.5 + 6 * s, yd - 1, c_mez(L('#4a3a2a'), vela, 0.45), 2); } }
  if (o.bandera) { const [mx, top] = tops[0]; R.rect(mx + 1, top, mx + 6, top + 3, L(o.bandera)); }
  return { cubierta: yd, tops, popa: [x0 + 12 * s, yd - 16 * s] };
}

// un sampán pequeño con su toldo de estera curvo y su remero de pie a popa (P con máscara); farol: un farolillo a proa
function c_sampanP(P, x, agua, t, d, hora, farol) {
  const L = (c) => c_luz(c, hora), ca = L('#5a3a22'), caL = L('#8a6038'), est = L('#a88a58'), estS = L('#6a5432');
  for (let i = -12; i <= 12; i++) { const yy = agua - 3 + Math.round(Math.abs(i) > 9 ? -(Math.abs(i) - 9) : 0); for (let y = yy; y <= agua; y++) P(x + i, y, y === yy ? caL : ca); }
  for (let i = -5; i <= 4; i++) { const top = agua - 8 + Math.round((i * i) / 12); for (let y = top; y < agua - 3; y++) P(x + i * d, y, (i + 6) % 3 === 0 ? estS : est); }
  const rx = x - 10 * d, rm = Math.sin(t * 2.4 + x) * 2; c_figurita(P, rx, agua - 3, t, { col: L('#3a4a6a'), sombrero: true, s: 0.9 });
  P(rx + rm, agua - 9, L('#8a6a3a')); for (let k = 0; k < 7; k++) P(rx + rm * (1 - k / 7) - d * k * 0.6, agua - 9 + k * 1.5, L('#8a6a3a'));
  if (farol) { const fx = x + 11 * d, fy = agua - 10 + Math.round(Math.sin(t * 2) * 0.5); P(fx, agua - 4, L('#3a2a1a')); P(fx, agua - 6, L('#3a2a1a')); for (const [i, j, c] of [[0, -8, '#ffd070'], [-1, -8, '#e84a2a'], [1, -8, '#e84a2a'], [0, -9, '#ffa850'], [0, -7, '#e84a2a']]) P(fx + i, agua + j, hex(c)); P(fx, fy, hex('#2a1a1a')); }
}

// el humo de una cocina o de un incensario (bolitas que suben, crecen, se tuercen y se desvanecen), con máscara
function c_humo(P, x, y, t, c, n = 6, alto = 24) {
  for (let k = 0; k < n; k++) { const u = ((t * 0.35 + k / n) % 1), yy = y - u * alto, xx = x + Math.sin(u * 5 + t * 0.7) * 2 + u * 6, r = 0.8 + u * 2.2;
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r && h(Math.round(xx + i), Math.round(yy + j), Math.floor(t * 4)) > u * 0.8) P(xx + i, yy + j, c); }
}

// tablas de madera horizontales (x0–x1, y0–y1): juntas, vetas, clavos y el canto de luz; tablones más anchos abajo si persp
function c_tablas(R, x0, y0, x1, y1, c, cS, cL, k = 0, persp = false) {
  R.rect(x0, y0, x1, y1, c);
  let y = y0, n = 0;
  while (y < y1) { const alto = persp ? 3 + Math.round((y - y0) / 6) : 5; R.rect(x0, y, x1, y, cS); R.rect(x0, y + 1, x1, y + 1, cL);
    for (let g = 0; g < 3; g++) { const gy = y + 2 + Math.round(h(n, g, 47 + k) * (alto - 3)); let x = x0 + Math.round(h(n, g + 5, 47 + k) * 20); while (x < x1 && gy < y1) { const Lg = 6 + Math.round(h(x, gy, 48 + k) * 22); R.rect(x, gy, Math.min(x1, x + Lg), gy, h(x, g, 49) < 0.5 ? cS : c_mez(c, cL, 0.5)); x += Lg + 4 + Math.round(h(x, gy, 50) * 14); } }
    const off = Math.round(h(n, 3, 51 + k) * 60); for (let x = x0 + off; x <= x1; x += 52 + Math.round(h(x, n, 52) * 30)) { R.rect(x, y + 1, x, Math.min(y1, y + alto - 1), cS); R.pset(x + 2, y + 2, c_mez(cS, hex('#000000'), 0.3)); R.pset(x - 2, y + 2, c_mez(cS, hex('#000000'), 0.3)); }
    y += alto; n++; }
}

// losas de granito (x0–x1, y0–y1) en hiladas que crecen hacia delante, con juntas, motas, desgaste y alguna mancha
function c_losas(R, x0, y0, x1, y1, c, cS, cL, k = 0) {
  R.rect(x0, y0, x1, y1, c); let y = y0, f = 0;
  while (y <= y1) { const alto = 3 + Math.round((y - y0) / 5), anchoL = 14 + alto * 3, dx = (f & 1) * Math.round(anchoL / 2);
    R.rect(x0, y, x1, y, cS);
    for (let x = x0 - dx; x <= x1; x += anchoL) { R.rect(x, y, x, Math.min(y1, y + alto), cS); R.rect(x + 1, y + 1, Math.min(x1, x + anchoL - 2), y + 1, cL); if (h(x, f, 53 + k) < 0.25) for (let j = 2; j < alto; j++) for (let i = 2; i < anchoL - 2; i += 2) if (h(x + i, y + j, 54) < 0.3) R.pset(x + i, y + j, c_mez(c, cS, 0.5)); }
    for (let i = 0; i < 70; i++) R.pset(x0 + Math.round(h(i, f, 55 + k) * (x1 - x0)), y + 1 + Math.round(h(i, f, 56 + k) * alto), h(i, f, 57) < 0.5 ? cS : cL);
    for (let i = 0; i < 4; i++) { let gx = x0 + Math.round(h(i, f, 89 + k) * (x1 - x0)), gy = y + 1; for (let j = 0; j < alto + 4; j++) { R.pset(gx, gy, cS); gx += h(gx, gy, 90) < 0.5 ? 1 : -1; gy += h(gx, gy, 91) < 0.6 ? 1 : 0; if (gy > y + alto) break; } }
    for (let x = x0; x <= x1; x += 2) if (h(x, f, 92 + k) < 0.12) R.pset(x, y, c_mez(cS, hex('#4a6a3a'), 0.5));
    y += alto + 1; f++; }
}

// un saco de arroz o de sal (x el centro, y su base): la arpillera con su trama, la boca atada, luz y sombra
function c_saco(R, x, y, w, alto, c, cS, cL) {
  x = Math.round(x); y = Math.round(y);
  for (let j = 0; j < alto; j++) { const u = j / alto, ww = Math.round(w * (0.82 + 0.18 * Math.sin(Math.PI * Math.min(1, u * 1.1)))); for (let i = -ww; i <= ww; i++) { let cc = i > ww * 0.45 ? cS : i < -ww * 0.4 && j > 1 ? cL : c; if ((i + j) % 3 === 0 && (i & 1)) cc = c_mez(cc, cS, 0.35); R.pset(x + i, y - j, cc); } }
  R.rect(x - 2, y - alto - 1, x + 2, y - alto, cS); R.pset(x - 1, y - alto - 2, c); R.pset(x + 1, y - alto - 2, c);
  R.rect(x - w + 1, y + 1, x + w - 1, y + 1, c_mez(cS, hex('#000000'), 0.4));
  if (h(x, y, 58) < 0.5) { R.rect(x - 3, y - Math.round(alto * 0.55), x + 3, y - Math.round(alto * 0.45), hex('#a83a2a')); }
}

// una cesta de bambú (x centro, y base, w medio ancho): el trenzado en damero, el borde y su sombra; carga: color de lo de dentro
function c_cesta(R, x, y, w, alto, hora, carga) {
  const L = (c) => c_luz(c, hora, 0.8), c = L('#c8a060'), cS = L('#8a6a3a'), cL = L('#e8c888');
  x = Math.round(x); y = Math.round(y);
  if (carga) for (let i = -w + 1; i < w; i++) { const hh = Math.round(2 * Math.cos(i / w * 1.4)); for (let j = 0; j <= hh; j++) R.pset(x + i, y - alto - j, (i + j) & 1 ? carga : c_mez(carga, hex('#ffffff'), 0.25)); }
  for (let j = 0; j < alto; j++) { const ww = Math.round(w - (alto - j) * 0.0 - (j < 2 ? 1 - j * 0.5 : 0)); for (let i = -ww; i <= ww; i++) R.pset(x + i, y - j, i > ww * 0.5 ? cS : ((i >> 1) + (j >> 1)) & 1 ? c : cL); }
  R.rect(x - w, y - alto, x + w, y - alto, cS); R.rect(x - w + 1, y + 1, x + w - 1, y + 1, c_mez(cS, hex('#000000'), 0.5));
}

// un poste o columna lacada con su capitel dorado (x0–x1, y0–y1)
function c_columna(R, x0, y0, x1, y1, c, cS, cL, oro) { R.rect(x0, y0, x1, y1, c); R.rect(x1 - 1, y0, x1, y1, cS); R.rect(x0, y0, x0, y1, cL); R.rect(x0 - 1, y0, x1 + 1, y0 + 2, oro); R.rect(x0 - 1, y1 - 2, x1 + 1, y1, oro); for (let y = y0 + 8; y < y1 - 6; y += 14) R.rect(x0, y, x1, y, oro); }

// una barandilla tallada (x0–x1, y0 el pasamanos, y1 el pie): pasamanos dorado, balaustres de jarrón, paneles con
// greca y el zócalo; hueco: el color de lo que se ve entre balaustres
function c_barandilla(R, x0, x1, y0, y1, laca, lacaS, oro, hueco) {
  if (hueco) R.rect(x0, y0 + 2, x1, y1 - 2, hueco);
  for (let x = x0 + 2; x < x1; x += 6) { for (let y = y0 + 3; y < y1 - 2; y++) { const u = (y - y0) / (y1 - y0), w = u > 0.3 && u < 0.7 ? 1 : 0; R.rect(x - w, y, x + 1 + w, y, laca); R.pset(x + 1 + w, y, lacaS); } R.pset(x, Math.round((y0 + y1) / 2), oro); }
  for (let x = x0 + 26; x < x1 - 10; x += 48) { R.rect(x, y0 + 3, x + 12, y1 - 3, lacaS); R.rect(x + 1, y0 + 4, x + 11, y1 - 4, laca); for (let i = 0; i < 10; i += 2) { R.pset(x + 1 + i, y0 + 5 + ((i >> 1) & 1), oro); R.pset(x + 1 + i, y1 - 5 - ((i >> 1) & 1), oro); } R.pset(x + 6, Math.round((y0 + y1) / 2), oro); }
  R.rect(x0, y0, x1, y0 + 2, laca); R.rect(x0, y0, x1, y0, oro); R.rect(x0, y0 + 2, x1, y0 + 2, lacaS);
  R.rect(x0, y1 - 2, x1, y1, lacaS); R.rect(x0, y1 - 2, x1, y1 - 2, laca);
}

// una maceta de porcelana azul y blanca con su arbusto de flores (x centro, y base)
function c_maceta(R, x, y, hora, t, f = 1) {
  const L = (c) => c_luz(c, hora, f), por = L('#e8ecf0'), azul = L('#2a4aa8');
  for (let j = 0; j < 8; j++) { const w = 5 - (j > 5 ? 1 : 0) - (j < 1 ? 1 : 0); for (let i = -w; i <= w; i++) R.pset(x + i, y - j, i > w - 2 ? L('#a8b0bc') : (j === 3 || j === 4) && (i & 1) ? azul : j === 6 ? azul : por); }
  const vi = Math.round(Math.sin(t * 1.4 + x) * 0.6);
  for (let k = 0; k < 16; k++) { const a = h(k, 1, 59) * Math.PI, r = 2 + h(k, 2, 59) * 6, px = x + Math.cos(a) * r * 1.2 + (k > 8 ? vi : 0), py = y - 9 - Math.sin(a) * r; R.pset(px, py, L(k % 3 ? '#3a7a3a' : '#2a5a2a')); R.pset(px + 1, py, L('#4a9a4a')); }
  for (let k = 0; k < 7; k++) { const a = h(k, 3, 59) * Math.PI, r = 2 + h(k, 4, 59) * 5, px = Math.round(x + Math.cos(a) * r * 1.2 + vi), py = Math.round(y - 10 - Math.sin(a) * r); R.pset(px, py, L(k & 1 ? '#f05a7a' : '#f8d8e0')); R.pset(px, py - 1, L('#ffe0a0')); }
}

// los pájaros del día y del atardecer: una garza que cruza despacio y una bandada lejana de golondrinas
function c_aves(R, V, t, hora) {
  const P = c_pM(R, V, 1), gc = hora === 'dia' ? hex('#f4f2ea') : hex('#3a2a3a'), u = (t * 10) % 440 - 60, gy = 34 + Math.sin(t * 0.5) * 3, al = Math.sin(t * 3) > 0 ? -2 : 1;
  if (u < 262 || u > 320) { P(u, gy, gc); P(u + 1, gy, gc); P(u + 2, gy - 1, gc); P(u + 3, gy - 2, gc); P(u - 1, gy, gc); P(u - 2, gy + 1, hex('#e8a838')); for (let i = -3; i <= 3; i++) P(u + i * 0.6, gy + (Math.abs(i) > 1 ? al : 0) - 1, gc); }
  for (let k = 0; k < 5; k++) { const x = (t * 16 + k * 9) % 400 - 40, y = 48 + (k % 3) * 3 + Math.sin(t * 2 + k) * 1.5, a = Math.floor(t * 6 + k) % 2; P(x, y, hex('#2a2a3a')); P(x - 1, y - a, hex('#2a2a3a')); P(x + 1, y - a, hex('#2a2a3a')); }
}

// el agua del río según la hora (de lejos a cerca): de noche azul tinta, al atardecer malva y cobre, de día verde turbio
const c_AGUA = { noche: ['#2a3a5a', '#1e2c48', '#16223a', '#101a2e'], atardecer: ['#b0786a', '#8a5a5e', '#5a4250', '#3a3040'], dia: ['#8ab0a0', '#6a9a88', '#4a7a6a', '#3a6456'] };

// un dibujo hecho una vez sobre un búfer transparente (un junco que pasa, por ejemplo), que luego se pega en cada
// fotograma desplazado y solo donde la capa del decorado es ≤ max (así pasa por detrás de lo que está más cerca)
const c_SPRITES = new Map(), c_VACIO = 0x01020304;

function c_sprite(R, clave, pinta) {
  let s = c_SPRITES.get(clave); if (s) return s;
  const b = R.nuevo(); b.fill(c_VACIO); const prev = R.usar(b); pinta(R); R.usar(prev);
  let x0 = 320, y0 = 180, x1 = -1, y1 = -1; for (let i = 0; i < b.length; i++) if (b[i] !== c_VACIO) { const x = i % 320, y = (i / 320) | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  s = { b, x0, y0, x1, y1 }; c_SPRITES.set(clave, s); return s;
}

function c_pegar(R, V, s, dx, dy, max) {
  const B = R.buf; dx = Math.round(dx); dy = Math.round(dy);
  for (let y = s.y0; y <= s.y1; y++) { const yy = y + dy; if (yy < 0 || yy > 179) continue; for (let x = s.x0; x <= s.x1; x++) { const xx = x + dx; if (xx < 0 || xx > 319) continue; const c = s.b[y * 320 + x], i = yy * 320 + xx; if (c !== c_VACIO && V.capa[i] <= max) B[i] = c; } }
}

// el fondo de la orilla de enfrente de día: colinas en dos términos con bruma y árboles, la muralla de ladrillo gris
// con almenas y la torre de la puerta, los tejados que asoman, la pagoda y los banianos de la orilla
function c_orillaCiudad(R, V, hora, yb, o = {}) {
  const L = (c, f = 1) => c_luz(c, hora, f), noche = hora === 'noche';
  for (let x = 0; x < 320; x++) { const top = Math.round(yb - 36 + Math.sin(x * 0.021 + 1) * 7 + Math.sin(x * 0.07) * 2); for (let y = top; y < yb; y++) R.pset(x, y, y === top ? L('#a8c0c4') : (h(x >> 1, y >> 1, 80) < 0.08 ? L('#8aa4ac') : L('#98b2b8'))); }
  for (let x = 0; x < 320; x++) { const top = Math.round(yb - 24 + Math.sin(x * 0.04 + 3) * 5 + h(x >> 2, 1, 81) * 2); for (let y = top; y < yb; y++) R.pset(x, y, y < top + 2 ? L('#7a9a78') : h(x >> 1, y >> 1, 82) < 0.3 ? L('#5a7a5a') : L('#6a8a66')); }
  for (let k = 0; k < 26; k++) { const x = Math.round(h(k, 1, 83) * 320), y = Math.round(yb - 20 + h(k, 2, 83) * 8); R.disco(x, y, 2 + h(k, 3, 83) * 2, L('#4a6a4a')); R.pset(x - 1, y - 2, L('#7a9a6a')); }
  // los tejados que asoman por encima de la muralla
  for (let x = 0, k = 0; x < 320; k++) { const w = 12 + Math.floor(h(k, 1, 84) * 14), top = yb - 14 - Math.floor(h(k, 2, 84) * 5); R.rect(x + 1, top, x + w - 2, yb - 8, L('#c8c0b0')); c_tejado(R, x, x + w, top, 3, L('#5a6a62'), L('#36423c'), L('#7a8a80'), L('#36423c')); x += w + 2; }
  if (o.pagoda !== false) c_pagoda(R, o.pagoda ?? 212, yb - 8, 5, 22, L('#c8b8a0'), L('#9a8a78'), L('#4a5a52'), L('#2e3a34'), L('#6a7a70'), noche);
  // la muralla con sus almenas, las hiladas y los mechinales; la torre de la puerta
  const ym = yb - 8; R.rect(0, ym, 319, yb + 2, L('#8a8a88')); for (let y = ym + 2; y < yb + 2; y += 2) for (let x = ((y >> 1) & 1) * 3; x < 320; x += 6) R.pset(x, y, L('#6a6a6a'));
  for (let x = 0; x < 320; x += 5) R.rect(x, ym - 2, x + 2, ym - 1, L('#9a9a96')); R.rect(0, ym, 319, ym, L('#b0b0aa'));
  if (o.torre !== false) { const tx = o.torre ?? 145; R.rect(tx - 20, ym - 12, tx + 20, yb + 2, L('#7a7a78')); R.rect(tx - 6, ym - 2, tx + 6, yb + 2, L('#2a2a2e')); R.disco(tx, ym - 2, 6, L('#2a2a2e'));
    R.rect(tx - 16, ym - 22, tx + 16, ym - 12, L('#a8282a')); for (let x = tx - 14; x < tx + 14; x += 5) R.rect(x, ym - 20, x + 2, ym - 15, noche ? hex('#f0b850') : L('#4a1a1a'));
    c_tejado(R, tx - 22, tx + 22, ym - 22, 6, L('#5a6a62'), L('#36423c'), L('#7a8a80'), L('#36423c')); c_tejado(R, tx - 14, tx + 14, ym - 30, 4, L('#5a6a62'), L('#36423c'), L('#7a8a80'), L('#36423c')); R.rect(tx - 10, ym - 30, tx + 10, ym - 28, L('#a8282a')); }
  R.rect(0, yb + 2, 319, yb + 3, L('#6a6658'));
}

// un estandarte de tela en su mástil, que ondea (x el mástil, y0 su punta, y1 su pie)
function c_estandarte(R, x, y0, y1, t, hora, col = '#c8302a', col2 = '#f0c020') {
  const L = (c) => c_luz(c, hora), c = L(col), cS = c_mez(c, hex('#000000'), 0.35), c2 = L(col2);
  R.rect(x, y0, x + 1, y1, L('#5a4028')); R.pset(x, y0 - 1, L('#d8a838'));
  for (let i = 0; i < 22; i++) { const o = Math.sin(t * 4 - i * 0.45) * (i / 22) * 2.5, hh = 12 - i * 0.18, sh = Math.cos(t * 4 - i * 0.45) > 0.3;
    for (let j = 0; j < hh; j++) R.pset(x + 2 + i, y0 + 2 + j + o, j < 2 || j > hh - 2 ? c2 : sh ? cS : c); }
  for (let k = 0; k < 4; k++) { const o = Math.sin(t * 4 - (6 + k * 3) * 0.45) * 1; R.pset(x + 8 + k * 3, y0 + 7 + o + (k & 1), c2); }
}

// la paleta del puerto de Vietnam y de la biblioteca
const VN = Object.fromEntries(Object.entries({
  c0: '#3a82cc', c1: '#58a0dc', c2: '#84bee6', c3: '#b2d8ec', c4: '#e2ead4', nb: '#ffffff', nbM: '#e2ecf4', nbS: '#b4c8dc',
  kL: '#b2ccd0', k: '#8eaebb', kS: '#6e90a2', kV: '#84aa9c',
  jL: '#80b44c', j: '#4e8c3a', jS: '#2e6430', jD: '#1c4222',
  aL: '#a2d6d4', a0: '#6cb4bc', a1: '#4c98a6', a2: '#3a8090', a3: '#2c6878', aS: '#1e4e5c',
  p: '#b4a688', pS: '#8e8268', pL: '#d4c8a6', pJ: '#6a604c', musgo: '#5a7a3a', musgoL: '#7a9a48',
  tj: '#b05a3a', tjS: '#7a3626', tjL: '#d47c4c', ml: '#8a6040', mlS: '#5e3e26', mlL: '#b08458', int: '#2a1c16',
  cabo: '#c8a86a', caboS: '#8a7044', velaP: '#c0a272', velaPS: '#8a6e48', velaPL: '#dcc69a', plata: '#dce2ea', plataS: '#9aa2b0', bronce: '#a87a3a', bronceS: '#6e4e24',
  piel: '#d8a070', ropa1: '#3e4a6a', ropa2: '#6a4a2e', ropa3: '#c8b88a', sombrero: '#d8c088', seda1: '#c83a4a', seda2: '#3a7aa8', seda3: '#e8c050', porc: '#eef2f6', porcA: '#3a5aa8',
}).map(([k, v]) => [k, hex(v)]));

// mezcla dos colores (k = 0: a; k = 1: b)
function e_mezcla(a, b, k) { let r = 0; for (const s of [0, 8, 16]) r |= Math.round(((a >>> s) & 255) * (1 - k) + ((b >>> s) & 255) * k) << s; return (r | 0xff000000) >>> 0; }

// la trama de Bayer 4 × 4 (0–1) para los degradados tramados
const e_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const e_bay = (x, y) => e_BAYER[(y & 3) * 4 + (x & 3)];

// las capas fijas (un búfer de R.nuevo() por decorado y cámara) y sus máscaras (1 cielo, 2 agua, 3 ventana…)
const e_capas = new WeakMap();

function e_capa(R, clave, dibuja) {
  let m = e_capas.get(R); if (!m) { m = new Map(); e_capas.set(R, m); }
  let c = m.get(clave); if (!c) { const b = R.nuevo(), mask = new Uint8Array(320 * 180), prev = R.usar(b); dibuja(mask); R.usar(prev); c = { b, mask }; m.set(clave, c); }
  return c;
}

// una elipse rellena (o solo su borde)
function e_elipse(R, cx, cy, rx, ry, c, lleno = true) {
  for (let j = -ry; j <= ry; j++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (j / (ry + 0.5)) ** 2))); if (lleno) R.rect(cx - w, cy + j, cx + w, cy + j, c); else { R.pset(cx - w, cy + j, c); R.pset(cx + w, cy + j, c); } }
}

// oscurece (k > 0) o aclara hacia col lo que ya está pintado dentro de una elipse: sombras y charcos de luz
function e_tinteElipse(R, cx, cy, rx, ry, col, k, trama = false) {
  for (let j = -ry; j <= ry; j++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (j / (ry + 0.5)) ** 2))); for (let x = cx - w; x <= cx + w; x++) { if (trama && ((x + j) & 1)) continue; const c = R.pget(x, cy + j); if (c) R.pset(x, cy + j, e_mezcla(c, col, k)); } }
}

// un cielo tramado entre y0 e y1 con la rampa de colores cols (de arriba abajo), marcando la máscara (1)
function e_cieloTramado(R, y0, y1, cols, mask) {
  const n = cols.length - 1;
  for (let y = y0; y < y1; y++) { const u = (y - y0) / (y1 - y0) * n, i = Math.min(n - 1, Math.floor(u)), f = u - i;
    for (let x = 0; x < 320; x++) { R.pset(x, y, f > e_bay(x, y) ? cols[i + 1] : cols[i]); if (mask) mask[y * 320 + x] = 1; } }
}

// una nube de tres tonos (sombra abajo, cuerpo, luz arriba) que solo se pinta donde la máscara vale m (detrás de todo)
function e_nube(R, cx, cy, w, cols, mask, m = 1) {
  const r = Math.max(2, w * 0.3), P = [[-w * 0.4, 1.5, r * 0.75], [-w * 0.12, -0.8, r * 1.02], [w * 0.2, -0.2, r * 0.9], [w * 0.44, 1.6, r * 0.66]];
  const ps = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < 320 && y >= 0 && y < 180 && (!mask || mask[y * 320 + x] === m)) R.pset(x, y, c); };
  const bola = (bx, by, rr, c) => { for (let j = -Math.ceil(rr); j <= rr; j++) for (let i = -Math.ceil(rr * 1.3); i <= rr * 1.3; i++) if ((i / 1.3) ** 2 + j * j <= rr * rr && j < rr * 0.55) ps(bx + i, by + j, c); };
  for (const [dx, dy, rr] of P) bola(cx + dx, cy + dy + 1.2, rr, cols[2]);
  for (const [dx, dy, rr] of P) bola(cx + dx, cy + dy, rr * 0.9, cols[1]);
  for (const [dx, dy, rr] of P) bola(cx + dx - 1, cy + dy - 1.2, rr * 0.5, cols[0]);
  for (let i = -w * 0.55; i <= w * 0.55; i++) if ((Math.round(i) & 1) === 0) ps(cx + i, cy + r * 0.55 + 1.6, cols[2]);   // la base plana tramada
}

// una gaviota: en vuelo (alas en uve que aletean) o posada (o.posada)
function e_gaviota(R, x, y, t, posada = false, k = 0) {
  x = Math.round(x); y = Math.round(y);
  if (posada) { const pic = Math.sin(t * 3 + k) > 0.6 ? 1 : 0; R.rect(x - 2, y - 2, x + 2, y, VN.nb); R.rect(x - 2, y - 2, x - 1, y - 1, VN.nbS); R.rect(x - 3, y - 2, x - 3, y - 1, VN.kS); R.pset(x + 2, y - 3 + pic, VN.nb); R.pset(x + 3, y - 3 + pic, VN.nb); R.pset(x + 4, y - 3 + pic * 2, C.dorado); R.pset(x, y + 1, C.dorado); R.pset(x - 1, y + 1, C.dorado); R.pset(x + 3, y - 4 + pic, C.k); return; }
  const a = Math.sin(t * 8 + k * 1.9) > 0 ? -1 : 1;
  R.pset(x, y, VN.nb); R.pset(x - 1, y, VN.nb); R.pset(x - 2, y + a, VN.nbS); R.pset(x - 3, y + a, VN.kS); R.pset(x + 1, y + a, VN.nbS); R.pset(x + 2, y + a, VN.kS); R.pset(x + 1, y + 1, C.dorado);
}

// una gallina parda que picotea (x, y: las patas; d dirección)
function e_gallina(R, x, y, t, d, k = 0) {
  const { rect, pset } = R, pic = Math.sin(t * 2.2 + k * 2) > 0.3 ? 1 : 0, cx = x + 3 * d;
  rect(x - 3, y - 5, x + 2, y - 2, hex('#a8683a')); rect(x - 3, y - 5, x + 2, y - 5, hex('#c88a50')); rect(x - 3 * d - (d > 0 ? 1 : 0), y - 6, x - 3 * d + (d > 0 ? 0 : 1), y - 4, hex('#6a3a1e'));
  rect(cx - 1, y - 7 + pic * 3, cx + 1, y - 5 + pic * 3, hex('#b8784a')); pset(cx, y - 8 + pic * 3, C.bRoja); pset(cx + d * 2, y - 6 + pic * 3, C.dorado); pset(cx + d, y - 6 + pic * 3, C.k);
  pset(x - 1, y - 1, C.dorado); pset(x + 1, y - 1, C.dorado); pset(x - 1, y, C.dorado); pset(x + 1 + (pic ? d : 0), y, C.dorado);
}

// un saco de arroz de yute (x izquierda, y base, w ancho)
function e_saco(R, x, y, w) {
  const { rect, pset } = R, hgt = Math.round(w * 0.8);
  rect(x, y - hgt, x + w, y, C.k); rect(x + 1, y - hgt + 1, x + w - 1, y - 1, VN.ropa3); rect(x + w - 3, y - hgt + 2, x + w - 1, y - 1, hex('#a8986a')); rect(x + 1, y - hgt + 1, x + w - 1, y - hgt + 2, hex('#e0d4a8'));
  for (let i = x + 1; i < x + w; i += 2) pset(i, y - Math.round(hgt / 2), hex('#a8986a')); rect(x + Math.round(w / 2) - 1, y - hgt - 2, x + Math.round(w / 2) + 1, y - hgt, VN.caboS);
}

// un cesto de bambú trenzado (x centro, y base); pescado: lleno de peces que brillan
function e_cesto(R, x, y, w, hgt, pescado, t) {
  const { rect, pset } = R, x0 = x - (w >> 1), x1 = x + (w >> 1);
  rect(x0, y - hgt, x1, y, C.k);
  for (let j = y - hgt + 1; j < y; j++) for (let i = x0 + 1; i < x1; i++) pset(i, j, ((i + (j >> 1)) % 3 === 0) ? C.bambuS : (j - y + hgt) % 3 === 0 ? hex('#a88a50') : C.bambu);
  rect(x0, y - hgt, x1, y - hgt + 1, hex('#8a6a34')); rect(x1 - 2, y - hgt + 2, x1 - 1, y - 1, hex('#8a6a34'));
  if (pescado) for (let i = x0 + 1; i < x1 - 1; i += 3) { const b = Math.sin(t * 2 + i) > 0.7; rect(i, y - hgt - 2, i + 2, y - hgt - 1, b ? VN.plata : VN.plataS); pset(i + 2, y - hgt - 2, C.k); }
}

// una tinaja de barro vidriado (x centro, y base, r radio); con agua y su brillo
function e_tinaja(R, x, y, r, t, agua = false) {
  for (let j = -r; j <= r; j++) { const w = Math.round(Math.sqrt(r * r - j * j) * 0.85); for (let i = -w; i <= w; i++) R.pset(x + i, y - r + j, Math.abs(i) === w ? C.k : i > w * 0.45 ? hex('#5a3a22') : i < -w * 0.4 && j < 0 ? hex('#b8804a') : hex('#8a5a32')); }
  R.rect(x - Math.round(r * 0.5), y - 2 * r - 1, x + Math.round(r * 0.5), y - 2 * r + 1, C.k); R.rect(x - Math.round(r * 0.5) + 1, y - 2 * r, x + Math.round(r * 0.5) - 1, y - 2 * r, agua ? (Math.sin(t * 2) > 0 ? VN.aL : VN.a1) : hex('#8a5a32'));
  R.rect(x - 3, y - r - 2, x + 3, y - r - 2, hex('#2a5a6a'));
}

// un junco al estilo del episodio para el puerto (y su versión de humo en la biblioteca): s escala (1 = 100 px de
// eslora), d 1 proa a la derecha, o.vela [c, cS, cL], o.casco [c, cS, cL], o.bandera (color o null), o.baja 0–1 (la
// bandera baja por el palo y, con 1, queda plegada al pie), o.pliega 0–1 (la vela recogida), o.detalle (ojos, portas,
// escotas). Devuelve { proa, popa, tope }.
function e_juncoVN(R, x, agua, t, s, d, o = {}) {
  const { linea, poligono, pset, disco } = R, X = (u) => x + u * d * s, Y = (v) => agua - v * s;
  const [ca, caS, caL] = o.casco ?? [C.teca, C.tecaS, C.tecaL], [ve, veS, veL] = o.vela ?? [C.velaRoja, C.velaRojaS, C.velaRojaL], det = o.detalle ?? s >= 0.3;
  const pl = o.pliega ?? 0, P = (pts) => pts.map(([u, v]) => [X(u), Y(v)]);
  // los palos y las velas de estera con sus listones (mesana, mayor, trinquete)
  const palos = [[-34, 52, 0.75], [2, 80, 1], [32, 60, 0.8]];
  let tope = null;
  for (const [m, alto, w] of palos) {
    const vb = 18, vt = vb + (alto - 4 - vb) * (1 - pl * 0.86);
    linea(X(m), Y(14), X(m), Y(alto), caS); if (s > 0.5) linea(X(m) + d, Y(14), X(m) + d, Y(alto), C.k);
    if (m === 2) tope = [Math.round(X(m)), Math.round(Y(alto))];
    const pts = P([[m + 5 * w, vt - 3], [m - 17 * w, vt + 2], [m - 22 * w, (vt + vb) / 2], [m - 15 * w, vb], [m + 7 * w, vb]]);
    const paso = pl > 0.5 ? 2.2 : 7;
    poligono(pts, (px, py) => { const v = (agua - py) / s - vb, q = ((v % paso) + paso) % paso / paso; return q > 0.82 ? veS : q < 0.22 ? veL : (det && h(px, py, 7) < 0.08 ? veS : ve); });
    if (s >= 0.16) for (let v = vb + paso; v < vt - 1; v += paso) { const u = (v - vb) / Math.max(1, vt - vb), ua = m - 15 * w + (m - 17 * w - (m - 15 * w)) * u - (u > 0.2 && u < 0.8 ? 5 * w * Math.sin(u * Math.PI) : 0); linea(X(ua - 1), Y(v), X(m + 6 * w + 1), Y(v), s > 0.4 ? C.bambuS : veS); }
    if (det && s >= 0.4) linea(X(m - 22 * w), Y((vt + vb) / 2), X(m - 26), Y(16), caS);
    // la bandera del tope: ondea y, con o.baja, baja por el palo
    if (o.bandera && (o.baja ?? 0) < 1) { const fb = o.baja ?? 0, yy = Y(alto) + Math.round(fb * (alto - 22) * s), bw = Math.max(3, Math.round(12 * s * w)), bh = Math.max(2, Math.round(7 * s * w));
      for (let i = 1; i <= bw; i++) { const off = Math.round(Math.sin(t * 6 - i * 0.6 + m) * (s > 0.3 ? 1 : 0.5)), xx = Math.round(X(m) - i * d); for (let j = 0; j < bh - (i > bw * 0.7 ? 1 : 0); j++) pset(xx, yy + j + off, j === 0 || (i === bw && s > 0.4) ? C.bRoja : o.bandera); } }
    else if (o.bandera && s > 0.3) { pset(X(m) - d, Y(16), o.bandera); pset(X(m) - d, Y(15), o.bandera); pset(X(m), Y(16), C.bRoja); }
  }
  // el casco: popa alta, proa cuadrada, la regala clara, la franja de flotación oscura
  const casco = P([[-50, 25], [-44, 27], [-40, 16], [30, 13], [44, 15], [50, 19], [47, 8], [40, 1], [30, -1], [-34, -1], [-44, 4], [-49, 12]]);
  poligono(casco, (px, py) => { const v = (agua - py) / s; return v < 4 ? caS : v > 13.5 && v < 15.5 ? caL : (det && ((px * d) | 0) % 5 === 0 && v < 12 ? caS : ca); });
  linea(X(-40), Y(16), X(44), Y(15), caL); linea(X(-42), Y(8), X(46), Y(9), caL);
  if (s > 0.12) { poligono(P([[-49, 24], [-44, 26], [-41, 17], [-47, 15]]), C.laca); linea(X(-48), Y(20), X(-42), Y(21), C.dorado); }
  linea(X(-50), Y(12), X(-52), Y(-1), caS);
  if (det) {
    for (let u = -26; u <= 30; u += 12) { const px = Math.round(X(u)), py = Math.round(Y(10)); R.rect(px - 1, py - 1, px + 1, py, C.k); if (s > 0.5) pset(px, py - 1, C.dorado); }
    disco(X(41), Y(10), 2.2 * s + 0.6, C.bBlanca); pset(Math.round(X(41.5)), Math.round(Y(10)), C.k);
    const fx = Math.round(X(-46)), fy = Math.round(Y(29)); pset(fx, fy - 1, C.k); pset(fx, fy, C.farol); pset(fx, fy + 1, Math.sin(t * 5) > 0 ? C.farolL : C.farol);
  }
  return { proa: [Math.round(X(50)), Math.round(Y(19))], popa: [Math.round(X(-50)), Math.round(Y(25))], tope };
}

// el reflejo de un barco en el agua: trazos que tiemblan bajo el casco, solo donde la máscara es agua (2)
function e_reflejo(R, x0, x1, y0, alto, col, t, mask, k = 0.45) {
  for (let j = 1; j <= alto; j++) { const y = y0 + j, off = Math.round(Math.sin(t * 3 + j * 1.3) * (1 + j * 0.15)); if (y < 0 || y >= 180) continue;
    for (let x = Math.round(x0) + off; x <= Math.round(x1) + off; x++) { if (x < 0 || x >= 320 || mask[y * 320 + x] !== 2 || ((x + j + Math.floor(t * 4)) % 5 === 0)) continue; R.pset(x, y, e_mezcla(R.pget(x, y), col, k * (1 - j / (alto + 2)))); } }
}

// el agua del puerto, recalculada en cada fotograma solo donde la máscara vale 2: el degradado de profundidad, las olas
// en rayitas que corren, el brillo del sol (sx) y el reflejo oscuro de la costa (zonas [x0, x1, y1])
function e_aguaVN(R, t, mask, y0, y1, sx, sombras = []) {
  const B = R.buf, cols = [VN.aL, VN.a0, VN.a1, VN.a2, VN.a3];
  for (let y = y0; y < y1; y++) { const u = (y - y0) / (y1 - y0), f = y * 320, ola = 1 + u * 5, vel = 2 + u * 6;
    for (let x = 0; x < 320; x++) { if (mask[f + x] !== 2) continue;
      const ui = Math.min(3.99, u * 4.6), i = Math.floor(ui); let c = (ui - i) > e_bay(x, y) ? cols[Math.min(4, i + 1)] : cols[i];
      for (const [a, b, yb] of sombras) if (x >= a && x <= b && y < yb && ((x + y) & 1)) c = e_mezcla(c, VN.jD, 0.45);
      const w = Math.sin(x * 0.21 / ola + t * vel * 0.25 + y * 2.7 + Math.sin(y * 0.7 + t * 0.6) * 2);
      if (w > 0.93) c = u < 0.3 ? VN.nb : VN.aL; else if (w < -0.9) c = VN.aS;
      if (sx != null && Math.abs(x - sx) < 6 + u * 26 && Math.sin(x * 1.7 + y * 3.1 + t * 5) > 0.82 - u * 0.2) c = u < 0.45 ? VN.nb : C.solL ?? VN.nb;
      B[f + x] = c; } }
}

// un porteador diminuto (9 px) con su pértiga al hombro y una cesta a cada lado, que camina (d dirección)
function e_porteador(R, x, suelo, t, d, k = 0) {
  const { pset, rect } = R; x = Math.round(x); const p = Math.floor(t * 6 + k) % 2, bote = p;
  pset(x - 1 + p, suelo, C.k); pset(x + 1 - p, suelo, C.k); pset(x - 1 + p, suelo - 1, VN.ropa1); pset(x + 1 - p, suelo - 1, VN.ropa1);
  rect(x - 1, suelo - 5, x + 1, suelo - 2, k % 2 ? VN.ropa2 : VN.ropa1); rect(x - 1, suelo - 7, x + 1, suelo - 6, VN.piel); rect(x - 2, suelo - 8, x + 2, suelo - 8, VN.sombrero); pset(x, suelo - 9, VN.sombrero);
  R.linea(x - 6, suelo - 6 + bote, x + 6, suelo - 6 - bote, C.bambuS);
  for (const s of [-1, 1]) { const cx = x + 6 * s, cy = suelo - 6 - bote * s; pset(cx, cy + 1, VN.caboS); rect(cx - 1, cy + 2, cx + 1, cy + 4, C.bambu); pset(cx + 1, cy + 4, C.bambuS); if (k % 3 === 0) pset(cx, cy + 2, VN.plata); }
}

// una palmera (x pie, suelo, alto) con el tronco anillado y curvo y las hojas que se mecen con el viento
function e_palmera(R, x, suelo, alto, t, k = 0, inclina = 0.25) {
  const { pset, linea } = R; let tx = x, ty = suelo;
  for (let j = 0; j <= alto; j++) { tx = x + Math.round(inclina * alto * (j / alto) ** 2); ty = suelo - j; pset(tx, ty, j % 3 === 0 ? C.tecaS : C.tecaL); pset(tx + 1, ty, j % 3 === 0 ? C.k : C.teca); }
  const sw = Math.sin(t * 1.4 + k) * 1.5;
  for (let f = 0; f < 7; f++) { const a = -Math.PI * 0.92 + f * Math.PI * 0.31 + Math.sin(t * 1.7 + f + k) * 0.06, L = 13 + (f % 2) * 3;
    let px = tx, py = ty;
    for (let i = 1; i <= L; i++) { const xx = tx + Math.cos(a) * i + sw * i / L, yy = ty + Math.sin(a) * i * 0.6 + (i / L) ** 2 * 7; linea(px, py, xx, yy, i < 4 ? VN.jS : VN.j); if (i % 2 === 0) { pset(Math.round(xx), Math.round(yy) + 1, VN.jS); pset(Math.round(xx), Math.round(yy) + 2, i > L * 0.6 ? VN.jD : VN.jS); } if (i % 3 === 1) pset(Math.round(xx), Math.round(yy) - 1, VN.jL); px = xx; py = yy; } }
  pset(tx - 1, ty + 1, hex('#6a4a2a')); pset(tx + 2, ty + 1, hex('#6a4a2a')); pset(tx, ty + 2, hex('#5a3a1e'));
}

// un farolillo de papel rojo que cuelga y se mece (x, y: el gancho)
function e_farolillo(R, x, y, t, k = 0, L = 4) {
  const sw = Math.round(Math.sin(t * 1.8 + k) * 1.2), fx = x + sw, fy = y + L;
  R.linea(x, y, fx, fy, C.k); R.rect(fx - 2, fy + 1, fx + 2, fy + 5, C.farol); R.rect(fx - 2, fy + 1, fx - 2, fy + 5, C.laca); R.pset(fx + 1, fy + 2, C.farolL); R.rect(fx - 1, fy, fx + 1, fy, C.k); R.rect(fx - 1, fy + 6, fx + 1, fy + 6, C.k); R.pset(fx, fy + 7, C.dorado);
}

// la balanza grande de trípode: tres cañas atadas en lo alto, el astil de madera que se mece, las cadenas y los dos
// platos (uno con lingotes y monedas de plata, otro con las pesas de bronce). x centro, suelo, apice (y de lo alto)
function e_balanza(R, x, suelo, apice, t, w = 22) {
  const { linea, pset, rect, disco } = R, inc = Math.sin(t * 1.1) * 1.6;
  for (const [dx, dy, c] of [[-16, 0, C.bambuS], [17, 0, C.bambuS], [3, -3, C.bambu]]) { linea(x + dx, suelo + dy, x, apice, C.k); linea(x + dx + 1, suelo + dy, x + 1, apice, c); for (let u = 0.25; u < 1; u += 0.25) pset(Math.round(x + dx * (1 - u) + 1), Math.round(suelo + dy + (apice - suelo - dy) * u), C.bambuS); }
  rect(x - 2, apice - 1, x + 3, apice + 2, VN.caboS); rect(x - 1, apice, x + 2, apice + 1, VN.cabo);
  const yb = apice + 9; linea(x, apice + 2, x, yb - 1, C.k);
  const ex = (s) => [x + s * w, yb + Math.round(-inc * s)];
  linea(x - w, yb + Math.round(inc), x + w, yb - Math.round(inc), C.k); linea(x - w, yb - 1 + Math.round(inc), x + w, yb - 1 - Math.round(inc), VN.ml);
  rect(x - 2, yb - 3, x + 2, yb + 1, C.k); pset(x, yb - 2, C.dorado); for (const s of [-1, 1]) { const [px, py] = ex(s); disco(px, py, 1.6, C.k); pset(px, py, C.dorado); }
  const platos = [];
  for (const s of [-1, 1]) { const [px, py] = ex(s), pyP = py + 20;
    for (const dx of [-5, 0, 5]) linea(px, py + 1, px + dx, pyP, (dx & 1) ? VN.plataS : hex('#7a7a84'));
    rect(px - 7, pyP, px + 7, pyP + 1, C.k); rect(px - 6, pyP, px + 6, pyP, VN.bronce); rect(px - 5, pyP + 2, px + 5, pyP + 2, C.k);
    if (s < 0) { for (const [i, j] of [[-4, -1], [-1, -1], [2, -1], [-3, -2], [0, -2]]) { rect(px + i, pyP + j, px + i + 2, pyP + j, Math.sin(t * 3 + i) > 0.6 ? C.blanco : VN.plata); pset(px + i + 2, pyP + j, VN.plataS); } pset(px - 2, pyP - 3, VN.plata); pset(px - 1, pyP - 3, Math.sin(t * 4) > 0.5 ? C.blanco : VN.plataS); }
    else { rect(px - 4, pyP - 3, px - 1, pyP - 1, VN.bronceS); rect(px - 4, pyP - 3, px - 2, pyP - 3, VN.bronce); rect(px + 1, pyP - 5, px + 4, pyP - 1, VN.bronceS); rect(px + 1, pyP - 5, px + 3, pyP - 5, VN.bronce); pset(px + 2, pyP - 6, VN.bronce); }
    platos.push([px, pyP]); }
  return { x, apice, platos };
}

// el estandarte de mando: el soporte de madera con su base de piedra, el asta lacada roja con remate dorado y el
// gallardete amarillo de borde rojo dentado que ondea; baja 0–1 lo arría hasta la mitad del asta. Devuelve { x, base,
// tope, mano: el punto del asta donde lo coge quien lo entrega }
function e_estandarte(R, x, suelo, alto, t, baja = 0, s = 1) {
  const { rect, pset, linea } = R, tope = suelo - alto;
  rect(x - 6, suelo - 5, x + 6, suelo, C.k); rect(x - 5, suelo - 4, x + 5, suelo, VN.pL); rect(x - 5, suelo - 1, x + 5, suelo, VN.pS); rect(x + 3, suelo - 4, x + 5, suelo - 1, VN.p);
  rect(x - 3, suelo - 12, x + 3, suelo - 5, C.k); rect(x - 2, suelo - 11, x + 2, suelo - 6, VN.ml); pset(x - 2, suelo - 11, VN.mlL); rect(x - 2, suelo - 8, x + 2, suelo - 8, C.dorado);
  rect(x, tope, x + 1, suelo - 12, C.lacaS); rect(x, tope, x, suelo - 12, C.laca);
  rect(x - 1, tope - 2, x + 2, tope, C.dorado); pset(x, tope - 3, C.doradoL); pset(x + 1, tope - 4, C.dorado);
  const fy = tope + 3 + Math.round(baja * alto * 0.45), L = Math.round(26 * s), A = Math.round(16 * s);
  for (let i = 0; i < L; i++) { const al = Math.round(A * (1 - i / L * 0.55)), off = Math.round(Math.sin(t * 4.5 - i * 0.35) * (i / L) * 2.4), xx = x + 2 + i;
    for (let j = 0; j < al; j++) { const yy = fy + j + off, borde = j < 2 || j >= al - 2 || i >= L - 2; let c = borde ? ((i + j) % 3 === 0 ? C.bAmarilla : C.bRoja) : (Math.sin(t * 4.5 - i * 0.35) > 0.5 && j < al * 0.5 ? hex('#f8dc60') : C.bAmarilla);
      if (!borde && Math.hypot(i - L * 0.35, j - al * 0.5) < 3.2 * s) c = C.bRoja; pset(xx, yy, c); }
    if (i % 4 === 0 && i < L - 1) pset(xx, fy + al + off, C.bRoja); }
  return { x, base: suelo, tope, mano: [x, suelo - 18] };
}

// el puerto entero, cámara general (ver la cabecera de vietnam)
const VN_FLOTA = [[118, 118, 0.3], [146, 113, 0.26], [172, 109, 0.22], [194, 106, 0.19]];

function e_vietnamGeneral(R, t, baja, sale) {
  const { rect, pset, linea, poligono, disco } = R, suelo = 152;
  const capa = e_capa(R, 'vn-general', (mask) => e_vnGeneralFijo(R, mask)), mask = capa.mask;
  R.copiar(capa.b);
  // las nubes a tres velocidades, solo sobre el cielo
  const NB = [VN.nb, VN.nbM, VN.nbS];
  for (const [x0, y, w, v] of [[30, 36, 30, 1.2], [150, 24, 40, 0.7], [250, 46, 22, 1.9], [92, 54, 18, 2.6], [210, 60, 26, 1.5]]) e_nube(R, ((x0 + t * v) % 400) - 40, y, w, NB, mask, 1);
  // el agua, con el brillo del sol y la sombra del promontorio
  e_aguaVN(R, t, mask, 84, 126, 196, [[0, 104, 96]]);
  // el sampán que cruza remando (con su reflejo)
  { const sx = ((t * 6 + 40) % 380) - 30, sy = 121;
    e_reflejo(R, sx - 9, sx + 9, sy, 3, VN.aS, t, mask);
    poligono([[sx - 10, sy - 3], [sx + 10, sy - 3], [sx + 8, sy], [sx - 8, sy]], C.tecaS); linea(sx - 9, sy - 3, sx + 9, sy - 3, C.tecaL);
    for (let i = -4; i <= 3; i++) pset(sx + i, sy - 6 + (Math.abs(i) > 2 ? 1 : 0), i & 1 ? C.bambuS : C.bambu); for (let i = -4; i <= 3; i++) { pset(sx + i, sy - 5, C.bambuS); pset(sx + i, sy - 4, C.bambu); }
    const r = Math.sin(t * 3); pset(sx - 7, sy - 4, VN.ropa1); pset(sx - 7, sy - 5, VN.ropa1); pset(sx - 7, sy - 6, VN.piel); rect(sx - 8, sy - 7, sx - 6, sy - 7, VN.sombrero); linea(sx - 7, sy - 5, sx - 12 - Math.round(r * 2), sy + 1, C.tecaL); }
  // los porteadores en el malecón y los farolillos de los almacenes
  for (let k = 0; k < 3; k++) { const d = k % 2 ? -1 : 1, v = 5 + k * 1.3, x = d > 0 ? 206 + ((t * v + k * 41) % 120) : 326 - ((t * v + k * 57) % 120); e_porteador(R, x, 103, t, d, k); }
  for (const [fx, k] of [[230, 0], [262, 1], [284, 2], [314, 3]]) e_farolillo(R, fx, fx < 270 ? 84 : 88, t, k);
  e_palmera(R, 212, 104, 40, t, 0, 0.3); e_palmera(R, 298, 92, 30, t, 2, -0.35);
  // la hilera de juncos piratas: con las velas recogidas; con o.bajan las despliegan y salen hacia el horizonte
  const flota = [];
  const orden = VN_FLOTA.map((p, k) => { const u = Math.max(0, Math.min(1, sale * 1.45 - k * 0.15)), e = u * u * (3 - 2 * u);
    return { k, u, x: lerp(p[0], 128 + k * 9, e), y: lerp(p[1], 86 + k * 0.6, e), s: lerp(p[2], 0.05, e) }; }).sort((a, b) => a.y - b.y);
  for (const j of orden) { const bob = Math.round(Math.sin(t * 1.3 + j.k) * (j.s > 0.15 ? 0.7 : 0)), ag = Math.round(j.y) + bob;
    if (j.s > 0.1) e_reflejo(R, j.x - 46 * j.s, j.x + 46 * j.s, ag, Math.round(8 * j.s), VN.aS, t, mask, 0.5);
    e_juncoVN(R, Math.round(j.x), ag, t, j.s, -1, { pliega: j.u > 0 ? Math.max(0, 1 - j.u * 6) : 1, bandera: C.bRoja, detalle: j.s >= 0.25 });
    flota.push([Math.round(j.x), ag]);
    if (j.u > 0.02 && j.u < 0.9 && j.s > 0.1) for (let i = 0; i < 8; i++) pset(Math.round(j.x + (50 * j.s + i * 2)), ag + 1 + (i & 1), i % 3 ? VN.aL : VN.nb); }   // la estela
  // los dos juncos de los Tây Sơn amarrados, con la bandera amarilla (que baja) y sus cabos a los norays
  const bob1 = Math.round(Math.sin(t * 1.1) * 0.8), bob2 = Math.round(Math.sin(t * 1.25 + 2) * 0.8);
  e_reflejo(R, 262 - 26, 262 + 26, 124 + bob2, 5, VN.aS, t, mask, 0.5);
  const j2 = e_juncoVN(R, 262, 124 + bob2, t, 0.44, -1, { vela: [VN.velaP, VN.velaPS, VN.velaPL], casco: [C.tecaS, C.k, C.teca], bandera: C.bAmarilla, baja, pliega: 0.55 });
  e_reflejo(R, 60 - 34, 60 + 34, 124 + bob1, 6, VN.aS, t, mask, 0.55);
  const j1 = e_juncoVN(R, 60, 124 + bob1, t, 0.6, 1, { vela: [VN.velaP, VN.velaPS, VN.velaPL], casco: [C.teca, C.tecaS, C.tecaL], bandera: C.bAmarilla, baja, pliega: 0.3 });
  for (const [bx, [px, py]] of [[60, j1.proa], [168, [j2.proa[0], j2.proa[1] + 3]]]) { const ax = bx + 2, ay = 124; for (let i = 0; i <= 12; i++) { const u = i / 12, xx = lerp(ax, px, u), yy = lerp(ay, py + 2, u) + Math.sin(u * Math.PI) * 3; pset(Math.round(xx), Math.round(yy), i & 1 ? VN.caboS : VN.cabo); } }
  // las gaviotas: dos que vuelan en círculo sobre el puerto y una bandada lejana
  for (let k = 0; k < 3; k++) { const a = t * (0.5 + k * 0.12) + k * 2.1; e_gaviota(R, 120 + k * 50 + Math.cos(a) * 26, 50 + k * 6 + Math.sin(a) * 6, t, false, k); }
  for (let k = 0; k < 4; k++) { const x = ((t * 9 + k * 7) % 400) - 40, y = 66 - k % 2 * 2 + Math.round(Math.sin(t * 2 + k)); pset(Math.round(x), y, VN.kS); pset(Math.round(x) + 1, y - 1 + (Math.sin(t * 9 + k) > 0 ? 0 : 1), VN.kS); pset(Math.round(x) - 1, y - 1, VN.kS); }
  // el mástil de la bandera de los Tây Sơn en el muelle: la bandera que baja por la driza
  { const mx = 17, top = 60, fy = Math.round(top + 3 + baja * 70);
    linea(mx + 2, top + 1, mx + 2, fy, VN.caboS); linea(mx + 2, fy + 14, mx + 2, 134, VN.caboS);
    for (let i = 0; i < 22; i++) { const off = Math.round(Math.sin(t * 4.2 - i * 0.4) * (i / 22) * 2.2), al = 14 - Math.round(i / 22 * 2);
      for (let j = 0; j < al; j++) { const c = j === 0 || j === al - 1 || i === 21 ? C.bRoja : (Math.sin(t * 4.2 - i * 0.4) > 0.55 && j < 6 ? hex('#f8dc60') : Math.sin(t * 4.2 - i * 0.4) < -0.6 && j > 6 ? hex('#c89a18') : C.bAmarilla); pset(mx + 2 + i, fy + j + off, c); } } }
  // las sombras de las nubes que pasan por el muelle y dos gallinas que picotean junto a las cajas
  for (const [nx0, ny, rx, ry, v] of [[0, 140, 46, 6, 1.2], [200, 166, 60, 8, 0.7]]) { const nx = ((nx0 + t * v * 10) % 440) - 60; for (let y = Math.max(127, ny - ry); y <= Math.min(179, ny + ry); y++) for (let x = Math.max(0, Math.round(nx - rx)); x <= Math.min(319, Math.round(nx + rx)); x++) if (((x - nx) / rx) ** 2 + ((y - ny) / ry) ** 2 < 1 && ((x + y) & 1)) pset(x, y, e_mezcla(R.pget(x, y), VN.pJ, 0.35)); }
  e_gallina(R, 262 + Math.round(Math.sin(t * 0.4) * 4), 155, t, -1, 0); e_gallina(R, 300, 156, t, 1, 1);
  // la balanza grande y el estandarte de mando
  const balanza = e_balanza(R, 206, suelo, 100, t);
  const estandarte = e_estandarte(R, 252, suelo, 70, t, baja);
  // el charco del muelle refleja el cielo y tiembla
  for (let k = 0; k < 2; k++) { const r = ((t * 0.8 + k * 0.5) % 1) * 7; if (Math.floor(t * 0.8 + k * 0.5) % 3 === 0) for (let a = 0; a < 6.28; a += 0.4) { const xx = Math.round(98 + Math.cos(a) * r), yy = Math.round(169 + Math.sin(a) * r * 0.3); if (R.pget(xx, yy) === VN.c2 || R.pget(xx, yy) === VN.c3) pset(xx, yy, VN.nb); } }
  return { encuadre: 'puerto', camara: 'general', suelo, libre: [30, 240], balanza, estandarte, mastil: [17, 140, 60], horizonte: 84, sol: [196, 28], flota, juncos: [j1, j2] };
}

// lo fijo del puerto general: el cielo, el karst, el promontorio, los almacenes y el muelle (se pinta una vez)
function e_vnGeneralFijo(R, mask) {
  const { rect, pset, linea, poligono, disco } = R;
  e_cieloTramado(R, 0, 84, [VN.c0, VN.c1, VN.c2, VN.c3, VN.c4], mask);
  // el sol con su halo tramado
  for (let j = -16; j <= 16; j++) for (let i = -16; i <= 16; i++) { const d = Math.hypot(i, j); if (d < 16 && d > 7 && (1 - (d - 7) / 9) * 0.9 > e_bay(196 + i, 28 + j)) pset(196 + i, 28 + j, d < 10 ? C.solL : VN.c4); }
  disco(196, 28, 7.5, C.solL); disco(196, 28, 6.5, C.sol); pset(193, 25, C.blanco); pset(194, 25, C.blanco);
  // las torres de caliza lejanas (karst), con la cara iluminada, la sombra y matas de selva colgadas
  const torres = [[6, 50, 13], [26, 44, 11], [48, 56, 15], [72, 50, 10], [96, 60, 13], [122, 68, 11], [146, 74, 9], [234, 66, 11], [258, 58, 13], [292, 64, 15], [316, 70, 10]];
  for (const [px, top, hw] of torres) for (let x = px - hw * 1.6; x <= px + hw * 1.6; x++) {
    const d = Math.abs(x - px) / hw, yt = top + (d < 1 ? d ** 4 * 10 : 10 + (d - 1) * 30), xi = Math.round(x);
    for (let y = Math.max(0, Math.round(yt)); y < 86; y++) { if (xi < 0 || xi >= 320) continue; const f = y * 320 + xi; if (mask[f] !== 1) continue; mask[f] = 0;
      let c = x < px - hw * 0.3 ? VN.kL : x > px + hw * 0.4 ? VN.kS : VN.k; if (h(xi >> 1, y >> 1, 21) < 0.16) c = VN.kV; else if (h(xi, 7, 19) < 0.22 && y > yt + 4) c = VN.kS; else if (h(xi, 8, 19) < 0.12 && y > yt + 2) c = VN.kL; if (y > 78) c = e_mezcla(c, VN.c4, 0.35); if (Math.abs(y - Math.round(yt)) < 1) c = VN.kL; pset(xi, y, c); } }
  // el promontorio de selva de la izquierda con su roca al pie y una atalaya de madera
  for (let x = 0; x < 112; x++) { const yt = Math.round(58 + (x / 112) ** 2.2 * 30 + Math.sin(x * 0.6) * 1.5 + h(x >> 2, 0, 22) * 3);
    for (let y = yt; y < 96; y++) { const f = y * 320 + x; mask[f] = 0; const q = h(x >> 1, y >> 1, 23), base = y > 88 - x * 0.04 ? (q < 0.5 ? C.roca : C.rocaS) : null;
      let c = base ?? (y - yt < 2 ? (q < 0.5 ? VN.jL : VN.j) : q < 0.18 ? VN.jL : q < 0.6 ? VN.j : q < 0.88 ? VN.jS : VN.jD);
      if (!base && ((x + (y >> 2) * 3) % 7 === 0) && q > 0.5) c = VN.jD; pset(x, y, c); } }
  for (let k = 0; k < 18; k++) { const x = Math.round(h(k, 1, 24) * 100), y = Math.round(58 + (x / 112) ** 2.2 * 30) - 1; disco(x, y, 2 + h(k, 2, 24) * 2, VN.j); pset(x - 1, y - 2, VN.jL); pset(x, y - 2, VN.jL); }   // copas de árbol en el filo
  { const ax = 40, ay = 62; rect(ax - 4, ay - 8, ax + 4, ay, C.k); rect(ax - 3, ay - 7, ax + 3, ay, C.teca); rect(ax - 3, ay - 4, ax + 3, ay - 4, C.tecaS); poligono([[ax - 6, ay - 8], [ax, ay - 13], [ax + 6, ay - 8]], VN.tj); linea(ax - 6, ay - 8, ax + 6, ay - 8, VN.tjS); pset(ax, ay - 6, C.k); linea(ax, ay - 13, ax, ay - 19, C.k); rect(ax + 1, ay - 19, ax + 4, ay - 17, C.bAmarilla); }
  // la ladera verde de detrás de los almacenes
  for (let x = 196; x < 320; x++) { const yt = Math.round(76 - (x - 196) * 0.08 + Math.sin(x * 0.15) * 2 + h(x >> 2, 1, 25) * 3);
    for (let y = yt; y < 106; y++) { const f = y * 320 + x; mask[f] = 0; const q = h(x >> 1, y >> 1, 26); pset(x, y, y - yt < 2 ? VN.jL : q < 0.25 ? VN.jS : q < 0.75 ? VN.j : VN.jL); } }
  // el agua: se marca (2) y se pinta en cada fotograma
  for (let y = 84; y < 126; y++) for (let x = 0; x < 320; x++) { const f = y * 320 + x; if (mask[f] === 1 || R.pget(x, y) === 0 || (y >= 84 && mask[f] === 0 && ((x >= 112 && x < 196) || y >= 96 && x < 112 || y >= 106))) { mask[f] = 2; pset(x, y, VN.a1); } }
  // el malecón de piedra de la derecha, con su escalera al agua
  for (let y = 104; y < 117; y++) for (let x = 200; x < 320; x++) { mask[y * 320 + x] = 0; const fila = (y - 104) >> 2, junta = (y - 104) % 4 === 3 || (x + fila * 5) % 12 === 0; pset(x, y, y === 104 ? VN.pL : junta ? VN.pJ : h(x >> 2, fila, 27) < 0.2 ? VN.pS : VN.p); if (y > 112 && h(x, y, 28) < 0.3) pset(x, y, VN.musgo); }
  for (let k = 0; k < 4; k++) rect(200 - k * 3, 105 + k * 3, 203 - k * 3, 107 + k * 3, k % 2 ? VN.pS : VN.pL);
  // los dos almacenes de madera con tejado de teja de aleros curvados, puertas abiertas y sacos dentro
  for (const [x0, x1, ye, yr, r0, r1] of [[222, 268, 84, 70, 232, 258], [276, 320, 88, 76, 288, 324]]) {
    for (let y = ye; y < 104; y++) for (let x = x0; x <= x1; x++) { const tabla = (x - x0) % 4 === 3; pset(x, y, tabla ? VN.mlS : h(x, y >> 2, 29) < 0.12 ? VN.mlL : VN.ml); }
    rect(x0, 103, x1, 103, VN.mlS);
    for (const dx of [10, 28]) { const dx0 = x0 + dx; if (dx0 + 10 > x1) continue; rect(dx0, ye + 6, dx0 + 10, 103, C.k); rect(dx0 + 1, ye + 7, dx0 + 9, 103, VN.int);
      e_saco(R, dx0 + 1, 103, 5); e_saco(R, dx0 + 5, 103, 4); rect(dx0, ye + 6, dx0 + 10, ye + 6, VN.mlL); }
    poligono([[x0 - 6, ye + 1], [r0, yr], [r1, yr], [x1 + 6, ye + 1]], VN.tj);
    for (let y = yr; y <= ye; y++) { const u = (y - yr) / (ye - yr), xa = Math.round(r0 + (x0 - 6 - r0) * u), xb = Math.round(r1 + (x1 + 6 - r1) * u);
      for (let x = xa; x <= xb; x++) { const c = (y - yr) % 3 === 2 ? VN.tjS : ((x - xa) % 4 === 0 ? VN.tjS : (y - yr) % 3 === 0 ? VN.tjL : VN.tj); pset(x, y, c); } }
    linea(r0, yr, r1, yr, C.k); linea(r0, yr - 1, r1, yr - 1, VN.tjS); rect(x0 - 6, ye + 1, x1 + 6, ye + 2, VN.tjS);
    pset(x0 - 7, ye, VN.tjL); pset(x0 - 8, ye - 1, VN.tjL); pset(x1 + 7, ye, VN.tjL); pset(x1 + 8, ye - 1, VN.tjL); pset(r0 - 1, yr - 2, VN.tjL); pset(r1 + 1, yr - 2, VN.tjL);
    rect(x0, ye + 3, x1, ye + 4, VN.mlS);
  }
  // el muelle de piedra (primer plano): el borde de sillares, las losas en perspectiva con juntas, musgo y grietas
  for (let y = 126; y < 180; y++) for (let x = 0; x < 320; x++) { let c;
    if (y < 131) { const junta = y === 130 || (x % 16) === 0; c = y === 126 ? VN.pL : junta ? VN.pJ : y === 127 ? VN.pL : h(x >> 4, 1, 30) < 0.3 ? VN.pS : VN.p; }
    else { const filas = [131, 136, 142, 149, 157, 166, 176, 190], f = filas.findIndex((v) => y < v) - 1, u = (x - 160) / (y - 70) * 4.2 + (f % 2) * 0.5, col = Math.floor(u);
      const junta = filas.includes(y) || ((u % 1 + 1) % 1) < 0.05 * (1 + (y - 131) / 50);
      const tono = h(col, f, 31); c = junta ? (h(x, y, 32) < 0.25 ? VN.musgo : VN.pJ) : tono < 0.25 ? VN.pS : tono > 0.8 ? VN.pL : VN.p;
      if (!junta && h(x, y, 33) < 0.05) c = VN.pS; if (!junta && h(x, y, 34) < 0.02) c = VN.pL;
      if (!junta && filas.includes(y - 1)) c = e_mezcla(c, VN.pL, 0.4); }
    pset(x, y, c); }
  for (const [gx, gy, L] of [[60, 140, 9], [230, 160, 12], [150, 172, 8]]) for (let i = 0; i < L; i++) pset(gx + i, gy + Math.round(Math.sin(i * 1.3) * 1.2), VN.pJ);   // grietas
  // el charco que refleja el cielo
  for (let j = -3; j <= 3; j++) { const w = Math.round(14 * Math.sqrt(1 - (j / 3.5) ** 2)); for (let x = 98 - w; x <= 98 + w; x++) pset(x, 169 + j, j < 0 ? VN.c2 : (x + j) & 1 ? VN.c3 : VN.c2); }
  rect(90, 167, 96, 167, VN.nb);
  // los norays de madera del borde del muelle con su cabo enrollado
  for (const bx of [60, 168, 290]) { rect(bx - 3, 117, bx + 4, 129, C.k); rect(bx - 2, 118, bx + 3, 129, C.teca); rect(bx - 2, 118, bx - 1, 129, C.tecaL); rect(bx + 2, 118, bx + 3, 129, C.tecaS); rect(bx - 3, 116, bx + 4, 117, C.tecaS); for (let k = 0; k < 3; k++) { rect(bx - 3, 121 + k * 2, bx + 4, 121 + k * 2, VN.cabo); pset(bx + 4, 121 + k * 2, VN.caboS); } }
  // al fondo del muelle, junto al borde: una red tendida a secar sobre dos palos, tinajas y un rollo de cabo
  for (const px of [104, 132]) { rect(px, 120, px, 132, C.tecaS); pset(px, 119, C.tecaL); }
  for (let x = 105; x < 132; x++) { const yy = 121 + Math.round(Math.sin((x - 104) / 28 * Math.PI) * 4); for (let y = yy; y < 131; y++) if (((x + y) & 1) === 0 || y === yy) pset(x, y, y === yy ? VN.caboS : hex('#7a8a7a')); }
  for (const [tx, r] of [[146, 4], [154, 3]]) e_tinaja(R, tx, 132, r, 0);
  e_elipse(R, 92, 131, 5, 2, VN.caboS); e_elipse(R, 92, 130, 3, 1, VN.cabo); pset(92, 130, C.k);
  // el mástil del muelle sobre su basa de piedra (la bandera se pinta en cada fotograma)
  rect(9, 141, 26, 152, C.k); rect(10, 142, 25, 152, VN.pL); rect(10, 149, 25, 152, VN.pS); rect(22, 142, 25, 148, VN.p); rect(12, 138, 23, 141, C.k); rect(13, 139, 22, 141, VN.p);
  rect(16, 58, 18, 138, C.k); rect(17, 58, 17, 138, C.tecaL); rect(15, 56, 19, 58, C.dorado); pset(17, 55, C.doradoL);
  rect(20, 132, 21, 135, C.k); linea(19, 133, 22, 133, VN.cabo);
  // las cajas, los sacos y las cestas de la derecha (detrás de la zona libre), con su sombra
  e_tinteElipse(R, 290, 152, 30, 3, C.k, 0.35);
  for (const [cx, cy, w, hh] of [[266, 152, 16, 12], [284, 152, 18, 14], [274, 140, 14, 10], [302, 152, 18, 11]]) { rect(cx, cy - hh, cx + w, cy, C.k); rect(cx + 1, cy - hh + 1, cx + w - 1, cy - 1, C.teca); rect(cx + 1, cy - hh + 1, cx + w - 1, cy - hh + 1, C.tecaL); rect(cx + w - 2, cy - hh + 2, cx + w - 1, cy - 1, C.tecaS); for (let y = cy - hh + 4; y < cy; y += 4) rect(cx + 1, y, cx + w - 1, y, C.tecaS); linea(cx + 2, cy - hh + 2, cx + w - 2, cy - 2, C.tecaS); pset(cx + 2, cy - 2, C.sello); pset(cx + 3, cy - 2, C.sello); }
  e_saco(R, 300, 141, 9); e_saco(R, 308, 141, 9);
  e_tinteElipse(R, 206, 153, 24, 2, C.k, 0.3); e_tinteElipse(R, 252, 153, 9, 2, C.k, 0.3);
}

// el puerto de cerca: el casco del gran junco detrás, los almacenes y la balanza, la mesa del botín y el estandarte
function e_vietnamCerca(R, t, baja, sale) {
  const { rect, pset, linea, poligono, disco } = R, suelo = 160;
  const capa = e_capa(R, 'vn-cerca', (mask) => e_vnCercaFijo(R, mask)), mask = capa.mask;
  R.copiar(capa.b);
  const NB = [VN.nb, VN.nbM, VN.nbS];
  for (const [x0, y, w, v] of [[60, 30, 34, 1.1], [190, 18, 44, 0.6], [270, 52, 24, 1.8], [120, 58, 20, 2.4]]) e_nube(R, ((x0 + t * v) % 420) - 50, y, w, NB, mask, 1);
  e_aguaVN(R, t, mask, 92, 122, null);
  // dos juncos piratas que salen por detrás, a lo lejos
  for (let k = 0; k < 2; k++) { const u = Math.max(0, Math.min(1, sale * 1.4 - k * 0.3)), x = lerp(212 + k * 34, 300 + k * 10, u), s = lerp(0.2, 0.08, u), y = Math.round(lerp(104 - k * 4, 94, u));
    e_juncoVN(R, Math.round(x), y, t, s, 1, { pliega: u > 0 ? Math.max(0, 1 - u * 6) : 1, bandera: C.bRoja, detalle: false }); }
  for (const [fx, k] of [[222, 0], [252, 1], [282, 2]]) e_farolillo(R, fx, 70, t, k, 5);
  // el casco del gran junco de los Tây Sơn amarrado justo detrás del muelle (cabecea un poco)
  const bob = Math.round(Math.sin(t * 1.1) * 0.8);
  e_reflejo(R, 44, 156, 122 + bob, 3, VN.aS, t, mask, 0.5);
  const j = e_juncoVN(R, 100, 122 + bob, t, 1.1, -1, { vela: [VN.velaP, VN.velaPS, VN.velaPL], casco: [C.teca, C.tecaS, C.tecaL], bandera: C.bAmarilla, baja, pliega: 0.12 });
  // gente pequeña en la cubierta: un marinero que adujar cabos y otro que va y viene
  { const cy = Math.round(122 + bob - 13.5 * 1.5) - 1; for (const [x0, k] of [[40 + ((t * 7) % 60), 0], [150 + Math.sin(t * 0.8) * 10, 1]]) { const x = Math.round(x0); rect(x - 1, cy - 6, x + 1, cy - 2, k ? VN.ropa1 : VN.ropa2); rect(x - 1, cy - 8, x + 1, cy - 7, VN.piel); rect(x - 2, cy - 9, x + 2, cy - 9, VN.sombrero); const p = Math.floor(t * 5 + k) % 2; pset(x - 1 + p, cy - 1, C.k); pset(x + 1 - p, cy - 1, C.k); } }
  // las gaviotas
  for (let k = 0; k < 2; k++) { const a = t * 0.6 + k * 3; e_gaviota(R, 200 + k * 30 + Math.cos(a) * 20, 40 + Math.sin(a) * 5 + k * 8, t, false, k); }
  e_gaviota(R, 176, 120 + bob, t, true, 0);
  // la balanza, la mesa del botín y el estandarte con el armero
  const balanza = e_balanza(R, 96, suelo, 104, t, 24);
  const estandarte = e_estandarte(R, 238, suelo, 76, t, baja, 1.15);
  for (const [ax, k] of [[272, 0], [282, 1]]) { const ty = 104 + Math.round(baja * 30); rect(ax, ty, ax, 150, C.lacaS); pset(ax, ty - 1, C.dorado);
    for (let i = 0; i < 12; i++) { const off = Math.round(Math.sin(t * 4 - i * 0.4 + k) * (i / 12) * 2); for (let jj = 0; jj < 8 - (i >> 2); jj++) pset(ax + 1 + i, ty + 1 + jj + off, jj === 0 || i === 11 ? C.bRoja : C.bAmarilla); } }
  return { encuadre: 'puerto', camara: 'cerca', suelo, libre: [40, 260], balanza, estandarte, horizonte: 92, mesa: [140, 176, 146], junco: j };
}

// lo fijo del puerto de cerca
function e_vnCercaFijo(R, mask) {
  const { rect, pset, linea, poligono, disco } = R;
  e_cieloTramado(R, 0, 94, [VN.c0, VN.c1, VN.c2, VN.c3, VN.c4], mask);
  // el karst lejano y la ladera de la derecha
  for (const [px, top, hw] of [[20, 54, 14], [64, 62, 12], [120, 50, 16], [170, 66, 12], [236, 70, 10]]) for (let x = px - hw * 1.6; x <= px + hw * 1.6; x++) {
    const d = Math.abs(x - px) / hw, yt = top + (d < 1 ? d ** 4 * 10 : 10 + (d - 1) * 30), xi = Math.round(x); if (xi < 0 || xi >= 320) continue;
    for (let y = Math.max(0, Math.round(yt)); y < 94; y++) { const f = y * 320 + xi; if (mask[f] !== 1) continue; mask[f] = 0; let c = x < px - hw * 0.3 ? VN.kL : x > px + hw * 0.4 ? VN.kS : VN.k; if (h(xi >> 1, y >> 1, 41) < 0.16) c = VN.kV; else if (h(xi, 7, 19) < 0.22 && y > yt + 4) c = VN.kS; else if (h(xi, 8, 19) < 0.12 && y > yt + 2) c = VN.kL; if (y > 86) c = e_mezcla(c, VN.c4, 0.35); pset(xi, y, c); } }
  for (let y = 92; y < 122; y++) for (let x = 0; x < 320; x++) { mask[y * 320 + x] = 2; pset(x, y, VN.a1); }
  // los almacenes de la derecha, más cerca: tablas, tejado de teja con aleros curvos, la puerta con sacos y un mozo
  for (let x = 196; x < 320; x++) for (let y = 60 + Math.round(Math.sin(x * 0.2) * 2); y < 72; y++) { mask[y * 320 + x] = 0; pset(x, y, h(x >> 1, y >> 1, 42) < 0.4 ? VN.jS : VN.j); }
  for (let y = 70; y < 118; y++) for (let x = 204; x < 320; x++) { mask[y * 320 + x] = 0; const tabla = (x - 204) % 5 === 4; pset(x, y, tabla ? VN.mlS : h(x, y >> 2, 43) < 0.12 ? VN.mlL : VN.ml); }
  for (let y = 112; y < 122; y++) for (let x = 200; x < 320; x++) { mask[y * 320 + x] = 0; pset(x, y, (y - 112) % 4 === 3 || (x + ((y - 112) >> 2) * 6) % 14 === 0 ? VN.pJ : VN.p); }
  poligono([[196, 72], [214, 58], [320, 58], [320, 72]], VN.tj);
  for (let y = 58; y <= 72; y++) for (let x = Math.round(214 - (y - 58) * 1.3); x < 320; x++) pset(x, y, (y - 58) % 3 === 2 ? VN.tjS : (x % 5 === 0 ? VN.tjS : (y - 58) % 3 === 0 ? VN.tjL : VN.tj));
  rect(196, 72, 320, 73, VN.tjS); pset(195, 71, VN.tjL); pset(194, 70, VN.tjL); linea(214, 57, 320, 57, C.k);
  for (const dx of [222, 270]) { rect(dx, 82, dx + 22, 117, C.k); rect(dx + 1, 83, dx + 21, 117, VN.int); for (let k = 0; k < 3; k++) e_saco(R, dx + 2 + k * 6, 117, 6); e_saco(R, dx + 5, 110, 6); rect(dx, 82, dx + 22, 82, VN.mlL); rect(dx + 1, 83, dx + 21, 84, hex('#3a2a20')); }
  // el muelle (primer plano), de losas grandes en perspectiva
  for (let y = 122; y < 180; y++) for (let x = 0; x < 320; x++) { let c;
    if (y < 127) c = y === 122 ? VN.pL : y === 126 || x % 20 === 0 ? VN.pJ : y === 123 ? VN.pL : h(x / 20 | 0, 2, 44) < 0.3 ? VN.pS : VN.p;
    else { const filas = [127, 133, 141, 151, 163, 178, 200], f = filas.findIndex((v) => y < v) - 1, u = (x - 160) / (y - 60) * 3 + (f % 2) * 0.5, col = Math.floor(u), junta = filas.includes(y) || ((u % 1 + 1) % 1) < 0.04 * (1 + (y - 127) / 40);
      const tono = h(col, f, 45); c = junta ? (h(x, y, 46) < 0.3 ? VN.musgo : VN.pJ) : tono < 0.25 ? VN.pS : tono > 0.8 ? VN.pL : VN.p; if (!junta && h(x, y, 47) < 0.05) c = VN.pS; if (!junta && filas.includes(y - 1)) c = e_mezcla(c, VN.pL, 0.4); }
    pset(x, y, c); }
  // la mesa baja del botín: rollos de seda, tinajas de porcelana azul y blanca, un cofre abierto con plata
  e_tinteElipse(R, 158, 161, 26, 2, C.k, 0.35);
  rect(138, 146, 178, 150, C.k); rect(139, 146, 177, 148, C.teca); rect(139, 146, 177, 146, C.tecaL); rect(139, 149, 177, 149, C.tecaS);
  for (const lx of [140, 175]) { rect(lx, 150, lx + 2, 160, C.k); rect(lx + 1, 150, lx + 1, 159, C.tecaS); }
  for (const [sx, c, cs] of [[141, VN.seda1, C.lacaS], [141, VN.seda2, hex('#24506e')], [148, VN.seda3, C.amarilloS ?? hex('#b8901c')]]) { const sy = sx === 141 && c === VN.seda2 ? 139 : 142; rect(sx, sy, sx + 10, sy + 3, c); rect(sx, sy + 3, sx + 10, sy + 3, cs); disco(sx + 10, sy + 1.5, 1.6, cs); pset(sx + 10, sy + 1, C.k); }
  for (const [vx, vh] of [[160, 9], [167, 7]]) { for (let j = 0; j < vh; j++) { const w = j < 2 ? 1 : j < vh - 1 ? 3 : 2; for (let i = -w; i <= w; i++) pset(vx + i, 145 - j, Math.abs(i) === w ? C.k : (j === 3 || j === 5) ? VN.porcA : i < 0 ? C.blanco : VN.porc); } pset(vx, 145 - vh, C.k); }
  rect(170, 139, 177, 145, C.k); rect(171, 140, 176, 145, C.tecaS); rect(171, 140, 176, 141, VN.plata); pset(172, 140, C.blanco); pset(174, 141, VN.plataS); rect(170, 136, 177, 138, C.laca); rect(170, 138, 177, 138, C.dorado);
  // la caja de pesas al pie de la balanza y un libro de cuentas cerrado con su sello
  rect(112, 152, 124, 160, C.k); rect(113, 153, 123, 160, C.teca); rect(113, 153, 123, 153, C.tecaL); for (const [i, c] of [[114, VN.bronce], [117, VN.bronceS], [120, VN.bronce]]) rect(i, 150, i + 2, 152, c);
  e_tinteElipse(R, 96, 161, 22, 2, C.k, 0.3); e_tinteElipse(R, 238, 161, 9, 2, C.k, 0.3);
  // el armero de los gallardetes (los gallardetes se pintan en cada fotograma)
  rect(268, 140, 288, 160, C.k); rect(269, 141, 287, 160, C.teca); rect(269, 141, 287, 142, C.tecaL); rect(286, 143, 287, 160, C.tecaS); for (const ax of [272, 282]) rect(ax - 1, 146, ax + 1, 147, C.k);
  e_tinaja(R, 306, 160, 9, 0);
}

// la paleta de la biblioteca
const BB = Object.fromEntries(Object.entries({
  pared: '#2e2420', paredS: '#221a18', paredL: '#3e3028', mad: '#5a3820', madS: '#3a2414', madL: '#7a5030', madD: '#24160c',
  suelo: '#6a4428', sueloS: '#4a2e1a', sueloL: '#8a5c34', alf: '#7a2a2a', alfS: '#4a1a1e', alfL: '#b0503a', alfA: '#c8a050', alfB: '#2a3a5a',
  noche0: '#0e1430', noche1: '#18204a', noche2: '#263266', noche3: '#3a4478', ciudad: '#141a2a', ciudadL: '#22283c', luzV: '#f8d070', luzVL: '#fff0b0',
  luna: '#f4f0d8', lunaS: '#c8c4b0', cort: '#6a1e24', cortS: '#40101a', cortL: '#8a3434', verde: '#1e7a4a', verdeL: '#5ac88a', verdeS: '#0e4a2a',
  laton: '#c8a048', latonS: '#8a6a28', latonL: '#f0d488', papel: '#ece2c4', papelS: '#c8b890', tinta: '#2a2420', humo: '#9a948a',
  lib: null,
}).filter(([, v]) => v).map(([k, v]) => [k, hex(v)]));
BB.lib = ['#7a2a2a', '#2a4a3a', '#5a3a1e', '#2a3a5a', '#8a6a2a', '#4a2a4a', '#6a2a1e', '#3a5a4a', '#9a7a4a', '#2a2a3a'].map(hex);

// una estantería de pared llena de libros (x0–x1, y0–y1, baldas cada paso): el marco de madera con montantes, las
// baldas con su canto de luz, los libros de alturas y colores distintos con nervios dorados, inclinados, tumbados en
// pila, huecos, algún objeto; la sombra bajo cada balda; k semilla; esc 1 (lejos) o mayor (cerca); luz [x, y] opcional
function e_estanteria(R, x0, y0, x1, y1, paso, k, esc = 1, luz = null) {
  const { rect, pset, linea } = R;
  rect(x0, y0, x1, y1, BB.madD);
  const mont = []; for (let x = x0; x <= x1; x += Math.round(38 * esc)) mont.push(x); if (mont[mont.length - 1] < x1 - 8) mont.push(x1 - Math.round(3 * esc));
  for (let y = y0 + Math.round(4 * esc); y + paso <= y1; y += paso) {
    const yb = y + paso - Math.round(3 * esc);   // la balda donde apoyan los libros
    for (let m = 0; m + 1 < mont.length; m++) { let x = mont[m] + Math.round(3 * esc); const xe = mont[m + 1] - 1;
      rect(x, y, xe, y + 1, C.k);   // la sombra de la balda de arriba
      while (x < xe - 2) { const r = h(x, y, 50 + k), w = Math.round((2 + Math.floor(r * 3)) * esc), alto = Math.round((paso - 5 * esc) * (0.6 + h(x, y, 51 + k) * 0.35));
        if (r > 0.93 && x + 10 * esc < xe) {   // una pila de libros tumbados
          let yy = yb; for (let i = 0; i < 3; i++) { const L = Math.round((9 - i) * esc), c = BB.lib[Math.floor(h(x, i, 52 + k) * 10)]; rect(x, yy - Math.round(2 * esc), x + L, yy - 1, c); rect(x, yy - Math.round(2 * esc), x + L, yy - Math.round(2 * esc), e_mezcla(c, C.blanco, 0.25)); pset(x + L, yy - 1, BB.papelS); yy -= Math.round(2 * esc) + 1; }
          x += Math.round(11 * esc); continue; }
        if (r < 0.04) { x += Math.round(5 * esc); continue; }   // un hueco
        if (r > 0.88 && r <= 0.93 && x + 6 * esc < xe) {   // un jarrón o un busto pequeño
          const vx = x + Math.round(3 * esc), vh = Math.round(alto * 0.8); if (h(x, y, 53) < 0.5) { for (let j = 0; j < vh; j++) { const w2 = Math.round((j < vh * 0.3 ? 1 : j < vh * 0.8 ? 2.5 : 1.5) * esc); rect(vx - w2, yb - 1 - j, vx + w2, yb - 1 - j, j % 4 === 1 ? hex('#3a6a8a') : hex('#d8d0c0')); } }
          else { rect(vx - Math.round(2 * esc), yb - Math.round(3 * esc), vx + Math.round(2 * esc), yb - 1, hex('#8a8478')); R.disco(vx, yb - Math.round(6 * esc), 2 * esc, hex('#b8b0a0')); pset(vx - 1, yb - Math.round(7 * esc), hex('#d8d0c0')); }
          x += Math.round(8 * esc); continue; }
        const c = BB.lib[Math.floor(h(x, y, 54 + k) * 10)], ya = yb - alto, inclin = r > 0.8 && r <= 0.88;
        if (inclin) { for (let j = 0; j < alto; j++) { const dx = Math.round(j * 0.35); rect(x + dx, yb - 1 - j, x + dx + w - 1, yb - 1 - j, j === alto - 1 ? e_mezcla(c, C.blanco, 0.3) : c); } x += w + Math.round(alto * 0.35) + 1; continue; }
        rect(x, ya, x + w - 1, yb - 1, c); if (w > 1) rect(x + w - 1, ya, x + w - 1, yb - 1, e_mezcla(c, C.k, 0.4)); rect(x, ya, x, yb - 1, e_mezcla(c, C.blanco, 0.22));
        for (const fy of [ya + Math.round(2 * esc), yb - Math.round(3 * esc)]) for (let i = x; i < x + w; i++) pset(i, fy, (i - x) === 0 && w > 2 ? BB.latonS : BB.laton);
        if (esc > 1.2 && alto > 12) { rect(x, ya + Math.round(alto * 0.4), x + w - 2, ya + Math.round(alto * 0.4) + 1, e_mezcla(c, C.k, 0.3)); }
        x += w + (h(x, y, 55 + k) < 0.15 ? 1 : 0); }
    }
    rect(x0, yb, x1, yb + Math.round(2 * esc), BB.mad); rect(x0, yb, x1, yb, BB.madL); rect(x0, yb + Math.round(2 * esc), x1, yb + Math.round(2 * esc), BB.madS);
  }
  for (const mx of mont) { const w = Math.round(3 * esc); rect(mx, y0, mx + w - 1, y1, BB.mad); rect(mx, y0, mx, y1, BB.madL); rect(mx + w - 1, y0, mx + w - 1, y1, BB.madS); }
  // la cornisa de arriba y el zócalo
  rect(x0, y0 - Math.round(4 * esc), x1, y0, BB.mad); rect(x0, y0 - Math.round(4 * esc), x1, y0 - Math.round(4 * esc), BB.madL); rect(x0, y0, x1, y0, BB.madS);
  for (let x = x0; x <= x1; x += 4) pset(x, y0 - Math.round(2 * esc), BB.madS);
  // luz cálida de la lámpara que baña la estantería de cerca
  if (luz) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const d = Math.hypot(x - luz[0], (y - luz[1]) * 1.2) / luz[2]; if (d < 1 && (1 - d) * 0.9 > e_bay(x, y)) pset(x, y, e_mezcla(R.pget(x, y), BB.luzV, 0.18 * (1 - d) + 0.05)); }
}

// el parqué en espiga entre y0 e y1 con las juntas, las vetas y el brillo; la perspectiva hacia (160, yv)
function e_parque(R, y0, y1, yv) {
  for (let y = y0; y < y1; y++) for (let x = 0; x < 320; x++) { const d = (y - yv), u = (x - 160) / d * 14, v = 140 / d * 8, a = Math.floor(u + v), b = Math.floor(u - v), par = (a + b) & 1;
    const fu = (u + v) % 1, fv = (u - v) % 1, junta = (par ? Math.abs(fu) : Math.abs(fv)) < 0.09;
    let c = junta ? BB.sueloS : (h(a, b, 60) < 0.3 ? BB.sueloS : h(a, b, 61) > 0.8 ? BB.sueloL : BB.suelo); if (!junta && h(x, y, 62) < 0.07) c = e_mezcla(c, BB.sueloS, 0.5); R.pset(x, y, c); }
}

// la noche por la ventana (se pinta en cada fotograma, recortada al hueco: mask === 3): las estrellas que titilan, la
// luna creciente con nubes que la cruzan, las ventanas de la ciudad que se encienden y apagan, la farola con su halo y
// el tranvía que pasa con sus ventanas iluminadas; [x0, y0, x1, y1] el hueco, yc la línea de los tejados, calle la y de
// la calle (o null), farola [x, y] o null
function e_nocheVentana(R, t, mask, x0, y0, x1, y1, yc, calle, farola, luna) {
  const ps = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < 320 && y >= 0 && y < 180 && mask[y * 320 + x] === 3) R.pset(x, y, c); };
  for (let k = 0; k < 26; k++) { const x = x0 + Math.round(h(k, 1, 70) * (x1 - x0)), y = y0 + Math.round(h(k, 2, 70) * (yc - y0 - 6)), b = Math.sin(t * (1.5 + h(k, 3, 70) * 2) + k * 2); if (b > -0.3) ps(x, y, b > 0.7 ? C.blanco : BB.lunaS); if (b > 0.9 && k % 4 === 0) { ps(x + 1, y, BB.noche3); ps(x - 1, y, BB.noche3); ps(x, y + 1, BB.noche3); ps(x, y - 1, BB.noche3); } }
  if (luna) { const [lx, ly, lr] = luna; for (let j = -lr - 3; j <= lr + 3; j++) for (let i = -lr - 3; i <= lr + 3; i++) { const d = Math.hypot(i, j); if (d <= lr) { if (Math.hypot(i + lr * 0.55, j - lr * 0.2) > lr * 0.85) ps(lx + i, ly + j, i > lr * 0.3 || j > lr * 0.5 ? BB.lunaS : BB.luna); } else if (d < lr + 3 && (lr + 3 - d) / 3 * 0.6 > e_bay(lx + i, ly + j)) ps(lx + i, ly + j, BB.noche3); } }
  for (const [nx, ny, w, v] of [[x0, y0 + 14, 22, 1.6], [x0 + 40, y0 + 26, 16, 2.4]]) { const cx = x0 + ((nx - x0 + t * v) % (x1 - x0 + 50)) - 25; for (let i = -w; i <= w; i++) for (let j = -2; j <= 2; j++) if ((i / w) ** 2 + (j / 2.5) ** 2 < 1 && ((i + j) & 1)) ps(cx + i, ny + j, j < 0 ? BB.noche3 : BB.noche2); }
  // las ventanas de la ciudad que se encienden y apagan
  for (let k = 0; k < 14; k++) { const x = x0 + 2 + Math.round(h(k, 4, 71) * (x1 - x0 - 4)), y = yc + 3 + Math.round(h(k, 5, 71) * ((calle ?? y1) - yc - 8)), on = Math.sin(t * 0.4 + k * 2.3) > -0.4; if (R.pget(x, y) === BB.ciudad || R.pget(x, y) === BB.ciudadL || R.pget(x, y) === BB.luzV || R.pget(x, y) === hex('#5a4a2a')) { ps(x, y, on ? BB.luzV : hex('#5a4a2a')); ps(x, y + 1, on ? BB.luzV : hex('#5a4a2a')); } }
  if (farola) { const [fx, fy] = farola; for (let j = -10; j <= 10; j++) for (let i = -10; i <= 10; i++) { const d = Math.hypot(i, j * 1.1); if (d < 10 && (1 - d / 10) * (0.85 + Math.sin(t * 7) * 0.05) > e_bay(fx + i, fy + j) + 0.15) { const p = R.pget(fx + i, fy + j); if (p) ps(fx + i, fy + j, e_mezcla(p, BB.luzV, 0.45)); } }
    for (let y = fy + 2; y < (calle ?? y1); y++) ps(fx, y, C.k); ps(fx - 2, fy - 2, C.k); ps(fx + 2, fy - 2, C.k); for (let i = -1; i <= 1; i++) { ps(fx + i, fy - 1, BB.luzVL); ps(fx + i, fy, BB.luzV); ps(fx + i, fy + 1, C.k); } ps(fx, fy - 3, C.k); }
  if (calle != null) { const v = 22, L = 34, tx = ((t * v) % (x1 - x0 + L + 60)) + x0 - L - 30;
    for (let i = 0; i < L; i++) for (let j = 0; j < 9; j++) { const x = tx + i, y = calle - 9 + j; let c = j === 0 || j === 8 ? C.k : j < 3 ? hex('#a8823a') : j < 6 ? ((i % 6) < 4 && i > 1 && i < L - 2 ? (j === 3 ? BB.luzVL : BB.luzV) : hex('#6a4a2a')) : hex('#8a5a2a'); ps(x, y, c); }
    ps(tx + L / 2, calle - 12, C.k); ps(tx + L / 2 + 1, calle - 11, C.k); ps(tx + L / 2 - 1, calle - 10, C.k); if (Math.sin(t * 9) > 0.7) ps(tx + L / 2 + 2, calle - 13, BB.luzVL);
    for (let i = x0; i <= x1; i++) ps(i, calle, (i & 3) ? hex('#3a3a46') : hex('#6a6a78')); }
}

// la flota de humo rojo que sale del cuaderno (n juncos de humo y la cinta de humo), compuesta en un búfer aparte y
// mezclada sobre la escena como luz translúcida; respeta la zona de Atom y la barra del año
function e_flotaHumo(R, t, f, [nx, ny], cam) {
  let m = e_capas.get(R); if (!m) { m = new Map(); e_capas.set(R, m); }
  let tmp = m.get('~humo'); if (!tmp) { tmp = R.nuevo(); m.set('~humo', tmp); }
  const VACIO = 0x01020304, M1 = 0x01010101, M2 = 0x02020202, M3 = 0x03030303; tmp.fill(VACIO);
  const prev = R.usar(tmp), cerca = cam === 'cerca', out = [];
  // la cinta de humo que sube del cuaderno, retorciéndose
  const altoH = Math.min(1, f * 3) * (cerca ? 90 : 70);
  for (let i = 0; i < altoH; i += 1) { const y = ny - 2 - i, x = nx + Math.sin(i * 0.12 - t * 2.2) * (2 + i * 0.12) + Math.sin(i * 0.05 + t) * i * 0.08, r = 0.8 + i * 0.05; R.disco(x, y, r, i % 7 < 2 ? M3 : M1); }
  // los juncos de humo: nacen del cuaderno uno tras otro, crecen y se van a su sitio en la sala, donde navegan
  const N = 12, dest = cerca
    ? [[60, 74, 0.42], [204, 70, 0.5], [120, 56, 0.3], [40, 110, 0.36], [244, 112, 0.34], [170, 104, 0.3], [90, 92, 0.26], [230, 42, 0.2], [24, 60, 0.22], [150, 62, 0.2], [260, 72, 0.18], [100, 128, 0.18]]
    : [[60, 66, 0.5], [220, 74, 0.56], [150, 54, 0.32], [36, 112, 0.34], [270, 120, 0.4], [110, 96, 0.3], [190, 112, 0.26], [250, 50, 0.24], [84, 44, 0.2], [150, 82, 0.2], [20, 74, 0.2], [300, 96, 0.18]];
  for (let k = 0; k < N; k++) { const u = Math.max(0, Math.min(1, (f - k * 0.055) / 0.4)); if (u <= 0) continue;
    const e = u * u * (3 - 2 * u), [dx, dy, ds] = dest[k], d = dx < nx ? -1 : 1;
    const x = lerp(nx, dx, e) + Math.sin(t * 0.5 + k * 1.7) * 6 * e, y = lerp(ny - 10, dy, e) + Math.sin(t * 0.9 + k) * 3 * e, s = lerp(0.04, ds, e);
    e_juncoHumo(R, x, y, t, s, d, M1, M2, M3);
    // la estela de humo detrás de cada junco
    for (let i = 1; i < 10; i++) { const ex = x - d * (50 * s + i * 3), ey = y + Math.sin(t * 2 + i + k) * 1.5; if ((i + k) % 2) R.disco(ex, ey, Math.max(0.6, 2.4 * s * (1 - i / 10) * 3), M3); }
    out.push([Math.round(x), Math.round(y), +s.toFixed(2)]); }
  R.usar(prev);
  // la mezcla: el rojo translúcido (cuerpo, sombra y borde claro), con trama en el borde para que se lea como humo
  const B = R.buf, ROJO = hex('#ff4a30'), ROJOS = hex('#b8202a'), ROJOL = hex('#ffb08a'), dis = (t * 2) | 0;
  for (let y = 0; y < 180; y++) { const fila = y * 320;
    for (let x = 0; x < 320; x++) { const v = tmp[fila + x]; if (v === VACIO) continue;
      if ((x >= 274 && y <= 48) || (y <= 20 && x >= 16 && x <= 174)) continue;   // la zona de Atom y la barra del año, tranquilas
      const borde = tmp[fila + x - 1] === VACIO || tmp[fila + x + 1] === VACIO || (y > 0 && tmp[fila - 320 + x] === VACIO);
      if (v === M3 && ((x + y + dis) & 1)) continue;
      const c = v === M2 ? ROJOS : borde ? ROJOL : ROJO, a = v === M3 ? 0.34 : borde ? 0.72 : v === M2 ? 0.62 : 0.52;
      B[fila + x] = e_mezcla(B[fila + x], c, a); } }
  return out;
}

// un junco de humo para la flota del cuaderno, de silueta simple y clara: casco ancho (m2), tres velas de abanico
// separadas (m1) con sus listones (m2) y el gallardete (m3); x, y: la flotación; s escala (1 = 100 px); d dirección
function e_juncoHumo(R, x, y, t, s, d, m1, m2, m3) {
  const P = (pts) => pts.map(([u, v]) => [x + u * d * s, y - v * s]);
  R.poligono(P([[-50, 24], [-42, 26], [-36, 13], [36, 11], [48, 17], [44, 2], [34, -4], [-34, -4], [-44, 3], [-50, 12]]), m2);
  if (s > 0.12) R.linea(x - 36 * d * s, y - 13 * s, x + 36 * d * s, y - 11 * s, m1);
  for (const [m, alto, w] of [[-40, 40, 0.55], [-4, 70, 1], [26, 52, 0.75]]) {
    const vb = 18, vt = alto, a = m - 22 * w, b = m + 2;
    R.linea(x + m * d * s, y - 12 * s, x + m * d * s, y - (alto + 4) * s, m2);
    R.poligono(P([[b, vt - 2], [a + 2, vt + 4], [a - 3, (vt + vb) / 2], [a + 1, vb], [b + 1, vb]]), m1);
    if (s > 0.1) for (let v = vb + 7; v < vt - 2; v += 7) R.linea(x + (a - 1) * d * s, y - v * s, x + b * d * s, y - v * s, m2);
    if (m === -4) { const ty = Math.round(y - (alto + 4) * s); for (let i = 1; i < Math.max(3, 12 * s); i++) R.pset(Math.round(x + m * d * s - i * d), ty + Math.round(Math.sin(t * 6 - i * 0.6)), m3); }
  }
}

// la lámpara verde de banquero (x centro, y base): el pie de latón, el brazo, la pantalla de vidrio verde con su brillo
// y la cadenita; el charco de luz cálida lo pinta quien la llama
function e_lampara(R, x, y, t, s = 1) {
  const { rect, pset, linea } = R, w = Math.round(9 * s), hp = Math.round(5 * s), yp = y - Math.round(12 * s);
  rect(x - Math.round(5 * s), y - 2, x + Math.round(5 * s), y, C.k); rect(x - Math.round(4 * s), y - 1, x + Math.round(4 * s), y, BB.laton); rect(x - Math.round(4 * s), y - 1, x - 1, y - 1, BB.latonL);
  rect(x - 1, yp + hp, x, y - 2, BB.latonS); pset(x - 1, yp + hp + 2, BB.latonL);
  for (let j = 0; j <= hp; j++) { const ww = Math.round(w * (0.55 + 0.45 * j / hp)); rect(x - ww, yp + j, x + ww, yp + j, j === 0 ? C.k : j === hp ? BB.verdeS : BB.verde); pset(x - ww, yp + j, C.k); pset(x + ww, yp + j, C.k); }
  for (let i = -w + 2; i < w - 2; i += 3) pset(x + i, yp + 1 + (i & 1), BB.verdeL);
  rect(x - w, yp + hp + 1, x + w, yp + hp + 1, BB.luzVL); rect(x - Math.round(w * 0.6), yp + hp + 2, x + Math.round(w * 0.6), yp + hp + 2, BB.luzV);
  linea(x + Math.round(w * 0.6), yp + hp + 1, x + Math.round(w * 0.6) + Math.round(Math.sin(t * 1.2) * 0.6), yp + hp + Math.round(5 * s), BB.latonS); pset(x + Math.round(w * 0.6), yp + hp + Math.round(5 * s) + 1, BB.laton);
  return [x, yp + hp + 1];
}

// un charco de luz cálida tramada (cx, cy, rx, ry), que titila un poco
function e_charcoLuz(R, cx, cy, rx, ry, t, a = 0.35) {
  const fl = 1 + Math.sin(t * 9) * 0.03 + Math.sin(t * 2.3) * 0.02;
  for (let y = Math.max(0, cy - ry); y <= Math.min(179, cy + ry); y++) for (let x = Math.max(0, cx - rx); x <= Math.min(319, cx + rx); x++) { const d = Math.hypot((x - cx) / rx, (y - cy) / ry); if (d < 1 && (1 - d) * fl > e_bay(x, y) * 0.9) R.pset(x, y, e_mezcla(R.pget(x, y), BB.luzV, a * (1 - d * 0.6))); }
}

// el globo terráqueo en su pie de madera (x centro, suelo, r radio), que gira despacio: el mar, los continentes que
// pasan, el meridiano de latón y el brillo
function e_globo(R, x, suelo, r, t) {
  const { rect, pset, linea } = R, cy = suelo - 10 - r;
  rect(x - 7, suelo - 2, x + 7, suelo, C.k); rect(x - 6, suelo - 1, x + 6, suelo, BB.mad); rect(x - 6, suelo - 1, x - 2, suelo - 1, BB.madL);
  rect(x - 1, cy + r, x + 1, suelo - 2, BB.madS); pset(x - 1, suelo - 5, BB.madL); linea(x - 5, suelo - 2, x - 1, cy + r + 2, BB.madS); linea(x + 5, suelo - 2, x + 1, cy + r + 2, BB.madS);
  const rot = t * 0.25;
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j); if (d > r) continue; const lat = Math.asin(j / r), lon = Math.asin(Math.max(-1, Math.min(1, i / Math.max(0.5, Math.sqrt(r * r - j * j))))) + rot;
    const tierra = Math.sin(lon * 2.1 + Math.sin(lat * 3) * 1.2) + Math.cos(lat * 2.6 + lon * 0.7) * 0.8 > 0.7;
    let c = tierra ? (i > r * 0.35 ? hex('#8a7a3a') : hex('#c8b060')) : (i > r * 0.35 ? hex('#2a4a6a') : hex('#4a7aa0')); if (d > r - 1) c = C.k; if (i < -r * 0.3 && j < -r * 0.3 && d < r * 0.7 && d > r * 0.45) c = e_mezcla(c, C.blanco, 0.5); pset(x + i, cy + j, c); }
  for (let a = -2.4; a <= 2.4; a += 0.08) { const xx = Math.round(x + Math.sin(a) * (r + 2) * 0.35 + 1), yy = Math.round(cy - Math.cos(a) * (r + 2)); pset(xx, yy, BB.laton); }
  pset(x + 1, cy - r - 2, BB.latonL); pset(x, cy + r + 2, BB.laton);
  return [x, cy];
}

// el gato dormido hecho un ovillo, con la cola que se mueve y las orejas (x, y: la base)
function e_gatoDuerme(R, x, y, t) {
  const { rect, pset } = R, res = Math.sin(t * 1.6) > 0 ? 0 : 1;
  for (let j = 0; j < 5; j++) { const w = [4, 6, 7, 7, 6][j]; rect(x - w, y - 5 + j + (j === 0 ? res : 0), x + w, y - 5 + j, j < 2 ? hex('#4a4a52') : hex('#34343c')); }
  rect(x + 4, y - 7, x + 7, y - 4, hex('#4a4a52')); pset(x + 4, y - 8, hex('#4a4a52')); pset(x + 7, y - 8, hex('#4a4a52')); pset(x + 5, y - 5, C.k); pset(x + 6, y - 5, C.k);
  for (let i = -5; i <= 3; i += 3) pset(x + i, y - 3, hex('#5a5a64'));
  const c = Math.sin(t * 1.3); for (let i = 0; i < 6; i++) pset(x - 6 - i, y - 1 - Math.round(Math.sin(i * 0.6 + c) * (i / 3)), hex('#34343c'));
}

// la biblioteca general (ver la cabecera de biblioteca)
function e_bibliotecaGeneral(R, t) {
  const { rect, pset, linea } = R, suelo = 156;
  const capa = e_capa(R, 'bb-general', (mask) => e_bbGeneralFijo(R, mask)), mask = capa.mask;
  R.copiar(capa.b);
  e_nocheVentana(R, t, mask, 126, 24, 194, 112, 80, 108, [140, 86], [176, 40, 6]);
  // las cortinas que se mecen un poco con el aire de la ventana
  for (const [cx, d] of [[118, 1], [198, -1]]) for (let y = 22; y < 120; y++) { const off = Math.round(Math.sin(t * 0.8 + y * 0.05) * (y / 120) * 1.5 * d); for (let i = 0; i < 10; i++) { const x = cx + i * d + off, pl = (i + Math.round(y * 0.04)) % 4; pset(x, y, i === 9 ? C.k : pl === 0 ? BB.cortS : pl === 2 ? BB.cortL : BB.cort); } if (y % 2 === 0) pset(cx + 10 * d + off, y, BB.cortS); }
  for (const [cx, d] of [[118, 1], [198, -1]]) { rect(Math.min(cx, cx + 10 * d) - 1, 70, Math.max(cx, cx + 10 * d) + 1, 72, BB.laton); pset(cx + 5 * d, 73, BB.latonS); }
  // la lámpara verde y su luz sobre la mesa, el suelo y la estantería; la polilla que da vueltas y las motas de polvo
  const lamp = e_lampara(R, 224, 140, t);
  e_charcoLuz(R, 214, 146, 44, 16, t, 0.3);
  { const a = t * 3.1, px = Math.round(224 + Math.cos(a) * 7 + Math.sin(t * 7) * 1.5), py = Math.round(124 + Math.sin(a * 1.3) * 4); pset(px, py, BB.papel); pset(px + (Math.sin(t * 30) > 0 ? 1 : -1), py, BB.papelS); }
  for (let k = 0; k < 9; k++) { const x = 200 + ((k * 13 + t * (1 + k % 3)) % 48), y = 112 + ((k * 7 + t * 2.2 * (k % 2 ? 1 : -1)) % 28 + 28) % 28; if (Math.sin(t * 2 + k) > -0.2) pset(Math.round(x), Math.round(y), BB.luzVL); }
  // el globo que gira y el gato del sillón
  const globo = e_globo(R, 262, suelo, 10, t);
  e_gatoDuerme(R, 22, 133, t);
  return { encuadre: 'sala', camara: 'general', suelo, libre: [40, 250], cuaderno: [158, 140], mesa: { x0: 146, x1: 238, y: 140 }, lampara: lamp, globo, ventana: [126, 24, 194, 112], escritor: [131, suelo] };
}

// lo fijo de la biblioteca general
function e_bbGeneralFijo(R, mask) {
  const { rect, pset, linea, disco, poligono } = R;
  // la pared de papel pintado oscuro (un damasco muy suave) y el techo con su moldura
  for (let y = 0; y < 150; y++) for (let x = 0; x < 320; x++) { const dm = ((x % 12) - 6) ** 2 / 20 + ((y % 16) - 8) ** 2 / 40 < 0.6 && ((x / 12 | 0) + (y / 16 | 0)) % 2 === 0; pset(x, y, y < 10 ? (y === 9 ? BB.madS : BB.paredS) : dm && h(x, y, 63) < 0.7 ? BB.paredL : (h(x, y, 64) < 0.06 ? BB.paredS : BB.pared)); }
  rect(0, 8, 319, 9, BB.mad); rect(0, 8, 319, 8, BB.madL);
  // las dos estanterías altas (la derecha empieza baja para dejar tranquila la zona de Atom)
  e_estanteria(R, 0, 24, 112, 150, 21, 0, 1);
  e_estanteria(R, 208, 52, 320, 150, 21, 3, 1, [222, 128, 60]);
  // encima de la estantería derecha, la pared tranquila con un aplique apagado; encima de la izquierda, dos jarrones
  rect(226, 30, 236, 44, BB.madS); rect(227, 31, 235, 43, hex('#3a4a3a')); rect(227, 31, 235, 31, BB.madL); for (let i = 228; i < 235; i++) pset(i, 38 + Math.round(Math.sin(i) * 1), hex('#5a6a4a'));   // un paisajito enmarcado
  // la ventana de medio punto: el marco de madera, el hueco (máscara 3) con la ciudad de noche, los parteluces
  const vx0 = 126, vx1 = 194, vy0 = 24, vy1 = 112, cxv = 160, rv = 34;
  rect(vx0 - 4, vy0 + 6, vx1 + 4, vy1 + 6, BB.madS);
  for (let y = vy0 - 4; y <= vy1 + 4; y++) for (let x = vx0 - 4; x <= vx1 + 4; x++) { const arco = y < vy0 + rv ? Math.hypot(x - cxv, y - (vy0 + rv)) : 0; if (y < vy0 + rv && arco > rv + 4) continue; pset(x, y, arco > rv + 2 || x < vx0 - 2 || x > vx1 + 2 || y > vy1 + 2 ? BB.mad : BB.madL); }
  for (let y = vy0 - 2; y <= vy1; y++) for (let x = vx0; x <= vx1; x++) { if (y < vy0 + rv && Math.hypot(x - cxv, y - (vy0 + rv)) > rv) continue; mask[y * 320 + x] = 3;
    const u = (y - vy0) / (80 - vy0) * 3, i = Math.min(2, Math.floor(u)); pset(x, y, (u - i) > e_bay(x, y) ? [BB.noche1, BB.noche2, BB.noche3, BB.noche3][i + 1] : [BB.noche0, BB.noche1, BB.noche2][i]); }
  // los tejados de Buenos Aires: casas, una cúpula y un tanque de agua; la calle con su acera
  const techo = (x) => { if (x > 140 && x < 160) return 66 - Math.round(Math.sqrt(Math.max(0, 100 - (x - 150) ** 2)) * 0.9); if (x < 136) return 82 - (x > 130 ? 6 : 0); if (x > 176) return 76 + ((x / 7 | 0) % 2) * 4; return 80; };
  for (let x = vx0; x <= vx1; x++) for (let y = techo(x); y <= vy1; y++) if (mask[y * 320 + x] === 3) pset(x, y, y > 100 ? hex('#1a1e2c') : ((x + y) % 9 === 0 ? BB.ciudadL : BB.ciudad));
  for (let y = 56; y < 80; y++) for (let x = 141; x <= 159; x++) if (y >= techo(x) && mask[y * 320 + x] === 3) pset(x, y, x < 147 ? hex('#3a4258') : hex('#262c40'));
  for (let y = 56; y < 80; y++) for (let x = 142; x <= 158; x += 4) if (y >= techo(x) && mask[y * 320 + x] === 3) pset(x, y, hex('#1a2030'));
  rect(149, 52, 151, 56, BB.ciudadL); pset(150, 51, BB.ciudadL); pset(150, 54, BB.luzV);
  for (let y = 70; y < 102; y += 6) for (let x = vx0 + 3; x < vx1 - 2; x += 6) if (mask[y * 320 + x] === 3 && R.pget(x, y) === BB.ciudad && h(x, y, 65) < 0.5) { pset(x, y, h(x, y, 66) < 0.6 ? BB.luzV : hex('#5a4a2a')); pset(x, y + 1, h(x, y, 66) < 0.6 ? BB.luzV : hex('#5a4a2a')); }
  for (let x = vx0; x <= vx1; x++) { pset(x, 109, hex('#4a4a56')); pset(x, 110, hex('#3a3a46')); pset(x, 111, hex('#2a2a36')); pset(x, 112, hex('#2a2a36')); }
  // los parteluces y el antepecho
  rect(159, vy0 - 2, 161, vy1, BB.madL); rect(161, vy0, 161, vy1, BB.madS); rect(vx0, 62, vx1, 63, BB.madL); rect(vx0, 64, vx1, 64, BB.madS); rect(vx0, 88, vx1, 88, BB.madL);
  for (let a = 0; a < Math.PI; a += 0.02) { const x = Math.round(cxv + Math.cos(a) * 18), y = Math.round(vy0 + rv - Math.sin(a) * 18); pset(x, y, BB.madL); }
  rect(vx0 - 6, vy1 + 2, vx1 + 6, vy1 + 6, BB.mad); rect(vx0 - 6, vy1 + 2, vx1 + 6, vy1 + 2, BB.madL); rect(vx0 - 6, vy1 + 6, vx1 + 6, vy1 + 6, BB.madD);
  // la barra de las cortinas, en y 23–24 (18/12/2026: en y 17–18 pasaba por la base de las cifras del año); las
  // cortinas cuelgan de ella desde y 22
  rect(112, 23, 208, 24, BB.latonS); rect(112, 23, 208, 23, BB.laton); for (const bx of [112, 208]) { disco(bx, 23.5, 1.6, BB.laton); pset(bx, 22, BB.latonL); }
  // el zócalo de madera bajo la ventana
  for (let y = 120; y < 150; y++) for (let x = 112; x < 208; x++) pset(x, y, (x - 112) % 24 === 0 || y === 120 || y === 149 ? BB.madS : (x - 112) % 24 === 2 || y === 122 ? BB.madL : (h(x, y >> 1, 67) < 0.1 ? BB.madS : BB.mad));
  // el suelo de parqué y la alfombra con su cenefa
  e_parque(R, 150, 180, 60);
  rect(0, 149, 319, 150, BB.madD);
  for (let y = 156; y < 177; y++) { const u = (y - 156) / 21, xa = Math.round(108 - u * 18), xb = Math.round(232 + u * 18); for (let x = xa; x <= xb; x++) { const bx = Math.min(x - xa, xb - x), by = Math.min(y - 156, 176 - y); let c = bx < 3 || by < 2 ? BB.alfS : bx < 5 || by < 3 ? BB.alfA : ((x + y * 2) % 8 < 2 && (x - y) % 6 === 0) ? BB.alfA : ((x >> 2) + (y >> 1)) % 7 === 0 ? BB.alfB : BB.alf; if (bx === 3 && (y & 1)) c = BB.alfL; pset(x, y, c); } }
  // la luz de la luna que entra por la ventana y cae sobre el suelo, en diagonal
  for (let y = 150; y < 180; y++) { const d = Math.round((y - 150) * 1.1); for (let x = 134 + d; x <= 178 + d; x++) if (((x + y) & 1) === 0 && x < 320) pset(x, y, e_mezcla(R.pget(x, y), hex('#8a9ac8'), 0.22)); }
  // la escalera de biblioteca apoyada en la estantería izquierda, con su barra de latón y sus ruedas
  rect(60, 26, 112, 27, BB.laton); rect(60, 26, 112, 26, BB.latonL);
  for (const [xa, xb] of [[66, 72], [80, 86]]) linea(xa, 28, xb, 155, C.k);
  for (const [xa, xb] of [[67, 73], [81, 87]]) { linea(xa, 28, xb, 155, BB.madL); linea(xa + 1, 28, xb + 1, 155, BB.mad); }
  for (let y = 36; y < 152; y += 10) { const u = (y - 28) / 127, a = Math.round(68 + u * 6), b = Math.round(82 + u * 6); rect(a, y, b, y + 1, BB.madS); rect(a, y, b, y, BB.madL); }
  for (const wx of [73, 87]) { disco(wx, 155, 1.6, C.k); pset(wx, 155, BB.laton); } pset(67, 27, BB.latonS); pset(81, 27, BB.latonS);
  // el sillón de lectura (izquierda) con su cojín
  rect(4, 126, 40, 156, C.k); rect(5, 127, 39, 155, BB.cort); rect(5, 127, 39, 129, BB.cortL); for (let x = 9; x < 38; x += 6) pset(x, 132, BB.cortS);
  rect(2, 136, 10, 156, C.k); rect(3, 137, 9, 155, BB.cortS); rect(3, 137, 9, 138, BB.cortL); rect(34, 136, 42, 156, C.k); rect(35, 137, 41, 155, BB.cort); rect(35, 137, 41, 138, BB.cortL);
  rect(11, 140, 33, 146, BB.cortL); rect(11, 146, 33, 146, BB.cortS); for (const lx of [5, 38]) rect(lx, 156, lx + 1, 157, BB.madD);
  e_tinteElipse(R, 22, 157, 22, 2, C.k, 0.4);
  // la mesa de escritorio: el tablero con su canto, el frente con cajones de tiradores de latón y las patas torneadas
  e_tinteElipse(R, 192, 157, 50, 3, C.k, 0.45);
  rect(144, 137, 240, 144, C.k); rect(145, 137, 239, 140, BB.madL); for (let x = 146; x < 239; x += 1) if (h(x, 1, 68) < 0.3) pset(x, 138 + (x % 2), BB.mad); rect(145, 141, 239, 143, BB.mad); rect(145, 141, 239, 141, BB.latonS);
  rect(146, 144, 238, 149, C.k); rect(147, 144, 237, 148, BB.madS); for (const dx of [160, 192, 224]) { rect(dx - 12, 145, dx + 12, 148, BB.mad); rect(dx - 12, 145, dx + 12, 145, BB.madL); pset(dx, 146, BB.laton); pset(dx + 1, 146, BB.latonL); }
  for (const lx of [148, 234]) { rect(lx, 149, lx + 3, 156, C.k); rect(lx + 1, 149, lx + 2, 156, BB.mad); rect(lx + 1, 152, lx + 2, 152, BB.madL); }
  // sobre la mesa: el cuaderno abierto, el tintero con la pluma, la pila de libros, un secante y un vaso
  rect(149, 137, 169, 140, C.k); rect(150, 137, 158, 139, BB.papel); rect(160, 137, 168, 139, BB.papel); rect(159, 137, 159, 140, BB.papelS); for (let x = 151; x < 168; x += 2) if (x !== 159) pset(x, 138, BB.tinta); pset(152, 137, BB.tinta); pset(162, 137, BB.tinta);
  rect(176, 134, 181, 138, C.k); rect(177, 135, 180, 138, hex('#2a2a4a')); rect(177, 135, 180, 135, hex('#6a6a9a')); linea(181, 133, 186, 128, BB.papel); linea(182, 133, 187, 128, BB.papelS); pset(186, 127, C.blanco);
  for (const [bx, by, w, c] of [[196, 138, 16, BB.lib[3]], [197, 135, 14, BB.lib[0]], [195, 132, 15, BB.lib[4]]]) { rect(bx, by - 2, bx + w, by, C.k); rect(bx + 1, by - 2, bx + w - 1, by - 1, c); rect(bx + w - 2, by - 2, bx + w - 1, by - 1, BB.papel); rect(bx + 1, by - 2, bx + w - 3, by - 2, e_mezcla(c, C.blanco, 0.3)); }
  rect(232, 134, 235, 138, hex('#8ab0c0')); rect(232, 134, 232, 138, C.blanco); rect(232, 137, 235, 138, hex('#c8a060'));
  // la sombra de la estantería derecha sobre el suelo y el zócalo
  for (const x0 of [0, 208]) rect(x0, 150, x0 + 112, 151, BB.madD);
}

// la biblioteca de cerca (ver la cabecera de biblioteca)
function e_bibliotecaCerca(R, t) {
  const { rect, pset, linea } = R, suelo = 164;
  const capa = e_capa(R, 'bb-cerca', (mask) => e_bbCercaFijo(R, mask)), mask = capa.mask;
  R.copiar(capa.b);
  e_nocheVentana(R, t, mask, 214, 22, 260, 138, 92, 134, [228, 100], [246, 40, 7]);
  const lamp = e_lampara(R, 250, 151, t, 1.6);
  e_charcoLuz(R, 236, 154, 70, 22, t, 0.32);
  { const a = t * 3, px = Math.round(250 + Math.cos(a) * 10 + Math.sin(t * 7) * 2), py = Math.round(122 + Math.sin(a * 1.4) * 5); pset(px, py, BB.papel); pset(px + (Math.sin(t * 30) > 0 ? 1 : -1), py, BB.papelS); }
  for (let k = 0; k < 12; k++) { const x = 214 + ((k * 13 + t * (1 + k % 3)) % 70), y = 110 + ((k * 7 + t * 2.2 * (k % 2 ? 1 : -1)) % 34 + 34) % 34; if (Math.sin(t * 2 + k) > -0.2) pset(Math.round(x), Math.round(y), BB.luzVL); }
  // la pluma en el tintero tiembla un poco y la llama del reflejo del tintero brilla
  if (Math.sin(t * 1.7) > 0.6) pset(201, 145, C.blanco);
  return { encuadre: 'sala', camara: 'cerca', suelo, libre: [30, 130], cuaderno: [163, 148], mesa: { x0: 136, x1: 320, y: 152 }, lampara: lamp, ventana: [214, 22, 260, 138], escritor: [112, suelo] };
}

// lo fijo de la biblioteca de cerca
function e_bbCercaFijo(R, mask) {
  const { rect, pset, linea, disco } = R;
  for (let y = 0; y < 160; y++) for (let x = 0; x < 320; x++) { const dm = ((x % 16) - 8) ** 2 / 28 + ((y % 20) - 10) ** 2 / 50 < 0.6 && ((x / 16 | 0) + (y / 20 | 0)) % 2 === 0; pset(x, y, dm && h(x, y, 73) < 0.7 ? BB.paredL : (h(x, y, 74) < 0.06 ? BB.paredS : BB.pared)); }
  e_estanteria(R, 0, 24, 204, 160, 28, 7, 1.35);
  // la ventana estrecha y alta con su marco
  rect(208, 16, 266, 144, BB.mad); rect(208, 16, 266, 17, BB.madL); rect(264, 16, 266, 144, BB.madS);
  for (let y = 22; y <= 138; y++) for (let x = 214; x <= 260; x++) { mask[y * 320 + x] = 3; const u = (y - 22) / 70 * 3, i = Math.min(2, Math.floor(u)); pset(x, y, (u - i) > e_bay(x, y) ? [BB.noche1, BB.noche2, BB.noche3, BB.noche3][i + 1] : [BB.noche0, BB.noche1, BB.noche2][i]); }
  const techo = (x) => x < 226 ? 96 : x < 240 ? 88 - Math.round(Math.sqrt(Math.max(0, 36 - (x - 233) ** 2))) : 100 + ((x / 6 | 0) % 2) * 3;
  for (let x = 214; x <= 260; x++) for (let y = techo(x); y <= 138; y++) pset(x, y, y > 130 ? hex('#1a1e2c') : ((x + y) % 9 === 0 ? BB.ciudadL : BB.ciudad));
  for (let y = 98; y < 128; y += 6) for (let x = 216; x < 258; x += 5) if (R.pget(x, y) === BB.ciudad && h(x, y, 75) < 0.5) { pset(x, y, BB.luzV); pset(x, y + 1, BB.luzV); }
  rect(236, 22, 238, 138, BB.madL); rect(238, 22, 238, 138, BB.madS); rect(214, 76, 260, 77, BB.madL); rect(214, 78, 260, 78, BB.madS);
  rect(204, 140, 270, 146, BB.mad); rect(204, 140, 270, 140, BB.madL);
  // la cortina recogida a la izquierda de la ventana
  for (let y = 12; y < 150; y++) { const w = y < 80 ? 8 : 8 - Math.round(Math.sin((y - 80) / 70 * Math.PI) * 3); for (let i = 0; i < w; i++) pset(204 + i, y, i === w - 1 ? C.k : (i + (y >> 3)) % 3 === 0 ? BB.cortS : i % 3 === 1 ? BB.cortL : BB.cort); }
  rect(202, 82, 212, 84, BB.laton);
  // la carta náutica enmarcada (sin letras): la costa, la rosa de los vientos y las líneas de rumbo
  rect(272, 62, 314, 106, C.k); rect(273, 63, 313, 105, BB.laton); rect(275, 65, 311, 103, BB.papel);
  for (let y = 65; y <= 103; y++) for (let x = 275; x <= 311; x++) { const costa = x < 284 + Math.sin(y * 0.3) * 3 + (y - 65) * 0.2; if (costa) pset(x, y, h(x, y, 76) < 0.5 ? hex('#c8b070') : hex('#b8a060')); else if (h(x, y, 77) < 0.08) pset(x, y, BB.papelS); }
  for (let a = 0; a < 6.28; a += 0.785) linea(298, 86, 298 + Math.cos(a) * 9, 86 + Math.sin(a) * 9, a % 1.57 < 0.1 ? C.sello : BB.papelS);
  disco(298, 86, 2, C.sello); for (const [i, j] of [[290, 74], [304, 96], [306, 72]]) pset(i, j, C.sello); linea(280, 70, 310, 100, hex('#a89870')); linea(276, 92, 310, 68, hex('#a89870'));
  // el suelo y la alfombra (izquierda), con la sombra de la mesa
  e_parque(R, 160, 180, 80); rect(0, 159, 319, 160, BB.madD);
  for (let y = 167; y < 180; y++) for (let x = 0; x < 320; x++) { const by = y - 167, c = by < 2 ? BB.alfA : by === 2 ? BB.alfS : ((x + y * 2) % 8 < 2 && (x - y) % 6 === 0) ? BB.alfA : ((x >> 2) + (y >> 1)) % 7 === 0 ? BB.alfB : BB.alf; pset(x, y, c); }
  // la mesa grande, a la misma distancia que el escritor: el tablero (y 146–152, visto desde arriba con sus vetas), el
  // canto con el filete de latón, el frente con dos cajones de tiradores de latón y el zócalo, que apoya en y 164
  e_tinteElipse(R, 228, 165, 96, 2, C.k, 0.45);
  rect(134, 145, 320, 154, C.k); rect(135, 146, 320, 151, BB.madL); for (let x = 136; x < 320; x++) { if (h(x, 3, 78) < 0.3) pset(x, 147 + (x % 3), BB.mad); if (h(x, 4, 78) < 0.15) pset(x, 150, BB.madS); }
  rect(135, 152, 320, 153, BB.mad); rect(135, 152, 320, 152, BB.latonS);
  rect(136, 154, 320, 163, BB.madS); for (const [dx0, dx1] of [[146, 214], [224, 302]]) { rect(dx0, 155, dx1, 161, C.k); rect(dx0 + 1, 156, dx1 - 1, 160, BB.mad); rect(dx0 + 1, 156, dx1 - 1, 156, BB.madL); const mx = (dx0 + dx1) >> 1; rect(mx - 3, 157, mx + 3, 159, C.k); rect(mx - 2, 158, mx + 2, 158, BB.laton); pset(mx - 1, 158, BB.latonL); }
  rect(136, 154, 139, 164, BB.mad); rect(136, 154, 136, 164, BB.madL); rect(136, 162, 320, 164, BB.madD); rect(136, 162, 320, 162, BB.mad);
  // sobre la mesa: el cuaderno abierto grande, con renglones de tinta y el dibujito de un junco; el tintero y la pluma;
  // la lupa; los libros apilados
  rect(146, 144, 182, 151, C.k); rect(147, 144, 163, 150, BB.papel); rect(165, 144, 181, 150, BB.papel); rect(164, 144, 164, 151, BB.papelS); rect(147, 150, 181, 150, BB.papelS);
  for (let y = 145; y < 150; y += 2) for (let x = 148; x < 162; x++) if (h(x, y, 79) < 0.62) pset(x, y, BB.tinta);
  for (let x = 167; x < 180; x++) if (h(x, 145, 80) < 0.6) pset(x, 145, BB.tinta);
  linea(168, 149, 178, 149, BB.tinta); linea(169, 148, 177, 148, hex('#8a2a22')); linea(172, 146, 172, 148, BB.tinta); pset(171, 146, hex('#c8382a')); pset(171, 147, hex('#c8382a')); pset(170, 147, hex('#c8382a'));
  rect(194, 141, 202, 148, C.k); rect(195, 142, 201, 148, hex('#2a2a4a')); rect(195, 142, 201, 142, hex('#7a7aa8')); rect(196, 139, 200, 141, C.k); linea(201, 140, 209, 129, BB.papel); linea(202, 140, 210, 129, BB.papelS); linea(203, 140, 211, 130, BB.papel); pset(210, 128, C.blanco);
  disco(222, 148, 3.6, C.k); disco(222, 148, 2.6, hex('#a8c8d8')); pset(221, 147, C.blanco); linea(225, 150, 232, 152, BB.madS); linea(225, 151, 232, 153, BB.mad);
  for (const [bx, by, w, c] of [[282, 150, 30, BB.lib[1]], [284, 145, 27, BB.lib[0]], [281, 140, 29, BB.lib[8]], [285, 135, 24, BB.lib[3]]]) { rect(bx, by - 4, bx + w, by, C.k); rect(bx + 1, by - 3, bx + w - 1, by - 1, c); rect(bx + w - 3, by - 3, bx + w - 1, by - 1, BB.papel); rect(bx + 1, by - 3, bx + w - 4, by - 3, e_mezcla(c, C.blanco, 0.3)); for (const gx of [bx + 3, bx + w - 6]) pset(gx, by - 2, BB.laton); }
}

// la paleta del barco inglés, Macao, la niebla y la lancha
const F_BC = pal({
  cielo0: '#5a94c8', cielo1: '#6ea6d2', cielo2: '#88b8dc', cielo3: '#a6cce2', cielo4: '#c4dee8', cielo5: '#d8eaea',
  nubeS: '#a6b8cc', nube: '#e2eaf0', nubeL: '#ffffff', sol: '#fff4c8', solL: '#ffffff', brillo: '#fff8e0',
  mar0: '#86c0c0', mar1: '#68aab2', mar2: '#4c94a2', mar3: '#34808e', mar4: '#246c7c', mar5: '#185a6a', espuma: '#e8f4f0',
  lejos: '#98b2c0', lejos2: '#a8c0cc', lejosL: '#b8ccd4',
  verde0: '#3e6a3a', verde1: '#4e7c42', verde2: '#62904e', verde3: '#7aa45c', roca: '#a09a86', rocaS: '#7a7668',
  muro: '#e8e2d0', muroS: '#bcb4a0', teja: '#b0502a', tejaS: '#843a20', gris: '#6a6e6e', grisS: '#4a4e50', ventana: '#3a3a44',
  piedra: '#c8bc9c', piedraS: '#a09678', piedraL: '#e0d6bc', arbol: '#2e5a2e', arbolL: '#467a3a',
  negro0: '#18181e', negro1: '#20202a', negro2: '#2a2a34', negro3: '#3a3a46', ocre0: '#9a7a36', ocre1: '#c09c4a', ocre2: '#d8b864',
  cobre: '#b8703e', cobreS: '#8a5432', verdin: '#6a9a7a', regala: '#7a5a38', regalaL: '#9a7a4e', oro: '#d8a838', oroL: '#f4d878', oroS: '#8a6420',
  palo: '#c8a066', paloS: '#8a6a3a', paloL: '#e0bc80', verga: '#4a3624', jarcia: '#3a3028', flechaste: '#5e5040',
  lona: '#ece4cc', lonaS: '#c4b89c', lonaL: '#fffaec', hamaca: '#d4cfbc', hamacaS: '#9c9888',
  rojo: '#c8282a', rojoS: '#8a1a1e', blanco: '#f4f0e4', azul: '#26306a', piel: '#e8b890', pielS: '#b88060', sombrero: '#2a2a2e',
  humo: '#d8d8d4', humoS: '#b0b0ac',
  // la niebla
  n0: '#7e8e90', n1: '#90a0a0', n2: '#a6b4b4', n3: '#bac6c4', n4: '#cad4d2', niebla: '#d2dad8', nieblaS: '#b4c0be',
  nm0: '#a0aeac', nm1: '#8c9c9a', nm2: '#788a8a', nm3: '#647676', nm4: '#526464', nm5: '#445656', nmL: '#b8c4c2',
  // la cubierta
  borda: '#8a3a2a', bordaS: '#5e2418', bordaL: '#a85038', tabla: '#b89a6a', tablaS: '#8e744c', tablaL: '#d2b684', junta: '#4a3a28',
  hierro: '#2a2a2e', hierroL: '#5a5a64', cuerda: '#b89c68', cuerdaS: '#7e6844', gallina: '#f0e8d8', cresta: '#d8302a',
});

const F_BIV = 0x01020304;   // transparente en los búferes del barco inglés

const f_biBufs = new WeakMap();

const f_biBAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

// el umbral de Bayer 4 × 4 (0–1) para las tramas
const f_biBay = (x, y) => f_biBAY[((y & 3) << 2) | (x & 3)];

// mezcla dos colores: a = 0 deja c1, a = 1 da c2
const f_biMez = (c1, c2, a) => { const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0; };

const f_biCl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

// una capa fija: se pinta una vez en un búfer de R.nuevo() (vacio: empieza transparente) y se guarda por clave
function f_biCapa(R, clave, dibuja, vacio = false) {
  let m = f_biBufs.get(R); if (!m) { m = new Map(); f_biBufs.set(R, m); }
  let b = m.get(clave);
  if (!b) { b = R.nuevo(); if (vacio) b.fill(F_BIV); const prev = R.usar(b); dibuja(); R.usar(prev); m.set(clave, b); }
  return b;
}

// pega lo pintado de un búfer transparente en el rectángulo [x0, y0, x1, y1], bajado dy píxeles
function f_biPega(R, b, x0, y0, x1, y1, dy = 0) {
  const B = R.buf;
  for (let y = Math.max(0, y0 + dy); y <= Math.min(179, y1 + dy); y++) { const ys = y - dy; if (ys < 0 || ys > 179) continue;
    for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const c = b[ys * 320 + x]; if (c !== F_BIV) B[y * 320 + x] = c; } }
}

// un degradado vertical tramado de los colores cols entre y0 e y1 (pinta todo el ancho)
function f_biRampa(R, y0, y1, cols) {
  const B = R.buf, n = cols.length - 1;
  for (let y = Math.max(0, y0); y < Math.min(180, y1); y++) { const f = f_biCl((y - y0) / (y1 - y0) * n, 0, n - 0.001), i = f | 0, p = f - i;
    for (let x = 0; x < 320; x++) B[y * 320 + x] = f_biBay(x, y) < p ? cols[i + 1] : cols[i]; }
}

// un cúmulo de tres tonos (sombra abajo, cuerpo, luz arriba) con la base plana, que no baja de yMax
function f_biNube(R, cx, cy, w, sem, c, yMax = 180) {
  const n = 4 + Math.round(w / 12), bolas = [];
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n - 0.5, r = w * (0.14 + 0.16 * Math.cos(u * Math.PI) + 0.07 * h(i, sem, 86)); bolas.push([cx + u * w * 0.86, cy - r * 0.45, r]); }
  const f = (col) => (X, Y) => (Y <= yMax ? col : R.pget(X, Y));
  for (const [x, y, r] of bolas) R.disco(Math.round(x), Math.round(y + 1), Math.round(r), f(c[0]));
  for (const [x, y, r] of bolas) R.disco(Math.round(x), Math.round(y), Math.round(r), f(c[1]));
  for (const [x, y, r] of bolas) R.disco(Math.round(x - 1), Math.round(y - 2), Math.round(r * 0.66), f(c[2]));
  const y0 = Math.round(cy + w * 0.08); if (y0 + 1 <= yMax) for (let x = Math.round(cx - w * 0.47); x <= Math.round(cx + w * 0.47); x++) { R.pset(x, y0, c[0]); R.pset(x, y0 + 1, c[0]); }
}

// las nubes de tres capas (lejanas lentas y pálidas, cercanas rápidas) entre y0 e y1, con el viento hacia la derecha;
// apartadas de la barra del año y de la zona de Atom; dy las sube o baja (el balanceo)
function f_biNubes(R, t, y0, y1, n, cols, dy = 0) {
  const H = y1 - y0;
  for (let k = 0; k < n; k++) { const capa = k % 3, w = [16, 24, 36][capa] + h(k, 3, 84) * [8, 10, 14][capa], v = [0.9, 2, 3.4][capa], span = 360 + w * 2;
    const cx = (((h(k, 4, 84) * span + t * v) % span) + span) % span - w - 20; let cy = Math.round(y0 + H * [0.78, 0.5, 0.26][capa] + (h(k, 5, 84) - 0.5) * H * 0.2);
    if (cx + w * 0.5 > 262) cy = Math.max(cy, 52 + Math.round(w * 0.5)); if (cx - w * 0.5 < 176) cy = Math.max(cy, 26 + Math.round(w * 0.5));
    cy += dy; if (cy + w * 0.1 > y1 + dy - 1) continue;
    const col = capa === 0 ? cols.map((c) => f_biMez(c, cols[3], 0.55)) : capa === 1 ? cols.slice(0, 3).map((c) => f_biMez(c, cols[3], 0.25)) : cols;
    f_biNube(R, Math.round(cx), cy, Math.round(w), k + 3, col, y1 + dy); }
}

// una gaviota que bate las alas en (x, y); lejos: tres puntos
function f_biGaviota(R, x, y, t, k, lejos, cs = [F_BC.blanco, F_BC.negro3, F_BC.lonaS]) {
  x = Math.round(x); y = Math.round(y); const a = Math.sin(t * (lejos ? 7 : 9) + k * 2.1), d = a > 0.3 ? -2 : a < -0.3 ? 1 : 0;
  if (lejos) { R.pset(x, y, cs[1]); R.pset(x - 1, y + Math.sign(d), cs[1]); R.pset(x + 1, y + Math.sign(d), cs[1]); return; }
  R.linea(x - 1, y, x - 4, y + d, cs[2]); R.linea(x + 1, y, x + 4, y + d, cs[2]); R.pset(x - 4, y + d, cs[1]); R.pset(x + 4, y + d, cs[1]);
  R.pset(x, y, cs[0]); R.pset(x - 1, y, cs[0]); R.pset(x + 1, y, cs[0]); R.pset(x + 2, y, hex('#e8b030'));
}

// unas gaviotas que planean en [y0, y1], lejos de la barra del año y de Atom
function f_biGaviotas(R, t, n, y0, y1, sem = 0, cs) {
  for (let k = 0; k < n; k++) { const W = 300, v = (5 + h(k, 1, 85 + sem) * 6) * (k % 2 ? 1 : -1), x = 10 + ((((h(k, 2, 85 + sem) * W + t * v) % W) + W) % W), y = y0 + (y1 - y0) * h(k, 3, 85 + sem) + Math.sin(t * 0.9 + k * 1.7) * 3;
    if ((x > 266 && y < 50) || (x < 178 && y < 26)) continue; f_biGaviota(R, x, y, t, k, k % 3 === 2, cs); }
}

// EL MAR de y0 hacia abajo: el degradado M (de lejos a cerca) tramado, olas que corren (más anchas cuanto más cerca),
// crestas y senos; con sol, el reguero de brillos bajo el sol (x sx)
function f_biMar(R, t, y0, M, sx = null, fuerza = 1) {
  const B = R.buf, n = M.length - 1;
  for (let y = Math.max(0, y0); y < 180; y++) { const u = (y - y0) / (180 - y0), f = Math.min(n - 0.001, u * n), i = f | 0, p = f - i, kx = 0.55 / (0.22 + u * 1.5), r = y * 320;
    const ph = t * (0.9 + u * 0.9), fy = h(y >> (u > 0.4 ? 1 : 0), 7, 630) * 6.283, cL = M[Math.max(0, i - 1)], cS = M[Math.min(n, i + 2)], fr = Math.floor(t * 5), an = 2 + u * 22;
    for (let x = 0; x < 320; x++) {
      let c = f_biBay(x, y) < p ? M[i + 1] : M[i];
      const w = (Math.sin(x * kx + ph + fy) + 0.8 * Math.sin(x * kx * 0.43 - ph * 0.7 + fy * 1.9)) * fuerza;
      if (w > 1.38) c = w > 1.72 && u > 0.3 && ((x + y) & 3) === 0 ? F_BC.espuma : cL; else if (w < -1.4) c = cS;
      if (sx !== null && u < 0.42 && Math.abs(x - sx - Math.sin(y * 0.7 + t) * 2) < an && h(x, y, fr) > 0.84 + u * 0.35 && w > 0) c = F_BC.brillo;
      B[r + x] = c;
    }
  }
}

function f_biFondeado(R, t, o) {
  const HOR = 110, barco = o.barco ?? 'cerca', SOL = [110, 36];
  const fondo = f_biCapa(R, 'bi-cielo', () => {
    f_biRampa(R, 0, HOR + 1, [F_BC.cielo0, F_BC.cielo1, F_BC.cielo2, F_BC.cielo3, F_BC.cielo4, F_BC.cielo5]);
    const [sx, sy, sr] = [SOL[0], SOL[1], 6];
    for (let y = sy - 22; y <= sy + 22; y++) for (let x = sx - 22; x <= sx + 22; x++) { const d = Math.hypot(x - sx, y - sy); if (d > sr && d < 22 && f_biBay(x, y) < (1 - (d - sr) / 16) ** 2 * 0.8) R.pset(x, y, f_biMez(R.pget(x, y), F_BC.sol, 0.45)); }
    R.disco(sx, sy, sr + 1, F_BC.sol); R.disco(sx, sy, sr, F_BC.solL);
  });
  R.copiar(fondo);
  f_biNubes(R, t, 4, 92, 8, [F_BC.nubeS, F_BC.nube, F_BC.nubeL, F_BC.cielo3]);
  const mac = f_biCapa(R, 'bi-macao', () => f_biMacao(R, HOR), true);
  f_biPega(R, mac, 0, 50, 319, HOR);
  f_biVidaMacao(R, t, HOR);
  f_biMar(R, t, HOR + 1, [F_BC.mar0, F_BC.mar1, F_BC.mar2, F_BC.mar3, F_BC.mar4, F_BC.mar5], SOL[0]);
  // el reflejo de Macao, roto por las olas
  { const B = R.buf; for (let y = HOR + 1; y < HOR + 12; y++) { const ys = 2 * HOR - y, ox = Math.round(Math.sin(y * 1.1 + t * 2.4) * 1.5), a = 0.42 - (y - HOR) * 0.03;
    for (let x = 0; x < 210; x++) { const c = mac[ys * 320 + Math.min(319, Math.max(0, x + ox))]; if (c !== F_BIV && ((y + (x >> 3)) & 1)) B[y * 320 + x] = f_biMez(B[y * 320 + x], c, a); } } }
  // los barcos del puerto: un junco fondeado que cabecea, otro que cruza y dos sampanes que reman
  f_biJunco(R, 30, 115, 0.2, 1, t, 0.3, F_BC.mar0, 3, true);
  { const span = 420, x = ((t * 5 + 40) % span) - 50; f_biJunco(R, x, 118, 0.26, 1, t, 0.22, F_BC.mar1, 5); }
  f_biSampan(R, 120 - ((t * 3) % 160), 121, t, -1, 1);
  f_biSampan(R, 40 + ((t * 2.2) % 140), 126, t, 1, 2);
  const geo = { encuadre: 'fondeado', camara: 'general', suelo: 180, agua: 146, aguaZona: [132, 172], horizonte: HOR, libre: [20, 210], sol: SOL,
    macao: { sanPablo: [72, 72], fortaleza: [93, 68], guia: [150, 58], pena: [24, 70], catedral: [118, 90], praia: [26, 176, 107], bomParto: [186, 102] } };
  if (barco === 'cerca') {
    const X0 = 128, YW = 126, dy = Math.sin(t * 0.8) > 0.55 ? 1 : 0;
    const sh = f_biCapa(R, 'bi-indiaman', () => f_biIndiaman(R, X0, YW, 1), true);
    f_biReflejo(R, sh, 60, 319, YW, t, 26);
    f_biPega(R, sh, 56, 0, 319, YW + 2, dy);
    f_biVidaBarco(R, t, X0, YW + dy, 1);
    geo.barco = { x0: X0, flotacion: YW, costado: [216, YW], proa: [66, 66], popa: [306, 90], cubierta: 98, palos: [[172, 22], [222, 14], [268, 46]], bandera: [296, 65], ancla: [120, 112] };
  } else if (barco === 'lejos') {
    f_biIndiaman(R, 236, 113, 0.3); f_biVidaBarco(R, t, 236, 113, 0.3);
    geo.barco = { x0: 236, flotacion: 113, centro: [262, 104], escala: 0.3 };
  }
  f_biGaviotas(R, t, 4, 30, 90);
  return geo;
}

// MACAO en una capa transparente: la sierra lejana, las colinas, las casas, los monumentos, la Praia Grande y el malecón
function f_biMacao(R, hor) {
  const c = F_BC;
  // la sierra del continente, a lo lejos (todo el ancho)
  for (let x = 0; x < 320; x++) { const yr = Math.round(hor - 15 - 6 * Math.sin(x * 0.021 + 1.3) - 4 * Math.sin(x * 0.057 + 0.4) - 2 * h(x >> 3, 0, 501));
    for (let y = yr; y < hor; y++) R.pset(x, y, y === yr ? c.lejosL : f_biBay(x, y) < 0.25 + (y - yr) * 0.05 ? c.lejos : c.lejos2); }
  // la isla de enfrente (Lapa), más cerca y algo más oscura, a la derecha
  for (let x = 196; x < 320; x++) { const yr = Math.round(hor - 6 - 5 * Math.sin((x - 196) * 0.03) - 2 * Math.sin(x * 0.11) - h(x >> 2, 1, 502));
    for (let y = yr; y < hor; y++) R.pset(x, y, f_biBay(x, y) < 0.4 + (y - yr) * 0.04 ? f_biMez(c.verde1, c.lejos, 0.55) : f_biMez(c.verde0, c.lejos, 0.5)); }
  // las colinas de Macao: la Peña, el Monte y la Guía
  const picos = [[0, 18, 16], [24, 28, 24], [92, 30, 22], [150, 38, 26]];
  const loma = (x) => { let m = x < 186 ? 6 : Math.max(0, 6 - (x - 186) * 0.35); for (const [px, ph, pw] of picos) m = Math.max(m, ph * Math.exp(-(((x - px) / pw) ** 2))); return hor - 2 - m; };
  for (let x = 0; x < 212; x++) { const yt = Math.round(loma(x)), pend = loma(x + 2) - loma(x - 2);
    for (let y = yt; y < hor; y++) { const v = h(x >> 1, y >> 1, 503), arr = y - yt;
      let col = pend > 0.6 ? (v > 0.55 ? c.verde0 : c.verde1) : pend < -0.6 ? (v > 0.5 ? c.verde3 : c.verde2) : (v > 0.6 ? c.verde1 : c.verde2);
      if (arr === 0) col = (x & 1) ? c.verde3 : c.verde2; if (v > 0.93) col = c.arbol; if (h(x >> 2, y >> 2, 504) > 0.94) col = (y & 1) ? c.roca : c.rocaS;
      R.pset(x, y, col); }
    if ((x % 3) === 0 && h(x, 0, 505) > 0.4) R.pset(x, yt - 1, c.verde1); }
  // una casita de pared de color y tejado (x, base y, ancho, alto, pared, tejado, china)
  const casa = (x, y, w, a, pared, tejado, china) => {
    const ps = f_biMez(pared, c.negro2, 0.22);
    for (let j = 0; j < a; j++) for (let i = 0; i < w; i++) R.pset(x + i, y - j, i === w - 1 ? ps : pared);
    for (let i = 0; i < w; i += 2) if (a > 2) R.pset(x + i + (w > 4 ? 1 : 0), y - Math.ceil(a / 2), c.ventana);
    if (china) { for (let i = -1; i <= w; i++) R.pset(x + i, y - a, tejado); R.pset(x - 1, y - a - 1, tejado); R.pset(x + w, y - a - 1, tejado); for (let i = 0; i < w; i++) R.pset(x + i, y - a - 1, f_biMez(tejado, c.negro0, 0.3)); }
    else { for (let i = 0; i < w; i++) R.pset(x + i, y - a, i < w / 2 ? tejado : c.tejaS); for (let i = 1; i < w - 1; i++) R.pset(x + i, y - a - 1, c.tejaS); }
  };
  const paredes = [c.muro, hex('#f2d9a0'), hex('#e8b0a4'), hex('#a8c8d2'), hex('#f0e4b4'), hex('#d8dcc8'), hex('#f0c8a0')];
  // las casas de las laderas (de atrás hacia delante)
  const cs = [];
  for (let k = 0; k < 150; k++) { const x = Math.round(h(k, 1, 510) * 196), yt = loma(x); if (yt > hor - 5) continue;
    const y = Math.round(yt + 3 + h(k, 2, 510) ** 0.6 * (hor - 9 - yt)); cs.push([y, x, k]); }
  cs.sort((a, b) => a[0] - b[0]);
  for (const [y, x, k] of cs) { const china = (x > 112 && h(k, 5, 510) > 0.35) || h(k, 6, 510) > 0.82, w = 3 + Math.round(h(k, 3, 510) * 3 + (y - 80) * 0.05), a = 2 + Math.round(h(k, 4, 510) * 2);
    casa(x, y, w, a, china ? c.muro : paredes[k % paredes.length], china ? c.gris : c.teja, china); }
  // la iglesia de la Peña en su cerro
  { const x = 21, y = 82; casa(x, y, 8, 5, c.muro, c.teja, false); for (let j = 0; j < 5; j++) { R.pset(x + 1, y - 5 - j, c.muro); R.pset(x + 2, y - 5 - j, c.muroS); } R.pset(x + 1, y - 10, c.tejaS); R.pset(x + 2, y - 10, c.tejaS); R.pset(x + 1, y - 7, c.ventana); }
  // la fortaleza del Monte: murallas en talud, almenas, garitas y cañones
  { const y0 = 77, x0 = 82, x1 = 104;
    for (let y = y0 - 7; y <= y0; y++) { const ins = Math.round((y0 - y) * 0.5); for (let x = x0 + ins; x <= x1 - ins; x++) R.pset(x, y, (y - y0 + 7) % 3 === 0 && ((x + y) & 3) === 0 ? c.piedraS : x < x0 + ins + 2 ? c.piedraL : x > x1 - ins - 2 ? c.piedraS : c.piedra); }
    for (let x = x0 + 3; x <= x1 - 3; x += 2) R.pset(x, y0 - 8, c.piedra);
    for (const gx of [x0 + 3, x1 - 4]) { R.pset(gx, y0 - 9, c.piedraL); R.pset(gx + 1, y0 - 9, c.piedraS); R.pset(gx, y0 - 10, c.tejaS); R.pset(gx + 1, y0 - 10, c.tejaS); }
    for (let x = x0 + 6; x < x1 - 5; x += 4) R.pset(x, y0 - 5, c.negro1);
    casa(x0 + 8, y0 - 8, 5, 2, c.muro, c.teja, false); for (let j = 1; j < 8; j++) R.pset(93, y0 - 9 - j, c.negro2); }
  // la fachada de San Pablo con su escalinata
  { const x0 = 67, x1 = 76, y1 = 90;
    for (let y = y1 + 1; y <= y1 + 6; y++) { const e = (y - y1) >> 1; for (let x = x0 - e; x <= x1 + e; x++) R.pset(x, y, (y & 1) ? c.piedraS : c.piedraL); }
    for (let y = y1 - 15; y <= y1; y++) { const ins = y < y1 - 11 ? 2 : y < y1 - 6 ? 1 : 0; for (let x = x0 + ins; x <= x1 - ins; x++) { let col = x === x1 - ins ? c.piedraS : x === x0 + ins ? c.piedraL : c.piedra;
      if ((y === y1 - 6 || y === y1 - 11) || (y > y1 - 6 && (x - x0) % 3 === 1 && y > y1 - 3)) col = y > y1 - 3 ? c.negro1 : c.piedraS; if (y <= y1 - 6 && y > y1 - 11 && (x - x0) % 3 === 2 && (y & 1)) col = c.ventana; R.pset(x, y, col); } }
    for (let j = 0; j < 3; j++) for (let x = x0 + 2 + j; x <= x1 - 2 - j; x++) R.pset(x, y1 - 16 - j, j === 2 ? c.piedraS : c.piedraL);
    R.pset(71, y1 - 19, c.negro2); R.pset(71, y1 - 20, c.negro2); R.pset(71, y1 - 21, c.negro2); R.pset(70, y1 - 20, c.negro2); R.pset(72, y1 - 20, c.negro2); }
  // la Guía: el fuerte y la ermita blanca con su campanario
  { const x0 = 140, x1 = 160, y0 = 70; for (let y = y0 - 4; y <= y0; y++) for (let x = x0 + (y0 - y); x <= x1 - (y0 - y); x++) R.pset(x, y, x === x0 + (y0 - y) ? c.piedraL : (x + y) % 5 === 0 ? c.piedraS : c.piedra);
    casa(148, y0 - 5, 7, 4, c.muro, c.teja, false); for (let j = 0; j < 5; j++) { R.pset(155, y0 - 5 - j, c.muro); R.pset(156, y0 - 5 - j, c.muroS); } R.pset(155, y0 - 10, c.tejaS); R.pset(156, y0 - 10, c.tejaS); R.pset(155, y0 - 8, c.ventana); }
  // la catedral de dos torres, en el centro
  { const x = 114, y = 100; casa(x, y, 10, 5, c.muro, c.teja, false); for (const tx of [x, x + 8]) for (let j = 0; j < 9; j++) { R.pset(tx, y - j, c.muro); R.pset(tx + 1, y - j, c.muroS); if (j === 6) R.pset(tx, y - j, c.ventana); }
    R.pset(x, y - 9, c.tejaS); R.pset(x + 1, y - 9, c.tejaS); R.pset(x + 8, y - 9, c.tejaS); R.pset(x + 9, y - 9, c.tejaS); R.pset(x + 4, y - 2, c.negro1); R.pset(x + 5, y - 2, c.negro1); }
  // la Praia Grande: casas de soportales de dos pisos, árboles y el malecón
  { let x = 26; let k = 0;
    while (x < 172) { const w = 9 + Math.round(h(k, 1, 520) * 6), a = 8 + Math.round(h(k, 2, 520) * 3), pared = paredes[(k * 3 + 1) % paredes.length], ps = f_biMez(pared, c.negro2, 0.2), y = hor - 3;
      for (let j = 0; j < a; j++) for (let i = 0; i < w; i++) { let col = i === w - 1 ? ps : pared;
        if (j < 3 && i % 3 === 1) col = j === 2 ? ps : c.negro2;                      // los arcos del soportal
        else if (j > 3 && j < a - 1 && i % 3 === 1 && (j === 4 || j === 6)) col = c.ventana;  // las ventanas
        if (j === 4 && i < w - 1 && ((i & 1) === 0)) col = c.negro3;                   // la baranda del balcón
        R.pset(x + i, y - j, col); }
      for (let i = -1; i <= w; i++) R.pset(x + i, y - a, c.teja); for (let i = 0; i < w; i++) R.pset(x + i, y - a - 1, i < w / 2 ? c.teja : c.tejaS);
      x += w + 1; k++;
      if (h(k, 3, 520) > 0.45 && x < 168) { const tx = x + 2; for (let j = 0; j < 4; j++) R.pset(tx, y - j, c.rocaS); R.disco(tx, y - 7, 3, (X, Y) => (h(X, Y, 521) > 0.5 ? c.arbol : c.arbolL)); x += 5; } } }
  // el malecón de piedra con su escalera
  for (let x = 22; x < 200; x++) for (let y = hor - 2; y <= hor; y++) R.pset(x, y, y === hor - 2 ? c.piedraL : (x + (y === hor ? 3 : 0)) % 6 === 0 ? c.piedraS : c.piedra);
  for (let j = 0; j < 3; j++) for (let x = 96 + j; x < 102 - j; x++) R.pset(x, hor - 2 + j, j & 1 ? c.piedraS : c.piedraL);
  // el fuerte de Bom Parto, junto al agua
  { const x0 = 178, x1 = 196, y = hor - 1; for (let j = 0; j < 7; j++) for (let x = x0 + (j >> 1); x <= x1 - (j >> 1); x++) R.pset(x, y - j, j === 6 ? c.piedraL : (x + j) % 4 === 0 ? c.piedraS : c.piedra);
    for (let x = x0 + 4; x < x1 - 3; x += 4) { R.pset(x, y - 4, c.negro1); R.pset(x, y - 3, c.negro1); } }
  // tancas amarradas junto al malecón
  for (let k = 0; k < 6; k++) { const x = 30 + k * 26 + Math.round(h(k, 1, 530) * 8); for (let i = 0; i < 7; i++) { R.pset(x + i, hor, c.negro2); if (i > 0 && i < 6) R.pset(x + i, hor - 1, i > 1 && i < 5 ? c.teja : c.regala); } R.pset(x + 2, hor - 2, c.tejaS); R.pset(x + 3, hor - 2, c.tejaS); }
}

// la vida de Macao: humo de las cocinas, la bandera del Monte, paseantes y una silla de manos por el malecón
function f_biVidaMacao(R, t, hor) {
  const c = F_BC;
  for (const [cx, cy, k] of [[128, 86, 1], [150, 94, 2], [46, 92, 3]]) for (let i = 0; i < 5; i++) { const a = ((t * 0.35 + i / 5 + k * 0.3) % 1), x = cx + a * 12 + Math.sin(t + i) * 1, y = cy - a * 14;
    if ((Math.round(x) + Math.round(y)) % 2 === 0 || a < 0.5) R.pset(Math.round(x), Math.round(y), a < 0.5 ? c.humo : c.humoS); }
  // la bandera del Monte (blanca con el escudo, sin letras)
  for (let i = 0; i < 6; i++) { const y = 61 + Math.round(Math.sin(i * 0.9 - t * 5) * (i / 6)); R.pset(94 + i, y, c.blanco); R.pset(94 + i, y + 1, c.blanco); R.pset(94 + i, y + 2, i === 2 ? c.azul : c.blanco); }
  // paseantes del malecón (figuritas de 4 px) y la silla de manos con sus dos porteadores
  const ropas = [c.azul, c.blanco, hex('#4a6a8a'), hex('#8a4a3a'), hex('#2a2a2a'), hex('#c8a060')];
  for (let k = 0; k < 7; k++) { const v = (3 + h(k, 1, 540) * 4) * (k % 2 ? 1 : -1), x = Math.round(26 + ((((h(k, 2, 540) * 150 + t * v) % 150) + 150) % 150)), y = hor - 3, paso = Math.floor(t * 4 + k) & 1;
    R.pset(x, y - 3, c.piel); R.pset(x, y - 2, ropas[k % ropas.length]); R.pset(x, y - 1, ropas[k % ropas.length]); R.pset(x + (paso ? 1 : 0), y, c.negro1); if (k % 3 === 0) { R.pset(x - 1, y - 4, C.bambu); R.pset(x, y - 4, C.bambu); R.pset(x + 1, y - 4, C.bambu); } }
  { const x = Math.round(40 + ((t * 2.5) % 130)), y = hor - 3, paso = Math.floor(t * 4) & 1;
    for (let i = -1; i <= 3; i++) for (let j = 2; j <= 4; j++) R.pset(x + i, y - j, j === 4 ? C.lacaS : C.laca); R.linea(x - 5, y - 3, x + 7, y - 3, C.bambuS);
    for (const px of [x - 4, x + 6]) { R.pset(px, y - 4, c.piel); R.pset(px, y - 3, c.blanco); R.pset(px, y - 2, c.blanco); R.pset(px + (paso ? 1 : -1) * 0, y - 1, c.azul); R.pset(px + (paso ? 1 : 0), y, c.negro1); } }
}

// el reflejo de una capa (el barco) en el agua, bajo la flotación yw: roto por las olas y cada vez más débil
function f_biReflejo(R, b, x0, x1, yw, t, alto) {
  const B = R.buf;
  for (let y = yw + 1; y < Math.min(180, yw + alto); y++) { const ys = 2 * yw - y + 1, f = (y - yw) / alto, ox = Math.round(Math.sin(y * 0.9 + t * 2.2) * (1 + f * 2)), a = 0.5 * (1 - f);
    if (ys < 0) continue;
    for (let x = x0; x <= x1; x++) { const xs = Math.min(319, Math.max(0, x + ox)), c = b[ys * 320 + xs]; if (c === F_BIV) continue; if (((y * 3 + (x >> 2)) % 5) === 0 && f > 0.3) continue; B[y * 320 + x] = f_biMez(B[y * 320 + x], c, a); } }
}

// EL INDIAMÁN (el Marquis of Ely) de costado, proa a la izquierda, con la flotación de la proa en (x0, yw) y la eslora
// de 176 × s px hacia la derecha: la jarcia, los palos con las velas aferradas, el casco con su franja de portas, la
// galería, el mascarón, el ancla, la escala, las cadenas con los obenques, la cangreja y el bauprés (lo que no se mueve)
function f_biIndiaman(R, x0, yw, s) {
  const c = F_BC, det = s >= 0.6;
  const P = (X, Y) => [x0 + X * s, yw + Y * s];
  const ln = (X0, Y0, X1, Y1, col, punt = 0) => { const a = P(X0, Y0), b = P(X1, Y1); R.linea(a[0], a[1], b[0], b[1], col, punt); };
  const top = (X) => -28 - 9 * Math.max(0, X / 176) ** 3 - (X < 22 ? 3 * (1 - Math.max(0, X) / 22) : 0);
  const fr = (Y) => 3 - 7 * Math.min(1, -Y / 31) ** 1.4, po = (Y) => 171 + 7 * Math.min(1, Math.max(0, -Y) / 38);
  const PAL = [[44, -66, -90, -104, [[-60, 24, 3], [-84, 19, 2], [-99, 13, 2]]], [94, -70, -96, -112, [[-64, 27, 3], [-89, 21, 2], [-106, 14, 2]]], [140, -58, -80, null, [[-52, 17, 2], [-72, 13, 2]]]];
  // las estáis y las brazas (detrás de todo)
  ln(44, -66, -32, -46, c.jarcia); ln(44, -90, -58, -58, c.jarcia); ln(44, -103, -63, -61, c.jarcia);
  ln(94, -70, 47, -33, c.jarcia); ln(94, -96, 45, -67, c.jarcia); ln(94, -111, 45, -91, c.jarcia);
  ln(140, -58, 97, -33, c.jarcia); ln(140, -80, 95, -71, c.jarcia);
  // el bauprés y el botalón, con el moco y su foque aferrado
  if (det) { ln(-36, -48, -38, -40, c.verga); ln(-38, -40, -64, -61, c.jarcia); ln(-38, -40, -3, -25, c.jarcia); }
  for (let i = 0; i < (det ? 3 : 1); i++) ln(2, -31 + i * 0.7, -42, -51 + i * 0.7, i === 0 ? c.paloL : i === 1 ? c.palo : c.paloS);
  ln(-36, -49, -66, -62, c.palo);
  if (det) for (let i = 0; i < 22; i++) { const u = i / 22, X = -64 + u * 26, Y = -61 + u * 12; const p = P(X, Y - 1.5); R.pset(p[0], p[1], i % 4 === 0 ? c.lonaS : c.lona); R.pset(p[0], p[1] - 1, c.lonaL); }
  // la cangreja: el pico y la botavara con la vela cargada
  ln(141, -54, 168, -61, c.verga); ln(141, -37, 190, -40, c.verga);
  if (det) { for (let i = 0; i < 26; i++) { const u = i / 26, p = P(141 + u * 26, -54 - u * 7 + 1.6); R.pset(p[0], p[1], i % 5 === 0 ? c.lonaS : c.lona); R.pset(p[0], p[1] + 1, c.lonaS); }
    for (let i = 0; i < 40; i++) { const u = i / 40, p = P(143 + u * 45, -37 - u * 3 - 1.5); R.pset(p[0], p[1], i % 6 === 0 ? c.lonaS : c.lonaL); R.pset(p[0], p[1] + 1, c.lona); }
    ln(168, -61, 176, -42, c.jarcia, 3); }
  // los palos (macho, mastelero y mastelerillo) con sus cofas, crucetas, vergas y las velas aferradas
  for (const [mx, cofa, crz, tope, vergas] of PAL) {
    const pie = top(mx) + 2;
    const tramo = (y0, y1, w) => { for (let i = 0; i < Math.max(1, Math.round(w * s)); i++) { const col = i === 0 ? c.paloL : i === Math.max(1, Math.round(w * s)) - 1 ? c.paloS : c.palo; const a = P(mx, y0), b = P(mx, y1); R.linea(a[0] - Math.floor(w * s / 2) + i, a[1], b[0] - Math.floor(w * s / 2) + i, b[1], col); } };
    tramo(pie, cofa, 3.2); tramo(cofa + 6, crz, 2.1); if (tope !== null) tramo(crz + 5, tope, 1.2);
    if (det) for (let y = pie - 6; y > cofa; y -= 7) { const p = P(mx, y); R.pset(p[0] - 1, p[1], c.paloS); R.pset(p[0], p[1], c.verga); R.pset(p[0] + 1, p[1], c.verga); }
    // la cofa y las crucetas
    { const a = P(mx - 7, cofa), b = P(mx + 7, cofa); R.linea(a[0], a[1], b[0], b[1], c.verga); R.linea(a[0] + 1, a[1] + 1, b[0] - 1, b[1] + 1, c.negro2); const q = P(mx - 4, crz), r = P(mx + 4, crz); R.linea(q[0], q[1], r[0], r[1], c.verga); }
    if (tope !== null) { const p = P(mx, tope); R.pset(p[0], p[1] - 1, c.paloL); }
    // los obenques de los masteleros
    ln(mx - 6, cofa, mx - 0.5, crz + 1, c.jarcia); ln(mx + 6, cofa, mx + 0.5, crz + 1, c.jarcia); ln(mx - 3, cofa, mx - 0.3, crz + 1, c.jarcia);
    if (det) for (let y = cofa - 3; y > crz + 3; y -= 3) { const f = (y - crz) / (cofa - crz); ln(mx - 6 * f, y, mx + 6 * f, y, c.flechaste, 2); }
    // los brandales, a popa
    ln(mx, crz + 1, mx + 24, top(mx + 24) + 3, c.jarcia); if (tope !== null) ln(mx, tope + 2, mx + 30, top(mx + 30) + 3, c.jarcia);
    // las vergas, con los amantillos, los marchapiés y la vela aferrada encima
    for (const [vy, hw, gr] of vergas) {
      ln(mx, vy - 6, mx - hw, vy, c.jarcia); ln(mx, vy - 6, mx + hw, vy, c.jarcia);
      for (let u = -hw; u <= hw; u += 1 / s) { const p = P(u + mx, vy), x = Math.round(p[0]), y = Math.round(p[1]), cen = 1 - Math.abs(u) / hw;
        R.pset(x, y, c.verga); if (gr >= 3 && det && Math.abs(u) < hw - 2) R.pset(x, y + 1, c.negro2);
        const alto = Math.max(1, Math.round((gr - 1 + (cen > 0.75 ? 1 : 0)) * s));
        for (let j = 1; j <= alto; j++) { const gaz = det && (Math.round(u) % 5 === 0); R.pset(x, y - j, gaz ? c.lonaS : j === alto ? c.lonaL : j === 1 ? c.lonaS : c.lona); }
        if (det && Math.abs(u) > 2) { const sag = 2 + 1.5 * (1 - (u / hw) ** 2); if ((x & 1) === 0) R.pset(x, Math.round(y + sag), c.flechaste); } }
    }
  }
  // EL CASCO, píxel a píxel: la regala, la obra muerta negra, la franja ocre con sus portas, la cinta, las tapas de la
  // batería baja, el cobre en la flotación; la luz viene de la izquierda y de arriba
  const xa = Math.floor(x0 - 8 * s), xb = Math.ceil(x0 + 180 * s), ya = Math.floor(yw - 40 * s), yb = Math.ceil(yw + 1);
  for (let sy = ya; sy <= yb; sy++) for (let sx = xa; sx <= xb; sx++) {
    const X = (sx + 0.5 - x0) / s, Y = (sy + 0.5 - yw) / s;
    if (Y > 0.9 || X < fr(Y) || X > po(Y)) continue; const tp = top(X); if (Y < tp) continue;
    const d = Y - tp, xi = Math.floor(X), yi = Math.floor(d); let col;
    const luz = X < 26 ? 1 : 0;
    if (d < 1.3) col = (xi % 7 === 0) ? c.regala : c.regalaL;
    else if (d < 6.2) col = (yi % 2 === 0) ? c.negro1 : (luz ? c.negro3 : c.negro2);
    else if (d < 12) { col = d < 7.2 ? c.ocre2 : d > 11 ? c.ocre0 : c.ocre1; const k = Math.round((X - 16) / 10);
      if (k >= 0 && k <= 14 && Math.abs(X - (16 + k * 10)) < 2.1 && d > 7.6 && d < 10.8) col = d < 8.4 ? c.negro3 : c.negro0; }
    else if (d < 15) col = d < 12.9 ? c.negro3 : c.negro1;
    else { col = ((yi - 15) % 3 === 0) ? c.negro0 : (luz ? c.negro2 : c.negro1);
      const k = Math.round((X - 21) / 10); if (det && k >= 0 && k <= 13 && d > 16.5 && d < 20 && (Math.abs(Math.abs(X - (21 + k * 10)) - 2) < 0.5 || Math.abs(d - 16.8) < 0.4 || Math.abs(d - 19.6) < 0.4) && Math.abs(X - (21 + k * 10)) <= 2.5) col = c.negro3; }
    if (Y > -1.6) col = h(xi >> 1, Math.floor(Y * 2), 524) > 0.7 ? c.verdin : (Y > -0.6 ? c.cobreS : c.cobre);
    if (d >= 1.3 && Y <= -1.6 && h(xi >> 2, yi, 525) > 0.93) col = f_biMez(col, c.negro3, 0.5);
    R.pset(sx, sy, col);
  }
  // el espolón con los brazales dorados y el mascarón
  { const pts = [[-2, -25], [-14, -23], [-17, -19], [-4, -15]].map(([X, Y]) => P(X, Y)); R.poligono(pts, c.negro2);
    ln(-14, -21, 2, -29, c.oro); ln(-13, -18, 3, -23, c.oroS); if (det) { const p = P(-16, -22); R.pset(p[0], p[1], c.blanco); R.pset(p[0], p[1] + 1, c.oroL); R.pset(p[0] + 1, p[1] - 1, c.blanco); R.pset(p[0] - 1, p[1] + 1, c.oro); } }
  // el ancla en su serviola y el cable que baja al agua desde el escobén
  if (det) { const [ax, ay] = P(9, -25); R.linea(ax - 3, ay, ax + 3, ay, c.regala); R.linea(ax, ay, ax, ay + 10, c.hierroL); R.linea(ax + 1, ay, ax + 1, ay + 10, c.hierro);
    R.linea(ax - 3, ay + 7, ax, ay + 10, c.hierroL); R.linea(ax + 4, ay + 7, ax + 1, ay + 10, c.hierro); R.pset(ax - 3, ay + 6, c.hierroL); R.pset(ax + 4, ay + 6, c.hierro);
    const [hx, hy] = P(1, -19); R.disco(hx, hy, 1, c.negro0); ln(0, -19, -18, 0.6, c.cuerdaS); ln(0.6, -19, -17.4, 0.6, c.cuerda); }
  // la escala del portalón
  if (det) { const tpx = top(88); for (let Y = tpx + 2; Y < -1; Y += 2) ln(86, Y, 90, Y, c.tablaL); ln(85, tpx - 4, 85, -2, c.blanco); ln(91, tpx - 4, 91, -2, c.blanco); const p = P(86, tpx + 1); R.rect(p[0], p[1], p[0] + 4, p[1] + 1, c.negro0); }
  // las mesas de guarnición, las vigotas, las cadenas y los obenques con sus flechastes
  for (const [mx, cofa] of PAL) { const tq = top(mx) + 4;
    ln(mx - 11, tq, mx + 9, tq, c.regalaL); ln(mx - 11, tq + 0.8, mx + 9, tq + 0.8, c.negro0);
    const pies = [];
    for (let j = 0; j < 5; j++) { const X = mx - 9 + j * 4; pies.push(X); const p = P(X, tq - 1); R.pset(p[0], p[1], c.tablaL); if (det) ln(X, tq + 1, X - 1, tq + 9, c.hierro); }
    for (const X of pies) ln(X, tq - 1, mx - 1 + (X - mx) * 0.08, cofa + 1.5, c.jarcia);
    if (det) for (let y = tq - 5; y > cofa + 4; y -= 3) { const f = (y - cofa) / (tq - cofa); ln(mx - 1 + (pies[0] - mx) * (0.08 + 0.92 * f), y, mx - 1 + (pies[4] - mx) * (0.08 + 0.92 * f), y, c.flechaste, 2); } }
  // la galería de popa dorada, con dos filas de ventanas y su remate
  if (det) { const g0 = 157, g1 = 171, gy0 = top(164) + 3, gy1 = -12;
    for (let Y = gy0; Y <= gy1; Y += 1 / s) for (let X = g0; X <= g1; X += 1 / s) { const u = (X - g0) / (g1 - g0), v = (Y - gy0) / (gy1 - gy0);
      let col = u < 0.1 || u > 0.9 || v < 0.1 || Math.abs(v - 0.5) < 0.08 || v > 0.9 ? c.oro : c.negro2;
      if (col === c.negro2 && Math.floor((X - g0) / 2.4) % 2 === 1) col = v < 0.5 ? hex('#7aa0c0') : hex('#5a7c98'); if (col === c.oro && h(Math.floor(X), Math.floor(Y), 526) > 0.7) col = c.oroL;
      const p = P(X, Y); R.pset(p[0], p[1], col); }
    for (let j = 0; j < 6; j++) { const w = (6 - j) * 1.1; ln(164 - w, gy1 + j, 164 + w, gy1 + j, j % 2 ? c.oroS : c.oro); }
    for (let j = 0; j < 3; j++) ln(158 + j, gy0 - 1 - j, 170 - j, gy0 - 1 - j, j === 2 ? c.oroL : c.oro);
    // los faroles de popa
    for (const X of [173, 178]) { const p = P(X, top(X) - 7); R.linea(p[0], p[1] + 2, p[0], p[1] + 7, c.negro2); R.rect(p[0] - 1, p[1] - 1, p[0] + 1, p[1] + 1, c.oro); R.pset(p[0], p[1], c.oroL); R.pset(p[0], p[1] - 2, c.negro2); } }
  // las redes de coys a lo largo del alcázar y el castillo, los botes en sus calzos y la chimenea de la cocina
  if (det) {
    for (const [a, b] of [[100, 150], [6, 30]]) for (let X = a; X <= b; X += 1 / s) { const tp = top(X), p = P(X, tp); const alto = 2 + ((Math.floor(X) % 5) === 2 ? 1 : 0);
      for (let j = 1; j <= alto; j++) R.pset(p[0], p[1] - j, j === alto ? c.hamaca : (Math.floor(X) % 5 === 0 ? c.hamacaS : c.hamaca)); if (Math.floor(X) % 3 === 0) R.pset(p[0], p[1] - 1, c.hamacaS); }
    for (let X = 54; X <= 80; X++) { const cur = Math.sin((X - 54) / 26 * Math.PI), p = P(X, top(X)); for (let j = 1; j <= 1 + Math.round(cur * 2); j++) R.pset(p[0], p[1] - j, j === 1 ? c.regala : j === 2 ? c.blanco : c.ocre1); }
    { const p = P(62, top(62)); R.rect(p[0], p[1] - 6, p[0] + 1, p[1] - 1, c.negro1); R.rect(p[0] - 1, p[1] - 7, p[0] + 2, p[1] - 7, c.negro2); }
  }
}

// la vida del indiamán: el gallardete del mayor, la enseña de la Compañía en el pico de la cangreja, humo de la cocina,
// marineros que asoman por la borda, uno en la verga del velacho, otro que sube por la jarcia y el vigía de la cofa
function f_biVidaBarco(R, t, x0, yw, s) {
  const c = F_BC, P = (X, Y) => [Math.round(x0 + X * s), Math.round(yw + Y * s)];
  const top = (X) => -28 - 9 * Math.max(0, X / 176) ** 3 - (X < 22 ? 3 * (1 - Math.max(0, X) / 22) : 0);
  // el gallardete (rojo y blanco, largo, que ondea hacia la derecha)
  { const [px, py] = P(94, -112), L = Math.round(30 * s); for (let i = 0; i < L; i++) { const f = i / L, y = py + 1 + Math.round(Math.sin(i * 0.35 - t * 6) * 1.6 * f + f * 3 * s);
    R.pset(px + i, y, i % 6 < 3 ? c.rojo : c.blanco); if (f < 0.45 && s > 0.5) R.pset(px + i, y + 1, c.rojoS); } }
  // la enseña de la Compañía: rayas rojas y blancas con el cantón (la Unión, simplificada)
  { const [px, py] = P(168, -61), W = Math.max(4, Math.round(16 * s)), H = Math.max(3, Math.round(11 * s));
    R.linea(px, py, px, py + H, c.jarcia);
    for (let i = 1; i <= W; i++) { const f = i / W, oy = Math.round(Math.sin(i * 0.55 - t * 5.5) * 1.4 * f);
      for (let j = 0; j < H; j++) { let col = (Math.floor(j * 9 / H) % 2 === 0) ? c.rojo : c.blanco; if (s > 0.5 && i <= W * 0.42 && j < H * 0.55) { const ci = i - W * 0.21, cj = j - H * 0.27; col = Math.abs(ci) < 0.9 || Math.abs(cj) < 0.9 ? c.rojo : (Math.abs(ci) < 1.8 || Math.abs(cj) < 1.6 || Math.abs(ci * H / W - cj) < 0.7) ? c.blanco : c.azul; }
        if (i === W && s > 0.5) col = f_biMez(col, c.negro1, 0.3); R.pset(px + i, py + j + oy, col); } } }
  if (s < 0.6) return;
  // el humo de la cocina, que se va con el viento hacia la derecha
  { const [cx, cy] = P(62.5, top(62) - 8); for (let i = 0; i < 7; i++) { const a = (t * 0.5 + i / 7) % 1, x = cx + a * 30 + Math.sin(t * 1.3 + i) * 1.5, y = cy - a * 20, r = 1 + a * 3;
    R.disco(Math.round(x), Math.round(y), r, (X, Y) => (f_biBay(X, Y) < 0.75 - a * 0.6 ? (a < 0.4 ? c.humo : c.humoS) : R.pget(X, Y))); } }
  // marineros que asoman por la borda (sombrero alquitranado y la cara), y van y vienen
  for (let k = 0; k < 4; k++) { const X = [24, 70, 112, 136][k] + Math.sin(t * 0.25 + k * 2.1) * 9, tp = top(X), [x, y] = P(X, tp - (X > 98 && X < 152 ? 3 : 0));
    R.pset(x, y - 1, c.piel); R.pset(x + 1, y - 1, c.pielS); R.pset(x, y - 2, c.sombrero); R.pset(x + 1, y - 2, c.sombrero); R.pset(x - 1, y - 2, c.sombrero); }
  // uno en la verga del velacho, aferrando: anda por el marchapié
  { const X = 44 - 12 + ((Math.sin(t * 0.3) + 1) / 2) * 22, [x, y] = P(X, -84), b = Math.floor(t * 3) & 1;
    R.pset(x, y - 2, c.piel); R.pset(x, y - 3, c.sombrero); R.pset(x, y + 1, c.blanco); R.pset(x, y + 2, c.azul); R.pset(x + 1, y + 2, c.azul); R.pset(x - 1 + b * 2, y - 1, c.piel); R.pset(x, y + 3, c.azul); }
  // otro que sube y baja por los obenques del mayor
  { const u = (Math.sin(t * 0.35) + 1) / 2, X = 85 + u * 8, Y = (top(94) + 2) * (1 - u) + (-68) * u, [x, y] = P(X, Y), b = Math.floor(t * 4) & 1;
    R.pset(x, y - 4, c.piel); R.pset(x, y - 5, c.sombrero); R.pset(x, y - 3, c.blanco); R.pset(x, y - 2, c.blanco); R.pset(x, y - 1, c.azul); R.pset(x + (b ? 1 : -1), y, c.azul); R.pset(x + (b ? -1 : 1), y - 3, c.piel); }
  // el vigía de la cofa del mayor
  { const [x, y] = P(97, -70); R.pset(x, y - 2, c.piel); R.pset(x, y - 3, c.sombrero); if (Math.sin(t * 0.8) > 0) R.pset(x + 1, y - 2, c.piel); }
}

// UN JUNCO de guerra de velas rojas, de costado, con la flotación del centro en (x, agua), a escala s (1: 110 px de
// eslora y la vela mayor de 80 px), la proa hacia d; a 0–1 lo funde con el color fog (la niebla o la distancia): el casco
// de teca con la popa alta y la franja roja, el ojo pintado en la proa, las portas, tres velas de estera con sus listones
// de bambú y las escotas, los gallardetes y la tripulación; cabecea con t
function f_biJunco(R, x, agua, s, d, t, a = 0, fog = 0, k = 0, fondeado = false) {
  const m = (col) => (a > 0 ? f_biMez(col, fog, a) : col);
  const K = { casco: m(hex('#5a3820')), cascoS: m(hex('#3a2414')), cascoL: m(hex('#7e5634')), franja: m(hex('#9a2a22')), oro: m(C.dorado), blanco: m(hex('#e8e0c8')), negro: m(hex('#1a1410')),
    vela: m(C.velaRoja), velaS: m(C.velaRojaS), velaL: m(C.velaRojaL), bambu: m(C.bambuS), palo: m(hex('#6a4a2a')), band: m(C.bRoja), band2: m(C.bAmarilla), piel: m(hex('#d8a878')), ropa: m(hex('#2a3a5a')) };
  const yw = agua + Math.sin(t * 1.1 + k) * (fondeado ? 0.6 : 0.9), rol = Math.sin(t * 0.8 + k * 2) * 0.025;
  const P = (U, V) => [x + (U * d) * s - V * rol * s * d, yw + V * s];
  const top = (U) => -12 - 10 * Math.max(0, -U / 55) ** 1.6 - 4 * Math.max(0, U / 55) ** 2;
  // el casco
  const pts = []; for (let U = -55; U <= 55; U += 5) pts.push(P(U, top(U))); pts.push(P(47, 0.5), P(-50, 0.5));
  R.poligono(pts, (sx, sy) => { const U = (sx - x) / s * d, V = (sy - yw) / s, dd = V - top(U);
    if (dd < 1.2) return K.oro; if (dd < 4) return U < -30 ? K.franja : K.cascoL; if (V > -1) return K.cascoS; return (Math.floor(dd) % 3 === 0) ? K.cascoS : K.casco; });
  if (s >= 0.35) { for (let U = -40; U <= 30; U += 11) { const p = P(U, top(U) + 5.5); R.pset(p[0], p[1], K.negro); } // las portas
    const e = P(46, -9); R.disco(e[0], e[1], Math.max(1, 2.2 * s), K.blanco); R.pset(Math.round(e[0] + d * 0.5), Math.round(e[1]), K.negro);
    const sp = P(-55, -22); R.linea(sp[0], sp[1], sp[0], sp[1] + 18 * s, K.oro); }
  // los palos y las velas al tercio con sus listones
  const PAL = [[-40, -60, 22], [2, -90, 40], [36, -68, 30]];
  for (const [Um, Vt, W] of PAL) {
    const pie = top(Um), a0 = P(Um, pie), a1 = P(Um + (Um > 20 ? 4 : 0), Vt); R.linea(a0[0], a0[1], a1[0], a1[1], K.palo);
    const Vb = pie - 4, vt = Vt + 3, lu = Um + 3;
    const vp = [P(lu, vt), P(lu - W * 0.8, vt - 4), P(lu - W, Vb - 2), P(lu + 1, Vb)];
    R.poligono(vp, (sx, sy) => { const V = (sy - yw) / s, U = (sx - x) / s * d, f = (V - vt) / (Vb - vt), q = (lu - U) / W;
      if (Math.floor((V - vt) * 7 / 7) % 7 === 0) return K.bambu; if (q < 0.12) return K.velaL; if (q > 0.82) return K.velaS; return (Math.floor(U) % 3 === 0 && f > 0.1) ? K.velaS : K.vela; });
    { const e0 = P(lu, vt), e1 = P(lu + 1, Vb), e2 = P(lu - W * 0.8, vt - 4); R.linea(e0[0], e0[1], e1[0], e1[1], K.velaS); R.linea(e0[0], e0[1], e2[0], e2[1], K.bambu);
      let q0 = e2; for (let i = 1; i <= 8; i++) { const f = i / 8, q = P(lu - W * (0.8 + 0.2 * f) - Math.sin(f * Math.PI) * 3, vt - 4 + (Vb - 2 - vt + 4) * f); R.linea(q0[0], q0[1], q[0], q[1], K.velaS); q0 = q; } }
    if (s >= 0.3) for (let V = vt + 7; V < Vb; V += 7) { const f = (V - vt) / (Vb - vt), ue = lu - W * (0.8 + 0.2 * f), p = P(ue, V), q = P(-50, top(-50) - 2); if (s >= 0.5) R.linea(p[0], p[1], q[0], q[1], K.palo, 2); }
    // el gallardete del tope
    const tp = P(Um + (Um > 20 ? 4 : 0), Vt); for (let i = 0; i < Math.max(3, 9 * s); i++) { const y = tp[1] + Math.round(Math.sin(i * 0.7 - t * 6 + k) * (i / 8)); R.pset(tp[0] + (i + 1), y, i % 4 < 2 ? K.band : K.band2); }
  }
  // la tripulación en cubierta
  if (s >= 0.45) for (let j = 0; j < 4; j++) { const U = -30 + j * 18 + Math.sin(t * 0.4 + j * 2 + k) * 4, p = P(U, top(U)); R.pset(p[0], p[1] - 1, K.ropa); R.pset(p[0], p[1] - 2, K.ropa); R.pset(p[0], p[1] - 3, K.piel); R.pset(p[0], p[1] - 4, K.negro); }
}

// un sampán con su techo de estera y el barquero que rema a la espadilla, en (x, agua), hacia d
function f_biSampan(R, x, agua, t, d, k) {
  const c = F_BC, yw = Math.round(agua + Math.sin(t * 1.6 + k) * 0.6), X = (u) => Math.round(x + u * d);
  for (let u = -7; u <= 7; u++) { R.pset(X(u), yw, c.negro2); R.pset(X(u), yw - 1, Math.abs(u) > 5 ? c.regala : c.regalaL); }
  R.pset(X(8), yw - 2, c.regala); R.pset(X(-8), yw - 2, c.regala);
  for (let u = -3; u <= 3; u++) { R.pset(X(u), yw - 2, c.ocre1); R.pset(X(u), yw - 3, Math.abs(u) < 3 ? c.ocre2 : c.ocre0); }
  const b = Math.sin(t * 3 + k); R.pset(X(-6), yw - 3, c.azul); R.pset(X(-6), yw - 4, c.azul); R.pset(X(-6), yw - 5, c.piel); R.pset(X(-6), yw - 6, C.bambu);
  R.linea(X(-6), yw - 3, X(-11 - Math.round(b)), yw + 1, c.regalaL);
  if (Math.floor(t * 2 + k) & 1) R.pset(X(-12), yw + 1, c.espuma);
}

function f_biCubierta(R, t, o) {
  const c = F_BC, HOR = 86, rol = Math.round(Math.sin(t * 0.7) * 2);
  const fondo = f_biCapa(R, 'bi-cubFondo', () => {
    f_biRampa(R, 0, HOR + 3, [F_BC.cielo0, F_BC.cielo1, F_BC.cielo2, F_BC.cielo3, F_BC.cielo4, F_BC.cielo5]);
    // Macao a lo lejos, a la izquierda: la sierra, las colinas y los puntos de las casas
    for (let x = 0; x < 320; x++) { const yr = Math.round(HOR - 4 - 3 * Math.sin(x * 0.03 + 2) - 2 * Math.sin(x * 0.09)); for (let y = yr; y <= HOR + 2; y++) R.pset(x, y, f_biBay(x, y) < 0.5 ? c.lejos : c.lejos2); }
    for (let x = 0; x < 150; x++) { const yt = Math.round(HOR - 2 - 12 * Math.exp(-(((x - 40) / 30) ** 2)) - 9 * Math.exp(-(((x - 104) / 22) ** 2)));
      for (let y = yt; y <= HOR + 2; y++) { let col = h(x >> 1, y >> 1, 550) > 0.5 ? c.verde1 : c.verde2; if (y > HOR - 3 && h(x, y, 551) > 0.45) col = [c.muro, hex('#f2d9a0'), hex('#e8b0a4'), c.teja][(x + y) % 4]; R.pset(x, y, col); } }
    R.pset(98, HOR - 10, c.muro); R.pset(98, HOR - 11, c.muro); R.pset(99, HOR - 11, c.muroS); R.pset(99, HOR - 10, c.muroS); R.pset(40, HOR - 15, c.muro); R.pset(41, HOR - 15, c.muroS);
  });
  // el fondo (cielo, Macao y mar) sube y baja con el balanceo; la cubierta queda fija
  { const B = R.buf; for (let y = 0; y < 136; y++) { const ys = Math.min(HOR + 2, Math.max(0, y - rol)); B.set(fondo.subarray(ys * 320, ys * 320 + 320), y * 320); } }
  f_biNubes(R, t, 4, HOR - 12, 7, [F_BC.nubeS, F_BC.nube, F_BC.nubeL, F_BC.cielo3], rol);
  f_biMar(R, t, HOR + 3 + rol, [F_BC.mar0, F_BC.mar1, F_BC.mar2, F_BC.mar3, F_BC.mar4], null, 1.1);
  // otro indiamán fondeado a lo lejos y un junco que pasa
  f_biIndiaman(R, 214, HOR + 7 + rol, 0.2); f_biVidaBarco(R, t, 214, HOR + 7 + rol, 0.2);
  f_biIndiaman(R, 150, HOR + 5 + rol, 0.12); f_biVidaBarco(R, t, 150, HOR + 5 + rol, 0.12);
  { const span = 400, x = 330 - ((t * 6) % span); f_biJunco(R, x, HOR + 14 + rol, 0.3, -1, t, 0.25, F_BC.mar1, 7); }
  f_biSampan(R, 60 + ((t * 2) % 120), HOR + 22 + rol, t, 1, 4);
  f_biGaviotas(R, t, 3, 26, 76, 3);
  // la borda, la cubierta, el palo, la jarcia y los cañones (capa fija transparente)
  const del = f_biCapa(R, 'bi-cubierta', () => f_biCubiertaFija(R), true);
  f_biPega(R, del, 0, 0, 319, 179);
  // las brioles y los chafaldetes que cuelgan de la verga hasta el cabillero y se mecen
  for (const [bx, by, ex, ey] of [[196, 54, 214, 112], [212, 54, 232, 124], [290, 54, 272, 124], [304, 54, 310, 116]]) { const sw = Math.sin(t * 0.9 + bx) * 3;
    for (let i = 0; i <= 40; i++) { const u = i / 40, xx = Math.round(bx + (ex - bx) * u + Math.sin(u * Math.PI) * (4 + sw)), yy = Math.round(by + (ey - by) * u); R.pset(xx, yy, (i & 3) ? F_BC.cuerdaS : F_BC.jarcia); }
    if (ey < 120) { R.rect(ex - 1, ey, ex + 1, ey + 2, F_BC.regala); R.pset(ex, ey + 1, F_BC.negro1); } }
  // la vida de cubierta: las gallinas que picotean entre los listones, el gato que pasea por la regala, un marinero en la
  // verga y la sombra de la jarcia que se mece sobre las tablas
  for (let k = 0; k < 4; k++) { const gx = 7 + (k % 2) * 14 + Math.round(Math.sin(t * 0.6 + k * 1.7) * 2), gy = k < 2 ? 124 : 135, pica = Math.sin(t * 3 + k * 2.3) > 0.6 ? 1 : 0;
    R.pset(gx, gy + pica, c.gallina); R.pset(gx + 1, gy + pica, c.gallina); R.pset(gx, gy - 1 + pica, c.cresta); R.pset(gx + 2, gy + 1 + pica, hex('#e8a030')); R.pset(gx + 1, gy + 1 + pica, c.negro0); }
  { const ida = (t * 6) % 360, gx = Math.round(ida < 180 ? 40 + ida : 220 - (ida - 180)), dir = ida < 180 ? 1 : -1; if (gx > 36 && gx < 228) f_biGato(R, gx, 117, t, dir); }
  { const X = 222 + ((Math.sin(t * 0.3) + 1) / 2) * 60, y = 52, b = Math.floor(t * 3) & 1;
    R.pset(X, y - 3, c.piel); R.pset(X + 1, y - 3, c.piel); R.pset(X, y - 4, c.sombrero); R.pset(X + 1, y - 4, c.sombrero); R.rect(X, y + 1, X + 1, y + 4, c.blanco); R.rect(X, y + 5, X + 1, y + 7, c.azul); R.pset(X - 1 + b * 3, y - 1, c.piel); }
  { const B = R.buf, sw = Math.sin(t * 0.7) * 6; for (let j = 0; j < 5; j++) for (let y = 141; y < 180; y++) { const x = Math.round(170 + j * 14 + (y - 141) * (0.9 + j * 0.15) + sw * (y - 141) / 40); if (x >= 0 && x < 320 && ((y + j) & 1)) B[y * 320 + x] = f_biMez(B[y * 320 + x], c.junta, 0.35); } }
  return { encuadre: 'fondeado', camara: 'cerca', suelo: 150, sueloZona: [140, 172], horizonte: HOR + rol, libre: [36, 236], regala: 118, borda: [121, 136], cubierta: 137,
    palo: [248, 256], canones: [[70, 136], [170, 136]], gallinero: [2, 34, 116, 140], pipa: [206, 222, 124, 140], baldes: [266, 316, 122, 132], verga: 52, vigia: [262, 52] };
}

// la parte fija de la cubierta: los obenques, la borda con sus barraganetes y portas, la cubierta de tablas, los cañones
// vistos desde atrás, el palo mayor con el cabillero y la verga aferrada, el gallinero, la pipa y los baldes
function f_biCubiertaFija(R) {
  const c = F_BC;
  // los obenques del mayor, que bajan desde arriba hasta la regala, con los flechastes
  const ob = [[204, 118], [220, 118], [236, 118], [276, 118], [290, 118]];
  for (const [bx, by] of ob) { R.linea(bx, by, 250 + (bx - 250) * 0.06, 0, c.jarcia); R.linea(bx + 1, by, 251 + (bx - 250) * 0.06, 0, c.verga); }
  for (let y = 112; y > 2; y -= 5) { const f = y / 118, xa = 250 + (204 - 250) * f, xb = 250 + (290 - 250) * f; for (let x = Math.round(xa); x <= Math.round(xb); x++) if (x < 246 || x > 258) { if (x & 1) R.pset(x, y, c.flechaste); } }
  // la cubierta de tablas: juntas que se abren hacia delante (perspectiva), las testas escalonadas y las cabillas
  const filas = [137, 140, 144, 149, 155, 162, 170, 180];
  for (let r = 0; r < filas.length - 1; r++) { const y0 = filas[r], y1 = filas[r + 1], L = 30 + r * 14;
    for (let y = y0; y < y1; y++) for (let x = 0; x < 320; x++) { const xb = ((x + r * 37) % L), v = h(Math.floor((x + r * 37) / L), r, 560);
      let col = y === y0 ? c.junta : y === y0 + 1 ? c.tablaL : (v > 0.66 ? c.tabla : v > 0.33 ? f_biMez(c.tabla, c.tablaL, 0.35) : f_biMez(c.tabla, c.tablaS, 0.3));
      if (xb === 0) col = c.junta; else if ((xb === 3 || xb === L - 3) && y === y0 + Math.floor((y1 - y0) / 2)) col = c.tablaS;
      if (h(x >> 1, y, 561) > 0.97) col = c.tablaS; if (y > y1 - 2 && y !== y0 && h(x >> 3, r, 562) > 0.6) col = f_biMez(col, c.tablaS, 0.4);
      R.pset(x, y, col); } }
  for (let r = 0; r < filas.length - 1; r++) { const y0 = filas[r], y1 = filas[r + 1], L = 30 + r * 14, ym = Math.round((y0 + y1) / 2);
    for (let x = (L - (r * 37) % L) % L; x < 320; x += L) { for (const dx of [-2, 2]) if (x + dx >= 0 && x + dx < 320) R.pset(x + dx, ym, c.tablaS); }
    for (let k = 0; k < 6; k++) { const nx = Math.round(h(k, r, 566) * 320); if (h(k, r, 567) > 0.5) { R.pset(nx, ym, c.junta); R.pset(nx + 1, ym, c.tablaS); R.pset(nx - 1, ym, c.tablaS); } } }
  for (let k = 0; k < 9; k++) { const mx = Math.round(h(k, 1, 568) * 300 + 10), my = 145 + Math.round(h(k, 2, 568) * 30), rw = 5 + Math.round(h(k, 3, 568) * 8);
    for (let y = my - 2; y <= my + 2; y++) for (let x = mx - rw; x <= mx + rw; x++) if (((x - mx) / rw) ** 2 + ((y - my) / 2.5) ** 2 < 1 && f_biBay(x, y) < 0.45) R.pset(x, y, f_biMez(R.pget(x, y), c.tablaS, 0.4)); }
  for (const [px, py] of [[52, 143], [88, 143], [152, 143], [188, 143]]) { R.pset(px, py, c.hierroL); R.pset(px + 1, py, c.hierro); R.pset(px, py + 1, c.hierro); R.pset(px - 1, py, c.hierro); }
  for (const [px, py] of [[110, 166], [196, 172]]) { R.rect(px - 1, py - 1, px + 2, py + 1, c.junta); R.rect(px, py - 1, px + 1, py, hex('#c8e0e0')); R.pset(px, py - 1, c.blanco); }
  // la sombra de la borda sobre la cubierta
  for (let y = 137; y < 143; y++) for (let x = 0; x < 320; x++) if (f_biBay(x, y) < (143 - y) / 7) R.pset(x, y, f_biMez(R.pget(x, y), c.junta, 0.35));
  // la borda: la regala y las tablas rojas con sus barraganetes y dos portas
  for (let y = 116; y <= 136; y++) for (let x = 0; x < 320; x++) { let col;
    if (y < 118) col = y === 116 ? c.regalaL : c.regala; else if (y < 121) col = y === 118 ? c.tablaL : y === 120 ? c.junta : c.tabla;
    else { const bx = x % 28; col = (y - 121) % 4 === 0 ? c.bordaS : (h(x >> 2, (y - 121) >> 2, 563) > 0.8 ? c.bordaL : c.borda); if (bx < 4) col = bx === 0 ? c.tablaL : bx === 3 ? c.junta : c.tabla; if (y > 133) col = y === 134 ? c.junta : c.tablaS; }
    if (y >= 121 && y < 134 && h(x >> 1, y >> 1, 564) > 0.96) col = c.bordaS; R.pset(x, y, col); }
  // las portas, con el mar detrás que pinta el fondo (se dejan transparentes) y su marco
  for (const px of [70, 170]) { for (let y = 122; y <= 132; y++) for (let x = px - 9; x <= px + 9; x++) { const borde = y === 122 || y === 132 || x === px - 9 || x === px + 9; R.pset(x, y, borde ? c.junta : F_BIV); }
    // el cañón visto desde atrás: la cureña con sus ruedas, la culata y el cascabel, los braguero y los aparejos
    for (let y = 128; y <= 142; y++) { const w = 8 + Math.round((y - 128) * 0.35); for (let x = px - w; x <= px + w; x++) R.pset(x, y, y === 128 ? c.tablaL : (x === px - w || x === px + w) ? c.tablaS : ((x + y) % 7 === 0 ? c.tablaS : c.tabla)); }
    for (let y = 133; y <= 137; y++) for (let x = px - 4; x <= px + 4; x++) R.pset(x, y, c.tablaS);
    R.disco(px, 126, 4.6, (X, Y, r) => (r > 0.8 ? c.hierro : X < px && Y < 126 ? c.hierroL : c.negro1)); R.disco(px, 130, 1.6, c.hierro); R.pset(px - 1, 129, c.hierroL);
    for (const wx of [px - 10, px + 10]) R.disco(wx, 141, 3, (X, Y, r) => (r < 0.35 ? c.hierro : r > 0.8 ? c.tablaS : c.tabla));
    R.linea(px - 9, 126, px - 18, 124, c.cuerda); R.linea(px + 9, 126, px + 18, 124, c.cuerda); R.linea(px - 9, 127, px - 18, 125, c.cuerdaS); R.linea(px + 9, 127, px + 18, 125, c.cuerdaS);
    for (const bx of [px - 18, px + 18]) { R.pset(bx, 124, c.hierroL); R.pset(bx, 125, c.hierro); } }
  // el gallinero: dos pisos de listones, con su techo
  for (let y = 112; y <= 141; y++) for (let x = 2; x <= 34; x++) { let col = F_BIV;
    if (y < 115) col = y === 112 ? c.tablaL : c.tablaS; else if (y === 128 || y === 129 || y > 139) col = y === 141 ? c.junta : c.tabla; else if (x === 2 || x === 34) col = c.tablaS; else if (x % 3 === 0) col = (x % 6 === 0) ? c.tablaL : c.tabla; else col = c.negro1;
    R.pset(x, y, col); }
  // la pipa del agua con su tapa y el cazo
  for (let y = 124; y <= 141; y++) { const w = 7 + Math.round(Math.sin((y - 124) / 17 * Math.PI) * 2); for (let x = 214 - w; x <= 214 + w; x++) R.pset(x, y, (y - 124) % 6 === 2 ? c.hierro : x < 214 - w + 2 ? c.tablaL : x > 214 + w - 2 ? c.tablaS : ((x & 1) ? c.tabla : f_biMez(c.tabla, c.tablaS, 0.3))); }
  for (let x = 207; x <= 221; x++) R.pset(x, 123, c.tablaS); R.linea(216, 122, 224, 116, c.hierroL); R.pset(224, 115, c.hierro); R.pset(225, 116, c.hierro);
  // el palo mayor con sus zunchos, el cabillero con las cabillas y los cabos adujados que cuelgan
  for (let y = 0; y <= 152; y++) for (let x = 247; x <= 256; x++) { const u = (x - 247) / 9; let col = u < 0.2 ? c.paloL : u > 0.75 ? c.paloS : c.palo; if (y % 22 === 0 || y % 22 === 1) col = u < 0.3 ? c.hierroL : c.hierro; if (h(x, y >> 2, 565) > 0.9) col = c.paloS; R.pset(x, y, col); }
  for (let y = 150; y <= 153; y++) for (let x = 244; x <= 259; x++) R.pset(x, y, y === 153 ? c.junta : c.tablaS);
  for (let x = 228; x <= 276; x++) { R.pset(x, 126, c.tablaL); R.pset(x, 127, c.tabla); R.pset(x, 128, c.tablaS); }
  for (const px of [230, 274]) for (let y = 129; y <= 147; y++) { R.pset(px, y, c.tabla); R.pset(px + 1, y, c.tablaS); }
  for (let x = 232; x <= 272; x += 5) { if (x > 244 && x < 260) continue; R.pset(x, 124, c.paloL); R.pset(x, 125, c.palo); for (let j = 0; j < 8; j++) { const w = Math.round(Math.sin(j / 8 * Math.PI) * 2); R.pset(x - w, 129 + j, c.cuerda); R.pset(x + w, 129 + j, j & 1 ? c.cuerdaS : c.cuerda); } }
  // la verga mayor aferrada, con su vela recogida, los tomadores y el marchapié
  for (let x = 176; x <= 318; x++) { const cen = 1 - Math.abs(x - 252) / 76, alto = 3 + (cen > 0.7 ? 2 : cen > 0.3 ? 1 : 0);
    R.pset(x, 52, c.verga); R.pset(x, 53, c.negro2); for (let j = 1; j <= alto; j++) R.pset(x, 52 - j, x % 9 === 0 ? c.lonaS : j === alto ? c.lonaL : j === 1 ? c.lonaS : c.lona);
    const sag = 5 + Math.round(3 * (1 - ((x - 252) / 76) ** 2)); if (x % 2 === 0 && (x < 246 || x > 258)) R.pset(x, 52 + sag, c.flechaste); }
  // los baldes contra incendios colgados de la borda
  for (let k = 0; k < 6; k++) { const bx = 268 + k * 8; R.pset(bx + 2, 119, c.cuerdaS); for (let y = 121; y <= 128; y++) for (let x = bx; x <= bx + 4; x++) R.pset(x, y, y === 121 ? c.negro3 : y === 124 ? c.ocre2 : x === bx ? c.negro3 : c.negro1); }
  // el farol colgado de la jarcia
  { const x = 232, y = 96; R.linea(x, 86, x, y - 2, c.jarcia); R.rect(x - 2, y - 1, x + 2, y + 4, c.oro); R.rect(x - 1, y, x + 1, y + 3, c.oroL); R.rect(x - 2, y + 5, x + 2, y + 5, c.negro2); }
}

// un gato del barco que pasea por la regala (de perfil, cola alta), en (x, y de las patas), hacia dir
function f_biGato(R, x, y, t, dir) {
  const c = { a: hex('#3a3634'), s: hex('#24201e'), b: hex('#e8e0d0') }, X = (i) => x + i * dir, paso = Math.floor(t * 6) & 1;
  for (let i = -4; i <= 3; i++) { R.pset(X(i), y - 3, c.a); R.pset(X(i), y - 4, i > -3 && i < 2 ? c.a : c.s); }
  R.pset(X(-3), y - 2, c.s); R.pset(X(-3), y - 1 + paso, c.s); R.pset(X(2), y - 2, c.s); R.pset(X(2), y - 1 + (1 - paso), c.s); R.pset(X(-1), y - 2, c.b);
  R.rect(Math.min(X(3), X(5)), y - 6, Math.max(X(3), X(5)), y - 4, c.a); R.pset(X(3), y - 7, c.a); R.pset(X(5), y - 7, c.a); R.pset(X(5), y - 5, hex('#c8d040'));
  const cola = Math.sin(t * 2.5) > 0 ? 1 : 0; R.pset(X(-5), y - 5, c.a); R.pset(X(-5), y - 6, c.a); R.pset(X(-6 + cola), y - 7, c.a);
}

// lo que va delante en la cubierta: la aduja de cabo (abajo a la izquierda) y la guirnalda de balas con un balde (abajo a
// la derecha), fuera de la zona de los personajes
function f_biCubiertaDelante(R, t) {
  const c = F_BC;
  for (let r = 15; r >= 2; r -= 2) for (let a = 0; a < Math.PI * 2; a += 0.6 / r) { const x = Math.round(18 + Math.cos(a) * r), y = Math.round(176 + Math.sin(a) * r * 0.42); R.pset(x, y, r % 4 === 1 ? c.cuerdaS : c.cuerda); R.pset(x, y - 1, (a > Math.PI) ? c.cuerda : c.cuerdaS); }
  R.disco(18, 176, 1.5, c.junta);
  for (let y = 166; y <= 179; y++) for (let x = 286; x <= 319; x++) R.pset(x, y, y === 166 ? c.tablaL : y < 170 ? c.tabla : c.tablaS);
  for (let i = 0; i < 5; i++) R.disco(290 + i * 6, 163, 2.6, (X, Y) => (X < 290 + i * 6 && Y < 163 ? c.hierroL : c.hierro));
  for (let i = 0; i < 4; i++) R.disco(293 + i * 6, 159, 2.6, (X, Y) => (X < 293 + i * 6 && Y < 159 ? c.hierroL : c.hierro));
}

// un ruido suave (tres octavas) de 640 × 180, repetible en x, para la niebla; se calcula una vez
let f_biNZ = null;

function f_biRuido() {
  if (f_biNZ) return f_biNZ; const W = 640, H = 180, N = new Float32Array(W * H), sv = (u) => u * u * (3 - 2 * u);
  for (const [cw, ch, wg, sem] of [[64, 22, 0.55, 600], [32, 10, 0.3, 601], [10, 5, 0.15, 602]]) { const nx = W / cw;
    for (let y = 0; y < H; y++) { const fy = y / ch, iy = Math.floor(fy), vy = sv(fy - iy);
      for (let x = 0; x < W; x++) { const fx = x / cw, ix = Math.floor(fx), vx = sv(fx - ix), i0 = ix % nx, i1 = (ix + 1) % nx;
        const a = h(i0, iy, sem), b = h(i1, iy, sem), c2 = h(i0, iy + 1, sem), d = h(i1, iy + 1, sem);
        N[y * W + x] += wg * ((a + (b - a) * vx) * (1 - vy) + (c2 + (d - c2) * vx) * vy); } } }
  return (f_biNZ = N);
}

// una capa de niebla entre y0 e y1 que se arrastra a velocidad v: tapa más donde el ruido sube (densidad dens 0–1)
function f_biNieblaCapa(R, t, y0, y1, dens, v, perfil, col = F_BC.niebla) {
  const B = R.buf, N = f_biRuido(), ox = Math.floor(((t * v) % 640 + 640) % 640);
  for (let y = Math.max(0, y0); y < Math.min(180, y1); y++) { const pf = perfil(y), r = y * 320;
    for (let x = 0; x < 320; x++) { const n = N[y * 640 + ((x + ox) % 640)], al = f_biCl((pf + (n - 0.5) * 1.6) * dens, 0, 0.95);
      if (al < 0.06) continue; const q = Math.floor(al * 4 + f_biBay(x, y)) / 4; if (q > 0) B[r + x] = f_biMez(B[r + x], col, q); } }
}

// los jirones bajos de niebla que pasan por delante (barcoInglesDelante)
function f_biJirones(R, t, y0, y1, dens, v) {
  f_biNieblaCapa(R, t + 200, y0, y1, dens, v, (y) => (y - y0) / (y1 - y0) * 0.7 - 0.15, F_BC.niebla);
}

// 'niebla': LA LANCHA EN LA NIEBLA ESPESA. Fondo (búfer): el cielo tramado y las islas que se adivinan (la grande de la
// izquierda con su torrecilla de vigía, la lejana de la derecha y un islote). Cada fotograma: el mar con su mar de fondo
// y unos brillos pálidos bajo el sol tapado; la niebla de atrás en dos capas a dos velocidades (espesa en el horizonte,
// con bancos que tienen luz arriba y sombra abajo, rayos de sol que la atraviesan); un junco fantasma que se adivina a lo
// lejos (se borra cuando salen los de o.juncos); la sombra del Marquis (o.sombra); los tres juncos (o.juncos); la niebla
// de delante, más rala y más rápida, con claros por donde se ve el oleaje; gaviotas pálidas, una tabla que flota con una
// gaviota posada y una boya de bambú con su trapo. o.estela [x, agua, dir]: la estela larga de una barca (opcional).
function f_biNiebla(R, t, o) {
  const c = F_BC, HOR = 104, jun = f_biCl(o.juncos ?? 0), som = f_biCl(o.sombra ?? 0), SX = 198, SY = 40;
  const fondo = f_biCapa(R, 'bi-niebla2', () => {
    f_biRampa(R, 0, HOR + 1, [c.n0, c.n1, c.n2, c.n3, c.n4]);
    // estratos quietos y tramados en lo alto (debajo pasan las capas que se mueven)
    for (let y = 22; y < HOR; y++) for (let x = 0; x < 320; x++) { const s = Math.sin(y * 0.19 + Math.sin(x * 0.017 + y * 0.07) * 1.6 + h(x >> 4, y >> 3, 616) * 0.9), g = f_biRuido()[y * 640 + x * 2];
      if (s > 0.55 && g > 0.42 && f_biBay(x, y) < (s - 0.55) * 1.6) R.pset(x, y, f_biMez(R.pget(x, y), t_NB.nL, 0.4)); else if (s < -0.7 && g > 0.5 && f_biBay(x, y) < 0.3) R.pset(x, y, f_biMez(R.pget(x, y), t_NB.nD, 0.22)); }
    // el sol, un disco pálido con su halo
    R.disco(SX, SY, 14, (X, Y) => (f_biBay(X, Y) < 0.45 ? f_biMez(R.pget(X, Y), c.blanco, 0.2) : R.pget(X, Y)));
    R.disco(SX, SY, 9, (X, Y) => (f_biBay(X, Y) < 0.75 ? f_biMez(R.pget(X, Y), c.blanco, 0.4) : R.pget(X, Y)));
    R.disco(SX, SY, 6, (X, Y) => f_biMez(R.pget(X, Y), t_NB.solL, 0.6));
    // las islas: la lejana de la derecha, el islote y la grande de la izquierda, con su torrecilla
    t_islaNiebla(R, 268, 50, 13, HOR, 3);
    t_islaNiebla(R, 150, 20, 7, HOR, 5);
    t_islaNiebla(R, 46, 62, 30, HOR, 1, { pagoda: true });
  });
  R.copiar(fondo);
  f_biMar(R, t * 0.6, HOR + 1, [c.nm0, c.nm1, c.nm2, c.nm3, c.nm4, c.nm5], SX, 1);
  t_marDeFondo(R, t, HOR);
  if (Array.isArray(o.estela)) t_estelaNiebla(R, t, o.estela[0], o.estela[1], (o.estela[2] ?? 1) < 0 ? -1 : 1);
  // la niebla de atrás: la capa lenta, espesa en el horizonte, y la rápida que arrastra bancos por encima
  t_nieblaTramada(R, t, 16, 150, 2.2, 6.5, (y) => f_biCl(0.78 - Math.abs(y - HOR + 6) / 62) * (y < 30 ? (y - 16) / 14 : 1),
    (y) => f_biCl(0.42 - Math.abs(y - 82) / 70), SX, SY);
  // el junco fantasma que se adivina a lo lejos (se va borrando cuando salen los de o.juncos)
  if (jun < 0.3) f_biJunco(R, 96 + Math.sin(t * 0.11) * 8, 107, 0.24, 1, t, 0.9 + jun * 0.3, t_NB.n, 21);
  // el Marquis, borroso a lo lejos (o.sombra)
  if (som > 0.02) { const prev = R.usar(f_biTmp(R)); R.buf.fill(F_BIV); f_biIndiaman(R, 222, 110, 0.34); R.usar(prev); const T = f_biTmp(R), B = R.buf, a = 0.82 - som * 0.3;
    for (let y = 60; y < 112; y++) for (let x = 200; x < 300; x++) { const col = T[y * 320 + x]; if (col !== F_BIV) B[y * 320 + x] = f_biMez(col, c.niebla, a); } }
  // los tres juncos que salen de la niebla, uno tras otro, y se acercan (del fondo hacia delante)
  const J = [[[160, 106, 0.3, -1], [176, 113, 0.5, -1]], [[300, 112, 0.42, -1], [262, 124, 0.72, -1]], [[30, 114, 0.48, 1], [62, 127, 0.78, 1]]], jr = [];
  J.forEach(([a, b], i) => { const e = f_biCl(jun * 1.7 - [0.55, 0.0, 0.25][i]); if (e <= 0) return; const u = e * e * (3 - 2 * e);
    const x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u), s = lerp(a[2], b[2], u); jr.push([Math.round(x), Math.round(y), s, a[3]]);
    f_biJunco(R, x, y, s, a[3], t, 0.95 - 0.55 * u, c.niebla, 11 + i); });
  // gaviotas pálidas que cruzan la niebla
  f_biGaviotas(R, t, 4, 50, 96, 7, [t_NB.nL, c.nm2, c.nm1]);
  // la niebla de delante, más rala y más rápida, con claros por donde se ve el oleaje
  t_nieblaTramada(R, t + 90, 98, 180, -4, 11, (y) => f_biCl(0.5 - (y - 98) / 150), (y) => f_biCl(0.3 - Math.abs(y - 150) / 90));
  // la tabla que flota y cabecea, con una gaviota posada
  { const x = 238, y = Math.round(162 + Math.sin(t * 1.3) * 1.2);
    for (let i = 0; i < 14; i++) { R.pset(x + i, y, c.regala); R.pset(x + i, y - 1, i % 5 === 0 ? c.regala : c.regalaL); R.pset(x + i, y + 1, f_biMez(R.pget(x + i, y + 1), c.nm5, 0.4)); }
    R.pset(x - 1, y + 1, c.nmL); R.pset(x + 14, y + 1, c.nmL); if ((Math.floor(t * 3) & 1)) { R.pset(x - 2, y + 1, t_NB.espN); R.pset(x + 15, y + 1, t_NB.espN); }
    t_gaviotaPosada(R, x + 9, y - 2, t); }
  // la boya de bambú de un pescador, con su trapo rojo que cuelga, cabecea a la izquierda
  { const bx = 18, by = Math.round(154 + Math.sin(t * 1.5 + 1) * 1.3), inc = Math.round(Math.sin(t * 1.5) * 1.5), K = t_NB;
    for (let j = 0; j < 4; j++) { R.pset(bx - 2 + j, by, K.boya); R.pset(bx - 2 + j, by + 1, K.boyaS); }
    R.linea(bx, by - 1, bx + inc, by - 14, K.boya);
    for (let j = 0; j < 4; j++) { const ox = Math.round(Math.sin(t * 2 + j) * 0.6); R.pset(bx + inc + 1 + ox, by - 13 + j, K.trapo); if (j < 3) R.pset(bx + inc + 2 + ox, by - 13 + j, f_biMez(K.trapo, c.negro1, 0.3)); }
    for (let j = -4; j <= 4; j++) if ((j + Math.floor(t * 4)) % 3) R.pset(bx + j, by + 2, f_biMez(R.pget(bx + j, by + 2), K.espN, 0.6)); }
  // unas algas que flotan y suben y bajan con el mar de fondo
  for (let k = 0; k < 3; k++) { const ax = [70, 196, 290][k], ay = Math.round(172 + k * 2 + Math.sin(t * 1.2 + k * 2) * 1.2);
    for (let j = 0; j < 6; j++) R.pset(ax + j, ay + (j % 3 === 1 ? -1 : 0), t_NB.alga); }
  return { encuadre: 'niebla', camara: 'general', suelo: 180, agua: 140, horizonte: HOR, libre: [40, 260], lancha: [160, 140], juncos: jr, sol: [SX, SY] };
}
// un búfer de trabajo por R (para la sombra del barco en la niebla)
const f_biTmps = new WeakMap();

function f_biTmp(R) { let b = f_biTmps.get(R); if (!b) { b = R.nuevo(); f_biTmps.set(R, b); } return b; }

// un marinero pequeño sentado en la lancha lejana: sombrero, cara, la camisa blanca y la chaqueta azul (8–10 px)
function f_biFigurita(R, x, y, s, dir, i) {
  const c = F_BC, a = Math.max(5, Math.round(10 * s));
  for (let j = 0; j < a - 3; j++) { R.pset(x, y - j, j < 2 ? c.azul : (i % 2 ? c.blanco : c.azul)); R.pset(x + 1, y - j, j < 2 ? c.azul : c.blanco); }
  R.pset(x, y - a + 2, c.piel); R.pset(x + 1, y - a + 2, c.piel); R.pset(x + (dir > 0 ? 1 : 0), y - a + 3, c.piel);
  R.pset(x - 1, y - a + 1, c.sombrero); R.pset(x, y - a + 1, c.sombrero); R.pset(x + 1, y - a + 1, c.sombrero); R.pset(x + 2, y - a + 1, c.sombrero);
}

// los colores de la residencia: piedra del patio, laca, oro, teja, vigas pintadas, cal, maderas, bronce, faroles, seda
const h_RP = pal({
  cielo0: '#5a9ad0', cielo1: '#7cb4e0', cielo2: '#a8d0ec', bruma: '#cfe2ec', monte: '#a8c0cc', monteS: '#8eaabb', pagoda: '#7c96a8',
  nube: '#f4f6fa', nubeL: '#ffffff', nubeS: '#c2cee0',
  piedra: '#b0a898', piedraL: '#d0c8b6', piedraS: '#8a8272', piedraD: '#625c50', musgo: '#6a7a3a', losaL: '#d8d0be',
  laca: '#a8282a', lacaL: '#cc4a3a', lacaS: '#701a1c', lacaD: '#4a1014',
  oro: '#d8a838', oroL: '#f4d878', oroS: '#8a6418',
  teja: '#56665e', tejaL: '#7a8c82', tejaS: '#36443c', tejaD: '#1e2824',
  viga: '#2a6a5a', vigaL: '#4a9a84', vigaA: '#2a4a86', vigaAL: '#5a82c0',
  muro: '#e4dccc', muroS: '#b8b09e', ladr: '#8a8a86', ladrS: '#646462',
  madera: '#5a3a24', maderaL: '#7a5232', maderaS: '#3a2416', maderaD: '#22140c',
  hoja: '#3a7a3a', hojaL: '#62a84e', hojaS: '#23502a', tronco: '#6a5240', troncoS: '#463628',
  bronce: '#6a5a3a', bronceL: '#a88e52', bronceS: '#3a3020', verdin: '#4a8a72',
  luz: '#fff0cc', luzL: '#fffaf0', farolN: '#e8402a', farolNL: '#ffb060', farolNS: '#9a2018',
  alfombra: '#8a1e22', alfombraL: '#b83a30', alfombraS: '#5a1216', seda: '#e0b040', sedaS: '#a87a20', sedaL: '#f8d870',
  suelo: '#4a4642', sueloL: '#6a645c', sueloS: '#2e2a28',
  papel: '#f2ead4', papelS: '#cfc4a6', tinta: '#2a2420', sello: '#c42a26', selloL: '#e8584a', jade: '#5aa080', jadeL: '#8ad0a8', jadeS: '#2e6a50',
  rosa: '#5a2418', rosaL: '#7e3a24', rosaS: '#381410', porcel: '#eef0f0', azulP: '#2a4aa0',
});

const h_RVAC = 0x01020304;

const h_RCACHE = new WeakMap();

// un fondo fijo que se pinta una sola vez por lienzo en su búfer (con vacio, empieza transparente: h_RVAC)
function h_rFijo(R, clave, dibuja, vacio = false) {
  let m = h_RCACHE.get(R); if (!m) h_RCACHE.set(R, (m = {}));
  if (!m[clave]) { const b = R.nuevo(); if (vacio) b.fill(h_RVAC); const prev = R.usar(b); dibuja(); R.usar(prev); m[clave] = b; }
  return m[clave];
}

// copia un búfer encima de lo que hay, saltando los píxeles vacíos (un recorrido de la pantalla)
function h_rPoner(R, b) { for (let y = 0, i = 0; y < 180; y++) for (let x = 0; x < 320; x++, i++) { const c = b[i]; if (c !== h_RVAC) R.pset(x, y, c); } }

// mezcla dos colores: a = 0 deja c, a = 1 da d
function h_rMez(c, d, a) {
  const r = c & 255, g = (c >> 8) & 255, b = (c >> 16) & 255;
  return (0xff000000 | (Math.round(b + (((d >> 16) & 255) - b) * a) << 16) | (Math.round(g + (((d >> 8) & 255) - g) * a) << 8) | Math.round(r + ((d & 255) - r) * a)) >>> 0;
}

// tiñe un píxel hacia col (a = 0–1)
function h_rTi(R, x, y, col, a) { x = Math.round(x); y = Math.round(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, h_rMez(R.pget(x, y), col, a)); }

// un rectángulo con pset (respeta R.recorte, a diferencia de R.rect)
function h_rR(R, x0, y0, x1, y1, c) { for (let y = Math.round(y0); y <= Math.round(y1); y++) for (let x = Math.round(x0); x <= Math.round(x1); x++) R.pset(x, y, c); }

// el tramado ordenado 2×2 (umbral 0–1) para los degradados
const h_rBayer = (x, y) => [[0.125, 0.625], [0.875, 0.375]][y & 1][x & 1];

// el cielo de la mañana de Cantón (fijo): degradado tramado en cuatro tonos, dos cordilleras en la bruma (los montes
// Baiyun) y la pagoda de las flores, lejana y pálida
function h_rCieloFijo(R) {
  const P = h_RP, cs = [P.cielo0, P.cielo1, P.cielo2, P.bruma];
  for (let y = 0; y < 110; y++) { const u = Math.min(2.999, y / 26); for (let x = 0; x < 320; x++) { const k = Math.floor(u) + ((u % 1) > h_rBayer(x, y) ? 1 : 0); R.pset(x, y, cs[Math.min(3, k)]); } }
  for (let x = 0; x < 320; x++) {
    const y1 = Math.round(60 - 7 * Math.sin(x * 0.018 + 1) - 4 * Math.sin(x * 0.052 + 2) - h(x >> 2, 0, 5) * 1.5);
    for (let y = y1; y < 110; y++) R.pset(x, y, (y - y1 < 2 || (x + y) % 2) ? P.monte : P.bruma);
    const y2 = Math.round(70 - 5 * Math.sin(x * 0.03 + 4) - 3 * Math.sin(x * 0.09) - h(x >> 1, 1, 6) * 1.5);
    for (let y = y2; y < 110; y++) R.pset(x, y, y - y2 < 1 ? P.monte : (y + x * 3) % 7 === 0 ? P.monte : P.monteS);
  }
  // la pagoda: nueve pisos con sus aleros y el remate
  const px = 262;
  for (let k = 0; k < 9; k++) { const w = 6 - k * 0.45, y = 68 - k * 4; h_rR(R, px - w + 1, y - 3, px + w - 1, y, P.pagoda); h_rR(R, px - w - 1, y - 3, px + w + 1, y - 3, P.monteS); R.pset(px - w - 2, y - 4, P.monteS); R.pset(px + w + 2, y - 4, P.monteS); R.pset(px, y - 1, P.monte); }
  h_rR(R, px, 28, px, 32, P.pagoda);
}

// una nube de tres tonos (sombra abajo, cuerpo, luz arriba a la izquierda), de base plana
function h_rNube(R, cx, cy, w) {
  const P = h_RP, n = Math.max(2, Math.round(w / 7)), ps = [];
  for (let i = 0; i < n; i++) { const u = i / (n - 1), r = 2.5 + Math.sin(u * Math.PI) * w * 0.17 + h(i, w, 3) * 2; ps.push([cx - w / 2 + u * w, cy - r * 0.45, r]); }
  R.recorte([0, 0, 319, Math.round(cy + 2)]);
  for (const [x, y, r] of ps) R.disco(x + 1, y + 1.5, r, P.nubeS);
  for (const [x, y, r] of ps) R.disco(x - 0.5, y, r - 0.8, P.nube);
  for (const [x, y, r] of ps) R.disco(x - 1.5, y - 1.5, r * 0.5, P.nubeL);
  R.recorte(null);
}

// las nubes del cielo, a tres velocidades (las altas, pequeñas y lentas)
const h_RNUBES = [[18, 22, 1.2, 0.1], [30, 40, 2.2, 0.45], [44, 56, 3.4, 0.8], [26, 30, 1.8, 0.7], [50, 34, 3.0, 0.25]];

function h_rNubes(R, t) { for (const [y, w, v, f] of h_RNUBES) h_rNube(R, ((f * 430 + t * v) % 430 + 430) % 430 - 55, y, w); }

// una bandada pequeña que cruza (alas arriba y abajo)
function h_rPajaros(R, t, y0, n, col) {
  for (let k = 0; k < n; k++) { const x = Math.round(((k * 13 + t * (6 + k * 0.7)) % 380 + 380) % 380 - 30), y = Math.round(y0 + Math.sin(t * 0.8 + k * 1.7) * 2 + (k % 3) * 3), up = Math.sin(t * 8 + k * 2.1) > 0;
    R.pset(x, y, col); R.pset(x - 1, y - (up ? 1 : 0), col); R.pset(x + 1, y - (up ? 1 : 0), col); R.pset(x - 2, y - (up ? 2 : -1), col); R.pset(x + 2, y - (up ? 2 : -1), col); }
}

// una figura pequeña de fondo (unos 10 px): piernas que andan, túnica con su sombra, cabeza con su pelo (o sombrero);
// o.claro 0–1 la funde con la luz (contraluz); respeta R.recorte
function h_rFigurita(R, x, yS, fase, ropa, o = {}) {
  const K = C.k, cl = o.claro ?? 0, f = (c) => (cl ? h_rMez(c, h_RP.luz, cl) : c);
  x = Math.round(x); yS = Math.round(yS);
  const p = o.anda ? Math.floor(fase * 5) % 2 : 0, ropaS = f(h_rMez(ropa, K, 0.35)), piel = f(hex('#e0aa80')), pelo = f(hex('#1c1418')), d = o.dir ?? 1;
  h_rR(R, x - 1 - p, yS - 2, x - 1 - p, yS - 1, f(K)); h_rR(R, x + 1 - (p ? 0 : 0) + p, yS - 2, x + 1 + p, yS - 1, f(K));
  h_rR(R, x - 2, yS - 7, x + 2, yS - 3, f(ropa)); h_rR(R, x + (d > 0 ? -2 : 1), yS - 7, x + (d > 0 ? -1 : 2), yS - 3, ropaS); h_rR(R, x - 3, yS - 3, x + 3, yS - 3, ropaS);
  h_rR(R, x - 1, yS - 10, x + 1, yS - 8, piel); h_rR(R, x - 1, yS - 10, x + 1, yS - 10, pelo); R.pset(x - d, yS - 9, pelo);
  if (o.sombrero) { h_rR(R, x - 3, yS - 11, x + 3, yS - 11, f(o.sombrero)); h_rR(R, x - 1, yS - 12, x + 1, yS - 12, f(o.sombrero)); }
}

// un farol rojo de seda colgado de su cordón (ancla ax, ay; largo l) que se mece con t: el halo tramado de la vela que
// parpadea, el cuerpo con sus costillas y el brillo, los remates dorados y la borla; e = escala
function h_rFarol(R, ax, ay, l, t, k = 0, e = 1) {
  const P = h_RP, K = C.k, a = Math.sin(t * 1.1 + k * 1.9) * 0.06 + Math.sin(t * 2.3 + k) * 0.015, cx = ax + Math.sin(a) * l, cy = ay + l;
  const rx = 5 * e, ry = 6 * e, br = 0.85 + Math.sin(t * 7 + k * 3) * 0.08 + Math.sin(t * 13 + k) * 0.05;
  R.linea(ax, ay, cx, cy - ry - 1, K);
  for (let y = Math.floor(cy - ry * 2.3); y <= cy + ry * 2.3; y++) for (let x = Math.floor(cx - rx * 2.6); x <= cx + rx * 2.6; x++) { const d = ((x - cx) / (rx * 2.6)) ** 2 + ((y - cy) / (ry * 2.3)) ** 2; if (d < 1 && (x + y) % 2 === 0) h_rTi(R, x, y, P.farolNL, (1 - d) * 0.3 * br); }
  for (let y = Math.ceil(cy - ry); y <= cy + ry; y++) for (let x = Math.ceil(cx - rx - 1); x <= cx + rx + 1; x++) {
    const dx = (x + 0.5 - cx) / (rx + 0.6), dy = (y + 0.5 - cy) / (ry + 0.5), d = dx * dx + dy * dy; if (d > 1) continue;
    const rib = Math.abs(Math.sin(Math.asin(Math.max(-1, Math.min(1, dx / Math.sqrt(Math.max(0.05, 1 - dy * dy))))) * 3)) < 0.22;
    let c = d < 0.22 * br ? P.farolNL : d < 0.72 ? P.farolN : P.farolNS; if (rib && d > 0.15) c = h_rMez(c, P.farolNS, 0.6); if (dx < -0.35 && dy < -0.3 && d < 0.8) c = h_rMez(c, P.luzL, 0.35);
    R.pset(x, y, c);
  }
  h_rR(R, cx - 2 * e, cy - ry - 1, cx + 2 * e, cy - ry, P.oro); R.pset(cx - 2 * e, cy - ry - 1, P.oroL); h_rR(R, cx - 2 * e, cy + ry, cx + 2 * e, cy + ry + 1, P.oroS); h_rR(R, cx - 2 * e + 1, cy + ry, cx + 2 * e - 1, cy + ry, P.oro);
  const bo = Math.round(Math.sin(t * 1.7 + k) * 1); R.linea(cx, cy + ry + 2, cx + bo, cy + ry + 4 + 3 * e, P.farolNS); R.linea(cx + 1, cy + ry + 2, cx + 1 + bo, cy + ry + 3 + 3 * e, P.farolN);
  return [cx, cy];
}

// una columna lacada: fuste rojo con luz a la izquierda y sombra a la derecha, grietas de la laca, el capitel de oro y
// verde y la basa de piedra
function h_rColumna(R, x0, y0, x1, y1, o = {}) {
  const P = h_RP, K = C.k, base = o.base ?? P.laca, cl = o.claro ?? P.lacaL, sm = o.sombra ?? P.lacaS;
  R.rect(x0 - 1, y0, x1 + 1, y1, K);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const u = (x - x0) / Math.max(1, x1 - x0); let c = u < 0.2 ? cl : u > 0.7 ? sm : base; if (h(x, y >> 2, 31) > 0.93) c = h_rMez(c, K, 0.25); R.pset(x, y, c); }
  if (o.capitel !== false) { R.rect(x0 - 1, y0, x1 + 1, y0 + 1, P.oro); R.rect(x0 - 1, y0 + 2, x1 + 1, y0 + 3, P.viga); R.pset(x0, y0, P.oroL); }
  if (o.basa !== false) { R.rect(x0 - 2, y1 - 3, x1 + 2, y1, P.piedra); R.rect(x0 - 2, y1 - 3, x1 + 2, y1 - 3, P.piedraL); R.rect(x1, y1 - 2, x1 + 2, y1, P.piedraS); }
}

// celosía de madera (rejilla de cuadros con aspas) sobre un fondo: dentro oscuro o luz
function h_rCelosia(R, x0, y0, x1, y1, fondo, marco, listón) {
  R.rect(x0 - 1, y0 - 1, x1 + 1, y1 + 1, marco);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const a = (x - x0) % 5, b = (y - y0) % 5, dg = (x - x0 + y - y0) % 10 === 0 || (x - x0 - (y - y0) + 100) % 10 === 0; R.pset(x, y, a === 0 || b === 0 ? listón : dg && a && b ? h_rMez(listón, fondo, 0.4) : fondo); }
}

// un león de piedra sentado sobre su pedestal (cx, yb = suelo del pedestal; d = hacia dónde mira; bola: el macho)
function h_rLeon(R, cx, yb, d, bola) {
  const P = h_RP, K = C.k, piedra = (x, y) => { const n = h(x, y, 17); const l = (x - cx) * -0.06 + (yb - y) * 0.02; return n + l > 0.85 ? P.piedraL : n + l < 0.25 ? P.piedraS : P.piedra; };
  // pedestal: zócalo, dado con su panel tallado y la tapa
  R.rect(cx - 12, yb - 3, cx + 12, yb, K); R.rect(cx - 11, yb - 3, cx + 11, yb - 1, P.piedraS); R.rect(cx - 11, yb - 3, cx + 11, yb - 3, P.piedra);
  R.rect(cx - 10, yb - 13, cx + 10, yb - 4, K); R.poligono([[cx - 9, yb - 12], [cx + 10, yb - 12], [cx + 10, yb - 4], [cx - 9, yb - 4]], piedra);
  R.rect(cx - 7, yb - 10, cx + 7, yb - 6, P.piedraS); R.rect(cx - 6, yb - 9, cx + 6, yb - 7, P.piedra); for (let i = -5; i <= 5; i += 3) R.pset(cx + i, yb - 8, P.piedraD); R.rect(cx + 8, yb - 12, cx + 9, yb - 4, P.piedraS);
  R.rect(cx - 11, yb - 15, cx + 11, yb - 13, K); R.rect(cx - 10, yb - 15, cx + 10, yb - 14, P.piedraL);
  const y0 = yb - 15;
  // el cuerpo sentado: anca, pecho y patas delanteras
  R.disco(cx - 4 * d, y0 - 5, 6, K); R.disco(cx - 4 * d, y0 - 5, 5, piedra);
  R.poligono([[cx - 6, y0], [cx + 6, y0], [cx + 5 + d, y0 - 13], [cx - 4 + d, y0 - 13]].map(([x, y]) => [x, y]), K);
  R.poligono([[cx - 5, y0 - 1], [cx + 5, y0 - 1], [cx + 4 + d, y0 - 12], [cx - 3 + d, y0 - 12]], piedra);
  R.rect(cx + 2 * d - 1, y0 - 8, cx + 2 * d + 1, y0 - 1, P.piedraL); R.rect(cx + 2 * d + (d > 0 ? 2 : -2), y0 - 8, cx + 2 * d + (d > 0 ? 2 : -2), y0 - 1, P.piedraS);
  // la cabeza con la melena de rizos, los ojos saltones y la boca
  const hx = cx + 3 * d, hy = y0 - 17;
  R.disco(hx, hy, 6.5, K); R.disco(hx, hy, 5.8, piedra);
  for (let k = 0; k < 9; k++) { const a = Math.PI * (0.15 + k * 0.2) * -1 + (d < 0 ? 0 : 0), rx = hx + Math.cos(a + Math.PI / 2 * 0) * 5.5 * -d * 0.3 + Math.cos(Math.PI * k / 8) * 5 * -d, ry = hy - Math.sin(Math.PI * k / 8) * 5 + 1; R.disco(rx, ry, 1.6, P.piedraS); R.pset(Math.round(rx), Math.round(ry) - 1, P.piedraL); }
  R.rect(hx + d, hy - 2, hx + 3 * d, hy + 3, P.piedraL); R.pset(hx + 2 * d, hy - 1, K); R.pset(hx + 4 * d, hy - 1, K); R.pset(hx + 3 * d, hy - 2, P.blanco ?? P.luzL);
  R.rect(Math.min(hx + 2 * d, hx + 5 * d), hy + 2, Math.max(hx + 2 * d, hx + 5 * d), hy + 2, P.piedraD); R.pset(hx + 5 * d, hy, P.piedraD);
  if (bola) { R.disco(cx + 6 * d, y0 - 3, 3, K); R.disco(cx + 6 * d, y0 - 3, 2.3, (x, y) => (x + y < cx + 6 * d + y0 - 4 ? P.piedraL : P.piedra)); R.pset(cx + 6 * d, y0 - 3, P.piedraS); R.rect(cx + 4 * d, y0 - 7, cx + 7 * d, y0 - 6, P.piedraL); }
  else { R.disco(cx + 6 * d, y0 - 3, 2.6, K); R.disco(cx + 6 * d, y0 - 3, 2, P.piedra); R.pset(cx + 6 * d + d, y0 - 4, K); R.rect(cx + 4 * d, y0 - 7, cx + 7 * d, y0 - 6, P.piedraL); }
  // la sombra en la cara de sombra
  R.rect(cx + (d > 0 ? -5 : 4), y0 - 11, cx + (d > 0 ? -4 : 5), y0 - 2, P.piedraS);
}

// un incensario de bronce de tres patas y dos asas (base en x, yS; e = escala) y su humo que sube y se deshace; n hilos
function h_rIncensario(R, x, yS, t, e = 1, n = 2) {
  const P = h_RP, K = C.k, w = Math.round(9 * e), hh = Math.round(10 * e), top = yS - Math.round(5 * e) - hh;
  for (let i = -w - 2; i <= w + 2; i++) if ((i + yS) % 2 === 0) h_rTi(R, x + i, yS + 1, K, 0.35);
  for (const dx of [-w + 2, 0, w - 2]) { R.rect(x + dx - 1, yS - Math.round(5 * e), x + dx + 1, yS, K); R.pset(x + dx, yS - Math.round(5 * e) + 1, P.bronceL); }
  R.disco(x, top + hh * 0.55, w, K); R.disco(x, top + hh * 0.55, w - 1, (px, py) => { const u = (px - x) / w; const n2 = h(px, py, 41); return n2 > 0.92 ? P.verdin : u < -0.35 ? P.bronceL : u > 0.4 ? P.bronceS : P.bronce; });
  R.rect(x - w - 1, top, x + w + 1, top + 2, K); R.rect(x - w, top + 1, x + w, top + 1, P.bronceL); R.rect(x - w + 1, top + 2, x + w - 1, top + 2, P.bronceS);
  for (const s of [-1, 1]) { R.rect(x + s * (w - 2), top - Math.round(4 * e), x + s * (w - 1), top, K); R.rect(x + s * (w - 5), top - Math.round(4 * e), x + s * (w - 1), top - Math.round(4 * e), K); R.pset(x + s * (w - 2), top - Math.round(3 * e), P.bronceL); }
  for (let i = -w + 3; i <= w - 3; i += 3) R.pset(x + i, top + Math.round(hh * 0.55), P.bronceS);
  // las ascuas y el humo
  R.pset(x - 1, top, P.farolNL); R.pset(x + 2, top, Math.sin(t * 9) > 0 ? P.farolN : P.farolNS);
  for (let k = 0; k < 10 * n; k++) { const u = ((t * 0.32 + k / (10 * n)) % 1), y = top - 2 - u * 40 * e, hilo = k % n, x0 = x + (hilo - (n - 1) / 2) * 3;
    const xx = x0 + Math.sin(u * 7 + t * 1.3 + hilo * 2) * (1 + u * 5) + u * 6; if (y < 0) continue;
    const c = u < 0.4 ? hex('#e8e4dc') : hex('#cfc8c0'); h_rTi(R, xx, y, c, 0.8 - u * 0.7); if (u > 0.25) h_rTi(R, xx + 1, y, c, 0.5 - u * 0.45); }
}

// una hoja de puerta que gira hacia dentro sobre su gozne (xh; W ancho con signo hacia el centro; yT–yB su alto), vista
// en perspectiva (centro cx, cy; focal f; th el ángulo, 0 cerrada): la laca con su veta, el canto oscuro, las filas de
// clavos dorados con su brillo y la aldaba de león con su anilla; e = tamaño de los clavos (1 o 2)
function h_rHoja(R, xh, W, yT, yB, cx, cy, f, th, filas, cols, e = 1) {
  const P = h_RP, K = C.k, Z = Math.abs(W) * Math.sin(th), s = f / (f - Z), xf = cx + ((xh - cx) + W * Math.cos(th)) * s, tf = cy + (yT - cy) * s, bf = cy + (yB - cy) * s;
  const osc = Math.sin(th) * 0.5, base = h_rMez(P.laca, K, osc), sombra = h_rMez(P.lacaS, K, osc * 0.8), claro = h_rMez(P.lacaL, K, osc);
  const ed = (u) => [yT + (tf - yT) * u, yB + (bf - yB) * u];
  if (Math.abs(xf - xh) < 1) { R.linea(xh, yT, xh, yB, K); return; }
  R.poligono([[xh, yT], [xf, tf], [xf, bf], [xh, yB]], (x, y) => {
    const u = (x + 0.5 - xh) / (xf - xh), [a, b] = ed(u), v = (y - a) / (b - a), n = h(x >> 1, y, 7);
    if (u > 0.93 || v < 0.03 || v > 0.97) return sombra; if (u < 0.05) return claro;
    return n > 0.9 ? claro : n < 0.1 ? sombra : base;
  });
  R.linea(xh, yT, xf, tf, K); R.linea(xf, tf, xf, bf, K); R.linea(xh, yB, xf, bf, K);
  const cosa = Math.abs(Math.cos(th));
  for (let j = 0; j < filas; j++) for (let i = 0; i < cols; i++) {
    const u = (i + 0.5) / cols * 0.8 + 0.06, v = (j + 0.5) / filas * 0.86 + 0.07, x = Math.round(xh + (xf - xh) * u), [a, b] = ed(u), y = Math.round(a + (b - a) * v);
    if (e > 1 && cosa > 0.3) { R.pset(x, y, P.oroS); R.pset(x + 1, y, P.oro); R.pset(x, y - 1, P.oro); R.pset(x + 1, y - 1, P.oroL); R.pset(x + 1, y + 1, h_rMez(base, K, 0.4)); }
    else { R.pset(x, y, cosa > 0.3 ? P.oro : P.oroS); if (cosa > 0.5) R.pset(x, y - 1, P.oroL); }
  }
  // la aldaba: la cara de león dorada y la anilla, junto al canto libre
  const u = 0.82, x = xh + (xf - xh) * u, [a, b] = ed(u), y = a + (b - a) * 0.52, r = Math.max(1.5, 2.6 * e * (0.4 + cosa * 0.6));
  R.disco(x, y, r + 0.8, K); R.disco(x, y, r, (px, py) => (px + py < x + y - 1 ? P.oroL : P.oro)); R.pset(Math.round(x), Math.round(y), P.oroS);
  const ar = r * 1.1; for (let k = 0; k < 10; k++) { const an = Math.PI * 0.15 + k / 9 * Math.PI * 0.7; R.pset(Math.round(x + Math.cos(an) * ar * cosa), Math.round(y + r * 0.6 + Math.sin(an) * ar), P.oroS); }
  return [xf, tf, bf];
}

// la calle a contraluz que se ve por el hueco [x0, y0, x1, y1] de la puerta: cielo quemado de luz con nubes pálidas,
// copas de árboles, el muro pantalla de enfrente con su tejadillo, el empedrado y la gente que pasa (respeta el hueco)
function h_rCalle(R, t, [x0, y0, x1, y1]) {
  const P = h_RP, H = y1 - y0, W = x1 - x0, s = W / 128, q = (c, a = 0.55) => h_rMez(c, P.luz, a);
  R.recorte([x0, y0, x1, y1]);
  for (let y = y0; y <= y1; y++) { const u = (y - y0) / H; for (let x = x0; x <= x1; x++) R.pset(x, y, u < 0.45 * h_rBayer(x, y) + 0.12 ? P.luzL : P.luz); }
  for (let k = 0; k < 3; k++) { const cx = x0 + (((k * 61 + t * (2 + k)) % (W + 60)) + W + 60) % (W + 60) - 30, cy = y0 + H * (0.08 + k * 0.07); R.disco(cx, cy, 4 * s + k, q(P.nube, 0.3)); R.disco(cx + 5 * s, cy + 1, 3 * s + 1, q(P.nube, 0.3)); }
  const gy = Math.round(y1 - H * 0.12), wt = Math.round(y0 + H * 0.44);
  // los tejados de las casas de enfrente, pálidos en la luz, con su cumbrera y sus esquinas levantadas
  for (const [f, w, hh] of [[0.12, 0.3, 16], [0.55, 0.36, 22], [0.92, 0.26, 13]]) { const cx = x0 + W * f, a = W * w / 2, yb = wt - 2 * s, yt = yb - hh * s;
    R.poligono([[cx - a * 0.7, yt], [cx + a * 0.7, yt], [cx + a, yb], [cx - a, yb]], (x, y) => q((x % 3 === 0 ? P.tejaS : P.teja), 0.55)); R.linea(cx - a * 0.75, yt, cx + a * 0.75, yt, q(P.tejaD, 0.5)); R.pset(cx - a, yb - 2 * s, q(P.tejaS, 0.5)); R.pset(cx + a, yb - 2 * s, q(P.tejaS, 0.5)); }
  h_rPajaros(R, t * 0.8, y0 + H * 0.15, 3, q(P.tejaS, 0.45));
  // los árboles de detrás del muro, con las hojas que se mueven
  for (let k = 0; k < 7; k++) { const cx = x0 + W * (k / 6) + Math.sin(k * 3) * 6 * s, cy = wt - 3 * s - h(k, 2, 9) * 6 * s, r = (6 + h(k, 3, 9) * 5) * s, sw = Math.sin(t * 1.3 + k) * 0.8;
    R.disco(cx + sw, cy, r, q(P.hojaS, 0.62)); R.disco(cx - r * 0.3 + sw, cy - r * 0.3, r * 0.6, q(P.hoja, 0.6)); }
  // el muro pantalla: ladrillo gris con sus juntas, el tejadillo y el medallón del centro
  for (let y = wt; y < gy; y++) for (let x = x0; x <= x1; x++) { const fila = Math.floor((y - wt) / (2 * s + 1)), jun = (y - wt) % Math.round(2 * s + 1) === 0 || (x + fila * 3 * s) % Math.round(6 * s + 2) === 0; R.pset(x, y, q(jun ? P.ladrS : (h(x >> 1, fila, 5) > 0.8 ? P.muroS : P.ladr), 0.45)); }
  h_rR(R, x0, wt - Math.round(3 * s), x1, wt, q(P.tejaS, 0.5)); for (let x = x0; x <= x1; x += 2) R.pset(x, wt - Math.round(3 * s), q(P.tejaL, 0.5));
  R.disco(x0 + W / 2, (wt + gy) / 2, 8 * s, q(P.ladrS, 0.4)); R.disco(x0 + W / 2, (wt + gy) / 2, 6 * s, q(P.muro, 0.45)); for (let k = 0; k < 6; k++) { const an = k / 6 * Math.PI * 2; R.pset(x0 + W / 2 + Math.cos(an) * 3.5 * s, (wt + gy) / 2 + Math.sin(an) * 3.5 * s, q(P.laca, 0.45)); } R.pset(x0 + W / 2, (wt + gy) / 2, q(P.oro, 0.4));
  for (let x = x0; x <= x1; x++) R.pset(x, wt + 1, q(P.ladrS, 0.3));
  // los farolillos colgados del alero del muro, que se mecen
  for (const f of [0.18, 0.82]) { const cx = x0 + W * f + Math.sin(t * 1.2 + f * 9) * s, cy = wt + 7 * s; R.linea(x0 + W * f, wt, cx, cy - 3 * s, q(P.tejaS, 0.4)); R.disco(cx, cy, 3 * s, q(P.farolN, 0.35)); R.disco(cx - s, cy - s, 1.2 * s, q(P.farolNL, 0.3)); }
  for (let y = gy; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, (x + y * 3) % 9 === 0 ? q(P.piedraS, 0.5) : q(P.piedraL, 0.55));
  // la gente que pasa: dos paseantes, una vendedora con su sombrero y un porteador con la pértiga y dos cestos
  const pas = [[0.05, 9, hex('#4a6a8a'), 1], [0.5, -7, hex('#8a5a3a'), -1], [0.8, 6, hex('#6a7a4a'), 1], [0.65, -4, hex('#7a3a5a'), -1], [0.3, 11, hex('#3a5a6a'), 1]];
  for (const [f, v, ropa, d] of pas) { const x = x0 + ((((f * (W + 40) + t * v * s) % (W + 40)) + W + 40) % (W + 40)) - 20; h_rFigurita(R, x, gy + 2, t + f * 3, ropa, { anda: true, dir: d, claro: 0.45, sombrero: f > 0.7 ? hex('#c8a868') : null }); }
  { const x = x0 + ((((0.3 * (W + 50) - t * 5 * s) % (W + 50)) + W + 50) % (W + 50)) - 25, yb = gy + 3; h_rFigurita(R, x, yb, t, hex('#5a5a6a'), { anda: true, dir: -1, claro: 0.45, sombrero: hex('#c8a868') });
    R.linea(x - 8, yb - 9, x + 8, yb - 9, q(P.madera, 0.4)); for (const dx of [-8, 8]) { R.linea(x + dx, yb - 9, x + dx, yb - 6, q(P.madera, 0.4)); h_rR(R, x + dx - 2, yb - 5, x + dx + 2, yb - 3, q(hex('#a8864a'), 0.45)); } }
  R.recorte(null);
}

// el pabellón de la puerta, las galerías, el árbol, la plataforma, los leones, el enlosado y la tinaja (fijo, con el
// cielo transparente)
function h_rPatioFijo(R) {
  const P = h_RP, K = C.k, { rect, pset, linea, poligono, disco } = R;
  // el enlosado del patio en perspectiva (fuga en 160, 58): filas que se ensanchan, juntas al tresbolillo, el camino
  // central de losas grandes, musgo en las juntas, la sombra del pabellón y la de las galerías
  for (let y = 120; y < 180; y++) { const d = y - 58, z = 1500 / d, fila = Math.floor(z / 2.4), fila2 = Math.floor(1500 / (d + 1) / 2.4);
    for (let x = 0; x < 320; x++) { const X = (x - 160) * z / 40, X2 = (x + 1 - 160) * z / 40, off = (fila % 2) * 5, cam = Math.abs(X) < 9;
      const ancho = cam ? 9 : 10, o2 = cam ? 0 : off, col = Math.floor((X + o2 + (cam ? 9 : 0)) / ancho), col2 = Math.floor((X2 + o2 + (cam ? 9 : 0)) / ancho);
      let c; const junta = fila !== fila2 || col !== col2 || (Math.abs(X) < 9) !== (Math.abs(X2) < 9);
      if (junta) c = h(col, fila, 3) > 0.8 && h(x, y, 4) > 0.5 ? P.musgo : P.piedraS;
      else { const tono = h(col, fila, 2), n = h(x, y, 1); c = cam ? (tono > 0.6 ? P.losaL : P.piedraL) : tono > 0.75 ? P.piedraL : tono < 0.2 ? h_rMez(P.piedra, P.piedraS, 0.4) : P.piedra; if (n > 0.94) c = P.piedraS; else if (n < 0.012) c = P.losaL; }
      if (y < 150 && y > 139 && x > 60 && x < 260) c = h_rMez(c, P.piedraD, 0.28 * (1 - (y - 140) / 10));
      const lat = x < 40 ? (40 - x) / 40 : x > 280 ? (x - 280) / 40 : 0; if (lat > 0 && (x + y) % 2 === 0) c = h_rMez(c, P.piedraD, lat * 0.35);
      pset(x, y, c); } }
  // el baniano detrás del muro de la izquierda (el tronco con raíces aéreas y la copa en racimos de tres verdes)
  rect(26, 60, 34, 100, P.troncoS); rect(27, 60, 30, 100, P.tronco); for (let k = 0; k < 6; k++) linea(14 + k * 9, 48 + (k % 2) * 4, 16 + k * 9, 92, P.troncoS);
  const copa = (x, y) => { const n = h(x >> 1, y >> 1, 11), m = h(x, y, 12), l = (40 - x) * 0.004 + (60 - y) * 0.01; return n + l > 0.95 ? P.hojaL : n + l < 0.35 ? P.hojaS : m > 0.85 ? P.hojaS : P.hoja; };
  for (const [cx, cy, r] of [[10, 52, 14], [30, 40, 15], [52, 48, 13], [70, 62, 9], [20, 66, 12], [44, 62, 12], [2, 72, 10], [62, 38, 9]]) { disco(cx + 1, cy + 2, r, P.hojaS); disco(cx, cy, r - 0.5, copa); }
  // las galerías laterales (izquierda y derecha) vistas en escorzo: muro de cal con celosías, columnas que se acercan,
  // el tejado de teja con su alero, y la plataforma de piedra
  for (const s of [-1, 1]) { const X = (u) => (s < 0 ? u : 319 - u);
    poligono([[X(0), 86], [X(66), 76], [X(66), 136], [X(0), 150]], (x, y) => { const n = h(x, y >> 1, 21); return n > 0.93 ? P.muroS : (x + y) % 11 === 0 ? h_rMez(P.muro, P.muroS, 0.5) : P.muro; });
    for (const [u0, u1] of [[6, 22], [36, 52]]) { const ya = 92 - u0 * 0.15, yb = 122 + u0 * 0.1; h_rCelosia(R, Math.min(X(u0), X(u1)), Math.round(ya), Math.max(X(u0), X(u1)), Math.round(yb), hex('#2a1a14'), P.lacaD, P.laca); }
    poligono([[X(0), 140], [X(66), 128], [X(66), 140], [X(0), 156]], P.piedra); linea(X(0), 140, X(66), 128, P.piedraL); linea(X(0), 141, X(66), 129, P.piedraL); linea(X(0), 156, X(66), 140, P.piedraS);
    for (let k = 0; k < 4; k++) { const u = 8 + k * 16; linea(X(u), 140 - u * 0.18 + 1, X(u), 156 - u * 0.24 - 1, P.piedraS); }
    // columnas: x en la imagen, alto y su basa (las de cerca, mayores)
    for (const [u, w, ya, yb] of [[60, 4, 78, 131], [32, 5, 76, 138], [4, 6, 74, 145]]) h_rColumna(R, Math.min(X(u), X(u + w)), ya, Math.max(X(u), X(u + w)), yb);
    // el tejado: faldón de teja con sus canales, el alero con las tejas de remate y la viga roja de debajo
    poligono([[X(0), 52], [X(68), 58], [X(68), 72], [X(0), 82]], (x, y) => { const u = s < 0 ? x : 319 - x, e = (u * 0.95 + y * 0.4) % 4; return e < 1 ? P.tejaS : e < 2.4 ? P.teja : P.tejaL; });
    for (let u = 0; u < 68; u += 3) { const y = Math.round(82 - u * 10 / 68); disco(X(u), y, 1.4, P.tejaS); pset(X(u), y - 1, P.tejaL); }
    linea(X(0), 52, X(68), 58, P.tejaD); linea(X(0), 53, X(68), 59, P.tejaL);
    poligono([[X(0), 83], [X(68), 73], [X(68), 76], [X(0), 87]], P.lacaS); linea(X(0), 84, X(68), 74, P.oroS); }
  // el pabellón de la puerta: cumbrera, faldón, aleros que se levantan en las esquinas
  poligono([[96, 38], [224, 38], [252, 62], [68, 62]], (x, y) => { const sl = (x - 160) * (1 - (y - 38) / 60) * 0, e = (x + Math.round((x - 160) * (y - 38) / 120)) % 4; let c = e === 0 ? P.tejaS : e === 1 ? P.tejaL : P.teja; if ((y - 38) % 5 === 0 && e !== 1) c = P.tejaS; if (h(x, y, 33) > 0.96) c = P.musgo; return c; });
  linea(96, 38, 68, 62, P.tejaD); linea(97, 38, 70, 62, P.tejaL); linea(224, 38, 252, 62, P.tejaD); linea(223, 38, 250, 62, P.tejaL);
  for (const s of [-1, 1]) { const X = (u) => 160 + s * u; poligono([[X(92), 62], [X(102), 52], [X(100), 56], [X(90), 64]], P.tejaS); linea(X(92), 62, X(102), 52, P.tejaL); rect(Math.min(X(101), X(103)), 50, Math.max(X(101), X(103)), 52, P.tejaD); pset(X(102), 49, P.tejaL); }
  for (let x = 70; x <= 250; x += 3) { disco(x, 63, 1.5, P.tejaS); pset(x, 62, P.tejaL); pset(x + 1, 64, P.tejaD); }
  rect(94, 32, 226, 38, K); rect(95, 33, 225, 37, P.tejaS); rect(95, 33, 225, 33, P.tejaL); for (let x = 98; x < 224; x += 6) pset(x, 35, P.tejaD);
  for (const s of [-1, 1]) { const X = (u) => 160 + s * u; poligono([[X(64), 38], [X(66), 26], [X(70), 24], [X(72), 30], [X(68), 32], [X(68), 38]], P.tejaS); linea(X(66), 26, X(70), 24, P.tejaL); pset(X(69), 28, P.tejaD); pset(X(68), 26, P.tejaD); }
  disco(160, 28, 3.5, K); disco(160, 28, 2.6, (x, y) => (x + y < 186 ? P.oroL : P.oro)); for (const s of [-1, 1]) { linea(160 + s * 3, 30, 160 + s * 7, 31, P.oroS); }
  // bajo el alero: la sombra, las ménsulas y la gran viga pintada con sus medallones
  rect(70, 65, 250, 68, P.tejaD); for (let x = 74; x < 248; x += 8) { rect(x, 65, x + 4, 68, P.viga); rect(x, 65, x + 4, 65, P.vigaL); pset(x + 2, 67, P.oro); }
  rect(70, 69, 250, 76, K); rect(71, 69, 249, 75, P.vigaA); rect(71, 69, 249, 69, P.vigaAL);
  for (let x = 74; x < 248; x += 20) { poligono([[x, 72], [x + 5, 70], [x + 10, 72], [x + 5, 74]], P.oro); pset(x + 5, 72, P.viga); rect(x + 12, 70, x + 13, 74, P.viga); rect(x + 15, 70, x + 15, 74, P.vigaL); }
  rect(71, 76, 249, 77, P.laca); rect(71, 77, 249, 77, P.lacaS);
  // la tablilla sobre la puerta (sin letras: marco de oro, campo azul y volutas de nube)
  rect(140, 63, 180, 79, K); rect(141, 64, 179, 78, P.oro); rect(141, 64, 179, 64, P.oroL); rect(143, 66, 177, 76, hex('#1e2a5a'));
  // cadena de rombos en espejo y una perla en el centro (los anillos con punto se leían como letras «Ð · Ð»)
  { const oro = hex('#d8a840'), oroL = hex('#ffe08a'), oroS = hex('#8a6420'), azS = hex('#141c40');
    for (let yy = 67; yy <= 75; yy++) for (let xx = 144; xx <= 176; xx++) if ((xx * 3 + yy * 5) % 11 === 0) pset(xx, yy, hex('#2a3a72'));
    rect(144, 67, 176, 67, oroS); rect(144, 75, 176, 75, oroS); rect(144, 67, 144, 75, oroS); rect(176, 67, 176, 75, oroS);
    rect(146, 71, 174, 71, oroS);
    for (const dx of [7, 13]) for (const s of [-1, 1]) { const cx = 160 + s * dx;
      poligono([[cx, 69], [cx + 2, 71], [cx, 73], [cx - 2, 71]], oro); pset(cx, 69, oroL); pset(cx - 1, 70, oroL); pset(cx, 71, azS); }
    for (const s of [-1, 1]) for (const dx of [4, 10, 16]) { pset(160 + s * dx, 69, oroS); pset(160 + s * dx, 73, oroS); }
    poligono([[160, 67], [164, 71], [160, 75], [156, 71]], hex('#0a0608')); poligono([[160, 68], [163, 71], [160, 74], [157, 71]], oro);
    pset(160, 69, oroL); pset(159, 70, oroL); pset(161, 73, oroS); pset(162, 72, oroS); }
  // la fachada: muros de cal de los extremos, celosías y zócalo rojo entre columnas, el marco de la puerta
  rect(66, 78, 254, 128, P.lacaS);
  for (const [a, b] of [[80, 106], [214, 240]]) { h_rCelosia(R, a + 2, 82, b - 2, 106, hex('#2a1a14'), P.lacaD, P.laca); rect(a, 108, b, 128, P.laca); rect(a + 3, 111, b - 3, 125, P.lacaS); rect(a + 4, 112, b - 4, 124, P.laca); rect(a + 4, 112, b - 4, 112, P.lacaL); rect(a, 108, b, 108, P.oroS); }
  for (const [a, b] of [[66, 74], [246, 254]]) for (let y = 78; y < 128; y++) for (let x = a; x <= b; x++) pset(x, y, (y % 4 === 0 || (x + Math.floor(y / 4) * 3) % 6 === 0) ? P.ladrS : P.ladr);
  rect(112, 78, 208, 128, P.laca); for (let y = 80; y < 128; y += 3) for (let x = 113; x < 208; x++) if (h(x, y, 37) > 0.9) pset(x, y, P.lacaS);
  rect(122, 78, 198, 128, K); rect(123, 78, 197, 128, P.lacaD); rect(124, 79, 196, 80, P.lacaL);
  for (const px of [148, 172]) { poligono([[px - 3, 79], [px, 77], [px + 3, 79], [px + 3, 81], [px, 83], [px - 3, 81]], P.oro); pset(px, 79, P.oroL); pset(px + 1, 81, P.oroS); }
  rect(130, 82, 190, 127, hex('#1a0e0a'));
  for (const x0 of [74, 106, 208, 240]) h_rColumna(R, x0, 78, x0 + 6, 128);
  // la plataforma con su borde, los sillares y los tres escalones con su sombra; el umbral alto de la puerta
  rect(62, 128, 258, 140, P.piedra); rect(62, 128, 258, 129, P.piedraL); for (let y = 131; y < 140; y += 4) rect(62, y, 258, y, P.piedraS); for (let y = 0; y < 3; y++) for (let x = 62 + (y % 2) * 8; x < 258; x += 16) rect(x, 130 + y * 4, x, 133 + y * 4, P.piedraS);
  for (let s = 0; s < 3; s++) { const a = 126 - s * 3, b = 194 + s * 3, y = 129 + s * 4; rect(a, y, b, y + 1, P.losaL); rect(a, y + 2, b, y + 3, P.piedraS); rect(a, y, a, y + 3, P.piedraS); }
  for (const x of [120, 196]) { rect(x, 124, x + 4, 140, K); rect(x + 1, 125, x + 3, 140, P.piedra); rect(x + 1, 125, x + 3, 125, P.piedraL); }
  rect(128, 124, 192, 128, K); rect(129, 125, 191, 127, P.lacaS); rect(129, 125, 191, 125, P.lacaL);
  // los leones (el macho con la bola a la izquierda; la hembra con el cachorro a la derecha)
  h_rLeon(R, 106, 146, 1, true); h_rLeon(R, 214, 146, -1, false);
  // la tinaja de bronce contra incendios, a la derecha, con sus asas de argolla
  { const x = 292, yS = 164, w = 15; for (let i = -w - 3; i <= w + 3; i++) if ((i + yS) % 2) h_rTi(R, x + i, yS + 1, K, 0.35);
    rect(x - 10, yS - 2, x + 10, yS, K); rect(x - 9, yS - 2, x + 9, yS - 1, P.bronceS);
    disco(x, yS - 14, w, K); disco(x, yS - 14, w - 1, (px, py) => { const u = (px - x) / w, n = h(px, py, 43); return py < yS - 24 ? K : n > 0.9 ? P.verdin : u < -0.4 ? P.bronceL : u > 0.45 ? P.bronceS : P.bronce; });
    rect(x - w - 1, yS - 26, x + w + 1, yS - 24, K); rect(x - w, yS - 25, x + w, yS - 25, P.bronceL); rect(x - w + 2, yS - 24, x + w - 2, yS - 24, hex('#2a4a4a'));
    for (const s of [-1, 1]) { R.anillo(x + s * (w - 3), yS - 15, 2.4, P.bronceS); pset(x + s * (w - 3), yS - 17, P.bronceL); }
    for (let i = -w + 2; i < w - 1; i += 2) pset(x + i, yS - 9, P.bronceS); }
}

// el patio del yamen (cámara general): ver la cabecera de residencia
function h_rPatio(R, t, o) {
  const P = h_RP, K = C.k, abre = Math.max(0, Math.min(1, o.abre ?? 0)), th = abre * 1.62;
  R.copiar(h_rFijo(R, 'rCielo', () => h_rCieloFijo(R)));
  h_rNubes(R, t); h_rPajaros(R, t, 50, 4, hex('#3a4458'));
  h_rPoner(R, h_rFijo(R, 'rPatio', () => h_rPatioFijo(R), true));
  // el viento en el baniano: racimos claros que tiemblan y una hoja que cae
  for (let k = 0; k < 14; k++) { const x = Math.round(4 + h(k, 1, 51) * 68 + Math.sin(t * 2 + k) * 1), y = Math.round(30 + h(k, 2, 51) * 40); if (Math.sin(t * 3 + k * 1.3) > 0.2) { R.pset(x, y, P.hojaL); R.pset(x + 1, y, P.hojaL); } }
  { const u = (t * 0.18) % 1, x = 60 + u * 30 + Math.sin(t * 3) * 3, y = 60 + u * 80; if (y < 140) R.pset(x, y, Math.sin(t * 6) > 0 ? P.hojaL : P.hoja); }
  // las palomas de la cumbrera: una picotea, otra se asoma
  for (const [x, k] of [[122, 0], [196, 1]]) { const pk = Math.sin(t * 2.2 + k * 2) > 0.6 ? 1 : 0; R.rect(x - 2, 29, x + 2, 31, hex('#8a8e98')); R.rect(x - 1, 29, x + 1, 29, hex('#b0b4bc')); R.pset(x + 2 + pk * (k ? -1 : 0), 28 + pk, hex('#6a6e78')); R.pset(x + 3 - (k ? 6 : 0), 28 + pk, K); R.pset(x - 3 + (k ? 6 : 0), 30, hex('#5a5e68')); }
  // el hueco: la calle a contraluz cuando se abre, el umbral y las hojas
  if (abre > 0) h_rCalle(R, t, [130, 82, 190, 123]);
  R.rect(128, 124, 192, 128, K); R.rect(129, 125, 191, 127, P.lacaS); R.rect(129, 125, 191, 125, abre > 0 ? P.luz : P.lacaL);
  h_rHoja(R, 130, 30, 82, 124, 160, 106, 200, th, 6, 4); h_rHoja(R, 190, -30, 82, 124, 160, 106, 200, th, 6, 4);
  if (abre > 0) {
    // el resplandor alrededor del marco y el haz de luz que baja por los escalones y se abre sobre las losas
    for (let y = 76; y < 130; y++) for (let x = 120; x <= 200; x++) { if (x >= 130 && x <= 190 && y >= 82 && y <= 123) continue; const dx = Math.max(130 - x, x - 190, 0), dy = Math.max(82 - y, y - 123, 0), d = Math.hypot(dx, dy); if (d < 8 && (x + y) % 2 === 0) h_rTi(R, x, y, P.luzL, (1 - d / 8) * 0.45 * abre); }
    for (let y = 128; y < 180; y++) { const e = (y - 128) * 0.62 * abre, a = Math.round(130 - e), b = Math.round(190 + e), f = 0.34 * abre * (1 - (y - 128) / 70);
      for (let x = a; x <= b; x++) { const borde = Math.min(x - a, b - x); if (borde < 3 && (x + y) % 2) continue; h_rTi(R, x, y, P.luzL, f); } }
    for (let k = 0; k < 16; k++) { const u = (h(k, 1, 61) + t * 0.05 * (1 + h(k, 2, 61))) % 1, y = 90 + u * 80, x = 160 + (h(k, 3, 61) - 0.5) * (60 + u * 60) + Math.sin(t + k) * 2; if (Math.sin(t * 1.7 + k * 2) > -0.3) h_rTi(R, x, y, P.luzL, 0.7 * abre); }
  }
  // los faroles: dos bajo el alero del pabellón y uno en cada galería
  h_rFarol(R, 116, 68, 13, t, 0, 1); h_rFarol(R, 204, 68, 13, t, 1, 1); h_rFarol(R, 46, 79, 9, t, 2, 0.8); h_rFarol(R, 273, 79, 9, t, 3, 0.8);
  // el criado que barre en la galería de la izquierda (va y viene con su escoba y levanta polvo) y el que pasa con una
  // bandeja por la de la derecha
  { const u = (Math.sin(t * 0.35) + 1) / 2, x = 12 + u * 40, yS = Math.round(141 - (x - 12) * 0.2), d = Math.cos(t * 0.35) > 0 ? 1 : -1, b = Math.sin(t * 5) * 2;
    h_rFigurita(R, x, yS, t, hex('#4a5a7a'), { anda: true, dir: d }); R.linea(x + d * 2, yS - 6, x + d * 4 + b, yS, P.madera); R.linea(x + d * 3 + b, yS, x + d * 6 + b, yS, P.bambu ?? P.oroS);
    if (Math.sin(t * 5) > 0.5) { h_rTi(R, x + d * 7, yS - 1, P.piedraL, 0.6); h_rTi(R, x + d * 8, yS - 2, P.piedraL, 0.4); } }
  { const u = ((t * 0.07) % 1), x = 316 - u * 66, yS = Math.round(141 - (316 - x) * 0.2); if (x > 252) { h_rFigurita(R, x, yS, t, hex('#7a6a4a'), { anda: true, dir: -1 }); R.rect(x - 4, yS - 8, x, yS - 8, P.bronceL); R.pset(x - 2, yS - 9, P.porcel); } }
  // los gorriones que picotean entre las losas y uno que sale volando
  for (let k = 0; k < 3; k++) { const x = 236 + k * 9 + Math.round(Math.sin(t * 0.9 + k * 2) * 3), y = 166 + k * 2, pk = Math.sin(t * 6 + k * 2.3) > 0.4, vuela = k === 2 && (t % 9) > 7;
    const yy = vuela ? y - ((t % 9) - 7) * 30 : y, xx = vuela ? x + ((t % 9) - 7) * 20 : x;
    R.rect(xx - 1, yy - 2, xx + 1, yy - 1, hex('#7a5a3a')); R.pset(xx - 1, yy - 2, hex('#a8845a')); R.pset(xx + 2, yy - (pk && !vuela ? 1 : 2), hex('#5a3a24')); R.pset(xx - 2, yy - 1, hex('#4a3020')); if (!vuela) { R.pset(xx, yy, K); h_rTi(R, xx, yy + 1, K, 0.3); } else R.pset(xx, yy - 3 - (Math.sin(t * 20) > 0 ? 1 : 0), hex('#7a5a3a')); }
  // el agua de la tinaja: el brillo que tiembla
  { const g = Math.round(Math.sin(t * 1.3) * 5); R.rect(286 + g, 140, 290 + g, 140, hex('#8ac0c0')); R.pset(296 - g, 140, hex('#6a9a9a')); }
  // el incensario de delante, con su humo (también en residenciaDelante)
  h_rIncensario(R, 30, 177, t, 1.4, 3);
  return { suelo: 154, puerta: [130, 190], hueco: [130, 82, 190, 124], umbral: 128, escalones: [128, 140], leones: [106, 214], tinaja: 292, incensario: 30, libre: [30, 270], guardias: [84, 236], faroles: [[116, 82], [204, 82]] };
}

// el techo, los muros con el bastidor de lanzas y el tambor, el marco de la puerta y el suelo (fijo)
function h_rZaguanFijo(R) {
  const P = h_RP, K = C.k, { rect, pset, linea, poligono, disco } = R;
  const osc = (c, a = 0.5) => h_rMez(c, K, a);
  // el techo: cabios con sus cabezas pintadas y la viga grande, todo en penumbra
  rect(0, 0, 319, 31, P.maderaD);
  for (let x = 2; x < 320; x += 10) { rect(x, 0, x + 5, 15, osc(P.madera, 0.35)); rect(x, 0, x, 15, osc(P.maderaL, 0.4)); disco(x + 2.5, 15, 2.5, osc(P.vigaA, 0.45)); pset(x + 2, 15, osc(P.oro, 0.5)); }
  rect(0, 19, 319, 30, K); rect(0, 20, 319, 29, osc(P.vigaA, 0.5)); rect(0, 20, 319, 20, osc(P.vigaAL, 0.5));
  for (let x = 6; x < 320; x += 26) { poligono([[x, 25], [x + 6, 21], [x + 12, 25], [x + 6, 29]], osc(P.oro, 0.45)); rect(x + 15, 21, x + 16, 28, osc(P.viga, 0.4)); }
  // los muros de los lados: paneles lacados oscuros con cuarterones y la luz rasante del hueco en sus cantos
  for (const [a, b] of [[14, 88], [232, 306]]) { rect(a, 31, b, 150, osc(P.lacaS, 0.35));
    for (let y = 36; y < 146; y += 36) for (let x = a + 4; x < b - 10; x += 24) { rect(x, y, x + 18, y + 30, osc(P.lacaD, 0.3)); rect(x + 1, y + 1, x + 17, y + 29, osc(P.lacaS, 0.2)); rect(x + 1, y + 1, x + 17, y + 1, osc(P.laca, 0.35)); rect(x + 17, y + 2, x + 17, y + 29, osc(P.lacaD, 0.4)); }
    for (let y = 31; y < 150; y++) for (let x = a; x <= b; x++) if (h(x, y >> 1, 71) > 0.95) pset(x, y, osc(P.laca, 0.45)); }
  // el bastidor de lanzas (izquierda): dos travesaños y cuatro lanzas con su hoja de acero y su borla roja
  for (const y of [70, 128]) { rect(22, y, 70, y + 3, K); rect(23, y, 69, y + 2, osc(P.madera, 0.2)); rect(23, y, 69, y, osc(P.maderaL, 0.2)); }
  for (const x of [26, 64]) { rect(x - 1, 66, x + 1, 150, K); rect(x, 66, x, 150, osc(P.madera, 0.2)); }
  for (let k = 0; k < 4; k++) { const x = 33 + k * 9; rect(x, 48, x + 1, 148, osc(P.maderaL, 0.25)); rect(x + 1, 48, x + 1, 148, osc(P.maderaS, 0.3));
    poligono([[x - 1, 48], [x + 1, 38], [x + 3, 48]], h_rMez(hex('#9aa4b0'), K, 0.3)); pset(x + 1, 41, hex('#e8eef4')); rect(x - 1, 48, x + 2, 49, osc(P.oro, 0.3)); }
  // el tambor en su soporte (derecha): el cuerpo rojo con su fila de tachuelas y la piel clara
  { const cx = 272, cy = 106; linea(256, 150, 266, 116, K); linea(288, 150, 278, 116, K); linea(257, 150, 267, 116, osc(P.madera, 0.2)); linea(287, 150, 277, 116, osc(P.madera, 0.2)); rect(258, 138, 286, 139, osc(P.madera, 0.2));
    poligono([[cx - 16, cy - 14], [cx + 16, cy - 14], [cx + 18, cy], [cx + 16, cy + 14], [cx - 16, cy + 14], [cx - 18, cy]], K);
    poligono([[cx - 15, cy - 13], [cx + 15, cy - 13], [cx + 17, cy], [cx + 15, cy + 13], [cx - 15, cy + 13], [cx - 17, cy]], (x, y) => (x < cx - 8 ? osc(P.laca, 0.2) : x > cx + 9 ? osc(P.lacaS, 0.3) : osc(P.laca, 0.3)));
    for (const yy of [cy - 11, cy + 11]) for (let x = cx - 14; x <= cx + 14; x += 3) pset(x, yy, osc(P.oro, 0.25));
    rect(cx - 15, cy - 15, cx + 15, cy - 13, osc(hex('#c8b490'), 0.35)); rect(cx - 15, cy - 15, cx + 15, cy - 15, osc(hex('#e8d8b4'), 0.3)); }
  // el banco bajo del muro derecho
  rect(236, 136, 252, 139, K); rect(237, 136, 251, 137, osc(P.maderaL, 0.2)); rect(238, 140, 239, 150, K); rect(249, 140, 250, 150, K);
  // el marco de la puerta: jambas y dintel oscuros, con el canto de dentro encendido por la luz, y los clavijeros dorados
  rect(86, 30, 96, 150, K); rect(87, 31, 95, 150, osc(P.lacaS, 0.4)); rect(224, 30, 234, 150, K); rect(225, 31, 233, 150, osc(P.lacaS, 0.4));
  rect(86, 30, 234, 37, K); rect(87, 31, 233, 36, osc(P.lacaS, 0.4));
  rect(95, 37, 95, 150, P.luz); rect(225, 37, 225, 150, P.luz); rect(96, 36, 224, 36, P.luz);
  for (const px of [140, 180]) { poligono([[px - 4, 32], [px, 30], [px + 4, 32], [px + 4, 35], [px, 37], [px - 4, 35]], osc(P.oro, 0.2)); pset(px, 32, osc(P.oroL, 0.15)); }
  // el suelo de losas grandes en perspectiva, frío y oscuro, con su brillo
  for (let y = 150; y < 180; y++) { const d = y - 90, z = 1200 / d, f = Math.floor(z / 3), f2 = Math.floor(1200 / (d + 1) / 3);
    for (let x = 0; x < 320; x++) { const X = (x - 160) * z / 50, c = Math.floor((X + (f % 2) * 6) / 12), c2 = Math.floor(((x + 1 - 160) * z / 50 + (f % 2) * 6) / 12);
      let col = f !== f2 || c !== c2 ? osc(P.piedraD, 0.4) : h(c, f, 8) > 0.7 ? osc(P.piedra, 0.45) : osc(P.piedraS, 0.4); if (h(x, y, 9) > 0.95) col = osc(P.piedra, 0.35); pset(x, y, col); } }
}

// las dos columnas oscuras del zaguán en primer plano, a contraluz (con el filo de luz del lado del hueco)
function h_rColumnasZaguan(R) {
  const P = h_RP, K = C.k;
  for (const [a, b, s] of [[0, 13, 1], [307, 319, -1]]) { R.rect(a, 0, b, 179, hex('#1e100c')); for (let y = 0; y < 180; y++) for (let x = a; x <= b; x++) if (h(x, y >> 2, 81) > 0.92) R.pset(x, y, hex('#2a1610'));
    R.rect(s > 0 ? b : a, 0, s > 0 ? b : a, 179, h_rMez(P.lacaL, K, 0.3)); R.rect(s > 0 ? b - 1 : a + 1, 0, s > 0 ? b - 1 : a + 1, 179, h_rMez(P.laca, K, 0.45));
    R.rect(a, 34, b, 37, h_rMez(P.oroS, K, 0.4)); R.rect(a, 172, b, 179, hex('#2a2420')); R.rect(a, 172, b, 172, h_rMez(P.piedra, K, 0.4)); }
}

// el zaguán (cámara cerca): ver la cabecera de residencia
function h_rZaguan(R, t, o) {
  const P = h_RP, K = C.k, abre = Math.max(0, Math.min(1, o.abre ?? 1)), th = abre * 1.62;
  R.copiar(h_rFijo(R, 'rZaguan', () => h_rZaguanFijo(R)));
  h_rCalle(R, t, [96, 37, 224, 141]);
  // el umbral alto, oscuro contra la luz, con su filo encendido
  R.rect(92, 141, 228, 150, K); R.rect(93, 142, 227, 149, hex('#2a1610')); R.rect(93, 142, 227, 142, P.luz); R.rect(93, 143, 227, 143, h_rMez(P.lacaL, K, 0.2));
  // el haz de luz por el suelo y los rayos en el aire, con motas
  if (abre > 0) {
    for (let y = 150; y < 180; y++) { const e = (y - 150) * 1.3 * abre, a = Math.round(96 - e), b = Math.round(224 + e), f = 0.42 * abre * (1 - (y - 150) / 60);
      for (let x = Math.max(14, a); x <= Math.min(306, b); x++) { if (Math.min(x - a, b - x) < 4 && (x + y) % 2) continue; h_rTi(R, x, y, P.luz, f); } }
    for (let k = 0; k < 4; k++) { const x0 = 110 + k * 32 + Math.sin(t * 0.4 + k) * 4, al = 0.09 + 0.04 * Math.sin(t * 0.7 + k * 2);
      for (let y = 40; y < 172; y++) { const u = (y - 40) / 132, xc = x0 + (x0 - 160) * u * 0.9, w = 3 + u * 6; for (let x = Math.round(xc - w); x <= xc + w; x++) if ((x + y) % 2 === 0 && (x < 96 || x > 224 || y > 141)) h_rTi(R, x, y, P.luzL, al * abre); } }
    for (let k = 0; k < 22; k++) { const u = (h(k, 1, 91) + t * 0.04 * (1 + h(k, 2, 91))) % 1, y = 40 + u * 130, x = 70 + h(k, 3, 91) * 180 + Math.sin(t * 0.8 + k) * 3; if (Math.sin(t * 1.5 + k * 2) > -0.2) h_rTi(R, x, y, P.luzL, 0.75); }
  }
  // las hojas, abiertas hacia nosotros (o.abre): el envés con travesaños y clavos
  h_rHoja(R, 96, 64, 37, 141, 160, 92, 260, th, 7, 5, 2); h_rHoja(R, 224, -64, 37, 141, 160, 92, 260, th, 7, 5, 2);
  // los faroles del zaguán y las borlas de las lanzas, que se mecen con la corriente
  h_rFarol(R, 56, 31, 22, t, 4, 1.2); h_rFarol(R, 262, 31, 24, t, 5, 1.2);
  for (let k = 0; k < 4; k++) { const x = 34 + k * 9, sw = Math.round(Math.sin(t * 2 + k * 1.4) * 1.2); R.rect(x - 1 + sw, 50, x + 2 + sw, 53, h_rMez(P.farolN, K, 0.25)); R.pset(x + sw, 54, h_rMez(P.farolNS, K, 0.2)); R.pset(x + 2 + sw, 54, h_rMez(P.farolNS, K, 0.2)); }
  h_rColumnasZaguan(R);
  return { suelo: 160, hueco: [96, 37, 224, 141], umbral: [141, 150], puerta: [96, 224], libre: [30, 290], guardias: [60, 262], tambor: 272, lanzas: [22, 70] };
}

// el techo, las columnas, las celosías, el biombo, el estrado con el sillón y los abanicos, el suelo, la alfombra, la
// jaula, la mesita del jarrón y las alabardas (fijo)
function h_rSalonFijo(R) {
  const P = h_RP, K = C.k, { rect, pset, linea, poligono, disco } = R, osc = (c, a) => h_rMez(c, K, a);
  // el techo de casetones (en penumbra) y la gran viga pintada
  rect(0, 0, 319, 22, osc(P.madera, 0.55));
  for (let x = 0; x < 320; x += 20) for (const y of [0, 9]) { rect(x + 1, y + 1, x + 18, y + 8, osc(P.vigaA, 0.6)); rect(x + 3, y + 3, x + 16, y + 6, osc(P.viga, 0.55)); disco(x + 9.5, y + 4.5, 2, osc(P.oro, 0.55)); rect(x + 1, y + 1, x + 18, y + 1, osc(P.vigaAL, 0.6)); }
  rect(0, 18, 319, 27, K); rect(0, 19, 319, 26, P.vigaA); rect(0, 19, 319, 19, P.vigaAL);
  for (let x = 4; x < 320; x += 24) { poligono([[x, 22], [x + 6, 20], [x + 12, 22], [x + 6, 25]], P.oro); pset(x + 6, 22, P.viga); rect(x + 15, 20, x + 16, 25, P.viga); rect(x + 18, 20, x + 18, 25, P.vigaL); }
  rect(0, 27, 319, 28, P.laca); rect(0, 28, 319, 28, P.lacaS);
  // el muro del fondo: laca roja con su textura, el zócalo de cuarterones
  for (let y = 29; y < 140; y++) for (let x = 0; x < 320; x++) { const n = h(x, y >> 1, 101); pset(x, y, n > 0.94 ? P.lacaS : n < 0.03 ? P.lacaL : P.laca); }
  rect(0, 112, 319, 113, P.oroS); for (let x = 2; x < 320; x += 22) { rect(x, 116, x + 18, 136, P.lacaS); rect(x + 1, 117, x + 17, 135, P.laca); rect(x + 1, 117, x + 17, 117, P.lacaL); rect(x + 17, 118, x + 17, 135, P.lacaD); }
  // las celosías iluminadas de las calles de los lados
  for (const [a, b] of [[56, 96], [224, 264]]) { h_rCelosia(R, a, 36, b, 108, P.luz, P.lacaD, h_rMez(P.laca, P.lacaS, 0.3)); rect(a - 2, 108, b + 2, 110, P.lacaS); rect(a - 2, 108, b + 2, 108, P.lacaL); }
  h_rCelosia(R, 6, 50, 38, 104, h_rMez(P.luz, P.cielo2, 0.3), P.lacaD, P.lacaS);
  // el biombo del estrado: cinco hojas con marco de oro y un paisaje: el mar con olas, montes azules y verdes, el sol
  // rojo, nubes y dos grullas
  { const x0 = 112, x1 = 208, y0 = 36, y1 = 130;
    rect(x0 - 2, y0 - 2, x1 + 2, y1, K); rect(x0 - 1, y0 - 1, x1 + 1, y1, P.lacaD);
    for (let y = y0; y < y1; y++) for (let x = x0; x <= x1; x++) { const u = (y - y0) / (y1 - y0); let c = u < 0.5 ? hex('#ecdcae') : hex('#e4d09c'); if (h(x, y, 103) > 0.9) c = hex('#d8c08a'); pset(x, y, c); }
    for (let x = x0; x <= x1; x++) { const m1 = 80 - 18 * Math.max(0, 1 - Math.abs(x - 136) / 24) - 10 * Math.max(0, 1 - Math.abs(x - 168) / 20) - 14 * Math.max(0, 1 - Math.abs(x - 196) / 18);
      for (let y = Math.round(m1); y < 108; y++) pset(x, y, y - m1 < 2 ? hex('#2a4a5a') : (x + y) % 5 === 0 ? hex('#3a7a6a') : y - m1 < 8 ? hex('#4a7a9a') : hex('#5a9a7a')); }
    for (let y = 106; y < y1; y++) for (let x = x0; x <= x1; x++) { const w = Math.sin(x * 0.5 + y * 0.9) > 0.6; pset(x, y, w ? hex('#e8f0e8') : (y % 4 === 0 ? hex('#3a6a8a') : hex('#4a82a0'))); }
    disco(186, 50, 6, hex('#c8302a')); disco(185, 49, 3, hex('#e05040'));
    for (const [cx, cy] of [[128, 48], [158, 56]]) { linea(cx - 4, cy - 2, cx, cy, hex('#f4f0e8')); linea(cx, cy, cx + 4, cy - 2, hex('#f4f0e8')); pset(cx, cy - 1, hex('#c02a20')); linea(cx, cy, cx + 1, cy + 2, K); }
    for (let k = 1; k < 5; k++) { const x = x0 + Math.round(k * (x1 - x0) / 5); rect(x - 1, y0, x + 1, y1, P.oroS); rect(x, y0, x, y1, P.oro); }
    rect(x0 - 1, y0 - 1, x1 + 1, y0, P.oro); rect(x0 - 1, y0 - 1, x0, y1, P.oro); rect(x1, y0 - 1, x1 + 1, y1, P.oroS); }
  // la tablilla sobre el biombo (sin letras) y las columnas
  rect(136, 29, 184, 35, K); rect(137, 29, 183, 34, P.oro); rect(139, 30, 181, 33, hex('#1e2a5a')); for (const cx of [150, 160, 170]) disco(cx, 31.5, 1, P.oro);
  for (const x0 of [44, 100, 212, 268]) h_rColumna(R, x0, 29, x0 + 8, 140);
  // la jaula del pájaro, colgada en la calle de la izquierda
  linea(22, 28, 22, 44, K); R.anillo(22, 44, 1.5, P.oro);
  for (let y = 46; y < 64; y++) { const w = Math.round(Math.min(7, (y - 45) * 1.6)); for (let x = 22 - w; x <= 22 + w; x += 2) pset(x, y, P.bambu ?? P.oroS); }
  rect(14, 64, 30, 66, P.madera); rect(14, 64, 30, 64, P.maderaL); rect(16, 56, 28, 56, P.oroS);
  // la mesita con el jarrón azul y blanco
  rect(6, 128, 38, 131, K); rect(7, 128, 37, 130, P.rosaL); rect(7, 128, 37, 128, P.maderaL); rect(9, 132, 10, 146, K); rect(34, 132, 35, 146, K); rect(9, 138, 35, 139, P.rosa);
  disco(22, 120, 6, K); disco(22, 120, 5, (x, y) => (x < 20 ? P.luzL : x > 24 ? hex('#c8ccd4') : P.porcel)); rect(20, 109, 24, 115, K); rect(21, 109, 23, 115, P.porcel); rect(19, 108, 25, 109, P.azulP);
  for (let k = 0; k < 5; k++) pset(18 + k * 2, 119 + (k % 2), P.azulP); rect(17, 123, 27, 123, P.azulP); linea(20, 116, 24, 116, P.azulP);
  // el bastidor de alabardas (derecha)
  rect(282, 88, 314, 90, K); rect(283, 88, 313, 89, P.madera); rect(282, 134, 314, 136, K); rect(283, 134, 313, 135, P.madera);
  for (let k = 0; k < 4; k++) { const x = 286 + k * 8; rect(x, 60, x + 1, 150, P.maderaL); rect(x + 1, 60, x + 1, 150, P.maderaS); poligono([[x - 1, 60], [x + 1, 50], [x + 3, 60]], hex('#aab4c0')); poligono([[x + 2, 62], [x + 6, 60], [x + 6, 66], [x + 2, 66]], hex('#8a94a0')); pset(x + 1, 53, hex('#eef2f6')); rect(x - 1, 66, x + 2, 68, P.farolN); }
  // el suelo de losas oscuras pulidas en perspectiva, con los reflejos de las celosías y de las columnas
  for (let y = 140; y < 180; y++) { const d = y - 60, z = 1400 / d, f = Math.floor(z / 2.6), f2 = Math.floor(1400 / (d + 1) / 2.6);
    for (let x = 0; x < 320; x++) { const X = (x - 160) * z / 46, c = Math.floor(X / 8), c2 = Math.floor((x + 1 - 160) * z / 46 / 8);
      let col = f !== f2 || c !== c2 ? P.sueloS : h(c, f, 7) > 0.7 ? P.sueloL : P.suelo; if (h(x, y, 107) > 0.96) col = P.sueloL;
      const ref = (x >= 58 && x <= 94) || (x >= 226 && x <= 262), colu = [44, 100, 212, 268].some((cx) => x >= cx && x <= cx + 8);
      if (ref && (x + y) % 2 === 0 && y < 170) col = h_rMez(col, P.luz, 0.22 * (1 - (y - 140) / 30)); if (colu && y < 156 && (x + y) % 2 === 0) col = h_rMez(col, P.laca, 0.35);
      pset(x, y, col); } }
  // la alfombra roja hasta los escalones, con su cenefa de oro y los medallones
  poligono([[140, 152], [180, 152], [206, 180], [114, 180]], (x, y) => { const a = 140 - (y - 152) * 26 / 28, b = 180 + (y - 152) * 26 / 28, u = (x - a) / (b - a), e = 3 / (b - a);
    if (u < e || u > 1 - e) return P.oroS; if (u < e * 2 || u > 1 - e * 2) return (x + y) % 2 ? P.alfombraS : P.oro; const m = Math.abs(u - 0.5) * 6 + Math.abs(((y - 152) % 9) - 4.5) / 4.5; return m < 0.8 ? P.oro : m < 1.2 ? P.alfombraL : (x * 3 + y) % 7 === 0 ? P.alfombraS : P.alfombra; });
  // el estrado: la tapa, el frente lacado con cuarterones dorados y los dos escalones
  rect(110, 130, 210, 140, K); rect(111, 131, 209, 139, P.alfombra); for (let x = 112; x < 209; x += 4) pset(x, 135, P.alfombraL); rect(111, 131, 209, 131, P.alfombraL);
  rect(110, 140, 210, 152, K); rect(111, 141, 209, 151, P.laca); rect(111, 141, 209, 141, P.lacaL);
  for (let x = 116; x < 204; x += 18) { rect(x, 143, x + 12, 149, P.oroS); rect(x + 1, 144, x + 11, 148, P.lacaS); pset(x + 6, 146, P.oro); }
  rect(142, 146, 178, 152, K); rect(143, 147, 177, 148, P.alfombraL); rect(143, 149, 177, 151, P.alfombraS); rect(140, 151, 180, 154, K); rect(141, 151, 179, 152, P.alfombraL); rect(141, 153, 179, 153, P.alfombraS);
  // el sillón alto del virrey, de palo rosa con el respaldo tallado y su cojín amarillo
  rect(144, 98, 176, 132, K); rect(145, 99, 175, 132, P.rosa); rect(145, 99, 175, 100, P.rosaL); rect(149, 103, 171, 124, P.rosaS); rect(150, 104, 170, 123, P.rosa); disco(160, 112, 5, P.oroS); disco(160, 112, 4, P.rosaL); pset(160, 112, P.oro);
  rect(140, 118, 145, 132, K); rect(141, 119, 144, 132, P.rosaL); rect(175, 118, 180, 132, K); rect(176, 119, 179, 132, P.rosa); rect(146, 125, 174, 129, P.seda); rect(146, 125, 174, 125, P.sedaL);
  // los dos abanicos ceremoniales en sus astas, detrás del sillón
  for (const cx of [124, 196]) { rect(cx, 60, cx + 1, 132, K); rect(cx, 60, cx, 132, P.oroS); disco(cx + 0.5, 54, 10, K); disco(cx + 0.5, 54, 9, (x, y, d) => (d > 0.8 ? P.oro : d > 0.6 ? P.laca : (x + y) % 3 === 0 ? P.lacaL : P.laca)); disco(cx + 0.5, 54, 3, P.oro); pset(cx, 53, P.oroL); }
  // la sombra del estrado en el suelo
  for (let x = 108; x < 213; x++) if (x % 2) { h_rTi(R, x, 153, K, 0.4); }
}

// la mesa del virrey: tablero de palo rosa con el paño de seda amarilla bordado que cuelga por delante, y encima el bote
// de las varillas de orden, el pincel en su soporte, la piedra de tinta, la caja de sellos y el rollo; el sello del
// cargo envuelto en seda; los brillos se mueven con t
function h_rMesaVirrey(R, t) {
  const P = h_RP, K = C.k, { rect, pset, poligono, disco, linea } = R;
  rect(132, 121, 188, 126, K); rect(133, 122, 187, 124, P.rosaL); rect(133, 122, 187, 122, hex('#a0563a')); rect(133, 125, 187, 125, P.rosaS);
  const g = Math.round(((t * 0.25) % 2) * 60) - 4; if (g > 0 && g < 50) rect(134 + g, 122, 137 + g, 122, hex('#d08a60'));
  rect(134, 126, 186, 141, K); rect(135, 126, 185, 140, P.seda); for (let y = 127; y < 141; y++) for (let x = 135; x < 186; x++) if (h(x, y, 111) > 0.9) pset(x, y, P.sedaS);
  rect(135, 126, 185, 127, P.sedaS); rect(135, 137, 185, 140, P.laca); rect(135, 137, 185, 137, P.oro); for (let x = 137; x < 185; x += 4) pset(x, 139, P.oro);
  disco(160, 131.5, 4.5, P.sedaS); disco(160, 131.5, 3.5, P.sedaL); R.anillo(160, 131.5, 2.5, P.laca); pset(160, 131, P.laca);
  for (const x of [140, 180]) { linea(x - 3, 130, x + 3, 133, P.sedaS); linea(x - 3, 133, x + 3, 130, P.sedaS); }
  // el bote de las varillas de orden (izquierda), con las varillas rojas y verdes
  rect(137, 111, 143, 121, K); rect(138, 112, 142, 121, P.rosaL); rect(138, 112, 138, 121, P.oroS); for (let k = 0; k < 4; k++) { const x = 138 + k; rect(x, 106 + (k % 2), x, 111, k % 2 ? P.laca : P.viga); }
  // el pincel en su soporte y la piedra de tinta con el brillo que se mueve
  rect(145, 119, 151, 121, K); rect(146, 119, 150, 120, P.jade); linea(144, 117, 152, 118, P.bambu ?? P.oroS); pset(153, 118, P.tinta); pset(154, 118, P.tinta);
  rect(170, 118, 179, 121, K); rect(171, 118, 178, 120, hex('#3a3a3e')); rect(172, 118, 175, 119, P.tinta); pset(172 + (Math.floor(t * 1.2) % 4), 118, hex('#6a6a74'));
  // la caja de los sellos con su seda y el rollo atado
  rect(180, 113, 186, 121, K); rect(181, 114, 185, 121, P.seda); rect(181, 114, 185, 115, P.sedaL); rect(183, 113, 183, 116, P.laca);
  rect(154, 119, 166, 121, K); rect(155, 119, 165, 120, P.papel); rect(155, 119, 156, 121, P.rosaL); rect(164, 119, 165, 121, P.rosaL); pset(160, 119, P.sello);
}

// el salón de audiencias (cámara general): ver la cabecera de residencia
function h_rSalon(R, t, o) {
  const P = h_RP, K = C.k;
  R.copiar(h_rFijo(R, 'rSalon', () => h_rSalonFijo(R)));
  // la luz que entra por las celosías: el brillo que respira (pasan nubes), los haces hasta el suelo y las motas
  const br = 0.75 + 0.25 * Math.sin(t * 0.35) * Math.sin(t * 0.21 + 1);
  for (const [a, b] of [[56, 96], [224, 264], [6, 38]]) {
    const ya = a < 50 ? 104 : 110;
    for (let y = ya; y < 176; y++) { const u = (y - ya) / (176 - ya), sh = (y - ya) * 0.55, xa = Math.round(a + sh), xb = Math.round(b + sh); for (let x = xa; x <= xb; x++) if ((x + y) % 2 === 0) h_rTi(R, x, y, P.luzL, 0.16 * br * (1 - u * 0.6)); }
    for (let y = 36; y < 108; y++) for (let x = a; x <= b; x++) if ((x + y) % 4 === 0) h_rTi(R, x, y, P.luzL, 0.25 * br);
  }
  for (let k = 0; k < 18; k++) { const u = (h(k, 1, 121) + t * 0.035 * (1 + h(k, 2, 121))) % 1, y = 108 + u * 60, side = k % 3, x = [70, 238, 18][side] + u * 34 + h(k, 3, 121) * 30 + Math.sin(t * 0.7 + k) * 2; if (Math.sin(t * 1.4 + k * 2) > -0.2) h_rTi(R, x, y, P.luzL, 0.65); }
  // el pájaro de la jaula, que salta de un palo a otro y canta (se le mueve el pico)
  { const s = Math.floor(t * 0.8) % 3, x = 18 + s * 4, y = s === 1 ? 54 : 60; R.rect(x - 1, y - 2, x + 1, y, hex('#e8c030')); R.pset(x + 2, y - 2, hex('#d86a20')); R.pset(x, y - 3, hex('#f8e070')); R.pset(x - 2, y - 1, hex('#a88a20')); R.pset(x + 1, y - 2, K);
    R.rect(16, 62, 28, 62, P.madera); R.rect(20, 56, 26, 56, P.oroS); }
  // los faroles de palacio y los incensarios con su humo
  h_rFarol(R, 76, 27, 14, t, 6, 1.1); h_rFarol(R, 244, 27, 14, t, 7, 1.1);
  h_rIncensario(R, 98, 158, t, 1, 2); h_rIncensario(R, 222, 158, t + 3, 1, 2);
  // el reflejo del sol de las celosías en el paño de la mesa, y la mesa del virrey
  h_rMesaVirrey(R, t);
  return { suelo: 154, estrado: 140, detrasMesa: 133, estradoX: [112, 208], escalones: [144, 176], mesa: [134, 186, 122], sillon: 160, libre: [30, 290], guardias: [70, 250], incensarios: [98, 222], biombo: [112, 208, 36, 130] };
}

// el biombo grande detrás, la celosía con luz, el muro y la alfombra del estrado (fijo)
function h_rMesaCercaFijo(R) {
  const P = h_RP, K = C.k, { rect, pset, linea, poligono, disco } = R;
  // el muro lacado (derecha tranquila, para la zona de Atom) y la celosía con luz (izquierda)
  for (let y = 0; y < 160; y++) for (let x = 0; x < 320; x++) { const n = h(x, y >> 1, 131); pset(x, y, n > 0.94 ? P.lacaS : y < 20 ? h_rMez(P.laca, K, 0.25) : P.laca); }
  rect(0, 0, 319, 6, h_rMez(P.vigaA, K, 0.3)); rect(0, 6, 319, 7, P.oroS);
  h_rCelosia(R, 4, 26, 30, 120, P.luz, P.lacaD, h_rMez(P.laca, P.lacaS, 0.3));
  // el biombo: seis hojas con marco lacado y filete de oro; un paisaje que sigue de hoja en hoja: un pino sobre la roca,
  // montes azules y verdes con niebla, el sol rojo, cuatro grullas, el mar con olas en espiral
  const x0 = 40, x1 = 274, y0 = 20, y1 = 150;
  rect(x0 - 3, y0 - 3, x1 + 3, y1, K); rect(x0 - 2, y0 - 2, x1 + 2, y1, P.lacaD);
  for (let y = y0; y < y1; y++) for (let x = x0; x <= x1; x++) { let c = y < 80 ? hex('#efe0b4') : hex('#e6d4a2'); const n = h(x, y, 133); if (n > 0.92) c = hex('#d8c08c'); else if (n < 0.03) c = hex('#f6ead0'); pset(x, y, c); }
  for (let x = x0; x <= x1; x++) {
    const m1 = 96 - 34 * Math.max(0, 1 - Math.abs(x - 104) / 40) - 22 * Math.max(0, 1 - Math.abs(x - 176) / 34) - 28 * Math.max(0, 1 - Math.abs(x - 236) / 30) + Math.sin(x * 0.3) * 1.5;
    for (let y = Math.round(m1); y < 118; y++) { const dd = y - m1; let c = dd < 2 ? hex('#26465a') : dd < 10 ? hex('#3c6a8a') : dd < 22 ? hex('#4a8a7a') : hex('#6aa080'); if ((x * 2 + y * 3) % 11 === 0 && dd > 3) c = hex('#2e5a6a'); pset(x, y, c); }
    for (let y = 100; y < 108; y++) if ((x + y * 2) % 3) pset(x, y, hex('#f0e6cc')); }
  for (let y = 118; y < y1; y++) for (let x = x0; x <= x1; x++) { const w = Math.sin(x * 0.35 + Math.sin(y * 0.6) * 2 + y * 0.8); pset(x, y, w > 0.75 ? hex('#f2f4ec') : w > 0.4 ? hex('#8ab4c4') : (y % 3 === 0 ? hex('#3a6a8a') : hex('#4a84a4'))); }
  disco(232, 42, 9, hex('#a8221e')); disco(232, 42, 8, hex('#c8302a')); disco(230, 40, 4, hex('#e05040'));
  // el pino sobre su roca (hoja de la izquierda)
  poligono([[40, 150], [40, 108], [52, 102], [64, 112], [70, 150]], (x, y) => ((x + y) % 4 === 0 ? hex('#5a5048') : hex('#7a6e60')));
  linea(56, 104, 60, 70, hex('#4a3020')); linea(57, 104, 61, 70, hex('#6a4a30')); linea(60, 78, 74, 70, hex('#4a3020')); linea(59, 86, 46, 80, hex('#4a3020'));
  for (const [cx, cy, r] of [[62, 66, 7], [76, 68, 6], [46, 78, 6], [66, 78, 5]]) { R.disco(cx, cy, r, hex('#2a5a3a')); for (let k = 0; k < 8; k++) pset(cx - r + 2 + k * 1.3, cy - 1 + (k % 2), hex('#4a8a5a')); }
  // las grullas: blancas, con la corona roja y el cuello negro
  for (const [cx, cy, s] of [[120, 40, 1], [146, 50, -1], [176, 34, 1], [196, 56, 1]]) { linea(cx - 6, cy - 3, cx, cy, hex('#fafaf4')); linea(cx, cy, cx + 6, cy - 3 + s, hex('#fafaf4')); linea(cx - 5, cy - 2, cx - 1, cy, hex('#d8d8d0')); pset(cx - 6, cy - 3, K); pset(cx + 6, cy - 3 + s, K); linea(cx, cy, cx + 3, cy + 3, K); pset(cx + 3, cy + 2, hex('#c82a20')); linea(cx - 1, cy + 1, cx - 4, cy + 3, hex('#3a3a3a')); }
  for (let k = 1; k < 6; k++) { const x = x0 + Math.round(k * (x1 - x0) / 6); rect(x - 1, y0, x + 1, y1, P.lacaD); rect(x, y0, x, y1, P.oro); }
  rect(x0 - 2, y0 - 2, x1 + 2, y0 - 1, P.oro); rect(x0 - 2, y0 - 2, x0 - 1, y1, P.oro); rect(x1 + 1, y0 - 2, x1 + 2, y1, P.oroS);
  // la alfombra del estrado, de nudos, con su dibujo de medallones y la cenefa
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const d = y - 100, z = 900 / d, X = (x - 160) * z / 40, u = ((X % 10) + 10) % 10, v = (z * 4) % 10, m = Math.abs(u - 5) + Math.abs(v - 5);
    pset(x, y, y < 153 ? P.alfombraS : m < 2 ? P.oro : m < 3 ? P.alfombraL : (x + y) % 5 === 0 ? P.alfombraS : P.alfombra); }
  rect(0, 154, 319, 155, P.oro); rect(0, 156, 319, 156, P.alfombraS);
  // el candelero alto de bronce (derecha), su plato y la vela
  rect(296, 98, 299, 164, K); rect(297, 98, 298, 164, P.bronceL); rect(298, 98, 298, 164, P.bronceS); poligono([[288, 166], [306, 166], [300, 158], [294, 158]], P.bronce); rect(288, 165, 306, 166, K);
  rect(290, 96, 305, 98, K); rect(291, 96, 304, 97, P.bronceL); rect(295, 86, 300, 95, K); rect(296, 86, 299, 95, P.porcel); rect(296, 86, 296, 95, P.luzL);
}

// la mesa de la firma, de palo rosa: el tablero con su veta y su brillo, el faldón tallado, las patas de pezuña y,
// encima, el documento con columnas de trazos (sin caracteres) y sus pesas, la piedra de tinta con la tinta que brilla,
// la barra de tinta, el pincel en su apoyo de jade, el bote de pinceles azul y blanco, la caja de bermellón, el sello de
// jade con su león (o.selloEnMesa), la taza de té con su vapor, el candil, y LOS SELLOS ROJOS (o.sellos 0–1)
const h_RSELLOS = [[176, 140], [188, 143], [132, 145], [160, 146]];

function h_rMesaSellos(R, t, o = {}) {
  const P = h_RP, K = C.k, { rect, pset, linea, poligono, disco } = R;
  // la sombra bajo la mesa
  for (let y = 162; y < 168; y++) for (let x = 60; x < 262; x++) if ((x + y) % 2 === 0) h_rTi(R, x, y, K, 0.35);
  // las patas con su pezuña y el travesaño
  for (const x of [68, 248]) { rect(x, 152, x + 5, 165, K); rect(x + 1, 152, x + 4, 164, P.rosa); rect(x + 1, 152, x + 1, 164, P.rosaL); rect(x, 163, x + 7 * (x < 100 ? -0.2 : 0) + 6, 165, K); rect(x + 1, 163, x + 5, 164, P.rosaS); }
  rect(73, 158, 248, 159, P.rosaS);
  // el tablero en perspectiva y el faldón tallado
  poligono([[70, 136], [250, 136], [257, 152], [63, 152]], (x, y) => { const n = h(x >> 2, y, 141), v = Math.sin(x * 0.07 + y * 0.9 + Math.sin(x * 0.02) * 3); return v > 0.85 ? P.rosaL : n > 0.88 ? P.rosaS : v < -0.8 ? P.rosaS : P.rosa; });
  linea(70, 136, 250, 136, hex('#a0563a')); linea(63, 152, 257, 152, hex('#9a5034'));
  rect(62, 153, 258, 157, K); rect(63, 153, 257, 156, P.rosaS); rect(63, 153, 257, 153, P.rosaL); for (let x = 70; x < 252; x += 8) { disco(x, 155, 1, P.rosaL); pset(x, 155, P.oroS); }
  { const g = ((t * 0.12) % 1.6) * 220 - 20; for (let y = 137; y < 152; y++) { const x = Math.round(g + (y - 137) * 0.6); if (x > 66 && x < 254) { h_rTi(R, x, y, P.luzL, 0.18); h_rTi(R, x + 1, y, P.luzL, 0.1); } } }
  // el candil de aceite (izquierda) con la llama que tiembla
  { const x = 76, y = 140; rect(x - 4, y, x + 4, y + 3, K); rect(x - 3, y, x + 3, y + 2, P.bronce); rect(x - 3, y, x + 3, y, P.bronceL); const f = Math.round(Math.sin(t * 9) * 0.8);
    pset(x + f, y - 4, P.farolNL); pset(x, y - 3, P.farolNL); pset(x, y - 2, P.luzL); pset(x, y - 1, P.farolN); for (let k = 0; k < 20; k++) { const a = k / 20 * Math.PI * 2; if (k % 2) h_rTi(R, x + Math.cos(a) * 7, y - 3 + Math.sin(a) * 5, P.farolNL, 0.15); } }
  // la piedra de tinta con su pozo y el brillo de la tinta, la barra apoyada
  rect(86, 139, 106, 147, K); rect(87, 139, 105, 146, hex('#3e3e44')); rect(87, 139, 105, 139, hex('#5a5a62')); rect(89, 141, 103, 145, hex('#2a2a30'));
  rect(92, 142, 102, 144, P.tinta); { const gx = 93 + Math.round((Math.sin(t * 0.9) + 1) * 4); pset(gx, 142, hex('#7a7a88')); pset(gx + 1, 142, hex('#5a5a66')); }
  poligono([[88, 140], [91, 138], [100, 142], [97, 144]], hex('#1a1a1e')); pset(90, 139, P.oro);
  // el pincel sobre su apoyo de jade (montañitas)
  poligono([[108, 147], [110, 143], [112, 145], [114, 142], [116, 145], [118, 147]], P.jade); pset(110, 144, P.jadeL); pset(114, 143, P.jadeL);
  linea(104, 143, 124, 142, P.bambu ?? hex('#c8a868')); linea(104, 144, 124, 143, hex('#8a7040')); rect(125, 141, 128, 143, P.tinta); pset(129, 142, P.tinta);
  // el documento: papel de arroz con las columnas de trazos de pincel, la sombra y las dos pesas de bronce
  poligono([[122, 138], [198, 138], [202, 150], [118, 150]], (x, y) => (h(x, y, 151) > 0.93 ? P.papelS : P.papel));
  linea(118, 151, 202, 151, h_rMez(P.rosaS, K, 0.3)); linea(122, 138, 198, 138, P.luzL);
  for (let k = 0; k < 11; k++) { const xt = 126 + k * 6.4; for (let s = 0; s < 4; s++) { if (h(k, s, 153) < 0.2) continue; const ya = 140 + s * 2.6, l = 1 + Math.round(h(k, s, 154) * 1.2), xx = Math.round(xt + (ya - 138) * -0.33); linea(xx, ya, xx + (s % 2), ya + l, P.tinta); if (h(k, s, 155) > 0.6) pset(xx + 1, ya, P.tinta); } }
  for (const x of [119, 196]) { rect(x, 139, x + 5, 149, K); rect(x + 1, 139, x + 4, 148, P.bronce); rect(x + 1, 139, x + 1, 148, P.bronceL); }
  // los sellos rojos que caen uno a uno: aparecen grandes, se asientan y dejan un cerco que se apaga
  const sl = Math.max(0, Math.min(1, o.sellos ?? 0)), n = h_RSELLOS.length;
  for (let k = 0; k < n; k++) { const u = sl * n - k; if (u <= 0) continue; const [x, y] = h_RSELLOS[k], e = u < 0.25 ? 1 + (0.25 - u) * 3 : 1, w = Math.round(3.5 * e), hh = Math.round(3 * e);
    if (u < 0.6) { const r = 4 + u * 14; for (let a = 0; a < 24; a++) { const an = a / 24 * Math.PI * 2; if (a % 2) h_rTi(R, x + Math.cos(an) * r, y + Math.sin(an) * r * 0.5, P.selloL, 0.6 * (1 - u / 0.6)); } }
    rect(x - w, y - hh, x + w, y + hh, P.sello); rect(x - w, y - hh, x + w, y - hh, P.selloL);
    if (e === 1) { rect(x - w + 1, y - hh + 1, x + w - 1, y - hh + 1, P.papel); rect(x - w + 1, y + hh - 1, x + w - 1, y + hh - 1, P.papel); pset(x - 1, y, P.papel); pset(x + 1, y, P.papel); pset(x - w + 1, y, P.papel); pset(x + w - 1, y, P.papel); if (h(k, 1, 157) > 0.5) pset(x - w, y + hh, P.papel); } }
  // la caja de bermellón abierta, el sello de jade con su león y la taza de té con su tapa y su vapor
  disco(208, 145, 5, K); disco(208, 145, 4, P.porcel); disco(208, 144.5, 3, P.sello); pset(207, 143, P.selloL); R.anillo(208, 145, 4.5, P.azulP);
  if (o.selloEnMesa !== false) { rect(217, 140, 225, 148, K); rect(218, 141, 224, 148, P.jade); rect(218, 141, 219, 148, P.jadeL); rect(223, 141, 224, 148, P.jadeS); disco(221, 137, 3.5, K); disco(221, 137, 2.6, (x, y) => (x < 221 ? P.jadeL : P.jade)); pset(222, 136, P.jadeS); rect(218, 148, 224, 148, P.sello); }
  rect(232, 114, 244, 148, K); rect(233, 115, 243, 147, P.porcel); rect(233, 115, 234, 147, P.luzL); rect(241, 115, 243, 147, hex('#c8ccd4'));
  for (let y = 120; y < 145; y += 6) { linea(235, y, 241, y + 2, P.azulP); pset(238, y + 3, P.azulP); } rect(233, 115, 243, 116, P.azulP);
  for (let k = 0; k < 5; k++) { const x = 235 + k * 2; rect(x, 104 - (k % 2) * 3, x, 114, P.bambu ?? hex('#c8a868')); rect(x, 101 - (k % 2) * 3, x, 103 - (k % 2) * 3, P.tinta); }
  { const x = 252, y = 146; rect(x - 5, y - 4, x + 5, y, K); rect(x - 4, y - 4, x + 4, y - 1, P.porcel); rect(x - 4, y - 3, x + 4, y - 3, P.azulP); rect(x - 4, y - 6, x + 4, y - 5, K); rect(x - 3, y - 6, x + 3, y - 6, P.porcel); pset(x, y - 7, K);
    for (let k = 0; k < 8; k++) { const u = ((t * 0.4 + k / 8) % 1), yy = y - 9 - u * 22, xx = x + Math.sin(u * 6 + t * 1.5 + k) * (1 + u * 3); h_rTi(R, xx, yy, P.luzL, 0.6 * (1 - u)); } }
}

// la mesa de la firma de cerca (cámara cerca del salón): ver la cabecera de residencia
function h_rMesaCerca(R, t, o) {
  const P = h_RP, K = C.k;
  R.copiar(h_rFijo(R, 'rMesaCerca', () => h_rMesaCercaFijo(R)));
  // la luz de la celosía: brilla, cae en un haz sobre la alfombra y el borde de la mesa, con motas
  const br = 0.75 + 0.25 * Math.sin(t * 0.3);
  for (let y = 26; y < 121; y++) for (let x = 4; x <= 30; x++) if ((x + y) % 4 === 0) h_rTi(R, x, y, P.luzL, 0.3 * br);
  for (let y = 120; y < 178; y++) { const sh = (y - 120) * 0.8, a = Math.round(4 + sh), b = Math.round(30 + sh * 1.3); for (let x = a; x <= b; x++) if ((x + y) % 2 === 0) h_rTi(R, x, y, P.luzL, 0.18 * br); }
  for (let k = 0; k < 10; k++) { const u = (h(k, 1, 161) + t * 0.04) % 1, x = 10 + u * 50 + h(k, 2, 161) * 20, y = 40 + u * 120 + Math.sin(t + k) * 3; if (Math.sin(t * 1.3 + k) > -0.3) h_rTi(R, x, y, P.luzL, 0.6); }
  // la llama de la vela del candelero, que parpadea, con su halo
  { const x = 297.5, y = 82, f = Math.sin(t * 8) * 0.7 + Math.sin(t * 13) * 0.4;
    for (let yy = 66; yy < 100; yy++) for (let xx = 280; xx < 316; xx++) { const d = Math.hypot(xx - x, (yy - y) * 1.2) / 18; if (d < 1 && (xx + yy) % 2 === 0) h_rTi(R, xx, yy, P.farolNL, (1 - d) * 0.3); }
    R.pset(Math.round(x + f), y - 3, P.farolNL); R.rect(297, y - 2, 298, y, P.luzL); R.pset(297, y + 1, P.farolN); R.pset(298, y + 2, K); }
  h_rMesaSellos(R, t, o);
  return { suelo: 164, mesa: [64, 256, 138, 152], documento: [118, 138, 202, 150], sellos: h_RSELLOS.map((p) => [...p]), sello: [221, 148], tintero: [96, 143], pincel: [114, 143], detrasMesa: 142, libre: [20, 300], lados: [40, 280] };
}

// la trama de Bayer 4×4 (umbral 0–1) para degradados y brillos tramados
// una lista de colores '#rrggbb' a colores empaquetados
const i_pal = (a) => a.map((v) => hex(v));

const i_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const i_b4 = (x, y) => i_BAYER[(y & 3) * 4 + (x & 3)];

// mezcla de dos colores empaquetados (u = 0 el primero, 1 el segundo)
const i_mez = (a, b, u) => { const f = (s) => Math.round(((a >>> s) & 255) * (1 - u) + ((b >>> s) & 255) * u); return (0xff000000 | (f(16) << 16) | (f(8) << 8) | f(0)) >>> 0; };

// las capas fijas: se pintan una vez en un búfer de R.nuevo() (lo no pintado queda transparente) y se pegan cada fotograma
const i_VACIO = 0x01020304, i_capas = new Map();

function i_capa(R, clave, pinta) {
  let b = i_capas.get(clave);
  if (!b) { b = R.nuevo(); b.fill(i_VACIO); const prev = R.usar(b); pinta(); R.usar(prev); i_capas.set(clave, b); }
  return b;
}

// i_pegar: copia una capa sobre lo ya pintado saltando lo transparente (un recorrido de la pantalla)
function i_pegar(R, b) { const B = R.buf; for (let i = 0; i < 57600; i++) { const c = b[i]; if (c !== i_VACIO) B[i] = c; } }

// i_entibiar: tiñe una capa ya pintada hacia un color (la luz del atardecer), sin tocar lo transparente
function i_entibiar(b, col, u) { for (let i = 0; i < 57600; i++) if (b[i] !== i_VACIO) b[i] = i_mez(b[i], col, u); }

// degradado vertical tramado entre varios colores (arriba → abajo) en el rectángulo dado
function i_degradado(R, x0, y0, x1, y1, cols) {
  const B = R.buf, n = cols.length - 1;
  for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) { const p = (y - y0) / Math.max(1, y1 - y0) * n, i = Math.min(n - 1, Math.floor(p)), f = p - i;
    for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) B[y * 320 + x] = f > i_b4(x, y) ? cols[i + 1] : cols[i]; }
}

// un resplandor tramado: aclara lo que hay hacia col alrededor de (cx, cy), radio r, fuerza 0–1
function i_brillo(R, cx, cy, r, col, fuerza = 0.5) {
  const B = R.buf;
  for (let y = Math.max(0, Math.floor(cy - r)); y <= Math.min(179, cy + r); y++) for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(319, cx + r); x++) {
    const g = 1 - Math.hypot(x - cx, y - cy) / r; if (g <= 0) continue; const a = Math.floor((g * g * fuerza) * 4 + i_b4(x, y)) / 4; if (a > 0) B[y * 320 + x] = i_mez(B[y * 320 + x], col, Math.min(0.85, a)); }
}

// una nube de tres tonos (luz arriba a la izquierda, sombra abajo, base plana), s la escala
const i_BOLAS = [[0, 0, 7], [-8, 2, 5], [8, 1, 6], [-14, 4, 3], [15, 4, 4], [3, -4, 5], [-5, -2, 4]];

function i_nube(R, cx, cy, s, [cL, cM, cS]) {
  for (const [dx, dy, r] of i_BOLAS) R.disco(cx + dx * s, cy + dy * s + 1.5 * s, r * s, cS);
  for (const [dx, dy, r] of i_BOLAS) R.disco(cx + dx * s, cy + dy * s, r * s - 0.6, cM);
  for (const [dx, dy, r] of i_BOLAS) if (dy < 3) R.disco(cx + dx * s - r * s * 0.25, cy + dy * s - r * s * 0.35, r * s * 0.5, cL);
  for (let y = Math.round(cy + 4 * s); y <= Math.round(cy + 5 * s); y++) R.linea(Math.round(cx - 15 * s), y, Math.round(cx + 17 * s), y, cS);
}

// nubes a tres velocidades: capas = [[y, velocidad px/s, escala, cuántas, semilla]], cols = [luz, medio, sombra];
// lejos (escala pequeña) van más despacio; no pasan de x0..x1
function i_nubes(R, t, capas, cols) {
  for (const [y, v, s, n, k] of capas) for (let i = 0; i < n; i++) { const x = ((h(i, k) * 440 - t * v) % 440 + 440) % 440 - 60;
    i_nube(R, Math.round(x), Math.round(y + h(i, k + 1) * 8), s * (0.8 + h(i, k + 2) * 0.4), cols); }
}

// gaviotas (o vencejos) que planean: n aves en la franja y0–y0+14, aleteo con t; no entran en la zona de Atom ni la barra
function i_aves(R, t, n, y0, c, k = 0) {
  for (let i = 0; i < n; i++) { const x = Math.round(((h(i, k + 7) * 380 + t * (5 + i * 1.7)) % 380) - 30), y = Math.round(y0 + h(i, k + 8) * 14 + Math.sin(t * 0.7 + i) * 3);
    if ((x > 270 && y < 48) || y < 22 || x < 0 || x > 319) continue; const a = Math.sin(t * 7 + i * 2) > 0 ? 1 : 0;
    R.pset(x, y, c); R.pset(x - 1, y - a, c); R.pset(x + 1, y - a, c); R.pset(x - 2, y - a * 2 + (a ? 0 : 1), c); R.pset(x + 2, y - a * 2 + (a ? 0 : 1), c); }
}

// el mar tramado con sus rayas de luz que se mueven: y0–y1, cols [lejos, medio, cerca], cL la luz; sol = [x, ancho] del
// reguero de brillos (o null); x0–x1 el tramo que se pinta
function i_mar(R, t, y0, y1, cols, cL, sol, x0 = 0, x1 = 319) {
  i_degradado(R, x0, y0, x1, y1, cols);
  for (let y = y0 + 1; y <= y1; y += 2) { const p = (y - y0) / Math.max(1, y1 - y0), l = 1 + Math.round(p * 4), n = 6 + Math.round(p * 6);
    for (let i = 0; i < n; i++) { const xx = Math.round(((h(i, y, 3) * 340 + t * (2 + p * 5) * (i % 2 ? 1 : -1)) % 340 + 340) % 340) - 10;
      if (Math.sin(t * 1.5 + i * 2.1 + y) < -0.2) continue; for (let d = 0; d < l; d++) if (xx + d >= x0 && xx + d <= x1) R.pset(xx + d, y, i % 3 ? cL : cols[0]); } }
  if (sol) for (let y = y0 + 1; y <= y1; y++) { const p = (y - y0) / Math.max(1, y1 - y0), w = sol[1] * (0.4 + p);
    for (let i = 0; i < 3; i++) { const xx = Math.round(sol[0] + (h(i, y, 5) - 0.5) * w * 2 + Math.sin(t * 2 + y + i) * 2); if (Math.sin(t * 3 + i * 1.7 + y * 0.7) > 0 && xx >= x0 && xx <= x1) { R.pset(xx, y, cL); R.pset(xx + 1, y, cL); } } }
}

// un junco pequeño a lo lejos (vela de estera con listones), para el mar del fondo; s ≈ 1 son 12 px de eslora
function i_juncoLejos(R, x, agua, s, cCasco, cVela, cListon) {
  const { poligono, linea, rect } = R;
  poligono([[x - 6 * s, agua - 2 * s], [x + 6 * s, agua - 2 * s], [x + 4 * s, agua], [x - 5 * s, agua]], cCasco); rect(Math.round(x - 7 * s), Math.round(agua - 4 * s), Math.round(x - 5 * s), Math.round(agua - 2 * s), cCasco);
  poligono([[x - 3 * s, agua - 3 * s], [x - 1 * s, agua - 12 * s], [x + 3 * s, agua - 11 * s], [x + 3 * s, agua - 3 * s]], cVela);
  for (let k = 1; k < 4; k++) linea(x - 3 * s + k * 0.5 * s, agua - 3 * s - k * 2.2 * s, x + 3 * s, agua - 3 * s - k * 2.1 * s, cListon);
  if (s > 0.9) { poligono([[x + 4 * s, agua - 3 * s], [x + 5 * s, agua - 8 * s], [x + 7 * s, agua - 7 * s], [x + 6 * s, agua - 3 * s]], cVela); }
}

// la copa de un árbol, píxel a píxel: borde mellado, racimos de hojas y luz de arriba a la izquierda; cols de oscuro a claro
function i_copa(R, cx, cy, rx, ry, cols, k) {
  const B = R.buf;
  for (let y = Math.max(0, cy - ry - 4); y <= Math.min(179, cy + ry + 4); y++) for (let x = Math.max(0, cx - rx - 4); x <= Math.min(319, cx + rx + 4); x++) {
    const u = (x - cx) / rx, v = (y - cy) / ry, d = u * u + v * v, borde = 1 + (h(x >> 2, y >> 2, k) - 0.5) * 0.5 + (h(x >> 1, y >> 1, k + 1) - 0.5) * 0.25;
    if (d > borde) continue;
    const racimo = h((x + 2 * (y >> 2 & 1)) >> 2, y >> 2, k + 2), dentro = ((x + (y >> 2) * 2) & 3) / 3;
    const luz = -u * 0.45 - v * 0.75 + (racimo - 0.5) * 0.9 + (dentro - 0.5) * 0.35 - (d > borde - 0.15 ? 0.25 : 0);
    B[y * 320 + x] = luz > 0.62 ? cols[3] : luz > 0.12 ? cols[2] : luz > -0.42 ? cols[1] : cols[0]; }
}

// losas de piedra en perspectiva (filas con juntas, desgaste, musgo en las juntas): y0–y1, x0–x1; pf el punto de fuga x
function i_losas(R, x0, y0, x1, y1, [c, cS, cL, cM], k = 0, pf = 160) {
  const B = R.buf; let fila = 0, ya = y0, alto = 3;
  while (ya <= y1) { const yb = Math.min(y1, ya + alto), w = 10 + alto * 4, desf = (fila % 2) * 0.5;
    for (let y = ya; y <= yb; y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) {
      const pos = (x - pf) / w + desf, j = Math.floor(pos), fr = pos - j, tono = h(j, fila, k);
      let col = tono < 0.3 ? cS : tono > 0.8 ? cL : c;
      if (h(x >> 1, y, k + 1) < 0.12) col = tono < 0.5 ? cS : c;
      if (y === ya) col = h(x >> 1, fila, k + 3) < 0.25 ? cM : cS; else if (y === ya + 1 && alto > 4) col = i_mez(col, cL, 0.4);
      if (fr < 1 / w + 0.01) col = h(x, y >> 1, k + 4) < 0.3 ? cM : cS;
      else { const m = h(x, y, k + 5); if (m < 0.07) col = cS; else if (m > 0.95) col = cL; else if (fr > 0.3 && fr < 0.7 && y > ya + 1 && h(j, fila, k + 6) > 0.6 && i_b4(x, y) < 0.3) col = cL; }
      B[y * 320 + x] = col; }
    // las grietas de algunas losas y matas de musgo en las juntas
    for (let j = -12; j <= 12; j++) { if (h(j, fila, k + 7) > 0.35) continue; let gx = Math.round(pf + (j - desf + 0.2 + h(j, fila, k + 8) * 0.5) * w), gy = ya + 1;
      for (let s = 0; s < alto * 1.4 && gy < yb; s++) { if (gx >= x0 && gx <= x1) B[gy * 320 + gx] = cS; gx += h(s, j, k + 9) < 0.5 ? 1 : 0; gy += h(s, j, k + 10) < 0.7 ? 1 : 0; } }
    for (let j = -12; j <= 12; j++) { if (h(j, fila, k + 11) > 0.3 || alto < 4) continue; const mx = Math.round(pf + (j - desf) * w); for (let s = -2; s <= 2; s++) { const yy = ya + (s & 1), xx = mx + s; if (xx >= x0 && xx <= x1 && yy <= y1) B[yy * 320 + xx] = s & 1 ? cM : i_mez(cM, cL, 0.4); } }
    ya = yb + 1; fila++; alto = Math.round(alto * 1.25 + 1); }
}

// tejado chino de frente: franja de tejas curvas (canales y cobijas) de x0 a x1, de y0 (cumbrera) a y1 (alero); las puntas
// del alero se levantan arriba (lev px); cols [teja, sombra, luz]; con la hilera de antefijas redondas en el alero
function i_tejado(R, x0, x1, y0, y1, lev, [c, cS, cL], cumbrera = true) {
  const B = R.buf;
  for (let y = y0; y <= y1 + 2; y++) { const p = (y - y0) / (y1 - y0);
    for (let x = x0 - 6; x <= x1 + 6; x++) { if (x < 0 || x > 319) continue; const e0 = x < x0 ? (x0 - x) / 6 : x > x1 ? (x - x1) / 6 : 0, alza = Math.round(e0 * e0 * lev);
      if (y > y1 + 2 - alza || (e0 > 0 && y < y0 + (y1 - y0) * 0.55 - alza)) continue; if (y > y1 - alza && y <= y1 + 2 - alza) { B[y * 320 + x] = (x & 3) === 0 ? cS : (x & 3) === 2 ? cL : c; continue; }
      const m = (x + 400) % 5; B[y * 320 + x] = m === 0 ? cS : m === 1 ? i_mez(c, cS, 0.5) : m === 3 ? cL : (y - y0) % 4 === 3 ? cS : p < 0.1 ? cS : c; } }
  for (let x = x0; x <= x1; x += 5) { R.disco(x + 3, y1 + 1, 1.5, cS); R.pset(x + 2, y1, cL); }
  if (cumbrera) { R.rect(x0 - 2, y0 - 4, x1 + 2, y0, cS); R.rect(x0 - 2, y0 - 4, x1 + 2, y0 - 4, cL); for (let x = x0; x <= x1; x += 6) R.pset(x, y0 - 2, cL); }
}

// celosía de madera (rejilla con cuadros alternos) sobre un fondo ya pintado: marco y listones
function i_celosia(R, x0, y0, x1, y1, cMarco, cListon, paso = 5) {
  const { rect } = R;
  for (let x = x0 + paso; x < x1; x += paso) rect(x, y0, x, y1, cListon);
  for (let y = y0 + paso; y < y1; y += paso) rect(x0, y, x1, y, cListon);
  for (let y = y0 + paso; y < y1; y += paso * 2) for (let x = x0 + paso; x < x1; x += paso * 2) R.pset(x + 2, y + 2, cListon);
  rect(x0 - 2, y0 - 2, x1 + 2, y0, cMarco); rect(x0 - 2, y1, x1 + 2, y1 + 2, cMarco); rect(x0 - 2, y0, x0, y1, cMarco); rect(x1, y0, x1 + 2, y1, cMarco);
}

// un farol chino colgado que se mece: cuerda desde (x, ytop), cuerpo de 2r×(2r+2) con costillas, tapas doradas, borla y
// resplandor (si luz); s el tamaño (r en px); col el papel
function i_farol(R, x, ytop, largo, r, t, col = C.farol, luz = true) {
  const sw = Math.sin(t * 1.3 + x * 0.37) * Math.min(2, largo * 0.12), cx = Math.round(x + sw), cy = ytop + largo + r + 1, ry = r + 1;
  if (luz) i_brillo(R, cx, cy, r * 3.2, C.farolL, 0.45);
  R.linea(x, ytop, cx, cy - ry, hex('#2a1a12'));
  for (let y = -ry; y <= ry; y++) { const w = Math.round(r * Math.sqrt(1 - (y / (ry + 0.5)) ** 2)); for (let i = -w; i <= w; i++) { const l = -i / (w + 1) * 0.6 - y / ry * 0.3;
    R.pset(cx + i, cy + y, i % 3 === 0 && Math.abs(i) < w ? i_mez(col, hex('#5a0e10'), 0.45) : l > 0.25 ? i_mez(col, C.farolL, luz ? 0.6 : 0.3) : l < -0.3 ? i_mez(col, hex('#5a0e10'), 0.35) : col); } }
  R.rect(cx - Math.round(r * 0.6), cy - ry - 1, cx + Math.round(r * 0.6), cy - ry, C.dorado); R.rect(cx - Math.round(r * 0.6), cy + ry, cx + Math.round(r * 0.6), cy + ry + 1, C.dorado);
  const b = Math.round(Math.sin(t * 2 + x) * 0.7); R.linea(cx, cy + ry + 2, cx + b, cy + ry + 3 + Math.round(r * 0.8), C.farol); R.pset(cx - 1 + b, cy + ry + 3 + Math.round(r * 0.8), C.farol);
  if (luz && r >= 4) R.pset(cx - Math.round(r * 0.4), cy - Math.round(r * 0.4), C.farolL);
  return [cx, cy];
}

// humo o vapor que sube desde (x, y): n volutas que se ensanchan y se deshacen, alto px de recorrido; no sube de ytope
function i_humo(R, t, x, y, n, alto, cols, v = 0.35, ytope = 20) {
  for (let i = 0; i < n; i++) { const u = (t * v + i / n) % 1, sx = Math.round(x + u * 6 + Math.sin(t * 1.3 + i * 2) * (1 + u * 2)), sy = Math.round(y - u * alto);
    if (sy < ytope) continue; R.disco(sx, sy, u < 0.3 ? 1 : u < 0.7 ? 2 : 1.5, u > 0.65 ? cols[1] : cols[0]); }
}

// una figurita de fondo (6–12 px): cabeza, cuerpo con su sombra y luz; a = 0–1 cuánto alza el brazo; dir ±1
function i_figurita(R, x, pie, alto, cRopa, cPiel, a = 0, dir = 1, sentado = false) {
  const { rect, pset } = R, cab = Math.max(2, Math.round(alto * 0.28)), y0 = pie - alto;
  rect(x - 1, y0, x - 1 + cab - 1, y0 + cab - 1, cPiel); rect(x - 1, y0, x - 1 + cab - 1, y0, hex('#1c1424'));
  const cuerpoY = y0 + cab, ancho = Math.max(2, Math.round(alto * 0.32));
  rect(x - 1 - (ancho > 3 ? 1 : 0), cuerpoY, x - 2 + ancho + (ancho > 3 ? 0 : 0), sentado ? pie : pie - Math.round(alto * 0.3), cRopa);
  rect(x - 2 + ancho, cuerpoY, x - 2 + ancho, sentado ? pie : pie - Math.round(alto * 0.3), i_mez(cRopa, hex('#000000'), 0.35));
  if (!sentado) { rect(x - 1, pie - Math.round(alto * 0.3), x - 1, pie, hex('#2a2230')); rect(x + ancho - 3, pie - Math.round(alto * 0.3), x + ancho - 3, pie, hex('#2a2230')); }
  const mx = dir > 0 ? x - 1 + ancho : x - 2, my = cuerpoY + 1; R.linea(mx, my, mx + dir * 2, my + Math.round(2 - a * 4), cRopa); pset(mx + dir * 2, my + Math.round(2 - a * 4), cPiel);
}

// la gallina que picotea (7 px): camina entre xa y xb en el suelo y; pica cada poco
function i_gallina(R, t, xa, xb, y, k, col) {
  const { rect, pset, disco } = R, per = 9 + k * 2, u = (t / per + h(k, 3)) % 1, va = u < 0.5, f = va ? u * 2 : (1 - u) * 2, x = Math.round(xa + (xb - xa) * f), dir = va ? 1 : -1;
  const pica = Math.sin(t * 5 + k * 3) > 0.55, cab = pica ? [x + dir * 4, y - 2] : [x + dir * 3, y - 6];
  pset(x - 1, y, hex('#d89030')); pset(x + 1, y, hex('#d89030')); rect(x - 2, y + 1, x + 2, y + 1, i_mez(col, hex('#000000'), 0.6));
  disco(x, y - 3, 2.6, col); rect(x - dir * 4, y - 6, x - dir * 3, y - 3, col); pset(x - dir * 4, y - 7, col); pset(x - dir, y - 3, i_mez(col, hex('#000000'), 0.25));
  rect(cab[0] - 1, cab[1] - 1, cab[0], cab[1], col); pset(cab[0], cab[1] - 2, C.farol); pset(cab[0] + dir, cab[1], hex('#e8a030')); pset(cab[0], cab[1] + 1, C.farol); pset(cab[0], cab[1] - 1, hex('#1c1424'));
}

const i_DIA = { cielo: i_pal(['#5a9ad8', '#78b2e4', '#98c8ee', '#bcdcf2', '#dceef4']), nubes: i_pal(['#ffffff', '#e2ecf4', '#b4c4d8']), mar: i_pal(['#8ac4d4', '#4a90a8', '#2e6c8a']), marL: hex('#d8f0f4'),
  lejos: i_pal(['#9ab8c8', '#7a9cb2']), sol: [210, 26], solC: i_pal(['#fff4c0', '#ffe080']), ave: hex('#f4f4f0') };

const i_TARDE = { cielo: i_pal(['#3e3e7a', '#6a4e86', '#a8607e', '#e0805a', '#f8b46a', '#fcd890']), nubes: i_pal(['#ffe0a8', '#f0a080', '#9a6080']), mar: i_pal(['#f0b07a', '#a8687a', '#5a4a72']), marL: hex('#ffe0a0'),
  lejos: i_pal(['#8a6a8a', '#6a5078']), sol: [196, 54], solC: i_pal(['#fff0b0', '#ffb050']), ave: hex('#3a2a40') };

const i_CAL = pal({ cal: '#ece4d2', calS: '#d2c8b0', calSS: '#b0a48a', moho: '#a8a88a', piedra: '#a8a296', piedraS: '#7c766a', piedraL: '#c8c4b8', musgo: '#6a8a4a',
  teja: '#5e6a66', tejaS: '#3a4442', tejaL: '#8a9894', ladr: '#8e8a84', ladrS: '#5e5a54', ladrL: '#aaa69e', hoja: '#2e6a3a', hojaS: '#1a4024', hojaL: '#4a9a48', hojaLL: '#8ac85a',
  tronco: '#6a5a48', troncoS: '#40352a', troncoL: '#958268', madera: '#6a4428', maderaS: '#3e2616', maderaL: '#93653c', interior: '#241812', papel: '#ead8b0', azulejo: '#3a5aa0' });

function i_casa(R, t, o) {
  const tarde = o.hora === 'atardecer', P = tarde ? i_TARDE : i_DIA, K = i_CAL, { rect, pset, disco, poligono, linea } = R;
  // el cielo, el sol, las islas y la pagoda lejana (fijo)
  R.copiar(i_capa(R, 'I-casa-cielo-' + tarde, () => {
    i_degradado(R, 0, 0, 319, 179, P.cielo); i_degradado(R, 0, 0, 319, 58, P.cielo);
    i_brillo(R, P.sol[0], P.sol[1], tarde ? 40 : 26, P.solC[1], 0.5); disco(P.sol[0], P.sol[1], tarde ? 9 : 7, P.solC[1]); disco(P.sol[0] - 1, P.sol[1] - 1, tarde ? 7 : 5, P.solC[0]);
    for (let x = 0; x <= 110; x++) { const y = Math.round(58 - 10 * Math.sin(Math.PI * x / 110) - 4 * Math.sin(x * 0.13) - 2 * h(x >> 2, 1, 4)); rect(x, y, x, 58, (x + y) % 7 === 0 ? P.lejos[0] : P.lejos[1]); }
    for (let x = 222; x <= 268; x++) { const y = Math.round(58 - 4 * Math.sin(Math.PI * (x - 222) / 46) - h(x >> 2, 2, 4)); rect(x, y, x, 58, P.lejos[0]); }
    // la pagoda en el cerro (siete pisos de alero)
    for (let k = 0; k < 6; k++) { const y = 46 - k * 3, w = 6 - k * 0.7; rect(Math.round(52 - w + 1), y - 2, Math.round(52 + w - 1), y, P.lejos[1]); linea(Math.round(52 - w - 1), y - 2, Math.round(52 + w + 1), y - 2, i_mez(P.lejos[1], hex('#000000'), 0.2)); }
    rect(52, 26, 52, 28, P.lejos[1]);
  }));
  // nubes a tres velocidades, aves y el mar por encima del muro
  i_nubes(R, t, [[22, 1.2, 0.55, 3, 11], [30, 2.4, 0.8, 3, 21], [40, 4, 1.05, 2, 31]], P.nubes);
  i_aves(R, t, 4, 30, P.ave, 1);
  i_mar(R, t, 58, 74, P.mar, P.marL, tarde ? [P.sol[0], 10] : null, 100, 319);
  // los juncos que pasan a lo lejos
  { const x = 100 + ((t * 2.2 + 60) % 260), x2 = 330 - ((t * 1.4 + 40) % 260);
    i_juncoLejos(R, x, 66, 0.8, hex('#3a2a20'), tarde ? hex('#8a3a3a') : C.velaRojaS, hex('#4a1a14')); i_juncoLejos(R, x2, 63, 0.5, hex('#4a3a30'), hex('#8a6a4a'), hex('#5a4a3a')); }
  // la casa, el muro con la puerta de luna, el patio, el árbol, el pozo y las macetas (fijo)
  i_pegar(R, i_capa(R, 'I-casa-patio-' + tarde, () => {
    // el patio: losas con musgo
    i_losas(R, 0, 124, 319, 179, [K.piedra, K.piedraS, K.piedraL, K.musgo], 3, 176);
    // la sombra moteada del ficus en el suelo
    for (let y = 128; y < 166; y++) for (let x = 186; x < 320; x++) { const u = (x - 262) / 62, v = (y - 146) / 18; if (u * u + v * v < 1 && h(x >> 2, y >> 1, 9) < 0.72 && i_b4(x, y) < 0.6) pset(x, y, i_mez(R.pget(x, y), hex('#3a4a3a'), 0.45)); }
    // el muro del fondo: enlucido con manchas, humedad abajo, grietas, zócalo de piedra
    for (let y = 78; y <= 124; y++) for (let x = 100; x <= 319; x++) { const n = h(x >> 3, y >> 2, 5), n2 = h(x >> 1, y, 6); let c = n > 0.82 ? K.calS : n2 < 0.06 ? K.calS : K.cal;
      if (y > 102 && h(x >> 2, 7, 7) * 22 + 102 < y && i_b4(x, y) < (y - 102) / 22) c = K.moho; if (y < 81) c = K.calSS; R.buf[y * 320 + x] = c; }
    for (const [gx, gy] of [[132, 84], [248, 90], [214, 82]]) { let x = gx; for (let y = gy; y < gy + 12; y++) { x += h(y, gx) < 0.5 ? 0 : (h(y, gx, 2) < 0.5 ? -1 : 1); pset(x, y, K.calSS); } }
    for (let y = 116; y <= 124; y++) for (let x = 100; x <= 319; x++) { const j = Math.floor((x + (y > 120 ? 7 : 0)) / 14); R.buf[y * 320 + x] = (x + (y > 120 ? 7 : 0)) % 14 === 0 || y === 116 || y === 120 ? K.piedraS : h(j, y > 120 ? 1 : 0, 8) < 0.4 ? K.ladr : K.piedra; }
    rect(100, 125, 319, 125, K.piedraS);
    // la albardilla de teja del muro
    rect(100, 70, 319, 73, K.tejaS); for (let x = 100; x < 320; x += 4) { rect(x, 71, x + 2, 73, K.teja); pset(x + 1, 71, K.tejaL); } rect(100, 74, 319, 77, K.tejaS); for (let x = 102; x < 320; x += 5) { disco(x, 76, 1.4, K.teja); pset(x - 1, 75, K.tejaL); }
    // la puerta de luna con su anillo de ladrillo; dentro, el mar, la playa, la barca varada y el sendero
    const cx = 176, cy = 104;
    for (let y = 80; y <= 125; y++) for (let x = 150; x <= 202; x++) { const d = Math.hypot(x - cx, y - cy); if (d > 24) continue;
      let c; if (d <= 20) { c = y < 98 ? (f => f > i_b4(x, y) ? P.mar[1] : P.mar[0])((y - 84) / 14) : y < 101 ? (x % 3 ? P.marL : P.mar[1]) : y < 112 ? (h(x >> 1, y, 2) < 0.2 ? hex('#c8b484') : C.arena) : (h(x >> 2, y >> 1, 3) < 0.5 ? K.piedraL : C.arenaS);
        if (y >= 101 && y < 104 && h(x, y, 4) < 0.3) c = hex('#f4ecd0'); }
      else { const a = Math.atan2(y - cy, x - cx), lad = Math.floor(a * 8); c = d > 23 ? K.ladrS : (Math.round(a * 26) % 2 === 0 ? K.ladrS : (y < cy - 6 && x < cx + 6 ? K.ladrL : K.ladr)); if (lad % 3 === 0 && d < 21) c = K.ladrS; }
      R.buf[y * 320 + x] = c; }
    // la barca varada en la arena y una palmera que asoma
    poligono([[182, 108], [196, 108], [193, 111], [184, 111]], hex('#6a4a2a')); rect(183, 107, 195, 107, hex('#9a7a4a')); linea(188, 107, 186, 98, hex('#4a3a2a'));
    for (let k = 0; k < 5; k++) linea(160, 90, 160 + Math.cos(k * 0.7 + 3.4) * 9, 90 + Math.sin(k * 0.7 + 3.4) * 5 + 4, K.hojaS);
    // la casa: tejado curvo con cumbrera en cola de golondrina
    i_tejado(R, 0, 100, 44, 68, 2.2, [K.teja, K.tejaS, K.tejaL]);
    poligono([[90, 40], [98, 34], [104, 30], [104, 33], [98, 38], [94, 41]], K.tejaS); poligono([[92, 39], [98, 35], [103, 31]], K.tejaL);
    rect(0, 71, 104, 75, K.maderaS); for (let x = 2; x < 104; x += 6) rect(x, 72, x + 2, 74, K.madera);
    // la fachada: columnas rojas, enlucido arriba y ladrillo gris abajo
    for (let y = 76; y <= 140; y++) for (let x = 0; x <= 102; x++) R.buf[y * 320 + x] = y < 112 ? (h(x >> 3, y >> 2, 15) > 0.85 ? K.calS : K.cal) : ((y - 112) % 4 === 3 || (x + ((y - 112) >> 2) * 5) % 10 === 0 ? K.ladrS : h(x >> 2, y >> 2, 16) < 0.3 ? K.ladrL : K.ladr);
    for (const cx2 of [4, 56, 98]) { rect(cx2 - 3, 76, cx2 + 3, 140, C.lacaS); rect(cx2 - 2, 76, cx2 + 1, 140, C.laca); rect(cx2 - 2, 76, cx2 - 2, 140, hex('#d05a4a')); rect(cx2 - 4, 136, cx2 + 4, 140, K.piedra); rect(cx2 - 4, 76, cx2 + 4, 78, C.dorado); }
    // la ventana de celosía con el papel
    rect(14, 86, 48, 110, K.papel); for (let y = 86; y <= 110; y++) for (let x = 14; x <= 48; x++) if (h(x, y, 17) < 0.08) pset(x, y, hex('#d8c498'));
    i_celosia(R, 14, 86, 48, 110, K.maderaS, K.madera, 4); rect(12, 111, 50, 113, K.piedraL);
    // la puerta abierta: el interior en penumbra con la mesa y la lámpara, la hoja abierta con sus clavos
    rect(62, 102, 86, 140, K.maderaS); rect(64, 104, 84, 140, K.interior); for (let y = 104; y < 140; y++) for (let x = 64; x <= 84; x++) if (i_b4(x, y) < 0.15) pset(x, y, hex('#3a2a1e'));
    rect(70, 124, 82, 126, K.madera); rect(71, 127, 72, 140, K.maderaS); rect(80, 127, 81, 140, K.maderaS); rect(66, 108, 72, 118, hex('#5a4a3a'));
    rect(64, 104, 67, 140, K.madera); for (let y = 108; y < 138; y += 6) pset(65, y, C.dorado);
    rect(60, 98, 88, 101, K.maderaS); rect(66, 94, 82, 98, C.laca); for (let x = 68; x < 82; x += 3) pset(x, 96, C.dorado);
    // la plataforma de piedra y el escalón
    rect(0, 140, 104, 141, K.piedraL); for (let y = 142; y <= 150; y++) for (let x = 0; x <= 104; x++) R.buf[y * 320 + x] = (x + (y > 146 ? 9 : 0)) % 18 === 0 || y === 146 ? K.piedraS : h(x >> 3, y >> 2, 18) < 0.3 ? K.piedraL : K.piedra;
    rect(0, 151, 104, 151, hex('#5a564c')); rect(62, 144, 90, 151, K.piedra); rect(62, 144, 90, 145, K.piedraL); rect(90, 145, 90, 151, K.piedraS);
    // la maceta azul y blanca con el kumquat
    { const x = 126, b = 136; disco(x, b - 22, 9, K.hojaS); i_copa(R, x, b - 23, 9, 8, [K.hojaS, K.hoja, K.hojaL, K.hojaLL], 41); for (let k = 0; k < 9; k++) disco(Math.round(x - 6 + h(k, 1, 42) * 12), Math.round(b - 28 + h(k, 2, 42) * 10), 1, hex('#f09a2a'));
      rect(x - 1, b - 15, x, b - 12, K.tronco); poligono([[x - 8, b - 12], [x + 8, b - 12], [x + 6, b], [x - 6, b]], hex('#e8ecf0')); rect(x - 8, b - 12, x + 8, b - 11, K.azulejo);
      for (let k = -5; k <= 5; k += 3) { pset(x + k, b - 7, K.azulejo); pset(x + k + 1, b - 6, K.azulejo); } rect(x - 6, b - 2, x + 6, b - 2, K.azulejo); rect(x + 4, b - 10, x + 6, b - 1, hex('#b8c0cc')); rect(x - 7, b + 1, x + 7, b + 1, hex('#6a6a6a')); }
    // las orquídeas en macetas de barro junto al muro
    for (const [x, c] of [[204, hex('#e8a8d8')], [214, hex('#f4f0f4')], [224, hex('#e8a8d8')]]) { poligono([[x - 4, 122], [x + 4, 122], [x + 3, 129], [x - 3, 129]], hex('#a85a3a')); rect(x - 4, 122, x + 4, 122, hex('#c87a4a')); rect(x + 2, 123, x + 3, 128, hex('#7a3a22'));
      for (let k = -1; k <= 1; k++) linea(x, 121, x + k * 5, 117 + Math.abs(k), K.hoja); linea(x, 121, x + 1, 110, K.hojaS); disco(x + 2, 110, 1.4, c); disco(x - 1, 113, 1.2, c); pset(x + 2, 110, hex('#a03a6a')); }
    // el pozo con su brocal de piedra, el torno y el cubo
    { const x = 150, b = 146; for (let y = b - 12; y <= b; y++) for (let xx = x - 11; xx <= x + 11; xx++) { const l = (xx - x) / 11; R.buf[y * 320 + xx] = (y - b + 12) % 4 === 0 || (xx + (((y - b + 12) >> 2) & 1) * 5) % 10 === 0 ? K.piedraS : l < -0.4 ? K.piedraL : l > 0.6 ? K.piedraS : K.piedra; }
      rect(x - 12, b - 14, x + 12, b - 12, K.piedraL); rect(x - 10, b - 13, x + 10, b - 13, hex('#1e2422')); rect(x - 12, b + 1, x + 12, b + 2, hex('#5a564c'));
      rect(x - 11, b - 34, x - 10, b - 13, K.madera); rect(x + 10, b - 34, x + 11, b - 13, K.madera); rect(x - 12, b - 36, x + 12, b - 34, K.maderaS); rect(x - 12, b - 36, x + 12, b - 36, K.maderaL);
      rect(x - 9, b - 30, x + 9, b - 28, K.maderaL); rect(x - 9, b - 28, x + 9, b - 28, K.maderaS); linea(x + 9, b - 29, x + 14, b - 25, K.maderaS); }
    // el ficus: tronco con raíces y la copa
    { const x = 270; for (let y = 88; y <= 152; y++) { const w = 7 + Math.max(0, (y - 138) * 0.9); for (let xx = Math.round(x - w); xx <= Math.round(x + w); xx++) { const l = (xx - x) / w; pset(xx, y, (xx * 3 + (y >> 2)) % 5 === 0 ? K.troncoS : l < -0.5 ? K.troncoL : l > 0.45 ? K.troncoS : K.tronco); } }
      for (const [a, b2] of [[[262, 104], [228, 98]], [[276, 100], [306, 92]], [[266, 96], [250, 80]]]) for (let k = -1; k <= 1; k++) linea(a[0], a[1] + k, b2[0], b2[1] + k, k < 0 ? K.troncoL : K.tronco);
      rect(x - 16, 152, x + 18, 153, hex('#4a463c'));
      for (let k = 0; k < 26; k++) { const lx = Math.round(196 + h(k, 1, 54) * 120), ly = Math.round(130 + h(k, 2, 54) * 44); if (Math.abs(lx - x) < 16 && ly < 154) continue; rect(lx, ly, lx + 1, ly, k % 3 ? hex('#8a9a3a') : hex('#c8a040')); pset(lx + 2, ly - (k & 1), hex('#6a7a2a')); }
      linea(244, 98, 240, 124, K.maderaL); poligono([[236, 118], [244, 118], [246, 128], [234, 128]], C.bambu); for (let k = 0; k < 5; k++) linea(237 + k * 2, 119, 235 + k * 3, 128, C.bambuS);
      disco(244, 90, 18, K.hojaS); i_copa(R, 266, 76, 50, 27, [K.hojaS, K.hoja, K.hojaL, K.hojaLL], 51); i_copa(R, 236, 92, 24, 13, [K.hojaS, K.hoja, K.hojaL, K.hojaLL], 52); i_copa(R, 304, 98, 20, 12, [K.hojaS, K.hoja, K.hojaL, K.hojaLL], 53); }
    if (tarde) i_entibiar(R.buf, hex('#f09050'), 0.16);
  }));
  // ── la vida ──
  // las raíces aéreas que se mecen
  for (let k = 0; k < 6; k++) { const rx = 232 + k * 13, ry = 96 + (k % 3) * 3, l = 16 + (k * 7) % 12, s = Math.sin(t * 1.1 + k) * 1.2; linea(rx, ry, Math.round(rx + s), ry + l, k % 2 ? K.troncoS : K.tronco); }
  // racimos del borde de la copa que se mueven con el viento y una hoja que cae
  for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, ex = Math.round(266 + Math.cos(a) * 49 + Math.sin(t * 1.4 + k) * 1.3), ey = Math.round(77 + Math.sin(a) * 26 + Math.cos(t * 1.1 + k) * 0.8);
    if (ey < 49 || ex > 316) continue; disco(ex, ey, 3, K.hoja); disco(ex - 1, ey - 1, 1.6, Math.sin(a) < 0 ? K.hojaLL : K.hojaL); }
  { const u = (t * 0.18) % 1, x = Math.round(240 - u * 70 + Math.sin(t * 2) * 5), y = Math.round(96 + u * 54); rect(x, y, x + 1, y, K.hojaL); pset(x + (Math.sin(t * 4) > 0 ? 1 : 0), y - 1, K.hoja); }
  // la jaula colgada de la rama, con el pájaro que salta de una percha a otra
  { const sw = Math.round(Math.sin(t * 1.2) * 1), x = 232 + sw, y = 110; linea(232, 98, x, y, hex('#3a2a1a'));
    for (let k = -5; k <= 5; k += 2) linea(x + Math.round(k * 0.5), y + 1, x + k, y + 5, C.bambu); for (let k = -6; k <= 6; k += 2) rect(x + k, y + 5, x + k, y + 15, C.bambu);
    rect(x - 6, y + 5, x + 6, y + 5, C.bambuS); rect(x - 7, y + 15, x + 7, y + 16, C.bambuS); pset(x, y, C.dorado); rect(x - 4, y + 12, x + 4, y + 12, C.bambuS);
    const salto = (t * 0.8) % 2, lado = salto < 1 ? -2 : 2, sube = Math.max(0, Math.sin((salto % 1) * Math.PI)) * (salto % 1 < 0.3 ? 3 : 0);
    const bx = x + lado, by = Math.round(y + 11 - sube); rect(bx - 1, by - 2, bx + 1, by, hex('#f0c820')); pset(bx + (lado > 0 ? -2 : 2), by - 1, hex('#c89a10')); pset(bx + (lado > 0 ? 2 : -2), by - 2, hex('#e87020')); pset(bx + (lado > 0 ? 1 : -1), by - 2, hex('#1c1424')); }
  // el gato dormido en el muro que mueve la cola
  { const x = 128, y = 69; rect(x - 5, y - 3, x + 4, y, hex('#c88a4a')); rect(x - 5, y - 3, x + 4, y - 3, hex('#e0aa6a')); rect(x + 3, y - 5, x + 7, y - 1, hex('#c88a4a')); pset(x + 4, y - 6, hex('#c88a4a')); pset(x + 7, y - 6, hex('#c88a4a')); pset(x + 5, y - 3, hex('#5a3a20'));
    for (let k = -2; k < 3; k += 2) pset(x + k, y - 2, hex('#a86a34')); const c = Math.sin(t * 1.6); linea(x - 5, y - 1, x - 9, y + 2 + Math.round(c * 2), hex('#c88a4a')); }
  // las gallinas que picotean
  i_gallina(R, t, 108, 140, 152, 0, hex('#f0ece0')); i_gallina(R, t + 3, 186, 214, 158, 1, hex('#b8683a'));
  // el humo de la cocina por el tejado
  i_humo(R, t, 22, 40, 6, 22, tarde ? [hex('#c8a0a0'), hex('#a88898')] : [hex('#e8eef4'), hex('#c8d4e0')], 0.3, 20);
  // la lámpara de la casa (encendida al atardecer) y las mariposas
  if (tarde) i_brillo(R, 69, 113, 9, C.farolL, 0.7 + Math.sin(t * 9) * 0.08);
  for (let k = 0; k < 2; k++) { const x = Math.round(118 + k * 92 + Math.sin(t * 0.9 + k * 3) * 12), y = Math.round(118 + Math.cos(t * 1.3 + k) * 6), a = Math.sin(t * 14 + k) > 0, c = k ? hex('#f8f0b0') : hex('#f4f4f4');
    pset(x, y, hex('#3a2a2a')); pset(x - 1, y - (a ? 1 : 0), c); pset(x + 1, y - (a ? 1 : 0), c); if (a) { pset(x - 1, y - 2, c); pset(x + 1, y - 2, c); } }
  // el brillo del mar por la puerta de luna
  for (let i = 0; i < 6; i++) { const y = 86 + (i * 3) % 13, x = Math.round(162 + ((h(i, 4) * 28 + t * (3 + i)) % 28)); if (Math.hypot(x - 176, y - 104) < 19 && Math.sin(t * 2 + i) > -0.3) { pset(x, y, P.marL); pset(x + 1, y, P.marL); } }
  return { suelo: 154, libre: [30, 250], horizonte: 58, sol: P.sol, veranda: { x: [0, 104], suelo: 140 }, puertaCasa: [64, 84], escalon: [62, 90], puertaLuna: { centro: [176, 104], r: 20, suelo: 125 },
    pozo: [150, 146], arbol: { tronco: 270, copa: [216, 48, 320, 108] }, jaula: [232, 120], maceta: [126, 136], muro: [70, 125] };
}

// la tinaja de agua con hojas de loto (casa general, por delante)
function i_casaDelante(R, t, o) {
  const K = i_CAL, { rect, pset, disco, poligono } = R, x = 14, b = 180;
  for (let y = b - 26; y <= b; y++) { const w = Math.round(18 - Math.abs(y - (b - 14)) * 0.35); for (let xx = x - w; xx <= x + w; xx++) { const l = (xx - x) / w; pset(xx, y, l < -0.5 ? hex('#8a5a32') : l > 0.5 ? hex('#4a2c18') : (y + xx) % 9 === 0 ? hex('#5a3820') : hex('#6e4426')); } }
  rect(x - 16, b - 27, x + 16, b - 25, hex('#9a6a3a')); rect(x - 14, b - 26, x + 14, b - 26, hex('#2a4a4a'));
  for (let k = 0; k < 4; k++) { const lx = x - 10 + k * 7, ly = b - 30 - (k % 2) * 4 + Math.round(Math.sin(t * 1.1 + k) * 0.6); disco(lx, ly, 4, K.hojaS); disco(lx, ly - 1, 3, K.hojaL); pset(lx, ly - 1, K.hoja); rect(lx, ly + 3, lx, b - 26, K.hojaS); }
  { const fx = x + 3, fy = b - 42 + Math.round(Math.sin(t * 0.9) * 0.6); rect(fx, fy + 3, fx, b - 30, K.hojaS); poligono([[fx - 3, fy + 3], [fx, fy - 3], [fx + 3, fy + 3]], hex('#f0a8c0')); pset(fx, fy, hex('#fff0f4')); pset(fx - 2, fy + 2, hex('#d07898')); }
}

function i_casaCerca(R, t, o) {
  const tarde = o.hora === 'atardecer', P = tarde ? i_TARDE : i_DIA, K = i_CAL, { rect, pset, disco, poligono, linea } = R;
  const SOL = tarde ? [222, 90] : [214, 30];
  R.copiar(i_capa(R, 'I-casaC-cielo-' + tarde, () => {
    i_degradado(R, 0, 0, 319, 179, P.cielo); i_degradado(R, 0, 0, 319, 96, P.cielo);
    i_brillo(R, SOL[0], SOL[1], tarde ? 46 : 28, P.solC[1], 0.55); disco(SOL[0], SOL[1], tarde ? 10 : 7, P.solC[1]); disco(SOL[0] - 1, SOL[1] - 1, tarde ? 8 : 5, P.solC[0]);
    for (let x = 118; x <= 206; x++) { const y = Math.round(96 - 9 * Math.sin(Math.PI * (x - 118) / 88) - 3 * h(x >> 2, 3, 4)); rect(x, y, x, 96, (x >> 1) % 5 === 0 ? P.lejos[0] : P.lejos[1]); }
    for (let x = 236; x <= 319; x++) { const y = Math.round(96 - 5 * Math.sin(Math.PI * (x - 236) / 100) - h(x >> 2, 5, 4)); rect(x, y, x, 96, P.lejos[0]); }
    if (tarde) rect(SOL[0] - 12, 95, SOL[0] + 12, 96, P.solC[1]);
  }));
  i_nubes(R, t, [[24, 1.1, 0.6, 3, 41], [40, 2.2, 0.85, 3, 51], [58, 3.6, 1.1, 2, 61]], P.nubes);
  i_aves(R, t, 5, 50, P.ave, 4);
  i_mar(R, t, 96, 132, P.mar, P.marL, [SOL[0], tarde ? 14 : 8], 100, 319);
  { const x = 330 - ((t * 3 + 80) % 240); i_juncoLejos(R, x, 112, 1.5, hex('#3a2a20'), tarde ? hex('#9a3a32') : C.velaRojaS, hex('#4a1a14'));
    const x2 = 150 + ((t * 2) % 180), y2 = 122; rect(Math.round(x2) - 5, y2 - 1, Math.round(x2) + 5, y2, hex('#4a3020')); rect(Math.round(x2) - 3, y2 - 3, Math.round(x2) - 1, y2 - 2, hex('#2a2a30')); linea(Math.round(x2) + 5, y2 - 1, Math.round(x2) + 9 + Math.round(Math.sin(t * 3) * 2), y2 + 2, hex('#6a4a2a')); }
  i_pegar(R, i_capa(R, 'I-casaC-terraza-' + tarde, () => {
    // la playa, la aldea de pescadores y la ladera
    for (let y = 126; y <= 134; y++) for (let x = 104; x <= 319; x++) R.buf[y * 320 + x] = y < 128 ? (h(x >> 1, y, 2) < 0.5 ? hex('#f4ecd0') : C.arena) : h(x >> 2, y, 3) < 0.25 ? C.arenaS : C.arena;
    for (const [x, w] of [[176, 14], [196, 12], [232, 16], [258, 12], [284, 14]]) { rect(x, 121, x + w, 129, hex('#e8e0cc')); rect(x + w - 2, 121, x + w, 129, hex('#c8bca0')); poligono([[x - 2, 121], [x + w / 2, 116], [x + w + 2, 121]], K.teja); rect(x - 2, 121, x + w + 2, 121, K.tejaS); rect(x + 3, 124, x + 5, 129, K.interior); }
    for (const x of [214, 222, 300]) { rect(x, 120, x, 129, K.maderaS); } linea(214, 121, 222, 122, hex('#8a7a6a')); for (let k = 0; k < 8; k++) linea(214 + k, 121, 214 + k, 125 + (k % 3), hex('#8a7a6a'));
    for (const [x, c] of [[150, hex('#5a3a22')], [246, hex('#6a4428')]]) { poligono([[x - 6, 130], [x + 6, 130], [x + 4, 133], [x - 4, 133]], c); rect(x - 6, 129, x + 6, 129, hex('#9a7a4a')); }
    for (let x = 104; x <= 319; x++) { const top = Math.round(136 - 4 * Math.sin(x * 0.05) - 3 * h(x >> 2, 6, 4) + (x < 150 ? (150 - x) * 0.2 : 0)); for (let y = top; y <= 140; y++) pset(x, y, y === top ? K.hojaL : h(x >> 1, y, 7) < 0.3 ? K.hojaS : K.hoja); }
    for (const [x, y] of [[132, 128], [168, 131], [310, 130]]) { i_copa(R, x, y, 8, 6, [K.hojaS, K.hoja, K.hojaL, K.hojaLL], x); }
    // el suelo de la terraza (losas grandes)
    i_losas(R, 0, 152, 319, 179, [K.piedra, K.piedraS, K.piedraL, K.musgo], 9, 120);
    // el pretil de ladrillo con su albardilla y las macetas
    for (let y = 140; y <= 152; y++) for (let x = 104; x <= 319; x++) { const fila = (y - 140) >> 2; R.buf[y * 320 + x] = (y - 140) % 4 === 3 || (x + fila * 4) % 9 === 0 ? K.ladrS : h(x >> 3, fila, 21) < 0.3 ? K.ladrL : K.ladr; }
    rect(104, 137, 319, 139, K.tejaS); for (let x = 104; x < 320; x += 4) { rect(x, 137, x + 2, 138, K.teja); pset(x + 1, 137, K.tejaL); } rect(104, 152, 319, 152, hex('#4a463e'));
    for (const [x, c] of [[146, hex('#f05a4a')], [190, hex('#f4d040')], [276, hex('#f05a4a')]]) { poligono([[x - 4, 129], [x + 4, 129], [x + 3, 136], [x - 3, 136]], hex('#a85a3a')); rect(x - 4, 129, x + 4, 129, hex('#c87a4a')); rect(x + 2, 130, x + 3, 135, hex('#7a3a22'));
      i_copa(R, x, 125, 5, 4, [K.hojaS, K.hoja, K.hojaL, K.hojaLL], x + 3); for (let k = 0; k < 4; k++) pset(x - 3 + k * 2, 123 + (k % 2) * 2, c); }
    // la mesita de té en la terraza
    { const x = 244, b = 164; rect(x - 14, b - 12, x + 14, b - 10, K.maderaL); rect(x - 14, b - 9, x + 14, b - 8, K.madera); rect(x - 13, b - 7, x - 11, b, K.maderaS); rect(x + 11, b - 7, x + 13, b, K.maderaS); rect(x - 15, b + 1, x + 15, b + 1, hex('#5a564c'));
      disco(x - 4, b - 15, 3, hex('#e8ecf0')); rect(x - 7, b - 13, x - 1, b - 12, hex('#e8ecf0')); rect(x - 5, b - 19, x - 3, b - 18, K.azulejo); linea(x - 1, b - 16, x + 2, b - 18, hex('#e8ecf0')); pset(x - 6, b - 15, K.azulejo); pset(x - 2, b - 15, K.azulejo);
      for (const cx of [x + 5, x + 9]) { rect(cx - 1, b - 13, cx + 1, b - 12, hex('#e8ecf0')); pset(cx, b - 13, hex('#a8b860')); } }
    // la casa de cerca: alero de teja con canecillos, fachada, puerta, tiras rojas, ventana y columna de esquina
    i_tejado(R, 0, 108, 24, 46, 2.4, [K.teja, K.tejaS, K.tejaL], false);
    rect(0, 49, 112, 55, K.maderaS); for (let x = 2; x < 112; x += 6) { rect(x, 50, x + 3, 53, K.madera); pset(x, 50, K.maderaL); } rect(0, 55, 112, 56, hex('#2a1a10'));
    for (let y = 57; y <= 156; y++) for (let x = 0; x <= 104; x++) R.buf[y * 320 + x] = y < 126 ? (h(x >> 3, y >> 2, 25) > 0.84 ? K.calS : y < 64 && i_b4(x, y) < (64 - y) / 8 ? K.calS : K.cal) : ((y - 126) % 4 === 3 || (x + ((y - 126) >> 2) * 5) % 10 === 0 ? K.ladrS : h(x >> 2, y >> 2, 26) < 0.3 ? K.ladrL : K.ladr);
    rect(100, 57, 107, 156, C.lacaS); rect(101, 57, 105, 156, C.laca); rect(101, 57, 101, 156, hex('#d05a4a')); rect(98, 150, 109, 156, K.piedra); rect(98, 150, 109, 150, K.piedraL); rect(98, 57, 109, 60, C.dorado);
    rect(0, 157, 110, 157, hex('#4a463e'));
    for (let x = 0; x <= 98; x++) if (h(x >> 1, 3, 28) < 0.3) { const l = 4 + Math.round(h(x, 4, 28) * 14); for (let y = 57; y < 57 + l; y++) if (i_b4(x, y) < 0.5 - (y - 57) / (l * 2)) pset(x, y, K.calSS); }
    for (let y = 60; y <= 124; y++) for (let x = 0; x <= 98; x++) { const n = h(x >> 4, y >> 3, 29); if (n > 0.78 && i_b4(x, y) < (n - 0.78) * 3) pset(x, y, K.calS); }
    { const x = 18, y = 64; pset(x, y - 1, K.maderaS); poligono([[x - 9, y + 6], [x, y], [x + 9, y + 6]], C.bambu); for (let k = -7; k <= 7; k += 3) linea(x, y + 1, x + k, y + 6, C.bambuS); rect(x - 9, y + 6, x + 9, y + 6, C.bambuS); }
    linea(52, 58, 88, 58, hex('#5a4a3a')); for (let k = 0; k < 6; k++) { const fx = 55 + k * 6, fy = 59; linea(fx, 58, fx, fy + 1, hex('#5a4a3a')); rect(fx - 1, fy + 2, fx + 1, fy + 8, hex('#b8a888')); rect(fx + 1, fy + 2, fx + 1, fy + 8, hex('#8a7a5a')); pset(fx, fy + 9, hex('#8a7a5a')); pset(fx - 1, fy + 10, hex('#8a7a5a')); pset(fx + 1, fy + 10, hex('#8a7a5a')); pset(fx, fy + 4, hex('#2a2a2a')); }
    // la ventana de celosía
    rect(8, 78, 30, 104, K.papel); for (let y = 78; y <= 104; y++) for (let x = 8; x <= 30; x++) if (h(x, y, 27) < 0.07) pset(x, y, hex('#d8c498')); i_celosia(R, 8, 78, 30, 104, K.maderaS, K.madera, 4); rect(6, 105, 32, 107, K.piedraL);
    // la puerta: marco, dintel tallado, tira roja de arriba y las de los lados con trazos dorados (sin letras)
    rect(38, 110, 78, 156, K.maderaS); rect(42, 118, 74, 156, K.interior); rect(36, 110, 80, 117, K.madera); rect(36, 110, 80, 110, K.maderaL); for (let x = 40; x < 78; x += 4) { pset(x, 113, C.dorado); pset(x + 2, 114, C.doradoL); }
    rect(46, 102, 70, 108, C.laca); rect(46, 102, 70, 102, hex('#d05a4a')); for (let x = 49; x < 68; x += 5) { rect(x, 104, x + 2, 104, C.dorado); pset(x + 1, 106, C.dorado); }
    for (const sx of [30, 82]) { rect(sx, 118, sx + 5, 150, C.laca); rect(sx, 118, sx, 150, hex('#d05a4a')); rect(sx + 5, 118, sx + 5, 150, C.lacaS); for (let y = 121; y < 148; y += 5) { rect(sx + 2, y, sx + 3, y, C.dorado); pset(sx + 2 + (y % 2), y + 2, C.dorado); } }
    // el interior: suelo, la mesa con la lámpara, una puerta del fondo con luz y las hojas abiertas con sus clavos
    for (let y = 118; y <= 156; y++) for (let x = 42; x <= 74; x++) if (i_b4(x, y) < 0.12 + (y > 146 ? 0.2 : 0)) pset(x, y, hex('#3a2a1e'));
    rect(56, 124, 66, 140, hex('#5a6a4a')); rect(57, 125, 65, 139, hex('#8aa06a')); for (let y = 126; y < 139; y += 3) rect(57, y, 65, y, hex('#6a8a52'));
    rect(48, 140, 68, 142, K.madera); rect(48, 140, 68, 140, K.maderaL); rect(50, 143, 51, 152, K.maderaS); rect(65, 143, 66, 152, K.maderaS);
    rect(42, 118, 47, 156, K.madera); rect(69, 118, 74, 156, K.madera); for (let y = 122; y < 154; y += 5) { pset(44, y, C.dorado); pset(71, y, C.dorado); } rect(47, 118, 47, 156, K.maderaS); rect(69, 118, 69, 156, K.maderaS);
    rect(36, 156, 80, 158, K.piedraL); rect(36, 158, 80, 158, K.piedraS);
    // la escoba apoyada y un cesto
    linea(88, 124, 92, 154, K.maderaL); poligono([[89, 150], [95, 150], [97, 157], [87, 157]], C.bambu); for (let k = 0; k < 4; k++) linea(89 + k * 2, 151, 88 + k * 3, 157, C.bambuS);
    { const x = 18, b = 158; poligono([[x - 7, b - 9], [x + 7, b - 9], [x + 5, b], [x - 5, b]], C.bambu); for (let y = b - 8; y < b; y += 2) rect(x - 6, y, x + 6, y, C.bambuS); rect(x - 7, b - 10, x + 7, b - 9, C.bambuS);
      for (let k = 0; k < 3; k++) { rect(x - 4 + k * 3, b - 12, x - 1 + k * 3, b - 11, hex('#9ab0c0')); pset(x - 4 + k * 3, b - 12, hex('#d8e4ec')); } }
    if (tarde) i_entibiar(R.buf, hex('#f09050'), 0.18);
  }));
  // ── la vida ──
  // el humo de la aldea, la tetera que humea y el farol que se mece
  i_humo(R, t, 202, 116, 5, 24, tarde ? [hex('#d8b0a8'), hex('#b898a0')] : [hex('#e8eef4'), hex('#c8d4e0')], 0.25, 60);
  i_humo(R, t, 240, 145, 4, 12, [hex('#f4f4f4'), hex('#dce4ec')], 0.6, 100);
  i_farol(R, 94, 56, 6, 5, t, C.farol, tarde);
  if (tarde) i_brillo(R, 58, 136, 12, C.farolL, 0.6 + Math.sin(t * 8) * 0.06);
  // el perro que duerme junto a la puerta (respira y mueve la cola)
  { const x = 22, y = 166, r = Math.sin(t * 2) > 0 ? 1 : 0; rect(x - 7, y - 4 - r, x + 4, y, hex('#d8a868')); rect(x - 7, y - 4 - r, x + 4, y - 4 - r, hex('#eac48a')); rect(x + 3, y - 5, x + 9, y, hex('#d8a868')); rect(x + 8, y - 2, x + 10, y, hex('#c89858'));
    pset(x + 4, y - 6, hex('#a87840')); pset(x + 5, y - 6, hex('#a87840')); pset(x + 7, y - 3, hex('#3a2a1a')); pset(x + 10, y - 1, hex('#2a1a12')); rect(x - 8, y + 1, x + 10, y + 1, hex('#6a665a'));
    const c = Math.round(Math.sin(t * 5) * 2); linea(x - 7, y - 2, x - 11, y - 3 + c, hex('#d8a868')); }
  return { suelo: 160, libre: [30, 230], horizonte: 96, sol: SOL, puerta: [42, 74], umbral: 156, pretil: { x: [104, 320], alto: 137 }, mesita: [244, 164], farol: [94, 68], perro: [22, 166] };
}

// las cañas de bambú del borde derecho (casa cerca, por delante)
function i_casaCercaDelante(R, t, o) {
  const K = i_CAL, { rect, pset, linea } = R;
  for (const [x, y0, w] of [[300, 52, 3], [312, 64, 4]]) { const s = (y) => Math.round(Math.sin(t * 0.9 + x) * (180 - y) / 60);
    for (let y = y0; y < 180; y++) { const dx = s(y); rect(x + dx, y, x + dx + w - 1, y, (y - y0) % 22 === 0 ? K.hojaS : hex('#6a9a3a')); pset(x + dx, y, hex('#9ac85a')); pset(x + dx + w - 1, y, hex('#3a6a2a')); }
    for (let k = 0; k < 6; k++) { const ny = y0 + 6 + k * 20, dx = s(ny), dir = k % 2 ? 1 : -1, b = Math.round(Math.sin(t * 1.7 + k + x) * 1.5);
      linea(x + dx + 1, ny, x + dx + 1 + dir * 12, ny + 3 + b, K.hojaS); linea(x + dx + 1, ny + 1, x + dx + 1 + dir * 11, ny + 4 + b, K.hoja); linea(x + dx + 1, ny, x + dx + 1 + dir * 8, ny - 3 + b, K.hojaL); } }
}

const i_J = pal({ viga: '#2a1a12', vigaL: '#4a2e1e', panel: '#3a2218', panelS: '#26160e', panelL: '#5a3622', suelo: '#6a4428', sueloS: '#4a2c18', sueloL: '#8e6034', noche: '#141a36', nocheL: '#2a3462',
  tapete: '#2e5a3e', tapeteS: '#1e4029', tapeteL: '#4a7a54', fieltro: '#7a2a2a', fieltroS: '#561a1a', fieltroL: '#9a3e36', ficha: '#c8a070', fichaS: '#7a5a34', fichaL: '#ecd0a0', laton: '#c89a3a', latonS: '#8a6420', latonL: '#f4d878',
  piel: '#f0c8a0', ropa1: '#3a4a6a', ropa2: '#5a3a2a', ropa3: '#2a3a2a', ropa4: '#6a5a3a', humo: '#8a7a6a' });

function i_juego(R, t, o) {
  const J = i_J, { rect, pset, disco, poligono, linea } = R;
  R.copiar(i_capa(R, 'I-juego', () => {
    // el techo de vigas (tranquilo, bajo la barra del año)
    for (let y = 0; y <= 24; y++) for (let x = 0; x < 320; x++) R.buf[y * 320 + x] = y < 18 ? ((x + 4) % 26 < 3 ? J.vigaL : (y === 5 || y === 11) ? J.vigaL : (y === 6 || y === 12) ? hex('#1c100a') : h(x >> 2, y >> 1, 30) < 0.12 ? J.vigaL : J.viga) : y < 20 ? C.lacaS : y === 20 ? C.dorado : C.laca;
    for (let x = 6; x < 320; x += 13) pset(x, 22, C.doradoL);
    // la pared del fondo: zócalo de paneles, celosía y paños
    for (let y = 25; y <= 118; y++) for (let x = 0; x < 320; x++) R.buf[y * 320 + x] = y > 92 ? ((x % 24 === 0 || y === 93 || y === 117) ? J.panelS : (x % 24 === 2 || y === 95) ? J.panelL : J.panel) : (x % 8 === 0 ? hex('#5e1a16') : h(x >> 3, y >> 2, 31) > 0.85 ? hex('#8a2a22') : h(x, y >> 3, 29) < 0.06 ? hex('#6a1e18') : x % 8 === 1 ? hex('#8a2e24') : hex('#7a221c'));
    // la ventana de celosía (la noche y los faroles lejanos asoman entre los listones)
    i_degradado(R, 30, 34, 96, 82, [J.noche, J.nocheL, hex('#3a3a6a')]); for (let x = 30; x <= 96; x++) { const y = Math.round(72 - 6 * h(x >> 3, 1, 32)); rect(x, y, x, 82, hex('#0e1226')); }
    i_celosia(R, 30, 34, 96, 82, J.panelS, J.vigaL, 6);
    // el biombo lacado con nubes doradas sobre la mesa de contar
    rect(118, 28, 202, 88, C.lacaS); rect(120, 30, 200, 86, C.laca); for (const xx of [146, 174]) rect(xx, 30, xx + 1, 86, C.dorado);
    for (const [cx, cy] of [[132, 46], [160, 40], [188, 50], [134, 72], [186, 74]]) { for (let a = 0; a < 9; a += 0.3) pset(Math.round(cx + Math.cos(a) * a * 0.9), Math.round(cy + Math.sin(a) * a * 0.6), C.dorado); rect(cx - 6, cy + 5, cx + 7, cy + 5, C.dorado); }
    disco(160, 64, 9, C.dorado); disco(160, 64, 7, C.laca); rect(158, 62, 162, 66, C.dorado); rect(159, 63, 161, 65, C.lacaS); rect(116, 26, 204, 28, C.dorado); rect(116, 88, 204, 89, C.dorado);
    // las columnas rojas con sus basas
    for (const x of [18, 108, 212, 302]) { rect(x - 4, 25, x + 4, 118, C.lacaS); rect(x - 3, 25, x + 2, 118, C.laca); rect(x - 3, 25, x - 2, 118, hex('#d05a4a')); rect(x - 5, 25, x + 5, 27, C.dorado); rect(x - 5, 112, x + 5, 118, i_CAL.piedra); rect(x - 5, 112, x + 5, 112, i_CAL.piedraL); }
    // el altar del dios de la riqueza: hornacina, figura dorada sentada, naranjas, incensario, velas
    rect(236, 50, 280, 86, C.lacaS); rect(238, 54, 278, 84, hex('#2a1410')); poligono([[232, 54], [258, 46], [284, 54]], i_CAL.teja); rect(232, 53, 284, 54, i_CAL.tejaS);
    { const x = 258; disco(x, 64, 4, C.dorado); rect(x - 7, 68, x + 7, 80, C.dorado); rect(x - 7, 68, x - 6, 80, C.doradoL); rect(x + 5, 68, x + 7, 80, hex('#a87a28')); rect(x - 5, 58, x + 5, 60, hex('#2a2a2a')); pset(x - 2, 64, hex('#6a4a20')); pset(x + 2, 64, hex('#6a4a20')); rect(x - 3, 74, x + 3, 76, C.laca); }
    rect(228, 86, 288, 89, C.laca); rect(228, 86, 288, 86, hex('#d05a4a')); rect(230, 90, 286, 92, C.lacaS); rect(232, 92, 234, 116, C.lacaS); rect(282, 92, 284, 116, C.lacaS); rect(236, 92, 280, 96, C.laca); for (let x = 240; x < 278; x += 6) pset(x, 94, C.dorado);
    for (const [x, n] of [[244, 3], [272, 3]]) { rect(x - 4, 84, x + 4, 85, hex('#e8ecf0')); for (let i = 0; i < n; i++) disco(x - 2 + i * 2, 82, 1.4, hex('#f0902a')); disco(x, 80, 1.4, hex('#f0902a')); }
    rect(254, 80, 262, 85, J.laton); rect(254, 80, 262, 80, J.latonL);
    for (const x of [238, 278]) { rect(x - 1, 74, x + 1, 85, hex('#d82a2a')); rect(x - 2, 85, x + 2, 86, J.laton); }
    // la mesa de fan-tan del fondo (sus jugadores son vida)
    rect(36, 106, 92, 108, J.tapete); rect(36, 106, 92, 106, J.tapeteL); rect(36, 109, 92, 111, C.lacaS); rect(38, 112, 39, 118, J.panelS); rect(89, 112, 90, 118, J.panelS);
    // la mesa elevada de contar: tarima de dos escalones, mostrador tallado y lo que hay encima
    rect(106, 110, 214, 113, J.sueloL); rect(106, 114, 214, 118, J.sueloS); rect(110, 118, 210, 120, J.sueloL); rect(110, 121, 210, 122, J.sueloS);
    rect(118, 96, 202, 110, C.lacaS); rect(118, 95, 202, 97, J.panelL); rect(118, 95, 202, 95, hex('#a87a4a'));
    for (const px of [122, 150, 178]) { rect(px, 99, px + 20, 108, C.laca); rect(px, 99, px + 20, 99, C.dorado); rect(px, 108, px + 20, 108, C.dorado); rect(px + 8, 102, px + 12, 105, C.dorado); }
    { const x = 124; rect(x, 88, x + 22, 94, J.panelS); rect(x + 1, 89, x + 21, 93, J.panelL); for (let k = 0; k < 10; k++) { rect(x + 2 + k * 2, 89, x + 2 + k * 2, 93, J.panelS); pset(x + 2 + k * 2, 89 + (k % 3), J.fichaL); pset(x + 2 + k * 2, 92 - (k % 2), J.fichaL); } rect(x + 1, 90, x + 21, 90, J.panelS); }
    for (let k = 0; k < 4; k++) for (let j = 0; j < 2 + (k * 3) % 4; j++) { rect(150 + k * 6, 93 - j * 2, 154 + k * 6, 94 - j * 2, j % 2 ? J.fichaS : J.ficha); pset(150 + k * 6, 93 - j * 2, J.fichaL); }
    { const x = 186; rect(x, 80, x, 94, J.latonS); rect(x - 7, 80, x + 7, 80, J.laton); linea(x - 7, 80, x - 9, 86, J.latonS); linea(x - 7, 80, x - 5, 86, J.latonS); rect(x - 10, 86, x - 4, 87, J.laton); linea(x + 7, 80, x + 5, 86, J.latonS); linea(x + 7, 80, x + 9, 86, J.latonS); rect(x + 4, 86, x + 10, 87, J.laton); rect(x - 2, 94, x + 2, 94, J.latonS); }
    rect(194, 86, 202, 94, hex('#3a1a12')); rect(194, 86, 202, 87, C.dorado); rect(197, 89, 199, 91, C.dorado);
    // el suelo de tablones encerados que fugan, la alfombra roja hasta la mesa, la escupidera
    for (let y = 119; y <= 179; y++) { const k = (y - 40) / 79;
      for (let x = 0; x < 320; x++) { const u = (x - 160) / k, tab = Math.floor(u / 12), fr = u / 12 - tab; let c = h(tab, 0, 33) < 0.3 ? J.sueloS : h(tab, 0, 33) > 0.8 ? J.sueloL : J.suelo;
        if (fr < 0.08) c = J.sueloS; else if (h(Math.floor(u / 3), y >> 1, 34) < 0.1) c = i_mez(c, J.sueloS, 0.5); if (Math.floor(y * 0.7 + tab * 13) % 37 === 0 && fr > 0.1) c = J.sueloS;
        if (Math.abs(u) < 26) { const borde = Math.abs(u) > 22; c = borde ? (Math.abs(u) > 24 ? C.dorado : C.lacaS) : ((Math.floor(y / 6) + Math.floor(u / 6)) % 2 === 0 && Math.abs(u) < 10 && y % 6 === 3 ? C.dorado : C.laca); if (!borde && i_b4(x, y) < 0.12) c = C.lacaS; }
        R.buf[y * 320 + x] = c; } }
    { const x = 104, b = 136; rect(x - 4, b - 5, x + 4, b, J.laton); rect(x - 3, b - 7, x + 3, b - 6, J.latonS); rect(x - 5, b - 8, x + 5, b - 8, J.latonL); rect(x - 3, b - 4, x - 2, b - 1, J.latonL); rect(x - 4, b + 1, x + 4, b + 1, J.sueloS); }
    // fichas caídas en el suelo
    for (const [x, y] of [[132, 166], [190, 172], [176, 140]]) { rect(x, y, x + 3, y + 1, J.ficha); pset(x, y, J.fichaL); rect(x, y + 2, x + 3, y + 2, J.sueloS); }
  }));
  // ── la vida ──
  // los faroles lejanos que parpadean tras la celosía
  for (let k = 0; k < 6; k++) { const x = 33 + ((k * 11) % 60), y = 70 + (k % 3) * 2; if (Math.sin(t * 2 + k * 1.9) > -0.6 && (x - 30) % 6 !== 0) pset(x, y, k % 2 ? C.farolL : C.farol); }
  // los jugadores del fondo alrededor del fan-tan (se inclinan, alzan el brazo), y el crupier que reparte con la varilla
  for (const [x, c, k] of [[44, J.ropa1, 0], [56, J.ropa2, 1], [72, J.ropa3, 2], [84, J.ropa4, 3]]) { const a = Math.max(0, Math.sin(t * 1.3 + k * 1.7)), dy = Math.round(Math.sin(t * 0.9 + k) * 0.6); i_figurita(R, x, 106 + dy, 11, c, J.piel, a > 0.8 ? 1 : 0, k % 2 ? -1 : 1, true); }
  { const u = (t * 0.7) % 1; linea(64, 104, Math.round(58 + u * 12), 106, J.fichaS); for (let i = 0; i < 4; i++) pset(Math.round(62 + u * 8) + i, 105, J.laton); }
  // las velas del altar, el incienso que sube y el fiel que se inclina
  for (const x of [238, 278]) { const f = Math.sin(t * 11 + x) > 0 ? 1 : 0; pset(x, 72 - f, C.fuegoL); pset(x, 73, C.fuego); i_brillo(R, x, 72, 6, C.farolL, 0.5); }
  i_humo(R, t, 258, 78, 6, 30, [hex('#9a8a7a'), hex('#6a5a50')], 0.25, 46);
  { const b = Math.max(0, Math.sin(t * 0.9)); i_figurita(R, 296, 116, 12, hex('#4a5a7a'), J.piel, b > 0.6 ? 1 : 0, -1); if (b > 0.6) pset(292, 106, C.fuegoL); }
  // la lámpara del mostrador
  { const f = Math.sin(t * 9) > 0.3 ? 1 : 0; rect(166, 90, 170, 94, J.latonS); rect(167, 88 - f, 169, 89, C.fuego); pset(168, 87 - f, C.fuegoL); i_brillo(R, 168, 88, 16, C.farolL, 0.5); }
  // el humo que flota en el aire
  for (let k = 0; k < 4; k++) { const cx = ((k * 97 + t * (3 + k)) % 380) - 30, cy = 40 + k * 12 + Math.sin(t * 0.4 + k) * 4;
    for (let y = Math.round(cy - 4); y <= cy + 4; y++) for (let x = Math.round(cx - 30); x <= cx + 30; x++) { if (x < 0 || x > 319 || y < 25) continue; const u = (x - cx) / 30, v = (y - cy) / 4; if (u * u + v * v < 1 && i_b4(x, y) < 0.1) pset(x, y, i_mez(R.pget(x, y), J.humo, 0.5)); } }
  // el gato junto a la tarima, que se lame la pata
  { const x = 222, y = 124, l = Math.sin(t * 3) > 0.3; rect(x - 3, y - 6, x + 3, y, hex('#2a2a30')); rect(x - 2, y - 9, x + 2, y - 6, hex('#2a2a30')); pset(x - 2, y - 10, hex('#2a2a30')); pset(x + 2, y - 10, hex('#2a2a30')); pset(x - 1, y - 8, hex('#c8e040')); pset(x + 1, y - 8, hex('#c8e040'));
    if (l) rect(x - 1, y - 6, x, y - 5, hex('#3a3a42')); linea(x + 3, y - 1, x + 7, y - 3 + Math.round(Math.sin(t * 2) * 2), hex('#2a2a30')); }
  // los faroles de la viga (se mecen y dan luz)
  for (const [x, r] of [[56, 6], [160, 5], [258, 6]]) i_farol(R, x, 24, x === 160 ? 4 : 6, r, t, C.farol, true);
  return { suelo: 156, libre: [118, 198], pasillo: [118, 198], mesaA: { x: [46, 114], centro: 80, tapete: [146, 152], detras: 156 }, mesaB: { x: [206, 274], centro: 240, tapete: [146, 152], detras: 156 },
    mostrador: { x: [118, 202], encimera: 95, tarima: 110 }, altar: [228, 288], ventana: [30, 34, 96, 82], faroles: [[56, 36], [160, 34], [258, 36]], delante: 168 };
}

// una mesa de juego por delante de los jugadores: tapete (o.tipo 'fantan' verde | 'dados' rojo) con sus objetos
function i_mesaJuego(R, cx, t, tipo) {
  const J = i_J, { rect, pset, disco, poligono, linea } = R, x0 = cx - 34, x1 = cx + 34, yb = 146, yf = 152, [c, cS, cL] = tipo === 'dados' ? [J.fieltro, J.fieltroS, J.fieltroL] : [J.tapete, J.tapeteS, J.tapeteL];
  rect(x0 + 4, 166, x1 + 4, 168, hex('#2e1c10'));
  for (const lx of [x0 + 2, x1 - 4]) { rect(lx, 157, lx + 3, 166, i_CAL.maderaS); rect(lx, 157, lx, 166, i_CAL.madera); }
  rect(x0, yb - 1, x1, yf, i_CAL.maderaS); rect(x0 + 2, yb, x1 - 2, yf - 1, c);
  for (let y = yb; y < yf; y++) for (let x = x0 + 2; x <= x1 - 2; x++) if (h(x >> 1, y, 35) < 0.15) pset(x, y, cS); else if (y === yb) pset(x, y, cL);
  rect(x0, yb - 1, x1, yb - 1, i_CAL.maderaL); rect(x0 - 1, yf, x1 + 1, yf + 1, i_CAL.maderaL); rect(x0, yf + 2, x1, yf + 5, C.lacaS); rect(x0, yf + 3, x1, yf + 3, C.laca); for (let x = x0 + 4; x < x1; x += 8) pset(x, yf + 4, C.dorado);
  const pila = (x, y, n, sem) => { for (let j = 0; j < n; j++) { rect(x - 2, y - j, x + 2, y - j, j % 2 ? J.fichaS : J.ficha); pset(x - 2, y - j, J.fichaL); } rect(x - 1, y - n, x + 1, y - n, J.fichaL); };
  if (tipo === 'dados') {
    // el cubilete de bambú, los tres dados (un punto rojo cada uno), las fichas, la taza humeante y la vela
    rect(x0 + 8, yb - 8, x0 + 13, yf - 2, C.bambu); rect(x0 + 8, yb - 8, x0 + 8, yf - 2, hex('#e0c890')); rect(x0 + 13, yb - 8, x0 + 13, yf - 2, C.bambuS); rect(x0 + 8, yb - 5, x0 + 13, yb - 5, C.bambuS); rect(x0 + 9, yb - 9, x0 + 12, yb - 9, hex('#3a2a1a'));
    const r = Math.round(Math.sin(t * 0.5) * 0.6);
    for (const [dx, dy] of [[cx - 6, yb + 2], [cx - 1 + r, yb + 3], [cx + 3, yb + 1]]) { rect(dx, dy, dx + 2, dy + 2, hex('#f4f0e8')); rect(dx, dy + 2, dx + 2, dy + 2, hex('#c8c0b0')); pset(dx + 1, dy + 1, C.sello); }
    pila(cx + 14, yf - 2, 4); pila(cx + 20, yf - 2, 6); pila(cx - 16, yf - 1, 3);
    rect(x1 - 9, yb - 2, x1 - 5, yb + 1, hex('#e8ecf0')); rect(x1 - 9, yb - 2, x1 - 5, yb - 2, i_CAL.azulejo); i_humo(R, t, x1 - 7, yb - 4, 3, 10, [hex('#e8e0d8'), hex('#a8988a')], 0.5, 120);
    rect(x0 + 2, yb - 3, x0 + 5, yb, J.laton); rect(x0 + 3, yb - 9, x0 + 4, yb - 4, hex('#f4ecd8')); const f = Math.sin(t * 10 + cx) > 0 ? 1 : 0; pset(x0 + 3 + f, yb - 10, C.fuego); pset(x0 + 3, yb - 11 - f, C.fuegoL); i_brillo(R, x0 + 3, yb - 10, 12, C.farolL, 0.45);
  } else {
    // el fan-tan: el cuadro marcado, el montón de monedas de cobre con su agujero, el cuenco boca abajo, la varilla y las fichas
    rect(cx - 9, yb + 1, cx + 9, yb + 1, cL); rect(cx - 10, yf - 2, cx + 10, yf - 2, cL); linea(cx - 9, yb + 1, cx - 10, yf - 2, cL); linea(cx + 9, yb + 1, cx + 10, yf - 2, cL);
    for (let k = 0; k < 14; k++) { const mx = Math.round(cx - 4 + h(k, 1, 36) * 9), my = Math.round(yb + 2 + h(k, 2, 36) * 3) - (k > 9 ? 1 : 0); rect(mx, my, mx + 1, my, J.laton); pset(mx + (k % 2), my - 1, k % 3 ? J.latonL : J.latonS); }
    const g = Math.floor(t * 3) % 14; pset(Math.round(cx - 4 + h(g, 1, 36) * 9), Math.round(yb + 1 + h(g, 2, 36) * 3), hex('#ffffff'));
    { const bx = cx + 18; for (let y = -6; y <= 0; y++) { const w = Math.round(Math.sqrt(1 - (y / 7) ** 2) * 6); rect(bx - w, yb + 2 + y, bx + w, yb + 2 + y, y < -3 ? J.latonL : J.laton); } rect(bx - 6, yb + 2, bx + 6, yb + 3, J.latonS); rect(bx - 1, yb - 6, bx + 1, yb - 5, J.latonS); }
    linea(x0 + 6, yf - 1, cx - 12, yb + 1, J.fichaS); pset(cx - 12, yb + 1, J.fichaL);
    pila(x0 + 8, yf - 2, 5); pila(x0 + 14, yf - 1, 3); pila(x1 - 8, yf - 1, 7); pila(x1 - 2, yf - 2, 2);
  }
}

function i_juegoDelante(R, t, o) { i_mesaJuego(R, 80, t, 'fantan'); i_mesaJuego(R, 240, t, 'dados'); }

// LA MESA DEL FONDO de cerca (juego 'cerca'): tres términos. Al fondo, por una PUERTA DE LUNA, la sala de juego que se
// adivina (techo de vigas con farolillos, ventanas de papel con sombras que pasan, la jaula del cajero, la mesa de fan-tan
// con jugadores pequeños, el crupier que reparte, una moza que cruza con la bandeja); colgada en la puerta, la gran
// moneda de la suerte (153, 62) con su borla. En medio, la pared de madera con vetas y zócalo de cuarterones: a la
// izquierda la ventana de celosía con la luna y el biombo BAJO de tres hojas (grulla, ciruelo, nubes), a la derecha el
// rollo pintado, los estantes con cajas, tarros, el sapo de la fortuna y el altarcillo con sus velas, la columna roja y
// el jarrón de porcelana; dos faroles grandes; el gato que duerme y la escupidera en el suelo. Delante, el mostrador
// (i_juegoCercaDelante). Suelo 158 (quien cuenta, detrás del mostrador); los lados, suelo 172.
function i_juegoCerca(R, t, o) {
  const J = i_J, K = i_CAL, { rect, pset, disco, linea } = R;
  const GX = 153, GY = 92, GR = 44;                       // la puerta de luna: centro y radio del hueco
  // ── la sala del fondo (fija), que solo se ve por la puerta ──
  R.copiar(i_capa(R, 'I-juegoC-sala', () => {
    i_degradado(R, 0, 0, 319, 72, [hex('#120a08'), hex('#22140e'), hex('#3a2216')]);
    for (let k = -7; k <= 7; k++) linea(GX + k * 7, 72, GX + k * 26, 30, J.viga);
    for (const y of [46, 56, 65]) { rect(0, y, 319, y, J.vigaL); rect(0, y + 1, 319, y + 1, J.viga); }
    // la pared del fondo con sus ventanas de papel encendidas y la jaula del cajero
    rect(0, 72, 319, 98, hex('#4a2a1a')); for (let y = 72; y <= 98; y++) for (let x = 0; x < 320; x++) if (h(x >> 1, y >> 2, 51) < 0.12) pset(x, y, hex('#3a2014'));
    rect(0, 72, 319, 73, hex('#2a160c'));
    for (const [a, b] of [[110, 134], [172, 196]]) { rect(a, 76, b, 93, hex('#f0c878')); i_brillo(R, (a + b) / 2, 84, 20, hex('#f8d890'), 0.35); i_celosia(R, a, 76, b, 93, hex('#3a2014'), hex('#a86a3a'), 4); }
    rect(139, 77, 167, 98, hex('#2a160c')); rect(141, 79, 165, 98, hex('#5a3a22')); for (let x = 142; x <= 164; x += 3) rect(x, 79, x, 97, J.latonS); rect(141, 86, 165, 86, J.laton); rect(141, 79, 165, 79, J.latonL);
    rect(146, 90, 160, 92, hex('#c8a070')); for (const x of [148, 152, 156]) { rect(x, 88, x + 1, 89, J.ficha); }
    for (const x of [104, 136, 170, 202]) { rect(x, 72, x + 3, 98, C.lacaS); rect(x, 72, x, 98, C.laca); }
    // el suelo de la sala: tablones que se van al fondo, con la alfombra roja
    for (let y = 99; y <= 179; y++) { const k = (y - 72) / 27; for (let x = 0; x < 320; x++) { const u = (x - GX) / k, tb = Math.floor(u / 9), fr = u / 9 - tb;
      R.buf[y * 320 + x] = fr < 0.1 ? J.sueloS : h(tb, 3, 52) < 0.3 ? J.sueloS : h(tb, 3, 52) > 0.82 ? J.sueloL : J.suelo; } }
    for (let y = 99; y <= 179; y++) { const k = (y - 72) / 27, w = Math.round(14 * k); rect(GX - w, y, GX + w, y, (y & 1) ? hex('#7a2420') : hex('#6a1e1a')); pset(GX - w, y, C.dorado); pset(GX + w, y, C.dorado); }
    for (const [x, y] of [[121, 84], [185, 84]]) for (let j = 0; j < 8; j++) pset(x + (j % 3) - 1, 104 + j * 3, hex('#9a7040'));   // el reflejo de las ventanas en la cera
  }));
  // ── la vida de la sala (por detrás de la pared, recortada por la puerta) ──
  R.recorte([110, 76, 196, 93]);
  for (let k = 0; k < 2; k++) { const u = ((t * 0.07 + k * 0.5) % 1), sx = Math.round(100 + u * 110), wx = k ? 172 : 110;   // sombras que pasan tras el papel
    if (sx > wx - 6 && sx < wx + 30) { disco(sx, 81, 2, hex('#a87a48')); for (let y = 83; y <= 93; y++) linea(sx - 2, y, sx + 2, y, hex('#a87a48')); } }
  R.recorte(null);
  for (const [x, k] of [[118, 0], [134, 1], [174, 2], [190, 3]]) i_farol(R, x, 66, 2, 2, t + k * 0.7, C.farol, true);
  const cr = Math.sin(t * 2.1), gana = Math.sin(t * 0.9) > 0.8;
  q_figurilla(R, 134, 104, 12, J.ropa1, 0.2, 1); q_figurilla(R, 172, 104, 12, J.ropa4, 0.3, -1);
  q_figurilla(R, 153, 103, 13, hex('#2a2a2a'), cr > 0 ? 0.8 : 0.1, cr > 0 ? 1 : -1);                    // el crupier aparta las fichas
  // la mesa de fan-tan con su tapete verde
  rect(126, 104, 180, 106, J.tapete); rect(126, 104, 180, 104, J.tapeteL); rect(127, 107, 179, 110, J.fieltro); rect(127, 110, 179, 110, J.fieltroS);
  for (const x of [129, 177]) rect(x, 111, x + 1, 116, J.viga); rect(130, 117, 178, 117, hex('#2a160c'));
  for (let i = 0; i < 9; i++) { const ox = 140 + i * 3 + Math.round(Math.sin(t * 2.1 + i) * (cr > 0 ? 1 : 0)); pset(ox, 105, J.fichaL); }
  pset(153, 103, C.doradoL);
  q_figurilla(R, 124, 122, 15, J.ropa2, gana ? 1 : 0.2, 1); q_figurilla(R, 184, 122, 15, J.ropa3, 0.25, -1);
  { const u = (t * 0.06) % 1, x = Math.round(120 + u * 70), pie = 130; q_figurilla(R, x, pie, 16, hex('#6a3a5a'), 0.9, 1);   // la moza con la bandeja de té
    rect(x + 1, pie - 13, x + 6, pie - 13, hex('#3a2014')); pset(x + 2, pie - 14, hex('#e8ecf0')); pset(x + 4, pie - 14, hex('#e8ecf0')); }
  for (let k = 0; k < 2; k++) { const cx = ((k * 70 + t * (3 + k)) % 140) + 85, cy = 84 + k * 18;           // humo de la sala
    for (let x = Math.round(cx - 18); x <= cx + 18; x++) for (let y = cy - 2; y <= cy + 2; y++) if (x > 105 && x < 201 && i_b4(x, y) < 0.12 && ((x - cx) / 18) ** 2 + ((y - cy) / 2.5) ** 2 < 1) pset(x, y, i_mez(R.pget(x, y), J.humo, 0.5)); }
  // ── la pared, la puerta de luna, el biombo, los estantes y el suelo (fijos; el hueco de la puerta, transparente) ──
  i_pegar(R, i_capa(R, 'I-juegoC-pared', () => {
    // el techo: vigas con sus cabezas (y 0–19) y, por debajo de las cifras del año, la banda lacada con greca dorada
    // (y 20–26; 18/12/2026: en y 12–18 la greca cruzaba las cifras de la barra del año)
    for (let y = 0; y <= 26; y++) for (let x = 0; x < 320; x++) R.buf[y * 320 + x] = y < 20 ? ((x + 7) % 30 < 3 ? J.vigaL : (x + 7) % 30 === 3 ? J.panelS : (y === 19 ? J.panelS : J.viga)) : y === 20 ? C.lacaS : y === 21 ? C.dorado : y === 26 ? C.lacaS : C.laca;
    for (let x = 52; x < 270; x++) { const g = (x - 52) % 8; if (g < 6) pset(x, 23, C.dorado); if (g === 0 || g === 5) { pset(x, 24, C.dorado); } if (g === 2) pset(x, 24, C.dorado); }
    // la pared de tablas con vetas y el zócalo de cuarterones
    for (let y = 27; y <= 140; y++) for (let x = 0; x < 320; x++) R.buf[y * 320 + x] = x % 16 === 0 ? J.panelS : x % 16 === 1 ? J.panelL : h(x >> 4, y >> 3, 53) < 0.1 ? i_mez(J.panel, J.panelS, 0.5) : J.panel;
    q_vetas(R, 0, 27, 319, 107, J.panelS, J.panelL, 3);
    rect(0, 106, 319, 108, J.viga); rect(0, 106, 319, 106, J.vigaL);
    for (let a = 2; a < 318; a += 26) { rect(a, 111, a + 22, 135, J.panelS); rect(a + 2, 113, a + 20, 133, hex('#442818')); rect(a + 2, 113, a + 20, 113, J.panelL); rect(a + 2, 113, a + 2, 133, J.panelL);
      rect(a + 5, 116, a + 17, 130, hex('#3a2014')); pset(a + 11, 123, C.dorado); }
    rect(0, 136, 319, 140, J.viga); rect(0, 136, 319, 136, J.vigaL);
    // la ventana con la luna y los tejados de la noche (el resto, en la vida)
    i_degradado(R, 8, 26, 56, 90, [J.noche, J.nocheL, hex('#3a3a6a')]);
    for (let x = 8; x <= 56; x++) { const y = Math.round(78 - 6 * h(x >> 3, 2, 38) - (x > 30 && x < 40 ? 7 : 0)); rect(x, y, x, 90, hex('#0e1226')); if (x % 9 === 3) rect(x, y - 3, x, y - 1, hex('#0e1226')); }
    rect(4, 92, 60, 95, J.vigaL); rect(4, 95, 60, 96, J.viga);
    // la puerta de luna: el aro tallado con sus remates dorados y la sombra abajo a la derecha
    for (let y = GY - 52; y <= GY + 52; y++) for (let x = GX - 52; x <= GX + 52; x++) { const d = Math.hypot(x - GX, y - GY); if (d < GR || d > GR + 7 || y > 140) continue;
      const an = Math.atan2(y - GY, x - GX), luz = Math.cos(an + 2.3); let c = d < GR + 1.2 ? (luz > 0 ? C.doradoL : C.dorado) : d > GR + 6 ? C.dorado : luz > 0.4 ? J.vigaL : luz < -0.5 ? hex('#160c08') : J.viga;
      if (d > GR + 2.5 && d < GR + 4.5 && Math.abs(((an / (Math.PI / 12)) % 1 + 1) % 1 - 0.5) < 0.12) c = C.dorado; pset(x, y, c); }
    rect(GX - 50, 136, GX + 50, 140, J.viga); rect(GX - 50, 136, GX + 50, 136, J.vigaL);   // el umbral
    // el biombo bajo de tres hojas, a la izquierda: grulla, ciruelo y nubes doradas
    for (const [a, b, s] of [[2, 32, 0], [34, 64, 1], [66, 96, 0]]) { const base = s ? C.lacaS : C.laca, sm = s ? hex('#4a0e12') : C.lacaS;
      rect(a - 1, 97, b + 1, 151, hex('#1e0c08')); rect(a, 98, b, 149, base); for (let y = 99; y <= 148; y++) for (let x = a + 1; x < b; x++) { const q = h(x >> 1, y >> 2, 54); if (q < 0.07) pset(x, y, sm); else if (q > 0.97) pset(x, y, i_mez(base, C.dorado, 0.3)); }
      rect(a, 98, b, 99, C.dorado); rect(a, 148, b, 149, C.dorado); rect(a, 98, a, 149, C.dorado); rect(b, 98, b, 149, i_mez(C.dorado, hex('#000000'), 0.3));
      rect(a + 2, 101, b - 2, 101, C.doradoL); rect(a + 2, 146, b - 2, 146, C.dorado); for (const x of [a + 3, b - 5]) { rect(x, 150, x + 2, 152, hex('#1e0c08')); } }
    for (let a = 0; a < 10; a += 0.3) { pset(Math.round(12 + Math.cos(a) * a * 0.8), Math.round(132 + Math.sin(a) * a * 0.5), C.dorado); pset(Math.round(80 + Math.cos(a) * a * 0.8), Math.round(112 + Math.sin(a) * a * 0.5), C.dorado); }
    rect(4, 139, 26, 139, C.dorado); rect(70, 119, 92, 119, C.dorado); rect(74, 121, 88, 121, C.doradoL);
    // la grulla (hoja 1)
    { const x = 16, y = 112; rect(x - 4, y, x + 4, y + 3, hex('#f0ece0')); rect(x - 4, y + 3, x + 2, y + 3, hex('#c8c0b0')); linea(x + 4, y, x + 7, y - 7, hex('#f0ece0')); pset(x + 7, y - 8, C.sello); pset(x + 8, y - 7, C.dorado);
      linea(x - 4, y + 1, x - 8, y - 3, hex('#2a2420')); linea(x - 1, y + 4, x - 2, y + 12, hex('#2a2420')); linea(x + 1, y + 4, x + 2, y + 12, hex('#2a2420')); linea(x - 3, y - 1, x - 9, y - 6, hex('#e0dcd0')); }
    // el ciruelo en flor (hoja 2)
    linea(36, 146, 44, 128, hex('#2a1410')); linea(44, 128, 56, 114, hex('#2a1410')); linea(44, 128, 40, 108, hex('#2a1410')); linea(50, 121, 60, 124, hex('#2a1410'));
    for (const [x, y] of [[40, 108], [43, 112], [56, 114], [52, 118], [60, 124], [47, 125], [41, 133], [58, 119], [38, 117]]) { pset(x, y, hex('#f4c8d0')); pset(x + 1, y, hex('#e88aa0')); pset(x, y + 1, hex('#e88aa0')); }
    // el rollo pintado: montañas, niebla y una barca (sin letras)
    { const a = 210, b = 232; linea(221, 20, a + 2, 25, hex('#2a1410')); linea(221, 20, b - 2, 25, hex('#2a1410')); pset(221, 20, C.dorado);
      rect(a - 1, 25, b + 1, 27, hex('#3a2014')); rect(a, 28, b, 84, hex('#e0d0a8')); rect(a + 2, 30, b - 2, 82, hex('#ece0c0'));
      for (let x = a + 2; x <= b - 2; x++) { const m1 = Math.round(52 - Math.abs(((x - a) % 13) - 6) * 2.2 - h(x >> 2, 1, 55) * 3), m2 = Math.round(66 - Math.abs(((x - a + 5) % 17) - 8) * 1.6);
        rect(x, m1, x, 60, hex('#8a9a90')); rect(x, m2, x, 72, hex('#5a6a64')); if (x % 2) pset(x, 61, hex('#f0ece0')); }
      rect(a + 2, 73, b - 2, 82, hex('#c8d0c8')); rect(a + 8, 76, a + 14, 77, hex('#3a2a20')); pset(a + 11, 74, hex('#3a2a20')); pset(b - 4, 80, C.sello);
      rect(a - 2, 84, b + 2, 86, hex('#3a2014')); rect(a - 3, 85, a - 2, 86, C.dorado); rect(b + 2, 85, b + 3, 86, C.dorado); }
    // los estantes: cajas lacadas, tarros azules y blancos, libros de cuentas, el sapo de la fortuna y el altarcillo
    rect(236, 34, 266, 134, hex('#26140c')); for (const y of [56, 80, 104, 128]) { rect(236, y, 266, y + 2, J.panelL); rect(236, y + 3, 266, y + 3, J.panelS); }
    rect(236, 34, 237, 134, J.vigaL); rect(265, 34, 266, 134, J.viga);
    for (const [x, y, w, hh, c] of [[239, 44, 10, 12, C.laca], [251, 48, 6, 8, hex('#2a2a2a')], [259, 46, 6, 10, hex('#3a6a5a')], [239, 70, 7, 10, hex('#e8ecf0')], [248, 72, 8, 8, C.laca], [258, 68, 6, 12, hex('#e8ecf0')]]) {
      rect(x, y, x + w, y + hh - 1, c); rect(x, y, x + w, y, i_mez(c, hex('#ffffff'), 0.3)); rect(x + w, y, x + w, y + hh - 1, i_mez(c, hex('#000000'), 0.35));
      if (c === hex('#e8ecf0')) { rect(x + 1, y + 3, x + w - 1, y + 4, K.azulejo); pset(x + 2, y + 6, K.azulejo); pset(x + w - 2, y + 7, K.azulejo); } else if (w > 7) rect(x + 2, y + 3, x + w - 2, y + 3, C.dorado); }
    for (let k = 0; k < 4; k++) { const x = 239 + k * 4; rect(x, 92, x + 3, 103, k % 2 ? hex('#3a4a6a') : hex('#5a3a2a')); rect(x, 92, x + 3, 92, hex('#d8c8a0')); }   // libros de cuentas
    { const x = 258; disco(x, 100, 3.5, hex('#c89a3a')); disco(x - 1, 99, 1.6, hex('#f4d878')); pset(x - 2, 97, hex('#1e1a1e')); pset(x + 1, 97, hex('#1e1a1e')); rect(x - 3, 103, x + 3, 103, hex('#8a6420')); disco(x + 3, 103, 1.4, C.dorado); }
    rect(238, 108, 264, 127, hex('#3a0e0e')); rect(238, 108, 264, 109, C.dorado); rect(246, 112, 256, 126, hex('#5a1414'));
    { const x = 251; disco(x, 115, 2, hex('#f0c8a0')); rect(x - 3, 117, x + 3, 125, hex('#c8a030')); rect(x - 3, 117, x + 3, 117, hex('#f4d878')); rect(x - 1, 112, x + 1, 113, hex('#1e1a1e')); pset(x, 116, hex('#1e1a1e')); }
    for (const x of [241, 261]) { rect(x - 1, 120, x + 1, 127, hex('#e8d8c0')); rect(x - 2, 127, x + 2, 127, J.laton); }
    for (let k = 0; k < 3; k++) disco(246 + k * 5 - (k === 1 ? 0 : 0), 126 - (k === 1 ? 1 : 0), 1.6, hex('#f08a2a'));
    // las columnas rojas
    for (const [a, b] of [[0, 4], [268, 276]]) { rect(a, 19, b, 179, C.laca); rect(a, 19, a, 179, i_mez(C.laca, hex('#ffffff'), 0.25)); rect(b, 19, b, 179, C.lacaS); rect(a + 1, 19, a + 1, 179, hex('#c84a3e'));
      for (const y of [22, 104, 150]) { rect(a, y, b, y + 2, C.dorado); rect(a, y, b, y, C.doradoL); } }
    // el suelo de tablones encerados que se van al fondo
    for (let y = 141; y <= 179; y++) for (let x = 0; x < 320; x++) { const k = (y - 60) / 81, u = (x - 160) / k, tab = Math.floor(u / 14), fr = u / 14 - tab;
      R.buf[y * 320 + x] = fr < 0.07 ? J.sueloS : h(tab, 1, 40) < 0.3 ? J.sueloS : h(tab, 1, 40) > 0.8 ? J.sueloL : (h(Math.floor(u / 3), y >> 2, 56) < 0.08 ? J.sueloS : J.suelo); }
    for (let x = 0; x < 320; x++) { pset(x, 141, J.sueloS); if ((x + 3) % 5 === 0) pset(x, 142, J.sueloS); }
    rect(2, 152, 97, 153, J.sueloS); for (let x = 4; x < 97; x += 2) pset(x, 154, J.sueloS);   // la sombra del biombo
    rect(4, 141, 4, 179, C.laca);
    // la mitad de atrás del mostrador: el sobre con vetas, el libro de cuentas abierto y la caja del dinero
    rect(56, 140, 264, 152, K.madera); q_vetas(R, 56, 140, 264, 152, K.maderaS, K.maderaL, 5); rect(56, 140, 264, 140, K.maderaL); rect(56, 141, 264, 141, K.maderaS);
    { const x = 196; rect(x, 134, x + 16, 145, hex('#2a1410')); rect(x + 1, 135, x + 15, 144, C.lacaS); rect(x, 134, x + 16, 135, C.dorado); rect(x + 7, 138, x + 9, 140, C.doradoL); rect(x + 1, 146, x + 17, 146, K.maderaS); }
    { const x = 142; rect(x, 144, x + 22, 147, hex('#e8dcb8')); rect(x + 11, 144, x + 11, 147, hex('#a89870')); for (const y of [145, 146]) { rect(x + 2, y, x + 9, y, hex('#9a8a6a')); rect(x + 13, y, x + 20, y, hex('#9a8a6a')); } rect(x, 148, x + 22, 148, K.maderaS); }
    // el jarrón de porcelana con ramas de ciruelo, a la derecha (por detrás de quien entra)
    { const x = 308; for (let y = 120; y <= 160; y++) { const w = Math.round(y < 126 ? 3 : y < 132 ? 3 + (y - 126) : y < 150 ? 9 - Math.abs(y - 140) * 0.2 : 7 - (y - 150) * 0.3);
        for (let i = -w; i <= w; i++) { const l = i / (w + 0.5); pset(x + i, y, l < -0.6 ? hex('#ffffff') : l > 0.55 ? hex('#a8b0c0') : l > 0.2 ? hex('#ccd2dc') : hex('#e8ecf0')); }
        if (y === 126 || y === 132 || y === 151 || y === 156) rect(x - w + 1, y, x + w - 1, y, K.azulejo); }
      for (const [px, py] of [[x - 4, 138], [x + 2, 142], [x - 1, 146], [x + 4, 137], [x - 5, 144]]) { disco(px, py, 1.3, hex('#5a7ac8')); pset(px, py, K.azulejo); }
      linea(x - 6, 141, x + 5, 144, hex('#5a7ac8')); linea(x - 3, 135, x + 1, 148, hex('#7a92d0'));
      for (let y = 127; y <= 131; y += 2) pset(x - 1 + (y % 4 ? 0 : 2), y, K.azulejo);
      rect(x - 6, 161, x + 7, 162, J.sueloS);
      linea(x, 120, x - 6, 92, hex('#2a1410')); linea(x - 3, 106, x + 6, 96, hex('#2a1410')); linea(x - 6, 92, x - 10, 86, hex('#2a1410')); linea(x + 1, 110, x + 9, 106, hex('#2a1410'));
      for (const [px, py] of [[x - 6, 92], [x - 10, 86], [x + 6, 96], [x - 4, 100], [x + 2, 101], [x - 8, 89], [x + 9, 106], [x + 5, 108], [x - 2, 112], [x + 3, 98]]) { pset(px, py, hex('#f4c8d0')); pset(px + 1, py, hex('#e88aa0')); pset(px, py - 1, hex('#ffffff')); } }
    // la escupidera de latón en el suelo de la izquierda
    { const x = 44, y = 168; disco(x, y, 4, J.latonS); disco(x - 1, y - 1, 3, J.laton); rect(x - 5, y - 4, x + 5, y - 3, J.latonL); rect(x - 3, y + 4, x + 3, y + 4, J.sueloS); pset(x - 2, y - 1, J.latonL); }
    // el hueco de la puerta, transparente; después la gran moneda colgada con su cordón
    for (let y = GY - GR; y <= GY + GR; y++) for (let x = GX - GR; x <= GX + GR; x++) if (Math.hypot(x - GX, y - GY) < GR && y < 136) R.buf[y * 320 + x] = i_VACIO;
    linea(GX, GY - GR, GX, 50, hex('#c02a2a')); pset(GX + 1, GY - GR + 1, hex('#7a1418'));
    disco(GX + 1, 63, 12, hex('#1e0c08')); q_moneda(R, GX, 62, 11, C.dorado, C.doradoL, hex('#a87a28'), hex('#5a1414'));
    for (let a = 0; a < 6.28; a += 0.08) { const d = 7.5; pset(Math.round(GX + Math.cos(a) * d), Math.round(62 + Math.sin(a) * d), hex('#b88a30')); }
    rect(GX - 5, 57, GX - 4, 58, C.doradoL);
  }));
  // ── la vida de delante ──
  R.recorte([9, 27, 55, 89]); i_nubes(R, t, [[34, 1.2, 0.3, 2, 71]], [hex('#4a4a7a'), hex('#3a3a6a'), hex('#2a2e58')]);
  disco(22, 40, 5, hex('#f4ecc8')); disco(24, 39, 4, J.noche); for (let k = 0; k < 5; k++) if (Math.sin(t * 2.3 + k * 1.9) > 0) pset(30 + k * 5, 30 + (k * 7) % 12, hex('#e8e4f0'));
  for (let k = 0; k < 5; k++) { const x = 11 + k * 10, y = 76 + (k % 2) * 4; if (Math.sin(t * 1.7 + k * 2.3) > -0.5) pset(x, y, k % 2 ? C.farolL : C.farol); }
  R.recorte(null); i_celosia(R, 8, 26, 56, 90, J.panelS, J.vigaL, 6);
  // las velas del altarcillo
  for (const x of [241, 261]) { const f = Math.sin(t * 11 + x) > 0.3 ? 1 : 0; pset(x, 118 - f, C.fuegoL); pset(x, 119, C.fuego); i_brillo(R, x, 118, 6, C.farolL, 0.35); }
  i_humo(R, t, 251, 108, 3, 16, [hex('#b8a8a0'), hex('#8a7a6a')], 0.25, 70);
  // la borla de la moneda, que se mece con la corriente
  { const b = Math.round(Math.sin(t * 1.4) * 1.5); linea(GX, 74, GX + b, 79, hex('#c02a2a')); rect(GX - 1 + b, 79, GX + 1 + b, 81, C.dorado); pset(GX - 1 + b, 79, C.doradoL);
    for (let i = -1; i <= 1; i++) linea(GX + b + i, 82, GX + b + i * 2 + Math.round(b * 0.6), 91, i ? hex('#a81e22') : hex('#d83a32')); }
  // el gato rojizo que duerme junto al biombo: respira, mueve la cola y de vez en cuando una oreja
  { const x = 20, y = 170, r = Math.sin(t * 2) > 0 ? 1 : 0, co = hex('#c87a3a'), cs = hex('#8a4a22'), cl = hex('#e8a868');
    rect(x - 9, y + 4, x + 11, y + 4, J.sueloS); rect(x - 7, y + 5, x + 9, y + 5, J.sueloS);
    disco(x, y, 5.5 + r * 0.4, cs); disco(x - 1, y - 1, 4.6 + r * 0.4, co); disco(x - 2, y - 2, 2.4, cl); for (const dx of [-3, 0, 3]) linea(x + dx, y - 4, x + dx + 1, y + 2, cs);
    disco(x + 7, y + 1, 3.2, co); disco(x + 6, y, 1.4, cl); const or = Math.sin(t * 0.7) > 0.9 ? 1 : 0; pset(x + 5, y - 3 - or, co); pset(x + 5, y - 2, co); pset(x + 9, y - 3, co); pset(x + 9, y - 2, co); pset(x + 5, y - 2 - or, hex('#f0a0a0'));
    rect(x + 6, y + 1, x + 7, y + 1, hex('#3a2014')); pset(x + 10, y + 2, hex('#f0a0a0'));
    const c = Math.sin(t * 1.1); linea(x - 5, y + 3, x - 11, y + 3 - Math.round(c * 2), cs); linea(x - 5, y + 2, x - 11, y + 2 - Math.round(c * 2), co); pset(x - 12, y + 2 - Math.round(c * 3), cl); }
  // el humo del local, que flota en capas
  for (let k = 0; k < 2; k++) { const cx = ((k * 150 + t * (2 + k)) % 380) - 30, cy = 30 + k * 26;
    for (let y = Math.round(cy - 3); y <= cy + 3; y++) for (let x = Math.round(cx - 26); x <= cx + 26; x++) { if (x < 0 || x > 319 || y < 19 || (x > 274 && y < 46)) continue; const u = (x - cx) / 26, v = (y - cy) / 3; if (u * u + v * v < 1 && i_b4(x, y) < 0.1) pset(x, y, i_mez(R.pget(x, y), J.humo, 0.5)); } }
  i_farol(R, 84, 19, 8, 7, t, C.farol, true); i_farol(R, 198, 19, 4, 6, t + 1, C.farol, true);
  return { suelo: 158, libre: [148, 176], mostrador: { x: [56, 264], encimera: 153, frente: 159 }, quienCuenta: 158, lados: { izq: [10, 50], der: [278, 310], suelo: 172 }, abaco: [60, 104], fichas: [174, 216], balanza: 228, tetera: 252, lampara: 128, moneda: [153, 62] };
}
// la mitad de delante del mostrador (juego cerca, por delante): el sobre con vetas, el frente lacado con cuarterones dorados
// y monedas, las cantoneras de latón y la borla; encima, el ábaco grande (sus cuentas suben y bajan al contar), la
// bandeja con las pilas de fichas (crecen con o.fichas) y los sapecas sueltos, la lámpara de aceite, la balanza con su
// lingote que oscila, la tetera de barro y la taza azul y blanca con su vapor
function i_juegoCercaDelante(R, t, o) {
  const J = i_J, K = i_CAL, { rect, pset, disco, linea } = R, fichas = o.fichas ?? 0.5;
  // el sobre de madera, su canto y la sombra
  rect(56, 153, 264, 156, K.madera); q_vetas(R, 56, 153, 264, 156, K.maderaS, K.maderaL, 7); rect(56, 153, 264, 153, K.maderaL);
  rect(54, 156, 266, 158, K.maderaL); rect(54, 157, 266, 157, K.madera); rect(54, 158, 266, 158, K.maderaS);
  // el frente lacado: tres cuarterones con marco doble, la moneda en el centro y las nubes en las esquinas
  rect(56, 159, 264, 179, C.lacaS); for (let y = 159; y <= 176; y++) for (let x = 56; x <= 264; x++) if (h(x >> 1, y >> 1, 57) < 0.05) pset(x, y, hex('#4a0e12'));
  for (const [a, b] of [[62, 120], [130, 190], [200, 258]]) { rect(a, 162, b, 175, C.dorado); rect(a + 1, 163, b - 1, 174, hex('#4a0e12')); rect(a + 2, 164, b - 2, 173, C.laca); rect(a + 2, 164, b - 2, 164, hex('#c84a3e'));
    for (let y = 165; y <= 172; y++) for (let x = a + 3; x < b - 2; x++) if (h(x >> 1, y, 58) < 0.06) pset(x, y, C.lacaS);
    rect(a + 4, 166, b - 4, 166, C.dorado); rect(a + 4, 171, b - 4, 171, C.dorado); rect(a + 4, 166, a + 4, 171, C.dorado); rect(b - 4, 166, b - 4, 171, C.dorado);
    const m = (a + b) >> 1; q_moneda(R, m, 168, 4, C.dorado, C.doradoL, hex('#a87a28'), C.lacaS);
    for (const s of [-1, 1]) { const cx = m + s * 14; for (let q = 0; q < 6; q += 0.35) pset(Math.round(cx + Math.cos(q) * q * 0.5 * s), Math.round(168 + Math.sin(q) * q * 0.35), C.dorado); linea(m + s * 6, 168, m + s * 9, 168, C.dorado); } }
  for (const x of [123, 193]) { rect(x, 160, x + 4, 176, hex('#3a0a0e')); rect(x, 160, x, 176, C.laca); for (const y of [162, 168, 174]) { pset(x + 2, y, C.doradoL); pset(x + 1, y + 1, C.dorado); } }
  rect(56, 177, 264, 179, hex('#1e0c08')); rect(56, 177, 264, 177, C.dorado);
  for (const x of [54, 262]) { rect(x, 156, x + 4, 179, J.latonS); rect(x + 1, 156, x + 3, 179, J.laton); rect(x + 1, 156, x + 1, 179, J.latonL); for (const y of [161, 170]) pset(x + 2, y, hex('#5a3a10')); }
  // el nudo de la suerte colgado del canto, que se mece
  { const b = Math.round(Math.sin(t * 1.7 + 1) * 1.2); pset(70, 159, C.dorado); rect(69 + b, 160, 71 + b, 162, hex('#d83a32')); pset(70 + b, 161, C.dorado); for (let i = -1; i <= 1; i++) linea(70 + b + i, 163, 70 + b + i + b, 169, hex('#c02a2a')); }
  // el ábaco grande: marco de palo de rosa, la barra, diez varillas con dos cuentas arriba y cinco abajo que se mueven
  { const x0 = 60, x1 = 104, y0 = 131, y1 = 154, yb = 137;
    rect(x0 + 2, y1 + 1, x1 + 3, y1 + 1, K.maderaS); rect(x0, y0, x1, y1, hex('#2a1810')); rect(x0 + 2, y0 + 2, x1 - 2, y1 - 2, hex('#4a3020')); rect(x0, y0, x1, y0, hex('#7a5a3a')); rect(x0, y0, x0, y1, hex('#6a4a30'));
    for (const [cx, cy] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1]]) pset(cx, cy, C.dorado);
    rect(x0 + 1, yb, x1 - 1, yb + 1, hex('#2a1810')); rect(x0 + 1, yb, x1 - 1, yb, hex('#6a4a30'));
    for (let k = 0; k < 10; k++) { const x = x0 + 4 + k * 4; rect(x, y0 + 2, x, y1 - 2, hex('#b8b0a0'));
      const fase = t * 1.3 + k * 0.41, n = Math.floor(fase), f = fase - n, s = f < 0.82 ? 0 : (f - 0.82) / 0.18, ease = s * s * (3 - 2 * s);
      const v0 = Math.floor(h(k, n, 59) * 6), v1 = Math.floor(h(k, n + 1, 59) * 6), u0 = h(k, n, 60) > 0.6 ? 1 : 0, u1 = h(k, n + 1, 60) > 0.6 ? 1 : 0;
      const cuenta = (yy, oscura) => { const y = Math.round(yy); rect(x - 1, y, x + 1, y + 1, oscura ? hex('#3a1a12') : hex('#5a2a1a')); pset(x - 1, y, hex('#9a5a3a')); pset(x + 1, y + 1, hex('#1e0c08')); };
      for (let j = 0; j < 5; j++) { const arr = 140 + j * 2, abj = 143 + j * 2, p0 = j < v0 ? arr : abj, p1 = j < v1 ? arr : abj; cuenta(p0 + (p1 - p0) * ease, j % 2); }
      for (let j = 0; j < 2; j++) { const arr = y0 + 2 + j * 2, abj = y0 + 3 + j * 2, p0 = j === 1 && u0 ? abj : arr, p1 = j === 1 && u1 ? abj : arr; cuenta(p0 + (p1 - p0) * ease, j); } } }
  // la lámpara de aceite de latón, que da luz a la cara de quien cuenta
  { const x = 128, f = Math.sin(t * 9) > 0.2 ? 1 : 0; i_brillo(R, x, 144, 26, C.farolL, 0.45);
    rect(x - 4, 152, x + 4, 154, J.latonS); rect(x - 4, 152, x + 4, 152, J.latonL); rect(x - 1, 148, x + 1, 151, J.laton); disco(x, 147, 3, J.laton); rect(x - 3, 145, x + 3, 145, J.latonL); pset(x - 2, 146, J.latonL);
    rect(x - 1, 140 - f, x + 1, 144, C.fuego); pset(x, 139 - f, C.fuegoL); pset(x, 142, C.fuegoL); pset(x, 143, hex('#ffffff')); }
  // la bandeja lacada con las pilas de fichas que crecen y los sapecas sueltos
  { rect(172, 151, 216, 155, hex('#1e1a1e')); rect(172, 151, 216, 151, C.dorado); rect(173, 155, 216, 155, hex('#0e0a0c')); rect(174, 156, 216, 156, K.maderaS);
    for (let k = 0; k < 5; k++) { const x = 178 + k * 8, n = Math.round(2 + h(k, 3, 43) * 3 + fichas * (3 + k % 3)), b = 153 - (k % 2), roja = k === 2;
      for (let j = 0; j < n; j++) { const y = b - j * 2; rect(x - 3, y - 1, x + 3, y, roja ? (j % 2 ? C.laca : C.lacaS) : (j % 2 ? J.ficha : J.fichaS)); rect(x - 3, y - 1, x + 3, y - 1, roja ? hex('#d85a4a') : J.fichaL); pset(x + 3, y, roja ? hex('#4a0e12') : hex('#5a3a20')); pset(x - 3, y - 1, hex('#ffe8c0')); }
      const yt = b - n * 2; rect(x - 2, yt, x + 2, yt, roja ? hex('#e87a6a') : J.fichaL); }
    for (const [x, y] of [[166, 154], [169, 155], [219, 154]]) { disco(x, y, 1.5, J.laton); pset(x, y, hex('#5a3a10')); pset(x - 1, y - 1, J.latonL); } }
  // la balanza de cobre con su lingote, que oscila
  { const x = 229, a = Math.sin(t * 1.6) * 1.6; rect(x - 5, 152, x + 5, 155, J.latonS); rect(x - 5, 152, x + 5, 152, J.latonL); rect(x, 126, x + 1, 152, J.laton); rect(x, 126, x, 152, J.latonL); disco(x, 125, 1.6, J.latonL);
    const yl = Math.round(129 + a), yr = Math.round(129 - a); linea(x - 11, yl, x + 11, yr, J.laton); linea(x - 11, yl + 1, x + 11, yr + 1, J.latonS);
    for (const [px, py] of [[x - 11, yl], [x + 11, yr]]) { linea(px, py, px - 4, py + 8, J.latonS); linea(px, py, px + 4, py + 8, J.latonS); rect(px - 5, py + 8, px + 5, py + 9, J.laton); rect(px - 4, py + 8, px + 4, py + 8, J.latonL); }
    rect(x - 14, yl + 5, x - 8, yl + 7, hex('#c8ccd4')); rect(x - 13, yl + 5, x - 9, yl + 5, hex('#f0f2f6')); pset(x - 14, yl + 5, hex('#8a909a')); pset(x - 8, yl + 5, hex('#8a909a'));
    for (const d of [0, 2]) { rect(x + 9 + d, yr + 6, x + 10 + d, yr + 7, J.ficha); } }
  // la tetera de barro morado y la taza azul y blanca, con su vapor
  { const x = 253, y = 147; rect(x - 9, 155, x + 9, 155, K.maderaS);
    linea(x - 6, 144, x - 9, 147, hex('#3a2018')); linea(x - 9, 147, x - 7, 151, hex('#3a2018'));
    for (let yy = -5; yy <= 5; yy++) { const w = Math.round(6.5 * Math.sqrt(1 - (yy / 6) ** 2)); rect(x - w, y + yy, x + w, y + yy, hex('#6a3a2a')); pset(x - w, y + yy, hex('#8a5a40')); pset(x + w, y + yy, hex('#3a2018')); }
    rect(x - 4, y - 4, x + 1, y - 3, hex('#9a6a4a')); rect(x - 3, y - 7, x + 3, y - 6, hex('#5a3020')); rect(x - 3, y - 7, x + 3, y - 7, hex('#8a5a40')); disco(x, y - 8, 1, hex('#6a3a2a'));
    rect(x - 4, y + 5, x + 4, y + 6, hex('#3a2018')); linea(x + 6, y, x + 10, y - 4, hex('#6a3a2a')); linea(x + 6, y + 1, x + 10, y - 3, hex('#3a2018'));
    i_humo(R, t, x + 10, y - 6, 3, 14, [hex('#e8e0d8'), hex('#a8988a')], 0.5, 110);
    const cx = 240; rect(cx - 4, 154, cx + 4, 155, hex('#c8ccd4')); rect(cx - 3, 149, cx + 3, 153, hex('#e8ecf0')); rect(cx - 3, 149, cx + 3, 149, hex('#ffffff')); rect(cx - 2, 151, cx + 2, 151, K.azulejo); pset(cx + 3, 152, hex('#b8c0cc'));
    pset(cx - 1, 148, hex('#8a5a2a')); pset(cx + 1, 148, hex('#8a5a2a'));
    for (let k = 0; k < 2; k++) { const v = (t * 0.7 + k * 0.5) % 1; pset(Math.round(cx + Math.sin(v * 6 + k) * 1.5), Math.round(146 - v * 7), v > 0.6 ? hex('#a8988a') : hex('#e8e4e0')); } }
}
const i_N = pal({ cielo0: '#0a0e24', cielo1: '#121838', cielo2: '#1c2450', cielo3: '#2a3262', lejos: '#1a1e3a', lejosL: '#262a4a', muro: '#4a3a3a', muroS: '#2e2228', muroL: '#6a524a',
  madera: '#4a2e1e', maderaS: '#2a1a12', maderaL: '#6e4a30', teja: '#2e3440', tejaS: '#1a1e28', tejaL: '#4a5466', luz: '#f8c070', luzS: '#c87a3a', papel: '#f0c878', piedra: '#3a3e4e', piedraS: '#262a38', piedraL: '#545a6e' });

function i_calle(R, t, o) {
  const N = i_N, { rect, pset, disco, poligono, linea } = R;
  R.copiar(i_capa(R, 'I-calle-cielo', () => {
    i_degradado(R, 0, 0, 319, 179, [N.cielo0, N.cielo1, N.cielo2, N.cielo3, N.cielo3]); i_degradado(R, 0, 0, 319, 70, [N.cielo0, N.cielo1, N.cielo2, N.cielo3]);
    disco(246, 24, 7, hex('#f4ecc8')); disco(249, 22, 6, N.cielo1); i_brillo(R, 244, 25, 18, hex('#5a6aa0'), 0.35);
    // la pagoda y los tejados lejanos
    for (let k = 0; k < 7; k++) { const y = 54 - k * 4, w = 9 - k; rect(42 - w + 2, y - 3, 42 + w - 2, y, N.lejos); poligono([[42 - w - 2, y - 3], [42 - w, y - 5], [42 + w, y - 5], [42 + w + 2, y - 3]], N.lejosL); }
    rect(42, 22, 42, 26, N.lejosL);
    for (let x = 0; x < 320; x++) { const y = Math.round(54 - 4 * h(x >> 4, 1, 44) - ((x >> 4) % 3 === 0 ? 3 : 0)); rect(x, y, x, 70, N.lejos); if (x % 16 < 2) pset(x, y - 1, N.lejosL); }
  }));
  // las estrellas que titilan y las nubes oscuras que pasan delante de la luna
  for (let k = 0; k < 40; k++) { const x = Math.round(h(k, 1, 45) * 320), y = Math.round(h(k, 2, 45) * 46); if ((x > 272 && y < 46) || (x < 172 && y < 20)) continue; const b = Math.sin(t * (1 + k % 3) + k); if (b > -0.3) pset(x, y, b > 0.7 ? hex('#f4f4ff') : hex('#8a92c0')); }
  i_nubes(R, t, [[16, 1, 0.6, 2, 81], [30, 2, 0.8, 2, 91]], [hex('#4a5280'), hex('#2e3662'), hex('#1e2448')]);
  i_pegar(R, i_capa(R, 'I-calle-casas', () => {
    // el empedrado mojado
    for (let y = 146; y <= 179; y++) { const fila = Math.floor((y - 146) / (3 + (y - 146) * 0.12)), w = 14 + (y - 146) * 0.5;
      for (let x = 0; x < 320; x++) { const u = (x - 160) / w + (fila % 2) * 0.5, j = Math.floor(u), fr = u - j, tono = h(j, fila, 46); let c = tono < 0.35 ? N.piedraS : tono > 0.85 ? N.piedraL : N.piedra; if (fr < 0.08) c = N.piedraS; if (h(x >> 3, y >> 2, 47) < 0.08) c = hex('#1e2232'); else if (h(x, y, 52) < 0.06) c = N.piedraL; else if (fr > 0.15 && fr < 0.5 && y % 3 === 0 && h(j, fila, 53) > 0.6) c = i_mez(c, N.piedraL, 0.5); R.buf[y * 320 + x] = c; } }
    for (const [px, py, rx, ry] of [[70, 162, 22, 4], [196, 170, 28, 5], [274, 158, 16, 3], [130, 176, 18, 3]]) for (let y = py - ry; y <= py + ry; y++) for (let x = px - rx; x <= px + rx; x++) { const u = (x - px) / rx, v = (y - py) / ry; if (u * u + v * v < 1 - h(x >> 2, y, 54) * 0.3) pset(x, y, v < -0.3 ? hex('#2a3460') : hex('#1a2040')); }
    rect(0, 146, 319, 147, hex('#14161e')); rect(0, 140, 319, 145, N.piedraL); rect(0, 140, 319, 140, hex('#6a7084')); for (let x = 0; x < 320; x += 17) rect(x, 141, x, 145, N.piedraS);
    // ① la tienda de faroles (x 0–72)
    i_tejado(R, 0, 70, 56, 66, 2, [N.teja, N.tejaS, N.tejaL], true);
    for (let y = 69; y <= 139; y++) for (let x = 0; x <= 72; x++) R.buf[y * 320 + x] = y < 96 ? (h(x >> 2, y >> 2, 48) < 0.2 ? N.muroS : N.muro) : N.maderaS;
    rect(6, 72, 30, 88, N.papel); rect(40, 72, 64, 88, hex('#3a2a2a')); i_celosia(R, 6, 72, 30, 88, N.maderaS, N.luzS, 4); i_celosia(R, 40, 72, 64, 88, N.maderaS, N.madera, 4);
    rect(0, 90, 72, 92, N.madera); for (let x = 2; x < 72; x += 4) rect(x, 92, x + 1, 96, N.madera); rect(0, 96, 72, 97, N.maderaL);
    rect(4, 100, 68, 139, hex('#3a2418')); for (let y = 100; y < 139; y++) for (let x = 4; x < 68; x++) if (i_b4(x, y) < 0.25) pset(x, y, hex('#5a3a22')); rect(2, 99, 70, 99, N.maderaL); rect(0, 97, 3, 139, N.madera); rect(69, 97, 72, 139, N.madera);
    rect(6, 128, 66, 131, N.maderaL); rect(6, 132, 66, 139, N.madera); for (let x = 10; x < 66; x += 8) rect(x, 132, x, 139, N.maderaS);
    // ② la casa de juego (x 72–212): tejado alto con remates, ventanas de papel, balcón, rótulos y la puerta
    i_tejado(R, 74, 210, 38, 56, 3, [N.teja, N.tejaS, N.tejaL], true);
    for (const [x, d] of [[72, -1], [212, 1]]) { for (let k = 0; k < 5; k++) pset(x + d * k, 33 - Math.round(k * k * 0.3), N.tejaL); disco(x + d * 5, 25, 2, N.tejaS); pset(x + d * 5, 24, N.tejaL); }
    rect(138, 28, 146, 33, N.tejaS); disco(142, 27, 2.5, C.dorado);
    rect(72, 59, 212, 63, C.lacaS); for (let x = 74; x < 212; x += 6) { rect(x, 60, x + 3, 62, C.laca); pset(x, 60, C.dorado); }
    for (let y = 64; y <= 139; y++) for (let x = 74; x <= 210; x++) R.buf[y * 320 + x] = h(x >> 2, y >> 2, 49) < 0.15 ? hex('#5a1a18') : hex('#6a2220');
    for (const wx of [86, 130, 174]) { rect(wx, 67, wx + 24, 86, N.papel); for (let y = 67; y <= 86; y++) for (let x = wx; x <= wx + 24; x++) if (i_b4(x, y) < Math.abs(x - wx - 12) / 30) pset(x, y, N.luz); i_celosia(R, wx, 67, wx + 24, 86, N.maderaS, N.luzS, 4); }
    rect(72, 88, 212, 90, C.laca); rect(72, 88, 212, 88, C.dorado); for (let x = 74; x < 212; x += 5) rect(x, 91, x + 1, 95, C.laca); rect(72, 95, 212, 96, C.lacaS);
    for (const x of [78, 118, 166, 206]) { rect(x - 3, 96, x + 3, 139, C.lacaS); rect(x - 2, 96, x + 1, 139, C.laca); rect(x - 2, 96, x - 2, 139, hex('#d05a4a')); rect(x - 4, 135, x + 4, 139, N.piedraL); }
    rect(112, 97, 172, 104, hex('#141014')); rect(112, 97, 172, 97, C.dorado); rect(112, 104, 172, 104, C.dorado); rect(112, 97, 112, 104, C.dorado); rect(172, 97, 172, 104, C.dorado);
    for (const x of [128, 142, 156]) { pset(x, 99, C.doradoL); rect(x - 1, 100, x + 1, 101, C.dorado); pset(x, 102, C.doradoL); }
    for (const sx of [88, 190]) { rect(sx, 100, sx + 8, 132, hex('#141014')); rect(sx, 100, sx + 8, 100, C.dorado); rect(sx, 132, sx + 8, 132, C.dorado); rect(sx, 100, sx, 132, C.dorado); rect(sx + 8, 100, sx + 8, 132, C.dorado); for (let y = 104; y < 130; y += 6) { rect(sx + 3, y, sx + 5, y, C.dorado); rect(sx + 4, y + 2, sx + 4, y + 3, C.dorado); } }
    rect(122, 104, 162, 140, N.maderaS); rect(124, 106, 160, 140, hex('#e8a050')); for (let y = 106; y <= 140; y++) for (let x = 124; x <= 160; x++) { const g = (y - 106) / 34; if (i_b4(x, y) < g * 0.6) pset(x, y, hex('#c87a38')); }
    rect(126, 120, 158, 123, hex('#5a2a18')); rect(128, 124, 129, 134, hex('#3a1a10')); rect(155, 124, 156, 134, hex('#3a1a10')); rect(126, 120, 158, 120, hex('#8a4a28'));
    for (let x = 124; x <= 160; x += 2) { const l = 6 + ((x * 7) % 5); rect(x, 106, x, 106 + l, (x >> 1) % 2 ? hex('#a8282a') : hex('#d8a838')); }
    rect(118, 140, 166, 142, N.piedraL); rect(118, 140, 166, 140, hex('#7a8094'));
    // el callejón (x 212–232): muros que fugan, el farol del fondo, la ropa tendida
    for (let y = 60; y <= 139; y++) for (let x = 212; x <= 232; x++) { const u = (x - 222) / 10, fondo = Math.abs(u) < 0.45 && y > 70; R.buf[y * 320 + x] = fondo ? (y > 128 ? hex('#1a1a26') : hex('#141826')) : (u < 0 ? hex('#2a2230') : hex('#221a26')); }
    linea(212, 76, 232, 78, hex('#5a5a6a')); for (const [x, c] of [[216, hex('#4a6a9a')], [222, hex('#c8b8a0')], [227, hex('#8a3a3a')]]) rect(x, 77, x + 3, 83, c);
    // ③ el puesto de fideos (x 232–320): tejado bajo, persianas, la cocina abierta
    i_tejado(R, 234, 319, 58, 68, 2, [N.teja, N.tejaS, N.tejaL], true);
    for (let y = 71; y <= 139; y++) for (let x = 232; x <= 319; x++) R.buf[y * 320 + x] = y < 98 ? (h(x >> 2, y >> 2, 50) < 0.2 ? N.muroS : N.muroL) : N.maderaS;
    rect(240, 74, 262, 92, N.papel); for (let y = 74; y <= 92; y++) for (let x = 240; x <= 262; x++) if (i_b4(x, y) < 0.3) pset(x, y, N.luz); i_celosia(R, 240, 74, 262, 92, N.maderaS, N.luzS, 4);
    rect(276, 74, 310, 92, N.maderaS); for (let y = 75; y < 92; y += 2) rect(277, y, 309, y, N.madera); rect(292, 74, 293, 92, N.maderaS);
    rect(232, 96, 319, 99, N.maderaL); rect(236, 100, 316, 139, hex('#3a2418')); for (let y = 100; y < 139; y++) for (let x = 236; x < 316; x++) if (i_b4(x, y) < 0.2) pset(x, y, hex('#5a3420'));
    rect(244, 104, 272, 110, hex('#2a1a12')); for (let x = 246; x < 272; x += 5) { rect(x, 105, x + 3, 109, hex('#e8ecf0')); rect(x, 105, x + 3, 105, i_CAL.azulejo); }
    rect(280, 116, 304, 128, i_CAL.ladr); rect(280, 116, 304, 116, i_CAL.ladrL); for (let x = 282; x < 304; x += 6) rect(x, 117, x, 128, i_CAL.ladrS); rect(284, 122, 300, 126, hex('#c84a1a'));
    disco(292, 114, 9, hex('#2a2a30')); rect(283, 106, 301, 114, hex('#2a2a30')); rect(284, 109, 300, 110, hex('#4a4a54')); rect(283, 113, 301, 114, hex('#e8e0d0'));
    rect(238, 128, 314, 131, N.maderaL); rect(238, 132, 314, 139, N.madera); for (let x = 242; x < 314; x += 9) rect(x, 132, x, 139, N.maderaS);
    for (const x of [234, 316]) rect(x - 2, 97, x + 2, 139, N.madera);
    // los taburetes del puesto en la acera
    for (const x of [254, 300]) { rect(x - 4, 134, x + 4, 135, N.maderaL); rect(x - 3, 136, x - 3, 140, N.maderaS); rect(x + 3, 136, x + 3, 140, N.maderaS); }
  }));
  // ── la vida ──
  // los faroles de la tienda (decenas, de colores) que parpadean, y el farolero que pinta uno
  { const cols = [C.farol, hex('#f0c040'), hex('#e85a8a'), hex('#5ab0d0'), C.farol]; for (let k = 0; k < 9; k++) { const x = 9 + k * 7, l = 3 + (k % 3) * 3, y = 100 + l, c = cols[k % 5], sw = Math.round(Math.sin(t * 1.4 + k) * 0.6), on = Math.sin(t * 3 + k * 2.7) > -0.85;
      linea(x, 100, x + sw, y, hex('#1a100a')); for (let j = -3; j <= 3; j++) { const w = Math.round(Math.sqrt(1 - (j / 3.5) ** 2) * 3); rect(x + sw - w, y + 4 + j, x + sw + w, y + 4 + j, on ? (j < -1 ? i_mez(c, hex('#ffffff'), 0.35) : c) : i_mez(c, hex('#000000'), 0.4)); } rect(x + sw - 1, y, x + sw + 1, y, C.dorado); rect(x + sw - 1, y + 8, x + sw + 1, y + 8, C.dorado); }
    const a = Math.sin(t * 3) > 0 ? 1 : 0; i_figurita(R, 38, 128, 11, hex('#3a4a6a'), i_J.piel, a, 1); disco(46, 122, 3, hex('#f4e0b0')); pset(44 + a, 121, C.farol); }
  i_brillo(R, 36, 118, 30, N.luz, 0.35);
  // las sombras que pasan tras las ventanas de papel de la casa de juego
  { const u = (t * 0.12) % 1, sx = Math.round(84 + u * 132); if (sx > 86 && sx < 108) { R.recorte([86, 67, 110, 86]); rect(sx, 74, sx + 4, 86, i_mez(N.luzS, hex('#000000'), 0.4)); disco(sx + 2, 72, 2, i_mez(N.luzS, hex('#000000'), 0.4)); R.recorte(null); }
    const b = Math.sin(t * 1.1) > 0.2; for (const [x, k] of [[136, 0], [148, 1]]) { const ry = 76 + (b && k ? -1 : 0); rect(x, ry, x + 3, 86, i_mez(N.luzS, hex('#000000'), 0.4)); disco(x + 1, ry - 2, 2, i_mez(N.luzS, hex('#000000'), 0.4)); if (b && k) linea(x + 3, ry + 2, x + 6, ry - 3, i_mez(N.luzS, hex('#000000'), 0.4)); }
    const c = Math.sin(t * 0.8 + 2); rect(178, 70, 198, 86, N.papel); for (let y = 70; y <= 86; y++) for (let x = 178; x <= 198; x++) if (i_b4(x, y) < Math.abs(x - 186) / 30) pset(x, y, N.luz); if (c > 0) { disco(186, 82, 4, i_mez(N.luzS, hex('#000000'), 0.35)); rect(182, 84, 190, 86, i_mez(N.luzS, hex('#000000'), 0.35)); } i_celosia(R, 174, 67, 198, 86, N.maderaS, N.luzS, 4); }
  // los jugadores dentro, por la puerta (se mueven; recortados al hueco)
  R.recorte([124, 114, 160, 139]);
  for (const [x, c, k] of [[132, i_J.ropa1, 0], [144, i_J.ropa2, 1], [152, i_J.ropa4, 2]]) { const a = Math.max(0, Math.sin(t * 1.5 + k * 2)); const fx = x + Math.round(Math.sin(t * 0.3 + k) * 2); disco(fx, 116 + Math.round(a), 3, hex('#3a1a10')); R.poligono([[fx - 4, 119], [fx + 4, 119], [fx + 5, 130], [fx - 5, 130]], i_mez(c, hex('#000000'), 0.3)); }
  R.recorte(null);
  i_brillo(R, 142, 128, 36, N.luz, 0.4);
  // gente pequeña que cruza al fondo del callejón
  R.recorte([217, 70, 227, 128]);
  for (let k = 0; k < 2; k++) { const u = ((t * 0.08 + k * 0.5) % 1), x = Math.round(208 + u * 28) * (k ? 1 : 1), xx = k ? 444 - x : x; i_figurita(R, xx, 126, 9, k ? hex('#5a4a6a') : hex('#3a4a3a'), hex('#a08070'), 0, k ? -1 : 1); }
  R.recorte(null);
  { const f = Math.sin(t * 7) > 0 ? 1 : 0; disco(222, 92, 2, C.farol); pset(222, 91 - f, C.farolL); i_brillo(R, 222, 92, 7, C.farolL, 0.5); }
  // la olla del puesto de fideos que humea, el fuego y el cocinero que remueve
  { const f = Math.sin(t * 9) > 0 ? 1 : 0; for (let x = 285; x < 300; x += 3) pset(x + f, 123, C.fuegoL); i_brillo(R, 292, 124, 12, C.fuego, 0.5);
    i_humo(R, t, 290, 104, 8, 34, [hex('#c8c0c8'), hex('#7a7488')], 0.4, 62);
    const a = Math.sin(t * 2.4); i_figurita(R, 270, 128, 12, hex('#e8e0d0'), i_J.piel, a > 0 ? 1 : 0.4, 1); linea(275, 120, 283 + Math.round(a * 2), 110, i_CAL.maderaL); }
  // los dos faroles grandes de la puerta, los del alero del puesto, y su luz
  i_farol(R, 108, 96, 6, 7, t, C.farol, true); i_farol(R, 176, 96, 6, 7, t + 0.7, C.farol, true);
  for (const x of [246, 270, 296]) i_farol(R, x, 98, 2, 3, t + x, hex('#f0a040'), true);
  // los reflejos de los faroles en el empedrado mojado, que tiemblan
  for (const [x, c] of [[108, C.farol], [176, C.farol], [142, N.luz], [36, N.luz], [292, C.fuego]]) for (let y = 150; y < 178; y += 2) { const w = Math.round(1 + (y - 150) * 0.08 + Math.sin(t * 4 + y * 0.6 + x) * 1.2); if (h(x, y, 51) < 0.25) continue;
    for (let d = -w; d <= w; d++) { const xx = x + d + Math.round(Math.sin(t * 3 + y * 0.9) * 1.5); if (i_b4(xx, y) < 0.75 - (y - 150) / 50) pset(xx, y, i_mez(R.pget(xx, y), c, 0.6)); } }
  // las polillas alrededor de los faroles y el gato del tejado del puesto
  for (let k = 0; k < 4; k++) { const [fx, fy] = k < 2 ? [108, 112] : [176, 112], a = t * (3 + k) + k * 2; pset(Math.round(fx + Math.cos(a) * 8), Math.round(fy + Math.sin(a * 1.3) * 6), hex('#e8e0c8')); }
  { const u = (t * 0.05) % 1, x = Math.round(240 + u * 30), y = 57; rect(x - 4, y - 3, x + 3, y, hex('#141418')); rect(x + 2, y - 5, x + 5, y - 2, hex('#141418')); pset(x + 2, y - 6, hex('#141418')); pset(x + 5, y - 6, hex('#141418')); pset(x + 4, y - 4, hex('#c8e040'));
    linea(x - 4, y - 2, x - 8, y - 6 + Math.round(Math.sin(t * 2) * 2), hex('#141418')); const p = Math.floor(t * 6) % 2; pset(x - 3 + p, y + 1, hex('#141418')); pset(x + 2 - p, y + 1, hex('#141418')); }
  return { suelo: 152, libre: [30, 270], acera: 140, puertaJuego: [124, 160], umbral: 140, faroles: [[108, 110], [176, 110]], tiendaFaroles: [0, 72], callejon: [212, 232], puesto: [232, 320], taburetes: [254, 300], luna: [246, 24] };
}

// el poste con su farol en el borde izquierdo (calle, por delante)
function i_calleDelante(R, t, o) {
  const N = i_N, { rect, linea } = R;
  rect(6, 70, 10, 179, N.maderaS); rect(7, 70, 8, 179, N.madera); rect(7, 70, 7, 179, N.maderaL); rect(4, 176, 12, 179, N.piedraS);
  rect(6, 72, 20, 74, N.maderaS); linea(10, 84, 18, 74, N.maderaS);
  i_farol(R, 18, 74, 3, 5, t + 2, C.farol, true);
}

const i_DESPUES = { casa: { general: [i_casa, i_casaDelante], cerca: [i_casaCerca, i_casaCercaDelante] }, juego: { general: [i_juego, i_juegoDelante], cerca: [i_juegoCerca, i_juegoCercaDelante] },
  calle: { general: [i_calle, i_calleDelante] } };

// p_fichaLadeada: c_ficha con o.inclina (a en radianes, ya acotado): la sombra larga hacia donde cae, el canto que
// toca el papel, el dibujo de la ficha girado sobre ese canto y el destello en la punta del palo girado con él
function p_fichaLadeada(R, x, y, t, o, a) {
  const s = o.escala ?? 1, dir = (o.dir ?? 1) < 0 ? -1 : 1, imp = o.color === 'imperial';
  const col = A_CC_FLOTA[o.color] ?? A_CC_FLOTA.roja, luz = o.luz ?? a_ccLuzAuto(x, y), sal = Math.sin(a_cc01(o.salto) * Math.PI) * 6 * s;
  const X = Math.round(x), Y = Math.round(y), sg = a > 0 ? 1 : -1, sa = Math.sin(a), ca = Math.cos(a), pv = sg * 5 * s;
  // la sombra en el papel: la de la peana, corrida y alargada hacia donde cae el palo, más clara en la punta
  const rs = 6 * s * (1 - sal / (14 * s)), lar = Math.abs(sa) * 9 * s, cxo = 1 + sg * lar * 0.55;
  for (let j = -2 * s; j <= 2 * s; j++) for (let i = -Math.ceil(rs + 1 + lar); i <= rs + 1 + lar; i++) {
    const u = (i - cxo) / (rs + 1 + lar * 0.55), d = u * u + (j / (1.8 * s)) ** 2; if (d >= 1) continue;
    const lejos = Math.max(0, u * sg); a_ccVela(R, X + i + 1, Y + Math.round(j) + 1, A_CC_NOCHE, 0.36 * (1 - 0.45 * lejos)); }
  // el canto de la peana que toca el papel, un poco más oscuro
  if (sal < 0.5) for (let i = -1; i <= 1; i++) a_ccVela(R, X + Math.round(pv) + i, Y, A_CC_NOCHE, 0.3);
  const L = a_ccFichaLienzo(s, col, imp), Yb = Math.round(y - sal);
  L.pintaGira(R, X, Yb, dir, luz, a, pv);
  // los puntos de la ficha llevados al giro (sobre el canto pv, en coordenadas de pantalla relativas a la base)
  const gira = (dx, dy) => [Math.round(X + pv + (dx - pv) * ca - dy * sa), Math.round(Yb + (dx - pv) * sa + dy * ca)];
  const br = a_cc01(o.brillo);
  if (br > 0) { const [bx, by] = gira(3 * dir, -19 * s), r = Math.round((1 + 3 * br) * (0.75 + 0.25 * Math.sin(t * 7))); R.pset(bx, by, hex('#ffffff'));
    for (let q = 1; q <= r; q++) { const c = q < r ? hex('#fff4c0') : hex('#f0c060'); R.pset(bx + q, by, c); R.pset(bx - q, by, c); R.pset(bx, by + q, c); R.pset(bx, by - q, c); } }
  return { tope: gira(0, -17 * s), base: [X, Y] };
}

// los tipos de c_gagCS que se dibujan a su tamaño y, a escala mayor que 1, se agrandan píxel a píxel (p_gagEscala)
const P_GAG_COPIA = new Set(['persiana', 'abaco', 'veleta', 'gallina', 'jaula', 'te']);

const p_gagBufs = new Map(), P_GAG_CLAVE = hex('#ff00ff');

// p_gagEscala: pinta un objeto de c_gagCS a escala 1 en un búfer aparte (sobre el color clave, con (x, y) en (160, 150))
// y lo copia a escala e con (x, y) en su sitio: el pie queda en el suelo y el centro en x; lo que la sombra del objeto
// oscureció sobre el color clave se copia como sombra sobre lo que haya debajo. Devuelve lo que devuelve el objeto con
// sus puntos llevados a la escala.
function p_gagEscala(R, x, y, t, o, e) {
  let b = p_gagBufs.get(R); if (!b) { b = R.nuevo(); p_gagBufs.set(R, b); }
  const BX = 160, BY = 150, X0 = 60, X1 = 260, Y0 = 6, Y1 = 176, X = Math.round(x), Y = Math.round(y);
  const prev = R.usar(b), B = R.buf;
  for (let yy = Y0; yy <= Y1; yy++) B.fill(P_GAG_CLAVE, yy * 320 + X0, yy * 320 + X1 + 1);
  const r = c_gagCS(R, BX, BY, t, { ...o, escala: 1, p_aUno: true });
  R.usar(prev);
  // lo que ocupa el objeto en el búfer
  let sx0 = 1e9, sx1 = -1e9, sy0 = 1e9, sy1 = -1e9;
  for (let yy = Y0; yy <= Y1; yy++) for (let xx = X0; xx <= X1; xx++) if (B[yy * 320 + xx] !== P_GAG_CLAVE) { if (xx < sx0) sx0 = xx; if (xx > sx1) sx1 = xx; if (yy < sy0) sy0 = yy; if (yy > sy1) sy1 = yy; }
  if (sx1 < sx0) return r;
  const c0 = (e - 1) / 2 + 0.5, negro = hex('#000000');
  const dx0 = Math.max(0, Math.floor(X + (sx0 - BX) * e - e)), dx1 = Math.min(319, Math.ceil(X + (sx1 + 1 - BX) * e + e));
  const dy0 = Math.max(0, Math.floor(Y + (sy0 - BY) * e - e)), dy1 = Math.min(179, Math.ceil(Y + (sy1 + 1 - BY) * e + e));
  for (let DY = dy0; DY <= dy1; DY++) { const sy = BY + Math.floor((DY - Y) / e); if (sy < sy0 || sy > sy1) continue;
    for (let DX = dx0; DX <= dx1; DX++) { const sx = BX + Math.floor((DX - X + c0) / e); if (sx < sx0 || sx > sx1) continue;
      const c = B[sy * 320 + sx]; if (c === P_GAG_CLAVE) continue;
      const cr = c & 255, cg = (c >>> 8) & 255, cb = (c >>> 16) & 255;
      if (cg < 40 && cr > 60 && cr < 250 && Math.abs(cr - cb) < 14) R.pset(DX, DY, j_mezcla(R.pget(DX, DY), negro, 1 - cr / 255)); // la sombra
      else R.pset(DX, DY, c); } }
  // los puntos que devuelve, a la escala
  const px = (v) => X + Math.round((v - BX) * e), py = (v) => Y + Math.round((v - BY) * e), out = {};
  for (const [kk, v] of Object.entries(r ?? {})) out[kk] = kk === 'varillas' && Array.isArray(v) ? v.map(px) : kk === 'borde' && typeof v === 'number' ? py(v) : Array.isArray(v) && v.length === 2 ? [px(v[0]), py(v[1])] : v;
  return out;
}

// p_gagSombra: la sombra tramada de un objeto de c_gagCS en el suelo, una elipse de radios rx × ry con el centro en (cx, cy)
function p_gagSombra(R, cx, cy, rx, ry) {
  const negro = hex('#000000');
  for (let j = 0; j <= Math.ceil(ry); j++) for (let i = -Math.ceil(rx); i <= Math.ceil(rx); i++) { const q = 1 - (i / rx) ** 2 - (j / (ry + 0.5)) ** 2; if (q <= 0) continue;
    const X = Math.round(cx + i), Y = Math.round(cy + j); if (j_umbral(X, Y) < 0.6 * q + 0.1) R.pset(X, Y, j_mezcla(R.pget(X, Y), negro, 0.35)); }
}

// el dibujo del león del mango del sello, por celdas (i, j sobre la cara; el tono 0–3 del jade), como en c_gagCS a escala 1
const P_LEON = [[-2, 8, 1], [-1, 8, 2], [0, 8, 2], [1, 8, 2], [2, 8, 1], [-2, 9, 1], [-1, 9, 3], [0, 9, 2], [1, 9, 2], [2, 9, 0], [-1, 10, 2], [0, 10, 3], [1, 11, 1], [2, 10, 1], [-2, 10, 0]];

// p_gagFino: el sello y el pase de c_gagCS dibujados a escala e (≠ 1) con más detalle; mismas opciones y mismos puntos
// que a escala 1, llevados a la escala
function p_gagFino(R, X, Y, t, o, e, tipo) {
  const k = hex, roj = [k('#5a1214'), k('#b02a24'), k('#e05a3a')], blanco = k('#f4ead8');
  // la marca roja cuadrada de lado «lado» celdas con el centro en (cx, cy): el borde rojo, un cuadro blanco fino por
  // dentro (con un corte en una esquina, como tallado a mano) y un punto blanco en medio: una greca que no es una letra;
  // la tinta con motas claras y oscuras y algún poro sin tinta; a motas si a < 1 (el sello a medio prender)
  const marca = (cx, cy, lado, a, sem) => { const c = lado * e, x0 = cx - c / 2, y0 = cy - c / 2;
    for (let py = Math.round(y0); py < Math.round(y0 + c); py++) for (let px = Math.round(x0); px < Math.round(x0 + c); px++) {
      if (a < 1 && h(px, py, sem) >= a) continue; if (h(px, py, sem + 1) < 0.035) continue; // la tinta que no prende
      const u = ((px + 0.5 - x0) / c) * 2 - 1, v = ((py + 0.5 - y0) / c) * 2 - 1, d = Math.max(Math.abs(u), Math.abs(v)), anillo = 1.6 / c + 0.06;
      const g = (Math.abs(d - 0.56) < anillo && !(u > 0.3 && v < -0.3)) || Math.hypot(u, v) < Math.max(0.16, 1.2 / c);
      R.pset(px, py, g ? blanco : h(px, py, sem + 2) > 0.86 ? roj[2] : h(px, py, sem + 3) > 0.93 ? roj[0] : roj[1]); } };
  if (tipo === 'sello') { const es = j_01(o.estampa ?? 0), alto = o.alto ?? (es < 0.5 ? (1 - es / 0.5) * 12 * e : ((es - 0.5) / 0.5) * 12 * e), hay = !o.pegado && es >= 0.5;
    const jade = [k('#1e5a40'), k('#2e7a56'), k('#4aa07a'), k('#8ad0a8')], jo = k('#0e3424');
    if (hay) marca(X - 0.5 * e + 0.5, Y - 1.5 * e + 0.5, 6, 1, 4);
    if (alto > 2) p_gagSombra(R, X, Y, 3.4 * e, Math.max(1, 0.7 * e));
    const by = Math.round(Y - alto), xi = Math.round(X + 0.5 - 3.5 * e), xf = Math.round(X + 0.5 + 3.5 * e) - 1, alt = Math.round(8 * e);
    // el cuerpo: la cara entintada abajo, el jade con su brillo vertical, sus vetas y el bisel de arriba
    for (let dy = 0; dy < alt; dy++) { const v = (dy + 0.5) / e, py = by - dy;
      for (let px = xi; px <= xf; px++) { const u = (px - X) / e; let c;
        if (px === xi || px === xf) c = v < 1 ? roj[0] : jo;
        else if (v < 1) c = dy === 0 ? roj[0] : h(px, py, 3) > 0.8 ? roj[2] : roj[1];
        else if (dy === alt - 1) c = u < 1.5 ? jade[3] : jade[2];
        else { c = u < -2.3 ? jade[0] : u > 2.3 ? jade[1] : (u > -1.9 && u < -1.1) ? jade[3] : jade[2];
          if (Math.abs(u - 1.1 * Math.sin(v * 0.9 + 1) - 0.6) < 0.45 / e + 0.08) c = jade[1];
          else if (h(Math.floor(u * 2), Math.floor(v * 2), 5) > 0.88 && c === jade[2]) c = jade[3]; }
        R.pset(px, py, c); } }
    // el león tallado del mango, por celdas, con su contorno, sus rizos y el ojo
    const celdas = new Map(P_LEON.map(([i, j, c]) => [i + ',' + j, c])), pix = new Map();
    for (let dy = alt; dy < Math.round(12 * e); dy++) { const v = (dy + 0.5) / e, py = by - dy, j = Math.floor(v);
      for (let px = Math.round(X + 0.5 - 2.5 * e); px < Math.round(X + 0.5 + 2.5 * e); px++) { const i = Math.round((px - X) / e), c = celdas.get(i + ',' + j); if (c == null) continue;
        let col = jade[c]; if (c === 2 && h(px, py, 9) > 0.78) col = jade[3]; else if (c === 1 && h(px, py, 10) > 0.85) col = jade[0];
        pix.set(px + ',' + py, [px, py, col]); } }
    for (const [, [px, py]] of pix) for (const [ddx, ddy] of [[1, 0], [-1, 0], [0, -1]]) if (!pix.has((px + ddx) + ',' + (py + ddy)) && by - py < Math.round(12 * e) + 1) R.pset(px + ddx, py + ddy, jo);
    for (const [, [px, py, col]] of pix) R.pset(px, py, col);
    const ox = Math.round(X + 1 * e), oy = Math.round(by - 10.5 * e), ro = Math.max(0.6, 0.35 * e);
    for (let j = -Math.ceil(ro); j <= Math.ceil(ro); j++) for (let i = -Math.ceil(ro); i <= Math.ceil(ro); i++) if (i * i + j * j <= ro * ro) R.pset(ox + i, oy + j, k('#141414'));
    if (e >= 2) R.pset(ox - 1, oy - 1, k('#e8f4ec'));
    return { mango: [X, Math.round(by - 10 * e)] };
  }
  // 'pase': el papel de arroz con sus fibras, el canto barbado, la esquina doblada, los trazos de pincel y el sello
  const papel = [k('#c8b890'), k('#e8dcbc'), k('#f4ecd8')], tinta = k('#2a2420'), seca = k('#5a4e44'), W = 16, H = 20;
  p_gagSombra(R, X, Y, 9 * e, Math.max(1, 0.8 * e));
  const xa = X - W / 2 * e, doblez = 2.6;
  const enPapel = (px, py) => { const u = (px + 0.5 - xa) / e, v = (Y - py - 0.5) / e;
    if (u < 0 || u > W || v < 0 || v > H) return false; const cu = W - u, cv = H - v;
    if (cu + cv < doblez) return false; if (Math.min(u, cu, v, cv) * e < 1 && h(px, py, 3) > 0.55) return false; return true; };
  for (let py = Y - Math.round(H * e); py <= Y - 1; py++) for (let px = Math.round(xa); px < Math.round(xa + W * e); px++) { if (!enPapel(px, py)) continue;
    const u = (px + 0.5 - xa) / e, v = (Y - py - 0.5) / e, cu = W - u, cv = H - v;
    let c = h(Math.floor(px / 3), py, 8) > 0.9 ? papel[1] : h(px, py, 6) > 0.97 ? papel[0] : papel[2];
    if (cu * e < 1 || v * e < 1) c = papel[0];
    if (cu < doblez && cv < doblez) c = (doblez - cu) * e < 1 || (doblez - cv) * e < 1 ? papel[0] : cu + cv < doblez + 1.2 ? papel[1] : j_mezcla(papel[1], papel[2], 0.5); // la solapa doblada
    else if ((cu < doblez + 0.6 && cv < doblez) || (cv < doblez + 0.6 && cu < doblez)) c = j_mezcla(papel[2], papel[0], 0.6); // su sombrita
    R.pset(px, py, c); }
  // los trazos de pincel: cuatro columnas de rasgos (rayas, palos, puntos y diagonales que se afinan), sin letras
  const trazo = (ua, va, ub, vb, w) => { const ax = xa + ua * e, ay = Y - va * e, bx = xa + ub * e, byy = Y - vb * e, n = Math.max(2, Math.ceil(Math.hypot(bx - ax, byy - ay) * 2));
    for (let q = 0; q <= n; q++) { const f = q / n, cx = ax + (bx - ax) * f, cy = ay + (byy - ay) * f, r = Math.max(0.5, w * e * (1 - 0.45 * f));
      for (let j = -Math.ceil(r); j <= Math.ceil(r); j++) for (let i = -Math.ceil(r); i <= Math.ceil(r); i++) { if (i * i + j * j > r * r) continue; const px = Math.round(cx + i), py = Math.round(cy + j);
        if (!enPapel(px, py)) continue; R.pset(px, py, f > 0.7 && h(px, py, 13) > 0.6 ? seca : tinta); } } };
  // cada «grupo» es un bloque apretado de 1,8 celdas: rayas horizontales apiladas de largo desigual, un palito corto, una
  // coma y puntos (una mancha de escritura en columna, sin formas de letra)
  for (let col = 0; col < 4; col++) { const cu = 12 - col * 3, vFin = col === 3 ? 9.5 : 3.5; let vv = 17.6, g = 0;
    while (vv > vFin + 1.2) { const gh = Math.min(vv - vFin, 1.5 + h(col, g, 9) * 0.6), n = 2 + Math.floor(h(col, g, 10) * 2.5);
      for (let s = 0; s < n; s++) { const vy = vv - 0.25 - (s + 0.3 * h(col * 7 + s, g, 11)) * (gh - 0.4) / n, l = 0.6 + h(col * 7 + s, g, 12) * 0.5, dx = (h(col, g * 5 + s, 14) - 0.5) * 0.4;
        trazo(cu + dx - l, vy, cu + dx + l, vy - 0.1, 0.2); }
      if (h(col, g, 16) > 0.35) { const xv = cu + (h(col, g, 17) - 0.5) * 0.8; trazo(xv, vv - 0.1, xv, vv - gh * 0.7, 0.17); }
      if (h(col, g, 18) > 0.5) trazo(cu + 0.6, vv - gh + 0.5, cu + 0.85, vv - gh + 0.2, 0.24);
      vv -= gh + 0.55; g++; } }
  const sel = j_01(o.sellado ?? 1);
  if (sel > 0) marca(xa + 3 * e, Y - 4 * e, 4, sel, 21);
  return { sello: [Math.round(xa + 3 * e), Math.round(Y - 4 * e)] };
}

// q_vetas: vetas de madera sobre un rectángulo ya pintado (líneas onduladas oscuras y algún brillo), k la semilla
function q_vetas(R, x0, y0, x1, y1, cS, cL, k) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const v = Math.sin(y * 0.85 + Math.sin(x * 0.06 + k) * 2.5 + h(x >> 4, y >> 3, k) * 5);
    if (v > 0.94) R.pset(x, y, cS); else if (v < -0.975 && (x + y) % 3 === 0) R.pset(x, y, cL);
  }
}

// q_moneda: una moneda de cobre de agujero cuadrado (sapeca) de radio r en (cx, cy), con su luz arriba a la izquierda
function q_moneda(R, cx, cy, r, cM, cL, cS, cAg) {
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x, y); if (d > r + 0.3) continue;
    const ag = Math.max(1, Math.round(r * 0.3)); if (Math.abs(x) <= ag && Math.abs(y) <= ag) { R.pset(cx + x, cy + y, cAg); continue; }
    R.pset(cx + x, cy + y, d > r - 0.8 ? cS : (x + y) < -r * 0.6 ? cL : (x + y) > r * 0.7 ? cS : cM); }
}

// q_figurilla: un jugador de la sala del fondo (i_figurita) con su sombra en el suelo
function q_figurilla(R, x, pie, alto, cRopa, a, dir) {
  R.rect(x - 2, pie + 1, x + 3, pie + 1, hex('#2a160c')); i_figurita(R, x, pie, alto, cRopa, i_J.piel, a, dir);
}

// r_canonCurena(R, t, a, f): EL CAÑÓN DE HIERRO en su cureña de madera, de pie en la cubierta junto a la borda (el centro
// de la cureña en el suelo, (162, 144); los muñones a 17 px de altura). a (radianes) es hacia dónde apunta: 0, a la
// izquierda, a lo largo de la borda (como estaba); π/2, por la porta hacia LA BOCA DE LA BAHÍA (se ve desde la culata,
// en escorzo: la boca asoma por la porta); π, a la derecha; valores intermedios, en diagonal. La cureña gira con él:
// gualderas con su veta, cuatro ruedas de madera (las de detrás, antes), el braguero que la ata a las argollas de la
// borda y la cuña de puntería; el tubo con su luz, sus refuerzos, el cascabel y el oído con un brillo. f (fuego 0–1):
// con fuego, el tubo humea un poco por la boca. Devuelve { caja: [x0, x1, ySuelo], boca: [x, y], culata: [x, y] }.
function r_canonCurena(R, t, a, f = 0) {
  const gx = 162, gy = 144, H = 17, kz = 0.26, ca = Math.cos(a), sa = Math.sin(a);
  // del suelo de la cubierta (u: a lo largo del tubo, hacia la boca; v: de lado; z: altura) a la pantalla
  const P = (u, v, z) => { const X = -ca * u + sa * v, Z = sa * u + ca * v; return [gx + X, gy - Z * kz - z]; };
  const Pr = (u, v, z) => P(u, v, z).map(Math.round);
  const prof = (u, v) => sa * u + ca * v;   // cuanto más, más lejos (se pinta antes)
  const madL = hex('#b08458'), mad = hex('#8a5e3a'), madS = hex('#6a4428'), madO = hex('#4a2e1a');
  // la sombra de la cureña en las tablas
  R.poligono([Pr(-19, -9, -1), Pr(15, -9, -1), Pr(15, 9, -1), Pr(-19, 9, -1)].map(([x, y]) => [x + 2, y + 2]), hex('#5a3a22'));
  const rueda = (u, v) => { const [x, y] = Pr(u, v, 3); R.disco(x, y, 3.6, madO); R.disco(x, y, 2.6, hex('#7a5032')); R.pset(x - 1, y - 1, madL); R.pset(x, y, hex('#2a2a32')); };
  const ruedas = [[-14, -8], [10, -8], [-14, 8], [10, 8]].sort((p, q) => prof(q[0], q[1]) - prof(p[0], p[1]));
  ruedas.slice(0, 2).forEach(([u, v]) => rueda(u, v));
  // las dos gualderas (la de detrás, antes) y el lecho entre ellas
  const gualdera = (v) => { const pts = [Pr(-18, v, 4), Pr(14, v, 4), Pr(14, v, 12), Pr(2, v, 15), Pr(-10, v, 15), Pr(-18, v, 9)];
    R.poligono(pts, v * ca > 0 ? madS : mad); R.linea(...Pr(-18, v, 9), ...Pr(-10, v, 15), madL); R.linea(...Pr(-10, v, 15), ...Pr(2, v, 15), madL); R.linea(...Pr(2, v, 15), ...Pr(14, v, 12), madL);
    R.linea(...Pr(-18, v, 4), ...Pr(14, v, 4), madO); const [mx, my] = Pr(-6, v, 9); R.pset(mx, my, madO); R.pset(mx + 1, my, hex('#2a2a32')); };
  const lados = [-5, 5].sort((p, q) => prof(0, q) - prof(0, p));
  gualdera(lados[0]);
  R.poligono([Pr(-18, -5, 6), Pr(14, -5, 6), Pr(14, 5, 6), Pr(-18, 5, 6)], madO);
  // la cuña de puntería, bajo la culata
  R.poligono([Pr(-17, -3, 7), Pr(-9, -3, 9), Pr(-9, 3, 9), Pr(-17, 3, 7)], hex('#a87a4e'));
  // EL TUBO: discos a lo largo del eje, del extremo lejano al cercano; más grueso en la culata
  const seg = []; for (let u = -18; u <= 30; u += 1) seg.push(u);
  seg.sort((p, q) => prof(q, 0) - prof(p, 0));
  for (const u of seg) { const r = (u < -15 ? 2.2 : 3.6 - (u + 15) * 0.026) * (1 - prof(u, 0) * 0.006), [x, y] = P(u, 0, H), aro = u === -6 || u === 8 || u === 27 || u === 30;
    R.disco(x, y, r + (aro ? 0.5 : 0), aro ? hex('#3a3a44') : hex('#24242c'));
    R.pset(Math.round(x), Math.round(y - r + 1), aro ? hex('#9a9aa4') : hex('#5a5a66')); if (Math.abs(ca) > 0.3) R.pset(Math.round(x), Math.round(y - r + 2), hex('#3a3a44')); R.pset(Math.round(x), Math.round(y + r - 1), hex('#141418')); }
  // el cascabel de la culata y el oído
  const [cx, cy] = Pr(-20, 0, H); R.disco(cx, cy, 1.6, hex('#2a2a32')); R.pset(cx, cy - 1, hex('#7a7a84'));
  const [ox, oy] = Pr(-12, 0, H + 3); R.pset(ox, oy, hex('#c8c8d0')); if (Math.sin(t * 2.3) > 0.7) R.pset(ox + 1, oy, hex('#ffffff'));
  // la boca: si mira hacia nosotros o de lado se ve el ánima negra
  const [bx, by] = Pr(31, 0, H);
  if (sa < 0.6) { R.disco(bx, by, 2.2, hex('#3a3a44')); R.disco(bx, by, 1.2, hex('#06060a')); }
  if (f > 0) for (let i = 0; i < 6; i++) { const ph = (t * 0.7 + i / 6) % 1; if (h(i, Math.floor(t * 0.7 + i / 6), 44) > f) continue; R.pset(Math.round(bx - 3 * ph + Math.sin(ph * 9 + i) * 1.5), Math.round(by - 2 - ph * 14), ph < 0.5 ? hex('#c8ccd0') : hex('#e4e8ea')); }
  gualdera(lados[1]);
  ruedas.slice(2).forEach(([u, v]) => rueda(u, v));
  // el braguero: de las argollas de la borda a los costados de la cureña, con su comba
  for (const [ax, sv] of [[143, -1], [181, 1]]) { const v = sv * (ca >= 0 ? 1 : -1) * 6, [ex, ey] = Pr(-8, v, 10); const mx = (ax + ex) / 2, my = Math.max(131, ey) + 3;
    for (let i = 0; i <= 12; i++) { const q = i / 12, x = (1 - q) * (1 - q) * ax + 2 * q * (1 - q) * mx + q * q * ex, y = (1 - q) * (1 - q) * 131 + 2 * q * (1 - q) * my + q * q * ey; R.pset(Math.round(x), Math.round(y), i % 3 ? hex('#c8a868') : hex('#8a6a38')); } }
  const xs = [Pr(-19, -9, 0)[0], Pr(15, -9, 0)[0], Pr(15, 9, 0)[0], Pr(-19, 9, 0)[0], bx, cx];
  return { caja: [Math.min(...xs), Math.max(...xs), 146], boca: [bx, by], culata: [cx, cy] };
}

// r_botafuego(R, t, x0, y0, x1, y1): el botafuego apoyado en la borda, del pie (x0, y0) a la punta (x1, y1), con la
// mecha encendida que brilla y suelta un hilo de humo que se dobla con el viento
function r_botafuego(R, t, x0, y0, x1, y1) {
  R.linea(x0, y0, x1, y1, hex('#6a4428')); R.linea(x0 + 1, y0, x1 + 1, y1, hex('#a87a4e'));
  R.linea(x1, y1, x1 + 3, y1 - 2, hex('#3a3a42'));
  const br = 0.6 + Math.sin(t * 7) * 0.2 + Math.sin(t * 17) * 0.15;
  R.pset(x1 + 3, y1 - 3, br > 0.65 ? hex('#ffd060') : hex('#e87028')); R.pset(x1 + 4, y1 - 3, hex('#a83a18'));
  for (let i = 0; i < 10; i++) { const ph = (t * 0.6 + i / 10) % 1, x = x1 + 3 + Math.sin(ph * 6 + t) * 1.5 * ph - ph * 6, y = y1 - 5 - ph * 22; if (h(i, Math.floor(t * 0.6 + i / 10), 45) < 0.25) continue; R.pset(Math.round(x), Math.round(y), ph < 0.4 ? hex('#d8dcd8') : hex('#eef0ee')); }
}

// los colores de la niebla espesa con relieve (luz arriba de cada banco, sombra debajo) y de lo que se adivina en ella
const t_NB = pal({
  nL: '#e4eae6', n: '#cdd6d4', nS: '#a6b2b2', nD: '#8c9a9c', solN: '#ece8d4', solL: '#f8f4e4',
  isl0: '#7c8c8e', isl1: '#8e9c9c', isl2: '#9eacac', islL: '#b2bebc', pino: '#6e7e80', roca: '#6a7878', espN: '#d8e2e0',
  boya: '#8a6a3a', boyaS: '#5e4a2c', trapo: '#b04a38', alga: '#5a6a4a',
});

// LA NIEBLA TRAMADA CON RELIEVE entre y0 e y1, en UNA SOLA PASADA: dos capas del mismo ruido (una lenta, v1, y otra
// rápida, v2, desplazada en y para que no coincidan) con su perfil de densidad por fila (p1(y), p2(y), 0–1). Cada banco
// lleva la luz en el borde de arriba y la sombra en el de abajo, y se trama con Bayer en cuatro escalones, así que nunca
// queda una zona lisa; cerca del sol (sx, sy) se calienta y, por debajo, unos rayos pálidos lo atraviesan y respiran
function t_nieblaTramada(R, t, y0, y1, v1, v2, p1, p2, sx = null, sy = 0) {
  const B = R.buf, N = f_biRuido(), c = t_NB, o1 = Math.floor(((t * v1) % 640 + 640) % 640), o2 = Math.floor(((t * v2) % 640 + 640) % 640);
  const fil = (y) => Math.max(0, Math.min(179, y)) * 640;
  for (let y = Math.max(0, y0); y < Math.min(180, y1); y++) { const a1 = p1(y), a2 = p2(y), r = y * 320;
    if (a1 <= 0 && a2 <= 0) continue;
    const y2 = (y + 61) % 180, f1 = y * 640, f1u = fil(y - 3), f1d = fil(y + 3), f2 = y2 * 640, f2u = fil(y2 - 3), f2d = fil(y2 + 3);
    for (let x = 0; x < 320; x++) { const i1 = (x + o1) % 640, i2 = (x * 1 + o2 + 211) % 640;
      const n1 = N[f1 + i1], n2 = N[f2 + i2];
      const d1 = f_biCl(a1 + (n1 - 0.5) * 1.9 * Math.max(0.35, a1)), d2 = f_biCl(a2 + (n2 - 0.5) * 2.1 * Math.max(0.35, a2));
      const al = Math.min(0.96, 1 - (1 - d1) * (1 - d2));
      if (al < 0.05) continue;
      // el relieve: lo da la capa que más tapa (más denso debajo que encima: borde de arriba, con luz)
      const g = d2 > d1 ? N[f2d + i2] - N[f2u + i2] : N[f1d + i1] - N[f1u + i1];
      let col = g > 0 ? f_biMez(c.n, c.nL, f_biCl(g * 7)) : f_biMez(c.n, c.nS, f_biCl(-g * 6));
      if (sx !== null) { const dx = x - sx, dy = y - sy, dd = dx * dx + dy * dy;
        if (dd < 3600) col = f_biMez(col, c.solN, (1 - dd / 3600) * 0.6);
        if (dy > 8) { const ang = Math.atan2(dx, dy), ry = Math.sin(ang * 23 + Math.sin(t * 0.3) * 0.6) * 0.5 + Math.sin(ang * 9 - t * 0.17) * 0.5;
          if (ry > 0.55 && Math.abs(ang) < 0.9) col = f_biMez(col, c.solL, (ry - 0.55) * 0.5 * (1 - dy / 160)); } }
      const q = Math.floor(al * 4 + f_biBay(x, y)) / 4; if (q > 0) B[r + x] = q >= 1 ? col : f_biMez(B[r + x], col, q); } }
}

// una isla que se adivina en la niebla: la cresta irregular (centro ix, medio ancho iw, alto ia sobre el horizonte hor)
// con su ladera en dos tonos (luz a la izquierda, del sol tapado), pinos en la cresta, rocas al pie y la espuma que las
// lame; o.pagoda: una torrecilla de vigía en la cumbre (pintada en el búfer de fondo)
function t_islaNiebla(R, ix, iw, ia, hor, sem, o = {}) {
  const c = t_NB, cr = (x) => { const u = (x - ix) / iw; if (Math.abs(u) >= 1) return hor + 1;
    return Math.round(hor - ia * (1 - u * u) ** 1.4 * (0.82 + 0.18 * Math.sin(u * 5 + sem)) - h(x >> 2, sem, 611) * 2.5 * (1 - Math.abs(u))); };
  let pk = [ix, hor];
  for (let x = Math.max(0, ix - iw); x <= Math.min(319, ix + iw); x++) { const yt = cr(x); if (yt < pk[1]) pk = [x, yt];
    for (let y = yt; y <= hor; y++) { const lado = cr(x + 1) < yt ? 0 : 1, f = (y - yt) / Math.max(1, hor - yt);
      let col = lado ? (f_biBay(x, y) < 0.5 ? c.isl0 : c.isl1) : (f_biBay(x, y) < 0.6 ? c.isl1 : c.isl2);
      if (y === yt) col = c.islL; else if (f > 0.55 && h(x >> 1, y >> 1, sem + 7) > 0.7) col = c.roca;
      if (f > 0.25 && f < 0.5 && ((x * 3 + y * 5 + sem) % 11) === 0) col = c.pino;   // los barrancos
      R.pset(x, y, col); }
    // los pinos de la cresta
    if (((x + sem) % 5) === 0 && h(x, sem, 612) > 0.35 && Math.abs(x - ix) < iw * 0.8) { const yt2 = yt - 1, ph = 3 + Math.round(h(x, sem, 613) * 3);
      for (let j = 0; j < ph; j++) { R.pset(x, yt2 - j, c.pino); if (j > 0 && j < ph - 1 && (j & 1)) { R.pset(x - 1, yt2 - j + 1, c.pino); R.pset(x + 1, yt2 - j + 1, c.pino); } } }
  }
  // las rocas al pie y la espuma
  for (let k = 0; k < Math.round(iw / 9); k++) { const rx = Math.round(ix - iw * 0.9 + h(k, sem, 614) * iw * 1.8), rw = 2 + Math.round(h(k, sem, 615) * 3);
    for (let j = -rw; j <= rw; j++) { R.pset(rx + j, hor, c.roca); if (Math.abs(j) < rw - 1) R.pset(rx + j, hor - 1, c.roca); }
    R.pset(rx - rw - 1, hor + 1, c.espN); R.pset(rx + rw + 1, hor + 1, c.espN); }
  if (o.pagoda) { const [px, py] = pk; for (let j = 0; j < 9; j++) R.pset(px, py - j, c.isl0);
    for (const [yy, w] of [[py - 3, 3], [py - 6, 2], [py - 9, 1]]) { for (let j = -w; j <= w; j++) R.pset(px + j, yy, c.isl0); R.pset(px - w - 1, yy + 1, c.isl0); R.pset(px + w + 1, yy + 1, c.isl0); } }
}

// la estela larga de una barca que avanza en la niebla (o.estela = [x, agua, dir]): dos brazos en V que se abren detrás
// de la popa y se borran con la distancia, y los rizos que se rompen a lo largo de ellos
function t_estelaNiebla(R, t, x, agua, d) {
  const c = t_NB;
  for (let j = 0; j < 90; j++) { const u = j / 90, ex = Math.round(x - d * (58 + j * 1.6)), sp = 1 + u * 12, a = 0.55 * (1 - u);
    if ((j + Math.floor(t * 5)) % 5 === 0) continue;
    for (const s of [-1, 1]) { const ey = Math.round(agua + 2 + s * sp * 0.5 + (s > 0 ? sp * 0.4 : 0)); if (ey < 106 || ey > 179 || ex < 0 || ex > 319) continue;
      R.pset(ex, ey, f_biMez(R.pget(ex, ey), c.espN, a)); if (h(j, s, Math.floor(t * 3)) > 0.7) R.pset(ex + d, ey + (s > 0 ? 1 : 0), f_biMez(R.pget(ex + d, ey), c.nL, a * 0.7)); } }
}

// una gaviota posada en la tabla, que mueve la cabeza y de vez en cuando abre las alas
function t_gaviotaPosada(R, x, y, t) {
  const c = F_BC, mira = Math.sin(t * 0.9) > 0 ? 1 : -1, ala = (t % 5) < 0.5;
  R.pset(x - 1, y, c.ocre1); R.pset(x + 1, y, c.ocre1);
  for (let j = -2; j <= 2; j++) { R.pset(x + j, y - 1, c.blanco); R.pset(x + j, y - 2, j * mira < -1 ? c.lonaS : c.blanco); }
  R.pset(x - 2 * mira, y - 2, c.negro3); R.pset(x - 3 * mira, y - 1, c.negro3);
  R.pset(x + 2 * mira, y - 3, c.blanco); R.pset(x + 2 * mira, y - 4, c.blanco); R.pset(x + 3 * mira, y - 4, hex('#e8b030')); R.pset(x + 2 * mira, y - 5, c.blanco);
  if (ala) { R.linea(x - 1, y - 2, x - 4, y - 6, c.lonaS); R.linea(x + 1, y - 2, x + 3, y - 6, c.lonaS); }
}

// EL MAR DE FONDO bajo la niebla: siete crestas largas y onduladas que llegan del horizonte hacia la cámara (bajan y se
// ensanchan con t), con su luz arriba, la sombra del seno debajo y espuma que se rompe en las más cercanas
function t_marDeFondo(R, t, hor) {
  const c = F_BC, K = t_NB;
  for (let k = 0; k < 7; k++) { const u = ((t * 0.045 + k / 7) % 1), y0 = hor + 4 + (180 - hor) * u * u, w = 1 + Math.round(u * 3), amp = 1 + u * 4;
    for (let x = 0; x < 320; x++) { const yy = Math.round(y0 + Math.sin(x * (0.05 - u * 0.03) + k * 2.3 + t * 0.4) * amp + Math.sin(x * 0.13 + k) * u);
      if (yy < hor + 2 || yy > 179) continue; if (h(x >> 3, k, 618) < 0.18) continue;
      R.pset(x, yy, f_biMez(R.pget(x, yy), c.nmL, 0.45 + u * 0.35));
      for (let j = 1; j <= w; j++) if (yy + j < 180) R.pset(x, yy + j, f_biMez(R.pget(x, yy + j), c.nm5, (0.3 + u * 0.25) * (1 - j / (w + 1))));
      if (u > 0.5 && h(x, k, Math.floor(t * 4)) > 0.86 && yy > 0) R.pset(x, yy - 1, K.espN); } }
}
