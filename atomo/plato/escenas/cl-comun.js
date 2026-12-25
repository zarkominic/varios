// Fontanería y decorados del episodio 61 (La tumba perdida de Cleopatra), con el canon del 43 (relato hablado, ATOM EN
// ESCENA con atom-personaje.js) y la narración del 25/12/2026 (sin «fíjate» ni estudio de pausas), al nivel de
// episodios/ESTANDAR.md. Decorados del guion:
//   A puerta: LA PUERTA SELLADA BAJO EL AGUA (EL PRIMER PLANO, la miniatura y el final) y las dos puertas del cierre;
//   B puerto: Alejandría en el 30 a. C.: la terraza del palacio, la bahía con el faro, las puertas de la ciudad, la calle, el
//     salón del palacio, y la playa de hoy;
//   C camara: la tumba por dentro: el tesoro con la leña, la puerta con su tranca, la ventana de las cuerdas y el cuarto;
//   D mausoleo: la tumba por fuera: en obra, el pie del muro (las cuerdas y la escalera) y terminada, de noche;
//   E octavio: el despacho de Octavio con la maqueta del desfile, y el pasillo;
//   F roma: el desfile de Roma, la mesa de Plutarco y la mesa del historiador del plano;
//   G muelle: el mismo muelle en cuatro épocas (el agua sube) y el barco que acabó encima de un techo;
//   H fondo: el puerto de Alejandría hoy, las columnas hundidas y la isla del templo de Isis;
//   I biblioteca: Santo Domingo, la biblioteca del papá y la mesa de madrugada; y sueno: el tribunal, Isis en el Nilo y las andas;
//   J oficina: la oficina de Hawass, la ventanilla del avión, la mesa de los expertos y el plató;
//   K templo: Taposiris Magna: las ruinas, la excavación, el cementerio y la entrevista; y tunel: el corte, el túnel, el
//     de los griegos, el laboratorio y el otro mundo;
//   L hundido: el barco de Ballard, el puerto hundido y la boca del túnel;
//   M mapa y los objetos c_*.
// EL HILO VISUAL: LA CARTA de Cleopatra (papiro doblado con sello rojo) y LA PUERTA (la misma en todos los sitios: dos hojas de
// piedra clara con un disco de Isis tallado en el centro, partido por la junta, y un marco con cornisa egipcia).
// EL TONO: MISTERIO Y TERNURA, NADA MORBOSO: ni heridas, ni armas en uso, ni cuerpos, ni momias a la vista (solo un sarcófago
// cerrado y pintado), ni esqueletos. La serpiente, solo de madera pintada en la figura del desfile.
// ÉPOCA FIEL: Alejandría en el 30 a. C. es una ciudad GRIEGA en Egipto: columnatas de mármol blanco, tejados de teja roja,
// toldos de color, palmeras, y piezas egipcias mezcladas (esfinges, obeliscos, pilonos, jeroglíficos solo insinuados con
// pictogramas sueltos, nunca texto). EL FARO SIEMPRE IGUAL: tres cuerpos (cuadrado, octogonal y redondo) de piedra blanca, con
// fuego arriba y una estatuilla en la punta, sobre su islote unido a la ciudad por un dique largo. EL MAUSOLEO SIEMPRE IGUAL: un
// edificio de dos pisos de mármol claro con columnas de capitel egipcio, cornisa con el disco alado, la puerta de piedra abajo
// y UNA SOLA VENTANA GRANDE en el piso de arriba; al lado, el templo de Isis (pequeño, con su estatua). TAPOSIRIS MAGNA
// SIEMPRE IGUAL: un recinto cuadrado de muros altos de piedra caliza dorada, con dos pilonos anchos en la entrada y casi nada
// dentro, sobre una loma junto al mar, y una torre-faro pequeña en ruinas al fondo (es real).
// SIN LETRAS Y SIN NÚMEROS EN PANTALLA salvo el año de la barra: cartas, libros, mapas y pantallas con trazos que no se lean
// como letra ni como cifra; relojes sin números; ni contadores.
// LO QUE NADIE HA ENCONTRADO O NO SE SABE (la tumba bajo el mar o bajo el templo, Isis y Osiris, las andas, el tribunal, el
// otro mundo, el edificio que Estrabón calló) lleva borde de sueño: T.sueno_(R, t, u) (el viñeteado violeta y oro con motas).
// ORDEN DE DIBUJO (fallo habitual): lo que va delante de los personajes, en <x>Delante, que la escena llama DESPUÉS de los
// actores; quien va detrás de una mesa, una borda o un muro asoma de cintura para arriba; la cabecera de cada encuadre dice qué
// Delante le toca y la geometría que devuelve la función dice dónde se pisa. Nada flota: pies, patas, quillas y muebles tocan su
// suelo con la sombra pegada (salvo bajo el agua, donde los buzos y los peces nadan).
// ESCALA A PRUEBA DE MÓVIL («algo no se lee» subió a 12 en el 60): lo que cuenta la historia en cada vista (la puerta, la
// carta, la moneda, el túnel, la ventana con las cuerdas) ocupa al menos 40 px de alto o de ancho, y se comprueba en la hoja a
// 640 px y también a 320 px. Una puerta, 1,3 chibis; una mesa, a la cintura; el mausoleo, 4 chibis o más.
// CÁMARA (norma del 59): la imagen final se acerca o recorre (zoom de 1,1 a 1,3): los bordes se pintan con el mismo cuidado y lo
// importante no se pega a ellos. Bajo la barra del año no se pone nada blanco ni muy claro.
// Personajes: ELENCO_CL (atomo/plato/kits/pixel-chibi.js) por su clave en ELENCO_CHIBI (o T.CL).
// CADA ENCUADRE TRAE DOS CÁMARAS, 'general' y 'cerca', y LA 'cerca' ES OTRA COMPOSICIÓN DESDE EL PRINCIPIO (otro ángulo, otro
// tamaño de plano, otro primer término), no un zoom de la general. La barra del año (x 20–170, y 0–14; las cifras bajan hasta
// y ≈ 20 bajo x 20–45) y la zona de Atom (x 278–318, y 4–44) quedan tranquilas. Negro puro (0,0,0) prohibido.
// Esqueletos del 25/12/2026: la primera versión de verdad la hace hacer-video-borrador.
//
//   import * as T from '/atomo/plato/escenas/cl-comun.js';
//   const { E, R, M } = await T.preparar('cl-gancho');
//   T.rodar(E, R, [[0, (t) => T.puerta(R, t, { encuadre: 'mar' })]], { año: null });
import { escena } from '/atomo/plato/escena.js';
import { crearRoma } from '/atomo/plato/kits/pixel-roma.js';
import * as CHIBI from '/atomo/plato/kits/pixel-chibi.js';
import { hex } from '/atomo/plato/kits/pixel-retro.js';
import { C as COV, rodar as rodarOv, primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, motas, fugaz, halcon } from '/atomo/plato/escenas/ov-comun.js';
import * as AT from '/atomo/plato/escenas/atom-personaje.js';
import { equirect, pintar, rosa } from '/atomo/plato/escenas/ov-mapas.js';
import { TIERRA } from '/atomo/plato/escenas/geo-ov.js';

const { conChibi, ELENCO_CHIBI, tela } = CHIBI;
// el reparto por su nombre (ELENCO_CHIBI lo pisan las uniones posteriores: lo aprendido en el 43)
export const CL = CHIBI.ELENCO_CL ?? {};
export { primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, motas, fugaz, halcon, tela, ELENCO_CHIBI, AT };

const pal = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, hex(v)]));
export const C = {
  ...COV,
  ...pal({
    // el agua: el fondo del puerto (de hondo a claro), los rayos de luz y las burbujas
    hondo0: '#0c1e34', hondo1: '#12385a', hondo2: '#1c5a7e', hondo3: '#3a8aa8', hondo4: '#7ac4d0', rayo: '#bfeee6', burbuja: '#e6fbf8', alga: '#3a7a5a', algaS: '#1f4e40', arenaH: '#5a8a88',
    // el mar y el cielo del Mediterráneo
    mar0: '#1a4a7a', mar1: '#2a72a8', mar2: '#4a9ecc', mar3: '#9adcec', espuma: '#f2fbfa',
    // el mármol, la caliza dorada, la teja y el oro
    marmol: '#ece4d4', marmolS: '#b8a890', marmolSS: '#7e6e60', caliza: '#d8b880', calizaS: '#a88654', calizaSS: '#6e5434', calizaL: '#f2dca8', teja: '#c05a3a', tejaS: '#8a3a28', oro: '#f0b838', oroL: '#ffe890', oroS: '#a8741e',
    // la noche, las antorchas y las lámparas de aceite
    noche0: '#141a38', noche1: '#24305e', noche2: '#3e4c86', luna: '#e8ecff', fuego: '#ff9a3a', fuegoL: '#ffe08a', brasa: '#c8482a',
    // el papiro, la cera del sello, la madera y las telas
    papiro: '#e8d8a8', papiroS: '#b89c64', cera: '#b8262e', ceraL: '#e85a58', madera: '#8a5a34', maderaS: '#5a3820', maderaL: '#b88050', purpura: '#6a2a7a', rojoR: '#b8302e', turquesa: '#2aa8a0', lapis: '#2a5ab0',
    // Santo Domingo y hoy
    coral: '#f08a6a', menta: '#8ad0b0', crema: '#f4e6c4', palma: '#4a9a4a', palmaS: '#2c6a38', sueno: '#7a5ac8',
  }),
};

