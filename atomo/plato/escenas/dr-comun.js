// Fontanería y decorados del episodio 51 (Dune, resumen: todo lo que pasó antes de la Parte Tres), con el canon del 43
// (relato hablado, ATOM EN ESCENA con atom-personaje.js y PAUSAS «fíjate» en gris azulado), al nivel de
// episodios/ESTANDAR.md: el detalle de siempre. Reutiliza A el planeta de arena NUESTRO del 33 (du-comun.js: planeta),
// B la ciudadela de Arrakeen, C Caladan y D el sietch del 44 (pa-comun.js: ciudadela, caladan, sietch) y el estudio de las
// pausas del 43 (hm-comun.js: estudio), y añade: E Giedi Prime (giedi), F el campo imperial al pie de la Muralla Escudo
// (campo), G los interiores de la traición (interior) y H los sitios reales de las pausas (pausas).
// DERECHOS: NADA de las películas de Dune (ni actores, ni vestuario, ni naves, ni arquitectura, ni el diseño de sus
// gusanos, ni sus colores característicos): todo es NUESTRO, a partir de lo que dice el libro. Sin letras (solo números y
// símbolos). Personajes: ELENCO_PA (pixel-chibi.js), por sus atributos. LA VIOLENCIA NUNCA SE VE (la guerra santa, con
// mapas y luces; la quemapiedras, un destello de lejos; las muertes se cuentan; nada de armas en uso, cuerpos ni sangre).
// CADA ENCUADRE TRAE DOS CÁMARAS (o.camara: 'general' y la otra de su cabecera); lo que va delante de los personajes, en
// <x>Delante. Desde el 43 la esquina de Atom ya no hace falta dejarla vacía; la barra del tiempo (x 20–170, y 0–14), sí.
//
//   import * as T from '/atomo/plato/escenas/dr-comun.js';
//   const { E, R, M } = await T.preparar('dr-gancho');
//   T.rodar(E, R, [[0, (t) => T.giedi(R, t, { encuadre: 'mesa' })]], { año: 1 });
import { escena } from '/atomo/plato/escena.js';
import { crearRoma } from '/atomo/plato/kits/pixel-roma.js';
import { conChibi, ELENCO_CHIBI, tela } from '/atomo/plato/kits/pixel-chibi.js';
// el reparto del 44 y el del 51 por su nombre (ELENCO_CHIBI lo pisan las uniones posteriores: lo aprendido en el 43)
export { ELENCO_PA as PA, ELENCO_DR as DR } from '/atomo/plato/kits/pixel-chibi.js';
import { hex } from '/atomo/plato/kits/pixel-retro.js';
import { chincheta } from '/atomo/plato/escenas/ov-mapas.js';
import { mapa } from '/atomo/plato/escenas/fa-comun.js';
import { C as COV, rodar as rodarOv, primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, monitorGrande, halcon, fugaz, motas } from '/atomo/plato/escenas/ov-comun.js';
import { a_cifras } from '/atomo/plato/escenas/do-comun.js';
import * as AT from '/atomo/plato/escenas/atom-personaje.js';

export { primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, monitorGrande, halcon, fugaz, motas, chincheta, tela, mapa, ELENCO_CHIBI, a_cifras, AT };
// A · el planeta de arena NUESTRO (del 33), B · la ciudadela, C · Caladan y D · el sietch (del 44) y el estudio de las
// pausas (del 43): se usan tal cual, con sus cabeceras en du-comun.js, pa-comun.js y hm-comun.js
export { planeta, planetaDelante } from '/atomo/plato/escenas/du-comun.js';
export { ciudadela, ciudadelaDelante, caladan, caladanDelante, sietch, sietchDelante } from '/atomo/plato/escenas/pa-comun.js';
export { estudio, estudioDelante } from '/atomo/plato/escenas/hm-comun.js';

