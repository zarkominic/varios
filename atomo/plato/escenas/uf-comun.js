// Fontanería y decorados del episodio 56 (Los archivos ovni del Pentágono: lo que todavía no sabe explicar), con el canon
// del 43 (relato hablado, ATOM EN ESCENA con atom-personaje.js y PAUSAS «fíjate» en el estudio del 43), al nivel de
// episodios/ESTANDAR.md: el detalle de siempre. Reutiliza, tal cual y con su cabecera, el estudio de las pausas del 43
// (hm-comun.js: estudio, estudioDelante, c_relojArena, c_lupa) y añade los decorados de la tabla del guion:
//   A el archivo del Pentágono, el ancla visual (archivo: la sala de archivo y la sala de prensa; con c_caja, c_carpeta y
//   c_orbe); B la carretera de Utah en 1952 (carretera, con c_coche52 y c_camaraCine); C las oficinas de 1952 (oficina52:
//   la CIA y el laboratorio de fotografía de la Marina, con c_telefono52); D el Apolo 17 (apolo: el despegue, la cabina y
//   la nave en el espacio); E el desierto del oeste (desierto: las colinas y los dos sensores); F la calle de Colorado
//   (calle, con c_movil); G el sensor militar (sensor: la consola con la pantalla infrarroja); H la sala de análisis del
//   AARO (analisis); I el lugar sensible de 2005 (lugar); y los objetos de los gags (c_gagUF); J las pausas (el estudio
//   del 43).
// NI «SON EXTRATERRESTRES» NI «ESTÁ TODO EXPLICADO»: nada de alienígenas, de platillos estrellados ni de luces con cara.
// LAS LUCES SON LUCES: un orbe es un punto o un disco de luz con su halo, sin estructura de nave. SIN LETRAS Y SIN
// NÚMEROS EN PANTALLA salvo el año de la barra (regla del usuario, 17/12/2026): los documentos son renglones de trazos
// grises y FRANJAS NEGRAS de tachado; los sellos de «secreto» son un rectángulo rojo con una greca simétrica (rombo con
// punto, puntos en las esquinas), NUNCA trazos que formen una letra (en el 55 hubo 11 fallos de «letras en pantalla»:
// tablillas y sellos con dibujos que se leían como letras latinas). Las pantallas, sin texto: recuadros, miniaturas,
// barras y curvas. Los escudos de las agencias (FBI, NASA, CIA, fuerzas armadas) son círculos de color con un dibujo
// simple (una estrella, un águila esquemática, una órbita), sin letras.
// FALLO 9 (apoyo, profundidad y escala): todo lo que está en el suelo apoya en él con su sombra; lo que está más cerca va
// más abajo y es más grande; nada flota sin querer (salvo las luces del cielo y lo que flota en el Apolo, a propósito).
// ESCALA: una puerta, 1,3 chibis; un coche de 1952, unos dos chibis de largo; una caja de archivo, medio chibi de ancho.
// Personajes: ELENCO_UF (atomo/plato/kits/pixel-chibi.js) por su clave en ELENCO_CHIBI (o T.UF).
// CADA ENCUADRE TRAE DOS CÁMARAS, 'general' y 'cerca' (algunos, otra que dice su cabecera), y LA 'cerca' ES OTRA
// COMPOSICIÓN DESDE EL PRINCIPIO, no un zoom de la general. Lo que va delante de los personajes, en <x>Delante, que la
// escena llama DESPUÉS de los actores. La barra del año (x 20–170, y 0–14; las cifras bajan hasta y ≈ 20 bajo x 20–45) y
// la zona de Atom (x 278–318, y 4–44) quedan tranquilas: ni estanterías altas con detalle, ni lámparas, ni la luna, ni
// las luces del cielo ahí.
// Esqueletos del 19/12/2026: la primera versión de verdad la hace hacer-video-borrador.
//
//   import * as T from '/atomo/plato/escenas/uf-comun.js';
//   const { E, R, M } = await T.preparar('uf-gancho');
//   T.rodar(E, R, [[0, (t) => T.archivo(R, t, { encuadre: 'sala' })]], { año: 2026 });
import { escena } from '/atomo/plato/escena.js';
import { crearRoma } from '/atomo/plato/kits/pixel-roma.js';
import * as CHIBI from '/atomo/plato/kits/pixel-chibi.js';
import { hex } from '/atomo/plato/kits/pixel-retro.js';
import { C as COV, rodar as rodarOv, primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, motas, fugaz, halcon } from '/atomo/plato/escenas/ov-comun.js';
import * as AT from '/atomo/plato/escenas/atom-personaje.js';

const { conChibi, ELENCO_CHIBI, tela } = CHIBI;
// el reparto por su nombre (ELENCO_CHIBI lo pisan las uniones posteriores: lo aprendido en el 43); por el espacio de
// nombres, para que este archivo cargue también mientras ELENCO_UF no está escrito en pixel-chibi.js
export const UF = CHIBI.ELENCO_UF ?? {};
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
    // el archivo del Pentágono: el cartón de las cajas, el gris verdoso de los archivadores metálicos, el papel, la tinta
    // negra de lo tachado, el fluorescente, la moqueta
    carton: '#b89868', cartonS: '#7a6240', cartonL: '#d8bc8a', metalV: '#6a7a72', metalVS: '#3e4a44', metalVL: '#9aaaa2',
    papel: '#f0ead8', papelS: '#c8bea0', tachon: '#141418', fluor: '#e8f4f0', moqueta: '#4a4e5a', moquetaS: '#2e323c',
    // el orbe naranja y las luces rojas, y su halo
    orbe: '#ff8a2a', orbeL: '#ffd27a', orbeS: '#c8501a', rojaLuz: '#ff3a2a', rojaLuzL: '#ff9a8a',
    // el desierto del oeste al anochecer y de noche; Utah a mediodía; el cielo morado del ocaso
    desierto: '#c88a5a', desiertoS: '#8a5a3a', desiertoL: '#e8b888', salvia: '#7a8a6a', ocaso: '#e8784a', ocasoL: '#f8c08a',
    morado: '#5a3a6a', moradoS: '#2e1e40', nocheD: '#141830', asfalto: '#3a3a40', asfaltoS: '#26262c', lineaAm: '#e8c040',
    // 1952: el verde oliva de las oficinas, la baquelita negra, el cromo; el azul marino; el cromo del coche
    oliva52: '#7a7e5a', oliva52S: '#4e5238', baquelita: '#1a1a1e', cromo: '#c8ccd4', cromoS: '#8a8e98', marino: '#1e2a4a',
    // el espacio y el Apolo: el negro, el blanco de la nave, el dorado del aislante, la Tierra, la Luna
    espacio: '#06060e', naveB: '#e8e8ec', naveBS: '#9a9aa8', aislante: '#d8a838', tierra: '#3a7ac8', tierraV: '#4a9a5a', luna: '#c8c8c0',
    // el infrarrojo: la escala de grises de la pantalla térmica y su brillo; la pantalla de los ordenadores
    ir0: '#1a1a1a', ir1: '#4a4a4a', ir2: '#8a8a8a', ir3: '#c8c8c8', ir4: '#f4f4f4', pantalla: '#1a3a4a', pantallaL: '#4ac8c8',
    // el humo de 2005
    humo: '#b8b4ae', humoS: '#7a7670', humoL: '#e0dcd6',
  }),
};

export async function preparar(id) {
  const E = await escena(id, 'ep56');
  const R = conChibi(await crearRoma(document.getElementById('lienzo')));
  // la barra del año: los platillos de 1952 (1947–1960, la cámara de cine), la carrera espacial (1960–2000, el cohete) y
  // los sensores de hoy (2000–2027, el radar)
  Object.assign(R.ICONOS, {
    cine: ['.##.##.', '#..#..#', '.##.##.', '#####..', '######.', '#####..', '.......'],
    cohete: ['...#...', '..###..', '..#.#..', '..###..', '.#####.', '##.#.##', '...#...'],
    radar: ['.......', '.#...#.', '#.#.#.#', '...#...', '..###..', '.#####.', '#######'],
  });
  R.tramosTiempo([[1947, 1960, R.PALA.ORO ?? R.PALA.ROJO, 'cine'], [1960, 2000, R.PALA.AZUL ?? R.PALA.ROJO, 'cohete'], [2000, 2027, R.PALA.TURQUESA ?? R.PALA.AZUL ?? R.PALA.ROJO, 'radar']]);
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

// ── A · El archivo (el ancla visual) ───────────────────────────────────────────────────────────────────────────
// archivo(R, t, o): EL ARCHIVO DEL PENTÁGONO, hoy. o.encuadre:
//   'sala' (por omisión): LA SALA DE ARCHIVO: un sótano largo de techo bajo con tubos fluorescentes (uno parpadea), filas
//     de estanterías metálicas grises con cajas de cartón (c_caja) de varios tonos y etiquetas sin letras (un recuadro
//     blanco con renglones), archivadores verdes de cuatro cajones, una escalera de mano, un carrito con cajas, la moqueta
//     gastada, un extintor rojo, la rejilla del aire con polvo que flota en la luz; al fondo, una puerta con ventanuco y
//     un pasillo iluminado. En el centro, LA MESA de trabajo con una lámpara de flexo, un ordenador con LA PANTALLA de la
//     web (sin texto: una cabecera azul oscuro, recuadros, miniaturas de fotos y vídeos; o.web 0–1: cuántos recuadros
//     se han llenado) y la CAJA del episodio (c_caja con o.abre). o.luz 'encendida' (por omisión; fluorescentes) o
//     'apagada' (solo el flexo y la pantalla; la sala en penumbra azul, que es la del primer plano). o.caja 0–1: la tapa
//     de la caja de la mesa se abre; o.orbe 0–1: de la caja sube LA LUZ NARANJA (c_orbe) e ilumina los papeles y la cara
//     de quien se asome. o.cajas 0–1: una fila de cajas va apareciendo sobre la mesa larga (para «nueve tandas», sin
//     contarlas: muchas). Cámara 'general': la sala entera en perspectiva, la mesa en el centro con suelo y 150 (los
//     chibis delante de la mesa a suelo 162; detrás, geo.detras 140). Cámara 'cerca': LA MESA RASANTE Y A ESCALA DOBLE
//     (otra composición): la caja abierta en el centro (x 120–200), carpetas con franjas negras desparramadas, el flexo
//     a la izquierda, la pantalla al fondo a la derecha (no en la zona de Atom: x ≤ 270), una taza de café; Atom a escala 2
//     se asoma por el borde de la mesa (suelo y 166); archivoDelante pinta el canto de la mesa en primer plano.
//   'prensa': LA SALA DE PRENSA DEL PENTÁGONO: un atril de madera con un escudo sin letras y un racimo de micrófonos,
//     banderas en sus mástiles detrás (lisas, sin estrellas legibles a esta escala), cortina azul, pantallas laterales con
//     una imagen borrosa de una luz; filas de sillas con periodistas (los pone la escena), focos de televisión en sus
//     trípodes y cámaras. Cámara 'general': desde el fondo de la sala, el atril en x 150–170, suelo y 148 para el portavoz,
//     las cabezas de los periodistas en primer plano (archivoDelante). Cámara 'cerca': desde el lado, el atril de cerca
//     con los micrófonos y los flashes de las cámaras.
export function archivo(R, t, o = {}) {
  const r = esqueleto(R, t, V_ARCHIVO, o, 'sala');
  if (r.encuadre === 'sala') { const cerca = r.camara === 'cerca';
    r.caja = cerca ? [160, 120] : [160, 138]; r.pantalla = cerca ? [214, 60, 262, 100] : [186, 104, 214, 126]; r.flexo = cerca ? [60, 70] : [128, 112]; r.detras = 140;
    if (o.orbe) c_orbe(R, r.caja[0], r.caja[1] - 24 * o.orbe * (cerca ? 2 : 1), t, { r: cerca ? 8 : 4 }); }
  else r.atril = r.camara === 'cerca' ? [150, 120] : [160, 148];
  return r;
}
const V_ARCHIVO = { sala: { general: { col: ['#3a3e48', '#5a5e68'], geo: { suelo: 162, libre: [20, 300] } }, cerca: { col: ['#2a2e38', '#7a6a58'], geo: { suelo: 166, libre: [20, 300] } } },
  prensa: { general: { col: ['#2a3a6a', '#5a4a3a'], geo: { suelo: 148, libre: [40, 280] } }, cerca: { col: ['#2a3a6a', '#6a5a4a'], geo: { suelo: 160, libre: [30, 290] } } } };
export function archivoDelante(R, t, o = {}) {}
// c_caja(R, x, y, t, o): UNA CAJA DE ARCHIVO de cartón con su tapa, asas troqueladas, la etiqueta sin letras y una cinta
// roja; o.abre 0–1 levanta la tapa (que queda apoyada detrás); o.escala (1 = 16 px de ancho); x el centro, y el suelo.
export function c_caja(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 8 * s, y - 10 * s, x + 8 * s, y, C.carton); }
// c_carpeta(R, x, y, t, o): UNA CARPETA marrón con papeles que asoman; o.abierta true: abierta, con dos páginas de
// renglones grises y FRANJAS NEGRAS de tachado (o.tachado 0–1: cuánto está tachado); o.sello true: el sello rojo de
// greca simétrica; o.escala (1 = 12 px de ancho).
export function c_carpeta(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 6 * s, y - 8 * s, x + 6 * s, y, C.cartonL); }
// c_orbe(R, x, y, t, o): UNA LUZ en el cielo o sobre la caja: el núcleo (o.color 'naranja' por omisión o 'roja'), un
// halo suave que respira y un leve temblor; o.r el radio del núcleo (por omisión 3); nada de forma de nave.
export function c_orbe(R, x, y, t, o = {}) { const r = o.r ?? 3; R.disco(x, y, r, o.color === 'roja' ? C.rojaLuz : C.orbe); }

// ── B · La carretera de Utah, 1952 ─────────────────────────────────────────────────────────────────────────────
// carretera(R, t, o): CERCA DE TREMONTON, UTAH, EL 2 DE JULIO DE 1952, A MEDIODÍA: una carretera recta de dos carriles
// con la línea amarilla discontinua que se pierde en el horizonte, postes de teléfono con sus cables, el arcén de grava,
// campos secos y matorral de salvia, una granja lejana con su silo, y al fondo las montañas azuladas con nieve en las
// cumbres; cielo azul intenso con cúmulos. o.puntos 0–1: UN GRUPO DE PUNTOS BRILLANTES (diez o doce destellos blancos que
// cambian de posición entre sí) cruza el cielo a la derecha (fuera de la zona de Atom). o.polvo 0–1: la nube de polvo
// del coche que se para. o.encuadre 'arcen' (el único). Cámara 'general': la carretera en perspectiva desde el arcén, el
// coche de 1952 (c_coche52) parado a la derecha (x ≈ 200, suelo y 150), sitio a su lado para el marino y su mujer.
// Cámara 'cerca': DESDE DETRÁS DEL MARINO, a ras de su hombro: la cámara de cine (c_camaraCine) en primer plano a la
// izquierda, el capó cromado del coche abajo y el cielo grande con los puntos; suelo y 172.
export function carretera(R, t, o = {}) { const r = esqueleto(R, t, V_CARRETERA, o, 'arcen'); r.coche = r.camara === 'cerca' ? [250, 176] : [200, 150]; return r; }
const V_CARRETERA = { arcen: { general: { col: ['#6aa8e8', '#c8a868'], geo: { suelo: 150, libre: [20, 290] } }, cerca: { col: ['#5a98e0', '#a88858'], geo: { suelo: 172, libre: [20, 290] } } } };
export function carreteraDelante(R, t, o = {}) {}
// c_coche52(R, x, y, t, o): UN COCHE DE 1952 (un sedán redondeado de dos tonos, verde agua y crema, con mucho cromo, los
// guardabarros abombados, las ventanillas partidas y los tapacubos blancos); o.dir 1 / −1; o.puerta 0–1 abre la del
// conductor; x el centro, y el suelo; unos 48 px de largo (dos chibis).
export function c_coche52(R, x, y, t, o = {}) { R.rect(x - 24, y - 16, x + 24, y - 2, C.cromo); }
// c_camaraCine(R, x, y, t, o): UNA CÁMARA DE CINE DE 16 MM de cuerda, de mano (el cuerpo negro, la torreta con tres
// objetivos, la manivela, el visor); o.rueda true: gira la manivela; o.fin 0–1: la cola de la película sale disparada y
// aletea (el gag 2); o.escala.
export function c_camaraCine(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 4 * s, y - 5 * s, x + 4 * s, y, C.baquelita); }

// ── C · Las oficinas de 1952 ───────────────────────────────────────────────────────────────────────────────────
// oficina52(R, t, o): 1952. o.encuadre:
//   'cia' (por omisión): UNA OFICINA DE LA CIA EN WASHINGTON: paredes verde oliva hasta media altura y crema arriba,
//     ventanas de guillotina con persianas y la luz de agosto, ventiladores de techo que giran, mesas metálicas con
//     máquinas de escribir negras, teléfonos de baquelita (c_telefono52), bandejas de papeles, ceniceros sin humo
//     (nada de tabaco encendido), archivadores, un reloj de pared, una pizarra de corcho y UN GRAN MAPA DE ESTADOS UNIDOS
//     con chinchetas rojas (o.chinchetas 0–1: se van llenando; sin letras ni nombres de estados). o.telefonos 0–1: los
//     teléfonos empiezan a saltar (el gag 3: con 1, todos saltan a la vez). Cámara 'general': la oficina entera, el mapa
//     al fondo a la izquierda (x 30–130), suelo y 152 para los oficinistas. Cámara 'cerca': UNA MESA DE CERCA con la
//     máquina de escribir, el teléfono y una carpeta con el sello, y detrás el mapa grande desenfocado; suelo y 166.
//   'laboratorio': EL LABORATORIO DE FOTOGRAFÍA DE LA MARINA: luz roja de revelado y luz blanca de mesa, un visor de
//     película (moviola) sobre la mesa con la película que pasa fotograma a fotograma, carretes en las paredes, una mesa
//     de luz con tiras de negativos, ampliadoras, cubetas; o.visor 0–1: en el visor se ven los puntos brillantes (y con
//     o.gaviotas 0–1 se convierten en gaviotas que vuelan al sol). Cámara 'general': el laboratorio con dos analistas a
//     la mesa (suelo 152). Cámara 'cerca': LA PANTALLA DEL VISOR a escala grande (x 90–230, y 40–130) con los puntos.
export function oficina52(R, t, o = {}) { const r = esqueleto(R, t, V_OFICINA, o, 'cia'); if (r.encuadre === 'cia') r.mapa = r.camara === 'cerca' ? [40, 30, 280, 110] : [30, 40, 130, 100]; else r.visor = r.camara === 'cerca' ? [90, 40, 230, 130] : [140, 110, 180, 140]; return r; }
const V_OFICINA = { cia: { general: { col: ['#7a7e5a', '#e8dcb8'], geo: { suelo: 152, libre: [20, 300] } }, cerca: { col: ['#6a6e4a', '#a8907a'], geo: { suelo: 166, libre: [20, 300] } } },
  laboratorio: { general: { col: ['#4a1a1a', '#8a3a2a'], geo: { suelo: 152, libre: [30, 290] } }, cerca: { col: ['#1a1a1a', '#e8e0c8'], geo: { suelo: 170, libre: [30, 290] } } } };
export function oficina52Delante(R, t, o = {}) {}
// c_telefono52(R, x, y, t, o): UN TELÉFONO DE BAQUELITA NEGRA de 1952 con el disco de marcar y el auricular en su
// horquilla; o.salta 0–1: suena y da saltitos, el auricular rebota y salen ondas de sonido (sin letras); o.escala.
export function c_telefono52(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 4 * s, y - 4 * s, x + 4 * s, y, C.baquelita); }

// ── D · El Apolo 17 ────────────────────────────────────────────────────────────────────────────────────────────
// apolo(R, t, o): EL APOLO 17, DICIEMBRE DE 1972. o.encuadre:
//   'despegue': DE NOCHE EN CABO CAÑAVERAL: el Saturno V blanco y negro en su torre de lanzamiento iluminada por focos;
//     o.despega 0–1: la llamarada, el humo que se abre a los lados y el cohete que sube; la marisma y el agua con los
//     reflejos, el público lejano (siluetas) y coches. Cámara 'general': el cohete entero a la derecha del centro (no en
//     la zona de Atom: la punta por debajo de y 46 o a la izquierda de x 270). Cámara 'cerca': LA BASE con la llamarada y
//     el humo que llena el cuadro.
//   'cabina' (por omisión): DENTRO DEL MÓDULO DE MANDO: el panel de mandos lleno de interruptores, relojes y luces sin
//     números (círculos y marcas), los asientos, cables y correas, bolsas de velcro, la luz blanca y cálida; dos
//     VENTANILLAS: por una, la Tierra grande y azul (con nubes que giran despacio); por la otra, el negro con estrellas.
//     o.chispas 0–1: un enjambre de chispas brillantes (copos blancos y dorados) pasa por fuera de las ventanillas dando
//     vueltas y viaja con la nave. Los astronautas FLOTAN (la escena los pone con su leve deriva). Cámara 'general': la
//     cabina con las dos ventanillas (x 120–170 y 190–240, y 40–90), el suelo virtual de los chibis y 150 (pueden flotar
//     por encima). Cámara 'cerca': UNA VENTANILLA AL DOBLE con la cara de un astronauta de perfil y la Tierra detrás.
//   'espacio': LA NAVE ENTRE LA TIERRA Y LA LUNA: el módulo de mando y servicio blanco con su antena, el aislante dorado
//     del módulo lunar, la Tierra a un lado y la Luna pequeña al otro, estrellas; o.chispas 0–1: las chispas que la
//     acompañan. Cámara 'general': la nave en el centro, la Tierra abajo a la izquierda. Cámara 'cerca': la nave de cerca
//     con su escotilla y los copos alrededor.
export function apolo(R, t, o = {}) { const r = esqueleto(R, t, V_APOLO, o, 'cabina'); if (r.encuadre === 'cabina') r.ventanillas = r.camara === 'cerca' ? [[60, 20, 260, 160]] : [[120, 40, 170, 90], [190, 40, 240, 90]]; return r; }
const V_APOLO = { despegue: { general: { col: ['#0a0e24', '#2a2a3a'], geo: { suelo: 160, libre: [20, 300] } }, cerca: { col: ['#ff8a2a', '#e8e0d0'], geo: { suelo: 176, libre: [20, 300] } } },
  cabina: { general: { col: ['#5a5e68', '#8a8e98'], geo: { suelo: 150, libre: [30, 290] } }, cerca: { col: ['#06060e', '#3a7ac8'], geo: { suelo: 170, libre: [30, 290] } } },
  espacio: { general: { col: ['#06060e', '#0e0e1e'], geo: { suelo: 180, libre: [20, 300] } }, cerca: { col: ['#06060e', '#1a1a2a'], geo: { suelo: 180, libre: [20, 300] } } } };
export function apoloDelante(R, t, o = {}) {}

// ── E · El desierto del oeste ──────────────────────────────────────────────────────────────────────────────────
// desierto(R, t, o): UN DESIERTO DEL OESTE DE ESTADOS UNIDOS EN 2023. o.hora 'anochecer' (por omisión: el cielo del
// ocaso, de naranja abajo a morado arriba, con las primeras estrellas y una franja de nubes encendidas) o 'noche' (azul
// muy oscuro, la Vía Láctea tenue, estrellas que titilan). Mesas y pináculos de roca rojiza recortados contra el cielo,
// arbustos de salvia y yucas, piedras, un camino de tierra con roderas, postes de una valla de alambre, un tendido
// eléctrico lejano con su luz roja. o.orbe 0–1: LA LUZ NARANJA quieta en el cielo (c_orbe, a la derecha del centro y
// por debajo de y 46 si x ≥ 270); o.rojas 0–1: suelta LUCES ROJAS más pequeñas que se alejan cada una por su lado (en
// tandas: o.tanda, un entero, cambia el dibujo de cada tanda). o.encuadre:
//   'colinas' (por omisión): Cámara 'general': desde detrás de una camioneta oscura de los agentes aparcada a la
//     izquierda (x 20–90), el desierto abierto y el cielo grande; suelo y 154 para los agentes. Cámara 'cerca': OTRA
//     COLINA Y OTRO EQUIPO: una roca grande en primer plano a la derecha donde se apoyan los agentes (suelo 160), el cielo
//     a la izquierda con la luz.
//   'sensores': DOS SENSORES en dos colinas (una cámara en su trípode a la izquierda y un radar con su antena a la
//     derecha) apuntan a la misma luz; o.lineas 0–1: sus líneas de mira se dibujan y se cruzan en la luz (un punto
//     brillante donde se cruzan); o.uno true: solo la cámara, y su línea sigue sin cruzarse con nada. Cámara 'general'
//     (la única con sentido; 'cerca' es la cámara de la colina izquierda de cerca, con su línea saliendo).
export function desierto(R, t, o = {}) { const r = esqueleto(R, t, V_DESIERTO, o, 'colinas'); r.luz = r.encuadre === 'sensores' ? [170, 50] : r.camara === 'cerca' ? [100, 60] : [200, 56]; if (o.orbe) c_orbe(R, r.luz[0], r.luz[1], t, {}); return r; }
const V_DESIERTO = { colinas: { general: { col: ['#5a3a6a', '#c88a5a'], geo: { suelo: 154, libre: [20, 300] } }, cerca: { col: ['#4a2e5a', '#a86a4a'], geo: { suelo: 160, libre: [20, 300] } } },
  sensores: { general: { col: ['#2e1e40', '#8a5a3a'], geo: { suelo: 156, libre: [20, 300] } }, cerca: { col: ['#2e1e40', '#7a4a3a'], geo: { suelo: 166, libre: [20, 300] } } } };
export function desiertoDelante(R, t, o = {}) {}

// ── F · La calle de Colorado ───────────────────────────────────────────────────────────────────────────────────
// calle(R, t, o): LA CALLE PRINCIPAL DE UN PUEBLO DE COLORADO, UNA NOCHE DE 2023: fachadas de ladrillo de dos plantas
// con escaparates encendidos (sin rótulos legibles: formas y colores), farolas, un banco, buzones, árboles desnudos de
// otoño con hojas en el suelo, las montañas oscuras al fondo con nieve que brilla con la luna, el cielo azul de noche
// con estrellas. EL COCHE PATRULLA aparcado con sus luces azules y rojas girando que tiñen las paredes. o.luces 0–1:
// unas LUCES en el cielo sobre los tejados (puntos que se mueven despacio, a la derecha del centro). o.encuadre 'calle'
// (el único). Cámara 'general': la calle en perspectiva, el coche patrulla a la izquierda (x 40–110), suelo y 154 para los
// policías. Cámara 'cerca': LA PANTALLA DEL MÓVIL de un policía en primer plano (c_movil al doble, x 110–210), en la que
// la luz sale como un disco borroso con un hueco que da saltos, y detrás la calle desenfocada.
export function calle(R, t, o = {}) { const r = esqueleto(R, t, V_CALLE, o, 'calle'); r.patrulla = [75, 154]; return r; }
const V_CALLE = { calle: { general: { col: ['#141830', '#5a3a2a'], geo: { suelo: 154, libre: [20, 300] } }, cerca: { col: ['#141830', '#2a2a3a'], geo: { suelo: 178, libre: [20, 300] } } } };
export function calleDelante(R, t, o = {}) {}
// c_movil(R, x, y, t, o): UN TELÉFONO MÓVIL levantado, con la pantalla que graba (el punto rojo de grabación, sin
// números); o.desenfoque 0–1: la luz de la pantalla pasa de punto a DISCO BORROSO con un hueco en medio (bokeh) y
// tiembla con o.salta; o.escala (1 = 8 px de ancho).
export function c_movil(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 4 * s, y - 8 * s, x + 4 * s, y, C.baquelita); }

