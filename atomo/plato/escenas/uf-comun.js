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
// archivo(R, t, o): EL ARCHIVO DEL PENTÁGONO, hoy. Devuelve la geometría { encuadre, camara, suelo, libre, … } (ver
// abajo). o.encuadre:
//   'sala' (por omisión): LA SALA DE ARCHIVO, de frente: techo de placas con dos pantallas de fluorescentes (la derecha
//     parpadea), una viga con la tubería de los rociadores, pared de bloques, cuatro estanterías metálicas de cinco baldas
//     llenas de cajas de cartón de varios tonos (etiquetas con renglones, asas, cintas y pegatinas de color, sin letras),
//     archivadores de anillas y fardos de papel; en el centro, EL PASILLO que se aleja entre más estanterías hasta una
//     puerta con ventanuco iluminado (por él pasa a veces alguien, recortado) y el piloto verde de salida (un muñeco que
//     corre); un reloj de pared que anda, la rejilla del aire con su cinta que ondea y el polvo que flota; archivadores
//     verdes de cuatro cajones a los dos lados (primer término), un carrito con cajas, una escalera de mano, una papelera,
//     el extintor y la moqueta gastada. LA MESA de trabajo en el centro: flexo, monitor con LA WEB (sin texto: cabecera,
//     recuadros que se llenan con fotos, vídeos y documentos tachados; o.web 0–1, por omisión 1), teclado, taza, una pila
//     de carpetas, una carpeta abierta con franjas negras y LA CAJA del episodio (c_caja). Al fondo del pasillo, con la
//     luz encendida, un archivero diminuto empuja un carrito.
//     o.luz 'encendida' (por omisión; fluorescentes) o 'apagada' (la sala en penumbra azul: solo el flexo, la pantalla,
//     el ventanuco y el piloto de salida dan luz; es la del primer plano). La luz se calcula de verdad: cada píxel se
//     multiplica por la luz que le llega (ambiente, cono y charco del flexo, resplandor de la pantalla y del ventanuco y
//     LA LUZ NARANJA DEL ORBE, que tiñe y aclara lo que tiene cerca: papeles, caja, mesa, estanterías).
//     o.caja 0–1: la tapa de la caja de la mesa se levanta y queda apoyada detrás. o.orbe 0–1: de la caja sube la luz
//     naranja (c_orbe) y su halo crece (0 = no hay orbe). o.cajas 0–1: una fila de seis cajas con escudos de colores
//     cae una tras otra sobre la parte delantera de la mesa (para «las tandas»: muchas, sin contarlas). o.escudo: el
//     escudo de la caja de la mesa ('fbi' | 'nasa' | 'cia' | 'fuerzas' | 'pentagono'; por omisión, ninguno).
//     o.vuelca 0–1 (las dos cámaras): la caja de la mesa se vuelca: la tapa queda tumbada detrás, la caja se inclina sobre
//     su canto de abajo, cae de lado con un bote y una nube de polvo, y por la boca salen cinco carpetas y unas hojas que
//     resbalan y se desparraman por el tablero (hacia la izquierda; o.vuelcaDir 1, hacia la derecha). En 'general' la
//     caja tumbada ocupa x 131–147, y 107–133 y las carpetas quedan en x 104–131, y 130–137; en 'cerca', la caja en
//     x 95–131, y 64–122 y las carpetas en x 30–95, y 112–142. o.sinCaja (true): no pinta la caja de la mesa.
//     Cámara 'general': la sala entera; los chibis delante de la mesa con los pies en y 150–178 (r.suelo 164); detrás de
//     la mesa, r.detras 136 (asoman cabeza y hombros por encima del tablero: llama a archivoDelante con o.mesa). Cámara
//     'cerca': LA MESA RASANTE Y A ESCALA GRANDE (otra composición): la caja abierta en el centro (x 123–197, y 64–124),
//     una carpeta abierta tachada y otra con el sello delante a la izquierda, el flexo a la izquierda, el monitor al fondo
//     a la derecha (x 210–266), la taza humeante, las estanterías desenfocadas detrás y un pilar de bloques tranquilo a
//     la derecha (la zona de Atom); Atom a escala 2 se asoma por el borde de la mesa en r.atom (suelo y 166); el canto
//     de la mesa (y 150–180) lo pinta archivo y lo vuelve a pintar archivoDelante por delante de los personajes. Por un
//     hueco de la balda de arriba (x 100–126) se ve el pasillo de detrás: con la luz encendida pasa un archivero con su
//     carrito; a oscuras, la linterna de un vigilante.
//   'prensa': LA SALA DE PRENSA DEL PENTÁGONO: cortina azul con pliegues y su bambalina, el gran escudo sin letras (anillo
//     dorado con puntos, un águila esquemática), dos banderas en sus mástiles con flecos y remate dorado que se mecen,
//     focos colgados, dos pantallas laterales con la foto borrosa de una luz naranja (grano que cambia), el estrado de
//     madera con su escalón, dos cámaras de televisión en trípode con el piloto rojo y dos focos de pie. Cámara
//     'general': desde el fondo, el atril en x 148–172 (lo pinta archivoDelante, con los micrófonos a los lados de la
//     cara), el portavoz detrás con los pies en y 147; los periodistas de la escena de pie en x 104–216 con los pies en
//     y 178, detrás de la fila de respaldos y cabezas del primer término (archivoDelante, con flashes). Cámara 'cerca':
//     de lado y más cerca: la bandera grande a la izquierda, el escudo a la derecha, el atril grande en x 118–186 (en
//     archivoDelante) con los micrófonos a su derecha; el portavoz en x 150 con los pies en y 160; los fotógrafos en
//     primer término (archivoDelante) disparan flashes. o.flashes (por omisión true) apaga o enciende los flashes.
export function archivo(R, t, o = {}) {
  const enc = o.encuadre === 'prensa' ? 'prensa' : 'sala', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  return enc === 'prensa' ? a_prensa(R, t, o, cam) : a_sala(R, t, o, cam);
}
const V_ARCHIVO = { sala: { general: { col: ['#3a3e48', '#5a5e68'], geo: { suelo: 162, libre: [20, 300] } }, cerca: { col: ['#2a2e38', '#7a6a58'], geo: { suelo: 166, libre: [20, 300] } } },
  prensa: { general: { col: ['#2a3a6a', '#5a4a3a'], geo: { suelo: 148, libre: [40, 280] } }, cerca: { col: ['#2a3a6a', '#6a5a4a'], geo: { suelo: 160, libre: [30, 290] } } } };
// archivoDelante(R, t, o): lo que va DELANTE de los personajes; se llama DESPUÉS de los actores, una vez, con las mismas
// opciones que archivo. Sala: con la luz apagada (o con orbe) ilumina a los personajes con la misma luz que el decorado
// (la penumbra azul, el flexo y el naranja del orbe en la cara de Atom); en 'cerca' pinta el canto de la mesa en primer
// plano con un papel que cuelga; en 'general', con o.mesa true, vuelve a pintar la mesa y lo que hay encima delante de
// quien esté detrás (r.detras). Si hay gente detrás y delante de la mesa: los de detrás, archivoDelante({ …, mesa: true
// }) y después los de delante. Prensa: el atril con los micrófonos; en 'general', la fila de respaldos con cabezas a los
// lados (x < 100 y x > 222) y los flashes; en 'cerca', los fotógrafos con sus cámaras y los flashes.
export function archivoDelante(R, t, o = {}) {
  const enc = o.encuadre === 'prensa' ? 'prensa' : 'sala', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  if (enc === 'prensa') return a_prensaDelante(R, t, o, cam);
  a_salaDelante(R, t, o, cam);
}
// c_caja(R, x, y, t, o): UNA CAJA DE ARCHIVO de cartón (x el centro, y la base): frente de cartón corrugado con sus cantos
// de luz y de sombra, la tapa con reborde, el asa troquelada, la etiqueta con renglones (sin letras), una cinta roja de
// precinto, abolladuras en las esquinas y su sombra. o.escala (1 = 16 px de ancho y 10 de alto, más 3 de tapa en
// escorzo); o.abre 0–1: la tapa sube, gira hacia atrás y queda apoyada detrás, y se ve el interior oscuro; o.contenido
// (true): dentro asoman carpetas con pestañas de colores y hojas; o.escudo ('fbi' | 'nasa' | 'cia' | 'fuerzas' |
// 'pentagono'): el escudo sin letras en el frente, en lugar de la etiqueta; o.tono (0–5): otro tono de cartón;
// o.cinta (true por omisión): la cinta roja; o.orbe 0–1: las hojas de dentro se levantan un poco, empujadas por la luz;
// o.sinTapa (true): no pinta la tapa (ni cerrada ni abierta detrás). A escala 2 o más, el cartón lleva volumen (la mitad
// de abajo en sombra), el canto de arriba gastado y deshilachado, rozaduras, esquinas chafadas y, en la etiqueta, un
// código de barras; a escala 3 o más, en algunos tonos, el cerco de una taza.
export function c_caja(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, u = Math.max(0, Math.min(1, o.abre ?? 0));
  const base = [C.carton, hex('#c8a878'), hex('#a8885c'), hex('#d4cab0'), hex('#b4966a'), C.cartonL][(o.tono ?? 0) % 6];
  const L = a_mez(base, hex('#fff6e0'), 0.3), S = a_osc(base, 0.72), D = a_osc(base, 0.48), K = hex('#1c140c');
  const X0 = Math.round(x - 8 * s), X1 = Math.round(x + 8 * s), Y0 = Math.round(y - 10 * s), Y1 = y, tp = Math.max(2, Math.round(3 * s)), ins = Math.max(1, Math.round(1 * s));
  // la sombra en el tablero
  for (let k = 1; k <= Math.max(1, Math.round(s)); k++) R.rect(X0 + k, Y1 + k, X1 + k + Math.round(s), Y1 + k, a_osc(R.pget(X0 + k, Y1 + k) || hex('#6a4428'), 0.6));
  // la tapa abierta va DETRÁS de la caja
  const lid = (cerrada) => {
    if (cerrada) {
      const ly = Y0 - Math.round(u * 4 * s);
      R.poligono([[X0 - ins + 0.5, ly + 0.5], [X1 + ins + 0.5, ly + 0.5], [X1 + 0.5 - ins, ly - tp + 0.5], [X0 + 0.5 + ins, ly - tp + 0.5]], L);
      R.rect(X0 - ins, ly, X1 + ins, ly + Math.max(1, Math.round(1.6 * s)), a_mez(base, L, 0.3)); R.rect(X0 - ins, ly + Math.max(1, Math.round(1.6 * s)), X1 + ins, ly + Math.max(1, Math.round(1.6 * s)), S);
      R.rect(X0 - ins, ly, X0 - ins, ly + Math.max(1, Math.round(1.6 * s)), L);
      if (s >= 2) for (let xx = X0 + 2; xx < X1 - 1; xx += Math.round(3 * s)) R.pset(xx, ly - (tp >> 1), a_osc(L, 0.94));
      return;
    }
    // abierta: la tapa de pie detrás (de su cara de dentro, más clara), inclinada hacia atrás
    const alto = Math.round((4 + 4 * u) * s), inc = Math.round((1 - u) * 3 * s), yb = Y0 - tp + 1;
    R.poligono([[X0 - ins + inc + 0.5, yb + 0.5], [X1 + ins - inc + 0.5, yb + 0.5], [X1 + ins - inc - Math.round(u * s) + 0.5, yb - alto + 0.5], [X0 - ins + inc + Math.round(u * s) + 0.5, yb - alto + 0.5]], a_mez(base, hex('#e8d8b8'), 0.35));
    R.linea(X0 - ins + inc + Math.round(u * s), yb - alto, X1 + ins - inc - Math.round(u * s), yb - alto, L);
    R.linea(X0 - ins + inc, yb, X0 - ins + inc + Math.round(u * s), yb - alto, S); R.linea(X1 + ins - inc, yb, X1 + ins - inc - Math.round(u * s), yb - alto, S);
    if (s >= 2) { const mx = (X0 + X1) >> 1; R.rect(mx - Math.round(2 * s), yb - alto + Math.round(2 * s), mx + Math.round(2 * s), yb - alto + Math.round(2 * s), a_osc(base, 0.82)); }
  };
  if (u > 0.45 && !o.sinTapa) lid(false);
  // la boca de la caja (escorzo de arriba): cerrada no se ve; abierta, el interior oscuro con el contenido
  if (u > 0.05) {
    R.poligono([[X0 + 0.5, Y0 + 0.5], [X1 + 0.5, Y0 + 0.5], [X1 - ins + 0.5, Y0 - tp + 0.5], [X0 + ins + 0.5, Y0 - tp + 0.5]], hex('#2a1e14'));
    R.linea(X0 + ins, Y0 - tp, X1 - ins, Y0 - tp, S);
    if (o.contenido !== false) {
      const lev = Math.round((o.orbe ?? 0) * 1.5 * s), tabs = [hex('#c84a3a'), hex('#3a6ab8'), hex('#d8b030'), hex('#4a9a5a'), hex('#e0e0e0')];
      const n = Math.max(3, Math.round(4 * s));
      for (let k = 0; k < n; k++) {
        const fx = X0 + ins + 1 + Math.round((k + 0.5) * (X1 - X0 - 2 * ins - 2) / n), alto2 = Math.round((1.5 + h(k, 40) * 1.6) * s) + (k % 3 === 1 ? lev : 0), w = Math.max(1, Math.round(s * 1.2)), yb2 = Y0 - Math.round(tp * (0.3 + 0.4 * (k % 2)));
        const pap = k % 3 === 1;
        R.rect(fx - w, yb2 - alto2, fx + w, yb2, pap ? C.papel : (k % 2 ? hex('#e0c890') : C.cartonL));
        R.rect(fx - w, yb2 - alto2, fx - w, yb2, pap ? C.papelS : a_osc(C.cartonL, 0.8));
        if (!pap) R.rect(fx - Math.max(0, w - 1), yb2 - alto2 - Math.max(1, Math.round(s * 0.5)), fx + Math.max(0, w - 1), yb2 - alto2 - 1, tabs[k % 5]);
        else if (s >= 2) for (let yy = yb2 - alto2 + 2; yy < yb2; yy += 2) R.rect(fx - w + 1, yy, fx + w - 1, yy, (yy + k) % 6 === 0 ? C.tachon : hex('#a4a4aa'));
      }
    }
  }
  // el frente de cartón
  R.rect(X0, Y0, X1, Y1, base);
  for (let xx = X0 + 1; xx < X1; xx++) if ((xx * 7) % Math.max(3, Math.round(2.5 * s)) === 0) R.rect(xx, Y0 + 2, xx, Y1 - 1, a_osc(base, 0.95));
  R.rect(X0, Y0, X0, Y1, L); R.rect(X0 + 1, Y0, X0 + 1, Y1, a_mez(base, L, 0.4)); R.rect(X1, Y0, X1, Y1, S); R.rect(X1 - 1, Y0, X1 - 1, Y1, a_mez(base, S, 0.5));
  R.rect(X0, Y1, X1, Y1, D); R.rect(X0, Y0, X1, Y0, u > 0.05 ? L : a_mez(base, L, 0.5));
  if (s >= 2) p_cajaDetalle(R, X0, Y0, X1, Y1, s, base, L, S, D, o.tono ?? 0);
  // el asa troquelada
  const cx = Math.round(x), ay = Y0 + Math.max(2, Math.round(2 * s));
  R.rect(cx - Math.round(2.5 * s), ay, cx + Math.round(2.5 * s), ay + Math.max(0, Math.round(0.8 * s) - 1), D);
  if (s >= 2) { R.rect(cx - Math.round(2.5 * s), ay + Math.round(0.8 * s), cx + Math.round(2.5 * s), ay + Math.round(0.8 * s), L);
    R.pset(cx - Math.round(2.5 * s), ay, S); R.pset(cx + Math.round(2.5 * s), ay, S); R.rect(cx - Math.round(1.5 * s), ay, cx + Math.round(1.5 * s), ay, hex('#120c08')); }
  // la etiqueta (o el escudo)
  if (o.escudo) a_escudo(R, cx, Math.round(Y0 + 6 * s), Math.max(2, Math.round(2.3 * s)), o.escudo);
  else {
    const lx0 = Math.round(cx - 3.5 * s), lx1 = Math.round(cx + 3.5 * s), ly0 = Math.round(Y0 + 4.2 * s), ly1 = Math.round(Y0 + 7.6 * s);
    R.rect(lx0, ly0, lx1, ly1, C.papel); R.rect(lx0, ly1, lx1, ly1, C.papelS); R.rect(lx1, ly0, lx1, ly1, C.papelS);
    for (let yy = ly0 + Math.max(1, Math.round(s * 0.8)), k = 0; yy < ly1; yy += Math.max(1, Math.round(s * 0.9)), k++) R.rect(lx0 + Math.max(1, Math.round(s * 0.6)), yy, lx1 - Math.max(1, Math.round(s * (0.6 + (k % 3) * 0.7))), yy, k === 1 && s >= 2 ? C.tachon : hex('#8a8a92'));
    if (s >= 2) { // el código de barras en la esquina de la etiqueta y su chincheta de color
      const bx1 = lx1 - 1, bx0 = Math.round(bx1 - 2.2 * s), by1 = ly1 - 1, by0 = Math.round(by1 - 0.9 * s);
      R.rect(bx0 - 1, by0 - 1, bx1, by1, C.papel); for (let xx = bx0; xx <= bx1; xx++) if (h(xx, 3, 44) < 0.62) R.rect(xx, by0, xx, by1, hex('#2a2a30'));
      R.pset(lx0, ly0, [hex('#3a6ab8'), hex('#d8b030'), hex('#c84a3a'), hex('#4a9a5a')][(o.tono ?? 0) % 4]); }
  }
  // la cinta roja de precinto (vertical, a un lado) y las abolladuras
  if (o.cinta !== false) { const tx = Math.round(x + 5 * s), tw = Math.max(1, Math.round(0.5 * s)) - 1; R.rect(tx, Y0, tx + tw, Y1, hex('#b8322a')); R.rect(tx, Y0, tx, Y1, hex('#d85a4a')); if (u > 0.05 && s >= 2) R.rect(tx, Y0 - tp, tx + tw, Y0, hex('#8a2a22')); }
  if (s >= 1.5) { R.pset(X0 + 1, Y1 - 1, D); R.pset(X1 - 1, Y0 + Math.round(3 * s), S); R.pset(X0 + 2, Y0 + Math.round(6 * s), a_osc(base, 0.85)); }
  if (u <= 0.45 && !o.sinTapa) lid(true);
}
// c_carpeta(R, x, y, t, o): UNA CARPETA marrón (x el centro, y la base) con hojas que asoman y su pestaña; o.abierta true:
// abierta, con dos páginas de renglones grises y FRANJAS NEGRAS de tachado (o.tachado 0–1: cuántos renglones van
// tachados; las franjas tapan renglones enteros o medios), con el lomo en el centro y su sombra; o.sello true: el sello
// rojo de greca simétrica (un rectángulo rojo con un rombo con punto y puntos en las esquinas; nunca una letra);
// o.escala (1 = 12 px de ancho cerrada y 24 abierta, 8 de alto); o.semilla cambia el reparto de las franjas.
export function c_carpeta(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, sem = o.semilla ?? 0, hgt = Math.round(8 * s), Y0 = y - hgt;
  const manila = hex('#d8b878'), manS = hex('#a8884e'), manL = hex('#ecd4a0');
  if (o.abierta) {
    const w = Math.round(12 * s), X0 = Math.round(x - w), X1 = Math.round(x + w);
    R.rect(X0 - 1, Y0 - 1, X1 + 1, y, manila); R.rect(X0 - 1, y, X1 + 1, y, manS); R.rect(X0 - 1, Y0 - 1, X1 + 1, Y0 - 1, manL);
    for (const [a, b] of [[X0 + 1, Math.round(x) - 1], [Math.round(x) + 1, X1 - 1]]) {
      R.rect(a, Y0, b, y - 1, C.papel); R.rect(a, y - 1, b, y - 1, C.papelS);
      const paso = Math.max(1, Math.round(1.3 * s)), tach = o.tachado ?? 0.5;
      let k = 0;
      for (let yy = Y0 + Math.max(1, Math.round(s)); yy < y - 1; yy += paso + (s >= 2 ? 1 : 0), k++) {
        const larga = b - a - Math.max(1, Math.round(s * 0.8)) * 2, fin = a + Math.max(1, Math.round(s * 0.8)) + Math.round(larga * (0.6 + 0.4 * h(k, a, sem)));
        const tachada = h(k, a + 3, sem) < tach;
        if (tachada) { const ini = h(k, a + 5, sem) < 0.5 ? a + 1 : a + Math.round((b - a) * 0.3); R.rect(ini, yy, fin, yy + (s >= 2 ? 1 : 0), C.tachon); }
        else R.rect(a + Math.max(1, Math.round(s * 0.8)), yy, fin, yy, hex('#9a9aa2'));
      }
    }
    R.rect(Math.round(x), Y0, Math.round(x), y, manS); if (s >= 2) R.rect(Math.round(x) + 1, Y0, Math.round(x) + 1, y, a_osc(C.papel, 0.85));
    if (o.sello) a_sello(R, X1 - Math.round(4 * s), Y0 + Math.round(2.5 * s), s);
    return;
  }
  const w = Math.round(6 * s), X0 = Math.round(x - w), X1 = Math.round(x + w);
  // las hojas que asoman por arriba y a un lado
  R.rect(X0 + 1, Y0 - Math.max(1, Math.round(s)), X1 - Math.round(2 * s), Y0, C.papel); R.rect(X1 - Math.round(2 * s) + 1, Y0 + 1, X1 + 1, Y0 + Math.round(2 * s), C.papelS);
  if (s >= 2) R.rect(X0 + Math.round(2 * s), Y0 - Math.round(s), X0 + Math.round(5 * s), Y0 - Math.round(s), C.tachon);
  // la pestaña y la tapa
  R.rect(X0 + Math.round(1 * s), Y0 - Math.round(1.4 * s), X0 + Math.round(4.5 * s), Y0, manila);
  R.rect(X0, Y0, X1, y, manila); R.rect(X0, Y0, X1, Y0, manL); R.rect(X0, Y0, X0, y, manL); R.rect(X1, Y0, X1, y, manS); R.rect(X0, y, X1, y, manS);
  if (s >= 2) for (let k = 0; k < 4; k++) R.pset(X0 + Math.round(h(k, 50, sem) * (X1 - X0)), Y0 + 2 + Math.round(h(k, 51, sem) * (hgt - 4)), a_osc(manila, 0.9));
  if (o.sello) a_sello(R, Math.round(x + 1 * s), Math.round(Y0 + 4 * s), s);
}
// c_orbe(R, x, y, t, o): UNA LUZ en el cielo o sobre la caja: un resplandor tramado que respira (o.halo multiplica su tamaño,
// por omisión 1), el núcleo de tres tonos (borde, cuerpo, centro casi blanco), un leve temblor y unas chispitas que suben
// y se apagan a su alrededor; o.color 'naranja' (por omisión) o 'roja'; o.r el radio del núcleo (por omisión 3); nada de
// forma de nave. La luz que echa sobre lo de alrededor la pone el decorado (en el archivo, el pase de luz).
export function c_orbe(R, x, y, t, o = {}) {
  const roja = o.color === 'roja', r = o.r ?? 3, resp = 1 + Math.sin(t * 2.3) * 0.08 + Math.sin(t * 5.1) * 0.03;
  const cx = x + Math.sin(t * 6.1) * 0.35, cy = y + Math.cos(t * 5.3) * 0.35;
  const c0 = roja ? hex('#7a1a14') : C.orbeS, c1 = roja ? C.rojaLuz : C.orbe, c2 = roja ? C.rojaLuzL : C.orbeL, c3 = hex('#fff8e8');
  const rh = r * 4.2 * (o.halo ?? 1) * resp;
  a_resplandor(R, cx, cy, rh, rh, c1, 0.75); a_resplandor(R, cx, cy, rh * 0.45, rh * 0.45, c2, 0.85);
  R.disco(cx, cy, r * resp, c1); R.disco(cx - r * 0.15, cy - r * 0.15, r * 0.68 * resp, c2); R.disco(cx - r * 0.25, cy - r * 0.25, Math.max(0.8, r * 0.32), c3);
  for (let k = 0; k < 5; k++) {
    const v = (t * (0.5 + k * 0.07) + h(k, 60)) % 1, a = h(k, 61) * 6.283 + t * 0.4, d = r * (1.4 + v * 2.6);
    if (v < 0.8) R.pset(Math.round(cx + Math.cos(a) * d * 0.7), Math.round(cy - v * r * 4 + Math.sin(a) * d * 0.3), v < 0.4 ? c2 : c1);
  }
}
// ── B · La carretera de Utah, 1952 ─────────────────────────────────────────────────────────────────────────────
// carretera(R, t, o): CERCA DE TREMONTON, UTAH, EL 2 DE JULIO DE 1952, A MEDIODÍA (luz alta desde arriba a la
// izquierda, sombras cortas). Cielo azul intenso tramado con el sol asomando en la esquina de arriba a la izquierda,
// cúmulos de tres tonos en tres capas a tres velocidades y cirros pálidos; un halcón que gira (a la izquierda) y bandadas.
// La ventana del cielo de los puntos (general x 168–282, cerca 158–290, detalle 184–300) queda limpia: las nubes que se
// acercan a ella se deshacen poco a poco y se rehacen al salir, para que los puntos se lean siempre sobre azul.
// o.encuadre 'arcen' (el único). Tres cámaras:
//   'general' (por omisión): LA CARRETERA EN PERSPECTIVA DESDE EL ARCÉN. Horizonte y 100, punto de fuga x 104. Al fondo,
//     las montañas azuladas en dos capas con nieve en las cumbres y las lomas de salvia; el tren de vapor que cruza por la
//     vía de y 101 con su humo; la granja a la derecha (granero rojo, silo, casa blanca, chopos lombardos que se mecen, el
//     molino que gira, un granjero diminuto y tres vacas que pastan). Los campos en parcelas (rastrojo dorado, alfalfa,
//     arado, salvia) con surcos que fugan, bruma lejana y un tractor con su polvo. La carretera de dos carriles con la
//     línea amarilla discontinua, grietas selladas, parches, una mancha de aceite, el temblor del calor junto al
//     horizonte, las rodadas del coche que se ha salido al arcén (con o.coche) y un rodamundos que cruza de vez en cuando;
//     el arcén de grava a la derecha con hitos blancos; postes de teléfono a la izquierda con sus tres cables combados y
//     pájaros posados que echan a volar. Suelo de los personajes y 150 (geo.suelo), en el arcén y el campo de la derecha.
//   'cerca': OTRA COMPOSICIÓN, CÁMARA BAJA «A RAS DEL HOMBRO DEL MARINO»: horizonte y 134, cielo grande con nubes más
//     grandes, la granja y el molino pequeños a la izquierda, la carretera que fuga hacia x 70 por la izquierda; los puntos
//     más grandes. El coche va DELANTE (lo pinta carreteraDelante a escala 2, el morro cromado hacia la izquierda, abajo a
//     la derecha). Suelo y 172.
//   'detalle': EL INSERTO DE LA CÁMARA DE CINE (gag 2): el techo crema del coche de cerca abajo (y 136–180) con su
//     moldura cromada y el cristal que refleja el cielo, el horizonte bajo (y 118) y el cielo con los puntos; la cámara
//     de 16 mm a escala 4 apoyada en el techo (c_camaraCine; o.fin y o.rueda pasan a ella; o.camaraCine: false la quita).
//     La mano canónica la pone la escena en geo.mano.
// o.puntos 0–1: EL GRUPO DE DOCE PUNTOS BRILLANTES cruza el cielo a la derecha del centro (de x ≈ 258 a 186; fuera de la
//   zona de Atom y de la barra del año), cambiando de posición entre ellos y titilando; ≤ 0, no hay puntos.
// o.coche true (solo 'general'): pinta el coche de 1952 (c_coche52, morro a la izquierda) en geo.coche, con sus rodadas;
//   o.puerta 0–1 abre la puerta del conductor; en 'cerca' el coche lo pinta carreteraDelante (o.coche: false lo quita).
// o.polvo 0–1: la nube de polvo del coche que se para (la pinta carreteraDelante, delante de todo): crece, se la lleva
//   el viento hacia la derecha y se deshace.
// Devuelve { encuadre, camara, suelo, libre, horizonte, fuga, coche, puntos, sol (y en 'detalle': camaraCine, mano) }.
export function carretera(R, t, o = {}) {
  const cam = o.camara === 'cerca' || o.camara === 'detalle' ? o.camara : 'general';
  const G = B_GEO[cam];
  R.copiar(b_capa(R, 'carretera-' + cam, () => b_carreteraFija(R, cam)));
  b_cieloVivo(R, t, cam);
  if (cam === 'general') b_carreteraVida(R, t);
  else if (cam === 'cerca') b_cercaVida(R, t);
  else b_detalleVida(R, t);
  const p = o.puntos ?? 0, pc = p > 0 ? b_puntos(R, t, p, cam) : null;
  if (cam === 'general' && o.coche) { b_rodadas(R); c_coche52(R, G.coche[0], G.coche[1], t, { dir: -1, puerta: o.puerta ?? 0 }); }
  const r = { encuadre: 'arcen', camara: cam, suelo: G.suelo, libre: G.libre, horizonte: G.hor, fuga: G.fuga, coche: G.coche, puntos: pc, sol: G.sol };
  if (cam === 'detalle') {
    r.camaraCine = [126, 146, 4]; r.mano = [104, 126];   // la mano coge la correa de atrás (dir 1: el brazo entra por abajo a la izquierda)
    if (o.camaraCine !== false) r.mano = c_camaraCine(R, 126, 146, t, { escala: 4, fin: o.fin ?? 0, rueda: o.rueda ?? false, dir: 1 }).mano;
  }
  return r;
}
const V_CARRETERA = { arcen: { general: { col: ['#6aa8e8', '#c8a868'], geo: { suelo: 150, libre: [20, 290] } }, cerca: { col: ['#5a98e0', '#a88858'], geo: { suelo: 172, libre: [20, 290] } } } };
// carreteraDelante(R, t, o): lo que va DELANTE de los personajes (se llama después de los actores, con las mismas o.*):
// en 'general', matas de hierba seca que se mecen en las esquinas de abajo, el poste de la cerca con su alambre de
// espino abajo a la derecha (x 296–319) y la nube de polvo (o.polvo); en 'cerca', el coche de 1952 a escala 2 en
// primer plano abajo a la derecha (morro y parachoques cromados hacia x 238; o.coche: false lo quita; o.puerta), las
// matas de delante y el polvo; en 'detalle', nada.
export function carreteraDelante(R, t, o = {}) {
  const cam = o.camara === 'cerca' || o.camara === 'detalle' ? o.camara : 'general';
  if (cam === 'detalle') return;
  const G = B_GEO[cam];
  if (cam === 'cerca' && o.coche !== false) c_coche52(R, G.coche[0], G.coche[1], t, { dir: -1, escala: 2, puerta: o.puerta ?? 0 });
  const pv = o.polvo ?? 0; if (pv > 0) b_polvo(R, t, pv, cam === 'cerca' ? 300 : 222, cam === 'cerca' ? 184 : 150, cam === 'cerca' ? 2 : 1);
  b_matasDelante(R, t, cam);
}
// c_coche52(R, x, y, t, o): UN SEDÁN DE 1952 DE PERFIL, de dos tonos (la carrocería verde agua y el techo crema) con
// mucho cromo: parachoques macizos delante y detrás, la moldura lateral, los marcos de las ventanillas, el adorno del
// capó, el faro con su aro y los tapacubos; guardabarros abombados, la falda que tapa la rueda de atrás, neumáticos de
// banda blanca, cuatro puertas con sus tiradores, el parabrisas partido (el montante en medio), las ventanillas que
// reflejan el cielo con un brillo en diagonal, la antena que se mece, un destello que recorre la moldura cada 4 s y la
// sombra corta de mediodía pegada a las ruedas. x el centro, y el suelo (donde apoyan las ruedas); 52 px de largo y 22 de
// alto a escala 1 (dos chibis de largo, uno de alto). o.dir 1 (por omisión, morro a la derecha) / −1; o.escala (1, 2…);
// o.puerta 0–1 abre la puerta del conductor (la de delante, en el lado que se ve): se ve el asiento rojo y el volante;
// o.motor true: el tubo de escape echa bocanadas.
export function c_coche52(R, x, y, t, o = {}) {
  const d = o.dir === -1 ? -1 : 1, s = o.escala ?? 1, pu = Math.max(0, Math.min(1, o.puerta ?? 0)), ca = Math.cos(pu * 1.25);
  const x0 = Math.floor(x - 28 * s), x1 = Math.ceil(x + 28 * s), y0 = Math.floor(y - 24 * s);
  // la sombra corta, pegada debajo
  for (let j = 0; j <= Math.max(1, s); j++) for (let X = Math.round(x - 25 * s); X <= Math.round(x + 25 * s); X++) { if (X < 0 || X > 319 || y + j > 179) continue; const u = Math.abs(X - x) / (25 * s); if (j === 0 || u < 0.92) R.pset(X, y + j, b_mez(R.pget(X, y + j), C.k, j === 0 ? 0.55 : 0.35)); }
  const forma = (u, v) => b_cocheForma(u, v, pu, ca);
  for (let Y = Math.max(0, y0); Y < Math.min(180, y); Y++) for (let X = Math.max(0, x0); X <= Math.min(319, x1); X++) {
    const u = (X + 0.5 - x) / s * d, v = (y - Y - 0.5) / s, c = forma(u, v);
    if (!c) { const e = 1 / s; if (forma(u + e, v) || forma(u - e, v) || forma(u, v + e) || forma(u, v - e)) R.pset(X, Y, C.k); continue; }
    R.pset(X, Y, b_cocheColor(c, u, v, X, Y, s));
  }
  // los cantos: el marco cromado de las ventanillas y las juntas de las puertas
  // la antena que se mece y el destello que recorre la moldura
  const P = (u, v) => [Math.round(x + u * s * d), Math.round(y - v * s)];
  { const [ax, ay] = P(18, 13), [bx, by] = P(18 + Math.sin(t * 1.7) * 0.9 * d, 24); R.linea(ax, ay, bx, by, hex('#a8acb4')); R.pset(bx, by, C.blanco); }
  { const f = (t % 4) / 1.3; if (f < 1) { const [gx, gy] = P(-20 + f * 38, 8.9); R.pset(gx, gy, C.blanco); if (s > 1 || Math.floor(t * 8) & 1) { R.pset(gx - 1, gy, hex('#f0f6ff')); R.pset(gx + 1, gy, hex('#f0f6ff')); R.pset(gx, gy - 1, hex('#f0f6ff')); R.pset(gx, gy + 1, hex('#f0f6ff')); } } }
  if (o.motor) for (let i = 0; i < 3; i++) { const f = ((t * 1.2 + i / 3) % 1), [ex, ey] = P(-27 - f * 6, 3 + f * 3), r = Math.round((1 + f * 2) * s * 0.7); for (let j = -r; j <= r; j++) for (let ii = -r; ii <= r; ii++) if (ii * ii + j * j <= r * r && b_b4(ex + ii, ey + j) < 0.8 - f * 0.7) R.pset(ex + ii, ey + j, hex('#d8d8dc')); }
  return { manilla: P(-3, 11.5), techo: P(-3, 21.5) };
}
// c_camaraCine(R, x, y, t, o): UNA CÁMARA DE CINE DE 16 MM de cuerda, de mano: el cuerpo negro de piel graneada con los
// cantos cromados, la tapa lateral con sus tornillos y el cuentapiés (una esfera blanca sin cifras con la aguja), la
// torreta con TRES OBJETIVOS (uno largo, uno gordo y uno corto, con aros cromados y el cristal con su brillo), el visor
// de tubo encima con el ocular de goma, la manivela de cuerda en el costado y la correa de mano detrás. x el centro de la
// base, y la base; 12 × 11 px a escala 1 (la que lleva un chibi en la mano). o.dir 1 (objetivos a la derecha) / −1;
// o.escala; o.rueda true: la manivela gira y la aguja avanza; o.fin 0–1: EL GAG 2, la película se acaba: la cola sale
// disparada por la ranura de arriba (fin 0–0,3), con unas rayas de golpe, y luego aletea como una serpentina con sus
// perforaciones mientras la manivela gira en vacío. Devuelve { mano: [x, y] } (dónde la coge la mano: la correa).
export function c_camaraCine(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, d = o.dir === -1 ? -1 : 1, fin = Math.max(0, Math.min(1, o.fin ?? 0)), gira = o.rueda || fin > 0;
  const X = (u) => Math.round(x + u * s * d), Yv = (v) => Math.round(y - v * s);
  const caja = (u0, v0, u1, v1, c) => { const a = X(u0), b = X(u1); R.rect(Math.min(a, b), Yv(v1), Math.max(a, b) - (s > 1 ? 1 : 0), Yv(v0) - 1, c); };
  const BAQ = C.baquelita, PIEL = hex('#2a2a30'), CANTO = hex('#4a4a56'), CR = C.cromo, CRS = C.cromoS;
  // la cola de la película, por detrás del cuerpo (sale de la ranura de arriba y se va hacia atrás)
  if (fin > 0) b_colaPelicula(R, X(-2.5), Yv(10.4), t, fin, s, d);
  // la correa de mano, detrás
  caja(-6.2, 1.5, -5, 8.5, C.k); caja(-6, 2, -5.1, 8, hex('#6a4a30')); if (s > 1) caja(-6, 7.4, -5.1, 8, hex('#8a6a48'));
  // el cuerpo: contorno, piel graneada, canto de luz arriba y a la izquierda, sombra abajo
  caja(-5.4, -0.3, 4.4, 10.3, C.k); caja(-5, 0, 4, 10, BAQ);
  if (s > 1) for (let Y = Yv(10) + 1; Y < Yv(0) - 1; Y++) for (let XX = Math.min(X(-5), X(4)) + 1; XX < Math.max(X(-5), X(4)) - 1; XX++) if (h(XX, Y, 67) < 0.28) R.pset(XX, Y, PIEL);
  caja(-5, 9.2, 4, 10, CANTO); caja(-5, 0, 4, 0.8, hex('#0e0e12'));
  // la tapa lateral con sus tornillos y el cuentapiés
  caja(-4.2, 1.4, 2.2, 8.4, s > 1 ? hex('#26262c') : BAQ);
  if (s > 1) { caja(-4.2, 8, 2.2, 8.4, CANTO); for (const [uu, vv] of [[-3.7, 1.9], [1.6, 1.9], [-3.7, 7.7], [1.6, 7.7]]) R.pset(X(uu), Yv(vv), CR); }
  { const cx = X(0.4), cy = Yv(6), r = Math.max(1, Math.round(1.3 * s)); R.disco(cx, cy, r + 1, CRS); R.disco(cx, cy, r, hex('#f0ece0')); const a = (gira ? t * 1.3 : 0.6) + fin * 4; if (s > 1) { R.linea(cx, cy, Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r), hex('#c83a2a')); R.pset(cx, cy, C.k); } }
  // la manivela de cuerda en el costado: el cubo cromado y el brazo con su pomo, que gira con o.rueda (deprisa con o.fin)
  { const hx = X(-2), hy = Yv(4), a = gira ? t * (fin > 0 ? 22 : 7) : -0.8, L = 2.4 * s, ex = Math.round(hx + Math.cos(a) * L * d), ey = Math.round(hy + Math.sin(a) * L);
    R.disco(hx, hy, Math.max(1, Math.round(0.9 * s)), CRS); R.linea(hx, hy, ex, ey, CR); if (s > 1) R.linea(hx + 1, hy, ex + 1, ey, CRS); R.disco(ex, ey, Math.max(0, Math.round(0.6 * s)), hex('#3a3a40')); if (s > 1) R.pset(ex, ey, CANTO); R.pset(hx, hy, C.blanco); }
  // el visor de tubo encima y su ocular de goma atrás
  caja(-4.8, 10, 3.2, 11.9, C.k); caja(-4.5, 10.2, 3, 11.6, CRS); caja(-4.5, 11.1, 3, 11.6, CR); caja(3, 10.2, 3.6, 11.6, hex('#3a5a7a'));
  caja(-6.4, 9.8, -4.5, 12.2, C.k); caja(-6.1, 10.1, -4.7, 11.9, hex('#2a2a2e'));
  // la torreta delante con sus tres objetivos
  caja(4, 0.8, 5.2, 9.2, C.k); caja(4.1, 1, 5, 9, CRS); caja(4.1, 8.4, 5, 9, CR);
  const obj = (v0, v1, u1, gordo) => { caja(5, v0 - 0.3, u1 + 0.3, v1 + 0.3, C.k); caja(5, v0, u1, v1, gordo ? hex('#2a2a30') : BAQ); caja(5, v1 - 0.4, u1, v1, CANTO); for (let uu = 6; uu < u1 - 0.5; uu += 1.6) caja(uu, v0, uu + 0.5, v1, CR);
    caja(u1 - 0.4, v0, u1, v1, hex('#4a6a9a')); if (s > 1) R.pset(X(u1 - 0.2), Yv(v1 - 0.6), C.blanco); };
  obj(4, 6.9, 9.6, true); obj(7.1, 8.7, 7.2, false); obj(1.3, 3.2, 8.4, false);
  if (Math.sin(t * 1.9) > 0.6) R.pset(X(9.4), Yv(6.2), C.blanco);   // el brillo que corre por el cristal grande
  // la ranura de la película arriba
  if (s > 1) caja(-3.2, 9.6, -1.6, 10.1, hex('#0e0e12'));
  return { mano: [X(-5.6), Yv(5)] };
}
// ── C · Las oficinas de 1952 ───────────────────────────────────────────────────────────────────────────────────
// oficina52(R, t, o): 1952, agosto. Devuelve { encuadre, camara, suelo, libre, … } con la geometría de cada vista (abajo).
// o.encuadre:
//   'cia' (por omisión): UNA OFICINA DE LA CIA EN WASHINGTON. Techo de chapa prensada con un ventilador de techo que gira
//     y una lámpara de globo; pared crema con su textura y, abajo, el arrimadero verde oliva en cuarterones con su moldura
//     de madera; suelo de linóleo a cuadros encerado con las manchas de sol de las ventanas, motas de polvo en la luz.
//     A la izquierda, la puerta con el cristal esmerilado por el que pasa de vez en cuando la sombra de alguien con
//     sombrero; EL MAPA DE ESTADOS UNIDOS de colgar (rodillo de madera, estados de colores pastel, ríos y Grandes Lagos,
//     sin letras ni nombres) con chinchetas rojas (o.chinchetas 0–1: se van clavando, la última cae con un saltito); el
//     tablón de corcho con papeles de renglones, una foto con puntos de luz y un recorte; el reloj de pared con su
//     segundero; dos ventanas de guillotina con la persiana veneciana a medio bajar y, fuera, el verano de Washington
//     (cielo tramado, nubes de tres tonos a dos velocidades, árboles que se mecen, una cúpula blanca, la bandera que ondea,
//     pájaros); el radiador de hierro bajo las ventanas; un archivador de cuatro cajones con un sombrero encima. En el
//     término medio, TRES MESAS METÁLICAS de 1952 con sus sillas de madera: máquina de escribir negra, bandejas de papeles,
//     carpetas, ceniceros de cristal vacíos (sin humo), un flexo encendido, un ventilador de mesa que oscila y hace aletear
//     un papel, y LOS TELÉFONOS DE BAQUELITA (c_telefono52). oficina52Delante pinta en primer plano la esquina de otra mesa
//     (abajo a la izquierda) con el cuarto teléfono.
//     EL GAG 3 (los teléfonos que saltan): o.telefonos 0–1 lo cuenta solo: (0, 0,3) suena el teléfono 0 (el de la mesa
//     del centro); 0,3–0,45 silencio (lo han colgado); 0,45–0,75 suena el 1 (el de la mesa de al lado, a la izquierda);
//     desde 0,75, TODOS saltan a la vez, cada vez más (con 1, a tope). o.suena: [índices] (manda sobre o.telefonos) y
//     o.salta 0–1 (su fuerza; 1 por omisión); o.descolgado: índice del teléfono cuyo auricular no está en la horquilla
//     (lo tiene un personaje en la mano). r.telefonos: [[x, y], …] (centro de la base, apoyado en la mesa).
//   'laboratorio': EL LABORATORIO DE FOTOGRAFÍA DE LA MARINA (cuarto oscuro). Pared de bloques pintada, en penumbra roja;
//     el farol rojo de revelado con su halo que tiembla, el reloj de revelado con las agujas luminosas verdes; estantes
//     con latas de película, botes de químicos y bobinas; el tendedero de negativos que se mecen; la encimera del fondo con
//     la ampliadora, las tres cubetas (en la primera, una copia en la que van apareciendo puntos claros) y la pila con el
//     grifo que gotea; la puerta con su cortina negra y la luz roja de «ocupado»; la mesa de luz con tiras de negativos; el
//     enrejado de madera del suelo y el sumidero. En el centro, bajo una lámpara blanca colgante con su cono de luz, LA MESA
//     DEL VISOR (moviola vertical con sus dos bobinas que giran y la película que corre). La pantalla del visor la pinta
//     c_ofPelicula: el cielo de la película de Tremonton con grano, rayas y polvo, que avanza FOTOGRAMA A FOTOGRAMA (dos por
//     segundo, con la barra del fotograma que pasa); o.visor 0–1: aparecen los puntos brillantes; o.gaviotas 0–1: los
//     puntos se convierten en gaviotas que aletean y vuelan hacia el sol (destello arriba a la derecha) y, al bajar a 0,
//     vuelven a ser puntos.
// o.camara 'general' (por omisión) o 'cerca' (otra composición):
//   cia general: suelo 152 (pies de los oficinistas; libre x 20–300, mejor entre mesas: x 100–122, 186–210, 272–300); las
//     mesas al fondo (tablero y 126–129, patas en el suelo y 140): r.mesas [[x0, x1, yTablero], …] = [40, 92], [128, 180],
//     [216, 268]; teléfonos r.telefonos = [[136, 126] (0), [84, 126] (1), [258, 126] (2), [36, 158] (3, el de delante)];
//     r.mapa [30, 40, 130, 100]; r.puerta [2, 66, 28, 128]; r.ventanas [[174, 30, 210, 86], [224, 30, 260, 86]];
//     r.corcho [138, 50, 164, 82]; r.archivador [272, 60, 312, 128]. oficina52Delante: la esquina de la mesa de delante
//     (x 0–62, y 154–180), que no tapa a nadie por encima de los pies.
//   cia cerca: LA MESA DE CERCA, a escala 1,5: el oficinista DETRÁS de ella con los pies en r.detras 150 (asoman cabeza y
//     hombros por encima del tablero, y 140), x 160–250; por delante de la mesa, a la izquierda, suelo 166 (x 20–120) para
//     quien entra. Al fondo, el mapa grande DESENFOCADO r.mapa [40, 30, 230, 108] (las chinchetas, discos blandos con su
//     brillo), una mesa del fondo con su teléfono pequeño (índice 1, [92, 120]), la ventana r.ventana [242, 48, 276, 104]
//     y el arrimadero. oficina52Delante pinta LA MESA (x 128–320, tablero y 140–148, frente con cajones hasta abajo) y lo
//     de encima: la máquina de escribir (o.teclea 0–1: el carro corre y salen renglones), EL TELÉFONO GRANDE (índice 0,
//     r.telefonos[0] [176, 146], escala 1,5), la carpeta con el sello rojo de greca (r.carpeta [199, 140, 247, 147]), la
//     máquina r.maquina [280, 146], un cenicero vacío,
//     un bote de lápices y la bandeja. o.telefonos funciona igual (0: el grande; 1: el del fondo; desde 0,75, los dos).
//   laboratorio general: suelo 152; LA MESA DEL VISOR x 126–194 (tablero y 138, patas al suelo y 149), r.mesa; LA PANTALLA
//     r.visor [148, 112, 172, 128]; los dos analistas, a los lados de la mesa (x 110 y 210, suelo 152) mirando hacia ella;
//     libre x 20–100 y 220–270 (la puerta x 280–316, y 48–130, r.puerta). Encimera del fondo y 100–130; mesa de luz
//     x 18–74 (tablero y 120).
//   laboratorio cerca: LA PANTALLA DEL VISOR a escala grande r.visor [90, 40, 230, 130] en su carcasa (x 76–244, y 28–142),
//     las bobinas que giran a los lados (r.bobinas [[40, 88], [280, 88]], radio 26) y la mesa (tablero y 142–156, canto
//     156–161); suelo 170 delante de la mesa para los personajes a los lados (x 20–80 y 240–300; el marino a la derecha).
// Lo que va por delante de los personajes: oficina52Delante(R, t, o) con las mismas opciones (en el laboratorio no
// pinta nada). Nada importante en la barra del año ni en la zona de Atom.
export function oficina52(R, t, o = {}) {
  const lab = o.encuadre === 'laboratorio', cerca = o.camara === 'cerca';
  const r = lab ? (cerca ? c_ofLabCerca(R, t, o) : c_ofLabGeneral(R, t, o)) : (cerca ? c_ofCiaCerca(R, t, o) : c_ofCiaGeneral(R, t, o));
  return { encuadre: lab ? 'laboratorio' : 'cia', camara: cerca ? 'cerca' : 'general', ...r };
}
const V_OFICINA = { cia: { general: { col: ['#7a7e5a', '#e8dcb8'], geo: { suelo: 152, libre: [20, 300] } }, cerca: { col: ['#6a6e4a', '#a8907a'], geo: { suelo: 166, libre: [20, 300] } } },
  laboratorio: { general: { col: ['#4a1a1a', '#8a3a2a'], geo: { suelo: 152, libre: [30, 290] } }, cerca: { col: ['#1a1a1a', '#e8e0c8'], geo: { suelo: 170, libre: [30, 290] } } } };
// lo que va por delante de los personajes (la escena lo llama DESPUÉS de los actores): en la CIA general, la esquina de
// la mesa de delante con el teléfono 3; en la CIA de cerca, la mesa grande con todo lo de encima; en el laboratorio, nada
export function oficina52Delante(R, t, o = {}) {
  if (o.encuadre === 'laboratorio') return;
  const sal = c_ofSaltos(t, o);
  if (o.camara === 'cerca') c_ofMesaCerca(R, t, o, sal); else c_ofMesaDelante(R, t, sal, o);
}
// c_telefono52(R, x, y, t, o): UN TELÉFONO DE BAQUELITA NEGRA de 1952 (x: centro; y: la línea donde apoya): la base
// trapezoidal con su brillo, el disco de marcar marfil con sus agujeros, la horquilla y el auricular encima, el cordón
// rizado y su sombra en la mesa. o.salta 0–1: suena y da saltitos (la base tiembla y bota; el auricular rebota más alto
// que la base y se inclina; ondas de sonido a los dos lados que parpadean, sin letras); o.descolgado: sin auricular (lo
// tiene alguien en la mano); o.onda: el color de las ondas (oscuro por omisión; claro sobre fondos oscuros); o.escala.
export function c_telefono52(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, u = Math.max(0, Math.min(1, o.salta ?? 0)), P = O52;
  const f = t * 17 + x * 0.37, hop = u > 0 ? Math.abs(Math.sin(f)) * (1 + 2.5 * u) * s : 0, hop2 = u > 0 ? Math.abs(Math.sin(f * 1.3 + 1)) * (1.5 + 3.5 * u) * s : 0;
  const tx = u > 0 ? Math.round(Math.sin(t * 61 + x) * Math.min(1, u * 2) * s * 0.8) : 0;
  const X = (d) => Math.round(x + tx + d * s), Y = (d) => Math.round(y - hop + d * s);
  const rr = (a, b, c, d, col) => R.rect(X(a), Y(b), X(c) - 1, Y(d) - 1, col);
  // la sombra en la mesa (más pequeña cuanto más alto bota)
  const sw = Math.round((7 - Math.min(3, hop / s)) * s);
  for (let i = -sw; i <= sw; i++) if ((i + y) % 2 === 0 || Math.abs(i) < sw - 1) R.pset(Math.round(x) + i, Math.round(y), P.sombraMesa);
  // la base: un trapecio de baquelita con el canto de arriba brillante
  R.poligono([[X(-7), Y(0)], [X(7), Y(0)], [X(5.5), Y(-6)], [X(-5.5), Y(-6)]], C.k);
  R.poligono([[X(-6), Y(-1)], [X(6), Y(-1)], [X(4.6), Y(-5)], [X(-4.6), Y(-5)]], P.baq);
  rr(-4.5, -5, 4.5, -4, P.baqL); rr(-6, -1.2, 6, 0, P.baqS); rr(3, -4, 5, -1.5, P.baqL);
  // el disco de marcar: marfil con los agujeros alrededor y el centro
  const dx = X(0), dy = Y(-3), dr = Math.max(1.6, 2.4 * s);
  R.disco(dx, dy, dr + 0.6, C.k); R.disco(dx, dy, dr, P.marfil);
  if (s >= 1.2) for (let k = 0; k < 8; k++) { const a = k / 10 * Math.PI * 2 - 2.4; R.pset(Math.round(dx + Math.cos(a) * dr * 0.62), Math.round(dy + Math.sin(a) * dr * 0.62), P.baqS); }
  R.pset(dx, dy, P.baqS);
  // la horquilla
  rr(-5, -8, -3.6, -5.5, C.k); rr(3.6, -8, 5, -5.5, C.k);
  // el cordón rizado del auricular, que baja por el lado
  for (let i = 0; i < 4 * s; i++) R.pset(X(7) + (i % 2), Y(-3) + i, i % 2 ? C.k : P.baqL);
  // el auricular en la horquilla (rebota más alto y se ladea cuando salta)
  if (o.descolgado) return;
  const ay = Math.round(y - hop - hop2 + 0 * s), lad = u > 0 ? Math.round(Math.sin(f * 1.3) * 1.5 * u * s) : 0;
  const A = (dxx, dyy) => [Math.round(x + tx + dxx * s), Math.round(ay + dyy * s + (dxx > 0 ? lad : -lad) * (Math.abs(dxx) / 8))];
  R.poligono([A(-8, -11), A(8, -11), A(8, -7.5), A(-8, -7.5)], C.k);
  R.poligono([A(-7, -10), A(7, -10), A(7, -8.5), A(-7, -8.5)], P.baq);
  for (const sg of [-1, 1]) { R.poligono([A(sg * 8.5, -12), A(sg * 4, -12), A(sg * 4, -8), A(sg * 8.5, -8)], C.k); R.poligono([A(sg * 7.8, -11.2), A(sg * 4.7, -11.2), A(sg * 4.7, -9), A(sg * 7.8, -9)], P.baq); const p = A(sg * 6.5, -11.2); R.pset(p[0], p[1], P.baqL); }
  { const p = A(-3, -10); R.rect(p[0], p[1], p[0] + Math.round(5 * s), p[1], P.baqL); }
  // las ondas del timbre, que parpadean a los dos lados
  if (u > 0 && Math.floor(t * 9 + x) % 3 !== 0) {
    const oc = o.onda ?? hex('#2a2a32');
    for (const sg of [-1, 1]) for (let k = 0; k < (u > 0.7 ? 3 : 2); k++) {
      const cx = x + sg * (10 + k * 3) * s, cy = y - hop - 7 * s, rr2 = (2 + k) * s;
      for (let a = -0.9; a <= 0.9; a += 0.25) R.pset(Math.round(cx + sg * Math.cos(a) * rr2 * 0.6), Math.round(cy + Math.sin(a) * rr2), oc);
    }
  }
}
// ── D · El Apolo 17 ────────────────────────────────────────────────────────────────────────────────────────────
// apolo(R, t, o): EL APOLO 17, DICIEMBRE DE 1972. Tres sitios, cada uno con dos cámaras que son dos composiciones
// distintas (no un zoom). Devuelve la geometría para la escena: { encuadre, camara, suelo, libre, … } (abajo, por vista).
//   'despegue': DE NOCHE EN CABO CAÑAVERAL (el Apolo 17 salió a las 0:33 del 7 de diciembre). o.despega 0–1: hasta
//     0,12 la ignición (la llamarada en la rampa, el humo que se abre a los lados, los brazos de la torre que se
//     retiran y todo el paisaje que se enciende de naranja, tramado entre dos búferes); de 0,12 a 1 el cohete sube
//     (acelera) con su llama larga y la estela de humo iluminada. Cámara 'general': el cielo tramado de noche (estrellas
//     que titilan, la Vía Láctea tenue, nubes de tres tonos a tres velocidades con la panza iluminada, un helicóptero
//     con su luz), en el horizonte el edificio de ensamblaje (VAB) con su baliza y la otra rampa; la rampa 39A con la
//     torre roja de celosía (grúa y luces de aviso), el Saturno V blanco y negro (x 196–204, base y 116, punta y 32)
//     iluminado por tres focos con sus haces, el vapor que suelta antes de salir; la marisma con el agua que refleja
//     cohete, torre y llama (ondula), dos islas de carrizo, coches que pasan por la carretera del fondo; en la orilla de
//     delante, coches de 1972 aparcados (x 4–64), el público pequeño (pies y 151, flashes de cámaras; con la ignición
//     levantan los brazos), las gradas de prensa (x 246–316) y dos palmitos que se mecen. Suelo de los chibis y 160–172.
//     Cámara 'cerca': LA BASE DEL COHETE, a escala grande: la primera etapa (x 176–256) con su dibujo blanco y negro,
//     los costillares, la escarcha del oxígeno líquido (y copos de hielo que caen), las aletas, los cinco motores; la
//     plataforma de lanzamiento (cubierta y 122–138, frente y 138–156, el hueco de la llama), los mástiles de servicio
//     de la cola, la torre roja a la izquierda (x 30–96, con su cima en y 36 y la grúa de martillo encima, en y 29–34:
//     nada de la torre en la barra del año) con sus brazos (y 40 y 80) que se retiran, y el suelo de
//     hormigón con charcos y la tubería del diluvio. Con o.despega: el chorro de agua, la llamarada que revienta por los
//     lados y el humo que llena el cuadro mientras el cohete sube. Suelo y 176 (x 14–70 libre; el resto, la rampa).
//   'cabina' (por omisión): DENTRO DEL MÓDULO DE MANDO: el panel de mandos gris en tres caras, lleno de relojes
//     redondos con sus marcas y agujas que tiemblan, dos bolas de actitud (FDAI) que giran, filas de interruptores con
//     guardas rojas, la matriz de luces de aviso que se encienden, el teclado del ordenador (DSKY) con barras verdes
//     que cambian (sin cifras), los disyuntores; el techo y las paredes de tela beige acolchada con taquillas, parches de
//     velcro y bolsas; las mangueras azules de los trajes que flotan; los mandos en T; los respaldos de los tres
//     asientos abajo; un lápiz y una lista de comprobación que flotan. Dos VENTANILLAS con su marco de pernos y un reflejo
//     que se desliza: por una (o.tierraEn 'izquierda', por omisión, o 'derecha') la TIERRA ENORME (océanos, África,
//     nubes que giran despacio, la Antártida y el halo azul); por la otra, el negro con estrellas. Cámara 'general': las
//     ventanillas en [120,40,170,90] y [190,40,240,90]; suelo virtual y 150 (los astronautas flotan por encima). Cámara
//     'cerca': UNA VENTANILLA AL DOBLE (hueco [60,20,260,160]) con la Tierra grande detrás y los copos grandes; el
//     astronauta lo pone la escena de cuerpo entero (chibi) flotando delante, suelo y 170 (no hay primer plano de cara).
//   'espacio': LA NAVE ENTRE LA TIERRA Y LA LUNA: el módulo de mando plateado, el de servicio blanco con radiadores, los
//     cuatro grupos de toberas, la bahía de instrumentos del 17 y la antena de cuatro platos, la tobera del motor; el
//     módulo lunar acoplado (oro arrugado que destella y la etapa de ascenso gris). Gira despacio sobre su eje (el
//     «asado», o.giro en radianes para fijarlo). La Tierra abajo a la izquierda (centro 36, 214; radio 92), la Luna
//     pequeña a la derecha (258, 116), la tercera etapa lejos con sus soplos, la Vía Láctea y estrellas que titilan.
//     Cámara 'general': la nave en el centro (x 104–220, y 72–104). Cámara 'cerca': la nave de cerca (el módulo de mando
//     en x 116–184, el lunar a la izquierda, el de servicio sale por la derecha) con copos grandes alrededor.
//   o.chispas 0–1 (cabina y espacio): cuántas CHISPAS se ven (copos planos blancos y dorados que giran sobre sí mismos y
//     destellan en cruz cuando dan la cara al sol; derivan despacio y viajan con la nave). o.remolino 0–1: los copos de
//     las ventanillas (o los de alrededor de la nave) se juntan en un corro que gira (para el gag de Atom; los copos que
//     giran alrededor de Atom dentro de la cabina se pintan con d_copo, exportada). apoloDelante pinta lo que va delante.
export function apolo(R, t, o = {}) {
  const enc = o.encuadre === 'despegue' || o.encuadre === 'espacio' ? o.encuadre : 'cabina', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  let g;
  if (enc === 'despegue') g = cam === 'cerca' ? d_despegueCerca(R, t, o) : d_despegueGeneral(R, t, o);
  else if (enc === 'cabina') g = cam === 'cerca' ? d_cabinaCerca(R, t, o) : d_cabinaGeneral(R, t, o);
  else g = d_espacio(R, t, o, cam === 'cerca');
  return { encuadre: enc, camara: cam, ...g };
}
const V_APOLO = { despegue: { general: { col: ['#0a0e24', '#2a2a3a'], geo: { suelo: 160, libre: [20, 300] } }, cerca: { col: ['#ff8a2a', '#e8e0d0'], geo: { suelo: 176, libre: [20, 300] } } },
  cabina: { general: { col: ['#5a5e68', '#8a8e98'], geo: { suelo: 150, libre: [30, 290] } }, cerca: { col: ['#06060e', '#3a7ac8'], geo: { suelo: 170, libre: [30, 290] } } },
  espacio: { general: { col: ['#06060e', '#0e0e1e'], geo: { suelo: 180, libre: [20, 300] } }, cerca: { col: ['#06060e', '#1a1a2a'], geo: { suelo: 180, libre: [20, 300] } } } };
// apoloDelante(R, t, o): lo que va DELANTE de los personajes (la escena lo llama después de los actores, con las
// mismas opciones): en 'despegue' general, las matas de hierba de las esquinas de abajo (se mecen y se encienden con la
// llama); en 'despegue' cerca, la tubería del diluvio de la esquina de abajo a la derecha (x 250–320, y 166–180) con
// su vapor; en 'cabina' general, dos correas de los asientos que flotan (x 50–80 y 240–270, y 150–180); en 'cabina'
// cerca, el borde del panel de abajo (y 172–180) con sus interruptores; en 'espacio', unos pocos copos grandes que
// pasan por delante (con o.chispas).
export function apoloDelante(R, t, o = {}) {
  const enc = o.encuadre === 'despegue' || o.encuadre === 'espacio' ? o.encuadre : 'cabina', cerca = o.camara === 'cerca';
  if (enc === 'despegue') {
    const u = o.despega ?? 0, luz = d_tramo(u, 0, 0.12) * (1 - 0.55 * (u > 0.12 ? ((u - 0.12) / 0.88) ** 2 : 0));
    if (!cerca) { d_mata(R, 0, 180, 40, t, luz, 1); d_mata(R, 282, 180, 38, t, luz, 2); }
    else d_tuberiaDiluvio(R, t, u);
  } else if (enc === 'cabina') {
    if (!cerca) { d_correa(R, 64, 168, t, 0); d_correa(R, 256, 168, t, 1.7); }
    else d_bordePanel(R, t);
  } else {
    const ch = o.chispas ?? 0; if (ch <= 0) return;
    for (let k = 0; k < 5; k++) {
      if (k / 5 >= ch) break;
      const x = ((h(k, 41) * 400 + t * (5 + k * 1.3)) % 400) - 40, y = 30 + h(k, 42) * 130 + Math.sin(t * 0.4 + k) * 6;
      d_copo(R, x, y, t, { fase: h(k, 43), tam: cerca ? 5 : 3, dorado: k % 2 === 1, vel: 0.9 + h(k, 44) });
    }
  }
}
// ── E · El desierto del oeste ──────────────────────────────────────────────────────────────────────────────────
// desierto(R, t, o): UN DESIERTO DEL OESTE DE ESTADOS UNIDOS EN 2023, el decorado del gancho y del cierre. Pinta los
// 320 × 180 en cada fotograma: lo fijo (cielo, mesas, suelo, matas, camioneta, sensores) va en un búfer por vista y hora,
// y encima la vida. o.hora:
//   'anochecer' (por omisión): EL CIELO DEL OCASO tramado en trece tonos, del añil de arriba al morado, el rosa, el naranja
//     y el melocotón del horizonte, con el resplandor del sol que se acaba de poner (un gajo de sol en un hueco entre las
//     mesas en las vistas generales); TRES CAPAS DE NUBES a tres velocidades (cirros altos y tenues; una banda de
//     altocúmulos con el lomo morado y el vientre encendido de naranja; nubes bajas rosas con el vientre dorado junto al
//     horizonte), las primeras estrellas que titilan arriba y una bandada de pájaros que cruza despacio.
//   'noche': azul muy oscuro, la Vía Láctea en diagonal (de abajo a la izquierda hacia arriba, lejos de la zona de Atom),
//     muchas estrellas que titilan, nubes finas con el borde plateado, el suelo azulado por la luna (que no sale en el
//     plano) para que los agentes se lean, y un par de murciélagos.
// En las dos: mesas y agujas de roca rojiza en dos términos (las lejanas en la bruma; las medias con estratos, chorretones
// de barniz del desierto, el canto encendido por el cielo y la cara que mira al ocaso más clara), el suelo de arena con
// ondas del viento, piedras con su sombra, matas de salvia, yucas y árboles de Josué, el camino de tierra con sus roderas,
// postes de la luz con sus cables y una torre de antenas lejana con su LUZ ROJA que parpadea despacio (a la izquierda,
// lejos de la luz naranja), hierbas secas que se mecen con el viento (que sopla hacia la izquierda, como las nubes).
// o.orbe 0–1: LA LUZ NARANJA quieta en el cielo (en r.luz; crece con o.orbe, late, con su halo tramado y cuatro
//   destellos), fuera de la zona de Atom y de la barra del año. Es la luz de c_orbe, pintada aquí con su halo (e_luz).
// o.rojas 0–1: la luz suelta LUCES ROJAS más pequeñas (tres o cuatro, con su halo y una estela) que se alejan cada una
//   por su lado, despacio y con un vaivén, y se apagan al final; nunca entran en la zona de Atom ni en la barra del año.
//   o.tanda (un entero, por omisión 0) cambia las direcciones y el número de cada tanda («y otra vez, y otra»).
// o.encuadre:
//   'colinas' (por omisión):
//     Cámara 'general': el desierto abierto y el cielo grande (horizonte y 108). LA CAMIONETA OSCURA de los agentes (un
//       todoterreno sin rótulos, con las ventanillas que reflejan el ocaso, la luz de cortesía encendida dentro, la antena
//       que se mece y el intermitente ámbar que parpadea) aparcada a la izquierda (x 22–84, ruedas en y 150). El camino de
//       tierra baja hasta los pies de los agentes; a la derecha, una valla de alambre que se aleja y un árbol de Josué; al
//       fondo, una carretera con coches que pasan con los faros encendidos, postes de la luz detrás de la camioneta, una
//       planta rodadora que cruza de vez en cuando. Suelo y 154 para los agentes, libres x 100–268.
//     Cámara 'cerca': OTRA COMPOSICIÓN, OTRA HORA: CONTRAPICADO DESDE EL SUELO, diez minutos más tarde. El horizonte bajo
//       (y 150) y el cielo grande y más hondo, con el sol ya escondido tras la roca y sus RAYOS CREPUSCULARES en abanico;
//       las nubes en otras bandas. A la derecha, LA ROCA de arenisca alta (x 214–320, cima y ≈ 64, pie en y 156) A
//       CONTRALUZ, oscura con el filo encendido, y la lagartija que hace flexiones en su lomo; a la izquierda, EL POSTE DE
//       LA LUZ de madera, de cerca y enorme (x 60–64, de y 52 al suelo), con la cruceta, los aisladores de vidrio que
//       brillan y el transformador; su cable baja hasta el poste lejano junto a la roca, con CUATRO PÁJAROS POSADOS que se
//       atusan y, cada tanto, salen volando y vuelven; el enebro en silueta abajo a la izquierda; en el horizonte, EL
//       SEGUNDO EQUIPO en pequeño (la camioneta con los faros, dos figuras) y la linterna del tercero; la cresta de tierra
//       con el canto encendido, piedras, matas y huellas de botas. La luz, en r.luz [100, 60]. Los agentes, en la cresta:
//       suelo y 160, x 104–262 (la roca empieza en x 214). De noche (el cierre), el mismo encuadre con el cielo de noche
//       y la Vía Láctea, sin los rayos.
//   'sensores': DOS SENSORES EN DOS LOMAS que apuntan a la misma luz (r.luz [170, 50]): a la izquierda, LA CÁMARA en su
//     trípode con su piloto rojo de grabación, una mesa plegable con un portátil encendido y el cable por el suelo (loma
//     izquierda, cima plana y 132, x 20–92); a la derecha, EL RADAR en su remolque (un plato que mira a la luz, la barra
//     que gira encima, un generador que echa humo; loma derecha, cima y 126, x 226–306). o.lineas 0–1: sus LÍNEAS DE
//     MIRA (la de la cámara, amarilla; la del radar, turquesa; con guiones que avanzan) se dibujan desde cada sensor
//     hasta la luz (hasta 0,85) y SE CRUZAN EN ELLA: un punto blanco con una onda (de 0,85 a 1). o.uno true: SOLO LA
//     CÁMARA (la loma derecha, vacía) y su línea pasa por la luz y SIGUE Y SIGUE hasta el borde del cielo sin cruzarse
//     con nada. En el valle, una liebre que cruza a saltos de vez en cuando. De noche, en la cámara 'general', además: LA
//     LUNA CRECIENTE (238, 28) con su halo, nubes de tres tonos más densas con el lomo plateado, cuatro murciélagos; en el
//     suelo, manchas de arena y matorral, rodadas y huellas de botas, el cable del generador hasta su caja de empalmes,
//     sacos terreros, la silla y la nevera del operador, BALIZAS ámbar a los dos lados del camino que parpadean en cadena
//     y DOS FOCOS en su mástil (x 24 y 306) con su charco de luz en el suelo y las polillas.
//     Cámara 'general': la de arriba. Cámara 'cerca': LA CÁMARA DE LA LOMA IZQUIERDA DE CERCA (otra composición): la
//       cámara grande en su trípode (x 40–92, pie en y 167) con el objetivo hacia arriba a la derecha, su pantallita que
//       muestra la luz, el piloto rojo y el cable hasta su maleta; la cresta de la loma (y ≈ 150) cae a la derecha y deja
//       ver el valle; al fondo a la derecha, la otra loma con el radar en pequeño (si no es o.uno) y su línea. La luz,
//       en r.luz [222, 52]. Suelo y 166 para el operador, x 96–250.
// Devuelve { encuadre, camara, hora, suelo, libre, horizonte, luz: [x, y], … } y lo de cada vista (camioneta, roca,
// equipos, tripode, ojoCam, radar, ojoRad, loma…; ver e_GEO). Lo que va delante de los personajes, en desiertoDelante.
export function desierto(R, t, o = {}) {
  const enc = o.encuadre === 'sensores' ? 'sensores' : 'colinas', cam = o.camara === 'cerca' ? 'cerca' : 'general', hora = o.hora === 'noche' ? 'noche' : 'anochecer';
  const uno = enc === 'sensores' && !!o.uno, G = e_GEO[enc + '|' + cam], P = e_PD[hora], N = hora === 'noche';
  const capa = e_capaD(R, [enc, cam, hora, uno ? 1 : 0].join('|'), () => e_desiertoFijo(R, enc, cam, P, N, uno, G));
  R.copiar(capa.b);
  const B = R.buf, M = capa.cielo;
  e_nubes(B, M, t, G, P, N);
  e_estrellas(B, M, t, G, P, N);
  e_pajaros(R, t, G, P, N);
  e_vida(R, t, enc, cam, G, P, N, uno);
  const [lx, ly] = G.luz;
  if (enc === 'sensores' && o.lineas) e_lineas(R, t, G, o.lineas, uno, cam);
  if (o.orbe) e_luz(R, lx, ly, t, e_lim(o.orbe));
  if (o.rojas) e_rojas(R, lx, ly, t, e_lim(o.rojas), o.tanda ?? 0);
  if (enc === 'sensores' && o.lineas && !uno) e_cruce(R, t, lx, ly, e_lim((o.lineas - 0.85) / 0.15));
  const { delante, nubes, lejos, medio, ...geo } = G;
  return { encuadre: enc, camara: cam, hora, uno, ...geo, luz: [lx, ly] };
}
const V_DESIERTO = { colinas: { general: { col: ['#5a3a6a', '#c88a5a'], geo: { suelo: 154, libre: [20, 300] } }, cerca: { col: ['#4a2e5a', '#a86a4a'], geo: { suelo: 160, libre: [20, 300] } } },
  sensores: { general: { col: ['#2e1e40', '#8a5a3a'], geo: { suelo: 156, libre: [20, 300] } }, cerca: { col: ['#2e1e40', '#7a4a3a'], geo: { suelo: 166, libre: [20, 300] } } } };
// desiertoDelante(R, t, o): lo que va POR DELANTE de los personajes, con las mismas o.encuadre, o.camara y o.hora que
// desierto: matas de salvia y hierbas secas a contraluz en el borde de abajo que se mecen con el viento (nunca más
// arriba de y 166 en el centro, así que no tapan a nadie de cintura para arriba) y, en 'colinas' general, una yuca
// grande en la esquina de abajo a la derecha (x 284–318, y 146–180) con su vara seca. La escena la llama DESPUÉS de los
// actores.
export function desiertoDelante(R, t, o = {}) {
  const enc = o.encuadre === 'sensores' ? 'sensores' : 'colinas', cam = o.camara === 'cerca' ? 'cerca' : 'general', P = e_PD[o.hora === 'noche' ? 'noche' : 'anochecer'];
  const G = e_GEO[enc + '|' + cam];
  G.delante.forEach(([tipo, x, y, s], k) => {
    const vaiven = Math.sin(t * 1.9 + k * 1.3) * 0.6 + Math.sin(t * 4.1 + k) * 0.25;
    if (tipo === 'yuca') e_yuca(R, x, y, s, P, 300 + k, G.sol < x, vaiven, true);
    else if (tipo === 'mata') { e_mata(R, x, y, s, P, 310 + k, G.sol < x, true); e_matojo(R, t, x - s, y, s * 0.9, P, k + 40, true); }
    else e_matojo(R, t, x, y, s, P, k + 20, true);
  });
}
// ── F · La calle de Colorado ───────────────────────────────────────────────────────────────────────────────────
// calle(R, t, o): LA CALLE PRINCIPAL DE UN PUEBLO DE COLORADO, UNA NOCHE DE OTOÑO DE 2023. o.encuadre 'calle' (el único).
// Cámara 'general' (por omisión): de frente, desde la otra acera. Arriba, el cielo de noche tramado con estrellas que
// titilan, la luna con su halo y nubes de tres tonos (sombra, cuerpo y filo de luna) a tres velocidades; las Rocosas con
// la nieve que brilla con la luna y sus barrancos, y las lomas con pinos y alguna cabaña encendida. Cuatro fachadas de
// ladrillo de dos plantas (cada ladrillo con su tono, cornisa con dentículos y ménsulas, dinteles y alféizares de piedra,
// ventanas de guillotina: unas encendidas con cortinas, otras oscuras con el reflejo de la luna) y sus tiendas SIN
// RÓTULOS (la tabla del rótulo lleva un pictograma: taza, montaña, tijeras, libro): el CAFÉ (mostrador, cafetera, lámparas
// colgantes, un camarero que va y viene, la taza de neón que parpadea y las calabazas de Halloween en la acera), la TIENDA
// DE MONTAÑA (esquís, chaquetas, la tienda de campaña y el kayak colgado), la BARBERÍA cerrada (suelo de damero, el sillón,
// el espejo y el poste que gira) y la LIBRERÍA (estantes de lomos, la lámpara de lectura, el gato que duerme en el
// escaparate y mueve la cola, el toldo de rayas). Entre la barbería y la librería, LA BOCACALLE en perspectiva: las
// paredes laterales, el paso de cebra, la calle que se aleja con sus farolas, el semáforo colgado en ámbar intermitente y
// alguien que cruza a lo lejos con su perro. En la acera (losas con juntas, grietas y hojas): tres farolas de bola con su
// charco de luz (una titila; polillas en otra), dos árboles de otoño con las últimas hojas que se mecen, un banco, una
// papelera, una boca de riego, un buzón y una bandera que ondea. En la calzada: el bordillo, la cuneta con hojas, el
// asfalto con parches, la línea amarilla doble, un charco que refleja las luces, la alcantarilla que echa vapor y hojas
// que arrastra el viento; una camioneta aparcada a la derecha. EL COCHE PATRULLA (un todoterreno blanco y negro, con la
// estrella sin letras en la puerta) aparcado a la izquierda (x 40–110), con los faros encendidos sobre el asfalto y el
// puente de luces: rojo y azul a destellos que TIÑEN las paredes, la acera y el suelo con una caída radial y tramada desde
// cada lámpara del puente (la roja a la izquierda, la azul a la derecha), sin bordes rectos. o.luces 0–1: las LUCES en el cielo
// (tres puntos ámbar con su halo que se mueven despacio sobre los tejados, a la derecha del centro: x 190–255, y 24–44);
// con ellas, un vecino se asoma a una ventana de la librería. o.sirena false: el puente de luces apagado (sin tinte).
// Los policías van en la calzada, suelo y 154 (libre x 112–236; la camioneta empieza en x 246).
// Cámara 'cerca': LA PANTALLA DEL MÓVIL de un policía en primer plano (c_movil grande, x 110–210, de y 24 hasta debajo del
// borde), en la que la luz sale como un disco borroso con un hueco que da saltos (o.desenfoque 0–1, por omisión 1;
// o.salta 0–1, por omisión 1); detrás, la calle desenfocada: el coche patrulla a la izquierda con sus luces hechas discos
// rojos y azules que laten, las farolas y las ventanas como círculos de luz, hojas borrosas que caen. o.movil false: sin
// el móvil (la escena lo pinta). El filo del móvil se tiñe con los destellos. Hay sitio para un chibi a cada lado
// (suelo y 170, x 14–100 y 214–270). Devuelve { encuadre, camara, suelo, libre, … } con la geometría (ver abajo).
export function calle(R, t, o = {}) {
  if (o.camara === 'cerca') return f_calleCerca(R, t, o);
  const F = f_fijoCalle(R), B = R.buf;
  R.copiar(F.b);
  // el cielo vivo: estrellas que titilan, nubes de tres tonos a tres velocidades y las luces
  f_estrellas(R, t, F.m);
  f_nubesNoche(R, t, F.m);
  const luces = o.luces ?? 0, pos = [];
  for (let k = 0; k < 3; k++) {
    const lx = [198, 222, 247][k] + Math.sin(t * 0.31 + k * 2.1) * 4 + t * 0.4, ly = [34, 27, 38][k] + Math.cos(t * 0.27 + k) * 2.2;
    pos.push([Math.round(lx), Math.round(ly)]);
    if (luces > 0) f_orbeNoche(R, lx, ly, t + k, luces);
  }
  // la vida de las ventanas, los escaparates y la bocacalle
  f_vidaCalle(R, t, luces);
  // los árboles de la acera, que se mecen y sueltan hojas, y la bandera
  f_arbolOtono(R, 96, 141, t, 0); f_arbolOtono(R, 302, 141, t, 1);
  f_bandera(R, 231, 66, t);
  // el vapor de la alcantarilla, el charco que refleja y las hojas que arrastra el viento
  f_vapor(R, 244, 166, t);
  const [ir, ib] = o.sirena === false ? [0, 0] : f_destellos(t);
  f_charco(R, F, t, ir, ib);
  f_hojasViento(R, t, 14, 132, 178, 1);
  // el coche patrulla y el tinte rojo y azul de sus luces en todo lo que tiene cerca
  f_patrulla(R, 40, 152, t, ir, ib);
  if (ir + ib > 0) {
    // la caída es radial y tramada (ocho niveles con la trama de Bayer), así que el tinte se deshace con la distancia
    const P = F.p, PR = F.pr, PB = F.pb, RO = hex('#ff3048'), AZ = hex('#3060ff');
    for (let y = 40; y < 180; y++) for (let x = 0; x < 240; x++) {
      const i = y * 320 + x; if (P[i] < 0.02) continue;
      const q = f_um(x, y), ar = Math.floor(PR[i] * ir * 0.6 * 8 + q) / 8, ab = Math.floor(PB[i] * ib * 0.6 * 8 + q) / 8;
      let c = B[i]; if (ar > 0) c = f_mez(c, RO, ar); if (ab > 0) c = f_mez(c, AZ, ab); B[i] = c;
    }
  }
  f_puenteLuces(R, 40, 152, t, ir, ib);
  return { encuadre: 'calle', camara: 'general', suelo: 154, libre: [112, 236], patrulla: [75, 152], patrullaCaja: [40, 123, 112, 153], faros: [110, 143],
    acera: 138, bordillo: 145, banco: [118, 138, 143], farolas: [[28, 92], [160, 92], [262, 92]], bocacalle: [186, 236], semaforo: [210, 78],
    puertas: { cafe: [4, 13, 131], montana: [90, 99, 131], barberia: [131, 140, 131], libreria: [274, 283, 131] }, camioneta: [246, 128, 319, 152],
    luces: pos, luna: [126, 30] };
}
const V_CALLE = { calle: { general: { col: ['#141830', '#5a3a2a'], geo: { suelo: 154, libre: [20, 300] } }, cerca: { col: ['#141830', '#2a2a3a'], geo: { suelo: 178, libre: [20, 300] } } } };
// calleDelante(R, t, o): lo que va DELANTE de los policías en la cámara 'general' (se llama después de los actores): las
// hojas grandes que cruza el viento en primer plano (y 150–178), el parquímetro de la acera de este lado (x 2–10, de
// y 128 al borde de abajo, en silueta con el filo teñido) y un leve tinte rojo y azul de los destellos sobre la franja
// de los policías (x 100–236, y 126–156), para que la luz también les dé a ellos. En la cámara 'cerca', solo dos hojas
// borrosas que cruzan por delante. o.sirena false: sin tinte.
export function calleDelante(R, t, o = {}) {
  const [ir, ib] = o.sirena === false ? [0, 0] : f_destellos(t);
  if (o.camara === 'cerca') { for (let k = 0; k < 2; k++) { const u = (t * 0.09 + k * 0.5) % 1, x = Math.round(h(k, 4, 571) * 80 + (k ? 224 : 8) + Math.sin(t + k) * 6), y = Math.round(-10 + u * 200); f_bokeh(R, x, y, 5, k ? FC.hojaN : FC.hojaR, 0.5); } return; }
  // (la misma caída radial que el tinte del decorado, y que se apaga en rampa hacia los bordes de la franja: sin cantos)
  if (ir + ib > 0) for (let y = 126; y <= 156; y++) for (let x = 100; x <= 236; x++) { const bx = Math.min(1, (x - 100) / 26, (236 - x) / 26, (y - 126) / 10, (156 - y) / 6), w = Math.max(0, 1 - Math.hypot(x - 76, (y - 121) * 1.3) / 150) ** 2.2 * 0.5 * bx * bx, q = f_um(x, y);
    if (q < w * ir * 0.9) R.pset(x, y, f_mez(R.pget(x, y), hex('#ff3048'), 0.22)); else if (q < w * ib) R.pset(x, y, f_mez(R.pget(x, y), hex('#3060ff'), 0.22)); }
  // el parquímetro de primer plano
  const { rect, pset } = R, sil = hex('#0a0b10'), filo = ir > ib ? hex('#7a2a3a') : hex('#2a3a7a');
  rect(5, 144, 7, 179, sil); rect(5, 144, 5, 179, filo); rect(1, 128, 11, 144, sil); rect(2, 129, 10, 129, filo); rect(1, 130, 1, 143, filo); rect(3, 132, 9, 136, hex('#2a3446')); pset(4, 133, hex('#6a8aa8')); rect(3, 140, 9, 141, hex('#1a1c24'));
  f_hojasViento(R, t, 5, 152, 178, 2);
}
// c_movil(R, x, y, t, o): UN TELÉFONO MÓVIL levantado, con la pantalla que graba (sin números ni letras). x: el centro;
// y: el borde de abajo; o.escala (1 = 8 px de ancho y 15 de alto). PEQUEÑO (escala < 3; para la mano de un chibi, 0,4–0,6):
// el canto negro y la pantalla azul encendida con el punto de luz (con o.desenfoque > 0,5, un puntito más gordo) y el
// piloto rojo de grabar que parpadea. GRANDE (escala ≥ 3; en la cámara 'cerca' de la calle, 12,5): el cuerpo de grafito
// con filo de luz, botones y la isla de la cámara; en la pantalla, lo que graba: o.fondo 'noche' (por omisión: el cielo
// tramado con estrellas, los tejados en silueta con ventanas encendidas y un árbol desnudo) u 'oscuro' (un fondo gris
// azulado para el estudio), con el grano del procesado que bulle; LA LUZ: con o.desenfoque 0 es un punto con su halo;
// al subir, un DISCO BORROSO con anillos de cebolla y un HUECO en medio, algo descentrado (bokeh); o.salta 0–1 lo hace
// dar tirones a otro sitio cada 0,42 s (el estabilizador), con una estela del sitio de antes; el recuadro amarillo del
// enfoque que no consigue fijarse (crece y mengua), el sol de la exposición, las guías de las esquinas, la píldora roja
// de grabar con su punto que late, el botón de parar, los puntos de modo, la miniatura y el icono de girar; un brillo
// del cristal. o.luz [u, v]: dónde cae la luz en la pantalla (0–1; por omisión [0,56, 0,3]); o.color 'naranja' (por
// omisión) o 'blanca'; o.borde [color, a]: tiñe el filo izquierdo (los destellos de la sirena); o.graba false: sin
// piloto. Devuelve { pantalla: [x0, y0, x1, y1], luz: [x, y], r } (r: el radio del disco).
export function c_movil(R, x, y, t, o = {}) {
  const s = o.escala ?? 1, W = Math.max(3, Math.round(8 * s)), H = Math.max(5, Math.round(15 * s)), x0 = Math.round(x - W / 2), x1 = x0 + W - 1, y1 = Math.round(y), y0 = y1 - H + 1;
  const dz = o.desenfoque ?? 0, sl = o.salta ?? 0, blanca = o.color === 'blanca';
  const col = blanca ? [hex('#f0f0ff'), hex('#a8b4e0'), hex('#ffffff')] : [hex('#ffa848'), hex('#d8682a'), hex('#fff0b8')];
  const seg = Math.floor(t / 0.42), off = (k, a) => [(h(k, 1, 580) - 0.5) * 2 * a, (h(k, 2, 580) - 0.5) * 1.4 * a];
  if (s < 3) {
    R.rect(x0, y0, x1, y1, f_K);
    const sx0 = x0 + 1, sx1 = Math.max(sx0, x1 - 1), sy0 = y0 + 1, sy1 = Math.max(sy0, y1 - 1);
    for (let yy = sy0; yy <= sy1; yy++) for (let xx = sx0; xx <= sx1; xx++) R.pset(xx, yy, yy - sy0 < (sy1 - sy0) * 0.6 ? hex('#2a3a6a') : hex('#141a2e'));
    const [jx] = off(seg, sl * 1.2), lx = Math.round(Math.min(sx1, Math.max(sx0, sx0 + (sx1 - sx0) * 0.6 + jx))), ly = Math.round(sy0 + (sy1 - sy0) * 0.3);
    R.pset(lx, ly, col[2]); if (dz > 0.5) { R.pset(Math.max(sx0, lx - 1), ly, col[0]); if (ly + 1 <= sy1) R.pset(lx, ly + 1, col[0]); }
    if (o.graba !== false && Math.floor(t * 2) % 2 && H >= 6) R.pset(sx0, sy0, hex('#ff3a2a'));
    return { pantalla: [sx0, sy0, sx1, sy1], luz: [lx, ly], r: dz > 0.5 ? 1 : 0 };
  }
  // el cuerpo de grafito con su filo de luz, la sombra del otro canto y los botones de los lados
  const rad = Math.max(2, Math.round(W * 0.13));
  R.rect(x0 - 1, y0 + Math.round(H * 0.18), x0 - 1, y0 + Math.round(H * 0.23), f_K); R.rect(x0 - 1, y0 + Math.round(H * 0.26), x0 - 1, y0 + Math.round(H * 0.31), f_K); R.rect(x1 + 1, y0 + Math.round(H * 0.22), x1 + 1, y0 + Math.round(H * 0.3), f_K);
  f_redondo(R, x0, y0, x1, y1, rad, f_K); f_redondo(R, x0 + 1, y0 + 1, x1 - 1, y1 - 1, rad - 1, hex('#2a2c34'));
  for (let yy = y0 + rad; yy <= y1 - rad; yy++) { R.pset(x0 + 1, yy, hex('#6a6e7c')); R.pset(x0 + 2, yy, hex('#44474f')); R.pset(x1 - 1, yy, hex('#121216')); }
  for (let xx = x0 + rad; xx <= x1 - rad; xx++) R.pset(xx, y0 + 1, hex('#5a5e6a'));
  if (o.borde && o.borde[1] > 0) for (let yy = y0 + rad; yy <= y1 - rad; yy++) for (let i = 0; i < 3; i++) if (f_um(x0 + i, yy) < o.borde[1] * (1 - i / 3)) R.pset(x0 + i, yy, f_mez(R.pget(x0 + i, yy), o.borde[0], 0.7));
  // la pantalla
  const bz = Math.max(2, Math.round(W * 0.05)), sx0 = x0 + bz, sx1 = x1 - bz, sy0 = y0 + bz, sy1 = y1 - bz, sw = sx1 - sx0, sh = sy1 - sy0, sr = Math.max(1, rad - bz + 1);
  const [ax, ay] = off(seg - 1, sl * sw * 0.2), [bx, by] = off(seg, sl * sw * 0.2), e = Math.min(1, (t % 0.42) / 0.07);
  const lu = o.luz?.[0] ?? 0.56, lv = o.luz?.[1] ?? 0.3, Lx = sx0 + lu * sw + lerp(ax, bx, e), Ly = sy0 + lv * sh + lerp(ay, by, e), Px = sx0 + lu * sw + ax, Py = sy0 + lv * sh + ay;
  const rd = 1.2 + dz * sw * 0.16, ri = dz > 0.25 ? rd * 0.44 * Math.min(1, (dz - 0.25) / 0.4) : 0, hx = Lx + rd * 0.12, hy = Ly - rd * 0.09, ruido = Math.floor(t * 15), noche = (o.fondo ?? 'noche') === 'noche';
  for (let yy = Math.max(0, sy0); yy <= Math.min(179, sy1); yy++) {
    const dy = yy < sy0 + sr ? sy0 + sr - yy : yy > sy1 - sr ? yy - (sy1 - sr) : 0, ins = dy ? sr - Math.round(Math.sqrt(Math.max(0, sr * sr - dy * dy))) : 0, v = (yy - sy0) / sh;
    for (let xx = Math.max(0, sx0 + ins); xx <= Math.min(319, sx1 - ins); xx++) {
      const u = (xx - sx0) / sw; let c;
      if (noche) { const blq = Math.floor(u * 6 + 0.3), techo = 0.66 + h(blq, 3, 581) * 0.12 - (h(blq, 4, 581) < 0.3 && (u * 6 + 0.3) % 1 > 0.6 && (u * 6 + 0.3) % 1 < 0.75 ? 0.04 : 0);
        if (v > techo) { c = hex('#0a0c18'); const cx = Math.floor((xx - sx0) / 5), cy = Math.floor((yy - sy0) / 7); if ((xx - sx0) % 5 < 2 && (yy - sy0) % 7 < 3 && v > techo + 0.03 && h(cx, cy, 582) < 0.28) c = h(cx, cy, 583) < 0.5 ? hex('#e8a850') : hex('#c8783a'); if (v > 0.95) c = f_um(xx, yy) < (v - 0.95) * 14 ? hex('#5a3a2a') : c; }
        else { c = f_um(xx, yy) < v / techo ? hex('#1e2450') : hex('#121838'); if (v > techo - 0.06 && f_um(xx, yy) < 0.4) c = hex('#2e2c5a'); if (h(xx, yy, 584) > 0.994) c = hex('#8a94c8'); } }
      else { c = f_um(xx, yy) < v ? hex('#22283a') : hex('#161a26'); const vg = Math.hypot(u - 0.5, v - 0.5); if (vg > 0.55 && f_um(xx, yy) < (vg - 0.55) * 3) c = hex('#0c0e14'); }
      // la luz: punto, o disco borroso con el hueco y los anillos, y la estela del sitio de antes mientras salta
      const d = Math.hypot(xx - Lx, yy - Ly);
      if (d <= rd + 3) { if (d > rd) { if (f_um(xx, yy) < 0.4 * (1 - (d - rd) / 3)) c = f_mez(c, col[1], 0.55); }
        else if (rd < 2.6) c = d < 1 ? col[2] : col[0];
        else { const dh = Math.hypot(xx - hx, yy - hy); if (ri > 0 && dh < ri) c = f_mez(c, col[1], 0.32); else if (d > rd - 1.3 || (ri > 0 && dh < ri + 1.1)) c = col[2]; else c = ri > 0 && Math.floor(d) % 3 === 0 ? f_mez(col[0], col[2], 0.35) : col[0]; } }
      else if (e < 1 && Math.hypot(xx - Px, yy - Py) <= rd && f_um(xx, yy) < 0.5 * (1 - e)) c = f_mez(c, col[1], 0.5);
      // el grano del procesado y el brillo del cristal
      if (h(xx, yy, ruido) < 0.03) c = f_mez(c, hex('#ffffff'), 0.14);
      const g = (xx - sx0) + (yy - sy0) * 0.45; if (g > sw * 0.62 && g < sw * 0.7) c = f_mez(c, hex('#ffffff'), 0.07);
      R.pset(xx, yy, c); } }
  const vb = Math.min(sy1, 177);   // lo que se ve de la pantalla (en la cámara 'cerca' el móvil sigue por debajo del borde)
  R.recorte([sx0, sy0, sx1, sy1]);
  const bla = hex('#e8ecf4'), am = hex('#f8d040'), m = Math.max(2, Math.round(sw * 0.07)), l = Math.max(2, Math.round(sw * 0.08));
  if (noche && s >= 6) { const tx = sx0 + Math.round(sw * 0.86), base = sy0 + Math.round(sh * 0.72), ar = hex('#06070e'); R.linea(tx, base, tx - 1, base - Math.round(sh * 0.2), ar); R.linea(tx - 1, base - Math.round(sh * 0.12), tx - 8, base - Math.round(sh * 0.22), ar); R.linea(tx, base - Math.round(sh * 0.16), tx + 7, base - Math.round(sh * 0.27), ar); R.linea(tx - 1, base - Math.round(sh * 0.2), tx + 1, base - Math.round(sh * 0.3), ar); R.linea(tx - 5, base - Math.round(sh * 0.19), tx - 7, base - Math.round(sh * 0.26), ar); }
  // las guías de las esquinas
  for (const [cx, cy, dx, dy] of [[sx0 + m, sy0 + m + 4, 1, 1], [sx1 - m, sy0 + m + 4, -1, 1], [sx0 + m, vb - m - Math.round(sh * 0.14), 1, -1], [sx1 - m, vb - m - Math.round(sh * 0.14), -1, -1]]) { R.linea(cx, cy, cx + dx * l, cy, bla); R.linea(cx, cy, cx, cy + dy * l, bla); }
  // el recuadro del enfoque, que no consigue fijarse, y el sol de la exposición
  { const fs = Math.round(Math.max(rd * 1.4, sw * 0.11) + (dz > 0.2 ? Math.sin(t * 7) * sw * 0.03 : 0)), fx = Math.round(Lx), fy = Math.round(Ly), k = Math.max(2, Math.round(fs * 0.35));
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { R.linea(fx + sx * fs, fy + sy * fs, fx + sx * (fs - k), fy + sy * fs, am); R.linea(fx + sx * fs, fy + sy * fs, fx + sx * fs, fy + sy * (fs - k), am); }
    if (s >= 6) { const ex = fx + fs + 4, ey = fy - 2; R.pset(ex, ey, am); for (const [dx, dy] of [[0, -2], [0, 2], [-2, 0], [2, 0]]) R.pset(ex + dx, ey + dy, am); R.linea(ex, fy + 2, ex, fy + Math.round(fs * 0.6), am); } }
  // la píldora roja de grabar con su punto que late, y la isla de la cámara
  { const pcx = sx0 + (sw >> 1), py = sy0 + Math.max(4, Math.round(sh * 0.05)); f_redondo(R, pcx - Math.round(sw * 0.13), py - 1, pcx - Math.round(sw * 0.03), py + 2, 1, f_K); f_redondo(R, pcx - Math.round(sw * 0.07), sy0 + 1, pcx + Math.round(sw * 0.07), sy0 + 3, 1, f_K);
    if (o.graba !== false) { const lat = Math.floor(t * 1.6) % 2; f_redondo(R, pcx + Math.round(sw * 0.03), py - 1, pcx + Math.round(sw * 0.2), py + 2, 1, hex('#c8202a')); R.rect(pcx + Math.round(sw * 0.06), py, pcx + Math.round(sw * 0.06) + 1, py + 1, lat ? hex('#ffffff') : hex('#ff8a8a')); for (let i = 0; i < 4; i++) R.pset(pcx + Math.round(sw * 0.1) + i * 2, py + 1, hex('#ffc0c0')); } }
  // abajo: los puntos de modo, el botón de parar, la miniatura y el icono de girar la cámara
  { const by2 = vb - Math.max(5, Math.round(sh * 0.075)), bcx = sx0 + (sw >> 1), rs = Math.max(3, Math.round(sw * 0.085));
    for (let y2 = by2 - rs - 9; y2 <= Math.min(179, sy1); y2++) for (let x2 = sx0; x2 <= sx1; x2++) if (f_um(x2, y2) < 0.5) R.pset(x2, y2, f_mez(R.pget(x2, y2), f_K, 0.5));
    R.disco(bcx, by2, rs, bla); R.disco(bcx, by2, rs - 1, hex('#2a2c34')); const q = Math.max(1, Math.round(rs * 0.45)); R.rect(bcx - q, by2 - q, bcx + q, by2 + q, hex('#e8302a'));
    for (let i = -1; i <= 1; i++) R.disco(bcx + i * Math.round(sw * 0.07), by2 - rs - 6, i ? 1 : 1.5, i ? hex('#9a9ea8') : am);
    const mx = sx0 + Math.round(sw * 0.18); f_redondo(R, mx - rs + 1, by2 - rs + 2, mx + rs - 1, by2 + rs - 2, 1, hex('#1a2040')); R.pset(mx + 1, by2 - 1, col[0]); R.pset(mx, by2, col[1]);
    const gx = sx1 - Math.round(sw * 0.18); for (let a = 0; a < 6.28; a += 0.35) if (a % 3.14 > 0.5) R.pset(Math.round(gx + Math.cos(a) * (rs - 2)), Math.round(by2 + Math.sin(a) * (rs - 2)), hex('#c8ccd8')); }
  R.recorte(null);
  return { pantalla: [sx0, sy0, sx1, sy1], luz: [Math.round(Lx), Math.round(Ly)], r: Math.round(rd) };
}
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
// oficina (x 296–320, y 146–180); con o.mesa true repinta además EL CANTO Y EL FALDÓN DE LA MESA LARGA (x 92–222, y 134–148), para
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
  if (o.mesa) s_mesaLarga(R, true);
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
  // la moqueta (antes que los muebles, que se apoyan en ella): losetas en perspectiva (fuga en x 160), moteado, manchas
  // de luz bajo los plafones
  rect(0, 119, 319, 179, H.moq);
  for (let y = 119; y < 180; y++) { const p = (y - 119) / 61; for (let x = 0; x < 320; x++) { const n = h(x, y, 565); if (n < 0.14) pset(x, y, H.moqS); else if (n > 0.9) pset(x, y, H.moqL); } }
  for (const y of [123, 130, 140, 154, 172]) rect(0, y, 319, y, H.moqJ);
  for (let k = -12; k <= 12; k++) linea(160 + k * 16, 119, 160 + k * 52, 179, H.moqJ);
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) if ((x + y) % 2 === 0 && h(x >> 3, y >> 3, 566) < 0.5) pset(x, y, h_mez(R.pget(x, y), C.k, 0.08));
  for (const [cx, rx] of [[210, 60]]) for (let y = 152; y < 176; y++) for (let x = cx - rx; x <= cx + rx; x++) { const g = 1 - Math.hypot((x - cx) / rx, (y - 164) / 12); if (g > 0 && (x + y) % 2 === 0 && g > h(x, y, 567) * 0.8) pset(x, y, h_mez(R.pget(x, y), C.blanco, 0.12)); }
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
  // la mesa larga: la sombra, la encimera, el canto, el faldón, las patas y el teléfono
  s_mesaLarga(R, false);
  // la mesita de la lámpara
  h_sombra(R, 243, 147, 17, 2, 0.4);
  rect(228, 127, 258, 130, H.mesaL); rect(228, 127, 258, 127, C.blanco); rect(228, 131, 258, 132, H.mesaS); rect(230, 133, 256, 140, H.panel);
  rect(232, 135, 254, 138, H.mesaS); rect(241, 136, 243, 136, C.metalL); for (const x of [230, 254]) rect(x, 133, x + 2, 146, H.mesaD);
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

// la mesa larga de cada fotograma: la caja de carpetas sin clasificar (se vacía) y los cinco montones (crecen),
// APOYADOS en la encimera (base y 132) con su sombra sobre el laminado; el brillo del plafón en el tablero (se apaga
// cuando el plafón parpadea) y el piloto del teléfono
function h_mesaLarga(R, t, o) {
  const { rect, pset } = R, u = Math.max(0, Math.min(1, o.montones ?? 0));
  // el reflejo del plafón de la derecha en el laminado
  const on = !((t % 6.1) < 0.3 && Math.sin(t * 63) > -0.3);
  if (on) for (let x = 182; x <= 216; x++) { const a = 1 - Math.abs(x - 199) / 18; if (a > 0.15) { pset(x, 131, h_mez(R.pget(x, 131), C.blanco, 0.45 * a)); if ((x & 1) === 0) pset(x, 132, h_mez(R.pget(x, 132), C.blanco, 0.3 * a)); } }
  // la caja de cartón con las carpetas que asoman, y su sombra en la encimera
  const cx = 106, quedan = Math.round(9 * (1 - u));
  s_sombraMonton(R, cx, 131, 9);
  for (let i = 0; i < quedan; i++) { const x = cx - 6 + i + Math.round(h(i, 2, 577) * 2), y = 119 + Math.round(h(i, 3, 577) * 3); rect(x, y, x + 1, 123, i % 3 ? H.manila : H.manilaL); pset(x, y, H.manilaS); }
  rect(cx - 8, 122, cx + 8, 131, C.cartonS); rect(cx - 7, 122, cx + 7, 130, C.carton); rect(cx - 7, 122, cx + 7, 122, C.cartonL); rect(cx - 2, 125, cx + 2, 126, C.cartonS); rect(cx - 5, 128, cx - 3, 129, H.borde);
  rect(cx - 7, 123, cx - 7, 130, C.cartonL); rect(cx + 7, 123, cx + 7, 130, h_mez(C.carton, C.k, 0.2));
  // los cinco montones (globo, dron, pájaro, satélite, reflejo) con su tarjeta de pie encima
  const TIPOS = ['globo', 'dron', 'pajaro', 'satelite', 'reflejo'], MAX = [7, 6, 4, 5, 3];
  [124, 144, 164, 184, 204].forEach((x, i) => {
    const n = Math.round(u * MAX[i] + (u > 0 ? 0.4 : 0) - 0.4); if (n <= 0) return; const tab = H[H_TAR[TIPOS[i]]];
    s_sombraMonton(R, x, 132, 9);
    for (let k = 0; k < n; k++) h_carpetaCanto(R, x, 132 - k * 2, k + i * 10, k % 2 ? tab : null);
    // los cantos del montón: la sombra a la izquierda (la luz viene del plafón de la derecha)
    for (let k = 0; k < n; k++) { const d = Math.round((h(k + i * 10, x, 574) - 0.5) * 2); pset(x - 7 + d, 132 - k * 2, H.manilaS); pset(x - 7 + d, 131 - k * 2, h_mez(H.manila, C.k, 0.25)); }
    const top = 131 - n * 2; R.rect(x - 5, top + 1, x + 5, top + 1, H.manilaL);
    h_tarjeta(R, x - 5, top - 10, TIPOS[i], Math.min(1, (u * MAX[i] - n + 1.2)));
  });
  // el piloto del teléfono de la mesa: parpadea (una llamada en espera)
  pset(219, 128, (t % 1.4) < 0.7 ? C.rojo : hex('#5a1a1a'));
}
// la mesita: la lámpara de flexo con su cono de luz cálida y el montón pequeño, aparte, con la tarjeta «?»
function h_mesita(R, t, o) {
  const { rect, pset, linea, disco } = R, u = Math.max(0, Math.min(1, o.montones ?? 0));
  // el cono de luz sobre la mesita
  for (let y = 114; y <= 127; y++) { const w = Math.round((y - 112) * 0.75); for (let x = 240 - w; x <= 240 + w; x++) if ((x + y) % 2 === 0) pset(x, y, h_mez(R.pget(x, y), H.luzC, 0.35)); }
  for (let x = 229; x <= 252; x++) pset(x, 127, h_mez(R.pget(x, 127), H.luzC, 0.5));
  const n = Math.round(u * 3);
  if (n > 0) s_sombraMonton(R, 238, 129, 8);
  for (let k = 0; k < n; k++) h_carpetaCanto(R, 238, 129 - k * 2, k + 70, C.rojo);
  if (n > 0) h_tarjeta(R, 233, 128 - n * 2 - 11, 'duda', Math.min(1, u * 3 - n + 1.2));
  // la lámpara: la base, el brazo articulado, la pantalla y la bombilla
  h_sombra(R, 253, 129, 5, 1, 0.4); rect(249, 126, 256, 128, C.k); rect(250, 126, 255, 127, hex('#2a2e36')); pset(250, 126, hex('#4a4e58')); linea(252, 126, 250, 116, C.k); linea(253, 126, 251, 116, hex('#3a3e48')); linea(250, 116, 244, 111, C.k); linea(251, 116, 245, 111, hex('#3a3e48')); disco(250, 116, 1.2, C.metalL);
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

// un color a partir de sus componentes (0–255), en el formato del lienzo
const a_px = (r, g, b) => (0xff000000 | (Math.max(0, Math.min(255, b | 0)) << 16) | (Math.max(0, Math.min(255, g | 0)) << 8) | Math.max(0, Math.min(255, r | 0))) >>> 0;

// mezcla de dos colores (u = 0 el primero) y un color oscurecido (f < 1) o aclarado (f > 1)
const a_mez = (a, b, u) => a_px((a & 255) + ((b & 255) - (a & 255)) * u, ((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * u, ((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * u);

const a_osc = (c, f) => a_px((c & 255) * f, ((c >> 8) & 255) * f, ((c >> 16) & 255) * f);

// la trama de Bayer 4×4 (para que la luz caiga en escalones de píxel, no en degradado liso)
const a_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

// un resplandor suave: acerca cada píxel de la elipse (cx, cy, rx, ry) al color col, más cuanto más cerca del centro,
// en escalones tramados (sin el «cuadrado de puntos» de R.halo); k la fuerza (0–1)
function a_resplandor(R, cx, cy, rx, ry, col, k = 0.6) {
  for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
    const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry, d = dx * dx + dy * dy; if (d >= 1 || x < 0 || y < 0 || x > 319 || y > 179) continue;
    const u = Math.floor(Math.pow(1 - Math.sqrt(d), 1.5) * k * 5 + a_BAYER[(y & 3) * 4 + (x & 3)]) / 5; if (u <= 0) continue;
    R.pset(x, y, a_mez(R.pget(x, y), col, Math.min(1, u)));
  }
}

// la memoria de cada lienzo: los fondos fijos, los mapas de luz y la foto del decorado para archivoDelante
const a_CACHE = new WeakMap();

const a_mem = (R) => { let m = a_CACHE.get(R); if (!m) a_CACHE.set(R, (m = {})); return m; };

// un fondo fijo: se pinta una vez en un búfer de R.nuevo() y se copia entero en cada fotograma
function a_fijo(R, clave, dibuja) {
  const m = a_mem(R);
  if (!m[clave]) { const b = R.nuevo(), prev = R.usar(b); dibuja(); R.usar(prev); m[clave] = b; }
  R.copiar(m[clave]); return m[clave];
}

// el mapa de luz de una sala a oscuras (r, g, b por píxel): luz ambiente + fuentes elípticas ('e': centro, radios,
// fuerza, caída) y conos ('c': vértice, ángulo del eje desde la vertical, apertura, alcance)
function a_mapa(amb, fuentes) {
  const m = new Float32Array(320 * 180 * 3);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    let r = amb[0], g = amb[1], b = amb[2];
    for (const f of fuentes) {
      let v = 0;
      if (f.t === 'e') { const dx = (x - f.x) / f.rx, dy = (y - f.y) / f.ry, d = Math.sqrt(dx * dx + dy * dy); if (d < 1) v = Math.pow(1 - d, f.p ?? 1.3) * f.k; }
      else { const dx = x - f.x, dy = y - f.y; if (dy > 0) { const d = Math.hypot(dx, dy), a = Math.abs(Math.atan2(dx, dy) - f.a); if (d < f.l && a < f.ab) v = (1 - d / f.l) * Math.pow(1 - a / f.ab, 0.6) * f.k; } }
      r += v * f.c[0]; g += v * f.c[1]; b += v * f.c[2];
    }
    const i = (y * 320 + x) * 3; m[i] = r; m[i + 1] = g; m[i + 2] = b;
  }
  return m;
}

// EL PASE DE LUZ: multiplica cada píxel de la región por la luz que le llega (mapa, o 1 si no hay) más la del orbe
// (naranja, que además suma un poco de color: tiñe). modo 'decor' (todo), 'cambios' (solo lo que difiere de la foto
// m.foto: los actores, con un mínimo de luz para que se lean) o con una marca por píxel (1 = decorado, 0 = cambios)
function a_pase(R, reg, mapa, orb, foto, marca) {
  const x0 = Math.max(0, reg[0] | 0), y0 = Math.max(0, reg[1] | 0), x1 = Math.min(319, reg[2] | 0), y1 = Math.min(179, reg[3] | 0);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const i = y * 320 + x, c = R.pget(x, y);
    let actor = false;
    if (foto) { if (!(marca && marca[i])) { if (c === foto[i]) continue; actor = true; } }
    let lr = 1, lg = 1, lb = 1, ad = 0;
    if (mapa) { lr = mapa[i * 3]; lg = mapa[i * 3 + 1]; lb = mapa[i * 3 + 2]; }
    if (orb) {
      const dx = x - orb.x, dy = (y - orb.y) * 1.12, d2 = dx * dx + dy * dy;
      if (d2 < orb.r2) {
        let u = 1 - Math.sqrt(d2) / orb.r;
        if (orb.occ && x >= orb.occ[0] && x <= orb.occ[2] && y >= orb.occ[1] && y <= orb.occ[3]) u *= orb.occ[4];
        const f = u * u * orb.k; lr += f * 1.55; lg += f * 0.78; lb += f * 0.28; ad = u * u * u * orb.k;
      }
    }
    if (actor) { lr = Math.max(lr, 0.62); lg = Math.max(lg, 0.64); lb = Math.max(lb, 0.74); }
    const th = a_BAYER[(y & 3) * 4 + (x & 3)];
    lr = Math.floor(lr * 7 + th) / 7; lg = Math.floor(lg * 7 + th) / 7; lb = Math.floor(lb * 7 + th) / 7;
    if (lr === 1 && lg === 1 && lb === 1 && ad < 0.02) continue;
    R.pset(x, y, a_px((c & 255) * lr + 80 * ad, ((c >> 8) & 255) * lg + 30 * ad, ((c >> 16) & 255) * lb));
  }
}

// la foto del decorado ya iluminado (para que archivoDelante sepa qué han pintado encima los actores)
function a_foto(R, reg) {
  const m = a_mem(R); if (!m.foto) m.foto = new Uint32Array(320 * 180);
  for (let y = Math.max(0, reg[1]); y <= Math.min(179, reg[3]); y++) for (let x = Math.max(0, reg[0]); x <= Math.min(319, reg[2]); x++) m.foto[y * 320 + x] = R.pget(x, y);
  return m.foto;
}

// ESCUDOS SIN LETRAS (de las agencias): un círculo de color con un anillo y un dibujo simple. tipo 'fbi' (azul, anillo
// dorado, escudito blanco con una franja roja), 'nasa' (azul, órbita blanca y un galón rojo), 'cia' (azul marino, anillo
// blanco y una rosa de los vientos), 'fuerzas' (gris oscuro, anillo dorado y un águila en V) y 'pentagono' (azul, anillo
// dorado con puntos y un águila blanca); r el radio (a partir de 3 px se distinguen)
export function a_escudo(R, cx, cy, r, tipo = 'pentagono') {
  const P = { fbi: ['#1e3a7a', '#e0b040'], nasa: ['#1e4aa0', '#e8eef8'], cia: ['#14244a', '#e8e8f0'], fuerzas: ['#2e3438', '#d8a838'], pentagono: ['#1a2e6a', '#e0b040'] }[tipo] ?? ['#1a2e6a', '#e0b040'];
  const fondo = hex(P[0]), anillo = hex(P[1]), bl = hex('#f4f4f8'), rojo = hex('#d0302a'), k = hex('#0c0e18');
  R.disco(cx, cy, r + 1, k); R.disco(cx, cy, r, anillo); R.disco(cx, cy, Math.max(1, r - Math.max(1, Math.round(r * 0.22))), fondo);
  if (r >= 6) for (let a = 0; a < 16; a++) R.pset(Math.round(cx - 0.5 + Math.cos(a / 16 * 6.283) * (r - r * 0.12)), Math.round(cy - 0.5 + Math.sin(a / 16 * 6.283) * (r - r * 0.12)), a_osc(anillo, 0.7));
  const q = Math.max(1, Math.round(r * 0.45));
  if (r < 3) { R.pset(cx, cy, bl); return; }
  if (tipo === 'fbi') { R.rect(cx - q + 1, cy - q + 1, cx + q - 1, cy, bl); R.poligono([[cx - q + 1, cy], [cx + q, cy], [cx + 0.5, cy + q + 0.5]], bl); R.rect(cx - q + 1, cy - 1, cx + q - 1, cy - 1, rojo); }
  else if (tipo === 'nasa') { for (let a = 0; a < 40; a++) R.pset(Math.round(cx + Math.cos(a / 40 * 6.283) * q * 1.2), Math.round(cy + Math.sin(a / 40 * 6.283) * q * 0.5), bl); R.linea(cx - q, cy + q * 0.6, cx, cy - q * 0.3, rojo); R.linea(cx, cy - q * 0.3, cx + q, cy + q * 0.6, rojo); R.pset(cx - q + 1, cy - q + 1, bl); R.pset(cx + q - 2, cy - q + 2, bl); }
  else if (tipo === 'cia') { R.linea(cx, cy - q - 1, cx, cy + q + 1, bl); R.linea(cx - q - 1, cy, cx + q + 1, cy, bl); R.linea(cx - q + 1, cy - q + 1, cx + q - 1, cy + q - 1, a_osc(bl, 0.75)); R.linea(cx + q - 1, cy - q + 1, cx - q + 1, cy + q - 1, a_osc(bl, 0.75)); R.pset(cx, cy, rojo); }
  else if (r >= 8) {   // el águila esquemática: dos alas en arco, la cabeza, el escudito y las garras
    const c = tipo === 'fuerzas' ? anillo : bl, cs = a_osc(c, 0.78), w = r * 0.62;
    for (const d of [-1, 1]) { R.poligono([[cx + 0.5, cy - w * 0.15], [cx + d * w, cy - w * 0.75], [cx + d * w * 1.05, cy - w * 0.35], [cx + d * w * 0.8, cy + w * 0.1], [cx + d * w * 0.3, cy + w * 0.2]], c); for (let k = 1; k < 4; k++) R.linea(cx + d * w * (0.3 + k * 0.18), cy - w * (0.1 + k * 0.15), cx + d * w * (0.3 + k * 0.18), cy + w * (0.2 - k * 0.05), cs); }
    R.disco(cx + 0.5, cy - w * 0.55, Math.max(1.2, r * 0.13), c); R.pset(cx + 1, Math.round(cy - w * 0.55), anillo);
    const sw = Math.max(1, Math.round(r * 0.16)); R.rect(cx - sw, Math.round(cy - w * 0.2), cx + sw, Math.round(cy + w * 0.35), rojo); R.rect(cx - sw, Math.round(cy - w * 0.2), cx + sw, Math.round(cy - w * 0.05), hex('#3a5ab0'));
    for (let k = -1; k <= 1; k++) R.pset(cx + k * 2, Math.round(cy + w * 0.55), c);
    for (let a = 0; a < 9; a++) { const an = -2.6 + a * 0.65 / 1; R.pset(Math.round(cx + Math.cos(an) * r * 0.68), Math.round(cy + Math.sin(an) * r * 0.68 - r * 0.05), a_mez(fondo, bl, 0.8)); }
  }
  else { const c = tipo === 'fuerzas' ? anillo : bl; R.linea(cx - q - 1, cy - q + 1, cx, cy + 1, c); R.linea(cx, cy + 1, cx + q + 1, cy - q + 1, c); R.linea(cx - q, cy - q + 2, cx, cy + 2, a_osc(c, 0.8)); R.linea(cx, cy + 2, cx + q, cy - q + 2, a_osc(c, 0.8)); R.rect(cx, cy - 1, cx, cy + q, c); R.pset(cx, cy - 2, c); if (tipo === 'pentagono' && r >= 8) { R.rect(cx - 1, cy + 1, cx + 1, cy + q - 1, rojo); R.rect(cx - 1, cy + 1, cx + 1, cy + 1, hex('#3a5ab0')); } }
}

// el frente de una caja de archivo en la estantería: tapa con su reborde, cartón corrugado, asa troquelada, etiqueta
// con renglones (sin letras) y, a veces, cinta roja o una pegatina de color; sombra en la balda
function a_cajaFrente(R, x0, y0, x1, y1, base, k) {
  const L = a_mez(base, hex('#fff6e0'), 0.28), S = a_osc(base, 0.74), D = a_osc(base, 0.5), cx = (x0 + x1) >> 1;
  R.rect(x0, y0 + 1, x1, y1, base);
  for (let x = x0 + 1; x < x1; x++) if ((x + k) % 3 === 0) R.rect(x, y0 + 4, x, y1 - 1, a_osc(base, 0.94));
  R.rect(x0 - 1, y0, x1 + 1, y0, L); R.rect(x0 - 1, y0 + 1, x1 + 1, y0 + 2, a_mez(base, L, 0.4)); R.rect(x0, y0 + 3, x1, y0 + 3, S);
  R.rect(x0, y0 + 3, x0, y1, a_mez(base, L, 0.5)); R.rect(x1, y0 + 3, x1, y1, S); R.rect(x0, y1, x1, y1, S);
  if (y1 - y0 >= 9) {
    R.rect(cx - 2, y0 + 5, cx + 1, y0 + 5, D);
    const ly = y0 + 7, w = Math.min(4, (x1 - x0) >> 2);
    R.rect(cx - w, ly, cx + w, ly + 3, C.papel); R.rect(cx - w, ly + 4, cx + w, ly + 4, C.papelS);
    R.rect(cx - w + 1, ly + 1, cx + w - 2, ly + 1, hex('#8a8a90')); R.rect(cx - w + 1, ly + 2, cx + w - 1 - (k & 1), ly + 2, hex('#a4a4aa'));
  }
  if (h(k, 3) < 0.22) R.rect(x0 + 2, y0 + 1, x0 + 3, y1, hex('#b03a30'));
  else if (h(k, 4) < 0.3) { const pc = [hex('#3a6ab8'), hex('#d8b030'), hex('#4a9a5a'), hex('#c84a8a')][(k * 7) % 4]; R.rect(x1 - 3, y1 - 3, x1 - 2, y1 - 2, pc); }
  if (h(k, 5) < 0.2) R.pset(x0 + 1, y1 - 1, D);
}

// una estantería metálica de frente, de x0 a x1, con cinco baldas desde yT hasta yB y su carga variada: cajas (de cuatro
// tonos de cartón y alguna blanca), archivadores de anillas, fardos de papel atados y algún hueco
function a_estanteria(R, x0, x1, yT, yB, sem) {
  const n = 5, alto = (yB - yT) / n, TONOS = [C.carton, hex('#c8a878'), hex('#a8885c'), hex('#d4cab0'), hex('#b4966a'), C.cartonL];
  for (let y = yT; y <= yB; y++) for (let x = x0; x <= x1; x++) { const f = ((y - yT) % alto) / alto; R.pset(x, y, a_mez(hex('#2c2f34'), hex('#45494f'), f * 0.8 + h(x >> 1, y, sem) * 0.2)); }
  for (let lv = 0; lv < n; lv++) {
    const yb = Math.round(yT + (lv + 1) * alto) - 1, ya = Math.round(yT + lv * alto) + 2;
    let x = x0 + 3, k = sem * 97 + lv * 13;
    while (x < x1 - 4) {
      const r = h(k, lv, sem), w = 11 + Math.floor(h(k, 2, sem) * 6), resta = x1 - 3 - x;
      if (r < 0.08) { x += 4 + Math.floor(h(k, 6) * 4); k++; continue; }
      if (r < 0.2) {   // archivadores de anillas
        const nb = Math.min(Math.floor(resta / 4), 2 + Math.floor(h(k, 7) * 3)), cols = [hex('#2a3a6a'), hex('#6a2a2e'), hex('#2e4a34'), hex('#1e1e24'), hex('#5a5a62')];
        for (let b = 0; b < nb; b++) { const c = cols[(k + b) % 5], bx = x + b * 4, bt = ya + 2 + ((k + b) & 1); R.rect(bx, bt, bx + 3, yb, c); R.rect(bx, bt, bx, yb, a_mez(c, hex('#ffffff'), 0.25)); R.rect(bx + 3, bt, bx + 3, yb, a_osc(c, 0.6)); R.rect(bx + 1, bt + 3, bx + 2, bt + 5, C.papel); R.pset(bx + 1, yb - 3, a_osc(c, 0.5)); R.pset(bx + 2, yb - 3, a_osc(c, 0.5)); }
        x += nb * 4 + 1; k++; continue;
      }
      if (r < 0.28 && resta > 12) {   // un fardo de papeles atado con cordel
        const hh = 4 + Math.floor(h(k, 8) * 4);
        for (let j = 0; j < hh; j++) { const off = Math.round((h(k, j) - 0.5) * 2); R.rect(x + off, yb - j, x + 11 + off, yb - j, j % 2 ? C.papel : C.papelS); }
        R.rect(x + 5, yb - hh + 1, x + 5, yb, hex('#8a6a3a')); x += 14; k++; continue;
      }
      if (resta < 10) break;
      const ww = Math.min(w, resta), hh = Math.min(Math.round(alto) - 6, 10 + Math.floor(h(k, 9, sem) * 4));
      a_cajaFrente(R, x, yb - hh, x + ww - 1, yb, TONOS[Math.floor(h(k, 10, sem) * TONOS.length)], k);
      // a veces otra caja más pequeña encima (de canto, con la tapa torcida)
      if (h(k, 11, sem) < 0.12 && yb - hh - ya > 7) a_cajaFrente(R, x + 2, ya + 1, x + ww - 3, yb - hh - 2, TONOS[(k + 2) % TONOS.length], k + 50);
      x += ww + 1 + (h(k, 12) < 0.3 ? 1 : 0); k++;
    }
  }
  for (let lv = 0; lv <= n; lv++) {   // las baldas con su canto claro y la sombra de debajo
    const y = Math.round(yT + lv * alto);
    R.rect(x0, y - 1, x1, y, hex('#8c929a')); R.rect(x0, y - 1, x1, y - 1, hex('#b6bcc4')); R.rect(x0, y + 1, x1, y + 1, hex('#202226'));
  }
  for (const px of [x0, x1 - 2]) {   // los montantes perforados
    R.rect(px, yT - 2, px + 2, yB + 3, hex('#7a8088')); R.rect(px, yT - 2, px, yB + 3, hex('#a8aeb6')); R.rect(px + 2, yT - 2, px + 2, yB + 3, hex('#4a5058'));
    for (let y = yT; y < yB; y += 3) R.pset(px + 1, y, hex('#2a2e34'));
  }
}

// un archivador metálico verde de cuatro cajones (x0–x1, de yT al suelo yB) con tiradores, portaetiquetas y rozaduras
function a_archivador(R, x0, x1, yT, yB, k) {
  R.rect(x0, yT, x1, yB, C.metalV); R.rect(x0, yT, x1, yT + 1, C.metalVL); R.rect(x1 - 1, yT, x1, yB, C.metalVS);
  const ch = (yB - yT - 3) / 4;
  for (let d = 0; d < 4; d++) {
    const y = Math.round(yT + 2 + d * ch), cx = (x0 + x1) >> 1;
    R.rect(x0 + 1, y, x1 - 2, y, C.metalVL); R.rect(x0 + 1, Math.round(y + ch) - 1, x1 - 2, Math.round(y + ch) - 1, C.metalVS);
    R.rect(cx - 3, y + 3, cx + 3, y + 5, hex('#c8ccc4')); R.rect(cx - 2, y + 4, cx + 2, y + 4, C.papel);
    R.rect(cx - 4, y + 8, cx + 4, y + 9, hex('#b8bcc0')); R.rect(cx - 4, y + 9, cx + 4, y + 9, hex('#6a6e72'));
    if (h(k, d) < 0.5) R.pset(x0 + 3 + Math.floor(h(k, d + 9) * (x1 - x0 - 6)), y + 6, a_osc(C.metalV, 0.8));
  }
  R.rect(x0, yB - 1, x1, yB, C.metalVS);
}

// la moqueta gastada: losetas de tweed de dos tonos (en perspectiva, alternando un poco el tono como las losetas de
// verdad), las juntas que se alejan hacia el fondo, un camino más claro hacia el pasillo, manchas, más sombra en las
// esquinas de delante, la tapa de un registro del suelo y una canaleta de cables que cruza hacia la pared
function a_moqueta(R, y0, y1, cx) {
  for (let y = y0; y <= y1; y++) {
    const fy = Math.floor(Math.log(1 + (y - y0) / 6) * 3.2), juntaY = Math.floor(Math.log(1 + (y + 1 - y0) / 6) * 3.2) !== fy;
    for (let x = 0; x < 320; x++) {
      const n = h(x, y, 3), camino = Math.max(0, 1 - Math.abs(x - cx) / (18 + (y - y0) * 1.1)) * 0.35;
      const u = (x - cx) / (y - y0 + 14), fx = Math.floor(u * 4 + 100);
      let c = n < 0.16 ? C.moquetaS : n > 0.9 ? hex('#5e6370') : C.moqueta;
      if ((fx + fy) % 2 === 0 && n >= 0.16) c = a_mez(c, hex('#555a68'), 0.5);
      if (camino > 0 && h(x, y, 5) < camino) c = hex('#646976');
      if (Math.abs(u * 4 - Math.round(u * 4)) < 0.05 || juntaY) c = a_osc(c, 0.82);
      const esq = Math.max(0, (y - y0) / (y1 - y0) - 0.35) * Math.min(1, Math.abs(x - cx) / 160) * 1.4;
      if (esq > 0 && a_BAYER[(y & 3) * 4 + (x & 3)] < esq) c = a_osc(c, 0.84);
      R.pset(x, y, c);
    }
  }
  for (const [mx, my, rx] of [[78, 152, 6], [208, 170, 8], [282, 148, 5]]) for (let y = my - 2; y <= my + 2; y++) for (let x = mx - rx; x <= mx + rx; x++) { const d = ((x - mx) / rx) ** 2 + ((y - my) / 2.4) ** 2; if (d < 1 && h(x, y, 75) < 0.7) R.pset(x, y, a_osc(R.pget(x, y), 0.86)); }
  // la tapa del registro del suelo (metálica, con su ranura) y la canaleta de cables
  R.rect(176, 150, 186, 153, hex('#6a6e76')); R.rect(176, 150, 186, 150, hex('#9aa0a8')); R.rect(178, 152, 184, 152, hex('#2a2e34'));
  for (let x = 186; x < 300; x++) { const y = Math.round(152 + (x - 186) * 0.08); R.pset(x, y, hex('#7a7e86')); R.pset(x, y + 1, hex('#3a3e46')); }
}
// una pared de bloques de hormigón pintados (de x0 a x1, de y0 a y1); f aclara u oscurece el tono
function a_bloques(R, x0, y0, x1, y1, f = 1, base = hex('#a6aea2')) {
  const b = a_osc(base, f), j = a_osc(base, f * 0.86), l = a_osc(base, f * 1.05);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const fila = Math.floor(y / 8), xx = x + (fila & 1) * 8;
    R.pset(x, y, y % 8 === 0 || xx % 16 === 0 ? j : y % 8 === 1 ? l : h(x, y, 7) < 0.08 ? a_osc(b, 0.95) : b);
  }
}

// LA WEB del archivo, en una pantalla (x0–x1, y0–y1): cabecera azul oscura con su escudo, recuadros que se van llenando
// (u 0–1) con fotos (cielo y una luz), vídeos (fondo oscuro y el triángulo de reproducir) y documentos (renglones grises
// y una franja negra); el último que entra parpadea; sin texto
function a_web(R, x0, y0, x1, y1, t, u = 1) {
  R.rect(x0, y0, x1, y1, hex('#e8ecf2'));
  const cab = Math.max(3, Math.round((y1 - y0) * 0.16));
  R.rect(x0, y0, x1, y0 + cab, hex('#16244a')); R.rect(x0, y0 + cab, x1, y0 + cab, hex('#c8a040'));
  R.disco(x0 + 2 + cab / 2, y0 + cab / 2 + 0.5, Math.max(1, cab / 2 - 1), hex('#e0b040'));
  for (let x = x0 + cab + 4; x < x0 + cab + 4 + (x1 - x0) * 0.35; x += 2) R.pset(x, y0 + (cab >> 1), hex('#8a9ac8'));
  const cols = x1 - x0 > 30 ? 3 : 3, filas = y1 - y0 > 30 ? 3 : 2, gx = 2, top = y0 + cab + 2, cw = (x1 - x0 - gx * (cols + 1)) / cols, chh = (y1 - top - gx * filas) / filas;
  const n = cols * filas, llenos = Math.floor(u * n + 1e-6);
  for (let i = 0; i < n; i++) {
    const c = i % cols, f = Math.floor(i / cols), ax = Math.round(x0 + gx + c * (cw + gx)), ay = Math.round(top + f * (chh + gx)), bx = Math.round(ax + cw - 1), by = Math.round(ay + chh - 1);
    if (i >= llenos) { R.rect(ax, ay, bx, by, hex('#d4d8e0')); if (i === llenos && Math.floor(t * 4) % 2) R.rect(ax + 1, ay + 1, bx - 1, by - 1, hex('#c4c8d2')); continue; }
    const tipo = (i * 5 + 1) % 3;
    if (tipo === 0) { R.rect(ax, ay, bx, by, hex('#2a3a6a')); R.rect(ax, Math.round((ay + by) / 2) + 1, bx, by, hex('#5a4a3a')); R.pset(Math.round(ax + (bx - ax) * 0.6), ay + 1 + (i & 1), C.orbeL); if (bx - ax > 8) R.pset(Math.round(ax + (bx - ax) * 0.6) + 1, ay + 1 + (i & 1), C.orbe); }
    else if (tipo === 1) { R.rect(ax, ay, bx, by, hex('#1a1c22')); const mx = (ax + bx) >> 1, my = (ay + by) >> 1, s = Math.max(1, Math.min(3, (by - ay) >> 2)); R.poligono([[mx - s + 0.5, my - s], [mx - s + 0.5, my + s + 1], [mx + s + 1, my + 0.5]], hex('#e8e8ee')); }
    else { R.rect(ax, ay, bx, by, hex('#fafaf6')); for (let y = ay + 1; y < by; y += 2) R.rect(ax + 1, y, bx - 1 - ((y * 3) % 3), y, (y >> 1) % 3 === 1 ? C.tachon : hex('#9a9aa2')); }
    if (i === llenos - 1 && u < 1 && Math.floor(t * 6) % 2) { R.rect(ax, ay, bx, ay, hex('#4ac8c8')); R.rect(ax, by, bx, by, hex('#4ac8c8')); }
  }
  R.rect(x1 - 1, top, x1, y1, hex('#c4c8d2')); R.rect(x1 - 1, top + Math.round((Math.sin(t * 0.7) * 0.5 + 0.5) * (y1 - top - 4)), x1, top + Math.round((Math.sin(t * 0.7) * 0.5 + 0.5) * (y1 - top - 4)) + 3, hex('#8a90a0'));
}

// un flexo de oficina (base en bx, by; codo en ex, ey; la pantalla con la boca en hx, hy, mirando abajo a la derecha)
function a_flexo(R, bx, by, ex, ey, hx, hy, s = 1) {
  const m = hex('#2a2c32'), ml = hex('#5a5e68'), g = Math.max(1, Math.round(s));
  R.rect(bx - 6 * s, by - 2 * s, bx + 6 * s, by, m); R.rect(bx - 6 * s, by - 2 * s, bx + 6 * s, by - 2 * s, ml); R.rect(bx - 5 * s, by + 1, bx + 5 * s, by + 1, hex('#14161a'));
  for (let k = 0; k < g + 1; k++) { R.linea(bx + k - 1, by - 2 * s, ex + k - 1, ey, k ? m : ml); R.linea(ex + k - 1, ey, hx - 4 * s + k, hy - 5 * s, k ? m : ml); }
  R.disco(ex, ey, 1.5 * s, ml); R.pset(ex, ey, hex('#8a8e98'));
  R.poligono([[hx - 7 * s, hy - 4 * s], [hx - 2 * s, hy - 9 * s], [hx + 7 * s, hy], [hx + 2 * s, hy + 5 * s]], hex('#1e4a3a'));
  R.linea(hx - 7 * s, hy - 4 * s, hx - 2 * s, hy - 9 * s, hex('#3e7a5e')); R.linea(hx - 2 * s, hy - 9 * s, hx + 6 * s, hy - 1 * s, hex('#3e7a5e'));
}

// la boca encendida del flexo (emisiva: va después del pase de luz)
function a_flexoLuz(R, hx, hy, s = 1) { R.linea(hx - 6 * s, hy - 3 * s + 1, hx + 1 * s, hy + 4 * s, hex('#fff2c0')); R.linea(hx - 5 * s, hy - 3 * s + 1, hx + 1 * s, hy + 3 * s, hex('#ffe08a')); }

// un monitor de oficina (marco x0–x1, y0–y1) con su pie hasta el tablero (yb) y el piloto de encendido
function a_monitor(R, x0, y0, x1, y1, yb) {
  const cx = (x0 + x1) >> 1;
  R.rect(cx - 2, y1, cx + 2, yb - 2, hex('#2a2c30')); R.rect(cx - 8, yb - 2, cx + 8, yb, hex('#34363c')); R.rect(cx - 8, yb - 2, cx + 8, yb - 2, hex('#5a5e66'));
  R.rect(x0, y0, x1, y1, hex('#1e2024')); R.rect(x0, y0, x1, y0, hex('#4a4e56')); R.rect(x0, y0, x0, y1, hex('#3a3e46')); R.rect(x0 + 1, y1 - 1, x1 - 1, y1, hex('#141518'));
}

// una taza de café (x el centro, y la base) con su asa
function a_taza(R, x, y, s = 1) {
  R.rect(x - 2 * s, y - 5 * s, x + 2 * s, y, hex('#e8e4dc')); R.rect(x + 2 * s - (s > 1 ? 1 : 0), y - 5 * s, x + 2 * s, y, hex('#b8b4aa')); R.rect(x - 2 * s, y - 5 * s, x + 2 * s, y - 5 * s, hex('#3a2418'));
  R.rect(x + 3 * s, y - 4 * s, x + 4 * s, y - 4 * s, hex('#d8d4cc')); R.rect(x + 4 * s, y - 4 * s, x + 4 * s, y - 2 * s, hex('#d8d4cc')); R.rect(x + 3 * s, y - 2 * s, x + 4 * s, y - 2 * s, hex('#d8d4cc'));
  R.rect(x - 1 * s, y - 3 * s, x, y - 2 * s, hex('#2a5aa0'));
}

const a_SALA = {
  general: { suelo: 164, detras: 136, libre: [24, 296], caja: [160, 133], escCaja: 1.6, flexo: [126, 116], pantalla: [188, 107, 212, 122], mesa: [96, 128, 224, 146], puerta: [155, 96, 165, 114], ventanuco: [158, 99, 162, 103], pasillo: [132, 30, 188, 139], reloj: [100, 37] },
  cerca: { suelo: 160, libre: [200, 270], caja: [160, 122], escCaja: 3.6, flexo: [62, 74], pantalla: [214, 62, 262, 98], mesa: [0, 100, 320, 150], canto: 150, atom: [214, 160], taza: [266, 140] },
};

function a_sala(R, t, o, cam) {
  const G = a_SALA[cam], apagada = o.luz === 'apagada', m = a_mem(R);
  const r = { encuadre: 'sala', camara: cam, ...G, luz: apagada ? 'apagada' : 'encendida' };
  const clave = 'sala-' + cam;
  a_fijo(R, clave, () => (cam === 'general' ? a_salaGen(R, m) : a_salaCerca(R)));
  // lo que se mueve (antes de la luz: también lo ilumina)
  a_salaVida(R, t, o, cam, G, apagada);
  a_objetosMesa(R, t, o, cam, G);
  if (cam === 'cerca') p_cantoHoja(R, t);
  // el orbe y su luz
  const orb = a_orbePos(t, o, cam, G);
  let mapa = null;
  if (apagada) {
    const km = 'mapa-' + cam;
    if (!m[km]) m[km] = cam === 'general'
      ? a_mapa([0.2, 0.24, 0.42], [{ t: 'e', x: 146, y: 124, rx: 22, ry: 15, k: 0.45, c: [0.75, 0.65, 0.48] },{ t: 'e', x: 160, y: 92, rx: 20, ry: 16, k: 0.55, c: [0.15, 0.55, 0.3] }, { t: 'e', x: 160, y: 128, rx: 26, ry: 12, k: 0.45, c: [0.5, 0.5, 0.4] }, { t: 'e', x: 240, y: 20, rx: 30, ry: 16, k: 0.25, c: [0.3, 0.3, 0.45] },{ t: 'e', x: 134, y: 134, rx: 34, ry: 12, k: 1.0, c: [1.05, 0.9, 0.62] }, { t: 'c', x: 126, y: 114, a: 0.35, ab: 0.75, l: 34, k: 0.8, c: [0.9, 0.8, 0.55] },
        { t: 'e', x: 200, y: 116, rx: 34, ry: 26, k: 0.75, c: [0.35, 0.55, 0.7] }, { t: 'e', x: 160, y: 104, rx: 22, ry: 26, k: 0.55, c: [0.45, 0.6, 0.5] }, { t: 'e', x: 160, y: 124, rx: 14, ry: 16, k: 0.4, c: [0.5, 0.55, 0.5] }])
      : a_mapa([0.19, 0.23, 0.41], [{ t: 'e', x: 113, y: 42, rx: 18, ry: 14, k: 0.35, c: [0.3, 0.35, 0.5] },{ t: 'e', x: 84, y: 134, rx: 62, ry: 22, k: 1.0, c: [1.05, 0.9, 0.62] }, { t: 'c', x: 62, y: 74, a: 0.42, ab: 0.62, l: 80, k: 0.75, c: [0.95, 0.85, 0.6] },
        { t: 'e', x: 238, y: 82, rx: 62, ry: 46, k: 0.8, c: [0.35, 0.55, 0.72] }]);
    mapa = m[km];
  }
  if (mapa || orb) a_pase(R, mapa ? [0, 0, 319, 179] : [orb.x - orb.r, orb.y - orb.r, orb.x + orb.r, orb.y + orb.r], mapa, orb);
  a_salaEmisivos(R, t, o, cam, G, apagada, orb);
  // la foto para archivoDelante (lo que pinten encima los actores se ilumina igual)
  const reg = mapa ? [0, 0, 319, 179] : orb ? [Math.round(orb.x - orb.r), Math.round(orb.y - orb.r), Math.round(orb.x + orb.r), Math.round(orb.y + orb.r)] : null;
  m.ult = { cam, mapa, orb, reg, foto: reg ? a_foto(R, reg) : null };
  if (orb) r.orbe = [Math.round(orb.x), Math.round(orb.y)];
  return r;
}
// dónde está el orbe y cuánto alumbra (null si o.orbe es 0); mientras está dentro de la caja, el frente de la caja
// queda en sombra (occ)
function a_orbePos(t, o, cam, G) {
  const u = Math.max(0, Math.min(1, o.orbe ?? 0)); if (u <= 0) return null;
  const s = G.escCaja, [cx, cy] = G.caja, top = cy - 10 * s, x = cx + Math.sin(t * 1.3) * 0.8 * s * 0.5, y = top - 2 * s + 6 * s * 0.5 - u * (cam === 'cerca' ? 34 : 16) + Math.sin(t * 1.9) * (0.5 + s * 0.15);
  const rr = (cam === 'cerca' ? 46 + 104 * u : 22 + 52 * u), k = 0.3 + 0.7 * Math.min(1, u * 1.6);
  return { x, y, u, r: rr, r2: rr * rr, k, occ: y > top - 2 ? [cx - 8 * s, top + 1, cx + 8 * s, cy, 0.35] : null };
}

// el fondo fijo de la sala, cámara general (con la luz encendida; la oscuridad la pone el pase de luz)
function a_salaGen(R, m) {
  // techo de placas acústicas (tranquilo: la barra del año y la zona de Atom están aquí)
  for (let y = 0; y < 27; y++) for (let x = 0; x < 320; x++) {
    const fila = y < 8 ? 0 : y < 16 ? 1 : y < 22 ? 2 : 3, paso = [40, 34, 30, 26][fila], xx = Math.round((x - 160) * (1 - y / 120));
    const junta = y === 8 || y === 16 || y === 22 || ((xx % paso) + paso) % paso === 0;
    R.pset(x, y, junta ? hex('#9a9e96') : h(x, y, 1) < 0.1 ? hex('#aeb2aa') : a_mez(hex('#b4b8b0'), hex('#c0c4bc'), y / 27));
  }
  // los rociadores del techo (cabezas de latón), el detector de humo y la rejilla de retorno del aire (fuera de la barra
  // del año y de la zona de Atom)
  for (const sx of [64, 108, 150, 200, 244]) { R.pset(sx, 17, hex('#8a8e88')); R.rect(sx - 1, 18, sx + 1, 18, hex('#c8a040')); R.pset(sx, 19, hex('#8a6a20')); }
  R.disco(244, 11, 3, hex('#d8dcd6')); R.disco(244, 11, 2, hex('#eef0ec')); R.pset(243, 10, hex('#ffffff')); R.rect(241, 14, 247, 14, hex('#9a9e96'));
  R.rect(196, 6, 216, 13, hex('#c4c8c0')); for (let y = 7; y < 13; y += 2) R.rect(197, y, 215, y, hex('#8a8e88')); R.rect(196, 13, 216, 13, hex('#7a7e78')); R.rect(196, 6, 216, 6, hex('#e0e4dc'));
  // una placa del techo manchada de humedad y otra mal encajada
  for (let a = 0; a < 6.28; a += 0.2) for (let r = 0; r < 4; r++) { const px = Math.round(226 + Math.cos(a) * (2 + r)), py = Math.round(19 + Math.sin(a) * (1 + r * 0.4)); if (h(px, py, 74) < 0.3 + r * 0.1) R.pset(px, py, hex('#b8a88a')); }
  R.rect(174, 16, 190, 16, hex('#7e8278')); R.rect(174, 17, 190, 17, hex('#d0d4cc'));
  // las pantallas de los fluorescentes (los tubos se pintan aparte: se encienden y parpadean)
  for (const [a, b] of [[52, 112], [196, 256]]) { R.rect(a - 2, 21, b + 2, 26, hex('#c8ccc6')); R.rect(a - 2, 26, b + 2, 26, hex('#8a8e88')); R.rect(a, 22, b, 25, hex('#9aa4a2')); for (let x = a; x <= b; x += 5) R.rect(x, 22, x, 25, hex('#b8beba')); }
  // la viga con la tubería de los rociadores
  R.rect(0, 27, 319, 30, hex('#8c9088')); R.rect(0, 27, 319, 27, hex('#a4a8a0')); R.rect(0, 30, 319, 30, hex('#5e625c'));
  R.rect(0, 28, 319, 28, hex('#c0b8a4')); for (let x = 18; x < 320; x += 42) { R.rect(x, 29, x, 31, hex('#b89a3a')); R.pset(x, 32, hex('#d8b84a')); R.rect(x + 20, 27, x + 20, 29, hex('#6a6e68')); }
  // la pared de bloques (franja de arriba y huecos entre estanterías)
  a_bloques(R, 0, 31, 319, 140);
  // el reloj de pared (las agujas se mueven aparte) y la rejilla del aire
  R.disco(100, 37, 6, hex('#2a2c30')); R.disco(100, 37, 5, hex('#f4f2ea')); for (let k = 0; k < 12; k++) R.pset(Math.round(100 - 0.5 + Math.cos(k / 12 * 6.283) * 4), Math.round(37 - 0.5 + Math.sin(k / 12 * 6.283) * 4), hex('#6a6a70'));
  R.rect(222, 33, 238, 40, hex('#7a7e78')); for (let y = 34; y < 40; y += 2) R.rect(223, y, 237, y, hex('#3a3e3a')); R.rect(222, 33, 238, 33, hex('#a8aca6'));
  // las estanterías del frente
  a_estanteria(R, 4, 66, 44, 139, 1); a_estanteria(R, 72, 131, 44, 139, 2); a_estanteria(R, 189, 250, 44, 139, 3); a_estanteria(R, 256, 316, 44, 139, 4);
  // EL PASILLO que se aleja (x 132–188): techo, suelo, estanterías en perspectiva y la puerta del fondo
  const P = a_SALA.general.pasillo;
  R.poligono([[132, 31], [189, 31], [170, 66], [150, 66]], hex('#8e9290'));
  for (let y = 33; y < 66; y += 6) R.linea(132 + (y - 31) * 0.53, y, 189 - (y - 31) * 0.54, y, hex('#7e827e'));
  R.rect(156, 46, 164, 47, hex('#b8beba'));   // el tubo del pasillo
  a_bloques(R, 150, 66, 170, 114, 0.82);
  R.poligono([[132, 140], [189, 140], [170, 114], [150, 114]], hex('#454956'));
  for (let y = 115; y < 140; y++) for (let x = 132; x < 189; x++) if (h(x, y, 9) < 0.14) R.pset(x, y, hex('#3a3e4a'));
  for (const lado of [-1, 1]) {   // las estanterías del pasillo, columna a columna, cada vez más lejos y más apagadas
    for (let x = 0; x < 19; x++) {
      const u = x / 18, X = lado < 0 ? 132 + x : 188 - x, top = Math.round(44 + u * 26), bot = Math.round(139 - u * 25), niebla = u * 0.45;
      const caja = Math.floor(Math.pow(u, 0.7) * 6 + (lado > 0 ? 0.5 : 0));
      for (let y = top; y <= bot; y++) {
        const lv = (y - top) / ((bot - top) / 5), f = lv - Math.floor(lv);
        let c = f < 0.08 ? hex('#9aa0a8') : f < 0.2 ? hex('#30333a') : [C.carton, hex('#c8a878'), hex('#a8885c'), hex('#d4cab0')][(caja + Math.floor(lv) * 3) % 4];
        if (f >= 0.2 && ((x + 1) % Math.max(2, 6 - caja) === 0)) c = a_osc(c, 0.7);
        if (f > 0.45 && f < 0.6 && ((x + caja) & 3) === 1) c = C.papel;
        R.pset(X, y, a_mez(c, hex('#6a6e74'), niebla));
      }
    }
  }
  // la puerta del fondo con su ventanuco (la luz del ventanuco y el piloto de salida se pintan después) y el extintor
  R.rect(154, 95, 166, 114, hex('#5a6a7a')); R.rect(155, 96, 165, 114, hex('#7a8a9a')); R.rect(155, 96, 155, 114, hex('#9aaaba')); R.rect(163, 105, 164, 106, hex('#c8ccd0'));
  R.rect(157, 98, 163, 104, hex('#3a4048'));
  R.rect(128, 98, 131, 112, C.rojo ?? hex('#c83a2e')); R.rect(128, 98, 128, 112, hex('#e8705e')); R.rect(129, 96, 130, 97, hex('#2a2a2e')); R.linea(131, 98, 132, 104, hex('#1a1a1e')); R.rect(128, 103, 131, 104, hex('#e8e4dc'));
  // la moqueta
  a_moqueta(R, 140, 179, 160);
  // la sombra de la mesa en el suelo y la mesa con lo fijo de encima (con su máscara, para archivoDelante)
  for (let y = 147; y <= 163; y++) for (let x = 90; x <= 230; x++) { const dx = (x - 160) / 72, dy = (y - 156) / 8; if (dx * dx + dy * dy < 1 && (x + y) % 2 === 0) R.pset(x, y, C.moquetaS); }
  m.mascara = new Uint8Array(320 * 180);
  a_mesaGen(R, m.mascara);
  // los archivadores verdes del primer término, el carrito con cajas, la escalera, la papelera
  a_archivador(R, -4, 22, 92, 171, 1); a_archivador(R, 298, 324, 96, 171, 2);
  for (let y = 171; y <= 174; y++) for (let x = -2; x <= 326; x++) if ((x < 26 || x > 294) && (x + y) % 2 === 0) R.pset(x, y, C.moquetaS);
  // el carrito
  R.rect(28, 168, 64, 171, hex('#1e1e22')); R.rect(30, 160, 62, 162, hex('#6a7078')); R.rect(30, 160, 62, 160, hex('#9aa0a8')); R.rect(30, 162, 62, 162, hex('#3a3e44'));
  R.rect(30, 140, 31, 167, hex('#5a6068')); R.rect(30, 140, 33, 141, hex('#8a9098')); R.rect(61, 150, 62, 167, hex('#5a6068'));
  for (const wx of [33, 59]) { R.disco(wx, 170, 2, hex('#141416')); R.pset(wx, 170, hex('#6a6a70')); }
  a_cajaFrente(R, 34, 147, 48, 159, C.carton, 31); a_cajaFrente(R, 49, 149, 61, 159, hex('#d4cab0'), 32); a_cajaFrente(R, 37, 136, 50, 146, hex('#b4966a'), 33);
  // la escalera de mano apoyada en la estantería derecha
  for (let k = 0; k < 2; k++) { const dx = k * 9; R.linea(262 + dx, 168, 270 + dx, 62, hex('#b8bcc4')); R.linea(263 + dx, 168, 271 + dx, 62, hex('#7a7e86')); }
  for (let y = 70; y < 166; y += 10) { const f = (168 - y) / 106 * 8; R.rect(Math.round(263 + f), y, Math.round(271 + f), y, hex('#9aa0a8')); R.rect(Math.round(263 + f), y + 1, Math.round(271 + f), y + 1, hex('#5a5e66')); }
  R.rect(259, 168, 276, 169, C.moquetaS);
  // la papelera con papeles arrugados
  R.poligono([[236, 152], [248, 152], [246, 166], [238, 166]], hex('#3a3e46')); R.rect(236, 152, 248, 152, hex('#6a6e78')); R.disco(240, 151, 2, C.papel); R.disco(244, 150, 2, C.papelS); R.pset(243, 149, C.papel);
  R.rect(236, 167, 249, 167, C.moquetaS);
}
// la mesa de trabajo de la cámara general: tablero de madera con vetas, faldón con cajón y tirador, patas metálicas; y lo
// fijo de encima: el flexo, el monitor, el teclado, la taza, una pila de carpetas y una carpeta abierta tachada
function a_mesaGen(R, mask) {
  const M = (x0, y0, x1, y1) => { for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) mask[y * 320 + x] = 1; };
  // las patas (antes del tablero)
  for (const lx of [98, 220]) { R.rect(lx, 146, lx + 2, 160, hex('#3a3e44')); R.rect(lx, 146, lx, 160, hex('#7a8088')); R.rect(lx - 1, 160, lx + 3, 161, hex('#1a1c20')); M(lx - 1, 146, lx + 3, 161); }
  for (let y = 128; y <= 138; y++) {
    const a = Math.round(100 - (y - 128) * 0.4), b = Math.round(220 + (y - 128) * 0.4);
    for (let x = a; x <= b; x++) { const v = h(x >> 3, y, 2) * 0.5 + h(x >> 1, y, 4) * 0.2 + Math.sin(x * 0.11 + y * 0.7) * 0.15; R.pset(x, y, v > 0.55 ? hex('#a87448') : v < 0.12 ? hex('#7e5432') : hex('#94643c')); }
    M(a, y, b, y);
  }
  R.rect(100, 128, 220, 128, hex('#b88450')); R.rect(96, 138, 224, 138, hex('#c8945c'));
  R.rect(96, 139, 224, 146, hex('#6e4a2c')); R.rect(96, 146, 224, 146, hex('#3e2818'));
  for (let x = 97; x < 224; x++) if (h(x, 1, 6) < 0.3) R.pset(x, 141 + Math.floor(h(x, 2) * 4), hex('#7e5636'));
  R.rect(140, 140, 180, 145, hex('#7a5232')); R.rect(140, 140, 180, 140, hex('#8e6440')); R.rect(156, 142, 164, 143, hex('#c8c8cc')); R.rect(156, 143, 164, 143, hex('#6a6a70'));
  M(96, 138, 224, 146);
  // la pila de carpetas (con pestañas de color y hojas que asoman)
  const tabs = [hex('#c84a3a'), hex('#3a6ab8'), hex('#d8b030'), hex('#4a9a5a')];
  for (let k = 0; k < 4; k++) { const y = 134 - k * 2, x = 102 + (k & 1); R.rect(x, y - 1, x + 13, y, k % 2 ? C.cartonL : hex('#e0c890')); R.rect(x + 1, y - 1, x + 12, y - 1, C.papel); R.rect(x + 3 + k * 2, y - 2, x + 5 + k * 2, y - 2, tabs[k]); R.rect(x, y, x + 13, y, a_osc(C.cartonL, 0.7)); }
  M(101, 125, 116, 135);
  // la carpeta abierta (tachada) y el lápiz
  c_carpeta(R, 136, 136, 0, { abierta: true, escala: 0.9, tachado: 0.7 }); M(124, 127, 148, 137);
  R.linea(150, 136, 156, 134, hex('#e8c040')); R.pset(157, 134, hex('#2a2a2e')); R.pset(149, 136, hex('#e88a9a'));
  // el flexo (base sobre el tablero)
  a_flexo(R, 118, 133, 112, 116, 126, 116); M(110, 104, 134, 134);
  // el monitor con su teclado y el ratón
  a_monitor(R, 186, 105, 214, 124, 133); M(185, 104, 215, 133);
  R.rect(186, 134, 212, 136, hex('#2a2c32')); for (let x = 187; x < 212; x += 2) { R.pset(x, 134, hex('#5a5e68')); R.pset(x + 1, 135, hex('#4a4e58')); } R.rect(186, 137, 212, 137, hex('#141518'));
  R.rect(215, 133, 217, 135, hex('#2a2c32')); R.pset(216, 133, hex('#6a6e78')); M(185, 133, 218, 137);
  a_taza(R, 221, 136); M(218, 130, 225, 137);
}

// el fondo fijo de la sala, cámara cerca: la mesa rasante, las estanterías desenfocadas detrás, el pilar a la derecha
function a_salaCerca(R) {
  // la pared de arriba (tranquila) y las estanterías grandes y algo desenfocadas
  a_bloques(R, 0, 0, 319, 100, 0.92);
  p_estantesCerca(R);
  for (const px of [0, 92, 184, 270]) { R.rect(px, 24, px + 4, 100, hex('#6a7078')); R.rect(px, 24, px, 100, hex('#9aa0a8')); for (let y = 28; y < 100; y += 4) R.pset(px + 2, y, hex('#2a2e34')); }
  // el pilar de bloques de la derecha (la zona de Atom, tranquila) con su tubo y el armario del extintor abajo
  a_bloques(R, 275, 0, 319, 100, 0.88);
  R.rect(275, 0, 276, 100, hex('#6e746a')); R.rect(302, 0, 304, 100, hex('#9a9e94')); R.rect(302, 0, 302, 100, hex('#b8bcb2')); for (let y = 52; y < 100; y += 22) R.rect(301, y, 305, y + 1, hex('#6a6e68'));
  R.rect(282, 58, 298, 96, hex('#b8bcc0')); R.rect(284, 60, 296, 94, hex('#cfd8dc')); R.rect(287, 66, 293, 92, hex('#c83a2e')); R.rect(287, 66, 288, 92, hex('#e8705e')); R.rect(289, 62, 291, 65, hex('#2a2a2e'));
  // EL TABLERO RASANTE (y 100–150): laminado de madera con vetas largas, un vade verde, una mancha de taza y arañazos
  for (let y = 100; y <= 150; y++) {
    const p = (y - 100) / 50;
    for (let x = 0; x < 320; x++) {
      const v = h(x >> 4, Math.round(y / (1 + p * 2)), 12) * 0.45 + Math.sin(x * 0.045 + y * 0.9 + h(0, y) * 3) * 0.2 + h(x >> 1, y, 13) * 0.15;
      let c = v > 0.58 ? hex('#ac7a4c') : v < 0.08 ? hex('#7a5232') : hex('#96663e');
      if (y === 100) c = hex('#5a3a22');
      R.pset(x, y, a_mez(c, hex('#4a3020'), (1 - p) * 0.25));
    }
  }
  // el vade de fieltro verde bajo la caja
  for (let y = 112; y <= 140; y++) { const a = 96 - (y - 112) * 0.5, b = 224 + (y - 112) * 0.5; for (let x = Math.round(a); x <= Math.round(b); x++) R.pset(x, y, x <= a + 1 || x >= b - 1 ? hex('#8a6a3a') : h(x, y, 14) < 0.15 ? hex('#2e5a40') : hex('#355e46')); }
  for (let a = 0; a < 6.28; a += 0.12) { const x = Math.round(258 + Math.cos(a) * 9), y = Math.round(118 + Math.sin(a) * 3); if (h(x, y) < 0.7) R.pset(x, y, hex('#6a4428')); }
  for (let k = 0; k < 6; k++) { const x = 10 + h(k, 15) * 300, y = 104 + h(k, 16) * 44; R.linea(x, y, x + 6 + h(k, 17) * 8, y, hex('#b88a5a')); }
  // el monitor al fondo a la derecha con su teclado y el ratón
  a_monitor(R, 210, 58, 266, 102, 110);
  R.poligono([[204, 112], [252, 112], [256, 120], [200, 120]], hex('#2a2c32'));
  for (let y = 113; y < 119; y += 2) for (let x = 204 - (y - 112) * 0.5; x < 252 + (y - 112) * 0.5; x += 3) { R.rect(Math.round(x), y, Math.round(x) + 1, y, hex('#4e525c')); }
  R.rect(200, 120, 256, 121, hex('#141518'));
  R.disco(264, 119, 2.5, hex('#2a2c32')); R.pset(263, 117, hex('#5a5e68'));
  // el flexo grande a la izquierda (la boca en 62, 74)
  a_flexo(R, 30, 118, 18, 78, 62, 74, 2);
  // una grapadora, clips y un bolígrafo
  R.rect(184, 136, 200, 140, hex('#2a2c32')); R.rect(184, 136, 200, 136, hex('#6a6e78')); R.rect(186, 140, 198, 141, hex('#141518'));
  for (const [x, y] of [[106, 112], [112, 114], [244, 136]]) { R.rect(x, y, x + 3, y, hex('#c8ccd4')); R.rect(x, y + 1, x + 3, y + 1, hex('#8a8e98')); }
  R.linea(30, 142, 52, 136, hex('#1e3a8a')); R.linea(30, 143, 52, 137, hex('#14286a')); R.pset(53, 136, hex('#c8ccd4'));
  // un cubilete con lápices y tijeras, un taco de notas y una pila de hojas sujetas con una pinza
  R.rect(176, 104, 184, 113, hex('#3a4a5a')); R.rect(176, 104, 176, 113, hex('#6a7a8a')); R.rect(184, 104, 184, 113, hex('#24303c')); R.rect(176, 113, 184, 113, hex('#1a2028'));
  R.linea(178, 103, 176, 95, hex('#e8c040')); R.pset(176, 94, hex('#2a2a2e')); R.linea(180, 103, 181, 93, hex('#c84a3a')); R.linea(182, 103, 185, 96, hex('#3a6ab8')); R.disco(186, 95, 1.2, hex('#2a2a2e'));
  R.rect(232, 126, 246, 131, hex('#f0d860')); R.rect(232, 126, 246, 126, hex('#fff0a0')); R.rect(232, 131, 246, 132, hex('#c8a838'));
  for (let k = 0; k < 6; k++) R.rect(286 + (k & 1), 128 - k, 312 + (k & 1), 128 - k, k % 2 ? C.papel : C.papelS);
  R.rect(296, 120, 302, 122, hex('#2a2c32')); R.rect(297, 119, 301, 119, hex('#8a8e98'));
  p_cantoMadera(R);
}
// lo que se mueve en la sala: los tubos (encendidos y uno que parpadea), el reloj, la cinta de la rejilla, el polvo en
// la luz, el archivero del fondo del pasillo; en la cámara cerca, el humo de la taza y el papel que se levanta
function a_salaVida(R, t, o, cam, G, apagada) {
  if (cam === 'general') {
    // los tubos
    for (const [a, b, i] of [[52, 112, 0], [196, 256, 1]]) {
      const parp = i === 1 && (Math.sin(t * 23) > 0.6 && Math.sin(t * 1.7) > 0.2);
      const c = apagada ? hex('#8a9492') : parp ? hex('#a8b4b0') : C.fluor;
      for (let x = a; x <= b; x++) if (x % 5) { R.pset(x, 23, c); R.pset(x, 24, apagada ? hex('#7a8482') : parp ? hex('#98a4a0') : hex('#d4ece6')); }
      if (!apagada && !parp) for (let x = a; x <= b; x += 2) R.pset(x, 27, hex('#c8d0c8'));
    }
    // el reloj
    const ang = t * 0.05 - 1.2, ang2 = t * 1.05;
    R.linea(100, 37, Math.round(100 + Math.cos(ang) * 2.5), Math.round(37 + Math.sin(ang) * 2.5), hex('#1a1a1e')); R.linea(100, 37, Math.round(100 + Math.cos(ang * 12 + 2) * 4), Math.round(37 + Math.sin(ang * 12 + 2) * 4), hex('#1a1a1e'));
    R.pset(Math.round(100 + Math.cos(Math.floor(ang2 * 9.55) / 9.55) * 4), Math.round(37 + Math.sin(Math.floor(ang2 * 9.55) / 9.55) * 4), hex('#c83a2e'));
    // la cámara de seguridad de la viga, que barre la sala despacio, con su piloto
    const gc = Math.sin(t * 0.35) * 0.8;
    R.rect(258, 31, 259, 34, hex('#5a5e66')); R.poligono([[254 + gc, 34], [266 + gc, 33], [267 + gc, 38], [255 + gc, 39]], hex('#d8dcd8')); R.linea(255 + gc, 38, 267 + gc, 37, hex('#8a8e8a'));
    const lx = Math.round(gc < 0 ? 254 + gc : 266 + gc); R.disco(lx, 36, 1.6, hex('#1a1c22')); R.pset(lx, 36, hex('#5a6a8a'));
    // la cinta de la rejilla
    for (let k = 0; k < 7; k++) R.pset(230 + Math.round(Math.sin(t * 9 + k * 0.8) * (k * 0.35)), 41 + k, k % 2 ? hex('#d8d4c0') : hex('#e8e4d0'));
    // el archivero diminuto del fondo del pasillo (solo con la luz encendida), que empuja un carrito de un lado a otro
    if (!apagada) {
      const ciclo = (t * 0.09) % 2, u = ciclo < 1 ? ciclo : 2 - ciclo, x = Math.round(151 + u * 16), d = ciclo < 1 ? 1 : -1, paso = Math.floor(t * 6) % 2;
      R.recorte([151, 100, 169, 114]);
      R.rect(x - 1, 104, x + 1, 109, hex('#3a4a6a')); R.disco(x, 102, 1.4, hex('#e0b090')); R.pset(x, 101, hex('#3a2a22')); R.pset(x - 1 + paso, 110, hex('#2a2a30')); R.pset(x + 1 - paso, 110, hex('#2a2a30'));
      R.linea(x + d * 2, 106, x + d * 5, 108, hex('#8a9098')); R.linea(x + d * 4, 108, x + d * 8, 108, hex('#8a9098'));
      for (let k = 0; k < 4; k++) R.pset(x + d * (4 + k), 107, C.carton); R.pset(x + d * 5, 110, hex('#141416')); R.pset(x + d * 8, 110, hex('#141416'));
      R.recorte(null);
    }
    // el polvo que flota (bajo el flexo con la luz apagada; bajo la rejilla con la encendida)
    for (let k = 0; k < 14; k++) {
      const ax = apagada ? 118 : 214, aw = apagada ? 30 : 36, x = Math.round(ax + ((h(k, 20) * aw + Math.sin(t * 0.6 + k) * 4) % aw)), y = Math.round(apagada ? 112 + ((h(k, 21) * 22 + t * (1 + k % 3) * 0.7) % 22) : 44 + ((h(k, 21) * 60 + t * (2 + k % 3)) % 60));
      if (Math.sin(t * 2 + k * 1.7) > -0.3) R.pset(x, y, apagada ? hex('#e8dcb8') : hex('#d8dcd4'));
    }
    // una hoja de la mesa que levanta la esquina con el aire
    const lev = Math.max(0, Math.sin(t * 1.3)) * 2;
    R.rect(139, 130 - Math.round(lev), 142, 130 - Math.round(lev), C.papel);
  } else {
    // el humo de la taza
    const [tx, ty] = G.taza;
    for (let k = 0; k < 10; k++) { const v = (t * 0.6 + k * 0.1) % 1, x = Math.round(tx + Math.sin(v * 7 + t * 1.3 + k) * (2 + v * 3)), y = Math.round(ty - 14 - v * 24); if (v < 0.85 && (k + Math.floor(t * 8)) % 3) R.pset(x, y, v < 0.4 ? hex('#d8dce0') : hex('#aeb4ba')); }
    // por el hueco de la balda: con la luz encendida, un archivero diminuto cruza el pasillo de detrás con su carrito
    if (!apagada) {
      const ci = (t * 0.075) % 1.6; if (ci < 1) { const d = Math.floor(t * 0.075 / 1.6) % 2 ? -1 : 1, x = Math.round(d > 0 ? 94 + ci * 40 : 132 - ci * 40), paso = Math.floor(t * 5) % 2;
        R.recorte([100, 30, 126, 55]);
        R.disco(x, 42, 1.6, hex('#e0b090')); R.linea(x - 1, 41, x + 1, 41, hex('#3a2a22')); R.rect(x - 1, 44, x + 1, 50, hex('#3a4a6a')); R.pset(x - 1 + paso, 51, hex('#2a2a30')); R.pset(x + 1 - paso, 51, hex('#2a2a30')); R.pset(x - 1 + paso, 52, hex('#1a1a20')); R.pset(x + 1 - paso, 52, hex('#1a1a20'));
        R.linea(x + d * 2, 46, x + d * 4, 48, hex('#8a9098')); for (let k = 0; k < 6; k++) { R.pset(x + d * (4 + k), 48, C.carton); R.pset(x + d * (4 + k), 47, k % 3 ? C.carton : C.cartonL); } R.linea(x + d * 4, 49, x + d * 9, 49, hex('#8a9098')); R.pset(x + d * 5, 51, hex('#141416')); R.pset(x + d * 9, 51, hex('#141416'));
        R.recorte(null); }
    }
    // el polvo en el cono del flexo
    for (let k = 0; k < 22; k++) { const x = Math.round(66 + ((h(k, 22) * 60 + Math.sin(t * 0.5 + k) * 5 + 60) % 60)), y = Math.round(80 + ((h(k, 23) * 46 + t * (1.2 + (k % 3) * 0.6)) % 46)); if (Math.sin(t * 1.7 + k * 2.1) > -0.2) R.pset(x, y, hex('#e8dcb8')); }
  }
}
// los objetos de la mesa que dependen de las opciones: la caja del episodio (con su tapa que se abre) y su contenido,
// la fila de cajas que caen (o.cajas); en la cámara cerca, las dos carpetas de delante y la taza
function a_objetosMesa(R, t, o, cam, G) {
  const s = G.escCaja, [cx, cy] = G.caja;
  if (cam === 'cerca') {
    const v = Math.max(0, Math.min(1, o.vuelca ?? 0));
    if (!o.sinCaja && v <= 0) {
      // la sombra de la caja sobre el vade
      for (let y = cy - 3; y <= cy + 5; y++) for (let x = cx - 8 * s - 4; x <= cx + 8 * s + 10; x++) if ((x + y) % 2 === 0 && R.pget(x, y) !== 0) R.pset(x, y, hex('#1e3a2a'));
      c_caja(R, cx, cy, t, { abre: o.caja ?? 0, escala: s, escudo: o.escudo, contenido: true, orbe: o.orbe ?? 0 });
    }
    c_carpeta(R, 92, 148, t, { abierta: true, escala: 2.1, tachado: 0.75 });
    c_carpeta(R, 40, 150, t, { escala: 2.4, sello: true });
    a_taza(R, G.taza[0], G.taza[1], 2);
    // un papel suelto que asoma bajo la carpeta y se levanta un poco con el aire
    const lev = Math.max(0, Math.sin(t * 1.1)) * 2;
    R.poligono([[118, 142], [140, 138 - lev], [144, 146 - lev], [122, 149]], C.papel); R.linea(122, 144, 138, 141 - lev, hex('#9a9aa2')); R.linea(124, 146, 136, 144 - lev, C.tachon);
    if (!o.sinCaja && v > 0) p_cajaVuelca(R, cx, cy, t, s, v, o, cam);
  } else {
    const v = Math.max(0, Math.min(1, o.vuelca ?? 0));
    if (!o.sinCaja) { if (v > 0) p_cajaVuelca(R, cx, cy, t, s, v, o, cam); else c_caja(R, cx, cy, t, { abre: o.caja ?? 0, escala: s, escudo: o.escudo, contenido: true, orbe: o.orbe ?? 0 }); }
    const n = 6, u = o.cajas ?? 0;
    if (u > 0) {
      const ESC = ['fbi', 'nasa', 'cia', 'fuerzas', 'nasa', 'fbi'];
      for (let i = 0; i < n; i++) {
        const v = Math.max(0, Math.min(1, u * n - i)); if (v <= 0) continue;
        const caida = v < 0.7 ? Math.pow(1 - v / 0.7, 2) * 40 : 0, bote = v >= 0.7 ? Math.sin((v - 0.7) / 0.3 * Math.PI) * 2 : 0;
        const x = 108 + i * 21, y = 145 - Math.round(caida + bote);
        if (v > 0.68) for (let k = -9; k <= 9; k += 2) R.pset(x + k, 145, hex('#4a3020'));
        c_caja(R, x, y, t, { escala: 1.15, escudo: ESC[i], tono: i });
      }
    }
  }
}
// lo que da luz propia (después del pase de luz): la web de la pantalla, la boca del flexo, el ventanuco del fondo con
// quien pasa por el pasillo de detrás, el piloto de salida, el piloto del monitor y EL ORBE
function a_salaEmisivos(R, t, o, cam, G, apagada, orb) {
  const [x0, y0, x1, y1] = G.pantalla;
  a_web(R, x0, y0, x1, y1, t, o.web ?? 1);
  if (apagada) for (let y = y0; y <= y1; y += 2) for (let x = x0; x <= x1; x++) if ((x + (y >> 1)) % 7 === 0) R.pset(x, y, a_osc(R.pget(x, y), 0.85));
  R.pset(cam === 'cerca' ? 262 : 212, cam === 'cerca' ? 100 : 123, Math.floor(t * 1.5) % 2 ? hex('#4ae87a') : hex('#2a8a4a'));
  if (cam === 'general') {
    // el piloto del detector de humo (parpadea) y el de la cámara de seguridad
    if (Math.floor(t * 0.8) % 3 === 0) R.pset(244, 12, hex('#ff3a2a'));
    if (Math.floor(t * 2) % 2) R.pset(Math.round(Math.sin(t * 0.35) * 0.8 < 0 ? 262 + Math.sin(t * 0.35) * 0.8 : 258 + Math.sin(t * 0.35) * 0.8), 34, hex('#ff4a3a'));
    a_flexoLuz(R, 126, 116);
    // el ventanuco: el pasillo de detrás encendido y alguien que pasa de vez en cuando
    const [vx0, vy0, vx1, vy1] = G.ventanuco;
    R.rect(vx0, vy0, vx1, vy1, hex('#e8e4c8')); R.rect(vx0, vy1, vx1, vy1, hex('#c8c4a8'));
    const pz = (t * 0.35) % 3; if (pz < 1) { const px = Math.round(vx0 - 3 + pz * 10); R.recorte([vx0, vy0, vx1, vy1]); for (let y = vy0 + 1; y <= vy1; y++) for (let x = px; x <= px + 2; x++) R.pset(x, y, hex('#5a5a62')); R.disco(px + 1, vy0 + 1, 1.2, hex('#5a5a62')); R.recorte(null); }
    // el piloto de salida: un rectángulo verde con un muñeco que corre (símbolo, sin letras)
    R.rect(156, 89, 164, 93, hex('#1a8a4a')); R.rect(156, 89, 164, 89, hex('#4ae87a'));
    R.pset(159, 90, hex('#f0fff4')); R.linea(159, 91, 160, 92, hex('#f0fff4')); R.pset(158, 92, hex('#f0fff4')); R.pset(161, 91, hex('#f0fff4')); R.pset(162, 91, hex('#f0fff4'));
    if (apagada) R.halo(160, 91, 8, [hex('#1a3a2a'), hex('#2a5a3a')], 0.7);
  } else {
    a_flexoLuz(R, 62, 74, 2);
    // a oscuras: por el hueco de la balda pasa de vez en cuando la linterna de un vigilante (el haz barre el pasillo)
    if (apagada) { const ci = (t * 0.09) % 1.5; if (ci < 1) { const x = Math.round(92 + ci * 44), bx = x + 6 + Math.round(Math.sin(t * 2.1) * 3);
      R.recorte([100, 30, 126, 55]);
      R.disco(x, 42, 1.6, hex('#2a2c34')); R.rect(x - 1, 44, x + 1, 51, hex('#22242c')); R.pset(x - 1, 52, hex('#16181e')); R.pset(x + 1, 52, hex('#16181e'));
      for (let y = 44; y <= 54; y++) { const w = (y - 44) * 0.55; for (let xx = Math.round(bx - w + (y - 44) * 0.8); xx <= bx + w + (y - 44) * 0.8; xx++) if ((xx + y) % 2 === 0 || y > 51) R.pset(xx, y, a_mez(R.pget(xx, y), hex('#fff4c8'), y > 51 ? 0.55 : 0.35)); }
      R.pset(x + 2, 46, hex('#fff8d8'));
      R.recorte(null); } }
  }
  if (orb) c_orbe(R, orb.x, orb.y, t, { r: cam === 'cerca' ? 3 + orb.u * 3.5 : 1.5 + orb.u * 1.8, halo: cam === 'cerca' ? 1.3 : 1 });
}
// lo de delante en la sala: la mesa repintada (o.mesa, general) o el canto de la mesa (cerca), y la luz sobre los actores
function a_salaDelante(R, t, o, cam) {
  const m = a_mem(R), st = m.ult, G = a_SALA[cam];
  if (!st || st.cam !== cam) return;
  if (!m.marca) m.marca = new Uint8Array(320 * 180);
  const marca = m.marca; marca.fill(0);
  const apagada = !!st.mapa;
  if (cam === 'general' && o.mesa) {
    const fondo = m['sala-general'], mk = m.mascara;
    if (fondo && mk) for (let y = 100; y <= 162; y++) for (let x = 90; x <= 230; x++) { const i = y * 320 + x; if (mk[i]) { R.pset(x, y, fondo[i]); marca[i] = 1; } }
    // lo que pintan los objetos de la mesa (la caja, la que se vuelca, las que caen) es decorado: se marca solo lo que
    // cambia (marcar un rectángulo entero oscurecería dos veces lo que ya estaba iluminado)
    const antes = m.snap ?? (m.snap = new Uint32Array(320 * 180)), B = R.buf; antes.set(B);
    a_objetosMesa(R, t, o, cam, G);
    for (let y = 40; y <= 162; y++) for (let x = 60; x <= 260; x++) { const i = y * 320 + x; if (B[i] !== antes[i]) marca[i] = 1; }
  }
  if (cam === 'cerca') {
    a_canto(R, t, o);
    for (let y = G.canto; y < 180; y++) for (let x = 0; x < 320; x++) marca[y * 320 + x] = 1;
  }
  if (st.reg) a_pase(R, st.reg, st.mapa, st.orb, st.foto, marca);
  if (o.mesa && cam === 'general') a_salaEmisivos(R, t, o, cam, G, apagada, st.orb);
}
// el canto de la mesa en primer plano (cámara cerca), por delante de los personajes: vuelve a copiar la madera del fondo
// fijo (p_cantoMadera, y 150–179) y pinta la hoja que cuelga
function a_canto(R, t, o) {
  const b = a_mem(R)['sala-cerca'];
  if (b) R.buf.set(b.subarray(150 * 320, 180 * 320), 150 * 320); else p_cantoMadera(R);
  p_cantoHoja(R, t);
}
// el sello de «secreto» sin letras: rectángulo rojo con doble borde, un rombo con punto en el centro y puntos en las
// esquinas (x, y el centro)
function a_sello(R, x, y, s) {
  const w = Math.max(3, Math.round(3.6 * s)), hh = Math.max(2, Math.round(2 * s)), rojo = hex('#c8282a'), cl = hex('#f0d8d0');
  R.rect(x - w, y - hh, x + w, y + hh, rojo); R.rect(x - w + 1, y - hh + 1, x + w - 1, y + hh - 1, s >= 2 ? cl : rojo);
  if (s >= 2) { R.rect(x - w + 2, y - hh + 2, x + w - 2, y + hh - 2, rojo); const q = Math.max(1, hh - 2); R.poligono([[x - q - 0.5, y + 0.5], [x + 0.5, y - q - 0.5], [x + q + 1.5, y + 0.5], [x + 0.5, y + q + 1.5]], cl); R.pset(x, y, rojo); for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) R.pset(x + dx * (w - 3), y + dy * (hh - 3 > 0 ? hh - 3 : 0), cl); }
  else R.pset(x, y, cl);
}

const a_PRENSA = {
  general: { suelo: 147, atril: [160, 148], portavoz: [160, 147], periodistas: { suelo: 178, x: [104, 216] }, pantallas: [[24, 44, 94, 88], [226, 48, 296, 92]], escudo: [160, 64], libre: [104, 216] },
  cerca: { suelo: 160, atril: [152, 154], portavoz: [150, 160], teleprompter: [118, 98, 136, 126], escudo: [262, 84], libre: [110, 200] },
};

function a_prensa(R, t, o, cam) {
  const G = a_PRENSA[cam], r = { encuadre: 'prensa', camara: cam, ...G };
  a_fijo(R, 'prensa-' + cam, () => (cam === 'general' ? a_prensaGen(R) : a_prensaCerca(R)));
  if (cam === 'general') {
    a_bandera(R, 112, 40, 126, t, 'eeuu', 1); a_bandera(R, 208, 40, 126, t, 'dep', -1);
    for (const p of G.pantallas) a_pantallaLuz(R, p, t);
    // los pilotos rojos de las cámaras de televisión y el reflejo en sus objetivos
    for (const [x, y] of [[44, 120], [276, 120]]) { R.pset(x, y, Math.floor(t * 1.2 + x) % 3 ? hex('#ff3a2a') : hex('#6a1a14')); }
    for (const [x, y, d] of [[44, 124, 1], [276, 124, -1]]) R.pset(x + d * 9, y + 1, Math.sin(t * 0.8 + x) > 0 ? hex('#a8c8e8') : hex('#5a7a9a'));
  } else {
    a_bandera(R, 118, 30, 150, t, 'dep', -1, 1.3); a_bandera(R, 64, 18, 150, t, 'eeuu', 1, 1.8);
    a_pantallaLuz(R, [182, 52, 226, 84], t);
    // el teleprónter: un cristal inclinado en su pie, que refleja la pantalla de abajo (un brillo que va y viene)
    R.rect(126, 126, 128, 150, hex('#2a2c32')); R.rect(126, 126, 126, 150, hex('#5a5e68')); R.rect(120, 148, 134, 150, hex('#1e2024'));
    R.poligono([[118, 104], [132, 98], [138, 120], [124, 126]], (x, y) => a_mez(R.pget(x, y), hex('#a8c0e0'), 0.25 + 0.2 * (Math.sin((x - y) * 0.4 + t * 1.5) > 0.6 ? 1 : 0)));
    R.linea(118, 104, 132, 98, hex('#c8d8f0')); R.linea(124, 126, 138, 120, hex('#4a5060')); R.rect(120, 124, 134, 127, hex('#2a2c32'));
  }
  return r;
}

// la foto borrosa de una luz naranja en una pantalla (x0, y0, x1, y1 con su marco): cielo oscuro con grano que cambia,
// la luz que late con su halo y una línea de barrido
function a_pantallaLuz(R, p, t) {
  const [x0, y0, x1, y1] = p, cx = (x0 + x1) / 2 + Math.sin(t * 0.4) * 3, cy = (y0 + y1) / 2 - 2, gr = Math.floor(t * 8);
  for (let y = y0 + 2; y <= y1 - 2; y++) for (let x = x0 + 2; x <= x1 - 2; x++) {
    const d = Math.hypot(x - cx, (y - cy) * 1.3), n = h(x, y, gr % 7), v = Math.max(0, 1 - d / 14) + (n - 0.5) * 0.18;
    R.pset(x, y, v > 0.75 ? C.orbeL : v > 0.45 ? C.orbe : v > 0.22 ? C.orbeS : n > 0.85 ? hex('#3a3e50') : y > y1 - 8 ? hex('#1a1612') : hex('#22263a'));
  }
  const ly = y0 + 2 + Math.floor((t * 14) % (y1 - y0 - 4)); for (let x = x0 + 2; x <= x1 - 2; x++) R.pset(x, ly, a_mez(R.pget(x, ly), hex('#ffffff'), 0.15));
}

// una bandera colgada de su mástil (x el mástil, de y0 al suelo yb), con el remate dorado, los flechos y pliegues que se
// mecen; tipo 'eeuu' (barras rojas y blancas y el cantón azul con puntos blancos, sin estrellas que se lean a esta
// escala) o 'dep' (azul oscuro con un disco dorado); lado 1 cuelga a la derecha del mástil, −1 a la izquierda; s escala
function a_bandera(R, x, y0, yb, t, tipo, lado, s = 1) {
  R.rect(x - Math.round(s * 0.5), y0, x + Math.round(s * 0.5), yb, hex('#c8a040')); R.rect(x - Math.round(s * 0.5), y0, x - Math.round(s * 0.5), yb, hex('#f0d070'));
  R.disco(x, y0 - 2 * s, 2 * s, hex('#e0b040')); R.pset(x - 1, y0 - 3 * s, hex('#fff0a0')); R.linea(x - 3 * s, y0 - 4 * s, x + 3 * s, y0 - 4 * s, hex('#c8a040'));
  const w = Math.round(16 * s), alto = Math.round(60 * s), top = y0 + Math.round(2 * s);
  for (let j = 0; j < alto; j++) {
    const v = j / alto, ancho = Math.round(w * (1 - v * 0.35)), sway = Math.sin(t * 1.3 + j * 0.06) * v * 2 * s;
    for (let i = 1; i <= ancho; i++) {
      const X = Math.round(x + lado * (i + sway * (i / ancho))), Y = top + j, fold = 0.8 + 0.25 * Math.sin(i * 0.9 - j * 0.12 + t * 1.3 + v * 2);
      let c;
      if (tipo === 'eeuu') { const canton = i < ancho * 0.55 && j < alto * 0.42; c = canton ? (((i + (j >> 1)) % Math.round(3 * s) === 0 && j % Math.round(3 * s) === 1) ? hex('#f4f4f8') : hex('#2a3a7a')) : (Math.floor(j / (alto / 13)) % 2 ? hex('#f4f0ec') : hex('#c8282e')); }
      else { const dx = i - ancho * 0.5, dy = j - alto * 0.32; c = dx * dx + dy * dy < (5 * s) ** 2 ? (dx * dx + dy * dy < (3.5 * s) ** 2 ? hex('#1a2a5a') : hex('#e0b040')) : hex('#1a2a5a'); }
      R.pset(X, Y, a_osc(c, fold));
    }
    if (j % 2 === 0) R.pset(Math.round(x + lado * (ancho + 1 + sway)), top + j, hex('#e0b040'));
  }
  for (let i = 1; i <= Math.round(w * 0.65); i += 1) if (i % 2) R.pset(Math.round(x + lado * i), top + alto, hex('#e0b040'));
}

// el fondo fijo de la sala de prensa, cámara general
function a_prensaGen(R) {
  // la bambalina (tranquila: la barra del año y la zona de Atom) y los focos colgados
  for (let y = 0; y < 20; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y === 19 ? hex('#c8a040') : y === 18 ? hex('#0e1428') : (x % 9 === 0 ? hex('#141c36') : hex('#1a2240')));
  // la cortina azul con pliegues (luz de los focos más fuerte en el centro)
  for (let y = 20; y < 136; y++) for (let x = 0; x < 320; x++) {
    const pl = Math.sin(x * 0.34 + Math.sin(y * 0.03) * 0.6), luz = 1 - Math.abs(x - 160) / 260, f = 0.62 + pl * 0.16 + luz * 0.3 - (y < 44 && (x < 170 || x > 270) ? 0.05 : 0);
    R.pset(x, y, a_osc(hex('#3a5090'), f + (h(x, y, 2) < 0.06 ? -0.05 : 0)));
  }
  for (const fx of [70, 110, 210, 250]) { R.rect(fx - 3, 20, fx + 3, 25, hex('#1a1a1e')); R.rect(fx - 3, 20, fx + 3, 20, hex('#4a4a52')); R.rect(fx - 2, 26, fx + 2, 26, hex('#fff0c0')); R.linea(fx, 18, fx, 20, hex('#2a2a30')); a_resplandor(R, fx, 38, 14, 18, hex('#6a80c0'), 0.5); }
  // EL ESCUDO grande sin letras
  a_escudo(R, 160, 64, 22, 'pentagono');
  // las dos pantallas laterales (marco; la imagen cambia aparte)
  for (const [x0, y0, x1, y1] of a_PRENSA.general.pantallas) { R.rect(x0 - 2, y0 - 2, x1 + 2, y1 + 2, hex('#14161c')); R.rect(x0 - 2, y0 - 2, x1 + 2, y0 - 2, hex('#4a4e58')); R.rect((x0 + x1) / 2 - 1, y1 + 3, (x0 + x1) / 2 + 1, y1 + 8, hex('#2a2c32')); R.pset(x1 - 2, y1 + 1, hex('#4ae87a')); }
  // el estrado: tablero de moqueta azul, frente de madera con tablas, el escalón y el remate dorado
  R.rect(90, 126, 230, 147, hex('#2a3a6a')); for (let y = 126; y <= 147; y++) for (let x = 90; x <= 230; x++) if (h(x, y, 4) < 0.12) R.pset(x, y, hex('#22305a'));
  R.rect(90, 126, 230, 126, hex('#4a5a8a'));
  R.rect(86, 147, 234, 160, hex('#6a4428')); R.rect(86, 147, 234, 147, hex('#c8a040')); for (let x = 86; x <= 234; x += 12) R.rect(x, 148, x, 160, hex('#4e321e')); for (let x = 86; x <= 234; x++) if (h(x, 3) < 0.3) R.pset(x, 151 + Math.floor(h(x, 4) * 8), hex('#7e5434'));
  R.rect(140, 160, 180, 164, hex('#7e5434')); R.rect(140, 160, 180, 160, hex('#9a6a44'));
  // el suelo de la sala (moqueta)
  for (let y = 136; y < 180; y++) for (let x = 0; x < 320; x++) { if (y < 161 && x >= 86 && x <= 234) continue; const n = h(x, y, 6); R.pset(x, y, n < 0.15 ? hex('#2a2a3a') : n > 0.92 ? hex('#4a4a5e') : hex('#363648')); }
  // los focos de pie (izquierda y derecha) y las cámaras de televisión en trípode
  for (const [fx, d] of [[70, 1], [250, -1]]) {
    R.linea(fx, 112, fx, 166, hex('#2a2c30')); R.linea(fx, 160, fx - 8, 170, hex('#2a2c30')); R.linea(fx, 160, fx + 8, 170, hex('#2a2c30')); R.linea(fx, 160, fx, 171, hex('#2a2c30'));
    R.rect(fx - 6, 102, fx + 6, 112, hex('#1a1a1e')); R.rect(fx - 6, 102, fx + 6, 102, hex('#4a4a52')); R.rect(fx + d * 6, 103, fx + d * 6, 111, hex('#fff4d0'));
    a_resplandor(R, fx + d * 16, 108, 18, 12, hex('#6a80c0'), 0.45);
  }
  for (const [cx, d] of [[44, 1], [276, -1]]) {
    for (const dx of [-9, 0, 9]) R.linea(cx, 132, cx + dx, 172, hex('#3a3c42')); R.rect(cx - 2, 128, cx + 2, 134, hex('#2a2c30'));
    R.rect(cx - 9, 116, cx + 7, 127, hex('#2a2c32')); R.rect(cx - 9, 116, cx + 7, 116, hex('#5a5e68')); R.rect(cx + d * 8 - (d < 0 ? 4 : 0), 119, cx + d * 8 + (d > 0 ? 4 : 0), 125, hex('#1a1a1e'));
    R.rect(cx - d * 11, 118, cx - d * 9, 122, hex('#4a4e58')); R.rect(cx - 4, 112, cx + 2, 115, hex('#3a3c42'));
    R.linea(cx - d * 8, 128, cx - d * 16, 134, hex('#2a2c30'));
  }
  // una fila de sillas vacías en medio (respaldos azules) para dar profundidad
  for (let x = 6; x < 320; x += 16) if (x < 96 || x > 222) { R.rect(x, 150, x + 10, 158, hex('#2a3460')); R.rect(x, 150, x + 10, 150, hex('#4a5a90')); R.rect(x + 1, 159, x + 1, 163, hex('#1a1a22')); R.rect(x + 9, 159, x + 9, 163, hex('#1a1a22')); }
}

// el fondo fijo de la sala de prensa, cámara cerca (de lado)
function a_prensaCerca(R) {
  for (let y = 0; y < 16; y++) for (let x = 0; x < 320; x++) R.pset(x, y, y === 15 ? hex('#c8a040') : x % 9 === 0 ? hex('#141c36') : hex('#1a2240'));
  for (let y = 16; y < 150; y++) for (let x = 0; x < 320; x++) { const pl = Math.sin(x * 0.22 + Math.sin(y * 0.025) * 0.8), f = 0.6 + pl * 0.15 + (1 - Math.abs(x - 150) / 300) * 0.32 - (y < 46 && x > 270 ? 0.06 : 0); R.pset(x, y, a_osc(hex('#3a5090'), f)); }
  // el escudo grande, a la derecha (por debajo de la zona de Atom)
  a_escudo(R, 262, 84, 26, 'pentagono');
  // la pantalla pequeña (marco)
  R.rect(180, 50, 228, 86, hex('#14161c')); R.rect(180, 50, 228, 50, hex('#4a4e58'));
  // el estrado y el suelo
  R.rect(0, 150, 319, 160, hex('#2a3a6a')); R.rect(0, 150, 319, 150, hex('#4a5a8a')); for (let x = 0; x < 320; x++) if (h(x, 5) < 0.2) R.pset(x, 152 + Math.floor(h(x, 6) * 7), hex('#22305a'));
  R.rect(0, 161, 319, 179, hex('#6a4428')); R.rect(0, 161, 319, 161, hex('#c8a040')); for (let x = 0; x < 320; x += 18) R.rect(x, 162, x, 179, hex('#4e321e'));
  // un foco de televisión de cerca, a la izquierda arriba (encendido)
  R.rect(14, 30, 34, 46, hex('#1a1a1e')); R.rect(14, 30, 34, 30, hex('#4a4a52')); R.rect(34, 32, 35, 44, hex('#fff4d0')); R.linea(24, 46, 24, 150, hex('#2a2c30'));
  a_resplandor(R, 52, 46, 26, 20, hex('#7a90d0'), 0.55);
}

// lo de delante en la sala de prensa
function a_prensaDelante(R, t, o, cam) {
  const flashes = o.flashes !== false;
  if (cam === 'general') {
    a_atril(R, 148, 172, 138, 148, 1);
    // la fila de respaldos del primer término y las cabezas de los periodistas de los lados (de espaldas)
    for (let x = -4; x < 324; x += 18) { R.rect(x, 168, x + 14, 180, hex('#2a3460')); R.rect(x, 168, x + 14, 168, hex('#4a5a90')); R.rect(x + 14, 168, x + 14, 180, hex('#1a2040')); for (let y = 170; y < 180; y += 3) R.rect(x + 2, y, x + 12, y, hex('#26305a')); }
    const PELO = [hex('#2a1e18'), hex('#6a4a2a'), hex('#c8b090'), hex('#3a3a3e'), hex('#8a5a2a'), hex('#1a1a1e')], ROPA = [hex('#3a3e4a'), hex('#5a2a2e'), hex('#2a4a5a'), hex('#4a4a52'), hex('#6a5a3a'), hex('#2e2e3a')];
    const XS = [14, 50, 84, 234, 268, 302];
    XS.forEach((x, k) => {
      const bx = x + Math.round(Math.sin(t * 0.7 + k) * 0.6);
      R.rect(bx - 7, 166, bx + 7, 180, ROPA[k]); R.rect(bx - 7, 166, bx + 7, 166, a_mez(ROPA[k], hex('#ffffff'), 0.2));
      R.disco(bx, 160, 5.5, hex('#d8a888')); R.disco(bx, 159, 5.5, PELO[k]); R.rect(bx - 5, 157, bx - 4, 162, PELO[k]); R.rect(bx + 4, 157, bx + 5, 162, PELO[k]); R.pset(bx - 2, 155, a_mez(PELO[k], hex('#ffffff'), 0.3));
      // una mano que se levanta y una cámara de foto que se alza de vez en cuando
      const ciclo = (t * 0.23 + k * 0.37) % 1;
      if (k === 1 || k === 4) { const up = ciclo < 0.5 ? Math.sin(ciclo / 0.5 * Math.PI) : 0; if (up > 0.1) { const hy = Math.round(158 - up * 14); R.rect(bx + 5, hy, bx + 7, 166, ROPA[k]); R.disco(bx + 6, hy - 1, 1.6, hex('#e0b090')); } }
      if (k === 2 || k === 3) { R.rect(bx - 4, 150, bx + 4, 155, hex('#1a1a1e')); R.rect(bx - 4, 150, bx + 4, 150, hex('#4a4a52')); R.disco(bx, 153, 1.5, hex('#3a4a6a')); }
    });
    if (flashes) a_flashes(R, t, [[84, 150], [234, 150], [40, 120], [280, 120], [14, 158]]);
  } else {
    a_atril(R, 118, 186, 154, 180, 2);
    // en primer término: una cámara de televisión grande que asoma por la izquierda (con su piloto rojo y el visor
    // encendido) y dos cámaras de foto en sus monopies que se alzan por la derecha
    R.rect(0, 112, 40, 140, hex('#24262c')); R.rect(0, 112, 40, 112, hex('#5a5e68')); R.rect(40, 116, 52, 134, hex('#1a1a1e')); R.disco(52, 125, 8, hex('#2a2c32')); R.disco(53, 125, 5, hex('#3a5a8a')); R.pset(51, 123, hex('#a8c8e8')); R.pset(52, 122, hex('#d8e8f8'));
    R.rect(6, 104, 24, 112, hex('#2a2c32')); R.rect(8, 106, 22, 110, Math.floor(t * 2) % 2 ? hex('#3a6a8a') : hex('#4a7a9a')); R.pset(36, 115, Math.floor(t * 1.2) % 3 ? hex('#ff3a2a') : hex('#6a1a14'));
    R.rect(4, 140, 36, 146, hex('#3a3c42')); R.rect(4, 140, 36, 140, hex('#6a6e78')); R.rect(16, 146, 22, 158, hex('#2a2c30'));
    for (const [a, b] of [[19, -6], [19, 30], [19, 50]]) { R.linea(a, 156, b, 180, hex('#3a3c42')); R.linea(a + 1, 156, b + 1, 180, hex('#1e2024')); }
    for (const [x, k] of [[276, 0], [304, 1]]) {
      const b = Math.round(Math.sin(t * 0.9 + k * 2) * 1.5), cy = 128 + k * 10 + b;
      R.rect(x - 1, cy + 6, x + 1, 180, hex('#2a2c30')); R.rect(x - 1, cy + 6, x - 1, 180, hex('#5a5e68'));
      R.rect(x - 9, cy - 6, x + 9, cy + 6, hex('#1a1a1e')); R.rect(x - 9, cy - 6, x + 9, cy - 6, hex('#4a4a52')); R.rect(x - 4, cy - 10, x + 4, cy - 6, hex('#2a2a2e'));
      R.disco(x - 6, cy + 1, 4.5, hex('#2a2c32')); R.disco(x - 6, cy + 1, 3, hex('#3a5a8a')); R.pset(x - 7, cy, hex('#a8c8e8'));
    }
    if (flashes) a_flashes(R, t, [[273, 118], [301, 128], [10, 150]]);
  }
}

// el atril de madera (x0–x1, de la tapa yT a la base yB) con vetas, molduras, el escudo sin letras en el frente y el
// racimo de micrófonos a los LADOS (para no tapar la cara de quien habla); s 1 o 2 (cerca)
function a_atril(R, x0, x1, yT, yB, s) {
  const cx = (x0 + x1) >> 1;
  for (let y = yT; y <= yB; y++) for (let x = x0; x <= x1; x++) { const v = h(x >> 1, y >> 2, 70) * 0.4 + Math.sin(y * 0.4 + x * 0.05) * 0.2; R.pset(x, y, v > 0.42 ? hex('#8a5a34') : v < 0.02 ? hex('#5a3a20') : hex('#74482a')); }
  R.rect(x0 - s, yT - s, x1 + s, yT, hex('#a8744a')); R.rect(x0 - s, yT - s, x1 + s, yT - s, hex('#c89060')); R.rect(x0 - s, yT + 1, x1 + s, yT + 1, hex('#3e2414'));
  R.rect(x0, yT, x0, yB, hex('#9a6a40')); R.rect(x1, yT, x1, yB, hex('#4a2e1a'));
  R.rect(x0 + 2 * s, yT + 3 * s, x1 - 2 * s, yB - 2, hex('#6a4024')); R.rect(x0 + 2 * s, yT + 3 * s, x1 - 2 * s, yT + 3 * s, hex('#4a2e1a')); R.rect(x0 + 2 * s, yB - 2, x1 - 2 * s, yB - 2, hex('#9a6a40'));
  a_escudo(R, cx, Math.round(yT + (yB - yT) * (s > 1 ? 0.42 : 0.55)), s > 1 ? 9 : 4, 'pentagono');
  // los micrófonos: tallos finos y espumas de colores (sin logotipos), en dos racimos a los lados
  const MIC = [hex('#c8282e'), hex('#1a1a1e'), hex('#2a5ab8'), hex('#e8e8ec'), hex('#2a8a4a'), hex('#1a1a1e')];
  const lados = s > 1 ? [[cx + 14, 1], [cx + 20, 1], [cx + 26, 1], [cx + 17, 1], [cx + 30, 1]] : [[cx - 9, -1], [cx - 7, -1], [cx + 7, 1], [cx + 9, 1], [cx - 11, -1], [cx + 11, 1]];
  lados.forEach(([mx, d], k) => {
    const alto = (s > 1 ? 5 : 2) + (k % 3), hx = mx - d * (s > 1 ? 3 : 1), hy = yT - alto;
    R.linea(mx, yT - s, hx, hy + 2, hex('#2a2a30'));
    R.rect(hx - s, hy - s, hx + s, hy + s, MIC[k % 6]); R.pset(hx - s, hy - s, a_mez(MIC[k % 6], hex('#ffffff'), 0.4));
  });
}

// los flashes de los fotógrafos: cada punto dispara de vez en cuando un destello en estrella con su halo
function a_flashes(R, t, puntos) {
  puntos.forEach(([x, y], k) => {
    const f = (t * 0.55 + h(k, 80) * 3) % 2.3; if (f > 0.14) return;
    const u = 1 - f / 0.14, rr = 3 + u * 6;
    R.halo(x, y, rr * 2.2, [hex('#c8d8f0'), hex('#f4f8ff')], 0.8 * u + 0.2);
    R.linea(x - rr, y, x + rr, y, hex('#ffffff')); R.linea(x, y - rr, x, y + rr, hex('#ffffff')); R.linea(x - rr * 0.5, y - rr * 0.5, x + rr * 0.5, y + rr * 0.5, hex('#f0f4ff')); R.linea(x + rr * 0.5, y - rr * 0.5, x - rr * 0.5, y + rr * 0.5, hex('#f0f4ff'));
    R.disco(x, y, 1.5 + u, hex('#ffffff'));
  });
}

// la geometría de cada cámara (lo que devuelve carretera)
const B_GEO = {
  general: { hor: 100, fuga: [104, 100], suelo: 150, libre: [140, 290], coche: [200, 150], sol: [0, 0] },
  cerca: { hor: 134, fuga: [70, 134], suelo: 172, libre: [60, 220], coche: [292, 186], sol: [0, 0] },
  detalle: { hor: 118, fuga: [40, 118], suelo: 146, libre: [0, 0], coche: null, sol: [0, 0] },
};

// el umbral de la trama ordenada 4 × 4 (0–1), para degradados, halos y polvo tramados
const B_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const b_b4 = (x, y) => (B_B4[((y & 3) << 2) | (x & 3)] + 0.5) / 16;

// mezcla dos colores (f = 0, el primero; f = 1, el segundo)
const b_mez = (a, b, f) => { let r = 0xff000000; for (const s of [0, 8, 16]) { const p = (a >>> s) & 255, q = (b >>> s) & 255; r |= Math.round(p + (q - p) * f) << s; } return r >>> 0; };

// la capa fija de un decorado: se pinta una vez por lienzo en un búfer de R.nuevo() y se copia entera en cada fotograma
const B_CAPAS = new WeakMap();

function b_capa(R, clave, dibuja) {
  let m = B_CAPAS.get(R); if (!m) B_CAPAS.set(R, (m = {}));
  if (!m[clave]) { const b = R.nuevo(), prev = R.usar(b); dibuja(); R.usar(prev); m[clave] = b; }
  return m[clave];
}

// degradado vertical tramado de cols[0] (arriba) a cols[n] (abajo); luz(x, y) suma pasos de la rampa
function b_degradado(R, x0, y0, x1, y1, cols, luz = null, curva = 1) {
  const n = cols.length - 1, alto = Math.max(1, y1 - y0);
  for (let y = y0; y <= y1; y++) { const base = ((y - y0) / alto) ** curva * n;
    for (let x = x0; x <= x1; x++) { let v = luz ? base + luz(x, y) : base; v = v < 0 ? 0 : v > n ? n : v; let l = Math.floor(v); if (v - l > b_b4(x, y)) l++; R.pset(x, y, cols[l > n ? n : l]); } }
}

// el cielo de mediodía de Utah: azul intenso arriba, más pálido junto al horizonte
const B_CIELO = ['#2456a8', '#2c60b4', '#346abe', '#3e76c8', '#4a82d0', '#5890d8', '#6a9ede', '#7eaee4', '#94bee8', '#acceec', '#c6dcee'].map(hex);

// un cúmulo de tres tonos con el sol arriba a la izquierda: base plana gris azulada, cuerpo blanco, filo de luz;
// (cx, cy) el centro de la base, w el ancho, k la semilla de su forma; s, la escala de los bultos
function b_cumulo(R, cx, cy, w, k, c = B_NUBE) {
  const n = 3 + Math.min(4, Math.floor(w / 14)), Bs = [];
  for (let i = 0; i < n; i++) { const u = i / (n - 1), m = 1 - Math.abs(u - 0.5) * 2;
    Bs.push([cx + (u - 0.5) * w * 0.72 + (h(k, i, 81) - 0.5) * 5, cy - 2 - m * w * (0.12 + h(k, i, 82) * 0.08), w * (0.15 + h(k, i, 83) * 0.08), w * (0.09 + m * 0.1) + 1.5]); }
  const den = (x, y) => { if (y > cy) return false; for (const [bx, by, rx, ry] of Bs) { const a = (x - bx) / rx, b = (y - by) / ry; if (a * a + b * b < 1) return true; } return false; };
  const x0 = Math.max(0, Math.floor(cx - w * 0.62)), x1 = Math.min(319, Math.ceil(cx + w * 0.62)), y0 = Math.max(0, Math.floor(cy - w * 0.5));
  for (let y = y0; y <= cy; y++) for (let x = x0; x <= x1; x++) { if (!den(x, y)) continue;
    const abajo = !den(x, y + 1) || !den(x, y + 2), luz = !den(x - 1, y - 1) || !den(x, y - 2), lado = !den(x + 2, y + 1);
    R.pset(x, y, abajo ? (y >= cy - 1 ? c[0] : c[1]) : luz ? c[3] : lado || (y > cy - w * 0.12 && b_b4(x, y) < 0.5) ? c[1] : c[2]); }
}

const B_NUBE = ['#9aaccc', '#c4d2e6', '#eaf2fa', '#ffffff'].map(hex);

const B_NUBEL = ['#a6b8d4', '#c8d6e8', '#e2ecf6', '#f6faff'].map(hex);

// las tres capas de nubes y los cirros, a tres velocidades (más lentas las de abajo, que están más lejos)
function b_nubes(R, t, cam) {
  const top = cam === 'general' ? [36, 52, 66] : cam === 'cerca' ? [38, 66, 100] : [38, 66, 98], es = cam === 'general' ? 1 : 1.5;
  // la ventana de cielo limpio de los puntos: las nubes que se acercan a ella se deshacen y se rehacen al salir
  const [zx0, zx1] = B_CLARO[cam];
  // los cirros altos, pálidos y finos (por debajo de la barra del año)
  for (const [x0, y, w, k] of [[40, 28, 70, 0], [230, 24, 50, 1], [150, 36, 60, 2]]) { const cx = ((x0 + t * 3.2) % 400) - 40;
    for (let i = 0; i < w; i++) { const e = Math.sin(i / w * Math.PI), yy = y + Math.round(Math.sin(i * 0.06 + k) * 1.5); if (e < 0.35 && (i & 1)) continue; const xx = Math.round(cx + i); if ((xx >= 274 && yy <= 46) || (xx > zx0 - 6 && xx < zx1 + 6)) continue; R.pset(xx, yy, hex('#9cc0e8')); if (e > 0.5 && h(i >> 2, k, 71) > 0.4) R.pset(xx + 2, yy + 1, hex('#b8d2ee')); } }
  // los cúmulos: arriba van más deprisa; ninguno se mete en la zona de Atom (se ocultan al pasar por detrás de ella)
  const capas = [[top[0], 2.4, 22, [[10, 0], [120, 1], [300, 7]]], [top[1], 1.3, 40, [[60, 2], [230, 3], [380, 4], [150, 8]]], [top[2], 0.55, 56, [[0, 5], [200, 6], [330, 9]]]];
  for (const [y, v, w0, nubes] of capas) for (const [x0, k] of nubes) { const wb = (w0 + h(k, 9, 72) * 18) * es, cx = ((x0 + t * v) % (440 + wb)) - wb * 0.6;
    const borde = cx < zx0 ? zx0 - cx : cx > zx1 ? cx - zx1 : 0, w = Math.round(wb * Math.min(1, borde / (wb * 0.6 + 26)));
    if (w < 10 || (cx + w * 0.6 > 270 && y - w * 0.5 < 46)) continue;
    b_cumulo(R, cx, Math.round(y * 1), w, k, y > 60 ? B_NUBEL : B_NUBE); }
}

const B_CLARO = { general: [168, 282], cerca: [158, 290], detalle: [184, 300] };

// el cielo vivo de las tres cámaras: nubes, halcón y bandadas
function b_cieloVivo(R, t, cam) {
  b_nubes(R, t, cam);
  if (cam === 'detalle') return;
  halcon(R, t, cam === 'general' ? 64 : 70, cam === 'general' ? 54 : 70, 14);
  bandada(R, t, { tipo: 'golondrina', n: 4, y: cam === 'general' ? 74 : 100, cada: 15, semilla: 3, v: 30 });
}

// LOS PUNTOS BRILLANTES: doce destellos blancos que se mueven en grupo y cambian de sitio entre ellos (p 0–1, el
// avance de x ≈ 258 a 186); devuelven el centro del grupo
function b_puntos(R, t, p, cam) {
  const g = cam === 'general', s = g ? 2 : 3, a = Math.min(1, p / 0.06);
  const [x0, y0, x1, y1] = g ? [258, 42, 186, 58] : cam === 'cerca' ? [252, 52, 176, 78] : [262, 40, 206, 58];
  const cx = lerp(x0, x1, p), cy = lerp(y0, y1, p) + Math.sin(p * 9) * 3, sp = g ? 13 : 22;
  for (let k = 0; k < 12; k++) {
    if (h(k, 7, 61) > a) continue;
    const ox = (h(k, 1, 61) - 0.5) * 2 * sp + Math.sin(t * (0.9 + h(k, 2, 61) * 1.3) + k) * sp * 0.35, oy = (h(k, 3, 61) - 0.5) * sp * 1.1 + Math.cos(t * (0.7 + h(k, 4, 61)) + k * 2) * sp * 0.3;
    let x = Math.round(cx + ox), y = Math.round(cy + oy); if (x > 272 && y < 48) x = 272;
    const b = 0.5 + 0.5 * Math.sin(t * (5 + k % 4) + k * 1.7);
    // el halo azulado, el núcleo blanco y, cuando brilla más, la cruz del destello
    // el núcleo blanco macizo con un filo pálido; delante de una nube clara, un cerco fino azul para que se lea
    const rr = s * 0.55 + 0.35;
    for (let j = -s - 1; j <= s; j++) for (let i = -s - 1; i <= s; i++) { const dd = Math.hypot(i + 0.5, j + 0.5); if (dd > rr + 1.2) continue;
      if (dd <= rr) R.pset(x + i, y + j, C.blanco); else { const p0 = R.pget(x + i, y + j), lum = (p0 & 255) + ((p0 >> 8) & 255); R.pset(x + i, y + j, lum > 400 ? hex('#5a86c8') : hex('#c4dcf6')); } }
    if (b > 0.6) { const L = s + (b > 0.85 ? s : 0); for (let i = 1; i <= L; i++) { const c = i === L ? hex('#cfe4ff') : C.blanco; R.pset(x - (s >> 1) - i, y, c); R.pset(x + ((s - 1) >> 1) + i, y, c); R.pset(x, y - (s >> 1) - i, c); R.pset(x, y + ((s - 1) >> 1) + i, c); } }
  }
  return [Math.round(cx), Math.round(cy)];
}

// LA CAPA FIJA de cada cámara: cielo, montañas, campos, granja, carretera, postes; o el techo del coche del inserto
function b_carreteraFija(R, cam) {
  const { rect, pset, disco, linea, poligono } = R, G = B_GEO[cam], hor = G.hor, [fx] = G.fuga;
  // el cielo, más claro alrededor del sol (arriba a la izquierda, medio fuera del cuadro)
  b_degradado(R, 0, 0, 319, hor - 1, B_CIELO, (x, y) => { const d = 1 - Math.hypot(x, y * 1.2) / 60; return d > 0 ? d * d * 3.5 : 0; }, 1.05);
  R.halo(0, 0, 15, [hex('#cfe4f4'), hex('#e6f2f8'), hex('#f8fcfa')], 1.1);
  disco(0, 0, 7, hex('#fff6d0')); disco(0, 0, 5, hex('#fffbe8')); disco(-1, -1, 4, C.blanco);
  // las montañas lejanas (Wellsville y Promontory): dos capas, la de atrás azulada con nieve en las cumbres; luz por la
  // izquierda: la ladera que mira a la izquierda, clara; la otra, en sombra
  const esc = cam === 'general' ? 1 : cam === 'cerca' ? 0.75 : 0.6, base = hor - 1;
  const lej = (x) => base - (10 + 7 * Math.sin(x * 0.021 + 0.5) + 5 * Math.sin(x * 0.057 + 2) + 2.5 * Math.abs(Math.sin(x * 0.13 + 1))) * esc - 4 * esc;
  for (let x = 0; x < 320; x++) { const yt = Math.round(lej(x)), d = lej(x + 1) - lej(x - 1);
    for (let y = yt; y <= base; y++) { const prof = (y - yt) / Math.max(1, base - yt), nieve = y < yt + 3 * esc + h(x >> 1, 3, 51) * 3 * esc && yt < base - 16 * esc;
      let c = d > 0.15 ? hex('#6c84ac') : d < -0.15 ? hex('#90a8c8') : hex('#7e96ba');
      if (nieve) c = d > 0.15 ? hex('#c4d2e6') : hex('#f2f6fc');
      else if (h(x, y, 52) < 0.12) c = b_mez(c, hex('#5a6e98'), 0.5);
      if (!nieve && prof > 0.6) c = b_mez(c, hex('#aac0d8'), (prof - 0.6) * 1.2);
      pset(x, y, c); }
    if (yt < base - 16 * esc) pset(x, yt, hex('#ffffff')); }
  // las lomas cercanas, pardas, con matas de salvia y barrancos
  const cer = (x) => base - (4 + 3 * Math.sin(x * 0.034 + 1) + 2 * Math.sin(x * 0.09 + 3)) * esc - 1;
  for (let x = 0; x < 320; x++) { const yt = Math.round(cer(x)), d = cer(x + 1) - cer(x - 1);
    for (let y = yt; y <= base; y++) { let c = d > 0.1 ? hex('#8a8670') : hex('#a49c7a'); if (y === yt) c = hex('#bcb08a'); if (h(x, y, 53) < 0.2) c = hex('#6e7458'); if ((x + y * 3) % 17 === 0) c = hex('#7a6e56'); pset(x, y, c); } }
  if (cam === 'detalle') { b_detalleFijo(R, hor); return; }
  // los campos en perspectiva: z = 1 / t (t = 0 en el horizonte, 1 abajo del todo); X, la posición lateral real
  const L0 = cam === 'general' ? 0 : -110, R0 = cam === 'general' ? 178 : 40, alto = 180 - hor;
  const arcen = cam === 'general' ? 60 : 50, cuneta = 22;
  const XC = (L0 + R0) / 2 - fx;   // el eje de la carretera
  for (let y = hor; y < 180; y++) { const tt = (y - hor + 0.5) / alto, z = 1 / tt, bruma = Math.max(0, 1 - tt * 3.2) ** 2 * 0.55;
    for (let x = 0; x < 320; x++) { const X = (x - fx) / tt; let c;
      const dl = X - (L0 - fx), dr = (R0 - fx) - X;
      if (dl >= 0 && dr >= 0) {   // el asfalto
        const lat = X - XC, rueda = Math.abs(Math.abs(lat) - 55) < 10 || Math.abs(Math.abs(lat) - 30) < 7;
        c = rueda ? hex('#6c6a6e') : hex('#7a787a');   // el asfalto viejo, blanqueado por el sol; las rodadas, más oscuras
        const n = h(x, y, 41), m = h(Math.floor(X / 6), Math.floor(z * 8), 40); if (n < 0.16) c = hex('#5e5c62'); else if (n > 0.9) c = hex('#9a9894'); if (m < 0.18 && n > 0.4) c = b_mez(c, hex('#5a585e'), 0.5);
        if (Math.abs(lat) < 2.6 && Math.floor(z * 2.2) % 2 === 0) c = tt > 0.05 ? hex('#e8c040') : hex('#b8a050');
        if (dl < 3 || dr < 3) c = h(x, y, 39) < 0.5 ? hex('#8a8272') : hex('#6e6a60');
      } else if (dr < 0 && -dr < arcen) {   // el arcén de grava de la derecha
        c = h(Math.floor(X / 2), Math.floor(z * 20), 42) < 0.5 ? hex('#b4a280') : hex('#a49270'); if (h(x, y, 43) < 0.12) c = hex('#d6c8a6'); if (h(x, y, 44) < 0.08) c = hex('#7e6e56');
      } else if (dl < 0 && -dl < cuneta) {   // la cuneta de la izquierda, con hierbajos
        c = h(x, y, 45) < 0.5 ? hex('#8e8460') : hex('#7a7450'); if (-dl > cuneta * 0.4 && -dl < cuneta * 0.7) c = hex('#6a6446');
      } else {   // las parcelas
        const cx = Math.floor((X + 1000) / 150), cz = Math.floor(z / 2.2), tipo = Math.floor(h(cx, cz, 46) * 4), fl = Math.floor(X / 7) & 1, fz = Math.floor(z * 6) & 1;
        if (tipo === 0) c = fl ? hex('#d8b46a') : hex('#c8a25a');          // rastrojo dorado con surcos que fugan
        else if (tipo === 1) c = fz ? hex('#7a9a4a') : hex('#6a8a40');     // alfalfa de regadío, en franjas
        else if (tipo === 2) c = fl ? hex('#9a7a56') : hex('#86684a');     // tierra arada
        else c = h(Math.floor(X / 4), Math.floor(z * 9), 47) < 0.3 ? hex('#8a8c66') : hex('#b8a87a');   // salvia y tierra
        if (tt > 0.12 && h(Math.floor(X / 2), Math.floor(z * 18), 48) < 0.06) c = b_mez(c, hex('#4e5232'), 0.6);
        if (Math.abs(((X + 1000) % 150) - 0) < 2.5 / Math.max(0.2, tt) * tt * 2 && tt > 0.03) c = b_mez(c, hex('#5e5a3e'), 0.5);   // las lindes
      }
      if (bruma > 0) c = b_mez(c, hex('#b6c4d2'), bruma);
      pset(x, y, c); } }
  // las grietas selladas, los parches y la mancha de aceite del asfalto
  const enRoad = (x, y) => { const tt = (y - hor + 0.5) / alto, X = (x - fx) / tt; return X > L0 - fx + 3 && X < R0 - fx - 3; };
  for (let k = 0; k < 26; k++) { const tt = 0.15 + h(k, 1, 49) ** 0.7 * 0.85, y = Math.round(hor + tt * alto), lat = (h(k, 2, 49) - 0.5) * (R0 - L0) * 0.9, x = Math.round(fx + (XC + lat) * tt);
    let px = x, py = y; for (let i = 0; i < 6 + tt * 18; i++) { if (enRoad(px, py)) pset(px, py, hex('#38363c')); px += h(k, i, 50) < 0.5 ? 1 : -1; py += h(k, i, 54) < 0.6 ? 0 : 1; } }
  for (const [lat, tt, w] of [[-80, 0.72, 22], [40, 0.45, 12], [-20, 0.3, 8]]) { const y = Math.round(hor + tt * alto), x = Math.round(fx + (XC + lat) * tt);
    for (let j = 0; j < w * 0.4; j++) for (let i = 0; i < w; i++) if (enRoad(x + i, y + j) && h(i, j, 55) < 0.85) pset(x + i, y + j, (i + j) % 5 ? hex('#56545a') : hex('#4a484e')); }
  { const tt = 0.58, y = Math.round(hor + tt * alto), x = Math.round(fx + (XC - 30) * tt); for (let j = -3; j <= 3; j++) for (let i = -9; i <= 9; i++) if ((i / 9) ** 2 + (j / 3) ** 2 < 1 && b_b4(x + i, y + j) < 0.7) pset(x + i, y + j, (i + j * 2) % 7 === 0 ? hex('#5a4e6a') : hex('#34303a')); }
  if (cam === 'general') b_generalFijo(R, hor, fx, alto, L0, R0, arcen);
  else b_cercaFijo(R, hor, fx, alto, L0, R0, arcen);
}

// la granja del fondo: granero rojo de tejado a dos aguas quebrado, silo con cúpula, casa blanca con porche y chopos
// lombardos detrás; (x, y) el pie del granero; e la escala
function b_granja(R, x, y, e = 1) {
  const { rect, pset, disco, poligono } = R, Q = (v) => Math.round(v * e);
  // los chopos del cortavientos, altos y estrechos, con luz por la izquierda (los mece b_choposVivos)
  for (let i = 0; i < 9; i++) { const cx = x - Q(22) + Q(i * 8), al = Q(20 + h(i, 1, 56) * 6); for (let j = 0; j < al; j++) { const w = Math.max(1, Math.round(Math.sin((j + 1) / al * Math.PI * 0.9) * Q(3))); for (let ii = -w; ii <= w; ii++) pset(cx + ii, y - j, ii < 0 ? hex('#4e6a3a') : ii === 0 ? hex('#3e5a30') : hex('#2e4626')); if (h(i, j, 57) < 0.3) pset(cx - w + 1, y - j, hex('#7a9a4a')); } }
  // el silo de hormigón con sus aros y su cúpula de chapa
  { const sx = x - Q(10), sw = Q(4), st = y - Q(24); rect(sx - sw - 1, st, sx + sw + 1, y, C.k); for (let i = -sw; i <= sw; i++) { const c = i < -sw / 2 ? hex('#f0e8d8') : i < sw / 3 ? hex('#d0c8b8') : hex('#a49c90'); rect(sx + i, st + 1, sx + i, y, c); } for (let j = st + 4; j < y; j += Q(4)) rect(sx - sw, j, sx + sw, j, hex('#8a8478')); disco(sx, st, sw + 1, C.k); disco(sx, st, sw, hex('#b8c0c8')); rect(sx - sw, st, sx + sw, st + 1, hex('#b8c0c8')); pset(sx - 1, st - sw + 1, C.blanco); }
  // el granero rojo con el tejado gris, las puertas en cruz blancas y el henil
  { const bx0 = x - Q(4), bx1 = x + Q(16), bt = y - Q(12); rect(bx0, bt, bx1, y, C.k); rect(bx0 + 1, bt + 1, bx1 - 1, y, hex('#b03a2e')); rect(bx0 + 1, bt + 1, bx0 + 2, y, hex('#d05a44')); rect(bx1 - 3, bt + 1, bx1 - 1, y, hex('#86281e'));
    for (let xx = bx0 + 3; xx < bx1 - 2; xx += 2) rect(xx, bt + 2, xx, y - 1, hex('#9a3226'));
    const mx = (bx0 + bx1) >> 1; poligono([[bx0 - 1, bt + 1], [bx0 + Q(3), bt - Q(4)], [mx, bt - Q(7)], [bx1 - Q(3), bt - Q(4)], [bx1 + 1, bt + 1]], C.k);
    poligono([[bx0 + 1, bt], [bx0 + Q(3), bt - Q(3)], [mx, bt - Q(6)], [mx, bt]], hex('#9aa0a8')); poligono([[mx, bt - Q(6)], [bx1 - Q(3), bt - Q(3)], [bx1 - 1, bt], [mx, bt]], hex('#6a7078'));
    const dx = mx - Q(3); rect(dx, y - Q(7), dx + Q(6), y, C.blanco); rect(dx + 1, y - Q(7) + 1, dx + Q(6) - 1, y, hex('#5a2018')); R.linea(dx + 1, y - Q(7) + 1, dx + Q(6) - 1, y, C.blanco); R.linea(dx + Q(6) - 1, y - Q(7) + 1, dx + 1, y, C.blanco);
    rect(mx - 1, bt - Q(3), mx + 1, bt - 1, hex('#f0e8d8')); pset(mx, bt - Q(2), hex('#3a2018')); }
  // la casa blanca con el tejado oscuro, el porche y las ventanas que reflejan el cielo
  { const hx0 = x + Q(20), hx1 = x + Q(34), ht = y - Q(8); rect(hx0, ht, hx1, y, C.k); rect(hx0 + 1, ht + 1, hx1 - 1, y, hex('#eeeae0')); rect(hx1 - 2, ht + 1, hx1 - 1, y, hex('#bcb8b0'));
    R.poligono([[hx0 - 1, ht + 1], [(hx0 + hx1) >> 1, ht - Q(5)], [hx1 + 1, ht + 1]], hex('#4a4450')); R.poligono([[hx0 + 1, ht], [(hx0 + hx1) >> 1, ht - Q(4)], [(hx0 + hx1) >> 1, ht]], hex('#6a6470'));
    for (const wx of [hx0 + 2, hx1 - 5]) { rect(wx, ht + 2, wx + 2, ht + 4, hex('#3a5a7a')); pset(wx, ht + 2, hex('#a8c8e8')); }
    rect(hx0, y - 2, hx1, y - 2, hex('#8a8478')); rect(hx0 + 5, y - 4, hx0 + 7, y, hex('#5a4a3a')); rect(hx1 + 1, ht + 2, hx1 + 1, y, hex('#e8e0d0')); }
  // la valla blanca del corral
  for (let xx = x - Q(26); xx < x + Q(40); xx += 3) pset(xx, y - 1, hex('#e8e4dc')); for (let xx = x - Q(26); xx < x + Q(40); xx += 1) pset(xx, y - 2, (xx & 1) ? hex('#d8d4cc') : hex('#bcb6aa'));
}

// el molino de viento de chapa: la torre de celosía (fija; la rueda la pinta b_molinoRueda); (x, y) el pie, al la altura
function b_molinoTorre(R, x, y, al) {
  const c = hex('#6a6a72'); R.linea(x - 3, y, x, y - al, c); R.linea(x + 3, y, x, y - al, c);
  for (let j = 3; j < al; j += 4) { const w = Math.round(3 * (1 - j / al)); R.linea(x - w, y - j, x + w, y - j + 3, hex('#8a8a92')); }
  R.rect(x - 4, y, x - 2, y, hex('#5a5048')); R.rect(x + 1, y - 2, x + 3, y, hex('#7a8a9a'));   // el depósito del agua
}

function b_molinoRueda(R, x, y, t, r = 4) {
  const a0 = t * 2.6; for (let k = 0; k < 12; k++) { const a = a0 + k * Math.PI / 6; R.linea(x, y, Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r), k % 3 ? hex('#c8ccd0') : hex('#8a8e96')); }
  R.rect(x, y, x + 1, y, C.k); const v = Math.round(Math.sin(t * 0.3) * 1); R.linea(x + 1, y, x + 5 + v, y - 1, hex('#8a8e96')); R.rect(x + 4 + v, y - 2, x + 5 + v, y, hex('#a8acb4'));
}

// un poste de teléfono de madera con su cruceta y los aisladores de vidrio verde; (x, y) el pie, al la altura, e grosor
function b_poste(R, x, y, al, e) {
  const w = Math.max(1, Math.round(e)), top = y - al, cw = Math.round(e * 9);
  R.rect(x - w, top, x + w - 1, y, hex('#5a4030')); R.rect(x - w, top, x - w, y, hex('#8a6a48')); if (w > 1) R.rect(x + w - 1, top, x + w - 1, y, hex('#3e2c22'));
  for (let j = top + 3; j < y; j += Math.max(3, Math.round(6 * e))) R.pset(x, j, hex('#3e2c22'));
  const cy = top + Math.max(1, Math.round(2 * e)); R.rect(x - cw, cy, x + cw, cy + Math.max(0, w - 1), hex('#6a4a34')); R.rect(x - cw, cy, x + cw, cy, hex('#8a6a48'));
  for (const f of [-1, -0.45, 0.45, 1]) { const ix = Math.round(x + f * (cw - 1)); R.pset(ix, cy - 1, hex('#4aa878')); if (e > 1.2) R.pset(ix, cy - 2, hex('#a8f0c8')); }
  R.rect(x - w + 1, y, x + w + 1, y, hex('#3e3628'));   // la sombra corta de mediodía
  return [x - cw, x - Math.round(cw * 0.45), x + Math.round(cw * 0.45), x + cw].map((ix) => [ix, cy - 1]);
}

// un hito blanco del arcén con su catadióptrico; (x, y) el pie, al la altura
function b_hito(R, x, y, al) { R.rect(x, y - al, x + Math.max(0, Math.round(al / 6)), y, hex('#e8e4dc')); R.pset(x, y - al + 1, hex('#e04a2a')); R.pset(x + 1, y, hex('#6a5a44')); }

// una mata de salvia gris verdosa con su sombra corta; (x, y) el pie, r el radio
function b_salvia(R, x, y, r) {
  for (let i = -r; i <= r + 1; i++) R.pset(x + i, y + 1, hex('#6e5e44'));
  R.disco(x, y - r + 1, r, hex('#5e6a52')); R.disco(x - 1, y - r, Math.max(1, r - 1), hex('#8a9878')); if (r > 2) R.disco(x - 2, y - r - 1, r - 2, hex('#aab89a'));
  for (let k = 0; k < r * 3; k++) R.pset(x + Math.round((h(k, x, 58) - 0.5) * r * 1.8), y - r + 1 + Math.round((h(k, y, 58) - 0.5) * r * 1.6), h(k, 3, 58) < 0.5 ? hex('#46523e') : hex('#c4d0b0'));
}

// los postes de la general (a la izquierda de la carretera, con lo alto en fuga) y sus cables, en orden de cerca a lejos
const B_POSTES = [0.66, 0.42, 0.27, 0.175, 0.115, 0.075, 0.05, 0.033];

const b_posteGeo = (tt) => { const x = Math.round(104 + (-30 - 104) * tt), y = Math.round(100 + tt * 80), al = Math.round(tt * 92); return [x, y, al, Math.max(0.6, tt * 2.6)]; };

// el resto de la capa fija de la general: la granja, el molino, la vía, los postes, los hitos y las matas
function b_generalFijo(R, hor, fx, alto, L0, R0, arcen) {
  const { rect, pset, linea } = R;
  b_granja(R, 222, hor, 1);
  b_molinoTorre(R, 270, hor, 20);
  // la vía del tren (y 101): balasto y raíles que brillan
  for (let x = 0; x < 320; x++) { pset(x, hor + 1, (x & 1) ? hex('#8a8070') : hex('#6e6658')); if (x % 3 === 0) pset(x, hor + 2, hex('#5a4a3a')); }
  rect(0, hor + 1, 319, hor + 1, hex('#9aa0a8')); for (let x = 0; x < 320; x += 5) pset(x, hor + 1, hex('#d8e0e8'));
  // los postes de teléfono y sus tres cables combados (cada vano cuelga un poco)
  const P = B_POSTES.map((tt) => [tt, b_posteGeo(tt)]);
  const tops = []; for (const [tt, [x, y, al, e]] of P) tops.push(b_poste(R, x, y, al, e));
  for (let i = 0; i < tops.length - 1; i++) for (let c = 0; c < 4; c++) { const [ax, ay] = tops[i][c], [bx, by] = tops[i + 1][c], n = Math.max(2, Math.abs(bx - ax) * 2), sag = 4 * B_POSTES[i];
    for (let s = 0; s <= n; s++) { const u = s / n; pset(Math.round(ax + (bx - ax) * u), Math.round(ay + (by - ay) * u + Math.sin(u * Math.PI) * sag), hex('#2e2a30')); } }
  // del poste más cercano sale el cable hacia la izquierda, fuera del cuadro
  for (let c = 0; c < 4; c++) { const [ax, ay] = tops[0][c]; for (let x = ax; x >= 0; x--) pset(x, Math.round(ay + (ax - x) * 0.25 + Math.sin((ax - x) / 40 * Math.PI) * 2), hex('#2e2a30')); }
  // los hitos del arcén derecho
  for (const tt of [0.36, 0.22, 0.14, 0.09]) { const X = (R0 - fx) + arcen * 0.7, x = Math.round(fx + X * tt), y = Math.round(hor + tt * alto); b_hito(R, x, y, Math.max(2, Math.round(tt * 22))); }
  // matas de salvia y piedras por los campos (más grandes cuanto más cerca)
  for (let k = 0; k < 46; k++) { const tt = 0.06 + h(k, 1, 59) ** 1.4 * 0.9, y = Math.round(hor + tt * alto), X = (h(k, 2, 59) - 0.5) * 900, x = Math.round(fx + X * tt);
    if (x < 0 || x > 319) continue; const dl = X - (L0 - fx), dr = (R0 - fx) - X; if (dl > -26 && dr > -arcen - 4) continue;
    if (y > 140 && x > 140 && x < 290) continue;   // el sitio de los personajes, despejado
    if (h(k, 3, 59) < 0.75) b_salvia(R, x, y, Math.max(1, Math.round(tt * 6))); else { R.disco(x, y - 1, Math.max(1, Math.round(tt * 3)), hex('#8a8070')); pset(x - 1, y - 2, hex('#c8bca8')); } }
  // el borde de la cuneta y el del arcén, con hierbajos
  for (let y = hor + 2; y < 180; y++) { const tt = (y - hor + 0.5) / alto, xa = Math.round(fx + (L0 - fx) * tt), xb = Math.round(fx + (R0 - fx) * tt);
    if (h(y, 1, 60) < 0.5) pset(xa - 1, y, hex('#3e3a34')); if (h(y, 2, 60) < 0.5) pset(xb + 1, y, hex('#6e6250')); }
}

// el resto de la capa fija de la cerca: la granja pequeña a la izquierda, el molino, los hitos, las matas y la vía
function b_cercaFijo(R, hor, fx, alto, L0, R0, arcen) {
  const { rect, pset } = R;
  b_granja(R, 40, hor, 0.75);
  b_molinoTorre(R, 104, hor, 15);
  for (let x = 0; x < 320; x++) { pset(x, hor + 1, (x & 1) ? hex('#8a8070') : hex('#6e6658')); } rect(0, hor + 1, 319, hor + 1, hex('#9aa0a8'));
  for (const tt of [0.5, 0.3, 0.18]) { const X = (R0 - fx) + arcen * 0.8, x = Math.round(fx + X * tt), y = Math.round(hor + tt * alto); b_hito(R, x, y, Math.max(2, Math.round(tt * 22))); }
  for (let k = 0; k < 40; k++) { const tt = 0.06 + h(k, 1, 62) ** 1.3 * 0.9, y = Math.round(hor + tt * alto), X = (h(k, 2, 62) - 0.2) * 700, x = Math.round(fx + X * tt);
    if (x < 0 || x > 319) continue; const dr = (R0 - fx) - X; if (dr > -arcen - 4) continue; if (y > 160 && x > 50 && x < 236) continue;
    if (h(k, 3, 62) < 0.8) b_salvia(R, x, y, Math.max(1, Math.round(tt * 7))); else { R.disco(x, y - 1, Math.max(1, Math.round(tt * 3)), hex('#8a8070')); pset(x - 1, y - 2, hex('#c8bca8')); } }
  // un poste de teléfono lejano a cada lado de la granja, con su cable
  const a = b_poste(R, 14, hor + 2, 22, 0.8), b = b_poste(R, 76, hor + 1, 14, 0.6);
  for (let c = 0; c < 4; c++) { const [ax, ay] = a[c], [bx, by] = b[c]; for (let x = ax; x <= bx; x++) { const u = (x - ax) / Math.max(1, bx - ax); pset(x, Math.round(ay + (by - ay) * u + Math.sin(u * Math.PI) * 2), hex('#2e2a30')); } }
}

// la capa fija del inserto: los campos lejanos y el techo crema del coche de cerca con la moldura cromada y el cristal
function b_detalleFijo(R, hor) {
  const { rect, pset } = R;
  for (let y = hor; y < 136; y++) { const tt = (y - hor) / 18; for (let x = 0; x < 320; x++) { let c = ((Math.floor((x - 40) / (2 + tt * 8)) & 1) ? hex('#c8a85e') : hex('#b8984e')); if (Math.floor((x + 400) / 70) % 3 === 1) c = (y & 1) ? hex('#7a9a4a') : hex('#6a8a40'); c = b_mez(c, hex('#b6c4d2'), Math.max(0, 0.45 - tt * 0.5)); pset(x, y, c); } }
  for (let x = 0; x < 320; x++) pset(x, hor + 3, (x & 1) ? hex('#9aa0a8') : hex('#6e6658'));
  // el techo: una curva suave; el sol de arriba deja una franja blanca y el cielo se refleja en la chapa
  const techo = (x) => 136 + Math.round(((x - 170) / 190) ** 2 * 10);
  for (let x = 0; x < 320; x++) { const y0 = techo(x);
    for (let y = y0; y < 180; y++) { const v = (y - y0) / (162 - y0); let c;
      if (y === y0) c = C.k; else if (v < 0.08) c = C.blanco; else if (v < 0.22) c = b_b4(x, y) < (0.22 - v) * 6 ? C.blanco : hex('#fbf4e0'); else if (v < 0.55) c = hex('#f2e8c8'); else if (v < 0.8) c = b_b4(x, y) < (v - 0.55) * 4 ? hex('#d8caa0') : hex('#f2e8c8'); else c = hex('#c8b890');
      if (v > 0.25 && v < 0.5 && h(x >> 3, 1, 63) < 0.3 && ((x + y) % 23) < 2) c = hex('#e8f0f4');   // el cielo que se refleja
      if (y >= 162) { const g = (y - 162) / 18; c = y < 165 ? (y === 162 ? C.k : y === 163 ? hex('#f4f8ff') : hex('#8a96a8')) : g < 0.4 ? hex('#7aa8d8') : g < 0.7 ? hex('#4a6a90') : hex('#2a3a54'); if (y >= 165 && ((x + y * 0.8) % 40) < 6) c = b_mez(c, C.blanco, 0.5); }
      pset(x, y, c); } }
  // la moldura cromada del canalón y su brillo
  for (let x = 0; x < 320; x++) { const y = techo(x) + 2; pset(x, y, hex('#c8ccd4')); if (x % 9 === 0) pset(x, y, C.blanco); }
  // tres gotas de rocío ya secas y un poco de polvo del camino sobre la chapa
  for (let k = 0; k < 40; k++) { const x = Math.round(h(k, 1, 64) * 320), y = techo(x) + 4 + Math.round(h(k, 2, 64) * 18); if (y < 160) pset(x, y, hex('#d8c8a0')); }
  b_techoObjetos(R);
}

// sobre el techo, junto a la cámara: la funda de cuero abierta (izquierda), la gorra de oficial de la Marina con su funda
// blanca, la cinta negra, la visera de charol y el emblema dorado (sin letras), y la lata redonda de la bobina vacía
function b_techoObjetos(R) {
  const { rect, pset, disco, poligono, linea } = R;
  // la funda de cuero: la caja con sus costuras y la tapa abierta hacia atrás; dentro, terciopelo verde
  for (let i = 0; i < 46; i++) pset(14 + i, 157, b_mez(hex('#c8b890'), C.k, 0.4));
  rect(14, 140, 58, 156, C.k); rect(15, 141, 57, 155, hex('#8a5a32')); rect(15, 141, 57, 142, hex('#b07a48')); rect(55, 141, 57, 155, hex('#5e3a1e'));
  for (let x = 17; x < 55; x += 2) { pset(x, 144, hex('#c89a62')); pset(x, 153, hex('#c89a62')); }
  rect(18, 138, 54, 141, C.k); rect(19, 139, 53, 140, hex('#2e4a32'));
  poligono([[16, 139], [56, 139], [60, 128], [20, 126]], C.k); poligono([[18, 138], [54, 138], [58, 129], [21, 127]], hex('#7a4e2a')); linea(21, 128, 57, 130, hex('#a87446'));
  for (let x = 22; x < 56; x += 2) pset(x, 135, hex('#b07a48'));
  rect(34, 146, 38, 150, hex('#d8c070')); pset(35, 147, C.blanco);   // el cierre de latón
  for (let x = 58; x < 92; x++) pset(x, 152 + Math.round(Math.sin((x - 58) / 34 * Math.PI) * 4), x & 1 ? hex('#6a4224') : hex('#8a5a32'));   // la correa suelta
  // la gorra: la copa blanca abombada, la cinta negra, la visera brillante y el emblema
  { const gx = 236, gy = 156; for (let i = -20; i <= 22; i++) pset(gx + i, gy + 1, b_mez(hex('#c8b890'), C.k, 0.45));
    for (let j = -12; j <= 0; j++) for (let i = -19; i <= 19; i++) { const e = (i / 19) ** 2 + ((j + 5) / 8) ** 2; if (e > 1) continue; pset(gx + i, gy - 9 + j, e > 0.82 ? hex('#c8c8c4') : i < -6 && j < -3 ? C.blanco : j > -2 ? hex('#dcdcd8') : hex('#f2f2ee')); }
    rect(gx - 16, gy - 8, gx + 16, gy - 3, C.k); rect(gx - 15, gy - 7, gx + 15, gy - 4, hex('#1e1e24')); rect(gx - 15, gy - 7, gx + 15, gy - 7, hex('#3a3a46'));
    poligono([[gx - 14, gy - 3], [gx + 18, gy - 3], [gx + 24, gy], [gx - 6, gy + 1]], C.k); poligono([[gx - 12, gy - 2], [gx + 17, gy - 2], [gx + 21, gy], [gx - 4, gy]], hex('#1a1a20')); linea(gx - 8, gy - 2, gx + 16, gy - 2, hex('#6a6a7a'));
    disco(gx, gy - 9, 3, C.k); disco(gx, gy - 9, 2, hex('#d8b040')); pset(gx - 1, gy - 10, hex('#fff0a0')); for (const dx of [-5, -4, 4, 5]) pset(gx + dx, gy - 9 + (Math.abs(dx) - 4), hex('#c8a030'));
    rect(gx - 15, gy - 4, gx + 15, gy - 4, hex('#d8b040')); }
  // la lata redonda de la bobina, vacía y abierta, con la tapa apoyada
  { const lx = 290, ly = 156; for (let j = -5; j <= 5; j++) for (let i = -14; i <= 14; i++) { const e = (i / 14) ** 2 + (j / 5) ** 2; if (e > 1) continue; pset(lx + i, ly - 4 + j, e > 0.8 ? hex('#6a7080') : e > 0.5 ? hex('#b8c0cc') : i < -4 ? hex('#e8eef6') : hex('#9aa2b0')); }
    disco(lx, ly - 4, 2, hex('#5a6070')); rect(lx - 14, ly - 3, lx + 14, ly + 1, hex('#8a92a0')); rect(lx - 14, ly - 3, lx + 14, ly - 3, hex('#d8e0ea')); rect(lx - 14, ly + 1, lx + 14, ly + 1, C.k); }
}

// la vida de la general: tren, tractor, vacas, granjero, molino, chopos, temblor del calor, pájaros del cable,
// rodamundos y rachas de polvo
function b_carreteraVida(R, t) {
  const { rect, pset, linea, disco } = R, hor = 100;
  // el temblor del calor sobre el asfalto, junto al horizonte
  for (let y = hor + 1; y < hor + 6; y++) for (let x = 92; x < 118; x++) { const w = Math.sin(x * 0.7 + t * 9 + y * 2) + Math.sin(x * 0.23 - t * 5); if (w > 1.3) pset(x, y, hex('#a8c0dc')); else if (w > 1.0 && (x + y) & 1) pset(x, y, hex('#8ea6c4')); }
  // el tren de vapor que cruza por la vía con su humo (una pasada cada 48 s; tapa la granja porque va delante)
  { const u = (t / 48 + 0.62) % 1, x0 = Math.round(-90 + u * 520), y = hor + 1;
    for (let k = 0; k < 7; k++) { const x = x0 - k * 11; if (x < -12 || x > 330) continue;
      if (k === 0) { rect(x - 9, y - 5, x, y - 1, hex('#1e1e24')); rect(x - 9, y - 5, x - 6, y - 7, hex('#1e1e24')); rect(x - 2, y - 7, x - 1, y - 5, hex('#1e1e24')); pset(x, y - 3, hex('#fff2b0')); rect(x - 9, y - 1, x, y - 1, hex('#5a5a62')); pset(x - 3, y, hex('#3a3a40')); pset(x - 7, y, hex('#3a3a40')); }
      else { const c = k === 1 ? hex('#2a2a30') : k % 2 ? hex('#a8642e') : hex('#c8b484'); rect(x - 9, y - 5, x - 1, y - 1, c); rect(x - 9, y - 5, x - 1, y - 5, b_mez(c, C.blanco, 0.35)); rect(x - 8, y - 4, x - 2, y - 4, b_mez(c, C.k, 0.3)); pset(x - 8, y, hex('#3a3a40')); pset(x - 2, y, hex('#3a3a40')); } }
    for (let i = 0; i < 9; i++) { const f = ((t * 1.6 + i) % 9) / 9, px = Math.round(x0 - 2 - f * 46), py = Math.round(y - 8 - f * 10 - Math.sin(f * 5) * 1.5), r = 1 + Math.round(f * 3);
      if (px < -6 || px > 326) continue; for (let j = -r; j <= r; j++) for (let ii = -r - 1; ii <= r + 1; ii++) if ((ii / (r + 1)) ** 2 + (j / r) ** 2 < 1 && b_b4(px + ii, py + j) < 1.05 - f) pset(px + ii, py + j, j < 0 ? hex('#f4f4f6') : hex('#c8ccd4')); } }
  // los chopos se mecen (un píxel de copa que va y viene) y el molino gira
  for (let i = 0; i < 9; i++) { const cx = 200 + i * 8, al = Math.round(20 + h(i, 1, 56) * 6), d = Math.round(Math.sin(t * 1.4 + i) * 1); pset(cx + d, hor - al + 1, hex('#4e6a3a')); pset(cx + d, hor - al + 2, hex('#3e5a30')); }
  b_molinoRueda(R, 270, hor - 20, t, 4);
  // tres vacas que pastan en el prado de la izquierda de la granja (cabeza arriba y abajo, y avanzan muy despacio)
  for (let k = 0; k < 3; k++) { const x = Math.round(166 + k * 9 + Math.sin(t * 0.05 + k) * 4), y = hor + 5 + k % 2 * 2, ab = Math.sin(t * 0.8 + k * 2) > 0;
    rect(x, y - 2, x + 4, y - 1, hex('#2a2a2e')); pset(x + 1, y - 2, hex('#f0f0ec')); pset(x + 3, y - 1, hex('#f0f0ec')); pset(x, y, hex('#2a2a2e')); pset(x + 4, y, hex('#2a2a2e')); pset(x - 1, ab ? y : y - 3, hex('#2a2a2e')); pset(x - 1, ab ? y - 1 : y - 2, hex('#2a2a2e')); }
  // el granjero diminuto que va y viene entre la casa y el granero, con su sombrero
  { const u = (Math.sin(t * 0.18) + 1) / 2, x = Math.round(lerp(232, 246, u)), y = hor - 1, p = Math.floor(t * 4) & 1; pset(x, y - 4, hex('#d8b870')); rect(x - 1, y - 5, x + 1, y - 5, hex('#c8a860')); pset(x, y - 3, hex('#3a5a8a')); pset(x, y - 2, hex('#3a5a8a')); pset(x - p, y - 1, hex('#2a3a5a')); pset(x + 1 - p, y, hex('#2a3a5a')); }
  // el tractor que ara el campo de la izquierda, con su nube de polvo
  { const u = (Math.sin(t * 0.07) + 1) / 2, x = Math.round(lerp(14, 70, u)), y = 113, d = Math.cos(t * 0.07) >= 0 ? 1 : -1;
    for (let i = 1; i < 18; i++) { const px = x - d * (i + 3), py = y - 1 - Math.round(Math.sin(i * 0.6 + t * 3) * 0.6) - (i >> 3); if (b_b4(px, py) < 0.8 - i * 0.045) pset(px, py, hex('#d8c49a')); if (i > 5 && b_b4(px, py - 1) < 0.4 - i * 0.02) pset(px, py - 1, hex('#e8dcc0')); }
    rect(x - 2, y - 3, x + 2, y - 1, hex('#c83a2a')); rect(x - 2, y - 3, x + 2, y - 3, hex('#e86a4a')); pset(x + d * 2, y - 5, hex('#3a3a40')); pset(x + d * 2, y - 4, hex('#3a3a40')); disco(x - d, y - 1, 1, hex('#2a2a2e')); pset(x + d * 2, y, hex('#2a2a2e')); pset(x, y - 4, hex('#3a5a8a')); }
  // los pájaros posados en el cable entre el segundo y el tercer poste: de vez en cuando echan a volar y vuelven
  { const [ax, ay] = b_posteGeo(B_POSTES[1]).slice(0, 2), A = b_posteGeo(B_POSTES[1]), Bp = b_posteGeo(B_POSTES[2]);
    const ta = [A[0] + Math.round(9 * A[3] * 0.45), A[1] - A[2] + Math.max(1, Math.round(2 * A[3])) - 1], tb = [Bp[0] + Math.round(9 * Bp[3] * 0.45), Bp[1] - Bp[2] + Math.max(1, Math.round(2 * Bp[3])) - 1];
    for (let k = 0; k < 4; k++) { const u = 0.25 + k * 0.15, x = Math.round(ta[0] + (tb[0] - ta[0]) * u), y = Math.round(ta[1] + (tb[1] - ta[1]) * u + Math.sin(u * Math.PI) * 4 * B_POSTES[1]) - 1, c = (t + k * 0.4) % 14;
      if (c < 11) { pset(x, y, hex('#2a2430')); pset(x, y - 1, hex('#3a3440')); if (Math.sin(t * 3 + k * 2) > 0.8) pset(x + 1, y - 1, hex('#3a3440')); }
      else { const f = (c - 11) / 3, bx = Math.round(x + Math.sin(f * Math.PI) * 14 - f * 2), by = Math.round(y - Math.sin(f * Math.PI) * 10), a = Math.floor(t * 10) & 1; pset(bx, by, hex('#2a2430')); pset(bx - 1, by - a, hex('#2a2430')); pset(bx + 1, by - a, hex('#2a2430')); } } }
  // el rodamundos que cruza la carretera rodando y botando (una vez cada 20 s)
  { const u = ((t + 6) % 20) / 6; if (u < 1) { const x = Math.round(lerp(-10, 180, u)), y = Math.round(160 - Math.abs(Math.sin(u * 14)) * 5), a = t * 9;
      for (let i = 0; i < 4; i++) R.pset(x - 2 - i * 3, 166, b_mez(hex('#4a4a52'), C.k, 0.3));
      for (let k = 0; k < 26; k++) { const an = a + k * 2.4, r = 2 + (k % 4); pset(Math.round(x + Math.cos(an) * r), Math.round(y + Math.sin(an) * r * 0.9), k % 3 ? hex('#a88a5a') : hex('#d8bc84')); } } }
  viento(R, t, { y0: 128, y1: 176, fuerza: 0.5, color: hex('#e8d8b4'), grano: hex('#b8a070') });
}

// la vida de la cerca: el molino, el tren lejano, los chopos de la granja pequeña y las rachas
function b_cercaVida(R, t) {
  const { rect, pset } = R, hor = 134;
  for (let y = hor + 1; y < hor + 5; y++) for (let x = 50; x < 92; x++) { const w = Math.sin(x * 0.6 + t * 9 + y * 2) + Math.sin(x * 0.2 - t * 5); if (w > 1.35) pset(x, y, hex('#a8c0dc')); }
  b_molinoRueda(R, 104, hor - 15, t, 3);
  { const u = (t / 40 + 0.3) % 1, x0 = Math.round(-80 + u * 500), y = hor + 1;
    for (let k = 0; k < 6; k++) { const x = x0 - k * 8; if (x < -10 || x > 330) continue; rect(x - 6, y - 3, x, y - 1, k === 0 ? hex('#1e1e24') : k % 2 ? hex('#a8642e') : hex('#c8b484')); }
    for (let i = 0; i < 6; i++) { const f = ((t * 1.4 + i) % 6) / 6, px = Math.round(x0 - 2 - f * 30), py = Math.round(y - 5 - f * 8), r = 1 + Math.round(f * 2); for (let j = -r; j <= r; j++) for (let ii = -r; ii <= r; ii++) if (ii * ii + j * j <= r * r && b_b4(px + ii, py + j) < 1.05 - f) pset(px + ii, py + j, j < 0 ? hex('#f4f4f6') : hex('#c8ccd4')); } }
  viento(R, t, { y0: 150, y1: 178, fuerza: 0.6, color: hex('#e8d8b4'), grano: hex('#b8a070') });
}

// la vida del inserto: el polvo que tiembla en la luz sobre el techo y el reflejo de una nube que pasa por la chapa
function b_detalleVida(R, t) {
  for (let k = 0; k < 10; k++) { const x = Math.round(((h(k, 1, 65) * 320 + t * (4 + k % 3)) % 330) - 5), y = Math.round(138 + h(k, 2, 65) * 20 + Math.sin(t * 1.3 + k) * 3); R.pset(x, y, hex('#fff8e8')); }
  const rx = Math.round(((t * 6) % 400) - 40); for (let i = 0; i < 26; i++) { const x = rx + i, y = 166 + Math.round(Math.sin(i / 26 * Math.PI) * -2); if (x >= 0 && x < 320) { R.pset(x, y, hex('#c8dcf0')); if (i > 4 && i < 22) R.pset(x, y + 1, hex('#a8c4e0')); } }
}

// las rodadas del coche que se ha salido de la carretera al arcén (general)
function b_rodadas(R) {
  for (const dy of [0, 3]) for (let i = 0; i < 40; i++) { const u = i / 39, x = Math.round(lerp(150, 230, u)), y = Math.round(lerp(126, 147, u) + dy + Math.sin(u * Math.PI) * -2); if ((i & 3) !== 3) R.pset(x, y, hex('#8a7a5e')); }
}

// LA NUBE DE POLVO del coche que se para (p 0–1): bocanadas que crecen, se van a la derecha y se deshacen
function b_polvo(R, t, p, x, y, s) {
  const f = Math.min(1, p * 1.4), fuera = p > 0.55 ? (p - 0.55) / 0.45 : 0;
  for (let k = 0; k < 9; k++) { const u = (k / 9 + f * 0.4) % 1, r = (2 + u * 6 + f * 4) * s, cx = x - 22 * s + k * 5 * s + f * 26 * s + Math.sin(t * 1.5 + k) * 2, cy = y - 2 * s - u * 10 * s - f * 4 * s;
    const dens = (1 - fuera) * (0.9 - u * 0.5) * Math.min(1, p * 4);
    for (let j = Math.floor(cy - r); j <= cy + r; j++) for (let i = Math.floor(cx - r); i <= cx + r; i++) { if (i < 0 || i > 319 || j < 0 || j > 179) continue; const d = Math.hypot(i + 0.5 - cx, j + 0.5 - cy) / r; if (d > 1) continue;
      const a = dens * (1.15 - d); if (a > b_b4(i, j)) R.pset(i, j, j < cy - r * 0.3 ? hex('#efe2c4') : d > 0.7 ? hex('#c4ac84') : hex('#dcc8a2')); } }
}

// las matas de hierba seca de delante (se mecen) y, en la general, el poste de la cerca con su alambre de espino
function b_matasDelante(R, t, cam) {
  const { linea, rect, pset } = R;
  const sitios = cam === 'general' ? [[6, 180, 9], [22, 179, 7], [292, 180, 10], [312, 178, 8], [272, 180, 6]] : [[8, 180, 10], [30, 179, 7], [226, 180, 6]];
  for (const [x, y, s] of sitios) { const n = 4 + (s >> 1);
    for (let i = 0; i < n; i++) { const bx = x + i * 2 - n, hh = Math.round(s * (0.6 + h(i, x, 66) * 0.6)), sw = Math.sin(t * 2.1 + x * 0.05 + i * 0.3) * 2.2;
      linea(bx, y, Math.round(bx + sw + (i - n / 2) * 0.8), y - hh, i % 3 === 0 ? hex('#f0d090') : i % 3 === 1 ? hex('#b8944c') : hex('#8a6e3a')); pset(Math.round(bx + sw + (i - n / 2) * 0.8), y - hh - 1, hex('#e8c878')); } }
  if (cam !== 'general') return;
  // el poste de la cerca, de madera gris agrietada, con el alambre de espino que sale hacia la izquierda y hacia abajo
  rect(300, 132, 306, 180, C.k); rect(301, 133, 305, 180, hex('#8a8478')); rect(301, 133, 302, 180, hex('#b8b2a4')); rect(305, 133, 305, 180, hex('#5e584e'));
  for (let y = 138; y < 180; y += 7) pset(303, y, hex('#4e4840')); rect(300, 131, 306, 132, hex('#6e685e'));
  for (const wy of [140, 154, 168]) { for (let x = 260; x < 301; x++) { const y = Math.round(wy + (301 - x) * 0.12 + Math.sin((301 - x) / 40 * Math.PI) * 1.5); pset(x, y, hex('#5a5a62')); if (x % 6 === 0) { pset(x, y - 1, hex('#8a8a92')); pset(x, y + 1, hex('#8a8a92')); } } for (let x = 307; x < 320; x++) pset(x, wy, hex('#5a5a62')); }
  if (Math.sin(t * 1.7) > 0.7) pset(284, 142, C.blanco);   // un destello del sol en el alambre
}

// el perfil del coche de 1952 en unidades (u hacia el morro, v hacia arriba desde el suelo): devuelve qué pieza hay en
// (u, v) o 0; pu, la puerta del conductor abierta (0–1), y ca, el coseno de su giro
const b_altoCuerpo = (u) => u > 22 ? 13 - ((u - 22) / 4.2) ** 2 * 5.5 : u >= -12 ? 13 : u >= -22 ? 12.6 - ((-12 - u) / 10) ** 2 * 1 : 11.6 - ((-22 - u) / 4.2) ** 2 * 4.5;

const b_bajoCuerpo = (u) => Math.abs(u) <= 22 ? 3.6 : 3.6 + ((Math.abs(u) - 22) / 4.5) ** 2 * 3;

const b_techo = (u) => u < -17 || u > 9.5 ? -1 : u < -9 ? 13 + 8.5 * Math.sin((u + 17) / 8 * Math.PI / 2) : u <= 2.5 ? 21.5 - ((u + 3) / 12) ** 2 * 0.8 : 21.5 - (u - 2.5) / 7 * 8.5;

function b_cocheForma(u, v, pu, ca) {
  // la puerta del conductor abierta: su silueta se acorta hacia la bisagra (u 8,4) y deja ver el interior
  if (pu > 0 && u >= -4.6 && u <= 8.4 && v >= 3.6 && v < 21) {
    const ud = 8.4 - (8.4 - u) / ca;   // el punto de la puerta que se ve aquí
    if (ud >= -4.6) { const c = b_cocheFormaBase(ud, v); if (c && c !== 'techo') return c === 'cuerpo' || c === 'luz' ? 'puertaA' : c === 'cristal' ? 'cristalA' : c; }
    const c0 = b_cocheFormaBase(u, v); if (c0 === 'cuerpo' || c0 === 'cristal' || c0 === 'cromo' || c0 === 'junta' || c0 === 'luz') return b_cocheInterior(u, v);
    return c0;
  }
  return b_cocheFormaBase(u, v);
}

// lo que se ve por el hueco de la puerta abierta: el asiento corrido rojo, el volante color marfil, el salpicadero
function b_cocheInterior(u, v) {
  const dv = Math.hypot(u - 5, v - 13.4);
  if (dv > 1.3 && dv < 2.1) return 'volante';
  if (u > 6.4 && v > 10.6 && v < 14) return 'tablero';
  if (u > 3 && u < 6 && Math.abs((v - 8) - (u - 3) * 1.6) < 0.6 && v < 12) return 'tablero';   // la columna del volante
  if (u < -1 && v > 6.6 && v < 13.6 - Math.max(0, u + 2.5) * 0.5) return 'respaldo';
  if (u < 4.2 && v > 6.2 && v < 8.6) return 'asiento';
  if (v < 6.4) return 'suelo';
  return 'interior';
}

function b_cocheFormaBase(u, v) {
  if (v < 0) return 0;
  // las ruedas: delante, a la vista; detrás, tapada por la falda del guardabarros por encima de v 3,6
  const dF = Math.hypot(u - 16, v - 5), dR = Math.hypot(u + 15, v - 5);
  if (dF <= 5.1) return dF > 4.2 ? 'neum' : dF > 3 ? 'banda' : dF > 1.9 ? 'neum' : dF > 0.8 ? 'tapa' : 'buje';
  if (dR <= 5.1 && v < 3.6) return dR > 4.2 ? 'neum' : dR > 3 ? 'banda' : 'neum';
  // los parachoques cromados
  if (Math.abs(u) >= 23 && Math.abs(u) <= 27.6 && v >= 2.6 && v <= 6.6 && !(Math.abs(u) > 27 && (v < 3.2 || v > 6))) return 'cromo';
  // el adorno del capó
  if (u >= 20.4 && u <= 22.6 && v > 13 && v <= 13 + (u - 20.4) * 0.75 && v < 14.6) return 'cromo';
  const top = b_altoCuerpo(u), bot = b_bajoCuerpo(u);
  if (Math.abs(u) <= 26.4 && v >= bot && v <= top) {
    if (dF < 6.4 && v < 9) return 'hueco';
    if (Math.hypot(u - 24.2, v - 10) < 1.7) return Math.hypot(u - 24.2, v - 10) < 1 ? 'faro' : 'cromo';
    if (u <= -24.6 && v >= 8.2 && v <= 11) return 'piloto';
    if (v >= 8.5 && v <= 9.4 && u >= -21 && u <= 19.5) return 'cromo';
    if (v >= 11.1 && v <= 11.8 && ((u >= -3.8 && u <= -2.4) || (u >= -15.2 && u <= -13.8))) return 'cromo';
    if ((Math.abs(u + 4.6) < 0.35 || Math.abs(u - 8.4) < 0.35 || Math.abs(u + 16.2) < 0.35) && v > 4.4) return 'junta';
    if (u > 22 && u < 26 && v > 6.4 && v < 8.2) return 'cromo';   // la rejilla que asoma por el morro
    return v > top - 1.2 ? 'luz' : 'cuerpo';
  }
  // la cabina: el techo crema y las ventanillas
  const rt = b_techo(u);
  if (rt > 0 && v > 13 && v <= rt) {
    const dentro = v <= Math.min(b_techo(u - 1.1), b_techo(u + 1.1)) - 1.1 && v > 14.1 && u > -14.5 && u < 8.4;
    if (dentro) { if ((u > -5.3 && u < -4) || (u > 4.9 && u < 5.7)) return 'cromo'; return 'cristal'; }
    if (v <= Math.min(b_techo(u - 0.6), b_techo(u + 0.6)) - 0.5 && v > 13.6 && u > -15.1 && u < 9) return 'cromo';
    return 'techo';
  }
  return 0;
}

// el color de cada pieza del coche, con luz de arriba a la izquierda, el horizonte reflejado y los brillos
const B_VERDE = ['#2e6a5c', '#3e8a78', '#5aae98', '#7cc8b2', '#aee4d4', '#dcf6ee'].map(hex);

const B_CREMA = ['#b8a880', '#d8c8a0', '#f2e8c8', '#fffaf0'].map(hex);

function b_cocheColor(c, u, v, X, Y, s) {
  const q = b_b4(X, Y);
  switch (c) {
    case 'cuerpo': { let l = v > 10 ? 3 : v > 9.4 ? 2 : v > 7.6 ? 1 : v > 5.6 ? 3 : 2; if (v < 4.8) l = 1; if (Math.abs(u) > 23.5) l = Math.max(0, l - 1); if (v > 7.6 && v < 8.5 && q < 0.5) l = 1; if (Math.abs(u - 16) < 7 && v < 10 && v > 8.9) l = 4; return B_VERDE[l]; }
    case 'luz': return v > b_altoCuerpo(u) - 0.5 ? B_VERDE[5] : B_VERDE[4];
    case 'puertaA': return v > 9.4 ? B_VERDE[1] : B_VERDE[0];
    case 'techo': { const rt = b_techo(u); return v > rt - 0.7 ? B_CREMA[3] : u < -9 ? (q < 0.4 ? B_CREMA[1] : B_CREMA[2]) : B_CREMA[2]; }
    case 'cristal': case 'cristalA': { const rt = Math.min(b_techo(u), 20.5), f = (rt - v) / 6; if (((u * 0.9 + v) % 8 + 8) % 8 < 1.3) return hex('#eef8ff'); const cc = f < 0.3 ? hex('#a8d0f0') : f < 0.6 ? hex('#6a9ac8') : hex('#3e5e84'); return c === 'cristalA' ? b_mez(cc, C.k, 0.35) : cc; }
    case 'cromo': { const f = (v % 3) / 3; return f > 0.7 ? C.blanco : f > 0.4 ? hex('#d8e4f2') : f > 0.2 ? hex('#8a96a8') : hex('#5a5048'); }
    case 'neum': return v > 7.5 ? hex('#3a3a42') : hex('#1e1e22');
    case 'banda': return v > 6 ? C.blanco : hex('#dcdcd6');
    case 'tapa': return u - 16 < 0 && v > 5 ? C.blanco : hex('#b8c0cc');
    case 'buje': return hex('#6a7280');
    case 'hueco': return hex('#141418');
    case 'faro': return hex('#fff8d8');
    case 'piloto': return v > 10 ? hex('#ff7a6a') : hex('#c82a2a');
    case 'junta': return B_VERDE[0];
    case 'asiento': return v > 8 ? hex('#e0685a') : hex('#a83a34');
    case 'respaldo': return (((u + 30) * 1.2) % 1.6) < 0.45 ? hex('#8a2a2a') : u > -1.8 ? hex('#a83a34') : hex('#c84a44');
    case 'tablero': return v > 13.2 ? hex('#6a5a4a') : hex('#3a2a24');
    case 'suelo': return hex('#2a2224');
    case 'volante': return v > 13.6 ? hex('#fff6e0') : hex('#d8ccb0');
    case 'interior': return v > 17 ? hex('#d8d0b8') : hex('#5a3a34');
  }
  return C.k;
}

// la cola de la película del gag 2: sale disparada de la ranura (x, y) y aletea como una serpentina, con su borde
// claro, el cuerpo ámbar oscuro, las perforaciones y unas rayas de golpe al salir
function b_colaPelicula(R, x, y, t, fin, s, d) {
  const sale = Math.min(1, fin / 0.3), Lm = 22 * s, L = Lm * sale, paso = 0.5, w = Math.max(1, 1.1 * s), cae = fin > 0.3 ? Math.min(1, (fin - 0.3) / 0.4) : 0;
  let px = x, py = y;
  const pts = [];
  for (let l = 0; l <= L; l += paso) { const k = l / Lm, base = -Math.PI / 2 - d * (0.55 + k * (0.5 + cae * 0.9)), ang = base + Math.sin(l / (2.2 * s) - t * 12) * (0.25 + 0.55 * k);
    px += Math.cos(ang) * paso; py += Math.sin(ang) * paso; pts.push([px, py, ang, l]); }
  for (const [qx, qy, a, l] of pts) { const nx = -Math.sin(a), ny = Math.cos(a), tw = Math.cos(l / (3 * s) - t * 9);   // el giro de la cinta: se ve de canto o de plano
    const ww = w * (0.35 + 0.65 * Math.abs(tw));
    for (let e = -ww; e <= ww; e += 0.5) { const XX = Math.round(qx + nx * e), YY = Math.round(qy + ny * e), borde = Math.abs(e) > ww - 0.6;
      R.pset(XX, YY, borde ? (tw > 0 ? hex('#d8a860') : hex('#8a5a2a')) : tw > 0 ? hex('#5a3418') : hex('#3a200e')); }
    if (s > 1 && Math.abs(tw) > 0.5 && (Math.round(l / paso) % Math.max(2, Math.round(1.6 * s / paso))) === 0) R.pset(Math.round(qx + nx * ww * 0.55), Math.round(qy + ny * ww * 0.55), hex('#f0e6d0')); }
  if (pts.length) { const [ex, ey] = pts[pts.length - 1]; R.disco(Math.round(ex), Math.round(ey), Math.max(0, Math.round(w * 0.6)), hex('#d8a860')); }
  // las rayas del golpe al salir
  if (fin > 0.05 && fin < 0.4) for (const [dx, dy] of [[-1, -1], [-1.4, -0.2], [-0.4, -1.5]]) { const L2 = 3 * s, ox = x + dx * d * 2 * s, oy = y + dy * 2 * s; R.linea(Math.round(ox), Math.round(oy), Math.round(ox + dx * d * L2), Math.round(oy + dy * L2), C.blanco); }
}

// la paleta propia de las oficinas: la CIA (crema, oliva, acero verde gris, linóleo, baquelita) y el cuarto oscuro
const O52 = pal({
  techo: '#ddd4b8', techoS: '#c4b99a', techoL: '#ece4cc', crema: '#e6d8ae', cremaS: '#d0c092', cremaL: '#f2e8cc',
  oliva: '#7a7e5a', olivaS: '#565b3d', olivaL: '#959a70', olivaD: '#3e422c', madera: '#6e4226', maderaS: '#47291a', maderaL: '#946038',
  linoA: '#bcb088', linoB: '#958f68', linoS: '#6e6b4c', linoL: '#d6cca4', acero: '#8a978c', aceroS: '#5e6b62', aceroD: '#3e4842', aceroL: '#b6c2b4',
  papel: '#f2ecda', papelS: '#cfc6aa', manila: '#dcbe76', manilaS: '#ac8e4a', laton: '#c8a040', latonL: '#f0d070',
  cielo0: '#5e98d4', cielo1: '#84b6e4', cielo2: '#b0d4f0', nubeL: '#ffffff', nube: '#e4ecf4', nubeS: '#b4c4d8',
  arbol0: '#2a5228', arbol1: '#407a36', arbol2: '#64a246', piedra: '#ece6d6', piedraS: '#bab3a0', lejos: '#9eb6cc', lejosS: '#86a0b8',
  corcho: '#b88a52', corchoS: '#8a6236', corchoL: '#d0a26a', rojo: '#c8302a', rojoL: '#f06a50', rojoS: '#8a1e1a',
  esmeril: '#cfd2c4', esmerilS: '#aeb2a2', baq: '#1e1e24', baqL: '#50505e', baqS: '#0c0c10', marfil: '#ece4cc', sombraMesa: '#3a3428',
  mapaMar: '#9fc0c4', mapaMarS: '#82a6ae', mapaMarL: '#bcd6d4', mapaFuera: '#d6cdb2', mapaFueraS: '#bdb398', rio: '#4a86b8',
  est0: '#e8d49a', est1: '#d8e0a4', est2: '#ecc0a0', est3: '#c4d8b4', est4: '#e4c8d4', estS: '#8a7a5a',
  hierro: '#5a5e5a', hierroL: '#8a908a', hierroS: '#3a3e3a', cristal: '#c8dce8', vidrio: '#a8c8dc',
  // el cuarto oscuro, bajo la luz roja
  lPared: '#3e1e20', lParedS: '#2c1416', lParedL: '#52282a', lJunta: '#241012', lTecho: '#1c0c0e', lTechoL: '#2a1416',
  lMesa: '#5e3022', lMesaS: '#3c1c14', lMesaL: '#82462e', lMetal: '#4e4242', lMetalS: '#302626', lMetalL: '#7e6460',
  lSuelo: '#2c1818', lSueloS: '#1c0e0e', lSueloL: '#3e2222', rojoLuz: '#ff4a2a', rojoLuzL: '#ffb08a', rojoHalo: '#8a2a20', rojoHalo2: '#5e2018',
  verdeLum: '#7aff9a', ambar: '#e8a040', luzBlanca: '#fff6dc', mesaLuz: '#e4eef2', mesaLuzS: '#b8c8d0',
  negativo: '#5a3a1e', negativoL: '#a8783e', lata: '#8a7a6a', lataL: '#c0ac98', lataS: '#4e4038', bote: '#6a2e12', boteL: '#a85a2a',
  moviola: '#4a5048', moviolaS: '#2e322c', moviolaL: '#727a6e', moviolaD: '#1a1c18', bobina: '#a8aeb4', bobinaS: '#6a7076', bobinaL: '#e0e4e8', pelicula: '#3a2414',
  filmCielo0: '#6e8eae', filmCielo1: '#98b2c8', filmCielo2: '#c4d2d8', filmS: '#4a6280',
});

const c_ofCache = new WeakMap();

// un fondo fijo que se pinta una vez en su búfer (R.nuevo) y se copia en cada fotograma
function c_ofFijo(R, clave, dibuja) {
  let m = c_ofCache.get(R); if (!m) c_ofCache.set(R, (m = {}));
  if (!m[clave]) { const b = R.nuevo(), prev = R.usar(b); dibuja(); R.usar(prev); m[clave] = b; }
  R.copiar(m[clave]);
}

// mezcla de dos colores (k 0–1) y aclarado/oscurecido de un píxel ya pintado
function c_ofMezcla(a, b, k) { let r = 0; for (const s of [0, 8, 16]) r |= Math.round(((a >>> s) & 255) * (1 - k) + ((b >>> s) & 255) * k) << s; return (r | 0xff000000) >>> 0; }

function c_ofTinte(R, x, y, c, k) { if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, c_ofMezcla(R.pget(x, y), c, k)); }

// qué teléfonos saltan y con qué fuerza (el gag 3): lista de fuerzas por índice
function c_ofSaltos(t, o) {
  const f = o.salta ?? 1, out = [0, 0, 0, 0];
  if (Array.isArray(o.suena)) { for (const i of o.suena) out[i] = f; return out; }
  const u = o.telefonos ?? 0;
  if (u <= 0) return out;
  if (u < 0.3) out[0] = 0.55; else if (u < 0.45) {} else if (u < 0.75) out[1] = 0.6;
  else { const v = 0.6 + Math.min(1, (u - 0.75) / 0.2) * 0.4; for (let i = 0; i < 4; i++) out[i] = v; }
  return out;
}

// · el mapa de Estados Unidos (sin letras): el contorno (lon, lat), los Grandes Lagos, los ríos y los «estados» (los
//   centros aproximados, con los que se reparte la tierra en zonas de color pastel, como un mapa escolar)
const c_ofUSA = [[-124.7, 48.4], [-123.9, 46.2], [-124.1, 43], [-124.3, 40.4], [-123.6, 38.9], [-122.5, 37.8], [-121.9, 36.6], [-120.6, 34.6], [-118.4, 34], [-117.1, 32.5],
  [-114.7, 32.7], [-111, 31.3], [-108.2, 31.3], [-106.5, 31.8], [-104.5, 29.6], [-103, 29], [-101.4, 29.8], [-99.5, 27.5], [-97.4, 25.9], [-97.4, 27.8],
  [-95, 29.3], [-93.8, 29.7], [-91, 29.2], [-89.2, 29.1], [-89.6, 30.2], [-88, 30.4], [-86.5, 30.4], [-84.3, 30], [-83, 29], [-82.7, 27.5], [-81.7, 25.9],
  [-80.4, 25.2], [-80, 26.8], [-80.6, 28.5], [-81.4, 30.7], [-80.9, 32], [-79, 33.6], [-77.9, 34], [-75.5, 35.2], [-76, 37], [-75.9, 37.9], [-75, 38.8],
  [-74, 40.5], [-72, 41], [-70, 41.6], [-70.5, 42.7], [-70.7, 43.3], [-69, 44], [-67, 44.8], [-67.8, 47.1], [-69.2, 47.4], [-70.6, 45.6], [-71.5, 45],
  [-74.9, 45], [-76.5, 44.2], [-79.1, 43.3], [-79, 42.8], [-80.4, 42.2], [-83, 41.8], [-82.5, 43], [-82.4, 45.3], [-84.5, 46.5], [-88, 48.2], [-89.6, 48],
  [-95, 49], [-123.3, 49]];

const c_ofLagos = [[[-92, 46.7], [-90, 46.6], [-87, 46.5], [-84.6, 46.5], [-85, 47], [-86.5, 47.6], [-88.5, 47.9], [-90, 47.3]],
  [[-87.5, 41.7], [-86.5, 42.2], [-86.3, 43.6], [-85.6, 45.4], [-85.1, 46], [-86.8, 45.9], [-87.6, 45], [-87.8, 43]],
  [[-83.6, 43.6], [-82.5, 43.1], [-81.6, 44], [-81.3, 45.3], [-82.7, 46], [-84.5, 45.9], [-84, 45], [-83.4, 44.2]],
  [[-83.4, 41.7], [-82.5, 41.5], [-80.5, 42.1], [-78.9, 42.8], [-79.5, 42.9], [-81.5, 42.6]],
  [[-79.8, 43.3], [-78, 43.4], [-76.2, 43.5], [-76.5, 44], [-78.5, 43.9]]];

const c_ofRios = [[[-95.2, 47.2], [-93.5, 45], [-91.2, 43.5], [-90.6, 41.5], [-90.2, 38.7], [-89.3, 36.8], [-90.2, 35], [-91.1, 33], [-91.3, 31.2], [-90.1, 29.95]],
  [[-111.5, 46], [-108.5, 47.6], [-104, 48], [-101, 47.3], [-100.4, 45], [-97.4, 42.8], [-95.9, 41.2], [-94.6, 39.1], [-92.2, 38.6], [-90.2, 38.8]],
  [[-80, 40.4], [-81.6, 39.3], [-82.9, 38.7], [-84.5, 39.1], [-85.8, 38.3], [-87.6, 37.9], [-89.1, 37]],
  [[-106.5, 39.5], [-104.8, 38.3], [-102, 38], [-99.3, 37.7], [-96.5, 36.2], [-94.4, 35.4], [-91.2, 33.9]],
  [[-109.2, 40.1], [-109.7, 38.2], [-111.2, 36.8], [-113.6, 36.1], [-114.6, 34.9], [-114.7, 32.7]],
  [[-106.6, 37.7], [-106.7, 35.1], [-106.9, 32.5], [-104.5, 29.6], [-101.4, 29.8], [-99.5, 27.5], [-97.3, 25.95]],
  [[-117, 47.5], [-119.3, 46.2], [-121.2, 45.6], [-123.8, 46.2]]];

const c_ofEstados = [[-120.5, 47.4], [-120.5, 43.9], [-119.5, 37.2], [-116.6, 39.3], [-114.6, 44.4], [-109.6, 47], [-107.5, 43], [-111.7, 39.3], [-111.7, 34.3], [-105.5, 39],
  [-106, 34.4], [-100.5, 47.5], [-100.2, 44.4], [-99.8, 41.5], [-98.4, 38.5], [-97.5, 35.6], [-99, 31.4], [-94.3, 46.3], [-93.5, 42], [-92.5, 38.4], [-92.4, 34.9],
  [-92, 31], [-89.8, 44.6], [-89.2, 40], [-84.7, 43.6], [-86.3, 39.9], [-82.8, 40.3], [-85.3, 37.5], [-86.3, 35.8], [-89.7, 32.7], [-86.8, 32.8], [-83.4, 32.7],
  [-81.7, 28.6], [-80.9, 33.9], [-79.4, 35.5], [-78.8, 37.5], [-80.6, 38.6], [-77.6, 40.9], [-75.5, 42.9], [-72.7, 44], [-71.6, 43.7], [-69.2, 45.4], [-71.8, 42.3],
  [-72.7, 41.6], [-74.5, 40.1], [-76.8, 39], [-75.5, 39]];

function c_ofDentro(px, py, pts) { let d = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) d = !d; } return d; }

// la proyección del mapa en su rectángulo (escala uniforme, centrado, con margen de mar)
function c_ofProy(x0, y0, x1, y1) {
  const m = 3, s = Math.min((x1 - x0 - 2 * m) / (59 * 0.8), (y1 - y0 - 2 * m) / 25.4), ox = (x0 + x1) / 2 - 59 * 0.8 * s / 2, oy = (y0 + y1) / 2 - 25.4 * s / 2;
  return { s, f: ([lo, la]) => [ox + (lo + 125) * 0.8 * s, oy + (49.6 - la) * s], inv: (x, y) => [(x - ox) / (0.8 * s) - 125, 49.6 - (y - oy) / s] };
}

// el mapa (solo el papel: mar, tierra de los vecinos, estados de colores, costa, lagos y ríos) en [x0, y0, x1, y1];
// o.suave: desenfocado (sin contornos negros, con menos contraste: el mapa del fondo en la vista de cerca)
function c_ofMapa(R, x0, y0, x1, y1, o = {}) {
  const P = O52, pr = c_ofProy(x0, y0, x1, y1), pts = c_ofUSA.map(pr.f), lagos = c_ofLagos.map((l) => l.map(pr.f)), est = c_ofEstados.map(pr.f), W = x1 - x0 + 1, H = y1 - y0 + 1;
  const col = [P.est0, P.est1, P.est2, P.est3, P.est4], ids = new Int16Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const px = x0 + x + 0.5, py = y0 + y + 0.5; let id = -1;
    if (c_ofDentro(px, py, pts) && !lagos.some((l) => c_ofDentro(px, py, l))) { let best = 1e9; for (let k = 0; k < est.length; k++) { const d = (px - est[k][0]) ** 2 + (py - est[k][1]) ** 2; if (d < best) { best = d; id = k; } } }
    else { const [lo, la] = pr.inv(px, py); const canada = la > 48.95 && lo < -67.3 && !c_ofDentro(px, py, pts), ontario = la > 41.6 && lo > -95 && lo < -74.8 && !lagos.some((l) => c_ofDentro(px, py, l)) && la > 42 + (lo < -80 ? 0 : 1.2);
      const mexico = la < 32.6 && lo > -117.1 + (32.5 - la) * 0.85 && lo < -97.4 && la < 31.8 + (lo + 111) * 0.0 + (lo < -106.5 ? 1 : 0);
      id = (canada || ontario || mexico) ? -2 : -1; if (lagos.some((l) => c_ofDentro(px, py, l))) id = -3; }
    ids[y * W + x] = id;
  }
  const g = (x, y) => (x < 0 || y < 0 || x >= W || y >= H) ? -1 : ids[y * W + x];
  const suave = !!o.suave;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const id = g(x, y), X = x0 + x, Y = y0 + y, n = h(X, Y, 560);
    let c;
    if (id >= 0) {
      const tierra = (a) => a >= 0, borde = !tierra(g(x - 1, y)) || !tierra(g(x + 1, y)) || !tierra(g(x, y - 1)) || !tierra(g(x, y + 1));
      const limite = (g(x + 1, y) >= 0 && g(x + 1, y) !== id) || (g(x, y + 1) >= 0 && g(x, y + 1) !== id);
      c = col[(id * 3 + (id >> 2)) % 5];
      if (n < 0.12) c = c_ofMezcla(c, P.estS, 0.12); else if (n > 0.9) c = c_ofMezcla(c, C.blanco ?? P.papel, 0.25);
      // relieve de las Rocosas y los Apalaches: rayitas de sombra
      const [lo] = pr.inv(X, Y); if (((lo > -115 && lo < -105) || (lo > -84 && lo < -77 && Y > y0 + H * 0.3)) && h(X >> 1, Y, 561) < 0.18) c = c_ofMezcla(c, P.estS, 0.35);
      if (limite) c = suave ? c_ofMezcla(c, P.estS, 0.25) : ((X + Y) % 2 ? c_ofMezcla(c, P.estS, 0.55) : c);
      if (borde) c = suave ? c_ofMezcla(c, P.mapaMarS, 0.5) : P.estS;
    } else if (id === -2) { c = n < 0.15 ? P.mapaFueraS : P.mapaFuera; if (g(x - 1, y) === -1 || g(x + 1, y) === -1 || g(x, y - 1) === -1 || g(x, y + 1) === -1) c = suave ? P.mapaFueraS : P.estS; }
    else {
      // el mar y los lagos: el azul pálido con las rayas de costa (más cerca de tierra, más marcadas)
      let cerca = false; for (const [dx, dy] of [[2, 0], [-2, 0], [0, 2], [0, -2], [3, 2], [-3, -2]]) if (g(x + dx, y + dy) !== -1 && g(x + dx, y + dy) !== -3 || (id === -3 && g(x + dx, y + dy) >= 0)) cerca = true;
      c = id === -3 ? P.mapaMarS : P.mapaMar;
      if (cerca && (Y % 2 === 0)) c = suave ? c_ofMezcla(c, P.mapaMarS, 0.6) : P.mapaMarS;
      else if (!cerca && (Y % 4 === 0) && h(X >> 2, Y, 562) < 0.5) c = P.mapaMarL;
    }
    R.pset(X, Y, c);
  }
  // los ríos
  for (const rio of c_ofRios) { const q = rio.map(pr.f); for (let i = 0; i + 1 < q.length; i++) R.linea(Math.round(q[i][0]), Math.round(q[i][1]), Math.round(q[i + 1][0]), Math.round(q[i + 1][1]), suave ? c_ofMezcla(P.rio, P.est1, 0.4) : P.rio); }
  return pr;
}

// las posiciones de las chinchetas (dentro de la tierra, más en el este y en el oeste, como los avistamientos de 1952)
const c_ofPosCache = new Map();

function c_ofPosChinchetas(x0, y0, x1, y1, n = 64) {
  const clave = [x0, y0, x1, y1, n].join(','); if (c_ofPosCache.has(clave)) return c_ofPosCache.get(clave);
  const pr = c_ofProy(x0, y0, x1, y1), pts = c_ofUSA.map(pr.f), out = [];
  for (let k = 0; out.length < n && k < 4000; k++) {
    const lo = -123 + h(k, 1, 563) * 55, la = 26 + h(k, 2, 563) * 22.5, p = pr.f([lo, la]);
    if (!c_ofDentro(p[0], p[1], pts)) continue;
    if (lo > -100 && lo < -90 && h(k, 3, 563) < 0.5) continue;
    out.push([Math.round(p[0]), Math.round(p[1])]);
  }
  c_ofPosCache.set(clave, out);
  return out;
}

// las chinchetas rojas (u 0–1: cuántas están clavadas); la última cae con un saltito. o.suave: discos blandos
function c_ofChinchetas(R, x0, y0, x1, y1, u, t, o = {}) {
  if (u <= 0) return;
  const pos = c_ofPosChinchetas(x0, y0, x1, y1, o.n ?? 64), n = Math.round(Math.min(1, u) * pos.length), P = O52;
  R.recorte([x0, y0, x1, y1]);
  for (let i = 0; i < n; i++) {
    const [x, y] = pos[i], nueva = i === n - 1 && u < 1, b = nueva ? Math.round(Math.abs(Math.sin(t * 9)) * 2) : 0;
    if (o.suave) { R.disco(x, y, 2.2, c_ofMezcla(P.rojo, P.est1, 0.35)); R.disco(x, y, 1.4, P.rojo); R.pset(x - 1, y - 1, P.rojoL); }
    else { R.pset(x + 1, y + 1, P.estS); R.pset(x, y - b, P.rojo); R.pset(x + 1, y - b, P.rojoS); R.pset(x, y - 1 - b, P.rojoL); R.pset(x + 1, y - 1 - b, P.rojo); }
  }
  R.recorte(null);
}

// · piezas de mobiliario de 1952
// una ventana de guillotina vista desde dentro (x0..x1, y0..y1 el hueco): fuera, el verano de Washington (cielo tramado,
// nubes de tres tonos a dos velocidades, una cúpula blanca y tejados a lo lejos, árboles que se mecen, la bandera que ondea
// y pájaros), recortado al cristal; el marco blanco, el travesaño de la guillotina, la persiana veneciana a medio bajar
// (o.persiana: las lamas que baja, 0–1), los reflejos y el alféizar con su planta (o.planta)
function c_ofVentana(R, t, x0, y0, x1, y1, o = {}) {
  const P = O52, { rect, pset, linea, disco } = R, k0 = o.k ?? 0;
  R.recorte([x0, y0, x1, y1]);
  for (let y = y0; y <= y1; y++) { const v = (y - y0) / (y1 - y0); for (let x = x0; x <= x1; x++) { const d = v + (h(x, y, 570) - 0.5) * 0.18; pset(x, y, d < 0.33 ? P.cielo0 : d < 0.66 ? P.cielo1 : P.cielo2); } }
  // nubes (lejanas despacio, cercanas más deprisa), con su sombra abajo y su luz arriba
  for (let k = 0; k < 4; k++) { const vel = k < 2 ? 1.2 : 2.6, w = k < 2 ? 9 : 13, cx = x0 - 20 + ((h(k, 1, 571 + k0) * 140 + t * vel) % (x1 - x0 + 44)), cy = y0 + 6 + k * 5 + Math.round(h(k, 2, 571 + k0) * 4);
    for (let i = -w; i <= w; i++) { const hh = Math.round(Math.sqrt(Math.max(0, 1 - (i / w) ** 2)) * (k < 2 ? 3 : 4) + Math.sin(i * 0.9 + k) * 0.8); for (let j = -hh; j <= 1; j++) pset(Math.round(cx + i), cy + j, j >= 0 ? P.nubeS : j < -hh + 2 ? P.nubeL : P.nube); } }
  // a lo lejos: una cúpula blanca de columnas y los tejados; delante, los árboles que se mecen
  const hz = y0 + Math.round((y1 - y0) * 0.62);
  for (let x = x0; x <= x1; x++) { const tt = hz - 3 - Math.round(h(x >> 3, 1, 572 + k0) * 6); for (let y = tt; y <= y1; y++) pset(x, y, (x >> 3) % 2 ? P.lejos : P.lejosS); if ((x & 7) === 3) for (let y = tt + 2; y < hz + 4; y += 3) pset(x, y, P.cielo2); }
  if (o.cupula) { const cx = o.cupula, cy = hz - 9; rect(cx - 8, cy + 2, cx + 8, hz + 2, P.piedra); for (let i = -7; i <= 7; i += 2) linea(cx + i, cy + 3, cx + i, hz + 1, P.piedraS); disco(cx, cy, 5, P.piedra); for (let i = -4; i <= 0; i++) pset(cx + i, cy - 2, P.blancoC ?? C.blanco); rect(cx - 6, cy, cx + 6, cy + 1, P.piedraS); rect(cx, cy - 9, cx, cy - 5, P.piedraS); pset(cx, cy - 10, P.piedra); }
  // la bandera en su mástil (rayas y el cantón azul, sin estrellas legibles) que ondea
  if (o.bandera) { const bx = o.bandera, by = hz - 18; linea(bx, by - 2, bx, hz + 3, P.hierroS);
    for (let i = 1; i <= 10; i++) { const off = Math.round(Math.sin(t * 5 - i * 0.7) * (i / 10) * 1.6); for (let j = 0; j < 6; j++) pset(bx + i, by + j + off, i <= 4 && j <= 2 ? P.marino ?? hex('#2a3a7a') : (j % 2 ? C.blanco : P.rojo)); } }
  for (let k = 0; k < 6; k++) { const cx = x0 + 3 + Math.round(k * (x1 - x0) / 5 + h(k, 3, 573 + k0) * 5), cy = y1 - 6 + Math.round(h(k, 4, 573 + k0) * 4), r = 7 + Math.round(h(k, 5, 573 + k0) * 4), sw = Math.sin(t * 1.4 + k) * 1.2;
    disco(cx + sw * 0.4, cy, r, P.arbol0); disco(cx + sw * 0.7 - 1, cy - 2, r - 2, P.arbol1); for (let q = 0; q < 6; q++) pset(Math.round(cx + sw - 3 + h(k, q, 574) * 5), Math.round(cy - r + 2 + h(q, k, 574) * 4), P.arbol2); }
  // pájaros
  for (let k = 0; k < 2; k++) { const u = ((t * 0.09 + k * 0.5 + k0 * 0.3) % 1), bx = Math.round(x1 + 4 - u * (x1 - x0 + 10)), by = y0 + 10 + k * 6 + Math.round(Math.sin(t * 2 + k) * 2), a = Math.floor(t * 6 + k) % 2;
    pset(bx, by, P.baq); pset(bx - 1, by - a, P.baq); pset(bx + 1, by - a, P.baq); }
  R.recorte(null);
  // reflejos diagonales en el cristal
  for (let i = 0; i < 10; i++) for (const d of [4, 7]) { const x = x0 + d + i, y = y1 - 4 - i * 3; if (x <= x1 && y >= y0) c_ofTinte(R, x, y, C.blanco, 0.35); }
  // la persiana veneciana bajada hasta media altura, con su cordón
  const pb = y0 + Math.round((y1 - y0) * (o.persiana ?? 0.35));
  rect(x0 - 1, y0 - 1, x1 + 1, y0 + 1, P.cremaS);
  for (let y = y0 + 2; y <= pb; y += 2) { rect(x0, y, x1, y, P.cremaL); rect(x0, y + 1, x1, y + 1, P.papelS); }
  rect(x0 - 1, pb + 1, x1 + 1, pb + 2, P.cremaS); rect(x0 - 1, pb + 2, x1 + 1, pb + 2, P.madera);
  const cs = Math.round(Math.sin(t * 1.7 + x0) * 0.8); linea(x1 - 3, y0 + 1, x1 - 3 + cs, pb + 12, P.papelS); rect(x1 - 4 + cs, pb + 12, x1 - 2 + cs, pb + 14, P.madera);
  // el marco de madera pintada de blanco y el travesaño de la guillotina
  rect(x0 - 4, y0 - 4, x1 + 4, y0 - 2, C.k); rect(x0 - 3, y0 - 3, x1 + 3, y0 - 2, P.cremaL);
  for (const x of [x0 - 3, x1 + 1]) { rect(x, y0 - 2, x + 2, y1 + 1, P.cremaL); rect(x + (x < x0 ? 0 : 2), y0 - 2, x + (x < x0 ? 0 : 2), y1 + 1, P.cremaS); }
  const ym = Math.round((y0 + y1) / 2); rect(x0, ym - 1, x1, ym + 1, P.cremaL); rect(x0, ym + 1, x1, ym + 1, P.cremaS); rect(x0, ym - 2, x1, ym - 2, C.k);
  const xm = Math.round((x0 + x1) / 2); rect(xm, y0, xm, y1, P.cremaL); rect(xm + 1, y0, xm + 1, y1, P.cremaS);
  rect(xm - 3, ym - 3, xm + 3, ym - 2, P.laton);
  // el alféizar con su sombra y, si toca, una maceta con geranio
  rect(x0 - 6, y1 + 2, x1 + 6, y1 + 4, P.cremaL); rect(x0 - 6, y1 + 2, x1 + 6, y1 + 2, C.blanco); rect(x0 - 5, y1 + 5, x1 + 5, y1 + 5, P.cremaS);
  if (o.planta) { const px = o.planta; R.poligono([[px - 4, y1 - 4], [px + 4, y1 - 4], [px + 3, y1 + 2], [px - 3, y1 + 2]], hex('#b85a32')); rect(px - 4, y1 - 4, px + 4, y1 - 3, hex('#d47a4a'));
    for (let q = 0; q < 7; q++) disco(px - 4 + q * 1.4 + Math.sin(t + q) * 0.4, y1 - 7 - (q % 3), 1.6, q % 2 ? P.arbol1 : P.arbol2); for (const [dx, dy] of [[-2, -10], [2, -11]]) { pset(px + dx, y1 + dy, P.rojo); pset(px + dx + 1, y1 + dy, P.rojoL); } }
}

// una mesa metálica de 1952 (gris verdoso) de x0 a x1 con el tablero en yt y las patas en el suelo ys: el tablero con su
// canto brillante, el faldón, la cajonera con tres cajones y sus tiradores cromados, la pata y la sombra en el suelo;
// detrás, la silla de madera giratoria (o.silla: dónde; asoma el respaldo); s: escala
function c_ofMesa(R, x0, x1, yt, ys, o = {}) {
  const P = O52, { rect, pset } = R;
  // la sombra en el suelo
  for (let y = ys - 1; y <= ys + 2; y++) for (let x = x0 - 2 + (ys + 2 - y); x <= x1 + 3; x++) if ((x + y) % 2 === 0 || y < ys + 1) c_ofTinte(R, x, y, P.linoS, 0.45);
  // la silla de detrás: el respaldo de listones curvo
  if (o.silla != null) { const sx = o.silla, sy = yt - 14; rect(sx - 7, sy, sx + 7, sy + 3, C.k); rect(sx - 6, sy + 1, sx + 6, sy + 2, P.madera); rect(sx - 6, sy + 1, sx + 6, sy + 1, P.maderaL);
    for (const dx of [-5, -2, 1, 4]) { rect(sx + dx, sy + 4, sx + dx + 1, yt - 1, C.k); pset(sx + dx, sy + 4, P.maderaL); rect(sx + dx, sy + 5, sx + dx, yt - 1, P.madera); }
    rect(sx - 7, sy + 4, sx - 7, yt - 1, C.k); rect(sx + 7, sy + 4, sx + 7, yt - 1, C.k); }
  // el tablero, el faldón y el modesty panel
  rect(x0, yt, x1, yt + 3, C.k); rect(x0 + 1, yt, x1 - 1, yt + 1, P.aceroL); rect(x0 + 1, yt + 2, x1 - 1, yt + 2, P.acero); rect(x0 + 1, yt + 3, x1 - 1, yt + 3, P.aceroS);
  for (let x = x0 + 3; x < x1 - 2; x += 5) R.pset(x, yt, C.blanco);
  rect(x0 + 1, yt + 4, x1 - 1, ys, C.k); rect(x0 + 2, yt + 4, x1 - 2, ys - 1, P.aceroS);
  for (let y = yt + 5; y < ys - 1; y += 2) for (let x = x0 + 3 + (y % 4 ? 0 : 1); x < x1 - 18; x += 4) pset(x, y, P.aceroD);
  // la cajonera de la derecha (tres cajones) y la pata de la izquierda
  const cx0 = x1 - 17; rect(cx0, yt + 4, x1 - 1, ys, C.k);
  const hc = Math.max(3, Math.floor((ys - yt - 5) / 3));
  for (let k = 0; k < 3; k++) { const y = yt + 5 + k * hc; rect(cx0 + 1, y, x1 - 2, Math.min(ys - 1, y + hc - 2), P.acero); rect(cx0 + 1, y, x1 - 2, y, P.aceroL); const mx = (cx0 + x1) >> 1; rect(mx - 3, y + 1 + (hc > 3 ? 1 : 0), mx + 2, y + 1 + (hc > 3 ? 1 : 0), P.aceroL); pset(mx - 3, y + 1 + (hc > 3 ? 1 : 0), C.blanco); }
  rect(x0 + 1, yt + 4, x0 + 3, ys, C.k); rect(x0 + 2, yt + 4, x0 + 2, ys - 1, P.acero);
}

// una máquina de escribir negra de 1952 (x: centro; y: donde apoya; s: escala): el cuerpo con las filas de teclas
// redondas, el rodillo con el papel de renglones, la palanca cromada del carro; o.carro: lo que ha corrido el carro
// (0–1); o.renglones: cuántas líneas hay escritas
function c_ofMaquina(R, x, y, s = 1, o = {}) {
  const P = O52, X = (d) => Math.round(x + d * s), Y = (d) => Math.round(y + d * s), cr = Math.round((o.carro ?? 0.4) * 6 * s);
  // la hoja de papel en el rodillo, con renglones
  R.rect(X(-5) - cr, Y(-17), X(5) - cr, Y(-9), C.k); R.rect(X(-5) - cr + 1, Y(-17) + 1, X(5) - cr - 1, Y(-9), P.papel);
  const nr = o.renglones ?? 3; for (let k = 0; k < nr; k++) { const yy = Y(-15) + Math.round(k * 2 * s); if (yy < Y(-10)) R.rect(X(-4) - cr + 1, yy, X(-4) - cr + 1 + Math.round((5 + (k * 3) % 4) * s), yy, hex('#7a7a8a')); }
  // el carro y el rodillo, con su palanca
  R.rect(X(-10) - cr, Y(-10), X(10) - cr, Y(-8), C.k); R.rect(X(-9) - cr, Y(-10) + 1, X(9) - cr, Y(-9), P.baqL); R.disco(X(-10) - cr, Y(-9), 1.4 * s, P.baq); R.disco(X(10) - cr, Y(-9), 1.4 * s, P.baq);
  R.linea(X(-10) - cr, Y(-10), X(-13) - cr, Y(-13), O52.aceroL); R.pset(X(-13) - cr, Y(-13), C.blanco);
  // el cuerpo trapezoidal con las teclas
  R.poligono([[X(-9), Y(0)], [X(9), Y(0)], [X(7), Y(-8)], [X(-7), Y(-8)]], C.k);
  R.poligono([[X(-8), Y(-1)], [X(8), Y(-1)], [X(6.4), Y(-7)], [X(-6.4), Y(-7)]], P.baq);
  R.rect(X(-6), Y(-7), X(6), Y(-7), P.baqL);
  for (let f = 0; f < 3; f++) { const yy = Y(-5.5 + f * 1.8), w = 5.5 + f * 0.8; for (let i = -w; i <= w; i += (s > 1.2 ? 1.6 : 2)) R.pset(Math.round(x + i * s), yy, f === (Math.floor((o.t ?? 0) * 7) % 3) && Math.floor(i) % 3 === 0 && o.teclea ? P.baqL : P.marfil); }
  R.rect(X(-3), Y(-1), X(3), Y(-1), P.marfil);
}

// un cenicero de cristal grueso, vacío (sin humo ni colillas)
function c_ofCenicero(R, x, y, s = 1) {
  const P = O52; R.rect(Math.round(x - 4 * s), y - Math.round(2 * s), Math.round(x + 4 * s), y, P.esmerilS); R.rect(Math.round(x - 3 * s), y - Math.round(2 * s), Math.round(x + 3 * s), y - Math.round(2 * s), C.blanco);
  R.rect(Math.round(x - 2 * s), y - Math.round(1 * s), Math.round(x + 2 * s), y - Math.round(1 * s), P.vidrio); R.pset(Math.round(x - 4 * s), y - Math.round(2 * s), P.aceroS); R.pset(Math.round(x + 4 * s), y - Math.round(2 * s), P.aceroS);
}

// una bandeja de rejilla con papeles y una carpeta de color
function c_ofBandeja(R, x, y, s = 1, col = O52.manila) {
  const P = O52, w = Math.round(6 * s);
  for (let k = 0; k < 3; k++) { R.rect(x - w + (k % 2), y - 2 - k * 1, x + w - (k % 2), y - 2 - k * 1, k === 1 ? col : P.papel); }
  R.rect(x - w - 1, y - 1, x + w + 1, y, P.hierroS); for (let i = -w; i <= w; i += 2) R.pset(x + i, y - 1, P.hierroL); R.rect(x - w - 1, y - 5, x - w - 1, y, P.hierroS); R.rect(x + w + 1, y - 5, x + w + 1, y, P.hierroS);
}

// el ventilador de techo (x, y del eje): la varilla, el motor y cuatro aspas que giran (vistas de lado, en escorzo)
function c_ofVentiladorTecho(R, t, x, y) {
  const P = O52; R.rect(x, 0, x, y - 4, P.maderaS); R.rect(x - 2, y - 4, x + 2, y, C.k); R.rect(x - 1, y - 3, x + 1, y - 1, P.laton); R.pset(x - 1, y - 3, P.latonL);
  for (let k = 0; k < 4; k++) { const a = t * 9 + k * Math.PI / 2, dx = Math.cos(a) * 18, dy = Math.sin(a) * 2.2, cerca = Math.sin(a) > 0;
    R.linea(x, y, Math.round(x + dx), Math.round(y + dy), cerca ? P.madera : P.maderaS); R.linea(x, y + 1, Math.round(x + dx * 0.95), Math.round(y + 1 + dy), cerca ? P.maderaL : P.madera);
    const b = a - 0.35; c_ofTinte(R, Math.round(x + Math.cos(b) * 14), Math.round(y + Math.sin(b) * 2), P.maderaS, 0.3); }
  R.disco(x, y + 2, 1.5, P.laton);
}

// el ventilador de mesa cromado, cuya cabeza oscila (x: centro de la base; y: donde apoya)
function c_ofVentiladorMesa(R, t, x, y) {
  const P = O52, osc = Math.sin(t * 0.9), w = Math.max(1.5, 4.5 * Math.abs(Math.cos(osc * 0.9))), hx = x + Math.round(osc * 1.5), hy = y - 9;
  R.rect(x - 3, y - 1, x + 3, y, C.k); R.rect(x - 2, y - 1, x + 2, y - 1, P.aceroL); R.rect(x, y - 6, x, y - 2, P.aceroS);
  for (let j = -4; j <= 4; j++) for (let i = -Math.ceil(w); i <= Math.ceil(w); i++) { const d = (i / w) ** 2 + (j / 4.5) ** 2; if (d <= 1) R.pset(hx + i, hy + j, d > 0.7 ? P.aceroS : ((Math.floor(t * 30) + i + j) % 3 === 0 ? P.aceroL : P.acero)); }
  R.pset(hx, hy, P.baq);
}

// el reloj de pared redondo con el segundero (x, y: centro; r: radio)
function c_ofReloj(R, t, x, y, r) {
  const P = O52; R.disco(x, y + 1, r + 1, P.cremaS); R.disco(x, y, r + 1, C.k); R.disco(x, y, r, P.marfil); R.disco(x, y, r - 1, C.blanco);
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; R.pset(Math.round(x + Math.cos(a) * (r - 1.5)), Math.round(y + Math.sin(a) * (r - 1.5)), k % 3 ? P.esmerilS : C.k); }
  const hh = (10 + t / 3600) / 12 * Math.PI * 2 - Math.PI / 2, mm = (0.17 + t / 3600) * Math.PI * 2 - Math.PI / 2, ss = (Math.floor(t) / 60) * Math.PI * 2 - Math.PI / 2;
  R.linea(x, y, Math.round(x + Math.cos(hh) * (r - 3)), Math.round(y + Math.sin(hh) * (r - 3)), C.k); R.linea(x, y, Math.round(x + Math.cos(mm) * (r - 1.5)), Math.round(y + Math.sin(mm) * (r - 1.5)), C.k);
  R.linea(x, y, Math.round(x + Math.cos(ss) * (r - 1)), Math.round(y + Math.sin(ss) * (r - 1)), O52.rojo); R.pset(x, y, C.k);
}

// el flexo de brazo (x, y: base), encendido: la pantalla verde y su charco de luz en la mesa
function c_ofFlexo(R, x, y, dir = -1) {
  const P = O52; R.rect(x - 2, y - 1, x + 2, y, C.k); R.linea(x, y - 1, x - dir * 2, y - 7, P.aceroS); R.linea(x - dir * 2, y - 7, x + dir * 3, y - 10, P.aceroS);
  R.poligono([[x + dir * 1, y - 12], [x + dir * 6, y - 11], [x + dir * 7, y - 8], [x + dir * 2, y - 8]], hex('#2e5a3a')); R.linea(x + dir * 2, y - 8, x + dir * 7, y - 8, hex('#fff0b0'));
  for (let i = 0; i < 9; i++) c_ofTinte(R, x + dir * (1 + i), y - 1, hex('#fff6c8'), 0.4 - i * 0.03);
}

// · la oficina de la CIA, vista general
function c_ofCiaFijo(R) {
  const P = O52, { rect, pset, linea, disco, poligono } = R;
  // el techo de chapa prensada, pintado de ocre oscuro y en penumbra (debajo va la barra del año, que así se lee):
  // casetones con su relieve, más oscuro a la izquierda y un poco más claro hacia las ventanas
  q_techoChapa(R, 0, 0, 319, 14, 14, 7);
  // la cornisa de madera oscura con sus dentículos y la sombra que deja en la pared
  q_cornisa(R, 15, 1);
  // la pared crema con su textura de yeso (en la sombra de la cornisa arriba, más clara hacia el centro)
  for (let y = 23; y < 95; y++) for (let x = 0; x < 320; x++) { const n = h(x, y, 575), v = (y - 23) / 72; let c = n < 0.06 ? P.cremaS : n > 0.96 ? P.cremaL : (v + (h(x >> 1, y >> 1, 576) - 0.5) * 0.25) < 0.35 ? P.cremaL : P.crema;
    if (y < 31) c = c_ofMezcla(c, Q_SOMBRA, (31 - y) / 8 * 0.42); pset(x, y, c); }
  // el listón de los cuadros
  rect(0, 27, 319, 28, P.madera); rect(0, 27, 319, 27, P.maderaL); for (let x = 9; x < 320; x += 23) pset(x, 28, P.maderaS);
  // el arrimadero verde oliva: la moldura de madera, los cuarterones con su bisel y el zócalo
  rect(0, 94, 319, 97, P.maderaS); rect(0, 94, 319, 95, P.madera); rect(0, 94, 319, 94, P.maderaL);
  for (let y = 98; y < 124; y++) for (let x = 0; x < 320; x++) pset(x, y, h(x, y, 577) < 0.05 ? P.olivaS : P.oliva);
  for (let x0 = 3; x0 < 320; x0 += 26) { const x1 = x0 + 21; rect(x0, 101, x1, 101, P.olivaD); rect(x0, 101, x0, 120, P.olivaD); rect(x0 + 1, 120, x1, 120, P.olivaL); rect(x1, 102, x1, 120, P.olivaL); for (let y = 103; y < 119; y += 3) pset(x0 + 3 + (y % 2), y, P.olivaL); }
  rect(0, 124, 319, 128, P.maderaS); rect(0, 124, 319, 124, P.madera); rect(0, 125, 319, 125, P.maderaL);
  // el suelo de linóleo a cuadros en perspectiva, encerado (con brillos) y gastado
  for (let y = 129; y < 180; y++) { const k = 0.55 + (y - 129) / 51 * 0.9, fila = Math.floor(Math.pow((y - 129) / 51, 0.8) * 7);
    for (let x = 0; x < 320; x++) { const col = Math.floor(((x - 160) / k + 1600) / 18), n = h(x, y, 578), junta = Math.abs(((x - 160) / k + 1600) % 18) < 0.9 / k * 1.1;
      let c = (fila + col) % 2 ? P.linoA : P.linoB; if (n < 0.08) c = c_ofMezcla(c, P.linoS, 0.35); else if (n > 0.95) c = c_ofMezcla(c, P.linoL, 0.5);
      pset(x, y, junta ? P.linoS : c); }
    if (Math.floor(Math.pow((y - 128) / 51, 0.8) * 7) !== fila) rect(0, y, 319, y, P.linoS); }
  rect(0, 129, 319, 129, P.linoS);
  // el brillo de la cera bajo las ventanas y las manchas de sol en el suelo (paralelogramos que caen a la izquierda)
  for (const [a, b] of [[174, 210], [224, 260]]) {
    for (let y = 130; y < 150; y++) for (let x = a + 4; x < b - 4; x++) if ((x + y) % 3 === 0 && h(x, y, 579) < 0.5) c_ofTinte(R, x, y, P.linoL, 0.35);
    for (let y = 144; y < 180; y++) { const d = Math.round((y - 144) * 0.75); for (let x = a - 30 - d; x < b - 34 - d; x++) if (x >= 0) c_ofTinte(R, x, y, hex('#fff2c4'), (x + y) % 2 ? 0.22 : 0.16); }
  }
  // la puerta con el cristal esmerilado, el montante y el pomo de latón
  rect(0, 62, 32, 128, C.k); rect(1, 63, 31, 128, P.maderaS);
  rect(3, 66, 29, 128, P.madera); rect(3, 66, 29, 66, P.maderaL); rect(29, 66, 29, 128, P.maderaS);
  rect(6, 69, 26, 100, C.k); for (let y = 70; y < 100; y++) for (let x = 7; x < 26; x++) pset(x, y, h(x, y, 580) < 0.25 ? P.esmerilS : P.esmeril);
  for (const [y0, y1] of [[104, 125]]) { rect(6, y0, 26, y1, P.maderaS); rect(7, y0 + 1, 25, y1 - 1, P.madera); rect(7, y0 + 1, 25, y0 + 1, P.maderaL); }
  disco(25, 103, 1.6, P.laton); pset(24, 102, P.latonL); rect(1, 56, 31, 61, C.k); rect(2, 57, 30, 60, P.cristal); rect(2, 57, 30, 57, C.blanco);
  // el mapa de colgar: el rodillo de madera, el cordón al clavo, el papel con su borde y la varilla de abajo
  linea(80, 32, 34, 38, P.maderaS); linea(80, 32, 126, 38, P.maderaS); disco(80, 32, 1, P.laton);
  rect(28, 37, 132, 40, C.k); rect(29, 38, 131, 39, P.madera); rect(29, 38, 131, 38, P.maderaL); disco(28, 38, 2, P.maderaS); disco(132, 38, 2, P.maderaS);
  rect(30, 40, 130, 99, P.papelS); c_ofMapa(R, 31, 41, 129, 98);
  rect(29, 99, 131, 101, C.k); rect(30, 100, 130, 100, P.maderaL); disco(80, 103, 1.5, P.maderaS);
  for (let y = 41; y < 99; y++) pset(131, y, P.cremaS); rect(31, 101, 131, 102, P.cremaS);
  // el tablón de corcho: papeles de renglones, una foto oscura con puntos de luz, un recorte de columnas, chinchetas
  rect(137, 49, 165, 83, P.maderaS); rect(138, 50, 164, 82, P.corcho); for (let k = 0; k < 60; k++) pset(139 + Math.floor(h(k, 1, 581) * 25), 51 + Math.floor(h(k, 2, 581) * 31), h(k, 3, 581) < 0.5 ? P.corchoS : P.corchoL);
  rect(140, 53, 149, 64, P.papel); for (let y = 55; y < 63; y += 2) rect(141, y, 141 + 4 + ((y * 3) % 4), y, P.esmerilS); pset(144, 53, P.rojo);
  rect(152, 52, 162, 60, C.k); rect(153, 53, 161, 59, hex('#3a4250')); for (const [x, y] of [[155, 55], [158, 54], [157, 57], [160, 56]]) pset(x, y, C.blanco); pset(157, 52, P.rojo);
  rect(141, 67, 153, 80, hex('#e4dcc4')); for (let y = 69; y < 79; y += 2) { rect(142, y, 146, y, P.esmerilS); rect(148, y, 152, y, P.esmerilS); } rect(142, 68, 152, 68, P.baq); pset(147, 67, P.rojo);
  rect(156, 65, 163, 75, P.manila); rect(157, 67, 162, 67, P.manilaS); rect(157, 69, 161, 69, P.manilaS); pset(159, 65, P.rojo);
  // el radiador de hierro colado bajo las ventanas, con sus columnas y su brillo
  for (let x = 176; x <= 258; x += 4) { rect(x, 102, x + 2, 122, C.k); rect(x + 1, 103, x + 1, 121, P.hierroL); pset(x + 2, 104, P.hierroS); }
  rect(175, 106, 260, 107, P.hierroS); rect(175, 118, 260, 119, P.hierroS); rect(175, 122, 260, 123, C.k); rect(258, 120, 263, 121, P.hierroS);
  // el archivador de cuatro cajones (verde gris) con portaetiquetas sin letras, y encima un sombrero y unas carpetas
  rect(271, 59, 313, 128, C.k); rect(272, 60, 312, 127, P.acero); rect(272, 60, 272, 127, P.aceroL); rect(312, 60, 312, 127, P.aceroS);
  for (let k = 0; k < 4; k++) { const y = 62 + k * 16; rect(274, y, 310, y + 13, P.aceroS); rect(275, y + 1, 309, y + 12, P.acero); rect(275, y + 1, 309, y + 1, P.aceroL);
    rect(287, y + 3, 297, y + 6, P.aceroD); rect(288, y + 4, 296, y + 5, P.papel); rect(286, y + 8, 298, y + 9, C.k); rect(287, y + 8, 297, y + 8, P.aceroL); pset(287, y + 8, C.blanco); }
  for (let j = 0; j < 3; j++) { rect(276 + j, 56 - j * 2, 296 - j, 58 - j * 2, C.k); rect(277 + j, 56 - j * 2, 295 - j, 57 - j * 2, j === 1 ? P.manila : P.papel); }
  rect(298, 54, 310, 58, C.k); rect(299, 55, 309, 57, hex('#4a3e34')); rect(300, 50, 308, 54, C.k); rect(301, 51, 307, 53, hex('#5a4a3e')); rect(301, 54, 307, 54, hex('#2a2a2a')); pset(302, 51, hex('#7a6a5a'));
  // la lámpara de globo que cuelga del techo (fuera de la barra del año: el globo baja hasta y 26)
  disco(118, 14, 2, P.maderaS); rect(117, 13, 119, 13, P.laton); rect(118, 15, 118, 19, P.maderaS); disco(118, 23, 4, C.k); disco(118, 23, 3, P.cremaL); pset(117, 22, C.blanco); rect(116, 19, 120, 19, P.laton);
  // el teléfono de la pared junto a la puerta? no: un perchero de pared con una gabardina, al lado del corcho
  rect(167, 58, 171, 58, P.maderaS); pset(168, 59, P.laton); pset(170, 59, P.laton);
  poligono([[166, 60], [171, 60], [173, 84], [164, 84]], hex('#b8a47a')); linea(168, 61, 167, 84, hex('#97845e')); rect(164, 84, 173, 84, hex('#97845e'));
  // la papelera de rejilla y una papelera de pie junto al archivador
  rect(262, 132, 270, 142, C.k); rect(263, 133, 269, 142, P.hierroS); for (let x = 264; x < 269; x += 2) rect(x, 134, x, 141, P.hierroL); rect(263, 133, 269, 133, P.papel); pset(265, 132, P.papel);
  // las tres mesas del fondo con sus sillas; encima, lo que no se mueve
  c_ofMesa(R, 40, 92, 126, 140, { silla: 66 }); c_ofMesa(R, 128, 180, 126, 140, { silla: 154 }); c_ofMesa(R, 216, 268, 126, 140, { silla: 240 });
  c_ofMaquina(R, 60, 126, 1, { carro: 0.3, renglones: 3 }); c_ofBandeja(R, 46, 126, 0.8);
  c_ofCenicero(R, 72, 126); for (let j = 0; j < 4; j++) rect(160 + (j % 2), 125 - j, 172 - (j % 2), 125 - j, j % 2 ? P.papel : P.manila);
  c_ofCenicero(R, 150, 126); c_ofFlexo(R, 176, 126, -1);
  c_ofBandeja(R, 244, 126, 0.8, hex('#c8d0e0')); c_ofCenicero(R, 234, 126);
}
function c_ofCiaGeneral(R, t, o) {
  const P = O52;
  c_ofFijo(R, 'cia-general', () => c_ofCiaFijo(R));
  // las ventanas, con lo de fuera
  c_ofVentana(R, t, 174, 30, 210, 86, { k: 0, cupula: 194, persiana: 0.32, planta: 182 });
  c_ofVentana(R, t, 224, 30, 260, 86, { k: 1, bandera: 236, persiana: 0.4 });
  // el haz de luz en el aire y las motas de polvo que flotan en él
  for (let k = 0; k < 16; k++) { const u = (t * 0.04 + h(k, 1, 582)) % 1, x = Math.round(150 + h(k, 2, 582) * 100 - u * 30), y = Math.round(92 + h(k, 3, 582) * 50 + Math.sin(t * 0.7 + k) * 2); if (Math.sin(t * 2 + k) > -0.2) c_ofTinte(R, x, y, hex('#fffbe8'), 0.7); }
  // el ventilador de techo (baja de la chapa por delante de la cornisa, con las aspas sobre la pared clara) y el reloj
  c_ofVentiladorTecho(R, t, 214, 26); c_ofReloj(R, t, 151, 35, 6);
  // la sombra que pasa por el cristal esmerilado de la puerta (alguien con sombrero, cada 9 s)
  { const u = (t % 9) / 3.2; if (u < 1) { const sx = Math.round(-6 + u * 40); R.recorte([7, 70, 25, 99]);
    R.disco(sx, 78, 3, P.esmerilS); R.rect(sx - 5, 75, sx + 5, 75, P.esmerilS); R.rect(sx - 3, 73, sx + 3, 74, P.esmerilS); R.poligono([[sx - 5, 82], [sx + 5, 82], [sx + 6, 100], [sx - 6, 100]], P.esmerilS); R.recorte(null); } }
  // el mapa: las chinchetas
  c_ofChinchetas(R, 31, 41, 129, 98, o.chinchetas ?? 0, t);
  // el ventilador de mesa que oscila y el papel que aletea con su aire
  c_ofVentiladorMesa(R, t, 224, 126);
  { const a = Math.max(0, Math.sin(t * 0.9)) * (0.5 + 0.5 * Math.abs(Math.sin(t * 7))), x0 = 248; R.rect(x0, 124, x0 + 10, 125, P.papel); R.rect(x0, 125, x0 + 10, 125, P.papelS); const lev = Math.round(a * 4); R.linea(x0 + 10, 124, x0 + 14, 124 - lev, P.papel); R.pset(x0 + 14, 124 - lev, P.papelS); }
  // los teléfonos de las mesas del fondo
  const sal = c_ofSaltos(t, o), tels = [[136, 126], [84, 126], [258, 126], [36, 158]];
  for (const i of [0, 1, 2]) c_telefono52(R, tels[i][0], tels[i][1], t, { salta: sal[i], descolgado: o.descolgado === i });
  return { suelo: 152, libre: [20, 300], huecos: [[100, 122], [186, 210], [272, 300]], mesas: [[40, 92, 126], [128, 180, 126], [216, 268, 126]], telefonos: tels,
    mapa: [30, 40, 130, 100], puerta: [2, 66, 28, 128], ventanas: [[174, 30, 210, 86], [224, 30, 260, 86]], corcho: [138, 50, 164, 82], archivador: [272, 60, 312, 128] };
}
// la esquina de la mesa de delante (CIA general): el tablero grande con su canto, los cajones, el teléfono 3, un cenicero
// y un bloc; llega hasta x 62 y no sube de y 150
function c_ofMesaDelante(R, t, sal, o) {
  const P = O52, { rect, pset } = R;
  rect(-1, 153, 62, 159, C.k); rect(0, 154, 60, 157, P.aceroL); rect(0, 158, 60, 158, P.acero); for (let x = 2; x < 60; x += 6) pset(x, 154, C.blanco);
  rect(0, 159, 61, 179, C.k); rect(0, 160, 59, 179, P.aceroS); rect(0, 160, 59, 160, P.acero);
  for (const y of [163, 172]) { rect(4, y, 54, y + 7, P.acero); rect(4, y, 54, y, P.aceroL); rect(24, y + 3, 34, y + 4, C.k); rect(25, y + 3, 33, y + 3, P.aceroL); }
  rect(4, 151, 16, 153, C.k); rect(5, 151, 15, 152, P.papel); for (let x = 6; x < 15; x += 2) pset(x, 151, P.esmerilS);
  c_ofCenicero(R, 50, 155, 1.2);
  c_telefono52(R, 32, 156, t, { salta: sal[3], escala: 1.25, descolgado: o.descolgado === 3 });
}

// · la oficina de la CIA, de cerca: la pared con el mapa grande desenfocado, una mesa del fondo, la ventana
function c_ofCiaCercaFijo(R) {
  const P = O52, { rect, pset, linea, disco } = R;
  // la pared crema (más cerca: la textura del yeso más grande) y el listón
  for (let y = 0; y < 112; y++) for (let x = 0; x < 320; x++) { const n = h(x >> 1, y >> 1, 585), v = y / 112; let c = n < 0.07 ? P.cremaS : n > 0.95 ? P.cremaL : (v + (h(x >> 2, y >> 2, 586) - 0.5) * 0.3) < 0.3 ? P.cremaL : P.crema;
    if (y < 36) c = c_ofMezcla(c, Q_SOMBRA, (36 - y) / 14 * 0.45); pset(x, y, c); }
  // arriba, el borde del techo de chapa en penumbra y la cornisa de madera oscura (a escala 1,5), con su sombra
  q_techoChapa(R, 0, 0, 319, 4, 21, 10);
  q_cornisa(R, 5, 1.5);
  // el listón de los cuadros
  rect(0, 23, 319, 24, P.madera); rect(0, 23, 319, 23, P.maderaL); for (let x = 14; x < 320; x += 34) pset(x, 24, P.maderaS);
  // el arrimadero y el zócalo
  rect(0, 110, 319, 114, P.maderaS); rect(0, 110, 319, 111, P.madera); rect(0, 110, 319, 110, P.maderaL);
  for (let y = 115; y < 140; y++) for (let x = 0; x < 320; x++) pset(x, y, h(x, y, 587) < 0.05 ? P.olivaS : P.oliva);
  for (let x0 = 4; x0 < 320; x0 += 36) { const x1 = x0 + 30; rect(x0, 118, x1, 118, P.olivaD); rect(x0, 118, x0, 136, P.olivaD); rect(x0 + 1, 136, x1, 136, P.olivaL); rect(x1, 119, x1, 136, P.olivaL); }
  rect(0, 140, 319, 145, P.maderaS); rect(0, 140, 319, 141, P.madera);
  // el suelo de linóleo (más grande)
  for (let y = 146; y < 180; y++) { const k = 1 + (y - 146) / 34 * 0.8; for (let x = 0; x < 320; x++) { const col = Math.floor(((x - 160) / k + 1600) / 26), fila = Math.floor((y - 146) / (6 + (y - 146) * 0.25)), n = h(x, y, 588);
    let c = (fila + col) % 2 ? P.linoA : P.linoB; if (n < 0.08) c = c_ofMezcla(c, P.linoS, 0.35); else if (n > 0.95) c = c_ofMezcla(c, P.linoL, 0.5); pset(x, y, c); } }
  // EL MAPA GRANDE, desenfocado (sin contornos duros), con su rodillo y una sombra en la pared
  rect(42, 33, 232, 112, P.cremaS);
  rect(36, 26, 234, 30, P.maderaS); rect(37, 27, 233, 28, P.madera); rect(37, 27, 233, 27, P.maderaL);
  rect(40, 30, 230, 108, P.papelS); c_ofMapa(R, 41, 31, 229, 107, { suave: true });
  rect(38, 108, 232, 110, P.maderaS); rect(39, 108, 231, 108, P.madera);
  // la mesa del fondo, a la izquierda (más pequeña: está lejos), con su máquina de escribir tapada con la funda
  c_ofMesa(R, 60, 118, 120, 138, { silla: 86 });
  for (let j = 0; j < 3; j++) rect(64 + j, 119 - j, 76 - j, 119 - j, j === 1 ? P.manila : P.papel);
  c_ofCenicero(R, 106, 120);
  // la ventana de la derecha: marco (lo de fuera se pinta en cada fotograma)
  // el archivador bajo y la planta en el rincón de la derecha
  rect(282, 96, 319, 140, C.k); rect(283, 97, 319, 139, P.acero); rect(283, 97, 319, 97, P.aceroL);
  for (const y of [100, 120]) { rect(285, y, 319, y + 17, P.aceroS); rect(286, y + 1, 319, y + 16, P.acero); rect(296, y + 8, 310, y + 9, C.k); rect(297, y + 8, 309, y + 8, P.aceroL); }
  rect(292, 88, 304, 96, C.k); rect(293, 89, 303, 96, hex('#b85a32')); rect(293, 89, 303, 90, hex('#d47a4a'));
  for (let k = 0; k < 9; k++) { const lx = 298 + Math.round((h(k, 1, 589) - 0.5) * 18), ly = 70 + Math.round(h(k, 2, 589) * 16); disco(lx, ly, 3, C.k); disco(lx, ly, 2.3, k % 2 ? P.arbol1 : P.arbol0); pset(lx - 1, ly - 1, P.arbol2); }
  linea(298, 88, 298, 72, P.arbol0);
}
function c_ofCiaCerca(R, t, o) {
  const P = O52;
  c_ofFijo(R, 'cia-cerca', () => c_ofCiaCercaFijo(R));
  // la ventana (lejos de la zona de Atom: empieza en y 48)
  c_ofVentana(R, t, 244, 50, 274, 100, { k: 2, persiana: 0.3, bandera: 252 });
  // el haz de sol que entra en diagonal y las motas
  for (let k = 0; k < 12; k++) { const u = (t * 0.05 + h(k, 1, 590)) % 1, x = Math.round(200 + h(k, 2, 590) * 60 - u * 25), y = Math.round(70 + h(k, 3, 590) * 60 + Math.sin(t * 0.8 + k) * 2); c_ofTinte(R, x, y, hex('#fffbe8'), 0.6); }
  // las chinchetas del mapa grande, blandas
  c_ofChinchetas(R, 41, 31, 229, 107, o.chinchetas ?? 0, t, { suave: true });
  // el teléfono pequeño de la mesa del fondo (índice 1)
  const sal = c_ofSaltos(t, o);
  c_telefono52(R, 92, 120, t, { salta: sal[1], descolgado: o.descolgado === 1 });
  return { suelo: 166, detras: 150, libre: [20, 120], detrasLibre: [196, 246], mapa: [40, 30, 230, 108], ventana: [242, 48, 276, 104], mesa: [128, 320, 140],
    telefonos: [[176, 146], [92, 120]], carpeta: [199, 140, 247, 147], maquina: [280, 146] };
}

// LA MESA GRANDE de la vista de cerca (por delante del oficinista): el tablero de acero con su canto, el frente con los
// cajones; encima, la máquina de escribir, el teléfono grande, la carpeta con el sello de greca, un cenicero vacío, el bote
// de lápices, la bandeja y un flexo
function c_ofMesaCerca(R, t, o, sal) {
  const P = O52, { rect, pset, linea } = R;
  // el tablero visto un poco desde arriba y el canto
  rect(128, 139, 320, 149, C.k); rect(129, 140, 319, 147, P.acero); rect(129, 140, 319, 141, P.aceroL);
  for (let y = 142; y < 147; y++) for (let x = 130 + (y % 2); x < 319; x += 2) if (h(x, y, 591) < 0.15) pset(x, y, P.aceroL);
  rect(129, 148, 319, 149, P.aceroS);
  // el frente: el panel y dos cajoneras con sus tiradores cromados
  rect(128, 150, 320, 179, C.k); rect(129, 150, 319, 179, P.aceroS); for (let y = 152; y < 180; y += 3) for (let x = 131 + (y % 2) * 2; x < 318; x += 5) pset(x, y, P.aceroD);
  for (const [a, b] of [[132, 178], [272, 318]]) { for (const y of [152, 166]) { rect(a, y, b, y + 12, C.k); rect(a + 1, y + 1, b - 1, y + 11, P.acero); rect(a + 1, y + 1, b - 1, y + 1, P.aceroL); const mx = (a + b) >> 1; rect(mx - 7, y + 5, mx + 7, y + 6, C.k); rect(mx - 6, y + 5, mx + 6, y + 5, P.aceroL); pset(mx - 6, y + 5, C.blanco); } }
  rect(180, 151, 270, 179, P.aceroD); rect(180, 151, 270, 153, C.k);
  // el bote de lápices y la bandeja, a la izquierda
  rect(134, 132, 140, 142, C.k); rect(135, 133, 139, 142, hex('#6a5a3a')); rect(135, 133, 135, 142, hex('#8a7a52'));
  for (const [x, y, c] of [[135, 126, P.amarillo ?? hex('#e8c040')], [137, 128, P.rojo], [139, 127, hex('#2a5a8a')]]) { rect(x, y, x, 132, c); pset(x, y, C.k); }
  c_ofBandeja(R, 152, 145, 1.2);
  // la carpeta de cartulina, abierta sobre la mesa delante del oficinista: el sello rojo de greca (marco doble, rombo
  // con punto en el centro y puntos en las esquinas) y los renglones con FRANJAS NEGRAS de tachado
  rect(199, 140, 247, 147, C.k); rect(200, 141, 246, 146, P.manila); rect(200, 141, 246, 141, hex('#f0d690')); rect(222, 141, 223, 146, P.manilaS);
  rect(203, 142, 219, 145, P.papel); rect(226, 142, 244, 145, P.papel);
  rect(226, 142, 241, 145, P.rojo); rect(227, 143, 240, 144, hex('#f4dccc'));
  pset(233, 143, P.rojo); pset(234, 143, P.rojo); pset(232, 144, P.rojo); pset(235, 144, P.rojo); pset(228, 143, P.rojo); pset(239, 143, P.rojo); pset(228, 144, P.rojo); pset(239, 144, P.rojo);
  rect(204, 142, 216, 142, P.esmerilS); rect(204, 143, 213, 143, P.baq); rect(204, 144, 217, 144, P.esmerilS); rect(206, 145, 214, 145, P.baq);
  // la máquina de escribir (el carro corre si teclea), con renglones que crecen
  const te = o.teclea ?? 0, carro = te > 0 ? ((t * 0.7) % 1) : 0.35;
  c_ofMaquina(R, 280, 146, 1.5, { carro, renglones: te > 0 ? 1 + Math.floor(t * 0.7) % 4 : 3, teclea: te > 0, t });
  // el cenicero de cristal, vacío
  c_ofCenicero(R, 254, 146, 1.4);
  // el teléfono grande (índice 0)
  c_telefono52(R, 176, 146, t, { salta: sal[0], escala: 1.5, descolgado: o.descolgado === 0 });
}

// · el laboratorio de fotografía de la Marina: la película de la pantalla del visor
// c_ofPelicula(R, x0, y0, x1, y1, t, o): el fotograma de la película de Tremonton: cielo de 16 mm con grano, viñeta, rayas
// y polvo; avanza fotograma a fotograma (dos por segundo, con la barra negra que pasa en el cambio); o.visor 0–1: los
// puntos brillantes; o.gaviotas 0–1: los puntos se vuelven gaviotas que aletean y van hacia el sol (arriba a la derecha)
function c_ofPelicula(R, x0, y0, x1, y1, t, o = {}) {
  const P = O52, W = x1 - x0, H = y1 - y0, fr = Math.floor(t * 2), ph = t * 2 - fr, gv = Math.max(0, Math.min(1, o.gaviotas ?? 0)), vis = Math.max(0, Math.min(1, o.visor ?? 0));
  R.recorte([x0, y0, x1, y1]);
  // el cielo con grano (cambia cada fotograma) y la viñeta; con gaviotas, el sol arriba a la derecha
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const v = (y - y0) / H + (h(x, y, fr) - 0.5) * 0.22, vx = (x - x0) / W - 0.5, vy = (y - y0) / H - 0.5, vin = vx * vx + vy * vy;
    let c = v < 0.35 ? P.filmCielo0 : v < 0.72 ? P.filmCielo1 : P.filmCielo2;
    if (vin > 0.3 + h(x, y, fr + 7) * 0.04) c = P.filmS; else if (vin > 0.22 && (x + y) % 2) c = c_ofMezcla(c, P.filmS, 0.5);
    if (gv > 0) { const d = Math.hypot(x - (x1 - W * 0.12), y - (y0 + H * 0.15)) / W; if (d < 0.35 * gv) c = c_ofMezcla(c, hex('#fff4d0'), Math.min(0.9, (0.35 * gv - d) * 4)); }
    R.pset(x, y, c);
  }
  // rayas verticales y polvo que saltan de un fotograma a otro
  for (let k = 0; k < 2; k++) if (h(fr, k, 592) < 0.6) { const x = x0 + Math.round(h(fr, k + 3, 592) * W); for (let y = y0; y <= y1; y++) if (h(x, y, 593) < 0.7) c_ofTinte(R, x, y, C.blanco, 0.35); }
  for (let k = 0; k < Math.max(2, W / 30); k++) { const x = x0 + Math.round(h(fr, k, 594) * W), y = y0 + Math.round(h(k, fr, 594) * H); R.pset(x, y, P.baq); if (W > 60) R.pset(x + 1, y, P.baq); }
  // los puntos (o las gaviotas): un grupo que deriva, cada uno con su temblor; con gaviotas, aletean y van hacia el sol
  const n = W > 60 ? 11 : 8, esc = W / 140;
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2 + h(i, 1, 595), rr = 0.1 + h(i, 2, 595) * 0.3, cx = 0.42 + Math.cos(a + fr * 0.05) * rr + fr * 0.004 % 0.2, cy = 0.5 + Math.sin(a * 1.3 + fr * 0.04) * rr * 0.7;
    let x = x0 + W * (cx + (h(i, fr, 596) - 0.5) * 0.02), y = y0 + H * (cy + (h(fr, i, 596) - 0.5) * 0.02);
    x += gv * (W * 0.28) * (0.5 + h(i, 3, 595) * 0.5) * Math.min(1, (t % 6) / 6 + 0.2); y -= gv * H * 0.18 * h(i, 4, 595);
    const X = Math.round(x), Y = Math.round(y), al = vis * (h(i, 5, 595) < vis * 1.2 ? 1 : 0);
    if (al <= 0) continue;
    if (gv < 0.5) {
      // el punto de luz con su halo (más pequeño a medida que se vuelve gaviota)
      const r = Math.max(0.6, (W > 60 ? 2.6 : 1.2) * (1 - gv * 1.4));
      if (W > 60) for (let j = -4; j <= 4; j++) for (let q = -4; q <= 4; q++) { const d = Math.hypot(q, j); if (d < r + 2.5 && d > r) c_ofTinte(R, X + q, Y + j, hex('#f4f8ff'), 0.35 * (1 - (d - r) / 2.5)); }
      R.disco(X, Y, r, C.blanco); R.pset(X, Y, hex('#ffffff'));
    }
    if (gv > 0.3) {
      // la gaviota: las alas en M que aletean, el cuerpo y el destello del sol en el ala
      const s = Math.max(1, Math.round(esc * 3)), ale = Math.sin(t * 8 + i * 1.7), k = gv < 0.5 ? (gv - 0.3) * 5 : 1, cb = c_ofMezcla(hex('#ffffff'), hex('#e8eef4'), 0.3);
      if (k >= 0.5) {
        const up = Math.round(ale * s * 1.2);
        R.linea(X - 3 * s, Y - up, X - s, Y - Math.round(s * 0.3), cb); R.linea(X - s, Y - Math.round(s * 0.3), X, Y, cb);
        R.linea(X + 3 * s, Y - up, X + s, Y - Math.round(s * 0.3), cb); R.linea(X + s, Y - Math.round(s * 0.3), X, Y, cb);
        if (s > 1) { R.linea(X - 3 * s, Y - up + 1, X - s, Y - Math.round(s * 0.3) + 1, hex('#c8d4e0')); R.linea(X + 3 * s, Y - up + 1, X + s, Y - Math.round(s * 0.3) + 1, hex('#c8d4e0')); R.rect(X - 1, Y, X + 1, Y + 1, cb); R.pset(X - 3 * s, Y - up, hex('#4a4a52')); R.pset(X + 3 * s, Y - up, hex('#4a4a52')); }
        if (Math.sin(t * 3 + i) > 0.4) R.pset(X + s, Y - Math.round(s * 0.3), hex('#fff8c0'));
      }
    }
  }
  // la barra del fotograma que pasa al avanzar (el tirón del arrastre)
  if (ph < 0.12) { const yb = y0 + Math.round(ph / 0.12 * H); for (let y = yb - Math.max(1, Math.round(H / 18)); y <= yb; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, P.baqS); }
  R.recorte(null);
}

// una bobina de película (cx, cy, r) que gira: el aluminio con sus tres ventanas, el rollo de película y el eje
function c_ofBobina(R, cx, cy, r, ang, rollo = 0.6) {
  const P = O52;
  R.disco(cx, cy, r + 1, C.k); R.disco(cx, cy, r, P.bobinaS);
  R.disco(cx, cy, r * (0.25 + rollo * 0.6), P.pelicula);
  for (let k = 0; k < 3; k++) { const a = ang + k * Math.PI * 2 / 3;
    for (let d = r * 0.35; d < r * 0.92; d += 0.7) for (let e = -0.35; e <= 0.35; e += 0.08) { const x = Math.round(cx + Math.cos(a + e * (r * 0.5) / d) * d), y = Math.round(cy + Math.sin(a + e * (r * 0.5) / d) * d); R.pset(x, y, P.bobina); } }
  R.disco(cx, cy, r * 0.3, P.bobinaL); R.disco(cx, cy, r * 0.18, P.bobinaS); R.disco(cx, cy, Math.max(1, r * 0.08), C.k);
  for (let k = 0; k < 3; k++) { const a = ang + k * Math.PI * 2 / 3 + Math.PI / 3; R.pset(Math.round(cx + Math.cos(a) * r * 0.24), Math.round(cy + Math.sin(a) * r * 0.24), C.k); }
  R.anillo(cx + 0.5, cy + 0.5, r - 0.5, P.bobinaL, 3);
}

// · el laboratorio, vista general (el cuarto oscuro)
function c_ofLabFijo(R) {
  const P = O52, { rect, pset, linea, disco, poligono } = R;
  // el techo oscuro con una tubería (tranquilo: debajo va la barra del año)
  rect(0, 0, 319, 15, P.lTecho); for (let x = 0; x < 320; x += 20) rect(x, 0, x, 15, P.lTechoL); rect(0, 7, 319, 9, P.lTechoL); rect(0, 9, 319, 9, P.lJunta);
  rect(0, 15, 319, 17, P.lParedS);
  // la pared de bloques pintada, bajo la luz roja: más clara cerca del farol (x 252, y 52)
  for (let y = 18; y < 100; y++) for (let x = 0; x < 320; x++) {
    const fila = Math.floor((y - 18) / 7), bx = (x + (fila % 2) * 8) % 16, junta = (y - 18) % 7 === 0 || bx === 0, d = Math.hypot(x - 252, (y - 52) * 1.3), n = h(x, y, 597);
    let c = d < 50 ? P.lParedL : d < 120 ? P.lPared : P.lParedS; if (d > 40 && d < 60 && (x + y) % 2) c = P.lPared; if (d > 110 && d < 130 && (x + y) % 2) c = P.lParedS;
    if (n < 0.06) c = P.lJunta; pset(x, y, junta ? P.lJunta : c);
  }
  // a la izquierda, los estantes: latas de película, bobinas de pie y botes de químicos marrones
  for (const y of [40, 62, 84]) { rect(6, y, 88, y + 2, P.lMesaS); rect(6, y, 88, y, P.lMesaL); for (const x of [10, 84]) { rect(x, y + 3, x + 1, y + 6, P.lMetalS); } }
  for (let k = 0; k < 7; k++) { const x = 10 + k * 11, ns = 2 + (k % 3); for (let j = 0; j < ns; j++) { const y = 39 - j * 3; rect(x, y - 2, x + 9, y, C.k); rect(x + 1, y - 2, x + 8, y - 1, j % 2 ? P.lata : P.lataL); rect(x + 1, y - 2, x + 8, y - 2, P.lataL); } }
  for (let k = 0; k < 4; k++) { const cx = 16 + k * 19; disco(cx, 53, 7, C.k); disco(cx, 53, 6, P.lMetalL); disco(cx, 53, 3.5, P.negativo); disco(cx, 53, 1.5, P.lMetalL); for (let q = 0; q < 3; q++) { const a = q * 2.1 + k; pset(Math.round(cx + Math.cos(a) * 5), Math.round(53 + Math.sin(a) * 5), P.lMetalS); } }
  for (let k = 0; k < 8; k++) { const x = 10 + k * 10, hh = 10 + (k % 3) * 2; rect(x, 84 - hh, x + 6, 83, C.k); rect(x + 1, 85 - hh, x + 5, 83, P.bote); rect(x + 1, 85 - hh, x + 1, 83, P.boteL); rect(x + 2, 84 - hh - 2, x + 4, 84 - hh, P.lMetalS); rect(x + 1, 78, x + 5, 80, P.lataL); }
  // la encimera del fondo con los armarios de debajo
  rect(0, 100, 270, 104, C.k); rect(0, 101, 270, 102, P.lMesaL); rect(0, 103, 270, 103, P.lMesa);
  rect(0, 105, 270, 130, P.lMesaS); for (let x = 2; x < 268; x += 30) { rect(x, 107, x + 27, 127, C.k); rect(x + 1, 108, x + 26, 126, P.lMesa); rect(x + 1, 108, x + 26, 108, P.lMesaL); rect(x + 12, 112, x + 15, 113, P.lMetalL); }
  rect(0, 128, 270, 130, P.lSueloS);
  // la ampliadora sobre la encimera: el tablero, la columna, el cabezal con el fuelle y la caja de la lámpara
  rect(18, 96, 50, 100, C.k); rect(19, 97, 49, 99, P.mesaLuzS); rect(46, 50, 48, 99, C.k); rect(47, 51, 47, 98, P.lMetalL);
  rect(26, 60, 46, 66, C.k); rect(27, 61, 45, 65, P.lMetal); rect(30, 52, 44, 60, C.k); rect(31, 53, 43, 59, P.lMetalS); rect(31, 53, 43, 53, P.lMetalL);
  for (let y = 67; y < 76; y += 2) rect(30 - (y % 4 ? 0 : 1), y, 42 + (y % 4 ? 0 : 1), y, C.k); rect(33, 76, 39, 80, C.k); rect(34, 77, 38, 79, P.lMetalL);
  // las tres cubetas (revelador, paro y fijador) en escorzo, con el líquido
  for (let k = 0; k < 3; k++) { const x = 92 + k * 34; poligono([[x, 100], [x + 28, 100], [x + 26, 96], [x + 2, 96]], C.k); poligono([[x + 1, 99], [x + 27, 99], [x + 25, 97], [x + 3, 97]], [hex('#6a2a26'), hex('#5a2a2a'), hex('#4a2a30')][k]); }
  // unas pinzas en la cubeta del medio
  linea(130, 95, 138, 90, P.lMetalL); linea(131, 96, 139, 91, P.lMetalS);
  // la pila honda con su grifo
  rect(204, 94, 262, 100, C.k); rect(205, 95, 261, 99, P.lMetal); rect(205, 95, 261, 95, P.lMetalL); rect(209, 96, 257, 99, P.lMetalS);
  rect(230, 76, 232, 90, C.k); rect(231, 77, 231, 89, P.lMetalL); rect(230, 76, 240, 78, C.k); rect(231, 77, 239, 77, P.lMetalL); rect(238, 78, 240, 81, C.k); disco(231, 74, 2, P.lMetalL);
  // el estante de los botes sobre la pila
  rect(186, 70, 222, 72, P.lMesaS); rect(186, 70, 222, 70, P.lMesaL);
  for (let k = 0; k < 5; k++) { const x = 188 + k * 7, hh = 8 + (k % 2) * 3; rect(x, 70 - hh, x + 5, 69, C.k); rect(x + 1, 71 - hh, x + 4, 69, k % 2 ? P.bote : P.lMetalL); rect(x + 1, 71 - hh, x + 1, 69, P.boteL); }
  // la puerta con la cortina negra de la esclusa de luz y la luz de «ocupado» encima (sin letras)
  rect(278, 52, 318, 131, C.k); rect(280, 54, 316, 131, P.lMetalS);
  for (let x = 281; x < 316; x++) { const c = (x % 5 === 0) ? P.moviolaD : (x % 5 === 1 ? hex('#2a2224') : hex('#1e181a')); rect(x, 55, x, 130, c); }
  rect(280, 54, 316, 56, P.lMetal); rect(293, 46, 303, 51, C.k);
  // la mesa de luz a la izquierda (en el término medio): la caja inclinada, el cristal blanco con tiras de negativos
  rect(20, 132, 22, 146, C.k); rect(70, 132, 72, 146, C.k);
  poligono([[16, 131], [76, 131], [72, 118], [20, 118]], C.k); poligono([[18, 130], [74, 130], [70.5, 120], [21.5, 120]], P.mesaLuz);
  for (let k = 0; k < 3; k++) { const y = 121 + k * 3; rect(26 - k, y, 66 + k, y + 1, P.negativo); for (let x = 27 - k; x < 66 + k; x += 5) rect(x, y, x + 3, y + 1, P.negativoL); }
  rect(16, 131, 76, 132, P.lMetalS);
  // la lupa cuentahílos sobre la mesa de luz
  disco(60, 125, 2, C.k); pset(60, 124, P.mesaLuz);
  // el suelo: hormigón bajo la luz roja, el enrejado de madera ante la pila y el sumidero
  for (let y = 131; y < 180; y++) for (let x = 0; x < 320; x++) { const n = h(x, y, 598), d = Math.hypot(x - 160, (y - 150) * 2.5); let c = d < 70 ? P.lSueloL : P.lSuelo; if (d > 64 && d < 76 && (x + y) % 2) c = P.lSuelo; if (y > 165 && (x + y) % 2) c = c === P.lSuelo ? P.lSueloS : P.lSuelo; if (n < 0.07) c = P.lSueloS; pset(x, y, c); }
  for (let y = 134; y < 148; y += 3) { rect(200, y, 266, y + 1, P.lMesa); rect(200, y, 266, y, P.lMesaL); } for (const x of [204, 232, 262]) rect(x, 134, x + 1, 147, P.lMesaS);
  for (let k = 0; k < 4; k++) rect(282 + k * 3, 170, 283 + k * 3, 170, P.lSueloS); disco(287, 170, 5, P.lSueloS); for (let k = -3; k <= 3; k += 2) rect(284 + k + 3, 168, 284 + k + 3, 172, C.k);
  // LA MESA DEL VISOR: el tablero de madera, el faldón, las patas y la sombra
  for (let y = 148; y < 152; y++) for (let x = 124; x < 198; x++) if ((x + y) % 2 === 0 || y < 150) pset(x, y, P.lSueloS);
  rect(126, 137, 194, 141, C.k); rect(127, 138, 193, 139, P.lMesaL); rect(127, 140, 193, 140, P.lMesa);
  rect(128, 142, 192, 145, C.k); rect(129, 142, 191, 144, P.lMesaS); for (const x of [129, 188]) { rect(x, 142, x + 3, 149, C.k); rect(x + 1, 143, x + 2, 149, P.lMesa); }
  // la moviola: la base, la columna, el capuchón de la pantalla, las dos bobinas en sus brazos, la manivela
  rect(142, 128, 180, 137, C.k); rect(143, 129, 179, 136, P.moviola); rect(143, 129, 179, 129, P.moviolaL); for (const x of [150, 158, 166]) { disco(x, 133, 1.5, P.moviolaD); pset(x, 132, P.moviolaL); }
  rect(144, 108, 176, 130, C.k); rect(145, 109, 175, 129, P.moviola); rect(145, 109, 175, 109, P.moviolaL); rect(175, 109, 175, 129, P.moviolaS);
  rect(146, 110, 174, 129, P.moviolaD);
  linea(144, 108, 140, 100, C.k); linea(176, 108, 182, 100, C.k); linea(145, 108, 141, 100, P.moviolaL); linea(177, 108, 183, 100, P.moviolaL);
  rect(180, 126, 186, 127, C.k); rect(186, 122, 187, 127, C.k); pset(186, 122, P.lMetalL);
}

function c_ofLabGeneral(R, t, o) {
  const P = O52;
  c_ofFijo(R, 'lab-general', () => c_ofLabFijo(R));
  // el farol rojo de revelado, con su halo que tiembla
  { const fl = 0.9 + 0.1 * Math.sin(t * 13) * Math.sin(t * 3.1); R.halo(252, 53, 18 * fl, [P.rojoHalo2, P.rojoHalo], 0.9);
    for (let y = 24; y < 84; y++) for (let x = 222; x < 283; x++) { const d = Math.hypot(x - 252, (y - 53) * 1.2) / 30; if (d < 1 && ((x + y) % 2 === 0 || d < 0.6)) c_ofTinte(R, x, y, P.rojoLuz, 0.22 * (1 - d) * fl); }
    R.rect(250, 40, 254, 44, C.k); R.rect(251, 38, 253, 40, P.lMetalS); R.rect(242, 44, 262, 61, C.k); R.rect(243, 45, 261, 60, P.lMetal); R.rect(243, 45, 261, 45, P.lMetalL);
    R.rect(245, 47, 259, 58, P.rojoHalo); for (let y = 47; y <= 58; y++) for (let x = 245; x <= 259; x++) { const g = 1 - Math.hypot(x - 252, y - 52) / 9; R.pset(x, y, g > 0.45 * fl ? P.rojoLuzL : g > 0.05 ? P.rojoLuz : P.rojoHalo); }
    for (let x = 247; x <= 257; x += 5) R.rect(x, 47, x, 58, P.rojoHalo); R.rect(245, 52, 259, 52, P.rojoHalo); R.rect(243, 61, 261, 62, P.lMetalS); }
  // la luz de «ocupado» sobre la puerta
  R.rect(294, 47, 302, 50, Math.floor(t * 0.5) % 4 ? P.rojoLuz : P.rojoHalo); R.pset(295, 47, P.rojoLuzL);
  // el reloj de revelado con las agujas luminosas verdes que giran
  { const x = 236, y = 32; R.disco(x, y, 8, C.k); R.disco(x, y, 7, P.moviolaD); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; R.pset(Math.round(x + Math.cos(a) * 5.5), Math.round(y + Math.sin(a) * 5.5), k % 3 ? hex('#3a6a4a') : P.verdeLum); }
    const a = t * 0.8 - Math.PI / 2, b = t * 0.07; R.linea(x, y, Math.round(x + Math.cos(a) * 6), Math.round(y + Math.sin(a) * 6), P.verdeLum); R.linea(x, y, Math.round(x + Math.cos(b) * 4), Math.round(y + Math.sin(b) * 4), hex('#4ac86a')); R.pset(x, y, P.verdeLum); }
  // el tendedero de negativos: el alambre con su comba, las pinzas y las tiras que se mecen
  { const xa = 96, xb = 228, ya = 26; for (let x = xa; x <= xb; x++) R.pset(x, ya + Math.round(Math.sin((x - xa) / (xb - xa) * Math.PI) * 4), P.lMetalL);
    for (let k = 0; k < 8; k++) { const x = xa + 8 + k * 16, yy = ya + Math.round(Math.sin((x - xa) / (xb - xa) * Math.PI) * 4), sw = Math.sin(t * 1.3 + k * 0.8) * 1.4, L = 26 + (k % 3) * 5;
      R.rect(x - 1, yy - 1, x + 1, yy + 2, P.lMetalL); for (let j = 3; j < L; j++) { const xx = Math.round(x + sw * j / L); R.pset(xx - 1, yy + j, P.negativo); R.pset(xx, yy + j, (j % 6 === 0) ? P.negativo : P.negativoL); R.pset(xx + 1, yy + j, P.negativo); if (j % 2) { R.pset(xx - 2, yy + j, P.lJunta); R.pset(xx + 2, yy + j, P.lJunta); } }
      R.rect(Math.round(x + sw) - 1, yy + L, Math.round(x + sw) + 1, yy + L + 2, P.lMetalS); } }
  // en la primera cubeta, la copia en la que van apareciendo los puntos; el líquido brilla
  { const u = (t % 8) / 8; R.rect(97, 97, 115, 99, c_ofMezcla(hex('#c8b8b0'), hex('#5a4a5a'), u * 0.8)); for (let k = 0; k < 5; k++) if (u > 0.2 + k * 0.1) R.pset(100 + k * 3, 97 + (k % 2) * 2, C.blanco);
    for (let k = 0; k < 3; k++) for (let c = 0; c < 4; c++) { const x = 95 + k * 34 + ((Math.floor(t * 3) + c * 7 + k * 3) % 24); R.pset(x, 97 + (c % 2), hex('#c86a5a')); } }
  // la gota del grifo que cae cada 1,6 s a la pila, y su onda
  { const u = (t % 1.6) / 1.6; if (u < 0.6) { const y = Math.round(82 + u / 0.6 * 14); R.pset(239, y, P.rojoLuzL); R.pset(239, y - 1, P.rojoHalo); } else { const r = Math.round((u - 0.6) * 10); R.pset(239 - r, 97, P.lMetalL); R.pset(239 + r, 97, P.lMetalL); } }
  // la lámpara blanca que cuelga sobre la mesa del visor y su cono de luz (tramado)
  { R.rect(160, 16, 160, 56, P.lMetalS); R.poligono([[150, 64], [170, 64], [165, 56], [155, 56]], C.k); R.poligono([[152, 63], [168, 63], [164, 57], [156, 57]], P.lMetal); R.rect(152, 63, 168, 64, P.luzBlanca);
    for (let y = 66; y < 137; y++) { const w = 8 + (y - 66) * 0.42; for (let x = Math.round(160 - w); x <= Math.round(160 + w); x++) if (((x + y) % 3 === 0) && (x < 144 || x > 176 || y < 108)) c_ofTinte(R, x, y, P.luzBlanca, 0.12 + 0.08 * (1 - Math.abs(x - 160) / w)); }
    for (let x = 127; x <= 193; x++) c_ofTinte(R, x, 138, P.luzBlanca, 0.45); }
  // las bobinas de la moviola, que giran a saltos (fotograma a fotograma), y la película que baja a la pantalla
  { const ang = Math.floor(t * 2) * 0.5 + (t * 2 % 1 < 0.12 ? (t * 2 % 1) / 0.12 * 0.5 : 0.5);
    c_ofBobina(R, 140, 99, 8, ang, 0.7); c_ofBobina(R, 183, 99, 8, -ang * 0.8, 0.35);
    R.linea(140, 107, 146, 112, O52.pelicula); R.linea(183, 107, 174, 112, O52.pelicula); }
  // la pantalla del visor con su resplandor en la mesa y su manivela que gira
  c_ofPelicula(R, 148, 112, 172, 128, t, o);
  for (let x = 144; x <= 176; x++) c_ofTinte(R, x, 130, hex('#c8d8e8'), 0.25);
  { const a = Math.floor(t * 2) * Math.PI; R.linea(187, 124, Math.round(187 + Math.cos(a) * 3), Math.round(124 + Math.sin(a) * 3), P.lMetalL); }
  return { suelo: 152, libre: [20, 270], huecos: [[20, 100], [220, 270]], mesa: [126, 194, 138], visor: [148, 112, 172, 128], analistas: [110, 210], puerta: [280, 48, 316, 130],
    mesaLuz: [18, 74, 120], farol: [252, 53] };
}

// · el laboratorio de cerca: la pantalla del visor a escala grande en su carcasa, las bobinas, la mesa
function c_ofLabCercaFijo(R) {
  const P = O52, { rect, pset, linea, disco, poligono } = R;
  // el fondo: la pared roja desenfocada (bloques grandes y blandos) con dos manchas de luz del farol
  for (let y = 0; y < 142; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot(x - 300, (y - 140) * 1.4), n = h(x >> 2, y >> 2, 600); let c = d < 90 ? P.lParedL : d < 200 ? P.lPared : P.lParedS; if ((d > 84 && d < 96) || (d > 194 && d < 206)) c = (x + y) % 2 ? c : P.lPared; if (y < 22 && x > 18 && x < 172) c = P.lParedS; if (n < 0.08 && y > 22) c = P.lParedS; pset(x, y, c); }
  for (let y = 26; y < 142; y += 14) for (let x = 0; x < 320; x++) if (h(x >> 3, y, 601) < 0.6) c_ofTinte(R, x, y, P.lJunta, 0.4);
  // la mesa: el tablero de madera, iluminado por la lámpara blanca desde arriba; el canto
  for (let y = 142; y < 157; y++) for (let x = 0; x < 320; x++) { const n = h(x >> 2, y, 602), d = Math.abs(x - 160) / 180; let c = d < 0.5 ? P.lMesaL : P.lMesa; if (n < 0.2) c = d < 0.5 ? P.lMesa : P.lMesaS; if (((x + y * 3) % 23) === 0) c = P.lMesaS; pset(x, y, c); }
  rect(0, 142, 319, 142, P.lMesaS); rect(0, 157, 319, 161, C.k); rect(0, 158, 319, 159, P.lMesaS); rect(0, 158, 319, 158, P.lMesa);
  // el suelo oscuro
  for (let y = 162; y < 180; y++) for (let x = 0; x < 320; x++) pset(x, y, h(x, y, 603) < 0.1 ? P.lSueloS : (y > 170 && (x + y) % 2 ? P.lSueloS : P.lSuelo));
  // los brazos de las bobinas
  for (const [x0, x1] of [[40, 80], [240, 280]]) { rect(x0, 86, x1, 91, C.k); rect(x0, 87, x1, 89, P.moviolaL); rect(x0, 90, x1, 90, P.moviolaS); }
  // la carcasa de la moviola: el capuchón alrededor de la pantalla, los biseles con luz y sombra, el textura martelé
  rect(74, 26, 246, 143, C.k);
  for (let y = 27; y < 143; y++) for (let x = 75; x < 246; x++) { const n = h(x, y, 604); pset(x, y, n < 0.15 ? P.moviolaS : n > 0.9 ? P.moviolaL : P.moviola); }
  rect(75, 27, 245, 28, P.moviolaL); rect(75, 27, 76, 142, P.moviolaL); rect(244, 27, 245, 142, P.moviolaS); rect(75, 141, 245, 142, P.moviolaS);
  rect(84, 34, 236, 136, C.k); rect(85, 35, 235, 135, P.moviolaD); rect(86, 36, 234, 37, P.moviolaS); rect(86, 36, 87, 134, P.moviolaS);
  for (const [x, y] of [[80, 31], [240, 31], [80, 138], [240, 138]]) { disco(x, y, 1.5, P.moviolaS); pset(x - 1, y - 1, P.moviolaL); }
  // el panel de mandos bajo la pantalla (en el capuchón, sin letras): mandos redondos, palancas
  rect(98, 136, 222, 140, P.moviolaS);
  for (const x of [104, 118, 202, 216]) { disco(x, 138, 2.5, C.k); disco(x, 138, 1.8, P.moviolaL); pset(x - 1, 137, C.blanco); }
  // los objetos de la mesa: una lata de película abierta, la lupa, el cuaderno con los puntos dibujados a lápiz, el lápiz
  disco(110, 150, 10, C.k); disco(110, 150, 9, P.lataL); disco(110, 150, 7, P.lata); disco(110, 150, 6, P.pelicula); disco(110, 150, 2, P.lataL);
  for (let i = 0; i < 18; i++) { const x = 92 + i * 3; rect(x, 144 + (i % 2), x + 2, 145 + (i % 2), P.lataL); }
  rect(196, 145, 232, 155, C.k); rect(197, 146, 231, 154, hex('#e8dcc4')); for (let y = 148; y < 154; y += 2) rect(198, y, 230, y, hex('#c8bca4'));
  for (const [x, y] of [[204, 149], [210, 151], [214, 148], [219, 150], [224, 152]]) { pset(x, y, hex('#4a4a52')); pset(x + 1, y, hex('#4a4a52')); }
  linea(234, 154, 246, 148, hex('#e8c040')); linea(235, 155, 247, 149, hex('#b8901c')); pset(246, 148, hex('#3a3a3a'));
  disco(170, 151, 4, C.k); disco(170, 151, 3, hex('#c8d8e8')); pset(169, 150, C.blanco); linea(173, 154, 180, 157, C.k); linea(174, 154, 181, 157, P.lMesaS);
}

function c_ofLabCerca(R, t, o) {
  const P = O52;
  c_ofFijo(R, 'lab-cerca', () => c_ofLabCercaFijo(R));
  // el farol rojo desenfocado del fondo (una mancha que respira) y la luz del cuarto que tiembla
  { const fl = 0.9 + 0.1 * Math.sin(t * 11) * Math.sin(t * 2.7); R.halo(306, 120, 16 * fl, [P.rojoHalo, P.rojoLuz], 0.8); }
  // las bobinas que giran a saltos y la película que corre por los rodillos hasta la ventanilla
  const paso = Math.floor(t * 2), sub = (t * 2) % 1, ang = paso * 0.5 + (sub < 0.12 ? sub / 0.12 * 0.5 : 0.5);
  c_ofBobina(R, 40, 88, 26, ang, 0.75); c_ofBobina(R, 280, 88, 26, -ang * 0.8, 0.4);
  for (const [xa, xb, s] of [[40, 74, 1], [280, 246, -1]]) {
    const ya = 114; R.linea(xa + s * 2, ya, xb, 140, P.pelicula); R.linea(xa + s * 3, ya, xb + s, 140, P.pelicula); R.linea(xa + s * 4, ya, xb + s * 2, 140, P.negativoL);
    for (let k = 0; k < 6; k++) { const u = ((k / 6) + paso * 0.08) % 1, x = Math.round(xa + s * 3 + (xb - xa - s * 3) * u), y = Math.round(ya + (140 - ya) * u); R.pset(x, y, P.lMetalL); } }
  for (const x of [72, 248]) { R.disco(x, 140, 3, C.k); R.disco(x, 140, 2, P.bobinaL); R.pset(x, 140, P.bobinaS); }
  // la pantalla grande con la película
  c_ofPelicula(R, 90, 40, 230, 130, t, o);
  // el reflejo de la lámpara en el cristal de la pantalla y el resplandor del visor sobre la mesa
  for (let i = 0; i < 18; i++) for (const d of [8, 12]) c_ofTinte(R, 92 + d + i, 128 - i * 4, C.blanco, 0.12);
  for (let y = 143; y < 150; y++) for (let x = 100; x < 220; x++) if ((x + y) % 2 === 0) c_ofTinte(R, x, y, hex('#c8d8e8'), 0.25 - (y - 143) * 0.03);
  // el piloto ámbar del panel, encendido, y el contador de fotogramas que gira (una rueda con rayas, sin cifras)
  R.disco(160, 138, 2, C.k); R.disco(160, 138, 1.4, Math.sin(t * 4) > -0.6 ? P.ambar : hex('#8a5a20')); R.pset(159, 137, hex('#fff0b0'));
  { R.rect(136, 136, 150, 140, C.k); R.rect(137, 137, 149, 139, P.marfil); for (let k = 0; k < 4; k++) { const x = 137 + ((k * 4 + paso) % 13); R.rect(x, 137, x, 139, P.baq); } }
  { R.rect(170, 136, 184, 140, C.k); R.rect(171, 137, 183, 139, P.marfil); for (let k = 0; k < 3; k++) { const x = 171 + ((k * 4 + Math.floor(paso / 4)) % 13); R.rect(x, 137, x, 139, P.baq); } }
  return { suelo: 170, libre: [20, 300], lados: [[20, 80], [240, 300]], visor: [90, 40, 230, 130], bobinas: [[40, 88], [280, 88]], mesa: [0, 320, 142] };
}

// la paleta del Apolo: la noche del despegue, el cohete y la llama, la cabina gris y beige, el espacio, el oro del
// módulo lunar, los copos y la Tierra
const AP = pal({
  cieloN0: '#05071a', cieloN1: '#0b0f2c', cieloN2: '#181a3c', cieloN3: '#33284a', brillo: '#4e3450', brillo2: '#6a3e4a', via1: '#1e2040',
  nubeN0: '#10152c', nubeN1: '#1c2240', nubeN2: '#2e2c4c', nubeN3: '#4a3a56', nubeLuz: '#c8703a',
  tierraN: '#080a14', tierraN1: '#11141e', vab: '#1e2434', vabL: '#343c52', vabS: '#141826', ventanaN: '#ffd27a',
  torre: '#9a2e28', torreL: '#d8583a', torreS: '#5a1c20', torreSS: '#2a1018',
  horm: '#4a4652', hormL: '#6c6674', hormS: '#2c2a36', hormSS: '#1c1a24',
  aguaN: '#070e22', aguaN1: '#0c1832', carrizo: '#0a140e', carrizoL: '#18281a',
  pradoN: '#121a14', pradoN1: '#1a241c', pradoN2: '#243022', arenaN: '#2c2824', arenaN1: '#3a342c', palma: '#0a110c', palmaL: '#17221a',
  cohB: '#f2f2f6', cohM: '#c6c6d2', cohS: '#8c8c9e', cohSS: '#5a5a6e', cohK: '#15151c', cohKL: '#33333e', motor: '#26262e', motorL: '#5c5c68',
  llama0: '#fffbe8', llama1: '#ffe27a', llama2: '#ffa83a', llama3: '#e8602a', llama4: '#9a2e1e',
  humo0: '#fff0d8', humo1: '#e6c8a8', humo2: '#b49c90', humo3: '#786670', humo4: '#463c4c',
  foco: '#fff6dc', agua: '#a8c8e8',
  pan: '#7c8590', panL: '#a2abb6', panLL: '#c6ced6', panS: '#59626c', panSS: '#363c44', cara: '#16181c', caraL: '#2c3036',
  tela: '#d6d0be', telaL: '#e8e3d4', telaS: '#b4ac98', telaSS: '#8a826e', asiento: '#56627a', asientoL: '#7a86a0', asientoS: '#353d50',
  mang: '#4a6a9c', mangL: '#7a9ac8', mangS: '#2a4068', ambar: '#ffb83a', ambarS: '#5a3a14', rojo: '#e03a2a', verde: '#6af09a', verdeS: '#163c26',
  negro: '#04040a', espacio1: '#0a0a18', estrella: '#eef0ff', estrellaS: '#7c84a8', via: '#141428',
  oro0: '#4a2e0c', oro1: '#9a6a1a', oro2: '#d4a236', oro3: '#f2cc68', oro4: '#fff4c4',
  pla0: '#3a3e4a', pla1: '#767c8a', pla2: '#b2b8c4', pla3: '#dfe3ec', pla4: '#ffffff',
  copo: '#ffffff', copoS: '#9aaed4', copoO: '#ffd468', copoOS: '#b0822c',
  mar0: '#0c2560', mar1: '#183f96', mar2: '#2864ba', mar3: '#4a8ad6', selva: '#3a6a34', sabana: '#8c8a4c', desierto: '#c8a468', desiertoL: '#e2c288',
  hielo: '#eef4fa', nube: '#f6f8fc', nubeS: '#c0cadc', halo: '#7ab8ff', noche: '#0a0e22',
});

// el color de (r, g, b) con su recorte, la mezcla de dos colores y el «encendido» por la llamarada (más claro y naranja)
const d_rgb = (r, g, b) => (0xff000000 | (Math.max(0, Math.min(255, b | 0)) << 16) | (Math.max(0, Math.min(255, g | 0)) << 8) | Math.max(0, Math.min(255, r | 0))) >>> 0;

const d_mix = (a, b, u) => d_rgb((a & 255) + ((b & 255) - (a & 255)) * u, ((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * u, ((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * u);

const d_enciende = (c, f) => { const k = 1 + 1.15 * f; return d_rgb((c & 255) * k + 110 * f, ((c >> 8) & 255) * k + 46 * f, ((c >> 16) & 255) * (1 + 0.2 * f)); };

// un tramo suavizado de 0 a 1 entre a y b (como R.tramo)
const d_tramo = (v, a, b) => { const p = Math.max(0, Math.min(1, (v - a) / Math.max(1e-6, b - a))); return p * p * (3 - 2 * p); };

// los fondos fijos, pintados una vez por R y por vista (búferes de R.nuevo())
const D_BUF = new WeakMap();

function d_buf(R, clave, pinta) { let m = D_BUF.get(R); if (!m) D_BUF.set(R, m = new Map()); let b = m.get(clave); if (!b) { b = pinta(); m.set(clave, b); } return b; }

// pset con máscara: solo pinta donde la máscara m vale v (el hueco de una ventanilla, el cielo)
const d_psM = (R, m, v) => (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < 320 && y >= 0 && y < 180 && m[y * 320 + x] === v) R.buf[y * 320 + x] = c; };

// ruido suave por octavas (0–1)
const d_fbm = (R, x, y) => R.vnoise(x, y) * 0.55 + R.vnoise(x * 2.1 + 7, y * 2.1 + 3) * 0.3 + R.vnoise(x * 4.3 + 1, y * 4.3 + 9) * 0.15;

// d_copo(R, x, y, t, o): UNA CHISPA DEL APOLO: un copo plano que da vueltas sobre sí mismo: de canto es un punto
// apagado, inclinado un trazo corto y, cuando da la cara al sol, destella en cruz. o.fase 0–1 (cada copo, la suya),
// o.tam 1–5 (tamaño), o.dorado (dorado en vez de blanco), o.vel (lo deprisa que gira), o.ps (un pset propio, para
// recortarlo a una ventanilla). Exportada: la escena pinta con ella los copos que giran alrededor de Atom.
export function d_copo(R, x, y, t, o = {}) {
  const ps = o.ps ?? R.pset, s = o.tam ?? 1, f = o.fase ?? 0, v = o.vel ?? 1;
  const giro = t * 2.1 * v + f * 6.283, a = Math.abs(Math.cos(giro)), ang = f * 3.1 + t * 0.8 * v;
  const C1 = o.dorado ? AP.copoO : AP.copo, C2 = o.dorado ? AP.copoOS : AP.copoS;
  x = Math.round(x); y = Math.round(y);
  if (a > 0.975) {   // de cara al sol: el destello en cruz (más largo en el instante justo)
    const L = Math.round(s * 0.7 + (a > 0.993 ? 2 : 1));
    ps(x, y, AP.copo);
    for (let k = 1; k <= L; k++) { const c = k === 1 ? C1 : k === L ? C2 : C1; ps(x + k, y, c); ps(x - k, y, c); ps(x, y + k, c); ps(x, y - k, c); }
    if (s >= 3) { ps(x + 1, y + 1, C2); ps(x - 1, y - 1, C2); ps(x + 1, y - 1, C2); ps(x - 1, y + 1, C2); }
    return;
  }
  const len = Math.round(s * a * 0.9), dx = Math.cos(ang), dy = Math.sin(ang);
  if (len === 0) { ps(x, y, C2); return; }
  for (let k = -len; k <= len; k++) {
    const px = x + Math.round(dx * k), py = y + Math.round(dy * k);
    ps(px, py, Math.abs(k) <= len * 0.4 && a > 0.45 ? C1 : C2);
    if (s >= 3 && a > 0.35 && Math.abs(k) < len) ps(px - Math.round(dy), py + Math.round(dx), C2);   // la cara del copo, de lado
  }
}

// el enjambre de copos dentro de la caja r = [x0, y0, x1, y1]: n copos de los que se ven los de k / n < o.chispas;
// derivan despacio (viajan con la nave), suben y bajan y giran; o.remolino 0–1 los junta en un corro alrededor del
// centro de la caja (o de o.centro), que gira. o.tam (máximo), o.semilla, o.ps (recorte).
function d_enjambre(R, t, r, n, o = {}) {
  const ch = o.chispas ?? 0; if (ch <= 0) return;
  const W = r[2] - r[0] + 20, H = r[3] - r[1] + 20, sm = o.semilla ?? 0, rem = o.remolino ?? 0;
  const cen = o.centro ?? [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2], rr = Math.min(r[2] - r[0], r[3] - r[1]) * 0.32;
  for (let k = 0; k < n; k++) {
    if (k / n >= ch) break;
    const vx = 1.2 + h(k, sm + 3) * 2.4, vy = (h(k, sm + 4) - 0.5) * 1.6;
    let x = r[0] - 10 + (((h(k, sm + 1) * W + t * vx) % W) + W) % W, y = r[1] - 10 + (((h(k, sm + 2) * H + t * vy) % H) + H) % H + Math.sin(t * 0.7 + k) * 2;
    if (rem > 0) { const a = k / n * 6.283 + t * 1.6, rad = rr * (0.55 + (k % 3) * 0.25); x = lerp(x, cen[0] + Math.cos(a) * rad, rem); y = lerp(y, cen[1] + Math.sin(a) * rad * 0.8, rem); }
    d_copo(R, x, y, t, { fase: h(k, sm + 5), tam: 1 + Math.floor(h(k, sm + 6) * (o.tam ?? 2)), dorado: h(k, sm + 7) < 0.4, vel: 0.6 + h(k, sm + 8) * 0.9, ps: o.ps });
  }
}

// la Tierra vista desde el Apolo 17 (la «canica azul»): un disco de centro (cx, cy) y radio r con océanos de tres
// azules, África y Arabia de desierto, sabana y selva, la Antártida y el hielo del norte, nubes en remolinos que
// giran despacio (dos capas), el lado de la noche tramado y el halo azul del borde. o.luz [lx, ly, lz] (de dónde
// viene el sol), o.mascara + o.valor (solo pinta donde la máscara vale eso), o.caja (el recuadro que se recorre).
function d_tierra(R, cx, cy, r, t, o = {}) {
  const P = R.buf, M = o.mascara, mv = o.valor ?? 1, cj = o.caja ?? [0, 0, 319, 179], b4 = R.b4;
  let [lx, ly, lz] = o.luz ?? [0.5, -0.45, 0.74]; const ln = Math.hypot(lx, ly, lz); lx /= ln; ly /= ln; lz /= ln;
  const x0 = Math.max(cj[0], Math.floor(cx - r - 4)), x1 = Math.min(cj[2], Math.ceil(cx + r + 4)), y0 = Math.max(cj[1], Math.floor(cy - r - 4)), y1 = Math.min(cj[3], Math.ceil(cy + r + 4));
  const giro = t * 0.006 + (o.giro ?? 0), haloR = Math.max(2, r * 0.035);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const i = y * 320 + x; if (M && M[i] !== mv) continue;
    const nx = (x + 0.5 - cx) / r, ny = (y + 0.5 - cy) / r, d2 = nx * nx + ny * ny;
    if (d2 > 1) {   // el halo de la atmósfera, tramado
      const e = (Math.sqrt(d2) - 1) * r / haloR; if (e < 1 && b4(x, y) < (1 - e) * 0.85) P[i] = d_mix(P[i], AP.halo, 0.55 * (1 - e)); continue;
    }
    const nz = Math.sqrt(1 - d2), lat = Math.asin(-ny * 0.96 - 0.04), lon = Math.atan2(nx, nz) + giro;
    // las tierras: África y Arabia hacia el centro de la vista, con la costa de ruido
    const u = lon * 2.6, v = lat * 2.6, af = 1 - Math.hypot((lon - 0.05) * 1.25, (lat - 0.12) * 0.85) * 1.55, ar = 1 - Math.hypot((lon - 0.62) * 2.6, (lat - 0.42) * 2.4) * 1.6;
    const ns = d_fbm(R, u * 1.6 + 11, v * 1.6 + 5), tierra = Math.max(af, ar) + (ns - 0.5) * 0.7 > 0.12;
    let c;
    if (lat < -1.08 + (ns - 0.5) * 0.25 || lat > 1.3) c = AP.hielo;
    else if (tierra) { const sec = Math.abs(lat - 0.36) < 0.24 || ar > 0.1 ? 1 : Math.abs(lat) < 0.16 ? 0 : 0.5, j = ns + (sec - 0.5) * 0.6;
      c = j > 0.62 ? AP.desiertoL : j > 0.48 ? AP.desierto : j > 0.36 ? AP.sabana : AP.selva; }
    else { const p = ns + Math.max(af, ar, 0) * 0.5; c = p > 0.66 ? AP.mar3 : p > 0.5 ? AP.mar2 : p > 0.34 ? AP.mar1 : AP.mar0; }
    // las nubes: dos capas que giran despacio, con remolinos en las latitudes medias y la franja del ecuador
    const cu = lon * 3.2 + t * 0.02, cv = lat * 4.2 + Math.sin(lon * 5 + lat * 3 + t * 0.05) * 0.35;
    const nb = d_fbm(R, cu + 31, cv + 17) + (Math.abs(Math.abs(lat) - 0.85) < 0.25 ? 0.12 : 0) + (Math.abs(lat) < 0.1 ? 0.08 : 0);
    if (nb > 0.6) c = nb > 0.68 ? AP.nube : AP.nubeS; else if (nb > 0.56 && b4(x, y) < 0.5) c = AP.nubeS;
    // la luz del sol: el lado de la noche, tramado, y el borde algo más oscuro
    const I = nx * lx + ny * ly + nz * lz, q = I + (b4(x, y) - 0.5) * 0.16;
    if (q < 0) c = q < -0.08 ? AP.noche : d_mix(c, AP.noche, 0.7);
    else if (q < 0.22) c = d_mix(c, AP.noche, 0.45);
    else if (nz < 0.2 && b4(x + 1, y) < 0.5) c = d_mix(c, AP.halo, 0.35);
    P[i] = c;
  }
}

// el fondo fijo de la noche del despegue: el búfer de noche (n), el mismo encendido por la llamarada (l), y las
// máscaras del cielo (donde pasan las nubes y titilan las estrellas) y del agua (donde se refleja)
function d_fondoDespegue(R) {
  const n = R.nuevo(), cielo = new Uint8Array(57600), agua = new Uint8Array(57600), b4 = R.b4;
  const prev = R.usar(n);
  const { pset, rect, linea, poligono, disco } = R;
  // el cielo tramado: cuatro tonos de arriba abajo, el resplandor de la rampa y la Vía Láctea tenue
  const st = [[0, AP.cieloN0], [52, AP.cieloN1], [92, AP.cieloN2], [120, AP.cieloN3]];
  for (let y = 0; y < 127; y++) for (let x = 0; x < 320; x++) {
    let k = 0; while (k < st.length - 2 && y >= st[k + 1][0]) k++;
    const f = (y - st[k][0]) / (st[k + 1][0] - st[k][0]);
    let c = b4(x, y) < f ? st[k + 1][1] : st[k][1];
    const d = Math.hypot((x - 200) / 1.7, y - 122) / 95;
    if (d < 1 && b4(x + 1, y + 2) < (1 - d) * (1 - d) * 0.85) c = d < 0.42 && b4(x, y) < 0.5 ? AP.brillo2 : AP.brillo;
    const vl = Math.abs((y - 20) - (x - 40) * 0.42);
    if (vl < 16 && y > 24 && !(x > 266 && y < 50) && h(x, y, 3) < 0.13 * (1 - vl / 16)) c = AP.via1;
    pset(x, y, c);
  }
  const soloCielo = n.slice();
  // el horizonte: la arboleda lejana, el edificio de ensamblaje (VAB) y la otra rampa (39B)
  for (let x = 0; x < 320; x++) { const hz = 116 - Math.round(R.vnoise(x * 0.09, 2) * 4); for (let y = hz; y < 127; y++) pset(x, y, y === hz || h(x, y, 4) < 0.08 ? AP.tierraN1 : AP.tierraN); }
  rect(36, 90, 60, 121, AP.vab); rect(57, 90, 60, 121, AP.vabL); rect(36, 90, 60, 90, AP.vabL); rect(36, 91, 37, 121, AP.vabS);
  for (let y = 94; y < 121; y += 4) linea(37, y, 56, y, AP.vabS);
  rect(43, 97, 49, 121, AP.vabS); for (let y = 99; y < 121; y += 3) linea(43, y, 49, y, AP.vab);
  for (let k = 0; k < 14; k++) pset(38 + Math.floor(h(k, 5) * 18), 93 + Math.floor(h(k, 6) * 26), h(k, 7) < 0.5 ? AP.ventanaN : AP.vabL);
  rect(62, 108, 74, 121, AP.vabS); rect(62, 108, 74, 108, AP.vab);   // el edificio bajo de al lado
  for (let y = 100; y < 121; y++) { pset(110, y, AP.torreSS); pset(113, y, AP.torreSS); if (y % 3 === 0) linea(110, y, 113, y, AP.torreS); }
  linea(106, 99, 114, 99, AP.torreS);
  // la rampa 39A: el montículo de hormigón con su foso de la llama, y la plataforma de lanzamiento
  // (un montículo de taludes rectos y matorral oscuro, no un disco: nada que recuerde a un platillo)
  poligono([[150, 127], [170, 119], [234, 119], [254, 127]], (x, y) => { const m = R.vnoise(x * 0.4, y * 0.6); return m > 0.62 ? AP.carrizoL : m > 0.35 ? AP.carrizo : AP.tierraN1; });
  rect(170, 118, 234, 119, AP.hormS); linea(170, 118, 234, 118, AP.horm);
  poligono([[112, 127], [120, 127], [172, 119], [168, 119]], (x, y) => (x + y) % 5 === 0 ? AP.hormS : AP.horm);   // la rampa del transportador
  rect(174, 119, 178, 122, AP.hormSS); linea(174, 119, 178, 119, AP.hormS);   // la boca del foso de la llama
  rect(228, 112, 236, 118, AP.vab); rect(228, 112, 236, 112, AP.vabL); pset(230, 115, AP.ventanaN); pset(233, 115, AP.ventanaN);
  rect(158, 115, 166, 120, AP.cohSS); rect(158, 115, 166, 115, AP.cohS); linea(166, 116, 166, 120, AP.vabS); rect(240, 116, 246, 122, AP.cohSS); rect(240, 116, 246, 116, AP.cohS);
  for (const x of [160, 164, 242]) pset(x, 117, AP.ventanaN);
  rect(178, 113, 224, 118, AP.hormS); rect(178, 113, 224, 113, AP.hormL); for (const x of [180, 190, 212, 222]) rect(x, 119, x + 1, 121, AP.hormSS);
  for (let x = 180; x < 224; x += 4) pset(x, 115, AP.hormSS);
  // la torre de servicio (LUT): celosía roja, más clara abajo (la alumbran los focos) y oscura arriba; la grúa
  const tono = (y) => { const g = (y - 28) / 86 + (b4(y, y) - 0.5) * 0.25; return g > 0.75 ? AP.torreL : g > 0.45 ? AP.torre : g > 0.18 ? AP.torreS : AP.torreSS; };
  for (let y = 28; y <= 113; y++) { pset(182, y, tono(y)); pset(190, y, tono(y)); }
  for (let y = 30; y < 113; y += 6) { linea(182, y, 190, y, tono(y)); const a = (y / 6) % 2 ? 1 : 0; linea(a ? 182 : 190, y, a ? 190 : 182, y + 6, tono(y + 3)); }
  rect(185, 40, 187, 112, AP.torreSS); for (let y = 42; y < 112; y += 5) pset(186, y, AP.ventanaN);   // el ascensor
  linea(170, 26, 196, 26, AP.torreS); linea(170, 27, 196, 27, AP.torreSS); rect(180, 22, 186, 25, AP.torreS); linea(172, 28, 172, 34, AP.tierraN1);
  // los tres focos de xenón y sus haces, tramados, que apuntan al cohete
  const haz = (x0, y0, xa, ya, xb, yb, fu) => {
    poligono([[x0, y0], [xa, ya], [xb, yb]], (x, y) => { const p = R.pget(x, y), g = 1 - Math.abs(y - y0) / 110; return b4(x, y) < 0.34 * g * fu ? d_mix(p, AP.foco, 0.32) : p; });
  };
  haz(152, 124, 188, 40, 206, 52, 1); haz(252, 124, 196, 58, 212, 46, 0.9); haz(232, 126, 192, 96, 214, 80, 0.7);
  for (const [x, y] of [[152, 124], [252, 124], [232, 126]]) { rect(x - 2, y - 2, x + 2, y, AP.hormS); pset(x - 1, y - 2, AP.foco); pset(x, y - 2, AP.foco); pset(x + 1, y - 2, AP.cohM); }
  for (let i = 0; i < 57600; i++) if (n[i] === soloCielo[i] && i < 127 * 320) cielo[i] = 1;
  // la marisma: el agua tramada en vetas y dos islas de carrizo
  for (let y = 127; y <= 147; y++) for (let x = 0; x < 320; x++) { pset(x, y, h(x >> 3, y, 5) < 0.3 && b4(x, y) < 0.5 ? AP.aguaN1 : AP.aguaN); agua[y * 320 + x] = 1; }
  const isla = (x0, x1, yb) => { for (let x = x0; x <= x1; x++) { const top = yb - 2 - Math.round(R.vnoise(x * 0.3, yb) * 3); for (let y = top; y <= yb; y++) { pset(x, y, y === top || (h(x, y, 6) < 0.25) ? AP.carrizoL : AP.carrizo); agua[y * 320 + x] = 0; } if (h(x, yb, 7) < 0.3) { pset(x, top - 1, AP.carrizoL); agua[(top - 1) * 320 + x] = 0; } } };
  isla(16, 98, 137); isla(234, 319, 144);
  // la orilla de delante: hierba de noche con matas, el camino de arena, una nevera y un trípode con su telescopio
  for (let x = 0; x < 320; x++) { const top = 147 + Math.round(R.vnoise(x * 0.06, 7) * 3);
    for (let y = top; y < 180; y++) { agua[y * 320 + x] = 0; const nz = R.vnoise(x * 0.25, y * 0.4);
      let c = nz > 0.62 ? AP.pradoN2 : nz > 0.4 ? AP.pradoN1 : AP.pradoN;
      const cam = Math.abs(x - (150 + (180 - y) * 0.7)) < 7 + (y - 147) * 0.35; if (cam) c = h(x, y, 8) < 0.3 ? AP.arenaN1 : AP.arenaN;
      if (y === top) c = AP.pradoN2; pset(x, y, c); }
    if (h(x, 9, 9) < 0.35) { const y = 152 + Math.floor(h(x, 10) * 26); linea(x, y, x, y - 2, AP.pradoN2); } }
  rect(46, 160, 56, 166, hex('#5a2a24')); rect(46, 160, 56, 161, hex('#8a4a3a')); rect(49, 159, 53, 159, AP.cohS); linea(46, 167, 56, 167, AP.palma);
  linea(268, 158, 264, 166, AP.cohSS); linea(268, 158, 272, 166, AP.cohSS); linea(268, 158, 268, 166, AP.cohSS); rect(264, 155, 273, 157, AP.cohKL); pset(273, 155, AP.cohM); linea(262, 167, 274, 167, AP.palma);
  // los coches de 1972 aparcados a la izquierda (sedán, ranchera y otro sedán): carrocería, cristales, cromados
  const coche = (x, yb, w, col, colL) => {
    rect(x, yb - 5, x + w, yb - 2, col); rect(x, yb - 5, x + w, yb - 5, colL); poligono([[x + 5, yb - 5], [x + 8, yb - 9], [x + w - 7, yb - 9], [x + w - 4, yb - 5]], col);
    linea(x + 8, yb - 9, x + w - 7, yb - 9, colL); rect(x + 7, yb - 8, x + 11, yb - 6, hex('#1a2a4a')); rect(x + 13, yb - 8, x + w - 7, yb - 6, hex('#1a2a4a')); pset(x + 8, yb - 8, hex('#5a7aa8'));
    linea(x, yb - 2, x + w, yb - 2, AP.cohS); pset(x, yb - 4, hex('#d8c070')); disco(x + 4, yb - 1, 1.6, AP.cohK); disco(x + w - 4, yb - 1, 1.6, AP.cohK); linea(x + 1, yb + 1, x + w - 1, yb + 1, AP.palma);
  };
  coche(4, 152, 22, hex('#3a2a2c'), hex('#5a4448')); coche(30, 153, 25, hex('#2a3634'), hex('#46585a')); coche(56, 151, 20, hex('#3a3626'), hex('#5a5440'));
  // las gradas de prensa a la derecha: tres gradas de madera con su barandilla y la gente sentada (cabecitas)
  for (let k = 0; k < 3; k++) { const y = 138 + k * 5, x0 = 246 + k * 3; rect(x0, y, 318, y + 4, AP.arenaN); rect(x0, y, 318, y, AP.arenaN1); for (let x = x0 + 2; x < 316; x += 4) if (h(x, k, 11) < 0.7) { const cc = [hex('#4a3a5a'), hex('#5a3a32'), hex('#3a4a5a'), hex('#5a5236')][Math.floor(h(x, k, 12) * 4)]; rect(x, y - 3, x + 1, y - 1, cc); pset(x, y - 4, hex('#6a5040')); pset(x + 1, y - 4, hex('#6a5040')); } }
  for (let x = 248; x < 318; x += 10) linea(x, 153, x, 157, AP.palma); linea(246, 135, 318, 135, AP.cohSS);
  // el búfer encendido: lo mismo, más claro y naranja cuanto más cerca de la rampa
  const l = R.nuevo();
  for (let y = 0, i = 0; y < 180; y++) for (let x = 0; x < 320; x++, i++) { const f = Math.max(0.1, Math.min(1, 1 - Math.hypot((x - 200) / 1.3, y - 122) / 230)) ** 1.4; l[i] = d_enciende(n[i], y > 147 ? Math.min(0.4, f) : f); }
  R.usar(prev);
  return { n, l, cielo, agua };
}

// las nubes de noche: tres capas (lejos, medio, cerca) a tres velocidades, cada nube de varios lóbulos con cuatro
// tonos (la panza más clara, iluminada desde abajo; naranja con la llamarada); solo donde la máscara dice cielo
function d_nubesNoche(R, t, mask, luz, capas) {
  const P = R.buf, b4 = R.b4, to = [AP.nubeN0, AP.nubeN1, AP.nubeN2, AP.nubeN3].map((c, k) => luz > 0 ? d_mix(c, AP.nubeLuz, luz * k * 0.18) : c);
  for (const [cy0, vel, nn, w, hh, sm] of capas) for (let k = 0; k < nn; k++) {
    const span = 320 + 2 * w, cx = (((h(k, sm) * span + t * vel) % span) + span) % span - w, cy = cy0 + (h(k, sm + 1) - 0.5) * 10, ww = w * (0.7 + h(k, sm + 2) * 0.6);
    const lob = [0, 1, 2, 3].map((j) => [cx + (j - 1.5) * ww * 0.26 + (h(k * 4 + j, sm + 3) - 0.5) * 6, cy - h(k * 4 + j, sm + 4) * hh * 0.45, ww * (0.2 + h(k * 4 + j, sm + 5) * 0.14), hh * (0.45 + h(k * 4 + j, sm + 6) * 0.3)]);
    for (let y = Math.max(0, Math.floor(cy - hh)); y <= Math.min(179, cy + hh * 0.4); y++) for (let x = Math.max(0, Math.floor(cx - ww * 0.7)); x <= Math.min(319, cx + ww * 0.7); x++) {
      const i = y * 320 + x; if (!mask[i]) continue;
      let q = 0; for (const [lx, ly, rx, ry] of lob) { const dx = (x - lx) / rx, dy = (y - ly) / ry, v = 1 - dx * dx - dy * dy; if (v > q) q = v; }
      if (q <= 0 || (q < 0.12 && b4(x, y) < 0.5)) continue;
      const tt = (y - (cy - hh)) / (hh * 1.4), id = Math.max(0, Math.min(3, Math.floor(tt * 3.2 + (b4(x, y) - 0.5) * 0.9 - (q < 0.25 ? 0.7 : 0))));
      P[i] = to[id];
    }
  }
}

// el Saturno V, de pie o subiendo (x del eje, y de la base): las etapas con su dibujo blanco y negro, la torre de
// escape arriba y las aletas; sombreado de cilindro (luz por la izquierda)
function d_saturno(R, cx, yb, t) {
  const sh = [0, 1, 2, 3, 3, 3, 2, 2, 1], TB = [AP.cohSS, AP.cohS, AP.cohM, AP.cohB], TK = [AP.cohK, AP.cohK, AP.cohKL, AP.cohKL];
  for (let r = 0; r <= 84; r++) {
    const y = Math.round(yb - r); if (y < -2 || y > 181) continue;
    let hw = r < 24 ? 4 : r < 26 ? 4 : r < 48 ? 4 : r < 50 ? 3.5 : r < 62 ? 3 : r < 64 ? 3 : r < 70 ? 3 - (r - 63) / 7 : r < 74 ? 2 - (r - 70) * 0.4 : 0;
    hw = Math.round(hw);
    for (let c = -hw; c <= hw; c++) {
      const s = sh[Math.max(0, Math.min(8, c + 4 + (hw < 4 ? Math.round((4 - hw) / 2) : 0)))];
      let negro = (r >= 17 && r <= 21 && c < 0) || (r >= 2 && r <= 6 && c >= 0) || (r >= 44 && r <= 46) || (r >= 56 && r <= 60 && c <= 0);
      let col = negro ? TK[s] : r === 24 || r === 25 || r === 48 || r === 49 || r === 62 || r === 63 ? [AP.cohSS, AP.cohSS, AP.cohS, AP.cohS][s] : TB[s];
      if (r >= 74) col = r % 3 === 0 ? AP.cohS : AP.cohKL;
      R.pset(cx + c, y, col);
    }
    if (r >= 76 && r <= 79) { R.pset(cx - 1, y, AP.cohKL); R.pset(cx + 1, y, AP.cohK); }
  }
  for (let r = 0; r < 6; r++) { const y = Math.round(yb - r); R.pset(cx - 5, y, r < 4 ? AP.cohB : AP.cohM); R.pset(cx + 5, y, r < 4 ? AP.cohS : AP.cohSS); if (r < 3) { R.pset(cx - 6, y, AP.cohM); R.pset(cx + 6, y, AP.cohSS); } }
  R.pset(cx, Math.round(yb - 85), AP.rojo);
}

// la llama del cohete: un chorro que se abre y se afila, con el núcleo blanco, amarillo, naranja y la punta roja; parpadea
function d_llama(R, cx, y0, ancho, largo, t) {
  const fr = Math.floor(t * 24);
  for (let j = 0; j < largo; j++) {
    const u = j / largo, w = ancho * (0.55 + Math.sin(Math.min(1, u * 1.6) * 1.7) * 0.6) * (1 - u * 0.55) + (h(j, fr, 21) - 0.5) * 1.6;
    for (let i = -Math.ceil(w); i <= Math.ceil(w); i++) {
      const e = Math.abs(i) / Math.max(0.5, w); if (e > 1) continue;
      const v = u * 0.9 + e * 0.75 + (h(i, j + fr, 22) - 0.5) * 0.35;
      const c = v < 0.35 ? AP.llama0 : v < 0.6 ? AP.llama1 : v < 0.85 ? AP.llama2 : v < 1.08 ? AP.llama3 : AP.llama4;
      if (v > 1.25 && (i + j + fr) % 2) continue;
      R.pset(cx + i, y0 + j, c);
    }
  }
}

// una bocanada de humo de tres tonos (cuatro con el reflejo de la llama), con borde mordido; f: lo que la alumbra la
// llama por debajo (0–1); ar: lo que sube la luz por la izquierda
function d_bocanada(R, cx, cy, r, t, f, sm) {
  const b4 = R.b4, P = R.buf;
  for (let y = Math.max(0, Math.floor(cy - r)); y <= Math.min(179, cy + r); y++) for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(319, cx + r); x++) {
    const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) / r, bor = 0.82 + R.vnoise(x * 0.3 + sm, y * 0.3 + t * 0.4) * 0.3;
    if (d > bor) continue;
    const luzAbajo = (dy / r) * f, sombra = (dx * 0.4 - dy * 0.6) / r;
    const v = 0.5 - sombra * 0.5 + luzAbajo * 0.9 + (b4(x, y) - 0.5) * 0.35 + (d > bor - 0.12 ? -0.15 : 0);
    P[y * 320 + x] = v > 1 ? AP.humo0 : v > 0.72 ? (f > 0.3 ? AP.humo1 : AP.cohM) : v > 0.45 ? AP.humo2 : v > 0.22 ? AP.humo3 : AP.humo4;
  }
}

// un palmito (sabal) en silueta de noche, de la base (xb, yb) a la copa (xt, yt): tronco anillado y nueve hojas en
// abanico que se mecen; con luz, el canto naranja de la llamarada
function d_palma(R, xb, yb, xt, yt, t, luz, fase) {
  const rim = luz > 0.05 ? d_mix(AP.palmaL, AP.llama3, luz * 0.6) : AP.palmaL;
  for (let s = 0; s <= 1; s += 1 / Math.abs(yb - yt)) {
    const x = Math.round(lerp(xb, xt, s) + Math.sin(s * 3.1) * 3 * Math.sign(xt - xb || 1)), y = Math.round(lerp(yb, yt, s)), w = s < 0.3 ? 2 : 1;
    for (let i = -w; i <= w - 1; i++) R.pset(x + i, y, Math.round(y) % 3 === 0 ? AP.palmaL : AP.palma);
    R.pset(x + w - 1, y, rim);
  }
  for (let k = 0; k < 9; k++) {
    const a = -Math.PI + (k + 0.5) / 9 * Math.PI + Math.sin(t * 1.2 + k * 0.7 + fase) * 0.07, L = 16 + (k % 3) * 4;
    let px = xt, py = yt;
    for (let s = 1; s <= L; s++) {
      const x = Math.round(xt + Math.cos(a) * s), y = Math.round(yt + Math.sin(a) * s * 0.75 + (s * s) / L * 0.45);
      R.linea(px, py, x, y, AP.palma); px = x; py = y;
      if (s > 3 && s % 2 === 0) { R.linea(x, y, x + Math.round(Math.cos(a + 1.2)), y + 3, AP.palma); R.pset(x, y - 1, rim); }
    }
  }
}

// una mata de hierba de la orilla (delante): briznas que se mecen, con el brillo de la llamarada
function d_mata(R, x0, yb, w, t, luz, sm) {
  for (let k = 0; k < w * 0.8; k++) {
    const x = x0 + h(k, sm, 31) * w, L = 5 + h(k, sm, 32) * 12, a = -1.57 + (h(k, sm, 33) - 0.5) * 0.9 + Math.sin(t * 1.6 + x * 0.2) * 0.08;
    const tip = [x + Math.cos(a) * L, yb + Math.sin(a) * L];
    R.linea(x, yb, tip[0], tip[1], k % 3 ? AP.palma : AP.pradoN);
    R.pset(tip[0], tip[1], luz > 0.1 ? d_mix(AP.pradoN2, AP.llama2, luz * 0.5) : AP.pradoN2);
  }
}

function d_despegueGeneral(R, t, o) {
  const u = o.despega ?? 0, ign = d_tramo(u, 0, 0.12), sube = u > 0.12 ? ((u - 0.12) / 0.88) ** 2 : 0, luz = ign * (1 - 0.55 * sube);
  const F = d_buf(R, 'apolo-despegue', () => d_fondoDespegue(R)), P = R.buf, b4 = R.b4;
  // 1 · el fondo de noche o encendido por la llama (un solo recorrido)
  if (luz <= 0.001) P.set(F.n); else for (let y = 0, i = 0; y < 180; y++) for (let x = 0; x < 320; x++, i++) P[i] = b4(x, y) < luz ? F.l[i] : F.n[i];
  // 2 · las estrellas que titilan, las nubes de tres velocidades, el helicóptero
  for (let k = 0; k < 80; k++) { const x = Math.floor(h(k, 1, 40) * 320), y = Math.floor(h(k, 2, 40) * 104), i = y * 320 + x; if (!F.cielo[i]) continue;
    const tw = Math.sin(t * (1.5 + h(k, 3, 40) * 2) + k), br = k < 9 && !(x > 266 && y < 50) && !(x < 175 && y < 22);
    P[i] = tw > 0.3 || br ? AP.estrella : AP.estrellaS; if (br && tw > 0.6) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (F.cielo[i + a + b * 320]) P[i + a + b * 320] = AP.estrellaS; }
  d_nubesNoche(R, t, F.cielo, luz, [[30, 0.9, 4, 70, 9, 50], [58, 1.8, 3, 60, 10, 60], [86, 3.2, 3, 54, 9, 70]]);
  { const x = Math.round(30 + ((t * 5) % 170)), y = Math.round(64 + Math.sin(t * 0.5) * 2); R.rect(x, y, x + 3, y + 1, AP.tierraN1); R.pset(x + 4, y, AP.tierraN1); R.linea(x - 2 + (Math.floor(t * 12) % 2), y - 1, x + 5, y - 1, AP.estrellaS);
    if (t % 1 < 0.15) R.pset(x + 1, y + 2, AP.rojo); else if ((t + 0.5) % 1 < 0.08) R.pset(x + 1, y + 2, AP.estrella); }
  // 3 · las balizas: el VAB, la grúa de la torre
  if (t % 1.6 < 0.6) { R.pset(48, 89, AP.rojo); R.pset(48, 88, d_mix(AP.rojo, AP.cieloN2, 0.5)); }
  if ((t + 0.4) % 1.2 < 0.5) { R.pset(170, 25, AP.rojo); R.pset(196, 25, AP.rojo); }
  if ((t + 0.9) % 1.2 < 0.5) R.pset(186, 21, AP.rojo);
  // 4 · los brazos de la torre (se retiran con la ignición), el cohete, el vapor, la llama, la estela y el humo
  const yb = Math.round(116 - sube * 200), ret = 1 - d_tramo(u, 0.01, 0.09);
  for (const y of [52, 60, 70, 80, 90, 100]) if (ret > 0) { const x1 = 191 + Math.round(4 * ret); R.linea(191, y, x1, y, AP.cohS); R.pset(x1, y + 1, AP.cohSS); }
  if (u < 0.13) for (let k = 0; k < 10; k++) { const a = ((t * 0.5 + k / 10) % 1), x = 205 + a * 16 + Math.sin(t + k) * 1.5, y = (k % 2 ? 70 : 96) - a * 7, r = 1 + a * 3; for (let j = 0; j < 7; j++) { const px = x + (h(k, j, 50) - 0.5) * r * 2, py = y + (h(k, j, 51) - 0.5) * r; if (b4(px | 0, py | 0) > a * 0.9) R.pset(px, py, a < 0.5 ? AP.cohM : AP.cohS); } }
  if (ign > 0) {
    if (sube > 0) for (let y = yb + 10; y < 120; y++) { const w = 2 + (120 - y) * 0.02 + (y - yb) * 0.045; for (let x = Math.round(200 - w); x <= 200 + w; x++) { const e = Math.abs(x - 200) / w; if (b4(x, y) < 0.85 - e * 0.5) R.pset(x, y, e < 0.35 ? AP.humo1 : e < 0.7 ? AP.humo2 : AP.humo3); } }
    const bocas = Math.min(1, ign * 1.4 + sube * 2);
    for (let k = 17; k >= 0; k--) { const lado = k % 2 ? 1 : -1, j = k >> 1, d = (8 + j * 8) * bocas, cy = 119 - j * 1.6 * bocas - sube * (k % 3) * 8, r = (4 + j * 1.5) * Math.min(1, ign * 1.5);
      if (r > 1) d_bocanada(R, 200 + lado * d + Math.sin(t * 0.8 + k) * 1.5, cy - Math.sin(t * 0.6 + k) * 1, r, t, 0.9 - j * 0.07, k * 3.1); }
  }
  d_saturno(R, 200, yb, t);
  if (ign > 0) d_llama(R, 200, yb + 1, 3.5 + ign * 0.8, Math.round(8 + 16 * ign + 26 * Math.sqrt(sube)), t);
  if (ign > 0 && sube < 0.05) for (let k = -1; k <= 1; k += 2) for (let j = 0; j < 14 * ign; j++) R.pset(200 + k * (4 + j), 116 - (j % 3 === 0 ? 1 : 0), j < 6 ? AP.llama1 : AP.llama2);
  // 5 · los coches de la carretera del fondo, con sus faros y pilotos
  for (let k = 0; k < 5; k++) { const dir = k % 2 ? 1 : -1, x = Math.round((((h(k, 60) * 380 + t * (7 + k * 2) * dir) % 380) + 380) % 380 - 30); if (x > 144 && x < 266) continue; R.pset(x, 125, dir > 0 ? AP.foco : AP.rojo); R.pset(x + 1, 125, dir > 0 ? AP.foco : AP.rojo); R.pset(x + dir * 2, 125, AP.tierraN1); }
  // 6 · el reflejo en el agua de la marisma: lo de arriba, aplastado, ondulando y oscurecido, con brillos que corren
  for (let y = 127; y <= 147; y++) { const ys = Math.round(126 - (y - 126) * 1.7), fx = Math.round(Math.sin(y * 0.9 + t * 2.2) * 1.3);
    for (let x = 0; x < 320; x++) { const i = y * 320 + x; if (!F.agua[i]) continue; const xs = Math.max(0, Math.min(319, x + fx)), c = P[ys * 320 + xs];
      let out = d_mix(c, AP.aguaN, 0.5 + (y - 127) * 0.012); if (((x + y * 7 + Math.floor(t * 3)) % 29 === 0) && b4(x, y) < 0.7) out = d_mix(out, AP.cohM, 0.3); P[i] = out; } }
  // 7 · el público de la orilla (pies y 150–151): personas pequeñas, algunas con cámara (flash), que con la ignición
  //     levantan los brazos; luz de borde naranja cuando arde la llama
  const ropas = [hex('#34405a'), hex('#5a3434'), hex('#3c4a34'), hex('#4a3c5a'), hex('#5a4c30'), hex('#2c4a4a'), hex('#5a5a5e')];
  for (let k = 0; k < 30; k++) {
    const x = Math.round(76 + k * 5.4 + h(k, 70) * 3), yp = 150 + (k % 2), hh = 6 + Math.floor(h(k, 71) * 3), c = ropas[Math.floor(h(k, 72) * 7)];
    if (x > 238) continue;
    const bal = Math.sin(t * 1.3 + k) > 0.92 ? 1 : 0;
    R.rect(x, yp - hh + 3, x + 2, yp - 3, c); R.pset(x + 2, yp - hh + 4, d_mix(c, AP.negro, 0.4)); R.rect(x, yp - 2, x, yp, hex('#1e2030')); R.rect(x + 2, yp - 2, x + 2, yp, hex('#1e2030')); R.pset(x + 1, yp + 1, AP.palma);
    R.rect(x + bal, yp - hh, x + 1 + bal, yp - hh + 2, hex('#8a6450')); R.linea(x + bal, yp - hh, x + 1 + bal, yp - hh, h(k, 76) < 0.5 ? hex('#2a1e18') : hex('#6a5a3a'));
    if (luz > 0.1) { R.pset(x + 2, yp - hh + 3, d_mix(c, AP.llama2, 0.6 * luz)); R.pset(x + 1 + bal, yp - hh, d_mix(hex('#6a4c3c'), AP.llama1, 0.6 * luz)); }
    if (ign > 0.4 && h(k, 73) < 0.5) { const yy = yp - hh + 3; R.linea(x - 1, yy, x - 1, yy - 3 - (Math.floor(t * 3 + k) % 2), c); R.linea(x + 3, yy, x + 3, yy - 3, c); }
    else if (h(k, 74) < 0.3) { R.pset(x + 2 + bal, yp - hh + 1, AP.cohK); if ((t * 0.8 + h(k, 75) * 9) % 6 < 0.1) { R.pset(x + 3 + bal, yp - hh + 1, AP.pla4); R.pset(x + 4 + bal, yp - hh + 1, AP.foco); R.pset(x + 3 + bal, yp - hh, AP.foco); R.pset(x + 3 + bal, yp - hh + 2, AP.foco); } }
  }
  // 8 · los palmitos de los lados, que se mecen
  d_palma(R, 16, 178, 22, 78, t, luz, 0); d_palma(R, 306, 178, 300, 96, t, luz, 2);
  return { suelo: 160, libre: [40, 280], cohete: [200, yb - 84, yb], torre: [182, 26, 190, 113], plataforma: [178, 113, 224, 121], agua: [0, 127, 319, 147], publico: 151, gradas: [246, 135, 318, 152], coches: [4, 143, 76, 154], horizonte: 117 };
}

function d_fondoDespegueCerca(R) {
  const n = R.nuevo(), cielo = new Uint8Array(57600), b4 = R.b4;
  const prev = R.usar(n);
  const { pset, rect, linea, poligono, disco } = R;
  for (let y = 0; y < 124; y++) for (let x = 0; x < 320; x++) {
    const g = y / 124; let c = b4(x, y) < g ? (b4(x + 2, y) < g * g ? AP.cieloN3 : AP.cieloN2) : AP.cieloN1;
    const d = Math.hypot((x - 216) / 1.4, y - 130) / 140; if (d < 1 && b4(x + 1, y + 1) < (1 - d) * 0.7 * (1 - r_calmaEsquina(x, y))) c = AP.brillo;
    pset(x, y, c);
  }
  const soloCielo = n.slice();
  // los haces de dos focos que cruzan el cielo
  // (el haz se apaga antes de llegar arriba: la barra del año queda limpia)
  for (const [x0, xa, xb] of [[0, 120, 150], [320, 250, 284]]) poligono([[x0, 124], [xa, 0], [xb, 0]], (x, y) => { const p = R.pget(x, y); return b4(x, y) < 0.22 * (y / 124 + 0.3) * (1 - r_calmaEsquina(x, y)) * Math.max(0, Math.min(1, (y - 22) / 24)) ? d_mix(p, AP.foco, 0.22) : p; });
  // la torre de servicio: dos pilares, vigas cada 16 px y cruces en aspa; el ascensor con su cabina iluminada; roja,
  // alumbrada desde abajo y oscura arriba
  // LA CIMA DE LA TORRE SE VE (y 36): la grúa de martillo encima (pluma en y 30–34), con su contrapeso, la cabina y el gancho; por encima,
  // solo cielo, para que nada de la torre entre en la barra del año (x 20–170, y 0–20)
  const TT = 36, tono = (x, y) => { const g = y / 124 + (b4(x, y) - 0.5) * 0.3; return g > 0.72 ? AP.torreL : g > 0.45 ? AP.torre : g > 0.2 ? AP.torreS : AP.torreSS; };
  for (let y = TT; y < 124; y++) { for (const x0 of [30, 92]) for (let x = x0; x < x0 + 4; x++) pset(x, y, x === x0 + 1 ? tono(x, y + 20) : tono(x, y)); }
  for (let y = TT + 6; y < 124; y += 16) { rect(30, y, 95, y + 2, AP.torreSS); linea(30, y, 95, y, tono(60, y + 10)); linea(34, y + 3, 92, y + 15, tono(60, y)); linea(92, y + 3, 34, y + 15, tono(61, y)); }
  rect(56, TT, 70, 123, AP.torreSS); for (let y = TT + 2; y < 124; y += 4) { linea(56, y, 70, y, AP.torreS); pset(56, y + 1, tono(56, y)); pset(70, y + 1, tono(70, y)); }
  rect(58, 60, 68, 72, hex('#3a3a46')); rect(59, 62, 67, 66, AP.ventanaN); rect(58, 60, 68, 60, AP.cohS);
  for (let y = TT + 10; y < 124; y += 22) { rect(96, y, 98, y + 6, AP.cohSS); linea(98, y, 98, y + 6, AP.cohM); }   // las tuberías y válvulas
  linea(100, TT, 100, 123, AP.cohSS); linea(103, TT, 103, 123, hex('#4a4a6a'));
  // la azotea: la barandilla y el remate de la celosía; la grúa de martillo (pluma de celosía de x 24 a 122, y 24–28),
  // el contrapeso a la izquierda, la cabina con su ventanilla encendida y el cable con el gancho que cuelga
  rect(28, TT - 1, 105, TT + 1, AP.torreSS); linea(28, TT - 1, 105, TT - 1, AP.torreS); for (let x = 30; x < 105; x += 5) pset(x, TT - 2, AP.torreS); linea(28, TT - 3, 105, TT - 3, AP.torreSS);
  rect(60, TT - 6, 66, TT - 2, AP.torreSS); linea(60, TT - 6, 66, TT - 6, AP.torreS);
  const JY = TT - 6;   // la pluma de la grúa (y 30–34)
  rect(24, JY, 122, JY, AP.torreS); rect(24, JY + 4, 122, JY + 4, AP.torreSS); for (let x = 24; x < 122; x += 4) { linea(x, JY + 4, x + 2, JY, AP.torreSS); linea(x + 2, JY, x + 4, JY + 4, AP.torreSS); }
  rect(24, JY - 1, 36, JY + 3, hex('#3a3a46')); rect(24, JY - 1, 36, JY - 1, AP.cohS); for (let x = 26; x < 36; x += 3) pset(x, JY + 1, AP.cohSS);
  rect(66, JY - 2, 72, JY + 3, AP.torreSS); rect(67, JY - 1, 71, JY + 1, hex('#5a4a3a')); pset(70, JY, AP.ventanaN); linea(66, JY - 2, 72, JY - 2, AP.torreS);
  linea(114, JY + 5, 114, JY + 22, AP.cohSS); rect(112, JY + 22, 116, JY + 24, AP.cohS); pset(116, JY + 25, AP.cohSS); pset(116, JY + 26, AP.cohS);
  // la plataforma móvil: la cubierta de chapa con su junta, el hueco de la llama, el frente con costillas y remaches
  for (let y = 122; y < 138; y++) for (let x = 0; x < 320; x++) { const g = (y - 122) / 16; let c = b4(x, y) < 0.4 + g * 0.4 ? AP.horm : AP.hormL; if (x % 24 === 0 || y === 129) c = AP.hormS; if (y === 122) c = AP.hormL; pset(x, y, c); }
  poligono([[180, 123], [252, 123], [258, 131], [174, 131]], AP.hormSS); linea(174, 131, 258, 131, AP.hormS);
  for (let y = 138; y < 156; y++) for (let x = 0; x < 320; x++) { let c = (x % 10 < 2) ? AP.hormS : b4(x, y) < 0.5 ? AP.hormS : AP.horm; if (y === 138) c = AP.hormSS; if (x % 10 === 5 && y % 6 === 2) c = AP.hormL; pset(x, y, c); }
  for (let x = 0; x < 320; x += 8) { pset(x, 137, AP.ambar); pset(x + 1, 137, AP.ambar); pset(x + 2, 137, AP.ambar); pset(x + 3, 137, AP.cohK); pset(x + 4, 137, AP.cohK); pset(x + 5, 137, AP.cohK); }
  rect(118, 140, 128, 155, AP.hormSS); for (let y = 141; y < 155; y += 3) linea(119, y, 127, y, AP.cohSS);   // la escalerilla
  // los mástiles de servicio de la cola, con sus mangueras al cohete
  for (const x0 of [146, 270]) { rect(x0, 98, x0 + 16, 122, AP.hormS); rect(x0, 98, x0 + 16, 99, AP.hormL); for (let y = 102; y < 122; y += 5) linea(x0 + 1, y, x0 + 15, y, AP.horm); rect(x0 + 6, 92, x0 + 10, 98, AP.cohSS); }
  linea(162, 104, 176, 102, AP.cohSS); linea(162, 105, 176, 103, AP.mangS); linea(256, 102, 270, 104, AP.cohSS); linea(256, 103, 270, 105, AP.mangS);
  // el suelo de hormigón: losas con juntas en perspectiva, charcos que reflejan (los brillos se mueven aparte)
  for (let y = 156; y < 180; y++) for (let x = 0; x < 320; x++) { const g = (y - 156) / 24; let c = b4(x, y) < 0.5 - g * 0.3 ? AP.hormS : AP.horm;
    if (Math.abs(((x - 160) / (1 + g * 2.2)) % 26) < 0.6 || y === 162 || y === 171) c = AP.hormSS; if (h(x >> 1, y, 80) < 0.04) c = AP.hormL; pset(x, y, c); }
  for (const [x, y, w] of [[90, 168, 22], [210, 174, 30], [300, 165, 14]]) for (let j = 0; j < 3; j++) linea(x - w / 2 + j * 2, y + j, x + w / 2 - j * 2, y + j, j === 1 ? hex('#2a3048') : hex('#22263a'));
  for (let i = 0; i < 124 * 320; i++) if (n[i] === soloCielo[i]) cielo[i] = 1;
  // la esquina de arriba a la derecha (la zona de Atom) queda tranquila: allí el resplandor de la llamarada se apaga
  // poco a poco hacia el cielo de noche (cal 1 cerca de la esquina, 0 lejos), las nubes se deshacen y no hay estrellas
  const cal = r_calmaEsquina, l = R.nuevo(), cieloQ = new Uint8Array(57600);
  for (let y = 0, i = 0; y < 180; y++) for (let x = 0; x < 320; x++, i++) {
    const f = Math.max(0.2, Math.min(1, 1 - Math.hypot((x - 216) / 1.4, y - 128) / 200)), q = cal(x, y);
    l[i] = q > 0 ? d_mix(d_enciende(n[i], f), n[i], q) : d_enciende(n[i], f);
    if (cielo[i] && b4(x + 3, y + 1) >= q * 1.15) cieloQ[i] = 1;
  }
  R.usar(prev);
  return { n, l, cielo, cieloQ };
}
// la primera etapa del Saturno V de cerca (x 176–256), subida dy: los paneles blanco y negro, costillas y remaches,
// la escarcha del oxígeno líquido, las aletas con sus carenados y los cinco motores F-1 (se ven cuatro)
function d_primeraEtapa(R, dy, t) {
  const b4 = R.b4, P = R.buf, TB = [AP.cohSS, AP.cohS, AP.cohM, AP.cohB, AP.cohB], TK = [AP.cohK, AP.cohK, AP.cohKL, AP.cohKL, AP.cohS];
  const yFin = Math.round(108 - dy);
  for (let y = Math.max(0, yFin - 200); y <= Math.min(179, yFin); y++) {
    const yy = y + dy;
    for (let x = 176; x <= 256; x++) {
      const c = (x - 216) / 40, nz = Math.sqrt(Math.max(0, 1 - c * c)), I = 0.25 + nz * 0.55 - c * 0.35;
      const negro = (yy < 22 && x < 216) || (yy >= 80 && x >= 216) || (yy >= 22 && yy < 80 && x >= 198 && x < 204);
      let id = Math.max(0, Math.min(4, Math.floor(I * 4 + (b4(x, y) - 0.5) * 0.8)));
      if (x % 5 === 0 && id > 0) id--;
      if (yy % 14 === 7 && x % 2 === 0) id = Math.max(0, id - 1);
      let col = negro ? TK[id] : TB[id];
      if (yy < 46 && h(x, yy, 81) < 0.12 * (1 - yy / 46)) col = negro ? AP.cohS : AP.pla3;   // la escarcha
      if (yy === 100 || yy === 101) col = AP.cohKL;
      P[y * 320 + x] = col;
    }
  }
  // aletas y carenados
  const yo = (v) => Math.round(v - dy);
  R.poligono([[176, yo(86)], [160, yo(110)], [160, yo(122)], [176, yo(122)]], (x, y) => (x + y) % 7 === 0 ? AP.cohS : x < 163 ? AP.cohK : AP.cohM);
  R.poligono([[256, yo(86)], [272, yo(110)], [272, yo(122)], [256, yo(122)]], (x, y) => (x + y) % 7 === 0 ? AP.cohSS : x > 269 ? AP.cohK : AP.cohS);
  for (const [x0, x1, L] of [[166, 178, AP.cohM], [254, 266, AP.cohSS]]) R.poligono([[x0 + 4, yo(92)], [x1 - 4, yo(92)], [x1, yo(110)], [x0, yo(110)]], (x, y) => (y + dy) % 4 === 0 ? AP.cohS : L);
  // la base: el escudo térmico negro y los motores (campanas oscuras con aros y el borde iluminado)
  R.rect(176, yo(108), 256, yo(111), AP.cohK);
  for (const [cx, w] of [[192, 9], [240, 9], [216, 8], [204, 7]]) {
    for (let y = yo(111); y <= yo(127); y++) { const j = (y - yo(111)) / 16, hw = Math.round(w * 0.55 + w * 0.45 * j); for (let x = cx - hw; x <= cx + hw; x++) R.pset(x, y, x === cx - hw ? AP.motorL : (y - yo(111)) % 4 === 0 ? AP.motorL : x > cx + hw - 2 ? AP.cohK : AP.motor); }
    R.linea(cx - w, yo(127), cx + w, yo(127), AP.motorL);
  }
}

function d_despegueCerca(R, t, o) {
  const u = o.despega ?? 0, ign = d_tramo(u, 0, 0.1), sube = u > 0.12 ? ((u - 0.12) / 0.88) ** 2 : 0, luz = ign * (1 - 0.3 * sube);
  const F = d_buf(R, 'apolo-despegue-cerca', () => d_fondoDespegueCerca(R)), P = R.buf, b4 = R.b4;
  if (luz <= 0.001) P.set(F.n); else for (let y = 0, i = 0; y < 180; y++) for (let x = 0; x < 320; x++, i++) P[i] = b4(x, y) < luz ? F.l[i] : F.n[i];
  for (let k = 0; k < 40; k++) { const x = Math.floor(h(k, 1, 90) * 320), y = Math.floor(h(k, 2, 90) * 110), i = y * 320 + x; if (F.cielo[i] && r_calmaEsquina(x, y) < 0.2) P[i] = Math.sin(t * 2 + k) > 0.2 ? AP.estrella : AP.estrellaS; }
  d_nubesNoche(R, t, F.cieloQ, luz, [[22, 1.2, 3, 80, 10, 91], [64, 2.6, 2, 70, 12, 92]]);
  if (t % 1.4 < 0.5) { R.pset(24, 32, AP.rojo); R.pset(122, 32, AP.rojo); R.pset(30, 44, AP.rojo); R.pset(95, 44, AP.rojo); } if ((t + 0.7) % 1.4 < 0.5) { R.pset(30, 90, AP.rojo); R.pset(95, 90, AP.rojo); }
  // los brazos de servicio: celosía con pasarela y la manguera, que se retiran hacia la torre
  const ret = 1 - d_tramo(u, 0.02, 0.11);
  for (const y of [40, 80]) { if (ret <= 0) break; const x1 = Math.round(104 + 72 * ret);
    R.rect(104, y, x1, y + 1, AP.cohS); R.rect(104, y + 7, x1, y + 8, AP.cohSS); for (let x = 104; x < x1; x += 8) { R.linea(x, y + 2, x + 4, y + 6, AP.cohSS); R.linea(x + 4, y + 6, x + 8, y + 2, AP.cohSS); }
    for (let x = 104; x < x1; x += 3) R.pset(x, y - 2, AP.cohSS); R.linea(104, y - 3, x1, y - 3, AP.cohSS);
    for (let x = 104; x < x1; x++) R.pset(x, y + 10 + Math.round(Math.sin((x - 104) / (x1 - 104 + 1) * 3.14) * 3), AP.mangS); }
  // el humo detrás, el cohete, la llama y el humo de delante
  const dy = sube * 320;
  if (ign > 0) for (let k = 0; k < 8; k++) { const lado = k % 2 ? 1 : -1, j = k >> 1, g = Math.min(1.4, ign + sube * 3); d_bocanada(R, 216 + lado * (60 + j * 30) * g, 112 - j * 12 * g, (16 + j * 6) * g, t, 0.6, k * 1.7); }
  d_primeraEtapa(R, dy, t);
  if (u < 0.12) for (let k = 0; k < 18; k++) { const x = 180 + h(k, 100) * 72, y = (h(k, 101) * 120 + t * (14 + k % 4 * 3)) % 126; R.pset(x + Math.sin(t * 2 + k), y, k % 3 ? AP.pla3 : AP.copoS); }
  if (u < 0.12) for (const [vx, vy, dir] of [[256, 62, 1], [176, 54, -1]]) for (let k = 0; k < 8; k++) { const a = (t * 0.45 + k / 8) % 1, x = vx + dir * a * 46, y = vy - a * 10 + Math.sin(t + k) * 2, r = 2 + a * 9;
    for (let j = 0; j < 12; j++) { const px = x + (h(k, j, 102) - 0.5) * r * 2, py = y + (h(k, j, 103) - 0.5) * r; if (b4(px | 0, py | 0) > a) R.pset(px, py, a < 0.4 ? AP.pla3 : AP.cohM); } }
  if (ign > 0) {
    const yb = Math.round(127 - dy);
    for (const cx of [192, 204, 216, 240]) d_llama(R, cx, yb, 7 + ign * 2, Math.round(Math.min(150, 14 + ign * 10 + dy * 0.9)), t + cx);
    // la llamarada que revienta por los lados de la cubierta
    for (let k = -1; k <= 1; k += 2) for (let j = 0; j < 90 * ign; j++) { const x = 216 + k * (36 + j), w = 3 + j * 0.12; for (let i = -w; i <= w; i++) { const y = Math.round(126 - j * 0.12 + i + Math.sin(j * 0.4 + t * 18) * 1.4), v = Math.abs(i) / w + j / 140; if (b4(x, y) < 1.1 - v) R.pset(x, y, v < 0.35 ? AP.llama0 : v < 0.6 ? AP.llama1 : v < 0.85 ? AP.llama2 : AP.llama3); } }
    // el agua del diluvio: chorros en abanico desde la cubierta
    for (let k = 0; k < 40; k++) { const x0 = 150 + (k % 10) * 14, a = ((t * 1.3 + h(k, 104)) % 1), x = x0 + (k % 2 ? 1 : -1) * a * 18, y = 124 - Math.sin(a * 3.1) * 12; R.pset(x, y, AP.agua); R.pset(x, y + 1, AP.pla3); }
    for (let k = 0; k < 12; k++) { const lado = k % 2 ? 1 : -1, j = k >> 1, g = Math.min(1.6, ign * 0.8 + sube * 4); if (g < 0.2) continue; d_bocanada(R, 216 + lado * (40 + j * 22) * g, 142 - j * 6 * g, (12 + j * 5) * Math.min(1.3, g), t, 0.9, k * 2.3); }
  }
  // los brillos de los charcos y la luz de los focos sobre el hormigón
  for (const [x, y, w] of [[90, 169, 22], [210, 175, 30], [300, 166, 14]]) { const k = Math.floor(t * 3 + x) % w; R.pset(x - w / 2 + k, y, luz > 0.2 ? AP.llama1 : AP.pla2); R.pset(x - w / 2 + ((k + 7) % w), y - 1, AP.cohS); }
  return { suelo: 176, libre: [14, 70], cohete: [176, Math.round(-dy), 256, Math.round(127 - dy)], torre: [30, 36, 96, 123], cubierta: 122, frente: [138, 156], brazos: [40, 80] };
}
// la tubería del diluvio (delante, abajo a la derecha): gruesa, con sus abrazaderas y una válvula; con la ignición, vapor
function d_tuberiaDiluvio(R, t, u) {
  for (let y = 168; y < 177; y++) R.linea(250, y, 320, y, y < 170 ? AP.cohM : y < 174 ? AP.cohS : AP.cohSS);
  for (const x of [262, 292]) { R.rect(x, 166, x + 3, 178, AP.cohSS); R.rect(x, 166, x + 3, 166, AP.cohM); }
  R.rect(276, 162, 282, 168, AP.rojo); R.rect(276, 162, 282, 162, hex('#ff7a6a')); R.linea(279, 158, 279, 161, AP.cohSS); R.linea(275, 158, 283, 158, AP.cohSS);
  R.rect(250, 167, 252, 178, AP.cohSS);
  if (u > 0.05) for (let k = 0; k < 10; k++) { const a = (t * 0.8 + k / 10) % 1, x = 300 + Math.sin(k * 2.1) * 10 + a * 6, y = 166 - a * 18, r = 2 + a * 5; for (let j = 0; j < 8; j++) { const px = x + (h(k, j, 105) - 0.5) * r * 2, py = y + (h(k, j, 106) - 0.5) * r; if (R.b4(px | 0, py | 0) > a) R.pset(px, py, AP.pla3); } }
}

// un reloj redondo del panel (sin números): esfera negra con doce marcas, un arco de color y el aro claro; la aguja
// la pinta d_aguja en cada fotograma
function d_reloj(R, cx, cy, r) {
  R.disco(cx, cy, r + 1, AP.panSS); R.disco(cx, cy, r, AP.cara); R.anillo(cx, cy, r + 0.5, AP.panLL);
  for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; R.pset(Math.round(cx + Math.cos(a) * (r - 1.5)), Math.round(cy + Math.sin(a) * (r - 1.5)), k % 3 ? AP.panL : AP.pla4); }
  for (let a = 0.3; a < 1.1; a += 0.08) R.pset(Math.round(cx + Math.cos(a) * (r - 2.6)), Math.round(cy + Math.sin(a) * (r - 2.6)), a < 0.6 ? AP.verde : AP.rojo);
}

const d_aguja = (R, cx, cy, r, a) => { R.linea(cx, cy, Math.round(cx + Math.cos(a) * (r - 2)), Math.round(cy + Math.sin(a) * (r - 2)), AP.pla4); R.pset(cx, cy, AP.ambar); };

// un interruptor de palanca con su chapa (arriba o abajo) y, si g, la guarda roja
function d_palanca(R, x, y, arriba, g) {
  R.rect(x - 1, y - 1, x + 1, y + 1, AP.panSS); R.pset(x, y, AP.caraL);
  if (arriba) { R.pset(x, y - 1, AP.panLL); R.pset(x, y - 2, AP.pla4); } else { R.pset(x, y + 1, AP.panLL); R.pset(x, y + 2, AP.pla3); }
  if (g) { R.linea(x - 2, y - 3, x - 2, y + 2, AP.rojo); R.linea(x + 2, y - 3, x + 2, y + 2, AP.rojo); R.linea(x - 2, y - 3, x + 2, y - 3, AP.rojo); }
}

// la bola de actitud (FDAI): una esfera mitad cielo claro y mitad tierra oscura que se ladea y cabecea despacio, con
// marcas de cabeceo, el bisel y las agujas amarillas en cruz
function d_fdai(R, cx, cy, r, t, sm) {
  const a = Math.sin(t * 0.31 + sm) * 0.35, p = Math.sin(t * 0.23 + sm * 2) * r * 0.35, ca = Math.cos(a), sa = Math.sin(a);
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
    const d = (x * x + y * y) / (r * r); if (d > 1) continue;
    const v = -sa * x + ca * y + p, w = ca * x + sa * y, cielo = v < 0, rim = d > 0.72;
    let c = cielo ? (rim ? AP.panL : AP.pla3) : (rim ? AP.cara : AP.caraL);
    if (Math.abs(v) < 0.6) c = AP.pla4; else if (Math.abs(((v / r) * 4 + 8) % 1) < 0.12 && Math.abs(w) < r * 0.35) c = cielo ? AP.panS : AP.panL;
    R.pset(cx + x, cy + y, c);
  }
  R.anillo(cx, cy, r + 0.6, AP.panSS);
  const j = Math.round(Math.sin(t * 0.7 + sm) * 2);
  R.linea(cx - r + 2, cy + j, cx + r - 2, cy + j, AP.ambar); R.linea(cx + j, cy - r + 2, cx + j, cy + r - 2, AP.ambar); R.pset(cx, cy, AP.rojo);
}

// el panel de la cabina, pintado una vez: techo y paredes de tela acolchada con taquillas y velcro, la consola en tres
// caras con sus chapas, relojes, palancas, disyuntores y el teclado; los marcos de las ventanillas; los mandos en T y
// los respaldos de los tres asientos. Devuelve el búfer y la máscara de las ventanillas (1 la izquierda, 2 la derecha)
function d_fondoCabina(R) {
  const b = R.nuevo(), vm = new Uint8Array(57600), b4 = R.b4, prev = R.usar(b);
  const { pset, rect, linea, poligono, disco } = R;
  // la tela beige acolchada (pespuntes en rombo), más tenue en la esquina de Atom
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const g = y / 180, quieto = x > 262 && y < 50;
    let c = b4(x, y) < 0.35 + g * 0.4 ? AP.telaS : AP.tela;
    if (((x + y) % 12 === 0 || (x - y + 1200) % 12 === 0) && (x + y) % 2 === 0) c = quieto ? AP.tela : AP.telaSS;
    else if (((x + y) % 12 === 1 || (x - y + 1200) % 12 === 1) && !quieto) c = AP.telaL;
    if (y > 120) c = d_mix(c, AP.panSS, (y - 120) / 90);
    pset(x, y, c);
  }
  // los dos focos de las paredes (luz blanca y cálida) con su halo tramado sobre la tela
  for (const [x0, y0] of [[8, 22], [292, 48]]) { R.halo(x0 + 10, y0 + 3, 22, [AP.telaL, AP.telaL, hex('#f4efe2')], 0.9); rect(x0, y0, x0 + 20, y0 + 6, AP.panS); rect(x0 + 2, y0 + 2, x0 + 18, y0 + 4, hex('#fff6dc')); rect(x0 + 2, y0 + 2, x0 + 18, y0 + 2, AP.pla4); rect(x0, y0 + 6, x0 + 20, y0 + 6, AP.panSS); }
  // las taquillas de las paredes, con su pestillo y parches de velcro; una bolsa colgada con su cordón
  const taquilla = (x0, y0, x1, y1) => { rect(x0, y0, x1, y1, AP.panS); rect(x0, y0, x1, y0, AP.panL); rect(x0, y1, x1, y1, AP.panSS); rect(x1 - 4, (y0 + y1) >> 1, x1 - 2, ((y0 + y1) >> 1) + 1, AP.panLL); linea(x0 + 2, y0 + 3, x1 - 2, y0 + 3, AP.pan); };
  taquilla(4, 40, 30, 74); taquilla(4, 78, 30, 104); taquilla(290, 72, 316, 100); taquilla(290, 104, 316, 128);
  for (const [x, y] of [[8, 110], [20, 114], [294, 56], [306, 136]]) rect(x, y, x + 6, y + 3, AP.telaL);
  poligono([[10, 120], [24, 120], [26, 136], [8, 136]], (x, y) => b4(x, y) < 0.3 ? AP.telaS : AP.pla3); linea(10, 120, 24, 120, AP.telaSS); linea(14, 118, 20, 118, AP.telaSS);
  // la consola en tres caras: chapas con juntas, tornillos en las esquinas y un cepillado vertical
  const caras = [[36, 116, 0.75], [116, 244, 1], [244, 286, 0.8]];
  for (const [x0, x1, k] of caras) for (let y = 24; y <= 134; y++) for (let x = x0; x <= x1; x++) {
    const g = 1 - (y - 24) / 220, v = k * g + (h(x, y >> 3, 110) - 0.5) * 0.12 + (b4(x, y) - 0.5) * 0.2;
    pset(x, y, v > 0.82 ? AP.panL : v > 0.6 ? AP.pan : AP.panS);
  }
  linea(116, 24, 116, 134, AP.panSS); linea(117, 24, 117, 134, AP.panLL); linea(244, 24, 244, 134, AP.panSS); linea(245, 24, 245, 134, AP.panL);
  linea(36, 24, 286, 24, AP.panLL); linea(36, 25, 286, 25, AP.panL); linea(35, 24, 35, 134, AP.panSS); linea(287, 24, 287, 134, AP.panSS);
  for (const [x0, y0, x1, y1] of [[38, 28, 114, 60], [38, 62, 114, 96], [38, 98, 114, 132], [119, 26, 242, 36], [119, 96, 242, 132], [247, 28, 284, 70], [247, 72, 284, 98], [247, 100, 284, 132]]) {
    linea(x0, y1, x1, y1, AP.panSS); linea(x1, y0, x1, y1, AP.panSS); linea(x0, y0, x1, y0, AP.panLL);
    for (const [sx, sy] of [[x0 + 2, y0 + 2], [x1 - 2, y0 + 2], [x0 + 2, y1 - 2], [x1 - 2, y1 - 2]]) { pset(sx, sy, AP.panSS); pset(sx - 1, sy - 1, AP.panLL); }
  }
  // las ventanillas: marco de metal biselado con pernos y la junta negra; el hueco, en la máscara
  const ventana = (x0, y0, x1, y1, v) => {
    const rr = 6, dentro = (x, y, e) => { const cx = Math.max(x0 - e + rr, Math.min(x1 + e - rr, x)), cy = Math.max(y0 - e + rr, Math.min(y1 + e - rr, y)); return Math.hypot(x - cx, y - cy) <= rr; };
    for (let y = y0 - 7; y <= y1 + 7; y++) for (let x = x0 - 7; x <= x1 + 7; x++) {
      if (dentro(x, y, 0)) { pset(x, y, AP.negro); vm[y * 320 + x] = v; }
      else if (dentro(x, y, 2)) pset(x, y, AP.cara);
      else if (dentro(x, y, 6)) { const lado = (x - (x0 + x1) / 2) + (y - (y0 + y1) / 2); pset(x, y, lado < -8 ? AP.panLL : lado > 8 ? AP.panS : AP.panL); }
      else if (dentro(x, y, 7)) pset(x, y, AP.panSS);
    }
    for (let x = x0; x <= x1; x += 8) { pset(x, y0 - 5, AP.panSS); pset(x, y1 + 5, AP.panSS); pset(x - 1, y0 - 5, AP.pla4); }
    for (let y = y0; y <= y1; y += 8) { pset(x0 - 5, y, AP.panSS); pset(x1 + 5, y, AP.panSS); pset(x0 - 5, y - 1, AP.pla4); }
  };
  ventana(120, 40, 170, 90, 1); ventana(190, 40, 240, 90, 2);
  // entre las ventanillas: un reloj pequeño y un interruptor rojo con guarda; arriba, una fila de palancas
  d_reloj(R, 180, 52, 4); d_palanca(R, 180, 72, true, true); rect(178, 80, 182, 84, AP.cara); rect(179, 81, 181, 83, AP.ambarS);
  for (let k = 0; k < 13; k++) d_palanca(R, 124 + k * 9, 31, h(k, 111) < 0.6, k === 4 || k === 9);
  // el centro de abajo: el bisel de la bola de actitud, la matriz de avisos, palancas y el teclado (DSKY)
  rect(128, 99, 156, 127, AP.cara); rect(128, 99, 156, 99, AP.panLL); rect(156, 99, 156, 127, AP.panSS); for (const [x, y] of [[130, 101], [154, 101], [130, 125], [154, 125]]) pset(x, y, AP.panL);
  rect(160, 99, 189, 117, AP.cara); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) rect(162 + i * 7, 101 + j * 4, 166 + i * 7, 103 + j * 4, AP.ambarS);
  for (let k = 0; k < 4; k++) d_palanca(R, 164 + k * 7, 124, k % 2 === 0, k === 3);
  rect(196, 98, 240, 132, AP.panSS); rect(196, 98, 240, 98, AP.panL); rect(198, 100, 238, 113, AP.cara);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { const x = 199 + i * 6.6 | 0, y = 116 + j * 5; rect(x, y, x + 4, y + 3, AP.panL); rect(x, y, x + 4, y, AP.pla3); rect(x, y + 3, x + 4, y + 3, AP.pan); }
  // la cara de la izquierda: tres relojes, otra bola, el cronómetro de barras, filas de palancas con guardas
  for (const x of [54, 76, 98]) d_reloj(R, x, 45, 8);
  rect(62, 68, 90, 94, AP.cara); rect(62, 68, 90, 68, AP.panLL); rect(42, 70, 58, 78, AP.cara);
  for (let j = 0; j < 3; j++) for (let k = 0; k < 10; k++) d_palanca(R, 44 + k * 7, 104 + j * 10, h(k, j, 112) < 0.55, h(k, j, 113) < 0.15);
  // la cara de la derecha: dos relojes, los disyuntores (botoncitos negros con su collar) y palancas
  d_reloj(R, 256, 56, 6); d_reloj(R, 272, 56, 6);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) { const x = 250 + i * 5, y = 76 + j * 5; pset(x, y, AP.panLL); rect(x + 1, y, x + 2, y + 1, AP.cara); pset(x + 1, y, AP.caraL); }
  for (let j = 0; j < 3; j++) for (let k = 0; k < 5; k++) d_palanca(R, 251 + k * 7, 106 + j * 9, h(k, j, 114) < 0.5, k === 2 && j === 1);
  // el borde de la consola y el hueco de debajo con los mazos de cables
  rect(36, 135, 286, 137, AP.panL); rect(36, 135, 286, 135, AP.panLL); rect(36, 138, 286, 150, AP.panSS);
  for (let k = 0; k < 6; k++) { let py = 140 + k % 3 * 3; for (let x = 40; x < 282; x += 2) { const y = 140 + (k % 3) * 3 + Math.round(Math.sin(x * 0.07 + k) * 2); linea(x - 2, py, x, y, k % 2 ? hex('#2a2e36') : hex('#4a4440')); py = y; } }
  // los mandos en T (con su puño negro) sobre los brazos de los asientos
  for (const x of [96, 228]) { rect(x - 1, 140, x + 1, 152, AP.panS); pset(x - 1, 140, AP.panL); rect(x - 5, 137, x + 5, 140, AP.cara); rect(x - 5, 137, x + 5, 137, AP.caraL); rect(x - 6, 141, x + 6, 142, AP.pan); }
  // los respaldos de los tres asientos: almohadillas con pespunte, tubos del bastidor y sombras entre ellos
  rect(0, 150, 319, 179, AP.panSS);
  for (const [x0, x1, y0] of [[46, 106, 154], [130, 190, 151], [214, 274, 154]]) {
    for (let y = y0; y < 180; y++) for (let x = x0; x <= x1; x++) { const e = Math.min(x - x0, x1 - x, y - y0), g = (y - y0) / 26; let c = e === 0 ? AP.asientoS : e === 1 && y === y0 + 1 ? AP.asientoL : b4(x, y) < 0.3 + g * 0.5 ? AP.asientoS : AP.asiento;
      if ((x - x0) % 10 === 5 && y > y0 + 3 && y % 2) c = AP.asientoS; if (y === y0 + 12) c = AP.asientoS; if (y === y0 + 13 && e > 1) c = AP.asientoL; pset(x, y, c); }
    for (const bx of [x0 + 14, x1 - 16]) { rect(bx, y0 + 15, bx + 3, 179, AP.telaS); linea(bx, y0 + 15, bx, 179, AP.tela); rect(bx - 1, y0 + 20, bx + 4, y0 + 23, AP.pla2); pset(bx, y0 + 21, AP.pla4); }
    rect(x0 + 22, y0 + 3, x1 - 22, y0 + 9, AP.asientoL); rect(x0 + 22, y0 + 9, x1 - 22, y0 + 9, AP.asientoS);
    linea(x0 - 3, 180, x0 + 4, y0 + 2, AP.panS); linea(x1 + 3, 180, x1 - 4, y0 + 2, AP.panS);
  }
  R.usar(prev);
  return { b, vm };
}

// las mangueras azules de los trajes, que flotan colgadas de la pared izquierda
function d_mangueras(R, t) {
  for (let k = 0; k < 2; k++) {
    let px = 30 + k * 4, py = 90;
    for (let s = 1; s <= 30; s++) { const x = Math.round(30 + k * 4 + Math.sin(s * 0.18 + t * 0.6 + k) * (s * 0.35) - s * 0.25), y = 90 + s * 1.6;
      R.linea(px, py, x, y, AP.mang); R.pset(x + 1, y, AP.mangS); R.pset(x - 1, y, AP.mangL); if (s % 3 === 0) R.pset(x, y, AP.mangL); px = x; py = y; }
    R.rect(px - 1, py, px + 2, py + 3, AP.pla2); R.pset(px, py + 1, AP.pla4);
  }
}

// el lápiz que flota despacio dando vueltas, y la lista de comprobación atada con su cordón
function d_flotantes(R, t, cerca) {
  const lx = cerca ? 24 : 70 + Math.sin(t * 0.21) * 8, ly = cerca ? 120 + Math.sin(t * 0.4) * 4 : 64 + Math.sin(t * 0.33) * 5, a = t * 0.5;
  for (let k = -4; k <= 4; k++) R.pset(lx + Math.cos(a) * k, ly + Math.sin(a) * k, k === 4 ? AP.caraL : k === -4 ? AP.rojo : AP.ambar);
  if (cerca) return;
  const bx = 58 + Math.sin(t * 0.5) * 2, by = 118 + Math.sin(t * 0.37) * 2;
  R.linea(46, 137, bx, by + 6, AP.telaSS);
  R.rect(bx - 6, by - 4, bx + 6, by + 6, AP.pla3); R.rect(bx - 6, by - 4, bx - 5, by + 6, AP.rojo); for (let y = by - 2; y < by + 5; y += 2) R.linea(bx - 3, y, bx + 4, y, AP.pla1); R.rect(bx + 6, by - 2, bx + 7, by, AP.verdeS);
}

// el interior de las ventanillas: el negro con estrellas que titilan, la Tierra en una de ellas, los copos recortados
// al hueco y un reflejo del cristal que se desliza
function d_ventanillas(R, t, o, vm, cajas, tierra) {
  const P = R.buf;
  for (const [v, [x0, y0, x1, y1]] of cajas) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = y * 320 + x; if (vm[i] !== v) continue;
    const s = h(x, y, 120); P[i] = s > 0.985 ? (Math.sin(t * 2 + s * 900) > 0 ? AP.estrella : AP.estrellaS) : s > 0.975 ? AP.via : AP.negro; }
  const vt = o.tierraEn === 'derecha' ? cajas[cajas.length - 1] : cajas[0];
  d_tierra(R, tierra[0], tierra[1], tierra[2], t, { mascara: vm, valor: vt[0], caja: vt[1], luz: [0.55, -0.5, 0.67] });
  for (const [v, cj] of cajas) d_enjambre(R, t, cj, tierra[3], { chispas: o.chispas ?? 0, remolino: o.remolino ?? 0, tam: tierra[4], semilla: v * 13, ps: d_psM(R, vm, v) });
  for (const [v, [x0, y0, x1, y1]] of cajas) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = y * 320 + x; if (vm[i] !== v) continue;
    const q = ((x - y * 0.8 + t * 5 + v * 30) % 90 + 90) % 90; if (q < 3 || (q > 7 && q < 8)) P[i] = d_mix(P[i], AP.halo, 0.2); }
}

function d_cabinaGeneral(R, t, o) {
  const F = d_buf(R, 'apolo-cabina', () => d_fondoCabina(R)), P = R.buf;
  P.set(F.b);
  const cajas = [[1, [120, 40, 170, 90]], [2, [190, 40, 240, 90]]], izq = o.tierraEn !== 'derecha';
  d_ventanillas(R, t, o, F.vm, cajas, [izq ? 150 : 220, 104, 50, 16, 2]);
  // los instrumentos vivos: agujas que tiemblan, las dos bolas, el cronómetro de barras, la matriz de avisos, el DSKY
  for (const [x, y, r, k] of [[54, 45, 8, 0], [76, 45, 8, 1], [98, 45, 8, 2], [256, 56, 6, 3], [272, 56, 6, 4], [180, 52, 4, 5]]) d_aguja(R, x, y, r, 0.6 + k * 0.7 + Math.sin(t * (0.6 + k * 0.13) + k) * 0.18 + Math.sin(t * 7 + k) * 0.03);
  d_fdai(R, 142, 113, 11, t, 0); d_fdai(R, 76, 81, 10, t, 1.7);
  for (let k = 0; k < 4; k++) { const L = 1 + Math.floor((t * (k + 1) * 0.7 + k) % 4); R.rect(44 + k * 4, 72, 45 + k * 4, 72 + L, AP.ambar); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const on = h(i, j, Math.floor(t * 0.5 + i * 0.3)) < 0.22; if (on) R.rect(162 + i * 7, 101 + j * 4, 166 + i * 7, 103 + j * 4, (i + j) % 3 ? AP.ambar : AP.pla3); }
  for (let j = 0; j < 3; j++) { const fr = Math.floor(t / 0.6); for (let g = 0; g < 3; g++) { const L = 2 + Math.floor(h(j, g, fr + 130) * 10); R.rect(200 + g * 13, 102 + j * 4, 200 + g * 13 + L, 103 + j * 4, AP.verde); } }
  if (t % 0.8 < 0.35) R.rect(199, 101, 199, 103, AP.verde);
  for (let k = 0; k < 6; k++) if (Math.sin(t * 0.9 + k * 1.7) > 0.4) R.pset([47, 61, 75, 89, 103, 254][k], [100, 100, 110, 110, 120, 103][k], k % 2 ? AP.verde : AP.ambar);
  d_mangueras(R, t); d_flotantes(R, t, false);
  return { suelo: 150, libre: [30, 290], ventanillas: cajas.map((c) => c[1]), tierra: izq ? [150, 104, 50] : [220, 104, 50], fdai: [142, 113], dsky: [196, 98, 240, 132], asientos: [[46, 106], [130, 190], [214, 274]], mandos: [[96, 137], [228, 137]] };
}

// el marco grande de la ventanilla de cerca y lo que la rodea: el panel con relojes a la izquierda, la tela con una
// bolsa y velcro a la derecha (tranquila arriba, en la esquina de Atom), el techo
function d_fondoCabinaCerca(R) {
  const b = R.nuevo(), vm = new Uint8Array(57600), b4 = R.b4, prev = R.usar(b);
  const { pset, rect, linea } = R;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    let c;
    if (x < 46) { const v = 0.75 - y / 300 + (h(x, y >> 3, 140) - 0.5) * 0.1 + (b4(x, y) - 0.5) * 0.2; c = v > 0.72 ? AP.panL : v > 0.5 ? AP.pan : AP.panS; if (y % 44 === 0) c = AP.panSS; }
    else { const q = x > 262 && y < 50; c = b4(x, y) < 0.3 + y / 400 ? AP.telaS : AP.tela; if (((x + y) % 16 === 0 || (x - y + 1600) % 16 === 0) && (x + y) % 2 === 0) c = q ? AP.tela : AP.telaSS; }
    pset(x, y, c);
  }
  linea(46, 0, 46, 179, AP.panSS);
  d_reloj(R, 23, 36, 9); d_reloj(R, 23, 62, 7);
  for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) d_palanca(R, 9 + k * 9, 86 + j * 10, h(k, j, 141) < 0.5, j === 2 && k === 1);
  rect(6, 130, 40, 150, AP.cara); rect(6, 130, 40, 130, AP.panLL);
  for (const [x, y] of [[292, 140], [300, 70]]) { rect(x, y, x + 10, y + 4, AP.telaL); rect(x, y + 4, x + 10, y + 4, AP.telaSS); }
  R.poligono([[290, 96], [310, 96], [313, 126], [287, 126]], (x, y) => { const v = (x - 287) / 26 + (y - 96) / 80 + (b4(x, y) - 0.5) * 0.3; return v < 0.45 ? AP.pla3 : v < 0.85 ? AP.telaL : v < 1.1 ? AP.telaS : AP.telaSS; });
  linea(290, 96, 310, 96, AP.telaSS); linea(287, 126, 313, 126, AP.telaSS); linea(296, 96, 300, 91, AP.telaSS); linea(304, 96, 300, 91, AP.telaSS); for (let y = 100; y < 125; y += 4) linea(292, y, 296, y + 1, AP.telaS); rect(298, 106, 304, 110, AP.telaL); rect(298, 110, 304, 110, AP.telaSS);
  const x0 = 60, y0 = 20, x1 = 260, y1 = 160, rr = 16;
  const dentro = (x, y, e) => { const cx = Math.max(x0 - e + rr, Math.min(x1 + e - rr, x)), cy = Math.max(y0 - e + rr, Math.min(y1 + e - rr, y)); return Math.hypot(x - cx, y - cy) <= rr; };
  for (let y = 4; y < 176; y++) for (let x = 44; x < 278; x++) {
    if (dentro(x, y, 0)) { pset(x, y, AP.negro); vm[y * 320 + x] = 1; }
    else if (dentro(x, y, 3)) pset(x, y, dentro(x, y, 1) ? AP.caraL : AP.cara);
    else if (dentro(x, y, 13)) { const lado = (x - 160) / 100 + (y - 90) / 70, v = -lado * 0.5 + (b4(x, y) - 0.5) * 0.3 + (dentro(x, y, 5) ? -0.25 : 0); pset(x, y, v > 0.35 ? AP.panLL : v > 0 ? AP.panL : v > -0.4 ? AP.pan : AP.panS); }
    else if (dentro(x, y, 14)) pset(x, y, AP.panSS);
  }
  for (let x = 76; x <= 244; x += 12) { for (const y of [11, 169]) { pset(x, y, AP.panSS); pset(x + 1, y, AP.panSS); pset(x, y - 1, AP.pla4); } }
  for (let y = 34; y <= 146; y += 12) for (const x of [52, 268]) { pset(x, y, AP.panSS); pset(x, y + 1, AP.panSS); pset(x - 1, y, AP.pla4); }
  R.usar(prev);
  return { b, vm };
}

function d_cabinaCerca(R, t, o) {
  const F = d_buf(R, 'apolo-cabina-cerca', () => d_fondoCabinaCerca(R)), P = R.buf;
  P.set(F.b);
  d_ventanillas(R, t, o, F.vm, [[1, [60, 20, 260, 160]]], [168, 252, 160, 30, 4]);
  d_aguja(R, 23, 36, 9, 1.2 + Math.sin(t * 0.7) * 0.2); d_aguja(R, 23, 62, 7, 3.4 + Math.sin(t * 0.5 + 1) * 0.25);
  for (let k = 0; k < 4; k++) { const L = 3 + Math.floor((t * (k + 1) * 0.6 + k) % 8); R.rect(9, 133 + k * 4, 9 + L * 3, 134 + k * 4, k === 1 ? AP.ambar : AP.verde); }
  // la manguera que cuelga de la derecha
  let px = 284, py = 40; for (let s = 1; s <= 34; s++) { const x = Math.round(284 - s * 0.4 + Math.sin(s * 0.2 + t * 0.5) * s * 0.3), y = 40 + s * 3.4; R.linea(px, py, x, y, AP.mang); R.pset(x + 1, y, AP.mangS); R.pset(x - 1, y, AP.mangL); px = x; py = y; }
  d_flotantes(R, t, true);
  return { suelo: 170, libre: [60, 260], ventanillas: [[60, 20, 260, 160]], tierra: [168, 252, 160], horizonteTierra: 92 };
}

// una correa de los asientos que flota (delante), con su hebilla de metal
function d_correa(R, x0, y0, t, f) {
  let px = x0, py = y0;
  for (let s = 1; s <= 12; s++) { const x = Math.round(x0 + Math.sin(t * 0.7 + f + s * 0.3) * s * 0.6), y = y0 + 12 - s * 1.2 + Math.sin(t * 0.5 + f) * s * 0.15; R.linea(px, py, x, y, AP.telaS); R.linea(px + 1, py, x + 1, y, AP.tela); px = x; py = Math.round(y); }
  R.rect(px - 1, py - 2, px + 2, py, AP.pla2); R.pset(px, py - 1, AP.pla4); R.pset(px + 2, py, AP.pla0);
}

// el borde del panel de abajo (delante, en la cámara de cerca), con una fila de interruptores
function d_bordePanel(R, t) {
  R.rect(44, 173, 278, 179, AP.pan); R.rect(44, 173, 278, 173, AP.panLL); R.rect(44, 179, 278, 179, AP.panSS);
  for (let k = 0; k < 18; k++) { const x = 54 + k * 12; R.rect(x - 1, 175, x + 1, 177, AP.panSS); R.pset(x, 175 - (k % 3 === 0 ? 1 : 0), AP.pla4); if (k % 5 === 2 && Math.sin(t * 1.3 + k) > 0) R.pset(x + 4, 176, AP.verde); }
}

// el fondo del espacio: el negro tramado, la Vía Láctea en diagonal, estrellas de varios brillos (las de cruz, lejos
// del año y de Atom) y, en la general, la Luna menguante pequeña con sus mares
function d_fondoEspacio(R, cerca) {
  const b = R.nuevo(), b4 = R.b4, prev = R.usar(b);
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const vl = Math.abs((y - 150) + (x - 20) * 0.38), nb = R.vnoise(x * 0.05, y * 0.08);
    let c = b4(x, y) < nb * 0.4 ? AP.espacio1 : AP.negro;
    if (vl < 26 && b4(x, y) < (1 - vl / 26) * 0.45 * nb + 0.05) c = AP.via;
    const s = h(x, y, 150); if (s > 0.993) c = AP.estrella; else if (s > 0.982 || (vl < 20 && s > 0.96)) c = AP.estrellaS;
    R.pset(x, y, c);
  }
  for (let k = 0; k < 12; k++) { const x = 30 + Math.floor(h(k, 151) * 240), y = 24 + Math.floor(h(k, 152) * 140); if (x > 266 && y < 50) continue; R.pset(x, y, AP.estrella); for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R.pset(x + a, y + c, AP.estrellaS); }
  if (!cerca) {
    const cx = 258, cy = 116, r = 9;
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x, y) / r; if (d > 1) continue;
      const lit = x / r * 0.8 - y / r * 0.3 + Math.sqrt(1 - d * d) * 0.4, mar = R.vnoise((x + 30) * 0.35, (y + 20) * 0.35) > 0.6;
      R.pset(cx + x, cy + y, lit < -0.05 ? (b4(x, y) < 0.3 ? hex('#1a1a24') : AP.negro) : lit < 0.15 ? hex('#6a6a6e') : mar ? hex('#8a8a8c') : d > 0.85 ? hex('#a8a8a4') : hex('#d8d8d0')); }
  }
  R.usar(prev);
  return { b };
}

// la nave del Apolo 17 en vuelo, en coordenadas de nave (1 unidad = s px; eje x hacia la derecha, centro cx, cy): el
// módulo lunar (etapa de descenso octogonal de oro arrugado, etapa de ascenso gris con paneles negros), el túnel, el
// módulo de mando cónico plateado (ventanillas y escotilla), el de servicio (radiadores, toberas RCS, la bahía de
// instrumentos) y la tobera del motor; todo con luz de sol por arriba a la izquierda. fi: el giro sobre su eje.
function d_nave(R, cx, cy, s, t, fi) {
  const P = R.buf, b4 = R.b4, L = [-0.5, -0.62, 0.6], ln = Math.hypot(...L), lx = L[0] / ln, ly = L[1] / ln, lz = L[2] / ln;
  const rad = (u) => u < -62 ? -1 : u < -44 ? 15 : u < -34 ? 11 : u < -30 ? 3.5 : u < -10 ? 3.5 + (u + 30) * 0.43 : u < 36 ? 12 : u < 54 ? 4 + (u - 36) * 0.3 : -1;
  const PL = [AP.pla0, AP.pla1, AP.pla2, AP.pla3, AP.pla4], OR = [AP.oro0, AP.oro1, AP.oro2, AP.oro3, AP.oro4];
  const x0 = Math.max(0, Math.floor(cx - 63 * s)), x1 = Math.min(319, Math.ceil(cx + 55 * s)), y0 = Math.max(0, Math.floor(cy - 16 * s)), y1 = Math.min(179, Math.ceil(cy + 16 * s));
  const tono = (pal, v) => pal[Math.max(0, Math.min(pal.length - 1, Math.floor(v)))];
  // lo que asoma por detrás: la antena cuando gira al otro lado
  const thA = Math.PI * 1.25 + fi, antena = (delante) => { if ((Math.cos(thA) > 0) !== delante) return;
    const ax = cx + 30 * s, ay = cy + 12 * s * Math.sin(thA), ex = cx + 36 * s, ey = cy + 25 * s * Math.sin(thA);
    R.linea(ax, ay, ex, ey, delante ? AP.pla2 : AP.pla1); for (const [dx, dy] of [[-1.6, -1.6], [1.6, -1.6], [-1.6, 1.6], [1.6, 1.6]]) R.disco(ex + dx * s, ey + dy * s, 1.5 * s, (x, y, d) => d < 0.5 ? (delante ? AP.pla4 : AP.pla2) : AP.pla1); };
  antena(false);
  for (let y = y0; y <= y1; y++) { const v = (y + 0.5 - cy) / s;
    for (let x = x0; x <= x1; x++) { const u = (x + 0.5 - cx) / s, R0 = rad(u); if (R0 < 0 || Math.abs(v) > R0) continue;
      const sn = v / R0, th = Math.asin(sn); let lon = th - fi; lon = ((lon % 6.283) + 6.283) % 6.283;
      let nx = 0, ny = sn, nz = Math.cos(th);
      if (u >= -62 && u < -34) { const fac = u < -44 ? 0.785 : 1.047, q = Math.round((th - fi) / fac) * fac + fi; ny = Math.sin(q); nz = Math.cos(q); }   // las caras del módulo lunar
      if (u >= -30 && u < -10) { const k = Math.hypot(1, 0.43); nx = -0.43 / k; ny /= k; nz /= k; }
      if (u >= 36) { const k = Math.hypot(1, 0.3); nx = -0.3 / k; ny /= k; nz /= k; }
      const I = Math.max(0, nx * lx + ny * ly + nz * lz), d = (b4(x, y) - 0.5) * (s > 1.5 ? 0.4 : 0.7), borde = (R0 - Math.abs(v)) * s < 1;
      let c;
      if (u < -44) {   // la etapa de descenso: oro arrugado con destellos, la manta negra de arriba
        const k = 0.5 / Math.max(1, s * 0.5), n0 = R.vnoise(x * k + lon * 3, y * k * 1.4), rel = (R.vnoise(x * k + lon * 3 + k, y * k * 1.4) - n0) * -1.4 + (R.vnoise(x * k + lon * 3, y * k * 1.4 + k) - n0) * -1.8;
        const cr = h(x, y, 160); c = tono(OR, I * 3.2 + rel * 9 + d * 0.6 + (cr - 0.5) * 0.6); if (rel > 0.07 && cr > 0.6 && Math.sin(t * 2.4 + x * 0.3 + y * 0.2) > 0.2) c = AP.oro4;
        if (Math.abs(((th - fi) / 0.785) % 1) < 0.06 / Math.max(1, s * 0.4)) c = AP.oro0;   // las aristas del octógono
        if (u > -46.5) c = tono([AP.cohK, AP.cohKL, AP.pla1], I * 2.5 + (u > -45.5 ? 0.6 : 0));
      } else if (u < -34) {   // la etapa de ascenso
        const pan = Math.floor(((lon + 0.3) % 6.283) / 1.047) % 2 === 0 && u > -42 && u < -37; c = pan ? tono([AP.cohK, AP.cohKL, AP.pla1], I * 2.6) : tono(PL, I * 3.8 + d);
        if (Math.abs(lon - 0.2) < 0.25 && u > -40 && u < -36) c = u - -40 < (0.25 - Math.abs(lon - 0.2)) * 12 ? (u > -38.6 && u < -38 ? AP.mar3 : AP.cohK) : c;   // la ventana triangular
      } else if (u < -30) c = tono(PL, I * 3 + d);
      else if (u < -10) {   // el módulo de mando: plata con vetas, ventanillas y escotilla
        c = tono(PL, I * 4 + d + (h(Math.floor(lon * 18), 3, 161) - 0.5) * 0.7);
        if (u > -23 && u < -18 && (Math.abs(lon - 0.6) < 0.16 || Math.abs(lon - 5.68) < 0.16)) c = I > 0.75 && b4(x, y) < 0.4 ? AP.halo : AP.cohK;
        if (u > -25 && u < -15 && Math.abs(lon - 6.283 * (lon > 3 ? 1 : 0)) < 0.24 && (Math.abs(u + 25) < 0.7 || Math.abs(u + 15) < 0.7 || Math.abs(Math.abs(lon - 6.283 * (lon > 3 ? 1 : 0)) - 0.24) < 0.04)) c = AP.pla1;
        if (u > -11) c = hex('#6a4a34');
      } else if (u < 36) {   // el módulo de servicio: radiadores, toberas RCS, la bahía de instrumentos
        c = tono(PL, I * 3.3 + 0.3 + d);
        const sec = ((lon + fi * 0) % 1.047) / 1.047; if (sec < 0.035 / Math.max(1, s * 0.3) || Math.abs(u - 14) < 0.35 / Math.max(1, s * 0.5) || Math.abs(u + 8.5) < 0.3) c = tono(PL, I * 2.4);   // las juntas de los sectores y los aros
        if (s > 1.5 && Math.abs(lon - 0.75) < 0.012 * s && u > -6 && u < 30) c = AP.cohK;   // el pasamanos
        if (s > 1.5 && h(Math.floor(u * 2), Math.floor(lon * 20), 162) < 0.05) c = tono(PL, I * 3 - 0.6);   // rozaduras
        const rad2 = (lon > 0.5 && lon < 1.5) || (lon > 3.6 && lon < 4.6); if (rad2 && Math.floor(u * 1.5) % 2 === 0) c = tono(PL, I * 3.4 + 0.1 + d);
        for (let q = 0; q < 4; q++) { const lq = q * 1.571 + 0.2, dl = Math.abs(lon - lq); if (dl < 0.2 && u > -7 && u < -1) { c = tono(PL, I * 3.6 + 0.4); if (dl > 0.16 || u < -6.4) c = AP.pla1; if ((Math.abs(u + 4) < 0.8 && dl < 0.07) || (Math.abs(u + 6) < 0.5 && dl < 0.05) || (Math.abs(u + 2) < 0.5 && dl < 0.05)) c = AP.cohK; } }
        if (lon > 2.1 && lon < 2.9 && u > 2 && u < 27) { c = AP.cohK; const bl = (Math.floor(u / 4) + Math.floor(lon * 5)) % 3; if (bl === 0) c = tono(OR, I * 3.2 + d); else if (bl === 1 && (Math.floor(u) % 4) < 2) c = tono(PL, I * 3); }
        if (u > 34) c = tono(PL, I * 2.6);
      } else { c = tono([AP.cohK, AP.cohKL, AP.cohS, AP.cohM], I * 3 + d); if (Math.floor(u) % 4 === 0) c = tono(PL, I * 3.2); if (u > 44) c = tono([AP.pla0, AP.pla1, AP.pla2], I * 2.6 + d + (Math.floor(lon * 16) % 2) * 0.5); }
      if (borde && c !== AP.oro4) c = d_mix(c, AP.negro, 0.45);
      P[y * 320 + x] = c;
    } }
  antena(true);
  // las patas plegadas del módulo lunar y la sonda de acoplamiento
  for (let q = 0; q < 4; q++) { const th = q * 1.571 + 0.785 + fi, sy = Math.sin(th); if (Math.cos(th) < 0.15) continue; const yy = cy + 15.8 * s * sy, gr = Math.max(1, Math.round(s * 0.7));
    for (let g = 0; g < gr; g++) { R.linea(cx - 61 * s, yy + g, cx - 46 * s, yy + g, g === 0 ? AP.pla3 : AP.pla1); R.linea(cx - 60 * s, yy + g + sy * 1.5 * s, cx - 52 * s, yy + g, AP.oro2); }
    R.disco(cx - 45 * s, yy + gr / 2, Math.max(1, 1.6 * s), (x, y, d) => d < 0.6 ? AP.pla3 : AP.pla1); }
  // el chorrito de una tobera de vez en cuando
  const fz = (t % 7) / 7; if (fz < 0.06) { const th = 0.2 + fi, sy = Math.sin(th); if (Math.cos(th) > 0) for (let k = 1; k < 4 * s; k++) R.pset(cx - 4 * s - k * 0.4, cy + 12 * s * sy + Math.sign(sy || 1) * k, AP.pla3); }
}

function d_espacio(R, t, o, cerca) {
  const F = d_buf(R, cerca ? 'apolo-espacio-cerca' : 'apolo-espacio', () => d_fondoEspacio(R, cerca)), P = R.buf;
  P.set(F.b);
  for (let k = 0; k < 24; k++) { const x = Math.floor(h(k, 170) * 320), y = Math.floor(h(k, 171) * 180); if (x > 266 && y < 50) continue; if (Math.sin(t * (1 + h(k, 172) * 2) + k) > 0.6) R.pset(x, y, AP.estrella); }
  const fi = o.giro ?? t * 0.16, ch = o.chispas ?? 0;
  if (!cerca) {
    // la tercera etapa lejos, que se aleja girando y suelta un soplo
    const sx = 230 - (t * 0.6) % 30, sy = 54 + Math.sin(t * 0.2) * 2, a = t * 0.4, dx = Math.round(Math.cos(a) * 3), dy = Math.round(Math.sin(a) * 1.5);
    R.linea(sx - dx, sy - dy, sx + dx, sy + dy, AP.pla3); R.pset(sx + dx, sy + dy, AP.cohK); if (t % 4 < 0.6) for (let k = 1; k < 5; k++) R.pset(sx - dx - k, sy - dy + (k % 2), AP.estrellaS);
    d_tierra(R, 36, 214, 92, t, { luz: [-0.4, -0.6, 0.7] });
    d_enjambre(R, t, [80, 46, 250, 132], 36, { chispas: ch, remolino: o.remolino ?? 0, tam: 2, semilla: 3, centro: [160, 88] });
    d_nave(R, 166, 88, 1.25, t, fi);
    d_enjambre(R, t, [90, 56, 240, 124], 14, { chispas: ch, tam: 2, semilla: 9 });
    return { suelo: 180, libre: [20, 300], nave: [87, 68, 234, 108], centroNave: [166, 88], tierra: [36, 214, 92], luna: [258, 116, 9] };
  }
  d_enjambre(R, t, [0, 18, 319, 176], 28, { chispas: ch, remolino: o.remolino ?? 0, tam: 3, semilla: 5, centro: [150, 92] });
  d_nave(R, 218, 92, 3.4, t, fi);
  d_enjambre(R, t, [0, 18, 319, 176], 16, { chispas: ch, tam: 4, semilla: 11 });
  return { suelo: 180, libre: [20, 300], nave: [7, 41, 319, 143], modMando: [116, 50, 184, 134], centroNave: [218, 92] };
}

// la trama ordenada 4 × 4 y los tonos: e_tono elige en la rampa P el tono l (0–1) tramando entre los dos más cercanos
const e_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const e_um = (x, y) => e_BAYER[((y & 3) << 2) | (x & 3)];

const e_lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

const e_tono = (P, l, x, y) => { const n = P.length - 1, f = e_lim(l) * n, i = Math.floor(f); return P[Math.min(n, i + (e_um(x, y) < f - i ? 1 : 0))]; };

// mezcla dos colores (u = 0 deja a, u = 1 da b)
const e_mez = (a, b, u) => { const r = (a & 255) + ((b & 255) - (a & 255)) * u, g = ((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * u, bl = ((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * u; return (0xff000000 | (Math.round(bl) << 16) | (Math.round(g) << 8) | Math.round(r)) >>> 0; };

// ruido de valor suave (0–1) sobre la rejilla de h
const e_ruido = (x, y, k = 0) => { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy), a = h(xi, yi, k), b = h(xi + 1, yi, k), c = h(xi, yi + 1, k), d = h(xi + 1, yi + 1, k); return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy; };

// oscurece (o tiñe) un píxel ya pintado
const e_tine = (R, x, y, c, u) => { x = Math.round(x); y = Math.round(y); if (x < 0 || x > 319 || y < 0 || y > 179) return; R.pset(x, y, e_mez(R.pget(x, y), c, u)); };

// zonas tranquilas: la de Atom y la barra del año (con sus cifras)
const e_vedado = (x, y) => (x >= 272 && y < 48) || (y < 22 && x < 178) || y < 2;

const e_P = (a) => a.map(hex);

// las paletas de las dos horas (de oscuro a claro)
const e_PD = {
  anochecer: {
    cielo: e_P(['#1a1434', '#221840', '#2c1e4c', '#3a2658', '#4c2e62', '#623668', '#7c3e6c', '#9a486c', '#b8546a', '#d26662', '#e67e5a', '#f29c5e', '#f8bc70', '#fcd68e']),
    lejos: e_P(['#3c2a52', '#4a3260', '#5a3a68', '#6c4470', '#80507a']),
    medio: e_P(['#24162a', '#301c30', '#3e2436', '#4e2c3c', '#623642', '#7c4448', '#9c564e', '#c27258', '#e09a6a']),
    suelo: e_P(['#2e1c26', '#3c242c', '#4c2e34', '#5e383a', '#704440', '#845046', '#985e4c', '#ac6e54', '#c2845e']),
    salvia: e_P(['#1e1e22', '#2c2e2c', '#3e4236', '#525a44', '#6a7250', '#868a5e']),
    roca: e_P(['#2a1820', '#3a2026', '#4e2a2c', '#643432', '#7e4238', '#9c543e', '#be6c48', '#dc8a58', '#f0ac70']),
    tronco: e_P(['#1e1418', '#2e1e20', '#44302a', '#5e4434']),
    hierba: e_P(['#4e3a34', '#7a5e48', '#a8845c', '#d0aa74']),
    nube: e_P(['#3e2654', '#6a3a6c', '#a85678', '#ee9068', '#fcca86']),
    estrella: e_P(['#7a6c9c', '#c4b8dc', '#fff4fa']),
    coche: e_P(['#0c0e16', '#141824', '#1e2434', '#2c3448', '#424c66', '#6a6e8a']), reflejo: e_P(['#4a3062', '#8a4a72', '#d4786c', '#f6b07a']),
    metal: e_P(['#16161e', '#2c2e38', '#4a4c58', '#767884', '#aeb0ba', '#e4e4ea']), sombra: hex('#1e1222'), alambre: hex('#7a5a64'), pajaro: hex('#2a1a30'),
  },
  noche: {
    cielo: e_P(['#04050c', '#060814', '#080b1a', '#0b0f22', '#0e132a', '#121832', '#161d3a', '#1a2242', '#20284a', '#263052', '#2e3658']),
    lejos: e_P(['#10142a', '#141a32', '#1a2038', '#20283e', '#283048']),
    medio: e_P(['#080a12', '#0c0e18', '#10131e', '#141824', '#1a1e2c', '#222838', '#2c3446', '#3a4458', '#4a566c']),
    suelo: e_P(['#10141e', '#151a26', '#1a2030', '#20283a', '#283044', '#30384e', '#384258', '#424c62', '#4c586e']),
    salvia: e_P(['#080a0e', '#0e1216', '#141a1e', '#1c2428', '#262e32', '#323c40']),
    roca: e_P(['#0a0c12', '#0e1018', '#131620', '#1a1e2a', '#222836', '#2c3444', '#384256', '#465068', '#56627a']),
    tronco: e_P(['#08080c', '#101218', '#1a1c24', '#262a34']),
    hierba: e_P(['#1a1e28', '#2a3040', '#3c4456', '#525c70']),
    nube: e_P(['#0c1022', '#161c34', '#28304a', '#4a5676', '#7a86a6']),
    estrella: e_P(['#5a6490', '#b0b8e0', '#f6f8ff']),
    coche: e_P(['#06070c', '#0a0c14', '#10141e', '#181e2c', '#26304a', '#3e4a66']), reflejo: e_P(['#0e1226', '#1a2240', '#2e3a5e', '#4a5a86']),
    metal: e_P(['#08080e', '#14161e', '#22262e', '#3a3e4a', '#5e6270', '#9a9eac']), sombra: hex('#05060a'), alambre: hex('#3a4256'), pajaro: hex('#0a0c14'),
  },
};

// la geometría de cada vista: horizonte, sol (x del ocaso), suelo, zona libre, la luz, las mesas (lejos, medio), las capas
// de nubes [y0, y1, velocidad, capa] y lo que va delante; y lo que las escenas necesitan de cada una
const e_GEO = {
  'colinas|general': { horizonte: 108, sol: 104, gajo: true, suelo: 154, libre: [100, 268], luz: [200, 56],
    lejos: [{ x0: -40, x1: 66, top: 92 }, { x0: 134, x1: 150, top: 95 }, { x0: 176, x1: 222, top: 91 }, { x0: 262, x1: 340, top: 96 }],
    medio: [{ x0: 232, x1: 296, top: 84 }, { x0: 304, x1: 308, top: 76, t: 'aguja' }, { x0: 206, x1: 209, top: 86, t: 'aguja' }, { x0: -30, x1: 12, top: 97 }],
    nubes: [[22, 40, 0.6, 0], [44, 74, 1.4, 1], [78, 102, 2.4, 2]],
    camioneta: [22, 121, 84, 150], torre: [14, 74], arbol: [300, 140], carretera: 111,
    delante: [['mata', 18, 180, 7], ['matojo', 44, 179, 5], ['yuca', 300, 180, 1.3], ['matojo', 270, 180, 4]] },
  'colinas|cerca': { horizonte: 150, sol: 262, gajo: false, contraluz: true, suelo: 160, libre: [104, 262], luz: [100, 60],
    lejos: [{ x0: 112, x1: 176, top: 141 }, { x0: -30, x1: 6, top: 144 }], medio: [],
    nubes: [[24, 40, 0.5, 0], [54, 76, 1.1, 1], [114, 138, 1.9, 2]],
    roca: [214, 64, 320, 156], cresta: 152, equipos: [[80, 151], [180, 150]], lagartija: [236, 100],
    poste: [62, 158, 52], posteLejos: [206, 151, 30], cable: [[0, 62, 62, 55, 6], [62, 55, 206, 123, 9]],
    posados: [[18, 0.22], [34, 0.5], [118, 0.38], [142, 0.55]],
    delante: [['mata', 12, 180, 8], ['matojo', 64, 180, 5], ['matojo', 304, 180, 4]] },
  'sensores|general': { horizonte: 116, sol: 86, gajo: true, suelo: 156, libre: [112, 206], luz: [170, 50],
    lejos: [{ x0: -30, x1: 56, top: 102 }, { x0: 110, x1: 134, top: 100 }, { x0: 200, x1: 248, top: 104 }, { x0: 292, x1: 340, top: 100 }],
    medio: [{ x0: 148, x1: 152, top: 98, t: 'aguja' }],
    nubes: [[22, 40, 0.6, 0], [44, 78, 1.4, 1], [82, 110, 2.4, 2]],
    lomaIzq: { x: [20, 92], suelo: 132 }, lomaDer: { x: [226, 306], suelo: 126 },
    tripode: [64, 132], ojoCam: [71, 111], mesa: [86, 132], radar: [264, 126], ojoRad: [258, 101], generador: [298, 126],
    luna: [238, 28, 6], densas: 0.07, focos: [[24, 132, 1], [306, 126, -1]],
    balizas: [[150, 124], [186, 124], [140, 136], [198, 136], [126, 152], [214, 152], [104, 172], [236, 172]],
    delante: [['mata', 10, 180, 7], ['matojo', 40, 180, 4], ['matojo', 300, 180, 5], ['mata', 318, 181, 6]] },
  'sensores|cerca': { horizonte: 120, sol: 60, gajo: true, suelo: 166, libre: [96, 250], luz: [222, 52],
    lejos: [{ x0: -30, x1: 36, top: 104 }, { x0: 92, x1: 150, top: 106 }, { x0: 252, x1: 330, top: 108 }],
    medio: [{ x0: 176, x1: 180, top: 102, t: 'aguja' }],
    nubes: [[22, 40, 0.6, 0], [44, 76, 1.4, 1], [80, 114, 2.4, 2]],
    tripode: [64, 167], ojoCam: [91, 126], radar: [284, 113], ojoRad: [282, 108], cresta: 150,
    delante: [['matojo', 14, 180, 5], ['mata', 300, 181, 7], ['matojo', 270, 180, 4]] },
};

// el búfer fijo de cada vista y hora, con la máscara de lo que es cielo (para nubes y estrellas)
const e_capasD = new Map();

function e_capaD(R, clave, dibuja) {
  let c = e_capasD.get(clave);
  if (!c) { const b = R.nuevo(), prev = R.usar(b); const cielo = dibuja(); R.usar(prev); c = { b, cielo }; e_capasD.set(clave, c); }
  return c;
}

// lo fijo del desierto: cielo, sol, Vía Láctea, mesas, suelo y lo de cada vista; devuelve la máscara del cielo
function e_desiertoFijo(R, enc, cam, P, N, uno, G) {
  const B = R.buf, HOR = G.horizonte, SOL = G.sol;
  // el cielo: la rampa tramada con el resplandor del ocaso alrededor del sol y vetas horizontales suaves (nada de franjas)
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) {
    const v = Math.min(1, y / HOR), dx = (x - SOL) / (N ? 130 : 85);
    let l = Math.pow(v, 1.25) + (N ? 0.1 * Math.exp(-dx * dx) * Math.pow(v, 7) : 0.2 * Math.exp(-dx * dx) * Math.pow(v, 3.5) + 0.05 * Math.exp(-dx * dx * 0.2) * v)
      + (e_ruido(x / 70 + y * 0.01, y / 4, 3) - 0.5) * 0.05 * v;
    if (G.contraluz && !N && y <= HOR) { // CONTRALUZ (diez minutos más tarde; de noche, el cielo de siempre): el cielo más hondo, el sol escondido tras la roca y
      // sus RAYOS CREPUSCULARES en abanico (franjas claras y sombras de las nubes que salen del sol); fuera de la zona de Atom
      const ex = (x - SOL) / 120, ang = Math.atan2(HOR + 12 - y, x - SOL), ray = e_ruido(ang * 16, 0.5, 9) * 0.7 + e_ruido(ang * 41, 2.5, 10) * 0.3;
      l = Math.pow(v, 1.55) * 0.82 + 0.3 * Math.exp(-ex * ex) * Math.pow(v, 2.6) + (e_ruido(x / 60 + y * 0.02, y / 5, 3) - 0.5) * 0.05 * v;
      const fr = Math.pow(v, 1.3) * (1 - r_calmaEsquina(x, y));
      l += ray > 0.58 ? 0.09 * fr : ray < 0.36 ? -0.05 * fr : 0;
    }
    if (N && y < HOR) { // la Vía Láctea: una banda de bruma clara y polvo de estrellas, en diagonal, lejos de Atom
      const ax = 10, ay = HOR, bx = 236, by = 0, L = Math.hypot(bx - ax, by - ay), d = Math.abs((by - ay) * x - (bx - ax) * y + bx * ay - by * ax) / L;
      const w = 16 + e_ruido(x / 30, y / 30, 5) * 10, f = e_lim(1 - d / w) * (0.6 + e_ruido(x / 9, y / 9, 6) * 0.7) * (y < 22 && x < 178 ? 0.3 : 1);
      l += f * 0.14 - (e_ruido(x / 5, y / 5, 7) < 0.25 && f > 0.3 ? 0.08 : 0);   // con su veta oscura de polvo
    }
    B[y * 320 + x] = e_tono(P.cielo, l, x, y);
  }
  if (N) for (let k = 0; k < 420; k++) { // el polvo de estrellas de la Vía Láctea, muy tenue
    const s = h(k, 1, 88), x = Math.round(10 + s * 226 + (h(k, 2, 88) - 0.5) * 34), y = Math.round(HOR - s * HOR + (h(k, 3, 88) - 0.5) * 30);
    if (y < 0 || y >= HOR || e_vedado(x, y)) continue; B[y * 320 + x] = e_mez(B[y * 320 + x], P.estrella[h(k, 4, 88) < 0.2 ? 1 : 0], 0.55);
  }
  if (N && G.luna) { // LA LUNA CRECIENTE (no se confunde con una luz: el gajo con sus mares y el resto en ceniza), con su halo tramado
    const [mx, my, mr] = G.luna;
    for (let j = -mr * 3; j <= mr * 3; j++) for (let i = -mr * 3; i <= mr * 3; i++) { const x = mx + i, y = my + j, d = Math.hypot(i, j); if (x < 0 || x > 319 || y < 0 || e_vedado(x, y)) continue; const k = y * 320 + x;
      if (d <= mr) { const lit = Math.hypot(i + mr * 0.55, j + mr * 0.2) > mr * 0.92; B[k] = lit ? (e_ruido(x / 2, y / 2, 33) < 0.38 ? hex('#b8bccc') : hex('#e8ecf4')) : hex('#2a3048'); }
      else if (d < mr * 3 && e_um(x, y) < Math.pow(1 - d / (mr * 3), 2) * 0.7) B[k] = e_mez(B[k], hex('#5a6488'), 0.45); }
  }
  if (!N && G.gajo) { // el gajo del sol que se acaba de poner y su halo
    for (let j = -26; j <= 4; j++) for (let i = -30; i <= 30; i++) { const x = SOL + i, y = HOR + j, d = Math.hypot(i, j * 1.3); if (x < 0 || x > 319 || y < 0) continue;
      if (d < 5.5) B[y * 320 + x] = d < 3.5 ? hex('#fff4d6') : hex('#ffe0a0');
      else if (d < 28 && e_um(x, y) < Math.pow(1 - d / 28, 1.8) * 0.9) B[y * 320 + x] = e_mez(B[y * 320 + x], hex('#ffe2a8'), 0.5); }
  }
  const cieloB = B.slice();
  // las mesas lejanas (en la bruma) y las medias (con estratos y barniz)
  const p1 = e_perfil(G.lejos, HOR, 11), p2 = e_perfil(G.medio, HOR, 12);
  e_mesas(B, p1, HOR, P.lejos, SOL, 11, true);
  e_mesas(B, p2, HOR, P.medio, SOL, 12, false);
  // el suelo
  for (let y = HOR + 1; y < 180; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = e_arena(x, y, HOR, P, 13);
  if (enc === 'colinas' && cam === 'general') e_vistaColinas(R, P, N, G);
  else if (enc === 'colinas') e_vistaRoca(R, P, N, G);
  else if (cam === 'general') e_vistaSensores(R, P, N, G, uno);
  else e_vistaCamara(R, P, N, G, uno);
  const M = new Uint8Array(320 * 180);
  for (let i = 0; i < 320 * (HOR + 1); i++) M[i] = B[i] === cieloB[i] ? 1 : 0;
  return M;
}

// el perfil de una cordillera: para cada x, la y de arriba (mesas de cima plana con cantil y talud; agujas; lomas)
function e_perfil(feats, hor, k) {
  const p = new Float32Array(320).fill(hor + 1);
  for (const f of feats) { const alto = hor - f.top, ag = f.t === 'aguja', pend = ag ? 5 : 2.6, cant = alto * (ag ? 0.8 : 0.6);
    for (let x = 0; x < 320; x++) { let y;
      if (f.t === 'loma') { const u = (x - (f.x0 + f.x1) / 2) / ((f.x1 - f.x0) / 2); if (Math.abs(u) >= 1) continue; y = hor - alto * Math.pow(1 - u * u, 0.6); }
      else { const d = x < f.x0 ? f.x0 - x : x > f.x1 ? x - f.x1 : 0; y = d * pend <= cant ? f.top + d * pend : f.top + cant + (d - cant / pend) * 0.5; }
      y += h(x >> 1, f.top, k) < 0.16 ? 1 : 0;
      if (y < p[x]) p[x] = y; } }
  for (let x = 0; x < 320; x++) p[x] = Math.round(p[x]);
  return p;
}

// pinta una cordillera: el canto encendido por el cielo, la cara que mira al ocaso más clara, estratos, barniz y cascajo
function e_mesas(B, p, hor, P, sol, k, lejano) {
  for (let x = 0; x < 320; x++) { const top = p[x]; if (top > hor) continue;
    const lado = p[Math.min(319, x + 3)] - p[Math.max(0, x - 3)], lf = e_lim((sol < x ? -lado : lado) / 10, -1, 1);
    const veta = h(x, 7, k) < 0.16 ? -0.1 : h(x, 8, k) < 0.08 ? 0.06 : 0, alto = Math.max(4, hor - top);
    for (let y = Math.max(0, top); y <= hor; y++) { const d = y - top;
      let l;
      if (lejano) l = 0.3 + lf * 0.22 + (d === 0 ? 0.45 : d === 1 ? 0.15 : 0) + (hor - y < 4 ? 0.12 : 0) + (((y + Math.round(e_ruido(x / 14, 0, k) * 3)) % 4 === 0) ? -0.06 : 0);
      else { l = 0.26 + lf * 0.3 + (d === 0 ? 0.5 : d === 1 ? 0.26 : d === 2 ? 0.1 : 0) + veta * (1 - d / alto)
        + ((Math.floor((y + e_ruido(x / 11, 0, k) * 4) / 3) & 1) ? 0.06 : -0.04) - d / alto * 0.08 + (h(x, y, k) - 0.5) * 0.1;
        if (d > alto * 0.62) l += (h(x, y, k + 1) < 0.22 ? 0.14 : 0) + 0.04; }   // el talud de cascajo, punteado
      B[y * 320 + x] = e_tono(P, l, x, y); } }
}

// la arena: más clara lejos (refleja el cielo), con ondas del viento que se abren con la distancia y grano
function e_arena(x, y, hor, P, k) {
  const v = e_lim((y - hor) / (180 - hor)), esc = 1 + v * 6;
  const l = 0.6 - v * 0.2 + (e_ruido(x / (3 + esc * 2), (y - hor) / (0.6 + v * 2.5), k) - 0.5) * 0.3
    + Math.sin(x * 0.15 / esc + (y - hor) * 1.2 / (0.4 + v * 1.5) + e_ruido(x / 24, y / 7, k + 1) * 4) * 0.05 + (h(x, y, k) - 0.5) * 0.12;
  return e_tono(P.suelo, l, x, y);
}

// una piedra con su luz (del lado del ocaso) y su sombra
function e_piedra(R, x, y, s, P, k, luzIzq) {
  const sd = luzIzq ? 1 : -1;
  for (let i = -s - 1; i <= s + 3; i++) e_tine(R, x + i + sd, y + 1, P.sombra, 0.45);
  for (let j = -Math.round(s * 1.3); j <= 0; j++) for (let i = -s - 1; i <= s + 1; i++) {
    const e = (i / (s + 1.3)) ** 2 + ((j + s * 0.6) / (s * 0.8 + 0.7)) ** 2; if (e > 1 - h(x + i, y + j, k) * 0.15) continue;
    const ny = (j + s * 1.3) / (s * 1.3 + 1), l = 0.72 - ny * 0.35 - i * sd / (s + 1) * 0.25 + (h(x + i, y + j, k + 1) - 0.5) * 0.15;
    R.pset(x + i, y + j, e_tono(P.roca, l, x + i, y + j)); }
}

// una mata de salvia: tres o cuatro bolas de ramitas con el borde roto, luz del lado del ocaso, motas y su sombra;
// oscura: a contraluz (las de delante)
function e_mata(R, x, y, s, P, k, luzIzq, oscura = false) {
  const sd = luzIzq ? 1 : -1, nb = 3 + Math.floor(h(k, 1) * 2), bolas = [];
  if (!oscura) for (let i = -Math.round(s * 1.6); i <= Math.round(s * 1.6) + 3; i++) for (let j = 0; j <= 1; j++) e_tine(R, x + i + sd * 2, y + j, P.sombra, 0.4 - j * 0.15);
  for (let b = 0; b < nb; b++) bolas.push([x + (b - (nb - 1) / 2) * s * 0.75 + (h(k, b) - 0.5) * s * 0.4, y - s * 0.7 - h(k, b + 3) * s * 0.5, s * (0.6 + h(k, b + 5) * 0.4)]);
  for (let j = -Math.round(s * 2.2); j <= 0; j++) for (let i = -Math.round(s * 2); i <= Math.round(s * 2); i++) {
    const px = x + i, py = y + j; let mejor = 9, nx = 0, ny = 0;
    for (const [bx, by, r] of bolas) { const dx = (px - bx) / r, dy = (py - by) / (r * 0.85), d = dx * dx + dy * dy; if (d < mejor) { mejor = d; nx = dx; ny = dy; } }
    if (mejor > 1 - h(px, py, k) * 0.45) continue;
    let l = 0.5 - ny * 0.25 - nx * sd * 0.2 + (h(px, py, k + 2) < 0.25 ? -0.2 : h(px, py, k + 2) > 0.88 ? 0.18 : 0) - (j > -2 ? 0.2 : 0);
    if (oscura) l = l * 0.45;
    R.pset(px, py, e_tono(P.salvia, l, px, py)); }
}

// un matojo de hierba seca que se mece (se pinta en cada fotograma)
function e_matojo(R, t, x, y, s, P, k, oscura = false) {
  const n = 4 + Math.round(s), racha = Math.sin(t * 1.3 + k) * 0.5 + Math.sin(t * 3.7 + k * 2) * 0.3;
  for (let b = 0; b < n; b++) { const bx = x + (b - n / 2) * 0.9, alto = s * (1.2 + h(k, b) * 1.1), lean = (h(k, b + 9) - 0.5) * s * 0.8 - (racha + 0.6) * alto * 0.22;
    const tx = bx + lean, ty = y - alto, c = oscura ? P.hierba[h(k, b + 4) < 0.5 ? 0 : 1] : P.hierba[1 + Math.floor(h(k, b + 4) * 3) % 3];
    R.linea(Math.round(bx), y, Math.round(bx + lean * 0.5), Math.round(y - alto * 0.55), c);
    R.linea(Math.round(bx + lean * 0.5), Math.round(y - alto * 0.55), Math.round(tx), Math.round(ty), oscura ? c : P.hierba[Math.min(3, 2 + (b & 1))]); }
}

// una yuca: la roseta de hojas en abanico (más claras en la punta) y la vara seca con sus cápsulas; vaiven: el viento
function e_yuca(R, x, y, s, P, k, luzIzq, vaiven = 0, oscura = false) {
  const V = P.salvia, n = 15;
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i / (n - 1) - 0.5) * 2.7 + (h(k, i) - 0.5) * 0.2, L = s * (8 + h(k, i + 20) * 5) * (1 - Math.abs(i / (n - 1) - 0.5) * 0.5);
    const x0 = x, y0 = y - s * 2, x1 = x0 + Math.cos(a) * L + vaiven * s * 0.6 * (L / 12), y1 = y0 + Math.sin(a) * L;
    const lado = Math.cos(a) * (luzIzq ? -1 : 1), base = oscura ? 0.12 : 0.3 + lado * 0.15;
    R.linea(Math.round(x0), Math.round(y0), Math.round((x0 + x1) / 2), Math.round((y0 + y1) / 2), e_tono(V, base, x0, y0));
    R.linea(Math.round((x0 + x1) / 2), Math.round((y0 + y1) / 2), Math.round(x1), Math.round(y1), e_tono(V, base + 0.25, x1, y1)); }
  for (let j = 0; j < Math.round(s * 3); j++) for (let i = -Math.round(s * 2); i <= Math.round(s * 2); i++) R.pset(x + i, y - j, e_tono(V, oscura ? 0.05 : 0.18 + (h(i, j, k) - 0.5) * 0.2, x + i, y - j));
  // la vara, inclinada por el viento, con las cápsulas secas
  const vh = Math.round(s * 22), vx = (u) => x + Math.round(u * u * (3 + vaiven * 2) * s);
  for (let j = 0; j < vh; j++) { const u = j / vh; R.pset(vx(u), y - s * 3 - j, P.tronco[oscura ? 1 : 2]); if (!oscura) R.pset(vx(u) + (luzIzq ? -1 : 1), y - s * 3 - j, P.tronco[1]);
    if (u > 0.55 && j % 3 === 0) { R.pset(vx(u) - 1, y - s * 3 - j, P.hierba[oscura ? 0 : 2]); R.pset(vx(u) + 1, y - s * 3 - j - 1, P.hierba[oscura ? 0 : 1]); } }
}

// un árbol de Josué: el tronco peludo, los brazos que suben y los penachos de pinchos en las puntas
function e_josue(R, x, y, s, P, k, luzIzq) {
  const T = P.tronco, sd = luzIzq ? -1 : 1, th = Math.round(13 * s), w = Math.max(1, Math.round(s * 1.4));
  for (let i = -Math.round(s * 5); i <= Math.round(s * 7); i++) e_tine(R, x + i - sd * 3, y + 1, P.sombra, 0.45);
  for (let j = 0; j < th; j++) { const xx = x + Math.round(Math.sin(j * 0.2) * 0.8); for (let i = -w; i <= w; i++) R.pset(xx + i, y - j, T[i === sd * -w ? 3 : i === sd * w ? 0 : (h(j, i, k) < 0.3 ? 1 : 2)]); }
  const top = [x, y - th], brazos = [[-1.0, 8], [-0.35, 9], [0.45, 8], [1.05, 7], [0.05, 5]];
  brazos.forEach(([a0, L], b) => { let px = top[0], py = top[1], a = a0 * (0.9 + h(k, b) * 0.2); const n = Math.round(L * s);
    for (let i = 0; i < n; i++) { a *= 0.93; px += Math.sin(a) * 1.1; py -= Math.cos(a) * 1.1 + (i < 3 ? 0 : 0.1);
      R.pset(Math.round(px), Math.round(py), T[1]); R.pset(Math.round(px) + 1, Math.round(py), T[(i & 1) ? 2 : 0]); }
    e_penacho(R, Math.round(px), Math.round(py), Math.max(2, Math.round(2.6 * s)), P, k + b); });
}

// un penacho de pinchos (las hojas del árbol de Josué)
function e_penacho(R, x, y, r, P, k) {
  const V = P.salvia;
  for (let a = 0; a < 12; a++) { const an = a / 12 * Math.PI * 2 + h(k, a) * 0.4, L = r * (0.7 + h(k, a + 12) * 0.5);
    R.linea(x, y, Math.round(x + Math.cos(an) * L), Math.round(y + Math.sin(an) * L * 0.9), V[Math.sin(an) < 0 ? 3 : 2]);
    R.pset(Math.round(x + Math.cos(an) * L), Math.round(y + Math.sin(an) * L * 0.9), V[Math.sin(an) < 0 ? 5 : 3]); }
  R.disco(x, y, Math.max(1, r - 2), V[1]);
}

// un poste de la luz de madera con su cruceta y sus aisladores
function e_poste(R, x, y, alto, P) {
  const T = P.tronco, w = alto > 16 ? 1 : 0;
  for (let j = 0; j <= alto; j++) { R.pset(x, y - j, T[2]); if (w) R.pset(x + 1, y - j, T[1]); }
  const cw = Math.max(2, Math.round(alto * 0.28)); R.linea(x - cw, y - alto + 2, x + cw + w, y - alto + 2, T[2]);
  if (alto > 10) { R.pset(x - cw, y - alto + 1, P.metal[4]); R.pset(x + cw + w, y - alto + 1, P.metal[4]); R.pset(x, y - alto - 1, P.metal[4]); }
  e_tine(R, x + 1, y + 1, P.sombra, 0.4);
}

// un cable que cuelga entre dos puntos (la catenaria, tramada)
function e_cable(R, x0, y0, x1, y1, comba, c) {
  const n = Math.max(2, Math.round(Math.abs(x1 - x0) + Math.abs(y1 - y0)));
  for (let i = 0; i <= n; i++) { const u = i / n; R.pset(Math.round(x0 + (x1 - x0) * u), Math.round(y0 + (y1 - y0) * u + comba * 4 * u * (1 - u)), c); }
}

// una torre de celosía con sus riostras (la luz roja la pone la vida)
function e_torre(R, x, y, alto, P) {
  const M = P.metal;
  for (let j = 0; j <= alto; j++) { const w = Math.round((1 - j / alto) * 3) + 1; R.pset(x - w, y - j, M[2]); R.pset(x + w, y - j, M[1]); if (j % 4 === 0) R.linea(x - w, y - j, x + w, y - j, M[2]); if (j % 4 === 2) { R.pset(x, y - j, M[3]); } }
  R.linea(x, y - alto, x, y - alto - 4, M[3]);
  e_cable(R, x, y - alto + 3, x - 8, y, 0, M[1]); e_cable(R, x, y - alto + 3, x + 9, y, 0, M[1]);
}

// la vista 'colinas' general: la carretera lejana, los postes, la torre, el camino, la valla, matas, piedras, el árbol de
// Josué y la camioneta de los agentes
function e_vistaColinas(R, P, N, G) {
  const B = R.buf, HOR = G.horizonte, SOL = G.sol, C2 = G.carretera;
  // la carretera lejana: el asfalto, el arcén y la línea discontinua
  for (let x = 0; x < 320; x++) { B[C2 * 320 + x] = e_tono(P.suelo, 0.12, x, C2); B[(C2 + 1) * 320 + x] = e_tono(P.suelo, 0.06 + (x % 8 < 3 ? 0.35 : 0), x, C2 + 1); B[(C2 + 2) * 320 + x] = e_tono(P.suelo, 0.18, x, C2 + 2); B[(C2 - 1) * 320 + x] = e_tono(P.suelo, 0.72, x, C2 - 1); }
  // el camino de tierra: baja curvado hasta los pies de los agentes, con dos roderas y la hierba en el lomo
  const cam = (y) => { const v = (y - C2) / (180 - C2); return [160 - v * 44 + Math.sin(v * 2.6) * 9, 0.6 + v * 60]; };
  for (let y = C2 + 3; y < 180; y++) { const [c, w] = cam(y), v = (y - C2) / (180 - C2);
    for (let x = Math.max(0, Math.floor(c - w - 1)); x <= Math.min(319, Math.ceil(c + w + 1)); x++) { const u = (x - c) / w;
      if (Math.abs(u) > 1.04) { if (h(x, y, 21) < 0.5) B[y * 320 + x] = e_tono(P.suelo, 0.3, x, y); continue; }   // el borde, con terrones
      let l = 0.66 + (e_ruido(x / (2 + v * 6), y / (1 + v * 2), 22) - 0.5) * 0.16 + (h(x, y, 23) - 0.5) * 0.08;
      const r = Math.abs(Math.abs(u) - 0.5); if (r < 0.1 + 0.05 * (1 - v)) l -= 0.24; else if (r < 0.17) l -= 0.08;   // las roderas
      if (Math.abs(u) < 0.14 && h(x, y, 24) < 0.35) l -= 0.18;                                                         // el lomo con hierbas
      B[y * 320 + x] = e_tono(P.suelo, l, x, y); } }
  // la torre de antenas en la mesa lejana de la izquierda
  e_torre(R, G.torre[0], 92, 92 - G.torre[1], P);
  // los postes de la luz que se alejan por detrás de la camioneta, con sus cables
  const PO = [[112, 126, 24], [88, 118, 15], [68, 114, 10], [54, 112, 7], [44, 111, 5], [37, 110, 3]];
  for (let i = 0; i < PO.length - 1; i++) for (const dy of [0, 2]) { const [xa, ya, ha] = PO[i], [xb, yb, hb] = PO[i + 1]; e_cable(R, xa - Math.round(ha * 0.28), ya - ha + 2 - (dy ? 0 : 1), xb - Math.round(hb * 0.28), yb - hb + 2, 1 + ha * 0.08, P.alambre); if (dy) e_cable(R, xa + Math.round(ha * 0.28), ya - ha + 1, xb + Math.round(hb * 0.28), yb - hb + 1, 1 + ha * 0.08, P.alambre); }
  for (const [x, y, a] of PO.slice().reverse()) e_poste(R, x, y, a, P);
  e_cable(R, 112, 104, 124, 128, 0, P.alambre);   // el viento (el tirante) del último poste
  // la valla de alambre de la derecha, que se aleja hasta el camino
  const postes = []; for (let i = 0; i < 14; i++) { const y = HOR + 3 + (148 - HOR - 3) / (1 + i * 0.42); postes.push([Math.round(176 + (y - 110) * 3.95), Math.round(y)]); }
  for (let i = 0; i < postes.length - 1; i++) { const [xa, ya] = postes[i], [xb, yb] = postes[i + 1], ha = 3 + (ya - HOR) * 0.42, hb = 3 + (yb - HOR) * 0.42;
    e_cable(R, xa, ya - ha * 0.45, xb, yb - hb * 0.45, 0.6, P.alambre); e_cable(R, xa, ya - ha * 0.85, xb, yb - hb * 0.85, 0.6, P.alambre); }
  for (const [x, y] of postes) { const a = Math.round(3 + (y - HOR) * 0.42); for (let j = 0; j <= a; j++) { R.pset(x, y - j, P.tronco[2]); if (a > 10) R.pset(x + 1, y - j, P.tronco[1]); } R.pset(x, y - a, P.tronco[3]); e_tine(R, x + 1, y + 1, P.sombra, 0.4); }
  // piedras y matas (ninguna delante de los pies de los agentes: las de delante van en desiertoDelante)
  const fuera = (x, y) => { const [c, w] = cam(y); return (x > c - w - 3 && x < c + w + 3) || (x > 16 && x < 92 && y > 118 && y < 156) || (y > 148 && x > 92 && x < 276) || (x > 266 && y < 48); };
  for (let i = 0; i < 70; i++) { const v = Math.pow(h(i, 1, 30), 0.8), y = Math.round(HOR + 4 + v * (176 - HOR - 4)), x = Math.round(h(i, 2, 30) * 320), s = Math.max(0, Math.round((y - HOR) / 26 + h(i, 3, 30) - 0.5)); if (!fuera(x, y)) e_piedra(R, x, y, s, P, 30 + i, SOL < x); }
  const MA = [[204, 118, 2], [236, 122, 3], [258, 116, 2], [140, 132, 3], [176, 128, 3], [6, 122, 3], [100, 140, 4], [262, 140, 5], [190, 144, 4], [10, 160, 6], [128, 118, 2], [290, 122, 3], [222, 134, 4], [154, 116, 2]];
  MA.forEach(([x, y, s], i) => e_mata(R, x, y, s, P, 40 + i, SOL < x));
  e_josue(R, 214, 116, 0.5, P, 50, SOL < 214);
  e_josue(R, G.arbol[0], G.arbol[1], 1.25, P, 51, SOL < G.arbol[0]);
  e_camioneta(R, 22, 150, P, N);
}

// la camioneta de los agentes: un todoterreno oscuro sin rótulos que mira a la derecha (x0 … x0 + 62, ruedas en base)
function e_camioneta(R, x0, base, P, N) {
  const K = P.coche, RF = P.reflejo, M = P.metal, L = 62, X = (i) => x0 + i, yc = base - 18, yb = base - 5, yv = base - 28;
  for (let j = 0; j < 3; j++) for (let x = x0 - 4 + j; x <= x0 + L + 5 - j; x++) e_tine(R, x, base - 1 + j, P.sombra, 0.6 - j * 0.15);
  // la carrocería: el hombro que coge el cielo, el reflejo del ocaso en el costado, la línea de las puertas y el estribo
  for (let y = yc; y <= yb; y++) for (let i = 0; i <= L; i++) { const x = X(i);
    if ((i === 0 || i === L) && (y === yc || y >= yb - 1)) continue;
    let l = 0.42 - (y - yc) / (yb - yc) * 0.22;
    if (y === yc) l = 0.8; else if (y === yc + 1) l = 0.6;
    if (y === yc + 3 || y === yc + 4) { R.pset(x, y, e_tono(RF, 0.35 + (i / L) * 0.4 + (h(i, y, 60) - 0.5) * 0.2, x, y)); continue; }
    if (y === yb - 3) l -= 0.15; if (y === yb) l -= 0.1;
    R.pset(x, y, e_tono(K, l, x, y)); }
  // el capó, que baja hacia delante
  for (let i = 50; i <= L; i++) { const ys = yc - 2 + Math.round((i - 50) / 7); for (let y = ys; y < yc; y++) R.pset(X(i), y, e_tono(K, y === ys ? 0.75 : 0.45, X(i), y)); }
  // la cabina: los montantes, las tres ventanillas con el cielo reflejado y un brillo en diagonal, el parabrisas inclinado
  for (let y = yv; y < yc; y++) { const xa = 5 + (y - yv < 2 ? 1 : 0), xb = 50 - Math.round((yc - 1 - y) * 0.6);
    for (let i = xa; i <= xb; i++) { const x = X(i), vent = y > yv + 1 && y < yc - 1 && i > xa + 1 && i < xb - 1 && i !== 17 && i !== 18 && i !== 33 && i !== 34;
      if (vent) { const v = (y - yv - 2) / (yc - yv - 4); let l = 0.15 + v * 0.75; if (Math.abs((i - xa) - (y - yv) * 1.4 - 8) < 1.2 || Math.abs((i - xa) - (y - yv) * 1.4 - 28) < 0.8) l = 1;
        R.pset(x, y, e_tono(RF, l, x, y)); }
      else R.pset(x, y, e_tono(K, y === yv ? 0.7 : i === xb ? 0.55 : 0.2, x, y)); } }
  // la luz de cortesía encendida dentro (un resplandor cálido en la ventanilla de delante)
  for (let y = yv + 3; y < yc - 2; y++) for (let i = 37; i <= 44; i++) if (e_um(X(i), y) < 0.5 - Math.abs(i - 40) * 0.08) R.pset(X(i), y, N ? hex('#c8a868') : hex('#f8d89a'));
  // las barras del techo
  for (let i = 8; i <= 44; i += 1) R.pset(X(i), yv - 1, (i % 9 === 0) ? M[3] : K[2]);
  // las juntas de las puertas, los tiradores, el espejo
  for (let y = yc; y <= yb - 2; y++) { R.pset(X(18), y, K[0]); R.pset(X(34), y, K[0]); }
  for (const i of [21, 37]) { R.pset(X(i), yc + 2, M[4]); R.pset(X(i + 1), yc + 2, M[3]); }
  R.rect(X(47), yc - 3, X(49), yc - 1, K[1]); R.pset(X(47), yc - 3, K[4]);
  // los faros, la calandra con sus barras y el parachoques; detrás, el piloto (apagado) y la rueda de repuesto
  R.rect(X(L - 2), yc + 1, X(L), yc + 3, M[4]); R.pset(X(L), yc + 2, hex('#fff2c8'));
  for (let y = yc + 4; y <= yb - 2; y++) R.pset(X(L), y, (y & 1) ? M[3] : K[0]);
  R.rect(X(L - 5), yb - 1, X(L + 1), yb + 1, K[1]); R.linea(X(L - 5), yb - 1, X(L + 1), yb - 1, M[2]);
  R.rect(X(0), yc + 1, X(1), yc + 4, hex('#6a1a20')); R.pset(X(0), yc + 1, hex('#c84040'));
  R.rect(X(-2), yc + 2, X(-1), yb - 2, K[0]); R.rect(X(-3), yc + 3, X(-3), yb - 3, K[1]);
  R.rect(X(-1), yb - 1, X(5), yb + 1, K[1]); R.linea(X(-1), yb - 1, X(5), yb - 1, M[2]);
  // las ruedas: el paso de rueda, el neumático, la llanta con su luz y el buje
  for (const cx of [X(12), X(L - 12)]) { const cy = base - 6;
    for (let j = -8; j <= 0; j++) for (let i = -8; i <= 8; i++) if (i * i + j * j <= 64) R.pset(cx + i, cy + j, K[0]);
    R.disco(cx, cy, 6, hex('#0a0a0e')); for (let a = 0; a < 24; a++) { const an = a / 24 * Math.PI * 2; if (h(a, cx, 61) < 0.5) R.pset(Math.round(cx + Math.cos(an) * 5.5), Math.round(cy + Math.sin(an) * 5.5), hex('#1c1c22')); }
    R.disco(cx, cy, 3, M[2]); R.pset(cx - 1, cy - 2, M[4]); R.pset(cx - 2, cy - 1, M[3]); R.pset(cx + 2, cy + 1, M[1]); R.pset(cx, cy, M[0]);
    for (let a = 0; a < 5; a++) { const an = a / 5 * Math.PI * 2; R.pset(Math.round(cx + Math.cos(an) * 2), Math.round(cy + Math.sin(an) * 2), M[1]); } }
}

// la vista 'colinas' cerca: el valle con el segundo equipo en su loma, la cresta propia, el enebro y la roca grande
function e_vistaRoca(R, P, N, G) {
  const B = R.buf, HOR = G.horizonte, SOL = G.sol, CR = G.cresta;
  // CONTRAPICADO DESDE EL SUELO: la cámara, a ras de la cresta; el horizonte bajo (y 150) y el cielo grande. En el
  // horizonte, el segundo equipo en pequeño (su camioneta y la linterna); el poste de la luz de madera de cerca, enorme, a
  // la izquierda (sube hasta y 52) y su cable que baja hasta el poste lejano junto a la roca; la roca de arenisca, alta,
  // a contraluz a la derecha; el enebro en silueta a la izquierda; la cresta de tierra con piedras y matas encendidas
  // por el filo.
  const [ex, ey] = G.equipos[0]; R.rect(ex - 6, ey - 4, ex + 4, ey - 1, P.coche[1]); R.rect(ex - 4, ey - 6, ex + 1, ey - 5, P.coche[2]); R.pset(ex - 3, ey - 5, P.reflejo[2]); R.pset(ex - 5, ey, P.coche[0]); R.pset(ex + 2, ey, P.coche[0]);
  // el poste lejano (junto a la roca) y la roca alta a contraluz
  e_poste(R, G.posteLejos[0], G.posteLejos[1], G.posteLejos[2], P);
  e_roca(R, G.roca, P, SOL, N, true);
  // la cresta propia: tierra gruesa, con el canto encendido por el cielo y su sombra de contraluz
  for (let x = 0; x < 320; x++) { const top = Math.round(CR + Math.sin(x * 0.06) * 1.5 + e_ruido(x / 6, 0, 71) * 2 - (x > 200 ? (x - 200) * 0.02 : 0));
    for (let y = top; y < 180; y++) { if (y === top) { B[y * 320 + x] = e_tono(P.suelo, 0.9, x, y); continue; } if (y === top + 1) { B[y * 320 + x] = e_tono(P.suelo, 0.62, x, y); continue; }
      B[y * 320 + x] = e_tono(P.suelo, 0.34 - (y - top) * 0.006 + (e_ruido(x / 5, y / 2.5, 72) - 0.5) * 0.28 + (h(x, y, 76) - 0.5) * 0.14, x, y); } }
  // piedras con su filo de luz y huellas de botas por la cresta (nada delante de los pies de los agentes)
  for (let i = 0; i < 30; i++) { const x = Math.round(h(i, 1, 73) * 320), y = Math.round(CR + 4 + h(i, 2, 73) * 24), s = Math.round(1 + h(i, 3, 73) * 2); if (x > 92 && x < 214 && y > 154) continue; e_piedra(R, x, y, s, P, 73 + i, false); }
  for (let k = 0; k < 9; k++) { const x = 40 + k * 7 + (k & 1) * 2, y = 170 - k + (k & 1) * 2; B[y * 320 + x] = e_tono(P.suelo, 0.12, x, y); B[y * 320 + x + 1] = e_tono(P.suelo, 0.18, x + 1, y); }
  [[84, 154, 4], [6, 156, 5], [226, 160, 3], [258, 162, 5], [52, 166, 6]].forEach(([x, y, s], i) => e_mata(R, x, y, s, P, 74 + i, false));
  e_enebro(R, 24, 156, P, 75, false);
  // el poste grande: madera con vetas y grietas, la cruceta, los aisladores de vidrio con su brillo y la riostra
  e_posteGrande(R, G.poste[0], G.poste[1], G.poste[2], P);
  for (const [x0, y0, x1, y1, cb] of G.cable) { e_cable(R, x0, y0, x1, y1, cb, P.coche[0]); e_cable(R, x0, y0 + 3, x1, y1 + 2, cb, P.coche[1]); }
}

// el poste de la luz de cerca, en contrapicado: tronco de madera de 4 px con vetas, la cruceta con sus dos aisladores de
// vidrio verdoso que brillan con el ocaso, el transformador y la riostra; (x, y) el pie, y0 la cima
function e_posteGrande(R, x, y, y0, P) {
  const T = P.tronco;
  for (let j = y0; j <= y; j++) for (let i = -2; i <= 1; i++) { const veta = h(x + i, j >> 2, 141) < 0.25 ? -1 : 0; R.pset(x + i, j, T[Math.max(0, (i === 1 ? 3 : i === -2 ? 0 : 1 + (j % 9 === 0 ? 0 : 1)) + veta)]); }
  R.rect(x - 16, y0 + 3, x + 15, y0 + 5, T[1]); R.linea(x - 16, y0 + 3, x + 15, y0 + 3, T[3]);
  for (const ax of [x - 14, x - 6, x + 6, x + 13]) { R.rect(ax - 1, y0, ax + 1, y0 + 2, hex('#3a5a52')); R.pset(ax, y0, hex('#9ad8c0')); R.pset(ax - 1, y0 + 1, hex('#5a8a7a')); }
  R.linea(x - 12, y0 + 6, x - 2, y0 + 14, T[1]); R.linea(x + 11, y0 + 6, x + 1, y0 + 14, T[1]);
  R.rect(x + 2, y0 + 18, x + 7, y0 + 28, P.metal[1]); R.rect(x + 2, y0 + 18, x + 2, y0 + 28, P.metal[3]); R.linea(x + 2, y0 + 20, x + 7, y0 + 20, P.metal[2]); R.pset(x + 4, y0 + 17, P.metal[4]);
  for (let j = y - 22; j < y; j += 3) R.pset(x - 1, j, T[0]);   // los peldaños de los clavos
  for (let i = -6; i <= 8; i++) e_tine(R, x + i, y + 1, P.sombra, 0.45);
}

// un enebro retorcido: el tronco gris que se tuerce, las ramas y las matas de hoja oscura con la luz del ocaso en el borde
function e_enebro(R, x, y, P, k, luzIzq) {
  const T = P.tronco, V = P.salvia;
  for (let i = -10; i <= 14; i++) e_tine(R, x + i + 3, y + 1, P.sombra, 0.45);
  let px = x, py = y; for (let j = 0; j < 20; j++) { px += Math.sin(j * 0.35) * 0.7; py -= 1; for (let i = -1; i <= 1; i++) R.pset(Math.round(px) + i, py, T[i === -1 ? 3 : i === 0 ? (j % 5 === 0 ? 1 : 2) : 0]); }
  const copas = [[px - 9, py + 5, 7], [px + 6, py + 2, 8], [px - 2, py - 4, 7], [px + 12, py + 9, 5], [px - 13, py + 11, 4]];
  copas.forEach(([cx, cy], b) => R.linea(Math.round(px), Math.round(py + 6), Math.round(cx), Math.round(cy + 2), T[2]));
  for (const [cx, cy, r] of copas) for (let j = -r; j <= r; j++) for (let i = -r - 2; i <= r + 2; i++) {
    const d = (i / (r + 2)) ** 2 + (j / r) ** 2; if (d > 1 - h(cx + i, cy + j, k) * 0.4) continue; const X = Math.round(cx + i), Y = Math.round(cy + j);
    R.pset(X, Y, e_tono(V, 0.35 - j / r * 0.2 + (luzIzq ? -i : i) / r * 0.15 + (h(X, Y, k + 1) < 0.2 ? -0.2 : 0) + (d > 0.7 && j < 0 ? 0.25 : 0), X, Y)); }
}

// la roca grande de arenisca: lomo redondeado, cara del ocaso encendida, facetas, juntas de estrato, grieta, barniz y liquen
function e_roca(R, [x0, y0, x1, y1], P, sol, N, contra = false) {
  const B = R.buf, cx = (x0 + x1) / 2 + 14, rx = (x1 - x0) / 2 + 10, alto = y1 - y0;
  const top = new Int16Array(320).fill(999);
  for (let x = x0; x <= 319; x++) { const u = (x - cx) / rx; if (Math.abs(u) >= 1) continue; top[x] = Math.round(y1 - alto * Math.pow(1 - u * u, 0.45) * (0.88 + e_ruido(x / 30, 0, 78) * 0.24) + e_ruido(x / 7, 0, 80) * 4 + (x > 249 && x < 256 ? 5 : 0) + (x > 203 && x < 208 ? 3 : 0)); }
  for (let x = x0; x <= 319; x++) { if (top[x] > y1) continue;
    const nx = (x - cx) / rx, grieta = Math.abs(x - 252 - Math.round(e_ruido(0, x / 9, 81) * 3)) < 1, veta = h(x, 3, 82) < 0.12;
    for (let y = top[x]; y <= y1 + 1; y++) { const ny = (y - top[x]) / Math.max(1, y1 - top[x]);
      const fac = e_ruido(x / 13, y / 9, 89), fac2 = e_ruido((x + 3) / 13, (y - 3) / 9, 89);
      let l = 0.5 - nx * 0.35 * (sol < cx ? 1 : -1) - ny * 0.18 + (y === top[x] ? 0.35 : y === top[x] + 1 ? 0.15 : 0) + (fac - 0.5) * 0.3 + (fac2 - fac) * 1.2;   // facetas con su luz
      const capa = Math.sin((y * 0.55 + x * 0.12 + e_ruido(x / 26, y / 14, 83) * 5) * 0.8); if (capa > 0.97) l -= 0.16; else if (capa > 0.9) l += 0.06;   // juntas de estrato, finas
      if (veta) l -= 0.12 * (1 - ny);                                       // el barniz del desierto, en chorretones
      if (grieta && y > top[x] + 3) l = 0.05;                             // la grieta grande
      if (h(x, y, 84) < 0.03) l -= 0.2; if (h(x, y, 85) > 0.985) l += 0.2;
      if (y >= y1) l = 0.08;                                               // el pie en sombra
      if (contra) l = y <= top[x] + 1 ? 0.78 - (y - top[x]) * 0.2 : y === top[x] + 2 && h(x, 1, 79) < 0.5 ? 0.42 : l * 0.42 + 0.02;   // a contraluz: oscura, con el filo encendido
      B[y * 320 + x] = e_tono(P.roca, l, x, y);
      if (!N && !contra && h(x >> 1, y >> 1, 86) < 0.012 && ny < 0.5 && ny > 0.1) B[y * 320 + x] = h(x, y, 87) < 0.7 ? hex('#8a9068') : hex('#a8a478');   // liquen
    } }
  // una laja caída al pie y la sombra de la roca sobre la cresta
  for (let x = x0 - 6; x < x0 + 20; x++) e_tine(R, x, y1 + 2, P.sombra, 0.3);
  e_piedra(R, x0 + 6, y1 + 1, 3, P, 88, sol < x0);
}

// la vista 'sensores' general: el valle, el camino, las dos lomas con la cámara y el radar (sin el radar si o.uno)
function e_vistaSensores(R, P, N, G, uno) {
  const B = R.buf, HOR = G.horizonte, SOL = G.sol;
  // el camino del valle, de abajo al centro hasta el horizonte
  for (let y = HOR + 2; y < 180; y++) { const v = (y - HOR) / (180 - HOR), c = 168 + Math.sin(v * 4) * 10 - v * 4, w = 0.5 + v * 22;
    for (let x = Math.floor(c - w); x <= Math.ceil(c + w); x++) { if (x < 0 || x > 319) continue; const u = Math.abs(x - c) / w; let l = 0.68 + (h(x, y, 90) - 0.5) * 0.1; if (Math.abs(u - 0.5) < 0.12) l -= 0.2; B[y * 320 + x] = e_tono(P.suelo, l, x, y); } }
  for (let x = 0; x < 320; x++) { const y = HOR + 3; B[y * 320 + x] = e_tono(P.suelo, 0.1 + (x % 9 < 3 ? 0.4 : 0), x, y); B[(y - 1) * 320 + x] = e_tono(P.suelo, 0.2, x, y - 1); }
  for (let i = 0; i < 40; i++) { const y = Math.round(HOR + 6 + Math.pow(h(i, 1, 91), 0.8) * 60), x = Math.round(h(i, 2, 91) * 320); if (y > 148 && x > 100 && x < 216) continue; e_piedra(R, x, y, Math.round((y - HOR) / 30), P, 91 + i, SOL < x); }
  e_loma(R, -40, 20, 92, 140, 132, 153, P, SOL, 92);
  e_loma(R, 192, 226, 306, 360, 126, 150, P, SOL, 93);
  [[150, 140, 3], [204, 152, 4], [118, 160, 5], [12, 128, 3], [110, 146, 3], [314, 122, 3], [222, 128, 2], [96, 129, 2]].forEach(([x, y, s], i) => e_mata(R, x, y, s, P, 94 + i, SOL < x));
  // la cámara en su trípode, la mesa plegable con el portátil y el cable por el suelo
  const [tx, ty] = G.tripode;
  e_cable(R, tx + 2, ty - 6, tx + 6, ty, 1, P.metal[1]); e_cable(R, tx + 6, ty, G.mesa[0] - 4, ty, 0.5, P.metal[1]);
  e_tripode(R, tx, ty, 1, G.ojoCam, P);
  e_mesita(R, G.mesa[0], G.mesa[1], P);
  if (!uno) { e_radar(R, G.radar[0], G.radar[1], G.ojoRad, P); e_generador(R, G.generador[0], G.generador[1], P); e_cable(R, G.generador[0] - 6, G.generador[1], G.radar[0] + 12, G.radar[1] - 1, 1, P.metal[1]); }
  else [[262, 124, 3], [284, 125, 4], [244, 125, 2]].forEach(([x, y, s], i) => e_mata(R, x, y, s, P, 120 + i, SOL < x));
  if (G.balizas) e_campamento(R, P, N, G, uno);
}

// lo que el equipo ha dejado por el valle (sensores general): manchas de arena más clara y de matorral (el suelo no es
// liso), huellas de botas y de ruedas, el cable largo del generador que baja de la loma, las estacas de las BALIZAS a los
// dos lados del camino (su luz la enciende e_vida), sacos terreros junto al radar, la silla plegable y la nevera del
// operador, y dos FOCOS en su mástil (uno en cada loma) con el charco de luz que dejan en el suelo
function e_campamento(R, P, N, G, uno) {
  const B = R.buf, HOR = G.horizonte;
  for (let y = HOR + 4; y < 180; y++) for (let x = 0; x < 320; x++) { const v = (y - HOR) / (180 - HOR), n = e_ruido(x / (26 + v * 30), y / (5 + v * 8), 161), k = y * 320 + x;
    if (n > 0.66) B[k] = e_mez(B[k], P.suelo[7], 0.28 * Math.min(1, (n - 0.66) * 8));
    else if (n < 0.3 && h(x, y, 162) < 0.18) B[k] = e_mez(B[k], P.salvia[2], 0.6); }
  // las rodadas que salen del camino hacia la loma del radar, y las huellas de botas
  for (let i = 0; i < 90; i++) { const u = i / 90, x = Math.round(176 + u * 60), y = Math.round(160 - u * 32 + Math.sin(u * 5) * 2); for (const o of [0, 5]) { const yy = y + Math.round(o * (1 - u * 0.5)); if (yy < 180) B[yy * 320 + x] = e_tono(P.suelo, 0.12, x, yy); } }
  for (let k = 0; k < 12; k++) { const x = 96 + k * 5, y = 136 + k * 2 + (k & 1); B[y * 320 + x] = e_tono(P.suelo, 0.1, x, y); B[y * 320 + x + 1] = e_tono(P.suelo, 0.16, x + 1, y); }
  // el cable del generador, que baja la loma y cruza el valle hasta la caja de empalmes
  if (!uno) { e_cable(R, 296, 127, 272, 150, 2, P.metal[1]); e_cable(R, 272, 150, 232, 166, 1.5, P.metal[1]); R.rect(226, 163, 233, 168, P.metal[2]); R.rect(226, 163, 233, 163, P.metal[4]); R.pset(229, 165, P.metal[0]); e_tine(R, 234, 169, P.sombra, 0.5);
    for (let i = 0; i < 4; i++) { const x = 276 + i * 5; R.rect(x, 122, x + 4, 125, P.hierba[1]); R.linea(x, 122, x + 4, 122, P.hierba[2]); R.pset(x + 2, 124, P.hierba[0]); } }
  // la silla plegable y la nevera del operador, en la loma izquierda
  R.linea(26, 132, 30, 126, P.metal[3]); R.linea(30, 132, 26, 126, P.metal[2]); R.rect(25, 125, 31, 126, hex('#3a5a7a')); R.linea(30, 125, 31, 120, P.metal[3]); R.rect(29, 119, 31, 124, hex('#2e4a68'));
  R.rect(34, 127, 41, 132, hex('#b83a2a')); R.rect(34, 127, 41, 128, hex('#e8e0d8')); R.pset(37, 126, P.metal[4]);
  // las estacas de las balizas
  for (const [x, y] of G.balizas) { R.linea(x, y, x, y - 4, P.metal[2]); R.pset(x, y - 5, hex('#5a3a1a')); e_tine(R, x + 1, y + 1, P.sombra, 0.5); }
  // los focos: el mástil, la cabeza con su rejilla y el charco de luz en el suelo
  for (const [fx, fy, dir] of G.focos) {
    R.linea(fx, fy, fx, fy - 18, P.metal[2]); R.linea(fx - 3, fy, fx, fy - 8, P.metal[1]); R.linea(fx + 3, fy, fx, fy - 8, P.metal[1]);
    R.rect(fx - 2, fy - 22, fx + 2, fy - 18, P.metal[1]); R.pset(fx + dir * 2, fy - 20, hex('#fff4d0')); R.pset(fx + dir * 2, fy - 21, hex('#ffe8a8'));
    const cx = fx + dir * 54, cy = fy + 22, hx = fx + dir * 2, hy = fy - 20;
    // el haz tenue, tramado, de la cabeza del foco al suelo
    R.poligono([[hx, hy], [cx - 30, cy], [cx + 30, cy]], (x, y) => { const p = R.pget(x, y), f = (y - hy) / (cy - hy); return e_um(x, y) < 0.16 * (1 - f * 0.5) && h(x, y, 163) < 0.6 ? e_mez(p, hex('#c8c0a0'), 0.2) : p; });
    for (let j = -12; j <= 12; j++) for (let i = -48; i <= 48; i++) { const x = cx + i, y = cy + j, d = (i / 48) ** 2 + (j / 12) ** 2; if (x < 0 || x > 319 || y > 179 || y <= HOR || d >= 1) continue;
      if (e_um(x, y) < (1 - d) * 0.8) B[y * 320 + x] = e_mez(B[y * 320 + x], hex('#c8c0a0'), 0.18 + (1 - d) * 0.14); }
  }
}

// una loma de cima plana (x0 … x3 su pie, x1 … x2 la cima en y top; el pie delante en y pie), de tierra con piedras
function e_loma(R, x0, x1, x2, x3, top, pie, P, sol, k) {
  const B = R.buf;
  for (let x = Math.max(0, x0); x <= Math.min(319, x3); x++) {
    const d = x < x1 ? (x1 - x) / (x1 - x0) : x > x2 ? (x - x2) / (x3 - x2) : 0, yt = Math.round(top + (pie - top) * Math.pow(d, 1.5) + e_ruido(x / 5, 0, k) * 1.5), lf = x < x1 ? (sol < x ? 0.15 : -0.15) : x > x2 ? (sol < x ? -0.15 : 0.15) : 0;
    for (let y = yt; y <= pie; y++) { let l = 0.5 + lf + (y === yt ? 0.3 : y === yt + 1 ? 0.12 : 0) - (y - yt) / Math.max(4, pie - yt) * 0.15 + (e_ruido(x / 4, y / 2, k) - 0.5) * 0.22 + (h(x, y, k) - 0.5) * 0.1;
      if (h(x, y, k + 1) < 0.04) l += 0.25; if (y === pie) l -= 0.25;
      if (y > yt + 2 && (h(x >> 1, 5, k) < 0.14 || h((x + 1) >> 1, 5, k) < 0.08)) l -= 0.18 - (y - yt) * 0.004;   // los barrancos que bajan
      B[y * 320 + x] = e_tono(P.suelo, l, x, y); } }
}

// un trípode con la cámara que apunta al ojo (s = 1 lejos, 2 cerca)
function e_tripode(R, x, y, s, ojo, P) {
  const M = P.metal, alto = 12 * s, hy = y - alto;
  for (const [fx, c] of [[-6 * s, M[3]], [1 * s, M[2]], [6 * s, M[1]]]) { R.linea(x, hy, x + fx, y, c); if (s > 1) R.linea(x + 1, hy, x + fx + 1, y, M[1]); R.pset(x + fx, y, M[0]); e_tine(R, x + fx + 1, y + 1, P.sombra, 0.4); }
  R.linea(x, hy, x, hy + 4 * s, M[3]);
  // el cuerpo de la cámara, orientado hacia el ojo, con su objetivo y su parasol
  const cx = x, cy = hy - 3 * s, dx = ojo[0] - cx, dy = ojo[1] - cy, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  R.rect(cx - 5 * s, cy - 3 * s, cx + 3 * s, cy + 2 * s, M[1]); R.linea(cx - 5 * s, cy - 3 * s, cx + 3 * s, cy - 3 * s, M[3]); R.linea(cx - 5 * s, cy - 3 * s, cx - 5 * s, cy + 2 * s, M[2]);
  R.rect(cx - 3 * s, cy - 5 * s, cx, cy - 4 * s, M[1]); R.pset(cx - 3 * s, cy - 5 * s, M[3]);   // el asa
  for (let i = 0; i <= L; i++) { const px = cx + ux * i, py = cy + uy * i; for (let w = -1.6 * s; w <= 1.6 * s; w += 0.5) R.pset(Math.round(px - uy * w), Math.round(py + ux * w), w < -0.8 * s ? M[3] : w > 0.8 * s ? M[0] : M[2]); }
  for (let w = -2.2 * s; w <= 2.2 * s; w += 0.5) R.pset(Math.round(ojo[0] - uy * w), Math.round(ojo[1] + ux * w), M[4]);   // el parasol
  R.pset(ojo[0], ojo[1], hex('#5a8ac8'));
}

// la mesa plegable con el portátil (la pantalla la enciende la vida)
function e_mesita(R, x, y, P) {
  const M = P.metal; R.rect(x - 6, y - 8, x + 6, y - 7, P.metal[3]); R.linea(x - 6, y - 8, x + 6, y - 8, M[4]);
  R.linea(x - 5, y - 6, x - 3, y, M[2]); R.linea(x + 5, y - 6, x + 3, y, M[2]); R.linea(x - 3, y - 6, x - 5, y, M[1]); R.linea(x + 3, y - 6, x + 5, y, M[1]);
  R.rect(x - 4, y - 9, x + 3, y - 9, M[1]); R.rect(x - 4, y - 15, x + 2, y - 10, M[0]);
  for (let i = -8; i <= 8; i++) e_tine(R, x + i + 1, y + 1, P.sombra, 0.35);
}

// el radar en su remolque: la caja con rejillas, las ruedas, la lanza, el mástil y el plato que mira al ojo
function e_radar(R, x, y, ojo, P) {
  const M = P.metal;
  for (let i = -16; i <= 18; i++) e_tine(R, x + i + 2, y + 1, P.sombra, 0.45);
  R.rect(x - 13, y - 11, x + 14, y - 3, M[2]); R.linea(x - 13, y - 11, x + 14, y - 11, M[4]); R.linea(x - 13, y - 11, x - 13, y - 3, M[3]); R.linea(x + 14, y - 11, x + 14, y - 3, M[1]);
  for (let i = -10; i <= 10; i += 3) R.linea(x + i, y - 9, x + i, y - 5, M[1]);   // las rejillas
  R.linea(x - 13, y - 3, x - 20, y - 1, M[1]); R.pset(x - 20, y, M[2]);              // la lanza y su pata
  for (const wx of [x - 6, x + 7]) { R.disco(wx, y - 2, 2, hex('#0a0a0e')); R.pset(wx, y - 2, M[3]); }
  R.rect(x - 1, y - 18, x + 1, y - 11, M[1]); R.pset(x - 1, y - 18, M[3]);
  // el plato: un cuenco visto de lado que mira al ojo, con su brazo y la bocina en el foco
  const cx = ojo[0] + 4, cy = ojo[1] + 2, dx = ojo[0] - cx, dy = ojo[1] - cy, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
  for (let w = -8; w <= 8; w += 0.5) { const c = (w / 8) ** 2 * 3; for (let e = 0; e <= 1.5; e += 0.5) { const px = cx + ux * (c - e) - uy * w, py = cy + uy * (c - e) + ux * w; R.pset(Math.round(px), Math.round(py), e < 0.6 ? (w < 0 ? M[5] : M[4]) : M[2]); } }
  R.linea(cx, cy, x, y - 18, M[2]);
  R.linea(cx - uy * 7 + ux * 3, cy + ux * 7 + uy * 3, Math.round(cx + ux * 9), Math.round(cy + uy * 9), M[1]); R.linea(cx + uy * 7 + ux * 3, cy - ux * 7 + uy * 3, Math.round(cx + ux * 9), Math.round(cy + uy * 9), M[1]);
  R.pset(Math.round(cx + ux * 9), Math.round(cy + uy * 9), M[4]);
}

// el generador: una caja con rejilla y el tubo de escape (el humo lo pone la vida)
function e_generador(R, x, y, P) {
  const M = P.metal; for (let i = -7; i <= 9; i++) e_tine(R, x + i + 2, y + 1, P.sombra, 0.4);
  R.rect(x - 6, y - 7, x + 6, y - 1, hex(P === e_PD.noche ? '#3a3a2a' : '#8a7a3a')); R.linea(x - 6, y - 7, x + 6, y - 7, hex(P === e_PD.noche ? '#5a5a44' : '#c8b45a'));
  for (let i = -4; i <= 4; i += 2) R.linea(x + i, y - 5, x + i, y - 3, M[0]); R.linea(x + 5, y - 7, x + 5, y - 10, M[1]); R.rect(x - 6, y, x + 6, y, M[0]);
}

// la vista 'sensores' cerca: la cámara grande en la cresta, el valle detrás y, lejos a la derecha, el radar pequeño
function e_vistaCamara(R, P, N, G, uno) {
  const B = R.buf, HOR = G.horizonte, SOL = G.sol, CR = G.cresta;
  // la loma lejana del radar
  for (let x = 220; x < 320; x++) { const u = (x - 290) / 70; if (Math.abs(u) >= 1) continue; const top = Math.round(HOR + 9 - 14 * Math.pow(1 - u * u, 0.6));
    for (let y = top; y <= HOR + 12; y++) B[y * 320 + x] = e_tono(P.suelo, 0.55 - (y - top) * 0.02 + (y === top ? 0.22 : 0) + (h(x, y, 100) - 0.5) * 0.14, x, y); }
  if (!uno) { const [rx, ry] = G.radar; R.rect(rx - 4, ry - 2, rx + 4, ry, P.metal[2]); R.linea(rx - 4, ry - 2, rx + 4, ry - 2, P.metal[4]); R.pset(rx, ry - 3, P.metal[2]); R.linea(rx - 4, ry - 7, rx - 1, ry - 3, P.metal[4]); R.linea(rx - 3, ry - 7, rx, ry - 3, P.metal[3]); }
  // el camino del valle
  for (let x = 120; x < 320; x++) { const y = Math.round(HOR + 18 + (x - 120) * 0.08 + Math.sin(x * 0.05) * 2); if (y < 180) { B[y * 320 + x] = e_tono(P.suelo, 0.74, x, y); B[(y + 1) * 320 + x] = e_tono(P.suelo, 0.36, x, y + 1); } }
  // la cresta, que cae a la derecha
  for (let x = 0; x < 320; x++) { const top = Math.round(CR + Math.sin(x * 0.07) * 1.2 + e_ruido(x / 6, 0, 101) * 2 + (x > 200 ? Math.pow((x - 200) / 120, 1.6) * 22 : 0));
    for (let y = top; y < 180; y++) B[y * 320 + x] = y === top ? e_tono(P.suelo, 0.86, x, y) : e_arena(x, y, 92, P, 102); }
  for (let i = 0; i < 24; i++) { const x = Math.round(h(i, 1, 103) * 320), y = Math.round(CR + 5 + h(i, 2, 103) * 26), s = Math.round(1 + h(i, 3, 103) * 2); if ((x > 90 && x < 256 && y > 158) || (x > 30 && x < 100 && y > 150)) continue; e_piedra(R, x, y, s, P, 103 + i, SOL < x); }
  [[150, 154, 4], [12, 156, 5], [250, 168, 4], [190, 156, 3]].forEach(([x, y, s], i) => e_mata(R, x, y, s, P, 104 + i, SOL < x));
  // la maleta de la cámara, abierta, con el cable
  const [tx, ty] = G.tripode;
  R.rect(20, ty - 7, 36, ty, P.metal[1]); R.linea(20, ty - 7, 36, ty - 7, P.metal[3]); R.rect(22, ty - 6, 34, ty - 4, hex('#1a1a20')); R.rect(25, ty - 9, 30, ty - 8, P.metal[2]);
  for (let i = 18; i <= 40; i++) e_tine(R, i + 1, ty + 1, P.sombra, 0.4);
  e_cable(R, 36, ty - 3, tx - 8, ty - 30, 8, P.metal[0]);
  e_camaraGrande(R, tx, ty, G.ojoCam, P);
}

// la cámara grande de seguimiento en su trípode: patas con su luz, la cabeza con el mango, el cuerpo con rejilla y
// botones, el visor, el objetivo largo con su parasol (la pantallita y el piloto los pone la vida)
function e_camaraGrande(R, x, y, ojo, P) {
  const M = P.metal, hy = y - 24;
  for (const [fx, c] of [[-15, M[3]], [1, M[2]], [15, M[1]]]) { R.linea(x, hy, x + fx, y, c); R.linea(x + 1, hy, x + fx + 1, y, M[1]); R.rect(x + fx - 1, y, x + fx + 1, y, M[0]); e_tine(R, x + fx + 2, y + 1, P.sombra, 0.45); }
  R.rect(x - 1, hy, x + 1, hy + 8, M[2]); R.linea(x - 1, hy, x - 1, hy + 8, M[4]);
  R.rect(x - 4, hy - 2, x + 4, hy, M[1]); R.linea(x - 4, hy - 2, x + 4, hy - 2, M[3]);
  R.linea(x - 4, hy - 1, x - 22, hy + 4, M[1]); R.linea(x - 4, hy, x - 22, hy + 5, M[0]); R.rect(x - 25, hy + 3, x - 21, hy + 6, hex('#1a1a1e'));   // el mango
  // el cuerpo
  const bx0 = x - 12, bx1 = x + 12, by0 = hy - 15, by1 = hy - 3;
  for (let yy = by0; yy <= by1; yy++) for (let xx = bx0; xx <= bx1; xx++) { let l = 0.38 - (yy - by0) / (by1 - by0) * 0.15 + (xx === bx0 || yy === by0 ? 0.3 : 0) - (xx === bx1 || yy === by1 ? 0.2 : 0); if ((xx - bx0) % 3 === 0 && yy > by0 + 7 && yy < by1 - 1 && xx < x - 2) l -= 0.15; R.pset(xx, yy, e_tono(M, l, xx, yy)); }
  R.rect(x + 2, by0 + 3, x + 9, by0 + 8, hex('#0a0c10'));   // el marco de la pantallita
  for (const [i, c] of [[-9, '#c84040'], [-7, '#4a8a4a'], [-5, '#c8c8c8']]) R.pset(x + i, by0 + 3, hex(c));
  R.rect(bx0 - 5, by0 + 2, bx0, by0 + 6, M[1]); R.linea(bx0 - 5, by0 + 2, bx0, by0 + 2, M[3]); R.pset(bx0 - 5, by0 + 4, hex('#3a5a8a'));   // el visor
  R.rect(x - 6, by0 - 3, x + 4, by0 - 2, M[1]); R.linea(x - 6, by0 - 3, x + 4, by0 - 3, M[3]); R.rect(x - 6, by0 - 1, x - 5, by0, M[1]); R.rect(x + 3, by0 - 1, x + 4, by0, M[1]);   // el asa
  // el objetivo largo hacia el ojo
  const cx = bx1, cy = (by0 + by1) / 2, dx = ojo[0] - cx, dy = ojo[1] - cy, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  for (let i = 0; i <= L; i += 0.5) { const r = i > L - 4 ? 5 : 3.6, px = cx + ux * i, py = cy + uy * i;
    for (let w = -r; w <= r; w += 0.5) { const l = 0.45 - w / r * 0.3 + (Math.abs(i - L * 0.45) < 1 ? 0.25 : 0) + (Math.abs(i - L * 0.7) < 0.6 ? -0.2 : 0); R.pset(Math.round(px - uy * w), Math.round(py + ux * w), e_tono(M, l, Math.round(px), Math.round(py))); } }
  for (let w = -4; w <= 4; w += 0.5) R.pset(Math.round(ojo[0] - uy * w), Math.round(ojo[1] + ux * w), w < 0 ? hex('#7aa8e0') : hex('#2a4a7a'));
}

// las tres capas de nubes, solo sobre el cielo, fuera de la zona de Atom y de la barra del año: el lomo en sombra, el
// cuerpo y el vientre encendido por el sol puesto (de noche, el borde plateado)
function e_nubes(B, M, t, G, P, N) {
  const NU = P.nube;
  for (const [y0, y1, vel, k] of G.nubes) {
    const sx = [44, 22, 17][k], sy = [3, 7, 6][k], thr = (N ? [0.64, 0.58, 0.6][k] : [0.58, 0.52, 0.54][k]) - (G.densas ?? 0), luna = N && G.densas;
    // la densidad: bolas (ruido grueso) con grumos finos, en la banda de la capa y con grandes claros entre grupos
    const D = (u, y) => { const e = Math.sin(Math.PI * e_lim((y - y0) / (y1 - y0))), g = e_ruido(u / (sx * 3.2), k * 7, 60 + k);
      return (e_ruido(u / sx, y / sy, 40 + k) * 0.6 + e_ruido(u / (sx * 0.35), y / (sy * 0.45), 50 + k) * 0.4) * (0.35 + 0.65 * e) * (0.75 + g * 0.5); };
    for (let y = y0; y <= y1; y++) for (let x = 0; x < 320; x++) {
      const i = y * 320 + x; if (!M[i] || e_vedado(x, y)) continue;
      const u = x + t * vel + k * 97 + (k === 0 ? y * 9 : 0), d = D(u, y);   // los cirros, en vetas inclinadas
      if (d < thr + (e_um(x, y) - 0.5) * 0.05) continue;
      const db = D(u, y + 1.5), da = D(u, y - 1.5);
      if (k === 0) { B[i] = e_mez(B[i], db < thr ? NU[2] : NU[1], N ? 0.5 : 0.55); continue; }   // los cirros, tenues
      // de noche con luna (o.densas): tres tonos con el lomo plateado arriba, el cuerpo y la panza oscura
      if (luna) { B[i] = da < thr ? NU[k === 2 ? 4 : 3] : db < thr ? NU[0] : d > thr + 0.12 ? NU[2] : (e_um(x, y) < 0.5 ? NU[2] : NU[1]); continue; }
      B[i] = db < thr ? NU[k === 2 ? 4 : 3] : da < thr ? NU[0] : d > thr + 0.1 ? NU[k === 2 ? 2 : 1] : (e_um(x, y) < 0.5 ? NU[1] : NU[0]);
    }
  }
}

// las estrellas que titilan (al anochecer, pocas y arriba; de noche, muchas, alguna con su cruz)
function e_estrellas(B, M, t, G, P, N) {
  const ES = P.estrella, n = N ? 150 : 36, alto = G.horizonte * (N ? 0.95 : 0.5);
  for (let k = 0; k < n; k++) {
    const x = Math.floor(h(k, 1, 77) * 320), y = Math.floor(Math.pow(h(k, 2, 77), N ? 1.1 : 1.6) * alto); if (e_vedado(x, y)) continue;
    const i = y * 320 + x; if (!M[i] || (G.luna && Math.hypot(x - G.luna[0], y - G.luna[1]) < G.luna[2] + 3)) continue;
    const b = 0.5 + 0.5 * Math.sin(t * (1.3 + h(k, 3, 77) * 4) + k * 2.1), m = h(k, 4, 77);
    if (!N && b < 0.25) continue;
    B[i] = m > 0.9 ? ES[2] : b > 0.6 ? ES[1] : ES[0];
    if (N && m > 0.94 && b > 0.6) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const j = (y + dy) * 320 + x + dx; if (M[j]) B[j] = ES[0]; }
  }
}

// los pájaros que cruzan al anochecer (de noche, dos murciélagos que revolotean bajos)
function e_pajaros(R, t, G, P, N) {
  if (N) { for (let k = 0; k < (G.densas ? 4 : 2); k++) { const x = Math.round(((t * 9 + k * 140) % 360) - 20 + Math.sin(t * 3 + k) * 10), y = Math.round(G.horizonte - 18 - k * 8 + Math.sin(t * 5.3 + k * 2) * 5); if (e_vedado(x, y)) continue; const a = Math.floor(t * 12 + k) & 1;
    R.pset(x, y, P.pajaro); R.pset(x - 1, y - a, P.pajaro); R.pset(x + 1, y - a, P.pajaro); R.pset(x - 2, y - 1 + a, P.pajaro); R.pset(x + 2, y - 1 + a, P.pajaro); } return; }
  const ciclo = 26, u = (t % ciclo) / ciclo, x0 = -20 + u * 360, y0 = G.horizonte * 0.62 + Math.sin(u * 6) * 4;
  for (let k = 0; k < 5; k++) { const x = Math.round(x0 - k * 6 - (k & 1) * 3), y = Math.round(y0 + Math.abs(k - 2) * 3 + Math.sin(t * 2 + k) * 0.8); if (e_vedado(x, y)) continue; const a = Math.floor(t * 6 + k * 1.7) & 1;
    R.pset(x, y, P.pajaro); R.pset(x - 1, y - 1 + a, P.pajaro); R.pset(x + 1, y - 1 + a, P.pajaro); if (!a) { R.pset(x - 2, y - 1, P.pajaro); R.pset(x + 2, y - 1, P.pajaro); } }
}

// la vida de cada vista: coches lejanos, la luz de la torre, la antena e intermitente de la camioneta, la planta
// rodadora, los matojos, el segundo y el tercer equipo, la lagartija, el piloto, el portátil, el radar, el humo, la liebre
function e_vida(R, t, enc, cam, G, P, N, uno) {
  const parpa = (f, d = 0.5) => ((t * f) % 1) < d, M = P.metal;
  if (enc === 'colinas' && cam === 'general') {
    const C2 = G.carretera;
    for (let k = 0; k < 3; k++) { const dir = k & 1 ? -1 : 1, v = 14 + k * 5, x = Math.round(dir > 0 ? ((t * v + k * 130) % 420) - 50 : 370 - ((t * v + k * 130) % 420)); if (x < 0 || x > 280) continue;
      R.pset(x, C2, hex('#0c0c12')); R.pset(x + 1, C2, hex('#0c0c12')); R.pset(x + (dir > 0 ? 2 : -1), C2 + 1, dir > 0 ? hex('#fff6d8') : hex('#ff3a3a')); R.pset(x + (dir > 0 ? 2 : -1), C2, dir > 0 ? hex('#ffe6a0') : hex('#c82828'));
      if (dir > 0) for (let i = 3; i < 7; i++) e_tine(R, x + i, C2 + 1, hex('#ffe6a0'), 0.4 - i * 0.05); }
    if (parpa(0.5, 0.35)) { const [x, y] = G.torre; R.pset(x, y - 4, hex('#ff4a3a')); e_tine(R, x - 1, y - 4, hex('#ff4a3a'), 0.4); e_tine(R, x + 1, y - 4, hex('#ff4a3a'), 0.4); e_tine(R, x, y - 5, hex('#ff4a3a'), 0.4); }
    // la antena de la camioneta, que se mece, y el intermitente ámbar
    const ax = G.camioneta[0] + 8, ay = G.camioneta[1] - 1, sw = Math.sin(t * 2.3) * 1.5 + Math.sin(t * 5.1) * 0.5; R.linea(ax, ay, Math.round(ax + sw), ay - 10, M[3]); R.pset(Math.round(ax + sw), ay - 10, M[4]);
    if (parpa(0.8)) { const fx = G.camioneta[2], fy = G.camioneta[3] - 13; R.pset(fx, fy, hex('#ffb030')); R.pset(fx - 1, fy, hex('#ffd070')); e_tine(R, fx + 1, fy, hex('#ffb030'), 0.5); R.pset(G.camioneta[0], fy - 3, hex('#ff8a20')); }
    // la planta rodadora que cruza hacia la izquierda con el viento, botando y girando
    const ur = (t % 15) / 15, rx = 330 - ur * 240, ry = 141 - Math.abs(Math.sin(t * 4.2)) * 3;
    if (ur < 0.95) { e_tine(R, rx, 143, P.sombra, 0.35); e_tine(R, rx + 1, 143, P.sombra, 0.35);
      for (let a = 0; a < 18; a++) { const an = a / 18 * Math.PI * 2 + t * 5, r = 2.6 + h(a, 1, 140) * 1.2; R.pset(Math.round(rx + Math.cos(an) * r), Math.round(ry + Math.sin(an) * r), P.hierba[a & 1 ? 1 : 2]); }
      R.linea(Math.round(rx - Math.cos(t * 5) * 2), Math.round(ry - Math.sin(t * 5) * 2), Math.round(rx + Math.cos(t * 5) * 2), Math.round(ry + Math.sin(t * 5) * 2), P.hierba[1]); }
    [[150, 120, 3], [226, 136, 4], [120, 146, 3], [8, 132, 4], [196, 126, 3], [276, 150, 4]].forEach(([x, y, s], k) => e_matojo(R, t, x, y, s, P, k));
  } else if (enc === 'colinas') {
    // el segundo equipo en su loma: los faros encendidos, dos figuras pequeñas (una levanta el brazo) y la linterna del tercero
    const [ex, ey] = G.equipos[0];
    for (let i = 1; i < 14; i++) for (let j = -Math.floor(i / 4); j <= Math.floor(i / 4); j++) if (e_um(ex + 4 + i, ey - 3 + j) < 0.5 - i * 0.03) R.pset(ex + 4 + i, ey - 3 + j, hex('#ffe8b0'));
    R.pset(ex + 4, ey - 3, hex('#fff6dc'));
    for (const [fx, k] of [[ex + 8, 0], [ex + 12, 1]]) { const fy = ey - 1 + (fx > ex + 10 ? 1 : 0); R.linea(fx, fy, fx, fy - 4, P.coche[1]); R.pset(fx, fy - 5, hex('#c89878')); if (k === 1 && (t % 4) < 2.2) R.linea(fx + 1, fy - 4, fx + 2, fy - 6, P.coche[1]); }
    const [lx, ly] = G.equipos[1]; if (parpa(0.35, 0.6)) { R.pset(lx, ly, hex('#fff2c0')); e_tine(R, lx - 1, ly, hex('#fff2c0'), 0.4); e_tine(R, lx + 1, ly, hex('#fff2c0'), 0.4); R.linea(lx, ly - 1, lx, ly - 3, P.coche[1]); }
    // la lagartija sobre la roca, que hace flexiones y gira la cabeza
    const [zx, zy] = G.lagartija, up = (t % 2.6) < 1.2 ? (Math.floor(t * 4) & 1) : 0;
    R.linea(zx - 4, zy + 1, zx - 8, zy + 3, P.tronco[1]); R.rect(zx - 4, zy - up, zx + 1, zy + 1 - up, P.tronco[2]); R.pset(zx + 2, zy - up, P.tronco[3]); R.pset(zx + 2, zy - up - ((t % 5) < 1 ? 1 : 0), P.tronco[2]);
    R.pset(zx - 3, zy + 2, P.tronco[1]); R.pset(zx, zy + 2, P.tronco[1]); R.pset(zx + 1, zy - up, hex('#e8d8a0'));
    [[100, 156, 3], [232, 162, 4], [40, 158, 4], [276, 164, 3], [200, 157, 3]].forEach(([x, y, s], k) => e_matojo(R, t, x, y, s, P, k + 6));
    // los pájaros posados en el cable: se atusan, cambian de pata y, cada tanto, uno sale volando y vuelve a posarse
    const [c0x, c0y, c1x, c1y, cb] = G.cable[1], cab = (x) => { const u = (x - c0x) / (c1x - c0x); return c0y + (c1y - c0y) * u + cb * 4 * u * (1 - u); };
    G.posados.forEach(([x0, f], k) => { const x = Math.round(c0x + (c1x - c0x) * f), y = Math.round(cab(x)) - 1, ciclo = (t + k * 2.7) % 9, vuela = ciclo > 6.4 && ciclo < 8.2;
      if (vuela) { const v = (ciclo - 6.4) / 1.8, a = Math.sin(v * Math.PI), bx = Math.round(x + Math.sin(v * 6.28) * 10), by = Math.round(y - a * 14), al = Math.floor(t * 10 + k) & 1; if (e_vedado(bx, by)) return;
        R.pset(bx, by, P.pajaro); R.pset(bx - 1, by - al, P.pajaro); R.pset(bx + 1, by - al, P.pajaro); R.pset(bx - 2, by - 1 + al, P.pajaro); R.pset(bx + 2, by - 1 + al, P.pajaro); return; }
      const mira = Math.floor(t * 0.7 + k * 1.3) & 1;
      R.rect(x - 1, y - 2, x + 1, y, P.pajaro); R.pset(x + (mira ? 1 : -1), y - 3, P.pajaro); R.pset(x + (mira ? 2 : -2), y - 3, hex('#6a4a3a')); R.pset(x + (mira ? -2 : 2), y - 1, P.pajaro); R.pset(x, y - 2, hex('#4a3040')); });
  } else if (cam === 'general') {
    // el piloto de grabación, el portátil que cambia de imagen y el radar con su barra que gira y su humo
    const [tx, ty] = G.tripode; if (parpa(1)) R.pset(tx - 4, ty - 17, hex('#ff3030'));
    const [mx, my] = G.mesa; for (let yy = my - 14; yy <= my - 11; yy++) for (let xx = mx - 3; xx <= mx + 1; xx++) R.pset(xx, yy, (xx + yy + Math.floor(t * 3)) % 4 === 0 ? hex('#9ae8ff') : hex('#2a6a8a'));
    R.pset(mx - 1 + Math.round(Math.sin(t * 2) * 1), my - 13, hex('#ffb050'));
    if (!uno) { const [rx, ry] = G.ojoRad, a = t * 3, s = Math.cos(a); R.linea(Math.round(rx + 3 - s * 4), ry - 8, Math.round(rx + 3 + s * 4), ry - 8, M[s > 0 ? 4 : 2]); R.pset(rx + 3, ry - 7, M[2]);
      if (parpa(0.7, 0.3)) R.pset(G.radar[0] + 12, G.radar[1] - 9, hex('#40ff70'));
      const [gx, gy] = G.generador; for (let k = 0; k < 5; k++) { const u = ((t * 0.6 + k / 5) % 1), x = gx + 5 - u * 9 + Math.sin(u * 6 + k) * 1.5, y = gy - 11 - u * 18, r = 0.6 + u * 2.2;
        for (let j = -2; j <= 2; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j <= r * r && !e_vedado(x + i, y + j)) e_tine(R, x + i, y + j, P.nube[2], 0.3 * (1 - u)); } }
    // las balizas que parpadean en cadena camino arriba (ámbar), y las polillas en los focos
    if (G.balizas) { G.balizas.forEach(([x, y], k) => { const on = ((t * 1.2 - (k >> 1) * 0.18) % 1 + 1) % 1 < 0.3; R.pset(x, y - 5, on ? hex('#ffb030') : hex('#5a3a1a')); if (on) { e_tine(R, x - 1, y - 5, hex('#ffb030'), 0.45); e_tine(R, x + 1, y - 5, hex('#ffb030'), 0.45); e_tine(R, x, y - 6, hex('#ffb030'), 0.45); e_tine(R, x, y - 4, hex('#ffb030'), 0.3); } });
      for (const [fx, fy, dir] of G.focos) for (let k = 0; k < 3; k++) { const a = t * (2.4 + k) + k * 2, x = Math.round(fx + dir * 4 + Math.cos(a) * (3 + k)), y = Math.round(fy - 21 + Math.sin(a * 1.3) * 3); if (!e_vedado(x, y)) R.pset(x, y, hex('#e8e0c8')); } }
    // la liebre que cruza el valle a saltos
    const ul = (t % 11) / 11; if (ul < 0.5) { const x = Math.round(214 - ul * 2 * 100), salto = Math.abs(Math.sin(ul * 2 * Math.PI * 6)), y = Math.round(146 - salto * 4);
      e_tine(R, x, 147, P.sombra, 0.4); e_tine(R, x + 2, 147, P.sombra, 0.4); R.rect(x, y - 2, x + 3, y, P.roca[4]); R.pset(x - 1, y - 3, P.roca[4]); R.pset(x - 1, y - 4, P.roca[5]); R.pset(x - 1, y - 5, P.roca[5]); R.pset(x + 4, y - 1, hex('#e8e0d0')); R.pset(x, y - 2, P.roca[6]); R.pset(x - 1, y - 2, P.roca[3]); }
    [[136, 150, 4], [190, 136, 3], [40, 134, 3], [256, 128, 3], [100, 172, 4]].forEach(([x, y, s], k) => e_matojo(R, t, x, y, s, P, k + 12));
  } else {
    // la pantallita de la cámara grande, que muestra la luz en su retícula, y el piloto de grabación
    const [tx, ty] = G.tripode, sx0 = tx + 3, sy0 = ty - 24 - 15 + 4;
    for (let yy = sy0; yy <= sy0 + 3; yy++) for (let xx = sx0; xx <= sx0 + 5; xx++) R.pset(xx, yy, ((xx + yy) & 1) ? hex('#1a2440') : hex('#22305a'));
    R.pset(sx0 + 3, sy0 + 1 + (Math.floor(t * 2) & 1 ? 0 : 1), hex('#ffb050')); R.pset(sx0 + 2, sy0 + 2, hex('#8aa0c8'));
    if (parpa(1)) { R.pset(tx - 9, ty - 39, hex('#ff3030')); e_tine(R, tx - 9, ty - 40, hex('#ff3030'), 0.4); }
    if (!uno && parpa(0.7, 0.3)) R.pset(G.radar[0] + 4, G.radar[1] - 2, hex('#40ff70'));
    [[120, 168, 4], [236, 162, 3], [180, 158, 3], [44, 156, 3]].forEach(([x, y, s], k) => e_matojo(R, t, x, y, s, P, k + 18));
  }
}

// la luz naranja: el halo tramado que respira, el núcleo con su brillo y cuatro destellos que titilan
function e_luz(R, x, y, t, a) {
  const B = R.buf, rh = (9 + Math.sin(t * 1.7) * 1.2) * (0.4 + a * 0.6), rr = Math.ceil(rh * 1.8);
  for (let j = -rr; j <= rr; j++) for (let i = -rr; i <= rr; i++) { const xx = x + i, yy = y + j; if (xx < 0 || xx > 319 || yy < 0 || yy > 179 || e_vedado(xx, yy)) continue;
    const d = Math.hypot(i, j * 1.05) / (rh * 1.8); if (d >= 1) continue; const w = Math.pow(1 - d, 1.8) * 0.9 * a;
    if (e_um(xx, yy) < w * 1.6) B[yy * 320 + xx] = e_mez(B[yy * 320 + xx], d < 0.35 ? C.orbeL : C.orbe, Math.min(0.85, w + 0.15)); }
  const r = Math.max(1, Math.round((2.4 + Math.sin(t * 3.1) * 0.4) * a));
  R.disco(x, y, r + 1, C.orbe); R.disco(x, y, r, C.orbeL); R.pset(x, y, hex('#fffaf0')); R.pset(x - 1, y - 1, hex('#fffaf0'));
  const L = Math.round((3 + Math.sin(t * 5.3) * 1.5) * a);
  for (let s = r + 2; s <= r + 1 + L; s++) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const xx = x + dx * s, yy = y + dy * s; if (!e_vedado(xx, yy)) e_tine(R, xx, yy, C.orbeL, 0.7 - (s - r) * 0.12); }
}

// las luces rojas que suelta: cada una sale de la luz con un destello y se aleja por su lado con un vaivén y su estela
function e_rojas(R, x0, y0, t, p, tanda) {
  const n = 3 + (tanda % 2), sectores = [[-28, 8], [150, 196], [28, 58], [110, 142]];
  for (let i = 0; i < n; i++) {
    const [a0, a1] = sectores[(i + tanda) % 4], ang = (a0 + (a1 - a0) * h(i, tanda, 31)) * Math.PI / 180, dist = 52 + h(i, tanda, 32) * 24, ret = i * 0.08;
    const pos = (q) => { const u = e_lim((q - ret) / (1 - ret)), e = 1 - Math.pow(1 - u, 2.2), d = e * dist, wob = Math.sin(u * 8 + i * 2 + tanda) * 3 * u; return [x0 + Math.cos(ang) * d - Math.sin(ang) * wob, y0 + Math.sin(ang) * d + Math.cos(ang) * wob, u]; };
    const [px, py, u] = pos(p); if (u <= 0) continue;
    const alfa = u > 0.82 ? (1 - u) / 0.18 : 1, X = Math.round(px), Y = Math.round(py); if (e_vedado(X, Y)) continue;
    for (let s = 1; s <= 4; s++) { const [qx, qy] = pos(p - s * 0.025); const QX = Math.round(qx), QY = Math.round(qy); if (!e_vedado(QX, QY)) e_tine(R, QX, QY, C.rojaLuz, (0.5 - s * 0.1) * alfa); }
    for (let j = -5; j <= 5; j++) for (let k = -5; k <= 5; k++) { const d = Math.hypot(j, k) / 5.5; if (d < 1 && !e_vedado(X + k, Y + j)) e_tine(R, X + k, Y + j, C.rojaLuz, Math.pow(1 - d, 1.5) * 0.6 * alfa); }
    if (alfa > 0.3) { const pul = Math.sin(t * 7 + i * 2) > 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) R.pset(X + dx, Y + dy, C.rojaLuz); if (pul) { R.pset(X + 1, Y + 1, C.orbeS); R.pset(X - 1, Y - 1, C.orbeS); } R.pset(X, Y, C.rojaLuzL); }
    if (u < 0.12) e_tine(R, x0, y0, hex('#ffffff'), 0.8);   // el destello al soltarla
  }
}

// las líneas de mira: de cada sensor hacia la luz, con guiones que avanzan y la punta brillante; con o.uno, la de la
// cámara pasa por la luz y sigue hasta el borde del cielo
function e_lineas(R, t, G, p, uno, cam) {
  const [lx, ly] = G.luz, f = e_lim(p / 0.85);
  const rayo = (ax, ay, bx, by, f2, c, cD) => {
    const L = Math.hypot(bx - ax, by - ay), n = Math.floor(L * f2);
    let ux = ax, uy = ay;
    for (let s = 0; s <= n; s++) { const x = Math.round(ax + (bx - ax) * s / L), y = Math.round(ay + (by - ay) * s / L); if (e_vedado(x, y) || x < 0 || x > 319) break;
      R.pset(x, y, (((s - t * 16) % 7) + 7) % 7 < 4 ? c : cD); ux = x; uy = y; }
    if (f2 < 1) { R.pset(ux, uy, hex('#ffffff')); e_tine(R, ux + 1, uy, c, 0.5); e_tine(R, ux - 1, uy, c, 0.5); e_tine(R, ux, uy + 1, c, 0.5); e_tine(R, ux, uy - 1, c, 0.5); }
  };
  const [cx, cy] = G.ojoCam;
  if (uno) { // la línea sigue: la prolongo hasta salir del cielo (o hasta la zona de Atom)
    const dx = lx - cx, dy = ly - cy, k = Math.min((0 - cy) / dy, dx > 0 ? (319 - cx) / dx : 99);
    rayo(cx, cy, cx + dx * k, cy + dy * k, e_lim(p), hex('#ffe07a'), hex('#a88a3a'));
  } else rayo(cx, cy, lx, ly, f, hex('#ffe07a'), hex('#a88a3a'));
  if (!uno) { const [rx, ry] = G.ojoRad; rayo(rx, ry, lx, ly, f, hex('#7af0e0'), hex('#3a8a88')); }
}

// donde se cruzan: un punto blanco con su cruz y una onda que se abre (k 0–1)
function e_cruce(R, t, x, y, k) {
  if (k <= 0) return;
  const r = 2 + k * 7; for (let a = 0; a < 40; a++) { const an = a / 40 * Math.PI * 2, xx = Math.round(x + Math.cos(an) * r), yy = Math.round(y + Math.sin(an) * r); if (!e_vedado(xx, yy) && e_um(xx, yy) < 1 - k * 0.6) R.pset(xx, yy, hex('#ffffff')); }
  R.disco(x, y, 2, hex('#ffffff')); for (let s = 3; s <= 5; s++) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) e_tine(R, x + dx * s, y + dy * s, hex('#ffffff'), 0.9 - (s - 3) * 0.3);
  if (Math.floor(t * 4) & 1) R.pset(x, y, C.orbeL);
}

const FC = pal({
  cielo0: '#070a1c', cielo1: '#0c1230', cielo2: '#141c44', cielo3: '#1e2856', cielo4: '#2c3264', cielo5: '#4a3e6c',
  estrella: '#7a88c0', estrellaL: '#f0f4ff', luna: '#f6f2de', lunaS: '#cfc8b0', lunaM: '#e2dcc4', lunaH: '#34407a',
  nube0: '#181e44', nube1: '#262e5c', nube2: '#46528a',
  roca: '#323a66', rocaS: '#232a50', nieve: '#c8d4f0', nieveS: '#7684b4', nieveM: '#9eaad4', loma: '#151b38', lomaS: '#10142c', pino: '#0a0e22',
  acera: '#464a60', aceraL: '#545870', aceraS: '#363a50', junta: '#2a2e40', bordillo: '#7a7e94', bordilloS: '#22242e',
  asfalto: '#23252f', asfaltoL: '#2e303c', asfaltoS: '#191a22', brea: '#121319', lineaAm: '#a88a34',
  calido: '#ffd890', calidoL: '#fff6d0', calidoS: '#e0a050', halo: '#c88a4a', interior: '#c88a48',
  hojaR: '#b8482a', hojaN: '#d8822a', hojaA: '#e0b83a', hojaM: '#6a3e26',
  hierro: '#15171e', hierroL: '#3c404e', vidrioN: '#121a34', vidrioL: '#34407a', marco: '#8a8270', marcoS: '#5a5448', piedra: '#9a8e7a', piedraS: '#6a6052',
});

const f_K = hex('#1c1222');

const f_BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

// umbral de Bayer 4×4 (0–1) para tramar degradados y mezclas
const f_um = (x, y) => (f_BAY[(y & 3) * 4 + (x & 3)] + 0.5) / 16;

// mezcla dos colores: a = 0 deja c, a = 1 da d
function f_mez(c, d, a) {
  const r = c & 255, g = (c >> 8) & 255, b = (c >> 16) & 255;
  return (0xff000000 | (Math.round(b + (((d >> 16) & 255) - b) * a) << 16) | (Math.round(g + (((d >> 8) & 255) - g) * a) << 8) | Math.round(r + ((d & 255) - r) * a)) >>> 0;
}

// mezcla tramada en un punto (respeta R.recorte)
const f_tramaP = (R, x, y, c, a) => { if (a > 0 && f_um(x, y) < a) R.pset(x, y, c); };

// un resplandor elíptico tramado: mezcla hacia c con fuerza a en el centro, que se apaga hacia el borde
function f_resplandor(R, cx, cy, rx, ry, c, a) {
  for (let y = Math.max(0, Math.round(cy - ry)); y <= Math.min(179, Math.round(cy + ry)); y++) for (let x = Math.max(0, Math.round(cx - rx)); x <= Math.min(319, Math.round(cx + rx)); x++) {
    const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2; if (d >= 1) continue; const f = (1 - d) ** 1.5 * a, q = Math.floor(f * 5 + f_um(x, y)) / 5; if (q > 0) R.pset(x, y, f_mez(R.pget(x, y), c, q)); }
}

// rectángulo redondeado relleno (respeta R.recorte)
function f_redondo(R, x0, y0, x1, y1, r, c) {
  for (let y = y0; y <= y1; y++) { const dy = y < y0 + r ? y0 + r - y : y > y1 - r ? y - (y1 - r) : 0, ins = dy ? r - Math.round(Math.sqrt(Math.max(0, r * r - dy * dy))) : 0; for (let x = x0 + ins; x <= x1 - ins; x++) R.pset(x, y, c); }
}

// pictograma de filas de '#'
function f_pictoF(R, x, y, filas, c) { for (let j = 0; j < filas.length; j++) for (let i = 0; i < filas[j].length; i++) if (filas[j][i] === '#') R.pset(x + i, y + j, c); }

// los destellos del puente de luces: [rojo, azul] entre 0 y 1 (dos golpes rojos y dos azules por ciclo, con un resto)
function f_destellos(t) {
  const p = t % 1.1, en = (a, b) => (p >= a && p < b ? 1 : 0);
  return [0.14 + 0.86 * Math.max(en(0, 0.1), en(0.18, 0.28)), 0.14 + 0.86 * Math.max(en(0.55, 0.65), en(0.73, 0.83))];
}

// la capa fija de la calle (se pinta una vez): el cielo con la luna, las montañas, las fachadas, la bocacalle, la acera,
// la calzada y el mobiliario; además la máscara del cielo (m: 1 donde se ve cielo) y el peso del tinte de las luces (p)
let f_calleCache = null;

function f_fijoCalle(R) {
  if (f_calleCache) return f_calleCache;
  const b = R.nuevo(), prev = R.usar(b);
  const cieloB = f_calleCielo(R);
  f_calleMontes(R);
  f_calleBocacalle(R);
  const ED = [
    { x0: -2, x1: 62, top: 52, br: ['#82403a', '#64302c', '#4a2220'], mort: '#30242a', corn: ['#c8bea4', '#8a846c', '#4a4636'], rotulo: '#1e3a2e', tipo: 'cafe', vent: [[6, 'osc'], [25, 'tv'], [44, 'luz']], wy: [62, 81], puerta: [4, 13] },
    { x0: 62, x1: 128, top: 46, br: ['#a07448', '#80583a', '#5e402a'], mort: '#3a2e2a', corn: ['#d0c8b0', '#948c74', '#504a3a'], rotulo: '#1e2a4a', tipo: 'montana', vent: [[67, 'luz'], [82, 'sombra'], [98, 'osc'], [113, 'luz']], wy: [60, 80], puerta: [90, 99], parapeto: [83, 107] },
    { x0: 128, x1: 186, top: 62, br: ['#6e4034', '#543026', '#3c221c'], mort: '#2a2026', corn: ['#b8b4a8', '#7a766c', '#3e3c36'], rotulo: '#4a1e24', tipo: 'barberia', vent: [[134, 'osc'], [152, 'osc'], [170, 'tenue']], wy: [70, 84], puerta: [131, 140] },
    { x0: 236, x1: 322, top: 50, br: ['#8e4632', '#6e3426', '#50261c'], mort: '#32242a', corn: ['#c4c0b0', '#86826e', '#46443a'], rotulo: '#2a2a30', tipo: 'libros', vent: [[242, 'luz'], [260, 'miron'], [278, 'osc'], [296, 'luz']], wy: [60, 80], puerta: [274, 283] },
  ];
  ED.forEach((e, k) => f_edificioCalle(R, e, k));
  f_calleSuelo(R);
  f_calleMobiliario(R);
  R.usar(prev);
  // la máscara del cielo y el peso del tinte del puente de luces (fuente en x 76, y 123)
  // Sin bordes rectos: cada color cae en radial y suave desde SU lámpara del puente (la roja en x 66, la azul en x 86,
  // y 121), y todo lo que lo atenúa (la bocacalle del fondo, el suelo, la chapa del propio coche) entra con rampas, no
  // con rectángulos. pr y pb: el peso de cada color (0–1); p, el de los dos juntos (por compatibilidad).
  const m = new Uint8Array(57600), p = new Float32Array(57600), pr = new Float32Array(57600), pb = new Float32Array(57600);
  const rampa = (v, a, b) => { const u = Math.max(0, Math.min(1, (v - a) / (b - a))); return u * u * (3 - 2 * u); };
  for (let i = 0; i < 57600; i++) m[i] = b[i] === cieloB[i] ? 1 : 0;
  for (let y = 40; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x; if (m[i]) continue;
    const cae = (lx) => { const d = Math.hypot(x - lx, (y - 121) * 1.3); return Math.max(0, 1 - d / 150) ** 2.2; };
    const lejos = 1 - 0.65 * rampa(x, 180, 196) * (1 - rampa(x, 228, 244)) * (1 - rampa(y, 126, 140));
    const suelo = 1 - 0.5 * rampa(y, 142, 156), coche = 1 - 0.7 * rampa(x, 34, 46) * (1 - rampa(x, 106, 118)) * rampa(y, 114, 124) * (1 - rampa(y, 150, 156));
    const k = lejos * suelo * coche; pr[i] = cae(66) * k; pb[i] = cae(86) * k; p[i] = Math.max(pr[i], pb[i]); }
  f_calleCache = { b, m, p, pr, pb };
  return f_calleCache;
}

// el cielo en degradado tramado y la luna con su halo; devuelve una copia (para la máscara del cielo)
function f_calleCielo(R) {
  const B = R.buf, P = [[0, FC.cielo0], [24, FC.cielo1], [48, FC.cielo2], [70, FC.cielo3], [90, FC.cielo4], [112, FC.cielo5]];
  for (let y = 0; y < 180; y++) { let i = 0; while (i < P.length - 2 && y >= P[i + 1][0]) i++; const [ya, ca] = P[i], [yb, cb] = P[i + 1], p = Math.min(1, Math.max(0, (y - ya) / (yb - ya)));
    for (let x = 0; x < 320; x++) B[y * 320 + x] = f_um(x, y) < p ? cb : (h(x, y, 501) < 0.012 ? FC.cielo2 : ca); }
  const [mx, my, mr] = [126, 30, 6];
  for (let y = my - 18; y <= my + 18; y++) for (let x = mx - 18; x <= mx + 18; x++) { const d = Math.hypot(x - mx, y - my); if (d > mr && d < 18 && f_um(x, y) < ((18 - d) / 12) ** 1.7 * 0.85) B[y * 320 + x] = f_mez(B[y * 320 + x], FC.lunaH, 0.7); }
  for (let y = my - mr; y <= my + mr; y++) for (let x = mx - mr; x <= mx + mr; x++) { const d = Math.hypot(x - mx, y - my); if (d > mr + 0.3) continue;
    let c = FC.luna; if (h(x >> 1, y >> 1, 502) < 0.3 || Math.hypot(x - mx + 2, y - my - 1) < 1.6) c = FC.lunaM; if (d > mr - 1 && x > mx) c = FC.lunaS; if (Math.hypot(x - mx - 2, y - my + 2) < 1.2) c = FC.lunaS; B[y * 320 + x] = c; }
  return B.slice();
}

// las Rocosas con nieve (la cara que mira a la luna, clara; la otra, en sombra; los barrancos) y las lomas con pinos
function f_calleMontes(R) {
  const B = R.buf, PICOS = [[34, 20, 44], [92, 15, 34], [160, 27, 52], [214, 21, 40], [262, 25, 44], [316, 16, 32]], cr = new Int16Array(322);
  for (let x = -1; x <= 320; x++) { let a = 0; for (const [px, ph, pw] of PICOS) a = Math.max(a, ph * Math.max(0, 1 - Math.abs(x - px) / pw)); cr[x + 1] = Math.round(78 - a - 2 * Math.sin(x * 0.21) - 1.2 * Math.sin(x * 0.53)); }
  for (let x = 0; x < 320; x++) { const yc = cr[x + 1], luz = cr[x + 2] <= cr[x], prof = 3 + (78 - yc) * 0.42 + h(x >> 2, 1, 503) * 3;
    for (let y = yc; y < 104; y++) { const dy = y - yc; let c;
      if (dy < prof) { c = luz ? FC.nieve : FC.nieveS; if (dy > prof - 2 && f_um(x, y) < 0.5) c = FC.nieveM; if (h(x >> 1, (y >> 2), 504) < 0.16 && dy > 2) c = luz ? FC.nieveM : FC.rocaS; }
      else { c = luz ? FC.roca : FC.rocaS; if (h(x, y >> 1, 505) < 0.1) c = FC.nieveS; }
      if (y > 90 && f_um(x, y) < (y - 90) / 14) c = FC.cielo4; B[y * 320 + x] = c; } }
  const c2 = new Int16Array(320);
  for (let x = 0; x < 320; x++) { c2[x] = Math.round(92 - 7 * (0.5 + 0.4 * Math.sin(x * 0.035 + 0.7) + 0.3 * Math.sin(x * 0.091 + 2.1))); for (let y = c2[x]; y < 120; y++) B[y * 320 + x] = y === c2[x] ? FC.lomaS : (h(x, y, 506) < 0.06 ? FC.lomaS : FC.loma); }
  for (let k = 0; k < 90; k++) { const x = Math.round(h(k, 1, 507) * 319), y = c2[x] + 1 + Math.round(h(k, 2, 507) ** 1.4 * 22), a = 2 + Math.round(h(k, 3, 507) * 3); for (let j = 0; j < a; j++) R.rect(x - (j >> 1), y - a + j + 1, x + (j >> 1), y - a + j + 1, FC.pino); }
  for (let k = 0; k < 7; k++) { const x = Math.round(20 + h(k, 4, 507) * 280), y = c2[x] + 4 + Math.round(h(k, 5, 507) * 10); R.pset(x, y, FC.calidoS); if (k % 3 === 0) R.pset(x + 1, y, FC.halo); }
}

// una fachada de ladrillo de dos plantas con su cornisa, las ventanas de arriba, el rótulo sin letras y la tienda
function f_edificioCalle(R, e, k) {
  const { rect, pset, linea } = R, B = R.buf, [br, brC, brS] = e.br.map(hex), mort = hex(e.mort), [cL, cM, cS] = e.corn.map(hex), xa = Math.max(0, e.x0), xb = Math.min(319, e.x1), top = e.top;
  // el ladrillo: hiladas de 2 px con su llaga, cada pieza con su tono y su luz arriba a la izquierda; oscurece hacia arriba
  for (let y = top; y < 132; y++) { const fila = Math.floor((y - top) / 3), r = (y - top) % 3; for (let x = xa; x <= xb; x++) {
    let c; if (r === 2) c = mort; else { const xx = x - e.x0 + (fila % 2) * 3, bx = Math.floor(xx / 6), bxr = xx % 6; if (bxr === 5) c = mort; else { const q = h(bx, fila, 510 + k); c = q < 0.14 ? brC : q > 0.84 ? brS : br; if (r === 0 && bxr === 0) c = f_mez(c, hex('#c8a088'), 0.25); } }
    if (y < top + 14 && f_um(x, y) < (top + 14 - y) / 22) c = f_mez(c, f_K, 0.35);
    B[y * 320 + x] = c; } }
  // las pilastras de las esquinas, de ladrillo saliente con su filo de luz y su sombra
  for (const px of [e.x0, e.x1 - 3]) for (let y = top + 5; y < 88; y++) for (let x = px; x <= px + 3; x++) if (x >= 0 && x < 320) B[y * 320 + x] = x === px ? f_mez(B[y * 320 + x], hex('#d8b8a0'), 0.25) : x === px + 3 ? f_mez(B[y * 320 + x], f_K, 0.35) : B[y * 320 + x];
  // el pretil central de la tienda de montaña, con su rombo
  if (e.parapeto) { const [a, b2] = e.parapeto; rect(a, top - 6, b2, top, cM); rect(a, top - 7, b2, top - 7, cL); rect(a, top - 1, b2, top, cS);
    const cx = (a + b2) >> 1, cy = top - 3; for (let j = -2; j <= 2; j++) rect(cx - (2 - Math.abs(j)), cy + j, cx + (2 - Math.abs(j)), cy + j, j < 0 ? cL : cS); pset(cx, cy, cM); pset(a + 3, cy, cL); pset(b2 - 3, cy, cL); }
  // la cornisa: remate, cuerpo, dentículos, sombra y ménsulas
  rect(xa, top, xb, top, cL); rect(xa, top + 1, xb, top + 2, cM); for (let x = xa; x <= xb; x += 2) pset(x, top + 3, cS); rect(xa, top + 3, xb, top + 3, f_mez(cM, f_K, 0.2)); for (let x = xa; x <= xb; x += 2) pset(x, top + 3, cL);
  rect(xa, top + 4, xb, top + 4, cS); rect(xa, top + 5, xb, top + 5, f_mez(cS, f_K, 0.5));
  for (let x = e.x0 + 4; x < e.x1 - 2; x += 10) if (x >= 0 && x < 318) { rect(x, top + 4, x + 1, top + 7, cM); pset(x, top + 4, cL); pset(x + 1, top + 8, f_mez(br, f_K, 0.5)); }
  // una hilada de adorno bajo la cornisa (ladrillo en espiga) y otra sobre el rótulo
  for (let x = xa; x <= xb; x++) { pset(x, top + 9, (x + top) % 4 < 2 ? brS : f_mez(br, hex('#d8b8a0'), 0.18)); pset(x, 86, (x % 4 < 2) ? brS : f_mez(br, hex('#d8b8a0'), 0.18)); }
  // las ventanas de guillotina con dintel de ladrillo a sardinel, clave de piedra, alféizar y marco
  const [wy0, wy1] = e.wy;
  for (const [wx, est] of e.vent) f_ventanaCalle(R, wx, wy0, wy1, est, k, br, brS);
  // el rótulo: tabla de madera con su moldura dorada y un pictograma, iluminado por dos lámparas de cuello de cisne
  const rx0 = Math.max(0, e.x0 + 4), rx1 = Math.min(319, e.x1 - 4), rot = hex(e.rotulo), oro = hex('#b08c4a');
  rect(rx0, 88, rx1, 95, rot); rect(rx0, 88, rx1, 88, oro); rect(rx0, 95, rx1, 95, oro); rect(rx0, 89, rx1, 89, f_mez(rot, hex('#ffffff'), 0.12)); rect(rx0 + 2, 90, rx1 - 2, 93, f_mez(rot, f_K, 0.25));
  for (let x = rx0 + 2; x < rx1 - 2; x += 3) pset(x, 94, f_mez(rot, hex('#ffffff'), 0.08));
  const pcx = Math.round((Math.max(e.x0 + 4, 0) + Math.min(e.x1 - 4, 319)) / 2), crema = hex('#ecdcb0');
  const PIC = { cafe: ['.#.#..', '..#.#.', '######', '#####.#', '.####.#', '..##...'], montana: ['....#....', '...###...', '..##.##..', '.##...##.', '#########'], barberia: ['#.....#', '.#...#.', '..#.#..', '...#...', '.##.##.', '#..#..#', '.##.##.'], libros: ['###.###', '#.#.#.#', '###.###', '###.###', '.#####.'] }[e.tipo];
  f_pictoF(R, pcx - (PIC[0].length >> 1), 89 + (e.tipo === 'barberia' ? 0 : 1), PIC, crema);
  for (const lx of [rx0 + 6, rx1 - 6]) { rect(lx, 84, lx, 86, FC.hierro); pset(lx + 1, 84, FC.hierro); rect(lx + 1, 85, lx + 3, 85, FC.hierro); pset(lx + 2, 86, FC.calidoL); f_resplandor(R, lx + 2, 91, 7, 4, FC.calido, 0.32); }
  // la tienda: pilastras de hierro colado, montante de cristalitos, escaparates encendidos, puerta, zócalo de madera
  const [pa, pb] = e.puerta;
  for (const px of [e.x0, e.x1 - 3]) if (px > -4 && px < 320) { rect(px, 96, px + 3, 131, FC.hierro); rect(px + 1, 96, px + 1, 131, FC.hierroL); rect(px - 1, 96, px + 4, 97, FC.hierroL); rect(px - 1, 129, px + 4, 131, FC.hierroL); pset(px + 2, 110, FC.hierroL); }
  const xi0 = Math.max(0, e.x0 + 4), xi1 = Math.min(319, e.x1 - 4);
  rect(xi0, 96, xi1, 101, FC.hierro); for (let x = xi0 + 1; x < xi1; x++) for (let y = 97; y < 101; y++) if ((x - xi0) % 5) pset(x, y, y === 97 ? FC.calidoL : f_um(x, y) < 0.5 ? FC.calido : FC.calidoS);
  // el interior de cada escaparate (a izquierda y derecha de la puerta)
  for (const [a, b2] of [[xi0, pa - 2], [pb + 2, xi1]]) if (b2 - a > 3) { rect(a - 1, 102, b2 + 1, 124, FC.hierro); f_interiorCalle(R, e.tipo, a, b2, k); }
  // la puerta metida hacia dentro, con su cristal encendido y el tirador
  rect(pa - 1, 102, pb + 1, 131, FC.hierro); rect(pa, 103, pb, 131, hex('#3a2a20')); rect(pa + 1, 104, pb - 1, 119, e.tipo === 'barberia' ? hex('#2a3a4a') : FC.interior); rect(pa + 1, 104, pa + 1, 119, FC.calidoS);
  for (let y = 104; y < 120; y++) if ((y + pa) % 7 === 0) pset(pb - 2, y, f_mez(FC.calido, hex('#ffffff'), 0.4));
  rect(pa + 1, 121, pb - 1, 129, hex('#4a3426')); rect(pa + 2, 122, pb - 2, 128, hex('#3a2a1e')); pset(pb - 1, 113, hex('#d8b860')); pset(pb - 1, 114, hex('#8a6a30'));
  rect(pa - 2, 130, pb + 2, 131, hex('#5a5a62'));
  // el zócalo de madera con sus cuarterones bajo los escaparates
  for (const [a, b2] of [[xi0, pa - 2], [pb + 2, xi1]]) if (b2 - a > 3) { rect(a - 1, 125, b2 + 1, 131, hex('#3e2a1e')); for (let x = a + 1; x < b2 - 2; x += 8) { rect(x, 126, Math.min(b2 - 1, x + 6), 129, hex('#5a3e2a')); rect(x, 126, Math.min(b2 - 1, x + 6), 126, hex('#6e4e36')); } rect(a - 1, 124, b2 + 1, 124, hex('#6e4e36')); }
  // el toldo de rayas de la librería, con su festón y su sombra
  if (e.tipo === 'libros') for (let y = 98; y <= 105; y++) { const u = (y - 98) / 7; for (let x = xi0; x <= xi1; x++) { const fes = y === 105 && (x % 6 === 0 || x % 6 === 5); if (fes) continue;
    const raya = Math.floor((x - xi0 + u * 2) / 4) % 2, c = raya ? hex('#7a2a34') : hex('#c4b494'); B[y * 320 + x] = y === 98 ? f_mez(c, hex('#ffffff'), 0.15) : u > 0.7 ? f_mez(c, f_K, 0.25) : c; } }
  if (e.tipo === 'libros') for (let x = xi0; x <= xi1; x++) if (f_um(x, 106) < 0.5) pset(x, 106, f_K);
  // los reflejos en los cristales de los escaparates
  for (const [a, b2] of [[xi0, pa - 2], [pb + 2, xi1]]) for (let y = 102; y <= 123; y++) for (let x = a; x <= b2; x++) { const s = (x + Math.round(y * 0.6)) % 26; if (s < 2) pset(x, y, f_mez(R.pget(x, y), hex('#ffffff'), 0.16)); }
}

// una ventana de guillotina (wx: borde izquierdo, 9 px de ancho; de wy0 a wy1). est: 'luz', 'osc', 'tv', 'sombra',
// 'miron' (encendidas con cortinas) o 'tenue' (una lamparita al fondo)
function f_ventanaCalle(R, wx, wy0, wy1, est, k, br, brS) {
  const { rect, pset } = R, w = 9, enc = est !== 'osc';
  for (let x = wx - 2; x <= wx + w + 1; x++) { pset(x, wy0 - 3, x % 2 ? FC.piedraS : f_mez(br, hex('#e0c0a0'), 0.3)); pset(x, wy0 - 2, x % 2 ? f_mez(br, hex('#e0c0a0'), 0.3) : brS); pset(x, wy0 - 1, f_mez(br, f_K, 0.5)); }
  rect(wx + 3, wy0 - 4, wx + 5, wy0 - 1, FC.piedra); pset(wx + 3, wy0 - 4, hex('#c8bca4'));
  rect(wx - 1, wy0, wx + w, wy1, f_K); rect(wx, wy0, wx + w - 1, wy1, FC.marcoS);
  const mid = (wy0 + wy1) >> 1;
  for (let y = wy0 + 1; y < wy1; y++) for (let x = wx + 1; x < wx + w - 1; x++) { if (y === mid) continue; const v = (y - wy0) / (wy1 - wy0); let c;
    if (est === 'osc') { c = FC.vidrioN; if ((x - wx + (y - wy0)) % 9 < 2 && v < 0.5) c = FC.vidrioL; if (y > mid + 2 && (x === wx + 1 || x === wx + w - 2)) c = hex('#1e2440'); }
    else if (est === 'tenue') { c = f_um(x, y) < 0.3 ? hex('#5a3a2a') : hex('#2a2230'); if (Math.hypot(x - wx - 6, y - wy1 + 4) < 2.5) c = FC.calidoS; }
    else { c = f_um(x, y) < v ? FC.calidoS : FC.calido; if (est === 'tv') c = f_um(x, y) < 0.6 ? hex('#3a4a7a') : hex('#2a3460'); }
    pset(x, y, c); }
  rect(wx, mid, wx + w - 1, mid, FC.marco); rect(wx + 4, wy0 + 1, wx + 4, wy1 - 1, FC.marcoS);
  if (enc && est !== 'tenue') for (let y = wy0 + 1; y < wy1; y++) { const cc = k % 2 ? hex('#b86a6a') : hex('#d8c09a'); pset(wx + 1, y, cc); pset(wx + w - 2, y, cc); if (y < wy0 + 6) { pset(wx + 2, y, cc); pset(wx + w - 3, y, cc); } }
  if (est === 'luz') { rect(wx + 1, wy0 + 1, wx + w - 2, wy0 + 2, hex('#e8d8b8')); pset(wx + 2, wy1 - 2, hex('#3a5a2a')); pset(wx + 3, wy1 - 3, hex('#4a7a3a')); pset(wx + 2, wy1 - 1, hex('#8a4a2a')); }
  rect(wx - 2, wy1 + 1, wx + w + 1, wy1 + 1, FC.piedra); rect(wx - 2, wy1 + 2, wx + w + 1, wy1 + 2, f_mez(FC.piedraS, f_K, 0.3)); pset(wx - 2, wy1 + 1, hex('#c8bca4'));
  if (enc && est !== 'tenue') f_resplandor(R, wx + 4, wy1 + 4, 9, 3, FC.halo, 0.22);
}

// lo que se ve dentro de cada escaparate, entre x a y b (y 102–123)
function f_interiorCalle(R, tipo, a, b, k) {
  const { rect, pset, linea } = R;
  if (tipo === 'cafe') {
    for (let y = 102; y <= 123; y++) for (let x = a; x <= b; x++) pset(x, y, y < 108 ? (f_um(x, y) < 0.4 ? FC.calido : hex('#d8a060')) : f_um(x, y) < (y - 108) / 16 ? hex('#8a5430') : hex('#b8783e'));
    rect(a, 108, b, 108, hex('#6a4024')); for (let x = a + 1; x < b; x += 3) { pset(x, 107, hex('#f0ece0')); if (x % 2) pset(x + 1, 107, hex('#6a8aa8')); }
    for (let x = a + 4; x < b - 2; x += 11) { linea(x, 102, x, 104, hex('#3a2a20')); rect(x - 2, 105, x + 2, 106, hex('#2a4a3a')); pset(x, 107, FC.calidoL); f_resplandor(R, x, 109, 6, 4, FC.calidoL, 0.3); }
    rect(a, 115, b, 123, hex('#5a3420')); rect(a, 115, b, 115, hex('#8a5a34')); for (let x = a + 2; x < b; x += 5) rect(x, 117, x + 3, 122, hex('#4a2a18'));
    const mx = a + 3; if (b - a > 14) { rect(mx, 110, mx + 6, 114, hex('#9aa0aa')); rect(mx + 1, 111, mx + 5, 111, hex('#c8ccd4')); pset(mx + 2, 113, f_K); pset(mx + 4, 113, f_K); }
    for (let x = a + 8; x < b - 3; x += 12) { rect(x, 119, x + 4, 119, hex('#2a1a12')); rect(x + 2, 120, x + 2, 123, hex('#2a1a12')); rect(x - 2, 121, x - 2, 123, hex('#2a1a12')); }
  } else if (tipo === 'montana') {
    for (let y = 102; y <= 123; y++) for (let x = a; x <= b; x++) pset(x, y, y > 119 ? hex('#6a5038') : f_um(x, y) < (y - 102) / 30 ? hex('#c09a62') : hex('#dcb878'));
    rect(a + 1, 103, b - 1, 104, hex('#e8c030')); rect(a + 1, 104, b - 1, 104, hex('#a88420'));
    for (let x = a + 1; x < b; x += 3) { const c = [hex('#c83a3a'), hex('#2a6ac8'), hex('#e8e8e8'), hex('#3a8a4a')][(x + k) % 4]; rect(x, 106, x, 121, c); pset(x, 106, hex('#ffffff')); if (x + 3 > a + ((b - a) >> 1)) break; }
    const rx = a + ((b - a) >> 1) + 1; rect(rx, 108, b - 1, 108, hex('#5a5a62'));
    for (let x = rx + 1; x < b - 2; x += 4) { const c = [hex('#d84a2a'), hex('#2a5aa8'), hex('#4a8a3a'), hex('#e8a020')][(x >> 2) % 4]; rect(x, 109, x + 3, 116, c); rect(x, 109, x + 3, 109, f_mez(c, hex('#ffffff'), 0.3)); rect(x + 3, 110, x + 3, 116, f_mez(c, f_K, 0.3)); }
    if (b - a > 12) { const tx = rx + 2; for (let j = 0; j < 5; j++) rect(tx + 4 - j, 118 + j - 1, tx + 4 + j, 118 + j - 1, j % 2 ? hex('#d86a2a') : hex('#e88a3a')); }
  } else if (tipo === 'barberia') {
    for (let y = 102; y <= 123; y++) for (let x = a; x <= b; x++) pset(x, y, y > 116 ? (((x >> 1) + (y >> 1)) % 2 ? hex('#8a8e96') : hex('#1a1c24')) : f_um(x, y) < 0.35 ? hex('#3a4656') : hex('#2c3644'));
    rect(a + 3, 104, b - 3, 112, hex('#4e6278')); rect(a + 3, 104, b - 3, 104, hex('#8aa0b8')); for (let y = 105; y < 112; y++) pset(a + 5 + (y - 105), y, hex('#7a90a8'));
    for (const cx of [a + 8, a + 26]) if (cx < b - 6) { rect(cx, 110, cx + 6, 115, hex('#8a2a2a')); rect(cx, 110, cx + 6, 110, hex('#c84a4a')); rect(cx - 1, 113, cx + 7, 113, hex('#a8acb4')); rect(cx + 3, 116, cx + 3, 119, hex('#a8acb4')); rect(cx + 1, 120, cx + 5, 120, hex('#c8ccd4')); }
    f_resplandor(R, b - 4, 108, 6, 5, FC.calidoS, 0.35);
  } else {
    for (let y = 102; y <= 123; y++) for (let x = a; x <= b; x++) pset(x, y, f_um(x, y) < 0.3 ? hex('#6a3e22') : hex('#7e4c2a'));
    for (const y0 of [103, 110]) { rect(a, y0 + 6, b, y0 + 6, hex('#3a2214')); for (let x = a; x <= b; x++) { const q = h(x, y0, 520 + k), c = [hex('#b83a3a'), hex('#3a6a9a'), hex('#d8b850'), hex('#4a7a4a'), hex('#e8e0c8'), hex('#6a3a6a')][Math.floor(q * 6)], alto = 3 + Math.floor(h(x, y0, 521) * 3); rect(x, y0 + 6 - alto, x, y0 + 5, c); if (alto > 4) pset(x, y0 + 6 - alto, f_mez(c, hex('#ffffff'), 0.3)); } }
    rect(a, 118, b, 123, hex('#4a2a18')); rect(a, 118, b, 118, hex('#7a4e30'));
    for (let x = a + 2; x < b - 4; x += 9) for (let j = 0; j < 3; j++) rect(x, 117 - j, x + 4, 117 - j, [hex('#c8503a'), hex('#e8dcc0'), hex('#3a5a8a')][(j + x) % 3]);
    if (b - a > 20) { const lx = a + 4; rect(lx, 110, lx, 117, hex('#3a3a2a')); rect(lx - 2, 108, lx + 2, 110, hex('#2a5a3a')); f_resplandor(R, lx, 112, 8, 6, FC.calidoL, 0.35); }
  }
}

// la bocacalle en perspectiva (x 186–236): las paredes de los lados, las casas del fondo, la calle que se aleja con sus
// farolas, el paso de cebra y el poste del semáforo con el cable
function f_calleBocacalle(R) {
  const { rect, pset, linea } = R, B = R.buf, VX = 211, VY = 104;
  // las casas del fondo, pequeñas, con ventanas y una tienda encendida
  for (let x = 196; x <= 226; x++) { const tope = 92 + Math.round(h(x >> 2, 1, 530) * 6); for (let y = tope; y <= 112; y++) { let c = y === tope ? hex('#3a3048') : hex('#2a2238'); if (y > 105 && y < 110) c = f_um(x, y) < 0.5 ? FC.calidoS : hex('#8a5a3a'); else if ((x % 3 === 0) && (y - tope) % 4 === 2 && h(x, y, 531) < 0.4) c = FC.calidoS; B[y * 320 + x] = c; } }
  // las paredes de los lados (lado en sombra, con hiladas que se juntan hacia el fondo, ventanas y una puerta encendida)
  const lado = (x, s, top0, cols) => { const yt = Math.round(top0 + (VY - 8 - top0) * s), yb = Math.round(132 + (VY + 8 - 132) * s);
    for (let y = yt; y <= yb; y++) { const f = (y - yt) / Math.max(1, yb - yt), fila = Math.floor(f * 18); let c = (Math.round(f * 18 * 3) % 3 === 0) ? cols[2] : h(Math.floor(s * 30), fila, 532) < 0.2 ? cols[1] : cols[0];
      if (f > 0.14 && f < 0.36 && (Math.floor(s * 12) % 3 === 1)) c = h(Math.floor(s * 12), 1, 533 + top0) < 0.5 ? FC.vidrioN : FC.calidoS;
      if (f > 0.62 && f < 0.95 && s > 0.28 && s < 0.36) c = FC.interior;
      if (f > 0.96) c = hex('#3a3c4e');
      B[y * 320 + x] = c; } };
  for (let x = 186; x <= 203; x++) lado(x, (x - 186) / 25, 62, [hex('#3e2622'), hex('#4a2c26'), hex('#2a1a18')]);
  for (let x = 236; x >= 219; x--) lado(x, (236 - x) / 25, 50, [hex('#4e2a20'), hex('#5a3226'), hex('#32201a')]);
  // la calzada de la bocacalle, que se estrecha hacia el fondo, con su raya discontinua y las aceras laterales
  for (let y = 112; y <= 147; y++) { const s = (132 - y) / 25, a = y >= 132 ? 186 : Math.round(186 + 25 * s), b2 = y >= 132 ? 236 : Math.round(236 - 25 * s);
    for (let x = a; x <= b2; x++) { const q = h(x, y, 534); let c = q < 0.06 ? FC.asfaltoS : q > 0.96 ? FC.asfaltoL : FC.asfalto; if (y < 132 && (x - a < 2 + (y - 112) / 8 || b2 - x < 2 + (y - 112) / 8)) c = FC.aceraS; B[y * 320 + x] = c; } }
  for (let y = 113; y <= 131; y++) { const f = (y - 112) / 20; if ((1 / (f + 0.12) * 1.3) % 1 < 0.5) pset(VX, y, FC.lineaAm); }
  // el paso de cebra en la boca, gastado
  for (let y = 134; y <= 144; y++) for (let x = 189; x <= 233; x++) if ((x - 189) % 6 < 4) pset(x, y, y === 134 ? hex('#9a9eac') : h(x >> 1, y >> 2, 535) < 0.25 ? hex('#6a6e7a') : hex('#80848f'));
  // las farolas que se alejan, con su halo
  for (const [fx, fy, r] of [[199, 100, 2], [223, 100, 2], [204, 104, 1], [218, 104, 1]]) { rect(fx, fy, fx, fy + 2 + r * 4, FC.hierro); pset(fx, fy - 1, FC.calidoL); f_resplandor(R, fx, fy, 4 + r * 2, 3 + r * 2, FC.calido, 0.4); }
  // el poste del semáforo en la esquina y el cable que cruza
  rect(182, 72, 183, 144, FC.hierro); rect(182, 72, 182, 144, FC.hierroL); rect(181, 140, 184, 144, FC.hierro);
  for (let x = 183; x <= 240; x++) { const u = (x - 183) / 57; pset(x, Math.round(72 + 4 * 4 * u * (1 - u)), hex('#0e1018')); }
  rect(209, 75, 209, 76, hex('#0e1018'));
  rect(207, 77, 212, 90, hex('#141418')); rect(208, 77, 211, 90, hex('#7a6a2a')); rect(208, 77, 208, 90, hex('#a89040'));
  for (const yy of [79, 83, 87]) { rect(208, yy, 211, yy + 2, hex('#1a1a1a')); pset(209, yy, hex('#3a3a32')); rect(207, yy - 1, 212, yy - 1, hex('#141418')); }
}

// la acera de losas, el bordillo, la cuneta y la calzada con su textura, parches, línea doble, charco y alcantarilla
function f_calleSuelo(R) {
  const { rect, pset, linea } = R, B = R.buf;
  for (let y = 132; y <= 144; y++) for (let x = 0; x < 320; x++) { if (x >= 186 && x <= 236) continue;
    const losa = Math.floor(x / 16) + (y > 138 ? 40 : 0), q = h(x, y, 540); let c = h(losa, 0, 541) < 0.3 ? FC.aceraL : h(losa, 0, 541) > 0.8 ? FC.aceraS : FC.acera;
    if (x % 16 === 0 || y === 138) c = FC.junta; else if (q < 0.05) c = FC.aceraS; else if (q > 0.975) c = FC.aceraL;
    if (y === 132) c = hex('#24263a'); else if (y === 133 && f_um(x, y) < 0.5) c = FC.junta; B[y * 320 + x] = c; }
  for (const [x0, y0, l] of [[20, 136, 6], [70, 141, 5], [150, 135, 4], [262, 140, 6], [300, 134, 3]]) for (let i = 0; i < l; i++) pset(x0 + i, y0 + Math.round(Math.sin(i * 1.3 + x0)) + (i >> 2), FC.junta);
  // el bordillo (con los rebajes del paso de cebra) y la cuneta
  for (let x = 0; x < 320; x++) { const boca = x >= 186 && x <= 236; if (!boca) { B[145 * 320 + x] = h(x, 0, 542) < 0.1 ? FC.aceraL : FC.bordillo; B[146 * 320 + x] = FC.bordilloS; B[147 * 320 + x] = f_mez(FC.bordilloS, f_K, 0.3); }
    for (let y = 148; y <= 149; y++) B[y * 320 + x] = f_um(x, y) < 0.5 ? FC.asfaltoS : FC.brea; }
  for (const x of [186, 236]) { rect(x - 1, 145, x + 1, 147, hex('#5a5e70')); }
  rect(150, 146, 160, 147, f_K); for (let x = 151; x < 160; x += 2) pset(x, 146, hex('#4a4c58'));
  // la calzada
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) { const q = h(x, y, 543); B[y * 320 + x] = q < 0.07 ? FC.asfaltoS : q > 0.955 ? FC.asfaltoL : (y < 153 && f_um(x, y) < 0.35 ? FC.asfaltoS : FC.asfalto); }
  for (const [x0, y0, w] of [[8, 160, 22], [118, 171, 30], [258, 158, 18], [196, 176, 14]]) for (let i = 0; i < w; i++) { pset(x0 + i, y0 + Math.round(Math.sin(i * 0.6 + x0) * 1.4), FC.brea); if (i % 3 === 0) pset(x0 + i, y0 + 1 + Math.round(Math.sin(i * 0.6 + x0) * 1.4), FC.asfaltoS); }
  for (let x = 0; x < 320; x++) if (h(x >> 3, 1, 544) > 0.12) { pset(x, 175, FC.lineaAm); pset(x, 177, FC.lineaAm); if (h(x, 2, 544) < 0.2) pset(x, 175, f_mez(FC.lineaAm, FC.asfalto, 0.5)); }
  for (const x of [116, 182, 252]) rect(x, 150, x, 154, hex('#6a6e7a'));
  // la tapa de la alcantarilla (en x 244, y 168)
  for (let j = -3; j <= 3; j++) for (let i = -8; i <= 8; i++) { const d = (i / 8.4) ** 2 + (j / 3.3) ** 2; if (d < 1) pset(244 + i, 168 + j, d > 0.62 ? hex('#121318') : ((i + 40) % 3 === 0 || (j + 40) % 2 === 0) ? hex('#3a3c46') : hex('#2a2c34')); }
  // el charco (x 146–192, y 162–169): más oscuro, con un filo; los reflejos se pintan en cada fotograma
  for (let j = -4; j <= 4; j++) for (let i = -24; i <= 24; i++) { const d = (i / 24) ** 2 + (j / 4) ** 2 + Math.sin(i * 0.4) * 0.05; if (d < 1) pset(169 + i, 165 + j, d > 0.8 ? FC.asfaltoS : hex('#161828')); }
  // la luz de los faros del coche patrulla sobre el asfalto, hacia la derecha
  for (let y = 144; y <= 162; y++) for (let x = 111; x <= 206; x++) { const u = (x - 111) / 95, ab = 2 + u * 9; if (Math.abs(y - 150 - u * 3) > ab) continue; const a = (1 - u) * 0.32 * (1 - Math.abs(y - 150 - u * 3) / (ab + 1)); const q = Math.floor(a * 8 + f_um(x, y) * 0.6) / 8; if (q > 0) pset(x, y, f_mez(R.pget(x, y), hex('#e8e0c0'), q)); }
  // hojas caídas en la acera, la cuneta y la calzada
  const HO = [FC.hojaR, FC.hojaN, FC.hojaA, FC.hojaM];
  for (let k = 0; k < 150; k++) { const x = Math.round(h(k, 1, 545) * 319), zona = h(k, 2, 545), y = zona < 0.45 ? 133 + Math.round(h(k, 3, 545) * 11) : zona < 0.8 ? 147 + Math.round(h(k, 3, 545) * 3) : 150 + Math.round(h(k, 3, 545) ** 2 * 29); if (x >= 188 && x <= 234 && y < 146) continue; const c = HO[k % 4]; pset(x, y, c); if (k % 3) pset(x + 1, y, f_mez(c, f_K, 0.3)); }
}

// el mobiliario fijo: farolas (con su halo en la pared y su charco de luz), banco, papelera, boca de riego, buzón,
// calabazas, rejillas de los árboles y la camioneta aparcada
function f_calleMobiliario(R) {
  const { rect, pset, disco, linea } = R;
  for (const fx of [28, 160, 262]) { f_resplandor(R, fx, 94, 30, 26, FC.halo, 0.28); f_resplandor(R, fx, 141, 24, 5, FC.calido, 0.35); }
  // las calabazas y las cañas de maíz junto a la puerta del café
  rect(2, 108, 3, 131, hex('#a88a4a')); for (let y = 108; y < 131; y += 2) { pset(1, y, hex('#c8a85a')); pset(4, y + 1, hex('#8a6a34')); } rect(1, 118, 4, 118, hex('#6a4a2a'));
  for (const [cx, r, c] of [[19, 4, hex('#d86a1a')], [27, 3, hex('#e88a2a')], [33, 2, hex('#c85a1a')]]) { disco(cx, 132 - r, r, f_K); disco(cx, 132 - r, r - 1, c); for (let j = -r + 2; j < r - 1; j++) pset(cx, 132 - r + j, f_mez(c, f_K, 0.35)); pset(cx - 1, 132 - 2 * r + 2, f_mez(c, hex('#ffffff'), 0.3)); rect(cx, 132 - 2 * r - 1, cx, 132 - 2 * r, hex('#4a6a2a')); }
  // el banco de listones con patas de hierro
  rect(118, 133, 138, 133, hex('#4a3020')); for (const y of [134, 136]) { rect(118, y, 138, y, hex('#7a5434')); rect(118, y - 1 + 1, 138, y, hex('#7a5434')); pset(119, y, hex('#9a7048')); }
  rect(117, 138, 139, 139, hex('#8a6038')); rect(117, 138, 139, 138, hex('#a8784a')); for (const x of [119, 137]) { rect(x, 133, x, 143, FC.hierro); pset(x - 1, 143, FC.hierro); pset(x + 1, 143, FC.hierro); } rect(117, 136, 117, 139, FC.hierro); rect(139, 136, 139, 139, FC.hierro);
  for (let x = 118; x <= 138; x++) pset(x, 144, f_mez(FC.acera, f_K, 0.3));
  // la papelera verde de listones con su tapa
  rect(171, 134, 177, 144, f_K); rect(172, 135, 176, 144, hex('#2a4a34')); for (let x = 172; x <= 176; x += 2) rect(x, 136, x, 143, hex('#3a6a46')); rect(170, 133, 178, 134, hex('#1e3426')); rect(172, 132, 176, 132, hex('#2a4a34'));
  // la boca de riego roja
  rect(146, 138, 150, 144, f_K); rect(147, 139, 149, 144, hex('#b83a2a')); rect(145, 140, 151, 141, hex('#8a2a1e')); rect(146, 137, 150, 137, hex('#8a2a1e')); pset(148, 136, hex('#8a2a1e')); pset(147, 139, hex('#e87a5a'));
  // el buzón azul (sin letras) con sus patas
  rect(242, 131, 252, 141, f_K); rect(243, 133, 251, 140, hex('#2a4a8a')); rect(244, 131, 250, 132, hex('#2a4a8a')); rect(243, 133, 243, 140, hex('#4a6aaa')); rect(244, 134, 250, 134, hex('#1a2a5a')); rect(244, 137, 250, 137, hex('#c8ccd8'));
  for (const x of [243, 251]) rect(x, 141, x, 144, f_K);
  // las rejillas de los árboles
  for (const x of [96, 302]) { rect(x - 5, 141, x + 5, 143, hex('#1a1c24')); for (let i = -4; i <= 4; i += 2) pset(x + i, 142, hex('#3a3c48')); }
  // la camioneta aparcada (x 246–319), mirando a la derecha
  const cam = hex('#5a1e24'), camL = hex('#8a3a3a'), camS = hex('#3a1216');
  rect(248, 151, 319, 153, hex('#121318'));
  rect(246, 134, 286, 146, f_K); rect(247, 135, 285, 145, cam); rect(247, 135, 285, 135, camL); rect(247, 142, 285, 145, camS); rect(250, 132, 284, 134, f_K); rect(250, 133, 284, 133, camL);
  for (let x = 252; x < 284; x += 5) pset(x, 138, camS);
  rect(286, 124, 306, 146, f_K); rect(287, 125, 305, 145, cam); rect(287, 125, 305, 125, camL); rect(289, 127, 297, 133, FC.vidrioN); rect(299, 127, 304, 133, FC.vidrioN); pset(290, 128, FC.vidrioL); pset(300, 128, FC.vidrioL); rect(298, 126, 298, 134, f_K);
  rect(306, 134, 319, 146, f_K); rect(306, 135, 319, 145, cam); rect(306, 135, 319, 135, camL); rect(306, 142, 319, 145, camS); rect(297, 137, 299, 137, f_K);
  rect(316, 137, 319, 139, hex('#c8c4a0')); rect(246, 136, 247, 139, hex('#8a1a1a'));
  for (const wx of [262, 306]) { disco(wx, 147, 6, f_K); disco(wx, 147, 5, hex('#1a1a1e')); disco(wx, 147, 2, hex('#6a6e78')); pset(wx - 1, 146, hex('#9a9ea8')); }
  for (let k = 0; k < 6; k++) pset(255 + k * 5, 133, [FC.hojaR, FC.hojaN, FC.hojaA][k % 3]);
  // las farolas de bola sobre su pie de hierro estriado
  for (const fx of [28, 160, 262]) { rect(fx, 100, fx + 1, 144, FC.hierro); rect(fx, 100, fx, 144, FC.hierroL); rect(fx - 2, 136, fx + 3, 144, FC.hierro); rect(fx - 1, 136, fx - 1, 144, FC.hierroL); rect(fx - 3, 143, fx + 4, 144, FC.hierro); rect(fx - 1, 118, fx + 2, 119, FC.hierroL);
    rect(fx - 2, 99, fx + 3, 100, FC.hierro); rect(fx - 1, 86, fx + 2, 87, FC.hierro); pset(fx, 85, FC.hierro); pset(fx + 1, 85, FC.hierro); }
}

// la lámpara de bola de una farola (encendida, con su brillo); apagada = parpadeo
function f_bolaFarola(R, fx, on) {
  const { rect, pset } = R; for (let y = 88; y <= 98; y++) { const w = y < 90 ? 1 : y < 96 ? 3 : 2; for (let x = fx - w + 1; x <= fx + w; x++) pset(x, y, on ? (x === fx && y < 94 ? FC.calidoL : (x === fx - w + 1 || x === fx + w) ? FC.calidoS : FC.calido) : (x === fx - w + 1 ? hex('#6a5a4a') : hex('#8a7a5a'))); }
  if (on) { pset(fx - 1, 91, hex('#ffffff')); f_resplandor(R, fx + 0.5, 93, 9, 9, FC.calidoL, 0.28); }
}

// las estrellas que titilan, solo sobre el cielo (y nunca en la esquina de Atom ni junto a la luna)
function f_estrellas(R, t, m) {
  const B = R.buf;
  for (let k = 0; k < 95; k++) { const x = Math.round(h(k, 1, 550) * 319), y = Math.round(h(k, 2, 550) ** 1.3 * 92), i = y * 320 + x; if (!m[i] || (x > 270 && y < 48) || Math.hypot(x - 126, y - 30) < 14) continue;
    const tw = Math.sin(t * (1.3 + h(k, 3, 550) * 2.4) + k * 1.7), bajo = y < 16 && x > 18 && x < 172;
    if (tw > -0.4) B[i] = tw > 0.55 && !bajo ? FC.estrellaL : FC.estrella;
    if (k % 13 === 0 && tw > 0.8 && !bajo) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (m[i + dy * 320 + dx]) B[i + dy * 320 + dx] = FC.estrella; }
}

// un disco que solo pinta donde la máscara dice cielo (para nubes que pasan por detrás de montes y tejados)
function f_discoM(B, m, cx, cy, r, c, cAtom) {
  for (let j = -r; j <= r; j++) { const y = cy + j; if (y < 0 || y > 179) continue; for (let i = -r; i <= r; i++) { const x = cx + i; if (x < 0 || x > 319 || i * i + j * j > r * r + r * 0.6) continue; const k = y * 320 + x; if (m[k]) B[k] = x > 272 && y < 48 ? cAtom : c; } }
}

// las nubes de noche: lejanas, pequeñas y lentas; las medias; las cercanas, grandes y más rápidas (sombra, cuerpo y el
// filo plateado de la luna); en la esquina de Atom se quedan en un solo tono, apagadas
function f_nubesNoche(R, t, m) {
  const B = R.buf, N = [[18, 46, 0.5, 0], [22, 52, 0.6, 1], [30, 34, 1.3, 2], [26, 40, 1.5, 3], [44, 24, 2.6, 4], [38, 30, 2.9, 5]], bolas = [[0, 0, 0.3], [-0.3, 0.06, 0.22], [0.3, 0.05, 0.24], [-0.1, -0.12, 0.24], [0.14, -0.08, 0.2], [0.45, 0.1, 0.14], [-0.45, 0.1, 0.13]];
  for (const [w, y, v, s] of N) { const cx = Math.round(((h(s, 7, 551) * 440 + t * v) % 470) - 75);
    for (const [dx, dy, r] of bolas) f_discoM(B, m, Math.round(cx + dx * w), Math.round(y + dy * w + 1), Math.max(1, Math.round(r * w)), FC.nube0, FC.nube0);
    for (const [dx, dy, r] of bolas) f_discoM(B, m, Math.round(cx + dx * w), Math.round(y + dy * w), Math.max(1, Math.round(r * w * 0.92)), FC.nube1, FC.nube0);
    for (const [dx, dy, r] of bolas) if (dy <= 0) f_discoM(B, m, Math.round(cx + dx * w - 1), Math.round(y + dy * w - 2), Math.max(1, Math.round(r * w * 0.55)), FC.nube2, FC.nube1);
    for (const [dx, dy, r] of bolas) if (dy <= 0) f_discoM(B, m, Math.round(cx + dx * w), Math.round(y + dy * w - 1), Math.max(1, Math.round(r * w * 0.5)), FC.nube1, FC.nube0); }
}

// una de las luces del cielo: un punto ámbar con su halo, que late un poco (a: 0–1, aparece tramada)
function f_orbeNoche(R, x, y, t, a) {
  const cx = Math.round(x), cy = Math.round(y), lat = 0.8 + Math.sin(t * 3.1) * 0.2;
  for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const d = Math.hypot(i, j); if (d > 6) continue; const xx = cx + i, yy = cy + j; if (xx > 272 && yy < 48) continue; const f = (1 - d / 6) ** 1.6 * 0.75 * a * lat; if (f_um(xx, yy) < f) R.pset(xx, yy, f_mez(R.pget(xx, yy), hex('#ff9a3a'), 0.6)); }
  if (f_um(cx, cy) < a * 1.5) { R.rect(cx - 1, cy, cx + 1, cy, hex('#ffc070')); R.pset(cx, cy - 1, hex('#ffc070')); R.pset(cx, cy + 1, hex('#ffb060')); R.pset(cx, cy, hex('#fff4d8')); }
}

// la vida de la calle: la tele, el vecino que pasa, el mirón de la librería (con las luces), el camarero, la taza de
// neón, el poste de la barbería, el gato del escaparate, las farolas (una titila; polillas), el semáforo en ámbar y
// alguien que cruza con su perro al fondo de la bocacalle
function f_vidaCalle(R, t, luces) {
  const { rect, pset, disco } = R;
  // la tele de la ventana de arriba del café (x 25–33, y 62–81): cambia de color y parpadea
  R.recorte([26, 63, 32, 80]); { const c = [hex('#3a5aa8'), hex('#5a7ac8'), hex('#2a4a7a'), hex('#6a8ab8')][Math.floor(t * 2.3) % 4], c2 = Math.sin(t * 13) > 0.3 ? f_mez(c, hex('#ffffff'), 0.2) : c; for (let y = 63; y <= 80; y++) for (let x = 26; x <= 32; x++) if (y !== 71 && x !== 29 && f_um(x, y) < 0.55) pset(x, y, y < 71 ? c2 : c); } R.recorte(null);
  // alguien pasa por dentro de una ventana de la tienda de montaña (x 82–90)
  { const s = t % 8, u = (s - 2) / 3; if (u > 0 && u < 1) { R.recorte([83, 61, 89, 79]); const sx = Math.round(80 + u * 12); rect(sx, 70, sx + 2, 79, hex('#3a2a2a')); disco(sx + 1, 68, 1, hex('#3a2a2a')); R.recorte(null); } }
  // el mirón de la librería (x 260–268): con las luces, aparta la cortina y se asoma
  if (luces > 0.2) { R.recorte([261, 61, 267, 79]); const sx = 262 + Math.round(Math.sin(t * 0.7) * 0.6); rect(sx, 70, sx + 3, 79, hex('#2a1e22')); disco(sx + 2, 67, 2, hex('#2a1e22')); pset(sx + 3, 67, hex('#5a3a30')); R.recorte(null); rect(266, 61, 267, 79, hex('#b86a6a')); }
  // el camarero del café, que va y viene detrás del mostrador (x 15–40)
  { R.recorte([15, 103, 40, 114]); const cx = Math.round(26 + Math.sin(t * 0.55) * 9), anda = Math.floor(t * 4) % 2; rect(cx - 1, 109, cx + 2, 114, hex('#2a2a32')); rect(cx - 1, 111, cx + 2, 114, hex('#e8e0d0')); disco(cx, 107, 1, hex('#d8a070')); pset(cx + 1, 106, hex('#3a2418')); pset(cx, 106, hex('#3a2418')); pset(cx + (anda ? 3 : -2), 111, hex('#d8a070')); R.recorte(null); }
  // la taza de neón del escaparate del café, que zumba y a veces se apaga
  { const on = Math.sin(t * 17) > -0.85 && (t % 6.3) > 0.25, c = on ? hex('#ff5a8a') : hex('#6a3a4a'), cL = on ? hex('#ffc0d8') : hex('#7a4a5a'); f_pictoF(R, 42, 104, ['.#.#...', '#####.', '#...##', '#...#.#', '#...##.', '.###..', '######'], c); if (on) { pset(43, 108, cL); f_resplandor(R, 45, 108, 7, 6, hex('#ff5a8a'), 0.22); } }
  // el poste de la barbería (x 142–144, y 99–117), con sus rayas que suben
  { rect(141, 98, 145, 99, hex('#c8ccd4')); rect(141, 117, 145, 118, hex('#c8ccd4')); disco(143, 97, 1, hex('#e8e8f0')); for (let y = 100; y <= 116; y++) for (let x = 142; x <= 144; x++) { const s = Math.floor((y + (x - 142) * 1.5 + t * 9) / 3) % 3; pset(x, y, s === 0 ? hex('#d83a3a') : s === 1 ? hex('#f0f0f0') : hex('#3a5ac8')); } pset(142, 104, hex('#ffffff')); f_resplandor(R, 143, 108, 6, 10, hex('#f0f0ff'), 0.18); }
  // el gato dormido en el escaparate de la librería (x 300, y 117), que mueve la cola
  { const gx = 300, gy = 117, gc = hex('#2a2224'), gl = hex('#4a3a36'); rect(gx - 4, gy - 2, gx + 3, gy, gc); rect(gx - 3, gy - 3, gx + 2, gy - 3, gc); rect(gx + 2, gy - 4, gx + 5, gy - 1, gc); pset(gx + 2, gy - 5, gc); pset(gx + 5, gy - 5, gc); pset(gx - 2, gy - 3, gl); pset(gx + 4, gy - 2, hex('#6a5a3a'));
    const c = Math.sin(t * 1.7); pset(gx - 5, gy, gc); pset(gx - 6, gy - (c > 0.3 ? 1 : 0), gc); pset(gx - 7, gy - (c > 0.3 ? 2 : c < -0.3 ? 0 : 1), gc); }
  // las bolas de las farolas: la de la derecha titila de vez en cuando; polillas en la del medio
  f_bolaFarola(R, 28, true); f_bolaFarola(R, 160, true); { const s = t % 5.7; f_bolaFarola(R, 262, !(s > 3.1 && s < 3.6 && Math.sin(t * 40) > 0)); }
  for (let k = 0; k < 3; k++) { const a = t * (2.4 + k) + k * 2, px = Math.round(160.5 + Math.cos(a) * (4 + k * 1.5)), py = Math.round(93 + Math.sin(a * 1.3) * (3 + k)); pset(px, py, hex('#e8dcc0')); }
  // el semáforo en ámbar intermitente
  if (Math.floor(t * 1.6) % 2 === 0) { rect(208, 83, 211, 85, hex('#ffb020')); pset(209, 83, hex('#fff0a0')); f_resplandor(R, 209.5, 84, 6, 5, hex('#ffb020'), 0.3); }
  // al fondo de la bocacalle, alguien cruza con su perro (x 199–224, y 110)
  { const u = ((t * 0.06) % 1), px = Math.round(198 + u * 28), p = Math.floor(t * 4) % 2; R.recorte([200, 100, 222, 113]); rect(px, 106, px + 1, 110, hex('#141220')); pset(px, 105, hex('#141220')); pset(px + 1, 105, hex('#141220')); pset(px + (p ? 0 : 1), 111, hex('#141220')); rect(px + 3, 110, px + 5, 110, hex('#141220')); pset(px + 6, 109, hex('#141220')); pset(px + 3 + p, 111, hex('#141220')); pset(px + 2, 108, hex('#141220')); R.recorte(null); }
}

// un árbol de la acera a finales de otoño: tronco con su corteza, ramas que se abren y se mecen más cuanto más arriba,
// las últimas hojas (naranjas, amarillas y pardas) en las puntas, y alguna que cae
const f_ramasCache = new Map();

function f_arbolOtono(R, x, base, t, sem) {
  let ramas = f_ramasCache.get(sem);
  if (!ramas) { ramas = []; const crece = (x0, y0, ang, l, g) => { const x1 = x0 + Math.cos(ang) * l, y1 = y0 + Math.sin(ang) * l; ramas.push([x0, y0, x1, y1, g]); if (g < 4) { const n = g < 2 ? 3 : 2; for (let i = 0; i < n; i++) crece(x1, y1, ang + (i - (n - 1) / 2) * (0.55 + h(g, i, 560 + sem) * 0.3) + (h(i, g, 561 + sem) - 0.5) * 0.3, l * (0.66 + h(i, g + 3, 562 + sem) * 0.12), g + 1); } };
    crece(0, 0, -Math.PI / 2, 26, 0); f_ramasCache.set(sem, ramas); }
  const sw = (y) => Math.sin(t * 0.9 + sem * 2 + y * 0.05) * Math.max(0, -y - 20) / 22;
  const P = (px, py) => [Math.round(x + px + sw(py)), Math.round(base + py)];
  for (const [x0, y0, x1, y1, g] of ramas) { const [a, b] = P(x0, y0), [c, d] = P(x1, y1), col = g === 0 ? hex('#2a1e1a') : hex('#241a18'); R.linea(a, b, c, d, col); if (g === 0) { R.linea(a - 1, b, c - 1, d, hex('#3a2a22')); R.linea(a + 1, b, c + 1, d, hex('#1a1210')); } else if (g === 1) R.linea(a + 1, b, c + 1, d, col); }
  const HO = [FC.hojaR, FC.hojaN, FC.hojaA, FC.hojaM];
  ramas.forEach(([, , x1, y1, g], k) => { if (g < 3 || h(k, sem, 563) < 0.45) return; const [c, d] = P(x1, y1); R.pset(c, d, HO[k % 4]); if (k % 2) R.pset(c + 1, d, HO[(k + 1) % 4]); if (k % 3 === 0) R.pset(c, d + 1, f_mez(HO[k % 4], f_K, 0.3)); });
  for (let k = 0; k < 2; k++) { const u = (t * 0.11 + k * 0.5 + sem * 0.3) % 1, lx = Math.round(x - 8 + k * 14 + u * 26 + Math.sin(t * 2.5 + k) * 3), ly = Math.round(base - 46 + u * 46); R.pset(lx, ly, HO[(k + sem) % 4]); if (Math.floor(t * 5 + k) % 2) R.pset(lx + 1, ly, HO[(k + sem + 1) % 4]); }
}

// la bandera en su mástil inclinado, que ondea (sale de la esquina de la librería sobre la bocacalle)
function f_bandera(R, x, y, t) {
  R.linea(x + 6, y + 5, x - 4, y - 4, hex('#8a8e9a')); R.pset(x - 4, y - 5, hex('#c8a040'));
  for (let i = 0; i < 11; i++) for (let j = 0; j < 7; j++) { const o2 = Math.round(Math.sin(t * 4.2 - i * 0.7) * (i > 2 ? 1 : 0.4)), c = i > 6 && j < 4 ? ((i + j) % 2 ? hex('#c8ccd8') : hex('#2a3a7a')) : j % 2 ? hex('#c8c4c0') : hex('#9a2a2e'); R.pset(x - 4 - i, y - 4 + j + o2 + Math.round(i * 0.15), c); }
}

// el vapor que sale de la alcantarilla: bocanadas tramadas que suben, se ensanchan y se deshacen
function f_vapor(R, x, y, t) {
  for (let i = 0; i < 7; i++) { const u = (t * 0.32 + i / 7) % 1, px = x + Math.sin(t * 0.8 + i) * 2 + u * 7, py = y - 2 - u * 34, r = 2 + u * 5, a = (1 - u) * 0.55;
    for (let j = -Math.ceil(r); j <= Math.ceil(r); j++) for (let k = -Math.ceil(r); k <= Math.ceil(r); k++) { const d = Math.hypot(k, j) / r; if (d > 1) continue; const xx = Math.round(px + k), yy = Math.round(py + j); if (f_um(xx, yy) < a * (1 - d * 0.7)) R.pset(xx, yy, f_mez(R.pget(xx, yy), hex('#7a80a0'), 0.45)); } }
}

// los reflejos del charco: la farola del medio, el semáforo y los destellos rojos y azules, temblando con el agua
function f_charco(R, F, t, ir, ib) {
  R.recorte([146, 162, 192, 168]);
  for (let j = -3; j <= 3; j++) for (let i = -23; i <= 23; i++) { const x = 169 + i, y = 165 + j, d = (i / 24) ** 2 + (j / 4) ** 2; if (d > 0.78) continue; const ond = Math.sin(t * 2.5 + i * 0.7 + j) > 0.6;
    if (Math.abs(i + 9) < 2 + (j + 3) * 0.3 && (j + 30 + Math.floor(t * 3)) % 2 === 0) R.pset(x + (ond ? 1 : 0), y, FC.calido);
    else if (Math.abs(i - 19) < 2 && ond) R.pset(x, y, hex('#c89030'));
    else if (i < -14 && ir > 0.5 && (i + j) % 2 === 0) R.pset(x, y, hex('#c83048'));
    else if (i < -14 && ib > 0.5 && (i + j) % 2 === 0) R.pset(x, y, hex('#3050d8'));
    else if (ond && (i + j * 3) % 7 === 0) R.pset(x, y, hex('#2a2e48')); }
  R.recorte(null);
}

// hojas secas que arrastra el viento, a ras de suelo, de derecha a izquierda, dando vueltas (n hojas entre y0 e y1;
// g = 1: pequeñas; g = 2: las de primer plano, más grandes)
function f_hojasViento(R, t, n, y0, y1, g = 1) {
  const HO = [FC.hojaR, FC.hojaN, FC.hojaA, FC.hojaM];
  for (let k = 0; k < n; k++) { const v = (g === 2 ? 40 : 16) + h(k, 1, 565) * 22, x = Math.round(((h(k, 2, 565) * 380 - t * v) % 380 + 380) % 380 - 30), y = Math.round(y0 + h(k, 3, 565) * (y1 - y0) - Math.abs(Math.sin(t * 2.2 + k)) * (g === 2 ? 5 : 2));
    const c = HO[k % 4], f = Math.floor(t * 6 + k) % 3; R.pset(x, y, c); if (f) R.pset(x + 1, y, f_mez(c, f_K, 0.3)); if (g === 2) { R.pset(x, y + 1, f_mez(c, f_K, 0.2)); if (f === 2) R.pset(x + 1, y - 1, c); } }
}

// el coche patrulla (un todoterreno de 2023 blanco y negro, mirando a la derecha; x: el extremo de atrás, 70 px de largo;
// suelo: donde apoyan las ruedas), con la estrella sin letras en la puerta, el foco, la defensa y los faros encendidos
function f_patrulla(R, x, suelo, t, ir, ib) {
  const { rect, pset, disco, linea } = R, Ng = hex('#16181e'), NgL = hex('#3a3e4a'), Bl = hex('#c8ccd8'), BlL = hex('#e8ecf4'), BlS = hex('#8a8ea0');
  for (let i = -2; i <= 72; i++) pset(x + i, suelo, hex('#0e0f14')); rect(x + 2, suelo - 1, x + 68, suelo - 1, hex('#0e0f14'));
  // la caja de abajo: negra atrás y delante, blanca en las puertas
  rect(x, suelo - 18, x + 70, suelo - 5, f_K);
  for (let y = suelo - 17; y <= suelo - 6; y++) for (let xx = x + 1; xx <= x + 69; xx++) { const blanco = xx > x + 19 && xx < x + 49; let c = blanco ? Bl : Ng; if (y === suelo - 17) c = blanco ? BlL : NgL; else if (y > suelo - 9) c = blanco ? BlS : f_mez(Ng, f_K, 0.3); pset(xx, y, c); }
  rect(x + 1, suelo - 12, x + 69, suelo - 12, hex('#2a4a9a'));
  // la cabina: techo blanco, lunas oscuras con reflejo, montantes negros
  rect(x + 4, suelo - 28, x + 54, suelo - 18, f_K); for (let y = suelo - 27; y <= suelo - 18; y++) { const f = suelo - 27 - y; for (let xx = x + 5; xx <= x + 53 + Math.round((y - suelo + 27) * 0.9); xx++) pset(xx, y, Bl); }
  for (let y = suelo - 25; y <= suelo - 19; y++) { const fin = x + 51 + Math.round((y - suelo + 25) * 0.9); for (let xx = x + 7; xx <= fin; xx++) { if (xx === x + 20 || xx === x + 21 || xx === x + 36) { pset(xx, y, Ng); continue; } pset(xx, y, (xx - x + (y - suelo) * 2) % 17 < 2 ? FC.vidrioL : FC.vidrioN); } }
  rect(x + 5, suelo - 27, x + 53, suelo - 27, BlL); linea(x + 54, suelo - 27, x + 62, suelo - 18, f_K); linea(x + 53, suelo - 26, x + 60, suelo - 19, Bl);
  rect(x + 52, suelo - 21, x + 54, suelo - 19, Ng); rect(x + 50, suelo - 26, x + 51, suelo - 25, hex('#a8acb4'));
  rect(x + 12, suelo - 34, x + 12, suelo - 28, hex('#2a2c34')); rect(x + 16, suelo - 32, x + 16, suelo - 28, hex('#2a2c34'));
  // la estrella dorada (sin letras), las manetas y la línea de las puertas
  { const sx = x + 41, sy = suelo - 14; disco(sx, sy, 3, hex('#8a6a20')); disco(sx, sy, 2, hex('#d8b040')); pset(sx, sy - 2, hex('#fff0a0')); pset(sx - 2, sy - 1, hex('#fff0a0')); pset(sx + 2, sy - 1, hex('#fff0a0')); pset(sx, sy, hex('#fff0a0')); }
  rect(x + 35, suelo - 17, x + 35, suelo - 6, BlS); for (const hx of [x + 26, x + 44]) rect(hx, suelo - 15, hx + 2, suelo - 15, f_K);
  // la defensa delantera, los faros encendidos y los pilotos
  rect(x + 69, suelo - 16, x + 72, suelo - 4, f_K); for (let y = suelo - 15; y <= suelo - 5; y += 2) rect(x + 70, y, x + 71, y, hex('#3a3c44'));
  rect(x + 66, suelo - 16, x + 68, suelo - 14, hex('#fffce8')); pset(x + 68, suelo - 15, hex('#ffffff')); rect(x, suelo - 16, x + 1, suelo - 13, hex('#c81a1a')); pset(x, suelo - 15, hex('#ff6a5a'));
  // las ruedas con sus llantas
  for (const wx of [x + 14, x + 56]) { disco(wx, suelo - 5, 7, f_K); disco(wx, suelo - 5, 6, hex('#141418')); disco(wx, suelo - 5, 3, hex('#3a3e48')); pset(wx - 1, suelo - 6, hex('#8a8e98')); pset(wx, suelo - 5, hex('#1a1c22')); for (let a = 0; a < 5; a++) pset(Math.round(wx + Math.cos(a * 1.26) * 2), Math.round(suelo - 5 + Math.sin(a * 1.26) * 2), hex('#6a6e78')); }
  // la carcasa del puente de luces (las luces, en f_puenteLuces, después del tinte)
  rect(x + 18, suelo - 31, x + 42, suelo - 28, f_K); rect(x + 19, suelo - 30, x + 41, suelo - 29, hex('#2a2c34'));
}

// las luces del puente: la mitad roja y la azul, con su destello en cruz cuando golpean (va después del tinte)
function f_puenteLuces(R, x, suelo, t, ir, ib) {
  const { rect, pset } = R, y = suelo - 30;
  rect(x + 19, y, x + 29, y + 1, ir > 0.5 ? hex('#ff4a4a') : hex('#7a1a22')); rect(x + 31, y, x + 41, y + 1, ib > 0.5 ? hex('#5a8aff') : hex('#1a2a6a'));
  if (ir > 0.5) { rect(x + 21, y, x + 27, y, hex('#ffd0c8')); for (let i = 1; i <= 6; i++) { if (f_um(x + 24 - i, y) < 1 - i / 7) pset(x + 18 - i, y + 1, hex('#ff6a6a')); pset(x + 24, y - i, i < 4 ? hex('#ff9a9a') : hex('#c83a4a')); } }
  if (ib > 0.5) { rect(x + 33, y, x + 39, y, hex('#d0e0ff')); for (let i = 1; i <= 6; i++) { if (f_um(x + 36 + i, y) < 1 - i / 7) pset(x + 42 + i, y + 1, hex('#6a8aff')); pset(x + 36, y - i, i < 4 ? hex('#9ab8ff') : hex('#3a5ac8')); } }
}

// la cámara 'cerca' de la calle: la calle desenfocada detrás (capa fija con desenfoque y trama, pintada una vez) y, en
// cada fotograma, los discos de luz (farolas, ventanas, el puente de luces que late), las hojas borrosas que caen y el
// móvil grande con su pantalla
let f_cercaCache = null;

function f_calleCerca(R, t, o) {
  if (!f_cercaCache) { const b = R.nuevo(), prev = R.usar(b); f_cercaFondo(R); R.usar(prev); f_cercaCache = b; }
  R.copiar(f_cercaCache);
  const [ir, ib] = o.sirena === false ? [0, 0] : f_destellos(t);
  // los discos de luz desenfocados: farolas y ventanas (cálidos, quietos, con un leve temblor) y el puente de luces
  for (const [x, y, r, c, a] of [[26, 58, 12, hex('#ffd890'), 0.55], [262, 92, 10, hex('#ffd890'), 0.5], [236, 76, 6, hex('#f0b060'), 0.4], [296, 74, 6, hex('#f0b060'), 0.4], [248, 112, 5, hex('#e8a050'), 0.35], [92, 70, 7, hex('#f0b060'), 0.35], [302, 124, 7, hex('#ffd890'), 0.4]])
    f_bokeh(R, x, y + Math.sin(t * 0.7 + x) * 0.4, r, c, a);
  f_bokeh(R, 30, 100, 15, hex('#ff3a4a'), 0.25 + 0.6 * ir); f_bokeh(R, 68, 98, 15, hex('#3a6aff'), 0.25 + 0.6 * ib);
  // el reflejo de las luces en el suelo mojado de delante
  for (let y = 152; y < 180; y++) for (let x = 0; x < 110; x++) { const w = (1 - x / 110) * 0.5 * (1 - (y - 152) / 40); const q = f_um(x, y); if (q < w * ir) R.pset(x, y, f_mez(R.pget(x, y), hex('#ff3a4a'), 0.35)); else if (q < w * ib * 1.1 && x > 30) R.pset(x, y, f_mez(R.pget(x, y), hex('#3a6aff'), 0.35)); }
  // hojas desenfocadas que caen despacio, en manchas tramadas
  for (let k = 0; k < 5; k++) { const u = (t * (0.05 + k * 0.012) + h(k, 1, 570)) % 1, x = Math.round(h(k, 2, 570) * 300 + 10 + Math.sin(t * 1.3 + k) * 8), y = Math.round(-8 + u * 196); if ((x > 104 && x < 216) || (x > 262 && y < 56)) continue; f_bokeh(R, x, y, 3, [FC.hojaN, FC.hojaR, FC.hojaA][k % 3], 0.55); }
  const r = { encuadre: 'calle', camara: 'cerca', suelo: 170, libre: [14, 100], libre2: [214, 270], patrulla: [40, 104] };
  if (o.movil !== false) { const m = c_movil(R, 160, 212, t, { escala: 12.5, desenfoque: o.desenfoque ?? 1, salta: o.salta ?? 1, color: o.color, luz: o.luz, borde: ir > ib ? [hex('#ff3a4a'), ir * 0.5] : [hex('#3a6aff'), ib * 0.5] }); Object.assign(r, { pantalla: m.pantalla, luz: m.luz, disco: m.r, movil: [110, 24, 210, 212] }); }
  return r;
}

// un disco de luz desenfocado (bokeh): relleno suave con el borde más brillante y un velo alrededor, tramado
function f_bokeh(R, cx, cy, r, c, a) {
  if (a <= 0) return;
  for (let j = -r - 2; j <= r + 2; j++) for (let i = -r - 2; i <= r + 2; i++) { const x = Math.round(cx + i), y = Math.round(cy + j); if (x < 0 || x > 319 || y < 0 || y > 179) continue; const d = Math.hypot(i, j);
    const f = d <= r ? (d > r - 1.5 ? 0.9 : 0.55 + (h(Math.round(d), 0, 572) - 0.5) * 0.08) * a : d < r + 2 ? (1 - (d - r) / 2) * 0.22 * a : 0; if (f <= 0.02) continue; R.pset(x, y, f_mez(R.pget(x, y), c, Math.min(1, f))); }
}

// la calle que se ve detrás del móvil, mirando hacia arriba: cielo, la luna, los tejados con ventanas encendidas, las
// farolas, el coche patrulla grande a la izquierda y el suelo mojado; luego se desenfoca (caja de 2 px, dos veces) y se
// trama a pocos tonos para que siga siendo pixel art
function f_cercaFondo(R) {
  const { rect, disco, pset } = R, B = R.buf;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const p = y / 120; B[y * 320 + x] = p < 0.3 ? FC.cielo0 : p < 0.55 ? FC.cielo1 : p < 0.8 ? FC.cielo2 : FC.cielo3; }
  disco(232, 50, 7, FC.luna); disco(234, 49, 3, FC.lunaM);
  // los tejados y las fachadas de la izquierda y la derecha, con ventanas encendidas
  rect(0, 46, 104, 150, hex('#2a1c22')); rect(0, 46, 104, 50, hex('#4a3a3a'));
  for (let x = 8; x < 100; x += 16) for (const y of [60, 80]) rect(x, y, x + 6, y + 10, h(x, y, 575) < 0.5 ? FC.calidoS : hex('#1a2040'));
  rect(212, 64, 319, 150, hex('#3a2220')); rect(212, 64, 319, 68, hex('#5a4a44'));
  for (let x = 222; x < 316; x += 18) for (const y of [76, 98]) rect(x, y, x + 7, y + 12, (x + y) % 3 ? FC.calido : hex('#1a2040'));
  rect(212, 118, 319, 146, FC.interior); rect(212, 116, 319, 118, hex('#1e3a2e'));
  // las farolas
  rect(25, 62, 27, 160, FC.hierro); rect(261, 96, 263, 160, FC.hierro);
  // el coche patrulla grande a la izquierda (más cerca), con el puente de luces
  rect(-4, 108, 102, 156, hex('#16181e')); rect(14, 110, 74, 132, hex('#c8ccd8')); rect(18, 112, 70, 124, FC.vidrioN); rect(20, 96, 78, 104, hex('#2a2c34')); rect(22, 98, 48, 102, hex('#8a1a22')); rect(50, 98, 76, 102, hex('#1a2a8a'));
  rect(14, 134, 74, 154, hex('#d0d4e0')); disco(40, 160, 12, f_K);
  // el suelo mojado
  for (let y = 156; y < 180; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = (x + y * 3) % 11 < 2 ? FC.asfaltoL : FC.asfalto;
  rect(120, 150, 200, 158, FC.aceraS);
  // el desenfoque: caja horizontal y vertical, dos veces
  const tmp = new Uint32Array(57600), canal = (c, s) => (c >> s) & 255;
  for (let pas = 0; pas < 2; pas++) for (const dir of [0, 1]) { tmp.set(B);
    for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { let r = 0, g = 0, bb = 0, n = 0; for (let k = -3; k <= 3; k++) { const xx = dir ? x : Math.min(319, Math.max(0, x + k)), yy = dir ? Math.min(179, Math.max(0, y + k)) : y, c = tmp[yy * 320 + xx]; r += canal(c, 0); g += canal(c, 8); bb += canal(c, 16); n++; }
      B[y * 320 + x] = (0xff000000 | (Math.round(bb / n) << 16) | (Math.round(g / n) << 8) | Math.round(r / n)) >>> 0; } }
  // la trama a pocos tonos (pasos de 14 por canal)
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const c = B[y * 320 + x], q = f_um(x, y) * 14, s = (v) => Math.min(255, Math.floor((v + q) / 14) * 14); B[y * 320 + x] = (0xff000000 | (s(canal(c, 16)) << 16) | (s(canal(c, 8)) << 8) | s(canal(c, 0))) >>> 0; }
}

// p_cajaDetalle: el detalle del cartón de c_caja a escala 2 o más (frente X0–X1, Y0–Y1): la mitad de abajo en sombra
// tramada, el canto de arriba gastado y deshilachado, la esquina de abajo chafada, una rozadura en diagonal y, a escala 3
// o más y en los tonos impares, el cerco de una taza
function p_cajaDetalle(R, X0, Y0, X1, Y1, s, base, L, S, D, tono) {
  const hh = Y1 - Y0;
  for (let yy = Y0 + 2; yy < Y1; yy++) { const f = (yy - Y0) / hh; if (f < 0.6) continue;
    for (let xx = X0 + 2; xx < X1 - 1; xx++) if (f > 0.84 || (xx + yy) % 2 === 0) R.pset(xx, yy, a_osc(R.pget(xx, yy), 0.92)); }
  for (let xx = X0 + 2; xx < X1 - 1; xx++) { const r = h(xx, 41, tono); if (r < 0.22) R.pset(xx, Y0 + 1, L); else if (r > 0.9) R.pset(xx, Y0 + 1, a_osc(base, 0.86)); }
  const q = Math.max(2, Math.round(s * 0.9));
  for (let k = 0; k < q; k++) { R.pset(X0 + 1 + k, Y1 - q + k, a_mez(base, L, 0.6)); R.pset(X0 + 1 + k, Y1 - q + k + 1, S); }
  R.linea(X1 - 2, Y0 + Math.round(1.5 * s), X1 - 1 - q, Y0 + Math.round(1.5 * s) + q, a_osc(base, 0.8));
  const rx = Math.round(X0 + (2.2 + (tono % 3)) * s), ry = Math.round(Y1 - 2.4 * s);
  R.linea(rx, ry, rx + Math.round(1.6 * s), ry - Math.round(0.6 * s), a_osc(base, 0.84)); R.linea(rx + 1, ry + 1, rx + Math.round(1.2 * s), ry + 1 - Math.round(0.4 * s), a_mez(base, L, 0.5));
  if (s >= 3 && tono % 2 === 1) for (let a = 0; a < 6.28; a += 0.25) { const px = Math.round(X1 - 3.2 * s + Math.cos(a) * 1.4 * s), py = Math.round(Y0 + 3.6 * s + Math.sin(a) * 0.9 * s); if (h(px, py, 45) < 0.7) R.pset(px, py, a_osc(base, 0.78)); }
}

// p_estantesCerca: las estanterías de detrás de la cámara cerca (x 0–273, tres baldas desde y 26, cada 30 px; la de
// abajo la corta el tablero): la trasera oscura de chapa perforada, cajas grandes de cartón de cinco tonos (p_cajaEstante),
// grupos de archivadores de anillas con su lomo y su agujero, fardos de papel atados con cordel, un hueco en la balda de
// arriba (x 100–126) por el que se ve el pasillo de detrás con su estantería lejana, y las baldas con canto de luz; todo
// velado un poco hacia el gris de la pared (están más lejos que la mesa)
function p_estantesCerca(R) {
  const TON = [C.carton, hex('#c4a676'), hex('#a8885c'), hex('#d4cab0'), hex('#b4966a')];
  for (let lv = 0; lv < 3; lv++) {
    const yT = 26 + lv * 30, yB = yT + 29;
    for (let y = yT + 3; y <= Math.min(100, yB); y++) for (let x = 0; x < 274; x++) R.pset(x, y, (x % 4 === 2 && y % 4 === 1) ? hex('#1a1c20') : a_mez(hex('#26282c'), hex('#34373d'), (y - yT) / 30 * 0.7 + h(x >> 2, y, 60) * 0.2));
    let x = 3 + lv * 5, k = lv * 11 + 3;
    while (x < 268) {
      if (lv === 0 && x + 20 > 98 && x < 128) { x = 128; k++; continue; }
      const r = h(k, lv, 61), resta = 270 - x;
      if (r < 0.13 && resta > 18) {   // archivadores de anillas
        const nb = 3 + Math.floor(h(k, 63) * 3), cols = [hex('#2a3a6a'), hex('#6a2a2e'), hex('#2e4a34'), hex('#1e1e24'), hex('#5a5a62')];
        for (let b = 0; b < nb && x + 6 < 270; b++) { const c = cols[(k + b) % 5], bt = yT + 5 + ((k + b) % 3); R.rect(x, bt, x + 5, yB, c); R.rect(x, bt, x, yB, a_mez(c, hex('#ffffff'), 0.25)); R.rect(x + 5, bt, x + 5, yB, a_osc(c, 0.6));
          R.rect(x + 1, bt + 4, x + 4, bt + 9, C.papel); R.rect(x + 1, bt + 9, x + 4, bt + 9, C.papelS); R.rect(x + 2, bt + 6, x + 3, bt + 6, hex('#8a8a92')); R.disco(x + 2.5, yB - 6, 1.2, a_osc(c, 0.4)); x += 6; }
        x += 2; k++; continue;
      }
      if (r < 0.22 && resta > 24) {   // un fardo de papeles atado con cordel
        const hh = 9 + Math.floor(h(k, 64) * 6);
        for (let j = 0; j < hh; j++) { const off = Math.round((h(k, j, 65) - 0.5) * 3); R.rect(x + off, yB - j, x + 20 + off, yB - j, j % 2 ? C.papel : C.papelS); R.pset(x + off, yB - j, hex('#a8a090')); }
        R.rect(x + 7, yB - hh + 1, x + 7, yB, hex('#8a6a3a')); R.rect(x + 14, yB - hh + 1, x + 14, yB, hex('#8a6a3a')); R.rect(x + 5, yB - hh, x + 16, yB - hh, hex('#8a6a3a'));
        x += 24; k++; continue;
      }
      if (resta < 14) break;
      const w = Math.min(resta - 2, 22 + Math.floor(h(k, 62) * 10)), hh = 20 + Math.floor(h(k, 66) * 6);
      p_cajaEstante(R, x, yB - hh, x + w - 1, yB, TON[Math.floor(h(k, 67) * 5)], k);
      x += w + 1 + (h(k, 68) < 0.3 ? 2 : 0); k++;
    }
    // la balda con su canto de luz, sus agujeros y la sombra que echa
    R.rect(0, yT, 273, yT + 2, hex('#7a8088')); R.rect(0, yT, 273, yT, hex('#b6bcc4')); R.rect(0, yT + 3, 273, yT + 3, hex('#16181c'));
    for (let xx = 6; xx < 274; xx += 9) R.pset(xx, yT + 1, hex('#4a5058'));
  }
  // el hueco de la balda de arriba: el pasillo de detrás, con su estantería lejana, su suelo y el tubo del techo
  for (let y = 30; y <= 55; y++) for (let x = 100; x <= 126; x++) {
    let c = y < 33 ? hex('#5a5e64') : y > 50 ? (h(x, y, 69) < 0.2 ? hex('#3a3e48') : hex('#454956')) : hex('#3a3d44');
    if (y >= 34 && y <= 49) { const f = (y - 34) % 5, col = Math.floor((x - 100) / 4); c = f === 0 ? hex('#7a8088') : [C.carton, hex('#c8a878'), hex('#a8885c'), hex('#d4cab0')][(col + y) % 4]; if ((x - 100) % 4 === 3 || f === 1) c = a_osc(c, 0.7); c = a_mez(c, hex('#6a6e74'), 0.45); }
    R.pset(x, y, c);
  }
  R.rect(104, 31, 122, 31, hex('#c8d4d0'));
  // el velo de lejanía
  for (let y = 26; y <= 100; y++) for (let x = 0; x < 274; x++) if (a_BAYER[(y & 3) * 4 + (x & 3)] < 0.35) R.pset(x, y, a_mez(R.pget(x, y), hex('#5a6068'), 0.22));
}

// p_cajaEstante: una caja de archivo grande en la estantería de la cámara cerca (x0–x1, y0–y1): la tapa con su reborde
// y su sombra, el frente de cartón con las ondas, cantos de luz y de sombra, el asa troquelada, la etiqueta con renglones
// y código de barras, a veces la cinta roja o una pegatina de color, una rozadura y la sombra de abajo
function p_cajaEstante(R, x0, y0, x1, y1, base, k) {
  const L = a_mez(base, hex('#fff6e0'), 0.28), S = a_osc(base, 0.74), D = a_osc(base, 0.5), cx = (x0 + x1) >> 1;
  R.rect(x0, y0, x1, y1, base);
  for (let x = x0 + 2; x < x1 - 1; x++) if ((x + k) % 3 === 0) R.rect(x, y0 + 4, x, y1 - 1, a_osc(base, 0.95));
  R.rect(x0 - 1, y0, x1 + 1, y0, L); R.rect(x0 - 1, y0 + 1, x1 + 1, y0 + 2, a_mez(base, L, 0.4)); R.rect(x0, y0 + 3, x1, y0 + 3, S);
  R.rect(x0, y0 + 4, x0, y1, a_mez(base, L, 0.5)); R.rect(x1, y0 + 4, x1, y1, S); R.rect(x1 - 1, y0 + 4, x1 - 1, y1, a_mez(base, S, 0.5));
  for (let y = y1 - 3; y <= y1; y++) for (let x = x0 + 1; x < x1; x++) if ((x + y) % 2 === 0 || y === y1) R.pset(x, y, a_osc(R.pget(x, y), 0.86));
  R.rect(cx - 4, y0 + 6, cx + 3, y0 + 7, D); R.rect(cx - 4, y0 + 8, cx + 3, y0 + 8, L); R.rect(cx - 3, y0 + 6, cx + 2, y0 + 6, hex('#140e0a'));
  const lw = Math.min(7, ((x1 - x0) >> 1) - 3), ly = y0 + 11;
  R.rect(cx - lw, ly, cx + lw, ly + 6, C.papel); R.rect(cx - lw, ly + 7, cx + lw, ly + 7, C.papelS); R.rect(cx + lw + 1, ly + 1, cx + lw + 1, ly + 7, a_osc(base, 0.7));
  R.rect(cx - lw + 2, ly + 2, cx + lw - 3, ly + 2, hex('#8a8a90')); R.rect(cx - lw + 2, ly + 4, cx + lw - 5 - (k % 3), ly + 4, hex('#a4a4aa'));
  for (let x = cx + lw - 4; x <= cx + lw - 1; x++) if (h(x, k, 46) < 0.6) R.rect(x, ly + 5, x, ly + 6, hex('#3a3a40'));
  if (h(k, 47) < 0.28) { R.rect(x0 + 3, y0 + 1, x0 + 4, y1, hex('#b03a30')); R.rect(x0 + 3, y0 + 1, x0 + 3, y1, hex('#d05a4a')); }
  else if (h(k, 48) < 0.4) R.disco(x1 - 4, y1 - 6, 1.5, [hex('#3a6ab8'), hex('#d8b030'), hex('#4a9a5a'), hex('#c84a8a')][k % 4]);
  if (h(k, 49) < 0.5) R.linea(x0 + 3, y1 - 6, x0 + 7, y1 - 8, a_osc(base, 0.82));
  R.pset(x1, y0 + 4, D); R.pset(x0 + 1, y1 - 1, D);
}

// p_cantoMadera: el canto de la mesa de la cámara cerca (y 150–179, en el fondo fijo): el borde redondeado con su brillo
// y sus golpes, el frente de madera con vetas y nudos, el cajón con su ranura, el tirador y la cerradura, dos tornillos,
// una nota adhesiva con trazos (sin letras), el cable del monitor que baja por el canto y la sombra del suelo abajo
function p_cantoMadera(R) {
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) {
    let c;
    if (y === 150) c = h(x, 150, 31) < 0.06 ? hex('#f0c08a') : h(x, 150, 32) < 0.05 ? hex('#a87444') : hex('#d8a46a');
    else if (y === 151) c = hex('#b8844e'); else if (y === 152) c = hex('#7a5232');
    else { const v = h(x >> 4, y >> 1, 30) * 0.5 + Math.sin(x * 0.03 + y * 0.5 + h(0, y >> 1) * 4) * 0.25; c = v > 0.5 ? hex('#7e5434') : v < 0.05 ? hex('#4e321e') : hex('#664428');
      if (y === 153) c = a_osc(c, 0.7); if (y > 172) c = a_osc(c, 0.8 - (y - 172) * 0.03); if (h(x, y, 33) < 0.03) c = a_osc(c, 0.85); }
    R.pset(x, y, c);
  }
  // nudos de la madera
  for (const [nx, ny] of [[44, 160], [236, 170], [292, 158]]) for (let a = 0; a < 6.28; a += 0.3) { R.pset(Math.round(nx + Math.cos(a) * 4), Math.round(ny + Math.sin(a) * 1.5), hex('#4e321e')); R.pset(Math.round(nx + Math.cos(a) * 2), Math.round(ny + Math.sin(a) * 0.8), hex('#3e2614')); }
  // el cajón: ranura, frente un poco más claro, tirador metálico y la cerradura
  R.rect(110, 156, 210, 156, hex('#3a2414')); R.rect(110, 157, 210, 157, hex('#8a6040')); R.rect(110, 156, 110, 176, hex('#3a2414')); R.rect(210, 156, 210, 176, hex('#3a2414')); R.rect(111, 157, 111, 176, hex('#8a6040'));
  R.rect(110, 162, 210, 162, hex('#3a2414')); R.rect(110, 163, 210, 163, hex('#8a6040'));
  R.rect(150, 166, 170, 168, hex('#c8ccd4')); R.rect(150, 166, 170, 166, hex('#eef0f4')); R.rect(150, 168, 170, 169, hex('#6a6e78')); R.rect(148, 167, 149, 168, hex('#8a8e98')); R.rect(171, 167, 172, 168, hex('#8a8e98'));
  R.disco(160, 159, 1.6, hex('#c8a040')); R.pset(160, 159, hex('#2a1a0e')); R.pset(160, 160, hex('#2a1a0e'));
  for (const tx of [116, 204]) { R.pset(tx, 159, hex('#9a9ea8')); R.pset(tx + 1, 159, hex('#5a5e68')); R.pset(tx, 160, hex('#5a5e68')); }
  // la nota adhesiva amarilla pegada en el canto (trazos, sin letras)
  R.rect(228, 156, 240, 166, hex('#f0d860')); R.rect(228, 156, 240, 157, hex('#e0c040')); R.rect(229, 167, 241, 167, hex('#3e2614'));
  R.linea(230, 160, 237, 160, hex('#6a5a30')); R.linea(230, 163, 235, 162, hex('#6a5a30')); R.pset(240, 166, hex('#fff0a0'));
  // el cable del monitor que baja por el canto
  for (let y = 150; y < 180; y++) { const x = Math.round(270 + Math.sin(y * 0.18) * 1.5); R.pset(x, y, hex('#1a1a1e')); R.pset(x + 1, y, hex('#3a3a42')); }
}

// p_cantoHoja: la hoja que cuelga por el canto de la mesa (cámara cerca), con renglones y una franja negra, que se mece
function p_cantoHoja(R, t) {
  const ond = Math.round(Math.sin(t * 1.4) * 1);
  R.poligono([[78, 149], [104, 149], [103 + ond, 166], [80 + ond, 167]], C.papel); R.linea(80 + ond, 167, 103 + ond, 166, C.papelS);
  for (let y = 153; y < 165; y += 3) R.linea(82 + ond * (y - 149) / 17, y, 100 + ond * (y - 149) / 17, y, y === 159 ? C.tachon : hex('#9a9aa2'));
  for (let y = 150; y < 170; y++) if (y % 2 === 0) R.pset(105 + ond, y, hex('#3a2414'));
}

// p_cajaVuelca: la caja de la mesa que se vuelca (archivo, o.vuelca v 0–1; (cx, cy) la base de la caja, s su escala).
// La caja (sin tapa, con la boca abierta) se pinta derecha en un búfer aparte y se copia girada sobre su canto de abajo:
// cae acelerando (v 0–0,5) hacia la izquierda (o.vuelcaDir 1: a la derecha), da un bote y levanta polvo (v 0,5–0,66); la
// tapa queda tumbada detrás. Desde v 0,42, por la boca salen cinco carpetas y cuatro hojas sueltas que resbalan y se
// desparraman por el tablero (las hojas, más lejos y revoloteando)
const P_VUELCA = { general: { tab: [130, 137], esc: 1.1, lim: [104, 216], abre: 4.4 }, cerca: { tab: [112, 142], esc: 2.6, lim: [30, 290], abre: 5.6 } };

function p_cajaVuelca(R, cx, cy, t, s, v, o, cam) {
  const m = a_mem(R), dir = (o.vuelcaDir ?? -1) < 0 ? -1 : 1, KEY = hex('#ff00ff'), KS = a_osc(KEY, 0.6), P = P_VUELCA[cam];
  if (!m.vbuf) m.vbuf = R.nuevo();
  const BX = 160, BY = 120, x0 = Math.floor(BX - 11 * s), x1 = Math.ceil(BX + 11 * s), y0 = Math.max(0, Math.floor(BY - 19 * s)), y1 = Math.min(179, BY + Math.ceil(2 * s));
  const prev = R.usar(m.vbuf), B = R.buf;
  for (let y = y0; y <= y1; y++) B.fill(KEY, y * 320 + x0, y * 320 + x1 + 1);
  c_caja(R, BX, BY, t, { abre: 1, escala: s, escudo: o.escudo, contenido: v < 0.46, sinTapa: true, tono: o.tono, cinta: o.cinta });
  R.usar(prev);
  // el ángulo: cae acelerando, rebota un poco y se asienta
  const cae = Math.min(1, v / 0.5), bote = v > 0.5 && v < 0.66 ? Math.sin((v - 0.5) / 0.16 * Math.PI) * 0.13 : 0;
  const ang = (cae * cae * Math.PI / 2 - bote) * (dir < 0 ? 1 : -1), ca = Math.cos(ang), sa = Math.sin(ang);
  const psx = BX + dir * 8 * s, psy = BY, pdx = Math.round(cx + dir * 8 * s), pdy = Math.round(cy);
  // la tapa, tumbada en el tablero detrás (del lado contrario al que cae)
  const lw = Math.round(8.6 * s), lx = Math.round(cx - dir * 5 * s), ly = Math.round(cy - 3 * s), lt = Math.max(2, Math.round(1.6 * s)), lb = Math.max(1, Math.round(0.9 * s));
  const base = [C.carton, hex('#c8a878'), hex('#a8885c'), hex('#d4cab0'), hex('#b4966a'), C.cartonL][(o.tono ?? 0) % 6];
  R.rect(lx - lw + 1, ly + 1, lx + lw + 1, ly + 1, a_osc(R.pget(lx, ly + 1) || hex('#6a4428'), 0.6));
  R.poligono([[lx - lw + lb + 0.5, ly - lt - lb + 0.5], [lx + lw - lb + 0.5, ly - lt - lb + 0.5], [lx + lw + 0.5, ly - lb + 0.5], [lx - lw + 0.5, ly - lb + 0.5]], a_mez(base, hex('#fff6e0'), 0.3));
  R.rect(lx - lw, ly - lb, lx + lw, ly, a_mez(base, hex('#fff6e0'), 0.1)); R.rect(lx - lw, ly, lx + lw, ly, a_osc(base, 0.6));
  if (s >= 2) for (let xx = lx - lw + 3; xx < lx + lw - 2; xx += Math.round(3 * s)) R.pset(xx, ly - lb - (lt >> 1), a_osc(base, 0.9));
  // las esquinas del rectángulo de la caja (con el contenido que asoma) giradas: el recuadro de destino
  let mx0 = 1e9, mx1 = -1e9, my0 = 1e9, my1 = -1e9;
  for (const [qx, qy] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1]]) { const dx = qx - psx, dy = qy - psy, X = pdx + dx * ca + dy * sa, Y = pdy - dx * sa + dy * ca; mx0 = Math.min(mx0, X); mx1 = Math.max(mx1, X); my0 = Math.min(my0, Y); my1 = Math.max(my1, Y); }
  // la sombra de la caja en el tablero (bajo lo que ocupa)
  const sx0 = Math.max(0, Math.floor(Math.min(pdx, pdx + dir * 16 * s * Math.min(1, Math.abs(sa) + 0.6)))), sx1 = Math.min(319, Math.ceil(Math.max(pdx - dir * 16 * s * (1 - Math.abs(sa)), pdx + dir * 10 * s * Math.abs(sa))));
  for (let k = 1; k <= Math.max(1, Math.round(s)); k++) for (let x = Math.min(sx0, sx1); x <= Math.max(sx0, sx1); x++) if ((x + k) % 2 === 0 || k === 1) R.pset(x + 1, pdy + k, a_osc(R.pget(x + 1, pdy + k), 0.6));
  // la copia girada
  for (let Y = Math.max(0, Math.floor(my0)); Y <= Math.min(179, Math.ceil(my1)); Y++) for (let X = Math.max(0, Math.floor(mx0)); X <= Math.min(319, Math.ceil(mx1)); X++) {
    const dx = X + 0.5 - pdx, dy = Y + 0.5 - pdy, sx = Math.floor(psx + dx * ca - dy * sa), sy = Math.floor(psy + dx * sa + dy * ca);
    if (sx < x0 || sx > x1 || sy < y0 || sy > y1) continue;
    const c = B[sy * 320 + sx]; if (c === KEY || c === KS) continue;
    R.pset(X, Y, c);
  }
  // ya tumbada: el canto de la boca con su luz y dos hojas que se quedan a medio salir
  if (v >= 0.5) { const bx = Math.round(cx + dir * 18 * s), tp = Math.max(2, Math.round(3 * s));
    R.linea(bx, Math.round(cy - 16 * s) + 1, bx, cy - 1, a_mez(base, hex('#fff6e0'), 0.4));
    for (const [f, lg] of [[0.3, 1.2], [0.62, 0.8]]) { const yy = Math.round(cy - 16 * s * f), x0h = bx - (dir < 0 ? Math.round(lg * 3 * s) : -1), x1h = bx + (dir < 0 ? 1 : Math.round(lg * 3 * s));
      R.rect(Math.min(x0h, x1h), yy, Math.max(x0h, x1h), yy + Math.max(1, Math.round(s * 0.6)), C.papel); R.rect(Math.min(x0h, x1h), yy + Math.max(1, Math.round(s * 0.6)), Math.max(x0h, x1h), yy + Math.max(1, Math.round(s * 0.6)), C.papelS); }
    if (s >= 2) R.rect(bx + (dir < 0 ? 1 : -tp), Math.round(cy - 10 * s), bx + (dir < 0 ? tp : -1), Math.round(cy - 9 * s), hex('#c84a3a')); }
  // el polvo del golpe
  if (v > 0.48 && v < 0.8) { const u = (v - 0.48) / 0.32, mxp = Math.round(cx + dir * 18 * s);
    for (let k = 0; k < 14; k++) { const a = h(k, 70) * Math.PI, r = (0.3 + u * 1.2) * (4 + h(k, 71) * 6) * s * 0.5, px = Math.round(mxp - dir * 4 * s + Math.cos(a) * r * 1.6 * (k % 2 ? 1 : -1)), py = Math.round(cy - Math.sin(a) * r * 0.5 - u * 2);
      if (h(k, 72) > u * 0.9) R.pset(px, py, k % 3 ? hex('#d8ccb0') : hex('#b8ac94')); } }
  // las carpetas y las hojas que salen por la boca y se desparraman
  const mxB = cx + dir * (18 * s + 2), myB = cy - 2 * s, [ty0, ty1] = P.tab, e = P.esc;
  const sale = [];
  for (let k = 0; k < 5; k++) sale.push({ v0: 0.42 + k * 0.075, d: 0.2, tx: mxB + dir * (8 + k * P.abre + h(k, 73) * 3) * s * 0.9, ty: ty0 + (ty1 - ty0) * [0.55, 0.15, 0.85, 0.35, 0.7][k], k, hoja: false });
  for (let j = 0; j < 4; j++) sale.push({ v0: 0.5 + j * 0.09, d: 0.26, tx: mxB + dir * (10 + j * P.abre * 1.3) * s, ty: ty0 + (ty1 - ty0) * [0.3, 0.95, 0.05, 0.6][j], k: j + 5, hoja: true });
  sale.sort((a, b) => a.ty - b.ty);   // lo de más atrás, antes
  for (const c of sale) {
    const u = Math.max(0, Math.min(1, (v - c.v0) / c.d)); if (u <= 0) continue;
    const tx = Math.max(P.lim[0], Math.min(P.lim[1], c.tx)), eu = 1 - (1 - u) * (1 - u);
    const x = Math.round(mxB + (tx - mxB) * eu + (c.hoja && u < 1 ? Math.sin(u * 9 + c.k) * 2 * s * 0.5 : 0)), y = Math.round(myB + (c.ty - myB) * eu - Math.sin(u * Math.PI) * (c.hoja ? 5 : 2) * s * 0.5);
    p_carpetaTumbada(R, x, y, c.hoja ? e * 0.6 : e, c.k, c.hoja, u < 1);
  }
}

// p_carpetaTumbada: una carpeta (o una hoja suelta, hoja true) tumbada en el tablero, vista casi de frente: el lomo de
// manila en escorzo, las hojas que asoman por delante, la pestaña de color detrás, una hoja con franja negra que se sale
// y su sombra; vuela (true): sin sombra pegada, algo más alta (aún resbala o revolotea). (x, y) el centro del canto de
// delante; e la escala
function p_carpetaTumbada(R, x, y, e, k, hoja, vuela) {
  const wf = Math.max(3, Math.round(6 * e)), hf = Math.max(2, Math.round(2.2 * e)), sk = Math.round((((k * 37) % 5) - 2) * e * 0.6);
  const man = [hex('#d8b878'), hex('#e0c890'), hex('#c8a868')][k % 3], manS = hex('#a8884e'), manL = hex('#ecd4a0');
  if (!vuela) for (let i = -wf; i <= wf + 1; i++) R.pset(x + i + 1, y + 1, a_osc(R.pget(x + i + 1, y + 1), 0.62));
  if (hoja) {
    R.poligono([[x - wf + sk + 0.5, y - hf + 0.5], [x + wf + sk + 0.5, y - hf + 0.5], [x + wf + 0.5, y + 0.5], [x - wf + 0.5, y + 0.5]], C.papel);
    R.linea(x - wf, y, x + wf, y, C.papelS);
    if (hf >= 3) for (let j = 1; j < hf; j += 2) R.linea(x - wf + 2 + Math.round(sk * (1 - j / hf)), y - j, x + wf - 3 + Math.round(sk * (1 - j / hf)), y - j, j === 1 && k % 2 ? C.tachon : hex('#a4a4aa'));
    return;
  }
  const tabs = [hex('#c84a3a'), hex('#3a6ab8'), hex('#d8b030'), hex('#4a9a5a'), hex('#e0e0e0')];
  const tx = Math.round(x + ((k % 3) - 1) * wf * 0.5 + sk);
  R.rect(tx - Math.max(1, Math.round(e)), y - hf - Math.max(1, Math.round(e * 0.7)), tx + Math.max(1, Math.round(e)), y - hf, tabs[k % 5]);
  R.poligono([[x - wf + sk + 0.5, y - hf + 0.5], [x + wf + sk + 0.5, y - hf + 0.5], [x + wf + 0.5, y + 0.5], [x - wf + 0.5, y + 0.5]], man);
  R.linea(x - wf + sk, y - hf, x + wf + sk, y - hf, manL);
  R.linea(x - wf + 1, y - 1, x + wf - 1, y - 1, C.papel); R.linea(x - wf, y, x + wf, y, manS);
  if (e >= 2) { R.linea(x - wf + 2, y - 2, x + wf - 3, y - 2, C.papelS); R.pset(x + wf, y - 1, manS); }
  // una hoja que se sale por un lado, con su franja negra
  if (k % 2 === 0) { const sd = k % 4 ? 1 : -1, hx0 = sd > 0 ? x + wf - 1 : x - wf - Math.round(3 * e), hx1 = hx0 + Math.round(3 * e) + 1;
    R.rect(hx0, y - hf + 1, hx1, y - 1, C.papel); R.rect(hx0, y - 1, hx1, y - 1, C.papelS); if (hf >= 3) R.rect(hx0 + 1, y - hf + 2, hx1 - 1, y - hf + 2, C.tachon); }
}

// el color de la sombra que la cornisa y el techo en penumbra dejan en la pared crema
const Q_SOMBRA = hex('#5a4a32');

// q_techoChapa: el techo de chapa prensada pintado de ocre oscuro, en penumbra, en el rectángulo (x0, y0)–(x1, y1):
// casetones de w × hh px con su moldura (luz arriba e izquierda, sombra abajo), la roseta del centro y el óxido; más
// oscuro a la izquierda (lejos de las ventanas) y algo más claro a la derecha. Tonos medios: encima va la cifra del año
function q_techoChapa(R, x0, y0, x1, y1, w, hh) {
  const B = hex('#5e5340'), S = hex('#463d2e'), L = hex('#76694f'), D = hex('#382f23'), RO = hex('#857659'), OX = hex('#6a5434');
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const cx = (x + 3) % w, cy = (y + 2) % hh, n = h(x, y, 1591); let c = B;
    if (cx === 0 || cy === 0) c = D; else if (cx === 1 || cy === 1) c = L; else if (cx === w - 1 || cy === hh - 1) c = S;
    else if (Math.abs(cx - (w >> 1)) + Math.abs(cy - (hh >> 1)) <= 1) c = (cx - (w >> 1)) + (cy - (hh >> 1)) < 0 ? RO : S;
    else if (n < 0.05) c = OX;
    const k = x < 170 ? 0.18 : Math.min(0.18, 0.18 - (x - 170) / 150 * 0.3);
    R.pset(x, y, k > 0 ? c_ofMezcla(c, D, k) : c_ofMezcla(c, L, -k));
  }
}

// q_cornisa: la cornisa de madera oscura que va de lado a lado bajo el techo desde y0, a escala s (1 o 1,5): el filete de
// arriba, la gola con su brillo, la fila de dentículos y el filete de abajo; debajo, la línea de sombra en la pared
function q_cornisa(R, y0, s) {
  const P = O52, { rect, pset } = R, e = (v) => y0 + Math.round(v * s), w = Math.round(3 * s), g = Math.max(1, Math.round(1.5 * s));
  rect(0, y0, 319, e(1) - 1, C.k); rect(0, e(1), 319, e(2.4), P.maderaS); rect(0, e(1), 319, e(1), P.madera);
  rect(0, e(2.4) + 1, 319, e(3.4), P.madera); rect(0, e(2.4) + 1, 319, e(2.4) + 1, P.maderaL);
  for (let x = 0; x < 320; x++) if (h(x, 3, 1592) < 0.12) pset(x, e(3) , P.maderaS);
  // los dentículos: bloques con su cara de luz y su hueco oscuro
  const d0 = e(3.4) + 1, d1 = e(5.2);
  rect(0, d0, 319, d1, hex('#2a180e'));
  for (let x = 1; x < 320; x += w + g) { rect(x, d0, x + w - 1, d1, P.madera); rect(x, d0, x, d1, P.maderaL); rect(x, d1, x + w - 1, d1, P.maderaS); }
  rect(0, d1 + 1, 319, e(6.6), P.madera); rect(0, d1 + 1, 319, d1 + 1, P.maderaL); rect(0, e(6.6), 319, e(6.6), P.maderaS);
  rect(0, e(6.6) + 1, 319, e(6.6) + 1, hex('#3a2a1a'));
}

// r_calmaEsquina(x, y): cuánto hay que calmar el despegue de cerca en (x, y) para que la zona de Atom quede como cielo
// de noche tranquilo: 1 a menos de 36 px del centro de la zona (300, 22), y baja suave a 0 a 92 px
function r_calmaEsquina(x, y) { const d = Math.hypot(x - 300, (y - 22) * 1.15); return d < 36 ? 1 : d > 92 ? 0 : ((92 - d) / 56) ** 1.4; }

// la sombra que deja un montón (o una caja) de ancho 2·w sobre un tablero, con la base en y: una franja oscura pegada
// debajo y corrida a la izquierda (la luz viene de arriba a la derecha)
function s_sombraMonton(R, cx, y, w) {
  for (let x = cx - w - 1; x <= cx + w - 2; x++) { if (x < 0 || x > 319) continue; R.pset(x, y + 1, h_mez(R.pget(x, y + 1), C.k, 0.4)); if (x < cx - w + 2) R.pset(x, y, h_mez(R.pget(x, y), C.k, 0.3)); }
}

// LA MESA LARGA DE TRABAJO (x 92–222): la encimera de laminado gris claro (y 129–133: el borde de atrás en sombra, la
// veta suave, las motas y el canto delantero con su brillo), el canto de aluminio (y 134–135), el faldón de chapa
// perforada (y 136–145) con las juntas de sus paneles, la moldura de abajo y la luz que le llega por la derecha, las
// patas de tubo con su pie y su sombra, y un teléfono de sobremesa a la derecha (x 212–221). frente true pinta solo lo
// que va delante de quien está detrás de la mesa (y 134–148: el canto, el faldón y las patas), para repintarlo después
// de los actores; frente false lo pinta todo, con la sombra en la moqueta.
const S_MESA = pal({
  top: '#c2c6cc', topL: '#e4e6ea', topS: '#a4a8b0', veta: '#b2b6be', lejos: '#6e7480',
  canto: '#8c929c', cantoL: '#d8dce2', cantoS: '#4e5460',
  fal: '#5c6474', falL: '#727c8c', falS: '#444b58', falD: '#2a2f3a', agujero: '#3c4250',
  pata: '#8a909a', pataL: '#c4c8d0', pataS: '#4a505a', tel: '#2a2e36', telL: '#4a505c',
});

function s_mesaLarga(R, frente) {
  const { rect, pset } = R, M = S_MESA;
  if (!frente) {
    h_sombra(R, 157, 148, 72, 4, 0.45);
    // la encimera: el borde de atrás, el laminado con su veta y el canto con brillo
    rect(92, 129, 222, 129, M.lejos);
    for (let y = 130; y <= 133; y++) for (let x = 92; x <= 222; x++) {
      const v = Math.sin(x * 0.09 + Math.sin(x * 0.021 + y) * 2.4 + y * 1.3), n = h(x, y, 590);
      pset(x, y, y === 133 ? (n < 0.1 ? M.top : M.topL) : n < 0.05 ? M.topS : v > 0.88 ? M.veta : y === 130 && n < 0.5 ? M.veta : M.top);
    }
    pset(92, 129, M.cantoS); pset(222, 129, M.cantoS);
    // el teléfono de sobremesa (el auricular sobre la base, el teclado de puntos)
    rect(212, 126, 221, 132, C.k); rect(213, 127, 220, 131, M.tel); rect(213, 127, 220, 127, M.telL);
    rect(212, 124, 219, 125, C.k); rect(213, 124, 218, 124, M.telL); pset(212, 126, M.tel); pset(219, 126, M.tel);
    for (let y = 129; y <= 130; y++) for (let x = 214; x <= 218; x += 2) pset(x, y, hex('#6a707c'));
    for (let x = 210; x <= 222; x++) pset(x, 133, h_mez(R.pget(x, 133), C.k, 0.35));
    // el cable del teléfono baja por detrás de la pata hasta la canaleta
    for (let y = 136; y <= 162; y++) pset(224 + (y > 150 ? 1 : 0), y, hex('#1e2028'));
  }
  // el canto de aluminio
  rect(92, 134, 222, 134, M.cantoL); rect(92, 135, 222, 135, M.canto); pset(92, 134, M.canto); pset(222, 134, M.canto);
  // el faldón de chapa perforada, con la sombra del canto arriba, juntas, moldura y la luz de la derecha
  for (let y = 136; y <= 145; y++) for (let x = 96; x <= 218; x++) {
    let c = y === 136 ? M.falD : y === 144 ? M.falL : y === 145 ? M.falS : (x % 3 === 1 && y % 3 === 0 && y < 143) ? M.agujero : M.fal;
    if (c === M.fal && x > 150 && (x + y) % 2 === 0 && h(x >> 2, y, 591) < (x - 150) / 90) c = M.falL;
    pset(x, y, c);
  }
  for (let x = 126; x < 218; x += 31) { rect(x, 137, x, 143, M.falS); rect(x + 1, 137, x + 1, 143, M.falL); }
  // las patas de tubo, con su luz y su pie
  for (const x of [92, 219]) { rect(x, 136, x + 3, 147, M.pata); rect(x + 1, 136, x + 1, 147, M.pataL); rect(x + 3, 136, x + 3, 147, M.pataS); rect(x - 1, 148, x + 4, 148, C.k); rect(x, 148, x + 3, 148, M.pataS); }
}
