// Fontanería y decorados del episodio 58 (Antiguos astronautas: el libro que convirtió a los dioses en extraterrestres),
// con el canon del 43 (relato hablado, ATOM EN ESCENA con atom-personaje.js y PAUSAS «fíjate» en el estudio del 43), al
// nivel de episodios/ESTANDAR.md: el detalle de siempre. Reutiliza el estudio de las pausas del 43 (hm-comun.js: estudio,
// estudioDelante, c_relojArena, c_lupa) y añade los decorados de la tabla del guion:
//   A el hotel de Davos, el primer plano (hotel: el exterior nevado, el comedor, la oficina, el vestíbulo, el cuarto de
//   la ventana enrejada, el escaparate de la librería y el parque de las cúpulas del cierre); B el río Quebar y el
//   despacho de la NASA (quebar); C Palenque (palenque: el templo en la selva, la escalera, la cripta y el taller del
//   escultor); D Nazca (nazca: desde el aire y a ras de suelo); E Núremberg 1561 y Basilea 1566 (nuremberg: los tejados
//   al alba, el taller de Glaser, Basilea); F Aurora 1897 (aurora: la pradera de noche, el pueblo con su molino, la
//   cocina y la redacción); G el cielo de la guerra (guerra: la cabina del caza nocturno sobre el Rin y el lago sueco);
//   los objetos (c_maqueta, el hilo visual; c_losa, c_hoja1561, c_libro, c_periodico) y los de los gags (c_gagAA);
//   H las pausas (el estudio del 43).
// EL CIELO DE VON DÄNIKEN SE PINTA COMO SUEÑO: lo que es su idea (la nave sobre los Alpes, la losa leída como cohete, los
// astronautas que bajan) lleva un BORDE DE SUEÑO (o.sueno: un viñeteado azul eléctrico con motas que flotan) que lo
// separa de lo real. NADA MORBOSO: el piloto de Aurora no se ve; en la cripta, solo la losa. SIN LETRAS Y SIN NÚMEROS EN
// PANTALLA salvo el año de la barra (regla del usuario, 17/12/2026): libros, hojas, periódicos, planos y glifos con
// trazos, ondas y dibujos, nunca texto; NINGÚN TRAZO QUE SE LEA COMO LETRA (en el 55 hubo 11 fallos así; en el 57, las
// golondrinas en «X»): los glifos mayas, como cartuchos redondeados con puntos y volutas; los adornos, simétricos.
// FALLO 9 (apoyo, profundidad y escala): todo lo que está en el suelo apoya en él con su sombra; lo que está más cerca va
// más abajo y es más grande. ESCALA: una puerta, 1,3 chibis; una mesa, a la cintura de un chibi; un molino de Texas, unos
// cinco chibis de alto.
// Personajes: ELENCO_AA (atomo/plato/kits/pixel-chibi.js) por su clave en ELENCO_CHIBI (o T.AA).
// CADA ENCUADRE TRAE DOS CÁMARAS, 'general' y 'cerca', y LA 'cerca' ES OTRA COMPOSICIÓN DESDE EL PRINCIPIO, no un zoom
// de la general. Lo que va delante de los personajes, en <x>Delante, que la escena llama DESPUÉS de los actores. La
// barra del año (x 20–170, y 0–14; las cifras bajan hasta y ≈ 20 bajo x 20–45) y la zona de Atom (x 278–318, y 4–44)
// quedan tranquilas: ni torres, ni el sol, ni la luna, ni las esferas, ni el foco del dirigible ahí.
// Esqueletos del 21/12/2026: la primera versión de verdad la hace hacer-video-borrador.
//
//   import * as T from '/atomo/plato/escenas/aa-comun.js';
//   const { E, R, M } = await T.preparar('aa-gancho');
//   T.rodar(E, R, [[0, (t) => T.hotel(R, t, { encuadre: 'exterior', sueno: 1 })]], { año: 1968 });
import { escena } from '/atomo/plato/escena.js';
import { crearRoma } from '/atomo/plato/kits/pixel-roma.js';
import * as CHIBI from '/atomo/plato/kits/pixel-chibi.js';
import { hex } from '/atomo/plato/kits/pixel-retro.js';
import { C as COV, rodar as rodarOv, primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, motas, fugaz, halcon } from '/atomo/plato/escenas/ov-comun.js';
import * as AT from '/atomo/plato/escenas/atom-personaje.js';

