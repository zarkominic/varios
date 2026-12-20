// Fontanería y decorados del episodio 57 (La Atlántida: los misterios de la isla que se hundió en una noche), con el canon
// del 43 (relato hablado, ATOM EN ESCENA con atom-personaje.js y PAUSAS «fíjate» en el estudio del 43), al nivel de
// episodios/ESTANDAR.md: el detalle de siempre. Reutiliza, tal cual y con su cabecera, el estudio de las pausas del 43
// (hm-comun.js: estudio, estudioDelante, c_relojArena, c_lupa) y añade los decorados de la tabla del guion:
//   A la ciudad de los anillos, el primer plano (ciudad); B la Atenas de Platón y el templo egipcio (atenas); C el fondo
//   del mar de Gela (gela); D el gabinete de Kircher (kircher); E Uppsala (uppsala); F Bimini (bimini: el mar, el fondo con
//   la «carretera» y el cuarto de Cayce); G el Triángulo (triangulo); H el Ojo del Sahara (sahara); I Santorini y Akrotiri
//   (santorini); los objetos (c_pecera con la maqueta de la ciudad, el hilo visual; c_lingote, c_mapaKircher, c_cristal)
//   y los de los gags (c_gagAF); J las pausas (el estudio del 43).
// LA LEYENDA SE PINTA COMO LEYENDA: la ciudad de los anillos y los cristales llevan un borde de sueño (un viñeteado
// dorado o una bruma) que los separa de lo real (Gela, Bimini, el Sahara, Akrotiri). NADA MORBOSO: el hundimiento y la
// erupción, siempre DE LEJOS (la ola, la columna de ceniza), sin nadie en el agua ni bajo la ceniza; en Akrotiri, calles
// vacías. SIN LETRAS Y SIN NÚMEROS EN PANTALLA salvo el año de la barra (regla del usuario, 17/12/2026): los papiros, los
// rollos, los libros y el mapa de Kircher van con trazos, ondas y dibujos, nunca texto; NINGÚN TRAZO QUE SE LEA COMO
// LETRA (en el 55 hubo 11 fallos así): los adornos, en grecas simétricas, rombos y puntos. El mapa de Kircher, con el sur
// arriba, sin nombres.
// FALLO 9 (apoyo, profundidad y escala): todo lo que está en el suelo apoya en él con su sombra; lo que está más cerca va
// más abajo y es más grande. ESCALA: una puerta, 1,3 chibis; una columna griega, unos dos chibis; un barco antiguo,
// cuatro o cinco chibis de largo.
// Personajes: ELENCO_AF (atomo/plato/kits/pixel-chibi.js) por su clave en ELENCO_CHIBI (o T.AF).
// CADA ENCUADRE TRAE DOS CÁMARAS, 'general' y 'cerca' (algunos, otra que dice su cabecera), y LA 'cerca' ES OTRA
// COMPOSICIÓN DESDE EL PRINCIPIO, no un zoom de la general. Lo que va delante de los personajes, en <x>Delante, que la
// escena llama DESPUÉS de los actores. La barra del año (x 20–170, y 0–14; las cifras bajan hasta y ≈ 20 bajo x 20–45) y
// la zona de Atom (x 278–318, y 4–44) quedan tranquilas: ni columnas con capitel, ni mástiles, ni el sol, ni el volcán
// ahí.
// Esqueletos del 20/12/2026: la primera versión de verdad la hace hacer-video-borrador.
//
//   import * as T from '/atomo/plato/escenas/af-comun.js';
//   const { E, R, M } = await T.preparar('af-gancho');
//   T.rodar(E, R, [[0, (t) => T.ciudad(R, t, { encuadre: 'anillos' })]], { año: -360 });
import { escena } from '/atomo/plato/escena.js';
import { crearRoma } from '/atomo/plato/kits/pixel-roma.js';
import * as CHIBI from '/atomo/plato/kits/pixel-chibi.js';
import { hex } from '/atomo/plato/kits/pixel-retro.js';
import { C as COV, rodar as rodarOv, primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, motas, fugaz, halcon } from '/atomo/plato/escenas/ov-comun.js';
import * as AT from '/atomo/plato/escenas/atom-personaje.js';

