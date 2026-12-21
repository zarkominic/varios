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
//   'orilla' (por omisión): BABILONIA HACIA EL 593 A. C., a media mañana: la orilla del río Quebar (un canal ancho) con
//     juncos y cañas que se mecen, palmeras datileras, casas de adobe de los desterrados con tejados planos, un huerto,
//     una barca de juncos, cabras, el cielo del norte (a la izquierda). o.vision 0–1: DEL NORTE LLEGA UNA NUBE DE FUEGO
//     (ámbar, con relámpagos) y dentro, cuatro seres con alas (siluetas de luz, sin caras detalladas) y RUEDAS QUE
//     BRILLAN, UNA DENTRO DE OTRA, con ojos en el borde (puntos que destellan), que se mueven sin girar; o.trono 0–1:
//     encima, una bóveda de cristal, un trono azul de zafiro y una figura de luz con un arco iris alrededor. Todo fuera
//     de la zona de Atom. El viento dobla los juncos cuando llega la visión. Cámara 'general': la orilla (suelo 160) con la
//     visión arriba en el centro (x 100–240, y 16–100). Cámara 'cerca': desde detrás de Ezequiel, contrapicado: los
//     juncos en primer plano y la visión llenando el cielo; suelo 172.
//   'nasa': UN DESPACHO DE INGENIERÍA DE LOS SETENTA en el Marshall de la NASA: tableros de dibujo, planos colgados
//     (cohetes, sin letras), una maqueta de cohete, lámparas de brazo, un ventanal con un cohete de exposición fuera,
//     archivadores, una taza de café humeante. o.plano 0–1: en el tablero, la nave de Ezequiel se va dibujando (un cuerpo
//     redondo con hélices en lo alto y cuatro patas de aterrizaje). Cámara 'general': suelo 158. Cámara 'cerca': el
//     tablero de dibujo con el plano de la nave de frente; suelo 176.
export function quebar(R, t, o = {}) { return esqueleto(R, t, V_QUEBAR, o, 'orilla'); }
const V_QUEBAR = { orilla: { general: { col: ['#e8c890', '#4a7a8a'], geo: { suelo: 160 } }, cerca: { col: ['#ffb050', '#8a9a4a'], geo: { suelo: 172 } } },
  nasa: { general: { col: ['#c8c4b4', '#7a8a9a'], geo: { suelo: 158 } }, cerca: { col: ['#e8ecf0', '#7a8a9a'], geo: { suelo: 176 } } } };
export function quebarDelante(R, t, o = {}) {}

// ── C · Palenque ────────────────────────────────────────────────────────────────────────────────────────────────
// palenque(R, t, o): o.encuadre:
//   'templo' (por omisión): EL TEMPLO DE LAS INSCRIPCIONES EN LA SELVA, 1952, de día: la pirámide escalonada de caliza
//     gris con su escalinata central y el templo arriba con sus pilares y su crestería, restos de estuco rojo, la selva
//     espesa alrededor con ceibas, lianas, niebla baja, guacamayos y monos aulladores; el campamento de la excavación
//     (una lona, cajas, una carretilla). La pirámide en el centro (x 100–220). Cámara 'general': suelo 166. Cámara
//     'cerca': LA ESCALERA ESCONDIDA POR DENTRO: un pasillo abovedado maya (bóveda en saledizo) que baja en escalones
//     húmedos, con la luz de una lámpara que viene de arriba; suelo inclinado (devuelve la rampa: de x 40, y 150 a x 280,
//     y 176).
//   'cripta': LA CRIPTA DE PAKAL: la cámara abovedada en penumbra, con relieves de estuco de nueve figuras en las
//     paredes, y en el centro el sarcófago con LA GRAN LOSA TALLADA (c_losa) vista desde arriba en perspectiva; la luz de
//     una linterna (o.linterna: [x, y] del haz, o null) que barre la piedra. Cámara 'general': la cámara (suelo 162).
//     Cámara 'cerca': LA LOSA DE CERCA llenando el cuadro (c_losa a escala grande); o.lado (true: girada 90°, como la
//     miró von Däniken); o.sueno 0–1: las formas se leen como un cohete con su piloto y llamas (borde de sueño); o.real
//     0–1: se ilumina la lectura verdadera (el árbol del mundo, el ave en la copa, las fauces). Suelo 180.
//   'taller': EL TALLER DE UN ESCULTOR MAYA, siglo VII, de noche: antorchas, la losa a medio tallar sobre troncos,
//     cinceles de piedra, cuencos de pigmento, un aprendiz que barre; fuera, la selva oscura con luciérnagas. Cámara
//     'general': suelo 160. Cámara 'cerca': la losa y el cincel de cerca; suelo 176.
export function palenque(R, t, o = {}) { return esqueleto(R, t, V_PALENQUE, o, 'templo'); }
const V_PALENQUE = { templo: { general: { col: ['#7ab8a8', '#2a6a3a'], geo: { suelo: 166 } }, cerca: { col: ['#1a1612', '#b8b4a4'], geo: { suelo: 176, rampa: [40, 150, 280, 176] } } },
  cripta: { general: { col: ['#1a1612', '#7a786c'], geo: { suelo: 162 } }, cerca: { col: ['#1a1612', '#b8b4a4'], geo: { suelo: 180 } } },
  taller: { general: { col: ['#1a1410', '#ffb050'], geo: { suelo: 160 } }, cerca: { col: ['#2a1a10', '#b8b4a4'], geo: { suelo: 176 } } } };
export function palenqueDelante(R, t, o = {}) {}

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
// c_losa(R, x, y, t, o): LA LOSA DE PAKAL, dibujada de verdad (fiel a la iconografía, simplificada al pixel): Pakal
// reclinado, vestido de joven dios del maíz, sobre las fauces abiertas del inframundo, el árbol del mundo en cruz que
// sube con la serpiente bicéfala en sus brazos y el ave sagrada en la copa, el marco con cartuchos de glifos (formas
// redondeadas con puntos, nunca letras). o.lado (girada 90°), o.sueno 0–1 (la lectura de cohete con borde de sueño:
// las fauces se tiñen de llama, el árbol de fuselaje), o.real 0–1 (se iluminan el árbol, el ave y las fauces). o.ancho
// (px; por omisión 60). x, y: el centro.
export function c_losa(R, x, y, t, o = {}) { const w = o.ancho ?? 60; R.rect(x - w / 2, y - w * 0.85, x + w / 2, y + w * 0.85, C.calizaM); }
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