const { conChibi, ELENCO_CHIBI, tela } = CHIBI;
// el reparto por su nombre (ELENCO_CHIBI lo pisan las uniones posteriores: lo aprendido en el 43); por el espacio de
// nombres, para que este archivo cargue también mientras ELENCO_AA no está escrito en pixel-chibi.js
export const AA = CHIBI.ELENCO_AA ?? {};
export { primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, motas, fugaz, halcon, tela, ELENCO_CHIBI, AT };
// I · el estudio de las pausas (del 43)
export { estudioDelante, c_relojArena, c_lupa } from '/atomo/plato/escenas/hm-comun.js';
import { estudio as estudioHM } from '/atomo/plato/escenas/hm-comun.js';
// el estudio del 43, sin el «palote olvidado» de tiza de la pizarra (cuatro rayas y una cruzada, x 117–130, y 34–39):
// en el 55 se leía como una cuenta, y la regla del usuario (17/12/2026) es que no haya números en pantalla salvo el año.
// Se borra con el verde de la pizarra antes de lo que la escena dibuje en ella (o.pizarra); el resto, igual.
export function estudio(R, t, o = {}) {
  const pizarra = o.pizarra;
  const r = estudioHM(R, t, { ...o, pizarra: (R2, t2, r) => {
    if ((o.camara ?? 'general') === 'general') for (let y = 33; y <= 40; y++) for (let x = 116; x <= 131; x++) R2.pset(x, y, ((x * 7 + y * 13) % 11) < 1 ? hex('#223a2e') : hex('#2c4a3a'));
    if (pizarra) pizarra(R2, t2, r);
  } });
  if (o.encuadre === 'consulta' && o.camara === 'escritorio') u_paredCalma(R);
  return r;
}
// el despacho de la máquina de escribir (consulta/escritorio): arriba a la derecha (la zona de Atom, x ≥ 270, y ≤ 47,
// sobre la moldura de y 48) el papel pintado de rombos se apaga hasta quedar como una pared lisa de yeso entelado: el
// dibujo, al 15 % de su contraste; una textura suave de grano y la luz cálida del plafón del techo que baja desde
// arriba. La transición es radial desde el techo (centro x 302; plena hasta ≈ 44 px, nula a ≈ 86 px), como el lavado de
// luz de una lámpara sobre la pared, sin borde, para que no se lea como un parche.
const u_mezcla = (a, b, u) => { const r = (a & 255) + ((b & 255) - (a & 255)) * u, g = ((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * u, bl = ((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * u; return (0xff000000 | (Math.round(bl) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0; };
const U_PARED = [hex('#9a8c52'), hex('#a89a5a'), hex('#b4a666'), hex('#c4b878'), hex('#d4c88c')];
function u_paredCalma(R) {
  const B = R.buf;
  for (let y = 0; y <= 47; y++) for (let x = 219; x < 320; x++) {
    const d = Math.max(0, Math.min(1, (Math.hypot((x - 302) / 1.2, y) - 44) / 42)), w = (1 - d * d * (3 - 2 * d)) * (y > 45 ? 0.7 : 1); if (w <= 0.01) continue;
    // la luz del plafón: más clara arriba y hacia x 296, con su caída tramada; y el grano del yeso
    const luz = Math.max(0, 1 - Math.hypot((x - 296) / 46, (y + 6) / 40)), g = (h(x >> 1, y >> 1, 931) - 0.5) * 0.5 + (h(x, y, 932) - 0.5) * 0.4;
    const f = 1.2 + luz * 2.2 + g + ((x * 3 + y * 5) % 4 === 0 ? 0.25 : 0);
    const base = U_PARED[Math.max(0, Math.min(4, Math.floor(f)))], i = y * 320 + x;
    B[i] = u_mezcla(B[i], base, 0.85 * w);
  }
}

const pal = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, hex(v)]));
export const C = {
  ...COV,
  ...pal({
    // Davos en los sesenta: la nieve, el pino, la madera del chalé, el papel pintado, la lámpara cálida
    nieve: '#eef2f8', nieveS: '#a8b4cc', pino: '#2a4a3a', pinoS: '#16302a', chale: '#7a4a2a', chaleS: '#4e2e1a', lampara: '#ffd890', papelP: '#c8b48a',
    // Babilonia: el adobe, el junco, la palmera, el río; la visión: el fuego, el ámbar, el zafiro
    adobe: '#c8a070', adobeS: '#9a7448', junco: '#8a9a4a', palmera: '#4a6a2a', rio: '#4a7a8a', fuego: '#ff7a2a', fuegoL: '#ffd070', ambar: '#e8a83a', zafiro: '#2a4ac8', zafiroL: '#7a9aff',
    // Palenque: la caliza gris, el estuco rojo, la selva, la penumbra de la cripta, el jade
    calizaM: '#b8b4a4', calizaMS: '#7a786c', estucoR: '#a84a3a', selva: '#2a6a3a', selvaS: '#14402a', cripta: '#1a1612', jade: '#3aa87a',
    // Nazca: las piedras oscuras y la tierra clara de debajo
    piedraN: '#7a4a3a', piedraNS: '#5a3428', tierraN: '#e8c8a0', tierraNS: '#c8a47a',
    // Núremberg 1561: la arenisca roja, el entramado, la teja, el cielo del alba, las esferas
    arenisca: '#b86a4a', entramado: '#4a2e1e', teja: '#9a3a2a', alba: '#f0b088', esferaR: '#c83a3a', esferaA: '#3a5ac8', esferaN: '#1a1620',
    // Texas 1897: la madera de tablas, la pradera, el foco del dirigible, el papel de periódico
    tabla: '#a8845a', tablaS: '#6e5236', pradera: '#8a9a4a', foco: '#fff6c8', papelD: '#e8e0c8',
    // 1944–46: la cabina verde oliva, el cielo nocturno, la luz naranja; el lago sueco
    oliva: '#4a5232', noche: '#0e1428', naranja: '#ff9a3a', naranjaL: '#ffe0a0', lago: '#1a2a44',
  }),
};

export async function preparar(id) {
  const E = await escena(id, 'ep58');
  const R = conChibi(await crearRoma(document.getElementById('lienzo')));
  // la barra del año: la Antigüedad (de −700 a 0, el templo), los mayas (600–800, la pirámide), la imprenta (1500–1600,
  // la prensa), la era de las máquinas voladoras (1890–1950, el dirigible) y la del espacio (1950–2027, el cohete)
  Object.assign(R.ICONOS, {
    templo: ['...#...', '..###..', '#######', '.#.#.#.', '.#.#.#.', '.#.#.#.', '#######'],
    piramide: ['...#...', '..###..', '..#.#..', '.#####.', '.#...#.', '#######', '#######'],
    prensa: ['#######', '...#...', '...#...', '.#####.', '.#...#.', '.#####.', '#.....#'],
    dirigible: ['.......', '.#####.', '#######', '#######', '.#####.', '..#.#..', '...#...'],
    cohete: ['...#...', '..###..', '..###..', '..###..', '.#####.', '#.###.#', '..#.#..'],
  });
  R.tramosTiempo([[-700, 0, R.PALA.ORO ?? R.PALA.ROJO, 'templo'], [600, 800, R.PALA.VERDE ?? R.PALA.ROJO, 'piramide'], [1500, 1600, R.PALA.ROJO, 'prensa'], [1890, 1950, R.PALA.AZUL ?? R.PALA.ROJO, 'dirigible'], [1950, 2027, R.PALA.TURQUESA ?? R.PALA.AZUL ?? R.PALA.ROJO, 'cohete']]);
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

// ── A · El hotel de Davos (el primer plano) ──────────────────────────────────────────────────────────────────────
// hotel(R, t, o): EL HOTEL ROSENHÜGEL DE DAVOS, a mediados de los sesenta. o.encuadre:
//   'exterior' (por omisión): EL HOTEL DE NOCHE BAJO LOS ALPES NEVADOS: un edificio grande de cuatro pisos de los
//     sesenta con tejado a dos aguas cargado de nieve, balcones de madera, ventanas (pocas encendidas, cálidas), la puerta
//     con su marquesina y farolas, pinos nevados, un coche de los sesenta aparcado con nieve encima, la nieve que cae
//     despacio; detrás, las montañas con la luna y estrellas (la luna fuera de la zona de Atom). LA VENTANA DE LA
//     OFICINA, en la planta baja a la derecha (x 196–236, y 112–138), encendida, con el escritorio y la lámpara dentro
//     (la escena pone a von Däniken detrás del cristal: devuelve el hueco). o.sueno 0–1: SOBRE LAS MONTAÑAS, EL CIELO DE
//     SU LIBRO con borde de sueño: una rueda de fuego, la losa maya con forma de cohete y unas líneas de desierto, como
//     dibujos de luz azul en el cielo que aparecen con el valor. o.hora 'noche' (por omisión) o 'dia' (sol, cielo azul,
//     esquiadores pequeños en la ladera). Cámara 'general': el hotel entero (suelo 168 en la acera, x 20–300). Cámara
//     'cerca': LA VENTANA DE LA OFICINA DESDE FUERA, de cerca: el marco de madera nevado, la jardinera, el cristal con
//     reflejos y vaho, y dentro el escritorio, la máquina de escribir, cuadernos y la lámpara; el hueco del cristal (x
//     90–230, y 40–140) para el chibi detrás; suelo interior 140.
//   'comedor': EL COMEDOR DE LOS HUÉSPEDES, de día: mesas con manteles blancos, cubiertos, copas, flores, una lámpara de
//     araña, ventanales con las montañas nevadas; al fondo, una puerta entreabierta que deja ver la oficina (x 250–280,
//     y 90–150). Cámara 'general': suelo 160 (huéspedes y camarero). Cámara 'cerca': una mesa en primer plano con la
//     vajilla y la puerta de la oficina al fondo; suelo 170.
//   'oficina': LA OFICINA DEL GERENTE: escritorio con la máquina de escribir, cuadernos, libros abiertos con dibujos (sin
//     letras), un globo terráqueo, el archivador de cuentas, un corcho en la pared con dibujos (una rueda, una losa, un
//     colibrí) unidos con hilo rojo (o.hilo 0–1, cuánto se ha tendido), la lámpara verde de banquero, la ventana nevada
//     de noche. Cámara 'general': suelo 158 (él y Atom). Cámara 'cerca': EL ESCRITORIO de cerca, la máquina de escribir
//     y los cuadernos a la altura de los ojos (suelo 176).
//   'vestibulo': EL VESTÍBULO DE NOCHE: el mostrador de recepción con su campanilla y el casillero de llaves, la
//     escalera de madera con alfombra que baja de la izquierda, una alfombra, maletas, plantas, la puerta giratoria.
//     Cámara 'general': suelo 160 (policías y gerente). Cámara 'cerca': el mostrador y el pie de la escalera; suelo 168.
//   'celda': UN CUARTO SENCILLO CON VENTANA ENREJADA (la ventana en lo alto, x 200–250, y 30–70, con luz que entra en
//     haz), una mesa con un cuaderno a medias y una silla, un catre; paredes encaladas con desconchones. Cámara 'general':
//     suelo 160. Cámara 'cerca': la mesa con el cuaderno y la luz de la ventana; suelo 172. NADA de barrotes delante de
//     la cara del personaje.
//   'libreria': EL ESCAPARATE DE UNA LIBRERÍA EN LA CALLE NEVADA, de tarde: pilas del libro (portadas sin letras, una
//     nave dorada), luz cálida, gente que hace cola en la acera. Cámara 'general': suelo 166. Cámara 'cerca': el cristal
//     con las pilas de libros y los reflejos de la calle; suelo 176.
//   'parque': EL PARQUE TEMÁTICO (cierre): cúpulas y una pirámide de cristal entre montañas verdes, de día, sin letras.
//     Cámara 'general': suelo 166. Cámara 'cerca': una estantería con el libro de lomo dorado entre otros; suelo 176.
// Devuelve { encuadre, camara, suelo, libre, ventana: [x0, y0, x1, y1] … }.
export function hotel(R, t, o = {}) { const r = esqueleto(R, t, V_HOTEL, o, 'exterior'); if (r.encuadre === 'exterior') r.ventana = r.camara === 'cerca' ? [90, 40, 230, 140] : [196, 112, 236, 138]; return r; }
const V_HOTEL = { exterior: { general: { col: ['#14203a', '#eef2f8'], geo: { suelo: 168, libre: [20, 300] } }, cerca: { col: ['#1a2a4a', '#ffd890'], geo: { suelo: 140, libre: [90, 230] } } },
  comedor: { general: { col: ['#c8b48a', '#f6f2e8'], geo: { suelo: 160 } }, cerca: { col: ['#c8b48a', '#f6f2e8'], geo: { suelo: 170 } } },
  oficina: { general: { col: ['#7a4a2a', '#c8b48a'], geo: { suelo: 158 } }, cerca: { col: ['#4e2e1a', '#ffd890'], geo: { suelo: 176 } } },
  vestibulo: { general: { col: ['#5a3a2a', '#c8a070'], geo: { suelo: 160 } }, cerca: { col: ['#5a3a2a', '#c8a070'], geo: { suelo: 168 } } },
  celda: { general: { col: ['#a8a49a', '#d8d4c8'], geo: { suelo: 160 } }, cerca: { col: ['#a8a49a', '#e8e4d8'], geo: { suelo: 172 } } },
  libreria: { general: { col: ['#2a3450', '#ffd890'], geo: { suelo: 166 } }, cerca: { col: ['#ffd890', '#2a3450'], geo: { suelo: 176 } } },
  parque: { general: { col: ['#8ac0e8', '#4a8a3a'], geo: { suelo: 166 } }, cerca: { col: ['#7a4a2a', '#e8b830'], geo: { suelo: 176 } } } };
export function hotelDelante(R, t, o = {}) {}

// ── B · El río Quebar y el despacho de la NASA ──────────────────────────────────────────────────────────────────
// quebar(R, t, o): o.encuadre:
//   'orilla' (por omisión): BABILONIA HACIA EL 593 A. C., a media mañana, con el sol a la derecha (x 252, y 52). Cielo
//     tramado de cinco tonos con tres capas de nubes de tres tonos a 1,5 / 3 / 5 px/s, garcetas y golondrinas; al
//     fondo, el zigurat brumoso, la muralla y palmerales lejanos. En la otra orilla (y 96–120), casas de adobe de los
//     desterrados (revoque con desconchones y ladrillo, vigas que asoman, puertas, escaleras de mano, esteras y tinajas
//     en las azoteas), humo de un horno en un tejado, una mujer que sacude un paño, un burro con su arriero, un huerto
//     con surcos y palmeras datileras con dátiles que se mecen. EL RÍO (un canal ancho, y 121–140) con el reflejo de la
//     orilla y del cielo, ondas que corren, destellos del sol, una barca de juncos con un pescador que pértiga y patos.
//     En esta orilla (y 140–180): barro húmedo, juncos con eneas en el borde del agua, la senda de tierra con grietas,
//     guijarros y matas, dos cabras que pastan (x 30–64), una tinaja (x 14) y, a la derecha, un huerto con su cigoñal
//     (shaduf) que un hortelano sube y baja (x 236–312). o.vision 0–1: DEL NORTE (arriba a la izquierda) LLEGA LA NUBE
//     DE FUEGO (0–0,4: se acerca y crece; tramada en siete tonos, con el ámbar en el centro y relámpagos), dentro los
//     cuatro seres con alas (0,3–0,65: siluetas de luz, cabeza de luz sin cara, dos alas arriba y dos que cubren el
//     cuerpo, que aletean) y LAS RUEDAS (0,55–0,9): una rueda dentro de otra (un aro y otro de canto), del color del
//     berilo, con ojos que destellan en los aros, que se desplazan en todas direcciones sin girar. La luz tiñe el cielo,
//     el agua y la tierra de ámbar; el viento dobla juncos y palmeras. o.trono 0–1: encima, la bóveda de cristal
//     (0–0,35), el trono azul de zafiro (0,25–0,6), la figura de luz sentada (0,45–0,8) y el arco iris que se abre de
//     izquierda a derecha (0,6–1). Todo fuera de la zona de Atom y de la barra del año. o.viento (opcional) suma viento.
//     Cámara 'general': la visión en x 126–244, y 10–104 (centro 184, 74); suelo 160. Cámara 'cerca': contrapicado
//     desde detrás de Ezequiel: el horizonte bajo (y 148), la orilla lejana pequeña, el cielo enorme y la visión grande
//     (centro 196, 100; x 115–277, y 20–140); suelo 172 en la orilla de este lado; quebarDelante pone los juncos grandes.
//   'nasa': UN DESPACHO DE INGENIERÍA DE LOS SETENTA en el Marshall de la NASA (Huntsville): pared de bloques pintados
//     con zócalo de madera, techo de placas con un fluorescente que parpadea, un ventanal de aluminio (x 14–104,
//     y 24–96) con la persiana recogida y fuera el cielo con nubes, pinos, un cohete blanco y negro de exposición,
//     coches que pasan y visitantes diminutos; dos planos colgados (uno azul de cohete, otro de una tobera, sin letras),
//     el reloj de pared con su segundero, la foto de un lanzamiento, la puerta abierta (x 206–230) por la que pasa un
//     compañero, archivadores con un ventilador que oscila y una maqueta de cohete encima, la estantería de carpetas,
//     una mesa de acero con la máquina de escribir de bola, el teléfono y una taza humeante, el suelo de losetas
//     vinílicas con el sol de la ventana. EL TABLERO DE DIBUJO (en el centro, x 120–194, y 110–142) con su flexo y su
//     paralelógrafo, y un taburete. o.plano 0–1: en el tablero se va dibujando LA NAVE DE BLUMRICH (el cuerpo como una
//     peonza ancha con la cápsula arriba, cuatro unidades de hélices sobre brazos y patas con ruedas), primero las líneas
//     de construcción en azul y luego el grafito, con las cotas (sin números). Cámara 'general': suelo 158. Cámara
//     'cerca': EL TABLERO DE FRENTE (papel x 46–238, y 28–140) con el plano grande, la cinta en las esquinas, la
//     cuadrícula, el cajetín sin letras, el paralelógrafo que sigue al lápiz y la luz del flexo; detrás, la persiana con
//     el sol y una planta (x 250–320); delante (quebarDelante) la canaleta de lápices y la taza. Suelo 176.
// Devuelve { encuadre, camara, suelo, libre, … }: en 'orilla', vision: [cx, cy, s] (el centro de la visión y su escala),
//   trono: [x, y] (el trono, en pantalla), ruedas: [[x, y], …] (las cuatro ruedas, si se ven), agua: [y0, y1];
//   en 'nasa', tablero: [x0, y0, x1, y1] (el papel), lapiz: [x, y] (dónde va el trazo que se está dibujando: ahí la mano
//   de la escena), puesto: [x, suelo] (dónde se planta Blumrich en la general), pared: x (la pared del gag de la rueda);
//   en 'nasa' cerca, además mano: [x, y] (dónde va la mano canónica, T.mano(R, x, y, −1, manga)); o.lapiz: false quita el
//   lápiz amarillo que se pinta en el trazo mientras 0 < o.plano < 1.
export function quebar(R, t, o = {}) {
  const enc = o.encuadre === 'nasa' ? 'nasa' : 'orilla', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  return enc === 'nasa' ? b_nasa(R, t, o, cam) : b_orilla(R, t, o, cam);
}
const V_QUEBAR = { orilla: { general: { col: ['#e8c890', '#4a7a8a'], geo: { suelo: 160 } }, cerca: { col: ['#ffb050', '#8a9a4a'], geo: { suelo: 172 } } },
  nasa: { general: { col: ['#c8c4b4', '#7a8a9a'], geo: { suelo: 158 } }, cerca: { col: ['#e8ecf0', '#7a8a9a'], geo: { suelo: 176 } } } };
// quebarDelante(R, t, o): lo que va por delante de los personajes (la escena lo llama DESPUÉS de los actores, con las
// mismas opciones que quebar). 'orilla' general: dos matas altas de juncos y eneas en las esquinas de abajo (x 0–34 y
// x 286–320, hasta y ≈ 120) que se mecen y se doblan con la visión. 'orilla' cerca: juncos grandes en primer plano a
// los lados (x 0–92 y 240–320) y unas matas bajas abajo, con el centro (x 96–236) libre para Ezequiel de espaldas.
// 'nasa' general: un ficus en su maceta (x 0–28) y la papelera con bolas de papel arrugado (x 292–314). 'nasa' cerca:
// la canaleta del tablero con lápices, goma y escuadra (y 150–160) y la taza de café humeante (x 214–234).
export function quebarDelante(R, t, o = {}) {
  const enc = o.encuadre === 'nasa' ? 'nasa' : 'orilla', cerca = o.camara === 'cerca', { rect, pset, linea, disco } = R;
  if (enc === 'orilla') {
    const w = Math.min(1.2, Math.max(0, Math.min(1, o.vision ?? 0)) * 0.9 + (o.viento ?? 0));
    if (!cerca) { b_juncos(R, 12, 182, 9, 52, t, w, 601, 1.3); b_juncos(R, 304, 182, 8, 48, t, w, 602, 1.3); for (let k = 0; k < 10; k++) linea(k * 3, 180, k * 3 + 1, 172 - (k % 3) * 2, k % 2 ? hex('#5a6a2a') : hex('#7a8a3a')); }
    else { b_juncos(R, 30, 184, 12, 80, t, w, 611, 1.8); b_juncos(R, 72, 184, 5, 48, t, w, 612, 1.5); b_juncos(R, 286, 184, 12, 86, t, w, 613, 1.8); b_juncos(R, 250, 184, 5, 44, t, w, 614, 1.5); }
    return;
  }
  if (!cerca) {
    // el ficus en su maceta, con las hojas que se mueven con el aire del ventilador
    b_sombra(R, 14, 179, 12, 2, 0.7);
    for (let y = 160; y <= 179; y++) { const w = 9 - (y - 160) * 0.15; for (let x = Math.round(14 - w); x <= Math.round(14 + w); x++) pset(x, y, x > 14 + w - 3 ? hex('#5a3a22') : y === 160 ? hex('#c8a070') : (x + y) % 5 === 0 ? hex('#7a5232') : hex('#946a42')); }
    linea(14, 160, 14, 130, hex('#5a4228')); linea(14, 140, 6, 132, hex('#5a4228')); linea(14, 136, 22, 126, hex('#5a4228'));
    for (let k = 0; k < 16; k++) { const a = h(k, 1, 140) * Math.PI * 2, r = 4 + h(k, 2, 140) * 10, x = Math.round(14 + Math.cos(a) * r + Math.sin(t * 1.4 + k) * 0.7), y = Math.round(132 + Math.sin(a) * r * 0.8);
      disco(x, y, 2.2, k % 3 ? hex('#2a5a2a') : hex('#3a7a32')); pset(x - 1, y - 1, hex('#6aa84a')); }
    // la papelera con bolas de papel arrugado
    b_sombra(R, 303, 179, 10, 1.6, 0.7);
    for (let y = 164; y <= 179; y++) for (let x = 294; x <= 312; x++) pset(x, y, (x - 294) % 3 === 0 ? hex('#4a5048') : x > 308 ? hex('#5a6258') : hex('#7a8478'));
    rect(293, 163, 313, 164, hex('#a8b2a6'));
    for (const [x, y] of [[299, 161], [305, 160], [309, 162]]) { disco(x, y, 2.6, hex('#f0eee4')); pset(x - 1, y - 1, hex('#ffffff')); pset(x + 1, y, hex('#c8c6bc')); }
    return;
  }
  // la canaleta del tablero con los lápices, la goma y la escuadra
  rect(28, 150, 254, 160, hex('#3a2616')); rect(30, 150, 252, 152, hex('#8a6038')); rect(30, 153, 252, 158, hex('#6a4626'));
  for (const [x, l, c] of [[60, 34, '#e8c030'], [104, 28, '#2a6a3a'], [150, 30, '#c83a2a']]) { rect(x, 151, x + l, 153, hex(c)); rect(x, 151, x + l, 151, b_mez(hex(c), hex('#ffffff'), 0.4)); pset(x + l + 1, 152, hex('#e8c8a0')); pset(x + l + 2, 152, hex('#2a2a2a')); }
  rect(190, 150, 198, 154, hex('#e87a8a')); rect(190, 150, 198, 150, hex('#f8a8b0'));
  b_poli(R, [[30, 150], [58, 150], [30, 132]], (x, y) => (x + y) % 9 === 0 ? hex('#a8d8c0') : hex('#c8f0dc'), 1); b_poli(R, [[34, 147], [48, 147], [34, 138]], hex('#3a6e48'));
  // la taza de café humeante
  rect(214, 140, 230, 160, hex('#f0ece0')); rect(226, 140, 230, 160, hex('#c8c4b8')); rect(214, 140, 230, 141, hex('#ffffff')); rect(216, 142, 228, 143, hex('#4a2a12'));
  for (let y = 145; y <= 154; y++) { pset(231, y, hex('#c8c4b8')); pset(234, y, hex('#a8a498')); } rect(231, 144, 234, 145, hex('#c8c4b8')); rect(231, 154, 234, 155, hex('#c8c4b8'));
  rect(217, 148, 225, 152, hex('#2a5a9a'));
  for (let k = 0; k < 8; k++) { const uu = ((t * 0.5 + k / 8) % 1), x = Math.round(222 + Math.sin(uu * 6 + t * 1.8 + k) * 2.5), y = Math.round(138 - uu * 26); if ((1 - uu) * 0.7 > b_bay(x, y)) pset(x, y, b_mez(R.pget(x, y), hex('#ffffff'), 0.55 - uu * 0.3)); }
}
// ── C · Palenque ────────────────────────────────────────────────────────────────────────────────────────────────
// palenque(R, t, o): o.encuadre:
//   'templo' (por omisión): EL TEMPLO DE LAS INSCRIPCIONES EN LA SELVA, 1952, de día. Cámara 'general': el cielo tramado
//     de la selva húmeda con nubes de tres tonos a tres velocidades y el sol (x 236, y 26); dos sierras lejanas con
//     bruma; la selva de copas redondas; dos ceibas (la de la izquierda con dos monos aulladores, uno aúlla de vez en
//     cuando; la de la derecha, más baja, fuera de la zona de Atom) con lianas que se mecen; LA PIRÁMIDE de nueve cuerpos
//     de caliza gris (x 92–228, del suelo y 160 a la plataforma y 61) con sus sillares, musgo y matas en las cornisas, la
//     escalinata central con sus alfardas (x 145–175) y EL TEMPLO arriba (x 124–196, y 28–61) con cinco puertas, pilares
//     con restos de estuco rojo, el tejado en talud y la crestería calada (x 146–174, y 16–28); peones pequeños de la
//     excavación que suben y bajan con cestos; el claro de hierba con el camino de tierra; EL CAMPAMENTO a la derecha
//     (x 236–316, base y 162): la lona sobre dos palos, cajas, la mesa de tiestos, una carretilla, pala y cubo, el perro
//     que duerme a la sombra, y una fogata con su cazo y su humo; guacamayos que cruzan, mariposas azules, la niebla
//     baja que se arrastra entre los árboles. Suelo 166 (x 20–236 libre; la puerta del templo en x 160, y 50–61).
//     Cámara 'cerca': LA ESCALERA ESCONDIDA POR DENTRO, en sección: la escalera de caliza que baja de izquierda a derecha
//     (la rampa de x 40, y 150 a x 280, y 176, en escalones de 2 px; devuelve pisada(x), la y exacta del peldaño), el muro
//     de sillares húmedos con eflorescencias blancas, musgo y regueros, la bóveda en saledizo (tres hiladas que vuelan y
//     la losa de cierre) que baja por tramos, la masa de piedra de la pirámide arriba y abajo, el respiradero con su haz
//     de luz y su polvo, goteras que caen y salpican, escombro, cestos de cascote, un pico, una cuerda y una lámpara de
//     queroseno en un peldaño (x 230); al fondo, LA PUERTA TRIANGULAR DE LA CRIPTA (x 284–316, y 118–176) entreabierta,
//     con el canto tallado de la losa apenas visible en la penumbra. o.luz [x, y]: la lámpara que llevan los personajes
//     alumbra el muro a su alrededor (luz cálida). Suelo: la rampa.
//   'cripta': LA CRIPTA DE PAKAL. Cámara 'general': la cámara abovedada en perspectiva (punto de fuga x 160, y 56): el
//     suelo de losas, los muros de sillares con LOS NUEVE SEÑORES de estuco en relieve (cuatro en cada muro y uno al fondo,
//     con restos de rojo), la bóveda en saledizo con sus hiladas y la losa de cierre, dos vigas de piedra que la cruzan,
//     estalactitas que gotean; en el centro, EL SARCÓFAGO (el bloque, x 104–216, y 139–158) con LA GRAN LOSA (c_losa,
//     vista desde arriba en perspectiva, centro x 160, y 112); vasijas de ofrenda en el suelo; ningún cuerpo ni resto. Todo
//     en penumbra azulada; o.linterna [x, y] (o null): el haz de una linterna que barre la piedra (y o.linternaDe [x, y],
//     de dónde sale el haz: un cono tenue); o.real, o.sueno pasan a la losa. Suelo 162 (libre x 16–100 y 220–304).
//     Cámara 'cerca': LA LOSA DE CERCA llenando el cuadro (c_losa a escala grande, derecha: ancho 92, centro x 160, y 100, bajo el año;
//     con o.lado: girada 90°, ancho 140, centro x 156, y 94), sobre el canto oscuro del sarcófago y el suelo; o.lado,
//     o.sueno y o.real pasan a la losa; o.linterna [x, y] (por omisión, el haz pasea despacio por la piedra; null: luz
//     plena tenue). Suelo 180.
//   'taller': EL TALLER DE UN ESCULTOR MAYA, siglo VII, de noche. Cámara 'general': el cielo de noche con estrellas que
//     titilan y la luna (x 64, y 30); la selva oscura; a lo lejos, la pirámide en obras con su andamio y dos antorchas; la
//     palapa: el techo de palma por dentro (y 40–62), tres postes, dos antorchas que tiemblan y alumbran (x 40 y 256, y
//     92); el suelo de tierra apisonada con lascas; LA LOSA A MEDIO TALLAR sobre dos troncos (c_losa con o.tallado,
//     centro x 160, y 128); el banco de los pigmentos (cuencos rojo, azul y verde) a la izquierda, cinceles, mazos, un
//     cesto, un cántaro, tableros tallados apoyados al fondo; un aprendiz pequeño que barre al fondo; luciérnagas.
//     o.tallado 0–1 (por omisión 0,55). Suelo 160 (libre x 16–100 y 218–300). Cámara 'cerca': LA LOSA Y EL CINCEL DE CERCA:
//     la losa vista desde arriba (centro x 160, y 104, ancho 150) sobre los troncos, con el cincel y el mazo sobre la
//     piedra (o.cincel false: sin ellos, si la escena pone la mano), lascas y polvo, el cuenco de almagre y el pincel, la
//     antorcha a la izquierda (x 24, y 58) y su luz que tiembla. Suelo 176.
// Devuelve { encuadre, camara, suelo, libre, … } con la geometría de cada vista (ver cada una).
export function palenque(R, t, o = {}) {
  const enc = ['templo', 'cripta', 'taller'].includes(o.encuadre) ? o.encuadre : 'templo', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  const g = { templo: { general: c_pqTemplo, cerca: c_pqEscalera }, cripta: { general: c_pqCripta, cerca: c_pqLosaCerca }, taller: { general: c_pqTaller, cerca: c_pqTallerCerca } }[enc][cam](R, t, o);
  return { encuadre: enc, camara: cam, ...g };
}
const V_PALENQUE = { templo: { general: { col: ['#7ab8a8', '#2a6a3a'], geo: { suelo: 166 } }, cerca: { col: ['#1a1612', '#b8b4a4'], geo: { suelo: 176, rampa: [40, 150, 280, 176] } } },
  cripta: { general: { col: ['#1a1612', '#7a786c'], geo: { suelo: 162 } }, cerca: { col: ['#1a1612', '#b8b4a4'], geo: { suelo: 180 } } },
  taller: { general: { col: ['#1a1410', '#ffb050'], geo: { suelo: 160 } }, cerca: { col: ['#2a1a10', '#b8b4a4'], geo: { suelo: 176 } } } };
// palenqueDelante(R, t, o): lo que va POR DELANTE de los personajes en cada vista (con las mismas o.encuadre y
// o.camara): en el templo, las hojas grandes de la selva en las dos esquinas de abajo, que se mecen (x < 24 y x > 296);
// en la escalera, el polvo que brilla en el haz del respiradero y las gotas que caen; en la cripta, las motas del haz de
// la linterna (si hay linterna); en el taller, el poste de delante con su antorcha (x 300–312) y las chispas, y en el
// de cerca, el polvo de la talla que sube (o.polvo [x, y], si la escena lo pide) y el humo de la antorcha.
export function palenqueDelante(R, t, o = {}) {
  const enc = o.encuadre ?? 'templo', cam = o.camara ?? 'general', P = c_pqP;
  if (enc === 'templo' && cam !== 'cerca') {
    // las hojas grandes de la selva en primer plano (abajo a la izquierda y a la derecha), que se mecen
    for (const [bx, by, dir, k] of [[-4, 182, 1, 0], [6, 186, 1, 1], [324, 182, -1, 2], [312, 188, -1, 3]]) {
      const m = Math.sin(t * 1.3 + k * 1.7) * 2, L = 30 + (k % 2) * 8, a = -1.05 - (k % 2) * 0.35;
      c_pqHoja(R, bx, by, bx + dir * Math.cos(a) * L * 0.5 + m, by + Math.sin(a) * L, k);
    }
  } else if (enc === 'templo') {
    for (let k = 0; k < 9; k++) { const u = ((t * 0.11 + h(k, 1, 701)) % 1), x = Math.round(118 + u * 46 + Math.sin(t * 0.8 + k) * 3), y = Math.round(100 + u * 44 + Math.cos(t * 0.6 + k * 2) * 2); if (Math.sin(t * 2 + k) > -0.2) R.pset(x, y, k % 3 ? P.mota : P.motaL); }
    for (const [gx, fase] of [[96, 0], [204, 1.3], [252, 0.6]]) { const u = ((t + fase * 2.1) % 2.6) / 2.6, yc = c_pqTecho(gx) + 2; if (u > 0.5) { const yy = Math.round(lerp(yc, c_pqPisada(gx) - 1, ((u - 0.5) / 0.5) ** 2)); R.pset(gx, yy, P.gota); R.pset(gx, yy - 1, P.gotaS); } }
  } else if (enc === 'cripta') {
    if (o.linterna !== null) { const [lx, ly] = cam === 'cerca' ? (o.linterna ?? c_pqHazCerca(t, o)) : (o.linterna ?? [0, 0]); if (cam === 'cerca' || o.linterna) for (let k = 0; k < 12; k++) { const a = h(k, 1, 702) * 6.28 + t * 0.2 * (k % 2 ? 1 : -1), r = h(k, 2, 702) * 26, x = Math.round(lx + Math.cos(a) * r), y = Math.round(ly + Math.sin(a) * r * 0.8 - ((t * 3 + k * 5) % 10)); if (Math.sin(t * 2.5 + k * 1.9) > 0) R.pset(x, y, P.motaL); } }
  } else if (enc === 'taller' && cam !== 'cerca') {
    // el poste de delante, con su antorcha y las chispas que suben
    const x0 = 302; R.rect(x0, 40, x0 + 9, 179, P.palo); R.rect(x0 + 6, 40, x0 + 9, 179, P.paloS); R.rect(x0, 40, x0 + 1, 179, P.paloL);
    for (let y = 44; y < 180; y += 3) R.pset(x0 + 3 + ((y * 7) % 3), y, P.paloS);
    for (const yy of [70, 71, 120, 121]) R.rect(x0 - 1, yy, x0 + 10, yy, P.cuerda);
    c_pqAntorcha(R, 298, 104, t, 2);
    for (let k = 0; k < 6; k++) { const u = ((t * 0.7 + h(k, 1, 703)) % 1), x = Math.round(296 + Math.sin(t * 3 + k) * 3 - u * 8), y = Math.round(94 - u * 40); if (y > 50) R.pset(x, y, u < 0.5 ? P.fuegoL : P.fuego); }
  } else if (enc === 'taller') {
    for (let k = 0; k < 5; k++) { const u = ((t * 0.18 + k / 5) % 1), x = Math.round(26 + Math.sin(t * 0.9 + k * 2) * 4 + u * 14), y = Math.round(44 - u * 36); if (y > 4 && !(x > 18 && x < 172 && y < 22)) R.disco(x, y, 2 + u * 3, (X, Y) => (((X + Y + k) & 3) === 0 ? c_pqMez(R.pget(X, Y), P.humoS, 0.35) : R.pget(X, Y))); }
    if (o.polvo) { const [px, py] = o.polvo; for (let k = 0; k < 10; k++) { const u = ((t * 0.9 + h(k, 1, 704)) % 1), x = Math.round(px + (h(k, 2, 704) - 0.5) * 16 * u), y = Math.round(py - u * 14); R.pset(x, y, u < 0.5 ? P.motaL : P.mota); } }
  }
}
// ── D · Nazca ───────────────────────────────────────────────────────────────────────────────────────────────────
// nazca(R, t, o): o.encuadre:
//   'aire' (por omisión): EL DESIERTO DE NAZCA DESDE EL AIRE, de día: la pampa de piedras oscuras rojizas cruzada por
//     LÍNEAS RECTAS pálidas que se pierden hasta el horizonte, trapecios, y EL COLIBRÍ enorme (o.figura 'colibri' |
//     'mono' | 'arana'); las colinas al fondo, la sombra de una nube que pasa, una avioneta pequeña que cruza (fuera de la
//     zona de Atom). o.trazado 0–1: la figura se va trazando (para el cierre y la pausa). Cámara 'general': la pampa en
//     perspectiva con la figura en el centro. Cámara 'cerca': DESDE MÁS ALTO, CENITAL: el mono entero con su cola en
//     espiral, y gente nazca pequeña con estacas y cuerdas en sus bordes (o.trazado); suelo 180 (sin chibis).
//   'suelo': A RAS DE SUELO, AL ATARDECER: la llanura de piedras oscuras con una LÍNEA pálida que va hacia el horizonte,
//     las colinas rosadas, el cielo naranja y violeta, una escalera de mano apoyada (la de Reiche), su cinta métrica, una
//     escoba, una cantimplora, y una casita al fondo. o.raya 0–1: un trozo de raya nueva que se abre al apartar piedras.
//     Cámara 'general': suelo 158 (Reiche y Atom). Cámara 'cerca': las piedras oscuras de cerca a un lado de la raya,
//     con la tierra clara debajo; suelo 172.
export function nazca(R, t, o = {}) { return esqueleto(R, t, V_NAZCA, o, 'aire'); }
const V_NAZCA = { aire: { general: { col: ['#9ac8e8', '#7a4a3a'], geo: { suelo: 180 } }, cerca: { col: ['#7a4a3a', '#e8c8a0'], geo: { suelo: 180 } } },
  suelo: { general: { col: ['#f0a070', '#7a4a3a'], geo: { suelo: 158 } }, cerca: { col: ['#e8c8a0', '#5a3428'], geo: { suelo: 172 } } } };
export function nazcaDelante(R, t, o = {}) {}

// ── E · Núremberg 1561 y Basilea 1566 ──────────────────────────────────────────────────────────────────────────
// nuremberg(R, t, o): o.encuadre:
//   'tejados' (por omisión): NÚREMBERG AL AMANECER DEL 14 DE ABRIL DE 1561: la plaza del mercado con casas de entramado y
//     tejados empinados de teja, buhardillas, la torre de una iglesia gótica, la muralla y el castillo al fondo, una
//     fuente, el cielo del alba con el sol bajo (x 60, y 70; fuera de la barra). o.batalla 0–1: en el cielo, ESFERAS
//     ROJAS, AZULES Y NEGRAS, CRUCES y DOS TUBOS LARGOS que parecen pelear; con más de 0,8 cae humo detrás de los tejados.
//     o.halo 0–1: el sol con su halo, una columna de luz y dos soles falsos a los lados (la explicación). Cámara
//     'general': la plaza (suelo 162) con vecinos. Cámara 'cerca': desde un tejado, la torre y el cielo de cerca, el sol
//     a la izquierda; suelo 180.
//   'taller': EL TALLER DE GLASER: la prensa de madera de husillo, cajas de tipos (sin letras: bloques), planchas de
//     madera talladas, hojas colgadas a secar en cuerdas, tinta, la ventana con la calle. o.hoja 0–1: sale la hoja con la
//     batalla (c_hoja1561). Cámara 'general': suelo 160. Cámara 'cerca': la plancha de madera y la hoja sobre la mesa;
//     suelo 176.
//   'basilea': BASILEA EN 1566, de mañana: tejados distintos (más bajos, con la catedral de arenisca roja y sus dos
//     torres al fondo) y el Rin; o.bolas 0–1: bolas negras que cruzan delante del sol. Cámara 'general': suelo 166.
//     Cámara 'cerca': una ventana con una hoja colgada a secar y el cielo detrás; suelo 176.
export function nuremberg(R, t, o = {}) { return esqueleto(R, t, V_NUREM, o, 'tejados'); }
const V_NUREM = { tejados: { general: { col: ['#f0b088', '#9a3a2a'], geo: { suelo: 162 } }, cerca: { col: ['#f0b088', '#4a2e1e'], geo: { suelo: 180 } } },
  taller: { general: { col: ['#4a2e1e', '#e8d8b0'], geo: { suelo: 160 } }, cerca: { col: ['#7a5232', '#e8d8b0'], geo: { suelo: 176 } } },
  basilea: { general: { col: ['#c8d8e8', '#b86a4a'], geo: { suelo: 166 } }, cerca: { col: ['#c8d8e8', '#4a2e1e'], geo: { suelo: 176 } } } };
export function nurembergDelante(R, t, o = {}) {}

// ── F · Aurora 1897 ─────────────────────────────────────────────────────────────────────────────────────────────
// aurora(R, t, o): o.encuadre:
//   'pradera' (por omisión): UNA PRADERA DE ESTADOS UNIDOS DE NOCHE, 1897: una granja de madera con su porche y un
//     farol, la cerca, el granero, el campo de trigo que se mece, un tren lejano con su humo y sus ventanas encendidas;
//     estrellas. o.dirigible 0–1: UN DIRIGIBLE alargado con una barquilla y un FOCO POTENTE que barre los campos, cruza
//     el cielo (fuera de la zona de Atom). Cámara 'general': suelo 164. Cámara 'cerca': el porche de la granja de cerca,
//     el granjero lo mira con su farol (la escena lo pone), el dirigible al fondo; suelo 168.
//   'pueblo': AURORA, TEXAS, de día: la calle de tierra con casas de tablas y porches, la oficina del telégrafo con su
//     poste y cables, la herrería con su yunque y su humo, el almacén, carros, caballos, y EL MOLINO DEL JUEZ (torre de
//     madera con las aspas metálicas, x 230–270, y 40–150; las aspas fuera de la zona de Atom). o.choque 0–1 (de noche):
//     con borde de leyenda, el dirigible baja, choca contra el molino y hay un destello de lejos, sin nadie a la vista.
//     o.hora 'dia' (por omisión) o 'noche'. Cámara 'general': suelo 164. Cámara 'cerca': el molino de cerca con las
//     aspas que giran (o.viento), un abrevadero, la cerca; suelo 170.
//   'cocina': UNA COCINA DE 1897 POR LA MAÑANA: la cocina de hierro con la cafetera humeante, la mesa con mantel de
//     cuadros, pan, tazas y EL PERIÓDICO abierto (c_periodico, con el dibujo del dirigible, sin letras), la ventana con el
//     pueblo medio vacío y las vías del tren lejos. Cámara 'general': suelo 160. Cámara 'cerca': la mesa con el periódico
//     y el café; suelo 176.
//   'redaccion': LA REDACCIÓN DE UN PERIÓDICO DE 1897: mesas con cartas apiladas, un telégrafo que tecletea, chimeneas
//     de quinqué, la prensa al fondo. Cámara 'general': suelo 160. Cámara 'cerca': la mesa con las cartas que se apilan;
//     suelo 176.
export function aurora(R, t, o = {}) { return esqueleto(R, t, V_AURORA, o, 'pradera'); }
const V_AURORA = { pradera: { general: { col: ['#0e1428', '#8a9a4a'], geo: { suelo: 164 } }, cerca: { col: ['#0e1428', '#a8845a'], geo: { suelo: 168 } } },
  pueblo: { general: { col: ['#9ac8e8', '#c8a070'], geo: { suelo: 164 } }, cerca: { col: ['#9ac8e8', '#a8845a'], geo: { suelo: 170 } } },
  cocina: { general: { col: ['#a8845a', '#e8e0c8'], geo: { suelo: 160 } }, cerca: { col: ['#e8e0c8', '#a8845a'], geo: { suelo: 176 } } },
  redaccion: { general: { col: ['#6e5236', '#e8e0c8'], geo: { suelo: 160 } }, cerca: { col: ['#e8e0c8', '#6e5236'], geo: { suelo: 176 } } } };
export function auroraDelante(R, t, o = {}) {}

// ── G · El cielo de la guerra ───────────────────────────────────────────────────────────────────────────────────
// guerra(R, t, o): o.encuadre:
//   'cabina' (por omisión): LA CABINA DE UN CAZA NOCTURNO SOBRE EL RIN, finales de 1944, de noche: la cúpula con su
//     armazón, el panel con relojes de esfera verde (sin números: agujas y marcas), la pantalla del radar con su barrido;
//     fuera, el cielo nocturno con nubes a la luz de la luna y abajo el río y la niebla; o.luces 0–1: TRES BOLAS DE LUZ
//     NARANJA que siguen al avión y se mueven en fila. Cámara 'general': desde dentro, tras los dos asientos (los chibis
//     sentados en suelo 170, x 90–230). Cámara 'cerca': DESDE FUERA, el avión de perfil (un bimotor negro de doble cola,
//     x 60–260) con las tres luces detrás; sin chibis (suelo 180).
//   'lago': UN LAGO SUECO DE NOCHE, verano de 1946: pinos, una casita roja con su ventana encendida, un muelle de madera,
//     el agua con reflejos, el cielo claro del norte; o.cohete 0–1: UNA ESTELA DE LUZ que cruza el cielo y se deshace en
//     chispas como un meteoro (fuera de la zona de Atom). Cámara 'general': suelo 162 (los militares en el muelle).
//     Cámara 'cerca': el muelle de cerca con una libreta y unos prismáticos sobre la baranda; suelo 172.
export function guerra(R, t, o = {}) { return esqueleto(R, t, V_GUERRA, o, 'cabina'); }
const V_GUERRA = { cabina: { general: { col: ['#0e1428', '#4a5232'], geo: { suelo: 170, libre: [90, 230] } }, cerca: { col: ['#0e1428', '#1a2a44'], geo: { suelo: 180 } } },
  lago: { general: { col: ['#2a3a5a', '#1a2a44'], geo: { suelo: 162 } }, cerca: { col: ['#2a3a5a', '#7a5232'], geo: { suelo: 172 } } } };
export function guerraDelante(R, t, o = {}) {}

// ── El hilo visual, los objetos y los gags ──────────────────────────────────────────────────────────────────────
// c_maqueta(R, x, y, t, o): LA MAQUETA QUE CUELGA de un hilo sobre la mesa del estudio (x, y: el punto del techo del
// que cuelga; se balancea despacio). o.forma: 'esfera' (una esfera de madera pintada con un aro, la de 1561),
// 'dirigible', 'cohete', 'platillo' o 'arbol' (un arbolito maya con su ave en la copa, el cierre); o.cambio 0–1: el
// cambio de una forma a la siguiente (o.forma2), con un destello. o.escala (1 = unos 16 px de alto).
export function c_maqueta(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 1, y, x, y + 10 * s, hex('#e8e4da')); R.rect(x - 6 * s, y + 10 * s, x + 6 * s, y + 18 * s, C.ambar); }
// c_losa(R, x, y, t, o): LA LOSA DE PAKAL, dibujada de verdad (fiel a la iconografía, simplificada al pixel) como un
// relieve de caliza con luz y sombra (cada figura en resalte, con su canto de luz arriba a la izquierda, su sombra abajo
// a la derecha y sus incisiones): abajo, LAS FAUCES abiertas del inframundo (una U con dientes, ojos y los dos hocicos
// que se enroscan hacia arriba); sobre ellas, PAKAL reclinado, vestido de joven dios del maíz (el tocado de hojas hacia
// atrás, una mano alzada, la rodilla levantada); detrás de él sube EL ÁRBOL DEL MUNDO en cruz, con anillos y un espejo en
// el tronco, la serpiente bicéfala sobre los brazos (con sus dos cabezas de fauces abiertas en las puntas) y cuentas de
// jade colgando; en la copa, EL AVE SAGRADA con su cresta, su pico y la cola larga; volutas y cuentas en los huecos; y
// el marco, con cartuchos de glifos redondeados rellenos de puntos, aros, barras y volutas (nunca una forma de letra).
// Grano de la piedra, poros, el bisel del canto y la ranura del marco. x, y: el centro. Opciones:
//   o.ancho (px a lo ancho de la losa derecha; por omisión 60; el alto es 1,7 veces el ancho).
//   o.lado (true: girada 90° en el sentido del reloj, como la miró von Däniken: el ave queda a la derecha, la punta del
//     «cohete»; las fauces a la izquierda, sus «llamas»; Pakal, sentado e inclinado hacia delante con la mano en los
//     «mandos»).
//   o.sueno 0–1: LA LECTURA DE COHETE con borde de sueño: las fauces arden (llamas animadas) y por detrás salen lenguas
//     de fuego más allá del canto; el árbol y el ave se vuelven fuselaje y morro de metal azulado con remaches, el tocado
//     un casco; un halo azul tramado que ondula alrededor de la losa y destellos de sueño.
//   o.real 0–1: LA LECTURA VERDADERA se ilumina: el árbol y la serpiente en jade, el ave en verde quetzal con el pecho
//     rojo, las fauces en el estuco rojo original; late despacio.
//   o.persp (1 = de frente; menos: aplastada en vertical, vista desde arriba en perspectiva), o.fuga (0–0,5: cuánto se
//     estrecha el canto de arriba, el lejano), o.grosor (px del canto delantero visto; por omisión 0).
//   o.tallado 0–1 (por omisión 1): la parte de abajo está tallada hasta esa fracción; la de arriba es piedra en bruto con
//     marcas de cincel y el dibujo esbozado con almagre rojo (para el taller del escultor). Devuelve la V del frente.
//   o.ambiente 0–1 (por omisión 1: luz plena) y o.foco [x, y, r] (el haz de una linterna sobre la piedra): con poca luz
//     la losa queda en penumbra y solo se lee bajo el haz. o.oscuro 0–1: la apaga más (lejos, de noche).
// Devuelve { caja: [x0, y0, x1, y1], frente: V del tallado, M } (M(U, V) → [x, y]: el punto de la losa en pantalla, con
// U 0–100 a lo ancho y V 0–170 de arriba abajo de la losa derecha; las escenas lo usan para poner la mano o el cincel).
export function c_losa(R, x, y, t, o = {}) {
  const w = o.ancho ?? 60, s = w / 100, lado = !!o.lado, pz = o.persp ?? 1, fu = o.fuga ?? 0;
  const sue = Math.max(0, Math.min(1, o.sueno ?? 0)), rea = Math.max(0, Math.min(1, o.real ?? 0)), tal = Math.max(0, Math.min(1, o.tallado ?? 1));
  const amb = o.ambiente ?? 1, foco = o.foco ?? null, osc = o.oscuro ?? 0, corte = 170 * (1 - tal);
  const k85 = 85 * s * pz;
  const M = (U, V) => { let du = (U - 50) * s; const dv = (V - 85) * s * pz; du *= 1 + fu * (dv / k85); return lado ? [x - dv, y + du] : [x + du, y + dv]; };
  const Mi = (X, Y) => { let du, dv; if (lado) { dv = x - X; du = Y - y; } else { du = X - x; dv = Y - y; } return [du / (1 + fu * (dv / k85)) / s + 50, dv / (s * pz) + 85]; };
  // la luz: el ambiente y el haz de la linterna (con su borde suave)
  const lum = (X, Y) => { let l = amb; if (foco) { const d = Math.hypot(X - foco[0], (Y - foco[1]) * 1.15) / foco[2]; if (d < 1) l += (1 - d) ** 1.4 * 1.05; } return Math.min(1.3, l) * (1 - osc * 0.7); };
  const LZ = c_losaLZ, pulso = 0.86 + 0.14 * Math.sin(t * 3), gr = Math.min(1, 0.35 + s * 0.6);   // gr: el grano, más fino cuanto más pequeña
  // el color de un punto de piedra con su nivel (0–9), el grano y los tintes del sueño y de la lectura verdadera
  const piedra = (X, Y, niv, l) => {
    const g = ((h(X, Y, 581) - 0.5) * 0.7 + (h(X >> 2, Y >> 2, 582) - 0.5) * 0.7) * gr - (h(X, Y, 583) < 0.03 * gr ? 1.4 : 0);
    return c_pqTono(LZ, (niv + g) * lum(X, Y), X, Y);
  };
  const tinte = (c, X, Y, l, niv) => {
    if (sue > 0) {
      if (l === 'fauces') { const f = Math.sin(t * 9 + X * 0.45 + Y * 0.3) + (h(X >> 1, (Y >> 1) + Math.floor(t * 10), 584) - 0.5) * 1.6 + niv * 0.25 - 1; c = c_pqMez(c, c_pqTono(c_losaFL, 1.6 + f, X, Y), sue * 0.85); }
      else if (l === 'arbol' || l === 'ave' || l === 'casco') { const m = c_pqTono(c_losaMT, niv * 0.42 - 0.4 + (h(X, Y, 585) - 0.5) * 0.4, X, Y); c = c_pqMez(c, ((X * 3 + Y * 5) % 9 === 0 && niv > 6) ? c_losaMT[0] : m, sue * (l === 'ave' ? 0.6 : 0.75)); }
    }
    if (rea > 0) {
      const a = rea * 0.82 * pulso, v = niv * 0.45 - 0.9;
      if (l === 'arbol') c = c_pqMez(c, c_pqTono(c_losaJA, v, X, Y), a);
      else if (l === 'ave') c = c_pqMez(c, c_pqTono(c_losaQU, v, X, Y), a);
      else if (l === 'pecho') c = c_pqMez(c, c_pqTono(c_losaER, v + 0.6, X, Y), a);
      else if (l === 'fauces') c = c_pqMez(c, c_pqTono(c_losaER, v, X, Y), a);
    }
    return c;
  };
  // la caja en pantalla (con margen para el halo y las llamas del sueño)
  const esq = [M(0, 0), M(100, 0), M(0, 170), M(100, 170)], mg = 2 + (sue > 0 ? 6 + 44 * s * pz * sue : 0) + (o.grosor ?? 0);
  const x0 = Math.max(0, Math.floor(Math.min(...esq.map((p) => p[0])) - mg)), x1 = Math.min(319, Math.ceil(Math.max(...esq.map((p) => p[0])) + mg));
  const y0 = Math.max(0, Math.floor(Math.min(...esq.map((p) => p[1])) - mg)), y1 = Math.min(179, Math.ceil(Math.max(...esq.map((p) => p[1])) + mg));
  // el canto delantero (cuando se ve desde arriba)
  if (o.grosor) { const [a, b] = [M(0, 170), M(100, 170)], g = o.grosor; R.poligono([[a[0], a[1]], [b[0], b[1]], [b[0], b[1] + g], [a[0], a[1] + g]], (X, Y) => piedra(X, Y, (Y - a[1]) < 1 ? 6.4 : 3.6 - (Y - a[1]) / g, 0)); }
  // ── el fondo de la losa, píxel a píxel: el campo rebajado, el marco, la ranura, el bisel y la piedra en bruto
  const B = R.buf;
  for (let Y = y0; Y <= y1; Y++) for (let X = x0; X <= x1; X++) {
    const [U, V] = Mi(X + 0.5, Y + 0.5);
    if (U >= 0 && U <= 100 && V >= 0 && V <= 170) {
      let niv;
      if (U < 1.3 || V < 1.3) niv = 7.6; else if (U > 98.7 || V > 168.7) niv = 3.2;
      else if (V < corte) { niv = 6.3 + (h(X >> 2, Y >> 2, 586) - 0.5) * 0.7 + (Math.sin((U * 0.7 + V) * 1.3) > 0.93 ? -0.7 : 0); }
      else if (Math.abs(U - 9) < 0.8 || Math.abs(U - 91) < 0.8 || (Math.abs(V - 9) < 0.8 && U > 9 && U < 91) || (Math.abs(V - 161) < 0.8 && U > 9 && U < 91)) niv = 3.0;
      else if (U < 9 || U > 91 || V < 9 || V > 161) niv = 5.9; else niv = 4.9 + ((Math.floor(U * 0.9) + Math.floor(V * 0.9)) % 7 === 0 ? -0.5 : 0);
      if (V >= corte && V < corte + 3 && corte > 0) niv -= 1.2;   // el frente del tallado, con su escalón
      B[Y * 320 + X] = piedra(X, Y, niv, 0);
    } else if (sue > 0) {
      // fuera de la losa: las llamas que salen por detrás de las fauces y el halo azul del sueño
      const L = 44 * sue * (0.55 + 0.45 * Math.abs(Math.sin(U * 0.23 + t * 7))) * Math.max(0, 1 - Math.abs(U - 50) / 30);
      if (V > 170 && V < 170 + L && U > 18 && U < 82) { const q = (V - 170) / L + (h(X, Y + Math.floor(t * 20), 587) - 0.5) * 0.3; B[Y * 320 + X] = c_pqTono(c_losaFL, 3.4 - q * 3.4, X, Y); continue; }
      const d = Math.max(-U, U - 100, -V, V - 170) * s, ond = 3.5 * sue + Math.sin(t * 4 + (U + V) * 0.15) * 1.2;
      if (d < ond && c_pqU(X + Math.floor(t * 4), Y) < (1 - d / ond) * 0.9 * sue) B[Y * 320 + X] = c_pqMez(B[Y * 320 + X], d < ond * 0.4 ? c_losaSU[2] : d < ond * 0.7 ? c_losaSU[1] : c_losaSU[0], 0.85);
    }
  }
  // ── las figuras en resalte: el canto de luz, la sombra y el cuerpo; lo de arriba del frente, solo esbozado
  const F = c_losaFormas(), d1 = Math.max(1, Math.round(s * 0.9));
  const NIVL = { pakal: 7.3, casco: 7.3, glifo: 6.5, adorno: 6.3 };
  for (const f of F.formas) { if (f.v < corte) continue; const pm = f.p.map(([U, V]) => M(U, V)), nb = NIVL[f.l] ?? 6.8;
    for (const [ox, oy, nivF] of [[-1, -1, () => 8.7], [d1, d1, () => 2.4], [0, 0, (X, Y) => nb + (h(X >> 1, Y >> 1, 588) - 0.5) * 0.6]])
      R.poligono(pm.map(([a, b]) => [a + ox, b + oy]), (X, Y) => { const n = nivF(X, Y); return tinte(piedra(X, Y, n, f.l), X, Y, f.l, n); }); }
  // el esbozo de almagre de lo que falta por tallar
  if (corte > 0) for (const f of F.formas) if (f.v < corte) { const n = f.p.length; for (let i = 0; i < n; i += 2) { const [a, b] = M(...f.p[i]), [c, d] = M(...f.p[(i + 2) % n]); R.linea(a, b, c, d, (X, Y) => c_pqMez(c_losaER[2], LZ[2], Math.max(0, 1 - lum(X, Y)) * 0.8)); } }
  // las incisiones: anillos del tronco, ojos, plumas, los puntos y barras de los glifos
  const inc = (X, Y) => tinte(c_pqTono(LZ, 2.2 * lum(X, Y), X, Y), X, Y, '', 2.2);
  for (const [a, b, c, d] of F.lineas) { if ((b + d) / 2 < corte) continue; const p = M(a, b), q = M(c, d); R.linea(p[0], p[1], q[0], q[1], inc); }
  const rp = Math.max(0.5, 0.75 * s);
  for (const [U, V] of F.puntos) { if (V < corte) continue; const p = M(U, V); if (rp < 0.8) R.pset(Math.floor(p[0]), Math.floor(p[1]), inc(p[0] | 0, p[1] | 0)); else R.disco(p[0], p[1], rp, inc); }
  // los destellos del sueño alrededor
  if (sue > 0.2) for (let k = 0; k < 7; k++) { const a = h(k, 1, 589) * 6.28, r = (60 + h(k, 2, 589) * 30), [px, py] = M(50 + Math.cos(a) * r * 0.75, 85 + Math.sin(a) * r * 1.1), b = Math.sin(t * 3 + k * 2.3);
    if (b > 0.3 && px > 2 && px < 317 && py > 2 && py < 177 && !(px > 272 && py < 48)) { const c = b > 0.8 ? c_losaSU[2] : c_losaSU[1]; R.pset(px, py, c); R.pset(px - 1, py, c_losaSU[0]); R.pset(px + 1, py, c_losaSU[0]); R.pset(px, py - 1, c_losaSU[0]); R.pset(px, py + 1, c_losaSU[0]); } }
  return { caja: [x0, y0, x1, y1], frente: corte, M };
}
// c_hoja1561(R, x, y, t, o): LA HOJA DE GLASER: un pliego con el grabado de la batalla (esferas, cruces, tubos y el sol
// sobre los tejados) y bloques de trazos debajo (nunca letras). o.ciudad 'basilea' (la de las bolas negras). o.escala.
export function c_hoja1561(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 10 * s, y - 14 * s, x + 10 * s, y, hex('#e8d8b0')); }
// c_libro(R, x, y, t, o): EL LIBRO de von Däniken: tapa dura oscura con una nave dorada y un rayo de luz, lomo dorado,
// sin letras; o.abierto (con dibujos: astronautas que bajan y gente antigua de rodillas, con borde de sueño). o.escala.
export function c_libro(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 6 * s, y - 9 * s, x + 6 * s, y, hex('#1e2a4a')); }
// c_periodico(R, x, y, t, o): EL PERIÓDICO DE 1897: columnas de trazos y el grabado de un dirigible en el centro, sin
// letras. o.vuela 0–1: sale volando arrancado por el viento (el gag 6). o.escala.
export function c_periodico(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 9 * s, y - 12 * s, x + 9 * s, y, C.papelD); }
// c_gagAA(R, x, y, t, o): o.tipo:
//   'maquina': UNA MÁQUINA DE ESCRIBIR de los sesenta; o.carro 0–1: suena la campanilla y el carro sale disparado.
//   'ruedas': UN JUGUETE DE RUEDA DENTRO DE RUEDA de latón; o.rueda 0–1: rueda en todas direcciones a la vez.
//   'linterna': UNA LINTERNA de metal; o.parpadeo 0–1 y o.dir (hacia dónde apunta el haz).
//   'escoba': UNA ESCOBA de paja con su raya de barrido; o.espiral 0–1: la raya acaba en espiral.
//   'gafas': UNAS GAFAS DE SOL de los cincuenta; o.soles (true: en los cristales se reflejan tres soles).
//   'reloj': UN RELOJ DE PULSERA que lanza un reflejo naranja; o.reflejo [x, y] (dónde cae la bolita de luz).
//   'cristal': UN CRISTALITO DE HIELO hexagonal que abre la luz en un halo; o.halo 0–1.
//   o.escala en todos.
export function c_gagAA(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 3 * s, y - 3 * s, x + 3 * s, y, C.ambar); }