const { conChibi, ELENCO_CHIBI, tela } = CHIBI;
// el reparto por su nombre (ELENCO_CHIBI lo pisan las uniones posteriores: lo aprendido en el 43); por el espacio de
// nombres, para que este archivo cargue también mientras ELENCO_AF no está escrito en pixel-chibi.js
export const AF = CHIBI.ELENCO_AF ?? {};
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
    // la Atlántida de la leyenda: el mármol, el bronce, el estaño, el oricalco rojizo, la plata y el oro del templo, el
    // agua de los canales, la tierra de los anillos
    marmol: '#ece6d8', marmolS: '#b8ae9a', bronce: '#b07a3a', bronceL: '#e0a85a', estano: '#a8acb4', oricalco: '#d8603a',
    oricalcoL: '#ffb070', plata: '#d8dce4', oro: '#e8b830', oroL: '#fff0a0', canal: '#2a6aa8', canalS: '#1a4a7a', canalL: '#7ab8e8',
    // la Grecia y el Egipto antiguos: el olivo, la piedra caliza, la terracota, el papiro, el lino, el azul egipcio
    olivo: '#6a7a3a', olivoS: '#3e4a22', caliza: '#d8c8a0', terracota: '#b8603a', papiro: '#e8d8a8', lino: '#f0ece0', azulEg: '#2a6a9a',
    // el siglo XVII: el nogal, el pergamino, el latón, el ladrillo sueco, la hierba nórdica
    nogal: '#5a3a22', pergamino: '#e8d8b0', laton: '#c8a040', ladrilloS: '#9a4a32', hierbaN: '#5a8a4a',
    // el Caribe y el mar: el turquesa, la arena blanca, la roca de playa, el agua profunda
    turquesa: '#3ac8c8', turquesaS: '#1a8a9a', arenaB: '#f0e8c8', rocaPlaya: '#b8aa8a', rocaPlayaS: '#8a7e64', abismo: '#0a2a4a',
    // el Sahara: la arena, la roca de los anillos (cuarcita oscura y capas claras); Santorini: la ceniza, la toba, el cal
    arenaS: '#e8b878', arenaSS: '#c08a50', cuarcita: '#5a3a2a', ceniza: '#c8c0b0', cenizaS: '#8a8478', toba: '#d8b890', cal: '#f4f0e8',
    // el fuego y la ola
    fuego: '#ff7a2a', fuegoL: '#ffd070', ola: '#1a5a8a', olaL: '#c8e8f8',
  }),
};