// ── G · El sensor militar ──────────────────────────────────────────────────────────────────────────────────────
// sensor(R, t, o): LA CONSOLA DE UN SENSOR MILITAR, 2025: la estación de tierra de un dron, de noche, a oscuras. Techo de
// placas perforadas con su bandeja de cables y una tira de luz azul; la pared de paneles acolchados (pespuntes en rombo,
// juntas, la trama de la tela) iluminada por LA PANTALLA GRANDE EN INFRARROJO, en su marco de cuatro tornillos con el
// piloto verde y el punto rojo de grabación. En la pantalla, todo en grises (blanco = caliente): un desierto de Oriente
// Medio desde arriba que deriva despacio con la órbita del dron (dunas con sus crestas, grava, un uadi con matas, campos
// circulares de riego, huertas en franjas, una carretera que serpentea con sus pistas de tierra, un pueblo de casas bajas
// de azotea con sus sombras, tapias y patios, palmeras), con vida: un coche con el motor blanco y su estela de calor que
// recorre la carretera, gente que se mueve entre las casas, un rebaño junto al uadi, el humo tibio de un fuego; grano,
// viñeteado y una banda de interferencia que baja. LA MIRA SIN CIFRAS: la cruz en el centro, cuatro corchetes en las
// esquinas de la imagen y la caja de corchetes que busca (y, con esferas, sigue al grupo). A la izquierda, dos monitores:
// la cámara de la pista (noche con estrellas, luces de borde que corren hacia la cabecera, el hangar con la puerta
// encendida, el dron aparcado, un mecánico de 6 px que va y viene, la baliza roja del tejado) y el radar (barrido verde
// con su estela, ecos que se encienden al pasar y se apagan, barras y una onda que corre). A la derecha, el armario de
// equipos (paneles de conexión con cables, pilotos que parpadean, bahías, el ventilador que gira, el SAI). La consola:
// el panel inclinado con interruptores de palanca, pulsadores que se encienden, ruedas y dos visores pequeños (un
// horizonte artificial que se mece, una onda), y sobre la mesa la palanca de vuelo y la de gases del puesto izquierdo,
// el mando del sensor y la bola del derecho, dos teclados, papeles, una taza que humea y dos flexos con su charco de luz
// cálida; las sillas de los dos puestos, retiradas; el suelo técnico de losetas con el reflejo de la pantalla. En la
// pared de la izquierda, la lista de comprobación en su tablilla (renglones sin letras) y el teléfono rojo con el cable.
// o.esferas 0–1: SEIS ESFERAS PEQUEÑAS Y BLANCAS (calientes, con su halo) cruzan la pantalla juntas, en fila suelta,
//   de izquierda a derecha, y cambian de dirección una y otra vez en zigzag (cada una gira donde giró la de delante);
//   0 o sin poner, ninguna; 1, ya han salido por la derecha.
// o.sigue (por omisión true): la caja de corchetes de la mira persigue al grupo mientras está en pantalla.
// o.deriva (por omisión true): el suelo de la imagen deriva con la órbita del dron; false, quieto.
// o.vida (por omisión true): el coche, la gente, el rebaño y el humo de la imagen; false, el desierto solo.
// o.encuadre 'consola' (el único).
// Cámara 'general': el puesto entero. Devuelve { encuadre, camara, suelo: 156, libre, pantalla: [110, 30, 250, 110],
//   puestos, sillas, mesa, esferas: [[x, y]…] (dónde están ahora en pantalla), mira: [x, y] }.
// Cámara 'cerca': LA PANTALLA LLENA EL CUADRO (x 10–310, y 20–160) en su marco, con el canto de la consola abajo
//   (botones, teclado, la bola, la tapa roja de un interruptor), a escala doble: el pueblo y el coche nítidos y las
//   esferas grandes; abajo, una cinta de rumbo con rayitas que corre. Devuelve lo mismo con suelo 176.
export function sensor(R, t, o = {}) {
  const cerca = o.camara === 'cerca', cam = cerca ? 'cerca' : 'general';
  R.copiar(g_fijo(R, 'sensor-' + cam, cerca ? g_sensorCercaFijo : g_sensorFijo));
  if (cerca) {
    const ir = g_pantallaIR(R, t, 10, 20, 310, 160, 1, o);
    g_sensorCercaVivo(R, t);
    return { encuadre: 'consola', camara: 'cerca', suelo: 176, libre: [20, 300], pantalla: [10, 20, 310, 160], ...ir };
  }
  g_sensorVivo(R, t);
  const ir = g_pantallaIR(R, t, 110, 30, 250, 110, 2, o);
  return {
    encuadre: 'consola', camara: 'general', suelo: 156, libre: [20, 256], pantalla: [110, 30, 250, 110],
    // donde se planta un chibi (x del borde izquierdo de R.actor) delante de cada puesto: el izquierdo (palanca de vuelo)
    // y el derecho (el mando del sensor, frente a la pantalla grande)
    puestos: { piloto: 56, sensor: 160 }, sillas: [[112, 152], [222, 152]], mesa: [0, 128, 259, 136], ...ir,
  };
}
const V_SENSOR = { consola: { general: { col: ['#0e1418', '#4a4a4a'], geo: { suelo: 156, libre: [20, 300] } }, cerca: { col: ['#1a1a1a', '#8a8a8a'], geo: { suelo: 176, libre: [20, 300] } } } };
// sensorDelante(R, t, o): lo que va por delante de los personajes. 'general': abajo a la izquierda, la esquina de un
// carrito de equipos (x 0–30, y 158–180) con un termo y un walkie que parpadea; abajo a la derecha, el respaldo de una
// tercera silla de espaldas (x 268–310, y 154–180), con el filo de luz de la pantalla. 'cerca': el mando del sensor en
// silueta delante de la esquina de abajo a la izquierda de la pantalla (x 20–40, y 138–180), con su gatillo, el botón
// de cuatro direcciones y el filo de luz de la pantalla.
export function sensorDelante(R, t, o = {}) {
  const S = G_S;
  if (o.camara === 'cerca') {
    // el mando: base en el canto, el mástil y la empuñadura
    for (let y = 168; y < 180; y++) for (let x = 14; x <= 46; x++) { const e = Math.abs(x - 30) / 16 + (179 - y) / 30; if (e < 1) R.pset(x, y, y === 168 || e > 0.9 ? S.consolaL : h(x, y, 31) > 0.85 ? S.consola : S.consolaS); }
    R.rect(28, 156, 32, 168, S.negro); R.rect(29, 156, 29, 167, S.borde);
    for (let y = 136; y <= 158; y++) { const w = y < 140 ? 4 + (y - 136) : y > 152 ? 6 - (y - 152) * 0.6 : 7, cx = 30 + (y - 146) * 0.15;
      for (let x = Math.round(cx - w); x <= Math.round(cx + w); x++) { R.pset(x, y, x >= Math.round(cx + w) - 1 ? S.filo : x <= Math.round(cx - w) ? S.negro : (y + x) % 5 === 0 && y > 144 ? S.consolaS : S.consola); } }
    for (let x = 25; x <= 35; x++) R.pset(x, 136, S.filo);
    R.rect(23, 146, 24, 150, hex('#8a2a22')); R.pset(23, 146, hex('#c84a3a'));   // el gatillo
    R.disco(31, 140, 2, S.negro); R.pset(31, 140, S.consolaL); R.pset(32, 139, S.filo);   // el botón de cuatro direcciones
    return;
  }
  // el carrito de la izquierda: tablero de chapa con su canto, un termo y un walkie con su piloto
  for (let y = 160; y < 180; y++) for (let x = 0; x <= 30 - (y - 160) * 0.2; x++) R.pset(x, y, y < 162 ? (y === 160 ? S.consolaL : S.consola) : (x + y * 2) % 7 === 0 ? S.consolaS : y > 170 ? S.consolaS : S.consola);
  R.rect(0, 162, 29, 162, S.negro);
  R.rect(5, 147, 10, 160, hex('#5a6a7a')); R.rect(5, 147, 6, 160, hex('#8a9aaa')); R.rect(10, 147, 10, 160, hex('#3a4654')); R.rect(4, 145, 11, 147, S.negro); R.rect(6, 152, 9, 153, hex('#c8c8c8'));
  R.rect(16, 151, 22, 160, S.negro); R.rect(17, 152, 21, 159, hex('#2a3038')); R.rect(18, 144, 18, 151, S.negro);
  for (let y = 154; y < 159; y += 2) R.linea(17, y, 21, y, S.consolaS);
  R.pset(20, 153, Math.floor(t * 1.5) % 3 === 0 ? hex('#5af07a') : hex('#1a4a2a'));
  // el respaldo de una tercera silla, de espaldas, en sombra: marco con el filo de luz de la pantalla, malla, la curva
  // lumbar y, abajo, el borde del asiento y un reposabrazos
  const cx = 290;
  for (let y = 152; y < 180; y++) {
    const w = y < 157 ? 11 + Math.round(Math.sqrt((y - 151) * 6)) : y < 168 ? 17 - Math.round((y - 157) * 0.25) : y < 172 ? 14 : 19;
    for (let x = cx - w; x <= cx + w; x++) {
      const bx = x - cx, marco = Math.abs(bx) >= w - 1 || y === 152 || y === 171, malla = (x + y) % 2 === 0;
      let c = y >= 172 ? (y === 172 ? S.consolaL : (x + y) % 5 === 0 ? S.negro : S.consolaS) : marco ? (bx < 0 || y === 152 ? S.filo : S.negro) : malla ? S.consola : S.silla;
      if (!marco && y < 172 && y === 162 + Math.round(Math.abs(bx) * 0.12)) c = S.consolaS;
      R.pset(x, y, c);
    }
  }
  R.rect(cx - 21, 166, cx - 19, 180, S.consolaS); R.rect(cx - 21, 166, cx - 16, 167, S.borde); R.rect(cx + 19, 166, cx + 21, 180, S.negro);
}
// ── H · La sala de análisis del AARO ───────────────────────────────────────────────────────────────────────────
export function analisis(R, t, o = {}) {
  const cam = o.camara === 'cerca' ? 'cerca' : 'general';
  if (cam === 'cerca') return h_analisisCerca(R, t, o);
  const { rect, pset, linea, disco } = R;
  const tie = o.tiembla ? Math.round(Math.sin(t * 46)) : 0;
  h_fijo(R, 'aaroG', () => h_salaFija(R));
  // los plafones: el de la derecha parpadea a ratos; su luz baja por la pared
  for (const [x0, x1, k] of [[184, 236, 1], [0, 12, 0]]) {
    const on = !(k && (t % 6.1) < 0.3 && Math.sin(t * 63) > -0.3);
    rect(x0 + 1, 3, x1 - 1, 8, on ? H.difusor : H.techoS); for (let x = x0 + 4; x < x1; x += 5) rect(x, 3, x, 8, on ? C.blanco : H.techoJ);
    if (on) for (let y = 10; y < 16; y++) for (let x = x0 - (y - 9); x <= x1 + (y - 9); x++) if ((x + y) % 3 === 0 && x >= 0 && x < 320) pset(x, y, h_mez(R.pget(x, y), C.blanco, 0.25));
  }
  // el detector de humo con su luz roja
  if ((t % 2.2) < 0.12) pset(176, 12, C.rojo);
  // el reloj de pared: el segundero da la vuelta
  { const a = t * Math.PI * 2 / 60 - Math.PI / 2; linea(44, 36, Math.round(44 + Math.cos(a) * 4), Math.round(36 + Math.sin(a) * 4), C.rojo); pset(44, 36, C.k); }
  // el ventanuco de la puerta: el pasillo, y alguien que pasa de vez en cuando
  { R.recorte([41, 71, 48, 93]); const u = ((t + 1.5) / 7) % 1, px = Math.round(30 + u * 30);
    if (u < 0.5) { rect(px - 2, 80, px + 2, 93, hex('#2a3a5a')); disco(px, 77, 2.6, hex('#e0b090')); rect(px - 2, 74, px + 2, 75, hex('#3a2a20')); for (let y = 80; y <= 93; y++) R.pset(px - 3, y, hex('#1e2a44')); }
    R.recorte(null); for (let y = 71; y < 94; y += 3) pset(42 + (y % 2), y, h_mez(H.pared, C.blanco, 0.6)); }
  // los monitores del puesto de la izquierda
  h_monitores(R, t);
  // el mapa del mundo de la pantalla de la derecha
  h_mapaMundo(R, t, 252, 52, 310, 90);
  // la pared de casos: las luces de las fotos, las tarjetas con su icono
  const fotos = h_paredCasos(R, t, o);
  // la mesa larga: la caja de carpetas y los montones
  h_mesaLarga(R, t, o);
  // la mesita con la lámpara y el montón pequeño
  h_mesita(R, t, o);
  // la taza del puesto, que humea
  for (let i = 0; i < 3; i++) { const u = ((t * 0.6 + i / 3) % 1); pset(Math.round(68 + Math.sin(t * 2 + i * 2 + u * 4) * 1.5), Math.round(126 - u * 9), h_mez(H.pared, C.blanco, 0.45 * (1 - u))); }
  // el archivador (con su cajón) y las carpetas que salen volando
  h_archivador(R, t, o, tie);
  return {
    encuadre: 'sala', camara: 'general', suelo: 154, libre: [20, 285], detras: 143,
    pared: [60, 40, 240, 110], fotos, mesa: [92, 222, 131], montones: [124, 144, 164, 184, 204], caja: [106, 131],
    mesita: [228, 258, 127], montonPeq: [238, 127], lampara: [242, 111], archivador: [264, 298, 110, 150], cajon: [281, 116],
    puerta: [28, 52, 64, 118], puesto: [2, 76, 130], mapa: [252, 52, 310, 90],
  };
}
const V_ANALISIS = { sala: { general: { col: ['#2a3040', '#4a4e5a'], geo: { suelo: 154, libre: [20, 300] } }, cerca: { col: ['#1a2030', '#4ac8c8'], geo: { suelo: 168, libre: [20, 300] } } } };
// analisisDelante(R, t, o): LO QUE VA DELANTE DE LOS PERSONAJES, después de los actores. Cámara 'general': en la esquina de
// abajo a la izquierda una caja de archivo con carpetas (x 0–22, y 158–180) y a la derecha el respaldo de una silla de
// oficina (x 296–320, y 146–180); con o.mesa true repinta además EL FALDÓN DE LA MESA LARGA (x 92–222, y 135–147), para
// quien está detrás de ella (pies en geo.detras 143: asoman la cabeza y los hombros). Cámara 'cerca': la papelera con
// papeles arrugados (x 2–26, y 156–180) y el respaldo de una silla (x 284–320, y 140–180).
export function analisisDelante(R, t, o = {}) {
  const { rect, pset, disco } = R;
  if ((o.camara ?? 'general') === 'cerca') {
    rect(4, 158, 26, 179, C.k); rect(5, 159, 25, 179, hex('#3a4252')); rect(5, 159, 25, 160, hex('#5a6478'));
    for (let y = 163; y < 180; y += 4) rect(6, y, 24, y, hex('#323a48'));
    disco(10, 158, 3, C.blanco); disco(17, 157, 3, H.fichaS); disco(22, 159, 2, C.blanco); pset(9, 157, hex('#d8d4cc'));
    h_respaldo(R, 302, 140);
    return;
  }
  if (o.mesa) { rect(92, 135, 222, 136, H.mesaS); rect(94, 137, 220, 145, H.panel); rect(94, 137, 220, 137, H.mesaD); for (let x = 100; x < 216; x += 30) rect(x, 139, x, 144, H.mesaD); for (const x of [94, 218]) rect(x, 137, x + 2, 147, H.mesaD); }
  rect(0, 160, 22, 179, C.cartonS); rect(0, 161, 21, 179, C.carton); rect(0, 161, 21, 162, C.cartonL); rect(6, 166, 14, 168, C.cartonS); rect(3, 171, 9, 174, H.borde);
  for (let i = 0; i < 5; i++) { const x = 2 + i * 4; rect(x, 155 + (i % 2), x + 2, 161, i % 2 ? H.manilaL : H.manila); pset(x + 1, 155 + (i % 2), i === 2 ? C.rojo : H.manilaS); }
  h_respaldo(R, 310, 146);
}
// ── I · El lugar sensible, 2005 ────────────────────────────────────────────────────────────────────────────────
// lugar(R, t, o): UN LUGAR SENSIBLE DE SEGURIDAD NACIONAL, AL ATARDECER DE 2005 (sin nada que lo identifique: ni letras,
// ni escudos, ni banderas). El cielo del atardecer tramado (del morado de arriba al naranja y el oro del horizonte) con el
// sol bajo a la izquierda, medio hundido tras unas lomas moradas; nubes alargadas de tres tonos (la panza encendida de
// oro o de rosa, el cuerpo malva, el lomo en sombra) a tres alturas y tres velocidades, y pájaros que cruzan. Edificios
// bajos de hormigón SIN VENTANAS (paneles con juntas, chorretones bajo el pretil, la cara de la izquierda encendida por el
// sol y la de enfrente en sombra violeta, puertas de acero con su aplique, tuberías, rejillas, una persiana de muelle),
// con su sombra larga hacia la derecha; LA CÚPULA DEL RADAR (geodésica, blanca teñida de naranja) sobre su tambor, una
// torre de celosía con su baliza roja que parpadea, antenas parabólicas, un radar de barra que gira, un respiradero que
// echa vapor; dentro del recinto, la grava y un vigilante pequeño que hace la ronda por detrás de la malla con su linterna.
// La VALLA alta de malla romboidal (se ve a través) con alambre de espino en espiral, sus postes con la luz en el canto
// izquierdo, su sombra de rombos en el suelo y CÁMARAS que barren despacio con su piloto rojo; LA GARITA con la ventana
// encendida (el guarda que se mueve y la pantalla que parpadea), la barrera a rayas y la puerta corredera abierta. EL
// APARCAMIENTO de asfalto (grano, grietas, manchas de aceite, rayas gastadas, topes, un charco que refleja el cielo y
// tiembla) con coches de 2005 (berlinas y un todoterreno, con el cielo reflejado en las lunas y la sombra larga), una
// farola alta y hierbajos que mueve el viento junto al bordillo. FOCOS en postes que se encienden (con su halo, su charco
// de luz y polillas). o.focos 0–1 (1): 0 apagados, 1 encendidos; en medio parpadean al arrancar y van del rosa al naranja
// del sodio. o.humo 0–1 (0): SOBRE LOS TEJADOS, UN OBJETO COMO DE HUMO, quieto (su centro no se mueve), gris mate, de
// bordes blandos que se funden con el cielo y ondulan despacio, con la cara de abajo a la izquierda teñida por el sol y
// la de arriba a la derecha en sombra; en silencio: NADA de luces, de bordes duros ni de estructura. Con o.humo creciente
// se condensa del aire (de nada a entero). o.encuadre 'valla' (el único). Cámara 'general': desde el aparcamiento; la
// garita a la izquierda (x 8–44), la verja abierta (x 44–84), la valla (base y 126, x 44–320) y detrás los edificios
// (base y 114), la cúpula en (170, 72), la torre en x 236; el humo en (200, 60), entre la cúpula y la torre; coches de la
// fila de atrás en y 146; suelo y 156 para los dos empleados (libre x 20–260; a la derecha, el morro del coche de
// lugarDelante). Cámara 'cerca': OTRA COMPOSICIÓN, contrapicado: la valla grande (base y 152, cima y 108, con su espiral),
// el edificio de la cúpula detrás (la cúpula en (170, 108), cima y 84), la torre a la izquierda (x 46), el humo grande en
// (170, 57) sobre la cúpula; un coche aparcado a la izquierda; suelo y 172 para los dos empleados de espaldas (libre
// x 70–250). Devuelve { encuadre, camara, suelo, libre, humo: [x, y], humoR: [rx, ry], sol, cupula, torre, valla, garita,
// coches, focos } (coordenadas en el lienzo).
export function lugar(R, t, o = {}) {
  const cam = o.camara === 'cerca' ? 'cerca' : 'general', G = I_GEO[cam], P = i_pal();
  const focos = Math.max(0, Math.min(1, o.focos ?? 1)), humo = Math.max(0, Math.min(1, o.humo ?? 0));
  // 1 · el cielo fijo (degradado tramado, el sol y su resplandor)
  R.copiar(i_capa(R, 'lugar|cielo|' + cam, false, () => i_cieloTarde(R, G)));
  // 2 · las nubes, a tres alturas y tres velocidades, y los pájaros
  i_nubesTarde(R, t, G);
  i_pajaros(R, t, G);
  // 3 · el humo, delante del cielo y detrás de todo lo demás
  if (humo > 0) i_humo(R, t, G.humo[0], G.humo[1], G.humo[2], G.humo[3], humo);
  // 4 · lo de lejos (lomas, edificios, cúpula, torre, antenas, la grava del recinto), fijo
  i_pegar(R, i_capa(R, 'lugar|lejos|' + cam, true, () => i_lejos(R, G)));
  // 5 · la vida de en medio: la baliza, el radar que gira, el vapor, los apliques, los focos y su luz en la grava, la ronda
  i_vidaLejos(R, t, G, focos);
  // 6 · lo de cerca (la valla, la garita, el aparcamiento, los coches), fijo
  i_pegar(R, i_capa(R, 'lugar|cerca|' + cam, true, () => i_cerca(R, G)));
  // 7 · la vida de delante: las cámaras, la garita, la farola, las polillas, el charco, los hierbajos
  i_vidaCerca(R, t, G, focos);
  const libre = cam === 'cerca' ? [70, 250] : [20, 260];
  return { encuadre: 'valla', camara: cam, suelo: G.suelo, libre, humo: [G.humo[0], G.humo[1]], humoR: [G.humo[2], G.humo[3]], sol: G.sol.slice(0, 2),
    cupula: G.cupula.slice(0, 2), torre: [G.torre[0], G.torre[2]], valla: [G.valla[1], G.valla[2]], garita: G.garita ? G.garita.slice() : null,
    coches: G.coches.map((c) => [c[0], c[1]]), focos: G.focos.map((f) => [f[0], f[2]]) };
}
const V_LUGAR = { valla: { general: { col: ['#e8a06a', '#6a6a68'], geo: { suelo: 156, libre: [20, 300] } }, cerca: { col: ['#d8906a', '#4a4a48'], geo: { suelo: 172, libre: [20, 300] } } } };
// lugarDelante(R, t, o): lo que va POR DELANTE de los empleados (la escena lo llama después de los actores): el techo y la
// luna trasera de un coche aparcado muy cerca, en la esquina de abajo a la derecha (general: x 266–320, y 158–180; cerca:
// x 262–320, y 150–180), con el cielo del atardecer reflejado en el cristal y un brillo que se mueve despacio. No tapa
// la zona libre de los personajes.
export function lugarDelante(R, t, o = {}) {
  const cerca = o.camara === 'cerca', P = i_pal(), x0 = cerca ? 262 : 266, y0 = cerca ? 150 : 158;
  // la carrocería: el techo que baja hacia la derecha y la luna trasera, en un granate oscuro de 2005
  const top = (x) => y0 + Math.max(0, (x - x0 - 20) * 0.08) + Math.max(0, 6 - (x - x0)) * 1.2;
  for (let x = x0; x < 320; x++) { const yt = Math.round(top(x));
    for (let y = yt; y < 180; y++) { const d = y - yt, lado = x - x0;
      let c = d < 1 ? P.cocheL : d < 3 ? P.coche : P.cocheS;
      if (y >= yt + 4 && y < yt + 14 && lado > 4) { // la luna trasera, con el cielo reflejado
        const f = (y - yt - 4) / 10; c = i_mez(P.cieloR[Math.min(3, Math.floor(f * 3.99))], P.vidrioS, 0.35 + lado / 140);
        if (((x - y * 2 + Math.round(t * 6)) % 37 + 37) % 37 < 2) c = i_mez(c, P.brillo, 0.6); }
      else if (y >= yt + 14) { const e = y - yt;   // el maletero: el canto de luz, la chapa, el piloto rojo y el parachoques
        c = e < 15 ? P.cocheL : e < 17 ? P.coche : P.cocheS;
        if (e >= 17 && e <= 19 && lado > 5 && lado < 22) c = e === 17 ? hex('#ff8a7a') : lado < 8 ? hex('#f0d0c0') : P.rojo;
        if (e >= 22) c = e === 22 ? P.metalL : e < 25 ? P.metalS : hex('#1a141e'); }
      if (y >= yt + 6 && y < yt + 13 && lado > 8 && (y - yt) % 2 === 0) c = i_mez(c, P.cocheS, 0.3);   // la luneta térmica
      if (lado < 2) c = i_mez(c, P.cocheL, 0.4);
      R.pset(x, y, c); } }
  // la antena del techo, que se cimbrea con el viento
  const ax = x0 + 30, ay = Math.round(top(ax)), b = Math.round(Math.sin(t * 2.1) * 1.5);
  R.linea(ax, ay, ax + 3 + b, ay - 12, P.metalS); R.pset(ax + 3 + b, ay - 12, P.metalL);
}
// ── Los objetos de los gags ────────────────────────────────────────────────────────────────────────────────────
// c_gagUF(R, x, y, t, o): un objeto de gag, con su luz (de arriba a la izquierda), su sombra y su brillo. o.escala (1).
//   'rotulador': UN ROTULADOR NEGRO grueso (unos 16 px a escala 1), inclinado con la punta biselada abajo a la izquierda;
//     (x, y) es LA PUNTA. Cuerpo negro con el canto de luz, una faja gris sin letras y el capuchón con su clip encajado
//     detrás (o.capuchon false: sin él). o.tacha 0–1: deja detrás, hacia la izquierda, LA FRANJA NEGRA de tinta (de
//     x − o.largo·o.tacha a x, a la altura de la punta, 3 px de grueso por escala, con el borde irregular y un brillo
//     húmedo). o.largo (36 · escala): lo que mide la franja entera; la escena lleva la punta de x0 a x0 + largo.
//     o.vibra true: el rotulador tiembla un poco (cuando «va solo»).
//   'moneda': UNA MONEDA plateada vista de frente con su canto (grosor) abajo, el reborde estriado, una ESTRELLA en
//     relieve (sin cifras ni letras), el borde de luz arriba a la izquierda y UN BRILLO que la cruza cada 2,5 s. (x, y) es
//     su centro; radio 5 · escala (con escala 6, 30 px: tapa la Luna). o.giro 0–1 (0): de frente (0) a de canto (1).
//   'gafas': UNAS GAFAS DE VISIÓN TÉRMICA vistas de frente: dos tubos con su aro, el cristal oscuro con un reflejo y un
//     brillo pálido que late (o.encendidas, true), el puente con el botón, LA VISERA encima y la cinta a los lados. (x, y)
//     es el centro del puente; unos 22 × 10 px a escala 1 (encajan sobre la cara de Atom con escala 1).
//   'copo': UN COPO BRILLANTE de seis brazos con ramitas, blanco con las puntas doradas, plano, QUE GIRA (se estrecha al
//     ponerse de canto) y DESTELLA con una cruz de luz al quedar de cara. (x, y) es su centro; o.giro (1, vueltas por s),
//     o.fase (0): para que cada copo gire distinto.
//   'globo': UN GLOBO DE CUMPLEAÑOS con su nudo y su cordel ondulado; (x, y) es EL EXTREMO DE ABAJO DEL CORDEL (la mano);
//     el globo, 22 px por encima a escala 1, se mece con t. o.color 'rojo' (por omisión), 'azul', 'amarillo'.
//     o.termico true: en grises, casi del gris del fondo térmico (apenas se distingue: el gag).
export function c_gagUF(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, tipo = o.tipo ?? 'rotulador';
  if (tipo === 'moneda') return i_moneda(R, x, y, t, s, o);
  if (tipo === 'gafas') return i_gafas(R, x, y, t, s, o);
  if (tipo === 'copo') return i_copo(R, x, y, t, s, o);
  if (tipo === 'globo') return i_globo(R, x, y, t, s, o);
  return i_rotulador(R, x, y, t, s, o);
}
// la paleta del puesto: la consola gris oscura y su brillo, la pared acolchada, el techo, el suelo técnico, el filo
// de luz de la pantalla, los pilotos
const G_S = pal({
  negro: '#0a0c0f', techo: '#161a1f', techoS: '#0f1216', pared: '#1c232a', paredL: '#28313a', paredS: '#12171c',
  consola: '#2a3038', consolaL: '#4a545f', consolaS: '#1a1e24', panel: '#232930', borde: '#5e6a76', filo: '#8a96a2',
  suelo: '#1e2328', sueloL: '#2a3037', sueloS: '#13171b', silla: '#202429', azul: '#3a6a9a', azulL: '#8ac0f0',
  verde: '#4ae06a', verdeS: '#14381e', ambar: '#f0b030', ambarS: '#4a3410', rojo: '#e8463a', rojoS: '#4a1612',
  calido: '#e8c088', papelG: '#b8b8ae', taza: '#d8dce0', brilloP: '#9aa4ae',
});

// la escala de grises del infrarrojo: 16 tonos del negro (frío) al blanco (caliente)
const G_IR = Array.from({ length: 16 }, (_, i) => { const v = Math.round(12 + i * 234 / 15).toString(16).padStart(2, '0'); return hex('#' + v + v + v); });