// mezcla de dos colores (0 → a, 1 → b), umbral de Bayer 4 × 4, rampa tramada, tramo suave y ruido de valor
const b_mez = (a, b, u) => { if (u <= 0) return a; if (u >= 1) return b; const r = (a & 255) + ((b & 255) - (a & 255)) * u, g = ((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * u, bl = ((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * u; return (0xff000000 | (Math.round(bl) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0; };

const B_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const b_bay = (x, y) => (B_BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;

const b_rampa = (Q, v, x, y) => { const i = Math.floor(v), f = v - i; return Q[Math.max(0, Math.min(Q.length - 1, f > b_bay(x, y) ? i + 1 : i))]; };

const b_tramo = (v, a, b) => Math.max(0, Math.min(1, (v - a) / (b - a)));

const b_suave = (u) => u * u * (3 - 2 * u);

function b_ruido(x, y, k = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = b_suave(x - xi), fy = b_suave(y - yi);
  const a = h(xi, yi, k), b = h(xi + 1, yi, k), c = h(xi, yi + 1, k), d = h(xi + 1, yi + 1, k);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}

const b_P = (...l) => l.map(hex);

const B_VACIO = 0x01020304;

// los fondos fijos: se pintan una vez en un búfer (con lo que queda vacío marcado) y se reutilizan
const b_capas = new Map();

function b_capa(R, clave, dibuja) {
  let b = b_capas.get(clave);
  if (!b) { b = R.nuevo(); b.fill(B_VACIO); const prev = R.usar(b); dibuja(); R.usar(prev); b_capas.set(clave, b); }
  return b;
}

// vuelca la capa fija sobre la pantalla entre las filas y0 e y1, saltando lo vacío; con tinte (k 0–1 hacia el color c,
// más fuerte cerca de [tx, ty]) para la luz de la visión
function b_volcar(R, b, y0, y1, tin) {
  const B = R.buf;
  for (let y = y0; y <= y1; y++) { const f = y * 320;
    for (let x = 0; x < 320; x++) { const c = b[f + x]; if (c === B_VACIO) continue;
      if (tin) { const k = tin.k * Math.max(0.25, 1 - Math.hypot(x - tin.x, (y - tin.y) * 1.3) / tin.r); B[f + x] = k > 0.02 ? b_mez(c, tin.c, k) : c; } else B[f + x] = c; } }
}

// relleno de polígono tramado por opacidad (a 0–1): lo que aparece de la visión se materializa a trama, no de golpe
function b_poli(R, pts, col, a = 1) {
  if (a <= 0) return;
  let y0 = Infinity, y1 = -Infinity; for (const [, y] of pts) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  for (let y = Math.max(0, Math.ceil(y0)); y <= Math.min(179, Math.floor(y1)); y++) {
    const xs = [];
    for (let i = 0; i < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length]; if ((ay <= y + 0.5 && by > y + 0.5) || (by <= y + 0.5 && ay > y + 0.5)) xs.push(ax + (y + 0.5 - ay) / (by - ay) * (bx - ax)); }
    xs.sort((p, q) => p - q);
    for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) if (a >= 1 || a > b_bay(x, y)) R.pset(x, y, typeof col === 'function' ? col(x, y) : col);
  }
}

// sombra tramada (elipse) que oscurece lo que hay debajo
function b_sombra(R, cx, cy, rx, ry, f = 0.7) {
  for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d <= 1 && (d < 0.55 || b_bay(x, y) > 0.4)) R.pset(x, y, b_mez(R.pget(x, y), hex('#1a1008'), 1 - f)); }
}

// el degradado tramado del cielo (rampa P de arriba abajo hasta y hor), teñido de ámbar alrededor de la visión
function b_cieloQ(R, hor, Pc, vis) {
  const B = R.buf, n = Pc.length - 1, ambar = hex('#ffb050'), oscuro = hex('#5a4a6a');
  for (let y = 0; y < hor; y++) { const f = y * 320, u = Math.pow(y / hor, 1.25) * n;
    for (let x = 0; x < 320; x++) { let c = b_rampa(Pc, u + (h(x >> 3, y >> 2, 61) - 0.5) * 0.35, x, y);
      if (vis) { const d = Math.hypot(x - vis.x, (y - vis.y) * 1.4), g = Math.max(0, 1 - d / vis.r); c = b_mez(c, oscuro, vis.k * 0.3 * (1 - g)); if (g > 0) c = b_mez(c, ambar, vis.k * g * g * 0.85); }
      B[f + x] = c; } }
}

// el sol con su halo tramado
function b_sol(R, x, y, r, t) {
  const L = b_P('#fff8d8', '#ffeaa0', '#ffd878');
  for (let j = -r * 2.4; j <= r * 2.4; j++) for (let i = -r * 2.4; i <= r * 2.4; i++) { const d = Math.hypot(i, j), xx = Math.round(x + i), yy = Math.round(y + j);
    if (d <= r) R.pset(xx, yy, d < r - 2 ? L[0] : L[1]);
    else { const g = 1 - (d - r) / (r * 1.4); if (g > 0 && g * 0.8 + Math.sin(t * 2) * 0.04 > b_bay(xx, yy)) R.pset(xx, yy, b_mez(R.pget(xx, yy), L[2], 0.35 + g * 0.3)); } }
}

// una nube de tres tonos: pompas alrededor de una base plana; la luz viene de arriba a la derecha
function b_nube(R, cx, cy, w, sem, T3) {
  const n = 5 + Math.floor(h(sem, 1, 62) * 3), pom = [];
  for (let i = 0; i < n; i++) { const u = i / (n - 1) - 0.5, r = w * (0.2 + 0.12 * (1 - Math.abs(u) * 2)) * (0.8 + h(sem, i, 63) * 0.4); pom.push([cx + u * w * 0.82, cy - r * 0.45 - h(sem, i, 64) * w * 0.05, r]); }
  const base = cy + w * 0.1, x0 = Math.floor(cx - w * 0.75), x1 = Math.ceil(cx + w * 0.75), y0 = Math.floor(cy - w * 0.55);
  for (let y = y0; y <= base; y++) for (let x = x0; x <= x1; x++) {
    let m = 0, luz = -1; for (const [px, py, r] of pom) { const d = Math.hypot(x - px, (y - py) * 1.1) / r; if (d < 1) { m = Math.max(m, 1 - d); luz = Math.max(luz, ((px - x) * -0.5 + (py - y)) / r); } }
    if (m <= 0) continue; if (m < 0.12 && m / 0.12 < b_bay(x, y)) continue;
    const abajo = (y - (base - w * 0.12)) / (w * 0.12);
    const k = abajo > 0.2 ? 2 : luz > 0.35 + (h(x, y, 65) - 0.5) * 0.3 ? 0 : luz < -0.15 || abajo > -0.4 + b_bay(x, y) * 0.5 ? 2 - (luz > -0.4 ? 1 : 0) : 1;
    R.pset(x, y, T3[k]);
  }
}

// las tres capas de nubes, a tres velocidades
function b_nubesQ(R, t, capas, T3) { for (const [x0, y, w, v, sem] of capas) b_nube(R, (((x0 + t * v) % 440) + 440) % 440 - 60, y, w, sem, T3); }

// aves: garcetas blancas que cruzan aleteando y golondrinas que pican sobre el agua
function b_garcetas(R, t, y, n, v, cada) {
  for (let k = 0; k < n; k++) { const x = Math.round(340 - (((t + k * 0.7) * v + k * 9) % (cada * v + 40))), yy = Math.round(y + k * 3 + Math.sin(t * 1.3 + k) * 2), a = Math.sin(t * 7 + k * 2) > 0;
    if (x < -10 || x > 330) continue;
    R.pset(x, yy, hex('#f4f0e8')); R.pset(x + 1, yy, hex('#f4f0e8')); R.pset(x + 2, yy, hex('#d8d4cc')); R.pset(x - 1, yy, hex('#e8b838')); R.pset(x + 3, yy + 1, hex('#2a2420'));
    if (a) { R.pset(x, yy - 1, hex('#ffffff')); R.pset(x + 1, yy - 2, hex('#ffffff')); R.pset(x - 1, yy - 2, hex('#e8e4dc')); } else { R.pset(x, yy + 1, hex('#d8d4cc')); R.pset(x + 1, yy + 2, hex('#c8c4bc')); } }
}

function b_golondrinas(R, t, y0, y1, n) {
  for (let k = 0; k < n; k++) { const u = ((t * 0.18 + k * 0.37) % 1), x = Math.round(-20 + u * 360 + Math.sin(t * 2 + k) * 6), y = Math.round(y0 + (y1 - y0) * (0.5 + 0.5 * Math.sin(u * 9 + k))), a = Math.sin(t * 12 + k) > 0;
    R.pset(x, y, hex('#1a2030')); R.pset(x + 1, y, hex('#1a2030')); R.pset(x - 1, y + (a ? -1 : 1), hex('#2a3040')); R.pset(x + 2, y + (a ? -1 : 1), hex('#2a3040')); R.pset(x - 1, y + 1, hex('#c86a4a')); }
}

// el zigurat lejano, brumoso, de cinco pisos con su rampa
function b_zigurat(R, cx, yb, s, c) {
  for (let k = 0; k < 5; k++) { const w = (22 - k * 4) * s, y1 = yb - k * 5 * s, y0 = y1 - 5 * s + 1;
    R.rect(Math.round(cx - w), Math.round(y0), Math.round(cx + w), Math.round(y1), c[1]); R.rect(Math.round(cx - w), Math.round(y0), Math.round(cx + w), Math.round(y0), c[2]);
    R.rect(Math.round(cx + w - 2 * s), Math.round(y0), Math.round(cx + w), Math.round(y1), c[0]);
    for (let x = Math.round(cx - w) + 2; x < cx + w - 2; x += 3) R.pset(x, Math.round(y1 - 1), c[0]); }
  R.linea(Math.round(cx), yb, Math.round(cx), Math.round(yb - 22 * s), c[2]); R.linea(Math.round(cx + 1), yb, Math.round(cx + 1), Math.round(yb - 22 * s), c[0]);
  R.rect(Math.round(cx - 3 * s), Math.round(yb - 28 * s), Math.round(cx + 3 * s), Math.round(yb - 25 * s), c[1]);
}

// una casa de adobe de los desterrados: revoque con manchas y desconchones que enseñan el ladrillo, el lado en sombra,
// la azotea con su pretil, las vigas que asoman, la puerta de madera, un ventanuco con celosía y lo que hay arriba
function b_casa(R, x0, yb, w, al, sem, o = {}) {
  const { rect, pset, linea } = R, x1 = x0 + w, y0 = yb - al, lado = o.lado ?? Math.max(3, Math.round(w * 0.16));
  const Ad = b_P('#9a7448', '#b88c5c', '#c8a070', '#d8b484', '#e8c89c'), lad = b_P('#7a5634', '#8a6440', '#9a7448');
  // el lado en sombra (la luz viene de la derecha: el lado es el izquierdo)
  for (let y = y0 + 2; y <= yb; y++) for (let x = x0 - lado; x < x0; x++) { if (y < y0 + 2 + (x0 - x) * 0.5) continue; pset(x, y, lad[(h(x >> 1, y >> 1, sem) * 3) | 0]); }
  for (let y = y0; y <= yb; y++) for (let x = x0; x <= x1; x++) {
    const n = h(x >> 1, y >> 1, sem + 1) * 0.6 + h(x, y, sem + 2) * 0.4, luz = (x - x0) / w;
    let c = b_rampa(Ad, 1.2 + luz * 1.4 + (n - 0.5) * 1.6 - (y > yb - 3 ? 1 : 0), x, y);
    const ds = b_ruido(x * 0.18, y * 0.25, sem + 3); if (ds > 0.78) { const fila = (y + 40) % 4, col = (x + (((y + 40) >> 2) & 1) * 3) % 6; c = fila === 0 || col === 0 ? Ad[0] : h(x >> 1, y >> 2, sem + 4) > 0.5 ? hex('#a86a40') : hex('#b87a4a'); }   // el ladrillo que asoma
    else if (ds > 0.74) c = Ad[0];
    pset(x, y, c);
  }
  rect(x0 - 1, y0 - 2, x1 + 1, y0 - 1, Ad[4]); rect(x0 - 1, y0, x1 + 1, y0, Ad[1]); rect(x0 - lado, y0 + 1, x0 - 1, y0 + 1, lad[2]);   // el pretil
  for (let x = x0 + 3; x < x1 - 1; x += 5) { pset(x, y0 + 2, hex('#4a3020')); pset(x + 1, y0 + 2, hex('#6a4a2a')); pset(x, y0 + 3, b_mez(Ad[1], hex('#000000'), 0.2)); }   // las vigas
  if (o.puerta !== false) { const px = x0 + Math.round(w * (o.px ?? 0.3)), pw = Math.max(4, Math.round(w * 0.18)), ph = Math.min(al - 5, 11);
    rect(px - 1, yb - ph - 1, px + pw + 1, yb - ph, hex('#5a3a20')); rect(px, yb - ph + 1, px + pw, yb, hex('#2a1810'));
    for (let y = yb - ph + 1; y <= yb; y++) { pset(px + pw - 1, y, hex('#6a4426')); if (y % 3 === 0) pset(px + pw, y, hex('#4a3020')); }   // la hoja entornada
    rect(px - 1, yb, px + pw + 1, yb, Ad[0]); }
  if (o.ventana !== false && w > 22) { const vx = x0 + Math.round(w * 0.68), vy = y0 + 5; rect(vx, vy, vx + 4, vy + 4, hex('#2a1810')); for (let i = 0; i <= 4; i += 2) { linea(vx + i, vy, vx + i, vy + 4, hex('#7a5430')); } rect(vx - 1, vy + 5, vx + 5, vy + 5, Ad[4]); }
  if (o.escalera) { const ex = x0 + Math.round(w * o.escalera); linea(ex, yb, ex + 4, y0 - 3, hex('#6a4a2a')); linea(ex + 3, yb, ex + 7, y0 - 3, hex('#6a4a2a')); for (let y = yb - 2; y > y0; y -= 3) { const u = (yb - y) / (yb - y0 + 3); linea(Math.round(ex + u * 4), y, Math.round(ex + 3 + u * 4), y, hex('#8a6a3a')); } }
  if (o.estera) { const sx = x0 + Math.round(w * o.estera); for (let i = 0; i < 9; i++) pset(sx + i, y0 - 3, i % 2 ? hex('#c8b070') : hex('#a89050')); for (let i = 0; i < 9; i++) pset(sx + i, y0 - 4, i % 2 ? hex('#a89050') : hex('#d8c080')); }
  if (o.tinaja) { const tx = x0 + Math.round(w * o.tinaja); R.disco(tx, y0 - 5, 2.6, hex('#a85a3a')); pset(tx - 1, y0 - 6, hex('#d88a5a')); rect(tx - 1, y0 - 8, tx + 1, y0 - 8, hex('#7a3a2a')); }
}

// una palmera datilera: el tronco escamado que se curva, la copa de hojas con sus foliolos y los racimos de dátiles;
// todo se mece con t y se dobla con el viento w (hacia la derecha)
function b_palmera(R, x, yb, al, t, w, sem, s = 1) {
  const { pset, linea } = R, inc = (h(sem, 1, 71) - 0.5) * 0.5, sway = Math.sin(t * 1.1 + sem) * (0.6 + w * 1.4) + w * 3;
  const Tr = b_P('#5a3c22', '#7a5530', '#946a3c', '#ac824c');
  let xt = x, yt = yb - al;
  for (let j = 0; j <= al; j++) { const u = j / al, cx = x + inc * al * u * u + sway * u * u * u, y = yb - j, ww = Math.max(1, Math.round((2.4 - u * 0.9) * s));
    for (let i = -ww; i <= ww; i++) { const esc = ((j + (i + 8) * 2) % 4 === 0) || ((j + 1) % 4 === 0 && (i & 1)); pset(Math.round(cx + i), y, i === ww ? Tr[0] : esc ? Tr[0] : i <= -ww + 1 ? Tr[1] : i > 0 ? Tr[2] : Tr[3]); }
    if (j === al) { xt = Math.round(cx); yt = y; } }
  // los racimos de dátiles bajo la copa
  for (let k = -1; k <= 1; k += 2) for (let i = 0; i < 6; i++) { const dx = xt + k * (2 + (i % 3)) + Math.round(sway * 0.1), dy = yt + 2 + (i >> 1) + Math.round(Math.sin(t * 1.4 + i) * 0.4); pset(dx, dy, i % 2 ? hex('#e8902a') : hex('#c8601a')); }
  const Ho = b_P('#2e4a1e', '#40642a', '#557e34', '#6e9a42', '#8ab454');
  const n = 11;
  for (let f = 0; f < n; f++) { const a0 = -Math.PI + (f / (n - 1)) * Math.PI + (h(sem, f, 72) - 0.5) * 0.25, a = a0 + Math.sin(t * 1.6 + f * 0.9 + sem) * 0.06 * (1 + w * 2) + w * 0.25 * Math.cos(a0),
    L = (12 + h(sem, f, 73) * 5) * s * (Math.abs(Math.cos(a0)) > 0.5 ? 1.1 : 0.8), caida = 0.9 + Math.abs(Math.cos(a0)) * 0.5;
    let px = xt, py = yt;
    for (let i = 1; i <= L; i++) { const u = i / L, nx = xt + Math.cos(a) * i, ny = yt + Math.sin(a) * i * 0.75 + caida * u * u * L * 0.55;
      const fol = Math.round((1 - u * 0.6) * 2.4 * s), tono = Math.sin(a0) < -0.6 ? 4 : Math.cos(a0) > 0 ? 3 : 2;
      linea(Math.round(px), Math.round(py), Math.round(nx), Math.round(ny), Ho[Math.max(0, tono - 2)]);
      if (i % 2 === 0) for (let q = 1; q <= fol; q++) { pset(Math.round(nx), Math.round(ny) + q, Ho[Math.max(0, tono - 1 - (q > 1 ? 1 : 0))]); pset(Math.round(nx - Math.sin(a) * q * 0.6), Math.round(ny) - q + 1, Ho[Math.min(4, tono)]); }
      px = nx; py = ny; } }
  R.disco(xt, yt + 1, 1.6 * s, Ho[0]);
}

// una mata de juncos con eneas: cada tallo es una curva que se mece; d (0–1) es cuánto los dobla el viento
function b_juncos(R, x0, yb, n, al, t, d, sem, s = 1) {
  const C3 = b_P('#5a6a2a', '#7a8a3a', '#9aaa4a', '#c0c870'), en = hex('#6a3e22'), enL = hex('#8a5432');
  for (let k = 0; k < n; k++) { const bx = x0 + (h(sem, k, 74) - 0.5) * n * 2.6 * s, L = al * (0.55 + h(sem, k, 75) * 0.5) * s, fase = h(sem, k, 76) * 6,
    flex = Math.sin(t * (1.6 + d * 2.5) + fase) * (1.2 + d * 3) * s + d * 10 * s, col = C3[(k % 3)];
    let px = bx, py = yb;
    for (let i = 1; i <= L; i++) { const u = i / L, nx = bx + flex * u * u, ny = yb - i * (1 - 0.25 * d * u * u);
      R.pset(Math.round(nx), Math.round(ny), u > 0.75 && k % 4 === 0 ? C3[3] : col); if (s > 1.2 && i < L * 0.6) R.pset(Math.round(nx) + 1, Math.round(ny), C3[0]);
      if (k % 3 === 0 && u > 0.6 && u < 0.78) { R.pset(Math.round(nx) - 1, Math.round(ny), en); R.pset(Math.round(nx) + 1, Math.round(ny), enL); if (s > 1.2) { R.pset(Math.round(nx) - 2, Math.round(ny), en); R.pset(Math.round(nx) + 2, Math.round(ny), en); } }
      px = nx; py = ny; }
    if (k % 2 === 1) { const hx = bx + (h(sem, k, 77) - 0.5) * 6, L2 = L * 0.5; for (let i = 1; i < L2; i++) { const u = i / L2; R.pset(Math.round(hx + (flex * 0.7 + (k % 4 === 1 ? -4 : 4) * s) * u * u), Math.round(yb - i), C3[(k + 1) % 3]); } } }
}

// gente pequeña de fondo (8–9 px): cabeza con su tocado, túnica y piernas; pose 'anda', 'quieto' o 'brazo' (el brazo
// en alto, d −1/1 hacia dónde mira)
function b_figura(R, x, yb, t, ropa, pose = 'quieto', d = 1, tocado = '#e8dcc0') {
  const { pset, rect } = R, piel = hex('#a8704a'), p = pose === 'anda' ? Math.floor(t * 5) % 2 : 0;
  pset(x - 1 + p, yb, hex('#3a2418')); pset(x + 1 - p, yb, hex('#3a2418'));
  rect(x - 1, yb - 5, x + 1, yb - 1, hex(ropa)); pset(x - 2, yb - 1, hex(ropa)); pset(x + 2, yb - 1, hex(ropa)); pset(x + (d > 0 ? -1 : 1), yb - 4, b_mez(hex(ropa), hex('#000000'), 0.3));
  pset(x, yb - 6, piel); pset(x + d, yb - 6, piel); pset(x - d, yb - 7, hex(tocado)); pset(x, yb - 7, hex(tocado)); pset(x + d, yb - 7, hex(tocado)); pset(x - d, yb - 6, hex(tocado));
  if (pose === 'brazo') { const a = Math.sin(t * 6) > 0; pset(x + d * 2, yb - 5, piel); pset(x + d * 2, yb - 6 - (a ? 1 : 0), piel); }
}

// una cabra que pasta: el cuerpo pardo con manchas, la cabeza que sube y baja, el rabo que se mueve
function b_cabra(R, x, yb, t, d, sem) {
  const { pset, rect } = R, c = hex(sem % 2 ? '#e8dcc8' : '#5a4230'), cS = hex(sem % 2 ? '#b8a890' : '#3a2a1e'), baja = Math.sin(t * 0.9 + sem * 2) > -0.2;
  b_sombra(R, x, yb + 1, 6, 1.2, 0.75);
  for (const lx of [-3, -2, 2, 3]) pset(x + lx, yb, hex('#2a2018')), pset(x + lx, yb - 1, cS);
  rect(x - 4, yb - 5, x + 4, yb - 2, c); rect(x - 4, yb - 2, x + 4, yb - 2, cS); pset(x - 2 * d, yb - 4, cS); pset(x + 1, yb - 3, cS);
  const hx = x + d * 5, hy = baja ? yb - 2 : yb - 6; rect(Math.min(hx, hx + d), hy, Math.max(hx, hx + d), hy + 2, c); pset(hx + d * 2, hy + 1, c); pset(hx, hy - 1, hex('#8a7a60')); pset(hx - d, hy - 2, hex('#8a7a60')); pset(hx + d * 2, hy + 2, cS);
  if (baja) pset(hx + d * 2, hy + 3, hex('#7a9a3a'));
  pset(x - d * 5, yb - 5 - (Math.sin(t * 6 + sem) > 0 ? 1 : 0), c);
}

// la nube de fuego del norte, los cuatro seres de luz, las ruedas con ojos y, encima, la bóveda, el trono de zafiro,
// la figura de luz y el arco iris. Sin caras: todo es luz y forma. (cx, cy) el centro, s la escala.
function b_vision(R, t, v, tr, cx, cy, s) {
  const out = { ruedas: [], trono: [Math.round(cx), Math.round(cy - 34 * s)] };
  if (v <= 0 && tr <= 0) return out;
  const { pset, linea } = R;
  const a = b_suave(b_tramo(v, 0, 0.4));
  const fuera = (x, y) => (x >= 276 && y <= 46) || (x >= 18 && x <= 172 && y <= 16);   // la zona de Atom y la barra del año
  // la nube: un nubarrón de tormenta violáceo, con el borde encendido por dentro, que llega desde arriba a la izquierda
  // y crece; dentro, el fuego que se repliega sobre sí mismo, en espiral lenta, y el ámbar blanco en el corazón
  const F = b_P('#3a2a44', '#5a3a52', '#8a4a4a', '#c8602a', '#f08a2a', '#ffb44a', '#ffd878', '#fff0b8', '#fffbe8');
  const ccx = lerp(cx - 170 * s, cx, a), ccy = lerp(cy - 70 * s, cy - 6 * s, a), rx = 58 * s * (0.35 + 0.65 * a), ry = 36 * s * (0.35 + 0.65 * a);
  // los rayos de luz que salen del centro (detrás de la nube), que giran despacio
  if (a > 0.3) { const k0 = (a - 0.3) / 0.7;
    for (let y = Math.max(0, Math.floor(ccy - ry * 2.1)); y <= Math.min(179, ccy + ry * 1.6); y++) for (let x = Math.max(0, Math.floor(ccx - rx * 1.7)); x <= Math.min(319, ccx + rx * 1.7); x++) {
      if (fuera(x, y)) continue; const dx = (x - ccx) / rx, dy = (y - ccy) / ry, d = Math.hypot(dx, dy); if (d < 0.9 || d > 1.7) continue;
      const r = Math.cos(Math.atan2(dy, dx) * 9 + t * 0.25); if (r < 0.75) continue;
      if ((r - 0.75) * 4 * (1.7 - d) * k0 > b_bay(x, y) + 0.1) pset(x, y, b_mez(R.pget(x, y), hex('#fff0c0'), 0.45)); } }
  if (v > 0) for (let y = Math.max(0, Math.floor(ccy - ry * 1.3)); y <= Math.min(179, ccy + ry * 1.3); y++) for (let x = Math.max(0, Math.floor(ccx - rx * 1.3)); x <= Math.min(319, ccx + rx * 1.3); x++) {
    if (fuera(x, y)) continue;
    const dx = (x - ccx) / rx, dy = (y - ccy) / ry, d = Math.sqrt(dx * dx + dy * dy); if (d > 1.3) continue;
    const an = Math.atan2(dy, dx), n = b_ruido(x * 0.06 / s + t * 0.35, y * 0.09 / s - t * 0.25, 81) * 0.6 + b_ruido(x * 0.16 / s - t * 0.5, y * 0.16 / s + t * 0.3, 82) * 0.4;
    const borde = 1 - d + (n - 0.5) * 0.5 + Math.sin(an * 7 + t * 0.6) * 0.04;   // la silueta del nubarrón, redondeada
    if (borde <= 0) continue; if (borde < 0.1 && borde / 0.1 < b_bay(x, y)) continue;
    const esp = Math.sin(an * 3 - d * 9 + t * 1.2) * 0.5 + 0.5;   // el fuego que se repliega en espiral
    let val = borde < 0.22 ? borde / 0.22 * 2.2 : 2.2 + (borde - 0.22) * 6.5 + esp * 1.1 * Math.min(1, borde * 2) + (n - 0.5) * 1.2;
    if (d < 0.32) val += (0.32 - d) * 10;
    if (borde < 0.3 && dy < 0 && dx > -0.2) val += 0.6;   // el filo de arriba, encendido
    pset(x, y, b_rampa(F, Math.min(8, val), x, y));
  }
  // los relámpagos: quebrados, desde el centro hacia el borde, breves
  if (a > 0.5) for (let k = 0; k < 3; k++) { const per = 1.3 + k * 0.45, f = ((t + k * 0.6) % per) / per, ep = Math.floor((t + k * 0.6) / per); if (f > 0.1) continue;
    let px = ccx, py = ccy; const an = h(ep, k, 83) * Math.PI * 2;
    for (let i = 1; i <= 6; i++) { const r = i / 6 * rx * 1.05, nx = ccx + Math.cos(an) * r + (h(ep, i + k * 7, 84) - 0.5) * 10 * s, ny = ccy + Math.sin(an) * r * (ry / rx) + (h(ep, i + k * 7, 85) - 0.5) * 8 * s;
      linea(Math.round(px), Math.round(py), Math.round(nx), Math.round(ny), i < 4 ? hex('#ffffff') : hex('#fff0a0')); px = nx; py = ny; } }
  // las chispas que suben del fuego
  if (a > 0.6) for (let k = 0; k < 14; k++) { const u = (t * 0.4 + h(k, 1, 88)) % 1, x = Math.round(ccx + (h(k, 2, 88) - 0.5) * rx * 1.6 + Math.sin(t * 2 + k) * 2), y = Math.round(ccy + ry * 0.4 - u * ry * 1.4); if (!fuera(x, y) && u < 0.85) pset(x, y, u < 0.4 ? hex('#fff4c8') : hex('#ffb04a')); }
  // los cuatro seres: siluetas de luz con dos alas arriba (extendidas, que tocan las del vecino) y dos que cubren el
  // cuerpo; la cabeza es un óvalo de luz, sin cara; los pies, como bronce bruñido
  const cs = b_suave(b_tramo(v, 0.3, 0.65));
  const XS = [-44, -15, 15, 44], YS = [4, -2, -2, 4];
  if (cs > 0) for (let i = 0; i < 4; i++) { const px = cx + XS[i] * s, py = cy + YS[i] * s, fl = Math.sin(t * 3 + i * 1.3) * 2 * s;
    const Al = b_P('#ffe8a0', '#fff4d0', '#ffffff', '#e8b860', '#c88a3a');
    for (let y = Math.round(py - 22 * s); y <= py + 14 * s; y++) for (let x = Math.round(px - 13 * s); x <= px + 13 * s; x++) { const g = 1 - Math.hypot((x - px) / (13 * s), (y - py + 4 * s) / (18 * s)); if (g > 0 && g * 0.6 * cs > b_bay(x, y) + 0.1) pset(x, y, b_mez(R.pget(x, y), Al[0], 0.45)); }
    for (const sd of [-1, 1]) { const tip = [px + sd * 14 * s, py - 18 * s + fl], hombro = [px + sd * 2 * s, py - 6 * s];
      b_poli(R, [hombro, [px + sd * 6 * s, py - 16 * s + fl * 0.5], tip, [px + sd * 12 * s, py - 13 * s + fl], [px + sd * 9 * s, py - 9 * s + fl * 0.6], [px + sd * 4 * s, py - 4 * s]], (x, y) => ((x + y * 2) % 4 === 0 ? Al[3] : Al[0]), cs);
      for (let q = 0; q < 4; q++) linea(Math.round(hombro[0]), Math.round(hombro[1]), Math.round(px + sd * (6 + q * 2.2) * s), Math.round(py - (16 - q * 1.4) * s + fl * (0.5 + q * 0.12)), q === 3 ? Al[4] : Al[1]); }
    b_poli(R, [[px - 3 * s, py - 6 * s], [px + 3 * s, py - 6 * s], [px + 4 * s, py + 9 * s], [px - 4 * s, py + 9 * s]], Al[1], cs);
    b_poli(R, [[px - 4 * s, py - 4 * s], [px, py + 1 * s], [px - 1 * s, py + 10 * s], [px - 5 * s, py + 9 * s]], (x, y) => ((x + y) % 3 === 0 ? Al[3] : Al[0]), cs);
    b_poli(R, [[px + 4 * s, py - 4 * s], [px, py + 1 * s], [px + 1 * s, py + 10 * s], [px + 5 * s, py + 9 * s]], (x, y) => ((x + y) % 3 === 0 ? Al[4] : Al[3]), cs);
    b_poli(R, [[px - 2.5 * s, py - 10.5 * s], [px + 2.5 * s, py - 10.5 * s], [px + 2.5 * s, py - 6.5 * s], [px - 2.5 * s, py - 6.5 * s]], Al[2], cs);
    if (cs > 0.8) for (const q of [-1, 1]) { const fx = Math.round(px + q * 2 * s), fy = Math.round(py + 10 * s); pset(fx, fy, hex('#e8a040')); pset(fx + q, fy, Math.sin(t * 6 + i + q) > 0.3 ? hex('#fff4c8') : hex('#c8782a')); }
  }
  // las ruedas: un aro y otro de canto (una dentro de otra), del color del berilo, llenas de luz, con ojos que destellan
  // en los aros; se desplazan en todas direcciones SIN GIRAR (los ojos no cambian de sitio en el aro)
  const rs = b_suave(b_tramo(v, 0.55, 0.9)), WX = [-47, -17, 17, 47];
  if (rs > 0) for (let i = 0; i < 4; i++) {
    const wx = cx + WX[i] * s + (Math.sin(t * 0.8 + i * 1.9) * 3 + Math.sin(t * 0.37 + i * 4) * 2) * s, wy = cy + 25 * s + Math.cos(t * 1.1 + i * 2.3) * 2 * s, r = 10 * s;
    out.ruedas.push([Math.round(wx), Math.round(wy)]);
    for (let y = Math.round(wy - r * 1.45); y <= wy + r * 1.45; y++) for (let x = Math.round(wx - r * 1.45); x <= wx + r * 1.45; x++) {
      const d1 = Math.hypot(x - wx, y - wy) / r, d2 = Math.hypot((x - wx) / 0.38, y - wy) / r, gr = 1.6 / r;
      let c = null;
      if (d1 > 1 - gr * 1.6 && d1 <= 1 + gr * 0.6) c = d1 > 1 ? hex('#3a3a1a') : (Math.atan2(y - wy, x - wx) < -0.4 && Math.atan2(y - wy, x - wx) > -2.2) ? hex('#fffbd0') : d1 < 1 - gr ? hex('#a8b848') : hex('#d8e070');
      else if (d2 > 1 - gr * 2.4 && d2 <= 1 + gr * 0.4 && d1 < 1) c = d2 > 1 - gr * 0.6 ? hex('#5a6a2a') : x > wx ? hex('#f0f4b0') : hex('#c0d060');
      else if (d1 < 1) { if (0.55 > b_bay(x, y)) c = b_mez(R.pget(x, y), hex('#fff6c8'), 0.55); }
      else if (d1 <= 1.45) { if ((1.45 - d1) * 1.8 * rs > b_bay(x, y) + 0.2) c = b_mez(R.pget(x, y), hex('#fff6c0'), 0.4); }
      if (d1 < 0.12) c = hex('#ffffff');
      if (c != null && (rs >= 1 || rs > b_bay(x, y))) pset(x, y, c);
    }
    if (rs > 0.4) { for (let k = 0; k < 10; k++) { const an = k / 10 * Math.PI * 2 + i * 0.3, ex = Math.round(wx + Math.cos(an) * r * 0.9), ey = Math.round(wy + Math.sin(an) * r * 0.9), br = Math.sin(t * 4.2 + k * 1.7 + i * 2.1);
        pset(ex, ey, br > 0.1 ? hex('#ffffff') : hex('#5ab8f0')); if (s > 1.1) pset(ex + 1, ey, br > 0.1 ? hex('#e8f8ff') : hex('#3a88c0'));
        if (br > 0.8) { pset(ex - 1, ey, hex('#c8f0ff')); pset(ex, ey - 1, hex('#c8f0ff')); pset(ex, ey + 1, hex('#c8f0ff')); pset(ex + (s > 1.1 ? 2 : 1), ey, hex('#c8f0ff')); } }
      for (let k = 0; k < 5; k++) { const yy = Math.round(wy - r * 0.78 + k * r * 0.39), ex = Math.round(wx + (k % 2 ? 1 : -1) * r * 0.3), br = Math.sin(t * 5 + k * 2.3 + i); pset(ex, yy, br > 0 ? hex('#ffffff') : hex('#5ab8f0')); } }
  }
  // encima: la bóveda de cristal, el trono de zafiro, la figura de luz y el arco iris
  const bv = b_suave(b_tramo(tr, 0, 0.35)), tz = b_suave(b_tramo(tr, 0.25, 0.6)), fg = b_suave(b_tramo(tr, 0.45, 0.8)), ai = b_tramo(tr, 0.6, 1);
  const vy = cy - 24 * s;
  if (bv > 0) for (let x = Math.round(cx - 50 * s); x <= cx + 50 * s; x++) { const u = (x - cx) / (50 * s), yy = vy + u * u * 4 * s;
    for (let j = 0; j < 4 * s; j++) { const y = Math.round(yy + j); if (!(bv >= 1 || bv > b_bay(x, y))) continue;
      const c = j < 1 ? hex('#ffffff') : (x + y * 2 + Math.floor(t * 6)) % 11 === 0 ? hex('#ffffff') : j < 2 * s ? hex('#c8f0ff') : hex('#88c8e8'); pset(x, y, c); }
    if (Math.abs(u) > 0.92) pset(x, Math.round(yy + 4 * s), hex('#6aa8c8')); }
  const ty = vy - 1;
  // el resplandor detrás del trono
  if (fg > 0) for (let y = Math.round(ty - 34 * s); y <= ty + 2; y++) for (let x = Math.round(cx - 18 * s); x <= cx + 18 * s; x++) { if (fuera(x, y)) continue; const g = 1 - Math.hypot((x - cx) / (18 * s), (y - ty + 16 * s) / (19 * s)); if (g > 0 && g * fg * (0.95 + Math.sin(t * 2.2) * 0.1) > b_bay(x, y) + 0.08) pset(x, y, b_mez(R.pget(x, y), hex('#fff0b0'), 0.5)); }
  if (tz > 0) { const Z = b_P('#101c5a', '#1e34a0', '#2a4ac8', '#4a6ae8', '#7a9aff', '#c8d8ff');
    const zf = (x, y, b) => b_rampa(Z, b + (x - cx) / (12 * s) * 0.9 + (h(x, y, 89) - 0.5) * 0.6, x, y);
    b_poli(R, [[cx - 9 * s, ty - 22 * s], [cx - 6 * s, ty - 26 * s], [cx + 6 * s, ty - 26 * s], [cx + 9 * s, ty - 22 * s], [cx + 9 * s, ty - 9 * s], [cx - 9 * s, ty - 9 * s]], (x, y) => zf(x, y, y < ty - 24 * s ? 4.2 : 2.2), tz);   // el respaldo
    for (const sd of [-1, 1]) b_poli(R, [[cx + sd * 9 * s, ty - 15 * s], [cx + sd * 13 * s, ty - 15 * s], [cx + sd * 13 * s, ty - 2 * s], [cx + sd * 9 * s, ty - 2 * s]], (x, y) => zf(x, y, y < ty - 13.5 * s ? 4.6 : sd > 0 ? 1.4 : 2.6), tz);   // los brazos
    b_poli(R, [[cx - 9 * s, ty - 9 * s], [cx + 9 * s, ty - 9 * s], [cx + 9 * s, ty], [cx - 9 * s, ty]], (x, y) => zf(x, y, y < ty - 7.5 * s ? 4 : 1.4), tz);   // el asiento
    if (tz > 0.7) for (let k = 0; k < 7; k++) { const xx = Math.round(cx + (h(k, 3, 87) - 0.5) * 24 * s), yy = Math.round(ty - h(k, 4, 87) * 24 * s); if (Math.sin(t * 5 + k * 2) > 0.5) pset(xx, yy, hex('#ffffff')); } }
  if (fg > 0) { const fy = ty - 9 * s, Lz = (x) => (Math.abs(x - cx) < 1.5 * s ? hex('#ffffff') : hex('#fff4c8'));
    // sentada en el trono: la cabeza de luz (sin rasgos), los hombros, el regazo y, de cintura abajo, como fuego
    b_poli(R, [[cx - 3 * s, fy - 13.5 * s], [cx + 3 * s, fy - 13.5 * s], [cx + 6 * s, fy - 11 * s], [cx + 6.5 * s, fy - 6 * s], [cx + 5 * s, fy], [cx - 5 * s, fy], [cx - 6.5 * s, fy - 6 * s], [cx - 6 * s, fy - 11 * s]], (x) => Lz(x), fg);   // los hombros y el pecho
    for (const sd of [-1, 1]) b_poli(R, [[cx + sd * 6 * s, fy - 10 * s], [cx + sd * 8 * s, fy - 6 * s], [cx + sd * 11 * s, fy - 3 * s], [cx + sd * 11 * s, fy - 1.5 * s], [cx + sd * 6.5 * s, fy - 4 * s]], hex('#fff0c0'), fg);   // los brazos, sobre los del trono
    b_poli(R, [[cx - 7 * s, fy], [cx + 7 * s, fy], [cx + 7 * s, fy + 2.5 * s], [cx - 7 * s, fy + 2.5 * s]], hex('#ffe8a0'), fg);   // el regazo
    b_poli(R, [[cx - 5.5 * s, fy + 2.5 * s], [cx + 5.5 * s, fy + 2.5 * s], [cx + 6 * s, fy + 9 * s], [cx - 6 * s, fy + 9 * s]], (x, y) => b_rampa(b_P('#f08a2a', '#ffb04a', '#ffd878', '#fff0b8'), 1.4 + Math.sin(x * 1.3 + t * 6) * 0.8 + (y - fy) / (9 * s) * -0.8 + (h(x, y + Math.floor(t * 8), 90) - 0.5), x, y), fg);   // de cintura abajo, como fuego
    // la cabeza: un óvalo de luz con su aura, sin rasgos
    for (let y = Math.round(fy - 22 * s); y <= fy - 13 * s; y++) for (let x = Math.round(cx - 5 * s); x <= cx + 5 * s; x++) { const d = Math.hypot((x - cx) / (3.4 * s), (y - (fy - 17.5 * s)) / (4 * s)); if (d > 1.4) continue;
      if (d <= 1) { if (fg >= 1 || fg > b_bay(x, y)) pset(x, y, d < 0.6 ? hex('#ffffff') : hex('#fff8dc')); } else if ((1.4 - d) * 2.5 * fg > b_bay(x, y)) pset(x, y, b_mez(R.pget(x, y), hex('#ffe890'), 0.6)); }
    if (fg > 0.9) for (let k = 0; k < 8; k++) { const an = k / 8 * Math.PI * 2 + t * 0.4, rr = (7 + Math.sin(t * 3 + k) * 0.8) * s; pset(Math.round(cx + Math.cos(an) * rr), Math.round(fy - 17.5 * s + Math.sin(an) * rr * 0.9), hex('#fff4c8')); } }
  if (ai > 0) { const AR = b_P('#e83a3a', '#ff8a2a', '#ffe04a', '#4ac85a', '#3a7ae8', '#8a4ad8'), acy = vy - 14 * s, r0 = 19 * s, r1 = 26 * s;
    for (let y = Math.round(acy - r1); y <= vy; y++) for (let x = Math.round(cx - r1); x <= cx + r1; x++) {
      if (fuera(x, y)) continue;
      const d = Math.hypot(x - cx, y - acy); if (d < r0 || d > r1) continue;
      const llega = (y > acy ? (x < cx ? 0 : 1) : (Math.atan2(y - acy, x - cx) + Math.PI) / Math.PI) <= ai * 1.08; if (!llega) continue;
      const k = Math.min(5, Math.floor((r1 - d) / (r1 - r0) * 6)); if ((k === 0 || k === 5) && b_bay(x, y) > 0.6) continue;
      pset(x, y, b_mez(R.pget(x, y), AR[k], 0.82)); } }
  return out;
}

// el agua del canal: refleja lo que hay encima (ondulado y oscurecido), con ondas que corren, el destello del sol y,
// con la visión, el ámbar
function b_agua(R, t, y0, y1, solX, vis, s = 1) {
  const B = R.buf, W = b_P('#2e5866', '#3a6a78', '#4a7a8a', '#5a8a98', '#7aaab4'), ambar = hex('#ffb050');
  for (let y = y0; y <= y1; y++) { const f = y * 320, u = (y - y0) / (y1 - y0 + 1);
    for (let x = 0; x < 320; x++) {
      const ond = Math.sin(x * 0.21 / s + t * 2.2 + y * 0.9) + Math.sin(x * 0.07 - t * 1.3 + y * 1.7) * 0.7, my = Math.round(2 * y0 - y - 1 - u * 2 + ond * 0.6), mx = Math.round(x + ond * 1.2);
      let c = (my >= 0 && mx >= 0 && mx < 320) ? B[my * 320 + mx] : W[3];
      c = b_mez(c, b_rampa(W, 3 - u * 2.4 + ond * 0.35, x, y), 0.5 + u * 0.25);
      const cresta = Math.sin(x * 0.33 / s - t * 1.7 + Math.sin(y * 2.1) * 3 + y * 0.5); if (cresta > 0.93 && (x + y) % 3) c = b_mez(c, hex('#c8e4e8'), 0.6);
      if (solX != null) { const ds = Math.abs(x - solX - Math.sin(y * 1.3 + t) * 3); if (ds < 12 - u * 4 && Math.sin(x * 0.8 + y * 2.3 + t * 5) > 0.55) c = hex('#fff4c8'); }
      if (vis && vis.k > 0) { const g = Math.max(0, 1 - Math.abs(x - vis.x) / (vis.r * 0.8)); if (g > 0 && Math.sin(x * 0.6 + y * 1.9 - t * 3) > 0.3 - g * 0.5) c = b_mez(c, ambar, vis.k * g * 0.6); }
      B[f + x] = c; } }
}

// la barca de juncos (un haz curvo atado) con el pescador que empuja con la pértiga
function b_barca(R, x, yw, t, d) {
  const { pset, linea, rect } = R, J = b_P('#8a7a3a', '#b8a050', '#d8c070', '#6a5a2a');
  for (let i = -11; i <= 11; i++) { const u = i / 11, top = Math.round(yw - 3 - u * u * 4), bot = Math.round(yw + 1 - Math.abs(u) * 1.5);
    for (let y = top; y <= bot; y++) pset(x + i, y, y === top ? J[2] : (i % 4 === 0 ? J[3] : y > bot - 1 ? J[0] : J[1])); }
  for (const i of [-7, 0, 7]) linea(x + i, yw - 3, x + i, yw, J[3]);
  for (let i = -10; i <= 10; i++) if (i % 3) pset(x + i, yw + 2, hex('#2e5866'));   // la sombra en el agua
  const fx = x - d * 2, fy = yw - 3, ang = Math.sin(t * 1.2) * 0.35;
  b_figura(R, fx, fy, t, '#e8dcc0', 'quieto', d, '#c8b890');
  linea(fx + d * 2, fy - 6, Math.round(fx + d * 2 - d * 10 * Math.cos(1.1 + ang)), Math.round(fy - 6 + 14 * Math.sin(1.1 + ang)), hex('#6a4a2a'));
  rect(x + d * 6, yw - 5, x + d * 6 + 2 * d, yw - 4, hex('#a8845a'));
}

// los patos que nadan, con su estela
function b_patos(R, t, y, x0) {
  for (let k = 0; k < 3; k++) { const x = Math.round(((x0 + t * 3 + k * 7) % 340) - 10), yy = y + (k % 2), c = k === 0 ? hex('#3a6a3a') : hex('#8a6a4a');
    R.rect(x, yy - 1, x + 3, yy, hex('#7a5a3a')); R.pset(x + 3, yy - 2, c); R.pset(x + 4, yy - 2, c); R.pset(x + 5, yy - 2, hex('#e8b838')); R.pset(x - 2, yy + 1, hex('#a8d0d8')); R.pset(x - 4, yy + 1, hex('#8ab8c0')); }
}

// el cigoñal (shaduf): el poste, la pértiga con su contrapeso de barro y el cubo que baja al agua; el hortelano tira
function b_shaduf(R, x, yb, t, yAgua) {
  const { linea, pset, rect, disco } = R, a = Math.sin(t * 0.9) * 0.45 + 0.15, piv = [x, yb - 24];
  linea(x, yb, x, yb - 24, hex('#5a3c22')); linea(x + 1, yb, x + 1, yb - 24, hex('#7a5530')); linea(x - 3, yb - 24, x + 4, yb - 24, hex('#4a3020'));
  const L1 = 22, L2 = 12, ex = piv[0] - Math.cos(a) * L1, ey = piv[1] + Math.sin(a) * L1, cx = piv[0] + Math.cos(a) * L2, cy = piv[1] - Math.sin(a) * L2;
  linea(Math.round(ex), Math.round(ey), Math.round(cx), Math.round(cy), hex('#8a6a3a'));
  disco(cx, cy, 2.4, hex('#6a5034')); pset(Math.round(cx), Math.round(cy - 2), hex('#9a7a50'));
  const by = Math.min(yAgua, ey + 12); linea(Math.round(ex), Math.round(ey), Math.round(ex), Math.round(by - 2), hex('#3a2a1a'));
  rect(Math.round(ex) - 2, Math.round(by) - 2, Math.round(ex) + 2, Math.round(by), hex('#7a4a2a')); rect(Math.round(ex) - 2, Math.round(by) - 2, Math.round(ex) + 2, Math.round(by) - 2, hex('#a86a3a'));
  if (by >= yAgua - 1) { pset(Math.round(ex) - 3, yAgua, hex('#c8e4e8')); pset(Math.round(ex) + 3, yAgua, hex('#c8e4e8')); }
  else if (Math.sin(t * 0.9) < 0) for (let k = 0; k < 2; k++) pset(Math.round(ex) + (k ? 1 : -1), Math.round(by) + 1 + Math.floor((t * 8 + k * 3) % 5), hex('#8ac0d0'));   // gotas que caen del cubo
  b_figura(R, x + 9, yb, t, '#d8ccb0', 'brazo', -1, '#f0e8d8');
}

// el humo de un horno de pan en una azotea, que el viento lleva hacia la derecha
function b_humo(R, x, y, t, w) {
  for (let k = 0; k < 9; k++) { const u = ((t * 0.35 + k / 9) % 1), xx = Math.round(x + u * (14 + w * 30) + Math.sin(t * 1.5 + k) * 1.5), yy = Math.round(y - u * 22), r = 1 + u * 3;
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r && (1 - u) * 0.9 > b_bay(xx + i, yy + j) + (u > 0.5 ? 0.15 : 0)) R.pset(xx + i, yy + j, b_mez(R.pget(xx + i, yy + j), hex(u < 0.3 ? '#8a8078' : '#c8c0b4'), 0.6)); }
}

// el fondo fijo de la orilla (general): zigurat, muralla, palmerales lejanos, la otra orilla con las casas y el
// huerto, y esta orilla con el barro, la senda y sus grietas
function b_orillaFija(R) {
  const { rect, pset, linea } = R;
  // la llanura lejana, los palmerales y la muralla, en bruma
  const Z = b_P('#a89888', '#bcae9a', '#d4c6ae');
  b_zigurat(R, 46, 96, 1, Z);
  for (let x = 0; x < 120; x++) { const y = 93 - ((x % 9) < 3 ? 1 : 0); for (let yy = y; yy <= 96; yy++) pset(x, yy, yy === y ? Z[2] : Z[1]); }
  for (let k = 0; k < 26; k++) { const x = Math.round(h(k, 1, 91) * 320), y = 95 + Math.round(h(k, 2, 91) * 3); if (x > 20 && x < 74) continue; const c = hex('#8a9a7c');
    linea(x, y, x + (k % 2), y - 5, hex('#9a9078')); for (let i = -3; i <= 3; i++) pset(x + (k % 2) + i, y - 5 - (Math.abs(i) > 1 ? -1 : 0), c); pset(x + (k % 2), y - 6, c); }
  for (let y = 96; y < 121; y++) for (let x = 0; x < 320; x++) {   // los campos de la otra orilla
    const u = (y - 96) / 24, n = h(x >> 2, y, 92), surco = ((x + y * 3) % 6) < 2 && y > 100;
    let c = b_rampa(b_P('#8a8a5a', '#9a9a62', '#aaa870', '#b8b07a'), 2.6 - u * 1.5 + (n - 0.5) * 0.8 + (surco ? -0.8 : 0), x, y);
    if (y > 116) c = b_rampa(b_P('#6a5a3a', '#7a6a44', '#8a7a50'), 1 + (n - 0.5), x, y); pset(x, y, c); }
  // el huerto de la otra orilla, en el centro (bajo la visión): surcos verdes y una acequia que brilla
  for (let y = 104; y < 117; y++) for (let x = 112; x < 206; x++) { const q = (x + y * 2) % 5; if (q < 2) pset(x, y, (x + y) % 3 ? hex('#5a7a2a') : hex('#7a9a3a')); else if (q === 2) pset(x, y, hex('#6a5a38')); }
  for (let x = 112; x < 206; x++) pset(x, 110, (x % 7) < 4 ? hex('#8ab0b8') : hex('#5a8090'));
  // las casas de los desterrados: a la izquierda y a la derecha (el centro queda para la visión)
  b_casa(R, 46, 116, 30, 15, 201, { px: 0.55, estera: 0.2 });
  b_casa(R, 12, 119, 36, 21, 202, { escalera: 0.78, tinaja: 0.25 });
  b_casa(R, 78, 119, 26, 18, 203, { px: 0.25, ventana: false });
  b_casa(R, 214, 118, 30, 16, 204, { px: 0.4, estera: 0.5 });
  b_casa(R, 252, 119, 38, 23, 205, { escalera: 0.08, tinaja: 0.8 });
  b_casa(R, 296, 117, 24, 15, 206, { px: 0.3, ventana: false });
  // la tapia de cañizo entre las casas y unas matas
  for (const [a, b] of [[104, 112], [206, 213]]) for (let x = a; x <= b; x++) { linea(x, 119, x, 112 + (x % 2), x % 2 ? hex('#a89050') : hex('#c8b070')); pset(x, 114, hex('#7a6a3a')); }
  for (let k = 0; k < 8; k++) { const x = [4, 106, 110, 208, 248, 292, 316, 74][k], y = 119; R.disco(x, y - 2, 2.5, hex('#4a6a2a')); pset(x - 1, y - 4, hex('#6a8a3a')); pset(x + 1, y - 3, hex('#7a9a42')); }
  // la orilla de enfrente: el barro mojado
  for (let x = 0; x < 320; x++) { pset(x, 120, (x % 5) ? hex('#5a4a2e') : hex('#7a6a44')); }
  // esta orilla: el barro húmedo del borde, la senda de tierra con grietas, guijarros y matas
  const T5 = b_P('#8a6a44', '#a88858', '#c0a070', '#d4b484', '#e4c89a');
  for (let y = 140; y < 180; y++) for (let x = 0; x < 320; x++) {
    const u = (y - 140) / 40, n = h(x >> 1, y >> 1, 93) * 0.5 + h(x, y, 94) * 0.5;
    let c;
    if (y < 146 - Math.round(Math.sin(x * 0.11) * 1.5)) c = b_rampa(b_P('#4a3c26', '#5a4a30', '#6a5a3a', '#8a7a58'), 1 + (n - 0.5) * 1.6 + (y === 140 ? 1.5 : 0), x, y);
    else { c = b_rampa(T5, 1.6 + u * 1.2 + (n - 0.5) * 1.3 + (b_ruido(x * 0.05, y * 0.12, 95) - 0.5) * 1.2, x, y);
      const gx = b_ruido(x * 0.16, y * 0.32, 96); if (y > 152 && Math.abs(gx - 0.5) < 0.025) c = T5[0];   // grietas del barro seco
      if (h(x, y, 97) < 0.012) c = hex('#e8dcc0'); else if (h(x, y, 98) < 0.01) c = hex('#6a5034'); }
    pset(x, y, c); }
  // las huellas de pies y de pezuñas en la senda
  for (let k = 0; k < 9; k++) { const x = 70 + k * 17 + (k % 2) * 4, y = 163 + (k % 2) * 3; pset(x, y, T5[0]); pset(x + 1, y, T5[0]); pset(x, y + 1, T5[1]); }
  for (let k = 0; k < 14; k++) { const x = Math.round(h(k, 7, 99) * 320), y = 150 + Math.round(h(k, 8, 99) * 28); if (x > 60 && x < 230 && y > 150 && y < 170) continue;
    for (let i = -2; i <= 2; i++) linea(x + i, y, x + i * 2, y - 3 - (i === 0 ? 2 : 0), i % 2 ? hex('#6a7a2a') : hex('#8a9a3a')); }
  // el huerto de esta orilla (derecha): surcos con cebollas y pepinos, la acequia
  for (let y = 150; y < 174; y++) { const x0 = 242 + Math.round((174 - y) * 0.25); for (let x = x0; x < 320; x++) { const q = (y - 150) % 6;
    if (x === x0) { pset(x, y, hex('#7a5a36')); continue; }
    if (q === 0) pset(x, y, hex('#6a4e30')); else if (q === 4 && (x % 4) === ((y >> 1) % 2) * 2) { pset(x, y, hex('#2a5a1a')); pset(x, y - 1, hex('#4a8a2a')); pset(x - 1, y - 2, hex('#6aa83a')); pset(x + 1, y - 2, hex('#5a9a32')); pset(x, y - 3, hex('#8ac85a')); pset(x - 1, y - 1, hex('#3a6a22')); pset(x + 1, y, hex('#3a2a18')); } } }
  for (let x = 236; x < 320; x++) { const y = 146 + Math.round((x - 236) * 0.05); pset(x, y, hex('#6a9aa8')); pset(x, y + 1, hex('#4a7a8a')); }
  // la tinaja grande y un cesto de dátiles
  b_sombra(R, 18, 168, 9, 2.2, 0.7);
  for (let j = -9; j <= 9; j++) for (let i = -8; i <= 8; i++) { const d = (i / 8) ** 2 + (j / 9.5) ** 2; if (d > 1) continue; const x = 16 + i, y = 158 + j, l = (i + 4) / 12 - j / 20; pset(x, y, b_rampa(b_P('#6a3422', '#8a4a2e', '#a85e3a', '#c87a4a', '#e09a64'), 1.6 + l * 2 + (h(x, y, 100) - 0.5) * 0.5, x, y)); }
  rect(12, 147, 20, 149, hex('#7a3a26')); rect(13, 147, 19, 147, hex('#c87a4a')); for (let x = 10; x <= 22; x += 3) pset(x, 156, hex('#5a2a1a'));
  b_sombra(R, 232, 167, 7, 1.6, 0.7);
  for (let y = 160; y <= 166; y++) for (let x = 226; x <= 238; x++) pset(x, y, (x + y) % 2 ? hex('#a88050') : hex('#c8a060'));
  for (let i = 0; i < 9; i++) R.disco(228 + (i % 5) * 2.2, 159 - (i > 4 ? 1 : 0), 1.2, i % 2 ? hex('#a84a1a') : hex('#c8601a'));
}

// la orilla de cerca: el horizonte bajo (y 148) con la otra orilla pequeña, y la orilla de este lado
function b_orillaCercaFija(R) {
  const { pset, linea } = R;
  const Z = b_P('#a89888', '#bcae9a', '#d4c6ae');
  b_zigurat(R, 40, 144, 0.7, Z);
  for (let y = 140; y < 149; y++) for (let x = 0; x < 320; x++) { const n = h(x >> 1, y, 110); pset(x, y, b_rampa(b_P('#7a7a52', '#8a8a5a', '#9a9a62'), 1 + (n - 0.5) * 1.2 - (y - 140) * 0.1, x, y)); }
  b_casa(R, 82, 146, 22, 12, 211, { px: 0.5, ventana: false });
  b_casa(R, 104, 147, 18, 9, 212, { px: 0.4, ventana: false });
  b_casa(R, 232, 147, 26, 13, 213, { px: 0.3, ventana: false, estera: 0.4 });
  b_casa(R, 262, 146, 20, 10, 214, { px: 0.5, ventana: false });
  for (let x = 0; x < 320; x++) pset(x, 148, (x % 4) ? hex('#5a4a2e') : hex('#7a6a44'));
  for (let y = 158; y < 180; y++) for (let x = 0; x < 320; x++) { const n = h(x >> 1, y >> 1, 111) * 0.6 + h(x, y, 112) * 0.4, u = (y - 158) / 22;
    let c = y < 161 ? b_rampa(b_P('#4a3c26', '#5a4a30', '#6a5a3a'), 1 + (n - 0.5) * 2, x, y) : b_rampa(b_P('#8a6a44', '#a88858', '#c0a070', '#d4b484'), 1.4 + u * 1.2 + (n - 0.5) * 1.4, x, y);
    if (y > 164 && h(x, y, 113) < 0.015) c = hex('#e8dcc0'); pset(x, y, c); }
  for (let k = 0; k < 10; k++) { const x = Math.round(h(k, 9, 114) * 320), y = 166 + Math.round(h(k, 10, 114) * 12); if (x > 90 && x < 230) continue; for (let i = -2; i <= 2; i++) linea(x + i, y, x + i * 2, y - 4 - (i === 0 ? 2 : 0), i % 2 ? hex('#6a7a2a') : hex('#8a9a3a')); }
}

function b_orilla(R, t, o, cam) {
  const v = Math.max(0, Math.min(1, o.vision ?? 0)), tr = Math.max(0, Math.min(1, o.trono ?? 0)), w = Math.min(1.2, v * 0.9 + (o.viento ?? 0));
  const cerca = cam === 'cerca', hor = cerca ? 148 : 96, s = cerca ? 1.4 : 1, cx = cerca ? 196 : 184, cy = cerca ? 100 : 74;
  const vis = v > 0 ? { x: cx, y: cy - 6 * s, r: 140 * s, k: b_suave(b_tramo(v, 0, 0.45)) } : null;
  // el cielo, el sol, las nubes (se apartan y se oscurecen con la visión) y las aves
  b_cieloQ(R, hor, b_P('#4a86c4', '#5a96cc', '#6aa6d4', '#86b8dc', '#a8cce0', '#c8dce0', '#e4e4d4', '#f0e2c4'), vis);
  const solX = cerca ? 292 : 252; b_sol(R, solX, cerca ? 70 : 52, 7, t);
  const T3 = vis ? [b_mez(hex('#fffaf0'), hex('#ffd890'), vis.k * 0.6), b_mez(hex('#e4e8ec'), hex('#e8b070'), vis.k * 0.6), b_mez(hex('#b0bccc'), hex('#8a6a6a'), vis.k * 0.6)] : b_P('#fffaf0', '#e4e8ec', '#b0bccc');
  if (cerca) { b_nubesQ(R, t, [[20, 60, 70, 1.5, 1], [230, 46, 60, 1.5, 2], [120, 110, 80, 3, 3], [340, 120, 64, 3, 4], [60, 132, 50, 5, 5]], T3); }
  else { b_nubesQ(R, t, [[0, 30, 46, 1.5, 1], [210, 24, 40, 1.5, 2], [100, 52, 54, 3, 3], [330, 60, 44, 3, 4], [60, 78, 34, 5, 5], [250, 84, 30, 5, 6]], T3); }
  if (v < 0.6) { b_garcetas(R, t, cerca ? 118 : 64, 4, 22, 14); b_golondrinas(R, t, cerca ? 136 : 108, cerca ? 146 : 118, 3); }
  // el fondo fijo
  const tin = vis ? { k: vis.k * 0.32, x: cx, y: cy, r: 220 * s, c: hex('#ffa040') } : null;
  b_volcar(R, b_capa(R, cerca ? 'quebar-orilla-cerca' : 'quebar-orilla', () => (cerca ? b_orillaCercaFija(R) : b_orillaFija(R))), cerca ? 100 : 56, 179, tin);
  // la vida de la otra orilla
  if (!cerca) {
    b_humo(R, 90, 99, t, w);
    { const x = 266, y = 95, a = Math.sin(t * 5) > 0; b_figura(R, x, y, t, '#7a4a6a', 'quieto', -1, '#e8dcc0'); R.rect(x - 5, y - 5 + (a ? 0 : 1), x - 2, y - 4 + (a ? 0 : 1), hex('#e8e0d0')); }   // la mujer que sacude un paño
    { const u = ((t * 6) % 420) - 50, x = Math.round(330 - u); if (x > -20) { b_figura(R, x + 9, 119, t, '#5a6a8a', 'anda', -1); const p = Math.floor(t * 4) % 2;   // el arriero y su burro
      R.rect(x - 3, 113, x + 4, 116, hex('#8a8078')); R.rect(x - 5, 111, x - 3, 113, hex('#8a8078')); R.pset(x - 5, 110, hex('#6a6058')); R.pset(x - 4, 109, hex('#6a6058')); R.pset(x - 6, 112, hex('#4a4038'));
      for (const lx of [-2, 3]) { R.pset(x + lx + p, 117, hex('#5a5048')); R.pset(x + lx - p, 118, hex('#5a5048')); R.pset(x + lx, 119, hex('#3a3028')); } R.rect(x - 1, 110, x + 3, 112, hex('#c8a060')); R.pset(x + 5, 114 - p, hex('#6a6058')); } }
    b_figura(R, 30, 119, t, '#a87a4a', 'brazo', 1, '#e8dcc0');   // una vecina que llama desde su puerta
    for (const [x, sem] of [[8, 1], [118, 2], [196, 3], [292, 4], [244, 5]]) b_juncos(R, x, 121, 5, 7, t, w, 300 + sem);
  } else {
    for (const [x, sem] of [[70, 1], [140, 2], [220, 3], [300, 4]]) b_juncos(R, x, 149, 4, 5, t, w, 320 + sem);
  }
  // las palmeras (a los lados, para no tapar la visión)
  const PAL = cerca ? [[22, 148, 30, 1, 0.8], [64, 147, 22, 2, 0.6], [150, 149, 14, 3, 0.45], [282, 148, 26, 4, 0.75]] : [[66, 120, 40, 1, 1], [98, 121, 30, 2, 0.85], [232, 120, 36, 3, 0.95], [296, 119, 32, 4, 0.9], [8, 119, 26, 5, 0.75]];
  for (const [x, yb, al, sem, ps] of PAL) b_palmera(R, x, yb, al, t, w, 400 + sem, ps);
  // la visión (se refleja en el agua)
  const vi = b_vision(R, t, v, tr, cx, cy, s);
  // el río y lo que flota
  const ya0 = cerca ? 149 : 121, ya1 = cerca ? 157 : 139;
  b_agua(R, t, ya0, ya1, solX, vis, s);
  if (!cerca) { b_barca(R, Math.round(340 - ((t * 5) % 420)), 131, t, -1); b_patos(R, t, 125, 40); }
  else b_patos(R, t, 152, 120);
  // esta orilla: el borde del agua con sus juncos, las cabras, el cigoñal del huerto
  if (!cerca) {
    for (let x = 0; x < 320; x++) { const y = 140 + Math.round(Math.sin(x * 0.11 + t * 0.8) * 0.6); R.pset(x, y, (x + Math.floor(t * 6)) % 7 ? hex('#a8c8c8') : hex('#e8f4f0')); }   // la espuma que lame el barro
    for (const [x, n, al, sem] of [[40, 7, 18, 1], [74, 4, 12, 2], [212, 5, 14, 3], [290, 6, 20, 4]]) b_juncos(R, x, 145, n, al, t, w, 500 + sem);
    b_cabra(R, 40, 151, t, 1, 1); b_cabra(R, 60, 149, t, -1, 2);
    b_shaduf(R, 252, 145, t, 139);
  } else {
    for (let x = 0; x < 320; x++) R.pset(x, 158, (x + Math.floor(t * 6)) % 6 ? hex('#a8c8c8') : hex('#e8f4f0'));
  }
  return { encuadre: 'orilla', camara: cam, suelo: cerca ? 172 : 160, libre: cerca ? [96, 236] : [76, 226], vision: [cx, cy, s], trono: vi.trono, ruedas: vi.ruedas, agua: [ya0, ya1], horizonte: hor, sol: [solX, cerca ? 70 : 52] };
}

// la nave de Blumrich como trazos de plano (unidades: el cuerpo mide ±70 de ancho); cada trazo es [tipo, puntos]:
// 'c' construcción en azul, 'g' grafito, 'd' cota
const B_NAVE = (() => {
  const L = [], arco = (cx, cy, r, a0, a1, n = 12) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
  const bez = (p0, p1, p2, n = 16) => Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return [(1 - u) ** 2 * p0[0] + 2 * u * (1 - u) * p1[0] + u * u * p2[0], (1 - u) ** 2 * p0[1] + 2 * u * (1 - u) * p1[1] + u * u * p2[1]]; });
  // las líneas de construcción: el suelo, el eje, la línea de las hélices y los ejes de las dos unidades de fuera
  L.push(['c', [[-118, 46], [118, 46]]], ['c', [[0, -62], [0, 54]]], ['c', [[-110, -40], [110, -40]]], ['c', [[-92, -50], [-92, 52]]], ['c', [[92, -50], [92, 52]]], ['c', [[-64, -15], [64, -15]]]);
  // la cápsula de mando arriba, con sus ventanillas
  L.push(['g', arco(0, -30, 12, Math.PI, Math.PI * 2)], ['g', [[-13, -30], [13, -30]]], ['g', [[-6, -36], [-2, -36]]], ['g', [[2, -36], [6, -36]]]);
  // el cuerpo como una peonza ancha: la parte de arriba, el anillo con sus portillas y el cono de abajo con la punta redonda
  L.push(['g', [[-13, -30], [-60, -18]]], ['g', [[13, -30], [60, -18]]], ['g', [[-60, -18], [60, -18]]], ['g', [[-60, -18], [-63, -12], [63, -12], [60, -18]]]);
  L.push(['g', [[-63, -12], [-8, 28]]], ['g', [[63, -12], [8, 28]]], ['g', bez([-8, 28], [0, 38], [8, 28], 8)]);
  for (const x of [-48, -32, -16, 0, 16, 32, 48]) L.push(['g', [[x - 1, -15], [x + 1, -15]]]);
  L.push(['g', [[-40, 3], [40, 3]]], ['g', [[-22, 16], [22, 16]]]);
  // las dos unidades de dentro (asoman por encima del cuerpo) con sus hélices
  for (const sx of [-1, 1]) L.push(['g', [[sx * 28, -25], [sx * 28, -50], [sx * 36, -50], [sx * 36, -23]]], ['g', [[sx * 32, -50], [sx * 32, -55]]], ['g', [[sx * 14, -55], [sx * 50, -55]]], ['g', [[sx * 30, -56], [sx * 34, -56]]]);
  // las dos de fuera: el brazo, la unidad, el rotor y la pata con su rueda
  for (const sx of [-1, 1]) L.push(['g', [[sx * 60, -17], [sx * 86, -17]]], ['g', [[sx * 63, -12], [sx * 86, -12]]], ['g', [[sx * 86, -34], [sx * 98, -34], [sx * 98, 10], [sx * 86, 10], [sx * 86, -34]]],
    ['g', [[sx * 86, -26], [sx * 98, -26]]], ['g', [[sx * 92, -34], [sx * 92, -40]]], ['g', [[sx * 64, -40], [sx * 120, -40]]], ['g', [[sx * 90, -41], [sx * 94, -41]]],
    ['g', [[sx * 92, 10], [sx * 92, 32]]], ['g', [[sx * 88, 14], [sx * 92, 22]]], ['g', arco(sx * 92, 39, 7, 0, Math.PI * 2, 16)], ['g', arco(sx * 92, 39, 2, 0, Math.PI * 2, 6)]);
  // las cotas (sin números): el ancho entre ruedas y el alto total
  L.push(['d', [[-92, 54], [92, 54]]], ['d', [[-92, 50], [-92, 58]]], ['d', [[92, 50], [92, 58]]], ['d', [[-89, 52], [-92, 54], [-89, 56]]], ['d', [[89, 52], [92, 54], [89, 56]]]);
  L.push(['d', [[112, -56], [112, 46]]], ['d', [[108, -56], [116, -56]]], ['d', [[108, 46], [116, 46]]], ['d', [[110, -53], [112, -56], [114, -53]]], ['d', [[110, 43], [112, 46], [114, 43]]]);
  const lon = (pts) => { let s = 0; for (let i = 1; i < pts.length; i++) s += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return s; };
  const tot = L.reduce((a, [, p]) => a + lon(p), 0);
  return { L, lon, tot };
})();

