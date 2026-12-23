// Fontanería y decorados del episodio 59 (Inframundos: por qué dos culturas enterraron mercurio), con el canon del 43
// (relato hablado, ATOM EN ESCENA con atom-personaje.js y PAUSAS «fíjate» en el estudio del 43), al nivel de
// episodios/ESTANDAR.md. Reutiliza el estudio de las pausas del 43 (hm-comun.js) y añade los decorados del guion:
//   A gruta: el río de mercurio (EL PRIMER PLANO, la miniatura y el cierre), el taller del cinabrio y las tres vistas del
//     mundo de arriba (el manantial, la semilla, el ocaso);
//   B teotihuacan: la Ciudadela con lluvia, el fondo del pozo, el túnel de las estrellas, el paisaje en miniatura, la
//     calzada en ruinas y el corte de la pirámide;
//   C qin: el palacio, la colina en obras, el escritorio del cronista y la sala de la tumba (sueño);
//   D colina: el campo de 1974, la fosa de los guerreros, el taller de los colores, la noche del láser y la colina de hoy;
//   E malta: la obra de 1902, el hueco, la sala tallada, la mujer dormida, la sala de las espirales y el templo de arriba;
//   F derinkuyu: la casa de 1963, la escalera, la ciudad en corte y la llanura;
//   G refugio: el pasillo de la piedra redonda, el pozo del aire, la puerta de 1909 y la sala de noche;
//   H los objetos (c_tierra, el hilo visual; c_dormida, c_guerrero, c_mercurio, c_atomos) y los de los gags (c_gagIN).
// EL TONO: el inframundo de este episodio es MISTERIO Y REFUGIO, nunca miedo ni muerte: ni huesos, ni cuerpos, ni
// calaveras, ni ataúdes, ni gente encerrada. LO QUE NADIE HA VISTO (los ríos de la tumba china, el vapor de la colina)
// lleva BORDE DE SUEÑO (un viñeteado azul plata con motas que flotan): es lo que cuenta la crónica, no un hecho.
// SIN LETRAS Y SIN NÚMEROS EN PANTALLA salvo el año de la barra (regla del usuario, 17/12/2026): tiras de bambú, libretas y
// planos con trazos que no se lean como letra ni como carácter chino; adornos simétricos.
// EL MERCURIO es el protagonista: plata líquida, opaca y muy brillante, que REFLEJA (la imagen de lo que hay encima, al
// revés, con ondas lentas y un filo blanco), con bordes redondeados; nunca se confunde con agua (azul) ni con hielo.
// LA LUZ manda bajo tierra: cada sala tiene una fuente (antorcha, farol, linterna) que calienta lo cercano y deja lo
// lejano en penumbra con textura visible (nunca negro liso ni píxeles sin pintar: negro puro (0,0,0) prohibido).
// APOYO, PROFUNDIDAD Y ESCALA: todo apoya en el suelo con su sombra; lo cercano va más abajo y es más grande. Una puerta,
// 1,3 chibis; una mesa, a la cintura de un chibi; un guerrero de terracota, 1,1 chibis.
// ESCALA A PRUEBA DE MÓVIL (aprendido en el 58): todo objeto o visión que cuente la historia lleva su o.escala y se
// prueba a 640 px de ancho. CÁMARA (norma del 59): la imagen final se acerca o recorre (zoom de 1,1 a 1,3): los bordes se
// pintan con el mismo cuidado y lo importante no se pega a ellos.
// Personajes: ELENCO_IN (atomo/plato/kits/pixel-chibi.js) por su clave en ELENCO_CHIBI (o T.IN).
// CADA ENCUADRE TRAE DOS CÁMARAS, 'general' y 'cerca', y LA 'cerca' ES OTRA COMPOSICIÓN DESDE EL PRINCIPIO, no un zoom de
// la general. Lo que va delante de los personajes, en <x>Delante, que la escena llama DESPUÉS de los actores. La barra del
// año (x 20–170, y 0–14; las cifras bajan hasta y ≈ 20 bajo x 20–45) y la zona de Atom (x 278–318, y 4–44) quedan tranquilas.
// Esqueletos del 23/12/2026: la primera versión de verdad la hace hacer-video-borrador.
//
//   import * as T from '/atomo/plato/escenas/in-comun.js';
//   const { E, R, M } = await T.preparar('in-gancho');
//   T.rodar(E, R, [[0, (t) => T.gruta(R, t, { encuadre: 'rio' })]], { año: null });
import { escena } from '/atomo/plato/escena.js';
import { crearRoma } from '/atomo/plato/kits/pixel-roma.js';
import * as CHIBI from '/atomo/plato/kits/pixel-chibi.js';
import { hex } from '/atomo/plato/kits/pixel-retro.js';
import { C as COV, rodar as rodarOv, primerT, cielo, arbol, bandada, viento, gato, mano, brazo, silla, visto, tinte, motas, fugaz, halcon } from '/atomo/plato/escenas/ov-comun.js';
import * as AT from '/atomo/plato/escenas/atom-personaje.js';

