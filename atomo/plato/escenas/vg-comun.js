// Fontanería y decorados del episodio 60 (Vikingos en Groenlandia: la colonia que desapareció), con el canon del 43
// (relato hablado, ATOM EN ESCENA con atom-personaje.js y PAUSAS «fíjate» en el estudio del 43), al nivel de
// episodios/ESTANDAR.md. Reutiliza el estudio de las pausas del 43 (hm-comun.js) y añade los decorados del guion:
//   A iglesia: LA IGLESIA DE HVALSEY (EL PRIMER PLANO, la miniatura y el hilo visual): por fuera en el hielo, por fuera en
//     1408, 1723 y hoy, y por dentro con su ventana del este;
//   B fiordo: Islandia que se aleja, el cabo de hielo, el fiordo verde, la flota en la tormenta y la granja de Erik;
//   C morsas: la barca entre témpanos, la playa de las morsas, el taller del marfil en Europa y el puerto de Bergen;
//   D establo: el establo de turba en invierno y el prado en primavera (que se va secando);
//   E lago: la balsa de los científicos, la orilla que se inunda y la tierra en corte;
//   F vacia: la colonia sin gente (la niebla, las granjas) y el embarcadero de la colonia del sur;
//   G barco: la vela en el horizonte, el barco en el fiordo, la mesa de las cartas en Islandia y el adiós;
//   H egede: el despacho en Noruega, el desembarco de 1721, la pared de hielo con los caballos, el desierto blanco y la costa este;
//   I arena: la granja bajo la arena (la excavación y el último día), la siega con cada vez menos gente y la tormenta;
//   J los objetos (c_groenlandia, el hilo del mapa; animales, barcos y los de los gags).
// EL TONO: MISTERIO Y TERNURA, nunca muerte: ni tumbas, ni cruces de cementerio, ni huesos, ni animales muertos o heridos, ni
// armas. Las morsas están vivas y a lo suyo; del marfil solo se ven los colmillos ya sueltos. LA IGLESIA ES UNA CASA
// LARGA DE PIEDRA GRIS con hastiales triangulares (en 1408 con tejado de turba y tablas), NO una iglesia de torre ni una
// iglesia de madera noruega. Los groenlandeses de 1408 visten como campesinos medievales europeos (capuchas de lana con
// esclavina, túnicas, vestidos largos de paño): SIN CASCOS CON CUERNOS, sin escudos y sin hachas.
// Los inuit, con respeto y con su ropa de piel y sus kayaks y umiaks bien hechos.
// SIN LETRAS Y SIN NÚMEROS EN PANTALLA salvo el año de la barra: cartas, libros y mapas con trazos que no se lean como letra.
// GEOGRAFÍA FIEL: fiordos de paredes de granito gris con líquenes, matas bajas de sauce y abedul enano, hierba junto a la
// orilla, NINGÚN ÁRBOL ALTO; agua azul oscura con témpanos azulados; montes nevados al fondo. Nada de palmeras ni pinos.
// ORDEN DE DIBUJO (el fallo número uno del 59, 29 de 61): lo que va delante de los personajes, en <x>Delante, que la escena
// llama DESPUÉS de los actores; quien va dentro de una barca asoma de cintura para arriba (la borda, en <x>Delante); quien va
// detrás de una mesa, igual; la cabecera de cada encuadre dice qué Delante le toca y la geometría que devuelve la función dice
// dónde se pisa. Nada flota: pies, patas, quillas y muebles tocan su suelo con la sombra pegada.
// ESCALA A PRUEBA DE MÓVIL: todo lo que cuente la historia lleva su o.escala y se prueba a 640 px de ancho. Una puerta, 1,3
// chibis; una mesa, a la cintura; una vaca nórdica, pequeña (a la altura del pecho de un chibi); un caballo, 1,2 chibis; una
// morsa grande, 1,5 chibis de largo; un barco de carga, 4–6 chibis de largo.
// CÁMARA (norma del 59): la imagen final se acerca o recorre (zoom de 1,1 a 1,3): los bordes se pintan con el mismo cuidado
// y lo importante no se pega a ellos.
// Personajes: ELENCO_VG (atomo/plato/kits/pixel-chibi.js) por su clave en ELENCO_CHIBI (o T.VG).
// CADA ENCUADRE TRAE DOS CÁMARAS, 'general' y 'cerca', y LA 'cerca' ES OTRA COMPOSICIÓN DESDE EL PRINCIPIO, no un zoom de
// la general. La barra del año (x 20–170, y 0–14; las cifras bajan hasta y ≈ 20 bajo x 20–45) y la zona de Atom (x 278–318,
// y 4–44) quedan tranquilas. Negro puro (0,0,0) prohibido.
// Esqueletos del 24/12/2026: la primera versión de verdad la hace hacer-video-borrador.
//
//   import * as T from '/atomo/plato/escenas/vg-comun.js';
//   const { E, R, M } = await T.preparar('vg-gancho');
//   T.rodar(E, R, [[0, (t) => T.iglesia(R, t, { encuadre: 'hielo' })]], { año: null });
import { escena } from '/atomo/plato/escena.js';
import { crearRoma } from '/atomo/plato/kits/pixel-roma.js';
import * as CHIBI from '/atomo/plato/kits/pixel-chibi.js';
import { hex } from '/atomo/plato/kits/pixel-retro.js';
import { C as COV, rodar as rodarOv, primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, motas, fugaz, halcon } from '/atomo/plato/escenas/ov-comun.js';
import * as AT from '/atomo/plato/escenas/atom-personaje.js';
import { equirect, pintar, rosa } from '/atomo/plato/escenas/ov-mapas.js';
import { TIERRA } from '/atomo/plato/escenas/geo-ov.js';