// dibuja la nave hasta la fracción u en (ox, oy) a escala s, recortada a clip; devuelve dónde está el lápiz
function b_naveBlumrich(R, ox, oy, s, u, clip, o = {}) {
  const { L, lon, tot } = B_NAVE; let resta = u * tot, lapiz = [ox, oy];
  R.recorte(clip);
  const cols = { c: o.c ?? hex('#8ab4e0'), g: o.g ?? hex('#3a3a44'), d: o.d ?? hex('#6a7a9a') };
  for (const [tipo, pts] of L) { if (resta <= 0) break;
    for (let i = 1; i < pts.length && resta > 0; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i], l = Math.hypot(bx - ax, by - ay), f = Math.min(1, resta / (l || 1)); resta -= l;
      const ex = ax + (bx - ax) * f, ey = ay + (by - ay) * f;
      R.linea(Math.round(ox + ax * s), Math.round(oy + ay * s), Math.round(ox + ex * s), Math.round(oy + ey * s), cols[tipo], tipo === 'c' && s > 0.5 ? 4 : 0);
      if (s > 0.6 && tipo === 'g') R.linea(Math.round(ox + ax * s), Math.round(oy + ay * s) + 1, Math.round(ox + ex * s), Math.round(oy + ey * s) + 1, b_mez(cols.g, hex('#ffffff'), 0.55));
      lapiz = [Math.round(ox + ex * s), Math.round(oy + ey * s)]; } }
  R.recorte(null);
  return lapiz;
}