// mezcla dos colores del búfer (a = 0, el primero; 1, el segundo)
function g_mix(c1, c2, a) {
  if (a <= 0) return c1; if (a >= 1) return c2;
  const r = (c1 & 255) + ((c2 & 255) - (c1 & 255)) * a, g = ((c1 >> 8) & 255) + (((c2 >> 8) & 255) - ((c1 >> 8) & 255)) * a, b = ((c1 >> 16) & 255) + (((c2 >> 16) & 255) - ((c1 >> 16) & 255)) * a;
  return (0xff000000 | (Math.round(b) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0;
}

// aclara (o tiñe) un píxel ya pintado hacia el color c
function g_tinte(R, x, y, c, a) { if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, g_mix(R.pget(x, y), c, a)); }

// ruido de valor suave (para las manchas grandes del desierto)
function g_vn(x, y, k) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const a = h(xi, yi, k), b = h(xi + 1, yi, k), c = h(xi, yi + 1, k), d = h(xi + 1, yi + 1, k);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

// el fondo fijo de cada encuadre, pintado una vez en su búfer y copiado en cada fotograma
const g_FIJOS = {};

function g_fijo(R, clave, pinta) {
  if (!g_FIJOS[clave]) { const b = R.nuevo(), prev = R.usar(b); pinta(R); R.usar(prev); g_FIJOS[clave] = b; }
  return g_FIJOS[clave];
}

const g_MW = 640, g_MH = 360;

const g_carretera = (x) => 172 + 44 * Math.sin(x * 0.011) + 13 * Math.sin(x * 0.029 + 1.3);

const g_uadi = (x) => 268 + 26 * Math.sin(x * 0.009 + 2.1) + 7 * Math.sin(x * 0.043);

// las casas del pueblo, a los dos lados de la carretera: [x, y, ancho, alto]
const g_CASAS = (() => {
  const c = [];
  for (let i = 0; c.length < 34 && i < 200; i++) {
    const x = Math.round(262 + h(i, 1, 8) * 190), lado = h(i, 2, 8) > 0.5 ? 1 : -1, w = 6 + Math.round(h(i, 4, 8) * 7), al = 5 + Math.round(h(i, 5, 8) * 6);
    const y = Math.round(g_carretera(x + w / 2) + (lado > 0 ? 6 + h(i, 3, 8) * 34 : -6 - al - h(i, 3, 8) * 34));
    if (c.some(([a, b, cw, ch]) => x < a + cw + 3 && a < x + w + 3 && y < b + ch + 3 && b < y + al + 3)) continue;
    let pisa = false; for (let xx = x; xx <= x + w; xx++) { const r = g_carretera(xx); if (y - 3 < r && y + al + 3 > r) pisa = true; }
    if (!pisa) c.push([x, y, w, al]);
  }
  return c;
})();

let g_mundo = null;

function g_mundoIR() {
  if (g_mundo) return g_mundo;
  const M = new Float32Array(g_MW * g_MH);
  const pivotes = [[118, 84, 40], [540, 296, 46], [586, 76, 30], [70, 300, 34]];
  for (let y = 0; y < g_MH; y++) for (let x = 0; x < g_MW; x++) {
    let v = 6.4 + (g_vn(x / 90, y / 90, 1) - 0.5) * 3 + (g_vn(x / 13, y / 13, 2) - 0.5) * 1.3;
    const duna = g_vn(x / 110, y / 110, 3);
    if (duna > 0.5) { const r = Math.sin(x * 0.15 + y * 0.07 + g_vn(x / 40, y / 40, 4) * 6), f = Math.min(1, (duna - 0.5) * 4); v += f * (r > 0.55 ? 2.6 : r < -0.5 ? -2 : 0.5 * r); }
    else { const s = h(x, y, 5); if (s > 0.9) v += 1.6; else if (s < 0.08) v -= 1.6; }
    const du = Math.abs(y - g_uadi(x)); if (du < 7) v -= (7 - du) * 0.55; if (du > 4 && du < 13 && h(x >> 1, y >> 1, 6) > 0.9) v = 2.2;
    for (const [px, py, pr] of pivotes) { const d = Math.hypot(x - px, y - py); if (d < pr) v = d > pr - 1.5 ? 1.4 : 3.2 + ((d | 0) % 7 === 0 ? 0.9 : 0) + (g_vn(x / 9, y / 9, 7) - 0.5) * 1.4; }
    M[y * g_MW + x] = v;
  }
  const pon = (x, y, v) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < g_MW && y >= 0 && y < g_MH) M[y * g_MW + x] = v; };
  // el brazo de riego de cada campo circular, más templado
  for (const [px, py, pr] of pivotes) { const an = h(px, py, 9) * 6.28; for (let r = 0; r < pr - 1; r++) pon(px + Math.cos(an) * r, py + Math.sin(an) * r, 7.5); pon(px, py, 9); }
  // las huertas en franjas, junto a la carretera, antes del pueblo
  for (let k = 0; k < 6; k++) { const x0 = 150 + (k % 3) * 34, y0 = Math.round(g_carretera(x0 + 14)) + (k < 3 ? -30 : 10);
    for (let y = y0; y < y0 + 18; y++) for (let x = x0; x < x0 + 28; x++) pon(x, y, ((y - y0) >> 1) % 2 ? 3.4 : 4.6 + (k % 2) * 0.8); }
  // pistas de tierra de la carretera a los campos
  for (const [px, py] of pivotes) { const x0 = px + 20, y0 = g_carretera(x0); for (let s = 0; s <= 1; s += 0.004) pon(x0 + (px - x0) * s, y0 + (py - y0) * s, 9); }
  // las palmeras del uadi: copas frías con su sombra
  for (let k = 0; k < 40; k++) { const x = 330 + h(k, 1, 10) * 150, y = g_uadi(x) - 10 + h(k, 2, 10) * 20;
    for (let j = -2; j <= 3; j++) for (let i = -2; i <= 3; i++) { const d = Math.hypot(i, j); if (d < 2.5) pon(x + i, y + j, d < 1 ? 3 : 2); else if (d < 3.2 && i > 0 && j > 0) pon(x + i, y + j, 1.5); } }
  // la carretera (asfalto caliente) con sus arcenes
  for (let x = 0; x < g_MW; x++) { const yc = g_carretera(x); for (let d = -5; d <= 5; d++) { const ad = Math.abs(d); pon(x, yc + d, ad < 1 ? 12.6 : ad < 3 ? 11.2 - ad * 0.2 : ad < 4 ? 8.6 : M[Math.round(yc + d) * g_MW + x] - 0.6); } }
  // el pueblo: tapias, sombras, azoteas calientes con su pretil y la caja de la escalera; patios
  for (const [x, y, w, al] of g_CASAS) {
    if (w > 9) { for (let i = -3; i <= w + 3; i++) { pon(x + i, y - 3, 10); pon(x + i, y + al + 3, 10); } for (let j = -3; j <= al + 3; j++) { pon(x - 3, y + j, 10); pon(x + w + 3, y + j, 10); } }
    for (let j = 0; j <= al + 2; j++) for (let i = 0; i <= w + 2; i++) pon(x + i, y + j, 1.2);   // la sombra
    for (let j = 0; j <= al; j++) for (let i = 0; i <= w; i++) pon(x + i, y + j, i === 0 || j === 0 ? 11.4 : 10 + ((i + j) % 4 === 0 ? 0.6 : 0));
    pon(x + w - 2, y + 2, 9); pon(x + w - 1, y + 2, 9); pon(x + w - 2, y + 3, 7);
  }
  for (let i = 0; i < M.length; i++) M[i] = Math.max(0, Math.min(15, Math.round(M[i])));
  g_mundo = Uint8Array.from(M);
  return g_mundo;
}

// el recorrido de las esferas, en coordenadas de la pantalla (0–1): un zigzag de izquierda a derecha
const G_RUTA = [[-0.08, 0.62], [0.16, 0.4], [0.28, 0.66], [0.44, 0.34], [0.56, 0.62], [0.72, 0.38], [0.84, 0.6], [1.12, 0.44]];

function g_ruta(u) {
  const n = G_RUTA.length - 1, f = Math.max(0, Math.min(1, u)) * n, i = Math.min(n - 1, Math.floor(f)), a = f - i;
  const [x0, y0] = G_RUTA[i], [x1, y1] = G_RUTA[i + 1];
  return [x0 + (x1 - x0) * a, y0 + (y1 - y0) * a, Math.atan2(y1 - y0, x1 - x0)];
}

// la pantalla infrarroja dentro de [X0, Y0, X1, Y1], con k píxeles del mapa por píxel de pantalla (2 en la general, 1
// de cerca): el suelo que deriva, la vida, las esferas y la mira. Devuelve { esferas, mira }
function g_pantallaIR(R, t, X0, Y0, X1, Y1, k, o) {
  const M = g_mundoIR(), B = R.buf, w = X1 - X0 + 1, al = Y1 - Y0 + 1;
  const an = o.deriva === false ? 0.6 : 0.6 + t * 0.07, cx = 320 + 46 * Math.cos(an), cy = 180 + 34 * Math.sin(an);
  const ox = Math.round(cx - w * k / 2), oy = Math.round(cy - al * k / 2), fr = Math.floor(t * 12), banda = ((t * 22) % (al + 40)) - 20;
  for (let sy = 0; sy < al; sy++) {
    const fila = (oy + sy * k) * g_MW, dy = (sy - al / 2) / (al / 2), en = Math.abs(sy - banda) < 3 ? 1 : 0;
    for (let sx = 0; sx < w; sx++) {
      const dx = (sx - w / 2) / (w / 2), d = dx * dx * 0.8 + dy * dy;
      let v = M[fila + ox + sx * k] + en - (d > 0.62 ? (d > 1.2 ? 3 : d > 0.9 ? 2 : 1) : 0) - (k === 1 ? Math.round(Math.max(0, (sx - w + 70) / 70) * Math.max(0, (40 - sy) / 40) * 4) : 0);
      const g = h(sx, sy, fr); if (g > 0.93) v++; else if (g < 0.05) v--;
      B[(Y0 + sy) * 320 + X0 + sx] = G_IR[v < 0 ? 0 : v > 15 ? 15 : v];
    }
  }
  const S = (wx, wy) => [X0 + (wx - ox) / k, Y0 + (wy - oy) / k];
  const pon = (wx, wy, v) => { const [x, y] = S(wx, wy); R.pset(Math.round(x), Math.round(y), G_IR[v]); };
  R.recorte([X0, Y0, X1, Y1]);
  if (o.vida !== false) {
    // el coche por la carretera: el motor blanco y la estela de calor detrás
    for (const [base, vel, dir] of [[60, 15, 1], [500, 11, -1]]) {
      const wx = ((base + t * vel * dir) % 600 + 600) % 600 + 20, wy = g_carretera(wx) + (dir > 0 ? 1 : -1);
      for (let i = 1; i <= 9; i++) pon(wx - dir * (i + 2), g_carretera(wx - dir * (i + 2)) + (dir > 0 ? 1 : -1), Math.max(7, 12 - Math.floor(i / 2)));
      for (let j = -1; j <= 1; j++) for (let i = -2; i <= 2; i++) pon(wx + i * dir, wy + j, i === 2 ? 15 : Math.abs(j) === 1 && Math.abs(i) === 2 ? 11 : 13);
    }
    // la gente del pueblo, que va y viene entre las casas (puntos tibios de un píxel o dos)
    for (let i = 0; i < 9; i++) { const [x, y, cw, ch] = g_CASAS[(i * 3) % g_CASAS.length], f = t * (0.25 + h(i, 1, 12) * 0.3) + i;
      const px = x + cw / 2 + Math.sin(f) * (cw / 2 + 5), py = y + ch + 4 + Math.cos(f * 0.7) * 2; pon(px, py, 14); if (k === 1) pon(px, py - 1, 12); }
    // el rebaño del uadi, que pace y se mueve despacio
    for (let i = 0; i < 11; i++) { const bx = 250 + Math.sin(t * 0.1) * 8 + h(i, 1, 13) * 26 + Math.sin(t * 0.8 + i) * 1.2, by = g_uadi(250) - 16 + h(i, 2, 13) * 12;
      pon(bx, by, 12); if (k === 1) pon(bx + 1, by, 11); }
    // el fuego de un patio y su humo tibio que se lleva el viento
    const [fx, fy] = g_CASAS[5]; pon(fx - 2, fy + 2, 15);
    for (let i = 0; i < 14; i++) { const s = (t * 0.6 + i / 14) % 1, x = fx - 2 + s * 18 + Math.sin(s * 9 + t) * 1.5, y = fy + 2 - s * 10; if (h(i, fr >> 2, 14) > 0.3) pon(x, y, Math.round(11 - s * 4)); }
  }
  // las seis esferas: cada una sigue el mismo zigzag un poco detrás de la anterior, con un balanceo lateral
  const u = o.esferas ?? 0, esferas = [];
  if (u > 0 && u < 1) {
    for (let i = 0; i < 6; i++) {
      const [nx, ny, rumbo] = g_ruta(u - i * 0.016), lat = [0, 0.7, -0.7, 0.25, -0.4, 0.6][i] * (k === 1 ? 11 : 5) + Math.sin(t * 3 + i * 1.7) * (k === 1 ? 1.5 : 0.7);
      const x = Math.round(X0 + nx * w - Math.sin(rumbo) * lat), y = Math.round(Y0 + ny * al + Math.cos(rumbo) * lat);
      esferas.push([x, y]);
      if (k === 1) {
        for (let j = -5; j <= 5; j++) for (let ii = -5; ii <= 5; ii++) { const d = Math.hypot(ii, j); if (d < 5.2 && d >= 3.4 && (ii + j) % 2 === 0) R.pset(x + ii, y + j, G_IR[11]); }
        R.disco(x, y, 3, G_IR[13]); R.disco(x, y, 2, G_IR[15]); R.pset(x - 1, y - 1, hex('#ffffff'));
      } else {
        R.disco(x, y, 2, G_IR[11]);
        R.disco(x, y, 1, G_IR[15]); R.pset(x + 1, y + 1, G_IR[13]); R.pset(x - 1, y - 1, hex('#ffffff'));
      }
    }
  }
  // la mira: la cruz del centro, los corchetes de las esquinas y la caja que busca o sigue al grupo
  const hud = hex('#eef2f0'), sombra = hex('#1a1a1a'), s = k === 1 ? 2 : 1;
  const linea = (x0, y0, x1, y1, c = hud) => { R.linea(x0 + 1, y0 + 1, x1 + 1, y1 + 1, sombra); R.linea(x0, y0, x1, y1, c); };
  const mx = Math.round(X0 + w / 2), my = Math.round(Y0 + al / 2), L = 5 * s, gap = 2 * s;
  linea(mx - gap - L, my, mx - gap, my); linea(mx + gap, my, mx + gap + L, my); linea(mx, my - gap - L, mx, my - gap); linea(mx, my + gap, mx, my + gap + L);
  const ci = 4 * s, cl = 6 * s;
  for (const [ex, ey, sx, sy] of [[X0 + ci, Y0 + ci, 1, 1], [X1 - ci, Y0 + ci, -1, 1], [X0 + ci, Y1 - ci, 1, -1], [X1 - ci, Y1 - ci, -1, -1]]) {
    const c = k === 1 && sx < 0 && sy > 0 ? G_IR[9] : hud;   // de cerca, el de arriba a la derecha (la zona de Atom), apagado
    linea(ex, ey, ex + sx * cl, ey, c); linea(ex, ey, ex, ey + sy * cl, c);
  }
  let bx = mx, by = my, bt = (6 + Math.sin(t * 2.2) * 1) * s;
  if (esferas.length && o.sigue !== false) { const lag = (u - 0.95) * 30; bx = Math.round(esferas.reduce((a, e) => a + e[0], 0) / 6); by = Math.round(esferas.reduce((a, e) => a + e[1], 0) / 6); bt = (k === 1 ? 28 : 13); if (lag > 0) bt += lag * 4; }
  bx = Math.max(X0 + bt + 2, Math.min(X1 - bt - 2, bx)); by = Math.max(Y0 + bt + 2, Math.min(Y1 - bt - 2, by));
  const cb = 3 * s;
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const ex = bx + sx * bt, ey = by + sy * bt; linea(ex, ey, ex - sx * cb, ey); linea(ex, ey, ex, ey - sy * cb); }
  // el punto de grabación, que parpadea
  if (Math.floor(t * 1.6) % 2 === 0) { R.disco(X0 + ci + 2 * s + 2, Y1 - ci - 3 * s - 4, s, hud); }
  if (k === 1) {
    // la cinta de rumbo: rayitas que corren con la órbita (sin cifras)
    const off = Math.round(an * 60) % 10;
    for (let x = X0 + 70; x <= X1 - 70; x++) if ((x + off) % 10 === 0) linea(x, Y1 - 12, x, Y1 - ((x + off) % 30 === 0 ? 17 : 14));
    linea(mx, Y1 - 20, mx, Y1 - 19); R.pset(mx - 1, Y1 - 20, hud); R.pset(mx + 1, Y1 - 20, hud);
  }
  R.recorte(null);
  return { esferas, mira: [bx, by] };
}

function g_sensorFijo(R) {
  const S = G_S, P = R.pset;
  // el techo de placas perforadas (tranquilo bajo la barra del año)
  for (let y = 0; y < 20; y++) for (let x = 0; x < 320; x++) {
    let c = g_mix(S.techoS, S.techo, y / 20);
    if (x % 40 === 0 || y === 10) c = S.techoS; else if ((x % 3 === 1) && (y % 3 === 1)) c = g_mix(c, S.negro, 0.35);
    P(x, y, c);
  }
  // la bandeja de cables y la tira de luz azul que cae sobre la pared
  R.rect(0, 15, 319, 15, S.consolaS); R.rect(0, 16, 319, 16, S.consola); R.rect(0, 18, 319, 19, S.negro);
  for (let x = 0; x < 320; x += 23) R.rect(x, 15, x + 1, 19, S.consolaL);
  for (let x = 0; x < 320; x++) { const c = Math.sin(x * 0.07) * 1.5 + Math.sin(x * 0.19) * 0.6; P(x, 17 + (c > 0.9 ? 1 : 0), hex('#1a3a2a')); P(x, 17, x % 13 < 4 ? hex('#5a2a2a') : hex('#2a3a5a')); }
  for (let x = 30; x <= 290; x++) { P(x, 20, x % 4 === 0 ? S.azulL : S.azul); P(x, 21, S.negro); }
  // la pared de paneles acolchados, con los pespuntes en rombo, la trama de la tela y la luz de la pantalla
  const glow = hex('#9aa6b0');
  for (let y = 22; y < 112; y++) for (let x = 0; x < 320; x++) {
    const px = (x + 8) % 34, py = (y - 22) % 30;
    let c = S.pared;
    if (px === 0 || py === 0) c = S.paredS;
    else if (px === 1 || py === 1) c = S.paredL;
    else if (px === 33 || py === 29) c = g_mix(S.pared, S.paredS, 0.6);
    else if (((px + py) % 10 === 0 || (px - py + 100) % 10 === 0) && (x + y) % 2 === 0) c = g_mix(S.pared, S.paredS, 0.7);
    else if (h(x, y, 12) > 0.72) c = g_mix(S.pared, S.paredL, 0.5);
    const d = Math.hypot((x - 180) * 0.8, (y - 70) * 1.2), az = Math.max(0, (32 - y) / 12);
    c = g_mix(c, glow, Math.max(0, 0.3 - d / 420)); c = g_mix(c, S.azul, az * 0.25);
    if (y > 104) c = g_mix(c, S.negro, (y - 104) / 10);
    P(x, y, c);
  }
  // la tablilla con la lista de comprobación (renglones sin letras) y el teléfono rojo con su cable rizado
  R.rect(4, 46, 18, 72, hex('#5a4a36')); R.rect(5, 49, 17, 71, S.papelG); R.rect(5, 49, 17, 49, hex('#d8d8ce')); R.rect(8, 44, 14, 48, S.borde); R.rect(9, 45, 13, 46, S.filo);
  for (let y = 52; y < 70; y += 3) R.linea(7, y, 7 + 4 + Math.round(h(y, 1, 15) * 6), y, hex('#6a6a64'));
  for (let y = 52; y < 70; y += 3) P(6, y, h(y, 2, 15) > 0.4 ? hex('#3a8a4a') : hex('#8a8a82'));
  R.rect(19, 47, 19, 72, S.negro);
  R.rect(5, 80, 16, 97, hex('#8a1e18')); R.rect(5, 80, 16, 81, hex('#c8463a')); R.rect(5, 80, 5, 97, hex('#b83a30')); R.rect(16, 80, 16, 97, hex('#4a0e0a'));
  R.rect(3, 82, 6, 95, hex('#a82a22')); R.rect(3, 82, 3, 95, hex('#d85a4a')); R.rect(3, 82, 6, 83, hex('#5a120e'));
  for (let y = 85; y < 93; y += 2) R.linea(9, y, 13, y, hex('#4a0e0a'));
  for (let y = 96; y < 112; y++) P(4 + Math.round(Math.sin(y * 1.6) * 1.2), y, hex('#2a0806'));
  R.rect(17, 81, 18, 97, S.negro);
  // los dos monitores de la izquierda, en su barra
  R.rect(58, 28, 61, 112, S.consolaS); R.rect(58, 28, 58, 112, S.consola);
  for (const [y0, y1] of [[34, 66], [70, 106]]) {
    R.rect(23, y0 + 1, 99, y1 + 1, S.negro);
    R.rect(22, y0, 98, y1, S.consola); R.rect(22, y0, 98, y0, S.borde); R.rect(22, y0, 22, y1, S.consolaL); R.rect(98, y0, 98, y1, S.consolaS); R.rect(22, y1, 98, y1, S.consolaS);
    R.rect(24, y0 + 2, 96, y1 - 2, S.negro);
    P(95, y1 - 1, S.verde); P(93, y1 - 1, S.consolaS);
  }
  // el marco de la pantalla grande: biselado, con sus tornillos, su sombra en la pared y el piloto
  R.rect(107, 27, 257, 117, g_mix(S.pared, S.negro, 0.5));
  R.rect(105, 25, 255, 115, S.consola);
  R.rect(105, 25, 255, 25, S.filo); R.rect(105, 26, 255, 26, S.borde); R.rect(105, 25, 105, 115, S.borde); R.rect(106, 25, 106, 115, S.consolaL);
  R.rect(255, 25, 255, 115, S.consolaS); R.rect(105, 115, 255, 115, S.negro); R.rect(105, 111, 255, 114, S.consolaS);
  for (const [x, y] of [[107, 27], [253, 27], [107, 113], [253, 113]]) { P(x, y, S.filo); }
  R.rect(109, 29, 251, 111, S.negro);
  R.rect(170, 112, 190, 113, S.panel); R.rect(170, 112, 190, 112, S.consolaL);
  // el armario de equipos de la derecha (con su costado en sombra, porque lo vemos desde la izquierda)
  R.rect(258, 48, 262, 150, S.consolaS); for (let y = 50; y < 150; y += 4) P(260, y, S.consola);
  R.rect(262, 48, 316, 150, S.panel); R.rect(262, 48, 316, 49, S.consolaL); R.rect(262, 48, 263, 150, S.borde); R.rect(315, 48, 316, 150, S.consolaS);
  for (let y = 51; y < 145; y += 3) { P(265, y, S.negro); P(313, y, S.negro); }
  // paneles de conexión con sus cables
  R.rect(267, 52, 311, 58, S.consolaS);
  for (let x = 269; x < 310; x += 3) { R.rect(x, 54, x + 1, 55, S.negro); }
  const cables = [hex('#3a7ac8'), hex('#e8c040'), hex('#c8463a'), hex('#4ae06a'), hex('#d8d8d8')];
  for (let i = 0; i < 9; i++) { const x = 270 + i * 4 + (i % 2), c = cables[i % 5]; for (let s = 0; s < 1; s += 0.05) { const xx = x + s * (312 - x) * 0.3, yy = 56 + Math.sin(s * 3.1) * (3 + i % 3); P(Math.round(xx), Math.round(yy), c); } }
  // un servidor con pilotos (que parpadean, en lo vivo), las bahías de discos, el ventilador, otro servidor, el cajón
  R.rect(267, 61, 311, 68, S.consola); R.rect(267, 61, 311, 61, S.consolaL); R.rect(267, 68, 311, 68, S.negro);
  R.rect(267, 70, 311, 77, S.consola); for (let x = 269; x < 310; x += 5) { R.rect(x, 71, x + 3, 76, S.consolaS); P(x + 1, 72, S.borde); R.rect(x + 1, 74, x + 2, 74, S.negro); }
  R.rect(267, 79, 311, 94, S.consolaS); R.rect(267, 79, 311, 79, S.consolaL);
  for (let y = 81; y < 93; y += 2) for (let x = 296; x < 310; x++) P(x, y, S.negro);
  R.disco(283, 86, 7, S.negro); for (let a = 0; a < 6.28; a += 0.2) P(Math.round(283 + Math.cos(a) * 7), Math.round(86 + Math.sin(a) * 7), S.borde);
  R.rect(267, 96, 311, 103, S.consola); R.rect(267, 96, 311, 96, S.consolaL);
  R.rect(267, 105, 311, 112, S.consola); R.rect(267, 105, 311, 105, S.consolaL); R.rect(284, 108, 294, 109, S.borde); R.rect(284, 109, 294, 109, S.negro);
  // el SAI: rejilla inclinada y el gran botón
  R.rect(267, 115, 311, 143, S.consolaS); R.rect(267, 115, 311, 115, S.consolaL);
  for (let y = 118; y < 141; y++) for (let x = 270; x < 300; x++) if ((x + y) % 4 === 0) P(x, y, S.negro);
  R.disco(305, 122, 3, S.consola); R.anillo?.(305, 122, 3, S.borde);
  R.rect(262, 145, 316, 150, S.negro); R.rect(266, 150, 268, 151, S.negro); R.rect(310, 150, 312, 151, S.negro);
  // la consola: el panel inclinado con sus módulos, interruptores de palanca, pulsadores y ruedas
  for (let y = 112; y < 128; y++) for (let x = 0; x < 260; x++) {
    const u = (y - 112) / 16; let c = g_mix(S.consolaS, S.panel, u);
    if ([40, 128, 150, 236].includes(x)) c = S.negro; else if ([41, 129, 151, 237].includes(x)) c = S.consolaL;
    else if (h(x, y, 16) > 0.9) c = g_mix(c, S.consola, 0.6);
    P(x, y, c);
  }
  R.rect(0, 112, 259, 112, S.borde);
  for (let i = 0; i < 9; i++) { const x = 4 + i * 4; P(x, 116, S.negro); P(x, 115, i % 3 ? S.filo : S.consolaL); P(x, 117, S.consolaL); }
  for (let i = 0; i < 6; i++) { const x = 100 + i * 4; P(x, 116, S.negro); P(x, i % 2 ? 115 : 117, S.filo); }
  for (const [x, y] of [[12, 123], [22, 123], [32, 123], [110, 123], [120, 123], [214, 123], [226, 123]]) { R.disco(x, y, 2, S.consolaL); P(x, y, S.negro); P(x - 1, y - 1, S.filo); P(x + 1, y - 1, S.negro); }
  // las tapas de los visores pequeños (lo de dentro, en lo vivo)
  for (const [x0, x1] of [[56, 92], [160, 198]]) { R.rect(x0 - 1, 113, x1 + 1, 123, S.negro); R.rect(x0 - 1, 124, x1 + 1, 124, S.consolaL); }
  for (const x of [134, 140, 146, 202, 208, 214, 220, 226, 242, 248]) { R.rect(x, 115, x + 3, 117, S.negro); R.rect(x, 115, x + 3, 115, S.consolaS); }
  // la mesa: superficie mate con desgaste, la luz de la pantalla y dos charcos de luz cálida de los flexos
  for (let y = 128; y < 135; y++) for (let x = 0; x < 260; x++) {
    let c = g_mix(S.consola, S.consolaS, (y - 128) / 10);
    if (h(x, y, 17) > 0.86) c = g_mix(c, S.consolaL, 0.4);
    c = g_mix(c, glow, Math.max(0, 0.18 - Math.abs(x - 180) / 500));
    for (const lx of [136, 226]) { const d = Math.hypot((x - lx) / 2.2, (y - 131)); if (d < 9) c = g_mix(c, S.calido, (1 - d / 9) * 0.45); }
    P(x, y, c);
  }
  R.rect(0, 128, 259, 128, S.consolaL);
  // los dos teclados y la bola del puesto del sensor
  for (const [x0, x1] of [[60, 92], [162, 196]]) { R.rect(x0, 129, x1, 133, S.negro); for (let y = 130; y <= 132; y++) for (let x = x0 + 1; x < x1; x++) P(x, y, (x - x0) % 3 ? (y === 130 ? S.brilloP : S.borde) : S.negro); R.rect(x0 + 8, 132, x1 - 8, 132, S.borde); }
  R.disco(203, 131, 3, S.negro); R.disco(203, 131, 2, hex('#3a4a6a')); P(202, 130, hex('#9ab0d8'));
  // papeles con renglones
  for (let i = 0; i < 3; i++) { const x = 100 + i * 3, y = 129 + (i % 2); R.rect(x, y, x + 13, y + 4, i === 2 ? hex('#d0d0c4') : S.papelG); for (let r = y + 1; r < y + 4; r += 2) R.linea(x + 1, r, x + 9 - i, r, hex('#7a7a72')); }
  // el puesto del piloto: la palanca de gases en su cuadrante y la palanca de vuelo con su empuñadura
  R.rect(22, 126, 36, 134, S.consolaS); R.rect(22, 126, 36, 126, S.consolaL); R.rect(28, 127, 30, 133, S.negro);
  R.linea(29, 128, 32, 118, S.borde); R.linea(30, 128, 33, 118, S.consolaS); R.rect(30, 116, 36, 119, S.consola); R.rect(30, 116, 36, 116, S.filo); P(35, 117, S.rojo);
  R.rect(45, 131, 57, 134, S.consolaS); R.rect(45, 131, 57, 131, S.consolaL);
  R.rect(50, 121, 51, 131, S.negro); P(50, 124, S.borde);
  R.rect(47, 113, 54, 121, S.consola); R.rect(47, 113, 54, 113, S.filo); R.rect(47, 113, 47, 121, S.borde); R.rect(54, 114, 54, 121, S.negro); P(48, 118, S.rojo); P(52, 115, S.negro);
  // el mando del sensor del puesto derecho
  R.rect(144, 131, 154, 134, S.consolaS); R.rect(144, 131, 154, 131, S.consolaL); R.rect(148, 125, 150, 131, S.negro);
  R.rect(146, 119, 152, 126, S.consola); R.rect(146, 119, 152, 119, S.filo); R.rect(152, 120, 152, 126, S.negro); P(148, 121, S.negro); P(149, 121, S.consolaL);
  // la taza
  R.rect(134, 125, 140, 133, S.taza); R.rect(134, 125, 134, 133, hex('#ffffff')); R.rect(139, 126, 140, 133, hex('#9aa0a8')); R.rect(135, 125, 139, 125, hex('#3a2a1e'));
  P(141, 127, S.taza); P(142, 128, S.taza); P(142, 129, S.taza); P(141, 130, S.taza); R.rect(134, 133, 140, 134, S.negro);
  // los dos flexos: la base, el cuello curvo y la pantalla con su bombilla
  for (const [bx, hx, dir] of [[124, 132, 1], [244, 232, -1]]) {
    R.rect(bx - 3, 133, bx + 3, 134, S.negro); R.rect(bx - 2, 132, bx + 2, 132, S.consolaL);
    for (let s = 0; s <= 1; s += 0.04) { const x = bx + (hx - bx) * s, y = 132 - Math.sin(s * 2.6) * 19 - s * 4; P(Math.round(x), Math.round(y), S.borde); P(Math.round(x) + 1, Math.round(y), S.consolaS); }
    const hy = 113; R.rect(hx - 3, hy - 1, hx + 3, hy + 2, S.consola); R.rect(hx - 3, hy - 1, hx + 3, hy - 1, S.filo); R.rect(hx - 2, hy + 3, hx + 2, hy + 3, S.calido); P(hx, hy + 3, hex('#fff4d8'));
  }
  // el canto de la mesa y el frente de la consola: paneles con rejillas, pasacables y el zócalo
  R.rect(0, 135, 259, 135, S.filo); R.rect(0, 136, 259, 136, S.consolaL); R.rect(0, 137, 259, 137, S.negro);
  for (let y = 138; y < 148; y++) for (let x = 0; x < 260; x++) {
    const m = x % 52; let c = y > 145 ? S.consolaS : S.panel;
    if (m === 0) c = S.negro; else if (m === 1) c = S.consola;
    else if (y < 145 && m > 8 && m < 26 && (y - 138) % 2 === 1) c = S.negro;
    else if (h(x, y, 18) > 0.88) c = g_mix(c, S.consola, 0.6);
    P(x, y, c);
  }
  for (const x of [38, 90, 142, 194, 246]) { R.disco(x, 141, 2, S.negro); P(x, 140, S.consolaS); }
  for (let x = 0; x < 260; x++) if ((x >> 2) % 2 === 0 && (x % 52) > 30 && (x % 52) < 46) P(x, 147, hex('#6a5a1a'));
  // el suelo técnico: losetas en perspectiva, juntas, rozaduras, el reflejo de la pantalla y la sombra de la consola
  for (let y = 148; y < 180; y++) for (let x = 0; x < 320; x++) {
    const col = ((x - 160) * 34 / (y - 112)) + 1600, fc = col % 22, filas = [152, 158, 166, 176];
    let c = g_mix(S.suelo, S.sueloL, (y - 148) / 50);
    if (fc < 0.8 || filas.includes(y)) c = S.sueloS;
    else if (h(x >> 1, y, 19) > 0.93) c = g_mix(c, S.sueloL, 0.6);
    else if (h(x, y, 20) < 0.04) c = g_mix(c, S.sueloS, 0.6);
    if (x > 112 && x < 250) { const r = Math.max(0, 0.22 - (y - 150) / 110) * (0.6 + 0.4 * Math.sin(x * 0.9 + y * 0.2)); c = g_mix(c, glow, r); }
    if (y < 153) c = g_mix(c, S.negro, (153 - y) / 7);
    P(x, y, c);
  }
  // un cubrecables del armario a la consola
  for (let x = 250; x < 270; x++) { const y = 150 + Math.round((x - 250) * 0.05); P(x, y, S.consola); P(x, y + 1, S.consolaS); }
  // las dos sillas de los puestos, retiradas, de espaldas
  for (const cx of [112, 222]) g_sillaOp(R, cx, 152);
}