const { conChibi, ELENCO_CHIBI, tela } = CHIBI;
// el reparto por su nombre (ELENCO_CHIBI lo pisan las uniones posteriores: lo aprendido en el 43); por el espacio de
// nombres, para que este archivo cargue también mientras ELENCO_VG no está escrito en pixel-chibi.js
export const VG = CHIBI.ELENCO_VG ?? {};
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
    // el hielo y el agua del fiordo
    hielo0: '#2a4a6a', hielo1: '#4a86a8', hielo2: '#8ac4dc', hielo3: '#cfeaf2', hielo4: '#ffffff', fiordo0: '#16283e', fiordo1: '#24486a', fiordo2: '#3a6a8c', fiordo3: '#7aa8c0',
    // el granito, el líquen, la hierba y la hierba seca
    granito: '#7a7c84', granitoS: '#4c4e5a', granitoL: '#a8aab0', liquen: '#b89a4a', pasto: '#6a9a4a', pastoS: '#466e3a', pastoL: '#9cc460', seco: '#b8a45a', secoS: '#8a7440',
    // la turba, la madera, el heno, la lana
    turba: '#6a5238', turbaS: '#463424', tabla: '#8a6440', tablaS: '#5c4028', heno: '#d8b458', henoS: '#a07c34', lana: '#e0d4bc',
    // la luz: la vela, el candil de grasa, la aurora, la niebla
    vela: '#ffd070', velaL: '#fff0b8', candil: '#ff9a3a', aurora: '#5ae0a0', niebla: '#a8b4bc',
    // el marfil, la arena, la vela del barco
    marfil: '#f0e4c4', marfilS: '#c0a878', arena: '#c8b088', arenaS: '#94805c', lona: '#e4d8b8', lonaR: '#b04a36',
  }),
};