const pal = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, hex(v)]));
export const C = {
  ...COV,
  ...pal({
    // el desierto: arena, sombra de duna, roca
    arena: '#d8a868', arenaS: '#a8784a', roca: '#6a4a3a', rocaS: '#3e2a24',
    // la ciudadela: piedra de arenisca pulida, bronce, sombra fresca, los estandartes verde y negro
    piedra: '#c8b088', piedraS: '#8a7458', bronce: '#b88a3a', bronceL: '#e8c060', estandarte: '#2a4a3a', estandarteN: '#1a1620',
    // Caladan: el mar gris verdoso, la piedra húmeda, el verde de los Atreides
    mar: '#4a6a72', marL: '#8aaab0', piedraH: '#6a6e72', verdeAt: '#2e6a4a',
    // la especia: el azul de los ojos y el naranja del polvo
    especiaAzul: '#5a8ae8', especia: '#e88a3a',
    // Giedi Prime: negro, grises fríos y un sol pálido; el oro y el rojo oscuro del emperador; el verde de las pausas
    giediN: '#16141a', giediG: '#4a4a52', giediL: '#8a8a94', solPalido: '#e8e4d8', oroImp: '#c8a040', rojoImp: '#6a2a2a',
    pino: '#3a5a3a', azafranM: '#7a4a9a', azafranR: '#d84a3a', terraza: '#a8946a', verdeLoess: '#6a9a4a',
  }),
};

export async function preparar(id) {
  const E = await escena(id, 'ep51');
  const R = conChibi(await crearRoma(document.getElementById('lienzo')));
  // la barra del tiempo va en años desde la llegada a Arrakis (los libros cuentan el tiempo así): la duna (0–3, las dos
  // películas que resume el 51) y la corona (11–14, lo que viene en la Parte Tres, solo en el cierre)
  Object.assign(R.ICONOS, {
    duna: ['.......', '.......', '...##..', '..####.', '.######', '#######', '#######'],
    corona: ['#.#.#.#', '#######', '#.###.#', '#######', '.#####.', '.......', '.......'],
  });
  R.tramosTiempo([[0, 3, R.PALA.ORO, 'duna'], [11, 14, R.PALA.ROJO, 'corona']]);
  R.companero = () => {};   // canon del 43: Atom no vive en la esquina, actúa en la escena (T.AT)
  return { E, R, M: (k, d) => E.marca(k, d) };
}
export const rodar = rodarOv;

const h = (x, y, k = 0) => { const s = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
export function lerp(a, b, u) { return a + (b - a) * u; }
// un instante dentro de la frase de la marca k: f = 0 su comienzo, f = 1 su final
export const momento = (M, k, f) => { const a = M(k, 0), b = M(k + '_fin', a + 12); return a + (b - a) * f; };


// relleno provisional (lo sustituye el decorado de verdad): un degradado tramado, para que la página pinte
const provisional = (R, t, c0, c1) => { for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) R.pset(x, y, (y / 180 + h(x >> 2, y >> 2) * 0.15) > 0.55 ? c1 : c0); };

