// Fontanería y decorados del episodio 55 (Ching Shih: la pirata que le ganó a un imperio y se retiró rica), con el canon
// del 43 (relato hablado, ATOM EN ESCENA con atom-personaje.js y PAUSAS «fíjate» en el estudio del 43), al nivel de
// episodios/ESTANDAR.md: el detalle de siempre. Reutiliza, tal cual y con su cabecera, el estudio de las pausas del 43
// (hm-comun.js: estudio, estudioDelante, c_relojArena, c_lupa) y añade los decorados de la tabla del guion:
//   E la carta de la costa, el ancla visual (carta, con c_ficha y c_balanzaCS); A Cantón (canton: el río de los barcos
//   de flores y el puerto); B el junco de la Bandera Roja (junco: la popa, la cubierta, la cámara y el corte); C la costa
//   de las mil islas (costa: las islas, la flota, la aldea y la playa cerrada); D Vietnam (vietnam) y la biblioteca de
//   Buenos Aires (biblioteca); F el barco inglés (barcoIngles, con c_lancha); G la bahía de Lantau (lantau); H la
//   residencia del virrey (residencia); I después (despues: la casa de Fujian, la casa de juego y la calle de Cantón);
//   los barcos (c_junco, c_barcoImperial, c_barcoPortugues, c_sampan) y los objetos de los gags (c_gagCS); J las pausas
//   (el estudio del 43).
// NADA MORBOSO: las batallas se ven SIEMPRE DE LEJOS, como fogonazos, humo y columnas de agua, sin nadie herido; los
// castigos del código no se enseñan; de los barcos de flores solo farolillos, música y té. SIN LETRAS Y SIN NÚMEROS EN
// PANTALLA salvo el año de la barra (regla del usuario, 17/12/2026): ni cifras en carteles, ni fichas o barcos numerados;
// los papeles con sellos rojos y trazos de pincel, sin caracteres legibles. Las banderas son colores lisos o con un
// dibujo simple (la imperial, con su borde dentado), y valen.
// FALLO 9 (apoyo, profundidad y escala): todo lo que está en el suelo apoya en él con su sombra; lo que está más cerca va
// más abajo y es más grande; nada flota sin querer. ESCALA: un junco de guerra grande mide diez chibis o más de largo y
// su vela, tres o cuatro chibis de alto; un sampán, lo justo para dos o tres chibis; una puerta, 1,3 chibis.
// Personajes: ELENCO_CS (atomo/plato/kits/pixel-chibi.js) por su clave en ELENCO_CHIBI (o T.CS).
// CADA ENCUADRE TRAE DOS CÁMARAS, 'general' y 'cerca' (algunos, otra que dice su cabecera), y LA 'cerca' ES OTRA
// COMPOSICIÓN DESDE EL PRINCIPIO, no un zoom de la general. Lo que va delante de los personajes, en <x>Delante, que la
// escena llama DESPUÉS de los actores. La barra del año (x 20–170, y 0–14; las cifras bajan hasta y ≈ 20 bajo x 20–45) y
// la zona de Atom (x 278–318, y 4–44) quedan tranquilas: ni mástiles, ni banderas, ni faroles, ni picos de montaña ahí;
// si un mástil sube, que sea a la izquierda de x 270 o se corte antes.
// Esqueletos del 18/12/2026: la primera versión de verdad la hace hacer-video-borrador.
//
//   import * as T from '/atomo/plato/escenas/cs-comun.js';
//   const { E, R, M } = await T.preparar('cs-gancho');
//   T.rodar(E, R, [[0, (t) => T.junco(R, t, { encuadre: 'popa' })]], { año: 1809 });
import { escena } from '/atomo/plato/escena.js';
import { crearRoma } from '/atomo/plato/kits/pixel-roma.js';
import * as CHIBI from '/atomo/plato/kits/pixel-chibi.js';
import { hex } from '/atomo/plato/kits/pixel-retro.js';
import { C as COV, rodar as rodarOv, primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, motas, fugaz, halcon } from '/atomo/plato/escenas/ov-comun.js';
import * as AT from '/atomo/plato/escenas/atom-personaje.js';

const { conChibi, ELENCO_CHIBI, tela } = CHIBI;
// el reparto por su nombre (ELENCO_CHIBI lo pisan las uniones posteriores: lo aprendido en el 43); por el espacio de
// nombres, para que este archivo cargue también mientras ELENCO_CS no está escrito en pixel-chibi.js
export const CS = CHIBI.ELENCO_CS ?? {};
export { primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, motas, fugaz, halcon, tela, ELENCO_CHIBI, AT };
// I · el estudio de las pausas (del 43)
export { estudio, estudioDelante, c_relojArena, c_lupa } from '/atomo/plato/escenas/hm-comun.js';