export async function preparar(id) {
  const E = await escena(id, 'ep60');
  const R = conChibi(await crearRoma(document.getElementById('lienzo')));
  R.recorteTodo(true);   // R.rect también respeta R.recorte (desde el 59)
  // la barra del año: la llegada (980–1100, el barco), los siglos de la colonia (1100–1420, la iglesia), la búsqueda
  // (1700–1840, el sombrero de Egede) y hoy (1920–2027, la oveja)
  Object.assign(R.ICONOS, {
    barco: ['...#...', '..##...', '.###.#.', '.######', '...#...', '#######', '.#####.'],
    iglesia: ['...#...', '..###..', '.#####.', '#######', '#.###.#', '#.#.#.#', '###.###'],
    sombrero: ['.......', '..###..', '..###..', '..###..', '#######', '#######', '.......'],
    oveja: ['.......', '.####..', '######.', '#######', '#####.#', '.#..#..', '.#..#..'],
  });
  R.tramosTiempo([[980, 1100, R.PALA.VERDE ?? R.PALA.ROJO, 'barco'], [1100, 1420, R.PALA.ROJO, 'iglesia'], [1700, 1840, R.PALA.AZUL ?? R.PALA.ROJO, 'sombrero'], [1920, 2027, R.PALA.TURQUESA ?? R.PALA.AZUL ?? R.PALA.ROJO, 'oveja']]);
  // los cuatro tramos encendidos (por omisión, barraTiempo solo enciende los tres primeros)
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

// ── A · La iglesia de Hvalsey: el primer plano, la miniatura y el hilo visual ──────────────────────────────
// iglesia(R, t, o): pinta los 320 × 180 y devuelve { encuadre, camara, suelo, libre, …geometría }. LA MISMA IGLESIA SIEMPRE
// (una casa larga de piedra gris de granito, sin torre, con dos hastiales triangulares; la puerta en el hastial oeste; una
// ventana de arco en el hastial este; dos ventanucos en el costado): se tiene que reconocer de un plano a otro. o.encuadre:
//   'hielo' (por omisión): EL PRIMER PLANO DEL EPISODIO Y LA MINIATURA. Crepúsculo azul de invierno: la iglesia SIN TEJADO,
//     vacía, de piedra oscura con un filo de luz cálida que viene de detrás, en la orilla del fiordo helado, con témpanos
//     grandes a los dos lados, montes nevados y un velo de aurora verde muy suave; la nieve cruza el cuadro. o.nieve 0–1
//     (cuánta), o.luz 0–1 (la luz cálida dentro, por la puerta y la ventana: encendida y se apaga), o.techo true (con su
//     tejado de turba nevado: para el paso de llena a vacía). Cámara 'general': la iglesia grande a la derecha del centro
//     (x 130–290, y 40–140) y sitio a la izquierda (x 20–130) para UN PERSONAJE ENORME (×3–4) de pie en primer término;
//     suelo 168. Cámara 'cerca': LA PUERTA de cara, con el arco de piedra, y por ella se ve la nave vacía y la ventana del
//     este al fondo con la última luz; suelo 162.
//   'fuera': LA IGLESIA Y SU PRADERA JUNTO AL FIORDO, tres épocas con o.epoca: '1408' (tejado de turba con hierba, humo en la
//     granja grande de al lado, vecinos pequeños que llegan andando y en barca, banderines de tela, sol bajo de septiembre),
//     '1723' (sin tejado, muros enteros, matas y sauce enano; nadie; nubes grises rápidas) y 'hoy' (igual que 1723 más gastada,
//     hierba corta, un caminito, dos visitantes pequeños con chubasquero, ovejas lejos, sol). Cámara 'general': de tres
//     cuartos, con el fiordo azul y los montes detrás; suelo 156, libre x 30–270. Cámara 'cerca': EL HASTIAL DEL ESTE con su
//     ventana de arco, desde fuera, y el fiordo reflejado; suelo 160.
//   'dentro': LA NAVE POR DENTRO hacia el altar: muros de piedra encalada, vigas del tejado, velas en las repisas y un candil
//     colgado, bancos de piedra corridos a lo largo de los muros, el altar de piedra con un paño y la VENTANA DEL ESTE de arco
//     con el fiordo y los primeros copos detrás. o.epoca '1408' | 'ruina' (sin techo: cielo abierto, hierba en el suelo, un
//     poste caído, el altar roto) y o.velas 0–1 (se apagan una a una de izquierda a derecha). o.dorada 0–1: solo en 'ruina',
//     la fiesta vuelve como una luz dorada y transparente (velas y vigas de luz). Cámara 'general': de frente, con el pasillo
//     en el centro; los invitados se ponen en dos grupos (x 40–120 y x 200–270) en tres filas de suelo (140, 150, 160) y los
//     novios en el altar (x 150 y x 170, suelo 128). Cámara 'cerca': DESDE EL ALTAR hacia la puerta abierta del oeste, con
//     la luz de la tarde que entra y las caras de los invitados de frente; suelo 158 (los novios, en primer término x 140 y
//     x 180); llama a iglesiaDelante (el borde del altar con dos velas) después de los actores.
export function iglesia(R, t, o = {}) { return esqueleto(R, t, V_IGLESIA, o, 'hielo'); }
const V_IGLESIA = { hielo: { general: { col: ['#1a2a4a', '#8ac4dc'], geo: { suelo: 168 } }, cerca: { col: ['#24344e', '#7a7c84'], geo: { suelo: 162 } } },
  fuera: { general: { col: ['#7ab0d0', '#6a9a4a'], geo: { suelo: 156 } }, cerca: { col: ['#8ab0c0', '#7a7c84'], geo: { suelo: 160 } } },
  dentro: { general: { col: ['#4a3a34', '#a8aab0'], geo: { suelo: 150 } }, cerca: { col: ['#3a2e2c', '#8a6440'], geo: { suelo: 158 } } } };
export function iglesiaDelante(R, t, o = {}) {}

// ── B · El fiordo de Erik ───────────────────────────────────────────────────────────────────────────────────
// fiordo(R, t, o). o.encuadre:
//   'cabo': EL BARCO DE ERIK EN EL MAR. Cámara 'general': mar azul con olas, un barco nórdico de carga (vela cuadrada a rayas,
//     sin cabeza de dragón) visto de costado, grande (x 70–230), con sitio en cubierta para tres chibis (suelo 118; la borda
//     los tapa de cintura para abajo en fiordoDelante) y la costa de Islandia (montes negros con nieve y un volcán que humea)
//     que se encoge detrás a la izquierda según o.lejos 0–1. Cámara 'cerca': LA PROA entre dos paredes de hielo que se abren
//     como un telón (o.abre 0–1) y descubren un fiordo verde al fondo, con sol; Erik de pie en la proa (suelo 128).
//   'verde': LA ORILLA DEL FIORDO: hierba alta que se mueve, flores, sauce enano, un arroyo, granito, la barca en la arena y
//     montes nevados. Cámara 'general': suelo 154, libre x 40–260; un trozo de hielo azul medio escondido en la hierba en
//     x 206 (para el gag 2: Erik lo tapa con el pie). Cámara 'cerca': UN SALÓN DE ISLANDIA donde Erik lo cuenta: bancos,
//     fuego en el centro, tapices, vecinos sentados al fondo; suelo 156 (Erik en x 130, los vecinos en x 190–250).
//   'flota': CON BORDE DE SUEÑO (lo cuentan las crónicas): MAR GRUESA de tarde con muchos barcos de vela que suben y bajan; en
//     cada uno, gente, vacas y ovejas pequeñas; o.pierde 0–1: varias velas se quedan atrás y se borran en la niebla (sin
//     hundirse a la vista). Cámara 'general': desde un acantilado, la flota entera. Cámara 'cerca': LA CUBIERTA de uno de los
//     barcos con dos vacas y tres ovejas atadas, una familia tapada con mantas y las olas que saltan; suelo 136; borda en
//     fiordoDelante.
//   'granja': LA GRANJA DE ERIK junto al fiordo: casa larga de turba con hierba en el tejado, humo, un cercado con ovejas, un
//     tendedero de pescado, barcas en la orilla, gente que trabaja. Cámara 'general': suelo 154. Cámara 'cerca': la puerta de
//     la casa, con el banco, el telar y las herramientas; suelo 160.
export function fiordo(R, t, o = {}) { return esqueleto(R, t, V_FIORDO, o, 'verde'); }
const V_FIORDO = { cabo: { general: { col: ['#7ab0d0', '#24486a'], geo: { suelo: 118 } }, cerca: { col: ['#cfeaf2', '#24486a'], geo: { suelo: 128 } } },
  verde: { general: { col: ['#8ac0e0', '#6a9a4a'], geo: { suelo: 154 } }, cerca: { col: ['#3a2a22', '#8a6440'], geo: { suelo: 156 } } },
  flota: { general: { col: ['#8a7a90', '#24486a'], geo: { suelo: 170 } }, cerca: { col: ['#6a6a80', '#8a6440'], geo: { suelo: 136 } } },
  granja: { general: { col: ['#8ac0e0', '#6a9a4a'], geo: { suelo: 154 } }, cerca: { col: ['#6a5238', '#466e3a'], geo: { suelo: 160 } } } };
export function fiordoDelante(R, t, o = {}) {}

// ── C · Las morsas y el marfil ──────────────────────────────────────────────────────────────────────────────
// morsas(R, t, o). o.encuadre:
//   'barca': REMANDO AL NORTE entre témpanos azules enormes, con el sol bajo del verano: la barca de seis remos de costado
//     (x 60–250) con sitio para seis remeros sentados (devuelve asientos: [[x, y]…]); la borda y los remos de este lado, en
//     morsasDelante (o.remos: la fase; o.reves: el índice del remero que rema al revés; o.giro 0–1: la barca da una vuelta sobre
//     sí misma, para el gag 3). Cámara 'general'. Cámara 'cerca': LA VUELTA: la popa de la barca cargada de colmillos (un
//     montón bien reconocible, marfil curvo) con dos remeros, y el agua que se abre detrás; suelo 132.
//   'playa': LA PLAYA DE LAS MORSAS: guijarros, rocas, mar gris con hielo, y un montón de morsas gordas (usa T.c_morsa o las
//     tuyas) que se desperezan, se rascan, resoplan y se empujan. Vivas y tranquilas. Cámara 'general': suelo 160, libre
//     x 20–110 (la gente mira desde detrás de unas rocas, que van en morsasDelante). Cámara 'cerca': UNA MORSA ENORME de cara con
//     sus bigotes y sus dos colmillos, que bosteza (o.bosteza 0–1) y Atom al lado; suelo 164.
//   'taller': EL TALLER DE MARFIL en Europa hacia 1200: banco de trabajo con gubias, limas, virutas, colmillos en una cesta, una
//     ventana de cristalitos con la ciudad, velas. Cámara 'general': suelo 158; la mesa en morsasDelante (x 90–230, borde y 132).
//     Cámara 'cerca': LA PIEZA SOBRE LA MESA: una reina de ajedrez de marfil medieval sentada con la mano en la mejilla
//     (parecida a las de la isla de Lewis, dibujo propio) y al lado el báculo curvo de un obispo; o.talla 0–1: las virutas
//     caen y la pieza aparece del colmillo; grandes (la pieza, unos 60 px de alto).
//   'puerto': EL PUERTO DE BERGEN: casas de madera de colores con tejado a dos aguas en fila, muelle de tablas, grúa, barriles,
//     barcos de carga, gaviotas, gente. Cámara 'general': suelo 154. Cámara 'cerca': LA MESA DEL COMERCIANTE en el muelle con
//     una balanza: en un lado los colmillos de morsa y, cuando lo ponen (o.elefante 0–1), un colmillo de ELEFANTE mucho más
//     grande y curvo que hace bajar el plato; suelo 160; la mesa en morsasDelante.
export function morsas(R, t, o = {}) { return esqueleto(R, t, V_MORSAS, o, 'playa'); }
const V_MORSAS = { barca: { general: { col: ['#cfeaf2', '#24486a'], geo: { suelo: 126, asientos: [[88, 126], [112, 126], [136, 126], [160, 126], [184, 126], [208, 126]] } }, cerca: { col: ['#8ac4dc', '#24486a'], geo: { suelo: 132 } } },
  playa: { general: { col: ['#a8b4bc', '#7a7c84'], geo: { suelo: 160 } }, cerca: { col: ['#a8b4bc', '#8a6440'], geo: { suelo: 164 } } },
  taller: { general: { col: ['#5c4028', '#8a6440'], geo: { suelo: 158 } }, cerca: { col: ['#5c4028', '#d8b458'], geo: { suelo: 172 } } },
  puerto: { general: { col: ['#8ac0e0', '#b04a36'], geo: { suelo: 154 } }, cerca: { col: ['#7a98b0', '#8a6440'], geo: { suelo: 160 } } } };
export function morsasDelante(R, t, o = {}) {}

// ── D · El establo y el prado ───────────────────────────────────────────────────────────────────────────────
// establo(R, t, o). o.encuadre:
//   'dentro': EL ESTABLO DE TURBA EN INVIERNO: muros gruesos de piedra y turba, techo bajo de ramas y vigas, casi a oscuras con
//     un candil; una fila de cubículos con separadores de losas de piedra y vacas nórdicas pequeñas dentro (T.c_vaca), y al
//     fondo EL MONTÓN DE HENO, que baja con o.heno 1–0 (de llegar al techo a un puñado). Por el ventanuco, nieve. Cámara
//     'general': en corte, de costado; suelo 158, libre x 180–262 (el heno en x 200–260). Cámara 'cerca': una vaca de cara
//     que mastica y la FAMILIA mirando el último puñado de heno; suelo 162.
//   'prado': EL PRADO EN PRIMAVERA delante del establo: nieve a manchas que se funde, hierba nueva, flores, el fiordo. Cámara
//     'general': la puerta del establo a la izquierda (x 40–70) y el prado a la derecha; suelo 156, libre x 70–270 (la vaca en
//     brazos cruza de izquierda a derecha). Cámara 'cerca': LA VACA YA EN LA HIERBA que come y mueve el rabo, contenta; suelo 164.
//   'seco': EL MISMO PRADO AÑO TRAS AÑO en verano: o.seco 0–1: la hierba verde y alta pasa a amarilla y rala, el arroyo se queda
//     en un hilo, la nube pasa de largo, y el montón de heno (x 210–260) es cada vez más bajo. Cámara 'general': suelo 156.
//     Cámara 'cerca': LA TIERRA Y LA GUADAÑA: un palmo de hierba de cerca; con seco 0 llega a la cintura de Atom, con seco 1 no
//     le cubre los zapatos y la tierra se agrieta; suelo 166.
export function establo(R, t, o = {}) { return esqueleto(R, t, V_ESTABLO, o, 'dentro'); }
const V_ESTABLO = { dentro: { general: { col: ['#241a1a', '#6a5238'], geo: { suelo: 158 } }, cerca: { col: ['#2a1e1c', '#8a6440'], geo: { suelo: 162 } } },
  prado: { general: { col: ['#9ac8e0', '#6a9a4a'], geo: { suelo: 156 } }, cerca: { col: ['#9ac8e0', '#9cc460'], geo: { suelo: 164 } } },
  seco: { general: { col: ['#a8c8d8', '#b8a45a'], geo: { suelo: 156 } }, cerca: { col: ['#a8c8d8', '#8a7440'], geo: { suelo: 166 } } } };
export function establoDelante(R, t, o = {}) {}

// ── E · El lago y el mar que sube ───────────────────────────────────────────────────────────────────────────
// lago(R, t, o). o.encuadre:
//   'balsa': UN LAGO DE HOY junto a ruinas de granjas: una balsa con trípode y un tubo largo, dos científicos con chaleco
//     salvavidas, montes. Cámara 'general': la balsa en el centro (x 110–210, cubierta y 122; el borde en lagoDelante), agua en
//     calma que refleja; o.baja 0–1: el tubo baja al fondo en un corte del agua. Cámara 'cerca': EL TUBO DE BARRO abierto por la
//     mitad sobre una mesa de campo en la orilla, tumbado, con sus capas finas de colores que cambian de verde oscuro a ocre
//     pálido de izquierda a derecha; o.lupa [x, y]; x 40–280, y 92–124; la mesa en lagoDelante; suelo 168.
//   'orilla': LA ORILLA QUE SE INUNDA, hacia 1300: el prado llano junto al fiordo con un almacén de piedra, un embarcadero, una
//     cerca y, detrás, el glaciar. o.sube 0–1: el agua entra despacio en el prado, rodea la cerca, moja el umbral del almacén y
//     flota un cubo; o.glaciar 0–1: el hielo del fondo avanza. Cámara 'general': suelo 152 (con sube 1, solo queda seca la
//     loma x 180–270). Cámara 'cerca': EL UMBRAL del almacén: el agua que lame la puerta, un banquito que una niña aparta;
//     suelo 160.
//   'corte': LA TIERRA EN CORTE, con borde de sueño (es una explicación): arriba el cielo con la Luna (x 60, y 34) y el mar a la
//     izquierda; en el centro la granja y sus prados en la orilla; a la derecha el casquete de hielo (enorme, azul, con capas)
//     sobre la roca. o.hielo 0–1: el casquete crece; el suelo se dobla hacia abajo bajo él y arrastra la orilla; el nivel del mar
//     se abomba hacia el hielo y tapa los prados; o.tira 0–1: líneas finas de atracción (motas de luz) del mar hacia el hielo;
//     o.luna 0–1: las mismas motas hacia la Luna. TIENE QUE ENTENDERSE SIN VOZ. Cámara 'general'. Cámara 'cerca': solo la
//     granja y su prado sobre la roca que baja, con el agua que llega a la puerta; suelo 118.
export function lago(R, t, o = {}) { return esqueleto(R, t, V_LAGO, o, 'orilla'); }
const V_LAGO = { balsa: { general: { col: ['#8ac0e0', '#24486a'], geo: { suelo: 122 } }, cerca: { col: ['#8ac0e0', '#8a6440'], geo: { suelo: 168 } } },
  orilla: { general: { col: ['#9ab8c8', '#6a9a4a'], geo: { suelo: 152 } }, cerca: { col: ['#7a7c84', '#3a6a8c'], geo: { suelo: 160 } } },
  corte: { general: { col: ['#2a3a5a', '#8ac4dc'], geo: { suelo: 100 } }, cerca: { col: ['#2a3a5a', '#7a7c84'], geo: { suelo: 118 } } } };
export function lagoDelante(R, t, o = {}) {}

// ── F · La colonia vacía y el embarcadero ───────────────────────────────────────────────────────────────────
// vacia(R, t, o). o.encuadre:
//   'niebla': EL FIORDO DEL NORTE EN LA NIEBLA, 1350: dos barcos de vela que entran despacio en agua lisa como un espejo, con
//     paredes de roca que salen y se pierden. o.vuelta true: los barcos se van, cargados, hacia el otro lado. Cámara 'general':
//     los dos barcos (x 60–150 y x 180–250) con sitio en el primero para tres chibis (suelo 126; la borda en vaciaDelante).
//     Cámara 'cerca': LA PROA que toca los guijarros y las casas que aparecen entre la niebla (o.aclara 0–1); suelo 158.
//   'granjas': LAS GRANJAS SIN NADIE: casas de turba con las puertas abiertas que se mueven con el viento, un cubo volcado, un
//     telar con la tela a medias, hierba alta; vacas y ovejas sueltas por el prado (T.c_vaca, T.c_oveja). Cámara 'general':
//     suelo 156, puertas en x 70 y x 210. Cámara 'cerca': LA VENTANA de una casa por la que se asoma UNA OVEJA como si fuera la
//     dueña (o.asoma 0–1; gag 6), con una cortina de lana; suelo 162. Cámara 'dentro': LA SALA vacía de la casa: el fuego
//     apagado, la mesa puesta con cuencos, una silla, la puerta abierta con la niebla fuera (nada roto, nada triste de más);
//     suelo 158.
//   'embarcadero': EL EMBARCADERO DE LA COLONIA DEL SUR: un muelle de piedra y tablas, una casa, montes, y el horizonte vacío.
//     o.estacion 0–1: pasan las estaciones (verano, otoño, nieve, deshielo) sin que llegue ninguna vela. Cámara 'general':
//     suelo 150, la gente de espaldas o de lado mirando al mar (x 60–200). Cámara 'cerca': EL FIN DEL MUELLE con un banco y un
//     farol; el mar delante; suelo 158.
export function vacia(R, t, o = {}) { return esqueleto(R, t, V_VACIA, o, 'granjas'); }
const V_VACIA = { niebla: { general: { col: ['#a8b4bc', '#4c5e6e'], geo: { suelo: 126 } }, cerca: { col: ['#a8b4bc', '#7a7c84'], geo: { suelo: 158 } } },
  granjas: { general: { col: ['#a8b4bc', '#6a7a4a'], geo: { suelo: 156 } }, cerca: { col: ['#6a5238', '#466e3a'], geo: { suelo: 162 } }, dentro: { col: ['#2a1e1c', '#6a5238'], geo: { suelo: 158 } } },
  embarcadero: { general: { col: ['#8ac0e0', '#24486a'], geo: { suelo: 150 } }, cerca: { col: ['#8ac0e0', '#8a6440'], geo: { suelo: 158 } } } };
export function vaciaDelante(R, t, o = {}) {}

// ── G · El barco de los islandeses ──────────────────────────────────────────────────────────────────────────
// barco(R, t, o). o.encuadre:
//   'vela': LA VELA EN EL HORIZONTE, 1406: desde una loma con hierba y piedras, el fiordo que se abre al mar. o.u 0–1: la vela
//     pasa de ser un punto claro a un barco reconocible. Cámara 'general': suelo 154, libre x 30–200 (una niña corre y avisa).
//     Cámara 'cerca': EL BARCO MALTRECHO que entra entre témpanos: vela con un remiendo, un cabo suelto, gente en cubierta
//     (suelo 116; borda en barcoDelante), pájaros; grande, x 60–260.
//   'playa': EL DESEMBARCO: la proa en la orilla, una pasarela de tablas (de x 90, y 128 a x 150, y 156), los vecinos esperan
//     con cestas y perros. Cámara 'general': suelo 156, libre x 150–275. Cámara 'cerca': EL PRADO DEL VERANO con flores donde
//     dos jóvenes pasean junto al agua, con ovejas y la iglesia pequeña al fondo; suelo 160.
//   'cartas': ISLANDIA, 1424: una sala de madera con ventana al volcán nevado, estantes, arcón y fuego. Cámara 'general': una mesa
//     larga (x 100–230, borde y 128, en barcoDelante) con el escribano detrás y testigos en fila a la izquierda; suelo 156.
//     Cámara 'cerca': LA CARTA SOBRE LA MESA: pergamino grande con trazos (sin letras), tiras con sellos de cera que se van
//     poniendo (o.sellos 0–1, cinco), una vela, una pluma, la barra de cera; grande (x 60–260, y 50–160); aquí entran las manos
//     canónicas (T.brazo).
//   'adios': EL ADIÓS, 1410: la orilla con la gente que saluda, de espaldas o de lado (suelo 156, x 30–200), y el barco que se
//     aleja por el fiordo con o.u 0–1; atardecer dorado. o.noche 0–1: cae la noche, empieza a nevar y se encienden las ventanas
//     de las casas, que luego se apagan una a una (o.luces 1–0). Cámara 'general'. Cámara 'cerca': LA POPA con los novios de pie
//     (suelo 122; borda en barcoDelante) y la orilla que se hace pequeña detrás.
export function barco(R, t, o = {}) { return esqueleto(R, t, V_BARCO, o, 'vela'); }
const V_BARCO = { vela: { general: { col: ['#9ac8e0', '#6a9a4a'], geo: { suelo: 154 } }, cerca: { col: ['#8ac4dc', '#24486a'], geo: { suelo: 116 } } },
  playa: { general: { col: ['#9ac8e0', '#7a7c84'], geo: { suelo: 156 } }, cerca: { col: ['#9ac8e0', '#9cc460'], geo: { suelo: 160 } } },
  cartas: { general: { col: ['#5c4028', '#8a6440'], geo: { suelo: 156 } }, cerca: { col: ['#5c4028', '#e4d8b8'], geo: { suelo: 176 } } },
  adios: { general: { col: ['#e0a870', '#466e3a'], geo: { suelo: 156 } }, cerca: { col: ['#e0a870', '#24486a'], geo: { suelo: 122 } } } };
export function barcoDelante(R, t, o = {}) {}

// ── H · Hans Egede ──────────────────────────────────────────────────────────────────────────────────────────
// egede(R, t, o). o.encuadre:
//   'gabinete': NORUEGA, 1720, DE NOCHE: el despacho del pastor en una casa de madera junto al mar: mesa con vela, libros, un
//     globo terráqueo, una estufa, una ventana con el puerto y la luna. Cámara 'general': suelo 156; la mesa (x 120–200, borde
//     y 130) en egedeDelante. Cámara 'cerca': EL MAPA VIEJO sobre la mesa: Groenlandia en pergamino con montes y barquitos
//     dibujados (la forma con costas reales: geo-ov.js), una vela, un compás; o.oeste 0–1 y o.este 0–1: dos marcas de tinta, una en
//     la costa oeste y otra, equivocada, en la costa este; x 60–260, y 30–170.
//   'desembarco': LA COSTA OESTE, 1721: rocas, hielo, un barco de tres palos fondeado, un bote en la orilla, tiendas de piel inuit de
//     verano, kayaks, perros. Cámara 'general': suelo 156, libre x 60–270. Cámara 'cerca': UN BOTE QUE BORDEA LA COSTA hacia el
//     sur (de costado, x 90–220, asientos a y 124; borda en egedeDelante) bajo acantilados.
//   'caballos': LA PLAYA CON LA PARED DE HIELO enorme detrás (x 90–320, y 20–120), azul, con grietas; paja y cajas; los caballos los
//     pone la escena (T.c_caballo). Cámara 'general': suelo 156. Cámara 'cerca': TRES HOMBRES QUE SUBEN por un escalón de hielo con
//     bastones y una cuerda; suelo 150 (en escalera: devuelve escalones [[x, y]…]).
//   'blanco': EL DESIERTO DE HIELO: blanco y azul hasta el horizonte, viento con nieve a ras de suelo, grietas, un sol pálido con halo.
//     Cámara 'general': suelo 150 (tres figuras pequeñas). Cámara 'cerca': una grieta azul profunda en primer término y las huellas;
//     suelo 146.
//   'este': LA COSTA ESTE, 1829: acantilados negros altísimos, banquisa, niebla baja, ni una casa. Cámara 'general': un umiak (barca
//     de pieles) con remeras groenlandesas de costado (x 80–220, asientos a y 134; borda y remos en egedeDelante). Cámara 'cerca':
//     una playa de piedras vacía: el explorador busca con un catalejo; suelo 160.
export function egede(R, t, o = {}) { return esqueleto(R, t, V_EGEDE, o, 'gabinete'); }
const V_EGEDE = { gabinete: { general: { col: ['#241a22', '#5c4028'], geo: { suelo: 156 } }, cerca: { col: ['#5c4028', '#e4d8b8'], geo: { suelo: 176 } } },
  desembarco: { general: { col: ['#a8c0d0', '#7a7c84'], geo: { suelo: 156 } }, cerca: { col: ['#7a7c84', '#24486a'], geo: { suelo: 124 } } },
  caballos: { general: { col: ['#cfeaf2', '#7a7c84'], geo: { suelo: 156 } }, cerca: { col: ['#cfeaf2', '#8ac4dc'], geo: { suelo: 150, escalones: [[90, 156], [140, 138], [190, 120]] } } },
  blanco: { general: { col: ['#cfe0ec', '#ffffff'], geo: { suelo: 150 } }, cerca: { col: ['#cfe0ec', '#4a86a8'], geo: { suelo: 146 } } },
  este: { general: { col: ['#8a98a8', '#24486a'], geo: { suelo: 134 } }, cerca: { col: ['#8a98a8', '#4c4e5a'], geo: { suelo: 160 } } } };
export function egedeDelante(R, t, o = {}) {}

// ── I · La granja bajo la arena y las dos ideas ─────────────────────────────────────────────────────────────
// arena(R, t, o). o.encuadre:
//   'excavacion': LA GRANJA BAJO LA ARENA, 1991: un río ancho de deshielo, una terraza de arena, muros de piedra y turba que asoman,
//     tablones, carretillas, cuerdas, una tienda. Cámara 'general': suelo 154, libre x 40–260 (el hoyo en x 90–230 con su borde en
//     arenaDelante). Cámara 'cerca': EL UMBRAL: una puerta de madera cerrada que sale de la arena (o.limpia 0–1: el pincel la descubre);
//     x 110–210, y 50–150; suelo 160.
//   'ultimo': LA MISMA HABITACIÓN EL ÚLTIMO DÍA, hacia 1380, con borde de sueño: sala de turba recogida, suelo barrido, estante vacío, un
//     arcón, el telar desmontado, la luz de la mañana por la puerta. o.puerta 1–0: se cierra y la luz se estrecha hasta un filo.
//     Cámara 'general': suelo 156, la puerta en x 230–262 y el estante en x 60–110. Cámara 'cerca': LA PUERTA DESDE FUERA: la mujer
//     la cierra, con el prado y la barca que espera; suelo 160.
//   'siega': LA SIEGA AÑO TRAS AÑO: el prado de la colonia del sur, con el embarcadero al fondo y una barca que se va cada vez; la escena
//     pone cada vez menos personas (o.manos 1–0: el prado se queda sin segar y la hierba crece). Cámara 'general': suelo 156. Cámara
//     'cerca': una guadaña apoyada en una cerca, sola, con la hierba alta; suelo 164.
//   'tormenta': LA TORMENTA EN EL MAR DEL NORTE, con borde de sueño (es una idea, no un hecho): olas enormes, lluvia, un rayo lejano; una
//     barca de seis remos entre las olas que desaparece detrás de una ola (o.u 0–1, sin naufragio a la vista). Cámara 'general'. Cámara
//     'cerca': LA ORILLA DE NOCHE con una sola lámpara encendida en una ventana (o.lampara 0–1) y una mujer que espera; suelo 158.
export function arena(R, t, o = {}) { return esqueleto(R, t, V_ARENA, o, 'excavacion'); }
const V_ARENA = { excavacion: { general: { col: ['#9ac8e0', '#c8b088'], geo: { suelo: 154 } }, cerca: { col: ['#c8b088', '#8a6440'], geo: { suelo: 160 } } },
  ultimo: { general: { col: ['#3a2e28', '#8a6440'], geo: { suelo: 156 } }, cerca: { col: ['#6a5238', '#6a9a4a'], geo: { suelo: 160 } } },
  siega: { general: { col: ['#9ac8e0', '#b8a45a'], geo: { suelo: 156 } }, cerca: { col: ['#9ac8e0', '#9cc460'], geo: { suelo: 164 } } },
  tormenta: { general: { col: ['#2a3244', '#24486a'], geo: { suelo: 120 } }, cerca: { col: ['#1a2234', '#4c4e5a'], geo: { suelo: 158 } } } };
export function arenaDelante(R, t, o = {}) {}

// ── J · Los objetos, los animales y los barcos ──────────────────────────────────────────────────────────────
// Todos: (R, x, y, t, o) con x el centro e y el SUELO (la base que apoya, con su sombra); o.escala (1 por omisión), o.dir 1 | −1.
// c_groenlandia: LA MAQUETA DEL MAPA, el hilo visual de las pausas: Groenlandia en relieve sobre una peana de madera (la forma con
//   costas reales, geo-ov.js; 90 × 70 px a escala 1; se prueba a 1 y a 1,8 sobre la mesa del estudio T.estudio): hielo blanco dentro,
//   borde verde y gris, mar azul. o.luces { oeste: 0–1, este: 0–1 }: dos lucecitas cálidas LAS DOS EN LA COSTA OESTE (la Occidental más
//   arriba, la Oriental cerca de la punta sur y un poco más a la derecha); o.barca 0–1: una barquita que sube por la costa oeste cada vez
//   más al norte; o.error 0–1: una luz fantasma azul en la costa ESTE que se apaga; o.gira 0–1: las dos luces se comparan con una línea
//   vertical que enseña que la Oriental queda algo más al este. Devuelve { oeste: [x, y], este: [x, y], error: [x, y] }.
export function c_groenlandia(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 45 * s, y - 70 * s, x + 45 * s, y, C.hielo3); return { oeste: [x - 20 * s, y - 24 * s], este: [x - 10 * s, y - 10 * s], error: [x + 20 * s, y - 20 * s] }; }
// c_vaca: VACA NÓRDICA pequeña y peluda (26 × 18 px): o.pal 0–2 (marrón, negra y blanca, rojiza), o.come, o.flaca, o.tumbada, o.contenta.
export function c_vaca(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 13 * s, y - 18 * s, x + 13 * s, y, C.tabla); }
// c_oveja: OVEJA nórdica lanuda (18 × 13 px): o.come, o.cabeza (solo la cabeza, para la ventana), o.pal 0–1.
export function c_oveja(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 9 * s, y - 13 * s, x + 9 * s, y, C.lana); }
// c_morsa: MORSA gorda (40 × 22 px) con bigotes y dos colmillos: o.fase, o.levanta 0–1 (se incorpora), o.rasca.
export function c_morsa(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 20 * s, y - 22 * s, x + 20 * s, y, C.tabla); }
// c_caballo: CABALLO NÓRDICO robusto (34 × 28 px) con manta: o.pal 0–2, o.mira (gira la cabeza hacia la cámara), o.resopla (vaho).
export function c_caballo(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 17 * s, y - 28 * s, x + 17 * s, y, C.tablaS); }
// c_barcoN: BARCO NÓRDICO DE CARGA de costado (90 × 70 px): vela cuadrada (o.vela 0–1 recogida o hinchada, o.rayas true | false, o.remiendo),
//   casco de tablas solapadas, SIN cabeza de dragón; y es la línea de flotación; o.balanceo; o.cubierta: función (R, [x, y]) que pinta a la
//   gente entre el fondo y la borda (así la borda los tapa). Devuelve { cubierta: y, proa: [x, y], popa: [x, y] }.
export function c_barcoN(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 45 * s, y - 14 * s, x + 45 * s, y, C.tabla); return { cubierta: y - 8 * s, proa: [x + 45 * s, y - 20 * s], popa: [x - 45 * s, y - 18 * s] }; }
// c_colmillos: COLMILLOS DE MORSA sobre una mesa, en fila, del más grande al más pequeño: o.n 0–1 (van apareciendo), o.monton true (un montón).
export function c_colmillos(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 50 * s, y - 30 * s, x + 50 * s, y, C.marfil); }
// c_sofa: EL SOFÁ del gag 5: Atom sentado en un lado y UN BLOQUE DE HIELO ENORME que se sienta en el otro (o.sienta 0–1): el sofá se hunde
//   por ese lado, Atom resbala hacia el hielo y el vaso de agua de la mesita se inclina hacia él. Devuelve { atom: [x, y] } (dónde se sienta).
export function c_sofa(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 60 * s, y - 30 * s, x + 60 * s, y, C.lonaR); return { atom: [x - 30 * s, y - 14 * s] }; }
// c_gagVG(R, x, y, t, o): o.pieza: 'capucha' (LA CAPUCHA DE LANA de Atom, marrón rojizo con esclavina y pico largo, que le queda grande:
//   para ponérsela a AT.atom: (x, y) es la coronilla; o.caida 0–1: se le cae sobre los ojos; o.doblada true: doblada sobre un banco;
//   o.cera true: con un pegote de cera roja), 'hierba' (un puñado de hierba verde en la mano), 'hielito' (un trozo de hielo azul en el
//   suelo), 'cuenco' (cuenco de madera; o.boca 'abajo'), 'escoba', 'guadana', 'antorcha', 'catalejo', 'mapa' (enrollado o abierto),
//   'cesta', 'farol'.
export function c_gagVG(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 5 * s, y - 8 * s, x + 5 * s, y, C.turba); }
// vaho(R, pinta, t, u): pinta a un personaje (función (R) => …) que SE DESHACE EN VAHO Y NIEVE según u 0–1, de abajo arriba y hacia la derecha,
//   con partículas que se van con el viento (u 0, entero; u 1, nada). Con un búfer propio (R.nuevo). Para el primer plano.
export function vaho(R, pinta, t, u = 0) { if (u < 1) pinta(R); }
// sueno(R, t, u): EL BORDE DE SUEÑO del episodio: viñeteado azul plata con motas que flotan (u 0–1), encima de todo menos la barra del año.
export function sueno(R, t, u = 1) {}
