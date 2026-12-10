// Fontanería y decorados del episodio 53 (Alejandro Magno: la vida entera del rey cuyo cuerpo desapareció), con el canon
// del 43 (relato hablado, ATOM EN ESCENA con atom-personaje.js y PAUSAS «fíjate» en el estudio del 43), al nivel de
// episodios/ESTANDAR.md: el detalle de siempre. Reutiliza, tal cual y con su cabecera, el estudio de las pausas del 43
// (hm-comun.js: estudio, estudioDelante, c_lupa, c_relojArena) y añade los decorados de la tabla del guion:
//   A Macedonia (pela, mieza, banquete, egas); B el mapa de la ruta, el ancla visual (mapaRuta y sus piezas c_*);
//   C Asia Menor (asia: el estrecho y Troya; gordio: el nudo y la tienda de Darío); D la costa y Egipto (tiro, egipto);
//   E Mesopotamia (mesopotamia: el campamento y el camino; babilonia: la terraza de los astrónomos, el palacio y el
//   taller del carro); F hacia la India (india: el Hidaspes, el Hífasis y Gedrosia); G el carro y la tumba (caminoSiria,
//   c_carroOro, sema); H Alejandría hoy (shallalat).
// FALLO 9 (apoyo, profundidad y escala; desde el 53): todo lo que está en el suelo apoya en él con su sombra (pies,
// ruedas, patas de mesa, cascos de mula); lo que está más cerca va más abajo y es más grande; nada flota ni se pisa con
// otra cosa en la misma línea de suelo. El carro de oro y los elefantes, a su escala: al menos el doble de un chibi.
// LA VIOLENCIA NUNCA SE VE: las batallas van en el mapa con fichas; las muertes se cuentan de lejos o fuera de plano;
// nada de armas en uso, cuerpos ni sangre. El sarcófago, siempre cerrado. Sin letras (solo números y símbolos).
// Personajes: ELENCO_AM (atomo/plato/kits/pixel-chibi.js) por su clave en ELENCO_CHIBI (o T.AM).
// CADA ENCUADRE TRAE DOS CÁMARAS (o.camara: 'general' y 'cerca' u otra de su cabecera); lo que va delante de los
// personajes, en <x>Delante. La barra del año (x 20–170, y 0–14) y la zona de Atom (x 278–318, y 4–44) quedan tranquilas.
//
//   import * as T from '/atomo/plato/escenas/am-comun.js';
//   const { E, R, M } = await T.preparar('am-gancho');
//   T.rodar(E, R, [[0, (t) => T.shallalat(R, t, { encuadre: 'parque' })]], { año: 2026 });
import { escena } from '/atomo/plato/escena.js';
import { crearRoma } from '/atomo/plato/kits/pixel-roma.js';
import { conChibi, ELENCO_CHIBI, tela } from '/atomo/plato/kits/pixel-chibi.js';
// el reparto por su nombre (ELENCO_CHIBI lo pisan las uniones posteriores: lo aprendido en el 43)
export { ELENCO_AM as AM } from '/atomo/plato/kits/pixel-chibi.js';
import { hex } from '/atomo/plato/kits/pixel-retro.js';
import { C as COV, rodar as rodarOv, primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, motas, fugaz, halcon } from '/atomo/plato/escenas/ov-comun.js';
import * as AT from '/atomo/plato/escenas/atom-personaje.js';

export { primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, motas, fugaz, halcon, tela, ELENCO_CHIBI, AT };
// I · el estudio de las pausas (del 43)
export { estudio, estudioDelante, c_relojArena, c_lupa } from '/atomo/plato/escenas/hm-comun.js';

const pal = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, hex(v)]));
export const C = {
  ...COV,
  ...pal({
    // Macedonia: la caliza y el estuco de los palacios, la teja roja, el mármol, los mosaicos de cantos rodados, el verde
    // del monte y los robles, el púrpura real y el oro
    caliza: '#d8ccb0', calizaS: '#a89a7c', calizaL: '#efe6d0', estuco: '#e8dcc4', teja: '#a84a2e', tejaS: '#6e2e1c',
    marmol: '#ece6da', marmolS: '#b4ac9c', monte: '#5a7a4a', monteS: '#3a5232', roble: '#4a6a3a', robleS: '#2e4426',
    purpura: '#6a2a7a', purpuraS: '#4a1c58', oro: '#e0b440', oroS: '#a8822a', oroL: '#f8e08a', bronce: '#b8823a', bronceS: '#7a5424',
    // el mar Egeo y el Mediterráneo, la arena de la costa, el desierto de Libia y el oasis
    mar: '#2a6a9a', marS: '#1a4a72', marL: '#6ab0d8', espuma: '#e8f4f8', arena: '#e0c48a', arenaS: '#b89a60', arenaL: '#f4e0b0',
    duna: '#e8b86a', dunaS: '#b8843a', palmera: '#4a7a3a', palmeraS: '#2e5226',
    // Mesopotamia: el adobe y el ladrillo vidriado azul de Babilonia, el barro de las tablillas, la luna roja
    adobe: '#c89a6a', adobeS: '#8e6a44', vidriado: '#2a5aa8', vidriadoL: '#5a8ad8', barro: '#a8784a', barroS: '#6e4a2a',
    lunaRoja: '#b8402a', lunaRojaS: '#6e2018', noche: '#1a1e3a', nocheL: '#2e3460',
    // la India: el verde del monzón, el río ancho y pardo, el azafrán
    monzon: '#3a7a3a', monzonS: '#24522a', rioPardo: '#7a6a4a', rioPardoL: '#a8946a', azafran: '#e0902e',
    // la Alejandría de hoy: el asfalto, los coches, las fachadas color arena con balcones, la caliza de los cimientos
    asfalto: '#4a4a52', asfaltoS: '#2e2e36', fachada: '#d8c4a0', fachadaS: '#a8946e', farol: '#ffd890', agua: '#3a5a6a',
  }),
};