// ── E · Giedi Prime, el planeta de los Harkonnen ─────────────────────────────────────────────────────────────────
// NUESTRO (nada de las películas): un mundo industrial de piedra negra y metal gris, torres afiladas como agujas, humo y un
// sol pálido; geometría dura y simétrica. NADA MORBOSO (ni sangre ni torturas): el miedo se cuenta con sombras y silencio.
// o.encuadre:
//   'mesa' (por omisión), cámara 'general': LA SALA DEL BARÓN: un salón alto y oscuro de piedra negra pulida con columnas
//     de arista, lámparas frías colgadas, ventanales altos y estrechos (por ellos, las agujas de la ciudad y el humo) y una
//     MESA LARGA de piedra en perspectiva que cruza el plano (de x ~40 abajo hasta x ~230 al fondo): al fondo de la mesa,
//     una silla de respaldo alto (donde se sienta el duque, de frente, x ~200, pies y ~120); en primer término, el sitio del
//     barón (flota: la escena lo levanta). Copas, una bandeja, velas que tiemblan. o.gas 0–1: una nube verde tramada que
//     llena la sala desde la silla del fondo (sin cuerpos a la vista). Suelo y 150, libre x 40–260.
//     cámara 'silla': la silla del fondo de cerca, de frente: el respaldo alto, la mesa que se pierde hacia nosotros, el
//     ventanal detrás con las agujas; quien se sienta va en x 160, pies y 150.
//   'arena': EL ANFITEATRO DE GIEDI PRIME, de día bajo el sol pálido: gradas negras llenas de siluetas (sin caras), un
//     palco con estandartes negros con un símbolo (un triángulo, sin letras), el ruedo de arena gris; o.multitud 0–1 hace
//     que la gente se levante y agite los brazos. Cámara 'palco': desde el ruedo, mirando arriba al palco y las gradas.
//     Suelo y 150, libre x 60–260.
// Llama a giediDelante después de los actores: en 'mesa', el borde de la mesa y una copa de primer término; en 'arena',
// la barandilla del ruedo.
export function giedi(R, t, o = {}) { provisional(R, t, C.giediN, C.giediG); return { encuadre: o.encuadre || 'mesa', camara: o.camara || 'general', suelo: 150, libre: [40, 260] }; }
export function giediDelante(R, t, o = {}) { return {}; }

// ── F · El campo imperial al pie de la Muralla Escudo ─────────────────────────────────────────────────────────────
// La cordillera de roca que protege la capital (la Muralla Escudo), el campamento del emperador al pie (tiendas grandes
// de tela gris con ribetes de oro y rojo oscuro, estandartes con un león como símbolo, sin letras), la tormenta de arena
// que se acerca y el desierto abierto. NADA de las películas (ni sus naves ni sus tiendas).
// o.encuadre:
//   'muralla' (por omisión), cámara 'general': la Muralla Escudo de lejos al atardecer de tormenta: el muro de roca
//     dentado a lo ancho (y 40–110), el campamento a sus pies (tiendas, luces, banderas que ondean), la tormenta como una
//     pared parda tramada que avanza desde la izquierda. o.brecha 0–1: un destello blanco en la roca, una nube de luz que
//     sube y un boquete que se abre (sin muertos). o.gusanos 0–1: las olas de arena de los gusanos que entran por la
//     brecha con siluetas de jinetes encima. Suelo y 160, libre x 20–300.
//     cámara 'tiendas': entre las tiendas, a ras de suelo: lonas que ondean, cuerdas tensas, braseros, el estandarte;
//     suelo y 150, libre x 40–250.
//   'duelo': EL CLARO DEL DUELO: un círculo de arena apisonada entre las tiendas, de noche con antorchas y la tormenta ya
//     pasada; al fondo, el pabellón del emperador con su trono de campaña (x ~260); siluetas que miran en corro. Cámara
//     'cerca': los dos que se baten de cerca, con el cielo detrás (para las siluetas del duelo). Suelo y 150, libre x 40–240.
// Llama a campoDelante después de los actores: estacas y cuerdas en primer término.
export function campo(R, t, o = {}) { provisional(R, t, C.arena, C.roca); return { encuadre: o.encuadre || 'muralla', camara: o.camara || 'general', suelo: 150, libre: [40, 250] }; }
export function campoDelante(R, t, o = {}) { return {}; }