// una silla de operador de espaldas: respaldo de malla, asiento, reposabrazos, columna y la base de cinco radios con
// ruedas; los pies de las ruedas en y = suelo y la sombra pegada debajo
function g_sillaOp(R, cx, suelo) {
  const S = G_S, P = R.pset;
  for (let x = cx - 10; x <= cx + 10; x++) { const d = Math.abs(x - cx) / 10; P(x, suelo + 1, g_mix(S.sueloS, S.negro, 0.5)); if (d < 0.7) P(x, suelo + 2, S.sueloS); }
  for (const [dx, dy] of [[-9, 0], [9, 0], [-5, -1], [5, -1], [0, 0]]) { R.rect(cx + dx - 1, suelo - 1 + dy, cx + dx + 1, suelo + dy, S.negro); }
  R.linea(cx - 9, suelo - 2, cx + 9, suelo - 2, S.consola); R.linea(cx - 5, suelo - 3, cx + 5, suelo - 3, S.consolaL);
  R.rect(cx - 1, suelo - 10, cx + 1, suelo - 3, S.borde); R.rect(cx + 1, suelo - 10, cx + 1, suelo - 3, S.consolaS);
  R.rect(cx - 8, suelo - 13, cx + 8, suelo - 10, S.silla); R.rect(cx - 8, suelo - 13, cx + 8, suelo - 13, S.consolaL);
  R.rect(cx - 9, suelo - 18, cx - 8, suelo - 11, S.consolaS); R.rect(cx + 8, suelo - 18, cx + 9, suelo - 11, S.consolaS); R.rect(cx - 10, suelo - 18, cx - 7, suelo - 18, S.borde); R.rect(cx + 7, suelo - 18, cx + 10, suelo - 18, S.borde);
  for (let y = suelo - 31; y <= suelo - 14; y++) { const w = y < suelo - 28 ? 5 + (y - (suelo - 31)) : 7;
    for (let x = cx - w; x <= cx + w; x++) P(x, y, x === cx - w || y === suelo - 31 ? S.borde : x === cx + w ? S.negro : (x + y) % 2 === 0 ? S.consolaS : S.silla); }
  R.rect(cx - 6, suelo - 14, cx + 6, suelo - 14, S.negro);
}

function g_sensorVivo(R, t) {
  const S = G_S, P = R.pset, fr = Math.floor(t * 8);
  // la cámara de la pista: noche, estrellas, la pista con sus luces que corren, el hangar, el dron y el mecánico
  R.recorte([24, 36, 96, 64]);
  for (let y = 36; y <= 64; y++) for (let x = 24; x <= 96; x++) {
    let c = y < 49 ? g_mix(hex('#0a1220'), hex('#1e2c40'), (y - 36) / 13) : g_mix(hex('#121812'), hex('#1e241c'), (y - 49) / 15);
    if (y < 47 && h(x, y, 21) > 0.975) c = h(x, y, Math.floor(t * 2)) > 0.3 ? hex('#c8d0e0') : hex('#5a6070');
    if (y === 48 && h(x >> 2, 1, 22) > 0.4) c = hex('#0c100c');
    P(x, y, (y & 1) ? g_mix(c, S.negro, 0.18) : c);
  }
  for (let y = 49; y <= 64; y++) { const s = (y - 49) / 15, a = Math.round(48 - 2 - s * 18), b = Math.round(48 + 2 + s * 18);
    for (let x = a; x <= b; x++) P(x, y, (x === Math.round(48) && (y + fr) % 4 < 2) ? hex('#8a8e92') : hex('#2a2e32'));
    if (y % 2 === 0) { const k = (y - 49) >> 1, on = (7 - (fr % 8)) === k; P(a - 1, y, on ? hex('#ffffff') : hex('#d8b04a')); P(b + 1, y, on ? hex('#ffffff') : hex('#d8b04a')); } }
  for (let y = 42; y <= 57; y++) for (let x = 72; x <= 95; x++) { const techo = 42 + Math.abs(x - 83.5) * 0.35; if (y >= techo) P(x, y, y === Math.ceil(techo) ? hex('#4a5058') : hex('#2a3036')); }
  R.rect(78, 49, 89, 57, hex('#c8a060')); for (let x = 78; x <= 89; x++) P(x, 49, hex('#e8c888'));
  for (let y = 58; y <= 64; y++) for (let x = 76 - (y - 58); x <= 91 + (y - 58); x++) g_tinte(R, x, y, hex('#c8a060'), 0.25);
  if (Math.floor(t * 1.3) % 2 === 0) P(83, 43, S.rojo);
  R.linea(64, 60, 72, 60, hex('#b8bcc0')); R.linea(68, 58, 68, 62, hex('#d8dce0')); R.linea(63, 59, 63, 61, hex('#9aa0a8')); P(72, 59, hex('#d8dce0'));
  { const mx = 74 + Math.round((Math.sin(t * 0.6) + 1) * 8), paso = fr % 2;
    P(mx, 58, hex('#e8c0a0')); P(mx, 59, hex('#e8a040')); P(mx, 60, hex('#e8a040')); P(mx - 1, 61 + paso, hex('#3a4a6a')); P(mx + 1, 62 - paso, hex('#3a4a6a')); }
  R.recorte(null);
  for (let i = 0; i < 6; i++) g_tinte(R, 26 + i, 38 + i, hex('#ffffff'), 0.08);
  // el radar: barrido con su estela, anillos, ecos que se encienden y se apagan; barras y una onda
  const cx = 42, cy = 88, rr = 13, ang = (t * 1.6) % 6.283;
  for (let y = 72; y <= 104; y++) for (let x = 24; x <= 96; x++) {
    let c = hex('#06140c');
    const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy);
    if (d <= rr) {
      if (Math.abs(d - rr) < 0.6 || Math.abs(d - 9) < 0.5 && (x + y) % 2 === 0 || Math.abs(d - 5) < 0.5 && (x + y) % 2 === 0 || (dx === 0 || dy === 0) && (x + y) % 2 === 0) c = hex('#145a2a');
      const a = Math.atan2(dy, dx), diff = ((ang - a) % 6.283 + 6.283) % 6.283;
      if (diff < 1.4) c = g_mix(c, S.verde, (1 - diff / 1.4) * 0.6);
    }
    P(x, y, c);
  }
  for (let i = 0; i < 6; i++) { const a = h(i, 1, 23) * 6.283 + t * 0.03, r = 4 + h(i, 2, 23) * 8, x = Math.round(cx + Math.cos(a) * r), y = Math.round(cy + Math.sin(a) * r), diff = ((ang - a) % 6.283 + 6.283) % 6.283;
    if (diff < 4) { const c = g_mix(hex('#c8ffd8'), hex('#0e3a1e'), diff / 4); P(x, y, c); if (diff < 1) { P(x + 1, y, c); P(x, y + 1, c); } } }
  for (let i = 0; i < 7; i++) { const alto = Math.round(4 + (Math.sin(t * (1.3 + i * 0.4) + i) + 1) * 5), x = 62 + i * 4;
    for (let y = 92 - alto; y <= 92; y++) { P(x, y, i === 4 ? S.ambar : S.verde); P(x + 1, y, i === 4 ? S.ambarS : S.verdeS); } }
  for (let x = 60; x <= 94; x++) { const y = Math.round(98 + Math.sin(x * 0.5 - t * 5) * 2 + (h(x + fr, 1, 24) - 0.5) * 1.5); P(x, y, S.verde); }
  R.linea(60, 95, 94, 95, hex('#145a2a'));
  // los pilotos del armario: dos filas que parpadean a su ritmo, el ventilador que gira, el botón del SAI
  for (let i = 0; i < 10; i++) { const on = h(i, Math.floor(t * (2 + i % 3)), 25) > 0.35; P(270 + i * 4, 64, on ? (i % 4 === 3 ? S.ambar : S.verde) : S.verdeS); P(270 + i * 4, 66, i % 5 === 0 ? S.azulL : S.consolaS); }
  for (let i = 0; i < 8; i++) { const on = h(i, Math.floor(t * 3 + i * 0.5), 26) > 0.5; P(270 + i * 5, 99, on ? S.verde : S.verdeS); P(272 + i * 5, 100, i === 6 && Math.floor(t * 2) % 2 ? S.rojo : S.consolaS); }
  for (let k = 0; k < 4; k++) { const a = t * 11 + k * 1.571; R.linea(283, 86, Math.round(283 + Math.cos(a) * 6), Math.round(86 + Math.sin(a) * 6), S.borde); R.linea(283, 86, Math.round(283 + Math.cos(a - 0.3) * 5), Math.round(86 + Math.sin(a - 0.3) * 5), S.consola); }
  R.disco(283, 86, 1, S.consolaL);
  P(305, 122, g_mix(S.azul, S.azulL, (Math.sin(t * 2) + 1) / 2)); P(304, 122, S.azul);
  // los pulsadores del panel: unos fijos, otros que parpadean
  const botones = [134, 140, 146, 202, 208, 214, 220, 226, 242, 248];
  botones.forEach((x, i) => { const c = [S.verde, S.ambar, S.verde, S.rojo, S.azulL][i % 5], on = i % 3 === 0 ? true : h(i, Math.floor(t * (1 + i % 2)), 27) > 0.4;
    R.rect(x + 1, 116, x + 2, 116, on ? c : g_mix(c, S.negro, 0.75)); });
  for (let i = 0; i < 9; i++) P(4 + i * 4, 119, h(i, Math.floor(t * 1.5), 28) > 0.5 ? S.verde : S.verdeS);
  // los dos visores: el horizonte artificial que se mece y una onda que corre
  { const inc = Math.sin(t * 0.9) * 0.25, alt = Math.sin(t * 0.5) * 1.5;
    for (let y = 114; y <= 122; y++) for (let x = 56; x <= 92; x++) { const yh = 118 + alt + (x - 74) * inc; P(x, y, y < yh ? hex('#1a3a5a') : hex('#3a2a1a')); }
    R.linea(68, 118, 72, 118, S.ambar); R.linea(76, 118, 80, 118, S.ambar); P(74, 118, S.ambar); P(74, 117, S.ambar); }
  for (let x = 160; x <= 198; x++) { for (let y = 114; y <= 122; y++) P(x, y, (y === 118 && x % 2 === 0) ? hex('#0e3a2a') : hex('#061a14')); const y = Math.round(118 + Math.sin(x * 0.45 - t * 4) * 2.5 * Math.sin(x * 0.07 + t)); P(x, y, hex('#4ac8c8')); }
  // el piloto del marco y el punto rojo de grabación
  P(246, 113, S.verde); if (Math.floor(t * 1.6) % 2 === 0) P(242, 113, S.rojo);
  // el vapor de la taza, que sube y se mece
  for (let i = 0; i < 10; i++) { const s = ((t * 0.5 + i / 10) % 1), y = Math.round(124 - s * 14), x = Math.round(137 + Math.sin(s * 7 + t * 1.5 + (i % 2) * 2) * (1 + s * 2)); g_tinte(R, x, y, hex('#c8ccd0'), 0.4 * (1 - s)); }
  // motas de polvo en la luz de la pantalla
  for (let i = 0; i < 12; i++) { const x = Math.round(118 + ((h(i, 1, 29) * 130 + t * (1 + i % 3)) % 130)), y = Math.round(118 + ((h(i, 2, 29) * 30 + Math.sin(t * 0.7 + i) * 3) % 30)); g_tinte(R, x, y, hex('#aab4be'), 0.35); }
}

function g_sensorCercaFijo(R) {
  const S = G_S, P = R.pset;
  // la pared de arriba y de los lados, oscura y tranquila
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const px = (x + 14) % 34, py = y % 30; let c = g_mix(S.paredS, S.pared, 0.5);
    if (px === 0 || py === 0) c = S.negro; else if (((px + py) % 10 === 0) && (x + y) % 2 === 0) c = S.paredS;
    P(x, y, c);
  }
  // el marco: biselado, con los tornillos (los de arriba a la derecha, apagados) y el panel de abajo
  R.rect(4, 13, 316, 166, S.consola);
  R.rect(4, 13, 316, 13, S.filo); R.rect(4, 14, 316, 14, S.borde); R.rect(4, 13, 4, 166, S.borde); R.rect(5, 13, 5, 166, S.consolaL);
  R.rect(316, 13, 316, 166, S.negro); R.rect(315, 14, 315, 166, S.consolaS); R.rect(4, 162, 316, 166, S.consolaS); R.rect(4, 166, 316, 166, S.negro);
  for (let x = 6; x < 315; x++) for (let y = 15; y < 162; y++) if (h(x, y, 30) > 0.93) P(x, y, g_mix(S.consola, S.consolaL, 0.4));
  for (const [x, y, c] of [[7, 16, S.filo], [313, 16, S.consolaL], [7, 160, S.filo], [313, 160, S.filo]]) { P(x, y, c); P(x + 1, y + 1, S.negro); }
  R.rect(9, 19, 311, 161, S.negro);
  R.rect(140, 163, 180, 164, S.panel); R.rect(140, 163, 180, 163, S.consolaL);
  // el canto de la consola: el filo de luz, los pulsadores, la tapa roja, el teclado, la bola
  for (let y = 167; y < 180; y++) for (let x = 0; x < 320; x++) {
    let c = g_mix(S.consolaL, S.consolaS, (y - 167) / 13);
    c = g_mix(c, hex('#9aa6b0'), Math.max(0, 0.25 - (y - 167) / 40) * (1 - Math.abs(x - 160) / 260));
    if (h(x, y, 32) > 0.9) c = g_mix(c, S.consola, 0.6);
    P(x, y, c);
  }
  R.rect(0, 167, 319, 167, S.filo); R.rect(0, 168, 319, 168, S.consola);
  for (let i = 0; i < 16; i++) { const x = 96 + i * 8; R.rect(x, 170, x + 4, 172, S.negro); R.rect(x, 170, x + 4, 170, S.consolaS); }
  R.rect(228, 169, 236, 174, hex('#8a1e18')); R.rect(228, 169, 236, 169, hex('#e8584a')); for (let x = 229; x < 236; x += 2) R.linea(x, 171, x + 1, 173, hex('#5a120e'));
  for (let y = 175; y < 180; y++) for (let x = 56; x < 124; x++) P(x, y, (x % 4 === 0 || y === 177) ? S.negro : y === 175 ? S.brilloP : S.borde);
  R.disco(262, 175, 4, S.negro); R.disco(262, 175, 3, hex('#3a4a6a')); P(261, 173, hex('#c8d8f0')); P(260, 174, hex('#7a90b8'));
  for (const x of [200, 212]) { R.disco(x, 174, 2, S.consolaL); P(x, 174, S.negro); P(x - 1, 173, S.filo); }
}

function g_sensorCercaVivo(R, t) {
  const S = G_S, P = R.pset;
  for (let i = 0; i < 5; i++) P(146 + i * 7, 163, h(i, Math.floor(t * 2), 33) > 0.4 ? (i === 2 ? S.ambar : S.verde) : S.verdeS);
  for (let i = 0; i < 16; i++) { const x = 96 + i * 8, on = i % 4 === 1 || h(i, Math.floor(t * 1.2 + i * 0.3), 34) > 0.6, c = [S.verde, S.ambar, S.azulL, S.verde][i % 4]; R.rect(x + 1, 171, x + 3, 171, on ? c : g_mix(c, S.negro, 0.75)); }
  // el reflejo de la pantalla en el canto, que tiembla con la imagen
  for (let x = 20; x < 300; x += 2) g_tinte(R, x, 168, hex('#c8d0d8'), 0.12 + 0.08 * Math.sin(x * 0.2 + t * 3));
}

// analisis(R, t, o): LA OFICINA DEL AARO, HOY: una sala sin ventanas, luz fría de fluorescentes y el brillo de las
// pantallas. o.encuadre 'sala' (el único). Cámara 'general': el techo de placas con dos plafones (uno parpadea), la pared
// de paneles acústicos con el emblema (un círculo con una estrella, sin letras) y el reloj; a la izquierda la PUERTA con
// su ventanuco (por el pasillo pasa alguien de vez en cuando) y la señal de salida (un pictograma), y delante el puesto
// con tres monitores (una gráfica que se dibuja, un mapa con un punto que late, miniaturas de vídeo; sin texto), la
// silla y una taza que humea; en el centro, LA PARED DE CASOS (x 60–240, y 40–110): un corcho con catorce fotos borrosas
// de luces (naranjas, blancas y rojas, que laten), hilos rojos entre chinchetas, fichas y notas; delante, LA MESA LARGA de
// trabajo (x 92–222) con una caja de carpetas sin clasificar y cinco sitios para montones; a la derecha, la pantalla con
// el mapa del mundo (x 250–312, y 50–92), la mesita con la LÁMPARA de flexo y EL ARCHIVADOR gris de cuatro cajones.
// Opciones (todas 0–1 salvo lo que se diga):
//   o.iconos: junto a diez de las catorce fotos aparecen, una tras otra, TARJETAS CON SU ICONO (globo, dron, pájaro,
//     satélite, bengala que cae de un avión, reflejo) y esa luz se apaga; las cuatro que quedan siguen brillando y laten
//     más fuerte. o.tipo 'bengala' (u otro): todas las tarjetas, de ese tipo.
//   o.montones: las carpetas salen de la caja y crecen los cinco montones (globo, dron, pájaro, satélite, reflejo), cada uno
//     con su tarjeta de pie encima; a la vez crece un montón pequeño aparte bajo la lámpara (con una tarjeta «?»).
//   o.cajon: el cajón de arriba del archivador se abre (sale hacia nosotros y deja ver las pestañas de las carpetas);
//     o.tiembla true: el archivador vibra (el cajón que no cierra); o.vuelan: las carpetas y hojas salen disparadas del
//     cajón en abanico y caen al suelo, donde quedan (gag 7).
// Cámara 'cerca' (otra composición): LA PANTALLA GRANDE (x 60–260, y 20–120) con la noche del desierto, las estrellas, las
//   colinas y DOCE LUCES que tiemblan como en un vídeo, la barra de tiempo con su cursor y una retícula verde que sigue
//   una luz; a la izquierda un trozo del corcho con fotos e hilos, a la derecha una pizarra blanca con círculos y
//   flechas; abajo LA MESA (encimera y 136–145, frente hasta 161) con teclado, ratón, taza, carpetas y dos monitores. o.iconos
//   pone LA BENGALA (o.tipo) junto a siete de las doce luces (el 60 %), que se apagan; las cinco restantes (el 40 %) siguen
//   brillando (tarjetas de 18 px, h_tarjeta con escala 2). El analista, de espaldas delante de la mesa (suelo 176).
// Devuelve { encuadre, camara, suelo, libre, pared, … } con la geometría (ver las claves abajo).
const h_CACHE = new WeakMap();

// la capa fija de cada cámara: se pinta una vez por lienzo en un búfer y se copia entera en cada fotograma
function h_fijo(R, clave, dibuja) {
  let m = h_CACHE.get(R); if (!m) h_CACHE.set(R, (m = {}));
  if (!m[clave]) { const b = R.nuevo(), prev = R.usar(b); dibuja(); R.usar(prev); m[clave] = b; }
  R.copiar(m[clave]);
}

// mezcla dos colores (a = 0 deja c, a = 1 da d)
function h_mez(c, d, a) {
  const r = c & 255, g = (c >> 8) & 255, b = (c >> 16) & 255;
  return (0xff000000 | (Math.round(b + (((d >> 16) & 255) - b) * a) << 16) | (Math.round(g + (((d >> 8) & 255) - g) * a) << 8) | Math.round(r + ((d & 255) - r) * a)) >>> 0;
}

// tiñe un rectángulo hacia un color (paso 2: en tramado, la mitad de los píxeles)
function h_velo(R, x0, y0, x1, y1, col, a, paso = 1) {
  for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) if (paso === 1 || (x + y) % paso === 0) R.pset(x, y, h_mez(R.pget(x, y), col, a));
}

// una sombra elíptica sobre lo que ya hay (oscurece)
function h_sombra(R, cx, cy, rx, ry, f = 0.35) {
  for (let j = -ry; j <= ry; j++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (j / (ry + 0.5)) ** 2))); for (let x = cx - w; x <= cx + w; x++) { const y = cy + j; if (x >= 0 && x < 320 && y >= 0 && y < 180) R.pset(x, y, h_mez(R.pget(x, y), C.k, f * (1 - 0.5 * Math.abs(j) / (ry + 1)))); } }
}

const H = pal({
  pared: '#3a4558', paredS: '#2c3546', paredL: '#4a576c', paredJ: '#252d3c', zocalo: '#1e2430', zocaloL: '#3a4456',
  techo: '#58606e', techoS: '#4a5260', techoJ: '#3c4350', difusor: '#c8dce0',
  moq: '#3a404e', moqS: '#2c313c', moqL: '#4a5160', moqJ: '#323744', moqP: '#525a6c',
  corcho: '#b07e52', corchoS: '#8a5e3a', corchoL: '#cc9a68', marco: '#4a3424', marcoL: '#6e5038',
  foto: '#0c1020', foto2: '#182238', fotoH: '#24304a', borde: '#e8e4da', hilo: '#d42a2a', hiloS: '#8e1c1c',
  ficha: '#ece6d6', fichaS: '#b8b0a0', nota: '#f0d860', notaS: '#c8b040', notaR: '#f0a0b8',
  mesa: '#8c8e96', mesaL: '#b0b2ba', mesaS: '#5c5e68', mesaD: '#3a3c46', panel: '#4a4e5a',
  manila: '#d8b878', manilaS: '#a8884a', manilaL: '#f0d8a0',
  archi: '#7c8490', archiL: '#a4acb8', archiS: '#545a66', archiD: '#363a44',
  pant: '#0e1a24', pantL: '#4ac8c8', pantV: '#5ae87a', marcoP: '#14161c', marcoPL: '#2e323c',
  luzC: '#fff2c0', luzCS: '#e8c870', pizarra: '#eef0f2', pizarraS: '#c8ccd4',
  azulTar: '#3a78d8', verdeTar: '#3a9a4a', moradoTar: '#8a5ac8', grisTar: '#6a7280', naranjaTar: '#e8782a', amarTar: '#d8b020',
});

// los colores de las luces de las fotos y de la pantalla: [núcleo, halo, halo exterior]
const H_LUZ = { naranja: [hex('#fff0c0'), hex('#ff9a3a'), hex('#a8481a')], blanca: [hex('#ffffff'), hex('#c8dcf0'), hex('#5a6a8a')], roja: [hex('#ffd0c8'), hex('#ff4a3a'), hex('#8a1e1e')] };

// el color del borde de cada tarjeta, por tipo
const H_TAR = { globo: 'azulTar', dron: 'grisTar', pajaro: 'verdeTar', satelite: 'moradoTar', bengala: 'naranjaTar', reflejo: 'amarTar' };