export async function preparar(id) {
  const E = await escena(id, 'ep57');
  const R = conChibi(await crearRoma(document.getElementById('lienzo')));
  // la barra del año: la Antigüedad (de −1700 a 0, el templo), los sabios de los siglos XVII y XVIII (1600–1800, el
  // compás), los misterios del siglo XX (1900–2000, la ola) y hoy (2000–2027, el satélite)
  Object.assign(R.ICONOS, {
    templo: ['...#...', '..###..', '#######', '.#.#.#.', '.#.#.#.', '.#.#.#.', '#######'],
    compas: ['...#...', '..#.#..', '..#.#..', '.#...#.', '.#...#.', '#.....#', '#.....#'],
    ola: ['.......', '..###..', '.#...#.', '#..##.#', '..#..#.', '.#....#', '#######'],
    satelite: ['#.....#', '##...##', '.#.#.#.', '..###..', '.#.#.#.', '##...##', '#.....#'],
  });
  R.tramosTiempo([[-1700, 0, R.PALA.ORO ?? R.PALA.ROJO, 'templo'], [1600, 1800, R.PALA.ROJO, 'compas'], [1900, 2000, R.PALA.AZUL ?? R.PALA.ROJO, 'ola'], [2000, 2027, R.PALA.TURQUESA ?? R.PALA.AZUL ?? R.PALA.ROJO, 'satelite']]);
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

// ── A · La ciudad de los anillos (el primer plano) ────────────────────────────────────────────────────────────
// ciudad(R, t, o): LA ATLÁNTIDA DE PLATÓN, la leyenda. o.hora 'atardecer' (por omisión: el cielo naranja y violeta, el
// sol bajo a la izquierda) o 'noche' (luna, estrellas, antorchas y el brillo del templo). o.ola 0–1: en el horizonte se
// levanta UNA OLA ENORME que avanza hacia la ciudad (con 1, la cubre: DE LEJOS, sin gente). o.borde (por omisión true): el
// viñeteado dorado de leyenda. o.encuadre:
//   'anillos' (por omisión): Cámara 'general': LA CIUDAD DESDE LO ALTO, en perspectiva: tres anillos de agua azul y dos
//     de tierra verde con casas blancas, puentes de piedra que los cruzan y un canal recto hasta el mar, barcos con velas
//     en los canales, las tres murallas (bronce, estaño y la última, la de la colina central, de oricalco con su brillo
//     rojo que destella) y en el centro el TEMPLO DE POSEIDÓN, de plata y oro, con su resplandor; el mar abierto alrededor
//     y montañas al fondo. El centro del templo en x 160 (fuera de la zona de Atom). Cámara 'cerca': A RAS DEL CANAL, desde
//     un barco: un puente con su túnel delante, las murallas de bronce y de oricalco que destellan, y el templo arriba, al
//     fondo; suelo y 166 (la cubierta del barco) para chibis.
//   'templo': EL INTERIOR DEL TEMPLO de Poseidón: columnas, muros de oricalco rojizo con luz de antorchas, la estatua de
//     Poseidón en un carro (una silueta grande de bronce dorado, sin cara detallada), un altar y el recinto de los toros.
//     Cámara 'general': el recinto con sitio para los diez reyes y un toro (suelo 156). Cámara 'cerca': el altar y la
//     columna con la inscripción (trazos, nunca letras), con la luz de la antorcha; suelo 168.
export function ciudad(R, t, o = {}) { const r = esqueleto(R, t, V_CIUDAD, o, 'anillos'); if (r.encuadre === 'anillos') r.templo = r.camara === 'cerca' ? [200, 60] : [160, 96]; return r; }
const V_CIUDAD = { anillos: { general: { col: ['#e8885a', '#2a6aa8'], geo: { suelo: 180, libre: [20, 300] } }, cerca: { col: ['#e8a06a', '#1a4a7a'], geo: { suelo: 166, libre: [20, 300] } } },
  templo: { general: { col: ['#5a2a1a', '#d8603a'], geo: { suelo: 156, libre: [20, 300] } }, cerca: { col: ['#3a1a12', '#d8603a'], geo: { suelo: 168, libre: [20, 300] } } } };
export function ciudadDelante(R, t, o = {}) {}

// ── B · La Atenas de Platón y el templo egipcio ──────────────────────────────────────────────────────────────
// atenas(R, t, o): o.encuadre:
//   'academia' (por omisión): UN PATIO DE LA ACADEMIA, hacia el 360 a. C., a media tarde: olivos con su sombra
//     moteada, un pórtico de columnas dóricas, un banco de piedra, una mesa baja con rollos de papiro, tinteros y cálamos,
//     un busto, cigarras en las ramas; al fondo, la Acrópolis con el Partenón sobre su roca, lejos. Cámara 'general': el
//     patio, el banco en x 120–200 (suelo 156) para Platón sentado. Cámara 'cerca': POR ENCIMA DEL HOMBRO de Platón: el
//     rollo que escribe en primer plano (con trazos y un dibujo de anillos, sin letras), la pluma y el tintero; suelo 176.
//   'egipto': UN TEMPLO EGIPCIO de Sais: columnas papiriformes pintadas, relieves de figuras de perfil (sin jeroglíficos
//     legibles: figuras y formas), la luz que entra por arriba, un estanque, un rollo extendido en una mesa. Cámara
//     'general': la sala con dos sacerdotes y Solón (suelo 156). Cámara 'cerca': el rollo con el mapa de anillos y las
//     manos (T.mano) que lo señalan; suelo 170.
export function atenas(R, t, o = {}) { return esqueleto(R, t, V_ATENAS, o, 'academia'); }
const V_ATENAS = { academia: { general: { col: ['#9ac8e8', '#d8c8a0'], geo: { suelo: 156, libre: [20, 300] } }, cerca: { col: ['#c8b890', '#e8d8a8'], geo: { suelo: 176, libre: [20, 300] } } },
  egipto: { general: { col: ['#c89a5a', '#e8d0a0'], geo: { suelo: 156, libre: [20, 300] } }, cerca: { col: ['#a8783a', '#e8d8a8'], geo: { suelo: 170, libre: [20, 300] } } } };
export function atenasDelante(R, t, o = {}) {}

// ── C · El fondo del mar de Gela ─────────────────────────────────────────────────────────────────────────────
// gela(R, t, o): FRENTE A GELA, SICILIA, 2015, BAJO EL AGUA: el fondo de arena con ondas, praderas de posidonia que se
// mecen, rocas con erizos y estrellas de mar, los restos de madera de un barco antiguo (cuadernas medio enterradas, un
// ancla de piedra, ánforas rotas), y LINGOTES alargados de metal rojizo dorado en la arena (c_lingote), que brillan
// cuando les da la luz; rayos de sol que bajan desde la superficie ondulante, burbujas, peces (castañuelas, sargos) que
// pasan. o.lingotes 0–1: cuánto se han destapado. o.encuadre 'fondo' (el único). Cámara 'general': el pecio en el centro
// y sitio para dos buzos (suelo 160: los buzos «flotan» un poco por encima, con su sombra en la arena). Cámara 'cerca':
// los lingotes de cerca en la arena, una mano con guante que aparta la arena; suelo 172.
export function gela(R, t, o = {}) { return esqueleto(R, t, V_GELA, o, 'fondo'); }
const V_GELA = { fondo: { general: { col: ['#1a6a8a', '#c8b888'], geo: { suelo: 160, libre: [20, 300] } }, cerca: { col: ['#1a5a7a', '#d8c898'], geo: { suelo: 172, libre: [20, 300] } } } };
export function gelaDelante(R, t, o = {}) {}
// c_lingote(R, x, y, t, o): UN LINGOTE de la aleación rojiza y dorada, alargado y con los bordes redondeados, con su
// brillo; o.escala (1 = 14 px de largo); o.ang (inclinación); o.arena 0–1 (medio enterrado).
export function c_lingote(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 7 * s, y - 2 * s, x + 7 * s, y, C.oricalco); }