// la pared de bloques pintados (con sus juntas, la mugre y el grano)
function b_bloques(R, x0, y0, x1, y1, base, sem) {
  const Pb = [b_mez(base, hex('#000000'), 0.14), b_mez(base, hex('#000000'), 0.07), base, b_mez(base, hex('#ffffff'), 0.12)];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const fila = Math.floor((y - y0) / 8), jh = (y - y0) % 8 === 7, jv = (x + (fila & 1) * 8) % 16 === 0;
    const n = h(x >> 1, y >> 1, sem) * 0.5 + h(x, y, sem + 1) * 0.5;
    R.pset(x, y, jh ? Pb[0] : jv ? Pb[1] : b_rampa(Pb, 1.7 + (n - 0.5) * 1.1 + ((y - y0) % 8 === 0 ? 0.6 : 0), x, y)); }
}

// madera con vetas (tablas verticales del zócalo, mesas)
function b_madera(R, x0, y0, x1, y1, Pm, sem, tabla = 10, vertical = true) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const a = vertical ? x : y, b = vertical ? y : x, tb = Math.floor((a - (vertical ? x0 : y0)) / tabla), junta = (a - (vertical ? x0 : y0)) % tabla === 0;
    const veta = Math.sin(b * 0.18 + Math.sin(a * 0.9 + tb * 3) * 1.6 + tb * 2) * 0.5 + h(tb, b >> 2, sem) * 0.4;
    R.pset(x, y, junta ? Pm[0] : b_rampa(Pm, 1.6 + veta + (h(tb, 0, sem) - 0.5) * 0.8, x, y)); }
}

// el fondo fijo del despacho (general): todo lo que no se mueve; la vista de la ventana y la puerta quedan vacías
function b_nasaFija(R) {
  const { rect, pset, linea, disco } = R;
  // el techo de placas con su fluorescente
  for (let y = 0; y <= 11; y++) for (let x = 0; x < 320; x++) { const jun = x % 32 === 0 || y === 11; pset(x, y, jun ? hex('#b8b4a4') : (h(x, y, 120) < 0.18 ? hex('#c8c4b4') : hex('#d8d4c4'))); }
  rect(0, 12, 319, 13, hex('#8a8474'));
  // la pared de bloques y el zócalo de madera
  b_bloques(R, 0, 14, 319, 99, hex('#dcd8c0'), 121);
  b_madera(R, 0, 100, 319, 116, b_P('#4a2e18', '#6a4426', '#7e5430', '#94663c'), 122, 9);
  rect(0, 99, 319, 100, hex('#a8845a')); rect(0, 117, 319, 119, hex('#2a2420'));
  // el suelo de losetas vinílicas en perspectiva, moteadas, con el sol de la ventana
  for (let y = 120; y < 180; y++) for (let x = 0; x < 320; x++) {
    const z = 60 / (y - 96), u = (x - 160) * z * 0.11, vv = z * 6, tu = Math.floor(u), tv = Math.floor(vv), fu = u - tu, fv = vv - tv;
    const cuadro = (tu + tv) & 1, junta = fu < 0.03 + 0.02 / z || fv < 0.03;
    let c = b_rampa(cuadro ? b_P('#9a8462', '#ac9670', '#bca67e') : b_P('#c8b894', '#d6c6a2', '#e2d4b0'), 1 + (h(x, y, 123) - 0.5) * 1.6, x, y);
    if (junta) c = hex('#8a765a');
    const sol = (x - (y - 120) * 1.1) > 18 && (x - (y - 120) * 1.1) < 96 && y < 168 && ((x - (y - 120) * 1.1) - 18) % 30 > 3;   // la luz de la ventana
    if (sol) c = b_mez(c, hex('#fff4d0'), 0.32);
    pset(x, y, c); }
  // el ventanal: marco de aluminio, montantes, la persiana recogida arriba y el alféizar
  rect(12, 22, 106, 98, hex('#5a5e64')); rect(13, 23, 105, 97, hex('#a8acb2'));
  for (let y = 26; y <= 94; y++) for (let x = 16; x <= 102; x++) pset(x, y, B_VACIO);
  for (const mx of [44, 74]) { rect(mx - 1, 26, mx + 1, 94, hex('#a8acb2')); pset(mx - 1, 26, hex('#d8dce0')); rect(mx + 1, 26, mx + 1, 94, hex('#6a6e74')); }
  rect(16, 56, 102, 57, hex('#a8acb2')); rect(16, 58, 102, 58, hex('#6a6e74'));
  for (let y = 24; y <= 36; y++) { rect(14, y, 104, y, y % 2 ? hex('#e8e4d8') : hex('#b8b4a8')); }
  rect(14, 37, 104, 38, hex('#8a8678'));
  linea(30, 38, 30, 58, hex('#d8d4c8')); linea(88, 38, 88, 52, hex('#d8d4c8')); rect(29, 58, 31, 60, hex('#c8c4b8')); rect(87, 52, 89, 54, hex('#c8c4b8'));
  rect(8, 98, 110, 101, hex('#c8c4b4')); rect(8, 101, 110, 102, hex('#7a7464'));
  // el radiador de convección bajo la ventana
  rect(14, 104, 104, 115, hex('#8a8e88')); for (let x = 16; x < 104; x += 3) rect(x, 105, x, 114, hex('#6a6e68')); rect(14, 104, 104, 104, hex('#b8bcb4'));
  // los planos colgados: uno azul de cohete, otro blanco de una tobera (solo trazos)
  rect(114, 24, 158, 64, hex('#1a3a6a')); for (let y = 25; y <= 63; y++) for (let x = 115; x <= 157; x++) pset(x, y, (x % 6 === 0 || y % 6 === 0) ? hex('#3a5a8a') : hex('#2a5a9a'));
  { const W2 = hex('#e8f0ff'); linea(136, 29, 132, 37, W2); linea(136, 29, 140, 37, W2); linea(132, 37, 132, 56, W2); linea(140, 37, 140, 56, W2); linea(132, 56, 127, 61, W2); linea(140, 56, 145, 61, W2); linea(127, 61, 145, 61, W2);
    linea(132, 44, 140, 44, W2); linea(132, 50, 140, 50, W2); linea(118, 30, 118, 60, hex('#a8c8f0')); for (let y = 30; y <= 60; y += 6) linea(117, y, 119, y, hex('#a8c8f0')); linea(148, 40, 154, 40, W2); linea(148, 46, 154, 46, W2); rect(146, 54, 155, 60, hex('#a8c8f0')); rect(147, 55, 154, 59, hex('#2a5a9a')); }
  rect(116, 65, 158, 65, hex('#a8a490'));
  rect(164, 30, 198, 60, hex('#8a8878')); rect(164, 29, 197, 59, hex('#f4f2e8'));
  { const G = hex('#4a4a54'); for (let i = 0; i < 7; i++) { const yy = 34 + i * 3, ww = 4 + i * 1.6; linea(Math.round(180 - ww), yy, Math.round(180 + ww), yy, hex('#c8c8d0')); }
    linea(176, 32, 168, 52, G); linea(184, 32, 192, 52, G); linea(176, 32, 184, 32, G); linea(168, 52, 192, 52, G); linea(170, 55, 190, 55, hex('#8a9ab8')); linea(170, 54, 170, 56, hex('#8a9ab8')); linea(190, 54, 190, 56, hex('#8a9ab8')); }
  for (let y = 56; y <= 59; y++) pset(197, y, hex('#d8d6cc')); pset(196, 59, hex('#c8c6bc'));
  for (const [x, y, c] of [[115, 25, '#e83a3a'], [157, 25, '#3ac83a'], [165, 30, '#e8c83a'], [196, 30, '#e83a3a']]) { pset(x, y, hex(c)); pset(x, y + 1, hex('#5a5a5a')); }
  // la foto enmarcada de un lanzamiento
  rect(172, 66, 196, 88, hex('#3a2a1a')); rect(174, 68, 194, 86, hex('#2a3a5a')); rect(174, 80, 194, 86, hex('#5a5a4a'));
  rect(183, 70, 185, 79, hex('#f0f0ea')); pset(184, 69, hex('#f0f0ea')); for (let k = 0; k < 6; k++) pset(182 + (k % 3), 80 + (k >> 1), k % 2 ? hex('#ffd060') : hex('#ff8a2a')); disco(181, 84, 3, hex('#d8d4c8')); disco(187, 84, 3, hex('#c8c4b8'));
  // el reloj de pared (sin números: solo marcas)
  disco(214, 38, 9, hex('#2a2a2a')); disco(214, 38, 8, hex('#f4f2ea')); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; pset(Math.round(214 + Math.cos(a) * 6.5), Math.round(38 + Math.sin(a) * 6.5), hex('#3a3a3a')); }
  // la puerta abierta al pasillo (el hueco queda vacío: por él pasa la gente)
  rect(203, 80, 233, 117, hex('#6a5a44')); rect(205, 82, 231, 117, B_VACIO);
  for (let y = 82; y <= 117; y++) for (let x = 205; x <= 231; x++) pset(x, y, B_VACIO);
  for (let y = 83; y <= 117; y++) { const u = (y - 83) / 34; rect(232, y, 233 + Math.round(4 * (1 - u * 0.1)), y, y % 9 === 0 ? hex('#7a5a36') : hex('#946c42')); } pset(236, 100, hex('#e8c840'));
  // los archivadores con la maqueta de cohete encima y el ventilador
  for (const [x0, x1] of [[240, 262], [264, 286]]) { rect(x0, 82, x1, 124, hex('#4a5048')); rect(x0 + 1, 83, x1 - 1, 123, hex('#7a8478'));
    for (let k = 0; k < 4; k++) { const y = 85 + k * 10; rect(x0 + 2, y, x1 - 2, y + 8, hex('#8a9488')); rect(x0 + 2, y + 8, x1 - 2, y + 8, hex('#5a6258')); rect(x0 + 2, y, x1 - 2, y, hex('#a8b2a6')); rect(Math.round((x0 + x1) / 2) - 3, y + 3, Math.round((x0 + x1) / 2) + 3, y + 4, hex('#c8ccc4')); rect(Math.round((x0 + x1) / 2) - 2, y + 1, Math.round((x0 + x1) / 2) + 2, y + 1, hex('#e8e4d0')); }
    rect(x1 - 2, 83, x1 - 1, 123, hex('#5a6258')); }
  { const mx = 251; rect(mx - 6, 80, mx + 6, 81, hex('#3a3a3a')); for (let y = 52; y <= 79; y++) { const w = y < 56 ? (y - 52) * 0.5 : y < 74 ? 2.4 : 3.4; for (let x = Math.round(mx - w); x <= Math.round(mx + w); x++) pset(x, y, x > mx ? hex('#c8c8c0') : (y > 60 && y < 64) || (y > 68 && y < 71) ? hex('#2a2a2a') : hex('#f4f4ee')); }
    linea(mx - 4, 74, mx - 6, 79, hex('#2a2a2a')); linea(mx + 4, 74, mx + 6, 79, hex('#2a2a2a')); pset(mx, 51, hex('#e8e8e0')); }
  // la estantería de carpetas (debajo de la zona de Atom)
  rect(290, 56, 318, 124, hex('#5a3c22')); rect(292, 58, 316, 123, hex('#3a2616'));
  for (const sy of [58, 80, 102]) { rect(292, sy + 20, 316, sy + 21, hex('#7a5430')); for (let x = 293; x < 316; x += 3) { const c = [hex('#2a4a8a'), hex('#8a2a2a'), hex('#2a6a3a'), hex('#c8a030'), hex('#5a5a6a')][(x * 7 + sy) % 5], al = 14 + ((x + sy) % 5); rect(x, sy + 20 - al, x + 1, sy + 19, c); pset(x, sy + 22 - al, b_mez(c, hex('#ffffff'), 0.4)); pset(x, sy + 16, hex('#e8e4d8')); } }
  // la mesa de acero con la máquina de escribir de bola y el teléfono
  b_sombra(R, 266, 151, 30, 3, 0.75);
  rect(236, 126, 300, 129, hex('#3a3e3a')); rect(237, 126, 299, 127, hex('#7a8a7a')); rect(238, 130, 268, 149, hex('#5a645a')); rect(239, 131, 267, 148, hex('#6a786a'));
  for (const y of [133, 140]) { rect(241, y, 265, y + 5, hex('#7a887a')); rect(250, y + 2, 256, y + 2, hex('#c8ccc4')); }
  rect(296, 130, 298, 150, hex('#3a3e3a')); rect(240, 149, 242, 150, hex('#2a2a2a'));
  rect(244, 117, 262, 125, hex('#2a4a6a')); rect(245, 118, 261, 121, hex('#3a6a9a')); rect(246, 123, 260, 124, hex('#1a2a3a')); rect(247, 112, 259, 117, hex('#f8f6ee')); for (let y = 113; y <= 116; y++) linea(249, y, 249 + ((y * 5) % 8), y, hex('#9a9aa4'));
  rect(278, 120, 290, 125, hex('#1e1e22')); rect(279, 118, 289, 119, hex('#2e2e34')); disco(284, 122, 2.5, hex('#c8c8cc')); pset(284, 122, hex('#1e1e22'));
  // el tablero de dibujo del centro: la mesa basculante, su pie, el papel y el flexo (el dibujo y la luz van vivos)
  b_sombra(R, 158, 156, 30, 2.5, 0.7);
  linea(158, 140, 158, 154, hex('#3a3a3a')); linea(159, 140, 159, 154, hex('#6a6a6a')); linea(136, 156, 180, 156, hex('#3a3a3a')); linea(140, 155, 176, 155, hex('#5a5a5a')); rect(134, 156, 138, 157, hex('#1a1a1a')); rect(178, 156, 182, 157, hex('#1a1a1a'));
  linea(150, 141, 166, 141, hex('#3a3a3a'));
  b_poli(R, [[118, 113], [192, 109], [197, 140], [121, 143]], (x, y) => b_rampa(b_P('#2a5a3a', '#3a6e48', '#4a8458'), 1 + (h(x, y, 124) - 0.5), x, y));   // el tablero (vinilo verde)
  b_poli(R, [[121, 143], [197, 140], [197, 142], [121, 145]], hex('#1e3a28'));
  b_poli(R, [[126, 116], [188, 113], [192, 137], [128, 139]], (x, y) => ((x + y) % 7 === 0 ? hex('#e8ecf0') : hex('#f6f8fa')));
  linea(122, 144, 196, 141, hex('#8a6a3a')); linea(122, 145, 196, 142, hex('#5a4224'));
  for (const [x, y] of [[127, 117], [186, 114], [129, 136], [189, 134]]) { pset(x, y, hex('#e8d890')); pset(x + 1, y, hex('#e8d890')); }
  // el taburete alto de dibujante
  b_sombra(R, 104, 157, 9, 1.6, 0.7);
  rect(98, 134, 110, 136, hex('#2a2a30')); rect(99, 133, 109, 133, hex('#5a5a64')); linea(104, 137, 104, 148, hex('#6a6a6a')); linea(97, 156, 104, 148, hex('#4a4a4a')); linea(111, 156, 104, 148, hex('#4a4a4a')); linea(100, 150, 108, 150, hex('#8a8a8a'));
}

function b_nasa(R, t, o, cam) {
  const u = Math.max(0, Math.min(1, o.plano ?? 0)), { rect, pset, linea, disco } = R;
  if (cam === 'cerca') return b_nasaCerca(R, t, o, u);
  // la vista de la ventana: cielo tramado, nubes, pinos, el cohete de exposición, la carretera con coches y visitantes
  R.recorte([16, 26, 102, 94]);
  for (let y = 26; y <= 94; y++) for (let x = 16; x <= 102; x++) pset(x, y, b_rampa(b_P('#5a96d0', '#74a8d8', '#94bce0', '#b8d0e4'), (y - 26) / 40 * 3 + (h(x >> 2, y >> 1, 125) - 0.5) * 0.4, x, y));
  for (const [x0, y, w, v, sem] of [[10, 34, 26, 1.5, 7], [70, 44, 20, 3, 8], [40, 30, 16, 5, 9]]) { const x = 16 + ((((x0 + t * v) % 130) + 130) % 130) - 20; b_nube(R, x, y, w, sem, b_P('#ffffff', '#e4ecf2', '#b8c8d8')); }
  for (let x = 16; x <= 102; x++) { const ht = 6 + Math.round(h(x >> 1, 3, 126) * 6 + Math.abs(Math.sin(x * 0.7)) * 3); for (let y = 76 - ht; y <= 78; y++) pset(x, y, (x + y) % 3 ? hex('#2a4a32') : hex('#3a5a3a')); }
  for (let y = 79; y <= 94; y++) for (let x = 16; x <= 102; x++) pset(x, y, y >= 85 && y <= 88 ? (y === 86 && x % 6 < 3 ? hex('#e8d870') : hex('#5a5a5e')) : (h(x, y, 127) < 0.2 ? hex('#5a8a3a') : hex('#6a9a42')));
  { const rx = 64; for (let y = 32; y <= 80; y++) { const w = y < 38 ? (y - 32) * 0.35 : 2.4; for (let x = Math.round(rx - w); x <= Math.round(rx + w); x++) pset(x, y, x > rx ? hex('#c8c8c4') : ((y > 46 && y < 51) || (y > 60 && y < 65)) && x < rx ? hex('#1e1e1e') : hex('#f6f6f2')); }
    linea(rx - 3, 74, rx - 6, 81, hex('#2a2a2a')); linea(rx + 3, 74, rx + 6, 81, hex('#2a2a2a')); for (let y = 40; y <= 80; y += 4) pset(rx + 7, y, hex('#8a3a2a')); linea(rx + 7, 38, rx + 7, 81, hex('#a84a3a')); }
  for (let k = 0; k < 2; k++) { const x = Math.round(((t * (14 + k * 6) + k * 60) % 140) - 20), y = 87 - k; const d = k ? -1 : 1, xx = d > 0 ? x : 120 - x;
    rect(xx - 4, y - 2, xx + 4, y, [hex('#c83a2a'), hex('#e8d8a0')][k]); rect(xx - 2, y - 3, xx + 2, y - 3, hex('#3a4a5a')); pset(xx - 3, y + 1, hex('#1a1a1a')); pset(xx + 3, y + 1, hex('#1a1a1a')); }
  for (let k = 0; k < 3; k++) { const x = Math.round(((t * 3 + k * 31) % 100) + 12), p = Math.floor(t * 4 + k) % 2; pset(x, 92, hex('#2a2a3a')); pset(x + 1 - p, 93, hex('#2a2a3a')); pset(x, 90, [hex('#e83a3a'), hex('#3a6ae8'), hex('#e8c83a')][k]); pset(x, 91, [hex('#e83a3a'), hex('#3a6ae8'), hex('#e8c83a')][k]); pset(x, 89, hex('#e0aa80')); }
  R.recorte(null);
  // el pasillo al otro lado de la puerta y quien pasa
  for (let y = 82; y <= 117; y++) for (let x = 205; x <= 231; x++) pset(x, y, y > 110 ? (h(x, y, 128) < 0.3 ? hex('#a89878') : hex('#b8a888')) : (x % 9 === 0 ? hex('#b8b4a0') : hex('#d0ccb8')));
  { const ciclo = t % 9, x = Math.round(196 + ciclo * 8); if (x > 196 && x < 240) { R.recorte([205, 82, 231, 117]); const p = Math.floor(t * 5) % 2;
      for (const [i, j, c] of [[0, -1, '#2a2a3a'], [1, -1, '#2a2a3a'], [0, -2, '#2a2a3a'], [2, -2, '#2a2a3a'], [0, -3, '#2a2a3a'], [2, -3, '#2a2a3a']]) pset(x + i + (j === -1 ? p : 0), 115 + j, hex(c));
      for (let j = 4; j <= 10; j++) for (let i = 0; i <= 2; i++) pset(x + i, 115 - j, hex('#f4f4f0')); pset(x + 1, 109, hex('#2a2a6a')); pset(x + 1, 108, hex('#2a2a6a'));
      for (let j = 11; j <= 13; j++) for (let i = 0; i <= 2; i++) pset(x + i, 115 - j, j === 13 ? hex('#3a2a1a') : hex('#e0aa80')); pset(x + 3, 107, hex('#e8e4d8')); pset(x + 3, 106, hex('#e8e4d8')); R.recorte(null); } }
  // el fondo fijo
  b_volcar(R, b_capa(R, 'quebar-nasa', () => b_nasaFija(R)), 0, 179);
  // el fluorescente que zumba y parpadea, y su luz
  { const on = !(Math.sin(t * 23) > 0.92 && Math.sin(t * 1.7) > 0.4); rect(196, 4, 258, 8, hex('#8a8a84')); rect(197, 5, 257, 7, on ? hex('#fffff0') : hex('#c8c8bc')); rect(197, 8, 257, 8, on ? hex('#e8e8d8') : hex('#a8a89c')); }
  // el reloj: las agujas y el segundero
  { const mn = t * 0.1, sg = t * Math.PI * 2 / 60 * 6; linea(214, 38, Math.round(214 + Math.cos(mn - 1.2) * 4), Math.round(38 + Math.sin(mn - 1.2) * 4), hex('#1a1a1a')); linea(214, 38, Math.round(214 + Math.cos(mn * 0.08 + 2.4) * 3), Math.round(38 + Math.sin(mn * 0.08 + 2.4) * 3), hex('#1a1a1a'));
    linea(214, 38, Math.round(214 + Math.cos(sg - Math.PI / 2) * 6), Math.round(38 + Math.sin(sg - Math.PI / 2) * 6), hex('#d83a2a')); pset(214, 38, hex('#d83a2a')); }
  // el ventilador del archivador que oscila
  { const fx = 275, fy = 72, a = Math.sin(t * 0.8) * 0.8, rx = Math.max(1.5, 6 * Math.cos(a)); rect(fx - 3, 79, fx + 3, 81, hex('#3a4a5a')); linea(fx, 78, fx, 74, hex('#5a6a7a'));
    for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) { const d = Math.hypot(x / (rx / 6), y); if (d > 6.2) continue; const xx = fx + x, yy = fy + y; if (d > 5.4 || (d < 5 && (Math.round(Math.atan2(y, x) * 3 + t * 30) % 3 === 0) && d > 1.5)) pset(xx, yy, d > 5.4 ? hex('#6a7a8a') : hex('#a8b8c8')); else if (d <= 1.5) pset(xx, yy, hex('#3a4a5a')); }
    for (let k = 0; k < 3; k++) { const uu = ((t * 1.5 + k / 3) % 1), xx = Math.round(fx - 8 - uu * 14), yy = Math.round(fy - 2 + k * 2 + Math.sin(uu * 6 + t) * 1); if (uu < 0.8) pset(xx, yy, hex('#e8ecee')); } }
  // la taza de café humeante sobre la mesa de acero
  { rect(268, 120, 273, 125, hex('#f0ece0')); rect(273, 121, 274, 123, hex('#d8d4c8')); rect(269, 120, 272, 120, hex('#5a3a1a'));
    for (let k = 0; k < 6; k++) { const uu = ((t * 0.6 + k / 6) % 1), xx = Math.round(270 + Math.sin(uu * 7 + t * 2) * 1.5 + uu * 2), yy = Math.round(118 - uu * 12); if (uu * 1.2 < 1 - b_bay(xx, yy) * 0.5) pset(xx, yy, b_mez(R.pget(xx, yy), hex('#ffffff'), 0.6 - uu * 0.4)); } }
  // el papel del tablero: la nave que se dibuja, el paralelógrafo y el flexo con su luz
  const lap = b_naveBlumrich(R, 158, 126, 0.24, u, [127, 114, 190, 137], { c: hex('#8ab4e0'), g: hex('#2a2a3a'), d: hex('#8a98b8') });
  { const px = lap[0] + 4, py = lap[1] + 4; linea(122, 112, px - 6, py - 6, hex('#9a9a9a')); linea(px - 6, py - 6, px, py, hex('#7a7a7a')); rect(px - 1, py - 1, px + 1, py + 1, hex('#3a3a3a')); linea(px, py, px + 14, py - 1, hex('#e8d8a0')); linea(px, py, px - 1, py + 10, hex('#e8d8a0')); }
  { const lx = 186, ly = 92; linea(192, 110, 198, 98, hex('#3a3a3a')); linea(198, 98, lx + 2, ly + 2, hex('#3a3a3a')); linea(193, 110, 199, 98, hex('#6a6a6a'));
    b_poli(R, [[lx - 6, ly + 6], [lx + 2, ly - 2], [lx + 6, ly + 2], [lx - 2, ly + 10]], hex('#c83a2a')); linea(lx - 6, ly + 6, lx - 2, ly + 10, hex('#fff8d0'));
    for (let y = ly + 9; y < 138; y++) for (let x = 140; x < 196; x++) { const dd = Math.abs(x - (lx - 6) + (y - ly - 9) * 0.9) / (4 + (y - ly) * 0.55); if (dd < 1 && (1 - dd) * 0.55 > b_bay(x, y)) pset(x, y, b_mez(R.pget(x, y), hex('#fff4c0'), 0.3)); } }
  return { encuadre: 'nasa', camara: 'general', suelo: 158, libre: [24, 120], tablero: [126, 113, 192, 139], lapiz: lap, puesto: [206, 158], taburete: [104, 156], pared: 6, puerta: [205, 82, 231, 117], ventana: [16, 26, 102, 94] };
}

// el tablero de frente (cámara 'cerca'): el papel con su cuadrícula y la nave grande
function b_nasaCercaFija(R) {
  const { rect, pset, linea, disco } = R;
  // la pared detrás (lisa y tranquila arriba a la derecha, con grano) y la persiana con el sol a la derecha
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const n = h(x >> 1, y >> 1, 130) * 0.5 + h(x, y, 131) * 0.5; pset(x, y, b_rampa(b_P('#b8b29a', '#c8c2a8', '#d4ceb4', '#dcd6bc'), 1.8 + (n - 0.5) * 0.9 - y / 180 * 0.8, x, y)); }
  rect(256, 58, 316, 146, hex('#8a8e94')); rect(258, 60, 314, 144, hex('#a8acb2'));
  for (let y = 61; y <= 143; y++) { const slat = (y - 61) % 4; rect(259, y, 313, y, slat === 0 ? hex('#7a7a70') : slat === 1 ? hex('#fff6d8') : slat === 2 ? hex('#ece4c8') : hex('#c8c0a4')); }
  linea(270, 61, 270, 143, hex('#d8d0b8')); linea(302, 61, 302, 143, hex('#d8d0b8'));
  rect(252, 146, 320, 150, hex('#c8c4b4')); rect(252, 150, 320, 151, hex('#7a7464'));
  // el tablero: el canto de madera, el vinilo verde y el papel con la cuadrícula azul, el margen y el cajetín
  rect(30, 22, 252, 156, hex('#5a3c22')); rect(32, 24, 250, 154, hex('#8a6038'));
  for (let y = 26; y <= 152; y++) for (let x = 34; x <= 248; x++) pset(x, y, b_rampa(b_P('#2a5a3a', '#3a6e48', '#4a8458'), 1 + (h(x >> 1, y >> 1, 132) - 0.5) * 0.9, x, y));
  for (let y = 32; y <= 140; y++) for (let x = 46; x <= 238; x++) { const g = (x - 46) % 8 === 0 || (y - 32) % 8 === 0; pset(x, y, g ? hex('#dce6f0') : ((h(x, y, 133) < 0.04) ? hex('#eef0f2') : hex('#f8f8f6'))); }
  linea(46, 141, 238, 141, hex('#c8c8c4')); linea(239, 32, 239, 141, hex('#c8c8c4'));
  rect(50, 36, 234, 36, hex('#5a5a6a')); rect(50, 136, 234, 136, hex('#5a5a6a')); rect(50, 36, 50, 136, hex('#5a5a6a')); rect(234, 36, 234, 136, hex('#5a5a6a'));
  rect(194, 120, 234, 136, hex('#f8f8f6')); linea(194, 120, 234, 120, hex('#5a5a6a')); linea(194, 120, 194, 136, hex('#5a5a6a')); linea(194, 128, 234, 128, hex('#8a8a9a')); linea(214, 120, 214, 136, hex('#8a8a9a'));
  for (const [y, x0, x1] of [[123, 197, 210], [125, 197, 206], [131, 217, 230], [133, 217, 226]]) linea(x0, y, x1, y, hex('#a8a8b4'));
  for (const [x, y] of [[44, 30], [232, 30], [44, 134], [232, 134]]) { rect(x, y, x + 7, y + 3, hex('#e8dca0')); rect(x, y + 3, x + 7, y + 3, hex('#c8bc80')); }
  // el canto inferior del tablero y su sombra
  rect(30, 156, 252, 158, hex('#3a2616'));
  for (let y = 159; y < 180; y++) for (let x = 0; x < 320; x++) pset(x, y, b_rampa(b_P('#4a3a2a', '#5a4632', '#6a543c'), 1 + (h(x >> 2, y, 134) - 0.5) - (y < 163 ? 0.8 : 0), x, y));
  // la planta de la ventana (un potos que cuelga) y una regla T apoyada
  rect(276, 138, 290, 146, hex('#a84a2a')); rect(276, 138, 290, 139, hex('#c86a3a'));
  for (let k = 0; k < 9; k++) { const x = 274 + k * 2, y = 136 - (k % 3) * 2; disco(x, y, 2, k % 2 ? hex('#3a7a3a') : hex('#4a9a42')); pset(x - 1, y - 1, hex('#7ac85a')); }
  for (let y = 140; y < 160; y++) { pset(272 - (y - 140) * 0.1, y, hex('#3a7a3a')); if (y % 4 === 0) pset(271, y, hex('#4a9a42')); }
  linea(254, 40, 254, 156, hex('#e8d8a0')); linea(255, 40, 255, 156, hex('#c8b880')); rect(250, 36, 259, 40, hex('#8a6a3a'));
}

