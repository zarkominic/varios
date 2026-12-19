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
//     Cámara 'general': la sala entera; los chibis delante de la mesa con los pies en y 150–178 (r.suelo 164); detrás de
//     la mesa, r.detras 136 (asoman cabeza y hombros por encima del tablero: llama a archivoDelante con o.mesa). Cámara
//     'cerca': LA MESA RASANTE Y A ESCALA GRANDE (otra composición): la caja abierta en el centro (x 123–197, y 64–124),
//     una carpeta abierta tachada y otra con el sello delante a la izquierda, el flexo a la izquierda, el monitor al fondo
//     a la derecha (x 210–266), la taza humeante, las estanterías desenfocadas detrás y un pilar de bloques tranquilo a
//     la derecha (la zona de Atom); Atom a escala 2 se asoma por el borde de la mesa en r.atom (suelo y 166); el canto
//     de la mesa lo pinta archivoDelante.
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
// o.cinta (true por omisión): la cinta roja; o.orbe 0–1: las hojas de dentro se levantan un poco, empujadas por la luz.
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
  if (u > 0.45) lid(false);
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
  // el asa troquelada
  const cx = Math.round(x), ay = Y0 + Math.max(2, Math.round(2 * s));
  R.rect(cx - Math.round(2.5 * s), ay, cx + Math.round(2.5 * s), ay + Math.max(0, Math.round(0.8 * s) - 1), D);
  if (s >= 2) R.rect(cx - Math.round(2.5 * s), ay + Math.round(0.8 * s), cx + Math.round(2.5 * s), ay + Math.round(0.8 * s), L);
  // la etiqueta (o el escudo)
  if (o.escudo) a_escudo(R, cx, Math.round(Y0 + 6 * s), Math.max(2, Math.round(2.3 * s)), o.escudo);
  else {
    const lx0 = Math.round(cx - 3.5 * s), lx1 = Math.round(cx + 3.5 * s), ly0 = Math.round(Y0 + 4.2 * s), ly1 = Math.round(Y0 + 7.6 * s);
    R.rect(lx0, ly0, lx1, ly1, C.papel); R.rect(lx0, ly1, lx1, ly1, C.papelS); R.rect(lx1, ly0, lx1, ly1, C.papelS);
    for (let yy = ly0 + Math.max(1, Math.round(s * 0.8)), k = 0; yy < ly1; yy += Math.max(1, Math.round(s * 0.9)), k++) R.rect(lx0 + Math.max(1, Math.round(s * 0.6)), yy, lx1 - Math.max(1, Math.round(s * (0.6 + (k % 3) * 0.7))), yy, k === 1 && s >= 2 ? C.tachon : hex('#8a8a92'));
  }
  // la cinta roja de precinto (vertical, a un lado) y las abolladuras
  if (o.cinta !== false) { const tx = Math.round(x + 5 * s), tw = Math.max(1, Math.round(0.5 * s)) - 1; R.rect(tx, Y0, tx + tw, Y1, hex('#b8322a')); R.rect(tx, Y0, tx, Y1, hex('#d85a4a')); if (u > 0.05 && s >= 2) R.rect(tx, Y0 - tp, tx + tw, Y0, hex('#8a2a22')); }
  if (s >= 1.5) { R.pset(X0 + 1, Y1 - 1, D); R.pset(X1 - 1, Y0 + Math.round(3 * s), S); R.pset(X0 + 2, Y0 + Math.round(6 * s), a_osc(base, 0.85)); }
  if (u <= 0.45) lid(true);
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
//     [236, 142], escala 1,5), la carpeta con el sello rojo de greca (r.carpeta [266, 134, 304, 146]), un cenicero vacío,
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