// la capa fija de la cámara general: techo, pared, puerta, corcho con sus marcos de fotos, hilos y fichas, muebles, moqueta
function h_salaFija(R) {
  const { rect, pset, linea, disco, poligono } = R;
  // el techo de placas
  rect(0, 0, 319, 15, H.techo);
  for (let x = 0; x < 320; x += 24) rect(x, 0, x, 15, H.techoJ); rect(0, 7, 319, 7, H.techoJ);
  for (let k = 0; k < 220; k++) pset(Math.floor(h(k, 1, 560) * 320), Math.floor(h(k, 2, 560) * 15), h(k, 3, 560) < 0.5 ? H.techoS : h_mez(H.techo, C.blanco, 0.1));
  for (const [x0, x1] of [[184, 236], [0, 12]]) { rect(x0, 2, x1, 9, C.k); rect(x0, 9, x1, 9, H.techoJ); }
  rect(170, 10, 182, 13, H.techoS); disco(176, 11, 2, h_mez(H.techo, C.blanco, 0.4)); pset(176, 11, H.techoJ);
  rect(250, 3, 268, 10, H.techoJ); for (let y = 4; y < 10; y += 2) rect(251, y, 267, y, H.techoS);
  rect(0, 16, 319, 18, H.zocalo); rect(0, 16, 319, 16, H.techoS);
  // la pared de paneles acústicos: tela tramada, juntas con su brillo, una moldura y el zócalo
  rect(0, 19, 319, 117, H.pared);
  for (let y = 19; y < 114; y++) for (let x = 0; x < 320; x++) { const n = h(x, y, 561); if (n < 0.12) pset(x, y, H.paredS); else if (n > 0.93) pset(x, y, H.paredL); }
  for (let x = 0; x < 320; x += 34) { rect(x, 19, x, 113, H.paredJ); rect(x + 1, 19, x + 1, 113, H.paredL); }
  for (let y = 19; y < 40; y++) for (let x = 0; x < 320; x++) if ((x + y) % 2 === 0) pset(x, y, h_mez(R.pget(x, y), C.k, 0.12 * (40 - y) / 21));
  rect(0, 98, 319, 100, H.paredJ); rect(0, 98, 319, 98, H.paredL);
  for (let y = 101; y < 114; y++) for (let x = 0; x < 320; x++) pset(x, y, h_mez(R.pget(x, y), C.k, 0.18));
  rect(0, 114, 319, 118, H.zocalo); rect(0, 114, 319, 114, H.zocaloL);
  // el emblema (sin letras): un círculo azul con aro dorado y una estrella
  { const ex = 246, ey = 32; disco(ex, ey, 9, C.k); disco(ex, ey, 8, C.oroS); disco(ex, ey, 7, C.oro); disco(ex, ey, 6, hex('#1e2a5a')); R.anillo(ex, ey, 4.5, hex('#3a4a8a'));
    poligono([[0, -5], [1.6, -1.4], [5, -1], [2.4, 1.2], [3.2, 5], [0, 3], [-3.2, 5], [-2.4, 1.2], [-5, -1], [-1.6, -1.4]].map(([a, b]) => [ex + a, ey + b]), C.blanco); pset(ex, ey - 4, C.oroL); pset(ex - 5, ey - 5, C.oroL); }
  // el reloj de pared
  disco(44, 36, 7, C.k); disco(44, 36, 6, H.mesaL); disco(44, 36, 5, C.blanco); for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; pset(Math.round(44 + Math.cos(a) * 4.4), Math.round(36 + Math.sin(a) * 4.4), H.mesaS); }
  linea(44, 36, 44, 33, C.k); linea(44, 36, 46, 37, C.k); pset(41, 32, C.blanco);
  // la señal de salida (un pictograma: el hombrecillo que corre hacia una puerta)
  rect(33, 54, 48, 61, C.k); rect(34, 55, 47, 60, hex('#2a9a4a'));
  for (const [x, y] of [[38, 56], [37, 57], [38, 57], [39, 57], [38, 58], [37, 59], [39, 59], [36, 60], [40, 60]]) pset(x, y, C.blanco); rect(43, 56, 45, 59, C.blanco); pset(44, 57, hex('#2a9a4a'));
  // LA PUERTA con su marco, el ventanuco (el pasillo claro), la manilla y el lector de tarjetas
  rect(27, 63, 53, 118, C.k); rect(28, 64, 52, 118, H.archiS); rect(30, 66, 50, 118, hex('#5a6678'));
  for (let y = 67; y < 118; y += 1) if (h(1, y, 562) < 0.3) rect(31, y, 49, y, hex('#52606e'));
  rect(30, 66, 50, 66, hex('#7a8698')); rect(49, 66, 50, 118, hex('#4a5464'));
  rect(40, 70, 49, 94, C.k); rect(41, 71, 48, 93, hex('#c8d0d8')); rect(41, 71, 48, 76, hex('#dfe6ec')); rect(41, 88, 48, 93, hex('#a8b0bc'));
  for (let y = 71; y < 94; y += 4) linea(41, y + 3, 44, y, hex('#d8e0e8'));
  rect(32, 90, 36, 91, C.k); rect(32, 90, 35, 90, C.metalL); rect(33, 92, 34, 93, C.metalD);
  rect(55, 86, 58, 92, C.k); rect(56, 87, 57, 89, hex('#2a2e36')); pset(56, 91, C.verdeL);
  // EL CORCHO DE LA PARED DE CASOS: el marco con su luz y su sombra, el corcho moteado
  rect(58, 38, 242, 112, C.k); rect(59, 39, 241, 111, H.marco); rect(59, 39, 241, 39, H.marcoL); rect(59, 39, 59, 111, H.marcoL);
  rect(62, 42, 238, 108, H.corcho);
  for (let y = 42; y <= 108; y++) for (let x = 62; x <= 238; x++) { const n = h(x, y, 563); if (n < 0.16) pset(x, y, H.corchoS); else if (n > 0.86) pset(x, y, H.corchoL); }
  rect(62, 42, 238, 42, H.corchoS); rect(62, 43, 62, 108, H.corchoS);
  for (let k = 0; k < H_FOTOS.length; k++) h_marcoFoto(R, k);
  // fichas, notas y un recorte de mapa
  for (const [x, y, w, hh, c] of [[64, 92, 12, 10, 'ficha'], [140, 94, 14, 9, 'ficha'], [164, 92, 12, 9, 'ficha'], [224, 90, 12, 11, 'ficha'], [90, 93, 7, 7, 'nota'], [229, 52, 6, 6, 'notaR'], [146, 62, 6, 6, 'nota'], [116, 66, 6, 6, 'notaR'], [176, 92, 7, 7, 'nota']]) {
    rect(x + 1, y + 1, x + w + 1, y + hh + 1, H.corchoS); rect(x, y, x + w, y + hh, H[c]); rect(x, y + hh, x + w, y + hh, c === 'ficha' ? H.fichaS : H.notaS);
    for (let yy = y + 2; yy < y + hh - 1; yy += 2) rect(x + 2, yy, x + 2 + Math.round(h(x, yy, 564) * (w - 4)), yy, c === 'ficha' ? hex('#8a8aa0') : H.notaS);
    disco(x + (w >> 1), y + 1, 1, C.azul); }
  // los hilos rojos de chincheta a chincheta (con un poco de caída) y las chinchetas
  for (const [a, b] of H_HILOS) { const A = h_pin(a), B = h_pin(b), mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2 + 3;
    linea(A[0], A[1] + 1, Math.round(mx), Math.round(my) + 1, H.hiloS); linea(Math.round(mx), Math.round(my) + 1, B[0], B[1] + 1, H.hiloS);
    linea(A[0], A[1], Math.round(mx), Math.round(my), H.hilo); linea(Math.round(mx), Math.round(my), B[0], B[1], H.hilo); }
  for (let k = 0; k < H_FOTOS.length; k++) { const [x, y] = h_pin(k); disco(x, y, 1.6, C.rojoS); pset(x, y - 1, C.rojo); pset(x - 1, y - 1, hex('#ff8a8a')); }
  // el puesto de la izquierda: la mesa, los monitores (los marcos; el contenido se pinta cada fotograma), el teclado, la
  // silla metida y la taza
  h_sombra(R, 39, 148, 40, 3, 0.4);
  rect(2, 130, 76, 134, H.mesaL); rect(2, 130, 76, 130, C.blanco); rect(2, 134, 76, 136, H.mesaS); rect(4, 137, 74, 145, H.panel); rect(4, 137, 74, 137, H.mesaD);
  for (const x of [4, 72]) rect(x, 137, x + 2, 148, H.mesaD);
  for (const [x0, x1] of [[6, 30], [33, 57]]) { rect(x0, 111, x1, 128, C.k); rect(x0 + 1, 112, x1 - 1, 127, H.marcoPL); rect(((x0 + x1) >> 1) - 1, 128, ((x0 + x1) >> 1) + 1, 130, H.mesaD); rect(((x0 + x1) >> 1) - 4, 130, ((x0 + x1) >> 1) + 4, 130, H.mesaD); }
  rect(60, 120, 74, 129, C.k); rect(61, 121, 73, 128, H.marcoPL); rect(58, 129, 75, 130, H.mesaD);
  rect(12, 131, 40, 132, H.mesaD); for (let x = 13; x < 40; x += 2) pset(x, 131, H.mesaS); rect(44, 131, 46, 132, H.mesaD);
  rect(64, 126, 69, 130, C.k); rect(65, 126, 68, 129, C.blanco); rect(65, 126, 68, 126, hex('#3a78d8')); pset(70, 127, C.k); pset(70, 128, C.k);
  rect(20, 138, 36, 141, hex('#1e2026')); rect(26, 124, 30, 138, hex('#24262e')); rect(22, 122, 34, 131, hex('#2a2c34')); for (let y = 123; y < 131; y += 2) rect(23, y, 33, y, hex('#363844')); rect(27, 142, 29, 149, C.metalD); linea(21, 150, 35, 150, C.k);
  // la pantalla del mapa del mundo (el marco)
  rect(250, 50, 312, 92, C.k); rect(251, 51, 311, 91, H.marcoPL); rect(279, 92, 283, 95, H.marcoP);
  // la mesa larga: la sombra, la encimera, el faldón y las patas
  h_sombra(R, 157, 148, 70, 3, 0.4);
  rect(92, 131, 222, 134, H.mesaL); rect(92, 131, 222, 131, C.blanco); for (let x = 96; x < 222; x += 9) pset(x + (x % 4), 133, h_mez(H.mesaL, C.blanco, 0.4));
  rect(92, 135, 222, 136, H.mesaS); rect(94, 137, 220, 145, H.panel); rect(94, 137, 220, 137, H.mesaD);
  for (let x = 100; x < 216; x += 30) rect(x, 139, x, 144, H.mesaD);
  for (const x of [94, 218]) rect(x, 137, x + 2, 147, H.mesaD);
  // la mesita de la lámpara
  h_sombra(R, 243, 147, 17, 2, 0.4);
  rect(228, 127, 258, 130, H.mesaL); rect(228, 127, 258, 127, C.blanco); rect(228, 131, 258, 132, H.mesaS); rect(230, 133, 256, 140, H.panel);
  rect(232, 135, 254, 138, H.mesaS); rect(241, 136, 243, 136, C.metalL); for (const x of [230, 254]) rect(x, 133, x + 2, 146, H.mesaD);
  // la moqueta: losetas en perspectiva (fuga en x 160), moteado, manchas de luz bajo los plafones
  rect(0, 119, 319, 179, H.moq);
  for (let y = 119; y < 180; y++) { const p = (y - 119) / 61; for (let x = 0; x < 320; x++) { const n = h(x, y, 565); if (n < 0.14) pset(x, y, H.moqS); else if (n > 0.9) pset(x, y, H.moqL); } }
  for (const y of [123, 130, 140, 154, 172]) rect(0, y, 319, y, H.moqJ);
  for (let k = -12; k <= 12; k++) linea(160 + k * 16, 119, 160 + k * 52, 179, H.moqJ);
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) if ((x + y) % 2 === 0 && h(x >> 3, y >> 3, 566) < 0.5) pset(x, y, h_mez(R.pget(x, y), C.k, 0.08));
  for (const [cx, rx] of [[210, 60]]) for (let y = 152; y < 176; y++) for (let x = cx - rx; x <= cx + rx; x++) { const g = 1 - Math.hypot((x - cx) / rx, (y - 164) / 12); if (g > 0 && (x + y) % 2 === 0 && g > h(x, y, 567) * 0.8) pset(x, y, h_mez(R.pget(x, y), C.blanco, 0.12)); }
  // la canaleta de cables que cruza la moqueta, una regleta, una hoja caída y la rejilla del suelo
  rect(60, 163, 250, 165, hex('#2a2e38')); rect(60, 163, 250, 163, hex('#5a6070')); for (let x = 64; x < 250; x += 12) pset(x, 164, hex('#1e2028'));
  rect(56, 158, 72, 160, C.k); rect(57, 158, 71, 159, hex('#d8dce0')); for (let x = 59; x < 70; x += 4) pset(x, 158, C.k); pset(70, 159, C.rojo); R.linea(64, 157, 60, 150, C.k);
  rect(172, 170, 181, 172, H.borde); rect(173, 173, 182, 173, H.moqS); for (let x = 174; x < 180; x += 2) pset(x, 171, hex('#8a8aa0'));
  rect(128, 174, 152, 178, hex('#2a2e38')); for (let x = 130; x < 152; x += 2) rect(x, 175, x, 177, hex('#4a5060'));
  // el archivador: su sombra (el cuerpo se pinta cada fotograma porque vibra)
  h_sombra(R, 281, 150, 20, 2, 0.45);
  // el cubo de papeles junto al puesto
  rect(80, 138, 88, 149, C.k); rect(81, 139, 87, 148, hex('#4a5468')); rect(81, 139, 87, 139, hex('#6a7488')); disco(83, 138, 1.6, C.blanco); disco(86, 137, 1.4, H.fichaS);
}

// las catorce fotos de la pared de casos: [x, y, ancho, alto, luz, tipo del icono (null: sin explicar)], y la luz dentro
// de cada foto (dx, dy desde la esquina)
const H_FOTOS = [
  [70, 47, 18, 13, 'naranja', 'globo', 11, 5], [96, 45, 16, 12, 'blanca', 'satelite', 5, 4], [122, 49, 20, 15, 'naranja', null, 9, 6],
  [154, 46, 16, 12, 'roja', 'dron', 8, 5], [178, 48, 18, 13, 'blanca', 'pajaro', 6, 6], [206, 46, 18, 13, 'naranja', 'bengala', 10, 4],
  [72, 72, 16, 12, 'blanca', null, 8, 5], [98, 69, 20, 14, 'naranja', 'bengala', 6, 6], [130, 74, 18, 13, 'naranja', 'reflejo', 11, 5],
  [160, 71, 16, 12, 'roja', null, 7, 4], [186, 72, 18, 13, 'naranja', 'globo', 8, 7], [212, 70, 18, 13, 'blanca', 'reflejo', 9, 5],
  [118, 92, 16, 11, 'naranja', null, 9, 4], [196, 91, 16, 11, 'blanca', 'dron', 7, 5],
];

const H_HILOS = [[0, 2], [2, 3], [2, 9], [6, 9], [9, 12], [3, 9], [4, 10], [5, 11], [1, 7], [7, 12], [10, 13], [6, 7], [8, 12]];

const h_pin = (k) => { const [x, y, w] = H_FOTOS[k]; return [x + (w >> 1), y + 1]; };

// el orden en que se explican las fotos (las que tienen tipo)
const H_ORDEN = [5, 0, 7, 3, 10, 1, 4, 13, 8, 11];

// el marco blanco de una foto, su fondo nocturno con grano y un horizonte borroso (la luz se pinta cada fotograma)
function h_marcoFoto(R, k) {
  const [x, y, w, hh] = H_FOTOS[k], { rect, pset } = R;
  rect(x + 1, y + 1, x + w + 1, y + hh + 1, H.corchoS); rect(x, y, x + w, y + hh, H.borde); rect(x, y + hh, x + w, y + hh, H.fichaS);
  for (let j = y + 1; j < y + hh - 2; j++) for (let i = x + 1; i < x + w; i++) { const n = h(i, j, 570); pset(i, j, n < 0.3 ? H.foto : n < 0.85 ? H.foto2 : H.fotoH); }
  for (let i = x + 1; i < x + w; i++) { const yy = y + hh - 4 + Math.round(h(i >> 2, k, 571) * 1.5); for (let j = yy; j < y + hh - 2; j++) pset(i, j, hex('#0a0c14')); }
}

// una luz borrosa (núcleo, halo tramado) de brillo b (0 apagada … 1); cols = H_LUZ[…]
function h_luz(R, cx, cy, cols, b, r = 4) {
  if (b <= 0.05) { R.pset(cx, cy, hex('#4a4e58')); return; }
  R.halo(cx, cy, r * (0.6 + 0.6 * b), [cols[2], cols[1], cols[1], cols[0]], 0.9 + b * 0.6);
  R.pset(cx, cy, cols[0]); if (b > 0.5) { R.pset(cx + 1, cy, cols[0]); R.pset(cx, cy + 1, cols[1]); }
}

// la pared de casos de cada fotograma: las luces que laten o se apagan y las tarjetas con su icono
function h_paredCasos(R, t, o) {
  const u = Math.max(0, Math.min(1, o.iconos ?? 0)), n = H_ORDEN.length, res = [];
  const prog = {}; H_ORDEN.forEach((k, i) => { prog[k] = Math.max(0, Math.min(1, (u * (n + 0.6) - i) / 0.9)); });
  for (let k = 0; k < H_FOTOS.length; k++) {
    const [x, y, w, hh, luz, tipo, dx, dy] = H_FOTOS[k], p = tipo ? prog[k] : 0, resta = !tipo;
    const lat = 0.75 + 0.25 * Math.sin(t * (2.2 + k * 0.37) + k), b = resta ? lat * (u > 0.5 ? 1 : 0.85) + (u > 0.5 ? 0.15 : 0) : lat * (1 - Math.min(1, p * 1.6));
    R.recorte([x + 1, y + 1, x + w - 1, y + hh - 3]); h_luz(R, x + dx, y + dy, H_LUZ[luz], b, resta && u > 0.5 ? 5 : 4); R.recorte(null);
    if (tipo && p > 0) h_tarjeta(R, x + w - 4, y + hh - 6, o.tipo ?? tipo, Math.min(1, p * 2.5));
    res.push([x, y, w, hh, !!tipo && p >= 1]);
  }
  return res;
}

// los pictogramas de las tarjetas (7 × 7, sin letras): '#' tinta, 'o' el color del tipo, 'g' gris, 'n' naranja, 'a' amarillo
const H_PICTO = {
  globo: ['..###..', '.##o##.', '.#o####', '.#####.', '..###..', '...#...', '..###..'],
  dron: ['##...##', '##...##', '..#.#..', '...o...', '..#.#..', '##...##', '##...##'],
  pajaro: ['.......', '##...##', '.##.##.', '...#...', '.......', '.......', '.......'],
  satelite: ['.......', '##...##', '##.#.##', '##ooo##', '##.#.##', '##...##', '.......'],
  bengala: ['.#.....', '####...', '.#g....', '...g...', '...###.', '....n..', '...nan.'],
  reflejo: ['...#...', '.#.#.#.', '..#a#..', '###a###', '..#a#..', '.#.#.#.', '...#...'],
  duda: ['..###..', '.#...#.', '.....#.', '...##..', '...#...', '.......', '...#...'],
};

// UNA TARJETA con su icono (sin letras): papel claro, el borde del color del tipo, el pictograma en tinta, su sombra; s =
// 0–1 el «pop» con que aparece; e la escala (1: 11 px; 2: 18 px). tipo: globo, dron, pajaro, satelite, bengala, reflejo,
// duda (un «?» rojo).
export function h_tarjeta(R, x, y, tipo, s = 1, e = 1) {
  const { rect } = R; if (s <= 0) return;
  const W = 7 * e + 3;
  if (s < 1) { const r = Math.max(1, Math.round((W / 2) * s)), c = x + (W >> 1), cy = y + (W >> 1); rect(c - r, cy - r, c + r, cy + r, C.blanco); return; }
  const col = tipo === 'duda' ? C.rojo : H[H_TAR[tipo] ?? 'grisTar'], ink = tipo === 'duda' ? C.rojo : hex('#1e2230');
  rect(x + 1, y + 1, x + W + 1, y + W + 1, hex('#2a2018')); rect(x, y, x + W, y + W, col); rect(x + 1, y + 1, x + W - 1, y + W - 1, C.blanco); rect(x + 1, y + W - 1, x + W - 1, y + W - 1, hex('#d8d4cc'));
  const P = H_PICTO[tipo] ?? H_PICTO.duda, cc = { '#': ink, o: col, g: hex('#9aa0aa'), n: C.naranja, a: C.amarillo };
  P.forEach((f, j) => { for (let i = 0; i < 7; i++) { const c = cc[f[i]]; if (c) rect(x + 2 + i * e, y + 2 + j * e, x + 1 + (i + 1) * e, y + 1 + (j + 1) * e, c); } });
}

// el contenido de los tres monitores del puesto: una gráfica que se va dibujando, un mapa con un punto que late,
// miniaturas de vídeo (una se reproduce)
function h_monitores(R, t) {
  const { rect, pset, linea } = R;
  // 1: la gráfica
  rect(7, 112, 29, 127, H.pant); for (let x = 8; x < 29; x += 4) for (let y = 113; y < 127; y += 2) pset(x, y, hex('#183040'));
  const lx = Math.floor((t * 6) % 22); let py = 124;
  for (let i = 0; i <= lx; i++) { const yy = Math.round(124 - 3 - Math.sin(i * 0.7) * 2 - i * 0.25 + h(i, 3, 572) * 2); linea(7 + i, py, 8 + i, yy, H.pantL); py = yy; }
  rect(7, 112, 29, 113, hex('#24485a'));
  // 2: el mapa
  rect(34, 112, 56, 127, hex('#14283a'));
  for (const [cx, cy, rx, ry] of [[40, 118, 4, 3], [46, 122, 2, 3], [51, 117, 4, 2], [53, 123, 2, 2]]) for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) if ((i * i) / (rx * rx) + (j * j) / (ry * ry) <= 1) pset(cx + i, cy + j, hex('#2a6a5a'));
  { const r = 1 + ((t * 2) % 1) * 3; R.anillo(42, 118, r, H.naranjaTar); pset(42, 118, C.amarillo); }
  rect(34, 112, 56, 112, hex('#24485a'));
  // 3: las miniaturas de vídeo
  rect(61, 121, 73, 128, hex('#10141c'));
  for (let k = 0; k < 4; k++) { const x = 62 + (k % 2) * 6, y = 122 + (k >> 1) * 3; rect(x, y, x + 4, y + 2, k === Math.floor(t / 1.5) % 4 ? hex('#3a5a7a') : hex('#222a3a')); pset(x + 2, y + 1, k === Math.floor(t / 1.5) % 4 ? C.naranja : hex('#8a5a3a')); }
}

// la pantalla del mapa del mundo: los continentes en verde azulado, la rejilla, un barrido y puntos que laten (casos)
function h_mapaMundo(R, t, x0, y0, x1, y1) {
  const { rect, pset } = R;
  rect(x0, y0, x1, y1, hex('#0e1c2a'));
  for (let x = x0 + 4; x < x1; x += 8) for (let y = y0; y <= y1; y += 2) pset(x, y, hex('#16283a'));
  for (let y = y0 + 4; y < y1; y += 8) for (let x = x0; x <= x1; x += 2) pset(x, y, hex('#16283a'));
  const W = x1 - x0, Hh = y1 - y0;
  const MAS = [[0.18, 0.3, 0.12, 0.14], [0.27, 0.66, 0.06, 0.16], [0.5, 0.28, 0.06, 0.08], [0.52, 0.58, 0.08, 0.16], [0.7, 0.3, 0.17, 0.14], [0.82, 0.72, 0.07, 0.07], [0.12, 0.12, 0.05, 0.05]];
  for (const [cx, cy, rx, ry] of MAS) { const X = x0 + cx * W, Y = y0 + cy * Hh, RX = rx * W, RY = ry * Hh;
    for (let j = -RY; j <= RY; j++) for (let i = -RX; i <= RX; i++) { const d = (i * i) / (RX * RX) + (j * j) / (RY * RY) + (h(Math.round(X + i) >> 1, Math.round(Y + j) >> 1, 573) - 0.5) * 0.5; if (d <= 1) pset(Math.round(X + i), Math.round(Y + j), d > 0.75 ? hex('#3a8a7a') : hex('#2a6a60')); } }
  const bx = x0 + Math.round(((t * 9) % (W + 10))) - 5; for (let y = y0; y <= y1; y++) for (const d of [0, -1, -2]) { const x = bx + d; if (x >= x0 && x <= x1) pset(x, y, h_mez(R.pget(x, y), hex('#6ae8d8'), 0.35 + d * 0.1)); }
  for (const [cx, cy, f] of [[0.2, 0.32, 0], [0.24, 0.38, 1.3], [0.72, 0.3, 2.1], [0.55, 0.3, 0.7], [0.16, 0.26, 2.8]]) { const X = Math.round(x0 + cx * W), Y = Math.round(y0 + cy * Hh), on = ((t + f) % 1.6) < 1;
    pset(X, Y, on ? H.naranjaTar : hex('#8a4a2a')); if (on && ((t + f) % 1.6) < 0.4) { pset(X - 1, Y, hex('#a85a2a')); pset(X + 1, Y, hex('#a85a2a')); pset(X, Y - 1, hex('#a85a2a')); pset(X, Y + 1, hex('#a85a2a')); } }
  rect(x0, y0, x1, y0, hex('#24485a'));
}

// una carpeta vista de canto en un montón: la tapa manila, la sombra, una hoja que asoma y la pestaña de color
function h_carpetaCanto(R, cx, y, k, tab) {
  const d = Math.round((h(k, cx, 574) - 0.5) * 2), x0 = cx - 7 + d, x1 = cx + 7 + d;
  R.rect(x0, y - 1, x1, y, H.manila); R.rect(x0, y, x1, y, H.manilaS); R.pset(x0, y - 1, H.manilaL);
  if (h(k, cx, 575) < 0.5) R.rect(x0 + 2, y - 1, x0 + 4 + Math.round(h(k, 1, 576) * 5), y - 1, H.borde);
  if (tab) R.rect(x1 - 3, y - 1, x1 - 1, y - 1, tab);
}

// la mesa larga de cada fotograma: la caja de carpetas sin clasificar (se vacía) y los cinco montones (crecen)
function h_mesaLarga(R, t, o) {
  const { rect, pset } = R, u = Math.max(0, Math.min(1, o.montones ?? 0));
  // la caja de cartón con las carpetas que asoman
  const cx = 106, quedan = Math.round(9 * (1 - u));
  for (let i = 0; i < quedan; i++) { const x = cx - 6 + i + Math.round(h(i, 2, 577) * 2), y = 119 + Math.round(h(i, 3, 577) * 3); rect(x, y, x + 1, 123, i % 3 ? H.manila : H.manilaL); pset(x, y, H.manilaS); }
  rect(cx - 8, 122, cx + 8, 131, C.cartonS); rect(cx - 7, 122, cx + 7, 130, C.carton); rect(cx - 7, 122, cx + 7, 122, C.cartonL); rect(cx - 2, 125, cx + 2, 126, C.cartonS); rect(cx - 5, 128, cx - 3, 129, H.borde);
  // los cinco montones (globo, dron, pájaro, satélite, reflejo) con su tarjeta de pie encima
  const TIPOS = ['globo', 'dron', 'pajaro', 'satelite', 'reflejo'], MAX = [7, 6, 4, 5, 3];
  [124, 144, 164, 184, 204].forEach((x, i) => {
    const n = Math.round(u * MAX[i] + (u > 0 ? 0.4 : 0) - 0.4); if (n <= 0) return; const tab = H[H_TAR[TIPOS[i]]];
    for (let k = 0; k < n; k++) h_carpetaCanto(R, x, 130 - k * 2, k + i * 10, k % 2 ? tab : null);
    const top = 130 - n * 2; R.rect(x - 5, top, x + 5, top, H.manilaS);
    h_tarjeta(R, x - 5, top - 11, TIPOS[i], Math.min(1, (u * MAX[i] - n + 1.2)));
  });
}

// la mesita: la lámpara de flexo con su cono de luz cálida y el montón pequeño, aparte, con la tarjeta «?»
function h_mesita(R, t, o) {
  const { rect, pset, linea, disco } = R, u = Math.max(0, Math.min(1, o.montones ?? 0));
  // el cono de luz sobre la mesita
  for (let y = 114; y <= 127; y++) { const w = Math.round((y - 112) * 0.75); for (let x = 240 - w; x <= 240 + w; x++) if ((x + y) % 2 === 0) pset(x, y, h_mez(R.pget(x, y), H.luzC, 0.35)); }
  for (let x = 229; x <= 252; x++) pset(x, 127, h_mez(R.pget(x, 127), H.luzC, 0.5));
  const n = Math.round(u * 3);
  for (let k = 0; k < n; k++) h_carpetaCanto(R, 238, 126 - k * 2, k + 70, C.rojo);
  if (n > 0) h_tarjeta(R, 233, 126 - n * 2 - 11, 'duda', Math.min(1, u * 3 - n + 1.2));
  // la lámpara: la base, el brazo articulado, la pantalla y la bombilla
  rect(249, 125, 256, 127, C.k); rect(250, 125, 255, 126, hex('#2a2e36')); linea(252, 125, 250, 116, C.k); linea(253, 125, 251, 116, hex('#3a3e48')); linea(250, 116, 244, 111, C.k); linea(251, 116, 245, 111, hex('#3a3e48')); disco(250, 116, 1.2, C.metalL);
  R.poligono([[238, 112], [246, 108], [248, 112], [242, 116]], hex('#2a2e36')); linea(246, 108, 248, 112, hex('#4a4e58')); rect(239, 113, 242, 114, H.luzC); pset(240, 114, C.blanco);
}

// EL ARCHIVADOR de cuatro cajones (x 264–298, y 110–150): el cuerpo gris con su brillo, los tiradores y los portaetiquetas
// sin letras; o.cajon abre el de arriba (sale hacia nosotros con las pestañas de las carpetas); o.vuelan: las carpetas
// salen disparadas y caen al suelo; dx: el temblor
function h_archivador(R, t, o, dx) {
  const { rect, pset, linea } = R, x0 = 264 + dx, x1 = 298 + dx, ab = Math.max(0, Math.min(1, o.cajon ?? 0)), d = Math.round(ab * 9);
  rect(x0, 110, x1, 150, C.k); rect(x0 + 1, 111, x1 - 1, 149, H.archi); rect(x0 + 1, 111, x1 - 1, 112, H.archiL); rect(x1 - 3, 111, x1 - 1, 149, H.archiS); rect(x0 + 1, 111, x0 + 1, 149, H.archiL);
  for (let i = 0; i < 4; i++) { const y = 113 + i * 9; rect(x0 + 3, y, x1 - 4, y + 7, H.archiS); rect(x0 + 3, y, x1 - 5, y + 6, H.archi); rect(x0 + 3, y, x1 - 5, y, H.archiL);
    rect(x0 + 14, y + 2, x0 + 20, y + 3, H.borde); rect(x0 + 14, y + 4, x0 + 20, y + 4, H.archiD); rect(x0 + 13, y + 5, x0 + 21, y + 5, H.archiD); rect(x0 + 14, y + 5, x0 + 20, y + 5, H.archiL); }
  rect(x0 + 2, 148, x1 - 2, 150, H.archiD);
  if (d > 0) { // el cajón abierto: el hueco, las pestañas de las carpetas y el frente que ha bajado hacia nosotros
    rect(x0 + 3, 113, x1 - 4, 113 + d, H.archiD);
    for (let k = 0; k < 9; k++) { const x = x0 + 5 + k * 3; rect(x, 113 + Math.max(0, d - 6), x + 2, 113 + d, k % 3 === 1 ? H.manilaL : H.manila); pset(x + 1, 113 + Math.max(0, d - 6), [C.rojo, H.azulTar, H.verdeTar][k % 3]); }
    rect(x0 + 2, 113 + d, x1 - 3, 121 + d, C.k); rect(x0 + 3, 113 + d, x1 - 4, 120 + d, H.archi); rect(x0 + 3, 113 + d, x1 - 4, 113 + d, H.archiL); rect(x0 + 3, 120 + d, x1 - 4, 120 + d, H.archiS);
    rect(x0 + 14, 115 + d, x0 + 20, 116 + d, H.borde); rect(x0 + 13, 118 + d, x0 + 21, 118 + d, H.archiD);
    rect(x0 + 2, 113 + d, x0 + 2, 120 + d, H.archiS); }
  // las carpetas que salen volando del cajón y caen al suelo (donde se quedan)
  const v = Math.max(0, Math.min(1, o.vuelan ?? 0)); if (v > 0) for (let k = 0; k < 11; k++) {
    const u = Math.max(0, Math.min(1, (v - k * 0.03) / 0.7)); if (u <= 0) continue;
    const vx = -18 - h(k, 1, 578) * 70, vy = -40 - h(k, 2, 578) * 30, gx = 281 + vx * u, gy0 = 116 + vy * u + 75 * u * u;
    const suelo = 150 + Math.round(h(k, 3, 578) * 10), y = Math.min(suelo, gy0), x = Math.round(gx), yy = Math.round(y), quieta = gy0 >= suelo;
    if (k % 3 === 2) { // una hoja suelta que planea
      const f = quieta ? 0 : Math.round(Math.sin(t * 14 + k) * 2); rect(x - 2, yy - 1 + (f > 0 ? 0 : 1), x + 2, yy, H.borde); pset(x - 2 - (f > 0 ? 1 : 0), yy, H.fichaS);
      if (quieta) h_sombra(R, x, yy + 1, 3, 0, 0.3); continue; }
    const ang = quieta ? 0 : Math.round((t * 9 + k) % 3) - 1;
    if (quieta) { h_sombra(R, x, yy + 1, 5, 0, 0.35); rect(x - 4, yy - 1, x + 4, yy, H.manila); rect(x - 4, yy, x + 4, yy, H.manilaS); rect(x - 3, yy - 2, x + 1, yy - 2, H.borde); }
    else { linea(x - 4, yy + ang * 2, x + 4, yy - ang * 2, H.manilaS); linea(x - 4, yy - 1 + ang * 2, x + 4, yy - 1 - ang * 2, H.manila); linea(x - 3, yy - 2 + ang * 2, x + 2, yy - 2 - ang, H.borde); pset(x + 4, yy - 1 - ang * 2, C.rojo); }
  }
}

// las doce luces de la pantalla: [x, y, luz, ¿explicada?] (siete explicadas, el 60 %; cinco no, el 40 %)
const H_LUCES = [[84, 42, 'naranja', 1], [104, 60, 'naranja', 0], [124, 36, 'blanca', 1], [140, 68, 'naranja', 1], [160, 48, 'roja', 0], [178, 32, 'naranja', 1],
  [192, 62, 'naranja', 0], [210, 44, 'blanca', 1], [228, 70, 'naranja', 1], [244, 38, 'naranja', 0], [116, 82, 'naranja', 1], [204, 84, 'blanca', 0]];

const H_ORDENC = [5, 0, 8, 2, 10, 3, 7];