// ── D · El gabinete de Kircher ───────────────────────────────────────────────────────────────────────────────
// kircher(R, t, o): EL MUSEO DE KIRCHER EN ROMA, 1665: una galería abovedada con estanterías y vitrinas llenas de
// fósiles, conchas, cocodrilo disecado colgado del techo, imanes, globos terráqueo y celeste, astrolabios, relojes, una
// máquina de engranajes, una linterna mágica, tubos parlantes; una ventana con la luz de Roma y una cúpula a lo lejos; la
// mesa grande con EL MAPA DE LA ATLÁNTIDA (c_mapaKircher) desplegado, plumas, compases, tinta. Cámara 'general': la
// galería con Kircher en la mesa (suelo 156). Cámara 'cerca': EL MAPA EN LA MESA visto desde arriba, grande (x 40–280,
// y 30–150), con el compás, el tintero y las manos; suelo 170.
export function kircher(R, t, o = {}) { return esqueleto(R, t, V_KIRCHER, o, 'galeria'); }
const V_KIRCHER = { galeria: { general: { col: ['#3a2a1a', '#8a6a4a'], geo: { suelo: 156, libre: [20, 300] } }, cerca: { col: ['#5a3a22', '#e8d8b0'], geo: { suelo: 170, libre: [20, 300] } } } };
export function kircherDelante(R, t, o = {}) {}
// c_mapaKircher(R, x, y, t, o): EL MAPA DE KIRCHER: papel viejo con su marco de grecas, el océano con olas pintadas y
// una rosa de los vientos, la ATLÁNTIDA como una gran isla en el centro con montañas y ríos, y trozos de costa de África
// y de Europa ARRIBA (está con el sur arriba) y de América abajo; sin nombres ni letras. o.gira 0–1 lo gira media vuelta
// (el gag 3: con 1 queda con el norte arriba). o.escala (1 = 120×80 px).
export function c_mapaKircher(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 60 * s, y - 40 * s, x + 60 * s, y + 40 * s, C.pergamino); }