// la moqueta gastada: tweed de dos tonos, costuras que se alejan hacia el fondo y un camino más claro hacia el pasillo
function a_moqueta(R, y0, y1, cx) {
  for (let y = y0; y <= y1; y++) for (let x = 0; x < 320; x++) {
    const n = h(x, y, 3), camino = Math.max(0, 1 - Math.abs(x - cx) / (18 + (y - y0) * 1.1)) * 0.35;
    let c = n < 0.16 ? C.moquetaS : n > 0.9 ? hex('#5e6370') : C.moqueta;
    if (camino > 0 && h(x, y, 5) < camino) c = hex('#646976');
    const u = (x - cx) / (y - y0 + 14); if (Math.abs(u * 4 - Math.round(u * 4)) < 0.05) c = a_osc(c, 0.82);
    R.pset(x, y, c);
  }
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
  // el orbe y su luz
  const orb = a_orbePos(t, o, cam, G);
  let mapa = null;
  if (apagada) {
    const km = 'mapa-' + cam;
    if (!m[km]) m[km] = cam === 'general'
      ? a_mapa([0.17, 0.21, 0.38], [{ t: 'e', x: 134, y: 134, rx: 34, ry: 12, k: 1.0, c: [1.05, 0.9, 0.62] }, { t: 'c', x: 126, y: 114, a: 0.35, ab: 0.75, l: 34, k: 0.8, c: [0.9, 0.8, 0.55] },
        { t: 'e', x: 200, y: 116, rx: 34, ry: 26, k: 0.75, c: [0.35, 0.55, 0.7] }, { t: 'e', x: 160, y: 104, rx: 22, ry: 26, k: 0.55, c: [0.45, 0.6, 0.5] }, { t: 'e', x: 160, y: 124, rx: 14, ry: 16, k: 0.4, c: [0.5, 0.55, 0.5] }])
      : a_mapa([0.16, 0.2, 0.37], [{ t: 'e', x: 84, y: 134, rx: 62, ry: 22, k: 1.0, c: [1.05, 0.9, 0.62] }, { t: 'c', x: 62, y: 74, a: 0.42, ab: 0.62, l: 80, k: 0.75, c: [0.95, 0.85, 0.6] },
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
  for (let y = 0; y <= 100; y++) for (let x = 0; x < 274; x++) {
    const lv = y < 26 ? -1 : Math.floor((y - 26) / 30), f = y < 26 ? 0 : ((y - 26) % 30) / 30;
    if (lv < 0) continue;
    let c;
    if (f < 0.1) c = f < 0.04 ? hex('#a0a6ae') : hex('#7a8088');
    else if (f < 0.2) c = hex('#26282c');
    else {
      const col = Math.floor((x + lv * 13) / 30), xx = (x + lv * 13) % 30, base = [C.carton, hex('#c4a676'), hex('#a8885c'), hex('#d4cab0'), hex('#b4966a')][(col * 3 + lv) % 5];
      if (xx < 2 || (h(col, lv) < 0.15)) c = hex('#2e3034');
      else { c = base; if (xx === 2) c = a_mez(base, hex('#fff0d0'), 0.2); if (xx === 29) c = a_osc(base, 0.7); if (f < 0.26) c = a_mez(base, hex('#fff0d0'), 0.25);
        if (xx > 10 && xx < 22 && f > 0.42 && f < 0.6) c = f > 0.5 && f < 0.54 ? hex('#9a9aa0') : C.papel; if (xx > 13 && xx < 19 && f > 0.32 && f < 0.36) c = a_osc(base, 0.5);
        if ((x + y) % 3 === 0) c = a_mez(c, hex('#5a5e64'), 0.18); }
    }
    R.pset(x, y, c);
  }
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
    // el polvo en el cono del flexo
    for (let k = 0; k < 22; k++) { const x = Math.round(66 + ((h(k, 22) * 60 + Math.sin(t * 0.5 + k) * 5 + 60) % 60)), y = Math.round(80 + ((h(k, 23) * 46 + t * (1.2 + (k % 3) * 0.6)) % 46)); if (Math.sin(t * 1.7 + k * 2.1) > -0.2) R.pset(x, y, hex('#e8dcb8')); }
  }
}

// los objetos de la mesa que dependen de las opciones: la caja del episodio (con su tapa que se abre) y su contenido,
// la fila de cajas que caen (o.cajas); en la cámara cerca, las dos carpetas de delante y la taza
function a_objetosMesa(R, t, o, cam, G) {
  const s = G.escCaja, [cx, cy] = G.caja;
  if (cam === 'cerca') {
    // la sombra de la caja sobre el vade
    for (let y = cy - 3; y <= cy + 5; y++) for (let x = cx - 8 * s - 4; x <= cx + 8 * s + 10; x++) if ((x + y) % 2 === 0 && R.pget(x, y) !== 0) R.pset(x, y, hex('#1e3a2a'));
    c_caja(R, cx, cy, t, { abre: o.caja ?? 0, escala: s, escudo: o.escudo, contenido: true, orbe: o.orbe ?? 0 });
    c_carpeta(R, 92, 148, t, { abierta: true, escala: 2.1, tachado: 0.75 });
    c_carpeta(R, 40, 150, t, { escala: 2.4, sello: true });
    a_taza(R, G.taza[0], G.taza[1], 2);
    // un papel suelto que asoma bajo la carpeta y se levanta un poco con el aire
    const lev = Math.max(0, Math.sin(t * 1.1)) * 2;
    R.poligono([[118, 142], [140, 138 - lev], [144, 146 - lev], [122, 149]], C.papel); R.linea(122, 144, 138, 141 - lev, hex('#9a9aa2')); R.linea(124, 146, 136, 144 - lev, C.tachon);
  } else {
    c_caja(R, cx, cy, t, { abre: o.caja ?? 0, escala: s, escudo: o.escudo, contenido: true, orbe: o.orbe ?? 0 });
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
    a_objetosMesa(R, t, o, cam, G);
    const s = G.escCaja, [cx, cy] = G.caja; for (let y = Math.round(cy - 25 * s); y <= cy + 1; y++) for (let x = Math.round(cx - 10 * s); x <= cx + 10 * s; x++) if (x >= 0 && y >= 0) marca[y * 320 + x] = 1;
    if ((o.cajas ?? 0) > 0) for (let y = 95; y <= 146; y++) for (let x = 96; x <= 224; x++) marca[y * 320 + x] = 1;
  }
  if (cam === 'cerca') {
    a_canto(R, t, o);
    for (let y = G.canto; y < 180; y++) for (let x = 0; x < 320; x++) marca[y * 320 + x] = 1;
  }
  if (st.reg) a_pase(R, st.reg, st.mapa, st.orb, st.foto, marca);
  if (o.mesa && cam === 'general') a_salaEmisivos(R, t, o, cam, G, apagada, st.orb);
}

// el canto de la mesa en primer plano (cámara cerca): el borde redondeado con su brillo, el frente con vetas, la ranura
// del cajón con su tirador y el papel que cuelga por delante
function a_canto(R, t, o) {
  for (let y = 150; y < 180; y++) for (let x = 0; x < 320; x++) {
    let c;
    if (y === 150) c = hex('#d8a46a'); else if (y === 151) c = hex('#b8844e'); else if (y === 152) c = hex('#7a5232');
    else { const v = h(x >> 4, y >> 1, 30) * 0.5 + Math.sin(x * 0.03 + y * 0.5 + h(0, y >> 1) * 4) * 0.25; c = v > 0.5 ? hex('#7e5434') : v < 0.05 ? hex('#4e321e') : hex('#664428'); if (y > 172) c = a_osc(c, 0.8); }
    R.pset(x, y, c);
  }
  R.rect(110, 162, 210, 162, hex('#3a2414')); R.rect(110, 163, 210, 163, hex('#8a6040')); R.rect(150, 166, 170, 168, hex('#c8ccd4')); R.rect(150, 168, 170, 169, hex('#6a6e78')); R.rect(148, 167, 149, 168, hex('#8a8e98')); R.rect(171, 167, 172, 168, hex('#8a8e98'));
  // la hoja que cuelga por el canto (renglones y una franja negra)
  const ond = Math.round(Math.sin(t * 1.4) * 1);
  R.poligono([[78, 149], [104, 149], [103 + ond, 166], [80 + ond, 167]], C.papel); R.linea(80 + ond, 167, 103 + ond, 166, C.papelS);
  for (let y = 153; y < 165; y += 3) R.linea(82 + ond * (y - 149) / 17, y, 100 + ond * (y - 149) / 17, y, y === 159 ? C.tachon : hex('#9a9aa2'));
  for (let y = 150; y < 170; y++) if (y % 2 === 0) R.pset(105 + ond, y, hex('#3a2414'));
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
  // el techo de chapa prensada, muy suave (debajo va la barra del año): casetones con su relieve
  for (let y = 0; y < 15; y++) for (let x = 0; x < 320; x++) { const cx = x % 14, cy = y % 7; let c = P.techo; if (cx === 0 || cy === 0) c = P.techoS; else if (cx === 7 && cy === 3) c = P.techoL; else if (cx === 1 || cy === 1) c = P.techoL; pset(x, y, c); }
  rect(0, 15, 319, 18, P.cremaL); rect(0, 15, 319, 15, P.techoS); rect(0, 17, 319, 17, P.cremaS); rect(0, 18, 319, 18, P.cremaS);
  for (let x = 2; x < 320; x += 5) pset(x, 16, P.cremaS);
  // la pared crema con su textura de yeso (más clara arriba) y el listón de los cuadros
  for (let y = 19; y < 95; y++) for (let x = 0; x < 320; x++) { const n = h(x, y, 575), v = (y - 19) / 76; pset(x, y, n < 0.06 ? P.cremaS : n > 0.96 ? P.cremaL : (v + (h(x >> 1, y >> 1, 576) - 0.5) * 0.25) < 0.35 ? P.cremaL : P.crema); }
  rect(0, 24, 319, 25, P.madera); rect(0, 24, 319, 24, P.maderaL);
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
  rect(118, 15, 118, 19, P.maderaS); disco(118, 23, 4, C.k); disco(118, 23, 3, P.cremaL); pset(117, 22, C.blanco); rect(116, 19, 120, 19, P.laton);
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
  // el ventilador de techo y el reloj
  c_ofVentiladorTecho(R, t, 214, 20); c_ofReloj(R, t, 151, 35, 6);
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
  for (let y = 0; y < 112; y++) for (let x = 0; x < 320; x++) { const n = h(x >> 1, y >> 1, 585), v = y / 112; pset(x, y, n < 0.07 ? P.cremaS : n > 0.95 ? P.cremaL : (v + (h(x >> 2, y >> 2, 586) - 0.5) * 0.3) < 0.3 ? P.cremaL : P.crema); }
  rect(0, 18, 319, 20, P.madera); rect(0, 18, 319, 18, P.maderaL);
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