// dónde va la tarjeta (18 × 18) de cada luz explicada, sin tapar otras luces
const H_TARC = { 0: [62, 48], 2: [128, 38], 3: [119, 58], 5: [184, 27], 7: [216, 46], 8: [234, 74], 10: [92, 80] };

function h_analisisCerca(R, t, o) {
  const { rect, pset, linea, disco } = R;
  h_fijo(R, 'aaroC', () => h_cercaFija(R));
  // la pantalla: las estrellas que titilan, las luces que tiemblan como en un vídeo, las tarjetas que las apagan
  R.recorte([60, 25, 260, 113]);
  for (let k = 0; k < 40; k++) { const x = 61 + Math.floor(h(k, 1, 580) * 199), y = 26 + Math.floor(h(k, 2, 580) * 62); if (Math.sin(t * (1.5 + h(k, 3, 580) * 3) + k) > 0.6) pset(x, y, hex('#c8d0f0')); }
  const u = Math.max(0, Math.min(1, o.iconos ?? 0)), n = H_ORDENC.length, prog = {};
  H_ORDENC.forEach((k, i) => { prog[k] = Math.max(0, Math.min(1, (u * (n + 0.6) - i) / 0.9)); });
  const luces = [];
  H_LUCES.forEach(([x0, y0, luz, ex], k) => {
    const x = Math.round(x0 + Math.sin(t * 0.7 + k * 1.7) * 1.5), y = Math.round(y0 + Math.cos(t * 0.6 + k) * 1), p = ex ? prog[k] : 0;
    const lat = 0.75 + 0.25 * Math.sin(t * (2 + k * 0.3) + k), b = ex ? lat * (1 - Math.min(1, p * 1.6)) : Math.min(1, lat + (u > 0.6 ? 0.25 : 0));
    h_luz(R, x, y, H_LUZ[luz], b, !ex && u > 0.6 ? 7 : 6); luces.push([x, y, !!ex && p >= 1]);
  });
  R.recorte(null);
  H_LUCES.forEach(([x0, y0, , ex], k) => { if (!ex || prog[k] <= 0) return; const xl = Math.round(x0 + Math.sin(t * 0.7 + k * 1.7) * 1.5), yl = Math.round(y0 + Math.cos(t * 0.6 + k)), [x, y] = H_TARC[k];
    const ax = x + (x > xl ? 0 : 18), ay = y + (y > yl ? 0 : 18); R.linea(xl, yl, ax, ay, hex('#c8d4e0')); h_tarjeta(R, x, y, o.tipo ?? 'bengala', Math.min(1, prog[k] * 2.5), 2); });
  // la retícula verde que sigue una luz sin explicar
  { const k = 4, x = Math.round(H_LUCES[k][0] + Math.sin(t * 0.7 + k * 1.7) * 1.5), y = Math.round(H_LUCES[k][1] + Math.cos(t * 0.6 + k)), r = 7 + Math.round(Math.sin(t * 3) * 1);
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { linea(x + sx * r, y + sy * r, x + sx * (r - 3), y + sy * r, H.pantV); linea(x + sx * r, y + sy * r, x + sx * r, y + sy * (r - 3), H.pantV); } }
  // la barra de tiempo: el cursor avanza; el indicador de grabación late
  { const px = 64 + Math.round(((t / 9) % 1) * 190); rect(64, 116, px, 117, H.pantL); rect(px - 1, 114, px + 1, 119, C.blanco); }
  if (Math.floor(t * 1.5) % 2 === 0) disco(253, 23, 1.6, C.rojo);
  // los monitores pequeños de la mesa: una gráfica de barras y un mapa con el punto
  { rect(33, 110, 73, 132, H.pant); for (let i = 0; i < 7; i++) { const hh = 4 + Math.round((Math.sin(t * 1.3 + i * 1.1) * 0.5 + 0.5) * 12); rect(36 + i * 5, 130 - hh, 38 + i * 5, 130, i === 3 ? H.naranjaTar : H.pantL); } rect(33, 110, 73, 111, hex('#24485a')); }
  h_mapaMundo(R, t, 249, 110, 287, 132);
  // la taza que humea y el ratón
  for (let i = 0; i < 4; i++) { const v = ((t * 0.5 + i / 4) % 1); pset(Math.round(228 + Math.sin(t * 2 + i * 2 + v * 5) * 2), Math.round(132 - v * 14), h_mez(hex('#2a3448'), C.blanco, 0.5 * (1 - v))); }
  // la pizarra: un círculo que alguien acaba de dibujar parpadea con el reflejo de la pantalla
  if ((t % 3) < 1.5) for (let a = 0; a < 6.28; a += 0.3) pset(Math.round(296 + Math.cos(a) * 6), Math.round(70 + Math.sin(a) * 4), hex('#3a6ad8'));
  return { encuadre: 'sala', camara: 'cerca', suelo: 176, libre: [20, 300], pared: [60, 20, 260, 120], luces, mesa: [0, 319, 136], teclado: [140, 184, 138], taza: [228, 134], pizarra: [268, 52, 316, 112] };
}

// la capa fija de la cámara 'cerca'
function h_cercaFija(R) {
  const { rect, pset, linea, disco, poligono } = R;
  // la pared oscura de paneles acústicos (tela tramada, juntas) y el techo
  rect(0, 0, 319, 179, H.paredS);
  for (let y = 0; y < 128; y++) for (let x = 0; x < 320; x++) { const n = h(x, y, 581); if (n < 0.14) pset(x, y, H.paredJ); else if (n > 0.92) pset(x, y, H.pared); }
  for (let x = 0; x < 320; x += 40) { rect(x, 0, x, 127, H.paredJ); rect(x + 1, 0, x + 1, 127, H.pared); }
  rect(0, 0, 319, 6, H.techoS); rect(0, 6, 319, 7, H.zocalo);
  // el reflejo azul de la pantalla en la pared que la rodea
  for (let y = 8; y < 130; y++) for (let x = 40; x < 280; x++) { const g = 1 - Math.hypot((x - 160) / 125, (y - 70) / 65); if (g > 0 && ((x + y) & 1) === 0 && g > h(x, y, 582) * 0.9) pset(x, y, h_mez(R.pget(x, y), hex('#3a6aa0'), 0.22)); }
  // EL CORCHO a la izquierda: cuatro fotos, fichas, hilos
  rect(2, 26, 50, 112, C.k); rect(3, 27, 49, 111, H.marco); rect(5, 29, 49, 110, H.corcho);
  for (let y = 29; y <= 110; y++) for (let x = 5; x <= 49; x++) { const n = h(x, y, 583); if (n < 0.16) pset(x, y, H.corchoS); else if (n > 0.86) pset(x, y, H.corchoL); }
  const FC = [[8, 34, 16, 12], [28, 40, 18, 13], [10, 62, 18, 13], [30, 76, 16, 12], [12, 90, 14, 11]];
  FC.forEach(([x, y, w, hh], k) => { rect(x + 1, y + 1, x + w + 1, y + hh + 1, H.corchoS); rect(x, y, x + w, y + hh, H.borde);
    for (let j = y + 1; j < y + hh - 2; j++) for (let i = x + 1; i < x + w; i++) pset(i, j, h(i, j, 584) < 0.6 ? H.foto : H.foto2);
    R.halo(x + 6 + k % 3 * 2, y + 5, 3.5, [H_LUZ.naranja[2], H_LUZ.naranja[1], H_LUZ.naranja[0]], 1.2); });
  for (const [a, b] of [[0, 1], [1, 2], [2, 3], [3, 4], [0, 2]]) { const A = [FC[a][0] + 6, FC[a][1] + 1], B = [FC[b][0] + 6, FC[b][1] + 1]; linea(A[0], A[1], B[0], B[1] + 2, H.hilo); }
  FC.forEach(([x, y]) => { disco(x + 6, y + 1, 1.5, C.rojoS); pset(x + 6, y, C.rojo); });
  rect(32, 94, 44, 102, H.ficha); for (let yy = 96; yy < 102; yy += 2) rect(34, yy, 34 + Math.round(h(yy, 1, 585) * 8), yy, hex('#8a8aa0'));
  // LA PIZARRA BLANCA a la derecha: el marco de aluminio, las marcas de rotulador (círculos, flechas, puntos), la bandeja
  rect(266, 50, 318, 114, C.k); rect(267, 51, 317, 113, H.pizarraS); rect(268, 52, 316, 112, H.pizarra);
  for (let k = 0; k < 60; k++) pset(268 + Math.floor(h(k, 1, 586) * 48), 52 + Math.floor(h(k, 2, 586) * 60), hex('#dfe2e6'));
  linea(270, 54, 300, 62, hex('#ffffff')); linea(272, 56, 296, 63, hex('#f8fafc'));
  for (let a = 0; a < 6.28; a += 0.25) pset(Math.round(282 + Math.cos(a) * 7), Math.round(70 + Math.sin(a) * 5), hex('#2a2e36'));
  disco(282, 70, 1.5, H.naranjaTar); linea(290, 70, 300, 70, hex('#2a2e36')); linea(297, 67, 300, 70, hex('#2a2e36')); linea(297, 73, 300, 70, hex('#2a2e36'));
  for (let a = 0; a < 6.28; a += 0.25) pset(Math.round(286 + Math.cos(a) * 9), Math.round(92 + Math.sin(a) * 6), hex('#c83a3a'));
  for (const [x, y] of [[282, 90], [288, 94], [285, 95]]) pset(x, y, hex('#c83a3a'));
  linea(274, 104, 278, 98, hex('#2a6ad8')); linea(278, 98, 284, 101, hex('#2a6ad8')); linea(284, 101, 292, 96, hex('#2a6ad8')); linea(292, 96, 300, 104, hex('#2a6ad8'));
  for (let x = 304; x < 314; x += 3) disco(x, 58, 1, hex('#2a2e36'));
  rect(266, 114, 318, 116, H.archiS); rect(266, 114, 318, 114, H.archiL); rect(272, 112, 279, 113, C.rojo); rect(282, 112, 289, 113, hex('#2a6ad8')); rect(296, 111, 304, 113, hex('#3a3e48'));
  // LA PANTALLA GRANDE: el marco, la noche del desierto (degradado tramado), las colinas con su filo, el suelo con grano,
  // la barra de arriba (sin texto) y la de tiempo
  rect(56, 16, 264, 124, C.k); rect(57, 17, 263, 123, H.marcoP); rect(57, 17, 263, 17, H.marcoPL);
  for (let y = 20; y <= 120; y++) for (let x = 60; x <= 260; x++) { const f = (y - 20) / 80 + (h(x, y, 587) - 0.5) * 0.12;
    pset(x, y, f < 0.3 ? hex('#080c1e') : f < 0.55 ? hex('#0e1430') : f < 0.75 ? hex('#1a1a3e') : f < 0.9 ? hex('#2a1e48') : hex('#3a2450')); }
  for (let x = 60; x <= 260; x++) { const yc = Math.round(96 + Math.sin(x * 0.05) * 3 + Math.sin(x * 0.13 + 1) * 2 + (x > 180 && x < 220 ? -(20 - Math.abs(x - 200)) * 0.4 : 0));
    for (let y = yc; y <= 113; y++) pset(x, y, y === yc ? hex('#4a3a5a') : h(x, y, 588) < 0.3 ? hex('#14101e') : hex('#1a1424'));
    for (let y = 106; y <= 113; y++) if (h(x, y, 589) < 0.2) pset(x, y, hex('#2a1e28')); }
  for (let x = 60; x <= 260; x++) if (h(x, 1, 590) < 0.04) { pset(x, 104, hex('#e8a040')); }
  rect(60, 20, 260, 24, hex('#141a26')); for (const [x, c] of [[63, '#c83a3a'], [67, '#e8c040'], [71, '#5aaa5a']]) disco(x, 22, 1.2, hex(c)); rect(80, 21, 120, 23, hex('#24304a')); rect(230, 21, 246, 23, hex('#24304a'));
  rect(60, 113, 260, 120, hex('#141a26')); rect(64, 116, 256, 117, hex('#2a3a4a')); for (let x = 64; x <= 256; x += 16) rect(x, 115, x, 118, hex('#3a4a5a'));
  for (let y = 20; y <= 120; y += 2) for (let x = 60; x <= 260; x += 1) if (((x + y) % 4) === 0) pset(x, y, h_mez(R.pget(x, y), C.k, 0.12));
  linea(62, 112, 100, 26, hex('#1e2440')); linea(64, 112, 102, 26, hex('#1a2038'));
  // los monitores pequeños (los marcos), de pie sobre la mesa
  for (const [x0, x1] of [[31, 75], [247, 289]]) { rect(x0, 108, x1, 134, C.k); rect(x0 + 1, 109, x1 - 1, 133, H.marcoPL); rect(((x0 + x1) >> 1) - 2, 134, ((x0 + x1) >> 1) + 2, 137, H.marcoP); rect(((x0 + x1) >> 1) - 6, 137, ((x0 + x1) >> 1) + 6, 138, H.marcoP); }
  // la regleta y los cables que bajan por detrás de la mesa
  for (const x of [52, 268]) { linea(x, 138, x + 2, 132, hex('#1a1c22')); }
  // LA MESA: la encimera vista un poco desde arriba (el reflejo de la pantalla), el canto y el frente con cajones
  rect(0, 136, 319, 145, H.mesa); rect(0, 136, 319, 136, H.mesaL);
  for (let y = 137; y < 145; y++) for (let x = 0; x < 320; x++) { if (h(x, y, 591) < 0.08) pset(x, y, H.mesaS); const g = 1 - Math.abs(x - 160) / 130; if (g > 0 && y < 141 && (x + y) % 2 === 0) pset(x, y, h_mez(R.pget(x, y), hex('#7ab0d8'), 0.3 * g)); }
  rect(0, 145, 319, 147, H.mesaS); rect(0, 145, 319, 145, h_mez(H.mesaL, C.blanco, 0.3));
  rect(0, 148, 319, 160, H.panel); for (let y = 148; y < 160; y++) for (let x = 0; x < 320; x++) if (h(x, y, 592) < 0.1) pset(x, y, H.mesaD);
  for (const [x0, x1] of [[20, 70], [250, 300]]) { rect(x0, 150, x1, 159, H.mesaD); rect(x0 + 1, 151, x1 - 1, 154, H.panel); rect(x0 + 1, 156, x1 - 1, 158, H.panel); rect(((x0 + x1) >> 1) - 5, 152, ((x0 + x1) >> 1) + 5, 152, H.mesaL); rect(((x0 + x1) >> 1) - 5, 157, ((x0 + x1) >> 1) + 5, 157, H.mesaL); }
  rect(0, 160, 319, 161, H.mesaD);
  // lo de encima de la mesa: el teclado con sus teclas, el ratón con su cable, la taza, carpetas con el sello, el bote de
  // bolígrafos, un auricular
  rect(140, 138, 184, 143, C.k); rect(141, 138, 183, 142, hex('#2a2c34')); for (let y = 139; y < 142; y++) for (let x = 142; x < 183; x += 2) pset(x, y, hex('#4a4e58')); rect(152, 141, 170, 141, hex('#4a4e58'));
  rect(192, 139, 196, 142, C.k); rect(193, 139, 195, 141, hex('#3a3e48')); pset(194, 139, hex('#6a6e78')); linea(194, 138, 190, 136, C.k);
  rect(224, 134, 231, 142, C.k); rect(225, 134, 230, 141, C.blanco); rect(225, 134, 230, 135, hex('#3a78d8')); rect(231, 136, 232, 139, C.k); rect(225, 134, 226, 141, hex('#ffffff'));
  for (let k = 0; k < 4; k++) { const y = 141 - k * 2; rect(84 + k, y - 1, 112 + k, y, H.manila); rect(84 + k, y, 112 + k, y, H.manilaS); }
  rect(92, 134, 104, 135, H.borde); rect(106, 133, 110, 135, C.rojo); pset(108, 134, hex('#ffd0c8'));
  rect(118, 132, 123, 141, C.k); rect(119, 132, 122, 140, hex('#3a4458')); for (const [x, c] of [[119, C.rojo], [120, C.azul], [122, C.k]]) linea(x, 128, x, 132, c);
  rect(204, 138, 214, 141, C.k); rect(205, 138, 213, 140, hex('#2a2c34')); disco(206, 136, 2, hex('#2a2c34'));
  // la moqueta
  rect(0, 162, 319, 179, H.moq);
  for (let y = 162; y < 180; y++) for (let x = 0; x < 320; x++) { const n = h(x, y, 593); if (n < 0.15) pset(x, y, H.moqS); else if (n > 0.9) pset(x, y, H.moqL); }
  for (const y of [166, 173]) rect(0, y, 319, y, H.moqJ); for (let k = -8; k <= 8; k++) linea(160 + k * 30, 162, 160 + k * 46, 179, H.moqJ);
  for (let y = 162; y < 167; y++) for (let x = 0; x < 320; x++) pset(x, y, h_mez(R.pget(x, y), C.k, 0.3 * (167 - y) / 5));
  // el regleta en el suelo con su cable y una hoja caída
  rect(96, 170, 118, 172, C.k); rect(97, 170, 117, 171, hex('#d8dce0')); for (let x = 100; x < 116; x += 5) pset(x, 170, C.k); pset(115, 171, C.rojo); linea(96, 171, 80, 164, C.k);
  rect(232, 172, 240, 174, H.borde); rect(233, 175, 241, 175, H.moqS); for (let x = 234; x < 239; x += 2) pset(x, 173, hex('#8a8aa0'));
}

// el respaldo de una silla de oficina en primer plano: el marco negro redondeado, la malla tramada con la luz de la sala
// por arriba, la banda lumbar acolchada y el brillo del borde
function h_respaldo(R, cx, y0) {
  const { rect, pset } = R;
  for (let y = y0; y < 180; y++) { const d = y - y0, w = Math.round(d < 3 ? 10 + d * 2 : 16 + Math.min(4, d * 0.15)); rect(cx - w, y, cx + w, y, C.k);
    if (d > 1) for (let x = cx - w + 2; x <= cx + w - 2; x++) pset(x, y, (x + y) % 2 ? hex('#30333e') : d < 12 ? hex('#4a4e5c') : hex('#262830'));
    if (d > 2) { pset(cx - w + 1, y, hex('#5a5e6c')); pset(cx + w - 1, y, hex('#1a1c22')); } }
  rect(cx - 15, y0 + 20, cx + 15, y0 + 26, hex('#1e2028')); rect(cx - 15, y0 + 20, cx + 15, y0 + 20, hex('#4a4e5c')); for (let x = cx - 13; x < cx + 14; x += 4) pset(x, y0 + 23, hex('#3a3e4a'));
  rect(cx - 8, y0 + 1, cx + 4, y0 + 1, hex('#7a7e8c'));
}

// geometría de cada cámara: suelo, horizonte de las lomas, sol [x, y, r], humo [x, y, rx, ry], cúpula [x, y, r], torre
// [x, base, cima, ancho], valla [x0, base, cima, paso], garita [x0, x1, cima, base], coches [x, base, tipo, color],
// focos [x, base, cima], farola [x, base, cima], cámaras [x, y]
const I_GEO = {
  general: { suelo: 156, hor: 100, sol: [46, 92, 8], humo: [200, 60, 17, 10], cupula: [170, 72, 13], torre: [236, 82, 30, 6],
    valla: [44, 126, 104, 24], garita: [8, 44, 104, 136], coches: [[96, 146, 0, 'plata'], [180, 146, 0, 'azul'], [222, 146, 1, 'verde']],
    focos: [[96, 114, 60], [140, 114, 64], [300, 114, 58]], farola: [206, 130, 70], camaras: [[104, 104], [272, 104]], esc: 1 },
  cerca: { suelo: 172, hor: 140, sol: [22, 132, 10], humo: [170, 57, 36, 19], cupula: [170, 108, 24], torre: [46, 146, 26, 12],
    valla: [0, 152, 108, 34], garita: null, coches: [[-4, 172, 0, 'plata']], focos: [[268, 148, 66]], farola: null,
    camaras: [[238, 108]], esc: 2 },
};

// la paleta del lugar al atardecer (se crea una vez)
let I_P = null;

function i_pal() {
  if (I_P) return I_P;
  const x = (a) => a.map(hex);
  I_P = {
    cielo: x(['#2a1c48', '#3a2254', '#52285c', '#6e3060', '#8e3a60', '#b04a5c', '#d0624e', '#e8824a', '#f4a452', '#fac46a', '#fde08e']),
    sol: hex('#fff2c0'), solM: hex('#ffd87a'), resplandor: hex('#ffcc80'),
    nubeA: x(['#3e2652', '#5a3462', '#7a4468', '#b4607a']),   // las altas: sombra, cuerpo, luz, filo rosa
    nubeB: x(['#5a3058', '#8a4a62', '#c86a62', '#f4a86a']),   // las de en medio
    nubeC: x(['#7a3e58', '#b0565a', '#e8824e', '#ffd080']),   // las bajas, junto al sol: filo de oro
    loma0: x(['#8a4a68', '#9a5470', '#a8607a']), loma1: x(['#5a3458', '#66405e', '#744a66']),
    conc: x(['#3e2e46', '#54404e', '#6e5258', '#8a6662', '#a87c6c', '#c69476', '#e2ae86', '#f6cc9e']),
    junta: hex('#3a2a40'), acero: x(['#2a2232', '#3e3444', '#5a4c5a', '#7a6a72']),
    domo: x(['#7a6a8a', '#9a88a4', '#bcaab8', '#dcc4c4', '#f2d8c8', '#fff0dc']),
    torre: hex('#2e2234'), torreL: hex('#c87858'), grava: x(['#4a3a48', '#5e4a54', '#76585c', '#906c66']),
    malla: hex('#9a8a8e'), mallaS: hex('#5e5260'), poste: hex('#a69aa0'), posteS: hex('#4e4454'), posteL: hex('#f0c8a0'), espino: hex('#c0b0b0'),
    asfalto: x(['#2a2230', '#342a38', '#3e3240', '#4a3c48', '#584852']), raya: hex('#b8a898'), rayaA: hex('#c8a050'), sombra: hex('#221a2c'),
    bordillo: x(['#5e4e58', '#8a7270', '#c09a86']),
    cieloR: x(['#d07a6a', '#e89a6a', '#f4b878', '#f8d090']), vidrioS: hex('#3a2a48'), brillo: hex('#fff4dc'),
    coche: hex('#5a1c26'), cocheL: hex('#8a3a40'), cocheS: hex('#2e0e16'), metalS: hex('#4a4450'), metalL: hex('#c8c0c8'),
    luzSodio: hex('#ffb85a'), luzSodioL: hex('#fff0c0'), luzRosa: hex('#f0a0a8'), baliza: hex('#ff3020'), balizaL: hex('#ffb0a0'),
    ventana: hex('#f8d88a'), ventanaS: hex('#c89a52'), pantalla: hex('#6ac8c8'), hierba: x(['#3a3a2a', '#5a5a3a', '#8a7a4a']),
    guarda: hex('#2a2e3a'), guardaL: hex('#4a5266'), piel: hex('#d8a07a'), rojo: hex('#c8303a'), blanco: hex('#f0e8e0'),
  };
  return I_P;
}

// la trama de Bayer 4 × 4 (0–1)
const I_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const i_b4 = (x, y) => (I_B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;

// mezcla de dos colores (a = 0, el primero; 1, el segundo)
function i_mez(c1, c2, a) {
  const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0;
}

// una capa fija que se pinta una sola vez por lienzo y clave (con hueco: lo que no se pinta queda «vacío» y no se pega)
const I_VACIO = 0x01020304, I_CAPAS = new WeakMap();

function i_capa(R, clave, hueco, dibuja) {
  let m = I_CAPAS.get(R); if (!m) I_CAPAS.set(R, (m = {}));
  if (!m[clave]) { const b = R.nuevo(); if (hueco) b.fill(I_VACIO); const prev = R.usar(b); dibuja(); R.usar(prev); m[clave] = b; }
  return m[clave];
}

// pega una capa con hueco sobre el lienzo (un recorrido de la pantalla)
function i_pegar(R, b) { const B = R.buf; for (let i = 0; i < 57600; i++) { const c = b[i]; if (c !== I_VACIO) B[i] = c; } }

// un disco cuyo color da una función (x, y); lo que devuelve null no se pinta
function i_disco(R, cx, cy, r, fn) { for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy; if (dx * dx + dy * dy > r * r) continue; const c = fn(x, y); if (c != null) R.pset(x, y, c); } }

// un color de una rampa por un valor 0–1, tramado
const i_rampa = (P, v, x, y) => P[Math.max(0, Math.min(P.length - 1, Math.floor(v * (P.length - 1) + i_b4(x, y))))];

// el cielo del atardecer: degradado tramado hasta el horizonte, el resplandor alrededor del sol y el sol (fijo)
function i_cieloTarde(R, G) {
  const P = i_pal(), B = R.buf, [sx, sy, sr] = G.sol, hor = G.hor;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const f = Math.min(1, y / (hor + 6)), d = Math.hypot((x - sx) * 0.55, (y - sy) * 1.3);
    let v = f * 0.92 + Math.max(0, 1 - d / 90) * 0.22 + (h(x >> 3, y >> 2, 7) - 0.5) * 0.03;
    let c = i_rampa(P.cielo, Math.min(1, v), x, y);
    if (d < 40) c = i_mez(c, P.resplandor, Math.max(0, 1 - d / 40) * 0.55);
    B[y * 320 + x] = c;
  }
  // el sol: el disco con el borde más caliente y unas franjas finas de bruma que lo cruzan
  R.disco(sx, sy, sr + 2, i_mez(P.solM, P.resplandor, 0.4)); R.disco(sx, sy, sr, P.solM); R.disco(sx - 1, sy - 1, sr - 2, P.sol);
  for (const dy of [-3, 2, 5]) for (let x = sx - sr - 3; x <= sx + sr + 3; x++) if (h(x, dy, 9) < 0.8) R.pset(x, sy + dy, i_mez(R.pget(x, sy + dy), P.cielo[7], 0.45));
}

// las nubes del atardecer, alargadas, de tres tonos (lomo en sombra, cuerpo, panza encendida por el sol de abajo); tres
// capas a tres velocidades; por encima de y 44 se quedan suaves (la barra del año y la zona de Atom, tranquilas)
function i_nubesTarde(R, t, G) {
  const P = i_pal(), B = R.buf, cerca = G.esc === 2, k0 = cerca ? 1.25 : 1;
  const NUB = [ // [y, largo, grueso, velocidad, capa, semilla]
    [24, 70, 3, 0.6, 0], [34, 90, 4, 0.8, 0], [46, 60, 4, 1.2, 1], [56, 100, 5, 1.4, 1], [66, 50, 4, 1.8, 1], [76, 80, 4, 2.4, 2], [86, 46, 3, 2.9, 2]];
  NUB.forEach(([y0, lar, gr, vel, capa], k) => {
    const yc0 = cerca ? Math.round(y0 * 1.35 - 4) : y0, L = lar * k0, g = gr * k0, rp = [P.nubeA, P.nubeB, P.nubeC][capa];
    if (yc0 > G.hor - 6) return;
    const xc = ((h(k, 3, 41) * 420 + t * vel) % (420 + L)) - L / 2 - 50, suave = yc0 < 44;
    for (let x = Math.max(0, Math.floor(xc - L / 2)); x <= Math.min(319, Math.ceil(xc + L / 2)); x++) {
      const u = (x - xc) / (L / 2), e = 1 - u * u; if (e <= 0) continue;
      const ond = Math.sin(x * 0.21 + k * 3 + t * 0.15) * 0.8 + Math.sin(x * 0.07 + k) * 1.2;
      const arriba = g * Math.sqrt(e) * (0.8 + 0.4 * h(Math.floor((x - xc + 400) / 6), k, 42)) + ond * 0.4, abajo = g * 0.45 * Math.sqrt(e);
      const yc = yc0 + u * u * 2;
      for (let y = Math.floor(yc - arriba); y <= Math.ceil(yc + abajo); y++) {
        if (y < 0 || y >= 180) continue;
        const v = (y - (yc - arriba)) / Math.max(1, arriba + abajo); // 0 arriba, 1 la panza
        if (e < 0.35 && i_b4(x, y) > e / 0.35) continue;       // los extremos, deshilachados
        let i = v > 0.82 ? 3 : v > 0.55 ? 2 : v > 0.2 ? 1 : 0;
        if (suave) i = Math.min(i, 2);
        const p = y * 320 + x; B[p] = suave ? i_mez(B[p], rp[i], 0.55) : rp[i];
      } }
  });
}

// pájaros que cruzan despacio el cielo en una uve suelta, batiendo las alas (siluetas oscuras contra el ocaso)
function i_pajaros(R, t, G) {
  const c = hex('#2a1a30'), cerca = G.esc === 2;
  for (let k = 0; k < 4; k++) {
    const ciclo = 26, u = ((t + k * 0.6) % ciclo) / ciclo, x = Math.round(-20 + u * 300 - Math.ceil(k / 2) * 9 - (k % 2) * 2), y = Math.round((cerca ? 70 : 50) + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 4 + Math.sin(t * 0.7 + k) * 1.5);
    if (x > 270 && y < 46) continue;
    const a = Math.sin(t * 7 + k * 1.7) > 0;
    R.pset(x, y, c); R.pset(x - 1, y - (a ? 1 : 0), c); R.pset(x + 1, y - (a ? 1 : 0), c); R.pset(x - 2, y - (a ? 2 : -1) + (a ? 0 : 0), c); R.pset(x + 2, y - (a ? 2 : -1), c);
  }
}