const { conChibi, ELENCO_CHIBI, tela } = CHIBI;
// el reparto por su nombre (ELENCO_CHIBI lo pisan las uniones posteriores: lo aprendido en el 43); por el espacio de
// nombres, para que este archivo cargue también mientras ELENCO_IN no está escrito en pixel-chibi.js
export const IN = CHIBI.ELENCO_IN ?? {};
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
    // el mercurio: la plata líquida, de la sombra al destello
    hg0: '#3a4252', hg1: '#6a7688', hg2: '#9aa8b8', hg3: '#c8d4de', hg4: '#ffffff',
    // la roca de abajo y la luz: la gruta fría, la antorcha y el farol
    roca: '#4a4458', rocaS: '#2a2638', rocaL: '#7a7088', antorcha: '#ff9a3a', antorchaL: '#ffe0a0', farol: '#ffd070',
    // Teotihuacán: la piedra volcánica, el estuco rojo, la hierba, la pirita del túnel
    volcanica: '#8a8078', volcanicaS: '#5a5250', estucoT: '#b04a36', hierba: '#7a9a4a', tunel: '#5a4636', pirita: '#ffe08a',
    // la China de Qin: la laca negra y roja, el bronce, el bambú, la seda
    laca: '#241a20', lacaR: '#a82a2a', bronce: '#5a8a72', bambu: '#d8c088', seda: '#e8dcc0', cinabrio: '#c83020',
    // Lintong, 1974: la tierra amarilla (loess), la terracota y los colores que se pierden
    loess: '#d0a868', loessS: '#9a7440', terracota: '#a87860', terracotaS: '#74503e', rojoG: '#d03a30', verdeG: '#4a9a6a', azulG: '#5a6ad0',
    // Malta: la caliza de globigerina dorada, el ocre rojo, el mar
    globi: '#e8c47a', globiS: '#b08a4a', ocreR: '#b04a2a', mar: '#3a8ab0',
    // Capadocia: la toba clara, la penumbra, la llanura
    toba: '#d8c0a0', tobaS: '#a08468', tobaN: '#5a4638', llanura: '#c8a868',
  }),
};

