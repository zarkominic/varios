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
// fiordo(R, t, o): pinta los 320 × 180 y devuelve { encuadre, camara, suelo, libre, …geometría }. Las x de los personajes son la
// orilla IZQUIERDA del sprite (el cuerpo mide 15 px). Si la vista devuelve en(x), el suelo se mueve con el barco: el personaje va en
// y = g.en(x) (y lo que se pinte encima, igual). Después de los actores, SIEMPRE fiordoDelante(R, t, o) con el mismo t y las mismas o.
// o.encuadre:
//   'cabo': EL BARCO DE ERIK EN EL MAR. Cámara 'general': mar azul con olas y sol, un barco nórdico de carga (tingladillo, vela
//     cuadrada a rayas rojas y crudas, gallardete, timón de aleta, SIN cabeza de dragón) de costado, con la proa a la derecha (x 60–240),
//     que cabecea; detrás a la izquierda, la costa de Islandia (montes negros con nieve, un volcán que humea, casitas de turba, una
//     cascada), que se encoge y se vela con o.lejos 0–1 (0,15); una ballena que sopla, témpanos y gaviotas. Suelo 118 en medio y 113 en
//     la popa (Erik al timón en x 90, la mano en .cana); la borda los tapa por debajo del pecho. Cámara 'cerca': LA PROA DESDE A BORDO,
//     de espaldas, con la roda en medio, entre dos paredes de hielo azul que se abren como un telón (o.abre 0–1; 1): con 0 dejan una
//     rendija; con 1, un fiordo verde con cascadas, montes nevados y el sol. Caen trozos de hielo. Erik de pie a la izquierda de la roda
//     (suelo 128, x 118–140) y sitio para otro a la derecha (x 170–186).
//   'verde' (por omisión): LA ORILLA DEL FIORDO: hierba y flores que se mecen, matas de sauce, un arroyo que corre a la derecha, granito
//     con liquen, una barca varada que descargan, dos ovejas, un barco que pasa, témpanos, cascadas y montes nevados. Cámara
//     'general': suelo 154, libre x 44–252; el trozo de hielo azul en x 199–213 (gag 2: con Erik en x 199 el pie lo tapa; en x 214 se
//     ve entero); o.hielo false lo quita. Cámara 'cerca': UN SALÓN DE ISLANDIA donde Erik lo cuenta: hogar largo con fuego y caldero en
//     medio (x 133–187), techumbre de vigas con lucera, postes tallados, tapices, estantes, bancos corridos con pieles y ocho vecinos
//     pequeños sentados al fondo que beben y cuchichean, la puerta entornada, un perro dormido; suelo 156 (Erik en x 122, los vecinos en
//     x 188, 212 y 236).
//   'flota' (el borde de sueño lo pone la escena con T.sueno): MAR GRUESA de tarde. Cámara 'general': desde un acantilado con
//     frailecillos, LOS VEINTICINCO BARCOS, que suben y bajan entre olas largas, con gente, vacas y ovejas diminutas; o.pierde 0–1: once
//     se quedan atrás uno a uno y se borran en la bruma que crece por la izquierda (sin hundirse); quedan catorce. Suelo 172, libre
//     x 14–78 (sobre la hierba). Cámara 'cerca': LA CUBIERTA de uno de los barcos, de través: dos vacas y tres ovejas atadas, el
//     pesebre, la tienda de cuero, la vela arrizada, otros barcos detrás y las olas que saltan por encima de la borda. La familia la pone
//     la escena en g.familia ([x, y] de tres personajes) y fiordoDelante la arropa con mantas (o.manta false: sin mantas); un
//     tripulante más en x 268–292 con y = g.en(x); suelo 136.
//   'granja': LA GRANJA DE ERIK junto al fiordo. Cámara 'general': casa larga de turba con hierba en el tejado (y una oveja subida en
//     él), humo, secadero de pescado, cercado de zarzo con ovejas, hacinas, barca y gente pequeña que trabaja, gallinas; suelo 154,
//     libre x 60–214, puerta en x 142. Cámara 'cerca': la fachada: la puerta tallada con el fuego dentro (x 129–159), el banco con el
//     gato y las lanas, las herramientas del campo, el pescado del alero y el telar de pesas (o.teje 0–1: cuánto paño hay hecho; por
//     omisión crece despacio); suelo 160, libre x 92–252 (quien teje, en x 204–222).
export function fiordo(R, t, o = {}) { const [encuadre, camara] = b_vista(o); return { encuadre, camara, libre: [40, 260], ...B_VISTAS[encuadre + '.' + camara](R, t, o) }; }
const V_FIORDO = { cabo: { general: { col: ['#7ab0d0', '#24486a'], geo: { suelo: 118 } }, cerca: { col: ['#cfeaf2', '#24486a'], geo: { suelo: 128 } } },
  verde: { general: { col: ['#8ac0e0', '#6a9a4a'], geo: { suelo: 154 } }, cerca: { col: ['#3a2a22', '#8a6440'], geo: { suelo: 156 } } },
  flota: { general: { col: ['#8a7a90', '#24486a'], geo: { suelo: 170 } }, cerca: { col: ['#6a6a80', '#8a6440'], geo: { suelo: 136 } } },
  granja: { general: { col: ['#8ac0e0', '#6a9a4a'], geo: { suelo: 154 } }, cerca: { col: ['#6a5238', '#466e3a'], geo: { suelo: 160 } } } };
// lo que va delante de los personajes en cada vista de fiordo(): se llama DESPUÉS de los actores, con el mismo t y las mismas opciones
export function fiordoDelante(R, t, o = {}) { const [e, c] = b_vista(o); B_DELANTE[e + '.' + c](R, t, o); }
// ── C · Las morsas y el marfil ──────────────────────────────────────────────────────────────────────────────
// morsas(R, t, o): pinta los 320 × 180 y devuelve { encuadre, camara, suelo, libre, …geometría } (los puntos ya vienen con el vaivén de ese
// instante: hay que usarlos en cada fotograma). Después de los actores, SIEMPRE morsasDelante(R, t, o) con LA MISMA o. o.encuadre:
//   'barca': REMANDO AL NORTE entre témpanos azules enormes (uno con un arco abierto), con el sol bajo del verano y su camino de luz en el agua,
//     otra barca lejos, gaviotas y una foca que se asoma. Cámara 'general': la barca de seis remos en volumen (x 60–250, flotación y 142) CON
//     SIETE SITIOS: Atom a popa (a la izquierda) y los seis remeros. Devuelve asientos [[x, y]…] (la x y el suelo de R.actor), manos [[x, y]…]
//     (para o.sostiene: la empuñadura del remo), dirs [±1…], atom [x, suelo], atomMano, atomDir y orden (de lejos a cerca; −1 es Atom: así hay
//     que pintarlos). o.remos: la fase, en paladas (t · 0,5 por omisión). GAG 3: Atom rema al revés siempre (mira a los demás y boga a
//     contratiempo; o.atomReves false: como todos); o.reves 0–5: también ese remero; o.giro 0–1: la barca da una vuelta entera sobre sí misma, con
//     remolino (los sitios, las caras y el orden giran con ella). o.quieta: los témpanos no pasan. En morsasDelante: el costado, la roda y los
//     remos de acá. Cámara 'cerca': LA VUELTA al atardecer: la popa a la derecha, cargada de colmillos (x 160–236, y 84–126) atados con una correa,
//     un barrilito y cuerda; dos remeros (remeros [[x, y]…], manos, dir 1) y un sitio libre para Atom (atom); la estela que se abre, una ballena
//     que sopla lejos, la costa verde de casa a contraluz; suelo 129, borda y 124. o.remos, igual.
//   'playa': LA PLAYA DE LAS MORSAS: guijarros, mar gris con hielo, montes, olas en la orilla y dieciocho morsas gordas que duermen, se incorporan,
//     se rascan, se empujan y levantan la aleta panza arriba, y dos que nadan. Vivas y tranquilas. Cámara 'general': suelo 160, libre x 14–116, detrás
//     de las rocas de morsasDelante (cresta y 147–152: asoman la cabeza y los hombros). Cámara 'cerca': UNA MORSA ENORME de cara (x 122–312,
//     y 50–174) con sus bigotes y sus dos colmillos: respira, mueve los ojos y bosteza (o.bosteza 0–1: cierra los ojos, abre la boca y suelta
//     vaho); Atom al lado (x 84); suelo 164, libre x 44–118; sin Delante.
//   'taller': EL TALLER DE MARFIL en Europa hacia 1200: estantes con piezas acabadas, herramientas en su panel, arcón con el báculo, cesta de
//     colmillos, el gato en el alféizar y la ventana de cristalitos con la ciudad y la catedral en obras. Cámara 'general': suelo 160 para quien está
//     delante; el tallista, DETRÁS del banco (tallista [x, suelo], manos para o.sostiene). En morsasDelante, el banco (x 90–230, fondo y 138, borde
//     y 146, patas y 168) con la vela, la pieza (o.pieza false: sin ella) y las virutas (o.virutas false: quietas). Cámara 'cerca': LA PIEZA SOBRE EL
//     BANCO: la reina de ajedrez sentada en su trono, con la mano en la mejilla (87 px; dibujo propio), y al lado el báculo de un obispo; o.talla
//     0–1: del colmillo en bruto a la reina, de la corona al pie, con virutas que saltan (1 por omisión); o.mano true: un brazo con la gubia entra
//     por abajo y talla el último tercio (o.talla 0,68–1; o.manga: su color); suelo 172 (el banco mismo: solo para Atom, x 30–124); sin Delante.
//   'puerto': EL PUERTO DE BERGEN: casas de madera en fila (ocre, roja, clara, brea), muelle de tablas, la grúa que sube y baja un fardo, bacalao
//     que se seca, barriles, un barco de carga, una vela que llega, gaviotas y gente. Cámara 'general': suelo 158, libre x 30–280; en
//     morsasDelante, barriles y un cajón en las esquinas de abajo. Cámara 'cerca': LA MESA DEL COMERCIANTE con la balanza (en morsasDelante: x 58–262,
//     fondo y 138, borde y 148, patas y 172) y los dos DETRÁS (comerciante, cliente: [x, suelo]); a un lado, los colmillos de morsa; o.elefante 0–1:
//     hasta 0,45 el colmillo de ELEFANTE baja colgado de su eslinga; hasta 0,75 su plato cae y rebota; después la cuerda se suelta y sube.
//     Devuelve platoMorsa, platoElefante y elefante (dónde está). Delante de la mesa: suelo 172.
export function morsas(R, t, o = {}) {
  const cer = o.camara === 'cerca', e = o.encuadre ?? 'playa';
  if (e === 'barca') return cer ? c_mVuelta(R, t, o) : c_mBarcaVista(R, t, o);
  if (e === 'taller') return cer ? c_mTallerCerca(R, t, o) : c_mTaller(R, t, o);
  if (e === 'puerto') return cer ? c_mComercio(R, t, o) : c_mPuerto(R, t, o);
  return cer ? c_mPlayaCerca(R, t, o) : c_mPlaya(R, t, o);
}
const V_MORSAS = { barca: { general: { col: ['#cfeaf2', '#24486a'], geo: { suelo: 126, asientos: [[88, 126], [112, 126], [136, 126], [160, 126], [184, 126], [208, 126]] } }, cerca: { col: ['#8ac4dc', '#24486a'], geo: { suelo: 132 } } },
  playa: { general: { col: ['#a8b4bc', '#7a7c84'], geo: { suelo: 160 } }, cerca: { col: ['#a8b4bc', '#8a6440'], geo: { suelo: 164 } } },
  taller: { general: { col: ['#5c4028', '#8a6440'], geo: { suelo: 158 } }, cerca: { col: ['#5c4028', '#d8b458'], geo: { suelo: 172 } } },
  puerto: { general: { col: ['#8ac0e0', '#b04a36'], geo: { suelo: 154 } }, cerca: { col: ['#7a98b0', '#8a6440'], geo: { suelo: 160 } } } };
// morsasDelante(R, t, o): lo que va por delante de los personajes; se llama DESPUÉS de los actores y con LA MISMA o que morsas
export function morsasDelante(R, t, o = {}) {
  const cer = o.camara === 'cerca', e = o.encuadre ?? 'playa';
  if (e === 'barca') cer ? c_mVueltaDelante(R, t, o) : c_mBarcaDelante(R, t, o);
  else if (e === 'taller') { if (!cer) c_mTallerDelante(R, t, o); }
  else if (e === 'puerto') cer ? c_mComercioDelante(R, t, o) : c_mPuertoDelante(R, t);
  else if (!cer) c_mPlayaDelante(R, t);
}
// ── D · El establo y el prado ───────────────────────────────────────────────────────────────────────────────
// establo(R, t, o): pinta los 320 × 180 y devuelve { encuadre, camara, suelo, libre, …geometría }. o.encuadre:
//   'dentro' (por omisión): EL ESTABLO DE TURBA EN INVIERNO, en penumbra cálida con un candil que oscila.
//     Cámara 'general': EN CORTE: arriba, la noche de invierno (cielo azul con nubes, montes nevados, nieve que cae) y el tejado
//       de turba nevado; debajo, el establo bajo: muro de piedra y turba en espiga, vigas y ramas, cuatro cubículos con losas
//       (x 16–183) y sus vacas (T.c_vaca, suelo 148), el ventanuco con nieve (x 111–127, y 92–103), el candil (x 172, y 104),
//       el hueco del heno (x 198–260, base 150), la puerta (x 268–288) y el muro de la derecha cortado. o.heno 1–0 (1 por
//       omisión): el montón baja del techo a un puñado y en la pared queda la marca de donde llegaba. o.vacas false: sin
//       vacas. Suelo 158, libre x 176–264.
//     Cámara 'cerca': LA VACA DE CARA que mastica detrás de su pesebre de losas (x 8–118, en primer término) y, a la derecha,
//       el rincón del heno casi vacío: o.heno (0,06 por omisión) es el puñado en x 214, base 156, con la marca del montón en
//       la pared; candil en x 146, y 62; ventanuco con nieve en x 236–262. Suelo 162, libre x 136–282 (la familia a los dos
//       lados del puñado: x 140–185 y x 228–268).
//   'prado': EL PRADO EN PRIMAVERA: nieve a manchas que se funde, hierba nueva, flores, el fiordo con témpanos y los montes.
//     Cámara 'general': el establo a la izquierda con la puerta abierta (hueco x 44–66, y 116–150), el tejado que gotea, un
//       regato de deshielo, ovejas y gente al fondo; suelo 156, camino limpio x 40–300 (y 148–163).
//     Cámara 'cerca': LA VACA YA EN LA HIERBA, grande, que pace, levanta la cabeza con hierba en la boca y mueve el rabo;
//       mariposas y el establo lejos. o.vaca false: sin ella; o.vacaX (160): su centro. Suelo 164, libre x 30–125 y x 205–275.
//   'seco': EL PRADO AÑO TRAS AÑO en verano: o.seco 0–1.
//     Cámara 'general': de verde y alto a amarillo y ralo, a manchas; el arroyo (izquierda) queda en un hilo entre barro
//       agrietado, el montón de heno (x 210–260, base 150) baja, y la nube de lluvia pasa de largo por el fiordo (o.nube 0–1:
//       su recorrido; sin él, va con t). Suelo 156, libre x 70–205.
//     Cámara 'cerca': LA TIERRA Y LA GUADAÑA: con seco 0 la hierba llega a la cintura de Atom y con seco 1 no le cubre los
//       zapatos y la tierra se agrieta. o.escala (2): la de Atom, para la altura de la hierba y de la guadaña, que está
//       apoyada en la cerca de piedra (x 226–292). Suelo 166, libre x 40–215.
// DESPUÉS de los actores se llama siempre a establoDelante(R, t, o) con las MISMAS opciones: la hierba y las flores de primer
// término (que tapan los pies o la cintura) y, dentro, la paja del suelo y las motas de la luz del candil.
export function establo(R, t, o = {}) {
  const enc = D_VISTAS[o.encuadre] ? o.encuadre : 'dentro', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  return { encuadre: enc, camara: cam, ...D_VISTAS[enc][cam](R, t, o) };
}
const V_ESTABLO = { dentro: { general: { col: ['#241a1a', '#6a5238'], geo: { suelo: 158 } }, cerca: { col: ['#2a1e1c', '#8a6440'], geo: { suelo: 162 } } },
  prado: { general: { col: ['#9ac8e0', '#6a9a4a'], geo: { suelo: 156 } }, cerca: { col: ['#9ac8e0', '#9cc460'], geo: { suelo: 164 } } },
  seco: { general: { col: ['#a8c8d8', '#b8a45a'], geo: { suelo: 156 } }, cerca: { col: ['#a8c8d8', '#8a7440'], geo: { suelo: 166 } } } };
export function establoDelante(R, t, o = {}) {
  const enc = D_VISTAS[o.encuadre] ? o.encuadre : 'dentro', cam = o.camara === 'cerca' ? 'cerca' : 'general';
  D_DELANTE[enc][cam](R, t, o);
}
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
// vacia(R, t, o): pinta los 320 × 180 y devuelve { encuadre, camara, suelo, libre, …geometría } (cada encuadre, la suya). Lo que
// va delante de los personajes, en vaciaDelante con las mismas opciones. o.encuadre:
//   'niebla': EL FIORDO DEL NORTE EN LA NIEBLA, 1350: agua espejo que refleja paredes de granito con musgo, una cascada fina, bancos
//     de niebla a cuatro velocidades, un sol pálido, témpanos, gaviotas, un cormorán que abre las alas y una foca que se asoma.
//     Cámara 'general': dos barcos (T.c_barcoN) que entran despacio con su reflejo y su estela: barcos[0] (x ≈ 105, escala 1, flota en
//     y 134) con sitio para tres chibis de pie (x barcos[0].x − 24, + 6 y + 20 a su esquina izquierda; suelo = barcos[0].suelo ≈ 126,
//     que cabecea: leerlo en cada fotograma) y barcos[1] (x ≈ 215, escala 0,8). La borda, en vaciaDelante. o.vuelta true: los barcos se
//     van hacia la izquierda, cargados de toneles, sacos y heno, al atardecer malva, con las casas vacías en la orilla. o.u 0–1: el
//     avance de los barcos a mano; o.vela 0–1; o.gente y o.gente2: funciones (R, [x, y], barco) que pintan gente dentro de cada barco
//     (así sale también en el reflejo). Cámara 'cerca': LA PROA que toca los guijarros (o.llega 0–1: entra por la izquierda y se
//     amarra) y las casas y el monte que salen de la niebla (o.aclara 0–1); un ancla, un secadero vacío, un cuervo; suelo 158.
//   'granjas': LAS GRANJAS SIN NADIE. Cámara 'general': dos casas de turba (puertas en x 70 e y 140, y en x 210 e y 136) cuyas hojas
//     mueve el viento, un telar con la tela a medias, un cubo volcado que se mece, paños tendidos, hierba alta (en vaciaDelante), dos
//     vacas y tres ovejas sueltas (T.c_vaca, T.c_oveja; una pasta en el tejado; o.animales false las quita); suelo 156. Cámara
//     'cerca': LA VENTANA de una casa: UNA OVEJA aparta la cortina de lana y se asoma como si fuera la dueña (o.asoma 0–1: hasta 0,45
//     se abre la cortina y luego sube la oveja; gag 6), rumia, parpadea y mira a los lados; o.bala true: abre la boca; suelo 162.
//     Cámara 'dentro': LA SALA vacía: el hogar apagado con su caldero que se balancea, la mesa puesta con cuencos y una partida a
//     medias, sillas, telar, un caballito de madera, un ratón, y la puerta abierta con la niebla fuera y una vaca que pasa; suelo 158.
//   'embarcadero': EL EMBARCADERO DE LA COLONIA DEL SUR. Cámara 'general': un muelle de tablas sobre sillares, la casa con humo y luz,
//     una red, toneles que nadie recoge, montes y el horizonte limpio. o.estacion 0–1: verano (0), otoño (0,33: gansos y hojas),
//     nieve (0,67: hielo a la deriva, copos) y deshielo (1), a manchas y sin que llegue ninguna vela; suelo 150. Cámara 'cerca': EL FIN
//     DEL MUELLE a lo largo, al ocaso, con un banco, un farol encendido (o.farol 0–1), una gaviota y una foca; suelo 158; quien se
//     sienta en el banco: suelo 153 y o.sentados true en vaciaDelante.
export function vacia(R, t, o = {}) {
  const enc = ['niebla', 'granjas', 'embarcadero'].includes(o.encuadre) ? o.encuadre : 'granjas', cam = o.camara === 'cerca' || (enc === 'granjas' && o.camara === 'dentro') ? o.camara : 'general';
  const f = { niebla: { general: f_nieblaGeneral, cerca: f_nieblaCerca }, granjas: { general: f_granjasGeneral, cerca: f_granjasCerca, dentro: f_granjasDentro }, embarcadero: { general: f_embarcaderoGeneral, cerca: f_embarcaderoCerca } }[enc][cam];
  return { encuadre: enc, camara: cam, ...f(R, t, o) };
}
const V_VACIA = { niebla: { general: { col: ['#a8b4bc', '#4c5e6e'], geo: { suelo: 126 } }, cerca: { col: ['#a8b4bc', '#7a7c84'], geo: { suelo: 158 } } },
  granjas: { general: { col: ['#a8b4bc', '#6a7a4a'], geo: { suelo: 156 } }, cerca: { col: ['#6a5238', '#466e3a'], geo: { suelo: 162 } }, dentro: { col: ['#2a1e1c', '#6a5238'], geo: { suelo: 158 } } },
  embarcadero: { general: { col: ['#8ac0e0', '#24486a'], geo: { suelo: 150 } }, cerca: { col: ['#8ac0e0', '#8a6440'], geo: { suelo: 158 } } } };
// vaciaDelante(R, t, o): lo que va por delante de los personajes, con las mismas opciones que vacia. 'niebla' general: la borda del
// primer barco (tapa a la gente hasta la cintura; o.borda: cuánto sube, 9 px sobre los pies) y un jirón de niebla; 'niebla' cerca y
// 'granjas' general y cerca: la hierba alta del primer término; 'embarcadero' cerca con o.sentados: el canto y las patas del banco.
export function vaciaDelante(R, t, o = {}) {
  const enc = o.encuadre ?? 'granjas', cam = o.camara ?? 'general';
  if (enc === 'niebla' && cam === 'general') { const b = f_barcos(t, o)[0], y = b.suelo - (o.borda ?? 9); f_barco1(R, t, b, o, null, [b.x - 34, y, b.x + 34, b.y + 1]); f_bruma(R, t, 118, 150, o.vuelta ? f_NBV : f_NB, 0.4, 15, { k: 4, corte: 0.5 }); }
  else if (enc === 'niebla') f_briznas(R, t, 150, 262, 180, (x) => 7 + Math.sin(x * 0.2) * 2, f_pal('2a3a2c 4a5e3c 6a7e4c 94a062'), { sem: 43 });
  else if (enc === 'granjas' && cam === 'general') f_briznas(R, t, 0, 319, 180, (x) => 13 + Math.sin(x * 0.045) * 4 + Math.abs(x - 160) * 0.05, f_pal('26381f 3e5a30 5a7c3c 80a04a b0c46a'), { sem: 45, espigas: 0.14, espiga: hex('#e0cc8c') });
  else if (enc === 'granjas' && cam === 'cerca') f_briznas(R, t, 0, 319, 180, (x) => 6 + Math.abs(x - 160) * 0.05 + Math.sin(x * 0.07) * 3, f_pal('26381f 3e5a30 5a7c3c 80a04a b0c46a'), { sem: 46, espigas: 0.1, espiga: hex('#f0e8cc') });
  else if (enc === 'embarcadero' && cam === 'cerca' && o.sentados) f_banco(R, true);
}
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

// umbral del tramado ordenado 4 × 4
const B_BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const b_umbral = (x, y) => B_BAYER[((y & 3) << 2) | (x & 3)];

// mezcla de dos colores (a = 0 el primero, 1 el segundo)
function b_mezcla(c1, c2, a) {
  const r1 = c1 & 255, g1 = (c1 >>> 8) & 255, b1 = (c1 >>> 16) & 255;
  return (0xff000000 | (Math.round(b1 + (((c2 >>> 16) & 255) - b1) * a) << 16) | (Math.round(g1 + (((c2 >>> 8) & 255) - g1) * a) << 8) | Math.round(r1 + ((c2 & 255) - r1) * a)) >>> 0;
}

// las zonas tranquilas: la de Atom y la barra del año (con sus cifras)
const b_quieta = (x, y) => (x > 270 && y < 48) || (x > 16 && x < 176 && y < 22);

// cuánto se está dentro de una zona tranquila (0 fuera, 1 a 12 px del borde): para fundir poco a poco
const b_quietud = (x, y) => Math.max(x > 254 && y < 58 ? Math.min(1, (x - 254) / 22, (58 - y) / 14) : 0, x < 186 && y < 24 ? Math.min(1, (186 - x) / 12, (24 - y) / 9) : 0);

// cada luz: el cielo de arriba al horizonte, las nubes (sombra, cuerpo, luz), las vetas del cielo (luz, sombra), el sol,
// el mar (lejos → cerca en 0–3, cresta 4, seno 5, espuma 6, brillo 7) y el tinte que se le da a los objetos
const B_LUZ = {
  dia: { cielo: [[0, '#3a78ae'], [0.25, '#4e8cc0'], [0.5, '#6ca6d2'], [0.72, '#92c0de'], [0.88, '#b8d6e6'], [1, '#d8e6e8']],
    nubes: ['#94aac0', '#d4e0ea', '#ffffff'], veta: ['#c4dcec', '#74a2cc'], lluvia: '#8aa0b8', sol: [232, 38],
    mar: ['#7aa8c0', '#4a80a4', '#2e6288', '#20486c', '#94c0d8', '#16304c', '#e8f4f6', '#ffffff'], tinte: null },
  abre: { cielo: [[0, '#4a86b4'], [0.22, '#62a0c6'], [0.45, '#8cc0d6'], [0.66, '#bcdcd8'], [0.84, '#ecead0'], [1, '#fbe9b8']],
    nubes: ['#a8b8c0', '#ece6d8', '#fffdf0'], veta: ['#dcece4', '#84b4cc'], lluvia: '#8aa0b8', sol: [176, 56],
    mar: ['#a8ccc4', '#5a98a8', '#34708e', '#22506e', '#c0e4e0', '#18384e', '#f4faf0', '#fff6d0'], tinte: null },
  verano: { cielo: [[0, '#3f82bc'], [0.25, '#569acc'], [0.5, '#7cb4da'], [0.72, '#a4cee2'], [0.88, '#c8e0e4'], [1, '#e6ecdc']],
    nubes: ['#9ab0c2', '#dce6ec', '#ffffff'], veta: ['#d0e4ee', '#7cacd0'], lluvia: '#8aa0b8', sol: [222, 34],
    mar: ['#8cbacc', '#5c96b4', '#3c789a', '#2c5e80', '#b0d8e4', '#22486a', '#eef8f8', '#ffffff'], tinte: null },
  tarde: { cielo: [[0, '#34385e'], [0.2, '#4c4a74'], [0.4, '#765a80'], [0.6, '#a86e80'], [0.78, '#d6907a'], [0.9, '#f0b47c'], [1, '#fad894']],
    nubes: ['#4c4464', '#8e647c', '#e8a484'], veta: ['#e8a884', '#5c4a70'], lluvia: '#5a4a68', sol: [214, -13],
    mar: ['#b8868a', '#74668c', '#4a5078', '#30395e', '#dca092', '#20284a', '#f0dcd0', '#ffe8b0'], tinte: ['#c07a6a', 0.16] },
};

const b_pals = new Map();

// la paleta de una luz, ya en colores del lienzo
function b_pal(luz) {
  let p = b_pals.get(luz);
  if (!p) { const L = B_LUZ[luz]; p = { ...L, nubes: L.nubes.map(hex), veta: L.veta.map(hex), lluvia: hex(L.lluvia), mar: L.mar.map(hex), niebla: L.niebla ? hex(L.niebla) : 0 }; b_pals.set(luz, p); }
  return p;
}

const b_tns = new Map();

// tn(c): el color de un objeto con la luz (con caché)
function b_tinte(luz) {
  let f = b_tns.get(luz);
  if (!f) { const L = B_LUZ[luz], m = new Map(), tc = L.tinte ? hex(L.tinte[0]) : 0, a = L.tinte ? L.tinte[1] : 0;
    f = (c) => { if (!a) return c; let v = m.get(c); if (v === undefined) { v = b_mezcla(c, tc, a); m.set(c, v); } return v; }; b_tns.set(luz, f); }
  return f;
}

// las capas fijas: dibuja() pinta una vez en un búfer de R.nuevo() y se guarda; devuelve { b, …lo que devuelva dibuja }
const b_capas = new Map();

function b_capa(R, clave, dibuja) {
  let c = b_capas.get(clave);
  if (!c) { const b = R.nuevo(), prev = R.usar(b), info = dibuja(b) || {}; R.usar(prev); c = { b, ...info }; b_capas.set(clave, c); }
  return c;
}

// degradado tramado de arriba abajo entre y0 e y1: P = [[fracción, '#color'], …]
function b_degradado(R, y0, y1, P) {
  const B = R.buf, alto = y1 - y0, tr = 3, Pc = P.map(([f, c]) => [f, hex(c)]), lim = Pc.map(([f]) => y0 + Math.round(f * alto));
  for (let y = Math.max(0, y0); y < Math.min(180, y1); y++) {
    let i = 0; while (i + 1 < Pc.length && y >= lim[i + 1]) i++;
    let a = Pc[i][1], b = -1, p = 0;
    if (i + 1 < Pc.length && y >= lim[i + 1] - tr) { b = Pc[i + 1][1]; p = (y - lim[i + 1] + tr + 0.5) / (2 * tr); }
    else if (i > 0 && y < lim[i] + tr) { b = a; a = Pc[i - 1][1]; p = (y - lim[i] + tr + 0.5) / (2 * tr); }
    const f = y * 320; if (b < 0) B.fill(a, f, f + 320); else for (let x = 0; x < 320; x++) B[f + x] = b_umbral(x, y) < p ? b : a;
  }
}

// el cielo fijo de una luz hasta el horizonte hor (en un búfer): el degradado tramado, las vetas de estratos en capas
// (más juntas hacia el horizonte), el sol con su halo y la bruma clara del horizonte; las zonas tranquilas, lisas
function b_cieloFijo(R, luz, hor) {
  return b_capa(R, 'cielo:' + luz + ':' + hor, () => {
    const L = b_pal(luz), B = R.buf;
    b_degradado(R, 0, hor + 3, B_LUZ[luz].cielo);
    for (let y = 8; y < hor; y++) { const f = y * 320, cerca = y / hor;
      for (let x = 0; x < 320; x++) { if (b_quieta(x, y)) continue;
        const n = Math.sin(x * 0.011 + y * 0.29 + h(y >> 2, 0, 811) * 6) * 0.55 + h(x >> 4, y >> 1, 812) * 0.35 + Math.sin(x * 0.037 - y * 0.18) * 0.22;
        if (n > 0.8 - cerca * 0.12) B[f + x] = b_mezcla(B[f + x], L.veta[0], n > 0.9 - cerca * 0.12 && b_umbral(x, y) < 0.6 ? 0.6 : 0.3);
        else if (n < -0.52 && cerca > 0.35) B[f + x] = b_mezcla(B[f + x], L.veta[1], 0.3); } }
    if (L.sol) { const sx = L.sol[0], sy = L.sol[1] < 0 ? hor + L.sol[1] : L.sol[1], gl = hex(luz === 'tarde' ? '#ffd890' : '#fff4d0');
      for (let y = Math.max(0, sy - 40); y < Math.min(hor, sy + 40); y++) for (let x = Math.max(0, sx - 40); x < Math.min(320, sx + 40); x++) {
        const d = Math.hypot(x - sx, y - sy); if (d > 40 || b_quieta(x, y)) continue; const a = Math.floor((1 - d / 40) ** 1.7 * 6 + b_umbral(x, y) * 0.9) / 6;
        if (a > 0) B[y * 320 + x] = b_mezcla(B[y * 320 + x], gl, a * 0.8); }
      R.disco(sx, sy, 7, hex(luz === 'tarde' ? '#ffcc70' : '#ffe8a8')); R.disco(sx, sy, 5.5, hex('#fff6d8')); R.disco(sx - 1, sy - 1, 3, hex('#ffffff')); }
    for (let y = hor - 4; y <= hor + 2; y++) for (let x = 0; x < 320; x++) if (b_umbral(x, y) < 0.55 - Math.abs(y - hor + 1) * 0.12) B[y * 320 + x] = b_mezcla(B[y * 320 + x], hex('#ffffff'), 0.18);
  });
}

// un óvalo relleno (respeta R.recorte); c puede ser función (x, y)
function b_ovalo(R, cx, cy, rx, ry, c) {
  if (rx < 0.5 || ry < 0.5) return;
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) { const v = (y + 0.5 - cy) / ry; if (v * v > 1) continue; const w = rx * Math.sqrt(1 - v * v);
    for (let x = Math.round(cx - w); x < Math.round(cx + w); x++) R.pset(x, y, typeof c === 'function' ? c(x, y) : c); }
}

// una nube de tres tonos (sombra abajo, cuerpo, luz arriba a la izquierda) con la base plana; ap la aplasta; F: el
// cielo de detrás (en las zonas tranquilas la nube se funde con él)
function b_nube(R, cx, cy, w, ap, sem, c, F) {
  const tono = (col) => (x, y) => { const q = b_quietud(x, y); return q > 0 ? b_mezcla(col, F[y * 320 + x], 0.94 * q) : col; };
  const L = [[0, 0, 0.3], [-0.3, 0.06, 0.22], [0.3, 0.05, 0.24], [-0.12, -0.16, 0.24], [0.16, -0.12, 0.2], [0.46, 0.12, 0.14], [-0.46, 0.13, 0.13], [0.05, 0.14, 0.26]]
    .map(([dx, dy, f], i) => [dx + (h(i, sem, 821) - 0.5) * 0.12, dy, f * (0.85 + h(i, sem, 822) * 0.3)]);
  const t0 = tono(c[0]), t1 = tono(c[1]), t2 = tono(c[2]);
  for (const [dx, dy, f] of L) b_ovalo(R, cx + dx * w, cy + dy * w * ap + 2, f * w, f * w * ap, t0);
  for (const [dx, dy, f] of L) b_ovalo(R, cx + dx * w, cy + dy * w * ap, f * w * 0.92, f * w * 0.92 * ap, t1);
  for (const [dx, dy, f] of L) if (dy < 0.08) b_ovalo(R, cx + dx * w - f * w * 0.28, cy + dy * w * ap - f * w * 0.4 * ap, f * w * 0.5, f * w * 0.5 * ap, t2);
  for (const [dx, dy, f] of L) if (dy >= 0.1) b_ovalo(R, cx + dx * w + 1, cy + dy * w * ap + f * w * 0.45 * ap, f * w * 0.55, f * w * 0.4 * ap, t0);
}

// las nubes en tres capas a tres velocidades (junto al horizonte, pequeñas, lentas y veladas; en medio; arriba,
// grandes y deprisa), que corren con el viento hacia la derecha. off baja
// todo (el balanceo); F: el cielo fijo
function b_nubes(R, t, hor, luz, F, o = {}) {
  const L = b_pal(luz), off = o.off ?? 0, v = o.viento ?? 1, hz = F[Math.max(0, hor - 2) * 320 + 8];
  const lejos = L.nubes.map((c) => b_mezcla(c, hz, 0.45)), medio = L.nubes.map((c) => b_mezcla(c, hz, 0.18));
  R.recorte([0, 0, 319, hor - 1 + off]);
  for (let k = 0; k < 8; k++) { const w = 18 + h(k, 4, 831) * 18, x = ((h(k, 5, 831) * 460 + t * 0.9 * v) % 480) - 60, y = hor - 6 - h(k, 6, 831) * 9 + off; b_nube(R, x, y, w, 0.42, k + 21, lejos, F); }
  for (let k = 0; k < 5; k++) { const w = 34 + h(k, 7, 832) * 20, x = ((h(k, 8, 832) * 500 + t * 2.4 * v) % 540) - 100, y = hor * 0.5 + h(k, 9, 832) * hor * 0.2 + off; b_nube(R, x, y, w, 0.55, k + 31, medio, F); }
  for (let k = 0; k < 4; k++) { const w = 56 + h(k, 10, 833) * 30, x = ((h(k, 11, 833) * 560 + t * 4.6 * v) % 640) - 140, y = 26 + h(k, 12, 833) * hor * 0.14 + off; b_nube(R, x, y, w, 0.62, k + 41, L.nubes, F); }
  R.recorte(null);
}

// el mar que vive, como función de cada píxel: px(x, y) da el color del agua en (x, y) con el horizonte en hor (y
// relativa al mar sin balanceo). Es un mar en perspectiva: cada fila es una distancia, y la superficie, la suma de
// cuatro trenes de olas (dos de mar de fondo y dos de marejadilla, que se apagan a lo lejos); la cara de cada ola
// que mira al cielo se aclara y la que mira a la cámara se oscurece. Encima, borreguitos que nacen en las crestas, se
// abren y se deshacen (o.fuerza 0–1), vetas de espuma que arrastra el viento y, con sol, su reguero de brillos
function b_marPrep(t, hor, luz, o = {}) {
  const P = b_pal(luz).mar, fuerza = o.fuerza ?? 0.5, viento = o.viento ?? 1, sol = o.sol ?? null, vel = o.velocidad ?? 1, N = 180 - hor + 60, F = [];
  for (let dd = 0; dd < N; dd++) {
    const d = dd + 0.7, u = Math.min(1, dd / (180 - hor)), ci = Math.min(2.999, u * 3.4), i0 = Math.floor(ci), Z = 420 / d;
    F.push({ u, Z, sx: 2.1 / d, i0, i1: Math.min(3, i0 + 1), p: ci - i0, a3: Math.max(0, Math.min(1, 1.6 - Z / 70)), a4: Math.max(0, Math.min(1, 1.5 - Z / 30)), k: Math.max(0, Math.min(1, (dd - 1.5) / 14)), ancho: 3 + u * 36 });
  }
  const T1 = t * vel, wx = t * viento;
  return (x, y) => {
    const dd = y - hor; if (dd < 0) return P[0];
    const r = F[Math.min(N - 1, dd)], X = (x - 160) * r.sx, Z = r.Z;
    let c = b_umbral(x, y) < r.p ? P[r.i1] : P[r.i0];
    const p1 = 0.42 * X + 0.21 * Z - 1.0 * T1, p2 = -0.27 * X + 0.45 * Z - 1.25 * T1 + 1.3, p3 = 0.9 * X + 0.75 * Z - 1.9 * T1 + 2.1, p4 = 1.9 * X - 1.4 * Z - 2.6 * T1;
    const s1 = Math.sin(p1), s2 = Math.sin(p2), f = s1 + 0.7 * s2 + r.a3 * 0.45 * Math.sin(p3) + r.a4 * 0.25 * Math.sin(p4);
    const c1 = Math.cos(p1), c2 = Math.cos(p2), c3 = Math.cos(p3), c4 = Math.cos(p4);
    const gz = 0.21 * c1 + 0.315 * c2 + r.a3 * 0.34 * c3 - r.a4 * 0.35 * c4, gx = 0.42 * c1 - 0.19 * c2 + r.a3 * 0.4 * c3 + r.a4 * 0.47 * c4;
    const sh = (gz * 1.5 + gx * 0.5) * r.k;
    if (sh > 0.5) c = P[4]; else if (sh > 0.3 && b_umbral(x, y) < (sh - 0.3) * 4) c = P[4];
    else if (sh < -0.52) c = P[5]; else if (sh < -0.34 && b_umbral(x, y) < (-0.34 - sh) * 4) c = P[5];
    if (r.k < 1 && h(x >> 1, dd, Math.floor(t * 2 + x * 0.003)) > 0.93) c = P[4];
    // la piel del agua de cerca: rizos cortos de luz y de sombra que corren con el viento
    if (r.u > 0.2) { const cw = 4 + r.u * 9, xx = x + wx * (4 + r.u * 10) + (y * 13 % 7) * 2, cell = Math.floor(xx / cw), n = h(cell, y, 806 + Math.floor(t * 1.3 + h(cell, y, 807) * 5));
      if (n > 0.88 - r.u * 0.06) c = sh > -0.25 ? P[4] : P[r.i0]; else if (n < 0.06 + r.u * 0.04) c = P[5]; }
    // la cresta: espuma donde la ola está alta
    const alto = f - (1.85 - fuerza * 0.3);
    if (alto > 0 && r.k > 0.3) { const q = Math.min(1, 6 * r.sx), n = h(Math.floor((X + wx * 0.7) * 3 / q), Math.floor(Z * 4 / Math.max(1, q * 2)), 805); if (n < alto * 1.6) c = alto > 0.25 && n < alto * 0.6 ? P[7] : P[6]; else if (n < alto * 2.6) c = P[4]; }
    // los borreguitos: celdas de agua (en el mundo) con su vida: nacen blancos, se abren y se deshacen
    const XX = X + wx * 0.8, cx = Math.floor(XX / 3.2), cz = Math.floor(Z / 2.4), fase = t * 0.45 + h(cx, cz, 801) * 9, ci2 = Math.floor(fase), fr = fase - ci2;
    if (fr < 0.75 && h(cx, cz * 7 + ci2, 802) < fuerza * 0.32) { const rx = Math.min(1.5, 9 * r.sx), rz = Math.min(0.5, rx / 3 * (r.sx > 0.06 ? 1 : 1)), ex = (XX - (cx + 0.5) * 3.2) / rx, ez = (Z - (cz + 0.5) * 2.4) / rz, e = ex * ex + ez * ez, rad = 1 - fr / 0.75;
      if (e < rad * rad) c = e < rad * rad * 0.3 && fr < 0.3 ? P[7] : P[6]; else if (e < rad * 1.4 && r.k > 0.5) c = P[4]; }
    // las vetas de espuma que deja el viento (largas, a lo largo del viento)
    if (r.u > 0.1 && h(Math.floor((X - wx * 0.9) / 2.5), Math.floor(Z * 3), 803) > 0.985 - fuerza * 0.012 && (y & 1) === 0) c = b_umbral(x, y) < 0.55 ? P[6] : P[4];
    if (sol != null && Math.abs(x - sol) < r.ancho && (sh > 0.1 || f > 0.8) && h(x >> 1, y, Math.floor(t * 5 + x * 0.01)) > 0.78 - (1 - Math.abs(x - sol) / r.ancho) * 0.2) c = h(x, y, 804) > 0.5 ? P[7] : P[4];
    return c;
  };
}

// pinta el mar de px entre las filas y0 e y1 (off(x): cuánto baja el mar en esa columna, el balanceo)
function b_marPinta(R, px, y0, y1, off = null) {
  const B = R.buf;
  if (!off) { for (let y = Math.max(0, y0); y < Math.min(180, y1); y++) { const f = y * 320; for (let x = 0; x < 320; x++) B[f + x] = px(x, y); } return; }
  for (let x = 0; x < 320; x++) { const o = off(x); for (let y = Math.max(0, y0 + o); y < Math.min(180, y1); y++) B[y * 320 + x] = px(x, y - o); }
}

// las gaviotas: n aves que planean y aletean entre y0 e y1 (nunca en las zonas tranquilas); tn: la luz
function b_gaviotas(R, t, n, y0, y1, tn = (c) => c, sem = 0) {
  const bl = tn(hex('#f4f4f0')), gr = tn(hex('#9aa0a8')), ng = tn(hex('#2a2a30'));
  for (let k = 0; k < n; k++) {
    const dir = h(k, 1, 710 + sem) > 0.5 ? 1 : -1, sp = 6 + h(k, 2, 710 + sem) * 10, x = Math.round(((h(k, 3, 710 + sem) * 420 + dir * t * sp) % 420 + 420) % 420 - 50), y = Math.round(y0 + h(k, 4, 710 + sem) * (y1 - y0) + Math.sin(t * 0.7 + k * 2.1) * 4);
    if (b_quieta(x, y) || b_quieta(x + 5, y) || b_quieta(x - 5, y)) continue;
    const fl = Math.sin(t * (5 + k % 3) + k * 1.9), g = fl > 0.4 ? -1 : fl < -0.4 ? 1 : 0;
    R.pset(x, y, bl); R.pset(x + dir, y, bl); R.pset(x + 2 * dir, y, ng);
    for (let i = 1; i <= 4; i++) { const yy = y + (i > 2 ? g : 0) - (g === -1 ? i >> 1 : 0); const c = i > 3 ? ng : i > 2 ? gr : bl; R.pset(x - i, yy, c); R.pset(x + 1 + i, yy, c); }
  }
}

// la ola del primer término, que sube y baja delante de todo desde la fila y0: cresta clara que rompe a trozos, con un
// encaje de espuma en la cara y el cuerpo oscuro con vetas
function b_olaDelante(R, t, px, P, y0, band = 0.5) {
  const B = R.buf, yN = (x) => y0 + 5 * Math.sin(x * 0.018 - t * 0.9) + 3 * Math.sin(x * 0.047 + t * 1.4 + 1) + 1.5 * Math.sin(x * 0.11 - t * 2.1);
  for (let x = 0; x < 320; x++) { const yn = yN(x), sl = yN(x + 1) - yn, ys = Math.round(yn);
    for (let y = Math.max(0, ys); y < 180; y++) { const d = y - yn;
      const rompe = sl < -0.1 && h(x >> 2, Math.floor(t * 3), 873) > 0.45;
      let c = d < 1.2 ? (rompe ? P[6] : P[4]) : d < 3 ? (rompe && b_umbral(x, y) < 0.5 ? P[6] : b_umbral(x, y) < 0.5 ? P[4] : P[1]) : d < 9 ? (b_umbral(x, y) < 0.5 ? P[2] : P[3]) : px ? px(x, y) : P[3];
      const e = Math.sin(x * 0.31 + y * 0.9 + t * 1.1) * Math.sin(x * 0.13 - y * 0.55 - t * 0.7);
      if (d > 2 && e > 0.8 - band * 0.08) c = d < 6 && rompe ? P[6] : P[4]; else if (d > 4 && e < -0.75) c = P[5];
      if (d > 3 && d < 10 && h((x + Math.floor(t * 10)) >> 2, y, 871) > 0.975) c = P[4];
      B[y * 320 + x] = c; }
    if (sl < -0.12 && h(x >> 2, Math.floor(t * 3), 873) > 0.45 && h(x, Math.floor(t * 7), 872) > 0.5) { R.pset(x - 2, ys - 1, P[6]); if (h(x, 3, Math.floor(t * 7)) > 0.6) R.pset(x - 4, ys - 3, P[7]); } }
}

// copia con transparencia: los píxeles a 0 del búfer b no se copian; dx, dy lo desplazan; y0–y1 limitan las filas
function b_blit(R, b, dx = 0, dy = 0, y0 = 0, y1 = 180) {
  const B = R.buf; dx |= 0; dy |= 0;
  for (let y = Math.max(0, y0, dy); y < Math.min(180, y1, 180 + dy); y++) { const f = y * 320, g = (y - dy) * 320;
    for (let x = Math.max(0, dx); x < Math.min(320, 320 + dx); x++) { const c = b[g + x - dx]; if (c) B[f + x] = c; } }
}

// limita v a 0–1
const b_01 = (v) => Math.max(0, Math.min(1, v));

// suaviza un paso 0–1
const b_suave = (u) => { u = b_01(u); return u * u * (3 - 2 * u); };

// unas tablas horizontales con sus juntas, testas escalonadas, cabillas y vetas: x0–x1, y0–y1, alto de cada tabla (o
// función de la fila para la perspectiva), P = [luz, cuerpo, sombra, junta], sem
function b_tablas(R, x0, y0, x1, y1, alto, P, sem) {
  let y = y0, fila = 0;
  while (y <= y1) { const a = typeof alto === 'function' ? alto(y) : alto, yb = Math.min(y1, y + Math.max(1, Math.round(a)) - 1), off = Math.round(h(fila, 1, sem) * 60), largo = 46 + Math.round(h(fila, 2, sem) * 30);
    for (let yy = y; yy <= yb; yy++) for (let x = x0; x <= x1; x++) {
      const junta = yy === yb, testa = ((x - x0 + off) % largo) === 0, n = h(x >> 2, yy, sem + fila);
      let c = junta || testa ? P[3] : yy === y && a > 2 ? P[0] : n > 0.9 ? P[2] : n < 0.06 ? P[0] : P[1];
      if (!junta && !testa && Math.sin((x + off * 7) * 0.09 + yy * 1.7 + fila) > 0.93) c = P[2];
      if (((x - x0 + off) % largo) === 3 && yy === y + 1 && a > 2) c = P[3];
      R.pset(x, yy, c); }
    y = yb + 1; fila++; }
}

// una lista de colores '#rrggbb' ya en colores del lienzo
const b_cols = (...a) => a.map(hex);

// la paleta de un monte de granito visto a través del aire: v 0 (cerca) – 1 (muy lejos), aire: el color de la bruma
function b_palMonte(v, aire, negro = false) {
  const m = (c, k = 1) => b_mezcla(hex(c), hex(aire), v * k);
  return negro ? { luz: m('#5c5a62'), medio: m('#464450'), sombra: m('#33313e'), oscuro: m('#24222e'), nieve: m('#f2f8fc'), nieveS: m('#9cb4cc'), pastoL: m('#7c9858'), pasto: m('#5a7a48'), pastoS: m('#3c5640') }
    : { luz: m('#a09c98'), medio: m('#7e7c80'), sombra: m('#5c5c6a'), oscuro: m('#44465a'), nieve: m('#fbfdff'), nieveS: m('#a4bcd6'), pastoL: m('#8cae58'), pasto: m('#688e48'), pastoS: m('#46683e') };
}

// un monte: m = [x de la cumbre, y de la cumbre, ancho izq, ancho der, semilla], base: la fila del pie. La cresta baja en
// zigzag y parte la cara de luz (izquierda; o.luz 1: derecha) de la de sombra, con canales; nieve hasta o.nieve (fracción
// de la altura), hierba desde o.pasto; s: escala del dibujo (para que el relieve no baile al encogerse)
function b_monte(R, [px, py, wl, wr, sem], base, P, o = {}) {
  const H = base - py, nv = o.nieve ?? 0.45, pa = o.pasto ?? 0.25, lado = o.luz ?? -1, s = o.s ?? 1;
  for (let y = Math.max(0, Math.round(py)); y <= base; y++) {
    const d = y - py, u = d / H, e = d / s, yy = Math.round(e);
    const izq = px - wl * Math.pow(u, 0.88) - (h(yy >> 1, 1, sem) - 0.4) * 5 * s * Math.min(1, u * 5), der = px + wr * Math.pow(u, 0.92) + (h(yy >> 1, 2, sem) - 0.4) * 5 * s * Math.min(1, u * 5);
    const cr = px + (Math.sin(e * 0.19 + sem) * 0.13 * e + (h(yy >> 2, 3, sem) - 0.5) * 6 * Math.min(1, u * 4)) * s + (wr - wl) * u * 0.18;
    for (let x = Math.round(izq); x <= der; x++) {
      const q = (x - cr) / s, enLuz = lado < 0 ? q < 0 : q > 0, xs = Math.round((x - px) / s);
      const g = Math.sin(Math.abs(q) * 0.5 - e * 0.36 + sem * 1.7 + h(xs >> 2, yy >> 2, sem) * 2.2), n = h(xs, yy, sem + 5);
      let c = enLuz ? (g > 0.5 ? P.medio : n > 0.9 ? P.medio : P.luz) : (g > 0.35 ? P.oscuro : n > 0.92 ? P.oscuro : P.sombra);
      const ln = H * nv + Math.sin(xs * 0.33 + sem) * 4 * s + g * 7 * s + (n - 0.5) * 3, lp = H * (1 - pa) + Math.sin(xs * 0.21 + sem * 2) * 4 * s - g * 5 * s;
      if (d < ln && !(g > 0.72 && d > H * 0.1)) c = enLuz ? (g > 0.55 && b_umbral(x, y) < 0.5 ? P.nieveS : P.nieve) : (g > 0.6 && b_umbral(x, y) < 0.5 ? P.sombra : P.nieveS);
      else if (d > lp + n * 5) c = enLuz ? (g > 0.4 ? P.pasto : n > 0.86 ? P.pasto : P.pastoL) : (g > 0.3 ? P.pastoS : n > 0.86 ? P.pastoS : P.pasto);
      R.pset(x, y, c);
    }
  }
}

// un témpano: x el centro, y la línea del agua, w × al; caras de luz a la izquierda y de sombra a la derecha, vetas azules,
// el pie lamido por el agua (con su espuma) y el reflejo partido por las ondas; aire: cuánto lo vela la distancia
const B_HIELO = b_cols('#f8fdff', '#d4ecf6', '#a4d0e4', '#74acc8', '#4c84a8', '#2e5e84');

function b_tempano(R, x, y, w, al, sem, t, o = {}) {
  const v = o.aire ?? 0, cV = hex(o.colAire ?? '#c8dce4'), H = B_HIELO.map((c) => (v ? b_mezcla(c, cV, v) : c)), bob = Math.round(Math.sin(t * 0.8 + sem) * (o.bob ?? 0.6)); y += bob;
  const top = (i) => { const u = i / w; if (u < -0.5 || u > 0.5) return 0; const p = h(sem, 1, 40) * 0.4 - 0.2, a = Math.max(0, 1 - Math.abs(u - p) * 2.3), b = 0.62 * Math.max(0, 1 - Math.abs(u + p * 1.3 - 0.22) * 4), c = 0.5 * Math.max(0, 1 - Math.abs(u + 0.3) * 4.4); return Math.max(a, b, c, 0.14 * Math.min(1, (0.5 - Math.abs(u)) * 10)) * al + (h(Math.floor((i + 200) / 2), sem, 41) - 0.5) * al * 0.12; };
  for (let i = Math.round(-w / 2); i <= w / 2; i++) { const a = Math.round(top(i)); if (a < 1) continue; const sl = top(i + 1) - top(i - 1);
    for (let j = 0; j <= a; j++) { const g = Math.sin(i * 0.5 + j * 0.35 + sem * 2), n = h((i + 99) >> 1, j >> 1, sem + 44);
      let c = sl > 0.25 ? (g > 0.75 ? H[1] : H[0]) : sl < -0.25 ? (g > 0.5 ? H[3] : H[2]) : (n > 0.7 ? H[2] : H[1]);
      if (Math.abs(((i * 0.6 + j + sem * 5) % 13 + 13) % 13) < 0.9 && j > 1 && j < a - 1) c = H[3];
      if (j < 2) c = j === 0 ? H[4] : H[3]; if (j === a) c = H[0];
      R.pset(x + i, y - j, c); }
    if (o.reflejo !== false) for (let j = 1; j < a * 0.6; j++) { const dx = Math.round(Math.sin(j * 1.3 + t * 2.2 + sem) * 1.4); if ((j + Math.floor(t * 2)) % 4 !== 0 && b_umbral(x + i, y + j) < 0.72 - j / a * 0.6) R.pset(x + i + dx, y + j, H[j % 3 ? 2 : 3]); }
  }
  for (let i = Math.round(-w / 2) - 1; i <= w / 2 + 1; i++) if (h(i, Math.floor(t * 3), sem + 46) > 0.35) R.pset(x + i, y + 1, H[0]);
}

// una roca de granito con facetas, musgo de liquen y su sombra: cx el centro, y el suelo, w × al
const B_GRAN = b_cols('#c4c2c0', '#a4a2a4', '#828288', '#62626e', '#464656', '#2e2e3c');

function b_roca(R, cx, y, w, al, sem, o = {}) {
  const liq = b_cols('#c8a84e', '#a08838', '#8c9a5a'), r = (i) => { const u = i / (w / 2); return u <= -1 || u >= 1 ? 0 : al * Math.pow(Math.max(0, 1 - Math.abs(u + 0.12 * Math.sin(sem)) ** 2.4), 0.6) * (0.86 + 0.2 * h(Math.floor((i + 100) / 5), sem, 50)); };
  if (o.sombra !== false) for (let i = -w / 2 - 1; i < w / 2 + 4; i++) for (let j = 0; j < 2 + al * 0.06; j++) if (b_umbral(cx + i, y + j) < 0.75) R.pset(cx + i + j, y + 1 + j, hex(o.sombraCol ?? '#33502e'));
  for (let i = Math.round(-w / 2); i <= w / 2; i++) { const a = Math.round(r(i)); if (a < 1) continue; const sl = (r(i + 2) - r(i - 2)) / 4;
    for (let j = 0; j < a; j++) { const u = i / (w / 2), v = j / a, k = Math.floor((i + j * 0.6 + 100) / 7), l = Math.floor((j - i * 0.25 + 100) / 6), f = h(k, l, sem + 51), n = h(i + 60, j, sem + 52);
      let q = 1.5 + u * 1.5 - v * 1.5 - sl * 1.1 + (f - 0.5) * 1.5 + (b_umbral(cx + i, y - j) - 0.5) * 0.9; if (n > 0.93) q += 1; else if (n < 0.05) q -= 1;
      if (Math.abs(((i + j * 0.6 + 100) / 7) % 1) < 0.14 && f > 0.55) q += 1.4;
      let c = B_GRAN[Math.max(0, Math.min(5, Math.round(q + 0.3)))];
      const m = h((i + 80) >> 2, j >> 1, sem + 53); if (m > 0.86 && v > 0.25) c = n > 0.5 ? liq[0] : m > 0.95 ? liq[2] : liq[1];
      if (j < 2) c = b_mezcla(c, B_GRAN[5], 0.4); R.pset(cx + i, y - j, c); } }
}

// la hierba del suelo: textura de prado con manchas de luz y de sombra, briznas, matas, tierra y florecillas; y0(x) es la
// orilla de arriba; P = [luz, clara, cuerpo, sombra, honda]; o.flores 0–1, o.hasta: la fila donde acaba
function b_prado(R, y0, P, sem, o = {}) {
  const y1 = o.hasta ?? 179, fl = o.flores ?? 0.5, F = b_cols('#f6f0e0', '#f2d048', '#b88ae0', '#f4a0b8'), x0 = o.x0 ?? 0, x1 = o.x1 ?? 319;
  for (let x = x0; x <= x1; x++) { const a = Math.round(y0(x));
    for (let y = Math.max(0, a); y <= y1; y++) { const d = y - a, pr = 0.35 + d / 70;
      const m = Math.sin(x * 0.031 + y * 0.12 + sem) + Math.sin(x * 0.083 - y * 0.21 + sem * 2) * 0.6 + (h(x >> 3, y >> 2, sem) - 0.5) * 1.1 + (b_umbral(x, y) - 0.5) * 0.8;
      let c = m > 1.05 ? P[1] : m > -0.35 ? P[2] : m > -1.35 ? P[3] : P[4];
      const n = h(x, y, sem + 1); if (n > 0.94) c = P[1]; else if (n < 0.06) c = P[4]; if (d < 1) c = P[0]; else if (d < 3 && b_umbral(x, y) < 0.5) c = P[1];
      R.pset(x, y, c); } }
  // las matas de briznas, más grandes cuanto más cerca, y las flores
  for (let k = 0; k < (o.matas ?? 520); k++) { const v = Math.sqrt(h(k, 1, sem + 2)), x = Math.round(x0 + h(k, 2, sem + 2) * (x1 - x0)), a = y0(x), y = Math.round(a + 3 + v * (y1 - a - 3)), g = 1 + Math.round((y - a) / 26);
    for (let b = -1; b <= 1; b++) for (let j = 0; j <= g + (b ? 0 : 1); j++) R.pset(x + b * (1 + (j > 1 ? 1 : 0)), y - j, j > g - 1 ? P[0] : j > 0 ? P[1] : P[3]); R.pset(x, y + 1, P[4]); R.pset(x + 1, y + 1, P[4]); }
  for (let k = 0; k < 150 * fl; k++) { const v = h(k, 3, sem + 3), grupo = Math.floor(k / 6), x = Math.round(x0 + h(grupo, 4, sem + 3) * (x1 - x0) + (h(k, 5, sem + 3) - 0.5) * 26), a = y0(x), y = Math.round(a + 5 + h(grupo, 6, sem + 3) * (y1 - a - 9) + (v - 0.5) * 9), c = F[grupo % 4]; if (y < a + 3 || y > y1 || x < x0 || x > x1) continue;
    R.pset(x, y, c); if (y > a + 18) { R.pset(x + 1, y, c); R.pset(x, y - 1, c); R.pset(x + 1, y - 1, b_mezcla(c, hex('#ffffff'), 0.4)); R.pset(x, y + 1, P[4]); } }
}

const B_VERDE = b_cols('#c4dc78', '#9cc460', '#78a64c', '#567f40', '#3c6036');

// las briznas altas que se mecen con el viento (se pintan en cada fotograma): lista de [x, y, alto, clase]; la racha es una
// onda que cruza el prado. clase 0 hierba, 1 espiga, 2 flor
function b_briznas(R, t, L, P = B_VERDE, viento = 1) {
  const F = b_cols('#f6f0e0', '#f2d048', '#b88ae0', '#f4a0b8');
  for (const [x, y, al, cl, k] of L) { const r = Math.sin(x * 0.045 - t * 1.9 + y * 0.03), m = (r * 0.7 + 0.5 + Math.sin(t * 3.1 + x) * 0.16) * viento, luz = r > 0.55;
    for (let b = 0; b < 3; b++) { const a = al - (b === 1 ? 0 : 2 + (k + b) % 3), ab = (b - 1) * 1.4; for (let j = 0; j <= a; j++) { const u = j / al, dx = Math.round((ab + m * al * 0.42 * u) * u * 1.4); R.pset(x + dx + (b - 1), y - j, u > 0.75 ? (luz ? P[0] : P[1]) : u > 0.35 ? (luz ? P[1] : P[2]) : P[3]); }
      if (b === 1 && cl) { const u = a / al, dx = Math.round(m * al * 0.42 * u * 1.4 * u); if (cl === 1) for (let j = 0; j < 3; j++) R.pset(x + dx + (j > 1 ? 1 : 0), y - a - j, hex(j ? '#e0cc84' : '#b89a4a')); else { const c = F[k % 4]; R.pset(x + dx, y - a - 1, c); R.pset(x + dx - 1, y - a, c); R.pset(x + dx + 1, y - a, c); R.pset(x + dx, y - a, hex('#d89a2a')); } } } }
}

// siembra n briznas entre x0–x1 e y0–y1 (de lejos a cerca, para que las de delante tapen a las de detrás)
function b_siembra(n, x0, x1, y0, y1, al, sem) { return Array.from({ length: n }, (_, k) => [Math.round(x0 + h(k, 1, sem) * (x1 - x0)), Math.round(y0 + h(k, 2, sem) * (y1 - y0)), Math.round(al * (0.7 + h(k, 3, sem) * 0.6)), h(k, 4, sem) > 0.86 ? 2 : h(k, 4, sem) > 0.72 ? 1 : 0, k]).sort((a, b) => a[1] - b[1]); }

// una mata baja de sauce o de abedul enano (sin tronco alto): hojitas de tres verdes que tiemblan, ramitas y su sombra
function b_sauce(R, cx, y, w, al, t, sem) {
  const V = b_cols('#a8bc68', '#7e9c4e', '#587a42', '#3a5836'), ra = hex('#5c4434');
  for (let i = -w / 2; i < w / 2 + 3; i++) if (b_umbral(cx + i, y) < 0.8) R.pset(cx + i, y + 1, hex('#33502e'));
  for (let k = 0; k < 7; k++) R.linea(cx + (k - 3) * w * 0.06, y, cx + (k - 3) * w * 0.15, y - al * 0.6, ra);
  for (let k = 0; k < w * al * 0.32; k++) { const a = h(k, 1, sem) * Math.PI, r = Math.sqrt(h(k, 2, sem)), dx = Math.cos(a) * r * w / 2, dy = Math.sin(a) * r * al * (0.8 + 0.25 * Math.sin(dx * 0.7 + sem)), m = Math.sin(t * 2.4 + dx * 0.3 + sem) > 0.35 && dy > al * 0.3 ? 1 : 0, l = -dx / w + dy / al + (h(k, 3, sem) - 0.5) * 0.7;
    const c = l > 0.75 ? V[0] : l > 0.35 ? V[1] : l > 0 ? V[2] : V[3], x = Math.round(cx + dx + m), yy = Math.round(y - 1 - dy); R.pset(x, yy, c); R.pset(x + 1, yy, c); if (k % 3 === 0) R.pset(x, yy - 1, l > 0.35 ? V[0] : V[2]); }
}

// gente pequeña de fondo (12 px): cabeza, capucha o melena, túnica con cinto y piernas que andan. o.k elige la ropa; o.dir;
// o.anda; o.hace: 'horca' (remueve el heno), 'cubos', 'saco', 'red', 'saluda'; tn: la luz del plano
function b_persona(R, x, y, t, o = {}) {
  const k = o.k ?? 0, d = o.dir ?? 1, tn = o.tn ?? ((c) => c), g = (c) => tn(hex(c)), T_ = ['#8a4a3a', '#4a6a7a', '#7a6a3a', '#5a4a6a', '#a07a4a', '#3e5a4a'][k % 6], P_ = ['#5a4a3e', '#3e3a44', '#6a563e'][k % 3], ca = ['#c8803a', '#e0c070', '#5a3a26', '#a8a098'][k % 4];
  const f = o.anda ? Math.floor(t * 5 + k) % 2 : 0; x = Math.round(x); y = Math.round(y);
  const px = (i, j, c) => R.pset(x + i * d, y - j, c), piel = g('#f0c09a'), osc = g('#2a2430'), tu = g(T_), tuS = tn(b_mezcla(hex(T_), hex('#1e1a2a'), 0.35)), falda = o.falda ?? k % 2 === 1;
  if (falda) { for (let j = 0; j < 4; j++) for (let i = -2; i <= 2; i++) px(i, j, i === 2 || j === 0 ? tuS : tu); } else { px(-1, 0, osc); px(1, 0, osc); px(f ? -2 : -1, 0, osc); px(-1, 1, g(P_)); px(1, 1, g(P_)); px(0, 2, tuS); for (let i = -2; i <= 1; i++) px(i, 3, tu); px(1, 2, tu); px(-1, 2, tu); }
  for (let j = 4; j < 7; j++) for (let i = -2; i <= 1; i++) px(i, j, i === -2 ? tuS : tu); for (let i = -2; i <= 1; i++) px(i, 4, g('#4a3424'));
  const cap = k % 3 === 0; for (let j = 7; j < 11; j++) for (let i = -2; i <= 2; i++) if (!(j === 10 && Math.abs(i) === 2)) px(i, j, i < 0 || j > 9 ? (cap ? tuS : g(ca)) : piel); px(1, 8, osc);
  if (!falda && !cap && k % 2 === 0) { px(1, 7, g(ca)); px(2, 7, g(ca)); }
  const a = Math.sin(t * 3 + k);
  if (o.hace === 'horca') { const b = Math.round(a * 2); R.linea(x - 1 * d, y - 4, x + 7 * d, y - 6 - b, g('#8a6440')); for (const j of [-1, 0, 1]) px(8, 6 + b + j, g('#8a6440')); px(2, 5, piel); if (a > 0) for (let i = 0; i < 5; i++) px(7 + (i % 3), 7 + b + (i >> 1), g('#d8b458')); }
  else if (o.hace === 'cubos') { R.linea(x - 5, y - 7, x + 5, y - 7, g('#6a4a30')); for (const s of [-5, 5]) { R.pset(x + s, y - 6, g('#b8a888')); R.rect(x + s - 1, y - 4, x + s + 1, y - 2, g('#8a6440')); R.pset(x + s, y - 5, g('#b8a888')); R.pset(x + s, y - 4, g('#a8d0e0')); } }
  else if (o.hace === 'saco') { for (let j = 7; j < 11; j++) for (let i = -5; i <= -2; i++) px(i, j, g(j === 10 || i === -5 ? '#b8a078' : '#d8c49a')); }
  else if (o.hace === 'saluda') { px(2, 6, tu); px(3, 7 + (a > 0 ? 1 : 0), tu); px(3 + (a > 0 ? 1 : 0), 9, piel); }
  else if (o.hace === 'red') { px(2, 5, tu); px(3, 5, piel); for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) if ((i + j) % 2) px(4 + i, j + Math.round(a * 0.5 + 0.5), g('#b8a888')); }
  else { px(2, 5, tu); px(2, 4, piel); }
}

// una columna de humo que sube, se ensancha y se tumba con el viento
function b_humo(R, x, y, t, n = 9, alto = 34, viento = 0.5, C2 = null) {
  const c = C2 ?? b_cols('#e6e2dc', '#c4c2c4', '#a0a0aa');
  for (let k = 0; k < n; k++) { const u = ((t * 0.16 + k / n) % 1), yy = y - u * alto, xx = x + Math.sin(u * 5 + t * 0.7 + k) * (1 + u * 3) + viento * u * u * alto, r = 0.8 + u * 3.6; for (let j = -Math.ceil(r); j <= r; j++) for (let i = -Math.ceil(r); i <= r; i++) if (i * i + j * j <= r * r && b_umbral(Math.round(xx + i), Math.round(yy + j)) < 1.25 - u * 1.05) R.pset(Math.round(xx + i), Math.round(yy + j), i + j < -r * 0.4 ? c[0] : i + j < r * 0.5 ? c[1] : c[2]); }
}

// madera del casco: [canto de luz, luz, cuerpo, sombra, junta, hondo]
const B_CASCO = b_cols('#c89a62', '#a87a4a', '#875c36', '#684428', '#4a2e1e', '#33201a');

// un casco de tingladillo de costado. G = { x0, x1 (las puntas), cx, borda(x), quilla(x), n (tracas), paso (cuadernas) }: cada traca monta
// sobre la de abajo con su canto claro, su sombra y su fila de clavos de hierro; tn: la luz
function b_casco(R, G, o = {}) {
  const P = B_CASCO.map(o.tn ?? ((c) => c)), n = G.n ?? 7, hi = (o.tn ?? ((c) => c))(hex('#2a2a34')), hiL = (o.tn ?? ((c) => c))(hex('#9a98a0'));
  for (let x = Math.round(G.x0); x <= G.x1; x++) { const a = G.borda(x), b = G.quilla(x); if (b <= a) continue; const u = (x - G.cx) / (G.x1 - G.x0) * 2, luz = 0.5 - u * 0.9;
    for (let y = Math.round(a); y <= Math.round(b); y++) { const v = (y - a) / (b - a + 0.01) * n, k = Math.floor(v), f = v - k, gr = (b - a) / n, pos = f * gr;
      const w = h(Math.floor((x + k * 37) / 11), y, 61), testa = (x + k * 53) % 89 === 0;
      let q = 1.7 + k * 0.28 + (b_umbral(x, y) - 0.5) * 0.4 - luz * 0.8; if (w > 0.92) q += 0.8; else if (w < 0.06) q -= 0.7;
      let c = P[Math.max(1, Math.min(4, Math.round(q)))];
      if (pos < 1) c = k === 0 ? P[0] : P[Math.max(0, Math.min(3, Math.round(q - 1.3)))]; else if (pos >= gr - 1) c = P[Math.min(5, 4 + (k > n - 3 ? 1 : 0))];
      if (testa && pos >= 1) c = P[Math.min(4, Math.round(q) + 1)]; if (gr > 2.4 && pos >= 1 && pos < 2 && (x + k * 3) % 9 === 0) c = (x + k) % 2 ? hi : hiL;
      R.pset(x, y, c); } }
}

// la lona de la vela: cuatro tonos de crudo y cuatro de rojo (sombra → luz)
const B_LONA = [b_cols('#a89878', '#c8b894', '#e4d8b8', '#f8f0d8'), b_cols('#6a2a26', '#8c3a2e', '#b04a36', '#cc6a4a')];

// UNA VELA CUADRADA hinchada: cuelga de la verga en (xc, y0), baja hasta y1, medio ancho w arriba y w1 abajo; franjas rojas
// y crudas (o.franjas; 0, sin rayas), costuras, rizos, relingas y la barriga que respira con el viento; o.off(x): balanceo
function b_vela(R, xc, y0, y1, w, w1, t, o = {}) {
  const N = o.franjas ?? 9, tn = o.tn ?? ((c) => c), L = B_LONA.map((a) => a.map(tn)), rel = tn(hex('#5c4028')), off = o.off ?? (() => 0), vi = o.viento ?? 1;
  const lado = (v) => w + (w1 - w) * v + Math.sin(v * Math.PI) * (3 + Math.sin(t * 1.3) * vi) , pie = (u) => y1 - 5 * (1 - u * u) + Math.sin(u * 5 - t * 3.4) * 1.1 * vi;
  for (let x = Math.floor(xc - w - 9); x <= xc + w + 9; x++) { const oy = off(x);
    for (let y = y0; y <= y1 + 3; y++) { const v = (y - y0) / (y1 - y0), cu = Math.sin(v * Math.PI) * 3 * vi, u = (x - xc - cu) / lado(Math.min(1, v)); if (u < -1 || u > 1 || y > pie(u)) continue;
      const fr = Math.floor((u + 1) / 2 * N), roja = N > 0 && fr % 2 === 0 ? 1 : 0, fc = (u + 1) / 2 * N - fr;
      let q = 1.9 - u * 1.1 + Math.sin(v * 3.1 - 0.4) * 0.9 - v * 0.6 + Math.sin(u * 7 + v * 2.2 - t * 2.1) * 0.45 * vi + (b_umbral(x, y) - 0.5) * 0.9;
      if (N > 0 && fc < 0.12) q -= 0.8; if (h(x, y, 71) > 0.965) q -= 0.8;
      let c = L[roja][Math.max(0, Math.min(3, Math.round(q)))];
      if (Math.abs(u) > 1 - 1.4 / w || y > pie(u) - 1.1) c = rel;
      const rz = Math.round(y0 + (y1 - y0) * 0.72 + u * u * 2); if (y === rz) c = b_mezcla(c, rel, 0.4); if (y > rz && y < rz + 4 && Math.round(x - xc) % 7 === 0) c = rel;
      R.pset(x, y + oy, c); } }
}

// un cabo entre dos puntos, de dos tonos, con su comba
function b_cabo(R, x0, y0, x1, y1, comba = 0, c1 = hex('#c0a074'), c2 = hex('#7a5a3a')) {
  const n = Math.max(2, Math.round(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); for (let i = 0; i <= n; i++) { const u = i / n; R.pset(Math.round(x0 + (x1 - x0) * u), Math.round(y0 + (y1 - y0) * u + Math.sin(u * Math.PI) * comba), i % 3 ? c1 : c2); }
}

// un barril (o cuba) de duelas con aros, y un fardo de lona atado con cabos
function b_barril(R, x, y, w = 11, al = 13, tn = (c) => c) {
  const P = B_CASCO.map(tn), a = tn(hex('#4a4a54')), aL = tn(hex('#8e8e98'));
  for (let j = 0; j < al; j++) { const v = j / (al - 1), m = w / 2 - 1 + Math.sin(v * Math.PI) * 1.2; for (let i = Math.round(-m); i <= m; i++) { const u = i / m; let c = u < -0.55 ? P[1] : u < -0.1 ? P[0] : u < 0.45 ? P[2] : u < 0.8 ? P[3] : P[4]; if ((i + 20) % 3 === 0 && u > -0.8) c = P[3]; if (j === 2 || j === al - 3) c = u < -0.2 && u > -0.6 ? aL : a; if (j === al - 1) c = P[1]; if (j === 0) c = P[4]; R.pset(x + i, y - j, c); } }
}

function b_fardo(R, x, y, w, al, sem, tn = (c) => c) {
  const P = [b_cols('#6e5a42', '#927a58', '#b69c72', '#d4bc90'), b_cols('#4a4a5a', '#626678', '#80869a', '#a2a8b8'), b_cols('#6a4030', '#8a5a40', '#a87454', '#c49470')][sem % 3].map(tn), cu = tn(hex('#3e2c20'));
  for (let i = Math.round(-w / 2); i <= w / 2; i++) { const u = i / (w / 2), a = al * Math.pow(1 - Math.abs(u) ** 3, 0.5) * (0.92 + 0.08 * Math.sin(i * 0.9 + sem)); for (let j = 0; j < a; j++) { const v = j / al, q = 1.4 + v * 1.6 - u * 0.9 + Math.sin(i * 0.8 + j * 0.5 + sem) * 0.5 + (b_umbral(x + i, y - j) - 0.5) * 0.7; R.pset(x + i, y - j, Math.abs(((i + w) % Math.max(6, Math.round(w / 2.6))) - 2) < 0.6 || Math.abs(j - al * 0.45 - u * u * 2) < 0.6 ? cu : P[Math.max(0, Math.min(3, Math.round(q)))]); } }
}

// CABO · general: la geometría del barco de Erik, de costado, con la proa a la derecha. u: −1 la popa, 1 la proa
const B_NAO = { x0: 62, x1: 240, cx: 150, agua: 135, mastil: 152,
  borda: (x) => { const u = (x - 150) / 88; return 112 - 5 * u * u - 18 * Math.pow(Math.abs(u), 9); },
  quilla: (x) => { const u = Math.abs((x - 150) / 88); return u < 0.7 ? 136 : 136 - 46 * Math.pow((u - 0.7) / 0.33, 1.9); }, n: 7 };

// cuánto baja el barco en la columna x: sube y baja con la mar y cabecea
const b_naoMece = (t) => (x) => Math.round(Math.sin(t * 1.25) * 1.9 + Math.sin(t * 1.25 + 1.1) * 1.7 * (x - 150) / 88);

// copia un búfer con cada columna movida off(x) filas (el balanceo)
function b_blitMece(R, b, off, y0 = 0, y1 = 180) {
  const B = R.buf; for (let x = 0; x < 320; x++) { const o = off(x); for (let y = Math.max(0, y0 + o); y < Math.min(180, y1 + o); y++) { const c = b[(y - o) * 320 + x]; if (c) B[y * 320 + x] = c; } }
}

// la roda y el codaste: un madero curvo que sube desde la quilla y acaba en una punta lisa (sin cabeza de dragón)
function b_roda(R, pts, g, tn = (c) => c) {
  const P = B_CASCO.map(tn); for (let k = 0; k + 1 < pts.length; k++) { const [xa, ya] = pts[k], [xb, yb] = pts[k + 1], n = Math.ceil(Math.hypot(xb - xa, yb - ya)) * 2; for (let i = 0; i <= n; i++) { const u = i / n, x = xa + (xb - xa) * u, y = ya + (yb - ya) * u, w = g * (1 - (k + u) / pts.length * 0.4); for (let j = 0; j < w; j++) R.pset(Math.round(x - w / 2 + j), Math.round(y), j < 1 ? P[0] : j < w * 0.5 ? P[1] : j < w - 1 ? P[3] : P[5]); } }
}

// lo de dentro del barco (detrás de la gente): la banda de enfrente con sus cuadernas, las tablas de cubierta, la bancada, la
// carga (barriles, fardos, un arcón, una jaula) y el pie del mástil
function b_naoFondo(R) {
  return b_capa(R, 'naoFondo', () => { const P = B_CASCO, G = B_NAO, { pset, rect } = R;
    for (let x = 70; x <= 232; x++) { const a = Math.round(G.borda(x) - 6 + 0.0004 * (x - 150) ** 2), b = 120; for (let y = a; y <= b; y++) { const d = y - a, n = h(x >> 2, y, 62); let c = d < 1 ? P[1] : d < 2 ? P[3] : d % 4 === 1 ? P[5] : n > 0.85 ? P[3] : P[4]; if ((x - 70) % 15 < 2 && d > 1) c = (x - 70) % 15 ? P[3] : P[2]; if (y > 116) c = y === 117 ? P[1] : P[2]; pset(x, y, c); } }
    // las medias cubiertas de popa y de proa, más altas
    for (const [xa, xb] of [[74, 112], [208, 230]]) for (let x = xa; x <= xb; x++) for (let y = 113; y <= 118; y++) pset(x, y, y === 113 ? P[0] : y === 114 ? P[1] : (x % 9 === 0 ? P[4] : P[3]));
    // la carga, a proa y junto al mástil
    b_fardo(R, 219, 113, 17, 13, 0); b_barril(R, 205, 118, 11, 14); b_fardo(R, 196, 118, 13, 9, 2);
    rect(134, 110, 147, 118, P[3]); rect(134, 109, 147, 110, P[1]); rect(134, 109, 147, 109, P[0]); rect(140, 111, 141, 113, hex('#9a98a0')); for (const x of [136, 145]) rect(x, 110, x, 118, hex('#3a3a44'));
    for (let y = 104; y < 118; y++) for (let x = 146; x < 159; x++) if (Math.abs(x - 152) < 3 + (y - 104) * 0.3) pset(x, y, x < 151 ? P[1] : x < 154 ? P[2] : P[4]);
  });
}

// el costado de fuera (delante de la gente): las tracas, la roda y el codaste, las regalas y la pala del timón en su aleta
function b_naoCostado(R) {
  return b_capa(R, 'naoCostado', () => { const P = B_CASCO, G = B_NAO, { pset, rect } = R;
    b_casco(R, { ...G, x0: 62, x1: 238 });
    // la roda y el codaste siguen el canto del casco y suben por encima de la borda
    const canto = (y) => 88 * (0.7 + 0.33 * Math.pow((136 - y) / 46, 1 / 1.9)), ys = [134, 128, 121, 113, 104, 95]; for (const s of [-1, 1]) b_roda(R, [...ys.map((y) => [150 + s * (canto(y) + 0.5), y]), [150 + s * 91.5, 84], [150 + s * 90.5, 76], [150 + s * 87, 69]], 7);
    for (let x = 62; x <= 239; x++) { const y = Math.round(G.borda(x)); pset(x, y - 1, P[0]); pset(x, y, P[1]); pset(x, y + 1, P[4]); }
    for (let x = 84; x < 226; x += 15) { const y = Math.round(G.borda(x)); rect(x, y - 2, x + 1, y - 1, P[1]); pset(x, y - 2, P[0]); }
    // la obra viva, más oscura, con las algas de la flotación
    for (let x = 64; x < 238; x++) for (let y = 129; y <= 137; y++) { const b = G.quilla(x); if (y > b) continue; if (b_umbral(x, y) < (y - 128) / 9) pset(x, y, y > 133 && h(x, y, 63) > 0.6 ? hex('#3e4e38') : P[5]); }
    // el timón de aleta (a estribor, junto a la popa): la pala larga, su estrobo y la caña que entra a bordo
    for (let y = 88; y < 146; y++) { const w = y < 118 ? 2 : 2 + (y - 118) * 0.16, x = 84 - (y - 88) * 0.1; for (let i = 0; i < w; i++) pset(x + i, y, i < 1 ? P[0] : i < w - 1 ? P[1] : P[4]); }
    rect(80, 106, 88, 108, hex('#6a4a34')); rect(80, 106, 88, 106, hex('#a8845c')); rect(82, 88, 88, 90, P[1]); rect(82, 88, 88, 88, P[0]);
  });
}

// ISLANDIA que se queda atrás: montes negros con nieve, el volcán con su penacho, el glaciar, la costa verde con casitas de
// turba y una cascada; lejos 0–1 la encoge hacia el horizonte por la izquierda y la vela
function b_islandia(R, t, hor, lejos) {
  const q = Math.round(lejos * 48) / 48, s = 1 - 0.62 * q, ox = 8 - 16 * q, P = b_palMonte(0.1 + 0.42 * q, '#a4c4da', true), X = (x) => ox + x * s, Y = (y) => hor + 1 + y * s;
  const m = (x, y, a, b, k, o) => b_monte(R, [X(x), Y(y), a * s, b * s, k], hor + 1, P, { s, ...o });
  m(150, -20, 40, 60, 3, { nieve: 0.3, pasto: 0.2 }); m(30, -34, 60, 46, 5, { nieve: 0.5, pasto: 0.16 }); m(112, -30, 40, 46, 9, { nieve: 0.55, pasto: 0.16 });
  // el volcán: cono ancho, con la boca roja y el penacho que se va con el viento
  m(72, -47, 48, 44, 7, { nieve: 0.42, pasto: 0.14 });
  const vx = Math.round(X(72)), vy = Math.round(Y(-47)); R.rect(vx - 3 * s, vy - 1, vx + 3 * s, vy + 1, hex('#5a2a2a')); if (Math.sin(t * 5) > -0.4) R.rect(vx - 2 * s, vy, vx + 1 * s, vy, hex('#f08a4a'));
  b_humo(R, vx, vy - 1, t * 0.7, 14, 22 * s + 4, 1.3 / s, b_cols('#e4e2e0', '#b8b8c0', '#8e90a0'));
  m(-14, -22, 30, 50, 11, { nieve: 0.3, pasto: 0.3 });
  // la costa: la franja verde, la cascada, las casitas y la rompiente
  for (let x = Math.round(X(-30)); x < X(196); x++) { const u = (x - ox) / s, a = Math.max(1, (4 + Math.sin(u * 0.09) * 1.6 + h(Math.round(u) >> 2, 1, 64)) * s * Math.min(1, (196 - u) / 30)); for (let j = 0; j < a; j++) R.pset(x, hor + 1 - j, j > a - 2 ? P.pastoL : h(Math.round(u), j, 65) > 0.7 ? P.pastoS : P.pasto); R.pset(x, hor + 2, h(x >> 1, Math.floor(t * 3), 66) > 0.45 ? hex('#eef6f8') : P.oscuro); }
  for (let j = 0; j < 17 * s; j++) if ((j + Math.floor(t * 12)) % 5) R.pset(Math.round(X(97)), Math.round(hor - 3 * s - j), hex('#f0f8fc'));
  for (const [cx, k] of [[44, 0], [56, 1], [128, 2]]) { const x = Math.round(X(cx)), y = Math.round(hor - 3 * s), w = Math.max(2, Math.round(5 * s)); for (let j = 0; j <= w * 0.7; j++) R.rect(x - w + j, y - j - 1, x + w - j, y - j - 1, j ? P.pastoL : hex('#4a3a34')); if (s > 0.6) { R.pset(x, y - 1, hex('#ffcf70')); b_humo(R, x + 1, y - w, t + k, 4, 9, 0.6); } }
}

// una ballena que respira a lo lejos: el lomo, el soplo y la cola al hundirse
function b_ballena(R, t, x, y, cada = 9) {
  const u = (t + 2) % cada; if (u > 4.6) return; const a = Math.sin(Math.min(1, u / 4.6) * Math.PI), l = hex('#2c4258'), l2 = hex('#4a6a84'), e = hex('#eef6f8'); x += Math.round(u * 3);
  for (let i = -9; i <= 9; i++) { const q = Math.round(a * 4 * Math.sqrt(1 - (i / 9.5) ** 2)); for (let j = 0; j < q; j++) R.pset(x + i, y - j, j === q - 1 ? l2 : l); if (h(i, Math.floor(t * 4), 67) > 0.5) R.pset(x + i, y + 1, e); }
  if (a > 0.5) { R.pset(x - 4, y - Math.round(a * 4) - 1, l); } if (u > 1 && u < 2.6) { const v = (u - 1) / 1.6; for (let k = 0; k < 16; k++) { const q = h(k, 1, 68); R.pset(Math.round(x + 5 + (h(k, 2, 68) - 0.5) * 7 * v * q + v * 3), Math.round(y - 4 - q * 11 * Math.sin(Math.min(1, v * 1.4) * 1.57) + v * 3), e); } }
}

// la espuma del casco: la ola de proa que abre el tajamar, el encaje de la flotación y la estela
function b_espumaNao(R, t, off) {
  const e = b_cols('#ffffff', '#dcecf2', '#a4c8dc');
  for (let x = 70; x < 232; x++) { const y = 135 + off(x) + Math.round(Math.sin(x * 0.16 - t * 3.2) * 1.2); for (let j = 0; j < 3; j++) if (h((x + Math.floor(t * 14)) >> 1, j, 69) > 0.25 + j * 0.2) R.pset(x, y + j, e[Math.min(2, j)]); }
  const g = 0.65 + 0.35 * Math.sin(t * 1.25 + 2.4); for (let k = 0; k < 70; k++) { const u = (h(k, 1, 70) + t * 1.1) % 1, a = h(k, 2, 70), x = 228 + u * 20 * (0.4 + a) - (k % 3 ? 0 : u * 22), y = 134 + off(230) - Math.sin(u * Math.PI) * (4 + a * 13) * g + u * 5; R.pset(Math.round(x), Math.round(y), e[k % 3]); if (k % 4 === 0) R.pset(Math.round(x) + 1, Math.round(y), e[1]); }
  for (let x = 0; x < 74; x++) { const d = 74 - x, w = 1.5 + d * 0.1; for (let j = -1; j < w; j++) if (h((x + Math.floor(t * 18)) >> 1, j, 72) > 0.52 + d * 0.004) R.pset(x, 137 + Math.round(off(70) * (1 - d / 74)) + j + Math.round(Math.sin(x * 0.2 + t * 2)), e[(j + 1) % 3]); }
}

function b_cabo_general(R, t, o) {
  const hor = 92, F = b_cieloFijo(R, 'dia', hor).b, lejos = b_01(o.lejos ?? 0.15), off = b_naoMece(t); R.copiar(F); b_nubes(R, t, hor, 'dia', F, { viento: 1.4 });
  b_islandia(R, t, hor, lejos);
  const px = b_marPrep(t, hor, 'dia', { fuerza: 0.55, sol: 232, viento: 1.2 }); b_marPinta(R, px, hor + 2, 180);
  b_tempano(R, 288, 98, 34, 15, 4, t, { aire: 0.25 }); b_tempano(R, 256, 95, 12, 5, 9, t, { aire: 0.4 }); b_ballena(R, t, 268, 116);
  b_gaviotas(R, t, 5, 28, 78, undefined, 0);
  // el barco: lo de dentro, el mástil, la vela y la jarcia
  b_blitMece(R, b_naoFondo(R).b, off, 80, 124);
  const P = B_CASCO, mx = B_NAO.mastil, om = off(mx);
  for (let y = 24; y < 112; y++) { R.pset(mx - 1, y + om, P[1]); R.pset(mx, y + om, P[2]); R.pset(mx + 1, y + om, P[4]); }
  // los obenques, el estay y las brazas
  const jar = hex('#8a7050'), jarS = hex('#4a3a2c'); for (const [x, y] of [[112, 106], [124, 108], [182, 108], [194, 106]]) R.linea(mx, 28 + om, x, y + off(x), (a, b, k) => (k % 3 ? jar : jarS));
  R.linea(mx, 26 + om, 238, 76 + off(238), (a, b, k) => (k % 3 ? jar : jarS)); R.linea(mx, 26 + om, 64, 80 + off(64), (a, b, k) => (k % 3 ? jar : jarS));
  b_vela(R, mx + 2, 34, 86, 46, 50, t, { off: (x) => off(x), franjas: 9 });
  for (let x = mx - 50; x <= mx + 54; x++) { const y = 32 + off(x) + (Math.abs(x - mx) > 44 ? 1 : 0); R.pset(x, y, P[0]); R.pset(x, y + 1, P[2]); R.pset(x, y + 2, P[4]); if ((x - mx) % 8 === 0) R.rect(x, y, x, y + 3, hex('#d8c49a')); }
  b_cabo(R, mx - 49, 34 + off(100), 84, 100 + off(84), 3); b_cabo(R, mx - 48, 84 + om, 92, 106 + off(92), 2); b_cabo(R, mx + 53, 85 + om, 212, 104 + off(212), 2);
  // el gallardete de lana y la bola del tope
  for (let i = 0; i < 15; i++) { const y = 25 + om + Math.round(Math.sin(i * 0.5 - t * 6) * (0.4 + i * 0.12)); R.pset(mx + 2 + i, y, hex('#c8503a')); if (i < 11) R.pset(mx + 2 + i, y + 1, hex('#8c3a2e')); } R.rect(mx - 1, 22 + om, mx + 1, 23 + om, hex('#e8c060'));
  // la caña del timón, a la mano de quien gobierna
  R.linea(84, 89 + off(84), 106, 102 + off(106), P[0]); R.linea(84, 90 + off(84), 106, 103 + off(106), P[2]); R.linea(84, 91 + off(84), 106, 104 + off(106), P[4]);
  b_caboGeneralDelante(R, t);
  const s = 118 + off(150);
  return { suelo: s, en: (x) => (x + 7 < 112 ? 113 : x + 7 > 208 ? 113 : 118) + off(x + 7), sueloPopa: 113 + off(98), libre: [88, 200], cana: [106, 102 + off(106)], borda: 111 + off(150), mastil: [mx, 24], horizonte: hor, proa: [237, 70 + off(237)], popa: [63, 72 + off(63)] };
}

function b_caboGeneralDelante(R, t) {
  const off = b_naoMece(t); b_blitMece(R, b_naoCostado(R).b, off); b_espumaNao(R, t, off);
  b_olaDelante(R, t, b_marPrep(t, 92, 'dia', { fuerza: 0.4, viento: 1.2 }), b_pal('dia').mar, 160, 0.4);
}

// CABO · cerca: la proa vista desde a bordo. Las dos paredes de hielo, en un búfer cada una con el borde en x = 200 (la
// izquierda) y x = 120 (la derecha), para correrlas como un telón: el frente roto en columnas, grietas azules, estratos, la
// nieve de arriba, cuevas al pie y el filo de sol en el borde que se abre
function b_pared(R, izq) {
  return b_capa(R, 'pared' + izq, () => { const H = b_cols('#ffffff', '#e4f4fa', '#bfe0ee', '#92c4dc', '#66a2c4', '#4080a6', '#285e86', '#1a4266'), sol = b_cols('#fff8dc', '#ffeab0'), sem = izq ? 80 : 90;
    for (let x = 0; x < 320; x++) { const d = izq ? 200 - x : x - 120; if (d < 0) continue; const bl = Math.floor((d + h(Math.floor(d / 11), 0, sem) * 5) / 11), top = Math.round((izq ? 32 : 52) + 9 * Math.exp(-d / 9) + (h(bl, 1, sem) - 0.5) * 9 + h(d >> 1, 2, sem) * 2 - Math.min(4, d * 0.03)), pie = Math.round(99 + d * 0.2 + h(d >> 2, 3, sem) * 2), fb = (d + h(Math.floor(d / 11), 0, sem) * 5) / 11 - bl;
      for (let y = top; y <= pie; y++) { const v = (y - top) / (pie - top), n = h(d, y, sem + 1), gr = d + Math.sin(y * 0.16 + bl) * 3.2, est = Math.sin(y * 0.62 + d * 0.05 + h(d >> 3, 5, sem) * 3);
        let q = 1.5 + v * 1.5 + (fb < 0.35 ? -1 : fb > 0.75 ? 1.6 : 0.2) + (h(bl, Math.floor(y / 13 + h(bl, 4, sem) * 3), sem + 2) - 0.5) * 2 + (est > 0.7 ? 0.8 : 0) + (b_umbral(x, y) - 0.5) * 1.1 + Math.min(1, d / 90);
        if (Math.abs(gr % 23) < 1.2 && v > 0.12) q += 2.4; if (n > 0.96) q -= 1.5; if (v < 0.05) q = 0;
        const kc = Math.floor((d + 20) / 74), cu = Math.hypot((((d + 20) % 74) - 40 + h(kc, 6, sem) * 12) / (7 + h(kc, 7, sem) * 9), (pie - y + Math.sin(d * 1.1) * 2.4) / (7 + h(kc, 8, sem) * 11)); if (cu < 1) q = cu > 0.74 ? 4.4 : cu > 0.45 ? 5.6 : 6.6;
        let c = H[Math.max(0, Math.min(7, Math.round(q)))]; if (d < 3 + Math.sin(y * 0.5) * 1.5 && cu >= 1) c = d < 1.5 ? sol[0] : b_umbral(x, y) < 0.7 ? sol[1] : c; if (y >= pie - 1) c = H[6];
        R.pset(x, y, c); } }
  });
}

// el fiordo verde del fondo: la cabecera con su pradera al sol, las laderas que bajan en uve, cascadas y nieves
function b_fiordoFondo(R, hor) {
  return b_capa(R, 'fiordoFondo', () => { const a = '#dfe4c8', P0 = b_palMonte(0.5, a), P1 = b_palMonte(0.3, a), P2 = b_palMonte(0.1, a);
    b_monte(R, [142, 52, 50, 44, 21], hor + 1, P0, { nieve: 0.6, pasto: 0.2, luz: 1 }); b_monte(R, [198, 56, 40, 50, 22], hor + 1, P0, { nieve: 0.55, pasto: 0.2 });
    b_monte(R, [104, 46, 60, 48, 23], hor + 1, P1, { nieve: 0.34, pasto: 0.48, luz: 1 }); b_monte(R, [240, 50, 52, 60, 24], hor + 1, P1, { nieve: 0.32, pasto: 0.5 });
    b_monte(R, [62, 54, 50, 62, 25], hor + 2, P2, { nieve: 0.14, pasto: 0.66, luz: 1 }); b_monte(R, [286, 56, 74, 50, 26], hor + 2, P2, { nieve: 0.14, pasto: 0.66 });
    // la pradera de la cabecera y las matas de la orilla
    const V = b_cols('#d8e88c', '#b4d468', '#8cb850', '#668e44'); for (let x = 96; x < 250; x++) { const al = 6 * Math.sin((x - 96) / 154 * Math.PI) + 1.5 + h(x >> 2, 1, 95); for (let j = 0; j < al; j++) R.pset(x, hor + 1 - j, j > al - 1.6 ? V[0] : h(x, j, 96) > 0.7 ? V[2] : j < 2 ? V[3] : V[1]); if (x % 5 === 0) R.rect(x, hor, x + 2, hor + 1, V[3]); }
  });
}

// un trozo de hielo que se suelta de una pared, cae y salpica, cada poco
function b_desprende(R, t, x, y0, y1, sem, cada = 4.3) {
  const u = (t + sem) % cada, e = b_cols('#ffffff', '#cfeaf2', '#8ac4dc'); if (u < 0.9) { const y = y0 + (y1 - y0) * u * u / 0.81; for (let k = 0; k < 7; k++) R.rect(Math.round(x + (h(k, 1, sem) - 0.5) * 7), Math.round(y - h(k, 2, sem) * 9), Math.round(x + (h(k, 1, sem) - 0.5) * 7) + k % 3, Math.round(y - h(k, 2, sem) * 9) + k % 2, e[k % 3]); }
  else if (u < 2) { const v = (u - 0.9) / 1.1; for (let k = 0; k < 34; k++) { const a = h(k, 3, sem), b = h(k, 4, sem) - 0.5; R.pset(Math.round(x + b * 26 * v), Math.round(y1 - Math.sin(v * Math.PI) * a * 13), e[k % 3]); } for (let a = 0; a < 6.28; a += 0.12) if (b_umbral(Math.round(a * 20), 1) > v) R.pset(Math.round(x + Math.cos(a) * 17 * v), Math.round(y1 + 1 + Math.sin(a) * 4 * v), e[0]); }
}

// la proa por dentro: la distancia al eje da la fila de la regala y la de la cubierta
const b_proaRegala = (d) => { const s = Math.pow(d / 128, 1 / 0.62); return 98 + 62 * Math.pow(s, 1.15); }, b_proaCub = (d) => 114 + 62 * Math.pow(d / 108, 1 / 0.62);

function b_proaFija(R) {
  return b_capa(R, 'proa', () => { const P = B_CASCO, { pset, rect } = R, cx = 160, hi = hex('#33323e'), hiL = hex('#a4a2aa');
    for (let x = 0; x < 320; x++) { const d = Math.abs(x - cx), yr = b_proaRegala(d), yd = b_proaCub(d), izq = x < cx;
      for (let y = Math.round(yr); y < 180; y++) { let c;
        if (y < yd) { const v = (y - yr) / (yd - yr) * 5, k = Math.floor(v), f = v - k, gr = (yd - yr) / 5, n = h((x + k * 31) >> 2, y, 97); let q = (izq ? 2.6 : 1.7) + k * 0.25 + (b_umbral(x, y) - 0.5) * 0.9 + (n > 0.88 ? 1 : n < 0.1 ? -1 : 0); c = P[Math.max(1, Math.min(4, Math.round(q)))]; if (f * gr < 1) c = P[izq ? 2 : 1]; else if (f * gr > gr - 1.1) c = P[5]; if (gr > 3 && f * gr >= 1 && f * gr < 2 && d % 8 === 0) c = hiL; }
        else { // la cubierta: tablas a lo largo que convergen en la roda, con sus testas y clavos
          const dd = y - 108, r = d / dd, k = Math.floor(r * 7 + 0.5), f = Math.abs(r * 7 + 0.5 - k), n = h(k * 7 + (izq ? 3 : 0), y >> 2, 98), testa = (y + k * 11) % 29 === 0; let q = 1.1 + (n - 0.5) * 1.3 + (b_umbral(x, y) - 0.5) * 0.8 + d / 260; if (h(x, y >> 1, 99) > 0.93) q += 1; c = P[Math.max(0, Math.min(4, Math.round(q)))]; if (f * dd / 7 < 0.9 || testa) c = P[4]; if ((y + k * 11) % 29 === 2 && Math.abs(f - 0.5) < 0.9 / (dd / 7)) c = hi; if (y - yd < 3 && b_umbral(x, y) < 0.7) c = P[4]; }
        pset(x, y, c); }
      for (let j = -2; j < 2; j++) pset(x, Math.round(yr) + j, j === -2 ? P[0] : j < 1 ? P[1] : P[5]); }
    // las cuadernas y la bancada de proa
    for (const d of [16, 32, 50, 72, 98, 128]) for (const s of [-1, 1]) { const w = 1 + d * 0.026, ya = b_proaRegala(d) - 3, yb = b_proaCub(d + 3) + 1; for (let y = Math.round(ya); y < yb; y++) for (let i = 0; i < w; i++) pset(cx + s * (d + i), y, i < 1 ? P[0] : i < w - 1 ? P[1] : P[4]); }
    // el escalón de la cubierta de proa
    for (let x = 0; x < 320; x++) { const d = Math.abs(x - cx); if (b_proaCub(d) < 146) { rect(x, 145, x, 146, P[0]); rect(x, 147, x, 149, P[3]); pset(x, 150, P[5]); if (b_umbral(x, 151) < 0.6) pset(x, 151, P[4]); } }
    // LA RODA: el madero que sube, liso, con sus muescas, el cabo del ancla y el estay hecho firme
    for (let y = 62; y < 118; y++) { const w = 2.2 + (y - 62) * 0.05, x = cx + Math.sin((y - 62) * 0.03) * 1.2; for (let i = -Math.round(w); i <= w; i++) pset(x + i, y, i < -w + 1 ? P[0] : i < 0 ? P[1] : i < w - 1 ? P[3] : P[5]); }
    rect(158, 60, 162, 62, P[0]); rect(159, 58, 161, 59, P[1]); for (const y of [70, 74, 78]) rect(157, y, 163, y, P[4]);
    for (let y = 84; y < 92; y += 2) { rect(156, y, 165, y, hex('#d0b080')); rect(156, y + 1, 165, y + 1, hex('#8a6a44')); }
    // en primer término: la aduja de cabo, el barril del agua, el arcón y los remos estibados
    b_barril(R, 268, 176, 24, 27); rect(38, 158, 74, 178, P[3]); b_tablas(R, 38, 160, 74, 178, 5, [P[1], P[2], P[3], P[5]], 100); rect(36, 155, 76, 159, P[1]); rect(36, 155, 76, 155, P[0]); for (const x of [42, 69]) rect(x, 155, x + 1, 178, hi); rect(54, 158, 58, 163, hiL); rect(55, 160, 57, 162, hi);
    for (let j = -8; j <= 7; j++) for (let i = -17; i <= 17; i++) { const e = Math.hypot(i / 17, j / 7.4); if (e > 1 || e < 0.2) continue; const v = Math.floor(e * 5.4), f = e * 5.4 - v, a = Math.atan2(j, i); pset(222 + i, 168 + j, f < 0.24 ? hex('#4e3826') : Math.floor(a * 7 + v * 2) % 3 === 0 ? hex('#a4835a') : j < 0 ? hex('#e0c492') : hex('#c8a674')); }
    for (let i = -17; i <= 19; i++) for (let j = 0; j < 3; j++) if (Math.abs(i) < 17 - j * 2 && 168 + 7 * Math.sqrt(1 - (i / 17.5) ** 2) + j < 180) pset(222 + i, 168 + Math.round(7 * Math.sqrt(1 - (i / 17.5) ** 2)) + j, P[4]);
    for (const [xa, ya, xb, yb] of [[84, 178, 118, 138], [90, 179, 123, 139]]) for (let j = 0; j < 3; j++) R.linea(xa + j, ya, xb + j * 0.6, yb, [P[0], P[1], P[4]][j]);
  });
}

function b_cabo_cerca(R, t, o) {
  const hor = 95, F = b_cieloFijo(R, 'abre', hor).b, ab = b_suave(o.abre ?? 1), eI = Math.round(148 - 92 * ab), eD = Math.round(176 + 92 * ab), B = R.buf; R.copiar(F); b_nubes(R, t, hor, 'abre', F, { viento: 0.7 });
  // los rayos del sol que se cuelan
  for (let y = 22; y < hor; y++) for (let x = 60; x < 268; x++) { const a = Math.atan2(y - 40, x - 176), r = Math.sin(a * 13 + t * 0.35) + Math.sin(a * 7 - t * 0.22); if (r > 0.75 && b_umbral(x, y) < 0.3) B[y * 320 + x] = b_mezcla(B[y * 320 + x], hex('#fff6d0'), 0.5); }
  b_blit(R, b_fiordoFondo(R, hor).b);
  for (const [x, y0, y1] of [[112, 70, 92], [233, 72, 93]]) for (let y = y0; y < y1; y++) for (let i = 0; i < 2; i++) if ((y + i * 3 + Math.floor(t * 14)) % 6 > 0) R.pset(x + i + Math.round(Math.sin(y * 0.4)), y, hex(i ? '#cfe4e8' : '#ffffff'));
  const px = b_marPrep(t, hor, 'abre', { fuerza: 0.12, sol: 176, velocidad: 0.7, viento: 0.5 }); for (let y = hor + 1; y < 180; y++) for (let x = 0; x < 320; x++) { if (y > b_proaRegala(Math.abs(x - 160)) + 6) continue; B[y * 320 + x] = px(x, y); }
  b_tempano(R, 196, 101, 15, 6, 14, t, { aire: 0.1 }); b_tempano(R, 128, 104, 20, 8, 15, t);
  // las paredes y su reflejo, que tiembla
  const pI = b_pared(R, true).b, pD = b_pared(R, false).b;
  for (const [b, e, d0] of [[pI, eI, 200], [pD, eD, 120]]) { const dx = e - d0; b_blit(R, b, dx); for (let x = 0; x < 320; x++) { const d = d0 === 200 ? e - x : x - e; if (d < 0) continue; const pie = Math.round(100 + d * 0.2); for (let j = 1; j < 26; j++) { const xx = x + Math.round(Math.sin(j * 0.9 + t * 2.4) * 1.6), c = b[(pie - j * 2) * 320 + xx - dx]; if (c && y_(pie + j) && b_umbral(x, pie + j) < 0.85 - j * 0.026) B[(pie + j) * 320 + x] = b_mezcla(c, hex('#2a6484'), 0.45); } for (let j = 0; j < 2; j++) if (h((x + 400) >> 1, Math.floor(t * 3) + j, 93) > 0.45) B[(pie + 1 + j) * 320 + x] = hex('#f0fafc'); } }
  b_desprende(R, t, eI - 22, 62, 104, 1.3); b_desprende(R, t, eD + 27, 70, 105, 3.1, 5.2);
  // el agua que gotea de los bordes
  for (let k = 0; k < 14; k++) { const izq = k % 2, d = 3 + h(k, 1, 94) * 46, u = (t * 0.8 + h(k, 2, 94)) % 1; R.pset(Math.round(izq ? eI - d : eD + d), Math.round(56 + u * u * 44), hex('#e8f8ff')); }
  b_gaviotas(R, t, 5, 30, 74, undefined, 3);
  // la proa, que cabecea
  const dy = Math.round(Math.sin(t * 1.15) * 1.8); b_blit(R, b_proaFija(R).b, 0, dy); for (let y = 180 + Math.min(0, dy); y < 180; y++) B.copyWithin(y * 320, 177 * 320, 178 * 320);
  b_cabo(R, 162, 72 + dy, 232, -2, 4, hex('#c8a878'), hex('#8a6a48'));
  // la ola que abre la roda por fuera y los reflejos del agua que bailan en la tablazón
  for (let k = 0; k < 46; k++) { const s = k % 2 ? 1 : -1, u = (h(k, 1, 101) + t * 0.7) % 1, x = 160 + s * (5 + u * 46), y = b_proaRegala(Math.abs(x - 160)) - 3 - Math.sin(u * Math.PI) * 8 * h(k, 2, 101) + dy; R.pset(Math.round(x), Math.round(y), hex(k % 3 ? '#ffffff' : '#b8dce8')); }
  for (let k = 0; k < 26; k++) { const d = 24 + h(k, 1, 102) * 120, s = 1, ya = b_proaRegala(d), yb = b_proaCub(d), v = (h(k, 2, 102) + Math.sin(t * 1.3 + k) * 0.12) % 1; if (Math.sin(t * 2 + k * 1.7) > 0) for (let i = 0; i < 5; i++) R.pset(Math.round(160 + s * (d + i)), Math.round(ya + (yb - ya) * b_01(v) + i * 0.4 + dy), hex('#d8b07a')); }
  return { suelo: 128 + dy, en: () => 128 + dy, libre: [118, 186], roda: [160, 60 + dy], sol: [176, 56], horizonte: hor, paredes: [eI, eD] };
}

const y_ = (y) => y >= 0 && y < 180;

function b_caboCercaDelante(R, t) {   // los rociones que saltan por encima de la regala, a los dos lados de la roda
  const u = (t % 3.1) / 1.2; if (u < 1) for (let k = 0; k < 40; k++) { const s = k % 2 ? 1 : -1, a = h(k, 1, 103), x = 160 + s * (18 + a * 34 + u * 16), y = 108 - Math.sin(u * Math.PI) * (6 + h(k, 2, 103) * 20) + u * 12; R.pset(Math.round(x), Math.round(y), hex(k % 3 ? '#ffffff' : '#c4e2ec')); }
}

// VERDE · general: el arroyo baja del primer término al fiordo: por cada fila, su centro y su medio ancho
const b_arroyo = (y) => { const p = (y - 112) / 68; return [196 + 138 * Math.pow(Math.max(0, p), 1.05) + 7 * Math.sin(p * 8.5), 1.6 + 10 * Math.pow(Math.max(0, p), 1.2)]; };

const b_orillaV = (x) => 113 + 2.4 * Math.sin(x * 0.028 + 0.6) + 1.2 * Math.sin(x * 0.083) - 3 * Math.exp(-(((x - 300) / 60) ** 2));

// los montes nevados, las laderas verdes de la otra orilla con sus cascadas y sus pedreras (lo fijo del fondo)
function b_verdeFondo(R, hor) {
  return b_capa(R, 'verdeFondo', () => { const a = '#bcd6e2', P0 = b_palMonte(0.5, a), P1 = b_palMonte(0.26, a), P2 = b_palMonte(0.06, a);
    b_monte(R, [58, 38, 60, 70, 31], hor, P0, { nieve: 0.7, pasto: 0.05 }); b_monte(R, [148, 44, 56, 52, 32], hor, P0, { nieve: 0.66, pasto: 0.05 }); b_monte(R, [218, 52, 60, 70, 33], hor, P0, { nieve: 0.62, pasto: 0.05 });
    b_monte(R, [104, 54, 54, 60, 34], hor + 1, P1, { nieve: 0.4, pasto: 0.3 }); b_monte(R, [8, 48, 60, 58, 35], hor + 1, P1, { nieve: 0.45, pasto: 0.3 }); b_monte(R, [270, 56, 60, 64, 36], hor + 1, P1, { nieve: 0.4, pasto: 0.34 });
    b_monte(R, [318, 60, 70, 40, 37], hor + 2, P2, { nieve: 0.16, pasto: 0.5 }); b_monte(R, [52, 70, 46, 60, 38], hor + 2, P2, { nieve: 0, pasto: 0.72 }); b_monte(R, [172, 74, 60, 56, 39], hor + 2, P2, { nieve: 0, pasto: 0.7 });
    // la orilla de enfrente: pradera, matas y rocas
    for (let x = 0; x < 320; x++) { const al = 2 + h(x >> 3, 1, 110) * 2; for (let j = 0; j < al; j++) R.pset(x, hor + 2 - j, j > al - 1.5 ? P2.pastoL : P2.pasto); R.pset(x, hor + 3, h(x >> 1, 2, 110) > 0.5 ? P2.luz : P2.sombra); if (h(x, 3, 110) > 0.9) R.rect(x, hor - 1, x + 3, hor, P2.pastoS); }
  });
}

// una barca de carga pequeña varada en la arena, con su palo tumbado, los remos y el cabo a la estaca
function b_varada(R, cx, y, s, tn = (c) => c, dir = 1) {
  const w = 34 * s, P = B_CASCO.map(tn); for (let i = -w; i < w + 5; i++) for (let j = 0; j < 3; j++) if (b_umbral(cx + i, y + j) < 0.8 - j * 0.2) R.pset(cx + i, y + 1 + j, tn(hex('#7a6a4c')));
  for (let i = -w + 6 * s; i < w - 6 * s; i++) R.rect(cx + i, y - 11 * s - Math.abs(i / w) ** 3 * 5 * s, cx + i, y - 8 * s, P[i % 7 ? 4 : 2]);
  for (let j = 0; j < 2; j++) R.linea(cx - w * 0.7, y - 13 * s + j, cx + w * 0.86, y - 17 * s + j, P[j ? 3 : 0]); for (let k = 0; k < 9; k++) R.disco(cx - 6 * s + k * 2.4 * s, y - 14.5 * s - k * 0.25, 2.1 * s, tn(b_cols('#a89878', '#e4d8b8', '#c8b894')[k % 3]));
  b_casco(R, { x0: cx - w, x1: cx + w, cx, borda: (x) => y - 10 * s - 9 * s * Math.abs((x - cx) / w) ** 3.4, quilla: (x) => { const u = Math.abs((x - cx) / w); return u < 0.62 ? y : y - 17 * s * ((u - 0.62) / 0.38) ** 1.8; }, n: Math.max(3, Math.round(5 * s)) }, { tn });
  for (let i = -w; i <= w; i++) { const yy = Math.round(y - 10 * s - 9 * s * Math.abs(i / w) ** 3.4); R.pset(cx + i, yy - 1, P[0]); R.pset(cx + i, yy, P[1]); }
  for (const e of [-1, 1]) R.rect(cx + e * w - 1, y - 23 * s, cx + e * w + 1, y - 16 * s, P[e < 0 ? 1 : 3]);
  const ex = cx + dir * (w + 13 * s); R.rect(ex, y - 5 * s, ex + 1, y + 1, P[2]); b_cabo(R, cx + dir * w, y - 15 * s, ex, y - 4 * s, 4 * s);
}

function b_verdeTierra(R) {
  return b_capa(R, 'verdeTierra', () => { const V = B_VERDE;
    b_prado(R, b_orillaV, V, 111, { flores: 1, matas: 620 });
    // la playita de arena y guijarros, con el alga que deja la marea
    const A = b_cols('#e2d2a8', '#c8b88c', '#a8946c', '#82724e'); for (let x = 0; x < 134; x++) { const a = b_orillaV(x), b = a + 17 * Math.min(1, (134 - x) / 40) + Math.sin(x * 0.14) * 1.4 + (h(x >> 1, 1, 112) - 0.5) * 2; for (let y = Math.round(a); y < b; y++) { const n = h(x, y, 113); R.pset(x, y, y < a + 2 ? A[3] : n > 0.94 ? hex('#8a8c92') : n > 0.88 ? A[0] : n < 0.1 ? A[2] : b_umbral(x, y) < (y - a) / 17 ? A[0] : A[1]); } if (h(x >> 1, 2, 112) > 0.55) R.pset(x, Math.round(a + 5 + Math.sin(x * 0.1) * 1.5), hex('#5a5a34')); }
    // el arroyo: el cauce de tierra y de cantos (el agua se pinta viva)
    for (let y = 112; y < 180; y++) { const [c, w] = b_arroyo(y); for (let x = Math.round(c - w - 2.5); x <= c + w + 2.5; x++) { const n = h(x, y, 114); R.pset(x, y, n > 0.7 ? hex('#8a8478') : n > 0.4 ? hex('#6a6452') : hex('#4c5238')); } }
    for (let k = 0; k < 34; k++) { const y = 118 + Math.round(h(k, 1, 115) * 60), [c, w] = b_arroyo(y), s = k % 2 ? 1 : -1, r = 1 + (y - 112) / 22; b_roca(R, Math.round(c + s * (w + 1 + h(k, 2, 115) * 3)), y, r * 2.6, r * 1.5, k + 3, { sombra: false }); }
    // los afloramientos de granito con liquen
    b_roca(R, 18, 150, 46, 22, 5); b_roca(R, 40, 154, 22, 10, 6); b_roca(R, 300, 140, 34, 17, 7); b_roca(R, 152, 127, 20, 9, 8); b_roca(R, 172, 129, 11, 5, 9); b_roca(R, 122, 173, 24, 9, 12);
  });
}

const B_BRIZNAS = {};

const b_brz = (k, f) => (B_BRIZNAS[k] ??= f());

// el trozo de hielo azul medio escondido en la hierba (gag 2): cx el centro, y el suelo
function b_hielito(R, cx, y, t) {
  const H = B_HIELO; for (let i = -8; i <= 8; i++) if (b_umbral(cx + i, y) < 0.8) R.pset(cx + i, y + 1, hex('#33502e'));
  const al = [2, 4, 6, 8, 9, 9, 8, 9, 7, 6, 6, 5, 3, 2]; al.forEach((a, k) => { for (let j = 0; j < a; j++) { const i = k - 7; R.pset(cx + i, y - j, j === a - 1 ? H[0] : k < 5 ? (j > a - 4 ? H[0] : H[1]) : (k + j) % 6 === 0 ? H[1] : k < 9 ? H[2] : H[3]); } });
  R.linea(cx - 2, y - 7, cx + 1, y - 2, H[4]); const b = Math.sin(t * 2.6); if (b > 0.5) { R.pset(cx - 3, y - 8, hex('#ffffff')); R.pset(cx - 4, y - 8, hex('#ffffff')); R.pset(cx - 2, y - 8, hex('#ffffff')); R.pset(cx - 3, y - 9, hex('#ffffff')); R.pset(cx - 3, y - 7, hex('#ffffff')); }
}

function b_verde_general(R, t, o) {
  const hor = 92, F = b_cieloFijo(R, 'verano', hor).b, B = R.buf; R.copiar(F); b_nubes(R, t, hor, 'verano', F, { viento: 1 });
  b_blit(R, b_verdeFondo(R, hor).b);
  // las cascadas, que caen
  for (const [x, y0, y1] of [[84, 72, 92], [208, 76, 92], [292, 74, 92]]) for (let y = y0; y < y1; y++) { const k = (y * 2 - Math.floor(t * 18)) % 7; R.pset(x + Math.round(Math.sin(y * 0.5)), y, hex(k ? '#f4fafc' : '#a8c8d8')); if (y > y0 + 7) R.pset(x + 1 + Math.round(Math.sin(y * 0.5)), y, hex(k % 3 ? '#d4e8f0' : '#ffffff')); }
  // la sombra de una nube que cruza las laderas
  const sx = ((t * 7) % 460) - 80; for (let y = 60; y < hor; y++) for (let x = Math.max(0, Math.round(sx - 40)); x < Math.min(320, sx + 40); x++) if (Math.hypot((x - sx) / 40, (y - 80) / 16) < 1 && B[y * 320 + x] !== F[y * 320 + x] && b_umbral(x, y) < 0.5) B[y * 320 + x] = b_mezcla(B[y * 320 + x], hex('#2a4a5a'), 0.35);
  const px = b_marPrep(t, hor + 1, 'verano', { fuerza: 0.08, sol: 222, velocidad: 0.6, viento: 0.5 }); for (let y = hor + 4; y < 120; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = px(x, y);
  // el reflejo de las laderas en el agua
  for (let j = 1; j < 9; j++) for (let x = 0; x < 320; x++) { const c = B[(hor + 1 - j) * 320 + Math.max(0, Math.min(319, x + Math.round(Math.sin(j * 1.2 + t * 2) * 1.5)))]; if (b_umbral(x, j) < 0.75 - j * 0.07) B[(hor + 3 + j) * 320 + x] = b_mezcla(c, hex('#3c789a'), 0.45); }
  b_tempano(R, 258, 103, 22, 9, 17, t); b_tempano(R, 168, 100, 12, 5, 18, t, { aire: 0.15 }); b_tempano(R, 120, 106, 15, 6, 19, t);
  // un barco de carga que pasa a lo lejos
  c_barcoN(R, Math.round(224 - ((t * 1.6) % 120)), 102, t, { escala: 0.28, rayas: true, vela: 1, dir: -1 });
  b_blit(R, b_verdeTierra(R).b);
  // la orilla que lame la arena
  for (let x = 0; x < 320; x++) { const a = Math.round(b_orillaV(x) - 0.5 + Math.sin(t * 1.1 + x * 0.05) * 1.3); for (let j = 0; j < 2; j++) if (h(x >> 1, Math.floor(t * 3) + j, 116) > 0.3) R.pset(x, a - j, hex(j ? '#a8d4e0' : '#f4fafa')); if (x < 130) for (let y = a + 1; y < b_orillaV(x) + 1; y++) R.pset(x, y, hex('#6aa0b4')); }
  // el arroyo que corre: vetas de luz que bajan hacia el fiordo y espuma en los cantos
  for (let y = 113; y < 180; y++) { const [c, w] = b_arroyo(y); for (let x = Math.round(c - w); x <= c + w; x++) { const e = Math.sin((x - c) * 0.9 + Math.sin(y * 0.4 + t * 3) * 1.4) + Math.sin(y * 0.7 + t * 7 + x * 0.2) * 0.8, bor = Math.abs(x - c) > w - 1.2; R.pset(x, y, bor ? (h(x, y + Math.floor(t * 6), 117) > 0.55 ? hex('#eef8fa') : hex('#3c6a80')) : e > 1.1 ? hex('#f4fbfc') : e > 0.4 ? hex('#9cccdc') : e > -0.7 ? hex('#5c9ab4') : hex('#3c7894')); } }
  b_varada(R, 74, 133, 1, undefined, 1);
  // los que descargan la barca: uno lleva sacos a tierra y vuelve, otro remienda la red, otro saluda
  const u = (t * 0.09) % 1, va = u < 0.5, xx = va ? 112 + u * 2 * 34 : 146 - (u - 0.5) * 2 * 34; b_persona(R, xx, 131, t, { k: 0, dir: va ? 1 : -1, anda: true, hace: va ? 'saco' : null }); b_persona(R, 30, 128, t, { k: 3, hace: 'red' }); b_persona(R, 166, 119, t, { k: 1, hace: 'saluda', dir: -1 });
  b_fardo(R, 128, 137, 11, 8, 0); b_barril(R, 138, 138, 7, 9);
  for (const [x, y, w, al, k] of [[232, 126, 34, 11, 1], [8, 128, 26, 9, 2], [312, 158, 40, 17, 3], [62, 160, 24, 8, 4], [184, 120, 16, 6, 5]]) b_sauce(R, x, y, w, al, t, 120 + k);
  // las ovejas que pastan (de las primeras que bajaron)
  c_oveja(R, 178, 134, t, { escala: 0.7, come: true }); c_oveja(R, 158, 137, t + 1.3, { escala: 0.7, dir: -1 });
  b_briznas(R, t, b_brz('verde1', () => b_siembra(120, 2, 318, 122, 152, 6, 121).filter(([x, y]) => { const [c, w] = b_arroyo(y); return Math.abs(x - c) > w + 4 && !(x < 134 && y < 136); })));
  if (o.hielo !== false) b_hielito(R, 206, 154, t);
  // dos mariposas y la bandada
  for (let k = 0; k < 2; k++) { const x = Math.round(150 + k * 50 + Math.sin(t * 0.7 + k * 2) * 26), y = Math.round(140 + Math.sin(t * 1.9 + k) * 8), a = Math.sin(t * 14 + k) > 0, c = hex(k ? '#f4e078' : '#f6f0e8'); R.pset(x, y, hex('#3a3024')); if (a) { R.pset(x - 1, y - 1, c); R.pset(x + 1, y - 1, c); R.pset(x - 1, y, c); R.pset(x + 1, y, c); } else R.pset(x, y - 1, c); }
  b_gaviotas(R, t, 4, 30, 84, undefined, 5);
  return { suelo: 154, libre: [44, 252], hielo: [206, 154], barca: [74, 133], arroyo: [b_arroyo(154)[0], 154], horizonte: hor };
}

function b_verdeGeneralDelante(R, t, o) {
  // las briznas que tapan un poco el trozo de hielo (y el pie que lo pisa) y la hierba alta del borde de abajo
  if (o.hielo !== false) b_briznas(R, t, [[198, 156, 6, 0, 1], [203, 157, 5, 0, 2], [211, 157, 5, 0, 3], [215, 156, 7, 2, 1]]);
  b_briznas(R, t, b_brz('verde2', () => b_siembra(110, -2, 322, 168, 184, 13, 122).filter(([x, y]) => { const [c, w] = b_arroyo(Math.min(179, y)); return Math.abs(x - c) > w + 6; })));
}

// VERDE · cerca: UN SALÓN DE ISLANDIA. Un vecino sentado de fondo (16 px): sayo, capucha o melena, barba, cuenco o cuerno;
// se inclina, bebe o cuchichea; f: cuánto lo alumbra el fuego (0–1)
function b_sentado(R, x, y, t, k, dir, f) {
  const osc = hex('#1c1420'), m = (c, q = 1) => b_mezcla(osc, hex(c), (0.68 + 0.32 * f) * q), T_ = m(['#8c4a3a', '#4a6a80', '#7e7040', '#6a5080', '#a47c4c', '#4a6e54'][k % 6]), TS = m(['#8c4a3a', '#4a6a80', '#7e7040', '#6a5080', '#a47c4c', '#4a6e54'][k % 6], 0.62), pi = m('#f0c09a'), ca = m(['#c8803a', '#e0c070', '#5a3a26', '#b8b0a8', '#8a5a34'][k % 5]), bot = m('#5a4030'), k_ = hex('#1c1420');
  const px = (i, j, c) => R.pset(x + i * dir, y - j, c), inc = Math.sin(t * 0.8 + k * 1.9) > 0.6 ? 1 : 0, bebe = Math.sin(t * 0.55 + k * 2.3) > 0.72;
  for (let j = 0; j < 4; j++) { px(3, j, k % 2 ? TS : m('#5a4a3e')); px(4, j, k % 2 ? T_ : m('#5a4a3e')); } px(3, 0, bot); px(4, 0, bot); px(5, 0, bot);
  for (let i = -3; i <= 4; i++) for (let j = 4; j < 7; j++) px(i, j, j === 4 ? TS : T_);
  for (let j = 7; j < 11; j++) for (let i = -3; i <= 2; i++) px(i, j, i < -1 ? TS : i > 1 ? m('#e8b080', 0.4 + f * 0.5) : T_);
  const cx = inc, cy = 11; for (let j = 0; j < 8; j++) for (let i = -3; i <= 4; i++) { if ((j === 0 || j === 7) && (i === -3 || i === 4)) continue; const cara = i > -1 && j < 5 && j > 0; px(i + cx, cy + j, cara ? pi : k % 3 === 1 ? (i < 0 ? TS : T_) : ca); }
  px(1 + cx, cy + 3, k_); px(3 + cx, cy + 3, k_); if (k % 2 === 0) for (let i = 0; i < 4; i++) { px(i + 0 + cx, cy, ca); if (i > 0) px(i + cx, cy + 1, ca); } else if (Math.sin(t * 7 + k) > 0.2 && !bebe) px(2 + cx, cy + 1, k_);
  if (bebe) { px(4, 9, T_); px(5, 10, T_); px(5, 11, pi); px(6, 12, m('#e8dcc0')); px(5, 12, m('#e8dcc0')); px(6, 13, m('#c0a878')); } else { px(3, 8, T_); px(4, 7, pi); px(5, 7, m('#a87a4a')); px(6, 7, m('#a87a4a')); px(5, 8, m('#d8b070')); px(6, 8, m('#d8b070')); }
}

const B_FUEGO = [160, 160];

// lo fijo del salón: la techumbre de vigas con la lucera, las paredes de tabla con los postes, los tapices, los bancos
// corridos con pieles, la puerta entornada a la izquierda, las estanterías, el suelo de tierra con paja y el hogar largo
function b_salonFijo(R) {
  return b_capa(R, 'salon', () => { const { pset, rect, linea, disco } = R, M_ = b_cols('#9a6c42', '#7a5232', '#5c3c28', '#432c22', '#2e1e1c', '#1e1418'), hi = hex('#30303a'), hiL = hex('#7a7a84');
    // la techumbre: la tablazón que sube en perspectiva hacia la cumbrera, las correas y las tijeras
    for (let y = 0; y < 52; y++) for (let x = 0; x < 320; x++) { const k = Math.floor((x - 160) / (9 + y * 0.12) + 100), f = ((x - 160) / (9 + y * 0.12) + 100) % 1, n = h(k, y >> 3, 130); pset(x, y, f < 0.12 ? M_[5] : n > 0.75 && b_umbral(x, y) < 0.6 ? M_[3] : y < 14 ? (b_umbral(x, y) < 0.55 ? M_[5] : M_[4]) : M_[4]); }
    for (const y of [12, 30]) { rect(0, y, 319, y + 3, M_[3]); rect(0, y, 319, y, M_[2]); rect(0, y + 4, 319, y + 4, M_[5]); }
    // la lucera: el hueco del humo, con el cielo
    rect(142, 4, 180, 17, M_[1]); rect(142, 4, 180, 4, M_[0]); for (let y = 6; y < 16; y++) for (let x = 145; x < 178; x++) pset(x, y, b_umbral(x, y) < (y - 5) / 12 ? hex('#cfe4ee') : hex('#9cc4dc')); rect(160, 5, 161, 16, M_[2]);
    // la pared del fondo: tablas de canto con vetas y el friso tallado
    for (let y = 50; y < 132; y++) for (let x = 0; x < 320; x++) { const k = Math.floor(x / 8), f = x % 8, n = h(k, 1, 131), v = Math.sin(y * 0.24 + n * 20 + Math.sin(y * 0.09 + k) * 2 + f * 0.4), g = h(x, y >> 2, 132); let q = 2.3 + (n - 0.5) * 1.1 + (v > 0.86 ? 0.9 : 0) + (g > 0.93 ? 0.8 : 0) + (b_umbral(x, y) - 0.5) * 0.7 - Math.max(0, 1 - Math.hypot((x - 160) / 130, (y - 122) / 70)) * 1.6; let c = M_[Math.max(0, Math.min(5, Math.round(q)))]; if (f === 0) c = M_[5]; else if (f === 1 && q < 3) c = M_[Math.max(0, Math.round(q) - 1)]; if ((y === 58 || y === 126) && f === 4) c = hiL; pset(x, y, c); }
    rect(0, 48, 319, 55, M_[2]); rect(0, 48, 319, 48, M_[0]); rect(0, 56, 319, 56, M_[5]); for (let x = 0; x < 320; x++) { const a = Math.round(Math.sin(x * 0.42) * 2), b = Math.round(Math.sin(x * 0.42 + 2.1) * 2); pset(x, 52 + a, M_[0]); pset(x, 52 + b, M_[4]); }
    // EL TAPIZ largo: la franja de lana con el barco, las olas, los montes, el sol, árboles bajos, caballos y gente (sin letras)
    const T0 = hex('#c8a878'), T1 = hex('#8a3a30'), T2 = hex('#34566a'), T3 = hex('#5a6e3e'), T4 = hex('#e4cc94'), T5 = hex('#4a2a2a');
    for (const [xa, xb] of [[52, 134], [188, 262]]) { for (let y = 62; y < 90; y++) for (let x = xa; x <= xb; x++) { let c = (x + y) % 2 && h(x, y, 133) > 0.6 ? hex('#b8966a') : T0; if (y < 65 || y > 86) c = (Math.floor(x / 3) + y) % 2 ? T1 : T4; if (y === 65 || y === 86 || y === 62 || y === 89) c = T5; pset(x, y, c); } for (let x = xa; x <= xb; x += 2) { rect(x, 90, x, 92, x % 4 ? T1 : T4); } rect(xa - 3, 59, xb + 3, 60, M_[0]); rect(xa - 3, 61, xb + 3, 61, M_[4]); for (let x = xa + 2; x < xb; x += 9) rect(x, 60, x + 1, 63, T5); }
    const barco = (x, s) => { for (let i = -8; i <= 8; i++) rect(x + i * s, 82 - Math.round((i / 8) ** 4 * 6), x + i * s, 83 - Math.round((i / 8) ** 4 * 4), T5); rect(x - 5, 69, x + 5, 76, T1); for (let i = -5; i <= 5; i += 4) rect(x + i, 69, x + i + 1, 76, T4); rect(x, 67, x, 81, T5); }; barco(74, 1); barco(206, -1);
    for (const [xa, xb] of [[54, 94], [190, 224]]) for (let x = xa; x < xb; x++) pset(x, 84 + Math.round(Math.sin(x * 0.9)), T2);
    for (let k = 0; k < 3; k++) { const x = 100 + k * 9, n = 11 - k % 2 * 3; for (let j = 0; j < n; j++) { const w = (n - j) * 0.55; rect(x - w, 84 - j, x + w, 84 - j, j > n - 4 ? T4 : (j + k) % 4 ? T2 : T3); } } disco(126, 71, 3, T1); disco(126, 71, 1.5, T4);
    for (const x of [230, 245]) { rect(x - 4, 77, x + 3, 80, T5); rect(x + 3, 73, x + 5, 77, T5); for (const i of [-4, -2, 2, 3]) rect(x + i, 81, x + i, 84, T5); rect(x - 1, 72, x, 76, T2); pset(x, 71, T4); }
    // los estantes de la derecha con cuencos, un cuerno, ollas y quesos; ristras de pescado y hierbas colgadas de la viga
    for (const y of [104, 118]) { rect(264, y, 306, y + 1, M_[0]); rect(264, y + 2, 306, y + 2, M_[4]); }
    for (const [x, y, c, w] of [[270, 104, '#a87a4a', 4], [281, 104, '#8a8a94', 4], [292, 104, '#c89a62', 5], [302, 104, '#6a4a34', 3], [272, 118, '#d8b458', 5], [286, 118, '#a87a4a', 4], [298, 118, '#5a5a66', 5]]) { const c1 = hex(c), c2 = b_mezcla(c1, hex('#1e1418'), 0.45); for (let j = 1; j <= w + 1; j++) rect(x - w + (j < 3 ? 1 : 0), y - j, x + w - (j < 3 ? 1 : 0), y - j, c1); rect(x + 1, y - w - 1, x + w, y - 1, c2); rect(x - w, y - w - 1, x + w, y - w - 1, b_mezcla(c1, hex('#ffffff'), 0.3)); }
    // LA PUERTA, entornada, con la luz del día y el monte nevado de fuera
    rect(8, 82, 44, 132, M_[1]); rect(8, 82, 44, 83, M_[0]); rect(43, 84, 44, 132, M_[4]); for (let y = 86; y < 132; y++) for (let x = 12; x < 41; x++) { let c = b_umbral(x, y) < (y - 86) / 40 ? hex('#d4e8f0') : hex('#a0c8e0'); const m = 104 + Math.abs(x - 24) * 0.8; if (y > m) c = y < m + 6 ? hex('#f4f8fc') : hex('#6a7084'); if (y > 119) c = b_umbral(x, y) < 0.5 ? hex('#6a9a4a') : hex('#8ab45c'); pset(x, y, c); }
    for (let y = 86; y < 132; y++) for (let x = 27; x < 42; x++) { const k = (x - 27) % 5; pset(x, y, k === 0 ? M_[4] : k === 1 ? M_[1] : M_[2]); } rect(27, 84, 28, 132, M_[0]); for (const y of [94, 120]) { rect(29, y, 41, y + 1, hi); pset(30, y, hiL); } disco(31, 108, 1.5, hiL);
    // el pie de la pared, en penumbra, y la tierra del rincón
    for (let y = 132; y < 147; y++) for (let x = 0; x < 320; x++) pset(x, y, y < 135 ? M_[y === 132 ? 1 : 3] : b_umbral(x, y) < (y - 134) / 14 ? hex('#6e5038') : hex('#4c362a'));
    // los bancos corridos de las dos bandas, con pieles y cojines, y su frente de tablas
    for (const [xa, xb] of [[48, 138], [182, 319]]) { rect(xa, 133, xb, 136, M_[0]); for (let x = xa; x <= xb; x++) if (h(x >> 2, 1, 134) > 0.7) pset(x, 134, M_[1]); rect(xa, 137, xb, 138, M_[4]); for (let y = 139; y < 147; y++) for (let x = xa; x <= xb; x++) pset(x, y, (x - xa) % 13 === 0 ? M_[5] : h(x >> 2, y, 135) > 0.8 ? M_[4] : M_[3]); for (let x = xa + 6; x < xb; x += 34) { const c = [b_cols('#d8ccb4', '#b0a088'), b_cols('#8a4a3a', '#6a342e'), b_cols('#6a5a4c', '#4c4038')][Math.floor(x / 34) % 3]; for (let i = 0; i < 17; i++) for (let j = 0; j < 7; j++) if (j < 5 + h(i, x, 136) * 3) pset(x + i, 132 + j, j < 2 || h(i, j, 137) > 0.6 ? c[0] : c[1]); } }
    // EL SUELO: tierra pisada con paja, huellas y la alfombra de la luz de la puerta
    const S = b_cols('#a8805a', '#8a6646', '#6e5038', '#543c2e', '#3c2a24'); for (let y = 147; y < 180; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot((x - 160) / 150, (y - 158) / 42), n = h(x >> 1, y, 138), m = Math.sin(x * 0.07 + y * 0.3) + Math.sin(x * 0.023 - y * 0.17 + 2); pset(x, y, S[Math.max(0, Math.min(4, Math.round(0.4 + d * 2.4 + (n > 0.9 ? 1 : n < 0.08 ? -1 : 0) - m * 0.3 + (b_umbral(x, y) - 0.5) * 0.9)))]); }
    for (let k = 0; k < 190; k++) { const x = Math.round(h(k, 1, 139) * 318), y = 149 + Math.round(h(k, 2, 139) * 30), l = 2 + Math.round(h(k, 3, 139) * 4), s = h(k, 4, 139) > 0.5 ? 1 : -1; linea(x, y, x + l, y + s * (l > 4 ? 1 : 0), k % 3 ? hex('#c8a45a') : hex('#8a6a3a')); }
    // EL HOGAR LARGO: la cama de piedras, la ceniza y los leños
    const [fx, fy] = B_FUEGO; for (let x = fx - 27; x <= fx + 27; x++) for (let y = fy - 7; y <= fy + 5; y++) if (((x - fx) / 27) ** 2 + ((y - fy + 1) / 6) ** 2 < 1) pset(x, y, h(x, y, 140) > 0.6 ? hex('#5a4a48') : hex('#3a2c30'));
    for (let k = 0; k < 20; k++) { const a = k / 20 * 6.283, x = Math.round(fx + Math.cos(a) * 26), y = Math.round(fy + Math.sin(a) * 5 + 2); if (Math.sin(a) < 0.1) b_roca(R, x, y, 9, 5, k + 60, { sombra: false }); }
    for (const [xa, ya, xb, yb] of [[146, 161, 170, 156], [150, 156, 174, 161], [152, 160, 168, 160]]) for (let j = 0; j < 3; j++) linea(xa, ya - j, xb, yb - j, [M_[5], M_[3], M_[1]][j]);
    // LOS POSTES tallados: dos detrás (del fondo) y la base de piedra
    for (const [x, w, y1] of [[46, 5, 148], [140, 4, 147], [180, 4, 147], [262, 5, 148]]) { for (let y = 44; y < y1; y++) for (let i = 0; i < w * 2; i++) { const u = i / (w * 2 - 1); let c = u < 0.18 ? M_[0] : u < 0.5 ? M_[1] : u < 0.82 ? M_[2] : M_[4]; const tr = Math.sin(y * 0.38 + (i - w) * 0.8), tr2 = Math.sin(y * 0.38 - (i - w) * 0.8); if (y > 92 && y < 126 && i > 1 && i < w * 2 - 2) c = tr > 0.75 ? M_[0] : tr2 > 0.75 ? M_[1] : M_[4]; if (y === 90 || y === 91 || y === 126 || y === 127) c = M_[u < 0.7 ? 0 : 2]; pset(x - w + i, y, c); } rect(x - w - 3, 42, x + w + 2, 47, M_[1]); rect(x - w - 3, 42, x + w + 2, 42, M_[0]); rect(x - w - 1, y1 - 2, x + w, y1, hex('#6a6670')); rect(x - w - 1, y1 - 2, x + w, y1 - 2, hex('#a09ca0')); }
    // el pescado seco y las hierbas que cuelgan de la viga (fijos los de los lados)
    for (let k = 0; k < 5; k++) { const x = 56 + k * 8; rect(x, 34, x, 37, hex('#8a7050')); for (let j = 0; j < 9; j++) rect(x - (j < 6 ? 1 : 0), 38 + j, x + (j < 5 ? 1 : 0), 38 + j, j % 3 ? hex('#a8906a') : hex('#c8b088')); pset(x - 2, 47, hex('#a8906a')); pset(x + 2, 47, hex('#a8906a')); }
    for (const x of [204, 220, 236]) { rect(x, 34, x, 38, hex('#8a7050')); for (let k = 0; k < 16; k++) pset(x - 3 + Math.round(h(k, x, 141) * 6), 38 + Math.round(h(k, x, 142) * 8), k % 2 ? hex('#6a7a44') : hex('#8a8a50')); }
    // la cuba de cerveza, el arcón y la rueca en las esquinas, en primer término
    b_barril(R, 20, 172, 26, 30); b_barril(R, 298, 168, 18, 20); rect(14, 138, 26, 142, hex('#a87a4a')); rect(14, 138, 26, 138, hex('#c89a62'));
  });
}

// las llamas: lenguas que bailan (x el centro, y la base, w el ancho, al la altura)
function b_llamas(R, x, y, w, al, t, sem = 0) {
  const F = b_cols('#fff6c8', '#ffd860', '#ff9a30', '#e05a24', '#9a3020'); for (let i = -w; i <= w; i++) { const u = i / w, a = al * (1 - u * u) * (0.5 + 0.28 * Math.sin(i * 0.8 + t * 9 + sem) + 0.22 * Math.sin(i * 0.37 - t * 13 + sem * 2) + 0.24 * Math.sin(t * 5.3 + i * 0.2)); for (let j = 0; j < a; j++) { const v = j / al + Math.abs(u) * 0.55 + (b_umbral(x + i, y - j) - 0.5) * 0.16; R.pset(x + i + Math.round(Math.sin(j * 0.4 + t * 7) * j / al * 1.6), y - j, F[v < 0.2 ? 0 : v < 0.42 ? 1 : v < 0.66 ? 2 : v < 0.86 ? 3 : 4]); } }
}

function b_verde_cerca(R, t, o) {
  const B = R.buf, [fx, fy] = B_FUEGO; R.copiar(b_salonFijo(R).b);
  // por la puerta: la gaviota que pasa y la nieve de fuera (recortada a su hueco)
  R.recorte([12, 86, 26, 131]); const gx = Math.round(8 + (t * 6) % 26); R.linea(gx - 2, 93, gx, 94, hex('#4a5060')); R.linea(gx, 94, gx + 2, 93, hex('#4a5060')); R.recorte(null);
  // el resplandor del fuego que late, el haz de la lucera y la penumbra de los rincones, en una sola pasada
  const la = 0.9 + 0.07 * Math.sin(t * 7.3) + 0.05 * Math.sin(t * 11.9), cal = hex('#ff9a48'), osc = hex('#120c16'), dia = hex('#d4e8f0');
  for (let y = 18; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, d = Math.hypot((x - fx) / 1.25, (y - 146) * 1.05), u = b_umbral(x, y); let g = Math.floor(b_01((1 - d / (118 * la)) * 1.15) * 6 + u) / 6; if (g > 0) B[i] = b_mezcla(B[i], cal, g * 0.3); const s = Math.floor(b_01((d - 92) / 110) * 5 + u) / 5; if (s > 0) B[i] = b_mezcla(B[i], osc, s * 0.42); const hz = 13 + (y - 17) * 0.14; const dh = hz - Math.abs(x - fx - (y - 17) * 0.05); if (y < 144 && dh > 0) B[i] = b_mezcla(B[i], dia, (dh < 3 ? 0.07 : 0.13) * (1 - y / 190)); }
  // los vecinos sentados al fondo, a la luz del fuego
  const f = (x) => b_01(1.1 - Math.abs(x - fx) / 130) * la; [[62, 0, 1], [80, 1, 1], [101, 2, 1], [122, 3, 1], [198, 4, -1], [216, 5, -1], [235, 6, -1], [250, 7, -1]].forEach(([x, k, d]) => b_sentado(R, x, 146, t, k, d, f(x)));
  // el caldero de hierro, colgado de su cadena, que se mece y echa vapor
  const m = Math.sin(t * 0.9) * 1.6, cx = Math.round(fx + m); for (let y = 17; y < 116; y++) R.pset(Math.round(fx + m * (y - 17) / 100), y, y % 3 ? hex('#5a5a66') : hex('#2a2a34')); R.linea(cx, 115, cx - 9, 124, hex('#5a5a66')); R.linea(cx, 115, cx + 9, 124, hex('#5a5a66'));
  for (let j = 0; j < 14; j++) { const w = j < 2 ? 10 : 11 * Math.sqrt(1 - ((j - 3) / 12) ** 2); for (let i = -Math.round(w); i <= w; i++) R.pset(cx + i, 123 + j, j === 0 ? hex('#8a8a96') : j === 1 ? hex('#3a3a46') : j > 9 ? (b_umbral(cx + i, j) < 0.6 ? hex('#a84e2c') : hex('#4a2c30')) : i < -w * 0.5 ? hex('#5c5c6a') : i > w * 0.6 ? hex('#1e1e28') : hex('#30303c')); }
  b_humo(R, cx, 121, t * 1.3, 7, 34, 0.15, b_cols('#e8dcc8', '#c0aea0', '#8a7a78'));
  b_llamas(R, fx, fy - 2, 14, 25, t); b_llamas(R, fx - 9, fy - 1, 6, 12, t, 3); b_llamas(R, fx + 10, fy - 1, 6, 13, t, 5);
  for (let k = 0; k < 14; k++) { const u = (t * 0.45 + h(k, 1, 143)) % 1; R.pset(Math.round(fx + (h(k, 2, 143) - 0.5) * 22 + Math.sin(u * 8 + k) * 4), Math.round(148 - u * 74), u < 0.5 ? hex('#ffd860') : hex('#e05a24')); }
  for (let k = 0; k < 16; k++) { const y = 20 + ((h(k, 3, 144) * 110 + t * 3) % 112); R.pset(Math.round(fx + (h(k, 4, 144) - 0.5) * 30 + Math.sin(t * 0.6 + k) * 4), Math.round(y), hex('#e8e4d4')); }
  // el humo que se queda bajo el techo y sale por la lucera
  for (let k = 0; k < 5; k++) { const x = ((h(k, 5, 145) * 380 + t * 5) % 380) - 40, y = 30 + k * 4; for (let i = -26; i < 26; i++) for (let j = -3; j < 3; j++) { const xx = Math.round(x + i), yy = Math.round(y + j + Math.sin(i * 0.12 + t * 0.4) * 2); if (xx >= 0 && xx < 320 && !b_quieta(xx, yy) && b_umbral(xx, yy) < 0.4 * (1 - Math.abs(i) / 26)) B[yy * 320 + xx] = b_mezcla(B[yy * 320 + xx], hex('#b0a098'), 0.3); } }
  // el perro dormido junto al fuego, que respira
  const r = Math.sin(t * 1.6) > 0 ? 1 : 0, p = b_cols('#c8b49a', '#8a7a6c', '#e8dcc4', '#2a1e1e'); b_ovalo(R, 84, 171, 13.2, 6.4 + r * 0.6, p[3]); b_ovalo(R, 98, 172, 6.2, 4.8, p[3]); b_ovalo(R, 84, 171, 12, 5 + r * 0.6, p[0]); b_ovalo(R, 86, 173, 10, 3.4, p[1]); for (let i = 0; i < 9; i++) R.pset(78 + i * 2, 167 - r + (i % 3 ? 0 : 1), p[2]); b_ovalo(R, 98, 172, 5, 3.6, p[0]); R.rect(100, 173, 104, 174, p[0]); R.pset(104, 173, p[3]); R.rect(97, 171, 98, 171, p[3]); R.rect(94, 169, 96, 173, p[1]); // las orejas caídas, el hocico, las patas estiradas y el rabo, que se mueve en sueños
  R.rect(94, 168, 97, 172, p[3]); R.rect(94, 168, 96, 171, p[1]); R.rect(102, 172, 105, 175, p[3]); R.rect(101, 173, 104, 174, p[2]); R.rect(104, 173, 105, 173, p[3]); for (const [xa, xb] of [[90, 101], [70, 79]]) { R.rect(xa, 175, xb, 178, p[3]); R.rect(xa + 1, 176, xb - 1, 177, p[0]); R.pset(xb - 1, 177, p[1]); }
  for (let i = 0; i < 7; i++) for (let j = 0; j < 2; j++) R.pset(72 + j - Math.round(Math.sin(i * 0.5) * 3), 173 - i + (i > 4 && Math.sin(t * 3) > 0.6 ? 1 : 0), j ? p[1] : p[0]); for (let i = -14; i < 20; i++) if (b_umbral(86 + i, 176) < 0.7) R.pset(86 + i, 177, hex('#2e2020'));
  return { suelo: 156, libre: [100, 138], vecinos: [186, 254], fuego: [fx, fy], caldero: [cx, 123], puerta: [8, 82, 44, 132], banco: 133 };
}

function b_verdeCercaDelante(R, t) {   // las piedras de delante del hogar y las chispas
  const [fx, fy] = B_FUEGO; for (let k = 0; k < 9; k++) { const a = 0.35 + k / 8 * 2.44, x = Math.round(fx + Math.cos(a) * 26), y = Math.round(fy + Math.sin(a) * 5 + 3); b_roca(R, x, y, 10, 6, k + 80, { sombraCol: '#2e2020' }); }
  for (let k = 0; k < 5; k++) { const u = (t * 0.6 + h(k, 1, 146)) % 1; R.pset(Math.round(fx + (h(k, 2, 146) - 0.5) * 30 + u * 6), Math.round(152 - u * 40), hex('#ffb040')); }
}

// pinta fn() en un búfer aparte y lo vuelca en la caja [x0, y0, x1, y1] velado hacia col: v 0 entero, 1 borrado del todo
let b_tmp = null;

function b_velado(R, v, col, [x0, y0, x1, y1], fn) {
  if (v <= 0.02) { fn(); return; } if (v >= 0.98) return; b_tmp ??= R.nuevo(); const T_ = b_tmp, prev = R.usar(T_); x0 = Math.max(0, Math.round(x0)); y0 = Math.max(0, Math.round(y0)); x1 = Math.min(319, Math.round(x1)); y1 = Math.min(179, Math.round(y1));
  T_.fill(0); fn(); R.usar(prev); const B = R.buf;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const c = T_[y * 320 + x]; if (c && b_umbral(x, y) < 1.6 - v * 1.6) B[y * 320 + x] = b_mezcla(c, col, Math.min(0.92, v * 1.15)); }
}

// un barco de la flota, de cualquier tamaño: x el centro, y la flotación, w la eslora; se mece con su propia fase; a partir de
// w 26 lleva gente, y de 34, vacas y ovejas que asoman por la borda; k elige la vela (roja, azul o cruda, a rayas o lisa)
function b_navio(R, x, y, w, t, k, tn, dir = 1) {
  const fa = k * 1.7, su = Math.sin(t * 1.2 + fa) * w * 0.05, ca = Math.sin(t * 1.2 + fa + 1) * 0.11, off = (xx) => Math.round(su + (xx - x) * ca), P = B_CASCO.map(tn), m = w / 2, al = w * 0.16;
  const mas = Math.round(w * 0.72), mx = x + dir * w * 0.02, om = off(mx);
  if (w < 12) { // de lejos: el casco y la vela en unos pocos píxeles
    for (let i = -m; i <= m; i++) R.pset(x + i, y + off(x + i) - (Math.abs(i) > m - 1.5 ? 1 : 0), P[3]); R.rect(mx, y - mas + om, mx, y - 1 + om, P[4]); const c = tn(hex(['#c8604a', '#e4d8b8', '#8aa0b0'][k % 3])), c2 = tn(hex('#f0e4c8')); for (let j = 1; j < mas * 0.72; j++) for (let i = -Math.round(w * 0.3); i <= w * 0.3; i++) R.pset(mx + i, y - mas + j + om, k % 2 && (i & 1) ? c2 : c); return; }
  for (let i = Math.round(-m * 0.86); i < m * 0.86; i++) { const yy = Math.round(y - al - 1 + off(x + i)); R.rect(x + i, yy, x + i, yy + 2, P[4]); }
  R.rect(mx, y - mas + om, mx + (w > 40 ? 1 : 0), y - al * 0.6 + om, P[2]); const jr = tn(hex('#6a5444')); if (w > 26) R.linea(mx, y - mas + om, x + dir * m * 0.95, y - al * 1.6 + off(x + dir * m), jr); if (w > 26) R.linea(mx, y - mas + om, x - dir * m * 0.95, y - al * 1.6 + off(x - dir * m), jr);
  const L = k % 3 === 2 ? (c) => tn(b_mezcla(c, hex('#4a7088'), (c & 255) > (((c >> 16) & 255) + 60) ? 0.75 : 0.05)) : tn; b_vela(R, mx + dir * 1, Math.round(y - mas + 2), Math.round(y - al - w * 0.1), w * (w < 26 ? 0.34 : 0.29), w * (w < 26 ? 0.37 : 0.32), t + k, { franjas: k % 4 === 1 ? 0 : w > 30 ? 7 : 5, tn: L, off: () => om, viento: Math.min(1, w / 40) });
  R.linea(mx - w * 0.31, y - mas + 1 + om, mx + w * 0.33, y - mas + 1 + om, P[1]);
  if (w > 20) { const s = Math.max(1, Math.round(w / 26)); for (let i = 0; i < Math.round(w / 9); i++) { const g = (i / Math.round(w / 9 - 0.01) - 0.42) * w * 0.72, xx = Math.round(x + g), yy = Math.round(y - al + off(xx)); const an = w >= 34 && i % 3 === 1;
    if (an) { const c = tn(hex(['#7a5238', '#e8dec8', '#3e3438'][(i + k) % 3])); R.rect(xx - s - 1, yy - s * 1.4, xx + s + 1, yy, c); R.rect(xx + s + 1, yy - s * 2.2, xx + s * 2 + 1, yy - s, c); R.pset(xx + s * 2 + 1, yy - s * 2, tn(hex('#2a2024'))); }
    else { const c = tn(hex(['#8a4a3a', '#4a6a7a', '#7a6a3a', '#5a4a6a'][(i + k) % 4])); R.rect(xx, yy - s, xx + s, yy, c); R.rect(xx, yy - s * 2 - (w > 40 ? 1 : 0), xx + s, yy - s - 1, tn(hex('#e8b890'))); R.rect(xx, yy - s * 2 - (w > 40 ? 1 : 0), xx + s, yy - s * 2 - (w > 40 ? 1 : 0), tn(hex(['#c8803a', '#5a3a26', '#e0c070'][(i + k) % 3]))); } } }
  b_casco(R, { x0: x - m, x1: x + m, cx: x, borda: (xx) => y - al + off(xx) - al * 1.15 * Math.abs((xx - x) / m) ** 5, quilla: (xx) => { const u = Math.abs((xx - x) / m); return y + 1 + off(xx) - (u < 0.66 ? 0 : al * 1.9 * ((u - 0.66) / 0.34) ** 1.9); }, n: Math.max(2, Math.round(w / 11)) }, { tn });
  for (const e of [-1, 1]) { const xe = x + e * m; for (let j = 0; j < al * 2.3; j++) R.pset(xe - e * (j < al * 0.5 ? 0 : 0) + e * Math.sin(j / (al * 2.3) * 3.1) * w * 0.025, y - al * 0.9 - j + off(xe), e * dir > 0 ? P[1] : P[3]); }
  for (let i = -m; i <= m; i++) { const xx = Math.round(x + i), u = Math.abs(i / m); if (u < 0.75 && h(xx >> 1, Math.floor(t * 4) + k, 150) > 0.4) R.pset(xx, y + 1 + off(xx), tn(hex('#f4ece8'))); }
  const pr = x + dir * m; for (let i = 0; i < w * 0.22; i++) { const u = (h(i, k, 151) + t * 1.3) % 1; R.pset(Math.round(pr + dir * (u * w * 0.12) - dir * w * 0.1), Math.round(y - Math.sin(u * 3.14) * w * 0.11 * h(i, 2, 151) + off(pr) * 0.5), tn(hex('#fff4f0'))); }
}

// el lomo de una ola larga que cruza la pantalla: tapa lo que hay detrás (los cascos se hunden en los senos), con su cresta
// clara, espuma donde rompe y el cuerpo que se funde con el mar; y0 la fila media, a la altura, g lo que baja
function b_lomo(R, t, P, y0, a, g, sem, x0 = 0, x1 = 319) {
  const f = 1.6 / Math.max(3, a), yN = (x) => y0 + a * Math.sin(x * 0.045 * f * 3 - t * 1.1 + sem) + a * 0.5 * Math.sin(x * 0.11 * f * 3 + t * 0.7 + sem * 2);
  for (let x = x0; x <= x1; x++) { const yn = yN(x), sl = yN(x + 2) - yn, cr = yn < y0 - a * 0.35; for (let j = 0; j < g; j++) { const y = Math.round(yn) + j, u = j / g; if (u > 0.35 && b_umbral(x, y) < (u - 0.35) * 1.6) continue; const n = h((x + Math.floor(t * 9)) >> 2, y, sem + 152);
    let c = j === 0 ? (cr ? P[6] : P[4]) : j < 3 ? (cr && n > 0.45 ? P[6] : sl < 0 ? P[4] : P[1]) : sl < 0 ? (b_umbral(x, y) < 0.5 ? P[1] : P[2]) : (b_umbral(x, y) < 0.5 ? P[3] : P[2]); if (j > 2 && n > 0.95) c = P[4]; else if (j > 2 && n < 0.08) c = P[5]; if (cr && j < g * 0.6 && Math.sin(x * 0.5 + j * 1.3 - t * 3) > 0.86) c = P[6]; R.pset(x, y, c); }
    if (cr && h(x >> 1, Math.floor(t * 6), sem + 153) > 0.8) R.pset(x - 2, Math.round(yn) - 1 - (x & 1), P[7]); }
}

// los veinticinco barcos (los que de verdad cuentan las crónicas): [x, y, eslora, se pierde (orden) o 0]; se pierden once
const B_FLOTA = [[58, 74, 9, 1], [92, 73, 8, 3], [126, 74, 9, 6], [166, 73, 9, 0], [206, 74, 10, 0], [262, 74, 9, 0], [30, 81, 13, 2], [76, 82, 14, 4], [112, 80, 13, 8], [150, 82, 15, 0], [190, 81, 14, 0], [232, 82, 15, 0], [292, 82, 14, 0],
  [20, 92, 21, 5], [60, 93, 22, 7], [102, 92, 21, 10], [148, 94, 23, 0], [204, 92, 22, 0], [256, 94, 24, 0], [38, 108, 33, 9], [92, 111, 34, 11], [172, 110, 35, 0], [236, 112, 36, 0], [128, 137, 54, 0], [262, 142, 58, 0]];

function b_acantilado(R) {
  return b_capa(R, 'acantilado', () => { // la hierba de arriba y el corte de granito con repisas, líquenes y guano, que cae al mar por la derecha
    const bor = (y) => 106 + (y - 158) * 1.2 + Math.sin(y * 0.6) * 3 + (h(y >> 2, 1, 160) - 0.5) * 7; for (let y = 163; y < 180; y++) for (let x = 0; x < bor(y); x++) { const k = Math.floor((x + (y >> 2) * 3) / 9), n = h(k, y >> 2, 161), d = bor(y) - x; let q = 2 + (n - 0.5) * 2.4 + (b_umbral(x, y) - 0.5) + (d < 3 ? -1.4 : 0) + ((x + (y >> 2) * 3) % 9 === 0 ? 1.6 : 0) + (y % 5 === 0 ? 0.7 : 0); R.pset(x, y, b_mezcla(B_GRAN[Math.max(0, Math.min(5, Math.round(q)))], hex('#6a4a68'), 0.12)); if (h(x >> 1, y, 162) > 0.95) R.pset(x, y, hex('#b0884a')); }
    b_prado(R, (x) => 164 + Math.sin(x * 0.07) * 1.6 - Math.max(0, 26 - x) * 0.14 + Math.max(0, x - 96) * 0.12, b_cols('#d8c87c', '#a8a85c', '#7c8850', '#586a48', '#3e4c40'), 163, { x1: 92, hasta: 178, flores: 0.8, matas: 90 }); b_roca(R, 16, 178, 34, 14, 14); b_roca(R, 82, 180, 24, 9, 15); });
}

// un frailecillo de pie en el borde: se balancea, gira la cabeza y aletea a ratos
function b_frailecillo(R, x, y, t, k) {
  const N = hex('#241c2a'), W = hex('#f4ece4'), O_ = hex('#f0803a'), d = Math.sin(t * 0.7 + k * 2) > 0 ? 1 : -1, a = Math.sin(t * 0.9 + k * 3) > 0.8 && Math.sin(t * 22) > 0; R.rect(x - 2, y - 6, x + 2, y - 1, N); R.rect(x - 1 + (d > 0 ? 0 : 0), y - 5, x + 1, y - 1, W); R.rect(x - 2, y - 9, x + 2, y - 7, N); R.rect(x + (d > 0 ? 0 : -2), y - 9, x + (d > 0 ? 2 : 0), y - 8, W); R.pset(x + d, y - 9, N); R.rect(x + (d > 0 ? 3 : -4), y - 8, x + (d > 0 ? 4 : -3), y - 7, O_); R.pset(x + d * 3, y - 8, hex('#f8d060')); R.pset(x - 1, y, O_); R.pset(x + 1, y, O_); if (a) { R.linea(x - 3, y - 5, x - 6, y - 8, N); R.linea(x + 3, y - 5, x + 6, y - 8, N); }
}

function b_flota_general(R, t, o) {
  const hor = 68, F = b_cieloFijo(R, 'tarde', hor).b, P = b_pal('tarde').mar, tn = b_tinte('tarde'), pi = b_01(o.pierde ?? 0), nie = hex('#c49c9c'), B = R.buf; R.copiar(F); b_nubes(R, t, hor, 'tarde', F, { viento: 2.2 });
  // los rayos bajos del sol entre las nubes
  for (let y = 24; y < hor; y++) for (let x = 120; x < 300; x++) { if (b_quieta(x, y)) continue; const a = Math.atan2(y - 55, x - 214); if (Math.sin(a * 15 + t * 0.3) + Math.sin(a * 6 - t * 0.2) > 0.95) B[y * 320 + x] = b_mezcla(B[y * 320 + x], hex('#ffe0a0'), 0.2); }
  b_marPinta(R, b_marPrep(t, hor, 'tarde', { fuerza: 1, sol: 214, viento: 2, velocidad: 1.25 }), hor, 180);
  // la bruma de levante, que crece con o.pierde y se traga a los rezagados; las olas largas entre fila y fila
  const bruma = (y0, y1, f) => { const tope = 40 + pi * 190; for (let y = y0; y < y1; y++) for (let x = 0; x < Math.min(319, tope + 40); x++) { const v = b_01((tope - x + 28 * Math.sin(y * 0.16 + t * 0.35 + x * 0.02) + 14 * Math.sin(x * 0.09 - t * 0.5 + y * 0.3)) / 90) * Math.sin(b_01((y - y0) / (y1 - y0)) * Math.PI) ** 0.6 * f, q = Math.floor(v * 6 + b_umbral(x, y)) / 6; if (q > 0 && !b_quieta(x, y)) B[y * 320 + x] = b_mezcla(B[y * 320 + x], nie, Math.min(0.85, q)); } };
  bruma(46, 92, 0.35 + pi * 0.55);
  let fila = 0; const filas = [[78, 1.2, 6, 1], [87, 2, 8, 2], [101, 3, 10, 3], [121, 4.4, 14, 4]];
  for (const [x0, y, w, p] of B_FLOTA) {
    while (fila < filas.length && y > filas[fila][0]) { const [yy, a, g, s] = filas[fila]; b_lomo(R, t, P, yy, a, g, s); if (fila === 1) bruma(70, 106, pi * 0.7); if (fila === 2) bruma(82, 126, pi * 0.62); fila++; }
    const v = p ? b_suave((pi * 1.75 - p * 0.068) * 1.15) : 0, x = Math.round(x0 - v * w * 0.9 + Math.sin(t * 0.25 + x0) * 2 + (p ? 0 : pi * 6)), k = (x0 * 7 + y) % 11;
    b_velado(R, v, nie, [x - w, y - w, x + w, y + w * 0.3], () => b_navio(R, x, y, w, t, k, tn));
  }
  b_lomo(R, t, P, 146, 5.5, 20, 5); b_lomo(R, t, P, 166, 6, 16, 6);
  b_gaviotas(R, t, 7, 26, 120, tn, 7);
  // el borde del acantilado, la espuma que sube del rompiente y los frailecillos
  for (let k = 0; k < 70; k++) { const u = (t * 0.42 + h(k, 1, 164) * 0.25) % 1, x = 116 + h(k, 2, 164) * 26, a = h(k, 3, 164); if (u < 0.6) R.pset(Math.round(x + u * 10), Math.round(180 - Math.sin(u / 0.6 * 3.14) * (6 + a * 26)), hex(k % 3 ? '#f4e4dc' : '#ffffff')); }
  b_blit(R, b_acantilado(R).b); b_frailecillo(R, 104, 166, t, 0); b_frailecillo(R, 94, 165, t, 1); b_frailecillo(R, 112, 168, t, 2);
  return { suelo: 172, libre: [14, 78], horizonte: hor, sol: [214, 55], quedan: 14 };
}

function b_flotaGeneralDelante(R, t) { b_briznas(R, t, b_brz('flotaG', () => b_siembra(34, -2, 108, 174, 183, 9, 165)), b_cols('#e4cc80', '#b4ac5c', '#7c8850', '#4c5c44'), 1.7); }

// FLOTA · cerca: la cubierta de un barco, de través. Cuánto baja en la columna x, la regala de allá y la de acá
const b_cubMece = (t) => (x) => Math.round(Math.sin(t * 1.1) * 3 + Math.sin(t * 1.1 + 1.2) * 2.8 * (x - 160) / 160);

const b_regLejos = (x) => 113 - 12 * ((x - 160) / 160) ** 2, b_regCerca = (x) => 135 - 9 * ((x - 160) / 160) ** 2;

function b_cubiertaFlota(R) {
  return b_capa(R, 'cubiertaFlota', () => { const tn = b_tinte('tarde'), P = B_CASCO.map(tn), { pset, rect, linea } = R, hi = tn(hex('#34343e'));
    for (let x = 0; x < 320; x++) { const a = Math.round(b_regLejos(x)), d0 = a + 13; for (let y = a - 3; y < 156; y++) { let c; const d = y - a;
      if (d < 0) c = d === -3 ? P[0] : d === -2 ? P[1] : P[3]; else if (y < d0) { const k = Math.floor(d / 4), n = h((x + k * 23) >> 3, y, 170); c = d % 4 === 0 ? P[2] : d % 4 === 3 ? P[5] : n > 0.85 ? P[4] : P[3]; if (d % 4 === 1 && (x + k * 5) % 13 === 0) c = hi; }
      else { const dd = y - 96, r = (x - 160) / dd * 3.4 + 100, k = Math.floor(r), f = r - k, n = h(k, y >> 1, 171); const yy = Math.floor((y - d0) / 5), fy = (y - d0) % 5; const w = h((x + yy * 41) >> 3, y, 172); c = fy === 4 ? P[4] : fy === 0 ? P[0] : w > 0.86 ? P[3] : w < 0.1 ? P[0] : P[b_umbral(x, y) < 0.65 ? 1 : 2]; if ((x + yy * 41) % 67 === 0) c = P[4]; if (y - d0 < 4 && b_umbral(x, y) < 0.8 - (y - d0) * 0.2) c = P[4]; }
      pset(x, y, c); } }
    // las cuadernas y las cabillas de la banda de allá
    for (let x = 12; x < 320; x += 28) { const a = Math.round(b_regLejos(x)); for (let y = a - 6; y < a + 15; y++) { pset(x, y, P[0]); pset(x + 1, y, P[1]); pset(x + 2, y, P[1]); pset(x + 3, y, P[4]); } }
    // la paja esparcida debajo de los animales
    for (let k = 0; k < 420; k++) { const x = Math.round(112 + h(k, 1, 173) * 158), y = Math.round(130 + h(k, 2, 173) ** 1.2 * 16); linea(x, y, x + 2 + (k % 3), y + (k % 2 ? 1 : 0), tn(hex(['#e8cc78', '#d8b458', '#a8843c'][k % 3]))); }
    // la tienda de cuero del fondo, a franjas, con su cumbrera de astas cruzadas: el abrigo de la familia
    for (let y = 84; y < 125; y++) { const u = (y - 84) / 41, xa = Math.round(56 - u * 18), xb = Math.round(96 + u * 18); for (let x = xa; x <= xb; x++) { const v = (x - xa) / (xb - xa), fr = Math.floor(v * 8), pl = Math.sin(v * 26 + u * 2); let c = fr % 2 ? ['#8a5a44', '#a06c50', '#b88060'][pl > 0.4 ? 2 : pl > -0.4 ? 1 : 0] : ['#b09870', '#c8b088', '#dcc8a0'][pl > 0.4 ? 2 : pl > -0.4 ? 1 : 0]; if (Math.abs(v - 0.5) < 0.2 * u && u > 0.18) c = '#3a2a2c'; c = tn(hex(c)); if (x === xa || x === xb || y === 84) c = P[4]; pset(x, y, c); } }
    linea(52, 78, 60, 92, P[1]); linea(60, 78, 52, 92, P[2]); linea(92, 78, 100, 92, P[1]); linea(100, 78, 92, 92, P[2]); rect(54, 83, 98, 84, P[0]);
    // la carga de popa: fardos, barriles, la rueca, el arado de madera y el caldero
    b_fardo(R, 14, 128, 26, 20, 1, tn); b_fardo(R, 30, 132, 20, 13, 0, tn); b_barril(R, 8, 138, 16, 17, tn); b_barril(R, 307, 134, 17, 20, tn); b_fardo(R, 292, 124, 16, 13, 2, tn);
    // el pesebre con heno
    rect(146, 121, 162, 129, P[2]); rect(146, 121, 162, 121, P[0]); rect(146, 129, 162, 129, P[4]); for (let x = 145; x < 164; x++) { const a = 3 + Math.round(h(x, 1, 174) * 4); for (let j = 0; j < a; j++) pset(x, 121 - j, tn(hex(j === a - 1 ? '#f0d888' : h(x, j, 175) > 0.5 ? '#d8b458' : '#a8843c'))); }
  });
}

function b_flota_cerca(R, t, o) {
  const hor = 80, F = b_cieloFijo(R, 'tarde', hor).b, P = b_pal('tarde').mar, tn = b_tinte('tarde'), off = b_cubMece(t), C_ = B_CASCO.map(tn), hz = (x) => Math.round(-off(x) * 0.6); R.copiar(F); b_nubes(R, t, hor, 'tarde', F, { viento: 2.4 });
  b_marPinta(R, b_marPrep(t, hor, 'tarde', { fuerza: 1, sol: 214, viento: 2, velocidad: 1.3 }), hor, 132);
  // los otros barcos, que asoman y se hunden entre las olas
  b_navio(R, 128, 86, 17, t, 1, tn); b_navio(R, 286, 87, 20, t, 6, tn); b_lomo(R, t, P, 91, 3, 9, 7); b_navio(R, 24 + Math.sin(t * 0.3) * 4, 98, 40, t, 3, tn); b_navio(R, 246 + Math.sin(t * 0.25) * 4, 95, 30, t, 8, tn); b_lomo(R, t, P, 102, 5, 14, 8); b_lomo(R, t, P, 114, 6, 14, 9);
  b_gaviotas(R, t, 5, 28, 90, tn, 9);
  b_blitMece(R, b_cubiertaFlota(R).b, off, 70, 156);
  // el mástil, la jarcia y la vela arrizada
  const mx = 204, om = off(mx); for (let y = 18; y < 134; y++) for (let i = -3; i <= 3; i++) R.pset(mx + i, y + om, i < -2 ? C_[0] : i < 0 ? C_[1] : i < 2 ? C_[2] : C_[4]); for (const y of [92, 96, 100]) R.rect(mx - 4, y + om, mx + 4, y + 1 + om, tn(hex(y === 96 ? '#a08058' : '#c8a878')));
  const jar = tn(hex('#9a7e58')), jarS = tn(hex('#4a3a34')); for (const x of [112, 132, 268, 292]) R.linea(mx, 20 + om, x, b_regLejos(x) - 3 + off(x), (a, b, k) => (k % 3 ? jar : jarS));
  b_vela(R, mx + 2, 28, 80, 57, 60, t * 1.3, { franjas: 9, tn, off: () => om, viento: 1.5 }); for (let x = mx - 61; x <= mx + 65; x++) { const y = 25 + om; R.pset(x, y, C_[0]); R.pset(x, y + 1, C_[1]); R.pset(x, y + 2, C_[4]); if ((x - mx) % 9 === 0) R.rect(x, y, x + 1, y + 3, tn(hex('#d8c49a'))); }
  b_cabo(R, mx - 58, 78 + om, 116, 108 + off(116), 4, jar, jarS); b_cabo(R, mx + 62, 78 + om, 284, 106 + off(284), 4, jar, jarS);
  // el farol y el odre que se balancean colgados del palo
  const ba = Math.sin(t * 1.1 + 0.6) * 5; R.linea(mx - 3, 84 + om, mx - 12 + ba, 98 + om, jarS); b_ovalo(R, mx - 12 + ba, 103 + om, 4, 5.5, tn(hex('#8a5a3c'))); b_ovalo(R, mx - 13 + ba, 102 + om, 2, 3.5, tn(hex('#b07a54')));
  // las vacas y las ovejas, atadas a la regala; se cambian de peso con el balanceo
  const cu = tn(hex('#c8a878')), cu2 = tn(hex('#7a5a3a')); for (const [x, y, p, d] of [[130, 134, 0, 1], [176, 135, 1, -1]]) { c_vaca(R, x, y + off(x), t + p, { pal: p, dir: d, come: p === 0 && Math.sin(t * 0.8) > 0 }); }
  for (const [x, y, d, p] of [[224, 133, 1, 0], [243, 137, -1, 1], [260, 133, -1, 0]]) c_oveja(R, x, y + off(x) - (Math.sin(t * 2.2 + x) > 0.93 ? 1 : 0), t + x, { dir: d, pal: p });
  b_cabo(R, 141, 123 + off(141), 152, 108 + off(152), 2, cu, cu2); b_cabo(R, 165, 124 + off(165), 157, 109 + off(157), 2, cu, cu2); for (const [x, xr] of [[231, 240], [236, 244], [253, 262]]) b_cabo(R, x, 125 + off(x), xr, b_regLejos(xr) - 1 + off(xr), 2, cu, cu2);
  b_flotaCercaDelante(R, t, { ...o, manta: false });
  const fam = [[50, 131], [68, 132], [86, 131]].map(([x, y]) => [x, y + off(x + 7)]); return { suelo: 136 + off(160), en: (x) => 136 + off(x + 7), libre: [268, 292], familia: fam, vacas: [[130, 134 + off(130)], [176, 135 + off(176)]], ovejas: [[224, 133], [243, 137], [260, 133]], borda: 134 + off(160), mastil: [mx, 18], horizonte: hor };
}

function b_flotaCercaDelante(R, t, o) {
  const off = b_cubMece(t), tn = b_tinte('tarde'), P = b_pal('tarde').mar, C_ = B_CASCO.map(tn);
  // las mantas de la familia: tres bultos de lana a rayas, de los hombros para abajo, que respiran
  if (o.manta !== false) { const M_ = [b_cols('#5a6e8a', '#7a90aa', '#3e4e68'), b_cols('#9a4a3e', '#bc6a54', '#6c3230'), b_cols('#a08a58', '#c4ac74', '#74623e')]; [[57, 0], [93, 2], [75, 1]].forEach(([cx, k]) => { const r = Math.sin(t * 1.7 + k) * 0.5, w = 12; for (let i = -w; i <= w; i++) { const a = 121 + (i / w) ** 2 * 5 - r + (k === 1 ? 2 : 0); for (let y = Math.round(a); y < 139; y++) { const d = y - a, b = Math.floor((d + Math.abs(i) * 0.3) / 3) % 3; let c = b === 0 ? M_[k][1] : M_[k][0]; if (b === 2 && (i + 40) % 4 < 2) c = M_[k][1]; if (Math.sin(i * 0.7 + d * 0.2 + k) > 0.72 || i > w - 2) c = M_[k][2]; if (d < 1) c = M_[k][1]; R.pset(cx + i, y + off(cx + i), tn(c)); } } }); }
  // el costado de acá: la regala, las tracas, las portillas de los remos y el agua que chorrea
  b_casco(R, { x0: 0, x1: 319, cx: 160, borda: (x) => b_regCerca(x) + off(x), quilla: () => 181, n: 7 }, { tn }); for (let x = 0; x < 320; x++) { const y = Math.round(b_regCerca(x)) + off(x); R.pset(x, y - 2, C_[0]); R.pset(x, y - 1, C_[1]); R.pset(x, y, C_[1]); R.pset(x, y + 1, C_[5]); } for (let x = 26; x < 320; x += 28) { const y = Math.round(b_regCerca(x)) + off(x); R.rect(x, y - 4, x + 3, y - 2, C_[1]); R.rect(x, y - 4, x + 3, y - 4, C_[0]); }
  // las portillas de los remos con su tapa, los remos trincados por fuera, un cabo en guirnalda y el balde colgado
  for (let x = 40; x < 320; x += 28) { const y = Math.round(b_regCerca(x)) + off(x) + 8; R.rect(x - 3, y - 2, x + 3, y + 3, C_[4]); R.rect(x - 2, y - 1, x + 2, y + 2, tn(hex('#241a20'))); R.rect(x + 3, y - 2, x + 5, y + 3, C_[1]); R.pset(x + 4, y, C_[5]); R.rect(x - 3, y - 3, x + 5, y - 3, C_[0]); }
  for (let x = 0; x < 320; x++) { const v = (x % 56) / 56, y = Math.round(b_regCerca(x) + 3 + Math.sin(v * Math.PI) * (4.4 + Math.sin(t * 1.1 + 1) * 0.6)) + off(x); R.pset(x, y, tn(hex(x % 3 ? '#d0b080' : '#8a6a48'))); R.pset(x, y + 1, tn(hex('#5a4030'))); }
  { const bx = 166 + Math.round(Math.sin(t * 1.1 + 0.8) * 2), by = 146 + off(166); R.linea(166, 137 + off(166), bx, by, tn(hex('#d0b080'))); for (let j = 0; j < 9; j++) R.rect(bx - 5 + (j > 5 ? 1 : 0), by + j, bx + 5 - (j > 5 ? 1 : 0), by + j, j === 2 || j === 6 ? tn(hex('#4a4a54')) : C_[j === 0 ? 0 : 1]); R.rect(bx + 2, by + 1, bx + 5, by + 5, C_[3]); }
  for (let k = 0; k < 26; k++) { const x = Math.round(h(k, 1, 176) * 319), y0 = b_regCerca(x) + off(x) + 3, u = (t * 0.7 + h(k, 2, 176)) % 1; for (let j = 0; j < 4; j++) R.pset(x, Math.round(y0 + u * 26 + j), hex(j === 3 ? '#fff0e8' : '#b8a0b0')); }
  // las olas que suben por el costado y la que salta por encima de la borda cada pocos segundos
  b_lomo(R, t * 1.2, P, 160, 6, 24, 10); b_lomo(R, t * 1.3, P, 171, 5, 14, 11);
  const c = 3.4, n = Math.floor(t / c), u = (t % c) / 1.5; if (u < 1) { const xs = [250, 96, 300, 190][n % 4]; for (let k = 0; k < 130; k++) { const a = h(k, 1, 177), b = h(k, 2, 177) - 0.5, v = u * (0.7 + a * 0.5), x = xs + b * 70 * v + v * 16, y = 158 - Math.sin(Math.min(1, v) * Math.PI) * (16 + a * 44) + v * 6; R.pset(Math.round(x), Math.round(y), hex(k % 4 ? '#f8e8e0' : '#ffffff')); if (k % 3 === 0) R.pset(Math.round(x) + 1, Math.round(y), hex('#d8bcc4')); } }
}

// el césped de un tejado de turba entre las filas que dan techo(x) y alero(x): hierba con luz, penachos y florecillas
function b_techoTurba(R, x0, x1, techo, alero, sem) {
  const V = B_VERDE; for (let x = Math.round(x0); x <= x1; x++) { const a = Math.round(techo(x)), b = Math.round(alero(x)); for (let y = a; y <= b; y++) { const v = (y - a) / (b - a + 1), n = h(x, y, sem), m = Math.sin(x * 0.11 + y * 0.3 + sem) + Math.sin(x * 0.043 - y * 0.16) * 0.8; let q = 1.2 + v * 1.7 - m * 0.45 + (b_umbral(x, y) - 0.5) * 0.9 + (n > 0.93 ? 1 : n < 0.08 ? -1 : 0); if (y === a) q = 0; R.pset(x, y, V[Math.max(0, Math.min(4, Math.round(q)))]); }
    if (h(x, 1, sem + 1) > 0.45) for (let j = 1; j < 1 + h(x, 2, sem + 1) * 3; j++) R.pset(x, a - j, V[j > 1 ? 0 : 1]);
    const c = 1 + Math.round(h(x, 3, sem + 1) * 3); for (let j = 1; j <= c; j++) R.pset(x, b + j, j === c ? V[4] : V[3]); R.pset(x, b + c + 1, hex('#2e2620')); if (h(x, 4, sem + 1) > 0.95) { const y = Math.round(a + 3 + h(x, 5, sem + 1) * (b - a - 5)); R.pset(x, y, hex('#f6f0e0')); R.pset(x + 1, y, hex('#f2d048')); } }
}

// un muro de turba: tepes puestos en espiga, por hiladas, con hierba en las juntas y un zócalo de piedra
function b_muroTurba(R, x0, x1, y0, y1, alto, sem, o = {}) {
  const T_ = b_cols('#a4845a', '#866744', '#6a5036', '#4e3a2a', '#362820'), G_ = b_cols('#6e8a48', '#4e6c3c'), zo = o.zocalo ?? 5;
  for (let y = y0; y <= y1; y++) { const f = Math.floor((y1 - zo - y) / alto), g = ((y1 - zo - y) % alto + alto) % alto; for (let x = Math.round(x0); x <= x1; x++) { const s = f % 2 ? 1 : -1, e = ((x + s * g * 0.9 + f * 3) % (alto * 1.5) + alto * 1.5) % (alto * 1.5), k = Math.floor((x + s * g * 0.9 + f * 3) / (alto * 1.5)), n = h(k, f, sem), p = h(x, y, sem + 1); let c = T_[Math.max(0, Math.min(4, Math.round(1.5 + (n - 0.5) * 1.8 + (g < 2 ? 0.9 : g > alto - 2 ? -0.6 : 0) + (p > 0.9 ? 1 : p < 0.08 ? -1 : 0) + (b_umbral(x, y) - 0.5) * 0.5)))]; if (e < 1.1) c = T_[4]; if (g < 1) c = p > 0.55 ? G_[0] : p > 0.25 ? G_[1] : T_[4]; if (y - y0 < 4 && b_umbral(x, y) < 0.9 - (y - y0) * 0.2) c = T_[4]; R.pset(x, y, c); } }
  for (let x = Math.round(x0); x <= x1; x += 6 + Math.round(h(x, 1, sem + 2) * 5)) b_roca(R, x + 3, y1 + 1, 9 + h(x, 2, sem + 2) * 4, zo + h(x, 3, sem + 2) * 2, x + sem, { sombra: false });
}

// las tablas de pie de una fachada, con sus vetas y clavos, y un marco de puerta tallado en trenza (la puerta abierta hacia dentro)
function b_tablasPie(R, x0, y0, x1, y1, w, sem) { const P = B_CASCO; for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) { const k = Math.floor((x - x0) / w), f = (x - x0) % w, n = h(k, 1, sem), v = Math.sin(y * 0.3 + n * 20 + Math.sin(y * 0.11 + k * 3) * 2 + f * 0.5), g = h(x, y >> 2, sem + 1); let c = f === 0 ? P[4] : f === 1 ? P[0] : v > 0.84 || g > 0.94 ? P[3] : n > 0.6 ? P[1] : P[2]; if (y - y0 < 3) c = P[4]; if ((y === y0 + 7 || y === y1 - 6) && f === (w >> 1)) c = hex('#2a2a34'); R.pset(x, y, c); } }

// LA CASA LARGA DE TURBA, de costado: x0–x1, y el suelo, muro el alto del muro, techo el alto del tejado; puerta: su x
function b_casaLarga(R, x0, x1, y, muro, techo, px, sem) {
  const P = B_CASCO, ya = y - muro; b_muroTurba(R, x0, x1, ya, y, 6, sem);
  for (let i = x0 - 2; i < x1 + 6; i++) for (let j = 0; j < 3; j++) if (b_umbral(i, y + j) < 0.85 - j * 0.22) R.pset(i, y + 1 + j, hex('#33502e'));
  const cum = (x) => { const u = (x - x0 + 4) / (x1 - x0 + 8); return ya - techo * Math.min(1, Math.min(u, 1 - u) * 6.5) ** 0.7 + 1.5 * Math.sin(u * 3.14 * 2 + 1); }; b_techoTurba(R, x0 - 4, x1 + 4, cum, () => ya + 1, sem + 7);
  // el pórtico de madera con su puerta y su propio tejadillo
  b_tablasPie(R, px - 13, y - muro - 7, px + 13, y, 4, sem + 9); for (let j = 0; j < 9; j++) { R.rect(px - 16 + j * 1.8, y - muro - 7 - j, px + 16 - j * 1.8, y - muro - 7 - j, j < 2 ? B_VERDE[3] : B_VERDE[j > 6 ? 0 : 1]); } R.linea(px - 17, y - muro - 5, px, y - muro - 17, P[0]); R.linea(px + 17, y - muro - 5, px, y - muro - 17, P[1]); R.linea(px - 1, y - muro - 16, px - 5, y - muro - 21, P[1]); R.linea(px + 1, y - muro - 16, px + 5, y - muro - 21, P[2]);
  R.rect(px - 8, y - 25, px + 8, y, P[0]); R.rect(px + 7, y - 24, px + 8, y, P[3]); R.rect(px - 6, y - 23, px + 6, y, hex('#241a1e')); for (let j = 0; j < 23; j++) for (let i = -6; i <= 6; i++) if (b_umbral(px + i, y - j) < 0.55 - Math.hypot(i, j - 5) / 22) R.pset(px + i, y - j, hex('#c0702e')); for (let i = -8; i <= 8; i++) R.pset(px + i, y - 24 + Math.round(Math.sin(i * 1.1)), P[3]); for (let j = 0; j < 23; j++) R.rect(px - 6, y - j, px - 4, y - j, P[j % 6 === 0 ? 4 : 2]);
  // la lucera del tejado
  const lx = Math.round(x0 + (x1 - x0) * 0.28), ly = Math.round(cum(lx)); R.rect(lx - 6, ly - 5, lx + 6, ly + 2, P[2]); R.rect(lx - 6, ly - 5, lx + 6, ly - 5, P[0]); R.rect(lx - 4, ly - 3, lx + 4, ly, hex('#241a1e')); R.rect(lx + 5, ly - 4, lx + 6, ly + 2, P[4]);
  return { humo: [lx, ly - 4], techo: cum };
}

// una valla baja de zarzo (estacas y mimbre trenzado) entre dos puntos
function b_zarzo(R, x0, y0, x1, y1, al) { const n = Math.max(Math.abs(x1 - x0), 1), Z = b_cols('#b08a5c', '#8a6642', '#5e4430', '#3a2a22'); for (let i = 0; i <= n; i++) { const u = i / n, x = Math.round(x0 + (x1 - x0) * u), y = Math.round(y0 + (y1 - y0) * u); for (let j = 0; j < al; j++) { const s = Math.sin(i * 0.52 + (j >> 1) * Math.PI); R.pset(x, y - j, j % 2 ? Z[2] : s > 0.3 ? Z[0] : s > -0.5 ? Z[1] : Z[3]); } if (i % 6 === 0) { for (let j = 0; j < al + 3; j++) { R.pset(x, y - j, Z[1]); R.pset(x + 1, y - j, Z[3]); } R.pset(x, y - al - 2, Z[0]); } if (b_umbral(x, y) < 0.8) R.pset(x, y + 1, hex('#33502e')); } }

// un secadero: dos horcas y las varas con el bacalao abierto que se mece
function b_secadero(R, x0, x1, y, al, t, s = 1) {
  const P = B_CASCO, B_ = b_cols('#f0e4c8', '#d0bc94', '#a08860'); for (const x of [x0, x1]) { for (const d of [-1, 1]) for (let j = 0; j < 2; j++) R.linea(x + d * 5 * s + j, y, x - d * 2 * s + j, y - al - 3, P[j ? 3 : 1]); for (let i = -6; i < 9; i++) if (b_umbral(x + i, y) < 0.7) R.pset(x + i, y + 1, hex('#33502e')); }
  [0, 0.45].forEach((v, f) => { const yy = Math.round(y - al + v * al); R.rect(x0 - 5, yy, x1 + 5, yy, P[0]); R.rect(x0 - 5, yy + 1, x1 + 5, yy + 1, P[3]); for (let x = x0 + 4, k = 0; x < x1 - 2; x += Math.round(6 * s), k++) { const m = Math.sin(t * 1.8 + x * 0.3 + f) * 0.9, L = Math.round(9 * s); for (let j = 0; j < L; j++) { const w = j < L * 0.6 ? 2 * s : j < L - 2 ? 1 * s : 2 * s; for (let i = -Math.round(w); i <= w; i++) R.pset(x + i + Math.round(m * j / L), yy + 2 + j, i === 0 ? B_[2] : i < 0 ? B_[0] : B_[1]); } } });
}

// una gallina que picotea y pasea
function b_gallina(R, x, y, t, k) { const c = b_cols(['#f0e8d8', '#b8683a', '#6a4a3a'][k % 3], ['#c8bca4', '#8a4a2c', '#4a3230'][k % 3]), d = Math.sin(t * 0.35 + k * 2) > 0 ? 1 : -1, pi = Math.sin(t * 2.3 + k * 1.7) > 0.3 ? 1 : 0; x = Math.round(x + Math.sin(t * 0.35 + k * 2) * 5); R.rect(x - 3, y - 5, x + 2, y - 2, c[0]); R.rect(x - 3, y - 2, x + 2, y - 2, c[1]); R.rect(x - 4 * d - (d < 0 ? 0 : 0), y - 7, x - 3 * d, y - 4, c[1]); const hx = x + d * 4, hy = y - (pi ? 2 : 8); R.rect(hx - 1, hy, hx + 1, hy + 2, c[0]); if (!pi) R.rect(x + d * 2, y - 6, x + d * 3, y - 4, c[0]); R.pset(hx, hy - 1, hex('#d83a3a')); R.pset(hx + d * 2, hy + 1, hex('#e8b030')); R.pset(x - 1, y - 1, hex('#d89a2a')); R.pset(x + 1, y - 1, hex('#d89a2a')); R.pset(x - 1, y, hex('#d89a2a')); R.pset(x + 1, y, hex('#d89a2a')); for (let i = -3; i < 4; i++) if (b_umbral(x + i, y) < 0.6) R.pset(x + i, y + 1, hex('#33502e')); }

const b_loma = (x) => 118 - 9 * Math.exp(-(((x - 10) / 90) ** 2)) - 5 * Math.exp(-(((x - 250) / 60) ** 2)) + 1.6 * Math.sin(x * 0.05);

function b_granjaFondo(R, hor) {
  return b_capa(R, 'granjaFondo', () => { const a = '#c0d8e0', P0 = b_palMonte(0.5, a), P1 = b_palMonte(0.24, a), P2 = b_palMonte(0.04, a);
    b_monte(R, [262, 50, 60, 60, 51], hor, P0, { nieve: 0.7, pasto: 0.05, luz: 1 }); b_monte(R, [196, 54, 40, 50, 52], hor, P0, { nieve: 0.62, pasto: 0.05, luz: 1 }); b_monte(R, [312, 62, 60, 30, 53], hor + 1, P1, { nieve: 0.4, pasto: 0.34, luz: 1 }); b_monte(R, [226, 66, 44, 50, 56], hor + 1, P1, { nieve: 0.3, pasto: 0.4, luz: 1 });
    b_monte(R, [36, 26, 88, 120, 54], hor + 22, P2, { nieve: 0.2, pasto: 0.42, luz: 1 }); b_monte(R, [112, 48, 70, 84, 55], hor + 22, P2, { nieve: 0.1, pasto: 0.5, luz: 1 });
    for (let x = 150; x < 320; x++) for (let j = 0; j < 3; j++) R.pset(x, hor + 1 - j, j > 1 ? P1.pastoL : P1.pasto); });
}

function b_granjaTierra(R) {
  let info; const c = b_capa(R, 'granjaTierra', () => { const V = B_VERDE; b_prado(R, b_loma, V, 181, { flores: 0.8, matas: 560 });
    // el prado de siega de detrás, con las hileras de heno; el camino de tierra de la puerta al fiordo y al primer término
    for (let y = 114; y < 126; y++) for (let x = 214; x < 318; x++) { if (y < b_loma(x) + 2) continue; if ((y * 3 + (x >> 3)) % 9 < 3) R.pset(x, y, h(x, y, 182) > 0.4 ? hex('#d8c878') : hex('#b8a45a')); }
    for (const [x, y] of [[232, 121], [256, 119], [284, 122], [302, 119]]) for (let j = 0; j < 7; j++) { const w = 5.5 * Math.sqrt(1 - (j / 7.4) ** 2); for (let i = -Math.round(w); i <= w; i++) R.pset(x + i, y - j, h(x + i, j, 183) > 0.7 ? hex('#a07c34') : i < 0 ? hex('#f0d880') : hex('#d0ac50')); }
    const Ti = b_cols('#c4a47a', '#a4845c', '#846646', '#64503a'); for (let y = 134; y < 180; y++) { const p = (y - 134) / 46, cx = 142 + 34 * Math.sin(p * 1.5) + 4 * Math.sin(p * 9), w = 7 + p * 20; for (let x = Math.round(cx - w); x <= cx + w; x++) { const e = Math.abs(x - cx) / w, n = h(x, y, 184); if (e > 0.72 && b_umbral(x, y) < (e - 0.72) * 3.4) continue; R.pset(x, y, n > 0.95 ? hex('#a8a8a4') : n > 0.82 ? Ti[0] : n < 0.12 ? Ti[3] : Math.sin(x * 0.3 + y * 0.8) > 0.6 ? Ti[2] : Ti[1]); } }
    for (const [x, y, w, a, k] of [[8, 126, 26, 12, 21], [310, 172, 36, 13, 22], [222, 176, 20, 7, 23], [28, 170, 26, 9, 24]]) b_roca(R, x, y, w, a, k);
    info = b_casaLarga(R, 64, 206, 134, 19, 29, 142, 185);
    // la leña de deriva apilada contra el muro, el montón de turba cortada y la carretilla de mano
    for (let f = 0; f < 4; f++) for (let k = 0; k < 6 - (f >> 1); k++) { const x = 168 + k * 6 + (f % 2) * 3, y = 133 - f * 4; R.disco(x, y - 1.5, 2.6, B_CASCO[4]); R.disco(x, y - 1.5, 1.9, hex(['#c8a87a', '#b8986c', '#d4b88c'][(k + f) % 3])); R.pset(x - 1, y - 2, hex('#8a6a48')); }
    for (let f = 0; f < 4; f++) for (let k = 0; k < 5 - f; k++) { const x = 72 + k * 7 + f * 3, y = 134 - f * 4; R.rect(x, y - 3, x + 5, y, hex((k + f) % 2 ? '#5a4430' : '#6e5438')); R.rect(x, y - 3, x + 5, y - 3, hex('#8a6c48')); R.pset(x + 5, y, hex('#362820')); }
    return info; }); return c;
}

function b_granja_general(R, t, o) {
  const hor = 94, F = b_cieloFijo(R, 'verano', hor).b, B = R.buf; R.copiar(F); b_nubes(R, t + 40, hor, 'verano', F, { viento: 1 }); b_blit(R, b_granjaFondo(R, hor).b);
  // la cascada de la ladera grande y la sombra de las nubes que la cruza
  for (let y = 58; y < 104; y++) { const k = (y * 2 - Math.floor(t * 18)) % 8, x = 58 + Math.round(Math.sin(y * 0.3) * 1.6 - (y - 58) * 0.12); R.pset(x, y, hex(k ? '#f4fafc' : '#a8c8d8')); if (y > 70) R.pset(x + 1, y, hex(k % 3 ? '#d4e8f0' : '#ffffff')); }
  const sx = ((t * 7 + 90) % 420) - 70; for (let y = 46; y < hor + 6; y++) for (let x = Math.max(0, Math.round(sx - 46)); x < Math.min(320, sx + 46); x++) if (Math.hypot((x - sx) / 46, (y - 80) / 24) < 1 && B[y * 320 + x] !== F[y * 320 + x] && b_umbral(x, y) < 0.5) B[y * 320 + x] = b_mezcla(B[y * 320 + x], hex('#2a4a5a'), 0.35);
  // el fiordo, con témpanos y una vela
  const px = b_marPrep(t, hor + 1, 'verano', { fuerza: 0.08, sol: 230, velocidad: 0.6, viento: 0.5 }); for (let x = 150; x < 320; x++) for (let y = hor + 2; y < b_loma(x) + 1; y++) B[y * 320 + x] = px(x, y);
  b_tempano(R, 300, 102, 18, 8, 17, t); b_tempano(R, 226, 100, 11, 5, 19, t); c_barcoN(R, Math.round(276 - ((t * 1.2) % 60)), 103, t, { escala: 0.28, rayas: true, vela: 1, dir: -1 });
  const T_ = b_granjaTierra(R); b_blit(R, T_.b); for (let x = 208; x < 320; x++) { const y = Math.round(b_loma(x) + Math.sin(t * 1.1 + x * 0.05) - 1); if (h(x >> 1, Math.floor(t * 3), 186) > 0.3) R.pset(x, y, hex('#f4fafa')); }
  b_humo(R, T_.humo[0], T_.humo[1], t, 13, 48, 0.7);
  // la oveja que se ha subido a pastar al tejado
  { const ox = Math.round(172 + Math.sin(t * 0.25) * 7); c_oveja(R, ox, Math.round(T_.techo(ox)) + 3, t, { escala: 0.7, come: Math.sin(t * 0.7) > -0.3, dir: Math.cos(t * 0.25) > 0 ? 1 : -1 }); }
  // la gente que trabaja: dos remueven el heno, una trae agua del arroyo, dos vuelven de la barca
  b_varada(R, 296, 113, 0.42); b_persona(R, 244, 122, t, { k: 1, hace: 'horca' }); b_persona(R, 274, 123, t + 1, { k: 2, hace: 'horca', dir: -1 }); const u = (t * 0.06) % 1, va = u < 0.5; b_persona(R, va ? 18 + u * 2 * 40 : 58 - (u - 0.5) * 2 * 40, 127, t, { k: 3, dir: va ? 1 : -1, anda: true, hace: 'cubos' });
  // el cercado de zarzo con las ovejas (las varas de delante las tapan)
  b_zarzo(R, 226, 132, 314, 130, 8); [[242, 141, 1], [264, 143, -1], [286, 140, 1], [305, 143, -1]].forEach(([x, y, d], k) => c_oveja(R, x + Math.round(Math.sin(t * 0.2 + k * 2) * 3), y, t + k, { escala: 0.8, dir: d, come: Math.sin(t * 0.6 + k * 2) > 0, pal: k % 2 })); b_zarzo(R, 226, 133, 220, 149, 7); b_zarzo(R, 220, 150, 319, 151, 6);
  b_secadero(R, 14, 50, 148, 27, t);
  b_sauce(R, 214, 128, 22, 9, t, 188); b_sauce(R, 60, 132, 20, 8, t, 189);
  // las gallinas y el perro que mira a la gaviota
  b_gallina(R, 196, 145, t, 0); b_gallina(R, 82, 147, t, 1); b_gallina(R, 206, 151, t, 2);
  b_briznas(R, t, b_brz('granja1', () => b_siembra(90, 2, 318, 128, 156, 6, 190).filter(([x, y]) => (x < 118 || x > 196) && !(x > 60 && x < 212 && y < 139) && !(x > 214 && y < 153)))); b_gaviotas(R, t, 4, 30, 84, undefined, 11);
  return { suelo: 154, libre: [60, 214], puerta: [136, 110, 148, 134], cercado: [220, 130, 318, 149], secadero: [14, 121, 50, 148], horizonte: hor };
}

function b_granjaGeneralDelante(R, t) { b_briznas(R, t, b_brz('granja2', () => b_siembra(100, -2, 322, 168, 184, 12, 191).filter(([x]) => x < 134 || x > 208))); }

// GRANJA · cerca: la fachada de la casa. Lo fijo: la loma del fondo, el tejado con su hierba, el muro de tepes en espiga, el
// frente de tablas con la puerta tallada, el banco con sus cosas, las herramientas, la leña y el suelo pisado
const B_PTA = [129, 115, 159, 150];

function b_casaCerca(R) {
  return b_capa(R, 'casaCerca', () => { const { pset, rect, linea, disco } = R, P = B_CASCO, V = B_VERDE, hi = hex('#3a3a46'), hiL = hex('#9a9aa6');
    b_prado(R, (x) => 112 + (x - 240) * 0.05 + Math.sin(x * 0.1) * 1.4, V, 200, { x0: 236, hasta: 179, flores: 0.7, matas: 120 }); b_roca(R, 304, 146, 40, 17, 31); b_roca(R, 274, 152, 18, 7, 32);
    b_muroTurba(R, 0, 252, 72, 150, 11, 201, { zocalo: 9 });
    // el suelo: tierra pisada, losas delante de la puerta y la hierba que vuelve por los bordes
    const Ti = b_cols('#c4a47a', '#a4845c', '#866848', '#64503a'); for (let y = 151; y < 180; y++) for (let x = 0; x < 320; x++) { const n = h(x, y, 202), m = Math.sin(x * 0.05 + y * 0.2) + Math.sin(x * 0.13 - y * 0.31) * 0.6; if (x > 238 + (y - 150) * 1.4 + Math.sin(y) * 3) continue; pset(x, y, n > 0.96 ? hex('#b0aca4') : n > 0.88 ? Ti[0] : n < 0.08 ? Ti[3] : m + (b_umbral(x, y) - 0.5) > 0.5 ? Ti[0] : m > -0.7 ? Ti[1] : Ti[2]); if (y < 156 && b_umbral(x, y) < 0.7 - (y - 151) * 0.14) pset(x, y, Ti[3]); }
    for (const [x, y, w, a] of [[144, 154, 34, 5], [128, 161, 24, 6], [160, 162, 27, 6], [142, 170, 32, 7], [112, 172, 22, 6], [176, 173, 26, 7]]) for (let j = -a / 2; j <= a / 2; j++) for (let i = -w / 2; i <= w / 2; i++) { const e = Math.abs(i / (w / 2)) ** 3 + Math.abs(j / (a / 2)) ** 2.6; if (e > 1) continue; const n = h(x + i, y + j, 203); pset(x + i, y + j, e > 0.78 ? (j > 0 ? hex('#565660') : hex('#c0beba')) : n > 0.9 ? hex('#7a7a80') : n < 0.07 ? hex('#8c9a5a') : hex(i < 0 ? '#a6a4a4' : '#96959a')); }
    // el tejado: la ladera de hierba, el alero con el mantillo y las tablas del borde, y los penachos
    const cum = (x) => (x < 222 ? 33 + Math.sin(x * 0.04) * 1.6 : 33 + (x - 222) ** 1.18 * 0.86); b_techoTurba(R, 0, 262, cum, (x) => Math.max(cum(x) + 3, 71 + Math.sin(x * 0.06) * 1), 204); for (let k = 0; k < 90; k++) { const x = Math.round(h(k, 1, 205) * 240), y = 40 + Math.round(h(k, 2, 205) * 28); if (y < cum(x) + 4) continue; for (let b = -1; b <= 1; b++) for (let j = 0; j < 4; j++) pset(x + b * (j > 1 ? 2 : 1), y - j, V[j > 2 ? 0 : 2]); }
    // el frente de tablas con su viga de puerta a puerta
    b_tablasPie(R, 98, 77, 190, 150, 7, 206); for (const x of [96, 188]) { rect(x, 76, x + 5, 152, P[1]); rect(x, 76, x, 152, P[0]); rect(x + 5, 76, x + 5, 152, P[4]); } rect(94, 76, 195, 82, P[1]); rect(94, 76, 195, 76, P[0]); rect(94, 83, 195, 84, P[4]); for (let x = 98; x < 192; x++) { pset(x, 79 + Math.round(Math.sin(x * 0.5) * 1.6), P[4]); pset(x, 79 + Math.round(Math.sin(x * 0.5 + 2.1) * 1.6), P[0]); }
    // LA PUERTA: jambas y dintel tallados en trenza, el umbral, la hoja abierta hacia dentro con sus herrajes y la penumbra
    const [x0, y0, x1, y1] = B_PTA; rect(x0 - 7, y0 - 8, x1 + 7, y1, P[4]); rect(x0 - 6, y0 - 7, x1 + 6, y1, P[1]); for (let y = y0 - 1; y < y1; y++) for (const x of [x0 - 6, x1 + 2]) for (let i = 0; i < 5; i++) { const a = Math.sin(y * 0.42 + (i - 2) * 0.9), b = Math.sin(y * 0.42 - (i - 2) * 0.9); pset(x + i, y, a > 0.6 ? P[0] : b > 0.6 ? P[1] : P[4]); } for (let x = x0 - 4; x <= x1 + 4; x++) for (let j = 0; j < 5; j++) { const a = Math.sin(x * 0.42 + (j - 2) * 0.9), b = Math.sin(x * 0.42 - (j - 2) * 0.9); pset(x, y0 - 6 + j, a > 0.6 ? P[0] : b > 0.6 ? P[1] : P[4]); }
    for (let y = y0; y < y1; y++) for (let x = x0; x <= x1; x++) pset(x, y, y > y1 - 7 ? hex('#3a2a24') : hex('#1e161c')); for (let y = y0; y < y1; y++) for (let x = x0; x < x0 + 9; x++) { const u = (x - x0) / 9; if (y < y0 + u * 3 || y > y1 - 1 - u * 3) continue; pset(x, y, (x - x0) % 4 === 0 ? P[5] : (x - x0) % 4 === 1 ? P[2] : P[3]); } for (const y of [y0 + 8, y1 - 10]) { rect(x0, y, x0 + 7, y + 1, hi); pset(x0 + 2, y, hiL); } disco(x0 + 7, y0 + 18, 1.4, hiL); rect(x0 - 6, y1 - 1, x1 + 6, y1 + 1, hex('#a8a6a6')); rect(x0 - 6, y1 + 2, x1 + 6, y1 + 2, hex('#565660'));
    // EL BANCO de la izquierda, con la piel, el cuenco, el huso y el cesto de la lana; los zuecos debajo
    rect(28, 136, 88, 139, P[1]); rect(28, 136, 88, 136, P[0]); rect(28, 140, 88, 140, P[4]); for (const x of [34, 78]) { rect(x, 141, x + 4, 152, P[2]); rect(x, 141, x, 152, P[1]); rect(x + 4, 141, x + 4, 152, P[4]); } linea(38, 148, 78, 148, P[3]); for (let i = 28; i < 92; i++) for (let j = 0; j < 3; j++) if (b_umbral(i, 152 + j) < 0.8 - j * 0.2) pset(i, 153 + j, Ti[3]);
    for (let i = 0; i < 24; i++) for (let j = 0; j < 9; j++) if (j < 6 + h(i, 1, 207) * 3) pset(58 + i, 134 + j, j < 2 || h(i, j, 208) > 0.62 ? hex('#ece2cc') : hex('#c0b294')); for (let j = 0; j < 9; j++) { const w = 7 - j * 0.35; for (let i = -Math.round(w); i <= w; i++) pset(41 + i, 135 - j, (i + j) % 2 ? hex('#b08a5c') : hex('#7e5c3c')); } for (const [x, y, c] of [[37, 125, '#e8dcc4'], [43, 124, '#b0584a'], [40, 122, '#7a8ea0'], [46, 126, '#e8dcc4']]) { disco(x, y, 3.2, hex(c)); linea(x - 2, y, x + 1, y - 2, b_mezcla(hex(c), hex('#ffffff'), 0.4)); linea(x - 1, y + 2, x + 2, y, b_mezcla(hex(c), hex('#3a2a2a'), 0.35)); }
    // LAS HERRAMIENTAS apoyadas y colgadas: rastrillo, laya, horca de heno, hoz, cedazo, un rollo de cuerda de piel de morsa
    linea(12, 151, 17, 88, P[0]); linea(13, 151, 18, 88, P[3]); rect(10, 86, 25, 88, P[1]); for (let x = 10; x < 26; x += 3) rect(x, 83, x, 86, P[0]); linea(22, 151, 24, 96, P[1]); linea(23, 151, 25, 96, P[3]); for (let j = 0; j < 14; j++) rect(20 + (j > 10 ? 1 : 0), 82 + 14 + j - 14, 28 - (j > 10 ? 1 : 0), 96 + j - 14, j < 3 ? hiL : hex('#7a5a3c'));
    for (let a = 0.3; a < 3.6; a += 0.05) { pset(Math.round(64 + Math.cos(a) * 7), Math.round(98 - Math.sin(a) * 8), hiL); pset(Math.round(64 + Math.cos(a) * 6), Math.round(98 - Math.sin(a) * 7), hi); } rect(56, 98, 58, 105, P[1]); disco(80, 100, 8, P[4]); disco(80, 100, 7, P[1]); disco(80, 100, 5.6, hex('#d8c49a')); for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) if (i * i + j * j < 28 && (i + j) % 2 === 0) pset(80 + i, 100 + j, hex('#a08860'));
    for (let r = 7; r > 3; r--) for (let a = 0; a < 6.3; a += 0.07) pset(Math.round(44 + Math.cos(a) * r * 0.8), Math.round(100 + Math.sin(a) * r), r % 2 ? hex('#8a6e5a') : hex('#5a4438'));
    // la leña de deriva apilada a la izquierda del todo y la cuba del agua a la derecha de la puerta
    for (let f = 0; f < 4; f++) for (let k = 0; k < 2; k++) { const x = k * 9 + (f % 2) * 4 - 1, y = 150 - f * 7; disco(x, y - 3, 4.4, P[5]); disco(x, y - 3, 3.6, hex(['#c8a87a', '#b8986c'][(k + f) % 2])); disco(x, y - 3, 1.8, hex('#a07c54')); }
    b_barril(R, 178, 154, 17, 20); rect(171, 134, 185, 136, hex('#5a90a8')); rect(171, 134, 185, 134, hex('#a8d4e0'));
    // EL TELAR DE PESAS, apoyado en el muro (la urdimbre y las pesas se pintan vivas)
    for (const [xa, xb] of [[202, 206], [243, 239]]) for (let j = 0; j < 4; j++) linea(xa + j, 153, xb + j, 90, [P[0], P[1], P[2], P[4]][j]); rect(199, 88, 249, 91, P[1]); rect(199, 88, 249, 88, P[0]); rect(199, 92, 249, 92, P[4]); for (const x of [200, 248]) disco(x, 90, 2.6, P[2]);
  });
}

// el paño del telar (crudo con listas), la urdimbre que tiembla, el lizo que sube y baja y las pesas de piedra; o.teje 0–1: lo tejido
function b_telar(R, t, teje) {
  const yT = Math.round(94 + 26 * b_01(teje)), li = Math.sin(t * 2.2) > 0 ? 0 : 2; for (let y = 92; y <= yT; y++) for (let x = 209; x < 240; x++) { const f = (y - 92) % 12; let c = f < 2 ? '#a8483c' : f === 5 ? '#3e5e78' : f === 8 ? '#c89a3c' : (x + y) % 2 ? '#ece0c4' : '#d4c4a0'; if (f === 5 && x % 4 < 2) c = '#ece0c4'; if (x === 209 || x === 239) c = '#8a6a4a'; R.pset(x, y, hex(c)); }
  for (let x = 210; x < 240; x += 2) { const m = Math.sin(t * 6 + x * 0.8) > 0.9 ? 1 : 0; for (let y = yT + 1; y < 144; y++) R.pset(x + (y > 126 ? m : 0), y, y % 5 ? hex('#e0d4b4') : hex('#b4a47c')); } R.rect(204, 124 + li, 245, 125 + li, B_CASCO[0]); R.rect(204, 126 + li, 245, 126 + li, B_CASCO[3]);
  for (let k = 0; k < 8; k++) { const x = 211 + k * 4 + Math.round(Math.sin(t * 1.5 + k) * 0.6), y = 146 + (k % 2); R.disco(x, y, 2.3, hex('#5a5862')); R.disco(x - 0.4, y - 0.4, 1.5, hex('#a09c9a')); R.pset(x, y, hex('#3a3844')); }
}

function b_granja_cerca(R, t, o) {
  const hor = 94, F = b_cieloFijo(R, 'verano', hor).b, B = R.buf; R.copiar(F); b_nubes(R, t + 75, hor, 'verano', F, { viento: 1 }); b_blit(R, b_granjaFondo(R, hor).b);
  const px = b_marPrep(t, hor + 1, 'verano', { fuerza: 0.1, sol: 290, velocidad: 0.6, viento: 0.5 }); for (let x = 200; x < 320; x++) for (let y = hor + 2; y < 118; y++) B[y * 320 + x] = px(x, y); b_tempano(R, 302, 104, 20, 9, 17, t);
  c_barcoN(R, Math.round(296 - ((t * 1.3) % 50)), 108, t, { escala: 0.3, rayas: true, vela: 1, dir: -1 });
  b_blit(R, b_casaCerca(R).b); for (let x = 250; x < 320; x++) { const y = Math.round(112 + (x - 240) * 0.05 + Math.sin(t * 1.1 + x * 0.05)) - 1; if (h(x >> 1, Math.floor(t * 3), 209) > 0.3) R.pset(x, y, hex('#f4fafa')); }
  // dentro: el fuego del hogar que late en la penumbra
  const [x0, y0, x1, y1] = B_PTA, l = 0.8 + 0.14 * Math.sin(t * 7.1) + 0.08 * Math.sin(t * 12.3); for (let y = y0 + 2; y < y1; y++) for (let x = x0 + 10; x <= x1; x++) { const d = Math.hypot(x - 148, (y - 142) * 0.9); if (b_umbral(x, y) < (1 - d / (24 * l)) * 1.1) R.pset(x, y, d < 7 ? hex('#e88a3a') : d < 14 ? hex('#a8562c') : hex('#5e3428')); } R.recorte([x0 + 10, y0, x1, y1 - 2]); b_llamas(R, 148, 146, 5, 11, t); R.recorte(null);
  // el pescado que cuelga del alero, el farol y las hierbas, que se mecen
  for (const [x, k] of [[106, 0], [113, 1], [120, 2], [168, 3], [175, 4]]) { const m = Math.sin(t * 1.7 + k) * 1.2; R.pset(x, 85, hex('#c0a074')); R.pset(x, 86, hex('#c0a074')); for (let j = 0; j < 14; j++) { const w = j < 9 ? 2 : j < 12 ? 1 : 2; for (let i = -w; i <= w; i++) R.pset(x + i + Math.round(m * j / 14), 87 + j, i === 0 ? hex('#8a7048') : i < 0 ? hex('#f0e4c8') : hex('#c8b48c')); } }
  b_telar(R, t, o.teje ?? 0.35 + 0.02 * ((t * 0.5) % 20));
  // las briznas del tejado y del borde, que el viento peina
  b_briznas(R, t, b_brz('casa1', () => b_siembra(60, 2, 226, 34, 36, 5, 210).filter(([x]) => x > 176 || x < 14).concat(b_siembra(26, 20, 180, 35, 37, 4, 212)))); b_briznas(R, t, b_brz('casa4', () => b_siembra(54, 6, 232, 46, 68, 5, 214))); b_briznas(R, t, b_brz('casa2', () => b_siembra(46, 258, 318, 122, 166, 7, 211)));
  b_humo(R, 214, 30, t, 9, 26, 1.2);
  // las ovejas de la loma, las gallinas que picotean y el gato del banco, que mueve la cola
  c_oveja(R, 288, 130, t, { escala: 0.8, come: true, dir: -1 }); c_oveja(R, 308, 127, t + 2, { escala: 0.7 }); b_gallina(R, 104, 166, t, 1); b_gallina(R, 84, 172, t, 0); b_gallina(R, 246, 170, t, 2);
  { const g = b_cols('#c88a4a', '#9a6432', '#e8b47a', '#2a1e1e'), r = Math.sin(t * 1.8) > 0 ? 1 : 0; b_ovalo(R, 70, 131.5, 8, 4 + r * 0.5, g[0]); for (let i = -5; i < 6; i += 3) R.rect(70 + i, 128 - r, 70 + i, 130, g[1]); b_ovalo(R, 63, 131, 3.6, 3.2, g[0]); R.pset(61, 127, g[1]); R.pset(65, 127, g[1]); R.pset(62, 131, g[3]); R.pset(64, 131, g[3]); for (let i = 0; i < 7; i++) R.pset(78 + Math.round(Math.sin(t * 1.4) * i * 0.3), 133 + i, g[i % 2]); }
  b_gaviotas(R, t, 3, 26, 34, undefined, 13);
  return { suelo: 160, libre: [92, 252], puerta: B_PTA, banco: [28, 136, 88], telar: [202, 88, 247, 153], sol: null, horizonte: hor };
}

function b_granjaCercaDelante(R, t) { b_briznas(R, t, b_brz('casa3', () => b_siembra(70, -2, 322, 172, 185, 12, 213).filter(([x]) => x < 70 || x > 236))); }

// las ocho vistas de fiordo() y lo que cada una pone por delante de los personajes
const B_VISTAS = { 'cabo.general': b_cabo_general, 'cabo.cerca': b_cabo_cerca, 'verde.general': b_verde_general, 'verde.cerca': b_verde_cerca, 'flota.general': b_flota_general, 'flota.cerca': b_flota_cerca, 'granja.general': b_granja_general, 'granja.cerca': b_granja_cerca };

const B_DELANTE = { 'cabo.general': b_caboGeneralDelante, 'cabo.cerca': b_caboCercaDelante, 'verde.general': b_verdeGeneralDelante, 'verde.cerca': b_verdeCercaDelante, 'flota.general': b_flotaGeneralDelante, 'flota.cerca': b_flotaCercaDelante, 'granja.general': b_granjaGeneralDelante, 'granja.cerca': b_granjaCercaDelante };

const b_vista = (o) => [['cabo', 'verde', 'flota', 'granja'].includes(o.encuadre) ? o.encuadre : 'verde', o.camara === 'cerca' ? 'cerca' : 'general'];

// ·· auxiliares del grupo C (todas con el prefijo c_m) ··
// rampas de color (de oscuro a claro), el Bayer de 4 × 4 y el tono tramado: f es el escalón (con decimales), am cuánto se trama
const c_mR = (...a) => a.map(hex);

const C_MB4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16 - 0.5);

const c_mT = (g, f, x, y, am = 0.6) => { const i = Math.round(f + C_MB4[((y & 3) << 2) | (x & 3)] * am); return g[i < 0 ? 0 : i >= g.length ? g.length - 1 : i]; };

const c_mK = (v, a, b) => (v < a ? a : v > b ? b : v);

const c_mS = (a, b, v) => { const p = c_mK((v - a) / (b - a), 0, 1); return p * p * (3 - 2 * p); };

// ruido suave (de valor) con una tabla fija, y su versión de dos octavas
const C_MTAB = Float32Array.from({ length: 4096 }, (_, i) => h(i, i >> 5, 77));

const c_mH = (i, j) => C_MTAB[((i * 73) ^ (j * 1259) ^ ((i * j) >> 3)) & 4095];

function c_mN(x, y) { const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const a = c_mH(i, j), b = c_mH(i + 1, j), c = c_mH(i, j + 1), d = c_mH(i + 1, j + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }

const c_mN2 = (x, y) => c_mN(x, y) * 0.66 + c_mN(x * 2.1 + 9, y * 2.1 + 5) * 0.34;

// un búfer fijo por clave (se pinta una vez), y una capa recortada a su caja para pegarla movida
const C_MF = new Map();

function c_mFijo(R, k, f) { if (!C_MF.has(k)) { const b = R.nuevo(), prev = R.usar(b); f(); R.usar(prev); C_MF.set(k, b); } return C_MF.get(k); }

function c_mCapa(R, k, f) {
  if (!C_MF.has(k)) { const b = R.nuevo(), prev = R.usar(b); f(); R.usar(prev); let x0 = 320, y0 = 180, x1 = 0, y1 = 0; for (let i = 0; i < 57600; i++) if (b[i]) { const x = i % 320, y = (i / 320) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } C_MF.set(k, { b, x0, y0, x1, y1 }); }
  return C_MF.get(k);
}

// pega una capa movida (dx, dy). o.vuelta: se repite al salir (cada tantos px); o.refleja [flotación, fuerza]: su reflejo roto en el agua
function c_mPon(R, S, dx, dy, t = 0, o = {}) {
  dx = Math.round(dx); dy = Math.round(dy); const W = S.x1 - S.x0 + 1;
  if (o.vuelta) { const p = o.vuelta; dx = ((dx + S.x0 + W) % p + p) % p - W - S.x0; }
  if (o.refleja) { const [wy, fu] = o.refleja; for (let y = wy + 1; y < Math.min(180, wy + (wy - S.y0) * 0.8); y++) { const q = y - wy, sy = Math.round(wy - q * 1.25); if (sy < S.y0) break; const de = Math.sin(q * 0.9 - t * 2.2) * (0.6 + q * 0.05) + Math.sin(q * 0.37 + t * 1.3) * 1.1, f = fu * (1 - q / ((wy - S.y0) * 0.86)); if (f <= 0) break;
    for (let x = S.x0; x <= S.x1; x++) { const c = S.b[sy * 320 + x]; if (!c) continue; const X = Math.round(x + dx + de); if (X < 0 || X > 319) continue; const i = (y + dy) * 320 + X; R.buf[i] = u_mezcla(R.buf[i], c, f); } } }
  for (let y = Math.max(S.y0, -dy); y <= Math.min(S.y1, 179 - dy); y++) for (let x = Math.max(S.x0, -dx); x <= Math.min(S.x1, 319 - dx); x++) { const c = S.b[y * 320 + x]; if (c) R.pset(x + dx, y + dy, c); }
}

// EL BULTO: cuerpos redondos con volumen. E: elipsoides [x, y, rx, ry, z, rampa, sesgo, giro] en coordenadas de la figura; o.x, o.y: dónde;
// o.dir −1: en espejo; o.s: escala; o.luz [x, y, z]; o.rug: arrugas de la piel; o.k: color del contorno (null, sin él); o.inv: panza arriba
const C_MZ = new Float32Array(57600), C_MV = new Float32Array(57600), C_MI = new Int16Array(57600), C_MG = [];

function c_mBulto(R, E, o = {}) {
  const ox = o.x ?? 0, oy = o.y ?? 0, d = o.dir ?? 1, s = o.s ?? 1, L = o.luz ?? [-0.42, -0.68, 0.6], rug = o.rug ?? 0, am = o.am ?? 0.55; let bx0 = 320, by0 = 180, bx1 = 0, by1 = 0; C_MG.length = 0;
  const caja = E.map((e) => { const r = Math.max(e[2], e[3]) * s + 1, x = ox + e[0] * s * d, y = oy + (o.inv ? -o.inv - e[1] : e[1]) * s, q = e[7] ? r : 0, w = q || e[2] * s, a = q || e[3] * s; const c = [Math.max(0, Math.floor(x - w)), Math.max(0, Math.floor(y - a)), Math.min(319, Math.ceil(x + w)), Math.min(179, Math.ceil(y + a)), x, y]; if (c[0] < bx0) bx0 = c[0]; if (c[1] < by0) by0 = c[1]; if (c[2] > bx1) bx1 = c[2]; if (c[3] > by1) by1 = c[3]; return c; });
  bx0 = Math.max(0, bx0 - 1); by0 = Math.max(0, by0 - 1); bx1 = Math.min(319, bx1 + 1); by1 = Math.min(179, by1 + 1);
  for (let y = by0; y <= by1; y++) C_MI.fill(0, y * 320 + bx0, y * 320 + bx1 + 1);
  E.forEach((e, n) => { const [X0, Y0, X1, Y1, cx, cy] = caja[n], rx = e[2] * s, ry = e[3] * s, z = e[4] * s, rz = Math.min(rx, ry), g = e[5], ses = e[6] ?? 0, gi = (e[7] ?? 0) * d * (o.inv ? -1 : 1), co = Math.cos(gi), si = Math.sin(gi), N = g.length - 1;
    for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const px = x + 0.01 - cx, py = y + 0.01 - cy, u = (px * co + py * si) / rx, v = (-px * si + py * co) / ry, q = u * u + v * v; if (q > 1) continue; const w = Math.sqrt(1 - q), zz = z + rz * w, i = y * 320 + x; if (C_MI[i] && C_MZ[i] >= zz) continue;
      const nx = u * co - v * si, ny = u * si + v * co; let f = nx * L[0] + ny * L[1] + w * L[2]; f = 0.42 + f * 0.56; let tono = f * N + ses; if (rug) { const lx = (x - ox) * d / s, ly = (y - oy) / s; tono += (c_mN(lx * 0.42 + n * 5, ly * 0.9) - 0.5) * rug + (c_mN(lx * 0.16, ly * 0.5 + lx * 0.12) > 0.68 ? -rug * 0.35 : 0); }
      C_MZ[i] = zz; C_MV[i] = tono; C_MI[i] = n + 1; }
    C_MG.push(g); });
  const k = o.k === undefined ? hex('#1c1420') : o.k;
  for (let y = by0; y <= by1; y++) for (let x = bx0; x <= bx1; x++) { const i = y * 320 + x, id = C_MI[i];
    if (id) { let f = C_MV[i]; const z = C_MZ[i]; for (const j of [i - 1, i + 1, i - 320, i + 320]) if (j >= 0 && j < 57600 && C_MI[j] && C_MI[j] !== id && C_MZ[j] > z + 0.9) { f -= o.pliegue ?? 1; break; } R.pset(x, y, c_mT(C_MG[id - 1], f, x, y, am)); }
    else if (k && ((x > bx0 && C_MI[i - 1]) || (x < bx1 && C_MI[i + 1]) || (y > by0 && C_MI[i - 320]) || (y < by1 && C_MI[i + 320]))) R.pset(x, y, k); }
}

// un tubo que se afina a lo largo de unos puntos [[x, y, radio]…], hecho de bolitas: devuelve elipsoides para c_mBulto
const c_mTubo = (P, g, z = 0, ses = 0) => { const E = []; for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.8)); for (let j = 0; j < n; j++) { const u = j / n, r = lerp(a[2], b[2], u); E.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u), r, r, z, g, ses]); } } return E; };

const C_MMARFIL = c_mR('#5c4630', '#8e7450', '#bc9e70', '#dec898', '#f2e6c4', '#fffbec');

// UN COLMILLO: raíz en (x, y), hacia el ángulo a, de largo l, con curva cu (rad en total) y radio r; con vetas y la raíz más oscura
function c_mColmillo(R, x, y, a, l, cu, r, o = {}) {
  const P = [], n = Math.max(6, Math.round(l / 2)); let X = x, Y = y; for (let i = 0; i <= n; i++) { const u = i / n; P.push([X, Y, Math.max(0.5, r * (1 - Math.pow(u, 1.55) * 0.88))]); const b = a + cu * u; X += Math.cos(b) * l / n; Y += Math.sin(b) * l / n; }
  c_mBulto(R, c_mTubo(P, o.g ?? C_MMARFIL), { k: o.k, am: 0.4, luz: o.luz });
  if (r > 2) { for (let i = 1; i < n * 0.55; i++) if (i % 3) R.pset(P[i][0] + 0.4, P[i][1] + P[i][2] * 0.35, hex('#c8ac7c')); R.disco(x + 0.3, y + 0.3, r * 0.62, hex('#8e7450')); R.disco(x + 0.3, y + 0.3, r * 0.3, hex('#5c4630')); }
  return P[n];
}

// NUBES de tres tonos: una nube de bolas con la luz arriba y la panza en sombra; g: [sombra, medio, claro, brillo]
const c_mNube = (R, id, w, a, g) => c_mCapa(R, 'c_m-nube' + id, () => { const k = [...id].reduce((s, l) => (s * 7 + l.charCodeAt(0)) % 97, 3), cx = 160, by = 90, B = []; for (let i = 0; i < 9 + w / 9; i++) { const u = h(i, k, 3) * 2 - 1, r = a * (0.34 + 0.5 * h(i, k, 4)) * (1 - Math.abs(u) * 0.55); B.push([cx + u * w * 0.46, by - r * 0.55 - (1 - u * u) * a * 0.35 * h(i, k, 5), r]); }
  for (let y = by - a * 2 | 0; y <= by; y++) for (let x = cx - w * 0.7 | 0; x <= cx + w * 0.7; x++) { let m = -9; for (const [bx, b, r] of B) { const q = 1 - Math.hypot((x - bx) / 1.7, y - b) / r; if (q > 0) m = Math.max(m, q * 0.4 + (b - y) / r * 0.5 + 0.42 - (by - y < a * 0.24 ? 0.34 : 0) + (bx - x) / r * 0.1); } if (m > -9) R.pset(x, y, c_mT(g, m * 3.1, x, y, 0.5)); } });

const c_mNubes = (R, t, L, g, id) => { for (let i = 0; i < L.length; i++) { const [x, y, w, a, v] = L[i]; c_mPon(R, c_mNube(R, id + i, w, a, g), x - 160 - t * v, y - 90, t, { vuelta: 420 }); } };

// cielo tramado por una rampa de arriba (y 0) al horizonte, con bandas de bruma onduladas y el resplandor de un sol [x, y, radio, color, fuerza]
function c_mCielo(R, g, hz, o = {}) {
  const N = g.length - 1; for (let y = 0; y <= hz; y++) for (let x = 0; x < 320; x++) { let f = Math.pow(y / hz, o.pot ?? 1) * N + (c_mN(x * 0.02, y * 0.12) - 0.5) * 0.9 + (c_mN(x * 0.07 + 4, y * 0.5) - 0.5) * 0.35; if (o.sol) { const q = 1 - Math.hypot((x - o.sol[0]) / 1.5, y - o.sol[1]) / o.sol[2]; if (q > 0) f += q * q * N * 0.62; } R.pset(x, y, c_mT(g, f, x, y, 0.85)); }
}

// EL MAR: rizos en perspectiva desde el horizonte hz hasta y1; g: rampa de 6 (hondo a espuma); o.sol: x del camino de luz [x, color]; o.va: la corriente
function c_mMar(R, t, hz, y1, g, o = {}) {
  const va = o.va ?? 0, B = R.buf, esp = o.brillo ?? 1;
  for (let y = hz; y <= y1; y++) { const q = y - hz + 1.5, lq = Math.log(q) * 9.5 + q * 0.05, es = 1 / (2.6 + q * 0.135), cl = 1.9 - Math.min(1.5, q / 58) + (o.ses ?? 0), sol = o.sol ? 2 + q * 0.32 : 0;
    for (let x = 0; x < 320; x++) { const u = (x + va * q * 0.02) * es, a = c_mN(u * 0.55 - t * 0.35, lq + t * 0.5), b = c_mN(u * 0.9 + t * 0.4 + 7, lq * 1.9 - t * 0.3); let f = cl + (a - 0.5) * 2.1 + (b - 0.5) * 1.1; if (a > 0.72 && b > 0.52) f += esp;
      if (sol) { const p = 1 - Math.abs(x - o.sol[0]) / (sol + 14); if (p > 0 && a * 0.6 + b * 0.5 + p * 0.45 + (c_mN(x * 0.5, y * 1.3 - t * 2) - 0.5) * 0.35 > 0.95 + q * 0.0016) { B[y * 320 + x] = p > 0.55 ? o.sol[1] : u_mezcla(g[4], o.sol[1], 0.55); continue; } }
      B[y * 320 + x] = c_mT(g, f, x, y, 0.35); } }
}

// UN TÉMPANO: P, la silueta de arriba [[x, y]…]; wy, la flotación; o.luz ±1: de qué lado le da el sol; o.g: rampa de 7; o.arco [x, y, rx, ry]: un
// arco abierto; caras planas (celdas) con su tono, grietas azules, nieve en la cresta y la muesca turquesa que hace el agua
const C_MHIELO = c_mR('#28527a', '#3c74a0', '#5a9cc2', '#86c0da', '#b6dcea', '#e0f0f4', '#fff8e8');

function c_mHielo(R, P, wy, o = {}) {
  const g = o.g ?? C_MHIELO, luz = o.luz ?? 1, k = o.k ?? 0, x0 = Math.round(P[0][0]), x1 = Math.round(P[P.length - 1][0]), top = Math.min(...P.map((p) => p[1])), al = wy - top, S = [], n = Math.round((x1 - x0) * al / (o.cara ?? 150)) + 5;
  for (let i = 0; i < n; i++) S.push([lerp(x0, x1, h(i, k, 11)), lerp(top, wy, h(i, k, 12)), h(i, k, 13)]);
  const alt = (x) => { for (let i = 0; i < P.length - 1; i++) if (x >= P[i][0] && x <= P[i + 1][0]) return lerp(P[i][1], P[i + 1][1], (x - P[i][0]) / Math.max(1, P[i + 1][0] - P[i][0])) + (c_mN(x * 0.55 + k, 3) - 0.5) * 2.4; return wy; };
  const hueco = (x, y) => { if (!o.arco) return 9; const [ax, ay, rx, ry] = o.arco; return Math.hypot((x - ax) / rx, y > ay ? 0 : (y - ay) / ry); };
  for (let x = x0; x <= x1; x++) { const a = Math.round(alt(x)), pe = alt(x + 3) - alt(x - 3);
    for (let y = a; y <= wy; y++) { const hu = hueco(x, y); if (hu < 1) continue; let m = 1e9, m2 = 1e9, q = 0; for (const s of S) { const d = Math.hypot((x - s[0]) * 1.5 + (y - s[1]) * 0.35, y - s[1]); if (d < m) { m2 = m; m = d; q = s; } else if (d < m2) m2 = d; }
      let f = 2.1 + q[2] * 2.5 + ((x - (x0 + x1) / 2) / (x1 - x0)) * luz * 2.2 + (c_mN(x * 0.3, y * 0.16) - 0.5) * 1; if (y - a < 9) f += c_mK(pe * -luz * 0.12, -0.9, 0.9);
      if (m2 - m < 0.9) f -= 1.1; if (y - a < 1.5 + 2.4 * c_mN(x * 0.25, k)) f = 5.4 + luz * ((x - x0) / (x1 - x0) - 0.4); if (hu < 1.16) f = 1.1; if (wy - y < 3) f = wy - y < 1 ? 0.4 : 1.6; else if (wy - y < 5) f += 0.9;
      const v = (x * 0.8 + y * 0.45 + k * 7) % 37; if (v > 0 && v < 1.1 && y - a > 4) f = 2.1; R.pset(x, y, c_mT(g, f, x, y, 0.5)); } }
}

// espuma pegada a algo en el agua, entre x0 y x1 en la línea y
const c_mEspuma = (R, x0, x1, y, t, k = 0, c = '#e8f6fa') => { const E = hex(c); for (let x = Math.round(x0); x <= x1; x++) { const a = Math.sin(x * 0.7 + k * 3 - t * 2.6) + Math.sin(x * 0.23 + t * 1.7 + k); if (a > 0.35) R.pset(x, Math.round(y + (a > 1.2 ? 1 : 0)), E); } };

// aves: gaviota posada (o.posada) o en vuelo, de 7 px, blanca con la espalda gris y las puntas negras
function c_mAve(R, x, y, t, o = {}) {
  x = Math.round(x); y = Math.round(y); const W = hex('#fbfbf4'), G = hex('#a4b0bc'), K = hex('#2c2c3a'), d = o.dir ?? 1; if (o.posada) { const m = Math.sin(t * 1.7 + x) > 0.7 ? 1 : 0; R.rect(x - 2, y - 3, x + 2, y - 2, W); R.rect(x - 2 - (d > 0 ? 1 : -1), y - 3, x + 1, y - 3, G); R.pset(x + 2 * d, y - 4 + m, W); R.pset(x + 3 * d, y - 4 + m, hex('#e8b03c')); R.pset(x - 3 * d, y - 2, K); R.pset(x, y - 1, hex('#d8944a')); return; }
  const a = Math.sin(t * (o.v ?? 7) + (o.k ?? 0)), e = Math.round(a * 2); R.pset(x - 1, y, W); R.pset(x, y, W); R.pset(x + 1, y, W); R.pset(x + 2 * d, y, W); R.pset(x + 3 * d, y, hex('#e8b03c')); for (const s of [-1, 1]) { R.pset(x + s * 2 - d, y - (e > 0 ? 1 : 0), G); R.pset(x + s * 3 - d, y - Math.round(e * 0.7), G); R.pset(x + s * 4 - d, y - e, W); R.pset(x + s * 5 - d, y - Math.round(e * 0.8), K); }
}

// gente pequeña de fondo (11 px): o.c ropa, o.p pelo o gorro, o.anda, o.dir, o.carga (un saco al hombro), o.trabaja (brazo que sube y baja)
function c_mGente(R, x, y, t, o = {}) {
  x = Math.round(x); y = Math.round(y); const K = hex('#2a1c24'), c = hex(o.c ?? '#7a4a34'), cs = u_mezcla(c, K, 0.35), p = hex(o.p ?? '#5a3a24'), S = hex('#eab488'), f = o.anda ? Math.floor(t * 6 + x * 0.1) % 2 : 0, b = o.anda && f ? 1 : 0, d = o.dir ?? 1;
  R.rect(x - 2, y, x + 3, y, u_mezcla(R.pget(x, y), K, 0.4)); R.rect(x - 1 - f, y - 3, x - 1 - f, y - 1, K); R.rect(x + 1 + f, y - 3, x + 1 + f, y - 1, K); R.rect(x - 2, y - 7 - b, x + 2, y - 3 - b, c); R.rect(x + (d > 0 ? -2 : 1), y - 7 - b, x + (d > 0 ? -1 : 2), y - 3 - b, cs); R.rect(x - 1, y - 10 - b, x + 1, y - 8 - b, S); R.rect(x - 1, y - 11 - b, x + 1, y - 10 - b, p); R.pset(x - d, y - 9 - b, p); R.pset(x + d, y - 9 - b, K);
  if (o.carga) { R.rect(x - 3, y - 12 - b, x + 1, y - 9 - b, hex('#c8a878')); R.rect(x - 3, y - 10 - b, x + 1, y - 9 - b, hex('#94744c')); }
  if (o.trabaja) { const a = Math.round(Math.sin(t * 5 + x) * 2); R.linea(x + d * 2, y - 6, x + d * 4, y - 6 - a, S); }
}

// tablas: un paño de madera con vetas, juntas y clavos. o.v: verticales; o.an: ancho de tabla; g: rampa de 5
function c_mTablas(R, x0, y0, x1, y1, g, o = {}) {
  const an = o.an ?? 9, k = o.k ?? 0, base = o.f ?? 2.2; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const a = o.v ? x - x0 : y - y0, l = o.v ? y : x, n = Math.floor(a / an), r = a - n * an, z = h(n, k, 21); let f = base + (z - 0.5) * 1.3 + (c_mN(a * 0.95 + n * 9, l * 0.07 + z * 40) - 0.5) * 2 + (c_mN(a * 0.3 + n * 5, l * 0.03 + 9) > 0.66 ? -0.6 : 0); if (r === 0) f = 0; else if (r === 1) f += 0.9; else if (r === an - 1) f -= 0.7;
    const ju = Math.floor((l + z * 90) / 74), jj = (l + z * 90) % 74; if (o.junta !== false && jj < 1) f = 0.3; else if (o.junta !== false && (jj | 0) === 3 && (r === 2 || r === an - 3) && ju > -9) f = 0; if (o.sombra) f += o.sombra(x, y); R.pset(x, y, c_mT(g, f, x, y, 0.45)); }
}

// suelo de tablas o losas en perspectiva hacia (cx, yv): o.losas: con juntas cruzadas; o.an: ancho de la tabla en primer término
function c_mSuelo(R, y0, y1, g, o = {}) {
  const cx = o.cx ?? 160, yv = o.yv ?? 40, an = o.an ?? 0.16; for (let y = y0; y <= y1; y++) { const p = y - yv; for (let x = 0; x < 320; x++) { let f, n, r, l; if (o.atraviesa) { l = 90 / p * 26; n = Math.floor(l); r = l - n; f = 2.1 + (h(n, 3, 31) - 0.5) * 1.2 + (c_mN(x * 0.06 + n * 11, y * 0.8) - 0.5) * 1.7; if (r < 90 * 26 / p / p * 0.9) f = 0.2; const j = (x + h(n, 5, 32) * 170 - 160) / p * 90; if (Math.abs((j % 150 + 150) % 150) < 90 / p) f = 0.5; }
    else { const u = (x - cx) / p / an; n = Math.floor(u); r = u - n; l = 900 / p; f = 2.1 + (h(n, 3, 31) - 0.5) * 1.1 + (c_mN(u * 7, l * 1.3 + n * 7) - 0.5) * 1.8; if (r < 1 / p / an * 0.95) f = 0.2; else if (r < 2 / p / an) f += 0.6; const j = (l * (o.losas ? 0.8 : 0.22) + h(n, 7, 33) * 5) % 1; if (j < 900 / p / p * (o.losas ? 0.8 : 0.22)) f = 0.5; }
    if (o.sombra) f += o.sombra(x, y); R.pset(x, y, c_mT(g, f, x, y, 0.45)); } }
}

// sombra suave en el suelo (elipse tramada); sobre un hueco de una capa no pinta nada
const c_mSombra = (R, cx, cy, rx, ry, a = 0.42) => { const K = hex('#161222'); for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const q = 1 - Math.hypot((x - cx) / rx, (y - cy) / ry); if (q > 0 && x >= 0 && x < 320 && y >= 0 && y < 180 && R.pget(x, y)) R.pset(x, y, u_mezcla(R.pget(x, y), K, a * Math.min(1, q * 2.2))); } };

// un haz de luz (polígono) que aclara lo que hay, con motas de polvo que bajan
const c_mHaz = (R, P, col, a) => R.poligono(P, (x, y) => u_mezcla(R.pget(x, y), col, a * (0.75 + C_MB4[((y & 3) << 2) | (x & 3)] * 0.5)));

const c_mMotas = (R, t, x0, y0, x1, y1, n, col) => { for (let i = 0; i < n; i++) { const v = h(i, 1, 41), x = x0 + ((h(i, 2, 42) * (x1 - x0) + Math.sin(t * 0.5 + i) * 6 + t * 2 * v) % (x1 - x0)), y = y0 + ((h(i, 3, 43) * (y1 - y0) + t * (2 + v * 4)) % (y1 - y0)); if (Math.sin(t * 1.3 + i * 2) > -0.2) R.pset(x, y, u_mezcla(R.pget(x | 0, y | 0), col, 0.65)); } };

// la llama de una vela con su halo; (x, y): la mecha
function c_mLlama(R, x, y, t, r = 22) {
  const L = 1 + 0.07 * Math.sin(t * 11 + x) + 0.05 * Math.sin(t * 17.3), rr = r * L; for (let j = -rr | 0; j <= rr; j++) for (let i = -rr | 0; i <= rr; i++) { const q = 1 - Math.hypot(i, j) / rr; if (q <= 0) continue; const X = x + i, Y = y - 3 + j; if (X < 0 || X > 319 || Y < 0 || Y > 179) continue; R.pset(X, Y, u_mezcla(R.pget(X, Y), hex('#ffb648'), q * q * 0.5)); }
  const s = Math.round(Math.sin(t * 7 + x) * 0.8); R.pset(x, y, hex('#3a2414')); R.rect(x - 1, y - 4, x + 1, y - 1, hex('#ff9a3a')); R.rect(x, y - 5, x, y - 1, hex('#ffe08a')); R.pset(x + s, y - 6, hex('#ffb648')); R.pset(x + s, y - 7, hex('#ff9a3a')); R.pset(x, y - 2, hex('#fffbe0'));
}

// un monte: silueta por ruido, nieve arriba y roca abajo, con las aristas que caen en diagonal (lado al sol y lado en sombra)
function c_mMonte(R, base, g, s, fr, alto, o = {}) {
  const cu = (x) => c_mN2(x * fr + s, s), X0 = o.x ?? 0, li = o.nieve ?? 0.4, lu = o.luz ?? (() => 1);
  for (let x = 0; x < 320; x++) { const X = x + X0, al = alto(x, cu(X)), top = Math.round(base - al); for (let y = top; y < base; y++) { const d = y - top, ru = c_mN(X * 0.21 + s, y * 0.17), q = X + (ru - 0.5) * 13, pe = (c_mN2((q + d * 0.8 + 2.5) * fr + s, s) - c_mN2((q + d * 0.8 - 2.5) * fr + s, s)) * lu(x), de = (c_mN2((q - d * 0.6 + 1.5) * fr * 2.4 + s, s + 4) - c_mN2((q - d * 0.6 - 1.5) * fr * 2.4 + s, s + 4)); const ni = d < al * li + (ru - 0.5) * 9 + (de > 0 ? 3 : -2); R.pset(x, y, c_mT(g, (ni ? 3.1 : 1.3) + (pe > 0 ? 0.75 : -0.75) + (de > 0.02 ? 0.5 : de < -0.02 ? -0.5 : 0) + (c_mN(X * 0.4, y * 0.35) - 0.5) * 1.1 + Math.min(0.5, d * 0.01), x, y, 0.4)); } }
}

// ·· C1 · la barca ··
const C_MCASCO = c_mR('#2c1a18', '#4a2e22', '#6e4830', '#93663e', '#b88a54', '#dcb47a'), C_MCASCOD = c_mR('#1e1418', '#33211e', '#4c3226', '#66462f', '#80603e', '#9a7a52'), C_MAGUA = c_mR('#16304c', '#1f4464', '#2c5c80', '#44809e', '#74aec2', '#d4eef2');

// LA BARCA DE SEIS REMOS EN VOLUMEN: c_mBarca(t, o) da el proyector P(l, b, z) → [x, y, fondo] (l a lo largo, −92 popa a 92 proa; b a lo ancho,
// + hacia nosotros; z sobre el agua) con el giro (o.giro 0–1: una vuelta entera), el cabeceo y el sitio de cada uno. La usan morsas
// (el fondo, los bancos y los remos de allá) y morsasDelante (el costado y los remos de acá), así que las dos reciben la misma o.
const C_ML = [-70, -44, -21, 2, 25, 48, 71];   // el asiento de Atom (el de más a popa) y los seis remeros, de popa a proa

function c_mBarca(t, o = {}) {
  const th = (o.giro ?? 0) * Math.PI * 2, co = Math.cos(th), si = Math.sin(th), cx = o.x ?? 155, y0 = o.y ?? 140, me = Math.sin(t * 1.5) * 1.2, ca = Math.sin(t * 1.1 + 1) * 0.013, fase = o.remos ?? t * 0.5;
  const P = (l, b, z) => { const X = l * co - b * si, Z = l * si + b * co; return [cx + X, y0 + Z * 0.28 - z + me + X * ca, Z]; };
  const m = (u) => 13 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), 2.7)), 0.75), alto = (u) => 13 + 17 * Math.pow(Math.abs(u), 5);
  // el golpe de remo de cada asiento: s −1 (brazos estirados) a 1 (al pecho); agua: la pala está dentro
  const golpe = (i) => { const rev = i === 0 ? o.atomReves !== false : o.reves === i - 1, f = (((fase + (rev ? 0.5 : 0) + (i - 1) * 0.012) % 1) + 1) % 1; return { rev, s: -Math.cos(f * Math.PI * 2), agua: f > 0.02 && f < 0.5, f }; };
  const sitio = (i) => { const g = golpe(i), d = g.rev ? -1 : 1, l = C_ML[i] + d * g.s * 1.4, [x, y, z] = P(l, 0, i ? 9 : 14), mano = P(C_ML[i] - d * 7.5 + d * g.s * 3, 2, 17.5); return { x, suelo: y, z, dir: (co >= 0 ? -1 : 1) * d, mano: [Math.round(mano[0]), Math.round(mano[1])] }; };
  return { P, m, alto, golpe, sitio, co, si, me, fase, y0, cx };
}

// el casco: por = 'fondo' (por dentro del costado de allá, las cuadernas, el suelo y los bancos) o 'delante' (por fuera, el de acá)
function c_mCascoPinta(R, t, o, por) {
  const { P, m, alto, co, si, golpe } = c_mBarca(t, o), Q = [], NU = 26, NT = 5, K = hex('#1c1420'), uno = (p) => [Math.round(p[0]), Math.round(p[1])];
  if (por === 'fondo') { // el suelo
    const S = []; for (let i = 0; i <= 20; i++) { const u = -0.95 + i * 0.095; S.push(P(u * 92, -m(u) * 0.8, 3)); } for (let i = 20; i >= 0; i--) { const u = -0.95 + i * 0.095; S.push(P(u * 92, m(u) * 0.8, 3)); } R.poligono(S, (x, y) => c_mT(C_MCASCOD, 1.7 + (c_mN(x * 0.2, y * 0.9) - 0.5) * 1.6, x, y)); }
  for (const s of [-1, 1]) for (let i = 0; i < NU; i++) { const u0 = -1 + i * 2 / NU, u1 = u0 + 2 / NU, um = (u0 + u1) / 2, dm = (m(u1) - m(u0)) / (92 * 2 / NU), nz = -dm * si + s * co; // la cara mira hacia acá si su normal tiene fondo positivo
    const fuera = nz > 0; if ((por === 'delante') !== fuera) continue; const nx = -dm * co - s * si; Q.push({ s, u0, u1, um, nx, i, z: P(um * 92, s * m(um), 0)[2], fuera }); }
  Q.sort((a, b) => a.z - b.z);
  const pt = (u, s, k) => { const v = k / NT, w = Math.min(1, 0.6 + v * 0.62 - v * v * 0.2), hh = alto(u); return P(u * 92 * (0.93 + 0.07 * v), s * m(u) * w, -2 + (hh + 2) * v); };
  for (const q of Q) for (let k = 0; k < NT; k++) { const a = pt(q.u0, q.s, k), b = pt(q.u1, q.s, k), c = pt(q.u1, q.s, k + 1), d = pt(q.u0, q.s, k + 1), g = q.fuera ? C_MCASCO : C_MCASCOD, base = q.fuera ? 1.5 + k * 0.34 + q.nx * 0.9 + (h(k, q.s, 51) - 0.5) * 0.7 : 1.3 + k * 0.2;
    R.poligono([a, b, [c[0], c[1] - 0.6], [d[0], d[1] - 0.6]], (x, y) => c_mT(g, base + (c_mN(x * 0.09 + k * 7, y * 1.1 + k * 3) - 0.5) * 1.5, x, y, 0.4));
    if (k) { R.linea(...uno(a), ...uno(b), q.fuera ? C_MCASCO[k < 2 ? 0 : 1] : C_MCASCOD[0]); if (q.fuera && q.i % 2 === 0) R.pset(Math.round(a[0]), Math.round(a[1]) - 1, C_MCASCO[5]); } }
  if (por === 'fondo') { // cuadernas y bancos
    for (let i = 1; i < 14; i++) { const u = -1 + i / 7, s = co >= 0 ? -1 : 1, a = P(u * 92, s * m(u) * 0.95, alto(u) - 1), b = P(u * 92, s * m(u) * 0.55, 3); R.linea(...uno(a), ...uno(b), C_MCASCOD[4]); R.linea(Math.round(a[0]) + 1, Math.round(a[1]), Math.round(b[0]) + 1, Math.round(b[1]), C_MCASCOD[0]); }
    for (let i = 0; i < 7; i++) { const u = C_ML[i] / 92, w = m(u) * 0.9, a = P(C_ML[i] - 3, -w, 7), b = P(C_ML[i] + 4, -w, 7), c = P(C_ML[i] + 4, w, 7), d = P(C_ML[i] - 3, w, 7); R.poligono([a, b, c, d], C_MCASCO[3]); R.linea(...uno(d), ...uno(c), C_MCASCO[1]); R.linea(...uno(a), ...uno(b), C_MCASCO[4]); } }
  // la regala (el canto de arriba) de esa mitad, con su filo de luz
  for (const q of Q) { const a = uno(P(q.u0 * 92, q.s * m(q.u0), alto(q.u0))), b = uno(P(q.u1 * 92, q.s * m(q.u1), alto(q.u1))); if (q.fuera) R.linea(a[0], a[1] + 2, b[0], b[1] + 2, K); R.linea(a[0], a[1] + 1, b[0], b[1] + 1, C_MCASCO[q.fuera ? 3 : 2]); R.linea(...a, ...b, C_MCASCO[q.fuera ? 5 : 4]); if (!q.fuera) R.linea(a[0], a[1] - 1, b[0], b[1] - 1, K); }
  // las dos rodas, curvas y lisas (sin cabeza de dragón): la de acá, delante
  for (const e of [-1, 1]) { const z = e * si, aca = Math.abs(si) < 0.12 ? true : z > 0; if ((por === 'delante') !== aca) continue; const T = []; for (let i = 0; i <= 8; i++) { const v = i / 8, p = P(e * (84 + 9 * v + 4 * v * v), 0, -2 + 45 * v); T.push([p[0], p[1], 2.3 - v * 0.8]); } const f = P(e * 95, 0, 45.5); T.push([f[0], f[1], 1.8]); c_mBulto(R, c_mTubo(T, C_MCASCO), { am: 0.4 }); }
  // los remos de ese lado
  for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const lado = s * co; if (Math.abs(co) < 0.05 ? por === 'fondo' : (por === 'delante') !== (lado > 0)) continue; c_mRemo(R, t, o, i, s, golpe(i)); }
}

// una vara con su contorno, su luz y su sombra, se incline como se incline
function c_mVara(R, x0, y0, x1, y1, cl = '#e8c48c', os = '#9a7044') {
  const v = Math.abs(y1 - y0) > Math.abs(x1 - x0), K = hex('#1c1420'); for (const [d, c] of [[-1, K], [2, K], [0, hex(cl)], [1, hex(os)]]) R.linea(Math.round(x0) + (v ? d : 0), Math.round(y0) + (v ? 0 : d), Math.round(x1) + (v ? d : 0), Math.round(y1) + (v ? 0 : d), c);
}

// un remo: de la empuñadura (donde va la mano) al tolete y a la pala, que entra en el agua, salpica y gotea al salir
function c_mRemo(R, t, o, i, s, g) {
  const { P, m, alto } = c_mBarca(t, o), d = g.rev ? -1 : 1, lp = C_ML[i] - d * 7.5, u = lp / 92, w = m(u), lev = g.agua ? 0 : Math.sin((g.f - 0.5) * Math.PI * 2) * 8, a = P(lp + d * g.s * 3.4, s * 3, 17), p = P(lp, s * w, alto(u) + 1), e = P(lp - d * g.s * 13, s * (w + 27), -1 + lev), K = hex('#1c1420');
  c_mVara(R, a[0], a[1], e[0], e[1]);
  // la pala
  const vx = e[0] - p[0], vy = e[1] - p[1], n = Math.hypot(vx, vy) || 1, ux = vx / n, uy = vy / n; c_mBulto(R, c_mTubo([[e[0] - ux * 3, e[1] - uy * 3, 1.3], [e[0] + ux * 2, e[1] + uy * 2, 2.3], [e[0] + ux * 6, e[1] + uy * 6, 2]], c_mR('#5a3c26', '#8a6440', '#b89060', '#dcb884', '#f0d8a8')), { am: 0.3 });
  // el tolete con su estrobo de cuerda
  R.rect(Math.round(p[0]) - 1, Math.round(p[1]) - 2, Math.round(p[0]) + 1, Math.round(p[1]) + 1, K); R.pset(Math.round(p[0]), Math.round(p[1]) - 1, hex('#d8c08c'));
  const X = Math.round(e[0] + ux * 4), Y = Math.round(P(lp - d * g.s * 13, s * (w + 30), 0)[1]), W = hex('#e8f6fa'), W2 = hex('#a8d4e0');
  if (g.agua) { for (let q = -6; q <= 6; q++) if (Math.sin(q * 1.3 + t * 9 + i) > -0.2) R.pset(X + q, Y + 1 + (Math.abs(q) > 4 ? 1 : 0), Math.abs(q) < 4 ? W : W2); if (g.f < 0.16) for (let q = 0; q < 6; q++) { const v = g.f / 0.16, dx = (h(q, i, 61) - 0.5) * 14 * v, dy = -Math.sin(v * Math.PI) * (3 + 6 * h(q, i, 62)); R.pset(Math.round(X + dx), Math.round(Y + dy), W); } }
  else for (let q = 0; q < 3; q++) { const v = (g.f * 5 + q / 3) % 1; R.pset(X - q, Math.round(lerp(e[1] + 2, Y, v)), W2); if (v > 0.85) { R.pset(X - q - 2, Y + 1, W2); R.pset(X - q + 2, Y + 1, W2); } }
}

// el norte: el cielo del sol bajo, la costa nevada, los témpanos (cada uno en su capa, con su reflejo) y el mar con el camino de luz
const C_MNORTE = c_mR('#4a86b4', '#6aa4c8', '#92c2d8', '#bcd8dc', '#e4e2cc', '#f8dcA4', '#ffcf86');

function c_mNorte(R, t) {
  R.copiar(c_mFijo(R, 'c_m-norte', () => {
    c_mCielo(R, C_MNORTE, 82, { pot: 1.15, sol: [176, 62, 34] });
    // el sol bajo, con su halo en anillos tramados
    for (let y = 40; y < 84; y++) for (let x = 140; x < 212; x++) { const d = Math.hypot(x - 176, y - 62); if (d < 9) R.pset(x, y, d < 7 ? hex('#fffbe4') : hex('#fff0b4')); else if (d < 15 && C_MB4[((y & 3) << 2) | (x & 3)] < 0.45 - (d - 9) / 7) R.pset(x, y, hex('#ffeab0')); }
    // la costa del norte: dos cadenas de montes con nieve, glaciares y roca en sombra
    const an = (a) => (x, n) => a * (0.25 + 1.1 * n) * (0.55 + 0.45 * Math.abs(x - 170) / 150), sol = (x) => (x < 176 ? 1 : -1);
    c_mMonte(R, 82, c_mR('#7a9cb8', '#94b4c8', '#b4ccd6', '#dce6e2', '#f8eed8'), 3, 0.032, an(16), { luz: sol, nieve: 0.6 }); c_mMonte(R, 83, c_mR('#4a6884', '#5e7e98', '#84a4b6', '#c4d8dc', '#f6f0e0'), 8, 0.04, an(11), { luz: sol });
  }));
  c_mNubes(R, t, [[20, 30, 74, 13, 2.2], [150, 24, 58, 10, 1.6], [262, 56, 66, 9, 2.6]], c_mR('#8aacc4', '#c4d4d6', '#f4ecd8', '#fffaf0'), 'n1');
  c_mNubes(R, t, [[90, 52, 44, 6, 1], [215, 40, 52, 7, 0.8], [330, 48, 40, 5, 1.1]], c_mR('#a4bccc', '#dcdcd0', '#fbeccc', '#fff8e4'), 'n2');
  c_mMar(R, t, 82, 179, C_MAGUA, { sol: [176, hex('#ffedb4')], va: t * 14, ses: 0.1 });
}

// la barca compañera, lejos: cuatro remeros de un punto y sus remos que se mueven a la vez; x, y: la flotación
function c_mBarquita(R, x, y, t, dir = 1) {
  x = Math.round(x); y = Math.round(y + Math.sin(t * 1.4 + x) * 0.6); const K = hex('#33211e'), f = Math.sin(t * 3.1), W = hex('#e8f6fa'); for (let i = -13; i <= 13; i++) { const a = Math.abs(i) > 10 ? Math.abs(i) - 10 : 0; R.rect(x + i, y - 3 - a * 1.6, x + i, y - (Math.abs(i) > 11 ? 2 : 0), i % 5 ? hex('#7a5236') : K); R.pset(x + i, Math.round(y - 3 - a * 1.6), hex('#c89a62')); }
  for (let i = 0; i < 4; i++) { const px = x - 8 + i * 5; R.rect(px, y - 6, px + 1, y - 4, hex(['#8a4a34', '#4a6a7c', '#7a7a4a', '#a8743c'][i])); R.rect(px, y - 8, px + 1, y - 7, hex('#eab488')); R.pset(px, y - 9, K); R.pset(px + 1, y - 9, K); const e = px - 2 + Math.round(f * 4) * dir; R.linea(px, y - 3, e, y + 3, hex('#d8b880')); R.pset(e, y + 3, W); R.pset(e - 1, y + 4, W); }
  c_mEspuma(R, x - 15, x + 15, y + 1, t, 3);
}

// una foca curiosa que asoma la cabeza (u 0–1: cuánto) y mira hacia dir
function c_mFoca(R, x, y, t, u, dir = -1) {
  if (u <= 0.02) return; const g = c_mR('#1c2430', '#34404e', '#566472', '#8494a0', '#b8c4ca'); R.recorte([0, 0, 319, y]); c_mBulto(R, [[0, 3, 6, 8, 0, g], [2, -4, 5, 5, 1, g], [6, -3, 2.6, 2.4, 3, g, 0.5]], { x, y: y + (1 - u) * 14, dir, rug: 0.8 }); const e = Math.round(y - 5 + (1 - u) * 14); R.rect(x + 4 * dir, e, x + 4 * dir + (dir > 0 ? 0 : 0), e + 1, hex('#0e1018')); R.pset(x + 4 * dir, e, hex('#ffffff')); R.pset(x + 8 * dir, e + 1, hex('#0e1018')); R.recorte(null); c_mEspuma(R, x - 9, x + 9, y, t, 5); for (const r of [12, 17]) for (let a = 0; a < 6.28; a += 0.2) if (Math.sin(a * 5 + t * 3) > 0.2) R.pset(Math.round(x + Math.cos(a) * r), Math.round(y + 1 + Math.sin(a) * r * 0.24), hex('#a8d4e0'));
}

function c_mBarcaVista(R, t, o) {
  c_mNorte(R, t);
  // los témpanos: lejanos (casi quietos), los dos enormes de los lados y los bloques sueltos
  const cap = (k, P, wy, oo) => [c_mCapa(R, 'c_m-' + k, () => c_mHielo(R, P, wy, oo)), wy];
  const pon = ([S, wy], dx, f = 0.6) => { c_mPon(R, S, dx, 0, t, { refleja: [wy, f] }); c_mEspuma(R, S.x0 + dx - 1, S.x1 + dx + 1, wy + 1, t, wy); };
  const va = o.quieta ? 0 : t;
  pon(cap('t1', [[112, 87], [114, 78], [120, 74], [126, 70], [131, 76], [139, 75], [143, 81], [146, 87]], 88, { k: 3, luz: 1, cara: 70 }), -va * 0.5);
  pon(cap('t2', [[212, 89], [214, 82], [221, 72], [226, 76], [234, 66], [240, 74], [247, 79], [251, 89]], 90, { k: 5, luz: -1, cara: 70 }), -va * 0.6);
  c_mBarquita(R, 138 + va * 0.5, 97, t);
  pon(cap('t3', [[-24, 90], [-20, 58], [-8, 47], [4, 34], [14, 30], [24, 41], [36, 38], [46, 52], [57, 50], [66, 66], [76, 70], [86, 84], [92, 99]], 100, { k: 1, luz: 1 }), -va * 1.1, 0.7);
  pon(cap('t4', [[232, 103], [235, 84], [241, 70], [252, 61], [263, 52], [276, 49], [288, 53], [300, 50], [312, 56], [324, 54], [350, 64], [356, 103]], 104, { k: 9, luz: -1, arco: [291, 90, 15, 17] }), -va * 1.3, 0.7);
  // las aves posadas en la cresta y las que cruzan
  for (const [x, y, d] of [[13, 30, 1], [36, 38, -1]]) c_mAve(R, x - Math.round(va * 1.1), y, t, { posada: true, dir: d });
  for (let i = 0; i < 4; i++) c_mAve(R, ((60 + i * 74 + t * (11 + i * 3)) % 360) - 20, 44 + i * 7 + Math.sin(t * 0.9 + i * 2) * 4, t, { k: i * 2 });
  // bloques de hielo suelto que pasan más deprisa, y la foca que mira
  const blo = (k, w, a, x, y, v, f) => { const S = c_mCapa(R, 'c_m-b' + k, () => c_mHielo(R, [[160 - w, y - 1], [160 - w * 0.7, y - a * 0.8], [160 - w * 0.1, y - a], [160 + w * 0.6, y - a * 0.6], [160 + w, y - 1]], y, { k: k + 20, luz: 1, cara: 40 })), X = ((x - va * v + 60) % 420 + 420) % 420 - 60; c_mPon(R, S, X - 160, 0, t, { refleja: [y, f] }); c_mEspuma(R, X - w, X + w, y + 1, t, k); };
  blo(1, 13, 7, 60, 112, 3, 0.6); blo(2, 9, 5, 210, 116, 3.4, 0.6); blo(3, 17, 9, 318, 124, 4.4, 0.65); blo(4, 7, 4, 128, 122, 4, 0.6);
  const uf = c_mS(0.6, 1.2, t % 9) - c_mS(5.4, 6, t % 9); c_mFoca(R, 288, 157, t, uf, -1);
  // la sombra y el reflejo oscuro del casco en el agua, y su estela
  const G = c_mBarca(t, o), an = Math.max(16, Math.abs(G.co) * 92), al = 7 + Math.abs(G.si) * 20, SO = hex('#142a42');
  for (let y = 134; y < 176; y++) for (let x = Math.round(155 - an); x <= 155 + an; x++) { const q = Math.hypot((x - 155) / an, (y - 143 - (G.si ? 1 : 0)) / (al + 7)); if (q < 1) R.pset(x, y, u_mezcla(R.pget(x, y), SO, 0.75 * Math.min(1, (1 - q) * 2.4) * (Math.sin(y * 1.7 + x * 0.12 - t * 3) > 0.6 ? 0.55 : 1))); }
  c_mCascoPinta(R, t, o, 'fondo');
  const S = C_ML.map((_, i) => G.sitio(i)), rem = S.slice(1);
  return { encuadre: 'barca', camara: 'general', suelo: Math.round(S[3].suelo), libre: [64, 246], horizonte: 82, sol: [176, 62], flotacion: 142, borda: 129,
    asientos: rem.map((s) => [Math.round(s.x) - 7, Math.round(s.suelo)]), manos: rem.map((s) => s.mano), dirs: rem.map((s) => s.dir), atom: [Math.round(S[0].x), Math.round(S[0].suelo)], atomMano: S[0].mano, atomDir: S[0].dir,
    orden: S.map((s, i) => [s.z, i - 1]).sort((a, b) => a[0] - b[0]).map((e) => e[1]) };
}

function c_mBarcaDelante(R, t, o) {
  c_mCascoPinta(R, t, o, 'delante');
  // la espuma de la flotación y los rizos que abre la proa; en la vuelta, un remolino alrededor
  const { P, m, co, si } = c_mBarca(t, o), W = hex('#e8f6fa'), W2 = hex('#8cc0d2'); for (let i = -40; i <= 40; i++) { const u = i / 42, s = co * 1 >= 0 ? 1 : -1, p = P(u * 86, s * m(u) * 0.66, -2); if (Math.sin(i * 0.9 - t * 7) + Math.sin(i * 0.31 + t * 2) > 0.1) { R.pset(Math.round(p[0]), Math.round(p[1]) + 1, W); if (i % 3 === 0) R.pset(Math.round(p[0]), Math.round(p[1]) + 2, W2); } }
  const gi = Math.min(1, Math.abs(si) * 1.6); if (gi > 0.05) for (let r = 0; r < 3; r++) for (let a = 0; a < 6.28; a += 0.035) { const R0 = 98 + r * 12, X = 155 + Math.cos(a) * R0, Y = 146 + Math.sin(a) * R0 * 0.27; if (Math.sin(a) > 0.1 && Math.sin(a * 9 + t * 6 + r * 2) > 1.1 - gi * 0.8) R.pset(Math.round(X), Math.round(Y), r ? W2 : W); }
  else for (let k = 0; k < 26; k++) { const v = ((k / 26 + t * 0.35) % 1), x = 248 - v * 34, y = 141 + v * 9; if (h(k, 1, 63) > 0.3) R.pset(Math.round(x), Math.round(y), W2); const x2 = 62 - v * 60; if (Math.sin(k * 2 + t * 4) > -0.2) R.pset(Math.round(x2), Math.round(140 + (k % 3 - 1) * v * 7), v < 0.4 ? W : W2); }
}

// ·· C1b · la vuelta: la popa cargada de colmillos ··
const c_mYV = (x) => 124 - Math.pow(c_mK((x - 176) / 88, 0, 1), 2.6) * 26;   // la regala de acá

const C_MTARDE = c_mR('#54669c', '#7c7cb0', '#ac90b4', '#d8a8a8', '#f4c090', '#ffd88c', '#ffeaa8');

const c_mGolpeV = (t, o, i) => { const f = ((((o.remos ?? t * 0.5) + i * 0.02) % 1) + 1) % 1; return { f, s: -Math.cos(f * Math.PI * 2), agua: f < 0.5 }; };

function c_mVuelta(R, t, o) {
  R.copiar(c_mFijo(R, 'c_m-tarde', () => {
    c_mCielo(R, C_MTARDE, 74, { pot: 1.05, sol: [28, 70, 60] });
    const an = (a) => (x, n) => a * (0.2 + 1.1 * n) * c_mK(Math.abs(x - 60) / 70, 0.25, 1);
    c_mMonte(R, 74, c_mR('#7a70a0', '#9484ac', '#b89cb0', '#e4bcac', '#fcdcb4'), 14, 0.026, an(28), { nieve: 0.5 }); c_mMonte(R, 75, c_mR('#3c4468', '#50587c', '#6c7090', '#9c8c9c', '#e0b89c'), 21, 0.034, an(16));
    // la hierba de casa, en la boca del fiordo, a contraluz
    for (let x = 0; x < 92; x++) { const a = 4 + 5 * c_mN(x * 0.06, 9) * (1 - x / 92); for (let y = Math.round(76 - a); y < 77; y++) R.pset(x, y, c_mT(c_mR('#2c4438', '#466038', '#6e8040', '#a8a04c'), 1.4 + (c_mN(x * 0.4, y * 0.5) - 0.5) * 3 + (y - 70) * -0.15, x, y)); }
  }));
  c_mNubes(R, t, [[60, 34, 96, 13, 2], [210, 26, 80, 12, 1.5], [330, 52, 70, 10, 2.4]], c_mR('#7c78a8', '#c098ac', '#f4bc98', '#ffe4a8'), 'v1');
  c_mNubes(R, t, [[130, 56, 60, 6, 0.9], [270, 46, 46, 6, 0.7]], c_mR('#9486ac', '#d8a4a4', '#fccc98', '#ffeeb8'), 'v2');
  c_mMar(R, t, 75, 179, c_mR('#1e2a4c', '#2c3c62', '#44527c', '#6e7098', '#b494a8', '#ffe0b0'), { sol: [28, hex('#ffe6a4')], va: -t * 14 });
  const pon = (k, P, wy, x, v, oo) => { const S = c_mCapa(R, 'c_m-v' + k, () => c_mHielo(R, P, wy, { g: c_mR('#38507c', '#4e6c98', '#6c8cb4', '#9cb0c8', '#d0c8cc', '#f8dcc0', '#fff0cc'), luz: -1, ...oo })), X = ((x + t * v + 70) % 460 + 460) % 460 - 70; c_mPon(R, S, X - 160, 0, t, { refleja: [wy, 0.6] }); c_mEspuma(R, S.x0 + X - 160, S.x1 + X - 160, wy + 1, t, k, '#ffe8c8'); };
  pon(1, [[128, 85], [132, 68], [142, 58], [152, 50], [160, 56], [170, 54], [180, 66], [190, 72], [194, 85]], 86, 128, 1, { k: 31 }); pon(2, [[138, 91], [142, 78], [152, 70], [164, 66], [172, 74], [180, 80], [184, 91]], 92, 292, 1.6, { k: 36, cara: 90 }); pon(3, [[148, 97], [152, 90], [162, 86], [170, 91], [174, 97]], 98, 40, 2.4, { k: 40, cara: 50 });
  // una ballena que sopla a lo lejos
  { const c = t % 7, X = 232, u = c_mS(0.3, 0.9, c) - c_mS(3, 4, c); if (u > 0) { R.recorte([0, 0, 319, 84]); c_mBulto(R, [[0, 1, 13 * 1, 5 * u, 0, c_mR('#20243c', '#343c58', '#545c7c', '#8480a0')]], { x: X, y: 84 }); R.recorte(null); c_mEspuma(R, X - 15, X + 15, 84, t, 2, '#ffe8c8'); if (c > 0.8 && c < 2.6) for (let i = 0; i < 26; i++) { const v = (c - 0.8) / 1.8, w = h(i, 1, 64); R.pset(Math.round(X - 6 + (h(i, 2, 65) - 0.5) * 9 * (0.3 + w * v * 2) + v * 5), Math.round(78 - w * 15 * Math.min(1, v * 3) + v * v * 8), i % 3 ? hex('#ffeed0') : hex('#d8b8bc')); } } }
  for (let i = 0; i < 6; i++) { const a = t * (0.5 + i * 0.05) + i * 1.05; c_mAve(R, 226 + Math.cos(a) * (30 + i * 5), 62 + Math.sin(a * 1.3) * 16, t, { k: i * 1.7, dir: Math.sin(a) > 0 ? -1 : 1 }); }
  // la estela que se abre detrás de la popa (a la derecha), con el agua lisa en medio
  for (let i = 0; i < 260; i++) { const v = (h(i, 1, 66) + t * 0.22) % 1, s = i % 2 ? 1 : -1, x = 262 + v * 66, y = 150 + s * v * (s > 0 ? 34 : 17) + (h(i, 2, 67) - 0.5) * (3 + v * 9); R.pset(Math.round(x), Math.round(y), hex(h(i, 3, 68) > v ? '#fff4e0' : '#a894b0')); if (i % 5 === 0 && v < 0.6) R.pset(Math.round(x) + 1, Math.round(y), hex('#e8ccc4')); }
  // el interior: el costado de allá con sus cuadernas y el fondo en sombra
  const me = Math.round(Math.sin(t * 1.4) * 1), y2 = (x) => c_mYV(x) - 11 + (x > 230 ? (x - 230) * 0.32 : 0) + me;
  for (let x = 0; x < 264; x++) { const a = Math.round(y2(x)); for (let y = a; y < c_mYV(x) + 6 + me; y++) { const d = y - a, l = Math.floor((d + (x * 0.004)) / 5); let f = 2.5 - d * 0.1 + (c_mN(x * 0.08 + l * 9, y * 0.9) - 0.5) * 1.5; if (d % 5 === 4) f = 0.4; const cu = (x + 8) % 26; if (d > 1 && cu < 4) f = cu === 3 ? 0.2 : cu === 0 ? 4 : 3; R.pset(x, y, d < 2 ? C_MCASCO[d ? 3 : 5] : c_mT(C_MCASCOD, f, x, y, 0.4)); } R.pset(x, a - 1, hex('#1c1420')); }
  // la carga: el montón de colmillos atado con una red de cuero, un barrilito de grasa y rollos de cuerda de piel
  const S = c_mCapa(R, 'c_m-carga', () => c_mCarga(R)); c_mPon(R, S, 0, me);
  { const b = [[176, 88], [168, 106], [190, 98], [160, 118]], i = Math.floor(t / 0.9) % 4, v = (t / 0.9) % 1, r = Math.round(Math.sin(v * Math.PI) * 3), [x, y] = b[i]; for (let q = -r; q <= r; q++) { R.pset(x + q, y + me, hex('#ffffff')); R.pset(x, y + q + me, hex('#ffffff')); } }
  const s = [0, 1].map((i) => c_mGolpeV(t, o, i).s), X0 = [34, 86];
  return { encuadre: 'barca', camara: 'cerca', suelo: 129 + me, libre: [8, 124], borda: 124 + me, horizonte: 75, remeros: X0.map((x, i) => [Math.round(x + s[i] * -1.6), 129 + me]), manos: X0.map((x, i) => [Math.round(x + 20 - s[i] * 3), 118 + me]), dir: 1, atom: [134, 127 + me], carga: [136, 84, 246, 126] };
}

// el montón de colmillos (fijo): de abajo arriba, cruzados, cada uno con su sombra; los más grandes, encima y a la luz
function c_mCarga(R) {
  // el barrilito y los rollos, detrás
  const g = c_mR('#2c1a18', '#5a3a26', '#8a5e3a', '#b48450', '#dcb078'); for (let y = 98; y < 126; y++) for (let x = 226; x <= 244; x++) { const u = (x - 235) / (9 + Math.sin((y - 98) / 28 * Math.PI) * 1.4); if (Math.abs(u) > 1) continue; const ar = y === 102 || y === 103 || y === 119 || y === 120; R.pset(x, y, Math.abs(u) > 0.92 || y === 98 ? hex('#1c1420') : ar ? c_mT(c_mR('#2c2c34', '#4c4e5a', '#7a7c84', '#a8aab0'), 2 - u * 1.6, x, y) : c_mT(g, 2.6 - u * 1.6 - ((x - 226) % 5 === 0 ? 1.3 : 0) + (c_mN(x, y * 0.2) - 0.5), x, y)); }
  for (const [x, y] of [[143, 119], [146, 112]]) for (let r = 9; r > 2; r -= 2.2) { for (let a = 0; a < 6.28; a += 0.08) R.pset(Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r * 0.5), Math.sin(a * 7 + r) > 0 ? hex('#a8804c') : hex('#6e4a2c')); }
  // todos tumbados y casi paralelos, apilados como plátanos (nunca como costillas): la raíz a la derecha, la punta a la izquierda y hacia
  // arriba, y dos cruzados encima: [raíz x, y, ángulo, largo, curva, radio]
  const L = Math.PI - 0.3, T = [[184, 121, L, 40, 0.75, 3.7], [208, 121, L + 0.04, 38, 0.7, 3.7], [230, 121, L, 36, 0.7, 3.8], [170, 113, 0.32, 30, -0.7, 3.4], [194, 112, L - 0.02, 46, 0.8, 4.1], [220, 113, L + 0.05, 42, 0.75, 4], [207, 104, L, 48, 0.8, 4.2], [229, 105, L + 0.06, 38, 0.7, 3.9], [198, 95, L - 0.04, 44, 0.85, 4.2], [217, 96, L + 0.05, 42, 0.75, 4.2], [207, 87, L + 0.02, 42, 0.8, 4.3], [196, 91, 0.2, 38, -0.75, 3.9]];
  for (const [x, y, a, l, cu, r] of T) c_mColmillo(R, x, y, a, l, cu, r, { luz: [-0.5, -0.66, 0.55] });
  // la correa de piel que sujeta el montón, de la borda a lo alto
  { let px = 206, py = 127; for (let i = 1; i <= 21; i++) { const u = i / 44, x = Math.round((1 - u) * (1 - u) * 206 + 2 * u * (1 - u) * 196 + u * u * 224), y = Math.round((1 - u) * (1 - u) * 127 + 2 * u * (1 - u) * 44 + u * u * 122); R.linea(px + 1, py, x + 1, y, hex('#3a2018')); R.linea(px - 1, py, x - 1, y, hex('#3a2018')); R.linea(px, py, x, y, i % 3 ? hex('#a8703c') : hex('#d8a060')); px = x; py = y; } }
}

// el remo de cerca del remero i, con el tolete en (px, borda): uno por hombre, que se agarra con las dos manos
function c_mRemoV(R, t, o, i, px, me) {
  const g = c_mGolpeV(t, o, i), py = Math.round(c_mYV(px)) + me, lev = g.agua ? 0 : Math.sin((g.f - 0.5) * 6.283) * 11, K = hex('#1c1420'), hx = px - g.s * 3.4, hy = py - 6, bx = px + g.s * 24, by = 163 - lev;
  c_mVara(R, hx, hy, bx, by, '#f0c890', '#94663e');
  const n = Math.hypot(bx - px, by - py), ux = (bx - px) / n, uy = (by - py) / n; c_mBulto(R, c_mTubo([[bx - ux * 4, by - uy * 4, 1.6], [bx + ux * 2, by + uy * 2, 3], [bx + ux * 8, by + uy * 8, 2.8]], c_mR('#5a3c26', '#8a6440', '#b89060', '#e4bc84', '#fcdca8')), { am: 0.3 });
  R.rect(px - 2, py - 3, px + 2, py + 1, K); R.rect(px - 1, py - 2, px + 1, py, hex('#c8a468')); const W = hex('#fff0dc'), X = Math.round(bx + ux * 4); if (g.agua) for (let q = -9; q <= 9; q++) { if (Math.sin(q * 1.2 + t * 9 + i) > -0.1) R.pset(X + q, 169 + (Math.abs(q) > 5 ? 1 : 0), W); } if (g.f < 0.18) for (let q = 0; q < 10; q++) { const v = g.f / 0.18; R.pset(Math.round(X + (h(q, i, 69) - 0.5) * 22 * v), Math.round(168 - Math.sin(v * Math.PI) * (4 + 10 * h(q, i, 70))), W); }
  if (!g.agua) for (let q = 0; q < 4; q++) { const v = (g.f * 5 + q / 4) % 1; R.pset(X - q * 2, Math.round(lerp(by + 4, 171, v)), hex('#c4b4cc')); }
}

function c_mVueltaDelante(R, t, o) {
  const me = Math.round(Math.sin(t * 1.4) * 1), K = hex('#1c1420'), bajo = (x) => 157 + (x > 236 ? -Math.pow((x - 236) / 28, 2) * 7 : 0);
  const S = c_mFijo(R, 'c_m-costado', () => { for (let x = 0; x < 266; x++) { const a = c_mYV(x), b = bajo(x) + 3, r0 = Math.round(a); for (let y = r0; y < b; y++) { const v = (y - a) / (b - a), l = v * 5.2, n = Math.floor(l), q = l - n; let f = 3.3 - n * 0.36 + (c_mN(x * 0.07 + n * 13, y * 0.95 + n * 5) - 0.5) * 1.7 - (x > 214 ? (x - 214) * 0.012 : 0); if (q < 0.16) f = 0.4; else if (q < 0.34) f += 0.9; else if (q > 0.84) f -= 0.8; if (y - r0 < 3) f = [5, 4, 0][y - r0]; R.pset(x, y, c_mT(C_MCASCO, f, x, y, 0.4)); if (q >= 0.42 && q < 0.42 + 5.2 / (b - a) && (x + n * 6) % 13 === 0 && y - r0 > 4) { R.pset(x, y, hex('#e8d0a0')); R.pset(x + 1, y, K); } } R.pset(x, r0 - 1, K); }
    // la roda de popa, alta y curva, lisa
    c_mBulto(R, c_mTubo([[253, 158, 3.4], [262, 140, 3.6], [266, 118, 3.4], [266, 100, 3], [262, 86, 2.6], [256, 79, 2.6], [250, 80, 2.4]], C_MCASCO), { am: 0.4 }); for (let i = 0; i < 9; i++) R.pset(264, 100 + i * 6, C_MCASCO[1]); });
  for (let y = 0; y < 178; y++) for (let x = 0; x < 274; x++) { const c = S[y * 320 + x]; if (c) R.pset(x, y + me, c); }
  // el reflejo cálido del agua en las tablas, y la espuma
  for (let i = 0; i < 26; i++) { const x = Math.round(h(i, 1, 71) * 246), v = Math.sin(t * 2.4 + i * 1.9); if (v > 0.2) R.linea(x, 151 + (i % 4) - (x > 236 ? 5 : 0), x + 5, 151 + (i % 4) - (x > 236 ? 5 : 0), hex('#e0b078')); }
  for (let x = 0; x < 262; x++) { const y = Math.round(bajo(x)) + 1 + me; for (let k = 0; k < 4; k++) if (c_mN(x * 0.24 - t * 3 + k, k * 2 + t) > 0.36 + k * 0.1) R.pset(x, y + k, hex(k < 2 ? '#fff4e0' : '#c4a8b8')); }
  for (const [i, px] of [[0, 58], [1, 110]]) c_mRemoV(R, t, o, i, px, me);
}

// ·· C2 · la playa de las morsas ··
const C_MPIEL = [c_mR('#341c18', '#5a3224', '#864e38', '#ac704e', '#cc946a', '#e8bc92'), c_mR('#45221e', '#703a32', '#9e5c4a', '#c4806a', '#e0a68e', '#f4ccb4'), c_mR('#2a201e', '#4a3a32', '#6c5646', '#8e745e', '#b0967c', '#d0ba9e')];

const C_MHOCICO = c_mR('#6a4636', '#98705a', '#c49a7c', '#e4c4a4', '#f8e4ca');

// UNA MORSA (unos 44 px de largo a o.s 1; x: el centro, y: el suelo). o.pal 0–2; o.pose 'dormida' (la cabeza en el suelo) | 'erguida' (se
// incorpora y mira) | 'rasca' (se rasca el cuello con la aleta) | 'espalda' (panza arriba, con la aleta al aire); o.k: su ritmo; o.resopla:
// suelta vaho; o.agua: solo asoman la cabeza y el lomo, cortados por la flotación
function c_mMorsa(R, x, y, t, o = {}) {
  const s = o.s ?? 1, d = o.dir ?? 1, k = o.k ?? 0, g = C_MPIEL[o.pal ?? 0], br = Math.sin(t * 1.3 + k) * 0.7, pose = o.pose ?? 'dormida', K = hex('#1c1420'), inv = pose === 'espalda' ? 19 : 0;
  let le = pose === 'erguida' ? 0.6 + 0.4 * Math.sin(t * 1.2 + k) : pose === 'rasca' ? 0.55 + 0.06 * Math.sin(t * 9) : 0.06 + 0.5 * Math.max(0, Math.sin(t * 0.7 + k * 1.3)) ** 5; if (o.levanta != null) le = o.levanta;
  const hx = 17 - le * 4 + (o.empuja ?? 0), hy = -8 - le * 15, ra = Math.sin(t * 9 + k);
  if (!o.agua) c_mSombra(R, x, y, 24 * s, 3.6 * s + 1, 0.5); else R.recorte([0, 0, 319, Math.round(y - 5 * s)]);
  const E = [[-22, -2.6 - Math.max(0, Math.sin(t * 0.9 + k * 2)) * 2.4, 5, 2.2, -2, g, -1, 0.35], [-16, -5, 8, 5, 0, g, -0.2], [-5, -9.5 - br * 0.5, 15.5, 9.8 + br * 0.5, 0, g], [7, -9.6 - le * 1.6, 10.5, 9.8 + le * 1.6, 1, g, 0.1], [lerp(9, hx, 0.5), lerp(-11, hy, 0.5), 8.2, 8, 2, g, 0.1], [hx, hy, 6.4, 5.8, 4, g, 0.15], [hx + 4.6, hy + 2, 3.9, 3.5, 7, C_MHOCICO, 0.2]];
  const co = pose === 'rasca' ? [12 + ra * 1.4, -13 + ra * 1.6, 2.4, 6.4, 9, g, -0.6, 0.5] : pose === 'espalda' ? [4 + Math.sin(t * 1.6 + k) * 2, -1, 2.4, 6, 9, g, -0.6, Math.sin(t * 1.6 + k) * 0.5] : [8, -2, 6.6, 2.3, 9, g, -0.9, -0.14]; E.push(co);
  c_mBulto(R, E, { x, y, s, dir: d, rug: 1.3 * Math.min(1, s), inv, k: K, pliegue: 1.2 });
  const Y = (v) => y + (inv ? -inv - v : v) * s, X = (u) => x + u * s * d, px = (u, v, c) => R.pset(Math.round(X(u)), Math.round(Y(v)), c), ii = inv ? -1 : 1;
  // los colmillos, los bigotes, el ojo y la nariz
  for (const [e, cl] of [[6.2, 0], [1.4, 1]]) { const n = Math.round((cl ? 9 : 7.5) * s + 1), go = s >= 0.7, G = hex(cl ? '#fff8e0' : '#e4d0a4'), G2 = hex(cl ? '#dcc698' : '#b89c70'); for (let i = 0; i <= n; i++) { const v = i / n, cx = Math.round(X(hx + e - v * v * 1.8)), cy = Math.round(Y(hy + 4.4) + ii * i), an = go && v < 0.72 ? 1 : 0; if (go) { R.pset(cx - 1, cy, K); R.pset(cx + 1 + an, cy, K); if (i === n) R.pset(cx, cy + ii, K); } R.pset(cx, cy, G); if (an) R.pset(cx + 1, cy, G2); } }
  const duerme = (pose === 'dormida' || pose === 'espalda') && Math.sin(t * 0.7 + k * 3) < 0.85; if (duerme || (t * 0.4 + k) % 1 < 0.05) { px(hx + 1, hy - 1.4, K); px(hx + 2, hy - 1.4, K); } else { px(hx + 1.6, hy - 2, K); px(hx + 1.6, hy - 1.2, K); if (s >= 0.8) px(hx + 0.8, hy - 2.2, hex('#ffffff')); }
  if (s >= 0.7) { px(hx + 7.4, hy + 0.4, K); for (let i = 0; i < 4; i++) { px(hx + 3.2 + i * 1.4, hy + 2.4 + (i % 2), hex('#6a4636')); px(hx + 3.6 + i * 1.5, hy + 5 + (i % 2) + (Math.sin(t * 3 + i + k) > 0 ? 0.6 : 0), hex('#fff0d0')); } }
  if (o.agua) { R.recorte(null); const w = Math.round(y - 5 * s) + 1; c_mEspuma(R, x - 21 * s, x + 24 * s, w, t, k); }
  const re = (t * 0.45 + k * 0.37) % 1; if ((o.resopla || k % 3 < 1) && re < 0.3 && s >= 0.7) for (let i = 0; i < 7; i++) { const v = re / 0.3, q = h(i, k, 72); R.pset(Math.round(X(hx + 9 + v * 9 * (0.4 + q))), Math.round(Y(hy + 1) - v * 4 + (q - 0.5) * 5 * v), hex(i % 2 ? '#f0f6f8' : '#ccd8de')); }
  return { cabeza: [X(hx), Y(hy)] };
}

// guijarros en perspectiva: cantos rodados de cuatro grises y ocres con su luz y su sombra, y los huecos mojados
function c_mGuijarros(R, orilla, y1, o = {}) {
  const G = [c_mR('#2e323e', '#525666', '#7c8088', '#a6a8ac', '#d0d0cc'), c_mR('#342e32', '#5c5250', '#867a72', '#b0a294', '#d8ccb8'), c_mR('#28323c', '#465664', '#6a7e8a', '#94a8ae', '#c4d2d2'), c_mR('#382c28', '#64483c', '#94705a', '#bc9c80', '#dcc8a8')], yv = o.yv ?? 70, es = o.es ?? 1; let v = 0;
  for (let y = 60; y <= y1; y++) { const sz = (1.5 + (y - yv) * 0.052) * es; v += 1 / (sz * 0.62); for (let x = 0; x < 320; x++) { const or = orilla(x); if (y < or) continue; const u = (x - 160) / sz, i0 = Math.floor(u), j0 = Math.floor(v); let m = 9, m2 = 9, a = 0, b = 0, id = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const q = h(i0 + i, j0 + j, 81), w = h(i0 + i, j0 + j, 82), dx = i0 + i + 0.2 + q * 0.6 - u, dy = j0 + j + 0.2 + w * 0.6 - v, d = Math.hypot(dx * (0.8 + q * 0.4), dy); if (d < m) { m2 = m; m = d; a = dx; b = dy; id = h(i0 + i, j0 + j, 83); } else if (d < m2) m2 = d; }
      const bo = m2 - m, g = G[Math.floor(id * 4)]; let f = 2.2 + (id * 7 % 1 - 0.5) * 1.2 + a * 1.1 + b * 2 ; if (bo < 0.13) f = 0.1; if (sz < 2.4) f = 1.7 + (id - 0.5) * 2.4 + (bo < 0.2 ? -0.8 : 0); f -= Math.max(0, 1 - (y - or) / 9) * 1.5; if (o.sombra) f += o.sombra(x, y); R.pset(x, y, c_mT(g, f, x, y, 0.4)); } }
}

// una roca de granito con caras, líquenes ocres y musgo: silueta [[x, y]…] hasta el suelo wy
function c_mRoca(R, P, wy, k = 0) {
  const g = c_mR('#262834', '#40424e', '#5e606c', '#82848c', '#a8aab0', '#ccccc8'), x0 = P[0][0], x1 = P[P.length - 1][0], alt = (x) => { for (let i = 0; i < P.length - 1; i++) if (x >= P[i][0] && x <= P[i + 1][0]) return lerp(P[i][1], P[i + 1][1], (x - P[i][0]) / Math.max(1, P[i + 1][0] - P[i][0])) + (c_mN(x * 0.4 + k, 6) - 0.5) * 2.4; return wy; }, S = []; const top = Math.min(...P.map((p) => p[1])); for (let i = 0; i < (x1 - x0) * (wy - top) / 170 + 4; i++) S.push([lerp(x0, x1, h(i, k, 84)), lerp(top, wy, h(i, k, 85)), h(i, k, 86)]);
  for (let x = x0; x <= x1; x++) { const a = Math.round(alt(x)); for (let y = a; y <= wy; y++) { let m = 1e9, m2 = 1e9, q = S[0]; for (const s of S) { const d = Math.hypot(x - s[0] + (y - s[1]) * 0.3, (y - s[1]) * 1.2); if (d < m) { m2 = m; m = d; q = s; } else if (d < m2) m2 = d; } let f = 1.5 + q[2] * 1.9 - ((x - q[0]) * 0.05 + (y - q[1]) * 0.07) + (c_mN(x * 0.5, y * 0.5 + k) - 0.5) * 1.3; if (m2 - m < 1) f -= 1; if (y - a < 3) f = 4.6 - (y - a) * 0.5; if (y === a) { R.pset(x, y - 1, hex('#1c1420')); } if (wy - y < 4) f -= 0.9; const li = c_mN(x * 0.17 + k * 3, y * 0.21); R.pset(x, y, li > 0.74 && y - a > 1 ? c_mT(c_mR('#6e5a30', '#94783a', '#b89a4a', '#d8bc64'), li * 9 - 5.4, x, y) : li < 0.2 ? c_mT(c_mR('#2c3a30', '#46583c', '#64764a'), f - 1.4, x, y) : c_mT(g, f, x, y, 0.4)); } }
}

const C_MGRIS = c_mR('#7c92a8', '#92a8ba', '#aabcc8', '#c2ced2', '#dadcd4', '#f0e8d4'), C_MAGUAG = c_mR('#263a4c', '#364e62', '#4a667a', '#668494', '#96b0ba', '#eaf2f2');

const c_mOrilla = (x) => 100 + 9 * Math.sin(x * 0.011 + 0.4) + 2.4 * Math.sin(x * 0.052 + 1) + (x < 120 ? (120 - x) * 0.05 : 0);

// el fondo de la playa: el cielo gris con un claro, los montes, el hielo que flota y la lengua de guijarros con su orilla de olas
function c_mPlayaFondo(R, t, cerca) {
  const O = cerca ? (x) => 92 + 3 * Math.sin(x * 0.03 + 2) : c_mOrilla, k = cerca ? 'c' : 'g';
  R.copiar(c_mFijo(R, 'c_m-playa' + k, () => {
    c_mCielo(R, C_MGRIS, 74, { sol: cerca ? [70, 40, 50] : [90, 58, 46] });
    const an = (a) => (x, n) => a * (0.25 + 1.05 * n), X0 = cerca ? 400 : 0;
    c_mMonte(R, 74, c_mR('#8496a8', '#98a8b6', '#b0bec6', '#d4dcdc', '#f0eee4'), 5, 0.024, an(26), { x: X0, nieve: 0.6 }); c_mMonte(R, 76, c_mR('#46586c', '#586c7e', '#728694', '#a4b4ba', '#dce0d8'), 12, 0.031, an(18), { x: X0 });
  }));
  c_mNubes(R, t, [[30, 34, 110, 15, 2.6], [190, 26, 120, 14, 2], [330, 40, 90, 13, 3]], c_mR('#7a8ea2', '#a2b2be', '#ccd4d4', '#f2eee0'), 'p1');
  c_mNubes(R, t, [[110, 54, 80, 8, 1.1], [260, 52, 70, 7, 0.9]], c_mR('#90a2b2', '#b4c2ca', '#dadeda', '#f6f0e0'), 'p2');
  c_mMar(R, t, 75, 122, C_MAGUAG, { va: t * 6, sol: [cerca ? 70 : 90, hex('#fff6dc')] });
  const pon = (n, P, wy, x, v, kk) => { const S = c_mCapa(R, 'c_m-p' + n, () => c_mHielo(R, P, wy, { g: c_mR('#3c607c', '#547e9a', '#76a2b8', '#a0c4d2', '#c8e0e4', '#e8f2ee', '#fffaee'), k: kk, luz: -1, cara: 80 })), X = ((x - t * v + 70) % 460 + 460) % 460 - 70; c_mPon(R, S, X - 160, 0, t, { refleja: [wy, 0.55] }); c_mEspuma(R, S.x0 + X - 160, S.x1 + X - 160, wy + 1, t, n); };
  pon(1, [[126, 83], [131, 70], [141, 60], [152, 52], [163, 58], [175, 56], [184, 68], [195, 83]], 84, cerca ? 30 : 210, 0.7, 51); pon(2, [[140, 88], [146, 78], [156, 72], [166, 76], [176, 81], [181, 88]], 89, cerca ? 290 : 52, 1, 54); pon(3, [[150, 91], [154, 86], [164, 84], [170, 91]], 92, 132, 1.5, 57);
  return O;
}

function c_mPlaya(R, t, o) {
  const O = c_mPlayaFondo(R, t, false);
  // morsas que nadan y asoman
  c_mMorsa(R, 250 - ((t * 4) % 60), 101, t, { s: 0.5, agua: true, levanta: 0.6, dir: -1, k: 4, pal: 2 }); c_mMorsa(R, 26 + ((t * 3) % 70), 101, t, { s: 0.42, agua: true, levanta: 0.5, k: 7, pal: 2 });
  c_mPon(R, c_mCapa(R, 'c_m-guija', () => c_mGuijarros(R, O, 179, {})), 0, 0);
  // la ola que sube y baja por los guijarros, con su espuma y lo mojado
  const u = 0.5 + 0.5 * Math.sin(t * 1.1); for (let x = 0; x < 320; x++) { const a = O(x) + 1 + u * (5 + 2 * Math.sin(x * 0.07 + t * 0.4)) + c_mN(x * 0.13, t * 0.5) * 2; for (let y = Math.round(O(x)) - 1; y <= a; y++) R.pset(x, y, c_mT(C_MAGUAG, 2.6 + (c_mN(x * 0.12, y * 0.8 - t) - 0.5) * 3, x, y)); for (let q = 0; q < 2; q++) if (c_mN(x * 0.4 + t, q * 3 + t * 0.7) > 0.25 + q * 0.2) R.pset(x, Math.round(a) + q, hex(q ? '#c8d8dc' : '#fbfdfa')); }
  for (const [x, w] of [[14, 9], [196, 12], [292, 8]]) { const S = c_mCapa(R, 'c_m-var' + x, () => c_mHielo(R, [[160 - w, 90], [160 - w * 0.6, 90 - w * 0.6], [161, 90 - w * 0.8], [160 + w * 0.6, 90 - w * 0.4], [160 + w, 90]], 91, { k: x, cara: 40 })); const y = Math.round(O(x)) + 7; c_mSombra(R, x, y + 1, w + 2, 2.4); c_mPon(R, S, x - 160, y - 91); }
  // la colonia, de lejos a cerca (los pies de cada una, más abajo cuanto más cerca)
  const M = [[128, 117, 0.55, 'dormida', 1, 1], [160, 115, 0.58, 'erguida', -1, 0], [192, 118, 0.6, 'dormida', 1, 2], [222, 116, 0.6, 'dormida', -1, 1], [256, 117, 0.62, 'erguida', 1, 0], [292, 119, 0.62, 'dormida', -1, 1],
    [146, 129, 0.78, 'dormida', 1, 0], [184, 130, 0.8, 'rasca', -1, 1], [218, 128, 0.78, 'espalda', 1, 2], [250, 131, 0.8, 'dormida', -1, 0], [286, 132, 0.82, 'erguida', -1, 1],
    [170, 146, 1, 'erguida', -1, 0], [212, 147, 1, 'dormida', 1, 1], [262, 149, 1.05, 'rasca', -1, 2], [306, 151, 1.05, 'dormida', -1, 0],
    [182, 172, 1.2, 'dormida', -1, 1], [238, 170, 1.25, 'espalda', -1, 0], [298, 175, 1.35, 'erguida', -1, 1]];
  // el empujón: dos vecinas de la segunda fila se dan un topetazo de vez en cuando
  const em = Math.max(0, Math.sin(t * 1.9)) ** 6 * 3; M.forEach(([x, y, s, pose, dir, pal], i) => c_mMorsa(R, x + (i === 9 ? em * -1 : i === 10 ? em * 0.6 : 0), y, t, { s, pose, dir, pal, k: i * 1.7, empuja: i === 9 || i === 10 ? em : 0 }));
  for (const [x, y, d] of [[136, 110, 1], [241, 118, -1]]) c_mAve(R, x, y, t, { posada: true, dir: d });
  for (let i = 0; i < 5; i++) { const a = t * (0.35 + i * 0.04) + i * 1.3; c_mAve(R, 180 + Math.cos(a) * (60 + i * 16), 52 + Math.sin(a * 1.6 + i) * 13, t, { k: i * 2, dir: Math.sin(a) > 0 ? -1 : 1 }); }
  return { encuadre: 'playa', camara: 'general', suelo: 160, libre: [14, 116], horizonte: 75, morsaCerca: [170, 146], cima: 149 };
}

// las rocas de delante, detrás de las que se asoma la gente (cresta y ≈ 149–152 en x 0–124), con hierba, liquen y una gaviota
function c_mPlayaDelante(R, t) {
  const S = c_mCapa(R, 'c_m-rocas', () => { c_mRoca(R, [[-6, 152], [6, 147], [22, 148], [36, 152], [46, 179]], 179, 3); c_mRoca(R, [[84, 179], [90, 156], [100, 150], [112, 149], [121, 154], [131, 165], [137, 179]], 179, 9); c_mRoca(R, [[26, 179], [34, 156], [46, 151], [64, 149], [78, 151], [92, 156], [102, 179]], 179, 6); }); c_mPon(R, S, 0, 0);
  // matas que se mueven y charco con brillo
  for (const [x, y, n] of [[8, 148, 9], [40, 160, 7], [92, 164, 9], [122, 160, 6]]) for (let i = 0; i < n; i++) { const a = 5 + 5 * h(i, x, 87), de = Math.sin(t * 2.2 + x + i * 0.4) * 1.6 + (i - n / 2) * 0.7; R.linea(x + i, y, Math.round(x + i + de), Math.round(y - a), hex(['#466e3a', '#6a9a4a', '#8a9048'][i % 3])); R.pset(Math.round(x + i + de), Math.round(y - a), hex('#b8b05a')); }
  c_mAve(R, 114, 149, t, { posada: true, dir: 1 });
}

// ·· C2b · la morsa enorme de cara ··
function c_mPlayaCerca(R, t, o) {
  c_mPlayaFondo(R, t, true);
  const O = (x) => 92 + 3 * Math.sin(x * 0.03 + 2); c_mPon(R, c_mCapa(R, 'c_m-guijac', () => c_mGuijarros(R, O, 179, { es: 1.5, yv: 74 })), 0, 0);
  const u = 0.5 + 0.5 * Math.sin(t * 1.1); for (let x = 0; x < 320; x++) { const a = O(x) + 1 + u * 4 + c_mN(x * 0.13, t * 0.5) * 2; for (let y = Math.round(O(x)) - 1; y <= a; y++) R.pset(x, y, c_mT(C_MAGUAG, 2.6 + (c_mN(x * 0.12, y * 0.8 - t) - 0.5) * 3, x, y)); if (c_mN(x * 0.4 + t, t * 0.7) > 0.25) R.pset(x, Math.round(a), hex('#fbfdfa')); }
  // las vecinas de detrás, a lo suyo
  c_mMorsa(R, 20, 118, t, { s: 0.8, pose: 'dormida', pal: 0, k: 2 }); c_mMorsa(R, 62, 114, t, { s: 0.75, pose: 'rasca', dir: -1, pal: 2, k: 5 }); c_mMorsa(R, 98, 121, t, { s: 0.85, pose: 'erguida', dir: 1, pal: 1, k: 8 }); c_mMorsa(R, 300, 116, t, { s: 0.85, pose: 'dormida', dir: -1, pal: 2, k: 3 });
  for (let i = 0; i < 4; i++) { const a = t * (0.4 + i * 0.05) + i * 1.6; c_mAve(R, 90 + Math.cos(a) * (50 + i * 14), 44 + Math.sin(a * 1.5) * 12, t, { k: i * 2, dir: Math.sin(a) > 0 ? -1 : 1 }); }
  c_mMorsaEnorme(R, 206, 172, t, o);
  // un bloque de hielo varado y hierba en primer término
  c_mPon(R, c_mCapa(R, 'c_m-varc', () => c_mHielo(R, [[6, 178], [8, 168], [16, 160], [25, 158], [33, 164], [40, 170], [44, 178]], 178, { k: 77, cara: 60 })), -8, 0); for (let i = 0; i < 3; i++) R.pset(12 + i * 9, 172 - (i % 2) * 5, Math.sin(t * 3 + i * 2) > 0.4 ? hex('#ffffff') : hex('#b6dcea'));
  return { encuadre: 'playa', camara: 'cerca', suelo: 164, libre: [44, 118], horizonte: 75, atom: [84, 164], morsa: [206, 172], boca: [204, 108], aliento: [176, 104] };
}

function c_mMorsaEnorme(R, x, y, t, o = {}) {
  const b = c_mS(0, 1, o.bosteza ?? 0), g = c_mR('#3a1e1a', '#5e3428', '#8a5040', '#b07256', '#d09a78', '#ecc8a4'), br = Math.sin(t * 1.2) * 1.4, K = hex('#1c1420'), hb = -b * 7 + Math.sin(t * 0.7) * 0.8 - br * 0.3, hz = Math.sin(t * 0.45) * 1.6 * (1 - b), H = [x - 6 + hz, y - 92 + hb], ab = b * 17;
  c_mSombra(R, x, y + 1, 108, 7, 0.55);
  // el cuerpo: el lomo detrás, el pecho con sus pliegues de grasa, el cuello y la cabeza con la mandíbula
  c_mBulto(R, [[x + 62, y - 26, 44, 26, -14, g, -0.7], [x + 34, y - 40 - br * 0.5, 62, 46 + br * 0.5, -8, g, -0.3], [x - 34, y - 26, 34, 27, 0, g, -0.4], [x + 24, y - 26, 38, 27, 0, g, -0.2], [x - 5, y - 36 - br, 46, 35, 6, g, 0], [x - 4, y - 53 - br, 41, 23, 14, g, 0], [x - 5, y - 67 - br + hb * 0.4, 36, 21, 20, g, 0.1],
    [H[0], H[1] + 26 + ab * 0.7, 19, 12, 30, g, -0.2], [H[0], H[1] + 3, 29, 25, 26, g, 0.2], [H[0] - 13, H[1] - 7, 12, 10, 36, g, 0.1], [H[0] + 13, H[1] - 7, 12, 10, 36, g, 0],
    [x - 58, y - 5, 27, 8, 26, g, -0.8, -0.24], [x + 46, y - 5, 28, 8, 26, g, -1, 0.2]], { rug: 1.7, k: K, pliegue: 1.3, am: 0.45 });
  // pliegues, cicatrices claras y verrugas del cuello; las uñas de las aletas
  for (let i = 0; i < 46; i++) { const a = h(i, 1, 88), q = h(i, 2, 89), X = Math.round(x - 5 + (a - 0.5) * 66), Y = Math.round(y - 22 - q * 42 - br); R.pset(X, Y, g[1]); R.pset(X - 1, Y - 1, g[5]); if (i % 4 === 0) R.linea(X, Y, X + 4, Y + 1, g[1]); }
  for (const [fx, s] of [[x - 80, 1], [x + 58, 1]]) for (let i = 0; i < 4; i++) { R.rect(fx + i * 6 * s, y - 2 + (i > 1 ? 1 : 0), fx + i * 6 * s + 1, y - 1 + (i > 1 ? 1 : 0), hex('#2e1a18')); R.linea(fx + i * 6 + 3, y - 7, fx + i * 6 + 1, y - 2, g[0]); }
  // la boca: se abre en el bostezo, con la lengua y el fondo oscuro
  if (b > 0.02) c_mBulto(R, [[H[0], H[1] + 23 + ab * 0.42, 14, 3 + ab * 0.6, 0, c_mR('#2a0c14', '#4a1620', '#6e2430', '#8e3440')], ...(b > 0.35 ? [[H[0], H[1] + 27 + ab * 0.72, 9, 4 + 2 * b, 4, c_mR('#8a3444', '#b44c5c', '#d87482', '#f0a0a4')]] : [])], { k: hex('#2a0c14'), am: 0.4 });
  // los dos colmillos, largos, un poco abiertos, con vetas
  for (const s of [-1, 1]) c_mColmillo(R, H[0] + s * 11, H[1] + 24 - b * 3, Math.PI / 2 - s * (0.02 + b * 0.16), 46, s * 0.2, 4.6, { g: C_MMARFIL }); for (const s of [-1, 1]) for (let i = 6; i < 30; i += 1) if (h(i, s, 90) > 0.35) R.pset(Math.round(H[0] + s * (11.4 + i * 0.05)), Math.round(H[1] + 26 + i), hex('#c8ac7c'));
  // las dos almohadillas del bigote y la nariz, por delante de los colmillos
  const py = H[1] + 16 - b * 4; c_mBulto(R, [[H[0] - 12, py, 15.5, 12, 0, C_MHOCICO, -0.2], [H[0] + 12, py, 15.5, 12, 0, C_MHOCICO, -0.4], [H[0], py - 10, 10, 6.5, 8, g, 0.5]], { k: K, rug: 0.7, am: 0.45 });
  const fl = 0.5 + 0.5 * Math.sin(t * 1.2 + 1); for (const s of [-1, 1]) { const nx = Math.round(H[0] + s * 4.4), ny = Math.round(py - 11); R.rect(nx - 1 - (fl > 0.6 ? 1 : 0), ny, nx + 1, ny + 1, K); R.pset(nx + s * 2, ny - 1, K); R.pset(nx - s, ny - 2, g[5]); }
  // los bigotes: cerdas gruesas y claras que nacen de sus poros y se mueven con el viento
  for (const s of [-1, 1]) for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) { const X = H[0] + s * (4.5 + i * 4.3 + (j % 2) * 1.6), Y = py - 5 + j * 3.6 + i * 0.2; if (Math.hypot((X - H[0] - s * 12) / 14.5, (Y - py) / 11) > 1) continue; const l = 5 + i * 1.4 + j * 0.7, v = Math.sin(t * 2 + i + j * 0.7) * 1.1; R.pset(Math.round(X), Math.round(Y), hex('#4a2c22')); if (j < 1) continue; const x2 = X + s * (l * 0.42 * (0.4 + i * 0.25)) + v, y2 = Y + l; R.linea(Math.round(X), Math.round(Y) + 1, Math.round(x2), Math.round(y2), hex((i + j) % 2 ? '#fff4d8' : '#dcc090')); }
  // los ojos, pequeños, con sus párpados: se cierran al bostezar y parpadean
  const ci = b > 0.4 || (t * 0.31) % 1 < 0.04; for (const s of [-1, 1]) { const ex = Math.round(H[0] + s * 16), ey = Math.round(H[1] - 3); if (ci) { R.linea(ex - 4, ey, ex, ey + 2, K); R.linea(ex, ey + 2, ex + 4, ey, K); R.linea(ex - 3, ey - 2, ex + 3, ey - 2, g[1]); } else { R.disco(ex, ey, 4.2, g[1]); R.disco(ex, ey, 3.2, K); const mi = Math.round(Math.sin(t * 0.45 + 2) * 1); R.disco(ex + mi, ey + 1, 1.6, hex('#5a2c20')); R.rect(ex - 2 + mi, ey - 2, ex - 1 + mi, ey - 1, hex('#ffffff')); R.pset(ex + 1 + mi, ey + 1, hex('#e8b088')); R.linea(ex - 4, ey - 4, ex + 4, ey - 4, g[1]); R.linea(ex - 4, ey + 5, ex + 3, ey + 5, g[4]); } }
  // las arrugas de la frente y el vaho del bostezo o del resoplido
  for (let i = 0; i < 3; i++) R.linea(Math.round(H[0] - 8 + i), Math.round(H[1] - 15 + i * 4), Math.round(H[0] + 8 - i), Math.round(H[1] - 15 + i * 4), g[2]);
  const re = b > 0.2 ? b : Math.max(0, Math.sin(t * 1.2)) * 0.45; for (let i = 0; i < 34 * re; i++) { const v = (h(i, 3, 91) + t * 0.5) % 1, X = H[0] - 12 - v * 46 * (0.6 + h(i, 4, 92) * 0.6), Y = py + 10 + (h(i, 5, 93) - 0.5) * (6 + v * 26) - v * 12; const r = v < 0.75 ? 1 : 0; for (let q = 0; q <= r; q++) { const c = R.pget(Math.round(X) + q, Math.round(Y)); R.pset(Math.round(X) + q, Math.round(Y), u_mezcla(c, hex('#ffffff'), 0.85 * (1 - v))); } }
}

// ·· C3 · el taller de marfil ··
const C_MROBLE = c_mR('#24161a', '#41281f', '#63402a', '#8a5e3a', '#b08250'), C_MYESO = c_mR('#6e5c50', '#917c68', '#b09a80', '#ccb898', '#e4d4b4');

// la ciudad por la ventana (recortada al hueco x0–x1, y0–y1): nubes, tejados en pico, las dos torres de la catedral en obras con su grúa
function c_mCiudad(R, t, x0, y0, x1, y1, e = 1) {
  R.recorte([x0, y0, x1, y1]); const g = c_mR('#6aa0c8', '#8cbcd8', '#b0d4e2', '#d8e6e0', '#f8ecd0'), H = y1 - y0; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, c_mT(g, (y - y0) / H * 5 + (c_mN(x * 0.05, y * 0.2) - 0.5), x, y));
  for (let i = 0; i < 3; i++) { const S = c_mNube(R, 'ci' + e + i, 34 * e, 8 * e, c_mR('#a4bccc', '#d4dcdc', '#f8f4e4', '#ffffff')), X = x0 - 30 + ((i * 47 * e + t * (2 + i)) % (x1 - x0 + 70)); c_mPon(R, S, X - 160, y0 + (12 + i * 8) * e - 90); }
  for (let i = 0; i < 2; i++) { const X = x0 + ((t * (7 + i * 3) + i * 40) % (x1 - x0 + 20)) - 10, Y = y0 + 12 * e + i * 7 + Math.sin(t + i) * 2, a = Math.sin(t * 8 + i) > 0 ? 1 : 0; for (const [q, w] of [[-2, a], [-1, 0], [0, 0.6], [1, 0], [2, a]]) R.pset(Math.round(X + q), Math.round(Y - w), hex('#34405a')); }
  const b = y1, P = c_mR('#6c6a78', '#8c8a92', '#b0aca8', '#d0cabc'), cx = Math.round(lerp(x0, x1, 0.6)); // la catedral
  for (const s of [0, 1]) { const tx = cx + (s ? 9 : -9) * e, w = 4 * e, top = b - (s ? 34 : 42) * e; for (let y = top; y <= b; y++) for (let x = tx - w; x <= tx + w; x++) { const v = (y - top) % (9 * e); R.pset(Math.round(x), Math.round(y), c_mT(P, 2.4 - (x - tx) / w * 1.1 - (v < 1 ? 1 : 0) - (Math.abs(x - tx) < e && v > 2 * e && v < 7 * e ? 2.4 : 0), Math.round(x), Math.round(y))); } if (!s) R.poligono([[tx - w - 1, top], [tx, top - 15 * e], [tx + w + 1, top]], (x) => (x < tx ? hex('#6a8a8c') : hex('#486668'))); else { for (let q = -1; q <= 1; q++) R.linea(Math.round(tx + q * w), Math.round(top - 7 * e), Math.round(tx + q * w), Math.round(top), hex('#7a5a3a')); R.linea(Math.round(tx - w), Math.round(top - 4 * e), Math.round(tx + w), Math.round(top - 4 * e), hex('#7a5a3a')); const gi = Math.sin(t * 0.6) * 3 * e; R.linea(Math.round(tx), Math.round(top - 7 * e), Math.round(tx + 9 * e), Math.round(top - 13 * e), hex('#5a4028')); R.linea(Math.round(tx + 9 * e), Math.round(top - 13 * e), Math.round(tx + 9 * e), Math.round(top - 5 * e + gi), hex('#4a4038')); R.rect(Math.round(tx + 8 * e), Math.round(top - 5 * e + gi), Math.round(tx + 10 * e), Math.round(top - 3 * e + gi), hex('#c4bcae')); } }
  R.poligono([[cx - 6 * e, b], [cx - 6 * e, b - 24 * e], [cx, b - 31 * e], [cx + 6 * e, b - 24 * e], [cx + 6 * e, b]], (x, y) => c_mT(P, 2 + (c_mN(x * 0.5, y * 0.7) - 0.5) * 1.4, x, y)); R.disco(cx, b - 19 * e, 2.6 * e, hex('#4a5a80')); R.pset(cx, Math.round(b - 19 * e), hex('#e8b84a'));
  for (let i = -1; i < 9; i++) { const X = x0 + i * 11 * e + 3, w = 13 * e, a = (9 + 7 * h(i, 2, 94)) * e, c = ['#a8523a', '#8a5a3c', '#b4704a', '#7a4a3a'][(i + 4) % 4], cu = hex(c), cs = u_mezcla(cu, hex('#241c2c'), 0.4), me = X + w / 2; R.rect(Math.round(X + 1), Math.round(b - a), Math.round(X + w - 1), b, hex(['#dcc8a0', '#c8b48c', '#e4d4b0'][(i + 3) % 3])); R.poligono([[X - 1, b - a + 1], [me, b - a - 8 * e], [X + w + 1, b - a + 1]], (x, y) => ((y + (x >> 1)) % 3 === 0 ? cs : x > me ? u_mezcla(cu, cs, 0.5) : cu)); R.rect(Math.round(me - 1), Math.round(b - a + 2), Math.round(me), Math.round(b - a + 4), hex('#3a2c34')); if (i % 3 === 1) for (let q = 0; q < 5; q++) { const v = (t * 0.4 + q / 5) % 1; R.pset(Math.round(me + 3 * e + Math.sin(v * 6 + t) * 2 + v * 5), Math.round(b - a - 7 * e - v * 10 * e), u_mezcla(R.pget(Math.round(me + 3 * e), Math.round(b - a - 9 * e)), hex('#ffffff'), 0.7 * (1 - v))); } }
  R.recorte(null);
}

// la ventana de cristalitos: marco de roble, plomo en rombos, dos vidrios de color y el alféizar; por dentro, la ciudad
function c_mVentana(R, t, x0, y0, x1, y1, e = 1) {
  const K = hex('#1c1420'); R.rect(x0 - 5, y0 - 5, x1 + 5, y1 + 5, K); c_mTablas(R, x0 - 4, y0 - 4, x1 + 4, y1 + 4, C_MROBLE, { an: 5, junta: false, f: 2.8, k: 3 }); R.rect(x0 - 1, y0 - 1, x1 + 1, y1 + 1, K); c_mCiudad(R, t, x0, y0, x1, y1, e);
  const mx = (x0 + x1) >> 1, pa = e > 1 ? 12 : 8, Pb = hex('#4c4a58'); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const a = (x - x0 + (y - y0)) % pa, b = (x - x0 - (y - y0) + 990) % pa; const cel = h(Math.floor((x - x0 + y - y0) / pa), Math.floor((x - x0 - (y - y0) + 990) / pa), 95); if (a < 1 || b < 1) R.pset(x, y, Pb); else if (cel > 0.93) R.pset(x, y, u_mezcla(R.pget(x, y), hex('#e8a83c'), 0.5)); else if (cel < 0.05) R.pset(x, y, u_mezcla(R.pget(x, y), hex('#6ac89a'), 0.45)); else if (cel > 0.4 && cel < 0.5) R.pset(x, y, u_mezcla(R.pget(x, y), hex('#ffffff'), 0.28)); }
  R.rect(mx - 2, y0, mx + 2, y1, K); R.rect(mx - 1, y0, mx + 1, y1, C_MROBLE[3]); R.rect(mx - 1, y0, mx - 1, y1, C_MROBLE[4]); R.rect(x0 - 8, y1 + 4, x1 + 8, y1 + 9, K); R.rect(x0 - 7, y1 + 5, x1 + 7, y1 + 6, C_MROBLE[4]); R.rect(x0 - 7, y1 + 7, x1 + 7, y1 + 8, C_MROBLE[2]);
}

// piececitas de marfil acabadas (de 9 a 14 px): 0 rey, 1 reina, 2 alfil, 3 torre, 4 peón (una losita)
function c_mPieza(R, x, y, tipo, o = {}) {
  const D = [['.k.k.k.', '.WkWkw.', '.kWWwk.', '..WSs..', '..kwk..', '.WWwws.', 'WWwwwss', 'WWWwwss', 'WkkkkkS', 'WWwwwss', 'WWWwwsS'], ['..k.k..', '.WWWws.', '..Wws..', '.SWSs..', '.SkwkS.', '.WWwSs.', 'WWwwSss', 'WWWwwss', 'WWwwwsS', 'WWWwwss'], ['...W...', '..WWs..', '..Wks..', '.WWkws.', '..Sws..', '..kwk..', '.WWkws.', 'WWWkwss', 'WWwkwss', 'WWWkwss', 'WWWwwsS'], ['.W.w.s.', '.WWwws.', '..kwk..', '.WWkws.', '.WkkkS.', '.WWkwS.', '.WWkws.', '.WWwws.', 'WWWwwsS'], ['..Ws..', '.WWws.', '.WwwS.', '.WWws.', '.WwkS.', '.WWws.', 'WWWwsS']][tipo], p = { W: C_MMARFIL[5], w: C_MMARFIL[4], s: C_MMARFIL[3], S: C_MMARFIL[2], k: C_MMARFIL[1] }, w = D[0].length, H = D.length, K = hex('#1c1420'), x0 = x - (w >> 1), y0 = y - H + 1, at = (i, j) => D[j]?.[i] && D[j][i] !== '.'; for (let j = -1; j <= H; j++) for (let i = -1; i <= w; i++) if (at(i, j)) R.pset(x0 + i, y0 + j, p[D[j][i]]); else if (at(i - 1, j) || at(i + 1, j) || at(i, j - 1) || at(i, j + 1)) R.pset(x0 + i, y0 + j, K);
}

// herramientas colgadas o sobre la mesa: una gubia o lima de largo l en el ángulo a (desde el mango)
function c_mGubia(R, x, y, a, l, o = {}) {
  const ca = Math.cos(a), sa = Math.sin(a), M = l * 0.42, K = hex('#1c1420'), P = [[x, y, 1.6], [x + ca * M * 0.5, y + sa * M * 0.5, 2.1], [x + ca * M, y + sa * M, 1.5]]; const L = (q, c) => R.linea(Math.round(x + ca * M - sa * q), Math.round(y + sa * M + ca * q), Math.round(x + ca * l - sa * q), Math.round(y + sa * l + ca * q), c); L(-1.4, K); L(1.4, K); L(0, hex('#c8ccd4')); if (o.lima) for (let i = M + 2; i < l; i += 2) R.pset(Math.round(x + ca * i), Math.round(y + sa * i), hex('#6c7080')); c_mBulto(R, c_mTubo(P, o.g ?? c_mR('#4a2418', '#7a3e24', '#a85e34', '#d08a50', '#ecb47c')), { am: 0.3 }); R.rect(Math.round(x + ca * M) - 1, Math.round(y + sa * M) - 1, Math.round(x + ca * M), Math.round(y + sa * M), hex('#e0b44c')); R.pset(Math.round(x + ca * l), Math.round(y + sa * l), hex('#ffffff'));
}

function c_mVelaP(R, x, y, al, t, r) { const K = hex('#1c1420'); R.rect(x - 5, y - 2, x + 5, y, K); R.rect(x - 4, y - 2, x + 4, y - 1, hex('#c08a3c')); R.rect(x - 4, y - 2, x - 1, y - 2, hex('#f0c868')); R.rect(x - 2, y - 3 - al, x + 2, y - 3, K); R.rect(x - 1, y - 2 - al, x + 1, y - 3, hex('#f4e6c0')); R.rect(x + 1, y - 2 - al, x + 1, y - 3, hex('#d0b884')); R.pset(x - 2, y - al + 1, hex('#f4e6c0')); R.rect(x - 2, y - al + 1, x - 2, y - al + 4, hex('#fff6dc')); c_mLlama(R, x, y - 3 - al, t, r); }

function c_mTaller(R, t, o) {
  R.copiar(c_mFijo(R, 'c_m-taller', () => {
    // la pared: yeso con grietas y manchas de humo entre postes de roble; el zócalo de tablas; vigas arriba
    for (let y = 0; y < 128; y++) for (let x = 0; x < 320; x++) { const luz = Math.max(0, 1 - Math.hypot((x - 162) / 105, (y - 62) / 62)); let f = 0.8 + luz * 2.1 + (c_mN2(x * 0.045, y * 0.05) - 0.5) * 1.6 + (c_mN(x * 0.5, y * 0.5) - 0.5) * 0.6 - Math.max(0, 26 - y) * 0.035; const gr = Math.abs(c_mN(x * 0.055 + 20, y * 0.055) - 0.5); if (gr < 0.008 && x < 262) f -= 1.1; R.pset(x, y, c_mT(C_MYESO, f, x, y, 0.5)); }
    c_mTablas(R, 0, 98, 319, 127, C_MROBLE, { v: true, an: 11, f: 1.7, junta: false, sombra: (x) => Math.max(0, 1 - Math.abs(x - 162) / 130) * 0.9 - 0.3 }); R.rect(0, 96, 319, 96, hex('#1c1420')); R.rect(0, 97, 319, 98, C_MROBLE[3]);
    for (const x of [0, 98, 218, 312]) { c_mTablas(R, x, 0, x + 8, 127, C_MROBLE, { v: true, an: 9, junta: false, f: 2, k: x }); R.rect(x - 1, 0, x - 1, 127, hex('#1c1420')); R.rect(x + 9, 0, x + 9, 127, hex('#1c1420')); }
    c_mTablas(R, 0, 0, 319, 9, C_MROBLE, { an: 10, f: 1.7, junta: false }); R.rect(0, 10, 319, 10, hex('#1c1420')); for (const x of [98, 218]) { R.poligono([[x - 14, 11], [x, 11], [x, 28]], C_MROBLE[2]); R.linea(x - 14, 11, x, 28, hex('#1c1420')); R.poligono([[x + 8, 11], [x + 22, 11], [x + 8, 28]], C_MROBLE[2]); R.linea(x + 22, 11, x + 8, 28, hex('#1c1420')); }
    c_mSuelo(R, 128, 179, C_MROBLE, { yv: 50, sombra: (x, y) => (y < 134 ? -0.8 : 0) - 0.2 }); R.rect(0, 127, 319, 128, hex('#1c1420'));
    // los estantes con cajas, tarros, piezas acabadas y un tablero apoyado
    for (const y of [56, 84]) { R.rect(12, y, 92, y + 4, hex('#1c1420')); R.rect(13, y, 91, y + 1, C_MROBLE[4]); R.rect(13, y + 2, 91, y + 3, C_MROBLE[2]); for (const x of [18, 84]) R.linea(x, y + 5, x + (x < 50 ? 4 : -4), y + 10, C_MROBLE[1]); for (let x = 14; x < 91; x++) for (let q = 5; q < 9; q++) R.pset(x, y + q, u_mezcla(R.pget(x, y + q), hex('#2a1c24'), 0.4 - q * 0.03)); }
    [[20, 0], [32, 1], [44, 2], [56, 3], [67, 4], [76, 4], [85, 4]].forEach(([x, p]) => c_mPieza(R, x, 55, p)); const tarro = (x, y, w, a, g, tapa) => { for (let j = 0; j < a; j++) { const q = w * (0.72 + 0.28 * Math.sin((j / a) * Math.PI)); for (let i = -Math.round(q); i <= q; i++) R.pset(x + i, y - j, Math.abs(i) >= Math.round(q) || j === 0 ? hex('#1c1420') : c_mT(g, 2.4 - i / q * 1.6, x + i, y - j)); } R.rect(x - Math.round(w * 0.72), y - a - 1, x + Math.round(w * 0.72), y - a, hex(tapa)); };
    tarro(21, 83, 6, 13, c_mR('#4a2a1c', '#7c4830', '#a86a44', '#cc9468'), '#d8b080'); tarro(36, 83, 5, 10, c_mR('#24403c', '#3c6460', '#5a8c84', '#8cbcb0'), '#b8d4c8'); R.rect(46, 71, 66, 83, hex('#1c1420')); c_mTablas(R, 47, 72, 65, 82, C_MROBLE, { an: 4, f: 2.8, junta: false }); R.rect(55, 76, 57, 78, hex('#e0b44c')); c_mColmillo(R, 72, 81, -0.7, 20, 0.7, 2.6); c_mColmillo(R, 79, 82, -0.8, 18, 0.6, 2.4);
    // el panel de herramientas de la derecha: gubias, limas, sierra de arco, compás y mazo, cada una en su clavo
    R.rect(232, 48, 304, 90, hex('#1c1420')); c_mTablas(R, 233, 49, 303, 89, C_MROBLE, { an: 8, f: 2.3, k: 8 }); for (let i = 0; i < 5; i++) c_mGubia(R, 239 + i * 7, 54, Math.PI / 2, 20 + (i % 3) * 3, { lima: i > 2 }); for (let i = 0; i < 5; i++) R.pset(239 + i * 7, 51, hex('#d8dce4'));
    R.linea(274, 54, 300, 54, hex('#8a5e3a')); R.linea(274, 55, 300, 55, hex('#1c1420')); R.linea(274, 54, 274, 65, hex('#b08250')); R.linea(300, 54, 300, 65, hex('#b08250')); for (let x = 275; x < 300; x++) { R.pset(x, 64, hex('#c8ccd4')); if (x % 2) R.pset(x, 65, hex('#8c909c')); } R.linea(281, 70, 276, 84, hex('#d0b45c')); R.linea(281, 70, 286, 84, hex('#a8883c')); R.disco(281, 70, 1.6, hex('#f0d480')); R.rect(294, 72, 296, 86, C_MROBLE[4]); R.rect(290, 69, 300, 75, hex('#1c1420')); R.rect(291, 70, 299, 74, C_MROBLE[3]); R.rect(291, 70, 299, 70, C_MROBLE[4]);
    // el arcón y, encima, el báculo acabado en su soporte; la cesta con colmillos a la derecha
    c_mSombra(R, 40, 146, 34, 4, 0.5); R.rect(10, 122, 70, 146, hex('#1c1420')); c_mTablas(R, 11, 123, 69, 145, C_MROBLE, { an: 8, f: 2.5, k: 5, junta: false }); R.rect(11, 128, 69, 128, hex('#1c1420')); for (const x of [18, 60]) { R.rect(x, 122, x + 3, 146, hex('#3a3c46')); R.rect(x, 122, x, 146, hex('#6c7080')); } R.rect(37, 127, 42, 133, hex('#c89c40')); R.rect(39, 129, 40, 131, hex('#1c1420'));
    c_mBaculo(R, 40, 121, { e: 0.62, peana: true });
    c_mSombra(R, 284, 150, 24, 4, 0.5); c_mCesta(R, 284, 150, 1);
  }));
  // la ventana con su vida y el gato en el alféizar
  c_mVentana(R, t, 132, 34, 192, 82); c_mGatito(R, 183, 86, t);
  c_mHaz(R, [[132, 82], [192, 82], [176, 179], [40, 179]], hex('#ffe8b0'), 0.13); c_mMotas(R, t, 90, 70, 190, 160, 26, hex('#fff4cc'));
  // el farol de la derecha y su luz
  R.linea(226, 60, 229, 60, hex('#1c1420'));
  return { encuadre: 'taller', camara: 'general', suelo: 160, libre: [74, 86], ventana: [132, 34, 192, 82], mesa: { x: [90, 230], fondo: 138, borde: 146, pies: 166 }, tallista: [152, 141], manos: [170, 135], pieza: [172, 143], visitante: [72, 162], visitante2: [240, 162], cesta: [284, 136], baculo: [40, 80] };
}

const c_mCesta = (R, x, y, s = 1) => { for (const [dx, a, l, cu] of [[-10, -2, 22, 0.8], [-3, -1.8, 26, 0.7], [4, -1.5, 25, -0.7], [10, -1.2, 22, -0.8], [0, -1.4, 20, 0.9]]) c_mColmillo(R, x + dx * s, y - 13 * s, a, l * s, cu, 2.7 * s); const W = 17 * s, A = 16 * s, K = hex('#1c1420'), g = c_mR('#4a3018', '#7a5428', '#a87c3c', '#d0a458', '#ecca80'); for (let j = 0; j <= A; j++) { const w = Math.round(W * (0.78 + 0.22 * (j / A))); for (let i = -w; i <= w; i++) { const f = 2.4 - i / w * 1.3 + (((i >> 1) + (j >> 1)) % 2 ? 0.8 : -0.8) + (j > A - 3 ? 0.8 : 0); R.pset(Math.round(x + i), Math.round(y - j), Math.abs(i) === w || j === 0 ? K : c_mT(g, f, x + i, y - j, 0.2)); } } R.rect(Math.round(x - W - 1), Math.round(y - A - 1), Math.round(x + W + 1), Math.round(y - A - 1), g[4]); };

function c_mGatito(R, x, y, t) { const g = c_mR('#2a2026', '#4a3a3c', '#74605a', '#a08874'), b = Math.sin(t * 1.3) * 0.4; c_mBulto(R, [[0, -3.6, 6, 3.8 + b, 0, g], [-5, -5, 3, 2.8, 3, g]], { x, y }); R.pset(x - 7, y - 8, hex('#2a2026')); R.pset(x - 4, y - 8, hex('#2a2026')); R.pset(x - 7, y - 5, hex('#1c1420')); const c = Math.sin(t * 1.8) * 2; R.linea(x + 5, y - 2, Math.round(x + 8 + c * 0.4), y + 4, hex('#2a2026')); R.linea(Math.round(x + 8 + c * 0.4), y + 4, Math.round(x + 8 + c), y + 7, hex('#4a3a3c')); }

function c_mTallerDelante(R, t, o) {
  const S = c_mCapa(R, 'c_m-mesat', () => {
    const K = hex('#1c1420'); for (const [x, a] of [[98, 168], [216, 168], [112, 161], [204, 161]]) { R.rect(x - 1, 146, x + 7, a, K); c_mTablas(R, x, 146, x + 6, a - 1, C_MROBLE, { v: true, an: 7, junta: false, f: a > 165 ? 2.6 : 1.5, k: x }); } R.rect(104, 158, 216, 162, K); R.rect(105, 159, 215, 160, C_MROBLE[3]); R.rect(105, 161, 215, 161, C_MROBLE[1]);
    // el tablero en perspectiva y su canto
    for (let y = 138; y <= 146; y++) { const e = (y - 138) * 0.6, a = Math.round(95 - e), b = Math.round(225 + e); for (let x = a; x <= b; x++) R.pset(x, y, c_mT(C_MROBLE, 3.1 + (c_mN(x * 0.05 + (y >> 1) * 9, y * 1.2) - 0.5) * 1.6 + (y === 142 ? -0.9 : 0), x, y, 0.4)); R.pset(a - 1, y, K); R.pset(b + 1, y, K); } R.rect(94, 137, 226, 137, K); R.rect(89, 147, 231, 153, K); c_mTablas(R, 90, 147, 230, 152, C_MROBLE, { an: 6, f: 2.5, k: 11, junta: false }); R.rect(90, 147, 230, 147, C_MROBLE[4]);
    // lo que hay encima: el torno de mano con un colmillo, gubias, limas, virutas y piezas acabadas
    c_mPieza(R, 206, 142, 0); c_mPieza(R, 215, 143, 4); c_mPieza(R, 198, 144, 3); c_mColmillo(R, 120, 143, -0.25, 22, 0.5, 3); R.rect(116, 139, 119, 146, K); R.rect(117, 140, 118, 145, hex('#8c909c')); c_mGubia(R, 142, 145, -0.12, 16); c_mGubia(R, 188, 146, Math.PI + 0.1, 15, { lima: true });
    for (let i = 0; i < 34; i++) { const x = 156 + h(i, 1, 96) * 34, y = 140 + h(i, 2, 97) * 6; R.pset(Math.round(x), Math.round(y), C_MMARFIL[3 + (i % 3)]); if (i % 3 === 0) R.pset(Math.round(x) + 1, Math.round(y) - 1, C_MMARFIL[5]); } for (let i = 0; i < 16; i++) R.pset(Math.round(140 + h(i, 3, 98) * 50), Math.round(163 + h(i, 4, 99) * 9), C_MMARFIL[3 + (i % 3)]);
  }); c_mSombra(R, 160, 168, 82, 6, 0.6); c_mPon(R, S, 0, 0);
  // la pieza en la que trabaja (una reina a medio tallar), las virutas que saltan y la vela
  if (o.pieza !== false) c_mPieza(R, 172, 143, 1);
  if (o.virutas !== false) for (let i = 0; i < 7; i++) { const v = (t * 1.4 + i / 7) % 1, q = h(i, Math.floor(t * 1.4 + i / 7), 100); R.pset(Math.round(172 + (q - 0.3) * 18 * v), Math.round(136 - Math.sin(v * Math.PI) * 5 * q + v * 9), C_MMARFIL[i % 2 ? 5 : 4]); }
  c_mVelaP(R, 104, 143, 9, t, 26);
}

// ·· C3b · la reina y el báculo ··
// LA REINA DE MARFIL sentada en su trono, con la mano en la mejilla (dibujo propio, a la manera de las de Lewis); (x, y): el centro de la base;
// e: escala (a 1, 74 px de alto); u 0–1: la talla, que baja de la corona al pie: por encima del corte, la pieza; por debajo, el colmillo en bruto
function c_mReina(R, x, y, e = 1, u = 1) {
  const S = c_mCapa(R, 'c_m-reina' + e, () => {
    const g = C_MMARFIL, gs = c_mR('#4c3824', '#7a603e', '#a48558', '#c8ac7a', '#e0cc9c'), X = 160, Y = 150, px = (a, b, c) => R.pset(Math.round(X + a * e), Math.round(Y + b * e), c), li = (a, b, c, d, k) => R.linea(Math.round(X + a * e), Math.round(Y + b * e), Math.round(X + c * e), Math.round(Y + d * e), k), K = hex('#1c1420'), O = g[1], M = g[0];
    // el trono: el respaldo tallado con lazos, los montantes con sus remates y la base
    const caja = (a, b, c, d, ses) => { for (let j = Math.round(Y + b * e); j <= Math.round(Y + d * e); j++) for (let i = Math.round(X + a * e); i <= Math.round(X + c * e); i++) R.pset(i, j, c_mT(gs, ses - (i - X) / e * 0.03 + (c_mN(i * 0.4, j * 0.12) - 0.5) * 0.8, i, j, 0.4)); };
    R.rect(Math.round(X - 21 * e), Math.round(Y - 49 * e), Math.round(X + 21 * e), Math.round(Y + 1), K); caja(-20, -48, 20, 0, 2.2);
    for (const s of [-1, 1]) { for (let b = -45; b < -3; b += 1 / e) { const v = b * 0.42, c = Math.sin(v) * 1.7, d = -c, a = s * 16.4; px(a + c, b, g[4]); px(a + c + 1 / e, b, g[2]); px(a + d, b, Math.cos(v) > 0 ? g[3] : g[4]); px(a + d + 1 / e, b, M); } li(s * 20, -48, s * 20, 0, s < 0 ? g[4] : g[1]); li(s * 13, -46, s * 13, -2, M); }
    c_mBulto(R, [-1, 1].flatMap((s) => [[X + s * 18 * e, Y - 51 * e, 3.4 * e, 3.6 * e, 0, g], [X + s * 18 * e, Y - 55.5 * e, 1.9 * e, 2 * e, 1, g]]), { am: 0.35 });
    // el cuerpo: el manto que cae, el regazo, las rodillas, la falda con pliegues y los pies
    c_mBulto(R, [[X, Y - 31 * e, 13.5 * e, 14 * e, 0, g, -0.3], [X, Y - 9 * e, 14.5 * e, 12 * e, 4, g, -0.5], [X - 5 * e, Y - 11 * e, 9 * e, 11.5 * e, 7, g, -0.1], [X + 5 * e, Y - 11 * e, 9 * e, 11.5 * e, 7, g, -0.3], [X, Y - 18.5 * e, 13.6 * e, 5.4 * e, 13, g, 0.35], [X - 5.6 * e, Y - 1 * e, 3.6 * e, 2 * e, 17, g], [X + 5.6 * e, Y - 1 * e, 3.6 * e, 2 * e, 17, g, -0.3],
      // el velo por detrás de la cabeza y sobre los hombros, y la cabeza
      [X, Y - 50 * e, 11.6 * e, 13 * e, 5, g, -0.9], [X - 9 * e, Y - 40 * e, 4.4 * e, 9 * e, 8, g, -0.5, 0.18], [X + 9 * e, Y - 40 * e, 4.4 * e, 9 * e, 8, g, -0.8, -0.18], [X, Y - 50.5 * e, 8.6 * e, 10 * e, 12, g, 0.45]], { luz: [-0.55, -0.55, 0.62], am: 0.4, pliegue: 1.6 });
    for (let b = -23; b < -4; b += 1 / e) { for (let a = -2.4; a <= 2.4; a += 1 / e) px(a, b, Math.abs(a) > 1.9 ? O : (Math.floor(b / 2.4) + 40) % 2 && Math.abs(a) < 1 ? g[1] : g[a < 0 ? 5 : 4]); }
    for (const [a, b, c, d] of [[-11, -14, -12.4, -4], [-8, -13.4, -8.8, -4], [-5, -13, -5.2, -4], [4.6, -13, 4.8, -4], [7.6, -13.4, 8.4, -4], [10.6, -14, 12, -4]]) { li(a, b, c, d, O); li(a + 1, b, c + 1, d, g[5]); }
    for (let a = -12; a <= 12; a += 1.5) px(a, -4.4 + Math.abs(a) * -0.06, a % 3 ? g[5] : O); for (let i = 0; i < 5; i++) { li(-10 + i * 0.6, -36 + i * 3, -5 + i * 0.4, -30 + i * 2.6, g[2]); }
    // la cara: ojos redondos y muy abiertos, cejas en arco, la nariz larga y la boca seria
    for (const s of [-1, 1]) { const ex = X + s * 3.7 * e, ey = Y - 52 * e; R.disco(ex, ey, 2.7 * e, g[1]); R.disco(ex, ey, 1.95 * e, g[5]); R.rect(Math.round(ex - 0.6 * e), Math.round(ey - 0.8 * e), Math.round(ex + 0.4 * e), Math.round(ey + 0.6 * e), M); for (let q = -3; q <= 3; q += 0.5) px(s * 3.7 + q, -55.6 + q * q * 0.12, O); }
    li(-0.4, -54, -0.4, -47.4, g[5]); li(1, -54, 1.4, -47.4, O); li(-1.4, -47, 1.6, -47, O); li(-2.6, -44, 2.8, -44, M); li(-1.6, -43, 1.8, -43, g[3]); px(-3, -44.6, O);
    // la corona: el aro con cuentas y cuatro florones
    c_mBulto(R, [...[-8.6, -3, 3, 8.6].flatMap((a) => [[X + a * e, Y - 64.5 * e, 2.4 * e, 4.4 * e, 0, g, 0.2], [X + (a - 1.9) * e, Y - 65.5 * e, 1.5 * e, 1.7 * e, 1, g], [X + (a + 1.9) * e, Y - 65.5 * e, 1.5 * e, 1.7 * e, 1, g, -0.4], [X + a * e, Y - 69 * e, 1.6 * e, 1.9 * e, 2, g, 0.4]])], { am: 0.3 }); for (let b = -61.5; b <= -57.5; b += 0.5 / e) for (let a = -10.6; a <= 10.6; a += 0.5 / e) px(a, b, b < -60.8 || b > -58.2 ? (b < -60.8 ? g[5] : M) : Math.abs(((a + 20) % 3.2) - 1.6) < 0.8 ? g[5] : g[2]); li(-11, -62, -11, -57, K); li(11, -62, 11, -57, K);
    // el brazo que cruza el regazo y sostiene el codo, y la mano en la mejilla, con sus dedos
    c_mBulto(R, [...c_mTubo([[X - 12 * e, Y - 34 * e, 4 * e], [X - 9 * e, Y - 27 * e, 3.8 * e], [X + 3 * e, Y - 26 * e, 3.1 * e]], g, 24), [X + 6.5 * e, Y - 26.5 * e, 3.4 * e, 2.7 * e, 27, g, 0.3], ...c_mTubo([[X + 12.5 * e, Y - 33 * e, 4 * e], [X + 11 * e, Y - 28 * e, 3.6 * e], [X + 9.4 * e, Y - 38 * e, 2.9 * e]], g, 24, -0.3), [X + 8.2 * e, Y - 45.5 * e, 3 * e, 5.6 * e, 28, g, 0.5, 0.12]], { luz: [-0.55, -0.55, 0.62], am: 0.35 });
    for (const a of [6.6, 8.2, 9.8]) li(a + 0.4, -50 + Math.abs(a - 8) * 0.6, a, -45, O); for (const b of [-28, -26.4, -24.8]) li(6, b, 9, b + 0.2, O); for (let i = 0; i < 4; i++) { px(-9 + i * 3, -29 + i * 0.4, g[5]); px(-8 + i * 3, -24.6 + i * 0.2, O); } li(6.4, -40.4, 12, -39, O); li(6.4, -39.4, 12, -38, g[5]); li(0.8, -29, 1.2, -23, O);
  });
  // el colmillo en bruto del que sale (un tramo de pie, con su veta), y el corte
  const B = c_mCapa(R, 'c_m-bruto' + e, () => { const g = c_mR('#6e5636', '#937650', '#b89a6c', '#d6bc8c', '#ecd8ac', '#f8ecc8'), X = 160, Y = 150, w = (v) => (19.5 - v * v * 3.4 + 0.7 * Math.sin(v * 11)) * e; for (let j = 0; j <= 76 * e; j++) { const v = j / (76 * e), q = w(v), cx = X + v * v * 4 * e; for (let x = Math.round(cx - q); x <= cx + q; x++) { const a = (x - cx) / q; R.pset(x, Math.round(Y - j), Math.abs(a) > 0.96 || j === 0 ? hex('#1c1420') : c_mT(g, 3.7 - a * 1.7 - a * a * 0.8 + (c_mN(a * 9, j * 0.05) - 0.5) * 1.7 - (c_mN(a * 14, j * 0.03 + 4) > 0.72 ? 0.9 : 0), x, Math.round(Y - j), 0.5)); } } for (let a = 0; a < 6.28; a += 0.03) { const X2 = X + 4 * e + Math.cos(a) * 15.8 * e, Y2 = Y - 76 * e + Math.sin(a) * 4 * e; R.pset(Math.round(X2), Math.round(Y2), hex('#1c1420')); } for (let j = -4 * e; j <= 4 * e; j++) for (let i = -15.6 * e; i <= 15.6 * e; i++) { const q = Math.hypot(i / (15.6 * e), j / (4 * e)); if (q < 1) R.pset(Math.round(X + 4 * e + i), Math.round(Y - 76 * e + j), c_mT(g, q < 0.32 ? 1.2 : 4.6 - Math.abs(Math.sin(q * 11)) * 0.9, i | 0, j | 0, 0.3)); }
    // la reina dibujada a carbón sobre el marfil, para tallar
    for (const s of [-1, 1]) for (let q = 0; q < 60; q++) { const v = q / 60, a = s * (v < 0.2 ? 9 : v < 0.45 ? 9 + (v - 0.2) * 20 : 14), b = -66 + v * 62; if (q % 3) R.pset(Math.round(X + a * e), Math.round(Y + b * e), hex('#6a4a34')); } for (let a = -9; a <= 9; a++) if (a % 4) R.pset(Math.round(X + a * e), Math.round(Y - (66 + (Math.abs(a) % 6 < 3 ? 3 : 0)) * e), hex('#6a4a34')); });
  const dx = Math.round(x - 160), dy = Math.round(y - 150), corte = Math.round(y - 76 * e - 6 + u * (76 * e + 9)), fi = (X) => corte + Math.round((c_mN(X * 0.3, 7) - 0.5) * 7 + (c_mN(X * 0.9, 3) - 0.5) * 3);
  if (u < 0.999) for (let Y2 = B.y0; Y2 <= B.y1; Y2++) for (let X = B.x0; X <= B.x1; X++) { const c = B.b[Y2 * 320 + X]; if (c && Y2 + dy > fi(X)) R.pset(X + dx, Y2 + dy, Y2 + dy - fi(X) < 2 ? C_MMARFIL[5] : Y2 + dy - fi(X) < 3 ? C_MMARFIL[1] : c); }
  if (u > 0.001) for (let Y2 = S.y0; Y2 <= S.y1; Y2++) for (let X = S.x0; X <= S.x1; X++) { const c = S.b[Y2 * 320 + X]; if (c && Y2 + dy <= fi(X)) R.pset(X + dx, Y2 + dy, c); }
  return { corte: c_mK(corte, y - 72 * e, y - 3), fi };
}

// EL BÁCULO DE UN OBISPO: la voluta de marfil con hojas talladas que acaba en una cabecita de dragón mansa, el nudo, los aros de oro y un trozo
// de vara; (x, y): el pie; o.e: escala (a 1, 84 px); o.peana: con su soporte de madera
function c_mBaculo(R, x, y, o = {}) {
  const e = o.e ?? 1, g = C_MMARFIL, K = hex('#1c1420'), or = c_mR('#5a3a14', '#96661e', '#d09a34', '#f0c85c', '#fff0a8'), cy = y - 62 * e, P = [[x, y - 4 * e, 3 * e], [x, y - 40 * e, 3.2 * e]];
  // la espiral: sale de la vara, da vuelta y media hacia dentro
  const cx = x + 2 * e; for (let i = 0; i <= 64; i++) { const a = Math.PI * 0.86 + i / 64 * Math.PI * 3.05, r = 17.5 * (1 - i / 64 * 0.74); P.push([cx + Math.cos(a) * r * e, cy + Math.sin(a) * r * e, (3.5 - i / 64 * 1.3) * e]); }
  if (o.peana) { R.poligono([[x - 11 * e, y + 1], [x - 7 * e, y - 6 * e], [x + 7 * e, y - 6 * e], [x + 11 * e, y + 1]].map((p) => p.map(Math.round)), C_MCASCO[4]); for (const s of [-1, 1]) R.linea(Math.round(x + s * 7 * e), Math.round(y - 6 * e), Math.round(x + s * 11 * e), Math.round(y), K); R.linea(Math.round(x - 11 * e), Math.round(y + 1), Math.round(x + 11 * e), Math.round(y + 1), K); R.linea(Math.round(x - 9 * e), Math.round(y - 2), Math.round(x + 9 * e), Math.round(y - 2), C_MCASCO[2]); R.linea(Math.round(x - 7 * e), Math.round(y - 6 * e), Math.round(x + 7 * e), Math.round(y - 6 * e), C_MCASCO[5]); }
  c_mBulto(R, c_mTubo(P, g), { luz: [-0.55, -0.55, 0.62], am: 0.35 });
  // las hojitas por fuera de la voluta, y las vetas talladas a lo largo
  const H = []; for (let i = 6; i < 40; i += 5) { const p = P[2 + i], a = Math.atan2(p[1] - cy, p[0] - cx); H.push([p[0] + Math.cos(a) * 4.6 * e, p[1] + Math.sin(a) * 4.6 * e, 2 * e, 2.6 * e, 0, g, 0.1, a + 1]); } c_mBulto(R, H, { luz: [-0.55, -0.55, 0.62], am: 0.3 });
  if (e > 0.8) for (let i = 2; i < 58; i++) { const p = P[2 + i], q = P[3 + i], a = Math.atan2(p[1] - cy, p[0] - cx); if (i % 4 < 2) R.pset(Math.round(p[0] + Math.cos(a) * 0.8), Math.round(p[1] + Math.sin(a) * 0.8), g[1]); else if (i % 4 === 2) R.pset(Math.round(q[0]), Math.round(q[1]), g[5]); }
  // la cabecita del centro
  const f = P[P.length - 1]; c_mBulto(R, [[f[0], f[1], 3.6 * e, 3.2 * e, 2, g, 0.3], [f[0] + 3 * e, f[1] + 1.4 * e, 2.4 * e, 1.8 * e, 3, g, 0.2]], { am: 0.3 }); R.pset(Math.round(f[0] + 0.6 * e), Math.round(f[1] - 0.8 * e), K);
  // el nudo con aros de oro y la vara de madera debajo
  c_mBulto(R, [[x, y - 36 * e, 6 * e, 5 * e, 0, g, 0.1]], { am: 0.35 }); for (let a = -4; a <= 4; a += 2) R.linea(Math.round(x + a * e), Math.round(y - 39 * e), Math.round(x + a * 1.2 * e), Math.round(y - 33 * e), g[1]);
  for (const b of [-43, -30, -27]) for (let i = -4; i <= 4; i += 0.5) for (let q = 0; q < 2; q++) R.pset(Math.round(x + i * e), Math.round(y + (b + q) * e), Math.abs(i) === 4 ? K : c_mT(or, 2.8 - i * 0.55 - q, Math.round(x + i * e), y | 0)); for (let j = -26 * e; j <= -5 * e; j++) for (let i = -3 * e; i <= 3 * e; i++) R.pset(Math.round(x + i), Math.round(y + j), Math.abs(i) > 2.4 * e ? K : c_mT(C_MROBLE, 3 - i / e * 0.6 + (c_mN(x + i, j * 0.12) - 0.5) * 1.4, Math.round(x + i), Math.round(y + j)));
}

function c_mTallerCerca(R, t, o) {
  R.copiar(c_mFijo(R, 'c_m-tallerc', () => {
    for (let y = 0; y < 124; y++) for (let x = 0; x < 320; x++) { const luz = Math.max(0, 1 - Math.hypot((x - 70) / 150, (y - 60) / 90)), l2 = Math.max(0, 1 - Math.hypot((x - 284) / 62, (y - 96) / 56)); let f = 0.1 + luz * 2 + l2 * 1.5 + (c_mN2(x * 0.035, y * 0.04) - 0.5) * 1.5 + (c_mN(x * 0.45, y * 0.45) - 0.5) * 0.5; if (Math.abs(c_mN(x * 0.045 + 20, y * 0.05) - 0.5) < 0.008 && x < 262) f -= 0.8; R.pset(x, y, c_mT(c_mR('#46363a', '#604c48', '#80685a', '#a48a6e', '#c4aa84'), f, x, y, 0.6)); }
    for (const x of [112]) { c_mTablas(R, x, 0, x + 13, 123, C_MROBLE, { v: true, an: 14, junta: false, f: 1.5, k: x }); R.rect(x - 1, 0, x - 1, 123, hex('#1c1420')); R.rect(x + 14, 0, x + 14, 123, hex('#1c1420')); }
    c_mTablas(R, 0, 0, 319, 7, C_MROBLE, { an: 8, f: 1.6, junta: false }); R.rect(0, 8, 319, 8, hex('#1c1420'));
    // colgado de la viga: una sierra de arco, un manojo de hierbas y un ovillo
    { const K = hex('#1c1420'), S = (x, y0, y1) => R.linea(x, y0, x, y1, hex('#94744c')); S(190, 8, 18); S(214, 8, 18); R.linea(186, 19, 218, 19, C_MROBLE[4]); R.linea(186, 20, 218, 20, K); R.linea(186, 19, 186, 33, C_MROBLE[3]); R.linea(218, 19, 218, 33, C_MROBLE[3]); for (let x = 187; x < 218; x++) { R.pset(x, 32, hex('#a8acb8')); if (x % 2) R.pset(x, 33, hex('#70747f')); } S(240, 8, 16); for (let i = 0; i < 40; i++) { const a = (h(i, 1, 121) - 0.5) * 1.1, l = 10 + 10 * h(i, 2, 122); R.linea(240, 16, Math.round(240 + Math.sin(a) * l), Math.round(16 + Math.cos(a) * l), hex(['#4a5a34', '#66743c', '#8a8a48'][i % 3])); } R.rect(238, 16, 242, 18, hex('#c8a468')); }
    // detrás: el estante con piezas acabadas y el panel de gubias, en sombra
    R.rect(136, 60, 262, 65, hex('#1c1420')); R.rect(137, 60, 261, 61, C_MROBLE[3]); R.rect(137, 62, 261, 64, C_MROBLE[1]); [0, 2, 3, 4, 4, 4, 1, 3, 4, 4].forEach((p, i) => { if (i < 3 || i > 5) c_mPieza(R, 146 + i * 12, 59, p); else c_mPieza(R, 146 + i * 12, 59, 4); }); R.rect(266, 64, 306, 67, hex('#1c1420')); R.rect(267, 64, 305, 65, C_MROBLE[3]); for (let i = 0; i < 5; i++) c_mGubia(R, 270 + i * 8, 70, Math.PI / 2, 20 + (i % 3) * 3, { lima: i > 3, g: c_mR('#321a18', '#542c20', '#78442a', '#9a643c', '#b88654') });
    for (let y = 40; y < 118; y++) for (let x = 128; x < 270; x++) R.pset(x, y, u_mezcla(R.pget(x, y), hex('#4a3a3c'), 0.34));
    // el banco, de lado a lado, con sus vetas, muescas y el borde de atrás
    for (let y = 124; y < 180; y++) for (let x = 0; x < 320; x++) { const p = y - 40, v = 5200 / p, n = Math.floor(v / 8.4), r = v / 8.4 - n; let f = 2.7 + (h(n, 1, 101) - 0.5) * 0.9 + (c_mN(x * 0.035 + n * 7, v * 2.2) - 0.5) * 2.2 - Math.max(0, x - 190) * 0.004 + (x < 130 ? 0.5 : 0); if (r > 0.94) f = 0.3; if (y < 127) f = [4.4, 3.2, 0.6][y - 124]; const nu = Math.hypot((x - 252) / 11, (y - 170) / 3.4); if (nu < 1) f = 0.8 + Math.abs(Math.sin(nu * 9)) * 1.6; R.pset(x, y, c_mT(C_MROBLE, f, x, y, 0.45)); } R.rect(0, 123, 319, 123, hex('#1c1420'));
    for (let i = 0; i < 20; i++) { const x = Math.round(h(i, 1, 102) * 300), y = 130 + Math.round(h(i, 2, 103) * 46); R.linea(x, y, x + 4 + i % 5, y + (i % 3) - 1, C_MROBLE[1]); }
    // colmillos en bruto, a la izquierda; gubias, lima y compás; virutas por el banco
    c_mSombra(R, 60, 151, 44, 5, 0.5); c_mColmillo(R, 24, 146, 0.02, 66, -0.42, 6); c_mSombra(R, 292, 176, 40, 4, 0.5); c_mColmillo(R, 312, 172, Math.PI - 0.05, 52, 0.4, 5);
    for (const [x, y, a, l, li] of [[56, 170, -0.1, 44, 0], [104, 176, -0.22, 40, 1], [196, 174, 0.02, 42, 0]]) { c_mSombra(R, x + l / 2, y + 2, l / 2 + 2, 3, 0.4); c_mGubia(R, x, y, a, l, { lima: li }); }
    for (let i = 0; i < 90; i++) { const a = h(i, 1, 104) * 6.28, r = 20 + 46 * h(i, 2, 105), x = 160 + Math.cos(a) * r * 1.2, y = 162 + Math.sin(a) * r * 0.22; if (y < 128) continue; const c = C_MMARFIL[3 + (i % 3)]; R.pset(Math.round(x), Math.round(y), c); if (i % 2) R.pset(Math.round(x) + 1, Math.round(y), C_MMARFIL[2]); if (i % 4 === 0) { R.pset(Math.round(x) + 1, Math.round(y) - 1, C_MMARFIL[5]); R.pset(Math.round(x) + 2, Math.round(y) - 1, C_MMARFIL[4]); } }
    c_mSombra(R, 166, 163, 32, 5, 0.6); c_mSombra(R, 232, 164, 24, 5, 0.6);
  }));
  c_mVentana(R, t, 14, 26, 84, 92, 1.5); c_mHaz(R, [[16, 92], [84, 92], [236, 179], [96, 179]], hex('#ffe8b0'), 0.15); c_mMotas(R, t, 60, 50, 230, 160, 34, hex('#fff4cc'));
  c_mBaculo(R, 232, 163, { e: 1.08, peana: true });
  const u = o.talla ?? 1, r = c_mReina(R, 160, 162, 1.18, u); const lado = Math.sin(t * 3.2), fx = Math.round(160 + (u < 0.3 ? 12 : 21) * 1.0 + lado * 2), fy = Math.round(r.corte);
  // las virutas: rizos que saltan del corte y caen al banco
  if (u > 0.001 && u < 0.999) for (let i = 0; i < 22; i++) { const c = t * 1.1 + i / 22 * 3, v = c % 1, q = h(i, Math.floor(c), 106), w = h(i, Math.floor(c), 107), X = Math.round(lerp(fx - 14 + q * 16, fx - 10 + q * 60 - 10, v)), Y = Math.round(lerp(fy, 166 + w * 8, v * v) - Math.sin(v * Math.PI) * 9 * w), k = Math.floor(t * 9 + i) % 2; if (Y < fy - 12) continue; R.pset(X, Y, C_MMARFIL[5]); R.pset(X + 1, Y - k, C_MMARFIL[4]); R.pset(X + 2, Y - 1 + k, C_MMARFIL[3]); if (i % 3 === 0) { R.pset(X + 2, Y - 2, C_MMARFIL[5]); R.pset(X, Y + 1, C_MMARFIL[1]); } }
  // la luz que recorre el marfil acabado
  if (u >= 0.999) { const b = (t * 0.5) % 2; for (const [x, y, f] of [[146, 88, 0.1], [170, 104, 0.6], [150, 138, 1.1], [218, 88, 0.4], [246, 104, 0.9]]) { const v = Math.max(0, 1 - Math.abs(b - f) * 4), n = Math.round(v * 3); if (n > 0) for (let q = -n; q <= n; q++) { R.pset(x + q, y, hex('#ffffff')); R.pset(x, y + q, hex('#ffffff')); } } }
  c_mVelaP(R, 288, 140, 26, t, 40);
  // la mano con la gubia, solo cuando el corte ya está abajo (o.talla > 0,68) y el brazo cabe desde el borde sin hacerse un palo
  const ma = o.mano ? c_mS(0.66, 0.76, u) * (1 - c_mS(0.985, 1, u)) : 0;
  if (ma > 0.01) { const by = fy + 3 + (1 - ma) * 62, hx = fx + 14 + (1 - ma) * 24, K = hex('#1c1420'), G = (d, c) => R.linea(Math.round(hx - 10), Math.round(by - 2 + d), Math.round(hx - 21), Math.round(by - 6 + d), c); G(-1, K); G(2, K); G(0, hex('#f0f2f6')); G(1, hex('#a0a6b4')); brazo(R, hx + 8 + (188 - by) * 0.55, 188, hx, by, o.manga ?? '#7a4a34', -1); }
  return { encuadre: 'taller', camara: 'cerca', suelo: 172, libre: [30, 124], horizonte: 124, reina: [132, 72, 188, 162], baculo: [212, 76, 256, 163], filo: [fx, fy], ventana: [14, 26, 84, 92], vela: [288, 110] };
}

// ·· C4 · el puerto de Bergen ··
const C_MCASA = { roja: c_mR('#3c1a1c', '#6a2a24', '#983e2c', '#bc5a3c', '#dc8458'), ocre: c_mR('#4c301c', '#8a5a28', '#bc8434', '#dca84c', '#f4cc7c'), clara: c_mR('#5c5048', '#96866c', '#c4b494', '#e0d4b4', '#f6eed4'), brea: c_mR('#201618', '#38262a', '#543a32', '#76543e', '#9c7650') }, C_MMUELLE = c_mR('#2c2424', '#4a3c34', '#6c5848', '#907860', '#b49c7c');

// UNA CASA DE MADERA de la fila, de frente: hastial en pico con tablas, contraventanas, la puerta del almacén, la viga con su polea y la pasarela
function c_mCasa(R, x0, w, base, al, col, k) {
  const g = C_MCASA[col], K = hex('#1c1420'), x1 = x0 + w - 1, cx = (x0 + x1) / 2, yt = base - al, pi = Math.round(w * 0.72), T = c_mR('#2c2028', '#4a3238', '#6e4a44', '#94685a');
  for (let y = yt - pi; y <= base; y++) { const hw = y < yt ? (y - (yt - pi)) / pi * (w / 2) : w / 2; for (let x = Math.ceil(cx - hw); x <= cx + hw; x++) { if (x < x0 || x > x1) continue; const a = (x - x0) % 4, pl = Math.floor((x - x0) / 4); let f = 2.3 + (h(pl, k, 111) - 0.5) * 1 + (c_mN(x * 0.9, y * 0.09 + k) - 0.5) * 1.5 - (x - x0) / w * 0.7 + (y < yt ? -0.3 : 0); if (a === 0) f -= 1.3; if (x > x1 - 2) f -= 1.2; if (Math.abs(y - yt) < 1 || Math.abs(y - (base - al * 0.48)) < 1) f = 0.4; R.pset(x, y, c_mT(g, f, x, y, 0.4)); } }
  // el tejado: los dos aleros con su tabla clara y la sombra debajo
  for (let q = 0; q <= pi + 3; q++) { const d = q / pi * (w / 2); for (const s of [-1, 1]) { const x = Math.round(cx + s * (d + 0.5)), y = yt - pi + q; R.rect(Math.min(x, x + s * 1), y - 4, Math.max(x, x + s * 1), y - 4, K); R.rect(Math.min(x, x + s), y - 3, Math.max(x, x + s), y - 2, s < 0 ? T[3] : T[1]); R.rect(Math.min(x, x + s), y - 1, Math.max(x, x + s), y - 1, C_MCASA.clara[s < 0 ? 4 : 2]); R.rect(Math.min(x, x + s), y, Math.max(x, x + s), y, K); if (q > 4 && q < pi) R.pset(x - s * 2, y + 2, g[0]); } }
  R.rect(Math.round(cx), yt - pi - 7, Math.round(cx), yt - pi - 3, K);
  // ventanas con contraventanas y cristal, la puerta del almacén arriba con su viga
  const ven = (x, y) => { R.rect(x - 4, y - 4, x + 4, y + 4, K); R.rect(x - 2, y - 3, x + 2, y + 3, hex('#4a6478')); R.pset(x - 1, y - 2, hex('#b4d4dc')); R.pset(x, y - 1, hex('#8ab4c4')); R.rect(x, y - 3, x, y + 3, C_MCASA.clara[3]); R.rect(x - 2, y, x + 2, y, C_MCASA.clara[2]); R.rect(x - 4, y - 3, x - 3, y + 3, C_MCASA[col === 'roja' ? 'clara' : 'roja'][3]); R.rect(x + 3, y - 3, x + 4, y + 3, C_MCASA[col === 'roja' ? 'clara' : 'roja'][2]); };
  const my = Math.round(base - al * 0.72); ven(Math.round(cx - w * 0.27), my); ven(Math.round(cx + w * 0.27), my); R.rect(Math.round(cx) - 4, my - 6, Math.round(cx) + 4, my + 5, K); R.rect(Math.round(cx) - 3, my - 5, Math.round(cx) + 3, my + 4, g[1]); R.linea(Math.round(cx) - 3, my - 5, Math.round(cx) + 3, my + 4, g[3]); R.linea(Math.round(cx) + 3, my - 5, Math.round(cx) - 3, my + 4, g[3]);
  R.rect(Math.round(cx) - 1, yt - Math.round(pi * 0.5), Math.round(cx) + 1, yt - Math.round(pi * 0.5) + 3, K); R.rect(Math.round(cx) - 3, yt - Math.round(pi * 0.42), Math.round(cx) + 3, yt - Math.round(pi * 0.42) + 6, K); R.rect(Math.round(cx) - 2, yt - Math.round(pi * 0.42) + 1, Math.round(cx) + 2, yt - Math.round(pi * 0.42) + 5, hex('#2e3440'));
  // la planta baja: el portón de arco y una ventana, con la pasarela encima
  const pa = Math.round(base - al * 0.48); R.rect(x0, pa, x1, pa + 1, C_MMUELLE[4]); R.rect(x0, pa + 2, x1, pa + 2, K); for (let x = x0 + 2; x < x1; x += 5) R.linea(x, pa - 5, x, pa, C_MMUELLE[3]); R.rect(x0, pa - 6, x1, pa - 5, C_MMUELLE[4]); const dx = Math.round(cx + (k % 2 ? 4 : -5)), da = Math.round(al * 0.36); R.rect(dx - 6, base - da - 1, dx + 6, base, K); for (let y = base - da; y <= base; y++) for (let x = dx - 5; x <= dx + 5; x++) R.pset(x, y, k % 3 === 1 ? c_mT(c_mR('#1a1420', '#2c2228', '#4a3428'), (y - base + da) / da * 1.5 + (x > dx ? 0.4 : 0), x, y) : c_mT(C_MCASA.brea, 2.3 + ((x - dx + 9) % 3 === 0 ? -1.3 : 0) + (c_mN(x, y * 0.2) - 0.5), x, y)); if (k % 3 !== 1) { R.rect(dx - 5, base - da + 3, dx + 5, base - da + 3, K); R.pset(dx + 3, base - (da >> 1), hex('#e8b84a')); } else { R.rect(dx - 4, base - 4, dx - 1, base, hex('#94744c')); R.rect(dx - 4, base - 4, dx - 1, base - 4, hex('#c8a878')); }
}

// UN BARCO DE CARGA fondeado, de costado (sin cabeza de dragón): casco panzudo de tracas, castillete, palo con la vela recogida y obenques;
// x: el centro; y: la flotación; e: escala; el gallardete se mueve
function c_mCarguero(R, x, y, e, t, o = {}) {
  const S = c_mCapa(R, 'c_m-carg' + e + (o.k ?? 0), () => {
    const X = 160, Y = 150, K = hex('#1c1420'), bo = (u) => -13 - 12 * Math.pow(Math.abs(u), 2.6), qu = (u) => -Math.pow(Math.abs(u), 6) * 12; for (let i = Math.round(-46 * e); i <= 46 * e; i++) { const u = i / (46 * e), a = Math.round(Y + bo(u) * e), b = Math.round(Y + qu(u) * e); for (let q = a; q <= b; q++) { const v = (q - a) / Math.max(1, (13 + 12 * Math.pow(Math.abs(u), 2.6)) * e), l = v * 5, n = Math.floor(l), r = l - n; let f = 3.1 - n * 0.4 + (c_mN((X + i) * 0.1 + n * 7, q * 0.9) - 0.5) * 1.4 - u * 0.7; if (r < 0.22) f = 0.4; else if (r < 0.42) f += 0.7; if (q - a < 2) f = 4.7; R.pset(X + i, q, c_mT(C_MCASCO, f, X + i, q, 0.4)); if (r > 0.5 && r < 0.72 && i % 7 === 0) R.pset(X + i, q, hex('#e0c898')); } R.pset(X + i, a - 1, K); }
    c_mBulto(R, [...c_mTubo([[X - 44 * e, Y - 4 * e, 1.8 * e], [X - 48 * e, Y - 22 * e, 1.7 * e], [X - 48 * e, Y - 32 * e, 1.3 * e]], C_MCASCO), ...c_mTubo([[X + 44 * e, Y - 4 * e, 1.8 * e], [X + 49 * e, Y - 24 * e, 1.7 * e], [X + 50 * e, Y - 35 * e, 1.3 * e]], C_MCASCO)], { am: 0.3 });
    // la carga, el palo, la verga con la vela aferrada y los obenques
    for (const [a, w, c] of [[-24, 9, '#c8a878'], [-13, 7, '#a07c4c'], [14, 8, '#8a9aa0'], [24, 7, '#c8a878']]) { R.rect(Math.round(X + a * e), Math.round(Y - 19 * e), Math.round(X + (a + w) * e), Math.round(Y - 13 * e), K); R.rect(Math.round(X + a * e) + 1, Math.round(Y - 18 * e), Math.round(X + (a + w) * e) - 1, Math.round(Y - 14 * e), hex(c)); R.linea(Math.round(X + (a + w / 2) * e), Math.round(Y - 18 * e), Math.round(X + (a + w / 2) * e), Math.round(Y - 14 * e), hex('#5c4028')); }
    const mt = Y - (o.palo ?? 66) * e, ve = Y - ((o.palo ?? 66) - 8) * e; for (const a of [-30, -20, 20, 30]) { R.linea(X, Math.round(mt + 4), Math.round(X + a * e), Math.round(Y - 14 * e), hex('#4a3c34')); } for (let q = 1; q < 7; q++) { const v = q / 7.5, yy = Math.round(lerp(Y - 14 * e, mt + 4, v)); R.linea(Math.round(X + 20 * e * (1 - v)), yy, Math.round(X + 30 * e * (1 - v)), yy, hex('#6e5a48')); R.linea(Math.round(X - 30 * e * (1 - v)), yy, Math.round(X - 20 * e * (1 - v)), yy, hex('#6e5a48')); }
    R.rect(X - 2, Math.round(mt), X + 1, Math.round(Y - 12 * e), K); R.rect(X - 1, Math.round(mt), X - 1, Math.round(Y - 13 * e), hex('#b88a54')); R.rect(X, Math.round(mt), X, Math.round(Y - 13 * e), hex('#7a5236'));
    for (let i = Math.round(-27 * e); i <= 27 * e; i++) { const a = 2.6 * e + Math.abs(Math.sin(i * 0.36 / e)) * 2 * e, yy = ve + Math.abs(i) * 0.06; for (let q = -2; q <= a; q++) { const c = q === -2 || q >= a - 1 ? K : q < 0 ? hex('#8a6440') : c_mT(c_mR('#9a8c70', '#c4b490', '#e4d8b8', '#f8f0d8'), 2.4 - q / a * 1.5 + (Math.abs(i % Math.round(7 * e)) < 1 ? -1.6 : 0), X + i, Math.round(yy + q)); R.pset(X + i, Math.round(yy + q), c); } }
  }), me = Math.round(Math.sin(t * 1.1 + x) * 0.8); c_mPon(R, S, x - 160, y - 150 + me, t, { refleja: null });
  // el reflejo en el agua y la espuma; el gallardete
  const mt = y - (o.palo ?? 66) * e + me; for (let q = 0; q < 11; q++) { const de = Math.round(Math.sin(q * 0.9 + t * 2.6)); R.linea(Math.round(x - 1 + de), Math.round(mt + (q > 5 ? 0 : 0)), Math.round(x - 1 + de), Math.round(mt), hex('#1c1420')); const yy = Math.round(mt - 1 + Math.sin(q * 0.6 - t * 6) * (q * 0.12)); R.pset(Math.round(x + 1 + q), yy, C_MCASA.roja[3]); if (q < 9) R.pset(Math.round(x + 1 + q), yy + 1, q % 4 < 2 ? C_MCASA.clara[4] : C_MCASA.roja[2]); }
  c_mEspuma(R, x - 44 * e, x + 44 * e, y + 1, t, 4); return me;
}

function c_mBarril(R, x, y, s = 1, o = {}) {
  const g = c_mR('#2c1a18', '#5a3a26', '#8a5e3a', '#b48450', '#dcb078'), w = 7 * s, A = 16 * s, K = hex('#1c1420'); c_mSombra(R, x + 1, y, w + 4, 2.6 * s, 0.5); for (let j = 0; j <= A; j++) { const v = j / A, q = Math.round(w * (0.84 + 0.16 * Math.sin(v * Math.PI))), ar = (v > 0.14 && v < 0.24) || (v > 0.74 && v < 0.84); for (let i = -q; i <= q; i++) R.pset(Math.round(x + i), Math.round(y - j), Math.abs(i) === q || j === 0 ? K : ar ? c_mT(c_mR('#2c2c34', '#4c4e5a', '#7a7c84', '#b0b2b8'), 2.3 - i / q * 1.5, x + i | 0, y - j | 0) : c_mT(g, 2.6 - i / q * 1.4 - (((i + 40) % Math.round(3 * s)) === 0 ? 0.9 : 0) + (c_mN(i, j * 0.2 + x) - 0.5), x + i | 0, y - j | 0)); }
  for (let j = -2 * s; j <= 1.6 * s; j++) for (let i = -w * 0.84; i <= w * 0.84; i++) if (Math.hypot(i / (w * 0.84), j / (2 * s)) <= 1) R.pset(Math.round(x + i), Math.round(y - A + j), o.pez && Math.abs(j) < 1.4 * s ? hex(['#b8c4cc', '#8494a4', '#dce4e4'][(Math.abs(i | 0) * 3 + (j | 0) + 9) % 3]) : g[3]); for (let a = 0; a < 6.28; a += 0.1) R.pset(Math.round(x + Math.cos(a) * w * 0.84), Math.round(y - A + Math.sin(a) * 2 * s), Math.sin(a) > 0 ? g[4] : K);
}

// el cielo, el monte y el agua del puerto (los dos encuadres)
function c_mBergen(R, t, k) {
  R.copiar(c_mFijo(R, 'c_m-bergen' + k, () => {
    const hz = k ? 84 : 96; c_mCielo(R, c_mR('#4e94c8', '#74b0d6', '#9ccae0', '#c4dee0', '#ecead0'), hz, {});
    for (const [b, g, s, a, fr] of [[hz, c_mR('#6c94a4', '#80a8b0', '#9cbcba', '#c0d2c6'), 3, 46, 0.012], [hz + 1, c_mR('#2e5048', '#406852', '#5c845c', '#86a46c', '#b4bc84'), 9, 38, 0.017]]) for (let x = 0; x < 320; x++) { const X = x + (k ? 210 : 0), al = a * (0.35 + 0.95 * c_mN2(X * fr + s, s)) * (k ? 0.72 : 1), top = Math.round(b - al); for (let y = top; y <= b; y++) { const d = y - top, bo = c_mN(X * 0.33 + (y >> 2) * 3, y * 0.4), ro = c_mN(X * 0.07 + s, y * 0.1); R.pset(x, y, ro > 0.72 && g.length > 4 ? c_mT(c_mR('#5a6068', '#7c8288', '#a0a4a4'), 1 + (bo - 0.5) * 3, x, y) : c_mT(g, 1.8 + (bo - 0.5) * 2.6 - d * 0.012 + (d < 2 ? 0.8 : 0), x, y, 0.45)); } }
  }));
  c_mNubes(R, t, k ? [[60, 40, 90, 14, 2.6], [220, 30, 100, 13, 2]] : [[230, 40, 84, 14, 2.6], [40, 28, 90, 12, 2], [360, 30, 60, 10, 3]], c_mR('#8cb0c8', '#c8d8dc', '#f4f0e0', '#ffffff'), 'b' + k); c_mNubes(R, t, [[130, 50, 60, 6, 1], [300, 54, 50, 5, 0.8]], c_mR('#a8c4d0', '#d4e0dc', '#f8f2dc', '#ffffff'), 'bb' + k);
}

const C_MAGUAP = c_mR('#183a4e', '#24506a', '#346c84', '#5290a0', '#8cbcc0', '#e4f4f0');

function c_mPuerto(R, t, o) {
  c_mBergen(R, t, 0);
  // las casitas de la otra orilla y el agua
  c_mPon(R, c_mCapa(R, 'c_m-orilla2', () => { for (let i = 0; i < 9; i++) { const x = 206 + i * 13, a = 6 + (i % 3) * 2, c = ['roja', 'ocre', 'clara', 'brea'][i % 4]; R.rect(x, 96 - a, x + 9, 97, C_MCASA[c][2]); R.rect(x, 96 - a, x + 2, 97, C_MCASA[c][3]); R.poligono([[x - 1, 96 - a], [x + 4.5, 90 - a], [x + 10, 96 - a]], hex('#5a3a3c')); R.rect(x + 4, 93, x + 5, 97, hex('#241a22')); } }), 0, 0);
  c_mMar(R, t, 97, 138, C_MAGUAP, { va: t * 5, ses: 0.2 });
  // los barcos: uno que entra a vela, lejos, y dos fondeados
  { const x = 330 - (t * 3 + 30) % 150, y = 103; R.recorte([200, 0, 319, 179]); for (let i = -9; i <= 9; i++) { R.rect(Math.round(x + i), y - 2 - (Math.abs(i) > 6 ? 2 : 0), Math.round(x + i), y, hex('#5a3a28')); } R.rect(Math.round(x), y - 17, Math.round(x), y - 2, hex('#3a2820')); for (let j = 0; j < 10; j++) for (let i = -6; i <= 6; i++) R.pset(Math.round(x + i + Math.sin(j / 9 * 3.1) * 2), y - 16 + j, ((i + 9) >> 1) % 3 === 0 ? C_MCASA.roja[3] : C_MCASA.clara[3 + (i < 0 ? 1 : 0)]); R.recorte(null); c_mEspuma(R, x - 9, x + 11, y + 1, t, 1); }
  c_mCarguero(R, 268, 124, 0.95, t, { palo: 62 });
  for (const [a, c, d] of [[246, '#4a6a7c', 1], [282, '#8a4a34', -1]]) { R.recorte([0, 0, 319, 111]); c_mGente(R, a, 114, t, { c, dir: d, trabaja: true }); R.recorte(null); }
  // la fila de casas, una por color, con sus humos
  c_mPon(R, c_mCapa(R, 'c_m-fila', () => { [[-12, 38, 50, 'ocre'], [26, 36, 54, 'roja'], [62, 34, 48, 'clara'], [96, 38, 56, 'brea'], [134, 34, 50, 'roja'], [168, 36, 52, 'ocre']].forEach(([x, w, a, c], i) => { for (let y = 86; y < 128; y++) R.rect(x, y, x + w - 1, y, hex('#2a2028')); c_mCasa(R, x, w, 128, a, c, i); }); for (let y = 84; y <= 128; y++) { R.pset(204, y, hex('#1c1420')); R.pset(205, y, hex('#1c1420')); } }), 0, 0);
  for (const [x, y] of [[36, 34], [104, 30], [176, 40]]) for (let i = 0; i < 16; i++) { const v = (t * 0.22 + i / 16) % 1, X = Math.round(x + v * 22 + Math.sin(v * 7 + t + x) * 3), Y = Math.round(y + 6 - v * 26), r = 1 + v * 3; for (let j = -r; j <= r; j++) for (let q = -r; q <= r; q++) if (q * q + j * j <= r * r && Y + j > 14) R.pset(X + q | 0, Y + j | 0, u_mezcla(R.pget(X + q | 0, Y + j | 0), hex('#f4f0e4'), 0.3 * (1 - v))); }
  // el muelle de tablas, con el borde al agua a la derecha
  c_mPon(R, c_mCapa(R, 'c_m-muelle', () => { c_mSuelo(R, 129, 179, C_MMUELLE, { yv: 60, cx: 120, an: 0.17, sombra: (x, y) => (y < 133 && x < 206 ? -1 : 0) + 0.2 }); for (let y = 129; y < 180; y++) for (let x = 0; x < 320; x++) { const li = 206 + (y - 129) * 5; if (y < 138 && x > li) R.pset(x, y, 0); } R.rect(0, 128, 206, 129, hex('#1c1420')); for (let x = 206; x < 320; x++) { const y = Math.min(138, Math.round(129 + (x - 206) / 5)); R.rect(x, y - 1, x, y, hex('#1c1420')); R.rect(x, y + 1, x, y + 2, C_MMUELLE[4]); R.pset(x, y + 3, C_MMUELLE[0]); }
    // charcos, cuerda, una red y el bacalao que se seca en su percha
    for (const [x, y, a, b] of [[92, 170, 22, 3], [232, 152, 16, 2.2]]) for (let j = -b; j <= b; j++) for (let i = -a; i <= a; i++) if (Math.hypot(i / a, j / b) + (c_mN(i * 0.2, j) - 0.5) * 0.4 < 1) R.pset(Math.round(x + i), Math.round(y + j), hex(j < -b * 0.4 ? '#4a6070' : (i + 60) % 9 < 5 ? '#8cb4c0' : '#6c94a4'));
    for (let r = 10; r > 2; r -= 2) for (let a = 0; a < 6.28; a += 0.06) R.pset(Math.round(276 + Math.cos(a) * r), Math.round(168 + Math.sin(a) * r * 0.4), Math.sin(a * 9 + r) > 0 ? hex('#d0b47c') : hex('#8a6c40')); }), 0, 0);
  // los postes del muelle en el agua y el amarre del barco
  for (const [x, y] of [[222, 130], [306, 140]]) { R.rect(x - 3, y - 11, x + 3, y + 3, hex('#1c1420')); R.rect(x - 2, y - 10, x + 2, y + 2, C_MMUELLE[2]); R.rect(x - 2, y - 10, x - 1, y + 2, C_MMUELLE[4]); R.rect(x - 2, y - 7, x + 2, y - 6, hex('#d0b47c')); } R.linea(224, 123, 236, 116, hex('#d0b47c')); R.linea(304, 133, 300, 112, hex('#d0b47c'));
  c_mAve(R, 222, 119, t, { posada: true, dir: 1 }); c_mAve(R, 306, 129, t, { posada: true, dir: -1 });
  // la grúa de madera que carga un fardo, la percha del bacalao, los montones
  { const x = 214, y = 146, K = hex('#1c1420'), su = 0.5 + 0.5 * Math.sin(t * 0.7), gx = x + 34, gy = 74, by = Math.round(lerp(92, 116, su)), vi = Math.round(Math.sin(t * 1.4) * 1.5); c_mSombra(R, x, y, 13, 3, 0.5); for (const [a, b, c, d, w] of [[x, y, x, 68, 3], [x - 9, y, x, 118, 2], [x + 9, y, x, 118, 2], [x, 100, x + 22, 82, 2], [x - 7, 76, gx, gy, 2]]) { for (let q = -w; q <= w; q++) R.linea(a + q, b, c + q, d, Math.abs(q) === w ? K : q < 0 ? C_MMUELLE[4] : C_MMUELLE[2]); R.linea(a, b - 2, c, d - 2, K); } R.disco(gx, gy + 1, 3, K); R.disco(gx, gy + 1, 1.8, hex('#a8aab0')); R.linea(gx, gy + 3, gx + vi, by, hex('#d0b47c')); const X = gx + vi; R.poligono([[X - 1, by], [X + 1, by], [X + 8, by + 6], [X - 8, by + 6]], hex('#d0b47c')); R.rect(X - 9, by + 5, X + 9, by + 14, K); c_mTablas(R, X - 8, by + 6, X + 8, by + 13, c_mR('#5a4228', '#8a6a40', '#b8945c', '#dcbc84', '#f4dcac'), { an: 4, junta: false, f: 2.6 }); R.rect(X - 1, by + 6, X, by + 13, hex('#6e4a2c')); R.disco(x, 108, 6, K); R.disco(x, 108, 5, C_MMUELLE[3]); for (let q = 0; q < 6; q++) { const a = q * 1.047 + su * 5; R.linea(x, 108, Math.round(x + Math.cos(a) * 5), Math.round(108 + Math.sin(a) * 5), C_MMUELLE[1]); } R.disco(x, 108, 1.4, hex('#c8ccd0')); }
  c_mGente(R, 200, 148, t, { c: '#466e3a', dir: 1, trabaja: true });
  { const x0 = 12, x1 = 62, y = 144, K = hex('#1c1420'); for (const x of [x0, x1]) { R.linea(x - 4, y, x, 118, K); R.linea(x + 4, y, x, 118, K); R.linea(x - 3, y, x + 1, 118, C_MMUELLE[4]); } R.rect(x0 - 3, 119, x1 + 3, 121, K); R.rect(x0 - 3, 120, x1 + 3, 120, C_MMUELLE[4]); for (let i = 0; i < 10; i++) { const x = x0 + 3 + i * 5, d = Math.round(Math.sin(t * 1.7 + i * 0.5) * 0.9); for (let j = 0; j < 13; j++) { const w = j < 2 ? 1 : j < 9 ? 2 : j < 11 ? 1 : 2, X = x + Math.round(d * j / 12); R.rect(X - w, 121 + j, X + w, 121 + j, K); R.rect(X - w + 1, 121 + j, X + w - 1 + (w > 1 ? 0 : 0), 121 + j, hex(j % 4 === 1 ? '#a89064' : i % 2 ? '#dcc898' : '#ccb480')); } } }
  // la gente que va y viene, y las gaviotas
  for (const [i, c, v, y, car] of [[0, '#8a4a34', 9, 137, 1], [1, '#4a6a7c', -7, 134, 0], [2, '#7a6a3a', 6, 140, 0], [3, '#6a4a6a', -10, 142, 1], [4, '#a8743c', 8, 135, 0]]) { const X = ((i * 47 + t * v) % 216 + 216) % 216 - 8; if (X < 198) c_mGente(R, X, y, t, { c, dir: v > 0 ? 1 : -1, anda: true, carga: car, p: ['#5a3a24', '#c89c50', '#3a2a24'][i % 3] }); }
  for (let i = 0; i < 6; i++) { const a = t * (0.5 + i * 0.06) + i; c_mAve(R, 236 + Math.cos(a) * (28 + i * 9), 66 + Math.sin(a * 1.4 + i) * 15, t, { k: i * 1.8, dir: Math.sin(a) > 0 ? -1 : 1 }); }
  c_mBarril(R, 86, 147, 0.9, { pez: true }); c_mBarril(R, 100, 149, 0.9); 
  return { encuadre: 'puerto', camara: 'general', suelo: 158, libre: [30, 280], horizonte: 97, grua: [214, 146], gancho: [248, 116], barco: [268, 124], casas: 128 };
}

// delante, en el puerto: el noray con su cuerda, un barril y un cajón en las esquinas de abajo
function c_mPuertoDelante(R, t) {
  c_mPon(R, c_mCapa(R, 'c_m-puertod', () => { const K = hex('#1c1420'); c_mBarril(R, 9, 179, 1.35); c_mBarril(R, 28, 183, 1.2, { pez: true }); R.rect(288, 158, 319, 180, K); c_mTablas(R, 289, 159, 319, 179, c_mR('#4a3424', '#74543a', '#a07a50', '#c8a070', '#e8c898'), { an: 7, f: 2.6, k: 4 }); R.linea(289, 179, 319, 160, hex('#5a4030')); R.linea(289, 178, 319, 159, hex('#e0bc88')); }), 0, 0);
  c_mAve(R, 302, 158, t, { posada: true, dir: -1 });
}

// ·· C4b · la mesa del comerciante ··
function c_mComercio(R, t, o) {
  c_mBergen(R, t, 1);
  c_mPon(R, c_mCapa(R, 'c_m-fila2', () => { [[-6, 26, 30, 'roja'], [20, 24, 27, 'clara'], [44, 26, 31, 'ocre'], [70, 22, 26, 'brea'], [92, 26, 30, 'roja'], [118, 24, 27, 'ocre']].forEach(([x, w, a, c], i) => c_mCasa(R, x, w, 86, a, c, i + 2)); R.rect(0, 86, 150, 89, C_MMUELLE[1]); for (let x = 2; x < 150; x += 9) R.rect(x, 86, x + 1, 92, C_MMUELLE[0]); }), 0, 0);
  c_mMar(R, t, 87, 120, C_MAGUAP, { va: t * 5, ses: 0.3 }); for (let i = 0; i < 3; i++) c_mGente(R, ((i * 53 + t * (5 + i)) % 150), 86, t, { anda: true, c: ['#4a6a7c', '#8a4a34', '#7a6a3a'][i] });
  // el barco grande que ha traído la carga, amarrado detrás
  c_mCarguero(R, 281, 119, 1.5, t, { palo: 48, k: 2 }); R.recorte([0, 0, 319, 99]); c_mGente(R, 251, 102, t, { c: '#466e3a', trabaja: true, dir: 1 }); c_mGente(R, 306 - Math.abs(((t * 0.12) % 1) * 2 - 1) * 24, 102, t, { c: '#a8743c', anda: true, carga: true, dir: (t * 0.12) % 1 < 0.5 ? 1 : -1 }); R.recorte(null);
  c_mPon(R, c_mCapa(R, 'c_m-muellec', () => { c_mSuelo(R, 121, 179, C_MMUELLE, { atraviesa: true, yv: 74, sombra: (x, y) => (y < 124 ? 1 : 0) + 0.1 }); R.rect(0, 120, 319, 120, hex('#1c1420')); R.rect(0, 124, 319, 124, C_MMUELLE[0]);
    for (const x of [24, 150, 296]) { R.rect(x - 4, 108, x + 4, 126, hex('#1c1420')); R.rect(x - 3, 109, x + 3, 125, C_MMUELLE[2]); R.rect(x - 3, 109, x - 1, 125, C_MMUELLE[4]); R.rect(x - 3, 113, x + 3, 115, hex('#d0b47c')); } c_mBarril(R, 22, 152, 1.2); c_mBarril(R, 40, 148, 1.1, { pez: true });
    // sacos y fardos a la derecha
    const sg = c_mR('#5a4630', '#8a7048', '#b89a6a', '#dcc496', '#f4e4bc'); c_mSombra(R, 292, 152, 26, 4, 0.5); c_mBulto(R, [[282, 144, 11, 8, 0, sg], [303, 145, 11, 8, 0, sg, -0.2], [293, 133, 11, 8, 4, sg, 0.2]], { rug: 1.2 }); for (const [x, y] of [[282, 137], [303, 138], [293, 126]]) { R.rect(x - 2, y - 2, x + 2, y, sg[1]); R.rect(x - 1, y - 3, x + 1, y - 2, sg[4]); } }), 0, 0);
  c_mAve(R, 150, 108, t, { posada: true, dir: 1 }); for (let i = 0; i < 4; i++) { const a = t * (0.5 + i * 0.06) + i * 1.4; c_mAve(R, 150 + Math.cos(a) * (50 + i * 14), 44 + Math.sin(a * 1.4 + i) * 12, t, { k: i * 1.8, dir: Math.sin(a) > 0 ? -1 : 1 }); }
  const B = c_mBalanza(t, o);
  return { encuadre: 'puerto', camara: 'cerca', suelo: 160, libre: [54, 262], mesa: { x: [58, 262], fondo: 138, borde: 148, pies: 170 }, comerciante: [72, 142], cliente: [241, 142], monton: [92, 138], platoMorsa: B.izq, platoElefante: B.der, elefante: B.ele, horizonte: 87 };
}

// la balanza: cuánto cae cada plato según o.elefante (0: pesan los colmillos de morsa; 0–0,45: el de elefante baja colgado de su eslinga; a 0,45 toca el
// plato; 0,45–0,75: el plato cae y rebota; después la eslinga se suelta y sube)
function c_mBalanza(t, o) {
  const u = o.elefante ?? 0, cae = c_mK((u - 0.45) / 0.3, 0, 1), re = cae > 0 && cae < 1 ? Math.sin(cae * 15) * 0.16 * (1 - cae) : 0, a = lerp(-0.13, 0.27, c_mS(0, 1, cae)) + re + Math.sin(t * 1.7) * 0.012, L = 46, cx = 160, cy = 80, izq = [cx - Math.cos(a) * L, cy - Math.sin(a) * L], der = [cx + Math.cos(a) * L, cy + Math.sin(a) * L], hi = 34;
  const pd = [Math.round(der[0]), Math.round(der[1] + hi)]; return { a, cx, cy, bi: izq, bd: der, izq: [Math.round(izq[0]), Math.round(izq[1] + hi)], der: pd, ele: [pd[0], Math.round(u < 0.45 ? lerp(-16, cy + Math.sin(-0.13) * L + hi - 6, c_mS(0, 0.45, u)) : pd[1] - 6)], u, sube: c_mS(0.8, 1, u) };
}

function c_mComercioDelante(R, t, o) {
  const K = hex('#1c1420'), S = c_mCapa(R, 'c_m-mesac', () => {
    for (const [x, a] of [[66, 172], [246, 172], [84, 164], [230, 164]]) { R.rect(x - 1, 148, x + 8, a, K); c_mTablas(R, x, 148, x + 7, a - 1, C_MROBLE, { v: true, an: 8, junta: false, f: a > 170 ? 2.8 : 1.6, k: x }); }
    for (let y = 138; y <= 148; y++) { const e = (y - 138) * 0.7, a = Math.round(65 - e), b = Math.round(255 + e); for (let x = a; x <= b; x++) R.pset(x, y, c_mT(C_MROBLE, 3.3 + (c_mN(x * 0.045 + (y >> 1) * 9, y * 1.2) - 0.5) * 1.7 + (y === 141 || y === 145 ? -0.9 : 0), x, y, 0.4)); R.pset(a - 1, y, K); R.pset(b + 1, y, K); } R.rect(64, 137, 256, 137, K);
    // el paño rojo con cenefa que cae por delante
    R.rect(56, 149, 264, 156, K); c_mTablas(R, 57, 149, 263, 155, C_MROBLE, { an: 7, f: 2.6, k: 2, junta: false }); for (let x = 124; x <= 196; x++) { const on = Math.round(Math.sin(x * 0.45) * 1.4); for (let y = 139; y <= 163 + on; y++) R.pset(x, y, y > 162 + on || x === 124 || x === 196 ? K : c_mT(C_MCASA.roja, (y < 149 ? 3.4 : 2.4 + Math.sin(x * 0.45) * 0.9) + (y === 149 ? -1.6 : 0) + (c_mN(x * 0.8, y * 0.8) - 0.5) * 0.7, x, y, 0.4)); if (164 + on > 160) { R.pset(x, 159 + on, hex('#e8b84a')); if (x % 4 < 2) R.pset(x, 157 + on, hex('#e8b84a')); } }
    // el montón de morsa apartado, monedas, pesas y la tablilla de cuentas con muescas
    for (const [x, y, a, l, cu] of [[76, 145, -0.1, 24, -0.4], [104, 146, Math.PI + 0.1, 24, 0.5], [80, 141, -0.4, 24, 0.7], [106, 141, Math.PI + 0.35, 24, -0.6], [86, 137, -0.2, 22, 0.5]]) c_mColmillo(R, x, y, a, l, cu, 2.7);
    for (const [x, n] of [[222, 4], [229, 2], [236, 5]]) for (let i = 0; i < n; i++) { R.rect(x - 3, 145 - i * 2, x + 3, 146 - i * 2, K); R.rect(x - 2, 145 - i * 2, x + 2, 145 - i * 2, hex(i % 2 ? '#e8b84a' : '#ffe08a')); } for (const [x, s] of [[206, 3], [213, 2]]) { R.rect(x - s, 146 - s * 2, x + s, 146, K); R.rect(x - s + 1, 147 - s * 2, x + s - 1, 145, hex('#8c909c')); R.pset(x - s + 1, 147 - s * 2, hex('#dce0e8')); R.pset(x, 145 - s * 2, K); }
    // el pie de la balanza, de bronce, con su base torneada
    const br = c_mR('#4a3010', '#7c5418', '#b4842c', '#dcb048', '#f8dc84'); c_mBulto(R, [[160, 145, 14, 3.4, 0, br], [160, 141, 7, 4, 2, br], [160, 132, 4, 4.4, 2, br], ...c_mTubo([[160, 140, 2.4], [160, 84, 1.9]], br), [160, 112, 3.6, 3, 3, br], [160, 74, 3, 3.4, 0, br]], { am: 0.35 });
  }); c_mSombra(R, 160, 172, 114, 6, 0.6); c_mPon(R, S, 0, 0);
  const B = c_mBalanza(t, o), br = c_mR('#4a3010', '#7c5418', '#b4842c', '#dcb048', '#f8dc84');
  // la eslinga con el colmillo de elefante que baja (la cuerda viene de la grúa, por arriba)
  const plato = ([bx, by], [px, py]) => { for (const s of [-15, 15]) { R.linea(Math.round(bx), Math.round(by), px + s, py, K); for (let i = 0; i < 12; i++) if (i % 2) R.pset(Math.round(lerp(bx, px + s, i / 12)), Math.round(lerp(by, py, i / 12)), hex('#e8c878')); } }, fondo = ([px, py]) => { for (let i = -18; i <= 18; i++) { const a = Math.round(Math.sqrt(1 - (i / 18.5) ** 2) * 6); for (let j = 0; j <= a; j++) R.pset(px + i, py + j, j === a ? K : c_mT(br, 3.6 - j * 0.5 - i * 0.06, px + i, py + j, 0.4)); } R.rect(px - 19, py - 1, px + 19, py - 1, K); R.rect(px - 18, py, px + 18, py, br[4]); };
  plato(B.bi, B.izq); plato(B.bd, B.der); const [ix, iy] = B.izq; for (const [dx, dy, a, l, cu] of [[-13, -2, -0.1, 22, -0.5], [13, -3, Math.PI + 0.2, 22, 0.6], [-9, -6, -0.35, 20, 0.7]]) c_mColmillo(R, ix + dx, iy + dy, a, l, cu, 2.5); fondo(B.izq);
  if (B.u > 0.001) { const [ex, ey] = B.ele, su = B.sube, W = 34, gy = ey - 26 - su * 110, bal = B.u < 0.45 ? Math.sin(t * 2) * 1.2 : 0, X = ex + bal; if (gy > -30) { R.linea(Math.round(X), -2, Math.round(X), Math.round(gy), K); R.linea(Math.round(X) + 1, -2, Math.round(X) + 1, Math.round(gy), hex('#d0b47c')); R.disco(X + 0.5, gy + 1, 2.6, K); R.disco(X + 0.5, gy + 1, 1.4, hex('#a8aab0')); if (su < 0.05) for (const s of [-1, 1]) { R.linea(Math.round(X), Math.round(gy + 2), Math.round(X + s * 19), Math.round(ey + 1), K); R.linea(Math.round(X) + 1, Math.round(gy + 2), Math.round(X + s * 19) + 1, Math.round(ey + 1), hex('#d0b47c')); } }
    c_mColmillo(R, X - W, ey - 9, 0.78, 78, -1.45, 6.6, { g: c_mR('#5c4630', '#8e7450', '#c0a274', '#e2cea0', '#f6ecd0', '#ffffff') }); if (su < 0.05) for (const s of [-1, 1]) for (let q = -7; q <= 7; q++) { R.pset(Math.round(X + s * 19), Math.round(ey + 2 + q), q % 2 ? hex('#a8703c') : hex('#6e4a2c')); R.pset(Math.round(X + s * 19) + 1, Math.round(ey + 2 + q), hex('#d0a468')); } }
  fondo(B.der);
  // el astil con sus cabezas y el fiel
  const n = 60; for (let i = 0; i <= n; i++) { const v = i / n, x = lerp(B.bi[0], B.bd[0], v), y = lerp(B.bi[1], B.bd[1], v), w = 1 + 1.6 * (1 - Math.abs(v - 0.5) * 2); for (let q = -w - 1; q <= w + 1; q++) R.pset(Math.round(x), Math.round(y + q), Math.abs(q) > w ? K : c_mT(br, 3 - q, Math.round(x), Math.round(y + q), 0.3)); } for (const p of [B.bi, B.bd]) { R.disco(p[0], p[1], 2.6, K); R.disco(p[0], p[1], 1.5, br[4]); } R.disco(160, 80, 3.4, K); R.disco(160, 80, 2.3, br[4]); R.linea(160, 78, Math.round(160 + Math.sin(B.a) * 13), Math.round(80 - Math.cos(B.a) * 13), hex('#fff0b0'));
  { const v = (t * 0.6) % 1; if (v < 0.25) { const X = [229, 222, 236][Math.floor(t * 0.6) % 3], Y = 145 - [2, 4, 5][Math.floor(t * 0.6) % 3] * 2; for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) R.pset(X + a, Y + b, hex('#ffffff')); } }
}

// D · auxiliares ————————————————————————————————————————————————————————————————————————————————————————————
const D_B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const d_b4 = (x, y) => D_B4[((y & 3) << 2) | (x & 3)];

const d_c01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

const d_r = (...cs) => cs.map((c) => hex(c));

// lo que se calcula una vez por página (búferes, máscaras, listas)
const D_MEM = new Map();

const d_memo = (k, f) => { if (!D_MEM.has(k)) D_MEM.set(k, f()); return D_MEM.get(k); };

const d_buf = (R, k, f) => d_memo(k, () => { const b = R.nuevo(), prev = R.usar(b); f(b); R.usar(prev); return b; });

// ruido suave (0–1) y su versión de dos octavas
const d_n = (x, y, k = 0) => { const X = Math.floor(x), Y = Math.floor(y), u = x - X, v = y - Y, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return lerp(lerp(h(X, Y, k), h(X + 1, Y, k), a), lerp(h(X, Y + 1, k), h(X + 1, Y + 1, k), a), b); };

const d_n2 = (x, y, k = 0) => d_n(x, y, k) * 0.66 + d_n(x * 2.3 + 7, y * 2.3 + 3, k + 1) * 0.34;

// el color de una rampa para v 0–1, tramado
const d_ton = (cols, v, x, y, tr = 0.8) => { const n = cols.length - 1, i = Math.round(v * n + (d_b4(x, y) - 0.5) * tr); return cols[i < 0 ? 0 : i > n ? n : i]; };

// pega un búfer con huecos (0 = transparente) sobre lo que hay
const d_pega = (R, F) => { const B = R.buf; for (let i = 0; i < 57600; i++) if (F[i]) B[i] = F[i]; };

// muro de piedra seca: devuelve el tono 0–1 de (x, y), o −1 en la junta; w × a es el tamaño medio de la piedra
function d_piedra(x, y, w, a, k = 0) {
  const fy = y / a, Y = Math.floor(fy); let d1 = 9, d2 = 9, ox = 0, oy = 0, id = 0;
  for (let j = Y - 1; j <= Y + 1; j++) { const des = h(j, 3, k), fx = x / w + des, X = Math.floor(fx);
    for (let i = X - 1; i <= X + 1; i++) { const cx = i + 0.5 + (h(i, j, k) - 0.5) * 0.5, cy = j + 0.5 + (h(i, j, k + 1) - 0.5) * 0.34, dx = fx - cx, dy = fy - cy, d = Math.pow(Math.abs(dx), 2.4) + Math.pow(Math.abs(dy), 2.4);
      if (d < d1) { d2 = d1; d1 = d; ox = dx; oy = dy; id = h(i, j, k + 2); } else if (d < d2) d2 = d; } }
  const borde = Math.pow(d2, 0.42) - Math.pow(d1, 0.42);
  if (borde < 1.6 / Math.min(w, a) * 0.62) return -1;
  return d_c01(0.5 + (id - 0.5) * 0.42 - oy * 0.62 - ox * 0.24 + (h(x, y, k) - 0.5) * 0.14 + (borde < 0.2 && oy > 0 ? -0.12 : 0));
}

// turba en espiga (bloques inclinados, a un lado y al otro por hiladas): tono 0–1, o −1 en la junta
function d_turba(x, y, k = 0, a = 9) {
  const f = Math.floor(y / a), yy = y - f * a, s = f & 1 ? 1 : -1, u = x + s * yy + h(f, 1, k) * 9 + 900, b = Math.floor(u / 5), r = u - b * 5;
  if (yy < 1) return h(x, y, k) < 0.7 ? -1 : 0.1; if (r < 1) return h(b, y, k) < 0.75 ? -1 : 0.15;
  return d_c01(0.3 + h(b, f, k) * 0.42 + (yy < 3 ? 0.18 : 0) - (yy > a - 3 ? 0.14 : 0) + (h(x, y, k + 2) - 0.5) * 0.3);
}

// tablas: el tono de una viga o tabla con su veta (v: a lo ancho 0–1; l: a lo largo en px)
const d_veta = (l, v, k = 0) => d_c01(0.74 - v * 0.5 + (d_n(l * 0.12, v * 7, k) - 0.5) * 0.55 + (h(l >> 3, Math.round(v * 6), k) < 0.12 ? -0.25 : 0));

const D_MAD = d_r('#2a1c16', '#432c1e', '#5e4029', '#7c5836', '#9c7448', '#b88e5c');

const D_PIE = d_r('#2e3038', '#43454f', '#5a5c66', '#747680', '#8e909a', '#aeb0b6');

const D_TUR = d_r('#2c2018', '#3e2d20', '#523c29', '#684e34', '#7e6242', '#947852');

const D_HEN = d_r('#6a4a22', '#8c6a2c', '#ae8a3c', '#ceaa4e', '#e6c868', '#f6e294');

const D_VER = d_r('#2c4a2c', '#3a6034', '#4c7a3c', '#649444', '#82b04e', '#a4cc62');

const D_SEC = d_r('#6a5830', '#86703a', '#a08a48', '#b89e56', '#ceb46a', '#e0ca84');

const D_NIE = d_r('#7a9cc0', '#9cbcd8', '#c2daea', '#e2eef6', '#fbfdff');

const D_MUS = [hex('#5a6a3a'), hex('#75854a')];

// una viga horizontal o un poste con veta, luz arriba (o a la izquierda) y filo oscuro
function d_viga(R, x0, y0, x1, y1, k = 0, cols = D_MAD) {
  const ver = y1 - y0 > x1 - x0;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const v = ver ? (x - x0) / Math.max(1, x1 - x0) : (y - y0) / Math.max(1, y1 - y0), l = ver ? y : x;
    R.pset(x, y, (ver ? x === x1 : y === y1) ? cols[0] : d_ton(cols, d_veta(l, v, k), x, y, 0.5)); }
}

// una barra inclinada de madera (mangos, puntales) de grosor g
function d_palo(R, x0, y0, x1, y1, g = 2, cols = D_MAD) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)), ver = Math.abs(y1 - y0) >= Math.abs(x1 - x0);
  for (let i = 0; i <= n; i++) { const x = Math.round(lerp(x0, x1, i / n)), y = Math.round(lerp(y0, y1, i / n));
    for (let j = -1; j <= g; j++) { const c = j < 0 || j === g ? cols[0] : j === 0 ? cols[4] : cols[h(i >> 2, j, 5) < 0.3 ? 2 : 3]; ver ? R.pset(x + j, y, c) : R.pset(x, y + j, c); } }
}

// un volumen redondeado con pelo: elipse con luz de arriba a la izquierda. o.mancha(u, v) → otra rampa; o.k: filo
function d_vol(R, cx, cy, rx, ry, cols, o = {}) {
  const X = Math.round(cx), Y = Math.round(cy), rx1 = rx + 1, ry1 = ry + 1;
  if (o.filo) { for (let y = -Math.ceil(ry1); y <= ry1; y++) for (let x = -Math.ceil(rx1); x <= rx1; x++) if ((x / rx1) ** 2 + (y / ry1) ** 2 <= 1.02) R.pset(X + x, Y + y, o.filo); return; }
  for (let y = -Math.ceil(ry); y <= ry; y++) for (let x = -Math.ceil(rx); x <= rx; x++) { const u = x / rx, v = y / ry, d = u * u + v * v; if (d > 1.02) continue;
    const rampa = o.mancha?.(x, y) ?? cols, luz = 0.56 - u * 0.2 - v * 0.42 - (d > 0.72 ? 0.12 : 0) + (h(x, y >> 1, o.sem ?? 0) - 0.5) * (o.pelo ?? 0.22);
    R.pset(X + x, Y + y, d_ton(rampa, luz + (o.luz ?? 0), x + 64, y + 64, 0.6)); }
}

// varios volúmenes con un solo filo por fuera
const d_vols = (R, l, filo) => { for (const [x, y, rx, ry] of l) d_vol(R, x, y, rx, ry, null, { filo }); for (const [x, y, rx, ry, c, o] of l) d_vol(R, x, y, rx, ry, c, o); };

// el cielo tramado: una rampa de arriba abajo con vetas finas de cirros
const d_cielo = (R, k, cols, hor, cirro = 0.05) => d_buf(R, 'cielo' + k, (b) => { for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const c = d_n2(x * 0.016 + y * 0.03, y * 0.16, 41); b[y * 320 + x] = d_ton(cols, Math.min(1, y / hor) + (c > 0.6 ? (c - 0.6) * cirro * 9 : 0), x, y, 1); } });

// una nube: discos apilados con la base plana; tono 0 (sombra de la base) – 3 (luz)
const d_nubeSp = (w, a, sem) => d_memo(`nube${w}_${a}_${sem}`, () => { const D = [], P = [], n = Math.max(4, Math.round(w / 9));
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, lomo = Math.sin(Math.pow(u, 0.75 + h(sem, 7) * 0.7) * Math.PI), r = a * (0.15 + 0.2 * lomo + h(i, sem, 1) * 0.13); D.push([u * w, a - r * 0.8 - lomo * a * (0.18 + 0.4 * h(i, sem, 2)), r]); D.push([u * w + (h(i, sem, 3) - 0.5) * 8, a - r * 0.5, r * 0.95]); D.push([u * w + (h(i, sem, 4) - 0.5) * 8, a - r * 0.9 - lomo * a * 0.2, r]); }
  const y0 = Math.floor(Math.min(...D.map(([, cy, r]) => cy - r))), x0 = Math.floor(Math.min(...D.map(([cx, , r]) => cx - r))), x1 = Math.ceil(Math.max(...D.map(([cx, , r]) => cx + r)));
  for (let y = y0; y < a; y++) for (let x = x0; x <= x1; x++) { let z = -1, l = 0; for (const [cx, cy, r] of D) { const dx = x - cx, dy = y - cy, q = r * r - dx * dx - dy * dy; if (q > 0 && Math.sqrt(q) > z) { z = Math.sqrt(q); l = (-dx * 0.42 - dy * 0.8 + z * 0.3) / r; } }
    if (z < 0) continue; const v = 0.55 + l * 0.55 - Math.max(0, y / a - 0.6) * 1.5 - (h(x >> 1, y >> 1, sem) < 0.06 ? 0.12 : 0); P.push([x, y, v]); }
  return P; });

// las nubes que pasan: lista [x0, y, ancho, alto, semilla, velocidad]
function d_nubes(R, t, lista, tonos) { for (const [x0, y, w, a, sem, v] of lista) { const L = 330 + w, X = Math.round((((x0 + t * v + w) % L) + L) % L - w - 4); for (const [px, py, l] of d_nubeSp(w, a, sem)) R.pset(X + px, y + py, d_ton(tonos, l, px + 8, py, 0.9)); } }

const D_NUB = d_r('#8aaccc', '#b2cce0', '#dbe9f2', '#ffffff');

// una cresta con picos (0–1): los perfiles de las sierras
const d_cresta = (x, k) => (1 - Math.abs(2 * d_n(x, 1, k) - 1)) * 0.62 + (1 - Math.abs(2 * d_n(x * 2.7 + 5, 2, k) - 1)) * 0.26 + d_n(x * 7, 3, k) * 0.12;

// una sierra: perfil(x) → y de la cumbre; roca y nieve con caras de luz y de sombra; cota: hasta dónde baja la nieve
function d_sierra(R, x0, x1, base, perfil, roca, nieve, cota, k = 0) {
  for (let x = x0; x <= x1; x++) { const yt = Math.round(perfil(x)); for (let y = yt; y <= base; y++) { const p = (y - yt) / Math.max(1, base - yt), q = x * 0.085 + (y - yt) * 0.09 * (d_n(x * 0.016, 7, k) - 0.5), l = d_n2(q + 0.35, y * 0.07, k) - d_n2(q - 0.35, y * 0.07, k), v = 0.52 - l * 1.7 - p * 0.12 + (h(x, y, k) - 0.5) * 0.12;
    const nv = p < cota + (d_n2(x * 0.13, y * 0.1, k + 3) - 0.5) * 1.1 - Math.abs(l) * 0.5; R.pset(x, y, y === yt ? (cota > 0 ? nieve[nieve.length - 1] : roca[roca.length - 1]) : d_ton(nv ? nieve : roca, v, x, y, 0.7)); } }
}

// un témpano con cara de luz, cara de sombra y el azul de la línea de agua
function d_tempano(R, x, y, w, a, t, k = 0) {
  const yy = y + Math.round(Math.sin(t * 0.9 + k) * 0.6), pico = x + w * (0.3 + h(k, 1) * 0.3);
  for (let i = 0; i <= w; i++) { const X = x + i, u = X < pico ? (X - x) / (pico - x) : 1 - (X - pico) / (x + w - pico), al = Math.max(1, Math.round(a * Math.pow(d_c01(u), 0.7) - h(i >> 1, k) * a * 0.2)); for (let j = 0; j < al; j++) { const s = X > pico + (h(j >> 1, k) - 0.3) * 4; R.pset(X, yy - j, j === al - 1 ? C.hielo4 : j < 1 ? C.hielo1 : s ? (((X + j) % 5) < 2 ? D_NIE[0] : D_NIE[1]) : (h(X, j, k) < 0.15 ? D_NIE[2] : D_NIE[3])); }
    for (let j = 1; j < al * 0.5; j++) if ((X + j) % 2) R.pset(X + Math.round(Math.sin(t * 2 + j) * 0.8), yy + j, C.fiordo3); }
}

// el fiordo: el agua fija (dentro de un búfer) y, aparte, los destellos que se mueven solo sobre la máscara
const d_aguaFija = (R, y0, y1, x0, x1, cols) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, d_ton(cols, (y - y0) / (y1 - y0) * 0.8 + (d_n(x * 0.05, y * 0.6, 9) - 0.5) * 0.7 + 0.1, x, y, 0.7)); };

function d_brillos(R, t, mask, y0, y1, n, cols, k = 0) { for (let i = 0; i < n; i++) { const y = y0 + Math.floor(h(i, 1, k) * (y1 - y0 + 1)), p = (y - y0) / (y1 - y0 + 1), l = 2 + Math.round(p * 5 + h(i, 2, k) * 3), x = Math.floor(((h(i, 3, k) * 340 + t * (2 + p * 5)) % 340)) - 10; if (Math.sin(t * (1.6 + h(i, 4, k)) + i * 2.1) < -0.1) continue; for (let j = 0; j < l; j++) if (x + j >= 0 && x + j < 320 && mask[y * 320 + x + j]) R.pset(x + j, y, cols[i % cols.length]); } }

// pájaros lejanos que aletean
function d_aves(R, t, l, c) { for (const [x0, y, v, k] of l) { const x = Math.round((((x0 + t * v) % 350) + 350) % 350 - 15), y1 = y + Math.round(Math.sin(t * 0.8 + k) * 3), a = Math.sin(t * 7 + k) > 0 ? -1 : 1; R.pset(x, y1, c); R.pset(x - 1, y1 + (a < 0 ? -1 : 0), c); R.pset(x + 1, y1 + (a < 0 ? -1 : 0), c); R.pset(x - 2, y1 + a, c); R.pset(x + 2, y1 + a, c); } }

// una mata: briznas en abanico; una hilera de briznas que mueve el viento
function d_brizna(R, x, y, al, inc, cols) { for (let i = 0; i <= al; i++) { const u = i / Math.max(1, al); R.pset(Math.round(x + inc * u * u), y - i, cols[Math.min(cols.length - 1, Math.floor(u * cols.length))]); } }

const d_vto = (t, x, k = 0) => Math.sin(t * 1.9 + x * 0.045 + k) * 0.7 + Math.sin(t * 3.7 + x * 0.11 + k * 2) * 0.3;

function d_hilera(R, t, y, x0, x1, paso, alto, cols, k = 0) { for (let x = x0, i = 0; x <= x1; x += paso * (0.6 + h(i, y, k) * 0.8), i++) { const al = Math.round((alto(x) ?? 0) * (0.62 + h(i, y, k + 1) * 0.5)); if (al < 1) continue; const c = cols(x, i); d_brizna(R, Math.round(x), y + Math.round((h(i, y, k + 3) - 0.5) * 3), al, (h(i, y, k + 2) - 0.5) * al * 0.5 + d_vto(t, x) * al * 0.22, c); } }

// flores: lista [x, y, alto, tipo] (0 diente de león, 1 blanca, 2 lila) que se cimbrean
const D_FLO = [d_r('#e8a020', '#ffd84a'), d_r('#d0dcec', '#ffffff'), d_r('#9a5ac0', '#d49af0')];

function d_flores(R, t, l, tallo = D_VER[2]) { for (const [x, y, al, c, g] of l) { const dx = d_vto(t, x) * al * 0.2; d_brizna(R, x, y, al, dx, [tallo]); const X = Math.round(x + dx), Y = y - al; if (g) { R.rect(X - 1, Y - 2, X + 1, Y, D_FLO[c][0]); R.pset(X, Y - 3, D_FLO[c][1]); R.pset(X - 2, Y - 1, D_FLO[c][1]); R.pset(X + 2, Y - 1, D_FLO[c][0]); R.pset(X, Y - 1, c === 1 ? D_FLO[0][1] : D_FLO[c][1]); R.pset(X - 1, Y - 2, D_FLO[c][1]); } else { R.pset(X, Y, D_FLO[c][0]); R.pset(X, Y - 1, D_FLO[c][1]); R.pset(X + 1, Y - 1, D_FLO[c][0]); } } }

// el suelo de hierba fijo: manchas de luz, ondulaciones y matas que crecen hacia la cámara. borde(x): dónde empieza
function d_cesped(R, borde, cols, k, matas = 900, luz = 0) {
  for (let x = 0; x < 320; x++) { const yb = Math.round(borde(x)); for (let y = yb; y < 180; y++) { const p = (y - yb) / (180 - yb), v = 0.42 + luz + (d_n2(x * 0.014, y * 0.055, k) - 0.5) * 1.15 + (d_n(x * 0.3, y * 0.5, k + 4) - 0.5) * 0.3 + (y - yb < 2 ? 0.25 : 0) - p * 0.06; R.pset(x, y, d_ton(cols, v, x, y, 0.8)); } }
  for (let i = 0; i < matas; i++) { const p = Math.pow(i / matas, 0.85), x = Math.floor(h(i, 1, k) * 324) - 2, yb = borde(Math.max(0, Math.min(319, x))), y = Math.round(yb + 3 + p * (178 - yb)), a = 1 + Math.round(p * 4 + h(i, 2, k) * 1.5), l = h(i, 3, k); const c = l < 0.4 ? cols[0] : l < 0.7 ? cols[cols.length - 2] : cols[cols.length - 1]; R.pset(x, y, cols[0]); d_brizna(R, x, y - 1, a, 0, [cols[1], c]); if (a > 1) { d_brizna(R, x - 1, y - 1, a - 1, -a * 0.6, [cols[1], c]); d_brizna(R, x + 1, y - 1, a - 1, a * 0.6, [cols[1], c]); } }
}

// la textura del heno: miles de pajas cruzadas (tono −1…1), una sola vez
const d_pajas = () => d_memo('pajas', () => { const P = new Float32Array(57600); for (let i = 0; i < 9000; i++) { const x = h(i, 1, 61) * 330 - 5, y = h(i, 2, 61) * 184 - 2, a = (h(i, 3, 61) - 0.5) * 2.4, l = 4 + h(i, 4, 61) * 6, v = (h(i, 5, 61) - 0.5) * 1.1; for (let j = 0; j < l; j++) { const X = Math.round(x + j * Math.cos(a)), Y = Math.round(y + j * Math.sin(a)); if (X >= 0 && X < 320 && Y >= 0 && Y < 180) P[Y * 320 + X] = v; } } return P; });

// un montón de heno: centro cx, base y, semiancho w, alto a; con pajas que asoman por el borde y su sombra en el suelo
function d_heno(R, t, cx, y, w, a, k = 0, cols = D_HEN) {
  const P = d_pajas(), top = (x) => { const u = Math.abs(x - cx) / w; return u >= 1 ? 0 : a * Math.pow(1 - Math.pow(u, 2.6), 0.62) * (0.93 + d_n(x * 0.14, 1, k) * 0.12); };
  for (let x = Math.floor(cx - w - 3); x <= cx + w + 5; x++) for (let j = 0; j < 4; j++) { const u = Math.abs(x - cx - 1) / (w + 5); if (u * u + (j / 4) ** 2 < 1 && (j < 2 || d_b4(x, y + j) < 0.6)) R.pset(x, y + j, u_mezcla(R.pget(x, y + j), hex('#1c1416'), 0.62)); }
  for (let x = Math.ceil(cx - w); x <= cx + w; x++) { const al = Math.round(top(x)); if (al < 1) continue; const u = (x - cx) / w;
    for (let j = 0; j < al; j++) { const Y = y - j; if (Y < 0) break; const p = P[Y * 320 + ((x % 320) + 320) % 320], v = 0.5 - u * 0.22 + p * 0.55 + (j > al - 4 ? 0.18 : 0) - (j < a * 0.16 ? 0.2 : 0) - (Math.abs(u) > 0.86 ? 0.12 : 0); R.pset(x, Y, d_ton(cols, v, x, Y, 0.4)); }
    if (h(x, 1, k) < 0.42) { const l = 2 + Math.floor(h(x, 2, k) * 3), s = (h(x, 3, k) - 0.5) * 5 + Math.sin(t * 1.4 + x) * 0.5; d_brizna(R, x, y - al, l, s, [cols[3], cols[5]]); } }
  for (let i = 0; i < 16; i++) { const x = Math.round(cx + (h(i, 7, k) - 0.5) * w * 2.9), q = y + 1 + Math.floor(h(i, 8, k) * 6); R.linea(x, q, x + 3, q + (i % 3) - 1, cols[2 + i % 4]); }
}

// gente y ovejas lejanas (vida de fondo): 4 × 9 y 8 × 6 px
function d_gente(R, x, y, t, c, k = 0, anda = 0) { x = Math.round(x); const p = anda ? Math.floor(t * 5 + k) % 2 : 0, b = Math.sin(t * 2.4 + k) > 0 ? 1 : 0; R.rect(x - 1, y + 1, x + 3, y + 1, D_VER[0]); R.rect(x, y - 1 - p, x, y, D_MAD[0]); R.rect(x + 2, y - 1 - (1 - p) * anda, x + 2, y, D_MAD[0]); R.rect(x, y - 6, x + 2, y - 2, c); R.pset(x + 2, y - 2, D_MAD[1]); R.rect(x, y - 9, x + 2, y - 7, hex('#e8b890')); R.rect(x, y - 9, x + 2, y - 9, k % 2 ? D_MAD[2] : hex('#c89a4a')); R.pset(x + 3, y - 5 - b * 2, c); R.pset(x - 1, y - 4 + b, c); return [x + 4, y - 5 - b * 2]; }

function d_ovejita(R, x, y, t, k = 0) { const come = (t * 0.4 + k * 0.37) % 1 < 0.7; R.rect(x - 1, y + 1, x + 7, y + 1, D_VER[0]); R.rect(x + 1, y - 1, x + 1, y, C.k); R.rect(x + 5, y - 1, x + 5, y, C.k); R.rect(x, y - 5, x + 6, y - 2, C.lana); R.rect(x + 1, y - 6, x + 5, y - 6, hex('#fbf4e4')); R.rect(x, y - 2, x + 6, y - 2, hex('#b4a68c')); const cy = come ? y - 2 : y - 6; R.rect(x + 7, cy, x + 8, cy + 1, hex('#4a3a34')); }

// humo de una casa lejana
function d_humo(R, x, y, t, n = 14, c = hex('#e4e8ec')) { for (let i = 0; i < n; i++) { const u = ((t * 0.22 + i / n) % 1), X = Math.round(x + u * u * 16 + Math.sin(t + i) * 1.4), Y = Math.round(y - u * 22), r = 1.2 + u * 3; for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) if (a * a + b * b <= r * r + 0.5 && d_b4(X + Math.round(a), Y + Math.round(b)) > u * 1.15 - 0.3) R.pset(X + Math.round(a), Y + Math.round(b), a + b > 0 ? hex('#c2cad2') : c); } }

// la nieve que cae dentro de un hueco [x0, y0, x1, y1]
function d_nieve(R, t, n, [x0, y0, x1, y1], c, k = 0, vel = 9) { const W = x1 - x0 + 1, H = y1 - y0 + 1; for (let i = 0; i < n; i++) { const v = vel * (0.6 + h(i, 1, k) * 0.9), x = x0 + (((h(i, 2, k) * W + t * v * 0.55 + Math.sin(t + i) * 2) % W) + W) % W, y = y0 + (h(i, 3, k) * H + t * v) % H; R.pset(x, y, c[i % c.length]); } }

// LA LUZ DEL CANDIL: un mapa de niveles (0–15) por píxel, tramado; cada fotograma los colores se multiplican por la tabla
const d_mapaLuz = (k, cx, cy, al, dentro) => d_memo('luz' + k, () => { const L = new Uint8Array(57600); for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { if (!dentro(x, y)) { L[y * 320 + x] = 255; continue; } const g = Math.exp(-Math.hypot(x - cx, (y - cy) * 1.15) / al); L[y * 320 + x] = Math.max(0, Math.min(15, Math.round(g * 15 + (d_b4(x, y) - 0.5) * 1.2))); } return L; });

function d_ilumina(R, L, t, amb = [0.56, 0.55, 0.68], cal = [0.86, 0.66, 0.36]) {
  const B = R.buf, f = 1 + Math.sin(t * 7.3) * 0.035 + Math.sin(t * 12.1 + 1) * 0.025, r = [], g = [], b = []; for (let i = 0; i < 16; i++) { const u = i / 15 * f; r.push(amb[0] + cal[0] * u); g.push(amb[1] + cal[1] * u); b.push(amb[2] + cal[2] * u); }
  for (let i = 0; i < 57600; i++) { const n = L[i]; if (n > 15) continue; const c = B[i]; let R1 = (c & 255) * r[n], G1 = ((c >> 8) & 255) * g[n], B1 = ((c >> 16) & 255) * b[n]; if (R1 > 255) R1 = 255; if (G1 > 255) G1 = 255; if (B1 > 255) B1 = 255; B[i] = (0xff000000 | (B1 << 16) | (G1 << 8) | R1) >>> 0; }
}

// el candil de esteatita colgado de su cadena, que oscila: (x, y0) el gancho; devuelve la llama
function d_candil(R, x, y0, l, t, s = 1) {
  const a = Math.sin(t * 1.3) * 0.07, X = Math.round(x + Math.sin(a) * l), Y = Math.round(y0 + Math.cos(a) * l);
  R.linea(x, y0, X, Y - 5 * s, (q, w, k) => (k % 3 ? hex('#8a7a68') : hex('#3a2e2a'))); R.linea(X, Y - 5 * s, X - 5 * s, Y, hex('#6a5a4c')); R.linea(X, Y - 5 * s, X + 5 * s, Y, hex('#6a5a4c'));
  const f = Math.sin(t * 9) + Math.sin(t * 14.3); R.halo(X, Y - 2, 15 * s + f, [hex('#8a5a2c'), hex('#b87434'), hex('#e0a048')], 0.7);
  R.rect(X - 6 * s, Y, X + 6 * s, Y + s, hex('#1e1a20')); R.rect(X - 5 * s, Y, X + 5 * s, Y + 2 * s, hex('#6e6a70')); R.rect(X - 5 * s, Y, X + 5 * s, Y, hex('#b09a80')); R.rect(X - 3 * s, Y + 3 * s, X + 3 * s, Y + 3 * s, hex('#48444c'));
  const al = 4 * s + (f > 0.4 ? 1 : 0); for (let j = 0; j < al; j++) { const w = Math.round((1 - j / al) * s); R.rect(X - w + (j > al - 2 && f > 0 ? 1 : 0), Y - 1 - j, X + w, Y - 1 - j, j < al * 0.4 ? C.velaL : j < al * 0.75 ? C.vela : C.candil); }
  return [X, Y - 2];
}

// motas de polvo y paja en el aire, a la luz
function d_motas(R, t, n, [x0, y0, x1, y1], k = 0) { for (let i = 0; i < n; i++) { const x = x0 + (h(i, 1, k) * (x1 - x0) + Math.sin(t * 0.5 + i * 1.7) * 7 + t * 2 * (h(i, 2, k) - 0.3)) % (x1 - x0), y = y0 + ((h(i, 3, k) * (y1 - y0) + t * (1.5 + h(i, 4, k) * 2.5)) % (y1 - y0)); if (Math.sin(t * 1.7 + i * 2.3) > -0.2) R.pset(x, y, i % 3 ? hex('#e8b868') : hex('#ffe8a8')); } }

// el vaho del aliento: sale de (x, y) hacia dir
function d_vaho(R, x, y, t, dir = 1, k = 0, s = 1) { const u = (t * 0.42 + k) % 1; if (u > 0.62) return; for (let i = 0; i < 9 * s; i++) { const q = u / 0.62, X = x + dir * (q * 9 * s + h(i, 1, k) * 5 * s), Y = y - q * 4 * s + (h(i, 2, k) - 0.5) * 5 * s; if (h(i, 3, k) > q * 0.95) R.pset(X, Y, i % 2 ? hex('#b4b8c4') : hex('#8e92a4')); } }

// — 'dentro' · general: el establo en corte ————————————————————————————————————————————————————————————————
const d_yTejado = (x) => Math.round(52 - Math.sin((x + 20) / 360 * Math.PI) * 6 + (d_n(x * 0.06, 2, 5) - 0.5) * 4);

const D_CUB = [16, 56, 96, 136, 176];   // las losas de los cubículos (borde izquierdo; 8 px de ancho)

const D_VENT = [111, 92, 127, 103];     // el ventanuco

function d_dentroFijo(R) {
  const { pset, rect } = R;
  // montes nevados de noche detrás del tejado
  d_sierra(R, 0, 319, 62, (x) => 38 - d_n2(x * 0.021, 1, 12) * 24 + Math.abs(x - 210) * 0.03, d_r('#1e2c48', '#2a3c5c', '#38506f'), d_r('#40587c', '#587698', '#7c9ab6', '#a4bed2'), 0.75, 12);
  for (let x = 0; x < 320; x++) { const yt = d_yTejado(x), nv = 5 + Math.round(d_n(x * 0.09, 4, 6) * 3);
    for (let y = yt; y < 180; y++) {
      let c;
      if (y < yt + nv) c = d_ton(D_NIE, 0.95 - (y - yt) / nv * 0.75 + (h(x, y, 1) - 0.5) * 0.12, x, y);
      else if (y < 72) { const q = d_turba(x, y + 300, 2, 7); c = q < 0 ? D_TUR[0] : d_ton(D_TUR, q * 0.75 + 0.08, x, y); if (y < yt + nv + 3 && h(x, y, 3) < 0.5) c = hex('#5c6a3a'); }
      else if (y < 80) { const f = Math.floor((y - 72) / 4), v = ((y - 72) % 4) / 3; c = d_ton(D_MAD, d_veta(x, v, 30 + f) - 0.12, x, y); if (y === 75 || y === 79) c = D_MAD[0]; if (h((x + f * 9) >> 4, f, 7) < 0.16 && y % 4 < 3) c = hex(((x * 3 + y) % 7) < 2 ? '#6a5c4c' : y % 4 === 0 ? '#93836c' : '#7a6a56'); }
      else if (y < 146) { // el muro del fondo: turba en espiga arriba, piedra abajo
        const q = y < 105 + d_n(x * 0.08, 3, 8) * 5 ? d_turba(x, y, 9) : d_piedra(x, y, 15, 8, 14);
        c = y < 105 + d_n(x * 0.08, 3, 8) * 5 ? (q < 0 ? D_TUR[0] : d_ton(D_TUR, q, x, y)) : q < 0 ? (h(x >> 1, y >> 1, 4) < 0.35 ? D_MUS[0] : hex('#231c1c')) : d_ton(D_PIE, q, x, y); if (y < 85) c = u_mezcla(c, hex('#1a1214'), 0.4); }
      else { // el suelo de losas con su canal
        const p = (y - 146) / 26, q = y > 150 && y < 155 ? -2 : d_piedra((x - 160) / (0.75 + p * 0.5) + 160, y * 1.25, 26, 7, 21);
        c = q === -2 ? d_ton(d_r('#1c1614', '#2e2420', '#40322a', '#5a4838'), 0.3 + d_n(x * 0.12, y, 5) * 0.6 - (y === 151 ? 0.4 : 0), x, y) : q < 0 ? hex('#2a201c') : d_ton(d_r('#3c3432', '#50453e', '#66584c', '#7c6c5a', '#94826a'), q * 0.9 + 0.05, x, y); }
      if (y >= 172) { const q = d_piedra(x, y, 20, 9, 33); c = y === 172 ? hex('#1c1412') : q < 0 || h(x >> 4, y >> 3, 2) < 0.4 ? d_ton(D_TUR.slice(0, 4), d_n2(x * 0.2, y * 0.3, 7), x, y) : d_ton(D_PIE.slice(0, 5), q * 0.8, x, y); }
      pset(x, y, c); } }
  // los muros de los lados, cortados: turba por dentro y piedra por fuera
  for (const [x0, x1, s] of [[0, 11, 1], [294, 319, -1]]) for (let y = 76; y < 172; y++) for (let x = x0; x <= x1; x++) { const bor = s > 0 ? x1 - x : x - x0, q = bor < 7 ? d_piedra(x, y, 9, 8, 40) : d_turba(x, y, 41, 7); pset(x, y, bor === 0 ? hex('#1c1616') : q < 0 ? hex('#2a201a') : d_ton(bor < 7 ? D_PIE : D_TUR, q + (bor < 3 ? 0.12 : 0), x, y)); }
  // vigas: la larga, las cabezas de las traviesas y los postes con su puntal
  d_viga(R, 0, 80, 319, 85, 3); for (let x = 8; x < 320; x += 38) { R.disco(x, 82.5, 4, D_MAD[0]); R.disco(x, 82.5, 3.1, (a, b, r) => (r < 0.3 ? D_MAD[2] : r < 0.6 ? D_MAD[4] : D_MAD[3])); }
  for (const x of [58, 138, 192, 264]) { d_viga(R, x, 86, x + 5, 148, x, D_MAD); d_palo(R, x + 5, 99, x + 15, 86, 2); d_palo(R, x - 1, 99, x - 11, 86, 2); rect(x - 1, 147, x + 6, 150, D_PIE[1]); rect(x - 1, 147, x + 5, 147, D_PIE[4]); }
  // el ventanuco: jambas, dintel de madera y alféizar con nieve
  const [vx0, vy0, vx1, vy1] = D_VENT; rect(vx0 - 4, vy0 - 4, vx1 + 4, vy0 - 1, D_MAD[1]); rect(vx0 - 4, vy0 - 4, vx1 + 4, vy0 - 4, D_MAD[4]); rect(vx0 - 3, vy0, vx0 - 1, vy1, D_PIE[1]); rect(vx1 + 1, vy0, vx1 + 3, vy1, D_PIE[4]); rect(vx0 - 4, vy1 + 1, vx1 + 4, vy1 + 3, D_PIE[3]); rect(vx0 - 4, vy1 + 3, vx1 + 4, vy1 + 3, D_PIE[0]);
  // los cubículos: cama de paja, pesebre de madera y la losa de piedra de pie
  for (let i = 0; i < 4; i++) { const a = D_CUB[i] + 8, b = D_CUB[i + 1]; for (let x = a; x < b; x++) { const al = 3 + Math.round(d_n(x * 0.3, i, 3) * 3); for (let y = 150 - al; y <= 150; y++) pset(x, y, d_ton(D_HEN.slice(0, 5), 0.35 + d_pajas()[y * 320 + x] * 0.6, x, y)); }
    d_viga(R, a + 1, 127, a + 9, 131, 60 + i); for (let k = 0; k < 7; k++) d_brizna(R, a + 2 + k, 127, 2 + (k * 7 % 4), (k % 3) - 1, [D_HEN[1], D_HEN[3]]); rect(a + 2, 132, a + 3, 146, D_MAD[1]); rect(a + 7, 132, a + 8, 146, D_MAD[1]); }
  for (const [i, x] of D_CUB.entries()) { const alto = 118 + Math.round(h(i, 5) * 5); for (let y = alto; y <= 151; y++) for (let j = 0; j < 8; j++) { const xx = x + j + Math.round((151 - y) * (h(i, 6) - 0.5) * 0.09); if (y < alto + 3 && (j < 2 - (y - alto) || j > 5 + (y - alto))) continue; const v = 0.86 - j * 0.09 + (d_n(j * 0.4, y * 0.16, i) - 0.5) * 0.5 - (y > 146 ? 0.2 : 0); pset(xx, y, j === 7 || j === 0 && y > alto + 3 ? D_PIE[0] : h(xx >> 1, y >> 1, 50 + i) < 0.06 ? hex('#8a8a58') : d_ton(D_PIE, v, xx, y)); } rect(x - 1, 152, x + 9, 152, hex('#1c1616')); }
  // el rincón del heno: tablas bajas y el polvo dorado que ha quedado en la pared
  for (let x = 199; x < 264; x++) for (let y = 88; y < 146; y++) { const u = (x - 231) / 34, lim = 88 + Math.pow(Math.abs(u), 3) * 20 + d_n(x * 0.2, 1, 3) * 4; if (y > lim && (h(x, y, 70) < 0.24 || d_pajas()[y * 320 + x] > 0.42)) pset(x, y, D_HEN[h(x, y, 71) < 0.5 ? 1 : 2]); if (Math.abs(y - lim) < 1 && h(x, 9) < 0.7) pset(x, y, D_HEN[3]); }
  // la puerta de tablas con herrajes, y la nieve que se cuela por debajo
  rect(265 + 1, 112, 290, 115, D_MAD[1]); rect(266, 112, 290, 112, D_MAD[4]); for (let x = 268; x <= 288; x++) for (let y = 116; y <= 149; y++) { const j = (x - 268) % 5; pset(x, y, j === 4 ? D_MAD[0] : d_ton(D_MAD, d_veta(y, j / 5, 80 + ((x - 268) / 5 | 0)) - 0.05, x, y)); }
  for (const y of [122, 142]) { rect(268, y, 283, y + 1, hex('#2a262c')); rect(268, y, 282, y, hex('#7a7680')); } rect(284, 131, 286, 134, hex('#2a262c')); pset(284, 131, hex('#9a96a0')); for (let x = 267; x <= 290; x++) { const n = Math.round(d_n(x * 0.3, 1, 4) * 2.4); for (let j = 0; j <= n; j++) pset(x, 150 - j, D_NIE[2 + (j === n ? 2 : 0)]); }
  // lo colgado y lo apoyado: soga, cedazo, hoz en la viga, el cubo con leche y el taburete
  for (const [x, l] of [[33, 9], [154, 12]]) { R.linea(x, 86, x, 86 + l, hex('#9a8460')); for (let a = 0; a < 6.28; a += 0.2) { pset(Math.round(x + Math.cos(a) * 4), Math.round(86 + l + 5 + Math.sin(a) * 5), hex('#b09a70')); pset(Math.round(x + Math.cos(a) * 3), Math.round(86 + l + 5 + Math.sin(a) * 4), hex('#6e5a3c')); } }
  rect(88, 86, 88, 91, D_MAD[4]); R.disco(88, 97, 6, D_MAD[0]); R.disco(88, 97, 5, (x, y, r) => (r > 0.75 ? D_MAD[4] : (x + y) % 2 ? hex('#a8946c') : hex('#6e5c42')));
  d_cubo(R, 24, 167); d_taburete(R, 44, 168);
  // paja suelta por el suelo
  for (let i = 0; i < 90; i++) { const x = Math.floor(h(i, 1, 90) * 290) + 12, y = 156 + Math.floor(h(i, 2, 90) * 15); R.linea(x, y, x + 2 + i % 3, y + (i % 3) - 1, D_HEN[1 + i % 4]); }
}

// un cubo de duelas con asa y leche dentro, y un taburete de tres patas; (x, y) la base
function d_cubo(R, x, y) { R.rect(x - 7, y + 1, x + 9, y + 1, hex('#1e1614')); for (let j = 0; j < 11; j++) for (let i = -6 + (j < 4 ? 0 : 0); i <= 6; i++) R.pset(x + i, y - j, Math.abs(i) === 6 || (i + 6) % 4 === 3 ? D_MAD[1] : j === 2 || j === 8 ? hex('#8e8a7c') : D_MAD[i < -1 ? 5 : i < 3 ? 4 : 3]); R.rect(x - 5, y - 11, x + 5, y - 11, hex('#f2ead8')); R.rect(x - 6, y - 12, x + 6, y - 12, D_MAD[1]); R.linea(x - 6, y - 12, x - 3, y - 17, D_MAD[4]); R.linea(x - 3, y - 17, x + 3, y - 17, D_MAD[5]); R.linea(x + 3, y - 17, x + 6, y - 12, D_MAD[4]); }

function d_taburete(R, x, y) { R.rect(x - 7, y + 1, x + 7, y + 1, hex('#1e1614')); d_palo(R, x - 4, y - 7, x - 6, y, 1); d_palo(R, x + 3, y - 7, x + 5, y, 1); R.rect(x - 1, y - 7, x, y - 1, D_MAD[1]); R.rect(x - 7, y - 10, x + 7, y - 7, D_MAD[0]); R.rect(x - 6, y - 10, x + 6, y - 9, D_MAD[4]); R.rect(x - 6, y - 10, x + 2, y - 10, D_MAD[5]); }

const D_NOCHE = d_r('#141c36', '#1c2a4a', '#2a3f62', '#3e5a7e', '#5a7a9a');

function d_dentroGeneral(R, t, o) {
  R.copiar(d_cielo(R, 'noche', D_NOCHE, 62)); for (let i = 0; i < 26; i++) { const x = h(i, 1, 3) * 320, y = h(i, 2, 3) * 26; R.pset(x, y, Math.sin(t * 2 + i * 1.9) > 0.3 ? hex('#a8c0dc') : hex('#6a86aa')); }
  d_nubes(R, t, [[30, 20, 74, 14, 3, 1.6], [190, 14, 60, 11, 4, 1.1], [120, 27, 90, 13, 5, 2.4]], d_r('#22324f', '#2e4364', '#42597c', '#5a7596'));
  d_pega(R, d_buf(R, 'dentroG', () => d_dentroFijo(R)));
  // la nieve de fuera, por encima del tejado y por el ventanuco (recortada a su hueco)
  d_nieve(R, t, 90, [0, 0, 319, 45], d_r('#dce8f4', '#9ab4d0', '#b8cce0'), 1, 11);
  const V = D_VENT; for (let y = V[1]; y <= V[3]; y++) for (let x = V[0]; x <= V[2]; x++) R.pset(x, y, d_ton(d_r('#3a5478', '#5478a0', '#86a8c6'), (y - V[1]) / 11, x, y)); d_nieve(R, t, 12, V, d_r('#ffffff', '#cfe0f0'), 2, 8); R.recorte(V); for (let x = V[0]; x <= V[2]; x++) R.rect(x, V[3] - Math.round(1 + d_n(x * 0.4, 1, 2) * 2), x, V[3], D_NIE[3]); R.rect(119, V[1], 119, V[3], D_MAD[1]); R.recorte(null);
  // el heno, que baja; un ratón que asoma
  const he = d_c01(o.heno ?? 1), a = lerp(4, 63, he), w = lerp(11, 32, Math.pow(he, 0.6)); d_heno(R, t, 231, 150, w, a, 3);
  const rt = (t % 5) / 5; if (rt < 0.55) { const rx = Math.round(lerp(238, 262, rt / 0.55)); R.rect(rx, 151, rx + 4, 152, hex('#6a5a54')); R.pset(rx + 5, 152, hex('#8a7a70')); R.pset(rx + 4, 150, hex('#d09a90')); R.pset(rx - 1, 152, hex('#c08a80')); R.pset(rx - 2, 151 + (Math.floor(t * 8) % 2), hex('#c08a80')); }
  if (o.vacas !== false) for (let i = 0; i < 4; i++) { const x = D_CUB[i] + 24; c_vaca(R, x, 148, t + i * 1.7, { pal: i % 3, dir: i % 2 ? 1 : -1, tumbada: i === 2, come: i === 1, flaca: o.flaca }); }
  // por delante de las vacas: el borde de paja de la cama
  for (let i = 0; i < 4; i++) for (let x = D_CUB[i] + 9; x < D_CUB[i + 1]; x += 2) d_brizna(R, x, 151, 2 + Math.floor(h(x, 2, 8) * 3), (h(x, 3, 8) - 0.5) * 4, [D_HEN[1], D_HEN[2 + x % 3]]);
  d_ilumina(R, d_mapaLuz('G', 172, 104, 88, (x, y) => y > d_yTejado(x) + 7 && !(x >= V[0] && x <= V[2] && y >= V[1] && y <= V[3])), t);
  // el rayo frío del ventanuco hasta el suelo
  for (let y = V[3] + 4; y < 164; y++) { const p = (y - V[3]) / 60, x0 = Math.round(V[0] - 3 - p * 30), x1 = Math.round(V[2] - p * 16); for (let x = x0; x <= x1; x++) R.pset(x, y, u_mezcla(R.pget(x, y), hex('#7aa4d4'), 0.27 - p * 0.13)); }
  if (o.vacas !== false) for (let i = 0; i < 4; i++) d_vaho(R, D_CUB[i] + 24 + (i % 2 ? 15 : -15), 136, t, i % 2 ? 1 : -1, i * 0.27);
  const llama = d_candil(R, 172, 86, 18, t); d_motas(R, t, 26, [150, 90, 262, 150], 4);
  return { suelo: 158, libre: [176, 264], heno: [231, 150], henoAlto: Math.round(a), henoAncho: Math.round(w), candil: llama, puerta: [268, 288, 149], ventana: V, vacas: D_CUB.slice(0, 4).map((x) => [x + 24, 148]) };
}

const d_dentroGeneralD = (R, t) => { // paja y losa de primer término, abajo
  for (let i = 0; i < 46; i++) { const x = Math.floor(h(i, 1, 95) * 320), y = 172 + Math.floor(h(i, 2, 95) * 3); d_brizna(R, x, y, 1 + i % 4, (h(i, 3, 95) - 0.5) * 6 + Math.sin(t * 1.3 + i) * 0.4, [hex('#7a5a2c'), hex('#a88440')]); }
  d_motas(R, t + 7, 9, [178, 100, 262, 160], 9);
};

// — 'dentro' · cerca: la vaca de cara y el último puñado ———————————————————————————————————————————————————————
const D_VC = [236, 62, 262, 80];

function d_cercaFijo(R) {
  const { pset, rect } = R;
  for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { let c; const lim = 82 + Math.round(d_n(x * 0.05, 3, 18) * 8);
    if (y < 34) { const f = Math.floor((y + x * 0.04) / 6), v = ((y + x * 0.04) % 6) / 5; c = v > 0.84 ? D_MAD[0] : d_ton(D_MAD, d_veta(x, v, 100 + f) - 0.16, x, y); if (h((x + f * 13) >> 5, f, 17) < 0.22 && v < 0.8) c = d_ton(d_r('#5c5246', '#7e7464', '#a49a84'), 0.7 - v * 0.6 - ((x + f) % 7 < 2 ? 0.35 : 0), x, y); }
    else if (y < 142) { const q = y < lim ? d_turba(x, y, 19, 12) : d_piedra(x, y, 25, 14, 24); c = y < lim ? (q < 0 ? D_TUR[0] : d_ton(D_TUR, q, x, y)) : q < 0 ? (h(x >> 1, y >> 1, 24) < 0.4 ? D_MUS[h(x, y) < 0.3 ? 1 : 0] : hex('#231c1c')) : d_ton(D_PIE, q + (h(x >> 1, y >> 1, 25) < 0.05 ? 0.2 : 0), x, y); if (y < 46) c = u_mezcla(c, hex('#1a1214'), (46 - y) / 24); }
    else { const p = (y - 142) / 38, q = d_piedra((x - 160) / (0.7 + p * 0.8) + 160, (y - 142) * (1.5 - p * 0.45) + 142, 34, 12, 27); c = q < 0 ? hex('#2a201c') : d_ton(d_r('#3c3432', '#50453e', '#66584c', '#7c6c5a', '#94826a', '#a8967c'), q * 0.9 + 0.04, x, y); if (y < 145) c = u_mezcla(c, hex('#1c1414'), 0.5); }
    pset(x, y, c); }
  // vigas del techo y postes con puntales
  d_viga(R, 0, 34, 319, 42, 13); for (const x of [128, 284]) { d_viga(R, x, 43, x + 9, 146, x); d_palo(R, x + 10, 64, x + 30, 43, 4); if (x > 200) d_palo(R, x - 2, 64, x - 22, 43, 4); rect(x - 2, 144, x + 11, 149, D_PIE[1]); rect(x - 2, 144, x + 10, 145, D_PIE[4]); rect(x + 2, 52, x + 3, 53, hex('#1c1616')); }
  for (let x = 26; x < 320; x += 62) { R.disco(x, 38, 6, D_MAD[0]); R.disco(x, 38, 5, (a, b, r) => (r < 0.25 ? D_MAD[1] : r < 0.5 ? D_MAD[4] : r < 0.7 ? D_MAD[3] : D_MAD[4])); }
  // el ventanuco: hueco hondo, dintel y alféizar
  const [a, b, c, d] = D_VC; rect(a - 6, b - 6, c + 6, b - 1, D_MAD[2]); rect(a - 6, b - 6, c + 6, b - 5, D_MAD[4]); rect(a - 6, b - 1, c + 6, b - 1, D_MAD[0]); rect(a - 4, b, a - 1, d, D_PIE[1]); rect(c + 1, b, c + 4, d, D_PIE[4]); rect(a - 6, d + 1, c + 6, d + 5, D_PIE[3]); rect(a - 6, d + 1, c + 6, d + 1, D_PIE[5]); rect(a - 6, d + 5, c + 6, d + 5, D_PIE[0]);
  // la marca de donde llegaba el montón: polvo y pajas pegadas, y tres rayas de otras alturas
  const P = d_pajas(); for (let x = 140; x < 284; x++) { const u = (x - 212) / 72, lim = 50 + Math.pow(Math.abs(u), 3) * 34 + d_n(x * 0.1, 1, 3) * 6; for (let y = Math.round(lim); y < 144; y++) { if (x > a - 8 && x < c + 8 && y < d + 7) continue; const p = P[y * 320 + x]; if (p > 0.34 || h(x, y, 72) < 0.09) pset(x, y, D_HEN[p > 0.46 ? 2 : 1]); } if (h(x, 4) < 0.8) { pset(x, lim, D_HEN[3]); if (h(x, 5) < 0.5) pset(x, lim + 1, D_HEN[2]); } }
  // tablas bajas del rincón, soga, cesto vacío y rastrillo de madera apoyado en el poste
  for (let i = 0; i < 2; i++) d_viga(R, 138, 128 + i * 8, 170, 133 + i * 8, 140 + i); R.linea(272, 43, 272, 58, hex('#9a8460')); for (let q = 0; q < 6.28; q += 0.1) for (const r of [6, 7, 8]) pset(Math.round(272 + Math.cos(q) * r * 0.8), Math.round(68 + Math.sin(q) * r * 1.3), r === 7 ? hex('#c0a878') : hex('#7a6444'));
  d_palo(R, 300, 156, 306, 76, 2); rect(294, 72, 318, 76, D_MAD[0]); rect(294, 72, 317, 74, D_MAD[4]); for (let x = 295; x < 318; x += 4) { rect(x, 77, x + 1, 82, D_MAD[3]); }
  // el cesto vacío
  for (let y = 0; y < 15; y++) for (let x = -12 + (y >> 2); x <= 12 - (y >> 2); x++) pset(302 + x, 146 + y, y < 2 ? D_MAD[5] : ((x >> 1) + (y >> 1)) % 2 ? hex('#a8885a') : hex('#6e5434')); rect(292, 148, 312, 149, hex('#33261e')); rect(292, 161, 313, 161, hex('#1c1414'));
  for (let i = 0; i < 90; i++) { const x = 126 + Math.floor(h(i, 1, 96) * 190), y = 146 + Math.floor(h(i, 2, 96) * 32); R.linea(x, y, x + 3 + i % 3, y + (i % 3) - 1, D_HEN[1 + i % 4]); }
}

// la vaca de cara: (x, y) el centro de la frente; mastica (la quijada va de lado), parpadea y mueve las orejas
function d_vacaCara(R, x, y, t) {
  const c = t * 5.2, mx = Math.round(Math.sin(c) * 1.7), my = Math.round(Math.max(0, Math.cos(c)) * 2), by = y + Math.round(Math.sin(t * 1.1) * 0.8), K = hex('#20141a');
  const PAR = d_r('#3a1f18', '#5a3020', '#7c452a', '#9c5c36', '#b87848', '#d29a66'), BLA = d_r('#8a7a72', '#b0a296', '#d4c8b8', '#ece4d6', '#fffaf0'), HOC = d_r('#8e5a5a', '#b07872', '#cc9a90', '#e4baac', '#f4d4c4'), CUE = d_r('#6e6250', '#a09070', '#cabb94', '#ece0c0');
  // el cuerpo detrás: cruz, hombros y cuello
  d_vols(R, [[x, y + 34, 50, 34, PAR, { sem: 1, luz: -0.24, mancha: (u, v) => (d_n(u * 0.07 + 5, v * 0.07, 3) > 0.62 ? BLA : null) }], [x, y + 20, 27, 26, PAR, { sem: 2, luz: -0.3 }]], K);
  // orejas, que se sacuden de vez en cuando
  for (const s of [-1, 1]) { const oy = (t + (s > 0 ? 0.6 : 0)) % 2.7 < 0.35 ? Math.round(Math.sin(t * 26) * 3) : 0; d_vols(R, [[x + s * 25, by + 1 + oy, 9, 5, PAR, { sem: 4 }]], K); d_vol(R, x + s * 25, by + 2 + oy, 6, 2.6, HOC, { luz: -0.2 }); for (let i = 0; i < 5; i++) R.pset(x + s * (20 + i * 2), by + 5 + oy + (i & 1), PAR[4]); }
  // cuernos cortos hacia fuera y arriba
  for (const paso of [0, 1]) for (const s of [-1, 1]) for (let i = 0; i <= 15; i++) { const u = i / 15, cx = x + s * (12 + u * 12), cy = by - 12 - u * u * 9 + u * 2, r = 3.4 * (1 - u * 0.75); for (let a = -r - 1; a <= r + 1; a++) for (let b = -r - 1; b <= r + 1; b++) { const d = Math.hypot(a, b); if (paso && d <= r) R.pset(cx + a, cy + b, d_ton(CUE, 0.8 - b / r * 0.35 - u * 0.3, Math.round(a + 9), Math.round(b + 9), 0.4)); else if (!paso && d <= r + 1.2) R.pset(cx + a, cy + b, K); } }
  // la quijada que mastica, la cabeza y el morro
  d_vols(R, [[x + mx, by + 32 + my, 12, 8, BLA, { sem: 5, luz: -0.14 }]], K);
  d_vols(R, [[x, by, 19, 16, PAR, { sem: 6, mancha: (u, v) => (Math.abs(u + Math.sin(v * 0.4)) < 5 - v * 0.08 ? BLA : null) }], [x, by + 13, 15, 16, PAR, { sem: 7, mancha: (u, v) => (Math.abs(u) < 5 + Math.max(0, v) * 0.5 ? BLA : null) }], [x + Math.round(mx * 0.4), by + 26, 15, 9.5, HOC, { sem: 8, pelo: 0.1 }]], K);
  // ollares, boca y brillo húmedo
  const hx = x + Math.round(mx * 0.4); for (const s of [-1, 1]) { R.disco(hx + s * 8, by + 25, 2.6, hex('#5e3438')); R.disco(hx + s * 8, by + 25.5, 1.7, K); } R.rect(hx - 5, by + 20, hx - 1, by + 20, HOC[4]); R.rect(hx - 10, by + 21, hx - 8, by + 21, HOC[4]); R.linea(hx - 8, by + 33, hx, by + 34 + (my >> 1), hex('#5e3438')); R.linea(hx, by + 34 + (my >> 1), hx + 8, by + 33, hex('#5e3438')); R.rect(hx, by + 28, hx, by + 33, HOC[0]);
  // las pajas que asoman de la boca y se mueven al masticar
  for (let i = 0; i < 7; i++) { const s = i < 4 ? -1 : 1; R.linea(hx + s * (4 + i), by + 34, hx + s * (13 + i * 1.6) + mx, by + 35 + (i * 5 % 7) + my, D_HEN[2 + i % 4]); }
  // ojos grandes con pestañas; parpadean
  const cierra = (t % 3.4) < 0.16; for (const s of [-1, 1]) { const ex = x + s * 13; R.disco(ex, by + 4, 4.6, PAR[1]); if (cierra) { R.rect(ex - 3, by + 4, ex + 3, by + 4, K); R.rect(ex - 3, by + 5, ex + 3, by + 5, PAR[4]); } else { R.disco(ex, by + 4, 3.6, hex('#1c1216')); R.disco(ex, by + 5, 2.4, hex('#4a2a1e')); R.rect(ex - 2, by + 2, ex - 1, by + 3, hex('#fff6e0')); R.pset(ex + 2, by + 6, hex('#d8a878')); } for (let i = 0; i < 3; i++) R.pset(ex + s * (3 + i), by - (i & 1), K); R.rect(ex - 3, by - 1, ex + 3, by - 1, PAR[4]); }
  // el flequillo rizado
  for (let i = 0; i < 46; i++) { const a = h(i, 1, 9) * 22 - 11, b = h(i, 2, 9) * 10; d_brizna(R, Math.round(x + a), by - 9 + Math.round(b), 3 + i % 3, (h(i, 3, 9) - 0.5) * 5 + Math.sin(t * 1.6 + i) * 0.4, [PAR[1 + i % 3], PAR[3 + i % 3]]); }
  return [hx, by + 25];
}

// el pesebre de losas, delante de la vaca, con unas pajas dentro
const d_pesebre = (R) => d_buf(R, 'pesebre', () => {
  for (let x = 2; x <= 122; x++) { const s = x < 42 ? 0 : x < 84 ? 1 : 2, x0 = [2, 42, 84][s], x1 = [41, 83, 122][s], top = 130 + s * 2 + Math.round(d_n(x * 0.12, s, 7) * 3) + (x < x0 + 2 || x > x1 - 2 ? 2 : 0); for (let y = top; y < 180; y++) { const v = 0.72 - (y - top) * 0.006 - (x - x0) / 44 * 0.22 + (d_n2(x * 0.09, y * 0.11, 60 + s) - 0.5) * 0.7 + (y < top + 2 ? 0.3 : 0); R.pset(x, y, x === x1 || x === x0 || y === top ? D_PIE[x === x0 || y === top ? 4 : 0] : h(x >> 1, y >> 1, 61) < 0.05 ? hex('#a09a5c') : h(x >> 2, y >> 2, 62) < 0.05 ? D_MUS[1] : d_ton(D_PIE, v, x, y)); } }
  for (const [x, y, l] of [[20, 146, 12], [62, 150, 16], [100, 144, 14]]) for (let i = 0; i < l; i++) R.pset(x + Math.round(d_n(i * 0.4, x, 3) * 5), y + i, D_PIE[0]);
  for (let x = 4; x < 122; x++) if (h(x, 1, 66) < 0.75) d_brizna(R, x, 132, 2 + Math.floor(h(x, 2, 66) * 6), (h(x, 3, 66) - 0.5) * 9, [D_HEN[1], D_HEN[2 + x % 3], D_HEN[3 + x % 3]]);
  for (let i = 0; i < 12; i++) { const x = 8 + i * 10; d_brizna(R, x, 140, 8, (h(i, 4, 66) - 0.5) * 8, [D_HEN[3], D_HEN[4], D_HEN[2]]); }
});

function d_dentroCerca(R, t, o) {
  R.copiar(d_buf(R, 'dentroC', () => d_cercaFijo(R)));
  const V = D_VC; R.recorte(V); for (let y = V[1]; y <= V[3]; y++) for (let x = V[0]; x <= V[2]; x++) R.pset(x, y, d_ton(d_r('#3a5478', '#5478a0', '#86a8c6', '#a8c4d8'), (y - V[1]) / 18, x, y)); for (let x = V[0]; x <= V[2]; x++) R.rect(x, V[1] + 9 - Math.round(d_n(x * 0.13, 3, 6) * 6), x, V[3], d_ton(D_NIE, 0.35 + (x % 9) * 0.03, x, 4)); d_nieve(R, t, 26, V, d_r('#ffffff', '#cfe0f0'), 3, 10); for (let x = V[0]; x <= V[2]; x++) R.rect(x, V[3] - Math.round(2 + d_n(x * 0.3, 1, 2) * 3), x, V[3], D_NIE[4]); R.rect(248, V[1], 250, V[3], D_MAD[2]); R.rect(248, V[1], 248, V[3], D_MAD[4]); R.recorte(null);
  const he = d_c01(o.heno ?? 0.06), a = lerp(5, 92, he), w = lerp(12, 62, Math.pow(he, 0.6)); d_heno(R, t, 214, 156, w, a, 5);
  const boca = d_vacaCara(R, 62, 85, t); d_pega(R, d_pesebre(R));
  d_ilumina(R, d_mapaLuz('C', 146, 64, 96, (x, y) => !(x >= V[0] && x <= V[2] && y >= V[1] && y <= V[3])), t, [0.58, 0.56, 0.68], [0.8, 0.62, 0.34]);
  for (let y = V[3] + 6; y < 176; y++) { const p = (y - V[3]) / 96, x0 = Math.round(V[0] - 4 - p * 34), x1 = Math.round(V[2] - p * 12); for (let x = x0; x <= x1; x++) R.pset(x, y, u_mezcla(R.pget(x, y), hex('#7aa4d4'), 0.27 - p * 0.13)); }
  d_vaho(R, boca[0] - 9, boca[1] + 2, t, -1, 0, 2); d_vaho(R, boca[0] + 9, boca[1] + 2, t, 1, 0.02, 2);
  const llama = d_candil(R, 146, 43, 20, t); d_motas(R, t, 34, [110, 50, 284, 150], 14);
  return { suelo: 162, libre: [136, 282], heno: [214, 156], henoAlto: Math.round(a), henoAncho: Math.round(w), candil: llama, ventana: V, vaca: [62, 85], boca };
}

const d_dentroCercaD = (R, t) => { for (let i = 0; i < 40; i++) { const x = 126 + Math.floor(h(i, 1, 97) * 194), y = 175 + Math.floor(h(i, 2, 97) * 5); d_brizna(R, x, y, 2 + i % 4, (h(i, 3, 97) - 0.5) * 8 + Math.sin(t * 1.3 + i) * 0.4, [hex('#8a682e'), hex('#c49c48')]); } d_motas(R, t + 5, 10, [136, 80, 282, 164], 19); };

// — 'prado' · general: el establo por fuera y el deshielo ——————————————————————————————————————————————————————
const D_CIEP = d_r('#4a96d4', '#62aae0', '#80c0ea', '#a4d4f0', '#c8e6f4', '#e2f2f6');

const D_AGUA = d_r('#2c5a84', '#36709a', '#4a88ae', '#68a4c2', '#8cc0d4');

const d_bPrado = (x) => 106 + (x - 160) * 0.012 + d_n(x * 0.03, 1, 22) * 4;

const d_regato = (y) => 226 + (y - 106) * 2.2 + Math.sin(y * 0.24) * 9;   // el regato de deshielo (baja hacia la derecha)

function d_pradoFijo(R, B) {
  const { pset, rect } = R;
  d_sierra(R, 0, 319, 90, (x) => 78 - d_cresta(x * 0.013, 31) * 40 + Math.max(0, x - 262) * 0.18, d_r('#4c6484', '#5e7a98', '#7892aa'), d_r('#8ab0d0', '#b4d0e4', '#dce9f2', '#fafdff'), 0.95, 31);
  d_sierra(R, 60, 319, 92, (x) => 90 - Math.max(0, d_n2(x * 0.03, 1, 33) - 0.3) * 24, d_r('#3e5a62', '#4e7070', '#668a7c', '#84a48a'), d_r('#c4d8e4', '#eef5fa'), 0.16, 33);
  d_aguaFija(R, 90, 114, 0, 319, D_AGUA);
  d_cesped(R, d_bPrado, D_VER, 24, 1100, 0.03);
  // la orilla de granito
  for (let x = 90; x < 320; x++) { const y = Math.round(d_bPrado(x)); if (h(x >> 2, 1, 25) < 0.55) for (let j = 0; j < 2 + h(x >> 2, 2, 25) * 2; j++) pset(x, y - j + 1, D_PIE[j > 1 ? 5 : 3 - (x % 3 === 0 ? 1 : 0)]); }
  // el sendero de barro pisado, de la puerta a la derecha
  for (let y = 147; y < 166; y++) for (let x = 36; x < 320; x++) { const cy = 156 + Math.sin(x * 0.02) * 1.5, d = Math.abs(y - cy) / (6.5 + d_n(x * 0.05, 1, 26) * 3 + (x < 74 ? 5 : 0)) + Math.max(0, 48 - x) / 11; if (d + (h(x, y, 26) - 0.5) * 0.35 < 0.9) { const q = d_n2(x * 0.09, y * 0.3, 27); pset(x, y, d_ton(d_r('#5e4a34', '#745c40', '#8a7050', '#a08660', '#b49a72'), 0.25 + q * 0.75 - (d > 0.7 ? 0.25 : 0), x, y)); } }
  // las roderas, las huellas de pezuña, los charcos y los cantos del sendero
  for (let x = 62; x < 320; x++) for (const yr of [152, 160]) { const y = yr + Math.round(Math.sin(x * 0.035 + yr) * 1.3); if (h(x >> 2, yr, 34) < 0.75) { pset(x, y, hex('#5a4632')); pset(x, y + 1, hex('#b89e78')); } }
  for (let i = 0; i < 60; i++) { const x = 60 + Math.floor(h(i, 1, 36) * 256), y = 150 + Math.floor(h(i, 2, 36) * 13); if (i % 3) { pset(x, y, hex('#4e3c2c')); pset(x + 2, y, hex('#4e3c2c')); pset(x, y + 1, hex('#bca27c')); } else { rect(x, y, x + 2, y, D_PIE[4]); rect(x, y + 1, x + 2, y + 1, D_PIE[1]); } }
  for (const [x, y, w] of [[118, 158, 13], [204, 153, 10], [272, 160, 16]]) for (let j = -2; j <= 2; j++) for (let i = -w; i <= w; i++) { const e = (i / w) ** 2 + (j / 2.4) ** 2; if (e < 1) pset(x + i, y + j, e > 0.72 ? hex('#4e3c2c') : j < 0 ? hex('#7ea8c4') : (i + j * 3) % 9 < 3 ? hex('#cfe6f0') : hex('#9cc4d8')); }
  // nieve a manchas que se funde: borde azul, cerco mojado
  for (let y = 108; y < 180; y++) for (let x = 0; x < 320; x++) { if (y < d_bPrado(x) + 3 || (y > 146 && y < 165) || Math.abs(x - d_regato(y)) < 8 && y < 140) continue; const f = (a, b) => d_n(a * 0.024, b * 0.1, 28) * 0.72 + d_n(a * 0.075, b * 0.26, 29) * 0.28 + (a < 110 ? 0.05 : 0) + (b > 165 ? 0.03 : 0), v = f(x, y); if (v > 0.6) pset(x, y, f(x, y + 1) <= 0.6 ? D_NIE[0] : f(x, y - 1) <= 0.6 ? D_NIE[4] : d_ton(D_NIE, 0.62 + (v - 0.6) * 2 + (d_n(x * 0.12, y * 0.3, 30) - 0.5) * 0.5, x, y)); else if (v > 0.572) pset(x, y, d_ton(d_r('#4a4a34', '#6a6440', '#84804c'), h(x, y, 31), x, y)); }
  // peñas con liquen
  for (const [x, y, w, a, k] of [[132, 124, 15, 9, 1], [188, 117, 10, 6, 2], [296, 146, 18, 10, 3], [112, 178, 26, 10, 4], [262, 132, 9, 5, 5]]) d_pena(R, x, y, w, a, k);
  d_establoFuera(R);
}

// una peña de granito con su luz, liquen y sombra
function d_pena(R, x, y, w, a, k = 0) { for (let i = -2; i < w + 4; i++) for (let j = 0; j < 2; j++) R.pset(x + i, y + 1 + j, u_mezcla(R.pget(x + i, y + 1 + j), hex('#1a1a20'), 0.6 - j * 0.2)); for (let i = 0; i <= w; i++) { const u = i / w * 2 - 1, al = Math.max(1, Math.round(a * Math.pow(1 - Math.pow(Math.abs(u), 2.4), 0.5) * (0.82 + d_n(i * 0.3, k, 6) * 0.3))); for (let j = 0; j <= al; j++) R.pset(x + i, y - j, i === w || j === 0 ? D_PIE[0] : h((x + i) >> 1, (y - j) >> 1, k) < 0.1 ? hex('#c0a050') : d_ton(D_PIE, 0.42 + j / al * 0.42 - u * 0.24 + (d_n2(i * 0.24, j * 0.3, k + 9) - 0.5) * 0.6, i, j)); } }

// el establo de turba por fuera (x 0–96): muro, tejado de hierba con nieve y la puerta abierta (hueco x 44–66, y 116–150)
const d_yAlero = (x) => 100 + Math.round(d_n(x * 0.09, 1, 44) * 3), d_yCumbre = (x) => Math.round(64 + d_n(x * 0.05, 1, 45) * 5 + Math.max(0, x - 78) * 1.9);

function d_establoFuera(R) {
  const { pset, rect } = R;
  for (let x = 0; x < 112; x++) for (let y = 149; y < 154; y++) if (d_b4(x, y) > (y - 149) / 6 + Math.max(0, x - 92) / 24) pset(x, y, hex('#3a3428'));
  for (let y = 98; y <= 150; y++) for (let x = 0; x <= 92 + ((y - 98) >> 4); x++) { const lim = 124 + d_n(x * 0.09, 2, 46) * 5, q = y < lim ? d_turba(x, y, 47, 8) : d_piedra(x, y, 13, 8, 48); let c = y < lim ? (q < 0 ? (h(x, y) < 0.4 ? D_VER[1] : D_TUR[0]) : d_ton(D_TUR, q + 0.14, x, y)) : q < 0 ? (h(x >> 1, y, 4) < 0.4 ? D_MUS[0] : D_PIE[0]) : d_ton(D_PIE, q + 0.08, x, y); if (x > 88) c = u_mezcla(c, hex('#1c1c2a'), 0.4); if (y < d_yAlero(x) + 7) c = u_mezcla(c, hex('#1a1620'), 0.5); pset(x, y, c); }
  // el tejado: hierba, nieve que resbala y el alero con su canto de turba
  for (let x = 0; x < 99; x++) { const y0 = d_yCumbre(x), y1 = d_yAlero(x); for (let y = y0; y <= y1 + 3; y++) { const p = (y - y0) / Math.max(1, y1 - y0); let c = d_ton(D_VER, 0.6 - p * 0.18 + (d_n2(x * 0.09, y * 0.12, 49) - 0.5) * 0.9, x, y); const n = d_n(x * 0.05, y * 0.09, 50) + (p < 0.3 ? 0.16 : 0) - x * 0.001; if (n > 0.6) c = n < 0.63 ? D_NIE[0] : d_ton(D_NIE, 0.55 + n * 0.4 - p * 0.3, x, y); if (y > y1) c = y === y1 + 3 ? hex('#241a16') : D_TUR[h(x, y, 5) < 0.4 ? 1 : 2]; pset(x, y, c); }
    if (h(x, 1, 51) < 0.6) d_brizna(R, x, y0, 2 + Math.floor(h(x, 2, 51) * 3), (h(x, 3, 51) - 0.5) * 3, [D_VER[2], D_VER[4]]); if (h(x, 1, 52) < 0.6) R.linea(x, y1 + 3, x, y1 + 4 + Math.floor(h(x, 2, 52) * 3), D_VER[h(x, 3) < 0.5 ? 1 : 2]); }
  // la puerta: jambas y dintel de madera, el hueco en penumbra (un poste, paja y el calor del candil) y la hoja abierta
  rect(40, 111, 70, 150, D_MAD[0]); d_viga(R, 38, 110, 72, 115, 8); d_viga(R, 40, 116, 43, 150, 9); d_viga(R, 67, 116, 70, 150, 10);
  for (let y = 116; y <= 150; y++) for (let x = 44; x <= 66; x++) { const g = Math.exp(-Math.hypot(x - 57, y - 128) / 13), q = y > 143 ? 0.4 + d_pajas()[y * 320 + x] : d_piedra(x, y, 8, 6, 53) * 0.7; pset(x, y, u_mezcla(q < 0 ? hex('#1c1416') : d_ton(y > 143 ? D_HEN.slice(0, 4) : d_r('#2a2022', '#3a2c2a', '#4c3a32', '#604a3c'), q, x, y), hex('#ffa848'), Math.min(0.62, g * 0.7 * (d_b4(x, y) * 0.5 + 0.7)))); }
  rect(50, 116, 52, 146, hex('#33241e')); rect(50, 116, 50, 146, hex('#6e4c30'));
  for (let y = 114; y <= 151; y++) for (let x = 26; x <= 39; x++) { const j = (x - 26) % 5, dy = Math.round((39 - x) * 0.2); pset(x, y + dy, x === 26 || x === 39 || j === 4 || y === 151 ? D_MAD[0] : d_ton(D_MAD, d_veta(y, j / 5, 60 + ((x - 26) / 5 | 0)) + 0.1, x, y)); } for (const y of [121, 143]) { rect(27, y + 2, 39, y + 3, hex('#3a363e')); rect(27, y + 2, 38, y + 2, hex('#8a8690')); }
  // el ventanuco, la horca apoyada, el cubo y la leña de sauce
  rect(8, 116, 21, 126, D_MAD[1]); rect(8, 116, 21, 117, D_MAD[4]); rect(10, 119, 19, 125, hex('#1e1820')); rect(14, 119, 15, 125, D_MAD[2]); for (let x = 9; x < 21; x++) rect(x, 126 - Math.round(d_n(x * 0.4, 1, 3) * 2), x, 126, D_NIE[3]);
  d_palo(R, 80, 151, 86, 114, 1); for (const i of [-3, 0, 3]) { R.linea(87 + i, 114, 88 + i, 107, D_MAD[4]); } rect(83, 114, 91, 114, D_MAD[2]);
  for (let i = 0; i < 9; i++) { const x = 4 + (i % 4) * 5 + (i > 3 ? 2 : 0) + (i > 7 ? 5 : 0), y = 149 - Math.floor(i / 4) * 4; R.disco(x, y, 2.6, D_MAD[0]); R.disco(x, y, 1.9, D_MAD[4]); R.pset(x, y, D_MAD[2]); }
}

const d_mascAgua = (F, y0, y1, cols) => { const M = new Uint8Array(57600), S = new Set(cols); for (let y = y0; y <= y1; y++) for (let x = 0; x < 320; x++) if (S.has(F[y * 320 + x])) M[y * 320 + x] = 1; return M; };

const D_AVES = [[40, 40, 7, 0], [52, 44, 7, 1.1], [30, 46, 7, 2.3], [220, 54, -5, 3], [232, 51, -5, 4.2]];

function d_pradoGeneral(R, t, o) {
  R.copiar(d_cielo(R, 'primavera', D_CIEP, 84, 0.09)); d_sol(R, t, 218, 28, 9);
  d_nubes(R, t, [[210, 20, 62, 17, 7, 2.2], [96, 42, 40, 9, 8, 1.2], [10, 48, 52, 11, 9, 1.4]], D_NUB); d_aves(R, t, D_AVES, hex('#2e4460'));
  const F = d_buf(R, 'pradoG', () => d_pradoFijo(R)); d_pega(R, F); d_nubes(R, t, [[130, 30, 84, 19, 10, 3.6]], D_NUB);
  d_establoTapa(R, F);
  d_brillos(R, t, d_memo('mPradoG', () => d_mascAgua(F, 90, 112, D_AGUA)), 91, 110, 46, d_r('#c4e4ee', '#9accde', '#e8f6fa'), 3);
  d_tempano(R, 128, 100, 20, 9, t, 1); d_tempano(R, 196, 98, 12, 6, t, 2); d_tempano(R, 282, 103, 24, 11, t, 3); d_tempano(R, 240, 96, 8, 4, t, 4);
  // la granja lejana con su humo, una barca en la orilla y la gente
  R.rect(152, 103, 168, 107, D_TUR[2]); R.poligono([[149, 104], [155, 98], [166, 98], [171, 104]], (x, y) => D_VER[(x + y) % 3 + 1]); R.rect(159, 104, 161, 107, D_MAD[0]); d_humo(R, 163, 97, t);
  R.linea(252, 111, 266, 111, D_MAD[1]); R.linea(253, 112, 265, 112, D_MAD[0]); R.linea(250, 109, 252, 111, D_MAD[3]); R.linea(268, 109, 266, 111, D_MAD[3]); d_gente(R, 246, 115, t, hex('#a04a3a'), 1); d_gente(R, 272, 116, t, hex('#4a6a9a'), 2); d_gente(R, 176 + Math.sin(t * 0.25) * 8, 122, t, hex('#8a7a4a'), 3, 1);
  for (const [x, y, k] of [[146, 131, 1], [160, 136, 2], [207, 126, 3], [118, 134, 4]]) d_ovejita(R, x, y, t, k);
  // el regato de deshielo que corre
  for (let y = 110; y < 146; y++) { const p = (y - 106) / 40, cx = d_regato(y), w = 1 + p * 5; for (let x = Math.round(cx - w - 1); x <= cx + w + 1; x++) { if (x > 319) break; const b = x < cx - w || x > cx + w; R.pset(x, y, b ? hex('#5a5238') : d_ton(D_AGUA, 0.35 + d_n(x * 0.22, y * 0.8 - t * 5, 35) * 0.75, x, y)); } if ((y + Math.floor(t * 9)) % 7 === 0) R.rect(cx - w * 0.4, y, cx + w * 0.3, y, hex('#e8f6fa')); }
  // el alero gotea y salpica; la llama de dentro late; la hierba del tejado y del prado se mueve
  for (let i = 0; i < 9; i++) { const x = 4 + i * 11, u = (t * (0.7 + h(i, 1, 55) * 0.4) + h(i, 2, 55)) % 1, y0 = d_yAlero(x) + 6; if (x > 36 && x < 74) continue; if (u < 0.75) { const y = y0 + (u / 0.75) ** 2 * (150 - y0); R.rect(x, y - 1, x, y, hex('#d8f0fa')); } else { R.pset(x - 1 - (u > 0.87), 150, hex('#d8f0fa')); R.pset(x + 1 + (u > 0.87), 150, hex('#d8f0fa')); } }
  if (Math.sin(t * 8) + Math.sin(t * 13) > 0.3) for (let y = 122; y < 134; y++) for (let x = 52; x < 63; x++) R.pset(x, y, u_mezcla(R.pget(x, y), hex('#ffc46a'), 0.22 * Math.max(0, 1 - Math.hypot(x - 57, y - 128) / 7)));
  d_hilera(R, t, 142, 100, 319, 5, (x) => (Math.abs(x - d_regato(142)) < 9 ? 0 : 6), () => [D_VER[1], D_VER[4]], 1); d_hilera(R, t, 124, 100, 319, 7, (x) => (Math.abs(x - d_regato(124)) < 6 ? 0 : 4), () => [D_VER[1], D_VER[3]], 2);
  d_flores(R, t, d_memo('floG', () => { const l = []; for (let i = 0; i < 130; i++) { const x = 100 + h(i, 1, 57) * 218, y = 114 + h(i, 2, 57) * 31; if (Math.abs(x - d_regato(y)) > 9 && d_n(x * 0.04, y * 0.12, 59) > 0.42) l.push([Math.round(x), Math.round(y), 1 + Math.round((y - 110) / 12), i % 5 === 0 ? 2 : i % 3 ? 0 : 1, 0]); } return l.sort((a, b) => a[1] - b[1]); }));
  return { suelo: 156, libre: [70, 300], puerta: [44, 66, 150], horizonte: 90, sol: [218, 28], camino: [40, 319, 148, 163] };
}

// el tejado del establo otra vez, por delante de la nube baja
const d_establoTapa = (R, F) => { const B = R.buf; for (let y = 28; y < 104; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x; if (F[i]) B[i] = F[i]; } };

// el sol: disco con brillo y halo tramado que late
function d_sol(R, t, x, y, r, c = d_r('#fff2b8', '#fffbe4'), hal = hex('#e8f2dc')) { const g = r * 2.6 + Math.sin(t * 1.3) * 1.2; for (let j = -g; j <= g; j++) for (let i = -g; i <= g; i++) { const d = Math.hypot(i, j); if (d < g && 1 - (d - r) / (g - r) > d_b4(x + i | 0, y + j | 0) * 1.7 + 0.05) R.pset(x + i, y + j, hal); } R.disco(x, y, r, c[0]); R.disco(x - 1, y - 1, r - 2, c[1]); }

const d_matasD = (k, n, x0, x1, y0) => d_memo('md' + k, () => { const l = []; for (let i = 0; i < n; i++) l.push([Math.round(x0 + h(i, 1, k) * (x1 - x0)), y0 + Math.round(h(i, 2, k) * (180 - y0)), 5 + Math.round(h(i, 3, k) * 4), i % 6 === 0 ? 2 : i % 2, 1]); return l.sort((a, b) => a[1] - b[1]); });

const d_pradoGeneralD = (R, t) => { d_hilera(R, t, 179, 0, 319, 3, (x) => 6 + d_n(x * 0.05, 1, 58) * 6, (x, i) => [D_VER[0], D_VER[1 + i % 2], D_VER[3 + i % 3]], 3); d_flores(R, t, d_matasD(58, 16, 4, 316, 176)); };

// — 'prado' · cerca: la vaca ya en la hierba ———————————————————————————————————————————————————————————————————
const d_bPC = (x) => 112 - Math.max(0, x - 170) * 0.075 + d_n(x * 0.03, 1, 82) * 4;

function d_pradoCFijo(R) {
  const { pset, rect } = R;
  // un monte grande a la izquierda y la pared del fiordo a la derecha
  d_sierra(R, 0, 319, 98, (x) => 32 + Math.abs(x - 92) * (x < 92 ? 0.42 : 0.34) + (0.5 - d_cresta(x * 0.03, 83)) * 26 - (x > 210 ? (x - 210) * 0.12 : 0), d_r('#46607e', '#587692', '#7490a8'), d_r('#86aecf', '#b0cee3', '#dae8f1', '#ffffff'), 0.9, 83);
  d_sierra(R, 150, 319, 100, (x) => 98 - Math.max(0, x - 168) * 0.22 - (d_n2(x * 0.04, 1, 84)) * 12, d_r('#4a5a5c', '#5e7268', '#7a8e74', '#98a684'), d_r('#c4d8e4', '#eef5fa'), 0.12, 84);
  d_aguaFija(R, 98, 120, 0, 319, D_AGUA);
  d_cesped(R, d_bPC, D_VER, 85, 1300, 0.06);
  for (let y = 112; y < 180; y++) for (let x = 0; x < 320; x++) { if (y < d_bPC(x) + 3) continue; const f = (a, b) => d_n(a * 0.02, b * 0.08, 86) * 0.75 + d_n(a * 0.08, b * 0.24, 87) * 0.25 + (b < 135 ? 0.05 : -0.06), v = f(x, y); if (v > 0.66 && y < 152) pset(x, y, f(x, y + 1) <= 0.66 ? D_NIE[0] : f(x, y - 1) <= 0.66 ? D_NIE[4] : d_ton(D_NIE, 0.66 + (v - 0.66) * 2 + (d_n(x * 0.12, y * 0.3, 30) - 0.5) * 0.5, x, y)); else if (v > 0.63) pset(x, y, D_VER[h(x, y) < 0.5 ? 0 : 1]); }
  // el establo lejos, a la derecha, con su tejado de hierba; una cerca de piedra
  const bx = 226, by = 118; for (let x = -12; x <= 42; x++) { for (let y = 0; y < 15; y++) { const q = d_piedra(bx + x, by - y, 6, 4, 88); pset(bx + x, by - y, q < 0 ? D_TUR[0] : d_ton(y > 7 ? D_TUR : D_PIE, q, x, y)); } const t0 = 13 + Math.round(13 * Math.pow(1 - Math.pow(Math.abs(x - 15) / 29, 3), 0.7)); for (let y = 13; y < t0; y++) pset(bx + x, by - y, d_n(x * 0.12, y * 0.2, 89) > 0.68 ? D_NIE[3] : d_ton(D_VER, 0.3 + (y - 13) / 14 * 0.5 + (h(x, y) - 0.5) * 0.4, x, y)); }
  rect(bx + 9, by - 12, bx + 17, by, D_MAD[0]); rect(bx + 9, by - 12, bx + 17, by - 11, D_MAD[4]); rect(bx + 11, by - 9, bx + 15, by, hex('#c8803a')); rect(bx - 12, by + 1, bx + 42, by + 2, D_VER[0]);
  for (let x = 0; x < 212; x++) { const yb = 126 + Math.round(Math.sin(x * 0.03) * 2), al = 6 + Math.round(d_n(x * 0.2, 1, 90) * 3); if (x > 118 && x < 134) continue; for (let y = 0; y < al; y++) { const q = d_piedra(x, yb - y + 500, 7, 4, 91); pset(x, yb - y, q < 0 ? D_PIE[0] : d_ton(D_PIE, q + 0.1, x, y)); } pset(x, yb + 1, D_VER[0]); }
  for (const [x, y, w, a, k] of [[12, 150, 22, 11, 11], [282, 158, 26, 13, 12], [196, 138, 12, 6, 13]]) d_pena(R, x, y, w, a, k);
}

// la vaca de costado que pace (cruz a 24 px del suelo): x el centro, y las pezuñas; mira a la derecha
function d_vacaPasto(R, x, y, t) {
  const K = hex('#2a1816'), PAR = d_r('#4a261a', '#6e3a22', '#92522e', '#b06c3e', '#cc8a54', '#e2ac78'), BLA = d_r('#9a8c84', '#c0b4a6', '#dfd6c8', '#f4eee2', '#ffffff'), HOC = d_r('#a06a66', '#cc9a90', '#ecc4b4'), CUE = d_r('#8a7c60', '#cabb94', '#f0e6c8');
  const c = t % 6.4, sube = d_c01((c - 3.4) / 0.6) * (1 - d_c01((c - 5.6) / 0.6)), s = sube * sube * (3 - 2 * sube), mas = Math.sin(t * 8) * (s > 0.8 ? 1 : 0.6), re = Math.sin(t * 1.8) * 0.5;
  for (let i = -26; i <= 38; i++) for (let j = 0; j < 4; j++) if (d_b4(x + i, y + j) > Math.abs((i - 5) / 34) ** 2 * 0.9 + j * 0.1) R.pset(x + i, y + j, D_VER[0]);
  // el rabo con su borla, que se menea
  const w = Math.sin(t * 3.4) * 7 + Math.sin(t * 5.3) * 2; let px = x - 22, py = y - 23; for (let i = 0; i <= 14; i++) { const u = i / 14, X = Math.round(x - 22 - Math.sin(u * 2.4) * 4 - w * u * u * 0.8), Y = Math.round(y - 23 + u * 17 - Math.abs(w) * u * 0.5); R.linea(px, py, X, Y, PAR[1]); R.linea(px + 1, py, X + 1, Y, PAR[3]); px = X; py = Y; } R.disco(px, py + 1, 2.6, K); R.disco(px, py + 1, 1.8, BLA[2]);
  // patas del lado de allá, ubre, patas de acá
  const pata = (X, a, cols, luz) => { for (let j = 0; j <= a; j++) { const g = j > a - 4 ? 2 : j < 4 ? 1 : 1; for (let i = -g - 1; i <= g + 1; i++) R.pset(X + i, y - j, Math.abs(i) === g + 1 ? K : j < 2 ? hex('#3a2c2a') : j === 2 ? BLA[2] : d_ton(cols, 0.62 - i * 0.16 + luz, X + i, j)); } };
  pata(x - 11, 11, PAR, -0.4); pata(x + 11, 11, PAR, -0.4); d_vols(R, [[x - 9, y - 9, 5, 4, HOC, { pelo: 0.08 }]], K);
  const cabX = lerp(x + 35, x + 33, s), cabY = lerp(y - 5, y - 27, s), cuX = (x + 17 + cabX) / 2 - 1, cuY = (y - 18 + cabY) / 2 + lerp(-1, 1, s);
  const man = (k, u0) => (a, b) => (d_n(a * 0.13 + u0, b * 0.15, k) > 0.56 ? BLA : null);
  d_vols(R, [[x - 3, y - 17 - re * 0.5, 20, 9 + re * 0.4, PAR, { sem: 1, mancha: man(92, 3) }], [x - 15, y - 17, 9, 9, PAR, { sem: 2 }], [x + 13, y - 17, 9, 10, PAR, { sem: 3, mancha: man(93, 9) }], [cuX, cuY, 8, 7, PAR, { sem: 4 }], [(cuX + cabX) / 2, (cuY + cabY) / 2, 6.5, 5.5, PAR, { sem: 5 }]], K);
  pata(x - 17, 12, PAR, 0.05); pata(x + 17, 12, PAR, 0.05);
  // la cabeza: baja al pasto o alta con la hierba en la boca; oreja, cuerno, ojo contento
  const hx = Math.round(cabX), hy = Math.round(cabY), mo = s > 0.5 ? [hx + 7, hy + 2] : [hx + 4, hy + 4];
  d_vols(R, [[hx, hy, 6.4, 5, PAR, { sem: 6, mancha: (a) => (a > 1 && a < 5 ? BLA : null) }], [mo[0], mo[1] + (mas > 0.4 ? 1 : 0), 4, 3.2, HOC, { pelo: 0.08 }]], K);
  const or = (t % 2.3) < 0.3 ? Math.round(Math.sin(t * 28) * 2) : 0; R.poligono([[hx - 4, hy - 3], [hx - 11, hy - 5 + or], [hx - 10, hy - 1 + or], [hx - 4, hy]], PAR[1]); R.linea(hx - 9, hy - 3 + or, hx - 5, hy - 2, HOC[1]); R.linea(hx - 1, hy - 5, hx + 1, hy - 9, CUE[1]); R.linea(hx, hy - 5, hx + 2, hy - 9, CUE[2]); R.pset(hx + 2, hy - 10, CUE[0]);
  R.pset(hx + 1, hy - 1, K); R.pset(hx + 2, hy - 2, K); R.pset(hx + 3, hy - 1, K); R.pset(mo[0] + 2, mo[1] - 1, HOC[0]); R.linea(mo[0] - 1, mo[1] + 2, mo[0] + 2, mo[1] + 2, HOC[0]);
  if (s > 0.3) for (let i = 0; i < 6; i++) { const a = (h(i, 1, 94) - 0.5) * 9 + mas; R.linea(mo[0], mo[1] + 2, mo[0] + a, mo[1] + 5 + i % 3, D_VER[3 + i % 3]); if (i === 2) R.pset(mo[0] + a, mo[1] + 7, D_FLO[0][1]); }
  return { cabeza: [hx, hy], boca: mo };
}

// una mariposa que revolotea
function d_mariposa(R, x, y, t, c, k) { const X = Math.round(x + Math.sin(t * 0.9 + k) * 22 + Math.sin(t * 2.3 + k) * 5), Y = Math.round(y + Math.sin(t * 1.7 + k * 2) * 8 + Math.sin(t * 5 + k) * 2), a = Math.sin(t * 16 + k) > 0 ? 2 : 1; R.pset(X, Y, C.k); R.pset(X, Y + 1, C.k); for (let i = 1; i <= a; i++) { R.pset(X - i, Y - i + 1, c); R.pset(X + i, Y - i + 1, c); R.pset(X - i, Y + 1, c); R.pset(X + i, Y + 1, c); } }

function d_pradoCerca(R, t, o) {
  R.copiar(d_cielo(R, 'primavera2', D_CIEP, 92, 0.09)); d_sol(R, t, 200, 24, 8);
  d_nubes(R, t, [[176, 40, 70, 18, 17, 2.0], [250, 52, 46, 11, 18, 1.1], [30, 24, 58, 13, 19, 1.5]], D_NUB); d_aves(R, t, [[250, 58, -6, 0], [262, 62, -6, 1.4], [272, 57, -6, 2.6]], hex('#2e4460'));
  const F = d_buf(R, 'pradoC', () => d_pradoCFijo(R)); d_pega(R, F);
  d_brillos(R, t, d_memo('mPradoC', () => d_mascAgua(F, 98, 118, D_AGUA)), 99, 116, 50, d_r('#c4e4ee', '#9accde', '#e8f6fa'), 5);
  d_tempano(R, 22, 107, 34, 17, t, 11); d_tempano(R, 78, 103, 14, 7, t, 12); d_tempano(R, 140, 106, 22, 10, t, 13); d_humo(R, 250, 91, t, 8);
  // la familia lejos, que saluda junto al establo, y las ovejas tras la cerca
  d_gente(R, 247, 122, t, hex('#a04a3a'), 1); d_gente(R, 254, 123, t, hex('#4a6a9a'), 2); d_gente(R, 261, 121, t, hex('#c0a050'), 3); for (const [x, y, k] of [[176, 133, 1], [194, 136, 2], [120, 131, 3], [24, 137, 4]]) d_ovejita(R, x, y, t, k);
  for (const [y, a, k] of [[134, 5, 1], [144, 7, 2], [153, 8, 3]]) d_hilera(R, t, y, 0, 319, 5, (x) => a * (0.5 + d_n(x * 0.04, y, 95) * 0.9), (x, i) => [D_VER[1], D_VER[2 + i % 2], D_VER[4 + i % 2]], k);
  d_flores(R, t, d_memo('floC', () => { const l = []; for (let i = 0; i < 170; i++) { const y = 124 + Math.pow(h(i, 2, 96), 0.8) * 34; if (d_n(h(i, 1, 96) * 318 * 0.035, y * 0.1, 59) > 0.52) l.push([Math.round(h(i, 1, 96) * 318), Math.round(y), Math.round(1 + (y - 118) / 8), i % 7 === 0 ? 2 : i % 3 ? 0 : 1, y > 140 ? 1 : 0]); } return l.sort((a, b) => a[1] - b[1]); }));
  let v = null; if (o.vaca !== false) v = d_vacaPasto(R, Math.round(o.vacaX ?? 160), 168, t);
  return { suelo: 164, libre: [[30, 125], [205, 275]], vaca: [Math.round(o.vacaX ?? 160), 168], cabeza: v?.cabeza, horizonte: 98, sol: [200, 24] };
}

const d_pradoCercaD = (R, t) => { d_hilera(R, t, 174, 0, 319, 4, (x) => 5 + d_n(x * 0.05, 1, 98) * 5, (x, i) => [D_VER[0], D_VER[2 + i % 2], D_VER[4]], 5); d_hilera(R, t, 181, 0, 319, 3, (x) => 9 + d_n(x * 0.04, 1, 99) * 7, (x, i) => [D_VER[0], D_VER[1 + i % 2], D_VER[3 + i % 3]], 6); d_flores(R, t, d_matasD(98, 24, 2, 318, 174)); d_mariposa(R, 96, 128, t, hex('#ffd84a'), 0); d_mariposa(R, 232, 134, t, hex('#ffffff'), 2.2); };

// — 'seco' · general: el mismo prado, año tras año ————————————————————————————————————————————————————————————
const D_VERANO = d_r('#3c8ad0', '#5aa4de', '#7abce8', '#9ed0ee', '#c0e2f0'), D_SECO_C = d_r('#8aa8b8', '#a4b8b8', '#c0c8b4', '#d8d4b0', '#e8deb8');

const d_bS = (x) => 104 + Math.max(0, 90 - x) * 0.05 + d_n(x * 0.03, 1, 112) * 4;

const d_arroyo = (y) => 128 - (y - 104) * 1.5 + Math.sin((y - 104) * 0.13) * 15, d_arroyoW = (y) => 2 + (y - 104) * 0.27;

const d_tapaS = (x, y) => y >= 105 && Math.abs(x - d_arroyo(y)) < d_arroyoW(y) + 3;

// la tierra agrietada: junta de celdas en perspectiva (true en la grieta)
const d_grieta = (x, y, hor, w, k) => { const p = (y - hor) / (180 - hor); return d_piedra((x - 160) / (0.6 + p * 0.55) + (d_n(x * 0.12, y * 0.2, k) - 0.5) * 9, (y - hor) * (1.8 - p * 0.8) + (d_n(x * 0.1, y * 0.2, k + 1) - 0.5) * 8, w, w * 0.62, k) < 0; };

function d_secoFijo(R, seco) {
  const { pset, rect } = R, COLS = seco ? D_SEC : D_VER;
  d_sierra(R, 0, 319, 88, (x) => 76 - d_cresta(x * 0.012, 113) * 38 + Math.max(0, x - 250) * 0.2, seco ? d_r('#6e7480', '#8a8c90', '#a6a49e') : d_r('#506a88', '#64809c', '#8098ae'), d_r('#a0bcd0', '#c6dae6', '#eaf2f6'), seco ? 0.1 : 0.42, 113);
  d_sierra(R, 0, 319, 90, (x) => 88 - Math.max(0, d_n2(x * 0.024, 1, 114) - 0.25) * 22, seco ? d_r('#7a6c4c', '#96845a', '#b09c6c') : d_r('#3a5c4c', '#4e7656', '#6c9462', '#8aac72'), d_r('#ffffff'), -2, 114);
  d_aguaFija(R, 88, 112, 0, 319, D_AGUA);
  d_cesped(R, d_bS, COLS, 115, seco ? 420 : 1300, seco ? 0.1 : 0.02);
  if (seco) for (let y = 108; y < 180; y++) for (let x = 0; x < 320; x++) { if (y < d_bS(x) + 3) continue; const v = d_n(x * 0.03, y * 0.09, 116); if (v > 0.5 && d_grieta(x, y, 96, 13, 117)) pset(x, y, D_SEC[0]); else if (v > 0.56) pset(x, y, d_ton(d_r('#8a7048', '#a48858', '#bca06c', '#d0b680'), 0.3 + d_n2(x * 0.1, y * 0.2, 118) * 0.7, x, y)); }
  // la granja lejana, peñas y la cerca de piedra del fondo
  for (let x = 200; x < 320; x++) { const yb = 121 + Math.round((x - 200) * 0.05), al = 5 + Math.round(d_n(x * 0.2, 1, 119) * 3); for (let y = 0; y < al; y++) { const q = d_piedra(x, yb - y + 400, 7, 4, 120); pset(x, yb - y, q < 0 ? D_PIE[0] : d_ton(D_PIE, q + 0.12, x, y)); } pset(x, yb + 1, COLS[0]); }
  for (let x = -10; x <= 30; x++) { for (let y = 0; y < 9; y++) { const q = d_piedra(36 + x, y, 5, 3, 121); pset(36 + x, 116 - y, q < 0 ? D_TUR[0] : d_ton(D_TUR, q, x, y)); } const a = 9 + Math.round(9 * Math.pow(1 - Math.pow(Math.abs(x - 10) / 21, 3), 0.7)); for (let y = 8; y < a; y++) pset(36 + x, 116 - y, d_ton(COLS, 0.35 + (y - 8) / 12 + (h(x, y) - 0.5) * 0.4, x, y)); } rect(44, 109, 48, 116, D_MAD[0]); rect(44, 109, 48, 109, D_MAD[4]);
  for (const [x, y, w, a, k] of [[176, 122, 13, 7, 21], [286, 158, 22, 11, 22], [88, 134, 11, 6, 23]]) d_pena(R, x, y, w, a, k);
}

// mezcla dos búferes fijos a manchas según s (0: el primero; 1: el segundo)
function d_funde(R, A, Z, s, k) { const N = d_memo('man' + k, () => { const m = new Float32Array(57600); for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) m[y * 320 + x] = d_c01((d_n2(x * 0.03, y * 0.08, 130) - 0.2) * 1.5) * 0.8 + d_b4(x, y) * 0.2; return m; }), B = R.buf;
  for (let i = 0; i < 57600; i++) { const a = A[i], z = Z[i]; if (!a && !z) continue; if (s <= 0 || !z) { if (a) B[i] = a; continue; } if (s >= 1 || !a) { B[i] = z; continue; } const u = (s * 1.35 - N[i]) / 0.35; B[i] = u <= 0 ? a : u >= 1 ? z : u_mezcla(a, z, Math.round(u * 4) / 4); } }

function d_cieloSeco(R, s) { const A = d_cielo(R, 'verano', D_VERANO, 92, 0.09), Z = d_cielo(R, 'seco', D_SECO_C, 92, 0.05), B = R.buf; for (let i = 0; i < 320 * 124; i++) B[i] = s <= 0 ? A[i] : s >= 1 ? Z[i] : u_mezcla(A[i], Z[i], s); }

// los colores de una brizna según lo seco que está su sitio
const D_BRI = [[D_VER[0], D_VER[2], D_VER[4]], [D_VER[1], D_VER[3], D_VER[5]], [hex('#5a6a34'), hex('#8e9444'), hex('#bcb45a')], [D_SEC[0], D_SEC[2], D_SEC[4]], [D_SEC[1], D_SEC[3], D_SEC[5]]];

const d_colBri = (s) => (x, i) => { const v = s * 1.5 - d_n(x * 0.035, 2, 131) * 0.5; return D_BRI[v < 0.35 ? i % 2 : v < 0.6 ? 2 : 3 + i % 2]; };

// el segador del fondo (10 px) que mueve la guadaña
function d_segador(R, x, y, t, c, k) { const m = d_gente(R, x, y, t, c, k), a = Math.sin(t * 2.2 + k) * 0.9; R.linea(x + 1, y - 4, x + 7 + a * 3, y - 1, D_MAD[4]); R.linea(x + 7 + a * 3, y - 1, x + 11 + a * 4, y, hex('#dfe6ea')); return m; }

function d_secoGeneral(R, t, o) {
  const s = d_c01(o.seco ?? 0); d_cieloSeco(R, s); d_sol(R, t, 244, 26, Math.round(lerp(8, 11, s)), s > 0.5 ? d_r('#fff0a0', '#fffce0') : undefined, s > 0.5 ? hex('#f4ecc4') : undefined);
  d_nubes(R, t, s < 0.5 ? [[60, 38, 48, 11, 27, 1.3], [170, 50, 40, 9, 28, 0.9], [270, 46, 54, 12, 29, 1.6]] : [[170, 54, 38, 6, 28, 0.9]], D_NUB);
  // la nube de lluvia que pasa de largo, con su cortina de agua sobre el fiordo
  const un = d_c01(o.nube ?? ((t * 0.075 + 0.22) % 1)), nx = Math.round(lerp(-110, 330, un)), nw = 100;
  const A = d_buf(R, 'secoG0', () => d_secoFijo(R, 0)), Z = d_buf(R, 'secoG1', () => d_secoFijo(R, 1)); d_funde(R, A, Z, s, 'G');
  d_brillos(R, t, d_memo('mSecoG', () => d_mascAgua(A, 88, 108, D_AGUA)), 89, 106, 44, d_r('#c4e4ee', '#9accde', '#e8f6fa'), 7); d_tempano(R, 208, 97, 14, 6, t, 21); d_tempano(R, 96, 95, 10, 5, t, 22); d_humo(R, 52, 98, t, 8);
  R.recorte([0, 20, 319, 101]); for (let i = 0; i < 130; i++) { const x = nx + 12 + h(i, 1, 132) * (nw - 18), u = (h(i, 2, 132) + t * 1.1) % 1, y = 50 + u * 50; if (h(i, 3, 132) < 1 - s * 0.4) R.linea(x - u * 9, y, x - u * 9 - 1, y + 5, i % 3 ? hex('#4e6c8c') : hex('#c4dcea')); }
  for (const [px, py, l] of d_nubeSp(nw, 30, 26)) R.pset(nx + px, 24 + py, d_ton(d_r('#3e4c64', '#55667f', '#73869d', '#a0b0c0', '#d8e2ea'), l * 0.95, px + 48, py + 40, 0.9)); R.recorte(null);
  // el arroyo: el cauce (piedras y barro agrietado) y el agua que queda
  for (let y = 105; y < 180; y++) { const cx = d_arroyo(y), w = d_arroyoW(y), wa = w * lerp(0.92, 0.1, s) + 0.4; for (let x = Math.max(0, Math.round(cx - w - 2)); x <= cx + w + 2; x++) { const d = Math.abs(x - cx - Math.sin(y * 0.4) * w * 0.12 * s), q = d_piedra(x, y * 1.6, 7, 5, 122); let c;
        if (d > w) c = d_ton(s > 0.5 ? D_SEC : D_VER, 0.1 + h(x, y) * 0.3, x, y); else if (d < wa) c = d_ton(s > 0.75 ? D_AGUA.slice(1) : D_AGUA, 0.3 + d_n(x * 0.16, y * 0.5 - t * 4, 123) * 0.85 - (d > wa - 1 ? 0.25 : 0), x, y); else c = q < 0 ? hex('#5a4630') : h(Math.floor(x / 5), Math.floor(y / 3), 124) < 0.25 ? d_ton(D_PIE, q + 0.1, x, y) : d_ton(d_r('#8a7048', '#a48858', '#bca06c', '#cdb27c'), q * 0.7 + 0.2, x, y); R.pset(x, y, c); }
    if ((y + Math.floor(t * 8)) % 9 === 0 && wa > 1.5) R.rect(cx - wa * 0.5, y, cx + wa * 0.2, y, hex('#eef9fc')); }
  // la vida: segadores, ovejas; con la sequía quedan menos
  d_segador(R, 150, 116, t, hex('#a04a3a'), 1); if (s < 0.7) d_segador(R, 166, 119, t, hex('#4a6a9a'), 2); if (s < 0.4) d_segador(R, 184, 116, t, hex('#c0a050'), 3); for (const [x, y, k, m] of [[222, 131, 1, 1], [240, 134, 2, 0.6], [256, 130, 3, 0.35], [204, 135, 4, 0.8]]) if (s <= m) d_ovejita(R, x, y, t, k);
  // las hileras de hierba: altas y espesas, o ralas y cortas
  const col = d_colBri(s); for (const [y, a, k] of [[118, 4, 1], [126, 5, 2], [134, 7, 3], [142, 9, 4], [150, 10, 5]]) d_hilera(R, t, y, 0, 319, lerp(2.6, 9, s), (x) => (d_tapaS(x, y) || (k === 5 && x > 204 && x < 268) ? 0 : a * lerp(1, 0.32, s) * (0.7 + d_n(x * 0.05, y, 125) * 0.6)), col, k);
  if (s < 0.75) d_flores(R, t, d_memo('floS', () => { const l = []; for (let i = 0; i < 120; i++) { const x = Math.round(h(i, 1, 126) * 318), y = Math.round(116 + h(i, 2, 126) * 34); if (!d_tapaS(x, y) && d_n(x * 0.04, y * 0.12, 59) > 0.48) l.push([x, y, 4 + Math.round((y - 110) / 6), i % 4 === 0 ? 2 : i % 2, y > 140 ? 1 : 0, h(i, 3, 126)]); } return l.sort((a, b) => a[1] - b[1]); }).filter((f) => f[5] > s * 1.3));
  // el montón de heno con su rastrillo; la estaca marca hasta dónde llegaba
  const a = lerp(46, 9, s), w = lerp(27, 15, s); d_palo(R, 270, 150, 271, 100, 2); R.rect(267, 103, 275, 105, C.lonaR); R.rect(267, 105, 275, 105, hex('#7a2c24')); d_heno(R, t, 236, 150, w, a, 9); d_palo(R, 286, 153, 274, 112, 1); R.rect(268, 108, 282, 111, D_MAD[0]); R.rect(268, 108, 281, 109, D_MAD[4]); for (let i = 0; i < 14; i += 3) R.rect(268 + i, 105, 268 + i, 107, D_MAD[3]); // el rastrillo, apoyado en la estaca
  return { suelo: 156, libre: [70, 205], heno: [236, 150], henoAlto: Math.round(a), henoAncho: Math.round(w), nube: [nx + nw / 2, 38], sol: [244, 26], arroyo: [Math.round(d_arroyo(156)), Math.round(d_arroyoW(156))], horizonte: 88 };
}

const d_secoGeneralD = (R, t, o) => { const s = d_c01(o.seco ?? 0), col = d_colBri(s); for (const [y, a, k] of [[166, 9, 6], [180, 15, 7]]) d_hilera(R, t, y, 0, 319, lerp(2.4, 9, s), (x) => (d_tapaS(x, y) ? 0 : a * lerp(1, 0.3, s) * (0.7 + d_n(x * 0.05, y, 125) * 0.6)), col, k); if (s < 0.6) d_flores(R, t, d_matasD(127, 18, 40, 316, 176).filter((f, i) => i / 18 > s * 1.6 && !d_tapaS(f[0], f[1]))); };

// — 'seco' · cerca: la tierra y la guadaña ———————————————————————————————————————————————————————————————————————
function d_secoCFijo(R, seco) {
  const { pset } = R, COLS = seco ? D_SEC : D_VER;
  d_sierra(R, 0, 319, 84, (x) => 80 - d_cresta(x * 0.011, 141) * 36, seco ? d_r('#8a8c90', '#a4a49e', '#b8b4a6') : d_r('#6482a0', '#7a98b2', '#92aec2'), d_r('#b4cad8', '#d4e4ec', '#f0f6f8'), seco ? 0.1 : 0.4, 141);
  d_aguaFija(R, 84, 98, 0, 319, D_AGUA);
  for (let x = 0; x < 320; x++) for (let y = Math.round(94 + d_n(x * 0.03, 1, 142) * 3); y < 180; y++) { // la tierra: hierba de fondo o suelo que se agrieta
    const p = (y - 94) / 86; let c = d_ton(COLS, 0.4 + (d_n2(x * 0.02, y * 0.07, 143) - 0.5) * 0.7 + (h(x, y, 144) - 0.5) * 0.25, x, y);
    if (y > 116) { const T0 = seco ? d_r('#7a6040', '#94784e', '#ae9060', '#c4a874', '#d8be8a') : d_r('#33281e', '#453526', '#584430', '#6c563c'), ma = d_n2(x * 0.022, y * 0.06, 158), q = seco ? d_piedra((x - 160) / (0.65 + p * 0.5) + (d_n2(x * 0.1, y * 0.16, 159) - 0.5) * 16, (y - 94) * (1.75 - p * 0.75) + (d_n2(x * 0.09, y * 0.16, 160) - 0.5) * 13, 21, 14, 145) : 0; c = seco ? (ma < 0.42 + (h(x, y, 161) - 0.5) * 0.08 ? d_ton(D_SEC, 0.28 + d_n2(x * 0.3, y * 0.4, 162) * 0.55, x, y) : q < 0 ? hex('#3e2e22') : d_ton(T0, 0.5 + (q - 0.5) * 0.35 + (d_n2(x * 0.09, y * 0.16, 146) - 0.5) * 0.75, x, y)) : d_ton(T0, 0.2 + d_n2(x * 0.13, y * 0.24, 147) * 0.75, x, y); if (y < 119) c = COLS[0]; }
    pset(x, y, c); }
  if (seco) { for (let i = 0; i < 190; i++) { const x = Math.floor(h(i, 1, 163) * 320), y = 122 + Math.floor(i / 190 * 56), a = 2 + Math.floor(h(i, 2, 163) * 3); if (d_n2(x * 0.022, y * 0.06, 158) > 0.52) continue; for (let j = -2; j <= 2; j++) d_brizna(R, x + j, y, a - Math.abs(j >> 1), j * 1.1, [D_SEC[0], j % 2 ? D_SEC[2] : D_SEC[4], D_SEC[5]]); } }
  if (seco) for (let i = 0; i < 70; i++) { const x = Math.floor(h(i, 1, 148) * 320), y = 124 + Math.floor(h(i, 2, 148) * 54); R.linea(x, y, x + 4 + i % 4, y + (i % 3) - 1, D_SEC[3 + i % 3]); } else for (let i = 0; i < 40; i++) { const x = Math.floor(h(i, 1, 149) * 320), y = 124 + Math.floor(h(i, 2, 149) * 54); R.disco(x, y, 1 + i % 2, D_PIE[2 + i % 3]); }
  // la cerca de piedra, de lado a lado, con sus losas de remate
  for (let x = 0; x < 320; x++) { const yb = 121, al = 20 + Math.round(d_n(x * 0.07, 1, 150) * 5); for (let y = 0; y < al; y++) { const q = d_piedra(x, yb - y + 300, 15, 8, 151); let c = q < 0 ? D_PIE[0] : d_ton(D_PIE, q + (y > al - 3 ? 0.25 : 0.06), x, y); if (h(x >> 1, y >> 1, 152) < 0.07) c = hex('#c0a050'); else if (!seco && h(x >> 2, y >> 1, 153) < 0.12) c = D_MUS[1]; pset(x, yb - y, c); } for (let j = 1; j < 4; j++) if (d_b4(x, j) > j * 0.25) pset(x, yb + j, hex('#2c241e')); }
}

// la guadaña: mango largo con dos agarres, la hoja curva con filo; apoyada en la cerca. (x, y) el pie del mango, l el largo
function d_guadana(R, x, y, l, t) {
  const x1 = x + l * 0.42, y1 = y - l; for (let i = 0; i < 8; i++) R.pset(x - 3 + i, y + 1, hex('#2a201a'));
  for (let i = 0; i <= l; i++) { const u = i / l, X = Math.round(x + (x1 - x) * u + Math.sin(u * Math.PI) * l * 0.045), Y = Math.round(y - i); const g = l > 50 ? 3 : 2; for (let j = -1; j <= g; j++) R.pset(X + j, Y, j < 0 || j === g ? D_MAD[0] : j === 0 ? D_MAD[5] : D_MAD[h(i >> 2, j, 7) < 0.3 ? 2 : 4]); }
  for (const [u, s] of [[0.42, -1], [0.66, 1]]) { const X = Math.round(x + (x1 - x) * u + Math.sin(u * Math.PI) * l * 0.045), Y = Math.round(y - l * u), g = Math.round(l * 0.11); R.rect(Math.min(X, X + s * g), Y - 1, Math.max(X, X + s * g), Y + 1, D_MAD[0]); R.rect(Math.min(X, X + s * (g - 1)), Y - 1, Math.max(X, X + s * (g - 1)), Y, D_MAD[4]); }
  // la hoja: del extremo hacia la izquierda, curva hacia abajo
  const L = l * 0.62; for (let i = 0; i <= L; i++) { const u = i / L, X = Math.round(x1 + 2 - i), yc = y1 - Math.sin(u * 1.9) * l * 0.1 + u * u * l * 0.2, g = Math.max(1, l * 0.085 * (1 - u * u)); for (let j = -1; j <= g + 1; j++) R.pset(X, Math.round(yc + j), j < 0 || j > g ? hex('#2a2c34') : j < 1 ? hex('#6a727c') : j < g * 0.55 ? hex('#98a4ae') : hex('#d4dee4')); }
  const b = (t * 0.35) % 1.6; if (b < 1) { const i = L * (1 - b), u = i / L, X = Math.round(x1 + 2 - i), Y = Math.round(y1 - Math.sin(u * 1.9) * l * 0.1 + u * u * l * 0.2 + l * 0.06); R.rect(X - 3, Y, X + 3, Y, hex('#ffffff')); R.rect(X - 1, Y - 1, X + 1, Y - 1, hex('#ffffff')); }
  R.rect(Math.round(x1 - 3), Math.round(y1), Math.round(x1 + 5), Math.round(y1 + 6), hex('#2a2c34')); R.rect(Math.round(x1 - 2), Math.round(y1 + 1), Math.round(x1 + 4), Math.round(y1 + 2), hex('#98a4ae')); R.rect(Math.round(x1 - 2), Math.round(y1 + 4), Math.round(x1 + 4), Math.round(y1 + 5), hex('#c0a878'));
  return [Math.round(x + (x1 - x) * 0.42), Math.round(y - l * 0.42)];
}

const d_altoS = (o) => { const e = o.escala ?? 2, s = d_c01(o.seco ?? 0); return lerp(13.5 * e, 2.2 * e, Math.pow(s, 0.85)); };   // de la cintura de Atom a menos que el zapato

function d_secoCerca(R, t, o) {
  const s = d_c01(o.seco ?? 0), e = o.escala ?? 2, al = d_altoS(o), col = d_colBri(s); d_cieloSeco(R, s); d_sol(R, t, 218, 28, Math.round(lerp(9, 12, s)), s > 0.5 ? d_r('#fff0a0', '#fffce0') : undefined, s > 0.5 ? hex('#f4ecc4') : undefined);
  d_nubes(R, t, s < 0.5 ? [[60, 30, 70, 17, 37, 2.6], [180, 50, 48, 11, 38, 1.3], [270, 56, 40, 8, 39, 1]] : [[190, 58, 40, 6, 38, 1.2], [60, 46, 60, 7, 37, 2]], D_NUB); d_aves(R, t, [[120, 52, 6, 0], [131, 56, 6, 1.2], [110, 57, 6, 2.2]], hex('#3a4a5c'));
  const A = d_buf(R, 'secoC0', () => d_secoCFijo(R, 0)), Z = d_buf(R, 'secoC1', () => d_secoCFijo(R, 1)); d_funde(R, A, Z, s, 'C');
  d_brillos(R, t, d_memo('mSecoC', () => d_mascAgua(A, 84, 94, D_AGUA)), 85, 93, 34, d_r('#c4e4ee', '#9accde', '#e8f6fa'), 8); d_tempano(R, 66, 90, 18, 8, t, 31); d_tempano(R, 176, 89, 12, 6, t, 32);
  // la hierba de detrás, en hileras; con la sequía quedan matojos
  const hil = (y, k, f) => d_hilera(R, t, y, -4, 322, lerp(2.2, 11, s), (x) => al * f * (0.72 + d_n(x * 0.04, y, 155) * 0.5), col, k); hil(126, 11, 0.62); hil(134, 12, 0.7);
  const g = d_guadana(R, 238, 152, 36 * e, t); hil(143, 13, 0.78); hil(152, 14, 0.85); hil(160, 15, 0.9);
  if (s < 0.7) d_flores(R, t, d_memo('floSC' + e, () => { const l = []; for (let i = 0; i < 34; i++) l.push([Math.round(h(i, 1, 156) * 318), 140 + Math.round(h(i, 2, 156) * 22), Math.round(13 * e * (0.6 + h(i, 4, 156) * 0.45)), i % 4 === 0 ? 2 : i % 2, 1, h(i, 3, 156)]); return l.sort((a, b) => a[1] - b[1]); }).filter((f) => f[5] > s * 1.5).map((f) => [f[0], f[1], Math.round(f[2] * al / (13.5 * e)), f[3], f[4]]));
  // un pájaro en la cerca, que picotea y da saltitos, y el cántaro con su paño para los que siegan
  const ps = Math.floor(t * 0.8) % 4, bx = 62 + [0, 7, 14, 7][ps], sal = (t * 0.8 % 1) < 0.18 ? 3 : 0, pic = !sal && Math.sin(t * 9) > 0.5 ? 1 : 0, by = 121 - 20 - Math.round(d_n(bx * 0.07, 1, 150) * 5) - sal; R.rect(bx, by - 4, bx + 6, by - 2, hex('#e8e4dc')); R.rect(bx - 2, by - 4, bx + 2, by - 3, hex('#3a3a44')); R.rect(bx + 5, by - 7 + pic, bx + 8, by - 4 + pic, hex('#f6f2ea')); R.pset(bx + 7, by - 6 + pic, C.k); R.rect(bx + 9, by - 5 + pic, bx + 10, by - 5 + pic, hex('#d08a30')); R.rect(bx + 2, by - 1, bx + 2, by, C.k); R.rect(bx + 4, by - 1, bx + 4, by, C.k);
  const jy = 122 - 20 - Math.round(d_n(178 * 0.07, 1, 150) * 5); R.disco(178, jy - 6, 7, hex('#3a2218')); R.disco(178, jy - 6, 6, (x, y) => d_ton(d_r('#6e3e28', '#92563a', '#b4724e', '#d29670'), 0.75 - (x - 172) / 16 - (y - jy + 12) / 40, x, y)); R.rect(175, jy - 17, 181, jy - 12, hex('#3a2218')); R.rect(176, jy - 16, 180, jy - 12, hex('#b4724e')); R.rect(176, jy - 16, 177, jy - 12, hex('#d29670')); R.linea(183, jy - 14, 186, jy - 9, hex('#6e3e28')); R.linea(186, jy - 9, 184, jy - 4, hex('#6e3e28')); for (let i = 0; i < 13; i++) R.rect(186 + i, jy - 2 + (i > 9 ? 1 : 0), 186 + i, jy + 8 + Math.round(Math.sin(i * 0.9 + t * 1.5) * 1.4), i % 4 === 0 ? hex('#c8bca4') : i % 4 === 2 ? hex('#a04a3a') : C.lana);
  // un saltamontes que brinca de vez en cuando
  const q = (t * 0.5) % 1, sx = 90 + Math.floor(t * 0.5) % 3 * 34, u = d_c01((q - 0.5) * 2), X = Math.round(sx + u * 34), Y = Math.round(150 - al * 0.8 - Math.sin(u * Math.PI) * 18); R.rect(X, Y, X + 4, Y + 1, s > 0.5 ? hex('#8a6a2c') : hex('#3a7a2c')); R.pset(X + 5, Y, C.k); R.linea(X + 1, Y + 1, X - 2, Y - 2, s > 0.5 ? hex('#6a4e20') : hex('#2c5a22'));
  return { suelo: 166, libre: [40, 215], altoHierba: Math.round(al), guadana: g, cerca: [0, 319, 121], sol: [218, 28], escala: e };
}

const d_secoCercaD = (R, t, o) => { const s = d_c01(o.seco ?? 0), al = d_altoS(o), col = d_colBri(s); const e = o.escala ?? 2; for (const [y, k] of [[168, 16], [175, 17], [184, 18]]) d_hilera(R, t, y, -4, 322, lerp(2.4, 11, s), (x) => ((y - 166) * lerp(1, 0.2, s) + lerp(4.8 * e, 1.2 * e, s)) * (0.72 + d_n(x * 0.04, y, 155) * 0.5), col, k); if (s < 0.5) d_flores(R, t, d_matasD(157, 14, 2, 318, 174).filter((f, i) => i / 14 >= s * 2).map((f) => [f[0], f[1], Math.round(f[1] - 166 + 5 * e * (1 - s)), f[3], 1])); };

const D_VISTAS = { dentro: { general: d_dentroGeneral, cerca: d_dentroCerca }, prado: { general: d_pradoGeneral, cerca: d_pradoCerca }, seco: { general: d_secoGeneral, cerca: d_secoCerca } };

const D_DELANTE = { dentro: { general: d_dentroGeneralD, cerca: d_dentroCercaD }, prado: { general: d_pradoGeneralD, cerca: d_pradoCercaD }, seco: { general: d_secoGeneralD, cerca: d_secoCercaD } };

const f_K = hex('#1c1824'), f_lim = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v), f_sua = (u) => { u = f_lim(u); return u * u * (3 - 2 * u); };

const f_mez = (a, b, u) => { if (u <= 0) return a; if (u >= 1) return b; const r = (a & 255) + ((b & 255) - (a & 255)) * u, g = ((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * u, l = ((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * u; return (0xff000000 | (l << 16) | (g << 8) | r) >>> 0; };

const f_pal = (s) => s.split(' ').map((c) => hex('#' + c));

const f_mezP = (A, B, u) => A.map((c, i) => f_mez(c, B[i], u));

// trama de Bayer 4 × 4 (0–1) y el tono v (0–1) de una paleta, tramado entre dos escalones
const f_BA = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16), f_b4 = (x, y) => f_BA[((y & 3) << 2) | (x & 3)];

const f_tono = (P, v, x, y, tr = 0.8) => { const n = P.length - 1, i = Math.round(f_lim(v) * n + (f_b4(x, y) - 0.5) * tr); return P[i < 0 ? 0 : i > n ? n : i]; };

// f_n(x, y): nubes de ruido suave de 256 × 256 que casan por los bordes (niebla, rocas, hierba), de 0 a 1
const f_RU = (() => { const T = new Float32Array(65536); let mn = 9, mx = -9;
  for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { let v = 0;
    for (let o = 0; o < 5; o++) { const p = 8 << o, q = 256 / p, i = Math.floor(x / q), j = Math.floor(y / q), u = f_sua(x / q - i), w = f_sua(y / q - j), H = (a, b) => h(a % p, b % p, 60 + o);
      v += lerp(lerp(H(i, j), H(i + 1, j), u), lerp(H(i, j + 1), H(i + 1, j + 1), u), w) * [1, 0.55, 0.32, 0.2, 0.12][o]; }
    T[(y << 8) | x] = v; mn = Math.min(mn, v); mx = Math.max(mx, v); }
  for (let k = 0; k < 65536; k++) T[k] = (T[k] - mn) / (mx - mn); return T; })();

const f_n = (x, y) => f_RU[((y & 255) << 8) | (x & 255)];

// lo que no se mueve se pinta una vez en un búfer propio (0 = transparente) y se copia en cada fotograma
const f_CAPAS = new Map();

function f_capa(R, clave, pinta) { let b = f_CAPAS.get(clave); if (!b) { b = R.nuevo(); const prev = R.usar(b); pinta(b); R.usar(prev); f_CAPAS.set(clave, b); } return b; }

function f_pega(R, S, dx = 0, dy = 0, nc = 0, na = 0) { const B = R.buf; if (!dx && !dy && !na) { for (let i = 0; i < 57600; i++) if (S[i]) B[i] = S[i]; return; }
  for (let y = Math.max(0, dy); y < Math.min(180, 180 + dy); y++) for (let x = Math.max(0, dx); x < Math.min(320, 320 + dx); x++) { const c = S[(y - dy) * 320 + x - dx]; if (c) B[y * 320 + x] = na ? f_mez(c, nc, na) : c; } }

// f_obj: pinta algo en un búfer de paso y lo deja en pantalla con su filo oscuro (o.filo), velado por la niebla (o.niebla
// [color, 0–1]) y, si o.espejo es la y del agua, con su reflejo roto por las ondas
let f_PASO = null;

function f_obj(R, t, [x0, y0, x1, y1], pinta, o = {}) {
  const b = f_PASO ??= R.nuevo(); b.fill(0); const prev = R.usar(b); pinta(R); R.usar(prev);
  const B = R.buf, [nc, na] = o.niebla ?? [0, 0]; x0 = Math.max(1, x0 | 0); y0 = Math.max(1, y0 | 0); x1 = Math.min(318, x1 | 0); y1 = Math.min(178, y1 | 0);
  if (o.espejo != null) { const ya = Math.round(o.espejo); for (let d = 0; d < Math.min(o.largo ?? 60, 179 - ya); d++) { const y = ya + d, sy = ya - 1 - Math.round(d * 1.15), dx = Math.round(Math.sin(d * 0.75 - t * 2.6) * Math.min(3, 0.4 + d * 0.07)); if (sy < y0) break;
    if ((d + Math.floor(t * 2)) % 7 === 6 && d > 5) continue;
    for (let x = x0; x <= x1; x++) { const c = b[sy * 320 + f_lim(x + dx, 0, 319)]; if (c) { const i = y * 320 + x; B[i] = f_mez(B[i], f_mez(c, o.agua ?? f_K, 0.3), (o.fuerza ?? 0.6) * (1 - d / (o.largo ?? 60)) * (1 - na * 0.6)); } } } }
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = y * 320 + x; let c = b[i]; if (!c && o.filo && (b[i - 1] || b[i + 1] || b[i - 320] || b[i + 320])) c = o.filo; if (c) B[i] = na ? f_mez(c, nc, na) : c; }
}

// f_bruma: un banco de niebla que se desliza (v px/s) entre y0 e y1, tramado en cinco velos
function f_bruma(R, t, y0, y1, col, dens, v, o = {}) {
  const B = R.buf, k = o.k ?? 0, e = o.esc ?? 0.6, x0 = o.x0 ?? 0, x1 = o.x1 ?? 319, ym = o.ym ?? (y0 + y1) / 2, co = o.corte ?? 0.34;
  for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) { const p = f_sua(y < ym ? (y - y0) / (ym - y0 || 1) : (y1 - y) / (y1 - ym || 1)) * dens, sx = t * v * (1 + 0.15 * Math.sin(y * 0.05 + k)), sy = Math.floor(y * e * 1.9 + k * 53 + Math.sin(t * 0.22 + k) * 3);
    for (let x = x0; x <= x1; x++) { const a = (f_n(Math.floor((x - sx) * e + k * 91 + 4096), sy) - co) * 2.1 * p; if (a < 0.03) continue; const q = Math.floor(Math.min(1, a) * 5 + f_b4(x, y)) / 5; if (q > 0) { const i = y * 320 + x; B[i] = f_mez(B[i], col, Math.min(0.92, q * 0.9)); } } }
}

// f_cieloVivo: cielo tramado con tres bancos de nubes a tres velocidades (filo de luz arriba, panza oscura) y, con o.sol
// [x, y, r], el disco con su halo; P va de lo oscuro a lo claro. o.clara: cuánta luz gana hacia el horizonte
function f_cieloVivo(R, t, hor, P, o = {}) {
  const B = R.buf, s = o.sol, n = o.nubes ?? 1, cb = o.base ?? 0.22, cl = o.clara ?? 0.5, v = o.v ?? 1, N = o.PN ?? P;
  for (let y = 0; y < hor; y++) { const u = y / hor, calma = y < 22 ? 0.55 : 1;
    for (let x = 0; x < 320; x++) { let w = cb + u * u * cl, pal = P;
      const a = f_n(Math.floor(x * 0.62 - t * 2.2 * v + 4096), Math.floor(y * 1.5 + 20)), a2 = f_n(Math.floor(x * 0.62 - t * 2.2 * v + 4096), Math.floor(y * 1.5 + 16.5)), b = f_n(Math.floor(x * 1.1 - t * 4.2 * v + 4196), Math.floor(y * 3 + 131));
      if (a > 0.53) { pal = N; w += (0.1 + (a - 0.53) * 0.9 + (a2 <= 0.53 ? 0.16 : 0) - (a > 0.7 ? 0.12 : 0)) * n * calma; } else if (b > 0.6) w += (b - 0.6) * 0.9 * n * calma; else if (b < 0.3) w -= 0.07 * n * calma;
      if (s) { const dx = x - s[0], dy = y - s[1], d2 = dx * dx + dy * dy; if (d2 < 4200) { const d = Math.sqrt(d2); if (d < s[2]) { B[y * 320 + x] = d > s[2] - 1.2 ? f_mez(P[P.length - 1], o.disco ?? P[P.length - 1], 0.4) : o.disco ?? P[P.length - 1]; continue; } w += 0.42 * Math.pow(1 - d / 65, 2) + (d < s[2] + 4 ? 0.12 : 0); } }
      B[y * 320 + x] = f_tono(pal, w, x, y); } }
}

// f_roca: una pared de granito con relieve (grietas, repisas, liquen o nieve en las repisas), de perfil(x) a base, velada por
// la niebla: o.niebla [color, arriba, abajo]
function f_roca(B, x0, x1, perfil, base, P, o = {}) {
  const s = o.sem ?? 0, e = o.e ?? 1, [nc, na, nb] = o.niebla ?? [0, 0, 0], bf = typeof base === 'function' ? base : () => base;
  for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const yt = Math.round(perfil(x)), yb = Math.round(bf(x));
    for (let y = Math.max(0, yt); y <= Math.min(179, yb); y++) { const X = Math.floor(x * e + y * e * (o.incl ?? 0.35)) + s, Y = Math.floor(y * e * 0.6) + s, u = (y - yt) / Math.max(1, yb - yt);
      let v = 0.46 + (f_n(X, Y) - f_n(X + 3, Y + 2)) * 3.6 * (o.relieve ?? 1); const g = f_n(x * 3 + s * 3, (y >> 2) + s); if (g < 0.34) v -= 0.22; if (y - yt < 2) v += 0.22; v -= u * 0.12;
      const rep = f_n(x + Math.floor(y * 0.6) + s * 5, y * 2 + s) * 0.7 + f_n(x * 3 + s, y * 4 + s) * 0.3; let c = f_tono(P, v, x, y);
      if (o.manto && rep > (o.mantoN ?? 0.62) - (o.mantoU ? (o.mantoU > 0 ? u : 1 - u) * 0.16 : 0)) c = f_tono(o.manto, 0.35 + v * 0.6, x, y);
      const a = na + (nb - na) * u; if (a > 0) c = f_mez(c, nc, f_lim(Math.floor(a * 8 + f_b4(x, y)) / 8 * 0.5 + a * 0.5)); B[y * 320 + x] = c; } }
}

// f_prado: hierba con vaguadas de luz, matas y calvas de tierra, más menuda cuanto más lejos
function f_prado(B, yf, y1, P, o = {}) {
  const s = o.sem ?? 0, T = o.tierra, f = typeof yf === 'function' ? yf : () => yf;
  for (let x = o.x0 ?? 0; x <= (o.x1 ?? 319); x++) { const y0 = Math.round(f(x)); for (let y = Math.max(0, y0); y <= y1; y++) { const z = f_lim((y - y0) / 80), k = 2.4 - z * 1.5;
    let v = 0.42 + (f_n(Math.floor(x * k * 0.6) + s, Math.floor(y * k * 1.7) + s) - 0.5) * 0.9 + (f_n(x * 3 + s, y * 2 + s) - 0.5) * 0.55 - (y - y0 < 2 ? 0.15 : 0) + (o.luz ? o.luz(x, y) : 0); let q = P;
    if (T) { const d = T(x, y) + (f_n(x * 2 + s, y * 3 + s) - 0.5) * 0.7; if (d > 0.5) { q = o.PT; v = 0.35 + (f_n(x * 4, y * 5 + s) - 0.4) * 0.9 + (d < 0.62 ? -0.2 : 0); } }
    let c = f_tono(q, v, x, y); if (o.niebla) { const a = o.niebla[1] * Math.pow(1 - z, 1.6) + (o.niebla[2] ?? 0); if (a > 0) c = f_mez(c, o.niebla[0], f_lim(a)); } B[y * 320 + x] = c; } }
}

// f_matas: matas fijas (tres o cuatro briznas con sombra), con flores de vez en cuando
function f_matas(R, n, sem, zona, P, flores = null) { for (let k = 0; k < n; k++) { const p = zona(h(k, 1, sem), h(k, 2, sem), k); if (!p) continue; const [x, y, s = 1] = p, a = Math.round((2 + h(k, 3, sem) * 3) * s); R.linea(x - 2, y + 1, x + 3, y + 1, P[0]);
  for (let i = -2; i <= 2; i++) R.linea(x + i, y, x + i + Math.round(i * 0.6), y - a + Math.abs(i), P[Math.min(P.length - 1, 1 + ((i + k + 8) % (P.length - 1)))]); if (flores && h(k, 4, sem) < 0.3) { const c = flores[k % flores.length]; R.pset(x + 1, y - a - 1, c); R.pset(x, y - a - 1, c); R.pset(x + 1, y - a, f_mez(c, f_K, 0.35)); } } }

// f_piedra: un canto con luz arriba a la izquierda, liquen y su sombra pegada; (x, y) es el centro de abajo
function f_piedra(R, x, y, rx, ry, P, k = 0, liq = null) {
  for (let i = -rx; i <= rx + 1; i++) R.pset(x + i, y + 1, P[0]);
  for (let j = -2 * ry; j <= 0; j++) for (let i = -rx; i <= rx; i++) { const u = i / (rx + 0.4), w = (j + ry) / (ry + 0.4), d = u * u + w * w + (h(k, i >> 1, j >> 1) - 0.5) * 0.12; if (d > 1.02) continue; let v = 0.55 - u * 0.22 - w * 0.42 + (f_n(x * 3 + i * 4 + k * 17, y * 3 + j * 4) - 0.5) * 0.45; if (d > 0.82) v -= w > 0 ? 0.35 : 0.08; let c = f_tono(P, v, x + i, y + j); if (liq && f_n(i * 5 + k * 31, j * 5 + k * 7) > 0.68 && d < 0.75) c = liq[(i + j) & 1]; R.pset(x + i, y + j, c); } }

// f_guijarros: una playa de cantos que crecen hacia la cámara, entre yf(x) e y1
function f_guijarros(R, x0, x1, yf, y1, P, sem = 0, niebla = null) { const B = R.buf; for (let x = x0; x <= x1; x++) for (let y = Math.round(yf(x)); y <= y1; y++) B[y * 320 + x] = f_tono(P, 0.12 + f_n(x * 5, y * 5) * 0.3, x, y);
  let ya = Math.min(yf(x0), yf(x1), yf((x0 + x1) >> 1)); const y00 = ya; for (let f = 0; ya < y1 + 6; f++) { const z = f_lim((ya - y00) / 50), rx = 1.4 + z * 5, ry = 0.8 + z * 2.6; for (let x = x0 - h(f, 2, sem) * rx; x < x1 + rx; x += rx * 2.1) { const k = f * 97 + Math.round(x), px = x + (h(k, 1, sem) - 0.5) * rx, py = ya + (h(k, 2, sem) - 0.5) * ry * 1.4; if (py - ry * 2 < yf(f_lim(px, 0, 319)) - 1 || h(k, 3, sem) < 0.12) continue; const T = h(k, 4, sem), q = T < 0.12 ? f_pal('4a3430 6e4c44 8e685a ae8a76 c8a892') : T < 0.24 ? f_pal('4c5450 74807a 9aa69e bcc6bc dce2d6') : P; f_piedra(R, Math.round(px), Math.round(py), Math.max(1, Math.round(rx * (0.75 + h(k, 5, sem) * 0.5))), Math.max(1, Math.round(ry * (0.8 + h(k, 6, sem) * 0.5))), q, k % 50); } ya += ry * 1.7; } }

// f_briznas: hierba alta de primer término que se dobla con las rachas; de x0 a x1, con la raíz en y y hasta alto(x) px
function f_briznas(R, t, x0, x1, y, alto, P, o = {}) { const sem = o.sem ?? 5, racha = (x) => Math.sin(t * 1.9 - x * 0.045) * 0.6 + Math.sin(t * 3.7 - x * 0.11 + 2) * 0.4;
  for (let x = x0; x <= x1; x += o.paso ?? 1) { const k = Math.round(x), a = alto(x) * (0.5 + h(k, 1, sem) * 0.7); if (a < 1) continue; const w = (racha(x) * 0.28 + 0.16 + (h(k, 2, sem) - 0.5) * 0.4) * a, n = Math.ceil(a), c = P[1 + Math.floor(h(k, 3, sem) * (P.length - 1))], yb = y + Math.round(h(k, 4, sem) * 2);
    for (let i = 0; i <= n; i++) { const u = i / n; R.pset(Math.round(x + w * u * u), yb - i, u < 0.3 ? P[0] : u > 0.85 ? f_mez(c, P[P.length - 1], 0.5) : c); }
    if (h(k, 5, sem) < (o.espigas ?? 0.1)) { const px = Math.round(x + w), py = yb - n; for (let j = 0; j < 3; j++) R.pset(px, py - j, o.espiga ?? P[P.length - 1]); } } }

// f_gaviota: un ave que planea (dos trazos que baten de vez en cuando); s 1 lejos, 2 cerca
function f_ave(R, x, y, t, c, s = 1, k = 0) { const b = Math.sin(t * 7 + k) * (Math.sin(t * 0.8 + k * 2) > 0 ? 1 : 0.15), a = Math.round(b * 2 * s), n = 3 * s; x = Math.round(x); y = Math.round(y); R.linea(x - n, y - a, x - 1, y - (s > 1 ? 1 : 0), c); R.linea(x + 1, y - (s > 1 ? 1 : 0), x + n, y - a, c); R.pset(x, y, c); if (s > 1) { R.pset(x + 1, y, c); R.pset(x - 1, y, c); } }

// f_espejo: el agua mansa refleja lo que ya está pintado por encima de hor, con ondas lentas y destellos que se deslizan
function f_espejo(R, t, hor, y1, agua, o = {}) {
  const B = R.buf, S = B.slice(0, hor * 320), H = y1 - hor + 1, am = o.onda ?? 1, br = o.brillo, sol = o.sol;
  for (let y = hor; y <= y1; y++) { const d = y - hor, u = d / H, sy = Math.max(0, hor - 1 - Math.round(d * (o.k ?? 0.95))) * 320, dx = Math.round((Math.sin(d * 0.55 - t * 1.6) * (0.3 + u * 2.4) + Math.sin(d * 0.21 + t * 0.9) * u * 2) * am), m = (o.m0 ?? 0.3) + u * (o.m1 ?? 0.35), yy = Math.floor(y * (3.4 - u * 1.6));
    for (let x = 0; x < 320; x++) { let c = f_mez(S[sy + f_lim(x + dx, 0, 319)], agua, m); const n = f_n(Math.floor(x * (0.9 - u * 0.35) + t * (2 + (y % 3)) + 4096), yy);
      if (n > 0.66) c = f_mez(c, br, n > 0.76 ? 0.5 : 0.24); else if (n < 0.3) c = f_mez(c, agua, 0.35);
      if (sol) { const ax = Math.abs(x - sol[0] - dx * 2), an = 5 + d * 0.3; if (ax < an && h(x >> 1, y, Math.floor(t * 3 + h(x >> 1, y) * 3)) > 0.45 + ax / an * 0.5) c = f_mez(c, sol[1], 0.75 - u * 0.25); }
      B[y * 320 + x] = c; } }
}

// f_copos: nieve que cruza a dos distancias; q 0–1
function f_copos(R, t, q, o = {}) { const n = Math.round(150 * q); for (let k = 0; k < n; k++) { const g = k % 3, v = 16 + g * 11 + h(k, 1, 91) * 9, x = ((h(k, 2, 91) * 360 + t * (o.viento ?? 14) * (0.7 + g * 0.4) + Math.sin(t * 1.4 + k) * 4) % 340 + 340) % 340 - 10, y = (h(k, 3, 91) * 190 + t * v) % 190 - 5; R.pset(Math.round(x), Math.round(y), g ? hex('#ffffff') : hex('#c8dcec')); if (g === 2 && k % 2) { R.pset(Math.round(x) + 1, Math.round(y), hex('#ffffff')); R.pset(Math.round(x), Math.round(y) + 1, hex('#dceaf4')); } } }

const f_NB = hex('#c3ced0'), f_NBV = hex('#a89cac');

const f_PG = f_pal('2c3844 3e4c58 54626c 6c7a82 86949a a2aeb0'), f_PGv = f_pal('2a2c42 3a3e56 50546c 6a6c82 88869a a8a2b0');

const f_LIQ = f_pal('4e6248 667a50 8a9a5e b2b67a'), f_AGUA = hex('#34505e'), f_AGUAV = hex('#2c3a56');

// una foca que asoma la cabeza un rato, mira y se hunde (con sus ondas)
function f_foca(R, x, y, t, fase = 0) { const c = (t + fase) % 9, u = c < 1 ? f_sua(c) : c < 5.5 ? 1 : f_sua(1 - (c - 5.5)); for (let r = 0; r < 2; r++) { const w = 7 + ((t * 5 + r * 6) % 12); for (let i = -w; i <= w; i++) if ((i + r) % 3) R.pset(Math.round(x + i), y + Math.round(Math.sqrt(1 - (i / w) ** 2) * 2), hex('#a8bcc0')); } if (u <= 0.05) return;

const gr = ['.....kkkkkk.....', '...kkLLGGGGkk...', '..kLLGGGGGGGGk..', '..kLGGGGGGGGGk..', '.kLkwkGGGGkwkGk.', '.kGkkkGGGGkkkGk.', '.kGkkkLLLLkkkGk.', '.kGGLLLkkLLLGGk.', '.kGLLkLkkLkLLGk.', '.kGGLLkLLkLLGDk.', 'kDDGGLLLLLLGDDDk', 'DDDGGGGGGGGGDDDD'], b = Math.round(12 * u), dir = (c % 4) > 2 ? -1 : 1, Q = { k: f_K, L: hex('#b4bcbe'), G: hex('#808a92'), D: hex('#5a646e'), w: hex('#ffffff') }; for (let j = 0; j < b; j++) for (let i = 0; i < 16; i++) { const ch = gr[j][dir > 0 ? i : 15 - i]; if (Q[ch]) R.pset(Math.round(x) - 8 + i, y - b + j, Q[ch]); } for (let i = -11; i <= 11; i++) { const s = Math.round(Math.sin(t * 3 + i * 0.6) * 0.7); R.pset(x + i, y + s, hex('#e4eeec')); if (Math.abs(i) < 9) { R.pset(x + i, y + 1 + s, f_mez(R.pget(x + i, y + 2), f_K, 0.45)); R.pset(x + i, y + 2 + s, f_mez(R.pget(x + i, y + 3), f_K, 0.3)); } } }

// un cormorán sobre una roca, que abre las alas para secarlas
function f_cormoran(R, x, y, t) { const K = hex('#20242e'), L = hex('#4a5666'), a = f_sua((Math.sin(t * 0.9) + 0.4) * 2), al = Math.round(a * 9); R.rect(x - 2, y - 9, x + 2, y - 1, K); R.rect(x - 1, y - 8, x, y - 3, L); R.rect(x - 1, y - 14, x, y - 9, K); R.rect(x - 1, y - 16, x + 2, y - 14, K); R.rect(x + 3, y - 15, x + 6, y - 15, hex('#d8a848')); R.pset(x + 1, y - 15, hex('#e8f0f0')); R.rect(x - 2, y, x - 1, y, hex('#c08838')); R.rect(x + 1, y, x + 2, y, hex('#c08838'));
  if (al > 1) for (const d of [-1, 1]) for (let i = 0; i < al; i++) { const y0 = y - 8 - Math.round(Math.sin(i / 9 * 2) * 2), n = 6 - (i >> 1) + ((i % 3) ? 0 : 1); for (let j = 0; j < n; j++) R.pset(x + d * (3 + i), y0 + j, j === 0 ? L : K); } }

// las rocas de la orilla del primer término, con algas que se mecen
function f_escollo(R, x, y, w, alto, sem) { for (let k = 0; k < 7; k++) { const u = k / 6; f_piedra(R, Math.round(x + (h(k, 1, sem) - 0.5) * w), Math.round(y - (1 - u) * alto * 0.35 + 2), Math.round(w * (0.16 + h(k, 2, sem) * 0.14)), Math.round(alto * (0.3 + h(k, 3, sem) * 0.18)), f_pal('1e2630 2e3a44 44525a 5e6c70 7c8a8a a0aaa4'), k + sem, f_LIQ.slice(2)); } }

// los dos barcos: dónde están en t (los devuelve la función y los usa vaciaDelante); el primero, el de los personajes
const f_barcos = (t, o) => { const d = o.vuelta ? -1 : 1, a = (o.u != null ? (o.u - 0.5) * 12 : Math.min(7, t * 0.9) - 3) * d; return [{ x: Math.round(105 + a), y: 134 + Math.round(Math.sin(t * 1.15) * 0.8), s: 1, dir: d, k: 0 }, { x: Math.round(215 + a * 0.7), y: 120 + Math.round(Math.sin(t * 1.05 + 2) * 0.7), s: 0.8, dir: d, k: 1 }].map((b) => ({ ...b, suelo: b.y - Math.round(8 * b.s) })); };

// la carga de la vuelta: toneles, sacos y heno que asoman por la borda, y un ternero en la popa del segundo
function f_carga(R, x, y, t, dir, k) { const M = f_pal('3e2a22 6a4632 8e6442 b48a5c'), S = f_pal('5e5444 8a7c62 b4a482 d6c8a4');
  const tonel = (a, b) => { R.rect(a - 5, b - 11, a + 5, b, f_K); for (let i = -4; i <= 4; i++) for (let j = 1; j <= 10; j++) R.pset(a + i, b - j, (j === 3 || j === 8) ? hex('#4c4a52') : M[f_lim(2 + (i < -1 ? 1 : i > 2 ? -2 : (i & 1) ? 0 : -1), 0, 3)]); R.linea(a - 4, b - 11, a + 4, b - 11, M[3]); };
  const saco = (a, b) => { R.disco(a, b - 4, 6, f_K); R.disco(a, b - 4, 5, (px, py) => f_tono(S, 0.7 - (px - a) * 0.08 - (py - b + 4) * 0.09, px, py)); R.rect(a - 1, b - 11, a + 1, b - 9, S[1]); R.pset(a - 2, b - 12, S[3]); R.pset(a + 2, b - 12, S[2]); };
  const heno = (a, b) => { for (let j = 0; j < 11; j++) { const w = 4 + Math.round(Math.sqrt(j) * 2.4); for (let i = -w; i <= w; i++) R.pset(a + i, b - 11 + j, Math.abs(i) === w || j === 0 ? f_K : f_tono(f_pal('8a6a30 b08c40 d4b050 f0d47c'), 0.72 - i / w * 0.2 + (h(i, j, 6) - 0.5) * 0.9, i, j)); } R.linea(a - 6, b - 5, a + 6, b - 5, hex('#6e5030')); };
  if (k === 0) { tonel(x - 36 * dir, y - 12); tonel(x - 26 * dir, y - 8); heno(x + 34 * dir, y - 12); saco(x + 25 * dir, y - 8); } else { heno(x - 22 * dir, y - 7); tonel(x - 9 * dir, y - 5); saco(x + 10 * dir, y - 5); saco(x + 21 * dir, y - 7); saco(x + 15 * dir, y - 13); } }

function f_barco1(R, t, b, o, gente, solo = null) { const pinta = () => { if (solo) R.recorte(solo); c_barcoN(R, b.x, b.y, t, { ...(solo ? { capa: 'delante' } : {}), escala: b.s, dir: b.dir, vela: o.vela ?? (o.vuelta ? 0.8 : 0.55), rayas: b.k === 0, balanceo: 0.4, cubierta: (R2, p) => { const q = Array.isArray(p) ? p : [b.x, b.suelo]; if (o.vuelta) f_carga(R2, b.x, b.suelo, t, b.dir, b.k); gente?.(R2, q, b); } }); if (solo) R.recorte(null); };
  const nb = o.vuelta ? f_NBV : f_NB; f_obj(R, t, [b.x - 62 * b.s, b.y - 84 * b.s, b.x + 62 * b.s, b.y + 8], pinta, solo ? { niebla: [nb, b.k ? 0.36 : 0.06] } : { niebla: [nb, b.k ? 0.36 : 0.06], espejo: b.y + 1, agua: o.vuelta ? f_AGUAV : f_AGUA, fuerza: 0.72, largo: 44 }); }

// tres casas de turba muy pequeñas en la orilla (la colonia que se queda atrás), con la puerta negra y sin humo
function f_aldeaLejos(R, x, y) { for (const [dx, dy, w] of [[0, 0, 22], [27, 3, 18], [-22, 5, 15]]) { const X = x + dx, Y = y + dy; for (let j = 0; j < 7; j++) { const s = Math.round((6 - j) * 0.7); R.linea(X - w / 2 + s, Y - 12 + j, X + w / 2 - s, Y - 12 + j, j < 1 ? hex('#8a9a6a') : (j & 1) ? hex('#5c7050') : hex('#687c58')); } R.rect(X - w / 2 + 1, Y - 5, X + w / 2 - 1, Y, hex('#54504a')); for (let i = 0; i < w - 2; i += 3) R.pset(X - w / 2 + 2 + i, Y - 2 - (i % 2), hex('#7c786c')); R.rect(X - 2, Y - 6, X + 1, Y, hex('#1e1c28')); R.linea(X - 3, Y - 6, X - 3, Y, hex('#8a6a4a')); } }

function f_nieblaGeneral(R, t, o) {
  const v = !!o.vuelta, HOR = 96, nb = v ? f_NBV : f_NB, sol = v ? [166, 66, 9] : [166, 44, 8];
  const P = v ? f_pal('46506e 566080 6c7290 86849e a496a8 c6aaa8 e6c2a2 fbdfb0') : f_pal('748e9c 849ca8 96abb4 a9bbc0 bdcaca d2d9d3 e7e7da f8f3e2');
  f_cieloVivo(R, t, HOR, P, { sol, disco: hex(v ? '#ffeec4' : '#fffdf0'), base: v ? 0.12 : 0.24, clara: 0.48, v: v ? 1.3 : 1 });
  const roca = v ? f_PGv : f_PG, M = v ? f_pal('56505e 6e6a68 8c8a78') : f_LIQ;
  const g = (x) => (v ? 319 - x : x);   // a la vuelta, el fiordo se ve hacia el otro lado
  const lejos = f_capa(R, 'nLejos' + v, (B) => {
    f_roca(B, 70, 262, (x) => 70 + Math.abs(g(x) - 190) * 0.12 - f_n(x * 2, 40) * 22 + (g(x) < 100 ? (100 - g(x)) * 0.9 : 0) + (g(x) > 236 ? (g(x) - 236) * 1 : 0), HOR - 1, roca, { sem: 11, e: 2, niebla: [nb, 0.86, 0.72], manto: f_pal('a8b8c0 ccd8dc eef4f4'), mantoN: 0.6, mantoU: -1 });
    const pm = (x) => { const q = g(x); return q < 160 ? 8 + q * 0.42 + (q > 84 ? (q - 84) * 1.1 : 0) - f_n(x * 2 + 9, 90) * 20 : 200; }, pd = (x) => { const q = 319 - g(x); return q < 130 ? 16 + q * 0.5 + (q > 74 ? (q - 74) * 1.2 : 0) - f_n(x * 2 + 70, 10) * 20 : 200; };
    f_roca(B, 0, 319, pd, HOR - 1, roca, { sem: 71, e: 1, niebla: [nb, 0.9, 0.46], manto: M, mantoN: 0.66, mantoU: 1 });
    f_roca(B, 0, 319, pm, HOR - 1, roca, { sem: 33, e: 1, niebla: [nb, 0.84, 0.4], manto: M, mantoN: 0.65, mantoU: 1 }); });
  f_pega(R, lejos); f_bruma(R, t, 8, 92, nb, 1.15, 5, { k: 1, ym: 58, corte: 0.34 });
  const cerca = f_capa(R, 'nCerca' + v, (B) => {
    f_roca(B, 0, 319, (x) => { const q = g(x); return q < 62 ? -40 + q * 1.2 + (q > 34 ? (q - 34) * 3.2 : 0) - f_n(x * 3, 20) * 16 : 200; }, HOR + 1, roca, { sem: 140, e: 1, niebla: [nb, 0.86, 0.04], manto: M, mantoN: 0.6, mantoU: 1 });
    f_roca(B, 0, 319, (x) => { const q = 319 - g(x); return q < 44 ? 30 + q * 0.7 + (q > 24 ? (q - 24) * 3 : 0) - f_n(x * 3, 200) * 12 : 200; }, HOR + 1, roca, { sem: 180, e: 1, niebla: [nb, 0.95, 0.08], manto: M, mantoN: 0.6, mantoU: 1 });
    if (v) { f_prado(B, (x) => (x > 214 && x < 292 ? 92 - Math.sin((x - 214) / 78 * Math.PI) * 7 : 400), HOR, f_pal('4a5448 5e6a54 7a8462 98a074'), { sem: 9, niebla: [nb, 0, 0.18] }); f_aldeaLejos(R, 252, 89); }
    for (let x = 0; x < 320; x++) for (let y = HOR - 1; y <= HOR + 1; y++) if (B[y * 320 + x]) B[y * 320 + x] = f_mez(B[y * 320 + x], hex('#1e2a34'), y === HOR - 1 ? 0.3 : 0.6); });
  f_pega(R, cerca);
  // una cascada fina que baja por la pared cercana
  { const x0 = g(24); for (let y = 34; y < HOR - 1; y++) { const x = x0 + Math.round(Math.sin(y * 0.13) * 2), a = f_lim((y - 30) / 40); for (let i = 0; i < (y > 70 ? 3 : 2); i++) { const c = h(i, Math.floor(y / 3 - t * 9), 5) > 0.4 ? hex('#f2f7f4') : hex('#b8ccd0'); R.pset(x + i, y, f_mez(R.pget(x + i, y), c, 0.75 * a)); } } for (let k = 0; k < 7; k++) R.pset(x0 - 3 + ((k * 5 + Math.floor(t * 8)) % 9), HOR - 1 - ((k * 3 + Math.floor(t * 6)) % 5), hex('#e8f0ee')); }
  for (let k = 0; k < 5; k++) f_ave(R, (h(k, 1, 8) * 360 + t * (7 + k * 1.5)) % 360 - 20, 40 + k * 8 + Math.sin(t * 0.7 + k) * 4, t, f_mez(hex('#3a4654'), nb, 0.25 + 0.1 * (k % 3)), 1 + (k === 2 ? 1 : 0), k);
  f_bruma(R, t, 34, 62, P[6], 0.9, 9, { k: 5, corte: 0.42 }); f_bruma(R, t, 62, 97, nb, 1.6, 8, { k: 2, ym: 88, corte: 0.27 });
  f_espejo(R, t, HOR, 179, v ? f_AGUAV : f_AGUA, { brillo: P[6], sol: [sol[0], P[7]], m0: 0.2, m1: 0.42 });
  // témpanos pequeños, lejos
  for (const [bx, by, w, a] of [[150, 104, 9, 6], [272, 110, 12, 8], [38, 112, 8, 5]]) { const X = Math.round(g(bx) + t * 0.6), Y = by; f_obj(R, t, [X - w - 2, Y - a - 3, X + w + 2, Y + 1], () => R.poligono([[X - w, Y + 1], [X - w * 0.6, Y - a * 0.7], [X - w * 0.1, Y - a * 0.55], [X + w * 0.3, Y - a], [X + w, Y + 1]], (x, y) => f_tono(f_pal('5e8ca2 86b0c2 b4d2dc e2f0f2'), 0.75 - (x - X) / w * 0.4 + (h(x, y, 3) - 0.5) * 0.3, x, y)), { niebla: [nb, 0.2], espejo: Y + 1, agua: f_AGUA, largo: 12 }); }
  const bs = f_barcos(t, o);
  f_barco1(R, t, bs[1], o, o.gente2);
  f_bruma(R, t, 88, 128, P[6], 1.05, 11, { k: 3, ym: 110, corte: 0.4 });
  f_barco1(R, t, bs[0], o, o.gente);
  // la estela de cada barco: ondas claras y oscuras que se abren detrás de la proa
  for (const b of bs) for (let k = 0; k < 7; k++) { const u = (k / 7 + t * 0.12) % 1, X = b.x + b.dir * (42 * b.s - u * 100 * b.s), Y = b.y + 2 + Math.round(u * 9 * b.s), w = 5 + u * 16; for (let i = -w; i <= w; i++) if ((Math.round(i) + k) % 4) { const x = Math.round(X + i); R.pset(x, Y, f_mez(R.pget(x, Y), P[7], (1 - u) * 0.6)); R.pset(x, Y + 1, f_mez(R.pget(x, Y + 1), f_K, (1 - u) * 0.25)); } }
  f_foca(R, v ? 72 : 172, 158, t, 1);
  f_bruma(R, t, 122, 168, nb, 0.5, 15, { k: 4, corte: 0.5 });
  const pie = f_capa(R, 'nPie' + v, () => { f_escollo(R, v ? 296 : 22, 182, 66, 30, 21); f_escollo(R, v ? 22 : 300, 183, 60, 20, 44); });
  f_pega(R, pie); f_briznasAlga(R, t, v ? 268 : 44, 178); f_briznasAlga(R, t, v ? 46 : 274, 178); f_cormoran(R, v ? 296 : 24, 157, t);
  return { suelo: bs[0].suelo, horizonte: HOR, barcos: bs, sol, libre: [bs[0].x - 32, bs[0].x + 32] };
}

function f_briznasAlga(R, t, x, y) { for (let k = 0; k < 9; k++) { const a = 5 + h(k, 1, 77) * 8; for (let i = 0; i < a; i++) R.pset(Math.round(x + (k - 4) * 3 + Math.sin(t * 1.3 + i * 0.4 + k) * i * 0.22), y - i, i > a - 3 ? hex('#9a8a48') : (k & 1) ? hex('#5a5430') : hex('#6e6638')); } }

// casa de turba de costado: cimiento de piedra, tiras de turba en espiga, tejado de hierba con su cumbrera desigual y puerta
// con marco de madera. q = { x0, x1, base, alero, cumbre, puerta: [x0, x1, alto], ventana: [x, y], sem, PV (verdes) }
const f_PV = f_pal('2e4030 42583a 587244 728e4e 92a95c b4c06e'), f_PTU = f_pal('30261f 463528 5e4934 786044 937a58'), f_PPI = f_pal('34343e 4c4e5a 686a74 868890 a6a8aa c6c6c0'), f_PMA = f_pal('2c1e1c 46302a 664636 866044 a88058 c8a274');

function f_turbaPared(B, x0, y0, x1, y1, hf, sem, PT = f_PTU, PV = f_PV) { for (let y = Math.max(0, y0); y <= Math.min(179, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) { const f = Math.floor((y - y0) / hf), j = (y - y0) % hf, dir = f & 1 ? 1 : -1, w = hf * 1.9, d = (((x + dir * j * 0.9 + f * 7 + sem) % w) + w) % w; let v = 0.5 + (f_n(x * 3 + sem, y * 3) - 0.5) * 0.8 - j / hf * 0.22, c; if (d < 1.2) v -= 0.28; else if (d < 2.4) v += 0.14; if (j === 0) { c = f_tono(PV, 0.35 + (f_n(x * 5 + sem, f * 40) - 0.5) * 0.9, x, y); } else if (j === 1 && h(x, f, sem) < 0.45) c = PV[1]; else c = f_tono(PT, v, x, y); B[y * 320 + x] = c; } }

function f_cimiento(R, x0, x1, y0, y1, sem, P = f_PPI) { R.rect(x0, y0, x1, y1, P[0]); const rh = Math.max(3, Math.round((y1 - y0) / 2)); for (let f = 0, y = y0; y < y1; f++, y += rh) for (let x = x0 + (f & 1 ? -3 : 0); x < x1;) { const w = Math.round(rh * (1.3 + h(x, f, sem) * 1.3)); for (let j = 0; j < rh - 1; j++) for (let i = 0; i < w - 1; i++) { const px = x + i, py = y + 1 + j; if (px < x0 || px > x1 || py > y1 || ((i === 0 || i === w - 2) && (j === 0 || j === rh - 2) && rh > 3)) continue; let c = f_tono(P, 0.62 - j / rh * 0.4 - i / w * 0.18 + (f_n(px * 4 + sem, py * 4) - 0.5) * 0.5 + (h(x, f, sem + 1) - 0.5) * 0.25, px, py); if (f_n(px * 5 + sem, py * 5 + 70) > 0.72) c = hex('#a89a56'); R.pset(px, py, c); } x += w; } }

function f_tejadoH(B, x0, x1, alero, cumbre, o) { const { sem = 0, PV = f_PV, nieve = 0, vuelo = 5, cae = 7 } = o, yc = (x) => cumbre + Math.sin(x * 0.07 + sem) * 1.6 + (f_n(x * 4 + sem, 30) - 0.5) * 4;
  for (let y = cumbre - 5; y <= alero + 4; y++) { const u = f_lim((y - cumbre) / (alero - cumbre)), xa = x0 - vuelo + (1 - u) * cae, xb = x1 + vuelo - (1 - u) * cae; for (let x = Math.max(0, Math.floor(xa)); x <= Math.min(319, xb); x++) { if (y < yc(x) || y < 0) continue; const bajo = alero + (f_n(x * 7 + sem, 5) - 0.35) * 6; if (y > bajo) continue; let v = 0.74 - u * 0.36 + (f_n(x * 4 + sem, y * 1 + sem) - 0.5) * 0.75 + (f_n(x + sem * 3, y * 2) - 0.5) * 0.5; if (y > bajo - 1.6) v = 0.08; if (y - yc(x) < 1.6) v += 0.18; if (x < xa + 1.5 || x > xb - 1.5) v -= 0.25;
    let c = f_tono(PV, v, x, y); if (nieve && f_n(x * 2 + sem, y * 3) < nieve * 1.15 - 0.05) c = f_tono(f_pal('8aa4c0 b4c8da dce8f0 ffffff'), 0.98 - u * 0.42 + (f_n(x * 3, y * 3) - 0.5) * 0.75 - (y > bajo - 3 ? 0.45 : 0), x, y); B[y * 320 + x] = c; } } }

function f_casa(R, B, q) { const { x0, x1, base, alero, cumbre, sem = 0 } = q, PV = q.PV ?? f_PV; f_turbaPared(B, x0, alero, x1, base, q.hf ?? 5, sem, q.PT, PV); const ci = Math.round((base - alero) * 0.34); f_cimiento(R, x0, x1, base - ci, base, sem + 3);
  for (let x = Math.max(0, x0); x <= Math.min(319, x1); x++) for (let y = alero; y < alero + 6; y++) B[y * 320 + x] = f_mez(B[y * 320 + x], f_K, 0.5 - (y - alero) * 0.07);   // la sombra del alero
  for (let y = alero; y <= base; y++) for (let i = 0; i < 5; i++) { if (x1 < 320) B[y * 320 + x1 - i] = f_mez(B[y * 320 + x1 - i], f_K, 0.4 - i * 0.08); if (i < 2 && x0 >= 0) B[y * 320 + x0 + i] = f_mez(B[y * 320 + x0 + i], PV[5], 0.2); }
  if (q.puerta) { const [a, b, al] = q.puerta, y0 = base - al; R.rect(a - 3, y0 - 3, b + 3, base, f_K); R.rect(a - 2, y0 - 2, b + 2, base, f_PMA[2]); R.rect(a - 2, y0 - 2, b + 2, y0 - 2, f_PMA[4]); for (let y = y0; y <= base; y++) { if (h(y, 1, sem) < 0.3) R.pset(a - 1, y, f_PMA[1]); R.pset(a - 2, y, f_PMA[4]); if (h(y, 2, sem) < 0.4) R.pset(b + 1, y, f_PMA[3]); } R.rect(a, y0, b, base, hex('#17141f')); f_interior(R, a, y0, b, base); R.rect(a - 3, base, b + 3, base + 1, f_PPI[3]); R.rect(a - 3, base + 2, b + 3, base + 2, f_PPI[1]); }
  if (q.ventana) { const [a, y0] = q.ventana; R.rect(a - 5, y0 - 4, a + 5, y0 + 4, f_K); R.rect(a - 4, y0 - 3, a + 4, y0 + 3, f_PMA[3]); R.rect(a - 3, y0 - 2, a + 3, y0 + 2, q.luz ? hex('#ffb648') : hex('#1a1824')); R.rect(a, y0 - 2, a, y0 + 2, f_PMA[2]); }
  f_tejadoH(B, x0, x1, alero, cumbre, q); }

// lo que se adivina por una puerta abierta: el suelo que recibe la luz, un banco y un caldero
function f_interior(R, a, y0, b, y1) { R.recorte([a, y0, b, y1]); for (let y = y1 - 8; y <= y1; y++) for (let x = a; x <= b; x++) if (f_b4(x, y) < (y - y1 + 9) / 11) R.pset(x, y, hex('#4a4038')); R.rect(b - 7, y1 - 14, b, y1 - 12, hex('#3c2e2a')); R.rect(b - 6, y1 - 12, b - 5, y1 - 5, hex('#2e2424')); R.linea(a + 5, y0, a + 5, y1 - 20, hex('#34303a')); R.disco(a + 5.5, y1 - 17, 3, hex('#2c2a34')); R.linea(a + 3, y1 - 19, a + 8, y1 - 19, hex('#54525c')); R.recorte(null); }

// una hoja de puerta de tablas que el viento abre y cierra; gozne en x, ang 0 cerrada … 1 abierta del todo hacia la cámara
function f_hoja(R, x, y0, y1, w, ang, lado = -1) { const a = Math.PI * (0.42 + ang * 0.46), c = Math.cos(a) * w * -lado, s = Math.sin(a) * 5, n = Math.max(2, Math.round(Math.abs(c))), d = c < 0 ? -1 : 1; for (let i = 0; i <= n; i++) { const u = i / n, X = x + d * i, yt = Math.round(y0 + s * u * 0.3), yb = Math.round(y1 + s * u), ta = Math.floor(u * 4 * 0.999), fil = (u * 4) % 1 < 1.2 * 4 / n; for (let y = yt; y <= yb; y++) { const v = (y - yt) / (yb - yt), hie = (v > 0.16 && v < 0.22) || (v > 0.74 && v < 0.8); R.pset(X, y, i === n || y === yt || y === yb ? f_K : hie ? (y & 1 ? hex('#54525c') : hex('#7a7882')) : fil ? f_PMA[1] : f_tono(f_PMA, 0.5 + ang * 0.15 + (h(ta, 1, 4) - 0.5) * 0.25 + (f_n(ta * 40 + X * 2, y) - 0.5) * 0.6, X, y)); } } R.disco(x + d * n * 0.8, Math.round((y0 + y1) / 2 + s * 0.4), 1.2, hex('#c0a060')); }

const f_viento = (t, k = 0) => f_lim(0.5 + 0.34 * Math.sin(t * 1.5 + k) + 0.2 * Math.sin(t * 3.4 + k * 2.3));

// la proa de tablas solapadas que toca la orilla (entra por la izquierda), con su roda, los clavos, el verdín de la quilla y el
// mástil con la vela recogida
function f_proa(R, B) {
  const MA = f_pal('2a1c1a 44302a 624432 80593c 9c734c b89262 d2b080'), bez = (v) => { const a = [116, 74], b = [109, 132], c = [64, 163]; return [a[0] * (1 - v) ** 2 + 2 * b[0] * v * (1 - v) + c[0] * v * v, a[1] * (1 - v) ** 2 + 2 * b[1] * v * (1 - v) + c[1] * v * v]; };
  // el mástil, la verga con la vela recogida y los cabos
  for (let y = 0; y < 100; y++) for (let i = 0; i < 5; i++) R.pset(8 + i, y, i === 0 || i === 4 ? f_K : MA[i === 1 ? 5 : i === 2 ? 4 : 2]);
  R.linea(12, 26, 112, 72, hex('#5c5046')); R.linea(12, 27, 112, 73, hex('#a8946c'), 4);
  for (let x = 0; x < 58; x++) { const y = 40 + Math.round(x * 0.16), g = 6 + Math.round(Math.sin(x * 0.55) * 1.6); for (let j = -2; j <= g; j++) R.pset(x, y + j, j === -2 || j === g ? f_K : (x % 11 === 5) ? hex('#6e5638') : f_tono(f_pal('8c7c64 b4a484 d4c6a4 eee2c4'), 0.85 - j / g * 0.7 + Math.sin(x * 0.55) * 0.12, x, y + j)); }
  for (let x = 6; x < 60; x += 11) R.linea(x - 1, 48 + x * 0.16, x - 1, 53 + x * 0.16, hex('#8a7048'));
  // el casco: ocho tracas que van de la roda a la izquierda del cuadro
  for (let v = 0; v <= 1; v += 0.0025) { const [sx, sy] = bez(v), yl = 97 + v * 64; for (let x = 0; x <= sx; x += 0.7) { const u = x / sx, y = yl + (sy - yl) * Math.pow(u, 2.1), f = v * 8, tr = Math.floor(f), q = f - tr; let w = 0.66 - v * 0.28 - q * 0.2 + (f_n(Math.floor(x * 0.7) + tr * 40, Math.floor(v * 190)) - 0.5) * 0.65 + (h(tr, 3, 8) - 0.5) * 0.14; if (q < 0.16) w += 0.24; let c; if (q > 0.86) c = MA[0]; else { c = f_tono(MA, w, x, y); if (q > 0.3 && q < 0.5 && Math.round(x) % 13 === (tr * 5) % 13) c = hex('#c8b89a'); else if (q > 0.5 && q < 0.62 && Math.round(x) % 13 === (tr * 5) % 13) c = MA[0]; if (v > 0.72 && f_n(x * 3, y * 3) > 0.95 - (v - 0.7) * 1.5) c = f_LIQ[1 + ((x + y) & 1)]; } R.pset(x, y, c); } }
  // la regala y la roda, que sube y se curva (sin cabeza tallada)
  for (let x = 0; x <= 116; x++) { const y = Math.round(97 + (74 - 97) * Math.pow(x / 116, 2.1)); R.pset(x, y - 4, f_K); R.pset(x, y - 3, MA[6]); R.pset(x, y - 2, MA[5]); R.pset(x, y - 1, MA[3]); R.pset(x, y, MA[1]); R.pset(x, y + 1, MA[0]); }
  const roda = []; for (let v = 1; v >= 0; v -= 0.02) roda.push(bez(v)); for (let k = 0; k <= 16; k++) { const a = k / 16; roda.push([116 + 2 * a - (a > 0.6 ? (a - 0.6) * 14 : 0), 74 - a * 30]); }
  for (const paso of [0, 1]) for (const [x, y] of roda) for (let i = paso ? -2 : -3; i <= (paso ? 3 : 4); i++) for (let j = 0; j < 2; j++) R.pset(x + i, y + j, !paso ? f_K : i < -0 ? MA[5] : i < 2 ? MA[4] : MA[2]);
  for (let k = 3; k < roda.length; k += 5) R.pset(roda[k][0], roda[k][1], MA[1]);
  R.disco(107, 44, 5, f_K); R.disco(107, 44, 4, (x, y) => f_tono(MA, 0.85 - (x - 104) * 0.03 - (y - 41) * 0.05, x, y)); R.disco(107, 44, 1.6, MA[1]);
  for (let k = 0; k < 5; k++) R.linea(112, 68 + k, 121, 69 + k, k & 1 ? hex('#8a7048') : hex('#c8ac78'));
}

function f_nieblaCerca(R, t, o) {
  const P = f_pal('7c929e 8ea2aa a2b3b8 b6c4c6 c9d3d0 dbe0d8 ebeadc f8f3e4'), HOR = 92, ac = f_sua(o.aclara ?? 1), nb = f_NB, ll = f_sua(o.llega ?? 1);
  f_cieloVivo(R, t, HOR, P, { sol: [236, 58, 8], disco: hex('#fffdf0'), base: 0.3, clara: 0.45 });
  const orilla = (x) => 137 + (x < 150 ? Math.pow((150 - x) / 150, 1.6) * 34 : 0) - (x > 150 ? Math.min(6, (x - 150) * 0.1) : 0), loma = (x) => 104 + (x < 176 ? Math.pow((176 - x) / 56, 1.9) * 42 : 0) - Math.sin(f_lim((x - 170) / 150) * 2.2) * 7;
  // el monte y las casas, que salen de la niebla
  const monte = f_capa(R, 'cMonte', (B) => f_roca(B, 100, 319, (x) => 82 + (x < 140 ? (140 - x) * 0.7 : 0) - f_lim((x - 110) / 120) * 40 - f_n(x * 2, 77) * 16 + f_lim((x - 266) / 40) * 22, 110, f_PG, { sem: 90, niebla: [nb, 0.86, 0.6], manto: f_LIQ, mantoN: 0.62, mantoU: 1 }));
  f_pega(R, monte, 0, 0, nb, (1 - ac) * 0.6);
  f_espejo(R, t, HOR, 179, f_AGUA, { brillo: P[6], m0: 0.24, m1: 0.36 });
  const tierra = f_capa(R, 'cTierra', (B) => {
    f_prado(B, (x) => (x > 118 ? loma(x) : 400), 150, f_pal('3c4c38 526444 6a7c50 84965e a2ae72 c0c48c'), { sem: 31, x0: 118, luz: (x, y) => -(y - 100) * 0.002, tierra: (x, y) => { const c = 196 + Math.sin((y - 112) * 0.09) * 16 + (y - 116) * -0.5; return y > 112 ? 1 - Math.abs(x - c) / (4 + (y - 108) * 0.32) : 0; }, PT: f_pal('544838 6e604a 8a7a5e a89878') });
    f_guijarros(R, 0, 319, (x) => Math.max(orilla(x), x < 120 ? 0 : 0), 179, f_pal('3a424a 566068 747e84 949c9e b4bab8 d6d8d2'), 12);
    f_matas(R, 46, 22, (a, b) => { const x = 150 + a * 168, y = loma(x) + 8 + b * 26; return y < orilla(x) - 1 ? [Math.round(x), Math.round(y)] : null; }, f_pal('34452f 5c7046 80945a a8b272'), [hex('#f0ead0'), hex('#e6c858')]);
    // leños de la marea, un arcón de piedra para varar y el secadero de pescado, vacío
    R.linea(236, 150, 268, 146, f_K); for (let k = 0; k < 4; k++) R.linea(236, 151 + k, 268, 147 + k, f_pal('d0c4ac b0a48c 8c8070 5e564e')[k]); R.disco(236.5, 153, 2, hex('#c8bca4')); R.pset(236, 152, hex('#6e665a'));
    for (const x of [262, 288, 312]) { R.linea(x - 5, 134, x + 1, 108, f_K); R.linea(x + 7, 134, x, 108, f_K); R.linea(x - 4, 134, x + 1, 109, f_PMA[4]); R.linea(x + 6, 134, x + 1, 109, f_PMA[3]); } for (const y of [111, 119]) { R.linea(256, y, 319, y, f_PMA[4]); R.linea(256, y + 1, 319, y + 1, f_K); } });
  const casas = f_capa(R, 'cCasas', (B) => { f_casa(R, B, { x0: 158, x1: 182, base: 109, alero: 99, cumbre: 91, puerta: [167, 171, 8], sem: 5, hf: 3, vuelo: 2, cae: 4 }); f_casa(R, B, { x0: 196, x1: 244, base: 119, alero: 99, cumbre: 82, puerta: [213, 222, 17], ventana: [234, 108], sem: 15, hf: 4, vuelo: 3, cae: 6 }); });
  f_pega(R, tierra); f_pega(R, casas, 0, 0, nb, 0.4 * (1 - ac) + 0.14);
  if (ac < 1) for (let y = 60; y < 142; y++) { const a = (1 - ac) * 0.97 * f_sua((146 - y) / 34); for (let x = 112; x < 320; x++) { const i = y * 320 + x; if (casas[i] || tierra[i]) R.buf[i] = f_mez(R.buf[i], nb, a); } }
  f_obj(R, t, [200, 98, 216, 126], () => f_hoja(R, 212, 102, 118, 9, f_viento(t, 1)), { niebla: [nb, 0.95 - ac * 0.8] });
  // cuervo que da saltitos junto al secadero y gaviotas
  { const s = (t * 0.7) % 1 < 0.2 ? 2 : 0, x = 288 + Math.round(Math.sin(t * 0.35) * 4), y = 109 - s; R.rect(x - 3, y - 4, x + 2, y - 1, f_K); R.rect(x + 1, y - 7, x + 3, y - 4, f_K); R.rect(x + 4, y - 6, x + 5, y - 5, hex('#5a5a66')); R.linea(x - 6, y - 1, x - 3, y - 3, f_K); R.pset(x - 1, y - 3, hex('#4a5270')); R.pset(x + 2, y - 6, hex('#e8ecec')); R.pset(x, y, f_K); }
  for (let k = 0; k < 4; k++) f_ave(R, (h(k, 1, 18) * 300 + t * (8 + k * 2)) % 340 - 10, 34 + k * 7 + Math.sin(t + k) * 3, t, f_mez(hex('#3a4654'), nb, 0.3 + 0.12 * k), 1, k);
  f_bruma(R, t, 74, 132, nb, 1.15 - ac * 0.6, 7, { k: 6, ym: 104, corte: 0.3 + ac * 0.1 });
  if (ac < 1) f_bruma(R, t, 60, 150, hex('#ccd6d6'), (1 - ac) * 1.3, 4, { k: 7, ym: 98, corte: 0.12 });
  // la espuma que lame los guijarros
  const ola = (x) => orilla(x) + 2 + Math.sin(t * 1.5 + x * 0.03) * 2.6 + Math.sin(x * 0.21 + t) * 0.8; for (let x = 0; x < 152; x++) { const y = ola(x), y0 = Math.round(orilla(x)) - 3; for (let q = y0; q < y; q++) { const i = q * 320 + x; R.buf[i] = f_mez(hex('#4a6872'), R.buf[i], 0.4); } R.pset(x, y, h(x >> 1, Math.floor(t * 4), 3) > 0.2 ? hex('#f0f6f2') : hex('#b8ccd0')); if (h(x, Math.floor(t * 3), 4) > 0.5) R.pset(x, y - 2, hex('#d0dedc')); }
  // la proa: llega, cabecea y se queda; su sombra en el agua y en las piedras
  const dx = Math.round(-(1 - ll) * 96), dy = Math.round(Math.sin(t * 1.2) * 0.9 * (1 - ll * 0.4)); const proa = f_capa(R, 'cProa', (B) => f_proa(R, B));
  for (let y = 150; y < 176; y++) for (let x = 0; x < 100 + dx; x++) { const d = Math.hypot((x - dx - 14) / 84, (y - 162) / 9); if (d < 1 && f_b4(x, y) < (1 - d) * 2.6) { const i = y * 320 + x; R.buf[i] = f_mez(R.buf[i], f_K, 0.5); } }
  f_pega(R, proa, dx, dy); for (let x = 0; x < 70 + dx; x++) { const y = 159 + dy + Math.round(Math.sin(t * 2 + x * 0.25)) + (x > 50 ? Math.round((x - 50) * 0.12) : 0); R.pset(x, y, hex('#e6f0ee')); if ((x + Math.floor(t * 5)) % 5 < 3) R.pset(x, y + 1, hex('#a8c0c6')); }
  // el cabo de amarre hasta la estaca y el ancla de hierro
  if (ll > 0.9) { const sx = 178, sy = 141; R.rect(sx - 2, sy - 9, sx + 2, sy + 1, f_K); R.rect(sx - 1, sy - 8, sx, sy, f_PMA[4]); R.pset(sx + 1, sy - 4, f_PMA[2]); let ax = 118, ay = 71 + dy; for (let k = 1; k <= 24; k++) { const u = k / 24, x = 118 + (sx - 118) * u, y = (71 + dy) * (1 - u) + (sy - 6) * u + Math.sin(u * Math.PI) * (13 + Math.sin(t * 1.2) * 1.5); R.linea(ax, ay + 1, x, y + 1, f_K); R.linea(ax, ay, x, y, k & 1 ? hex('#d8c08c') : hex('#a88c5c')); ax = x; ay = y; } for (let k = 0; k < 3; k++) R.linea(sx - 2, sy - 7 + k * 2, sx + 1, sy - 7 + k * 2, hex('#c8ac78')); }
  f_ancla(R, 118, 168); f_bruma(R, t, 128, 176, nb, 0.34, 13, { k: 9, corte: 0.52 });
  f_briznas(R, t, 262, 319, 180, (x) => (x - 258) * 0.3, f_pal('2a3a2c 4a5e3c 6a7e4c 94a062'), { sem: 41 });
  return { suelo: 158, horizonte: HOR, libre: [132, 300], roda: [118 + dx, 71 + dy], estaca: [178, 141], puerta: [217, 119], sol: [236, 58, 8] };
}

// un ancla de hierro tendida en los cantos: argolla, cepo de madera, caña y dos uñas
function f_ancla(R, x, y) { const H = f_pal('2a2c36 4a4c58 72747e a4a6aa'), g = (ax, ay, bx, by, r, P) => { const n = Math.ceil(Math.hypot(bx - ax, by - ay)); for (const w of [r + 1, r]) for (let k = 0; k <= n; k++) { const cx = ax + (bx - ax) * k / n, cy = ay + (by - ay) * k / n; R.disco(cx, cy, w, w > r ? f_K : (a, b) => P[b < cy - 0.3 ? 3 : 1]); } };
  for (let i = -16; i <= 18; i++) for (let j = 0; j < 2; j++) R.pset(x + i, y + 6 + j, f_mez(R.pget(x + i, y + 6 + j), f_K, 0.45)); const arco = []; for (let k = 0; k <= 12; k++) { const a = -1.25 + k / 12 * 2.5; arco.push([x + 4 + Math.cos(a) * 11, y + Math.sin(a) * 10]); }
  for (const w of [2.6, 1.6]) for (let k = 0; k < 12; k++) for (let q = 0; q < 1; q += 0.25) { const X = lerp(arco[k][0], arco[k + 1][0], q), Y = lerp(arco[k][1], arco[k + 1][1], q); R.disco(X, Y, w, w > 2 ? f_K : (a, b) => H[b < Y ? 3 : 2]); }
  g(x - 14, y, x + 14, y, 1.3, H); for (const s of [-1, 1]) { const [X, Y] = s < 0 ? arco[0] : arco[12]; R.poligono([[X - 6, Y + s], [X + 3, Y + s * 5], [X + 3, Y - s * 3]], f_K); R.poligono([[X - 4, Y + s], [X + 2, Y + s * 3], [X + 2, Y - s * 2]], H[3]); } g(x - 11, y - 8, x - 11, y + 8, 1.2, f_PMA.slice(1, 5)); R.anillo(x - 18, y, 3.4, f_K); R.anillo(x - 18, y, 2.4, H[3]); }

const f_PG0 = f_pal('34472f 486039 5f7a42 7a9450 98aa5e b8be78'), f_FL = [hex('#f2ecd4'), hex('#ecc84c'), hex('#d8a0c0')];

// un paño tendido que ondea, a rayas de lana
function f_pano(R, x, y, w, al, t, P, k) { for (let i = 0; i <= w; i++) { const on = Math.sin(t * 3 - i * 0.35 + k), dx = Math.round(on * 1.2), a = al + Math.round(Math.sin(t * 2.2 + i * 0.5 + k) * 1.4); for (let j = 0; j <= a; j++) { const ra = Math.floor(j / 4) % 3; R.pset(x + i + Math.round(dx * j / al), y + j, i === 0 || i === w || j === a ? f_K : f_mez(P[ra], on > 0.3 ? hex('#fff4d8') : f_K, on > 0.3 ? 0.14 : on < -0.4 ? 0.2 : 0)); } } }

// el telar de pesas con la tela a medias: los hilos cuelgan de ella con sus pesas de piedra, que se mecen
function f_telar(R, x, y, t, s = 1) { const w = Math.round(13 * s), H = Math.round(32 * s); for (const d of [-1, 1]) { R.rect(x + d * w - 1, y - H, x + d * w + 1, y, f_K); R.linea(x + d * w, y - H + 1, x + d * w, y, f_PMA[4]); } R.rect(x - w - 3, y - H - 1, x + w + 3, y - H + 2, f_K); R.rect(x - w - 2, y - H, x + w + 2, y - H, f_PMA[5]); R.rect(x - w - 2, y - H + 1, x + w + 2, y - H + 1, f_PMA[3]);
  const m = Math.round(H * 0.42), TL = [hex('#b04a3a'), hex('#e8dcbc'), hex('#4a7088'), hex('#e8dcbc'), hex('#c89a48')]; for (let j = 0; j < m; j++) for (let i = -w + 2; i <= w - 2; i++) { const borde = m - Math.round((f_n(i * 9 + 300, 7) - 0.3) * 4 * s); if (j > borde) continue; let c = TL[Math.floor(j / (3 * s)) % 5]; if (Math.floor(j / (3 * s)) % 5 === 0 && (i + j) % 4 === 0) c = hex('#e8c878'); if ((i + j) & 1) c = f_mez(c, f_K, 0.12); if (i > w - 4) c = f_mez(c, f_K, 0.25); R.pset(x + i, y - H + 3 + j, c); }
  for (let i = -w + 3; i <= w - 3; i += 2) { const b = Math.sin(t * 1.8 + i * 0.3) * 1.2, y0 = y - H + 3 + m - 1, y1 = y - Math.round(5 * s) - (i & 2 ? 0 : 2); R.linea(x + i, y0, x + i + b, y1, hex('#cfc4a8')); if (((i + 60) >> 1) % 2 === 0) { R.rect(x + i + b - 1, y1, x + i + b + 1, y1 + 3, f_K); R.pset(x + i + b, y1 + 1, hex('#a8a498')); R.pset(x + i + b, y1 + 2, hex('#76746e')); } }
  R.rect(x - w - 1, y - Math.round(H * 0.4), x + w + 1, y - Math.round(H * 0.4), f_PMA[2]); }

// un cubo de duelas volcado, que el viento mece, con su charquito
function f_cubo(R, x, y, t, s = 1) { const g = Math.sin(t * 1.7) * 1.4; for (let i = -9 * s; i <= 14 * s; i++) R.pset(x + i, y + 1, f_mez(R.pget(Math.round(x + i), y + 1), f_K, 0.5)); x = Math.round(x + g); const w = Math.round(12 * s), a = Math.round(5 * s); for (let i = 0; i <= w; i++) { const r = a - Math.round((1 - i / w) * 1.5); for (let j = -r; j <= r; j++) { const ar = i === 2 || i === w - 2, u = Math.floor((j + g * 2 + 40) / 3) & 1; R.pset(x - w + i, y - a + j, Math.abs(j) === r || i === 0 ? f_K : ar ? hex('#8a8890') : f_tono(f_PMA, 0.72 - (j + r) / (2 * r) * 0.45 + (u ? 0.1 : -0.06), i, j)); } } for (let j = -a; j <= a; j++) for (let i = -2; i <= 2; i++) { const d = (i / 2.6) ** 2 + (j / (a + 0.3)) ** 2; if (d < 1) R.pset(x + i, y - a + j, d > 0.6 ? f_PMA[4] : hex('#241c24')); } for (let k = 0; k <= 8; k++) { const u = k / 8 * Math.PI; R.pset(x + 1 + Math.round(Math.sin(u) * 5 * s), y - a - a + Math.round(k / 8 * a * 2), hex('#5a5862')); } }

function f_murete(R, x0, x1, y, sem) { for (let x = x0; x < x1; x += 7) { const k = Math.round(x); f_piedra(R, x + 3, y + Math.round(h(k, 1, sem) * 1.4), 4, 3, f_PPI, k, f_LIQ.slice(1, 3)); if (h(k, 2, sem) > 0.2) f_piedra(R, x + 6, y - 5, 4, 2, f_PPI, k + 9, f_LIQ.slice(1, 3)); if (h(k, 3, sem) > 0.55) f_piedra(R, x + 3, y - 9, 3, 2, f_PPI, k + 4); } }

function f_granjasGeneral(R, t, o) {
  const P = f_pal('7a98a8 8da8b4 a2b8c0 b8c8ca ccd6d2 dee2d8 efecdc faf5e4'), HOR = 84, nb = hex('#c6d0cc');
  f_cieloVivo(R, t, HOR + 10, P, { sol: [146, 36, 7], disco: hex('#fffcec'), base: 0.22, clara: 0.55 });
  const fondo = f_capa(R, 'gFondo', (B) => {
    f_roca(B, 0, 319, (x) => 58 - Math.sin(x * 0.017 + 0.6) * 16 - f_n(x * 2, 150) * 18 + (x > 262 ? (x - 262) * 0.35 : 0), 86, f_PG, { sem: 44, e: 2, niebla: [nb, 0.78, 0.62], manto: f_LIQ, mantoN: 0.62, mantoU: 1 });
    for (let y = 85; y < 90; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = f_tono(f_pal('7c98a4 9ab2ba bccccc dce4de'), 0.4 + (f_n(x, y * 9) - 0.4) * 1.2, x, y);
    f_prado(B, (x) => 90 + Math.sin(x * 0.02) * 2, 179, f_PG0, { sem: 3, niebla: [nb, 0.55], luz: (x, y) => (y > 142 ? 0.06 : 0) - (y > 166 ? (y - 166) * 0.014 : 0), tierra: (x, y) => { const a = 70 + (y - 140) * 0.9 + Math.sin(y * 0.2) * 2, b = 210 - (y - 136) * 0.8 + Math.sin(y * 0.17) * 2; const an = 6 + (y - 132) * 0.24; return y < 134 ? 0 : Math.max(1 - Math.abs(x - a) / an, 1 - Math.abs(x - b) / an, y > 148 && y < 166 ? 0.9 - Math.abs(y - 157) / 9 - (x < 84 || x > 196 ? 0.8 : 0) : 0); }, PT: f_pal('4e4234 6a5a44 86745a a49274') });
    f_murete(R, 124, 166, 104, 8); for (let k = 0; k < 6; k++) R.pset(124 + k * 7, 95, 0);
    f_casa(R, B, { x0: 276, x1: 319, base: 118, alero: 104, cumbre: 90, puerta: [290, 296, 12], sem: 60, hf: 4, vuelo: 3, cae: 6 }); for (let y = 82; y < 120; y++) for (let x = 268; x < 320; x++) { const i = y * 320 + x; B[i] && (B[i] = f_mez(B[i], nb, 0.32)); }
    f_casa(R, B, { x0: 164, x1: 262, base: 136, alero: 102, cumbre: 76, puerta: [202, 218, 32], ventana: [242, 114], sem: 21, hf: 6, cae: 14 });
    f_casa(R, B, { x0: 6, x1: 122, base: 140, alero: 104, cumbre: 72, puerta: [62, 78, 33], ventana: [28, 116], sem: 0, hf: 6, cae: 16 });
    for (let x = 0; x < 320; x++) for (const [a, b, y] of [[0, 126, 141], [160, 266, 137]]) if (x > a && x < b) for (let j = 0; j < 4; j++) { const i = (y + j) * 320 + x; B[i] = f_mez(B[i], f_K, 0.4 - j * 0.1); }
    f_murete(R, 262, 322, 142, 30);
    f_matas(R, 120, 50, (a, b, k) => { const x = a * 320, y = 142 + b * 36; return (Math.abs(x - 70) < 12 && y < 156) || (Math.abs(x - 210) < 12 && y < 156) || (x > 84 && x < 196 && y > 146 && y < 166) ? null : [Math.round(x), Math.round(y), 1.2]; }, f_PG0, f_FL);
    for (const [x, y, r] of [[186, 146, 4], [136, 143, 3], [30, 150, 4]]) f_piedra(R, x, y, r, 2, f_PPI, x, f_LIQ.slice(1, 3)); });
  f_pega(R, fondo);
  for (let k = 0; k < 4; k++) f_ave(R, (h(k, 1, 28) * 340 + t * (9 + k * 2)) % 340 - 10, 46 + k * 5 + Math.sin(t + k) * 3, t, hex('#5c6c76'), 1, k);
  f_bruma(R, t, 66, 112, nb, 1.15, 6, { k: 11, ym: 90, corte: 0.32 });
  // la bruma no pasa por delante de las casas de cerca: se vuelven a poner sus tejados
  for (let y = 66; y < 113; y++) for (let x = 0; x < 268; x++) if ((x < 128 && y > 70) || (x > 157 && y > 74)) { const c = fondo[y * 320 + x], u = y / 113; if (c && ((x < 128 && x > 0 && y > 70 + (x < 22 ? 22 - x : x > 110 ? (x - 110) * 1.9 : 0)) || (x > 157 && y > 74 + (x < 174 ? (174 - x) * 1.9 : x > 250 ? (x - 250) * 1.9 : 0)))) R.buf[y * 320 + x] = f_mez(c, nb, 0.03); }
  // la cumbrera viva: briznas que se peinan con el viento
  f_briznas(R, t, 24, 106, 73, () => 6, f_PV, { sem: 61, paso: 2 }); f_briznas(R, t, 180, 246, 77, () => 6, f_PV, { sem: 62, paso: 2 });
  // animales sueltos: una vaca en el prado de en medio, otra junto al murete, ovejas; y una oveja que pasta en el tejado
  const an = (x, k, v = 1.2) => x + Math.sin(t * 0.25 * v + k) * 4; if (o.animales !== false) {
    c_vaca(R, Math.round(an(146, 0)), 128, t, { escala: 1, pal: 0, come: true, dir: -1 }); c_oveja(R, Math.round(an(236, 2)), 84, t, { escala: 1, come: true, dir: 1, pal: 0 });
    c_oveja(R, Math.round(an(136, 5)), 141, t + 2, { escala: 1, come: true, dir: 1, pal: 1 }); c_vaca(R, Math.round(an(284, 3)), 158, t + 1, { escala: 1, pal: 1, come: Math.sin(t * 0.5) > -0.3, dir: -1 }); c_oveja(R, Math.round(an(24, 4)), 160, t + 3, { escala: 1, come: true, dir: 1, pal: 0 }); }
  // el tendal entre las dos casas
  { R.rect(303, 110, 306, 141, f_K); R.linea(304, 111, 304, 141, f_PMA[4]); R.linea(262, 111, 304, 112, hex('#6a5c4c')); f_pano(R, 267, 112, 13, 12, t, [hex('#b8503e'), hex('#ecdcb8'), hex('#d07048')], 0); f_pano(R, 285, 112, 12, 11, t, [hex('#5a7c94'), hex('#dce4e0'), hex('#7c9cb0')], 2); }
  f_telar(R, 102, 142, t); f_cubo(R, 100, 151, t);
  f_hoja(R, 61, 107, 140, 17, f_viento(t, 0)); f_hoja(R, 219, 104, 136, 16, f_viento(t, 2.2), 1);
  f_bruma(R, t, 120, 174, nb, 0.62, 14, { k: 12, ym: 142, corte: 0.46 });
  return { suelo: 156, horizonte: HOR, puertas: [[70, 140], [210, 136]], telar: [102, 142], cubo: [100, 151], ovejaTejado: [236, 84], libre: [80, 250] };
}

// LA OVEJA DUEÑA DE LA CASA (gag 6): de cara, con cuernos enroscados, ojos de párpado caído y las pezuñas en el alféizar;
// (x, y) es el alféizar, u cuánto ha salido, y rumia, parpadea, mira a los lados y abre la boca con o.bala
const f_LA = f_pal('8a7a6c b0a08c d0c2a8 e8dec6 f8f2e0 fffcf2'), f_CA = f_pal('5e4a48 8a726c b2978a d4bca8 f0dcc4'), f_CU = f_pal('5a4634 86694a b0906a d8bc92');

function f_ovejaDuena(R, x, y, t, u, o) {
  const cy = y - 21 + Math.round((1 - u) * 44) + Math.round(Math.sin(t * 1.6) * 0.6), mira = Math.round(Math.sin(t * 0.55) * 2.4), hx = x + mira, mas = Math.sin(t * 5.5), bal = o.bala ? 1 : 0;
  const lana = []; for (let k = 0; k < 15; k++) { const a = Math.PI * (0.95 + k / 14 * 1.1); lana.push([x + Math.cos(a) * 21, cy + 18 + Math.sin(a) * 14, 6.5]); } for (const [a, b, r] of [[-12, 14, 10], [12, 14, 10], [0, 20, 15], [-17, 22, 9], [17, 22, 9]]) lana.push([x + a, cy + b, r]);
  for (const [a, b, r] of lana) R.disco(a, b, r + 1, f_K); for (const [a, b, r] of lana) R.disco(a, b, r, (px, py) => f_tono(f_LA, 0.78 - (py - cy - 4) * 0.017 - Math.abs(px - x - 3) * 0.006 + (((px - a) ** 2 + (py - b - 1) ** 2) > r * r * 0.72 ? -0.2 : 0.05) + (h(px, py, 3) - 0.5) * 0.12, px, py));
  // las orejas y los cuernos (dos vueltas de anillos)
  for (const d of [-1, 1]) { const ox = hx + d * 11, oy = cy - 1 + Math.round(Math.sin(t * 2.3 + d) * 1); R.poligono([[ox - d * 2, oy - 4], [ox + d * 11, oy - 1], [ox + d * 12, oy + 3], [ox - d * 1, oy + 4]], f_K); R.poligono([[ox - d * 2, oy - 3], [ox + d * 10, oy], [ox + d * 10, oy + 2], [ox - d * 1, oy + 3]], f_CA[2]); R.linea(ox + d, oy + 1, ox + d * 8, oy + 1, hex('#d8a090')); }
  // la cara: larga, más clara en el morro
  const an = (j) => (j < 4 ? 7 + j * 0.8 : j < 14 ? 10 - (j - 4) * 0.22 : 7.8 - (j - 14) * 0.1 + (j > 22 ? -(j - 22) * 1.2 : 0)); const lar = 26 + bal * 2;
  for (let j = -1; j <= lar; j++) { const w = Math.round(an(Math.max(0, j))), k = j > 17 ? Math.round(mas * 1.1) : 0; for (let i = -w - 1; i <= w + 1; i++) { const bor = Math.abs(i) > w || j === -1 || j === lar; R.pset(hx + i + k, cy - 8 + j, bor ? f_K : f_tono(f_CA, 0.66 - i * 0.022 - (Math.abs(i) > w - 2 ? 0.2 : 0) + (j > 13 ? 0.22 : 0) + (Math.abs(i) < 2 && j < 15 ? 0.14 : 0), hx + i, j)); } }
  // el flequillo de lana
  for (const [a, b, r] of [[-7, -9, 5], [7, -9, 5], [0, -11, 6.5], [-3, -7, 4], [4, -7, 4]]) R.disco(hx + a, cy + b, r + 1, f_K); for (const [a, b, r] of [[-7, -9, 5], [7, -9, 5], [0, -11, 6.5], [-3, -7, 4], [4, -7, 4]]) R.disco(hx + a, cy + b, r, (px, py) => f_tono(f_LA, 0.92 - (py - cy + 14) * 0.035 + (((px - hx - a) ** 2 + (py - cy - b) ** 2) > r * r * 0.7 ? -0.16 : 0), px, py));
  for (const d of [-1, 1]) for (const paso of [0, 1]) for (let k = 0; k <= 46; k++) { const a = k / 46 * 6.6, r = 8.2 - k / 46 * 5.6, gx = hx + d * (15 + Math.cos(a + 2.7) * r * 1.02), gy = cy - 6 + Math.sin(a + 2.7) * -r * -1 * 0.95, g = 2.7 - k / 46 * 1.6; R.disco(gx, gy, paso ? g : g + 1, paso ? (k % 5 === 0 ? f_CU[0] : (px, py) => f_CU[py < gy ? 3 : px * d > gx * d ? 1 : 2]) : f_K); }
  // los ojos: grandes, ámbar, con la pupila tumbada y el párpado de quien no tiene prisa
  const par = (t % 3.4) < 0.16; for (const d of [-1, 1]) { const ex = hx + d * 6, ey = cy + 1; R.rect(ex - 3, ey - 2, ex + 3, ey + 1, f_K); R.rect(ex - 2, ey + 2, ex + 2, ey + 2, f_K); if (!par) { R.rect(ex - 2, ey - 1, ex + 2, ey + 1, hex('#f0c050')); R.rect(ex - 1 + Math.sign(mira), ey, ex + 1 + Math.sign(mira), ey, f_K); R.pset(ex - 2, ey - 1, hex('#fff6d0')); } R.rect(ex - 2, ey - 2, ex + 2, par ? ey + 1 : ey - 2, f_CA[1]); R.rect(ex - 3, ey - 4, ex + 3, ey - 4, f_CA[1]); }
  // el morro: los ollares, la boca que rumia y una brizna de heno
  const mx = hx + Math.round(mas * 1.1), my = cy + 10; R.rect(mx - 4, my, mx - 2, my + 1, f_K); R.rect(mx + 2, my, mx + 4, my + 1, f_K); R.rect(mx - 1, my + 1, mx + 1, my + 1, hex('#d08c84')); R.linea(mx, my + 2, mx, my + 3, f_CA[0]); if (bal) { R.rect(mx - 4, my + 4, mx + 4, my + 8, f_K); R.rect(mx - 3, my + 6, mx + 3, my + 7, hex('#d86a70')); } else { R.linea(mx - 5, my + 4, mx + 5, my + 4, f_CA[0]); R.pset(mx - 5, my + 3, f_CA[0]); R.pset(mx + 5, my + 3, f_CA[0]); for (let i = 0; i < 9; i++) R.pset(mx + 4 + i, my + 4 + Math.round(Math.sin(i * 0.3 + mas * 0.5) * 1.4), i > 6 ? hex('#f4dc84') : hex('#d8b458')); }
  // las pezuñas en el alféizar
  if (u > 0.8) for (const d of [-1, 1]) { const px = x + d * 17, a = Math.round((u - 0.8) * 5 * 9); R.rect(px - 4, y - a, px + 4, y + 1, f_K); R.rect(px - 3, y - a + 1, px + 3, y - 4, f_CA[2]); R.rect(px - 3, y - a + 1, px - 2, y - 4, f_CA[4]); R.rect(px - 3, y - 3, px + 3, y, hex('#443a40')); R.rect(px, y - 3, px, y, f_K); R.pset(px - 2, y - 3, hex('#7a6e70')); }
}

function f_granjasCerca(R, t, o) {
  const fondo = f_capa(R, 'vFondo', (B) => {
    f_turbaPared(B, 0, 30, 319, 130, 9, 4, f_pal('2e2520 453629 5e4a35 7a6246 95795a ac9070')); f_cimiento(R, 0, 319, 120, 148, 9);
    // el tejado, con el alero que cuelga y su sombra en la pared; arriba a la derecha, tranquilo
    for (let y = 0; y < 48; y++) for (let x = 0; x < 320; x++) { const bajo = 40 + (f_n(x * 5, 12) - 0.4) * 11; if (y < bajo) { const cal = x > 258 || y < 22 ? 0.5 : 1; B[y * 320 + x] = f_tono(f_PV, 0.52 + y * 0.004 + ((f_n(x * 4, y) - 0.5) * 0.9 + (f_n(x * 2, y * 3 + 40) - 0.5) * 0.6) * cal - (y > bajo - 3 ? 0.35 : 0), x, y, 0.9 * cal); } }
    // matas, margaritas y dos rollizos con piedras que sujetan el tejado (donde no están ni el año ni Atom)
    for (let k = 0; k < 150; k++) { const x = Math.round(h(k, 1, 97) * 320), y = Math.round(6 + h(k, 2, 97) * 32); if (y < 24 && (x < 176 || x > 262)) continue; const c = h(k, 3, 97) < 0.5 ? f_PV[1] : f_PV[5]; for (const d of [-1, 0, 1]) R.linea(x + d, y, x + d * 2, y - 3 + Math.abs(d), c); if (k % 6 === 0) { R.rect(x, y - 5, x + 1, y - 4, f_FL[k % 12 ? 0 : 1]); } }
    for (const [a, b, y] of [[176, 262, 15], [-4, 120, 31], [150, 266, 32]]) { for (let x = Math.max(0, a); x < Math.min(320, b); x++) { const Y = y + Math.round(Math.sin(x * 0.05) * 0.8); R.pset(x, Y - 1, f_K); for (let j = 0; j < 4; j++) R.pset(x, Y + j, f_tono(f_PMA, 0.85 - j * 0.2 + (f_n(x, j * 9 + y) - 0.5) * 0.5, x, Y + j)); R.pset(x, Y + 4, f_K); R.pset(x, Y + 5, f_mez(R.pget(x, Y + 5), f_K, 0.4)); } for (let x = Math.max(10, a + 14); x < b - 8 && x < 316; x += 41) f_piedra(R, x, y + 1, 5, 3, f_PPI, x, f_LIQ.slice(1, 3)); }
    for (let x = 0; x < 320; x++) { const yb = Math.round(40 + (f_n(x * 5, 12) - 0.4) * 11); for (let y = yb; y < yb + 16; y++) B[y * 320 + x] = f_mez(B[y * 320 + x], f_K, 0.62 * (1 - (y - yb) / 17)); }
    // luz de la tarde nublada: la pared se apaga hacia los lados
    for (let y = 48; y < 148; y++) for (let x = 0; x < 320; x++) { const d = Math.abs(x - 160) / 160; if (d > 0.4) B[y * 320 + x] = f_mez(B[y * 320 + x], hex('#232634'), Math.floor((d - 0.4) * 0.75 * 8 + f_b4(x, y)) / 8); }
    f_prado(B, (x) => 147 + Math.sin(x * 0.05) * 1.2, 179, f_PG0, { sem: 23, luz: (x, y) => -0.05 - (y - 146) * 0.002, tierra: (x, y) => 1 - Math.hypot((x - 160) / 110, (y - 160) / 13), PT: f_pal('4a3e32 665642 84725a a08e72') });
    for (let x = 0; x < 320; x++) for (let j = 0; j < 5; j++) B[(147 + j) * 320 + x] = f_mez(B[(147 + j) * 320 + x], f_K, 0.5 - j * 0.1);
    f_matas(R, 70, 52, (a, b) => [Math.round(a * 320), Math.round(149 + (b < 0.5 ? b * 6 : 22 + b * 8)), 1.3], f_PG0, f_FL);
    // el marco de la ventana y sus contraventanas abiertas
    const T = (x0, y0, x1, y1, ver) => { R.rect(x0 - 1, y0 - 1, x1 + 1, y1 + 1, f_K); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) R.pset(x, y, f_tono(f_PMA, 0.66 + (ver ? (f_n(x * 9, y) - 0.5) * 0.7 - (x - x0) / (x1 - x0 || 1) * 0.2 : (f_n(x, y * 9) - 0.5) * 0.7 - (y - y0) / (y1 - y0 || 1) * 0.35), x, y)); };
    for (const [a, b] of [[88, 118], [202, 232]]) { T(a, 76, b, 128, true); for (const x of [a + 10, a + 20]) R.linea(x, 76, x, 128, f_PMA[0]); for (const y of [84, 117]) { R.rect(a, y, b, y + 4, f_PMA[2]); R.rect(a, y, b, y, f_PMA[4]); R.rect(a, y + 5, b, y + 5, f_K); for (const x of [a + 4, a + 15, a + 26]) R.pset(x, y + 2, hex('#b8b4ac')); } for (let y = 129; y < 133; y++) for (let x = a - 1; x < b + 4; x++) B[y * 320 + x] = f_mez(B[y * 320 + x], f_K, 0.5 - (y - 129) * 0.1); }
    T(119, 70, 201, 76, false); T(119, 77, 125, 126, true); T(195, 77, 201, 126, true); R.rect(126, 77, 194, 126, hex('#1a1520'));
    // la sala que se adivina dentro: vigas, una balda con cuencos
    for (let y = 77; y <= 126; y++) for (let x = 126; x <= 194; x++) R.pset(x, y, f_tono(f_pal('241c28 34262e 463238 5c4238'), 0.35 + (f_n(x * 5, y) - 0.5) * 0.6 + (y > 80 && y < 84 ? 0.5 : 0) - Math.abs(x - 160) * 0.006, x, y)); R.rect(130, 96, 190, 97, hex('#4a3630')); for (const x of [135, 146, 176, 185]) { R.rect(x - 3, 92, x + 3, 95, hex('#5e463a')); R.rect(x - 3, 92, x + 3, 92, hex('#7c5e48')); }
    T(114, 127, 206, 132, false); for (let y = 133; y < 138; y++) for (let x = 113; x < 210; x++) B[y * 320 + x] = f_mez(B[y * 320 + x], f_K, 0.55 - (y - 133) * 0.1);
    // a la izquierda, la horca y el rastrillo apoyados, un cubo en su clavija; a la derecha, un banco y una cuerda enrollada
    for (const [a, b, c, d] of [[30, 150, 38, 74], [48, 151, 44, 82]]) { R.linea(a - 1, b, c - 1, d, f_K); R.linea(a + 2, b, c + 2, d, f_K); R.linea(a, b, c, d, f_PMA[5]); R.linea(a + 1, b, c + 1, d, f_PMA[3]); } for (const dx of [-5, 0, 5]) { R.linea(38, 74, 38 + dx, 60, f_K); R.linea(39 + dx, 74 - 5, 39 + dx, 59, f_K); R.linea(38 + dx, 69, 38 + dx, 59, f_PMA[4]); } R.linea(33, 70, 44, 70, f_PMA[4]); R.rect(34, 79, 55, 82, f_K); R.rect(35, 80, 54, 81, f_PMA[4]); for (let x = 35; x < 55; x += 4) { R.rect(x, 74, x + 1, 79, f_K); R.pset(x, 75, f_PMA[5]); R.pset(x, 77, f_PMA[4]); }
    R.rect(66, 78, 70, 80, f_K); R.rect(66, 79, 69, 79, f_PMA[5]); for (let j = 0; j < 15; j++) { const w = 8 - Math.round(j * 0.16); for (let i = -w; i <= w; i++) R.pset(68 + i, 92 + j, Math.abs(i) === w || j === 0 || j === 14 ? f_K : j === 3 || j === 11 ? hex('#8a8890') : f_tono(f_PMA, 0.72 - (i + w) / (2 * w) * 0.5 + (((i + 30) >> 2) & 1 ? 0.08 : -0.05), i, j)); } for (let k = 0; k <= 16; k++) R.pset(60 + k, 92 - Math.round(Math.sin(k / 16 * Math.PI) * 11), hex('#5a5862'));
    for (let r = 10; r > 3; r--) R.disco(256, 88, r, r === 10 || r === 4 ? f_K : r & 1 ? hex('#b89c68') : hex('#8a7048')); R.disco(256, 88, 3, hex('#4a3a2c')); R.rect(254, 74, 258, 78, f_K); R.rect(255, 75, 257, 77, f_PMA[4]); R.linea(262, 95, 265, 106, hex('#a88c5c'));
    R.rect(238, 141, 302, 146, f_K); for (let y = 142; y < 146; y++) for (let x = 239; x < 302; x++) R.pset(x, y, f_tono(f_PMA, 0.85 - (y - 142) * 0.18 + (f_n(x, y * 11) - 0.5) * 0.5, x, y)); for (const x of [244, 292]) { R.rect(x, 146, x + 5, 155, f_K); R.rect(x + 1, 146, x + 3, 154, f_PMA[3]); R.pset(x + 1, 150, f_PMA[4]); } for (let x = 240; x < 304; x++) R.pset(x, 156, f_mez(R.pget(x, 156), f_K, 0.4));
    R.rect(250, 137, 262, 140, f_K); R.rect(251, 138, 261, 139, f_PMA[4]); R.rect(251, 137, 261, 137, f_PMA[5]); });
  f_pega(R, fondo);
  // el alero que cuelga y se mece
  for (let x = 0; x < 320; x += 2) { const y = 40 + (f_n(x * 5, 12) - 0.4) * 11, a = 4 + h(x, 1, 88) * 6, w = Math.sin(t * 2 - x * 0.05) * 1.6; for (let i = 0; i < a; i++) R.pset(Math.round(x + w * (i / a) ** 2), Math.round(y - 2 + i), i > a - 2 ? f_PV[1] : f_PV[2 + (x >> 1) % 2]); }
  const u = f_sua(o.asoma ?? 1), corr = f_sua(f_lim((o.asoma ?? 1) * 2.2)); R.recorte([126, 77, 194, 126]); f_ovejaDuena(R, 160, 126, t, u, o);
  // la cortina de lana: cerrada, y la oveja la aparta
  for (const d of [-1, 1]) { const w = Math.round(lerp(35, 11, corr)); for (let i = 0; i <= w; i++) { const x = d < 0 ? 126 + i : 194 - i, pl = Math.sin(i * lerp(0.55, 1.5, corr) + t * 1.2 + d), al = 47 - Math.round(corr * (i / w) * 5) + Math.round(Math.sin(t * 2.1 + i * 0.4) * 0.8); for (let j = 0; j <= al; j++) { const ra = j % 16; let c = ra < 2 ? hex('#e8d8b0') : ra === 7 || ra === 9 ? hex('#c89848') : hex('#a04a40'); c = f_mez(c, pl > 0.35 ? hex('#ffd8b0') : f_K, pl > 0.35 ? 0.16 : pl < -0.2 ? 0.34 : 0.06); if (i === w || j === al) c = f_K; else if (i === w - 1) c = f_mez(c, f_K, 0.3); R.pset(x, 78 + j, c); } } }
  R.rect(126, 77, 194, 79, f_K); R.rect(126, 78, 194, 78, f_PMA[4]); R.recorte(null);
  // el alféizar se repinta por delante, con las pezuñas encima
  if (u > 0.8) for (const d of [-1, 1]) { const px = 160 + d * 17; R.rect(px - 4, 126, px + 4, 129, f_K); R.rect(px - 3, 126, px + 3, 128, hex('#4c4248')); R.rect(px, 126, px, 128, f_K); R.pset(px - 2, 126, hex('#8a7e80')); }
  // un manojo de hierbas colgado y un escribano nival en el banco
  { const w = Math.sin(t * 1.9) * 1.5; R.linea(296, 62, 296 + w * 0.4, 72, hex('#8a7048')); for (let k = 0; k < 9; k++) R.linea(296 + w * 0.4, 72, 291 + k * 1.3 + w, 88 + (k % 3) * 2, k & 1 ? hex('#7a8a4e') : hex('#a0a060')); for (let k = 0; k < 5; k++) R.disco(291 + k * 2.6 + w, 90 + (k % 2) * 2, 1.2, hex('#c8a8c0')); }
  { const x = 281 + (Math.floor(t * 1.4) % 4), s = (t * 1.4) % 1 < 0.25 ? 2 : 0, y = 140 - s; R.rect(x - 4, y - 5, x + 2, y - 1, f_K); R.rect(x - 3, y - 4, x + 1, y - 2, hex('#f4f0e4')); R.rect(x - 4, y - 4, x - 2, y - 4, hex('#4a4248')); R.rect(x + 1, y - 8, x + 4, y - 5, f_K); R.rect(x + 2, y - 7, x + 3, y - 6, hex('#f4e8d0')); R.pset(x + 5, y - 6, hex('#d89a3c')); R.pset(x + 3, y - 7, f_K); R.linea(x - 7, y - 2, x - 4, y - 3, f_K); R.pset(x - 1, y, f_K); }
  f_bruma(R, t, 118, 178, hex('#c6d0cc'), 0.34, 12, { k: 15, corte: 0.5 });
  return { suelo: 162, ventana: [126, 77, 194, 126], alfeizar: 127, oveja: [160, 105], banco: [238, 141, 302], libre: [24, 296] };
}

// lo que se ve por la puerta abierta de la sala: el prado en la niebla, un murete y una vaca que pasa de vez en cuando
function f_fuera(R, t, x0, y0, x1, y1) { R.recorte([x0, y0, x1, y1]); for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const n = f_n(Math.floor(x * 1.2 - t * 5 + 4096), y * 2), pr = y > y1 - 13; R.pset(x, y, pr ? f_mez(f_tono(f_PG0, 0.5 + (f_n(x * 5, y * 5) - 0.5) * 0.9, x, y), f_NB, 0.62 - (y - y1 + 13) * 0.04) : f_tono(f_pal('a2b4b8 b8c6c6 ced8d4 e2e8de f4f4e8'), 0.35 + n * 0.55 + (y1 - y) * 0.004, x, y)); }
  for (let x = x0; x <= x1; x++) { const m = y1 - 13 - Math.max(0, Math.sin((x - x0) * 0.13 + 0.5) * 12); for (let y = Math.round(m); y < y1 - 12; y++) R.pset(x, y, f_mez(hex('#6c8084'), f_NB, 0.55)); } for (let x = x0; x <= x1; x += 4) R.disco(x + 2, y1 - 11, 2, f_mez(hex('#5c5e66'), f_NB, 0.4));
  const c = (t * 6) % 90; if (c < 60) { const X = x1 + 16 - c, Y = y1 - 4; R.rect(X - 8, Y - 10, X + 7, Y - 4, hex('#6e5444')); R.rect(X - 8, Y - 10, X + 7, Y - 10, hex('#94745c')); for (const [d, f] of [[-7, 0], [-4, 2], [4, 1], [6, 3]]) R.rect(X + d, Y - 4, X + d + 1, Y - ((Math.floor(t * 4) + f) & 3 ? 0 : 1), hex('#4e3a34')); R.rect(X - 12, Y - 11, X - 8, Y - 7, hex('#6e5444')); R.pset(X - 11, Y - 12, hex('#d8ccb0')); R.pset(X - 9, Y - 12, hex('#d8ccb0')); R.linea(X + 8, Y - 10, X + 9, Y - 5 + Math.round(Math.sin(t * 5)), hex('#4e3a34')); }
  R.recorte(null); }

function f_granjasDentro(R, t, o) {
  const SU = 136, PX0 = 236, PX1 = 260, PY0 = 96, PF = f_pal('1e181e 2c2226 3e3030 54423a 6c5646 866e56'), PV = f_pal('221a20 342626 4c3630 684a3a 846048 a07c5a'), PS = f_pal('261f24 3a302e 52463e 6a5a4c 867462 a29078');
  const fondo = f_capa(R, 'dFondo', (B) => {
    // la pared del fondo: tablas verticales, gastadas por abajo; a la derecha, la turba junto a la puerta
    for (let y = 30; y < SU; y++) for (let x = 0; x < 320; x++) { const tb = Math.floor(x / 11), q = x % 11; let v = 0.52 + (f_n(x * 7 + tb * 31, Math.floor(y * 0.7) + tb * 17) - 0.5) * 0.75 + (h(tb, 1, 71) - 0.5) * 0.22 - (y < 60 ? (60 - y) * 0.012 : 0); if (q === 0) v = 0; else if (q === 1) v += 0.16; if (y > SU - 6) v -= 0.2; if (h(tb, Math.floor(y / 23), 72) > 0.72 && Math.hypot(q - 5, (y % 23) - 11) < 2) v -= 0.35; B[y * 320 + x] = f_tono(PV, v, x, y); }
    // el suelo: tierra pisada con losas y juncos
    for (let y = SU; y < 180; y++) for (let x = 0; x < 320; x++) { const z = (y - SU + 8) / 52, X = (x - 160) / z, fi = Math.floor(16 / z), lo = Math.floor(X / 42 + (fi & 1) * 0.5), qx = Math.abs(((X / 42 + (fi & 1) * 0.5) % 1 + 1) % 1), qy = (16 / z) % 1; let v = 0.48 + (f_n(x * 3, y * 5) - 0.5) * 0.7 + (h(lo, fi, 73) - 0.5) * 0.3; if (qx < 0.035 || qy < 0.1) v = 0.05; else if (qy > 0.86) v += 0.2; B[y * 320 + x] = f_tono(PS, v, x, y); }
    for (let k = 0; k < 90; k++) { const x = h(k, 1, 74) * 320, y = SU + 4 + h(k, 2, 74) * 40, l = 4 + h(k, 3, 74) * 7; R.linea(x, y, x + l, y + (h(k, 4, 74) - 0.5) * 4, k % 3 ? hex('#8a7a4a') : hex('#b09c5c')); }
    // el techo: el envés de ramas y turba, las vigas y el humero
    for (let y = 0; y < 44; y++) for (let x = 0; x < 320; x++) { const li = 40 - Math.abs(x - 160) * 0.02; if (y < li) { const rm = (x + Math.floor(y * 0.4)) % 7; const cal = x > 262 ? 0.4 : 1; B[y * 320 + x] = f_tono(f_pal('17131a 211a20 2e2428 3e3230 50423a'), 0.4 + (rm === 0 ? -0.3 : rm === 1 ? 0.12 : 0) * cal + (f_n(x * 3, y * 3) - 0.5) * 0.55 * cal, x, y); } }
    const viga = (x0, y0, x1, y1, g) => { for (let i = 0; i < g; i++) R.linea(x0, y0 + i, x1, y1 + i, i === 0 ? f_PMA[4] : i === g - 1 ? f_K : i < 3 ? f_PMA[3] : (i & 1) ? f_PMA[2] : f_PMA[1]); };
    viga(0, 38, 319, 38, 8); for (let y = 39; y < 45; y++) for (let x = 0; x < 320; x++) if (f_n(x, y * 13) > 0.62) R.pset(x, y, f_PMA[1]);
    for (let y = 46; y < 52; y++) for (let x = 0; x < 320; x++) B[y * 320 + x] = f_mez(B[y * 320 + x], f_K, 0.5 - (y - 46) * 0.07);
    for (const x of [78, 180, 272]) { for (let y = 0; y < SU + 2; y++) for (let i = 0; i < 9; i++) R.pset(x + i, y, i === 0 || i === 8 ? f_K : f_tono(f_PMA, 0.66 - i * 0.07 + (f_n(x + i * 9, y) - 0.5) * 0.5 - (y < 38 ? 0.25 : 0), x + i, y)); R.rect(x - 3, SU - 1, x + 11, SU + 3, f_K); R.rect(x - 2, SU, x + 10, SU + 2, f_PPI[3]); R.rect(x - 2, SU + 2, x + 10, SU + 2, f_PPI[1]); for (const y of [54, 58]) R.linea(x + 1, y, x + 7, y, hex('#b08a50')); for (let k = 0; k < 4; k++) { R.linea(x - 1 - k, 46 + 0, x - 1, 50 + k, f_PMA[2]); R.linea(x + 9 + k, 46, x + 9, 50 + k, f_PMA[2]); } }
    // el humero: un hueco claro por el que baja la luz
    R.poligono([[104, 6], [146, 6], [140, 26], [110, 26]], f_K); R.poligono([[107, 8], [143, 8], [138, 24], [112, 24]], (x, y) => f_tono(f_pal('9cb0b8 bccaca dce4dc f6f4e6'), 0.45 + (f_n(x * 4, y * 4) - 0.5) * 0.8, x, y)); R.linea(125, 8, 125, 24, f_PMA[2]);
    // la cama-armario con mantas y una piel
    R.rect(0, 66, 34, SU + 6, f_K); R.rect(0, 68, 32, SU + 5, f_PMA[2]); for (let y = 68; y < SU + 5; y++) for (let x = 0; x < 33; x++) R.pset(x, y, f_tono(f_PMA, 0.5 + (f_n(x * 8, y) - 0.5) * 0.6, x, y)); R.rect(0, 76, 27, 122, hex('#1c161e')); for (let y = 104; y <= 122; y++) for (let x = 0; x <= 27; x++) { const m = y < 110 + Math.sin(x * 0.4) * 2 ? f_LA : null; R.pset(x, y, m ? f_tono(m, 0.45 + (f_n(x * 9, y * 9) - 0.5) * 0.9 - x * 0.006, x, y) : ((y - 104) % 6 < 2 ? hex('#c8a060') : (x + y) & 1 ? hex('#8e4238') : hex('#7a362e'))); } R.rect(0, 74, 28, 76, f_PMA[4]); R.linea(28, 76, 28, 122, f_K); for (const x of [6, 16, 26]) { R.anillo(x, 71, 2, f_PMA[4]); R.pset(x, 71, f_PMA[0]); }
    // el hogar de piedra, con la ceniza fría y leños a medio arder
    for (let y = 138; y < 153; y++) for (let x = 38; x < 78; x++) { const d = Math.hypot((x - 58) / 20, (y - 145) / 7); if (d < 1.05) R.pset(x, y, d > 0.96 ? f_K : f_tono(f_pal('2a262c 4a464c 747076 a09c9c c4c0b8'), 0.52 + (f_n(x * 5, y * 6) - 0.5) * 1, x, y)); } R.linea(48, 146, 62, 142, f_K); R.linea(48, 147, 62, 143, hex('#3a2c2a')); R.linea(54, 142, 68, 147, f_K); R.linea(54, 143, 68, 148, hex('#54403a')); R.linea(54, 142, 60, 144, hex('#8c8480'));
    for (let k = 0; k < 15; k++) { const a = k / 15 * R.TAU + 0.2; f_piedra(R, Math.round(58 + Math.cos(a) * 21), Math.round(148 + Math.sin(a) * 8), 4, 3, f_PPI, k); }
    // un paño bordado a lo largo de la pared: barcas, ondas y rombos de lana
    for (let y = 50; y < 68; y++) for (let x = 90; x < 178; x++) { const X = x - 90, Y = y - 50, on = Math.round(Math.sin(x * 0.12)), f = Y - on; let c = f < 1 || f > 15 ? f_K : f < 3 || f > 13 ? hex('#a8443a') : hex('#dccca4'); if (f === 2 || f === 13) c = X % 6 < 3 ? hex('#e0b050') : hex('#a8443a'); if (f > 2 && f < 13) { const m = X % 29, q = Math.abs(m - 14); if (f === 10 && q < 8) c = hex('#3e5a70'); if (f === 9 && q < 10) c = hex('#3e5a70'); if (f === 8 && (q === 10 || q === 9)) c = hex('#3e5a70'); if (m === 14 && f > 3 && f < 9) c = hex('#5a3e34'); if (f > 3 && f < 8 && q < 6 && m !== 14) c = (m & 1) ? hex('#b84c3e') : hex('#e4b858'); if (f === 12 && X % 4 < 2) c = hex('#5c8298'); } if (X === 0 || X === 87) c = f_K; if (Math.sin(x * 0.5) > 0.6) c = f_mez(c, f_K, 0.16); if ((X + Y) & 1) c = f_mez(c, f_K, 0.07); R.pset(x, y, c); }
    for (let x = 90; x < 178; x++) for (let j = 0; j < 3; j++) B[(68 + j) * 320 + x] = f_mez(B[(68 + j) * 320 + x], f_K, 0.35 - j * 0.1);
    // la balda con quesos, jarras y platos; la ropa colgada; un banco corrido al pie
    R.rect(96, 82, 176, 84, f_K); R.rect(96, 82, 176, 82, f_PMA[5]); R.rect(96, 83, 176, 83, f_PMA[3]); for (const x of [102, 168]) R.linea(x, 85, x, 90, f_K); for (let x = 96; x < 177; x++) for (let j = 0; j < 4; j++) B[(85 + j) * 320 + x] = f_mez(B[(85 + j) * 320 + x], f_K, 0.4 - j * 0.09);
    const tarro = (x, w, a, P) => { for (let j = 0; j <= a; j++) { const q = Math.round(w * (j < 2 ? 0.6 : j === 2 ? 0.75 : 1 - Math.max(0, j - a + 2) * 0.12)); for (let i = -q; i <= q; i++) R.pset(x + i, 81 - a + j, Math.abs(i) === q || j === 0 || j === a ? f_K : f_tono(P, 0.8 - (i + q) / (2 * q) * 0.6 + (j === 4 ? 0.15 : 0), i, j)); } };
    const BA = f_pal('5a3a30 8a5a44 b07c5c d0a480'), QU = f_pal('8a6a34 c09a4c e0c070 f4e0a0'); tarro(104, 4, 10, BA); tarro(115, 5, 7, QU); tarro(127, 5, 7, QU); tarro(127, 4, 13, QU); tarro(141, 4, 12, f_pal('3c444e 5e6a74 8894a0 b0b8ba')); for (const x of [153, 164]) { R.disco(x, 75, 6, f_K); R.disco(x, 75, 5, (a, b, r) => f_tono(f_PMA, 0.85 - (r > 0.6 ? 0.25 : 0) - (a - x) * 0.03, a, b)); }
    R.rect(196, 74, 199, 76, f_K); R.pset(197, 74, f_PMA[5]); for (let j = 0; j < 40; j++) { const w = 4 + j * 0.13; for (let i = -w; i <= w; i++) { const p = Math.sin(i * 1.3 + 1); R.pset(Math.round(198 + i), 76 + j, Math.abs(i) > w - 1 || j === 39 ? f_K : f_mez(hex('#4e6a7c'), p > 0.3 ? hex('#a8c0c8') : f_K, p > 0.3 ? 0.22 : p < -0.4 ? 0.3 : 0.05)); } } R.linea(194, 80, 202, 80, hex('#c8a060'));
    // el marco de la puerta y su umbral
    R.rect(PX0 - 6, PY0 - 6, PX1 + 6, SU + 3, f_K); for (let y = PY0 - 5; y <= SU + 1; y++) for (let x = PX0 - 5; x <= PX1 + 5; x++) R.pset(x, y, f_tono(f_PMA, 0.62 + (f_n(x * 6, y) - 0.5) * 0.7, x, y)); R.rect(PX0 - 1, PY0 - 1, PX1 + 1, SU + 1, f_K); R.rect(PX0 - 5, SU + 1, PX1 + 5, SU + 4, f_PPI[3]); R.rect(PX0 - 5, SU + 4, PX1 + 5, SU + 4, f_K);
    // la pared de la derecha: un arcón con herrajes y, encima, cestas
    R.rect(284, 116, 319, SU + 6, f_K); for (let y = 117; y < SU + 6; y++) for (let x = 285; x < 320; x++) R.pset(x, y, f_tono(f_PMA, (y < 122 ? 0.8 : 0.55) + (f_n(x, y * 7) - 0.5) * 0.6, x, y)); R.rect(285, 123, 319, 123, f_K); for (const x of [292, 312]) { R.rect(x, 117, x + 2, SU + 5, hex('#6e6c78')); R.rect(x, 117, x, SU + 5, hex('#9a98a4')); } R.rect(301, 122, 305, 128, f_K); R.rect(302, 123, 304, 127, hex('#c0a060'));
    for (let j = 0; j < 13; j++) for (let i = -10; i <= 10; i++) { const w = 8 + j * 0.2; if (Math.abs(i) <= w) R.pset(302 + i, 103 + j, Math.abs(i) > w - 1 || j === 0 || j === 12 ? f_K : ((i >> 1) + (j >> 1)) & 1 ? hex('#a8834c') : hex('#7c5c34')); } for (const [x, c] of [[296, '#e4d8bc'], [303, '#b8503e'], [309, '#6a8ca0']]) { R.disco(x, 101, 4, f_K); R.disco(x, 101, 3, (a, b) => ((a + b) % 3 ? hex(c) : f_mez(hex(c), f_K, 0.25))); } });
  f_pega(R, fondo); f_fuera(R, t, PX0, PY0, PX1, SU);
  // la hoja de la puerta, que se mueve; el rayo que entra y la mancha de luz en el suelo
  const v = f_viento(t, 0.6), B = R.buf;
  for (let y = SU + 4; y < 180; y++) { const u = (y - SU - 4) / 40, xa = PX0 - u * 62 + v * 4, xb = PX1 - u * 26; for (let x = Math.round(xa); x <= xb; x++) { const bd = Math.min(x - xa, xb - x); if (bd < 3 && f_b4(x, y) > bd / 3) continue; const i = y * 320 + x; B[i] = f_mez(B[i], hex('#cfdcd8'), 0.42 * (1 - u * 0.55)); } }
  for (let y = 26; y < 150; y++) { const u = (y - 26) / 124, xa = 111 - u * 34, xb = 139 - u * 40; for (let x = Math.round(xa); x <= xb; x++) { const a = 0.17 * (1 - u * 0.5) * (0.7 + f_n(Math.floor(x + t * 3), Math.floor(y - t * 4 + 4096)) * 0.7); if (f_b4(x, y) < a * 3.4) B[y * 320 + x] = f_mez(B[y * 320 + x], hex('#e8ece0'), 0.2); } }
  f_hoja(R, PX1 + 2, PY0, SU, 24, v, 1);
  // el caldero colgado, que se balancea sobre el hogar frío
  { const a = Math.sin(t * 1.3) * 2.2; R.linea(58, 46, 58 + a * 0.8, 110, hex('#7c7a84'), 4); R.linea(59, 46, 59 + a * 0.8, 110, f_K); const cx = Math.round(58 + a); for (let k = 0; k <= 14; k++) R.pset(cx - 7 + k, 121 - Math.round(Math.sin(k / 14 * Math.PI) * 9), hex('#6a6872')); for (let j = 0; j < 14; j++) { const w = j < 2 ? 10 : Math.round(9 * Math.sqrt(1 - ((j - 2) / 13) ** 2)); for (let i = -w; i <= w; i++) R.pset(cx + i, 120 + j, Math.abs(i) === w || j === 0 || j === 13 ? f_K : j === 1 ? hex('#84828c') : f_tono(f_pal('24222c 34323e 4a4854 6a6874'), 0.75 - (i + w) / (2 * w) * 0.7, i, j)); } }
  f_telar(R, 218, 137, t + 1, 1.05);
  // la mesa puesta: cuatro cuencos con sus cucharas, el pan, la jarra y una partida de tablas a medias; un taburete a cada lado
  const mesa = f_capa(R, 'dMesa', () => {
    for (let x = 98; x < 184; x++) for (let j = 0; j < 4; j++) if (f_b4(x, 148 + j) < 0.75) R.pset(x, 148 + j, hex('#241c20')); for (const x of [104, 168]) { R.rect(x, 131, x + 7, 149, f_K); for (let y = 131; y < 149; y++) for (let i = 1; i < 7; i++) R.pset(x + i, y, f_tono(f_PMA, 0.62 - i * 0.07 + (f_n(x + i * 7, y) - 0.5) * 0.4, x + i, y)); } R.rect(108, 141, 172, 144, f_K); R.rect(108, 142, 172, 142, f_PMA[3]);
    R.poligono([[104, 121], [174, 121], [182, 130], [96, 130]], (x, y) => f_tono(f_PMA, 0.82 + (f_n(x, y * 9) - 0.5) * 0.6 - ((y - 121) % 3 === 0 ? 0.3 : 0), x, y)); R.rect(96, 130, 182, 134, f_K); for (let y = 130; y < 134; y++) for (let x = 97; x < 182; x++) R.pset(x, y, f_tono(f_PMA, 0.6 - (y - 130) * 0.12 + (f_n(x, y * 5) - 0.5) * 0.4, x, y));
    for (const [x, y] of [[112, 125], [168, 125], [108, 129], [172, 129]]) { for (let j = 0; j < 6; j++) { const w = 6 - Math.round(j * j * 0.12); for (let i = -w; i <= w; i++) R.pset(x + i, y - 5 + j, Math.abs(i) === w || j === 5 ? f_K : j === 0 ? hex('#d8b488') : j === 1 ? hex('#4a3428') : f_tono(f_PMA, 0.85 - (i + w) / (2 * w) * 0.45, i, j)); } R.linea(x + 3, y - 5, x + 8, y - 9, hex('#e8dcc0')); R.linea(x + 3, y - 4, x + 8, y - 8, f_K); }
    R.disco(127, 122, 6, f_K); R.disco(127, 122, 5, (x, y) => f_tono(f_pal('7a4c28 a87038 d09a54 ecc880'), 0.85 - (y - 118) * 0.1, x, y)); for (let k = 0; k < 3; k++) R.linea(124 + k * 3, 118, 125 + k * 3, 121, hex('#7a4c28')); R.rect(121, 126, 133, 128, f_K); R.rect(122, 127, 132, 127, f_PMA[4]);
    R.poligono([[139, 122], [156, 122], [159, 129], [136, 129]], f_K); R.poligono([[140, 123], [155, 123], [157, 128], [138, 128]], (x, y) => ((x >> 1) + y) & 1 ? hex('#d8bc8c') : hex('#8a6440')); for (const [x, y, c] of [[142, 124, '#f4ecd8'], [147, 125, '#a83a34'], [152, 124, '#f4ecd8'], [144, 127, '#a83a34'], [150, 127, '#f4ecd8'], [155, 126, '#a83a34']]) { R.rect(x - 1, y - 2, x + 1, y + 1, f_K); R.pset(x, y - 1, hex(c)); R.pset(x, y, hex(c)); }
    for (const [x, al] of [[84, 0], [192, 0]]) { const y = 137; R.rect(x - 9, y, x + 9, y + 3, f_K); R.rect(x - 8, y, x + 8, y, f_PMA[5]); R.rect(x - 8, y + 1, x + 8, y + 2, f_PMA[3]); for (const d of [-7, 5]) { R.rect(x + d, y + 3, x + d + 2, y + 13, f_K); R.rect(x + d, y + 3, x + d + 1, y + 12, f_PMA[3]); } R.rect(x - 5, y + 8, x + 5, y + 9, f_PMA[2]); for (let i = -9; i < 11; i++) R.pset(x + i, y + 14, hex('#241c20')); if (x === 84) { R.rect(x - 9, y - 18, x - 7, y, f_K); R.rect(x - 8, y - 18, x - 8, y, f_PMA[4]); for (const j of [-16, -11, -6]) { R.rect(x - 9, y + j, x + 7, y + j + 2, f_K); R.rect(x - 8, y + j, x + 6, y + j + 1, f_PMA[4]); } R.rect(x + 6, y - 18, x + 8, y, f_K); R.rect(x + 7, y - 18, x + 7, y, f_PMA[3]); } else { R.disco(x, y - 2, 4, f_K); R.disco(x, y - 2, 3, hex('#c89848')); R.linea(x + 3, y - 1, x + 9, y + 6, hex('#c89848')); R.linea(x - 5, y - 5, x + 4, y + 1, hex('#e8dcc0')); } } });
  f_pega(R, mesa);
  // un caballito de madera en el suelo, junto a la mesa: alguien jugaba aquí
  { const x = 214, y = 158; for (let i = -7; i < 8; i++) R.pset(x + i, y + 1, hex('#1e181c')); R.rect(x - 6, y - 8, x + 4, y - 4, f_K); R.rect(x + 3, y - 13, x + 8, y - 7, f_K); for (const d of [-6, -3, 1, 3]) R.rect(x + d, y - 4, x + d + 1, y, f_K); R.rect(x - 5, y - 7, x + 3, y - 5, f_PMA[5]); R.rect(x + 4, y - 12, x + 7, y - 9, f_PMA[5]); R.rect(x + 4, y - 9, x + 5, y - 7, f_PMA[5]); R.rect(x - 2, y - 7, x + 1, y - 5, hex('#b8503e')); R.pset(x + 6, y - 11, f_K); R.linea(x - 8, y - 7, x - 7, y - 3, hex('#d8c08c')); for (const d of [-5, 2]) R.pset(x + d, y - 3, f_PMA[4]); R.linea(x - 9, y - 1, x + 6, y - 1, f_PMA[3]); }
  // un ratón que cruza, se para y sigue
  { const c = (t * 0.5) % 4, x = c < 1 ? 80 + c * 40 : c < 1.8 ? 120 : c < 2.8 ? 120 + (c - 1.8) * 46 : -20, y = 154; if (x > 0) { R.rect(x - 3, y - 3, x + 2, y - 1, f_K); R.rect(x - 2, y - 3, x + 1, y - 2, hex('#8a7c78')); R.pset(x + 3, y - 2, hex('#8a7c78')); R.pset(x + 1, y - 4, hex('#c89890')); R.pset(x + 2, y - 3, f_K); R.linea(x - 8, y - 2 + (Math.floor(t * 8) & 1), x - 4, y - 1, hex('#a88880')); } }
  // la niebla que se cuela a ras de suelo, el polvo en la luz
  f_bruma(R, t, 128, 176, hex('#aebcbc'), 0.42, -9, { k: 21, x0: 150, corte: 0.46 });
  for (let k = 0; k < 26; k++) { const u = (h(k, 1, 79) + t * (0.02 + h(k, 2, 79) * 0.03)) % 1, y = 30 + u * 112, x = 125 - (y - 26) * 0.3 + (h(k, 3, 79) - 0.5) * 30 + Math.sin(t * 0.8 + k) * 3; if (Math.sin(t * 2 + k * 1.7) > -0.2) R.pset(Math.round(x), Math.round(y), hex('#f4f0dc')); }
  return { suelo: 158, puerta: [PX0, PY0, PX1, SU], mesa: [96, 130, 182], silla: [84, 137], hogar: [58, 146], caballito: [214, 158], libre: [84, 280] };
}

// las cuatro estaciones: cielo, agua, luz de las nubes, hierba, matas; se pasa de una a otra a manchas, como cambia el campo
const f_EST = [
  { P: f_pal('4e8cc0 66a0cc 82b4d6 a0c8e0 bedcea dcecee f2f4ea fffbee'), N: f_pal('86b0cc a6c6d8 c6dce6 e2eef0 f6faf6 ffffff'), agua: hex('#1e4664'), V: f_pal('34502e 4a6e38 669244 86b050 a8c866 cce08c'), sol: [250, 50, 8], disco: '#fffbe0', PG: f_pal('3a4456 525e70 6e7a88 8c96a0 aab2b6 c8ccca'), manto: f_pal('4a6a48 688a54 8aa866') },
  { P: f_pal('6a7c9c 8290a8 9ca4b4 b8b8bc d0c8bc e6d8bc f6e6c0 fff2cc'), N: f_pal('6e7488 8c8c98 b0a8a8 d2c4b4 ecdcc0 fcf0d4'), agua: hex('#26404e'), V: f_pal('4a2e26 7a3e2a a85a32 c8803c dca84c ecc878'), sol: [250, 64, 8], disco: '#fff0c0', PG: f_pal('363a48 4e5262 6a6c78 88888e a8a4a2 c6c0b8'), manto: f_pal('8a4a34 b06c3c cc944c') },
  { P: f_pal('46587c 586c8e 6e82a0 8a9cb4 a8b6c6 c4ced6 dce0de f2eee0'), N: f_pal('5c6c8a 7688a2 98a8bc bac6d2 d8e0e6 f0f4f4'), agua: hex('#1c3048'), V: f_pal('6e8cae 98b4ce bcd0e0 d8e6f0 eef6fa ffffff'), sol: [250, 74, 7], disco: '#fff4dc', PG: f_pal('343e54 4a566c 667488 8492a2 a6b2bc ccd4d8'), manto: f_pal('a8bed2 d0e0ea f6fafc') },
  { P: f_pal('5c86ac 7498b8 90acc4 acc2d0 c6d4da dce4e0 f0f0e4 fcf8ea'), N: f_pal('7890a8 98acbe b8c8d2 d6e0e2 ecf0ec ffffff'), agua: hex('#21475c'), V: f_pal('44442e 645e3a 847c48 a49c58 b8b86a d0d490'), sol: [250, 56, 8], disco: '#fff8e0', PG: f_pal('3a4252 525c6c 6c7884 8a949c aab2b6 c8ccca'), manto: f_pal('b0c2ce dce6ea 8a9464') }];

const f_nev = [0, 0, 1, 0.42];

// las montañas y las puntas de tierra a los lados: en medio, el horizonte limpio
function f_embLejos(R, k, HOR) { const E = f_EST[k]; return f_capa(R, 'eLejos' + k + HOR, (B) => {
  f_roca(B, 0, 170, (x) => HOR - 46 + x * 0.3 - f_n(x * 2 + 30, 60) * 26 + (x > 96 ? (x - 96) * 0.55 : 0), HOR - 1, E.PG, { sem: 52, e: 2, niebla: [E.P[5], 0.5, 0.62], manto: k === 0 || k === 1 ? f_pal('b8ccd8 e4eef2 ffffff') : E.manto, mantoN: k === 2 ? 0.52 : 0.58, mantoU: -1 });
  f_roca(B, 0, 124, (x) => HOR - 30 + x * 0.24 - f_n(x * 2 + 140, 160) * 20 + (x > 74 ? (x - 74) * 0.5 : 0), HOR - 1, E.PG, { sem: 120, e: 1, niebla: [E.P[5], 0.28, 0.34], manto: E.manto, mantoN: k === 2 ? 0.54 : 0.52, mantoU: k === 2 ? -1 : 1 });
  f_roca(B, 256, 319, (x) => HOR + 2 - (x - 256) * 0.5 - f_n(x * 2, 210) * 10 + (x < 270 ? (270 - x) * 0.6 : 0), HOR - 1, E.PG, { sem: 170, e: 2, niebla: [E.P[5], 0.46, 0.5], manto: E.manto, mantoN: k === 2 ? 0.52 : 0.54, mantoU: k === 2 ? -1 : 1 });
  for (let x = 0; x < 320; x++) if (B[(HOR - 1) * 320 + x]) B[(HOR - 1) * 320 + x] = f_mez(B[(HOR - 1) * 320 + x], f_K, 0.35); }); }

// las tablas del muelle, con su canto y la piedra de debajo; nieve sobre las tablas según nv
function f_tablasMuelle(B, x0, x1, y0, y1, nv, sem) { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const u = (y - y0) / (y1 - y0), X = 160 + (x - 160) / (0.86 + u * 0.14), tb = Math.floor(X / 13), q = ((X % 13) + 13) % 13; let v = 0.66 + (f_n(tb * 37 + Math.floor(q * 2), Math.floor(y * 1.3) + tb * 11) - 0.5) * 0.65 + (h(tb, 1, sem) - 0.5) * 0.24 - (u < 0.08 ? 0.2 : 0); if (q < 1) v = 0.03; else if (q < 2) v += 0.12; if ((y - y0 === 3 || y1 - y === 3) && Math.floor(q) === 6) v = 0.05; let c = f_tono(f_pal('2e2624 4c3e36 6c5a4a 8c7860 ac9878 cab898'), v, x, y); const pis = nv > 0.7 ? 0.62 * Math.max(0, 1 - Math.abs(y - 150 - Math.sin(x * 0.05) * 2) / 5) : 0; if (nv && f_n(x * 2 + sem, y * 5) < nv * 1.25 - 0.1 - (q < 1 ? 0.35 : 0) - pis) c = f_tono(f_EST[2].V, 0.8 + (f_n(x * 3, y * 6) - 0.5) * 0.6 - (q < 1 ? 0.45 : q < 3 ? 0.12 : 0) - pis * 0.5, x, y); B[y * 320 + x] = c; } }

// un pilote con su cabo y, en invierno, su gorro de nieve
function f_pilote(R, x, y0, y1, w, nv, cabo = true) { R.rect(x - w - 1, y0 - 1, x + w + 1, y1, f_K); for (let y = y0; y < y1; y++) for (let i = -w; i <= w; i++) R.pset(x + i, y, f_tono(f_PMA, 0.72 - (i + w) / (2 * w + 1) * 0.5 + (f_n(x * 3 + i * 9, y) - 0.5) * 0.5, x + i, y)); R.rect(x - w, y0, x + w, y0, f_PMA[5]); if (cabo) for (let k = 0; k < 4; k++) R.linea(x - w - 1, y0 + 5 + k * 2, x + w + 1, y0 + 6 + k * 2, k & 1 ? hex('#a88c5c') : hex('#d8c08c')); if (nv > 0.3) { R.disco(x, y0 - 1, w + 1.5, f_K); R.disco(x, y0 - 1, w + 0.8, (a, b) => (a > x + 1 ? hex('#c4d8e6') : hex('#ffffff'))); } }

function f_embCerca0(R, k) { const E = f_EST[k], nv = f_nev[k]; return f_capa(R, 'eCerca' + k, (B) => {
  // la ladera de la izquierda y la casa de la familia, con su luz
  f_prado(B, (x) => (x < 92 ? 142 - 24 * Math.sqrt(Math.max(0, 1 - ((x - 34) / 58) ** 2)) - f_n(x * 5, 60) * 4 : 400), 150, E.V, { sem: 13 + k, x1: 92 }); f_piedra(R, 60, 128, 6, 4, f_PPI, 11, f_LIQ.slice(1, 3)); f_piedra(R, 70, 136, 8, 4, f_PPI, 12, f_LIQ.slice(1, 3)); f_piedra(R, 84, 140, 5, 3, f_PPI, 14); f_matas(R, 14, 73, (a, b) => [Math.round(50 + a * 36), Math.round(127 + a * 10 + b * 6), 1.4], nv > 0.7 ? f_pal('8aa4bc 8a7e60 a89a74 c8bc98') : E.V, k === 0 ? f_FL : null); if (nv > 0.3) for (const [x, y, w] of [[60, 119, 5], [70, 127, 7], [84, 133, 4]]) { R.linea(x - w + 1, y + 1, x + w - 1, y + 1, hex('#ffffff')); R.linea(x - w + 2, y, x + w - 2, y, hex('#ffffff')); R.linea(x - w + 1, y + 2, x + w, y + 2, hex('#c4d8e6')); }
  f_casa(R, B, { x0: -12, x1: 46, base: 141, alero: 109, cumbre: 82, puerta: [22, 37, 31], ventana: [7, 120], luz: true, sem: 33, hf: 6, cae: 12, PV: k === 2 ? E.V : k === 1 ? f_pal('4e3e26 705a30 947a3e b49a50 ccb868 e0d08c') : E.V, nieve: nv }); if (nv > 0.7) for (let y = 112; y < 141; y++) for (let x = 0; x < 46; x++) if (f_n(x * 5, y * 7) > 0.83) R.pset(x, y, hex('#e8f0f6'));
  // la puerta, cerrada: aquí sí vive gente
  R.rect(22, 110, 37, 141, f_K); for (let y = 111; y <= 140; y++) for (let x = 23; x <= 36; x++) R.pset(x, y, (x - 23) % 4 === 3 ? f_PMA[1] : f_tono(f_PMA, 0.62 + (f_n(x * 9, y) - 0.5) * 0.5, x, y)); for (const y of [116, 133]) R.rect(23, y, 33, y + 1, hex('#8a8890')); R.pset(34, 126, hex('#e0c070'));
  // el muelle: tablas, el canto, los sillares con algas y la orilla de cantos
  f_tablasMuelle(B, 44, 319, 139, 157, nv, 8); f_prado(B, (x) => (x < 60 ? 141 + Math.max(0, x - 44) * 1.1 : 400), 179, E.V, { sem: 19 + k, x1: 60 }); R.rect(46, 158, 319, 161, f_K); for (let x = 47; x < 320; x++) for (let y = 158; y < 161; y++) R.pset(x, y, f_tono(f_PMA, 0.62 - (y - 158) * 0.17 + (f_n(x, y * 7) - 0.5) * 0.5, x, y));
  f_cimiento(R, 50, 319, 162, 179, 41); for (let y = 162; y < 180; y++) for (let x = 50; x < 320; x++) { const d = (y - 162) / 18; let c = B[y * 320 + x]; if (y < 166) c = f_mez(c, f_K, 0.5 - (y - 162) * 0.1); if (d > 0.45 && f_n(x * 5, y * 3) > 0.92 - d * 0.42) c = f_LIQ[(x + y) & 1]; B[y * 320 + x] = c; }
  for (let k2 = 0; k2 < 34; k2++) { const x = 52 + h(k2, 1, 14) * 266; if (nv > 0.3 && h(k2, 2, 14) < nv) { const l = 3 + h(k2, 3, 14) * 6; for (let i = 0; i < l; i++) R.pset(x, 161 + i, i > l - 2 ? hex('#ffffff') : hex('#b4d8ea')); R.pset(x + 1, 161, hex('#d8ecf4')); } }
  f_piedra(R, 46, 166, 8, 5, f_PPI, 3, f_LIQ.slice(1, 3)); f_piedra(R, 56, 176, 9, 6, f_PPI, 5, f_LIQ.slice(1, 3)); f_piedra(R, 38, 178, 7, 4, f_PPI, 7);
  f_matas(R, 26, 72, (a, b) => { const x = a * 58, y = 145 + b * 32; return x > 40 && y < 172 ? null : [Math.round(x), Math.round(y), 1.3]; }, nv > 0.7 ? f_pal('8aa4bc 8a7e60 a89a74 c8bc98') : E.V, k === 0 ? f_FL : null);
  if (nv) for (let x = 0; x < 58; x++) for (let y = 142; y < 180; y++) if (f_n(x * 2, y * 4) < nv * 0.5) B[y * 320 + x] = f_tono(f_EST[2].V, 0.85 + (f_n(x * 3, y * 3) - 0.5) * 0.5, x, y);
  // la carga que nadie viene a buscar: toneles, un fardo de pieles y cajas, siempre los mismos
  const tonel = (x, y, r = 7, a = 17) => { for (let j = 0; j <= a; j++) { const w = r - Math.round(Math.abs(j - a / 2) / a * 4 * 0.8); for (let i = -w; i <= w; i++) R.pset(x + i, y - a + j, Math.abs(i) === w || j === 0 || j === a ? f_K : j === 3 || j === a - 4 ? hex(i < 0 ? '#9a98a4' : '#6e6c78') : (i + 20) % 4 === 0 ? f_PMA[1] : f_tono(f_PMA, 0.8 - (i + w) / (2 * w) * 0.55, i, j)); } if (nv > 0.3) for (let i = -r; i <= r; i++) for (let j = -2; j <= 0; j++) if (nv > 0.7 || f_n(x + i * 5, j * 9) > 0.4) R.pset(x + i, y - a + j, j === -2 && Math.abs(i) > r - 2 ? f_K : hex(i > 2 ? '#c8dcea' : '#ffffff')); for (let i = -r; i <= r + 2; i++) R.pset(x + i, y + 1, f_mez(R.pget(x + i, y + 1), f_K, 0.5)); };
  tonel(262, 147); tonel(279, 147); tonel(271, 152); R.rect(290, 134, 314, 150, f_K); for (let y = 135; y < 150; y++) for (let x = 291; x < 314; x++) R.pset(x, y, y === 135 ? f_PMA[5] : (y - 135) % 5 === 0 ? f_PMA[0] : x === 292 || x === 312 ? f_PMA[4] : f_tono(f_PMA, 0.58 + (f_n(x, y * 7) - 0.5) * 0.5, x, y)); if (nv > 0.3) R.rect(290, 132, 314, 134, hex('#f4f8fa')); for (let x = 290; x < 317; x++) R.pset(x, 151, f_mez(R.pget(x, 151), f_K, 0.5));
  f_pilote(R, 232, 124, 144, 3, nv); f_pilote(R, 98, 127, 141, 2, nv, false); }); }

function f_embarcaderoGeneral(R, t, o) {
  const HOR = 92, B = R.buf, e = f_lim(o.estacion ?? 0) * 3, k0 = Math.min(2, Math.floor(e)), u = f_sua((e - k0 - 0.2) / 0.6), k1 = k0 + 1, A = f_EST[k0], Z = f_EST[k1], inv = f_nev[k0] + (f_nev[k1] - f_nev[k0]) * u, m = (a, b) => f_mez(a, b, u);
  const P = f_mezP(A.P, Z.P, u), sol = [lerp(A.sol[0], Z.sol[0], u), lerp(A.sol[1], Z.sol[1], u), 7];
  f_cieloVivo(R, t, HOR, P, { sol, disco: m(hex(A.disco), hex(Z.disco)), PN: f_mezP(A.N, Z.N, u), base: 0.14, clara: 0.62, v: 1.4, nubes: 1.1 });
  const mezcla = (a, b) => { if (u <= 0) return f_pega(R, a); if (u >= 1) return f_pega(R, b); for (let y = 0; y < 180; y++) for (let x = 0; x < 320; x++) { const i = y * 320 + x, c = f_n(x * 2, y * 2 + 9) * 0.75 + f_b4(x, y) * 0.25 < u * 1.1 - 0.05 ? b[i] : a[i]; if (c) B[i] = c; } };
  // los gansos se van en otoño y vuelven con el deshielo
  const ga = 1 - Math.min(1, Math.abs(e - 1) / 0.6), vu = 1 - Math.min(1, Math.abs(e - 2.8) / 0.5), gs = Math.max(ga, vu); if (gs > 0) { const d = ga > vu ? 1 : -1, X = 160 + d * (((t * 16) % 200) - 100); for (let i = -4; i <= 4; i++) f_ave(R, X - d * Math.abs(i) * 8, 48 + i * 3 + Math.sin(t * 2 + i) * 1, t + i * 0.13, hex('#3c4252'), 1, i); }
  mezcla(f_embLejos(R, k0, HOR), f_embLejos(R, k1, HOR));
  for (let k = 0; k < 4; k++) f_ave(R, (h(k, 1, 38) * 340 + t * (10 + k * 2)) % 340 - 10, 58 + k * 6 + Math.sin(t * 1.1 + k) * 3, t, k & 1 ? hex('#ffffff') : hex('#5a6678'), 1, k);
  f_bruma(R, t, 76, 93, P[6], 0.7, 4, { k: 31, ym: 89, corte: 0.4 });
  f_espejo(R, t, HOR, 142, m(A.agua, Z.agua), { brillo: P[6], sol: [sol[0], P[7]], onda: 1.1, m0: 0.34, m1: 0.34 });
  for (let x = 0; x < 320; x++) if (x > 120 && x < 268) R.pset(x, HOR, f_mez(R.pget(x, HOR), P[7], 0.55));
  // el hielo: placas que bajan con la corriente en invierno y se deshacen en primavera; y un témpano, siempre
  for (let k = 0; k < 26; k++) { if (h(k, 1, 57) > inv * 1.15) continue; const y = 96 + Math.round(h(k, 2, 57) ** 1.3 * 40), z = (y - 90) / 50, w = Math.round((5 + h(k, 3, 57) * 13) * z + 3), X = ((h(k, 4, 57) * 380 + t * (1.2 + z * 3)) % 380) - 30; for (let j = 0; j < 2 + Math.round(z * 2); j++) for (let i = -w; i <= w; i++) { if (Math.abs(i) > w - j * 1.5 - h(k, 5, 57) * 2) continue; const yy = y + j; if (yy < 141) R.pset(Math.round(X + i), yy, j === 0 ? hex('#ffffff') : j === 1 ? hex('#d4e8f2') : hex('#6e9cb8')); } }
  { const X = Math.round(188 + Math.sin(t * 0.1) * 3), Y = 103; f_obj(R, t, [X - 22, Y - 20, X + 22, Y + 2], () => { R.poligono([[X - 19, Y + 1], [X - 16, Y - 7], [X - 9, Y - 10], [X - 5, Y - 6], [X + 2, Y - 15], [X + 8, Y - 12], [X + 13, Y - 4], [X + 19, Y + 1]], (x, y) => f_tono(f_pal('4a86a8 72acc8 a0cce0 cfeaf2 ffffff'), 0.72 - (x - X) * 0.018 - ((x + y * 2) % 11 < 2 ? 0.25 : 0) + (f_n(x * 6, y * 6) - 0.5) * 0.4, x, y)); }, { niebla: [P[6], 0.12], espejo: Y + 1, agua: m(A.agua, Z.agua), largo: 16 }); }
  mezcla(f_embCerca0(R, k0), f_embCerca0(R, k1));
  // vida: el humo del hogar, la ventana que titila, una barquita amarrada detrás del muelle, el agua que golpea
  for (let k = 0; k < 11; k++) { const q = (t * 0.17 + k / 11) % 1, x = 14 + q * 30 + Math.sin(q * 7 + t) * 3, y = 80 - q * 40, r = 2 + q * 5; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j < r * r && f_b4(x + i, y + j) < (1 - q) * 0.75) { const X = Math.round(x + i), Y = Math.round(y + j); R.pset(X, Y, f_mez(R.pget(X, Y), hex('#eceae4'), 0.62)); } }
  R.rect(4, 118, 10, 122, Math.sin(t * 9) + Math.sin(t * 5.3) > 0.7 ? hex('#ffd070') : hex('#f0a040')); R.rect(7, 118, 7, 122, f_PMA[2]);
  f_velo(R, t, 116, 141, 26);
  { const x = 233 + Math.round(Math.sin(t * 0.9)), y = 118; if (Math.sin(t * 0.4) > -0.6) { const g = Math.sin(t * 1.3) > 0 ? 1 : -1; R.rect(232 - 4, y, 232 + 3, y + 3, f_K); R.rect(229, y, 234, y + 2, hex('#ffffff')); R.rect(228, y, 231, y + 1, hex('#9aa6b4')); R.rect(232 + g * 3 - 1, y - 4, 232 + g * 3 + 1, y, hex('#ffffff')); R.pset(232 + g * 3, y - 3, f_K); R.rect(Math.min(232 + g * 5, 232 + g * 6), y - 2, Math.max(232 + g * 5, 232 + g * 6), y - 2, hex('#f0a030')); R.pset(231, y + 4, hex('#f0a030')); R.pset(233, y + 4, hex('#f0a030')); } }
  if (inv > 0.35) f_copos(R, t, f_lim((inv - 0.35) * 1.6)); const ho = 1 - Math.min(1, Math.abs(e - 1) / 0.7); if (ho > 0) for (let k = 0; k < 16 * ho; k++) { const x = (h(k, 1, 64) * 340 + t * (24 + k % 4 * 6)) % 340 - 10, y = 100 + h(k, 2, 64) * 66 + Math.sin(t * 3 + k) * 5; R.rect(x, y, x + (Math.sin(t * 6 + k) > 0 ? 1 : 0), y, [hex('#d8703a'), hex('#e8a848'), hex('#a8402e')][k % 3]); }
  return { suelo: 150, horizonte: HOR, sol, muelle: [44, 139, 319, 157], puerta: [30, 141], tempano: [188, 103], libre: [60, 220] };
}

// una red puesta a secar entre dos pilotes, que se mueve con el aire
function f_velo(R, t, x0, y, w) { const s = (i) => Math.sin(i / w * Math.PI) * 5 + Math.sin(t * 1.6 + i * 0.2) * 0.8; for (const x of [x0, x0 + w]) { R.rect(x - 1, y - 24, x + 1, y, f_K); R.linea(x, y - 23, x, y - 1, f_PMA[4]); } for (let i = 0; i <= w; i++) { const a = Math.round(y - 22 + s(i)); R.pset(x0 + i, a, hex('#d8c08c')); for (let j = 1; j < 14 + Math.sin(i * 0.5) * 2; j++) if (((i + j) % 4 === 0) || ((i - j + 40) % 4 === 0)) R.pset(x0 + i, a + j, hex('#8a7450')); if (i % 6 === 3) { R.rect(x0 + i - 1, a - 1, x0 + i + 1, a + 1, hex('#c8a878')); } } }

// el muelle visto a lo largo: el tablero que se va hacia el mar
const f_MU = { y0: 134, xa: (y) => 160 - (56 + (y - 134) * 2.5), xb: (y) => 160 + (56 + (y - 134) * 2.5) };

function f_embarcaderoCerca(R, t, o) {
  const HOR = 78, P = f_pal('3e4472 52528a 70629c 9a74a2 c88a9c eca68e fcc88c ffe8b0'), N = f_pal('4c4670 6e5684 a06a8c d88884 f8ac7c ffd898'), nb = P[5], sol = [112, 72, 9], agua = hex('#2c3560');
  f_cieloVivo(R, t, HOR, P, { sol, disco: hex('#fff4c8'), PN: N, base: 0.02, clara: 0.78, v: 1.2, nubes: 1.15 });
  const lejos = f_capa(R, 'mLejos', (B) => { const G = f_pal('2c2c50 3e3a62 565078 74688c 9a84a0 c0a0a8'), M = f_pal('a08cb0 d4b0b8 f4d0c0');
    f_roca(B, 0, 84, (x) => HOR - 34 + x * 0.22 - f_n(x * 2, 100) * 18 + (x > 46 ? (x - 46) * 0.62 : 0), HOR - 1, G, { sem: 17, e: 2, niebla: [nb, 0.34, 0.5], manto: M, mantoN: 0.56, mantoU: -1 });
    f_roca(B, 206, 319, (x) => HOR - 2 - (x - 206) * 0.24 - f_n(x * 2, 220) * 14 + (x < 226 ? (226 - x) * 0.6 : 0), HOR - 1, G, { sem: 77, e: 2, niebla: [nb, 0.3, 0.48], manto: M, mantoN: 0.58, mantoU: -1 }); for (let x = 0; x < 320; x++) if (B[(HOR - 1) * 320 + x]) B[(HOR - 1) * 320 + x] = f_mez(B[(HOR - 1) * 320 + x], f_K, 0.4); });
  f_pega(R, lejos); for (let k = 0; k < 5; k++) f_ave(R, (h(k, 1, 48) * 340 + t * (8 + k * 2)) % 340 - 10, 36 + k * 7 + Math.sin(t + k) * 3, t, hex('#3a3560'), 1, k);
  f_bruma(R, t, 62, 79, P[6], 0.7, 4, { k: 41, ym: 75, corte: 0.42 });
  f_espejo(R, t, HOR, 179, agua, { brillo: P[6], sol: [sol[0], P[7]], m0: 0.24, m1: 0.36, onda: 1.2 });
  for (const [bx, by, w, a] of [[182, 90, 13, 11], [30, 96, 16, 12], [276, 102, 14, 9]]) { const X = Math.round(bx + Math.sin(t * 0.12 + bx) * 3); f_obj(R, t, [X - w - 2, by - a - 3, X + w + 2, by + 1], () => R.poligono([[X - w, by + 1], [X - w * 0.7, by - a * 0.6], [X - w * 0.2, by - a * 0.45], [X + w * 0.2, by - a], [X + w * 0.6, by - a * 0.6], [X + w, by + 1]], (x, y) => f_tono(f_pal('5a5c94 8a84b0 c4a8bc f4ccb8 fff0d8'), 0.62 - (x - X) / w * 0.42 * (bx > 112 ? 1 : -1) + (f_n(x * 6, y * 6) - 0.5) * 0.4, x, y)), { niebla: [nb, 0.12], espejo: by + 1, agua, largo: 16 }); }
  f_foca(R, 288, 132, t, 3);
  const muelle = f_capa(R, 'mMuelle', (B) => {
    for (const y of [140, 152, 170]) for (const s of [-1, 1]) { const x = Math.round(s < 0 ? f_MU.xa(y) + 5 : f_MU.xb(y) - 5); if (x < -6 || x > 326) continue; const g = 3 + (y - 140) / 9, y1 = Math.min(179, y + 14 + (y - 140)); for (let j = y; j <= y1; j++) for (let i = -g - 1; i <= g + 1; i++) R.pset(x + i, j, Math.abs(i) > g ? f_K : f_tono(f_PMA, 0.42 - i / g * 0.2 + (f_n(x + i * 7, j) - 0.5) * 0.4 - (j - y) * 0.006, x + i, j)); }
    for (let y = f_MU.y0; y < 180; y++) { const zz = (v) => (v - 88) / 84, xa = f_MU.xa(y), xb = f_MU.xb(y), z = zz(y), fi = Math.floor(17 / z), q = (17 / z) % 1; for (let x = Math.max(0, Math.floor(xa)); x <= Math.min(319, xb); x++) { const X = (x - 160) / z; let v = 0.62 + (f_n(Math.floor(X * 0.8) + fi * 43, fi * 23 + Math.floor(q * 6)) - 0.5) * 0.75 + (h(fi, 1, 58) - 0.5) * 0.28; if (Math.floor(17 / zz(y + 1)) !== fi) v = 0.04; else if (Math.floor(17 / zz(y - 1)) !== fi) v += 0.18; for (const s of [-88, 88]) if (Math.abs(X - s) < 1.2 && q > 0.35 && q < 0.6) v = 0; if (x - xa < 3 || xb - x < 3) v = x - xa < 1.2 || xb - x < 1.2 ? 0 : 0.85; B[y * 320 + x] = f_tono(f_pal('2a2032 48344a 6c4e58 92705e b8926e dcb888'), v, x, y); } }
    for (let x = Math.round(f_MU.xa(134)); x <= f_MU.xb(134); x++) for (let j = 0; j < 4; j++) R.pset(x, 134 - j + 0, j === 3 ? hex('#ecc090') : j === 0 ? f_K : hex('#8a6a5c'));
    for (const [x, y0, y1, w] of [[100, 116, 138, 3], [220, 116, 138, 3]]) f_pilote(R, x, y0, y1, w, 0);
    // un rollo de cuerda, un cesto con sedal y una caja: todo recogido
    for (let r = 9; r > 2; r--) for (let a = 0; a < 6.3; a += 0.06) R.pset(Math.round(76 + Math.cos(a) * r), Math.round(162 + Math.sin(a) * r * 0.42), r === 9 ? f_K : (r + Math.floor(a * 4)) & 1 ? hex('#d8b484') : hex('#94704e'));
    for (let j = 0; j < 14; j++) for (let i = -10; i <= 10; i++) { const w = 7.5 + j * 0.15; if (Math.abs(i) <= w) R.pset(246 + i, 152 + j, Math.abs(i) > w - 1 || j === 0 || j === 13 ? f_K : ((i >> 1) + (j >> 1)) & 1 ? hex('#b8865c') : hex('#7e5648')); } for (let i = 0; i < 24; i++) R.pset(238 + i, 166, hex('#48344a')); R.linea(243, 153, 262, 128, f_K); R.linea(244, 153, 263, 128, hex('#d8a878'));
    f_farolPoste(R, 206, 150); f_banco(R, false); });
  f_pega(R, muelle);
  // el farol: la llama, su halo y la mancha de luz en las tablas
  const fa = f_lim(o.farol ?? 1), par = 0.86 + 0.1 * Math.sin(t * 9) + 0.06 * Math.sin(t * 5.7), bal = Math.round(Math.sin(t * 1.4) * 1), fx = 194 + bal, fy = 110, B = R.buf;
  if (fa > 0) { for (let y = fy - 34; y < fy + 34; y++) for (let x = fx - 34; x < fx + 34; x++) { const d = Math.hypot(x - fx, y - fy) / 34; if (d < 1 && y >= 0 && x < 320) { const a = Math.floor((1 - d) * (1 - d) * par * fa * 6 + f_b4(x, y) * 0.9) / 6; if (a > 0) B[y * 320 + x] = f_mez(B[y * 320 + x], hex('#ffc060'), a * 0.55); } }
    for (let y = 138; y < 172; y++) for (let x = 130; x < 258; x++) { const d = Math.hypot((x - fx) / 60, (y - 153) / 16); if (d < 1 && x > f_MU.xa(y) && x < f_MU.xb(y)) { const a = Math.floor((1 - d) * par * fa * 5 + f_b4(x, y) * 0.9) / 5; if (a > 0) B[y * 320 + x] = f_mez(B[y * 320 + x], hex('#ffb858'), a * 0.4); } } }
  R.linea(fx, 100, 194, 97, f_K); R.rect(fx - 5, 101, fx + 5, 103, f_K); R.rect(fx - 4, 102, fx + 4, 102, hex('#8a8494')); R.rect(fx - 6, 104, fx + 6, 118, f_K); R.rect(fx - 5, 105, fx + 5, 116, fa > 0 ? f_mez(hex('#4a4460'), hex('#ffc458'), 0.8 * fa) : hex('#4a4460')); if (fa > 0) { const l = Math.round(Math.sin(t * 11)); R.rect(fx - 2, 108 - l, fx + 2, 115, hex('#ffe898')); R.rect(fx - 1, 110, fx + 1, 115, hex('#fffbe0')); } for (const d of [-5, 0, 5]) if (d) R.linea(fx + d, 105, fx + d, 117, f_K); R.rect(fx - 1, 114, fx + 1, 117, hex('#f0e4c4')); R.rect(fx - 6, 117, fx + 6, 118, hex('#6a6478')); R.rect(fx - 6, 119, fx + 6, 119, f_K); if (fa > 0) for (let k = 0; k < 2; k++) { const a = t * (2.2 + k) + k * 3; R.pset(Math.round(fx + Math.cos(a) * 10), Math.round(110 + Math.sin(a * 1.7) * 7), hex('#fff0c0')); }
  { const y = 111, g = Math.sin(t * 0.9) > 0.2 ? 1 : -1, x = 100; R.rect(x - 5, y, x + 4, y + 4, f_K); R.rect(x - 4, y, x + 3, y + 3, hex('#f4dcd8')); R.rect(x - 5, y, x - 1, y + 1, hex('#8a84a4')); R.rect(x + g * 4 - 2, y - 5, x + g * 4 + 1, y, hex('#fff0e4')); R.pset(x + g * 4, y - 4, f_K); R.rect(Math.min(x + g * 6, x + g * 8), y - 3, Math.max(x + g * 6, x + g * 8), y - 3, hex('#f0a030')); }
  return { suelo: 158, horizonte: HOR, sol, farol: [194, 110], banco: { x0: 124, x1: 176, asiento: 146, suelo: 154 }, libre: [92, 230] };
}

function f_farolPoste(R, x, y) { for (let i = -8; i <= 9; i++) R.pset(x + i, y + 1, hex('#2a2032')); R.rect(x - 2, 90, x + 2, y, f_K); for (let j = 91; j < y; j++) { R.pset(x - 1, j, f_PMA[5]); R.pset(x, j, f_PMA[4]); R.pset(x + 1, j, f_PMA[2]); } R.rect(x - 15, 94, x + 1, 97, f_K); R.rect(x - 14, 95, x, 95, f_PMA[5]); R.rect(x - 14, 96, x, 96, f_PMA[3]); R.linea(x - 1, 108, x - 9, 98, f_K); R.linea(x - 1, 107, x - 9, 97, f_PMA[3]); R.poligono([[x - 5, y], [x - 2, y - 6], [x + 3, y - 6], [x + 6, y + 1]], f_K); R.linea(x - 3, y - 1, x + 4, y - 1, f_PMA[3]); }

// el banco del muelle, mirando al mar; delante = true: solo lo que tapa a quien se sienta (el canto del asiento y las patas)
function f_banco(R, delante) { const y = 146; if (!delante) for (let i = -2; i < 58; i++) for (let j = 0; j < 2; j++) R.pset(122 + i, 155 + j, hex('#2a2032')); for (const x of [128, 168]) { R.rect(x, y + 2, x + 5, 154, f_K); R.rect(x + 1, y + 2, x + 3, 153, f_PMA[3]); R.rect(x + 1, y + 2, x + 1, 153, f_PMA[5]); } if (!delante) { R.poligono([[126, y - 4], [174, y - 4], [177, y + 1], [123, y + 1]], f_K); R.poligono([[127, y - 3], [173, y - 3], [175, y + 1], [125, y + 1]], (x, yy) => f_tono(f_PMA, 0.9 + (f_n(x, yy * 9) - 0.5) * 0.6, x, yy)); } R.rect(123, y, 177, y + 4, f_K); for (let x = 124; x < 177; x++) for (let j = 1; j < 4; j++) R.pset(x, y + j, f_tono(f_PMA, 0.82 - j * 0.15 + (f_n(x, j * 9) - 0.5) * 0.4, x, y + j)); }