// EL OBJETO COMO DE HUMO: una masa gris mate de varios lóbulos cuyos radios respiran muy despacio (el centro no se mueve);
// el borde se funde con el cielo (mezcla, no línea), la panza de abajo a la izquierda coge el naranja del sol bajo y la
// parte de arriba a la derecha queda en sombra; por dentro, volutas lentas. u 0–1: de nada a entero (se condensa).
function i_humo(R, t, cx, cy, rx, ry, u) {
  const P = i_pal(), B = R.buf, H = [hex('#5e5a62'), hex('#7a7478'), hex('#9a928e'), hex('#b8aea4'), hex('#d6b8a0')];
  const L = [];
  for (let k = 0; k < 9; k++) { const a = k * 2.4 + 0.3, d = k === 0 ? 0 : 0.35 + h(k, 1, 51) * 0.35;
    L.push([Math.cos(a) * d * rx + Math.sin(t * 0.13 + k) * rx * 0.05, Math.sin(a) * d * ry * 0.9 + Math.cos(t * 0.11 + k * 2) * ry * 0.05,
      (0.42 + h(k, 2, 52) * 0.2) * rx * (1 + Math.sin(t * 0.21 + k * 1.3) * 0.08), (0.45 + h(k, 3, 53) * 0.2) * ry * (1 + Math.cos(t * 0.17 + k) * 0.08)]); }
  const umbral = 1 - 0.75 * u;
  for (let y = Math.floor(cy - ry * 1.5); y <= Math.ceil(cy + ry * 1.5); y++) {
    if (y < 0 || y >= 180) continue;
    for (let x = Math.floor(cx - rx * 1.5); x <= Math.ceil(cx + rx * 1.5); x++) {
      if (x < 0 || x >= 320) continue;
      let f = 0; for (const [lx, ly, a, b] of L) { const dx = (x - cx - lx) / a, dy = (y - cy - ly) / b; f += Math.exp(-(dx * dx + dy * dy)); }
      // volutas lentas por dentro y en el borde
      const n = Math.sin((x - cx) * 0.33 + Math.sin((y - cy) * 0.4 + t * 0.25) * 1.3 + t * 0.12) * 0.07 + (h(Math.floor((x + t * 0.8) / 3), y >> 1, 54) - 0.5) * 0.08;
      const v = f + n; if (v < umbral * 0.55) continue;
      const a = Math.min(1, (v - umbral * 0.55) / (umbral * 0.32 + 0.06)) * Math.min(1, u * 1.6);   // borde blando
      const nx = (x - cx) / rx, ny = (y - cy) / ry;
      let l = 0.5 - nx * 0.24 + ny * 0.14 + Math.min(0.2, (f - 0.6) * 0.15) + n * 0.9;   // la luz viene de abajo a la izquierda
      if (ny > 0.25 && nx < 0.2) l += 0.18 * (ny - 0.25);
      const c = H[Math.max(0, Math.min(4, Math.floor(l * 4.4 + i_b4(x, y) * 0.55 - 0.27)))];
      const p = y * 320 + x; B[p] = i_mez(B[p], c, a * 0.97);
    } }
}

// hormigón: la pared de un edificio sin ventanas (paneles, juntas, chorretones, la luz que cae de izquierda a derecha)
function i_pared(R, x0, x1, top, base, luz0, luz1, sem, panel = 14) {
  const P = i_pal();
  for (let y = top; y <= base; y++) for (let x = x0; x <= x1; x++) {
    const u = (x - x0) / Math.max(1, x1 - x0); let v = luz0 + (luz1 - luz0) * u + (h(x, y, sem) - 0.5) * 0.08 + (h(x >> 2, y >> 2, sem + 1) - 0.5) * 0.06;
    const dTop = y - top; if (dTop < 2) v += 0.22; else if (dTop < 4) v -= 0.12;   // el pretil y su sombra
    if (dTop >= 4 && dTop < 18 && h(x, 0, sem + 2) < 0.35 && dTop < 6 + h(x >> 1, 1, sem + 3) * 14) v -= 0.1;   // chorretones
    if (base - y < 3) v -= 0.08;   // el zócalo sucio
    let c = i_rampa(P.conc, v, x, y);
    if (((x - x0) % panel === 0 && x > x0) || ((base - y) % 11 === 0 && dTop > 3)) c = i_mez(c, P.junta, 0.55);
    R.pset(x, y, c);
  }
}

// un edificio bajo: la cara de la izquierda (encendida) y la de enfrente (a contraluz rasante), sin ventanas
function i_edificio(R, x0, x1, top, base, lado, sem) {
  if (lado > 0) { // la cara del lado, que mira al sol: estrecha y encendida
    for (let x = x0 - lado; x < x0; x++) { const k = (x - x0 + lado) / lado, yt = Math.round(top + 2 - k * 2);
      i_pared(R, x, x, yt, base, 0.92 - k * 0.1, 0.92 - k * 0.1, sem + 9, 99); } }
  i_pared(R, x0, x1, top, base, 0.62, 0.38, sem);
}

// una puerta de acero hundida con su aplique encima (el aplique se enciende en la vida)
function i_puerta(R, x, base, w = 7, alto = 13) {
  const P = i_pal();
  R.rect(x - 1, base - alto - 1, x + w + 1, base, P.conc[1]);
  for (let y = base - alto; y <= base; y++) for (let xx = x; xx <= x + w; xx++) R.pset(xx, y, xx === x ? P.acero[0] : (y - base + alto) % 4 === 0 ? P.acero[1] : xx < x + 2 ? P.acero[3] : P.acero[2]);
  R.pset(x + w - 2, base - alto / 2, P.posteL);
  R.rect(x + w / 2 - 1, base - alto - 4, x + w / 2 + 1, base - alto - 3, P.acero[1]);
}

// una torre de celosía: dos patas que se juntan arriba, riostras en zigzag, la plataforma y las antenas
function i_torre(R, x, base, cima, ancho) {
  const P = i_pal(), alto = base - cima;
  const izq = (y) => x - ancho / 2 * (0.25 + 0.75 * (y - cima) / alto), der = (y) => x + ancho / 2 * (0.25 + 0.75 * (y - cima) / alto);
  R.linea(Math.round(izq(base)), base, Math.round(izq(cima)), cima, P.torreL); R.linea(Math.round(der(base)), base, Math.round(der(cima)), cima, P.torre);
  const paso = Math.max(4, Math.round(ancho * 0.9));
  for (let y = base; y > cima + paso; y -= paso) { const y2 = y - paso;
    R.linea(Math.round(izq(y)), y, Math.round(der(y2)), y2, P.torre); R.linea(Math.round(der(y)), y, Math.round(izq(y2)), y2, P.torre);
    R.linea(Math.round(izq(y)), y, Math.round(der(y)), y, P.torre); }
  // la plataforma, las antenas de látigo y un panel
  R.rect(Math.round(izq(cima + 6)) - 2, cima + 6, Math.round(der(cima + 6)) + 2, cima + 6, P.torre);
  R.linea(x, cima, x, cima - 6, P.torre); R.linea(x - 2, cima + 2, x - 2, cima - 3, P.torre);
  R.rect(Math.round(der(cima + 14)), cima + 11, Math.round(der(cima + 14)) + 1, cima + 16, P.torre); R.pset(Math.round(der(cima + 14)), cima + 11, P.torreL);
}

// la cúpula geodésica del radar sobre su tambor (blanca, teñida de naranja por la izquierda, violeta por la derecha)
function i_cupula(R, cx, cy, r) {
  const P = i_pal();
  R.rect(cx - r + 1, cy, cx + r - 1, cy + Math.round(r * 0.35), P.conc[3]);
  for (let x = cx - r + 1; x <= cx + r - 1; x++) R.linea(x, cy, x, cy + Math.round(r * 0.35), x < cx - r * 0.5 ? P.conc[5] : x > cx + r * 0.4 ? P.conc[1] : P.conc[3]);
  i_disco(R, cx, cy, r, (x, y) => {
    if (y > cy + 1) return null;
    const nx = (x + 0.5 - cx) / r, ny = (y + 0.5 - cy) / r, nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
    const l = 0.55 - nx * 0.45 - ny * 0.1 + nz * 0.15, lon = Math.asin(Math.max(-1, Math.min(1, nx / Math.max(0.2, Math.sqrt(1 - ny * ny))))) * 6 / Math.PI, lat = -ny * 4;
    let c = i_rampa(P.domo, l, x, y);
    const fl = (lon + 20) % 1, fa = (lat + 20) % 1, fd = (lon * 0.5 + lat + 20) % 1;
    if (fl < 0.12 || fa < 0.1 || fd < 0.08) c = i_mez(c, P.domo[0], 0.35);
    return c; });
}

// una antena parabólica en su pie, mirando al cielo hacia la derecha
function i_parabola(R, x, base, r) {
  const P = i_pal();
  R.linea(x, base, x, base - r, P.acero[1]); R.linea(x - 2, base, x + 2, base, P.acero[1]);
  for (let k = -r; k <= r; k++) { const y = base - r - Math.round(k * 0.7), w = Math.round(Math.sqrt(r * r - k * k) * 0.45);
    for (let i = -w; i <= w; i++) R.pset(x + i + Math.round(k * 0.3), y, i < 0 ? P.domo[4] : i < w * 0.4 ? P.domo[2] : P.domo[0]); }
  R.linea(x, base - r, x + Math.round(r * 0.9), base - r - Math.round(r * 0.5), P.acero[0]);
}

// un poste de focos (dos proyectores en lo alto, apagados; la luz la pone la vida)
function i_posteFocos(R, x, base, cima) {
  const P = i_pal();
  R.linea(x, base, x, cima, P.posteS); R.linea(x - 1, base, x - 1, cima + 2, P.posteL);
  R.rect(x - 5, cima, x + 5, cima, P.posteS);
  for (const dx of [-4, 3]) { R.rect(x + dx, cima + 1, x + dx + 2, cima + 3, P.acero[1]); R.pset(x + dx, cima + 1, P.acero[3]); }
}

// un coche de 2005 de perfil, a la izquierda el morro: berlina (tipo 0) o todoterreno (tipo 1); s escala; con su sombra
// larga hacia la derecha y el cielo del atardecer en los cristales
function i_coche(R, x, base, tipo, col, s = 1) {
  const P = i_pal();
  const COL = { plata: ['#5e5a6a', '#9a929e', '#d0c4c4', '#f4dccc'], azul: ['#1a1e3a', '#2a3460', '#4a5a8a', '#a08aa0'], verde: ['#1e2a26', '#30443a', '#4e6656', '#a89880'] }[col].map(hex);
  const L = Math.round((tipo ? 38 : 40) * s), alto = Math.round((tipo ? 17 : 14) * s), ruedaR = Math.round(3.4 * s);
  // la sombra larga hacia la derecha (el sol bajo, a la izquierda)
  for (let y = base - Math.round(2 * s); y <= base + Math.round(1 * s); y++) for (let xx = x + 2; xx < x + L + Math.round(26 * s); xx++) {
    const f = (xx - x - L) / (26 * s); if (f > 0 && i_b4(xx, y) < f) continue; if (xx >= 0 && xx < 320) R.pset(xx, y, i_mez(R.pget(xx, y), P.sombra, 0.75)); }
  const cuerpo = base - ruedaR, techo = base - alto;
  // la carrocería: la caja de abajo con el capó y el maletero, y la cabina (más alta y cuadrada en el todoterreno)
  const cab0 = x + Math.round((tipo ? 9 : 11) * s), cab1 = x + L - Math.round((tipo ? 3 : 9) * s), cint = cuerpo - Math.round((tipo ? 7 : 6) * s);
  for (let xx = x; xx < x + L; xx++) {
    const borde = Math.min(xx - x, x + L - 1 - xx), yTop = cint + (borde < 2 ? 2 - borde : 0);
    for (let y = yTop; y <= cuerpo; y++) { const d = y - yTop;
      R.pset(xx, y, d === 0 ? COL[3] : d < 2 ? COL[2] : y > cuerpo - 1 ? COL[0] : y === cint + Math.round(3 * s) ? COL[0] : COL[1]); } }
  R.poligono([[cab0 - Math.round(4 * s), cint], [cab0, techo], [cab1 - (tipo ? 0 : Math.round(3 * s)), techo], [cab1 + (tipo ? 0 : Math.round(2 * s)), cint]], (xx, y) => y === techo ? COL[3] : COL[1]);
  // los cristales con el cielo reflejado y el pilar del medio
  R.poligono([[cab0 - Math.round(2 * s), cint], [cab0 + 1, techo + 2], [cab1 - (tipo ? 2 : Math.round(4 * s)), techo + 2], [cab1 - (tipo ? 1 : 0), cint]], (xx, y) => {
    const f = (y - techo) / Math.max(1, cint - techo); return i_mez(P.cieloR[Math.min(3, Math.floor(f * 4))], P.vidrioS, 0.3 + f * 0.25); });
  const pil = Math.round((cab0 + cab1) / 2); R.linea(pil, techo + 2, pil, cint, COL[0]);
  // el faro, el piloto, el retrovisor, el tirador y las ruedas (con su tapacubos) apoyadas en el suelo
  R.rect(x, cint + 1, x + 1, cint + 2, P.blanco); R.rect(x + L - 2, cint + 1, x + L - 1, cint + 2, P.rojo);
  R.pset(cab0 - Math.round(3 * s), cint - 1, COL[0]); R.pset(pil + 2, cint + 2, COL[3]);
  for (const wx of [x + Math.round(8 * s), x + L - Math.round(8 * s)]) { R.disco(wx, base - ruedaR, ruedaR + 0.5, hex('#141018')); R.disco(wx, base - ruedaR, ruedaR * 0.5, COL[2]); R.pset(wx - 1, base - ruedaR - 1, COL[3]); }
  if (tipo) { R.rect(cab0, techo - 1, cab1 - 2, techo - 1, COL[0]); R.rect(x + L, cuerpo - Math.round(8 * s), x + L + 1, cuerpo - Math.round(3 * s), hex('#141018')); }
}

// LO DE LEJOS (capa fija): las lomas, la llanura, los edificios con su cúpula, la torre, las parábolas, los postes de
// focos, la grava del recinto con las sombras largas de los edificios
function i_lejos(R, G) {
  const P = i_pal(), hor = G.hor, cerca = G.esc === 2;
  // dos filas de lomas (la de atrás, más clara por la bruma)
  for (let x = 0; x < 320; x++) {
    const y0 = Math.round(hor - 8 - Math.sin(x * 0.03 + 1) * 3 - Math.sin(x * 0.011) * 4 - (x > 180 && x < 250 ? (1 - Math.abs(x - 215) / 35) * 6 : 0) - h(x >> 2, 0, 61) * 1.5);
    const y1 = Math.round(hor - 3 - Math.sin(x * 0.05 + 3) * 2 - Math.sin(x * 0.017 + 1) * 2.5);
    for (let y = y0; y < hor + 1; y++) R.pset(x, y, y < y1 ? P.loma0[Math.min(2, Math.floor((y - y0) / 2 + h(x, y, 62) * 0.8)) % 3] : P.loma1[(y - y1 < 1) ? 2 : h(x, y, 63) < 0.3 ? 0 : 1]);
  }
  // la llanura del recinto y la grava (de la base de las lomas a la valla), con las sombras largas
  const baseE = cerca ? 146 : 114, yValla = G.valla[1];
  for (let y = hor; y <= yValla; y++) for (let x = 0; x < 320; x++) {
    const f = (y - hor) / Math.max(1, yValla - hor);
    let v = 0.35 + f * 0.35 + (h(x, y, 64) - 0.5) * 0.25; if (h(x, y, 65) < 0.04) v += 0.3;
    R.pset(x, y, i_rampa(P.grava, v, x, y));
  }
  // la cerca de lejos (postes y alambre del perímetro exterior) y matorrales en la llanura
  for (let x = 4; x < 320; x += 13) { R.linea(x, hor + 1, x, hor - 2, P.posteS); }
  for (let x = 0; x < 320; x++) if (x % 3 !== 0) R.pset(x, hor - 1, P.posteS);
  for (let k = 0; k < 16; k++) { const x = Math.round(h(k, 1, 66) * 320), y = hor + 2 + Math.round(h(k, 2, 66) * 6); R.rect(x - 1, y - 1, x + 1, y, P.hierba[1]); R.pset(x - 1, y - 1, P.hierba[2]); }
  if (!cerca) {
    // A: el bloque de la izquierda, con la puerta, rejillas, una caja eléctrica y la tubería; la unidad del aire en el tejado
    i_edificio(R, 70, 140, 78, 114, 8, 70);
    i_puerta(R, 100, 114); i_puerta(R, 124, 114, 6, 12);
    R.rect(80, 92, 88, 96, P.acero[1]); for (let y = 93; y <= 95; y++) R.linea(81, y, 87, y, y & 1 ? P.acero[3] : P.acero[0]);
    R.rect(112, 98, 116, 104, P.acero[2]); R.pset(112, 98, P.acero[3]); R.linea(118, 80, 118, 114, P.acero[1]); R.linea(117, 80, 117, 114, P.conc[5]);
    R.rect(76, 72, 92, 78, P.acero[2]); R.rect(76, 72, 92, 72, P.acero[3]); R.disco(84, 75, 2, P.acero[0]);
    R.rect(126, 70, 128, 78, P.acero[1]); R.pset(126, 70, P.acero[3]);   // el respiradero del vapor
    R.linea(108, 78, 108, 68, P.acero[0]);                               // el mástil del radar de barra
    // B: el de la cúpula
    i_edificio(R, 141, 200, 86, 114, 0, 80);
    i_cupula(R, G.cupula[0], G.cupula[1], G.cupula[2]);
    i_puerta(R, 180, 114);
    for (let y = 92; y <= 100; y += 2) R.linea(150, y, 160, y, P.acero[1]);   // la rejilla grande
    // C: la nave larga con la persiana del muelle, las parábolas en el tejado; la torre se levanta detrás
    i_torre(R, G.torre[0], G.torre[1], G.torre[2], G.torre[3]);
    i_edificio(R, 206, 304, 82, 114, 0, 90);
    for (let y = 92; y <= 113; y++) R.linea(240, y, 266, y, y === 92 ? P.acero[0] : y % 2 ? P.acero[2] : P.acero[3]);
    R.rect(238, 113, 268, 114, P.conc[2]);
    i_puerta(R, 280, 114); i_puerta(R, 214, 114, 6, 12);
    i_parabola(R, 262, 82, 7); i_parabola(R, 288, 82, 5);
    R.rect(296, 76, 302, 82, P.acero[2]); R.linea(296, 76, 302, 76, P.acero[3]);
    // las sombras largas de los edificios hacia la derecha sobre la grava
    for (const [xa, xb] of [[140, 170], [200, 230], [304, 320]]) for (let y = 114; y <= 118; y++) for (let x = xa; x <= xb; x++) if (i_b4(x, y) > (x - xa) / (xb - xa) * 0.9) R.pset(x, y, i_mez(R.pget(x, y), P.sombra, 0.45));
  } else {
    // la torre a la izquierda, el edificio grande de la cúpula, y a la derecha una nave más baja con su parábola
    i_torre(R, G.torre[0], G.torre[1], G.torre[2], G.torre[3]);
    i_edificio(R, 82, 262, 116, 146, 10, 71, 18);
    i_cupula(R, G.cupula[0], G.cupula[1], G.cupula[2]);
    i_puerta(R, 112, 146, 10, 18); i_puerta(R, 228, 146, 10, 18);
    R.rect(96, 124, 106, 130, P.acero[1]); for (let y = 125; y <= 129; y++) R.linea(97, y, 105, y, y & 1 ? P.acero[3] : P.acero[0]);
    R.linea(140, 118, 140, 146, P.acero[1]); R.linea(139, 118, 139, 146, P.conc[5]);
    for (let y = 124; y <= 136; y += 2) R.linea(196, y, 214, y, P.acero[1]);
    R.rect(244, 110, 256, 116, P.acero[2]); R.rect(244, 110, 256, 110, P.acero[3]);
    i_edificio(R, 276, 320, 128, 148, 4, 93, 16);
    i_parabola(R, 296, 128, 8);
    for (let y = 146; y <= 150; y++) for (let x = 262; x <= 290; x++) if (i_b4(x, y) > (x - 262) / 28 * 0.9) R.pset(x, y, i_mez(R.pget(x, y), P.sombra, 0.45));
  }
  if (!cerca) {
    // dentro del recinto: la furgoneta blanca aparcada junto al muelle, el transformador con su cerquilla, aires en la
    // pared, conductos y un aviso de peligro (un triángulo con «!», sin letras)
    i_coche(R, 270, 121, 1, 'plata', 0.75);
    R.rect(40, 104, 56, 116, P.acero[2]); R.rect(40, 104, 56, 104, P.acero[3]); for (let x = 42; x <= 54; x += 3) R.linea(x, 106, x, 115, P.acero[1]);
    for (let x = 36; x <= 60; x++) { R.pset(x, 108, P.posteS); if (x % 4 === 0) R.linea(x, 108, x, 117, P.posteS); }
    i_aire(R, 146, 102); i_aire(R, 190, 100); i_aire(R, 222, 96);
    R.linea(70, 88, 140, 88, P.acero[1]); R.linea(70, 87, 140, 87, P.conc[5]); R.linea(206, 90, 236, 90, P.acero[1]);
    i_aviso(R, 132, 96, 1); i_aviso(R, 272, 100, 1);
  } else {
    i_aire(R, 158, 128); i_aire(R, 248, 132); i_aviso(R, 132, 128, 1); R.linea(82, 122, 262, 122, P.acero[1]); R.linea(82, 121, 262, 121, P.conc[5]);
  }
  for (const [x, base, cima] of G.focos) i_posteFocos(R, x, base, cima);
}

// un aparato de aire acondicionado en la pared: la caja con su rejilla y el ventilador, y el tubo que baja
function i_aire(R, x, y) {
  const P = i_pal();
  R.rect(x, y, x + 9, y + 6, P.acero[2]); R.rect(x, y, x + 9, y, P.acero[3]); R.rect(x, y + 6, x + 9, y + 6, P.acero[0]);
  i_disco(R, x + 6, y + 3, 2.2, (xx, yy) => ((xx + yy) & 1 ? P.acero[0] : P.acero[1]));
  for (let yy = y + 2; yy <= y + 5; yy += 2) R.linea(x + 1, yy, x + 3, yy, P.acero[0]);
  R.linea(x + 2, y + 7, x + 2, y + 12, P.acero[1]);
}

// un aviso de peligro sin letras: placa blanca con el borde rojo y un triángulo amarillo con «!»
function i_aviso(R, x, y, s = 1) {
  const P = i_pal(), w = 7 * s, hh = 6 * s;
  R.rect(x, y, x + w, y + hh, P.rojo); R.rect(x + 1, y + 1, x + w - 1, y + hh - 1, P.blanco);
  R.poligono([[x + w / 2 + 0.5, y + 1.5], [x + w - 1.5, y + hh - 1], [x + 1.5, y + hh - 1]], hex('#f0c030'));
  const mx = Math.round(x + w / 2), K = hex('#1a1424');
  if (s > 1) { R.rect(mx, y + 4, mx, y + hh - 5, K); R.pset(mx, y + hh - 3, K); } else { R.pset(mx, y + 3, K); R.pset(mx, y + hh - 2, K); }
}

// LO DE CERCA (capa fija): la valla de malla con su espiral de espino, la garita y la barrera, el aparcamiento y los coches
function i_cerca(R, G) {
  const P = i_pal(), cerca = G.esc === 2, [vx0, vb, vt, paso] = G.valla, malla = cerca ? 6 : 4;
  // el aparcamiento: asfalto con grano, la luz rasante que llega de la izquierda, grietas, manchas, rayas gastadas, topes
  for (let y = vb + 1; y < 180; y++) for (let x = 0; x < 320; x++) {
    const f = (y - vb) / (180 - vb);
    let v = 0.5 - f * 0.15 + Math.max(0, 0.3 - x / 400) * (1 - f) + (h(x, y, 71) - 0.5) * 0.28 + (h(x >> 3, y >> 2, 72) - 0.5) * 0.12;
    if (h(x >> 4, y >> 3, 73) < 0.12) v -= 0.18;   // las manchas de aceite
    R.pset(x, y, i_rampa(P.asfalto, v, x, y));
  }
  // el bordillo al pie de la valla, encendido en su canto
  for (let x = 0; x < 320; x++) { R.pset(x, vb, P.bordillo[2]); R.pset(x, vb + 1, P.bordillo[1]); R.pset(x, vb + 2, h(x, 0, 74) < 0.5 ? P.bordillo[0] : P.asfalto[1]); }
  // grietas en zigzag
  for (let k = 0; k < (cerca ? 5 : 7); k++) { let x = Math.round(h(k, 1, 75) * 300 + 10), y = vb + 6 + Math.round(h(k, 2, 75) * (170 - vb - 6));
    for (let i = 0; i < 14; i++) { R.pset(x, y, P.asfalto[0]); x += h(k, i, 76) < 0.5 ? 1 : 2; y += h(k, i, 77) < 0.4 ? 1 : h(k, i, 77) < 0.7 ? 0 : -1; if (y >= 180) break; } }
  // las rayas de las plazas (en perspectiva, gastadas) y los topes de hormigón
  const rayas = cerca ? [[40, 154, -30, 180], [150, 154, 136, 180], [270, 154, 310, 180]] : [[86, 130, 70, 156], [134, 130, 128, 156], [176, 130, 178, 156], [220, 130, 228, 156], [262, 130, 276, 156], [34, 168, 26, 180], [112, 168, 108, 180], [252, 168, 258, 180]];
  for (const [xa, ya, xb, yb] of rayas) R.linea(xa, ya, xb, yb, (x, y) => (h(x, y, 78) < 0.75 ? i_mez(R.pget(x, y), P.raya, 0.7) : null));
  if (!cerca) { for (const x of [100, 152, 194, 240]) { R.rect(x, 140, x + 12, 141, P.bordillo[1]); R.rect(x, 140, x + 12, 140, P.bordillo[2]); }
    R.linea(0, 170, 320, 166, (x, y) => (((x >> 2) & 1) && h(x, 3, 79) < 0.8 ? i_mez(R.pget(x, y), P.rayaA, 0.6) : null)); }
  // el charco (la vida lo hace temblar con el cielo): un hueco más oscuro con el borde húmedo
  const [chx, chy, chr] = cerca ? [224, 165, 14] : [174, 168, 10];
  for (let y = chy - 3; y <= chy + 3; y++) for (let x = chx - chr; x <= chx + chr; x++) { const d = ((x - chx) / chr) ** 2 + ((y - chy) / (3.2 + Math.sin(x * 0.45) * 0.9)) ** 2; if (d < 1.2 && d > 0.8) R.pset(x, y, P.asfalto[0]); }
  // la sombra de rombos de la valla, tirada hacia la derecha sobre el asfalto
  for (let y = vb + 3; y < vb + (cerca ? 12 : 8); y++) for (let x = vx0; x < 320; x++) { const xs = x - (y - vb) * 3; if (((xs + y) % (malla * 2) === 0 || ((xs - y) % (malla * 2) + 400) % (malla * 2) === 0) && h(x, y, 80) < 0.7) R.pset(x, y, i_mez(R.pget(x, y), P.sombra, 0.5)); }
  // la tapa de la alcantarilla y la flecha pintada (un símbolo, sin letras)
  { const [mx, my, mr] = cerca ? [100, 176, 8] : [60, 166, 5];
    for (let y = my - 3; y <= my + 3; y++) for (let x = mx - mr - 1; x <= mx + mr + 1; x++) { const d = ((x - mx) / mr) ** 2 + ((y - my) / (mr * 0.35)) ** 2; if (d < 1) R.pset(x, y, d > 0.7 ? P.asfalto[0] : (x + y) % 3 === 0 ? P.asfalto[3] : P.asfalto[1]); } }
  { const [ax, ay, k] = cerca ? [300, 164, 2] : [228, 172, 1];
    R.poligono([[ax - 10 * k, ay - 1 * k], [ax, ay - 1 * k], [ax, ay - 3 * k], [ax + 6 * k, ay], [ax, ay + 3 * k], [ax, ay + 1 * k], [ax - 10 * k, ay + 1 * k]], (x, y) => (h(x, y, 89) < 0.8 ? i_mez(R.pget(x, y), P.raya, 0.6) : R.pget(x, y))); }
  // la malla romboidal: hilos finos (se ve el recinto entre ellos), algo más clara arriba, donde le da el sol
  for (let y = vt; y < vb; y++) for (let x = vx0; x < 320; x++) {
    const a = (x + y) % malla === 0, b = ((x - y) % malla + malla * 40) % malla === 0;
    if (a || b) R.pset(x, y, (a && b) ? P.mallaS : i_mez(P.mallaS, P.malla, 0.3 + 0.6 * (vb - y) / (vb - vt) * (x < 160 ? 1 : 0.7)));
  }
  // los tubos de arriba y abajo, los postes (con la luz en el canto izquierdo), los brazos inclinados con tres hilos de
  // espino y la espiral (concertina) de bucles
  R.linea(vx0, vt, 319, vt, P.poste); R.linea(vx0, vb - 1, 319, vb - 1, P.posteS);
  const brazo = cerca ? 10 : 6, sp = cerca ? 7 : 4;
  for (let x = vx0 + (cerca ? 10 : 12); x < 322; x += paso) {
    const g = cerca ? 2 : 1;
    for (let i = 0; i <= g; i++) R.linea(x + i, vt - 1, x + i, vb, i === 0 ? P.posteL : i === g ? P.posteS : P.poste);
    R.linea(x, vt, x - Math.round(brazo * 0.6), vt - brazo, P.posteS);
    R.pset(x, vt - 1, P.posteL);
  }
  for (let k = 0; k < 3; k++) { const y = vt - Math.round((k + 1) * brazo / 3.2); for (let x = vx0; x < 320; x++) { const yy = y + (((x >> 1) % 7) === 0 ? 1 : 0); R.pset(x - Math.round((k + 1) * brazo * 0.2), yy, ((x * 3 + k) % 9) < 1 ? P.espino : P.posteS); } }
  for (let x = vx0 - sp; x < 330; x += sp - 1) { const cy = vt - brazo + 1 - sp * 0.4; for (let a = 0; a < 24; a++) { const an = a / 24 * Math.PI * 2, px = Math.round(x + Math.cos(an) * sp * 0.75 + a * 0.06), py = Math.round(cy + Math.sin(an) * sp * 0.9);
    if (px >= 0 && px < 320 && py >= 0) R.pset(px, py, an > Math.PI * 1.1 && an < Math.PI * 1.7 ? P.espino : (a % 5 === 0 ? P.espino : P.mallaS)); } }
  // los avisos colgados de la malla (sin letras)
  for (const ax of (cerca ? [24, 186] : [70, 196, 286])) i_aviso(R, ax, vt + (cerca ? 14 : 8), cerca ? 2 : 1);
  // los hierbajos secos al pie de la valla (los que se mueven, en la vida)
  for (let x = vx0; x < 320; x += 2) if (h(x, 0, 81) < 0.5) { const hh = 2 + Math.round(h(x, 1, 81) * (cerca ? 6 : 3)); R.linea(x, vb - 1, x + (h(x, 2, 81) < 0.5 ? -1 : 1), vb - hh, P.hierba[h(x, 3, 81) < 0.5 ? 0 : 1]); }
  // la garita y la verja (solo en la general)
  if (G.garita) {
    const [g0, g1, gt, gb] = G.garita;
    // la puerta corredera abierta, plegada tras la garita, y el carril
    for (let x = g1; x < g1 + 40; x++) R.pset(x, vb + 1, P.acero[1]);
    i_pared(R, g0, g1, gt + 4, gb, 0.78, 0.5, 82, 9);
    R.rect(g0 - 2, gt, g1 + 2, gt + 3, P.conc[2]); R.rect(g0 - 2, gt, g1 + 2, gt, P.conc[6]); R.rect(g0 - 2, gt + 3, g1 + 2, gt + 3, P.conc[0]);
    // la ventana (se enciende en la vida), la puerta de la derecha y el foco ámbar del tejado
    R.rect(g0 + 5, gt + 8, g1 - 9, gt + 20, P.acero[0]); R.rect(g0 + 6, gt + 9, g1 - 10, gt + 19, P.ventanaS);
    R.rect(g1 - 7, gt + 10, g1 - 2, gb, P.acero[2]); R.pset(g1 - 3, gt + 22, P.posteL);
    R.rect(g0 + 4, gt + 21, g1 - 8, gt + 21, P.conc[6]);
    R.rect(g0 + 16, gt - 3, g0 + 19, gt - 1, P.acero[1]);
    // la barrera a rayas rojas y blancas, cerrada sobre la entrada, con su poste y contrapeso
    R.rect(g1 + 1, gb - 14, g1 + 3, gb, P.acero[1]); R.rect(g1 + 1, gb - 14, g1 + 1, gb, P.acero[3]);
    for (let x = g1 + 3; x < g1 + 42; x++) { const c = ((x - g1) >> 2) & 1 ? P.rojo : P.blanco; R.pset(x, gb - 12, c); R.pset(x, gb - 11, i_mez(c, P.sombra, 0.35)); }
    R.rect(g1 + 40, gb - 11, g1 + 41, gb, P.acero[2]);
    // la sombra larga de la garita sobre el asfalto
    for (let y = gb; y <= gb + 3; y++) for (let x = g1; x < g1 + 30; x++) if (i_b4(x, y) > (x - g1) / 30) R.pset(x, y, i_mez(R.pget(x, y), P.sombra, 0.55));
  }
  // la farola del aparcamiento, con su sombra larga
  if (G.farola) { const [fx, fb, fc] = G.farola;
    for (let x = fx; x < fx + 46; x++) if (h(x, 0, 83) < 0.85) R.pset(x, fb + 1 + Math.round((x - fx) * 0.05), i_mez(R.pget(x, fb + 1), P.sombra, 0.6));
    R.rect(fx - 2, fb - 2, fx + 2, fb, P.bordillo[1]); R.linea(fx, fb - 2, fx, fc, P.posteS); R.linea(fx - 1, fb - 2, fx - 1, fc, P.posteL);
    R.linea(fx, fc, fx + 8, fc - 1, P.posteS); R.linea(fx, fc, fx - 8, fc - 1, P.posteS);
    for (const dx of [-9, 7]) R.rect(fx + dx, fc - 1, fx + dx + 3, fc + 1, P.acero[1]); }
  // los coches aparcados (con su sombra)
  for (const [x, base, tipo, col] of G.coches) i_coche(R, x, base, tipo, col, G.esc === 2 ? 1.5 : 1);
}