// ── E · Uppsala ──────────────────────────────────────────────────────────────────────────────────────────────
// uppsala(R, t, o): UPPSALA, SUECIA, 1679, un día de verano nórdico: la catedral de ladrillo con sus dos agujas, el
// castillo rosado en su colina, casas de madera roja con tejados de hierba, y en primer término una colina con TÚMULOS
// de hierba (los de Gamla Uppsala), abedules, un río; cielo claro y alto. o.incendio 0–1: el resplandor de un incendio
// lejano sobre la ciudad y humo (DE LEJOS, sin gente). o.encuadre 'tumulos' (el único). Cámara 'general': los túmulos con
// sitio para Rudbeck y sus ayudantes midiendo (suelo 154). Cámara 'cerca': LA CINTA DE MEDIR en primer plano en la hierba
// (el gag 4) y el túmulo grande detrás; suelo 172.
export function uppsala(R, t, o = {}) { return esqueleto(R, t, V_UPPSALA, o, 'tumulos'); }
const V_UPPSALA = { tumulos: { general: { col: ['#a8d0f0', '#5a8a4a'], geo: { suelo: 154, libre: [20, 300] } }, cerca: { col: ['#b8d8f0', '#4a7a3a'], geo: { suelo: 172, libre: [20, 300] } } } };
export function uppsalaDelante(R, t, o = {}) {}

// ── F · Bimini ───────────────────────────────────────────────────────────────────────────────────────────────
// bimini(R, t, o): o.encuadre:
//   'mar' (por omisión): BIMINI, BAHAMAS, SEPTIEMBRE DE 1968, la superficie: el mar turquesa con la sombra oscura de la
//     hilera de bloques bajo el agua, una barca de pesca de madera con un motor fueraborda, la playa blanca con palmeras y
//     casitas, nubes de verano. Cámara 'general': la barca en x 100–200 con buzos (suelo 150 en la barca). Cámara 'cerca':
//     A RAS DEL AGUA, la borda de la barca y un buzo que se deja caer de espaldas; suelo 170.
//   'fondo': BAJO EL AGUA: la «CARRETERA» DE BLOQUES (piedras grandes, casi rectangulares, alineadas, con las grietas
//     entre ellas, algas y erizos), que se pierde a lo lejos en el azul; arena, peces tropicales, rayos de sol, una raya
//     que pasa. o.grietas 0–1: el dibujo de la pausa (una losa que se agrieta en bloques). Cámara 'general': la hilera en
//     perspectiva hacia el fondo, sitio para Atom y un buzo nadando (suelo 160). Cámara 'cerca': dos bloques de cerca con
//     la grieta y la arena; suelo 172.
//   'cuarto': EL CUARTO DE CAYCE, hacia 1940: un diván con una manta, una lámpara de pie, cortinas, una mesita con la
//     máquina de escribir de la taquígrafa, cuadros, una ventana con el atardecer; o.sueno 0–1: sobre el diván, como en
//     una nube de sueño, un mapa del Caribe con una isla que se enciende. Cámara 'general': el cuarto (suelo 156). Cámara
//     'cerca': Cayce tumbado en el diván y la nube de sueño (suelo 166).
export function bimini(R, t, o = {}) { return esqueleto(R, t, V_BIMINI, o, 'mar'); }
const V_BIMINI = { mar: { general: { col: ['#8ad0f0', '#3ac8c8'], geo: { suelo: 150, libre: [20, 300] } }, cerca: { col: ['#9ad8f0', '#2ab8c0'], geo: { suelo: 170, libre: [20, 300] } } },
  fondo: { general: { col: ['#1a8a9a', '#b8aa8a'], geo: { suelo: 160, libre: [20, 300] } }, cerca: { col: ['#1a7a8a', '#c8b898'], geo: { suelo: 172, libre: [20, 300] } } },
  cuarto: { general: { col: ['#5a4a3a', '#8a6a4a'], geo: { suelo: 156, libre: [20, 300] } }, cerca: { col: ['#4a3a2a', '#9a7a5a'], geo: { suelo: 166, libre: [20, 300] } } } };