// ── G · Los interiores de la traición ────────────────────────────────────────────────────────────────────────────
// o.encuadre:
//   'prueba' (por omisión), cámara 'general': LA SALA DE LA PRUEBA en el castillo de Caladan, de noche: una sala pequeña
//     de piedra con una sola vela grande que tiembla (luz cálida y sombras largas), una silla de respaldo alto, un tapiz con
//     el halcón (símbolo), la ventana con la lluvia. En el centro, la CAJA NEGRA sobre un pedestal (x 150–170, y 110–126)
//     y la aguja del gom jabbar como un destello fino. Suelo y 150, libre x 60–260. Cámara 'caja': de cerca, la caja con la
//     mano metida (la pinta la escena con T.mano), la aguja cerca del cuello (sin sangre), la vela al lado.
//   'pasillo': EL PASILLO DEL ESCUDO en el palacio de Arrakeen, de noche: un pasillo de arenisca con arcos, el panel del
//     generador del escudo en la pared (luces azules) y, por las ventanas, el brillo azul del escudo sobre la ciudad.
//     o.apagado 0–1: las luces se apagan y el brillo azul de fuera se desvanece. Suelo y 150, libre x 40–260. Cámara
//     'panel': de cerca, el panel con la palanca (x ~160, y ~100).
//   'estacion': LA ESTACIÓN EN LA ROCA al día siguiente: un refugio excavado en la roca del desierto con su puerta de metal
//     redonda, máquinas viejas, la luz de la mañana que entra por la boca; o.alarma 0–1: una luz roja que gira. Suelo y
//     150, libre x 40–250. Cámara 'puerta': de cerca, la puerta con la espada de alguien de espaldas delante.
// Llama a interiorDelante después de los actores.
export function interior(R, t, o = {}) { provisional(R, t, C.piedraS, C.rocaS); return { encuadre: o.encuadre || 'prueba', camara: o.camara || 'general', suelo: 150, libre: [60, 260] }; }
export function interiorDelante(R, t, o = {}) { return {}; }

// ── H · Los sitios reales de las pausas (a color: la escena los pone grises con gris() o como inserto a color) ──────
// o.encuadre:
//   'pinos' (por omisión), cámara 'general': UN PINAR DE FLORIDA (el bosque de Apalachicola, junto a Sopchoppy), por la
//     mañana: pinos altos y rectos con corteza en placas, palmitos bajos, arena gris y agujas en el suelo, una camioneta
//     vieja al fondo; en primer término, una ESTACA de madera clavada (x ~150, y 120–150). o.lombrices 0–1: las lombrices
//     salen del suelo alrededor de la estaca (decenas de lombrices rosadas que se retuercen). Suelo y 150, libre x 40–260.
//     Cámara 'suelo': a ras de tierra, la estaca y el suelo de cerca, para ver salir las lombrices.
//   'estacion': DENTRO DE LA ESTACIÓN ESPACIAL: un módulo cilíndrico lleno de paneles, cables, asas, bolsas sujetas con
//     cinta y luces; por un ojo de buey, la Tierra que gira despacio; un armario con tubos y depósitos (el reciclador de
//     agua, con un indicador que llega a «98»). Suelo y 150 (los astronautas flotan: la escena los sube), libre x 40–260.
//     Cámara 'reciclador': de cerca, el armario del agua con sus tubos y una bolsa de agua con su pajita.
//   'loess': LA MESETA DE LOESS: colinas de tierra amarilla en terrazas escalonadas hasta el horizonte, barrancos, un río
//     de agua parda abajo. o.verde 0–1: las terrazas y las laderas se cubren de árboles y cultivos y el río se aclara.
//     Suelo y 150, libre x 40–260. Cámara 'terraza': una terraza de cerca con su muro de tierra y la gente que planta.
//   'azafran': UN CAMPO DE AZAFRÁN al amanecer de otoño: hileras de flores moradas bajas con sus tres hilillos rojos, una
//     casa de piedra al fondo, montes; cestas de mimbre. o.cosecha 0–1: las flores van desapareciendo de las hileras.
//     Suelo y 150, libre x 40–260. Cámara 'mesa': la mesa donde se separan los hilillos rojos de las flores, con una
//     balanza pequeña de un gramo y un montón de pétalos morados.
// Llama a pausasDelante después de los actores.
export function pausas(R, t, o = {}) { provisional(R, t, C.pino, C.arena); return { encuadre: o.encuadre || 'pinos', camara: o.camara || 'general', suelo: 150, libre: [40, 260] }; }
export function pausasDelante(R, t, o = {}) { return {}; }