// LA VIDA DE LO DE LEJOS: la baliza, el radar de barra, el vapor, los apliques, los focos (halo y luz en la grava), la ronda
function i_vidaLejos(R, t, G, focos) {
  const P = i_pal(), B = R.buf, cerca = G.esc === 2;
  // la baliza roja de la torre: un destello cada 1,6 s
  const [tx, , tc] = G.torre, on = (t % 1.6) < 0.5;
  R.pset(tx, tc - 7, on ? P.baliza : hex('#5a1a1a')); if (on) { R.pset(tx - 1, tc - 7, P.balizaL); R.pset(tx + 1, tc - 7, P.balizaL); R.pset(tx, tc - 8, P.balizaL); R.pset(tx, tc - 6, P.balizaL); }
  if (!cerca) {
    // el radar de barra que gira en su mástil
    const a = t * 2.2, w = Math.round(Math.cos(a) * 6); R.linea(108 - w, 67, 108 + w, 67, P.acero[Math.cos(a) > 0 ? 3 : 1]); R.rect(107, 66, 109, 68, P.acero[0]);
    // el vapor del respiradero, que sube y se lo lleva el viento a la derecha
    for (let k = 0; k < 6; k++) { const u = ((t * 0.45 + k / 6) % 1), x = Math.round(127 + u * 10 + Math.sin(u * 6 + k) * 1.5), y = Math.round(69 - u * 14);
      if (u < 0.9) i_disco(R, x, y, 1 + u * 2, (xx, yy) => (i_b4(xx, yy) < 0.6 - u * 0.5 ? i_mez(R.pget(xx, yy), P.blanco, 0.4) : null)); }
  }
  // los apliques encima de las puertas
  const ap = cerca ? [[117, 124], [233, 124]] : [[103, 97], [127, 98], [183, 97], [283, 97], [217, 98]];
  for (const [x, y] of ap) { const l = focos > 0.2; R.rect(x, y, x + 1, y, l ? P.luzSodioL : P.acero[0]); if (l) R.halo(x + 0.5, y + 1, 5, [i_mez(P.conc[3], P.luzSodio, 0.4), i_mez(P.conc[4], P.luzSodio, 0.6)], 1.1); }
  // los focos: cuando arrancan parpadean y van del rosa al naranja del sodio; encendidos, su halo y su charco en la grava
  G.focos.forEach(([x, base, cima], k) => {
    let l = focos; if (focos > 0 && focos < 1) l = h(Math.floor(t * 9), k, 84) < focos ? focos : 0;
    if (l <= 0) return; const col = i_mez(P.luzRosa, P.luzSodio, focos);
    for (const dx of [-4, 3]) { R.rect(x + dx, cima + 1, x + dx + 2, cima + 3, i_mez(P.acero[1], P.luzSodioL, l)); }
    R.halo(x, cima + 3, 9 * G.esc * 0.8 + 4, [i_mez(P.cielo[6], col, 0.5 * l), i_mez(P.cielo[8], P.luzSodioL, 0.7 * l)], 0.9);
    // el charco de luz en la grava, al pie del poste
    const ry = cerca ? 3 : 3, rx = cerca ? 26 : 18;
    for (let y = base - ry; y <= base + ry; y++) for (let xx = x - rx; xx <= x + rx; xx++) { if (xx < 0 || xx > 319 || y < 0 || y > 179) continue; const d = ((xx - x) / rx) ** 2 + ((y - base) / ry) ** 2;
      if (d < 1) B[y * 320 + xx] = i_mez(B[y * 320 + xx], col, (1 - d) * 0.35 * l); }
  });
  // el vigilante de la ronda, pequeño, por dentro de la valla, con la linterna (va y vuelve)
  if (!cerca) { const per = 40, u = (t % per) / per, ida = u < 0.5, x = Math.round(150 + (ida ? u * 2 : 2 - u * 2) * 130), y = 121, d = ida ? 1 : -1, paso = Math.floor(t * 4) & 1;
    R.rect(x - 1, y - 7, x + 1, y - 3, P.guarda); R.pset(x, y - 8, P.piel); R.pset(x, y - 9, P.guarda); R.pset(x - 1, y - 9, P.guarda); R.pset(x + 1, y - 9, P.guarda);
    R.pset(x - 1 + paso, y - 2, P.guarda); R.pset(x - 1 + paso, y - 1, P.guarda); R.pset(x + 1 - paso, y - 2, P.guarda); R.pset(x + 1 - paso, y - 1, P.guarda);
    R.pset(x + d * 2, y - 5, P.luzSodioL);
    for (let k = 3; k < 12; k++) for (let j = -Math.floor(k / 4); j <= Math.floor(k / 4); j++) { const px = x + d * (2 + k), py = y - 5 + Math.round(k * 0.35) + j; if (i_b4(px, py) < 0.4 && px >= 0 && px < 320) B[py * 320 + px] = i_mez(B[py * 320 + px], P.luzSodioL, 0.35); }
    for (let xx = x - 2; xx <= x + 4; xx++) R.pset(xx + 1, y, i_mez(R.pget(xx + 1, y), P.sombra, 0.5)); }
}

// LA VIDA DE DELANTE: las cámaras que barren con su piloto, la garita (guarda y pantalla), la farola, polillas, el charco
function i_vidaCerca(R, t, G, focos) {
  const P = i_pal(), B = R.buf, cerca = G.esc === 2, s = G.esc;
  // las cámaras de vigilancia en sus postes: la carcasa que gira despacio de un lado a otro y el piloto rojo
  G.camaras.forEach(([x, y], k) => {
    const a = Math.sin(t * 0.5 + k * 2), d = a > 0 ? 1 : -1, lar = Math.round((4 + Math.abs(a) * 2) * s);
    R.rect(x, y - 1, x + s, y + 2 * s, P.posteS);
    for (let i = 0; i <= lar; i++) for (let j = 0; j <= 2 * s; j++) R.pset(x + d * (i + 1), y - 3 * s + j + Math.round(i * 0.25), j === 0 ? P.blanco : j === 2 * s ? P.acero[1] : P.domo[3]);
    R.pset(x + d * (lar + 2), y - 3 * s + s + Math.round(lar * 0.25), P.acero[0]);
    if ((t + k * 0.4) % 2 < 1) R.pset(x + d, y - 3 * s + 1, P.baliza);
  });
  // la garita: el interior encendido, el guarda que mira la pantalla y a veces gira la cabeza, la pantalla que parpadea
  if (G.garita) { const [g0, g1, gt] = G.garita, x0 = g0 + 6, x1 = g1 - 10, y0 = gt + 9, y1 = gt + 19;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, y < y0 + 2 ? P.ventanaS : h(x, y, 85) < 0.1 ? P.ventanaS : P.ventana);
    const pt = h(Math.floor(t * 3), 0, 86) < 0.85 ? P.pantalla : i_mez(P.pantalla, P.blanco, 0.5); R.rect(x1 - 6, y1 - 6, x1 - 2, y1 - 3, pt); R.rect(x1 - 5, y1 - 2, x1 - 3, y1, P.acero[1]);
    const gx = x0 + 7 + Math.round(Math.sin(t * 0.3) * 1.5), mira = Math.sin(t * 0.7) > 0.6;
    R.rect(gx - 3, y1 - 4, gx + 3, y1, P.guarda); R.rect(gx - 2, y1 - 9, gx + 2, y1 - 5, P.piel); R.rect(gx - 2, y1 - 10, gx + 2, y1 - 9, P.guarda); R.pset(mira ? gx - 3 : gx + 3, y1 - 9, P.guarda);
    R.pset(mira ? gx - 2 : gx + 2, y1 - 7, hex('#1a1424'));
    // los reflejos del cristal y el foco ámbar del tejado que gira
    R.linea(x0 + 2, y0 + 1, x0 + 5, y0 + 6, i_mez(P.ventana, P.blanco, 0.6));
    const am = Math.sin(t * 5) > 0; R.rect(g0 + 16, gt - 4, g0 + 19, gt - 3, am ? hex('#ffb030') : hex('#7a4a1a')); if (am) R.pset(g0 + 17, gt - 5, hex('#ffe0a0')); }
  // la farola del aparcamiento (con los focos) y su charco de luz en el asfalto
  if (G.farola && focos > 0) { const [fx, fb, fc] = G.farola, l = focos < 1 ? (h(Math.floor(t * 8), 9, 87) < focos ? focos : 0) : 1;
    if (l > 0) { for (const dx of [-9, 7]) R.rect(fx + dx, fc + 1, fx + dx + 3, fc + 1, P.luzSodioL); R.halo(fx - 7, fc + 2, 8, [i_mez(P.cielo[5], P.luzSodio, 0.5), P.luzSodioL], 0.9); R.halo(fx + 9, fc + 2, 8, [i_mez(P.cielo[5], P.luzSodio, 0.5), P.luzSodioL], 0.9);
      for (let y = fb - 3; y <= fb + 10; y++) for (let x = fx - 34; x <= fx + 34; x++) { const d = ((x - fx) / 34) ** 2 + ((y - fb - 4) / 7) ** 2; if (d < 1 && y > fb - 2) B[y * 320 + x] = i_mez(B[y * 320 + x], P.luzSodio, (1 - d) * 0.22 * l); } } }
  // polillas alrededor de los focos encendidos
  if (focos > 0.6) for (const [x, , cima] of G.focos.concat(G.farola ? [G.farola] : [])) for (let k = 0; k < 3; k++) {
    const a = t * (2.3 + k * 0.7) + k * 2, px = Math.round(x + Math.cos(a) * (4 + k * 2)), py = Math.round(cima + 3 + Math.sin(a * 1.3) * (2 + k));
    if (!(px > 276 && py < 46)) R.pset(px, py, P.luzSodioL); }
  // el charco: el cielo del atardecer reflejado, que tiembla
  const [chx, chy, chr] = cerca ? [224, 165, 14] : [174, 168, 10];
  for (let y = chy - 4; y <= chy + 4; y++) for (let x = chx - chr + 1; x <= chx + chr - 1; x++) { const d = ((x - chx) / chr) ** 2 + ((y - chy) / (3.2 + Math.sin(x * 0.45) * 0.9)) ** 2; if (d >= 0.8) continue;
    const w = Math.sin(x * 0.5 + t * 3 + y) * 0.5 + 0.5; B[y * 320 + x] = i_mez(P.cieloR[Math.max(0, Math.min(3, Math.floor((y - chy + 3) / 1.8)))], P.vidrioS, 0.25 + w * 0.2);
    if (((x + Math.round(t * 4)) % 9) === 0 && y === chy) B[y * 320 + x] = P.brillo; }
  // los hierbajos del bordillo que se mueven con las rachas
  const [vx0, vb] = G.valla, racha = Math.sin(t * 1.3) * 0.6 + Math.sin(t * 3.1) * 0.3;
  for (let x = vx0 + 3; x < 320; x += 11) { if (h(x, 4, 88) < 0.4) continue; const alto = Math.round(4 * s + h(x, 5, 88) * 3 * s);
    for (let k = -1; k <= 1; k++) R.linea(x + k * 2, vb + 2, x + k * 2 + Math.round(racha * 2 * s + k), vb + 2 - alto + Math.abs(k) * 2, P.hierba[k === 0 ? 2 : 1]); }
}

// el rotulador (con su franja de tinta detrás) para c_gagUF
function i_rotulador(R, x, y, t, s, o) {
  const K = [hex('#0a0a0e'), hex('#1c1c22'), hex('#34343e'), hex('#6a6a7a')], tinta = hex('#121216'), tintaL = hex('#3a3a46');
  if (o.vibra) { x += Math.round(Math.sin(t * 37) * 0.6 * s); y += Math.round(Math.cos(t * 29) * 0.6 * s); }
  // la franja de tinta: de la izquierda hasta la punta, con el borde irregular y el brillo húmedo cerca de la punta
  const tacha = Math.max(0, Math.min(1, o.tacha ?? 0)), largo = (o.largo ?? 36) * s, g = Math.max(2, Math.round(3 * s));
  if (tacha > 0) { const x0 = Math.round(x - largo * tacha);
    for (let xx = x0; xx <= x; xx++) { const arr = Math.round((h(xx, 1, 21) - 0.5) * 1.2), abj = Math.round((h(xx, 2, 21) - 0.5) * 1.2);
      for (let yy = y - Math.ceil(g / 2) + arr; yy <= y + Math.floor(g / 2) + abj; yy++) R.pset(xx, yy, (x - xx < 10 * s && yy === y - Math.ceil(g / 2) + arr + 1 && ((xx + yy) & 1)) ? tintaL : tinta); }
    R.pset(x0 - 1, y, tinta); }
  // el cuerpo inclinado: de la punta hacia arriba a la derecha
  const L = 16 * s, w = 2 * s, dx = 0.6, dy = -0.8, nx = -dy, ny = dx;
  const P = (u, v) => [x + dx * u + nx * v, y + dy * u + ny * v];
  // la sombra del rotulador sobre lo que tenga debajo (desplazada abajo a la derecha)
  R.poligono([P(3 * s, -w), P(L, -w), P(L, w), P(3 * s, w)].map(([a, b]) => [a + 2 * s, b + 2 * s]), (xx, yy) => i_mez(R.pget(xx, yy), hex('#0a0810'), i_b4(xx, yy) < 0.5 ? 0.45 : 0.3));
  // la punta biselada (fieltro negro) y el cono del cuerpo
  R.poligono([P(0, -0.6 * s), P(0.4 * s, 0.8 * s), P(3 * s, w * 0.8), P(3 * s, -w * 0.8)], K[0]);
  R.poligono([P(3 * s, -w * 0.9), P(5 * s, -w), P(5 * s, w), P(3 * s, w * 0.9)], K[1]);
  // el cuerpo: canto de luz a la izquierda, la faja gris sin letras, y el capuchón con su clip al final
  const cap = o.capuchon !== false;
  for (let u = 5 * s; u <= L; u += 0.5) for (let v = -w; v <= w; v += 0.5) { const [px, py] = P(u, v), f = (v + w) / (2 * w);
    let c = f < 0.22 ? K[3] : f < 0.45 ? K[2] : f > 0.85 ? K[0] : K[1];
    if (u > 8 * s && u < 11 * s) c = f < 0.3 ? hex('#c8c8d0') : f > 0.8 ? hex('#6a6a74') : hex('#9a9aa6');
    if (cap && u > L - 4.5 * s) c = f < 0.25 ? hex('#5a5a66') : f > 0.8 ? K[0] : K[1];
    R.pset(Math.round(px), Math.round(py), c); }
  if (cap) { for (let u = L - 4 * s; u <= L - 0.5 * s; u += 0.5) { const [px, py] = P(u, w + 0.8 * s); R.pset(Math.round(px), Math.round(py), K[2]); }
    const [ex, ey] = P(L, 0); R.pset(Math.round(ex), Math.round(ey), K[0]); }
}

// la moneda (sin cifras ni letras: una estrella en relieve) para c_gagUF
function i_moneda(R, cx, cy, t, s, o) {
  const r = 5 * s, giro = Math.max(0, Math.min(0.95, o.giro ?? 0)), sx = 1 - giro, gros = Math.max(1, Math.round(0.8 * s));
  const PL = [hex('#4a4e5a'), hex('#7a808e'), hex('#a4aab6'), hex('#cdd2da'), hex('#eef1f5'), hex('#ffffff')];
  const dentro = (x, y, dy = 0) => { const ex = (x + 0.5 - cx) / (r * sx), ey = (y + 0.5 - cy - dy) / r; return ex * ex + ey * ey; };
  const x0 = Math.floor(cx - r - 1), x1 = Math.ceil(cx + r + 1), y0 = Math.floor(cy - r - 1), y1 = Math.ceil(cy + r + gros + 1);
  // el canto (grosor) con sus estrías y luego la cara
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const dC = dentro(x, y, gros), dF = dentro(x, y);
    if (dF <= 1) continue; if (dC > 1) continue;
    R.pset(x, y, (x & 1) ? PL[1] : PL[0]); }
  const brillo = ((t % 2.5) / 2.5) * 3 - 1;   // la banda de brillo cruza de −1 a 2
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const d = dentro(x, y); if (d > 1) continue;
    const nx = (x + 0.5 - cx) / r, ny = (y + 0.5 - cy) / r, ro = Math.sqrt(d);
    let l = 0.55 - (nx + ny) * 0.25 + (h(x, y, 22) - 0.5) * 0.08;
    if (ro > 0.82) { l = (nx + ny) < 0 ? 0.92 : 0.25; if (s >= 2 && ro > 0.9 && (Math.round(Math.atan2(ny, nx) * r * 1.5) & 1)) l -= 0.15; }   // el reborde estriado
    else if (ro > 0.76) l -= 0.25;
    const b = nx * 0.7 + ny * 0.7 - brillo; if (Math.abs(b) < 0.12) l += 0.35;
    R.pset(x, y, i_rampa(PL, l, x, y));
  }
  // la estrella de cinco puntas en relieve (canto claro arriba a la izquierda, oscuro abajo a la derecha)
  const pts = []; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = (k & 1 ? 0.22 : 0.52) * r; pts.push([cx + Math.cos(a) * rr * sx, cy + Math.sin(a) * rr]); }
  R.poligono(pts.map(([a, b]) => [a + Math.max(0.5, s * 0.3), b + Math.max(0.5, s * 0.3)]), PL[1]);
  R.poligono(pts.map(([a, b]) => [a - Math.max(0.5, s * 0.3), b - Math.max(0.5, s * 0.3)]), PL[5]);
  R.poligono(pts, (x, y) => i_rampa(PL, 0.62 - ((x - cx) + (y - cy)) / r * 0.2, x, y));
  // la chispa en el reborde
  if ((t % 2.5) < 0.4) { const kx = Math.round(cx - r * 0.6 * sx), ky = Math.round(cy - r * 0.6), l = Math.max(1, Math.round(s));
    for (let i = -l - 1; i <= l + 1; i++) { R.pset(kx + i, ky, PL[5]); R.pset(kx, ky + i, PL[5]); } }
}

// las gafas de visión térmica (de frente) para c_gagUF
function i_gafas(R, cx, cy, t, s, o) {
  const G = [hex('#141418'), hex('#26262e'), hex('#3e3e4a'), hex('#5e5e6c'), hex('#8a8a98')];
  const enc = o.encendidas !== false, lat = 0.5 + 0.5 * Math.sin(t * 3);
  // la cinta a los lados (hacia atrás)
  for (const d of [-1, 1]) { R.linea(cx + d * 8 * s, cy, cx + d * 11 * s, cy - 1 * s, G[1]); R.linea(cx + d * 8 * s, cy + 1 * s, cx + d * 11 * s, cy, G[0]); }
  // el puente (la caja del medio) con el botón
  R.rect(cx - 2 * s, cy - 2 * s, cx + 2 * s, cy + 2 * s, G[2]); R.rect(cx - 2 * s, cy - 2 * s, cx + 2 * s, cy - 2 * s, G[3]); R.rect(cx - 2 * s, cy + 2 * s, cx + 2 * s, cy + 2 * s, G[0]);
  R.pset(cx, cy, enc ? hex('#6ae06a') : G[0]);
  // el capuchón de la visera que une los dos tubos por arriba (por detrás de ellos)
  R.poligono([[cx - 9 * s, cy - 4 * s], [cx + 9 * s, cy - 4 * s], [cx + 8 * s, cy - 0.5 * s], [cx - 8 * s, cy - 0.5 * s]], G[1]);
  // los dos tubos: el aro con luz arriba a la izquierda, el cristal oscuro con el brillo pálido que late y un reflejo
  for (const d of [-1, 1]) { const lx = cx + d * 5 * s, ly = cy, r = 3.6 * s;
    i_disco(R, lx, ly, r + 0.6, (x, y) => { const nx = (x + 0.5 - lx), ny = (y + 0.5 - ly); return (nx + ny) < 0 ? G[4] : G[1]; });
    i_disco(R, lx, ly, r - 0.6 * s, (x, y) => (x + y) & 1 ? G[2] : G[3]);
    i_disco(R, lx, ly, r - 1.4 * s, (x, y) => { const dd = Math.hypot(x + 0.5 - lx, y + 0.5 - ly) / (r - 1.4 * s);
      return enc ? i_mez(hex('#2a2e2a'), hex('#c8d0c8'), Math.max(0, (1 - dd) * (0.35 + 0.35 * lat))) : hex('#1c201c'); });
    R.pset(Math.round(lx - r * 0.4), Math.round(ly - r * 0.4), hex('#ffffff')); if (s >= 2) R.pset(Math.round(lx - r * 0.4) + 1, Math.round(ly - r * 0.4), hex('#d0d8e0')); }
  // la visera de encima, con su canto de luz
  R.rect(cx - 10 * s, cy - 5 * s, cx + 10 * s, cy - 4 * s, G[1]); R.rect(cx - 10 * s, cy - 5 * s, cx + 10 * s, cy - 5 * s, G[3]);
  R.rect(cx - 9 * s, cy - 3 * s, cx + 9 * s, cy - 3 * s, G[0]);
}

// el copo brillante que gira y destella para c_gagUF
function i_copo(R, cx, cy, t, s, o) {
  const giro = o.giro ?? 1, fase = o.fase ?? 0, a = (t * giro + fase) * Math.PI * 2, sx = Math.cos(a), rot = t * 0.4 + fase * 3;
  const B = hex('#ffffff'), BL = hex('#e8f0ff'), O = hex('#ffd34a'), OS = hex('#c8962a');
  const pt = (u, v, c) => { const x = u * Math.cos(rot) - v * Math.sin(rot), y = u * Math.sin(rot) + v * Math.cos(rot); R.pset(Math.round(cx + x * sx), Math.round(cy + y), c); };
  const L = 4.5 * s, cara = Math.abs(sx);
  for (let k = 0; k < 6; k++) { const an = k * Math.PI / 3, ca = Math.cos(an), sa = Math.sin(an);
    for (let i = 0; i <= L; i += 0.5) pt(ca * i, sa * i, i > L - 1.2 * s ? (cara > 0.5 ? O : OS) : k & 1 ? BL : B);
    // las ramitas de cada brazo
    for (const sg of [-1, 1]) { const b0 = L * 0.55, bx = ca * b0, by = sa * b0, an2 = an + sg * 0.7;
      for (let i = 0; i <= 1.6 * s; i += 0.5) pt(bx + Math.cos(an2) * i, by + Math.sin(an2) * i, k & 1 ? O : BL); } }
  pt(0, 0, B);
  // el destello al quedar de cara
  if (cara > 0.93) { const l = Math.round((2 + (cara - 0.93) * 40) * s); for (let i = -l; i <= l; i++) { const c = Math.abs(i) < l / 2 ? B : O; R.pset(cx + i, cy, c); R.pset(cx, cy + i, c); }
    R.pset(cx + 1, cy + 1, BL); R.pset(cx - 1, cy - 1, BL); R.pset(cx + 1, cy - 1, BL); R.pset(cx - 1, cy + 1, BL); }
}

// el globo de cumpleaños con su cordel para c_gagUF
function i_globo(R, x, y, t, s, o) {
  const termico = !!o.termico;
  const COL = termico ? ['#6a6a6a', '#767676', '#828282', '#8e8e8e', '#9e9e9e'] : { rojo: ['#6a1420', '#a8202e', '#d8343e', '#f06a6a', '#ffd0d0'], azul: ['#142a6a', '#2040a8', '#3a64d8', '#7aa0f0', '#d8e4ff'], amarillo: ['#8a5a10', '#c8901c', '#f0c030', '#ffe070', '#fff8d0'] }[o.color ?? 'rojo'] ?? null;
  const Pc = (COL ?? ['#6a1420', '#a8202e', '#d8343e', '#f06a6a', '#ffd0d0']).map(hex), cord = termico ? hex('#7a7a7a') : hex('#e8e0d8');
  const mece = Math.sin(t * 1.4) * 2 * s, rx = 6 * s, ry = 7 * s, gx = x + mece, gy = y - 22 * s;
  // el cordel ondulado desde el nudo hasta la mano
  const n = Math.round(15 * s); let px = gx, py = gy + ry + 1.5 * s;
  for (let i = 1; i <= n; i++) { const u = i / n, qx = gx + (x - gx) * u + Math.sin(u * 7 + t * 3) * 1.2 * s * (1 - u * 0.6), qy = gy + ry + 1.5 * s + (y - gy - ry - 1.5 * s) * u;
    R.linea(Math.round(px), Math.round(py), Math.round(qx), Math.round(qy), cord); px = qx; py = qy; }
  // el nudo
  R.poligono([[gx - 1.2 * s, gy + ry + 1.8 * s], [gx + 1.2 * s, gy + ry + 1.8 * s], [gx, gy + ry - 0.2 * s]], Pc[1]);
  // el globo: un óvalo algo más estrecho abajo, con la luz arriba a la izquierda y el brillo
  for (let yy = Math.floor(gy - ry); yy <= Math.ceil(gy + ry); yy++) for (let xx = Math.floor(gx - rx); xx <= Math.ceil(gx + rx); xx++) {
    const ny = (yy + 0.5 - gy) / ry, w = rx * (1 - Math.max(0, ny) * 0.25), nx = (xx + 0.5 - gx) / w;
    const d = nx * nx + ny * ny; if (d > 1) continue;
    const l = 0.62 - nx * 0.28 - ny * 0.25 - (d > 0.82 ? 0.22 : 0);
    R.pset(xx, yy, i_rampa(Pc.slice(0, 4), l, xx, yy)); }
  const bx = Math.round(gx - rx * 0.45), by = Math.round(gy - ry * 0.45);
  R.pset(bx, by, Pc[4]); R.pset(bx, by + 1, Pc[4]); if (s >= 1.5) { R.pset(bx + 1, by, Pc[4]); R.pset(bx, by + 2, Pc[3]); }
}