function b_nasaCerca(R, t, o, u) {
  const { rect, pset, linea } = R;
  b_volcar(R, b_capa(R, 'quebar-nasa-cerca', () => b_nasaCercaFija(R)), 0, 179);
  // el polvo que flota en el sol de la persiana
  for (let k = 0; k < 7; k++) { const x = Math.round(262 + ((h(k, 1, 135) * 50 + t * (2 + k % 3)) % 50)), y = Math.round(64 + ((h(k, 2, 135) * 76 + t * 1.5 * (k % 2 ? 1 : -1)) % 76 + 76) % 76); if (Math.sin(t * 2 + k) > -0.3) pset(x, y, hex('#fffef0')); }
  // la luz del flexo sobre el papel (tramada, desde arriba a la izquierda)
  for (let y = 32; y <= 140; y++) for (let x = 46; x <= 238; x++) { const g = 1 - Math.hypot((x - 60) / 190, (y - 50) / 140); if (g > 0.3 && (g - 0.3) * 1.1 > b_bay(x, y) + 0.2) pset(x, y, b_mez(R.pget(x, y), hex('#fff6d8'), 0.35)); }
  // la nave
  const lap = b_naveBlumrich(R, 140, 86, 0.8, u, [47, 37, 233, 135]);
  // el paralelógrafo: los brazos desde la esquina, el cabezal y las dos reglas, que siguen al lápiz
  { const hx = Math.max(60, lap[0] - 20), hy = Math.min(124, lap[1] + 14), ex = Math.round((34 + hx) / 2 + 10), ey = Math.round((22 + hy) / 2 - 10);
    linea(34, 28, ex, ey, hex('#8a8a90')); linea(35, 28, ex + 1, ey, hex('#c8c8d0')); linea(ex, ey, hx, hy, hex('#8a8a90')); linea(ex + 1, ey, hx + 1, hy, hex('#c8c8d0'));
    R.disco(ex, ey, 2, hex('#5a5a60')); R.disco(hx, hy, 4, hex('#4a4a50')); R.disco(hx, hy, 3, hex('#9a9aa0')); pset(hx - 1, hy - 1, hex('#e8e8f0'));
    b_poli(R, [[hx + 3, hy - 2], [hx + 40, hy - 2], [hx + 40, hy + 2], [hx + 3, hy + 2]], (x, y) => (y === Math.round(hy - 2) ? hex('#fff4c8') : (x % 4 === 0 ? hex('#8a7a40') : hex('#e8d890'))), 0.95);
    b_poli(R, [[hx - 2, hy - 32], [hx + 2, hy - 32], [hx + 2, hy - 3], [hx - 2, hy - 3]], (x, y) => (x === Math.round(hx - 2) ? hex('#fff4c8') : (y % 4 === 0 ? hex('#8a7a40') : hex('#e8d890'))), 0.95); }
  // el flexo (arriba a la izquierda, fuera de la barra del año)
  { linea(0, 62, 10, 50, hex('#3a3a3a')); linea(0, 63, 10, 51, hex('#6a6a6a')); b_poli(R, [[4, 50], [18, 44], [24, 54], [10, 60]], hex('#c83a2a')); linea(10, 60, 24, 54, hex('#fff8d0')); linea(11, 59, 23, 54, hex('#ffe890')); pset(16, 46, hex('#e86a5a')); }
  // las virutas de goma de borrar que tiemblan con la mano, y una mina rota
  for (let k = 0; k < 5; k++) pset(Math.round(lap[0] - 12 + k * 3 + Math.sin(t * 3 + k) * 0.5), lap[1] + 8 + (k % 2), hex('#c87a8a'));
  // el lápiz en el trazo (la escena pone la mano canónica encima, en lapiz + [4, −4]); o.lapiz: false lo quita
  if (o.lapiz !== false && u > 0 && u < 1) { linea(lap[0] + 1, lap[1] - 1, lap[0] + 11, lap[1] - 11, hex('#e8c030')); linea(lap[0] + 2, lap[1] - 1, lap[0] + 12, lap[1] - 11, hex('#b8901a')); pset(lap[0], lap[1], hex('#2a2a2a')); pset(lap[0] + 1, lap[1] - 1, hex('#e8c8a0')); }
  return { encuadre: 'nasa', camara: 'cerca', suelo: 176, libre: [258, 316], tablero: [46, 32, 238, 140], lapiz: lap, mano: [lap[0] + 4, lap[1] - 4], ventana: [258, 60, 314, 144] };
}

const c_pqP = pal({
  // el cielo de la selva húmeda y sus nubes
  cielo0: '#3e8ccc', cielo1: '#5aa2d6', cielo2: '#7cb8de', cielo3: '#a2cee2', cielo4: '#c6e2e2', nubeL: '#ffffff', nube: '#e6eef0', nubeS: '#b8ccd6', nubeSS: '#98b0c0', halo: '#fff6d0', sol: '#fffbe8',
  // las sierras lejanas y la selva
  lej0: '#8ab8b4', lej1: '#78a8a2', lej2: '#6a9a94', med0: '#5a9478', med1: '#4a8468', med2: '#3a7458', s0: '#0e2e1c', s1: '#164024', s2: '#1e5030', s3: '#2a6a3a', s4: '#3e8a44', s5: '#62aa4e', s6: '#94c860',
  // la caliza, el musgo, el estuco
  c0: '#3a3830', c1: '#55524a', c2: '#706c60', c3: '#8c887a', c4: '#a8a492', c5: '#c4c0ac', c6: '#dcd8c4', musgo: '#4e7034', musgoL: '#76944a', estuco: '#a84a3a', estucoS: '#7a3428', hueco: '#14110e', huecoL: '#2a2420',
  // la tierra, la hierba, la ceiba
  t0: '#4e3a26', t1: '#6a4e32', t2: '#8a6a44', t3: '#a88a5a', t4: '#c4a878', h0: '#2e5a24', h1: '#3e7430', h2: '#58903c', h3: '#78ac4a', h4: '#a0c860', ceiba: '#a8a89a', ceibaS: '#7a7a6e', ceibaL: '#cacabc',
  // el campamento
  lona: '#cabc8e', lonaS: '#9a8c62', lonaL: '#e4d8aa', mad: '#8a6038', madS: '#5e3e22', madL: '#b08048', metal: '#8a929a', metalS: '#5a6068', metalL: '#c8d0d6', rojo: '#c8402a', azul: '#2a5ac8', amarillo: '#f0c838',
  perro: '#b8844a', perroS: '#86582e', humo: '#d8d8d0', humoS: '#a8a8a2', fuego: '#ff7a22', fuegoL: '#ffd860', fuegoS: '#c83a14', piel: '#b07a4e', camisa: '#e8e4d4', mono: '#2a1e16', monoL: '#4a3424',
  // dentro: la escalera, la cripta
  i0: '#0c0a0a', i1: '#1a1614', i2: '#2a2622', i3: '#3e3a32', i4: '#565246', i5: '#726c5e', i6: '#8e887a', i7: '#aca496', luzC: '#ffd890', luzF: '#ffe8b8', sal: '#c8ccc4', gota: '#b8d8e8', gotaS: '#6a8a9a', mota: '#a89a7a', motaL: '#f0e0b0',
  cr0: '#0a0c12', cr1: '#141820', cr2: '#1e2430', cr3: '#2a3240', cr4: '#3a4250', cr5: '#4e5664', cr6: '#666e7a', cr7: '#848a94', cr8: '#a2a6ac',
  // el taller de noche
  n0: '#060814', n1: '#0c1024', n2: '#141a34', n3: '#1e2646', n4: '#2a3458', est: '#c8d0f0', luna: '#f0ecd8', lunaS: '#c8c0a8', palo: '#6a4628', paloS: '#462c18', paloL: '#94683c', palma: '#8a7438', palmaS: '#5e4c22', palmaL: '#b89a50', cuerda: '#c8a870',
  suelT: '#7a5434', suelTS: '#563a22', suelTL: '#a8784a', luci: '#d8ff7a',
});

const c_pqB4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

