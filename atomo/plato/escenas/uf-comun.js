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
// sensor(R, t, o): LA CONSOLA DE UN SENSOR MILITAR, 2025: un puesto oscuro con pantallas, palancas, botones iluminados
// (sin números), el operador a los mandos (lo pone la escena), y LA PANTALLA GRANDE EN INFRARROJO (tonos de gris, sin
// números ni retícula con cifras: una cruz de mira y corchetes) que muestra un desierto de Oriente Medio desde arriba
// (dunas, un camino, unas casas bajas, en grises). o.esferas 0–1: SEIS ESFERAS PEQUEÑAS y blancas que cruzan la pantalla
// juntas y cambian de dirección una y otra vez. o.encuadre 'consola' (el único). Cámara 'general': el puesto entero, la
// pantalla grande en x 110–250, y 30–110, el operador sentado a la izquierda (suelo 156). Cámara 'cerca': LA PANTALLA
// LLENA EL CUADRO (con el borde de la consola abajo), las esferas grandes y nítidas.
export function sensor(R, t, o = {}) { const r = esqueleto(R, t, V_SENSOR, o, 'consola'); r.pantalla = r.camara === 'cerca' ? [10, 20, 310, 160] : [110, 30, 250, 110]; return r; }
const V_SENSOR = { consola: { general: { col: ['#0e1418', '#4a4a4a'], geo: { suelo: 156, libre: [20, 300] } }, cerca: { col: ['#1a1a1a', '#8a8a8a'], geo: { suelo: 176, libre: [20, 300] } } } };
export function sensorDelante(R, t, o = {}) {}

// ── H · La sala de análisis del AARO ───────────────────────────────────────────────────────────────────────────
// analisis(R, t, o): LA OFICINA DEL AARO, HOY: una sala sin ventanas con moqueta, mesas con varios monitores (gráficas,
// mapas, miniaturas de vídeos, sin texto), UNA PARED DE CASOS (un tablero con fotos borrosas de luces, hilos rojos y
// fichas), una pizarra blanca con flechas y círculos, un mapa del mundo en una pantalla, tazas y archivadores; luz fría
// con el brillo de las pantallas. o.iconos 0–1: junto a las luces de la pared aparecen ICONOS de lo que eran (un globo, un
// dron, un pájaro, un satélite, una bengala que cae de un avión) y esas luces se apagan; las que quedan siguen brillando.
// o.montones 0–1: las carpetas se reparten en montones con su icono encima y crece un montón pequeño aparte bajo una
// lámpara. o.encuadre 'sala' (el único). Cámara 'general': la sala con la pared de casos al fondo (x 60–240, y 40–110),
// suelo y 154. Cámara 'cerca': UN ANALISTA DE ESPALDAS frente a la pantalla grande con las luces del desierto (otra
// composición); suelo y 168.
export function analisis(R, t, o = {}) { const r = esqueleto(R, t, V_ANALISIS, o, 'sala'); r.pared = r.camara === 'cerca' ? [60, 20, 260, 120] : [60, 40, 240, 110]; return r; }
const V_ANALISIS = { sala: { general: { col: ['#2a3040', '#4a4e5a'], geo: { suelo: 154, libre: [20, 300] } }, cerca: { col: ['#1a2030', '#4ac8c8'], geo: { suelo: 168, libre: [20, 300] } } } };
export function analisisDelante(R, t, o = {}) {}

// ── I · El lugar sensible, 2005 ────────────────────────────────────────────────────────────────────────────────
// lugar(R, t, o): UN LUGAR SENSIBLE DE SEGURIDAD NACIONAL, AL ATARDECER DE 2005 (sin nada que lo identifique): una
// valla alta de malla con alambre de espino y cámaras en postes, una garita, edificios bajos de hormigón sin ventanas,
// antenas y una cúpula de radar, focos que se encienden, un aparcamiento con coches de 2005 y sus sombras largas, el
// cielo del atardecer con nubes. o.humo 0–1: SOBRE LOS TEJADOS, UN OBJETO COMO DE HUMO, quieto, gris, de bordes suaves
// que se mueven despacio (como una nube pequeña y densa con forma propia), en silencio: nada de luces ni de estructura.
// o.encuadre 'valla' (el único). Cámara 'general': desde el aparcamiento, la valla y los edificios, el humo arriba a la
// derecha del centro (fuera de la zona de Atom); suelo y 156 para los dos empleados. Cámara 'cerca': LOS DOS EMPLEADOS
// DE ESPALDAS mirando arriba, con el humo grande sobre la cúpula; suelo y 172.
export function lugar(R, t, o = {}) { const r = esqueleto(R, t, V_LUGAR, o, 'valla'); r.humo = r.camara === 'cerca' ? [170, 60] : [200, 60]; return r; }
const V_LUGAR = { valla: { general: { col: ['#e8a06a', '#6a6a68'], geo: { suelo: 156, libre: [20, 300] } }, cerca: { col: ['#d8906a', '#4a4a48'], geo: { suelo: 172, libre: [20, 300] } } } };
export function lugarDelante(R, t, o = {}) {}

// ── Los objetos de los gags ────────────────────────────────────────────────────────────────────────────────────
// c_gagUF(R, x, y, t, o): o.tipo:
//   'rotulador': UN ROTULADOR NEGRO grueso con su capuchón; o.tacha 0–1: deja detrás una franja negra (el gag 1: tacha
//     solo); o.escala.
//   'moneda': UNA MONEDA plateada con su canto y un brillo (sin cifras ni letras; un relieve de una cara de perfil
//     esquemática o una estrella); o.escala (para taparle la Luna a la cámara, hasta 6).
//   'gafas': UNAS GAFAS DE VISIÓN TÉRMICA con su visera y sus dos tubos; o.escala.
//   'copo': UN COPO BRILLANTE (blanco y dorado, plano, que gira y destella); o.escala.
//   'globo': UN GLOBO DE CUMPLEAÑOS con su cordel; o.termico true: en tonos de gris, casi del gris del fondo.
export function c_gagUF(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 2 * s, y - 2 * s, x + 2 * s, y, C.tachon); }