const pal = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, hex(v)]));
export const C = {
  ...COV,
  ...pal({
    // Cantón: la madera lacada roja y negra, el dorado, el papel de los farolillos, la teja gris verdosa, el ladrillo gris,
    // el río de las Perlas turbio y verde, el jade
    laca: '#a8282a', lacaS: '#6a161a', lacaN: '#1e1a1e', dorado: '#d8a838', doradoL: '#f4d878', farol: '#f04a2a', farolL: '#ffc860',
    tejaG: '#5a6a62', tejaGS: '#36423c', ladrilloG: '#8a8a88', ladrilloGS: '#5a5a5a', rio: '#4a7a6a', rioS: '#2a4a40', rioL: '#8ab8a0', jade: '#4aa07a',
    // el junco: la madera de teca y su brea, la vela roja de estera con los listones de bambú, el cáñamo, el hierro
    teca: '#7a5032', tecaS: '#4a2e1a', tecaL: '#a87a4e', velaRoja: '#b8382a', velaRojaS: '#7a2018', velaRojaL: '#d86a4a', bambu: '#c8a868', bambuS: '#8a7040',
    // las banderas de las seis flotas y la imperial
    bRoja: '#c8202a', bNegra: '#1e1e24', bBlanca: '#f0ece0', bVerde: '#2a8a4a', bAzul: '#2a4aa8', bAmarilla: '#f0c020', imperial: '#e8c030',
    // el mar del sur de China: el verde azulado de la costa, el azul de mar abierto, la niebla, las islas verdes y su roca
    marC: '#2a7a8a', marCS: '#1a4e62', marCL: '#7ac0c0', niebla: '#c8d4d4', isla: '#3a7a3a', islaS: '#1e4a26', roca: '#8a8270', rocaS: '#5a5444',
    // el cielo: el atardecer, la noche; la arena; el papel de arroz, la tinta china, el sello rojo
    atardecer: '#f08a3a', atardecerL: '#f8c870', noche: '#141a36', nocheL: '#2a3462', arena: '#e0cc98', arenaS: '#b09a64',
    papelArroz: '#f0e8d0', papelArrozS: '#c8b890', tinta: '#2a2420', sello: '#c02a2a', fuego: '#ff8a2a', fuegoL: '#ffd070',
  }),
};