export function biminiDelante(R, t, o = {}) {}

// ── G · El Triángulo ─────────────────────────────────────────────────────────────────────────────────────────
// triangulo(R, t, o): o.encuadre:
//   'noche' (por omisión): EL MAR DE NOCHE entre Florida, Bermudas y Puerto Rico: olas con la luz de la luna, tres faros
//     lejanos en tres puntos del horizonte (el triángulo, sin dibujarlo con líneas ni letras), un barco de carga con sus
//     luces que pasa tranquilo, un avión con sus luces de posición en el cielo, nubes. Cámara 'general': el mar abierto
//     con el barco (Atom puede ir en una barquita en primer plano: suelo 166). Cámara 'cerca': LA BRÚJULA en la mano de
//     Atom en primer plano (el gag 6) con el mar detrás; suelo 176.
//   'abismo': EL FONDO DEL MAR, la leyenda: columnas caídas, escalones de templo y UN CRISTAL enorme y facetado (c_cristal)
//     que brilla y lanza un rayo hacia arriba, con un borde de sueño. Cámara 'general' y 'cerca' (el cristal grande).
export function triangulo(R, t, o = {}) { return esqueleto(R, t, V_TRI, o, 'noche'); }
const V_TRI = { noche: { general: { col: ['#0a1a3a', '#1a3a6a'], geo: { suelo: 166, libre: [20, 300] } }, cerca: { col: ['#0a1a3a', '#2a4a7a'], geo: { suelo: 176, libre: [20, 300] } } },
  abismo: { general: { col: ['#0a2a4a', '#1a4a6a'], geo: { suelo: 160, libre: [20, 300] } }, cerca: { col: ['#0a2a4a', '#3a8aaa'], geo: { suelo: 172, libre: [20, 300] } } } };
export function trianguloDelante(R, t, o = {}) {}
// c_cristal(R, x, y, t, o): UN CRISTAL enorme de la leyenda, facetado, translúcido, con brillos que giran y un rayo que
// sube; o.escala (1 = 30 px de alto); o.brillo 0–1.
export function c_cristal(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.poligono([[x, y - 30 * s], [x + 8 * s, y], [x - 8 * s, y]], hex('#9ae8f0')); }

// ── H · El Ojo del Sahara ────────────────────────────────────────────────────────────────────────────────────
// sahara(R, t, o): LA ESTRUCTURA DE RICHAT, MAURITANIA. o.encuadre:
//   'espacio' (por omisión): DESDE EL ESPACIO: el desierto ocre y rosado con los ANILLOS concéntricos de roca oscura y
//     clara (no perfectos, con sus irregularidades, un poco alargados), dunas alrededor, el borde curvo de la Tierra
//     arriba con la atmósfera azul y un satélite que pasa (fuera de la zona de Atom). o.cupula 0–1: la animación de la
//     pausa: una cúpula de capas de roca sube del suelo y el viento y el agua la van gastando hasta dejar los anillos.
//     Cámara 'general': los anillos enteros en el centro (unos 200 px de ancho). Cámara 'cerca': A RAS DE SUELO, dentro del
//     Ojo: una cresta de cuarcita oscura en primer plano, el valle de arena y la siguiente cresta al fondo, con una
//     caravana pequeña o un todoterreno lejos; suelo 160.
export function sahara(R, t, o = {}) { return esqueleto(R, t, V_SAHARA, o, 'espacio'); }
const V_SAHARA = { espacio: { general: { col: ['#0a0a1a', '#c08a50'], geo: { suelo: 180, libre: [20, 300] } }, cerca: { col: ['#e8c890', '#c08a50'], geo: { suelo: 160, libre: [20, 300] } } } };
export function saharaDelante(R, t, o = {}) {}