export async function preparar(id) {
  const E = await escena(id, 'ep61');
  const R = conChibi(await crearRoma(document.getElementById('lienzo')));
  R.recorteTodo(true);   // R.rect también respeta R.recorte (desde el 59)
  // la barra del año: Cleopatra (−70 a 30, la corona), la ciudad que se hunde (300–500, la ola), y hoy (1985–2027, la lupa)
  Object.assign(R.ICONOS, {
    corona: ['.......', '#..#..#', '##.#.##', '#######', '#######', '#######', '.......'],
    ola: ['.......', '..##...', '.####..', '##..##.', '#....##', '######.', '#######'],
    lupa: ['.###...', '#...#..', '#...#..', '#...#..', '.####..', '....##.', '.....##'],
  });
  R.tramosTiempo([[-70, 30, R.PALA.ROJO, 'corona'], [300, 500, R.PALA.AZUL ?? R.PALA.ROJO, 'ola'], [1985, 2027, R.PALA.TURQUESA ?? R.PALA.AZUL ?? R.PALA.ROJO, 'lupa']]);
  // todos los tramos encendidos (por omisión, barraTiempo solo enciende los tres primeros)
  const barra = R.barraTiempo; R.barraTiempo = (t, año, o = {}) => barra(t, año, { encendidos: 5, ...o });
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

// ── A · La puerta sellada: el primer plano, la miniatura y el final ─────────────────────────────────────────────
// puerta(R, t, o): pinta los 320 × 180 y devuelve { encuadre, camara, suelo, libre, …geometría }. LA PUERTA SIEMPRE IGUAL:
// dos hojas de piedra clara con un disco de Isis (el sol entre dos cuernos) tallado en el centro y partido por la junta, y un
// marco con cornisa egipcia. o.encuadre:
//   'mar' (por omisión): EL PRIMER PLANO DEL EPISODIO Y LA MINIATURA. El fondo del mar con rayos de sol que bajan oblicuos y se
//     mueven, arena con ondas, algas que se mecen, columnas caídas y una esfinge pequeña cubierta de coral a los lados, un banco
//     de peces que cruza y, en el centro-derecha, LA PUERTA enorme (x 130–286, y 26–158) en su fachada de piedra, cerrada.
//     o.rendija 0–1: una luz dorada que sale por la junta y por debajo (0 apagada); o.burbujas 0–1 (cuántas suben). Cámara
//     'general': sitio a la izquierda (x 14–130) para UN PERSONAJE ENORME (×3–4) de pie; suelo 170. Cámara 'cerca': EL UMBRAL de
//     cara: el disco partido por la junta llena la mitad de arriba (x 90–230, y 16–96), los escalones con arena abajo, un pez que
//     se asoma y un cangrejo que cruza; suelo 160; en el escalón (x 160, y 156) se puede dejar una carta.
//   'dos': EL CIERRE, CON BORDE DE SUEÑO: la pantalla partida por una pared de roca vertical en x 156–164: a la izquierda, la
//     puerta BAJO EL MAR (azul, rayos, peces); a la derecha, LA MISMA PUERTA BAJO EL TEMPLO (cueva de roca dorada, antorcha apagada,
//     raíces, polvo que cae y las patas de los pilonos arriba), las dos del mismo tamaño, cerradas y con LA MISMA LUZ por la
//     rendija (o.rendija 0–1, late a la vez). Cámara 'general': de frente; suelo 164 corrido por delante (una repisa de piedra en
//     primer término, x 0–319, y 164–179, donde se pone Atom en x 160). Cámara 'cerca': LA REPISA Y LOS DOS UMBRALES a ras de
//     suelo, con las dos rendijas de luz grandes a los lados y sitio en el centro (x 110–210, suelo 166) para dejar la carta.
export function puerta(R, t, o = {}) { return esqueleto(R, t, V_PUERTA, o, 'mar'); }
const V_PUERTA = { mar: { general: { col: ['#1c5a7e', '#12385a'], geo: { suelo: 170, libre: [14, 130] } }, cerca: { col: ['#3a8aa8', '#1c5a7e'], geo: { suelo: 160 } } },
  dos: { general: { col: ['#1c5a7e', '#a88654'], geo: { suelo: 164 } }, cerca: { col: ['#12385a', '#6e5434'], geo: { suelo: 166 } } } };
export function puertaDelante(R, t, o = {}) {}
// sueno_(R, t, u): EL BORDE DE SUEÑO del episodio: viñeteado violeta con motas de oro que flotan (u 0–1), encima de todo menos la
//   barra del año. burbujas(R, x, y, t, u, n): una nube de n burbujas que sube desde (x, y), u 0–1 (para deshacer a Cleopatra).
export function sueno_(R, t, u = 1) {}
export function burbujas(R, x, y, t, u = 1, n = 20) {}
// deshacer(R, pinta, t, u): pinta a un personaje (función (R) => …) que SE DESHACE EN BURBUJAS de abajo arriba según u 0–1
//   (u 0, entero; u 1, nada). Con un búfer propio (R.nuevo). Para el primer plano.
export function deshacer(R, pinta, t, u = 0) { if (u < 1) pinta(R); }

// ── B · Alejandría, y su playa de hoy ───────────────────────────────────────────────────────────────────────────
// puerto(R, t, o). o.encuadre:
//   'terraza': LA TERRAZA DEL PALACIO sobre el mar: suelo de mosaico, balaustrada de mármol, columnas con guirnaldas, macetas,
//     cojines, un gato, y detrás la bahía con EL FARO en su islote y barcos de vela. o.hora 'dia' | 'velas' (la tarde: el horizonte
//     se llena de velas romanas cuadradas según o.velas 0–1) | 'noche' (el faro encendido con su haz, luna y reflejos). Cámara
//     'general': de frente al mar, el faro a la derecha (x 196–236); suelo 158, libre x 40–250; la balaustrada queda DETRÁS de la
//     gente. Cámara 'cerca': DESDE FUERA, mirando a la terraza desde el mar: la balaustrada en primer término (terrazaDelante,
//     de cintura para arriba) y detrás el palacio con cortinas que se mueven; suelo 150 tapado por la balaustrada.
//   'bahia': EL PUERTO DE ALEJANDRÍA. Cámara 'general': vista alta de toda la bahía: el faro, el dique, los palacios con jardines en
//     su punta, el mausoleo y el templo de Isis pequeños pero reconocibles junto al agua, y barcos que entran; suelo 172 (un
//     balcón de roca en primer término). Cámara 'cerca': EL MUELLE con un barco mercante griego atracado a la izquierda, su
//     pasarela, ánforas, sacos, estibadores pequeños y gaviotas; suelo 156, la pasarela baja de (64, 132) a (110, 156).
//   'puertas': LAS PUERTAS DE LA CIUDAD: una muralla con dos torres redondas y el portón de bronce. Cámara 'general': por fuera, con
//     el camino, palmeras y sitio para Octavio a caballo y filas de legionarios (en el fondo, filas pequeñas con estandartes al
//     viento que dibuja el decorado, o.ejercito 0–1); suelo 158. Cámara 'cerca': DESDE LO ALTO DE LA MURALLA, dos vecinos
//     asomados (el pretil en puertoDelante) y abajo el ejército que llena la llanura hasta el horizonte; suelo 146.
//   'calle': UNA CALLE DE COLUMNAS con tiendas, toldos, fruta, alfombras y una fuente. Cámara 'general': en perspectiva hacia el mar
//     con el faro al fondo, sitio para uno que corre; suelo 158. Cámara 'cerca': LA FACHADA DEL EDIFICIO CERRADO que Estrabón calla:
//     el mausoleo terminado visto desde la calle, alto, cerrado y sin gente, con la sombra que cruza la plaza (x 150–300); suelo 160.
//   'salon': EL SALÓN DEL PALACIO: columnas pintadas, lámparas de aceite, una mesa baja con mapas, tapices y un taburete. Cámara
//     'general': suelo 156, el taburete en x 150 (o.taburete 0–1: rueda y se vuelca). Cámara 'cerca': una columna y una ventana con
//     luz de tarde que se apaga (o.luz 0–1), el sitio donde Antonio se sienta en el suelo (x 150, suelo 160).
//   'playa': LA MISMA ORILLA HOY, sin faro: arena con huellas, un paseo marítimo con edificios modernos, barquitas de colores,
//     gaviotas y una red. Cámara 'general': suelo 156, libre x 40–260. Cámara 'cerca': la orilla a ras de agua: espuma que va y
//     viene, un fragmento de columna gastado en la arena y la ciudad desenfocada; suelo 160.
export function puerto(R, t, o = {}) { return esqueleto(R, t, V_PUERTO, o, 'terraza'); }
const V_PUERTO = { terraza: { general: { col: ['#4a9ecc', '#ece4d4'], geo: { suelo: 158 } }, cerca: { col: ['#ece4d4', '#2a72a8'], geo: { suelo: 150 } } },
  bahia: { general: { col: ['#9adcec', '#2a72a8'], geo: { suelo: 172 } }, cerca: { col: ['#9adcec', '#b8a890'], geo: { suelo: 156 } } },
  puertas: { general: { col: ['#9adcec', '#d8b880'], geo: { suelo: 158 } }, cerca: { col: ['#f2dca8', '#b8a890'], geo: { suelo: 146 } } },
  calle: { general: { col: ['#9adcec', '#ece4d4'], geo: { suelo: 158 } }, cerca: { col: ['#4a9ecc', '#b8a890'], geo: { suelo: 160 } } },
  salon: { general: { col: ['#8a3a28', '#b8a890'], geo: { suelo: 156 } }, cerca: { col: ['#7e6e60', '#a88654'], geo: { suelo: 160 } } },
  playa: { general: { col: ['#9adcec', '#d8b880'], geo: { suelo: 156 } }, cerca: { col: ['#4a9ecc', '#d8b880'], geo: { suelo: 160 } } } };
export function puertoDelante(R, t, o = {}) {}

// ── C · La tumba por dentro ─────────────────────────────────────────────────────────────────────────────────────
// camara(R, t, o). Muros de mármol y pinturas egipcias (figuras, aves, lotos y estrellas, sin texto), penumbra dorada de
// lámparas de aceite. o.encuadre:
//   'tesoro': LA SALA DEL TESORO: cofres abiertos de oro, perlas y esmeraldas, vasijas, estatuillas, telas, colmillos; y alrededor
//     MONTONES DE LEÑA Y ESTOPA que asustan. o.lleno 0–1 (los cofres se van llenando), o.brillo 0–1. Cámara 'general': suelo 156,
//     el tesoro a la derecha (x 170–300), la leña a los dos lados y paso libre x 40–160. Cámara 'cerca': LA LEÑA EN PRIMER TÉRMINO
//     (camaraDelante, haces de leña x 0–110, y 120–179) y el brillo del oro detrás; suelo 154, Atom con la vela en x 170.
//   'entrada': LA PUERTA POR DENTRO (la misma puerta, con el disco), con una tranca de madera enorme. o.cierra 0–1 (las dos hojas se
//     juntan y la luz del día se estrecha hasta un filo), o.tranca 0–1 (baja a su sitio). Cámara 'general': de frente, la puerta en
//     x 100–220; suelo 158. Cámara 'cerca': LA RENDIJA de lado: el canto de la puerta y un hilo de luz que cruza el cuadro, con el sitio
//     de quien escucha pegado a ella (x 180, suelo 158); al otro lado (x 0–110) se ve el exterior con quien habla (x 70, suelo 158):
//     la puerta en corte, para que se entienda que platican a través de ella.
//   'ventana': LA VENTANA DEL PISO DE ARRIBA POR DENTRO: un vano grande con cielo de tarde y dos cuerdas gruesas que pasan por una
//     polea de madera y bajan hacia fuera. o.tira 0–1 (las cuerdas corren), o.luz 1–0 (la tarde que se apaga hasta la noche). Cámara
//     'general': la ventana en x 176–270, y 30–132; sitio para tres que jalan en fila (x 60, 90 y 120, suelo 156), y quien llega aparece
//     por el alféizar (x 224, y 132). Cámara 'cerca': el rincón junto a la ventana con un lecho bajo de cojines y mantas (x 90–220),
//     una lámpara y la luz de la ventana sobre el suelo; suelo 158 (Cleopatra sentada en x 140, Antonio recostado x 170, tapado con la
//     capa roja, sin herida).
//   'cuarto': EL CUARTO DE LA REINA: una cama de madera dorada con patas de león, cortinas de gasa, un arcón, una jarra alta, una
//     mesa con papiros y tintero, un espejo, una cesta de higos (o.higos true) y una lámpara (o.lampara 1–0). Cámara 'general': suelo 156,
//     cama x 180–290, mesa x 60–110, puerta en x 20–50. Cámara 'cerca': LA MESA DE ESCRIBIR vista un poco desde arriba, grande (x 60–270,
//     y 90–179): el papiro, el cálamo, la barra de cera roja, la lámpara y el sello; quien escribe, detrás, de cintura para arriba (suelo
//     118, la mesa en camaraDelante). o.carta 0–1: el papiro se escribe con trazos, se dobla y recibe el sello.
export function camara(R, t, o = {}) { return esqueleto(R, t, V_CAMARA, o, 'tesoro'); }
const V_CAMARA = { tesoro: { general: { col: ['#6e5434', '#a88654'], geo: { suelo: 156 } }, cerca: { col: ['#5a3820', '#a8741e'], geo: { suelo: 154 } } },
  entrada: { general: { col: ['#7e6e60', '#a88654'], geo: { suelo: 158 } }, cerca: { col: ['#4a9ecc', '#7e6e60'], geo: { suelo: 158 } } },
  ventana: { general: { col: ['#7e6e60', '#f08a6a'], geo: { suelo: 156 } }, cerca: { col: ['#6e5434', '#8a3a28'], geo: { suelo: 158 } } },
  cuarto: { general: { col: ['#6e5434', '#b88050'], geo: { suelo: 156 } }, cerca: { col: ['#5a3820', '#b88050'], geo: { suelo: 118 } } } };
export function camaraDelante(R, t, o = {}) {}

// ── D · La tumba por fuera ──────────────────────────────────────────────────────────────────────────────────────
// mausoleo(R, t, o). EL MAUSOLEO SIEMPRE IGUAL (ver arriba). o.encuadre:
//   'obra': DE DÍA, EN OBRA: andamios de madera, una grúa de polea, bloques, canteros pequeños que trabajan, criados que entran con
//     cofres, y al lado el templo de Isis con la estatua de la diosa. Cámara 'general': el mausoleo en x 110–230, y 24–150; el
//     templo a la derecha; suelo 158. Cámara 'cerca': LA ESTATUA DE ISIS en primer término a la izquierda (x 20–100, enorme) y el mausoleo
//     detrás; los criados pasan en fila con cofres por x 120–300; suelo 160.
//   'pie': AL PIE DEL MURO: la puerta de piedra cerrada abajo (x 60–112, y 96–156) y LA VENTANA ARRIBA (x 178–226, y 20–62). o.cuerdas
//     0–1 (dos cuerdas caen desde la ventana hasta el suelo, x 192 y x 212), o.sube 0–1 (la geometría devuelve { bulto: [x, y] }, el punto
//     de las cuerdas donde cuelga quien sube, para que la escena lo dibuje), o.escalera true (una escalera de madera apoyada hasta la
//     ventana, x 236 abajo, x 214 arriba), o.hora 'tarde' | 'dia'. Cámara 'general': el muro entero de frente, con gente
//     pequeña no: la gente la pone la escena (suelo 158, libre x 20–300). Cámara 'cerca': CONTRAPICADO: el muro que sube en perspectiva,
//     la ventana arriba grande (x 120–210, y 14–70) con sitio para tres cabezas que asoman (y 58) y las cuerdas que bajan al primer término;
//     suelo 172.
//   'noche': TERMINADA, DE NOCHE: sin andamios, con antorchas, luna, el templo de Isis encendido y pétalos en el suelo. o.antorchas 0–1
//     (se encienden en fila). Cámara 'general': el cortejo entra por la izquierda hacia la puerta abierta con luz dorada (x 196–244);
//     suelo 158. Cámara 'cerca': LA CORNISA: dos canteros sobre un andamio ponen la última piedra (el hueco en x 150–180, y 70–92; o.piedra
//     0–1 la piedra que baja y encaja), abajo, pequeñas, las antorchas del cortejo que llega; suelo 128 (las tablas del andamio).
export function mausoleo(R, t, o = {}) { return esqueleto(R, t, V_MAUSOLEO, o, 'obra'); }
const V_MAUSOLEO = { obra: { general: { col: ['#9adcec', '#d8b880'], geo: { suelo: 158 } }, cerca: { col: ['#9adcec', '#b8a890'], geo: { suelo: 160 } } },
  pie: { general: { col: ['#b8a890', '#a88654'], geo: { suelo: 158, bulto: [202, 120] } }, cerca: { col: ['#4a9ecc', '#b8a890'], geo: { suelo: 172, bulto: [165, 120] } } },
  noche: { general: { col: ['#24305e', '#7e6e60'], geo: { suelo: 158 } }, cerca: { col: ['#24305e', '#b8a890'], geo: { suelo: 128 } } } };
export function mausoleoDelante(R, t, o = {}) {}

// ── E · El palacio de Octavio en Alejandría ─────────────────────────────────────────────────────────────────────
// octavio(R, t, o). o.encuadre:
//   'despacho': UN SALÓN TOMADO POR LOS ROMANOS: estandartes con águila (sin letras), baúles, mapas, armaduras en percha y una mesa larga
//     con LA MAQUETA DE SU DESFILE: carritos, soldaditos, elefantes y, en medio, UN CARRO CON UNA SILLA DORADA VACÍA. o.maqueta 0–1 (avanza),
//     o.carta true (la carta sobre la mesa). Cámara 'general': la mesa en x 96–230 (alto 128), Octavio detrás (suelo 146, la mesa en
//     octavioDelante) y sitio delante para los dos hombres; suelo 160. La silla de Octavio en x 250 (o.silla 0–1: se vuelca). Cámara
//     'cerca': LA MESA A RAS DE MAQUETA, enorme: los soldaditos en fila y el carro con la silla vacía en el centro (x 130–190), y detrás el que
//     mira, de hombros para arriba (suelo 122); o.cofre true: en vez del desfile, un dibujo de un cofre con monedas y una llama al lado (para
//     cuando se come las uñas).
//   'pasillo': EL PASILLO DEL PALACIO por el que corren los guardias: columnas en perspectiva, antorchas, cortinas que se mueven, un
//     jarrón. Cámara 'general': fuga hacia el fondo, se corre de izquierda a derecha; suelo 158. Cámara 'cerca': LA PUERTA DEL CUARTO DE LA
//     REINA, cerrada, con cortina y una lámpara en su nicho que se apaga (o.lampara 1–0) y el hilo de humo; suelo 160; silencio.
export function octavio(R, t, o = {}) { return esqueleto(R, t, V_OCTAVIO, o, 'despacho'); }
const V_OCTAVIO = { despacho: { general: { col: ['#8a3a28', '#b8a890'], geo: { suelo: 160 } }, cerca: { col: ['#5a3820', '#b88050'], geo: { suelo: 122 } } },
  pasillo: { general: { col: ['#7e6e60', '#b8a890'], geo: { suelo: 158 } }, cerca: { col: ['#5a3820', '#7e6e60'], geo: { suelo: 160 } } } };
export function octavioDelante(R, t, o = {}) {}

// ── F · Roma, y los que lo contaron ─────────────────────────────────────────────────────────────────────────────
// roma(R, t, o). o.encuadre:
//   'desfile': EL DESFILE DE OCTAVIO por una calle de Roma: templos de mármol, balcones con guirnaldas, pétalos que caen, estandartes y
//     público. LA CARROZA: un carro ancho con LA FIGURA DE CLEOPATRA de madera pintada, recostada, con UNA SERPIENTE DE MADERA pintada encima
//     (claramente un muñeco: vetas, ruedas, clavos). o.avanza 0–1 (la carroza cruza). Cámara 'general': suelo 158; la carroza centrada en
//     x lerp(60, 230), de 90 px de ancho y 60 de alto; el público de fondo (pequeño) lo pinta el decorado. Cámara 'cerca': ENTRE EL PÚBLICO:
//     hombros y cabezas de espaldas en primer término (romaDelante) y la figura de la serpiente enorme pasando por detrás (x 90–230, y 24–110);
//     a la derecha, un trozo de suelo de arena (x 210–300, suelo 164) donde un niño dibuja con un palo (o.dibujo 0–1: la figura y la
//     serpiente en trazos).
//   'plutarco': LA MESA DE PLUTARCO en su casa de Grecia: patio con olivo, estantes de rollos, un busto, gallinas. Cámara 'general': la mesa
//     en x 130–210 (suelo 156, la mesa en romaDelante, él detrás en x 170); a la izquierda, la puerta al patio. Cámara 'cerca': EL ROLLO ABIERTO
//     sobre la mesa, grande (x 70–250, y 84–170), con trazos que se escriben (o.escribe 0–1) y al lado un dibujito de una serpiente tachado
//     con una raya; él, detrás, de cintura para arriba (suelo 116).
//   'plano': LA MESA DEL HISTORIADOR con un plano de la ciudad. Cámara 'general': biblioteca antigua con ventana al puerto, mesa en
//     x 110–220; suelo 158. Cámara 'cerca': EL PLANO EN GRANDE sobre la mesa (x 60–260, y 40–150): la costa, un templo, un palacio, UNA CRUZ
//     ENORME y ninguna calle; o.cruz 0–1 se dibuja; o.gira 0–1.
export function roma(R, t, o = {}) { return esqueleto(R, t, V_ROMA, o, 'desfile'); }
const V_ROMA = { desfile: { general: { col: ['#9adcec', '#b8a890'], geo: { suelo: 158 } }, cerca: { col: ['#9adcec', '#a88654'], geo: { suelo: 164 } } },
  plutarco: { general: { col: ['#f2dca8', '#a88654'], geo: { suelo: 156 } }, cerca: { col: ['#a88654', '#e8d8a8'], geo: { suelo: 116 } } },
  plano: { general: { col: ['#7e6e60', '#a88654'], geo: { suelo: 158 } }, cerca: { col: ['#8a5a34', '#e8d8a8'], geo: { suelo: 170 } } } };
export function romaDelante(R, t, o = {}) {}

// ── G · El barrio que se hundió ─────────────────────────────────────────────────────────────────────────────────
// muelle(R, t, o). o.encuadre:
//   'muelle': EL MISMO MUELLE Y LA MISMA VISTA EN CUATRO ÉPOCAS (se tiene que reconocer: los mismos escalones, la misma columnata y el
//     mausoleo al fondo): o.epoca 0–3 y o.paso 0–1 (la transición a la siguiente, tramada): 0 = palacios, jardines y gente; 1 = después de
//     una guerra: murallas rotas, humo ya lejano, columnas partidas, sin gente ni muertos; 2 = EL MAREMOTO: el mar se retira (o.retira 0–1:
//     barcos tumbados en el lodo, peces que saltan) y vuelve como una pared de agua al fondo (o.ola 0–1; se ve llegar, no golpea a nadie);
//     3 = los siglos: el agua sube escalón a escalón (o.sube 0–1) hasta cubrir las columnas y quedar solo agua tranquila con las puntas.
//     Cámara 'general': suelo 154. Cámara 'cerca': LOS ESCALONES en primer plano con una marca de la línea del agua, un león de mármol que
//     se va tapando y peces que llegan nadando por encima de los escalones (o.sube 0–1); suelo 128 (el rellano de arriba).
//   'techo': LA MAÑANA DESPUÉS: UN BARCO ENTERO ENCIMA DEL TECHO DE UNA CASA de dos pisos, inclinado, con algas y redes colgando, charcos,
//     vecinos que miran hacia arriba. Cámara 'general': la casa en x 90–230, el barco arriba (x 80–240, y 20–80); suelo 160. Cámara 'cerca':
//     LA CUBIERTA DEL BARCO sobre las tejas, a la altura del techo, con los tejados de la ciudad y el mar detrás; sitio para UN GATO
//     durmiendo en un rollo de cuerda (x 150, y 112; lo pone la escena con T.gato o el decorado con o.gato true) y para Atom (x 210, suelo 120).
export function muelle(R, t, o = {}) { return esqueleto(R, t, V_MUELLE, o, 'muelle'); }
const V_MUELLE = { muelle: { general: { col: ['#9adcec', '#b8a890'], geo: { suelo: 154 } }, cerca: { col: ['#4a9ecc', '#b8a890'], geo: { suelo: 128 } } },
  techo: { general: { col: ['#f2dca8', '#a88654'], geo: { suelo: 160 } }, cerca: { col: ['#9adcec', '#c05a3a'], geo: { suelo: 120 } } } };
export function muelleDelante(R, t, o = {}) {}

// ── H · El fondo del puerto de Alejandría ───────────────────────────────────────────────────────────────────────
// fondo(R, t, o). o.encuadre:
//   'superficie': EL PUERTO DE ALEJANDRÍA HOY: la curva de edificios modernos, barquitas, la fortaleza de Qaitbay donde estaba el faro, y UN BARCO
//     DE BUCEO con bandera, botellas y neumáticos. Cámara 'general': el barco en x 70–230, cubierta y 112 (la gente asoma tras la borda:
//     fondoDelante); el agua abajo. Cámara 'cerca': MITAD Y MITAD: la línea del agua en y 70: arriba el barco y el sol, abajo el azul con rayos y
//     un buzo que baja (libre x 60–260, y 80–170).
//   'columnas': ENTRE LAS COLUMNAS HUNDIDAS: columnas caídas de granito rojo, capiteles, un obelisco partido, erizos, peces, rayos de luz.
//     Cámara 'general': suelo 166 (la arena; los buzos nadan entre y 70 y 140). o.foco [x, y] y o.luz 0–1: el cono de la linterna. Cámara 'cerca':
//     UNA ESFINGE Y UNA ESTATUA DE LADO, enormes, cubiertas de algas (x 20–190), y un pulpo asomado; sitio para un buzo en x 230, y 90.
//   'isla': LA ISLA CON LAS RUINAS DEL TEMPLO DE ISIS, hundida: la plataforma con escalones, bases de columnas y la estatua de un sacerdote con
//     una jarra (real). Cámara 'general': vista desde arriba en oblicuo, con EL HUECO VACÍO en la arena en el centro (un rectángulo limpio, x 130–200,
//     y 110–140) donde debería estar la tumba; suelo 164. Cámara 'cerca': la jarra grande de la arena (x 200, suelo 160, 34 px de alto) para el gag
//     del pulpo (o.pulpo 0–1: sale de la jarra); Atom con casco de buzo en x 130.
export function fondo(R, t, o = {}) { return esqueleto(R, t, V_FONDO, o, 'columnas'); }
const V_FONDO = { superficie: { general: { col: ['#9adcec', '#2a72a8'], geo: { suelo: 112 } }, cerca: { col: ['#9adcec', '#1c5a7e'], geo: { suelo: 176, agua: 70 } } },
  columnas: { general: { col: ['#3a8aa8', '#12385a'], geo: { suelo: 166 } }, cerca: { col: ['#1c5a7e', '#12385a'], geo: { suelo: 168 } } },
  isla: { general: { col: ['#1c5a7e', '#5a8a88'], geo: { suelo: 164 } }, cerca: { col: ['#3a8aa8', '#5a8a88'], geo: { suelo: 160 } } } };
export function fondoDelante(R, t, o = {}) {}

// ── I · Santo Domingo, y lo que Kathleen imagina ────────────────────────────────────────────────────────────────
// biblioteca(R, t, o). o.encuadre:
//   'ciudad': LA ZONA COLONIAL DE SANTO DOMINGO, 1990: casas de colores con balcones de hierro, buganvillas, palmeras, un coche de la época, un
//     vendedor de flores, el mar Caribe al fondo. Cámara 'general': la calle; suelo 158. Cámara 'cerca': LA FACHADA DE LA CASA con la ventana de la
//     biblioteca encendida (o.noche 0–1), macetas y una mecedora; suelo 162.
//   'sala': LA BIBLIOTECA DEL PAPÁ: estantes de caoba hasta el techo, una escalera de ruedas, un ventilador de techo que gira, un globo, un sillón
//     de cuero, una mesa grande y una ventana con palmera. o.hora 'tarde' | 'noche' | 'madrugada'; o.libros 0–1 (la pila de la mesa crece). Cámara
//     'general': los estantes a la izquierda (Kathleen saca un libro en x 80), el sillón del papá en x 214, la mesa en x 120–180; suelo 156.
//     Cámara 'cerca': LA MESA de frente con la lámpara verde, los libros abiertos y las tazas de café (x 70–250, y 104–179, en
//     bibliotecaDelante), quien se sienta detrás, de cintura para arriba: Kathleen x 130, el papá x 200, suelo 134; la ventana detrás cambia de luz.
//   'libro': EL LIBRO ABIERTO DEL QUE SALE EL SUEÑO: el libro enorme abajo (x 40–280, y 120–179) y arriba, saliendo de las páginas, una luz dorada
//     con forma de templo donde se ponen Cleopatra-Isis (x 130) y Antonio-Osiris (x 190), suelo 116; o.sale 0–1. Cámara 'cerca': LA PANTALLA DE
//     ORDENADOR DE LOS 2000 y el teclado, de lado, con sobres de luz que salen volando por la ventana (o.sobres 0–1); Kathleen en x 110, suelo 150.
export function biblioteca(R, t, o = {}) { return esqueleto(R, t, V_BIBLIOTECA, o, 'sala'); }
const V_BIBLIOTECA = { ciudad: { general: { col: ['#9adcec', '#f08a6a'], geo: { suelo: 158 } }, cerca: { col: ['#f4e6c4', '#f08a6a'], geo: { suelo: 162 } } },
  sala: { general: { col: ['#5a3820', '#b88050'], geo: { suelo: 156 } }, cerca: { col: ['#8a5a34', '#5a3820'], geo: { suelo: 134 } } },
  libro: { general: { col: ['#24305e', '#e8d8a8'], geo: { suelo: 116 } }, cerca: { col: ['#3e4c86', '#8a5a34'], geo: { suelo: 150 } } } };
export function bibliotecaDelante(R, t, o = {}) {}
// sueno(R, t, o): LO QUE KATHLEEN IMAGINA (la escena añade T.sueno_). o.encuadre:
//   'tribunal': UN TRIBUNAL SOÑADO que mezcla sala de juicios moderna y templo egipcio: el estrado, columnas de loto, el jurado de romanos en su
//     tribuna y tres sitios: EL BANQUILLO (x 100), LA SILLA DEL ABOGADO DEFENSOR, vacía e iluminada (x 160), y UN COJÍN SOBRE UN PEDESTAL para
//     la prueba (x 214, y 118), vacío. o.foco 'silla' | 'cojin' | 'banquillo'. Cámara 'general': de frente; suelo 158; la barandilla en suenoDelante.
//     Cámara 'cerca': EL PEDESTAL Y SU COJÍN VACÍO en grande (x 110–210, y 70–170) con un haz de luz y polvo; Atom cabe a su lado (x 240, suelo 168).
//   'nilo': LA ORILLA DEL NILO DE NOCHE en la leyenda: papiros, luna, agua con reflejos, estrellas grandes. Cámara 'general': Isis busca con una
//     lámpara (la luz la pone la escena o o.lampara [x, y]); suelo 156, libre x 40–270. Cámara 'cerca': una barca de papiro con las velas de luz y la luna
//     enorme detrás; suelo 138 (la barca; la borda en suenoDelante).
//   'andas': EL DESIERTO DE NOCHE: dunas, estrellas, y al fondo una torre romana encendida (x 30–60); el templo de Taposiris a la derecha en la
//     loma (x 250–300, pequeño). Cámara 'general': los sacerdotes cruzan con las andas (las dibuja c_andas) por la cresta, suelo 140, y Atom borra las
//     huellas (o.huellas 0–1: las que quedan). Cámara 'cerca': LA PUERTA PEQUEÑA DEL TEMPLO en la noche, entre los pilonos, con un farol; suelo 160.
export function sueno(R, t, o = {}) { return esqueleto(R, t, V_SUENO, o, 'tribunal'); }
const V_SUENO = { tribunal: { general: { col: ['#3e4c86', '#b88050'], geo: { suelo: 158 } }, cerca: { col: ['#24305e', '#7e6e60'], geo: { suelo: 168 } } },
  nilo: { general: { col: ['#24305e', '#1c5a7e'], geo: { suelo: 156 } }, cerca: { col: ['#24305e', '#12385a'], geo: { suelo: 138 } } },
  andas: { general: { col: ['#24305e', '#a88654'], geo: { suelo: 140 } }, cerca: { col: ['#141a38', '#a88654'], geo: { suelo: 160 } } } };
export function suenoDelante(R, t, o = {}) {}

// ── J · La oficina de Hawass, los expertos y el plató ───────────────────────────────────────────────────────────
// oficina(R, t, o). o.encuadre:
//   'despacho': LA OFICINA DE HAWASS en El Cairo, hacia 2005: escritorio enorme con bandejas de papeles, teléfono, piezas falsas, un sombrero en el
//     perchero, estantes, un mapa de Egipto, ventilador, persianas y El Cairo por la ventana. o.sobres 0–1 (LOS CORREOS SIN CONTESTAR como un montón de
//     sobres de luz que crece en la bandeja), o.reloj 0–1 (UN RELOJ DE ARENA PEQUEÑITO que se vacía sobre la mesa), o.marcas true (las marcas de las patas
//     en la alfombra). Cámara 'general': el escritorio en x 150–250 (oficinaDelante, Hawass detrás en x 204, suelo 144), la visita de pie en x 96,
//     suelo 158. Cámara 'cerca': LA SILLA DE HAWASS de lado, sin mesa por medio, sobre la ALFOMBRA ROJA (x 170–250; suelo 160): sus brazos de madera, sus
//     patas que se hunden y dejan marca (o.marcas 0–1); la visita en x 90; el reloj de arena en la esquina de la mesa (x 280).
//   'mapaMesa': UN MAPA DE EGIPTO SOBRE LA MESA con unos lugares marcados con CANDADOS pequeños (o.candados 0–1 aparecen; o.abre 0–1 uno se abre).
//     Cámara 'general': el mapa grande visto desde arriba (x 60–260, y 30–150) con el Nilo, el delta y la costa. Cámara 'cerca': LA VENTANILLA DEL AVIÓN:
//     Kathleen sentada (x 120, suelo 150) junto a la ventanilla con nubes y la costa de Egipto abajo que pasa; su bolso y los planos.
//   'expertos': LA MESA DE LOS EXPERTOS en una universidad: rollo antiguo desenrollado, lupa, lámparas, estantes, pizarra con un plano. o.rollo 0–1 (se
//     desenrolla). Cámara 'general': tres detrás de la mesa (x 90, 160 y 230, suelo 138, la mesa en oficinaDelante). Cámara 'cerca': EL TABLERO de la mesa con
//     DOS TUMBITAS de madera (una con olas azules pintadas, otra con un templo) y las figuritas (c_figurita) que se mueven; x 60–260, y 60–170.
//   'plato': UN PLATÓ DE TELEVISIÓN de hoy: focos, cámaras, un fondo con el mar y el horizonte, dos butacas y LA MISMA ALFOMBRA ROJA CON LAS MARCAS DE LA
//     SILLA. Cámara 'general': las butacas en x 120 y x 200, suelo 156. Cámara 'cerca': EL MONITOR del plató en primer término a la derecha (x 190–300, con el
//     mar dentro) y la silla de las patas marcadas a la izquierda (x 100); suelo 160.
export function oficina(R, t, o = {}) { return esqueleto(R, t, V_OFICINA, o, 'despacho'); }
const V_OFICINA = { despacho: { general: { col: ['#b88050', '#8a5a34'], geo: { suelo: 158 } }, cerca: { col: ['#b88050', '#b8302e'], geo: { suelo: 160 } } },
  mapaMesa: { general: { col: ['#8a5a34', '#e8d8a8'], geo: { suelo: 176 } }, cerca: { col: ['#9adcec', '#b8a890'], geo: { suelo: 150 } } },
  expertos: { general: { col: ['#5a3820', '#b88050'], geo: { suelo: 138 } }, cerca: { col: ['#8a5a34', '#b88050'], geo: { suelo: 170 } } },
  plato: { general: { col: ['#24305e', '#b8302e'], geo: { suelo: 156 } }, cerca: { col: ['#24305e', '#b8302e'], geo: { suelo: 160 } } } };
export function oficinaDelante(R, t, o = {}) {}

// ── K · Taposiris Magna ─────────────────────────────────────────────────────────────────────────────────────────
// templo(R, t, o). EL TEMPLO SIEMPRE IGUAL (ver arriba). o.hora 'dia' | 'atardecer' | 'noche'. o.encuadre:
//   'ruinas': LA LOMA CON EL TEMPLO junto al mar, matas, cabras y viento. Cámara 'general': el templo en x 120–280, y 50–120, el camino de tierra que llega de
//     la izquierda, el mar a la derecha; suelo 158. Cámara 'cerca': ENTRE LOS DOS PILONOS, enormes a los lados (x 0–90 y 230–319), el patio vacío y el sitio
//     donde se clava la primera estaca (x 160, suelo 160); dos vecinos y su burro caben en x 250.
//   'excavacion': EL PATIO EN PLENA EXCAVACIÓN: cuadrículas con cuerdas, cribas, carretillas, lonas, escaleras, trabajadores pequeños. o.hondo 0–1 (los
//     hoyos se hacen más hondos). Cámara 'general': suelo 156, libre x 40–260. Cámara 'cerca': LA ARENA A RAS DE SUELO con una brocha y LA MONEDA que asoma
//     (o.moneda 0–1; c_moneda la dibuja grande en x 160, y 128): los pies de los personajes quedan arriba (suelo 100 al fondo).
//   'cementerio': ALREDEDOR DEL TEMPLO, BOCAS DE TUMBAS: pozos y escaleras excavados en la roca, con lonas y faroles (cerradas y vacías, nada de huesos). Cámara
//     'general': vista alta con el templo detrás; suelo 160. Cámara 'cerca': LA RUEDA DE PRENSA: micrófonos, trípodes y cámaras en primer término
//     (temploDelante) y el templo detrás; Hawass en x 160, suelo 146.
//   'entrevista': FRENTE AL TEMPLO AL ATARDECER: dos sillas plegables, una cámara en trípode y una sombrilla. Cámara 'general': sillas en x 120 y x 180, suelo
//     160, el templo detrás con el muro alto (y 60) donde aparece Cleopatra (x 236, suelo 60). Cámara 'cerca': EL MURO DEL TEMPLO desde abajo contra el cielo
//     encendido, con el sitio de Cleopatra en lo alto (x 200, suelo 74) y abajo a la izquierda la piedra que Kathleen cepilla (x 80, suelo 168).
export function templo(R, t, o = {}) { return esqueleto(R, t, V_TEMPLO, o, 'ruinas'); }
const V_TEMPLO = { ruinas: { general: { col: ['#9adcec', '#d8b880'], geo: { suelo: 158 } }, cerca: { col: ['#9adcec', '#d8b880'], geo: { suelo: 160 } } },
  excavacion: { general: { col: ['#f2dca8', '#a88654'], geo: { suelo: 156 } }, cerca: { col: ['#d8b880', '#a88654'], geo: { suelo: 100 } } },
  cementerio: { general: { col: ['#9adcec', '#a88654'], geo: { suelo: 160 } }, cerca: { col: ['#9adcec', '#d8b880'], geo: { suelo: 146 } } },
  entrevista: { general: { col: ['#f08a6a', '#a88654'], geo: { suelo: 160 } }, cerca: { col: ['#f08a6a', '#a88654'], geo: { suelo: 168 } } } };
export function temploDelante(R, t, o = {}) {}
// tunel(R, t, o). o.encuadre:
//   'corte': LA TIERRA EN CORTE: arriba, el templo pequeño al sol; abajo, capas de roca y EL TÚNEL RECTO tallado que cruza el cuadro de lado a lado hacia el
//     mar, que asoma a la derecha con su azul. o.avanza 0–1 (la luz del casco recorre el túnel de izquierda a derecha). Cámara 'general': el túnel en y 118–144
//     (suelo 142; el personaje de pie cabe justo), el mar en x 280–319. Cámara 'cerca': LA MISMA ROCA EN CORTE MÁS CERCA: el pozo de bajada con escalera (x 60–90)
//     y el túnel alto (y 90–150, suelo 148) con agua hasta los tobillos y fragmentos de vasija.
//   'dentro': EL TÚNEL POR DENTRO en perspectiva, tallado en la caliza, con marcas de pico, nichos para lámparas y agua a los tobillos (suelo 156, reflejos).
//     o.luz [x, y] (la linterna). Cámara 'general': fuga hacia la oscuridad en el centro (x 160, y 84). Cámara 'cerca': LA PARED DEL FONDO donde Atom choca: la
//     brújula se lee aparte (c_brujula); la pared a la derecha (x 210–319), suelo 160, y una grieta por la que entra olor a mar (gotas y luz azul).
//   'griegos': EL TÚNEL DE AGUA DE LOS GRIEGOS (Samos, siglo VI a. C.): igual, tallado en roca, con un canal al lado por el que corre el agua, lámparas de
//     aceite y obreros. Cámara 'general': suelo 154, el canal en x 190–240. Cámara 'cerca': LA SALIDA DEL TÚNEL A UNA FUENTE con sol, vasijas y un niño que bebe;
//     suelo 158.
//   'laboratorio': UNA MESA DE LABORATORIO de excavación bajo una carpa: lámpara de brazo, cajas etiquetadas sin letras, brochas, pinzas. Cámara 'general': al
//     lado, UN SARCÓFAGO PINTADO Y CERRADO (c_sarcofago, x 220) y dos arqueólogos detrás de la mesa (x 100 y 150, suelo 140, mesa en tunelDelante). Cámara 'cerca':
//     LA LENGÜITA DE ORO en grande sobre un paño negro (x 160, y 110), sujeta por unas pinzas; o.pinzas 0–1.
//   'otroMundo': EL OTRO MUNDO DE LOS EGIPCIOS (la escena añade el borde de sueño): una sala de columnas de loto bajo un cielo de estrellas doradas, con el trono de
//     Osiris y una balanza de oro. Cámara 'general': Osiris en el trono (x 220, suelo 146), quien le habla en x 130, suelo 156. Cámara 'cerca': la puerta de la sala con
//     dos guardianes con cabeza de chacal y de halcón, pequeños, y el camino de estrellas; suelo 158.
export function tunel(R, t, o = {}) { return esqueleto(R, t, V_TUNEL, o, 'corte'); }
const V_TUNEL = { corte: { general: { col: ['#9adcec', '#a88654'], geo: { suelo: 142 } }, cerca: { col: ['#a88654', '#6e5434'], geo: { suelo: 148 } } },
  dentro: { general: { col: ['#6e5434', '#1c5a7e'], geo: { suelo: 156 } }, cerca: { col: ['#6e5434', '#a88654'], geo: { suelo: 160 } } },
  griegos: { general: { col: ['#7e6e60', '#a88654'], geo: { suelo: 154 } }, cerca: { col: ['#9adcec', '#b8a890'], geo: { suelo: 158 } } },
  laboratorio: { general: { col: ['#e8d8a8', '#8a5a34'], geo: { suelo: 140 } }, cerca: { col: ['#5a3820', '#8a5a34'], geo: { suelo: 176 } } },
  otroMundo: { general: { col: ['#24305e', '#a8741e'], geo: { suelo: 156 } }, cerca: { col: ['#141a38', '#2a5ab0'], geo: { suelo: 158 } } } };
export function tunelDelante(R, t, o = {}) {}

// ── L · El puerto hundido de Taposiris ──────────────────────────────────────────────────────────────────────────
// hundido(R, t, o). o.encuadre:
//   'barco': EL BARCO DE LA EXPEDICIÓN en el mar abierto, 2025, con el templo pequeño en la costa. Cámara 'general': el barco de costado (x 60–260), con grúa, antenas y
//     buzos que saltan; cubierta y 108 (gente tras la borda: hundidoDelante). Cámara 'cerca': LA CABINA CON LAS PANTALLAS: tres monitores grandes de sonar donde aparece el
//     relieve del fondo con formas rectas (o.sonar 0–1: se va dibujando), mandos y café; Kathleen x 100 y Ballard x 150, de espaldas o de lado, suelo 160.
//   'puerto': EL PUERTO HUNDIDO: FILAS DE PIEDRAS ALTÍSIMAS (cada una de casi dos pisos: 3–4 buzos de alto), columnas caídas, un piso pulido de losas y ANCLAS de piedra y
//     plomo con cepo. o.descubre 0–1 (la luz de los buzos va descubriendo la fila), o.vacio true (sin buzos ni luces, solo peces). Cámara 'general': el muelle hundido entero en
//     perspectiva, suelo 164; los buzos nadan entre y 60 y 140. Cámara 'cerca': UN ANCLA enorme en primer término (x 30–130) sobre las losas y la fila de piedras detrás; buzo en
//     x 220, y 90.
//   'boca': LA BOCA DEL TÚNEL AL FONDO DEL MAR, con borde de sueño si la escena lo pide: un arco oscuro tallado en la roca (x 180–250, y 70–140) y el puerto delante. o.linea 0–1:
//     una línea de luz que une el puerto con la boca. Cámara 'general': suelo 166; un pez entra y vuelve a salir (o.pez 0–1). Cámara 'cerca': DESDE DENTRO DE LA BOCA mirando hacia
//     fuera: el arco de roca en primer término (hundidoDelante) y el puerto azul al fondo con las filas de piedra; suelo 170.
export function hundido(R, t, o = {}) { return esqueleto(R, t, V_HUNDIDO, o, 'puerto'); }
const V_HUNDIDO = { barco: { general: { col: ['#9adcec', '#2a72a8'], geo: { suelo: 108 } }, cerca: { col: ['#24305e', '#7e6e60'], geo: { suelo: 160 } } },
  puerto: { general: { col: ['#1c5a7e', '#12385a'], geo: { suelo: 164 } }, cerca: { col: ['#3a8aa8', '#12385a'], geo: { suelo: 166 } } },
  boca: { general: { col: ['#1c5a7e', '#12385a'], geo: { suelo: 166 } }, cerca: { col: ['#12385a', '#3a8aa8'], geo: { suelo: 170 } } } };
export function hundidoDelante(R, t, o = {}) {}

// ── N · Los añadidos del reparto de planos (para no repetir encuadre dentro de una escena) ──────────────────────
// plaza(R, t, o). o.encuadre:
//   'puerta': LA PLAZA DELANTE DEL MAUSOLEO EN OBRA (el mismo de mausoleo()), al caer la tarde. Cámara 'general': LA PUERTA DE PIEDRA CERRADA enorme en
//     el centro-derecha (x 150–250, y 40–156, con el disco de Isis partido por la junta), los escalones, andamios y cestos de cantería a los lados; los hombres
//     llegan por la izquierda con unas parihuelas de manta (las pone la escena, x 40–130); suelo 158. Cámara 'cerca': LA GENTE DE ABAJO DE ESPALDAS, desde detrás
//     de sus hombros (plazaDelante: seis o siete cabezas y brazos alzados que animan, x 0–319, y 120–179, con pañuelos que se agitan; o.anima 0–1) y encima el muro
//     con dos cuerdas (x 150 y x 172, y 0–120) por las que sube el bulto (geometría { bulto: [161, 70] }) y el cabo suelto donde Atom sale volando ({ cabo: [226, 84] }).
//   'ola': EL DÍA DEL MAREMOTO (365), visto desde una azotea alta con tejas y ropa tendida: el puerto SE HA QUEDADO SIN AGUA (barcos tumbados en el lodo, peces que
//     saltan, gente pequeña que corre hacia arriba) y al fondo una pared de agua que crece en el horizonte (o.ola 0–1), con gaviotas que huyen; no golpea a nadie. Cámara
//     'general': suelo 160 (la azotea, x 20–300). Cámara 'cerca': una calle en cuesta por la que sube la gente con bultos y un perro; suelo 158.
export function plaza(R, t, o = {}) { return esqueleto(R, t, V_PLAZA, o, 'puerta'); }
const V_PLAZA = { puerta: { general: { col: ['#f08a6a', '#b8a890'], geo: { suelo: 158 } }, cerca: { col: ['#f08a6a', '#b8a890'], geo: { suelo: 178, bulto: [161, 70], cabo: [226, 84] } } },
  ola: { general: { col: ['#9adcec', '#c05a3a'], geo: { suelo: 160 } }, cerca: { col: ['#9adcec', '#b8a890'], geo: { suelo: 158 } } } };
export function plazaDelante(R, t, o = {}) {}
// rincon(R, t, o): MÁS SITIOS DE LA CASA DEL PAPÁ EN SANTO DOMINGO (la misma biblioteca de caoba que biblioteca()) y del tribunal soñado. o.encuadre:
//   'estante': Cámara 'general': LOS LOMOS DE LOS LIBROS EN GRANDE con el hueco de uno que falta, y ese libro de pie delante, EN SU PORTADA EL PERFIL DORADO DE CLEOPATRA (x 110–200,
//     y 36–140; sin letras: filetes), polvo en la luz rayada de la persiana; la mano de Kathleen la pone la escena por la derecha; suelo 170. Cámara 'cerca': EL RINCÓN DEL PAPÁ: sillón de
//     cuero (x 190, suelo 156), lámpara de pie, radio antigua, periódico en el suelo, una cotorra en su percha que se tapa con el ala (o.cotorra 0–1) y Kathleen de pie en x 100, suelo 158.
//   'madrugada': LA MESA VISTA DESDE LA VENTANA, de noche: en primer término el alféizar con macetas y una polilla que da vueltas a la lámpara (rinconDelante), Kathleen al otro
//     lado rodeada de pilas de libros (x 160, suelo 146), papeles por el suelo, el ventilador y la luna; o.libros 0–1. Cámara 'cerca' (opcional): las páginas que pasan con el viento.
//   'silla': EL TRIBUNAL SOÑADO DESDE DETRÁS DE LA SILLA VACÍA DEL ABOGADO DEFENSOR (rinconDelante: el respaldo tallado enorme en primer término, x 96–170, y 84–179, iluminado), y al
//     fondo CLEOPATRA SOLA EN EL BANQUILLO (x 214, suelo 132) con el jurado de romanos en su tribuna (x 20–90, pequeños, cuchichean); suelo 132. o.sienta 0–1: alguien ocupa la silla
//     (la melena y los hombros de Kathleen, de espaldas).
export function rincon(R, t, o = {}) { return esqueleto(R, t, V_RINCON, o, 'estante'); }
const V_RINCON = { estante: { general: { col: ['#5a3820', '#8a5a34'], geo: { suelo: 170 } }, cerca: { col: ['#8a5a34', '#5a3820'], geo: { suelo: 158 } } },
  madrugada: { general: { col: ['#24305e', '#5a3820'], geo: { suelo: 146 } } }, silla: { general: { col: ['#3e4c86', '#b88050'], geo: { suelo: 132 } } } };
export function rinconDelante(R, t, o = {}) {}
// visita(R, t, o): LA OFICINA DE HAWASS DESDE EL OTRO LADO (la misma de oficina(): persianas, ventilador, mapa, perchero con sombrero). Cámara 'general': DESDE DETRÁS DE HAWASS: su espalda, su
//   sombrero y el respaldo de la silla enormes en primer término a la derecha (visitaDelante, x 200–300, y 70–179), el escritorio con la bandeja desbordada y al fondo LA PUERTA por la que entra Kathleen
//   (x 110, suelo 146). Cámara 'cerca': EL RELOJ DE ARENA PEQUEÑITO EN PRIMER TÉRMINO sobre la mesa (x 150–170, y 118–150: es la única vista donde es grande; o.reloj 0–1: la arena que cae) y,
//   detrás de la mesa, Hawass a la derecha (x 226) y Kathleen a la izquierda (x 92), de cintura para arriba, suelo 128 (la mesa en visitaDelante). Devuelve { reloj: [x, y] }.
export function visita(R, t, o = {}) { return esqueleto(R, t, V_VISITA, o, 'entrada'); }
const V_VISITA = { entrada: { general: { col: ['#b88050', '#8a5a34'], geo: { suelo: 146 } }, cerca: { col: ['#b88050', '#5a3820'], geo: { suelo: 128, reloj: [160, 150] } } } };
export function visitaDelante(R, t, o = {}) {}

// ── M · El mapa y los objetos ───────────────────────────────────────────────────────────────────────────────────
// mapa(R, t, o): MAPA con costas reales (geo-ov.js y ov-mapas.js), de papel antiguo en relieve, sin letras; mares con olas y barquitos. o.vista:
//   'atlantico' (por omisión): del Nilo al Caribe; o.ruta 0–1: una línea que sale de Alejandría y cruza hasta Santo Domingo (o al revés con o.vuelta true, con un avión);
//   'costa': la costa de Egipto: Alejandría a la derecha (o.alejandria 0–1 luz) y Taposiris a la izquierda (o.taposiris 0–1 luz), o.ruta 0–1 entre las dos (unos 45 km), el mar
//   arriba; 'mediterraneo': de Roma a Alejandría, o.ruta 0–1 (las velas de Octavio). Devuelve { alejandria: [x, y], taposiris, santoDomingo, roma }. La barra del año y la zona de
//   Atom caen sobre mar u oscuro tranquilo.
export function mapa(R, t, o = {}) { provisional(R, t, C.mar1, C.papiro); return { alejandria: [230, 90], taposiris: [120, 96], santoDomingo: [60, 100], roma: [80, 50] }; }
// Todos los objetos: (R, x, y, t, o) con x el centro e y el SUELO (la base que apoya, con su sombra); o.escala (1 por omisión), o.dir 1 | −1. Se prueban a 1 y a 3.
// c_carta: LA CARTA DE CLEOPATRA, el hilo visual: papiro doblado en tres con SELLO ROJO de cera (la diosa con cuernos insinuada), 26 × 18 px a escala 1; o.abierta 0–1 (se despliega:
//   trazos que no se leen), o.sello 0–1 (la cera cae y se aprieta), o.brilla 0–1, o.dePie true (apoyada en un escalón), o.sinSombra true (en la mano).
export function c_carta(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 13 * s, y - 18 * s, x + 13 * s, y, C.papiro); R.rect(x - 3 * s, y - 12 * s, x + 3 * s, y - 6 * s, C.cera); }
// c_moneda: LA MONEDA DE BRONCE CON EL PERFIL DE CLEOPATRA (nariz marcada, moño y cinta, sin letras: puntos en el borde): 22 × 22 px; o.limpia 0–1 (de tierra a bronce con el perfil), o.gira 0–1.
export function c_moneda(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 11 * s, y - 22 * s, x + 11 * s, y, C.oroS); }
// c_lengua: LA LENGÜITA DE ORO: una lámina de oro de 16 × 8 px con forma de lengua, con brillo; o.pinzas true (sujeta por unas pinzas).
export function c_lengua(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 8 * s, y - 8 * s, x + 8 * s, y, C.oro); }
// c_sarcofago: UN SARCÓFAGO EGIPCIO CERRADO, pintado, de pie o tumbado (o.tumbado true): cara serena, collar, alas; 26 × 52 px de pie. Nunca abierto.
export function c_sarcofago(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 13 * s, y - 52 * s, x + 13 * s, y, C.oro); }
// c_corona: CORONA DE LAUREL Y ORO (o.tipo 'laurel' | 'isis'), 20 × 10 px. c_andas: UNAS ANDAS (las llevan dos o cuatro): plataforma con telas y flores y las dos coronas encima
//   (o.tapadas true: un bulto cuadrado cubierto con una tela oscura y estrellas, sin forma de cuerpo); 70 × 34 px; devuelve { delante: [x, y], detras: [x, y] }: las manos de los que cargan.
export function c_corona(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 10 * s, y - 10 * s, x + 10 * s, y, C.oro); }
export function c_andas(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 35 * s, y - 34 * s, x + 35 * s, y - 10 * s, C.lapis); return { delante: [x + 34 * s, y - 12 * s], detras: [x - 34 * s, y - 12 * s] }; }
// c_cofre: COFRE con oro, perlas y esmeraldas (o.abre 0–1, o.lleno 0–1), 30 × 24 px. c_lena: HAZ DE LEÑA Y ESTOPA, 30 × 20 px. c_cuerda(R, x0, y0, x1, y1, o): una cuerda gruesa trenzada, 3 px.
export function c_cofre(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 15 * s, y - 24 * s, x + 15 * s, y, C.madera); }
export function c_lena(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 15 * s, y - 20 * s, x + 15 * s, y, C.maderaS); }
export function c_cuerda(R, x0, y0, x1, y1, o = {}) { const n = Math.max(1, Math.hypot(x1 - x0, y1 - y0)); for (let i = 0; i <= n; i++) R.pset(Math.round(lerp(x0, x1, i / n)), Math.round(lerp(y0, y1, i / n)), C.papiroS); }
// c_plano: EL PLANO DE LA CRUZ (papiro con una cruz enorme y ninguna calle), en las manos de Atom, 34 × 26 px; o.gira 0–3 (cuartos de vuelta). c_brujula: BRÚJULA de latón con la aguja hacia el mar
//   (una ola pequeña en la esfera en vez de letras), 22 × 22 px; o.angulo.
export function c_plano(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 17 * s, y - 26 * s, x + 17 * s, y, C.papiro); }
export function c_brujula(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 11 * s, y - 22 * s, x + 11 * s, y, C.oroS); }
// c_calendario: CALENDARIO DE PARED de hojas (con dibujos de soles y lunas, sin números): o.hojas 0–1 (caen de una en una y después se viene encima entero: el gag 6), 40 × 44 px.
export function c_calendario(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 20 * s, y - 44 * s, x + 20 * s, y, C.crema); }
// c_figurita: FIGURITAS DE MADERA para la mesa de los expertos, 14 × 22 px: o.pieza 'octavio' | 'cleopatra' | 'sacerdote'. c_relojito: RELOJ DE ARENA PEQUEÑITO, 10 × 16 px, o.cae 0–1, o.gira 0–1.
export function c_figurita(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 7 * s, y - 22 * s, x + 7 * s, y, C.maderaL); }
export function c_relojito(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 5 * s, y - 16 * s, x + 5 * s, y, C.oro); }
// c_gagCL(R, x, y, t, o): o.pieza: 'vela' (en la mano; o.apagada, con su humo), 'cascoBuzo' (EL CASCO ANTIGUO DE BUZO de cobre para ponérselo a Atom: (x, y) es la coronilla), 'pulpo' (morado, simpático sin
//   cara de bebé: ojos rasgados; o.sale 0–1), 'escoba', 'linterna', 'estaca', 'brocha', 'maleta', 'rollo' (de planos bajo el brazo), 'higos' (la cesta), 'taburete', 'caballo' (el de Octavio, 40 × 34 px, blanco
//   con manta púrpura; o.dir), 'burro' (con alforjas), 'sobre' (un sobre de luz), 'silla' (la de Hawass, con brazos), 'lengua', 'microfono'.
export function c_gagCL(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 5 * s, y - 8 * s, x + 5 * s, y, C.madera); }