export async function preparar(id) {
  const E = await escena(id, 'ep55');
  const R = conChibi(await crearRoma(document.getElementById('lienzo')));
  // la barra del año: los barcos de flores y la flota (1775–1807, la flor), la viuda al mando y la guerra con el imperio
  // (1807–1810, la bandera), la vida en tierra (1810–1844, la casa) y la leyenda (1844 a hoy, el libro)
  Object.assign(R.ICONOS, {
    flor: ['...#...', '.#.#.#.', '..###..', '###.###', '..###..', '.#.#.#.', '...#...'],
    bandera: ['#......', '#####..', '######.', '#####..', '#......', '#......', '#......'],
    casa: ['...#...', '..###..', '.#####.', '#######', '.#...#.', '.#.#.#.', '.#####.'],
    libro: ['.......', '###.###', '#.#.#.#', '###.###', '#.#.#.#', '###.###', '.......'],
  });
  R.tramosTiempo([[1775, 1807, R.PALA.ROJO, 'flor'], [1807, 1810, R.PALA.ORO ?? R.PALA.ROJO, 'bandera'], [1810, 1844, R.PALA.AZUL ?? R.PALA.ROJO, 'casa'], [1844, 1936, R.PALA.TURQUESA ?? R.PALA.AZUL ?? R.PALA.ROJO, 'libro']]);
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
// un junco provisional (casco, dos o tres palos y velas rojas de listones) a escala s; lo usan los esqueletos
function juncoProvisional(R, x, agua, s, dir, cCasco, cVela) {
  const L = 100 * s, hc = 16 * s, d = dir < 0 ? -1 : 1, X = (u) => x + u * d;
  R.poligono([[X(-L / 2), agua - hc * 1.8], [X(L / 2), agua - hc * 1.2], [X(L / 2 - 8 * s), agua + 3 * s], [X(-L / 2 + 6 * s), agua + 3 * s]], cCasco);
  const palos = [[-0.22, 62], [0.12, 80]].map(([u, a]) => [X(u * L), agua - hc - a * s]);
  for (const [px, top] of palos) { R.linea(px, agua - hc, px, top, cCasco); R.poligono([[px - 3 * s, top + 4 * s], [px + 22 * s * d, top + 8 * s], [px + 24 * s * d, top + 56 * s], [px - 3 * s, top + 56 * s]], cVela); }
  return { proa: [X(L / 2), agua - hc * 1.2], popa: [X(-L / 2 + 6 * s), agua - hc * 1.8], tope: palos[1], centro: [x, agua - hc], cubierta: agua - hc * 1.3 };
}

// ── E · La carta de la costa (el ancla visual) ─────────────────────────────────────────────────────────────────
// carta(R, t, o): LA CARTA DE LA COSTA DEL SUR DE CHINA extendida sobre la mesa grande del estudio de Atom (la de las
// pausas: nogal con vetas, la lámpara de latón con su luz cálida, un tintero y pinceles, un catalejo de latón, pesas en
// las esquinas, una taza de té humeante). Es una carta NUESTRA, pintada como un mapa chino antiguo sobre papel de arroz
// (SIN LETRAS): la costa de Guangdong y Fujian, el delta del río de las Perlas con sus brazos, montañas en relieve de
// tinta con nubes, muchas islas pequeñas (las mil islas), olas pintadas en rizos, juncos decorativos, la costa de
// Vietnam al suroeste. Textura del papel (fibras, manchas de té, pliegues, bordes gastados).
// LUGARES en coordenadas fijas, devueltos en r.lugares (en la cámara pedida): canton, macao, lantau, fujian, vietnam
// (un puerto de la costa vietnamita), islas (un archipiélago al este del delta), costaEste (un tramo de costa de
// Guangdong al este), mar (mar abierto, al sur).
// o.flotas 0–1: las seis FICHAS DE COLORES (c_ficha: roja, negra, blanca, verde, azul y amarilla) que, con 0, están
// amontonadas y chocando en el centro del mar y, con 1, se reparten la costa, cada una en su tramo (cs-banderas). o.cerco
// 0–1: una LÍNEA DE FICHAS IMPERIALES (amarillas con el borde negro) que se dibuja a lo largo de toda la orilla
// (cs-lantau, el cierre de la costa). o.negra 0–1: la ficha negra se separa de las demás y se va junto a las imperiales
// (cs-rendicion). o.balanza 0–1: una BALANZA china (c_balanzaCS) aparece sobre la carta (cs-cuentas). o.luz 'lampara'
// (por omisión) o 'dia'. Vida: la llama del tintero, el vapor del té, polvo en el haz de luz.
// o.encuadre:
//   'carta' (por omisión): cámara 'general': LA CARTA ENTERA desde arriba, un poco inclinada: el papel ocupa x 14–306,
//     y 34–174; arriba (y 0–34), el borde de la mesa y la pared oscura del estudio, tranquilos para la barra del año y la
//     zona de Atom (nada importante en x ≥ 270, y ≤ 46). CONVENCIÓN DEL ANCLA: Atom y los chibis pueden estar DE PIE
//     SOBRE LA CARTA, a su escala, con su sombra en el papel: cualquier y dentro del papel es suelo. Cámara 'cerca': EL
//     DELTA AL DOBLE Y RASANTE (otra composición, no un zoom): Cantón, Macao, Lantau y las islas grandes, la lámpara a la
//     izquierda, y en primer plano, abajo (cartaDelante), el canto de la mesa con el catalejo y un pincel; suelo y 150.
export function carta(R, t, o = {}) {
  const r = esqueleto(R, t, V_CARTA, o, 'carta');
  const cerca = r.camara === 'cerca';
  r.lugares = cerca ? { canton: [170, 70], macao: [130, 140], lantau: [190, 132], islas: [240, 120], fujian: [300, 60], vietnam: [20, 160], costaEste: [260, 80], mar: [180, 160] }
                    : { canton: [150, 80], macao: [138, 112], lantau: [160, 112], islas: [190, 116], fujian: [250, 64], vietnam: [50, 150], costaEste: [210, 90], mar: [160, 150] };
  return r;
}
const V_CARTA = { carta: { general: { col: ['#e8dcb8', '#b8a478'], geo: { suelo: 160, libre: [30, 290] } }, cerca: { col: ['#ecdcb4', '#a89068'], geo: { suelo: 150, libre: [30, 290] } } } };
export function cartaDelante(R, t, o = {}) {}
// c_ficha(R, x, y, t, o): UNA FICHA DE FLOTA sobre la carta: un juncito de madera tallada sobre una peana redonda, con su
// banderita de color (o.color 'roja' | 'negra' | 'blanca' | 'verde' | 'azul' | 'amarilla' | 'imperial', esta con el
// borde negro y un dragón simplificado), su sombra en el papel; o.escala (1 = 10 px de alto; 2 en la cámara 'cerca').
export function c_ficha(R, x, y, t, o = {}) {
  const col = { roja: C.bRoja, negra: C.bNegra, blanca: C.bBlanca, verde: C.bVerde, azul: C.bAzul, amarilla: C.bAmarilla, imperial: C.imperial }[o.color ?? 'roja'];
  const s = o.escala ?? 1; R.rect(x - 3 * s, y - 2 * s, x + 3 * s, y, C.teca); R.rect(x, y - 9 * s, x + 4 * s, y - 6 * s, col);
}
// c_balanzaCS(R, x, y, t, o): UNA BALANZA china de latón con dos platillos colgados de cadenillas; o.inclina −1..1 (a la
// derecha, positivo); en el platillo izquierdo, un montón de cañoncitos y barquitos rotos; en el derecho, un rollo de
// papel con un sello rojo. x el pie, y el suelo; unos 40 px de ancho.
export function c_balanzaCS(R, x, y, t, o = {}) { R.rect(x - 1, y - 30, x + 1, y, C.dorado); R.linea(x - 20, y - 30, x + 20, y - 30, C.dorado); }

// ── A · Cantón ─────────────────────────────────────────────────────────────────────────────────────────────────
// canton(R, t, o): CANTÓN hacia 1800, en el río de las Perlas. o.encuadre:
//   'rio' (por omisión): LOS BARCOS DE FLORES DE NOCHE: el río ancho y oscuro con los reflejos temblorosos de los
//     farolillos rojos y amarillos; dos o tres barcos de flores grandes amarrados (casas flotantes de dos pisos, techos
//     curvos de teja, balcones de madera tallada y lacada, celosías, faroles colgados, flores en macetas, cortinas); al
//     fondo, la orilla con almacenes, pagodas y tejados curvos, y sampanes con farolillo que pasan. Cámara 'general':
//     desde el agua, la cubierta de un barco de flores ocupa el tercio de abajo (suelo y 150 para los chibis: ella
//     sirviendo té, comerciantes sentados, el músico), una pasarela de tablas a la izquierda desde el muelle (x 10–70)
//     por la que se sube; libre x 80–250. Cámara 'cerca': DENTRO DEL SALÓN del barco de flores, otra composición: mesas
//     bajas con tazas y teteras, cojines, biombos pintados con pájaros, faroles de seda, la ventana redonda abierta al
//     río con sus luces; suelo y 158.
//   'puerto': EL MUELLE DE DÍA: el río verde y turbio, juncos mercantes con velas pardas, sampanes, estibadores chibi con
//     balancines al hombro, sacos de arroz y de sal apilados, almacenes con tejas, banderas de tela; la ciudad amurallada
//     al fondo con una pagoda. Cámara 'general': el muelle ocupa el tercio de abajo, suelo 154, libre 30–260. Cámara
//     'cerca': un rincón del muelle con un puesto de té y una balanza de comerciante, cestas; suelo 160.
// o.hora 'noche' | 'dia' | 'atardecer' (por omisión la de su encuadre). Vida: farolillos que se mecen, reflejos que
// tiemblan, humo de cocinas, sampanes que pasan, una garza.
// cantonDelante(R, t, o): lo que va delante de los actores: en 'rio' general, la barandilla tallada de la cubierta y una
// maceta; en 'puerto', sacos y cestas en primer plano.
export function canton(R, t, o = {}) { return esqueleto(R, t, V_CANTON, o, 'rio'); }
const V_CANTON = { rio: { general: { col: ['#141a36', '#4a2a2a'], geo: { suelo: 150, libre: [80, 250], pasarela: [10, 70] } }, cerca: { col: ['#4a1e1e', '#8a4a2a'], geo: { suelo: 158, libre: [40, 260] } } },
  puerto: { general: { col: ['#9ab8b0', '#6a6a4a'], geo: { suelo: 154, libre: [30, 260] } }, cerca: { col: ['#a8b8a0', '#7a6a4a'], geo: { suelo: 160, libre: [40, 260] } } } };
export function cantonDelante(R, t, o = {}) {}

// ── B · El junco de la Bandera Roja ────────────────────────────────────────────────────────────────────────────
// junco(R, t, o): EL GRAN JUNCO DE GUERRA de ella, a bordo. o.encuadre:
//   'popa' (por omisión): LA POPA ALTA, el puesto de mando. Cámara 'general' (EL PRIMER PLANO DEL EPISODIO, el de la
//     miniatura): la popa alta y curva con su barandilla tallada, el timón grande, la bandera roja enorme ondeando en su
//     asta (a la izquierda de x 260 y por debajo de y 44 en la zona de Atom), un farol; detrás y alrededor, EL MAR LLENO DE
//     VELAS ROJAS DE LISTONES a varias distancias (c_junco, decenas, más pequeñas y veladas cuanto más lejos, con su
//     reflejo y su estela) y, en el horizonte, dos barcos imperiales (c_barcoImperial) pequeños que viran. Ella de pie en
//     la popa: suelo y 132 entre x 60 y 180 (la cubierta de popa), la escena la pone; el resto de la cubierta baja a la
//     derecha, suelo 150 para marineros. o.hora 'atardecer' (por omisión) | 'dia' | 'noche' | 'gris' (mar gris, nublado,
//     las banderas a media asta con o.mediaAsta). Cámara 'cerca': OTRA COMPOSICIÓN: desde lo alto del palo mayor
//     mirando abajo, la cubierta del junco en escorzo con su gente y alrededor el círculo de velas rojas que se cierra;
//     suelo y 160 (la cubierta, vista desde arriba).
//   'cubierta': LA VIDA A BORDO en la cubierta central: los cañones en sus cureñas, rollos de cabo, la cocina con su
//     fogón y su humo, jaulas de gallinas (las gallinas se mueven), ropa tendida en un cabo, cubos, redes, cestas de
//     arroz, un altar pequeño con incienso al pie del palo; las velas de listones arriba (cortadas antes de la zona de
//     Atom). Cámara 'general': suelo 152, libre 30–270. Cámara 'cerca': un rincón junto a la borda con la cocina y las
//     jaulas, de noche con farol (o.hora 'noche'): las esteras donde duermen; suelo 158.
//   'camara': LA CÁMARA DE POPA, el despacho de ella: mesa baja con un ábaco grande, cajas de dinero, rollos de papel con
//     sellos (sin letras), mapas colgados, un baúl lacado, faroles, la ventana de popa con el mar. Cámara 'general' suelo
//     156; cámara 'cerca': la mesa de cerca con el ábaco, las monedas y el pincel; suelo 164.
//   'corte': EL JUNCO EN CORTE TRANSVERSAL (la pausa del junco, cs-junco): el casco abierto como una maqueta de
//     museo, con LOS TABIQUES MACIZOS que lo dividen en compartimentos; o.inunda 0–1: entra agua en UN compartimento (el
//     de proa) y se llena, mientras los demás siguen secos y el barco sigue a flote, apenas más hundido de proa; arriba,
//     la vela de listones que o.pliega 0–1 recoge listón a listón, como una persiana. Fondo neutro del estudio; suelo 160
//     para Atom de pie al lado.
// o.bandera 'roja' (por omisión) o el color de otra flota; o.mediaAsta. Vida siempre: las velas que respiran con el
// viento, el agua, gaviotas, humo del fogón.
// juncoDelante(R, t, o): la barandilla de la popa (general), la borda y un cañón (cubierta), el canto de la mesa (camara).
export function junco(R, t, o = {}) { return esqueleto(R, t, V_JUNCO, o, 'popa'); }
const V_JUNCO = { popa: { general: { col: ['#f08a3a', '#7a2018'], geo: { suelo: 150, popa: [60, 180], sueloPopa: 132, libre: [40, 260] } }, cerca: { col: ['#2a7a8a', '#7a5032'], geo: { suelo: 160, libre: [40, 260] } } },
  cubierta: { general: { col: ['#c8b890', '#7a5032'], geo: { suelo: 152, libre: [30, 270] } }, cerca: { col: ['#2a3462', '#4a2e1a'], geo: { suelo: 158, libre: [40, 260] } } },
  camara: { general: { col: ['#6a3a2a', '#3a2418'], geo: { suelo: 156, libre: [40, 260] } }, cerca: { col: ['#7a4a2a', '#3a2418'], geo: { suelo: 164, libre: [40, 260] } } },
  corte: { general: { col: ['#3a3030', '#7a5032'], geo: { suelo: 160, libre: [30, 280] } } } };
export function juncoDelante(R, t, o = {}) {}

// ── C · La costa de las mil islas ──────────────────────────────────────────────────────────────────────────────
// costa(R, t, o): LA COSTA DE GUANGDONG. o.encuadre:
//   'islas' (por omisión): VISTA ALTA del mar entre islas verdes y escarpadas (roca gris con vegetación, playas pequeñas,
//     calas escondidas), con la bruma entre ellas y aldeas de pescadores en la orilla; un barco imperial solo y lento
//     avanza entre la bruma (c_barcoImperial). Cámara 'general': libre 20–270, agua 110 (la línea del mar más cercano);
//     cámara 'cerca': UNA CALA de cerca, otra composición: el agua clara sobre la arena, rocas, un junco escondido entre
//     ellas; suelo 156 (la playa).
//   'flota': MAR ABIERTO CON LA FLOTA: muchos juncos de velas rojas (c_junco) en tres distancias y botes de remos entre
//     ellos; o.hora 'atardecer' | 'dia' | 'gris'; o.humo 0–1: humo de cañones a lo lejos. Cámara 'general': agua 120;
//     cámara 'cerca': un junco grande de costado que pasa a media distancia con su gente en cubierta (suelo de su
//     cubierta en r.cubierta).
//   'aldea': UNA ALDEA DE PESCADORES sobre pilotes: casas de madera y estera, pasarelas, redes secándose, sampanes
//     amarrados, un pequeño muelle de pescadores (suelo 150), una oficina con mostrador bajo un toldo (para el pago de los
//     pases); o.hora 'dia' (por omisión). Cámara 'general': el muelle de la aldea, suelo 150; cámara 'cerca': el
//     mostrador de la oficina con su toldo, su balanza y sus sellos, suelo 160.
//   'playa': LA PLAYA CERRADA (cs-lantau, el cierre de la costa): soldados imperiales ponen barreras de estacas y
//     cuerdas, un puesto de guardia con su bandera amarilla, campesinos que cargan sacos tierra adentro por un camino,
//     barcas varadas y vueltas boca abajo. Suelo 152.
// costaDelante(R, t, o): rocas o el borde de la pasarela en primer plano.
export function costa(R, t, o = {}) { return esqueleto(R, t, V_COSTA, o, 'islas'); }
const V_COSTA = { islas: { general: { col: ['#7ac0c0', '#3a7a3a'], geo: { suelo: 180, agua: 110, libre: [20, 270] } }, cerca: { col: ['#7ac0c0', '#e0cc98'], geo: { suelo: 156, libre: [40, 260] } } },
  flota: { general: { col: ['#f8c870', '#2a7a8a'], geo: { suelo: 180, agua: 120, libre: [20, 270] } }, cerca: { col: ['#f8c870', '#1a4e62'], geo: { suelo: 180, agua: 130, cubierta: 120, libre: [40, 260] } } },
  aldea: { general: { col: ['#9ac8c8', '#7a5032'], geo: { suelo: 150, libre: [30, 260] } }, cerca: { col: ['#c8d4d4', '#7a5032'], geo: { suelo: 160, libre: [40, 260] } } },
  playa: { general: { col: ['#9ac8c8', '#e0cc98'], geo: { suelo: 152, libre: [30, 260] } } } };
export function costaDelante(R, t, o = {}) {}

// ── D · Vietnam y la biblioteca de Buenos Aires ────────────────────────────────────────────────────────────────
// vietnam(R, t, o): UN PUERTO DE LOS TÂY SƠN hacia 1795: un muelle de piedra, juncos con banderas amarillas (sin
// letras), almacenes de madera con tejados de dos aguas, palmeras, montañas verdes detrás, mercaderes pesando el botín en
// una balanza grande, cestas, un estandarte de mando. o.bajan 0–1: las banderas amarillas bajan de los mástiles y una
// hilera de juncos pone rumbo al norte, saliendo del puerto. Cámara 'general': el muelle, suelo 152, libre 30–260;
// cámara 'cerca': otra composición: la balanza y el estandarte de cerca, con el puerto detrás, suelo 160.
export function vietnam(R, t, o = {}) { return esqueleto(R, t, V_VIETNAM, o, 'puerto'); }
const V_VIETNAM = { puerto: { general: { col: ['#8ac8d8', '#8a8270'], geo: { suelo: 152, libre: [30, 260] } }, cerca: { col: ['#8ac8d8', '#7a5032'], geo: { suelo: 160, libre: [40, 260] } } } };
export function vietnamDelante(R, t, o = {}) {}
// biblioteca(R, t, o): UNA BIBLIOTECA DE BUENOS AIRES hacia 1935, de noche: estanterías altas de madera oscura llenas de
// libros de lomos de colores (sin letras), una escalera de biblioteca, una mesa con lámpara verde de banquero, un cuaderno
// abierto, un tintero, un globo terráqueo, una ventana alta con la noche y una farola; o.flota 0–1: de las páginas del
// cuaderno sale, como un humo, una FLOTA DE VELAS ROJAS diminuta que crece y llena la habitación (juncos de humo rojo
// translúcido que navegan entre las estanterías). Cámara 'general': suelo 156, libre 40–250 (el escritor, en la mesa);
// cámara 'cerca': la mesa con el cuaderno de cerca y la flota saliendo, suelo 164.
export function biblioteca(R, t, o = {}) { return esqueleto(R, t, V_BIBLIO, o, 'sala'); }
const V_BIBLIO = { sala: { general: { col: ['#3a2a1e', '#1e1612'], geo: { suelo: 156, libre: [40, 250] } }, cerca: { col: ['#4a3424', '#2a1e14'], geo: { suelo: 164, libre: [40, 260] } } } };
export function bibliotecaDelante(R, t, o = {}) {}

// ── F · El barco inglés ───────────────────────────────────────────────────────────────────────────────────────
// barcoIngles(R, t, o): EL MARQUIS OF ELY, un mercante armado de la Compañía de las Indias (casco negro con la franja de
// portas pintada, tres palos, velas recogidas, la enseña roja de la Compañía con sus rayas), fondeado frente a Macao.
// o.encuadre:
//   'fondeado' (por omisión): de día: el barco grande a la derecha, la lancha con Glasspoole y siete marineros
//     (c_lancha) que se aparta del costado; al fondo, Macao: casas blancas y de colores en las colinas, una iglesia con su
//     fachada (sin letras), la fortaleza; juncos y sampanes. Cámara 'general': agua 130, libre 20–200; cámara 'cerca':
//     la cubierta del barco inglés junto a la borda, otra composición, suelo 150 (la tripulación mira hacia el mar).
//   'niebla': LA LANCHA EN LA NIEBLA: mar gris, niebla espesa en capas, la lancha sola en el centro; o.juncos 0–1: tres
//     juncos de velas rojas salen de la niebla y la rodean. agua 140.
// barcoInglesDelante(R, t, o): la borda en primer plano (cerca).
export function barcoIngles(R, t, o = {}) { return esqueleto(R, t, V_INGLES, o, 'fondeado'); }
const V_INGLES = { fondeado: { general: { col: ['#9ac8d8', '#2a7a8a'], geo: { suelo: 180, agua: 130, libre: [20, 200] } }, cerca: { col: ['#9ac8d8', '#4a3a2a'], geo: { suelo: 150, libre: [40, 260] } } },
  niebla: { general: { col: ['#c8d4d4', '#6a7a7a'], geo: { suelo: 180, agua: 140, libre: [40, 260] } } } };
export function barcoInglesDelante(R, t, o = {}) {}
// c_lancha(R, x, agua, t, o): LA LANCHA DE UN BARCO INGLÉS de remos, con o.remeros (0–8) chibis remando (los remos
// suben y bajan con t) y o.oficial (un chibi de pie en la popa); o.dir; o.escala (1 = 50 px de eslora). Devuelve
// { asientos: [[x, y]…], popa: [x, y] } para que la escena siente a los chibis.
export function c_lancha(R, x, agua, t, o = {}) { const s = o.escala ?? 1; R.poligono([[x - 25 * s, agua - 6 * s], [x + 25 * s, agua - 6 * s], [x + 20 * s, agua + 2], [x - 20 * s, agua + 2]], C.teca); return { asientos: [], popa: [x - 20 * s, agua - 6 * s] }; }

// ── G · La bahía de Lantau ─────────────────────────────────────────────────────────────────────────────────────
// lantau(R, t, o): LA BAHÍA DE TUNG CHUNG en la isla de Lantau, finales de 1809: una bahía cerrada por montañas altas y
// verdes (picos con nubes), playas y un pueblo pequeño en la orilla. o.encuadre:
//   'bahia' (por omisión): de día: DENTRO, la flota de velas rojas apretada (c_junco a varias distancias); EN LA BOCA de
//     la bahía, a la derecha, juncos de guerra imperiales (c_barcoImperial) y unos barcos portugueses de casco oscuro y
//     velas cuadradas (c_barcoPortugues) que disparan DE LEJOS: o.fuego 0–1: fogonazos, humo que se arrastra y columnas
//     de agua donde caen las balas, siempre de lejos, sin nadie herido. Cámara 'general': agua 118, libre 20–270;
//     cámara 'cerca': desde la cubierta de un junco pirata dentro de la bahía, la boca de la bahía al fondo con el humo,
//     suelo 152.
//   'noche': LA HUIDA: noche oscura, viento; o.viento 0–1 (las velas se hinchan, las nubes corren, la espuma sube) y
//     o.salen 0–1: la flota entera sale en fila por la boca, sin luces, siluetas contra el mar un poco más claro; los
//     enemigos disparan a ciegas (fogonazos aislados). Cámara 'general' agua 120; cámara 'cerca': la popa de un junco con
//     su veleta grande que gira (o.veleta: ángulo), suelo 150.
// lantauDelante(R, t, o): la borda del junco (cerca).
export function lantau(R, t, o = {}) { return esqueleto(R, t, V_LANTAU, o, 'bahia'); }
const V_LANTAU = { bahia: { general: { col: ['#9ac8d8', '#2a6a4a'], geo: { suelo: 180, agua: 118, libre: [20, 270] } }, cerca: { col: ['#9ac8d8', '#7a5032'], geo: { suelo: 152, libre: [40, 260] } } },
  noche: { general: { col: ['#0e1430', '#1a2a4a'], geo: { suelo: 180, agua: 120, libre: [20, 270] } }, cerca: { col: ['#141a36', '#4a2e1a'], geo: { suelo: 150, libre: [40, 260] } } } };
export function lantauDelante(R, t, o = {}) {}

// ── H · La residencia del virrey ───────────────────────────────────────────────────────────────────────────────
// residencia(R, t, o): EL YAMEN DEL VIRREY en Cantón, 1810. o.encuadre:
//   'patio' (por omisión): el patio de piedra con la PUERTA ROJA grande (dos hojas con clavos dorados; o.abre 0–1 las
//     abre y entra la luz), columnas rojas, faroles colgados, leones de piedra, un árbol, guardias (los pone la escena).
//     Cámara 'general': suelo 154, la puerta en x 130–190, libre 30–270; cámara 'cerca': desde dentro, mirando a la
//     puerta abierta a contraluz, otra composición, suelo 160.
//   'salon': EL SALÓN DE AUDIENCIAS: el estrado con la mesa del virrey (el pincel, la piedra de tinta, el sello), el
//     biombo pintado detrás, columnas, alfombra, incensarios; la luz que entra por celosías. Cámara 'general': suelo
//     154, el estrado x 120–200 (su suelo en r.estrado = 140); cámara 'cerca': la mesa con el documento y los sellos
//     rojos de cerca (o.sellos 0–1, los sellos caen uno a uno), suelo 164.
// residenciaDelante(R, t, o): las columnas o la barandilla del estrado en primer plano.
export function residencia(R, t, o = {}) { return esqueleto(R, t, V_RESID, o, 'patio'); }
const V_RESID = { patio: { general: { col: ['#c8b8a0', '#8a8a88'], geo: { suelo: 154, puerta: [130, 190], libre: [30, 270] } }, cerca: { col: ['#f0d8a0', '#6a3a2a'], geo: { suelo: 160, libre: [40, 260] } } },
  salon: { general: { col: ['#6a2a2a', '#3a2418'], geo: { suelo: 154, estrado: 140, libre: [40, 260] } }, cerca: { col: ['#8a3a2a', '#3a2418'], geo: { suelo: 164, libre: [40, 260] } } } };
export function residenciaDelante(R, t, o = {}) {}

// ── I · Después: Fujian y Cantón ───────────────────────────────────────────────────────────────────────────────
// despues(R, t, o): LA VIDA EN TIERRA. o.encuadre:
//   'casa' (por omisión): UNA CASA TRANQUILA EN FUJIAN hacia 1815: patio con un árbol (un ciprés o un ficus), una
//     puerta redonda, tejados curvos, macetas, una jaula de pájaro, y el mar que se ve más allá del muro; o.hora 'dia' |
//     'atardecer'. Cámara 'general': suelo 154, libre 30–260; cámara 'cerca': la puerta de la casa con el mar detrás,
//     suelo 160.
//   'juego': LA CASA DE JUEGO DE CANTÓN hacia 1835, por dentro: mesas con tapete, fichas de madera, dados, cartas de
//     juego chinas (sin letras), faroles, humo, gente jugando (los pone la escena); al fondo, una mesa elevada donde se
//     cuentan las fichas. Cámara 'general': suelo 156; cámara 'cerca': la mesa del fondo, con su ábaco y sus fichas,
//     suelo 164.
//   'calle': UNA CALLE DE CANTÓN de noche, con faroles, tiendas y la fachada de la casa de juego, gente que pasa; suelo 152.
export function despues(R, t, o = {}) { return esqueleto(R, t, V_DESPUES, o, 'casa'); }
const V_DESPUES = { casa: { general: { col: ['#c8d8c8', '#8a7a6a'], geo: { suelo: 154, libre: [30, 260] } }, cerca: { col: ['#c8d8c8', '#6a4a3a'], geo: { suelo: 160, libre: [40, 260] } } },
  juego: { general: { col: ['#6a3a2a', '#2a1e14'], geo: { suelo: 156, libre: [40, 260] } }, cerca: { col: ['#7a4a2a', '#2a1e14'], geo: { suelo: 164, libre: [40, 260] } } },
  calle: { general: { col: ['#141a36', '#5a3a2a'], geo: { suelo: 152, libre: [30, 270] } } } };
export function despuesDelante(R, t, o = {}) {}

// ── Los barcos y las piezas ────────────────────────────────────────────────────────────────────────────────────
// c_junco(R, x, agua, t, o): UN JUNCO DE GUERRA PIRATA del canon del episodio, para cualquier decorado: casco de teca con
// la popa alta y curva y la proa cuadrada, los ojos pintados a proa, portas con cañones, el timón grande, dos o tres
// palos con VELAS DE ESTERA ROJAS ARMADAS CON LISTONES DE BAMBÚ (el contorno en abanico con sus listones bien visibles),
// banderas en el tope, farol en la popa. o.escala (1 = unos 100 px de eslora y 90 de alto: diez chibis de largo; 0,1–0,3
// para los lejanos), o.dir (1: proa a la derecha), o.bandera (el color de su flota; 'roja' por omisión), o.velas
// 'llenas' | 'plegadas' | 'medias' (o.pliega 0–1), o.luz (la del decorado), o.lejos 0–1 (vela hacia el color del mar
// lejano), o.cabecea, o.estela, o.reflejo, o.faroles, o.fogonazos 0–1 (destellos y humo de lejos), o.tipo 'guerra' (por
// omisión) | 'mercante' (velas pardas, más panzudo) | 'pequeno'. Devuelve { proa, popa, tope, centro, cubierta (la y de
// la cubierta), popaAlta: [x, y] } en píxeles. Solo pset, linea, poligono y disco (respeta R.recorte).
export function c_junco(R, x, agua, t, o = {}) { return juncoProvisional(R, x, agua, o.escala ?? 1, o.dir ?? 1, C.teca, o.tipo === 'mercante' ? C.bambuS : C.velaRoja); }
// c_barcoImperial(R, x, agua, t, o): UN JUNCO DE GUERRA DE LA ARMADA QING: casco pintado con franjas, velas pardas de
// listones, banderas amarillas triangulares con el borde dentado y escudos redondos colgados en la borda; las mismas
// opciones que c_junco.
export function c_barcoImperial(R, x, agua, t, o = {}) { return juncoProvisional(R, x, agua, o.escala ?? 1, o.dir ?? 1, C.tecaS, C.bambuS); }
// c_barcoPortugues(R, x, agua, t, o): UN BERGANTÍN PORTUGUÉS de Macao de 1809: casco oscuro con franja clara, dos palos
// con velas cuadradas blancas, la bandera blanca y azul de Portugal de entonces (simplificada, sin letras); o.escala (1 =
// 80 px de eslora), o.dir, o.lejos, o.fogonazos 0–1. Devuelve { proa, popa, centro }.
export function c_barcoPortugues(R, x, agua, t, o = {}) { const s = o.escala ?? 1; R.poligono([[x - 40 * s, agua - 10 * s], [x + 40 * s, agua - 10 * s], [x + 34 * s, agua + 2], [x - 34 * s, agua + 2]], C.lacaN); return { proa: [x + 40 * s, agua - 10 * s], popa: [x - 40 * s, agua - 10 * s], centro: [x, agua - 10 * s] }; }
// c_sampan(R, x, agua, t, o): UN SAMPÁN: barca pequeña con su toldo curvo de estera, el remo de popa que se mueve, un
// farolillo (o.farol); o.escala (1 = 36 px), o.dir, o.remero (un chibi remando de pie en la popa; la escena lo pone en
// r.popa). Devuelve { popa, centro }.
export function c_sampan(R, x, agua, t, o = {}) { const s = o.escala ?? 1; R.poligono([[x - 18 * s, agua - 4 * s], [x + 18 * s, agua - 4 * s], [x + 14 * s, agua + 1], [x - 14 * s, agua + 1]], C.teca); return { popa: [x - 14 * s, agua - 4 * s], centro: [x, agua - 4 * s] }; }
// c_gagCS(R, x, y, t, o): LOS OBJETOS DE LOS GAGS, con o.tipo: 'abanico' (abanico de papel pintado; o.abre 0–1, y con
// o.cierra el golpe que se cierra), 'persiana' (persiana de bambú en su marco; o.baja 0–1), 'sello' (el sello de piedra
// con su mango y la tinta roja; o.estampa 0–1 deja la marca), 'pase' (un papel de arroz con el sello rojo, sin letras),
// 'abaco' (el ábaco grande de madera; o.cuentas: array de 0–1 por varilla; o.vuelan 0–1: las cuentas salen volando),
// 'veleta' (la veleta de un junco: un banderín de tela en su asta; o.angulo), 'catalejo' (de latón, extendido),
// 'gallina' (una gallina blanca y parda: o.anda, o.picotea), 'jaula' (jaula de bambú con dos gallinas), 'te' (tetera y
// tazas con su vapor), 'moneda' (moneda de plata china con su agujero cuadrado; brilla). x el centro, y el suelo.
export function c_gagCS(R, x, y, t, o = {}) { R.rect(x - 4, y - 8, x + 4, y, C.dorado); }