// ── I · Santorini y Akrotiri ─────────────────────────────────────────────────────────────────────────────────
// santorini(R, t, o): o.encuadre:
//   'isla' (por omisión): SANTORINI HACE UNOS TRES MIL SEISCIENTOS AÑOS, desde el mar: la isla en anillo alrededor de su
//     mar interior con un islote en el centro, pueblos de casas claras en la ladera, barcos con vela; o.erupcion 0–1: el
//     volcán del centro estalla con una columna enorme de ceniza que sube y se abre (de lejos), el cielo oscurece, y con 1
//     el centro se ha hundido en el mar; barcos que se alejan a tiempo. La columna, fuera de la zona de Atom. Cámara
//     'general': la isla entera. Cámara 'cerca': un barco que huye en primer plano con la vela hinchada (suelo 166 en la
//     cubierta) y la columna al fondo.
//   'akrotiri': AKROTIRI EN 1967: la excavación con su techo de lona, calles de la ciudad de la Edad del Bronce que salen
//     de la ceniza, casas de dos y tres pisos con sus ventanas y escaleras, tinajas en hilera, cestas, carretillas, una
//     escalera de mano, y en una pared el FRESCO (barcos, delfines y golondrinas sobre fondo blanco); las calles VACÍAS.
//     Cámara 'general': la calle excavada con Marinatos y los excavadores (suelo 156). Cámara 'cerca': EL FRESCO de cerca,
//     con la mano de un excavador que le quita el polvo con un pincel; suelo 172.
export function santorini(R, t, o = {}) { return esqueleto(R, t, V_SANTO, o, 'isla'); }
const V_SANTO = { isla: { general: { col: ['#8ac0e8', '#2a6aa8'], geo: { suelo: 180, libre: [20, 300] } }, cerca: { col: ['#9a8a7a', '#2a6aa8'], geo: { suelo: 166, libre: [20, 300] } } },
  akrotiri: { general: { col: ['#d8c8a8', '#c8b090'], geo: { suelo: 156, libre: [20, 300] } }, cerca: { col: ['#f0e8d8', '#c8b090'], geo: { suelo: 172, libre: [20, 300] } } } };
export function santoriniDelante(R, t, o = {}) {}

// ── El hilo visual y los gags ────────────────────────────────────────────────────────────────────────────────
// c_pecera(R, x, y, t, o): UNA PECERA rectangular de cristal sobre la mesa del estudio, con agua, arena, una planta y
// burbujas, y dentro LA MAQUETA DE LA CIUDAD DE LOS ANILLOS (anillos de agua y tierra, el templo en el centro, casitas);
// o.hunde 0–1: cuánto se ha hundido la maqueta (0: asoma entera sobre el agua; 1: entera bajo el agua); o.pez true: un
// pececito naranja que nada por el templo (el gag 7, en el cierre). o.escala (1 = 40×28 px). x el centro, y el tablero.
export function c_pecera(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 20 * s, y - 28 * s, x + 20 * s, y, hex('#7ac8e8')); }
// c_gagAF(R, x, y, t, o): o.tipo:
//   'pluma': UN CÁLAMO de caña con su tintero; o.rota 0–1: se le rompe la punta (el gag 1).
//   'iman': UN IMÁN de herradura rojo con las puntas plateadas; o.pega 0–1 (el gag 2).
//   'cinta': UNA CINTA DE MEDIR de tela del siglo XVII, enrollada en su carrete, que se desenrolla; o.largo (px).
//   'despertador': UN DESPERTADOR de campanas que salta al sonar; o.suena 0–1 (el gag 5).
//   'brujula': UNA BRÚJULA de latón; o.gira (velocidad) y o.sale 0–1: sale volando (el gag 6).
//   'cebolla': MEDIA CEBOLLA con sus anillos (la pausa del Sahara).
//   o.escala en todos.
export function c_gagAF(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 3 * s, y - 3 * s, x + 3 * s, y, C.laton); }