export async function preparar(id) {
  const E = await escena(id, 'ep59');
  const R = conChibi(await crearRoma(document.getElementById('lienzo')));
  R.recorteTodo(true);   // R.rect también respeta R.recorte (desde el 59)
  // la barra del año: el Neolítico de Malta (−3600 a −2500, el dolmen), Qin y Teotihuacán (−300 a 550, la pirámide),
  // Capadocia bizantina (550–1200, la puerta), los descubrimientos (1890–1980, el pico) y hoy (1980–2027, la linterna)
  Object.assign(R.ICONOS, {
    dolmen: ['.......', '#######', '#######', '.##.##.', '.##.##.', '.##.##.', '.##.##.'],
    piramide: ['...#...', '..###..', '..#.#..', '.#####.', '.#...#.', '#######', '#######'],
    puerta: ['..###..', '.#####.', '.#...#.', '.#...#.', '.#...#.', '.#...#.', '.#...#.'],
    pico: ['.#####.', '#..#..#', '...#...', '...#...', '...#...', '...#...', '...#...'],
    linterna: ['..###..', '..#.#..', '.#####.', '.#.#.#.', '.#.#.#.', '.#####.', '.#####.'],
  });
  R.tramosTiempo([[-3600, -2500, R.PALA.ORO ?? R.PALA.ROJO, 'dolmen'], [-300, 550, R.PALA.ROJO, 'piramide'], [550, 1200, R.PALA.VERDE ?? R.PALA.ROJO, 'puerta'], [1890, 1980, R.PALA.AZUL ?? R.PALA.ROJO, 'pico'], [1980, 2027, R.PALA.TURQUESA ?? R.PALA.AZUL ?? R.PALA.ROJO, 'linterna']]);
  // los cinco tramos encendidos (por omisión, barraTiempo solo enciende los tres primeros)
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

// ── A · La gruta del río de mercurio (el primer plano), el taller y el mundo de arriba ──────────────────────
// gruta(R, t, o): pinta los 320 × 180 y devuelve { encuadre, camara, suelo, libre, …geometría }. o.encuadre:
//   'rio' (por omisión): UNA GRUTA ENORME CON UN RÍO DE MERCURIO, EL PRIMER PLANO DEL EPISODIO Y LA MINIATURA: bóveda de
//     roca con estalactitas, columnas y vetas de cinabrio rojo; el río de plata cruza el cuadro desde el fondo y se
//     ensancha hacia abajo en el centro (x 110–210 en primer término), quieto como un espejo, con ondas lentas y
//     destellos; dos orillas: LA IZQUIERDA (x 30–110) con piedra tallada de Teotihuacán (talud y tablero, una cabeza de
//     serpiente emplumada, un brasero) y LA DERECHA (x 210–290) con piedra tallada de Qin (un pilar de laca roja, un vaso
//     de bronce, un perfil de tejado). o.antorcha [x, y] y o.farol [x, y] (o null): dos luces, la naranja y la dorada,
//     que calientan cada orilla. o.reflejos (función (R2, dir) o lista de {clave, x, dir, op}): los personajes de las
//     orillas se reflejan AL REVÉS en el río con ondas (da una función exportada reflejar(R, x0, x1, yAgua, t, pinta)
//     para que la escena pinte dentro del reflejo). o.oscuro 0–1: la gruta a oscuras en la que solo se adivina el filo
//     del río; o.luz 0–1: entra una luz y el río se enciende de golpe de un extremo a otro. o.sueno 0–1: borde de sueño.
//     Cámara 'general': los dos personajes de pie en sus orillas (suelo 138, x 70 y x 250) y el río entre ellos. Cámara
//     'cerca': a ras del río, desde el agua: la plata llena la mitad de abajo del cuadro con los reflejos grandes, y las
//     dos orillas asoman a los lados (suelo 150, x 60 y x 260); aquí se inclinan los dos en el cierre.
//   'taller': UN TALLER ANTIGUO CHINO DE CINABRIO, de noche: un horno bajo de barro con brasas que laten, estantes con
//     cuencos de piedra roja, morteros, una balanza de bronce, sacos, vigas con manojos de hierbas, una ventana con
//     celosía y la luna. o.calor 0–1. Cámara 'general': suelo 160 (la artesana junto al horno, x 130; Atom, x 200).
//     Cámara 'cerca': EL CUENCO DE CERCA sobre las brasas: la piedra roja dentro, LA TAPA encima inclinada y, en su cara
//     de dentro, gotas de plata que se forman, crecen, ruedan y caen a un platillo, donde se juntan (o.gotas 0–1);
//     o.espejo 0–1: la gota grande del platillo devuelve deformada la cara redonda de Atom (un círculo azul con dos ojos,
//     simple). Suelo 176.
//   'manantial': EL AGUA QUE SALE DE LA TIERRA: ladera verde al amanecer con un manantial que brota de una grieta,
//     helechos, musgo, un arroyo, montañas y niebla. Cámara 'cerca': la grieta de cerca con el agua que cae a una poza y
//     alguien llena un cántaro (la escena lo pone; suelo 174).
//   'semilla': LA SEMILLA QUE VUELVE: un campo antiguo con surcos, montañas y sol de mediodía; quien siembra (la escena
//     lo pone). Cámara 'cerca': LA TIERRA EN CORTE: arriba el campo (suelo 84) y abajo la tierra con capas, piedras,
//     lombrices y raíces, con una semilla en el centro (x 160, y 126): o.brote 0–1: echa raíz, sube el tallo, sale a la
//     luz y abre las hojas de una planta de maíz.
//   'ocaso': EL SOL QUE SE HUNDE Y VUELVE: horizonte ancho con colinas y un lago; o.dia 0–1: el sol baja (0–0,4), noche
//     con estrellas que giran (0,4–0,6) y vuelve a salir por el otro lado (0,6–1); el sol nunca en la zona de Atom.
//     Cámara 'cerca': EL MUNDO EN CORTE: arriba el horizonte, y debajo, en la tierra, el sol pequeño que viaja por un
//     túnel de luz de oeste a este (borde de sueño); suelo 170.
export function gruta(R, t, o = {}) { return esqueleto(R, t, V_GRUTA, o, 'rio'); }
const V_GRUTA = { rio: { general: { col: ['#2a2638', '#9aa8b8'], geo: { suelo: 138 } }, cerca: { col: ['#2a2638', '#c8d4de'], geo: { suelo: 150 } } },
  taller: { general: { col: ['#3a2a22', '#ff9a3a'], geo: { suelo: 160 } }, cerca: { col: ['#4a3428', '#c83020'], geo: { suelo: 176 } } },
  manantial: { general: { col: ['#8ac0e8', '#7a9a4a'], geo: { suelo: 160 } }, cerca: { col: ['#7a7088', '#6ab0d0'], geo: { suelo: 174 } } },
  semilla: { general: { col: ['#e8c890', '#7a5232'], geo: { suelo: 160 } }, cerca: { col: ['#8ac0e8', '#5a3a24'], geo: { suelo: 84 } } },
  ocaso: { general: { col: ['#f0a060', '#4a3a5a'], geo: { suelo: 162 } }, cerca: { col: ['#1a2040', '#f0a060'], geo: { suelo: 170 } } } };
export function grutaDelante(R, t, o = {}) {}

// ── B · Teotihuacán ─────────────────────────────────────────────────────────────────────────────────────────
// teotihuacan(R, t, o): pinta los 320 × 180 y devuelve { encuadre, camara, suelo, libre, …geometría }. o.encuadre:
//   'ciudadela' (por omisión): LA CIUDADELA DE TEOTIHUACÁN, 2003, EN LA MAÑANA DE DESPUÉS DE LA TORMENTA: el TEMPLO DE LA
//     SERPIENTE EMPLUMADA (pirámide escalonada baja de talud y tablero con cabezas de serpiente) en el centro-derecha, la
//     Pirámide del Sol muy al fondo, hierba mojada con charcos que reflejan el cielo, nubes que se abren. o.lluvia 0–1
//     (aguacero con rayos lejanos). EL AGUJERO en el suelo delante del templo (x 130–160, y 150–160), con un trípode de
//     palos y una polea. Cámara 'general': suelo 160. Cámara 'cerca': el borde del agujero de cerca visto desde arriba en
//     diagonal, con la cuerda que baja a lo negro (textura de tierra hasta donde llega la luz); suelo 150 para los
//     compañeros que sujetan la cuerda (x 190–290); boca del pozo x 70–160.
//   'pozo': DENTRO DEL POZO. Cámara 'general': EL POZO EN CORTE VERTICAL: arriba un trozo de cielo y hierba, el tubo de
//     tierra y piedra de 14 m con capas, y abajo el fondo; una cuerda (x 160) por la que bajan Gómez y Atom (la escena
//     los pone; devuelve cuerda: [160, 24, 150]). Cámara 'cerca': EL FONDO: un túnel que cruza el cuadro de lado a lado,
//     CERRADO A LOS DOS LADOS POR PIEDRAS ENORMES (x 0–70 y x 250–319), la columna de luz del día que cae en el centro
//     con la cuerda, polvo que flota; o.linterna [x, y] barre las piedras; suelo 168.
//   'tunel': EL TÚNEL DE LAS ESTRELLAS: un pasadizo excavado en la roca en perspectiva, con paredes y TECHO cubiertos de
//     polvo de pirita. o.estrellas 0–1: la pared, primero opaca y parda, se enciende en miles de chispas doradas y frías
//     que titilan, como una noche estrellada; o.antorcha [x, y] (o null) manda sobre dónde brillan. o.tierra 0–1: medio
//     lleno de tierra y piedras con cubos, carretilla, focos de obra y tablones (la excavación). Cámara 'general': suelo
//     160. Cámara 'cerca': LA PARED DE CERCA llenando el cuadro (roca, capa mineral, chispas grandes), con sitio para una
//     mano o un farol; suelo 172.
//   'paisaje': EL FINAL DEL TÚNEL: EL PAISAJE EN MINIATURA: una sala excavada más baja que el túnel con montañitas y
//     valles tallados en la roca, tres estatuillas de piedra verde de pie (vestidas, serenas), caracolas, y EN LOS
//     HUECOS, LAGOS Y RÍOS DE MERCURIO diminutos que tiemblan. o.hg 0–1 (cuánto mercurio); o.linterna. Cámara 'general':
//     la sala con Gómez asomado (suelo 156, x 60–110) y el paisaje a la derecha (x 120–300, y 110–175). Cámara 'cerca':
//     EL PAISAJE A RAS, como si fuera un país: montañas, valles, lagos de plata y las chispas de pirita en el techo como
//     estrellas; Atom puede caber de pie en un valle (suelo 178).
//   'calzada': TEOTIHUACÁN. o.epoca 'ruina' (por omisión; siglo XIV: la Calzada de los Muertos con las plataformas
//     comidas por la hierba, nopales, arbolitos sobre las pirámides, dos mexicas que llegan) o 'viva' (hacia el 250:
//     estuco rojo y blanco, gente, humo de copal, estandartes de plumas). La Pirámide del Sol a la izquierda y la de la
//     Luna al fondo. Cámara 'general': suelo 164. Cámara 'cerca': un muro de talud y tablero en primer término con su
//     cabeza de serpiente, el valle y las pirámides detrás; suelo 170.
//   'corte': EL TEMPLO EN CORTE: arriba el Templo de la Serpiente Emplumada bajo el cielo (suelo 92) y debajo la tierra
//     en capas con EL TÚNEL que entra por el pozo (x 50) y llega hasta DEBAJO del centro del templo (x 230), con sus
//     tapones de piedra. o.avance 0–1: una luz recorre el túnel de un lado a otro; o.sellar 0–1: en época antigua, gente
//     pequeña lo va llenando de piedras y tierra. Cámara 'cerca': el último tramo del túnel en corte, con la sala final
//     debajo del templo y las chispas de pirita; suelo 150.
export function teotihuacan(R, t, o = {}) { return esqueleto(R, t, V_TEOTIHUACAN, o, 'ciudadela'); }
const V_TEOTIHUACAN = { ciudadela: { general: { col: ['#5a6478', '#7a9a4a'], geo: { suelo: 160 } }, cerca: { col: ['#4a5468', '#8a8078'], geo: { suelo: 150 } } },
  pozo: { general: { col: ['#3a3028', '#5a4636'], geo: { suelo: 166 } }, cerca: { col: ['#2a221c', '#8a8078'], geo: { suelo: 168 } } },
  tunel: { general: { col: ['#3a3028', '#ffe08a'], geo: { suelo: 160 } }, cerca: { col: ['#2a221c', '#ffe08a'], geo: { suelo: 172 } } },
  paisaje: { general: { col: ['#2a221c', '#8a8078'], geo: { suelo: 156 } }, cerca: { col: ['#5a4636', '#c8d4de'], geo: { suelo: 178 } } },
  calzada: { general: { col: ['#8ac0e8', '#8a8078'], geo: { suelo: 164 } }, cerca: { col: ['#f0b878', '#7a9a4a'], geo: { suelo: 170 } } },
  corte: { general: { col: ['#8ac0e8', '#5a4636'], geo: { suelo: 92 } }, cerca: { col: ['#5a4636', '#2a221c'], geo: { suelo: 150 } } } };
export function teotihuacanDelante(R, t, o = {}) {}

// ── C · El primer emperador y su cronista ───────────────────────────────────────────────────────────────────
// qin(R, t, o): pinta los 320 × 180 y devuelve { encuadre, camara, suelo, libre, …geometría }. o.encuadre:
//   'palacio' (por omisión): EL PALACIO DE QIN, hacia el 210 a. C., al anochecer: sala alta con columnas de laca roja y
//     negra, vigas, un estrado con un asiento bajo y un biombo con nubes y dragones simétricos, lámparas de bronce con
//     forma de ave, pebeteros con humo, tarima de madera que brilla; a la derecha, UN VENTANAL SIN MARCO (x 196–264, y
//     40–112) con la colina en obras y cientos de luces que se mueven. Cámara 'general': suelo 160 (el emperador en el
//     estrado, x 70, y la fila de médicos). Cámara 'cerca': UNA MESA BAJA con la bandeja de frascos, polvos de colores y
//     rollos de seda en primer término, y detrás el estrado; suelo 172.
//   'obras': LA COLINA EN OBRAS: la gran pirámide de tierra apisonada a medio hacer, rampas, andamios, miles de luces y
//     trabajadores diminutos en fila con cestas, carros, montones de tierra, estandartes; o.hora 'dia' o 'noche'; o.crece
//     0–1: la colina sube. Cámara 'general': suelo 166. Cámara 'cerca': EL TALLER DE LOS GUERREROS DE BARRO al aire
//     libre: figuras a medio hacer en fila, moldes, hornos con humo, pintores que les ponen color; suelo 170.
//   'escritorio': EL ESTUDIO DE SIMA QIAN, un siglo después, de noche: mesa baja, estantes con rollos de TIRAS DE BAMBÚ,
//     tintero, pinceles, lámpara de aceite, celosía con un jardín de bambú y la luna. o.escribe 0–1: los trazos (puntos y
//     rayitas sueltas, nunca caracteres) avanzan por las tiras. o.sueno 0–1: de las tiras sube una nube de luz con la
//     sala de la tumba en pequeño (con o.escalaVision, por omisión 1, que ocupe al menos x 100–270, y 20–110). Cámara
//     'general': suelo 158. Cámara 'cerca': las tiras y el pincel de cerca; suelo 176.
//   'sala': LA SALA DE LA TUMBA COMO LA CUENTA LA CRÓNICA (SIEMPRE con borde de sueño): un espacio inmenso; ARRIBA, un
//     techo de bronce con LAS ESTRELLAS DEL CIELO unidas en constelaciones, un sol y una luna de perlas; ABAJO, EL MAPA
//     DE CHINA EN PEQUEÑO: montañas, maquetas de palacios y torres, y LOS RÍOS DE MERCURIO que corren hacia un mar de
//     plata, movidos por unas ruedas de bronce que giran, con barquitos; lámparas que no se apagan. o.oscuro 0–1: a
//     oscuras, solo un filo de plata. NADA de ataúd: el centro lo ocupa una terraza vacía con un biombo. Cámara
//     'general': la sala entera (suelo 150 en una pasarela a la izquierda, x 20–90). Cámara 'cerca': a ras de uno de los
//     ríos: la rueda que gira, un barquito, un palacio en maqueta y el cielo de estrellas reflejado; suelo 164.
export function qin(R, t, o = {}) { return esqueleto(R, t, V_QIN, o, 'palacio'); }
const V_QIN = { palacio: { general: { col: ['#241a20', '#a82a2a'], geo: { suelo: 160 } }, cerca: { col: ['#a82a2a', '#e8dcc0'], geo: { suelo: 172 } } },
  obras: { general: { col: ['#3a2a4a', '#9a7440'], geo: { suelo: 166 } }, cerca: { col: ['#5a4636', '#d0a868'], geo: { suelo: 170 } } },
  escritorio: { general: { col: ['#3a2a22', '#d8c088'], geo: { suelo: 158 } }, cerca: { col: ['#d8c088', '#5a3a24'], geo: { suelo: 176 } } },
  sala: { general: { col: ['#1a2040', '#c8d4de'], geo: { suelo: 150 } }, cerca: { col: ['#1a2040', '#9aa8b8'], geo: { suelo: 164 } } } };
export function qinDelante(R, t, o = {}) {}

// ── D · La colina del emperador y sus guerreros ─────────────────────────────────────────────────────────────
// colina(R, t, o): pinta los 320 × 180 y devuelve { encuadre, camara, suelo, libre, …geometría }. o.encuadre:
//   'campo' (por omisión): EL CAMPO DE LINTONG, marzo de 1974: tierra amarilla seca y agrietada, caquis sin hojas, una
//     casa de adobe, y AL FONDO LA COLINA DEL EMPERADOR verde y redonda (x 200–270, fuera de la zona de Atom), montañas
//     azules. EL POZO A MEDIO CAVAR (x 130–175, y 152–165) con un montón de tierra, cestas, palas, un torno de madera.
//     Cámara 'general': suelo 160. Cámara 'cerca': LA BOCA DEL POZO EN CORTE: arriba el suelo (150) con los campesinos y
//     debajo la tierra, donde asoman trozos de un hombre de barro (un brazo, un torso con armadura; o.trozos 0–1); a los
//     lados, sin que nadie lo sepa, otras cabezas de barro dormidas en la tierra (o.ejercito 0–1 las enciende).
//   'fosa': LA FOSA DEL EJÉRCITO: filas y filas de GUERREROS DE TERRACOTA entre muros de tierra, que se pierden en la
//     penumbra del fondo, con caballos de barro; cada uno con otra cara y otro moño. o.epoca 'enterrada' (oscura, bajo
//     vigas de madera) o 'museo' (el hangar con luz cenital y la pasarela con visitantes pequeños). Cámara 'general':
//     desde la pasarela (suelo 150 en primer término). Cámara 'cerca': ENTRE LAS FILAS, a la altura de los ojos: tres
//     guerreros grandes y el pasillo; suelo 172 (Atom cabe entre ellos).
//   'colores': EL TALLER DE LOS ARQUEÓLOGOS junto a la fosa: mesas con pinceles, lupas, bandejas, un foco, un guerrero de
//     pie en el centro (x 160) TODAVÍA CON SUS COLORES (rojo, verde, azul, cara rosada). o.color 1–0: la laca se riza, la
//     pintura cae en copos y se queda en barro. Cámara 'general': suelo 160. Cámara 'cerca': EL HOMBRO Y LA ARMADURA DEL
//     GUERRERO DE CERCA: las placas, los lazos de color, la laca oscura que se enrolla y los copos que caen (o.color, el
//     mismo efecto en grande); suelo 176. Nada de primeros planos de la cara.
//   'laser': LA NOCHE DE LAS MEDIDAS: la colina bajo las estrellas, una furgoneta con una caja científica y trípode (x
//     40–80) que lanza UN HAZ LÁSER VERDE fino que cruza el aire por encima de la colina (o.laser 0–1); o.vapor 0–1: con
//     borde de sueño, hilos de vapor de plata que suben de la colina. Cámara 'general': suelo 164. Cámara 'cerca': LA
//     COLINA EN CORTE: arriba la hierba con varitas clavadas (suelo 76; o.muestras 0–1: las puntas se tiñen de plata) y
//     debajo capas de tierra apisonada con grietas finas por las que sube el vapor desde una sala que solo se adivina
//     abajo (y 140–175).
//   'hoy': LA COLINA HOY: verde, con granados y árboles, un camino, una verja baja, farolas, montañas; o.hora 'dia' (por
//     omisión) u 'ocaso'; paseantes pequeños lejos. Cámara 'general': suelo 164 (la verja y su candado, x 200–300, los
//     pone colinaDelante). Cámara 'cerca': LA CÁMARA QUE BAJA: o.baja 0–1 recorre de la hierba con las raíces de los
//     árboles, a la tierra, y a la sala a oscuras donde el río de plata brilla un instante (o.brillo 0–1; borde de
//     sueño); suelo 160 con o.baja 0.
export function colina(R, t, o = {}) { return esqueleto(R, t, V_COLINA, o, 'campo'); }
const V_COLINA = { campo: { general: { col: ['#8ac0e8', '#d0a868'], geo: { suelo: 160 } }, cerca: { col: ['#d0a868', '#9a7440'], geo: { suelo: 150 } } },
  fosa: { general: { col: ['#5a4636', '#a87860'], geo: { suelo: 150 } }, cerca: { col: ['#74503e', '#a87860'], geo: { suelo: 172 } } },
  colores: { general: { col: ['#c8bca8', '#a87860'], geo: { suelo: 160 } }, cerca: { col: ['#a87860', '#d03a30'], geo: { suelo: 176 } } },
  laser: { general: { col: ['#141c38', '#4a6a3a'], geo: { suelo: 164 } }, cerca: { col: ['#1a2040', '#5a4636'], geo: { suelo: 150 } } },
  hoy: { general: { col: ['#f0b878', '#4a7a3a'], geo: { suelo: 164 } }, cerca: { col: ['#4a7a3a', '#9a7440'], geo: { suelo: 160 } } } };
export function colinaDelante(R, t, o = {}) {}

// ── E · El Hipogeo de Malta ─────────────────────────────────────────────────────────────────────────────────
// malta(R, t, o): pinta los 320 × 180 y devuelve { encuadre, camara, suelo, libre, …geometría }. o.encuadre:
//   'obra' (por omisión): UNA OBRA EN PAOLA, MALTA, 1902, a pleno sol: casas de piedra dorada a medio hacer con balcones
//     de madera de color, sillares apilados, andamios, un burro con carro, higueras chumbas, el mar azul y las cúpulas al
//     fondo; EL HUECO DEL DEPÓSITO en el suelo (x 120–190, y 150–166). Cámara 'general': suelo 162. Cámara 'cerca': EN
//     CORTE: arriba el fondo del depósito con los obreros (suelo 88) y debajo, bajo una capa fina de roca (y 90–104), la
//     sala oculta a oscuras; o.rotura 0–1: el pico rompe la roca, caen cascotes y entra un haz de sol en la sala.
//   'hueco': LAS HABITACIONES DE DEBAJO, recién encontradas: una sala tallada con tres puertas que dan a otras salas, el
//     haz de luz que cae por el hueco del techo (x 150), polvo, cascotes en el suelo. o.farol [x, y]. Cámara 'general':
//     suelo 164. Cámara 'cerca': una puerta tallada tras otra tras otra, en hilera hacia el fondo, cada vez más oscuro;
//     suelo 170.
//   'sala': LA SALA PRINCIPAL DEL HIPOGEO, hacia el 3000 a. C., viva: pared curva TALLADA COMO LA FACHADA DE UN TEMPLO
//     (pilares, dinteles, ventanas, el techo en anillos), con lámparas de piedra; o.talla 0–1: va apareciendo la talla en
//     la roca; gente que trabaja al fondo con cuernos y piedras. Cámara 'general': suelo 162. Cámara 'cerca': un dintel y
//     un pilar de cerca con las marcas de las herramientas, polvo de piedra y pintura de ocre rojo; suelo 172.
//   'dormida': EL NICHO DE LA MUJER DORMIDA: Cámara 'general': un rincón del Hipogeo con un nicho iluminado (x 150–190, y
//     80–110) con la figurita dentro (c_dormida pequeña), vasijas y ocre; suelo 164 (Atom delante). Cámara 'cerca': LA
//     FIGURITA DE CERCA sobre su piedra (c_dormida grande, ≈120 px de ancho), con la luz de una lámpara que respira;
//     suelo 180. NADA de restos.
//   'espirales': LA SALA DE LAS ESPIRALES (del oráculo): techo bajo con ESPIRALES Y DISCOS ROJOS PINTADOS como ramas de
//     un árbol, paredes pulidas. o.onda 0–1 y o.origen [x, y]: las ondas de una voz grave salen de ahí, rebotan en las
//     paredes, se suman y encienden las espirales. o.oscuro 0–1: casi a oscuras. Cámara 'general': suelo 162. Cámara
//     'cerca': el techo de espirales llenando dos tercios del cuadro, con la persona que canta abajo; suelo 172.
//   'templo': LOS TEMPLOS DE ARRIBA, hacia el 3000 a. C.: un templo megalítico maltés de losas doradas con su puerta de
//     trilito, sobre un acantilado con el mar, ovejas, gente que lleva cestas; al atardecer. Cámara 'general': suelo 164.
//     Cámara 'cerca': EL TEMPLO Y SU GEMELO EN CORTE: arriba el templo (suelo 80) y debajo, en la roca, las salas del
//     Hipogeo que lo repiten (o.gemelo 0–1 las enciende una a una, tres pisos); devuelve suelo 80.
export function malta(R, t, o = {}) { return esqueleto(R, t, V_MALTA, o, 'obra'); }
const V_MALTA = { obra: { general: { col: ['#6ab8e8', '#e8c47a'], geo: { suelo: 162 } }, cerca: { col: ['#e8c47a', '#b08a4a'], geo: { suelo: 88 } } },
  hueco: { general: { col: ['#3a3028', '#e8c47a'], geo: { suelo: 164 } }, cerca: { col: ['#2a221c', '#b08a4a'], geo: { suelo: 170 } } },
  sala: { general: { col: ['#6a4a30', '#e8c47a'], geo: { suelo: 162 } }, cerca: { col: ['#b08a4a', '#b04a2a'], geo: { suelo: 172 } } },
  dormida: { general: { col: ['#5a4030', '#e8c47a'], geo: { suelo: 164 } }, cerca: { col: ['#4a3428', '#e8b888'], geo: { suelo: 180 } } },
  espirales: { general: { col: ['#b08a4a', '#b04a2a'], geo: { suelo: 162 } }, cerca: { col: ['#e8c47a', '#b04a2a'], geo: { suelo: 172 } } },
  templo: { general: { col: ['#f0b878', '#e8c47a'], geo: { suelo: 164 } }, cerca: { col: ['#3a8ab0', '#e8c47a'], geo: { suelo: 168 } } } };
export function maltaDelante(R, t, o = {}) {}

// ── F · Derinkuyu: la casa, la escalera y la ciudad ─────────────────────────────────────────────────────────
// derinkuyu(R, t, o): pinta los 320 × 180 y devuelve { encuadre, camara, suelo, libre, …geometría }. o.encuadre:
//   'casa' (por omisión): UNA CASA DE DERINKUYU, 1963, de día: habitación de piedra clara encalada con alfombras, un
//     samovar o tetera, un armario, sacos y herramientas, ventana con el pueblo y un minarete lejos; LA PARED DEL FONDO
//     (x 170–240, y 60–158): o.rotura 0–1: los golpes de mazo abren un hueco irregular con polvo, y detrás aparece otra
//     habitación tallada en la roca, oscura. Cámara 'general': suelo 160. Cámara 'cerca': DESDE DENTRO, mirando al hueco:
//     la habitación escondida en penumbra y el vecino a contraluz en el agujero; suelo 168.
//   'escalera': LA ESCALERA QUE SIGUE BAJANDO. Cámara 'general': EN CORTE DIAGONAL: escalones tallados que bajan de (30,
//     60) a (290, 170) entre roca, con nichos para lámparas y un pasillo que sale a cada tramo; devuelve la rampa [30,
//     60, 290, 170] y el paso del escalón; o.farol [x, y]. Cámara 'cerca': MIRANDO HACIA ABAJO por el hueco de la
//     escalera: escalón tras escalón que se pierden en la penumbra, con un farol que solo alcanza los primeros; suelo
//     174.
//   'ciudad': LA CIUDAD EN CORTE, EL PLANO GRANDE DEL ACTO, como una casa de muñecas bajo la llanura: arriba las casas (y
//     14–30) y debajo CINCO O SEIS PISOS tallados, unidos por escaleras, rampas y pozos: establo con cabras y burros,
//     bodega con tinajas y prensa de uvas, cocina con humo, comedor, dormitorios con mantas, UNA IGLESIA con su cruz
//     tallada y arcos, almacenes, pasillos con piedras redondas; gente diminuta (8–10 px) que sube, baja, cocina y habla.
//     o.pisos 0–1: se encienden de arriba abajo. o.vida 0–1. Cámara 'cerca': DOS PISOS MÁS DE CERCA con chibis a escala
//     (suelo 84 y suelo 168): arriba el establo y la bodega, abajo la cocina y la iglesia; devuelve sueloB: 168.
//   'llanura': LA LLANURA DE CAPADOCIA, hacia el año 900: horizonte ancho, chimeneas de hadas, el pueblo de piedra (x
//     40–120), el volcán nevado lejos; o.ejercito 0–1: a lo lejos, una nube de polvo con banderas y lanzas diminutas que
//     cruza (sin batalla). Cámara 'general': suelo 160 (familias que llegan con animales y bultos). Cámara 'cerca': LA
//     ENTRADA: la trampilla de piedra en el suelo de un patio por la que baja la gente en fila, cestas, gallinas; suelo
//     166.
export function derinkuyu(R, t, o = {}) { return esqueleto(R, t, V_DERINKUYU, o, 'casa'); }
const V_DERINKUYU = { casa: { general: { col: ['#d8c0a0', '#a08468'], geo: { suelo: 160 } }, cerca: { col: ['#a08468', '#5a4638'], geo: { suelo: 168 } } },
  escalera: { general: { col: ['#5a4638', '#a08468'], geo: { suelo: 170 } }, cerca: { col: ['#3a2c24', '#d8c0a0'], geo: { suelo: 174 } } },
  ciudad: { general: { col: ['#8ac0e8', '#d8c0a0'], geo: { suelo: 30 } }, cerca: { col: ['#a08468', '#d8c0a0'], geo: { suelo: 84 } } },
  llanura: { general: { col: ['#f0c890', '#c8a868'], geo: { suelo: 160 } }, cerca: { col: ['#c8a868', '#8a6a48'], geo: { suelo: 166 } } } };
export function derinkuyuDelante(R, t, o = {}) {}

// ── G · Derinkuyu por dentro y el pueblo de 1909 ────────────────────────────────────────────────────────────
// refugio(R, t, o): pinta los 320 × 180 y devuelve { encuadre, camara, suelo, libre, …geometría }. o.encuadre:
//   'pasillo' (por omisión): EL PASILLO DE LA PIEDRA REDONDA. Cámara 'general': EN CORTE LATERAL: el pasillo bajo con LA
//     PIEDRA REDONDA (unos 40 px, con su agujero en el centro) en su ranura lateral: o.cierre 0–1: rueda y tapa el paso
//     (cerrada, en x 160); a la izquierda, los de fuera; a la derecha, los de dentro con su lámpara; suelo 160. Cámara
//     'cerca': DESDE FUERA, DE FRENTE: la puerta tapada por la piedra, que llena el hueco, con antorchas; o.golpe 0–1
//     (unos nudillos: polvillo); suelo 168.
//   'pozo': EL POZO DEL AIRE. Cámara 'general': LA CIUDAD EN CORTE ALREDEDOR DEL POZO (x 150–170, de y 26 a 165): el aire
//     (o.aire 0–1, motas y rizos claros) baja y entra en cada piso, donde se mueven las llamas y las telas; abajo, agua;
//     un cubo con cuerda (o.cubo 0–1). Cámara 'cerca': mirando HACIA ARRIBA desde una sala: la boca del pozo en la pared
//     con la luz azul de lo alto, un cubo que sube, una jarra; suelo 170.
//   'puerta': UN PUEBLO DE CAPADOCIA EN 1909, al anochecer: casas de piedra con arcos, chimeneas con humo, una fuente,
//     gatos, la primera estrella; UNA PUERTA TALLADA en la roca (x 180–220, y 100–162) con luz dentro. Cámara 'general':
//     suelo 162 (familias con mantas y faroles que entran). Cámara 'cerca': UN BANCO DE PIEDRA junto a la puerta, con una
//     parra y un farol, donde el estudioso escucha a la anciana; suelo 168.
//   'sala': LA SALA BAJO TIERRA, DE NOCHE: una habitación tallada con nichos, alfombras, mantas, cojines, lámparas de
//     aceite, una tetera, un gato dormido, sombras tranquilas en las paredes; gente pequeña al fondo que habla bajito.
//     Luz cálida de refugio. Cámara 'general': suelo 162. Cámara 'cerca': un rincón con la manta, dos niños (la escena
//     los pone) y la lámpara (o.lampara 0–1, baja despacio); suelo 172.
export function refugio(R, t, o = {}) { return esqueleto(R, t, V_REFUGIO, o, 'pasillo'); }
const V_REFUGIO = { pasillo: { general: { col: ['#5a4638', '#d8c0a0'], geo: { suelo: 160 } }, cerca: { col: ['#a08468', '#d8c0a0'], geo: { suelo: 168 } } },
  pozo: { general: { col: ['#8ac0e8', '#a08468'], geo: { suelo: 26 } }, cerca: { col: ['#5a4638', '#8ac0e8'], geo: { suelo: 170 } } },
  puerta: { general: { col: ['#3a2a4a', '#d8c0a0'], geo: { suelo: 162 } }, cerca: { col: ['#4a3a4a', '#ffd070'], geo: { suelo: 168 } } },
  sala: { general: { col: ['#4a3a30', '#ffd070'], geo: { suelo: 162 } }, cerca: { col: ['#5a4638', '#ffd070'], geo: { suelo: 172 } } } };
export function refugioDelante(R, t, o = {}) {}
// reflejar(R, x0, x1, yAgua, t, pinta): pinta(R) dibuja en un búfer lo que hay encima del agua y aquí se copia al revés,
// con las ondas y el tinte de la plata, desde yAgua hacia abajo (lo escribe el grupo A).
export function reflejar(R, x0, x1, yAgua, t, pinta) {}
// ── H · El hilo visual, los objetos y los gags ───────────────────────────────────────────────────────────────────
// c_tierra(R, x, y, t, o): LA MAQUETA DE LA TIERRA EN CORTE, el hilo visual, sobre la mesa del estudio (x, y: el centro de
// su base): un bloque de tierra en corte dentro de una vitrina de madera y cristal, con hierba arriba, un árbol, una
// pirámide, una colina, un templo y una casita, y dentro la tierra en capas con pisos que se van abriendo: o.pisos 0–4 (con
// decimales: el último se abre y se enciende): 1 la sala bajo la colina, 2 el agua de plata, 3 las salas talladas, 4 la
// ciudad con su pozo. o.agujeros (true: cuatro agujeritos en la hierba). o.varitas 0–1 (se clavan sobre la colina y se tiñen
// de plata). o.pluma 0–1 (una pluma que baja por el pozo de piso en piso). o.puertecita 0–1 (cerrada con luz por debajo, el
// cierre). o.escala (1 = unos 90 px de ancho y 60 de alto; que a 640 px se lea cada piso).
// c_dormida(R, x, y, t, o): LA MUJER DORMIDA DE MALTA: figurita de barro cocido tumbada de lado sobre su lecho, formas
// redondas, falda de flecos, una mano bajo la cabeza, serena. o.escala (1 = 24 px de ancho; hasta 5, con más detalle).
// c_guerrero(R, x, y, t, o): UN GUERRERO DE TERRACOTA de pie (y: los pies): armadura de placas, moño ladeado, botas; o.cara
// 0–5 (moños y bigotes distintos), o.color 0–1 (sus colores: rojo, verde, azul), o.trozos 0–1 (desmontado en piezas: cabeza,
// torso, brazos), o.monta 'mal' (el brazo donde va la cabeza, gag 3), o.escala (1 = 28 px de alto).
// c_mercurio(R, x, y, t, o): GOTAS DE MERCURIO sobre una superficie: o.n gotas que ruedan, se juntan (o.junta 0–1) y brillan;
// o.torre 0–1: apiladas como ladrillos que se escurren (gag 5). o.escala.
// c_atomos(R, x, y, t, o): EL DIBUJO DE TIZA PARA LA PIZARRA (sin letras): o.tipo 'hierro' (átomos que se dan la mano y
// comparten electrones: una reja firme) o 'mercurio' (átomos que abrazan sus electrones y resbalan unos sobre otros);
// o.aparece 0–1; o.escala (1 = unos 70 × 40 px).
// c_gagIN(R, x, y, t, o): o.tipo:
//   'cuerda': LA CUERDA con su arnés; o.giro (radianes): Atom gira como una peonza (gag 1).
//   'frascos': UNA BANDEJA de frascos de colores con humo; 'vaso': UN VASO DE AGUA normal y corriente (gag 2).
//   'copo': UN COPO DE PINTURA roja rizado; o.pegado [x, y] (gag 4).
//   'tarro': UN TARRO de cristal cerrado con mercurio dentro y unos guantes gruesos al lado.
//   'ducha': UNA DUCHA de pie con su cortina a medias, agua, vaho y ondas de voz que rebotan en los azulejos y se suman.
//   'farol': EL FAROL DE ATOM (latón y cristal, cálido); o.encendido 0–1.
//   'pluma': UNA PLUMA blanca que flota. 'cuaderno': la libreta del estudioso con trazos.
//   o.escala en todos.
export function c_tierra(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 45 * s, y - 60 * s, x + 45 * s, y, C.loess); }
export function c_dormida(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 12 * s, y - 10 * s, x + 12 * s, y, C.terracota); }
export function c_guerrero(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 6 * s, y - 28 * s, x + 6 * s, y, C.terracota); }
export function c_mercurio(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 8 * s, y - 6 * s, x + 8 * s, y, C.hg3); }
export function c_atomos(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 35 * s, y - 40 * s, x + 35 * s, y, C.hg3); }
export function c_gagIN(R, x, y, t, o = {}) { const s = o.escala ?? 1; R.rect(x - 4 * s, y - 8 * s, x + 4 * s, y, C.farol); }