export async function preparar(id) {
  const E = await escena(id, 'ep53');
  const R = conChibi(await crearRoma(document.getElementById('lienzo')));
  // la barra del año: Macedonia (el casco), la conquista (la lanza), los sucesores y Roma (la corona) y hoy (la pala)
  Object.assign(R.ICONOS, {
    casco: ['..###..', '.#####.', '##.#.##', '##.#.##', '#######', '.#...#.', '.#...#.'],
    lanza: ['......#', '.....##', '....#..', '...#...', '..#....', '.#.....', '#......'],
    corona: ['#..#..#', '#.###.#', '#######', '#######', '.#####.', '.......', '.......'],
    pala: ['..###..', '..#.#..', '...#...', '...#...', '..###..', '.#####.', '..###..'],
  });
  R.tramosTiempo([[-360, -336, R.PALA.ORO, 'casco'], [-336, -323, R.PALA.ROJO, 'lanza'], [-323, 2000, R.PALA.MORADO ?? R.PALA.ROJO, 'corona'], [2000, 2027, R.PALA.AZUL ?? R.PALA.ROJO, 'pala']]);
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
const geo = (o, encDef, camDef, extra = {}) => ({ encuadre: o.encuadre ?? encDef, camara: o.camara ?? camDef, suelo: 150, libre: [40, 270], ...extra });

// ── A · Macedonia ────────────────────────────────────────────────────────────────────────────────────────────────
// pela(R, t, o): PELA, la capital de Macedonia, hacia el 356–340 a. C. (todo NUESTRO, por atributos: nada de una
// reconstrucción concreta). o.luz 'dia' (por omisión) o 'tarde' (el sol bajo, dorado).
// o.encuadre:
//   'palacio' (por omisión): EL PATIO DEL PALACIO. Cámara 'general': un peristilo de columnas dóricas de caliza estucada
//     con su entablamento y la teja roja, el suelo de mosaico de cantos rodados (blanco y negro, con un motivo de caza
//     de león sin letras), una fuente, un olivo en una gran tinaja, cortinas púrpura que se mecen entre columnas,
//     criados pequeños de fondo que cruzan con ánforas y una cesta, palomas que picotean; al fondo, por encima del
//     tejado, los montes verdes de Macedonia con robles y el cielo con nubes a tres velocidades. A la derecha, bajo la
//     galería, una CUNA de madera tallada con su manta púrpura (Olimpia junto a ella; un escudo pequeño con un león
//     colgado en la pared), y a la izquierda, el portón abierto por el que se ve a lo lejos un jinete que se va (Filipo,
//     una figura de 8 px que la función pinta si o.jinete 0–1 lo saca por el camino). Suelo y 150, libre x 40–260.
//     Cámara 'cerca': la galería con la cuna de cerca (cuna x ≈ 200, y 150): la madera tallada, la manta, una lámpara
//     de aceite, un telar con su tela a medio tejer, la pared estucada con un friso pintado (grecas) y el escudo.
//   'llanura': LA LLANURA JUNTO AL PALACIO donde se prueba al caballo: hierba alta que se mece, un cercado de troncos,
//     el palacio pequeño al fondo sobre su colina, montañas azuladas, EL SOL bien visible (o.sol: [x, y], por omisión
//     arriba a la izquierda x 60, y 40) para que se lea el gag y la pausa (el niño gira al caballo hacia el sol). La
//     función devuelve sol [x, y] y la dirección de las sombras (las sombras de lo que pinte la escena van al lado
//     contrario del sol). Gente de la corte pequeña mirando junto al cercado, una tienda de mercader con sus mantas.
//     Cámara 'general': el cercado entero, el caballo y los personajes caben en x 80–240, suelo y 152. Cámara 'cerca':
//     más cerca, a la altura de la hierba, con la sombra larga en el suelo bien legible (suelo y 156).
// pelaDelante: hierba alta y flores en las esquinas de abajo (llanura); en 'palacio' general, una columna en el borde
// derecho y una maceta abajo a la izquierda. LLAMA A pelaDelante DESPUÉS DE LOS ACTORES.
// Devuelve { encuadre, camara, suelo, libre, cuna, sol, portón } según el encuadre.
export function pela(R, t, o = {}) { provisional(R, t, C.caliza, C.monte); return geo(o, 'palacio', 'general', { sol: o.sol ?? [60, 40], cuna: [200, 150] }); }
export function pelaDelante(R, t, o = {}) {}

// mieza(R, t, o): EL SANTUARIO DE LAS NINFAS DE MIEZA, la escuela de Aristóteles (hacia el 343 a. C.): un bosque de
// robles y plátanos en ladera, rocas de caliza con cuevas poco profundas y una galería de columnas de madera con un
// pórtico pequeño excavado en la roca, un manantial que cae a una pila de piedra, bancos de piedra, rollos en cestas,
// macetas con plantas que se estudian, un esqueleto de pez y conchas sobre una mesa (la clase de ciencias), aves.
// o.luz 'dia' (por omisión) o 'noche' (la luna entre los árboles, una lámpara de aceite en la cueva, luciérnagas).
// o.encuadre:
//   'bosque' (por omisión): cámara 'general': el claro con la galería y la cueva al fondo, sitio para Aristóteles y
//     cuatro chicos de pie o sentados (suelo y 150, libre x 50–250; un banco de piedra en x 90–150, asiento y 140).
//     Cámara 'cerca': la mesa de piedra con las plantas, las conchas y los rollos, la pared de roca y la planta que
//     cuelga; suelo y 154.
//   'cueva': de noche dentro de la cueva-dormitorio: un camastro con su manta y la ALMOHADA (x 150, y 136: el rollo de
//     la Ilíada y un puñal envainado debajo, a la escena le basta con que se lea el bulto del rollo), la lámpara de aceite
//     en un nicho, ánforas, la boca de la cueva con el bosque y la luna. Cámara 'general' y 'cerca' (el camastro de
//     cerca para el gag de la almohada con Atom; la escena pinta el rollo que se desenrolla).
// miezaDelante: helechos y raíces en las esquinas de abajo; en 'cueva', el borde de roca de la boca.
export function mieza(R, t, o = {}) { provisional(R, t, C.roble, C.caliza); return geo(o, 'bosque', 'general', { banco: [90, 150, 140], almohada: [150, 136] }); }
export function miezaDelante(R, t, o = {}) {}

// banquete(R, t, o): LA SALA DE BANQUETES, de noche, a la luz de lámparas de aceite y braseros. o.lugar 'pela' (por
// omisión: la boda de Filipo, 337 a. C.: paredes estucadas en rojo pompeyano y ocre con frisos, el suelo de mosaico de
// cantos rodados con un ciervo, guirnaldas de mirto y cintas de boda) o 'samarcanda' (328 a. C.: una sala de adobe y
// madera de cedro con tapices persas colgados, alfombras, columnas de madera pintada, más oscura y roja).
// Divanes (klinai) en U alrededor, con sus mesitas bajas con fruta, pan y cráteras de vino, músicos pequeños con flauta
// doble y lira al fondo, criados que sirven con jarras, lámparas colgadas que se mecen y dan su luz cálida que tiembla.
// Cámara 'general': la sala entera desde la puerta (suelo y 152; los divanes de la izquierda x 20–110 y los de la
// derecha x 210–300, asiento y 136; el centro x 120–200 libre: por ahí vuela la copa y cae Filipo, que tropieza con el
// diván de la derecha). Cámara 'cerca': el diván de Filipo y su mesita de cerca, la lámpara, la pared con el friso.
// banqueteDelante: el borde de un diván y una mesita con fruta abajo a la izquierda, una lámpara de pie a la derecha.
// LLAMA A banqueteDelante DESPUÉS DE LOS ACTORES. Devuelve divanes [[x0, x1, asiento], …] y centro [x0, x1].
export function banquete(R, t, o = {}) { provisional(R, t, C.teja, C.noche); return geo(o, 'sala', 'general', { suelo: 152, divanes: [[20, 110, 136], [210, 300, 136]], centro: [120, 200] }); }
export function banqueteDelante(R, t, o = {}) {}

// egas(R, t, o): EL TEATRO DE EGAS (336 a. C.) al amanecer del día de la boda de la hija de Filipo: la gradería de
// piedra en semicírculo en la ladera, llena de gente pequeña (puntos de color que se mueven, que se levantan), la
// orquesta circular de tierra batida, las guirnaldas, los estandartes sin letras, las estatuas de los doce dioses que
// pasan en procesión (siluetas en andas), el palacio arriba en la colina y el valle con la niebla de la mañana.
// La muerte de Filipo NO se ve: la escena lo cuenta con la multitud que se levanta y la luz; la función solo da
// o.alboroto 0–1 (la gente de las gradas se levanta y se agita) y o.procesion 0–1 (las andas que cruzan).
// Cámara 'general': el teatro entero desde arriba de la gradería; la entrada a la orquesta (x 150, y 140). Cámara
// 'cerca': la entrada de la orquesta y la primera fila con las autoridades (asientos de honor de mármol), suelo y 152.
// Devuelve entrada [x, y] y orquesta [x0, x1, y].
export function egas(R, t, o = {}) { provisional(R, t, C.caliza, C.monte); return geo(o, 'teatro', 'general', { entrada: [150, 140], orquesta: [100, 220, 150] }); }

// ── B · El mapa de la ruta (el ancla visual) ─────────────────────────────────────────────────────────────────────
// mapaRuta(R, t, o): EL GRAN MAPA DEL MUNDO ANTIGUO, de Grecia a la India, extendido sobre la mesa grande del estudio de
// Atom (madera, lámpara, tinteros, compás, una lupa, rollos y pesas que sujetan las esquinas). Es un mapa NUESTRO de
// pergamino, sin letras: las costas del Mediterráneo oriental, el mar Negro, el Caspio y el golfo Pérsico, los ríos
// (Nilo, Éufrates, Tigris, Indo y sus afluentes: Hidaspes e Hífasis), montañas en relieve (los Zagros, el Hindu Kush),
// los desiertos con su trama de puntos (Libia, Gedrosia), pequeños dibujos de ciudades (una columna = una ciudad
// griega; un zigurat = Babilonia; una pirámide = Egipto), olas y una rosa de los vientos. LAS CIUDADES de la ruta, en
// coordenadas fijas que la función devuelve en r.lugares: pela, troya, gordio, iso, tiro, alejandria, siwa, gaugamela,
// babilonia, persepolis, ecbatana, samarcanda, hidaspes, hifasis, gedrosia, siria (Damasco).
// o.ruta 0–1: la LÍNEA DE LA RUTA que se va dibujando (tinta roja con su punteado) por el orden de la campaña: Pela →
// Troya → Gordio → Iso → Tiro → Alejandría → Siwa → (vuelta) → Gaugamela → Babilonia → Persépolis → Ecbatana →
// Samarcanda → Hidaspes → Hífasis → (vuelta por Gedrosia) → Babilonia. o.rutaCarro 0–1: la línea dorada del carro
// fúnebre de Babilonia a Siria, que en Damasco GIRA HACIA EL SUR, hacia Egipto (el gancho y el acto 8).
// o.luz 'lampara' (por omisión: la luz cálida de la lámpara en el centro, las esquinas en sombra) o 'dia'.
// Cámara 'general': el mapa entero visto desde arriba un poco inclinado (la mesa ocupa x 10–310, y 40–175; Atom puede
// estar de pie al borde de la mesa en x 280–310, y 120); cámara 'cerca': un tramo del mapa al doble (o.centro: el
// nombre de un lugar de r.lugares; por omisión 'babilonia'), con su relieve y su textura de pergamino.
// Devuelve { lugares: { pela: [x, y], … } (en la cámara pedida), ruta: [x, y] (dónde va la punta de la línea), mesa }.
export function mapaRuta(R, t, o = {}) {
  provisional(R, t, C.arenaL, C.barro);
  const lugares = { pela: [62, 70], troya: [92, 82], gordio: [112, 84], iso: [132, 98], tiro: [134, 116], alejandria: [118, 134], siwa: [96, 140],
    gaugamela: [170, 90], babilonia: [178, 112], persepolis: [214, 124], ecbatana: [200, 96], samarcanda: [242, 66], hidaspes: [272, 98], hifasis: [286, 102], gedrosia: [250, 134], siria: [142, 106] };
  return geo(o, 'mapa', 'general', { lugares, mesa: [10, 40, 310, 175] });
}
// c_ficha(R, x, y, t, o): una FICHA DE MADERA de ejército sobre el mapa (un disco grueso de 7 px con su canto y su
// sombra; o.tipo 'macedonia' — roja con un sol de dieciséis rayos en relieve —, 'persia' — azul con una flor —, 'india' —
// verde con un elefante — o 'carro' — dorada con una rueda —; o.cae 0–1: se vuelca, rueda y cae por el borde de la
// mesa (el gag); o.boca 'abajo' la pone del revés, lisa con un signo de interrogación: los sospechosos del aviso).
export function c_ficha(R, x, y, t, o = {}) { R.disco(x, y, 4, C.teja); }
// c_caballito(R, x, y, t, o): un CABALLITO DE MADERA de juguete (unos 30 px de largo) sobre la mesa del estudio, con su
// sombra; o.lampara [x, y] (la lámpara que lo alumbra): la sombra del caballito se proyecta al lado contrario y salta
// cuando la lámpara se mueve; con la lámpara delante del caballito (o.frente true) la sombra queda detrás, oculta.
export function c_caballito(R, x, y, t, o = {}) { R.rect(x - 12, y - 10, x + 12, y, C.barro); }
// c_tablilla(R, x, y, t, o): una TABLILLA DE BARRO cocido babilonia (unos 26 × 18 px) con renglones de cuña (sin
// letras: trazos de cuña en hileras), el canto gastado y su sombra; o.brillo [fila, 0–1]: una línea de cuñas que se
// ilumina (la del eclipse, la de la batalla); o.grande true: al doble, para la pausa.
export function c_tablilla(R, x, y, t, o = {}) { R.rect(x - 13, y - 9, x + 13, y + 9, C.barro); }
// c_maquetaTiro(R, x, y, t, o): la MAQUETA DE LA PAUSA DE TIRO en una bandeja de agua (unos 90 × 50 px) sobre la mesa
// del estudio: una piedra (la isla) a la derecha, la costa a la izquierda, olas que llegan de la derecha; o.arena 0–1:
// la arena se va acumulando detrás de la piedra (en la sombra de las olas); o.dique 0–1: aparece el dique encima del
// banco de arena; o.siglos 0–1: la arena crece a los dos lados del dique hasta unir la isla con la costa (el tómbolo).
export function c_maquetaTiro(R, x, y, t, o = {}) { R.rect(x - 45, y - 25, x + 45, y + 25, C.mar); }

// ── C · Asia Menor ───────────────────────────────────────────────────────────────────────────────────────────────
// asia(R, t, o): o.encuadre:
//   'estrecho' (por omisión): EL HELESPONTO (334 a. C.) en primavera: la playa de Asia con sus dunas y matas, el mar
//     del estrecho con olas, y la flota (trirremes y barcos de carga con velas cuadradas, remos que suben y bajan) que
//     cruza desde la costa de Europa al fondo; un barco grande llegando a la orilla (proa en x ≈ 120, y 140). La lanza
//     la pinta la escena (clavada en la arena en x ≈ 170, y 150). Cámara 'general' (la flota entera, suelo de la playa
//     y 152) y 'cerca' (la orilla con la proa del barco, la espuma y la arena mojada, suelo y 156).
//   'troya': LAS RUINAS DE TROYA (Ilión), entonces un pueblo pequeño sobre la colina: muros de piedra antiguos
//     derrumbados, un templo pequeño de Atenea, casas humildes, cabras, la llanura con el río y el mar al fondo, y dos
//     TÚMULOS de tierra con una estela cada uno (Aquiles x ≈ 110, Patroclo x ≈ 210; la corona la pone la escena en la
//     estela). Cámara 'general' y 'cerca' (los dos túmulos de cerca, con hierba y amapolas que se mecen).
// asiaDelante: matas de la playa o piedras caídas en las esquinas de abajo.
// Devuelve proa [x, y], lanza [x, y], tumbas [[x, y], [x, y]].
export function asia(R, t, o = {}) { provisional(R, t, C.mar, C.arena); return geo(o, 'estrecho', 'general', { proa: [120, 140], lanza: [170, 150], tumbas: [[110, 140], [210, 140]] }); }
export function asiaDelante(R, t, o = {}) {}

// gordio(R, t, o): o.encuadre:
//   'nudo' (por omisión): EL TEMPLO DE GORDIO (333 a. C.): una sala de piedra y madera en penumbra con un haz de luz
//     que entra por arriba, columnas de madera, ofrendas, y en el centro EL CARRO ANTIGUO de madera (unos 70 px de
//     largo, ruedas macizas en el suelo con su sombra, el timón) atado al yugo con EL NUDO enorme de corteza de cornejo
//     (x ≈ 160, y 120): una maraña de cuerda sin cabos a la vista. o.nudo 'entero' (por omisión), 'cortado' (dos cabos
//     colgando y el yugo suelto) o 'sinClavija' (la clavija del timón fuera, el nudo flojo). Sacerdotes pequeños de
//     fondo. Cámara 'general' (suelo y 152, sitio para Alejandro y soldados a los lados x 40–110 y x 210–290) y 'cerca'
//     (el nudo al doble, para el gag de Atom con sus cordones al lado).
//   'tienda': LA TIENDA REAL PERSA tras Iso (333 a. C.), por dentro: telas de lana bordadas en púrpura y oro, alfombras,
//     cojines, un brasero, lámparas, cofres, una mesita con vajilla de plata; de noche (o.luz 'noche', por omisión: la
//     lámpara y el llanto en la penumbra) o de mañana (o.luz 'dia': la luz por la entrada abierta, x 250–300). Cámara
//     'general' (Sisigambis y sus damas a la izquierda x 50–120; la entrada a la derecha; suelo y 152) y 'cerca'.
// gordioDelante: en 'nudo', el borde de una columna y ofrendas abajo; en 'tienda', un cojín y la cortina de la entrada.
// Devuelve nudo [x, y], entrada [x0, x1] y suelo.
export function gordio(R, t, o = {}) { provisional(R, t, C.adobeS, C.purpura); return geo(o, 'nudo', 'general', { suelo: 152, nudo: [160, 120], entrada: [250, 300] }); }
export function gordioDelante(R, t, o = {}) {}

// ── D · La costa y Egipto ────────────────────────────────────────────────────────────────────────────────────────
// tiro(R, t, o): TIRO (332 a. C.): la ciudad en su ISLA a casi un kilómetro de la costa, con murallas altísimas que salen
// del agua, torres, el puerto y los barcos fenicios; la costa de tierra firme a la izquierda con el campamento y las
// máquinas de asedio (torres de madera cubiertas de pieles, sin uso violento a la vista). o.dique 0–1: EL DIQUE de
// piedra y tierra que avanza de la costa hacia la isla (hombres pequeños que echan rocas, carretillas, troncos clavados;
// desde las murallas, flechas que caen al agua sin dar a nadie). o.brecha 0–1: los barcos de la flota llegan al pie de
// la muralla del sur y un trozo de muralla se derrumba en polvo (sin gente). o.epoca 'hoy': la PENÍNSULA de hoy, la
// misma vista con el istmo de arena ancho, casas, palmeras, la carretera y coches pequeños donde estaba el dique.
// Cámara 'general' (vista desde la costa, alta; la isla a la derecha x 190–310) y 'cerca' (el dique de cerca con los
// hombres trabajando, el agua y la muralla al fondo; suelo y 154).
// Devuelve isla [x0, x1], dique [x de la punta, y].
export function tiro(R, t, o = {}) { provisional(R, t, C.mar, C.caliza); return geo(o, 'tiro', 'general', { isla: [190, 310], dique: [120, 140] }); }

// egipto(R, t, o): o.encuadre:
//   'costa' (por omisión): LA COSTA DONDE NACE ALEJANDRÍA (331 a. C.): una franja de arena y caliza entre el mar y un
//     lago, la isla de Faros enfrente, un pueblito de pescadores (Racotis) con barcas, palmeras, y EL PLANO DE LA CIUDAD
//     marcado en el suelo con HARINA de cebada (líneas blancas en cuadrícula: o.plano 0–1 las va trazando; o.pajaros
//     0–1: una bandada enorme de gorriones y gaviotas baja y se lo come, las líneas se borran a mordiscos). Sacos de
//     harina abiertos. Cámara 'general' (suelo y 152, el plano en x 60–260, y 140–170) y 'cerca' (las líneas de harina
//     al ras del suelo y los pájaros, para el gag de Atom con el saco).
//   'siwa': EL DESIERTO Y EL OASIS DE SIWA: o.camara 'general' es el desierto de dunas con la caravana pequeña (camellos,
//     mulas y soldados en fila por la cresta; o.lluvia 0–1: una nube oscura que descarga una cortina de lluvia sobre
//     ellos, charcos que brillan) y 'cerca' es el OASIS: palmeras datileras, el lago salado, el templo del oráculo de
//     Amón en su peña (muros de piedra en talud, la puerta con su sombra en x 160, y 140), el sacerdote sale a la puerta
//     (lo pinta la escena). Suelo y 152.
// egiptoDelante: matas de la orilla o piedras del desierto abajo.
// Devuelve plano [x0, y0, x1, y1], puerta [x, y], caravana [x, y].
export function egipto(R, t, o = {}) { provisional(R, t, C.arena, C.mar); return geo(o, 'costa', 'general', { suelo: 152, plano: [60, 140, 260, 170], puerta: [160, 140], caravana: [160, 100] }); }
export function egiptoDelante(R, t, o = {}) {}

// ── E · Mesopotamia ──────────────────────────────────────────────────────────────────────────────────────────────
// mesopotamia(R, t, o): o.encuadre:
//   'campamento' (por omisión): EL CAMPAMENTO MACEDONIO DE NOCHE tras cruzar el Tigris (331 a. C.): tiendas de cuero en
//     filas, hogueras con chispas, lanzas largas (sarisas) en pabellones, caballos atados, soldados pequeños sentados que
//     miran al cielo; el río al fondo con reflejos. LA LUNA: o.eclipse 0–1 la va oscureciendo hasta el ROJO COBRIZO
//     (sombra de la Tierra que avanza por un lado, el borde algo más claro), y el campamento se vuelve rojizo. La luna en
//     x 220, y 40. Cámara 'general' (suelo y 152) y 'cerca' (una hoguera con soldados y la luna arriba; los adivinos con
//     su túnica blanca a la izquierda). Devuelve luna [x, y].
//   'camino': EL CAMINO DE LAS ESTEPAS DE PARTIA (330 a. C.) al amanecer: tierra seca, matas, un carro persa volcado y
//     abandonado de lejos, un manantial, un caballo suelto; SIN CUERPOS: Darío ya está cubierto por el manto de
//     Alejandro (lo pinta la escena como un bulto púrpura de lejos). Cámara 'general' y 'cerca'.
// mesopotamiaDelante: matas y piedras abajo; en 'campamento', una hoguera abajo a la izquierda.
export function mesopotamia(R, t, o = {}) { provisional(R, t, C.noche, C.adobeS); return geo(o, 'campamento', 'general', { suelo: 152, luna: [220, 40] }); }
export function mesopotamiaDelante(R, t, o = {}) {}

// babilonia(R, t, o): BABILONIA. o.encuadre:
//   'terraza' (por omisión): LA TERRAZA DE LOS ASTRÓNOMOS de noche, en lo alto del zigurat o de un templo: el parapeto
//     de ladrillo, una mesa con TABLILLAS de barro, cálamos, un cuenco de agua para mirar el reflejo del cielo, lámparas,
//     el cielo estrellado enorme con la Vía Láctea y la ciudad dormida abajo con sus azoteas, el Éufrates y la puerta
//     de Ishtar a lo lejos (ladrillo vidriado azul con animales en relieve dorados). Cámara 'general' (dos astrónomos
//     escriben; suelo y 150) y 'cerca' (la mesa con las tablillas al doble, una de ellas sobre un atril en x 160, y 120).
//   'palacio': EL PALACIO DE NABUCODONOSOR (323 a. C.): una sala grande de ladrillo con el friso de leones vidriados,
//     columnas, cortinas, una cama real con dosel a la derecha (x 220–290, el colchón en y 132) donde yace Alejandro
//     enfermo (lo pinta la escena), braseros, luz de tarde que entra por lo alto; los soldados desfilan de izquierda a
//     derecha por delante (sitio x 20–200, suelo y 152). Cámara 'general' y 'cerca' (la cama de cerca).
//   'taller': EL TALLER DONDE SE CONSTRUYE EL CARRO FÚNEBRE (323–321 a. C.): un patio con andamios de madera,
//     artesanos pequeños que martillean láminas de oro, redes doradas tendidas, campanillas colgadas, rollos de tela
//     púrpura, sacos y fraguas con humo; en el centro, el CARRO A MEDIO HACER (usa c_carroOro con o.hecho 0–1). Mulas
//     esperando en un corral a la derecha. Cámara 'general' (suelo y 154) y 'cerca'.
// babiloniaDelante: en 'terraza', el parapeto de delante y una lámpara; en 'palacio', una columna y el borde del dosel;
// en 'taller', un andamio y herramientas. Devuelve mesa, cama [x0, x1, y], carro [x, suelo].
export function babilonia(R, t, o = {}) { provisional(R, t, C.adobe, C.vidriado); return geo(o, 'terraza', 'general', { mesa: [120, 200, 130], cama: [220, 290, 132], carro: [160, 154] }); }
export function babiloniaDelante(R, t, o = {}) {}

// ── F · Hacia la India ───────────────────────────────────────────────────────────────────────────────────────────
// india(R, t, o): o.encuadre:
//   'hidaspes' (por omisión): EL RÍO HIDASPES en el monzón (326 a. C.): un río ancho y pardo crecido por la lluvia, la
//     orilla de enfrente con el ejército de Poro y su MURALLA DE ELEFANTES de guerra (elefantes con sus torretas y
//     gualdrapas de colores, a su escala: el doble o más de un chibi; trompas y orejas que se mueven) y la orilla de acá
//     con el campamento macedonio; la lluvia que cae a ratos (o.lluvia 0–1), nubes de tormenta, relámpagos lejanos,
//     palmeras y cañas. Sin combate. Cámara 'general' y 'cerca' (la orilla de acá con Poro y Alejandro frente a frente,
//     suelo y 154, un elefante grande detrás de Poro en x 230–300). Devuelve elefantes [[x, y], …].
//   'hifasis': LA ORILLA DEL HÍFASIS (326 a. C.): el campamento cansado y embarrado bajo la lluvia, la tienda de
//     Alejandro cerrada (x 200–270, con su lámpara dentro), soldados pequeños sentados de espaldas con los escudos en el
//     suelo; al otro lado del río, montañas y el horizonte que nadie cruzará. Junto a la tienda, una piedra con hierba:
//     la TUMBA DE BUCÉFALO (un túmulo con una estela y flores; o.tumba true). Cámara 'general' y 'cerca' (la tienda).
//   'gedrosia': EL DESIERTO DE GEDROSIA (325 a. C.): dunas y roca bajo un sol blanco, calima que tiembla, la columna del
//     ejército pequeña y lejana que avanza, carros abandonados en la arena (sin cuerpos), y un CHARCO pequeño entre rocas
//     (x 120, y 150). Cámara 'general' y 'cerca' (el charco y la arena donde Alejandro derrama el agua del casco).
// indiaDelante: cañas y barro en el Hidaspes y el Hífasis; piedras en Gedrosia.
export function india(R, t, o = {}) { provisional(R, t, C.monzon, C.rioPardo); return geo(o, 'hidaspes', 'general', { suelo: 154, elefantes: [[250, 120]], tienda: [200, 270], charco: [120, 150] }); }
export function indiaDelante(R, t, o = {}) {}

// ── G · El carro y la tumba ──────────────────────────────────────────────────────────────────────────────────────
// c_carroOro(R, x, suelo, t, o): EL CARRO FÚNEBRE DE ALEJANDRO (Diodoro 18.26–27): un pequeño TEMPLO DE ORO sobre
// cuatro ruedas (ruedas con radios y llantas de hierro, apoyadas en el suelo con su sombra), una bóveda de oro con
// escamas de piedras de colores, columnas jónicas doradas en las esquinas, una red de oro entre ellas con CAMPANILLAS que
// se balancean con el paso, una corona de olivo en lo alto, y delante el tiro de MULAS en filas de cuatro con collares
// dorados y campanillas (o.mulas: cuántas se ven, por omisión 12, las demás salen del cuadro; patas que andan si o.anda).
// El templete mide unos 70 px de alto y 60 de largo (más del doble de un chibi); el sarcófago no se ve (la red y las
// telas púrpura lo tapan). x = el centro del templete, suelo = la línea de las ruedas. o.dir 1 / -1; o.brillo 0–1 (el
// sol que lo hace brillar); o.hecho 0–1 (el taller: de solo el bastidor de madera a terminado). Devuelve
// { x0, x1, techo } para colocar a la gente alrededor.
export function c_carroOro(R, x, suelo, t, o = {}) { R.rect(x - 30, suelo - 70, x + 30, suelo, C.oro); return { x0: x - 30, x1: x + 30, techo: suelo - 70 }; }

// caminoSiria(R, t, o): EL CAMINO DE SIRIA (321 a. C.), polvoriento, entre colinas secas con olivos y algarrobos, un
// pueblo de adobe con azoteas planas y un pozo, la gente que sale a mirar (figuras pequeñas de fondo que se asoman, que
// corren), polvo que levanta el paso. o.luz 'tarde' (por omisión: el atardecer dorado del gancho) o 'dia'.
// o.encuadre:
//   'camino' (por omisión): cámara 'general': el camino cruza el cuadro de izquierda a derecha (suelo y 150) con el pueblo
//     a la izquierda y un CRUCE de caminos a la derecha (x 240): uno sigue al oeste (hacia Macedonia), el otro baja al sur
//     (hacia Egipto); el carro (c_carroOro, lo pone la escena) pasa por aquí. Cámara 'cerca': el carro de cerca a la
//     altura de las mulas, con el pueblo detrás y el polvo.
//   'loma': cámara 'general': desde el cruce, mirando al sur: a lo lejos, unos jinetes que se acercan levantando polvo
//     por detrás (o.perseguidores 0–1), y en lo alto de una LOMA a la derecha (cresta y 96, x 200–300) aparece una FILA
//     DE SOLDADOS con lanzas a contraluz (o.ejercito 0–1 los hace subir) con un jinete con capa delante (lo pinta la
//     escena: de espaldas y a contraluz, sin cara, o de frente, Ptolomeo, en el acto 8). El sol bajo detrás de la loma.
//     Cámara 'cerca': el jinete de la loma más cerca, a contraluz, con el sol detrás y el polvo dorado.
// caminoSiriaDelante: matas, piedras y un poste de camino abajo. Devuelve cruce [x, y], loma [x0, x1, cresta], jinete
// [x, y] (dónde se planta el jinete de la loma).
export function caminoSiria(R, t, o = {}) { provisional(R, t, C.arena, C.oro); return geo(o, 'camino', 'general', { cruce: [240, 150], loma: [200, 300, 96], jinete: [250, 96] }); }
export function caminoSiriaDelante(R, t, o = {}) {}

// sema(R, t, o): EL SEMA, el mausoleo de Alejandro en la Alejandría romana. o.encuadre:
//   'cripta' (por omisión): la CRIPTA (30 a. C.): una sala subterránea de mármol con una cúpula pequeña, columnas, la luz
//     que baja por una abertura y las lámparas; en el centro, sobre un podio con escalones, el SARCÓFAGO SIEMPRE CERRADO
//     (de cristal opaco con reflejos dorados o de piedra tallada: x 130–190, y 108–132), guirnaldas, ofrendas y coronas
//     viejas al pie (la corona de oro de Augusto la deja la escena en x 160, y 134). Cámara 'general' (suelo y 152,
//     sitio a los lados del podio) y 'cerca' (el podio y el sarcófago al doble, cerrado).
//   'siglos': LA CIUDAD QUE CAMBIA CON LOS SIGLOS, vista desde lo alto: o.siglo 0–1 hace pasar el tiempo sobre el mismo
//     encuadre: la Alejandría romana con el mausoleo de cúpula (x 160) → columnas que caen y el mar que entra de lejos
//     (el tsunami del 365, como una ola gris que avanza y se retira, sin gente) → iglesias con cúpula y campanario y
//     luego mezquitas con alminar que crecen encima → la ciudad moderna; el mausoleo se va enterrando y desaparece.
//     Buscadores pequeños con faroles y palas que excavan aquí y allá (o.buscadores true). Cámara 'general'.
// semaDelante: el borde de una columna y una lámpara en 'cripta'.
export function sema(R, t, o = {}) { provisional(R, t, C.marmol, C.oroS); return geo(o, 'cripta', 'general', { suelo: 152, sarcofago: [130, 108, 190, 132], corona: [160, 134] }); }
export function semaDelante(R, t, o = {}) {}

// ── H · Alejandría hoy ───────────────────────────────────────────────────────────────────────────────────────────
// shallalat(R, t, o): LOS JARDINES DE SHALLALAT en Alejandría, hoy (2026). o.luz 'tarde' (por omisión: el sol bajo,
// cálido) o 'atardecer' (más rojo y con las farolas encendidas, para el cierre).
// o.encuadre:
//   'parque' (por omisión: EL PRIMER PLANO Y LA MINIATURA): un CORTE en dos pisos. Arriba (y 0–92), el parque: palmeras
//     reales y datileras, ficus, césped, un banco, farolas de hierro, una verja, el tráfico que pasa por la avenida del
//     fondo (coches y un tranvía amarillo pequeños) y los edificios de la ciudad con balcones; NIÑOS jugando (los pinta
//     la escena con ninoParqueAM y ninaParqueAM sobre el suelo del parque, y 92). Abajo (y 92–180), en corte, la TIERRA
//     con sus capas (arena, escombros, cerámica rota, raíces) y LA EXCAVACIÓN de unos diez metros: un pozo ancho con
//     escaleras de madera y andamios, y al fondo LOS CIMIENTOS de caliza enormes, bloques bien escuadrados, iluminados
//     por un FAROL que cuelga (x ≈ 160, y 130) con su luz cálida que oscila; a un lado el TÚNEL medio inundado (agua
//     que brilla) y en el centro el HUECO oscuro. Polvo flotando en la luz. Cámara 'general' (el corte entero; suelo del
//     parque y 92, fondo del pozo y 168) y 'cerca' (el fondo del pozo al doble: los bloques, el hueco, el túnel, el
//     farol; suelo y 160, sitio para la arqueóloga y Atom).
//   'calle': LA AVENIDA junto a la verja del parque: coches que pasan en los dos sentidos, un tranvía, peatones, palmeras,
//     el mar al fondo al final de la calle, y por encima de la verja las copas del parque y una lona de obra con vallas
//     (la excavación). Cámara 'general' (acera y 152) y 'cerca' (la verja y la valla de obra con un hueco).
// shallalatDelante: en 'parque', la verja y una palmera en primer plano a un lado (sin tapar el pozo); en 'calle', una
// farola y un banco. LLAMA A shallalatDelante DESPUÉS DE LOS ACTORES.
// Devuelve { suelo (del parque), fondo (del pozo), farol [x, y], hueco [x0, x1], tunel [x0, y0, x1, y1], escalera [x] }.
export function shallalat(R, t, o = {}) { provisional(R, t, C.palmera, C.caliza); return geo(o, 'parque', 'general', { suelo: 92, fondo: 168, farol: [160, 130], hueco: [140, 180], tunel: [220, 140, 300, 168], escalera: [90] }); }
export function shallalatDelante(R, t, o = {}) {}