// el umbral de la trama de Bayer (0–1) de un píxel
const c_pqU = (x, y) => (c_pqB4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;

// un tono de una rampa con decimales, tramado con Bayer (así los degradados no hacen franjas)
const c_pqTono = (rampa, v, x, y) => { let i = Math.floor(v); if (v - i > c_pqU(x, y)) i++; return rampa[i < 0 ? 0 : i >= rampa.length ? rampa.length - 1 : i]; };

// mezcla de dos colores (0 = a, 1 = b)
const c_pqMez = (a, b, u) => { const r = (a & 255) + ((b & 255) - (a & 255)) * u, g = ((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * u, bl = ((a >>> 16) & 255) + (((b >>> 16) & 255) - ((a >>> 16) & 255)) * u; return (0xff000000 | (Math.round(bl) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0; };

// aclara un color hacia la luz (a 0–1), conservando su dibujo
const c_pqAclara = (c, a, luz) => { const f = 1 + a * 1.1, r = Math.min(255, (c & 255) * f), g = Math.min(255, ((c >> 8) & 255) * f), b = Math.min(255, ((c >>> 16) & 255) * f); return c_pqMez((0xff000000 | (Math.round(b) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0, luz, a * 0.35); };

// la zona de Atom y la barra del año: ahí lo que pasa se queda suave
const c_pqCalma = (x, y) => (x > 270 && y < 48) || (x > 16 && x < 174 && y < 18);

// los fondos fijos: uno por lienzo y clave, pintado una vez (transparente donde queda c_pqVACIO)
const c_pqCACHE = new WeakMap(), c_pqVACIO = 0x01020304;

function c_pqFijo(R, clave, dibuja, transp = false) {
  let m = c_pqCACHE.get(R); if (!m) c_pqCACHE.set(R, (m = {}));
  if (!m[clave]) { const b = R.nuevo(); if (transp) b.fill(c_pqVACIO); const prev = R.usar(b); dibuja(); R.usar(prev); m[clave] = b; }
  return m[clave];
}

// pega un fondo fijo transparente encima de lo que hay
function c_pqPegar(R, b) { const B = R.buf; for (let i = 0; i < 57600; i++) { const c = b[i]; if (c !== c_pqVACIO) B[i] = c; } }

// una nube de tres tonos (sombra abajo, cuerpo, luz arriba) hecha de bultos; en la zona de Atom y del año, suave
function c_pqNube(R, cx, cy, w, k, T = [c_pqP.nubeL, c_pqP.nube, c_pqP.nubeS]) {
  const n = 3 + (k % 3), bs = [];
  for (let i = 0; i < n; i++) { const u = n === 1 ? 0 : i / (n - 1) - 0.5; bs.push([u * w * 0.8, -Math.cos(u * 2.6) * w * 0.16 + (h(k, i, 711) - 0.5) * 2, w * (0.2 + 0.16 * Math.cos(u * 2.2)) * (0.8 + h(k, i, 712) * 0.4)]); }
  const pon = (c, a) => (X, Y) => (c_pqCalma(X, Y) ? c_pqMez(R.pget(X, Y), c, a * 0.35) : c);
  for (const [dx, dy, r] of bs) R.disco(cx + dx + 1, cy + dy + 1.5, r, pon(T[2], 1));
  R.rect(Math.round(cx - w * 0.42), Math.round(cy + 1), Math.round(cx + w * 0.42), Math.round(cy + 2), T[2]);
  for (const [dx, dy, r] of bs) R.disco(cx + dx, cy + dy, r * 0.94, pon(T[1], 1));
  for (const [dx, dy, r] of bs) R.disco(cx + dx - r * 0.25, cy + dy - r * 0.3, r * 0.55, pon(T[0], 1));
}

// una copa de árbol redonda de tres tonos (sombra, cuerpo, luz arriba a la izquierda) con hojas sueltas en el borde
function c_pqCopa(R, x, y, r, T, k) {
  R.disco(x + 1, y + 1, r, T[0]); R.disco(x, y, r * 0.9, T[1]); R.disco(x - r * 0.3, y - r * 0.32, r * 0.5, T[2]);
  for (let i = 0; i < r * 1.6; i++) { const a = h(k, i, 713) * 6.28, d = r * (0.6 + h(k, i, 714) * 0.45); R.pset(x + Math.cos(a) * d, y + Math.sin(a) * d, h(k, i, 715) < 0.5 ? T[0] : T[2]); }
}

// una hoja grande de selva (de primer plano): el pecíolo de (x0, y0) a la punta (x1, y1), con su nervio y sus cortes
function c_pqHoja(R, x0, y0, x1, y1, k) {
  const P = c_pqP, L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux;
  for (let i = 0; i <= L; i++) { const u = i / L, wdt = Math.sin(u * 3.1416) ** 0.8 * L * 0.32, cx = x0 + ux * i, cy = y0 + uy * i;
    for (let j = -wdt; j <= wdt; j += 0.5) { const corte = Math.abs(j) > wdt * 0.55 && ((i + (j > 0 ? 2 : 0)) % 6 < 1); if (corte) continue; const c = Math.abs(j) < 0.7 ? P.s5 : j < 0 ? (Math.abs(j) > wdt - 1 ? P.s2 : P.s4) : (Math.abs(j) > wdt - 1 ? P.s0 : P.s3); R.pset(cx + nx * j, cy + ny * j, c); } }
}

// la antorcha: el palo, el cuenco de resina y la llama que tiembla (x, y: la base de la llama); n: semilla
function c_pqAntorcha(R, x, y, t, n) {
  const P = c_pqP; R.rect(x - 1, y, x + 1, y + 12, P.paloS); R.rect(x - 1, y, x - 1, y + 12, P.palo); R.rect(x - 3, y - 1, x + 3, y + 1, P.c1); R.rect(x - 3, y - 1, x + 3, y - 1, P.c3);
  const a = Math.sin(t * 11 + n) * 1.2 + Math.sin(t * 17 + n * 2) * 0.8, al = 9 + Math.round(Math.sin(t * 7 + n) * 1.5);
  for (let j = 0; j < al; j++) { const u = j / al, wd = Math.round((1 - u) * 3.2 + 0.3), cx = Math.round(x + a * u * 1.5); for (let i = -wd; i <= wd; i++) R.pset(cx + i, y - 2 - j, Math.abs(i) >= wd ? P.fuegoS : u < 0.45 && Math.abs(i) < wd - 1 ? P.fuegoL : P.fuego); }
  if (Math.sin(t * 5 + n) > 0.6) R.pset(x + Math.round(a), y - al - 4, P.fuegoL);
}

// aclara un disco de luz (x, y, r) con la luz dada, por píxel (una lámpara, una antorcha, el haz de una linterna)
function c_pqLuz(R, x, y, r, fuerza, luz, aplast = 1) {
  const B = R.buf, x0 = Math.max(0, Math.floor(x - r)), x1 = Math.min(319, Math.ceil(x + r)), y0 = Math.max(0, Math.floor(y - r * aplast)), y1 = Math.min(179, Math.ceil(y + r * aplast));
  for (let Y = y0; Y <= y1; Y++) for (let X = x0; X <= x1; X++) { const d = Math.hypot(X - x, (Y - y) / aplast) / r; if (d >= 1) continue; const a = (1 - d) ** 1.6 * fuerza; if (a > 0.04 + c_pqU(X, Y) * 0.06) B[Y * 320 + X] = c_pqAclara(B[Y * 320 + X], a, luz); }
}

// un peón pequeño de la excavación (6 px de cuerpo, camisa clara, sombrero) que anda y lleva un cesto
function c_pqPeon(R, x, y, t, dir, k) {
  const P = c_pqP, p = Math.floor(t * 6 + k) % 2; x = Math.round(x); y = Math.round(y);
  R.pset(x - 1 + p, y, P.t0); R.pset(x + 1 - p, y, P.t0); R.rect(x - 1, y - 3, x + 1, y - 1, P.camisa); R.pset(x + 1, y - 3, P.lonaS);
  R.pset(x, y - 4, P.piel); R.rect(x - 1, y - 5, x + 1, y - 5, P.lonaS); R.rect(x - 2 * dir, y - 4, x - 2 * dir, y - 3, P.mad); R.pset(x - 3 * dir, y - 4, P.madS);
}

function c_pqTemplo(R, t, o) {
  const P = c_pqP, hor = 112;
  // el cielo: un degradado tramado de cinco azules, con el halo del sol
  R.copiar(c_pqFijo(R, 'pq-cielo', () => {
    const T = [P.cielo0, P.cielo1, P.cielo2, P.cielo3, P.cielo4];
    for (let y = 0; y < hor; y++) for (let x = 0; x < 320; x++) { const v = (y / hor) ** 0.9 * 4.2 + (h(x >> 3, y >> 2, 720) - 0.5) * 0.3; R.pset(x, y, c_pqTono(T, v, x, y)); }
    const [sx, sy, sr] = [236, 26, 7];
    for (let y = sy - 22; y <= sy + 22; y++) for (let x = sx - 22; x <= sx + 22; x++) { const d = Math.hypot(x - sx, y - sy); if (d > sr && d < 22 && c_pqU(x, y) < ((22 - d) / 15) ** 2) R.pset(x, y, c_pqMez(R.pget(x, y), P.halo, 0.5)); }
    R.disco(sx, sy, sr + 1, P.halo); R.disco(sx, sy, sr, P.sol); R.disco(sx - 2, sy - 2, sr * 0.5, hex('#ffffff'));
  }));
  // las nubes, en tres capas a tres velocidades (las lejanas, bajas y pequeñas; las cercanas, altas y grandes)
  for (const [n, vel, yb, w, sem, T] of [[7, 1.1, 74, 16, 0, [P.nube, P.cielo4, P.nubeS]], [5, 2.4, 52, 26, 10, [P.nubeL, P.nube, P.nubeS]], [3, 4.2, 30, 38, 20, [P.nubeL, P.nube, P.nubeSS]]])
    for (let i = 0; i < n; i++) { const x = ((h(i, 1, 721 + sem) * 400 + t * vel) % 420) - 50, y = yb + (h(i, 2, 721 + sem) - 0.5) * 12; c_pqNube(R, x, y, w * (0.7 + h(i, 3, 721 + sem) * 0.6), i + sem, T); }
  // el paisaje fijo: sierras, selva, ceibas, la pirámide con su templo, el claro y el campamento
  c_pqPegar(R, c_pqFijo(R, 'pq-templo', () => c_pqTemploFijo(R), true));
  // los guacamayos que cruzan por delante de la selva lejana
  for (let k = 0; k < 2; k++) { const u = ((t * 0.07 + k * 0.5) % 1), x = Math.round(-30 + u * 380), y = Math.round(62 + k * 10 + Math.sin(u * 9 + k) * 5), al = Math.floor(t * 7 + k * 3) % 2;
    for (const dx of [0, 7]) { const xx = x + dx + k * 3, yy = y + (dx ? 2 : 0); R.rect(xx, yy, xx + 3, yy + 1, P.rojo); R.pset(xx + 4, yy, P.amarillo); R.pset(xx + 4, yy - 1, P.c6); R.linea(xx - 1, yy + 1, xx - 5, yy + 2, P.rojo); R.linea(xx - 1, yy + 2, xx - 4, yy + 3, P.azul);
      R.linea(xx + 1, yy, xx - 1, yy + (al ? -3 : 3), P.azul); R.pset(xx + 2, yy + (al ? -2 : 2), P.amarillo); } }
  // las lianas que cuelgan de las ceibas y se mecen
  for (const [lx, ly, L, k] of [[18, 46, 44, 0], [52, 48, 60, 1], [70, 46, 36, 2], [244, 70, 40, 3], [286, 70, 52, 4]]) {
    let px = lx, py = ly; for (let i = 1; i <= L; i++) { const m = Math.sin(t * 0.9 + k) * (i / L) ** 1.5 * 3, x = lx + m + Math.sin(i * 0.15 + k) * 1.5, y = ly + i; R.linea(px, py, x, y, P.s1); if (i % 5 === 0) R.pset(x + (i % 10 ? 1 : -1), y, P.s4); px = x; py = y; } }
  // los monos aulladores en la ceiba de la izquierda: uno se rasca, el otro aúlla de vez en cuando
  for (const [mx, my, k] of [[24, 46, 0], [60, 45, 1]]) { const au = k === 1 && (t % 6) < 1.6, b = Math.round(Math.sin(t * 2 + k) * 0.6);
    R.rect(mx - 2, my - 4 + b, mx + 2, my, P.mono); R.rect(mx - 1, my - 4 + b, mx, my - 2 + b, P.monoL); R.disco(mx + 2, my - 6 + b - (au ? 1 : 0), 2, P.mono); R.pset(mx + 3, my - 6 + b - (au ? 1 : 0), P.piel);
    if (au) { R.pset(mx + 4, my - 7 + b, P.hueco); R.pset(mx + 4, my - 6 + b, P.hueco); const r = 2 + ((t * 4) % 3); for (let a = -0.9; a < 0.9; a += 0.3) R.pset(mx + 5 + Math.cos(a) * r, my - 7 + Math.sin(a) * r, P.c6); }
    let tx = mx - 2, ty = my; for (let i = 1; i < 8; i++) { const x = mx - 2 - Math.sin(i * 0.5 + t * (k ? 1.3 : 0.8)) * 2, y = my + i; R.linea(tx, ty, x, y, P.mono); tx = x; ty = y; } R.pset(tx + 1, ty, P.mono); }
  // los peones de la excavación que suben y bajan con cestos por las cornisas y la escalinata
  for (const [nivel, k, vel] of [[1, 0, 9], [3, 1, 7], [5, 2, 8], [7, 3, 6]]) { const y = 151 - nivel * 10, hw = 68 - nivel * 4 - 6, u = Math.sin(t * vel / hw + k * 2), x = 160 + u * hw, dir = Math.cos(t * vel / hw + k * 2) > 0 ? 1 : -1; if (Math.abs(x - 160) > 20) c_pqPeon(R, x, y, t, dir, k); }
  { const u = ((t * 0.08) % 1), sube = u < 0.5, f = sube ? u * 2 : 2 - u * 2, y = 160 - f * 88; c_pqPeon(R, 155 + Math.round(f * 2), y, t, sube ? 1 : -1, 9); }
  // la fogata del campamento: la llama, el cazo y el humo que sube y se deshace
  { const fx = 230, fy = 161; for (let i = -3; i <= 3; i += 2) R.linea(fx + i, fy, fx + i * 0.3, fy - 2, P.madS);
    for (let j = 0; j < 5; j++) { const w2 = 3 - Math.floor(j * 0.7), a = Math.round(Math.sin(t * 13 + j) * 0.8); R.rect(fx - w2 + a, fy - 2 - j, fx + w2 + a, fy - 2 - j, j < 2 ? P.fuegoL : P.fuego); }
    R.linea(fx - 5, fy - 12, fx + 5, fy - 12, P.metalS); R.linea(fx - 5, fy - 12, fx - 5, fy, P.madS); R.linea(fx + 5, fy - 12, fx + 5, fy, P.madS); R.rect(fx - 3, fy - 10, fx + 3, fy - 6, P.metalS); R.rect(fx - 3, fy - 10, fx + 3, fy - 10, P.metalL);
    for (let k = 0; k < 7; k++) { const u = ((t * 0.25 + k / 7) % 1), x = fx + Math.sin(t * 0.8 + k * 1.3) * 2 + u * 14, y = fy - 12 - u * 40, r = 1.2 + u * 3; if (y > 50) R.disco(x, y, r, (X, Y) => (((X + Y) & 1) || u < 0.3 ? (u < 0.5 ? P.humo : P.humoS) : R.pget(X, Y))); } }
  // el perro que duerme a la sombra de la lona (respira y mueve una oreja)
  { const px = 262, py = 161, r = Math.sin(t * 2.2) > 0 ? 1 : 0; R.rect(px - 6, py - 3 - r, px + 4, py, P.perro); R.rect(px - 6, py - 1, px + 4, py, P.perroS); R.disco(px + 6, py - 2, 2.5, P.perro); R.pset(px + 8, py - 1, P.hueco);
    R.pset(px + 5, py - 5 + (Math.floor(t * 0.7) % 4 === 0 ? 1 : 0), P.perroS); R.linea(px - 7, py - 1, px - 10, py - 3 + Math.round(Math.sin(t)), P.perro); if (Math.floor(t * 1.5) % 3 === 0) R.pset(px + 10, py - 6 - Math.floor(t * 3) % 3, P.c5); }
  // las mariposas azules del claro
  for (let k = 0; k < 3; k++) { const x = Math.round(40 + k * 70 + Math.sin(t * 0.7 + k * 2) * 24), y = Math.round(150 + Math.sin(t * 1.3 + k) * 6 - k * 3), a = Math.floor(t * 9 + k) % 2; R.pset(x, y, P.hueco); R.pset(x - 1, y - a, P.azul); R.pset(x + 1, y - a, P.azul); if (!a) { R.pset(x - 1, y - 1, hex('#6aa0ff')); R.pset(x + 1, y - 1, hex('#6aa0ff')); } }
  // la niebla baja que se arrastra entre los árboles (más rala delante de la pirámide)
  { const B = R.buf; for (let y = 122; y < 152; y++) { const fy = 1 - Math.abs(y - 137) / 15; for (let x = 0; x < 320; x++) {
    const d = fy * (0.55 + 0.45 * Math.sin(x * 0.03 + t * 0.25 + Math.sin(y * 0.2) * 0.8)) * (x > 100 && x < 220 ? 0.45 : 1);
    if (d > 0.18 && c_pqU(x + Math.floor(t * 3), y) < d * 0.55) B[y * 320 + x] = c_pqMez(B[y * 320 + x], P.cielo4, 0.45); } } }
  // las copas que brillan al moverse con el aire
  for (let k = 0; k < 24; k++) { const x = Math.round(h(k, 1, 722) * 320), y = Math.round(96 + h(k, 2, 722) * 50); if ((x < 92 || x > 228) && Math.sin(t * 2.4 + k * 1.7) > 0.7) R.pset(x, y, P.s6); }
  return { suelo: 166, libre: [20, 236], horizonte: hor, sol: [236, 26], piramide: [92, 228, 70, 160], escalinata: [145, 175, 70, 160], templo: [124, 196, 25, 70], puertaTemplo: [156, 59, 164, 70], campamento: [236, 316, 162], fogata: [230, 161] };
}

// la pirámide y todo lo fijo del templo (en un búfer transparente: el cielo queda vacío)
function c_pqTemploFijo(R) {
  const P = c_pqP, { pset, rect, linea, disco, poligono } = R;
  const L = [P.lej2, P.lej1, P.lej0], M = [P.med2, P.med1, P.med0], S = [P.s0, P.s1, P.s2, P.s3, P.s4, P.s5];
  // la sierra lejana con bruma, y la segunda, de selva
  for (let x = 0; x < 320; x++) { const top = Math.round(84 + 7 * Math.sin(x * 0.019 + 1) + 4 * Math.sin(x * 0.061) - Math.abs(Math.sin(x * 0.4)) * 1.5);
    for (let y = top; y < 124; y++) pset(x, y, c_pqTono(L, 2.4 - (y - top) * 0.05 + (h(x >> 1, y >> 1, 723) - 0.5) * 0.6, x, y)); }
  for (let x = 0; x < 320; x++) { const top = Math.round(100 + 6 * Math.sin(x * 0.031 + 2) + 3 * Math.sin(x * 0.11) - Math.abs(Math.sin(x * 0.23)) * 3);
    for (let y = top; y < 132; y++) pset(x, y, c_pqTono(M, 2.5 - (y - top) * 0.08 + (h(x >> 1, y, 724) - 0.5) * 0.8 + (Math.sin(x * 0.23) > 0.6 ? 0.5 : 0), x, y)); }
  // la selva de copas redondas, en dos hileras
  for (let i = 0; i < 64; i++) { const x = i * 5.2 + (h(i, 1, 725) - 0.5) * 4, y = 118 + (h(i, 2, 725) - 0.5) * 8, r = 6 + h(i, 3, 725) * 5; c_pqCopa(R, x, y, r, [P.s1, P.s2, P.s3], i); }
  for (let i = 0; i < 46; i++) { const x = i * 7.3 + (h(i, 1, 726) - 0.5) * 5, y = 132 + (h(i, 2, 726) - 0.5) * 8, r = 7 + h(i, 3, 726) * 6; c_pqCopa(R, x, y, r, [P.s1, P.s3, P.s4], i + 70); }
  // las ceibas: el tronco liso y claro con sus raíces de tabla y la copa en parasol con epífitas
  for (const [cx, top, cw, k] of [[38, 38, 48, 0], [268, 62, 36, 1]]) {
    for (let y = top + 6; y < 160; y++) { const w2 = 4 + (y > 138 ? Math.round((y - 138) * 0.55) : 0) + (y < top + 16 ? -1 : 0); for (let x = cx - w2; x <= cx + w2; x++) pset(x, y, x < cx - w2 + 2 ? P.ceibaL : x > cx + w2 - 2 ? P.ceibaS : (h(x, y >> 2, 727) < 0.12 ? P.ceibaS : (h(x >> 1, y >> 3, 7271) < 0.2 ? P.musgoL : P.ceiba))); }
    for (const dx of [-1, 1]) for (let y = 142; y < 160; y++) { const xr = cx + dx * (4 + (y - 138) * 0.55 + (y - 142) * 0.6); linea(cx + dx * 4, 140, xr, 160, P.ceibaS); }
    for (const [dx, dy] of [[-1, 0], [1, 0], [-0.55, -1], [0.6, -1]]) { const ex = cx + dx * cw * 0.7, ey = top + 6 + dy * 4; linea(cx, top + 16, ex, ey, P.ceibaS); linea(cx, top + 15, ex, ey - 1, P.ceiba); linea(cx, top + 17, ex, ey + 1, P.ceibaS); }
    for (let p = 0; p < 3; p++) for (let i = 0; i < 16; i++) { const u = i / 15 - 0.5, x = cx + u * cw * 2 * (1 - p * 0.18) + (h(i, p + k * 3, 728) - 0.5) * 5, y = top + u * u * 12 + p * -4 + (h(i, k, 729 + p) - 0.5) * 3, r = 5 + h(i, p, 730 + k) * 3.5;
      const T = p === 0 ? [P.s0, P.s1, P.s2] : p === 1 ? [P.s1, P.s2, P.s4] : [P.s2, P.s4, P.s5]; c_pqCopa(R, x, y, r, T, i + p * 30 + k * 100); }
    for (let i = 0; i < 9; i++) { const x = cx + (h(i, k, 731) - 0.5) * cw * 1.8, y = top + 4 + h(i, k, 732) * 6; pset(x, y, P.rojo); pset(x + 1, y, P.s5); pset(x, y + 1, P.s3); }
  }
  // la pirámide: nueve cuerpos de sillares con su talud, la cornisa, la cara de sombra, musgo y matas
  const cx = 160, hb = 10, base = 160, C6 = [P.c0, P.c1, P.c2, P.c3, P.c4, P.c5, P.c6];
  for (let i = 0; i < 9; i++) { const yb = base - i * hb, yt = yb - hb + 1, hw = 68 - i * 4;
    for (let y = yt; y <= yb; y++) { const tal = Math.round((y - yt) * 0.25), x0 = cx - hw + 2 - tal, x1 = cx + hw - 2 + tal, fila = Math.floor((y - yt) / 3), junta = (y - yt) % 3 === 0;
      for (let x = x0; x <= x1; x++) { const bl = Math.floor((x + fila * 5 + i * 3) / 8), jv = (x + fila * 5 + i * 3) % 8 === 0;
        let v = 4.4 - (x - x0) / (x1 - x0) * 1.6 + (h(bl, fila + i * 9, 732) - 0.5) * 1.1 + (h(x, y, 733) - 0.5) * 0.6;
        if (junta || jv) v -= 1.3; if (x > x1 - 4) v -= 1.4; if (y === yt) v = 5.6 - (x - x0) / (x1 - x0); if (y === yt + 1) v = 2.6;
        let c = c_pqTono(C6, v, x, y); const mz = h(x >> 2, y >> 1, 734 + i); if (mz < 0.16 && y > yt + 1) c = mz < 0.06 ? P.musgo : c_pqMez(c, P.musgo, 0.5); if (y > yt + 2 && h(x, 0, 735 + i) < 0.04 && y - yt < 3 + h(x, 1, 736) * 8) c = P.c1;
        pset(x, y, c); } }
    // las matas que crecen en la cornisa
    for (let k = 0; k < 4; k++) { const mx = cx + (h(i, k, 737) - 0.5) * hw * 1.8; if (Math.abs(mx - cx) < 22) continue; const r = 2 + h(i, k, 738) * 2.5; disco(mx + 0.5, yt - r * 0.5 + 0.5, r, P.s2); disco(mx - 0.5, yt - r * 0.6, r * 0.6, P.s4); pset(mx - 1, yt - r, P.s5); }
  }
  // la escalinata central: los peldaños (huella clara, tabica oscura), las alfardas y su sombra a la derecha
  for (let y = 70; y <= base; y++) { const pe = (y - 70) % 2 === 0; for (let x = 145; x <= 175; x++) pset(x, y, c_pqTono(C6, (pe ? 5.4 : 3.0) - (x - 145) / 30 * 0.9 + (h(x >> 2, y, 739) - 0.5) * 0.7 + (Math.abs(x - 158) < 5 && pe ? 0.5 : 0), x, y));
    for (const [a, b] of [[141, 144], [176, 179]]) for (let x = a; x <= b; x++) pset(x, y, c_pqTono(C6, (x === a ? 5.6 : x === b ? 2.2 : 4.2) + (h(x, y >> 1, 740) - 0.5) * 0.6, x, y));
    for (let x = 180; x <= 184; x++) pset(x, y, c_pqMez(R.pget(x, y), P.c0, 0.45)); }
  // el templo: la plataforma, el cuerpo con cinco puertas y pilares con estuco, el friso, el tejado en talud y la crestería
  { const q = 9;   // todo el templo, 9 px más abajo que su dibujo original
  rect(122, 58 + q, 198, 61 + q, P.c4); rect(122, 58 + q, 198, 58 + q, P.c6); rect(122, 61 + q, 198, 61 + q, P.c1);
  for (let y = 38 + q; y < 58 + q; y++) for (let x = 126; x <= 194; x++) pset(x, y, c_pqTono(C6, 3.9 - (x - 126) / 68 * 1.4 + (h(x >> 2, y >> 1, 741) - 0.5) * 0.9 - ((y - 38 - q) % 5 === 0 ? 0.9 : 0), x, y));
  for (let x = 190; x <= 194; x++) for (let y = 38 + q; y < 58 + q; y++) pset(x, y, c_pqMez(R.pget(x, y), P.c0, 0.35));
  for (const dx of [-24, -12, 0, 12, 24]) { const x0 = cx + dx - 3, x1 = cx + dx + 3; rect(x0, 44 + q, x1, 57 + q, P.hueco); rect(x0, 44 + q, x1, 44 + q, P.c1); rect(x0 + 1, 50 + q, x1, 57 + q, P.huecoL); rect(x0, 44 + q, x0, 57 + q, P.c1);
    for (let y = 46 + q; y < 57 + q; y += 4) pset(x0 + 2 + (y % 3), y, P.i3); }
  for (const dx of [-30, -18, -6, 6, 18, 30]) { const px = cx + dx;
    for (let y = 45 + q; y < 56 + q; y++) if (h(px, y, 742) < 0.55) pset(px + (y % 2), y, y < 49 + q ? P.estuco : P.estucoS); pset(px, 46 + q, P.c6); pset(px + 1, 47 + q, P.estuco); }
  for (let y = 36 + q; y < 38 + q; y++) rect(124, y, 196, y, y === 36 + q ? P.c6 : P.c2);
  poligono([[124, 36 + q], [196, 36 + q], [190, 28 + q], [130, 28 + q]], (x, y) => c_pqTono(C6, 3.3 + (36 + q - y) * 0.15 - (x - 130) / 60 * 0.9 + (h(x >> 1, y, 743) - 0.5) * 0.8 - ((x % 6) === 0 ? 0.8 : 0), x, y));
  rect(130, 28 + q, 190, 28 + q, P.c5); for (let x = 132; x < 190; x += 9) { rect(x, 30 + q, x + 3, 33 + q, P.estucoS); pset(x + 1, 31 + q, P.estuco); }
  // la crestería calada, con la punta derecha caída
  for (let y = 16 + q; y < 28 + q; y++) for (let x = 146; x <= 174; x++) { if (x > 166 && y < 16 + q + (x - 166) * 1.2) continue; const hu = (x - 146) % 5 > 1 && (y - 16 - q) % 5 > 1 && y < 26 + q; if (!hu) pset(x, y, c_pqTono(C6, 3.8 - (x - 146) / 28 + (h(x, y, 744) - 0.5) * 0.8, x, y)); }
  for (let k = 0; k < 6; k++) { const x = 146 + Math.round(h(k, 1, 745) * 28), y = 16 + q + Math.round(h(k, 2, 745) * 10); pset(x, y, P.s3); pset(x, y + 1, P.s4); } }
  // la selva baja de los lados, delante de las esquinas de la pirámide
  for (let i = 0; i < 18; i++) { const sg = i % 2 ? 1 : -1, x = cx + sg * (64 + (i >> 1) * 9 + h(i, 1, 746) * 6), y = 152 + h(i, 2, 746) * 6, r = 5 + h(i, 3, 746) * 4; if (x > 236 && x < 318) continue; c_pqCopa(R, x, y, r, [P.s1, P.s3, P.s5], i + 90); }
  // el claro: hierba con matas y el camino de tierra hasta la escalinata, con piedras
  for (let y = 156; y < 180; y++) for (let x = 0; x < 320; x++) {
    const cam = Math.abs(x - 160) < 16 + (y - 156) * 1.6 + Math.sin(y * 0.6) * 1.5;
    let c; if (cam) c = c_pqTono([P.t0, P.t1, P.t2, P.t3, P.t4], 2.6 + (h(x >> 1, y, 747) - 0.5) * 1.4 + (y - 156) * 0.02 - (Math.abs(x - 160) > 12 + (y - 156) * 1.6 ? 0.8 : 0), x, y);
    else { const br = h(x, y >> 1, 748), mata = Math.sin(x * 0.5 + h(x >> 3, 1, 749) * 6) > 0.6 && (y - 156) % 6 < 2; c = c_pqTono([P.h0, P.h1, P.h2, P.h3, P.h4], 2.2 + (br - 0.5) * 1.5 + (mata ? 1.2 : 0) + (y - 156) * 0.03, x, y); }
    pset(x, y, c); }
  for (let k = 0; k < 14; k++) { const x = 150 + Math.round((h(k, 1, 750) - 0.5) * 60), y = 162 + Math.round(h(k, 2, 750) * 16); if (Math.abs(x - 160) < 18 + (y - 156) * 1.4) { rect(x, y, x + 2, y + 1, P.c3); pset(x, y, P.c5); pset(x + 2, y + 1, P.c1); } }
  for (let k = 0; k < 40; k++) { const x = Math.round(h(k, 1, 751) * 320), y = 158 + Math.round(h(k, 2, 751) * 22); if (Math.abs(x - 160) > 22 + (y - 156) * 1.6) { linea(x, y, x - 1, y - 3, P.h3); linea(x + 1, y, x + 2, y - 2, P.h4); pset(x + 3, y - 1, k % 5 ? P.h2 : P.amarillo); } }
  // el campamento: la lona sobre dos palos con su sombra, las cajas, la mesa de tiestos, la carretilla, pala y cubo
  { const sh = (x, y) => pset(x, y, c_pqMez(R.pget(x, y), P.s0, 0.45)); for (let y = 150; y <= 163; y++) for (let x = 240 + (163 - y); x <= 316; x++) sh(x, y);
    for (const px of [246, 304]) { rect(px, 126, px + 1, 162, P.madS); pset(px, 126, P.madL); }
    poligono([[242, 126], [310, 126], [318, 146], [236, 146]], (x, y) => c_pqTono([P.lonaS, P.lona, P.lonaL], 2 - (y - 126) / 20 * 1.2 + (((x + (y >> 1)) % 7) === 0 ? -0.8 : 0) + (h(x >> 2, y, 752) - 0.5) * 0.5, x, y));
    linea(242, 126, 310, 126, P.lonaL); linea(236, 146, 318, 146, P.lonaS); for (const [a, b] of [[236, 146], [318, 146]]) linea(a, b, a + (a < 270 ? -4 : 2), 162, P.cuerda);
    for (const [bx, by, bw, bh] of [[250, 150, 14, 12], [252, 140, 11, 10], [266, 154, 10, 8]]) { rect(bx, by, bx + bw, by + bh, P.mad); rect(bx, by, bx + bw, by, P.madL); rect(bx + bw, by, bx + bw, by + bh, P.madS);
      for (let yy = by + 3; yy < by + bh; yy += 3) rect(bx + 1, yy, bx + bw - 1, yy, P.madS); rect(bx + 2, by + 2, bx + 4, by + 3, P.c0); }
    rect(280, 149, 302, 150, P.madL); rect(280, 151, 302, 151, P.madS); for (const lx of [282, 300]) rect(lx, 152, lx, 162, P.madS);
    for (let k = 0; k < 8; k++) { const x = 282 + k * 2.6, y = 147 + (k % 2); pset(x, y, k % 3 ? P.estuco : P.t3); pset(x + 1, y, P.estucoS); }
    rect(296, 144, 300, 148, P.c5); rect(296, 144, 300, 144, P.c6);
    // la carretilla y la pala, el cubo
    poligono([[288, 154], [306, 154], [303, 160], [290, 160]], P.metalS); linea(288, 154, 306, 154, P.metalL); disco(292, 161, 2, P.c0); pset(292, 161, P.metal); linea(304, 157, 314, 152, P.madS);
    linea(276, 162, 282, 140, P.madS); rect(281, 136, 284, 140, P.metal); rect(274, 156, 278, 162, P.metal); rect(274, 156, 278, 156, P.metalL); linea(274, 155, 278, 155, P.metalS);
    // el teodolito sobre su trípode
    linea(220, 162, 224, 146, P.madS); linea(228, 162, 224, 146, P.madS); linea(224, 162, 224, 146, P.mad); rect(221, 142, 227, 145, P.metalS); rect(222, 141, 226, 141, P.metalL); rect(227, 143, 229, 144, P.c0);
  }
}

const c_pqRampa = (x) => 150 + (x - 40) * 26 / 240;

// la y del peldaño bajo x (escalones de 2 px de alto): ahí se plantan los pies
const c_pqPisada = (x) => 150 + 2 * Math.max(-3, Math.min(12, Math.floor((x - 40) / (240 / 13))));

// el techo de la bóveda, que baja por tramos de 60 px
const c_pqTecho = (x) => 70 + Math.floor((x + 20) / 60) * 7;

function c_pqEscalera(R, t, o) {
  const P = c_pqP;
  R.copiar(c_pqFijo(R, 'pq-escalera', () => c_pqEscaleraFija(R)));
  // el haz del respiradero: un paralelogramo de luz tramada con el polvo que flota
  { const B = R.buf; for (let y = 98; y < 156; y++) { const d = (y - 98) * 0.85; for (let x = Math.round(116 + d); x <= Math.round(128 + d); x++) { if (y > c_pqPisada(x)) continue; const a = 0.32 * (1 - (y - 98) / 70) + 0.05 * Math.sin(t * 1.3 + y * 0.1); if (c_pqU(x, y) < a * 1.6) B[y * 320 + x] = c_pqAclara(B[y * 320 + x], a, P.luzF); } } }
  for (let k = 0; k < 10; k++) { const u = (h(k, 1, 760) + t * 0.03) % 1, x = Math.round(118 + u * 50 + Math.sin(t * 0.7 + k) * 3), y = Math.round(100 + u * 50 + Math.cos(t * 0.5 + k) * 2); if (y < c_pqPisada(x) && Math.sin(t * 1.9 + k * 2) > -0.3) R.pset(x, y, P.motaL); }
  // la lámpara de queroseno en el peldaño, que tiembla y alumbra su rincón
  { const lx = 232, ly = c_pqPisada(lx), fl = 0.5 + 0.08 * Math.sin(t * 9) + 0.05 * Math.sin(t * 23);
    c_pqLuz(R, lx, ly - 8, 30, fl, P.luzC, 0.9);
    R.rect(lx - 3, ly - 2, lx + 3, ly - 1, P.metalS); R.rect(lx - 2, ly - 9, lx + 2, ly - 3, hex('#e8d8a0')); R.rect(lx - 1, ly - 7, lx + 1, ly - 4, Math.sin(t * 9) > 0 ? P.fuegoL : P.fuego);
    R.rect(lx - 3, ly - 10, lx + 3, ly - 10, P.metalS); R.linea(lx - 2, ly - 11, lx, ly - 14, P.metalS); R.linea(lx + 2, ly - 11, lx, ly - 14, P.metalS); R.pset(lx - 2, ly - 8, P.luzF); }
  // la luz de la lámpara que llevan los personajes
  if (o.luz) c_pqLuz(R, o.luz[0], o.luz[1], 62, 0.75, P.luzC, 0.95);
  // las goteras: la gota se hincha en el techo, cae y salpica en el peldaño
  for (const [gx, fase] of [[96, 0], [204, 1.3], [252, 0.6]]) { const u = ((t + fase * 2.1) % 2.6) / 2.6, yc = c_pqTecho(gx) + 2, ys = c_pqPisada(gx);
    if (u < 0.5) { R.pset(gx, yc, P.gotaS); if (u > 0.3) R.pset(gx, yc + 1, P.gota); }
    else if (u > 0.92) { const r = (u - 0.92) * 60; R.pset(gx - Math.round(r), ys - 1, P.gota); R.pset(gx + Math.round(r), ys - 1, P.gota); R.pset(gx, ys - 1 - Math.round(r * 0.6), P.gotaS); } }
  // un murciélago colgado de la bóveda, que de vez en cuando estira las alas y se rasca
  { const bx = 196, by = c_pqTecho(bx) + 1, es = (t % 5) < 0.8, b = Math.round(Math.sin(t * 3) * 0.5);
    R.pset(bx, by, P.i0); R.rect(bx - 1, by + 1, bx + 1, by + 4 + b, P.i1); R.pset(bx, by + 5 + b, P.i1); R.pset(bx - 1, by + 4 + b, P.i3); R.pset(bx + 1, by + 4 + b, P.i3);
    if (es) { const a = Math.round(Math.sin(t * 14) * 1.5); R.linea(bx - 1, by + 2, bx - 5, by + 1 + a, P.i1); R.linea(bx - 5, by + 1 + a, bx - 4, by + 4, P.i1); R.linea(bx + 1, by + 2, bx + 5, by + 1 + a, P.i1); R.linea(bx + 5, by + 1 + a, bx + 4, by + 4, P.i1); } }
  // el resplandor tenue de la cripta por la rendija de la puerta
  { const a = 0.5 + 0.1 * Math.sin(t * 0.8); for (let y = 140; y < 175; y++) if (c_pqU(301, y) < a) R.pset(301 + (y % 3 === 0 ? 1 : 0), y, P.cr4); }
  return { suelo: 176, libre: [40, 280], rampa: [40, 150, 280, 176], pisada: c_pqPisada, techo: c_pqTecho, respiradero: [116, 92, 128, 98], lampara: [232, c_pqPisada(232) - 8], puertaCripta: [284, 118, 316, 176] };
}

function c_pqEscaleraFija(R) {
  const P = c_pqP, { pset, rect, linea, disco, poligono } = R, I = [P.i0, P.i1, P.i2, P.i3, P.i4, P.i5, P.i6, P.i7];
  // la luz: viene de arriba a la izquierda (la entrada) y se apaga hacia la derecha
  const luz = (x, y) => Math.max(0, 1.25 - x / 260) * 1.6 + (y < 100 ? 0 : 0);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const te = c_pqTecho(x), pi = c_pqPisada(x), l = luz(x, y);
    let v;
    if (y < te - 22) { // la masa de piedra de arriba: bloques grandes irregulares, apagados (la zona de Atom, muy calma)
      const bx = Math.floor((x + Math.floor(y / 14) * 11) / 22), by = Math.floor(y / 14), jt = (y % 14 === 0) || ((x + by * 11) % 22 === 0);
      v = 1.4 + (h(bx, by, 761) - 0.5) * 0.8 + (h(x >> 1, y >> 1, 762) - 0.5) * 0.5 - (jt ? 0.7 : 0) + l * 0.25; if (x > 262 && y < 50) v = 1.2 + (h(x >> 2, y >> 2, 763) - 0.5) * 0.3;
    } else if (y < te) { // la bóveda en saledizo: tres hiladas que vuelan hacia nosotros y la losa de cierre
      const fila = Math.floor((y - te + 22) / 7.4), dy = (y - te + 22) % 7.4;
      v = (dy < 1.2 ? 4.6 : dy > 6 ? 1.5 : 3.2 - fila * 0.2) + l * 0.9 + (h(Math.floor((x + fila * 9) / 18), fila, 764) - 0.5) * 0.8 + (h(x, y, 765) - 0.5) * 0.5;
      if ((x + fila * 9) % 18 === 0) v -= 1; if (x > 262 && y < 50) v = Math.min(v, 2);
    } else if (y <= pi) { // el muro del fondo: sillares en hiladas horizontales, húmedos abajo
      const fila = Math.floor(y / 6), jh = y % 6 === 0, jv = (x + fila * 7) % 15 === 0, bl = Math.floor((x + fila * 7) / 15);
      v = 3.6 + l * 1.3 + (h(bl, fila, 766) - 0.5) * 1.0 + (h(x, y, 767) - 0.5) * 0.6 - (jh || jv ? 1.4 : 0) - Math.max(0, (y - pi + 22) / 22) * 0.9;
      if (y - te < 2) v -= 1.2;   // la sombra bajo la bóveda
    } else { // la escalera en sección y la masa de debajo con su relleno de cascote
      const d = y - pi;
      if (d === 0) v = 5.6 + l; else if (d === 1) v = 4.2 + l * 0.6; else if (d < 4 && (x - 40) % (240 / 13) < 1.2) v = 1.6;
      else { const r = h(Math.floor(x / 5), Math.floor(y / 4), 768); v = 2.0 + (r - 0.5) * 1.2 + l * 0.3 - (d > 6 ? 0.4 : 0) - ((x + y * 3) % 5 === 0 ? 0.4 : 0); }
    }
    pset(x, y, c_pqTono(I, v, x, y));
  }
  // los peldaños: la huella con su canto de luz y la tabica en sombra, más gastados en el centro de la pisada
  for (let x = 0; x < 320; x++) { const pi = c_pqPisada(x), sx = (x - 40) % (240 / 13); pset(x, pi, sx < 1 && x > 40 ? P.i2 : h(x, 1, 769) < 0.3 ? P.i7 : P.i6); pset(x, pi + 1, P.i3); pset(x, pi + 2, P.i1); if (sx < 1.5 && x > 40) { pset(x, pi - 1, P.i1); pset(x, pi - 2, P.i2); } }
  // las eflorescencias blancas, los regueros de humedad y el musgo junto al respiradero
  for (let k = 0; k < 26; k++) { const x = Math.round(h(k, 1, 770) * 300 + 6), te = c_pqTecho(x), L = 6 + Math.round(h(k, 2, 770) * 22); for (let j = 0; j < L; j++) { const y = te + 1 + j; if (y >= c_pqPisada(x) - 1) break; pset(x, y, k % 3 ? c_pqMez(R.pget(x, y), P.i1, 0.5) : c_pqMez(R.pget(x, y), P.sal, 0.45)); } }
  for (let k = 0; k < 30; k++) { const x = Math.round(h(k, 1, 771) * 280 + 10), y = c_pqPisada(x) - 2 - Math.round(h(k, 2, 771) * 8); pset(x, y, c_pqMez(R.pget(x, y), P.sal, 0.5)); pset(x + 1, y, c_pqMez(R.pget(x + 1, y), P.sal, 0.3)); }
  for (let k = 0; k < 40; k++) { const a = h(k, 1, 772) * 6.28, r = 3 + h(k, 2, 772) * 12, x = Math.round(122 + Math.cos(a) * r * 1.4), y = Math.round(96 + Math.sin(a) * r * 0.7); if (y > c_pqTecho(x) && y < c_pqPisada(x)) pset(x, y, k % 3 ? P.musgo : P.musgoL); }
  // las estalactitas pequeñas bajo cada tramo del techo
  for (let k = 0; k < 18; k++) { const x = Math.round(h(k, 1, 773) * 300 + 8), y = c_pqTecho(x); const L = 1 + Math.round(h(k, 2, 773) * 3); for (let j = 0; j < L; j++) pset(x, y + j, j === L - 1 ? P.sal : P.i5); }
  // el respiradero: un hueco cuadrado con su derrame de luz
  rect(115, 91, 129, 99, P.i1); rect(117, 92, 127, 98, P.i6); rect(118, 93, 126, 97, P.luzF); rect(118, 93, 126, 93, hex('#ffffff')); rect(115, 99, 129, 99, P.i7);
  // el escombro: montones de cascote en los peldaños, cestos llenos, un pico apoyado, la cuerda que baja por el muro
  for (const [mx, n] of [[176, 9], [196, 6], [262, 7]]) { const by = c_pqPisada(mx); for (let k = 0; k < n; k++) { const x = mx + Math.round((h(k, mx, 774) - 0.5) * 12), y = by - Math.round(h(k, mx, 775) * 4); rect(x, y - 1, x + 2, y, k % 2 ? P.i5 : P.i4); pset(x, y - 1, P.i7); } }
  for (const bx of [70, 214]) { const by = c_pqPisada(bx); poligono([[bx - 5, by - 7], [bx + 5, by - 7], [bx + 4, by], [bx - 4, by]], (x, y) => ((x + y) % 2 ? P.palma : P.palmaS)); rect(bx - 5, by - 8, bx + 5, by - 8, P.palmaL); for (let i = -4; i <= 4; i += 2) pset(bx + i, by - 9, P.i5); }
  { const px = 148, py = c_pqPisada(px); linea(px, py - 1, px + 8, py - 22, P.mad); linea(px + 1, py - 1, px + 9, py - 22, P.madS); poligono([[px + 3, py - 22], [px + 15, py - 23], [px + 14, py - 21], [px + 9, py - 20]], P.metalS); linea(px + 4, py - 23, px + 14, py - 23, P.metalL); }
  { let px = 20, py = c_pqTecho(20) + 4; for (let x = 20; x < 290; x += 2) { const y = c_pqTecho(x) + 5 + Math.sin(x * 0.08) * 2; linea(px, py, x, y, P.cuerda); px = x; py = y; } for (let x = 30; x < 290; x += 48) { const y = c_pqTecho(x) + 4; rect(x, y, x + 1, y + 2, P.metalS); } }
  // la puerta de la cripta: el vano triangular con sus jambas de piedra labrada (con luz en el canto), la penumbra de
  // dentro con el canto tallado de la losa apenas visible, y la losa-puerta triangular girada sobre su eje, a la derecha
  { const x0 = 286, x1 = 312, xm = 299, yt = 122, yb = 177;
    poligono([[x0 - 6, yb], [xm, yt - 9], [x1 + 6, yb]], (x, y) => c_pqTono(I, 4.4 + (x < xm ? 0.6 : -0.4) + (h(x >> 1, y >> 1, 776) - 0.5) * 0.8 - ((y - yt) % 7 === 0 ? 1 : 0), x, y));
    linea(x0 - 6, yb, xm, yt - 9, P.i7); linea(x0 - 5, yb, xm, yt - 8, P.i6);
    poligono([[x0, yb], [xm, yt], [x1, yb]], (x, y) => c_pqTono([P.cr0, P.cr1, P.cr2, P.cr3, P.cr4], 0.8 + (y - yt) / 40 + (h(x, y, 777) - 0.5) * 0.4, x, y));
    linea(x0, yb, xm, yt, P.i3); linea(xm, yt, x1, yb, P.i1);
    // dentro: el canto de la losa sobre el sarcófago, con sus cartuchos, y la luz de la linterna que se cuela
    for (let x = 290; x <= 309; x++) { const yy = 160; if (Math.abs(x - xm) < (yy - yt) * 0.32) { pset(x, yy, P.cr6); pset(x, yy + 1, P.cr4); if (x % 4 === 0) { pset(x, yy + 3, P.cr5); pset(x + 1, yy + 3, P.cr5); } for (let y = yy + 2; y < yb; y++) if ((x + y) % 2 === 0) pset(x, y, P.cr2); } }
    poligono([[310, yb], [313, yt + 22], [318, yt + 30], [318, yb]], (x, y) => c_pqTono(I, 5.4 - (x - 310) * 0.2 + (h(x, y >> 1, 778) - 0.5) * 0.6, x, y)); linea(310, yb, 313, yt + 22, P.i7); linea(313, yt + 22, 318, yt + 30, P.i7); }
}

// el perfil de la cámara, alrededor del punto de fuga (160, 56): suelo, muros y las hiladas de la bóveda hasta la losa
// de cierre, en coordenadas del muro del fondo (bx a lo ancho, by hacia abajo)
const c_pqPERFIL = (() => { const p = [[-48, 36], [48, 36], [48, -4], [42, -4], [42, -12], [36, -12], [36, -20], [30, -20], [30, -28], [24, -28], [24, -34], [-24, -34], [-24, -28], [-30, -28], [-30, -20], [-36, -20], [-36, -12], [-42, -12], [-42, -4], [-48, -4]]; return p; })();

function c_pqCripta(R, t, o) {
  const P = c_pqP;
  R.copiar(c_pqFijo(R, 'pq-cripta', () => c_pqCriptaFija(R)));
  // las gotas de las estalactitas
  for (const [gx, gy, ys, fase] of [[96, 34, 150, 0], [236, 30, 146, 1.1], [182, 22, 104, 2.2]]) { const u = ((t + fase) % 3.1) / 3.1; if (u < 0.55) { R.pset(gx, gy, P.cr6); if (u > 0.35) R.pset(gx, gy + 1, P.gota); } else if (u < 0.95) { const yy = Math.round(lerp(gy + 1, ys, ((u - 0.55) / 0.4) ** 2)); R.pset(gx, yy, P.gota); R.pset(gx, yy - 1, P.gotaS); } else { R.pset(gx - 2, ys, P.gota); R.pset(gx + 2, ys, P.gota); } }
  // el haz de la linterna sobre la piedra (con su cono tenue desde la mano, si se sabe de dónde sale)
  const li = o.linterna ?? null;
  if (li && o.linternaDe) { const [ax, ay] = o.linternaDe, B = R.buf, L = Math.hypot(li[0] - ax, li[1] - ay); for (let i = 0; i < L; i++) { const u = i / L, cx = ax + (li[0] - ax) * u, cy = ay + (li[1] - ay) * u, r = 2 + u * 20; for (let j = -r; j <= r; j += 1) { const x = Math.round(cx - (li[1] - ay) / L * j), y = Math.round(cy + (li[0] - ax) / L * j); if (x >= 0 && x < 320 && y >= 0 && y < 180 && c_pqU(x, y) < 0.22 * (1 - Math.abs(j) / r)) B[y * 320 + x] = c_pqAclara(B[y * 320 + x], 0.25, P.luzF); } } }
  if (li) c_pqLuz(R, li[0], li[1], 34, 0.95, P.luzF, 0.75);
  // la gran losa sobre el sarcófago, vista desde arriba (con su propia luz)
  c_losa(R, 160, 110, t, { ancho: 88, persp: 0.34, fuga: 0.16, grosor: 4, ambiente: 0.62, foco: li ? [li[0], li[1], 40] : null, sueno: o.sueno, real: o.real });
  return { suelo: 162, libre: [16, 304], zonas: [[16, 100], [220, 304]], fuga: [160, 56], sarcofago: [104, 139, 216, 158], losa: [160, 110], losaCaja: [108, 84, 212, 139], muroFondo: [112, 52, 208, 92] };
}

function c_pqCriptaFija(R) {
  const P = c_pqP, { pset, rect, linea, disco, poligono } = R, CR = [P.cr0, P.cr1, P.cr2, P.cr3, P.cr4, P.cr5, P.cr6, P.cr7, P.cr8];
  const VX = 160, VY = 56, PF = c_pqPERFIL, n = PF.length;
  // los nueve señores: cuatro en cada muro (en la profundidad k0 … k0 + 0,32) y uno en el fondo
  const SENORES = [1.12, 1.45, 1.9, 2.5];
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const dx = x + 0.5 - VX, dy = y + 0.5 - VY;
    // qué lado del perfil corta el rayo desde el punto de fuga: da la superficie (s), su coordenada (u) y la profundidad k
    let best = null;
    for (let i = 0; i < n; i++) { const [ax, ay] = PF[i], [bx, by] = PF[(i + 1) % n], ex = bx - ax, ey = by - ay, den = dx * ey - dy * ex; if (Math.abs(den) < 1e-9) continue;
      const k = (ax * ey - ay * ex) / den, u = (ax * dy - ay * dx) / den; if (k > 0 && u >= 0 && u <= 1) { best = { i, k: 1 / k, u, px: ax + ex * u, py: ay + ey * u }; break; } }
    let v, c = null;
    if (!best || best.k < 1) { // el muro del fondo, con un señor en el centro y sus sillares
      const bx = dx, by = dy; const fila = Math.floor((by + 40) / 5), jt = (by + 40) % 5 < 0.9 || (bx + fila * 6 + 96) % 13 < 0.9;
      v = 3.2 + (h(Math.floor((bx + fila * 6 + 96) / 13), fila, 780) - 0.5) * 0.9 - (jt ? 1 : 0) + (h(x, y, 781) - 0.5) * 0.5;
      const s = c_pqSenor((bx + 10) / 20, (by + 1) / 27, 0.05, 0.04); if (s >= 0) { v = c_pqSenorNiv[s]; if (s === 4) c = c_pqTono([P.estucoS, P.estuco], 0.6 + (h(x, y, 782) - 0.5), x, y); }
    } else {
      const { i, k, px, py } = best, e0 = PF[i], e1 = PF[(i + 1) % n], horiz = e0[1] === e1[1];
      if (i === 0) { // el suelo de losas en perspectiva, más claro en el centro (la luz de la escalera)
        const fx = px / 12, fz = Math.log(k) * 6; const jt = Math.abs(fx - Math.round(fx)) < 0.06 * k || Math.abs(fz - Math.round(fz)) < 0.08;
        v = 2.6 + (h(Math.round(fx), Math.round(fz), 783) - 0.5) * 0.8 - (jt ? 0.9 : 0) + (1 - Math.abs(px) / 48) * 0.6 + (h(x, y, 784) - 0.5) * 0.6;
      } else if (horiz) { v = 1.4 + (h(x >> 1, y, 785) - 0.5) * 0.6; if (i === 10) v = 2.0 + ((Math.floor(Math.log(k) * 5) % 2) ? 0.3 : 0); }   // los vuelos de las hiladas y la losa de cierre, en sombra
      else { // los muros: sillares en hiladas que siguen la perspectiva, más oscuros arriba
        const fila = Math.floor((py + 40) / 5), z = Math.log(k) * 7, jt = ((py + 40) % 5) < 0.6 || Math.abs(z + fila * 0.5 - Math.round(z + fila * 0.5)) < 0.07;
        v = 3.4 - Math.max(0, -py) / 40 * 1.2 + (h(Math.round(z + fila * 0.5), fila, 786) - 0.5) * 0.9 - (jt ? 1.1 : 0) + (h(x, y, 787) - 0.5) * 0.5 + (px > 0 ? -0.3 : 0.2);
        if (i === 1 || i === n - 1) for (let q = 0; q < 4; q++) { const k0 = SENORES[q], kw = 0.26 * k0; if (k >= k0 && k < k0 + kw) { const s = c_pqSenor(px > 0 ? 1 - (k - k0) / kw : (k - k0) / kw, (py - 1) / 30, 0.06, 0.035); if (s >= 0) { v = c_pqSenorNiv[s] - (px > 0 ? 0.4 : 0); if (s === 4) c = c_pqTono([P.estucoS, P.estuco], 0.5 + (h(x, y, 788) - 0.5), x, y); } } }
      }
      v -= Math.max(0, k - 2.4) * 0.15;
    }
    if (x > 268 && y < 50) v = Math.min(v, 1.6) + (h(x >> 2, y >> 2, 789) - 0.5) * 0.2;   // la zona de Atom, tranquila
    pset(x, y, c ?? c_pqTono(CR, v, x, y));
  }
  // dos vigas de piedra que cruzan la bóveda (más cerca, más grandes)
  for (const k of [1.55, 2.35]) { const y0 = Math.round(VY - 12 * k), y1 = Math.round(VY - 6 * k), x0 = Math.round(VX - 42 * k), x1 = Math.round(VX + 42 * k);
    for (let y = y0; y <= y1; y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { if (x > 268 && y < 50) continue; pset(x, y, c_pqTono(CR, (y === y1 ? 1.2 : y === y0 ? 4.4 : 3.2) + (h(x >> 2, y, 790) - 0.5) * 0.8 - (x - VX) / (42 * k) * 0.4, x, y)); } }
  // estalactitas y coladas de calcita que bajan de las vigas y la bóveda
  for (const [sx, sy, L] of [[96, 26, 8], [101, 28, 4], [236, 24, 6], [182, 18, 4], [64, 18, 6], [128, 30, 3], [206, 30, 5]]) { for (let j = 0; j < L; j++) { const w2 = Math.max(0, Math.round((L - j) / 4)); rect(sx - w2, sy + j, sx + w2, sy + j, j > L - 2 ? P.cr8 : P.cr6); } pset(sx - 1, sy, P.cr7); }
  // el sarcófago: el gran bloque con su frente tallado (bandas y cartuchos) y su sombra en el suelo
  { const x0 = 104, x1 = 216, y0 = 139, y1 = 158;
    for (let y = y1 + 1; y <= y1 + 4; y++) for (let x = x0 - 4; x <= x1 + 6; x++) pset(x, y, c_pqMez(R.pget(x, y), P.cr0, 0.55));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { let v = 3.8 - (y - y0) / 19 * 0.9 + (h(x >> 1, y >> 1, 791) - 0.5) * 0.8 - (x - x0) / (x1 - x0) * 0.5; if (y === y0) v = 5.2; if (y === y0 + 4 || y === y1 - 3) v = 1.8; if (x === x0) v += 1; if (x === x1) v -= 1.2; pset(x, y, c_pqTono(CR, v, x, y)); }
    for (let k = 0; k < 7; k++) { const cx = x0 + 10 + k * 15.3, cy = 150; rect(cx - 4, cy - 4, cx + 4, cy + 3, P.cr5); rect(cx - 3, cy - 5, cx + 3, cy - 5, P.cr6); rect(cx - 4, cy + 4, cx + 4, cy + 4, P.cr2); const tg = k % 3; if (tg === 0) { pset(cx - 2, cy, P.cr2); pset(cx, cy, P.cr2); pset(cx + 2, cy, P.cr2); } else if (tg === 1) { pset(cx, cy - 2, P.cr2); pset(cx - 2, cy, P.cr2); pset(cx + 2, cy, P.cr2); pset(cx, cy + 2, P.cr2); pset(cx, cy, P.cr6); } else { rect(cx - 2, cy + 1, cx + 2, cy + 1, P.cr2); pset(cx - 1, cy - 2, P.cr2); pset(cx + 1, cy - 2, P.cr2); } }
    // las patas de piedra (los soportes del bloque) que asoman a los lados
    for (const lx of [x0 - 6, x1 + 2]) { rect(lx, y0 + 6, lx + 4, y1, P.cr3); rect(lx, y0 + 6, lx + 4, y0 + 6, P.cr5); } }
  // las vasijas de ofrenda en el suelo, junto al sarcófago
  for (const [vx, vy, c] of [[90, 158, 0], [228, 160, 1], [238, 156, 2]]) { const col = [hex('#7a4a32'), hex('#8a5a3a'), hex('#6a3e2a')][c]; disco(vx, vy - 3, 3.5, col); rect(vx - 2, vy - 8, vx + 2, vy - 6, col); rect(vx - 3, vy - 8, vx + 3, vy - 8, hex('#a8784a')); pset(vx - 2, vy - 4, hex('#b88a5a')); rect(vx - 3, vy, vx + 3, vy, P.cr1); for (let i = -2; i <= 2; i += 2) pset(vx + i, vy - 3, hex('#4a2a1a')); }
}

// un señor de la noche en relieve de estuco, en un panel rebajado, en coordenadas del panel (u 0–1 a lo ancho, v 0–1
// de arriba abajo; du, dv: un píxel en esas unidades, para el contorno): −1 fuera, 0 fondo del panel, 1 cuerpo,
// 2 contorno inciso, 3 luz, 4 resto de rojo, 5 marco del panel. De perfil hacia la derecha: el tocado de plumas que cae
// hacia atrás, la cabeza, el torso con el collar, el faldellín, las piernas y los pies, y el brazo que sostiene el cetro
const c_pqSenorNiv = [2.2, 5.4, 1.2, 6.8, 0, 4.4];

function c_pqSenorEs(u, v) {
  const toc = Math.hypot((u - 0.36) / 0.26, (v - 0.13) / 0.1) < 1 || (v > 0.1 && v < 0.34 && u > 0.14 && u < 0.3 && (u - 0.14) * 1.8 > v - 0.12);
  const cab = Math.hypot((u - 0.54) / 0.12, (v - 0.25) / 0.075) < 1 || (u > 0.62 && u < 0.68 && v > 0.24 && v < 0.29);
  const tor = v >= 0.32 && v < 0.6 && u > 0.38 - (v - 0.32) * 0.1 && u < 0.66 - (v - 0.32) * 0.15, fal = v >= 0.58 && v < 0.7 && u > 0.33 && u < 0.69;
  const pie = (v >= 0.7 && v < 0.94 && (Math.abs(u - 0.43) < 0.05 || Math.abs(u - 0.59) < 0.05)) || (v >= 0.94 && v < 0.98 && ((u > 0.38 && u < 0.52) || (u > 0.54 && u < 0.68)));
  const bra = v > 0.4 && v < 0.45 && u > 0.6 && u < 0.84, cet = Math.abs(u - 0.86) < 0.025 && v > 0.16 && v < 0.98, cetP = Math.hypot((u - 0.86) / 0.06, (v - 0.15) / 0.04) < 1;
  return toc ? (v < 0.09 || u < 0.2 ? 4 : 3) : cab ? 3 : tor ? 1 : fal ? 3 : pie || bra || cet || cetP ? 1 : 0;
}

function c_pqSenor(u, v, du = 0.05, dv = 0.04) {
  if (u < 0 || u > 1 || v < 0 || v > 1) return -1;
  if (u < 0.05 || u > 0.95 || v < 0.03 || v > 0.985) return 5;
  const s = c_pqSenorEs(u, v); if (!s) return (c_pqSenorEs(u - du, v) || c_pqSenorEs(u, v - dv)) ? 1 : 0;   // la sombra que arroja el relieve
  if (!c_pqSenorEs(u + du, v) || !c_pqSenorEs(u, v + dv) || !c_pqSenorEs(u - du, v) || !c_pqSenorEs(u, v - dv)) return 2;
  if (s === 1 && Math.abs(v - 0.36) < 0.015) return 4;   // el collar de jade… en rojo de estuco
  return s;
}

// por dónde pasea el haz de la linterna sobre la losa cuando la escena no lo fija
const c_pqHazCerca = (t, o) => (o.lado ? [156 + Math.sin(t * 0.45) * 70, 94 + Math.sin(t * 0.7) * 28] : [160 + Math.sin(t * 0.5) * 26, 97 + Math.sin(t * 0.33) * 50]);

function c_pqLosaCerca(R, t, o) {
  const P = c_pqP, lado = !!o.lado;
  // el fondo: el suelo de losas de la cripta y, alrededor de la losa, la cara de arriba del gran bloque del sarcófago
  // (piedra más clara, con su banda de cartuchos tallados y su canto); casi negro arriba (la zona de Atom tranquila)
  R.copiar(c_pqFijo(R, 'pq-losaCerca' + (lado ? '-lado' : ''), () => {
    const [bx0, by0, bx1, by1] = lado ? [22, 14, 290, 178] : [88, 4, 232, 182], CRr = [P.cr0, P.cr1, P.cr2, P.cr3, P.cr4, P.cr5, P.cr6];
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
      const dentro = x >= bx0 && x <= bx1 && y >= by0 && y <= by1; let v;
      if (dentro) { const bd = Math.min(x - bx0, bx1 - x, y - by0, by1 - y), banda = bd > 3 && bd < 13; v = 3.2 + (h(x >> 1, y >> 1, 792) - 0.5) * 0.8 + (h(x, y, 793) - 0.5) * 0.4 - (bd < 2 ? 0.8 : 0) + (bd === 0 ? 1.6 : 0);
        if (banda) { const q = ((x - bx0) + (y - by0)) % 16, enC = q > 2 && q < 14 && bd > 4 && bd < 12; v = enC ? 4.0 + (((x * 3 + y * 5) % 9 === 0) ? -2 : 0) : 2.5; }
        v -= Math.max(0, (y - by0) < 30 ? (30 - (y - by0)) / 30 : 0) * 1.4; }
      else { const fx = Math.floor((x + (Math.floor(y / 22) % 2) * 20) / 40), jt = y % 22 === 0 || (x + (Math.floor(y / 22) % 2) * 20) % 40 === 0; v = 1.6 + (h(fx, Math.floor(y / 22), 794) - 0.5) * 0.6 - (jt ? 0.8 : 0) + (h(x, y, 795) - 0.5) * 0.4; }
      if (x > 268 && y < 50) v = Math.min(v, 1) + (h(x >> 2, y >> 2, 796) - 0.5) * 0.2;
      R.pset(x, y, c_pqTono(CRr, v, x, y)); }
    for (const [vx, vy] of lado ? [[10, 120], [304, 150], [12, 160]] : [[40, 150], [62, 164], [270, 140], [290, 166]]) { const col = hex('#5a3a2a'); R.disco(vx, vy - 4, 5, col); R.rect(vx - 3, vy - 11, vx + 3, vy - 8, col); R.rect(vx - 4, vy - 11, vx + 4, vy - 11, hex('#7a5a3a')); R.pset(vx - 3, vy - 6, hex('#8a6a48')); R.rect(vx - 5, vy + 1, vx + 5, vy + 1, P.cr0); }
  }));
  const li = o.linterna === null ? null : (o.linterna ?? c_pqHazCerca(t, o));
  const [cx, cy, w] = lado ? [156, 94, o.ancho ?? 140] : [160, 100, o.ancho ?? 92];
  // la sombra que la losa arroja sobre el canto
  { const hw = (lado ? w * 0.85 : w / 2) + 3, hh = (lado ? w / 2 : w * 0.85) + 3; for (let y = Math.round(cy - hh + 4); y <= Math.round(cy + hh + 4); y++) for (let x = Math.round(cx - hw + 4); x <= Math.round(cx + hw + 4); x++) if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, P.cr0); }
  if (li) c_pqLuz(R, li[0], li[1], 50, 0.4, P.luzF, 0.8);
  const r = c_losa(R, cx, cy, t, { ancho: w, lado, sueno: o.sueno, real: o.real, ambiente: li ? 0.55 : 0.92, foco: li ? [li[0], li[1], lado ? 62 : 52] : null });
  return { suelo: 180, libre: [20, 300], losa: [cx, cy], losaCaja: r.caja, linterna: li, M: r.M };
}

function c_pqTaller(R, t, o) {
  const P = c_pqP;
  R.copiar(c_pqFijo(R, 'pq-taller', () => c_pqTallerFijo(R)));
  // las estrellas que titilan (fuera de la zona de Atom y de la barra del año, que quedan con las suyas tenues)
  for (let k = 0; k < 40; k++) { const x = Math.round(h(k, 1, 794) * 319), y = Math.round(h(k, 2, 794) * 38); if (y > 39) continue; const tw = Math.sin(t * (1.3 + h(k, 3, 794) * 2) + k); if (tw > 0.2) R.pset(x, y, c_pqCalma(x, y) ? P.n4 : tw > 0.8 ? P.est : P.n4); }
  // las antorchas de la pirámide lejana, y las luciérnagas de la selva
  for (const [ax, ay] of [[214, 84], [232, 70]]) R.pset(ax, ay - (Math.sin(t * 7 + ax) > 0 ? 1 : 0), Math.sin(t * 9 + ay) > -0.3 ? P.fuegoL : P.fuego);
  for (let k = 0; k < 14; k++) { const x = Math.round(h(k, 1, 795) * 320 + Math.sin(t * 0.5 + k) * 6), y = Math.round(70 + h(k, 2, 795) * 50 + Math.cos(t * 0.4 + k * 2) * 4); if ((x < 30 || x > 270 || y < 66) && Math.sin(t * 2.2 + k * 1.7) > 0.5) { R.pset(x, y, P.luci); if (Math.sin(t * 2.2 + k * 1.7) > 0.9) R.pset(x, y - 1, c_pqMez(P.luci, P.n2, 0.5)); } }
  // las dos antorchas de los postes y su luz que tiembla
  for (const [ax, ay, n] of [[40, 92, 0], [256, 92, 1]]) { c_pqLuz(R, ax, ay + 20, 64 + Math.sin(t * 8 + n) * 3, 0.42 + 0.06 * Math.sin(t * 11 + n * 2), P.luzC, 0.8); c_pqAntorcha(R, ax, ay, t, n); }
  // la losa a medio tallar sobre los troncos
  const tal = o.tallado ?? 0.55;
  c_losa(R, 160, 128, t, { ancho: 74, persp: 0.4, fuga: 0.14, grosor: 5, tallado: tal, ambiente: 0.82, foco: [150, 132, 70], sueno: o.sueno, real: o.real });
  for (const lx of [124, 196]) { R.disco(lx, 154, 4.5, P.paloS); R.disco(lx, 154, 3.5, P.palo); for (let a = 0; a < 6.28; a += 1.4) R.pset(lx + Math.cos(a) * 2, 154 + Math.sin(a) * 2, P.paloL); R.pset(lx, 154, P.paloS); }
  // el aprendiz pequeño que barre al fondo, con su escoba y el polvo
  { const u = Math.sin(t * 0.35), x = Math.round(84 + u * 22), y = 116, b = Math.round(Math.sin(t * 6) * 2), dir = Math.cos(t * 0.35) > 0 ? 1 : -1;
    R.rect(x - 1, y - 7, x + 1, y - 3, hex('#e8e0c8')); R.rect(x - 1, y - 2, x + 1, y, P.piel); R.pset(x - 1, y, P.paloS); R.pset(x + 1, y, P.paloS); R.disco(x, y - 9, 1.6, P.piel); R.rect(x - 1, y - 11, x + 1, y - 11, P.n0);
    R.linea(x + dir, y - 6, x + dir * 4 + b, y, P.palmaS); R.linea(x + dir * 3 + b, y, x + dir * 6 + b, y, P.palmaL); if (Math.sin(t * 6) > 0.5) { R.pset(x + dir * 7 + b, y - 1, P.suelTL); R.pset(x + dir * 8 + b, y - 2, P.suelTL); } }
  return { suelo: 160, libre: [16, 300], zonas: [[16, 100], [218, 300]], losa: [160, 128], losaCaja: [118, 108, 202, 152], antorchas: [[40, 92], [256, 92], [298, 104]], banco: [56, 104, 134], pigmentos: [[64, 130], [76, 130], [88, 130]], luna: [64, 30] };
}

function c_pqTallerFijo(R) {
  const P = c_pqP, { pset, rect, linea, disco, poligono } = R, N = [P.n0, P.n1, P.n2, P.n3, P.n4];
  // el cielo de noche, tramado, con estrellas fijas tenues y la luna con su halo
  for (let y = 0; y < 100; y++) for (let x = 0; x < 320; x++) pset(x, y, c_pqTono(N, 0.6 + y / 100 * 2.6 + (h(x >> 3, y >> 2, 796) - 0.5) * 0.3, x, y));
  for (let k = 0; k < 70; k++) { const x = Math.round(h(k, 1, 797) * 319), y = Math.round(h(k, 2, 797) ** 1.3 * 70); if (!c_pqCalma(x, y)) pset(x, y, k % 4 ? P.n4 : P.est); }
  { const [lx, ly, lr] = [64, 30, 6]; for (let y = ly - 14; y <= ly + 14; y++) for (let x = lx - 14; x <= lx + 14; x++) { const d = Math.hypot(x - lx, y - ly); if (d > lr && d < 14 && c_pqU(x, y) < (14 - d) / 16) pset(x, y, P.n4); }
    disco(lx, ly, lr, P.luna); disco(lx + 2, ly + 1, 1.5, P.lunaS); disco(lx - 2, ly - 2, 1, P.lunaS); pset(lx + 1, ly - 3, P.lunaS); }
  // a lo lejos, la pirámide en obras con su andamio, recortada contra el cielo, y la selva oscura
  for (let i = 0; i < 7; i++) { const yb = 114 - i * 7, hw = 44 - i * 5; for (let y = yb - 6; y <= yb; y++) for (let x = 214 - hw; x <= 214 + hw; x++) pset(x, y, c_pqTono([P.n2, P.n3, P.n4, hex('#3a4870')], (y === yb - 6 ? 3.2 : 1.9) - (x - 214 + hw) / (2 * hw) * 1.2 + (h(x >> 1, y, 797) - 0.5) * 0.5, x, y)); }
  for (let y = 64; y <= 114; y += 2) rect(210, y, 218, y, hex('#46547a'));
  for (const x of [198, 205, 223, 230]) linea(x, 58, x, 72, hex('#4a3e30')); for (const y of [60, 66]) linea(196, y, 232, y, hex('#4a3e30')); linea(198, 58, 230, 72, hex('#3a3026'));
  for (const [bx, by] of [[200, 56], [212, 54], [222, 56]]) { rect(bx, by, bx + 6, by + 3, hex('#3a4668')); rect(bx, by, bx + 6, by, hex('#5a6a90')); }
  for (let x = 0; x < 320; x++) { const top = Math.round(96 + 6 * Math.sin(x * 0.05) + 4 * Math.sin(x * 0.17 + 1) - Math.abs(Math.sin(x * 0.31)) * 4); for (let y = top; y < 126; y++) if (!(x > 186 && x < 258 && y < 112 && top > 100)) pset(x, y, c_pqTono([P.n0, P.n1, hex('#0e1a1a'), hex('#14261e')], 2.4 - (y - top) * 0.06 + (h(x >> 1, y >> 1, 798) - 0.5) * 0.8, x, y)); }
  // el suelo de tierra apisonada con lascas de piedra y la luz cálida en el centro
  for (let y = 112; y < 180; y++) for (let x = 0; x < 320; x++) { const l = Math.max(0, 1 - Math.hypot((x - 160) / 170, (y - 140) / 60)); pset(x, y, c_pqTono([P.n1, P.suelTS, P.suelT, P.suelTL], 0.8 + l * 2.2 + (h(x >> 1, y, 799) - 0.5) * 0.7 + ((x * 3 + y * 7) % 23 === 0 ? 0.6 : 0), x, y)); }
  for (let k = 0; k < 70; k++) { const x = Math.round(100 + (h(k, 1, 800) - 0.5) * 180), y = Math.round(146 + h(k, 2, 800) * 30); pset(x, y, k % 3 ? P.c5 : P.c3); if (k % 4 === 0) pset(x + 1, y, P.c2); }
  // los tableros tallados apoyados al fondo
  for (const [bx, bw] of [[146, 18], [168, 14], [186, 16]]) { poligono([[bx, 116], [bx + bw, 116], [bx + bw + 2, 92], [bx + 2, 92]], (x, y) => c_pqTono([P.c1, P.c2, P.c3, P.c4], 2 + (h(x, y, 801) - 0.5) * 0.8 - (x - bx) / bw * 0.6, x, y)); for (let y = 96; y < 114; y += 6) for (let x = bx + 4; x < bx + bw - 2; x += 5) { rect(x, y, x + 2, y + 3, P.c4); pset(x + 1, y + 1, P.c1); } }
  // el techo de palma por dentro: las varas, la palma tramada y el borde deshilachado
  for (let y = 36; y < 64; y++) for (let x = 0; x < 320; x++) { const borde = 58 + Math.round(Math.sin(x * 0.7) * 2 + h(x, 1, 802) * 3); if (y > borde) continue; if (x > 268 && y < 48) { pset(x, y, P.n1); continue; }
    const fibra = ((x + y * 2) % 4 === 0) || ((x * 3 - y) % 7 === 0), v = 1.8 + (y - 36) / 28 * 0.8 + (h(x >> 1, y, 803) - 0.5) * 0.8 - (fibra ? 0.8 : 0); pset(x, y, c_pqTono([hex('#2a2010'), P.palmaS, P.palma, P.palmaL], v, x, y)); }
  for (const vy of [42, 52]) linea(0, vy, 268, vy, P.paloS);
  // los postes de la palapa, con sus ataduras
  for (const px of [30, 250]) { rect(px, 50, px + 6, 160, P.palo); rect(px + 4, 50, px + 6, 160, P.paloS); rect(px, 50, px, 160, P.paloL); for (let y = 54; y < 160; y += 4) pset(px + 2 + ((y * 5) % 3), y, P.paloS); for (const yy of [60, 61, 110, 111]) rect(px - 1, yy, px + 7, yy, P.cuerda); }
  // el banco de los pigmentos: cuencos rojo, azul y verde, el pincel, los cinceles y los mazos
  { rect(56, 132, 112, 134, P.paloL); rect(56, 135, 112, 135, P.paloS); for (const lx of [58, 108]) rect(lx, 136, lx + 2, 160, P.palo);
    for (const [bx, c] of [[64, hex('#c8402a')], [76, hex('#2a6ac8')], [88, hex('#3aa86a')]]) { disco(bx, 131, 4, P.c2); rect(bx - 4, 127, bx + 4, 128, P.c4); rect(bx - 3, 128, bx + 3, 128, c); pset(bx - 2, 128, c_pqMez(c, hex('#ffffff'), 0.4)); }
    linea(96, 130, 106, 126, P.paloL); pset(106, 126, P.c6); for (const [cx2, cy2] of [[60, 147], [70, 149]]) { linea(cx2, cy2, cx2 + 8, cy2 - 1, P.c1); pset(cx2 + 8, cy2 - 1, P.c5); }
    rect(80, 144, 86, 148, P.paloS); rect(80, 144, 86, 144, P.paloL); linea(86, 146, 96, 150, P.palo); }
  // el petate bajo el banco y los bloques de caliza en bruto que esperan, apilados
  { for (let y = 156; y < 166; y++) for (let x = 46 + (y - 156); x < 124 + (y - 156); x++) pset(x, y, ((x + y) % 4 < 2) !== ((x - y) % 6 < 3) ? P.palmaL : P.palma); rect(46, 155, 124, 155, P.palmaS);
    for (const [bx, by, bw, bh] of [[196, 142, 18, 10], [200, 133, 14, 9], [232, 146, 12, 8]]) { for (let y = by; y <= by + bh; y++) for (let x = bx; x <= bx + bw; x++) pset(x, y, c_pqTono([P.c1, P.c2, P.c3, P.c4, P.c5], (y === by ? 4.2 : 3 - (x - bx) / bw) + (h(x, y, 810) - 0.5) * 0.9, x, y)); rect(bx + bw, by + 1, bx + bw, by + bh, P.c1); } }
  // el cesto y el cántaro de agua a la derecha (y nada más a la derecha: ahí trabaja el escultor)
  { poligono([[222, 148], [236, 148], [234, 160], [224, 160]], (x, y) => ((x + y) % 2 ? P.palma : P.palmaS)); rect(221, 147, 237, 147, P.palmaL);
    disco(246, 153, 6, hex('#8a5a3a')); rect(243, 144, 249, 147, hex('#8a5a3a')); rect(242, 144, 250, 144, hex('#a8784a')); pset(243, 151, hex('#b88a5a')); for (let x = 241; x <= 251; x += 2) pset(x, 154, hex('#5a3420')); }
}

function c_pqTallerCerca(R, t, o) {
  const P = c_pqP;
  R.copiar(c_pqFijo(R, 'pq-tallerCerca', () => {
    // el suelo de tierra visto desde arriba, el tronco de debajo, el poste y la noche al fondo arriba
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const l = Math.max(0, 1 - Math.hypot((x - 130) / 220, (y - 110) / 120));
      R.pset(x, y, y < 22 ? c_pqTono([P.n0, P.n1, P.n2], 0.5 + y / 22 * 1.6 + (h(x >> 2, y >> 1, 804) - 0.5) * 0.4, x, y) : c_pqTono([P.n1, P.suelTS, P.suelT, P.suelTL], 0.6 + l * 2.6 + (h(x >> 1, y, 805) - 0.5) * 0.7, x, y)); }
    for (let x = 0; x < 320; x++) { const b = 22 + Math.round(Math.sin(x * 0.4) + h(x, 2, 806) * 2); for (let y = 18; y <= b; y++) if (!(x > 268)) R.pset(x, y, (x + y) % 3 ? P.palmaS : hex('#2a2010')); }
    for (let k = 0; k < 90; k++) { const x = Math.round(h(k, 1, 807) * 320), y = Math.round(30 + h(k, 2, 807) * 150); R.pset(x, y, k % 3 ? P.c5 : P.c3); if (k % 3 === 0) R.pset(x + 1, y, P.c2); }
    for (const [ly, lr] of [[40, 6], [168, 7]]) { for (let y = ly - lr; y <= ly + lr; y++) for (let x = 40; x < 290; x++) { const d = Math.abs(y - ly) / lr; R.pset(x, y, c_pqTono([P.paloS, P.palo, P.paloL], 2.2 - d * 2 + (h(x >> 2, y, 808) - 0.5) * 0.8 - ((x * 7) % 19 === 0 ? 1 : 0), x, y)); } R.disco(290, ly, lr, P.paloL); R.disco(290, ly, lr - 2, P.palo); }
    R.rect(8, 0, 18, 179, P.palo); R.rect(15, 0, 18, 179, P.paloS); R.rect(8, 0, 9, 179, P.paloL); for (const yy of [70, 71, 72]) R.rect(7, yy, 19, yy, P.cuerda);
    // el cuenco de almagre y el pincel, y un cuenco de agua, en el suelo a la derecha
    R.disco(286, 120, 8, P.c2); R.disco(286, 119, 7, P.c4); R.disco(286, 119, 5, hex('#b03a24')); R.disco(284, 117, 1.5, hex('#e07050')); R.linea(270, 132, 290, 112, P.paloL); R.linea(270, 133, 290, 113, P.paloS); R.rect(289, 110, 292, 113, P.c6);
    R.disco(290, 150, 7, P.c2); R.disco(290, 149, 6, hex('#2a3a4a')); R.pset(288, 147, hex('#8aa8c8'));
    // un cesto con cinceles y mazos de recambio, y el montón de lascas barridas, abajo a la izquierda
    R.poligono([[30, 140], [58, 140], [54, 164], [34, 164]], (x, y) => (((x + y) % 4 < 2) !== ((x - y) % 6 < 3) ? P.palmaL : P.palma)); R.rect(29, 139, 59, 140, P.palmaS); R.rect(34, 164, 54, 165, P.n1);
    for (const [a, b, c] of [[36, 138, 1], [42, 136, 0], [48, 137, 1], [53, 135, 0]]) { R.linea(a, b + 4, a + 2, b - 6, c ? P.c4 : P.paloL); R.pset(a + 2, b - 7, c ? P.c6 : P.palo); }
    for (let k = 0; k < 40; k++) { const a = h(k, 1, 812) * 3.14, r = h(k, 2, 812) * 14, x = Math.round(62 + Math.cos(a) * r * 1.4), y = Math.round(172 - Math.sin(a) * r * 0.6); R.pset(x, y, k % 3 ? P.c5 : P.c3); if (k % 4 === 0) R.pset(x + 1, y, P.c1); }
  }));
  // la antorcha y su luz que tiembla
  c_pqLuz(R, 24, 80, 120, 0.3 + 0.05 * Math.sin(t * 9), P.luzC, 0.9); c_pqAntorcha(R, 24, 58, t, 4);
  // la losa a medio tallar, vista desde arriba
  const tal = o.tallado ?? 0.6, r = c_losa(R, 160, 104, t, { ancho: 150, persp: 0.5, fuga: 0.1, grosor: 6, tallado: tal, ambiente: 0.86, foco: [120, 110, 120], sueno: o.sueno, real: o.real });
  // el cincel y el mazo sobre la piedra, en el frente del tallado
  const [fx, fy] = r.M(62, Math.max(30, r.frente + 4));
  if (o.cincel !== false) {
    // el cincel de piedra (pedernal) con su filo claro, y el mazo de madera de mango largo, con sus sombras
    R.poligono([[fx + 1, fy + 3], [fx + 26, fy - 5], [fx + 27, fy - 1], [fx + 2, fy + 6]], P.c0);
    R.poligono([[fx, fy], [fx + 25, fy - 8], [fx + 26, fy - 4], [fx + 1, fy + 3]], (X, Y) => c_pqTono([P.c1, P.c2, P.c4, P.c5, P.c6], 3 - (Y - fy + (X - fx) * 0.32) * 0.5 + (h(X, Y, 811) - 0.5) * 0.8, X, Y)); R.linea(fx, fy, fx, fy + 3, P.c6); R.linea(fx + 1, fy, fx + 24, fy - 8, P.c6);
    const mx = fx + 34, my = fy + 12; R.rect(mx + 1, my + 2, mx + 13, my + 11, P.c0); R.linea(mx + 13, my + 8, mx + 40, my + 16, P.c0);
    R.rect(mx, my, mx + 12, my + 9, P.palo); R.rect(mx, my, mx + 12, my + 1, P.paloL); R.rect(mx + 10, my, mx + 12, my + 9, P.paloS); R.rect(mx, my + 9, mx + 12, my + 9, P.paloS); for (let y = my + 3; y < my + 8; y += 2) R.linea(mx + 2, y, mx + 8, y, P.paloS);
    for (const d of [0, 1, 2]) R.linea(mx + 12, my + 4 + d, mx + 38, my + 12 + d, d === 0 ? P.paloL : d === 1 ? P.palo : P.paloS); }
  for (let k = 0; k < 8; k++) { const x = Math.round(fx - 10 + h(k, 1, 809) * 40), y = Math.round(fy + 2 + h(k, 2, 809) * 6); R.pset(x, y, P.c6); }
  return { suelo: 176, libre: [20, 300], losa: [160, 104], losaCaja: r.caja, frente: [fx, fy], antorcha: [24, 58], M: r.M };
}

// las rampas de la losa: la caliza de la sombra a la luz (diez tonos), las llamas, el metal del «fuselaje», el jade, el
// verde quetzal, el estuco rojo y el azul del halo de sueño
const c_losaLZ = ['#141210', '#24211c', '#3a372e', '#55524a', '#706c60', '#8c887a', '#a8a492', '#c4c0ac', '#dcd8c4', '#f0ecd8'].map(hex);

const c_losaFL = ['#8a1a10', '#d0401a', '#ff7a22', '#ffb43a', '#ffe88a'].map(hex);

const c_losaMT = ['#4a5a72', '#7a8ca6', '#a8bad0', '#d4e2f0', '#f4f8fc'].map(hex);

const c_losaJA = ['#0e4a32', '#1a6a4a', '#2a8a5a', '#3aa87a', '#7ad8a8', '#c0f0d4'].map(hex);

const c_losaQU = ['#0e4a2a', '#1a7a4a', '#2aa05a', '#5ac87a', '#a8e8a0', '#e0f8c8'].map(hex);

const c_losaER = ['#5a1e14', '#8a3428', '#b04a36', '#d0684e', '#ec9a7a', '#f8c8a8'].map(hex);

const c_losaSU = ['#2a3ab8', '#6a8aff', '#d0e0ff'].map(hex);

// las formas de la losa en sus coordenadas (U 0–100, V 0–170), una sola vez: polígonos con su parte (l), las líneas
// incisas y los puntos
let c_losaF = null;

function c_losaFormas() {
  if (c_losaF) return c_losaF;
  const formas = [], lineas = [], puntos = [];
  const circ = (U, V, r, n = 14) => Array.from({ length: n }, (_, i) => [U + Math.cos(i / n * 6.2832) * r, V + Math.sin(i / n * 6.2832) * r]);
  const cap = (U0, V0, U1, V1, r) => { const a = Math.atan2(V1 - V0, U1 - U0), p = []; for (let i = 0; i <= 6; i++) { const b = a - 1.5708 + i / 6 * 3.1416; p.push([U1 + Math.cos(b) * r, V1 + Math.sin(b) * r]); } for (let i = 0; i <= 6; i++) { const b = a + 1.5708 + i / 6 * 3.1416; p.push([U0 + Math.cos(b) * r, V0 + Math.sin(b) * r]); } return p; };
  const add = (p, l) => formas.push({ p, l, v: p.reduce((s, q) => s + q[1], 0) / p.length });
  // el marco: cartuchos de glifos redondeados (octógonos) con puntos, aros, barras y volutas dentro
  const cart = (U, V, k) => { const r = 3.7, c = 1.3; add([[U - r + c, V - r], [U + r - c, V - r], [U + r, V - r + c], [U + r, V + r - c], [U + r - c, V + r], [U - r + c, V + r], [U - r, V + r - c], [U - r, V - r + c]], 'glifo');
    const tipo = k % 5; if (tipo === 0) puntos.push([U - 1.8, V], [U, V], [U + 1.8, V]); else if (tipo === 1) { puntos.push([U, V]); for (let i = 0; i < 8; i++) puntos.push([U + Math.cos(i * 0.785) * 2.2, V + Math.sin(i * 0.785) * 2.2]); }
    else if (tipo === 2) { lineas.push([U - 2.2, V + 1, U + 2.2, V + 1]); puntos.push([U - 1.2, V - 1.4], [U + 1.2, V - 1.4]); } else if (tipo === 3) { for (let i = 0; i < 6; i++) puntos.push([U - 1.5 + Math.cos(i * 1.05) * 1.6, V + Math.sin(i * 1.05) * 1.6]); puntos.push([U + 1.8, V + 1.6]); }
    else { puntos.push([U - 1.4, V - 1.4], [U + 1.4, V - 1.4], [U - 1.4, V + 1.4], [U + 1.4, V + 1.4]); } };
  let k = 0;
  for (let U = 9; U <= 91; U += 10.25) { cart(U, 4.6, k++); cart(U, 165.4, k++); }
  for (let V = 17; V <= 153; V += 11.4) { cart(4.6, V, k++); cart(95.4, V, k++); }
  // el árbol del mundo: el tronco con su raíz, los brazos en cruz, la serpiente bicéfala y sus cabezas, las cuentas
  add(cap(50, 112, 50, 36, 4.7), 'arbol'); add(cap(44, 113, 56, 113, 2.6), 'arbol');
  add(cap(18, 54, 82, 54, 3.3), 'arbol');
  for (const sg of [-1, 1]) { const ex = 50 + sg * 35; add(cap(50 + sg * 32, 54, ex, 47.5, 2.7), 'arbol'); add(circ(ex, 46, 4.3), 'arbol');
    add(cap(ex + sg * 2, 43.5, ex + sg * 6.5, 40.5, 1.4), 'arbol'); add(cap(ex + sg * 2, 48.5, ex + sg * 6.5, 50.5, 1.4), 'arbol'); puntos.push([ex + sg * 0.5, 45]);
    for (const du of [24, 31]) add(circ(50 + sg * du, 61, 1.5, 8), 'arbol'); }
  for (let U = 22; U <= 78; U += 3.2) add(circ(U, 49.3 + Math.sin(U * 0.45) * 1.3, 1.7, 8), 'arbol');
  add(cap(42, 33.5, 58, 33.5, 2.3), 'arbol'); add(circ(50, 30, 2.6, 10), 'arbol');
  lineas.push([45.6, 98, 54.4, 98], [45.6, 88, 54.4, 88], [45.8, 66, 54.2, 66], [46, 42, 54, 42]);
  for (let i = 0; i < 10; i++) puntos.push([50 + Math.cos(i * 0.63) * 2.6, 77 + Math.sin(i * 0.63) * 2.6]); puntos.push([50, 77]);
  // el ave sagrada en la copa: el cuerpo, el ala, la cabeza con su cresta y su pico, la cola larga
  add(cap(45, 24, 31, 35, 1.8), 'ave'); add(cap(46.5, 25.5, 35, 40, 1.5), 'ave');
  add(circ(50, 21, 6.4), 'ave'); add(circ(51.5, 24.5, 3.4, 10), 'pecho'); add([[47, 18], [37, 6.5], [34.5, 11], [36.5, 16], [44, 24]], 'ave');
  add(circ(58.5, 13, 4.3, 12), 'ave'); add(cap(57, 9.5, 52.5, 3.8, 1.4), 'ave'); add(cap(55, 10, 50, 6.5, 1.1), 'ave'); add([[61.5, 10.5], [67.5, 13], [66, 17.5], [61.5, 15.5]], 'ave');
  puntos.push([59.5, 12.2]); lineas.push([40, 11, 44.5, 19.5], [37.5, 12.5, 42, 20.5], [35.5, 32, 43, 26], [38, 37, 45, 28], [62, 13.4, 66.5, 14.6]);
  // las fauces del inframundo: la U con su boca, los dientes, los ojos, las cejas y los hocicos enroscados
  { const p = []; for (let i = 0; i <= 16; i++) { const a = i / 16 * 3.1416; p.push([50 + Math.cos(a) * 38.5, 139 + Math.sin(a) * 20.5]); } for (let i = 16; i >= 0; i--) { const a = i / 16 * 3.1416; p.push([50 + Math.cos(a) * 26, 137.5 + Math.sin(a) * 11]); } add(p, 'fauces'); }
  for (const U of [31, 37.5, 44, 50, 56, 62.5, 69]) { const vi = 137.5 + 11 * Math.sqrt(Math.max(0, 1 - ((U - 50) / 26) ** 2)); add([[U - 1.8, vi + 0.5], [U + 1.8, vi + 0.5], [U, vi - 3.6]], 'fauces'); }
  for (const sg of [-1, 1]) { add(cap(50 + sg * 36, 140, 50 + sg * 40, 126, 3.3), 'fauces'); add(cap(50 + sg * 40, 126, 50 + sg * 33, 120.5, 2.6), 'fauces'); add(circ(50 + sg * 33, 121.5, 1.8, 8), 'fauces');
    add(circ(50 + sg * 27, 147.5, 3.4, 12), 'fauces'); puntos.push([50 + sg * 27, 147.5]); lineas.push([50 + sg * 22, 143, 50 + sg * 31, 142.5], [50 + sg * 14, 150, 50 + sg * 20, 156]); }
  // Pakal reclinado: el tronco del cuerpo, la falda y el cinturón, las piernas, los brazos, la cabeza y el tocado
  add(cap(57, 128, 41, 113, 5.1), 'pakal'); add(cap(52, 128.5, 61, 131, 2.5), 'pakal');
  add(cap(57, 128, 70, 117, 3.8), 'pakal'); add(cap(70, 117, 76, 131, 3.2), 'pakal'); add(cap(76, 131.5, 81.5, 133, 1.9), 'pakal');
  add(cap(41, 118, 45, 127, 2), 'pakal'); add(cap(45, 127, 52, 127, 1.8), 'pakal');
  add(cap(44, 114.5, 51, 121, 2.3), 'pakal'); add(cap(51, 121, 55, 112, 2), 'pakal'); add(circ(55.5, 110.5, 2.2, 10), 'pakal');
  add(circ(35, 107, 5.3), 'pakal'); add(cap(31, 103, 24, 97, 2.3), 'casco'); add(cap(24, 97, 17.5, 101, 1.9), 'casco'); add(cap(29, 101.5, 22, 104, 1.6), 'casco');
  puntos.push([37.5, 106], [39.5, 115.5], [42.5, 114.5], [45.5, 113.5], [72, 118]); lineas.push([33, 110.5, 36.5, 111], [53, 126.5, 59, 129], [24, 98, 21, 102]);
  // las volutas y las cuentas de los huecos
  for (const [U, V, r] of [[17, 84, 3.6], [83, 86, 3.6], [21, 24, 3.2], [79, 27, 3.2], [86, 106, 3.4], [15, 113, 3], [16, 68, 2.6], [84, 68, 2.6]]) { add(circ(U, V, r), 'adorno'); for (let i = 0; i < 10; i++) puntos.push([U + Math.cos(i * 0.63) * r * 0.55, V + Math.sin(i * 0.63) * r * 0.55]); }
  for (const sg of [-1, 1]) for (const [du, dv] of [[22, 70], [25, 73], [28, 70], [30, 96], [33, 92], [36, 96]]) add(circ(50 + sg * du, dv, 1.35, 8), 'adorno');
  add(cap(66, 94, 74, 90, 1.4), 'adorno'); add(cap(74, 90, 77, 96, 1.2), 'adorno'); add(cap(26, 128, 20, 124, 1.3), 'adorno'); add(cap(64, 106, 70, 102, 1.2), 'adorno');
  return (c_losaF = { formas, lineas, puntos });
}
